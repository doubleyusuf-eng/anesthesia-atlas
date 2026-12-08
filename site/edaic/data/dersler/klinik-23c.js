VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23c-1'] = {
  no: 1, kok: 'Omuz ve önkolda hedef sinirin tanınması', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1892–1899]]',
  onermeler: [
    {t:'Supraskapüler sinir mediyal korddan ayrılır.', d:false, n:'Supraskapüler sinir üst trunkustan çıkar. [[K7 s. 1892]]'},
    {t:'Önkol ortasında mediyan sinir iki parmak fleksörünün kas karınları arasındadır.', d:true, n:'Yüzeyel ve derin parmak fleksörleri bu düzeyde sinirin iki yanında yer alır. [[K7 s. 1896]]'},
    {t:'Proksimale taramada mediyan sinir kas dokusuna karışarak sonlanır.', d:false, n:'Kasla birleşen yapı tendondur, mediyan sinir ayrı bir yapı olarak izlenir. [[K7 s. 1896]]'},
    {t:'Distal önkolda ulnar arter nabzı prob yerleşimine rehberlik edebilir.', d:true, n:'Sinir önkolun distal üçte birinde artere paralel seyreder. [[K7 s. 1899]]'},
    {t:'Ulnar sinir bilekte ulnar arterin lateralindedir.', d:false, n:'Bilekte sinir arterin mediyalinde, fleksör karpi ulnaris tendonunun lateralindedir. [[K7 s. 1897]]'}
  ]
};
VERI.sorular['kl23c-2'] = {
  no: 2, kok: 'Blok sonrası açık kalan alan', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1900–1905]]',
  onermeler: [
    {t:'Radyal sinirin derin dalı önkol ekstansörlerini innerve eder.', d:true, n:'Derin dal periosta yakın ilerleyerek ekstansör kaslara ulaşır. [[K7 s. 1900]]'},
    {t:'Lateral antebrakiyal kutanöz sinir muskülokütanöz sinirin devamıdır.', d:true, n:'Bu terminal dal lateral önkol ve bileğin duyusunu taşır. [[K7 s. 1903]]'},
    {t:'Her parmağa tabanından iki dijital sinir girer.', d:false, n:'Parmak tabanının dört köşesinden birer küçük duyu siniri girer. [[K7 s. 1904]]'},
    {t:'İnterkostobrakiyal blok uyanık hastada üst kol turnikesi için pleksus bloğunu tamamlayabilir.', d:true, n:'Turnikenin örtebildiği proksimal mediyal kol derisi pleksus bloğundan sonra duyarlı kalır. [[K7 s. 1905]]'},
    {t:'Dijital blokta epinefrin parmağın kan akımını artırır.', d:false, n:'Epinefrin eklenmesi parmağa giden kanı azaltır. [[K7 s. 1904]]'}
  ]
};
VERI.sorular['kl23c-3'] = {
  no: 3, kok: 'Bier bloğunda manşetlerin yönetimi', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1906–1907]]',
  onermeler: [
    {t:'Esmarch bandajı distalden proksimale sarılır.', d:true, n:'Ekstremite kaldırılarak pasif boşalma sağlanır, ardından elastik bandaj distalden proksimale sarılır. [[K7 s. 1906]]'},
    {t:'Enjeksiyondan önce kalbe yakın manşet şişirilir.', d:true, n:'Proksimal manşet şişirildikten sonra bandaj çıkarılır ve ilaç kateterden verilir. [[K7 s. 1906]]'},
    {t:'Turnike ağrısında distal manşet şişirilmeden proksimal manşet indirilir.', d:false, n:'Distal manşet önce şişirilir, ardından proksimal manşet indirilir. [[K7 s. 1907]]'},
    {t:'Anestezi genellikle 5–10 dakikada yerleşir.', d:true, n:'Beklenen başlangıç 5–10 dakika, turnike ağrısının olağan zamanı 20–30 dakikadır. [[K7 s. 1907]]'},
    {t:'Ropivakain IVRA için kesin kontrendikedir.', d:true, n:'Kitap kardiyak toksisite olasılığı nedeniyle hem ropivakaini hem bupivakaini kesin kontrendike sayar. [[K7 s. 1907]]'}
  ]
};

