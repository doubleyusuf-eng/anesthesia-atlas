VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl36c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (baslik, bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><caption>${baslik}</caption><thead><tr>${bas.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((h) => `<td>${h}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['sakrum', 'Sakral hiatus'],
    ['kaudal', 'Kaudal teknik'],
    ['volum', 'Hacim ve kateter'],
    ['bosluk', 'Epidural boşluk'],
    ['secim', 'Hangi düzey?'],
    ['lomber', 'Lomber epidural'],
    ['infuzyon', 'Doz, infüzyon, HKEA'],
    ['torasik', 'Torasik, servikal'],
    ['bos', 'Spinal: BOS ve dolaşım'],
    ['spinal', 'Spinal: teknik ve doz'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/36c'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 36 · Ders 36c · Miller ek',
    baslik: 'Pediatrik nöroaksiyel bloklar: kaudal, lomber/torasik epidural ve yenidoğan spinal anestezisi',
    lede: `Çocukta yaş, nöroaksiyel blok tekniğini etkiler. Kaudal blok 6–7 yaşa kadar kolaydır, epidural iğnenin açısı omurga eğrileriyle değişir, yenidoğan spinali ise kilogram başına daha yüksek doz gerektirir ve kısa sürer. ${K8('824, 826, 828–830')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl36c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl36c-sakrum">
  <h2>Sakral hiatus neden 6–7 yaştan sonra zorlaşır?</h2>
  <p class="intro">Kaudal blok, muhtemelen çocukta en sık yapılan santral bloktur. Basittir ve komplikasyonu azdır; yine de ultrasonla periferik bloklar yaygınlaştıkça bazı ülkelerde azalmıştır. ${K8(824)}</p>
  ${sekil('hiatus', 'Büyüyen sakrumda iğnenin yolu', `Kesit şematiktir; 30 mm, 21 mm, 25 mm ve yaş sınırları kitaptandır. ${K8(824)}`)}
  <p>Sakral hiatus, S5 ve sıklıkla S4 arkının arkada birleşmemesinden doğan U ya da V biçimli açıklıktır. İki yanında elle hissedilen sakral kornular vardır; üstünü ligamentum flavumun devamı olan sakrokoksigeal membran örter. ${K8(824)}</p>
  ${tablo(`İğne için üç ölçü ${K8(824)}`, ['Ölçü', 'Yaş', 'Değer'], [
    ['Hiatusun tepesi – dural kesenin ucu', '10 ay–18 yaş', 'Yaklaşık 30 mm (standart sapma 10 mm; aralık 13,6–54,7)'],
    ['Cilt – sakrumun ön duvarı', '2 ay–7 yaş', 'Ortalama 21 mm (10–39)'],
    ['Cilt – kaudal epidural boşluk', 'Bütün yaşlar', 'Yaş ve kilodan çok az etkilenir']
  ])}
  <p>Bu yüzden 25 mm’lik kaudal iğne çoğu çocukta boşluğa yetişir, ama çoğu zaman duraya ulaşmaz. ${K8(824)} Çalışmada hiatus tepesi ile dural kese arasındaki en kısa mesafe 13,6 mm’ydi. Bu nedenle iğne boyu tek başına güvence değildir. ${K8(824)}</p>
  <ul>
    <li><b>1 yaşına kadar</b> beş sakral omur ayrı ayrı seçilir ve lomber omura benzer. ${K8(824)}</li>
    <li><b>2–6 yaşta</b> her omurun beş primitif kemikleşme merkezi kaynaşır; uyaran, yürüyen çocukta dik duruşun mekanik yüküdür. ${K8(824)}</li>
    <li><b>6–7 yaştan sonra</b> sakrumun ekseni değişir, hiatusu bulmak zorlaşır, hatta hiatus kapanabilir. Epidural yağ da yoğunlaşıp ilacın yayılımını azaltır. ${K8(824)}</li>
  </ul>
  <p>Tam ya da kısmi başarısızlık %3–11’dir ve özellikle 7 yaş üstünde görülür. Başarılı blok ise cerrahiye endokrin stres yanıtını belirgin baskılar. ${K8(824)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36c-kaudal">
  <h2>Kaudal blok: kime, nasıl?</h2>
  <p class="intro">Kaudal, vücudun alt yarısındaki, esas olarak göbek altındaki çoğu ameliyata uygundur ve genellikle yüzeyel anestezi altında yapılır. ${K8(824)}</p>
  ${sekil('kaudal', 'Nirengi noktaları ve iğnenin iki konumu', `Resim bu atlas için çizildi. ${K8('824–825')}`)}
  <div class="cols">
    <div class="card">
      <h3>Endikasyon</h3>
      <ul>
        <li>İnguinal herni onarımı. ${K8(824)}</li>
        <li>Üriner ve gastrointestinal cerrahi. ${K8(824)}</li>
        <li>Pelvis ve alt ekstremite ortopedisi. ${K8(824)}</li>
        <li>Prematüre doğmuş, postkonsepsiyonel 50–60 haftadan küçük bebek: hiatus çevresine lokal anesteziden sonra uyanıkken tek doz ya da kateterle. ${K8(824)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Kontrendikasyon</h3>
      <ul>
        <li>Sakrumun majör malformasyonu: miyelomeningosel, açık spina bifida. ${K8(824)}</li>
        <li>Menenjit. ${K8(824)}</li>
        <li>İntrakraniyal hipertansiyon. ${K8(824)}</li>
      </ul>
      <p>Bütün nöroaksiyel bloklar için geçerli engeller <a href="#/dersler/klinik/36b">36b’dedir</a>.</p>
    </div>
  </div>
  <h3>Elle teknik</h3>
  <ol>
    <li><b>Pozisyon:</b> lateral dekübit. Özellikle uyanık prematürede yüzüstü; pelvis altına havlu konur ya da bacaklar “kurbağa” pozisyonunda bükülür. ${K8(824)}</li>
    <li><b>Hiatus:</b> spinöz çıkıntı hattını sakrokoksigeal eklem düzeyinde izleyin, iki kornuyu ve aralarındaki V’yi bulun. ${K8(824)}</li>
    <li><b>Giriş:</b> iğneyi cilde dik sokun. ${K8(825)}</li>
    <li><b>Yön:</b> sakrokoksigeal membran delinince iğneyi sefale çevirin. ${K8(825)}</li>
  </ol>
  <p>İki spina iliaka posterior superior ile hiatusun eşkenar üçgen oluşturduğu söylenir. Palpasyon yetmediğinde bu varsayım hiatusu bulmaya yardım etmez; ultrasona geçin. ${K8('824–825')} Test dozu ve aspirasyon kuralları <a href="#/dersler/klinik/36b">36b’de</a>, temel kaudal blok <a href="#/dersler/klinik/19c">19c’dedir</a>.</p>
  ${sekil('us', 'Ultrasonda sakral hiatus: enine, sonra boyuna', `Şematik ultrason kesiti. ${K8('823–826')}`)}
  <ol>
    <li><b>Enine düzlem:</b> iki kornu arasındaki hiatusu bulun. Üstteki parlak hat sakrokoksigeal membran, alttaki parlak hat sakrumun pelvik yüzünün arka kenarıdır; hiatus ikisinin arasındadır. ${K8(823)}</li>
    <li><b>Boyuna düzlem:</b> probu döndürün. Membran, kaudale eğimli kalın parlak bir banttır. Büyük çocukta paramedyan düzlem gerekebilir. ${K8(824)}</li>
    <li><b>İğne:</b> iğnenin tüm uzunluğu en iyi boyuna kesitte izlenir. Yerleştirme sırasında enine ve boyuna görüntülerden yararlanılabilir. ${K8(824)}</li>
    <li><b>Enjeksiyon:</b> enine düzleme dönülebilir. Kaudal boşluk genişler ve yerel türbülans görülür. ${K8(824)}</li>
  </ol>
  <p>İşlem öncesi ultrasonla dural kesenin sonlandığı düzey ve spinal disrafizm araştırılabilir. Roberts ve arkadaşları salin test dozu verirken duranın yer değiştirmesini başarı ölçütü aldı: duyarlılık %96,5, özgüllük ve pozitif prediktif değer %100. Yöntem “swoosh” testinden üstün bulundu. ${K8(825)}</p>
  <h3>Komplikasyon</h3>
  <p>Uygun malzemeyle komplikasyon nadir ve çoğunlukla önemsizdir. Korkulan olay, fark edilmeyen dura delinmesinden sonra lokal anestezik vermektir: dolaşım kollapsı ya da apne gelişebilir. 18 650 kaudal bloğun kaydında genel komplikasyon %1,9’du; geçici ya da kalıcı sekel bildirilmedi. Güvenlik kaygısı doğuran olay sıklığı %0,005 olarak tahmin edildi. ${K8(824)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36c-volum">
  <h2>Kaudalde hacim düzeyi belirler</h2>
  <p class="intro">K8, kaudal hacim seçimi için Armitage şemasını en güvenilir öneri olarak sunar. ${K8(825)}</p>
  ${sekil('volum', 'Hacmi artırın, bloğun üst sınırını izleyin', `Armitage şemasında orta toraksı temsilen T6 çizildi. Hong çalışmasındaki T6 ise ölçülen düzeydir. ${K8(825)}`)}
  ${tablo(`Armitage şeması ${K8(825)}`, ['Hacim', 'Blok'], [
    ['0,5 mL/kg', 'Bütün sakral dermatomlar'],
    ['1 mL/kg', 'Bütün sakral ve lomber dermatomlar'],
    ['1,25 mL/kg', 'Üst sınır en az toraksın ortası; aşırı yayılım (T4 üstü) olabilir']
  ])}
  <p><b>Uygulamada 1 mL/kg’ı aşmamak yeğlenir.</b> ${K8(825)}</p>
  <p>Aynı doz farklı hacimde verilirse ne olur? Hong ve arkadaşları iki gruba da 2,25 mg/kg ropivakain verdi. Büyük hacimli, düşük konsantrasyonlu grupta blok daha yükseğe ulaştı ve ilk analjezik gereksinimi gecikti. ${K8(825)}</p>
  ${tablo(`Hong: aynı ropivakain dozu, iki hacim ${K8(825)}`, ['Solüsyon', 'Üst sınır', 'İlk analjeziğe dek'], [
    ['%0,15, 1,5 mL/kg', 'T6 (T3–T11)', '554,5 dk'],
    ['%0,225, 1 mL/kg', 'T11 (T8–L2)', '363 dk']
  ])}
  <p>Süreler, metinde yüksek hacimli grupta analjezinin daha uzun olduğu bilgisine göre eşleştirildi. ${K8(825)} Bu bir araştırma rejimidir. 1,5 mL/kg, yukarıdaki 1 mL/kg tercihinin üzerindedir ve üst sınırı T3’e ulaşan çocuk olmuştur. ${K8(825)}</p>
  <h3>Kaudal kateter</h3>
  <p>Kaudal temelde tek enjeksiyondur; bazen tekrar dozu ya da infüzyon için kateter konur. ${K8(824)}</p>
  <ul>
    <li><b>Uzunluk:</b> epidural boşlukta 2–3 cm. ${K8(824)}</li>
    <li><b>Uzun ilerletme:</b> bebekte yağ akışkan olduğu için uç lomber, hatta torasik düzeye çıkabilir. Yalnız uzman yapmalıdır. ${K8(824)} Olguların %28’inde uç yanlış yerde bulunmuştur; konumu mutlaka denetleyin. ${K8(825)}</li>
    <li><b>Tünel:</b> bakteriyel kontaminasyonu azaltmak için önerilmiştir. ${K8(825)}</li>
  </ul>
  ${tablo(`Kateter ucunu doğrulama ${K8(825)}`, ['Yöntem', 'Nasıl, ne kadar güvenilir?'], [
    ['Kontrastlı radyografi', 'Genellikle kullanılan yöntemdir'],
    ['Elektrik uyarısı', 'Oldukça yüksek akım ister; güvenliği kanıtlanmamıştır'],
    ['EKG karşılaştırması', 'Kateter telinden alınan iz, hedef düzeyde spinöz çıkıntı hattına konan elektrotun iziyle aynıysa yer doğrudur. Noninvazivdir; ikinci iz, özellikle uyanık ve hareketli çocukta zor okunur'],
    ['Ultrason', 'En umut verici noninvaziv tekniktir']
  ])}
  <p><b>Tekrar dozu:</b> ikinci enjeksiyon kısa etkili ilaçta 60, uzun etkilide 90 dakikadan önce yapılmaz ve ilk dozun yarısıdır. Sonraki enjeksiyonlar için aynı bekleme süresi belirtilir. ${K8(825)}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitabın üçüncü doz için verdiği “ikinci dozun yarısı” burada 1/4 eder, yazılan 1/6 ise ancak ikinci doz 1/3 ise tutar (<a href="#/dersler/klinik/36a">36a</a>). Bu çelişkili satırdan doz belirlemeyin. ${K8('812, 825')}</div>
</section>

<section class="wrap blk ders-sec" id="kl36c-bosluk">
  <h2>Çocukta epidural boşluk: pozisyon kordu oynatır</h2>
  <p class="intro">Çocukta omurlar hareketli, bağlar esnektir. Verdiğiniz pozisyon hem kordun yerini hem yüzey işaretlerini değiştirir. ${K8(826)}</p>
  ${sekil('kord', 'Oturur mu, yan mı? Kordun yeri', `Kordun yer değiştirme miktarı ve Tuffier çizgisinin çevresindeki bant şematiktir. ${K8(826)}`)}
  <ul>
    <li><b>Oturur:</b> kord arkaya, vertebral arklara yaklaşır; boşluğu tanımak zorlaşır. ${K8(826)}</li>
    <li><b>Yan yatar, bükülü:</b> kord ligamentum flavumdan uzaklaşır, epidural boşluk genişler. Kateter için yeğlenen pozisyon budur. ${K8(826)}</li>
    <li><b>Tuffier çizgisi:</b> iki iliak kresti birleştirir ve 1 yaşına kadar L5–S1’den, büyük çocuk ve erişkinde L4–L5’ten geçer. Fleksiyon, hastaların %58,3’ünde çizginin kestiği düzeyi değiştirir. ${K8(826)}</li>
    <li><b>Omurga:</b> doğumda tek eğri kifozdur; lomber lordoz yürümeyle gelir. O zamana kadar spinöz çıkıntılar paraleldir ve iğne sırta dik girer. Omurlar kıkırdaksıdır, yaralanabilir. ${K8(826)}</li>
  </ul>
  <p>Epidural boşluk foramen magnumdan sakral hiatusa uzanır; arkada lamina ve ligamentum flavumla sınırlıdır. Paravertebral boşlukla ve sinir kökleriyle serbestçe bağlantılıdır. Dural manşette, spinal ganglion yakınında araknoid granülasyonlar çıkıntı yapar; lokal anestezik buradan subaraknoid boşluğa kolay geçer. İçinde damar ve lenfatik bulunur; 6–8 yaşa kadar gevşek yağla doludur. ${K8(826)}</p>
  <h3>Hızlı enjeksiyon, yüksek basınç</h3>
  <p>Vas ve arkadaşları 20 bebekte 20 G epidural kateterden basınç ölçtü. Boşluğa girişte basınç 1 ± 10 mmHg’ydı (−17 ile +16). ${K8(826)}</p>
  ${tablo(`Enjeksiyon hızı ve epidural basınç (mmHg) ${K8(826)}`, ['Hız', 'Doruk', 'Bitişten 1 dk sonra'], [
    ['1 mL/dk', '27,8 ± 18,6', '12 ± 5,5'],
    ['0,5 mL/dk', '15,2 ± 9,5', '14,8 ± 5,4']
  ])}
</section>

<section class="wrap blk ders-sec" id="kl36c-secim">
  <h2>Epidural kime, hangi düzeyden?</h2>
  <p class="intro">Küçük çocuk epidurali önemli hemodinamik değişiklik olmadan tolere eder. Girişin düzeyi tartışmalıdır; yaşa ve anestezistin deneyimine bağlıdır. ${K8('826–827')}</p>
  ${sekil('secim', 'Kaudal, lomber, torasik: karar yolu', `Göbek altı cerrahide tek doz için bebek ve küçük çocukta genellikle kaudal, daha büyük çocukta lomber yol seçilir. Kaudalden uzun kateter ilerletme yalnız uzmanlara ayrılır. ${K8('824, 827')}`)}
  <p>Kitap epidurali bütün majör karın, retroperiton, pelvis ve toraks girişimleri için önerir. Buna pektus ekskavatum onarımı (tercihen iki kateterle) ve skolyoz cerrahisi de dahildir. Birkaç merkez kalp cerrahisinde de yapar, fakat çoğu yazar antikoagülasyon nedeniyle kontrendike sayar. ${K8('826–827')}</p>
  <p>Kateter konacaksa her yaşta lomber yol yeğlenir; nedeni, kaudal girişin anüse yakınlığı ve nadir de olsa kontaminasyondur. ${K8(827)} Yüksek torasik düzey için en güvenilir yol torasik epiduraldir. Deneyim yoksa bazı yazarlar kaudalden uzun ilerletmeyi önerir; bu da deneyim ve şans ister. Deneyimli ellerde bile kateterlerin neredeyse %30’u yanlış yere gider. ${K8(827)}</p>
  <p>Uzun ilerletmenin ciddi riskleri: kord ya da damar travması, bakteriyel kontaminasyon, çekerken sinir kökü çevresinde kırılma veya bükülme. ${K8(827)}</p>
  ${tablo(`Epidurale özgü engeller ${K8(827)}`, ['Durum', 'Karar'], [
    ['Omurga ve kordda ciddi malformasyon (spina bifida occulta hariç)', 'Kontrendike'],
    ['İntraspinal lezyon ya da tümör', 'Kontrendike'],
    ['Gergin omurilik (tethered cord)', 'Kontrendike'],
    ['Hidrosefali, yüksek kafa içi basıncı, kararsız epilepsi, kafa içi kompliansın azalması', 'Çoğu durumda kaçının; koşullara göre mutlak değildir'],
    ['Geçirilmiş omurga ameliyatı', 'Epidural ve spinali zorlaştırır ya da olanaksız kılar; altta kord lezyonu yoksa kontrendike değildir']
  ])}
</section>

<section class="wrap blk ders-sec" id="kl36c-lomber">
  <h2>Lomber epidural: derinliği önceden bilin</h2>
  <p class="intro">Teknik erişkindekine benzer (<a href="#/dersler/klinik/22d">22d</a>), ama çocuk genellikle anestezi altındadır ve boşluk çok yüzeyeldir. ${K8('824, 827')}</p>
  ${sekil('mesafe', 'Ciltten hedefe kaç milimetre?', `Noktalar kitabın grafiğinden okunmuş yaklaşık değerlerdir. Kesikli çizgi 6 ay–10 yaş için kaba tahmindir. ${K8('824, 827')}`)}
  <p>Kilo başına 1 mm tahmini 6 ay–10 yaş arasında yararlıdır. ${K8(827)} Grafik bunun neden yalnız kaba bir rehber olduğunu gösterir: küçük çocukta eğri bu çizginin üstündedir. ${K8(824)} Ultrason, ligamentum flavuma ve posterior duraya mesafeyi kesin ölçer. ${K8(827)}</p>
  <ol>
    <li><b>Pozisyon:</b> yarı yüzüstü, ameliyat tarafı altta, omurga bükülü. Uyanık çocuk oturabilir. ${K8(827)}</li>
    <li><b>Düzey:</b> orta hattan, konusun alt sınırını temsil eden L2–L3’ün altından girin. ${K8(827)} Yenidoğanda konus L3 veya L4 düzeyinde sonlanır; daha aşağı düzey seçin (<a href="#/dersler/klinik/36a">36a</a>). ${K8(808)}</li>
    <li><b>Paramedyan yol:</b> spinöz çıkıntı anomalisi ya da omurga deformitesi varsa seçenektir. ${K8(827)}</li>
    <li><b>Direnç kaybı:</b> salin daha yaygındır. Hava ya da karbondioksit yenidoğan ve bebekte belki daha duyarlıdır. ${K8(827)} Ultrasonla çalışıyorsanız salin kullanın; görüntüyü kolaylaştırır. ${K8(826)}</li>
    <li><b>Kontrol:</b> enjektörü ayırın; kan ya da beyin omurilik sıvısı (BOS) gelmemelidir. ${K8(827)}</li>
    <li><b>Enjeksiyon:</b> iğneden ya da kateterden yavaş verin. 2 yaş altında spinöz çıkıntı hattına konan prob, duranın giderek yer değiştirdiğini gösterir. ${K8(827)}</li>
  </ol>
  ${sekil('kateter', 'Kateteri kaç santimetre ilerletmeli?', `Şematik boyuna kesit. ${K8(827)}`)}
  <p>Kateter boşlukta 3 cm’yi geçmemelidir. Fazlası bükülme, düğümlenme, tek taraflı blok ya da düzensiz yayılım yapar. Tünel, kazara çıkmayı ve kontaminasyonu azaltır. Uzun ilerletilen kateterin ucu, kaudaldeki gibi denetlenir. ${K8(827)}</p>
  <p>Ultrasonla spinal kanal, kordun konumu ve ligamentum flavum ile kaudaldeki spinöz çıkıntı arasındaki açıklık görülebilir. ${K8(827)}</p>
  <p><b>Ultrasonun sınırı:</b> iğne orta hatta, prob paramedyan boyuna düzlemdedir; bu teğet ilişki şaft ve ucu görmeyi zorlaştırabilir. Kateteri canlı izlemek için ikinci bir el gerekir. Ultrason direnç kaybını sürekli sınamanıza engel değildir. ${K8(826)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36c-infuzyon">
  <h2>Epidural doz, infüzyon ve hasta kontrolü</h2>
  <p class="intro">Önce gereken düzeye göre hacmi, sonra yaşa göre saatlik üst sınırı belirleyin. ${K8('827–828')}</p>
  ${sekil('infuzyon', 'Tablo 76.8 ile infüzyon hızını hesaplayın', `Hızlar kitabın tablosundaki üst sınırlardır; mL/saat değeri kiloyla çarpılarak bulunur. ${K8(828)}`)}
  <p><b>Hacim:</b> bir nöromer için yaklaşık 0,1 mL/yaş gerekir. Olağan hacim 0,5–1 mL/kg’dır (en çok 20 mL). Hastaların %80’den fazlasında duyusal bloğun üst sınırı T9 ile T6 arasında kalır. ${K8(827)}</p>
  ${tablo(`Epidural başlangıç ve tekrar dozu ${K8('827–828')}`, ['İlaç', 'Başlangıç', 'Tekrar (ağrı skoruna göre)'], [
    ['Bupivakain, levobupivakain', '%0,25 + epinefrin 5 µg/mL (1/200 000)<br>&lt; 20 kg: 0,75 mL/kg<br>20–40 kg: 8–10 mL (ya da nöromer başına 0,1 mL/yaş)<br>&gt; 40 kg: erişkindeki gibi', '%0,25 ya da %0,125, 0,1–0,3 mL/kg, 6–12 saatte bir'],
    ['Ropivakain', '%0,2; mL/kg olarak bupivakainle aynı', '%0,15 ya da %0,2, 0,1–0,3 mL/kg, 6–12 saatte bir'],
    ['Adjuvan', '6 aydan küçükte kaçının<br>Fentanil 1–2 µg/kg ya da sufentanil 0,1–0,6 µg/kg ya da klonidin 1–2 µg/kg', 'Koruyucusuz morfin 25–30 µg/kg, 8 saatte bir']
  ])}
  ${tablo(`Sürekli infüzyonda en yüksek hız: bupivakain, levobupivakain ${K8(828)}`, ['Yaş', 'mg/kg/saat', '%0,125 ile', '%0,0625 ile'], [
    ['&lt; 4 ay', '0,2', '0,15 mL/kg/saat', '0,3 mL/kg/saat'],
    ['4–18 ay', '0,25', '0,2 mL/kg/saat', '0,4 mL/kg/saat'],
    ['&gt; 18 ay', '0,3–0,375', '0,3 mL/kg/saat', '0,6 mL/kg/saat']
  ])}
  <ul>
    <li><b>Ropivakain infüzyonu:</b> yaşa göre aynı mg/kg/saat; konsantrasyon %0,1, %0,15 ya da %0,2. <b>3 aydan küçükte 36 saati aşmayın.</b> ${K8(828)}</li>
    <li><b>İnfüzyona tek adjuvan seçin:</b> fentanil 1–2, sufentanil 0,25–0,5, morfin 10 ya da hidromorfon 1–3 µg/mL. ${K8(828)}</li>
    <li><b>Tek enjeksiyon:</b> klonidin 1–2 µg/kg; uygun endikasyonda morfin 30 µg/kg ya da hidromorfon 10 µg/kg. Başlangıçta 6 aydan küçüklerde adjuvandan kaçınılır. ${K8('827–828')}</li>
    <li><b>Uzun süreli ağrı bırakan majör cerrahi</b> kateter ve postoperatif infüzyon gerektirir. ${K8(827)}</li>
  </ul>
  <p>Miligram üst sınırları <a href="#/dersler/klinik/36b">36b’de</a>, infüzyonda birikim <a href="#/dersler/klinik/36a">36a’dadır</a>.</p>
  <div class="note plain"><b>Atlas notu.</b> Kitabın tablosu infüzyondaki klonidini “1 µg/mL solüsyonda klonidin 0.3” diye basmıştır; birim eksiktir. Bu satırı doz olarak kullanmayın. ${K8(828)}</div>
  <h3>Hasta kontrollü epidural analjezi (HKEA)</h3>
  <p>Kavramı anlayan ve kullanmak isteyen olgun çocuk için seçenektir. ${K8(827)}</p>
  ${tablo(`İki prospektif çalışma ${K8('827–828')}`, ['', '128 çocuk, &gt; 5 yaş', '58 çocuk, 7–12 yaş, alt ekstremite ortopedisi'], [
    ['Solüsyon', 'Bupivakain %0,0625 ya da %0,125 + fentanil 2–10 µg/mL', 'Ropivakain %0,2'],
    ['Bazal', '≤ 0,2 mL/kg/saat', '1,6 mL/saat'],
    ['Bolus', '1–3 mL, 15–30 dakikada bir', '2 mL, kilit 10 dakika'],
    ['Üst sınır', 'Bupivakain 0,4 mg/kg/saat', 'Kitapta verilmemiştir'],
    ['Karşılaştırma', 'Yok', '0,2 mL/kg/saat sürekli infüzyon'],
    ['Sonuç', 'Başarı %90,1; yan etki nedeniyle %6,1’inde, yetersiz analjezi nedeniyle %3,8’inde tedavi kesildi', 'Ağrı skorları eşit ve mükemmel; HKEA’da saatlik ropivakain yarı yarıya az']
  ])}
</section>

<section class="wrap blk ders-sec" id="kl36c-torasik">
  <h2>Torasik ve servikal epidural</h2>
  <p class="intro">Torasik epidural, uzun süreli analjezi isteyen göğüs ve üst karın cerrahisine ayrılır; bu yüzden kateterle yapılır. Dar endikasyonu ve kord hasarı riski nedeniyle çocukta yaygın değildir. ${K8(828)}</p>
  ${sekil('torasik', 'Yaş büyüdükçe iğne yatar', `Yaş ile açı arasındaki ilişki şematiktir. 14 yaş bir eşik değildir. Kitap 1 yaş altında dik girişi, sonra 45 dereceye kadar sefalik yönü verir. ${K8(828)}`)}
  <p>1 yaş altında, özellikle omurga bükülüyken, lomber girişe benzer: iğne spinöz çıkıntı hattına diktir. Büyüme ve eğrilerle teknik erişkininkine yaklaşır; Tuohy iğnesi cilde 45 dereceye varan açıyla sefale yöneltilir. Paramedyan yol nadiren gerekir. ${K8(828)} Bebekte ultrason durayı, iğnenin ilerleyişini ve çoğu zaman kateter ucunun son yerini gösterir. ${K8(828)}</p>
  <p><b>Servikal epiduralin</b> çocukta cerrahi endikasyonu yoktur. Çok nadiren kronik ağrıda ya da neredeyse yalnız ergende, üst kolun skapula düzeyinde amputasyonundan (humerus osteosarkomu) önce fantom ağrısını önlemek için düşünülür. Teknik erişkindeki gibidir. ${K8(829)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36c-bos">
  <h2>Spinal: bebekte kilogram başına doz neden daha yüksektir?</h2>
  <p class="intro">Bebekte kiloya göre BOS çok, bunun spinal kanaldaki payı da büyüktür. İlaç daha fazla sıvıda seyreldiği için mg/kg dozu yükselir. ${K8(829)}</p>
  ${sekil('bos', 'BOS hacmi ve spinal payı', `Sütun, yenidoğan için 10 mL/kg alt sınırını ve yetişkin için 2 mL/kg üst sınırını temel alır. ${K8(829)}`)}
  ${tablo(`BOS hacmi ve dağılımı ${K8(829)}`, ['Yaş', 'BOS (mL/kg)', 'Spinal subaraknoid pay'], [
    ['Yenidoğan', '&gt; 10', 'Yaklaşık yarısı'],
    ['Bebek, &lt; 15 kg', '4', 'Yaklaşık yarısı'],
    ['Çocuk', '3', 'Küçük çocukta yaklaşık yarısı'],
    ['Adolesan, yetişkin', '1,5–2', 'Yetişkinde %25']
  ])}
  <p>1 yaş altında kord ve dural kese daha aşağıda biter. Sırtüstü bebekte BOS basıncı düşüktür, genel anestezide daha da düşer. İğneyi bu yüzden yavaş ilerletin ve ilerlemeden önce BOS geri akışını kontrol edin. ${K8(829)}</p>
  <h3>Dolaşım</h3>
  <ul>
    <li><b>5 yaş üstü:</b> erişkin gibi yanıt verir. ${K8(829)}</li>
    <li><b>Daha küçük:</b> kalp malformasyonu olsa bile belirgin hipotansiyon ya da bradikardi beklenmez. ${K8(829)}</li>
    <li><b>İstisna:</b> 1,5–5 aylık bebekte 0,8 mg/kg %0,5 bupivakainden sonraki ilk 10 dakikada ortalama arter basıncı düştü. Düşüş geçiciydi, iyi tolere edildi ve intravenöz sıvıyla hızla düzeldi. ${K8(829)}</li>
    <li><b>Prematüre:</b> postkonsepsiyonel 41 haftalık bebeklerde benzer düşüşe serebral kan akımında azalma eşlik etti. ${K8(829)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36c-spinal">
  <h2>Spinal: endikasyon, teknik, doz</h2>
  <p class="intro">Klasik hasta, prematüre doğmuş ve postkonsepsiyonel 60 haftadan küçük, inguinal herni onarımı planlanan bebektir. Genel anestezi, hatta hafif sedasyon bile onu postoperatif apneye yatkın kılar. ${K8(829)}</p>
  ${sekil('spinal', 'Oturan ve yan yatan bebekte spinal', `Resim bu atlas için çizildi. ${K8(829)}`)}
  <p><b>Saf spinal de apneyi tümüyle önlemez.</b> Apne ameliyattan önce de görülebilir. Risk altındaki bebeği yatırıp izleyin. ${K8(829)}</p>
  <p>Öteki kullanım alanları sınırlı ve tartışmalıdır: elektif alt karın ve alt ekstremite cerrahisi, bazen kalp cerrahisi ya da kateterizasyon. Genel anestezinin olası nörokognitif etkisi, bebekte spinale ilgiyi artırmıştır. ${K8(829)}</p>
  <p>Teknik lomber ponksiyona benzer; bebek yan yatar ya da oturur. En sık hiperbarik tetrakain ve bupivakain kullanılır, izobarik bupivakain de seçenektir. Kitaba göre ropivakain ve levobupivakain çocukta spinal için onaylı değildir. ${K8(829)}</p>
  ${tablo(`Yenidoğanda spinal doz, %0,5 solüsyon ${K8(830)}`, ['İlaç', 'Doz', 'Süre'], [
    ['Tetrakain', '0,6–1 mg/kg', '60–75 dk'],
    ['Bupivakain', '0,5–1 mg/kg', '65–75 dk'],
    ['Ropivakain', '1,08 mg/kg', '50–70 dk'],
    ['Levobupivakain', '1 mg/kg', '75–90 dk']
  ])}
  <p>Tetrakain ya da bupivakainle düşük–orta düzey için 0,5–0,8, yüksek düzey (T2–T4) için 1 mg/kg verilir. Amid toksisitesi riski yenidoğan ve bebekte yüksektir, sarılıkta daha da artar. ${K8(830)}</p>
  <p><b>Büyüdükçe mg/kg azalır.</b> ${K8(830)}</p>
  ${tablo(`Daha büyük çocukta bildirilen dozlar, %0,5 solüsyon ${K8(830)}`, ['İlaç', 'Yaş', 'Doz'], [
    ['Hiperbarik bupivakain', '6 ay–14 yaş', '0,2 mg/kg; başarı %98'],
    ['Levobupivakain', '1–14 yaş', '0,3 mg/kg'],
    ['Ropivakain', '1–17 yaş', '0,5 mg/kg']
  ])}
  <div class="note plain"><b>Atlas notu.</b> Tablo 76.9’un bebek–ergen bölümünde dört ilaca sekiz doz satırı düşüyor. Kilo basamakları ve 20 mg sınırı güvenle eşleştirilemediğinden yukarıda yalnız metindeki çalışma dozları gösterildi. ${K8(830)}</div>
  <ul>
    <li><b>Adjuvan:</b> klonidin 1 µg/kg (yenidoğan), fentanil 1 µg/kg (1 yaş altı), morfin 4–5 µg/kg (her yaş). Amaç süreyi uzatmaktır. ${K8(830)} Genel katkı tablosunda intratekal morfin için farklı değerler bulunur (10, en çok 20 µg/kg). Bu iki tabloyu tek bir doz aralığı olarak yorumlamayın. ${K8('814, 830')}</li>
    <li><b>Kalp hastasında</b> yeterli postoperatif analjezi için daha yüksek morfin dozu kullanılmıştır. ${K8(830)}</li>
  </ul>
  <h3>Sınırlar ve komplikasyonlar</h3>
  <ul>
    <li><b>Başarısızlık:</b> yenidoğan ve bebekte teknik zordur; %10–25. ${K8(830)}</li>
    <li><b>Kısa süre, kalıcı analjezi yok:</b> uyanık kaudal ya da ek ilioinguinal/iliohipogastrik blok sıklıkla düşünülür. ${K8(830)}</li>
    <li><b>Postdural ponksiyon baş ağrısı:</b> 8 yaş altında nadirdir, ama olur. Kalem uçlu iğne sıklığını azaltabilir. ${K8(830)}</li>
    <li><b>Diğerleri:</b> lomber epiduralin bütün komplikasyonları spinalden sonra da görülebilir ${K8(830)}; erişkindeki tablo <a href="#/dersler/klinik/22e">22e’dedir</a>.</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36c-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Kaudal blok, epidural teknik ve dozlar, bebekte spinal anestezi üzerine 3 adet beşli doğru–yanlış sorusu.</p>
  <div data-viz="mtf" data-q="kl36c-1"></div>
  <div data-viz="mtf" data-q="kl36c-2"></div>
  <div data-viz="mtf" data-q="kl36c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl36c-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Prematüre doğmuş, postkonsepsiyonel yaşı 60 haftanın altında bir bebeğe inguinal herni onarımı planlanıyor. ${K8(829)} Anestezi seçeneklerinizi ve seçtiğiniz bloğu nasıl yapacağınızı anlatın.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Asıl risk:</strong> 60 haftadan küçük eski prematürede genel anestezi ve hafif sedasyon sonrası apne. Blok seçsem de bebeği yatırır, izlerim. ${K8(829)}</li>
    <li><strong>Seçenekler:</strong> uyanık spinal ya da uyanık kaudal (tek doz veya kateter). Spinalde başarısızlık %10–25’tir ve blok kısa sürer. ${K8('824, 830')}</li>
    <li><strong>Engeller:</strong> majör sakral malformasyon, menenjit, kafa içi basınç artışı, ciddi koagülopati, giriş yerinde deri ya da deri altı lezyonu. ${K8('817, 824')}</li>
    <li><strong>Spinal tekniği:</strong> yan ya da oturur; kord ve dural kesenin daha aşağıda sonlandığını dikkate alırım. İğneyi yavaş ilerletir, BOS geri akışını kontrol ederim. ${K8(829)}</li>
    <li><strong>Yenidoğan için hesap örneği:</strong> %0,5 bupivakain 0,5–1 mg/kg ile 4 kg’da 2–4 mg, yani 0,4–0,8 mL eder. Tablodaki süre 65–75 dakikadır. ${K8(830)}</li>
    <li><strong>Kısa blok süresi:</strong> alternatif olarak uyanık kaudali (tercihen en çok 1 mL/kg), ek analjezi için ilioinguinal veya iliohipogastrik bloğu düşünürüm. ${K8('825, 830')} Bebekte amid tipi lokal anesteziklerin toksisite riski artar. ${K8(830)}</li>
    <li><strong>Dolaşım:</strong> genellikle stabildir. Bir çalışmada ilk 10 dakikadaki basınç düşüşü intravenöz sıvıyla hızla düzeldi. ${K8(829)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Sakrumun orta hat kesitini çizin: S5 ve sıklıkla S4 arkındaki açıklık, sakrokoksigeal membran, epidural boşluk, dural kesenin ucu. İğnenin önce dik, membrandan sonra sefalik konumunu gösterin; hiatus–kese mesafesine “10 ay–18 yaşta ortalama 30 mm, aralık 13,6–54,7 mm” yazın. ${K8('824–825')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Armitage şeması nedir, neden 1 mL/kg’da durursunuz? ${K8(825)} (2) Lomber epidural için lateral pozisyonu neden oturura yeğlersiniz? ${K8(826)} (3) 2 aylık 5 kg bebekte %0,125 bupivakain infüzyonunu en çok kaç mL/saat kurarsınız? (0,15 mL/kg/saat: 0,75 mL/saat) ${K8(828)} (4) Kaudalden torasik düzeye ilerletilen kateterin ucunu nasıl doğrularsınız? ${K8(825)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36c-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Kaudal 6–7 yaşa kadar elverişlidir. Hiatus–dural kese ortalama 30 mm’dir, ama 13,6 mm’ye inebilir. ${K8(824)}</li>
    <li>Armitage: 0,5 sakral, 1 lomber, 1,25 mL/kg orta torasik. Tercih edilen üst sınır 1 mL/kg. ${K8(825)}</li>
    <li>Yan ve bükülü pozisyon kordu ligamentum flavumdan uzaklaştırır; bebekte Tuffier çizgisi L5–S1’dedir. ${K8(826)}</li>
    <li>Lomber epidural L2–L3’ün altından yapılır, kateter en çok 3 cm ilerletilir. ${K8(827)}</li>
    <li>Bupivakain infüzyonunun tavanı 4 ay altında 0,2, 4–18 ayda 0,25, sonra 0,3–0,375 mg/kg/saattir. ${K8(828)}</li>
    <li>Torasik iğne 1 yaş altında dik, büyüdükçe 45 dereceye kadar sefaliktir. ${K8(828)}</li>
    <li>Yenidoğan spinali: kilogram başına BOS hacmi ve doz yüksektir. Tetrakain veya bupivakainle süre yaklaşık 60–75 dakikadır. Apne riski olan bebek yatırılarak izlenir. ${K8('829–830')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="36c"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/36b">← Pediatrik rejyonal güvenlik, kontrendikasyonlar, LAST, ekipman/maksimum dozlar ve ultrason ilkeleri</a>
    <a href="#/dersler/klinik/36d">Sonraki: Pediatrik üst ekstremite (brakiyal pleksus, terminal) ve alt ekstremite periferik sinir blokları →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl36c-1'] = soru(1, 'Çocukta kaudal blok hakkında aşağıdakilerden hangileri doğrudur?', 'K8 C2 B76 · Kaudal anestezi', [
    { t: 'Sakral hiatus, birinci sakral vertebra arkının dorsal füzyon kusurudur.', d: false, n: 'Yanlış. Açıklık S5 ve sıklıkla S4 arklarının arkada birleşmemesinden doğar [[K8 C2 s. 824]].' },
    { t: 'Sakrokoksigeal membran, ligamentum flavumun sakrumdaki devamıdır.', d: true, n: 'Doğru. Membran hiatusu örter ve iğnenin geçtiği yapıdır [[K8 C2 s. 824]].' },
    { t: 'Armitage şemasında 1 mL/kg lokal anestezik, bütün sakral ve lomber dermatomları bloke eder.', d: true, n: 'Doğru. 0,5 mL/kg tüm sakral, 1,25 mL/kg en az orta torasik düzey içindir [[K8 C2 s. 825]].' },
    { t: 'Epidural yağ yaşla akışkanlaştığı için 7 yaşından sonra lokal anestezik kaudalden daha kolay yayılır.', d: false, n: 'Yanlış. Yağ büyümeyle yoğunlaşır ve yayılım azalır; başarısızlık da özellikle 7 yaş üstünde artar [[K8 C2 s. 824]].' },
    { t: 'Ropivakain dozu sabit tutulduğunda, daha büyük hacim ve daha düşük konsantrasyon daha yüksek bir blok düzeyi sağlamıştır.', d: true, n: 'Doğru. Hong çalışmasında %0,15’lik 1,5 mL/kg T6’ya, %0,225’lik 1 mL/kg T11’e çıktı [[K8 C2 s. 825]].' }
  ]);

  VERI.sorular['kl36c-2'] = soru(2, 'Çocukta epidural anestezi hakkında aşağıdakilerden hangileri doğrudur?', 'K8 C2 B76 · Epidural anestezi', [
    { t: 'Bir yaşından küçük bebekte iliak kristaları birleştiren çizgi L5–S1 düzeyinden geçer.', d: true, n: 'Doğru. Büyük çocuk ve erişkinde ise L4–L5 arasındadır [[K8 C2 s. 826]].' },
    { t: 'Oturur pozisyon spinal kordu ligamentum flavumdan uzaklaştırarak epidural boşluğu genişletir.', d: false, n: 'Yanlış. Oturur pozisyonda kord arkaya yaklaşır; boşluğu genişleten, lateral dekübitte fleksiyondur [[K8 C2 s. 826]].' },
    { t: 'Dört aydan küçük bebekte bupivakainin sürekli epidural infüzyonu için en yüksek hız 0,375 mg/kg/saattir.', d: false, n: 'Yanlış. Bu yaşta sınır 0,2 mg/kg/saattir; 0,3–0,375 mg/kg/saat 18 aydan büyükler içindir [[K8 C2 s. 828]].' },
    { t: 'Torasik epiduralde Tuohy iğnesi, 1 yaşından küçük bebekte spinöz çıkıntı hattına dik yerleştirilir.', d: true, n: 'Doğru. Çocuk büyüdükçe iğne cilde 45 dereceye varan açıyla sefale yöneltilir [[K8 C2 s. 828]].' },
    { t: 'Lomber epidural kateterin boşluk içinde en az 5 cm ilerletilmesi önerilir.', d: false, n: 'Yanlış. Bükülme, düğümlenme ve düzensiz yayılımı önlemek için 3 cm’den fazla itilmez [[K8 C2 s. 827]].' }
  ]);

  VERI.sorular['kl36c-3'] = soru(3, 'Yenidoğan ve bebekte spinal anestezi hakkında aşağıdakilerden hangileri doğrudur?', 'K8 C2 B76 · Spinal anestezi', [
    { t: 'Yenidoğanda kilogram başına BOS hacmi yetişkindekinden fazladır.', d: true, n: 'Doğru. Yenidoğanda 10 mL/kg’dan fazla, yetişkinde 1,5–2 mL/kg’dır [[K8 C2 s. 829]].' },
    { t: 'Yenidoğanda %0,5 bupivakain için tabloda verilen spinal doz 0,5–1 mg/kg’dır.', d: true, n: 'Doğru. Bu dozla blok 65–75 dakika sürer [[K8 C2 s. 830]].' },
    { t: 'Prematüre doğmuş bebekte sedasyonsuz spinal anestezi postoperatif apneyi bütünüyle ortadan kaldırır.', d: false, n: 'Yanlış. Saf spinalden sonra da apne olabilir; risk altındaki bebek yatırılarak izlenir [[K8 C2 s. 829]].' },
    { t: 'Bebekte spinal anestezinin bildirilen başarısızlık oranı %10–25’tir.', d: true, n: 'Doğru. Teknik zordur; kısa süre ve rezidüel analjezinin olmaması da kısıtlılıktır [[K8 C2 s. 830]].' },
    { t: 'Postdural ponksiyon baş ağrısı 8 yaşından küçük çocuklarda nadirdir, ama görülebilir.', d: true, n: 'Doğru. Kalem uçlu iğne sıklığını azaltabilir [[K8 C2 s. 830]].' }
  ]);
})();
