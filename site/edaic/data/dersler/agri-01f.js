VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01f-1'] = {
  no: 1, kok: 'Tanısal blok ve görüntüleme için önermeleri değerlendirin.', kagit: 'Paper B · Ağrı', kaynak: '[[K7 s. 2042–2043]]',
  onermeler: [
    {t:'Analjezinin süresi lokal anesteziğin farmakolojik etki süresiyle sınırlıdır.',d:false,n:'Ağrının azalması ilaç etkisini saatler, bazen haftalar aşabilir. [[K7 s. 2042]]'},
    {t:'Tanısal blokla ağrının geçmesi, tedavi amaçlı blok serisine yanıt açısından olumludur.',d:true,n:'İlk yanıt sonraki blokların yarar sağlayabileceğini düşündürür. [[K7 s. 2042]]'},
    {t:'Floroskopide radyoopak kontrastın dağılımı izlenebilir.',d:true,n:'Kontrastın yayılımını görmek damar içine ilaç verme riskini azaltabilir. [[K7 s. 2043]]'},
    {t:'Ultrason rehberliği yalnız sinir enjeksiyonlarında kullanılabilir.',d:false,n:'Tetik nokta ve eklem enjeksiyonları da ultrason rehberliğinden yarar görebilir. [[K7 s. 2043]]'},
    {t:'Blok seçiminde ağrının dağılımı kadar olası mekanizması da önemlidir.',d:true,n:'Yer ve mekanizmaya ek olarak uygulayıcının deneyimi ve becerisi seçimi etkiler. [[K7 s. 2042]]'}
  ]
};
VERI.sorular['ag01f-2'] = {
  no: 2, kok: 'Baş ve boyun blokları için önermeleri değerlendirin.', kagit: 'Paper B · Ağrı', kaynak: '[[K7 s. 2046–2050]]',
  onermeler: [
    {t:'Oftalmik dalın tamamını bloke etmek denervasyon keratiti riski taşır.',d:true,n:'Bu nedenle çoğu olguda supraorbital dal seçilir. [[K7 s. 2046]]'},
    {t:'Trigeminal bloklar içinde ciddi kanama olasılığı en yüksek olan mental dal bloğudur.',d:false,n:'Ciddi kanama riski maksiller sinir bloğunda en yüksektir. [[K7 s. 2047]]'},
    {t:'Glossofaringeal bloktan sonra dil felci aksesuar sinir bloğunu düşündürür.',d:false,n:'Aynı taraftaki dil felci hipoglossal, trapez felci aksesuar sinir bloğuna bağlanır. [[K7 s. 2049]]'},
    {t:'Büyük oksipital sinir, üst ense çizgisinde oksipital arterin hemen medialindedir.',d:true,n:'Arter sıklıkla palpe edilebilir ve siniri bulmaya yardım eder. [[K7 s. 2050]]'},
    {t:'Stiloid düzeyini aşan fasiyal blokta vagus siniri korunur.',d:false,n:'Derine ilerlenirse vagus ve glossofaringeal sinir de bloke olabilir. [[K7 s. 2048]]'}
  ]
};
VERI.sorular['ag01f-3'] = {
  no: 3, kok: 'Paravertebral ve supraskapular bloklar için önermeleri değerlendirin.', kagit: 'Paper B · Ağrı', kaynak: '[[K7 s. 2052–2055]]',
  onermeler: [
    {t:'Servikal paravertebral blokta partiküllü steroid kullanılabilir.',d:false,n:'Vertebral arterin değişken seyri ve bildirilen embolik hasar nedeniyle partiküllü steroid kullanılmamalıdır. [[K7 s. 2053]]'},
    {t:'Torakal paravertebral blok spinal sinirin dorsal ve ventral dallarını tutar.',d:true,n:'Her iki dalın tutulması torakal paravertebral bloğu interkostal bloktan ayırır. [[K7 s. 2053]]'},
    {t:'Tanısal lomber blokta bir düzey için lokal anestezik hacmi 2 mL ile sınırlıdır.',d:true,n:'Daha yüksek hacim birden çok düzeyi etkileyebilir. [[K7 s. 2054]]'},
    {t:'Supraskapular blokta iğnenin fazla öne ilerlemesi pnömotoraksa yol açabilir.',d:true,n:'Bu risk iğnenin anterior yönde aşırı ilerlemesiyle ilişkilidir. [[K7 s. 2052]]'},
    {t:'Lomber blokta künt uçlu iğnenin intranöral enjeksiyonu azaltacağı görüşü kuramsaldır.',d:true,n:'Bazı hekimler künt ucu bu kuramsal gerekçeyle savunur. [[K7 s. 2055]]'}
  ]
};

