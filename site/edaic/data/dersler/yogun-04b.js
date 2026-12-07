VERI.sorular = VERI.sorular || {};
VERI.sorular['yb04b-1'] = {
  no:1, kok:'Oligüride geri döndürülebilir nedenler', kagit:'Paper B · Yoğun bakım', kaynak:'[[K7 s. 2474–2477]]',
  onermeler:[
    {t:'Postrenal azotemide idrar sodyumu daima düşüktür.',d:false,n:'İdrar bileşimi tıkanıklığın derecesi ve süresiyle değişir. [[K7 s. 2476]]'},
    {t:'Venöz basıncın belirgin artması renal hipoperfüzyona yol açabilir.',d:true,n:'Arter basıncının düşmesi, venöz basıncın yükselmesi veya renal vazokonstriksiyon perfüzyonu azaltabilir. [[K7 s. 2474–2475]]'},
    {t:'Üreter tıkanıklığında mesane kateteri kesin tedavidir.',d:false,n:'Üreter düzeyinde drenaj için stent veya nefrostomi gerekir. [[K7 s. 2476]]'},
    {t:'Diüretik tedavisi idrar sodyumuna dayalı tübül işlevi değerlendirmesini geçersiz kılar.',d:true,n:'Diüretikler idrarla sodyum atılımını artırır. [[K7 s. 2477]]'},
    {t:'Serum kreatinini yükselirken ölçülen klirens, kalan filtrasyonu güvenle belirler.',d:false,n:'Bu koşulda ölçülen klirens bozukluğun derecesini olduğundan az gösterebilir. [[K7 s. 2477]]'}
  ]
};
VERI.sorular['yb04b-2'] = {
  no:2, kok:'Akut böbrek hasarında neden ve seyir', kagit:'Paper B · Yoğun bakım', kaynak:'[[K7 s. 2478–2480]]',
  onermeler:[
    {t:'Kontrast maddeler böbrek içinde doğrudan vazokonstriksiyon da yapabilir.',d:true,n:'Kitap bu etkiyi kontrast maddeler, amfoterisin B ve siklosporin için olası görür. [[K7 s. 2478]]'},
    {t:'Nonoligürik hasarda idrar sodyumu genellikle oligürik biçimdekinden yüksektir.',d:false,n:'Nonoligürik biçimde idrar sodyumu genellikle daha düşüktür. [[K7 s. 2479]]'},
    {t:'Hasarlı tübülden geri kaçış ürenin geri emilmesine yol açabilir.',d:true,n:'Kreatinin, üre ve diğer azotlu artıklar hasarlı epitelden geri geçebilir. [[K7 s. 2479]]'},
    {t:'Glomerülonefrite bağlı hasar glukokortikoide yanıt verebilir.',d:true,n:'Bu olasılık glomerülonefrit ve vaskülitte belirtilir. [[K7 s. 2480]]'},
    {t:'Oligürik hasarda rutin diüretik diyaliz gereksinimini azaltır.',d:false,n:'Aktarılan meta-analizde diyaliz gereksiniminde azalma gösterilmemiştir. [[K7 s. 2479]]'}
  ]
};
VERI.sorular['yb04b-3'] = {
  no:3, kok:'Üremik yoğun bakım hastası ve sistemik yanıt', kagit:'Paper B · Yoğun bakım', kaynak:'[[K7 s. 2480–2484]]',
  onermeler:[
    {t:'Sürekli tedavinin aralıklı hemodiyalize üstünlüğü klinik çalışmalarda gösterilmiştir.',d:false,n:'Karşılaştırmalı çalışmalar sürekli tekniğin üstünlüğünü göstermemiştir. [[K7 s. 2480–2481]]'},
    {t:'Aşırı sıvı çekilmesi böbrek hasarını ağırlaştırabilir.',d:true,n:'Diyalizde hipotansiyon veya gereğinden fazla sıvı uzaklaştırılması hasarı artırabilir. [[K7 s. 2480]]'},
    {t:'Özellikle sürekli replasman alan hastada günde 1–1,5 g/kg protein verilebilir.',d:true,n:'Kitap üremik hastada beslenmeyi, özellikle sürekli tedavide bu protein miktarını destekler. [[K7 s. 2481]]'},
    {t:'Pankreatit enfeksiyon olmadan sistemik inflamatuvar yanıta yol açabilir.',d:true,n:'Kitabın ilişki şemasında pankreatit enfeksiyon dışı bir örnektir. [[K7 s. 2481]]'},
    {t:'Gram-negatif endotoksinin toksik etkisinden lipit A sorumludur.',d:true,n:'Lipit A, lipopolisakkaridin hemen her organı etkileyebilen toksik bileşenidir. [[K7 s. 2484]]'}
  ]
};

