VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs04a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const satir = (ad, metin, s) => `<tr><th scope="row">${ad}</th><td>${metin} ${K8(s)}</td></tr>`;

  const NAV = [
    ['rol', 'Anestezistin yeri'],
    ['deprem', 'Deprem'],
    ['ezilme', 'Ezilme'],
    ['tetanoz', 'Tetanoz'],
    ['tsunami', 'Tsunami'],
    ['ruzgar', 'Kasırga ve hortum'],
    ['kitlik', 'Sıvı kıtlığı'],
    ['triyaj', 'Komuta ve triyaj'],
    ['silah', 'Toplu silahlı saldırı'],
    ['patlama', 'Patlama ve turnike'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/resus/04a'] = {
    grup: 'dersler',
    eyebrow: 'Resüsitasyon · Bölüm 4 · Ders 04a · Miller ek',
    baslik: 'Doğal afetler, ezilme sendromu, patlama/kitlesel yaralanma triyajı ve hastane olay komuta yönetimi',
    lede: `Afette hasta sayısı artarken ulaşım ve iletişim aksayabilir, elektrik, oksijen ve personel yetersiz kalabilir. ${K8(609)} Bu ders, gerçek afetlerden anestezistin işine yarayan sonuçları çıkarır: hangi teknik çalıştı, ne israf edildi, kim nereye gönderildi. ${K8('608–618')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="rs04a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="rs04a-rol">
  <h2>Bina ayakta, hastane neden duruyor? Anestezist nereye gider?</h2>
  <p class="intro">Ulusal, bölgesel ve hastane düzeyindeki planlar hazırlık, acil müdahale ve iyileştirmeyi kapsar. ${K8(608)} Amaç, kaynak ve personeli en iyi biçimde kullanarak yeni yaralanmayı önlemek ve hasarı azaltmaktır. ${K8('608–609')} Plan, anestezistin yalnız ameliyathanede kalacağını varsaymamalıdır. ${K8(609)}</p>
  ${sekil('hastane', 'Bir hat kesilince hastanede ne durur?', `Şematik kesit. Rozetler anestezistleri, hareketli kâğıt haberciyi temsil eder. ${K8('609, 611, 616')}`)}
  <ul>
    <li><strong>Acil servis ve saha:</strong> Ameliyathanede anestezist yeterli, ama triyaj ve resüsitasyon yapacak hekim eksikse buraya gönüllü olunur. ${K8(609)}</li>
    <li><strong>Yoğun bakım:</strong> Çoğu hastanede ağır yaralıların tümüne yetecek yoğun bakım hekimi bulunmaz. ${K8(609)} Anestezist bu rolü geçici olarak üstlenebilir; resmî yoğun bakım eğitimi olsun olmasın kilit rol beklemelidir. ${K8(609)}</li>
    <li><strong>Neden anestezist?</strong> Farmakoloji ve fizyoloji bilgisi, resüsitasyon, kritik bakım deneyimi ve ağrıyı dindirme becerisi aynı kişidedir. ${K8(609)}</li>
  </ul>
  <h3>Afete giden ekibin kendi yükü</h3>
  <p>Uzun çalışma saatleri, yetersiz dinlenme, korkunç yaralanmalar ve çocukların uzun süren acısına tanıklık, müdahale edenleri aylar ya da yıllar boyunca etkileyebilir. ${K8(611)} İlk saat ve günlerde göreve odaklanmak kişisel duygulardan uzaklaşmayı sağlar; kritik ihtiyaçlar çözülürken fiziksel, zihinsel ve duygusal travmayla yüzleşme başlar. ${K8(611)} Bu sırada hekimden yıkılmış ailelere psikolojik destek vermesi de beklenir. ${K8(611)}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-deprem">
  <h2>Deprem: oksijen yoksa hangi anestezi yapılır?</h2>
  <p class="intro">12 Ocak 2010’daki 7,0 büyüklüğündeki Haiti depreminden sonra karada ilk günlerde ilave oksijen, steril koşul ve anestezi kaynağı eksikti. ${K8('609–610')} Çözümü tek enjeksiyonlu bloklar getirdi. ${K8(610)}</p>
  ${sekil('cadir', 'Çadır ameliyathanede tek enjeksiyonlu blok', `Temsili çizim. Kaynak blok türünü, giriş yerini veya ultrason kullanılıp kullanılmadığını belirtmez. ${K8(610)}`)}
  <p>Ampütasyonlar önce lokal anesteziyle yapıldı. ${K8(610)} Tek enjeksiyonlu blokta deneyimli anestezistler gelince büyük ortopedik girişimler dahil 1000 kadar ameliyat yapılabildi; aynı ekip postoperatif bakım ve analjeziyi de üstlendi. ${K8(610)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Haiti 2010: afetin boyutu ve yüzen hastane</caption>
    <tbody>
      ${satir('Kayıp', '130.000’den fazla ölüm, 1,5 milyon yerinden edilmiş insan', 609)}
      ${satir('Yıkım', 'Okulların %80’inden, hastanelerin %50’sinden fazlası yıkıldı', 609)}
      ${satir('Darboğaz', 'Ülkenin tek havaalanına erişim yoktu; hava trafiğini bir süre ABD Hava Kuvvetleri yönetti', 609)}
      ${satir('USNS Comfort', 'Petrol tankerinden dönüştürülmüş hastane gemisi; kitaba göre ilk 72 saatte Haiti kıyılarına konuşlandırıldı', 609)}
      ${satir('Hasta', '850’den fazla; 237’si çocuk, biri prematüre yenidoğan', 609)}
      ${satir('En sık neden', 'Kas-iskelet yaralanması, kabullerin yaklaşık %40’ı', 609)}
      ${satir('Ameliyat', '5 haftada 454 hastaya 843 işlem; 58’i ampütasyon. [[K8 C2 s. 609]] Ortalama kalış 8 gün', 609)}
    </tbody></table></div>
  <p>Gemideki bakım, kara tesislerine göre “normal”e yakındı. ${K8(610)} Port-au-Prince’teki tıbbi tesislerin neredeyse tümü hasarlı ya da yıkıktı; gönüllüler çadırlarda ve derme çatma kliniklerde çalıştı. ${K8(610)}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-ezilme">
  <h2>Enkazdan çıkan hasta: ezilme neden böbreği vurur?</h2>
  <p class="intro">Ezilen kas rabdomiyolizle miyoglobin salar; miyoglobin güçlü bir nefrotoksindir. [[K7 s. 2478]]</p>
  ${sekil('ezilme', 'Ezilen kastan böbreğe', 'Şematik gösterim. Dolaşım basitleştirilmiştir. İki görünüm salınımın başlama anını göstermez. [[K7 s. 2478]]')}
  <p>Mekanizma ve böbreğin korunması <a href="#/dersler/yogun/04b">Azotemi ve akut böbrek hasarı</a> dersindedir.</p>
  <div class="note plain"><b>Atlas notu.</b> Miller bu bölümde ezilme sendromunu ayrıca ele almaz. Ağır kas hasarında özellikle bası kalkarken dolaşıma geçen potasyum hiperkalemiye, miyoglobin akut böbrek hasarına yol açabilir.</div>
</section>

<section class="wrap blk ders-sec" id="rs04a-tetanoz">
  <h2>Tetanozda trismusa rağmen maske ventilasyonu mümkün mü?</h2>
  <p class="intro">Haiti’de düşük aşılama oranı, yarası kirlenenlerde tetanoz riskini artırıyordu. ${K8(610)} Haiti’de anestezistler iyileşme döneminde tetanozla karşılaştı. ${K8(610)}</p>
  ${sekil('tetanoz', 'Trismusta hangi yol açık kalır?', `Sagital kesit, temsili. ${K8(610)}`)}
  <p>Etken anaerop <em>Clostridium tetani</em>’dir. ${K8(610)} Şiddetli boyun sertliği, trismus ve göğüs duvarı kısıtlılığı hava yolunu ve ventilasyonu birlikte zorlaştırır. ${K8(610)} Toksinin etkisi ve tedavi <a href="#/dersler/klinik/10b">Klinik 10b</a> dersindedir.</p>
  <div class="tbl-wrap"><table class="tbl"><caption>USNS Comfort’taki iki olgu</caption>
    <thead><tr><th></th><th>Olgu 1</th><th>Olgu 2</th></tr></thead>
    <tbody>
      <tr><th scope="row">Teknik</th><td>Küçük ağız açıklığı; sevofluran inhalasyonuyla indüksiyon, yaygın katılık belirgin düzeldi. ${K8(610)} Ardından kas gevşetici etkisi olan birden fazla anestezik ajan verildi. ${K8(610)}</td><td>İnhale sevofluran ve tekrarlanan genel anestezik dozları. ${K8(610)} Nöromüsküler bloker verilmedi. ${K8(610)}</td></tr>
      <tr><th scope="row">Sonuç</th><td>Kalıcı kas zayıflığı, sekresyon retansiyonu, pnömoni ve ölüm. ${K8(610)}</td><td>Tam iyileşme. ${K8(610)}</td></tr>
    </tbody></table></div>
  <p>Ekip ikinci olguda inhalasyon anesteziğinin kas gevşetici etkisinden yararlandı ve nöromüsküler bloker kullanmadı. ${K8(610)} Ekip kıt ilaçları en çok gereksinim duyan hastalara ayırmayı önerdi. ${K8(610)} İki olgu, tekniklerden birinin üstünlüğünü göstermez. ${K8(610)}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-tsunami">
  <h2>Tsunami: sağlık ekibinin zaman penceresi hangisi?</h2>
  <p class="intro">Tsunami, deniz altı depremi, volkanik patlama ya da başka bir büyük jeolojik hareketin doğurduğu çok büyük deniz dalgasıdır. ${K8(611)} Çok sayıda ölüm ilk aşamada, boğulma ve enkaz çarpmasıyla olur; hekimin fark yarattığı dönem bundan sonrasıdır. ${K8(611)}</p>
  ${sekil('tsunami', 'Dalgadan sonraki üç aşama', `Zaman ekseni ölçeksizdir. ${K8('611–612')}`)}
  <p>26 Aralık 2004’te Hint Okyanusu’nda meydana gelen 9,1 büyüklüğündeki deprem 14 ülkenin kıyısını vuran dalgalar yarattı. ${K8(611)} 230.000’den fazla insan öldü, on binlercesi yaralandı, yaklaşık 5 milyon kişi yerinden oldu. ${K8(611)} Yoğun turizm mevsimi ve neredeyse hiç uyarı olmaması ölümleri artırdı. ${K8(611)} En ağır etkilenen Aceh’te dalgalar 25 metreyi aştı, 100.000’den fazla insan öldü. ${K8(611)}</p>
  <h3>Ertesi gün gelen ekip ne gördü?</h3>
  <p>Tayland’da bir cerrah ve bir anestezistin yönettiği, 17 cerrah ve 6 anestezistin bulunduğu ekip, bir gün sonra ulaştığı Phang-Nga’da 3 günde 107 hastayı ameliyat etti. ${K8(612)}</p>
  <ul>
    <li><strong>Yaralanma:</strong> Ağırlıkla yumuşak doku yarası ve kırık. ${K8(612)}</li>
    <li><strong>Anestezi:</strong> Çoğunlukla hızlı seri indüksiyonla genel anestezi; seçilmiş hastada spinal, bölgesel veya lokal. ${K8(612)}</li>
    <li><strong>Ajan:</strong> Eldeki tek inhalasyon ajanı halotandı. ${K8(612)} Afete giden anestezist eski ilaçları da kullanabilmelidir. ${K8(612)}</li>
    <li><strong>Desatürasyon:</strong> Ameliyatta diğer kurtarma görevlerine göre daha sıktı. ${K8(612)} Deniz suyu aspirasyonu ve akciğer kontüzyonu olası nedenlerdi. ${K8(612)} Boğulmanın yönetimi <a href="#/dersler/yogun/04a">yoğun bakım 04a</a> dersindedir.</li>
    <li><strong>Laboratuvar:</strong> Laboratuvara erişilemediğinde sıvı, elektrolit, antibiyotik ve kan ürünü kararları klinik değerlendirmeye dayanabilir. ${K8(612)}</li>
  </ul>
  <h3>Asıl eksik: yerel sağlık çalışanı</h3>
  <p>Aceh’teki sağlık çalışanlarının tahminen %60’ı öldü veya kayboldu. ${K8('612–613')} USNS Mercy’nin 3 ameliyathane ve 50 yatakla hizmet verdiği yardım operasyonunda 154 hasta ameliyat edildi; yalnız %8,4’ünün ameliyat nedeni doğrudan tsunamiydi. ${K8(613)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Depremden farkı</caption>
    <thead><tr><th></th><th>Haiti depremi</th><th>2004 tsunamisi (Aceh)</th></tr></thead>
    <tbody>
      <tr><th scope="row">Yaralı profili</th><td>Hayatta kalınabilen yaralanma görece çok ${K8(613)}</td><td>Ölüm/yaralanma oranı yüksek ${K8(613)}</td></tr>
      <tr><th scope="row">En çok gereken</th><td>Öncelikli travma bakımı, ardından kaybedilen sağlık çalışanının yeri ${K8(609)}</td><td>Ek cerrahi ekipten çok, kaybedilen sağlık çalışanının yeri ${K8(613)}</td></tr>
      <tr><th scope="row">Anestezi</th><td>Karada: lokal, sonra tek enjeksiyonlu blok ${K8(610)}</td><td>Gemide: opioid ve nöromüsküler blokerle desteklenen inhalasyon anestezisi ${K8(613)}</td></tr>
    </tbody></table></div>
  <p>Gemide genel anestezinin seçilmesinin başlıca nedenlerinden biri hastayla anestezist arasındaki dil engeliydi; bölgesel ekipman da kısıtlıydı. ${K8(613)} Ekip, bu koşullarda genel anesteziden derlenmeyi nöroaksiyel ya da bölgesel bloktan daha kolay ve güvenli buldu. ${K8(613)} Kan da kıt kaynaktır: 122 ünite eritrosit, 13 ünite plazma ve 4 ünite kriyopresipitat kullanıldı. ${K8(613)}</p>
  <details class="card"><summary><b>Aceh görevi için hazırlık ve devir (2005)</b></summary>
    <ul>
      <li>Tüm olağan aşıların güncel kaydı; ayrıca tifo ve hepatit A aşısı. ${K8(612)}</li>
      <li>Sıtma profilaksisi. ${K8(612)}</li>
      <li>Aktif tüberküloz için negatif hava akımlı bölme. ${K8(612)}</li>
      <li>Kültürel hazırlık: rıza ve yaşam sonu kararlarında yerel inanç ve hukuk belirleyici olabilir. ${K8(612)}</li>
      <li>Dönerken bırakılan destek: ekip yerel hastaneye taşınabilir monitör ve anestezik ilaç bağışladı. ${K8(613)}</li>
    </ul></details>
</section>

<section class="wrap blk ders-sec" id="rs04a-ruzgar">
  <h2>Kasırga ve hortum: az ölüm, uzun kesinti</h2>
  <p class="intro">Kasırga, sürekli rüzgârı en az 74 mil/saat (119 km/saat) olan tropikal fırtınadır. ${K8(613)} Deprem ya da tsunamiden daha az ani ölüm yapar; asıl yükü sel, ulaşılamayan hasta ve aylar süren sistem kaybıdır. ${K8('613–614')}</p>
  ${sekil('ruzgar', 'Rüzgâr hızı arttıkça ev, ağaç ve elektrik', `Saffir-Simpson ölçeğine göre, şematik. ${K8(614)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Saffir-Simpson ölçeği</caption>
    <thead><tr><th>Kategori</th><th>Rüzgâr</th><th>Beklenen kesinti ve hasar</th></tr></thead>
    <tbody>
      <tr><th scope="row">1</th><td>119–153 km/saat (74–95 mil/saat)</td><td>Çatı, kaplama ve oluk hasarı; birkaç gün elektrik kesintisi ${K8(614)}</td></tr>
      <tr><th scope="row">2</th><td>154–177 km/saat (96–110 mil/saat)</td><td>Büyük çatı ve dış cephe hasarı; yollar kapanır; günlerden haftalara neredeyse tam elektrik kesintisi ${K8(614)}</td></tr>
      <tr><th scope="row">3</th><td>178–208 km/saat (111–129 mil/saat)</td><td>Çatı yapısı ağır hasarlı ya da sökülmüş; günler–haftalar elektrik ve su yok ${K8(614)}</td></tr>
      <tr><th scope="row">4</th><td>209–251 km/saat (130–156 mil/saat)</td><td>Çatının çoğu veya bazı dış duvarlar yıkılabilir. ${K8(614)} Yerleşim izole olabilir, elektrik kesintisi ve barınma sorunu haftalar ya da aylar sürebilir ${K8(614)}</td></tr>
      <tr><th scope="row">5</th><td>≥ 252 km/saat (≥ 157 mil/saat)</td><td>Evlerin büyük bölümü yıkılabilir. ${K8(614)} Devrilen ağaç ve direkler ulaşımı kesebilir. ${K8(614)} Elektrik kesintisi ve barınma sorunu haftalar ya da aylar sürebilir ${K8(614)}</td></tr>
    </tbody></table></div>
  <p>Kategoriyi rüzgâr belirler, ama sel ayrı bir tehlikedir. ${K8(613)} Katrina (Ağustos 2005) körfez üzerinde 175 mil/saatle kategori 5’e çıktı, karaya kategori 3 olarak indi. ${K8(613)} Mississippi kıyısının bazı kesimlerinde fırtına dalgası normal gelgitin 25–28 fit üzerine çıktı. ${K8(613)} New Orleans’ta su setleri aştı ve kentin %80’i sular altında kaldı. ${K8(613)} Yağış 8–14 inç, zarar 100 milyar doların üzerindeydi. ${K8(613)}</p>
  <h3>Fırtına geçer, personel açığı kalır</h3>
  <ul>
    <li>New Orleans’ın en büyük iki eğitim hastanesi kapandı; Charity Hastanesi bir daha açılmadı. ${K8(614)}</li>
    <li>Katrina ve Rita sonrasında Louisiana’da yıllık anesteziyoloji mezunu sayısı 2004’te 24 iken 2007’de 13’e indi; anestezist sayısı azaldı. ${K8(614)}</li>
    <li>2006 anketine katılan anestezistlerin %37’si grubundaki boş kadroyu doldurmakta zorlandığını, %92’si günlük vaka sayısının arttığını bildirdi. ${K8(614)} Doğum öncesi bakım almamış obstetrik hastalar orantısız arttı. ${K8(614)}</li>
    <li>Binaları hasar gören iki tıp fakültesi başka kentlerin tesislerini kullanarak 4 hafta içinde eğitime döndü. ${K8(614)} Klinik öğrencilere yer bulmak, klinik öncesi öğrencileri taşımaktan zordu. ${K8('613–614')}</li>
  </ul>
  <h3>Hortum: saniyeler içinde yıkım, ardından mantar enfeksiyonu</h3>
  <p>Hortum daha kısa sürer, ama saniyeler ve dakikalar içinde yıkar. 22 Mayıs 2011’de Joplin’i vuran hortum Geliştirilmiş Fujita ölçeğinde EF-5’ti. ${K8(611)} Bazı hastanelerde yedek jeneratör de arızalandı; ameliyat ve anestezi el feneriyle sürdü. ${K8(611)} Hastane doğrudan yıkıldığında en zor işlerden biri elektronik sağlık kayıtlarına erişim dahil altyapıyı geri getirmektir; hazırlık yapılmışsa makul sürede olağan bakıma dönülebilir. ${K8(611)}</p>
  <p>Ardından bir grup hastada <strong>nekrotizan kutanöz mukormikoz</strong> görüldü; olgular hortumun yolu boyunca dağılıyordu. ${K8('611–612')} Afetten sonra ilerleyen yara enfeksiyonunda fırsatçı etken akla gelmelidir. ${K8(611)} Hızla yayılan enfeksiyonu denetleyen acil ameliyat sağkalım için kritiktir ve anestezist bu zincirdedir. ${K8(611)}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-kitlik">
  <h2>Uzaktaki afet sizin serumunuzu nasıl bitirir?</h2>
  <p class="intro">Eylül 2017’de Maria Kasırgası kategori 5’ten 4’e gerileyerek Porto Riko’yu vurdu. ${K8(615)} Su, elektrik, iletişim ve ulaşım aksadı. ${K8('614–615')} Kitapta bildirilen tahminlere göre 1000–2800 kişi öldü. ${K8('614–615')} ABD hastanelerinde günlük kullanılan %0,9’luk serum fizyolojik torbalarının yaklaşık yarısı burada üretiliyordu. ${K8(615)} Fabrikalar durunca kıtlık bütün ülkeye yayıldı. ${K8(615)}</p>
  ${sekil('ringer', 'Bir merkez laktatlı Ringer kullanımını haftalık olarak nasıl izledi?', `Nebraska Üniversitesi Tıp Merkezi verisi. Son üç birim tek grupta gösterildi. Çubuk dilimleri yaklaşık değerlerdir, 910 ve 892 kitapta yazılıdır. ${K8(615)}`)}
  <p>Birçok hastanenin ilk refleksi başka ülkelerden ürün aramaktı; bu, kıtlığı uluslararası hâle getirdi. ${K8(615)} Asıl çözüm israfı önlemek ve her mililitreyi sorgulamaktı. ${K8('608, 615')} Stratejiyi anestezistler, diğer hekimler, eczacı, hemşire ve yöneticilerle birlikte kurdu. ${K8(615)}</p>
  <h3>Koruma adımları (2017)</h3>
  <ol>
    <li><strong>16 Kasım:</strong> Yıkama protokolü yenilendi, 250 mL torbalar Omnicell sisteminden çıkarıldı. ${K8(616)}</li>
    <li><strong>21 Kasım:</strong> Bolus elektrolitin bulunabilirliği ve şırıngayla sunumu standartlaştırıldı ve kısıtlandı. ${K8(616)}</li>
    <li><strong>28 Kasım:</strong> İnsülin infüzyonu şırınga pompasına alındı. ${K8(616)} Ameliyathanede sıvı, yerçekimiyle akan damla yerine infüzyon pompasından verilmeye başlandı. ${K8('615–616')}</li>
    <li><strong>5 Aralık:</strong> Tedarikçi bilgisi güncellendi, tedarikçilerle etkin iletişim planı yapıldı. ${K8(616)}</li>
  </ol>
  <p>Kıtlık, ekipleri alışılmıştan farklı sıvı ve ilaç kullanmaya da zorladı. ${K8(615)} Kalıcı ders, üretimi tek bölgeye bağlamanın sürdürülebilir olmadığıdır. ${K8(615)}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-triyaj">
  <h2>Komuta ve triyaj: 11 Eylül’de Bellevue ne öğretti?</h2>
  <p class="intro">Kitap ayrı bir komuta şeması vermez. ${K8(616)} Buradaki görev dağılımı, saldırı bölgesine 2,5 mil uzaktaki Bellevue Hastanesi’nde görevli bir anestezistin anlatımına dayanır. ${K8(616)} Kitlesel yaralanmanın tanımı ve kapasite aşımında öncelikler <a href="#/dersler/resus/01c">Ders 01c</a>’dedir.</p>
  ${sekil('triyaj', 'Kapıda renk, yanında kim?', `Bellevue’de uygulanan üç renkli sistem. ${K8(616)}`)}
  <p>Hava yoluna müdahale veya sedasyon gerekebilecek her sarı hastanın yanına kıdemli bir anesteziyoloji asistanı veya yoğun bakım araştırma görevlisi verildi. ${K8(616)}</p>
  <p>Bellevue’de büyük bir altyapı arızası olmadı. ${K8(616)} Ekip, elektrik veya oksijen kesintisine karşı başmühendisin görev almasını önerdi. ${K8(616)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Sorun ve çıkan ders</caption>
    <thead><tr><th>Sorun</th><th>Ne yapılmalı?</th></tr></thead>
    <tbody>
      ${satir('Telefonlar çalışmadı', 'Telsiz ve uydu iletişimi önceden bulunsun; aşırı yükte cep telefonu ağının nasıl davranacağı öngörülemez. [[K8 C2 s. 616]] Bellevue’de tıp öğrencileri hekimlerin emrinde haberci oldu.', 616)}
      ${satir('Kim kimdir?', 'Herkes adını, uzmanlığını ve unvanını gömleğine yazsın; yüz yüze iletişim hızlanır.', 616)}
      ${satir('Binlerce dolarlık sıvı, ilaç ve set boşa açıldı', 'Malzeme, hasta ihtiyacı doğrulandıktan sonra açılsın.', 616)}
      ${satir('Yakın hastaneye yığılma riski', 'Hastaları öteki travma merkezlerine gönderme planı önceden yapılmış olsun.', 616)}
      ${satir('100 yataklı sahra hastanesi tam kapasite çalışamadı', 'Anestezi için kaynak yetersizdi, bu yüzden kapasiteyi yalnız yatak sayısıyla değerlendirmeyin.', 616)}
      ${satir('Elektrik veya oksijen arızası olasılığı', 'Başmühendis ekipte olsun; arızayı giderir ya da yedek planı devreye alır.', 616)}
      ${satir('Tükenmişlik', 'İlk dalga yavaşlayınca zorunlu vardiya başlasın, dinlenecek ekip eve gönderilsin.', 616)}
    </tbody></table></div>
  <p>Saldırıda yaklaşık 3000 kişi öldü. ${K8(616)} Olay, sağlık sistemlerini olası hedeflerin çevresindeki klinik erişim merkezlerini öne alan daha resmî triyaj planlarına yöneltti. ${K8(608)}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-silah">
  <h2>Toplu silahlı saldırı: mermi izi neden yanıltır?</h2>
  <p class="intro">Kitaptaki karşılaştırmada tüfek mermisi tipik tabanca mermisinden daha hızlıdır ve dokuya daha fazla enerji aktarır. ${K8(617)} Mermi yolunun çevresinde geniş doku hasarı görülebilir. ${K8(617)}</p>
  ${sekil('mermi', 'Aynı organ, iki farklı mermi', `Organ örneği, hız, enerji ve hasar genişliği şematiktir. Çubuklar sayısal oran göstermez. ${K8(617)}`)}
  <p>Tipik tabanca yarasında radyolog, yaklaşık mermi genişliğinde bir laserasyon görebilir. ${K8(617)} Parkland’daki AR-15 saldırısından sonra ise organlar “ezilmiş ve parçalanmış”, izin çevresindeki doku geniş alanda tahrip olmuştu. ${K8(617)}</p>
  <h3>Anestezist neyi önceden ister?</h3>
  <ul>
    <li><strong>Damar yolu:</strong> Ameliyattan önce ya da ameliyat sırasında ek damar yolu açın. ${K8(617)}</li>
    <li><strong>Kan ürünü:</strong> Karın veya göğüs açıldığında tamponad etkisi kaybolabileceğinden ek kan ürünlerini erkenden isteyin. ${K8(617)} Masif transfüzyonun ayrıntısı <a href="#/dersler/resus/01a">Ders 01a</a>’dadır.</li>
  </ul>
  <div class="card"><h3>Vaka kartı · Las Vegas, 1 Ekim 2017</h3>
    <p>Tek saldırgan, bir otelin 32. katından konser kalabalığına 1000’den fazla el ateş etti; o gece 58 kişi öldü, 400’den fazla kişi yaralandı. ${K8(617)} Evden çağrılan anestezist makineyi denetledi, ilaçlarını hazırladı ve hemodinamik açıdan stabil olmayan hastasını bekledi; beklenen hasta kurtarılamadı. ${K8(617)} Diğerleri triyajla alındı, ameliyatlar günler ve haftalar sürdü. ${K8(617)}</p></div>
  <p>Kitap toplu saldırıyı, tek kişinin ateş ederek dört ya da daha fazla kişiyi öldürmesi diye tanımlar. ${K8(617)} ABD’de 1966–Kasım 2018 arasında 158 olay sayılmıştır. ${K8(617)} Ölü sayısı metinde 186’sı çocuk ya da genç olmak üzere 1135, bölümün anahtar noktalarında 1123’tür. ${K8('608, 617')}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-patlama">
  <h2>Patlama: turnike ne zaman gerçekten turnikedir?</h2>
  <p class="intro">Turnike, arter akımını tümüyle durduracak kadar sıkıysa işe yarar. ${K8(618)} Boston’da takılanların birçoğu bu sıkılıkta değildi. ${K8(618)}</p>
  ${sekil('turnike', 'Sıkılık artarken arter akımı', `Sıkılık ve akım ilişkisi şematiktir. Kaydırıcı bir basınç eşiği veya ölçülmüş akım eğrisi göstermez. ${K8(618)}`)}
  <p>15 Nisan 2013’te Boston Maratonu’nun bitiş çizgisi yakınında 12 saniye arayla iki patlama oldu. ${K8(617)} Üç kişi öldü, 264 kişi yaralandı; 66’sında alt ekstremite yaralanması vardı. ${K8(617)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Boston: hastaneye ve turnikeye düşen yük</caption>
    <tbody>
      ${satir('İlk 90 dakika', 'Kentin travma merkezlerinde tedavi edilen hastaların %78’i bu sürede geldi; acil servisler doldu.', 617)}
      ${satir('Ağır yaralılar', '45’i doğrudan ameliyathaneye, 11’i yoğun bakıma alındı; 12’sine acil hava yolu yönetimi gerekti.', 617)}
      ${satir('Anestezi uzmanı', 'Bakım alan 127 hastanın 100’den fazlasında acil müdahalenin bir evresini üstlendi.', 617)}
      ${satir('Ekstremite yaralısı 66 hasta', '29’unda olay yerinde yaşamı tehdit eden kanama; bunların 27’sine turnike.', 618)}
      ${satir('27 turnike', 'Tümü doğaçlamaydı ve en sık Kelly klempiyle tutturulan lastik boru kullanıldı. [[K8 C2 s. 618]] %63’ünü acil sağlık hizmetleri personeli dışındakiler taktı.', 618)}
    </tbody></table></div>
  ${sekil('dogaclama', 'Doğaçlama ve ticari turnike', `Sağdaki ticari turnike arteri tıkamak amacıyla tasarlanmıştır. ${K8(618)}`)}
  <p>Birkaç büyük travma merkezinin yakında olması ölümü muhtemelen azalttı. ${K8(617)} Sahada turnikeye ilgiyi yeniden uyandıran, Irak ve Afganistan’daki el yapımı patlayıcı yaralanmalarıydı. ${K8('617–618')} Cihaz türleri ve sahadaki kanama kontrolü <a href="#/dersler/resus/03">Ders 03</a>’tedir.</p>
  <h3>Anestezi ekibinin iki görevi</h3>
  <ul>
    <li><strong>Öğretmek:</strong> Ortopedik cerrahiden turnikeyi iyi bilen anestezi ekibi, sağlık çalışanına ve gönüllü ilk yardımcıya doğru uygulamayı öğretmelidir. ${K8(618)} Uzmanlar tüm acil sağlık hizmetleri personeline ticari turnike verilmesini de önermiştir. ${K8(618)}</li>
    <li><strong>Denetlemek:</strong> Sahada takılmış her turnikenin arter akımını kapattığını hastanede yeniden kontrol edin. ${K8(618)}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> Miller bu bölümde patlama yaralanmalarını sınıflandırmaz. ${K8('617–618')} Yerleşik sınıflamada birincil hasar basınç dalgasından (akciğer, kulak zarı, bağırsak), ikincil hasar fırlayan parçalardan, üçüncül hasar bedenin savrulmasından, dördüncül hasar yanık, duman ve ezilme gibi öteki etkilerden doğar.</div>
  <h3>Yaralı saldırgansa</h3>
  <p>Boston’un iki faili de ağır yaralı olarak hastaneye getirildi; biri öldü, biri yaşadı. ${K8(618)} Hekim duygusal çevreyi bir yana bırakır, anatomik ve fizyolojik veriye odaklanır ve olabilecek en iyi bakımı verir. ${K8(618)} “Zarar vermeme” ilkesi hiçbir koşulda değişmez. ${K8(618)}</p>
  <p>Kimyasal, biyolojik, radyolojik ve nükleer tehditler, koruyucu ekipman ve pandemiler <a href="#/dersler/resus/04b">Ders 04b</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Her önermeyi ayrı değerlendirin; bir soruda birden çok doğru olabilir.</p>
  <div data-viz="mtf" data-q="rs04a-1"></div>
  <div data-viz="mtf" data-q="rs04a-2"></div>
  <div data-viz="mtf" data-q="rs04a-3"></div>
</section>

<section class="wrap blk ders-sec" id="rs04a-p2">
  <h2>Part II · SOE · Kent merkezinde patlama</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Kent merkezindeki bir kutlamada iki patlama oldu. Hastaneniz olay yerine en yakın travma merkezi ve siz nöbetçi anestezi uzmanısınız. Telefonlar kilitlenmiş durumda, kapıya ilk yaralılar geliyor. İlk saatte neyi, hangi sırayla yaparsınız?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>İletişim ve roller:</strong> Afet planını başlatın; telsiz ya da uydu iletişimi, gerekirse haberci kullanın. ${K8(616)} Herkesin adı, uzmanlığı ve unvanı üzerinde yazsın. ${K8(616)}</li>
    <li><strong>Dalgayı öngörün:</strong> Boston’daki travma merkezlerinde tedavi edilenlerin %78’i ilk 90 dakikada geldi. ${K8(617)} Diğer travma merkezlerine sevk planını gözden geçirin. ${K8('616–617')}</li>
    <li><strong>Triyaj:</strong> Yeşil, sarı, kırmızı. ${K8(616)} Hava yoluna müdahale veya sedasyon gerekebilecek sarı hastaya kıdemli bir anesteziyoloji asistanı veya yoğun bakım araştırma görevlisi atayın. ${K8(616)}</li>
    <li><strong>Kanama:</strong> Her turnikenin arter akımını durdurduğunu doğrulayın. ${K8(618)}</li>
    <li><strong>Ameliyathane:</strong> Makine ve ilacı hazırlayın, steril setleri ve sıvıları ihtiyaç doğrulanınca açın. ${K8('616–617')}</li>
    <li><strong>Altyapı:</strong> Oksijen ve elektrik için mühendisle yedek planı konuşun. ${K8(616)}</li>
    <li><strong>Sürdürün:</strong> Acil, ameliyathane ve yoğun bakım arasında ekibi yeniden dağıtın; ilk hasta akını yavaşlayınca vardiyaya geçin ve ekibin psikolojik yükünü izleyin. ${K8('609, 611, 616')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Kapıdan üç kola ayrılan bir triyaj şeması çizin: yeşil, sarı, kırmızı. ${K8(616)} Sarı kola “hava yolu yönetimi ya da sedasyon gerekebilir mi?” kararını ve yanına verilecek kişiyi ekleyin. ${K8(616)}</div>
  <div class="note plain"><b>Olası ek sorular.</b> Haiti’de ek oksijen yokken ekip ampütasyonlarda hangi teknikleri kullandı? ${K8(610)} Trismuslu ilk tetanoz olgusunda indüksiyon nasıl yapıldı? ${K8(610)} Tsunamiden sonra ameliyatta desatürasyonu ne açıklayabilir? ${K8(612)} Tüfek yarası tabanca yarasından neden farklıdır? ${K8(617)} Serum kıtlığında ameliyathanede neyi değiştirirsiniz? ${K8(615)} Yaralının saldırgan olduğu söylenirse ne değişir? ${K8(618)}</div>
</section>

<section class="wrap blk ders-sec" id="rs04a-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Afette anestezist ameliyathane dışında acil, saha ve yoğun bakımda da çalışmaya hazır olur. ${K8(609)}</li>
    <li>Oksijen ve anestezi kaynağı kısıtlıyken tek enjeksiyonlu blok büyük ortopedik ameliyatı bile mümkün kılar. ${K8(610)}</li>
    <li>Haiti’de trismusa rağmen maske ventilasyonu mümkün oldu. ${K8(610)} İkinci tetanoz olgusunda ekip nöromüsküler bloker kullanmadı. ${K8(610)}</li>
    <li>Tsunamide ekibin hayat ve uzuv kurtardığı dönem ikinci aşamadır; desatürasyonda aspirasyonu ve akciğer kontüzyonunu düşünün. ${K8('611–612')}</li>
    <li>Kasırga 119 km/saatte başlar. ${K8(613)} Uzak bir kasırga serum stoğunuzu bitirebilir; israfı önlemek önemlidir. ${K8('613, 615')}</li>
    <li>Bellevue’nün dersi: yedek iletişim, görünür kimlik, doğrulanmış ihtiyaçla açılan malzeme, önceden yapılmış sevk planı, zorunlu vardiya. ${K8(616)}</li>
    <li>Yıkıcı ateşli silah yaralanmalarında ameliyat öncesinde veya sırasında ek damar yolu açın ve tamponad kaybını öngörerek kan ürünlerini erkenden isteyin. ${K8(617)}</li>
    <li>Takılmış turnikeye güvenmeyin; arter akımını kapattığını doğrulayın. ${K8(618)}</li>
  </ul>
  <div data-viz="tamam" data-modul="resus" data-bolum="04a"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/resus/03">← Hastane öncesi EMS modelleri, erken travma girişimleri (TXA, REBOA), toksidromlar ve yanık merkezi sevk ölçütleri</a>
    <a href="#/dersler/resus/04b">Sonraki: KBRN tehditleri (sinir gazları, vezikan, radyolojik/biyolojik), dekontaminasyon, KKE ve yüksek bulaşıcılıklı pandemiler →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Resüsitasyon', onermeler });

  VERI.sorular['rs04a-1'] = soru(1, 'Kaynağı kısıtlı afet bölgesinde anestezi hakkında hangileri doğrudur?', 'K8 C2 B68 · Deprem, tetanoz ve tsunami', [
    { t: '2010 Haiti depreminde yüzen hastaneye en sık kabul nedeni suda boğulmaydı.', d: false, n: 'Yanlış. En sık neden kas-iskelet yaralanmasıydı ve kabullerin yaklaşık %40’ını oluşturuyordu [[K8 C2 s. 609]].' },
    { t: 'Trismuslu tetanoz hastasında maske ile ventilasyon mümkün olabilir.', d: true, n: 'Doğru. Bildirilen olgularda trismusa rağmen nazal yol açık kalmıştır [[K8 C2 s. 610]].' },
    { t: 'Haiti’de bildirilen iki tetanoz olgusundan, nöromüsküler bloker verilmeden sevofluranla uyutulan hasta kaybedilmiştir.', d: false, n: 'Yanlış. O hasta tamamen iyileşmiştir; ölen hasta kas gevşetici etkili birden fazla ajan almıştır [[K8 C2 s. 610]].' },
    { t: 'Tsunaminin birinci aşamasında sağlık ekibi ölümlerin çoğunu önleyebilir.', d: false, n: 'Yanlış. Birinci aşamada ölüm anidir ve sağlık çalışanının rolü yoktur; hayat ve uzuv kurtaran bakım ikinci aşamada verilir [[K8 C2 s. 611]].' },
    { t: '2004 tsunamisinden sonra ameliyatta artan desatürasyon, deniz suyu aspirasyonu ve akciğer kontüzyonuyla ilişkili olabilir.', d: true, n: 'Doğru. Desatürasyon diğer kurtarma operasyonlarına göre daha sık gözlenmiştir [[K8 C2 s. 612]].' }
  ]);

  VERI.sorular['rs04a-2'] = soru(2, 'Kasırga, hortum ve malzeme kıtlığı hakkında hangileri doğrudur?', 'K8 C2 B68 · Rüzgâr afetleri ve sıvı koruma', [
    { t: 'Tropikal fırtına, en yüksek sürekli rüzgârı saatte 119 km’ye ulaştığında kasırga adını alır.', d: true, n: 'Doğru. Sınır 74 mil/saattir [[K8 C2 s. 613]].' },
    { t: 'Saffir-Simpson ölçeğinde 180 km/saatlik sürekli rüzgâr kategori 3’tür.', d: true, n: 'Doğru. Kategori 3, 178–208 km/saattir [[K8 C2 s. 614]].' },
    { t: 'Katrina Kasırgası karaya kategori 5 olarak inmiştir.', d: false, n: 'Yanlış. Kategori 5’e Meksika Körfezi üzerinde ulaşmış, karaya kategori 3 olarak inmiştir [[K8 C2 s. 613]].' },
    { t: 'Joplin hortumundan sonra nekrotizan kutanöz mukormikoz olguları görülmüştür.', d: true, n: 'Doğru. Fırsatçı enfeksiyon doğal afetlerin geç sonuçlarındandır ve kapsamlı tedavi gerektirmiştir [[K8 C2 s. 611]].' },
    { t: 'Sıvı kıtlığında ameliyathanede intravenöz sıvıyı infüzyon pompasıyla vermek koruma stratejilerinden biridir.', d: true, n: 'Doğru. Yerçekimiyle akan damla yerine pompa kullanılmıştır [[K8 C2 s. 615–616]].' }
  ]);

  VERI.sorular['rs04a-3'] = soru(3, 'Saldırı sonrası hastane yönetimi ve kanama kontrolü hakkında hangileri doğrudur?', 'K8 C2 B68 · 11 Eylül, toplu saldırı ve Boston', [
    { t: '11 Eylül deneyimine göre sıvı, ilaç ve setler hasta ihtiyacı doğrulanmadan topluca açılıp hazırlanmalıdır.', d: false, n: 'Yanlış. Açılan malzemenin çoğu boşa gitmiştir; ihtiyaç doğrulandıktan sonra kullanılmalıydı [[K8 C2 s. 616]].' },
    { t: 'Bellevue’de kullanılan renk kodunda sarı, acil hâle gelme potansiyeli olan hastayı gösterir.', d: true, n: 'Doğru. Yeşil acil olmayan, kırmızı ani ve yaşamı tehdit eden yaralanmadır [[K8 C2 s. 616]].' },
    { t: 'AR-15 gibi saldırı tüfeğinin organ hasarı, merminin genişliğindeki bir laserasyonla sınırlıdır.', d: false, n: 'Yanlış. Bu iz tipik el tabancası yarasına uyar; tüfek mermisi yolunun çevresinde geniş alanda doku tahrip eder [[K8 C2 s. 617]].' },
    { t: 'Boston Maratonu bombalamasında incelenen 27 turnikenin tümü doğaçlamaydı.', d: true, n: 'Doğru. 27 turnikenin hiçbiri arteri tıkamak için üretilmiş ticari cihaz değildi [[K8 C2 s. 618]].' },
    { t: 'Sahada takılmış turnikenin arter akımını kapattığı hastanede yeniden denetlenmelidir.', d: true, n: 'Doğru. Boston’da birçok turnike arter akımını gerçekten tıkayacak kadar sıkı değildi [[K8 C2 s. 618]].' }
  ]);
})();
