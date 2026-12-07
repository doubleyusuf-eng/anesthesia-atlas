VERI.sorular = VERI.sorular || {};
VERI.sorular['kl04g-1'] = {
  no:1, kok:'Kardiyak girişimlerde anestezi ve görüntüleme', kagit:'Paper B · Klinik anestezi', kaynak:'[[K7 s. 894–895]]',
  onermeler:[
    {t:'Impella sol atriyumdan kan alır.',d:false,n:'Pompanın girişi sol ventrikülde, çıkışı aorttadır. [[K7 s. 894]]'},
    {t:'Frenik sinirin izlenmesi için spontan ventilasyon istenebilir.',d:true,n:'Atriyal fibrilasyon ablasyonunda frenik sinir yaralanması olasıdır ve girişimci spontan ventilasyon isteyebilir. [[K7 s. 894]]'},
    {t:'Atriyal fibrilasyon ablasyonunda genel anestezinin sedasyona üstünlüğü gösterilmiştir.',d:false,n:'İki yaklaşım arasında üstünlük gösterilmemiştir. [[K7 s. 894]]'},
    {t:'Transapikal aort kapağı girişiminde genel anestezi ve TEE tercih edilir.',d:true,n:'Çoğu merkez TAVR’da sedasyon ve transtorasik ekokardiyografi kullanır, transapikal yaklaşımda ise genel anestezi ve TEE tercih edilen yöntem olarak kalır. [[K7 s. 894–895]]'},
    {t:'Perkütan mitral kapak onarımında TEE sınırlı önem taşır.',d:false,n:'TEE hem perkütan mitral onarımda hem de kapak değişiminde temel görüntüleme yöntemidir. [[K7 s. 895]]'}
  ]
};
VERI.sorular['kl04g-2'] = {
  no:2, kok:'Karotis klempi sırasında beyin perfüzyonu', kagit:'Paper B · Klinik anestezi', kaynak:'[[K7 s. 898–900]]',
  onermeler:[
    {t:'Güdük basıncı 50 mmHg altındaysa şant düşünülebilir.',d:true,n:'Klempin kraniyalindeki internal karotis basıncı karşı taraftan gelen kollateral akım hakkında fikir verir. [[K7 s. 899]]'},
    {t:'Belirgin hipokapni serebral perfüzyonu artırır.',d:false,n:'Aşırı hipokapni perfüzyonu azaltabilir, hiperkapni ise intraserebral çalmaya yol açabilir. [[K7 s. 898]]'},
    {t:'Uyanık hastada karşı elin sıkma gücü değerlendirilir.',d:true,n:'En kısa muayene bilinç, konuşma ve karşı elin sıkma gücünü kapsar. [[K7 s. 900]]'},
    {t:'Şant yerleştirilmesi aterom embolisine yol açabilir.',d:true,n:'Şant ilerletilirken plak materyali kopup embolize olabilir. [[K7 s. 899]]'},
    {t:'Şant gereksinimini EEG tek başına güvenilir biçimde öngörür.',d:false,n:'EEG ve somatosensoriyel uyarılmış potansiyellerin bu amaçla duyarlılığı ve özgüllüğü sınırlıdır. [[K7 s. 899]]'}
  ]
};
VERI.sorular['kl04g-3'] = {
  no:3, kok:'Elektif kardiyoversiyonda hazırlık, şok ve derlenme', kagit:'Paper B · Klinik anestezi', kaynak:'[[K7 s. 901–904]]',
  onermeler:[
    {t:'Senkronize şok T dalgasına zamanlanır.',d:false,n:'Şok QRS sırasında verilir, ST segmentine veya T dalgasına düşmesi ventrikül fibrilasyonu başlatabilir. [[K7 s. 901–902]]'},
    {t:'İşlemden hemen önce EKG ile aritminin sürdüğü doğrulanır.',d:true,n:'İşlem öncesi EKG hedef ritmi, hemen sonraki EKG ise ortaya çıkan ritmi belgeler. [[K7 s. 902]]'},
    {t:'Açık hava yolu sağlama becerisi olan bir hekim hazır bulunmalıdır.',d:true,n:'Elektif işlem yerinde hava yolu yönetebilen hekim ile pacing dahil resüsitasyon olanakları bulunur. [[K7 s. 902]]'},
    {t:'Birden fazla şok gerekirse geçici apne görülebilir.',d:true,n:'Geçici hava yolu obstrüksiyonu veya apne özellikle birden fazla şok gerektiğinde görülebilir. [[K7 s. 903]]'},
    {t:'Gecikmiş uyanma serebral emboliyi düşündürebilir.',d:true,n:'Sol kalpten kaynaklanan trombüsün embolizasyonu uyanmayı geciktirebilir. [[K7 s. 904]]'}
  ]
};

