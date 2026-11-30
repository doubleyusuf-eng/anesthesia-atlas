VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl40b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['skt', 'Sakrokoksigeal teratom'],
    ['cpam', 'CPAM / CCAM'],
    ['fizyoloji', 'Fetal fizyoloji ve ağrı'],
    ['acik', 'Açık fetal cerrahi'],
    ['exit', 'EXIT prosedürü'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/40b'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 40 · Ders 40b · Miller ek',
    baslik: 'Sakrokoksigeal teratom, CPAM, doğrudan fetal anestezi, açık fetal cerrahi ve EXIT prosedürü',
    lede: `Açık fetal cerrahi ve intrapartum EXIT girişimleri, derin uterin gevşeme ile uteroplasental perfüzyonu korurken aynı anda fetüse doğrudan analjezi, paralizi ve gerektiğinde intravenöz resüsitasyon sağlamayı gerektirir. ${K8('495, 503, 505')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl40b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl40b-skt">
  <h2>Sakrokoksigeal teratom (SKT) ve maternal ayna sendromu</h2>
  <p class="intro">Sakrokoksigeal teratom (SKT), büyük ve hızlı büyüyen olgularda düşük dirençli arteriyovenöz şant yaratarak fetüste yüksek debili kalp yetmezliği ve hidrops fetalise yol açabilen konjenital tümördür. ${K8(495)}</p>

  <h3>Altman tipini kesitte nasıl tanırsınız?</h3>
  <ul>
    <li><b>Tip I.</b> Kitlenin büyük bölümü sakrokoksigeal bölgede vücut dışında izlenir. Sakrumun önünde küçük bir bileşen kalabilir. ${K8('495')}</li>
    <li><b>Tip II.</b> Dışarıdan görülen tümöre belirgin bir pelvis içi uzanım eşlik eder. Dış kitlenin görünümü tek başına yayılımı göstermez. ${K8('495')}</li>
    <li><b>Tip III.</b> Dış bileşen hâlâ vardır. Ancak tümörün baskın bölümü pelvis içindedir ve yukarı doğru karına uzanır. ${K8('495')}</li>
    <li><b>Tip IV.</b> Tümör bütünüyle presakraldir. Dışarıda kitle görülmez. Fetal rezeksiyon için uygun kabul edilmez. ${K8('495')}</li>
  </ul>
  ${sekil('skt', 'Sakrokoksigeal teratomun sakrum ve koksiksle ilişkisi', `Dört yerleşimi aynı sagittal kesitte karşılaştırın. Damar içindeki hareket şematiktir. Sınıflamayı belirleyen özellik kitlenin pelvis içinde ve dışında kalan bölümleridir. ${K8('495')}`)}

  <p>SKT yaklaşık 15.000–40.000 canlı doğumda 1 görülür; genellikle ikinci trimester USG’sinde saptanır, &gt;150 cm³/hafta hızla büyüyerek 1000 cm³ veya daha büyük hacimlere çıkabilir ve perinatal mortalite serilerde %16–63 arasında değişir. ${K8(495)} Preterm doğum, intrapartum distosi, tümör rüptürü/kanaması ve üriner obstrüksiyon riski nedeniyle sıklıkla sezaryen gerekir. ${K8(495)} 24. haftadan önce tümör hacmi/fetal ağırlık oranının &gt;0,1 cm³/g olması ve &lt;30. haftada tanı veya hızlı büyüme (&lt;%7 sağkalım) kötü prognoz göstergesidir; bu fetüsler intrauterin müdahaleden yarar görebilir. ${K8(495)}</p>

  <div class="cols">
    <div class="card">
      <h3>Tedavi ve fetal damar yolu</h3>
      <ul>
        <li><strong>Basit invazif fetal müdahale (1980–2013, n=34):</strong> Ortalama 29,7 ± 4,0 haftada doğumla %44 sağkalım sağlanmış, önceden hidrops varsa sağkalım %30’a düşmüştür. ${K8(495)}</li>
        <li><strong>Vasküler ve interstisyel ablasyon:</strong> Besleyici damarların hedeflenmesi (%63,6) tümör nekrozu ve kanamaya yol açabilen interstisyel ablasyondan (%40,9) daha yüksek sağkalımla ilişkili bulunmuştur. ${K8(495)}</li>
        <li><strong>Açık rezeksiyon:</strong> Tip I tümörler fetal müdahaleye uygunken tamamen presakral Tip IV uygun değildir; yüksek fetal kanama riski nedeniyle el, bacak (safen ven) veya umbilikal kord venine intraoperatif fetal İV kateter yerleştirilir. ${K8('495–496')}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Maternal ayna sendromu</h3>
      <ul>
        <li>Fetal hidropsla birlikte annenin hidropik fetüs dolaşımını taklit ettiği şiddetli bir preeklampsi biçimidir. ${K8(495)}</li>
        <li>Hiperdinamik durumla ilişkili hipertansiyon, periferik ödem ve pulmoner ödem gelişir; buna karşın trombosit düzeyi ve karaciğer enzimleri tipik olarak normal sınırlarda kalır. ${K8(495)}</li>
        <li>Fetal patofizyolojinin düzeltilmesiyle hemen düzelmez, hayatı tehdit eden maternal komplikasyonlar oluşturabilir ve çoğu durumda doğum gerektirir. ${K8(495)}</li>
      </ul>
    </div>
  </div>

  <h3>Görüntüleme bulgusunu klinik karara çevirmek</h3>
  <p>Ultrasonda saptanan kitlenin büyüklüğü, seri ölçümlerdeki büyüme hızı ve sakrumla ilişkisi farklı sorulara yanıt verir. Fetal MRG, dışarıda görülen kitlenin pelviste nereye kadar uzandığını belirlemeye ve Altman tipini değerlendirmeye yardım eder. ${K8('495')}</p>
  <p>Büyük bir tümör, düşük dirençli damar yatağına giderek daha çok kan çekebilir. Kalp bu şantı yüksek debiyle karşılamaya çalışır. Kalp yetersizliğine fetal hidrops, polihidramnios ve plasentada büyüme eşlik edebilir. Hızla büyüyen kitlenin yırtılıp kanaması ise dolaşımı bozabilecek ikinci bir mekanizmadır. ${K8('495')}</p>
  <p>Hacim/ağırlık oranı ve büyüme hızı, anatomik sınıflamayı tamamlar. Örneğin dışarıdan erişilebilen Tip I bir lezyonda yerleşim cerrahiye elverişli olabilir. Yine de erken tanı, hızlanan büyüme ve hidropsun varlığı prognoz görüşmesinde ayrı ayrı ele alınır. Müdahaleden en fazla yararlanacak hastaları ve en uygun haftayı belirleyen kesin ölçütler yoktur. ${K8('495')}</p>
  <h3>Ablasyon sonuçlarını nasıl yorumlamalı?</h3>
  <p>İntrauterin tedavide radyofrekans ablasyon, embolizasyon, kitleye veya besleyici damara termokoagülasyon ve kist drenajı denenmiştir. Amaç tümörü intrauterin tedavi etmek ve hidropsu önlemektir. Bu tekniklerin genel yararı belirsizdir. ${K8('495')}</p>
  <p>1980–2013 dönemindeki 34 olguluk derlemede önceden hidropsu bulunan 20 fetüsün yalnız altısı sağ kaldı. Teknikleri karşılaştıran ayrı bir değerlendirmede 22 fetüse interstisyel, 11 fetüse vasküler ablasyon uygulandı. Gruplar arasındaki fark için öne sürülen açıklama, tümör dokusunda nekrozun ardından kanama gelişebilmesidir. ${K8('495')}</p>
  <p>Açık eksizyonda kan kaybı bir anda başlayabilir. Bu nedenle ekip, transfüzyon gereksinimi ortaya çıkmadan fetal damar yolunun nasıl sağlanacağını planlar. Kitaptaki ameliyat örneğinde sol bacağa geçici turnike konarak safen ven kateterizasyona hazırlanır. Bu erişimden uyumlu kan, kristaloid veya gerekli resüsitasyon ilacı hızla verilebilir. ${K8('495–496')}</p>
</section>

<section class="wrap blk ders-sec" id="kl40b-cpam">
  <h2>Konjenital pulmoner hava yolu malformasyonu (CPAM / CCAM)</h2>
  <p class="intro">CPAM (tarihsel adıyla CCAM), çoğunlukla tek lobda yer alan, tipik olarak iyi huylu, işlevsiz kistik veya solid akciğer lezyonu olup boyutu arttığında büyük damar ve kalp basısıyla pulmoner hipoplaziye ve hidrops fetalise yol açar. ${K8(496)}</p>

  <ul>
    <li><b>Küçük lezyon.</b> Üçüncü trimesterde küçülebilir. Doğumdan sonra cerrahi eksizyon veya izlem seçenekleri vardır. ${K8('496')}</li>
    <li><b>Baskın büyük kist.</b> İçindeki sıvının amniyotik boşluğa boşaltılması kitle etkisini hafifletebilir. Kesin rezeksiyon böylece doğum sonrasına kalabilir. ${K8('497')}</li>
    <li><b>Solid kitle.</b> Şantın boşaltabileceği bir bölme yoksa açık fetal lobektomi düşünülebilir. Doğuma yakın süren mediastinal basıda plasental destek altında rezeksiyon bir başka seçenektir. ${K8('498')}</li>
  </ul>
  ${sekil('cpam', 'Torakoamniyotik şant hangi iki boşluğu birleştirir?', `Makrokistik lezyonda drenajın şematik kesiti. Büyük plevral efüzyonda iç uç plevral sıvıda yer alır. ${K8('497')}`)}

  <p>Yaklaşık 25.000–35.000 canlı doğumda 1 görülen CPAM’in ayırıcı tanısında bronkopulmoner sekestrasyon, bronkojenik kist, konjenital lober amfizem, nörojenik kist, periferik bronşiyal atrezi ve KDH yer alır. ${K8(496)} Prenatal USG lezyonları makrokistik (&gt;5 mm kist) ve mikrokistik (&lt;5 mm, solid/ekojenik) olarak ayırır; prognoz histolojik tipten çok lezyon boyutuna ve büyüme hızına bağlıdır. ${K8(496)} CVR oranı <code>(uzunluk × yükseklik × genişlik × 0,52) / fetal baş çevresi</code> ile hesaplanır: CVR &lt;0,56 olumsuz postnatal sonuç için %100 negatif belirleyici değere sahipken, CVR &gt;0,56 %33 pozitif belirleyici değer taşır ve CVR &gt;1,6 yüksek hidrops riskini gösterir. ${K8(496)}</p>

  <div class="tbl-wrap">
    <table class="tbl">
      <thead><tr><th>Stocker tipi</th><th>Yer ve sıklık</th><th>Maks. kist</th><th>Tutulum ve özellik</th><th>Malignite ilişkisi</th></tr></thead>
      <tbody>
        <tr><td><strong>Tip 0</strong></td><td>Trakeobronşiyal (%1–3)</td><td>0,5 cm</td><td>Tüm loblar · asiner displazi · mukus hücreleri ve kıkırdak var, iskelet kası yok</td><td>Yok ${K8(496)}</td></tr>
        <tr><td><strong>Tip 1</strong></td><td>Bronşiyal/bronşiyolar (&gt;%65)</td><td>10,0 cm</td><td>%95 tek lob · büyük kist · mukus hücresi %33, kıkırdak %5–10, iskelet kası yok</td><td>Bronşiyoloalveoler karsinom ${K8(496)}</td></tr>
        <tr><td><strong>Tip 2</strong></td><td>Bronşiyolar (%10–15)</td><td>2,5 cm</td><td>Genellikle bir lob · küçük kist · iskelet kası %5, mukus hücresi ve kıkırdak yok</td><td>Yok ${K8(496)}</td></tr>
        <tr><td><strong>Tip 3</strong></td><td>Bronşiyolar/alveoler (%5–8)</td><td>1,5 cm</td><td>Tüm lob/akciğer · hiperplazi/solid adenomatoid · mukus hücresi, kıkırdak ve iskelet kası yok</td><td>Yok ${K8(496)}</td></tr>
        <tr><td><strong>Tip 4</strong></td><td>Distal asiner (%10–15)</td><td>7,0 cm</td><td>Genellikle bir lob · kıkırdak nadir, mukus hücresi ve iskelet kası yok</td><td>Plöropulmoner blastom ${K8(496)}</td></tr>
      </tbody>
    </table>
  </div>

  <ul>
    <li><strong>Hidrops ve steroid:</strong> Hidrops gelişmiş CAM’larda müdahalesiz sağkalım &lt;%5’tir; maternal betametazon yüksek riskli olgularda sağkalımı iyileştirebilir. ${K8(497)}</li>
    <li><strong>Torakoamniyotik şant:</strong> Büyük makrokistik CPAM veya fetal şilotoraks/plevral efüzyonda fetüse İM analjezi/paralizi verilerek şant yerleştirilir; lezyon hacminde %55 ± 21 azalma, hidropsta %83 düzelme ve %68 genel neonatal sağkalım (hidrotoraksta %59) bildirilmiştir; kistlerin bağlantısız olması, şant göçü, kanama, preterm EMR ve koryoamniyonit başlıca sorunlardır. ${K8(497)}</li>
    <li><strong>Açık fetal lobektomi ve EXIT:</strong> Şanta uygun olmayan solid/karışık lezyonlarda hidrops eşliğinde açık lobektomi sonrası 30 günlük sağkalım %50–60 olarak bildirilmiştir; persistan mediastinal basıda EXIT-rezeksiyon (CVR 1,9–3,6 serisinde 9/9 başarılı) uygulanabilir. ${K8(498)}</li>
  </ul>

  <p>Stocker sınıflaması lezyonun köken aldığı düşünülen hava yolu düzeyini esas alır. Tip 0 trakeobronşiyal uçta, Tip 4 ise distal asiner uçta yer alır. Patolojik incelemede kistin büyüklüğü kadar kas tabakasının kalınlığı, mukus hücreleri, kıkırdak ve iskelet kasının bulunması da tiplerin ayrımına katkıda bulunur. ${K8(496)}</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Stocker tipi</th><th>Kist duvarındaki kas tabakası</th></tr></thead><tbody>
    <tr><td>Tip 0</td><td>100–500 µm ${K8(496)}</td></tr>
    <tr><td>Tip 1</td><td>100–300 µm ${K8(496)}</td></tr>
    <tr><td>Tip 2</td><td>50–100 µm ${K8(496)}</td></tr>
    <tr><td>Tip 3</td><td>0–50 µm ${K8(496)}</td></tr>
    <tr><td>Tip 4</td><td>25–100 µm ${K8(496)}</td></tr>
  </tbody></table></div>
  <p>Önceki CCAM adlandırmasında büyük kistli, küçük kistli ve solid adenomatoid lezyonlar sırasıyla Tip I, II ve III olarak yer alır. Prenatal ultrasonda kullanılan mikro/makrokistik ayrım ise görülebilen kist çapına dayanır. Şant tartışılırken histolojik adın yanında sıvı dolu baskın bir bölmenin bulunup bulunmadığı önemlidir. ${K8('496–498')}</p>
  <h3>Bir hacim ölçümü hangi soruyu yanıtlar?</h3>
  <p>Ultrasonda sıvı içeren büyük kist kolayca seçilirken çok sayıda küçük kistin oluşturduğu doku solid görünebilir. Aynı patolojik tipe giren iki lezyonun klinik seyri farklı olabilir. Küçük kalan bir lezyonla, toraksın giderek daha büyük bölümünü kaplayan bir kitlenin akciğer büyümesi üzerindeki etkisi aynı değildir. ${K8('496')}</p>
  <p>CVR hesabında üç dik boyut santimetre cinsinden ölçülür. Bunların çarpımını 0,52 ile çarpmak yaklaşık elipsoit hacmi verir. Baş çevresine bölmek, aynı hacmin farklı büyüklükteki fetüsler için taşıdığı anlamı karşılaştırmayı sağlar. ${K8('496')}</p>
  <p>İki eşik iki ayrı sonuca aittir. İlk çalışma 71 fetüste doğum sonrası olumsuz sonuçları incelemiştir. Oranın 0,56’yı aşması tek başına olumsuz sonucun kesinleştiği anlamına gelmez. Diğer eşik olan 1,6 ise hidrops gelişme riskiyle ilişkilidir. ${K8('496')}</p>
  <p>CVR’si 1,6’dan büyük 24 fetüsün incelendiği ayrı seride, hidropsa anormal ekokardiyografinin eşlik etmesi özellikle önemliydi. Bu birliktelik mortaliteyi ve fetal müdahale gereksinimini öngörmede yardımcı oldu. Böylece hacim ölçümüne kalbin basıya verdiği yanıt da eklenmiş olur. ${K8('496')}</p>
  <h3>Şantın başarısı nasıl izlenir?</h3>
  <p>Makrokistik akciğer lezyonu ya da plevral efüzyon nedeniyle şant takılan 75 fetüsün sonuçları ayrı ölçütlerle değerlendirilmiştir. Kistik kitlenin küçülmesi hacimle, plevral sıvının azalması ise tam veya kısmi düzelmeyle bildirilmiştir. Efüzyonun tamamen kaybolduğu oran %29, kısmen gerilediği oran %71’dir. ${K8('497')}</p>
  <p>Bu seride yenidoğan sağkalımı hidropsun gerilemesi, doğumdaki gebelik haftası, efüzyonun tek taraflı olması ve kitlenin hacmindeki yüzde azalma ile ilişkiliydi. Hidrotoraks için yapılan diğer çalışmada ise şantın yeniden yerleştirilmesi sık gerekmiştir. Bir çalışmanın sağkalım oranı diğerinin hasta grubuna doğrudan uygulanamaz. ${K8('497')}</p>
  <p>Şant tek bir boşluğu drene eder. Kistler arasında bağlantı yoksa bir kist boşalırken diğerleri kalabilir. Yerinden kayma ve kateterin çalışmaması da kitle etkisinin sürmesini açıklayabilir. İşlem sonrasında yalnız kist çapına değil, hidropsa, kanama bulgularına, zarların durumuna ve enfeksiyon riskine de dikkat edilir. ${K8('497')}</p>
  <p>Şilotoraksta sıvı akciğerin çevresinde birikir. Büyük efüzyonun boşaltılması, devam eden akciğer basısını ve hidropsu hafifletebilir. Hidrops gelişmiş olgularda gebelik haftası ve lezyonun yapısı, erken doğum ile fetal tedavinin birlikte değerlendirilmesini gerektirir. ${K8('497')}</p>
  <p>Şantla tedavi edilemeyen hidropik solid lezyonda torakotomiyle kitle çıkarıldığında kalan akciğerin büyümesine alan açılır. Hidrops gerileyebilir. Açık rezeksiyonun karşılığında önemli fetal kanama ve intrauterin resüsitasyon riski üstlenilir. Gebeliğin sonundaki dokuz EXIT-rezeksiyon olgusunda ise işlemler belirgin operatif komplikasyon olmaksızın tamamlanmıştır. ${K8('498')}</p>
</section>

<section class="wrap blk ders-sec" id="kl40b-fizyoloji">
  <h2>Danışmanlık, fetal fizyoloji ve doğrudan fetal anestezi</h2>
  <p class="intro">Fetal cerrahide iki hasta birden yönetilir; anne güvenliği birincil odaktır ve maternal fizyolojik değişiklikler önceki derste özetlendiği gibi dikkate alınır (<a href="#/dersler/klinik/18e">Bölüm 18e</a>). ${K8('498–499')}</p>

  <ul>
    <li><b>Hacim.</b> İkinci trimesterde fetal ağırlığın her kilogramına yaklaşık 110–160 mL kan düşer. Gebeliğin ortasından sonra toplam hacim gebelik haftasından da tahmin edilebilir. ${K8('499')}</li>
    <li><b>Oksijen taşıma.</b> Başlangıçta başlıca taşıyıcı HbF’dir. Erişkin hemoglobininin sentezine geçiş yaklaşık 32. haftada başlar ve kademeli ilerler. ${K8('499')}</li>
    <li><b>Dolaşım rezervi.</b> Fetüsün kalp hızı düştüğünde atım hacmini artırma kapasitesi sınırlıdır. Fetal kanama riski olan bir ameliyatta ekip bu nedenle hem hız hem de dolum hakkında bilgi ister. ${K8('499–500')}</li>
  </ul>
  ${sekil('fetal', 'Gebelik haftası ilerledikçe fetal kan hacmi', `Eğri, gebeliğin ortasından sonrası için verilen denklemi gösterir. Sonuç mL cinsinden toplam tahmini hacimdir. ${K8('499')}`)}

  <p>Acil olmayan olgularda anneyle birkaç günlük çok disiplinli ve tarafsız danışmanlık yapılır; işlemin doğal seyri, tanı sınırlamaları, eşlik eden anomaliler, orta–uzun vadeli sonuçlar, kanıta dayalı ve deneysel yöntem ayrımı ile müdahalesiz izlem veya gebeliği sonlandırma seçenekleri paylaşılır. ${K8(499)} Açık fetal cerrahide fertilite etkilenmiyor görünse de sonraki tüm gebeliklerde klasik sezaryen kesisiyle karşılaştırılabilir veya daha yüksek uterus rüptürü ve ayrışma riski nedeniyle sezaryen gerektiği vurgulanır; eş veya destek kişilerin katılımı sağlanır ancak nihai karar annenindir ve yaşamla bağdaşan haftadaki fetüste acil doğum/resüsitasyon tercihleri önceden konuşulur. ${K8(499)} Empatik gerçekçi bilgilendirme ebeveyn kaygısını azaltır. ${K8(499)}</p>

  <div class="cols">
    <div class="card">
      <h3>Fetal dolaşım, karaciğer ve ısı regülasyonu</h3>
      <ul>
        <li><strong>Kalp debisi (425–550 mL/dk/kg):</strong> Sağ ve sol ventrikül debilerinin toplamıdır; azalmış miyofibril yoğunluğu, olgunlaşmamış Ca²⁺ düzenlemesi (hipokalsemiye duyarlılık), düşük ventriküler kompliyans (Frank-Starling zirvesine yakın çalışma) ve sıvı dolu akciğerlerin dolum kısıtlaması nedeniyle esas olarak <strong>kalp hızına</strong> bağlıdır; orta dereceli ön yük değişimi debiyi çok az etkiler. ${K8(499)}</li>
        <li><strong>Kan hacmi ve Hb:</strong> Fetal-plasental hacmin 2/3’ü plasentadadır (plasenta debinin ~%40’ını alır). 2. trimester hacim 110–160 mL/kg, gebeliğin ortasından sonra <code>11,2 × gebelik haftası − 209,4 (mL)</code>; Hb 17. hf’de 11 g/dL → termde 18 g/dL (32. hf’de HbA’ya kayma). Akciğer epiteli trakeadan dışarı akan &gt;100 mL/kg/gün sıvı üretir. ${K8('499–500')}</li>
        <li><strong>Karaciğer ve trombositler:</strong> Fetal karaciğer enzimleri olgunlaşmamış olsa da ilaçlar metabolize edilir ve umbilikal dolaşım ilaç beyin/kalbe ulaşmadan ilk geçiş metabolizması sağlar; trombositler 5. hf’de ortaya çıkar, 1. trimester sonunda ~150×10⁹/L ve 22. hf’de erişkin aralığına ulaşır. ${K8(500)}</li>
        <li><strong>Isı ve intraop monitörizasyon:</strong> Fetüs termojenez yapamaz; insan fetüsünde hipotermi <strong>bradikardi</strong> yaptığından anne sıcak hava üflemeli ısıtıcıyla ısıtılır ve intrauterin yıkama ısıtılmış sıvıyla yapılır. ${K8(500)} İntraoperatif USG ile FHR, kasılma, dolum, duktus arteriyozus ve umbilikal arter akımı izlenir (diyastolik akım kaybı/terslenmesi fetal distres işaretidir); koyun modellerinde kord basısında nabız oksimetresi desatürasyonu bradikardiden önce saptanmıştır. ${K8(500)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Ağrı algısı, doğrudan fetal ilaçlar ve nörotoksisite</h3>
      <ul>
        <li><strong>Nörogelişim çizelgesi:</strong> 16–18. hf’de hipofiz-adrenal ve sempatoadrenal stres yanıtı başlar (ancak omurilik/beyin sapı/bazal gangliyon aracılıdır; stres hormon düşüşü yeterli analjezinin mutlak kanıtı değildir). Deri basınç/sıcaklık terminalleri 6–10. hf, nosiseptörler 10–17. hf, korteksten bağımsız refleks çekme 19. hf’de görülebilir. Talamik lifler görsel alt tabakaya 20–22, görsel kortekse 23–27, somatosensoriyel kortekse 24–30, işitsel tabakaya 26–28. hf’de ulaşır; kortikal EEG 24. hf’de kayıt süresinin %2’sinde, 34. hf’de %80’inde saptanır (24. hf öncesi bilinçli ağrı olası değildir). ${K8('500–501')}</li>
        <li><strong>Doğrudan fetal anestezi:</strong> Stres yanıtını ve hareketi kesmek için USG ile veya direkt bakıda fetüse İM <strong>fentanil 10–20 µg/kg</strong> + profilaktik İM <strong>atropin 20 µg/kg</strong> + kas gevşetici (<strong>roküronyum</strong> İM 2,5 mg/kg veya UV 1,0 mg/kg; <strong>vekuronyum</strong> İM 0,25 mg/kg veya İV 0,1 mg/kg; başlangıç 2–5 dk, süre 1–2 saat) genelde tek enjeksiyonda verilir. ${K8(501)}</li>
        <li><strong>Volatil transfer ve nörotoksisite:</strong> Sezaryende yaklaşık 10 dk genel anesteziden sonra izofluran F/M oranı ~0,7, 3 dk’da N₂O 0,83’tür; hayvan deneylerinde &gt;2 MAK maternal debiyi düşürerek uterin perfüzyonu %30’a kadar azaltabilmiştir, yüksek desfluran orta-şiddetli fetal LV disfonksiyonu, yüksek sevofluran epileptiform EEG/nöbet yapabilir. ${K8(501)} 2016 FDA uyarısı &lt;3 yaş veya 3. trimesterde uzun/tekrarlayan GA’ya dikkat çeker; kısa maruziyet ve sezaryen sonrası 5 yaş öğrenme güçlüğü açısından zarar gösterilmemiştir (bu sonuçları izlemek için NCT02591745 numaralı kayıt oluşturulmuştur). ${K8('501–502')}</li>
      </ul>
    </div>
  </div>

  <div class="tbl-wrap">
    <table class="tbl">
      <thead><tr><th>Koagülasyon testi (Tablo 63.6)</th><th>19–23. hf</th><th>24–29. hf</th><th>30–38. hf</th><th>Term yenidoğan</th></tr></thead>
      <tbody>
        <tr><td><strong>PT (sn)</strong></td><td>32,5 (19–45)</td><td>32,2 (19–44)</td><td>22,6 (16–30)</td><td>16,7 (12–24) ${K8(500)}</td></tr>
        <tr><td><strong>PT (INR)</strong></td><td>6,4 (1,7–11,1)</td><td>6,2 (2,1–10,6)</td><td>3,0 (1,5–5,0)</td><td>1,7 (0,9–2,7) ${K8(500)}</td></tr>
        <tr><td><strong>aPTT (sn)</strong></td><td>169 (83–250)</td><td>154,0 (87–210)</td><td>104,8 (76–128)</td><td>44,3 (35–52) ${K8(500)}</td></tr>
        <tr><td><strong>TCT (sn)</strong></td><td>34,2 (24–44)</td><td>26,2 (24–28)</td><td>21,4 (17–23)</td><td>20,4 (15–25) ${K8(500)}</td></tr>
      </tbody>
    </table>
  </div>
  <p>Pıhtılaşma faktörleri maternal dolaşımdan bağımsız sentezlenir ve plasentayı geçmez; düzeyleri gebelik haftasıyla yükselse de doku hasarına yanıt olarak pıhtı oluşumu gebelik boyunca ve yaşamın ilk 6 ayında erişkinlere göre azalmıştır. ${K8(500)}</p>

  <h3>İki hastanın onam görüşmesi</h3>
  <p>Anestezist annenin öyküsünü, muayenesini ve gebeliğe bağlı fizyolojik değişiklikleri değerlendirir. Fetal girişimden beklenen yarar için annenin üstleneceği riskin kabul edilebilir düzeyde olup olmadığını ekiple tartışır. Cerrah, ultrasonografi uzmanı ve maternal-fetal tıp hekimi de planlamaya etkin katılır. ${K8('499')}</p>
  <p>Düzenli ekip görüşmesinde hemşirelik gereksinimleri, ameliyathane donanımı, personel ve sonraki bakım da ele alınır. Genetik danışman ve sosyal hizmet uzmanı aileye destek olabilir. Gereksinime göre palyatif bakım, etik danışmanlık veya manevi destek istenebilir. Her ekip üyesi kendi alanını açıklar ve diğer ekip üyelerinin aktardığı genel planı bilir. ${K8('499')}</p>
  <p>Anneye yalnız ameliyat gününde ne olacağı anlatılmaz. Görüşmede gebeliğin geri kalanının nasıl izleneceği, doğum zamanı ve biçimi, yenidoğan bakımının kapsamı ve ilerideki gebelikler de ele alınır. Aileye bilinen sonuçlar, belirsizlikler ve işlem yapılmazsa beklenen seyir konusunda somut bilgi verilir. ${K8('499')}</p>
  <p>Fetüs uterus dışında yaşamla bağdaşan bir haftadaysa beklenmeyen fetal distres ayrıca konuşulur. İntrauterin tedavi sonuç vermezse acil doğum ve yenidoğan resüsitasyonu konusunda annenin isteği önceden öğrenilir. Acil olmayan işlemde karar vermek için yeterli süre tanınır. Yakınların katılımı annenin bilgilendirilmiş kararını destekler. ${K8('499')}</p>
  <h3>İzlemde görülen değişiklik nereden kaynaklanabilir?</h3>
  <p>Anneye verilen ilacın maternal kan basıncını değiştirmesi, uterus aktivitesinin artması ve belirgin maternal hipokarbi uteroplasental kan akımını azaltabilir. Fetal tarafta ise cerrahi manipülasyonun yanı sıra inferior vena kava, mediasten veya umbilikal kord üzerine doğrudan bası dolaşımı bozabilir. Aynı kalp hızı değişikliğinin farklı nedenleri olabileceğinden anne ve fetüs birlikte değerlendirilir. ${K8('499–500')}</p>
  <p>İntrauterin transfüzyonda beklenmedik fetal hareket iğnenin umbilikal damarı yaralamasına yol açabilir. İkizden ikize transfüzyon sendromunda yüzeyel plasental damarlara uygulanan lazer ise fetüsün kanlanması için önemli bir damarı etkileyebilir. Bu nedenle kalp hızı ve dolaşım, küçük bir girişimde de açık cerrahide olduğu kadar önem taşır. ${K8('500')}</p>
  <p>Doğum eyleminde dış Doppler veya skalp elektroduyla kalp hızı izlenebilir. Fetal girişimde ekokardiyografi, nabız oksimetresi ve umbilikal arter Doppleri farklı soruları yanıtlar. EXIT sırasında baş doğurtulduktan sonra skalp elektrodu da kullanılabilmiştir. Ultrason probunun girişime kılavuzluk etmesi veya cerrahi alanı kapatması, sürekli görüntü almayı engelleyebilir. ${K8('500')}</p>
  <p>Umbilikal arterde diyastol sonu akımın kaybolması veya tersine dönmesi artmış perinatal morbidite ve mortaliteyle ilişkilidir. Kalbin dolumu ve kasılması ile duktus arteriyozus akımı aynı incelemede değerlendirilebilir. Sorun saptanırsa plasental bağlantının korunup korunmadığına bakılır ve kord ya da plasenta üzerindeki bası giderilir. ${K8('500')}</p>
  <p>Azalan umbilikal akımı ilk hangi monitörün göstereceği her durumda aynı değildir. Deneysel kord basısında kuzu fetüsünde satürasyon önce düşmüştür. İnsanlarda doğum eylemindeki izlemlerde kalp hızının desatürasyondan önce yavaşladığı da bildirilmiştir. Bu nedenle tek bir normal ölçümle başka bir monitördeki bozulmayı göz ardı etmemek gerekir. ${K8('500')}</p>
  <p>Hemodinami düzelmiyorsa maternal basıncı, debiyi ve uterus gevşemesini desteklemek gerekebilir. Bazı durumlarda fetüse doğrudan resüsitasyon ilacı uygulanır. Gebelik haftası uygunsa ve önceden planlanmışsa doğum ve uterus dışında resüsitasyon gündeme gelir. ${K8('500')}</p>
  <h3>Isı, akciğer sıvısı ve hemostaz</h3>
  <p>Fetal akciğerin ürettiği sıvı akciğerleri genişleterek gelişimlerini destekler. Trakeadan çıkan fazlası yutulur ya da amniyotik sıvıya katılır. Sıvı dolu akciğerler aynı zamanda ventriküllerin daha fazla dolmasını mekanik olarak sınırlar. Bu ilişki, dolaşım bozulduğunda kalp hızının neden yakından izlendiğini açıklar. ${K8('499–500')}</p>
  <p>Fetüsün sıcaklığını çevresindeki amniyotik sıvı ve plasental dolaşım yoluyla anne belirler. İndüksiyonla maternal santral sıcaklık düşebilir. Histerotomi ve fetal dokuların açığa çıkması buna doğrudan ısı kaybı ekler. Koyun fetüsünde soğumayla taşikardi ve hipertansiyon bildirilmesine karşılık insan gözlemlerinde bradikardi öne çıkar. ${K8('500')}</p>
  <p>Açık cerrahide anne sıcaklığı ile intrauterin sıvı sıcaklığının izlenmesi birbirini tamamlar. Basit invazif girişimde de annenin normotermisini korumak için sıcak hava üflemeli ısıtma kullanılabilir. Fetüsü çevreleyen sıvı kaybedildiğinde bunun ısıtılmış sıvıyla yerine konması özellikle önemlidir. ${K8('500')}</p>
  <p>Tablodaki koagülasyon değerleri umbilikal korddan alınan örneklere dayanır. İlk sayı ortalamayı, parantez içi değerler araştırılan popülasyonun %95’ini kapsayan sınırları gösterir. Aynı testin süresi gebelik haftasına göre önemli ölçüde değişir. Bu nedenle fetal bir sonucu yorumlarken önce uygun gebelik haftası sütununa bakılır. ${K8('500')}</p>
  <h3>Refleks, stres yanıtı ve analjezi</h3>
  <p>Deriye uygulanan ağrılı uyaran periferik afferentten omurilikteki ara nörona, oradan motor nörona iletilebilir. Bu kısa yol çekilme hareketini oluşturur. Bilinçli algı için ise uyaranın birincil duyu korteksine iletilmesi ve daha ileri kortikal bağlantıların gelişmesi gerekir. Fetal hareketi gözlemek, tek başına kortikal ağrı deneyimini göstermez. ${K8('500–501')}</p>
  <p>Kortekse ulaşan bir lifin görülmesi ile işlevsel ağın olgunlaşması farklı bulgulardır. Korteksin büyümesi, bağlantıların yeniden düzenlenmesi ve diğer merkezi yapılarla ağ kurulması zaman alır. EEG’de gebelik haftası ilerledikçe hem kortikal etkinliğin görüldüğü süre artar hem de örüntüler belirginleşir. ${K8('501')}</p>
  <p>Prematüre yenidoğanlarda cerrahi sırasında opioid verilmesi adrenalin, noradrenalin, glukagon, aldosteron ve kortikosteron yanıtlarını, ayrıca glukoz ve laktat değişikliklerini azaltabilir. Fetüste girişime verilen hormonal yanıt da opioidlerle hafifler. Ancak bir hormon düzeyindeki düşüşten tek başına analjezinin yeterli olduğu sonucu çıkarılamaz. ${K8('501')}</p>
  <p>Tedavisiz fetal stresin uzun vadeli sonuçları ve bilinçli ağrı algısının başladığı kesin hafta bilinmez. Kaynak, yenidoğan ve fetüslerde 35 yılı aşan uygulama deneyimini de dikkate alarak ağrılı fetal girişimlerde analjezi verilmesini önerir. İstenen etkiler arasında dolaşım stresini sınırlamak ve cerrahi sırasında hareketi önlemeye yardımcı olmak da yer alır. ${K8('501')}</p>
  <p>İlaç uygulama yolu girişimin hedefiyle ilişkilidir. Kord veya plasenta üzerinde yapılan fetoskopide anneden geçen remifentanil yeterli hareketsizlik sağlayabilir. Şant yerleştirilmesi, fetal kalp girişimi veya endoskopik miyelomeningosel onarımı gibi işlemlerde ise doğrudan fetal doku uyarılır. Bu durumlarda opioid analjezisi ve gerektiğinde ayrıca nöromüsküler blok planlanır. ${K8('501–502')}</p>
  <h3>Plasental geçiş ve uzun dönem sonuçları</h3>
  <p>Volatil anesteziğin fetal düzeyi hem anneye verilen konsantrasyona hem de uygulama süresine bağlıdır. Sevofluran ve desfluranın geçişi izoflurana benzer görünse de kaynakta bu iki ilaç için insan fetüsünde ölçülmüş fetal/maternal oran bildirilmez. İzofluran ve nitröz oksit için verilen oranlar farklı maruziyet sürelerine aittir. ${K8('501')}</p>
  <p>Yüksek volatil düzeylerinde fetal miyokard baskılanabilir ve asidoz ağırlaşabilir. Yüksek desfluran düzeyleriyle sol ventrikül sistolik disfonksiyonu arasındaki ilişki retrospektif ekokardiyografi verisine dayanır. Sevofluranla epileptiform EEG ve nöbet ise olgu bildirimlerinde görülmüştür. Bu bulgular uterin gevşeme sağlarken volatil gereksinimini azaltan tekniklere ilgiyi açıklamaktadır. ${K8('501')}</p>
  <p>Gelişmekte olan beyinle ilgili kanıtın kaynağı önemlidir. Hayvan modellerinde histolojik değişiklikler, bellek ve öğrenme sorunları bildirilmiştir. İnsan dışı primatlarda bebeklikte tekrarlanan sevofluran maruziyeti sonrasında 1–2 yaşta bilişsel ve davranışsal değişiklikler saptanmıştır. Bu bulgulardan insan fetüsündeki etki büyüklüğü çıkarılamaz. ${K8('501–502')}</p>
  <p>İnsanlarda kısa bir anesteziyi inceleyen iki ileriye dönük çalışma uzun vadeli nörogelişimsel bozulma göstermemiştir. Sezaryendeki genel anesteziyle beş yaşındaki öğrenme güçlüğü arasında da geriye dönük çalışmada ilişki bulunmamıştır. Bu çalışmalar fetal cerrahide tekrarlanan veya uzun maruziyetin doğrudan karşılığını vermez. ${K8('502')}</p>
  <p>Kaynağın yayımlandığı dönemde fetal cerrahi sırasında anestezi alanların nörobilişsel sonuçlarını doğrudan karşılaştıran bir çalışma yoktu. Belirli bir genel anesteziğin üstünlüğü veya fetal dönemdeki maruziyetin yenidoğan döneminden daha zararlı olduğu gösterilmemişti. Aynı çocukların daha sonra yeniden anestezi alabilmesi, uzun süreli kayıtlarda etkileri birbirinden ayırmayı güçleştirir. ${K8('502')}</p>
</section>

<section class="wrap blk ders-sec" id="kl40b-acik">
  <h2>Açık fetal cerrahide perioperatif yönetim ve tokoliz</h2>
  <p class="intro">Histerotomi gerektiren açık fetal cerrahi öncelikle genel anestezi altında yapılır; derin uterin gevşeme, sıkı maternal hemodinami ve sıvı kısıtlaması (pulmoner ödemden korunmak için), fetal izlem ve yoğun postoperatif tokoliz gerektirir. ${K8('502–505')}</p>

  <ul>
    <li><b>İndüksiyondan önce</b> kalp hızı, sistolik işlev ve umbilikal akım için başlangıç bulgularını kaydedin. ${K8('503')}</li>
    <li><b>Manipülasyon sırasında</b> kalp hızında veya kontraktilitede bozulma görülürse kordun ve plasentanın bası altında olup olmadığını kontrol edin. ${K8('500')}</li>
    <li><b>Anne tarafında</b> kan basıncını, kalp debisini ve uterusun gevşekliğini değerlendirin. Gerektiğinde fetal resüsitasyon hazırlığını uygulamaya geçirin. ${K8('500')}</li>
  </ul>
  ${sekil('acik', 'Açık fetal cerrahide kord basısı ve venöz dönüş', `Boyuna damar kesiti şematiktir. Hücre hareketi akım yönünü gösterir, hız ölçeği yoktur. ${K8('500')}`)}

  <p><strong>Basit invazif girişimlerde anestezi:</strong> USG eşliğindeki işlemler ve 2–5 mm trokarlı fetoskopilerde karın duvarına lokal anestezik infiltrasyonu (± hafif sedasyon) çoğu zaman yeterlidir; anne hareketsizliği, uyumsuzluk veya mini-laparotomi gerekirse nöroaksiyel blok tercih edilir, GA nadir gerekir (plasenta/pozisyon zorluğu veya dışarı alma gerektiren MMC dışında). ${K8(502)} Maternal pulmoner ödemi önlemek için amniyotik boşluğa aşırı basınçlı kristaloid yıkamadan kaçınılır; maternal remifentanil infüzyonu (0,1 µg/kg/dk) fetoskopide diazepama göre fetal hareketi daha iyi azaltır ama doğrudan fetal girişimlerde hareketsizliği garanti etmez. ${K8(502)} Tüm invazif işlemlerden önce kiloya göre hesaplı ve steril etiketli atropin (20 µg/kg) ile epinefrin (10 µg/kg) cerrahi sahaya aktarılır ve uterus dışında yaşamın mümkün olduğu haftalarda dirençli bradikardi için acil sezaryen hazırlığı yapılır. ${K8(502)} Açık fetal cerrahide ise tam bir perioperatif paket uygulanır: ${K8('502–505')}</p>

  <ul>
    <li><strong>Preoperatif hazırlık (Kutu 63.2):</strong> Partiküler olmayan antiasit, preop rektal indometasin, postoperatif analjezi için epidural kateter (test dozuyla), cross-match uyumlu maternal kan ve fetal kan (O-negatif, CMV-negatif, ışınlanmış, lökositten arındırılmış, anneyle cross-match uyumlu) ve steril sahada fetal resüsitasyon ilaçları (atropin 20 µg/kg, epinefrin 10 µg/kg, kristaloid 10 mL/kg) hazırlanır. ${K8('503')}</li>
    <li><strong>İndüksiyon ve hemodinami:</strong> Sol uterin yer değiştirme, 3 dk preoksijenasyon, hızlı-seri indüksiyon, FiO₂ &gt;%50, ETCO₂ 28–32 mmHg, geniş İV + arteriyel hat (arter hattı yoksa beklenmedik instabilite için bir maternal kol erişilebilir bırakılır), alt ekstremite kompresyon cihazları, anne ısıtması ve sıvı kısıtlaması (&lt;2 L; bazı ekipler &lt;500 mL uygular ancak şiddetli kısıtlamanın kanıtlanmış yararı yoktur). ${K8('503–504')} SİB bazalin ±%10’unda, OAB &gt;65 mmHg tutulur (fenilefrin fetal asit-bazda küçük kaymalar yapabilse de kullanılabilir; efedrin ve/veya glikopirolat anne kalp hızı ve debisini korur). ${K8('503–504')}</li>
    <li><strong>Uterin gevşeme seçenekleri:</strong> Histerotomi öncesi end-tidal <strong>≥2 MAK</strong> (3 MAK’a dek) volatil veya fetal LV disfonksiyonunu/nöbet riskini azaltmak için <strong>1,0–1,5 MAK</strong> volatil + İV propofol ve remifentanil (koyun deneyinde fetal propofol düzeyi anneden belirgin düşüktür; remifentanil gebelikte benzer kinetiğe sahiptir ve plasentayı kolayca geçer); ek gevşemede İV nitrogliserin bolusu (50–200 µg) veya infüzyonu; MH riskinde EXIT için bildirilen seçenek nöraksiyel + İV NTG’dir (20 µg/kg/dk’ya dek). ${K8('503–504')}</li>
    <li><strong>Histerotomi, acil doğum ve kapatma:</strong> Plasentadan uzakta emilebilir laktomer zımbalı stapler kullanılır (gevşemiş uterusta kanamayı önler ve zarları endometriyuma sabitler); ısıtılmış kristaloid yıkama ve intrauterin sıcaklık izlemi yapılır. ${K8(504)} Yüksek fetal kanama riskinde fetal İV hat (veya acilde sahadan umbilikal ven) kullanılır; maternal kollapsta <strong>4. dakikada</strong> yanıt yoksa acil doğum yapılır. ${K8(504)} Kapatma başlarken 20 dk’da İV <strong>MgSO₄ 4–6 g yükleme</strong> → <strong>1–2 g/saat infüzyon</strong> (~24 saat) başlatılıp volatil kesilir ve epidural çalıştırılır (MgSO₄ nedeniyle maternal NMB uzamasına karşı nöromüsküler monitörizasyon şarttır). ${K8('503–505')}</li>
    <li><strong>Postoperatif tokoliz, analjezi ve takip:</strong> 2–3 gün sürekli uterus takibi ve gebelik haftası ile fetal duruma göre süre belirlenerek FHR takibi; indometazin, nifedipin, terbutalin gerekebilir ve indometazin alanlarda duktus arteriyozusun erken kapanmasını izlemek için periyodik fetal EKO yapılır; Avrupa’da oksitosin antagonisti atosiban daha az maternal yan etkiyle kullanılır (ABD’de kullanılmaz). ${K8(505)} Basit invaziflerde oral opioid/asetaminofen, açık cerrahide 1–2 gün düşük doz epidural veya İV HKA verilir (yetersiz ağrı kontrolü oksitosini artırıp erken doğumu tetikleyebilir; opioidler FHR değişkenliğini azaltabilir). ${K8(505)} Hasta ilk birkaç hafta merkeze yakın kalır, akciğer olgunlaştırma için steroid gerekebilir ve doğum genellikle 37. haftada sezaryenle planlanır. ${K8(505)}</li>
  </ul>

  <h3>Fetoskopiden histerotomiye geçildiğinde plan nasıl değişir?</h3>
  <p>Lokal infiltrasyona eklenen opioid veya benzodiazepin annenin ağrısını ve kaygısını azaltabilir. Plasental geçiş fetal hareketi de azaltabilir. Ancak iğnenin kordda ya da kateterin toraksta sabit kalması gereken bir girişimde hareketin tamamen ortadan kalkacağı varsayılmaz. Doğrudan fetal kas gevşetici gereksinimi işlemin bu özelliğine göre değerlendirilir. ${K8('502')}</p>
  <p>Transfüzyon iğnesinin veya torasik kateterin yerinden oynaması travmaya, kanamaya veya umbilikal dolaşım bozukluğuna neden olabilir. Ağrılı işlemlerde doğrudan opioid eklenmesi, volatil anesteziğin plasentadan geçtiği genel anestezi sırasında da gerekebilir. Analjezi ve hareketsizlik planlandığında ekip her iki amaca hangi ilaçla ulaşacağını önceden belirler. ${K8('502')}</p>
  <p>Steril alana aktarılan resüsitasyon enjektörlerinde ilaç adı ve tahmini fetal ağırlığa göre hesaplanmış doz bulunur. Aciliyet ve erişime göre cerrah ilacı ultrason eşliğinde intramüsküler, intravenöz veya intrakardiyak uygulayabilir. İntrauterin resüsitasyona rağmen bradikardi sürerse, yaşamla bağdaşan haftada anestezist acil maternal genel anesteziye ve yenidoğan ekibine destek vermeye hazırlanır. ${K8('502')}</p>
  <p>Açık yaklaşımda cerrahi uyaran ve kan kaybı potansiyeli artar. Fetüse doğrudan erişim bir yandan ilaç ve kan verilmesine olanak tanırken diğer yandan manipülasyona bağlı dolaşım bozukluğuna yol açabilir. Anne ve fetüs için eşzamanlı resüsitasyon ile gerektiğinde acil doğum olasılığı ameliyathane planına girer. ${K8('502')}</p>
  <h3>İndüksiyondan histerotomiye</h3>
  <p>Anne muayenesi tamamlanır. Ayrıntılı fetal değerlendirmede eşlik eden anomaliler araştırılır, fetal ağırlık tahmin edilir ve plasentanın konumu kaydedilir. Tahmini ağırlık, önceden hazırlanacak fetal ilaç dozlarını belirler. İndüksiyondan önceki ekokardiyografi ve kord akımı kaydı, pozisyon ve anestezi değişikliklerinden sonraki bulgularla karşılaştırılabilir. ${K8('503')}</p>
  <p>Standart maternal monitörler takılır, sol uterin yer değiştirme sağlanır. Gebe için uygun antibiyotik profilaksisi, idrar sondası ve venöz tromboz profilaksisi de hazırlığa dahildir. Geniş venöz yol olası hızlı kan kaybına karşı kullanılabilir. Arter kateteri yoksa bir kol, cerrahi örtüler yerleştirildikten sonra da erişilebilir kalmalıdır. ${K8('503')}</p>
  <p>Anestezi indüksiyonunu izleyen ilk dönemde olağan anestezik konsantrasyonlar kullanılır. Cerrahi ve uterus insizyonu yaklaşırken gevşemeye göre konsantrasyon artırılır. Ventilasyon ayarlanırken belirgin hipokarbiden korunulur. Annenin basınç ve kalp hızının izlenmesi, yüksek volatil düzeylerinin maternal debi ve uteroplasental perfüzyon üzerindeki etkisini tanımaya yardımcı olur. ${K8('503–504')}</p>
  <p>Uterusun gevşekliği cerrahi olarak değerlendirilir. Kasılma sürüyorsa volatil düzeyi artırılabilir veya nitrogliserin eklenebilir. Daha düşük volatil konsantrasyonunu intravenöz ilaçlarla tamamlayan yaklaşımda amaç fetal maruziyeti azaltırken yeterli cerrahi gevşemeyi sürdürmektir. Uterus gevşek kaldığı sürece bir tekniğin diğerine göre daha iyi fetal sonuç verdiği gösterilmemiştir. ${K8('504')}</p>
  <p>Malign hipertermi duyarlılığı olan bir hastada volatil anesteziğe alternatif olarak bildirilen yüksek doz nitrogliserin uygulaması bir EXIT deneyimidir. Maternal pulmoner ödem riski nedeniyle bu deneyimdeki dozu bütün açık fetal ameliyatlar için olağan doz olarak kullanmak uygun değildir. Tokolitik kullanılan hastada intravenöz sıvı planı da bu riskle birlikte değerlendirilir. ${K8('504')}</p>
  <h3>Açık uterus ve beklenmeyen kanama</h3>
  <p>Uterus dışarı alındığında plasenta sınırı ultrasonla belirlenir. Küçük başlangıç insizyonu plasentadan uzakta açılır ve zımbalı cihazla genişletilir. Zarların endometriyuma tutturulması ile kesi kenarındaki kanamanın sınırlandırılması aynı işlemin iki amacıdır. Gevşek uterusta kanama hızla artabileceğinden cerrahi sahayı izlemek ve cerrahla sürekli iletişim kurmak gerekir. ${K8('504')}</p>
  <p>Histerotomi sonrasında doğrudan fetal monitör takılabilir. Kalp hızına ek olarak ventrikül işlevi ve umbilikal akım aralıklı değerlendirilir. Bulgular birbirini açıklamıyorsa nadiren kord kan gazı örneklemesine başvurulabilir. Opioid ve kas gevşetici uterus açılmadan ultrason eşliğinde ya da açıldıktan sonra fetüs görülerek verilebilir. ${K8('504')}</p>
  <p>Isı kaybını önlemek için amniyotik sıvı kaybı ısıtılmış kristaloidle karşılanır. Fetal damara verilen kan ve sıvılar da ısıtılır. Kitle eksizyonunda kan kaybı bekleniyorsa tercih önceden sağlanmış fetal intravenöz erişimdir. Acilde periferik yol yoksa cerrahi sahada umbilikal ven kateterize edilerek transfüzyon yapılabilir. ${K8('504')}</p>
  <p>Maternal kollapsta doğum kararının gerekçesi annenin dolaşımıdır. Dördüncü dakika sonunda resüsitasyona rağmen yeterli maternal hemodinami sağlanamamışsa acil doğum aortokaval basıyı azaltarak maternal resüsitasyonu kolaylaştırabilir. Bu olasılık nedeniyle neonatolog ve yenidoğan resüsitasyon ekibi gerektiğinde hemen devreye girebilmelidir. ${K8('504')}</p>
  <h3>Kapatma ve izlem</h3>
  <p>Uterus kapatılırken tokolizin devamı için magnezyum yüklemesi yapılır. Volatil anestezik yükleme tamamlanınca belirgin azaltılır veya kesilir. Test dozu uygulanmış epiduralden anestezi başlatılabilir, gerektiğinde intravenöz opioid, propofol veya volatil ajanla desteklenir. Anne uyanınca hemodinami ve nöromüsküler geri dönüş yeterliyse trakeal tüp çıkarılır. ${K8('504')}</p>
  <p>Tokoliz gereksinimi girişimin büyüklüğüne göre değişir. Kordosentez veya intrauterin transfüzyondan sonra rutin tokoliz gerekmez. Şant takılması ya da fetoskopi öncesi indometazinle profilaksi yapılabilir, bu hastalarda ek postoperatif tokolitik nadiren gerekir. Açık cerrahiden sonra ise erken uterus kasılmaları sıktır ve magnezyum infüzyonu yaklaşık 24 saat veya daha uzun sürdürülebilir. ${K8('504–505')}</p>
  <p>Fetal ultrason ve kalp hızı izlemi sırasında enfeksiyon, kalp yetersizliği, intrakraniyal kanama, oligohidramnios ve fetal kayıp olasılığı değerlendirilir. Maternal bakımda kanama, yara enfeksiyonu, venöz tromboembolizm ve ağrı da izlenir. Pulmoner ödemden şüphelenildiğinde akciğer grafisi çekilir ve gereksinime göre yoğun bakıma devir planlanır. ${K8('505')}</p>
  <p>Açık cerrahi sonrasında epiduralde düşük doz lokal anestezik ile opioid birlikte kullanılabilir. İntravenöz hasta kontrollü opioid, epiduralin alternatifi olabileceği gibi epidural kesildikten sonra da kullanılabilir. Opioid alan hastada fetal kalp hızı değişkenliğinin azalabileceğini bilmek monitörün yorumlanmasına yardım eder. ${K8('505')}</p>
  <p>Hasta taburcu olduğunda gebeliğin güvenliği ve fetal büyüme periyodik olarak değerlendirilir. İlk haftalarda merkeze yakın kalması önerilir, çünkü zarların erken açılması, enfeksiyon, preterm eylem ve uterus rüptürü görülebilir. Eylem erken başlarsa yakın tarihli histerotomi nedeniyle acil sezaryen gerekebilir. Planlanan 37. hafta bu olasılığa göre yeniden değerlendirilir. ${K8('505')}</p>
</section>

<section class="wrap blk ders-sec" id="kl40b-exit">
  <h2>İntrapartum ekstrauterin tedavi (EXIT) ve gelecek yönelimler</h2>
  <p class="intro">EXIT prosedürü, fetüs uteroplasental dolaşımla ("plasental baypas") oksijenlenmeye devam ederken güvenli hava yolu açılmasını, kitle rezeksiyonunu veya doğum öncesi EKMO’ya geçişi sağlar. ${K8('505–507')}</p>


  ${sekil('exit', 'EXIT sırasında kord ne zaman klemplenir?', `Entübasyonun yerini ve akciğer ventilasyonunun etkisini ayrı ayrı değerlendirin. Dallar iki farklı oksijenasyon yanıtını gösterir. ${K8('506–507')}`)}

  <div class="cols">
    <div class="card">
      <h3>EXIT endikasyonları (Tablo 63.7)</h3>
      <ul>
        <li><strong>Hava yolu basısı/obstrüksiyonu:</strong> İntrensek (CHAOS, laringeal atrezi/stenoz/veb/kist, trakeal atrezi/stenoz), ekstrensek (servikal teratom, kistik higroma, epulis, guatr, hemanjiyom, lenfanjiyom, nöroblastom), kraniyofasiyal malformasyon ve iyatrojenik (KDH FETO balon çıkarma). ${K8(505)}</li>
        <li><strong>Rezeksiyon / EKMO / Uzun cerrahi:</strong> İntratorasik kitleler (bronkojenik kist, sekestrasyon, CPAM, mediastinal kitle, göğüs tümörü), kardiyopulmoner bozukluklar (sağlam/defektif atriyal septumlu aort stenozu veya HLHS, ciddi KDH’de EKMO köprüsü) ve yapışık ikiz ayrılması. ${K8(505)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Fetal izlem, oksijenasyon ve doğum geçişi</h3>
      <ul>
        <li><strong>Hazırlık ve doğurtma:</strong> Taşınabilir EXIT arabası ve kontrol listesi; manometreli steril ventilasyon devresi, çeşitli ETT/laringoskoplar, rijit/fleksibl bronkoskop, kalsiyum/atropin/epinefrin ve fetal O(-) kan hazır. ${K8(506)} Genelde yalnızca baş ve omuzlar doğurtulur (göğüs girişiminde tüm vücut); ele <strong>nabız oksimetresi</strong> konur, ısıtılmış kristaloidle uterus yıkanır ve kord sıkışmasından kaçınılır. ${K8(506)}</li>
        <li><strong>Anestezi:</strong> ≥2 MAK volatil veya nöraksiyel + İV NTG (1–10 µg/kg/dk; plasentada büyük oranda metabolize olur, uzun infüzyonda arteriyel hat + pulmoner ödem izlemi) ± remifentanil (0,1–0,3 µg/kg/dk); gerekirse fetüse İM fentanil (5–15 µg/kg) veya morfin (0,1 mg/kg) + roküronyum (2,5 mg/kg)/vekuronyum (0,3 mg/kg) ± atropin (20 µg/kg) verilir (ancak fetal serum düzeyleri belirgin değişkenlik gösterir). ${K8(506)}</li>
        <li><strong>SpO₂ eşiği ve geçiş:</strong> Ventilasyon öncesi fetal SpO₂ <strong>%40–70</strong> iken ventilasyonla <strong>&gt;%90</strong>’a çıkmalıdır (kapnografiyle ETT doğrulanır, gerekirse sürfaktan verilir); düzelmezse <strong>kord klemplenmeden EKMO</strong> başlatılır. ${K8(507)} Kord klempleme anında volatil <strong>0,5 MAK</strong>’a düşürülür (N₂O, propofol/opioid ile desteklenebilir), NTG kesilir ve rutin oksitosin (+ ek uterotonik) verilir. ${K8(507)}</li>
      </ul>
    </div>
  </div>
  <p><strong>Sonuçlar, etik standartlar ve gelecek:</strong> Yeni ve deneyimsiz merkezlerde sonuçların klinik araştırma merkezlerinden kötü olma eğilimi nedeniyle ACOG ve AAP biyoetik komiteleri kapsamlı onam, kurumsal denetim, multidisipliner ekip ve veri ağına katılımı önerir (hayvan modellerinde kanıt olmadan insan denemesi <em>primum non nocere</em> ilkesine aykırıdır). ${K8(507)} Gelecekte intrauterin kök hücre/gen tedavisi ile sürekli sıvı değişimiyle preterm yenidoğanı destekleyen <strong>yapay plasental üniteler</strong> araştırılmaktadır. ${K8(507)}</p>

  ${sekil('donanim', 'EXIT için steril hava yolu seti', `Hava yolu girişiminde kullanılan üç araç. Ventilasyon devresi, oksijen kaynağı ve resüsitasyon malzemeleri ayrıca hazırlanır. ${K8(506)}`)}

  <h3>Plasental destek sürerken ekip nasıl çalışır?</h3>
  <p>EXIT ilk olarak diyafram hernisinin tedavisinde fetal trakeaya yerleştirilmiş tıkayıcının doğum sırasında kontrollü biçimde çıkarılabilmesi için geliştirilmiştir. Endikasyonlar daha sonra hava yolu güvenceye alınması, toraks içi kitle rezeksiyonu ve doğumdan önce dolaşım desteğinin kurulmasını kapsayacak şekilde genişlemiştir. Bu işlemlerin ortak gereksinimi, girişim tamamlanırken oksijenlenmenin plasenta üzerinden sürebilmesidir. ${K8('505')}</p>
  <p>Entübasyonla tamamlanan bir EXIT birkaç dakika sürebilir. Trakeostomiyle birlikte boyun kitlesinin çıkarılması, toraks içi rezeksiyon veya EKMO kanülasyonu ise saatler alabilir. Ekip, girişimi uzatabilecek basamakları ameliyat öncesinde konuşur. Malzemelerin ameliyathaneye girmeden hazırlanması özellikle beklenenden erken doğum veya acil işlem gerektiğinde zaman kazandırır. ${K8('506')}</p>
  <p>Steril fetal ventilasyon devresine hava ve oksijen kaynağı bağlanır. Basıncı izlemek için manometre hazırlanır. Farklı boylarda tüpler ile laringoskopların yanı sıra rijit ve fleksibl yenidoğan bronkoskopları erişilebilir olmalıdır. Venöz yol için steril turnike ve kateter, hacim replasmanı için kristaloid ve fetal transfüzyona uygun kan aynı hazırlığın parçalarıdır. ${K8('506')}</p>
  <p>Anne için çapraz karşılaştırması yapılmış kan ameliyathanede bulunur. Doğum ve plasentanın ayrılması sonrasında kullanılacak uterotonikler önceden hazırlanır. Bir ekip hava yoluyla uğraşırken annenin hemodinamisi ve uterusun gevşekliği izlenmeye devam eder. Plasentanın bağlı kalması, maternal perfüzyon yeterli olduğunda fetüse destek sağlayabilir. ${K8('506')}</p>
  <p>EXIT için bildirilen nitrogliserin bolusu 100–250 µg, infüzyonu 1–10 µg/kg/dk’dır. İlaç plasentayı geçebilse de önemli bir kısmı burada metabolize edildiğinden fetal etkileri sınırlı kalabilir. Uzamış infüzyonda invazif arter basıncı ve pulmoner ödem bulguları izlenir. Eşlik eden remifentanil plasentayı hızla geçerek fetal hareketsizliğe katkıda bulunabilir. ${K8('506')}</p>
  <p>Doğrudan fetal ilaç verilmiş olsa bile fentanilin kord kanında ölçülen konsantrasyonu olgular arasında değişmiştir. Kas gevşeticiler ve diğer ilaçlar için de klinik etkiyi yalnız hesaplanan dozdan kestirmek güç olabilir. Kaynağın değerlendirdiği dönemde EXIT için en iyi anestezi yöntemini belirleyen ileriye dönük bir klinik karşılaştırma yoktur. ${K8('506')}</p>
  <p>Baş ve boyundaki girişim için yalnız gereken alan doğurtulur. Toraksa veya başka bir bölgeye erişmek gerekiyorsa tüm vücudun çıkarılması gerekebilir. Her iki durumda da amaç kordu sıkıştırmadan ve gereksiz yere ellemeden dolaşımı sürdürmektir. Isıtılmış sıvıyla sürekli yıkama fetüsün sıcaklığını korumaya ve umbilikal damar spazmını önlemeye yardım eder. ${K8('506')}</p>
  <p>Histerotomiden önce temel izlem ekokardiyografi ve umbilikal akım ultrasonudur. El erişilebilir olduğunda takılan oksimetre, akciğer ventilasyonundan önceki düzey ile ventilasyonun başlamasından sonraki yanıtı karşılaştırmayı sağlar. Kapnografi tüpün yerini doğrulamaya yardım eder. Gerekirse sürfaktan, tüp yerleştirildikten sonra uygulanabilir. ${K8('506–507')}</p>
  <p>Yenidoğan ileri bakım için yoğun bakıma taşınırken geçici hava yolu korunmalıdır. Anne tarafında ise amaç artık uterusun kasılması ve kan kaybının azaltılmasıdır. Uterus tonusu yeterli, anne hemodinamik olarak stabil olduğunda epidural analjeziye geçilebilir. Ekstübasyon annenin bütünüyle uyanmasından sonra yapılır. ${K8('507')}</p>
  <h3>Sonuçlar hangi ölçütlerle değerlendirilir?</h3>
  <p>Başarılı bir fetal girişimin değerlendirmesi ameliyathanede bitmez. Prematürite, solunum sıkıntısı sendromu, nekrotizan enterokolit ve intraventriküler kanama yoluyla uzun vadeli morbiditeye katkıda bulunabilir. Erken eylemi önleme ve preterm yenidoğan bakımı, cerrahi tekniğin geliştirilmesi kadar önem taşır. ${K8('507')}</p>
  <p>Deneyimli araştırma merkezlerinin hasta seçim ölçütleri dışında veya az sayıda işlem yapan yeni merkezlerde sonuçlar farklı olabilir. Yenilikçi bir girişimden randomize araştırmaya, oradan standart bakıma geçişte hem fetal kazanımlar hem de annenin üstlendiği morbidite ölçülmelidir. Anne hakları, hizmete erişim ve gebeliğin sonlandırılması seçeneği onam sürecinin etik boyutlarıdır. ${K8('507')}</p>
  <p>Anesteziye ilişkin birçok uygulama hayvan çalışmaları ve betimleyici klinik serilere dayanır. Karşılaştırmalı araştırmalarda maternal ve fetal dolaşımın stabilitesi, uterus tonusu ve plasental perfüzyon birlikte incelenmelidir. Hareketsizliğin yanında stres yanıtını sınırlayan anestezi düzeyi, nörogelişimsel sonuçlar, uygun hasta seçimi, girişimin zamanı ve ekip eğitimi açık araştırma alanlarıdır. ${K8('507')}</p>
</section>

<section class="wrap blk ders-sec" id="kl40b-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">SKT, CPAM, fetal fizyoloji, açık fetal cerrahi ve EXIT prosedürü üzerine 3 adet beşli doğru–yanlış sorusu.</p>
  <div data-viz="mtf" data-q="kl40b-1"></div>
  <div data-viz="mtf" data-q="kl40b-2"></div>
  <div data-viz="mtf" data-q="kl40b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl40b-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>36 haftalık gebelikte fetal servikal teratom nedeniyle ciddi hava yolu basısı saptanan olgu için EXIT prosedürü planlanmaktadır. Baş ve omuzlar doğurtulup direkt laringoskopi ve rijit bronkoskopi yapılması, gerekirse EKMO’ya geçilmesi öngörülüyor. Maternal anestezi, fetal analjezi-izlem ve kord klempleme anındaki yönetim değişimini özetleyin.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Preoperatif ve ekip hazırlığı:</strong> Multidisipliner planlama, preop epidural kateter, cross-match uyumlu maternal ve O-negatif CMV-negatif ışınlanmış fetal kan, steril EXIT hava yolu/ventilasyon seti ve ağırlığa göre fetal resüsitasyon ilaçları (atropin 20 µg/kg, epinefrin 10 µg/kg, kalsiyum) hazırlanır. ${K8('503, 506')}</li>
    <li><strong>Maternal anestezi ve derin uterin gevşeme:</strong> LUD, RSI sonrası FiO₂ &gt;%50, ETCO₂ 28–32 mmHg, sıvı kısıtlaması (&lt;2 L) ve OAB &gt;65 mmHg sağlanır; uzun süreli uterin gevşeme için ≥2 MAK volatil (veya 1–1,5 MAK + propofol/remifentanil ± İV NTG bolus/infüzyonu) kullanılır. ${K8('503–506')}</li>
    <li><strong>Doğrudan fetal anestezi ve izlem:</strong> Fetüse İM fentanil (5–15 µg/kg) veya morfin (0,1 mg/kg), roküronyum (2,5 mg/kg) / vekuronyum (0,3 mg/kg) ± atropin (20 µg/kg) verilebilir; baş-omuz doğurtulduktan sonra ele nabız oksimetresi takılır ve ısıtılmış kristaloid yıkama sürdürülür. ${K8(506)}</li>
    <li><strong>Hava yolu başarısı ve EKMO kararı:</strong> Ventilasyon öncesi fetal SpO₂ %40–70’tir; entübasyon ve kapnografi doğrulaması sonrası SpO₂ &gt;%90’a yükselmelidir. Uygun entübasyona rağmen SpO₂ artmazsa umbilikal kord klemplenmeden önce EKMO başlatılır. ${K8(507)}</li>
    <li><strong>Kord klempleme ve doğum sonrası geçiş:</strong> Kord klemplenirken volatil hemen 0,5 MAK’a düşürülür, NTG durdurulur, rutin oksitosin ve gerekirse ek uterotonikler verilir; hemodinami ve uterin tonus sağlandıktan sonra epidural başlatılıp anne uyanık ekstübe edilir. ${K8(507)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> EXIT zaman çizelgesinde histerotomi öncesi yüksek MAK/NTG gevşeme dönemini, SpO₂ %40–70 → &gt;%90 geçişini ve kord klempleme anındaki ani anestezik/uterotonik değişimini oklarla gösterin. ${K8('506–507')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> Sınav yöneticisi şu soruları sorabilir: (1) Malign hipertermi riski olan bir gebede EXIT sırasında uterus gevşemesini nasıl sağlarsınız? ${K8('504, 506')} (2) Açık fetal cerrahide maternal kardiyak arrest gelişirse acil doğum eşiği nedir? ${K8(504)} (3) İndometazin tokolizi alan hastalarda neden periyodik fetal EKO gerekir? ${K8(505)}</div>
</section>

<section class="wrap blk ders-sec" id="kl40b-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>SKT’de Tip I müdahaleye uygundur, Tip IV uygun değildir; bir seride besleyici damar ablasyonunda sağkalım %63,6, interstisyel ablasyonda %40,9 bulunmuştur ve fetal hidrops anne yaşamını tehdit eden, trombosit/KC enzimlerinin genelde normal olduğu ayna sendromunu tetikleyebilir. ${K8(495)}</li>
    <li>CPAM’de 71 fetüslük seride CVR &lt;0,56 için olumsuz postnatal sonucun negatif öngörü değeri %100’dür, &gt;1,6 yüksek hidrops riski taşır; hidrops geliştiğinde müdahalesiz sağkalım &lt;%5’tir. Şant uygulanan karma seride neonatal sağkalım %68 bulunmuştur. ${K8('496–497')}</li>
    <li>Fetal kalp debisi hız bağımlıdır (425–550 mL/dk/kg); fetüs termojenez yapamadığından hipotermi bradikardi oluşturur; 24. hf öncesi bilinçli ağrı algısı olası olmasa da İM fentanil (10–20 µg/kg), atropin (20 µg/kg) ve kas gevşetici uygulanır. ${K8('499–501')}</li>
    <li>Açık fetal cerrahide ≥2 MAK (veya 1–1,5 MAK + propofol/remifentanil ± NTG) ile uterin gevşeme sağlanır; maternal kollapsta 4. dakika sonunda yeterli dolaşım sağlanamazsa acil doğum, kapatmada 4–6 g MgSO₄ yükleme → 1–2 g/saat infüzyon uygulanır. ${K8('503–504')}</li>
    <li>EXIT prosedüründe fetal SpO₂ ventilasyonla %40–70’ten &gt;%90’a çıkamazsa kord klemplenmeden EKMO başlatılır; kord klemplendiği anda volatil 0,5 MAK’a düşürülüp NTG kesilir ve oksitosin verilir. ${K8(507)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="40b"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/40a">← Fetal cerrahi ilkeleri, minimal invaziv girişimler (FIGS-IT) ve fetoskopik cerrahi (TTTS, FETO, miyelomeningosel)</a>
    <a href="#/dersler/klinik/41a">Sonraki: Anestezi bakımında etik ilkeler, karar verme kapasitesi, bilgilendirilmiş onam/ret ve tıbbi hata açıklaması →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl40b-1'] = soru(
    1,
    'Sakrokoksigeal teratom (SKT), maternal ayna sendromu ve CPAM hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B63 · SKT ve CPAM',
    [
      {
        t: 'Altman Tip IV sakrokoksigeal teratomlar tamamen presakral yerleşimli olduğu için in utero fetal rezeksiyon açısından uygun kabul edilmez.',
        d: true,
        n: 'Doğru. Tip I tümörler eksternal yerleşimi nedeniyle müdahaleye uygunken tamamen internal/presakral Tip IV fetal rezeksiyona uygun görülmez [[K8 C2 s. 495]].'
      },
      {
        t: 'Maternal ayna sendromunda fetal patofizyoloji intrauterin olarak düzeltildiği anda annedeki hipertansiyon ve pulmoner ödem derhal geriler.',
        d: false,
        n: 'Yanlış. Ayna sendromu fetal düzeltmeyle normalde hemen düzelmez, hayatı tehdit eden maternal komplikasyonlara yol açabilir ve çoğu vakada doğum gerektirir [[K8 C2 s. 495]].'
      },
      {
        t: 'CPAM’li 71 fetüsün incelendiği seride CVR değerinin 0,56’nın altında olması olumsuz postnatal sonuç için %100 negatif öngörü değeri taşımıştır.',
        d: true,
        n: 'Doğru. 71 fetüslük veride CVR <0,56 herhangi bir olumsuz postnatal sonuç öngörmemiştir (%100 NPV); >1,6 ise yüksek hidrops riskiyle ilişkilidir [[K8 C2 s. 496]].'
      },
      {
        t: 'Stocker Tip 1 CPAM en sık görülen alt tiptir ve bronşiyoloalveoler karsinom gelişme riski ile ilişkilidir.',
        d: true,
        n: 'Doğru. Tablo 63.5’e göre Tip 1 >%65 sıklıkla en yaygın tiptir (maks. 10 cm kist) ve bronşiyoloalveoler karsinom riski taşır; Tip 4 ise plöropulmoner blastomla ilişkilidir [[K8 C2 s. 496]].'
      },
      {
        t: 'Hidrops fetalis gelişmiş CPAM olgularında intrauterin müdahale yapılmadan sağkalım oranı %50’nin üzerindedir.',
        d: false,
        n: 'Yanlış. Hidrops eşlik ettiğinde müdahalesiz sağkalım <%5’tir. Gebelik haftasına ve lezyona göre erken doğum veya fetal tedavi değerlendirilir [[K8 C2 s. 497]].'
      }
    ]
  );

  VERI.sorular['kl40b-2'] = soru(
    2,
    'Fetal fizyoloji, ağrı gelişimi ve doğrudan fetal anestezi hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B63 · Fetal fizyoloji ve anestezi',
    [
      {
        t: 'Fetal kalp debisi esas olarak ön yük değişimlerine bağlıdır ve kalp hızı değişikliklerinden minimal etkilenir.',
        d: false,
        n: 'Yanlış. Fetal miyokard az kompliyant olup Frank-Starling zirvesine yakın çalıştığından ön yük değişiminin etkisi minimaldir; fetal kalp debisi (425–550 mL/dk/kg) esasen kalp hızına bağlıdır [[K8 C2 s. 499]].'
      },
      {
        t: 'Maternal dolaşımdaki pıhtılaşma faktörleri plasentayı kolayca geçerek fetüste erişkin düzeyde koagülasyon sağlar.',
        d: false,
        n: 'Yanlış. Fetal pıhtılaşma faktörleri anneden bağımsız sentezlenir, plasentayı geçmez ve düzeyleri gebelik haftasıyla artar [[K8 C2 s. 500]].'
      },
      {
        t: 'Talamokortikal liflerin somatosensoriyel kortekse 24–30. haftalarda ulaşması nedeniyle 24. gebelik haftasından önce bilinçli fetal ağrı algısı olası değildir.',
        d: true,
        n: 'Doğru. 16–18. haftadaki stres yanıtı omurilik/beyin sapı aracılıdır; talamokortikal bağlantılar 24–30. haftada tamamlanır ve kortikal etkinlik 24. haftada EEG kayıt süresinin yalnız %2’sinde görülür [[K8 C2 s. 500–501]].'
      },
      {
        t: 'Ağrılı uyaran içeren fetal girişimlerde opioidin yol açabileceği fetal bradikardiyi azaltmak için İM fentanil ile birlikte 20 µg/kg profilaktik İM atropin uygulanabilir.',
        d: true,
        n: 'Doğru. İM fentanil (10–20 µg/kg) ve kas gevşeticiye (ör. roküronyum 2,5 mg/kg) profilaktik İM atropin 20 µg/kg tek enjeksiyonda eklenebilir [[K8 C2 s. 501]].'
      },
      {
        t: 'Fetüs termojenez yoluyla ısı üretebildiğinden açık cerrahide maternal hipotermi fetal kalp hızını etkilemez.',
        d: false,
        n: 'Yanlış. Fetüs ısı regülasyonu ve termojenez yapamaz; insanlarda maternal/fetal hipotermi fetal bradikardiyle ilişkilidir [[K8 C2 s. 500]].'
      }
    ]
  );

  VERI.sorular['kl40b-3'] = soru(
    3,
    'Açık fetal cerrahi ve EXIT prosedürü yönetimi hakkında aşağıdaki ifadelerden hangileri doğrudur?',
    'K8 C2 B63 · Açık cerrahi ve EXIT',
    [
      {
        t: 'Açık fetal cerrahide uterin kapanma sırasında başlanan magnezyum sülfat yüklemesi, maternal non-depolarizan nöromüsküler blokajı güçlendirip uzatabilir.',
        d: true,
        n: 'Doğru. İV MgSO₄ (4–6 g yükleme → 1–2 g/saat) NMB’yi güçlendirdiği için ekstübasyon öncesi nöromüsküler monitörizasyon gereklidir [[K8 C2 s. 504]].'
      },
      {
        t: 'Açık fetal cerrahide tokoliz amacıyla kullanılan indometazin, duktus arteriyozusun erken kapanmasına yol açabileceğinden periyodik fetal ekokardiyografi kontrolü gerektirir.',
        d: true,
        n: 'Doğru. İndometazin duktus arteriyozusu erken kapatabileceği için periyodik fetal EKO takibi şarttır [[K8 C2 s. 505]].'
      },
      {
        t: 'Malign hipertermi duyarlılığı olan bir gebede EXIT prosedürü için yüksek doz volatil anestezik yerine nöraksiyel anestezi ile birlikte İV nitrogliserin kullanılabilir.',
        d: true,
        n: 'Doğru. Volatil kontrendikasyonunda nöraksiyel teknikle İV nitrogliserin (genellikle 1–10 µg/kg/dk; MH’de bildirilen kullanımda 20 µg/kg/dk’ya kadar) başarıyla kullanılmıştır, ancak pulmoner ödem izlenmelidir [[K8 C2 s. 504, 506]].'
      },
      {
        t: 'EXIT prosedüründe fetal akciğer ventilasyonu başladıktan sonra fetal nabız oksimetresi hedefi %40–70 aralığında tutulur.',
        d: false,
        n: 'Yanlış. %40–70 ventilasyon öncesi normal fetal SpO₂ değeridir; ventilasyon sonrası hedef >%90’dır ve sağlanamazsa kord klemplenmeden EKMO başlatılır [[K8 C2 s. 507]].'
      },
      {
        t: 'EXIT prosedüründe bebek doğup umbilikal kord klemplendikten sonra uterin atoniyi sürdürmek için volatil anestezik konsantrasyonu 2,5 MAK’ta tutulmaya devam edilir.',
        d: false,
        n: 'Yanlış. Kord klempleme sonrası uterusun kasılması ve maternal kanamanın önlenmesi için volatil ~0,5 MAK’a düşürülür, NTG durdurulur ve oksitosin verilir [[K8 C2 s. 507]].'
      }
    ]
  );
})();
