VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03a-1'] = {
  no: 1, kagit: 'Paper B · Klinik anestezi', kok: 'Öykü, muayene ve aktif kardiyak durumlar', kaynak: '[[K7 s. 705–707]]',
  onermeler: [
    {t:'ACC/AHA kılavuzlarına göre ek kardiyak değerlendirme gereksinimini belirleyen başlıca öğe istirahat EKG’sidir.', d:false, n:'Kılavuzlar bu kararda hastanın tıbbi öyküsünü belirleyici sayar. [[K7 s. 705]]'},
    {t:'Son 7 gün içinde geçirilmiş miyokard enfarktüsü aktif kardiyak durumdur.', d:true, n:'7 gün içindeki MI ya da risk altında miyokardı olan 1 ay içindeki MI aktif kardiyak durum sayılır. [[K7 s. 707]]'},
    {t:'Preoperatif kreatininin 2 mg/dL’nin üzerinde olması artmış riskle ilişkili durumlar arasındadır.', d:true, n:'Kreatinin >2 mg/dL, iskemik kalp hastalığı, kalp yetersizliği, serebrovasküler hastalık, yüksek riskli cerrahi ve diyabetle birlikte risk listesindedir. [[K7 s. 706–707]]'},
    {t:'Risk altında miyokard bulunmayan eski bir MI, perioperatif enfarktüs için yüksek risk sayılır.', d:false, n:'Böyle bir eski MI kalp dışı cerrahi sonrası perioperatif enfarktüs için düşük risk kabul edilir. [[K7 s. 707]]'},
    {t:'Elektif cerrahi adayında aort darlığını düşündüren sert sistolik üfürüm ek ultrason değerlendirmesini gerektirebilir.', d:true, n:'Aort darlığı kalp dışı cerrahi riskini belirgin artırdığı için ek ultrason değerlendirmesi büyük olasılıkla gerekir. [[K7 s. 706]]'}
  ]
};
VERI.sorular['kl03a-2'] = {
  no: 2, kagit: 'Paper B · Klinik anestezi', kok: 'Basamaklı perioperatif kardiyak değerlendirme', kaynak: '[[K7 s. 707–710]]',
  onermeler: [
    {t:'Tahmini MACE riski %1’in altında olan hastada cerrahiden önce farmakolojik stres testi yapılır.', d:false, n:'MACE riski <%1 ise ek test gerekmez ve hasta cerrahiye alınır. [[K7 s. 710]]'},
    {t:'Riski artmış ve fonksiyonel kapasitesi 4 MET’in üzerinde olan hastada ek test gerekir.', d:false, n:'Orta, iyi ya da mükemmel kapasitede (>4 MET) ek değerlendirme yapılmadan cerrahiye geçilir. [[K7 s. 710]]'},
    {t:'Akut koroner sendromu olan elektif cerrahi adayı kılavuza dayalı tedavi için kardiyolojiye yönlendirilir.', d:true, n:'Adım 2’de AKS varsa hasta UA/NSTEMI ve STEMI kılavuzlarına göre değerlendirilmek üzere kardiyolojiye gönderilir. [[K7 s. 710]]'},
    {t:'Çok düşük riskli göz cerrahisi, birden çok risk etkeni olan hastada bile düşük MACE riski taşır.', d:true, n:'Kitap bu örneği büyük vasküler cerrahinin az risk etkeninde bile artmış risk taşımasıyla karşılaştırır. [[K7 s. 710]]'},
    {t:'Ek testin karar vermeyi ya da bakımı değiştirmeyeceği düşük kapasiteli hastada stres testi yine de yapılmalıdır.', d:false, n:'Bu durumda (Adım 7) GDMT ile cerrahiye geçilir ya da alternatif stratejiler düşünülür. [[K7 s. 710]]'}
  ]
};
VERI.sorular['kl03a-3'] = {
  no: 3, kagit: 'Paper B · Klinik anestezi', kok: 'Ek testler ve MI sonrası zamanlama', kaynak: '[[K7 s. 711–712]]',
  onermeler: [
    {t:'Bilinen koroner kalp hastalığı olan ve düşük riskli olmayan cerrahi geçecek hastada istirahat 12 derivasyonlu EKG uygundur.', d:true, n:'Düşük riskli cerrahi dışında bu hastalarda preoperatif istirahat EKG’si uygundur. [[K7 s. 711]]'},
    {t:'Sol ventrikül işlevinin rutin preoperatif değerlendirmesi önerilir.', d:false, n:'Rutin LV değerlendirmesi önerilmez; nedeni bilinmeyen dispne ya da kötüleşen kalp yetersizliğinde uygundur. [[K7 s. 711]]'},
    {t:'Yüksek riskli cerrahi öncesinde rutin koroner anjiyografi önerilir.', d:false, n:'Rutin preoperatif koroner anjiyografi önerilmez. [[K7 s. 711]]'},
    {t:'Koroner girişimle tedavi edilmemiş MI’dan sonra kalp dışı cerrahi için en az 60 gün beklenmesi önerilir.', d:true, n:'ACC/AHA bu durumda 60 gün ya da daha uzun süre geçmesini önerir. [[K7 s. 712]]'},
    {t:'Cerrahi sonrası asemptomatik troponin yüksekliği belirgin artmış riskle ilişkilidir.', d:true, n:'Başka MI kanıtı olmasa da miyokard hasarını gösterir ve bu hastaların riski belirgin artmıştır. [[K7 s. 712]]'}
  ]
};

