VERI.sorular = VERI.sorular || {};
VERI.sorular['rs01a-1'] = {
  no: 1, kok: 'Travma hastasında ilk değerlendirme', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K7 s. 1531–1535]]',
  onermeler: [
    {t:'Yumuşak servikal boyunluk entübasyon sırasında yeterli stabilizasyon sağlar.', d:false, n:'Yumuşak boyunluğun servikal omurgayı sabitlemeye anlamlı katkısı yoktur. [[K7 s. 1532]]'},
    {t:'Temel yaşam desteğiyle ventilasyon düzelince entübasyon gereksinimi ortadan kalkabilir.', d:true, n:'Oksijenasyonun düzelmesi ve hiperkarbinin gerilemesiyle bazı hastalar yeterince uyanır. [[K7 s. 1531]]'},
    {t:'King LT hava yolunu aspirasyona karşı güvenceye alır.', d:false, n:'İki manşet glottis açıklığını yalıtır ancak kesin hava yolu güvencesi sağlamaz. [[K7 s. 1533]]'},
    {t:'Mekanik ventilasyonun hemen ardından kollaps gelişmesi pnömotoraksı düşündürür.', d:true, n:'Başta fark edilmeyen akciğer yaralanması pozitif basınç altında tansiyon pnömotoraksa ilerleyebilir. [[K7 s. 1533–1534]]'},
    {t:'Isı kaybını önlemek için trombositler de diğer kan ürünleri gibi ısıtılır.', d:false, n:'Kitap, uygulama sırasında kan ürünlerinin ısıtılması önerisinin dışında trombositleri tutar. [[K7 s. 1535]]'}
  ]
};
VERI.sorular['rs01a-2'] = {
  no: 2, kok: 'FAST, kan kaybı ve erken koagülopati', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K7 s. 1536–1539]]',
  onermeler: [
    {t:'FAST’ta serbest sıvı, penetran yaralanma ve sistolik basıncın 90 mmHg altında olması birlikte yüksek riske işaret eder.', d:true, n:'Serbest sıvıya üç klinik ölçütten ikisi eşlik ettiğinde masif transfüzyon gereksinimi ve ölüm riski yüksektir. [[K7 s. 1536]]'},
    {t:'Sınıf II kanamada diyastolik basınç yükselebilir.', d:true, n:'Sempatik vazokonstriksiyon diyastolik basıncı yükseltirken taşikardi kalp debisini korumaya çalışır. [[K7 s. 1536–1537]]'},
    {t:'Sınıf III kanamada kompansasyon doku gereksinimini karşılar.', d:false, n:'Bu sınıfta basınç düşer ve yetersiz perfüzyon arter kan gazına metabolik asidoz olarak yansır. [[K7 s. 1537]]'},
    {t:'Trombomoduline bağlanan trombin fibrinojenden fibrin oluşturmayı sürdürür.', d:false, n:'Trombomoduline bağlanma, trombinin fibrinojeni fibrine çevirmesini engeller. [[K7 s. 1538]]'},
    {t:'Aktive protein C fazlalığı fibrinolizi artırabilir.', d:true, n:'PAI-1 azalınca doku plazminojen aktivatörünün etkinliği artar. [[K7 s. 1538–1539]]'}
  ]
};
VERI.sorular['rs01a-3'] = {
  no: 3, kok: 'Hemostatik resüsitasyon ve transfüzyon güvenliği', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K7 s. 1541–1544]]',
  onermeler: [
    {t:'Eşit ünitelerle hazırlanan bileşen karışımı tam kanın hematokritine ulaşır.', d:false, n:'Karışımın hematokriti ve pıhtılaşma faktörü yoğunluğu tam kan değerlerinin ancak bir bölümüne ulaşır. [[K7 s. 1541]]'},
    {t:'Eritrosit desteği hipoperfüze dokulara oksijen sunumunu artırır.', d:true, n:'Eritrositin hasar kontrol resüsitasyonundaki görevi iskemik dokuya oksijen taşınmasını iyileştirmektir. [[K7 s. 1541]]'},
    {t:'TEG izinde maksimum genliğin beklenenden erken azalması artmış fibrinolizi düşündürür.', d:true, n:'Oluşmuş pıhtı erken çözülünce birbirinden ayrılan iki kol erken daralır. [[K7 s. 1543]]'},
    {t:'Donör plazmasındaki HLA antikorları TRALI açısından önemlidir.', d:true, n:'Bu antikorlar başlıca risk etkeni olduğundan plazma ve trombosit donörü seçimi TRALI sıklığını azaltmıştır. [[K7 s. 1543–1544]]'},
    {t:'Kanama kontrolünü bildirmek TACO riskini yönetmenin bir parçasıdır.', d:true, n:'Kanamanın durduğunu öğrenmeyen ekip ürün vermeyi hastanın kalp debisini aşan hızda sürdürebilir. [[K7 s. 1544]]'}
  ]
};

