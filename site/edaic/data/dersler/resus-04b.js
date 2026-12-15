VERI.sorular = VERI.sorular || {};
VERI.sorular['rs04b-1'] = {
  no: 1, kok: 'Kimyasal maruziyette hava yolu ve toksidrom', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K8 C2 s. 622–623]]',
  onermeler: [
    { t: 'Bir vezikanın yol açtığı epitel dökülmesi glottis görünümünü etkilemez.', d: false, n: 'Dökülen epitel ve nekrotik doku glottisi gizleyebilir. [[K8 C2 s. 622]]' },
    { t: 'Kolinerjik tabloda sekresyon ve bronkospazm girişimi güçleştirebilir.', d: true, n: 'İki etki de hava yolu açıklığını tehdit eder. [[K8 C2 s. 623]]' },
    { t: 'Siyanürde doku hipoksisini açıklayan esas mekanizma bronş salgısı artışıdır.', d: false, n: 'Siyanür hücresel oksijen kullanımını bozar. [[K8 C2 s. 622]]' },
    { t: 'Pulmoner ajanlara maruziyet akut solunum sıkıntısı sendromunu taklit edebilir.', d: true, n: 'Sıvı geçişi ve inflamasyon gaz değişimini bozar. [[K8 C2 s. 623]]' },
    { t: 'Miyozis, Tablo 68.3’ün hafif bulgular sütunundadır.', d: false, n: 'Miyozis ağır bulgular arasında sayılır. [[K8 C2 s. 623]]' },
  ],
};
VERI.sorular['rs04b-2'] = {
  no: 2, kok: 'KBRN alanında koruma ve değerlendirme', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K8 C2 s. 623–626]]',
  onermeler: [
    { t: 'A ve B düzeylerinde pozitif basınçlı bağımsız solunum cihazı bulunur.', d: true, n: 'Bu iki düzeyde solunum cihazı ortaktır. [[K8 C2 s. 625]]' },
    { t: 'Miller’in Tablo 68.7’sinde C düzeyi için tam yüz maskeli hava temizleyici solunum cihazı belirtilir.', d: true, n: 'Bu düzeyde yüzün tümünü örten hava temizleyici solunum cihazı yer alır. [[K8 C2 s. 625]]' },
    { t: 'D düzeyi kimyasala özgü deri koruması sağlar.', d: false, n: 'Normal iş giysisi özel deri koruması sağlamaz. [[K8 C2 s. 625]]' },
    { t: 'Ağır radyasyon maruziyetinde kusma hava yolunu korumak için entübasyon gerektirebilir.', d: true, n: 'Acil girişim seyrek olsa da belirgin bulantı ve kusma kararı değiştirebilir. [[K8 C2 s. 623]]' },
    { t: 'Toksikoloji ileri yaşam desteği (TOKİYD) değerlendirmesi ilaçları ve çevreyi kapsar.', d: true, n: 'İkinci D ilaçları, son E çevreyi temsil eder. [[K8 C2 s. 626]]' },
  ],
};
VERI.sorular['rs04b-3'] = {
  no: 3, kok: 'Yüksek bulaşıcılıkta girişim ve izlem', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K8 C2 s. 627–632]]',
  onermeler: [
    { t: 'Ebola’da yalnızca hemodinamik izlem gereksinimi santral kateter için yeterlidir.', d: false, n: 'Kitap kateteri kritik damar erişimi gereksinimiyle sınırlar. [[K8 C2 s. 631]]' },
    { t: 'SARS’ta 45–64 yaş grubundaki mortalite Tablo 68.8’de %6’dır.', d: false, n: 'Bu grupta oran %15, 24–44 yaşta %6’dır. [[K8 C2 s. 627]]' },
    { t: 'İnfluenza şüphesinde bronkoskopi aerosol oluşturabilir.', d: true, n: 'İşlem sırasında ek solunum koruması düşünülür. [[K8 C2 s. 627]]' },
    { t: 'Ebola bakımında KKE çıkarılırken gözetmen yalnızca denetim yapmalıdır.', d: true, n: 'Çıkarma sırasında fark edilmeyen kirlenme riski özel gözetim gerektirir. [[K8 C2 s. 632]]' },
    { t: 'Ebola’da femoral arter hattından kaçınma gerekçelerinden biri dışkıyla kirlenmedir.', d: true, n: 'Olanak varsa üst ekstremite seçilir. [[K8 C2 s. 632]]' },
  ],
};
SAYFALAR['dersler/resus/04b'] = {
  grup: 'dersler', eyebrow: 'Resüsitasyon · Bölüm 4 · Ders 04b · Miller ek',
  baslik: 'KBRN tehditleri (sinir gazları, vezikan, radyolojik/biyolojik), dekontaminasyon, KKE ve yüksek bulaşıcılıklı pandemiler',
  lede: 'Hastaya güvenle yaklaşmak için önce hangi önlemler gerekir? Hava yolu girişimini zorlaştıran bulgular ve ekibin maruziyet riski kararınızı nasıl değiştirir?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste"><button type="button" data-scroll="rs04b-alan"><span>01</span>Saha</button>
<button type="button" data-scroll="rs04b-vezikan"><span>02</span>Vezikan</button>
<button type="button" data-scroll="rs04b-brons"><span>03</span>Toksidrom</button>
<button type="button" data-scroll="rs04b-biyo"><span>04</span>Biyolojik tablo</button>
<button type="button" data-scroll="rs04b-isin"><span>05</span>Radyasyon</button>
<button type="button" data-scroll="rs04b-duzey"><span>06</span>A–D düzeyleri</button>
<button type="button" data-scroll="rs04b-destek"><span>07</span>Dekontaminasyon</button>
<button type="button" data-scroll="rs04b-grip"><span>08</span>İnfluenza</button>
<button type="button" data-scroll="rs04b-sars"><span>09</span>SARS ve MERS</button>
<button type="button" data-scroll="rs04b-ebola"><span>10</span>Ebola</button>
<button type="button" data-scroll="rs04b-seri"><span>11</span>Hasta serisi</button>
<button type="button" data-scroll="rs04b-unite"><span>12</span>Yalıtım</button>
<button type="button" data-scroll="rs04b-kke"><span>13</span>Ebola’da KKE</button>
<button type="button" data-scroll="rs04b-p1"><span>14</span>Part I</button>
<button type="button" data-scroll="rs04b-p2"><span>15</span>Part II</button>
<button type="button" data-scroll="rs04b-ozet"><span>16</span>Özet</button></nav>
<section class="wrap blk ders-sec" id="rs04b-alan"><h2>İlk karar kimin güvenliğini ilgilendirir?</h2>
<p class="intro">Kimyasal, biyolojik, radyolojik veya nükleer (KBRN) olayda ilk hedef, yardım edenlerin de yaralanmasını önlemektir. [[K8 C2 s. 624]] Tehlike başlangıçta belirsizse kalıcı olduğunu ve bakım bölgeleri arasında taşınabileceğini varsayın. [[K8 C2 s. 625]]</p>
<div class="viz"><div class="viz-head"><h3>Olay yerinden ameliyathaneye</h3></div><div data-viz="rs04b_alan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şemada sıcak alan olay yerini, ılık alan arındırma bölgesini, soğuk alan güvenli bölgeyi gösterir. [[K8 C2 s. 624–626]]</p></div>
<p>KBRN olayları farklı kurumların birlikte çalışmasını gerektiren acil durumlardır. [[K8 C2 s. 623]] KBRN olayı kasıtlı olabilir, insan hatasından kaynaklanabilir ya da bir doğal afetin doğrudan veya dolaylı sonucu olabilir. [[K8 C2 s. 624]] Endüstride kullanılan toksik kimyasallar, biyolojik maddeler ve radyolojik malzemeler de bu değerlendirmenin parçasıdır. [[K8 C2 s. 622–624]]</p>
<h3>Yerel yardım talebi nasıl ilerler?</h3>
<p>Miller, askeri sağlık ekiplerinin kullandığı görev dağılımını ve standart çalışma usullerini sivil hazırlığa örnek gösterir. [[K8 C2 s. 618]] Bu modelde ilk müdahale, uzman desteği ve temel hizmetlerin sürdürülmesi ortak bir komuta altında yürütülür. [[K8 C2 s. 619–620]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>ABD örneği</th><th>Eşgüdüm sorumluluğu</th></tr></thead><tbody>
<tr><td>Ülke içi olay</td><td>Yerel ilk müdahale birimi sahaya yanıt verir. [[K8 C2 s. 620]] Federal düzeyde İç Güvenlik veya Savunma Bakanlığı liderlik edebilir. [[K8 C2 s. 619]]</td></tr>
<tr><td>Askeri tesis</td><td>Savunma Bakanlığı ilk müdahaleyi ve gereken ek desteği kendi yapısı içinde koordine eder. [[K8 C2 s. 619–620]]</td></tr>
<tr><td>Uluslararası yanıt</td><td>Dışişleri veya Savunma Bakanlığı liderlik edebilir. [[K8 C2 s. 619]] Ortak ülkelerin ekipleriyle komuta kademeleri arasındaki iletişim korunur. [[K8 C2 s. 619]]</td></tr>
</tbody></table></div>
<h3>Olayı yöneten ekip</h3>
<ul><li>Önce çalışanların güvenliğini sağlayın, koruyucu donanımı belirleyin, komuta sorumluluğunu ve saha genelindeki haberleşmeyi kurun. [[K8 C2 s. 625]]</li>
<li>Olay yöneticisi mevcut kaynakları dağıtır ve ekiplerin çalışmalarını yönlendirir. [[K8 C2 s. 625]] Yerel ilk müdahale ekibi gereksinimlerini üst kademelere iletir, destek ilgili yetkililerle eşgüdüm içinde sahaya ulaşır. [[K8 C2 s. 619–620]]</li>
<li>Miller’in ABD örneğinde yerel, eyalet ve federal birimler ile sivil kuruluşlar birlikte çalışır. [[K8 C2 s. 620]] Savunma birimlerinin yerel müdahaleye katkısı federal desteğin bir parçasıdır. [[K8 C2 s. 620]]</li>
<li>Olay yerinin gözetimi, dekontaminasyon ve temel hizmetlerin sürdürülmesi eşzamanlı yürür. [[K8 C2 s. 619]] Gerektiğinde sorumluluğu uygun makama hızla devredin ve aksayan hizmetleri yeniden başlatın. [[K8 C2 s. 619]]</li>
</ul>
<p>Sivil hastaneyi saatlerce tümüyle kapatıp tatbikat yapmak güçtür. [[K8 C2 s. 624–625]] Amerikan Anestezistler Derneğinin protokollerini etkin kullanabilmek için ekiplerin düzenli uygulama yapması gerekir. [[K8 C2 s. 624]] Yetersiz eğitim karışıklığı ve yorgunluğu artırır. [[K8 C2 s. 624]]</p>
<div class="note">Tokyo’daki toplu zehirlenme deneyimi, tehlikeli madde eğitimi, olay kontrolü, korunma, personel dekontaminasyonu ve erken resüsitasyon eksiklerinin ek kayıplara yol açabildiğini gösterdi. [[K8 C2 s. 621–622]]</div>
<p>Anestezist ameliyathaneyi güvenli bakıma hazır tutarken hastalar yoğun bakıma veya ameliyathaneye ulaşmadan da triyaja katılır. [[K8 C2 s. 626]] Saha resüsitasyonu ve devam eden yaşam desteği de anestezistin görevleri arasındadır. [[K8 C2 s. 618]] Genel triyajı ve hastane olay komutasını <a href="#/dersler/resus/04a">önceki derste</a> gözden geçirin.</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-vezikan"><h2>Göz, deri ve trakeayı birlikte inceleyin</h2>
<p class="intro">Vezikanlar kabarcık oluşturan kimyasallardır. [[K8 C2 s. 622]] Göz ve mukozadaki yaralanmaya solunum epiteli hasarı eşlik edebilir. [[K8 C2 s. 621–622]]</p>
<div class="viz"><div class="viz-head"><h3>Yüzey hasarının iki görünümü</h3></div><div data-viz="rs04b_vezikan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik gösterim · Deri yüzeyi ile hava yolu kesitini karşılaştırın. [[K8 C2 s. 621–622]]</p></div>
<p>Hardal gazına bağlı tabloda deri, göz ve akciğer bulgularının başlaması yaklaşık 4–6 saati bulabilir. [[K8 C2 s. 622]] Tablo 68.2, yakıcı etkinin yanında alkilleme, DNA hasarı ve kemik iliği baskılanmasını da belirtir. [[K8 C2 s. 622]] Etkinin ağırlığı maddenin niteliğine, maruziyetin yoğunluk ve süresine ve hava koşullarına bağlıdır. [[K8 C2 s. 622]]</p>
<h3>Entübasyonu ne güçleştirir?</h3>
<p>Dökülen epitel ve nekrotik doku glottisi örtebilir. [[K8 C2 s. 622]] Böyle bir hava yolunda anatomik yapıların seçilmesi ve hava yolunun güvenceye alınması güçleşebilir. [[K8 C2 s. 622]] Şekil 68.13–15’teki trakea hasarı, göz yaralanması ve deri vezikülleri aynı maruziyetin farklı yüzleridir. [[K8 C2 s. 621]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-brons"><h2>Solunum sıkıntısının mekanizmasını ayırın</h2>
<p class="intro">Kimyasal maruziyet sonrasında solunum güçlüğü sekresyonla tıkanmadan, bronkospazmdan, sıvı geçişinden veya hücrelerin oksijen kullanamamasından kaynaklanabilir. [[K8 C2 s. 622–623]]</p>
<div class="viz"><div class="viz-head"><h3>Bronş lümeni ve akciğer</h3></div><div data-viz="rs04b_brons"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik gösterim · Bronş kesitindeki değişimi solunum ağacındaki dağılımla eşleştirin. [[K8 C2 s. 622–623]]</p></div>
<h3>Kolinerjik tablo</h3>
<p>Sinir gazlarına bağlı asetilkolinesteraz inhibisyonu muskarinik ve nikotinik reseptörlerin çevresinde asetilkolin birikimine neden olur. [[K8 C2 s. 622]] <a href="#/dersler/farmakoloji/12a">Nöromüsküler kavşaktaki iletimi</a> bu mekanizmayla ilişkilendirin. [[K8 C2 s. 622]]</p>
<p>Miyozis, baş ağrısı ve bulantıya boğulma hissi, solunum sıkıntısı ve konvülsiyonlar eşlik edebilir. [[K8 C2 s. 622]] Maruziyet yoğunlaştıkça klinik kötüleşme hızlanabilir ve kalp durabilir. [[K8 C2 s. 623]]</p>
<div class="note">Bol sekresyon ve ağır bronkospazm hava yolu girişimini engelleyebilir. [[K8 C2 s. 623]] Miller bu kolinerjik tabloda girişim öncesi atropin verilmesini belirtir. [[K8 C2 s. 623]] Bu bölümde atropin dozu belirtilmez. [[K8 C2 s. 623]]</div>
<h3>Başlangıç zamanı nasıl yorumlanır?</h3>
<p>Tablo 68.2’deki iki antikolinesteraz örneğinden biri için başlangıç dakikalar içinde, diğeri için 30 dk’dan kısa olarak verilir. [[K8 C2 s. 622]] Aynı tabloda vezikan hasarının ortaya çıkışı saatlerle ifade edilir. [[K8 C2 s. 622]] Bu nedenle zaman bilgisini göz, salgı, kas ve solunum bulgularıyla birlikte değerlendirin. [[K8 C2 s. 622–623]]</p>
<h3>Aynı yakınma, farklı hedef</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Klinik örüntü</th><th>Beklenen bulgu ve yaklaşım</th></tr></thead><tbody>
<tr><td>Siyanür</td><td>Siyanürde hücresel oksijen kullanımı bozulur ve doku hipoksisi gelişir. [[K8 C2 s. 622]] Dakikalar içinde solunum felci görülebilir. [[K8 C2 s. 622]]</td></tr>
<tr><td>Pulmoner ajan</td><td>Küçük hava yollarına sıvı geçebilir, daha ağır maruziyette büyük hava yollarında yaygın tahriş ve kuruma olabilir. [[K8 C2 s. 623]] Gaz değişimindeki bozulma ölümcül olabilir. [[K8 C2 s. 623]]</td></tr>
<tr><td>İrritan</td><td>Kısa süreli ağrı, göz yaşarması veya kusma ön plandadır. [[K8 C2 s. 623]] Birçok irritan çeşitli enzimleri baskılar ve bradikinin salınımını artırır. [[K8 C2 s. 623]] Genellikle kişiyi ortamdan uzaklaştırmak ve gözleri yıkamak yeterlidir. [[K8 C2 s. 623]]</td></tr>
</tbody></table></div>
<p>Hızlı ve yüzeyel solunum, ağrılı öksürük ve siyanoz, akciğerde sıvı birikimiyle oksijenlenmenin bozulduğunu düşündürür. [[K8 C2 s. 623]] Tahriş, inflamasyon ve sıvı geçişi <a href="#/dersler/yogun/04a">akut solunum sıkıntısı sendromuna</a> benzer bir tablo oluşturabilir. [[K8 C2 s. 623]]</p>
<h3>Triyajda ağırlık işaretleri</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tablo 68.3</th><th>Birlikte aranacak bulgular</th></tr></thead><tbody>
<tr><td>Hafif grupta sayılanlar</td><td>Burun akıntısı, ani şiddetli baş ağrısı, salya, bulanık görme, göğüs ağrısı, nefes almada güçlük, terleme, kas seğirmesi veya kramp, mide krampı ve bulantı. [[K8 C2 s. 623]]</td></tr>
<tr><td>Ağır grupta sayılanlar</td><td>Ani konfüzyon, hırıltılı veya yaygın solunum güçlüğü, miyozis, ağrılı ve yaşaran gözler, ani şiddetli kusma, belirgin kas seğirmesi veya nöbet, idrar ve dışkı kaçırma. [[K8 C2 s. 623]]</td></tr>
</tbody></table></div>
<p>Solunum güçlüğü her iki sütunda da yer alır. [[K8 C2 s. 623]] Bazı bulgular ağır sıcak çarpmasıyla karışabilir. [[K8 C2 s. 623]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-biyo"><h2>Ateşten solunum felcine</h2>
<p class="intro">Biyolojik tehlike canlı bir organizmadan, virüsten ya da toksinden kaynaklanabilir. [[K8 C2 s. 623]] Başlangıç belirtileri silik ve özgüllükten uzak olabilir. [[K8 C2 s. 623]]</p>
<div class="viz"><div class="viz-head"><h3>Belirtiler ne zaman başlıyor?</h3></div><div data-viz="rs04b_biyo"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik gösterim · Başlangıç aralığını seçin ve hangi klinik bulgunun öne çıktığını inceleyin. [[K8 C2 s. 624]]</p></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tablo 68.4</th><th>Klinik seyir</th></tr></thead><tbody>
<tr><td>Şarbon<br><i>Bacillus anthracis</i></td><td>1–5 gün içinde ateş, titreme, baş ağrısı ve kas ağrısı görülebilir. [[K8 C2 s. 624]]</td></tr>
<tr><td>Veba<br><i>Yersinia pestis</i></td><td>2–3 gün içinde ateş, baş ağrısı ve taşikardiyle başlayabilir. [[K8 C2 s. 624]] Ardından pnömoni, deri ve mukoza kanamaları gelişebilir. [[K8 C2 s. 624]] Tedavisiz pnömonik vebada ölüm oranı %100’e yaklaşırken erken tedaviyle %5’e kadar düşebilir. [[K8 C2 s. 624]]</td></tr>
<tr><td>Tularemi<br><i>Francisella tularensis</i></td><td>3–5 gün içinde ateş, titreme, baş ağrısı ve miyalji görülebilir. [[K8 C2 s. 624]] Tablo 68.4 tedavisiz olgularda %30–60, tedaviyle %1’e kadar düşebilen ölüm oranları bildirir ancak klinik alt tipi belirtmez. [[K8 C2 s. 624]]</td></tr>
<tr><td>Botulizm<br><i>Clostridium botulinum</i></td><td>2–26 saatte başlayan ileri halsizlik, bulantı, baş ve bağırsak ağrısını ölümcül olabilen solunum felci izleyebilir. [[K8 C2 s. 624]]</td></tr>
</tbody></table></div>
<h3>Etken kesinleşmeden korunma</h3>
<p>Klinik kuşku yüksekse ilk müdahale ve sağlık ekiplerinin korunmasını geciktirmeyin. [[K8 C2 s. 623]] Fiziksel bariyerler ve kişisel koruyucu ekipman (KKE) birincil önlemlerdir. [[K8 C2 s. 623]] Bazı etkenlere karşı ekip üyeleri aşılanabilir ancak hiçbir aşının %100 koruyacağını varsaymayın. [[K8 C2 s. 623–624]]</p>
<p>Bağışıklığı baskılanmış veya nötropenik hastalarda steril tekniğe özellikle dikkat edin. [[K8 C2 s. 624]] Belirsizlikte enfeksiyon hastalıkları uzmanlarına, Hastalık Kontrol ve Önleme Merkezlerine (CDC) ya da Dünya Sağlık Örgütüne (DSÖ) danışın. [[K8 C2 s. 624]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-isin"><h2>İyonlaştırıcı radyasyondan sonra hava yolu</h2>
<p class="intro">İyonlaştırıcı radyasyona ağır maruziyette bile acil hava yolu girişimi seyrektir. [[K8 C2 s. 623]] Belirgin bulantı ve kusma hava yolu koruması için entübasyonu gerekli kılabilir. [[K8 C2 s. 623]]</p>
<div class="viz"><div class="viz-head"><h3>Destek gereksinimi ve aspirasyon riski</h3></div><div data-viz="rs04b_isin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik gösterim · Kusmanın hava yolu kararına etkisini inceleyin. [[K8 C2 s. 623]]</p></div>
<p>Radyolojik tehlike elektromanyetik ışımadan veya parçacıklardan kaynaklanabilir. [[K8 C2 s. 623]] Nötronlar, gama ışınları, alfa ve beta parçacıkları iyonlaşma yoluyla hasara neden olabilir. [[K8 C2 s. 623]] Nükleer olayın erken döneminde patlama travması, sonrasında radyoaktif kalıntılara bağlı kısa ve uzun süreli hasar görülebilir. [[K8 C2 s. 623]]</p>
<ul><li>Yüksek doz maruziyette hematolojik, gastrointestinal, nörolojik, kardiyovasküler ve dermatolojik sistemlere yönelik destek planlayın. [[K8 C2 s. 623]]</li>
<li>Beynin radyasyona maruz kalması birincil, ikincil veya üçüncül merkezi sinir sistemi sorunlarına yol açabilir. [[K8 C2 s. 624]]</li>
<li>Kitap, iyonlaştırıcı radyasyona maruz kalanların bakım ekibi için oluşturduğu riski kimyasal veya biyolojik olaylara göre daha düşük değerlendirir. [[K8 C2 s. 624]] Güvenli alanlara kontamine girişleri yine de önleyin. [[K8 C2 s. 624]]</li>
</ul>
<aside class="note plain"><b>Atlas notu.</b> Kitap genel arındırma kuralını verir. [[K8 C2 s. 624–625]] Yalnızca ışınlanmış kişide arındırma gerekmez, ancak dış yüzeyde radyoaktif madde varsa dış giysileri dikkatle çıkarın ve deriyi ılık su ve sabunla ovalamadan yıkayın.</aside>
</section>
<section class="wrap blk ders-sec" id="rs04b-duzey"><h2>KKE düzeyini kim seçer?</h2>
<p class="intro">Komuta sorumlusu sağlık, kurtarma ve destek ekiplerinin korunma düzeyini belirler ve ekipmanı sağlar. [[K8 C2 s. 625]] Başlangıçta belirsizlik varsa daha yüksek koruma seçmek avantajlı olabilir. [[K8 C2 s. 625]]</p>
<div class="viz"><div class="viz-head"><h3>Solunum koruması ve giysi bağlantıları</h3></div><div data-viz="rs04b_duzey"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik gösterim · Solunum cihazını, eldiven katlarını ve bağlantıların yalıtımını karşılaştırın. [[K8 C2 s. 625]]</p></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Düzey</th><th>Miller’deki asgari donanım</th></tr></thead><tbody>
<tr><td>A</td><td>Pozitif basınçlı bağımsız solunum cihazı (BSC) ve vücudu tümüyle kapatan, kimyasallara dayanıklı giysi kullanılır. [[K8 C2 s. 625]] Kimyasala dayanıklı çift eldiven ve botların giysiyle birleşim yerleri hava geçirmez olmalıdır. [[K8 C2 s. 625]]</td></tr>
<tr><td>B</td><td>Pozitif basınçlı BSC ile kimyasala dayanıklı uzun kollu giysi, çift eldiven ve bot gerekir. [[K8 C2 s. 625]]</td></tr>
<tr><td>C</td><td>Tam yüz hava temizleyici solunum cihazına kimyasala dayanıklı giysi, dış eldiven ve bot eşlik eder. [[K8 C2 s. 625]]</td></tr>
<tr><td>D</td><td>Olağan iş giysisi özel bir solunum veya deri koruması sağlamaz. [[K8 C2 s. 625]]</td></tr>
</tbody></table></div>
<h3>Koruma düzeyini yeniden değerlendirme</h3>
<p>Kitaptaki sınıflama ABD Çevre Koruma Ajansının tehlikeli atık ve acil müdahale yaklaşımından uyarlanmıştır. [[K8 C2 s. 625]] Olayın başında hangi koruma düzeyinin yeterli olacağını belirlemek güç olabilir. [[K8 C2 s. 625]] Özellikle arama, kurtarma ve arındırma ekipleri işe başlarken donanımın hazır olması gerekir. [[K8 C2 s. 625]]</p>
<h3>Sahada el becerisi</h3>
<p>Miller’in aktardığı ABD saha yaklaşımında C düzeyi hastayla temasa, temel yaşam desteğine ve antidot uygulamasına yetecek dokunma duyusunu korur. [[K8 C2 s. 625]] Miller, entübasyon, vücut sıvılarına maruziyet veya hava yoluyla bulaş riski için bu sınıflamada en az C düzeyini tarif eder. [[K8 C2 s. 625]]</p>
<aside class="note plain"><b>Atlas notu.</b> Kitaptaki asgari düzey, tehlikesi bilinmeyen ortama giriş izni vermez. [[K8 C2 s. 625]] OSHA’ya göre C düzeyi için havadaki maddeler tanımlanmış, yoğunlukları ölçülmüş ve uygun filtreli solunum cihazının kullanım koşulları sağlanmış olmalıdır.</aside>
<p>Olay yöneticisi saha koşulları değiştikçe korumayı artırabilir veya azaltabilir. [[K8 C2 s. 625]] Anestezist, farklı maske ve giysilerle çalışmayı ve dekontaminasyon uygulamalarını önceden öğrenmelidir. [[K8 C2 s. 625]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-destek"><h2>Arındırma alanında yaşam desteği</h2>
<p class="intro">Arındırma bölgesinde erken yaşam desteği kritik önem taşır. [[K8 C2 s. 625]] Ağır yaralıların tümü hemen ameliyathaneye alınamayacağından stabilizasyon sahada başlar. [[K8 C2 s. 626]]</p>
<div class="viz"><div class="viz-head"><h3>Triyaj, örnek alma ve izlem</h3></div><div data-viz="rs04b_destek"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik gösterim · Triyajdan ağır yaralının incelemelerine geçin. [[K8 C2 s. 625–626]]</p></div>
<h3>Kirli girişten güvenli alana</h3>
<ul><li>Olay yerini çevreleyin, kalabalığı ve girişleri kontrol edin. [[K8 C2 s. 626]] Yaralıyı değerlendirecek ekipte önce korunmayı sağlayın. [[K8 C2 s. 625]]</li>
<li>Triyaj, toksikoloji ileri yaşam desteği (TOKİYD), uygun antidot ve diğer ilaç desteğini arındırma alanında düzenleyin. [[K8 C2 s. 625]]</li>
<li>Ameliyathaneye nakilden önce olay alanının ve hastanın dekontaminasyonunu sağlayın. [[K8 C2 s. 624]] Arındırma sonrasında stabilizasyon için ileri yaşam desteği ve ileri travma yaşam desteğini sürdürün. [[K8 C2 s. 624]]</li>
<li>Anestezist, acil veya yoğun bakım hemşiresi ve solunum terapistinden oluşan hareketli bir ekip triyajda kritik hastalara destek verebilir. [[K8 C2 s. 626]]</li>
</ul>
<h3>TOKİYD ile değerlendirme</h3>
<p><b>ABCDDEE</b> sırasını kullanın. [[K8 C2 s. 626]] Kitapta 1996’da tanımlandığı belirtilen yaklaşım, temel, ileri kardiyak ve ileri travma yaşam desteğini toksik maruziyete uyarlar. [[K8 C2 s. 625]] Sahada ve hastanede aynı değerlendirme başlıkları kullanılır. [[K8 C2 s. 625–626]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Sıra</th><th>Değerlendirme</th></tr></thead><tbody>
<tr><td>A · B · C</td><td>Hava yolu, solunum ve dolaşım. [[K8 C2 s. 626]]</td></tr>
<tr><td>D · D</td><td>Nörolojik işlev kaybı ve ilaçlar. [[K8 C2 s. 626]]</td></tr>
<tr><td>E · E</td><td>Maruziyet ve çevre. [[K8 C2 s. 626]]</td></tr>
</tbody></table></div>
<h3>Etkeni bilinmeyen ağır yaralı</h3>
<ul><li>Üre ve elektrolitler, arter kan gazı, glukoz, laktat, kalsiyum, fosfor ve magnezyum ölçümlerini isteyin. [[K8 C2 s. 625]]</li>
<li>Tam kan sayımıyla birlikte pıhtılaşma bozukluklarını araştırın ve idrar incelemesi yapın. [[K8 C2 s. 625]]</li>
<li>Elektrokardiyogram (EKG) ve akciğer grafisi çekin. [[K8 C2 s. 625]]</li>
<li>İleri inceleme için idrar ve kan örneklerini ayırın. [[K8 C2 s. 625]] Personelin korunması için bütün kan örneklerini güvenli bir yerde saklayın. [[K8 C2 s. 625]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="rs04b-grip"><h2>Pandemi hazırlığında işlem riski</h2>
<p class="intro">İnfluenza A pandemisi planlanırken hem hastadan hastaya hem hastadan çalışana bulaşı azaltmak gerekir. [[K8 C2 s. 627]] Hava yolu girişimi yapılacaksa işlem sırasında oluşabilecek aerosolleri ayrıca değerlendirin. [[K8 C2 s. 627]]</p>
<div class="viz"><div class="viz-head"><h3>Damlacık ile aerosol arasındaki fark</h3></div><div data-viz="rs04b_grip"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik gösterim · Rutin yakın bakım ile aerosol oluşturabilen girişimi karşılaştırın. [[K8 C2 s. 627]]</p></div>
<h3>Yeni salgına hazırlık</h3>
<p>Çiçek hastalığı örneğinde dünya çapında aşılama eradikasyonu mümkün kılmıştır. [[K8 C2 s. 626]] Kitap çiçek, çocuk felci ve kızamığı insanı hedefleyen eradikasyon girişimlerine örnek verir. [[K8 C2 s. 626]] Miller yeni bir pandeminin hayvandan insana bulaşla başlayabileceğini vurgular. [[K8 C2 s. 626]]</p>
<p>İnfluenza A’nın yüzey proteinlerinde büyük değişiklik olması antijenik kayma olarak adlandırılır. [[K8 C2 s. 626]] Toplumun mevcut bağışıklığı düşükse ve insanlar arasındaki bulaş sürerse pandemi gelişebilir. [[K8 C2 s. 626]] Kitap son 300 yılda en az 10 influenza A pandemisinden söz eder. [[K8 C2 s. 626]]</p>
<div class="note">1918–1919 H1N1, 1957 H2N2, 1968 H3N2 ve 2009 H1N1 deneyimleri, toplu bakım gereksinimine ve klinik hazırlığa dikkat çeker. [[K8 C2 s. 626–627]]</div>
<p>2009 H1N1 pandemisinde ABD’de bir yılda 60 milyondan fazla olgu görülmesi, klinik hazırlığın yalnız ölüm sayısına göre planlanamayacağını gösterir. [[K8 C2 s. 626]] Salgın sırasında anestezistin görevi hava yolunu yönetmeyi, yoğun bakım desteği vermeyi ve ekibin maruziyetini sınırlamayı kapsar. [[K8 C2 s. 626–627]]</p>
<h3>Yakın bakım ve nakil</h3>
<ul><li>Doğal bulaşın ağırlıkla kısa mesafede damlacık ve temasla gerçekleştiği düşünülür. [[K8 C2 s. 627]] Konuşma, öksürük, hapşırık, aspirasyon veya bronkoskopi sırasında büyük damlacıklar oluşabilir. [[K8 C2 s. 627]]</li>
<li>Büyük damlacıklar havada asılı kalmadığından yalnız bu mekanizma için özel hava akımı gerekmez. [[K8 C2 s. 627]] Hava yoluyla bulaşın hangi koşullarda ortaya çıkabileceği tam bilinmez. [[K8 C2 s. 627]]</li>
<li>Standart önlemlere el hijyeni, eldiven ve önlük dahildir. [[K8 C2 s. 630]] Miller, influenza, ağır akut solunum sendromu (SARS) ve Orta Doğu solunum sendromu (MERS) için şüpheli veya doğrulanmış olgularda damlacık önlemlerini de belirtir. [[K8 C2 s. 630]]</li>
<li>İnfluenza şüpheli hastanın odasına girerken en az yüz maskesi takın. [[K8 C2 s. 630–631]] Bu kural ameliyat öncesi bekleme alanında ve anestezi sonrası bakım ünitesinde de geçerlidir. [[K8 C2 s. 630–631]]</li>
<li>Tıbben uygunsa hastane içi nakilde hastaya maske takın ve ameliyathaneye gidiş dönüşü de bu plana katın. [[K8 C2 s. 631]]</li>
</ul>
<aside class="note plain"><b>Atlas notu.</b> Kitabın ortak damlacık önerisi MERS için tek başına yetersizdir. [[K8 C2 s. 630]] CDC, şüpheli veya doğrulanmış MERS olgularında standart önlemlere temas ve hava yolu önlemlerinin eklenmesini, göz koruması ve en az N95 düzeyinde solunum koruması kullanılmasını önerir.</aside>
<h3>Aerosol oluşturabilen işlemler</h3>
<p>Entübasyon ve bronkoskopide aerosol oluşabilir. [[K8 C2 s. 627]] Miller sınırlı veriler ışığında bu işlemlerde hava yoluyla bulaşa yönelik önlemleri ve N95 gibi daha yüksek korumayı akılcı bulur. [[K8 C2 s. 627]] Bu ayrım acil servis, servis, ameliyathane ve yoğun bakımda hava yolunu yöneten anestezist için önemlidir. [[K8 C2 s. 627]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-sars"><h2>Koronavirüslerde hastane içi risk</h2>
<p class="intro">SARS ve MERS deneyimleri, hasta bakımı sırasında yakın temasın sağlık çalışanları açısından doğurduğu riski gösterir. [[K8 C2 s. 627–628]]</p>
<div class="viz"><div class="viz-head"><h3>SARS’ta yaş ve ölüm oranı</h3></div><div data-viz="rs04b_sars"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik gösterim · Yaş grubunu seçin ve eşitsizlik işaretlerine dikkat edin. [[K8 C2 s. 627]]</p></div>
<h3>SARS</h3>
<p>SARS ilişkili koronavirüsün neden olduğu bu zoonozda ilk araştırmalar canlı hayvan pazarlarındaki misk kedilerine odaklanmıştır. [[K8 C2 s. 627]] Yabani ve çiftlikte yetiştirilen misk kedilerinde enfeksiyonun doğrulanamaması üzerine yarasalar daha olası doğal rezervuar olarak değerlendirilmiştir. [[K8 C2 s. 627]]</p>
<ul><li>Temel bulaş yolları damlacık ve doğrudan temastır. [[K8 C2 s. 627]] Akciğer dışı tutuluma karaciğer, böbrek, ter bezleri, paratiroid, hipofiz, pankreas, adrenal bezler ve beyin dahildir. [[K8 C2 s. 627]]</li>
<li>Solunum salgılarının yanı sıra dışkı, idrar ve terle bulaş da mümkün olabilir. [[K8 C2 s. 627]] Bu nedenle kitap, damlacık ve temas önlemlerinin ötesinde koruma sağlayan KKE’ye işaret eder. [[K8 C2 s. 627]]</li>
<li>2003 salgınında 29 ülkede 8096 olgu ve 774 ölüm bildirilmiştir. [[K8 C2 s. 627]] Ontario’da 361 olgu ve 33 ölüm (%9) bildirilmiş, olguların yarıdan fazlasını üç anestezist ve bir yoğun bakım uzmanının da bulunduğu sağlık çalışanları oluşturmuştur. [[K8 C2 s. 627]]</li>
</ul>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Yaş</th><th>Tablo 68.8’de SARS mortalitesi</th></tr></thead><tbody>
<tr><td>24 yaş altı</td><td>%1’den az. [[K8 C2 s. 627]]</td></tr>
<tr><td>24–44 yaş</td><td>%6. [[K8 C2 s. 627]]</td></tr>
<tr><td>45–64 yaş</td><td>%15. [[K8 C2 s. 627]]</td></tr>
<tr><td>65 yaş üstü</td><td>%50’den fazla. [[K8 C2 s. 627]]</td></tr>
</tbody></table></div>
<h3>MERS</h3>
<p>MERS ile ilişkili koronavirüs ilk kez Suudi Arabistan’da toplum kökenli pnömonisi olan hastalarda tanımlanmış ve Eylül 2012’de DSÖ’ye bildirilmiştir. [[K8 C2 s. 627]] Tek hörgüçlü develer olası ana rezervuardır. [[K8 C2 s. 628]] Doğrudan veya dolaylı temasın ayrıntıları belirsizdir ancak az pişmiş et ve pastörize edilmemiş deve sütü tüketimi öyküsü önemlidir. [[K8 C2 s. 628]]</p>
<p>Sağlık hizmeti dışındaki insandan insana bulaşa ilişkin kanıt sınırlıdır. [[K8 C2 s. 628]] Kitapta bildirilen olguların çoğunda sağlık kuruluşunda yakın temas söz konusudur. [[K8 C2 s. 628]] Uluslararası seyahat öyküsü bu nedenle dikkate alınmalıdır. [[K8 C2 s. 628]]</p>
<div class="note">Güney Kore’de 2015’te bir hastanın başvurusunu izleyen ve birden çok kurumu kapsayan 186 olgu ile 36 ölüm, yetersiz enfeksiyon kontrolünün sonuçlarını gösterir. [[K8 C2 s. 628]]</div>
<p>Miller’in Eylül 2018 özeti 27 ülkede 2260 doğrulanmış olgu ve 803 ilişkili ölüm (%35,5) bildirir. [[K8 C2 s. 627–628]] Olguların %80’den fazlası Suudi Arabistan’daki maruziyetle bağlantılıdır. [[K8 C2 s. 628]] Bildirimler ağırlıkla Suudi Arabistan, Birleşik Arap Emirlikleri ve Güney Kore’den gelmiştir. [[K8 C2 s. 628]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-ebola"><h2>Ebola’da sıvı kaybından şoka</h2>
<p class="intro">Ebola virüsü hastalığında (EVH) ilerleyen ishal ve kusma ağır sıvı ve elektrolit kaybıyla sonuçlanabilir. [[K8 C2 s. 630]] Geç dönemde kapiller kaçak derinleşebilir. [[K8 C2 s. 630]]</p>
<div class="viz"><div class="viz-head"><h3>Dolaşım ve kapiller kaçak</h3></div><div data-viz="rs04b_ebola"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik gösterim · Damar içi sıvı kaybını, doku perfüzyonunu ve geç dönemdeki kaçağı karşılaştırın. [[K8 C2 s. 630]]</p></div>
<h3>Bulaş öyküsü</h3>
<p>Ebola, insanlarda ve diğer primatlarda hastalığa yol açabilen zoonotik bir RNA filovirüsüdür. [[K8 C2 s. 628]] Afrika meyve yarasalarının rezervuar olduğu düşünülür ancak bu kesinleşmemiştir. [[K8 C2 s. 628]] Marburg virüsü de insanlarda ağır viral hemorajik ateşe neden olabilir. [[K8 C2 s. 629]]</p>
<p>Kitabın ele aldığı beş Ebola türünden dördü insanlarda hastalıkla ilişkilidir. [[K8 C2 s. 628]] Zaire türü için bildirilen olgu ölüm oranı %60–90’dır. [[K8 C2 s. 628]] Sudan, Taï Forest ve Bundibugyo türleri için daha düşük oranlar bildirilmiştir. [[K8 C2 s. 628–629]] Reston türü insan dışı primatlar ve domuzlarda hastalıkla ilişkilendirilmiştir. [[K8 C2 s. 629]]</p>
<ul><li>Temas öyküsünde kan, tükürük, kusmuk, dışkı, idrar, ter, burun salgısı, semen ve diğer genital salgıları sorgulayın. [[K8 C2 s. 629]]</li>
<li>Enfekte sıvıların mukoza veya hasarlı deriyle teması bulaşa yol açabilir. [[K8 C2 s. 629]] Kitap Ebola’nın hava yoluyla bulaştığına ilişkin kanıt bildirmez. [[K8 C2 s. 629]]</li>
<li>Kuluçka süresi 2–21 gündür. [[K8 C2 s. 629–630]] 2014 salgınında ortalama 11,4 gün bulunmuş, ülkeler arasında fark bildirilmemiştir. [[K8 C2 s. 630]]</li>
</ul>
<h3>Başvurudan önce hangi yakınmalar görülür?</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Belirtilerin başlangıcından olgu saptanana kadar</th><th>Bildirilen sıklık</th></tr></thead><tbody>
<tr><td>Ateş ve yorgunluk</td><td>Ateş %87,1 ve yorgunluk %76,4. [[K8 C2 s. 630]]</td></tr>
<tr><td>Sindirim sistemi</td><td>Kusma %67,6, ishal %65,6, iştahsızlık %64,5 ve karın ağrısı %44,3. [[K8 C2 s. 630]]</td></tr>
<tr><td>Baş ağrısı</td><td>%53,4. [[K8 C2 s. 630]]</td></tr>
</tbody></table></div>
<h3>Kötüleşme bulguları</h3>
<ul><li>Dehidratasyon ve ağır elektrolit bozukluklarını <a href="#/dersler/yogun/04b">akut böbrek hasarı</a>, hipoperfüzyon, sistemik inflamatuar yanıt sendromu (SIRS) ve şok izleyebilir. [[K8 C2 s. 630]]</li>
<li>Geç dönemde derinleşen kapiller kaçağa nadiren solunum sıkıntısı eşlik edebilir. [[K8 C2 s. 630]]</li>
<li>Bilinç düzeyi düşebilir, nöbet ve koma gelişebilir. [[K8 C2 s. 630]] Yaygın damar içi pıhtılaşma, karaciğer nekrozu, böbrek yetmezliği ve gastrointestinal kanama yaşamın son döneminde görülebilir. [[K8 C2 s. 630]]</li>
<li>Desteğe yanıt vermeyen çoklu organ yetmezliği ölümle sonuçlanabilir. [[K8 C2 s. 630]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="rs04b-seri"><h2>Yatışta hangi destekler gerekebilir?</h2>
<p class="intro">Miller, ABD veya Avrupa’da izlenen 27 EVH hastasının yatış sürecindeki bulgularıyla girişimlerini birlikte verir. [[K8 C2 s. 630]] Bu yüzdeler salgın sırasında ilk saptanan yakınmalardan farklı bir dönemi anlatır. [[K8 C2 s. 630]]</p>
<div class="viz"><div class="viz-head"><h3>Aynı seride bulgular ve girişimler</h3></div><div data-viz="rs04b_seri"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik gösterim · Girişim oranlarını bulgularla karşılaştırın. [[K8 C2 s. 630]]</p></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tablo 68.10</th><th>Yatış boyunca bildirilenler</th></tr></thead><tbody>
<tr><td>Sindirim ve ateş</td><td>İshal %100, ateş %93, kusma %74. [[K8 C2 s. 630]]</td></tr>
<tr><td>Solunum</td><td>Ek oksijen gereksinimi %70, hipoksemi %52, akciğer ödemi %44, solunum yetmezliği %33. [[K8 C2 s. 630]]</td></tr>
<tr><td>Kateterler</td><td>Santral venöz kateter %67, kalıcı idrar sondası %63 ve rektal tüp %44. [[K8 C2 s. 630]]</td></tr>
<tr><td>Diğer bulgular</td><td>SIRS %59, damar yolu giriş yerinden sızıntı %52 ve EKG anormalliği %41. [[K8 C2 s. 630]]</td></tr>
</tbody></table></div>
<div class="card"><h3>Vaka kartı · İleri destek gerektiren üç hasta</h3>
<p>ABD’de tedavi edilen 11 hastadan Batı Afrika’dan getirilen üç erkek hastada mekanik ventilasyon ve renal replasman tedavisi gerekmiştir. [[K8 C2 s. 630]] Üçünde de ağır ishal ile solunum, dolaşım, böbrek ve karaciğer işlev bozukluğu gelişmiştir. [[K8 C2 s. 630]] İkisinde ensefalopati görülmüştür. [[K8 C2 s. 630]]</p>
<p>İki hastanın son 12 saatinde dirençli laktik asidoz ve karın distansiyonu gastrointestinal perforasyon veya iskemi düşündürmüştür. [[K8 C2 s. 630]] Üç hastadan biri yaşamış, ikisi kaybedilmiştir. [[K8 C2 s. 630]]</p>
</div>
<h3>Sonuçları nasıl yorumlamalı?</h3>
<p>Batı Afrika’da Haziran 2016’da sonlandığı açıklanan salgında 28.610 olgu ve 11.308 ölüm (%39) bildirilmiştir. [[K8 C2 s. 629]] Bu yük, 1976’dan 2014’e kadar dünya çapında bildirilen 2500’ün altındaki olgu sayısını aşmıştır. [[K8 C2 s. 629]]</p>
<p>Kitap ABD ve Avrupa’da tedavi edilen grupta mortaliteyi %18,5, kaynakları kısıtlı tedavi merkezlerinde %37–74, tarihsel serilerde %66 olarak verir. [[K8 C2 s. 630]] İlk başvuru bulguları iki bölgedeki merkezlerde benzerdir. [[K8 C2 s. 630]] Sağ kalan kritik hastalar hastalık sürecinde erken başvurmuştur. [[K8 C2 s. 630]] Erken müdahale yararlı olabilir ancak gözlemler tek başına neden sonuç ilişkisini kanıtlamaz. [[K8 C2 s. 630]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-unite"><h2>Yalıtım ünitesinde girişimi planlayın</h2>
<p class="intro">Miller, çalışanlara hastayı ve kendilerini korumayı öğreten bir güvenlik kültürünü ünitenin mimarisinden daha önemli görür. [[K8 C2 s. 630]] Şüpheli veya doğrulanmış olgularda girişimi bakım için kritik bir gereksinimle sınırlayın. [[K8 C2 s. 631]]</p>
<div class="viz"><div class="viz-head"><h3>Temiz ve kirli alanların ilişkisi</h3></div><div data-viz="rs04b_unite"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik gösterim · Nebraska örneğinde temiz malzemeyi, bakım alanını ve personel girişini bulun. [[K8 C2 s. 631]]</p></div>
<h3>Alan ayrımı</h3>
<p>Personel girişi ve giyinme odası, hasta ve malzeme girişinden ayrıdır. [[K8 C2 s. 631]] Temiz tarafta kontamine olmamış malzeme ve personel bulunur. [[K8 C2 s. 631]] Hava kilidi, hemşire istasyonu ve atık otoklavı ünitenin diğer bileşenleridir. [[K8 C2 s. 631]]</p>
<p>Hasta odaları, hasta başı laboratuvarı ve kirli malzeme odası kirli taraftadır. [[K8 C2 s. 631]] Bu alandaki cihazlar kontamine kabul edilir. [[K8 C2 s. 631]]</p>
<h3>Damar erişimi</h3>
<ul><li>Ebola’da yalnız hemodinamik izlem amacıyla santral veya periferik kateter yerleştirmeyin. [[K8 C2 s. 631]]</li>
<li>Tekrarlanan iğne girişlerini azaltacak kan örneklemesi veya sıvı, elektrolit ve vazoaktif ilaç uygulaması için kritik erişim gerekiyorsa kateter düşünün. [[K8 C2 s. 631]]</li>
<li>Arter hattında mümkünse üst ekstremiteyi tercih edin. [[K8 C2 s. 632]] Dışkıyla kirlenme riski nedeniyle femoral arter bölgesinden kaçının. [[K8 C2 s. 632]]</li>
</ul>
<h3>Ventilasyon ve entübasyon</h3>
<p>Noninvaziv pozitif basınçlı ventilasyon virüs taşıyan sıvıları aerosol haline getirebilir. [[K8 C2 s. 632]] Bu risk diğer yüksek bulaşıcılıklı hastalıklarda da personeli ilgilendirir. [[K8 C2 s. 632]] Kusma, hematemez ve aspirasyon riskleri de hesaba katıldığında kendi aerosol riskine rağmen erken entübasyon tercih edilebilir. [[K8 C2 s. 632]]</p>
<ul><li>Acil koşullar oluşmadan önce planlı entübasyon hazırlığını yapın. [[K8 C2 s. 632]]</li>
<li>Gerekebilecek ilaçların ve hava yolunu güvenceye alacak bütün ekipmanın erişilebilir olduğunu doğrulayın. [[K8 C2 s. 632]]</li>
<li>Hasta alanına girmeden önce gerekli biyolojik koruma düzeyine uygun KKE’yi giymek için zaman ayırın. [[K8 C2 s. 632]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="rs04b-kke"><h2>Koruyucu ekipmanı kim gözetir?</h2>
<p class="intro">Ebola bakımında fark edilmeyen kontaminasyon açısından en riskli an KKE’nin çıkarılması olabilir. [[K8 C2 s. 632]] Çıkarma boyunca tek görevi çalışanı izlemek olan bir gözetmen bulunmalıdır. [[K8 C2 s. 632]]</p>
<div class="viz"><div class="viz-head"><h3>Başlıktan ayak örtüsüne</h3></div><div data-viz="rs04b_kke"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Numaraları seçerek Ebola bakımında kitapta tanımlanan asgari donanımı inceleyin. [[K8 C2 s. 632]]</p></div>
<h3>Odaya girmeden önce · Miller’in asgari donanım listesi</h3>
<p>Etkene özgü korunma talimatlarını bütün ekip gözden geçirmelidir. [[K8 C2 s. 632]] Anestezi çalışanları ağız ve solunum salgılarıyla yakın temas nedeniyle kurumun solunum enfeksiyonlarına yönelik protokolünü özellikle dikkate almalıdır. [[K8 C2 s. 630]]</p>
<ul><li>Başlık içeren, tek kullanımlık, suya dayanıklı tulum veya koruyucu giysi kullanın. [[K8 C2 s. 632]]</li>
<li>N95 maske ve tek kullanımlık tam yüz siperi kullanın. [[K8 C2 s. 632]]</li>
<li>Sızdırmaz çift kat eldiveni ve su geçirmeyen ayak ve bacak örtülerini kontrol edin. [[K8 C2 s. 632]]</li>
<li>Aerosol oluşma riski yüksek işlemlerde kitap ek olarak motorlu hava temizleyici solunum cihazını güçlü biçimde önerir. [[K8 C2 s. 632]]</li>
</ul>
<h3>Çıkışta</h3>
<p>Gözetmen, koruyucu ekipmanın çıkarılmasının her aşamasını izler ve bu sırada başka bir görev üstlenmez. [[K8 C2 s. 632]] Bu uygulama, çalışanların yüksek risk altında olduğu hasta odası, ameliyathane ve yoğun bakım ortamları için hazırlığın parçasıdır. [[K8 C2 s. 630–632]]</p>
</section>
<section class="wrap blk ders-sec" id="rs04b-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi bağımsız değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="rs04b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs04b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs04b-3"></div></div></section>
<section class="wrap blk ders-sec" id="rs04b-p2"><h2>Part II · SOE 4 · Resüsitasyon ve acil tıp</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Batı Afrika’dan getirilen üç Ebola hastasında ağır ishal ve çoklu organ yetmezliği nedeniyle ventilasyon ve renal replasman gerekmiştir. [[K8 C2 s. 630]] Bu hastaların bakımına çağrıldığınızda ekibi, damar erişimini ve hava yolu girişimini nasıl planlarsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Enfekte sıvıların mukoza ve hasarlı deriyle temasını önlerim. [[K8 C2 s. 629]] Temiz ve kirli alanları ayırırım. [[K8 C2 s. 631]]</li>
<li>Kurum protokolüne göre başlık, koruyucu giysi, çift kat eldiven, bacak ve ayak örtüleri ile yüz ve solunum korumasını kontrol ederim. [[K8 C2 s. 630–632]] Aerosol riski yüksekse Miller’in önerdiği motorlu hava temizleyici solunum cihazını planlarım. [[K8 C2 s. 632]]</li>
<li>İshal ve kusmayla ilişkili elektrolit bozukluğu, hipoperfüzyon, böbrek hasarı ve şoku değerlendiririm. [[K8 C2 s. 630]]</li>
<li>Örnek alma ve tedavi için kritik erişimi planlar, arter hattı gerekirse üst ekstremiteyi tercih ederim. [[K8 C2 s. 631–632]]</li>
<li>Kusma ve aspirasyon riskini noninvaziv desteğin aerosol riskiyle birlikte tartar, erken entübasyon gerekebileceğini öngörürüm. [[K8 C2 s. 632]]</li>
<li>İlaçları, hava yolu araçlarını ve giyinme süresini önceden planlar, çıkışta yalnızca KKE çıkarılmasını izleyecek bir görevli belirlerim. [[K8 C2 s. 632]]</li></ol>
<div class="note"><b>Çizin/Anlatın</b><p>Personel girişi, giyinme odası, temiz malzeme, hasta odası ve kirli malzeme alanını gösterin. [[K8 C2 s. 631]] Çıkışta gözetmenin görevini anlatın. [[K8 C2 s. 632]]</p></div>
<h3>Ek sorular</h3><ul><li>Kapiller kaçak ne zaman ağırlaşabilir? [[K8 C2 s. 630]]</li><li>Arter hattı seçiminde femoral bölgenin sakıncası nedir? [[K8 C2 s. 632]]</li><li>Şüpheli influenza hastasını ameliyathaneye taşırken maskeyi kim takar? [[K8 C2 s. 631]]</li></ul></section>
<section class="wrap blk ders-sec" id="rs04b-ozet"><h2>Özet</h2><ul class="ozet">
<li>Kirli girişleri kontrol edin, arındırma bölgesinde yaşam desteğini erken başlatın. [[K8 C2 s. 624–625]]</li>
<li>Vezikanda dökülen doku, kolinerjik tabloda sekresyon ve bronkospazm hava yolunu zorlaştırır. [[K8 C2 s. 622–623]]</li>
<li>Radyasyon maruziyetinde belirgin kusma hava yolu korumasını gündeme getirir. [[K8 C2 s. 623]]</li>
<li>İnfluenzada rutin bakım ile aerosol oluşturan işlem için korunma gereksinimleri farklı olabilir. [[K8 C2 s. 627]]</li>
<li>Ebola’da kritik girişimleri önceden planlayın ve ekipman çıkarılmasını kesintisiz gözetin. [[K8 C2 s. 631–632]]</li></ul>
<div data-viz="tamam" data-modul="resus" data-bolum="04b"></div>
<nav class="ders-gec"><a href="#/dersler/resus/04a">← Doğal afetler, ezilme sendromu, patlama/kitlesel yaralanma triyajı ve hastane olay komuta yönetimi</a><a href="#/dersler/resus/05a">Sonraki: Yüksek kaliteli KPR fizyolojik izlemi (ETCO₂, CPP), LVAD hastasında arrest yönetimi ve EKPR (ECMO-KPR) →</a></nav></section>`,
};