const KL03A_NAV = [
  ['ana','Ana kavramlar'], ['neden','Neden önemli'], ['oyku','Öykü ve MET'], ['risk','Risk durumları'],
  ['sinif','Öneri sınıfları'], ['adim','Yedi adım'], ['test','Ek testler'], ['kah','MI ve troponin'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];

function kl03aSekil(id, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl03a_${id}"></div><p class="viz-cap">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/03a'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 3 · Ders 03a',
  baslik: 'Kalp dışı cerrahide preoperatif kardiyak risk değerlendirmesi',
  lede: 'Kalp dışı cerrahiden önce kardiyak risk; öykü, fonksiyonel kapasite ve cerrahinin riski birlikte ele alınarak basamaklı bir algoritmayla değerlendirilir. [[K7 s. 705–710]]',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${KL03A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl03a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03a-ana"><h2>Bölüm 3’ün ana kavramları</h2>
<p class="intro">Bölümün ana kavramları, her kalp hastalığında korunacak ve kaçınılacak hemodinamik değişkenleri özetler; ayrıntılar bölümün sonraki derslerindedir. [[K7 s. 702–704]]</p>
${kl03aSekil('hedefler', 'Hastalığa göre hemodinamik hedefler', 'Bir hastalık seçin: her değişkenin göstergesinde korunacak aralık yeşil, kaçınılacak azalma ya da artış kırmızı okla gösterilir. [[K7 s. 702–704]]', 'Şematik özet; göstergeler yönü gösterir, nicel değildir.')}
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Durum</th><th>Ana nokta</th></tr></thead><tbody>
<tr><td>Hipertansiyon (<a href="#/dersler/klinik/03b">03b</a>)</td><td>Kan basıncı denetimi ne olursa olsun indüksiyonda abartılı hipotansiyon, entübasyonda abartılı hipertansiyon görülebilir. [[K7 s. 702]]</td></tr>
<tr><td>İskemik kalp hastalığı (<a href="#/dersler/klinik/03c">03c</a>, <a href="#/dersler/klinik/03d">03d</a>)</td><td>Yaygın koroner hastalık, geçirilmiş MI ya da ventrikül işlev bozukluğu kardiyovasküler komplikasyon riski taşır. [[K7 s. 702]] Antianginal ilaçların, özellikle β-blokerlerin ani kesilmesi iskemi ataklarında rebound artışa yol açabilir. [[K7 s. 702]] Öncelik miyokard gereksinim–sunum dengesidir: otonom kalp hızı ve kan basıncı artışları daha derin anestezi, adrenerjik blokaj, vazodilatör ya da bunların birleşimiyle denetlenir. [[K7 s. 702–703]] Ağır koroner hastalık ve majör ya da çoklu risk etkeninde en küçük girişimler dışında arter içi basınç izlemi makuldür; uzun, büyük sıvı kayması ya da kanamalı girişimlerde santral venöz (nadiren pulmoner arter) basıncı izlenebilir. [[K7 s. 703]]</td></tr>
<tr><td>Mitral darlık (<a href="#/dersler/klinik/03e">03e</a>)</td><td>Varsa sinüs ritmi korunur; taşikardi, kalp debisinde büyük artış, hipovolemi ve sıvı yüklenmesinden kaçınılır. [[K7 s. 703]]</td></tr>
<tr><td>Mitral yetersizlik (<a href="#/dersler/klinik/03e">03e</a>)</td><td>Yönetim yetersizliğin şiddetine ve sol ventrikül işlevine göre ayarlanır; yavaş kalp hızı ve art yükte akut artış yetersizliği ağırlaştırır. [[K7 s. 703]]</td></tr>
<tr><td>Aort darlığı (<a href="#/dersler/klinik/03f">03f</a>)</td><td>Normal sinüs ritmi, kalp hızı, damar direnci ve damar içi hacim korunur; zamanında atriyal sistolün kaybı, özellikle taşikardiyle birlikte, hızlı kötüleşmeye yol açar. [[K7 s. 703]]</td></tr>
<tr><td>Aort yetersizliği (<a href="#/dersler/klinik/03f">03f</a>)</td><td>Bradikardi ve SVR artışı geri kaçış hacmini artırır, taşikardi iskemiye katkıda bulunabilir; aşırı miyokard depresyonundan kaçınılır. [[K7 s. 703]] Kompansatuvar ön yük korunur, ancak aşırı sıvı kolayca pulmoner ödem yapar. [[K7 s. 703]]</td></tr>
<tr><td>Doğumsal kalp hastalığı (<a href="#/dersler/klinik/03g">03g</a>)</td><td>SVR’nin PVR’ye göre artması soldan sağa, PVR’nin SVR’ye göre artması sağdan sola şantı artırır. [[K7 s. 703]] Yönü ne olursa olsun şant varsa serebral ya da koroner paradoks emboliyi önlemek için intravenöz sıvılarda hava kabarcığı ve partikül titizlikle dışlanır. [[K7 s. 704]]</td></tr>
<tr><td>Fallot tetralojisi (<a href="#/dersler/klinik/03g">03g</a>)</td><td>Damar içi hacim ve SVR korunur; asidoz ya da aşırı hava yolu basıncı gibi PVR’yi artıran etkenlerden kaçınılır. [[K7 s. 704]] Sağdan sola şant inhalasyon ajanlarının alımını yavaşlatır, intravenöz ajanların başlangıcını hızlandırabilir. [[K7 s. 704]]</td></tr>
<tr><td>Kalp nakli (<a href="#/dersler/klinik/03h">03h</a>)</td><td>Kalp tümüyle denervedir; refleks kalp hızı artışı olmadığından hasta hızlı vazodilatasyona duyarlıdır. [[K7 s. 704]] Miyokard nöronlarında katekolamin deposu bulunmadığından efedrin gibi dolaylı vazopresörler doğrudan etkili ajanlardan daha az etkilidir. [[K7 s. 704]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl03a-neden"><h2>Kardiyak risk neden ayrıca değerlendirilir?</h2>
<p class="intro">Hipertansif, iskemik, doğumsal ve kapak hastalıkları anestezide en sık karşılaşılan hastalıklar arasındadır ve perioperatif morbidite ile mortalitenin başlıca nedenidir. [[K7 s. 704]]</p>
${kl03aSekil('yuk', 'Anestezi ve cerrahinin dolaşıma bindirdiği yükler', 'Bir yük seçin: dolaşımın neresine bindiği hareketli modelde gösterilir; “Sempatiğe bağımlı hasta”da anestezi sempatik tonusu kaldırınca basınç izi çöker. [[K7 s. 704]]', 'Kalp, akciğer ve damar devresi şematiktir; arter basıncı izi nicel değildir.')}
<p>Cerrahiye nöroendokrin yanıt; anestezik ajanların dolaşım etkileri, endotrakeal entübasyon, pozitif basınçlı ventilasyon, kan kaybı, sıvı kaymaları ve vücut sıcaklığındaki değişiklikler çoğu zaman zayıflamış kalbe ek yük bindirir. [[K7 s. 704]] Anesteziklerin çoğu kalbi baskılar, damarları genişletir ya da ikisini birden yapar. [[K7 s. 704]]</p>
<p>Kalp yetersizliği ya da akut kan kaybı nedeniyle artmış sempatik etkinliğe bağımlı hastada doğrudan dolaşım etkisi olmayan bir anestezik bile belirgin dolaşım depresyonu yapabilir. [[K7 s. 704]] Anestezinin sempatik etkinliği azaltması akut dolaşım kollapsına yol açabilir. [[K7 s. 704]]</p>
<div class="cols">
<div class="card"><h3>Sayılar</h3><p>Kalp dışı cerrahi sonrası ölümlerin %25–50’si kardiyovasküler komplikasyonlara bağlıdır. [[K7 s. 705]] Kalp hastalığı olanlarda en sık tanılar perioperatif MI, pulmoner ödem, sistolik ve diyastolik kalp yetersizliği, aritmi, inme ve tromboembolidir. [[K7 s. 705]] Edinsel kalp hastalığı yaşla artar; 65 yaş üstü hasta sayısının önümüzdeki 20 yılda belirgin artması beklenir. [[K7 s. 705]]</p></div>
<div class="card"><h3>Kardiyak risk</h3><p>Kardiyak risk, intraoperatif ya da postoperatif ölümcül veya yaşamı tehdit eden kardiyak komplikasyon olasılığıdır. [[K7 s. 705]] Cerrahi dışı hastadaki tedavi ilkeleri perioperatif dönemde de geçerlidir. [[K7 s. 705]]</p></div>
<div class="card"><h3>Ajan değil, kullanım</h3><p>Ajan seçimi çoğu zaman çok önemli değildir; belirleyici olan ajanın nasıl kullanıldığı ve hastanın patofizyolojisiyle nasıl etkileştiğidir. [[K7 s. 705]] Bunun için normal kalp fizyolojisi, ajanların dolaşım etkileri ve hastalığın tedavisi bilinmelidir. [[K7 s. 704]]</p></div>
<div class="card"><h3>Kılavuzlar</h3><p>ACC ile AHA sedasyon ve anesteziyle de ilgili çok sayıda kılavuz yayımlar. [[K7 s. 705]] Kılavuzlar yeni kanıtla değiştiğinden güncel sürüm ve bulunulan ülkenin kılavuzları izlenmelidir. [[K7 s. 705]]</p></div>
</div></section>

<section class="wrap blk ders-sec" id="kl03a-oyku"><h2>Öykü, fonksiyonel kapasite ve muayene</h2>
<p class="intro">ACC/AHA kılavuzlarına göre ek kardiyak değerlendirme gereksinimini belirleyen başlıca öğe hastanın öyküsüdür. [[K7 s. 705]]</p>
${kl03aSekil('met', 'Günlük işlerden fonksiyonel kapasiteye', 'Bir etkinlik seçin: top, etkinliğin enerji gereksinimi basamağına çıkar; basamağın rengi algoritmadaki sonucu gösterir. [[K7 s. 706]][[K7 s. 710]]', 'Basamak yükseklikleri kitaptaki 4 ve 10 MET sınırlarına göre çizilmiştir (Tablo 21–1); etkinliklerin basamak içindeki yeri şematiktir.')}
${kl03aSekil('kapasite_res', '4 MET eşiği · Bir kat merdiven ve düz yürüme', 'Fonksiyonel kapasitenin 4 MET sınırını klinik örneklerle inceleyin. [[K7 s. 706]]', '')}
${kl03aSekil('muayene_res', 'Preoperatif kardiyak muayene ve cihaz öyküsü', 'Aort odağını dinleme, sol infraklaviküler iz ve istirahat EKG’si. [[K7 s. 706]] [[K7 s. 711]]', '')}
<p>Öyküde implante kardiyoverter-defibrilatör, koroner stent ve diğer girişimler sorulur; günlük yaşam işlerini yapabilme, fonksiyonel kapasitenin göstergesidir. [[K7 s. 706]] Kalp hastalığı olan ileri yaştaki hasta egzersizi iyi tolere ediyorsa, az eforla nefesi daralan benzerinden muhtemelen daha düşük risk taşır. [[K7 s. 706]]</p>
<div class="cols cols-3">
<div class="card"><h3>4 MET’e kadar</h3><p>Kendi bakımını yapma (yemek, giyinme, tuvalet); ev içinde dolaşma; düz yolda saatte 3,2–4,8 km hızla 1–2 blok yürüme; toz alma, bulaşık gibi hafif ev işleri. [[K7 s. 706]]</p></div>
<div class="card"><h3>4 MET ve üstü</h3><p>Bir kat merdiven ya da yokuş çıkma; düz yolda saatte 6,4 km yürüme; kısa mesafe koşma; yer ovma, ağır mobilya kaldırma; golf, bowling, dans, çiftler tenisi, top atma. [[K7 s. 706]]</p></div>
<div class="card"><h3>10 MET’ten fazla</h3><p>Yüzme, tekler tenisi, Amerikan futbolu, basketbol, kayak gibi yorucu sporlar. [[K7 s. 706]]</p></div>
</div>
<p>Kalp hastalarında sık eşlik eden obstrüktif akciğer hastalığı, böbrek işlevinde azalma ve diabetes mellitus sorgulanır. [[K7 s. 706]] Her hastada fizik muayene yapılır, kalp ve akciğerler dinlenir. [[K7 s. 706]] Elektif cerrahi adayında aort darlığını düşündüren sert sistolik üfürüm ek ultrason değerlendirmesini büyük olasılıkla gerektirir, çünkü aort darlığı kalp dışı cerrahi riskini belirgin artırır. [[K7 s. 706]]</p></section>

<section class="wrap blk ders-sec" id="kl03a-risk"><h2>Riski artıran ve cerrahiyi erteleten durumlar</h2>
<p class="intro">Bazı durumlar perioperatif riski artırır; aktif kardiyak durumlar ise acil olmayan her girişimden önce kardiyoloji değerlendirmesi ve yoğun tedavi gerektirir. [[K7 s. 705–707]]</p>
${kl03aSekil('risk', 'Risk etkeni mi, aktif durum mu?', 'Bir durum seçin: iki karar noktasında izlediği dal ve sonucu (erteleme, MACE tahmini ya da düşük risk) görünür. [[K7 s. 705–707]][[K7 s. 710]]', 'Durum listeleri aşağıdaki kartlardadır.')}
<div class="cols">
<div class="card"><h3>Artmış riskle ilişkili durumlar</h3><ul>
<li>İskemik kalp hastalığı: geçirilmiş MI, EKG kanıtı, göğüs ağrısı [[K7 s. 706]]</li>
<li>Konjestif kalp yetersizliği: dispne, pulmoner ödem [[K7 s. 707]]</li>
<li>Serebrovasküler hastalık (inme) [[K7 s. 707]]</li>
<li>Yüksek riskli cerrahi: vasküler, torasik [[K7 s. 707]]</li>
<li>Diabetes mellitus [[K7 s. 707]]</li>
<li>Preoperatif kreatinin &gt;2 mg/dL [[K7 s. 707]]</li></ul></div>
<div class="card"><h3>Aktif (majör) kardiyak durumlar</h3><ul>
<li>Kararsız koroner sendromlar: yakın zamanda MI, kararsız angina [[K7 s. 707]]</li>
<li>Dekompanse kalp yetersizliği [[K7 s. 707]]</li>
<li>Anlamlı aritmiler [[K7 s. 707]]</li>
<li>Ağır kapak hastalığı [[K7 s. 707]]</li></ul>
<p>MI’ın “aktif” sayılması: son 7 gün içinde ya da risk altında miyokardla birlikte son 1 ay içinde. [[K7 s. 707]]</p></div>
</div>
<p>Risk altında miyokard bulunmayan eski bir MI ise kalp dışı cerrahi sonrası perioperatif enfarktüs için düşük risk sayılır. [[K7 s. 707]] Ayrım pratikte şudur: risk etkenleri MACE riskinin tahminine girer ve algoritmada ilerlenir; aktif durumda ise önce kardiyoloji değerlendirmesi ve tedavi gelir, yalnız acil girişim beklemez. [[K7 s. 705]][[K7 s. 707]][[K7 s. 710]]</p></section>

<section class="wrap blk ders-sec" id="kl03a-sinif"><h2>Kılavuz önerilerini okuma</h2>
<p class="intro">ACC/AHA önerileri yarar–risk dengesine göre dört sınıfa, dayandıkları kanıt ise üç düzeye ayrılır. [[K7 s. 707]]</p>
${kl03aSekil('sinif', 'Öneri sınıfı ve kanıt düzeyi', 'Bir sınıf seçin: terazi yarar–risk dengesine göre eğilir ve kirişi algoritmadaki rengi alır; bir düzey seçin: piramitte kanıtın gücü görünür. [[K7 s. 707]][[K7 s. 710]]', 'Terazideki ağırlık sayıları şematiktir; yalnız >>>, >>, ≥ ve “yarar yok” sırasını gösterir.')}
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Sınıf</th><th>Yarar–risk</th><th>Algoritmadaki renk</th></tr></thead><tbody>
<tr><td>I</td><td>yarar &gt;&gt;&gt; risk</td><td>yeşil</td></tr>
<tr><td>IIa</td><td>yarar &gt;&gt; risk</td><td>sarı</td></tr>
<tr><td>IIb</td><td>yarar ≥ risk</td><td>turuncu</td></tr>
<tr><td>III</td><td>yarar yok ya da zarar</td><td>kırmızı</td></tr>
</tbody></table></div>
<p>Kanıt düzeyleri: A çok sayıda randomize çalışma, B sınırlı çalışma ya da randomize olmayan çalışmalar, C uzman uzlaşısı ya da olgu çalışmaları. [[K7 s. 707]] Renkler kitaptaki basamaklı algoritma şeklinde kullanılır. [[K7 s. 710]] Algoritmada “ek test yok (sınıf III: yarar yok)” kutusu, o hastada testin yarar sağlamadığını söyler; sınıf I ise yapılması gereken işi gösterir. [[K7 s. 707]][[K7 s. 709–710]]</p>
<h3>Sınıf I öneriler</h3><ol>
<li>Acil kalp dışı cerrahi gereken hasta perioperatif gözetim ve postoperatif risk etkeni yönetimiyle ameliyathaneye alınır. [[K7 s. 707]]</li>
<li>Aktif kardiyak durumu olan hasta kardiyoloğa değerlendirtilir ve ACC/AHA kılavuzlarına göre tedavi edilir. [[K7 s. 707]]</li>
<li>Düşük riskli girişim geçecek hasta cerrahiye alınır. [[K7 s. 707]]</li>
<li>Egzersiz toleransı düşük (&lt;4 MET) ve bilinen risk etkeni olmayan hasta cerrahiye alınır. [[K7 s. 707]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl03a-adim"><h2>Koroner arter hastalığında yedi adımlı değerlendirme</h2>
<p class="intro">Algoritma, majör olumsuz kardiyak olay (MACE; ör. perioperatif ölüm ya da MI) riskini cerrahinin niteliği ve hasta özellikleriyle birlikte tahmin eder. [[K7 s. 707–708]]</p>
${kl03aSekil('algoritma', 'Basamaklı perioperatif kardiyak değerlendirme', 'Bir hasta yolu seçin: hasta işareti karar noktalarından (eşkenar dörtgen) geçerek ilgili eyleme ilerler. [[K7 s. 709–710]]', 'Renkler öneri sınıfını gösterir: I yeşil, IIa sarı, IIb turuncu, III kırmızı. [[K7 s. 710]]')}
<ol class="iskelet">
<li><b>Aciliyet.</b> Koroner arter hastalığı (KAH) risk etkeni ya da bilinen KAH’ı olan hastada önce cerrahinin aciliyeti belirlenir; acilse yönetimi etkileyecek klinik risk etkenleri saptanıp uygun izlem ve yönetimle cerrahiye geçilir. [[K7 s. 710]] Semptomatik kalp yetersizliği, kapak hastalığı ya da aritmide kılavuzun ilgili bölümlerine bakılır. [[K7 s. 710]]</li>
<li><b>Akut koroner sendrom.</b> Cerrahi ivedi ya da elektifse AKS aranır; varsa hasta UA/NSTEMI ve STEMI kılavuzlarına uygun kılavuza dayalı tıbbi tedavi (GDMT) için kardiyolojiye gönderilir; tedaviden sonra Adım 3’e dönülür. [[K7 s. 709–710]]</li>
<li><b>MACE riski.</b> Stabil KAH risk etkenleri varsa birleşik klinik/cerrahi risk tahmin edilir: American College of Surgeons NSQIP risk hesaplayıcısı ya da Revize Kardiyak Risk İndeksi (RCRI) ile cerrahi riskin birlikte değerlendirilmesi. [[K7 s. 708]][[K7 s. 710]] Çok düşük riskli göz cerrahisi birden çok risk etkeninde bile düşük, büyük vasküler cerrahi az risk etkeninde bile artmış risk taşır. [[K7 s. 710]]</li>
<li><b>Düşük risk (&lt;%1).</b> Ek test gerekmez (test sınıf III: yarar yok); hasta cerrahiye alınır. [[K7 s. 709–710]]</li>
<li><b>Artmış risk.</b> Fonksiyonel kapasite nesnel bir ölçüt ya da Duke Aktivite Durum İndeksi (DASI) ile belirlenir. [[K7 s. 710]] Orta, iyi ya da mükemmel kapasitede (&gt;4 MET) ek değerlendirme yapılmadan cerrahiye geçilir: mükemmel (&gt;10 MET) için sınıf IIa, orta/iyi (4–10 MET) için sınıf IIb. [[K7 s. 709–710]]</li>
<li><b>Düşük ya da bilinmeyen kapasite (&lt;4 MET).</b> Hasta ve perioperatif ekiple ek testin karar vermeyi (asıl cerrahiyi yapma, CABG ya da PCI’yi kabul etme) ya da bakımı değiştirip değiştirmeyeceği konuşulur. [[K7 s. 710]] Değiştirecekse farmakolojik stres testi uygundur (sınıf IIa); kapasitesi bilinmeyen hastada egzersiz stres testi makul olabilir. [[K7 s. 709–710]] Test anormalse yaygınlığına göre koroner anjiyografi ve revaskülarizasyon düşünülür (kılavuza göre revaskülarizasyon sınıf I); ardından GDMT ile cerrahi ya da alternatif strateji uygulanır. [[K7 s. 709–710]] Test normalse GDMT ile cerrahiye geçilir. [[K7 s. 710]]</li>
<li><b>Test kararı değiştirmeyecekse.</b> GDMT ile cerrahiye geçilir ya da alternatif strateji düşünülür: cerrahi endikasyonunun noninvaziv tedavisi (ör. kanserde radyoterapi) ya da palyasyon. [[K7 s. 710]]</li></ol>
<p>Algoritmanın mantığı iki eşiğe dayanır: MACE riski %1’in altındaysa ya da kapasite 4 MET’in üzerindeyse test yapılmaz. [[K7 s. 710]] Test yalnız sonucu hastanın ya da ekibin kararını değiştirecekse istenir; aksi hâlde hasta GDMT ile ameliyata alınır. [[K7 s. 710]]</p>
<p>Kılavuzlar kalp yetersizliği, kapak hastalığı ve aritmiler için ayrıca öneri verir; bunlar <a href="#/dersler/klinik/03d">03d</a>, <a href="#/dersler/klinik/03e">03e</a> ve <a href="#/dersler/klinik/03f">03f</a> derslerindedir. [[K7 s. 710]]</p>
<div class="note plain"><b>Atlas notu · Güncel kılavuz.</b> Kitap 2014 ACC/AHA algoritmasını aktarır; bu yaklaşım 2024 AHA/ACC kılavuzuyla güncellenmiştir. EDAIC için Avrupa’daki 2022 ESC kalp dışı cerrahi kılavuzunu da bilin.</div></section>

<section class="wrap blk ders-sec" id="kl03a-test"><h2>Ek preoperatif testler: ne zaman yararlı?</h2>
<p class="intro">Ek test, sonucu yönetimi değiştirecekse yapılır; düşük riskli cerrahi öncesinde rutin tarama yarar sağlamaz. [[K7 s. 711]]</p>
${kl03aSekil('test', 'Hasta profiline göre ek test', 'Bir hasta profili seçin: ısı haritasında o sütun vurgulanır; her test uygun, uygun olabilir ya da yarar yok olarak renklenir. [[K7 s. 711]]', 'Öneri gücü kitap tablosunun (Tablo 21–2) ifadesine göre üç kademede gösterilmiştir; boş hücre, tablonun o profil için öneri vermediğini gösterir.')}
${kl03aSekil('stres_res', 'Dobutamin stres ekokardiyografisi düzeneği', 'Artmış risk ve düşük kapasitede karar değiştirecekse farmakolojik stres testi yapılır. [[K7 s. 710–711]]', '')}
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Test</th><th>Uygun</th><th>Uygun olabilir / düşünülebilir</th><th>Yarar yok</th></tr></thead><tbody>
<tr><td>İstirahat 12 derivasyonlu EKG</td><td>Bilinen koroner kalp hastalığı ya da önemli yapısal kalp hastalığı (düşük riskli cerrahi dışında)</td><td>Asemptomatik hasta (düşük riskli cerrahi dışında)</td><td>Düşük riskli cerrahi geçecek asemptomatik hastada rutin EKG</td></tr>
<tr><td>Sol ventrikül işlevi</td><td>Nedeni bilinmeyen dispne; dispnesi kötüleşen ya da kliniği değişen kalp yetersizliği</td><td>Klinik olarak stabil hastada yeniden değerlendirme</td><td>Rutin değerlendirme</td></tr>
<tr><td>Egzersiz stres testi (iskemi ve kapasite)</td><td>Artmış risk + mükemmel kapasite: test yapmadan cerrahi</td><td>Artmış risk + bilinmeyen kapasite: yönetimi değiştirecekse kapasite için test; orta–iyi kapasite: test yapmadan cerrahi; düşük ya da bilinmeyen kapasite: iskemi için kardiyak görüntülemeli test</td><td>Düşük riskli cerrahi öncesi rutin noninvaziv stres testi</td></tr>
<tr><td>Kardiyopulmoner egzersiz testi</td><td>–</td><td>Artmış riskli girişim</td><td>–</td></tr>
<tr><td>Farmakolojik stres testi (dobutamin stres ekokardiyografisi ya da miyokard perfüzyon görüntülemesi)</td><td>Artmış risk + düşük kapasite, yönetimi değiştirecekse</td><td>–</td><td>Düşük riskli cerrahi öncesi rutin tarama</td></tr>
<tr><td>Koroner anjiyografi</td><td>–</td><td>–</td><td>Rutin preoperatif anjiyografi</td></tr>
</tbody></table></div>
<p>Tablo iki kuralı tekrarlar: düşük riskli cerrahide rutin EKG ve noninvaziv stres testi yarar sağlamaz; artmış riskte ise testi kapasite ve sonucun yönetime etkisi belirler. [[K7 s. 711]] Fonksiyonel kapasitesi mükemmel ya da orta–iyi olan hastada egzersiz testi yapılmadan cerrahiye geçilebilir, kapasitesi düşük olanda yönetimi değiştirecekse farmakolojik stres testi seçilir. [[K7 s. 711]]</p></section>

<section class="wrap blk ders-sec" id="kl03a-kah"><h2>Koroner arter hastalığı: MI’dan sonra ne zaman, troponin ne anlatır?</h2>
<p class="intro">MI ile kalp dışı cerrahi arasındaki süre kısaldıkça perioperatif risk artar. [[K7 s. 707]][[K7 s. 712]]</p>
${kl03aSekil('mi', 'MI’dan bu yana geçen süre', 'Günü kaydırın ve risk altında miyokard olup olmadığını seçin: sol ventrikül kesitinde enfarkt ve çevresindeki risk altındaki miyokard, şeritte hastanın hangi zaman bandında kaldığı görünür. [[K7 s. 707]][[K7 s. 712]]', 'Kesit ve zaman ekseni şematiktir (eksen orantısız); eşikler kitaptaki 7 gün, 1 ay, 60 gün ve 6 aydır.')}
<p>Koroner girişimle tedavi edilmemiş MI’dan sonra kalp dışı cerrahi için en az 60 gün geçmesi önerilir; cerrahiden önceki 6 ay içindeki MI artmış perioperatif mortaliteyle ilişkilidir. [[K7 s. 712]] İleri yaş ve kırılganlık da akut koroner sendrom ve inme riskini artırır. [[K7 s. 712]]</p>
<p>Cerrahiden sonra şaşırtıcı sayıda asemptomatik hastada troponin yüksek bulunur; bu bulgu başka MI kanıtı olmasa da miyokard hasarını gösterir ve riskin belirgin arttığına işaret eder. [[K7 s. 712]] Kime troponin bakılacağı ve testi “pozitif” çıkan hastaya ne yapılacağı tartışmalıdır. [[K7 s. 712]] İskemik kalp hastalığının tedavisi ve hazırlığı <a href="#/dersler/klinik/03c">03c</a> dersindedir.</p>
<div class="note plain"><b>Atlas notu · Troponin.</b> Kitap troponin taramasını tartışmalı bırakır. 2022 ESC kılavuzu, kardiyovasküler hastalığı ya da risk etkeni (65 yaş ve üstü dahil) olan hastada orta ve yüksek riskli cerrahiden önce ve sonraki 24. ile 48. saatte yüksek duyarlıklı troponin ölçümünü önerir.</div></section>

<section class="wrap blk ders-sec" id="kl03a-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03a-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03a-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>72 yaşında, dört yıl önce MI geçirmiş, diyabetik ve kreatinini 2,3 mg/dL olan bir hasta elektif açık aort cerrahisine hazırlanıyor. Bir kat merdiveni dinlenmeden çıkamıyor. Ameliyat öncesi kardiyak değerlendirmenizi adım adım anlatın.</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Önce cerrahinin aciliyetini ve AKS, dekompanse kalp yetersizliği, anlamlı aritmi ya da ağır kapak hastalığı gibi aktif bir durum olup olmadığını sorarım. [[K7 s. 707]][[K7 s. 710]]</li>
<li>Öyküde stent, ICD ve önceki girişimleri; muayenede kalp ve akciğer sesleri ile aort darlığını düşündüren üfürümü ararım. [[K7 s. 706]]</li>
<li>İskemik kalp hastalığı, diyabet, kreatinin &gt;2 mg/dL ve vasküler cerrahi risk etkenleridir; MACE riskini NSQIP ya da RCRI ile cerrahi riski birleştirerek artmış olarak tahmin ederim. [[K7 s. 706–710]]</li>
<li>Bir kat merdiven çıkamaması kapasitenin 4 MET’in altında olduğunu düşündürür; bu nedenle Adım 6’ya geçerim. [[K7 s. 706]][[K7 s. 710]]</li>
<li>Test hastanın ya da ekibin kararını değiştirecekse farmakolojik stres testi isterim; anormalse anjiyografi ve revaskülarizasyonu, normalse GDMT ile cerrahiyi planlarım. [[K7 s. 710]]</li>
<li>Bilinen koroner hastalıkta istirahat EKG’si uygundur; rutin LV değerlendirmesi ve rutin anjiyografi istemem. [[K7 s. 711]]</li>
<li>Ameliyattan sonra asemptomatik troponin yüksekliğinin miyokard hasarı ve artmış riskle ilişkili olduğunu, ancak yönetiminin tartışmalı olduğunu bilirim. [[K7 s. 712]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Yedi adımlı algoritmayı aciliyet → AKS → MACE riski → %1 eşiği → 4 MET eşiği → testin kararı değiştirip değiştirmediği dallarıyla çizin; dallara öneri sınıflarını yazın. [[K7 s. 709–710]]</div>
<h3>Olası ek sorular</h3><ul><li>Hasta bir hafta önce MI geçirmiş olsaydı ne yapardınız?</li><li>Öneri sınıfları ve kanıt düzeyleri ne anlama gelir?</li><li>Göz cerrahisi geçecek aynı hastada yaklaşımınız nasıl değişirdi?</li><li>Stres testi anormal çıkan kanser hastasında hangi alternatifler vardır?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03a-ozet"><h2>Özet</h2><ul class="ozet">
<li>Kalp dışı cerrahi sonrası ölümlerin %25–50’si kardiyovaskülerdir; değerlendirmenin temeli öykü, fonksiyonel kapasite ve muayenedir. [[K7 s. 705–706]]</li>
<li>Kararsız koroner sendrom, dekompanse kalp yetersizliği, anlamlı aritmi ve ağır kapak hastalığı acil olmayan cerrahiyi erteletir. [[K7 s. 707]]</li>
<li>MACE riski cerrahi ve hasta özellikleriyle birlikte tahmin edilir; risk &lt;%1 ya da kapasite &gt;4 MET ise ek test gerekmez. [[K7 s. 710]]</li>
<li>Düşük ya da bilinmeyen kapasitede test ancak kararı veya bakımı değiştirecekse yapılır; rutin LV değerlendirmesi ve anjiyografi önerilmez. [[K7 s. 710–711]]</li>
<li>Koroner girişimle tedavi edilmemiş MI’dan sonra en az 60 gün beklenir; postoperatif asemptomatik troponin yüksekliği artmış riski gösterir. [[K7 s. 712]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03a"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/02d">← Cerrahi hava yolu, ekstübasyon, komplikasyonlar ve zor hava yolu yönetimi</a><a href="#/dersler/klinik/03b">Sonraki: Hipertansiyon: patofizyoloji ve perioperatif yönetim →</a></nav></section>`
};