// Etkileşimli şeklin seçeneklerine klavye veya düz metinle de erişilebilir.
const RS01A_OKUMA = {
  hacim: [
    ['Başlangıç hacmi','Önce kaybın hangi dolaşan hacme göre ifade edildiğini belirleyin. [[K7 s. 1536]] Kitaptaki 80 kg erişkin örneğinde kilogram başına 70 mL kan vardır, dolayısıyla hesap 80 × 70 = 5.600 mL üzerinden yapılır. [[K7 s. 1536]]'],
    ['Sınıf I sınırı','Bu erişkin için 5.600 mL’nin %15’i 840 mL eder. [[K7 s. 1536]] Buna göre sınıf I’de tarif edilen, çoğu zaman dolaşan hacmin %15’inin altında kalan kayıp örnekte 840 mL’nin altına karşılık gelir. [[K7 s. 1536]]'],
    ['Sınıf II aralığı','Aynı erişkinde %15 ile %30 arasındaki kayıp yaklaşık 840–1.680 mL’dir. [[K7 s. 1536–1537]] Bu aralıkta hasta perfüzyonu koruyabilmek için kalp hızını yükseltir ve damarlarını daraltır, bu nedenle diyastolik basıncın yükselmesi kanama olasılığını dışlamaz. [[K7 s. 1536–1537]]'],
    ['Sınıf III aralığı','Başlangıç hacminin %30–40’ı bu örnekte 1.680–2.240 mL’ye karşılık gelir. [[K7 s. 1536–1537]] Kalp hızındaki artışa rağmen kan basıncının düşmesi ve arter kan gazında metabolik asidoz görülmesi, kaybın dokulara yansıdığını gösterir. [[K7 s. 1537]]'],
    ['Sınıf IV sınırı','5,6 L’nin %40’ından fazlasını kaybetmek örnekte 2.240 mL’den fazla kan kaybı demektir. [[K7 s. 1536–1537]] Bu hesapta kilogram başına hacim erişkin içindir, çocuk ve bebek için kitapta ayrı başlangıç hacimleri verilmiştir. [[K7 s. 1536]]']
  ],
  baz: [
    ['Baz açığı 6 mEq/L altında','Baz açığı daha küçük olan grupta da koagülopati görülmüştür: bildirilen oran %2’dir. [[K7 s. 1538]] Dolayısıyla gözlem, bu grupta tüm hastaların pıhtılaşmasının normal kaldığını göstermez. [[K7 s. 1538]]'],
    ['Baz açığı 6 mEq/L üzerinde','Baz açığı daha büyük olan grupta koagülopati sıklığı %20’ye ulaşmıştır. [[K7 s. 1538]] Bu bulgu, tek bir hastanın kan gazından kesin tanı koymaktan çok, daha ağır hipoperfüzyonla daha sık koagülopati arasındaki ilişkiyi gösterir. [[K7 s. 1537–1538]]']
  ],
  uyum: [
    ['Acil çıkış','Ağır kanamada kan bankası hastanın grubu belirlenmeden O Rh-negatif ürünü hemen kullanıma verebilir. [[K7 s. 1541]] Resüsitasyon ekibinin bir sonraki ürün isteğinde aciliyetin yanında şimdiye kadar kaç ünitenin çapraz karşılaştırma yapılmadan verildiğini de bilmesi gerekir. [[K7 s. 1541–1542]]'],
    ['Aciliyet azalıyor','Olağan geçişte hastanın kendi kan grubu belirlendiğinde gruba özgü ürün kullanılır, ardından çapraz karşılaştırması tamamlanmış üniteler gelir. [[K7 s. 1541]] Bu sıranın amacı acil gereksinim azalırken uygunluk incelemelerinin sonucundan yararlanmaktır. [[K7 s. 1541]]'],
    ['Sekiz ünite aşıldı','Kitap, çok sayıda karşılaştırılmamış ünite almış hastayı olağan geçiş sırasından ayrı değerlendirir. [[K7 s. 1541–1542]] Çapraz karşılaştırılmamış O Rh-negatif eritrosit sekiz üniteyi geçmişse, alıcının grubu öğrenilse bile O Rh-negatifle devam edilmesini bildirir. [[K7 s. 1541–1542]]']
  ],
  tarama: [
    ['Hava yolu','Yanıtsız hastada önce oksijenasyon ve ventilasyonu düzeltin, servikal yaralanma olasılığını koruyun ve entübasyonun başarısız olabileceğini öngörün. [[K7 s. 1531]]'],
    ['Solunum','Başlangıçta belirti vermeyen bir göğüs yaralanması mekanik ventilasyona geçildiğinde dolaşımı da bozabilir. [[K7 s. 1533–1534]]'],
    ['Dolaşım','Nabzı ve basıncı ararken dışarıdan basıyla kontrol edilebilecek ciddi ekstremite kanamasını en erken fırsatta durdurun. [[K7 s. 1534–1535]]'],
    ['Nörolojik durum','Dolaşımı doğruladıktan sonra bilinç, pupiller ve yan farkına bakarak beyin veya omurilik yaralanmasını araştırın. [[K7 s. 1535]]'],
    ['Tam muayene','Gizli yaralanmaları görebilmek için hastayı tamamen açarken soğumayı da önleyin. [[K7 s. 1535]]']
  ],
  boyun: [
    ['Kulak düzeyinde destek','Yardımcı, hastanın başını iki yandan kulak hizasında tutarak boynu gövdeyle aynı doğrultuda sabitler. [[K7 s. 1532]]'],
    ['Ağız açıklığı','Ellerin konumu laringoskopi sırasında hastanın ağzının açılmasına izin vermelidir. [[K7 s. 1532]]'],
    ['Nötr boyun','Sert boyunluğun ön parçası çıkarılacaksa belirlenmiş bir yardımcı baş ve boynu nötr konumda tutmayı sürdürür. [[K7 s. 1532]]']
  ],
  king: [
    ['Proksimal manşet','Dil köküne oturan büyük manşet, uzun süre şişik kaldığında dilin venöz dönüşünü engelleyebilir. [[K7 s. 1532]]'],
    ['Manşetler arası açıklık','Glottis bu iki manşetin arasında kalır ve orofarinks ile proksimal özofagustan yalıtılır. [[K7 s. 1533]]'],
    ['Distal manşet','Daha küçük manşetin muhtemel yerleşimi özofagusun proksimal kesimidir. [[K7 s. 1532–1533]]']
  ],
  toraks: [
    ['Klavikula orta hattı','Kitabın iğne torakostomisi için verdiği yüzey işareti, klavikulanın orta noktasından geçen hattır. [[K7 s. 1534]]'],
    ['İkinci interkostal aralık','K7 bu hatta ikinci interkostal aralıktan 14 G intravenöz kateterle dekompresyonu tarif eder. [[K7 s. 1534]]']
  ],
  arrest: [
    ['Künt travma','Künt travmadan sonra nabız ve basınç saptanamıyorsa sağkalım yararı gösterilemediği için Amerikan Cerrahlar Koleji Travma Komitesi acil torakotomiyi artık desteklememektedir. [[K7 s. 1534]]'],
    ['Penetran travma','Nabız ve kan basıncı alınamayan penetran yaralanmada organize kardiyak ritim sürüyorsa resüsitatif torakotomi bazı hastalarda sağkalım olanağı sunabilir, ancak mortalite çok yüksektir. [[K7 s. 1534]]']
  ],
  fast: [
    ['Bölgeler','Cerrah veya acil tıp hekimi ultrasonla perihepatik ve perisplenik alanları, perikardı ve pelvisi serbest sıvı açısından inceler. [[K7 s. 1536]]'],
    ['Eşlik eden ölçütler','Penetran yaralanma, sistolik kan basıncının 90 mmHg altında olması ve kalp hızının 120/dk üzerinde olması ayrı ayrı değerlendirilir. [[K7 s. 1536]]'],
    ['Karar','Serbest sıvıyla birlikte bu üç ölçütten en az ikisi varsa ölüm ve travmaya bağlı koagülopati riski, ayrıca masif transfüzyon gereksinimi yüksektir. [[K7 s. 1536]]']
  ],
  kayip: [
    ['Sınıf I','Çoğu hastada dolaşan hacmin %15’inden azı kaybedilmiştir ve kayıp hemodinamiye yansımaz. [[K7 s. 1536]] Kalp hızı değişmez, kan basıncı düşmez. [[K7 s. 1536]] Küçük elektif girişimlerde olduğu gibi kanama hızla durdurulursa intravenöz resüsitasyon gerekmez. [[K7 s. 1536]]'],
    ['Sınıf II','Hacmin %15–30’u kaybedildiğinde perfüzyonu sürdürmek için sempatik yanıt devreye girer. [[K7 s. 1536–1537]] Damarlar daralınca diyastolik basınç yükselir, kalp debisini korumak için kalp hızı artar. [[K7 s. 1537]] Bu düzeyde intravenöz sıvı replasmanı gerekir, kanamanın sürmesi sınıf III’e ilerlemeyi ve transfüzyon gereksinimini düşündürür. [[K7 s. 1537]]'],
    ['Sınıf III','Dolaşan kanın %30–40’ı kaybedildiğinde basınç düşer ve taşikardiyle vazokonstriksiyon artık dokuların metabolik gereksinimini karşılayamaz. [[K7 s. 1537]] Arter kan gazında metabolik asidoz görülür ve yeterli perfüzyonla oksijenasyonu yeniden sağlamak için kan transfüzyonu gerekir. [[K7 s. 1537]]'],
    ['Sınıf IV','Dolaşan kan hacmindeki kayıp %40’ı aştığında hasta yanıtsız ve derin hipotansiftir. [[K7 s. 1537]] Koagülopati tabloya değişen derecelerde katılır ve masif transfüzyon gerekir. [[K7 s. 1537]] Ölüm riski belirgin yükseldiğinden ekip kanamayı hızla kontrol ederken kan ürünleriyle yoğun resüsitasyona geçer. [[K7 s. 1537]]']
  ],
  tic: [
    ['Trombini bağla','Hipoperfüzyonda endotelden salınan trombomodulin trombini bağlar, böylece trombin fibrinojeni fibrine dönüştüremez. [[K7 s. 1538]]'],
    ['Protein C’yi etkinleştir','Trombin–trombomodulin kompleksi protein C’yi etkinleştirir ve aktive protein C, V ve VIII kofaktörleri üzerinden yeni trombin oluşumunu sınırlar. [[K7 s. 1538–1539]]'],
    ['Pıhtıyı çöz','Aktive protein C fazlalığı plazminojen aktivatör inhibitörü 1’i (PAI-1) azaltır, böylece doku plazminojen aktivatörü (tPA) üzerindeki fren kalkar. [[K7 s. 1538–1539]] Endotelden salınan tPA plazminojeni etkinleştirir ve plazminin mevcut pıhtıyı parçalaması hiperfibrinolize yol açar. [[K7 s. 1539]]']
  ],
  txa: [
    ['Zaman penceresi','Belirgin kanaması olan veya bu riski taşıyan 20.000 travma hastasını kapsayan CRASH-II çalışmasında tedavinin yaralanmadan sonraki ilk 3 saatte başlaması kanamadan ölüm riskini azaltmıştır. [[K7 s. 1539]]'],
    ['Yükleme','Çalışmada 1 g traneksamik asit 10 dakikada yüklenmiştir. [[K7 s. 1539]]'],
    ['İdame','Yüklemenin ardından 1 g daha traneksamik asit 8 saatlik infüzyonla verilmiştir. [[K7 s. 1539]]']
  ],
  urun: [
    ['Eritrosit','Eritrositler hipoperfüzyon nedeniyle iskemik kalan dokulara oksijen sunumunu artırır. [[K7 s. 1541]]'],
    ['Taze donmuş plazma','Plazma fibrinojen, faktör V ve faktör VIII sağlar. [[K7 s. 1541]] Pıhtılaşmadaki düzelme kısmen trombin–trombomodulin kompleksinin etkisinin aşılmasıyla ilişkili olabilir. [[K7 s. 1541]]'],
    ['Trombosit ve kriyopresipitat','Erken koagülopatide trombosit ve fibrinojen düzeyleri normal olabildiğinden kitap, bu iki ürünün başlangıç evresinde gerekmeyebileceğini belirtir. [[K7 s. 1541]]']
  ],
  teg: [
    ['Başlangıç','Enzimatik evrede pıhtı oluşuncaya kadar iz yatay bir çizgi halinde kalır. [[K7 s. 1543]]'],
    ['Genişleme','Pıhtı geliştikçe ölçüm düzeneğinde direnç artar ve izin iki kolu birbirinden uzaklaşır. [[K7 s. 1543]] Genişlemenin α açısı fibrinojen depoları hakkında bilgi verir. [[K7 s. 1543]]'],
    ['En geniş nokta','Maksimum amplitüd (MA) trombosit işlevinin değerlendirilmesine katkı sağlar. [[K7 s. 1543]]'],
    ['Erken daralma','Fibrinoliz başlayınca amplitüd azalır ve bu azalmanın beklenenden erken görülmesi artmış fibrinolizi düşündürür. [[K7 s. 1543]]']
  ],
  mtp: [
    ['Başlat','Önceden kimin yetkili olduğu belirlenirse ağır kanamada kan bankası öngörülen oranlarda ürünleri hazırlamaya başlayabilir. [[K7 s. 1544]]'],
    ['Sürdür','Eritrosit dışındaki ürünleri beklemek hem askerî hem sivil merkezlerde sorun olabileceğinden protokol, gereksinim sürdükçe hemostatik desteğin devamını sağlar. [[K7 s. 1544]]'],
    ['Kanamayı yeniden sor','Kanamayı durduran ekip ile ürün veren ekip haberleşmelidir çünkü kaynak kontrolünden habersiz hızlı transfüzyonu sürdürmek dolaşım yüklenmesine yol açabilir. [[K7 s. 1544]]']
  ]
};
function rs01aSekil(id, baslik, sayfa) {
  return `<figure class="viz rs01a-sekil"><h3>${baslik}</h3><div data-viz="rs01a_${id}"></div><p class="viz-cap">Şekli inceleyin. [[K7 s. ${sayfa}]]</p><details><summary>Şekli metin olarak oku</summary><dl>${RS01A_OKUMA[id].map(([ad,metin])=>`<dt>${ad}</dt><dd>${metin}</dd>`).join('')}</dl></details></figure>`;
}
const RS01A_NAV = [
  ['ilk','İlk değerlendirme'], ['hava','Hava yolu'], ['toraks','Solunum ve dolaşım'], ['fast','Nörolojik muayene ve FAST'],
  ['kayip','Kan kaybı'], ['tic','Erken koagülopati'], ['kan','Hasar kontrolü'], ['teg','Pıhtının seyri'], ['mtp','Masif transfüzyon'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
SAYFALAR['dersler/resus/01a'] = {
  grup:'dersler', eyebrow:'Resüsitasyon · Bölüm 1 · Ders 01a', baslik:'Travmada birincil değerlendirme ve resüsitasyon',
  lede:'Ventilasyona başlar başlamaz dolaşımı çöken hastada önce ne ararsınız? Kanama sürerken hangi bulgular ekibi masif transfüzyona hazırlar?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${RS01A_NAV.map(([id,ad])=>`<button type="button" data-scroll="rs01a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="rs01a-ilk"><h2>İlk değerlendirmede hangi tehlike bekleyemez?</h2>
<p class="intro">Travma bakımında olay yerindeki müdahaleden nakle, resüsitasyona, cerrahiye, yoğun bakıma ve rehabilitasyona kadar ekiplerin eşgüdümü hastanın iyileşme şansını artırır. [[K7 s. 1530–1531]]</p>
<ul><li>Hava yolunu değerlendirin ve temel yaşam desteğinden sonra oksijenasyonu yeniden kontrol edin. [[K7 s. 1531]]</li><li>Ventilasyonda tepe basıncı ile tidal hacmi izleyin. Ani kollapsta pnömotoraksı araştırın. [[K7 s. 1533–1534]]</li><li>Dolaşımı değerlendirirken basılabilir kanamayı durdurun. [[K7 s. 1534–1535]]</li><li>Nörolojik muayeneyi yapın ve ısıyı koruyarak tüm vücudu inceleyin. [[K7 s. 1535]]</li></ul>
${rs01aSekil('tarama','Birincil değerlendirmenin sırası','1531–1535')}
<details class="rs01a-detay"><summary>Devir sırasında hangi üç bilgiyi birbirine bağlarsınız?</summary><ol>
<li><b>Girişim öncesi.</b> Sahadaki ilk vital bulgularla acilde ölçülen nabız ve basıncı birlikte ele alın, hava yolu ekibi çağrılmışsa hangi rutin yaklaşımın başarısız kalmış olabileceğini hesaba katın. [[K7 s. 1531]] [[K7 s. 1534]]</li>
<li><b>Girişim sırasında.</b> Temel yaşam desteğiyle bilincin düzelip düzelmediğini ve mekanik ventilasyona geçilmişse dolaşımın ventilasyon başlarken nasıl değiştiğini değerlendirin. [[K7 s. 1531]] [[K7 s. 1534]]</li>
<li><b>Girişim sonrası.</b> Kan kaybının sınıfını bildirirken sıvı desteğine bağımlılığı, basıncın seyrini ve metabolik asidozu birlikte aktarın, böylece ekip olası hasar kontrol gereksinimini tartışabilir. [[K7 s. 1537]]</li></ol></details>
<p>Travma her yaşta önemli bir hastalık ve ölüm nedenidir, özellikle 20 yaş altı gençlerde ve 70 yaş üstünde önde gelen ölüm nedenleri arasındadır. [[K7 s. 1530]] Amerikan Cerrahlar Koleji Travma Komitesinin İleri Travma Yaşam Desteği (ATLS) eğitimi, farklı ekiplerin ilk değerlendirmeyi ortak bir sırayla yapmasına yardımcı olur. [[K7 s. 1531]]</p>
<p>Düzey 1 travma merkezi ölçütleri, ağır yaralıların uygun kaynaklara sahip merkeze yönlendirilmesini sağlayarak bakımı iyileştirmiştir. [[K7 s. 1531]] Kan kaybeden veya hemodinamisi kararsız bir cerrahi hastasında da travma resüsitasyonunun birçok ilkesi geçerlidir. [[K7 s. 1531]]</p>
<details class="rs01a-detay"><summary>İlk değerlendirmeyi değiştiren özel durumlar</summary>
<ul><li><b>Kafa travması.</b> Bilinci değişen hastada aksi gösterilene kadar travmatik beyin hasarı varsayılır ve bakım boyunca serebral perfüzyon basıncıyla oksijenasyon korunur. [[K7 s. 1529]] Sedasyon veya nöromüsküler blok yoksa hasarın önemini değerlendirmede en güvenilir klinik araç Glasgow Koma Skalasıdır. [[K7 s. 1529]] Acil nöroşirürji girişimine en sık yol açan ve mortalitesi en yüksek beyin yaralanması akut subdural hematomdur. [[K7 s. 1529]]</li>
<li><b>İkincil hasar.</b> Sistolik basınç &lt;90 mmHg, PaO₂ &lt;60 mmHg, PaCO₂ &gt;50 mmHg ve sıcaklık &gt;38,0 °C kafa travmasının sonuçlarını kötüleştirir, bunda serebral ödem ve kafa içi basınç artışı rol oynayabilir. [[K7 s. 1529]] Kitabın aktardığı ağır kafa travması hedefleri serebral perfüzyon basıncı için 50–70 mmHg, kafa içi basınç için &lt;20 mmHg’dir. [[K7 s. 1529]] <b>Atlas notu.</b> Kitap serebral perfüzyon basıncı alt sınırını 50 mmHg verir; güncel Brain Trauma Foundation kılavuzu (4. baskı, 2016) 60–70 mmHg hedefini ve 22 mmHg üzerindeki kafa içi basıncın tedavisini önerir.</li>
<li><b>Omurilik.</b> Kompresyon veya damar hasarıyla akımı azalan omurilikte perfüzyon için ortalama arter basıncını normalin üzerinde tutmak steroid vermekten daha yararlı olabilir. [[K7 s. 1530]] <a href="#/dersler/resus/01b">Beyin ve omurilik yaralanması</a></li>
<li><b>Yanık şoku.</b> Vücut yüzeyinin en az %20’sini tutan ikinci veya üçüncü derece yanıkta yoğun vazokonstriksiyonla ilk 30 dakikada kalp debisi %50’ye kadar düşebilir ve normovolemik hipoperfüzyon gelişebilir. [[K7 s. 1530]] Kristalloidden kaçınılan künt ve penetran travmanın aksine yanık resüsitasyonunda dengeli kristalloidler albümine, hidroksietil nişastaya, izotonik veya hipertonik saline ve kana tercih edilir. [[K7 s. 1530]]</li>
<li><b>Yanıkta iki güvenlik noktası.</b> Yanık veya duman inhalasyonu sonrası bilinç değişikliğinde karbonmonoksit ve siyanür zehirlenmesi düşünülür. [[K7 s. 1530]] Büyük yanıktan 48 saatten fazla süre geçtiğinde süksinilkolin ölümcül hiperkalemiye yol açabilir. [[K7 s. 1530]]</li>
<li><b>Yaş ve triyaj.</b> Yaşlılar travma hastaları içinde en hızlı büyüyen gruptur ve sağkalım yaklaşık 50 yaştan başlayarak azalır. [[K7 s. 1530]] Eşlik eden hastalıklar hafif sayılabilecek yaralanmalarda bile morbidite ve mortaliteyi artırır. [[K7 s. 1530]] Çok sayıda yaralının olduğu olaylarda göğüs, abdomen, vena kava ve ekstremitelerin yatak başı ultrasonla incelenmesi (CAVEAT) cerrahi ve cerrahi dışı tedavi için triyaja yardım eder. [[K7 s. 1530]] <a href="#/dersler/resus/01c">Yanıklar ve travma bakımında yeni yaklaşımlar</a></li></ul></details></section>

<section class="wrap blk ders-sec" id="rs01a-hava"><h2>Hava yolunu açarken boynu koruyun</h2>
<p class="intro">Akut travmada mide dolu kabul edilir ve akciğere aspirasyon riski artmıştır. [[K7 s. 1528]] İlk değerlendirmede temel yaşam desteği gereksinimini, olası servikal yaralanmayı ve trakeal entübasyonun başarısız olma ihtimalini birlikte ele alın. [[K7 s. 1531]]</p>
${rs01aSekil('boyun','Manuel doğrusal stabilizasyon','1532')}
<p>Kuzey Amerika’da paramedikler, hava nakli yoğun bakım hemşireleri ve acil tıp hekimleri hastane öncesinde veya hastanede hava yolu girişimlerini üstlenebilir. [[K7 s. 1531]] İlk girişimde anestezi ekibinin rolü bu nedenle azalmıştır ve acile çağrılan anestezist, rutin yöntemlerin başarısız olduğu bir hava yoluyla karşılaşmayı beklemelidir. [[K7 s. 1531]]</p>
<ul><li><b>Önce ventilasyon.</b> Yanıtsız travma hastasında etkin temel yaşam desteği oksijenasyonu artırıp hiperkarbiyi azaltarak bilincin entübasyon gerektirmeyecek kadar düzelmesini sağlayabilir. [[K7 s. 1531]] Yanıtsızlık sürse bile bu müdahale preoksijenasyonu iyileştirir ve sonraki girişim sırasında hipoksi riskini azaltır. [[K7 s. 1531]]</li>
<li><b>Boyunluğu seçin.</b> Boyun ağrısı, nörolojik yaralanma şüphesi, bilinç kaybı, önemli kafa yaralanması veya intoksikasyon varsa servikal omurga yaralanması varsayılır. [[K7 s. 1532]] Nakilden önce takılan uygun sert boyunluk ekstansiyonu kısıtlayarak omuriliği korur. [[K7 s. 1532]] Kitap Aspen, Miami-J ve Philadelphia modellerini örnek verir, geleneksel yumuşak boyunluğun ise anlamlı stabilizasyon sağlamadığını vurgular. [[K7 s. 1532]]</li>
<li><b>Entübasyona hazırlanın.</b> Sert boyunluk direkt laringoskopi için pozisyon vermeyi güçleştirdiğinden videolaringoskop veya fiberoptik bronkoskop hemen erişilebilir olmalıdır. [[K7 s. 1532]] Yardımcı hastanın gövdesinin yanında durabilir ya da yatağın başında diz çökebilir. [[K7 s. 1532]]</li></ul>
${rs01aSekil('king','King LT’de glottis hangi iki manşet arasında kalır?','1532–1533')}
<p>Direkt laringoskopi başarısızsa olay yerinden yoğun bakıma kadar farklı ortamlarda körlemesine yerleştirilen supraglottik bir araç kullanılabilir. [[K7 s. 1532]] King LT’nin iki manşeti arasında glottisin yalıtılması, hava yolunun kesin olarak güvenceye alındığı anlamına gelmez. [[K7 s. 1533]] <a href="#/dersler/klinik/02b">Supraglottik araçlar ve laringoskoplar</a></p>
<p>Büyük proksimal manşetin venöz dönüşü uzun süre engellemesi dilde belirgin şişmeye neden olabilir. [[K7 s. 1532]] Bazı hastalarda şişlik, cihaz çıkarılmadan önce trakeostomi açılmasını gerektirecek kadar ağırdır. [[K7 s. 1532]]</p>
<p>Hastane öncesi ileri hava yolu girişiminin sonuçları iyileştirdiğine ilişkin kanıt sınırlıdır, ancak başarısız entübasyon belirgin morbidite taşır. [[K7 s. 1533]] Başarısız girişimlerde sık görülen sistemik hipoksemi tekrarlarsa, başlangıçtaki nörolojik yaralanma hafif olsa bile hasar ağırlaşabilir (“ikinci darbe”). [[K7 s. 1533]]</p>
<div class="note"><b>Sedasyon vermeden önce.</b> Çoğu travma hastasında hava yolu sorunsuz yönetilir ve cerrahi hava yolu nadiren gerekir. [[K7 s. 1533]] Yüz veya üst hava yolu anatomisi maskeyle ventilasyonu olanaksız kılacak kadar bozulmuşsa ya da hava yoluna kanama sırtüstü yatmayı engelliyorsa yaklaşım değişir. [[K7 s. 1533]] Oral entübasyon için sedatif veya kas gevşetici vermeden önce planlı krikotiroidotomi ya da trakeostomi düşünülmelidir. [[K7 s. 1533]]</div></section>

<section class="wrap blk ders-sec" id="rs01a-toraks"><h2>Ventilasyondan sonra dolaşım çökerse</h2>
<p class="intro">Künt ya da penetran travmada hastaneye varışta sessiz kalan bir akciğer yaralanması mekanik ventilasyonla tansiyon pnömotoraksa dönüşebilir. [[K7 s. 1533–1534]]</p>
${rs01aSekil('toraks','K7’nin tarif ettiği dekompresyon bölgesi','1534')}
<p>İlk resüsitasyon boyunca tepe inspiratuvar basıncı ve tidal hacmi izleyin. [[K7 s. 1534]] Mekanik ventilasyona geçer geçmez gelişen ani kardiyovasküler kollaps pnömotoraksın işareti olabilir. [[K7 s. 1534]] Kitap travmayla ilişkili kollapsta ventilatör bağlantısının ayrılmasını ve iki taraflı iğne torakostomisini tarif eder. [[K7 s. 1534]]</p>
<p>İlk dekompresyonu orta aksiller hattan yerleştirilen daha geniş, daha etkili bir torakostomi tüpü izler. [[K7 s. 1534]] K7’nin güvenlik vurgusu, kaybedilmekte olan travma hastasında olası tansiyon pnömotoraksın giderilmesidir. [[K7 s. 1528]] <a href="#/dersler/anatomi/01d">Plevra ve göğüs duvarı anatomisi</a></p>
${rs01aSekil('arrest','Nabız ve basınç yoksa yaralanma mekanizması kararı nasıl değiştirir?','1534')}
<p>Birincil değerlendirmede nabız ve kan basıncı aranır, ambulansla getirilen hastada ilk vital bulgular çoğu kez hastane öncesi ekipten öğrenilebilir. [[K7 s. 1534]] Travmadan sonra nabız alınamaması çok düşük bir sağkalım şansı taşır. [[K7 s. 1534]]</p>
<p>Travmatik arrestle gelen her hastada iki taraflı iğne torakostomisi yanında acil yatak başı göğüs ve abdomen ultrasonu endikedir. [[K7 s. 1534]] Ultrasonda kalp boş mu görünüyor? [[K7 s. 1534]] Göğüs veya karında büyük miktarda kan birikmiş mi? [[K7 s. 1534]]</p>
<div class="note"><b>Basılabilir kanamayı durdurun.</b> Turnike basılabilir kanamada hâlâ az kullanılır. [[K7 s. 1534]] Önemli damar yaralanması olan ekstremiteye en erken fırsatta turnike uygulanmalıdır. [[K7 s. 1534]] Ekstremitede iskemi veya işlev kaybı korkusu etkili müdahaleyi geciktirebilir, oysa yaşamı o anda tehdit eden kan kaybıdır. [[K7 s. 1534–1535]]</div></section>

<section class="wrap blk ders-sec" id="rs01a-fast"><h2>Nörolojik muayeneden yatak başı ultrasona</h2>
<p class="intro">Dolaşım doğrulanınca kısa nörolojik muayene yapılır, ardından yaralanmanın yaygınlığını değerlendirmek için hasta tamamen açılır. [[K7 s. 1535]] Travmada sonografi ile odaklanmış değerlendirme (FAST), bu bakıyı yatak başında serbest sıvı arayarak tamamlar. [[K7 s. 1536]]</p>
${rs01aSekil('fast','FAST pozitifliğine hangi bulgular eşlik ediyor?','1536')}
<ul><li><b>Bilinç ve yan farkı.</b> Genellikle Glasgow Koma Skalasıyla bilinç düzeyi belirlenir, pupillerin büyüklüğü ve ışığa yanıtı değerlendirilir. [[K7 s. 1535]] İntrakraniyal veya ekstrakraniyal yaralanma düşündüren lateralizasyon bulguları ile olası omurilik yaralanmasının belirtileri aranır. [[K7 s. 1535]]</li>
<li><b>Geri dönebilen nedenler.</b> Travmadan sonra nörolojik yanıtı sıklıkla baskılayan hiperkarbi temel hava yolu desteğiyle düzeltilebilir. [[K7 s. 1535]] Alkol veya madde intoksikasyonu, reçeteli ilaçlar, hipoglisemi ve hipoperfüzyon da beyin ve omurilik yaralanmalarıyla birlikte ayırıcı tanıya girer. [[K7 s. 1535]]</li>
<li><b>Bilinç düzelmiyorsa.</b> Yaralanmanın mekanizmasını gözden geçirin ve diğer nedenleri değerlendirin. [[K7 s. 1535]] Yanıt azalması sürüyorsa bilgisayarlı tomografi gibi acil tanısal incelemeler aksini gösterene kadar merkezi sinir sistemi yaralanması kabul edilir. [[K7 s. 1535]]</li></ul>
<details class="rs01a-detay"><summary>FAST kararını üç farklı bulgu birleşimiyle sınayın</summary><ul>
<li><b>Penetran yaralanma ve hipotansiyon.</b> Serbest sıvı saptandığında penetran mekanizma ve sistolik basıncın 90 mmHg altında olması, kalp hızı ölçütüne gerek kalmadan iki ek ölçütü tamamlar. [[K7 s. 1536]]</li>
<li><b>Künt yaralanma ve taşikardi.</b> Penetran mekanizma bulunmasa da serbest sıvı, sistolik basıncın 90 mmHg altında olması ve kalp hızının 120/dk üzerinde olması aynı yüksek risk örüntüsünü oluşturur. [[K7 s. 1536]]</li>
<li><b>Serbest sıvı ve tek ölçüt.</b> Yalnız penetran mekanizmanın serbest sıvıya eşlik etmesi kitabın tarif ettiği birleşimi tamamlamaz. [[K7 s. 1536]] Şekildeki sonuç, bu belirli ölçütlerin bir arada bulunup bulunmadığını gösterir. [[K7 s. 1536]]</li></ul></details>
<p>Hastayı bütünüyle açmak gizli yaralanmaları saptamaya yardım eder, ancak hipotermi riskini artırır ve hipotermi daha fazla kanamayla ilişkilidir. [[K7 s. 1535]] Resüsitasyon alanı ve ameliyathane ekibe rahatsız edici derecede sıcak, vücut sıcaklığına yakın tutulmalıdır. [[K7 s. 1535]]</p>
<p>İntravenöz sıvılarla trombosit dışındaki kan ürünlerini uygulama sırasında ısıtın ve hastanın altına yerleştirilen sıcak hava üflemeli ısıtıcıdan yararlanın. [[K7 s. 1535]] Hayatı tehdit eden yaralanmaların ekipçe hızla tanınması sağkalım için belirleyicidir ve çoğu kentsel travma merkezinde ilk büyük travma değerlendirmesi başvurudan itibaren 20 dakika içinde tamamlanır. [[K7 s. 1535]]</p>
<div class="note"><b>FAST sonucunu ekibe aktarın.</b> Serbest sıvıya belirtilen üç ölçütten ikisinin eşlik ettiği yüksek riskli örüntü birden çok travma çalışmasında doğrulanmıştır ve kanama kontrolü için derhal cerrahi girişim gerektirir. [[K7 s. 1536]]</div></section>

<section class="wrap blk ders-sec" id="rs01a-kayip"><h2>Kan kaybını ekibe hangi sınıfla bildirirsiniz?</h2>
<p class="intro">Kanama sınıfı, hasar kontrol resüsitasyonu ve hasar kontrol cerrahisi terimleri, kan kaybeden hastayı devralan ekibe hangi müdahalelerin gerekebileceğini hızla aktarır. [[K7 s. 1536]]</p>
${rs01aSekil('kayip','Kanama sınıfını değiştirin ve perfüzyon yanıtını okuyun','1536–1537')}
<p>Yüzdelerin paydası hastanın başlangıçtaki dolaşan kan hacmidir. [[K7 s. 1536]] Kitabın yaklaşık hacimleri erişkinde 70 mL/kg, çocukta 80 mL/kg ve bebekte 90 mL/kg’dır. [[K7 s. 1536]] Örneğin 80 kg ağırlığındaki bir erişkinde başlangıç hacmi yaklaşık 5,6 L’dir. [[K7 s. 1536]]</p>
${rs01aSekil('hacim','80 kg erişkinde yüzdeyi kan hacmine çevirin','1536–1537')}
<table class="rs01a-tablo"><caption>Kanama ilerlerken ekip kararını değiştiren bulgular [[K7 s. 1536–1537]]</caption><thead><tr><th scope="col">Geçiş</th><th scope="col">Ekip neyi fark etmeli?</th></tr></thead><tbody>
<tr><th scope="row">I → II</th><td>Nabız ve basınç değişmeden tolere edilen kayıp artık sempatik yanıt gerektirir, bu evrede intravenöz sıvı replasmanı endikedir. [[K7 s. 1536–1537]]</td></tr>
<tr><th scope="row">II → III</th><td>Sıvı desteğine bağımlılık geliştiğinde bunu bütün ekibe bildirin ve kanamayı durdurmak için hasar kontrol girişimi gerekip gerekmediğini görüşün. [[K7 s. 1537]]</td></tr>
<tr><th scope="row">III → IV</th><td>Derin hipotansiyon ve yanıtsızlıkta kan ürünlerinin hızla verilmesi ile hasar kontrol cerrahisinin birlikte yürütülmesi gerekir. [[K7 s. 1537]]</td></tr></tbody></table>
<p>Kitabın bu sınıflamada kullandığı masif transfüzyon tanımı, 24 saat içinde 10 üniteden fazla eritrosit verilmesidir. [[K7 s. 1537]] Sınıf IV’te yalnız basıncı yükseltmeye çalışmak yerine kanamayı durduracak ekiple kanı verecek ekibin birlikte harekete geçmesi gerekir. [[K7 s. 1537]]</p></section>

<section class="wrap blk ders-sec" id="rs01a-tic"><h2>İlk sıvı verilmeden pıhtılaşma neden bozulabilir?</h2>
<p class="intro">Ağır travmalı hastaların %25’e varan bölümünde travmaya bağlı koagülopati (TIC), yaralanmanın hemen ardından ve resüsitasyondan önce vardır. [[K7 s. 1528]] Bu nedenle erken bozukluk yalnız verilen sıvıların dilüsyon etkisiyle açıklanamaz ve TIC ölüm için bağımsız bir risk etkenidir. [[K7 s. 1537]]</p>
${rs01aSekil('tic','Hipoperfüzyondan fibrin kaybına','1538–1539')}
<p>Yaygın doku hipoperfüzyonu erken koagülopatinin gelişiminde başlıca etkenlerden biri gibi görünür. [[K7 s. 1537]] Hipoperfüzyonda endotelin trombomodulin ve aktive protein C ile ilişkili yanıtı mikrodolaşımda trombozu önlerken yeni pıhtı oluşumunu da sınırlar. [[K7 s. 1538]] Kitabın mekanizma şemasında fibrin yıkım ürünleri FDP kısaltmasıyla gösterilir. [[K7 s. 1539]] Pıhtılaşmanın ekstrinsik yolunun baskılanmasına, mevcut fibrinin plazminle yıkılması eklenir. [[K7 s. 1538–1539]]</p>
${rs01aSekil('baz','Baz açığını değiştirince gözlenen sıklık nasıl değişir?','1537–1538')}
<table class="rs01a-tablo"><caption>Bir çalışmada baz açığı ile koagülopati ilişkisi [[K7 s. 1537–1538]]</caption><thead><tr><th scope="col">Baz açığı</th><th scope="col">Koagülopati gelişenler</th></tr></thead><tbody>
<tr><th scope="row">&lt;6 mEq/L</th><td>%2 [[K7 s. 1538]]</td></tr><tr><th scope="row">&gt;6 mEq/L</th><td>%20 [[K7 s. 1538]]</td></tr></tbody></table>
<p>Bu seride koagülopatili hastaların yaralanma şiddeti puanları muhtemelen daha yüksekti, ancak TIC gelişimiyle ilişkili bulunan özellik metabolik asidozdu. [[K7 s. 1537–1538]] Baz açığı arttıkça koagülopatinin daha sık görülmesi, hipoperfüzyon derecesiyle bir ilişki düşündürür. [[K7 s. 1538]]</p>
<p>Prospektif bir çalışmada baz açığı büyüdükçe pıhtılaşma bozukluğu ilerlemiş, plazma trombomodulini yükselmiş ve protein C düzeyi aktivasyonla uyumlu olarak düşmüştür. [[K7 s. 1538]] Bu örüntü, protrombin ve parsiyel tromboplastin zamanlarındaki uzamada söz konusu proteinlerin antikoagülan etkisinin rol oynayabileceğini destekler. [[K7 s. 1538]] Erken başlayan TIC’ye artmış mortalite eşlik etmiştir. [[K7 s. 1538]]</p>
${rs01aSekil('txa','CRASH-II’de zaman penceresi ve iki uygulama evresi','1539–1540')}
<p>Traneksamik asit kardiyak ve ortopedik cerrahide daha az kanamayla ilişkilidir, bu etki muhtemelen antifibrinolitik özelliğinden kaynaklanır. [[K7 s. 1539]] CRASH-II’nin randomize karşılaştırmasında sonuç ölçütü kanamaya bağlı ölümdür ve yarar tedavinin yaralanmaya göre ne zaman başladığına bağlıdır. [[K7 s. 1539–1540]]</p>
<p>Kitaptaki zaman–etki grafiğinde kanamadan ölüm için odds oranının 1’in altında kalması yarar, üzerinde olması zarar yönünü gösterir ve belirsizlik %95 güven aralığıyla verilir. [[K7 s. 1540]] Çalışma travmada traneksamik asit kullanımını yaygınlaştırmış olsa da katılımcıların çok azının transfüzyon gerektirmesi veya alması, sonuçların uygulanabilirliğinin yeniden tartışılmasına yol açmıştır. [[K7 s. 1539]]</p></section>

<section class="wrap blk ders-sec" id="rs01a-kan"><h2>Hasar kontrolünde kan ürünleri ve cerrahi</h2>
<p class="intro">Hasar kontrol resüsitasyonu (DCR), ağır kanamada eritrosit, taze donmuş plazma ve trombosit ünitelerini erken dönemde 1:1:1 oranında vermeyi amaçlar. [[K7 s. 1528]] Bu yaklaşım erken TIC’yi önlemek veya düzeltmek için benimsenmiştir. [[K7 s. 1541]]</p>
${rs01aSekil('urun','Dengeli transfüzyonda hangi bileşen ne sağlar?','1541')}
<p>Çatışma bölgesindeki askerî ekipler, yaralı sayısı eldeki kan kaynaklarını aştığında özellikle uzak veya ileri üslerde onlarca yıldır tam kan kullanmıştır. [[K7 s. 1540]] Bir askerden kan alınıp işlenerek diğerine ulaştırılması yaklaşık bir saat sürer. [[K7 s. 1540]] Kan hâlâ sıcaktır, trombositler ve pıhtılaşma faktörleri uygun sıcaklık ve pH koşullarındadır. [[K7 s. 1540]]</p>
<p>Bu koşullarda tam kan hayat kurtarıcıdır, ancak ABD Savunma Bakanlığı çoğu çatışma alanında kan bankacılığı ile bileşen kullanımını sürdürebildiği için tam kan gereksinimi seyrektir. [[K7 s. 1540–1541]] 2000’li yıllardaki çatışmalarda ağır yaralı askerlerin geriye dönük değerlendirmesi, resüsitasyonda erken plazma verilmesini daha iyi sağkalımla ilişkilendirmiştir. [[K7 s. 1541]]</p>
<p>Tam kanın özelliklerine yaklaşmak amacıyla dengeli bileşen tedavisi önce askerî protokollere girmiş, ardından büyük sivil travma merkezlerinde de benimsenmiş ve sağkalımda iyileşme bildirilmiştir. [[K7 s. 1541]] Ancak ortaya çıkan karışım pansitopeniktir ve hematokrit ile pıhtılaşma faktörü yoğunlukları tam kandakinin ancak bir bölümüdür. [[K7 s. 1541]] Erken kan ürünlerine verilen ağırlık arttıkça travmanın ilk resüsitasyonunda kristalloid kullanımı belirgin azalmıştır. [[K7 s. 1541]]</p>
${rs01aSekil('uyum','Acil çıkıştan uygunluk testine: hangi dal izlenir?','1541–1542')}
<h3>Acil kanı seçerken</h3>
<ol><li><b>Beklemeye zaman yoksa.</b> Çoğu travma merkezi ağır kanaması olan hastaya hemen verebilmek için acil çıkışa hazır O Rh-negatif eritrosit bulundurur. [[K7 s. 1541]] Çapraz karşılaştırma yapılmadan bu ürünü alanlar masif transfüzyon gereksinimi daha yüksek olan gruptur. [[K7 s. 1541]]</li>
<li><b>Aciliyet azalınca.</b> Genel sıra acil O Rh-negatif üründen hastanın grubuna özgü ürüne, ardından çapraz karşılaştırılmış üniteye geçiştir. [[K7 s. 1541]] <a href="#/dersler/klinik/25b">Kan grupları ve uyumluluk testleri</a></li>
<li><b>Çok sayıda karşılaştırılmamış ünite verilmişse.</b> K7, çapraz karşılaştırılmamış O Rh-negatif eritrosit miktarı sekiz üniteyi aştığında hastanın kendi grubuna dönmeden O Rh-negatif ile sürdürülmesini tarif eder. [[K7 s. 1541–1542]] Kitap bu durumda gruba dönüşün resüsitasyonu ve sağkalımı olumsuz etkileyebilecek transfüzyon reaksiyonu riski taşıdığını belirtir. [[K7 s. 1542]]</li></ol>
<div class="note"><b>Cerrahi ekip neyi hedefler?</b> Hasar kontrol cerrahisi, ağır yaralı ve kanayan hastada kanamayı durdurmayı ve gastrointestinal içeriğin karın boşluğuna yayılmasını sınırlamayı amaçlar. [[K7 s. 1529]] Acil eksploratif laparotomide kanayan odaklar bulunup kontrol edilirken cerrahiye aralar verilmesi anestezi ekibine resüsitasyon fırsatı tanır ve uzamış hipotansiyonla hipotermiyi önlemeye yöneliktir. [[K7 s. 1529]] <a href="#/dersler/resus/01b">Kesin travma girişimleri</a></div>
<p>DCR’yi değerlendiren çalışmaların çoğu geriye dönüktür. [[K7 s. 1542]] Kitap, 2013’te yayımlanan ve ABD’deki 10 düzey 1 travma merkezini kapsayan prospektif PROMTT çalışmasında yaralanma ve hemorajik şok ağırlaştıkça masif transfüzyon gerektiren TIC ile ölüm riskinin arttığını aktarır. [[K7 s. 1542]] Ayrıca aktive protein C’nin katkısını ve hemorajik şokta kan temelli resüsitasyonun kristalloid ağırlıklı yaklaşıma göre yararını vurgular. [[K7 s. 1542]]</p></section>

<section class="wrap blk ders-sec" id="rs01a-teg"><h2>Hangi ürün eksik? Pıhtıyı zaman içinde okuyun</h2>
<p class="intro">Yatak başı işlevsel pıhtılaşma testleri belirli eksiklikleri gösterebildiği için ekip, kan ürününü seçerken yalnız sabit 1:1:1 oranına bağlı kalmaz. [[K7 s. 1542]]</p>
${rs01aSekil('teg','Tromboelastogramda oluşum, dayanıklılık ve çözülme','1542–1543')}
<p>Tromboelastografi (TEG) ve rotasyonel tromboelastometri (ROTEM) pıhtının oluşma hızını ve dayanıklılığını değerlendirir. [[K7 s. 1542]] Sonuç, koagülasyon basamaklarıyla trombositlerin ve fibrinolitik sistemin etkileşimini yansıtır. [[K7 s. 1542]] Temel mekanizmalar için <a href="#/dersler/fizyoloji/72">Hemostaz</a> dersine bakın.</p>
<p>Pıhtılaşmanın farklı bileşenlerindeki eksiklikler, izin farklı evrelerinde kendini gösterir. [[K7 s. 1543]] Bir iz okunurken önce düz başlangıç dönemi, sonra genişleme eğimi ve en büyük açıklık, en son da açıklığın ne zaman azalmaya başladığı incelenebilir. [[K7 s. 1543]]</p>
<details class="rs01a-detay"><summary>TEG’de aynı iz üzerinden üç ayrı soru sorun</summary><ul>
<li><b>İz ne zaman açılıyor?</b> Başlangıçta çizginin düz kalması pıhtı oluşumunun henüz başlamadığı döneme karşılık gelir, iki kolun ayrılması ise oluşan pıhtının gerinim ölçer üzerinde direnç yaratmaya başladığını gösterir. [[K7 s. 1543]]</li>
<li><b>İz nasıl genişliyor?</b> Açılan kolların eğiminden okunan α açısı fibrinojen depolarıyla ilişkilidir, kolların ulaştığı en büyük açıklık ise trombosit işlevi hakkında bilgi verir. [[K7 s. 1543]]</li>
<li><b>İz ne zaman daralıyor?</b> Pıhtının sonunda çözülmesiyle amplitüdün azalması beklenir, artmış fibrinolizi düşündüren özellik maksimum amplitüdden sonraki daralmanın erken başlamasıdır. [[K7 s. 1543]] Şekilde son evre seçildiğinde sayısal bir hasta ölçümü yerine bu erken daralma görülür. [[K7 s. 1543]]</li></ul></details>
<p>Şekil açıklamasında ACT, aktive pıhtılaşma zamanının kısaltmasıdır ve izin üzerinde ayrıca R, K, EPL ve Ly30 gösterimleri yer alır. [[K7 s. 1543]] İzdeki değişiklikleri yorumlarken kitabın üzerinde durduğu ayrım, pıhtı gelişirken oluşan genişleme ile fibrinoliz başlayınca ortaya çıkan daralmadır. [[K7 s. 1543]]</p>
<p>Travma resüsitasyonunda bu yöntemlerle fibrinoliz saptanabilir ve kan ürünü kullanımı azaltılabilir. [[K7 s. 1542]] Daha az ürün verilmesi hem olası enfeksiyöz maruziyeti hem maliyeti azaltır. [[K7 s. 1542]]</p></section>

<section class="wrap blk ders-sec" id="rs01a-mtp"><h2>Masif transfüzyonu başlatmak kadar sonlandırmak da önemlidir</h2>
<p class="intro">Masif transfüzyon protokolü (MTP), kan bankasının ürünleri önceden belirlenen oranlarda hazırlamasını ve kanama sürdükçe hemostatik resüsitasyonun kesintisiz yürütülmesini sağlar. [[K7 s. 1544]]</p>
${rs01aSekil('mtp','Kan bankasından kanama kontrolüne ekip iletişimi','1544')}
<ul><li><b>Enfeksiyon.</b> AIDS, hepatit B ve hepatit C transfüzyonun bilinen riskleri arasındadır, ancak modern donör taraması bu enfeksiyonların sıklığını 10.000 kata kadar azaltmıştır. [[K7 s. 1543]]</li>
<li><b>Akciğer hasarı.</b> Yakın zamana dek transfüzyonla ilişkili ölümün başlıca nedeni olan transfüzyona bağlı akut akciğer hasarının (TRALI) sıklığı belirgin azalmıştır. [[K7 s. 1543]] Başlıca risk donör plazmasındaki HLA antikorları olduğundan çoğu kan bankası plazma ve trombositi erkeklerden, hiç gebe kalmamış kadınlardan veya anti-HLA testi negatif kadınlardan kabul eder. [[K7 s. 1543–1544]]</li>
<li><b>Dolaşım yüklenmesi.</b> K7’ye göre DCR sırasında en büyük transfüzyon riski, ürün verme hızı hastanın kalp debisini aştığında gelişen transfüzyonla ilişkili dolaşım yüklenmesidir (TACO). [[K7 s. 1544]] Özellikle kanama kontrol altına alınmışken ürün veren ekibin bundan habersiz kalması tehlikelidir. [[K7 s. 1544]]</li></ul>
<p>Kristalloid ağırlıklı resüsitasyonla karşılaştırıldığında protokole dayalı kan tedavisi travmada sağkalımı artırır ve ilk 24 saatte kullanılan toplam kan ürününü azaltır. [[K7 s. 1544]] Ağır sepsis, septik şok ve ventilatörle ilişkili pnömoni gibi akut enfeksiyöz komplikasyonlar azalır. [[K7 s. 1544]] Resüsitasyon sonrası organ işlev bozukluğu daha azdır ve çoklu organ yetmezliği gelişme odds’unda %80 azalma bildirilmiştir. [[K7 s. 1544]]</p>
<p>Protokol hastaya sağkalım ve daha az komplikasyon, kuruma ise kıt kan bankası kaynaklarının daha verimli kullanılması bakımından yarar sağlar. [[K7 s. 1544]] Karmaşık cerrahi, transplantasyon veya travma resüsitasyonu yapan hastanelerin çoğunda MTP vardır, ancak transplantasyon, kanser ve kalp cerrahisi hastalarının transfüzyon gereksinimleri travmadakinden farklı olabilir. [[K7 s. 1544]]</p>
<details class="rs01a-detay"><summary>Kan bankası ile ameliyathane hangi sorulara yanıt verir?</summary><ul>
<li><b>Ürünler zamanında gelecek mi?</b> Kan bankasında yalnız eritrositlerin hemen hazır olması hemostatik resüsitasyonu geciktirebilir, MTP ise plazma ve diğer ürünlerin de öngörülen oranlarda hazırlanmasını sağlar. [[K7 s. 1544]]</li>
<li><b>Kanamayı durduran ekipten haber var mı?</b> Kanama sürerken gerekli olan ürün verme hızı, kanama durduğunda artık hastanın kalp debisini aşabilir. [[K7 s. 1544]] Kaynak kontrolünü sağlayan ekibin bunu ürün veren kişiye bildirmesi bu nedenle resüsitasyonun bir parçasıdır. [[K7 s. 1544]]</li>
<li><b>Kurum hangi sonucu izler?</b> Hasta açısından erken dönemde kullanılan toplam ürün, enfeksiyöz komplikasyonlar ve sonraki organ işlevi önem taşırken kurum açısından sınırlı stokları etkin kullanmak da protokolün bir yararıdır. [[K7 s. 1544]]</li></ul></details>
<p>Protokolü kimin başlatabileceği önceden belirlenmelidir çünkü aktivasyonun maliyeti, stoklara etkisi, eğitimli personel gereksinimi ve kan bankasının rutin işlerine etkisi vardır. [[K7 s. 1544]] Yıllık gözden geçirme, güncel bilgi, teknoloji ve ilaçların kan ürünü kullanımına yansıtılmasına yardımcı olur. [[K7 s. 1544]]</p></section>

<section class="wrap blk ders-sec" id="rs01a-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi bağımsız değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="rs01a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs01a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs01a-3"></div></div></section>
<section class="wrap blk ders-sec" id="rs01a-p2"><h2>Part II · SOE 4 · Resüsitasyon ve acil tıp</h2>
<div class="card soe-soru"><b>Vaka açılışı</b><p>Travma hastasında mekanik ventilasyona başladıktan hemen sonra dolaşım çöküyor. [[K7 s. 1534]] Hangi geri döndürülebilir nedeni derhal ararsınız? Eşzamanlı kanamayı nasıl değerlendirirsiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Ventilasyonla belirginleşen tansiyon pnömotoraksı düşünür, tepe inspiratuvar basıncını ve tidal hacmi gözden geçiririm. [[K7 s. 1533–1534]] Kitaptaki kollaps yaklaşımında ventilatörü ayırır, bilateral iğne torakostomisini ve ardından tüp torakostomiyi tarif ederim. [[K7 s. 1534]]</li>
<li>Nabız ve basıncı kontrol eder, arrest varsa yatak başı göğüs ve karın ultrasonunda boş kalp veya büyük kan birikimi ararım. [[K7 s. 1534]] Ciddi ekstremite damar yaralanmasında turnikeyle erken kanama kontrolü sağlarım. [[K7 s. 1534–1535]]</li>
<li>FAST sonucunu penetran mekanizma, sistolik basınç ve kalp hızıyla birlikte yorumlarım. [[K7 s. 1536]] Yüksek riskli örüntüyü cerrahi kanama kontrolü ve masif transfüzyon gereksinimi açısından ekibe hemen bildiririm. [[K7 s. 1536]]</li>
<li>Ağır kanamada dengeli kan ürünü desteğini başlatır, pıhtılaşma testleriyle yönlendirir ve kanama kontrol edildiğinde ürün hızını yeniden değerlendiririm. [[K7 s. 1541–1544]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> FAST’ın dört bölgesini gösterin ve serbest sıvı dalına risk ölçütlerini ekleyin. [[K7 s. 1536]] TEG’de maksimum amplitüdü ve artmış fibrinolizde erken daralmayı işaretleyin. [[K7 s. 1543]]</div>
<div class="note plain"><b>Ek sorular.</b> Boyunluğun önü çıkarıldığında başı kim, nasıl tutar? [[K7 s. 1532]] Baz açığı ile erken koagülopati arasında nasıl bir ilişki gözlenmiştir? [[K7 s. 1537–1538]] Cerrahın “kanama durdu” bilgisini ürün veren ekibe iletmesi hangi riski azaltır? [[K7 s. 1544]]</div></section>
<section class="wrap blk ders-sec" id="rs01a-ozet"><h2>Özet</h2><ul class="ozet">
<li>Akut travmada dolu mideyi, servikal yaralanma olasılığını ve başarısız entübasyon için alternatif hava yolunu birlikte düşünün. [[K7 s. 1531–1532]]</li>
<li>Ventilasyon sonrası kollapsta tansiyon pnömotoraksı, travmatik arrestte göğüs ve karın içi kanamayı hızla değerlendirin. [[K7 s. 1534]]</li>
<li>FAST’ta serbest sıvıya eşlik eden mekanizma, basınç ve taşikardi kanama kontrolünün aciliyetini belirlemeye yardım eder. [[K7 s. 1536]]</li>
<li>TIC resüsitasyon başlamadan ortaya çıkabilir ve hem fibrin oluşumunun bozulmasını hem pıhtının hızla çözülmesini içerir. [[K7 s. 1537–1539]]</li>
<li>Dengeli ürün desteğini yatak başı pıhtılaşma bulgularıyla yönlendirin ve kanama durduğunda ekibi dolaşım yüklenmesine karşı uyarın. [[K7 s. 1541–1544]]</li></ul>
<div data-viz="tamam" data-modul="resus" data-bolum="01a"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/resus">← İçindekiler</a><a href="#/dersler/resus/01b">Sonraki: Kesin travma girişimleri, travmatik beyin hasarı ve omurilik yaralanması →</a></nav></section>`
};
