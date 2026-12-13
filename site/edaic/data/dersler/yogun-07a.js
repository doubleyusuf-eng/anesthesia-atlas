VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb07a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${bas.map((b) => `<th>${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['hacim', 'Hacim, basınç, herniasyon'],
    ['akim', 'Kan akımı ve kısır döngüler'],
    ['sivi', 'Kan–beyin bariyeri ve sıvı'],
    ['bakim', 'Akciğer, beslenme, sıcaklık'],
    ['muayene', 'Muayene ve skalalar'],
    ['ikb', 'İKB ve SPB izlemi'],
    ['oto', 'Akım ve otoregülasyon izlemi'],
    ['oksijen', 'SjvO₂, PbtO₂ ve NIRS'],
    ['diyaliz', 'Mikrodiyaliz'],
    ['elektrik', 'EEG ve uyarılmış potansiyel'],
    ['goruntu', 'BT skorları'],
    ['tbh', 'Ağır TBH tedavisi'],
    ['spinal', 'Spinal kord hasarı'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/yogun/07a'] = {
    grup: 'dersler',
    eyebrow: 'Yoğun bakım · Bölüm 7 · Ders 07a · Miller ek',
    baslik: 'Nöroyoğun bakım: İKB/SPB, ağır travmatik beyin hasarı ve ileri nöromonitörizasyon',
    lede: `Travmatik beyin hasarında (TBH) primer hasarın boyutu tedaviyle değişmez. Nöroyoğun bakım, sekonder hasarı önlemek için basıncı, akımı, oksijeni ve metabolizmayı izler ve düzeltir. ${K8('1111, 1121')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb07a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb07a-hacim">
  <h2>İntrakraniyal hacim, basınç ve herniasyon</h2>
  <p class="intro">Sert kafatası genişleyemez. Sınırlı dengeleme kapasitesi tükendiğinde küçük bir hacim artışı intrakraniyal basıncı (İKB) orantısız yükseltir. ${K8('1111–1112')} Monro–Kellie ilkesi ve Cushing yanıtı için bkz. <a href="#/dersler/fizyoloji/49">İntrakraniyal basınç ve kafa travması</a>.</p>
  ${sekil('herni', 'Aynı hacim artışı, farklı basınç', `Eğri ve kesit şematiktir; basınç eksenine sayı verilmemiştir. ${K8('1112–1113')}`)}
  <p>Bu ilişkiye sıklıkla kompliyans eğrisi denir, ancak doğru ad <strong>intrakraniyal elastans eğrisidir</strong>. Elastansın artması kompliyansın kötüleşmesi demektir. Küçük hacim artışları beyin omurilik sıvısının (BOS) spinal kanala kaymasıyla karşılanır. ${K8(1112)}</p>
  <p>Hacmi doku (kitle) ya da sıvı artırır: kan, ödem veya BOS. Kan damar dışında (kanama) ya da başlıca venöz yatakta birikebilir. ${K8(1112)} Ödemin iki türü vardır.</p>
  <ul>
    <li><strong>Sitotoksik ödem:</strong> hipoksiye bağlı olarak hücre içi kompartman şişer. ${K8(1112)}</li>
    <li><strong>Vazojenik ödem:</strong> genellikle yüksek kan basıncıyla kan–beyin bariyeri bozulur, sıvı interstisyumda birikir. Serum proteinleri dokuya geçer ve etkileri uzun sürer. Beyaz cevherde, gri cevhere göre daha belirgindir. ${K8('1112–1113')}</li>
  </ul>
  <h3>Kompartmanlar ve herniasyon</h3>
  <p>Falks serebri ve tentorium serebelli kraniyal boşluğu bölmelere ayırır; başlangıçta BOS’un ekstrakraniyal boşluklara kayması bölmeler arasındaki basınç farkını dengeler. Hacim artışı sonunda dokuyu bu bölmelerin açıklıklarından iter. ${K8(1112)}</p>
  ${tablo(['Aşama', 'Ne olur?', 'Bulgu'], [
    ['Lateral herniasyon', 'Monro deliği tıkanabilir, BOS drenajı bozulur', `Basınç artışı güçlenir ${K8(1112)}`],
    ['Tentoriyal herniasyon', 'Üçüncü ventrikül ve kanal tıkanır, orta beyin sıkışır', `Tek taraflı pupilla dilatasyonu, kitleyle aynı tarafta (Kernohan çentik fenomeni) ya da karşı tarafta paralizi, solunum anormalliği ${K8(1112)}`],
    ['Serebellar iniş', 'Beyin sapı foramen magnumda sıkışır', `İki taraflı fikse pupilla, taşikardi veya bradikardi, sistemik hipertansiyon ${K8(1112)}`]
  ])}
  <p>Venöz drenaj da kısır döngüye girer. Şişen doku, korteksten sinüslere uzanan köprü venleri sıkıştırır. Starling direnci gibi davranan bu venlerde akım azalınca basınç artışı hem büyür hem uzar. ${K8(1112)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-akim">
  <h2>Serebral kan akımı ve sekonder hasarın kısır döngüleri</h2>
  <p class="intro">Serebral arteriyoller metabolik gereksinime uygun, sabit bir serebral kan akımı (SKA) için çaplarını sürekli değiştirir. Genişlediklerinde serebral kan hacmi (SKH) ve İKB de artar. ${K8('1112–1113')}</p>
  ${sekil('ska', 'PaO₂, PaCO₂ ve OAB değişince damar ve akım', `Eğriler Şekil 84.3’ten yaklaşık okunmuştur. Damar çapı ve ok uzunluğu şematiktir. ${K8(1113)}`)}
  <p>Arteriyoller PaCO₂ artışına, PaO₂ azalmasına ve düşük ortalama arter basıncına (OAB) genişleyerek yanıt verir. CO₂ yanında hidrojen, potasyum, kalsiyum, nitrik oksit, adenozin ve laktat da metabolik aracılardır. ${K8(1112)} Normal düzenek: <a href="#/dersler/fizyoloji/48">Serebral kan akımı</a>.</p>
  ${sekil('dongu', 'İki kısır döngü: solunumsal ve hemodinamik', `Akış şematiktir. ${K8('1113–1114')}`)}
  <p>Solunumsal döngü bilinç kaybıyla, hemodinamik döngü sistemik hipotansiyonla başlar. İkisi de vazodilatasyon, SKH ve İKB artışı, serebral perfüzyon basıncı (SPB) düşüşü yolunda birleşir. ${K8('1113–1114')} Bu nedenle kalp debisi ve SPB korunur, hava yolu kaybı önlenir. Hipoksemiyle birlikte olan hipotansiyon, serebral morbiditenin kanıtlanmış bir nedenidir. ${K8(1113)}</p>
  <h3>Primer ve sekonder hasar</h3>
  <p><strong>Primer hasar</strong> travma ya da iskemi anında oluşur. <strong>Sekonder hasar</strong> sağlam dokuya yavaş yavaş yayılır. Onu başlatan fizyolojik sapmalar hipotansiyon, hipoksi, hiper- ve hipokapni, hiper- ve hipoglisemi, ateş ve nöbettir. ${K8(1113)}</p>
  <p>Oksijen ve besin sunumu hücrenin eşiğinin altına inince sitokin ve kemokin salınımı başlar. İnflamasyon hasarı genişletir, kan–beyin bariyerini bozar, apoptoz ve nekroza yol açabilir. ${K8('1112–1113')}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-sivi">
  <h2>Kan–beyin bariyeri, ozmolalite ve sıvı seçimi</h2>
  <p class="intro">Sağlam kan–beyin bariyeri sodyum ve klorürün serbest geçişini bile sınırlar. Bu yüzden beyinde suyun yönünü onkotik basınç değil, <strong>toplam ozmolar gradiyent</strong> belirler. ${K8(1114)}</p>
  ${sekil('kbb', 'Sıvıyı seçin, suyun yönünü izleyin', `Ok kalınlıkları şematiktir; ozmolaliteler ortalama ölçülen değerlerdir. ${K8('1114–1115')}`)}
  <p>Kapillerden net sıvı geçişi: <strong>J<sub>v</sub> = K<sub>f</sub> × ([P<sub>c</sub> − P<sub>i</sub>] − σ[π<sub>c</sub> − π<sub>i</sub>])</strong>. P hidrostatik, π ozmotik basınçtır; c kapilleri, i interstisyumu gösterir. K<sub>f</sub> yüzey alanı ile hidrolik iletkenliğin çarpımı, σ yansıma katsayısıdır. ${K8(1114)}</p>
  <p>Vücudun geri kalanında küçük çözünenler bazal membrandan geçer, ozmotik gücü yalnız büyük proteinler oluşturur. Beyinde ise onkotik basıncın payı yalnız <strong>1 mOsm/kg</strong> kadardır. ${K8(1114)}</p>
  <p>Plazma ozmolalitesi 280–300 mOsm/kg’dır ve dışarıdan mannitol gibi ozmotik bir madde verilmedikçe neredeyse tümüyle sodyuma bağlıdır: <strong>2 × [Na] + glukoz/18 + kan üre azotu (BUN)/2,8</strong>. Yalnız 4–5 mOsm/kg’lık düşüş serebral ödemi artırır; hipotonik sıvı verilmez. ${K8(1114)}</p>
  ${tablo(['Sıvı', 'Ölçülen ozmolalite (mOsm/kg)', 'Teorik ozmolarite (mOsm/L)'], [
    ['Plazma', '288 [280–300]', '291'],
    ['%0,9 salin', '285 [282–286]', '308'],
    ['Ringer laktat', '257 [257–258]', '276'],
    ['%4 jelatin', '271 [270–272]', '274'],
    ['%4 insan albümini', '266 [266–267]', `274,4 ${K8(1115)}`]
  ])}
  <p>Tablonun dersi şudur: ölçülen değer çoğu kez hesaplanandan düşüktür. ${K8(1114)} Bariyerin bozulması zamana ve hastalığa göre değişir; hipertonik ajanın yararı da buna bağlıdır. Aşırı perfüzyon basıncı ve damar içi hipotonisite ödemi artırır. ${K8(1111)} Ayrıntı: <a href="#/dersler/fizyoloji/47">Kan–beyin bariyeri</a>.</p>
  <p>Beyin hasarının kendisi de sıvı dengesini bozar. Diabetes insipidus poliüri, hipovolemi ve tedavi edilmezse hipotansiyon yapar. Ozmotik diüretikler iyatrojenik nedendir. Beyin sapı ya da spinal kord hasarındaki sempatik denervasyon venöz göllenmeyle dönüşü azaltabilir. ${K8(1114)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-bakim">
  <h2>Beyin için bütün vücut: akciğer, beslenme, glukoz ve sıcaklık</h2>
  <p class="intro">Beyin hasarı diğer organları bozar, bozulan organlar da beyni etkiler; buna organların çapraz konuşması denir. Nöroyoğun bakım ekibiyle izlem, düşük hastane içi mortalite ve kısa yatışla ilişkilidir. ${K8(1111)}</p>
  ${sekil('yatak', 'Beyin hasarlı hastanın yatak başı', `Açı ve cihazlar temsilîdir. ${K8('1115–1116, 1121–1122')}`)}
  ${tablo(['Sistem', 'Ağır TBH’de olası komplikasyonlar'], [
    ['Genel', 'Ateş, inflamatuvar aktivasyon'],
    ['Kardiyovasküler', 'Bradikardi, taşikardi, atriyal fibrilasyon; hipertansiyon, hipotansiyon; sol ventrikül disfonksiyonu'],
    ['Solunum', 'Apne; pnömoni (aspirasyon, hipostatik, ventilatör ilişkili); pulmoner ödem; ARDS'],
    ['Gastrointestinal', 'Gastrik erozyon, ileus, konstipasyon, perforasyon, malabsorpsiyon'],
    ['Böbrek', 'Dehidratasyon, akut böbrek yetmezliği, idrar yolu enfeksiyonu'],
    ['Hematolojik', 'Anemi, lökositoz, koagülopati ve DİK, derin ven trombozu, pulmoner emboli'],
    ['Metabolik/endokrin', `Na, K ve glukozda düşme ya da yükselme; hipomagnezemi, hipofosfatemi; katabolik azotemi; rabdomiyoliz ${K8(1112)}`]
  ])}
  <h3>Akciğer</h3>
  <p>PaO₂’nin 60 mmHg altına düşmesi hem oksijen sunumunu azaltır hem vazodilatasyonla İKB’yi yükseltir. Bozulmuş refleksler ve yinelenen aspirasyon pnömoniyi sıklaştırır. Beyinden salınan sitokinler ARDS ve SIRS’ı başlatabilir; ARDS de beyindeki inflamasyonu tetikleyebilir. ${K8(1114)} Ayrıca bkz. <a href="#/dersler/yogun/04a">Solunum yetmezliği</a>, <a href="#/dersler/yogun/04b">Akut böbrek hasarı</a> ve <a href="#/dersler/yogun/04c">Septik şok</a>.</p>
  <p>Düşük tidal hacim, yüksek frekans ve yüksek PEEP’e dayanan “akciğeri aç” yaklaşımı nöroşirürji hastasında uygulanabilir görünmektedir. <strong>15 cmH₂O’ya kadar PEEP</strong>, İKB ve SPB’yi bozmadan beyin doku oksijenini artırıyor gibidir. ${K8(1114)}</p>
  <h3>Beslenme ve glukoz</h3>
  <p>Enerji ve protein açığı yatışı uzatır. Enteral beslenmeye mümkün olduğunca erken başlanır. İlk gün başlamak enfeksiyon ve komplikasyonları azaltabilir. 5.–7. gün hedefi bazal kalori gereksinimini karşılamaktır. ${K8('1115, 1122')} Ventilatör ilişkili pnömoniyi azaltmak için transgastrik jejunal tüp önerilir. ${K8(1115)} Yöntemler için bkz. <a href="#/dersler/yogun/03">Yoğun bakımda beslenme</a>.</p>
  <p>Stres hiperglisemisi kötü sonuçla ilişkilidir. Buna karşılık 80–120 mg/dL’yi hedefleyen sıkı kontrol hipoglisemiyi artırmış, üst sınırı 150 mg/dL olan konvansiyonel tedaviden iyi sonuç vermemiştir. Miller’ın önerdiği hedef <strong>110–150 mg/dL</strong>’dir. ${K8(1115)}</p>
  <h3>Sıcaklık</h3>
  <p>Beyin hasarlı hastaların %70’inden fazlasında ateş gelişir ve üçte birinde neden bulunamaz; buna çoğu kez santral ateş denir. Kateterler (arteriyel, venöz, BOS) ve hasarlı akciğer başlıca enfeksiyon kaynaklarıdır. Hücreye, bariyere ve endotele ilerleyici termal hasar eşiği <strong>39–40 °C</strong> arasında görünmektedir. Erken hiperterminin derecesi ve süresi yüksek morbidite ve mortaliteyle ilişkilidir. Ateş oksijen tüketimini ve metabolik stresi artırır. Sıcaklık yönetimi hafif hipotermi, kontrollü normotermi ve agresif ateş tedavisini kapsar. ${K8(1115)}</p>
  <ul>
    <li><strong>Yöntem:</strong> sapmayı en aza indirmek için jel pedler ya da damar içi sıcaklık düzenleyici cihaz; ek olarak soğuk salin infüzyonu. ${K8(1115)}</li>
    <li><strong>İzlem:</strong> özofagus ya da mesane probuyla sürekli kor sıcaklık. ${K8(1115)}</li>
    <li><strong>Titreme:</strong> opioid, sedatif ya da kas gevşetici yerine önce asetaminofen gibi sedasyon yapmayan yöntemlerle hemen tedavi. ${K8(1115)}</li>
    <li><strong>Hipotermi:</strong> kafa travmasında hafif–orta hipotermi sonucu iyileştirmedi. Miller, hipoksik iskemik ensefalopatili yenidoğanlarda ve hastane dışı kardiyak arrest sonrası bazı çalışmalarda nörolojik yarar bildirir. ${K8(1115)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07a-muayene">
  <h2>Klinik muayene ve ağırlık skalaları</h2>
  <p class="intro">Hiçbir monitör düzenli nörolojik muayenenin yerini tutmaz: muayene bütün sinir sisteminin işlevini gösterir ve yinelenebilir. ${K8(1115)}</p>
  ${sekil('gks', 'GKS puanını kurun, WFNS evresini görün', `Postür çizimleri şematiktir. ${K8(1117)}`)}
  <p>En temel bulgu pupilla ışık refleksidir. <strong>Tek taraflı kaybı</strong> unkal herniasyona bağlı orta beyin basısını gösterebilen bir acildir. <strong>İki taraflı kayıp</strong> yaklaşan ya da gerçekleşmiş serebellar herniasyonu düşündürür; hızlı tedaviyle geri dönebilir. ${K8(1115)}</p>
  <p>Glasgow Koma Skalası (GKS), kademeli uyarılarla değerlendirilen göz açma, konuşma ve <em>en iyi</em> motor yanıtı ayrı ayrı puanlar. Sedatif ve anestezikler doğruluğunu düşürür. Bilinç kaybı süresi, bilinç değişikliği ve travma sonrası amnezi de değerlendirilir. ${K8(1115)}</p>
  ${tablo(['Puan', 'Motor', 'Sözel', 'Göz'], [
    ['6', 'Normal (emre uyar)', '–', '–'],
    ['5', 'Ağrıyı lokalize eder', 'Normal iletişim', '–'],
    ['4', 'Ağrıdan kaçınır', 'Dezoryante', 'Spontan'],
    ['3', 'Anormal fleksiyon', 'Uygunsuz kelimeler', 'Sesle'],
    ['2', 'Anormal ekstansiyon', 'Yalnız sesler', 'Ağrıyla'],
    ['1', 'Yanıtsız', 'Yanıtsız', `Yanıtsız ${K8(1117)}`]
  ])}
  <p>Dünya Beyin Cerrahları Federasyonu (WFNS) skalası GKS’ye motor defisiti ekler. Hunt–Hess skalası subaraknoid kanamanın (SAK) ağırlığını tanımlar ve sonucu öngörür. ${K8(1115)} İkisi de SAK yönetiminde kullanılır: <a href="#/dersler/yogun/07b">SAK ve vazospazm</a>.</p>
  ${tablo(['Evre', 'WFNS', 'Hunt–Hess', 'Hunt–Hess sağkalımı'], [
    ['1', 'GKS 15, motor defisit yok', 'Asemptomatik ya da hafif baş ağrısı', '%70'],
    ['2', 'GKS 13–14, motor defisit yok', 'Orta–ağır baş ağrısı, ense sertliği; olası kafa çifti felci dışında defisit yok', '%60'],
    ['3', 'GKS 13–14, motor defisit var', 'Hafif bilinç bozukluğu (konfüzyon, letarji), hafif fokal defisit', '%50'],
    ['4', 'GKS 7–12, defisit olsun olmasın', 'Stupor ve/veya hemiparezi', '%20'],
    ['5', 'GKS 3–6, defisit olsun olmasın', 'Koma ve/veya deserebre rijidite', `%10 ${K8(1117)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="yb07a-ikb">
  <h2>İKB ve serebral perfüzyon basıncı izlemi</h2>
  <p class="intro">İKB yüksekliği, özellikle tedaviye dirençliyse, yüksek mortalite ve olumsuz uzun dönem sonuçlarla ilişkilidir. Miller’ın aktardığı randomize çalışmada tek başına İKB izlemi uzun dönem sonucu değiştirmedi. ${K8('1115–1116')}</p>
  ${sekil('monitor', 'Monitörler nereye yerleşir?', `Resim temsilîdir; cihazlar aynı hastada birlikte kullanılmak zorunda değildir. ${K8(1116)}`)}
  <p>İzlem endikasyonlarından biri ağır kafa travmasıyla birlikte anormal bilgisayarlı tomografi (BT) bulgusudur; tedavi eşiği <strong>22 mmHg</strong>’dir. İkisi de kanıttan çok uzman görüşüne dayanır. ${K8(1116)} Endikasyonlar: <a href="#/dersler/resus/01b">Travmatik beyin hasarı</a>.</p>
  ${tablo(['', 'Mikrotransduser (gerinim ölçer, fiberoptik)', 'Ventriküler kateter'], [
    ['Gösterdiği basınç', 'Yalnız bulunduğu kompartman', 'Global İKB: altın standart'],
    ['BOS drenajı', 'Yapamaz', 'Yapar, tedavi edicidir'],
    ['Yerleştirme ve risk', 'Kolay, daha az invazif', `Ventriküle erişim gerekir; kanama ve enfeksiyon riski daha yüksek ${K8(1116)}`]
  ])}
  <p>Noninvazif İKB ölçümü henüz yeterince güvenilir değildir, sürekli dinamiği gösteremez ve araştırma alanında kalır. ${K8(1116)}</p>
  <h3>Basınç kadar süre de önemli</h3>
  <p>Bir çalışmada 20 mmHg düzeyindeki İKB’nin <strong>37 dakikayı aşan toplam süresi</strong> kötü sonuçla ilişkiliydi. Daha kısa sürelerde bu ilişki görülmedi. Otoregülasyon bozuksa ya da SPB 50 mmHg’nin altındaysa yüksek İKB daha az tolere edilir. İKB’yi bu yükle ve diğer monitörlerle birlikte yorumlamak tedaviyi bireyselleştirir. ${K8(1116)}</p>
  <h3>Serebral perfüzyon basıncı</h3>
  <p><strong>SPB = OAB − İKB</strong>; OAB’nin sıfır noktası <strong>kulak tragusudur</strong>. Baş elevasyonu ve barbitürat koması İKB ile birlikte OAB’yi de düşürür, SPB azalabilir. Çok yüksek ve çok düşük değerler zararlıdır; hedef <strong>60–70 mmHg</strong>’dir. Hastaya özgü “optimal SPB” yeni bir yaklaşımdır ve standart eşikten iyi sonuç verebilir. ${K8(1116)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-oto">
  <h2>Kan akımını ve otoregülasyonu yatak başında izlemek</h2>
  <p class="intro">Beynin enerji ve oksijen deposu yoktur, kesintisiz akım ister. Basınç yeterli görünse de akım yetersiz olabilir. ${K8(1116)}</p>
  ${tablo(['SKA (mL/100 g/dk)', 'Sonuç'], [
    ['50', 'Normal'],
    ['20', 'EEG’de yavaşlama; altında işlev bozulur'],
    ['15', 'İzoelektrik EEG'],
    ['6–15', 'İskemik penumbra'],
    ['&lt;6', `Nöronal ölüm ${K8('1116–1117')}`]
  ])}
  <p>BT perfüzyon ve PET ayrıntılı bilgi verir ama sürekli izlem sağlamaz. Yatak başında iki yöntem vardır: ${K8('1116–1117')}</p>
  ${tablo(['', 'Termal difüzyon akımölçeri', 'Transkraniyal Doppler (TCD)'], [
    ['İlke', 'Dokudan birkaç derece sıcak termistör ile sıcaklık probu arasındaki fark → mutlak SKA', 'Doppler kayması → büyük arterlerde akım <em>hızı</em>'],
    ['Özellik', 'İnvazif, sürekli, kantitatif, lokal', 'Noninvazif, sürekli; zamansal çözünürlüğü çok iyi'],
    ['Yer', 'Hipoperfüzyon riski olan bölge', 'Oftalmik, temporal ve foramen magnum pencereleri; Willis poligonu'],
    ['Kullanım', 'Vazospazm, otoregülasyon', 'Yetersiz SKA, otoregülasyon, CO₂ reaktivitesi, vazospazm, stenoz, TBH’de prognoz'],
    ['Sınır', 'Yerleştirme hatası, yeniden kalibrasyonda veri kaybı', `Hız, yalnız damar kesiti ve açı sabitse SKA ile doğrusaldır ${K8(1117)}`]
  ])}
  <p>Orta serebral arterde yüksek hız vazospazmdan da hiperemiden de kaynaklanabilir. <strong>Lindegaard oranı</strong> (orta serebral arter hızı / ekstrakraniyal karotis hızı) ikisini ayırır. ${K8(1117)} Eşik için bkz. <a href="#/dersler/klinik/08b">Kafa travması ve anevrizma</a>.</p>
  <h3>Otoregülasyon çalışıyor mu?</h3>
  ${sekil('prx', 'Basınç reaktivite indeksi: iki dalga aynı yöne mi gidiyor?', `Dalgalar ve nokta bulutu modeldir; indeks −1 ile +1 arasındadır. ${K8(1118)}`)}
  <ul>
    <li><strong>Statik otoregülasyon:</strong> tilt testi ya da vazopresörle kan basıncında bir süre sürdürülen bir değişiklik oluşturulur. ${K8(1117)}</li>
    <li><strong>Dinamik otoregülasyon:</strong> sistolik basıncın üzerinde şişirilmiş uyluk manşetleri hızla indirilir. ${K8('1117–1118')}</li>
    <li><strong>Sürekli izlem:</strong> basınç reaktivite indeksi, İKB ile arter basıncı eğrileri arasındaki Pearson korelasyon katsayısıdır. ${K8(1118)}</li>
  </ul>
  <p>İKB yerine TCD akım hızı, PbtO₂ ya da NIRS verisiyle de otoregülatuvar indeks hesaplanabilir. Otoregülasyonun kaybı kötü sonuçla ilişkilidir, tedaviyi ve prognozu yönlendirir. ${K8(1118)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-oksijen">
  <h2>Serebral oksijenasyon: SjvO₂, PbtO₂ ve NIRS</h2>
  <p class="intro">Bu üç yöntem oksijen sunumu ile tüketimi arasındaki dengeyi gösterir, ama beynin farklı büyüklükte bir bölümünü görürler. ${K8('1118–1119')}</p>
  ${sekil('fokal', 'Hangi monitör hangi sorunu görür?', `Tarama şematiktir; aralıklar kitaptandır. ${K8('1118–1119')}`)}
  ${tablo(['', 'SjvO₂', 'PbtO₂', 'NIRS'], [
    ['Yer', 'İnternal juguler ven yoluyla juguler bulbus', 'Risk altındaki, canlı subkortikal beyaz cevher', `Alın derisi üzerinde, noninvazif ${K8('1116, 1118–1119')}`],
    ['Normal', '%55–75', '20–45 mmHg', '%60–75; alt eşik hastaya göre çok değişir'],
    ['Düşük', '&lt;%50: yetersiz sunum ya da aşırı tüketim', '&lt;15–20 mmHg iskemi, &lt;10 mmHg ağır iskemi', 'Kalp cerrahisinde uyanık başlangıç değerine göre düşüş kötü sonuçla ilişkili'],
    ['Yüksek', '&gt;%75: hiperemi ya da inme', '–', '–'],
    ['Sınır', 'Global ortalama: fokal değişikliği kaçırabilir, kateter yer değiştirebilir', 'Lokal: yalnız prob çevresi', `İzole serebral hipoperfüzyona duyarlılığı düşük ${K8('1118–1119')}`]
  ])}
  <h3>Juguler venöz oksijen satürasyonu</h3>
  <p>Fick ilkesi akımı değerlendirmek için tersinden uygulanır. Hematokrit ve metabolizma sabitse, akım azaldıkça arteriyovenöz fark açılır: <strong>(SaO₂ − SjvO₂) × Hb × 1,34 = CMRO₂ / SKA</strong>. Satürasyonlar kesir olarak girilir. Çözünmüş oksijen ihmal edildiğinde sol taraf arteriyovenöz oksijen içeriği farkıdır. CMRO₂ beynin oksijen tüketim hızıdır. ${K8(1118)}</p>
  <p>Kateter ucu foramen düzeyindeki juguler bulbusta ya da büyük sinüslerin daha ilerisindedir; lateral grafide C1’in alt sınırının üzerinde görülür. Ölçüm aralıklı kan örneğiyle ya da fiberoptikle sürekli yapılır. Hem düşük hem yüksek değer kötü sonuçla ilişkilidir. ${K8(1118)}</p>
  <p>Arteriyovenöz oksijen içeriği farkı akım yeterliliğini ve sonucu daha iyi yansıtır. Bazı yazarlar buna serebral laktat gradiyentini de ekler; amaç tedaviyi basınçlara değil metabolik göstergelere dayandırmaktır. Teknik sorunlar ve düşük duyarlılık yöntemin kullanımını azaltmıştır. ${K8(1118)}</p>
  <h3>Beyin doku oksijen basıncı</h3>
  <p>Minyatür Clark elektrodu İKB kateteriyle birleştirilebilir. İKB &lt;20, SPB 60–70 ve PbtO₂ &gt;20 mmHg hedeflerini birlikte kullanan çalışmaların bazılarında yalnız İKB ve SPB izlemine göre yarar bildirilmiştir. Düşük PbtO₂, bazı çalışmalarda TBH sonrası kötü sonuçla ilişkilidir. ${K8(1118)} PbtO₂ 20 mmHg’nin altına inerse:</p>
  <ol>
    <li>Ventilatör ayarlarını optimize edin. ${K8(1118)}</li>
    <li>Gerekirse 2 dakika %100 oksijen verin; bu geçici adım hem değeri yükseltir hem probun çalıştığını doğrular. ${K8(1118)}</li>
    <li>SPB, İKB, hemoglobin ve sedasyon düzeyini optimize edin. ${K8(1118)}</li>
  </ol>
  <h3>Yakın kızılötesi spektroskopi</h3>
  <p>Işık kemikten geçer, dokuda saçılır ve hemoglobin gibi soğurucuların derişimiyle ters orantılı geri yansır. Bir dedektör kortekse inip dönen ışığı, hemen yanındaki dedektör yüzeysel dokunun sinyalini alır; algoritma ikisinden doku satürasyonunu kestirir. ${K8(1118)} Fizik ilkesi: <a href="#/dersler/fizik/15b">NIRS</a>.</p>
  <p>TBH, SAK ve inmede kullanımını destekleyen kaliteli veri yoktur. Buna karşılık kalp cerrahisinde olduğu gibi <em>sistemik</em> nedenli hipoperfüzyonda çok iyi bir eğilim monitörüdür. ${K8(1119)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-diyaliz">
  <h2>Serebral mikrodiyaliz: dokunun biyokimyası</h2>
  <p class="intro">Mikrodiyaliz, substrat sunumunun azalması ile hücresel enerji kullanımındaki bozukluğu ayırt etmeye yardımcı olur. ${K8(1119)}</p>
  ${sekil('diyaliz', 'Laktat/piruvat oranı neden yükseldi?', `Parçacık sayıları temsilîdir; kitap bu oran için sayısal eşik vermez. ${K8(1119)}`)}
  <p>Prob, kafatasında açılan delikten risk altındaki dokuya yerleştirilir. Ucundaki yarı geçirgen membranın sınırı <strong>20 kDa</strong>’dır. Laktat, piruvat, glukoz, gliserol ve glutamat gradiyentleri boyunca diyalizata geçer ve yatak başında yüksek basınçlı sıvı kromatografisiyle ölçülür. ${K8(1119)}</p>
  ${tablo(['Örüntü', 'Yorum'], [
    ['Laktat/piruvat ↑ + piruvat ↓ + glukoz ↓', 'Enerji substratı sunumunda ciddi azalma olasılığı ve kötü sonuçla ilişki'],
    ['Laktat/piruvat ↑ + piruvat ve glukoz normal', 'İskemi dışı neden, örneğin mitokondri disfonksiyonu'],
    ['Glutamat ↑', 'Eksitotoksik hasar'],
    ['Gliserol ↑', `Nöron membranında hasar ${K8(1119)}`]
  ])}
  <p>Sınırı <strong>100 kDa</strong> olan yeni problar S100B ve sitokin gibi biyobelirteçleri de yakalar. Mikrodiyalizle yönlendirilen tedavinin klinik yararı hâlâ tartışmalıdır. ${K8(1119)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-elektrik">
  <h2>EEG, uyarılmış potansiyeller ve multimodal izlem</h2>
  <p class="intro">Elektroensefalografi (EEG), uyarılmış potansiyeller ve elektronöromiyografi tanı ve izlemde kullanılır. Nörofizyolojik izlem beynin <em>o andaki</em> işlevini gösterir; gelecekteki komplikasyonu öngörmez. ${K8(1119)} Teknik ayrıntı: <a href="#/dersler/klinik/07b">Elektrofizyolojik monitörizasyon</a>.</p>
  ${sekil('eeg', 'İyi ve kötü haber veren izler', `İzler şematiktir. ${K8(1119)}`)}
  <h3>EEG</h3>
  <ul>
    <li>10/20 sistemindeki elektrotlar kortikal nöronların spontan etkinliğini kaydeder; frekans, genlik ve güç çözümlenir. İşlenmiş EEG bu verilerle anestezi derinliğini değerlendirir. ${K8(1119)}</li>
    <li>Bilinci kapalı hastada <strong>konvülsif olmayan nöbet</strong> sıktır; intrakraniyal hipertansiyon ve metabolik bozuklukla ilişkilidir. Saptamak için sürekli EEG gerekir. ${K8(1119)}</li>
    <li>Otomatik nöbet saptama yalancı pozitif ve negatiflerle doludur, EEG eğitimli nöroloğun yerini tutmaz. ${K8(1119)}</li>
    <li>Anoksik hasardan sonra <strong>burst-supresyon, alfa koma ve düşük voltajlı delta</strong> kötü, kalıcı EEG reaktivitesi iyi sonuç göstergesidir. ${K8(1119)}</li>
    <li>İnvazif elektrokortikografi, kafa travmalıların yaklaşık yarısında oluşan ve sekonder hasara yol açabilen yayılan depolarizasyonları sürekli saptayabilir. ${K8(1119)}</li>
  </ul>
  <h3>Uyarılmış potansiyeller</h3>
  <p>Akustik, somatosensoriyel, görsel ya da transkraniyal manyetik uyarıya yanıtın latansı ve genliği ölçülür; santral ve periferik yolların bütünlüğü izlenir. ${K8(1119)}</p>
  <ul>
    <li>Periferik veya servikal bozukluk yoksa, median sinir uyarısına <strong>iki taraflı N20 yokluğu</strong> anoksik komada uyanmamanın Miller’a göre en güvenilir belirtecidir. ${K8(1119)}</li>
    <li>Kognitif uyarılmış potansiyellerin korunması, koma nedeni ne olursa olsun uyanmayı yüksek olasılıkla öngörür. ${K8(1119)}</li>
    <li>TBH’den sonra kötü sonucun en iyi göstergesi beyin sapı etkinliğindeki bozulmadır. ${K8(1119)}</li>
  </ul>
  <h3>Multimodal izlem</h3>
  <p>İKB, otoregülasyon, PbtO₂, sürekli EEG ve mikrodiyaliz birlikte yorumlanarak sekonder hasarın mekanizması aranır ve tedavi bireyselleştirilir. Gelecekte hesaplamalı modellerin bu verileri hastaya özel özetlemesi beklenir. ${K8(1119)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-goruntu">
  <h2>Görüntüleme ve BT skorları</h2>
  <p class="intro">Bilinci kapalı, beyin hasarlı hastada temel tanı araçları BT (BT anjiyografiyle) ve MRG’dir. MRG daha uzun sürer ama beyin sapı lezyonlarına ve aksonal hasara daha duyarlıdır. ${K8('1119–1120')}</p>
  ${sekil('marshall', 'Marshall: sisterna, şift ve lezyon hacmi', `Kesitler şematiktir. ${K8(1120)}`)}
  <p>Aranan lezyonlar: intrakraniyal kitle, kontüzyon, nöronal/aksonal hasar, epidural ve subdural hematom, SAK, iskemik ya da hemorajik inme, ven/sinüs trombozu ve postoperatif ödem ya da yeniden kanama. ${K8(1120)}</p>
  ${tablo(['Marshall kategorisi', 'Sisternalar', 'Orta hat şifti', '25 mL’den büyük yüksek/miks dansiteli lezyon'], [
    ['Diffüz hasar I', 'Görünür patoloji yok', '–', 'Yok'],
    ['Diffüz hasar II', 'Açık; küçük lezyon dansitesi olabilir', '0–5 mm', 'Yok'],
    ['Diffüz hasar III', 'Basılı ya da kaybolmuş', '0–5 mm', 'Yok'],
    ['Diffüz hasar IV', '–', '&gt;5 mm', 'Yok'],
    ['V: boşaltılmış kitle', '–', '–', 'Cerrahiyle boşaltılmış herhangi bir lezyon'],
    ['VI: boşaltılmamış kitle', '–', '–', `Var, boşaltılmamış ${K8(1120)}`]
  ])}
  <p>TBH’de Stockholm ve Helsinki BT skorları, Marshall ve Rotterdam’dan daha doğru sonuç tahmini veriyor gibi görünmektedir. İnmede ASPECTS, M1–M6 bölgeleri ve bazal ganglionlardaki erken iskemik belirtileri puanlar. ${K8(1120)}</p>
  <h3>SAK’ta kan miktarı</h3>
  ${tablo(['Evre', 'Fisher', 'Modifiye Fisher*'], [
    ['0', '–', 'Kan yok'],
    ['1', 'Kan yok', 'İnce SAK, intraventriküler kanama yok'],
    ['2', 'Diffüz ince kan, pıhtı yok', 'İnce SAK, intraventriküler kanama var'],
    ['3', 'Lokalize pıhtı ve/veya ≥1 mm vertikal kan tabakası', 'Kalın SAK, intraventriküler kanama yok'],
    ['4', 'Diffüz SAK var ya da yok; intraserebral veya intraventriküler pıhtı', `Kalın SAK, intraventriküler kanama var ${K8(1120)}`]
  ])}
  <p>*İnce ve kalın kanı 1 mm’lik vertikal kalınlık ayırır. Hijdra toplam skoru, kan miktarını değerlendirmede ve vazospazmı öngörmede modifiye Fisher’dan üstün görünmektedir. ${K8(1120)}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitabın çevirisi Fisher evre 2 için “1 mm’den küçük kan tabakası yok” der; doğrusu, 1 mm veya daha kalın tabakanın bulunmamasıdır. En az 1 mm kalınlık evre 3 ölçütüdür. ${K8(1120)}</div>
</section>

<section class="wrap blk ders-sec" id="yb07a-tbh">
  <h2>Ağır travmatik beyin hasarı: hedefler ve tedavi</h2>
  <p class="intro">Sekonder hasarı azaltan kanıtlanmış bir ilaç yoktur. Tedavi, beyin hücresine oksijen ve glukoz ulaştırmaktır: SPB’yi koru, İKB’yi düşür, oksijenlenmeyi sağla. ${K8('1111, 1121')} Cerrahi ve intraoperatif yönetim için bkz. <a href="#/dersler/klinik/08a">İntrakraniyal hipertansiyon</a> ve <a href="#/dersler/klinik/08b">Kafa travması</a>.</p>
  <p>Ağır TBH’nin başlıca nedenleri trafik kazası, saldırı, düşme ve ev içi istismardır; genç erkeklerde ölüm ve sakatlığın önde gelen nedenidir. İleri yaşta ve düşmeden sonra sonuç daha kötüdür. Primer hasar künt ya da penetrandır; lokal kontüzyondan yaygın odaklara, laserasyona ve hematoma uzanır. Penetran yaralanma orta beyni iki taraflı geçerse genellikle ölümcüldür. ${K8(1120)}</p>
  ${tablo(['Ölçüt', 'Hafif', 'Orta', 'Ağır'], [
    ['Yapısal görüntüleme', 'Normal', 'Normal veya anormal', 'Normal veya anormal'],
    ['Bilinç kaybı', '&lt;30 dk', '30 dk–24 saat', '&gt;24 saat'],
    ['Travma sonrası amnezi', '0–1 gün', '&gt;1 ve &lt;7 gün', '&gt;7 gün'],
    ['GKS (24 saatteki en iyi)', '13–15', '9–12', '3–8'],
    ['Kısaltılmış Hasarlanma Ölçeği (KHÖ): kafa', '1–2', '3', `4–6 ${K8(1120)}`]
  ])}
  <p>KHÖ mortalite riskini 1 (hafif) ile 6 (kurtarılamaz) arasında puanlar. Ağır TBH’de kısa dönem mortaliteyi GKS kadar iyi öngörür. Gizli yaralanma ilk taramadan kaçabileceğinden muayene ileri travma yaşam desteği ilkeleriyle yinelenir. ${K8(1120)}</p>
  <h3>Sekonder hasar basamakları</h3>
  <p>Primer hasarın boyutu tedaviyle değişmez; tek çare kask ve hava yastığı gibi önlemlerdir. ${K8(1121)}</p>
  <p>Ödem, kanama ve BOS akımının tıkanması İKB’yi yükseltir. SPB ve arteriyel akım azalabilir. Doku hipoksisi ve otoregülasyon kaybı hasarı ağırlaştırır. Eksitatör nörotransmitter salınımı, anaerobik glikoliz ve laktik asit, ATP tükenmesi, hücre içi Ca²⁺ artışı, serbest radikal, proteoliz, inflamasyon ve apoptoz hasarı büyütür. ${K8(1121)}</p>
  <p>Sempatik deşarj, inflamasyon, endokrin, elektrolit, pıhtılaşma, kalp ve solunum bozuklukları da sekonder hasara katılır; hemen tedavi edilir. Travmatik SAK, TBH yatışlarının %60’ında bulunur ve bunların yaklaşık %20’sinde iskemik hasar yapan vazospazm gelişebilir. ${K8(1121)}</p>
  <h3>İKB kontrol listesi</h3>
  ${sekil('basamak', 'Girişimler İKB’yi nasıl düşürür?', `Hacim ve basınç değişimleri temsilîdir. Girişimlerin etkinliğini karşılaştırmaz. ${K8('1112, 1121')}`)}
  <p>İKB’nin 22 mmHg’yi aşması mortalite artışıyla ilişkilidir ve tedavi gerektirir. Derin sedasyon barbitürat ya da propofolle sağlanabilir. ${K8(1121)} Kitabın dokuz maddelik listesi:</p>
  <ol>
    <li>Normotansiyon, normokapni, normoksi, normotermi, normoglisemi ve normovolemi. ${K8(1121)}</li>
    <li>Baş 30° yukarıda; rotasyondan kaçının. ${K8(1121)}</li>
    <li>SPB 60–70 mmHg; masif sıvı ve yüksek doz vazokonstriktör vermeyin. ${K8(1121)}</li>
    <li>PaCO₂ 35–40 mmHg. İKB &gt;20–25 mmHg ise <em>kısa süreli</em> hiperventilasyon: PaCO₂ 30–35 mmHg. ${K8(1121)}</li>
    <li>Yeterli sedasyon. ${K8(1121)}</li>
    <li>Ventriküller hâlâ seçilebiliyorsa BOS drenajı. ${K8(1121)}</li>
    <li>Mannitol ya da hipertonik salin düşünün. ${K8(1121)}</li>
    <li>EEG izlemi altında barbitürat düşünün. ${K8(1121)}</li>
    <li>Ateşi kontrol edin. ${K8(1121)}</li>
  </ol>
  <ul>
    <li><strong>Hiperventilasyon</strong> vazokonstriksiyonla SKH’yi ve İKB’yi azaltır, ama oksijen sunumunu tüketimin gerisine düşürebilir. Diğer önlemler etki edene kadar köprüdür. ${K8(1121)}</li>
    <li><strong>Dekompresif kraniyektomi</strong> Miller’ın aktardığı çalışmalarda İKB’yi düşürür, ancak vejetatif durumda ya da ağır hasarla yaşayan hasta sayısını artırır. ${K8(1121)}</li>
    <li><strong>Profilaktik hafif hipotermi</strong> normotermiden üstün değildir. ${K8(1121)}</li>
    <li><strong>Yüksek doz steroid</strong> 10.000’den fazla hastalı çalışmada mortalite ve morbiditeyi olumsuz etkiledi: İKB için verilmez. ${K8(1121)}</li>
  </ul>
  <h3>Kan basıncı, oksijen ve ventilasyon</h3>
  ${sekil('sistolik', 'Miller’a göre yaşa bağlı sistolik basınç alt sınırı', `${K8(1121)}`)}
  <p>SPB’yi sıvı ve vazopresörle 70 mmHg üzerine zorlamak solunum yetmezliği riskini artırır. Sistolik basıncın 90 mmHg altına inmesi kötü sonucun güçlü göstergesidir. Sistolik basınç veya OAB ile sonuç arasındaki ilişki yayvan bir U biçimindedir. 135 mmHg, kitapta olası bir sistolik hedef olarak tartışılır. ${K8(1121)}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitabın çevirisi bu paragrafta “SPB 90 mmHg’nin altı” der; doğrusu sistolik arter basıncıdır (İngilizce SBP). ${K8(1121)} 50–69 yaşta çeviri &gt;100 mmHg derken Beyin Travma Vakfının 4. baskısı ≥100 mmHg der.</div>
  <p>GKS ≤8 ise hastayı entübe edin ve PaO₂’yi 80 mmHg üzerinde tutun. Gerekirse PEEP 15 cmH₂O’ya kadar kullanılabilir. Arter basıncı, kalp hızı ve SpO₂ sürekli; hacim durumu, idrar çıkışı ve GKS düzenli izlenir. ${K8(1121)}</p>
  <h3>Sedasyon ve ilaç seçimi</h3>
  ${tablo(['İlaç', 'TBH’de yeri'], [
    ['Propofol', `Bağlama duyarlı yarı ömrünün kısa olması, günlük muayeneyi kolaylaştırır. Günlerce yüksek dozda propofol infüzyon sendromunu tarayın. ${K8(1121)}`],
    ['Barbitürat, benzodiazepin', `Çoğunun yarı ömrü uzun; infüzyona pek uygun değil. ${K8(1122)}`],
    ['Volatil anestezik', `Düşük dozda kullanılabilir. Yüksek derişimde doğrudan vazodilatasyon SKH ve İKB’yi artırır. ${K8(1122)}`],
    ['Ketamin', `Miller, İKB artışı kaygısını aktarır. Ancak <strong>entübe ve ventile hastada</strong> İKB’ye olumsuz etkisi yoktur. Vazopresör ve opioid gereksinimini azaltır, bağırsak hareketini artırır, bronkodilatördür. ${K8(1122)}`],
    ['Sufentanil, fentanil, remifentanil', `OAB korunuyorsa İKB’yi olumsuz etkilemez. ${K8(1122)}`],
    ['Kas gevşeticiler', `Miller, İKB artışı kaygısıyla süksinilkolini dışarıda tutar. ${K8(1122)}`],
    ['Nitröz oksit, etomidat', `Miller ağır TBH sonrasında bu ajanları önermez. ${K8(1122)}`]
  ])}
  <h3>Destek tedavileri</h3>
  <ul>
    <li><strong>Beslenme:</strong> olabildiğince erken, transgastrik jejunal tüple; bazal kalori gereksinimi 5.–7. günler arasında karşılanır. ${K8(1122)}</li>
    <li><strong>Erken trakeostomi:</strong> ventilatör gününü azaltabilir; mortaliteyi ya da nozokomiyal pnömoniyi azalttığına kanıt yoktur. ${K8(1122)}</li>
    <li><strong>Tromboprofilaksi:</strong> izole TBH’de derin ven trombozu %25’tir. Mekanik profilaksiye düşük molekül ağırlıklı veya düşük doz fraksiyone olmayan heparin eklenirken kanamanın büyüme riski değerlendirilir. Parkland protokolü bu riske göre zamanlamaya yardımcı olur. ${K8(1122)}</li>
    <li><strong>Nöbet:</strong> fenitoin ilk haftadaki erken nöbetleri azaltır; bu nöbetlerin sonucu etkilemediği bildirildiğinden profilaksi zorunlu değildir. Geç nöbetler profilaksiye yanıt vermez. ${K8(1122)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07a-spinal">
  <h2>Spinal kord hasarının yoğun bakımı</h2>
  <p class="intro">Majör travmaların %5 kadarında kord hasarlanır, bu hastaların yaklaşık %14’ünde omurga stabil değildir. Dolaşım ve solunum desteği gereksinimi lezyonun düzeyine bağlıdır. ${K8(1122)}</p>
  ${sekil('spinal', 'Lezyon düzeyi: hangi solunum kası kaldı?', `Vücut ve omurga şematiktir. ${K8(1122)}`)}
  ${tablo(['ASIA', 'Lezyonun altında ne korunur?'], [
    ['A · komplet', 'S4–S5 segmentlerinde duyu ve motor işlev yok'],
    ['B · inkomplet', 'S4–S5’i de içeren duyu var, motor işlev yok'],
    ['C · inkomplet', 'Motor işlev var; anahtar kasların yarısından fazlası 3’ten zayıf (0–2)'],
    ['D · inkomplet', 'Motor işlev var; anahtar kasların en az yarısı 3 veya daha güçlü'],
    ['E · normal', `Duyu ve motor normal ${K8(1122)}`]
  ])}
  <p>Cerrahi dekompresyon <strong>ilk 24 saatte</strong> yapılır ve daha iyi nörolojik sonuçla ilişkilidir. ${K8(1122)} Spinal şok ve otonom hiperrefleksi: <a href="#/dersler/klinik/09b">Omurilik yaralanması</a>.</p>
  <h3>Dolaşım</h3>
  <ul>
    <li><strong>Nörojenik şok:</strong> sempatik çıkış kesilir, karşılanmamış vagal tonus hipotansiyon ve bradikardi yapar. Miller, T7 üzerindeki lezyonlarda ciddi kardiyovasküler instabilite riskini %85 olarak verir. ${K8(1122)}</li>
    <li><strong>Miller’daki hedef</strong> ilk 7 gün OAB’yi 85–90 mmHg’nin üzerinde tutmaktır. Sıvı tedavisine kalp debisi izlemi yön verir. ${K8(1122)}</li>
    <li><strong>Vermeyin:</strong> %5 dekstroz, Ringer laktat ve %0,45 salin gibi hipotonik sıvılar kord ödemini artırabilir. ${K8(1122)}</li>
    <li><strong>Vazopresör:</strong> α₁ ve β₁ etkili dopamin ya da norepinefrin. Dobutamin, β₂ ve vazodilatör etkisi nedeniyle genellikle uygun değildir. ${K8(1122)}</li>
    <li><strong>Yaşamı tehdit eden bradikardi:</strong> kalp pili düşünülür. ${K8(1122)}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> Kitaptaki 7 günlük hedef eski yaklaşımı yansıtır. ${K8(1122)} 2024 akut travmatik omurilik hasarı kılavuzu, OAB’yi 3–7 gün boyunca en az 75–80 mmHg’ye yükseltmeyi ve aktif tedaviyle 90–95 mmHg’nin üzerine çıkarmamayı zayıf öneri olarak sunar.</div>
  <h3>Solunum</h3>
  <p>Diyafragmayı frenik sinir (C3–C5), interkostalleri torasik sinirler, sternokleidomastoidi 11. kafa çifti ve skalenleri servikal pleksus uyarır. C5 altındaki lezyonda bile interkostal ve abdominal kas kaybı yetmezlik yapabilir. Sempatektomiye bağlı bağırsak atonisi ve distansiyon diyafragmayı daha da zorlar. ${K8(1122)}</p>
  <p>Komplet servikal lezyonda fonksiyonel rezidüel kapasite aniden düşer ve göğüs duvarı stabilize edilemez; akut yetmezlik sıktır. Hipoksi sonucu kötüleştirdiğinden entübasyonu geciktirmeyin. Ventilatörden ayırmaya erken başlayın; zor giderse trakeostomi ventilatör gününü ve sedasyonu azaltır, akciğer temizliğini kolaylaştırır. ${K8(1122)}</p>
  <h3>Tromboz ve nöroproteksiyon</h3>
  <p>Göllenme bacak kan akımını azaltır, tromboemboli riski artar. Profilaksi ilk <strong>72 saatte</strong> başlar; inferior vena kava filtresi profilaksi için uygun değildir. ${K8(1122)}</p>
  <p>Yüksek doz metilprednizolon, GM-1 gangliozidi, riluzol, fibroblast büyüme faktörü, minosiklin ve magnezyum büyük çalışmalarda sonucu iyileştirmemiştir. Erken hafif hipotermi umut vericidir ama doğrulanmamıştır. ${K8(1122)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Her önermeyi ayrı ayrı doğru ya da yanlış olarak işaretleyin.</p>
  <div data-viz="mtf" data-q="yb07a-1"></div>
  <div data-viz="mtf" data-q="yb07a-2"></div>
  <div data-viz="mtf" data-q="yb07a-3"></div>
</section>

<section class="wrap blk ders-sec" id="yb07a-p2">
  <h2>Part II · SOE · Yoğun bakım</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Ağır TBH’de entübasyon öncesi GKS 3–8, BT’de sisternalar basılı, orta hat kayması 0–5 mm ve 25 mL’den büyük yüksek ya da miks dansiteli lezyon yok. İKB &gt;22 mmHg, SPB &lt;60 mmHg ve PbtO₂ &lt;15 mmHg ise nasıl ilerlersiniz? ${K8('1116, 1118, 1120–1121')}</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Sınıflayın:</strong> GKS 3–8 ağır TBH aralığıdır. Basılı sisterna, 0–5 mm şift ve 25 mL’den büyük lezyon olmaması Marshall diffüz hasar III demektir. ${K8(1120)}</li>
    <li><strong>Hesaplayın:</strong> SPB = OAB − İKB. Değer 60–70 mmHg hedefinin altında. Transduserin tragus düzeyinde sıfırlandığını doğrulayın. ${K8(1116)}</li>
    <li><strong>Hemen kontrol edin:</strong> pupillalar, baş 30° ve nötral, yeterli sedasyon, ateş, sıvı durumu, yaşa göre sistolik basınç, entübasyon ve PaO₂ &gt;80 mmHg. ${K8('1115, 1121')}</li>
    <li><strong>İKB’yi düşürün:</strong> ventrikül seçiliyorsa BOS drenajı uygulayın. Mannitol ya da hipertonik salin düşünün. Hiperventilasyon (PaCO₂ 30–35 mmHg) yalnız kısa köprüdür ve oksijen sunumunu azaltabilir. ${K8(1121)}</li>
    <li><strong>PbtO₂’yi yorumlayın:</strong> 15 mmHg’nin altı lokal iskemi düşündürür. 10 mmHg’nin altı ağır iskemi aralığıdır. Ventilasyonu, İKB’yi, SPB’yi, hemoglobini ve sedasyonu değerlendirin. Gerekirse probu 2 dakika %100 oksijenle sınayın. ${K8(1118)}</li>
    <li><strong>Dirençli İKB:</strong> EEG altında barbitürat; dekompresif kraniyektomiyi yararı ve ağır sakatlıkla sağkalım riskiyle tartışın. Steroid ve profilaktik hipotermi önermeyin. ${K8(1121)}</li>
    <li><strong>Destek:</strong> glukoz 110–150 mg/dL, erken enteral beslenme, mekanik profilaksi ve kanama riskine göre heparin zamanlaması, sürekli EEG. ${K8('1115, 1119, 1122')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> İntrakraniyal elastans eğrisini çizin: yatayda hacim, düşeyde basınç. Eşit iki ΔV için ΔP₁ ile ΔP₂’yi gösterin, sonra hipotansiyon → vazodilatasyon → SKH ↑ → İKB ↑ → SPB ↓ döngüsünü ekleyin. ${K8('1112, 1114')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> SjvO₂ &gt;%75 ne düşündürür ve neden fokal iskemiyi kaçırır? ${K8(1118)} Laktat/piruvat yüksek, piruvat ve glukoz normalse ne düşünürsünüz? ${K8(1119)} Entübe hastada ketamin kullanır mısınız? ${K8(1122)} Eşlik eden komplet servikal lezyonda OAB hedefiniz ve sıvı seçiminiz nasıl değişir? ${K8(1122)}</div>
</section>

<section class="wrap blk ders-sec" id="yb07a-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>İKB &gt;22 mmHg’de tedavi, SPB 60–70 mmHg hedef; OAB tragus düzeyinde sıfırlanır. ${K8('1116, 1121')}</li>
    <li>Ventriküler kateter altın standarttır ve BOS boşaltır; mikrotransduser yalnız kendi bölmesini ölçer. ${K8(1116)}</li>
    <li>SjvO₂ normali %55–75 ve globaldir; PbtO₂ normali 20–45 mmHg ve lokaldir; NIRS sistemik hipoperfüzyonda iyi bir eğilim monitörüdür. ${K8('1118–1119')}</li>
    <li>Yüksek laktat/piruvat, düşük glukoz ve piruvatla substrat yetersizliğini; normal glukoz ve piruvatla iskemi dışı nedeni gösterir. ${K8(1119)}</li>
    <li>Beyinde su ozmolar gradiyenti izler: 4–5 mOsm/kg’lık düşüş ödemi artırır. ${K8(1114)}</li>
    <li>TBH’de steroid ve profilaktik hipotermi yok; hiperventilasyon yalnız köprü; Miller süksinilkolin, nitröz oksit ve etomidatı önermez. ${K8('1121–1122')}</li>
    <li>Spinal kord hasarında dekompresyon ilk 24, tromboprofilaksi ilk 72 saat içinde yapılır. OAB hedefi için spinal kord bölümündeki Atlas notuna bakın. ${K8(1122)}</li>
  </ul>
  <div data-viz="tamam" data-modul="yogun" data-bolum="07a"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/yogun/06b">← ECMO mekaniği, gaz değişim fizyolojisi, kanülasyon, antikoagülasyon ve weaning</a>
    <a href="#/dersler/yogun/07b">Sonraki: SAK/vazospazm, İSH, status epileptikus, GBS/MG krizi, SSS enfeksiyonları ve beyin ölümü →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Yoğun bakım', onermeler });

  VERI.sorular['yb07a-1'] = soru(1, 'İntrakraniyal basınç, sıvı dengesi ve genel bakım hakkında:', 'K8 C2 B84 · Fizyoloji ve bakım', [
    { t: 'Sağlam kan–beyin bariyerinde serebral kapillerden su geçişini başlıca plazma onkotik basıncı belirler.', d: false, n: 'Yanlış. Belirleyici toplam ozmolar gradiyenttir; onkotik basıncın payı yalnız 1 mOsm/kg kadardır [[K8 C2 s. 1114]].' },
    { t: 'Serebral perfüzyon basıncı hesaplanırken ortalama arter basıncının sıfır noktası kulak tragusu düzeyidir.', d: true, n: 'Doğru. SPB, tragus düzeyinde sıfırlanan OAB ile İKB’nin farkıdır [[K8 C2 s. 1116]].' },
    { t: 'Ringer laktatın ölçülen ozmolalitesi plazmanınkinden düşüktür.', d: true, n: 'Doğru. Ortalama ölçülen değer Ringer laktatta 257, plazmada 288 mOsm/kg’dır [[K8 C2 s. 1115]].' },
    { t: 'Miller’a göre beyin hasarlı yoğun bakım hastasında önerilen kan glukozu hedefi 80–120 mg/dL’dir.', d: false, n: 'Yanlış. Bu sıkı hedef hipoglisemiyi artırmış, sonucu iyileştirmemiştir; önerilen aralık 110–150 mg/dL’dir [[K8 C2 s. 1115]].' },
    { t: 'Foramen magnumdan beyin sapı kompresyonunda iki taraflı fikse pupilla ve sistemik hipertansiyon görülür.', d: true, n: 'Doğru. Serebellar inişe taşikardi ya da bradikardi de eşlik eder [[K8 C2 s. 1112]].' }
  ]);

  VERI.sorular['yb07a-2'] = soru(2, 'İleri nöromonitörizasyon hakkında:', 'K8 C2 B84 · Monitörizasyon', [
    { t: 'Juguler venöz oksijen satürasyonunun %75’in üzerinde olması hiperemi veya inme düşündürür ve kötü sonuçla ilişkilidir.', d: true, n: 'Doğru. Normal aralık %55–75’tir; hem yüksek hem düşük değerler kötü sonuçla ilişkilidir [[K8 C2 s. 1118]].' },
    { t: 'Juguler venöz oksimetri fokal iskemiyi beyin doku oksijen probundan daha güvenilir gösterir.', d: false, n: 'Yanlış. SjvO₂ global venöz ortalamayı yansıtır ve fokal değişikliklere zaman zaman duyarsızdır; PbtO₂ risk altındaki dokuda ölçülür [[K8 C2 s. 1118]].' },
    { t: 'Mikrodiyalizde laktat/piruvat oranının yüksek, piruvat ve glukozun normal olması substrat sunumunda ağır azalmaya özgüdür.', d: false, n: 'Yanlış. Bu örüntü mitokondri disfonksiyonu gibi iskemi dışı bir nedeni gösterir; sunum azalmasında piruvat ve glukoz düşüktür [[K8 C2 s. 1119]].' },
    { t: 'Lindegaard oranı, orta serebral arterdeki yüksek akım hızının vazospazm mı hiperemi mi olduğunu ayırmaya yarar.', d: true, n: 'Doğru. Orta serebral arter hızı ekstrakraniyal karotis hızıyla karşılaştırılır [[K8 C2 s. 1117]].' },
    { t: 'Parankimal mikrotransduser global İKB’yi ölçtüğü için İKB izleminin altın standardıdır.', d: false, n: 'Yanlış. Mikrotransduser yalnız bulunduğu kompartmanın basıncını gösterir; altın standart ventriküler kateterdir [[K8 C2 s. 1116]].' }
  ]);

  VERI.sorular['yb07a-3'] = soru(3, 'Ağır travmatik beyin hasarı ve spinal kord hasarının tedavisi hakkında:', 'K8 C2 B84 · TBH ve spinal kord', [
    { t: 'Travmatik beyin hasarında yüksek doz steroid İKB’yi düşürdüğü için sağkalımı iyileştirir.', d: false, n: 'Yanlış. 10.000’den fazla hastayı içeren çalışmada mortalite ve morbidite olumsuz etkilendi; steroid önerilmez [[K8 C2 s. 1121]].' },
    { t: 'Entübe ve ventile edilen travmatik beyin hasarlı hastada ketaminin İKB üzerine olumsuz etkisi yoktur.', d: true, n: 'Doğru. Kontrendikasyon kaygısı İKB artışı riskidir; entübe, ventile hastada bu etki görülmez [[K8 C2 s. 1122]].' },
    { t: 'Fenitoin travmadan sonraki ilk haftada görülen nöbetleri azaltır, geç posttravmatik nöbetleri önlemez.', d: true, n: 'Doğru. Geç nöbetler profilaktik girişimlere duyarlı değildir [[K8 C2 s. 1122]].' },
    { t: 'Miller’ın 9. baskısına göre akut spinal kord hasarında yaralanmadan sonraki ilk 7 gün OAB’nin 85–90 mmHg’nin üzerinde tutulması önerilir.', d: true, n: 'Doğru. Bu, kitabın aktardığı eski hedeftir. Güncel yaklaşım için spinal kord bölümündeki Atlas notuna bakın [[K8 C2 s. 1122]].' },
    { t: 'C5 düzeyinin altındaki spinal kord hasarında da solunum yetmezliği gelişebilir.', d: true, n: 'Doğru. İnterkostal ve abdominal kas paralizisi diyafragmanın etkinliğini düşürür [[K8 C2 s. 1122]].' }
  ]);
})();
