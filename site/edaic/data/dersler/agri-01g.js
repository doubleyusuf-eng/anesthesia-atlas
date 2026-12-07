VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01g-1'] = {
  no: 1, kok: 'Faset, sakral kök ve pudendal sinir', kagit: 'Paper B · Ağrı', kaynak: '[[K7 s. 2056–2061]]',
  onermeler: [
    { t: 'Bir faset ekleminin duyusu yalnız tek spinal sinirden gelir.', d: false, n: 'Ekleme en az iki komşu spinal sinirin medial dalları ulaşır. [[K7 s. 2056]]' },
    { t: 'Faset içine verilecek toplam hacmin ideal olarak 1 mL altında tutulması önerilir.', d: true, n: 'Hacim sınırının amacı küçük eklem kapsülünü yırtmamaktır. [[K7 s. 2058]]' },
    { t: 'S5 ve koksigeal sinirler sakral hiatustan çıkar.', d: true, n: 'Bu sinirler hiatusta yapılan enjeksiyonla bloke edilebilir. [[K7 s. 2059]]' },
    { t: 'Pudendal sinir sakrospinöz ve sakrotüberöz bağların yüzeyinden geçer.', d: false, n: 'Sinir perineye bu iki bağın arasından ulaşır. [[K7 s. 2060]]' },
    { t: 'Pudendal blok sırasında siyatik sinir de istemeden bloke edilebilir.', d: true, n: 'Olası komplikasyonlar siyatik blok ve damar içi enjeksiyondur. [[K7 s. 2061]]' }
  ]
};
VERI.sorular['ag01g-2'] = {
  no: 2, kok: 'Sempatik blok yanıtını yorumlama', kagit: 'Paper B · Ağrı', kaynak: '[[K7 s. 2062–2065]]',
  onermeler: [
    { t: 'İzole sempatik blok bölgesinde somatik duyu korunur.', d: true, n: 'Deri kan akımı ve sıcaklığı artarken somatik duyu değişmez. [[K7 s. 2062]]' },
    { t: 'Kuntz sinirleri stellat blokla her zaman bloke edilir.', d: false, n: 'T2–T3 kökenli bu lifler aksillada pleksusa katılır ve stellat bloktan kaçabilir. [[K7 s. 2062]]' },
    { t: 'Ultrasonla stellat blokta vertebral arter ponksiyonundan kaçınmak için C7 tercih edilir.', d: false, n: 'Kitap bu nedenle C6 düzeyini tercih eder. [[K7 s. 2064]]' },
    { t: 'Stellat bloktan sonra aynı tarafta pitoz ve miyoz görülebilir.', d: true, n: 'Her iki bulgu da Horner sendromunun parçasıdır. [[K7 s. 2064]]' },
    { t: 'Splanknik radyofrekans ablasyonda iki tarafın aynı gün yapılması önerilir.', d: false, n: 'Pnömotoraks riski nedeniyle diğer tarafın farklı bir günde yapılması önerilir. [[K7 s. 2065]]' }
  ]
};
VERI.sorular['ag01g-3'] = {
  no: 3, kok: 'Abdominal ve pelvik hedefler', kagit: 'Paper B · Ağrı', kaynak: '[[K7 s. 2065–2070]]',
  onermeler: [
    { t: 'Çölyak blok sonrası postüral hipotansiyon visseral vazodilatasyonla ilişkilidir.', d: true, n: 'Visseral sempatik tonusun kaybı vazodilatasyona ve ortostatik yakınmalara yol açabilir. [[K7 s. 2066]]' },
    { t: 'Lomber sempatik blok sırasında genitofemoral sinir de etkilenebilir.', d: true, n: 'Lomber pleksusa yayılım özellikle genitofemoral siniri bloke edebilir. [[K7 s. 2068]]' },
    { t: 'Superior hipogastrik pleksusa transdiskal yaklaşım diskit riski taşır.', d: true, n: 'Diskit, diski geçen yaklaşımın özgül riskidir. [[K7 s. 2069]]' },
    { t: 'Ganglion impar koksiksin arkasında bulunur.', d: false, n: 'En kaudal sempatik gangliyonların birleştiği yer genellikle koksiksin hemen önünde, orta hattadır. [[K7 s. 2069]]' },
    { t: 'Ganglion impar için anokoksigeal bağdan geçmek rektal perforasyon riskini artırır.', d: true, n: 'Kitap bu alternatif yolun rektum açısından daha riskli olduğunu belirtir. [[K7 s. 2070]]' }
  ]
};

