VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl32a_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['dolasim', 'Dolaşım'],
    ['solunum', 'Solunum'],
    ['supin', 'Supin ve kollar'],
    ['trend', 'Baş aşağı, baş yukarı'],
    ['masa', 'Masa ve sırt'],
    ['litotomi', 'Litotomi'],
    ['kompartman', 'Kompartman sendromu'],
    ['lateral', 'Lateral dekübit'],
    ['vq', 'Lateralde V/Q'],
    ['pron', 'Pron: çevirme ve baş'],
    ['karin', 'Pron: gövde ve karın'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/32a'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 32 · Ders 32a · Miller ek',
    baslik: 'Cerrahi pozisyonların fizyolojisi ve pozisyona özgü riskler (supin, litotomi, lateral, pron)',
    lede: `Cerrah için en uygun pozisyon, hastanın dolaşımını ve solunumunu değiştirebilir ya da hasar oluşturabilir. ${K8(1121)} Anestezi altındaki hasta ne refleksleriyle bunu tam dengeleyebilir ne de rahatsız olunca yerini değiştirebilir. ${K8(1122)}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl32a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl32a-dolasim">
  <h2>Pozisyon değişince kan basıncını kim korur?</h2>
  <p class="intro">Uyanık kişide refleksler kan basıncını dar bir aralıkta tutar; anestezi bu yanıtı baskıladığı için aynı pozisyon değişikliği daha abartılı bir hemodinamik yanıt doğurur. ${K8(1122)}</p>
  ${sekil('refleks', 'Ayakta duruştan sırtüstüne: uyanık hasta ve anestezi altındaki hasta', `Durumu seçin ve venöz dönüşten kalp hızına uzanan refleks yayını izleyin. ${K8(1122)}`, `Şematik model; değişimlerin yalnız yönü gösterilir. ${K8(1122)}`)}
  <p>Ayaktaki kişi sırtüstü yattığında venöz dönüş, ön yük, atım hacmi ve kalp debisi önce artar. ${K8(1122)} Yükselen arter basıncı aortadaki (vagus) ve karotis sinüsündeki (glossofaringeal) baroreseptörleri uyarır. ${K8(1122)} Atriyum ve ventrikül mekanoreseptörleri kas ve splanknik yataklara giden sempatik çıkışı azaltır. ${K8(1122)} Atriyal refleksler de renal sempatik etkinliği, renini, atriyal natriüretik peptidi ve arginin vazopressini düzenler. ${K8(1122)} Sonunda kalp hızı ve debisi düşer, yeni denge kurulur. ${K8(1122)} Refleks yayının ayrıntısı: <a href="#/dersler/fizyoloji/40">Kardiyovasküler refleksler</a>.</p>
  <h3>Anestezinin eklediği etkiler</h3>
  <ul>
    <li><b>İlaçlar.</b> İnhalasyon anesteziklerinin çoğu ve birçok intravenöz anestezik vazodilatasyon yapar. ${K8(1122)}</li>
    <li><b>Spinal ya da epidural blok.</b> Genel anestezi olsun olmasın, uyuşan bütün dermatomlarda belirgin sempatektomi oluşur. ${K8(1122)} Ön yük azalır, kardiyak yanıt baskılanabilir. ${K8(1122)}</li>
    <li><b>Pozitif basınçlı ventilasyon.</b> Ortalama intratorasik basınç yükselir, periferik kapillerlerden sağ atriyuma uzanan basınç gradyenti küçülür. ${K8(1122)} Bu gradyent zaten düşük olduğundan kalp debisi etkilenebilir. ${K8(1122)}</li>
    <li><b>PEEP.</b> Ortalama intratorasik basıncı daha da artırır. ${K8(1122)} Venöz dönüş ve debi; akciğer kompliyansını düşüren hava yolu hastalığı, obezite, asit ve yüzeyel anestezide daha çok bozulur. ${K8(1122)}</li>
  </ul>
  <p>Bu yüzden oturur pozisyon gibi, kalp ve beyin perfüzyonunu normalde sempatik yanıt ve vazokonstriksiyonla koruyan pozisyonlarda daha dikkatli olun. ${K8(1122)} Hasta ya da masa çevrilirken monitörizasyon kesintisini en aza indirin. ${K8(1122)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-solunum">
  <h2>Pozisyon akciğeri nasıl etkiler?</h2>
  <p class="intro">Diyaframın, göğüs duvarının ya da karnın hareketini sınırlayan her pozisyon atelektaziyi ve intrapulmoner şantı artırabilir. ${K8(1122)}</p>
  ${sekil('solunum', 'Diyaframın yeri ve akciğer hacmi', `Ayakta, sırtüstü, genel anestezi altında spontan solunum ve pozitif basınçlı ventilasyon durumlarını karşılaştırın. ${K8(1122)}`, `Hacimler şematiktir; kaynak bu değişimler için sayı vermez. ${K8(1122)}`)}
  <p>Spontan solukta oluşan negatif intratorasik basınç, büyük venlerdeki ve sağ atriyumdaki basıncı düşürerek venöz dönüşü de artırır. ${K8(1122)} Diyafram en çok akciğerin bağımlı bölgelerinin komşuluğunda hareket eder; ek ventilasyon böylece daha çok kanlanan alanlara gider. ${K8(1122)}</p>
  <p>Ayakta duruştan sırtüstüne geçince diyafram sefale kayar, fonksiyonel rezidüel kapasite (FRC) bir miktar azalır. ${K8(1122)} Göğüs duvarının katkısı düştüğü için ventilasyon diyaframa daha bağımlı olur. ${K8(1122)} Ventilasyon ve perfüzyonun dağılımında yerçekiminin bir payı vardır, ancak yeni kanıtlar başka etkenlerin de önemli olduğunu gösterir. ${K8(1122)}</p>
  <p>Genel anestezi altında spontan soluyan hastada tidal hacim ve FRC azalır, kapanma volümü artar. ${K8(1122)} Atelektazi ve düşük dakika ventilasyonu ventilasyon–perfüzyon (V/Q) uyumsuzluğunu büyütür. ${K8(1122)} Kas gevşeticiyle pozitif basınçlı ventilasyon yeterli dakika ventilasyonunu sağlayarak, PEEP ise atelektaziyi sınırlayarak bu uyumsuzluğun bir kısmını düzeltebilir. ${K8(1122)} Temel mekanizmalar: <a href="#/dersler/fizyoloji/26">Anestezi ve akciğer</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-supin">
  <h2>Supin: kol nereye, hangi açıyla?</h2>
  <p class="intro">Supin (dorsal dekübit) ameliyatta en sık kullanılan pozisyondur; bütün vücut kalp düzeyine yakın olduğundan hemodinamik denge iyi korunur. ${K8(1122)} Kollarda ise omuz abdüksiyonunu 90°’nin altında tutmak gerekir. ${K8(1123)}</p>
  ${sekil('kol', 'Kol açıldıkça brakiyal pleksus nasıl gerilir?', `Abdüksiyon açısını, başın yönünü ve omuz askısını değiştirin. ${K8(1126)}`, `Sinirin gerilmesi şematiktir; 90° sınırı kaynaktandır. ${K8(1126)}`)}
  <p>Kol yükseldikçe humerus başı kaudale döner ve pleksusu gerer. ${K8(1126)} Omuz askısı pleksusa iki yerden bası yapabilir: medialde klavikula ile birinci kot arasından, lateralde humerus başının altından. ${K8(1126)} Başı orta hatta tutun; özellikle abdüksiyondaki koldan uzağa aşırı çevirmeyin. ${K8(1126)}</p>
  <h3>Bütün pozisyonlar için ortak ilkeler</h3>
  <ul>
    <li><b>Ekip işi.</b> Pozisyon verme bütün cerrahi ekibin iş birliğini gerektirir. ${K8(1121)} ASA, hastanın pozisyonunun ve riski azaltmak için yapılanların kaydedilmesini ister. ${K8(1121)}</li>
    <li><b>Nötral omurga ve ekstremite.</b> Hastayı pedli yüzeye yatırın. ${K8(1122)} Kemik çıkıntıların ve intravenöz hat, monitör ekipmanı, direk gibi sert nesnelerin çevresine ek dolgu koyun. ${K8(1122)}</li>
    <li><b>Uyanıkken sorun.</b> Anestezi altındaki hasta bası ya da gerilmeden kaçamaz. ${K8(1122)} Pozisyonu mümkünse uyanık ve sedasyonsuzken rahat bulduğu doğal konumda verin. ${K8(1122)}</li>
    <li><b>Süreyi kısaltın.</b> Uç pozisyon kaçınılmazsa olabildiğince kısa tutun. ${K8(1122)}</li>
  </ul>
  <h3>Supin pozisyonun ayrıntıları</h3>
  <ul>
    <li><b>Baş, boyun, omurga.</b> Klasik supinde üçü de nötraldir. ${K8(1122)}</li>
    <li><b>Topuk ve sakrum.</b> Uzun ameliyatta bası iskemisini önlemek için pedle destekleyin. ${K8('1122–1123')}</li>
    <li><b>Kol tahtasında.</b> Abdüksiyon 90°’den az, el ve ön kol supinasyonda ya da avuç gövdeye dönük nötral, dirsek pedli olsun. ${K8(1123)} Bu, humerusun spiral oluğu ve ulnar sinir üzerindeki basıyı azaltır. ${K8(1123)}</li>
    <li><b>Gövde yanında.</b> Avuç kalçaya döner, dirsek pedlenir, kol şilteyle güvenle desteklenir. ${K8('1123–1124')} Bir kol açık, öteki kapalı olabilir. ${K8(1123)}</li>
  </ul>
  <p>Periferik sinir, bası ve göz yaralanmaları perioperatif morbiditenin önemli kaynaklarıdır. ${K8(1121)} Periferik sinir hasarı seyrektir, yine de 1990–2007 arasındaki ASA Kapanmış Davalar olgularının %22’sini oluşturur; mekanizmaları gerilme, bası ve iskemidir. ${K8(1121)}</p>
  <p>Ulnar nöropati eskiden en sık lezyondu; genel anesteziyle ilişkili yakın tarihli kapanmış davalarda brakiyal pleksus hasarı daha sıktır. ${K8('1125–1126')} Pozisyonun ya da pedin tek başına ulnar nöropatiyi önlediği kanıtlanmamıştır; K8’e göre ASA supinde abdüksiyonun 90°’nin altında tutulmasını önerir. ${K8(1126)} Nöropatinin mekanizması ve değerlendirilmesi <a href="#/dersler/klinik/32b">Ders 32b</a>’dedir.</p>
  <h3>İki supin varyasyonu</h3>
  <div class="cols">
    <div class="card"><h4>Şezlong (çim sandalyesi)</h4><p>Kalça ve dizlerin hafif fleksiyonu sırt, kalça ve dizdeki stresi azaltır. ${K8(1123)} Uyanık ya da monitörize anestezi alan hasta bunu düz supinden genellikle daha iyi tolere eder. ${K8(1123)}</p><p>Bacaklar kalbin biraz üstünde olduğundan venöz drenaj kolaylaşır. ${K8(1123)} Ksifoid–pubis mesafesi kısalır, karın duvarı gerginliği azalır. ${K8(1124)} Kalçaları masanın kırılma noktasına yerleştirin ve bacaklarda göllenmeyi önleyin. ${K8(1124)}</p></div>
    <div class="card"><h4>Kurbağa bacağı</h4><p>Perine, medial uyluk, genital bölge ve rektuma erişim sağlar. ${K8(1124)}</p><p>Kalça ve dizler bükülür, kalçalar ayak tabanları birbirine bakacak biçimde dışa döner. ${K8(1124)} Ameliyat sonrası kalça ağrısını ve stresi azaltmak için dizleri destekleyin. ${K8(1124)}</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl32a-trend">
  <h2>Trendelenburg: kısa süren kazanç, süren bedel</h2>
  <p class="intro">Baş aşağı eğimde bacaklardan ototransfüzyon kalp debisini bir dakikadan kısa sürede yaklaşık %9 artırır, ancak debi yaklaşık 10 dakika içinde başlangıca dönmeye başlar. ${K8(1124)} Eğim sürdükçe solunum, kafa içi basınç ve hava yolu üzerindeki etkiler önem kazanır. ${K8('1124–1125')}</p>
  ${sekil('trend', 'Masayı eğin, zamanı ilerletin', `Eğimi ve geçen süreyi değiştirin; kalp debisi, diyafram ve baştaki basınçların yönünü birlikte izleyin. ${K8('1124–1125')}`, `K8, bir dakikadan kısa sürede yaklaşık %9 artış ve yaklaşık 10 dakikada geri dönüşün başlamasını bildirir. ${K8(1124)} Eğri şematiktir ve açıya özgü tahmin vermez. ${K8(1124)}`)}
  <p>Pozisyonu 19. yüzyılda Friedrich Trendelenburg karın cerrahisi için önerdi; Walter Cannon I. Dünya Savaşı’nda şoktaki hastalarda yaygınlaştırdı. ${K8(1124)}</p>
  <h3>Nerede kullanılır?</h3>
  <ul>
    <li>Abdominal ve laparoskopik cerrahide erişim. ${K8(1124)} Robotik prostat ve jinekolojik cerrahide eğim sıklıkla 30–45°’dir. ${K8(1124)}</li>
    <li>Santral kateter yerleştirirken hava embolisini önlemek. ${K8(1124)}</li>
    <li>Hipotansiyonu geçici olarak dengelemek. ${K8(1124)} K8 bu geçici etkiyi hipotansiyon ve akut hipovolemide ilk resüsitasyon bağlamında anlatır. ${K8(1124)}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> Çeviri, baş aşağı eğimin santral kateterizasyonda “santral venöz distansiyonu önlemek” için kullanıldığını yazar. ${K8(1124)} Amaç, santral venlerin dolgunlaşmasını kolaylaştırmaktır.</div>
  <h3>Sistemlere etkisi</h3>
  <ul>
    <li><b>Solunum.</b> Diyafram sefale çekilir, FRC azalır; göğsü geçen sabitleme bantları kompliyansı daha da düşürür. ${K8(1124)} Spontan soluyanda solunum işi, genel anestezide hava yolu basınçları artar. ${K8(1124)} Ventilatör ayarları bunun yalnız bir kısmını telafi eder. ${K8(1124)}</li>
    <li><b>Kafa içi ve göz içi basınç.</b> İkisi de artar; kafa içi basıncı (KİB) yüksek hastada Trendelenburg kontrendikedir. ${K8('1124–1125')} Ağır intrakraniyal hipertansiyonda supin bile tolere edilmeyebilir. ${K8(1125)} Bu hastalarda santral kateter için sıklıkla femoral ven tercih edilir. ${K8(1125)}</li>
    <li><b>Üst hava yolu.</b> Uzun sürede yüz, konjonktiva, larinks ve dil şişebilir ve postoperatif obstrüksiyon riski artabilir. ${K8(1125)}</li>
    <li><b>Aspirasyon.</b> Karın içi basınç artar, mide yer değiştirir; bu nedenle sıklıkla endotrakeal entübasyon tercih edilir. ${K8(1125)}</li>
  </ul>
  <p>Hasta toleransını görmek için pozisyonu indüksiyondan sonra deneyin ve cerrahi başlamadan önce tamamlayın. ${K8(1124)} Dik eğimde hava yolu basıncı ve dakika ventilasyonundaki değişiklikler güvenle sürdürmeye izin vermeyebilir. ${K8(1124)} Pnömoperitonyumla birlikte etkisi <a href="#/dersler/klinik/05c">Ders 05c</a>’de, robotik cerrahideki yeri <a href="#/dersler/klinik/31">Ders 31</a>’dedir.</p>
  <div class="note plain"><b>Atlas notu.</b> Çeviride FRC azalınca pulmoner kompliyansın “arttığı”, ardından bantlarla “daha da azaldığı” yazılıdır ${K8(1124)}; ilk sözcük hatadır, Trendelenburg’da kompliyans <b>azalır</b>.</div>
  <h3>Hasta kaymasın, pleksus ezilmesin</h3>
  <p>Kaymayı önlemek için kaymaz yatak, diz fleksiyonu, yastıklı çapraz gövde kayışı, omuz askısı ve basınç uygulanınca sertleşen armut şekilli yastık (“beanbag”) kullanılmıştır. ${K8(1125)} Omuz askısı brakiyal pleksusa bası riski nedeniyle özellikle önerilmez. ${K8(1125)} Armut şekilli yastık da Trendelenburg’da pleksus hasarıyla ilişkilendirilmiştir. ${K8(1125)} Omuz yine de bunlarla sabitlenmişse dik eğimde kolu abdüksiyona almaktan kaçının. ${K8(1126)} Bildirilen hasar abdüksiyondaki taraftadır ve üst ile orta trunkusun humerus başı çevresinde gerilmesine bağlı olabilir. ${K8(1125)}</p>
  <h3>Baş kalpten farklı düzeydeyse</h3>
  <p>Serebral perfüzyon basıncını tahmin ederken hidrostatik gradyenti hem arteriyel hem venöz tarafta hesaba katın ve olası arter basıncı farkını kaydedin. ${K8(1124)} <b>Ters Trendelenburg</b> karın içeriğini kaudale iterek üst karın cerrahisini kolaylaştırır. ${K8(1125)} Baş kalbin üstünde kaldığından serebral perfüzyon basıncı düşer; sistemik hipotansiyon da gelişebilir. ${K8(1125)} İnvaziv arter basıncı izleniyorsa transdüseri Willis halkası düzeyinde sıfırlayın. ${K8(1125)} Kaymaya karşı önlem burada da gerekir. ${K8(1125)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-masa">
  <h2>Supin hastada masa devrilmesi ve sırt ağrısı</h2>
  <p class="intro">Ameliyat masasının tabanı asimetriktir; gövde tabanın üzerinde değilse masa eğilebilir ya da devrilebilir. ${K8(1125)}</p>
  ${sekil('masa', 'Ağırlık merkezi tabanın neresinde?', `Hastayı olağan ve ters yönde yatırın; Trendelenburg ekleyince ağırlık çizgisinin tabana göre yerine bakın. ${K8('1123–1125')}`, `Şematik denge modeli. ${K8(1125)} Sayısal ağırlık sınırı verilmez; masanın kendi sınırına bakılır. ${K8(1125)}`)}
  <p>Olağan yönde ağırlık merkezi tabanın üzerindedir. ${K8(1123)} Cerrahi erişim ya da C-kollu skopi için hasta ters yatırıldığında gövde, altında taban olmayan uca uzanır. ${K8(1125)} Risk obez hastada ve Trendelenburg’da daha yüksektir. ${K8(1125)} Masa ters kullanılınca ağırlık sınırı azalır; bu sınıra kesinlikle uyun. ${K8(1123)} ${K8(1125)}</p>
  <p>Supinde lomber lordoz sıklıkla kaybolduğundan sırt ağrısı yaygındır. ${K8(1125)} Kas gevşeticili genel anestezi ve nöroaksiyel blok paraspinöz kas tonusunu düşürerek riski artırır. ${K8(1125)} Aşırı kifoz, skolyoz ya da sırt ağrısı öyküsü varsa omurgaya ek yastık ya da kalça ve dize hafif fleksiyon gerekebilir. ${K8(1125)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-litotomi">
  <h2>Litotomi: iki bacak birlikte, parmaklar görünür yerde</h2>
  <p class="intro">Jinekolojik, rektal ve ürolojik cerrahinin bu klasik pozisyonunda özellikle korunması gereken iki yapı fibula başındaki peroneal sinir ve masanın menteşesine yakın duran parmaklardır. ${K8(1126)} ${K8(1128)}</p>
  ${sekil('litotomi', 'Litotomide açıları ve bası noktalarını bulun', `Numaralara dokunun: fibula başı, üzengi, kalça açısı, kolçak ve menteşe. ${K8('1126–1128')}`)}
  <ul>
    <li><b>Açılar.</b> Kalça 80–100° fleksiyonda, bacaklar orta hattan 30–45° abdüksiyondadır. ${K8(1126)} Dizler, alt bacaklar gövdeye paralel olana kadar bükülür. ${K8(1126)} Bacaklar üzengilere yerleştirildikten sonra masanın ayak kısmı indirilir, bazen tümüyle çıkarılır. ${K8(1128)}</li>
    <li><b>Kaldırma ve indirme.</b> Bacaklar birlikte hareket ettirilir, kalça ve dizler aynı anda bükülür. ${K8(1128)} Bu, lomber omurgada burkulmayı önler. ${K8(1128)}</li>
    <li><b>Destek.</b> Çizme tipi üzengi ayağı ve baldırı kavrar. ${K8(1126)} Kemik çıkıntılarını yastıklayın. ${K8(1128)} Peroneal sinir fibula başı ile bacak desteği arasında sıkışabilir. ${K8(1128)} “Şeker kamışı” üzenginin direğini fibula başının dış yanından uzakta tutun. ${K8(1127)}</li>
    <li><b>Eller.</b> Masanın ayak kısmı yeniden kaldırılırken yandaki parmaklar ezilebilir. ${K8(1128)} Kolları menteşeden uzakta, kolçakta tutun. ${K8(1128)} Kollar yanda kalacaksa bacak kısmı her oynatıldığında elleri görerek kontrol edin. ${K8(1128)}</li>
  </ul>
  <p>Bacaklar kalkınca venöz dönüş artar; sağlıklı hastada kalp debisi, daha az ölçüde de serebral venöz ve intrakraniyal basınç geçici olarak yükselir. ${K8(1128)} Karın içi basınç artar, diyafram sefale itilir, kompliyans ve potansiyel olarak tidal hacim azalır. ${K8(1128)} Obezitede ya da tümör ve gebelik gibi büyük bir karın kitlesinde basınç venöz dönüşü engelleyecek düzeye çıkabilir. ${K8(1128)} Lomber lordoz burada da kaybolur ve bel ağrısı riski doğar. ${K8(1128)} Bacak indirilirken gelişen hipotansiyon için <a href="#/dersler/klinik/12a">Ders 12a</a>’ya bakın.</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-kompartman">
  <h2>Yükselen bacakta kompartman sendromu</h2>
  <p class="intro">Bacak sağ atriyum düzeyinin üzerine kaldırıldığında her santimetre için lokal arter basıncı 0,78 mmHg düşer. ${K8(1128)} Süre uzadıkça nadir ama yıkıcı bir komplikasyonun zemini oluşur. ${K8(1128)}</p>
  ${sekil('kompartman', 'Yükseklik arttıkça bacakta arter basıncı', `Bacağın yüksekliğini ve başlangıç ortalama basıncını değiştirin; kan basıncı düşünce bacakta kalan payı okuyun. ${K8(1128)}`, `Hesap: lokal basınç = kalp düzeyindeki basınç − 0,78 × yükseklik (cm). Basınç ve yükseklik aralıkları örnektir. ${K8(1128)} Renk ve akım şematiktir. ${K8(1128)}`)}
  <p>İskemi, ödem ve rabdomiyoliz fasya içindeki doku basıncını yükseltir. ${K8(1128)} Litotomide iki etken birleşir: yükselen bacağa yetersiz arter akımı ve doğrudan bası ya da aşırı kalça fleksiyonu nedeniyle azalan venöz dönüş. ${K8(1128)} Reperfüzyon ödemi daha da artırır. ${K8(1128)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>572.498 ameliyatlık retrospektif incelemede insidans</caption>
    <thead><tr><th scope="col">Pozisyon</th><th scope="col">Kompartman sendromu</th></tr></thead>
    <tbody>
      <tr><th scope="row">Litotomi</th><td>8.720’de 1 ${K8(1128)}</td></tr>
      <tr><th scope="row">Lateral dekübit</th><td>9.711’de 1 ${K8(1128)}</td></tr>
      <tr><th scope="row">Supin</th><td>92.441’de 1 ${K8(1128)}</td></tr>
    </tbody></table></div>
  <ul>
    <li><b>Süre.</b> Bu incelemede sendrom gelişenleri ayıran tek özellik uzun işlem süresiydi. ${K8(1128)}</li>
    <li><b>Ürolog anketi (İngiltere).</b> Etkilenen hastaların hepsinde ameliyat 3,5 saatten uzundu. ${K8(1128)} Anket, sendromun eksik bildirildiğini ve sanılandan sık olduğunu düşündürdü. ${K8(1128)}</li>
    <li><b>Yüksek litotomi.</b> 185 ürolojik hastanın ikisinde gelişti; ikisinde de süre 5 saati aşmıştı. ${K8(1128)}</li>
    <li><b>Ek riskler.</b> Kan kaybı, periferik damar hastalığı, hipotansiyon, düşük kalp debisi ve yüksek vücut kitle indeksi. ${K8(1128)}</li>
    <li><b>Önlem.</b> Ameliyat 2–3 saati aşacaksa bacakların aralıklı indirilmesi önerilir. ${K8(1128)} Aralıklı bacak kompresyon cihazlarının kullanımı tartışmalıdır. ${K8(1128)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32a-lateral">
  <h2>Lateral dekübit: alttaki kolu, kulağı ve gözü koruyun</h2>
  <p class="intro">Toraks, retroperiton ve kalça cerrahisinde ameliyat edilmeyen taraf altta kalır; en çok bu taraftaki aksilla, kulak ve göz tehlikededir. ${K8('1129–1130')}</p>
  ${sekil('lateral', 'Yan yatan hastada destekler ve bası noktaları', `Numaralara dokunun: rulo, aksilla, baş desteği, kollar, dizler ve fleksiyon noktası. ${K8('1129–1130')}`)}
  <ul>
    <li><b>Bacaklar.</b> Sinir gerilmesini azaltmak için alttaki bacağı bükün, dizler arasına yastık koyun. ${K8(1129)}</li>
    <li><b>Gövde.</b> Önden ve arkadan destekleyin. ${K8(1129)} Böbrek desteğini alttaki iliak krestin altına koyun; yanlış yerde vena kava inferiora basabilir. ${K8(1129)}</li>
    <li><b>Masaya fleksiyon verilecekse.</b> Fleksiyon noktası ve böbrek yastıkçığı yan ya da kaburgalar yerine iliak krestin altında olmalıdır. ${K8(1129)} Böylece alttaki akciğer en az sıkışır. ${K8(1129)}</li>
    <li><b>Kollar.</b> Alttaki kol gövdeye dik, yastıklı kol tahtasında durur; üstteki ayrıca desteklenir. ${K8(1129)} İkisi de 90°’yi aşmaz. ${K8(1129)} Bazı yüksek torakotomilerde üstteki kolu omuz düzleminin üstüne almak gerekebilir; nörovasküler etkilenmeyi izleyin. ${K8(1129)}</li>
    <li><b>Baş.</b> Nötral tutun, genellikle ek destek gerekir. ${K8(1129)} Boynun aşırı lateral rotasyonu brakiyal pleksusu gerebilir. ${K8(1129)} Yastık alttaki gözden uzak olmalıdır. ${K8(1130)} Alttaki kulağı ve gözü düzenli kontrol edin. ${K8(1129)}</li>
  </ul>
  <h3>“Aksiller rulo” aksillaya konmaz</h3>
  <p>Rulo göğüs duvarı ile masa arasına, alttaki aksillanın hemen kaudaline yerleştirilir. ${K8(1130)} Amacı omuzu ve aksillayı toraksın ağırlığından korumaktır; bir intravenöz sıvı torbası da bu iş için kullanılabilir. ${K8(1130)} Rulo yerine armut şekilli yastık kullanılıyorsa aksillanın basısız kaldığını kontrol edin. ${K8(1130)}</p>
  <p>Hangi teknik seçilirse seçilsin alttaki kolda nabzı izleyin. ${K8(1130)} Damar basısı ve venöz tıkanma bu pozisyonun riskleridir. ${K8(1130)} Alttaki elde düşük puls oksimetre değeri bozulan dolaşımın erken işareti olabilir. ${K8(1130)} O kolda ölçülen hipotansiyon da aksiller arter basısına bağlı olabilir. ${K8(1130)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-vq">
  <h2>Yan yatışta ventilasyon yukarı, kan aşağı</h2>
  <p class="intro">Mekanik ventilasyondaki hastada üstteki akciğer fazla havalanır, yerçekimi ise kan akımını iyi havalanmayan alttaki akciğere yöneltir; V/Q uyumu bozulur. ${K8('1130–1131')}</p>
  ${sekil('vq', 'Lateral dekübitte iki akciğer', `İki akciğer ventilasyonu, tek akciğer ventilasyonu ve baş aşağı eğim arasında geçin; hava ve kan akımının yönünü karşılaştırın. ${K8('1130–1131')}`, `Akım, hacim ve basınçlar şematiktir. ${K8('1130–1131')}`)}
  <p>Alttaki akciğeri mediastenin ağırlığı ve karın içeriğinin sefale doğru orantısız basıncı sıkıştırır. ${K8('1130–1131')} Yine de akciğer cerrahisi ve tek akciğer ventilasyonunda bu pozisyon tercih edilir. ${K8(1131)} Üstteki akciğer söndüğünde dakika ventilasyonu alttakine kayar. ${K8(1131)} Kompliyans da düşük olduğundan gereken hava yolu basıncı daha da artabilir. ${K8(1131)} Baş aşağı eğim bu tabloda şant fraksiyonunu yükseltir. ${K8(1131)} Uyanıklıktan açık göğse kadar V/Q evreleri: <a href="#/dersler/klinik/06a">Ders 06a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-pron">
  <h2>Pron: tüpü ve boynu kim tutar, baş neye dayanır?</h2>
  <p class="intro">Çevirme sırasında anestezistin öncelikli sorumluluğu servikal omurgayı orta hatta tutmak ve endotrakeal tüpü kontrol etmektir; tek istisna, cerrahın pimli çerçeveyi tuttuğu hasta olabilir. ${K8(1131)}</p>
  ${sekil('pron', 'Wilson çerçevesinde pron hasta', `Numaralara dokunun: baş yastığı, gözler, göğüs ve karın, kollar, diz ve bacak desteği. ${K8('1131–1133')}`)}
  <p>Pron (ventral dekübit) arka fossa, arka omurga, kalça, perirektal bölge ve arka alt ekstremiteye erişim sağlar. ${K8(1131)} Ameliyata, vücut yapısına ve eşlik eden hastalıklara göre monitörize anestezi bakımı ya da genel anestezi uygulanır. ${K8(1131)}</p>
  <h3>Supinden prona geçiş</h3>
  <ol>
    <li>Genel anestezide hava yolunu hasta supinken, genellikle endotrakeal tüple güvenceye alın; tüpü bantlayarak sabitleyin. ${K8(1131)}</li>
    <li>Hatları ve tüpleri çevirmeden önce yerleştirip iyice sabitleyin. ${K8(1133)}</li>
    <li>Hangi monitör ve hattın ayrılacağına karar verin. ${K8(1131)} Dönüşte en az hareket eden iç taraftaki koldakileri bağlı tutmak genellikle daha kolaydır. ${K8(1131)}</li>
    <li>Yerinden çıkmaması için tüpü çevirme sırasında devreden ayırın. ${K8(1131)}</li>
    <li>Ventilasyonu ve monitörizasyonu en kısa sürede yeniden başlatın. ${K8(1131)}</li>
  </ol>
  <h3>Baş desteğini seçmek</h3>
  <p>Yüz desteğinde ağırlığı kemik çıkıntıları taşımalı, gözler ve yumuşak dokular basısız kalmalıdır. ${K8(1131)} Sedasyon altındaki hastada boyun hareketi yeterliyse baş yana çevrilebilir; genel anestezide baş genellikle nötral tutulur. ${K8(1131)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Pron hastada baş destekleri</caption>
    <thead><tr><th scope="col">Destek</th><th scope="col">Nereden taşır, ne sağlar?</th><th scope="col">Neye dikkat?</th></tr></thead>
    <tbody>
      <tr><th scope="row">Oyuklu yumuşak yastık</th><td>Alın, malar bölgeler ve çene desteklenir; göz, burun ve ağız boşluktadır. ${K8(1132)} Tüp çıkışı için açıklığı vardır. ${K8(1131)}</td><td>Yüz her zaman görünmez. ${K8('1131–1132')} Ayna sistemi gözlerin aralıklı kontrolünü kolaylaştırır. ${K8('1131–1132')}</td></tr>
      <tr><th scope="row">At nalı</th><td>Alın ve malar bölgeler desteklenir; hava yoluna erişilir, gözler görülür. ${K8(1132)}</td><td>Genişliği yüz kemiklerine, yüksekliği boyun aşırı fleksiyon ya da ekstansiyonda kalmayacak biçimde ayarlayın. ${K8(1132)}</td></tr>
      <tr><th scope="row">Mayfield pimleri</th><td>Rijit tespit sağlar, yüze doğrudan basmaz. ${K8(1132)} En sık kraniyal ve servikal cerrahide kullanılır. ${K8(1132)}</td><td>Hasta hareket ederse kafa derisi yırtılabilir ya da servikal omurga yaralanabilir. ${K8(1132)} Boynun torsiyon ya da fleksiyonu tüp derinliğini değiştirebilir; aşırı pozisyon kord hasarı riskini artırabilir. ${K8(1132)}</td></tr>
    </tbody></table></div>
  <p>At nalı ve pimler masaya ayarlanabilir, menteşeli kollarla bağlanır; baş aniden düşmesin diye bütün eklemleri tam kilitleyin. ${K8(1132)} Gözlerde bası olmadığını ve hava yolunun güvenliğini sık sık doğrulayın. ${K8(1132)} Yastık veya at nalı kullanılıyorsa yükü yalnız yüzün kemik çıkıntıları taşımalıdır. ${K8(1132)} Gözleri bantlayarak kapatın. ${K8(1131)} Motor uyarılmış potansiyel kullanılıyorsa ısırık yaralanmasına karşı dilin ve hava yolunun konumunu da sık kontrol edin. ${K8(1132)} Pron pozisyon perioperatif görme kaybı için risk etkenidir. ${K8(1132)} Ayrıntılar için <a href="#/dersler/klinik/32c">Ders 32c</a>’ye bakın.</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-karin">
  <h2>Pron hastada karın neden serbest sarkmalı?</h2>
  <p class="intro">Ağırlık göğüs kafesine ve kemik pelvise dağıtılır, karın serbest kalır; böylece karın ve göğüs içi basıncın yükselmesi önlenir. ${K8(1133)}</p>
  ${sekil('karin', 'Karın basısı vena kavaya ve omurgaya ne yapar?', `Karnı serbest bırakın ya da masaya bastırın; vena kava, kapaksız epidural venler ve diyaframı izleyin. ${K8(1133)}`, `Basınçlar ve akım izleri şematiktir. ${K8(1133)} Oklar basının ve hareketin yönünü gösterir. ${K8(1133)}`)}
  <p>Yüksek karın içi basınç karın ve omurga venlerine, kapakçığı olmayan epidural venler dahil, iletilir. ${K8(1133)} Posterior omurga cerrahisinde bu istenmez: düşük venöz basınç kanamayı azaltır ve girişimi kolaylaştırır. ${K8(1133)} Artan basınç vena kava inferiora basarak venöz dönüşü ve kalp debisini de düşürebilir. ${K8(1133)}</p>
  <h3>Destek ve ekstremiteler</h3>
  <ul>
    <li><b>Çerçeveler.</b> Wilson çerçevesi, Jackson masası, Relton çerçevesi ve Relton’un Mouradian/Simmons modifikasyonu kullanılabilir. ${K8(1133)} Jel veya köpük yastıklar da seçenekler arasındadır. ${K8(1133)} Destek iki yanda klavikuladan iliak kreste uzanır. ${K8(1133)} Daha aşağı taşarsa femoral damarlara ve femoral sinire basabilir. ${K8(1133)}</li>
    <li><b>Memeler ve genital organlar.</b> Memeler desteklerin medialine alınır, genital organlarda bası olmaz. ${K8(1133)}</li>
    <li><b>Kollar.</b> Yanda nötral ya da baş üstünde, dirsekler hafif bükülü kol tahtasında durur. ${K8('1132–1133')} Ulnar sinir için dirsek altına ek dolgu gerekebilir. ${K8(1133)} Sınır yine 90° abdüksiyondur. ${K8(1133)} Daha fazlası pronda daha iyi tolere edilebilir. ${K8(1131)}</li>
    <li><b>Bacaklar.</b> Yastıkla desteklenir, kalça ve dizler hafif bükülür. ${K8(1132)}</li>
  </ul>
  <h3>Dolaşım ve solunum</h3>
  <p>Bacaklar gövdeyle aynı düzlemdeyse hemodinamik rezerv nispeten korunur. ${K8(1133)} Bacakların belirgin alçalması ya da masanın eğilmesi venöz dönüşü artırabilir veya azaltabilir. ${K8(1133)} Nabız basıncı değişimi sıvı yanıtını öngörme gücünü korur; ancak pronda değişim başlangıçta artar ve supine göre biraz daha fazla varyasyon görülür. ${K8(1133)}</p>
  <p>Solunum işlevi genellikle supinden iyidir. ${K8(1133)} Anestezi altında, obez ve pediatrik hastalar dahil, akciğer mekaniği olumsuz etkilenmeden hacimler ve oksijenasyon açısından üstünlük sağlar. ${K8(1133)} Diyaframa yakın arka segmentler bağımlı olmadıkları hâlde kan akımı korunurken daha iyi havalanır; V/Q eşleşmesi düzelir. ${K8(1122)} ${K8(1133)} Akut respiratuar distres sendromunda kullanılmasının nedeni solunum işlevini iyileştirmesidir. ${K8(1133)}</p>
  <h3>Gözden kaçmaması gereken komplikasyonlar</h3>
  <p>Hava yolu ödemi, göz ve bası yaralanması, tüpün, monitörün ya da intravenöz hattın istemeden ayrılması başlıcalarıdır. ${K8(1133)} Uzun sürecek ya da büyük intravasküler hacim kaybı beklenen olguda endotrakeal kaf kaçağını vakanın başında ve sonunda kontrol edip kaydedin. ${K8(1133)} Omurga cerrahisinin geri kalanı: <a href="#/dersler/klinik/08c">Ders 08c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Pozisyon fizyolojisi, litotomi ve lateral dekübit ile pron pozisyon üzerine üç soru; her önermeyi ayrı ayrı doğru ya da yanlış olarak işaretleyin.</p>
  <div data-viz="mtf" data-q="kl32a-1"></div>
  <div data-viz="mtf" data-q="kl32a-2"></div>
  <div data-viz="mtf" data-q="kl32a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl32a-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Obez bir hastaya posterior lomber omurga cerrahisi planlanıyor. Ameliyatın uzun sürmesi ve büyük kan kaybı bekleniyor. Hastayı Wilson çerçevesinde pron pozisyona nasıl alırsınız? Pozisyonun dolaşıma ve solunuma etkisini ve ameliyat boyunca neleri kontrol edeceğinizi anlatın.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><b>Hazırlık.</b> Uzun pron cerrahi ve büyük kan kaybı beklendiğinden görme kaybı riskini hastayla konuşur, cerrahi ekiple onamı planlarım. ${K8(1121)} Hastaya hangi pozisyonu rahat tolere ettiğini sorarım. ${K8(1122)} Hava yolunu supinken endotrakeal tüple güvenceye alır, hatları çevirmeden önce yerleştirip sabitlerim. ${K8(1131)} ${K8(1133)} Başlangıçta kaf kaçağını kontrol edip kaydederim. ${K8(1133)}</li>
    <li><b>Çevirme.</b> Ekiple eşgüdüm içinde servikal omurgayı orta hatta tutar, tüpü ben kontrol ederim. ${K8(1131)} Tüpü devreden ayırır, ventilasyonu ve monitörizasyonu en kısa sürede yeniden başlatırım. ${K8(1131)}</li>
    <li><b>Baş ve gözler.</b> Baş nötral, ağırlık yüz kemiklerinde, gözler bantlı ve basısızdır. ${K8('1131–1132')} Bunu aynayla ya da doğrudan bakarak sık sık doğrularım. ${K8('1131–1132')}</li>
    <li><b>Gövde.</b> Destekler klavikuladan iliak kreste uzanır, karın serbest sarkar, memeler medialde, genital organlar basısızdır. ${K8(1133)}</li>
    <li><b>Ekstremiteler.</b> Kollar 90°’yi aşmaz, dirsek hafif bükülü ve pedlidir; kalça ve dizler hafif fleksiyondadır. ${K8('1132–1133')}</li>
    <li><b>Fizyoloji.</b> Karın basısı vena kavayı sıkıştırarak debiyi düşürebilir ve epidural venlerden kanamayı artırabilir. ${K8(1133)} Karın serbestse akciğer hacimleri ve oksijenasyon, obez hastada da supine göre avantajlıdır. ${K8(1133)}</li>
    <li><b>İzlem ve uyanma.</b> Gözü, tüpü ve bası noktalarını sık sık denetler, sonunda kaf kaçağını tekrar kontrol edip kaydederim. ${K8('1132–1133')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Pron hastanın yandan kesitini çizin: göğüs ve pelvis desteği, serbest karın, vena kava inferior ve epidural venler. ${K8(1133)} Karna bastırınca basıncın omurgaya ve kalbe dönen kana etkisini oklarla gösterin. ${K8(1133)}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Trendelenburg’da kalp debisi ne kadar ve ne süreyle artar? ${K8(1124)} (2) Beş saat sürecek litotomide alt ekstremiteyi nasıl korursunuz? ${K8(1128)} (3) Aksiller ruloyu nereye koyarsınız, yanlış yeri nasıl fark edersiniz? ${K8(1130)} (4) At nalı ile pim tespitinin farkı nedir? ${K8(1132)}</div>
</section>

<section class="wrap blk ders-sec" id="kl32a-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Anestezi kompansatuvar refleksleri baskılar; pozitif basınç ve PEEP venöz dönüşü daha da azaltır. ${K8(1122)}</li>
    <li>Supinde kol abdüksiyonu 90°’nin altında, baş orta hatta tutulur; omuz askısından kaçınılır. ${K8(1126)}</li>
    <li>Trendelenburg debiyi yaklaşık %9 artırır, kazanç yaklaşık 10 dakikada kaybolmaya başlar; KİB yüksekse kontrendikedir. ${K8('1124–1125')}</li>
    <li>Litotomide bacaklar birlikte hareket eder, fibula başı ve parmaklar korunur. ${K8(1128)} 2–3 saati aşacak ameliyatta bacakların aralıklı indirilmesi önerilir. ${K8(1128)}</li>
    <li>Lateralde rulo aksillanın içine değil kaudaline konur ve alttaki kolda nabız izlenir. ${K8(1130)}</li>
    <li>Pronda yastık başı yüz kemiklerinden destekler, gövde yükünü göğüs kafesi ve pelvis taşır; göz basısız, karın serbesttir. ${K8('1131–1133')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="32a"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/31">← Robotik cerrahide anestezi: sistem güvenliği, fizyolojik etkiler ve çoklu branş yönetimi</a>
    <a href="#/dersler/klinik/32b">Sonraki: Oturur ve robotik pozisyonlar, periferik sinir hasarı, bası/ısırık yaralanmaları ve NORA →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler });

  VERI.sorular['kl32a-1'] = soru(1, 'Pozisyon fizyolojisi ve supin varyasyonları için:', 'K8 C1 B34 · Fizyoloji, supin, Trendelenburg', [
    { t: 'Ayakta duruştan supin pozisyona geçen uyanık kişide venöz dönüş başlangıçta azalır.', d: false, n: `Yanlış. Venöz dönüş, ön yük, atım hacmi ve debi önce artar; refleksler ardından kalp hızını ve debiyi düşürür. ${K8(1122)}` },
    { t: 'Pozitif basınçlı ventilasyon, periferden sağ atriyuma uzanan venöz basınç gradyentini azaltır.', d: true, n: `Doğru. Ortalama intratorasik basıncın artması bu zaten düşük gradyenti küçültür. ${K8(1122)}` },
    { t: 'Trendelenburg pozisyonunda kalp debisindeki yaklaşık %9’luk artış, eğim sürdükçe kalıcıdır.', d: false, n: `Yanlış. Debi yaklaşık 10 dakika içinde başlangıç düzeyine dönmeye başlar. ${K8(1124)}` },
    { t: 'Trendelenburg pozisyonu kafa içi basıncı yüksek hastada kontrendikedir.', d: true, n: `Doğru. Baş aşağı eğim kafa içi ve göz içi basıncı artırır. ${K8('1124–1125')}` },
    { t: 'Supin hastada baş, abdüksiyondaki koldan uzağa aşırı çevrilirse brakiyal pleksusun gerilme riski artar.', d: true, n: `Doğru. Baş orta hatta tutulmalı, koldan uzağa aşırı rotasyondan kaçınılmalıdır. ${K8(1126)}` }
  ]);

  VERI.sorular['kl32a-2'] = soru(2, 'Litotomi ve lateral dekübit pozisyonları için:', 'K8 C1 B34 · Litotomi, lateral dekübit', [
    { t: 'Bacak sağ atriyumun 50 cm üzerine kaldırıldığında lokal arter basıncı yaklaşık 39 mmHg azalır.', d: true, n: `Doğru. Her santimetrede 0,78 mmHg düşer: 50 × 0,78 = 39. ${K8(1128)}` },
    { t: 'Litotomiye geçerken bel zorlanmasını azaltmak için bacaklar tek tek kaldırılır.', d: false, n: `Yanlış. Kalça ve dizler bükülürken iki bacak birlikte kaldırılır; bu, lomber burkulmayı önler. ${K8(1128)}` },
    { t: 'Aksiller rulo, brakiyal pleksusu korumak için doğrudan alttaki aksillanın içine yerleştirilir.', d: false, n: `Yanlış. Rulo aksillanın hemen kaudaline, göğüs duvarı ile masa arasına konur. ${K8(1130)}` },
    { t: 'Geniş retrospektif incelemede kompartman sendromu lateral dekübitte supinden daha seyrekti.', d: false, n: `Yanlış. Lateralde 9.711’de 1, supinde 92.441’de 1 bulundu. ${K8(1128)}` },
    { t: 'Mekanik ventilasyondaki lateral dekübit hastasında üstteki akciğer aşırı ventile olurken kan akımı alttaki akciğerde artar.', d: true, n: `Doğru. Bu ayrışma V/Q uyumunu kötüleştirir. ${K8('1130–1131')}` }
  ]);

  VERI.sorular['kl32a-3'] = soru(3, 'Pron pozisyon için:', 'K8 C1 B34 · Pron', [
    { t: 'Supinden prona geçerken yerinden çıkmasını önlemek için endotrakeal tüp devreden ayrılmalıdır.', d: true, n: `Doğru. Ventilasyon ve monitörizasyon mümkün olan en kısa sürede yeniden sağlanır. ${K8(1131)}` },
    { t: 'Artmış karın içi basınç kapaksız epidural venlere iletilebilir.', d: true, n: `Doğru. Bu nedenle posterior omurga cerrahisinde karın serbest bırakılır. ${K8(1133)}` },
    { t: 'Gövde desteklerinin iliak krestlerin ötesine uzanması femoral damarlara ve femoral sinire bası yapabilir.', d: true, n: `Doğru. Destekler klavikulalardan iliak krestlere kadar uzanmalıdır. ${K8(1133)}` },
    { t: 'Nabız basıncı değişimi pron pozisyonda sıvı yanıtını öngörme özelliğini yitirir.', d: false, n: `Yanlış. Öngörme etkinliği değişmez; yalnız değişim başlangıçta artar. ${K8(1133)}` },
    { t: 'Pim tespiti yüze doğrudan bası yapmaz.', d: true, n: `Doğru. Buna karşılık hasta hareket ederse kafa derisi yırtığı ya da servikal omurga yaralanması gelişebilir. ${K8(1132)}` }
  ]);
})();
