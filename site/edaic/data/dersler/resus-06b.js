VERI.sorular = VERI.sorular || {};
VERI.sorular['rs06b-1'] = {
  no: 1, kok: 'Yanıkta solunum ve hava yolu', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K8 C2 s. 1199–1204]]',
  onermeler: [
    { t: 'Haşlanmış çocukta inhalasyon hasarı dışlanırsa resüsitasyona eşlik eden solunum yetmezliği de dışlanır.', d: false, n: 'İnhalasyon hasarı olmadan da resüsitasyon sırasında veya sonrasında solunum yetmezliği gelişebilir. [[K8 C2 s. 1199]]' },
    { t: 'Sabit boyun fleksiyonu laringeal maskenin yerleştirilmesini güçleştirebilir.', d: true, n: 'Cihaz göğüs duvarına dayanabilir. [[K8 C2 s. 1202]]' },
    { t: 'Glottik açıklık kaf indirilince oluşan kaçakla doğrudan ölçülür.', d: false, n: 'Kaçak dolaylı bir bulgudur. [[K8 C2 s. 1204]]' },
    { t: 'Geniş yanıklı erişkinde dakika ventilasyonu 20 L/dk’yı aşabilir.', d: true, n: 'Hipermetabolik evrede karbondioksit üretimi artabilir. [[K8 C2 s. 1204]]' },
    { t: 'Karın esnekliğinin azalması LMA ile mideye gaz geçişini önler.', d: false, n: 'Hacim mideye yönelerek regürjitasyonu kolaylaştırabilir. [[K8 C2 s. 1203]]' }
  ]
};
VERI.sorular['rs06b-2'] = {
  no: 2, kok: 'İlaç yanıtı ve nöromüsküler blok', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K8 C2 s. 1204–1208]]',
  onermeler: [
    { t: 'Artan AAG bazı katyonik ilaçların serbest payını azaltır.', d: true, n: 'Akut fazda AAG artınca bu ilaçların bağlanması artar. [[K8 C2 s. 1204]]' },
    { t: 'Hiperdinamik evrede propofol klirensi düşer.', d: false, n: 'Geniş yanıkta bu evrede hem klirens hem dağılım hacmi artar. [[K8 C2 s. 1205]]' },
    { t: 'Ekstrajunksiyonel reseptör artışı süksinilkolinle potasyum çıkışını artırabilir.', d: true, n: 'Depolarizasyonla oluşan hiperkalemi kalp durmasına ilerleyebilir. [[K8 C2 s. 1207]]' },
    { t: 'Atrakuryuma direnç yalnız hepatik klirens artışıyla açıklanır.', d: false, n: 'Organdan bağımsız eliminasyona rağmen etkinin azalması PD bileşenini destekler. [[K8 C2 s. 1207]]' },
    { t: 'Şekil 87.5’te yanıklı grupta 0,9 mg/kg roküronyumla başlangıç 120 sn’yi aşar.', d: true, n: 'Aynı dozun başlangıcı kontrolde 60 sn veya daha kısadır. [[K8 C2 s. 1208]]' }
  ]
};
VERI.sorular['rs06b-3'] = {
  no: 3, kok: 'Eksizyon ve iyileşme', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K8 C2 s. 1207–1211]]',
  onermeler: [
    { t: 'Fasyal eksizyon tanjansiyel eksizyondan daha fazla kanamaya yol açar.', d: false, n: 'Fasyal yaklaşımda kan kaybı daha azdır. [[K8 C2 s. 1209]]' },
    { t: 'Kısmi kalınlıkta deri alınan saha greft yatağından daha ağrılı olabilir.', d: true, n: 'Blok planına ayrı bir donör alanı dahil etmek gerekebilir. [[K8 C2 s. 1207]]' },
    { t: 'Titreme yeni greftin yerini değiştirebilir.', d: true, n: 'Titreme grefti oynatabilir ve oksijen tüketimini artırabilir. [[K8 C2 s. 1209]]' },
    { t: 'Deri altına verilen sıvılar geç akciğer ödemine katkıda bulunabilir.', d: true, n: 'Tümesan sıvının emilimi saatler sürebilir. [[K8 C2 s. 1208]]' },
    { t: 'Yara tamamen iyileştikten sonra kaşıntı sürebilir.', d: true, n: 'Kaşıntı genellikle azalır ancak kalıcı da olabilir. [[K8 C2 s. 1211]]' }
  ]
};