// Seçili yolun açıklaması şemaya aktarılır. JavaScript kurulmadan önce yolların tümü okunabilir.
const AG01G_YOL = {
  faset: [
    ['Medial dal', 'Medial dal', 'Kemik oluğu', 'Medial dal, alttaki transvers çıkıntının üst kenarını aşarak çıkıntının kökü ile üst artiküler çıkıntı arasındaki olukta seyreder. [[K7 s. 2056]]'],
    ['Eklem içi', 'Eklem aralığı', 'Kapsül içinde', 'Yüzüstü pozisyonda oblik floroskopi eklem aralığını gösterir; lokal anestezikten önce radyoopak kontrast verilerek iğnenin eklem içindeki yeri doğrulanabilir. [[K7 s. 2058]]'],
    ['Tanısal yanıt', 'Ağrı azalır', 'Ablasyon adayı', 'Tanısal medial dal bloğuyla ağrı kontrolü iyileşirse radyofrekans ablasyon düşünülebilir; öncesinde ikinci bir doğrulama bloğunun gerekliliği tartışmalıdır. [[K7 s. 2059]]']
  ],
  tonus: [
    ['Deri', 'Tonus kaybı', 'Isınma', 'İzole sempatik blokta deri kan akımı ve deri sıcaklığı artarken aynı bölgenin somatik duyusu korunur. [[K7 s. 2062]]'],
    ['İletkenlik', 'Ağrılı uyaran', 'Refleks kaybı', 'Ağrılı uyarana karşı normal deri iletkenliği yanıtının, yani sempatogalvanik refleksin kaybı sempatik bloğu destekler. [[K7 s. 2062]]'],
    ['Terleme', 'Ağrılı uyaran', 'Ter yanıtı kayıp', 'Uyarandan sonra terleme yanıtının kaybı ninhidrin, kobalt mavisi ya da nişasta testiyle araştırılabilir. [[K7 s. 2062]]']
  ],
  stellat: [
    ['Paratrakeal', 'Kemik teması', 'Geri çekilme', 'İğne transvers çıkıntıya değdiğinde 2–3 mm geri çekilir; iki düzlemde aspirasyondan sonra 1 mL test dozu verilir. [[K7 s. 2063]]'],
    ['Ultrason', 'Negatif aspirasyon', 'Planda yayılım', 'Aspirasyon negatifse 1 mL lokal anestezikle damar içi veya subaraknoid enjeksiyon olasılığı ve beklenen planda yayılım kontrol edilir; ardından 4–5 mL daha verilebilir. [[K7 s. 2064]]'],
    ['Klinik yanıt', 'Aynı taraf', 'Kol ısınır', 'İğne doğru yerdeyse genellikle kısa sürede aynı taraf kolda deri sıcaklığı artar ve Horner sendromu belirir. [[K7 s. 2064]]']
  ],
  toraks: [
    ['Torakal zincir', 'Torakal gangliyon', 'Pnömotoraks riski', 'Gangliyonlar vertebra cisimlerinin hemen lateralinde ve spinal sinir köklerinin önündedir; belirgin pnömotoraks riski nedeniyle bu blok genellikle kullanılmaz. [[K7 s. 2064]]'],
    ['Splanknik sinir', 'Alt yedi gangliyon', 'Çölyak gangliyonlar', 'Her iki yanda alt yedi torakal sempatik gangliyondan çıkan büyük, küçük ve en küçük splanknik sinirler vertebra cisimleri boyunca aşağıya, çölyak gangliyonlara uzanır. [[K7 s. 2064]]'],
    ['Ağrı azalırsa', 'İlk blokta yarar', 'Daha uzun analjezi?', 'İlk bloğa yanıt veren hastada T11 ve T12 düzeylerinde splanknik radyofrekans ablasyon daha uzun analjezi sağlayabilir. [[K7 s. 2065]]']
  ],
  colyak: [
    ['Lateral grafi', 'L1 cismi', 'Cismin önü', 'İğne on ikinci kostanın alt kenarından geçer; lateral grafide uç L1 vertebra cisminin önünde görülmelidir. [[K7 s. 2065]]'],
    ['Ön-arka grafi', 'L1 izdüşümü', 'Orta hatta yakın', 'Ön-arka görüntüde uç aynı vertebra cisminin üzerine düşmeli ve orta hatta yakın olmalıdır. [[K7 s. 2065]]'],
    ['BT kesiti', 'İki arter arası', 'Aortun ön-yanı', 'Bilgisayarlı tomografiyle yönlendirmede uç, çölyak arter ile superior mezenterik arter arasındaki düzeyde aortun anterolateralinde yer almalıdır. [[K7 s. 2065]]']
  ],
  yayilim: [
    ['Dural kılıf', 'Subaraknoid alan', 'Subaraknoid blok', 'Medial dal girişiminde enjeksiyon dural kılıfın içine yapılırsa ilaç subaraknoid alana ulaşır; ortaya çıkan blok faset ekleminin tanısal yanıtını değerlendirmek için amaçlanan etki değildir. [[K7 s. 2058]]'],
    ['Spinal kök', 'Aynı düzey', 'Motor ve duyu bloğu', 'İşlemden sonra aynı spinal düzeyde hem motor hem duyusal blok varsa enjeksiyonun sinir köküne yakın yapılmış olmasını düşünün. [[K7 s. 2058]]'],
    ['Eklem kapsülü', 'Hacim artışı', 'Kapsül yırtılması', 'Eklem boşluğunun normal hacmi küçüktür; doğru yerdeki bir eklem içi enjeksiyonda bile hacim arttığında kapsül yırtılabilir. [[K7 s. 2058]]']
  ],
  celyanetki: [
    ['Baş dönmesi', 'Sempatik blok', 'Vazodilatasyon', 'Ayağa kalkınca ortaya çıkan baş dönmesi veya senkop postüral hipotansiyonu düşündürür; bu nedenle çölyak bloktan önce intravenöz sıvıyla yeterli hidrasyon sağlanır. [[K7 s. 2066]]'],
    ['İshal', 'Parasempatik etki', 'Motilite artışı', 'Bağırsak yakınmasını yorumlarken sempatik zincir bloke edildiğinde parasempatik etkinliğin görece karşılıksız kalabileceğini hatırlayın; bu denge değişikliği motilite artışına ve ishale yol açabilir. [[K7 s. 2066]]'],
    ['Parapleji', 'Arter etkilenmesi', 'Spazm veya hasar', 'Çölyak blok sonrası nadir görülen parapleji için kitapta belirtilen mekanizma, Adamkiewicz arterinin spazmı ya da bu arterin doğrudan yaralanmasıdır. [[K7 s. 2066]]']
  ],
  hipogastrik: [
    ['Giriş', 'L4–L5 aralığı', 'Yaklaşık 7 cm lateral', 'Önce yüzüstü hastada giriş düzeyini belirleyin: 15 cm uzunluğundaki iğne L4–L5 aralığının yaklaşık 7 cm lateralinden girer. [[K7 s. 2069]]'],
    ['Yön', 'L5 transvers çıkıntısı', 'Mediale ve kaudale', 'İğnenin yönünü floroskopi ya da ultrasonla izleyin; L5 transvers çıkıntısının yanından geçerek L5–S1 diskinin önüne ulaşılır. [[K7 s. 2069]]'],
    ['Doğrulama', 'Retroperitoneal alan', 'Kontrastla doğrulama', 'Ön-arka görüntüde uç ile vertebra cisimleri arasındaki mesafe 1 cm içinde olmalıdır; floroskopide kontrastla retroperitoneal yerleşim görülür. [[K7 s. 2069]]'],
    ['Enjeksiyon', 'Konum doğrulandı', '8–10 mL', 'Konum doğrulandıktan sonra 8–10 mL lokal anestezik enjekte edilir; alternatif olarak seçilebilen transdiskal yolun ayrıca diskit riski vardır. [[K7 s. 2069]]']
  ],
  pelvis: [
    ['Lomber zincir', 'Pelvis veya bacak', 'Lomber sempatik', 'Pelvis veya alt ekstremitedeki ağrılı durumlarda ve periferik damar hastalığı olan bazı hastalarda lomber sempatik blok düşünülebilir. [[K7 s. 2067]]'],
    ['Pelvik visseralar', 'Epidurale yanıtsız', 'Üst hipogastrik', 'Lomber ya da kaudal epidural blokla geçmeyen pelvik ağrıda, alt omuriliği atlayan visseral duyu lifleri superior hipogastrik pleksusta hedeflenebilir. [[K7 s. 2068]]'],
    ['Perine', 'Visseral ağrı', 'Ganglion impar', 'Perinedeki visseral ağrı veya sempatik etkinlikle sürdürülen ağrı ganglion impar bloğuna yanıt verir. [[K7 s. 2069]]']
  ]
};
const AG01G_RESIM = {
  faset: {
    resim:'img/agri/01g-faset.webp',
    baslik:'Lomber medial dalın kemik hedefi', boy:683,
    giris:'Medial dalı hedefleyen iğne, transvers çıkıntının kökü ile üst artiküler çıkıntının birleştiği yere yönelir. [[K7 s. 2056–2057]]',
    noktalar:[
      [810,340,'Transvers çıkıntı','Medial dal, altta kalan vertebranın transvers çıkıntısının üst kenarını aşar. [[K7 s. 2056]]'],
      [619,230,'Üst artiküler çıkıntı','Üst artiküler çıkıntı ile transvers çıkıntının kökü arasında medial dalın izlediği kemik oluk bulunur. [[K7 s. 2056]]'],
      [658,313,'İğne ucunun hedefi','Medial dal bloğu için iğne öne, iki çıkıntının birleşimine ilerletilir. [[K7 s. 2057]]'],
      [462,547,'Spinöz çıkıntı','Orta hattaki bu çıkıntı seçilen lomber düzeyde giriş yeri için referanstır; iğne 3–4 cm lateralden girer. [[K7 s. 2057]]']
    ]
  },
  sakrum: {
    resim:'img/agri/01g-sakrum.webp',
    baslik:'Sakrumun arka yüzü', boy:1121,
    giris:'Posterior sakral foramenlere girişle sakral kökler, hiatus düzeyinde enjeksiyonla S5 ve koksigeal sinirler hedeflenebilir. [[K7 s. 2059]]',
    noktalar:[
      [356,274,'İlk posterior sakral foramen','S1 kökü bloğu bu kökün bel ağrısındaki rolünü araştırmak için kullanılabilir. [[K7 s. 2059]]'],
      [508,797,'Sakral hiatus','Sakral kanalın en altındaki bu açıklıktan S5 ve koksigeal sinirler çıkar. [[K7 s. 2059]]'],
      [590,844,'Sakral boynuz','Foramenlerin aranacağı hat aynı taraf sakral boynuzunun 1,5 cm lateralinden geçer. [[K7 s. 2059]]'],
      [506,975,'Koksiks','Ganglion impar genellikle koksiksin hemen önünde, orta hatta yer alır. [[K7 s. 2069]]']
    ]
  },
  litotomi: {
    resim:'img/agri/01g-litotomi.webp',
    baslik:'Pudendal blok için litotomi', boy:512,
    giris:'Pudendal sinire transperineal yaklaşım genellikle litotomide, posterior yaklaşım ise yüzüstü pozisyonda uygulanır. [[K7 s. 2060]]',
    noktalar:[
      [302,148,'Gövde pozisyonu','Transperineal giriş için burada gösterilen litotomi pozisyonu kullanılır. [[K7 s. 2060]]'],
      [499,197,'Pelvis','Bu yaklaşımda palpe edilen kemik işareti iskial spinadır; iğne sakrospinöz bağın tutunma yerinde spinanın hemen arkasını hedefler. [[K7 s. 2060]]']
    ]
  }
};
function ag01gOkuma(ad) {
  const resim = AG01G_RESIM[ad === 'fasetkemik' ? 'faset' : ad];
  if (ad !== 'faset' && resim) return [resim.giris, ...resim.noktalar.map(n => n[3])];
  return AG01G_YOL[ad].map(y => y[3]);
}
const ag01gSekil = (ad, baslik) => {
  const okumalar = ag01gOkuma(ad);
  const liste = AG01G_YOL[ad] ? '<ul>' + okumalar.map(m => '<li>' + m + '</li>').join('') + '</ul>' : '';
  const yedek = liste ? '' : okumalar.map(m => '<p>' + m + '</p>').join('');
  return liste + `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="ag01g_${ad}">${yedek}</div><p class="viz-cap" aria-live="polite"></p></div>`;
};
const AG01G_NAV = [
  ['faset','Faset'], ['sakral','Transsakral'], ['pudendal','Pudendal'], ['tonus','Sempatik yanıt'],
  ['stellat','Stellat'], ['toraks','Torakal ve splanknik'], ['colyak','Çölyak'], ['pelvis','Pelvik hedefler'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
SAYFALAR['dersler/agri/01g'] = {
  grup: 'dersler', eyebrow: 'Ağrı · Bölüm 1 · Ders 01g',
  baslik: 'Medial dal, transsakral, pudendal ve sempatik bloklar',
  lede: 'Perine ağrısında hangi bulgu pudendal sinire, hangi ağrı tipi ganglion impara yöneltir? Sempatik bloğun etkisini somatik duyuyu da inceleyerek nasıl sınarsınız?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${AG01G_NAV.map(([id,ad]) => '<button type="button" data-scroll="ag01g-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="ag01g-faset">
<h2>Faset eklemi mi, medial dal mı?</h2>
<p class="intro">Bel ağrısında tanısal blok, lomber faset (zigapofizer) eklem hastalığının ağrıya ne ölçüde katkıda bulunduğunu değerlendirmeye yardım eder. [[K7 s. 2055]]</p>
${ag01gSekil('faset','Bir faset eklemine ulaşan iki medial dal')}
<p>Servikal, torakal ve lomber faset eklemlerine tanısal ve olası tedavi amaçlı enjeksiyon yapılabilir. [[K7 s. 2055]] Her eklem, üstündeki ve altındaki spinal sinirlerin primer arka dallarından ayrılan medial dallarla, yani en az iki komşu sinirden innerve olur. [[K7 s. 2056]]</p>
<ul>
<li><b>Lomber medial dal.</b> Floroskopi altında hasta yüzüstü yatırılır; arkadan öne projeksiyon lomber omurganın görülmesini kolaylaştırır. [[K7 s. 2056–2057]] Seçilen düzeyde 10 cm uzunluğunda 22 G iğne spinöz çıkıntının 3–4 cm lateralinden girilerek öne, transvers çıkıntıyla üst artiküler çıkıntının birleşimine yöneltilir. [[K7 s. 2057]] Kemik hedefin ilişkileri arkadan ve 30° oblik arkadan görünümde karşılaştırılabilir. [[K7 s. 2056]] Kitaptaki sol lomber medial dal bloğu oblik floroskopik görünümde gösterilir. [[K7 s. 2058]]</li>
<li><b>Servikal medial dal.</b> Servikal işlemlerde lateral pozisyon da kullanılabilir. [[K7 s. 2056]] Ön-arka görüntüye ek olarak lateral görüntüde C4, C5 ve C6 artiküler sütunlarının bel veren, yamuk biçimli silueti seçilir; spinal iğneler her düzeyde medial dala temas edecek şekilde ilerletilebilir. [[K7 s. 2058]]</li>
<li><b>Eklem içi enjeksiyon.</b> Lokal anesteziğe sıklıkla kortikosteroid eklenir; tek başına lokal anestezik de kullanılabilir. [[K7 s. 2055]] [[K7 s. 2058]] Küçük eklem kapsülünün yırtılmasını önlemek için toplam hacim ideal olarak 1 mL’nin altında tutulur. [[K7 s. 2058]]</li>
<li><b>İstenmeyen yayılım.</b> Dural kılıf içine enjeksiyon subaraknoid blok yaparken spinal sinir kökü yakınındaki enjeksiyon o seviyede hem motor hem duyusal blok oluşturur. [[K7 s. 2058]]</li>
<li><b>Ablasyon çevresinde steroid.</b> İşlem sonrası nörit olasılığını teorik olarak azaltmak için ablasyondan önce veya sonra steroid enjeksiyonu düşünülebilir. [[K7 s. 2059]]</li>
</ul>
${ag01gSekil('fasetkemik','Lomber vertebrada iğne ucunu bulun')}
${ag01gSekil('yayilim','Eklem içi hacim ve kapsül gerilimi')}
</section>
<section class="wrap blk ders-sec" id="ag01g-sakral">
<h2>Transsakral blokta hangi çıkış aranır?</h2>
<p class="intro">Transsakral blok pelvik ve perineal ağrının tanı ve tedavisinde kullanılabilir; S1 kökünü ayrı bloke etmek bu kökün bel ağrısına katkısını değerlendirmeye yardım eder. [[K7 s. 2059]]</p>
${ag01gSekil('sakrum','Posterior sakral foramenler ve hiatus')}
<p>Sakral kanaldan beş çift sakral spinal sinir ile bir çift koksigeal sinir aşağı iner; her sinir kendi düzeyindeki açıklıktan çıkar. [[K7 s. 2059]] S5 ve koksigeal sinirlerin ortak çıkış yolu sakral hiatustur ve bu sinirler hiatusta enjeksiyonla bloke edilebilir. [[K7 s. 2059]]</p>
<ol><li>Yüzüstü hastada aynı tarafın posterior superior iliyak spinasını ve sakral boynuzunu referans alın. [[K7 s. 2059]]</li>
<li>İlk referansın 1,5 cm medialinden ve ikincinin 1,5 cm lateralinden geçen hayalî hat boyunca foraminaları iğneyle belirleyin. [[K7 s. 2059]]</li>
<li>S1 kökü bu hat üzerinde genellikle posterior superior iliyak spina düzeyinin 1,5 cm yukarısındadır. [[K7 s. 2059]] İğnenin posterior sakral foramene girmesi gerekir ve bu giriş genellikle parestezi oluşturur. [[K7 s. 2059]]</li></ol>
<p><b>Risk.</b> Sinir hasarı ve damar içi enjeksiyon seyrektir. [[K7 s. 2060]]</p>
<details class="ag01g-yokla"><summary>S1 için tarif edilen üç mesafe aynı yönde mi ölçülür?</summary><p>Önce arama hattını kurun: bir uçta iliyak spinanın medialine, diğerinde sakral boynuzun lateraline gidilir. [[K7 s. 2059]] Üçüncü ölçüm bu hat üzerinde yukarıya doğrudur; S1 kökünün düzeyi genellikle iliyak spina hizasının 1,5 cm üstüne düşer. [[K7 s. 2059]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01g-pudendal">
<h2>Perineal somatik duyu ve pudendal sinir</h2>
<p class="intro">Perinenin somatosensöriyel ağrısını değerlendirirken hedef pudendal sinirdir; S2–S4 kökenli bu sinir sakrospinöz ve sakrotüberöz bağların arasından perineye ulaşır. [[K7 s. 2060]]</p>
${ag01gSekil('litotomi','Transperineal yaklaşımda hasta pozisyonu')}
<ul><li><b>Transperineal yol.</b> Genellikle litotomi pozisyonunda uygulanır; iskial spina rektal ya da vajinal palpasyonla bulunabilir. [[K7 s. 2060]] Anestezik, sakrospinöz bağın tutunma yerinde iskial spinanın hemen arkasına perkütan olarak enjekte edilir. [[K7 s. 2060]]</li>
<li><b>Posterior yol.</b> Alternatif olarak hasta yüzüstü yatırılır ve 22 G iğne iskial spinanın tabanına yöneltilir. [[K7 s. 2060–2061]]</li>
<li><b>Hastaya açıklama.</b> Genital bölgede işlem sonrasında birkaç saat sürebilen uyuşma olabileceği anlatılır. [[K7 s. 2061]] İstenmeyen siyatik sinir bloğu ve damar içi enjeksiyon olası komplikasyonlardır. [[K7 s. 2061]]</li></ul>
<details class="ag01g-yokla"><summary>Perinedeki ağrının niteliği hedefi nasıl değiştirir?</summary><p>Pudendal blokla değerlendirilen sorun perinenin somatosensöriyel ağrısıdır ve hedef iskial spinayla ilişkili bir periferik sinirdir. [[K7 s. 2060]] Aynı bölgede ağrı visseral veya sempatik olarak sürdürülüyorsa hedef daha medialde, koksiksin önündeki ganglion impar olabilir. [[K7 s. 2069]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01g-tonus">
<h2>İzole sempatik blok nasıl anlaşılır?</h2>
<p class="intro">İntratekal, epidural veya paravertebral bloklarla sempatik liflere ulaşılabilir, ancak bu yaklaşımlar genellikle somatik lifleri de etkiler. [[K7 s. 2061]]</p>
${ag01gSekil('tonus','Sempatik tonus ve deride kan akımı')}
<p>Sempatik liflerin seçici bloğu ağrının sürmesinde sempatik sistemin rolünü araştırmaya, kimi hastalarda da uzun süreli rahatlama sağlamaya yarayabilir. [[K7 s. 2061–2062]] Sempatik yolların genel dağılımı için <a href="#/dersler/anatomi/05">Otonom sinir sistemi</a> dersine bakın.</p>
<p><b>Sık endikasyonlar.</b> Refleks sempatik distrofi, visseral ağrı, akut herpetik nevralji, postherpetik ağrı ve periferik damar hastalığı bu gruptadır. [[K7 s. 2062]]</p>
<details class="ag01g-yokla"><summary>Deri sıcaklığı ile somatik duyuyu neden birlikte değerlendirirsiniz?</summary><p>Sıcaklık artışı sempatik tonusun kaybıyla uyumludur; bloğun o bölgede izole sempatik nitelikte olmasını destekleyen eşlikçi bulgu somatik duyunun değişmeden kalmasıdır. [[K7 s. 2062]] İntratekal, epidural ve paravertebral yaklaşımlar ise çoğu zaman her iki lif grubunu birlikte etkiler. [[K7 s. 2061]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01g-stellat">
<h2>Servikotorakal (stellat) blok</h2>
<p class="intro">Baş, boyun, kol ve üst göğüs ağrısında kullanılan stellat blok genellikle bütün servikal gangliyonları ve üst torakal gangliyonları etkiler; daha büyük hacimlerle blok sıklıkla T5’e uzanır. [[K7 s. 2062]]</p>
${ag01gSekil('stellat','Stellat blok sonrası göz bulguları')}
<h3>Kolun sempatik lifleri nereden gelir?</h3>
<p>Baş, boyun ve kolun büyük bölümünün sempatik lifleri dört servikal gangliyondan gelir; en büyüğü olan stellat gangliyon genellikle alt servikal gangliyonla ilk torakal gangliyonun birleşmesinden oluşur. [[K7 s. 2062]] Üstteki beş torakal gangliyon bütün toraks içi organlara, ayrıca T1 üzerinden kolun bir bölümüne sempatik lif verir. [[K7 s. 2062]]</p>
<p>Bazı kişilerde T2–T3’ten ayrı bir yol izleyen Kuntz sinirleri aksillanın üst bölümünde brakiyal pleksusa katılır; stellat blok bu lifleri kaçırabilirken aksiller blok kapsar. [[K7 s. 2062]] Aksiller yaklaşım için <a href="#/dersler/klinik/23b">Brakiyal pleksus blokları</a> dersine bakın.</p>
<p><b>Komşuluklar.</b> Gangliyon, vertebral arterin subklavyen arterden çıktığı yerin arkasında, longus colli kası ve ilk kostanın önündedir. [[K7 s. 2062]] Skalen kasların medialinde, prevertebral fasyanın anterolateralinde bulunur. [[K7 s. 2062]]</p>
<p><b>Diğer kullanımlar.</b> Travma sonrası stres bozukluğu, menopoza bağlı ağır vazomotor belirtiler, üst ekstremitenin vazospastik hastalıkları ve dirençli ventriküler taşikardide de stellat blok uygulanmıştır. [[K7 s. 2062]]</p>
<h3>İğne yolunu ve enjeksiyon hacmini eşleştirin</h3>
<div class="ag01g-kartlar">
<article class="card"><h4>Paratrakeal yol</h4>
<p>En sık paratrakeal yaklaşım kullanılır; oblik veya posterior giriş de mümkündür. [[K7 s. 2063]] Baş ekstansiyondayken sternokleidomastoid kas ve karotis kılıfı serbest elle birlikte yana çekilir. [[K7 s. 2063]]</p>
<p>Giriş kasın medial kenarında, krikoid kıkırdağın hemen altında, C6 transvers çıkıntısı (Chassaignac tüberkülü) ya da C7 (klavikulanın 3–5 cm yukarısı) düzeyindedir. [[K7 s. 2063]] Kitap 4–5 cm uzunluğunda 22 G iğne tarif eder. [[K7 s. 2063]]</p>
<p>Test dozuyla vertebral veya subklavyen artere enjeksiyon ve dural kılıftan subaraknoid alana geçiş araştırılır; lokal anesteziğin toplam hacmi 5–10 mL olabilir. [[K7 s. 2063]] Floroskopi veya ultrason anatomiyi göstererek istenmeyen damar içi enjeksiyon riskini azaltabilir. [[K7 s. 2063]]</p></article>
<article class="card"><h4>Ultrason eşliğinde</h4>
<p>Hasta sırtüstü yatırılır, boyun ekstansiyona alınır ve baş karşı tarafa çevrilir. [[K7 s. 2063]] Lineer prob krikoid üzerinde enine yerleştirilip laterale kaydırılarak C6 tüberkülü, komşu karotis arteri, internal juguler ven ve longus colli birlikte görülür. [[K7 s. 2063]]</p>
<p>4–5 cm’lik 22 G iğne görüntü düzleminde lateralden mediale, tüberkülün medialinde ve prevertebral fasyanın önündeki plana ilerletilir. [[K7 s. 2063–2064]] C7’de vertebral arter ponksiyonu mümkün olduğundan C6 tercih edilir. [[K7 s. 2064]]</p></article></div>
<ul><li><b>Horner bulguları.</b> Blok tarafında pitoz, miyoz, enoftalmi, burun tıkanıklığı ile yüz ve boyunda terleme kaybı görülebilir. [[K7 s. 2064]]</li>
<li><b>Yayılım ve ponksiyon.</b> Damar içi ya da subaraknoid enjeksiyon, epidural anestezi, brakiyal pleksus bloğu, hematom ve pnömotoraks görülebilir; pnömotoraks sıklığı posterior yaklaşımda en yüksek olabilir. [[K7 s. 2064]]</li>
<li><b>Ses kısıklığı ve enfeksiyon.</b> Rekürren laringeal sinirin bloğu ses kısıklığına yol açabilir; özellikle soldan girişte özofagus ponksiyonunu nadiren osteomiyelit veya mediastinit izleyebilir. [[K7 s. 2064]]</li></ul>
<details class="ag01g-yokla"><summary>İki yaklaşımda verilen hacim nasıl okunmalı?</summary><p>Paratrakeal tarifte 1 mL test dozundan söz edilir ve 5–10 mL değeri toplam lokal anestezik hacmini belirtir. [[K7 s. 2063]] Ultrason tarifinde ise negatif aspirasyon sonrasında 1 mL ile beklenen planda yayılım aranır; 4–5 mL bunun ardından verilebilen ek hacimdir. [[K7 s. 2064]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01g-toraks">
<h2>Torakal zincir ve splanknik sinirler</h2>
<p class="intro">Splanknik blok, çölyak pleksus bloğuna göre daha az anestezik gerektirmesi ve lomber sempatik zinciri daha az etkilemesi nedeniyle tercih edilebilir. [[K7 s. 2064]]</p>
${ag01gSekil('toraks','Torakal zincirden çölyak gangliyonlara')}
<ul><li><b>Giriş ve hacim.</b> İğne T11 spinöz çıkıntısının alt ucu hizasında orta hattın 6–7 cm lateralinden girilerek floroskopi altında T12’nin anterolateral yüzüne ilerletilir. [[K7 s. 2065]] Her yana 10 mL lokal anestezik verilir. [[K7 s. 2065]]</li>
<li><b>Plevra ve komşu yapılar.</b> Pnömotorakstan kaçınmak için iğne her zaman vertebra cismiyle temasta tutulur. [[K7 s. 2065]] Hipotansiyon gelişebilir; sağda azigos veni, solda hemiazigos veni ve duktus torasikus yaralanabilir. [[K7 s. 2065]]</li>
<li><b>Sonraki girişim.</b> Ağrı azalırsa rahatlamanın plasebo etkisine bağlı olup olmadığını değerlendirmek için blok tekrarlanabilir. [[K7 s. 2065]] Ablasyonda pnömotoraks riski nedeniyle önce tek tarafın, diğer tarafın ise başka bir gün yapılması önerilir. [[K7 s. 2065]]</li></ul>
<details class="ag01g-yokla"><summary>İki ayrı günde işlem yapılmasının gerekçesi nedir?</summary><p>Tanısal bloğu tekrarlama kararı, rahatlamanın plasebo etkisinden kaynaklanıp kaynaklanmadığını değerlendirmeye yöneliktir. [[K7 s. 2065]] Radyofrekans işlemini taraflara göre farklı günlere ayırma önerisinin gerekçesi ise pnömotoraks riskidir. [[K7 s. 2065]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01g-colyak">
<h2>Çölyak pleksus bloğu</h2>
<p class="intro">Karın içi organlardan kaynaklanan ağrıda, özellikle kansere bağlı visseral ağrıda çölyak pleksus bloğu endikedir. [[K7 s. 2065]]</p>
${ag01gSekil('colyak','Görüntü değişince iğne ucu nerede aranır?')}
<p>Sayıları bir ile beş arasında değişen çölyak gangliyonların biçimi ve konumu da değişkendir. [[K7 s. 2065]] Genellikle L1 cismi düzeyinde, pankreasın arkasında kümelenirler; sağdaki gangliyonlar vena kavanın arkasında, soldakiler aortun hemen lateralindedir. [[K7 s. 2065]]</p>
<p><b>Arkadan yaklaşım.</b> Yüzüstü hastada L1 spinöz çıkıntısının alt kenarı düzeyinde, orta hattın 7–8 cm lateralinden 15 cm uzunluğunda 22 G iğneyle girilir. [[K7 s. 2065]] Her iğne floroskopiyle orta hatta doğru ilerletilir; kitap enjeksiyon için 15–20 mL lokal anestezik tarif eder. [[K7 s. 2065]]</p>
<p><b>Yaklaşım seçenekleri.</b> Arkadan retrokrural, antekrural veya transaortik yollar ve önden yaklaşım kullanılabilir; görüntüleme seçenekleri floroskopi, bilgisayarlı tomografi ve ultrasondur. [[K7 s. 2066]]</p>
<ul><li><b>Ayağa kalkınca baş dönmesi.</b> En sık komplikasyon visseral sempatik blok ve vazodilatasyona bağlı postüral hipotansiyondur. [[K7 s. 2066]] Blok öncesinde yeterli intravenöz sıvı verilir ve ortostatik baş dönmesi ya da senkop riskini azaltacak önlemler alınır. [[K7 s. 2066]]</li>
<li><b>Damar içi enjeksiyon.</b> Vena kavaya enjeksiyonun ağır sistemik reaksiyon oluşturma olasılığı aort içine enjeksiyondan daha yüksektir. [[K7 s. 2066]]</li>
<li><b>Diğer yaralanmalar.</b> Daha seyrek olarak pnömotoraks, retroperitoneal kanama, böbrek veya pankreas yaralanması ve cinsel işlev bozukluğu görülebilir. [[K7 s. 2066]] Adamkiewicz arterinin spazmı veya hasarı nadiren paraplejiye yol açabilir. [[K7 s. 2066]]</li>
<li><b>Bağırsak ve sırt.</b> Sempatik zincir bloğuyla parasempatik etkinlik görece baskın kalabilir; bağırsak hareketleri artabilir ve ishal gelişebilir. [[K7 s. 2066]] Sırt ağrısı da sık bir yan etkidir. [[K7 s. 2066]]</li></ul>
${ag01gSekil('celyanetki','Çölyak blok sonrası bağırsak hareketi')}
</section>
<section class="wrap blk ders-sec" id="ag01g-pelvis">
<h2>Pelviste ağrının kaynağına göre hedef seçimi</h2>
<p class="intro">Lomber zincir pelvik pleksusa sempatik lif verir; superior hipogastrik pleksus pelvik organların visseral duyu liflerini de taşır. [[K7 s. 2067–2068]]</p>
${ag01gSekil('pelvis','Pelvik hedeflerin kemik işaretleri')}
<h3>Lomber sempatik zincir</h3>
<p>Torakal zincirin devamında üç ila beş lomber gangliyon bulunur; bunlar pelvik pleksus ve gangliyonlara lif gönderir. [[K7 s. 2067]] Torakal gangliyonlara göre vertebra cisimlerinin daha anteromedialinde, psoas kası ve fasyasının önündedirler. [[K7 s. 2067]] Zincir sağda genellikle vena kavanın arkasında, solda aortun hemen lateralindedir. [[K7 s. 2067]]</p>
<ul><li><b>Tek iğne tekniği.</b> En sık yüzüstü ya da yan yatan hastada sağ veya sol L3 düzeyinden uygulanır. [[K7 s. 2067]] Spinöz çıkıntının üst kenarı hizasında girilen iğne, orta hatta uzaklığına göre transvers çıkıntının üstünden ya da hemen lateralinden ilerletilir; sıklıkla floroskopi veya ultrason kullanılır. [[K7 s. 2067]]</li>
<li><b>İstenmeyen hedefler.</b> Vena kava, aort veya lomber damarların içine enjeksiyon olabilir; lomber pleksusa yayılım somatik blok, özellikle genitofemoral sinir bloğu yapabilir. [[K7 s. 2068]]</li></ul>
<h3>Superior hipogastrik pleksus</h3>
<p>Serviks, uterus, mesane, prostat veya rektum kanserine bağlı pelvik ağrı bu blok için sıklıkla uygundur; kanser dışı kronik pelvik ağrısı olan bazı kadınlarda da etkili olabilir. [[K7 s. 2068]] Pleksus bu organlardan gelen visseral duyu lifleriyle lomber sempatik zincirden gelen postgangliyonik lifleri birlikte taşır. [[K7 s. 2068]]</p>
<p>Pleksus genellikle L5 cismi düzeyinde, orta hattın biraz solunda ve aort bifurkasyonunun altındadır. [[K7 s. 2068–2069]] Lifler sağ ve sol dallara ayrılıp her iki yanda inferior hipogastrik ve pelvik pleksuslar üzerinden organlara iner; inferior hipogastrik pleksus ayrıca S2–S4’ten pregangliyonik parasempatik lif alır. [[K7 s. 2069]]</p>
${ag01gSekil('hipogastrik','Aort çatallanmasının altında hipogastrik pleksus')}
<p><b>Riskler.</b> Damar içi enjeksiyon ile geçici bağırsak ve mesane işlev bozukluğu görülebilir; alternatif transdiskal yol ayrıca diskit riski taşır. [[K7 s. 2069]]</p>
<h3>Ganglion impar (Walther gangliyonu)</h3>
<p>Sempatik trunkusların en kaudal bölümünde, en alttaki iki pelvik sempatik gangliyon sıklıkla birleşerek koksiksin hemen önünde, orta hatta tek bir gangliyon oluşturur. [[K7 s. 2069]]</p>
<ul><li><b>Sakrokoksigeal yol.</b> Hasta yüzüstü, lateral dekübit veya litotomi pozisyonunda olabilir. [[K7 s. 2070]] 22 G iğne sakrokoksigeal bağ ve rudimenter diskten geçirilerek koksiksin hemen önüne ilerletilir; floroskopi veya ultrason işlemi kolaylaştırabilir. [[K7 s. 2070]]</li>
<li><b>Etki süresi.</b> Sempatik aracılı ağrıda radyofrekans ablasyon veya bazı durumlarda nörolitik enjeksiyon daha uzun süreli analjezi sağlayabilir. [[K7 s. 2070]]</li>
<li><b>Komplikasyonlar.</b> Damar içi enjeksiyon ve geçici bağırsak ya da mesane işlev bozukluğu gelişebilir; anokoksigeal bağdan geçen alternatif yolda rektal perforasyon riski daha yüksektir. [[K7 s. 2070]]</li></ul>
<details class="ag01g-yokla"><summary>L5 cismi ile L5–S1 diski hangi iki soruyu yanıtlar?</summary><p>Pleksusun beklenen anatomik düzeyi soruluyorsa L5 cismi, aort bifurkasyonunun altı ve orta hattın hafif solu tarif edilir. [[K7 s. 2068–2069]] Arkadan ilerletilen iğnenin son konumu soruluyorsa L5–S1 diskinin önü tarif edilir ve ön-arka görüntüde cismin yakınında olduğu doğrulanır. [[K7 s. 2069]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01g-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="ag01g-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01g-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01g-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01g-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Serviks kanserine bağlı pelvik ağrı lomber epidural bloğa yanıt vermediğinde hangi pleksusu hedeflersiniz? [[K7 s. 2068]] İğne ucunu ve enjeksiyon yerini nasıl doğrularsınız? [[K7 s. 2069]]</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Pelvik organlardan gelen visseral duyu liflerinin alt omuriliği atlayabildiğini açıklayın ve superior hipogastrik pleksusu seçin. [[K7 s. 2068]]</li>
<li>L5 transvers çıkıntısının yanından mediale ve kaudale ilerleyerek L5–S1 diskinin önünü hedefleyin. [[K7 s. 2069]]</li>
<li>Ön-arka görüntüde vertebra cismine uzaklığı kontrol edin; floroskopide kontrastla retroperitoneal konumu gördükten sonra 8–10 mL lokal anestezik verilir. [[K7 s. 2069]]</li>
<li>Damar içine enjeksiyonu, geçici bağırsak ve mesane işlev bozukluğunu ve transdiskal yol düşünülüyorsa diskiti tartışın. [[K7 s. 2069]]</li></ol>
<div class="note"><b>Çizin / anlatın.</b> Aort bifurkasyonunu, L5 cismini ve superior hipogastrik pleksusu yerleştirin; sağ ve sol dalların pelvik organlara yolunu izleyin. [[K7 s. 2068–2069]] S2–S4 liflerini inferior hipogastrik pleksusa ekleyin. [[K7 s. 2069]]</div>
<h3>Ek sorular</h3><ul><li>Ağrı perineye sınırlı ve somatosensöriyel olsaydı hangi siniri, hangi kemik işaretiyle bulurdunuz? [[K7 s. 2060]]</li><li>Perine ağrısını sempatik etkinlik sürdürüyorsa koksiksin neresini hedeflerdiniz? [[K7 s. 2069–2070]]</li><li>İzole sempatik blokta somatik duyuyu ve deri sıcaklığını nasıl bulmayı beklersiniz? [[K7 s. 2062]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01g-ozet"><h2>Özet</h2><ul class="ozet">
<li>Bir faset eklemine komşu spinal düzeylerden medial dallar gelir; tanısal blokla ağrı azalırsa ablasyon düşünülebilir. [[K7 s. 2056]] [[K7 s. 2059]]</li>
<li>Sakral kök bloğu kökün ağrıya katkısını, pudendal blok ise perinenin somatosensöriyel ağrısını değerlendirmeye yardım eder. [[K7 s. 2059–2060]]</li>
<li>İzole sempatik blokta deri ısınırken somatik duyu korunur; stellat blokta aynı tarafta Horner bulguları beklenir. [[K7 s. 2062]] [[K7 s. 2064]]</li>
<li>Splanknik girişimde pnömotoraks, çölyak blokta postüral hipotansiyon özellikle önemlidir. [[K7 s. 2065–2066]]</li>
<li>Pelvik organ ağrısında superior hipogastrik pleksus, perinenin visseral veya sempatik ağrısında ganglion impar hedeflenebilir. [[K7 s. 2068–2069]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="01g"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/agri/01f">← Girişimsel tedavi: baş-boyun ve paravertebral sinir blokları</a><a href="#/dersler/agri/01h">Sonraki: İntravenöz rejyonal blok, nörolitik teknikler, nöromodülasyon ve multidisipliner tedavi →</a></nav></section>`
};
