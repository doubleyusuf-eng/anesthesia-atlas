VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03e-1'] = {
  no: 1, kagit: 'Paper B · Klinik anestezi', kok: 'Mitral darlıkta fizyoloji ve anestezi', kaynak: '[[K7 s. 757–761]]',
  onermeler: [
    {t:'Belirtiler genellikle mitral kapak alanı 2,5 cm²’nin altına indiğinde başlar.', d:false, n:'Belirtiler genellikle normalde 4–6 cm² olan alan 1,5 cm²’nin altına indiğinde, 20–30 yıl sonra ortaya çıkar. [[K7 s. 757]]'},
    {t:'Atriyal fibrilasyonda atriyal sistolün kaybı, aynı debi için darlıktan geçen diyastolik akımı ve gradyanı artırır.', d:true, n:'Atriyal sistol normalde ventrikül dolumunun %20–30’unu sağlar; kaybolunca aynı debi için daha yüksek akım ve gradyan gerekir. [[K7 s. 758]]'},
    {t:'Mitral darlıkta pulmoner kapiller kama basıncı sol ventrikül diyastol sonu basıncını doğru yansıtır.', d:false, n:'Kama basıncı kapak boyunca gradyanı yansıtır, sol ventrikül diyastol sonu basıncını yansıtması gerekmez. [[K7 s. 760]]'},
    {t:'İndüksiyon sonrası hipotansiyonda fenilefrin efedrine tercih edilir.', d:true, n:'Fenilefrinin β-adrenerjik agonist etkisi yoktur, bu yüzden taşikardi yapmaz; vazopressin ve norepinefrin de kullanılabilir. [[K7 s. 761]]'},
    {t:'İntraoperatif taşikardiyi denetlemek için tercih edilen opioid meperidindir.', d:false, n:'Anestezi opioidle derinleştirilebilir, ancak meperidin bu amaçla kullanılmaz; β-bloker olarak esmolol ya da metoprolol seçilir. [[K7 s. 760]]'}
  ]
};
VERI.sorular['kl03e-2'] = {
  no: 2, kagit: 'Paper B · Klinik anestezi', kok: 'Mitral yetersizlik', kaynak: '[[K7 s. 761–765]]',
  onermeler: [
    {t:'Sistemik vasküler direncin azalması regürjitan hacmi azaltır.', d:true, n:'SVR’nin azalması ya da ortalama sol atriyum basıncının artması geri kaçan hacmi azaltır, ileri atım hacmini artırır. [[K7 s. 762]] [[K7 s. 764]]'},
    {t:'Anestezi sırasında kalp hızının 60 vuru/dk’nın altında tutulması önerilir.', d:false, n:'Bradikardi diyastol sonu hacmini artırıp anulusu genişleterek regürjitan hacmi artırır; hedef 80–100 vuru/dk’dır. [[K7 s. 764]]'},
    {t:'Regürjitan fraksiyonun %60’ı aşması ağır hastalıkla ilişkilidir.', d:true, n:'%30’un altı genellikle hafif, %30–60 orta belirtiyle seyreder; %60’ın üstü ağır hastalıktır. [[K7 s. 762]]'},
    {t:'Akut mitral yetersizlikte tabloya daha çok düşük kalp debisi bulguları egemendir.', d:false, n:'Akut yetersizlikte atriyum kompliyansı normal ya da azalmıştır ve pulmoner konjesyon ile ödem öndedir; düşük debi bulguları genişlemiş, kompliyansı artmış atriyumda öne çıkar. [[K7 s. 762]]'},
    {t:'Restriktif yaprakçık hareketinde yaprakçıklar birleşemez ve jet genellikle santraldir.', d:true, n:'Prolapsusta jet eksantrik, restriktif harekette santraldir. [[K7 s. 763–764]]'}
  ]
};
VERI.sorular['kl03e-3'] = {
  no: 3, kagit: 'Paper B · Klinik anestezi', kok: 'Kapak hastasının değerlendirilmesi ve mitral kapak prolapsusu', kaynak: '[[K7 s. 755–767]]',
  onermeler: [
    {t:'Mitral kapak prolapsusunda en sık görülen sürekli aritmi ventriküler taşikardidir.', d:false, n:'En sık sürekli aritmi paroksismal supraventriküler taşikardidir; atriyal ve ventriküler aritmiler sıktır. [[K7 s. 766]]'},
    {t:'Ventrikül hacmini azaltan manevralar prolapsusu belirginleştirir.', d:true, n:'Prolapsus ön yükü azaltan manevralarla artar; bu yüzden anestezide hipovolemiden kaçınılır. [[K7 s. 766–767]]'},
    {t:'Mitral kapak prolapsusu konnektif doku hastalıklarında, özellikle Marfan sendromunda sık görülür.', d:true, n:'Olguların çoğu sporadik ya da ailesel olsa da konnektif doku hastalıklarında sıklık yüksektir. [[K7 s. 766]]'},
    {t:'Kapak hastalığından şüphelenilen hastanın ilk değerlendirmesinde transtorasik ekokardiyografi sınıf I endikasyondur.', d:true, n:'ACC/AHA bu öneriyi verir; belirti ya da muayene bulgusundaki her değişiklik incelemenin yinelenmesini gerektirir. [[K7 s. 755]]'},
    {t:'Mitral kapak prolapsusu olan hastaların yaklaşık %15’inde ilerleyici mitral yetersizlik gelişir.', d:true, n:'Çoğu hasta normal ömür yaşar; daha küçük bir bölümde emboli ya da infektif endokardit gelişir. [[K7 s. 766]]'}
  ]
};