// Her seçenek, şekildeki neden–bulgu–sonuç yolunu ve altındaki okumayı birlikte değiştirir.
const YB04B_YOLLAR = {
  per: [
    ['Perfüzyon basıncı','Arter basıncı ↓ veya venöz basınç ↑','Böbreğe kan akımı azalır','Hacmi, debiyi ve basıncı düzelt','Hipovolemi, düşük kalp debisi, hipotansiyon ve abdominal kompartman sendromu böbrek perfüzyonunu azaltabilir. [[K7 s. 2474–2475]]'],
    ['Damar direnci','Nöral, hümoral veya ilaç etkisi','Renal damar direnci artar','Direnç artışının nedenini gider','Renal vazokonstriksiyon hipoperfüzyon yapabilir ve tromboemboli de direnç artışının nedenleri arasındadır. [[K7 s. 2474–2475]]'],
    ['Filtrasyon savunması','Prostasiklin, PGE₂ ve nitrik oksit','İntrarenal anjiyotensin II etkisi','Glomerüler filtrasyon korunabilir','Bu telafi yollarına bağımlı hastada siklooksijenaz (COX) veya anjiyotensin dönüştürücü enzim (ACE) inhibitörü verilmesi akut böbrek hasarını tetikleyebilir. [[K7 s. 2475]]']
  ],
  post: [
    ['Mesane çıkışı','Mesanede dolgunluk','Perküsyon veya yatak başı ultrason','Mesane kateteri veya sistostomi','Mesane çıkışı tıkalıysa kateterizasyon ya da suprapubik sistostomi idrarı boşaltabilir. [[K7 s. 2476]]'],
    ['Üreterler','İki taraflı üreter tıkanıklığı','Engelin proksimalinde genişleme','Üreter stenti veya nefrostomi','Karın grafisinde iki taraflı taş görülmesi ipucudur. [[K7 s. 2476]] Görüntülemede engelin üstündeki idrar yollarının genişlediğini göstermek tanıyı kesinleştirir. [[K7 s. 2476]]']
  ],
  fena: [
    ['Oligüri · <%1','Filtre edilen sodyum tutulur','FENa <%1','Prerenal azotemi ile uyumlu','Oligüride düşük fraksiyonel sodyum atılımı (FENa), konsantrasyon yeteneği korunmuş tübülü düşündürür. [[K7 s. 2476–2477]]'],
    ['Nonoligüri · %1–3','İdrar hacmi korunabilir','FENa %1–3','Nonoligürik hasarda görülebilir','Bu aralık nonoligürik akut böbrek hasarında görülebilir. [[K7 s. 2477]]'],
    ['Oligüri · >%3','Filtre edilen sodyumun atılımı artar','FENa >%3','Oligürik hasarda tipik örüntü','Oligürik akut böbrek hasarında FENa tipik olarak %3’ü aşar. [[K7 s. 2477]]'],
    ['Diüretik kullanımı','İdrarda sodyum atılımı artar','Sodyuma dayalı indeksler etkilenir','Tübül işlevi için yorumlanamaz','Diüretik alındığında yüksek bir FENa değerinden tübül hasarı sonucu çıkarılamaz. [[K7 s. 2477]]']
  ],
  hasar: [
    ['Damar','Oksijen sunumunda yetersizlik','Afferent arteriyolde daralma','Glomerüler filtrasyon azalabilir','Glomerüler geçirgenliğin azalması ile damar geçirgenliğinin artması aynı hasar sürecinde görülebilir. [[K7 s. 2479]]'],
    ['İnflamasyon','Endotel hasarı','Pıhtılaşmada değişim ve inflamasyon','Filtrasyon bozulabilir','İnflamasyon, lökosit aktivasyonu ve pıhtılaşmadaki değişiklikler filtrasyondaki düşüşe katkıda bulunabilir. [[K7 s. 2479]]'],
    ['Tübül','Doğrudan epitel hasarı','Tübül tıkanması veya geri kaçış','Azotlu artıklar geri emilebilir','Filtrattaki kreatinin, üre ve diğer azotlu artıklar hasarlı tübül duvarından geri geçebilir. [[K7 s. 2479]]']
  ],
  hacim: [
    ['Anüri','<100 mL/gün','Anürik ABH','Çok düşük günlük idrar hacmi','Kitabın anüri için verdiği günlük hacim 100 mL’nin altındadır. [[K7 s. 2479]]'],
    ['Oligüri','<400 mL/gün','Oligürik ABH','Sodyum indeksini bağlamıyla oku','Oligürik ABH’de günlük hacim 400 mL’nin altındadır ve FENa tipik olarak %3’ü aşar. [[K7 s. 2477–2479]]'],
    ['Nonoligüri','>400 mL/gün','Nonoligürik ABH','Korunan hacme rağmen hasar','Günlük idrar hacmi 400 mL’yi aşsa bile ABH olabilir ve bu biçim olguların yarısına kadarını oluşturabilir. [[K7 s. 2479]]']
  ],
  destek: [
    ['Hiponatremi','Serum sodyumu düşük','Su alımını kısıtla','Sıvı tedavisini ağırlıkla izle','Su kısıtlaması hiponatremiyi düzeltebilir ve günlük tartı sıvı tedavisine yön verir. [[K7 s. 2480]]'],
    ['Hiperkalemi','Serum potasyumu yüksek','İlaç gereksinimini değerlendir','Kalsiyum glukonat veya glukoz–insülin','Kitap gerektiğinde sodyum polistiren gibi iyon değiştirici reçineyi veya sodyum bikarbonatı da seçenekler arasında sayar. [[K7 s. 2480]]'],
    ['Asidoz','Metabolik asidoz','Serum bikarbonatı <15 mEq/L','Bikarbonat gerekebilir','Metabolik asidozda serum bikarbonatı 15 mEq/L’nin altına indiğinde sodyum bikarbonat tedavisi gerekebilir. [[K7 s. 2480]]'],
    ['Hiperfosfatemi','Serum fosfatı yüksek','Diyetle fosfatı kısıtla','Fosfat bağlayıcı kullan','Alüminyum hidroksit, kalsiyum karbonat ve kalsiyum asetat kitapta verilen fosfat bağlayıcılardır. [[K7 s. 2480]]']
  ],
  sepsis: [
    ['Enfeksiyon','Mikroorganizmanın yol açtığı hastalık','Enfeksiyona sistemik yanıt','Sepsiste bakteriyemi şart değildir','Bakteriyemi, fungemi, viremi ve parazitemi şeklin enfeksiyon tarafında yer alır. [[K7 s. 2481]]'],
    ['Steril uyarı','Travma, yanık veya pankreatit','Sistemik inflamatuvar yanıt','Benzer klinik görünüm','Enfeksiyon dışı hastalıklar da sistemik inflamatuvar yanıt sendromu (SIRS) bulguları oluşturabilir. [[K7 s. 2481]]'],
    ['Uzayan yanıt','Ağır veya uzun süren inflamasyon','Yaygın organ işlev bozukluğu','Sepsiste ≥2 organ tutulumu: MODS','Kitabın tarihsel sınıflamasında sepsise bağlı en az iki organın işlev bozukluğuna çoklu organ disfonksiyonu sendromu (MODS) denir. [[K7 s. 2483]]']
  ]
};
// Dal okumaları, bileşen yüklenemediğinde de sayfa metninde kalır.
const yb04bGuvenli = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const yb04bSekil = (id,baslik,metin) => {
  const dallar = YB04B_YOLLAR[id] || [];
  const okuma = dallar.map(([ad,girdi,bulgu,sonuc,aciklama]) =>
    `<p><b>${yb04bGuvenli(ad)}</b> · ${yb04bGuvenli([girdi,bulgu,sonuc].join(' → '))} ${aciklama.match(/\[\[K7 [^\]]+\]\]$/)[0]}<br>${aciklama}</p>`
  ).join('');
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb04b_${id}">${okuma || metin}</div><p class="viz-cap" aria-live="polite"></p></div>`;
};
const yb04bNav = [
  ['per','Perfüzyon'],['post','Tıkanıklık'],['idrar','İdrar indeksleri'],['hasar','Hasarın kökeni'],
  ['destek','Destek tedavisi'],['replasman','Renal replasman'],['sepsis','Sistemik yanıt'],['p1','Part I'],['p2','Part II'],['ozet','Özet']
];
SAYFALAR['dersler/yogun/04b'] = {
  grup:'dersler', eyebrow:'Yoğun bakım · Bölüm 4 · Ders 04b', baslik:'Azotemi ve akut böbrek hasarı',
  lede:'İdrar çıkışı azaldığında hangi bulgu perfüzyon sorununu, hangisi tıkanıklığı düşündürür? Tübül hasarında idrar indekslerini ve renal replasman seçeneklerini nasıl yorumlarsınız?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${yb04bNav.map(([id,ad])=>`<button type="button" data-scroll="yb04b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="yb04b-per"><h2>Prerenal azotemi: böbreğe ulaşan kan azalınca</h2>
<p class="intro">Prerenal azotemi böbreğin yetersiz perfüzyonundan doğar ve tedavi edilmezse akut böbrek hasarına (ABH) ilerler. [[K7 s. 2474]]</p>
${yb04bSekil('per','Kan akımını hangi mekanizma azaltıyor?')}
<p>Arteriyel perfüzyon basıncı düşebilir, venöz basınç belirgin yükselebilir veya böbrek damarları daralabilir. [[K7 s. 2474–2475]] Klinik ortam prerenal nedeni düşündürür, idrar indeksleri bu değerlendirmeyi doğrulamaya yardım eder. [[K7 s. 2475]]</p>
<ul><li><b>Kan akımını değerlendir.</b> Hipovolemi, düşük kalp debisi, hipotansiyon ve abdominal kompartman sendromu perfüzyonu azaltabilir. [[K7 s. 2475]] Damar direncindeki artışın nöral, hümoral, farmakolojik veya tromboembolik nedeni olabilir. [[K7 s. 2475]]</li>
<li><b>Telafi yanıtını tanı.</b> Basınç düşünce noradrenalin, anjiyotensin II ve vazopressin salınır. [[K7 s. 2475]] Deri, kas ve splanknik damarlar daralırken tuz ve su tutulur. [[K7 s. 2475]] Böbrekte üretilen prostasiklin, prostaglandin E₂ ve nitrik oksit ile anjiyotensin II’nin böbrek içindeki etkisi filtrasyonun sürmesine yardım eder. [[K7 s. 2475]]</li>
<li><b>İlaçları gözden geçir.</b> Belirgin prerenal azotemide ameliyat sonrası ağrı için ketorolak gibi bir COX inhibitörü verilmesi veya ACE inhibitörü kullanılması ABH’yi tetikleyebilir. [[K7 s. 2475]]</li>
<li><b>Nedeni düzelt.</b> Damar içi hacim açığını kapat, kalp işlevini iyileştir, normal kan basıncını yeniden sağla ve böbrek damar direncindeki artışı gider. [[K7 s. 2475]]</li></ul>
<p>İlgili dersler · <a href="#/dersler/fizyoloji/67">Renal kan akımı</a> · <a href="#/dersler/fizyoloji/68">Filtrasyon ve geri emilim</a> · <a href="#/dersler/klinik/13b">Hepatorenal sendrom</a></p></section>
<section class="wrap blk ders-sec" id="yb04b-post"><h2>Postrenal azotemi: tıkanıklık nerede?</h2>
<p class="intro">İdrar yolundaki tıkanıklığın azotemiyle birlikte oligüri veya anüri yapması için genellikle her iki böbreğin idrar akımı engellenmelidir. [[K7 s. 2476]]</p>
${yb04bSekil('post','İki taraflı üreter tıkanıklığında genişleme nerede?')}
<ul><li><b>Alt idrar yolu.</b> Üretra veya mesane çıkışı tıkanabilir, nörojenik mesane de çıkış sorunu oluşturabilir. [[K7 s. 2475]] Distandü mesanenin üst sınırı perküsyonla saptanabilir veya dolu mesane yatak başı ultrasonla görülebilir. [[K7 s. 2476]]</li>
<li><b>Üreterin içi.</b> İki taraflı tıkanıklık taş, tümör, pıhtı veya papiller nekroza bağlı olabilir. [[K7 s. 2475–2476]]</li>
<li><b>Üreterin dışı.</b> Abdominal veya pelvik tümör, retroperitoneal fibrozis ya da cerrahi sırasında üreterin bağlanması akımı engelleyebilir. [[K7 s. 2476]]</li></ul>
<p>Tam tıkanıklık ABH’ye ve sonunda böbrek yetmezliğine, uzun süren kısmi tıkanıklık kronik işlev bozukluğuna yol açar. [[K7 s. 2476]] Akut engel hızla tanınıp giderildiğinde böbrek işlevi genellikle normale döner ve sıklıkla postobstrüktif diürez görülür. [[K7 s. 2476]]</p></section>
<section class="wrap blk ders-sec" id="yb04b-idrar"><h2>İdrar indeksleri: tübül sodyumu tutabiliyor mu?</h2>
<p class="intro">Prerenal azotemide tübül idrarı yoğunlaştırabildiği için idrar sodyumu düşük, idrar/serum kreatinin oranı yüksektir. [[K7 s. 2476]]</p>
${yb04bSekil('fena','Oligüri ve ilaç öyküsü FENa yorumunu nasıl değiştirir?')}
<p><b>Fraksiyonel sodyum atılımı</b> filtre edilen sodyumun idrarla çıkan yüzdesidir ve özellikle oligüride ayırıcı tanıya yardım eder. [[K7 s. 2476–2477]]</p>
<p class="yb04b-formul">FENa (%) = 100 × (idrar Na / serum Na) ÷ (idrar kreatinini / serum kreatinini). [[K7 s. 2477]]</p>
<p><b>Böbrek yetmezliği indeksi</b> idrar sodyumunun idrar/plazma kreatinin oranına bölünmesiyle bulunur ve yetmezliği saptamada duyarlı bir göstergedir. [[K7 s. 2477]]</p>
<table class="yb04b-tablo"><caption>İdrar örneğinde prerenal ve renal örüntüler · K7 Tablo 57–2</caption><thead><tr><th scope="col">Ölçüm</th><th scope="col">Prerenal</th><th scope="col">Renal</th></tr></thead><tbody>
${[
  ['Özgül ağırlık','>1,018','Baskıda <0,012*'],['Osmolalite (mmol/kg)','>500','<350'],['İdrar/plazma üre azotu','>8','<3'],
  ['İdrar/plazma kreatinini','>40','<20'],['İdrar sodyumu (mEq/L)','<10','>40'],['FENa (%)','<1','>3'],['Böbrek yetmezliği indeksi','<1','>1']
].map(([ad,pre,ren])=>`<tr><th scope="row">${ad}</th><td>${yb04bGuvenli(pre)}</td><td>${yb04bGuvenli(ren)} [[K7 s. 2477]]</td></tr>`).join('')}
</tbody></table>
<p>*Renal özgül ağırlık hücresindeki değer baskıda bu biçimde yer alır. [[K7 s. 2477]]</p>
<div class="note plain"><b>Atlas notu.</b> Kitap renal özgül ağırlığı &lt;0,012 verir. [[K7 s. 2477]] Bu bir baskı hatasıdır; doğrusu &lt;1,012’dir.</div>
<p><b>Postrenal sütun neden yok?</b> Tablodaki yedi indeksin de postrenal değeri değişkendir, çünkü idrar bileşimi tıkanıklığın süresine ve şiddetine bağlıdır. [[K7 s. 2476–2477]] Muayene ve görüntüleme idrar incelemesini tamamlar. [[K7 s. 2476]]</p>
<p><b>İki yorum tuzağı.</b> Diüretik sodyum atılımını artırdığında sodyuma dayalı indekslerle tübül işlevi değerlendirilemez. [[K7 s. 2477]] Esas olarak damarı veya glomerülü tutan intrinsik hastalıkta tübül işlevi korunabilir ve sonuçlar prerenal azotemiyi taklit edebilir. [[K7 s. 2477]]</p>
<p>Ölçülen kreatinin klirensi kalan glomerüler filtrasyon hızını tahmin ettirir, ancak serum kreatinini hâlâ yükseliyorsa bozukluğun derecesini olduğundan az gösterebilir. [[K7 s. 2477]] <a href="#/dersler/klinik/11a">Böbrek işlevinin değerlendirilmesi</a></p></section>
<section class="wrap blk ders-sec" id="yb04b-hasar"><h2>İskemiden tübül hasarına</h2>
<p class="intro">ABH olgularının %50’ye kadarı büyük travma veya cerrahiyi izler ve olguların çoğunda iskemi ya da nefrotoksinler rol oynar. [[K7 s. 2478]]</p>
${yb04bSekil('hasar','Yetersiz oksijen sunumundan filtrasyon kaybına')}
<p>Böbreğin yüksek metabolik hızı ve toksik maddeleri yoğunlaştırabilmesi hasara duyarlılığını açıklayabilir. [[K7 s. 2479]] Olası başlangıç olayı yetersiz oksijen sunumudur ve hem damar endoteli hem tübül epiteli etkilenebilir. [[K7 s. 2479]]</p>
<h3>Öyküde hangi maruziyetleri ararsınız?</h3>
<ul><li><b>İskemi.</b> Hipotansiyon, hipovolemi, düşük debi veya abdominal kompartman sendromu renal iskemiye neden olabilir. [[K7 s. 2478]] İskemik ABH için akut tübüler nekroz adı da kullanılır. [[K7 s. 2478]] Açık abdominal aort anevrizması rezeksiyonu, kardiyopulmoner baypaslı kalp cerrahisi ve obstrüktif sarılığı gidermeye yönelik ameliyatlar sonrasında daha sık görülür. [[K7 s. 2478]]</li>
<li><b>İlaçlar ve kontrast.</b> Sık sorumlu tutulan dış kaynaklı nefrotoksinler aminoglikozitler, amfoterisin B, radyografik kontrast maddeler, siklosporin ve sisplatindir. [[K7 s. 2478]] Metotreksat da nefrotoksik kemoterapötikler arasındadır. [[K7 s. 2478]] Amfoterisin B, kontrast ve siklosporin ayrıca doğrudan intrarenal vazokonstriksiyon yapabilir. [[K7 s. 2478]]</li>
<li><b>Antiinflamatuvar ilaçlar.</b> Nonsteroidal antiinflamatuvarlar prostaglandin sentezini baskılar, vazodilatör desteği kaldırır ve bazı hastalarda karşılanmamış vazokonstriksiyona yol açabilir. [[K7 s. 2478]]</li>
<li><b>Pigmentler.</b> İntravasküler hemolizde açığa çıkan hemoglobin ile ezilme veya yanık sonrası rabdomiyolizde salınan miyoglobin güçlü nefrotoksinlerdir. [[K7 s. 2478]]</li>
<li><b>Kristaller ve diğer maddeler.</b> Ürik asit, oksalat ve sülfonamidler tübül içinde kristal oluşturabilir. [[K7 s. 2478–2479]] Ağır metal zehirlenmesi, organik çözücüler ve miyelom proteini de listededir. [[K7 s. 2479]]</li>
<li><b>İntrinsik hastalık ve yatkınlık.</b> Glomerül hastalığı ve interstisyel nefrit intrinsik nedenlerdir. [[K7 s. 2479]] Önceden bozuk böbrek işlevi, ileri yaş, aterosklerotik damar hastalığı, diyabet ve dehidratasyon ABH’ye yatkınlık oluşturur. [[K7 s. 2478]]</li></ul>
<h3>Günlük idrar hacmi ne söyler?</h3>
${yb04bSekil('hacim','İdrar hacmine göre hangi tanım geçerli?')}
<p class="viz-foot">Kaptaki sıvı düzeyi her sınıf için temsili bir örnektir. [[K7 s. 2479]] Anüri eşiği oligüri aralığının içinde yer alır. [[K7 s. 2479]]</p>
<ul><li><b>Nonoligürik ABH.</b> İdrar hacmi >400 mL/gündür, olguların %50’ye kadarını oluşturur ve idrar sodyumu oligürik hastalardakinden genellikle düşüktür. [[K7 s. 2479]]</li>
<li><b>Oligürik ABH.</b> Kitap günlük idrar hacmi &lt;400 mL olduğunda oligürik biçimden söz eder. [[K7 s. 2479]]</li>
<li><b>Anürik ABH.</b> Günlük hacim &lt;100 mL olduğunda kullanılan tanımdır. [[K7 s. 2479]]</li></ul>
<p>Mannitol, furosemid, “renal doz” dopamin (1–2 µg/kg/dk) veya fenoldopamla oligüriyi nonoligürik biçime dönüştürmenin tübül tıkanmasını önleyebileceği düşünülmüştür. [[K7 s. 2479]] Kitabın aktardığı çalışmalarda diüretik alanlarda mortalite artışı gözlenmiş, meta-analizde ise mortalitede veya diyaliz gereksiniminde azalma gösterilmemiştir. [[K7 s. 2479]] Bu amaçla rutin diüretik önerilmez. [[K7 s. 2479]]</p></section>

<section class="wrap blk ders-sec" id="yb04b-destek"><h2>Destek tedavisini bulguya göre seçmek</h2>
<p class="intro">ABH yoğun bakım yatışlarının yaklaşık %15’inden sorumludur, mortalitesi ve bakım maliyeti yüksektir ve tedavi ağırlıkla destekleyicidir. [[K7 s. 2480]]</p>
<table class="tbl yb04b-tablo"><caption>Bulguya göre destek tedavisi</caption><thead><tr><th scope="col">Bulgu</th><th scope="col">Yaklaşım</th></tr></thead><tbody>
${YB04B_YOLLAR.destek.map(([ad,girdi,bulgu,sonuc,aciklama])=>`<tr><th scope="row">${ad}</th><td>${yb04bGuvenli(bulgu)} · ${yb04bGuvenli(sonuc)}. ${aciklama}</td></tr>`).join('')}
</tbody></table>
${yb04bSekil('destek','Su miktarı sodyum yoğunluğunu nasıl değiştirir?')}
<ul><li><b>Günlük plan.</b> Oligüri veya anüride sıvı, sodyum, potasyum ve fosfor alımını kısıtla, sıvı planını günlük ağırlıkla izle. [[K7 s. 2480]]</li>
<li><b>Nedene özgü tedavi.</b> Glomerülonefrit veya vaskülite bağlı hasar glukokortikoidlere yanıt verebilir. [[K7 s. 2480]] Hacim yükü veya rabdomiyoliz gibi olağan endikasyonlarda diüretiklerin yeri vardır. [[K7 s. 2480]]</li>
<li><b>İlaç dozu.</b> Böbrekten atılan ilaçların dozunu tahmini glomerüler filtrasyon hızına veya ölçülen kreatinin klirensine göre ayarla. [[K7 s. 2480]]</li></ul>
<p>İlgili dersler · <a href="#/dersler/fizyoloji/69">Su ve elektrolit dengesi</a> · <a href="#/dersler/fizyoloji/70">Asit–baz fizyolojisi</a> · <a href="#/dersler/klinik/11b">Böbrek yetmezliğinin sistemik etkileri</a></p></section>

<section class="wrap blk ders-sec" id="yb04b-replasman"><h2>Üremide renal replasman ve beslenme</h2>
<p class="intro">Renal replasman tedavisi üremik komplikasyonları önlemek veya tedavi etmek için kullanılabilir. [[K7 s. 2480]]</p>
${yb04bSekil('kateter','Damar erişimi: çift lümenli kateter','Renal replasman için genellikle internal juguler, subklavyen veya femoral vene çift lümenli kateter yerleştirilir. [[K7 s. 2480]]')}
<p><b>Diyalize erken başlamak iyileşmeyi hızlandırır mı?</b> Yüksek morbidite ve mortalite erken diyalizi düşündürse de diyaliz böbreğin iyileşmesini hızlandırıyor görünmez. [[K7 s. 2480]] Hipotansiyon gelişmesi veya gereğinden fazla sıvı çekilmesi böbrek hasarını ağırlaştırabilir. [[K7 s. 2480]]</p>
<ul><li><b>Aralıklı tedaviyi tolere edemeyen hasta.</b> Aralıklı hemodiyalizdeki hipotansiyonun hasarı sürdürebileceği kaygısıyla, hemodinamik etkileri tolere edemeyen üremik kritik hastalarda sürekli renal replasman tedavisi (SRRT) kullanılmıştır. [[K7 s. 2480]]</li>
<li><b>Yöntem ve kullanım alanı.</b> Sürekli venovenöz hemofiltrasyon veya hemodiyaliz sıvı ve çözünmüş maddeleri yavaş, kontrollü biçimde uzaklaştırır. [[K7 s. 2480]] Oligüri ve üreminin yanında metabolik asidoz, sıvı yükü ve hiperkalemi de SRRT’nin kullanım alanları arasına girmiştir. [[K7 s. 2480]]</li>
<li><b>Sınırlılık.</b> Membranda pıhtı oluşma eğilimi düzenli değişim gerektirir ve maliyeti artırır. [[K7 s. 2480]] Birçok uzman bu hastalarda sürekli tekniği tercih etse de klinik çalışmalar aralıklı hemodiyalize üstünlüğünü göstermemiştir. [[K7 s. 2480–2481]]</li>
<li><b>Beslenme.</b> Üremik ABH’de beslenme desteği verilmesi konusunda görüş birliği vardır ve özellikle SRRT sırasında 1–1,5 g/kg/gün protein verilebilir. [[K7 s. 2481]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb04b-sepsis"><h2>Enfeksiyon, sistemik yanıt ve organ işlevi</h2>
<p class="intro">Enfeksiyona sistemik inflamatuvar yanıt bakteriyemi olmadan da gelişebilir ve benzer bulgular enfeksiyon dışı hastalıklarda görülebilir. [[K7 s. 2481]]</p>
${yb04bSekil('sepsis','Sistemik yanıtın kaynağını ve sonucunu ayırın')}
<p>Enfeksiyon mikroorganizmanın başlattığı patolojik süreçtir. [[K7 s. 2483]] SCCM, ESICM, ACCP, ATS ve SIS’in önerdiği SIRS kavramı eski tanı yaklaşımında merkeziydi. [[K7 s. 2481]] Kitap, Sepsis-3 ile sepsisi tanıma ve tedavide SIRS vurgusundan uzaklaşıldığını belirtir. [[K7 s. 2481]]</p>
<h3>Kitaptaki tarihsel sepsis tablosu nasıl okunur?</h3>
<p>Tablo 57–4, belgelenmiş veya şüphelenilen enfeksiyona aşağıdaki bulguların bazılarının eşlik etmesini tarif eder. [[K7 s. 2482]]</p>
<dl class="yb04b-olcut">
<dt>Genel bulgular</dt><dd>Çekirdek sıcaklık >38,3 °C veya &lt;36 °C, kalp hızı >90/dk veya yaş normalinin >2 standart sapma üzerinde, takipne ya da mental durumda değişiklik. [[K7 s. 2482]] Belirgin ödem veya 24 saatte >20 mL/kg pozitif sıvı dengesi ve diyabet yokken plazma glukozunun >120 mg/dL olması da listelenir. [[K7 s. 2482]]</dd>
<dt>İnflamasyon</dt><dd>Lökosit >12.000/µL veya &lt;4.000/µL ya da normal sayıya rağmen >%10 immatür form. [[K7 s. 2482]] Plazma C-reaktif proteini veya prokalsitoninin normalin >2 standart sapma üstünde olması. [[K7 s. 2482]]</dd>
<dt>Hemodinami</dt><dd>Erişkinde sistolik arter basıncı &lt;90 mmHg, ortalama arter basıncı &lt;70 mmHg veya sistolik basınçta >40 mmHg düşüş. [[K7 s. 2482]] Yaşa göre normal basıncın 2 standart sapmadan fazla altında kalması da belirtilir. [[K7 s. 2482]] Mikst venöz oksijen satürasyonu (SvO₂) >%70 ve kardiyak indeks >3,5 L/dk/m² diğer göstergelerdir. [[K7 s. 2482]]</dd>
<dt>Organ işlevi</dt><dd>PaO₂/FiO₂ &lt;300, en az 2 saat idrar çıkışı &lt;0,5 mL/kg/saat, kreatininde >0,5 mg/dL artış, INR >1,5 veya aPTT >60 saniye. [[K7 s. 2482]] Bağırsak seslerinin kaybıyla ileus, trombosit &lt;100.000/µL veya total bilirubin >4 mg/dL. [[K7 s. 2483]]</dd>
<dt>Doku perfüzyonu</dt><dd>Laktat >1 mmol/L, kapiller dolumda bozulma veya deride beneklenme. [[K7 s. 2483]]</dd></dl>
<div class="note plain"><b>Atlas notu.</b> Tablo glukoz için 7,7 mmol/L, idrar debisi için 45 mmol/L ve bilirubin için 70 mmol/L alternatiflerini basar. [[K7 s. 2482–2483]] Bunlar uyumsuzdur: 120 mg/dL glukoz ≈ 6,7 mmol/L, 4 mg/dL bilirubin ≈ 70 µmol/L eder ve idrar debisi mmol/L ile ifade edilemez.</div>
<p><b>Çocukta tarihsel ölçütler.</b> Enfeksiyon ve inflamasyona rektal sıcaklık >38,4 °C veya &lt;35 °C, taşikardi ve en az bir organ işlev bozukluğu bulgusu eşlik eder. [[K7 s. 2483]] Hipotermide taşikardi görülmeyebilir, organ bulguları ise bilinç değişikliği, hipoksemi, laktat yüksekliği veya sıçrayıcı nabızdır. [[K7 s. 2483]] Çocukta SvO₂ genellikle %75–80 ve kardiyak indeks 3,5–5,5 L/dk/m² olabildiğinden erişkinin bu iki eşiği yenidoğan ve çocukta sepsis göstergesi olarak kullanılmaz. [[K7 s. 2483]]</p>
<p><b>Organ tutulumu ve şok.</b> Kitap yatkınlık, başlatıcı olay, enfeksiyon, konak yanıtı ve organ işlev bozukluğuna göre sınıflandırmayı aktarır. [[K7 s. 2483]] Tarihsel “ağır sepsis” organ işlev bozukluğunu içerir, sepsise bağlı iki veya daha çok organın bozulması MODS olarak adlandırılır. [[K7 s. 2483]] Aynı anlatımda septik şok akut dolaşım yetmezliğidir: sistolik basınç &lt;90 mmHg’dir, sıvı resüsitasyonuna yanıt alınamaz ve yaşam desteği için vazopresör gerekir. [[K7 s. 2483]]</p>
<h3>Yerel yanıttan yaygın organ hasarına</h3>
<p>Travma, enfeksiyon veya başka bir uyarıya hafif yanıt yararlı olabilirken şiddetli ya da uzamış yanıt yaygın organ bozukluğu oluşturabilir. [[K7 s. 2483]] Enfeksiyon ilişkili SIRS olgularının çoğunda gram-negatifler yer alır, ancak başka etkenler de toksin üreterek veya mediyatör salınımını uyararak aynı sendromu başlatabilir. [[K7 s. 2483–2484]]</p>
<p>En iyi tanınan tetikleyici gram-negatif bakterilerin lipopolisakkarididir ve O polisakkaridi, çekirdek ve lipit A’dan oluşur. [[K7 s. 2484]] Hemen her organı etkileyebilen endotoksik bölüm lipit A’dır. [[K7 s. 2484]]</p>
<p>SIRS’in başlamasında düzensiz sitokin salınımı merkezi rol oynuyor görünür. [[K7 s. 2484]] Bu küçük peptit ve glikoproteinler yerel ve sistemik bağışıklık, inflamasyon, yara iyileşmesi ve hematopoezi düzenleyen hücreler arası habercilerdir. [[K7 s. 2484]] Yanıtta zarar verebilen fosfolipidler salınır, nötrofiller çekilir, kompleman, kinin ve pıhtılaşma kaskatları etkinleşir. [[K7 s. 2484]]</p></section>
<section class="wrap blk ders-sec" id="yb04b-p1"><h2>Part I · Çoklu doğru/yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="yb04b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb04b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb04b-3"></div></div></section>
<section class="wrap blk ders-sec" id="yb04b-p2"><h2>Part II · SOE 4 · Yoğun bakım ve resüsitasyon</h2>
<div class="card soe-soru"><b>Sözlü sınav açılışı</b><p>Açık abdominal aort anevrizması cerrahisinden sonra yoğun bakımda oligüriyle karşılaşıyorsunuz. [[K7 s. 2478]] Perfüzyon sorununu, üriner tıkanıklığı ve intrinsik hasarı nasıl ayırırsınız? Hasta aralıklı diyalizi tolere edemezse seçiminiz ne olur?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Hacim açığı, hipotansiyon, düşük debi, venöz basınç ve artmış renal damar direncini değerlendirip düzeltilebilir nedeni tedavi ederim. [[K7 s. 2474–2475]]</li>
<li>Mesaneyi perküsyon ve ultrasonla değerlendirir, engelin üstünde genişleme arar ve drenaj yolunu tıkanıklık düzeyine göre seçerim. [[K7 s. 2476]]</li>
<li>Oligüride FENa &lt;%1 ise prerenal neden, >%3 ise tübül hasarı olasılığı güçlenir, ancak diüretik kullanımı bu yorumu geçersiz kılar. [[K7 s. 2477]]</li>
<li>İskemi ve nefrotoksin öyküsünü sorgular, hacim yükünü, potasyumu, fosfatı ve asidozu değerlendirir, böbrekten atılan ilaçların dozunu uyarlarım. [[K7 s. 2478–2480]]</li>
<li>Üremik komplikasyonlar için replasmanı değerlendiririm, aralıklı hemodiyalizin hemodinamik etkileri tolere edilemiyorsa yavaş ve kontrollü uzaklaştırma için sürekli tedaviyi düşünürüm. [[K7 s. 2480]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Bir kola düşük perfüzyonu ve korunmuş konsantrasyon yanıtını, diğer kola tıkanıklık düzeyini ve uygun drenaj yolunu çizin. [[K7 s. 2475–2477]] Diüretik verildiğinde FENa yorumunun hangi adımda bozulduğunu anlatın. [[K7 s. 2477]]</div>
<p><b>Ek sorular.</b> Normal görünümlü idrar hacmi hangi hasar biçiminde görülebilir? Hacim yükü için diüretik vermekle oligüriyi dönüştürmek arasında ne fark vardır? Sürekli tedavide membran ve beslenme açısından neye dikkat edersiniz?</p></section>
<section class="wrap blk ders-sec" id="yb04b-ozet"><h2>Özet</h2><ul class="ozet">
<li>Prerenal azotemide hedef perfüzyonu düzeltmek, postrenal azotemide engeli bulup akımı yeniden sağlamaktır. [[K7 s. 2474–2476]]</li>
<li>Oligüride FENa tanıya yardım eder, ancak diüretikler ve tübül işlevini koruyan intrinsik hastalıklar sonucu yanıltabilir. [[K7 s. 2477]]</li>
<li>ABH’de idrar miktarı korunabilir ve oligüriyi dönüştürmek için verilen diüretikler diyaliz gereksinimini azaltmamıştır. [[K7 s. 2479]]</li>
<li>Destek tedavisi hacim ve elektrolit yönetimini, ilaç dozlarının uyarlanmasını, gerektiğinde renal replasmanı ve beslenmeyi kapsar. [[K7 s. 2480–2481]]</li>
<li>Sistemik inflamatuvar yanıt enfeksiyon dışında da gelişebilir ve uzadığında organ işlevlerini bozabilir. [[K7 s. 2481–2483]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="04b"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/yogun/04a">← Solunum yetmezliği, pulmoner ödem, boğulma ve duman inhalasyonu</a><a href="#/dersler/yogun/04c">Sonraki: Yoğun bakım enfeksiyonları ve septik şok →</a></nav></section>`
};
