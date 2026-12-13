VERI.sorular = VERI.sorular || {};
VERI.sorular['rs06a-1'] = {
  no: 1, kok: 'Yanık şoku ve inhalasyon hasarı', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K8 C2 s. 1188–1191]]',
  onermeler: [
    { t: 'Debinin düşmesi için önce belirgin plazma kaybı gelişmesi gerekir.', d: false, n: 'Debi hacim kaybı belirginleşmeden düşebilir. [[K8 C2 s. 1189]]' },
    { t: 'İmbibisyona bağlı kaybın çoğu ilk 3–4 sa içinde olur.', d: true, n: 'Erken çekişe bağlı kayıp geçirgenliğe bağlı belirgin kayıptan daha kısa sürer. [[K8 C2 s. 1189]]' },
    { t: 'Uzak, hasarsız dokuda protein kaybı yanık yatağındakine eşdeğerdir.', d: false, n: 'Uzak sağlam dokuda kristalloid kaybına protein eşlik etmez. [[K8 C2 s. 1188]]' },
    { t: 'Normal FOB alveol hasarını dışlar.', d: false, n: 'Endoskopi parankim hasarını olduğundan az gösterebilir. [[K8 C2 s. 1191]]' },
    { t: 'Duman solumadan da haşlanma sonrası akciğer hasarı gelişebilir.', d: true, n: 'Deri yanığının sistemik etkileri benzer bronkoskopik bulgular oluşturabilir. [[K8 C2 s. 1190]]' }
  ]
};
VERI.sorular['rs06a-2'] = {
  no: 2, kok: 'Lund–Browder ve çocukta sıvı', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K8 C2 s. 1194–1196]]',
  onermeler: [
    { t: 'İlk yılda başın payı %19’dur.', d: true, n: 'Erişkinde aynı bölge %7’ye iner. [[K8 C2 s. 1195]]' },
    { t: 'Tek uyluğun payı ilk yıldan erişkinliğe azalır.', d: false, n: 'Pay %5,5’ten %9,5’e çıkar. [[K8 C2 s. 1195]]' },
    { t: 'Her bir ayağın payı yaş grupları boyunca %3,5 kalır.', d: true, n: 'Ayak yaşla payı değişmeyen bölgeler arasındadır. [[K8 C2 s. 1195]]' },
    { t: '28 kg çocukta günlük idame 1660 mL’dir.', d: true, n: 'Üç ağırlık diliminin katkıları 1000, 500 ve 160 mL’dir. [[K8 C2 s. 1196]]' },
    { t: 'Küçük yanıkta avuç için alınan %0,5 değeri parmakları da kapsar.', d: false, n: 'Bu tahmin parmaklar dışarıda bırakılarak yapılır. [[K8 C2 s. 1194]]' }
  ]
};
VERI.sorular['rs06a-3'] = {
  no: 3, kok: 'Özel yaralanmalar', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K8 C2 s. 1197–1199]]',
  onermeler: [
    { t: 'Elektrik yaralanmasında normal kardiyak enzimler iletim hasarını dışlar.', d: false, n: 'İletim dokusu hasarına rağmen enzimler normal olabilir. [[K8 C2 s. 1197]]' },
    { t: 'Miyoglobinüri sürerken idrar hedefi 1–2 mL/kg/sa olabilir.', d: true, n: 'Pigment temizlenince hedef 1 mL/kg/sa düzeyine indirilebilir. [[K8 C2 s. 1197]]' },
    { t: 'Kimyasalı nötrleştirme girişimi ek ısı açığa çıkarabilir.', d: true, n: 'Bu nedenle çoğu kimyasalda seyreltme esastır. [[K8 C2 s. 1198]]' },
    { t: 'Donmada uzamış normotermiye rağmen duyu kaybı kötü prognozu düşündürür.', d: true, n: 'Isınma sonrasında duyunun geri dönmemesi olumsuz bir bulgudur. [[K8 C2 s. 1198]]' },
    { t: 'Tam %30 epidermal ayrışma örtüşme grubundadır.', d: true, n: 'TEN için ayrışma %30’u aşmalıdır. [[K8 C2 s. 1198]]' }
  ]
};