const KL03E_NAV = [
  ['deger','Değerlendirme'], ['ufurum','Yeni üfürüm'], ['md-pato','MD: gradyan'], ['md-sonuc','MD: sonuçlar'],
  ['md-tedavi','MD: tedavi ve izlem'], ['md-anestezi','MD: anestezi'], ['my-neden','MY: nedenler'], ['my-pato','MY: geri kaçış'],
  ['my-eko','MY: eko ve tedavi'], ['my-anestezi','MY: anestezi'], ['mkp','Prolapsus'], ['mkp-anestezi','Prolapsus: anestezi'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
const KL03E_SEKIL = (id, baslik, cap, foot) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl03e_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;

SAYFALAR['dersler/klinik/03e'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 3 · Ders 03e', baslik: 'Kapak hastalıkları: mitral darlık, mitral yetersizlik ve mitral kapak prolapsusu',
  lede: 'Mitral darlıkta taşikardi, mitral yetersizlikte bradikardi neden tehlikelidir? Kapak hastasını ameliyattan önce nasıl değerlendirir, anesteziyi her mitral lezyonun fizyolojisine göre nasıl ayarlarsınız?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${KL03E_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl03e-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03e-deger"><h2>Kapak hastasını ameliyattan önce değerlendirme</h2>
<p class="intro">Lezyon ve nedeni ne olursa olsun değerlendirme; lezyonun türünü ve ağırlığını, hemodinamik önemini, ventrikül işlevini ve akciğer, böbrek ya da karaciğerdeki ikincil etkileri ortaya koymayı amaçlar. [[K7 s. 754]]</p>
${KL03E_SEKIL('degerlendirme','Bir bulguya dokunun: dolaşımın neresinden geliyor?','Dolaşım şemasında sol ve sağ kalp yetersizliği bulguları, embolik nörolojik defisit, karaciğer konjesyonu ve ortostatik hipotansiyon ayrı ayrı açılır. [[K7 s. 755–756]]','Şematik dolaşım: kalp kesiti, akciğerler, venler, karaciğer, dalak, beyin damarları ve bacak dokusu. [[K7 s. 755–756]]')}
<p>Eşlik eden koroner arter hastalığı (KAH), özellikle yaşlılarda ve risk etkeni olanlarda atlanmamalıdır. [[K7 s. 754–755]] Ağır aort darlığı ya da yetersizliğinde anlamlı koroner tıkanıklık olmadan da miyokart iskemisi gelişebilir. [[K7 s. 755]] Risk değerlendirmesi için <a href="#/dersler/klinik/03a">Kalp dışı cerrahide preoperatif kardiyak risk değerlendirmesi</a>.</p>
<ul>
<li><b>Öykü.</b> Egzersiz kapasitesi, çabuk yorulma, ayak ödemi, nefes darlığı, ortopne ve paroksismal noktürnal dispne sorulur. [[K7 s. 755]] Göğüs ağrısı, nörolojik belirtiler ve tromboembolik olaylar da sorgulanır; valvotomi ya da kapak replasmanı gibi önceki girişimler ve sonuçları kaydedilir. [[K7 s. 755]]</li>
<li><b>İlaçlar.</b> Diüretik, vazodilatör, ACE inhibitörü, β-bloker, antiaritmik ve antikoagülan sık kullanılır. [[K7 s. 755]] Vazodilatör ön yükü, art yükü ya da ikisini azaltır; aşırısı egzersiz kapasitesini bozar ve çoğu kez önce ortostatik hipotansiyonla belli olur. [[K7 s. 755]]</li>
<li><b>Muayene.</b> En önemli bulgular konjestif kalp yetersizliğininkilerdir: solda S3 galo ve raller; sağda juguler venöz dolgunluk, hepatojuguler reflü, hepatosplenomegali ve ayak ödemi. [[K7 s. 755]] Çoğunlukla embolik kökenli nörolojik defisitler belgelenir. [[K7 s. 755]]</li>
<li><b>Ekokardiyografi.</b> Oskültasyon kapak bozukluğunu düşündürür, ekokardiyografi ise daha güvenilirdir. [[K7 s. 755]] ACC/AHA, kapak hastalığından şüphelenilen hastanın ilk değerlendirmesinde transtorasik ekokardiyografiyi (TTE) sınıf I endikasyon sayar; belirti ya da muayene bulgusundaki her değişiklik TTE’nin yinelenmesini gerektirir. [[K7 s. 755]]</li>
<li><b>Laboratuvar.</b> Hipertansiyon ve KAH için istenen tetkiklere ek olarak karaciğer işlev testleri, ağır ya da kronik sağ yetersizlikte pasif konjesyona bağlı karaciğer bozukluğunu gösterir. [[K7 s. 755–756]] Varfarinin yeterli geri çevrildiği PT/INR ile, heparininki parsiyel tromboplastin zamanıyla ameliyattan önce belgelenir. [[K7 s. 756]] EKG bulguları genellikle özgül değildir; akciğer grafisi kalp boyutunu ve pulmoner vasküler konjesyonu gösterir. [[K7 s. 756]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl03e-ufurum"><h2>İleri incelemeler ve yeni duyulan üfürüm</h2>
<p class="intro">Ekokardiyografi, görüntüleme ve kateterizasyon yalnız sonucu tedaviyi ya da sonucu değiştirecekse istenir. [[K7 s. 756]]</p>
${KL03E_SEKIL('ufurum','Üfürüm hangi akımda oluşur?','Açıklığı ve akım yönünü karşılaştırın. [[K7 s. 756–757]]','Şematik mitral kesitte noktalar akım yönünü gösterir. [[K7 s. 757]]')}
<p>Noninvaziv incelemeler çoğu kez kateterizasyonu gereksiz kılar; KAH kuşkusu varsa kateterizasyon yine gerekebilir. [[K7 s. 756]] İleri inceleme şu soruları yanıtlar: [[K7 s. 756]]</p>
<ol><li>Hemodinamik olarak en önemli kapak bozukluğu hangisi?</li><li>Saptanan lezyon ne kadar ağır?</li><li>Ventrikül işlevi ne ölçüde bozuk?</li><li>Öteki bozuklukların hemodinamik önemi ne?</li><li>KAH kanıtı var mı?</li></ol>
<p>Üfürüm, darlık ya da yetersizlik olan dar açıklıktan hızlanarak geçen kandan doğar. [[K7 s. 757]] Değerlendirme genellikle kardiyoloğa düşer, ancak daha önce saptanmamış bir üfürümü bazen anestezi ekibi bulur. [[K7 s. 756]] Asıl kaygı, bölgesel ya da genel anestezide hemodinamik kollapsa yol açabilecek tanınmamış kritik aort darlığıdır. [[K7 s. 756]] Yeni üfürümde hastanın hekimiyle görüşmek ekokardiyografi gereğine karar vermeye yardım eder; birçok merkezde ekokardiyografi ameliyat öncesi alanda, çoğu kez anestezi ekibinden biri tarafından hemen yapılabilir. [[K7 s. 757]]</p>
<p>Kapak hastalıklarının çoğu eskiden romatizmal kalp hastalığına bağlıydı; yaşlanan cerrahi toplulukta dejeneratif kapak sorunları artmaktadır. [[K7 s. 756]] 75 yaşın üstündeki her sekiz hastadan birinden fazlasında en az bir orta–ağır kapak hastalığı olabilir. [[K7 s. 756]] Hollanda’daki bir çalışmada elektif cerrahi planlanan 60 yaş üstü hastalarda aort darlığı sıklığı %2,4 bulunmuştur. [[K7 s. 756]]</p></section>

<section class="wrap blk ders-sec" id="kl03e-md-pato"><h2>Mitral darlık: dar kapak, yüksek gradyan</h2>
<p class="intro">Mitral darlık (MD) hemen her zaman romatizmal ateşin geç bir komplikasyonudur, ancak diyalize bağımlı hastalarda da görülebilir. [[K7 s. 757]]</p>
<ul>
<li>Hastaların üçte ikisi kadındır. [[K7 s. 757]]</li>
<li>Darlık süreci romatizmal kalp hastalığından en az 2 yıl sonra başlar; yaprakçıklar giderek kaynaşır ve kireçlenir. [[K7 s. 757]]</li>
<li>Belirtiler genellikle 20–30 yıl sonra, normalde 4–6 cm² olan kapak alanı 1,5 cm²’nin altına inince başlar. [[K7 s. 757]]</li>
<li>Hastaların %50’sinden azında darlık yalnızdır; ötekilerde mitral yetersizlik de vardır ve %25’e varan oranda aort kapağı da (darlık ya da yetersizlik) tutulur. [[K7 s. 757]]</li>
</ul>
<p>Romatizmal süreç yaprakçıkları kalınlaştırır, kireçlendirir ve huni biçimine sokar; anulus da kireçlenebilir. [[K7 s. 757]] Komissürler ve korda tendinealar kaynaşıp kısalır, kapakçıklar sertleşir; bu yüzden ekokardiyografide yaprakçıklar diyastolde kubbeleşir. [[K7 s. 757]]</p>
${KL03E_SEKIL('md_resim','Sol atriyumdan bakışta mitral darlık','Dar açıklığı, kaynaşmayı ve kalsifikasyonu bulun. [[K7 s. 757]]')}
${KL03E_SEKIL('md_akim','Gradyanı belirleyen etkenleri değiştirin','Kaydırıcılarla kalp hızını ve debiyi, düğmelerle kapak alanını ve ritmi değiştirin; diyastol kısaldıkça, debi arttıkça ya da atriyal katkı kaybolunca gradyan ve sol atriyum basıncı yükselir. [[K7 s. 757–758]]','Şematik: gradyan ve basınç çubukları göreli büyüklüktür; kitaptan gelen sayılar kapak alanı (4–6 ve 1,5 cm²) ile atriyal katkıdır (%20–30). [[K7 s. 757–758]]')}
<p>Anlamlı darlıkta kapak boyunca bir basınç gradyanı oluşur; bu gradyan kalp debisine, kalp hızına (diyastol süresi) ve ritme bağlıdır. [[K7 s. 757]] Debi ya da hız artınca daha kısa sürede daha çok kan geçmesi gerekir ve gradyan yükselir. [[K7 s. 758]] Sol atriyum çoğu kez belirgin genişler; bu supraventriküler taşikardileri (SVT), özellikle atriyal fibrilasyonu (AF) kolaylaştırır. [[K7 s. 758]] Atriyumdaki staz, genellikle sol atriyal apendikste trombüs oluşturur. [[K7 s. 758]] Normalde ventrikül dolumunun %20–30’unu sağlayan atriyal sistol AF’de kaybolur; aynı debi için daha yüksek diyastolik akım ve gradyan gerekir. [[K7 s. 758]]</p>
<p>Taşikardi bu yüzden iki yönden zararlıdır: diyastolü kısaltarak kapaktan geçecek akımı hızlandırır ve gradyanı yükseltir, yükselen sol atriyum basıncı da doğrudan pulmoner kapillerlere iletilir. [[K7 s. 758]] Ani başlayan hızlı AF, hem atriyal katkıyı ortadan kaldırdığı hem diyastolü kısalttığı için iki etkiyi birleştirir. [[K7 s. 758]]</p></section>

<section class="wrap blk ders-sec" id="kl03e-md-sonuc"><h2>Sol atriyumdan geriye ve ileriye yansıyan sonuçlar</h2>
<p class="intro">Sol atriyum basıncındaki artış geriye akciğerlere ve sağ kalbe, atriyumdaki pıhtı ise sistemik dolaşıma yansır. [[K7 s. 758]]</p>
${KL03E_SEKIL('md_zincir','Mitral darlık hangi yapıları etkiler?','Bir sonuç seçip dolaşımdaki yerini izleyin. [[K7 s. 758–759]]','Üstteki büyütme, basınç artışının kapillerden sıvı çıkışına etkisini şematik gösterir. [[K7 s. 758–759]]')}
<ul>
<li><b>Akut pulmoner ödem.</b> Sol atriyum basıncının ani artışı hızla pulmoner kapillerlere iletilir; ortalama kapiller basınç belirgin yükselirse sıvı transüdasyonu ödeme yol açar. [[K7 s. 758]]</li>
<li><b>Pulmoner hipertansiyon.</b> Kronik basınç artışını artan lenf akımı bir süre kısmen dengeler; sonunda damar yapısı değişir, pulmoner vasküler direnç (PVR) geri dönüşsüz artar. [[K7 s. 758]] Azalan akciğer kompliyansı ve artan solunum işi kronik dispneye katkıda bulunur. [[K7 s. 758]]</li>
<li><b>Sağ kalp.</b> Sağ ventrikül art yükünün akut ya da kronik artışı sıklıkla sağ ventrikül yetersizliğini başlatır; belirgin genişleme triküspit ya da pulmoner yetersizliğe yol açabilir. [[K7 s. 758]]</li>
<li><b>Emboli.</b> MD ile AF birlikteliğinde embolik olaylar sıktır; sol atriyumdan kopan pıhtı çoğunlukla beyne gider. [[K7 s. 758]] Pulmoner emboli, pulmoner enfarktüs, hemoptizi ve yineleyen bronşit de sıklaşır. [[K7 s. 758]]</li>
<li><b>Göğüs ağrısı.</b> KAH olmadan da hastaların %10–15’inde görülür; nedeni çoğu kez açıklanamaz, koroner emboli ya da akut sağ ventrikül basınç yüklenmesi olabilir. [[K7 s. 758]]</li>
<li><b>Ses kısıklığı.</b> Genişlemiş sol atriyum sol rekürren laringeal siniri sıkıştırabilir. [[K7 s. 758]]</li>
</ul>
<p>Saf MD’de sol ventrikül işlevi çoğu hastada korunur; %25’e varan hastada bozuksa bu, romatizmal miyokarditin kalıntı hasarını ya da eşlik eden hipertansif veya iskemik kalp hastalığını yansıtır. [[K7 s. 758]] Sol ventrikül kronik olarak az dolar ve atım hacmi düşebilir; sol atriyum, sağ ventrikül ve sağ atriyum ise çoğu kez genişlemiş ve işlevsizdir. [[K7 s. 759]] Nöraksiyel ya da genel anestezinin yaptığı vazodilatasyon periferde venöz göllenmeye ve sol ventriküle yetersiz hacim ulaşmasına yol açarak hemodinamik kollaps başlatabilir. [[K7 s. 759]] Bu hasta iki uç arasında dar bir pencerede durur: fazla sıvı ve taşikardi akciğeri, vazodilatasyon ve hipovolemi sol ventrikülü tehdit eder. [[K7 s. 758–760]]</p></section>

<section class="wrap blk ders-sec" id="kl03e-md-tedavi"><h2>Mitral darlıkta tedavi ve izlem</h2>
<p class="intro">Belirtiler başladıktan sonra hasta ortalama 5–10 yılda iş göremez hâle gelir ve bu evrede çoğu hasta 2–5 yıl içinde ölür; bu yüzden belirgin belirtiler çıkınca genellikle cerrahi düzeltme yapılır. [[K7 s. 759]]</p>
<ul>
<li><b>Balon valvüloplasti.</b> Perkütan transseptal balon valvüloplasti seçilmiş genç ya da gebe hastalarda ve cerrahi için uygun olmayan yaşlılarda kullanılabilir. [[K7 s. 759]]</li>
<li><b>Medikal tedavi.</b> Destekleyicidir: fiziksel etkinliği ve sodyumu kısıtlamak, diüretik vermek. [[K7 s. 759]] Hafif–orta belirtili hastada düşük doz β-bloker kalp hızını denetlemeye yardım eder. [[K7 s. 759]]</li>
<li><b>Antikoagülasyon.</b> Emboli öyküsü olanlar ve yüksek riskliler (40 yaş üstü; büyük atriyum ve kronik AF) genellikle antikoagüle edilir. [[K7 s. 759–760]]</li>
</ul>
<aside class="note plain"><b>Atlas notu.</b> Kitap antikoagülasyonu emboli öyküsü ve yüksek risk için “genellikle” önerir. [[K7 s. 759–760]] Güncel ACC/AHA ve ESC kılavuzlarında romatizmal MD’de AF, emboli öyküsü ya da sol atriyum trombüsü varsa K vitamini antagonistiyle antikoagülasyon önerilir; bu hastalarda doğrudan oral antikoagülan önerilmez.</aside>
<p>İnvaziv hemodinamik izlem, özellikle büyük sıvı kayması beklenen büyük ameliyatlarda sık kullanılır; transözofageal ekokardiyografi (TEE) ve noninvaziv kalp debisi monitörleri de yönetime yol gösterir. [[K7 s. 760]] Ağır hastalıkta aşırı sıvı kolayca pulmoner ödem başlatır. [[K7 s. 760]]</p>
${KL03E_SEKIL('md_iz','Mitral darlığın izlerdeki imzası','Bir iz seçin; vurgulanan dalga ya da çentik, darlığın o izdeki imzasıdır. [[K7 s. 760]]','Şematik dalga biçimleri; ölçek ve sayı içermez. [[K7 s. 760]]')}
<p>MD’de pulmoner kapiller kama basıncı (PCWP) sol ventrikül diyastol sonu basıncını değil, kapak boyunca gradyanı yansıtır. [[K7 s. 760]] Sinüs ritmindeki hastada kama basıncı izinde belirgin a dalgası ve küçülmüş y inişi, EKG’de çentikli P dalgası görülür. [[K7 s. 760]] Santral venöz basınçta belirgin cv dalgası genellikle ikincil triküspit yetersizliğini gösterir. [[K7 s. 760]] Dalgaların kökeni için <a href="#/dersler/fizyoloji/28">Kardiyak siklus</a>.</p></section>

<section class="wrap blk ders-sec" id="kl03e-md-anestezi"><h2>Mitral darlıkta anestezi: hedefler ve ilaçlar</h2>
<p class="intro">Temel hedefler: varsa sinüs ritmini korumak, taşikardiden ve kalp debisindeki büyük artışlardan kaçınmak, sıvıyı dikkatle vererek hem hipovolemiden hem sıvı yüklenmesinden korunmak. [[K7 s. 760]]</p>
${KL03E_SEKIL('md_yonetim','Ameliyathanede ne oldu? Bir durum seçin','Her durumda monitör önce sorunu, kesik çizgiden sonra kitabın önerdiği müdahalenin etkisini gösterir; müdahale ve gerekçe burada yazılır. [[K7 s. 760–761]]','Şematik monitör izi; sayısal değer gösterilmez. [[K7 s. 760–761]]')}
<p>Hastalar spinal ve epidural anestezinin vazodilatör etkisine çok duyarlı olabilir; sempatik blok daha yavaş başladığı için epidural anestezinin kuramsal olarak daha kolay yönetileceği düşünülür. [[K7 s. 760]] “İdeal” genel anestezik yoktur; ilaçlar sol ventrikülü dolduracak kadar diyastol süresi bırakacak biçimde kullanılır. [[K7 s. 760]] İndüksiyondan sonra damar tonusunu korumak için çoğu kez vazopressör gerekir. [[K7 s. 760]] Vazopressör seçiminde ölçüt, kalp hızını artırmadan damar tonusunu geri getirmektir: β-agonist etkili bir ilaç diyastolü kısaltarak az dolan sol ventrikülü daha da boş bırakır. [[K7 s. 759–761]]</p>
<div class="tbl-wrap"><table><thead><tr><th>Durum</th><th>Müdahale</th></tr></thead><tbody>
<tr><td>Taşikardi</td><td>Anesteziyi opioidle (meperidin dışında) derinleştirmek ya da β-bloker (esmolol, metoprolol) [[K7 s. 760]]</td></tr>
<tr><td>Atriyal fibrilasyon</td><td>Ventrikül hızını denetlemek [[K7 s. 761]]</td></tr>
<tr><td>Ani SVT ile belirgin hemodinamik bozulma</td><td>Kardiyoversiyon [[K7 s. 761]]</td></tr>
<tr><td>İndüksiyon sonrası hipotansiyon</td><td>Fenilefrin; β-agonist etkisi olmadığı için efedrine tercih edilir. Vazopressin ya da norepinefrin de kullanılabilir. [[K7 s. 761]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl03e-my-neden"><h2>Mitral yetersizlik: nedenler ve primer–sekonder ayrımı</h2>
<p class="intro">Mitral yetersizlik (MY) pek çok hastalığa bağlı olarak akut ya da sinsi gelişebilir. [[K7 s. 761]]</p>
${KL03E_SEKIL('my_siniflama','Bir grup seçin: neden ve onarımın anlamı','Her nedende kapak aygıtının bozulan parçası uzun eksen kesitinde ve atriyumdan bakışta gösterilir; Primer ve Sekonder sekmelerinde onarım öncesi ve sonrası sırayla oynar. [[K7 s. 761]]','Şematik uzun eksen kesiti ve sistolde atriyumdan bakış. [[K7 s. 761]] [[K7 s. 762–764]]')}
<div class="tbl-wrap"><table><thead><tr><th>Seyir</th><th>Başlıca nedenler</th></tr></thead><tbody>
<tr><td>Kronik</td><td>Romatizmal ateş (çoğu kez MD ile birlikte); kapak aygıtının konjenital ya da gelişimsel bozuklukları; mitral anulusun genişlemesi, yıkımı ya da kireçlenmesi [[K7 s. 761]]</td></tr>
<tr><td>Akut</td><td>Miyokart iskemisi ya da enfarktüsü (papiller kas işlev bozukluğu, korda tendinea yırtılması); infektif endokardit; göğüs travması [[K7 s. 761]]</td></tr>
</tbody></table></div>
<p>ACC/AHA’ya göre primer MY’de kapak aygıtının bir ya da daha çok bileşeni yetersizliğe katkıda bulunur; kapağın yapısını düzeltmek hastalığı da düzeltir. [[K7 s. 761]] Sekonder MY’de ventrikül genişlemesi yaprakçıkların birleşmesini (koaptasyon) engeller; onarım tek başına küratif değildir, altta yatan hastalık da tedavi edilmelidir. [[K7 s. 761]]</p>
<p>Seyrin akut ya da kronik olması tabloyu da belirler: akut yetersizlikte atriyumun genişlemeye zamanı olmamıştır ve akciğer konjesyonu öne çıkar, uzun süreli yetersizlikte büyük ve esnek atriyum basıncı tamponlar, düşük debi bulguları öne çıkar. [[K7 s. 762]] Bu ayrım aşağıdaki şekilde atriyum seçimiyle gösterilir.</p></section>

<section class="wrap blk ders-sec" id="kl03e-my-pato"><h2>Mitral yetersizlikte geri kaçan hacim</h2>
<p class="intro">Temel bozukluk, sistolde kanın sol atriyuma geri kaçması nedeniyle ileri atım hacminin azalmasıdır. [[K7 s. 761]]</p>
${KL03E_SEKIL('pvhalka','Basınç–hacim halkası: lezyonu seçin','Darlıkta halka küçülür ve sola kayar; kronik yetersizlikte diyastol sonu hacmi artar, ilerlemiş evrede sistol sonu hacmi de büyür. [[K7 s. 758–761]]','Şematik halkalar; eksenlerde sayı yoktur. Halkaların temeli: <a href="#/dersler/fizyoloji/31">Kardiyak basınç–hacim halkaları</a>. [[K7 s. 759]]')}
<p>Sol ventrikül genişleyerek ve diyastol sonu hacmini artırarak dengeler; geri kaçışa karşın başlangıçta sistol sonu hacmi normal kalır, hastalık ilerledikçe o da artar. [[K7 s. 761]] Hacim yüklü ventrikül böylece kanın bir kısmı atriyuma kaçsa da normal kalp debisini sürdürebilir. [[K7 s. 761–762]] Zamanla eksantrik sol ventrikül hipertrofisi ve ilerleyici kontraktilite kaybı gelişir. [[K7 s. 762]] Ağır MY’de regürjitan hacim ileri atım hacmini aşabilir; duvar gerilimi arttıkça miyokardın oksijen gereksinimi de artar. [[K7 s. 762]]</p>
${KL03E_SEKIL('my_fraksiyon','Sistolde kanın ne kadarı geri kaçar?','Geri kaçan payı seçin. [[K7 s. 762]] [[K7 s. 764]]','Şematik akım genişlikleri yalnız karşılaştırma içindir. [[K7 s. 762]]')}
<p>Regürjitan hacim; mitral açıklığın büyüklüğüne (ventrikül boşluğuyla değişebilir), kalp hızına (sistol süresi) ve sistolde sol ventrikül ile sol atriyum arasındaki basınç farkına bağlıdır. [[K7 s. 762]] Bu fark, sol ventrikülün iki çıkış yolunun dirençlerine, yani SVR’ye ve sol atriyum kompliyansına bağlıdır; SVR’nin azalması ya da ortalama sol atriyum basıncının artması regürjitan hacmi azaltır. [[K7 s. 762]] Klinik karşılığı şudur: ileri yöndeki direnç düştükçe ventrikül kanı aortaya daha kolay atar, atriyuma kaçan pay küçülür. [[K7 s. 762]] [[K7 s. 764]] Ventrikül boşluğu büyüdükçe açıklık da genişleyebildiği için ventrikülü gereksiz yere büyüten durumlar, örneğin bradikardi, geri kaçışı artırır. [[K7 s. 762]] [[K7 s. 764]]</p>
<div class="kl03e-kartlar">
<article class="card"><h4>Regürjitan fraksiyon</h4><p>Toplam atım hacminin %30’undan azı genellikle hafif, %30–60’ı orta belirti yapar; %60’ın üstü ağır hastalıktır. [[K7 s. 762]]</p></article>
<article class="card"><h4>Atriyum kompliyansı</h4><p>Normal ya da azalmış kompliyansta (akut MY) pulmoner konjesyon ve ödem öndedir. [[K7 s. 762]] Artmış kompliyansta (uzun süreli MY, büyük atriyum) düşük debi bulguları öndedir; çoğu hasta ikisinin arasındadır ve iki tabloyu birlikte gösterir. [[K7 s. 762]]</p></article>
</div></section>

<section class="wrap blk ders-sec" id="kl03e-my-eko"><h2>Ekokardiyografi ve tedavi</h2>
<p class="intro">Ekokardiyografi, özellikle TEE, MY’nin altta yatan mekanizmasını ortaya koyar ve tedaviye yön verir. [[K7 s. 762]]</p>
${KL03E_SEKIL('my_yaprak','Yaprakçık hareketi: bir tip seçin','Prolapsusta yaprakçık ucu anulus düzlemini aşar ve jet eksantriktir; restriktif harekette yaprakçıklar birleşemez ve jet santraldir. [[K7 s. 763–764]]','Şematik TEE orta özofageal görünümü; renkli jet temsilîdir. [[K7 s. 764]]')}
<p>Yaprakçık hareketi normal, prolabe ya da restriktif diye tanımlanır. [[K7 s. 762]] Aşırı hareket ya da prolapsus, sistolde bir yaprakçığın mitral kapak düzlemini aşarak sol atriyuma ilerlemesidir. [[K7 s. 762]] Renkli akım Doppler TEE, sistolde regürjitan açıklıktan sol atriyuma fırlayan kanın hızlanmasını gösterir; ağır MY’de yetersizliğin derecesini ölçmede ve tedaviyi yönlendirmede çok değerlidir. [[K7 s. 764]]</p>
<ul>
<li><b>Art yükü azaltmak.</b> SVR’nin düşürülmesi ileri atım hacmini artırır, regürjitan hacmi azaltır. [[K7 s. 764]]</li>
<li><b>Cerrahi.</b> Genellikle orta–ağır belirtili hastalara ayrılır. [[K7 s. 764]] Replasmanın sorunlarından (tromboemboli, kanama, protez yetmezliği) kaçınmak için olanak varsa valvüloplasti ya da onarım yapılır. [[K7 s. 764]]</li>
<li><b>Kateterle onarım.</b> Teknikler giderek gelişiyor ve açık cerrahi gereksinimini azaltabilir. [[K7 s. 764]]</li>
<li><b>Anestezi ekibinin rolü.</b> İleri perioperatif ekokardiyografide deneyimli anestezi hekimi onarılacak yaprakçığı belirlemeye ve onarımın başarısını değerlendirmeye yardım eder; üç boyutlu ekokardiyografi giderek daha çok kullanılır. [[K7 s. 764]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl03e-my-anestezi"><h2>Mitral yetersizlikte anestezi</h2>
<p class="intro">Anestezi yönetimi MY’nin ağırlığına ve altta yatan sol ventrikül işlevine göre ayarlanır. [[K7 s. 764]]</p>
<table class="tbl"><thead><tr><th>Lezyon</th><th>Hedefler ve önlemler</th></tr></thead><tbody>
<tr><th scope="row">MD</th><td><ul><li><b>Kalp hızı.</b> Düşük-normal; taşikardiden kaçın, AF’de hızı denetle. [[K7 s. 760–761]]</li><li><b>Ön yük.</b> Ne hipovolemi ne sıvı yüklenmesi. [[K7 s. 760]]</li><li><b>Art yük.</b> Damar tonusunu koru; vazopressör (fenilefrin). [[K7 s. 760–761]]</li><li><b>Kontraktilite.</b> Debide büyük artıştan kaçın. [[K7 s. 760]]</li><li><b>Ritim.</b> Sinüs ritmini koru; ani SVT + bozulmada kardiyoversiyon. [[K7 s. 760–761]]</li></ul></td></tr>
<tr><th scope="row">MY</th><td><ul><li><b>Kalp hızı.</b> Yüksek-normal, 80–100 vuru/dk; bradikardiden kaçın. [[K7 s. 764]]</li><li><b>Art yük.</b> Ani artıştan kaçın; azalması yararlı. [[K7 s. 762]] [[K7 s. 764]]</li><li><b>Kontraktilite.</b> Kötü işlevde milrinon (inodilatör). [[K7 s. 765]]</li></ul></td></tr>
<tr><th scope="row">MKP</th><td><ul><li><b>Ön yük.</b> Hipovolemiden kaçın. [[K7 s. 767]]</li><li><b>Art yük.</b> Azalmasından kaçın; saf α-agonist. [[K7 s. 767]]</li><li><b>Kontraktilite.</b> Boşalmayı artıran etkenlerden kaçın. [[K7 s. 767]]</li><li><b>Ritim.</b> Ventriküler aritmide lidokain ya da β-bloker. [[K7 s. 766]]</li></ul></td></tr>
</tbody></table>
${KL03E_SEKIL('hedefler','Mitral lezyonlarda dolum ve kaçış','Bir lezyon seçin. [[K7 s. 760–767]]','Şematik kesitte diyastolik dolumu ve sistolik jeti karşılaştırın. [[K7 s. 760–767]]')}
<ul>
<li>Yavaş kalp hızı ve art yükün ani artışı yetersizliği ağırlaştırır. [[K7 s. 764]] Bradikardi diyastol sonu hacmini artırıp mitral anulusu akut genişleterek regürjitan hacmi büyütür; kalp hızı ideal olarak 80–100 vuru/dk tutulur. [[K7 s. 764]]</li>
<li>Entübasyon ya da “yüzeyel” anestezide cerrahi uyarı gibi art yükü ani artıran durumlar hızla tedavi edilir. [[K7 s. 764]]</li>
<li>İzlem, ventrikül işlev bozukluğunun ağırlığına ve girişime göre seçilir. [[K7 s. 764]]</li>
<li>Ventrikül işlevi görece korunmuş hastalar çoğu teknikle iyi gider; bradikardiden kaçınıldıkça spinal ve epidural anestezi iyi tolere edilir. [[K7 s. 765]]</li>
<li>İşlevi bozuk hastalar da çeşitli ilaç ve tekniklerle yönetilebilir; ağır MY ve kötü ventrikül işlevinde arter kateteri ve TEE yönetime yol gösterir. [[K7 s. 765]]</li>
<li>Bu hastalarda milrinon gibi inodilatörler ventrikül işlevini düzeltir, sistemik direnci düşürür ve kanı geri değil ileri yönde akmaya yöneltir. [[K7 s. 765]]</li>
</ul>
<div class="tbl-wrap"><table><thead><tr><th>Hedef</th><th>Mitral darlık</th><th>Mitral yetersizlik</th><th>Mitral kapak prolapsusu</th></tr></thead><tbody>
<tr><td>Kalp hızı</td><td>Taşikardiden kaçın; AF’de ventrikül hızını denetle [[K7 s. 760–761]]</td><td>80–100 vuru/dk; bradikardiden kaçın [[K7 s. 764]]</td><td>Kitap ayrı hedef vermez</td></tr>
<tr><td>Ön yük</td><td>Hipovolemiden de sıvı yüklenmesinden de kaçın [[K7 s. 760]]</td><td>Kitap ayrı hedef vermez</td><td>Hipovolemiden kaçın [[K7 s. 767]]</td></tr>
<tr><td>Art yük</td><td>Vazopressörle damar tonusunu koru [[K7 s. 760]]</td><td>Ani artıştan kaçın; azalması yararlı [[K7 s. 762]] [[K7 s. 764]]</td><td>Azalmasından kaçın [[K7 s. 767]]</td></tr>
<tr><td>Kontraktilite</td><td>Debinin büyük artışından kaçın [[K7 s. 760]]</td><td>Kötü işlevde milrinon [[K7 s. 765]]</td><td>Ventrikül boşalmasını artıran etkenlerden kaçın [[K7 s. 767]]</td></tr>
<tr><td>Ritim ve ilaç</td><td>Sinüs ritmini koru; fenilefrin [[K7 s. 760–761]]</td><td>Bradikardisiz nöraksiyel blok iyi tolere edilir [[K7 s. 765]]</td><td>Ventriküler aritmide lidokain ya da β-bloker; saf α-agonist [[K7 s. 766–767]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl03e-mkp"><h2>Mitral kapak prolapsusu</h2>
<p class="intro">Mitral kapak prolapsusu (MKP, Barlow sendromu), klasik olarak oskültasyonda orta sistolik klikle tanınır; buna geç apikal sistolik üfürüm eşlik edebilir. [[K7 s. 765–766]]</p>
${KL03E_SEKIL('mkp_resim','Prolabe mitral kapak: bir numaraya dokunun','Sistolde arka yaprakçık anulus düzleminin üstüne, sol atriyuma doğru kabarır. [[K7 s. 766]]')}
<ul>
<li>Genel toplumun %1–2,5’inde görülen görece sık bir bozukluktur. [[K7 s. 766]]</li>
<li>Tanıyı oskültasyon düşündürür; sistolde yaprakçıkların sol atriyuma prolabe olduğunu gösteren ekokardiyografi doğrular. [[K7 s. 766]]</li>
<li>Üfürümü olanlarda çoğu kez bir derece MY vardır; arka yaprakçık ön yaprakçıktan daha sık tutulur, anulus da genişleyebilir. [[K7 s. 766]]</li>
<li>Patolojide çoğu hastada yaprakçıklarda fazlalık ya da miksomatöz dejenerasyon bulunur. [[K7 s. 766]]</li>
<li>Çoğu olgu sporadik ya da ailesel olup başka açıdan sağlıklı kişileri tutar; konnektif doku hastalıklarında, özellikle Marfan sendromunda sıktır. [[K7 s. 766]]</li>
</ul>
<p>Hastaların çok büyük kısmı belirtisizdir, ancak küçük bir kısmında miksomatöz dejenerasyon ilerler. [[K7 s. 766]] Belirti olursa göğüs ağrısı, aritmi, embolik olay, belirgin MY, infektif endokardit ve nadiren ani ölüm görülür. [[K7 s. 766]] Atriyal ve ventriküler aritmiler sıktır; bradiaritmiler bildirilmiş olsa da en sık sürekli aritmi paroksismal SVT’dir ve anormal AV baypas yolları daha sıktır. [[K7 s. 766]]</p>
<p>Çoğu hasta normal ömür yaşar; yaklaşık %15’inde ilerleyici MY, daha küçük bir bölümünde emboli ya da infektif endokardit gelişir. [[K7 s. 766]] Hem klik hem sistolik üfürümü olanlarda komplikasyon riski daha yüksek görünür. [[K7 s. 766]] Emboli öyküsünde antikoagülan ya da antiplatelet ilaç, aritmide sıklıkla β-bloker kullanılır. [[K7 s. 766]] Endokardit profilaksisi <a href="#/dersler/klinik/03f">sonraki derste</a> işlenir.</p></section>

<section class="wrap blk ders-sec" id="kl03e-mkp-anestezi"><h2>Prolapsusta anestezi: ventrikülü dolu tutun</h2>
<p class="intro">Yönetim hastanın klinik seyrine dayanır; çoğu hasta belirtisizdir ve özel bakım gerektirmez. [[K7 s. 766]]</p>
${KL03E_SEKIL('mkp_onyuk','Ventrikül küçülünce prolapsus artar','Kaydırıcı ventrikül hacmini azalttıkça yaprakçık anulus düzleminin daha üstüne çıkar ve geri kaçan jet büyür; düğmeler hacmi küçülten etkenleri ve doğru vazopressörü gösterir. [[K7 s. 766–767]]','Şematik: hacim ve prolapsus derinliği göreli büyüklüktür. [[K7 s. 766–767]]')}
<p>Ameliyat sırasında, özellikle sempatik uyarıdan sonra ventriküler aritmiler görülebilir; genellikle lidokaine ya da β-blokere yanıt verir. [[K7 s. 766]] Prolapsusa bağlı MY ventrikül küçüldükçe ağırlaşır; bu yüzden hipovolemiden, ventrikül boşalmasını artıran ve art yükü azaltan etkenlerden kaçınılır. [[K7 s. 766–767]] Vazopressör olarak saf α-agonistler (fenilefrin gibi), ağırlıklı β-agonistlere tercih edilebilir. [[K7 s. 767]] Gerekçe aynı ilkeye dayanır: saf α-agonist art yükü artırır ve ventrikül boşalmasını hızlandırmaz, β-agonist ise ventrikülü daha çok boşaltarak küçültür ve prolapsusu artırır. [[K7 s. 766–767]] Bu, art yük azalmasını yararlı bulduğumuz MY’nin tersidir. [[K7 s. 764]] [[K7 s. 767]]</p></section>

<section class="wrap blk ders-sec" id="kl03e-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<p>Her önermeyi doğru ya da yanlış diye işaretleyin, sonra açıklamaları okuyun.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03e-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03e-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03e-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03e-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Romatizmal mitral darlığı ve kronik atriyal fibrilasyonu olan, antikoagülan kullanan bir hasta büyük sıvı kayması beklenen bir karın ameliyatına alınacak. [[K7 s. 757–760]] Ameliyat öncesi neleri değerlendirirsiniz, anesteziyi hangi hemodinamik hedeflerle yürütürsünüz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Belirtileri (dispne, ortopne, egzersiz kapasitesi), emboli öyküsünü ve sağ yetersizlik bulgularını sorgular, son TTE ile kapak alanını ve sol ventrikül işlevini öğrenirim; antikoagülasyonun geri çevrildiğini PT/INR ile belgelerim. [[K7 s. 755–757]]</li>
<li>Hedeflerim: taşikardiden ve debinin ani artışından kaçınmak, ventrikül hızını denetlemek, sıvıyı ne eksik ne fazla vermek; çünkü gradyan hızla ve debiyle artar, aşırı sıvı pulmoner ödem yapar. [[K7 s. 758]] [[K7 s. 760–761]]</li>
<li>İnvaziv arter izlemi kurar, TEE ya da noninvaziv debi monitörü kullanırım; kama basıncının sol ventrikül dolumunu değil gradyanı yansıttığını akılda tutarım. [[K7 s. 760]]</li>
<li>İndüksiyonda diyastol süresini koruyan ilaçlar seçer, damar tonusunu fenilefrinle (gerekirse vazopressin ya da norepinefrin) korurum; taşikardide opioidle derinleştirir ya da esmolol veririm. [[K7 s. 760–761]]</li>
<li>Ani SVT ile hemodinami bozulursa kardiyoversiyon uygularım. [[K7 s. 761]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Kalp hızı ve debi artışının diyastol süresini kısaltıp transvalvüler gradyanı ve sol atriyum basıncını nasıl artırdığını; MD ve kronik MY’de basınç–hacim halkasının normalden nasıl ayrıldığını çizin. [[K7 s. 757–762]]</div>
<h3>Ek sorular</h3><ul><li>Aynı hasta ağır mitral yetersizlikli olsaydı kalp hızı ve art yük hedefiniz nasıl değişirdi?</li><li>Spinal mi epidural mi; neden?</li><li>Mitral kapak prolapsusunda neden saf α-agonist seçersiniz?</li><li>Primer ve sekonder mitral yetersizlikte kapak onarımının sonucu neden farklıdır?</li><li>Santral venöz basınçta belirgin cv dalgası neyi düşündürür?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03e-ozet"><h2>Özet</h2><ul class="ozet">
<li>Değerlendirme lezyonu, ağırlığını, ventrikül işlevini ve ikincil organ etkilerini belirler; şüphede TTE sınıf I endikasyondur. [[K7 s. 754–755]]</li>
<li>MD’de gradyan kalp hızı, debi ve ritimle artar; taşikardi ve AF kötüleştirir, sıvı ne eksik ne fazla verilir. [[K7 s. 757–760]]</li>
<li>MD’de kama basıncı gradyanı yansıtır; hipotansiyonda fenilefrin efedrine tercih edilir. [[K7 s. 760–761]]</li>
<li>MY’de SVR’nin azalması ve 80–100 vuru/dk kalp hızı geri kaçışı azaltır; bradikardi ve ani art yük artışı ağırlaştırır. [[K7 s. 762]] [[K7 s. 764]]</li>
<li>Regürjitan fraksiyon %30’un altında hafif, %30–60 orta, %60’ın üstünde ağırdır. [[K7 s. 762]]</li>
<li>MKP’de ventrikül küçüldükçe prolapsus artar; hipovolemi ve art yük azalmasından kaçınılır, saf α-agonist tercih edilebilir. [[K7 s. 766–767]]</li>
</ul></section>
<div data-viz="tamam" data-modul="klinik" data-bolum="03e"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/03d">← İskemik kalp hastalığında intraoperatif yönetim, aritmiler, kalp pilleri ve kalp yetmezliği</a><a href="#/dersler/klinik/03f">Sonraki: Aort ve triküspit kapak hastalıkları, endokardit profilaksisi ve antikoagülasyon →</a></nav>
`
};
