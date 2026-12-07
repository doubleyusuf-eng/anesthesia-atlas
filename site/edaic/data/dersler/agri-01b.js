VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01b-1'] = {
  no: 1, kok: 'Nosiseptörden dorsal boynuza', kagit: 'Paper A · Ağrı', kaynak: '[[K7 s. 1984–1991]]',
  onermeler: [
    {t:'İlk keskin ağrıyı C lifleri taşır.', d:false, n:'İlk, iyi lokalize ağrı Aδ lifleriyle iletilir. [[K7 s. 1984–1985]]'},
    {t:'Sessiz nosiseptörler inflamasyon varlığında yanıt verir.', d:true, n:'İnflamasyon, normalde sessiz kalan bu uçları yanıta hazırlar. [[K7 s. 1985]]'},
    {t:'Primer hiperaljezide aynı uyaranın oluşturduğu deşarj sıklığı azalır.', d:false, n:'Eşik düşerken aynı şiddetteki uyarana yanıt sıklığı artar. [[K7 s. 1988]]'},
    {t:'Duyusal sinirin elektrikle uyarılması nörojenik inflamasyon yanıtını oluşturabilir.', d:true, n:'Bu gözlem, yanıtın sinir kökenini destekler. [[K7 s. 1990]]'},
    {t:'Wind-up için her yeni uyaranın öncekinden güçlü olması gerekir.', d:false, n:'Aynı şiddette yinelenen girdiye ikinci sıra nöronun yanıtı artabilir. [[K7 s. 1990]]'}
  ]
};
VERI.sorular['ag01b-2'] = {
  no: 2, kok: 'İnhibisyon, nöropati ve sistemik yanıt', kagit: 'Paper A · Ağrı', kaynak: '[[K7 s. 1991–1996]]',
  onermeler: [
    {t:'Adenozinin dorsal boynuzdaki antinosiseptif etkisine A₁ reseptörü aracılık eder.', d:true, n:'A₁ adenilat siklazı inhibe eder ve antinosisepsiyona aracılık eder. [[K7 s. 1991]]'},
    {t:'Demiyelinizasyon sonrasında zararsız uyarı efaptik iletimle ağrı lifini etkinleştirebilir.', d:true, n:'Komşu lifler arasında gelişen elektriksel kısa devre yaralanma yerindeki nosiseptif lifi uyarabilir. [[K7 s. 1993]]'},
    {t:'Sempatik katkısı olan kronik ağrıda deri daima soğuktur.', d:false, n:'Bazı hastalarda sıcak ve eritemli deri gözlenir. [[K7 s. 1993]]'},
    {t:'Akut ağrı sırasında ventrikül işlevi bozuk hastada kalp debisi düşebilir.', d:true, n:'Sempatik yanıt sırasında debinin yönü ventrikülün işlevsel durumuna bağlıdır. [[K7 s. 1994–1995]]'},
    {t:'Akut ağrıya stres yanıtı fibrinolizi artırır.', d:false, n:'Fibrinoliz azalabilir ve trombositlerin yapışkanlığı artabilir. [[K7 s. 1995]]'}
  ]
};
VERI.sorular['ag01b-3'] = {
  no: 3, kok: 'Ölçüm aracını ve kaydı yorumlama', kagit: 'Paper B · Ağrı', kaynak: '[[K7 s. 1997–2000]]',
  onermeler: [
    {t:'MMPI organik ve işlevsel ağrıyı güvenilir biçimde ayırır.', d:false, n:'MMPI psikolojik etkenlere ilişkin klinik izlenimi sınar, bu ayrımı güvenilir biçimde yapamaz. [[K7 s. 1998]]'},
    {t:'Görsel analog ölçekte ağrısız uçtan işarete olan mesafe ölçülür.', d:true, n:'Hasta şiddeti 10 cm uzunluğundaki yatay çizgide işaretler. [[K7 s. 1997]]'},
    {t:'McGill anketinde duyusal ve duygulanımsal sözcük grupları bulunur.', d:true, n:'Anketin 20 kümesinden 10’u duyusal ve 5’i duygulanımsaldır. [[K7 s. 1997]]'},
    {t:'Kastan kaydedilen bileşik motor yanıtın genliği işlevsel motor ünite sayısını yansıtır.', d:true, n:'Genlik motor ünite sayısıyla, süre ise iletim hızlarının dağılımıyla ilişkilidir. [[K7 s. 2000]]'},
    {t:'İğne EMG’sinde dinlenme ve kasın istemli hareketi sırasında kayıt alınır.', d:true, n:'Aynı kas önce istirahatte, ardından hasta hareket ettirirken değerlendirilir. [[K7 s. 2000]]'}
  ]
};