// Her seçimde klinik ipucu, hedef ve beklenen sonuç birlikte değişir.
const AG01F_DALLAR = {
  amac: [
    {ad:'Tanı', yol:['Ağrının dağılımı','Olası mekanizma','Tanısal blok'], soru:'Lokal anestezikle ağrı azaldığında bu yanıt ağrının mekanizmasını aydınlatmak için nasıl kullanılabilir? [[K7 s. 2042]]', metin:'Lokal anestezikle belirli bir iletim yolunu geçici olarak kesmek, akut ya da kronik ağrının hangi mekanizmayla sürdüğünü değerlendirmeye yardım eder. [[K7 s. 2042]]'},
    {ad:'Tedavi', yol:['Tanısal blok','Ağrıda azalma','Tedavi amaçlı seri'], soru:'Tanısal enjeksiyondan yarar gören hastaya bir dizi blok uygulanması düşünülüyor. İlk yanıtın tedavi açısından anlamı nedir? [[K7 s. 2042]]', metin:'Tanısal bloktan yarar gören hastada tedavi amaçlı bir dizi blok için beklenti olumludur. [[K7 s. 2042]]'},
    {ad:'Nöroliz', yol:['Hasta seçimi','Nörolitik blok','Kalıcı etki amacı'], soru:'Daha kalıcı bir etki amaçlandığında seçilmiş hastalarda hangi girişim gündeme gelebilir? [[K7 s. 2042]]', metin:'Seçilmiş hastalarda “kalıcı” etki amaçlanan nörolitik bir blok uygun olabilir. [[K7 s. 2042]]'}
  ],
  dallar: [
    {ad:'Oftalmik', yol:['Oftalmik bölge','Supraorbital dal','Dal düzeyinde blok'],soru:'Ağrı oftalmik dağılımdayken neden çoğu kez daha küçük bir dalı seçersiniz? [[K7 s. 2046]]', metin:'Denervasyona bağlı keratit kaygısıyla çoğu hastada ana oftalmik dal yerine supraorbital dal hedeflenir. [[K7 s. 2046]]'},
    {ad:'Maksiller', yol:['Lateral pterigoid lamina','Yukarı ve öne','Pterigopalatin fossa'],soru:'Lateral pterigoid laminaya dokundunuz. Maksiller sinire ulaşmak için kısmen geri çekildikten sonra hangi yöne dönersiniz? [[K7 s. 2046]]', metin:'Laminaya temastan sonra iğneyi kısmen geri çekip hafifçe öne ve yukarı yöneltmek maksiller sinirin bulunduğu fossaya götürür. [[K7 s. 2046]]'},
    {ad:'Mandibular', yol:['Lateral pterigoid lamina','Yukarı ve arkaya','Kulağa doğru'],soru:'Aynı kemik işaretinden bu kez mandibular sinire ulaşmak istiyorsunuz. İğnenin ucunu nereye çevirirsiniz? [[K7 s. 2046–2047]]', metin:'Mandibular sinir için aynı kemik temasından sonra iğne kısmen geri çekilir ve kulağa doğru hafifçe yukarı ve arkaya yöneltilir. [[K7 s. 2046–2047]]'}
  ],
  komsu: [
    {ad:'Vagus', yol:['Glossofaringeal blok','Komşu vagus','Vokal kord paralizisi'],soru:'Glossofaringeal blok sırasında vagus da tutulursa taşikardiye ek olarak hangi taraftaki vokal kordun hareketi etkilenmiş olabilir? [[K7 s. 2049]]', metin:'Vagal blok aynı tarafta vokal kord paralizisine ve taşikardiye neden olabilir. [[K7 s. 2049]]'},
    {ad:'Aksesuar', yol:['Glossofaringeal blok','Aksesuar sinir','Trapez paralizisi'],soru:'Glossofaringeal sinire komşu aksesuar sinir de bloke olduysa aynı tarafta hangi kasın işlevi kaybolur? [[K7 s. 2049]]', metin:'Aksesuar sinir de bloke olursa aynı taraftaki trapez kası felç olur. [[K7 s. 2049]]'},
    {ad:'Hipoglossal', yol:['Glossofaringeal blok','Hipoglossal sinir','Dil paralizisi'],soru:'İşlemden sonra aynı tarafta dil felci saptanması hangi sinirin istenmeden tutulduğunu düşündürür? [[K7 s. 2049]]', metin:'Hipoglossal sinirin istemsiz bloğu aynı tarafta dil paralizisiyle kendini gösterir. [[K7 s. 2049]]'}
  ],
  ense: [
    {ad:'Büyük oksipital',yol:['C2 ve C3','Dorsal primer dallar','Arterin mediali'],soru:'Üst ense çizgisinde oksipital arterin nabzını aldınız. Hedef siniri damarın hangi tarafında ararsınız? [[K7 s. 2049–2050]]', metin:'Büyük oksipital sinir C2 ve C3 dorsal primer dallarından gelir ve üst ense çizgisinde oksipital arterin hemen medialinden geçer. [[K7 s. 2049–2050]]'},
    {ad:'Küçük oksipital',yol:['C2 ve C3','Ventral dallar','Daha lateral hedef'],soru:'Büyük oksipital siniri bulduktan sonra küçük sinire ulaşmak için ense kabartısında hangi yöne ve ne kadar ilerlersiniz? [[K7 s. 2049–2050]]', metin:'Küçük oksipital sinir aynı köklerin ventral dallarından gelir ve ense kabartısı boyunca büyük oksipital sinirden 2–3 cm daha lateralde bloke edilir. [[K7 s. 2049–2050]]'}
  ],
  yayilim: [
    {ad:'Torakal',yol:['Paravertebral alan','Dorsal ve ventral dallar','Toraks veya karın duvarı'],soru:'Skapulanın interkostal yaklaşımı güçleştirdiği üst torakal düzeyde paravertebral yaklaşımı seçerseniz hangi dallar bloke olur? [[K7 s. 2053]]', metin:'Torakal paravertebral blok, interkostal bloktan farklı olarak spinal sinirin her iki dalında da anestezi sağlar. [[K7 s. 2053]]'},
    {ad:'Lomber tanı',yol:['Şüpheli lomber düzey','Tek düzeye 2 mL','Sınırlı yayılım amacı'],soru:'Amaç ağrının tek bir lomber düzeyden gelip gelmediğini anlamaksa daha fazla lokal anestezik vermek yorumunuzu nasıl etkiler? [[K7 s. 2054]]', metin:'Ağrının hangi lomber düzeyden kaynaklandığı araştırılırken daha büyük hacim komşu düzeyleri de tutarak yorumu güçleştirebilir. [[K7 s. 2054]]'},
    {ad:'Lomber tedavi',yol:['Tedavi amaçlı blok','Daha büyük hacim','Somatik ve sempatik blok'],soru:'Lomber sinirlerde tam somatik ve sempatik blok hedeflendiğinde hacim seçimi tanısal uygulamadan nasıl ayrılır? [[K7 s. 2054]]', metin:'Tedavi amaçlı lomber blokta veya tam somatik ve sempatik blok istendiğinde daha büyük lokal anestezik hacimleri kullanılır. [[K7 s. 2054]]'}
  ]
};
const ag01fSekil = (ad, baslik, metinler = AG01F_DALLAR[ad].map(dal => dal.soru + ' ' + dal.metin)) =>
  `<div class="viz ag01f-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="ag01f_${ad}">${metinler.map(m => '<p>'+m+'</p>').join('')}</div><div class="viz-cap" aria-live="polite"></div></div>`;