// Her dal seçilen durumu, ara bulguyu ve klinik sonucu birlikte gösterir.
const KL04G_DALLAR = {
  destek:[
    ['TandemHeart','Sol atriyum','Transseptal giriş','Femoral arter','Pompa gövdesi vücut dışındadır. [[K7 s. 894]] Giriş kanülü septumu geçip sol atriyumdan kan alır ve pompa kanı femoral artere gönderir. [[K7 s. 894]]'],
    ['Impella','Sol ventrikül','Aort kapağını geçen pompa','Aort','Impella kanı sol ventrikülden alır ve aort kapağını geçen pompa aracılığıyla aorta verir. [[K7 s. 894]]'],
    ['CentriMag','Sol ventrikül ve femoral ven','Eksternal pompa','Aksiller arter','K7’de tarif edilen düzende dış pompa sol ventrikülden ve femoral venden kan alır, çıkış aksiller arterdedir. [[K7 s. 894]]']
  ],
  girisim:[
    ['Aort kapağı','Transkateter aort kapağı','Transapikal yaklaşım','Genel anestezi ve TEE','Önceleri transkateter aort kapağı değişiminde (TAVR) entübasyon ve TEE olağandı. [[K7 s. 894]] K7’ye göre çoğu merkez transapikal girişim dışında sedasyon ve transtorasik ekokardiyografi kullanır. [[K7 s. 895]]'],
    ['Mitral kapak','Perkütan onarım veya değişim','Kapak ve çevresinin izlenmesi','TEE','TEE, perkütan mitral onarım ve değişim için kritik önemdedir. [[K7 s. 895]] Cerrahi mitral kapak değişiminden kalan paravalvüler kaçaklarda perkütan kapatma tercih edilen tedavilerden biridir. [[K7 s. 895]]'],
    ['Sol atriyal apendiks','Persistan atriyal fibrilasyon','Antikoagülanı tolere edememe','Apendiksin cihazla kapatılması','WatchMan, Amulet veya Lariat kullanılabilir. [[K7 s. 895]] Kenardan kenara mitral onarımdakine benzer biçimde TEE ve floroskopi eşliğinde transseptal ponksiyon yapılır, ardından cihaz yerleştirilir. [[K7 s. 895]]'],
    ['Septal defekt','Erişkinde ASD veya PFO','Perkütan kapatma','Büyük defektlerde sıklıkla TEE','Erişkinlerde atriyal septal defekt (ASD) ve açık foramen ovale (PFO) perkütan kapatılabilir. [[K7 s. 895]]']
  ],
  emboli:[
    ['Oftalmik dal','Küçük emboli','Oftalmik arter dalları','Geçici tek göz körlüğü','Oftalmik dallara giden küçük emboliler geçici monoküler görme kaybı (amaurosis fugax) oluşturabilir. [[K7 s. 896]]'],
    ['Orta serebral arter','Daha büyük emboli','Orta serebral arter alanı','Karşı yüz ve kolda belirgin defisit','Büyük emboliler sıklıkla orta serebral artere ulaşır ve karşı yüz ile kolda belirgin motor ve duysal kayıp yapar. [[K7 s. 896]] Dominant hemisfer tutulursa afazi eklenir. [[K7 s. 896]]'],
    ['Ön serebral arter','Ön serebral arter embolisi','Karşı tarafta motor ve duysal kayıp','Bacakta daha ağır defisit','Ön serebral arter alanında motor ve duysal kayıp karşı bacakta daha belirgindir. [[K7 s. 896]]']
  ],
  darlik:[
    ['GİA','Geçici iskemik atak','Aynı tarafta > %70 darlık','Cerrahi girişim endikasyonu','Bu dalda iki bulgu birlikte aranır. [[K7 s. 896]] Geçici defisit ile ağır karotis darlığı aynı taraftaki karotis dolaşımına işaret etmelidir. [[K7 s. 896]]'],
    ['Minör inme','İnkomplet inme','Aynı tarafta ağır darlık','Cerrahi girişim endikasyonu','Bu dalda ölçüt, aynı taraftaki ağır darlıktır. [[K7 s. 896]] K7, minör inme geçiren hastada aynı taraftaki ağır darlığı ayrı bir girişim endikasyonu olarak sayar. [[K7 s. 896]]'],
    ['Semptomatik orta darlık','İpsilateral semptomlar','%30–70 darlık','Cerrahi girişim endikasyonu','Daha düşük dereceli darlıkta hangi tarafın semptom verdiği önemlidir. [[K7 s. 896]] K7 bu grupta plağın çoğunlukla ülsere olduğunu belirtir. [[K7 s. 896]]'],
    ['Asemptomatik darlık','İlgili karotis alanında semptom yok','>%60 darlık','K7’deki yaklaşım: stent','K7, bu hasta grubunda geçmişte endarterektomi önerildiğini aktarır. [[K7 s. 896]] K7, günümüzde bu grup için stent önerildiğini bildirir. [[K7 s. 896]]']
  ],
  basinc:[
    ['Hafif–orta hipertansiyon','Arter basıncında yükselme','Koroner dolaşım da gözetilir','İntravenöz nitrogliserin','Hipertansiyon ameliyat sırasında sıktır ve genellikle intravenöz vazodilatör gerektirir. [[K7 s. 898]] Hafif veya orta yükselmede nitrogliserin koroner dolaşıma yararlı etkisi nedeniyle uygun bir seçenektir. [[K7 s. 898]]'],
    ['Belirgin hipertansiyon','Arter basıncında belirgin yükselme','Daha güçlü vazodilatasyon','Nikardipin, nitroprussid veya klevidipin','Beta blokajı hipertansiyon kontrolünü kolaylaştırır ve vazodilatöre refleks taşikardiyi önler, ancak dikkatle kullanılmalıdır. [[K7 s. 898]]'],
    ['Hipotansiyon','Arter basıncında düşme','Vazopresör gereksinimi','Fenilefrin seçilirse küçük artışlar','Birçok klinisyen fenilefrini tercih eder ve aşırı basınç yükselmesini önlemek için küçük artışlarla uygular. [[K7 s. 898]]'],
    ['Bradikardi veya blok','Karotis baroreseptörüne traksiyon','Belirgin veya süren refleks yanıt','Atropin','Bazı cerrahlar refleksi önlemek için karotis sinüsü çevresine lidokain infiltre eder, ancak infiltrasyonun kendisi de bradikardi başlatabilir. [[K7 s. 898]]']
  ],
  klemp:[
    ['Oksimetre','Geçici klemp','NIRS ile hemisferik desatürasyon','Perfüzyonu ve şant gereğini değerlendir','Yakın kızılötesi spektroskopi (NIRS) genel anestezide bir hemisferin desatürasyonunu hızla fark etmeye yardımcı olabilir. [[K7 s. 899]]'],
    ['Güdük basıncı','Klempin kraniyalinde internal karotis','Güdük basıncı < 50 mmHg','Geçici şant düşünülebilir','Willis poligonunun tam olduğu varsayılırsa güdük basıncı karşı taraftan gelen kanlanma hakkında bilgi verir. [[K7 s. 899]]'],
    ['EEG / SSEP','Çapraz klemp sonrası','Elektrofizyolojik iskemi bulgusu','Şant kullanımı','İskemik değişikliklerin 10 dakikadan uzun sürmesi yeni ameliyat sonrası nörolojik defisitle ilişkili olabilir. [[K7 s. 899]]'],
    ['Uyanık muayene','Hasta ile konuşmayı sürdür','Bilinç, konuşma, karşı el sıkma','Yeni defisiti hemen değerlendir','Klemp sırasında perfüzyonun yeterliliği için en güvenilir değerlendirme uyanık hastanın nörolojik muayenesi olabilir. [[K7 s. 900]]']
  ],
  enerji:[
    ['Diğer SVT','AF dışı supraventriküler taşikardi','QRS ile senkron','25–50 J','K7’ye göre atriyal fibrilasyon dışındaki supraventriküler taşikardilerde bu enerji ile sinüs ritmi geri dönebilir. [[K7 s. 901]]'],
    ['AF','Atriyal fibrilasyon','QRS ile senkron','Genellikle en az 50–100 J','Kitap atriyal fibrilasyonda çoğu kez daha yüksek enerji kullanıldığını belirtir. [[K7 s. 902]]'],
    ['Stabil VT','Hemodinamik olarak stabil VT','QRS ile senkron','25–50 J','Stabil ventriküler taşikardi bu enerji aralığında sıklıkla sonlandırılabilir. [[K7 s. 902]]'],
    ['İnstabil VT','Hemodinamik olarak instabil VT','QRS ile senkron','200–360 J','K7 instabil ventriküler taşikardi için 200–360 J verir. [[K7 s. 902]]'],
    ['VF','Ventrikül fibrilasyonu','Senkronizasyon kullanılmaz','200–360 J','Kitap, ventrikül fibrilasyonunu senkronizasyon kuralının dışında tutar ve 200–360 J bildirir. [[K7 s. 901–902]]']
  ]
};
const kl04gSekil = (id, baslik, metin, foot) => `<div class="viz kl04g-sekil"><div class="viz-head"><h3>${baslik}</h3></div>
<div data-viz="kl04g_${id}">${(KL04G_DALLAR[id] || []).map(([ad,ilk,ara,son,aciklama])=>`<p><b>${ad}</b> · ${ilk} → ${ara} → ${son}. ${aciklama}</p>`).join('') || metin}</div>
<p class="viz-cap" aria-live="polite">${metin}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
const KL04G_NAV = [['nora','Kateter laboratuvarı'],['yapisal','Ablasyon ve yapısal girişimler'],['karotis','Karotis hastalığı'],['genel','Genel anestezi'],['sant','Klemp ve şant'],['vaka','Kardiyoversiyon vakası'],['sok','Senkronizasyon ve enerji'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];
SAYFALAR['dersler/klinik/04g'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 4 · Ders 04g',
  baslik:'Kardiyak NORA, karotis cerrahisi ve kardiyoversiyon',
  lede:'Karotis klempi altında beynin yeterince kanlandığını nasıl anlarsınız? Elektif kardiyoversiyonda hangi hazırlıklar şoktan önce tamamlanmalı?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL04G_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="kl04g-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl04g-nora"><h2>Kateter laboratuvarında revaskülarizasyon ve geçici destek</h2>
<p class="intro">Akut koroner sendroma kardiyojenik şok eşlik ediyorsa önce şoktan sorumlu lezyon açılabilir, tam revaskülarizasyon daha sonraya bırakılabilir. [[K7 s. 894]]</p>
${kl04gSekil('destek','Pompayı seçin ve kanın yolunu izleyin','Geçici desteğin kanı aldığı ve geri verdiği yer cihaza göre değişir. [[K7 s. 894]]','Önden şematik kalp kesiti; giriş, pompa ve çıkış yerleri K7 s. 894’teki tanımlara göre çizilmiştir, kanül boyları ölçekli değildir.')}
<p>Girişimsel kardiyolojideki ilerlemeler ameliyathane dışı anestezide (NORA) karşılaşılan hasta grubunu değiştirmiştir. [[K7 s. 893–894]] Rutin cerrahi revaskülarizasyon azalmış, cerrahiye gelen hastaların tıbbi sorunları ağırlaşmış ve cerrahi dışı girişim uygulanan karmaşık hastaların sayısı artmıştır. [[K7 s. 893–894]]</p>
<p>Hem akut hem kronik koroner sendromlarda tercih tam revaskülarizasyondur. [[K7 s. 894]] Şoktaki hastada iki aşamalı tedavi sırasında geçici mekanik dolaşım desteği gerekebilir. [[K7 s. 894]] Seçenekler arasında intraaortik balon pompası, ekstrakorporeal membran oksijenasyonu (ECMO) ve şekildeki pompalar bulunur. [[K7 s. 894]] ECMO ile Impella birlikte de kullanılabilir (ECMELLA). [[K7 s. 894]]</p></section>

<section class="wrap blk ders-sec" id="kl04g-yapisal"><h2>Ablasyonda ventilasyon, yapısal girişimde görüntüleme</h2>
<p class="intro">Atriyal fibrilasyon ablasyonunda frenik sinirin izlenmesi ventilasyon tercihini etkileyebilir, yapısal kalp girişimlerinde ise hedef yapı görüntüleme yöntemini belirler. [[K7 s. 894–895]]</p>
${kl04gSekil('girisim','Hedef yapıyı seçin: kateter yolu, cihaz ve görüntüleme','Transözofageal ekokardiyografi (TEE) yapısal kalp girişimi sırasında işlemi yönlendirebilir. [[K7 s. 894–895]]','Şematik kesit; TEE probu sol atriyumun arkasındaki özofagustadır. Septal defektte venöz yol şematiktir. [[K7 s. 895]]')}
<h3>Elektrofizyoloji laboratuvarı</h3>
<p>Atriyal fibrilasyon (AF) erişkinde en sık görülen sürekli aritmidir ve artmış ölüm riski, inme, kalp yetersizliği ve demansla ilişkilidir. [[K7 s. 894]] K7, ilaç tedavisine kıyasla endokardiyal ablasyona yönelimin arttığını bildirir. [[K7 s. 894]] Ablasyon sedasyonla veya laringeal maske ya da endotrakeal tüple genel anestezi altında yapılabilir ve yöntemlerden birinin üstünlüğü gösterilmemiştir. [[K7 s. 894]]</p>
<ul><li><b>Atriyoözofageal fistül.</b> Girişimci özofagus sıcaklık probu ve orogastrik tüp içinden yerleştirilen bir özofagus retraksiyon cihazı isteyebilir. [[K7 s. 894]]</li>
<li><b>Tamponad.</b> Atriyum duvarının perforasyonu tamponada yol açabilir. [[K7 s. 894]]</li>
<li><b>Frenik sinir yaralanması.</b> Sinir bütünlüğünü izleyebilmek için spontan ventilasyon istenebilir. [[K7 s. 894]]</li></ul>
<p>Girişimsel TEE birçok cerrahi dışı işlemde istenir ve K7’de bunların en sık uygulananı TAVR olarak verilir. [[K7 s. 894]]</p>
<h3>Gebelikte kalp hastalığı</h3>
<p>K7, gelişmiş ülkeler arasında anne ölüm hızının en yüksek olduğu ülke olarak ABD’yi verir ve kardiyovasküler hastalıkların önemli payını vurgular. [[K7 s. 895]] Edinsel tablolar arasında peripartum kardiyomiyopati, pulmoner hipertansiyon ve iskemik kalp hastalığı sık görülür. [[K7 s. 895]] Gebe hasta düzeltilmemiş doğumsal kalp hastalığıyla veya geçirilmiş düzeltici cerrahinin sekelleriyle de başvurabilir. [[K7 s. 895]]</p></section>

<section class="wrap blk ders-sec" id="kl04g-karotis"><h2>Karotis plağından klinik bulguya</h2>
<p class="intro">Ana karotisin çatallanması, özellikle internal karotisin başlangıcı, geçici iskemik atağa veya inmeye yol açabilen aterosklerotik plakların sık yerleşim yeridir. [[K7 s. 896]]</p>
${kl04gSekil('emboli','Embolinin ulaştığı damarı seçin','Kollateral kanlanması olmayan bir alana giden embolinin belirti verme olasılığı daha yüksektir. [[K7 s. 896]]','Yandan beyin görünümü; ÖSA alanı medial yüzdedir, burada üst kenar şeridi olarak gösterilir. OSA: orta serebral arter, ÖSA: ön serebral arter.')}
<p>İnmelerin %80’i iskemik, %20’si hemorajiktir. [[K7 s. 895]] İskemik inmeye genellikle emboli, daha seyrek tromboz neden olur ve subaraknoid kanamadan sonra ağır vazospazm da inme oluşturabilir. [[K7 s. 895]] Plaktan trombosit-fibrin veya plak materyali kopabilir, damar daralabilir ya da tromboz veya plak içine kanama lümeni tamamen kapatabilir. [[K7 s. 896]]</p>
<ul><li><b>Süre.</b> Kitabın aktardığı geleneksel tanımda inme 24 saatten uzun süren defisittir ve patolojik karşılığı çoğunlukla fokal beyin infarktıdır. [[K7 s. 895–896]] Geçici iskemik atakta (GİA) defisit 24 saat içinde düzelir ve neden ileri darlıkta düşük akım ya da ekstrakraniyal damardan veya kalpten gelen emboli olabilir. [[K7 s. 896]]</li>
<li><b>Seyir ve yaygınlık.</b> Bulgu ve belirtilerin giderek ağırlaşması ilerleyen inmeyi düşündürür. [[K7 s. 896]] Tam inmede ilgili alan bütünüyle etkilenmiştir (örneğin hemipleji), inkomplet inmede ise aynı alanda iskemi riski taşıyan doku kalır (örneğin hemiparezi). [[K7 s. 896]] Büyük inmeden önce GİA veya minör inme görülmesi sıktır. [[K7 s. 896]]</li></ul>
<h3>Hangi lezyona girişim düşünülür?</h3>
<table class="tbl"><thead><tr><th>Hasta grubu</th><th>Darlık</th><th>K7’deki yaklaşım</th></tr></thead><tbody>
<tr><td>GİA</td><td>Aynı tarafta ağır, &gt; %70</td><td>Cerrahi girişim [[K7 s. 896]]</td></tr>
<tr><td>Minör (inkomplet) inme</td><td>Aynı tarafta ağır</td><td>Cerrahi girişim [[K7 s. 896]]</td></tr>
<tr><td>Aynı tarafta semptom</td><td>%30–70 (çoğu kez ülsere plak)</td><td>Cerrahi girişim [[K7 s. 896]]</td></tr>
<tr><td>Asemptomatik</td><td>&gt; %60</td><td>Eskiden endarterektomi, K7’de stent [[K7 s. 896]]</td></tr></tbody></table>
${kl04gSekil('darlik','Darlığı kaydırın, grubu seçin','K7, cerrahi girişim endikasyonlarını darlığın derecesi ve aynı taraftaki semptomlarla birlikte tanımlar. [[K7 s. 896]]','Karotis çatalının boyuna kesiti ve internal karotis kesiti şematiktir; aralıklar K7 s. 896’dan alınmıştır.')}
<div class="note plain"><b>Atlas notu.</b> Kitap asemptomatik &gt; %60 darlıkta artık stenti önerir. Güncel Avrupa (ESVS) ve AHA/ASA kılavuzları seçilmiş asemptomatik hastada öncelikle endarterektomiyi önerir; stent, özellikle cerrahi riski yüksek hastada bir seçenektir.</div>
<h3>Riski hastaya göre değerlendirme</h3>
<p>Hastayı değerlendirirken ölüm riski ile yeni bir nörolojik defisit gelişme riskini ayrı ele alın. [[K7 s. 896]] Açık cerrahide mortalite %1–4’tür ve ölümler başlıca kardiyak komplikasyonlara, özellikle miyokart infarktüsüne bağlıdır. [[K7 s. 896]] Perioperatif morbidite %4–10 olup ağırlıkla nörolojiktir ve ameliyat öncesinde defisiti olanlar nörolojik olay açısından en yüksek riski taşır. [[K7 s. 896]]</p>
<p>Çalışmalarda 75 yaşın üzerinde olma, semptomatik lezyon, kontrolsüz hipertansiyon, anjina, karotis trombüsü ve karotis sifonuna yakın oklüzyon artmış cerrahi riskle ilişkilendirilmiştir. [[K7 s. 896]] Kitap, önceki iki on yılda komplikasyonların belirgin azaldığını, ancak sedasyonla servikal pleksus bloğu ve nöromonitörizasyonla entübasyonlu genel anestezi arasındaki tercihin tartışmalı kaldığını bildirir. [[K7 s. 896–897]]</p></section>

<section class="wrap blk ders-sec" id="kl04g-genel"><h2>Karotis endarterektomisinde beyni ve kalbi korumak</h2>
<p class="intro">Ortalama arter basıncını hastanın alışılmış düzeyinde veya biraz üzerinde tutmak ve taşikardiden kaçınmak, beyin ve kalp perfüzyonunu korumanın temelidir. [[K7 s. 897]]</p>
${kl04gSekil('basinc','Monitördeki bulguyu seçin, tedaviye yanıtı izleyin','Vazodilatörün seçimi hipertansiyonun derecesine bağlıdır. [[K7 s. 898]]','Şematik EKG ve arter içi basınç izi; genlikler ölçekli değildir, kitap bu bulgular için sayısal eşik vermez.')}
<ul><li><b>Başlangıç durumunu kaydedin.</b> Endarterektomi hastalarının çoğu ileri yaşta, hipertansif ve yaygın arteriyosklerotiktir, birçoğunda diyabet de vardır. [[K7 s. 897]] Mevcut nörolojik defisitleri tanımlayın ve eşlik eden hastalıkları kontrol altına alın. [[K7 s. 897]] Yeni postoperatif defisitlerin çoğu cerrahi teknikle ilişkili görünür. [[K7 s. 897]]</li>
<li><b>Kardiyak durum ve glisemi.</b> Olağan kardiyak ilaçları cerrahiye kadar zamanında sürdürün, kan basıncını ve glisemiyi kontrol edin. [[K7 s. 897]] Anjina stabil ve kontrol altında olmalı, belirgin konjestif kalp yetersizliği bulguları bulunmamalıdır. [[K7 s. 897]] Kontrolsüz hiperglisemi iskemik beyin hasarını ağırlaştırarak morbiditeyi artırabilir ve ileri yaştaki hasta premedikasyona daha duyarlı olabilir. [[K7 s. 897]]</li>
<li><b>İzlem.</b> Arter içi basınç hemen her hastada izlenir, EKG’ye iskemi için V5 derivasyonu eklenir ve bilgisayarlı sürekli ST analizi tercih edilir. [[K7 s. 897]] Önemli kan kaybı veya sıvı kayması olağan değildir. [[K7 s. 897]] <a href="#/dersler/fizik/06b">Arter basıncı ölçümü</a></li>
<li><b>İndüksiyon ve idame.</b> Propofol ile etomidat serebral metabolizma hızını kan akımından oransal olarak daha fazla düşürdükleri için sık seçilir. [[K7 s. 897]] Entübasyonun hipertansif yanıtı küçük opioid veya beta bloker dozlarıyla hafifletilebilir. [[K7 s. 897–898]] İzofluranın iskemiye karşı kuramsal üstünlüğüne karşın yazarlar inhalasyon ajanları arasındaki farkı klinik açıdan önemli bulmaz, bazı klinisyenler hızlı uyanma için remifentanil seçer. [[K7 s. 898]]</li>
<li><b>Klemp öncesi.</b> Hiperkapni intraserebral çalmaya, aşırı hipokapni perfüzyon azalmasına yol açabileceğinden ventilasyonu normokapni için ayarlayın. [[K7 s. 898]] İskemik nöronlarda hipergliseminin olumsuz etkisi nedeniyle idamede glikozsuz sıvı kullanılır. [[K7 s. 898]] Karotis kapatılmadan önce genellikle intravenöz 5.000–7.500 ünite heparin verilir, deri kapanmadan önce çoğunlukla protaminle geri çevrilir. [[K7 s. 898]]</li></ul>
<h3>Uyanma ve hava yolu</h3>
<p>Hızlı uyanma hemen nörolojik muayeneye olanak verir, ancak taşikardi ve hipertansiyonu tedavi etmeye hazırlıklı olunmalıdır. [[K7 s. 898]] İpsilateral baroreseptör denervasyonu ameliyat sonrasında hipertansiyona katkıda bulunabilir, karotis cisimciğinin denervasyonu ise hipoksemiye ventilatuvar yanıtı köreltir. [[K7 s. 898]]</p>
<div class="note"><b>Ekstübasyondan sonra boynu izleyin.</b> Büyüyen yara hematomu hava yolunu tehdit ediyorsa ilk manevra yarayı açıp hematomu boşaltmak olabilir. [[K7 s. 898–899]] Geçici ses kısıklığı rekürren laringeal sinirin, dilin ameliyat tarafına sapması hipoglossal sinirin cerrahi retraksiyonuyla ilişkili olabilir. [[K7 s. 899]]</div></section>

<section class="wrap blk ders-sec" id="kl04g-sant"><h2>Klemp altında şant gereksinimini değerlendirme</h2>
<p class="intro">Geçici şant yetersiz serebral oksijenlenmeyi önleyebilir, ancak yerleştirilirken ateromu koparıp emboliye neden olabilir. [[K7 s. 899]]</p>
${kl04gSekil('klemp','Klemp altında karşı taraftan gelen kanı izleyin','Bazı cerrahlar rutin şant kullanır, ancak şantın sonuçlara etkisine ilişkin veriler kesin değildir. [[K7 s. 899]]','Şematik çizim; güdük basıncı, klempin kraniyalindeki internal karotiste ölçülür ve Willis poligonunun tam olduğu varsayılır. Tek sayısal eşik 50 mmHg’dir. [[K7 s. 899]]')}
<p>Rutin şant postoperatif nörolojik defisitleri artırabilir. [[K7 s. 899]] Çok kanallı kayıt ve bilgisayarlı işleme elektroensefalografinin (EEG) duyarlılığını artırabilir. [[K7 s. 899]] Yine de ne EEG ne somatosensoriyel uyarılmış potansiyeller (SSEP) şant gereğini veya sonradan defisit gelişeceğini yeterli duyarlılık ve özgüllükle öngörür. [[K7 s. 899]]</p>
<p>Şant kararında sorulan soru, klemp konulduğunda karşı taraftan gelen kanın ilgili hemisfere yetip yetmediğidir. [[K7 s. 899]] Güdük basıncı bu soruyu damar içi basınç üzerinden, NIRS ise hemisferin oksijenlenmesi üzerinden ele alır. [[K7 s. 899]]</p><p>Ksenon-133 ile bölgesel serebral kan akımı, transkraniyal Doppler ile orta serebral arter akım hızı, juguler venöz oksijen satürasyonu ve transkonjonktival oksijen gerilimi de tek başına yeterince güvenilir değildir. [[K7 s. 899]]</p>
${kl04gSekil('cea', 'Uyanık karotis endarterektomisi: rejyonal anestezi ve izlem', 'KEA altında yüzeyel servikal pleksus bloğu, baş-boyun sahası ve karşı el muayenesi. [[K7 s. 897–900]]')}
<h3>Rejyonal anestezi ve uyanık hasta</h3>
<ul><li>Yüzeyel servikal pleksus bloğu C2–C4 sinirlerini bloke ederek hastanın rahat ve uyanık kalmasını sağlar, derin blok gerekmez. [[K7 s. 899–900]] Derin blok yapılsa da yapılmasa da hastaların kayda değer bir bölümünde cerrahın karotis kılıfına lokal anestezik vermesi gerekir. [[K7 s. 900]]</li>
<li>Minimal sedasyon altında hasta ile sohbeti sürdürmek, konuşma ve bilinç değişikliğini işlem sırasında fark etmeyi sağlar. [[K7 s. 900]] Karşı el sıkma gücüyle birlikte bu muayene, yeni nörolojik defisiti tanımaya ve şant gereğini o anda değerlendirmeye yarar. [[K7 s. 900]]</li>
<li>Bazı çalışmalar rejyonal anestezide hemodinaminin daha stabil seyrettiğini düşündürür, ancak sonuçlar genel anesteziyle benzer görünür. [[K7 s. 900]] Yöntem hem cerrahın hem hastanın iş birliğini gerektirir. [[K7 s. 900]]</li></ul>
<p><b>Karotis stenti.</b> Hasta çoğunlukla uyanıktır ve minimal sedasyon alır, operatör de işlem sırasında sıklıkla kendisiyle konuşmak ister. [[K7 s. 900]] Güvenilir intravenöz erişim ve invaziv arter basıncı izlemi gerekir. [[K7 s. 900]] Stent serebral arteriyografi eşliğinde yerleştirilir ve basınç sorunları hem işlem sırasında hem sonrasında açık endarterektomidekilere benzer. [[K7 s. 900]]</p></section>
<section class="wrap blk ders-sec" id="kl04g-vaka"><h2>Vaka · Derlenme ünitesinde elektif kardiyoversiyon</h2>
<div class="card"><b>55 yaşında erkek hasta</b><p>Yeni başlayan atriyal fibrilasyon nedeniyle elektif kardiyoversiyon planlanıyor. [[K7 s. 900]] Kardiyolog işlemi anestezi sonrası bakım ünitesinde yapmak istiyor. [[K7 s. 902]] Hasta ve ortam hazır mı?</p></div>
${kl04gSekil('ped','Ön–arka yerleşimde iki pedi bulun','Ön ped ventrikül apeksi üzerine, arka ped hastanın altında sol infraskapüler bölgeye yerleşir. [[K7 s. 901]]')}
<h3>Bu aritmi şoka yanıt verir mi?</h3>
<p>Doğru akım şoku miyokardı eşzamanlı depolarize eder ve olasılıkla refrakter süreyi de uzatarak yeniden girişe (reentri) bağlı supraventriküler veya ventriküler taşiaritmileri sonlandırabilir. [[K7 s. 900–901]] Örnekleri AF, atriyal flutter, atriyoventriküler nodal reentri, preeksitasyon sendromlarına bağlı resiprokal taşikardi, ventriküler taşikardi (VT) ve ventrikül fibrilasyonudur (VF). [[K7 s. 901]] Artmış otomatisitede (multifokal atriyal taşikardi) veya tetiklenmiş aktivitede (dijital toksisitesi) etkili değildir. [[K7 s. 901]]</p>
<ul><li><b>Elektif AF.</b> Semptom, yakın zamanda başlangıç ve ilaçlara yanıtsızlık kardiyoversiyon için sayılan gerekçelerdir. [[K7 s. 901]] Uzun süren AF, geniş atriyum, kronik obstrüktif akciğer hastalığı, konjestif kalp yetersizliği veya mitral yetersizlik varsa nüks sıktır. [[K7 s. 901]]</li>
<li><b>Acil durum.</b> Hipotansiyon, kalp yetersizliği veya anjina eşlik eden taşiaritmi acil kardiyoversiyon gerektirir. [[K7 s. 901]] İşlemi çoğunlukla kardiyolog yapsa da ameliyathanede, yoğun bakımda veya resüsitasyon sırasında anestezist acilen uygulamak zorunda kalabilir. [[K7 s. 901]]</li>
<li><b>Sol atriyumda trombüs.</b> İşlemden kısa süre önce sıklıkla TEE yapılır, çünkü genellikle apendikste yerleşen pıhtı şokla veya sinüs ritmi geri döndüğünde embolize olabilir. [[K7 s. 901]] AF birkaç saatten uzun sürdüyse hastanın işlem öncesinde trombüs olasılığını azaltacak süre antikoagülasyon almış olması beklenir. [[K7 s. 902]]</li></ul>
<h3>İşlem yeri ve hasta hazırlığı</h3>
<p>Yoğun bakım, acil servis, derlenme ünitesi, girişim odası veya kateter laboratuvarı uygun olabilir. [[K7 s. 902]] Belirleyici koşul, pacing dahil tam kardiyopulmoner resüsitasyonun hemen uygulanabilmesi ve hava yolu yönetebilen bir hekimin hazır bulunmasıdır. [[K7 s. 902]]</p>
<p>Elektif hastanın açlığı ve değerlendirmesi ameliyathanede genel anestezi alacak hastadaki gibidir. [[K7 s. 902]] Hemen önce EKG ile aritminin sürdüğünü doğrulayın, işlemden hemen sonra elde edilen ritmin sinüs ritmi olup olmadığını ikinci bir EKG ile belgeleyin. [[K7 s. 902]] Laboratuvar değerlerini gözden geçirin ve özellikle elektrolit veya asit–baz bozukluğunu düzeltin, aksi halde taşikardiyi başlatan neden işlemden sonra yeniden etkili olabilir. [[K7 s. 902]] AF’de sinüs ritmini korumaya yardımcı olmak üzere sıklıkla işlemden 1–2 gün önce antiaritmik başlanır. [[K7 s. 902]]</p>
${kl04gSekil('kardiyoversiyon', 'Elektif kardiyoversiyon ünitesi ve hazırlık', 'Defibrilatör, ön-yan pedler, asgari izlem ve tam hava yolu/resüsitasyon hazırlığı. [[K7 s. 901–903]]')}
<div class="kl04g-kartlar"><div class="card"><h3>Monitör ve dolaşım</h3><ul>
<li>Asgari izlem EKG, kan basıncı ve nabız oksimetresidir. [[K7 s. 903]] Prekordiyal stetoskop işlem öncesi ve sonrası solunum seslerini değerlendirmeye yardımcı olur. [[K7 s. 903]]</li>
<li>Güvenilir intravenöz yol ile 400 J’ye kadar senkronize veya senkronize olmayan şok ve transkütan pacing verebilen doğru akım defibrilatörü hazır bulunur. [[K7 s. 903]]</li></ul></div>
<div class="card"><h3>Hava yolu, ilaçlar ve kurtarma</h3><ul>
<li>%100 oksijen verebilen çalışır balon-maske, duvar oksijeni veya dolu tüp ve çalışır aspiratör gerekir. [[K7 s. 903]]</li>
<li>Sette oral ve nazal hava yolları, uygun laringoskop ve endotrakeal tüpler bulunur. [[K7 s. 903]]</li>
<li>Anestezi ilaç setinde en az bir sedatif-hipnotik ve süksinilkolin, resüsitasyon arabasında gerekli tüm ilaç ve araçlar bulunmalıdır. [[K7 s. 903]]</li></ul></div></div></section>

<section class="wrap blk ders-sec" id="kl04g-sok"><h2>Şoku zamanlama ve derlenmeyi izleme</h2>
<p class="intro">K7’nin ritme göre verdiği enerjiler aşağıdadır ve amaç miyokart hasarını sınırlayan en düşük etkili enerjiyi kullanmaktır. [[K7 s. 901–902]]</p>
<table class="tbl"><thead><tr><th>Ritim</th><th>Senkronizasyon</th><th>Enerji</th></tr></thead><tbody>
<tr><td>AF dışı SVT</td><td>QRS ile</td><td>25–50 J [[K7 s. 901]]</td></tr>
<tr><td>AF</td><td>QRS ile</td><td>En az 50–100 J, çoğu kez daha yüksek [[K7 s. 902]]</td></tr>
<tr><td>Stabil VT</td><td>QRS ile</td><td>25–50 J [[K7 s. 902]]</td></tr>
<tr><td>İnstabil VT</td><td>QRS ile</td><td>200–360 J [[K7 s. 902]]</td></tr>
<tr><td>VF</td><td>Yok</td><td>200–360 J [[K7 s. 902]]</td></tr></tbody></table>
${kl04gSekil('enerji','Ritmi seçin · senkronizasyonu ve enerjiyi okuyun','İlk şok etkisizse ritimden bağımsız olarak daha yüksek enerji gerekir. [[K7 s. 902]]','Şematik EKG şeritleri; ölçek defibrilatörün 400 J üst sınırına göre çizilmiştir. [[K7 s. 903]]')}
<ol><li><b>Preoksijenasyon ve hipnoz.</b> Premedikasyon gerekmez, 1–2 dakikalık hafif genel anestezi yeterlidir. [[K7 s. 903]] Genellikle kısa etkili propofol veya metoheksital seçilir. [[K7 s. 903]] Etomidat da kullanılabilir ancak hastanın ses çıkarmasına (fonasyona) yol açabilir. [[K7 s. 903]] %60–100 oksijenle 3–5 dakika preoksijenasyondan sonra hasta ile konuşmayı sürdürerek sedatif-hipnotiği 30–60 saniye aralarla küçük artışlarla verin. [[K7 s. 903]]</li>
<li><b>Şoka hazır olma.</b> Sürekli sözel temas, genellikle propofolle sağlanan amnezi için dozun yeterliliğini değerlendirmede en iyi yöntem olabilir. [[K7 s. 903]] Sözel yanıt kesilince şok verilir ve bazı klinisyenler göz kapağı refleksinin kaybını son nokta alır. [[K7 s. 903]]</li>
<li><b>Elektrot ve temas.</b> Derin sedasyon veya hafif genel anesteziden sonra kendinden yapışkanlı pedler ya da 8–13 cm’lik kaşıklar kullanılabilir. [[K7 s. 901]] Büyük kaşık akımı geniş alana dağıtarak şoka bağlı miyokart nekrozunu azaltmaya yardımcı olur. [[K7 s. 901]] Ön–yan yerleşimde bir elektrot sağda sternum yanında ikinci interkostal aralığa, diğeri solda midklaviküler hatta beşinci interkostal aralığa konur. [[K7 s. 901]] Ön–arka seçenekte ön ped beşinci interkostal aralıkta apeks üzerinde, arka ped sol skapulanın altındadır. [[K7 s. 901]]</li>
<li><b>Zamanlama ve güvenlik.</b> İlk şok aritmiyi sonlandırmazsa sonraki şok için daha yüksek enerji gerekir. [[K7 s. 902]] Senkronizasyon şoku QRS kompleksine denk getirir, ST segmentine veya T dalgasına düşen şok VF dahil daha ağır aritmi başlatabilir. [[K7 s. 901–902]] Şok sırasında tüm personel hem hastadan hem yataktan uzak durmalıdır. [[K7 s. 902]] <a href="#/dersler/fizik/21a">Defibrilatörün çalışma ilkesi</a></li></ol>
${kl04gSekil('zaman','Şok QRS yerine ST veya T üzerine düşerse ne olur?','Şematik EKG’de zamanlama gösterilir, genlik ve süreler ölçekli değildir. [[K7 s. 901–902]]')}
<h3>Şok sonrası ne aranır?</h3>
<ul><li>Şok genellikle hastayı uyandırır, ancak özellikle birden çok şok gerekiyorsa geçici hava yolu obstrüksiyonu veya apne görülebilir. [[K7 s. 903]]</li>
<li>Geçici miyokart depresyonu, şok sonrası aritmiler ve arteriyel emboli olasıdır. [[K7 s. 904]] Aritmiler çoğunlukla yetersiz senkronizasyonla ilişkilidir ve kendiliğinden düzelir, ancak doğru zamanlanmış şok bile bazen VF başlatabilir. [[K7 s. 904]] ST elevasyonu gelişse de serum kreatin fosfokinaz MB fraksiyonu genellikle normaldir. [[K7 s. 904]]</li>
<li>Bilinç çoğunlukla hızla geri gelir ve genel anestezi sonrası olağan derlenme izlemi uygulanır. [[K7 s. 904]] Özellikle aritminin yinelemesini ve serebral emboli bulgularını izleyin, çünkü sol kalpteki trombüsün embolizasyonu gecikmiş uyanmaya yol açabilir. [[K7 s. 904]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04g-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl04g-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04g-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04g-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl04g-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><b>Açılış sorusu</b><p>Yeni AF tanısı alan 55 yaşındaki erkek hastaya elektif kardiyoversiyon planlanıyor. [[K7 s. 900]] Derlenme ünitesinde bu işlemi hangi koşullarda kabul edersiniz? [[K7 s. 902]]</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Önce endikasyonu ve güncel EKG’yi doğrular, açlığı, antikoagülasyonu, sol atriyal trombüs olasılığını, elektrolit ve asit–baz durumunu değerlendiririm. [[K7 s. 901–902]]</li>
<li>Hava yolunu yönetebilen hekim, oksijen, balon-maske, aspirasyon, intravenöz yol, ilaçlar, defibrilasyon ve pacing dahil resüsitasyon donanımını doğrularım. [[K7 s. 902–903]]</li>
<li>EKG, basınç ve oksimetre izlemiyle preoksijenasyon yapar, hipnotiği sözel yanıt kesilene kadar titre ederim. [[K7 s. 903]]</li>
<li>AF için QRS ile senkron şoku seçer, personele hasta ve yataktan uzaklaşmasını söylerim. [[K7 s. 901–902]] Yeni ritmi doğrular, derlenmede hava yolunu, ritim nüksünü ve serebral emboli bulgularını izlerim. [[K7 s. 902–904]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Göğüs ve sırtı yan yana çizin, apeks üzerindeki ve sol infraskapüler bölgedeki pedleri işaretleyin. [[K7 s. 901]] Bir EKG çevriminde QRS’yi ve şokun sakıncalı olduğu ST–T dönemini gösterin. [[K7 s. 901–902]]</div>
<div class="note plain"><b>Ek sorular.</b> Kardiyoversiyon sonrası nüks kimde daha olasıdır? [[K7 s. 901]] İlk şok etkisizse enerji seçimi nasıl değişir? [[K7 s. 902]] Hasta geç uyanırsa hangi embolik komplikasyonu araştırırsınız? [[K7 s. 904]]</div></section>
<section class="wrap blk ders-sec" id="kl04g-ozet"><h2>Özet</h2><ul class="ozet">
<li>Kardiyojenik şokta önce sorumlu lezyon açılabilir ve tam revaskülarizasyona kadar geçici mekanik destek gerekebilir. [[K7 s. 894]]</li>
<li>Karotis cerrahisinde kalp ve beyin perfüzyonunu birlikte gözetin, klemp altında uyanık hastada bilinç, konuşma ve karşı el gücünü değerlendirin. [[K7 s. 897–900]]</li>
<li>Kardiyoversiyonda ritmi önce ve sonra EKG ile doğrulayın, derlenmede nüks ve serebral emboli açısından izleyin. [[K7 s. 902–904]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="04g"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/04f">← Aort cerrahisi: anevrizma, diseksiyon ve organ koruma</a><a href="#/dersler/klinik/05a">Sonraki: Pulmoner risk etkenleri ve astım →</a></nav></section>`
};