const AG01B_NAV = [
  ['uc','Nosiseptörler'], ['kimya','Kimyasal iletim'], ['cevre','Periferik duyarlılaşma'],
  ['merkez','Spinal ve inen kontrol'], ['kronik','Kronik ağrı'], ['stres','Sistemik yanıt'],
  ['olcum','Ölçüm'], ['psiko','Psikososyal değerlendirme'], ['emg','Elektrodiagnostik'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
const AG01B_DALLAR = {
  uc: [
    ['Deri','İğne batması','Mekanonosiseptör','Keskin ilk ağrı','İğne batmasıyla sınanan ilk ağrının kısa gecikmesi ve belirgin yeri Aδ liflerinin taşıdığı duyuma uyar. [[K7 s. 1984–1985]]'],
    ['Kas ve eklem','İnflamasyon','Derin somatik uç','Künt, yaygın ağrı','Kasta ve eklem kapsülünde kimyasal, mekanik ve termal uyarılara yanıt veren uçlar inflamasyon geliştiğinde kolayca duyarlılaşır. [[K7 s. 1985]]'],
    ['Bağırsak','Spazm veya iskemi','Polimodal visseral uç','Visseral ağrı','Bağırsaktaki polimodal uçlar spazm, iskemi ve inflamasyona yanıt verirken cerrahi kesme, yakma veya ezmeye genellikle yanıt vermez. [[K7 s. 1986]]'],
    ['Meninks','Beyin örtüleri','Nosiseptör var','Parankimde yok','Bir organın bütün bölümleri uyarıyı aynı biçimde algılamaz: beynin kendisinde nosiseptör bulunmazken meningeal örtülerde bulunur. [[K7 s. 1986]]']
  ],
  kimya: [
    ['Omurilik','Primer afferent','P maddesi → NK-1','İletim kolaylaşır','Birinci sıra nöronun dorsal boynuzda saldığı P maddesi, nörokinin-1 reseptörünü etkinleştirerek nosiseptif iletimi güçlendirir. [[K7 s. 1987–1988]]'],
    ['Deri','Duyusal kollateral','Mast hücresi','Histamin salımı','Kollateralden salınan P maddesi damarları genişletir ve mast hücrelerinden histamin salımına aracılık eder, böylece sinir ucu çevresindeki yanıtı da biçimlendirir. [[K7 s. 1988]]'],
    ['İç organ','Yoğun visseral uyarı','Paravertebral ganglion','Sempatik deşarj','Visseral dokuyu innerve eden P maddeli nöronun gangliona giden dalı, güçlü uyarının doğrudan postgangliyonik sempatik deşarja dönüşmesine olanak verir. [[K7 s. 1988]]']
  ],
  cevre: [
    ['Hasar odağı','Hasarlı doku','Nosiseptör eşiği düşer','Aynı uyarana yanıt artar','Uyarıyı sabit tutarsanız primer hiperaljezide yanıt daha erken başlar ve deşarj sıklığı artar, uyarı sonlandıktan sonra da ateşleme olabilir. [[K7 s. 1988]]'],
    ['COX kolu','Araşidonik asit','Endoperoksitler','Prostaglandinler ve diğerleri','COX kolunun son ürünleri arasında prostaglandinlerin yanı sıra prostasiklin ve tromboksanlar bulunur, aspirin ve diğer NSAİİ’ler bu yolu baskılar. [[K7 s. 1989]]'],
    ['Lipooksijenaz kolu','Araşidonik asit','Hidroperoksi bileşikleri','Lökotrienler','Aynı başlangıç maddesinin lipooksijenazla işlenmesi farklı ara ürünler oluşturur ve bu kolun sonunda lökotrienler ortaya çıkar. [[K7 s. 1989]]'],
    ['Hasarın çevresi','Antidromik salım','P maddesi, olası CGRP','Kızarma, ödem, duyarlılık','Lezyon çevresindeki kızarma ve ödemin sinir kökenine işaret eden bulgulardan biri, denervasyonlu deride bu yanıtın ortaya çıkmamasıdır. [[K7 s. 1989–1990]]']
  ],
  merkez: [
    ['Tekrarlanan girdi','Aynı C lifi uyaranı','WDR deşarjı artar','Girdi kesilince de sürer','Wind-up sırasında her tekrarda artan özellik uyaranın büyüklüğü değil, omurilikteki ikinci sıra nöronun aynı girdiye verdiği deşarj yanıtıdır. [[K7 s. 1990]]'],
    ['Kalın duyu lifi','Kalın afferent etkinliği','WDR etkinliği baskılanır','Spinotalamik iletim azalır','Omurilikteki kapı mekanizmasında kalın duyu liflerinden gelen etkinlik, hem WDR nöronlarının yanıtını hem de spinotalamik yolun etkinliğini baskılayabilir. [[K7 s. 1991]]'],
    ['Uzakta ağrı','Bitişik olmayan bölge','Zararlı uyaran','Diğer düzeyde WDR baskısı','Ağrılı uyarının başka bir vücut bölgesindeki ağrıyı azaltabilmesi, farklı düzeylerdeki WDR nöronlarının baskılanmasıyla açıklanabilir. [[K7 s. 1991]]'],
    ['İnen serotonerjik yol','Periakuaduktal gri','Nükleus rafe magnus','Dorsal boynuzda inhibisyon','Periakuaduktal griden başlayan inhibisyonun bir kısmı rafe magnusa aktarılır, buradan inen serotonerjik lifler dorsal boynuza dorsolateral funikulus üzerinden ulaşır. [[K7 s. 1992]]']
  ],
  kronik: [
    ['Nöroma','Hasarlı primer afferent','Kendiliğinden deşarj','Süregiden sinir etkinliği','Primer afferentin nöroma bölgesinde dışarıdan yeni bir uyaran gelmeden kendi etkinliğini sürdürmesi, nöropatik ağrının periferik mekanizmalarından biridir. [[K7 s. 1993]]'],
    ['Miyelin kaybı','Zararsız uyarı','Lifler arası kısa devre','Nosiseptif lif etkinleşir','Yaralanma bölgesindeki demiyelinizasyondan sonra komşu liften elektriksel geçiş, normalde ağrı oluşturmayacak bir uyaranı nosiseptif lif için girdiye dönüştürebilir. [[K7 s. 1993]]'],
    ['Deafferentasyon','Normal duyu girdisi azalır','İnen inhibisyon kaybı','Santral baskı azalır','Normal duyusal girdiye bağımlı inen kontrol kaybolabilir, ayrıca deafferente nöronlarda spontan elektriksel etkinlik gelişebilir. [[K7 s. 1993]]']
  ],
  stres: [
    ['Solunum','Toraks veya karın kesisi','Göğüs hareketi azalır','Tidal hacim ve FRC düşer','Diğer yandan oksijen tüketimi ve karbondioksit üretimi artınca dakika ventilasyonu ve solunum işi yükselir, özellikle akciğer hastalığı bulunan hasta zorlanır. [[K7 s. 1995]]'],
    ['Dolaşım','Sempatik aktivasyon','Taşikardi ve direnç artışı','Oksijen gereksinimi artar','Kalp debisi ventrikül işlevi korunmuş hastaların çoğunda artar, ancak ventrikül işlevi bozuksa azalabilir ve miyokardın oksijen gereksinimindeki artış iskemiyi tetikleyebilir veya ağırlaştırabilir. [[K7 s. 1994–1995]]'],
    ['Mesane','Sempatik tonus artar','Sfinkter tonusu artar','Retansiyon kolaylaşır','Sfinkter tonusundaki artışa mesane hareketindeki azalma eşlik eder, ameliyat çevresinde kullanılan sistemik opioidler de retansiyona katkıda bulunabilir. [[K7 s. 1995]]']
  ],
  olcum: [
    ['Sayı söyleme','Şiddet sorusu','Sayısal derecelendirme','0 ağrısız · 10 en kötü','Hastaya iki ucu tanımlayarak şiddeti bir sayıyla bildirmesini isteyin, böylece verdiği puanın hangi deneyimi temsil ettiği anlaşılır. [[K7 s. 1997]]'],
    ['Yüz seçme','İletişim güçlüğü','Wong–Baker FACES','Hasta yüzü işaret eder','Üç yaş ve üzeri çocuklar için geliştirilen yöntemde yüzü hasta seçer, gülümseyen ve çok mutsuz yüz ölçeğin uçlarını temsil eder. [[K7 s. 1997]]'],
    ['Çizgiye işaret','Şiddeti çizgide gösterme','10 cm yatay çizgi','Ağrısız uçtan mesafe','Hasta kendi ağrısının şiddetine uyan yere işaret koyar, sayısal değer elde etmek için başlangıç noktası olarak ağrısız ucu kullanın. [[K7 s. 1997]]'],
    ['Sözcük seçme','Niteliği tarif etme','McGill Ağrı Anketi','Uygun sözcükleri seçme','McGill’de hasta önce ağrısına uyan sözcük kümelerini belirler, sonra her kümede kendi deneyimini en iyi karşılayan sözcükleri seçer. [[K7 s. 1997]]']
  ],
  psiko: [
    ['Psikolojik katkı','Klinik izlenim','MMPI','Psikolojik etkenlerin rolü','MMPI sonucunu klinik izlenimle ilişkilendirin, organik ve işlevsel ağrı arasında güvenilir bir ayrım yapmak için kullanılamaz. [[K7 s. 1998]]'],
    ['Depresyon','Majör depresyon kuşkusu','Beck Depresyon Envanteri','Depresyonu belirleme','Kronik ağrıda depresyon sık görülür, ancak hastanın çektiği acının ne kadarını depresyonun açıkladığını belirlemek çoğu zaman güçtür. [[K7 s. 1998]]'],
    ['İşlev ve yaşam kalitesi','Günlük yaşama etkisi','MPI · SF-36 · PDI · ODI','İşlevsel kısıtlılık','İşlev kaybını ve yaşam kalitesindeki değişimi değerlendirmek için geliştirilmiş araçlar, ağrının günlük yaşama nasıl yansıdığını araştırmaya yardım eder. [[K7 s. 1998]]']
  ]
};

const ag01bSekil = (id, baslik, aciklama) => {
  const dallar = AG01B_DALLAR[id];
  const liste = dallar ? `<ul class="ag01b-dallar">${dallar.map(([ad, , , , metin]) => `<li><b>${ad}.</b> ${metin}</li>`).join('')}</ul>` : '';
  return `${liste}<figure class="viz ag01b-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="ag01b_${id}"></div><figcaption class="viz-cap" aria-live="polite">${aciklama}</figcaption></figure>`;
};
SAYFALAR['dersler/agri/01b'] = {
  grup:'dersler', eyebrow:'Ağrı · Bölüm 1 · Ders 01b',
  baslik:'Nosisepsiyon fizyolojisi, kronik ağrı patofizyolojisi ve ağrının değerlendirilmesi',
  lede:'Aynı uyaran neden giderek daha çok acıtır? Hastanın tarifinden hangi mekanizmayı, hangi ölçümle araştırırsınız?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${AG01B_NAV.map(([id,ad])=>`<button type="button" data-scroll="ag01b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="ag01b-uc"><h2>Bir uyarı, iki ağrı duyumu</h2>
<p class="intro">Bir iğne batmasını önce keskin ve yeri belirgin, ardından daha künt ve yeri belirsiz bir ağrı olarak duyabilirsiniz. [[K7 s. 1984–1985]]</p>
${ag01bSekil('uc','Bir uyarının iki lifte ilerleyişi','Derin dokudaki ve iç organdaki nosiseptörlerin uyarılma koşulları deridekinden farklıdır. [[K7 s. 1985–1986]]')}
<p>Yüksek eşikli nosiseptör, uyaranın şiddetini deşarj sıklığını kademeli artırarak kodlar. [[K7 s. 1984]] Tekrarlanan uyarıda geç adaptasyon, duyarlılaşma ve uyaran bittikten sonra süren deşarj görülebilir. [[K7 s. 1984]] İğne ucuyla sınanan ilk ağrıyı Aδ lifleri yaklaşık 0,1 saniye gecikmeyle taşır, daha geç başlayan ikinci ağrıyı C lifleri iletir. [[K7 s. 1984–1985]]</p>
<p>Yeri iyi ayırt edilen epikritik duyuyu özelleşmiş uç organlar, örneğin dokunmayı Pacini cisimciği algılayabilir. [[K7 s. 1985]] Yeri güç ayırt edilen protopatik duyuda ısıyı, mekanik ve kimyasal hasarı çoğunlukla serbest sinir uçları algılar. [[K7 s. 1985]]</p>
<ul><li><b>Mekanonosiseptör</b> sıkıştırmaya ve iğne batmasına yanıt verir. [[K7 s. 1985]]</li>
<li><b>Sessiz nosiseptör</b> ancak inflamasyon varlığında yanıt verir. [[K7 s. 1985]]</li>
<li><b>Polimodal mekanotermal uç</b> en yaygın tiptir ve aşırı basınç, sıcaklık uçları ile kimyasal uyaranlara yanıt verir. [[K7 s. 1985]] Bradikinin, histamin, serotonin, H⁺, K⁺, bazı prostaglandinler, kapsaisin ve muhtemelen ATP bu uçları uyarır. [[K7 s. 1985]] Güçlü basınca adaptasyon yavaştır ve ısıyla duyarlılaşma görülür. [[K7 s. 1985]]</li></ul>
<aside class="note"><b>Atlas notu.</b> Kitap polimodal uçlar için sıcaklık uçlarını &gt;42 °C ve &lt;40 °C olarak verir. [[K7 s. 1985]] İkinci eşitsizlik olağan doku sıcaklıklarını da kapsadığından bu basılı değerden bir soğuk ağrı eşiği çıkarılamaz. [[K7 s. 1985]]</aside>
<p>Uçtaki iyon kanallarından TRPV1 ve TRPV2 yüksek sıcaklıkta etkinleşir, kapsaisin TRPV1’i uyarır. [[K7 s. 1985]] Somatik veya otonom sinirlerle dokuya ulaşan primer afferentler deriyi, kası, tendonu, fasyayı, kemiği ve iç organları kapsar. [[K7 s. 1985]] Kornea ve diş pulpasındaki innervasyonu hemen bütünüyle nosiseptif Aδ ve C lifleri sağlar. [[K7 s. 1985]]</p>
<p>Derin somatik uçlar zararlı uyarıya deri uçlarından daha az duyarlıdır, inflamasyonla kolay duyarlılaşır ve künt, güç lokalize edilen ağrı oluşturur. [[K7 s. 1985]] Kas ve eklem kapsülünün özgül uçları mekanik, termal ve kimyasal uyarıyı algılar. [[K7 s. 1985]]</p>
<p>İç organlar genellikle duyarsızdır ve uçlarının çoğu sessizdir, ancak kalp, akciğer, testis ve safra yollarında özgül nosiseptörler bulunabilir. [[K7 s. 1986]] Bağırsak gibi organların polimodal uçları düz kas spazmı, iskemi ve inflamasyona duyarlıdır, cerrahi sırasındaki kesme, yakma ve ezmeye genellikle yanıt vermez. [[K7 s. 1986]] Beyin dokusunda nosiseptör bulunmaz, meninkslerde bulunur. [[K7 s. 1986]]</p>
<ul><li><b>Torakolomber giriş.</b> Visseral serbest uçların afferentleri sıklıkla sempatik liflere eşlik eder ve omuriliğe T1–L2 arasında girer. [[K7 s. 1986]]</li>
<li><b>Vagal giriş.</b> Özofagus, larinks ve trakeadan gelen C lifleri vagusla beyin sapındaki soliter çekirdeğe ulaşır. [[K7 s. 1986]]</li>
<li><b>Sakral giriş.</b> Mesane, prostat, rektum, serviks, üretra ve genital organların ağrı lifleri parasempatik sinirlerle S2–S4 köklerine gelir. [[K7 s. 1986]]</li></ul>
<aside class="note"><b>Atlas notu.</b> Kitap visseral primer afferent gövdesi için dorsal boynuzu belirtir. [[K7 s. 1986]] Doğrusu, spinal primer afferentin gövdesi dorsal kök gangliyonunda bulunur, santral uzantısı dorsal boynuzda sinaps yapar. [[K7 s. 1974]]</aside>
<p>Somatik liflere göre az sayıdaki visseral afferent daha yaygın sonlanır, tek lif birkaç dermatom düzeyinde ve karşı dorsal boynuzda sinaps yapabilir. [[K7 s. 1986]] <a href="#/dersler/anatomi/08">Ağrı yollarının anatomisi</a> · <a href="#/dersler/fizyoloji/ek60">Periferik ağrı mekanizmaları</a></p></section>

<section class="wrap blk ders-sec" id="ag01b-kimya"><h2>Aynı uçtan birden çok haberci</h2>
<p class="intro">Bir ağrı afferenti P maddesi veya kalsitonin geniyle ilişkili peptit (CGRP) gibi nöropeptitlerle glutamat gibi uyarıcı amino asitleri birlikte salabilir. [[K7 s. 1986]]</p>
${ag01bSekil('kimya','P maddesinin etkisini izleyin','P maddesi hem periferik uçtan hem dorsal boynuzda salınır. [[K7 s. 1987]]')}
<p>Birinci sıra nöronun sentezlediği 11 amino asitli P maddesi bağırsakta ve sinir sisteminin başka bölgelerinde de bulunur. [[K7 s. 1987]] Dorsal boynuzda nörokinin-1 reseptörünü etkinleştirerek ağrı iletimini kolaylaştırır. [[K7 s. 1987–1988]] Dermiste P maddesi taşıyan kollateraller damar, ter bezi, kıl folikülü ve mast hücrelerine yakın seyreder. [[K7 s. 1988]]</p>
<p>P maddesi nosiseptörleri duyarlılaştırır, mast hücrelerinden histamin ve trombositlerden serotonin salınmasını sağlar. [[K7 s. 1988]] Ayrıca damarları genişletir ve lökositleri bölgeye çeker. [[K7 s. 1988]] Visseral liflerin paravertebral sempatik ganglionlara kollateral vermesi, güçlü organ uyarısının doğrudan postgangliyonik sempatik deşarj oluşturabilmesini açıklar. [[K7 s. 1988]]</p>
<table class="ag01b-tablo"><caption>Nosisepsiyonda iletici ve reseptör eşleşmeleri [[K7 s. 1987]]</caption><thead><tr><th>Etki</th><th>İletici ve kitapta belirtilen reseptör</th></tr></thead><tbody>
<tr><th>Kolaylaştırıcı</th><td>P maddesi → NK-1, glutamat ve aspartat → NMDA, AMPA, kainat ve kuiskualat. [[K7 s. 1987]] ATP → P₁ ve P₂, CGRP → uyarıcı etki. [[K7 s. 1987]]</td></tr>
<tr><th>Baskılayıcı</th><td>Asetilkolin → muskarinik, enkefalinler ve β-endorfin → μ, δ, κ, noradrenalin → α₂, adenozin → A₁. [[K7 s. 1987]] Serotonin → 5-HT₁ (tabloda ayrıca 5-HT₃), GABA → A ve B alt tipleri. [[K7 s. 1987]] Somatostatin ve glisin de baskılayıcı gruptadır. [[K7 s. 1987]]</td></tr></tbody></table>
<p>Miyelinsiz periferik sinir uçlarında veya yakınında opioid ve α₂-adrenerjik reseptörler tanımlanmıştır. [[K7 s. 1988]] Fizyolojik rolleri belirsizdir, ancak özellikle inflamasyon sırasında yerel opioid uygulamasıyla görülen analjeziyle ilişkili olabilirler. [[K7 s. 1988]]</p></section>

<section class="wrap blk ders-sec" id="ag01b-cevre"><h2>Hasar odağında ve çevresinde hiperaljezi</h2>
<p class="intro">Ağrı periferde, omurilikte ve üst merkezlerde baskılanabilir veya güçlenebilir. [[K7 s. 1988]] Tekrarlanan uyarı, zararlı bir uyarana yanıtı artırabildiği gibi önceden zararsız bir uyaranın da yanıt oluşturmasını sağlayabilir. [[K7 s. 1988]]</p>
${ag01bSekil('cevre','Membran fosfolipitlerinden hangi ürün çıkar?','Doku hasarından sonra yerel kimyasal aracılar ve duyusal sinir kollateralleri duyarlılığı artırabilir. [[K7 s. 1988–1990]]')}
<p><b>Primer hiperaljezi.</b> Yaralanan veya ısı uygulanan dokuda salınan maddeler nosiseptörün eşiğini düşürür, yanıt gecikmesini kısaltır. [[K7 s. 1988]] Aynı şiddette uyaran daha sık deşarj doğurur, uyarı çekilince de nöron kendiliğinden ateşlemeyi sürdürebilir. [[K7 s. 1988]] Histamin mast hücresi, bazofil ve trombositlerden, serotonin mast hücresi ve trombositlerden salınır. [[K7 s. 1988]] Faktör XII etkinleşince dokudan salınan bradikinin B₁ ve B₂ reseptörleri üzerinden serbest sinir uçlarını uyarır. [[K7 s. 1988–1989]]</p>
<ul><li><b>Membran lipitleri.</b> Fosfolipaz A₂ (PLA₂), hasarlı membranın fosfolipitlerinden, örneğin fosfatidilkolinden, araşidonik asit oluşmasını sağlar. [[K7 s. 1989]] Siklooksijenaz (COX) kolunda önce endoperoksitler, ardından prostaglandinler, prostasiklin ve tromboksanlar oluşur. [[K7 s. 1989]] Lipooksijenaz kolunda hidroperoksi ara ürünlerinden lökotrienler oluşur. [[K7 s. 1989]]</li>
<li><b>Hücre içi sinyal.</b> G proteiniyle ilişkili yolda fosfolipaz C, PIP₂’yi IP₃ ve diasilgliserole ayırır. [[K7 s. 1989]] IP₃ hücre içi kalsiyumu serbestleştirir ve kalsiyum PLA₂’yi etkinleştirir, bu sırada diasilgliserol protein kinaz C üzerinden protein fosforilasyonuna yol açar. [[K7 s. 1989]]</li>
<li><b>Analjezik etki.</b> Aspirin ve diğer NSAİİ’ler, muhtemelen parasetamol de COX inhibisyonuyla analjezi sağlar. [[K7 s. 1989]] Kortikosteroidlerin analjezik etkisi muhtemelen PLA₂ aktivasyonunu ve böylece prostaglandin üretimini engellemelerine bağlıdır. [[K7 s. 1989]] <a href="#/dersler/farmakoloji/10c">NSAİİ’ler ve parasetamol</a></li></ul>
<p><b>Sekonder hiperaljezi.</b> Kitap hasar çevresindeki nörojenik inflamasyonu Lewis’in üçlü yanıtıyla tanımlar: çevresel kızarma, yerel ödem ve ağrılı uyarana duyarlılık artışı. [[K7 s. 1989]] Başlıca antidromik P maddesi salımı, muhtemelen CGRP de bu yanıta katılır. [[K7 s. 1989–1990]] P maddesi histamin ve serotonin salımını, vazodilatasyonu, doku ödemini ve lökotrien oluşumunu destekler. [[K7 s. 1990]]</p>
<p>Duyusal sinirin elektrikle uyarılması aynı yanıtı oluşturabilir, denervasyonlu deride yanıt kaybolur, lokal anestezik enjeksiyonuyla zayıflar. [[K7 s. 1990]] Jel, krem veya yama biçiminde topikal kapsaisin P maddesi depolarını tüketerek nörojenik inflamasyonu azaltır ve bazı postherpetik nevralji hastalarında yarar sağlar. [[K7 s. 1990]]</p></section>

<section class="wrap blk ders-sec" id="ag01b-merkez"><h2>Dorsal boynuzda sinyal nasıl büyür veya baskılanır?</h2>
<p class="intro">Ağrı iletimi omurilikte güçlenebilir, aynı düzeydeki devreler ve üst merkezlerden inen yollarla baskılanabilir. [[K7 s. 1988–1991]]</p>
${ag01bSekil('merkez','Aynı girdi, büyüyen spinal yanıt','Geniş dinamik aralıklı (WDR) nöronların çıktısı uyarının tekrarına ve inhibitör girdilere bağlıdır. [[K7 s. 1990–1991]]')}
<h3>Santral duyarlılaşmanın üç bulgusu</h3>
<ol><li><b>Wind-up.</b> Aynı C lifi uyarısı tekrarlandıkça ikinci sıra WDR nöronunun deşarj sıklığı artar ve afferent girdi kesilince de deşarj uzar. [[K7 s. 1990]]</li>
<li><b>Reseptif alan genişlemesi.</b> Komşu dorsal boynuz nöronları artık önceden yanıtsız kaldıkları alandan gelen zararlı veya zararsız uyarana da yanıt verir. [[K7 s. 1990]]</li>
<li><b>Fleksiyon refleksinde aşırı uyarılabilirlik.</b> Refleks hem uyarılan tarafta hem karşı tarafta güçlenir. [[K7 s. 1990]]</li></ol>
<p>P maddesi, CGRP, vazoaktif intestinal peptit, kolesistokinin, anjiyotensin, galanin, L-glutamat ve L-aspartat santral duyarlılaşmaya katılır. [[K7 s. 1990]] Membran uyarılabilirliğindeki değişimde G proteinine bağlı reseptör sinyalleri de rol oynar. [[K7 s. 1990]] Glutamat ve aspartat, NMDA ve başka reseptörler üzerinden wind-up ile duyarlılaşmanın başlaması ve sürmesinde etkilidir. [[K7 s. 1990]]</p>
<p>NMDA aktivasyonu nitrik oksit sentazı uyararak nitrik oksit üretimini artırır. [[K7 s. 1990–1991]] Hem nitrik oksit hem prostaglandinler omurilikte uyarıcı amino asit salımını kolaylaştırır, dolayısıyla aspirin ve diğer COX inhibitörlerinin spinal analjezik etkisi de vardır. [[K7 s. 1991]]</p>
<h3>İnhibisyonun düzeyini bulun</h3>
<ul><li><b>Segmental kapı.</b> Kalın duyu liflerinin etkinleşmesi WDR nöronlarını ve spinotalamik iletimi baskılar. [[K7 s. 1991]] Vücudun bitişik olmayan bir bölgesindeki zararlı uyarı başka düzeylerde WDR etkinliğini azaltabilir. [[K7 s. 1991]] Bir yerdeki ağrının başka yerdeki ağrıyı bastırabilmesi ve kalın lif etkisi, Melzack ve Wall’un kapı kuramını destekler. [[K7 s. 1991]]</li>
<li><b>Glisin ve GABA.</b> Bu inhibitör amino asitlerin etkisi engellenince WDR nöronları kuvvetle kolaylaşır, allodini ve hiperestezi oluşabilir. [[K7 s. 1991]] Musimol GABA<sub>A</sub>, baklofen GABA<sub>B</sub> agonistidir ve segmental inhibisyonda özellikle B alt tipi etkili görünür. [[K7 s. 1991]] Benzodiazepinlere yanıt veren GABA<sub>A</sub> reseptörü Cl⁻ kanalı içerir, glisin reseptörü de klor iletkenliğini artırır. [[K7 s. 1991]]</li>
<li><b>Adenozin.</b> Dorsal boynuzda A₁ reseptörü adenilat siklazı baskılar ve antinosisepsiyona aracılık eder, A₂ ise enzimi uyarır. [[K7 s. 1991]]</li>
<li><b>İnen yollar.</b> Periakuaduktal gri madde, retiküler formasyon ve nükleus rafe magnus (NRM) dorsal boynuza inhibitör lifler gönderir. [[K7 s. 1991]] İnsanda orta beyindeki periakuaduktal gri maddenin uyarılması yaygın analjezi doğurur. [[K7 s. 1991–1992]] Hedefler presinaptik primer afferentler ile postsinaptik ikinci sıra nöronlar veya internöronlardır. [[K7 s. 1992]]</li>
<li><b>Monoaminler.</b> Başlıca periakuaduktal gri madde ve retiküler formasyon kaynaklı adrenerjik yolda noradrenalin, pre- veya postsinaptik α₂ reseptörlerini etkinleştirir. [[K7 s. 1992]] İnen etkinin bir bölümü önce NRM ve medüller retiküler formasyona aktarılır, NRM’den serotonerjik lifler dorsolateral funikulusla dorsal boynuza gelir. [[K7 s. 1992]] Katekolamin ve serotonin geri alımını engelleyen antidepresanların analjezisi bu yollarla ilişkilidir. [[K7 s. 1992]]</li>
<li><b>Opioidler.</b> Başlıca NRM ve retiküler formasyonla ilişkili metiyonin-enkefalin, lösin-enkefalin ve β-endorfinin etkileri naloksonla antagonize edilir. [[K7 s. 1992]] μ, δ ve κ mekanizmalarıyla primer afferent hiperpolarize olur, P maddesi salımı azalır ve bir miktar postsinaptik baskılanma da olabilir. [[K7 s. 1992]] Kitap eksojen opioidlerin başlıca substantia gelatinosa’daki ikinci sıra nöronlar veya internöronlarda postsinaptik etki gösterdiğini belirtir. [[K7 s. 1992]] <a href="#/dersler/farmakoloji/10a">Opioid reseptörleri ve morfin</a></li></ul></section>

<section class="wrap blk ders-sec" id="ag01b-kronik"><h2>Kronik ağrıyı sürdüren mekanizmalar</h2>
<p class="intro">Kronik ağrıda periferik, santral ve psikolojik mekanizmalar bir arada bulunabilir. [[K7 s. 1992]] Kronik kas-iskelet ve visseral ağrıda nosiseptör duyarlılaşması öne çıkarken nöropatik ağrıda sinir sisteminin farklı düzeylerindeki hasar bir arada etkili olabilir. [[K7 s. 1992]]</p>
${ag01bSekil('kronik','Miyelin kaybında komşu lifin uyarılması','Periferik sinirin, dorsal kök gangliyonunun, kökün veya daha merkezî yapıların kısmi ya da tam lezyonları nöropatik ağrıyla ilişkili olabilir. [[K7 s. 1992]]')}
<ul><li><b>Primer afferent.</b> Nöromada kendini sürdüren spontan deşarj, kronik basıda belirgin mekanik duyarlılık gelişebilir. [[K7 s. 1993]] Reseptörlerin mekanik, termal ve kimyasal uyaranlara duyarlılığı ve adrenerjik reseptörlerin sayısı artabilir, sinirde inflamasyon eşlik edebilir. [[K7 s. 1992]]</li>
<li><b>Lifler arası geçiş.</b> Demiyelinizasyon, komşu duyu lifleri ile ağrı lifleri arasında elektriksel kısa devreye izin verebilir. [[K7 s. 1993]] Efaptik iletim denen bu durumda hasar alanına uygulanan zararsız uyaran nosiseptif lifi etkinleştirir. [[K7 s. 1993]]</li>
<li><b>Dorsal boynuz ve talamus.</b> Reseptif alanlar yeniden düzenlenince çevredeki sağlam sinirlerden gelen girdi hasar alanının sinyalini güçlendirebilir. [[K7 s. 1993]] Deafferente nöronların spontan etkinliği, dorsal boynuz veya talamik çekirdeklerde kendiliğinden deşarj ve WDR nöronlarında wind-up ağrıya katkıda bulunur. [[K7 s. 1993]]</li>
<li><b>İnhibisyon kaybı.</b> Segmental baskının kalkması ve normal duyu girdisine bağımlı inen inhibisyonun kaybı iletim artışının ayrı nedenleridir. [[K7 s. 1993]] Talamus ve diğer supraspinal yapıların lezyonları da mekanizmalar arasındadır. [[K7 s. 1993]]</li></ul>
<p>Deneyde sistemik lokal anestezikler ve antikonvülzanlar duyarlılaşmış veya hasarlı nöronun spontan ateşlemesini baskılar. [[K7 s. 1992–1993]] Bazı hastalarda lidokain, meksiletin veya karbamazepinle sağlanan klinik yarar bu gözlemle uyumludur. [[K7 s. 1993]]</p>
<p><b>Sempatik katkı.</b> Kompleks bölgesel ağrı sendromu, avülsiyon veya amputasyon sonrası deafferentasyon ve postherpetik nevraljide sempatik bloktan yarar görülebilir. [[K7 s. 1993]] Blok yanıtı sempatik katkıyı destekler, ancak bazı hastalardaki sıcak ve eritemli deri salt vazokonstriksiyon, ödem ve hiperaljeziyle açıklanamaz. [[K7 s. 1993]] Ağrı lifi ile komşu demiyelinize sempatik lif arasında efaptik iletim varsayımı da klinik ve deneysel gözlemlerle yeterince desteklenmemiştir. [[K7 s. 1993]]</p>
<h3>Psikolojik ve çevresel katkı</h3>
<p>Bu etkenler genellikle diğer mekanizmalarla birlikte bulunur, kronik ağrıyı tek başına açıklamaları seyrektir. [[K7 s. 1994]]</p>
<ul><li>Psikofizyolojik mekanizmada duygusal etken yakınmayı başlatır, örneği gerilim tipi baş ağrısıdır. [[K7 s. 1994]]</li>
<li>Edimsel öğrenmede küçük bir yaralanmadan sonra eşin ilgisi gibi sonuçlar ağrı davranışını pekiştirebilir. [[K7 s. 1994]]</li>
<li>Kitap bedensel işlevlerle aşırı uğraşı majör duygudurum bozuklukları, şizofreni ve somatizasyon ya da konversiyonla ilişkilendirir. [[K7 s. 1994]]</li>
<li>Kitabın somatoform ağrı olarak adlandırdığı saf psikojenik mekanizmada nosiseptif girdi olmadan da kişi acı çeker. [[K7 s. 1994]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01b-stres"><h2>Ağrının sistemik karşılığı</h2>
<p class="intro">Akut ağrıda stres yanıtı genellikle ağrının şiddetiyle orantılıdır, orta veya şiddetli ağrı yeri neresi olursa olsun perioperatif iyileşmeyi olumsuz etkileyebilir. [[K7 s. 1994]]</p>
${ag01bSekil('stres','Kesi ağrısı solunumu nasıl kısıtlar?','Afferent kol ağrı yollarından, efferent kol sempatik sinir sistemi ve endokrin yanıttan oluşur. [[K7 s. 1994]]')}
<p>Sempatik çıkış iç organlarda artar ve adrenal medulladan katekolamin salınır, hormonal yanıta hipotalamus aracılı refleksler de katılır. [[K7 s. 1994]]</p>
<ul><li><b>Dolaşım.</b> Hipertansiyon, taşikardi, miyokard uyarılabilirliğinde ve sistemik damar direncinde artış görülebilir. [[K7 s. 1994]] Normal ventrikül çoğunlukla debiyi artırır, işlevi bozuk ventrikülde debi azalabilir. [[K7 s. 1994–1995]] Miyokardın artan oksijen gereksinimi iskemiyi başlatabilir veya ağırlaştırabilir. [[K7 s. 1995]]</li>
<li><b>Solunum.</b> Oksijen tüketimi ve karbondioksit üretimi artınca dakika ventilasyonu ve özellikle akciğer hastasında solunum işi artar. [[K7 s. 1995]] Toraks veya karın kesisi ağrısında göğüs duvarını koruyarak soluma tidal hacmi ve fonksiyonel rezidüel kapasiteyi düşürür. [[K7 s. 1995]] Atelektazi, akciğer içi şant, hipoksemi ve daha seyrek hipoventilasyon gelişebilir, vital kapasitenin azalması öksürmeyi ve sekresyon temizliğini bozar. [[K7 s. 1995]]</li>
<li><b>Bağırsak ve mesane.</b> Sempatik tonus sfinkterleri kasar, bağırsak ve mesane motilitesini azaltarak ileus ve retansiyonu kolaylaştırır. [[K7 s. 1995]] Mide asidi artışı stres ülserine zemin hazırlar, bulantı, kusma ve kabızlık sık görülür. [[K7 s. 1995]] Anestezide veya ameliyat sonrası analjezide kullanılan sistemik opioidler de ileus ve idrar retansiyonunun sık nedenidir. [[K7 s. 1995]]</li>
<li><b>Metabolizma ve sıvı.</b> Katekolaminler, kortizol ve glukagon artar, insülin ve testosteron salımı baskılanır. [[K7 s. 1995]] Sonuçta azot dengesi negatifleşir, karbonhidrat toleransı bozulur ve lipoliz artar. [[K7 s. 1995]] Kortizol, renin, anjiyotensin, aldosteron ve antidiüretik hormon artışı sodyum ve su tutulmasına, ardından hücre dışı hacmin genişlemesine yol açar. [[K7 s. 1995]]</li>
<li><b>Hemostaz ve bağışıklık.</b> Trombosit adezyonu artabilir, fibrinoliz azalabilir ve hiperkoagülabilite gelişebilir. [[K7 s. 1995]] Lökositoza enfeksiyona yatkınlık eşlik edebilir, sürekli hiperglisemi bu riski artırır. [[K7 s. 1996]] Strese bağlı immün baskılanma tümör büyümesi ve metastazı kolaylaştırabilir. [[K7 s. 1996]]</li>
<li><b>Duygudurum.</b> Akut ağrıda kaygı ve uyku bozukluğu, uzamış ağrıda depresyon sıktır. [[K7 s. 1996]] Engellenme hissi ve öfke aileye, arkadaşlara veya sağlık çalışanlarına yönelebilir. [[K7 s. 1996]]</li></ul>
<p>Kronik ağrıda belirgin nöroendokrin stres yanıtı genellikle şiddetli, tekrarlayıcı periferik nosiseptif ağrıda veya paraplejiyle ilişkili ağrı gibi santral mekanizma belirginse görülür. [[K7 s. 1996]] Uyku ve duygulanım bozuklukları, özellikle depresyon ön plandadır, iştah değişikliği ve sosyal ilişkilerde stres de sık görülür. [[K7 s. 1996]]</p></section>

<section class="wrap blk ders-sec" id="ag01b-olcum"><h2>Hastanın tarifinden ölçüm aracına</h2>
<p class="intro">Ağrının nerede ve ne zaman başladığını, nasıl hissedildiğini, neyle azalıp arttığını ve önceki tedavilerle zaman içinde nasıl değiştiğini sorun. [[K7 s. 1996]]</p>
${ag01bSekil('olcum','McGill anketinde sözcük kümelerinin dağılımı','Ağrının şiddetini bildirmek ile niteliğini tarif etmek farklı ölçüm görevleridir. [[K7 s. 1997]]')}
<p>Öykü ve muayenede ağrının yerini, tipini ve varsa sistemik sonuçlarını belirleyin, kronik ağrıya eşlik eden psikolojik bileşeni de araştırın. [[K7 s. 1996]] Anketler, vücut şemaları ve ölçekler hastanın ağrıyı ve yaşam kalitesine etkisini ifade etmesini kolaylaştırır. [[K7 s. 1996]] Direkt grafi, BT, MRG ve kemik sintigrafisi altta yatan nedeni aydınlatabilir, tedavi seçeneklerini belirlemeden önce değerlendirmeyi bütünleyin. [[K7 s. 1996–1997]]</p>
<p>Psikolojik, sosyal ve kültürel etkenler öznel ağrı deneyimini biçimlendirir. [[K7 s. 1997]] Hasta doku hasarını, bedensel tepkiyi veya duygusal sıkıntıyı tarif ediyor olabilir, ölçülen özelliği baştan tanımlayın. [[K7 s. 1997]]</p>
<ul><li><b>Sayısal derecelendirme.</b> Hasta ağrısının şiddetine bir sayı verir: 0 ağrı yok, 10 olabilecek en kötü ağrıdır. [[K7 s. 1997]]</li>
<li><b>Wong–Baker FACES.</b> Üç yaş ve üzeri çocuklar için geliştirilmiş bu araç iletişim güçlüğünde yararlı olabilir. [[K7 s. 1997]] Hasta ağrısızlığı gösteren gülen yüzden en kötü ağrıyı gösteren çok mutsuz yüze uzanan ifadeler arasından kendisine uyanı işaret eder. [[K7 s. 1997]]</li>
<li><b>Görsel analog ölçek (VAS).</b> Bir ucunda ağrısızlık, diğerinde hayal edilebilecek en kötü ağrı yazan 10 cm’lik yatay çizgiyi hastaya verin. [[K7 s. 1997]] Hasta şiddeti çizgide işaretler, ağrısız uçtan işarete kadar olan mesafe sayısal ölçümü verir. [[K7 s. 1997]] Bu basit ve hızlı yöntemin sonuçları diğer güvenilir yöntemlerle iyi korelasyon gösterir. [[K7 s. 1997]]</li>
<li><b>McGill Ağrı Anketi (MPQ).</b> Hasta yakınmasına uyan sözcük kümelerini seçer ve her kümede ağrısını en iyi anlatan sözcükleri işaretler. [[K7 s. 1997]] Yirmi kümenin 10’u duyusal, 5’i duygulanımsal, 1’i değerlendirici ve 4’ü çeşitli tanımlayıcılardan oluşur. [[K7 s. 1997]]</li></ul>
${ag01bSekil('vas','VAS üzerinde işareti taşıyın','Ekrandaki şematik çizgi, gerçek uygulamada kullanılan 10 cm’lik çizgiyi temsil eder. [[K7 s. 1997]]')}
<p class="viz-foot">Çizimin ekrandaki boyu cihaza göre değişir. Basılı VAS’ta iki uç arasındaki mesafe 10 cm’dir. [[K7 s. 1997]]</p>
<p>VAS’ı okurken “ağrı yok” yazan ucu başlangıç alın ve bu uç ile işaret arasındaki uzaklığı okuyun. [[K7 s. 1997]] Çizginin diğer ucuna yaklaştıkça işaretin temsil ettiği şiddet hastanın hayal edebildiği en kötü ağrıya yaklaşır. [[K7 s. 1997]] Hasta bunun nasıl bir ağrı olduğunu anlatmak istediğinde sözcük seçimine geçin. [[K7 s. 1997]]</p>
<p>McGill’in üç boyutu duyusal–ayırt edici (nosiseptif yollar), güdüsel–duygulanımsal (retiküler ve limbik yapılar) ve bilişsel–değerlendirici (serebral korteks) boyutlardır. [[K7 s. 1997]]</p></section>

<section class="wrap blk ders-sec" id="ag01b-psiko"><h2>Psikososyal etkenler ve işlev kaybı</h2>
<p class="intro">Tıbbi inceleme nedeni açıklamıyorsa, ağrının şiddeti, niteliği veya süresi hasarla orantısızsa ya da psikososyal sorunlar belirginse davranışsal katkıyı değerlendirin. [[K7 s. 1998]]</p>
${ag01bSekil('psiko','Görüşmede ağrı ve duygusal sıkıntı','Psikolojik değerlendirme davranışsal etkenlerin rolünü aydınlatır. [[K7 s. 1998]]')}
<p>Minnesota Çok Yönlü Kişilik Envanteri (MMPI) psikolojik etkenlere ilişkin klinik izlenimi değerlendirmeye yardım eder, organik ve işlevsel ağrıyı güvenilir biçimde ayıramaz. [[K7 s. 1998]] Depresyon kronik ağrıda sıktır, çekilen acının ne kadarına katkıda bulunduğunu ayırmak güçtür. [[K7 s. 1998]] Beck Depresyon Envanteri majör depresyonlu hastaların belirlenmesine yardımcı olur. [[K7 s. 1998]]</p>
<p>İşlev kısıtlılığı ve yaşam kalitesi için Çok Boyutlu Ağrı Envanteri (MPI), SF-36, Ağrı Yetiyitimi İndeksi (PDI) ve Oswestry Yetiyitimi İndeksi (ODI) kullanılabilir. [[K7 s. 1998]] Ağrı ruhsal sıkıntı doğurabilir ve duygusal bozukluklar ağrıya eşlik edebilir, tedavi her iki sorunu da kapsar. [[K7 s. 1998]]</p>
<h3>K7’de duygusal veya ilişkili bozukluğa öncelik verilen durumlar</h3>
<ul><li><b>Somatizasyon.</b> Tıbben açıklanamayan bedensel belirtiler istem dışı sıkıntı ve fiziksel işlev kaybına yol açar. [[K7 s. 1999]]</li>
<li><b>Konversiyon.</b> İstemli hareket veya duyu kaybı tıbbi bir hastalığı düşündürür, tıbben açıklanamaz, psikolojik etkenlerle ilişkilidir ve belirti kasıtlı üretilmez. [[K7 s. 1999]]</li>
<li><b>Hipokondriyazis.</b> Yeterli tıbbi değerlendirme ve güvenceye karşın ciddi hastalık korkusuyla aşırı uğraş altı aydan uzun sürer. [[K7 s. 1999]]</li>
<li><b>Temaruz.</b> İşten kaçınma veya tazminat gibi dış kazançlar için bedensel ya da psikolojik belirtiler kasıtlı üretilir. [[K7 s. 1999]]</li>
<li><b>Maddeyle ilişkili bozukluklar.</b> Reçeteli veya yasa dışı maddelerin alışkanlık halinde kötüye kullanılması ağrı yakınmaları ve ilaç arama davranışından önce başlayıp bunları yönlendirebilir. [[K7 s. 1999]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01b-emg"><h2>İğne EMG’si ve sinir iletim çalışması</h2>
<p class="intro">Kasın elektriksel kaydı ile sinirin iletim incelemesi birbirini tamamlar, nörojenik ve miyojenik bozuklukların ayrımına ve lezyon düzeyinin bulunmasına yardım eder. [[K7 s. 1999–2000]]</p>
${ag01bSekil('emg','İğne EMG’sinde kayıt yerini bulun','İğne elektrot tek bir kasın potansiyellerini önce istirahatte, ardından istemli hareket sırasında kaydeder. [[K7 s. 2000]]')}
<p>Tuzaklanma, radiküler sendrom, sinir travması veya polinöropati tanısını destekleyen örüntü omurilik, kök, ekstremite pleksusu ve periferik sinir arasında yer belirlemeye yardımcı olabilir. [[K7 s. 1999]] Psikojenik veya işlevsel sendrom düşünüldüğünde organik bir bozukluğun katkısını aydınlatabilir. [[K7 s. 1999–2000]]</p>
<ul><li><b>İğne kaydı.</b> Giriş aktivitesinin sürmesi, pozitif keskin dalgalar, fibrilasyonlar ve fasikülasyon potansiyelleri denervasyonu düşündürür. [[K7 s. 2000]] Kas hastalığında potansiyel genliği ve süresi değişebilir, polifazik aksiyon potansiyelleri görülebilir. [[K7 s. 2000]]</li>
<li><b>Motor iletim.</b> Motor veya karma sinir supramaksimal uyarılır, ilgili kas üzerinden bileşik motor aksiyon potansiyeli kaydedilir. [[K7 s. 2000]] Uyaranla kas yanıtının başlangıcı arasındaki latans en hızlı ileten motor lifleri yansıtır. [[K7 s. 2000]] Genlik işlevsel motor ünite sayısı, süre sinirdeki iletim hızlarının dağılımı hakkında bilgi verir. [[K7 s. 2000]]</li>
<li><b>İki uyarım yeri.</b> Aynı siniri iki noktadan uyarıp latansları karşılaştırmak iletim hızını belirlemeyi sağlar. [[K7 s. 2000]] Saf duyu siniri uyarıldığında aksiyon potansiyeli proksimalden veya distalden kaydedilebilir, distal kayıt antidromiktir. [[K7 s. 2000]]</li>
</ul>
${ag01bSekil('motor','Motor iletim çalışmasında uyarı yeri ve yanıt','İz şematiktir, uyarıdan yanıtın başlangıcına kadar geçen zaman ile kas yanıtının kendi süresi ayrı ölçümlerdir. [[K7 s. 2000]]')}
<p>Kaydı okumaya uyarı anından başlayın ve önce kas potansiyelinin başlangıcını bulun. [[K7 s. 2000]] Bu aralığı belirledikten sonra kas yanıtına dönün: yanıtın büyüklüğü ile ne kadar sürdüğü, motor ünite sayısı ve iletim hızlarının dağılımı hakkında farklı soruları yanıtlar. [[K7 s. 2000]]</p>
<ul><li><b>Dağılım.</b> Travma, bası veya tuzaklanmaya bağlı mononöropati, birden çok siniri tutan süreçten ayırt edilebilir. [[K7 s. 2000]] Akut ya da kronik polinöropatiler diyabet, alkol kötüye kullanımı, malnütrisyon, toksinler ve kemoterapötikler gibi ilaçlarla ilişkili, yaygın ve simetrik olabilir. [[K7 s. 2000]] Mononöropati multiplekste tutulum odaksal ve düzensiz dağılır. [[K7 s. 2000]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01b-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi bağımsız olarak değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="ag01b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01b-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01b-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><span class="tag">Açılış sorusu</span><p>Amputasyon sonrası ağrı yakınmasıyla başvuran bir hastayı değerlendiriyorsunuz. Hangi mekanizmaları düşünür, hastanın yaşadığı ağrıyı ve işlev kaybını nasıl ölçersiniz? [[K7 s. 1993–1998]]</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Ağrının yerini, başlangıcını, niteliğini, seyrini, artıran ve azaltan etkenleri ve önceki tedavileri sorun. [[K7 s. 1996]]</li>
<li>Deafferentasyon, spontan periferik veya santral deşarj ve inhibitör girdi kaybını tartışın, bazı hastalarda sempatik katkı bulunabileceğini belirtin. [[K7 s. 1992–1993]]</li>
<li>Şiddet için sayısal ölçeği veya VAS’ı, nitelik için McGill’i seçin. [[K7 s. 1997]] Uyku, duygudurum, yaşam kalitesi ve işlevi ayrıca sorgulayın. [[K7 s. 1996–1998]]</li>
<li>Muayeneye göre olası lezyonun düzeyini belirleyin, nörojenik veya miyojenik katkı sorusunu EMG ve iletim incelemeleriyle araştırın. [[K7 s. 1999–2000]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> 10 cm’lik VAS’ın iki ucunu adlandırın, hastanın işaretini koyun ve hangi mesafeyi ölçeceğinizi gösterin. [[K7 s. 1997]]</div>
<h3>Ek sorular</h3><ul><li>Sempatik blokla ağrının azalması neyi destekler, sıcak ve kızarık deri hangi açıklamayı sınırlar? [[K7 s. 1993]]</li><li>MMPI ile Beck hangi farklı soruları yanıtlar? [[K7 s. 1998]]</li><li>Motor yanıtın latansı, genliği ve süresinden hangi ayrı bilgileri elde edersiniz? [[K7 s. 2000]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01b-ozet"><h2>Özet</h2><ul class="ozet">
<li>Hasarlı dokuda eşik düşer, dorsal boynuzda aynı girdinin tekrarı giderek büyüyen bir yanıt doğurabilir. [[K7 s. 1988–1990]]</li>
<li>Nöropatik ağrıda kendiliğinden deşarj, bağlantıların yeniden düzenlenmesi ve inhibitör kontrolün kaybı birlikte rol oynayabilir. [[K7 s. 1992–1993]]</li>
<li>Ağrının şiddetini, niteliğini ve işlevsel etkisini ayrı ayrı değerlendirin. [[K7 s. 1996–1998]]</li>
<li>İğne EMG’si kas etkinliğini, sinir iletim incelemesi uyarılmış yanıtın zaman ve büyüklük özelliklerini ortaya koyar. [[K7 s. 2000]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="01b"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/agri/01a">← Ağrının tanımı, sınıflaması ve ağrı yolları</a><a href="#/dersler/agri/01c">Sonraki: Tuzak sendromları, miyofasiyal ağrı, fibromiyalji ve bel ağrısı →</a></nav></section>`
};