const AG01F_GASSER = [
  {ad:'Giriş', etiket:['Üst ikinci molar hizası','Ağız köşesinin laterali'], metin:'Ağız köşesini ve üst ikinci moların düzeyini belirleyin. [[K7 s. 2045]] Giriş noktası bu düzeyde, ağız köşesinin yaklaşık 3 cm lateralindedir; kitap 8–10 cm uzunluğunda 22 G iğne tarif eder. [[K7 s. 2045]]'},
  {ad:'Hizalama', etiket:['Önden: pupilla','Yandan: zigomatik arkın ortası'], metin:'İğne arkaya ve mediale ilerlerken ucu yukarı yönelir. [[K7 s. 2045]] Ön düzlemde pupilla ile, yan düzlemde ise zigomatik arkın orta noktası ile hizalanması beklenir. [[K7 s. 2045]]'},
  {ad:'Kemik geçişi', etiket:['Ramus ile maksilla arası','Foramen ovale'], metin:'İğne ağız boşluğuna girmeden mandibula ramusu ile maksilla arasından geçer. [[K7 s. 2045]] Pterigoid çıkıntının lateralinden ilerleyen bu yol kafatasına foramen ovale üzerinden ulaşır. [[K7 s. 2045–2046]]'},
  {ad:'Aspirasyon', etiket:['Kan ve BOS aspirasyonu','Negatifse lokal anestezik'], metin:'Enjeksiyondan önce hem kan hem de beyin omurilik sıvısı açısından aspirasyon yapılır. [[K7 s. 2046]] Lokal anestezik ancak aspirasyon negatif olduğunda verilir. [[K7 s. 2046]]'}
];
const AG01F_RESIM = {
  yuz: [
    'Pupillanın üstünde, üst orbita kenarındaki supraorbital çentik bu dalın blok yeridir. [[K7 s. 2046]]',
    'İnfraorbital dal, orbitanın yaklaşık 1 cm altındaki infraorbital foramenden geçer ve burada bloke edilebilir. [[K7 s. 2046]]',
    'İnferior alveolar sinirin terminal dalı mandibulanın orta bölümünde, ağız köşesinin hemen altındaki mental foramenden çıkar. [[K7 s. 2047]]'
  ],
  skapula: [
    'Supraskapular çentik, skapulanın üst kenarının lateral ve orta üçte birlerinin birleşimindedir. [[K7 s. 2051]]',
    'Sinir skapulanın üst kenarındaki çentiği aşarak supraskapular fossaya girer. [[K7 s. 2051]]'
  ],
  pozisyon: [
    'Lateral yaklaşım için hastadan başını blok yapılacak tarafın karşısına çevirmesi istenir. [[K7 s. 2052]]',
    'Bu yaklaşımda hasta resimdeki gibi oturabilir veya sırtüstü yatabilir. [[K7 s. 2052]]'
  ]
};
const AG01F_NAV = [
  ['secim','Blok seçimi'],['trigeminal','Trigeminal blok'],['komsu','Fasiyal ve glossofaringeal'],['ense','Oksipital'],['omuz','Supraskapular'],['servikal','Servikal'],['govde','Torakal ve lomber'],['p1','Part I'],['p2','Part II'],['ozet','Özet']
];
SAYFALAR['dersler/agri/01f'] = {
  grup:'dersler', eyebrow:'Ağrı · Bölüm 1 · Ders 01f', baslik:'Girişimsel tedavi: baş-boyun ve paravertebral sinir blokları',
  lede:'Ağrının dağılımına göre hangi siniri hedeflersiniz? Bloktan sonra beklenmedik bir bulgu gelişirse hangi komşu yapıyı düşünürsünüz?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${AG01F_NAV.map(([id,ad])=>'<button type="button" data-scroll="ag01f-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="ag01f-secim"><h2>Ağrı hangi yoldan iletiliyor?</h2>
<p class="intro">Ağrının yeri ve olası mekanizması hedefi belirlerken, hekimin deneyimi ve becerisi uygulanacak blok tipinin seçiminde rol oynar. [[K7 s. 2042]]</p>
<table class="tbl"><thead><tr><th>Amaç</th><th>Blok yanıtının yorumu</th></tr></thead><tbody>${AG01F_DALLAR.amac.map(d=>`<tr><th scope="row">${d.ad}</th><td>${d.metin}</td></tr>`).join('')}</tbody></table>
${ag01fSekil('amac','Afferent lifte iletim nerede kesilir?', AG01F_DALLAR.amac.map(d=>d.soru))}
<p>Lokal anestezik, nosiseptif uyarıların afferent iletimini keser. [[K7 s. 2042]] Sempatik lifleri ve iskelet kasının innervasyonunu içeren anormal reflekslerin afferent ve efferent kollarının blokajı da analjeziye katkıda bulunabilir. [[K7 s. 2042]] Ağrıda azalma ilacın beklenen etki süresini saatler, hatta birkaç hafta aşabilir. [[K7 s. 2042]]</p>
<p>Kitaba göre tanısal blok, plasebo yanıtı gösteren hastaları ve ağrıda psikojenik mekanizmaların rol oynadığı durumları belirlemeye yardım edebilir. [[K7 s. 2042]] Hedefe göre lokal infiltrasyon, periferik sinir, somatik pleksus, sempatik gangliyon veya sinir kökü enjeksiyonu seçilebilir; epidural ve intratekal uygulamalar da mümkündür. [[K7 s. 2042]]</p>
<h3>Görüntüleme seçiminde neyi görmek istiyorsunuz?</h3>
<ul><li><b>Damar, sinir ve çevre dokular.</b> Ultrason bu yapıları doğrudan ayırt etmeye ve floroskopi ile radyokontrast kullanımına alternatif sunmaya yardım eder. [[K7 s. 2042–2043]] Görüntü kalitesinin ve kullanım kolaylığının artmasıyla son yirmi yılda girişimsel ağrı tedavisinde kullanımı belirgin biçimde yaygınlaşmıştır. [[K7 s. 2042–2043]] Tetik nokta enjeksiyonları, sinir blokları ve eklem enjeksiyonları bu rehberlikten yararlanabilir. [[K7 s. 2043]] <a href="#/dersler/klinik/23a">Periferik blokta ultrason ilkeleri →</a></li>
<li><b>Kemik ve kontrast yayılımı.</b> Floroskopi kemik yapıları ve radyoopak kontrastın dağılımını gösterir. [[K7 s. 2043]] Kontrast kullanımı tedavi edici ilacın damar içine verilme riskini azaltabilir. [[K7 s. 2043]] Hastayı ve sağlık ekibini iyonizan radyasyondan korumak için aşırı dozdan kaçınılır ve uygun koruyucu zırhlama kullanılır. [[K7 s. 2043]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01f-trigeminal"><h2>Trigeminal ağrıda gangliyon mu, dal mı?</h2>
<p class="intro">Başlıca endikasyonlar trigeminal nevralji ve tedaviye dirençli yüz kanseri ağrısıdır; ağrının dağılımına göre Gasser gangliyonu, ana dallardan biri veya daha küçük bir dal hedeflenebilir. [[K7 s. 2043]]</p>
${ag01fSekil('dallar','Trigeminal gangliyondan üç dalı izleyin')}
<p>V. kraniyal sinirin beyin sapından çıkan kökçükleri Meckel boşluğunda birleşerek çoğu dura kılıfıyla örtülü, hilal biçimli duyusal Gasser gangliyonunu oluşturur. [[K7 s. 2043]] Oftalmik, maksiller ve mandibular dallar buradan çıkar ve kafatasını ayrı yollardan terk eder. [[K7 s. 2043]] <a href="#/dersler/anatomi/06b">Gangliyon ve ilk iki dalın anatomisi →</a></p>
<h3>Gasser gangliyonuna yaklaşım</h3>
<p>Gasser gangliyonunun bloğunda floroskopik rehberlik zorunludur. [[K7 s. 2045]] Giriş noktası, iki ayrı düzlemdeki hizalama ve kafatası tabanındaki geçiş, aynı iğne yolunun ardışık kontrolleridir. [[K7 s. 2045–2046]]</p>
<ul>${AG01F_GASSER.map(a=>`<li><b>${a.ad}.</b> ${a.metin}</li>`).join('')}</ul>
${ag01fSekil('gasser','Gasser bloğunda önden ve yandan hizalama',[])}

<h3>Yüzeyel dalların kemik işaretleri</h3>
${ag01fSekil('yuz','Yüzde üç blok yerini bulun',AG01F_RESIM.yuz)}
<ul><li><b>Oftalmik bölge.</b> Supraorbital sinir pupillanın üzerinde yer alan çentikte lokal anestezikle bloke edilir; supratroklear dal için üst orbita kenarının medial köşesi seçilebilir. [[K7 s. 2046]]</li>
<li><b>İnfraorbital dal.</b> Giriş noktası burun kanadının yaklaşık 2 cm lateralindedir; iğne yukarı, arkaya ve hafifçe laterale yöneltilerek foramene ulaşılır. [[K7 s. 2046]]</li>
<li><b>Mental dal.</b> Mental foramen hizasında parestezi alındığında veya iğnenin foramene girdiği hissedildiğinde lokal anestezik verilir. [[K7 s. 2047]]</li></ul>
<h3>Derin dallarda ortak başlangıç, farklı hedef</h3>
<p>Maksiller ve mandibular blok için hasta ağzını hafifçe açar; 8–10 cm uzunluğunda 22 G iğne zigomatik ark ile mandibula çentiği arasından ilerletilir. [[K7 s. 2046]] Her ikisinde de lateral pterigoid lamina kemik işaretidir; yön değiştirildikten sonra enjeksiyon parestezi elde edilince yapılır. [[K7 s. 2046–2047]]</p>
<ul><li><b>Maksiller blok.</b> Kemik teması yaklaşık 4 cm derinde alınır; pterigopalatin fossaya ulaşıldığında çoğu kez maksiller sinirle birlikte sfenopalatin (pterigopalatin) gangliyon da bloke olur. [[K7 s. 2046]]</li>
<li><b>Transmukozal seçenek.</b> Kokain veya lidokaine batırılmış birkaç pamuklu aplikatör burun boşluğunun medial duvarı boyunca sfenopalatin resese yerleştirilir. [[K7 s. 2046]] Topikal anestezik sfenopalatin gangliyonu ve anterior etmoid sinirleri etkileyebilir; gangliyon bloğu kronik burun ağrısı, küme baş ağrısı veya Sluder nevraljisinde yararlı olabilir. [[K7 s. 2046]]</li>
<li><b>Lingual ve inferior alveolar dallar.</b> Ağız tam açılır, işlemi yapmayan elin işaret parmağıyla koronoid çentik bulunur. [[K7 s. 2047]] Ağız içinden 10 cm, 22 G iğne çentik hizasında, son moların yüzeyinden yaklaşık 1 cm yukarıda, parmağın medialinden ve pterigomandibular plikanın lateralinden girer. [[K7 s. 2047]] Ramusun medial yüzünde 1,5–2 cm arkaya ilerleyip kemiğe temas edildikten sonra lokal anestezik verildiğinde genellikle iki dal da bloke olur. [[K7 s. 2047]] <a href="#/dersler/anatomi/06c">Mandibular dalların seyri →</a></li></ul>
<h3>Hangi blokta hangi komplikasyon?</h3>
<ul><li><b>Gasser gangliyonu.</b> İstenmeden intravasküler ya da subaraknoid enjeksiyon, Horner sendromu ve çiğneme kaslarında motor blok görülebilir. [[K7 s. 2047]]</li>
<li><b>Maksiller sinir.</b> Trigeminal bloklar arasında ciddi kanama olasılığı en yüksek olan hedeftir. [[K7 s. 2047]]</li>
<li><b>Mandibular sinir.</b> Fasiyal sinir istemeden bloke edilebilir. [[K7 s. 2047]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01f-komsu"><h2>Fasiyal ve glossofaringeal bloklarda komşuluk</h2>
<p class="intro">Fasiyal blokta fazla derine ilerlemek glossofaringeal siniri ve vagusu etkileyebilir; glossofaringeal blokta ise gelişen motor bulgu hangi komşu sinirin tutulduğunu gösterebilir. [[K7 s. 2048–2049]]</p>
${ag01fSekil('komsu','Glossofaringeal bloktan sonra hangi bulguyu beklersiniz?')}
<h3>Fasiyal sinir</h3>
<ul><li><b>Hasta seçimi.</b> Fasiyal kasların spastik kasılmalarını gidermek, fasiyal siniri tutan herpes zosterin tedavisi veya bazı göz ameliyatlarını kolaylaştırmak için zaman zaman kullanılır. [[K7 s. 2047]]</li>
<li><b>Hedef.</b> Sinir stilomastoid foramenden çıkarken bloke edilebilir. [[K7 s. 2047]] Küçük duyusal bileşeni dilin ön üçte ikisinden tat, timpanik membran, dış kulak yolu, yumuşak damak ve farinksin bir bölümünden genel duyu taşır. [[K7 s. 2047]] <a href="#/dersler/anatomi/06d">Fasiyal sinirin anatomisi →</a></li>
<li><b>Uygulama.</b> Giriş mastoid çıkıntının hemen önünde, dış kulak yolunun altında, mandibula ramusunun orta noktası hizasındadır. [[K7 s. 2048]] Sinir yaklaşık 1–2 cm derindedir; lokal anestezik stilomastoid bölgenin hemen altına verilir. [[K7 s. 2048]]</li>
<li><b>Güvenlik.</b> İğne stiloid kemiğin düzeyini aşarsa IX ve X. sinirlerde de blok gelişebilir; karotis arteri ve internal juguler ven yakın olduğundan dikkatli aspirasyon gerekir. [[K7 s. 2048]]</li></ul>
<h3>Glossofaringeal sinir</h3>
<ul><li><b>Hasta seçimi.</b> Dil kökü, epiglot veya palatin tonsil kanserine bağlı ağrıda kullanılabilir; tanısal blok glossofaringeal nevraljiyi trigeminal ve genikulat nevraljiden ayırmaya yardım edebilir. [[K7 s. 2048]]</li>
<li><b>Hedef ve komşular.</b> Sinir stiloid çıkıntının medialindeki juguler foramenden çıkar, öne ve mediale ilerleyerek dilin arka üçte birine, farinks kaslarına ve mukozasına ulaşır. [[K7 s. 2048]] Vagus ve spinal aksesuar sinir aynı foramenden çıkarak internal juguler ven yakınında glossofaringeal sinirle birlikte aşağı iner. [[K7 s. 2048]] <a href="#/dersler/anatomi/06e">Alt kraniyal sinirler →</a></li>
<li><b>İki yaklaşım.</b> Mandibula açısının hemen arkasından 5 cm uzunluğunda 22 G iğneyle girilir; sinir yaklaşık 3–4 cm derinde olduğundan sinir stimülatörü yerleşimi kolaylaştırır. [[K7 s. 2048]] Alternatif giriş, mastoid çıkıntı ile mandibula açısının ortasında stiloid çıkıntı üzerindedir; sinir bunun hemen önündedir. [[K7 s. 2048]]</li>
<li><b>Güvenlik.</b> Disfaji gelişebilir; vagus, aksesuar ve hipoglossal sinir bloklarının bulgularını yukarıdaki şemada karşılaştırın. [[K7 s. 2049]] Damar içi enjeksiyonu önlemek için dikkatli aspirasyon gerekir. [[K7 s. 2049]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01f-ense"><h2>Oksipital ağrıda iki ayrı hedef</h2>
<p class="intro">Oksipital baş ağrısı ve nevraljide oksipital sinir bloğu hem tanıyı desteklemek hem de ağrıyı gidermek için kullanılabilir. [[K7 s. 2049]]</p>
${ag01fSekil('ense','Ense çizgisinde iki sinir ve oksipital arter')}
<p>Büyük oksipital sinirin blok yeri, üst ense çizgisi üzerinde oksipital çıkıntının yaklaşık 3 cm lateralindedir. [[K7 s. 2050]] Sıklıkla palpe edilebilen oksipital arter bulunursa sinir hemen medialinde aranır; küçük oksipital sinir için aynı kabartı boyunca daha laterale gidilir. [[K7 s. 2050]]</p>
<ul><li><b>Görüntüleme ve güvenlik.</b> Sinirleri tanımak için ultrason kullanılabilir; nadiren damar içi enjeksiyon görülebilir. [[K7 s. 2050]]</li>
<li><b>Yanıtın süresi.</b> Bloktan belirgin fakat geçici yarar gören hastalarda implante edilen oksipital sinir stimülatörü daha uzun süre rahatlama sağlayabilir. [[K7 s. 2050]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01f-omuz"><h2>Omuz ağrısında supraskapular çentik</h2>
<p class="intro">Omuz ekleminin başlıca duyusal siniri olan supraskapular sinirin bloğu artrit, bursit ve miyofasyal ağrı gibi omuz kaynaklı ağrılarda yararlıdır. [[K7 s. 2051]]</p>
${ag01fSekil('skapula','Skapulanın üst kenarında hedefi bulun',AG01F_RESIM.skapula)}
<p>Brakiyal pleksustan C4–C6 katkısıyla çıkan sinir, skapulanın üst kenarında çentikten geçer; blok bu geçiş noktasında uygulanır. [[K7 s. 2051]] İğne yerinin doğrulanmasında parestezi, ultrason veya sinir stimülatörü kullanılabilir. [[K7 s. 2051]] <a href="#/dersler/anatomi/04c">Brakiyal pleksusun dalları →</a></p>
<ul><li><b>Plevral risk.</b> İğnenin gereğinden fazla anteriora ilerlemesi pnömotoraksa neden olabilir. [[K7 s. 2052]]</li>
<li><b>Motor etki.</b> Supraspinatus ve infraspinatus kasları paralize olursa omuz abdüksiyonu bozulur. [[K7 s. 2052]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01f-servikal"><h2>Servikal paravertebral blokta düzey ve güvenlik</h2>
<p class="intro">Servikal disk deplasmanı, servikal foraminal stenoz veya boyun omurgası ya da omuz kaynaklı kanser ağrısında servikal paravertebral blok tanı ve tedaviye yardım edebilir. [[K7 s. 2052]]</p>
${ag01fSekil('pozisyon','Lateral yaklaşım için baş ve gövde pozisyonu',AG01F_RESIM.pozisyon)}
<p>Servikal spinal sinirler ilgili transvers çıkıntının oluğunda yer alır; torakal ve lomber köklerden farklı olarak adlarını aldıkları vertebra gövdesinin üstündeki foramenden çıkarlar. [[K7 s. 2052]] C2–C7 bloğunda en sık lateral yaklaşım kullanılır. [[K7 s. 2052]]</p>
<ol><li><b>Referans hattı.</b> Mastoid çıkıntı ile C6 transvers çıkıntısının tüberkülü (Chassaignac tüberkülü) birleştirilir. [[K7 s. 2052]] Enjeksiyonlar bu hattın 0,5 cm posteriorundaki ikinci bir paralel çizgi boyunca, 5 cm uzunluğunda 22 G iğneyle yapılır. [[K7 s. 2052]]</li>
<li><b>Düzey.</b> C2 transvers çıkıntısı genellikle güç palpe edildiğinden bu düzey için mastoid çıkıntının 1,5 cm altı seçilir. [[K7 s. 2052]] Diğer transvers çıkıntılar arasında genellikle 1,5 cm vardır ve derinlikleri 2,5–3 cm kadardır. [[K7 s. 2052]]</li>
<li><b>Tanısal özgüllük.</b> Küçük hacim komşu yapılara yayılımı azaltıp bloğun özgüllüğünü artırabilir. [[K7 s. 2052]] Tanısal blokta belirli vertebra düzeyini saptamak için floroskopi yararlıdır; işlem ultrason rehberliğinde de yapılabilir. [[K7 s. 2052]]</li></ol>
<h3>İstenmeyen yayılımı bulgudan tanıyın</h3>
<ul><li><b>İntratekal veya epidural.</b> Bu düzeydeki istemsiz nöraksiyel anestezi hızla solunum paralizisine ve hipotansiyona yol açar. [[K7 s. 2053]]</li>
<li><b>Vertebral arter.</b> Az miktarda lokal anesteziğin bile artere verilmesi bilinç kaybı ve nöbetlere neden olur. [[K7 s. 2053]]</li>
<li><b>Komşu sinirler.</b> Horner sendromu, rekürren laringeal sinir bloğu ve frenik sinir bloğu görülebilir. [[K7 s. 2053]]</li></ul>
<div class="note"><b>Partiküllü steroid kullanılmamalıdır.</b> [[K7 s. 2053]] Bu bölgede vertebral arter anatomisi değişken olabilir; partiküllü steroid enjeksiyonunu izleyen embolik serebrovasküler ve spinal kord komplikasyonları bildirilmiştir. [[K7 s. 2053]]</div></section>
<section class="wrap blk ders-sec" id="ag01f-govde"><h2>Torakal ve lomber blokta yayılım neyi değiştirir?</h2>
<p class="intro">Toraksta hem dorsal hem ventral dalın tutulması bloğun ağrı alanını belirler; lomber bölgede ise tanısal yorum için yayılımın tek düzeyde kalması önemlidir. [[K7 s. 2053–2054]]</p>
${ag01fSekil('yayilim','Bölgeyi ve amacı seçerek yayılımı karşılaştırın')}
<h3>Torakal bölge</h3>
<p>Skapula üst torakal düzeylerde interkostal yaklaşımı güçleştirdiğinden bu dermatomlar paravertebral yoldan bloke edilebilir. [[K7 s. 2053]] Torakal omurga, göğüs kafesi veya karın duvarından kaynaklanan ağrılar bu bloğa yanıt verebilir. [[K7 s. 2053–2054]]</p>
<ul><li><b>Ağrı endikasyonları.</b> Vertebra kompresyon kırığı, proksimal kaburga kırığı ve akut herpes zoster örnekler arasındadır. [[K7 s. 2053–2054]]</li>
<li><b>Cerrahi kullanım.</b> Meme cerrahisinde intraoperatif anestezi ve postoperatif ağrı tedavisi için de sık kullanılır. [[K7 s. 2054]] <a href="#/dersler/klinik/23g">Toraks duvarı bloklarının tekniği →</a></li></ul>
<h3>Lomber bölge</h3>
<p>Lomber omurgayı veya spinal sinirleri tutan hastalıklardan kaynaklanan ağrının değerlendirilmesinde lomber paravertebral blok yararlı olabilir. [[K7 s. 2054]] Lomber spinal sinirler pediküllerin ve transvers çıkıntıların altından intervertebral foramenleri terk ederek psoas kompartımanına girer. [[K7 s. 2054]] Kompartıman önde psoas fasyası, arkada kuadratus lumborum fasyası ve medialde vertebra gövdeleriyle sınırlıdır. [[K7 s. 2054]] <a href="#/dersler/anatomi/04d">Torakal sinirler ve lomber pleksus →</a></p>
<ul><li><b>Teknik.</b> Yaklaşım torakal paravertebral bloğa benzer; genellikle 8 cm uzunluğunda 22 G iğne kullanılır ve düzeyin radyografik doğrulanması yararlıdır. [[K7 s. 2054]]</li>
<li><b>Hacim.</b> Tanısal işlemde her bir düzeye yalnız 2 mL lokal anestezik verilir; daha yüksek hacimler birden çok düzeyi bloke edebilir. [[K7 s. 2054]] Tedavi veya lomber sinirlerin tam somatik ve sempatik bloğu için daha büyük hacimler seçilir. [[K7 s. 2054]]</li>
<li><b>Nöraksiyel yayılım.</b> Başlıca komplikasyon istemeden gelişen intratekal veya epidural anestezidir. [[K7 s. 2055]]</li>
<li><b>Sinir teması.</b> İğne yerleştirilirken sinire temas paresteziye yol açabilir; bazı hekimler intranöral enjeksiyon riskini kuramsal olarak azaltmak için künt uçlu iğne önerir. [[K7 s. 2055]]</li>
<li><b>Damar içi enjeksiyon.</b> Radyoopak kontrastla dijital substraksiyon anjiyografisi, lokal anestezik veya steroidin damar içine verilme riskini azaltabilir. [[K7 s. 2055]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01f-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="ag01f-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01f-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01f-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01f-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><b>Açılış sorusu</b><p>Oksipital nevraljisi olan bir hasta sinir bloğuyla belirgin fakat geçici rahatlama tarif ediyor. [[K7 s. 2049–2050]] Hangi iki siniri değerlendirdiğinizi, hedefleri nasıl ayırdığınızı ve hastayla hangi uzun süreli seçeneği konuşabileceğinizi anlatın.</p></div>
<h3>Cevap iskeleti</h3><ol><li>Oksipital blok tanısal ve terapötik olabilir; büyük sinir C2–C3 dorsal primer dallarından, küçük sinir aynı köklerin ventral dallarından gelir. [[K7 s. 2049]]</li>
<li>Büyük siniri üst ense çizgisinde, oksipital çıkıntının yaklaşık 3 cm lateralinde ve oksipital arterin hemen medialinde ararım. [[K7 s. 2050]] Küçük sinir aynı kabartı boyunca 2–3 cm daha lateraldedir. [[K7 s. 2050]]</li>
<li>Ultrason sinirlerin ayırt edilmesine yardım edebilir; nadiren damar içi enjeksiyon görülebilir. [[K7 s. 2050]]</li>
<li>İyi fakat geçici yanıt nedeniyle oksipital sinir stimülatörü implantasyonu daha uzun süreli analjezi sağlayabilir. [[K7 s. 2050]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Üst ense çizgisinde oksipital çıkıntıyı işaretleyin; iki siniri ve palpe edilebilen arteri medialden laterale yerleştirin. [[K7 s. 2050]]</div>
<p><b>Ek sorular.</b> Bir bloktan sonra analjezi, lokal anesteziğin beklenen etki süresini ne kadar aşabilir? [[K7 s. 2042]] Omuz kaynaklı ağrı için seçilen supraskapular blokta iğne fazla öne ilerlerse hangi komplikasyon gelişebilir? [[K7 s. 2051–2052]]</p></section>
<section class="wrap blk ders-sec" id="ag01f-ozet"><h2>Özet</h2><ul class="ozet">
<li>Tanısal bloktan sonra ağrının azalması, tedavi amaçlı bir blok serisinden yarar görülebileceğini düşündürür. [[K7 s. 2042]]</li>
<li>Trigeminal ağrının dağılımı gangliyon, ana dal veya uç dal seçimini belirler. [[K7 s. 2043]] Gasser gangliyonu bloğunda floroskopi zorunludur. [[K7 s. 2045]]</li>
<li>Servikal paravertebral blokta vertebral arter anatomisi değişken olabilir ve partiküllü steroid kullanılmamalıdır. [[K7 s. 2053]]</li>
<li>Torakal blok her iki primer dalı tutar; tanısal lomber blokta ise komşu düzeylere yayılımı sınırlamak için her düzeye yalnız 2 mL verilir. [[K7 s. 2053–2054]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="01f"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/agri/01e">← Kronik ağrıda farmakolojik tedavi</a><a href="#/dersler/agri/01g">Sonraki: Medial dal, transsakral, pudendal ve sempatik bloklar →</a></nav></section>`
};