SAYFALAR['dersler/resus/06a'] = {
  grup: 'dersler', eyebrow: 'Resüsitasyon · Bölüm 6 · Ders 06a · Miller ek',
  baslik: 'Yanık patofizyolojisi, inhalasyon/bronkoskopi, Lund–Browder/sıvı hedefleri ve özel yanıklar (elektrik, HF asit, SJS/TEN)',
  lede: 'İlk saatlerde damar içindeki sıvı nereye gider? Normal görünen bronşlar ne kadar güven verir? Yüzey alanı hangi hastada sıvı ihtiyacını eksik gösterir?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">
<button type="button" data-scroll="rs06a-sok"><span>01</span>Yanık şoku</button>
<button type="button" data-scroll="rs06a-basinc"><span>02</span>İmbibisyon</button>
<button type="button" data-scroll="rs06a-kacak"><span>03</span>Kapiller kaçak</button>
<button type="button" data-scroll="rs06a-fob"><span>04</span>İnhalasyon ve FOB</button>
<button type="button" data-scroll="rs06a-destek"><span>05</span>Solunum desteği</button>
<button type="button" data-scroll="rs06a-eskar"><span>06</span>İlk bakı ve sevk</button>
<button type="button" data-scroll="rs06a-alan"><span>07</span>Yara haritası</button>
<button type="button" data-scroll="rs06a-yas"><span>08</span>Yaşa göre alan</button>
<button type="button" data-scroll="rs06a-idame"><span>09</span>Çocukta idame</button>
<button type="button" data-scroll="rs06a-hedef"><span>10</span>Sıvı hedefleri</button>
<button type="button" data-scroll="rs06a-elektrik"><span>11</span>Elektrik</button>
<button type="button" data-scroll="rs06a-kimya"><span>12</span>Kimyasal ve HF</button>
<button type="button" data-scroll="rs06a-donma"><span>13</span>Donma</button>
<button type="button" data-scroll="rs06a-ten"><span>14</span>SJS ve TEN</button>
<button type="button" data-scroll="rs06a-p1"><span>15</span>Part I</button>
<button type="button" data-scroll="rs06a-p2"><span>16</span>Part II</button>
<button type="button" data-scroll="rs06a-ozet"><span>17</span>Özet</button>
</nav>
<section class="wrap blk ders-sec rs06a-ders" id="rs06a-sok">
<h2>Damarı doldurunca kalp debisi neden hemen düzelmez?</h2>
<p class="intro">Yanık şoku bir iskemi ve reperfüzyon hasarıdır. [[K8 C2 s. 1188]] Erken dönemde hem damar içi hacim hem kalp debisi azalır. [[K8 C2 s. 1188]]</p>
<div class="viz"><div class="viz-head"><h3>Sol ventrikül ve ileri akım · şematik</h3></div><div data-viz="rs06a_sok"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Akım izi, atım hızı ve arteriyol çapı şematiktir. Dönemler arasındaki değişimin yönünü gösterir. [[K8 C2 s. 1189–1190]]</p></div>
<p>Ağır yanık şokunun hem hipovolemik hem distribütif bileşeni vardır. [[K8 C2 s. 1189]] Katekolaminler, antidiüretik hormon ve hemokonsantrasyon sistemik vasküler direnci (SVD) yükselterek tabloyu ağırlaştırır. [[K8 C2 s. 1189]] Debi, plazma hacmi belirgin düşmeden azalabilir ve hacim düzelse de düşük kalabilir. [[K8 C2 s. 1189]]</p>
<table class="tbl">
<thead><tr><th>Evre</th><th>Dolaşım ve metabolizma</th></tr></thead><tbody>
<tr><th scope="row">İlk 24–48 sa · ebb</th><td>Damar dışına hızla sıvı kaybedilir. [[K8 C2 s. 1188]] Organları yeniden kanlandırmak için gereken büyük hacimler plazma proteinlerini seyreltir. [[K8 C2 s. 1188]] Tedavisiz şok ölümcüldür. [[K8 C2 s. 1188]]</td></tr>
<tr><th scope="row">Genellikle 24–36 sa</th><td>İzovolemik gevşeme yavaşlar, kasılma gücü ve sol ventrikülün diyastolik kompliyansı azalır. [[K8 C2 s. 1189]] Bozukluk toplam vücut yüzey alanının (TVYA) %40’ı yandığında en belirgindir ve çoklu organ yetmezliğine, ölüme katkıda bulunur. [[K8 C2 s. 1189]]</td></tr>
<tr><th scope="row">Başarılı resüsitasyondan yaklaşık 48 sa sonra · flow</th><td>Hasarlı dokunun saldığı moleküller (DAMP) enfeksiyon olmadan da sistemik inflamasyonu başlatabilir. [[K8 C2 s. 1188]] Debi, oksijen tüketimi, kas proteini yıkımı ve sıcaklık artar. [[K8 C2 s. 1188]] Hipermetabolizma yara kapandıktan sonra aylarca, hatta yıllarca sürebilir. [[K8 C2 s. 1188]]</td></tr>
<tr><th scope="row">Genellikle 3–4. gün</th><td>Debi sağlıklı düzeyin 1,5 katını aşar, metabolizma bazalin yaklaşık 1,5 katına çıkar. [[K8 C2 s. 1190]] Karaciğer ve böbrek kan akımı artınca bazı antibiyotik ve anesteziklerin akıma bağımlı eliminasyonu değişebilir. [[K8 C2 s. 1190]]</td></tr>
</tbody></table>
<p>Hiperkinetik döneme geçişte (48–72 sa) damar geçirgenliği ve SVD azalır, kalp hızı artar. [[K8 C2 s. 1189–1190]] Sepsis debiyi daha da yükseltip SVD’yi düşürebilir. [[K8 C2 s. 1189–1190]]</p>
<p>Hiperglisemi de geç yanıtın parçasıdır. [[K8 C2 s. 1186]]</p>
<h3>Yara kapandıktan sonra</h3>
<p>Miller’ın aktardığı yıllık sayılar dünyada yaklaşık 11 milyon başvuru ve 265.000’den fazla ölümdür. [[K8 C2 s. 1187]] Olguların %95’ten fazlası düşük ve orta gelirli ülkelerdedir. [[K8 C2 s. 1187]] ABD için yaklaşık 486.000 tedavi, 40.000 yatış ve 3275 ölüm bildirir. [[K8 C2 s. 1187]]</p>
<p>İnsülin direnci, nöromüsküler bozukluk, ağrı ve kaşıntı yıllarca sürebilir. [[K8 C2 s. 1187]] Enfeksiyon ve kardiyomiyopati yeniden yatışa yol açabilir. [[K8 C2 s. 1187]] İlk hastaneden yanık merkezine uzanan bakım tekrarlanan ameliyatlar, sık pansuman ve uzun rehabilitasyon gerektirebilir. [[K8 C2 s. 1187]]</p>
<p>Erken yaşam desteği ve sevk, daha iyi resüsitasyon, erken eksizyon ve greftleme, anestezi, yoğun bakım, enfeksiyon tedavisi, beslenme ve ruh sağlığı desteği sonuçları iyileştirmiştir. [[K8 C2 s. 1187]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-basinc">
<h2>Sıvı kaybı neden ilk saatlerde hızlanır?</h2>
<p class="intro">Yanmış doku, geçirgenlik artışıyla açıklanamayacak kadar çok sıvı çeker. [[K8 C2 s. 1188]]</p>
<div class="viz"><div class="viz-head"><h3>İnterstisyel basınç · Şekil 87.1’den yaklaşık eğriler</h3></div><div data-viz="rs06a_basinc"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Eğriler Şekil 87.1’den yaklaşık okunmuştur. Oklar negatif basıncın etkisini şematik olarak gösterir, ödem hacmini ölçmez. [[K8 C2 s. 1188]]</p></div>
<p><b>Negatif imbibisyon basıncı</b>, su veya kristalloid emilirken dokunun hacmini artıran, hidrostatik ve ozmotik etkilerden ayrı bir çekiştir. [[K8 C2 s. 1188]] Arturson’un 1960’ta öne sürdüğü basınç düşüşü laboratuvarda −25 ile −50 mmHg arasında gösterilmiş, canlıdaki deneylerle desteklenmiştir. [[K8 C2 s. 1188]]</p>
<p>Isı, interstisyel basıncı düzenleyen integrinlerin işlevini bozuyor olabilir. [[K8 C2 s. 1188]] Yanık büyüdükçe erken basınç düşüşü belirginleşir. [[K8 C2 s. 1188]] Daha fazla sıvı vermek başlangıçtaki çekişi, kaçağı ve dolayısıyla sıvı ihtiyacını artırabilir. [[K8 C2 s. 1188]]</p>
<table class="tbl">
<thead><tr><th>Zaman</th><th>Baskın değişiklik</th></tr></thead><tbody>
<tr><th scope="row">İlk 3–4 sa</th><td>İmbibisyona bağlı kaybın büyük kısmı gerçekleşir. [[K8 C2 s. 1189]]</td></tr>
<tr><th scope="row">İlk 8–10 sa</th><td>İnsan çalışmalarına göre geçirgenlik artışına bağlı kayıp yaralanmayla başlar ve bu aralıkta belirgindir. [[K8 C2 s. 1189]] Sepsis yoksa daha hafif bir etki sistemik inflamasyonla 48 sa sonrasında bile sürebilir. [[K8 C2 s. 1189]]</td></tr>
<tr><th scope="row">İlk 12–16 sa</th><td>Özellikle yalnız kristalloide dayanan şemalar erken kayba yetişemeyebilir. [[K8 C2 s. 1189]] Hasta kontrollü hipovolemide kalabilir. [[K8 C2 s. 1189]]</td></tr>
<tr><th scope="row">24–48 sa</th><td>Damar içi kaybın çoğu sona ererken doku ödemi tepeye ulaşır. [[K8 C2 s. 1188–1189]]</td></tr>
<tr><th scope="row">7–14. güne kadar</th><td>Ödem sıvısı yavaşça dolaşıma döner ve idrarla atılır. [[K8 C2 s. 1189]] Süre yanık genişliğine bağlıdır. [[K8 C2 s. 1189]] Bu sırada hipervolemi akciğer işlevini bozabilir. [[K8 C2 s. 1189]]</td></tr>
</tbody></table>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-kacak">
<h2>Yanık yatağı ile uzak doku aynı şeyi mi kaybeder?</h2>
<p class="intro">Yanık bölgesinde kristalloide protein kaybı eşlik ederken sağlam uzak dokuda protein damar içinde kalır. [[K8 C2 s. 1188]]</p>
<div class="viz"><div class="viz-head"><h3>Venül duvarından sıvı ve protein geçişi · şematik</h3></div><div data-viz="rs06a_kacak"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Büyütmede endotel hücreleri arasındaki geçişi izleyin. Parçacık boyutları, sayıları ve hızları şematiktir. [[K8 C2 s. 1188–1189]]</p></div>
<p>TVYA’nın yalnız %5’ini tutan bir yanıkta bile geçirgenlik hemen artıp bül oluşturabilir. [[K8 C2 s. 1188]] Sürekli sitokin salınımı damarları genişletir ve mikrodolaşımın hidrostatik basıncını yükseltir. [[K8 C2 s. 1188]]</p>
<p><b>Jv = Kf × [(Pc − Pi) − σ × (πc − πi)]</b> ilişkisiyle sıvı filtrasyonunu (Jv) izleyin. [[K8 C2 s. 1188]] Kf filtrasyon, σ yansıma katsayısıdır. [[K8 C2 s. 1188]] P hidrostatik, π ozmotik basıncı, c kapilleri, i interstisyumu gösterir. [[K8 C2 s. 1188]]</p>
<ul>
<li><b>Hidrostatik fark</b> · Kf normalin 20 katını aşabilir, Pc yükselir ve Pi düşer. [[K8 C2 s. 1188–1189]]</li>
<li><b>Protein dağılımı</b> · Kaçakla πc düşer, πi yükselir. [[K8 C2 s. 1189]] Etki venül ucunda daha güçlü görünür. [[K8 C2 s. 1189]] Çoğu küçük olsa da büyük proteinler de kaybedilir. [[K8 C2 s. 1189]]</li>
<li><b>Albümin</b> · Geçirgenlik artışı, protein kaybı ve resüsitasyonla seyrelme serum albüminini düşürür. [[K8 C2 s. 1189]] Yeni sentezlenen akut faz proteinleri de damar içi onkotik basınca katkı sağlar. [[K8 C2 s. 1189]]</li>
</ul>
<p>Serotonin, nitrik oksit, tromboksanlar, prostaglandinler, reaktif oksijen türleri, proinflamatuvar sitokinler ve lökositler kaçakta rol oynayabilir. [[K8 C2 s. 1189]] Koagülasyon ve kompleman da erkenden etkinleşir. [[K8 C2 s. 1189]]</p>
<h3>Kolloid için neden tek saat yok?</h3>
<p>Yanıksız kişide bile kristalloidin yalnız yaklaşık %20’si damar içinde kalır. [[K8 C2 s. 1189]] Yüksek hacim onkotik basıncı düşürüp kaybı artırabilir. [[K8 C2 s. 1189]] Öte yandan protein kaçağı sürerken verilen kolloid de dokuda ödemi artırabilir. [[K8 C2 s. 1189]]</p>
<p>Büyük protein kaybı, kolloid ve sıvı kaybını birlikte azaltmayı amaçlayan kolloid kurtarma yaklaşımının gerekçesidir. [[K8 C2 s. 1189]] Bölgesel kaçağın süresi belirsizdir. [[K8 C2 s. 1189]] Miller’a göre ilk 24 sa yalnız kristalloid verilmesi varsayımı artık geçerli değildir ve çoğu yanık hekimi toplam hacmi azaltmak için kolloide 8–12 sa sonra başlamayı uygun bulur. [[K8 C2 s. 1189]]</p>
<p>Erken albümin de aşırı hacmi sınırlamak için denenmiştir. [[K8 C2 s. 1197]] Daha yaygın yaklaşımda kolloid kurtarma, kapiller bütünlüğün döndüğü düşünülen 12–24. saatte başlar. [[K8 C2 s. 1197]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-fob">
<h2>Bronkoskopi neleri gösterir, neleri kaçırır?</h2>
<p class="intro">Normal fiberoptik bronkoskopi (FOB) alveol hasarını dışlamaz. [[K8 C2 s. 1191]]</p>
<div class="viz"><div class="viz-head"><h3>Bronş lümeni · şematik endoskopik görünüm</h3></div><div data-viz="rs06a_fob"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik bronkoskopi görüntüleri farklı bulguları örnekler. Seçenekler bir derecelendirme ölçeği oluşturmaz. [[K8 C2 s. 1191]]</p></div>
<p>İnhalasyon hasarı, yaş ve yanık alanıyla birlikte prognozu belirler. [[K8 C2 s. 1190]] Maruziyet süresi tek başına şiddeti açıklamaz. [[K8 C2 s. 1190]] Solunan maddeler, deri yanığı ve bireysel yanıt da önemlidir. [[K8 C2 s. 1190]]</p>
<table class="tbl">
<thead><tr><th>Hasar</th><th>Mekanizma ve sonuç</th></tr></thead><tbody>
<tr><th scope="row">Üst yol · ısı veya buhar</th><td>Yüz, dil, epiglot ve glottis şişebilir. [[K8 C2 s. 1190]] Epiglot haşlanması epiglottiti taklit edebilir. [[K8 C2 s. 1190]] Nazofarenks ve orofarenkste ısı değişimi ile refleks larenks kapanması alt yolu doğrudan ısıdan kısmen korur. [[K8 C2 s. 1190]]</td></tr>
<tr><th scope="row">Subglottik yol ve alveol · kimyasallar</th><td>Epitel ve endotel hasarıyla mediyatörler salınır, distal bronş ve alveolde ödem oluşur. [[K8 C2 s. 1190]] Nötrofil radikalleri inflamasyonu güçlendirir. [[K8 C2 s. 1190]] Protein ve nekrotik artık içeren salgılar, siliyer taşıma bozulunca birikerek tıkaç oluşturur. [[K8 C2 s. 1190]]</td></tr>
<tr><th scope="row">Sistemik etki</th><td>Karbonmonoksit (CO) ve siyanür birlikte doku hipoksisini ağırlaştırabilir. [[K8 C2 s. 1190–1191]] Miller hiperbarik oksijeni ciddi nörolojik tutulumu ve HbCO &gt;%50 olan, geniş yanığı veya ciddi akciğer hasarı bulunmayan ve yüksek akımlı oksijenle düzelmeyen hastada düşünür. [[K8 C2 s. 1190]] Tanı ve antidotlar için <a href="#/dersler/yogun/04a">duman inhalasyonu</a> dersine bakın. [[K8 C2 s. 1190–1191]]</td></tr>
</tbody></table>
<p>Sürfaktan kaybı veya küçük yol tıkanması alveolleri çökertebilir. [[K8 C2 s. 1190]] Bakteri temizliği aksar. [[K8 C2 s. 1190]] Bronkospazm, atelektazi ve pnömoni ventilasyon/perfüzyon uyumunu, gaz değişimini ve kompliyansı bozar. [[K8 C2 s. 1190]]</p>
<p>Duman solumamış haşlanma hastasında bile sistemik inflamasyon, sıvılar ve enfeksiyon benzer bronkoskopik bulgulara yol açabilir. [[K8 C2 s. 1190]]</p>
<h3>Öyküden yeniden değerlendirmeye</h3>
<ul>
<li>Kapalı alanı, süreyi, olay yerinde bilinç kaybını ve geniş deri yanığını sorgulayın. [[K8 C2 s. 1191]] Yüz yanığı, yanmış burun kılları, ses kısıklığı, isli balgam, orofarenkste kızarıklık ve şişlik arayın. [[K8 C2 s. 1191]]</li>
<li>Dispne, taşipne, hışıltı ve satürasyon düşmesi alt yol tutulumunu düşündürür. [[K8 C2 s. 1191]] Üst yol daralmasında stridor, belirgin solunum çabası ve siyanoz kritik evreyi gösterebilir. [[K8 C2 s. 1191]]</li>
<li>Yüksek karboksihemoglobin (HbCO) önemli maruziyeti destekler. [[K8 C2 s. 1190]] Nakilde oksijen verildiyse düşük değer yanıltabilir. [[K8 C2 s. 1190]] PaO₂ ve nabız oksimetresi CO etkisini göstermez, CO-oksimetri gerekir. [[K8 C2 s. 1190]]</li>
<li>Yeterli oksijen sunumuna rağmen anyon açıklı asidoz siyanürü düşündürür. [[K8 C2 s. 1191]] Laktik asidoz siyanüre özgü değildir. [[K8 C2 s. 1191]] Siyanürün kandaki yarı ömrü yaklaşık 1 sa olduğundan geç alınan örnek tanıyı zorlaştırır. [[K8 C2 s. 1191]]</li>
<li>İlk akciğer grafisi duyarsız olsa da sonraki filmler için karşılaştırma sağlar. [[K8 C2 s. 1191]] BT, solunum fonksiyon testleri ve ksenon taraması yardımcı olabilir. [[K8 C2 s. 1191]] Sanal bronkoskopi seyrek kullanılır. [[K8 C2 s. 1191]]</li>
<li>Subglottik hasar beklenmiyorsa FOB gerekmez. [[K8 C2 s. 1191]] Mukozanın görünümüyle prognozu kestirmek tartışmalıdır. [[K8 C2 s. 1191]] Gereğinde aralıklı veya kötüleşmeyle tekrar inceleyin. [[K8 C2 s. 1191]] Miller resüsitasyon başladıktan sonra etkiyi değerlendirmede PaO₂/FiO₂ oranını en güvenilir ölçüt kabul eder. [[K8 C2 s. 1191]]</li>
<li>Tüpü geçirmeden larenksi inceleyip patolojiyi kaydedin. [[K8 C2 s. 1191]] Erken laringoloji görüşü trakeostomi kararını değiştirebilir ve uzun dönem morbiditeyi azaltabilir. [[K8 C2 s. 1191]]</li>
</ul>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-destek">
<h2>Ödem ilerlerken hava yolu nasıl korunur?</h2>
<p class="intro">Supraglottik ödem sıvı başladıktan birkaç saat sonra en belirgin düzeye ulaşabilir ve günlerce sürebilir. [[K8 C2 s. 1191]]</p>
<div class="viz"><div class="viz-head"><h3>Baş yükseltme ve maske ile oksijen</h3></div><div data-viz="rs06a_destek"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Küçük hava yolu nedeniyle çocukta ve boynu çepeçevre yanan hastada tıkanma riski yüksektir. [[K8 C2 s. 1192]] Sekresyonları aspire edin ve sık bronş temizliği sağlayın. [[K8 C2 s. 1192]] Deri yanığına inhalasyon hasarı eklenince sıvı ihtiyacı artabilir. [[K8 C2 s. 1192]] Yeterli diürez sağlandığında (genellikle 0,5–1 mL/kg/sa) inhalasyon hasarı tek başına ek sıvı gerekçesi değildir. [[K8 C2 s. 1192]]</p>
<ul>
<li><b>Yakın gözlem.</b> Hastayı dik oturtun, deneyimli bir anestezistin sık değerlendirmesini sağlayın ve aşırı sıvıdan kaçının. [[K8 C2 s. 1191]]</li>
<li><b>Açıklık tehdit altındaysa</b> entübasyon veya trakeostomi gerekir. [[K8 C2 s. 1191]] Şişlik ilerledikçe entübasyon güçleşir. [[K8 C2 s. 1191]] Beklenen tıkanma, oksijenasyon ya da ventilasyon bozukluğu ve hipoksi veya CO ile nörolojik bozulma erken entübasyon gerekçeleridir. [[K8 C2 s. 1191]]</li>
<li><b>Nakil uzayacaksa</b> yolda solunum sıkıntısı riskine karşı önceden entübe etmek daha güvenli görünür. [[K8 C2 s. 1193]] Yine de önlem amaçlı entübasyon yalnız açık endikasyonla yapılır. [[K8 C2 s. 1191]] Semptomatik hasar, stridor, laringoskopik ödem, üst yol travması, bilinç değişikliği veya solunum sıkıntısı erken güvenceyi destekler. [[K8 C2 s. 1193]]</li>
<li><b>Hafif hasar, çok az ödem.</b> Kompliyansı iyi, öksürebilen ve hava yolunu koruyan seçilmiş hastada noninvaziv ventilasyon (NİV) entübasyonu önleyebilir veya ekstübasyon sonrası destek sağlayabilir. [[K8 C2 s. 1192]]</li>
<li><b>Yüz yanığı veya tıkanma riski.</b> Sıkı maske gerektiren NİV kullanılmamalıdır. [[K8 C2 s. 1192]] İlerleyen tıkanmayı gizleyebilir. [[K8 C2 s. 1192]] Opioid ve sedatifler solunumu baskılayarak uygulamayı zorlaştırır. [[K8 C2 s. 1192]]</li>
</ul>
<p>NİV konuşmayı, öksürmeyi ve balgam çıkarmayı kolaylaştırıp sedasyon ihtiyacını azaltabilir. [[K8 C2 s. 1192]] Tüpe bağlı travma, ülser ve ventilatörle ilişkili pnömoniden kaçınma olanağı sağlar. [[K8 C2 s. 1192]]</p>
<p>Yüksek akımlı nazal oksijen dakika ventilasyonunu aşan nemli akımla nazofarenks ölü boşluğunu yıkar, solunum ve gazı koşullandırma işini azaltır. [[K8 C2 s. 1192]] Bir miktar pozitif basınç sağlar ancak inhalasyon hasarında veri sınırlıdır. [[K8 C2 s. 1192]]</p>
<h3>Parankimi koruma</h3>
<p>Kan gazı ve görüntülemeyle iyileşmeyi izleyin. [[K8 C2 s. 1192]] Solunum işi arttığında veya gaz değişimi bozulduğunda entübasyon gerekebilir. [[K8 C2 s. 1192]] Sistemik inflamasyon, ödem ve sepsis de yetmezliğe katıldığından inhalasyonun bağımsız etkisini ayırmak güçtür. [[K8 C2 s. 1192]]</p>
<table class="tbl">
<thead><tr><th>Seçenek</th><th>Miller’ın değerlendirmesi</th></tr></thead><tbody>
<tr><th scope="row">İnvaziv başlangıç</th><td>Tahmini vücut ağırlığıyla 5–8 mL/kg tidal hacim, plato basıncı &lt;28 cmH₂O ve alveolleri açık tutup oksijenasyonu sağlayacak pozitif ekspirasyon sonu basıncı önerilir. [[K8 C2 s. 1192]]</td></tr>
<tr><th scope="row">Basınç sınırı</th><td>Nörolojik hasarla birlikte intrakraniyal hipertansiyon şüphesi yoksa PaCO₂ &lt;60 mmHg kalacak şekilde permisif hiperkapni düşünülebilir. [[K8 C2 s. 1192]]</td></tr>
<tr><th scope="row">Ağır ARDS</th><td>Yüzüstü pozisyon oksijenasyonu iyileştirebilir. [[K8 C2 s. 1192]] Düşük tidal hacim lehine kanıt ARDS çalışmalarından gelir. [[K8 C2 s. 1192]] Çocuklara aktarım konusunda çelişkili veriler vardır. [[K8 C2 s. 1192]]</td></tr>
<tr><th scope="row">Kurtarma</th><td>Yüksek frekanslı perküsif veya osilatuvar ventilasyon sekresyon temizliğini kolaylaştırabilir ancak sonuç yararı kanıtlanmamıştır. [[K8 C2 s. 1192]] Refrakter hipoksemide ECMO için inhalasyona özgü kanıt yetersizdir. [[K8 C2 s. 1192]]</td></tr>
</tbody></table>
<p>En iyi yöntem konusunda uzlaşı yoktur. [[K8 C2 s. 1192]] Yüksek basınç barotravmaya, aşırı gerilme volutravmaya, tekrarlayan açılıp kapanma atelektravmaya ve sitokin yanıtı biyotravmaya yol açar. [[K8 C2 s. 1192]] Ventilatörle ilişkili pnömoniyi önleyin. [[K8 C2 s. 1192]] Bronkospazmda bronkodilatör, birikmiş salgı ve epitel artıklarında bronkoskopi yararlı olabilir. [[K8 C2 s. 1192]]</p>
<p>Rutin olmayan seçeneklerden aerosol rasemik adrenalin bronkodilatör, vazokonstriktör ve mukolitik etki gösterebilir. [[K8 C2 s. 1192]] Nebülize N-asetilsistein ve heparin radikalleri temizleyip mukusu çözebilir. [[K8 C2 s. 1192]] İnhale nitrik oksit ulaştığı alanlarda seçici vazodilatasyonla oksijenasyonu ve pulmoner hemodinamiyi iyileştirebilir. [[K8 C2 s. 1192]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-eskar">
<h2>Çevresel yanıkta hangi bulgu acildir?</h2>
<p class="intro">Boyun ve gövdede çevresel yanık solunumu, ekstremitede ise perfüzyonu bozabilir. [[K8 C2 s. 1193]]</p>
<div class="viz"><div class="viz-head"><h3>Eskar altında perfüzyon · şematik kesit</h3></div><div data-viz="rs06a_eskar"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik kesit ve akım izi perfüzyondaki değişimi gösterir. Halkadaki açıklık kesi yerini belirtmez. [[K8 C2 s. 1193]]</p></div>
<p>Yanık merkezine başvuranların %5’inden fazlasında ek travma vardır. [[K8 C2 s. 1193]] Olay yerinden itibaren <a href="#/dersler/resus/01a">çoklu travma değerlendirmesini</a> uygulayın ve yaşamı tehdit eden bulguları saptadıkça düzeltin. [[K8 C2 s. 1193]]</p>
<ul>
<li><b>Solunum.</b> Önce hava yolunu güvenceye alın, komayı hızla tanıyın. [[K8 C2 s. 1193]] Solunum sesleri, hız ve derinlikle akciğeri, göğüs duvarını ve diyaframı değerlendirin. [[K8 C2 s. 1193]] Çevresel kısıtlanmada yatak başında eskarotomi gerekebilir. [[K8 C2 s. 1193]]</li>
<li><b>Dolaşım.</b> Nabız, basınç ve oksimetreyi sürekli izleyin. [[K8 C2 s. 1193]] Yanıksız derinin rengine ve tüm uzuvların perfüzyonuna bakın. [[K8 C2 s. 1193]] Çevresel yanıkta perfüzyon bozulmuşsa eskarotomi uygulayın. [[K8 C2 s. 1193]] Erişkinde 100–120/dk beklenebilir, daha hızlı nabız hipovolemi, ek travma veya yetersiz analjezi düşündürür. [[K8 C2 s. 1193]]</li>
<li><b>Erişim.</b> Yüksek akım için geniş periferik kateter seçin. [[K8 C2 s. 1193]] Ultrason yardımcı olabilir. [[K8 C2 s. 1193]] Gerektiğinde yanık dokudan erişim, santral yol veya kemik içi yol kullanılabilir. [[K8 C2 s. 1193]] Kilo ve alanla sıvıyı planlayın. [[K8 C2 s. 1193]]</li>
<li><b>Bilinç ve çevre.</b> Glasgow Koma Skalası (GKS) ile göz, sözel ve motor yanıtı kaydedin. [[K8 C2 s. 1193]] Travma, madde, hipoksi, inhalasyon ve önceki hastalıkları araştırın. [[K8 C2 s. 1193]] Kimyasalı ve ısı kaynağını uzaklaştırmak için tamamen soyun, sıcak ortam ve temiz örtülerle ısı kaybını sınırlayın. [[K8 C2 s. 1193]]</li>
<li><b>İkinci bakı.</b> Ek yaralanma şüphesinde tüm vücut BT, travma odaklı ultrason ve ekokardiyografiyi değerlendirin. [[K8 C2 s. 1193]] Laboratuvar, gerekli görüntüleme, idrar sondası ve nazogastrik tüp işlemlerini tamamlayın. [[K8 C2 s. 1193]] Mekanizma, istismar, boy, kilo, CO, yüz yanığı, alerji, ilaç ve özgeçmişi sorgulayın. [[K8 C2 s. 1193]]</li>
</ul>
<h3>Stabilizasyondan sonra sevk</h3>
<p>Erken uzman bakımı daha iyi sonuçlarla ilişkilidir. [[K8 C2 s. 1194]] Sevki değerlendirirken Miller’ın anlatımı ile Kutu 87.1’in alan sınırlarını ayırt edin. [[K8 C2 s. 1193–1194]]</p>
<table class="tbl">
<thead><tr><th>Kaynak</th><th>Alan ölçütü</th></tr></thead><tbody>
<tr><th scope="row">Düz metin</th><td>Kısmi kalınlıkta &gt;%10 TVYA veya herhangi bir genişlikte tam kat yanık belirtilir. [[K8 C2 s. 1193–1194]]</td></tr>
<tr><th scope="row">Kutu 87.1</th><td>İkinci ve üçüncü derecede 10 yaş altı veya 50 yaş üzeri için &gt;%10, diğer yaşlarda &gt;%20 verilir. [[K8 C2 s. 1193]] Üçüncü derecede her yaş için ayrıca &gt;%5 belirtilir. [[K8 C2 s. 1193]]</td></tr>
</tbody></table>
<p>Yerleşim, etken, ek hastalık, travma, çocuk ve sosyal gereksinim ölçütleri <a href="#/dersler/resus/03">hastane öncesi</a> dersindeki listeyle ortaktır. [[K8 C2 s. 1193]]</p>
<p>Yanık cerrahisi, anestezi, yoğun bakım, hemşirelik, fizik ve uğraşı tedavisi, eczacılık ve beslenme ekipleri birlikte çalışır. [[K8 C2 s. 1194]] Psikolojik destek, egzersiz, eğitim ve meslek danışmanlığı okula veya işe dönüşü destekler. [[K8 C2 s. 1194]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-alan">
<h2>Yanık alanına hangi derinlikler girer?</h2>
<p class="intro">İlk değerlendirmede yaranın yerini ve derinliğini kaydedin, Şekil 87.2’deki toplama yalnız ikinci ve üçüncü dereceyi alın. [[K8 C2 s. 1195]]</p>
<div class="viz"><div class="viz-head"><h3>Lund–Browder · erişkinde ön ve arka yüz</h3></div><div data-viz="rs06a_alan"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Kabulde değerlendiren hekim yanık ve kayıt tarihini belirtip şemayı imzalar. [[K8 C2 s. 1195]] İkinci dereceyi çapraz tarayın, üçüncü dereceyi tamamen boyayın. [[K8 C2 s. 1195]] Şema bir tahmindir, fotoğraf duyarlılığında değildir. [[K8 C2 s. 1195]]</p>
<p>Alan, derinlik ve inhalasyon birlikte prognozu, sıvı planını, sevki ve cerrahi ihtiyacını belirler. [[K8 C2 s. 1194]] İlk bakıda tahmin edin, ikincide ayrıntılandırın. [[K8 C2 s. 1194]] Pıhtılaşma ve iskemi yarayı ilk 2–3 gün derinleştirebilir. [[K8 C2 s. 1194]]</p>
<table class="tbl">
<thead><tr><th>Derinlik</th><th>Ayırt ettiren özellik</th></tr></thead><tbody>
<tr><th scope="row">I · epidermis</th><td>Kuru, kırmızı ve dokunmakla çok ağrılıdır. [[K8 C2 s. 1194]] 3–5 günde iyileşir. [[K8 C2 s. 1194]]</td></tr>
<tr><th scope="row">II yüzeysel · papiller dermis</th><td>Kırmızı, sızıntılı, büllü yüzey basıyla solar. [[K8 C2 s. 1194]] Genellikle 2 haftadan kısa sürede iyileşir. [[K8 C2 s. 1194]]</td></tr>
<tr><th scope="row">II derin · retiküler dermis</th><td>Kuru, sarı veya beyazdır. [[K8 C2 s. 1194]] Çok ağrılı olabilir, bazen duyu kaybolur. [[K8 C2 s. 1194]]</td></tr>
<tr><th scope="row">III · tüm dermis</th><td>Kuru, kösele kıvamında, siyah veya beyazdır ve basıyla solmaz. [[K8 C2 s. 1194]] Sinir yıkımı başlangıçta ağrıyı maskeleyebilir. [[K8 C2 s. 1194]] Sonradan deri altı inflamasyonu yüzeysel yaradan daha fazla ağrı yapabilir. [[K8 C2 s. 1194]]</td></tr>
<tr><th scope="row">IV · dermis ötesi</th><td>Kas, fasya veya kemiğe kadar uzanır. [[K8 C2 s. 1194]]</td></tr>
</tbody></table>
<p>Derin ikinci, üçüncü ve dördüncü derece yanıklarda cerrahi temizleme ve greftleme gerekirken yüzeysel yaralarda genellikle gerekmez. [[K8 C2 s. 1194]]</p>
<p>Deri ve hava yolu bariyerinin kaybı ile bağırsak işlevi ve geçirgenliğinin bozulması enfeksiyona yatkınlığı artırır. [[K8 C2 s. 1187]] Erken eskar eksizyonu yerel dolaşımı destekleyip üremeyi sınırlar. [[K8 C2 s. 1187]] İnvaziv araçları seçici kullanın, antimikrobiyal pansuman ve enfeksiyon kontrolünü sürdürün. [[K8 C2 s. 1187]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-yas">
<h2>Aynı bölgenin payı çocuk büyüdükçe nasıl değişir?</h2>
<p class="intro">Doğru uygulanan Lund–Browder özellikle çocukta yaşla değişen oranları hesaba katar ve en kesin yöntem kabul edilir. [[K8 C2 s. 1194]]</p>
<div class="viz"><div class="viz-head"><h3>Lund–Browder · baş, tek uyluk ve tek bacak</h3></div><div data-viz="rs06a_yas"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Çizgiler tek bölgenin payını, halka ise seçilen bölgelerin toplam vücut yüzeyi içindeki payını gösterir. [[K8 C2 s. 1195]]</p></div>
<p><a href="#/dersler/resus/01c">Dokuzlar kuralı</a> erişkinde daha güvenilirdir. [[K8 C2 s. 1194]] TVYA’nın %10’undan küçük yaralarda hastanın parmaklar hariç avucu yaklaşık %0,5 sayılabilir. [[K8 C2 s. 1194]] Büyük alanlarda hata artar. [[K8 C2 s. 1194]] Bilgisayarlı yöntemlerde uyum ve tekrarlanabilirlik yüksektir. [[K8 C2 s. 1194]]</p>
<table class="tbl">
<thead><tr><th>Yaş</th><th>Baş / tek uyluk / tek bacak · TVYA</th></tr></thead><tbody>
<tr><th scope="row">İlk yıl</th><td>%19 / %5,5 / %5 [[K8 C2 s. 1195]]</td></tr>
<tr><th scope="row">1–4 yaş</th><td>%17 / %6,5 / %5 [[K8 C2 s. 1195]]</td></tr>
<tr><th scope="row">5–9 yaş</th><td>%13 / %8 / %5,5 [[K8 C2 s. 1195]]</td></tr>
<tr><th scope="row">10–14 yaş</th><td>%11 / %8,5 / %6 [[K8 C2 s. 1195]]</td></tr>
<tr><th scope="row">15 yaş</th><td>%9 / %9 / %6,5 [[K8 C2 s. 1195]]</td></tr>
<tr><th scope="row">Erişkin</th><td>%7 / %9,5 / %7 [[K8 C2 s. 1195]]</td></tr>
</tbody></table>
<p><b>Sabit paylar.</b> Boyun %2, gövde önü ve arkası ayrı ayrı %13, genital bölge %1’dir. [[K8 C2 s. 1195]] Her bir kalça %2,5, üst kol %4, önkol %3, el %2,5 ve ayak %3,5’tir. [[K8 C2 s. 1195]]</p>
<p>Örneğin ilk yılda baş ile tek uyluğun tamamı %24,5, erişkinde aynı bölgeler %16,5 eder. [[K8 C2 s. 1195]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-idame">
<h2>Çocuğun idamesi yanık replasmanına nasıl eklenir?</h2>
<p class="intro">Çocukta karaciğer glikojeni 12–14 sa açlıkla tükenebildiği için resüsitasyona glukoz içeren idame eklenir. [[K8 C2 s. 1194–1195]]</p>
<div class="viz"><div class="viz-head"><h3>Kutu 87.2 · ağırlığa göre günlük idame</h3></div><div data-viz="rs06a_idame"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik torbadaki renkler ağırlık dilimlerinin günlük idameye katkısını gösterir. Yanık replasmanı ayrıca hesaplanır. [[K8 C2 s. 1195–1196]]</p></div>
<p>İlk 10 kg için 100 mL/kg, 11–20 kg arasındaki her ek kilogram için 50 mL/kg, 20 kg üstündeki her kilogram için 20 mL/kg hesaplanır. [[K8 C2 s. 1196]] 28 kg için 1000 + 500 + 160 = 1660 mL/24 sa bulunur. [[K8 C2 s. 1196]]</p>
<p>Glukoz infüzyonunu gelişebilen insülin direnci ve hiperglisemiye göre düzenleyin. [[K8 C2 s. 1195]]</p>
<p>Miller, TVYA’nın %15’inden azını tutan yanıklarda dikkatli hidrasyon izlemiyle idamenin 1,5 katı oral veya intravenöz sıvının yeterli olabileceğini belirtir. [[K8 C2 s. 1194]]</p>
<h3>Miller’ın formüllerini okurken</h3>
<p>Underhill’in 1920’lerdeki çalışmalarını Boston’daki toplu yanık olgularında intravenöz tedavi deneyimi izledi. [[K8 C2 s. 1194]] Evans 1953’te kilo ve alana dayanan hesabı geliştirdi. [[K8 C2 s. 1194]] Baxter’ın 1974’te yayımladığı <a href="#/dersler/resus/01c">Parkland hesabı</a> ucuz, erişilebilir ve izlemi kolay olduğu için yaygınlaştı. [[K8 C2 s. 1194]]</p>
<table class="tbl">
<thead><tr><th>Formül</th><th>Metin ile Tablo 87.1 arasındaki ayrım</th></tr></thead><tbody>
<tr><th scope="row">Parkland</th><td>Anlatım ilk 24 sa için 4 mL/kg/%TVYA Ringer laktat verirken tabloda 2–4 mL/kg/%TVYA yazılıdır. [[K8 C2 s. 1194–1196]] Yarısı yaralanmadan itibaren ilk 8 sa, kalanı sonraki 16 sa içindir. [[K8 C2 s. 1194–1196]]</td></tr>
<tr><th scope="row">Modifiye Brooke</th><td>Tabloda Ringer laktat 2–4 mL/kg/%TVYA olarak geçer. [[K8 C2 s. 1196]]</td></tr>
<tr><th scope="row">Brooke</th><td>Basılı satırda Ringer laktat 1,5 mL/kg/%TVYA, kolloid 0,5 mL/kg ve %5 glukoz 2000 mL/24 sa yer alır. [[K8 C2 s. 1196]] Kolloid albümin veya taze donmuş plazma olabilir. [[K8 C2 s. 1196]] Kolloid için yüzde çarpanı belirtilmediğinden bu satırdan doz hesabı yapılmamalıdır. [[K8 C2 s. 1196]]</td></tr>
<tr><th scope="row">Monafo</th><td>250 mmol/L sodyum içeren Ringer laktat, 30 mL/sa idrara göre ayarlanır. [[K8 C2 s. 1196]] Hiperozmolar etkiler kullanımını sınırlar. [[K8 C2 s. 1196]]</td></tr>
</tbody></table>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-hedef">
<h2>İdrar yeterliyken her ölçümü normale getirmeli miyiz?</h2>
<p class="intro">Kalp debisini, oksijen kullanımını veya asidozu sıvıyla hızla normalleştirmeye çalışmak üstünlük göstermemiş ve aşırı yüklenmeye yol açmıştır. [[K8 C2 s. 1196]]</p>
<div class="viz"><div class="viz-head"><h3>Karın içi basınç ve organ işlevi · Miller’ın ölçütleri</h3></div><div data-viz="rs06a_hedef"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik kadran Miller’ın bu bölümündeki aralıkları gösterir. İbre bir ara değer vermez. [[K8 C2 s. 1196–1197]] Güncel tanım için aşağıdaki Atlas notuna bakın.</p></div>
<p>Foley ile saatlik idrar kolay ölçülür, böbrek kan akımı ve filtrasyonu yansıtır, debi ve organ perfüzyonu hakkında dolaylı bilgi verir. [[K8 C2 s. 1195]] Hedef erişkinde 0,5 mL/kg/sa, çocukta 1 mL/kg/sa olarak verilir. [[K8 C2 s. 1195]]</p>
<p>Miller erişkinde 30–50 mL/sa diürezi koruyan kontrollü hipovolemiyi en uygun strateji gibi görür. [[K8 C2 s. 1196]] Basınç, diürez ve debi hedefteyken bile bölgesel hipoperfüzyon sürebilir. [[K8 C2 s. 1196]] Ağır mikrodolaşım bozukluğu kötü sonuçlarla ilişkilidir. [[K8 C2 s. 1196]]</p>
<ul>
<li><b>Erken ölçüm.</b> İntratorasik kan hacmi indeksi, pulmoner arter kama basıncı, ekoda atım hacmi veya debi düşük olabilir. [[K8 C2 s. 1196]] Merkezi dolum göstergeleri 18 sa içinde düzelebilirken debi ve diğer ölçütlerin normalleşmesi en az 18–24 sa alabilir. [[K8 C2 s. 1196]]</li>
<li><b>Ölçüm hatası.</b> PiCCO termodilüsyonla debiyi ve damar dışı akciğer suyunu ölçer. [[K8 C2 s. 1196]] İnhalasyona bağlı kaçak ve ventilasyon/perfüzyon bozukluğu ikisini de yanıltabilir. [[K8 C2 s. 1196]]</li>
<li><b>Yetersiz ikmal.</b> Bazı veriler yetersiz resüsitasyonun artabileceğini düşündürür. [[K8 C2 s. 1196]] Avrupa’da erken kolloid, vazopresör ve inotrop kullanımındaki artışın etkisi belirsizdir. [[K8 C2 s. 1196]] Deride α₁ reseptörleri yoğundur. [[K8 C2 s. 1196]] Sıvının önemli kısmını alan ödemli deride iskemi ikinci derece yarayı üçüncü dereceye ilerletebilir. [[K8 C2 s. 1196]]</li>
</ul>
<h3>Formül aşıldığında</h3>
<p>Gecikme hipoperfüzyon, şok ve çoklu organ yetmezliğine, aşırı hacim akciğer ve beyin ödemiyle kas, karın veya orbita kompartmanlarında basınç artışına yol açabilir. [[K8 C2 s. 1194]]</p>
<table class="tbl">
<thead><tr><th>Uyarı</th><th>Yeniden değerlendirme</th></tr></thead><tbody>
<tr><th scope="row">Oligüri, tekrarlayan hipotansiyon, vazopresör gereği, artan baz açığı veya ilk gün tahminini aşan hacim</th><td>Resüsitasyon başarısız olabilir. [[K8 C2 s. 1196]] Parkland tahmini aşılırsa kompartman riskini azaltmak için kristalloidin yerine veya yanına albümin ya da plazma eklenmesi önerilmiştir. [[K8 C2 s. 1196]]</td></tr>
<tr><th scope="row">&gt;6 mL/kg/%TVYA / 24 sa</th><td>Özellikle dermisi aşan yaralarda hacim ve kalp işlevini ayrıntılandırın. [[K8 C2 s. 1196]] Transtorasik veya transözofageal eko, atım hacmi değişimi, intratorasik kan hacmi, kama basıncı ve kardiyak indeks yardımcı olabilir. [[K8 C2 s. 1196]]</td></tr>
<tr><th scope="row">&gt;250 mL/kg/24 sa</th><td>Abdominal kompartman sendromu riski belirgin artar. [[K8 C2 s. 1196]] Mesane basıncıyla karın içini, ayrıca göz ve ekstremite kompartmanlarını düzenli izleyin. [[K8 C2 s. 1196]]</td></tr>
</tbody></table>
<p>Santral venöz oksijen satürasyonu, baz açığı, laktat ve gastrik tonometri ek bilgi sağlayabilir. [[K8 C2 s. 1196]] Bunların tümü yanıkta rutin hedef olarak doğrulanmamıştır. [[K8 C2 s. 1196]] Birçok ölçümü aynı anda düzeltmeye çalışmak aşırı sıvıya götürebilir. [[K8 C2 s. 1196]]</p>
<p>Miller’ın bu bölümünde karın içi basınç 12–25 mmHg iken yakın izlem, genellikle 25 mmHg üzerinde müdahale bildirilir. [[K8 C2 s. 1196–1197]] Sürekli &gt;25 mmHg basınç ve yeni organ yetmezliği birlikte abdominal kompartman sendromu olarak tanımlanır. [[K8 C2 s. 1196–1197]] Semptomatik basınç artışı veya sendromda parasentez, laparoskopi ya da laparotomiyle dekompresyon gerekir. [[K8 C2 s. 1196–1197]]</p>
<aside class="note plain"><b>Atlas notu.</b> Bu bölüm abdominal kompartman sendromu için sürekli &gt;25 mmHg verir. Güncel uzlaşı tanımı, yeni organ yetmezliğiyle birlikte sürekli &gt;20 mmHg’dir ve <a href="#/dersler/resus/01c">Ders 01c</a>’deki eşikle uyumludur.</aside>
<p><a href="#/dersler/resus/01c">Aşırı resüsitasyon (fluid creep)</a> riskini azaltmak için alan tahminini, fizyoloji üstü hedefleri, opioid yükünü ve yeterli perfüzyonda hızı azaltıp azaltmadığınızı gözden geçirin. [[K8 C2 s. 1197]]</p>
<p>Aşırı hacim yerel ödemle hasarı genişletebilir, hastane enfeksiyonu, çoklu organ yetmezliği ve ölüm riskini artırabilir. [[K8 C2 s. 1197]] Bilgisayarlı karar desteği yeterli idrarda kristalloidi erken azaltabilir. [[K8 C2 s. 1197]] Hipertonik salin hacmi sınırlayabilse de hipernatremi ve akut böbrek yetmezliği ilişkisi yakın izlem gerektirir. [[K8 C2 s. 1197]] Plazmaferez denenmiş ancak yerleşmemiştir. [[K8 C2 s. 1197]]</p>
<p>Randomize hayvan ve insan çalışmalarında radikal temizleyici yüksek doz C vitamini kaybı azaltmış, imbibisyon üzerinde de etki göstermiştir. [[K8 C2 s. 1189]]</p>
<p>Hacim ve süre azalabilse de ozmotik diürez, böbrek yetmezliği ve yalancı hiperglisemi kaygıları kullanımı sınırlar. [[K8 C2 s. 1197]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-elektrik">
<h2>Küçük bir temas izi hangi derin hasarı gizleyebilir?</h2>
<p class="intro">Elektrik yaralanmasında cilt alanı derin kas ve iç organ hasarını eksik gösterebilir, bu nedenle standart sıvı hesabı yetersiz kalabilir. [[K8 C2 s. 1197]]</p>
<div class="viz"><div class="viz-head"><h3>Kas hasarından tübül tıkanmasına · şematik</h3></div><div data-viz="rs06a_elektrik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Kas, dolaşım ve tübül farklı ölçeklerde gösterilmiştir. Pigment yoğunluğu ve akım hızı şematiktir. [[K8 C2 s. 1197]]</p></div>
<p>Yanık merkezi başvurularının %4’ü elektrikle ilişkilidir. [[K8 C2 s. 1197]] Voltaj, akımın büyüklüğü, alternatif veya doğru oluşu, izlediği yol, temas süresi, doku direnci ve bireysel duyarlılık şiddeti belirler. [[K8 C2 s. 1197]]</p>
<table class="tbl">
<thead><tr><th>Maruziyet</th><th>Görünür yara ve gizli risk</th></tr></thead><tbody>
<tr><th scope="row">&lt;1000 V</th><td>Düşük voltaj temas yerinde doku hasarı yapabilir. [[K8 C2 s. 1197]] Elektriğin ısıya dönüşmesiyle eritemden tam kat yanığa kadar değişen yaralar oluşabilir. [[K8 C2 s. 1197]]</td></tr>
<tr><th scope="row">&gt;1000 V</th><td>Yüksek voltajda hasar özellikle uzun kemik çevresindeki kaslara yayılabilir. [[K8 C2 s. 1197]] Başlangıçta miyonekrozun sınırını belirlemek güçtür. [[K8 C2 s. 1197]]</td></tr>
<tr><th scope="row">Yıldırım</th><td>Kaynakla temas çok kısa olduğundan deri yanığı genellikle yüzeyseldir. [[K8 C2 s. 1197]]</td></tr>
</tbody></table>
<p>Yüksek voltajda bilinç kaybı, aritmi, miyoglobinüri ve kompartman sendromu birlikte görülebilir. [[K8 C2 s. 1186]]</p>
<h3>İlk gün hangi sorunlar bekleyemez?</h3>
<ul>
<li><b>Travma.</b> Tetanik kasılma omurga dahil kemikleri kırabilir. [[K8 C2 s. 1197]] Omurgayı, gövdeyi ve karnı künt yaralanma açısından değerlendirin. [[K8 C2 s. 1197]]</li>
<li><b>Uzuv.</b> Rabdomiyoliz ve kompartman sendromunu araştırın, fasyotomi gereğini değerlendirin. [[K8 C2 s. 1197]] İlk 24 sa içinde acil ameliyat yaşamı ve uzvu kurtarabilir. [[K8 C2 s. 1197]]</li>
<li><b>Kalp.</b> Doğrudan miyokart nekrozu veya ritim bozukluğu gelişebilir. [[K8 C2 s. 1197]] En sık sinüs taşikardisi görülür, özgül olmayan ST ve T değişiklikleri eşlik edebilir. [[K8 C2 s. 1197]] Kalp bloğu da sıktır. [[K8 C2 s. 1197]] En ağır sonuçlar ventriküler fibrilasyon ve arresttir. [[K8 C2 s. 1197]]</li>
<li><b>EKG ile enzimleri ayırın.</b> İlk EKG normalse yaşamı tehdit eden aritmi olasılığı düşüktür. [[K8 C2 s. 1197]] Normal enzimler iletim hasarını dışlamaz. [[K8 C2 s. 1197]] Miyokart hasarı çoğunlukla hemodinamik etkisi az bir kontüzyonu andırır. [[K8 C2 s. 1197]]</li>
<li><b>Böbrek.</b> Miyoglobin tübülde çöküp akut hasar oluşturabilir. [[K8 C2 s. 1197]] Pigment kaybolana kadar idrar hedefi 1–2 mL/kg/sa, sonrasında 1 mL/kg/sa olabilir. [[K8 C2 s. 1197]] Miller miyoglobin atılımını desteklemek için sodyum bikarbonat, mannitol ve furosemidden söz eder. [[K8 C2 s. 1197]]</li>
</ul>
<p>Nekroz ilerleyebildiğinden ilk eksizyondan sonra rekonstrüksiyon öncesi aşamalı debridman gerekebilir. [[K8 C2 s. 1197]] Kapatma için greft, yakın veya uzak flep, ağır olguda amputasyon gerekebilir. [[K8 C2 s. 1197]] Kronik ağrı ve dirençli psikolojik belirtiler uzun rehabilitasyon gerektirebilir. [[K8 C2 s. 1197]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-kimya">
<h2>Kimyasal uzaklaştırıldıktan sonra yara neden izlenir?</h2>
<p class="intro">Derin tabakalarda kalan kimyasal, başlangıçta yüzeysel görünen yarada protein hidrolizini sürdürebilir. [[K8 C2 s. 1198]]</p>
<div class="viz"><div class="viz-head"><h3>Yüzeyden derine kimyasal geçiş · şematik</h3></div><div data-viz="rs06a_kimya"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Deri kesiti ve büyütme şematiktir. Yüzeydeki etkenin uzaklaşması derinde kalıntı olasılığını dışlamaz. [[K8 C2 s. 1198]]</p></div>
<p>Kimyasallar başvuruların yaklaşık %3’ünü oluşturur ancak ciddi morbiditeye yol açabilir. [[K8 C2 s. 1197–1198]] Orta ve yüksek gelirli ülkelerde iş kazaları öne çıkar, bazen yüze saldırı söz konusudur. [[K8 C2 s. 1197–1198]]</p>
<p>Isı proteinleri hızla ve geri dönüşsüz çapraz bağlarla pıhtılaştırır. [[K8 C2 s. 1198]] Kimyasal hasarda en önemli belirleyici temas süresidir. [[K8 C2 s. 1198]] Yoğunluk, penetrasyon ve etki mekanizması da önemlidir. [[K8 C2 s. 1198]] Sistemik toksisite gelişebilir. [[K8 C2 s. 1198]]</p>
<ul>
<li><b>Ekibi koruyun.</b> İlk temizliği hastane dışında planlayın ve afet protokolüne alın. [[K8 C2 s. 1198]] Bulaşı önleyerek giysileri çıkarın ve bol suyla yıkayın. [[K8 C2 s. 1198]] Çoğu kimyasalı nötrleştirmek ısı açığa çıkarıp hasarı artırabileceğinden kontrendikedir. [[K8 C2 s. 1198]]</li>
<li><b>Hidroflorik asit (HF).</b> Miller genel seyreltme yaklaşımına istisna olarak eskar altına %10 kalsiyum glukonat enjeksiyonunu aktarır. [[K8 C2 s. 1198]]</li>
<li><b>Beyaz fosfor.</b> Miller ikinci istisna olarak suda %1 veya %2 bakır sülfatla lavajı aktarır. [[K8 C2 s. 1198]] Metin ayrıca difoterini araştırılan bir şelatör olarak tanıtır. [[K8 C2 s. 1198]]</li>
<li><b>İzlem.</b> Sıvıyı ve organ perfüzyonunu idrarla izleyin. [[K8 C2 s. 1198]] Sistemik toksisitede pH değişebilir. [[K8 C2 s. 1198]] Metabolik bozukluk kontrol edilene kadar kan gazı ve elektrolitleri tekrarlayın. [[K8 C2 s. 1198]]</li>
<li><b>Yara ve akciğer.</b> Yıkama ve debridmanı topikal antimikrobiyal ve pansuman izleyebilir. [[K8 C2 s. 1198]] Derinliği kestirmek güçtür, erken eksizyon ve greft gerekebilir. [[K8 C2 s. 1198]] Aerosol maruziyetinde inhalasyon hasarını duman yaralanması gibi yönetin. [[K8 C2 s. 1198]]</li>
</ul>
<aside class="note plain"><b>Atlas notu.</b> Kitap beyaz fosforda bakır sülfat lavajını aktarır. Emilen bakır hemoliz ve böbrek hasarı yapabildiğinden güncel uygulamada önerilmez, bol suyla yıkanır, yara ıslak tutulur ve parçacıklar çıkarılır.</aside>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-donma">
<h2>Yeniden ısıtmadan sonra akım geri geldi mi?</h2>
<p class="intro">Donmuş uzvu ısıtmadan önce kararsız ek hastalıkları, travmayı ve hipotermiyi değerlendirin. [[K8 C2 s. 1198]]</p>
<div class="viz"><div class="viz-head"><h3>Mikrodolaşım ve vazospazm · şematik</h3></div><div data-viz="rs06a_donma"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik kesitler aynı arteriyolü enine ve boyuna gösterir. Hücrelerin hareketi akımın yönünü belirtir. [[K8 C2 s. 1198]]</p></div>
<p>Dokunun donma noktasının (tipik olarak −0,55 °C) altında uzun süre kalması yaralanmaya neden olur. [[K8 C2 s. 1198]] Distal uzuvlar ve yüzün açık kısımları sık etkilenir. [[K8 C2 s. 1198]] Sıcaklık, süre, ıslaklık, suya batma, damar hastalığı, nöropati, sigara, ruhsal sorunlar ve madde kullanımı şiddeti etkiler. [[K8 C2 s. 1198]]</p>
<ul>
<li><b>Önce merkez.</b> Orta veya ağır hipotermiyi düzeltin ve çekirdek sıcaklığı 35 °C üzerine çıkarın. [[K8 C2 s. 1198]] Uzvu ısıtmak çok ağrılı olabildiğinden analjezi sağlayın. [[K8 C2 s. 1198]]</li>
<li><b>Sonra uzuv.</b> İdeal olarak 37–39 °C girdaplı banyoda doku kırmızı veya mor renk alıp esnekleşene kadar ısıtın. [[K8 C2 s. 1198]] Bu aralık işlemi biraz yavaşlatabilir ama ağrıyı azaltır. [[K8 C2 s. 1198]] Uzamış normotermiye rağmen duyu kaybı kötü prognoz işaretidir. [[K8 C2 s. 1198]]</li>
<li><b>Akım dönmezse</b> erken anjiyografi, tromboliz ve antikoagülasyon gerekebilir. [[K8 C2 s. 1198]] Trombolizle birlikte intravenöz nitrogliserin veya papaverin vazospazmı giderebilir. [[K8 C2 s. 1198]] MR anjiyografi tıkalı damarları, çevreyi ve iskeminin sınırını gösterebilir. [[K8 C2 s. 1198]]</li>
</ul>
<p>Yüzeysel görünen bül mikrovasküler hasarla günler veya haftalar içinde tam kat kayba ilerleyebilir. [[K8 C2 s. 1198]] Parmaklar mumyalaşabilir. [[K8 C2 s. 1198]] Seyir tam iyileşmeden büyük uzuv amputasyonuna uzanır. [[K8 C2 s. 1198]]</p>
<p>Genellikle eksizyondan önce sınırın belirginleşmesi beklenir. [[K8 C2 s. 1198]] Greft ve yakın veya uzak flep gerekebilir. [[K8 C2 s. 1198]] Miller donmada rutin profilaktik antibiyotiği gerekli görmez. [[K8 C2 s. 1198]]</p>
</section>

<section class="wrap blk ders-sec rs06a-ders" id="rs06a-ten">
<h2>Epidermal ayrışmanın sınırları nasıl okunur?</h2>
<p class="intro">Stevens–Johnson sendromu (SJS) ile toksik epidermal nekroliz (TEN) aynı spektrumda epidermal ayrışma ve mukoza erozyonlarının yaygınlığıyla ayrılır. [[K8 C2 s. 1198]]</p>
<div class="viz"><div class="viz-head"><h3>Ayrışan yüzey · şematik sınıflama</h3></div><div data-viz="rs06a_ten"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik cetvelde iki eşik de örtüşme grubuna dahildir. Sınıflama ayrışan yüzeyin payına dayanır. [[K8 C2 s. 1198]]</p></div>
<p>İlaçlar veya viral sendromlar immün yanıtı tetikleyebilir. [[K8 C2 s. 1198]] Özellikle antikonvülzanlar, antibiyotikler ve allopurinol sorgulanmalıdır. [[K8 C2 s. 1198]]</p>
<table class="tbl">
<thead><tr><th>Ayrışan TVYA</th><th>Sınıf ve Miller’ın bildirdiği ölüm oranı</th></tr></thead><tbody>
<tr><th scope="row">&lt;%10</th><td>SJS · &lt;%5 [[K8 C2 s. 1198]]</td></tr>
<tr><th scope="row">%10–30</th><td>SJS/TEN örtüşmesi [[K8 C2 s. 1198]]</td></tr>
<tr><th scope="row">&gt;%30</th><td>TEN · yaklaşık %15 [[K8 C2 s. 1198]]</td></tr>
</tbody></table>
<p>Yaş ve alan prognozu etkiler. [[K8 C2 s. 1198]] Başlıca ölüm nedenleri enfeksiyon ve çoklu organ yetmezliğidir. [[K8 C2 s. 1198]]</p>
<p>Deri kaybındaki deneyimleri nedeniyle yanık merkezleri bu hastaların bakımını da üstlenebilir. [[K8 C2 s. 1198–1199]]</p>
<ul>
<li>Olası sorumlu ilaçları kesin. [[K8 C2 s. 1199]] Gerektiğinde hava yolunu koruyun, sıvı ve beslenme desteği sağlayın. [[K8 C2 s. 1199]] Göz bakımını ve sepsis izlemini sürdürün. [[K8 C2 s. 1199]]</li>
<li>Kuruma ve süperenfeksiyonu önlemek için topikal antimikrobiyal kullanılır. [[K8 C2 s. 1199]] Seçilmiş hastalarda yara membranı düşünülebilir. [[K8 C2 s. 1199]]</li>
<li>TEN’de kortikosteroid, siklosporin, siklofosfamid, plazmaferez, pentoksifilin, N-asetilsistein, ulinastatin ve infliksimab denenmiştir. [[K8 C2 s. 1199]] Lökopenide granülosit koloni uyarıcı faktör de denenmiştir. [[K8 C2 s. 1199]] Bu yardımcı tedavilerin etkinliği belirsizdir. [[K8 C2 s. 1199]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="rs06a-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi bağımsız değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="rs06a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs06a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs06a-3"></div></div></section>
<section class="wrap blk ders-sec" id="rs06a-p2"><h2>Part II · SOE 4 · Resüsitasyon ve acil tıp</h2>
<div class="card soe-soru"><span class="tag basic">Açılış sorusu</span><p>Kapalı alandaki yangından çıkarılan, yüz yanığı ve ses kısıklığı olan hastanın nakli uzun sürecek. [[K8 C2 s. 1191–1193]] Hangi bulgular nakilden önce hava yolunu güvenceye almanızı gerektirir? Sıvı verirken neyi yeniden değerlendirirsiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>İleri travma yaklaşımıyla hava yolunu önceleyin, eşlik eden yaralanmaları ve bilinç değişikliğini araştırın. [[K8 C2 s. 1193]]</li>
<li>Oksijen verin, ödemi seri değerlendirin ve larenks bulgularını kaydedin. [[K8 C2 s. 1191–1192]] Beklenen tıkanma veya bozulan gaz değişiminde erken entübasyonu gerekçelendirin. [[K8 C2 s. 1191]]</li>
<li>HbCO’yu nakildeki oksijenle birlikte yorumlayın. [[K8 C2 s. 1190]] FOB ile lümeni, PaO₂/FiO₂ ile gaz değişimini değerlendirin. [[K8 C2 s. 1191]]</li>
<li>Alan ve derinlik tahminini yenileyin, saatlik idrarı izleyin. [[K8 C2 s. 1194–1195]] </li>
<li>Beklenmeyen hacim ihtiyacında kalp işlevi ve kompartman basınçlarını kontrol edin. [[K8 C2 s. 1196]]</li></ol>
<div class="note plain"><b>Çizin/Anlatın.</b> İlk yıl ve erişkin için baş ile tek uyluğun paylarını aynı ölçekte çizin. [[K8 C2 s. 1195]] Negatif interstisyel basıncın ilk saatlerdeki seyrini anlatın. [[K8 C2 s. 1188]]</div>
<p><b>Ek sorular.</b> Yüz yanığında NİV neden sakıncalıdır? [[K8 C2 s. 1192]] Miyoglobinüri idrar hedefini nasıl değiştirir? [[K8 C2 s. 1197]] HF diğer kimyasallardan nasıl ayrılır? [[K8 C2 s. 1198]]</p></section>
<section class="wrap blk ders-sec" id="rs06a-ozet"><h2>Özet</h2><ul class="ozet">
<li>Erken kayıpta doku çekişi ve geçirgenlik birlikte etkilidir. [[K8 C2 s. 1188]]</li>
<li>Normal bronş görünümüne rağmen alveol hasarı ve sonradan gelişen hava yolu ödemi olabilir. [[K8 C2 s. 1191]]</li>
<li>Yaşla başın payı azalırken uyluk ve bacağın payı artar. [[K8 C2 s. 1195]]</li>
<li>Elektrikte derin kas hasarını, kimyasalda süren teması, donmada reperfüzyonu ve SJS/TEN’de ilaç öyküsünü sorgulayın. [[K8 C2 s. 1197–1199]]</li></ul>
<p>Ödem ve geç kontraktürler, sedatif toleransı, değişen kas gevşetici yanıtı, eksizyon kanaması, ısı kaybı, yoğun bakıma devir ve ağrı için <a href="#/dersler/resus/06b">yanık cerrahisi</a> dersine geçin. [[K8 C2 s. 1186–1187]]</p>
<div data-viz="tamam" data-modul="resus" data-bolum="06a"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/resus/05c">← Pediatrik resüsitasyon (TYD/İYD), yabancı cisim, suda boğulma ve ERC ALS/PLS kılavuz farkları</a><a href="#/dersler/resus/06b">Sonraki: Yanık cerrahisinde zor hava yolu, PK/PD değişimleri, NMB direnci (süksinilkolin/roküronyum) ve yanık ağrısı/kaşıntısı →</a></nav></section>`,
};