// Her seçenek şekildeki bir görünümün adını ve kaynaklı açıklamasını taşır (site/js/ders/kl23c.js).
const KL23C_YOLLAR = {
  omuz: [
    {ad:'Önden', metin:'Ultrasonla önden bakıldığında sinir, omohiyoid kasının derininde bulunabilir. [[K7 s. 1893]]'},
    {ad:'Arkadan', metin:'Siniri arkadan görmek için çentiği geçtikten sonra girdiği supraspinöz fossaya bakılır. [[K7 s. 1892–1893]]'}
  ],
  onkol: [
    {ad:'Mediyan', metin:'Önkolun herhangi bir düzeyinden ulaşılabilse de sinir en kolay önkol ortasında, yüzeyel ve derin parmak fleksörlerinin kas karınları arasında görülür. [[K7 s. 1896]] Tendonla karışırsa probu proksimale kaydırın. [[K7 s. 1896]] Tendon çevre kasa katılırken sinir ayrı bir yapı olarak izlenebilir. [[K7 s. 1896]]'},
    {ad:'Ulnar', metin:'Önkolun distal üçte birinde sinir ulnar artere paraleldir ve arter nabzı probu yerleştirmeye yardım eder. [[K7 s. 1899]] Siniri enine kesitte tanıyıp arterle bitişikliğinin sona erdiği yere kadar proksimale izlemek kazara damar içine enjeksiyondan kaçınmaya yardım eder. [[K7 s. 1899]]'},
    {ad:'Radyal', metin:'Brakiyoradiyalisin hemen derininde, kenarları hiperekojen iki hipoekoik yuvarlak yapı aranır. [[K7 s. 1902]] Lateral epikondilin 2–3 cm distalindeki bu karakteristik görüntüye “yılan gözleri” denir. [[K7 s. 1902]]'}
  ],
  tamamlama: [
    {ad:'Lateral önkol', metin:'Aksiller blokla önkol ve bilekte anestezi sağlamak için muskülokütanöz sinir de bloke edilmelidir. [[K7 s. 1903]] Bu sinirin distal duyu dalı lateral önkol ile bileğe ulaşır. [[K7 s. 1903]]'},
    {ad:'Tek parmak', metin:'Parmakta küçük bir girişim yapılacaksa veya pleksus ya da terminal sinir bloğu parmakta eksik kalmışsa dijital blok kullanılabilir. [[K7 s. 1904]] Duyuyu taşıyan dört ince sinirin her biri parmak tabanının ayrı bir köşesinden girer. [[K7 s. 1904]]'},
    {ad:'Mediyal üst kol', metin:'İnterkostobrakiyal sinir üst torakstan (T2) gelir ve kolun mediyalinde yüzeyelleşir. [[K7 s. 1904–1905]] Proksimal kolun iç yüzünde bu sinirin taşıdığı deri duyusu brakiyal pleksus bloğuyla ortadan kalkmaz. [[K7 s. 1905]]'}
  ],
  kurtarma: [
    {ad:'Avuç içi', metin:'Pleksus bloğu sonrasında elin lateral avucunda ve ilk üç buçuk parmağın avuç içi yüzünde duyu sürüyorsa mediyan sinirin alanını yeniden değerlendirin. [[K7 s. 1895]] Cerrahi bu alanla sınırlıysa tek sinire yönelik bir kurtarma bloğu yeterli olabilir. [[K7 s. 1892]] [[K7 s. 1895]]'},
    {ad:'Ulnar taraf', metin:'Elin ulnar duyu alanında blok endikasyonları mediyan sinirdekilere benzer. [[K7 s. 1899]] Bilekte ulnar sinir fleksör karpi ulnaris (FKU) tendonunun lateralinde, ulnar arterin mediyalindedir. [[K7 s. 1897]]'},
    {ad:'El sırtı', metin:'Parmakların dorsal yüzünde radyal taraftaki alana giden dalı bulmak için yüzeyel radyal sinirin distal önkolda artere paralel seyrini kullanabilirsiniz. [[K7 s. 1900]] [[K7 s. 1902]] Alternatif olarak başparmak ve işaret parmağının tabanlarından daha proksimalde el sırtına cilt altı alan bloğu yapılabilir. [[K7 s. 1902–1903]]'},
    {ad:'Tek parmak', metin:'Cerrahi tek parmakta sınırlıysa eksik bir terminal sinir bloğunu parmak tabanından tamamlamak mümkündür. [[K7 s. 1904]] Aynı yaklaşım, brakiyal pleksus bloğu sonrasında parmakta duyu kaldığında da kullanılabilir. [[K7 s. 1904]]'}
  ],
  hazirlik: [
    {ad:'Yükselt', metin:'Ekstremiteyi kaldırarak venöz kanın pasif olarak boşalmasını sağlayın. [[K7 s. 1906]]'},
    {ad:'Bandajı sar', metin:'Elastik Esmarch bandajını distalden proksimale sıkıca sararak kanı aktif olarak uzaklaştırın. [[K7 s. 1906]] Yetersiz boşaltma hem anesteziyi hem cerrahi sahayı olumsuz etkiler. [[K7 s. 1906]] Bandajı sarma deneyimi sınırlıysa bu işi cerrahın üstlenmesi düşünülebilir, çünkü aynı işlem cerrahi alanın kanını da boşaltır. [[K7 s. 1906]]'},
    {ad:'Manşeti şişir', metin:'Kalbe daha yakın olan manşet şişirildikten sonra Esmarch bandajı çıkarılır. [[K7 s. 1906]]'},
    {ad:'Enjeksiyon', metin:'Lidokain kateterden 2–3 dakikada verilir ve kateter çıkarılır. [[K7 s. 1906]] Enjeksiyon öncesinde sedasyon uygulanmazsa hasta rahatsızlık duyabilir. [[K7 s. 1906–1907]]'}
  ],
  zaman: [
    {ad:'Başlangıç', metin:'Lidokain enjeksiyonunu takiben cerrahi anestezi genellikle 5–10 dakika içinde yerleşir. [[K7 s. 1907]]'},
    {ad:'Turnike ağrısı', metin:'Ağrı çoğunlukla 20–30 dakika sonra başlar. [[K7 s. 1907]] Önce distal manşet şişirilir ve ancak bundan sonra proksimal manşet indirilir. [[K7 s. 1907]]'},
    {ad:'Distal manşet', metin:'Distal manşet anestezi altındaki alan üzerine şişirildiğinden hasta turnikeyi genellikle 15–20 dakika daha tolere eder. [[K7 s. 1907]]'},
    {ad:'Sonlandırma', metin:'Girişim çok kısa sürse bile manşet toplam en az 15–20 dakika şişik kalmalıdır. [[K7 s. 1907]] Bu süre lokal anesteziğin hızla intravenöz bolus halinde dolaşıma karışıp sistemik toksisite oluşturmasını önlemeye yöneliktir. [[K7 s. 1907]] Ek güvenlik için turnikenin yavaş indirilmesi önerilir. [[K7 s. 1907]]'}
  ]
};
const kl23cNokta = (x,y,ad,metin)=>({x,y,ad,metin});
const KL23C_RESIM = {
  pozisyon: {resim:'img/klinik/23c-pozisyon.webp', baslik:'İnterkostobrakiyal blok için pozisyon', giris:'Sırtüstü hastada kolun konumunu ve hedef deri alanını bulun. [[K7 s. 1905]]', boy:512, noktalar:[
      kl23cNokta(660,110,'Omuz','Omuz abdüksiyon ve dış rotasyona alınır. [[K7 s. 1905]]'),
      kl23cNokta(535,200,'Proksimal kolun mediyal yüzü','İnterkostobrakiyal sinir bu bölgenin derisine duyu sağlar. [[K7 s. 1905]]'),
      kl23cNokta(515,158,'Deltoid çıkıntısı','Doğrusal alan bloğu burada başlar ve arkaya doğru ilerler. [[K7 s. 1905]]'),
      kl23cNokta(592,236,'Mediyal kolun en arka kısmı','Hat bu noktaya kadar uzanır; toplam 5 mL lokal anestezik kullanılır. [[K7 s. 1905]]')
    ]},
  bier: {resim:'img/klinik/23c-bier.webp', baslik:'Üst kol turnikesi ve venöz erişim', giris:'Manşetlerin kalbe göre sırasını ve kateterin yerini bulun. [[K7 s. 1906]]', boy:410, noktalar:[
      kl23cNokta(172,220,'Proksimal manşet','Kalbe yakın manşet şişirildikten sonra Esmarch bandajı çıkarılır. [[K7 s. 1906]]'),
      kl23cNokta(299,221,'Distal manşet','Turnike ağrısında bu manşet şişirilir, ardından proksimal manşet indirilir. [[K7 s. 1907]]'),
      kl23cNokta(827,210,'İntravenöz kateter','Lidokain el sırtındaki kateterden verilir ve enjeksiyondan sonra kateter çıkarılır. [[K7 s. 1906]]')
    ]},
  parmak: {resim:'img/klinik/23c-parmak.webp', baslik:'Parmak tabanında dört dijital sinir', giris:'Dorsal yüz üstte, palmar yüz altta olacak şekilde dört köşedeki duyu sinirlerini bulun. [[K7 s. 1904]]', boy:820, noktalar:[
      kl23cNokta(175,226,'Dorsal · sol','Parmak tabanının bu köşesinden de duyuyu taşıyan küçük bir dijital sinir girer. [[K7 s. 1904]]'),
      kl23cNokta(846,227,'Dorsal · sağ','Karşı dorsal köşede ikinci bir dijital sinir yer alır. [[K7 s. 1904]]'),
      kl23cNokta(171,599,'Palmar · sol','Bu köşedeki sinir de parmağın dört duyu sinirinden biridir. [[K7 s. 1904]]'),
      kl23cNokta(829,600,'Palmar · sağ','Dördüncü sinir karşı palmar köşeden parmağa girer. [[K7 s. 1904]]'),
      kl23cNokta(500,390,'Proksimal falanks','Dört dijital sinir parmak tabanında kemiği çevreleyen dört köşede yer alır. [[K7 s. 1904]]'),
      kl23cNokta(48,410,'İğne giriş yeri · bir yan','İnce bir iğne parmak tabanının mediyal ve lateral yanından girer. [[K7 s. 1904]]'),
      kl23cNokta(976,410,'İğne giriş yeri · karşı yan','Her iki yandan toplam 2–3 mL lokal anestezik verilir. [[K7 s. 1904]]')
    ]}
};
function kl23cResim(id) {
  const r = KL23C_RESIM[id];
  return `<div class="viz kl23c-resim"><div class="viz-head">${r.baslik}</div><div data-viz="kl23c_${id}"><ul>${r.noktalar.map(n=>`<li><b>${n.ad}.</b> ${n.metin}</li>`).join('')}</ul></div><p class="viz-cap">${r.giris}</p></div>`;
}
const KL23C_NAV = [
  ['omuz','Omuz'], ['onkol','Önkol ve el'], ['tamamla','Eksik bloğu tamamlama'],
  ['ivra','Bier bloğu'], ['sure','Turnike yönetimi'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
function kl23cYol(id, baslik, ayak) {
  return `<div class="viz"><div class="viz-head">${baslik}</div><div data-viz="kl23c_${id}"><ul>${KL23C_YOLLAR[id].map(s=>`<li><b>${s.ad}.</b> ${s.metin}</li>`).join('')}</ul></div><p class="viz-cap" aria-live="polite"></p>${ayak ? `<p class="viz-foot">${ayak}</p>` : ''}</div>`;
}
SAYFALAR['dersler/klinik/23c'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 23 · Ders 23c', baslik:'Üst ekstremite terminal sinir blokları ve IVRA (Bier bloğu)',
  lede:'Bir parmak, omuz eklemi veya üst koldaki turnike için hangi sinir hedeflenir? Bier bloğunda iki manşetin sırası neden önemlidir?',
  html:`<nav class="wrap ders-nav" aria-label="Bu derste">${KL23C_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl23c-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl23c-omuz"><h2>Omuz analjezisi için supraskapüler sinir</h2>
<p class="intro">Cerrahi alan küçükse veya brakiyal pleksus bloğu eksik kaldıysa tek bir siniri seyri boyunca uygun bir noktada bloke etmek yeterli olabilir. [[K7 s. 1892]]</p>
${kl23cYol('omuz','Aynı sinire iki ultrason penceresi: omohiyoidin derini ve supraspinöz fossa','Şematik ultrason görüntüsü; iğne ve lokal anestezik yayılımı oynatılır. Kaynak: K7 Şekil 46–22 ve 46–23. [[K7 s. 1893–1894]]')}
<p>Supraskapüler sinir pleksusun üst trunkusundan erken ayrılır, omohiyoidin altından geçer ve supraskapüler çentikten supraspinöz fossaya girer. [[K7 s. 1892]] Buradan rotator manşet kaslarına ve glenohumeral ekleme dallar verir. [[K7 s. 1892]] Eklemin başlıca innervasyonunu taşıdığı için omuz cerrahisinden sonra analjezi sağlamada bu sinirin kapsanması gerekir. [[K7 s. 1892]]</p>
<ul><li><b>Hedefi bulma.</b> Yüzey işaretleri, floroskopi, sinir stimülasyonu veya ultrason kullanılabilir. [[K7 s. 1893]]</li>
<li><b>Hacim.</b> Önden ya da arkadan ultrason yaklaşımında 5–10 mL lokal anestezik yeterli olmalıdır. [[K7 s. 1893]]</li>
<li><b>Blokları birleştirme.</b> Supraskapüler blok infraklaviküler blokla birleştirilirse omuz analjezisi sağlanabilir ve interskalen bloğa eşlik eden hemidiyafragma paralizisi riski en aza indirilebilir. [[K7 s. 1893]]</li></ul>
<details><summary>İki yaklaşımın hedefi aynıyken ultrason görüntüsü neden değişir?</summary><p>Ön yaklaşımda sinir henüz omohiyoid kasının altında ilerlerken aranır. [[K7 s. 1892–1893]] Arka yaklaşımda ise çentiği geçmiş ve supraspinöz fossaya ulaşmış bölümünü görmeyi beklersiniz. [[K7 s. 1892–1893]] Bu iki pencere, aynı siniri seyri boyunca farklı düzeylerde hedefleme olanağı verir. [[K7 s. 1893]]</p></details>
<p><a href="#/dersler/klinik/23b">Brakiyal pleksus bloklarına dön</a></p></section>
<section class="wrap blk ders-sec" id="kl23c-onkol"><h2>Önkol ve elde hedefi nasıl ayırt edersiniz?</h2>
<p class="intro">Mediyan siniri fleksör kaslar, ulnar siniri arterle komşuluğu, radyal siniri ise brakiyoradiyalisin altındaki ikili görünüm ele verir. [[K7 s. 1896]] [[K7 s. 1899]] [[K7 s. 1902]]</p>
${kl23cYol('onkol','Kısa eksen ultrason: siniri seçin, probu proksimale kaydırın','Şematik ultrason görüntüsü; kaydırıcı mediyan ve ulnarda distalden proksimale, radyalde lateral epikondilin 5 cm distalinden epikondile doğru ilerler. Kaynak: K7 Şekil 46–26, 46–29, 46–32. [[K7 s. 1896–1902]]')}
<h3>Mediyan sinir · lateral avuç ve parmak fleksiyonu</h3>
<p>Lateral ve mediyal kordlardan gelen lifler kolda brakiyal arterin hemen mediyalinden ilerler. [[K7 s. 1894]] Dirsek önündeki antekübital bölgede sinir yine arterin mediyalinde, biseps tendonunun yapışma yeri yakınındadır. [[K7 s. 1894]] Buranın hemen distalinde el bileği ve parmak fleksörlerine çok sayıda motor dal verir, sonra interosseöz membranı izleyerek bileğe gelir. [[K7 s. 1894–1895]]</p>
<p>Proksimal bilek fleksiyon çizgisinde siniri karpal tünelde, palmaris longus tendonunun hemen derininde düşünün. [[K7 s. 1895]] Önkolda parmak ve bilek fleksörlerinin başlıca motor siniridir, ulnar sinir de bu işleve katkıda bulunur. [[K7 s. 1895]] Mediyan sinir ayrıca tenar kasları innerve eder. [[K7 s. 1895]]</p>
<p>Lateral avuçta veya radyal taraftaki üç buçuk parmağın palmar yüzünde küçük cerrahi için tek başına mediyan blok gerekebilir. [[K7 s. 1895]] Diğer distal bloklarla birleştirilerek elin tamamı ya da bir bölümü uyuşturulabilir. [[K7 s. 1895]] Pleksus bloğundan sonra bu alanda duyu kalmışsa mediyan sinir ayrıca hedeflenebilir. [[K7 s. 1895]]</p>
<h3>Ulnar sinir · nabızdan sinire</h3>
<p>Mediyal kordun devamı üst kolda aksiller ve brakiyal arterlerin mediyalinde kalır. [[K7 s. 1897]] Humerusun distal üçte birinde daha mediyale yönelip mediyal epikondilin arkuat bağının altından geçer. [[K7 s. 1897]] Sinir epikondilin hemen proksimalinde sıklıkla palpe edilebilir ve burada basıya uğraması kübital tünel sendromuna yol açar. [[K7 s. 1897]]</p>
<p>Önkol ortasında sinir derin ve yüzeyel parmak fleksörleri ile fleksör karpi ulnaris arasındadır. [[K7 s. 1897]] Bilekte sinir, fleksör karpi ulnaris tendonunun lateralinde ve ulnar arterin mediyalindedir. [[K7 s. 1897]] Tenar kaslar dışında elin intrinsik kaslarına motor lif verir ve bilek fleksiyonuna katkıda bulunur. [[K7 s. 1897]]</p>
<p>Elin ulnar duyu alanında blok endikasyonları mediyan sinirdekilere benzer. [[K7 s. 1899]]</p>
<h3>Radyal sinir · derin motor dal, yüzeyel duyu dalı</h3>
<p>Posterior kordun terminal dalı humerusun arkasından ilerler, trisepsi innerve eder ve spiral oluğa girerek dirsekte laterale yönelir. [[K7 s. 1900]] Oluk düzeyindeki humerus kırığı veya kırığın cerrahi tespiti siniri sıkıştırabilir ya da kesebilir. [[K7 s. 1900]] Kolun lateral kutanöz siniri ve önkolun posterior kutanöz siniri duyu dalları arasındadır. [[K7 s. 1900]]</p>
<p>Spiral oluktan çıkan sinir lateral epikondilin arkasından brakiyoradiyalisin derinine geçerek iki dala ayrılır. [[K7 s. 1900]] Derin dal periosta yakın kalır ve önkol ekstansörlerini innerve eder. [[K7 s. 1900]] Yüzeyel dal radyal arteri izler, brakiyoradiyalisin altından çıkar ve anatomik enfiye çukurunu çaprazlar. [[K7 s. 1900]] Bilek sırtının radyal tarafına, lateral üç parmağın ve dördüncü parmağın radyal yarısının dorsal yüzüne duyu verir. [[K7 s. 1900]]</p>
<h3>İğne yönü ve lokal anesteziğin dağılımı</h3>
<div class="kl23c-kartlar"><div class="card"><h4>Mediyan veya ulnar</h4><p>Her iki blokta kısa 22 G iğne probun ulnar tarafından girer ve radyale ilerler. [[K7 s. 1896]] [[K7 s. 1899]] Hedeflenen sinirin çevresini saracak biçimde 4–8 mL lokal anestezik verilir. [[K7 s. 1896]] [[K7 s. 1899]]</p></div>
<div class="card"><h4>Radyal</h4><p>Kısa 22 G iğne probun önünden arkaya ilerler. [[K7 s. 1902]] Brakiyoradiyalis fasyası geçildikten sonra sinirin çevresine 4–8 mL lokal anestezik dağıtılır. [[K7 s. 1902]]</p></div></div>
<details><summary>Ulnar nabzı buldunuz. Enjeksiyonu aynı kesitte mi yaparsınız?</summary><p>Nabız, arteri ve yanındaki siniri bulmak için başlangıç işaretidir. [[K7 s. 1899]] Siniri kısa eksende görüntüledikten sonra probu proksimale taşıyın ve iki yapının artık doğrudan komşu olmadığı düzeyi seçin. [[K7 s. 1899]] Böylece siniri çevreleyecek enjeksiyon için arterden ayrı bir hedef elde edilir ve kazara damar içine girme riski azaltılabilir. [[K7 s. 1899]]</p></details>
<p>Radyal sinir proksimalde distal kolda spiral oluktan çıkarken, distalde ise önkolun distalinde yüzeyel dal radyal artere paralel giderken ultrasonla bloke edilebilir. [[K7 s. 1902]] Bir diğer seçenek başparmak ve işaret parmağı tabanlarının proksimalinde, el sırtının cilt altı dokusuna alan bloğu yapmaktır. [[K7 s. 1902–1903]]</p>
<a href="#/dersler/anatomi/04c">Brakiyal pleksus dalları ve üst ekstremite segmental innervasyonu</a></section>
<section class="wrap blk ders-sec" id="kl23c-tamamla"><h2>Bloktan sonra hangi alan duyarlı kaldı?</h2>
<p class="intro">Lateral önkol, tek bir parmak ve üst kolun mediyalindeki turnike alanı için birbirinden farklı hedefler gerekir. [[K7 s. 1903–1905]]</p>
${kl23cYol('tamamlama','Aksiller bloktan kaçan dallar: açık kalan alanı seçin','Proksimal kolun şematik enine kesiti (ön yüz üstte, mediyal sağda): sarı perivasküler bulut aksiller bloğu, kırmızı halka duyarlı kalan siniri, yeşil alan kurtarma bloğunu gösterir. Kaynak: K7 Şekil 46–21, 46–33–46–36. [[K7 s. 1892]] [[K7 s. 1903–1906]]')}
<h3>Lateral önkol ve bilek</h3>
<p>Muskülokütanöz sinir lateral kordun terminal dalıdır ve pleksustan ayrılan büyük sinirler arasında en proksimalde çıkanıdır. [[K7 s. 1903]] Korakobrakiyalis ve bisepsi innerve ettikten sonra lateral antebrakiyal kutanöz sinir olarak sonlanır. [[K7 s. 1903]]</p>
<p>Ultrason eşliğinde aksiller bloktan sonra iğne laterale çevrilir. [[K7 s. 1903]] Hedef, korakobrakiyalisin başları arasında veya korakobrakiyalis ile biseps brakii arasında olabilir. [[K7 s. 1903]] İğne sinire yaklaştırıldıktan sonra çevresine 4–8 mL lokal anestezik verilir. [[K7 s. 1903]]</p>
<h3>Elde duyu muayenesinden hedefe</h3>
<p>Duyarlı parmağın hangi yüzünün cerrahi alana girdiğini belirleyin. [[K7 s. 1895]] [[K7 s. 1900]] Aynı parmağın palmar ve dorsal yüzlerinde farklı terminal sinirlerin duyu alanlarıyla karşılaşırsınız. [[K7 s. 1895]] [[K7 s. 1900]]</p>
${kl23cYol('kurtarma','Cerrahi alana göre hedef: distal önkol ve parmak tabanı kesiti','Distal önkolun (bilek proksimali) ve parmak tabanının şematik enine kesiti; önkolda palmar, parmakta dorsal yüz üstte; R radyal, U ulnar taraf. Kaynak: K7 Şekil 46–25, 46–28, 46–31, 46–34. [[K7 s. 1895–1904]]')}
<div class="viz kl23c-resim"><div class="viz-head">Elin terminal sinir duyu alanları</div><div data-viz="kl23c_duyu"></div><p class="viz-cap">Mediyan, ulnar ve yüzeyel radyal dağılım (avuç ve el sırtı). [[K7 s. 1895–1903]]</p></div>
<h3>Parmak tabanı</h3>
${kl23cResim('parmak')}
<p>Seçilen parmağın tabanında mediyal ve lateral taraftan ince bir iğneyle girilir ve 2–3 mL lokal anestezik enjekte edilir. [[K7 s. 1904]]</p>
<div class="note"><b>Epinefrin kararı.</b> Lokal anesteziğe eklenen epinefrin parmağa giden kan akımını azaltır. [[K7 s. 1904]] Kitap, lidokain veya diğer modern lokal anesteziklerle birlikte epinefrin kullanımı sonrasında bildirilmiş nekroz olgusu olmadığını belirtir. [[K7 s. 1904]] Yine de epinefrin eklemeyi yalnız turnike gereksinimini ortadan kaldırmaya yönelik cerrahi bir karar olarak ele almayı ihtiyatlı bulur. [[K7 s. 1904]]</div>
<h3>Üst kolda turnike alanı</h3>
${kl23cResim('pozisyon')}
<p>Uyanık hastada rejyonal anesteziyle üst ekstremite cerrahisi yapılırken turnike sıklıkla proksimal kolun mediyal derisini örter. [[K7 s. 1905]] Bu nedenle brakiyal pleksus bloğuna sıklıkla interkostobrakiyal blok eklenir. [[K7 s. 1905]] Hasta sırtüstü yatırılır, kol abdüksiyon ve dış rotasyona alınır. [[K7 s. 1905]]</p>
<p>Deltoid çıkıntıdan başlayıp arkaya ilerleyerek kolun mediyal yüzünün en arka kısmına uzanan bir hat boyunca 5 mL lokal anestezikle alan bloğu yapılır. [[K7 s. 1905]]</p></section>
<section class="wrap blk ders-sec" id="kl23c-ivra"><h2>Bier bloğunda hazırlık ve enjeksiyon</h2>
<p class="intro">Adını Augustus Karl Gustav Bier’den alan intravenöz rejyonal anestezi (IVRA), ekstremitenin nispeten kısa süreli (45–60 dakika) yüzeyel girişimlerinde cerrahi anestezi sağlayabilir. [[K7 s. 1906]]</p>
${kl23cResim('bier')}
<p>Karpal tünel gevşetme bu kullanımın bir örneğidir. [[K7 s. 1906]] İntravenöz kateter genellikle el veya ayak sırtına yerleştirilir. [[K7 s. 1906]] Çift pnömatik turnike üst ekstremitede önkola veya kola, alt ekstremitede diz altına veya uyluğa takılabilir. [[K7 s. 1906]]</p>
${kl23cYol('hazirlik','Venöz yatak: kaldırma, Esmarch, proksimal manşet ve lidokain','Ekstremitenin şematik boyuna görünümü: venöz yatak, Esmarch bandajı, manometreli çift pnömatik manşet ve el sırtındaki kanül; sol uç kalbe bakar. Kaynak: K7 Şekil 46–37. [[K7 s. 1906–1907]]')}
<details><summary>Bandaj ile turnikenin görevlerini nasıl ayırırsınız?</summary><p>El sırtındaki kateter ilaç vermek için hazırken Esmarch bandajı ekstremitedeki kanı proksimale doğru uzaklaştırır. [[K7 s. 1906]] Proksimal manşet şişirilince bandajın görevi biter ve bandaj enjeksiyondan önce çıkarılır. [[K7 s. 1906]] Distal manşetin devreye girdiği an ise daha sonradır, genellikle proksimal turnikeye bağlı ağrı ortaya çıktığında kullanılır. [[K7 s. 1907]]</p></details>
<h3>Turnike düzeyine göre hacim</h3>
<p>Kitabın %0,5 lidokain için verdiği hacimler turnikenin seviyesine göre değişir. [[K7 s. 1906]]</p>
<table class="tbl"><thead><tr><th>Turnike düzeyi</th><th>Lidokain hacmi</th></tr></thead><tbody>
<tr><td>Önkol veya ayak bileği</td><td>30–40 mL [[K7 s. 1906]]</td></tr>
<tr><td>Kol veya diz altı</td><td>50 mL [[K7 s. 1906]]</td></tr>
<tr><td>Uyluk</td><td>100 mL [[K7 s. 1906]]</td></tr></tbody></table>
<div class="note"><b>İlaç seçimi.</b> IVRA’da hemen her zaman lidokain kullanılır. [[K7 s. 1907]] Kardiyak toksisite olasılığı nedeniyle bupivakain ve ropivakain kesin kontrendikedir. [[K7 s. 1907]]</div></section>
<section class="wrap blk ders-sec" id="kl23c-sure"><h2>Turnike ağrısı başladığında manşet nasıl değiştirilir?</h2>
<p class="intro">Distal manşeti anestezi gelişmiş alanda şişirmek proksimal manşetin indirilmesine ve hastanın turnikeyi bir süre daha tolere etmesine olanak verir. [[K7 s. 1907]]</p>
${kl23cYol('zaman','Enjeksiyondan turnikenin indirilmesine: iki manşetin zaman çizelgesi','Süreler kitaptandır; şekil en kısa şişik kalma süresi için 15–20 dk aralığının üst ucunu (20 dk) kullanır. [[K7 s. 1907]]')}
<p>Anestezinin yerleşme süresi, turnike ağrısının olağan başlangıcı ve manşetin güvenlik amacıyla şişik tutulduğu en kısa toplam süre farklı klinik sorulara yanıt verir. [[K7 s. 1907]] Cerrahinin bitmesi tek başına turnikeyi indirmek için yeterli değildir. [[K7 s. 1907]]</p></section>
<section class="wrap blk ders-sec" id="kl23c-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl23c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23c-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl23c-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><b>Açılış sorusu</b><p>Karpal tünel gevşetme için Bier bloğunu nasıl hazırlarsınız? [[K7 s. 1906]] Turnike ağrısı başladığında ve cerrahi beklenenden erken bittiğinde manşetleri nasıl yönetirsiniz? [[K7 s. 1907]]</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>El sırtındaki kateteri ve çift pnömatik turnikenin yerini gösterin. [[K7 s. 1906]] Ekstremiteyi kaldırın, Esmarch bandajını distalden proksimale sarın, proksimal manşeti şişirip bandajı çıkarın. [[K7 s. 1906]]</li>
<li>Önkol turnikesi için 30–40 mL, üst kol turnikesi için 50 mL %0,5 lidokaini 2–3 dakikada verip kateteri çıkarın. [[K7 s. 1906]] Anestezi genellikle 5–10 dakikada yerleşir. [[K7 s. 1907]]</li>
<li>Ağrı genellikle 20–30 dakikada gelişir. [[K7 s. 1907]] Önce distal manşeti şişirin, ardından proksimal manşeti indirin. [[K7 s. 1907]]</li>
<li>Çok kısa girişimlerde bile hızlı sistemik bolusu önlemek için toplam en az 15–20 dakika şişik kalma süresini gözetin ve turnikeyi yavaş indirin. [[K7 s. 1907]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> El sırtındaki kateteri ve iki manşeti çizin. [[K7 s. 1906]] Ağrı başlayınca hangi manşetin önce şişeceğini ve neden tolere edilebildiğini çiziminiz üzerinden anlatın. [[K7 s. 1907]]</div>
<h3>Ek sorular</h3><ul><li>Ekstremitenin kanı yeterince boşaltılmazsa hangi iki süreç aksar? [[K7 s. 1906]]</li><li>IVRA için hangi iki lokal anestezik kesin kontrendikedir ve neden? [[K7 s. 1907]]</li><li>Pleksus bloğundan sonra üst kolun mediyalinde turnike alanı duyarlı kalırsa hangi siniri düşünürsünüz? [[K7 s. 1905]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl23c-ozet"><h2>Özet</h2><ul class="ozet">
<li>Supraskapüler sinire omohiyoidin derininden veya supraspinöz fossadan ulaşılabilir. [[K7 s. 1893]]</li>
<li>Ultrasonda tendon sinirden proksimale taramayla ayrılır, ulnar sinir ise arterden uzaklaştığı düzeye kadar izlenir. [[K7 s. 1896]] [[K7 s. 1899]] Radyal sinirin “yılan gözleri” görünümü lateral epikondilin 2–3 cm distalinde aranır. [[K7 s. 1902]]</li>
<li>Lateral önkol ve bilek için muskülokütanöz, tek parmak için dijital, proksimal kolun mediyal derisi için interkostobrakiyal blok düşünülür. [[K7 s. 1903–1905]]</li>
<li>Bier bloğunda kan boşaltılır ve proksimal manşet şişirilir, ardından lidokain verilir. [[K7 s. 1906]] Turnike ağrısında önce distal manşet şişirilir. [[K7 s. 1907]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23c"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/23b">← Brakiyal pleksus blokları (interskalen, supraklaviküler, infraklaviküler, aksiller)</a><a href="#/dersler/klinik/23d">Sonraki: Lomber pleksus, femoral, fasya iliaka ve lateral femoral kutanöz sinir blokları →</a></nav></section>`
};