SAYFALAR['dersler/resus/06b'] = {
  grup: 'dersler',
  eyebrow: 'Resüsitasyon · Bölüm 6 · Ders 06b · Miller ek',
  baslik: 'Yanık cerrahisinde zor hava yolu, PK/PD değişimleri, NMB direnci (süksinilkolin/roküronyum) ve yanık ağrısı/kaşıntısı',
  lede: 'Yanıktan sonra geçen süre hem hava yolundaki engeli hem de kas gevşeticiye yanıtı değiştirir. [[K8 C2 s. 1202]] [[K8 C2 s. 1207]]',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">
<button type="button" data-scroll="rs06b-cocuk"><span>01</span>Özel gruplar</button>
<button type="button" data-scroll="rs06b-enf"><span>02</span>Enfeksiyon</button>
<button type="button" data-scroll="rs06b-enerji"><span>03</span>Metabolizma</button>
<button type="button" data-scroll="rs06b-hava"><span>04</span>Zor hava yolu</button>
<button type="button" data-scroll="rs06b-karar"><span>05</span>İndüksiyon</button>
<button type="button" data-scroll="rs06b-kaf"><span>06</span>Ventilasyon ve izlem</button>
<button type="button" data-scroll="rs06b-pk"><span>07</span>PK ve PD</button>
<button type="button" data-scroll="rs06b-bag"><span>08</span>Proteinler</button>
<button type="button" data-scroll="rs06b-opioid"><span>09</span>Analjezi</button>
<button type="button" data-scroll="rs06b-ketamin"><span>10</span>Ketamin ve bloklar</button>
<button type="button" data-scroll="rs06b-nmb"><span>11</span>NMB direnci</button>
<button type="button" data-scroll="rs06b-roku"><span>12</span>Roküronyum</button>
<button type="button" data-scroll="rs06b-kan"><span>13</span>Kan kaybı</button>
<button type="button" data-scroll="rs06b-cerrahi"><span>14</span>Eksizyon ve ısı</button>
<button type="button" data-scroll="rs06b-agri"><span>15</span>Derlenme ve kaşıntı</button>
<button type="button" data-scroll="rs06b-p1"><span>16</span>Part I</button>
<button type="button" data-scroll="rs06b-p2"><span>17</span>Part II</button>
<button type="button" data-scroll="rs06b-ozet"><span>18</span>Özet</button>
</nav>
<section class="wrap blk ders-sec rs06b-ders" id="rs06b-cocuk">
<h2>Çocukta dar hava yolu, yaşlıda sınırlı rezerv</h2>
<p class="intro">Haşlanan çocukta inhalasyon hasarı olmasa bile sıvı tedavisi sırasında veya sonrasında solunum yetmezliği gelişebilir. [[K8 C2 s. 1199]]</p>
<div class="viz"><div class="viz-head"><h3>Yüz ve boyun ödemi olan çocukta erken trakeostomi</h3></div><div data-viz="rs06b_cocuk"></div><p class="viz-cap" aria-live="polite"></p></div>
<p class="note plain"><strong>Vaka · Şekil 87.4</strong> Yüzü ve boynu yanmış çocuğun hava yolundaki aşırı şişlik nedeniyle ekip erken trakeostomi uygulamış. [[K8 C2 s. 1203]]</p>
<p>Bu olguyu <a href="#/dersler/resus/01c">temel yanık bakımı</a> ve <a href="#/dersler/yogun/04a">duman inhalasyonu</a> başlıklarıyla birlikte düşünün. [[K8 C2 s. 1199]] Yanık sonrası solunum sıkıntısını değerlendirirken çocuğun yaşı ve sıvı tedavisi sırasındaki değişim de önem taşır. [[K8 C2 s. 1199]]</p>
<p>Çocuğun küçük hava yolunda ödem lümeni hızla daraltır ve direnci artırır. [[K8 C2 s. 1199]] Bebeklerin ve küçük çocukların akciğer rezervi daha büyük çocuklara ve erişkinlere göre azdır. [[K8 C2 s. 1199]] Stridor ve çekilmeler solunumun bozulduğunu ve entübasyon gereksinimini düşündürür. [[K8 C2 s. 1199]]</p>
<p>Duman, çocuklarda sık görülen astımı ağırlaştırabilir. [[K8 C2 s. 1199]] İnhalasyon hasarına sık eşlik eden bronkospazma erken ve etkin müdahale gerekir. [[K8 C2 s. 1199]]</p>
<table class="tbl"><thead><tr><th>Değerlendirme</th><th>Çocukta gözden kaçabilenler</th></tr></thead><tbody>
<tr><th scope="row">Deri ve ısı</th><td>İnce deri düşük sıcaklıkta bile derin yanabilir. [[K8 C2 s. 1199]] Kısmi kalınlıkta görünen yara baştan tam kalınlıkta olabilir veya sonradan derinleşebilir. [[K8 C2 s. 1199]] Yüzey alanının kütleye oranı yüksek olduğundan buharlaşma, ağırlık başına sıvı gereksinimi ve hipotermi riski artar. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Isı kaybı</th><td>Sıcaklığı yakından izleyin, muayene odasını ısıtın, ılık intravenöz (İV) sıvı, sıcak battaniye ve gerekirse ısıtılmış su yatağı kullanın. [[K8 C2 s. 1199]] Soğuk sıvılardan ve ıslak soğuk pansumanlardan kaçının. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Dolaşım</th><td>Bebeğin kasılma rezervi kısıtlıdır ve kalp debisini büyük ölçüde kalp hızı belirler. [[K8 C2 s. 1199]] Küçük bebekte böbreğin idrarı yoğunlaştırma kapasitesi de düşüktür. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Sıvı yükü</th><td>Özellikle küçük çocukta aşırı yüklenmeyi önlemek için yıkama, ilaç ve taşıyıcı sıvıları da hesaba katın. [[K8 C2 s. 1199]] Donör sahayı ve yanık yatağını kabartmak için deri altına verilen tümesan sıvıyı toplama ekleyin. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Kateter</th><td>Hareket ve ödem kısa periferik kateteri damar dışına çıkarabilir. [[K8 C2 s. 1199]] Santral kateter uzuv dolaşımını kısıtlayabilir. [[K8 C2 s. 1199]] İntraosseöz iğnenin yanlış konumu, kayması veya çevresinden kaçak kompartman sendromuna ve uzuv kaybına yol açabilir. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Bilinç</th><td>Resüsitasyonla ilişkili beyin ödemi nöbete veya herniasyona ilerleyebilir. [[K8 C2 s. 1199]] Deneysel veriler büyük yanıkta kan-beyin bariyerinin çocukta daha kolay bozulabileceğini düşündürür. [[K8 C2 s. 1199]] Ağlaması beklenen çocuğun tepkisiz ya da çok az tepkili olması acil müdahale gerektiren şoku düşündürür. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Pansuman</th><td>Yakınmasını anlatamayan çocukta yaşa uygun ağrı ve kaygı ölçeklerini kullanın. [[K8 C2 s. 1199]] Küçük çocukta opioid toleransı daha hızlı gelişebilir. [[K8 C2 s. 1199]] Yara bakımına direnen çocukta ketamin ve benzodiazepinler seçenekler arasındadır. [[K8 C2 s. 1199]] İlaç etkisi işlemi aşabildiğinden ağrılı uyaran bitince aşırı sedasyonu özellikle izleyin. [[K8 C2 s. 1199]]</td></tr>
</tbody></table>
<p><strong>İstismar veya ihmal</strong> çocuk yanıklarının %20’sine varan bir bölümünü açıklayabilir. [[K8 C2 s. 1199]] Öyküyle uyuşmayan yanık, farklı zamanlara ait yaralanmalar veya gecikmiş başvuru şüphe uyandırır. [[K8 C2 s. 1199]]</p>
<p>Keskin sınırlı, eşit derinlikte lezyonları, kalça ve alt uzuvlarda izole simetrik dağılımı, kıvrımların korunmasını ve sıçrama izlerinin yokluğunu araştırın. [[K8 C2 s. 1199]] Başka yaralar, korku, içe kapanma veya edilgenlik de uyarıcıdır. [[K8 C2 s. 1199]] Şüphede çocuk istismarı ekibiyle iletişime geçin. [[K8 C2 s. 1199]]</p>
<h3>Yaşlı hastada hedefler ve taburculuk</h3>
<p>Yanığın toplam vücut yüzey alanındaki (TVYA) payı dışında sonucu en güçlü belirleyen etken yaştır. [[K8 C2 s. 1199]] Görme, el becerisi, koordinasyon ve hareket kaybı hem yanma riskini artırır hem kaçışı zorlaştırır. [[K8 C2 s. 1199]] Telafi kapasitesi düşer, komplikasyonlar ağırlaşır ve ölüm riski artar. [[K8 C2 s. 1199]]</p>
<p>Geniş deri yanığında, özellikle inhalasyon hasarı da varsa mortalite %90’ı aşabilir. [[K8 C2 s. 1199–1200]] Resüsitasyon kararında hastanın önceden bildirdiği istekleri araştırın, yetkili vekiline ve ailesine erkenden danışın. [[K8 C2 s. 1199–1200]]</p>
<p>Yaşlıda ağrının daha az olduğunu destekleyen kanıt yoktur ve ağrı sıklıkla yetersiz tedavi edilir. [[K8 C2 s. 1200]] Evde yara bakımını, ulaşımı ve desteği kimin sağlayabileceğini önceden değerlendirin. [[K8 C2 s. 1200]]</p>
<table class="tbl"><thead><tr><th>Alan</th><th>Yaşlı hastada yaklaşım</th></tr></thead><tbody>
<tr><th scope="row">Kalp ve akciğer</th><td>Çoklu hastalık ve ilaçlar stres yanıtını köreltebilir. [[K8 C2 s. 1199]] Kalp ve akciğer hastalığında sıvı tedavisiyle pulmoner ödem, konjestif kalp yetmezliği ve pnömoni gelişebileceğinden dolaşım ve solunumu yakından izleyin. [[K8 C2 s. 1199]]</td></tr>
<tr><th scope="row">Organ rezervi</th><td>Düşük akciğer rezervi ventilasyon desteğini daha erken gerektirebilir. [[K8 C2 s. 1200]] Böbrek hastalığı nefrotoksik ilaçlara, değişken ve bozulmuş bağışıklık enfeksiyona duyarlılığı artırır. [[K8 C2 s. 1200]]</td></tr>
<tr><th scope="row">Donör saha</th><td>İncelen deri derin yanığa yatkındır. [[K8 C2 s. 1200]] Epidermis ve dermisin yavaş yenilenmesi özellikle tekrar greft almayı engelleyebilir. [[K8 C2 s. 1200]]</td></tr>
<tr><th scope="row">Beslenme</th><td>Düşük istirahat metabolizması yanıktan sonra yeterince artmayabilir. [[K8 C2 s. 1200]] Küçük yanıkta bile beslenme desteği ve ameliyat öncesi beslenmenin düzeltilmesi yararlı olabilir. [[K8 C2 s. 1200]] Bilinç bozukluğunda enteral beslenirken aspirasyona dikkat edin. [[K8 C2 s. 1200]]</td></tr>
</tbody></table>
<h3>Obezitede hangi ağırlık?</h3>
<p>Morbid obezitede alan ölçümü, sıvı hesabı, ventilatör ayarı, ilaç dozu, mobilizasyon ve beslenme hedefleri zorlaşır. [[K8 C2 s. 1200]] Resüsitasyon hedeflerine ulaşmak ve metabolik bozuklukları gidermek uzayabilir. [[K8 C2 s. 1200]] İnatçı metabolik asidoz ve ağır çoklu organ yetmezliği ölüm riskine katkıda bulunur. [[K8 C2 s. 1200]]</p>
<p>Gerçek ve ideal ağırlıktan hangisinin daha iyi olduğu belirsizdir. [[K8 C2 s. 1200]] Gerçek ağırlıkla hesaplanan hacim fazla gelebilir. [[K8 C2 s. 1200]] Kitap gerçek ağırlıkla TVYA’yı başlangıç için kullanıp hızı saatlik gereksinime göre azaltmayı tartışır. [[K8 C2 s. 1200]] Hafif obezitede bildirilen daha iyi sağkalımın nedeni bilinmiyor. [[K8 C2 s. 1200]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-enf">
<h2>Yara yüzeyine antibiyotik nasıl ulaşır?</h2>
<p class="intro">Ödem ve küçük damarları tıkayan pıhtılar, sistemik verilen ilacın yarada yeterli yoğunluğa ulaşmasını engelleyebilir. [[K8 C2 s. 1200]]</p>
<div class="viz"><div class="viz-head"><h3>Mikropıhtılar ve ilacın yaraya ulaşma yolu</h3></div><div data-viz="rs06b_enf"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Yeşil noktalar ilacı gösterir. Şemadaki parçacık sayısı doku yoğunluğunu ölçmez. [[K8 C2 s. 1200]]</p></div>
<p>Şekilde uygulama yolunu değiştirin ve etkin maddenin ilk ulaştığı bölgeyi izleyin. [[K8 C2 s. 1200]] Dolaşım yoluyla gelen ajan yarayı çevreleyen damarlardan geçmek zorundadır. [[K8 C2 s. 1200]] Yüzeye verilen ajanda ise asıl soru etkin maddenin eskara ne kadar nüfuz edebildiğidir. [[K8 C2 s. 1200]]</p>
<p>Enfeksiyon, yanık sonrası hastalık ve ölümün başlıca nedenlerindendir. [[K8 C2 s. 1200]] Deri bariyeri kaybolur, bağışıklık değişir, inhalasyonla hava yolu yüzeyi hasarlanır ve bağırsak geçirgenliği bozulur. [[K8 C2 s. 1200]] Endotrakeal tüp (ETT), damar ve idrar kateterleri doğal savunmayı aşar. [[K8 C2 s. 1200]]</p>
<p>Hastane enfeksiyonu hastanın florasından, çevreden veya çalışanlardan kaynaklanabilir. [[K8 C2 s. 1200]] Sıklıkla ilk haftada görülen kan dolaşımı enfeksiyonlarında pnömoni, santral kateter ve yarayı araştırın. [[K8 C2 s. 1200]]</p>
<table class="tbl"><thead><tr><th>Amaç</th><th>İzlenecek yol</th></tr></thead><tbody>
<tr><th scope="row">Kolonizasyonu azaltma</th><td>Erken eskar eksizyonu yerel perfüzyonu iyileştirir. [[K8 C2 s. 1200]] İnvaziv araç kullanımını sınırlayın, antimikrobiyal pansuman ve enfeksiyon kontrol kurallarını uygulayın. [[K8 C2 s. 1200]]</td></tr>
<tr><th scope="row">Sistemik tedavi</th><td>Dirençli etken seçilimini önlemek için rutin sistemik profilaksiden kaçının. [[K8 C2 s. 1200]] Ampirik seçimde birimdeki etken sıklığını ve duyarlılığı, doğrulanmış enfeksiyonda kültürü esas alın. [[K8 C2 s. 1200]] Organ işlevine göre doz ayarlayın ve düzeyleri düzenli izleyin, çünkü birçok hastada hedefe ulaşılamaz. [[K8 C2 s. 1200]]</td></tr>
<tr><th scope="row">Yüzey tedavisi</th><td>Topikal ajanlar yüksek yerel yoğunlukla kontaminasyonu ve yara enfeksiyonunu azaltmayı amaçlar. [[K8 C2 s. 1200]] Eskar geçişi, güvenlik, etki spektrumu, tolerans ve kullanım süresini birlikte tartın. [[K8 C2 s. 1200]]</td></tr>
<tr><th scope="row">Gümüş</th><td>Gümüş nitrat, gümüş sülfadiazin ve gümüşlü örtüler sık kullanılır. [[K8 C2 s. 1200]] Gümüş hızlı etkilidir ve gram pozitif, gram negatif bakterilerle mantarları kapsar. [[K8 C2 s. 1200]]</td></tr>
<tr><th scope="row">Mafenid</th><td>Eskara nüfuzu derin yanıkta avantaj sağlar. [[K8 C2 s. 1200]] Sülfonamid alerjisinde nadiren reaksiyon, karbonik anhidraz inhibisyonuyla metabolik asidoz bildirilmiştir. [[K8 C2 s. 1200]]</td></tr>
</tbody></table>
<h3>Enfeksiyon mu, yanığa sistemik yanıt mı?</h3>
<p>Erken tanı ve tedavi sağkalımı iyileştirebilir ancak hiperdinamik dolaşım, hipermetabolizma ve inflamasyon ayrımı güçleştirir. [[K8 C2 s. 1200]] Enfeksiyondan ve klinik stabiliteden bağımsız olarak hastaların %90’dan fazlası sistemik inflamatuar yanıt ölçütlerini karşılar. [[K8 C2 s. 1200]]</p>
<p>Kitabın aktardığı yanığa özgü <strong>sepsis</strong> tanımında <strong>doğrulanmış enfeksiyona aşağıdaki altı bulgudan en az üçü</strong> eşlik eder. [[K8 C2 s. 1200–1201]]</p>
<ul>
<li>Sıcaklık &gt;39 °C veya &lt;36,5 °C. [[K8 C2 s. 1200]]</li>
<li>Kalp hızı &gt;110 atım/dk veya yaş normunun iki standart sapmadan fazla üzerinde. [[K8 C2 s. 1200]]</li>
<li>İlerleyici takipne, spontan solunumda &gt;25/dk veya mekanik ventilasyonda karşılık gelen artış. [[K8 C2 s. 1200–1201]]</li>
<li>Diyabet olmadan hiperglisemi. [[K8 C2 s. 1201]]</li>
<li>İlk resüsitasyonun üzerinden 3 gün geçtikten sonra trombositopeni. [[K8 C2 s. 1201]]</li>
<li>Enteral beslenmeyi 24 saatten uzun süre sürdürememe. [[K8 C2 s. 1201]]</li>
</ul>
<p class="note plain"><strong>Atlas notu.</strong> Kitapta hiperglisemi için “≥230 mg/mL”, trombositopeni için “≤100.000 µ/L” basılmıştır. [[K8 C2 s. 1201]] Doğru birimler mg/dL ve /µL’dir, eşikler ≥230 mg/dL ve ≤100.000/µL olarak okunmalıdır.</p>
<p>Artan sıvı gereksinimi, hipotansiyon, bilişsel değişim ve böbrek işlevinde kötüleşme de uyarıcıdır. [[K8 C2 s. 1201]] Birlikte değerlendirilen bulgular erken tanının duyarlılığını ve özgüllüğünü artırabilir. [[K8 C2 s. 1201]]</p>
<p>Yanıkta tetanoz riski yüksektir. [[K8 C2 s. 1201]] Kitap, aşıları tamamlanmış hastada ek tedavi tarif etmezken eksik veya bilinmeyen aşı öyküsünde tetanoz toksoidiyle birlikte tetanoz immün globulini belirtir. [[K8 C2 s. 1201]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-enerji">
<h2>Yara kapanınca enerji gereksinimi normale döner mi?</h2>
<p class="intro">TVYA’nın %40’ından fazlası yandığında metabolik hız başvuruda normalin %180’ini, tam iyileşmede bile %150’sini aşabilir. [[K8 C2 s. 1201]]</p>
<div class="viz"><div class="viz-head"><h3>Geniş yanıkta istirahat metabolizması</h3></div><div data-viz="rs06b_enerji"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Oklar bildirilen değerlerin aşılabildiğini gösterir. Kalp ve kas hareketi şematiktir. [[K8 C2 s. 1201]]</p></div>
<p>Başvuru ile iyileşme arasında geçiş yaptığınızda göstergenin referansı hep aynı kalır. [[K8 C2 s. 1201]] Karşılaştırma normal metabolik hızla yapılır ve iyileşme görünümündeki değer başvurudaki hızın yüzdesi olarak okunmaz. [[K8 C2 s. 1201]]</p>
<p>Özellikle geniş yanıklı çocuklarda metabolik ve inflamatuar değişiklikler üç yıl sonra bile görülebilir. [[K8 C2 s. 1201]] Diğer travmalara göre daha ağır ve uzun süren yanıt yağsız kas kütlesini tüketir ve iyileşmeyi güçleştirir. [[K8 C2 s. 1201]]</p>
<p>Katekolamin, glukokortikoid, glukagon ve dopamin salgısındaki kalıcı artışın katabolizmayı başlattığı düşünülür. [[K8 C2 s. 1201]] Hasarla ilişkili moleküler örüntülerin rolü açık değildir. [[K8 C2 s. 1201]]</p>
<p>İstirahat enerji harcaması, miyokardın oksijen tüketimi, vücut sıcaklığı ve kalp hızı artar. [[K8 C2 s. 1201]] Glikoliz, proteoliz, lipoliz ve sonuç vermeyen substrat döngüleri hızlanır. [[K8 C2 s. 1201]]</p>
<p>Uzamış insülin direnci, yağlanmaya bağlı hepatomegali, hormonal bozukluklar, büyüme sorunları ve kırık riski tabloya eşlik edebilir. [[K8 C2 s. 1201]] Kalp işi artabilir, kalp işlevi ve kas gücü bozulabilir, enfeksiyon riski yükselebilir. [[K8 C2 s. 1201]]</p>
<table class="tbl"><thead><tr><th>Hipermetabolik evre</th><th>Katabolizmayı sınırlama</th></tr></thead><tbody>
<tr><th scope="row">Temel yaklaşım</th><td>Erken eksizyon ve greftleme, ısı kontrolü ve erken yoğun enteral destek denenmiştir. [[K8 C2 s. 1201]]</td></tr>
<tr><th scope="row">Propranolol</th><td>Seçici olmayan beta blokajı kalp hızı, istirahat enerji harcaması, oksijen tüketimi ve net kas protein dengesini olumlu etkileyebilir. [[K8 C2 s. 1201]]</td></tr>
<tr><th scope="row">İnsülin</th><td>Karaciğerde trigliserit sentezini artırmadan kası korur, donör alan iyileşmesini hızlandırır ve inflamasyonu azaltır. [[K8 C2 s. 1201]]</td></tr>
<tr><th scope="row">Oksandrolon</th><td>Kitabın aktardığı kılavuzlarda yer alan bu sentetik androjen kas protein sentezini, gücü ve kemik mineral içeriğini artırabilir. [[K8 C2 s. 1201]] Tedaviye rağmen kas kaybı yıllarca sürebilir. [[K8 C2 s. 1201]]</td></tr>
</tbody></table>
<p class="note plain"><strong>Atlas notu.</strong> Kitap oksandrolonu güncel kılavuz önerisi olarak aktarır. ABD’de ilacın ruhsatı 2023’te geri çekilmiştir, kullanmadan önce yerel ruhsat durumuna bakın.</p>
<h3>Beslenme planı ve ameliyat günü</h3>
<p>Gereksinim bazal enerjinin %200’üne kadar çıkabilir. [[K8 C2 s. 1201]] Formüller en yoğun dönemde eksik, geç dönemde aşırı beslemeye yol açabilir. [[K8 C2 s. 1201]] Bireysel gereksinimi belirlemek için istirahatte enerji harcamasını indirekt kalorimetriyle ölçün. [[K8 C2 s. 1201]]</p>
<p>Erken destek stres hormonu yanıtını, hipermetabolizmayı ve kas protein kaybını sınırlar, mukozayı korur, yara iyileşmesini hızlandırır ve stres ülseri riskini azaltır. [[K8 C2 s. 1201]] Gecikme mukozal atrofiye, mikrobiyal geçişe, sepsise ve çoklu organ yetmezliğine zemin hazırlayabilir. [[K8 C2 s. 1201]]</p>
<ul>
<li><a href="#/dersler/yogun/03">Beslenme yolu</a> seçiminde ağızdan yeterli alım daha ucuz ve daha az komplikasyonludur. [[K8 C2 s. 1201]] Ağır yaralanmada alım yetersiz kalabilir ve tüple enteral destek gerekebilir. [[K8 C2 s. 1201]] Parenteral desteği uzamış ileus veya enteral intoleransa saklayın. [[K8 C2 s. 1201]]</li>
<li>Şok sürerken beslemenin bağırsak nekrozu riski taşıyabileceği düşünülür. [[K8 C2 s. 1201]] Erken gastrik ileus aspirasyonu kolaylaştırır. [[K8 C2 s. 1201]] Aşırı destek sıvı ve elektrolit dengesizliği, hiperglisemi ve karaciğer yağlanmasına yol açabilir. [[K8 C2 s. 1201]]</li>
<li>Tekrarlayan ameliyatlarda her defasında gece yarısı beslemeyi kesmek ciddi kalori açığı yaratabilir. [[K8 C2 s. 1201]] Kaflı ETT veya trakeostomi tüpüyle hava yolu güvence altındayken postpilorik beslemenin ameliyat boyunca başarıyla sürdürüldüğü bildirilmiştir. [[K8 C2 s. 1201]]</li>
<li>Yüzüstü pozisyon veya karın ameliyatı gibi karın içi basıncın yükselebileceği durumlarda ve trakeostomi gibi hava yolu girişimlerinde beslemeye ara vermek ihtiyatlıdır. [[K8 C2 s. 1201]]</li>
</ul>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-hava">
<h2>Ağız açılıyor mu, çene öne geliyor mu?</h2>
<p class="intro">Akut ödem, daha sonra da skar ve kontraktür, hem ağız açıklığını hem mandibula hareketini sınırlayabilir. [[K8 C2 s. 1202]]</p>
<div class="viz"><div class="viz-head"><h3>Sabit fleksiyonda laringeal maskenin hareket alanı</h3></div><div data-viz="rs06b_hava"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Erken cerrahi sırasında sıvı kaymaları, dolaşım kararsızlığı ve solunum yetmezliği sürebilir. [[K8 C2 s. 1201–1202]] Ölü dokuyu çıkarıp açıklığı geçici veya kalıcı kapatmanın amacı kolonizasyonu ve sistemik sepsis yükünü azaltmaktır. [[K8 C2 s. 1201–1202]]</p>
<h3>Ameliyat öncesi görüşme</h3>
<ul>
<li><strong>Yaralanma</strong> — Yaş, eşlik eden hastalıklar, mekanizma, geçen süre, yanık alanı, derinlik, yer ve ek yaralanmaları kaydedin. [[K8 C2 s. 1202]] <a href="#/dersler/resus/06a">İnhalasyon hasarını</a>, akciğer işlevini ve hava yolu açıklığını değerlendirin. [[K8 C2 s. 1202]]</li>
<li><strong>Resüsitasyon</strong> — Verilmiş sıvıyı, süren tedaviyi, yanıtı ve damar yollarının yerini ve erişilebilirliğini kontrol edin. [[K8 C2 s. 1202]] Mide stazını, enteral toleransı ve son alımı sorgulayın. [[K8 C2 s. 1202]]</li>
<li><strong>Güncel risk</strong> — Bilinç değişikliği, ağrı, kaygı, değişen ilaç yanıtı, organ işlev bozukluğu, enfeksiyon veya enfeksiyona yatkınlık, anemi ve koagülopatiyi araştırın. [[K8 C2 s. 1202]]</li>
<li><strong>Ortak plan</strong> — Hastanın hemşiresinden son durumu öğrenin ve yoğun bakım ünitesi (YBÜ) hedeflerini cerrahi ekiple paylaşın. [[K8 C2 s. 1202]] Girişimin kapsamı ve süresine göre kan kaybını öngörün, ürünleri isteyin, damar yolu, invaziv izlem ve ısı korumasını planlayın. [[K8 C2 s. 1202]]</li>
</ul>
<h3>Maskeden cerrahi hava yoluna</h3>
<p>Önceden var olan anormalliği, yeni hasarı ve glottik darlık işaretlerini ayırın. [[K8 C2 s. 1202]] Boynu ve çene altını palpe edin. [[K8 C2 s. 1202]] Gergin dokular laringoskopi sırasında dilin çene altına doğru yer değiştirmesini engelleyebilir. [[K8 C2 s. 1202]]</p>
<p>Yüz yarası ağrılıdır, eksüda ve topikal antibiyotik maskeyi kaydırabilir, pansuman ve nazogastrik tüp kaçak yaratabilir. [[K8 C2 s. 1202]] Geç dönemde yüz, ağız, burun, boyun ve göğüs skarlarını araştırın. [[K8 C2 s. 1202]] Burun deliği daralması, subglottik stenoz, trakeomalazi, granülom ve sabit boyun fleksiyonu sekeller arasındadır. [[K8 C2 s. 1202]]</p>
<p><strong>Resimdeki olgu</strong> ağır boyun kontraktürüne rağmen LMA ile genel anestezi uygulanabilmiş bir hastayı temsil ediyor. [[K8 C2 s. 1202]] Bu olguda kullanılmış olması, her kontraktürde cihazın yerleşeceğini göstermez. [[K8 C2 s. 1202]] Başarının önündeki iki ayrı mekanik engeli, ağızdan giriş darlığını ve cihazın göğse dayanmasını resim üzerinde bulun. [[K8 C2 s. 1202]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-karar">
<h2>Spontan solunumu ne zaman korursunuz?</h2>
<p class="intro">Maske ventilasyonu kuşkuluysa apne gelişmeden ventilasyonu doğrulamak veya entübasyon boyunca spontan solunumu sürdürmek düşünülebilir. [[K8 C2 s. 1202]]</p>
<div class="viz"><div class="viz-head"><h3>Maske ve iş birliği değerlendirmesinden fiberoptik yaklaşıma</h3></div><div data-viz="rs06b_karar"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şema seçilen durumda değerlendirilebilecek yolu vurgular. [[K8 C2 s. 1202–1203]]</p></div>
<p>Şemada önce maske ile solutmanın yeterliliğini, ardından fiberoptik girişim sırasında hastanın iş birliği yapıp yapamayacağını değerlendirin. [[K8 C2 s. 1202–1203]] Son dal, spontan solunumu sürdürmeyi hedefleyen indüksiyon seçeneklerini gösterir. [[K8 C2 s. 1202–1203]]</p>
<table class="tbl"><thead><tr><th>Soru</th><th>Yanığa özgü karar</th></tr></thead><tbody>
<tr><th scope="row">Maske zor mu?</th><td>Oral ve nazal yardımcılar, çeneyi kaldırma veya öne çekme ve iki elle maske tutma gibi alışılmış yöntemlerin uygulanabilirliğini baştan değerlendirin. [[K8 C2 s. 1202]] Mikrostomi oral, burun skarı nazal hava yolu aracını engelleyebilir. [[K8 C2 s. 1202]] Boyun ekstansiyonu ve mandibulanın öne hareketi sınırlıysa çene manevraları uygulanamayabilir. [[K8 C2 s. 1202]]</td></tr>
<tr><th scope="row">Laringeal maske (LMA) sığar mı?</th><td>Supraglottik LMA entübasyona alternatif, kurtarma aracı veya fiberoptik entübasyon desteği olabilir ve ek larinks travmasını azaltabilir. [[K8 C2 s. 1202]] Ağızdan geçişi ve göğüsle arasındaki boşluğu ayrı değerlendirin. [[K8 C2 s. 1202]] Ağır kontraktürün entübasyondan önce lokal anesteziyle cerrahi olarak gevşetilmesi gerekebilir. [[K8 C2 s. 1202]]</td></tr>
<tr><th scope="row">Açıklık veya hareket kuşkulu mu?</th><td>Maske ventilasyonu, açıklık veya hareket konusunda kaygı varsa spontan solunum altında <a href="#/dersler/klinik/02c">fiberoptik entübasyonu</a> düşünün. [[K8 C2 s. 1202–1203]] İş birliği kurulamıyorsa inhalasyon indüksiyonu veya spontan solunumu koruyan ketamin bronkoskopun ilerletilmesini kolaylaştırabilir. [[K8 C2 s. 1202–1203]]</td></tr>
<tr><th scope="row">Refleksler nasıl yönetilir?</th><td>Öğürme ve laringospazmdan kaçının. [[K8 C2 s. 1203]] İndüksiyon öncesi nebulize lidokain veya gargara, sonrasında fiberoskopla ses tellerine doğrudan lidokain püskürtülmesi tarif edilir. [[K8 C2 s. 1203]] Video laringoskopi hipofarenks ve glottisi de gösteren bir alternatiftir. [[K8 C2 s. 1203]]</td></tr>
<tr><th scope="row">Çocukta seçenekler neler?</th><td>Kitap çocukta uyanık entübasyonu uygun görmez. [[K8 C2 s. 1203]] Faringeal tonusu koruyan ketaminle fiberoptik entübasyon düşünülebilir. [[K8 C2 s. 1203]] Lokal anestezi altında trakeostomi de tarif edilir. [[K8 C2 s. 1203]] Anatomi hem elektif hem acil trakeostomiyi güçleştirebileceğinden zor girişime hazırlıklı deneyimli cerrah hazır bulunmalıdır. [[K8 C2 s. 1203]]</td></tr>
<tr><th scope="row">Aspirasyon riski var mı?</th><td>Mide boşalması değişmeyebilir ancak sepsis, bağırsak ödemi ve opioidler geciktirebilir. [[K8 C2 s. 1203]] İleus şüphesinde genellikle hızlı ardışık entübasyon gerekir. [[K8 C2 s. 1203]] Göğüs veya karın esnekliği azalmışsa LMA ile verilen hacim mideye yönelip regürjitasyona yol açabilir. [[K8 C2 s. 1203]]</td></tr>
</tbody></table>
<p>Yüz yanığında sıradan bant ve bağlar dokuyu tahriş edebilir veya grefte zarar verebilir. [[K8 C2 s. 1203]] ETT’nin çıkmasını önlemek için başı çevreleyen bağ, dişe tel ile tespit veya dental ark barı kullanılabilir. [[K8 C2 s. 1203]]</p>
<p>Uzun süreli translaringeal entübasyonun komplikasyonları trakeostomiyi gerektirebilir ancak en uygun zaman ve kesin endikasyonlar belirsizdir. [[K8 C2 s. 1203]] İnhalasyon hasarı, ileri yaş, kronik akciğer hastalığı, ciddi ek hastalık veya geniş yanık nedeniyle ventilasyonun uzaması bekleniyorsa erken trakeostomi düşünülebilir. [[K8 C2 s. 1203]]</p>
<p>Özellikle acil şartlarda yanık veya ödemli dokudan geçmek komplikasyon riskini artırabilir. [[K8 C2 s. 1203]] Disfaji, disfoni ve başka larinks patolojileri bildirilmiştir. [[K8 C2 s. 1203]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-kaf">
<h2>Ödem değişirken tüp ve monitörler</h2>
<p class="intro">Larinks, trakea ve bronşlardaki ödem değiştikçe aynı tüple ventilasyonda kaçak ya da aşırı kaf basıncı gelişebilir. [[K8 C2 s. 1203]]</p>
<div class="viz"><div class="viz-head"><h3>Kaf indirildiğinde havanın izlediği yol</h3></div><div data-viz="rs06b_kaf"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Mavi noktalar tüp içindeki havayı, sarı noktalar kaçağı gösterir. Çaplar ve akım hızları şematiktir. [[K8 C2 s. 1203–1204]]</p></div>
<p>Kitap her yaştaki yanıklı çocukta ameliyathane ve YBÜ için kaflı ETT kullanımını destekler. [[K8 C2 s. 1203]] Kaçağı önlemek ve yüksek basınca bağlı trakeomalaziden kaçınmak için kaf basıncını aralıklı yeniden ayarlamak gerekebilir. [[K8 C2 s. 1203]]</p>
<p>İnhalasyon hasarıyla birlikte inflamatuar mediyatörler, resüsitasyon ve enfeksiyon solunum yetmezliğine katkıda bulunur. [[K8 C2 s. 1203–1204]] Barotravmayı sınırlamak için YBÜ’deki <a href="#/dersler/yogun/05c">koruyucu ventilasyon</a> yaklaşımı ameliyatta da sürdürülür, ancak kitap bu yaklaşımın yanıkta özel olarak sınanmadığını belirtir. [[K8 C2 s. 1203–1204]]</p>
<p>Yaklaşık 48–72 saatte başlayan hipermetabolizmada oksijen tüketimi ve karbondioksit üretimi artar. [[K8 C2 s. 1203–1204]] Geniş yanıklı erişkinde dakika ventilasyonu 20 L/dk’yı aşabilir. [[K8 C2 s. 1204]]</p>
<p>Büyük eksizyon ve greftlemede tümesan sıvının emilmesi, bakteri ve sitokin salınması akciğer işlevini bozarak ameliyat sonrası ventilasyon gerektirebilir. [[K8 C2 s. 1204]] Dolaşım kararsızlığı, ciddi metabolik bozukluk, hipotermi, sepsis veya akciğer işlevinde kötüleşme varsa ekstübasyon ertelenir. [[K8 C2 s. 1204]]</p>
<p>Üst hava yolu ve glottis ödemini ayrıca değerlendirin. [[K8 C2 s. 1204]] Kaf indirilince yeterli kaçak açıklığın dolaylı göstergesidir. [[K8 C2 s. 1204]] Planlı ekstübasyondan önce sıklıkla direkt laringoskopi veya esnek fiberoptik bronkoskopi ile bakılır. [[K8 C2 s. 1204]]</p>
<h3>Damar yolunu kaybetmeden izlem</h3>
<p>Hipovolemi, değişmiş anatomi ve resüsitasyon ödemi venöz erişimi özellikle çocukta güçleştirir. [[K8 C2 s. 1203]] Eksizyon ve greftlemede ani kanamaya karşı cerrahiden önce yeterli sayıda yol açın. [[K8 C2 s. 1203]] Ultrason periferik ve santral damarları bulmaya yardımcı olabilir. [[K8 C2 s. 1203]]</p>
<ul>
<li>Bazen kateter yanık dokudan geçirilir ve cerrahın hemen önce giriş alanını temizlemesi gerekebilir. [[K8 C2 s. 1203]] İV erişim yoksa her yaşta geçici intraosseöz yol acilde venöz cerrahi açılım gereksinimini ortadan kaldırabilir. [[K8 C2 s. 1203]]</li>
<li>Resüsitasyon sıvılarının ilaç ve kanla uyumsuzluğu ve yoğun beslenme desteği çok lümenli santral kateter gerektirebilir. [[K8 C2 s. 1203]] Tekrarlayan cerrahide yeni yol gerektiğinde juguler, subklaviyen ve femoral bölgeler sırayla kullanılabilir. [[K8 C2 s. 1203]]</li>
<li>Kitap, yerleştirme ve her kullanımda titiz asepsi koşuluyla santral kateterin değiştirilmeden 7–14 günden uzun kalabildiğini belirtir. [[K8 C2 s. 1203]]</li>
</ul>
<p>İzlemi hastanın fizyolojisi ve ameliyatın büyüklüğüne göre seçin. [[K8 C2 s. 1204]] Tüm tüp ve kateterleri dışarıdan bulaşa karşı koruyun. [[K8 C2 s. 1204]]</p>
<table class="tbl"><thead><tr><th>İzlem</th><th>Standart bölge kullanılamıyorsa</th></tr></thead><tbody>
<tr><th scope="row">EKG ve oksimetre</th><td>Eksüda ve krem elektrotların yapışmasını engelliyorsa iğne elektrot, cerrahi zımba veya sırt gibi hastanın altında kalan bölgeler düşünülebilir. [[K8 C2 s. 1204]] Oksimetre için kulak, burun veya dil kullanılabilir. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">Basınç</th><td>Yara veya yeni greft üzerine manşon kaçınılmazsa steril manşon kullanıp alttaki dokuyu koruyun. [[K8 C2 s. 1204]] Hızlı veya ağır kanamada sürekli ölçüm ve örnekleme için arter kateteri düşünün. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">Dalga biçimi</th><td>Arter dalgası ve solunumsal değişimi kalp debisi ve sıvı yanıtı hakkında bilgi vererek sıvı ve vazoaktif tedaviyi yönlendirebilir. [[K8 C2 s. 1204]] Çok lümenli kateter santral basınç izlemi ve eşzamanlı tedavi sağlar. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">Isı ve kas işlevi</th><td>Hipotermiyi takip edin, transfüzyon sırasında &gt;2 °C artış reaksiyonu düşündürebilir. [[K8 C2 s. 1204]] Sürekli gevşetici nadiren gerekir ancak doz değişkenliği nedeniyle blok uygulandığında nöromüsküler işlevi izleyin. [[K8 C2 s. 1204]]</td></tr>
</tbody></table>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-pk">
<h2>Aynı doz neden farklı etki gösterir?</h2>
<p class="intro">İlk 0–48 saatte bazı ilaçların eliminasyonu azalırken resüsitasyon sonrası hiperdinamik evrede akıma duyarlı ilaçların klirensi artabilir. [[K8 C2 s. 1204]]</p>
<div class="viz"><div class="viz-head"><h3>Organ kan akımı ve ilaç temizlenmesi</h3></div><div data-viz="rs06b_pk"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Organ boyutları, akım hızı ve çubuk uzunlukları şematiktir. [[K8 C2 s. 1204]]</p></div>
<p>Yanığın şiddeti ve geçen süre hem farmakokinetiği (PK) hem farmakodinamiği (PD) değiştirir. [[K8 C2 s. 1204]] Dolaşım, akciğer, karaciğer, böbrek ve plazma proteinlerindeki değişimlere hormonların ve dışarıdan verilen ligandların reseptörler üzerindeki etkisi eklenir. [[K8 C2 s. 1204]]</p>
<p>Damar içinden hızlı sıvı kaybı debiyi ve doku perfüzyonunu düşürür. [[K8 C2 s. 1204]] Yeterli resüsitasyona rağmen düşük debi ve azalmış böbrek ve karaciğer akımı sürebilir. [[K8 C2 s. 1204]] Bağırsak perfüzyonu azaldığında oral emilim gecikir. [[K8 C2 s. 1204]]</p>
<p>Hiperdinamik dolaşım başladığında kalp debisi artar ve böbrekle karaciğere daha çok kan gider. [[K8 C2 s. 1204]] Bu kez organ akımına bağlı olarak uzaklaştırılan bir ilacın aynı etkiyi sürdürmesi için dozunu artırmak gerekebilir. [[K8 C2 s. 1204]]</p>
<p><strong>Şemayı okurken</strong> erken evredeki yavaş akımı, resüsitasyon sonrasında aynı organların daha fazla kan almasıyla karşılaştırın. [[K8 C2 s. 1204]] Bu fark özellikle karaciğerden yüksek oranda çekilen ilaçlar için önemlidir. [[K8 C2 s. 1204]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-bag">
<h2>Toplam ilaç miktarı ile serbest payı neden ayrılır?</h2>
<p class="intro">Yanık sonrasında ilacı bağlayan iki ana plazma proteini ters yönlerde değişir. [[K8 C2 s. 1204]]</p>
<div class="viz"><div class="viz-head"><h3>Albümin ve α₁-asit glikoproteine (AAG) bağlanma</h3></div><div data-viz="rs06b_bag"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şemada aynı sayıda ilaç simgesi kullanılır. Bağlanma oranları ve protein biçimleri temsilidir. [[K8 C2 s. 1204]]</p></div>
<p>Hareket eden işaretler serbest ilacı, protein üzerindeki işaretler bağlı ilacı temsil eder. [[K8 C2 s. 1204]] AAG görünümünde lidokain veya propranolol gibi bir katyonik ilacın bağlanmasını izleyin. [[K8 C2 s. 1204]] Protein bolluğu arttıkça böyle bir ilacın dolaşımda serbest kalan payı azalır. [[K8 C2 s. 1204]]</p>
<table class="tbl"><thead><tr><th>Belirleyici</th><th>Beklenen değişim ve örnek</th></tr></thead><tbody>
<tr><th scope="row">Albümin</th><td>Asidik ve nötr ilaçları bağlayan albümin azalır. [[K8 C2 s. 1204]] Bu düşüş ve yaradan veya resüsitasyon sırasında süren sıvı kaçağı propofol, fentanil ve kas gevşeticilerde dağılım hacminin artmasına katkıda bulunabilir. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">α₁-asit glikoprotein (AAG)</th><td>Akut faz reaktanı AAG en az iki katına çıkabilir. [[K8 C2 s. 1204]] Katyonik lidokain, propranolol, kas gevşeticiler ve bazı opioidlerin bağlanması artar, serbest payı düşer. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">Yüksek hepatik ekstraksiyon</th><td>Propofol ve fentanil klirensini esas olarak karaciğer kan akımı belirler. [[K8 C2 s. 1204]] Protein bağlanmasının etkisi görece azdır. [[K8 C2 s. 1204]] Hipotansiyon ve hipovolemide klirens düşebilir, hiperdinamik evrede artabilir. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">Düşük hepatik ekstraksiyon</th><td>Yalnız serbest ilaç metabolize edildiğinden klirens protein değişimlerine duyarlıdır ve karaciğer akımından az etkilenir. [[K8 C2 s. 1204–1205]]</td></tr>
<tr><th scope="row">Böbrek</th><td>Hipermetabolizmada böbrek kan akımı ve glomerüler filtrasyon artar. [[K8 C2 s. 1204]] Gentamisin, sefalosporinler ve ranitidin daha hızlı uzaklaştırılabilir. [[K8 C2 s. 1204]]</td></tr>
<tr><th scope="row">Metabolizma</th><td>Faz I oksidasyon, indirgenme, hidroksilasyon ve demetilasyon bozulabilir (diazepam). [[K8 C2 s. 1205]] Faz II konjugasyon, glukuronidasyon ve sülfatlanma daha az etkilenir (lorazepam). [[K8 C2 s. 1205]]</td></tr>
<tr><th scope="row">Diğer kayıplar</th><td>Sistemik ilaç yaradan sızabilir ve ameliyatta kanama ilaç kaybını artırabilir. [[K8 C2 s. 1205]]</td></tr>
</tbody></table>
<p><strong>Fentanil örneği</strong> dağılım ve eliminasyonu ayrı düşünmenin neden önemli olduğunu gösterir. [[K8 C2 s. 1204–1205]] Erken hipovolemi karaciğer akımını ve fentanil klirensini düşürebilir. [[K8 C2 s. 1204–1205]] Hiperdinamik dönemde ise artmış klirens ve genişlemiş dağılım hacmi birlikte daha yüksek gereksinime katkıda bulunabilir. [[K8 C2 s. 1204–1205]]</p>
<p>Düşük ekstraksiyonlu ilaçta aynı akım değişikliği klirensi benzer ölçüde etkilemez. [[K8 C2 s. 1204–1205]] Bu kez proteinlere bağlı olmayan ve metabolizmaya açık olan payı hangi faktörlerin değiştirdiğini sorgulayın. [[K8 C2 s. 1204–1205]]</p>
<p>Hedef organda ilaç ve reseptör etkileşimi de değiştiğinden yanıt öngörülemeyebilir. [[K8 C2 s. 1204]] Bu nedenle doz değişikliği, bazen de süksinilkolin gibi bir ilacı tamamen dışlamak gerekebilir. [[K8 C2 s. 1204]]</p>
<h3>İndüksiyon ve idame</h3>
<p>İV veya inhalasyon ajanı seçiminde hemodinamiyi, akciğeri ve hava yolunu güvenceye alma güçlüğünü birlikte tartın. [[K8 C2 s. 1205]] Hızlı ve keskin kokusuz sevofluran çocukta, anormal hava yolu olan erişkinde veya damar yolu yokken inhalasyon indüksiyonunu kolaylaştırır. [[K8 C2 s. 1205]]</p>
<p>Volatil ajan seçimi sonucu belirgin değiştirmiyor görünmektedir. [[K8 C2 s. 1205]] Çocukta tekrarlayan anestezilerin uzun dönem etkisi belirsizdir. [[K8 C2 s. 1205]] Hiperdinamik evrede propofolün hem dağılım hacmi hem klirensi arttığından hedef yoğunluk için daha yüksek bolus veya infüzyon gerekebilir. [[K8 C2 s. 1205]] Doz yükseltilirken dolaşım etkilerini izleyin. [[K8 C2 s. 1205]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-opioid">
<h2>Pansuman ağrısı ile sürekli ağrı için aynı plan yeter mi?</h2>
<p class="intro">Sürekli ağrıda uzun etkili bir ajan, kısa bir girişimde hızlı başlayıp kısa süren bir ajan daha uygun olabilir. [[K8 C2 s. 1205]]</p>
<div class="viz"><div class="viz-head"><h3>Sürekli ağrı ve işlem sırasında eklenen uyaran</h3></div><div data-viz="rs06b_opioid"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şemadaki ağrı şiddeti ve zaman aralıkları örnektir. [[K8 C2 s. 1205]] [[K8 C2 s. 1210]]</p></div>
<p><a href="#/dersler/farmakoloji/10a">Opioidler</a> güçlü analjezi, doza bağlı sedasyon, farklı yollar ve etki süreleri sunar. [[K8 C2 s. 1205]] Ekibin yarar ve risklerini iyi tanıması yara bakımında önemli bir avantajdır. [[K8 C2 s. 1205]] Hangi ajanın daha az yan etkiye yol açtığı kesin değildir. [[K8 C2 s. 1205]]</p>
<ul>
<li>Akut dönemde morfin sülfat, hidromorfon veya fentanil İV verilip yanıta göre ayarlanır. [[K8 C2 s. 1205]] Sürekli ağrı için uzatılmış salımlı morfin, fentanil bandı ve metadon, işlem için İV fentanil ve alfentanil örnek verilir. [[K8 C2 s. 1205]]</li>
<li>Mevcut opioid ve sedatif infüzyonlarını sabit etkiyi korumak için kesmeyin. [[K8 C2 s. 1205]] Ameliyat analjezisi için hızı artırmak veya başka ajana geçmek gerekebilir. [[K8 C2 s. 1205]]</li>
<li>Fentanil ameliyathanede analjezi ve yanık ünitesinde sedasyon için sık kullanılır. [[K8 C2 s. 1205]] Morfin için bir çalışmada dağılım hacmi ve klirens azalmış, yarı ömrün uzaması beklenmiştir. [[K8 C2 s. 1205]] Başka bir erişkin çalışmasında anlamlı PK farkı bulunmamıştır. [[K8 C2 s. 1205]]</li>
<li>İV hasta kontrollü analjezi hem çocuk hem erişkinde akut ağrı ve işlem ağrısında etkili ve güvenli bulunmuştur. [[K8 C2 s. 1205]] Hastaya bakım üzerinde bir ölçüde denetim de sağlar. [[K8 C2 s. 1205]]</li>
</ul>
<h3>Sedasyon ve analjezi seçenekleri</h3>
<p>Kitabın Tablo 87.2’de verdiği seçenekler hastanın evresine, ventilasyon desteğine ve hedefin kaygı ya da ağrı olmasına göre değişir. [[K8 C2 s. 1206]]</p>
<table class="tbl"><thead><tr><th>Durum ve hedef</th><th>Sürekli bakım</th><th>İşlem sırasında</th></tr></thead><tbody>
<tr><th scope="row">Akut, ventilatörde · kaygı</th><td>Midazolam, deksmedetomidin veya propofol infüzyonu, antipsikotikler [[K8 C2 s. 1206]]</td><td>Midazolam bolusu, daha hızlı deksmedetomidin infüzyonu, antipsikotikler veya propofol bolusları [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Akut, ventilatörde · ağrı</th><td>Morfin infüzyonu [[K8 C2 s. 1206]]</td><td>Morfin bolusu, İV ketamin [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Akut, ventilatörsüz · kaygı</th><td>Düzenli oral veya İV lorazepam ya da deksmedetomidin [[K8 C2 s. 1206]]</td><td>Oral veya İV lorazepam [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Akut, ventilatörsüz · ağrı</th><td>Düzenli oral veya İV morfin [[K8 C2 s. 1206]]</td><td>Oral veya İV morfin [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Kronikleşen · kaygı</th><td>Düzenli oral lorazepam veya antipsikotik [[K8 C2 s. 1206]]</td><td>Oral lorazepam veya antipsikotik [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Kronikleşen · ağrı</th><td>Düzenli morfin veya metadon [[K8 C2 s. 1206]]</td><td>Oral morfin veya oksikodon [[K8 C2 s. 1206]]</td></tr>
</tbody></table>
<h3>Tolerans arttığında</h3>
<p>Aynı analjezik etkinin tekrarlayan maruziyetle azalmasına tolerans denir. [[K8 C2 s. 1205]] Kesintisiz kullanımın birinci haftasında başlayabilir ve olağan dozların çok üzerine çıkılması gerekebilir. [[K8 C2 s. 1205]] Yanıklı hayvanlarda μ-opioid reseptörlerinde duyarsızlaşma ve sayıca azalma, protein kinaz C-γ ve NMDA reseptörlerinde artış bildirilmiştir. [[K8 C2 s. 1205]]</p>
<p>NMDA reseptör artışı anestezi için ketamin gereksiniminin yükselmesini açıklayabilir. [[K8 C2 s. 1205]] Hızlı doz artışı, solunum baskılanması, akut tolerans ve hiperaljezi farklı mekanizmaları birlikte hedeflemeyi önemli kılar. [[K8 C2 s. 1205]] İleri morfin toleransında klonidin, deksmedetomidin, ketamin ve metadon yararlı bulunmuştur. [[K8 C2 s. 1205]]</p>
<table class="tbl"><thead><tr><th>Yardımcı ajan</th><th>Yarar ve sınır</th></tr></thead><tbody>
<tr><th scope="row">Parasetamol ve NSAİİ</th><td>Küçük yanıkta ilk seçenek olabilirler ancak tavan etkisi ağır ağrıda tek başına yararlarını sınırlar. [[K8 C2 s. 1205]] Kanama, sindirim sistemi, kalp ve böbrek komplikasyonları nedeniyle geniş yanıkta nonsteroid antiinflamatuar ilaçlardan genellikle kaçınılır. [[K8 C2 s. 1205]]</td></tr>
<tr><th scope="row">α₂ agonistleri</th><td>Klonidin ve deksmedetomidin solunumu baskılamadan analjeziye katkı sağlayabilir. [[K8 C2 s. 1205–1206]] Özellikle hipovolemi ve yüksek dozda hipotansiyon riski nedeniyle dolaşımı kararsız hastada kullanılmamalıdır. [[K8 C2 s. 1205–1206]]</td></tr>
<tr><th scope="row">Deksmedetomidin</th><td>Opioid gereksinimini ve YBÜ’de özellikle benzodiazepinlere kıyasla deliryum riskini azaltabilir. [[K8 C2 s. 1206]] α₂ agonistleriyle deride ısıya duyarlı nosiseptörlerin uyarılabilirliğindeki artışın klinik önemi belirsizdir. [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Benzodiazepinler</th><td>Kaygı akut ağrıyı artırabilir. [[K8 C2 s. 1206]] Özellikle başlangıç ağrısı veya işlem kaygısı yüksekse yara bakımı öncesinde opioide benzodiazepin eklemek yararlı olabilir. [[K8 C2 s. 1206]] Midazolamın uzun süre kullanılması opioid toleransını artırabilir. [[K8 C2 s. 1206]]</td></tr>
<tr><th scope="row">Gabapentin</th><td>Bu antikonvülzan kronik ve nöropatik ağrıda kullanılır, santral duyarlılaşmayı ve hiperaljeziyi düzenleyebilir. [[K8 C2 s. 1206]] Bazı çalışmalarda opioide eklendiğinde yarar bildirilmiştir. [[K8 C2 s. 1206]]</td></tr>
</tbody></table>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-ketamin">
<h2>Ketamin bolusundan sonra basınç neden düşebilir?</h2>
<p class="intro">Büyük yanıkta sürekli yüksek katekolamin düzeyi β-adrenoseptörleri duyarsızlaştırıp sayılarını azaltabilir ve ketaminin doğrudan miyokard baskılayıcı etkisi belirginleşebilir. [[K8 C2 s. 1206]]</p>
<div class="viz"><div class="viz-head"><h3>Katekolamin yanıtı ve miyokard baskılanması</h3></div><div data-viz="rs06b_ketamin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Arter basıncı izi, reseptör sayısı ve kasılma genliği şematiktir. [[K8 C2 s. 1206]]</p></div>
<p><a href="#/dersler/farmakoloji/09c">Ketaminin</a> etkisini yorumlarken salınan katekolamin miktarını ve miyokardın bu uyarıya yanıt verme kapasitesini ayrı düşünün. [[K8 C2 s. 1206]] Şemada iki durumda da uyarı sürer ancak duyarsızlaşmış hücrede aynı uyarının etkisi daha zayıftır. [[K8 C2 s. 1206]]</p>
<p>Ketamin katekolamin salınımı sağlasa bile bazı hastalarda bolus hipotansiyon yapabilir. [[K8 C2 s. 1206]] Yine de dolaşımın görece korunması, hipoksi ve hiperkapni yanıtlarının sürmesi ve hava yolu direncinin azalması indüksiyon ve idamede avantaj sağlayabilir. [[K8 C2 s. 1206]]</p>
<ul>
<li>Limbik ve kortikal işlevlerin ayrıştığı kataleptik durumda hızlı derin sedasyon, analjezi ve amnezi gelişir. [[K8 C2 s. 1206]] Yarışmasız NMDA antagonizmasının santral duyarlılaşma ve tekrarlayan uyarıyla yanıt artışını (wind-up) sınırlayarak tolerans ve hiperaljeziyi azaltabileceği düşünülür. [[K8 C2 s. 1206]]</li>
<li>Her evrede tek başına veya ek olarak kullanılabilir. [[K8 C2 s. 1206]] İV uygulamada hızlı başlangıç ve dağılımla kısa etki, pansuman ve damar yolu gibi derin sedasyon gereken işlemlerde yararlıdır. [[K8 C2 s. 1206]]</li>
<li>Kas tonusu ve koruyucu reflekslerin korunması yeni yüz greftinde, stent veya pansuman çıkarırken, kısa kateter değişimlerinde ve toksik epidermal nekrolizde hava yoluna müdahaleyi azaltabilir. [[K8 C2 s. 1206]]</li>
<li>Antiinflamatuar etki sepsis veya yanıkta, periferik vazokonstriksiyon hipotermi riskinde yararlı olabilir. [[K8 C2 s. 1206]] Büyük yanıkta vazokonstriksiyonun gerçekleşip gerçekleşmediği ve kanamayı azaltıp azaltmadığı açık değildir. [[K8 C2 s. 1206]]</li>
<li>Kitap YBÜ’den servise geçişte İV infüzyonun sürdürülebildiğini ve uzun kullanımdan sonra hızla kesilebildiğini bildirir. [[K8 C2 s. 1206]] Zamanla tolerans gelişebilir. [[K8 C2 s. 1206]]</li>
<li>Özellikle tek başına, yüksek dozda veya hızlı uygulandığında bulantı, kusma, halüsinasyon, duygu durum değişikliği, tuhaf rüyalar ve deliryum görülebilir. [[K8 C2 s. 1206]] Benzodiazepin eklenmesi bunların sıklık ve şiddetini azaltabilir. [[K8 C2 s. 1206]]</li>
</ul>
<h3>Donör bölgeyi ayrı değerlendirin</h3>
<p>Kısmi kalınlıkta deri alınan saha çoğu kez greftlenen yaradan daha ağrılıdır. [[K8 C2 s. 1207]] Alıcı ve donör farklı bölgelerdeyse tek blok ikisini kapsamayabilir. [[K8 C2 s. 1207]] Rejyonal yöntemler ana anestezi olarak da kullanılabilir ancak daha sık opioid tüketimini azaltmak ve ameliyat sonrası analjeziyi iyileştirmek için eklenir. [[K8 C2 s. 1207]]</p>
<table class="tbl"><thead><tr><th>Alan</th><th>Yöntem ve kısıt</th></tr></thead><tbody>
<tr><th scope="row">Donör saha</th><td>Deri alınmadan önce tümesan lokal anestezi, subkutan kateter infüzyonu, periferik veya santral blok düşünülebilir. [[K8 C2 s. 1206–1207]]</td></tr>
<tr><th scope="row">Alt uzuv</th><td>Spinal ve epidural anestezi etkili olabilir ancak greft bacakta, donör kol veya gövdedeyse kapsama yetersiz kalabilir. [[K8 C2 s. 1207]] Epidural lokal anestezik veya opioid sürekli ve işlemsel ağrıyı azaltabilir. [[K8 C2 s. 1207]] Sempatik blok ve periferik vazodilatasyon da sağlanabilir. [[K8 C2 s. 1207]]</td></tr>
<tr><th scope="row">Gövde</th><td>Paravertebral veya <a href="#/dersler/klinik/23h">transversus abdominis plan bloğu</a> donör alan analjezisi sağlayabilir. [[K8 C2 s. 1207]] Her iki teknikte kateter süreyi uzatabilir. [[K8 C2 s. 1207]]</td></tr>
<tr><th scope="row">Uyluk</th><td>Sık kullanılan lateral uyluk için yalnız duyu taşıyan <a href="#/dersler/klinik/23d">lateral femoral kutanöz sinirin bloğu</a> uygundur. [[K8 C2 s. 1207]] Ön ve iç uyluktan da geniş deri alınacaksa fasya iliaka kompartman bloğu düşünülebilir. [[K8 C2 s. 1207]]</td></tr>
</tbody></table>
<p>Kolonize yanık içinden nöroaksiyel iğne ilerletmek meninkslere bulaş kaygısı doğurur. [[K8 C2 s. 1207]] Yanığa yakın damar kateterlerinde enfeksiyon artışı bildirilse de epidural apsenin daha sık olduğunu gösteren veri yoktur. [[K8 C2 s. 1207]]</p>
<p>Kitap gövde kateterleriyle ilgili teorik enfeksiyon kaygısına karşılık bildirilmiş olgu aktarmıyor. [[K8 C2 s. 1207]] Olası sonuçların epidural apseden daha hafif olabileceğini belirtiyor. [[K8 C2 s. 1207]]</p>
<p>Karaciğer işlevi, protein bağlanması ve dağılım hacmi lokal anesteziklerin etkisini değiştirebilir. [[K8 C2 s. 1207]] Tolerans veya yan etki sıklığı belirgin farklı görünmese de ağır hastada sinir ve kalp toksisitesine dikkat gerekir. [[K8 C2 s. 1207]] Yerel kalıp daha uzun etki gösterebilecek lipozomal lidokain ve bupivakain kitapta yanıkta henüz araştırılmamış seçeneklerdir. [[K8 C2 s. 1207]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-nmb">
<h2>Bir reseptör değişikliği, iki farklı tehlike</h2>
<p class="intro">Ekstrajunksiyonel asetilkolin reseptörleri çoğaldığında süksinilkolinle depolarizasyon aşırı potasyum çıkışına, hiperkalemiye ve kalp durmasına yol açabilir. [[K8 C2 s. 1207]]</p>
<div class="viz"><div class="viz-head"><h3>Kas zarında kavşak dışına yayılan reseptörler</h3></div><div data-viz="rs06b_nmb"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Kanal şekilleri, reseptör sayısı ve iyon akışı şematiktir. [[K8 C2 s. 1207]]</p></div>
<p>Şemada önce sinir ucunun kasla karşılaştığı alanı bulun. [[K8 C2 s. 1207]] Yanık sonrası görünümde kavşağın dışında da asetilkolin reseptörleri vardır. [[K8 C2 s. 1207]] Süksinilkolin seçildiğinde kanallardan kas dışına doğru ilerleyen işaretler potasyumu temsil eder. [[K8 C2 s. 1207]]</p>
<p>Nondepolarizan ajanı seçtiğinizde ise aynı reseptör artışının nöromüsküler blok (NMB) oluşturmayı nasıl güçleştirdiğine odaklanın. [[K8 C2 s. 1207]] Reseptör sayısındaki artışa dolaşımdaki serbest ajanı azaltabilen protein bağlanması da eklenir. [[K8 C2 s. 1207]]</p>
<p>Kitap yanığı izleyen <strong>48–72 saat boyunca süksinilkolinden kaçınma</strong> ifadesini kullanır. [[K8 C2 s. 1207]] Aynı sayfada yanıtın bir yılı aşabileceği belirtildiğinden bu süre güvenli bir yeniden başlama zamanı vermez. [[K8 C2 s. 1207]]</p>
<p class="note plain"><strong>Atlas notu.</strong> Kitabın “48–72 saat boyunca” ifadesi ters anlaşılabilir, kaçınma dönemi yanıktan yaklaşık 24–48 saat sonra <em>başlar</em>. <a href="#/dersler/resus/01c">Ders 01c</a> riskin iki yıla, <a href="#/dersler/farmakoloji/12b">farmakoloji dersi</a> 18 aya kadar sürebileceğini bildirir.</p>
<ul>
<li>Hiperkalemik yanıtın süresi yaralanmanın ağırlığına, ek kritik hastalığa ve kasın toparlanmasına bağlı olabilir. [[K8 C2 s. 1207]] Kontraktüre bağlı kullanmama, uzun yatak istirahati, yetersiz beslenme ve olası yoğun bakım miyopatisi riski artırabilir. [[K8 C2 s. 1207]]</li>
<li>Çocuklarda <strong>463 gün</strong> sonra bile nondepolarizan kas gevşetici direnci bildirilmiştir. [[K8 C2 s. 1207]] Bu dolaylı bulgu süksinilkolinle hiperkalemi riskinin bir yıldan uzun sürebileceğini düşündürür ancak o aşamada ölümcül düzeye ulaşıp ulaşmadığı bilinmez. [[K8 C2 s. 1207]]</li>
<li>Laringospazm için küçük bir süksinilkolin dozunun (0,1 mg/kg) daha az hiperkalemi yapacağını gösteren kanıt yetersizdir. [[K8 C2 s. 1207]]</li>
</ul>
<h3>Nondepolarizan blok neden zayıflar?</h3>
<p>Yanıkta genellikle nondepolarizan kas gevşeticiler tercih edilir. [[K8 C2 s. 1207]] Hiperkalemik yanıt eğilimiyle yaklaşık paralel olarak bu ajanlara duyarlılık azalır. [[K8 C2 s. 1207]] Gerekli doz yükselir, başlangıç gecikir ve paralizi daha kısa sürebilir. [[K8 C2 s. 1207]] Direnç yanığın genişliği ve üzerinden geçen süreyle yakından ilişkilidir. [[K8 C2 s. 1207]]</p>
<ul>
<li><strong>PD</strong> — Kas zarında fetal ve nöronal tip α7 dahil asetilkolin reseptörleri artar. [[K8 C2 s. 1207]] Hofmann eliminasyonuyla organdan bağımsız parçalanan atrakuryumun etkisinin de azalması, direncin önemli bölümünün hedef dokudan kaynaklandığını destekler. [[K8 C2 s. 1207]]</li>
<li><strong>PK</strong> — AAG’ye bağlanma ve böbrek ve karaciğer üzerinden eliminasyon artar. [[K8 C2 s. 1207]]</li>
<li>Sisatrakuryumun yanık sonrası etkisine ilişkin doğrudan çalışma aktarılmamıştır. [[K8 C2 s. 1208]] PD değişimi ve doz ayarı gerekebileceği bir çıkarımdır. [[K8 C2 s. 1208]]</li>
</ul>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-roku">
<h2>Doz artınca başlangıç ne kadar hızlanır?</h2>
<p class="intro">Süksinilkolin kontrendikeyken hızlı paralizi gerekiyorsa roküronyum tercih edilir ve ağır yanıkta hızlı ardışık entübasyon için 1,2–1,5 mg/kg önerilmiştir. [[K8 C2 s. 1207]]</p>
<div class="viz"><div class="viz-head"><h3>Roküronyum sonrası kas yanıtının zamana göre azalması</h3></div><div data-viz="rs06b_roku"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şekil 87.5’ten yaklaşık okunan eğriler ve çubuklar kalan yanıtı gösterir. Başlangıç süreleri kitap altyazısından alınmıştır. Uyarı izi şematiktir. [[K8 C2 s. 1208]]</p></div>
<p><strong>Eğriyi okuma</strong> — Dikey eksen, kitap grafiğindeki gibi azalan TOF oranını gösterir. [[K8 C2 s. 1208]] Aşağı inen çizgi kas yanıtının baskılandığını gösterir. [[K8 C2 s. 1208]] Çizgiler basılı şekilden yaklaşık okunmuştur, sayısal başlangıç karşılaştırması için aşağıdaki altyazı değerlerini kullanın. [[K8 C2 s. 1208]]</p>
<ul>
<li>Önce 0,9 mg/kg alan iki grubu karşılaştırın. [[K8 C2 s. 1208]] Aynı dozla yanıklı erişkinlerin eğrisi daha sağda kaldığından benzer baskılanmaya ulaşmak daha uzun sürer. [[K8 C2 s. 1208]]</li>
<li>Ardından yalnız yanıklı gruplara bakın. [[K8 C2 s. 1208]] Dozu 1,5 mg/kg’a çıkarmak başlangıcı hızlandırır ancak eğri yanıksız grubun 0,9 mg/kg eğrisiyle çakışmaz. [[K8 C2 s. 1208]]</li>
<li>Zaman işaretini 60, 90 ve 120 sn konumlarına getirin. [[K8 C2 s. 1208]] Hangi grupta kas yanıtının daha erken azaldığını ve hangi grupta daha uzun süre devam ettiğini izleyin. [[K8 C2 s. 1208]]</li>
</ul>
<p>Şekil 87.5’te her grupta yaklaşık 25 erişkin vardır. [[K8 C2 s. 1208]] Ortalama TVYA yanığı %40 olan grup yaralanmadan en az bir hafta sonra incelenmiştir. [[K8 C2 s. 1208]] Kitap dörtlü uyarı dizisi (TOF) oranını 2 Hz sinir uyarısı sırasında kasta kaydedilen yanıtlarla tanımlar. [[K8 C2 s. 1208]]</p>
<table class="tbl"><thead><tr><th>Grup ve doz</th><th>Şekil 87.5’in altyazısına göre başlangıç</th></tr></thead><tbody>
<tr><th scope="row">Yanıksız · 0,9 mg/kg</th><td>Uyarılmış seğirmede %95 baskılanma ≤60 sn içinde görülür. [[K8 C2 s. 1208]]</td></tr>
<tr><th scope="row">Yanık · 0,9 mg/kg</th><td>Aynı dozla başlangıç &gt;120 sn sürer. [[K8 C2 s. 1208]]</td></tr>
<tr><th scope="row">Yanık · 1,5 mg/kg</th><td>Eğri sola kayar ancak başlangıç yine &gt;90 sn sürer. [[K8 C2 s. 1208]]</td></tr>
</tbody></table>
<p>Ana metin yüksek dozla etkili gevşemeyi yaklaşık 90 sn, kontrolde ise 60 sn’den kısa anlatır. [[K8 C2 s. 1207]] Bunlar tek bir hastada entübasyona hazır olma anını belirlemez. [[K8 C2 s. 1207]]</p>
<p>Yüksek dozda bile etki süresi çok değişebilir. [[K8 C2 s. 1207]] Doz gereksinimini ve geri dönüşün yeterliliğini nöromüsküler izlemle değerlendirin. [[K8 C2 s. 1207]] İlk veriler roküronyum ve vekuronyum bloğunu geri çeviren modifiye siklodekstrin sugammadeksle kas işlevinin diğer hastalara benzer sürede dönebileceğini düşündürür. [[K8 C2 s. 1207]]</p>
<p>Neostigmin gibi asetilkolinesteraz inhibitörleriyle geri çevirmede yanığa özgü bir güçlük tarif edilmemiştir. [[K8 C2 s. 1208]] Yanıksız hastada seğirmeyi %100 baskılayan serum yoğunluklarında bile yanıklı hastada bloğun geri döndüğü gözlenmiştir. [[K8 C2 s. 1208]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-kan">
<h2>Eksizyon alanı kan kaybını nasıl etkiler?</h2>
<p class="intro">Yayımlanmış tahminlere göre eksize edilen her %1 TVYA için dolaşan kan hacminin %3,5–5’i kaybedilebilir. [[K8 C2 s. 1208]]</p>
<div class="viz"><div class="viz-head"><h3>Eksize edilen alan başına tahmini kan hacmi kaybı</h3></div><div data-viz="rs06b_kan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Deri kesiti şematiktir. İki çizgi, %1 TVYA için bildirilen tahminlerin orantılı karşılığını gösterir. [[K8 C2 s. 1208]]</p></div>
<p>Grafikte yatay eksende çıkarılan alanın TVYA içindeki payı, dikey eksende ise kaybın kan hacmi içindeki payı yer alır. [[K8 C2 s. 1208]] Alt ve üst çizgiler yayımlanmış tahminlerin iki ucunu temsil eder. [[K8 C2 s. 1208]] Paydaları farklı bu yüzdeleri birbirinden ayırın. [[K8 C2 s. 1208]]</p>
<p>Hiperdinamik dolaşım ve inflamatuar hiperemi kanamayı artırır. [[K8 C2 s. 1208]] Kısmi kalınlıkta yanık eksizyonunda kayıp tam kalınlıkta veya fasyal eksizyondan fazla olabilir. [[K8 C2 s. 1208]] Cerraha canlılığı gösteren yaygın kanamanın sonlanım işareti olarak kullanılması da kaybı artırabilir. [[K8 C2 s. 1208]]</p>
<ul>
<li><strong>Başlamadan</strong> — İndüksiyondan önce damar içi hacmi düzeltin ve geniş eksizyon öncesi kan ürünlerini hazır edin. [[K8 C2 s. 1208]] Cerrahla alan, süre, hemostaz yöntemi ve tümesan hacim üzerinde anlaşın. [[K8 C2 s. 1208]] Eskarın hızla çıkarılması hipovolemi ve hipotansiyon yaratabilir. [[K8 C2 s. 1208]]</li>
<li><strong>Ölçerken</strong> — Kanın tamamı aspiratöre gitmez, spançlar önceden hemostatik madde emmiş olabilir ve büyük pansumanlar süren kanamayı örtebilir. [[K8 C2 s. 1208]] Hem eksik hem aşırı sıvı verilmesi ameliyat sonrası komplikasyonları artırabilir. [[K8 C2 s. 1208]]</li>
<li><strong>Karar verirken</strong> — Tek ölçüt yeterli değildir. [[K8 C2 s. 1208]] Baz açığı ve laktatla perfüzyonu, ayrıca eritrosit miktarını, pıhtılaşmayı, nabzı ve arter dalgasını birlikte değerlendirin. [[K8 C2 s. 1208]] Övolemide seri hemoglobin yararlıdır. [[K8 C2 s. 1208]] Fizyolojik gereksinim ve devam etmesi beklenen kayıp ciddi anemi gelişmeden transfüzyonu gerektirebilir. [[K8 C2 s. 1208]]</li>
<li><strong>Küçük çocukta</strong> — Donör ve yanık sahasına verilen tümesan hacmi en aza indirin. [[K8 C2 s. 1208]] Birkaç saat sonra emilim akciğer ödemine yol açabilir. [[K8 C2 s. 1208]]</li>
</ul>
<h3>Masif kanama ve hemostaz</h3>
<p>Kitap <a href="#/dersler/klinik/25c">masif kanama</a> ölçütleri arasında 24 saatte toplam kan hacminin kaybını, bir saatte 4 ünite eritrosit verilmesini ve &gt;150 mL/dk sürekli kaybı sayar. [[K8 C2 s. 1208]]</p>
<p>Sivil ve askerî travmada erken ve yoğun taze donmuş plazmayla daha düşük mortalite bildirilmiştir. [[K8 C2 s. 1208]] Resüsite edilmiş yanık hastasıyla travmatik hemorajik şok tam olarak örtüşmez. [[K8 C2 s. 1208]] Masif yanık kanamasında plazmanın koagülopatiyi önleyebileceği bu deneyime dayalı bir varsayımdır. [[K8 C2 s. 1208]]</p>
<p>Ağır kayıpta trombosit gerekebilir ancak hedefler net değildir. [[K8 C2 s. 1208]] Tromboelastometriyle gereken kan ürününe yönelmek transfüzyonu azaltabilir. [[K8 C2 s. 1208]] Daha çok transfüzyon daha kötü sonuçlarla ilişkili olduğundan cerrahi hemostaz ve işlem süresinin kısaltılması önemlidir. [[K8 C2 s. 1208]]</p>
<p>Yanık veya donör sahasında seyreltilmiş epinefrin topikal ya da deri altına uygulanabilir. [[K8 C2 s. 1208]] Uzuv elevasyonu, ekstremite turnikesi, basınçlı pansuman, topikal trombin ve fibrinojen diğer seçeneklerdir. [[K8 C2 s. 1208]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-cerrahi">
<h2>Canlı dokuya kadar mı, fasyaya kadar mı?</h2>
<p class="intro">Tanjansiyel eksizyonda cerrah canlı greft yatağına kadar ince tabakalar kaldırır, fasyal eksizyonda ise deriyi ve deri altını kas fasyasına kadar çıkarır. [[K8 C2 s. 1209]]</p>
<div class="viz"><div class="viz-head"><h3>Tanjansiyel ve fasyal eksizyonda kalan doku</h3></div><div data-viz="rs06b_cerrahi"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Katmanların kalınlığı, sayısı ve çıkarılma hızı şematiktir. [[K8 C2 s. 1209]]</p></div>
<p>Kesitte en alttaki kasın üzerini örten fasya çizgisini izleyin. [[K8 C2 s. 1209]] Tanjansiyel seçenekte eskar tabakalar halinde kalkarken sağlıklı dokunun mümkün olduğunca fazlası kalır. [[K8 C2 s. 1209]] Fasyal seçenekte deri altı da kaldırıldığı için greft yatağı daha derindedir. [[K8 C2 s. 1209]]</p>
<p>Alan, yer, derinlik, hastanın durumu ve ekibin olanakları planı belirler. [[K8 C2 s. 1209]] İlk eksizyon çoğu kez ilk 72 saat içinde yapılır. [[K8 C2 s. 1209]] Büyük yanıkta erken nekroz temizliği daha az enfeksiyon, transfüzyon, hipermetabolizma ve ölümle, ayrıca daha iyi kalp işleviyle ilişkilidir. [[K8 C2 s. 1209]]</p>
<p>Stabilizasyon için veya kendiliğinden iyileşecek alanı ayırt etmek amacıyla beklenebilir. [[K8 C2 s. 1209]] İlk hedef, genellikle gövdenin önünde, arkasında veya uzuvlarda güvenle çıkarılıp hemen kapatılabilecek en geniş derin yanık alanıdır. [[K8 C2 s. 1209]]</p>
<ul>
<li>Seçilmiş hastalarda daha az kan kaybı ve hipotermiyle tek seansta TVYA’nın %50’sine kadar eksizyon bildirilmektedir. [[K8 C2 s. 1209]] Ek hastalık veya sistemik kararsızlık varsa birkaç gün arayla küçük girişimlerle tam kalınlıkta yanık bitene kadar ilerlemek daha güvenli olabilir. [[K8 C2 s. 1209]]</li>
<li>Her aşamada yeterli otogreft veya allogreft hazırlayın. [[K8 C2 s. 1209]] Hemen kapatma hemostazı destekler. [[K8 C2 s. 1209]] Cerrah ve anestezi uzmanı sürekli iletişimde kalmalı, hasta kararsızlaşırsa işlemi durdurabilmelidir. [[K8 C2 s. 1209]]</li>
<li>Tanjansiyel yaklaşım canlı dokuyu korur ve genellikle daha iyi kozmetik sonuç verir. [[K8 C2 s. 1209]] Hayatı tehdit eden ve hız gerektiren yanıkta kullanılan fasyal yaklaşım yaşlılarda da görülür. [[K8 C2 s. 1209]] Diseksiyonu daha kolay, kanaması daha azdır ve damardan zengin fasya greft için elverişlidir. [[K8 C2 s. 1209]]</li>
<li>Fasyal eksizyonun bedeli kontur bozukluğu, kalıcı tam duyu kaybı ve lenf damarlarının çıkarılmasına bağlı distal lenfödem olabilir. [[K8 C2 s. 1209]]</li>
</ul>
<p>Açık yatak invaziv enfeksiyona, sıvı, elektrolit ve protein kaybına zemin hazırlar. [[K8 C2 s. 1209]] İdeal örtü otogrefttir. [[K8 C2 s. 1209]] Çok geniş yanıkta otogreft sağlanana kadar allogreft veya deri eşdeğeri kullanılabilir. [[K8 C2 s. 1209]]</p>
<p>Geçici örtü mekanik travmayı, buharlaşmayla su ve ısı kaybını ve bakteri geçişini azaltır. [[K8 C2 s. 1209]] Ağrıyı hafifletmek, epitelizasyonu desteklemek veya geniş greftlerin altında iyileşme sürerken yüzeyi korumak için de kullanılır. [[K8 C2 s. 1209]] Kültür epitel hücreleri ve dermal analoglar dahil ideal deri ikamesi bulunmamıştır. [[K8 C2 s. 1209]]</p>
<h3>Hipotermi neden ağır seyreder?</h3>
<p>İnflamasyon hipotalamik sıcaklık hedefini yükseltir ve bu hedefe ulaşmak için metabolizma hızlanır. [[K8 C2 s. 1209]] Anesteziyle vazodilatasyon ve alkollü saha hazırlığı ısı kaybını artırabilir. [[K8 C2 s. 1209]] Soğuma oksijen gereksinimini ve katabolizmayı daha da yükseltir. [[K8 C2 s. 1209]]</p>
<table class="tbl"><thead><tr><th>Dönem</th><th>Sonuç ve önlem</th></tr></thead><tbody>
<tr><th scope="row">Eksizyon</th><td>Debi düşebilir, aritmi gelişebilir, hipoksik pulmoner vazokonstriksiyon bozulabilir ve hemoglobin ayrışma eğrisi sola kayar. [[K8 C2 s. 1209]] Pıhtılaşma, karaciğer ve böbrek işlevleri ile inotrop yanıtı bozulabilir. [[K8 C2 s. 1209]]</td></tr>
<tr><th scope="row">&lt;36,0 °C</th><td>Ameliyatta bu düzeyde hipotermi daha fazla kan kaybı, yara enfeksiyonu ve akut akciğer hasarıyla ilişkilidir. [[K8 C2 s. 1209]]</td></tr>
<tr><th scope="row">Derlenme</th><td>Hipotermi ilaç atılımını bozabilir ve hipovolemiyi gizleyebilir. [[K8 C2 s. 1209]] Titreme grefti oynatabilir, oksijen tüketimini %500’e kadar artırabilir, kalp ve solunum yükünü ve beslenme gereksinimini değiştirebilir. [[K8 C2 s. 1209]]</td></tr>
<tr><th scope="row">Ortam</th><td>İndüksiyon öncesi odayı ısıtın, nakilde sıcak battaniye kullanın. [[K8 C2 s. 1209]] Kitap yaş ve şiddete göre ameliyathanede genellikle 27–38 °C (80–100 °F) bildirir. [[K8 C2 s. 1209]] Çalışanlara sıcak gelse de hasta için gerekebilir. [[K8 C2 s. 1209]]</td></tr>
<tr><th scope="row">Yüzey</th><td>Isıyı yakından izleyin, gereksiz açıklığı azaltın, baş ve uzuvları plastik veya yalıtkan malzemeyle sarın. [[K8 C2 s. 1209]] Sıcak hava battaniyesi, kan ve sıvı ısıtıcısı ve özellikle etkili olabilen ısıtılmış su şiltesi kullanın. [[K8 C2 s. 1209]] Çocuk daha hızlı ısı kaybeder. [[K8 C2 s. 1209]]</td></tr>
</tbody></table>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-agri">
<h2>Yara kapanırken ağrı ve kaşıntı nasıl değişir?</h2>
<p class="intro">Yeni eksizyon ve donör alan şiddetli ağrı yapabilir, iyileşirken ise kaşıma ince epiteli ve grefti zedeleyerek ağrıyı yeniden artırabilir. [[K8 C2 s. 1210–1211]]</p>
<div class="viz"><div class="viz-head"><h3>Tekrarlayan uyaran, duyarlılaşma ve yeni epitel</h3></div><div data-viz="rs06b_agri"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şemada hareketli noktalar duyusal iletimi gösterir. Sıklıkları ölçüm değeri taşımaz. [[K8 C2 s. 1210–1211]]</p></div>
<p>İstirahatte sürekli ağrıdan çok mobilizasyon ağrısı rahatsız edebilir. [[K8 C2 s. 1210]] Ani sancılar, pansuman, eksizyon, greftleme, fizik tedavi ve damar yolu sırasında eklenen ağrı zamanla kronikleşebilir. [[K8 C2 s. 1210]] Özellikle yara bakımı ve pansumanda hem çocukta hem erişkinde tedavi sıklıkla yetersiz kalır. [[K8 C2 s. 1210]]</p>
<p>Doku ve sinir hasarı inflamasyonu başlatır. [[K8 C2 s. 1210]] Kalsitonin geniyle ilişkili peptit ve P maddesinin fazla üretimiyle NMDA aktivasyonu Aδ ve C liflerini duyarlılaştırabilir. [[K8 C2 s. 1210]] Primer ve sekonder hiperaljeziyle uyaranın etkisi değişir ve sağlam deri bile aşırı hassaslaşabilir. [[K8 C2 s. 1210]]</p>
<p>Enfeksiyon ve inflamasyon eşliğinde tekrarlayan doku travması <a href="#/dersler/fizyoloji/60">ağrı yollarında</a> plastik değişimlere neden olabilir. [[K8 C2 s. 1210]] Omurilik arka boynuzunun aşırı uyarılabilirliği aynı girdiyi güçlendirerek kalıcı ağrıya katkıda bulunabilir. [[K8 C2 s. 1210]]</p>
<h3>YBÜ’ye dönüş</h3>
<p>Ameliyat bitmeden yanık ünitesini arayın, odayı ısıtacak ve ventilatörle infüzyonları hazırlayacak zaman bırakın. [[K8 C2 s. 1209–1210]] Ekstübasyon, güvenli nakil, ekip devri ve analjeziyi birlikte planlayın. [[K8 C2 s. 1209–1210]]</p>
<ul>
<li><strong>Ekstübasyon</strong> — Standart ölçütlere ek olarak hava yolu açıklığını, metabolik durumu, verilen sıvıyı, devam eden kanamayı ve sonraki ameliyatın zamanını değerlendirin. [[K8 C2 s. 1210]] Önceden ventile edilen hastada destek çoğunlukla sürer. [[K8 C2 s. 1210]] Hassas yüz veya boyun greftini ilk günlerde hareketten korumak için de ventilasyon gerekebilir. [[K8 C2 s. 1210]]</li>
<li><strong>Nakil</strong> — Her iki yönde uygun monitör, oksijen, solunum desteği, ısı koruması, yeterli personel, resüsitasyon ilaçları ve kolay erişilen İV yol sağlayın. [[K8 C2 s. 1210]] Mekanik ventilasyonda solunum, izlem ve ilaçlar için en az iki anestezi çalışanı veya bir anestezi çalışanıyla bir uzman gerekir. [[K8 C2 s. 1210]]</li>
<li><strong>Aktarma</strong> — Sedye, yatak ve masa arasında geçerken ajitasyon ve tüp çıkmasını önlemek için yeterli sedasyon ve analjeziyi sürdürün. [[K8 C2 s. 1210]] Dönüşte hasta daha kararsız olabileceğinden monitörlerle solunum ve dolaşım desteğini dikkatle devredin. [[K8 C2 s. 1210]]</li>
<li><strong>İlk saatler</strong> — Pansuman altında kanamayı, hipotermiyi, uyanma deliryumunu ve artan analjezik gereksinimini araştırın. [[K8 C2 s. 1210]] Önceden ısıtılmış odada radyant ısıtıcı, sıvı ısıtıcısı ve sıcak battaniye yararlı olabilir. [[K8 C2 s. 1210]] Deri altına verilen sıvı ve vazopressörlerin geç emilimiyle hipertansiyon ve akciğer ödemi bildirilmiştir. [[K8 C2 s. 1210]]</li>
<li><strong>Dirençli ağrı</strong> — Tolerans geliştiğinde sedatif ve analjezik gereksinimi beklenenin çok üzerine çıkabilir. [[K8 C2 s. 1210]] Opioide yanıtsız görünen sürekli ameliyat sonrası ağrıda yaklaşık <strong>0,25 mg/kg İV ketamin bolusu</strong> bazı olgularda yararlı olmuştur. [[K8 C2 s. 1210]]</li>
</ul>
<h3>Kaygı, yoksunluk ve kaşıntı</h3>
<p>Yetersiz ağrı ve kaygı kontrolü dolaşımı, ventilatör uyumunu, yara iyileşmesini ve ruhsal durumu bozabilir. [[K8 C2 s. 1210]] Korku akut bakımı ve rehabilitasyonu zorlaştırıp yatışı uzatabilir, morbidite ve mortaliteyi artırabilir. [[K8 C2 s. 1210]] Ağır yanıkta yetersiz tedaviyle travma sonrası stres bozukluğu %30’a varan oranlarda bildirilmiştir. [[K8 C2 s. 1210]]</p>
<ul>
<li>Yaşa uygun tutarlı ölçümler yapın. [[K8 C2 s. 1210]] PK ve PD değişkenliğine göre opioid ve diğer analjezikleri kişiselleştirin. [[K8 C2 s. 1210]] Standart protokolde ilaç seçimini, dozu ve artış basamaklarını açıklayın, ekibin tanıdığı sınırlı bir ilaç listesi kullanın ve protokolü sık gözden geçirin. [[K8 C2 s. 1210]]</li>
<li>Akut bakım ve rehabilitasyonda bilişsel davranışçı terapi, dikkat dağıtma, gevşeme, sanal gerçeklik ve hipnoz ek yarar sağlayabilir. [[K8 C2 s. 1210]]</li>
<li>Anestezi uzmanı protokolü geliştirebilir, farklı disiplinleri koordine edebilir ve hasta ile ekibi eğitebilir. [[K8 C2 s. 1210–1211]] Uzman vizitleri ve yerinde eğitimlerle ağrı ölçümü, kontrolü, ilaçlar ve yan etkilerin ele alınması analjeziyi iyileştirebilir. [[K8 C2 s. 1210–1211]]</li>
<li>Yara kapandıkça gereksinim azalır. [[K8 C2 s. 1211]] Analjezi ve kaygı kontrolünü sürdürüp yoksunluğu önlemek için opioid ve diğer sedatifleri kademeli azaltın. [[K8 C2 s. 1211]] Opioid infüzyonu sürerken de güvenli ekstübasyon mümkün olabilir. [[K8 C2 s. 1211]]</li>
</ul>
<p>Ağrıya kaşıntı eşlik edebilir ve iyileşme sırasında kaşıntı sık bir sorun haline gelir. [[K8 C2 s. 1210–1211]] Uykuyu ve günlük işleri bozabilir. [[K8 C2 s. 1210–1211]] Opioidler, sıcak, hareket ve stres tetikleyebilir veya ağırlaştırabilir. [[K8 C2 s. 1210–1211]] Çoğu kez giderek azalır ancak tam iyileşmeden sonra da sürebilir. [[K8 C2 s. 1210–1211]]</p>
<p>Nemlendirici losyon, bol giysiler ve sistemik antihistaminikler kullanılabilir. [[K8 C2 s. 1211]] Gabapentin ve pregabalin de rahatlama sağlayabilir. [[K8 C2 s. 1211]]</p>
<p>Resüsitasyon, yara kapatma, enfeksiyon ve inhalasyon tedavisindeki ilerlemelere rağmen büyük yanık neredeyse tüm organları etkiler ve ciddi ölüm riski taşır. [[K8 C2 s. 1211]] Gelişmiş ülkelerde olgu sıklığının düşmesi klinik deneyimi sınırladığından ilk hava yolu müdahalesinden yoğun bakım ve ağrı yönetimine kadar eğitim önemini korur. [[K8 C2 s. 1211]]</p>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-p1">
<h2>Part I · Doğru veya yanlış</h2>
<p>Her önermeyi bağımsız değerlendirin, ardından gerekçeyi kontrol edin.</p>
<div data-viz="mtf" data-q="rs06b-1"></div>
<div data-viz="mtf" data-q="rs06b-2"></div>
<div data-viz="mtf" data-q="rs06b-3"></div>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-p2">
<h2>Part II · SOE 4 · Resüsitasyon ve acil tıp</h2>
<div class="note plain"><strong>Vaka açılışı</strong><p>Yüz ve boyun yanığı olan çocukta ağır hava yolu ödemi gelişiyor. [[K8 C2 s. 1203]] Hava yolunu nasıl güvenceye alırsınız ve ameliyat sonrası devri nasıl planlarsınız?</p></div>
<h3>Cevap iskeleti</h3>
<ol>
<li>Stridor, çekilmeler, bilinç ve şok bulgularını değerlendiririm. [[K8 C2 s. 1199]] Ağız açıklığını, çene hareketini ve maske sızdırmazlığını kontrol ederim. [[K8 C2 s. 1202]]</li>
<li>Ventilasyon kuşkuluysa spontan solunumu koruyarak fiberoptik yaklaşımı düşünürüm. [[K8 C2 s. 1202]] Çocukta ketamin seçeneğini ve deneyimli cerrahla zor trakeostomi hazırlığını açıklarım. [[K8 C2 s. 1203]]</li>
<li>Kitaptaki çocukta yoğun şişlik nedeniyle erken trakeostomi uygulanmıştır. [[K8 C2 s. 1203]] Bu olgudan herkes için sabit bir zaman çıkaramam. [[K8 C2 s. 1203]]</li>
<li>Verilen tüm sıvıları, kateter konumunu ve ısı kaybını izlerim. [[K8 C2 s. 1199]] Üniteye haber verip solunum desteği, ısıtma, analjezi ve personeli nakilden önce hazırlarım. [[K8 C2 s. 1210]]</li>
</ol>
<p class="note plain"><strong>Çizin/Anlatın</strong> Erişkin çalışmasında 0,9 mg/kg roküronyum eğrisini yanıksız ve yanıklı gruplar için çizin, ardından yanıkta 1,5 mg/kg eğrisini ekleyin. [[K8 C2 s. 1208]]</p>
<h3>Ek sorular</h3>
<ul><li>Süksinilkolin için 463 günlük gözlem hangi riske dolaylı kanıt sağlar?</li><li>Pansuman bitince çocukta sedasyonu neden yeniden değerlendirirsiniz?</li><li>Donör sahada ağrı azalırken kaşıntı grefti nasıl etkileyebilir?</li></ul>
</section>

<section class="wrap blk ders-sec rs06b-ders" id="rs06b-ozet">
<h2>Özet</h2>
<ul>
<li>Ödem ve kontraktür farklı dönemlerde aynı sorunu yaratabilir, çene ve boyun hareketini yeniden değerlendirin. [[K8 C2 s. 1202]]</li>
<li>Organ akımı, protein bağlanması ve hedef doku yanıtını birlikte düşünün. [[K8 C2 s. 1204]]</li>
<li>Süksinilkolinle hiperkalemi, nondepolarizanlarla gecikmiş blok öne çıkar, hızlı ardışık entübasyonda 1,2–1,5 mg/kg roküronyum önerilmiştir. [[K8 C2 s. 1207]]</li>
<li>Pansumanın gizlediği kanamayı ve geç sıvı emilimini devirde belirtin. [[K8 C2 s. 1210]]</li>
<li>İyileşmede ilaçları kademeli azaltırken kaşıntının uykuyu ve yeni deriyi nasıl etkilediğini sorun. [[K8 C2 s. 1211]]</li>
</ul>
<div data-viz="tamam" data-modul="resus" data-bolum="06b"></div>
<nav class="ders-gec" aria-label="Dersler arasında">
<a href="#/dersler/resus/06a">← Yanık patofizyolojisi, inhalasyon/bronkoskopi, Lund–Browder/sıvı hedefleri ve özel yanıklar (elektrik, HF asit, SJS/TEN)</a>
<a href="#/dersler/resus">İçindekiler →</a>
</nav>
</section>`
};
