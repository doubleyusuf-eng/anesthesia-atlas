VERI.sorular = VERI.sorular || {};
VERI.sorular['kl10b-1'] = {
  no: 1, kok: 'Presinaptik hastalık ve akut paralizi', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 1189–1194]]',
  onermeler: [
    { t: 'LEMS’te tekrarlanan kas çabası güçsüzlüğü belirginleştirir.', d: false, n: 'Tekrarlanan çaba LEMS’te gücü artırabilir. [[K7 s. 1189]]' },
    { t: 'Botulizmde flask paralizi yüzden aşağıya doğru ilerleyebilir.', d: true, n: 'Akut yüz ve bulber güçsüzlüğü simetrik, inen paralizi izler. [[K7 s. 1192]]' },
    { t: 'Tetanos tanısı için pozitif yara kültürü zorunludur.', d: false, n: 'Tanı kliniktir ve yara kültürü olguların yalnız yaklaşık %30–50’sinde pozitiftir. [[K7 s. 1192]]' },
    { t: 'Guillain–Barré sendromunda belirgin kan basıncı dalgalanmaları olabilir.', d: true, n: 'Otonom tutulum nabız ve kan basıncında dalgalanmaya yol açabilir. [[K7 s. 1194]]' },
    { t: 'Akut flask paralizide entübasyon için bloker gerekiyorsa olağan doz önerilir.', d: false, n: 'Bloker gerekmeyebilir, kullanılırsa doz olağandan düşük tutulur ve etkisi izlenir. [[K7 s. 1193]]' },
  ],
};
VERI.sorular['kl10b-2'] = {
  no: 2, kok: 'Distrofilerde organ tutulumu ve anestezi', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 1195–1200]]',
  onermeler: [
    { t: 'Becker distrofisinde kardiyomiyopati, ağır iskelet kası güçsüzlüğünden önce gelişebilir.', d: true, n: 'Kalp tutulumu ileri kas güçsüzlüğünü beklemeden klinik belirti verebilir. [[K7 s. 1196]]' },
    { t: 'Duchenne’de baldırların büyümesi yağ infiltrasyonuyla açıklanabilir.', d: true, n: 'Baldır kaslarındaki yağlanma psödohipertrofiye yol açar. [[K7 s. 1195]]' },
    { t: 'Miyotonik distrofide nondepolarizan blok miyotonik kontraksiyonu güvenilir biçimde giderir.', d: false, n: 'Blokere yanıt olağan olsa bile kasılma devam edebilir. [[K7 s. 1199]]' },
    { t: 'Duchenne’de süksinilkolin verilmeden inhalasyon anesteziğiyle rabdomiyoliz bildirilmiştir.', d: true, n: 'Duchenne’de süksinilkolin verilmemiş olgularda inhalasyon anestezikleriyle ilişkili rabdomiyoliz ve hiperkalemi bildirilmiştir. [[K7 s. 1198]]' },
    { t: 'Miyotonik distrofide distal kas güçsüzlüğü belirgin olabilir.', d: true, n: 'Atrofi ve güçsüzlük kraniyal kasların yanı sıra ekstremitelerin distal kesimlerini tercih eder. [[K7 s. 1196]]' },
  ],
};
VERI.sorular['kl10b-3'] = {
  no: 3, kok: 'Kas sertliği, ataklar ve biyopsi', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 1200–1204]]',
  onermeler: [
    { t: 'Paramiyotoni konjenitada soğuğun başlattığı sertlik hareketle hafifler.', d: false, n: 'Sertlik hareketle şiddetlenir. [[K7 s. 1200]]' },
    { t: 'Ataklar arasında potasyumun 7 mEq/L’yi aşması sekonder hiperkalemik paraliziyi düşündürür.', d: true, n: 'Atak dışındaki bu değer sekonder neden araştırılmasını gerektirir. [[K7 s. 1202]]' },
    { t: 'Hipokalemik paralizide perioperatif hiperventilasyondan kaçınılır.', d: true, n: 'Alkaloz plazma potasyumunu düşürebilir. [[K7 s. 1202]]' },
    { t: 'Tanısı belirsiz miyopatide ailede sorunsuz anestezi öyküsü, süksinilkolini güvenli bir seçenek yapar.', d: false, n: 'Aile öyküsü sonraki yanıtı öngörmeye yetmez. [[K7 s. 1204]] Beklenmedik blok yanıtı ve ağır hiperkalemi riski nedeniyle süksinilkolinden kaçınılır. [[K7 s. 1204]]' },
    { t: 'Kuadriseps biyopsisinde anterolateral deri için ayrı blok gerekebilir.', d: true, n: 'Femoral bloğa lateral femoral kutanöz sinir enjeksiyonu eklenmesi gerekebilir. [[K7 s. 1204]]' },
  ],
};

SAYFALAR['dersler/klinik/10b'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 10 · Ders 10b',
  baslik: 'Paraneoplastik nöromüsküler sendromlar, kas distrofileri, miyotoniler ve periyodik paralizi',
  lede: 'Hareket tekrarlandığında güç mü artıyor, sertlik mi? Hastanın güçsüzlük örüntüsü entübasyon, ilaç seçimi ve ameliyat sonrası ventilasyon planınızı nasıl değiştirir?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">
<button type="button" data-scroll="kl10b-para">Paraneoplastik sendromlar</button>
<button type="button" data-scroll="kl10b-enf">Enfeksiyöz tablolar</button>
<button type="button" data-scroll="kl10b-noron">Guillain–Barré ve ALS</button>
<button type="button" data-scroll="kl10b-distrofi">Kas distrofileri</button>
<button type="button" data-scroll="kl10b-anestezi">Distrofide anestezi</button>
<button type="button" data-scroll="kl10b-miyotoni">Konjenital miyotoniler</button>
<button type="button" data-scroll="kl10b-paralizi">Periyodik paralizi</button>
<button type="button" data-scroll="kl10b-vaka">Kas biyopsisi</button>
<button type="button" data-scroll="kl10b-p1">Part I</button>
<button type="button" data-scroll="kl10b-p2">Part II</button>
<button type="button" data-scroll="kl10b-ozet">Özet</button>
</nav>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-para">
<h2>Hangi yapı etkileniyor?</h2>
<p class="intro">Kanserle ilişkili bağışıklık yanıtı, primer tümörden ve metastazlarından uzaktaki bir dokunun işlevini bozduğunda paraneoplastik sendrom gelişir. [[K7 s. 1188]]</p>
<div class="viz"><div class="viz-head"><h3>Sendromu seçin ve tutulum yerinden klinik bulguya ilerleyin.</h3></div>
<div data-viz="kl10b_para"><div class="kl10b-dal"><b>LEMS</b><p><span class="kl10b-dugum">Presinaptik Ca²⁺ kanalına antikor</span> → <span class="kl10b-dugum">Asetilkolin salımı azalır</span> → <span class="kl10b-dugum">Proksimal güçsüzlük</span>. [[K7 s. 1189]]</p><p class="kl10b-okuma">LEMS’te aynı hareket tekrarlandığında kas gücü artabilir, ağız kuruluğu otonom tutulumu düşündürür. [[K7 s. 1189]]</p></div>
<div class="kl10b-dal"><b>Limbik ensefalit</b><p><span class="kl10b-dugum">Merkezî sinir sistemi</span> → <span class="kl10b-dugum">Davranış değişikliği ve nöbet</span> → <span class="kl10b-dugum">Altta yatan kanseri değerlendir</span>. [[K7 s. 1189]]</p><p class="kl10b-okuma">Nörolojik belirtiler ortaya çıktığında küçük hücreli akciğer kanseri henüz tanınmamış olabilir. [[K7 s. 1189]]</p></div>
<div class="kl10b-dal"><b>Nöromiyotoni</b><p><span class="kl10b-dugum">Periferik sinir</span> → <span class="kl10b-dugum">Sürekli kas lifi etkinliği</span> → <span class="kl10b-dugum">Miyokimi ve ağrılı kramp</span>. [[K7 s. 1190]]</p><p class="kl10b-okuma">Kasın sürekli dalgalanması, periferik sinirde aşırı uyarılabilirliğin görünür ipucudur. [[K7 s. 1190]]</p></div>
<div class="kl10b-dal"><b>Katı kişi</b><p><span class="kl10b-dugum">Aksiyal rijidite</span> → <span class="kl10b-dugum">Paraspinal tutulum</span> → <span class="kl10b-dugum">Yürüme güçlüğü ve düşme</span>. [[K7 s. 1190]]</p><p class="kl10b-okuma">İlerlemiş olguda omurga deformitesi, aksiyal kas sertliğinin işlevsel sonucunu gösterir. [[K7 s. 1190]]</p></div>
<div class="kl10b-dal"><b>Polimiyozit</b><p><span class="kl10b-dugum">İnflamatuvar miyopati</span> → <span class="kl10b-dugum">Orofaringeal güçsüzlük</span> → <span class="kl10b-dugum">Disfaji ve aspirasyon</span>. [[K7 s. 1190]]</p><p class="kl10b-okuma">Tekrarlayan pnömoniyle gelen hastada toraks kaslarının güçsüzlüğüne yutma bozukluğu da eşlik edebilir. [[K7 s. 1190]]</p></div></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik klinik ilişkiler.</p></div>
<p>Timik hiperplazi ve timoma ile ilişkili otoimmün bir hastalık olan miyastenia gravis de bu grupta değerlendirilebilir. [[K7 s. 1188]] Kitap LEMS, limbik ensefalit, nöromiyotoni, katı kişi sendromu, miyotonik distrofi ve polimiyoziti bu bağlamda ele alır. [[K7 s. 1188–1189]]</p>
<h3>Lambert–Eaton miyastenik sendromu (LEMS)</h3>
<p>LEMS çoğunlukla küçük hücreli akciğer kanseriyle ilişkilidir, ancak başka malignitelerle birlikte veya altta kanser bulunmadan otoimmün bir hastalık olarak da görülebilir. [[K7 s. 1189]] Küçük hücreli tümör, motor sinir ucundakilerle aynı voltaj kapılı kalsiyum kanallarını taşır ve paraneoplastik olguda otoimmün yanıtı tetikler. [[K7 s. 1189]] Bu kanalları hedefleyen antikorlar nedeniyle presinaptik uçtan motor son plağa salınan asetilkolin kuantalarının sayısı belirgin biçimde azalır. [[K7 s. 1189]]</p>
<p>Güçsüzlük tipik olarak bacakların proksimal kaslarından başlar, kollara, bulber kaslara ve solunum kaslarına yayılabilir. [[K7 s. 1189]] Ağız kuruluğu ve erkeklerde erektil işlev bozukluğu eşlik eden otonom tutulumun ipuçlarıdır. [[K7 s. 1189]]</p>
<p>Hastaya aynı hareketi yinelettiğinizde LEMS’te kas gücü artar, antikolinesterazlarla elde edilen düzelme ise miyastenia gravistekinden daha sınırlıdır. [[K7 s. 1189]] Presinaptik asetilkolin salımını artıran guanidin hidroklorür ve 3,4-diaminopiridin sıklıkla belirgin yarar sağlar. [[K7 s. 1189]] Kortikosteroidler, diğer bağışıklık baskılayıcılar veya plazmaferez de yararlı olabilir. [[K7 s. 1189]]</p>
<h3>Diğer sendromları hangi bulgu ayırır?</h3>
<ul class="kl10b-bulgular">
<li><b>Limbik ensefalit.</b> Dejeneratif süreç beyin, beyin sapı, beyincik ve omuriliği tutabilir. [[K7 s. 1189]] Kişilik değişikliği, halüsinasyon, nöbet ve farklı derecelerde demansa otonom bozukluk ve ekstremitelerde asimetrik duyu kaybı eşlik edebilir. [[K7 s. 1189]] Olguların yaklaşık %60’ı paraneoplastiktir ve küçük hücreli akciğer kanseriyle ilişki güçlüdür. [[K7 s. 1189]] Nörolojik tablo sıklıkla kanser tanısından önce başlar. [[K7 s. 1189]] Tedavi varsa tümöre yöneliktir ve bağışıklık baskılayıcı ilaçları içerir. [[K7 s. 1189]]</li>
<li><b>Nöromiyotoni.</b> Periferik sinirin aşırı uyarılabilirliği sıkça kanserle ilişkilidir, ancak kalıtsal olabilir veya diyabet, ilaç, toksin ve diğer edinilmiş nöropatilere eşlik edebilir. [[K7 s. 1190]] Deri altında sürekli dalgalanır görünen kas hareketi miyokimidir. [[K7 s. 1190]] Sertlik, kasın gevşemesinde güçlük, ağrılı kramp, aşırı terleme ve kas hipertrofisi görülebilir. [[K7 s. 1190]] İmmünoglobulin, plazma değişimi ve antikonvülzanlar tedavi seçenekleridir. [[K7 s. 1190]]</li>
<li><b>Katı kişi sendromu.</b> Nadir görülen ve kitapta tipik olarak kanserle ilişkilendirilen bu tabloda ilerleyici sertlik aksiyal kaslardan proksimal ekstremitelere yayılabilir. [[K7 s. 1190]] İleri paraspinal rijidite belirgin omurga deformitesine, yürüme güçlüğüne ve sık düşmeye yol açabilir. [[K7 s. 1190]] Varsa kanserin tedavisine immünoglobulin ve benzodiazepinler eşlik edebilir. [[K7 s. 1190]]</li>
<li><b>Polimiyozit.</b> İskelet kasının inflamasyonu özellikle proksimal ekstremitelerde güçsüzlüğe ve çabuk yorulmaya neden olur. [[K7 s. 1190]] Toraks kaslarındaki güçsüzlük ve orofaringeal tutuluma bağlı disfaji aspirasyona ve tekrarlayan pnömoniye zemin hazırlar. [[K7 s. 1190]] İleti bozukluğu aritmiye neden olabilir. [[K7 s. 1190]] Varsa tümör tedavisine ek seçenekler plazma değişimi, immünoglobulin, kortikosteroid, metotreksat, siklosporin ve tümör nekroz faktörü alfa inhibitörleridir. [[K7 s. 1190]]</li>
</ul>
<h3>Entübasyon ve cerrahi sırasında</h3>
<p>LEMS ve diğer paraneoplastik nöromüsküler sendromlarda hem depolarizan hem de nondepolarizan nöromüsküler blokerlere duyarlılık çok yüksektir. [[K7 s. 1191]] Tek başına volatil anestezi, entübasyon ve çoğu cerrahi girişim için yeterli gevşemeyi sıklıkla sağlar. [[K7 s. 1191]] Bloker gerekiyorsa küçük artışlarla verilir ve nöromüsküler yanıt yakından izlenir. [[K7 s. 1191]] Belirgin düşkünlük nedeniyle benzodiazepinler, opioidler ve diğer sedatifler ancak büyük dikkatle uygulanır veya kullanılmaz. [[K7 s. 1191]]</p>
<p><a href="#/dersler/farmakoloji/12a">Nöromüsküler kavşak ve blok monitörizasyonu →</a></p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-enf">
<h2>Gevşek paralizi mi, uyarıyla başlayan spazm mı?</h2>
<p class="intro">Akut flask paralizi ve botulizmde güç kaybı, tetanosta ise uzamış faringeal veya torasik spazm hava yolu ve ventilasyonu tehdit eder. [[K7 s. 1191–1193]]</p>
<div class="viz"><div class="viz-head"><h3>Başlangıç bulgusunu seçin ve solunumun hangi mekanizmayla tehlikeye girdiğini karşılaştırın.</h3></div>
<div data-viz="kl10b_enf"><div class="kl10b-dal"><b>Viral prodrom</b><p><span class="kl10b-dugum">Ateş ve sistemik belirtiler</span> → <span class="kl10b-dugum">Alt motor nöron tutulumu</span> → <span class="kl10b-dugum">Ağır flask güçsüzlük</span>. [[K7 s. 1191]]</p><p class="kl10b-okuma">Ateşli prodromun ardından gelişen ağır paraliziye aseptik menenjit eşlik edebilir. [[K7 s. 1191]]</p></div>
<div class="kl10b-dal"><b>Çene kilitlenmesi</b><p><span class="kl10b-dugum">Motor deşarj sürer</span> → <span class="kl10b-dugum">Uyarıyla tetiklenen spazm</span> → <span class="kl10b-dugum">Farenks ve toraksta kasılma</span>. [[K7 s. 1192]]</p><p class="kl10b-okuma">Solunum tehdidini açıklayan bulgu, farenks veya toraks kaslarının gevşeyememesidir. [[K7 s. 1192]]</p></div>
<div class="kl10b-dal"><b>Pitoz ve yüz güçsüzlüğü</b><p><span class="kl10b-dugum">Yüz ve bulber kaslar</span> → <span class="kl10b-dugum">Simetrik inen paralizi</span> → <span class="kl10b-dugum">Hava yolu ve solunum desteği</span>. [[K7 s. 1192]]</p><p class="kl10b-okuma">Yüz ve göz kaslarındaki akut güçsüzlüğün ardından paralizinin aşağı yayılması botulizmi düşündürür. [[K7 s. 1192]]</p></div></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik klinik ilişkiler.</p></div>
<h3>Akut flask paralizi</h3>
<p>Viral enfeksiyon beyin sapı ve omurilikteki alt motor nöronları tutar. [[K7 s. 1191]] Eskiden en sık örnek poliomiyelitken günümüzde Batı Nil virüsü ve çeşitli enterovirüslere bağlı sendromlar öne çıkmıştır. [[K7 s. 1191]] Başlangıçta bulantı, kusma, kırgınlık, baş ağrısı, karın krampları ve ishal görülebilir. [[K7 s. 1191]] Ateş, döküntü ve lenfadenopatiyi ağır güçsüzlük ve bütün nöraksise yayılabilen aseptik menenjit izleyebilir. [[K7 s. 1191]]</p>
<p>Klinik şüpheyi beyin omurilik sıvısı analizi, orofarinks ve dışkı örneklerinden virüs izolasyonu ve artan serum antikor titreleri destekleyerek tanıyı doğrular. [[K7 s. 1191]]</p>
<h3>Tetanos</h3>
<p>Masseter ve boyun kaslarındaki ağrılı, aralıklı spazm ve sertlik çene kilitlenmesiyle kendini gösterir. [[K7 s. 1191]] Yüz kaslarının kasılması sırıtır gibi bir ifadeye (risus sardonicus), boyun ve sırtın spastik hiperekstansiyonu ise opistotonusa yol açar. [[K7 s. 1191]] Aşılamanın yaygın olduğu ülkelerde hastalık seyrektir, ancak deri altına madde enjekte edenlerde görülebilir. [[K7 s. 1191]]</p>
<p>Kitap, gelişmekte olan ülkelerde önemli bir sağlık sorunu olan tetanos için dünya genelinde yılda yaklaşık 250.000 ölüm bildirir. [[K7 s. 1191]]</p>
<p>Toprakta ve hayvan dışkısında bulunan anaerop Clostridium tetani yaradan girer, bulgular çoğunlukla yaralanmadan 7–21 gün sonra ortaya çıkar. [[K7 s. 1192]] Bakterinin ekzotoksini tetanospazmin motor akson içinde geriye doğru taşınarak omuriliğe ulaşır. [[K7 s. 1192]] Sürekli motor nöron deşarjı yaygın sertliğe neden olur, duygulanım, ses veya dokunma aralıklı spazmları başlatabilir. [[K7 s. 1192]]</p>
<aside class="note"><b>Atlas notu.</b> Kitap C. tetani’yi Gram-negatif olarak tanımlar. [[K7 s. 1192]] Doğrusu, etkenin Gram-pozitif anaerop bir basil olduğudur.</aside>
<ul class="kl10b-bulgular">
<li><b>Tanı.</b> Klinik görünüm belirleyicidir, yara kültürü olguların yaklaşık %30–50’sinde pozitiftir. [[K7 s. 1192]]</li>
<li><b>Otonom tutulum.</b> Otonom işlev bozukluğu sıktır ve idrar katekolaminleri sıklıkla çok yüksektir. [[K7 s. 1192]] Pregangliyonik sempatik nöronların inhibisyonunun azalması hiperadrenerjik durumu açıklayabilir. [[K7 s. 1192]] Aşırı hipertansiyon, taşikardi ve hiperpireksi gelişebilir. [[K7 s. 1192]]</li>
<li><b>Komplikasyonlar.</b> Şiddetli kasılma kas veya tendon kopmasına, kırığa ve rabdomiyolize yol açabilir. [[K7 s. 1192]] Pnömoni, idrar retansiyonu ve böbrek yetmezliği de görülebilir. [[K7 s. 1192]] Farenks ya da toraks kaslarının devamlı spazmı ağır olgularda akut hava yolu tıkanmasına ve solunum yetmezliğine neden olabilir. [[K7 s. 1192]]</li>
</ul>
<h3>Botulizm</h3>
<p>Anaerop Gram-pozitif Clostridium botulinum’un toksini presinaptik asetilkolin salımını engeller. [[K7 s. 1192]] Nadir fakat ölümcül olabilen hastalık akut, simetrik yüz güçsüzlüğü, oftalmopleji, pitoz ve bulber güçsüzlükle başlar. [[K7 s. 1192]] Ardından simetrik flask paralizi aşağı doğru ilerler ve hızla hava yolu tıkanıklığına veya solunum yetmezliğine dönüşebilir. [[K7 s. 1192]]</p>
<p>Klinik tabloya motor nöron tutulumu egemendir, ancak duyu nöronları ve kolinerjik otonom nöronlar da etkilenebilir. [[K7 s. 1192]] Midriyazis, bulanık görme, terleyememe ve ortostatik hipotansiyon otonom tutulumun işaretleridir. [[K7 s. 1192]] Kitap ABD’de yılda yaklaşık 200 olgu bildirir. [[K7 s. 1192]]</p>
<p>Antitoksin ve uygun destekle ölüm oranı %5’in altındadır, ancak hava yolu desteği ve mekanik ventilasyon aylarca gerekebilir. [[K7 s. 1192–1193]] Tedavisiz ölüm oranı %40–50’dir. [[K7 s. 1193]]</p>
<p>Erişkinde başlıca öykü toksin veya spor içeren, uygun biçimde saklanmamış gıdaların, özellikle ev konservelerinin tüketilmesidir. [[K7 s. 1193]] Deri altına madde enjeksiyonunda kolonize yara da kaynak olabilir. [[K7 s. 1193]] Uzun süreli antibiyotik kullanımı bağırsak florasını değiştirerek hem bebekte hem erişkinde kolonizasyona zemin hazırlayabilir. [[K7 s. 1193]] Spor içerebildiği için bebeklere bal verilmemelidir. [[K7 s. 1193]] Kozmetik botulinum toksini enjeksiyonları sonrasında da çok seyrek olgu bildirilmiştir. [[K7 s. 1193]]</p>
<p>K7, kasıtlı botulinum toksini maruziyetini de bir halk sağlığı riski olarak ele alır. [[K7 s. 1193]]</p>
<h3>Anestezistin karşılaştığı sorun</h3>
<p>Bulber ve solunum kaslarının tutulumu akut aspirasyon ve solunum yetmezliği riski doğurur. [[K7 s. 1193]] Destek tedavisi çoğunlukla yoğun bakımda verilir, anestezist akut entübasyon, mekanik ventilasyon veya tetanosta kas gevşetici tedavisi için çağrılabilir. [[K7 s. 1193]] Klinik olarak belirgin hastalıkta ameliyathane gereksinimi seyrektir ve genellikle acil ya da ivedi girişimle sınırlıdır. [[K7 s. 1193]] Akut flask paralizi veya botulizmde entübasyon ve cerrahi için gevşetici gerekmeyebilir. [[K7 s. 1193]]</p>
<p>Gerekirse olağandan düşük doz verilir ve blok yakından izlenir. [[K7 s. 1193]] Ameliyat sonrasında hava yolu ve solunum yetmezliği açısından yakın gözlem, opioidler dahil analjezikler ve sedatifler uygulanırken büyük dikkat gerekir. [[K7 s. 1193]]</p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-noron">
<h2>Güçsüzlüğün seyri değerlendirmeyi nasıl değiştirir?</h2>
<p class="intro">Guillain–Barré sendromunda simetrik paralizi aniden başlayıp yükselir, amiyotrofik lateral sklerozda (ALS) güçsüzlük ağrısız ve ilerleyicidir. [[K7 s. 1194]]</p>
<div class="viz"><div class="viz-head"><h3>Başlangıç örüntüsünü seçerek tutulum yerini ve izlem önceliğini inceleyin.</h3></div>
<div data-viz="kl10b_noron"><div class="kl10b-dal"><b>Ani ve yükselen</b><p><span class="kl10b-dugum">Periferik sinir ve kök</span> → <span class="kl10b-dugum">Simetrik yükselen paralizi</span> → <span class="kl10b-dugum">Ventilasyon ve otonom izlem</span>. [[K7 s. 1194]]</p><p class="kl10b-okuma">Kan basıncının ve nabzın belirgin dalgalanması, akut motor kayba eşlik eden otonom tutuluma işaret eder. [[K7 s. 1194]]</p></div>
<div class="kl10b-dal"><b>İlerleyici ve ağrısız</b><p><span class="kl10b-dugum">Motor korteks ve omurilik</span> → <span class="kl10b-dugum">Motor nöron dejenerasyonu</span> → <span class="kl10b-dugum">Hava yolu ve ventilasyon</span>. [[K7 s. 1194]]</p><p class="kl10b-okuma">Ağrısız güçsüzlüğü ilerleyen ALS hastasında anestezi ekibine gereksinim sıklıkla solunum desteği aşamasında doğar. [[K7 s. 1194]]</p></div></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik klinik ilişkiler.</p></div>
<h3>Guillain–Barré sendromu</h3>
<p>Periferik sinirleri ve sinir köklerini tutan otoimmün süreçte ekstremite uyuşması, ağrı ve parestezi motor kayba eşlik eder. [[K7 s. 1194]] Kalp hızı ve kan basıncındaki belirgin dalgalanmalar disotonomiyi düşündürür. [[K7 s. 1194]] Sık görülen nöromüsküler aciller arasındadır ve ABD’de yıllık insidansı 100.000 kişide 1–2, yıllık hastaneye yatış sayısı 6000’in üzerindedir. [[K7 s. 1194]]</p>
<p>Enfeksiyona karşı değişmiş bağışıklık yanıtının tetikleyici olduğu düşünülür. [[K7 s. 1194]] Belirtiler sıklıkla akut üst solunum yolu enfeksiyonundan veya ishalden 10–14 gün sonra başlar. [[K7 s. 1194]] İlişkili etkenler arasında sitomegalovirüs, Epstein–Barr, Zika ve varisella-zoster virüsleri, Mycoplasma pneumoniae ve Campylobacter jejuni bulunur. [[K7 s. 1194]] COVID-19 ile birliktelik de bildirilmiştir. [[K7 s. 1194]]</p>
<p>Olguların %30’u hızla kuadriplejiye ilerler, %40’a kadarı entübasyon ve mekanik ventilasyon gerektirir. [[K7 s. 1194]] Akut olguyla genellikle acilde ya da yoğun bakımda hava yolu ve ventilasyon desteği gerekirken karşılaşılır, ameliyathanede görülmesi seyrektir. [[K7 s. 1194]]</p>
<h3>Amiyotrofik lateral skleroz</h3>
<p>Lou Gehrig hastalığı olarak da bilinen ALS’de motor korteks ve omurilikte motor nöron dejenerasyonu gelişir. [[K7 s. 1194]] ABD’de her yıl 100.000 kişide 1–2 yeni olgu görülür. [[K7 s. 1194]] Anestezistin en sık karşılaştığı durum acilde veya yoğun bakımda hava yolu ve mekanik ventilasyon gereksinimidir. [[K7 s. 1194]]</p>
<p>Her iki hastalıkta da ameliyatta bloker kullanılması gerekiyorsa nöromüsküler yanıt yakından izlenir. [[K7 s. 1194]] Perioperatif anksiyolitik ve opioidler dikkatle verilir, etkileri izlenir ve özellikle akut Guillain–Barré sendromunda çok temkinli davranılır. [[K7 s. 1194]]</p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-distrofi">
<h2>Güçsüzlüğün dağılımından organ tutulumuna</h2>
<p class="intro">Kalıtsal kas distrofilerinde kas liflerinin nekrozu ve rejenerasyonu zamanla dejenerasyona ve ilerleyici güçsüzlüğe yol açar. [[K7 s. 1195]] Genel düşkünlük sekresyon temizliğini ve ameliyat sonrası yürümeyi zorlaştırır, solunum yetmezliği ve pulmoner aspirasyon riski artar. [[K7 s. 1195]]</p>
<div class="viz"><div class="viz-head"><h3>Dağılımı seçin ve aynı hastada hangi organ bulgusunu arayacağınıza bakın.</h3></div>
<div data-viz="kl10b_distrofi"><div class="kl10b-dal"><b>Çocukta proksimal</b><p><span class="kl10b-dugum">Yürüme bozukluğu</span> → <span class="kl10b-dugum">Baldırda psödohipertrofi</span> → <span class="kl10b-dugum">Öksürük ve kalbi değerlendir</span>. [[K7 s. 1195–1196]]</p><p class="kl10b-okuma">Yağ infiltrasyonuyla irileşen baldırlar, ilerleyici simetrik proksimal güç kaybıyla birlikte görülebilir. [[K7 s. 1195]]</p></div>
<div class="kl10b-dal"><b>Ergende proksimal</b><p><span class="kl10b-dugum">Duchenne benzeri dağılım</span> → <span class="kl10b-dugum">Daha yavaş ilerleme</span> → <span class="kl10b-dugum">Erken kardiyomiyopati olabilir</span>. [[K7 s. 1196]]</p><p class="kl10b-okuma">Becker distrofisinde iskelet kasları henüz ağır etkilenmemişken kardiyomiyopati ortaya çıkabilir. [[K7 s. 1196]]</p></div>
<div class="kl10b-dal"><b>Kraniyal ve distal</b><p><span class="kl10b-dugum">Miyotonik distrofi</span> → <span class="kl10b-dugum">Çoklu organ tutulumu</span> → <span class="kl10b-dugum">Kalp iletisini değerlendir</span>. [[K7 s. 1196–1197]]</p><p class="kl10b-okuma">Gevşeme gecikmesine distal atrofi eşlik ettiğinde, diğer belirtilerden önce gelişebilen ileti bozukluğunu da düşünün. [[K7 s. 1196–1197]]</p></div>
<div class="kl10b-dal"><b>Yüz ve omuz</b><p><span class="kl10b-dugum">Fasiyoskapulohumeral tip</span> → <span class="kl10b-dugum">Solunum kasları çoğu kez korunur</span> → <span class="kl10b-dugum">Kalp tutulumu seyrek</span>. [[K7 s. 1197]]</p><p class="kl10b-okuma">Yüz ve omuz kuşağı güçsüzlüğüne rağmen solunum kaslarının genellikle korunması bu dağılımın ayırt edici yönüdür. [[K7 s. 1197]]</p></div>
<div class="kl10b-dal"><b>Omuz veya kalça</b><p><span class="kl10b-dugum">Kuşak tipi distrofi</span> → <span class="kl10b-dugum">Hipoventilasyon olabilir</span> → <span class="kl10b-dugum">Solunum enfeksiyonlarını sorgula</span>. [[K7 s. 1197–1198]]</p><p class="kl10b-okuma">Omuz ya da kalça kuşağı tutulumunda tekrarlayan solunum enfeksiyonları hastalığın bir parçası olabilir. [[K7 s. 1198]]</p></div></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik klinik ilişkiler.</p></div>
<h3>Duchenne kas distrofisi</h3>
<p>En sık ve en ağır kas distrofisi olan Duchenne, X’e bağlı resesif geçer ve neredeyse yalnız erkekleri etkiler. [[K7 s. 1195]] Her 10.000 canlı erkek doğumunda yaklaşık 1–3 olgu görülür, belirtiler çoğunlukla 3–5 yaş arasında başlar. [[K7 s. 1195]] Hastalarda kas lifinin sarkolemmasındaki distrofin proteini anormaldir. [[K7 s. 1195]]</p>
<ul class="kl10b-bulgular">
<li><b>İlk bulgular.</b> Simetrik proksimal güçsüzlük yürüyüşü bozar. [[K7 s. 1195]] Özellikle baldırda kasın iri görünmesinin nedeni yağ infiltrasyonuna bağlı psödohipertrofidir. [[K7 s. 1195]] Zihinsel etkilenme sık olmakla birlikte çoğunlukla ilerlemez. [[K7 s. 1195]]</li>
<li><b>Seyir.</b> Güçsüzlük ve kontraktürler zamanla kifoskolyoza yol açar, birçok hasta 12 yaşına geldiğinde tekerlekli sandalye kullanır. [[K7 s. 1195]] Glukokortikoidler bazı hastalarda ilerlemeyi 2–3 yıla kadar geciktirebilir. [[K7 s. 1195]]</li>
<li><b>Laboratuvar.</b> Plazma kreatin kinaz (CK) düzeyi erken evrede bile normalin 10–100 katına ulaşır, bu artış kas hücresi zarının geçirgenliğindeki artışı yansıtabilir. [[K7 s. 1195]] Plazma miyoglobini de yükselebilir ve kitapta tanı kas biyopsisiyle doğrulanır. [[K7 s. 1195]] Taşıyıcı kadınlarda yüksek CK ve değişen derecelerde kas güçsüzlüğü sık, kalp tutulumu nadirdir. [[K7 s. 1195]]</li>
<li><b>Akciğer.</b> Solunum kaslarındaki kayıp öksürüğü etkisiz kılar, sekresyon birikir ve akciğer enfeksiyonları yineler. [[K7 s. 1195]] İleri kifoskolyoz ile kas kaybı bir arada ağır restriktif ventilasyon bozukluğu yapabilir. [[K7 s. 1195–1196]] Hastalık ilerlediğinde pulmoner hipertansiyon sık görülür. [[K7 s. 1196]]</li>
<li><b>Kalp.</b> Kalp kası dejenerasyonu sık olmasına karşın dilate veya hipertrofik kardiyomiyopati hastaların yalnız %10’unda görülür. [[K7 s. 1196]] Papiller kas işlev bozukluğuna bağlı mitral yetersizliği %25’e kadar görülür. [[K7 s. 1196]] EKG’de PR uzaması, QRS kompleksinde ve ST segmentinde değişiklikler, sağ prekordiyal derivasyonlarda belirgin R, sol prekordiyal derivasyonlarda derin Q dalgaları olabilir. [[K7 s. 1196]] Atriyal aritmiler sıktır. [[K7 s. 1196]] Genç yaşta ölümler çoğunlukla tekrarlayan akciğer enfeksiyonu, solunum yetmezliği veya kardiyomiyopatiyle ilişkilidir. [[K7 s. 1196]]</li>
</ul>
<h3>Becker kas distrofisi</h3>
<p>Kalıtım Duchenne’deki gibi X’e bağlı resesiftir, ancak sıklık yaklaşık 30.000 erkek doğumunda birdir. [[K7 s. 1196]] Klinik görünüm benzerdir, başlangıç çoğunlukla ergenliktedir ve ilerleme daha yavaştır. [[K7 s. 1196]] Zihinsel yetersizlik daha seyrektir. [[K7 s. 1196]] Hastalar sıklıkla yaşamın dördüncü veya beşinci on yılına ulaşır, bazıları seksenli yaşlarına kadar yaşayabilir. [[K7 s. 1196]] Ölüm genellikle solunum komplikasyonlarındandır. [[K7 s. 1196]] Bazı olgularda kardiyomiyopati gelişir ve ağır iskelet kası güçsüzlüğünden önce ortaya çıkabilir. [[K7 s. 1196]]</p>
<h3>Miyotonik distrofi</h3>
<p>Miyotoni, elektriksel uyarı ya da perküsyonla kasılan kasın geç gevşemesidir ve en sık nedeni miyotonik distrofidir. [[K7 s. 1196]] Bu multisistem hastalığı otozomal dominant geçer, sıklığı 8000’de birdir ve genellikle yaşamın ikinci veya üçüncü on yılında belirti verir. [[K7 s. 1196]] Timomayla ilişkili paraneoplastik olgular da bildirilmiştir. [[K7 s. 1196]]</p>
<p>Erken dönemde miyotoni, ilerleyen dönemde güçsüzlük ve atrofi ön plandadır. [[K7 s. 1196]] Göz ve ağız çevresindeki orbiküler kaslar, masseter ve sternokleidomastoid etkilenir. [[K7 s. 1196]] Çoğu miyopatiden farklı olarak ekstremitelerin distal kasları proksimal kaslarından daha fazla tutulur. [[K7 s. 1196]] CK normal ya da hafif yüksektir. [[K7 s. 1196]]</p>
<ul class="kl10b-bulgular">
<li><b>Sertlik.</b> Hareket sürdükçe sertliğin azalabilmesine ısınma fenomeni denir, soğukta sertlik sıklıkla artar. [[K7 s. 1197]] Meksiletin, fenitoin, baklofen, dantrolen veya karbamazepin tedavide kullanılabilir. [[K7 s. 1197]]</li>
<li><b>Solunum ve yutma.</b> Vital kapasite azalır, kronik hipoksemi kor pulmonaleye, gastrointestinal hipomotilite ise aspirasyona zemin hazırlayabilir. [[K7 s. 1197]] Uyku apnesiyle birlikte aşırı uyku hali görülebilir. [[K7 s. 1197]]</li>
<li><b>Kalp.</b> Kardiyomiyopati, atriyal aritmi veya çeşitli derecelerde kalp bloğu diğer belirtilerden önce gelişebilir. [[K7 s. 1197]] Belirgin ileti kusuru olan asemptomatik hastaya bile kalp pili takılabilir. [[K7 s. 1197]]</li>
<li><b>Diğer sistemler.</b> Erken katarakt ve frontal saç dökülmesi, pankreas, adrenal bez, tiroid ve gonad yetersizlikleri görülebilir. [[K7 s. 1197]] Uterus atonisi doğum eylemini uzatabilir ve plasentanın içeride kalması olasılığını artırabilir. [[K7 s. 1197]]</li>
</ul>
<h3>Fasiyoskapulohumeral ve kuşak tipi distrofi</h3>
<p>Fasiyoskapulohumeral distrofi otozomal dominanttır, sıklığı yaklaşık 100.000’de 1–3’tür ve iki cinsiyeti de etkiler. [[K7 s. 1197]] Kadınlarda belirtisiz kalma erkeklerden daha sıktır. [[K7 s. 1197]] Genellikle ikinci veya üçüncü on yılda yüz ve omuz kuşağı güçsüzlüğüyle belirir, bacaklar daha seyrek etkilenir ve solunum kasları çoğunlukla korunur. [[K7 s. 1197]]</p>
<p>Seyir değişken ama ilerleme yavaştır, CK normal veya hafif yüksektir ve yaşam süresi çok az etkilenir. [[K7 s. 1197]] Kalp tutulumu seyrektir, ancak atriyal elektriksel aktivite kaybında atriyumun pille uyarılamadığı bildirilmiştir. [[K7 s. 1197]] Bu durumda ventrikülü uyarmak hâlâ mümkündür. [[K7 s. 1197]]</p>
<p>Kuşak tipi distrofiler genetik açıdan heterojendir. [[K7 s. 1197]] Ağır çocukluk çağı otozomal resesif distrofisi ile tam tanımlanmamış resesif Erb (skapulohumeral) ve Leyden–Mobius (pelvifemoral) tipleri bu gruptadır. [[K7 s. 1197–1198]]</p>
<p>Başlangıç çocukluktan yaşamın ikinci veya üçüncü on yılına kadar değişir. [[K7 s. 1198]] Yavaş ilerleyen güçsüzlük omuz kuşağını, kalça kuşağını veya her ikisini tutar ve CK genellikle yüksektir. [[K7 s. 1198]] Kalp tutulumu görece seyrektir, ancak sık aritmiler veya konjestif kalp yetmezliğiyle ortaya çıkabilir. [[K7 s. 1198]] Hipoventilasyon ve tekrarlayan solunum yolu enfeksiyonları görülebilir. [[K7 s. 1198]]</p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-anestezi">
<h2>Aynı bloker, farklı riskler</h2>
<p class="intro">Anestezi planında distrofinin tipi kadar solunum rezervi, aspirasyon riski ve kalp tutulumu da belirleyicidir. [[K7 s. 1198–1199]]</p>
<div class="viz"><div class="viz-head"><h3>Distrofi tipini değiştirin ve anestezi planında öne çıkan riski bulun.</h3></div>
<div data-viz="kl10b_anestezi"><div class="kl10b-dal"><b>Duchenne / Becker</b><p><span class="kl10b-dugum">Solunum rezervini ölç</span> → <span class="kl10b-dugum">Vital kapasite &lt; %30 (beklenen)</span> → <span class="kl10b-dugum">Geçici ventilasyonu planla</span>. [[K7 s. 1198]]</p><p class="kl10b-okuma">Beklenenin %30’undan düşük vital kapasite, ameliyat sonrasında geçici mekanik ventilasyona sık gereksinim duyan grubu işaretler. [[K7 s. 1198]]</p></div>
<div class="kl10b-dal"><b>Miyotonik distrofi</b><p><span class="kl10b-dugum">Süksinilkolin</span> → <span class="kl10b-dugum">Larinks veya diyafram kasılması</span> → <span class="kl10b-dugum">Ventilasyon güçleşebilir</span>. [[K7 s. 1199]]</p><p class="kl10b-okuma">Diyafram, göğüs duvarı veya larinks kaslarının kasılması ventilasyonu güçleştirebilir, hatta olanaksız kılabilir. [[K7 s. 1199]]</p></div>
<div class="kl10b-dal"><b>Diğer distrofiler</b><p><span class="kl10b-dugum">Genellikle normal yanıt</span> → <span class="kl10b-dugum">Fenotipler örtüşebilir</span> → <span class="kl10b-dugum">Nondepolarizanı dikkatle kullan</span>. [[K7 s. 1199–1200]]</p><p class="kl10b-okuma">Fasiyoskapulohumeral ve kuşak tipi distrofide yanıt genellikle olağan olsa da süksinilkolinden kaçınılır. [[K7 s. 1199–1200]]</p></div></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik klinik ilişkiler.</p></div>
<h3>Duchenne veya Becker</h3>
<ul class="kl10b-bulgular">
<li><b>Hazırlık.</b> Solunum kaslarının zayıflığı ve mide hipomotilitesi aspirasyon riskini artırdığından opioid ya da sedatif premedikasyondan kaçınılır. [[K7 s. 1198]] Kifoskolyoz ve ekstremite ya da boyundaki fleksiyon kontraktürleri ameliyat pozisyonu vermeyi zorlaştırabilir. [[K7 s. 1198]]</li>
<li><b>Gevşetici seçimi.</b> Süksinilkoline yanıt öngörülemez, ağır hiperkalemi ve olası malign hipertermi tetiklenmesi kaygısıyla bu ilaçtan kaçınılır. [[K7 s. 1198]] Duchenne ve Becker ile malign hipertermi arasında öne sürülen ilişki kanıtlanmamıştır. [[K7 s. 1198]] Nondepolarizan blokerlere kimi hasta olağan yanıt verirken kimisi çok duyarlıdır. [[K7 s. 1198]]</li>
<li><b>Teknik ve derlenme.</b> Duchenne’de süksinilkolin kullanılmadan da inhalasyon anestezikleriyle ilişkili rabdomiyoliz ve hiperkalemi bildirilmiştir. [[K7 s. 1198]] İleri hastalıkta volatil ajanlar belirgin solunum ve dolaşım depresyonu yapabilir, lokal veya rejyonal anestezi tercih edilebilir. [[K7 s. 1198]] Perioperatif morbiditenin başlıca kaynağı solunumsaldır. [[K7 s. 1198]] Vital kapasitesi beklenenin %30’undan düşük olanlar en yüksek risk grubundadır ve sıklıkla geçici postoperatif mekanik ventilasyon gerektirir. [[K7 s. 1198]]</li>
</ul>
<h3>Miyotonik distrofi</h3>
<p>Perioperatif solunum ve kalp komplikasyonu riski artmıştır. [[K7 s. 1198]] Sorunlar özellikle ağır güçsüzlüğü olan veya tanısı cerrahi ve anestezi ekiplerince bilinmeyen hastalarda ortaya çıkar. [[K7 s. 1198–1199]] Bazı hastalarda tanıya genel anestezi sonrası uzamış apne araştırılırken ulaşılmıştır. [[K7 s. 1199]]</p>
<ul class="kl10b-bulgular">
<li><b>İndüksiyon.</b> Küçük doz opioid, sedatif, inhalasyon veya intravenöz anestezik bile ani ve uzun süreli apneye yol açabilir, bu nedenle premedikasyondan kaçınılır. [[K7 s. 1199]] Propofol ve inhalasyon ajanlarıyla sorunsuz indüksiyon da bildirilmiştir. [[K7 s. 1199]] İdamede azot protoksit ve inhalasyon ajanları kullanılabilir, malign hipertermiyle öne sürülen ilişki kanıtlanmamıştır. [[K7 s. 1199]]</li>
<li><b>Ventilasyon.</b> Süksinilkolin diyafram, göğüs duvarı veya larinks kaslarında güçlü miyotonik kontraksiyona yol açarak ventilasyonu zorlaştırabilir, hatta olanaksız kılabilir. [[K7 s. 1199]] Bu nedenle göreceli kontrendikedir. [[K7 s. 1199]] Rejyonal anestezi tercih edilebilir, ancak kontraksiyonu her zaman önlemez. [[K7 s. 1199]]</li>
<li><b>Blok ve geri döndürme.</b> Nondepolarizan blokerlere yanıtın normal olduğu bildirilmiştir, ancak bu ilaçlar miyotonik kontraksiyonu güvenilir biçimde gidermez veya engellemez. [[K7 s. 1199]] Neostigmin ve fizostigmin miyotoniyi ağırlaştırabilir. [[K7 s. 1199]] Gerekiyorsa kısa etkili nondepolarizan kullanılır ve mümkün olduğunda antikolinesterazla geri döndürmeden kaçınılır. [[K7 s. 1199]]</li>
<li><b>Derlenme.</b> Titreme miyotonik kasılma başlatabilir, meperidin titremeyi sıklıkla engeller ve böylece kontraksiyonu da önleyebilir. [[K7 s. 1199]] Başlıca komplikasyonlar uzamış hipoventilasyon, atelektazi, aspirasyon ve pnömonidir. [[K7 s. 1199]] Üst batın cerrahisi geçirenlerde veya ileri proksimal güçsüzlüğü olanlarda pulmoner komplikasyon olasılığı artar. [[K7 s. 1199]] Aritmiler yakından izlenir, fizyoterapi ve teşvik spirometrisiyle akciğer temizliği desteklenir ve aspirasyon profilaksisi uygulanır. [[K7 s. 1199]]</li>
</ul>
<details><summary>Nondepolarizan bloker normal etki gösterdiyse miyotonik kasılma riski geçmiş midir?</summary><p>Hayır, miyotonik distrofide ölçülen nöromüsküler blok yanıtı olağan olsa da miyotonik kontraksiyon sürebilir. [[K7 s. 1199]] Geri döndürme aşamasında antikolinesterazın, derlenmede ise titremenin kontraksiyonu başlatabilmesi bu iki dönemi ayrıca önemli kılar. [[K7 s. 1199]]</p></details>
<h3>Diğer distrofiler</h3>
<p>Fasiyoskapulohumeral ve kuşak tipi distrofilerde anestezik yanıt genellikle olağandır. [[K7 s. 1199–1200]] Klinik tabloların çeşitliliği ve örtüşmesi nedeniyle sedatif-hipnotikler, opioidler ve nondepolarizanlar dikkatle kullanılır, süksinilkolinden kaçınılır. [[K7 s. 1199–1200]]</p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-miyotoni">
<h2>Aktivite sürdüğünde sertlik nasıl değişir?</h2>
<p class="intro">Konjenital miyotoni erken yaşta yaygın sertlikle ortaya çıkar, paramiyotonide ise soğuğun başlattığı sertlik hareketle artar. [[K7 s. 1200]]</p>
<div class="viz"><div class="viz-head"><h3>Isınma fenomeni ile paradoksal sertliği karşılaştırın, ardından ameliyattaki spazmı seçin.</h3></div>
<div data-viz="kl10b_miyotoni"><div class="kl10b-dal"><b>Isınma fenomeni</b><p><span class="kl10b-dugum">Miyotonik distrofi</span> → <span class="kl10b-dugum">Sert kasla harekete başlama</span> → <span class="kl10b-dugum">Tekrarla sertlik azalabilir</span>. [[K7 s. 1197]]</p><p class="kl10b-okuma">Hastanın hareketi sürdürdükçe daha rahat gevşediğini bildirmesi ısınma fenomenini tarif eder. [[K7 s. 1197]]</p></div>
<div class="kl10b-dal"><b>Paradoksal sertlik</b><p><span class="kl10b-dugum">Paramiyotoni konjenita</span> → <span class="kl10b-dugum">Soğukta başlayan kas sertliği</span> → <span class="kl10b-dugum">Hareketle sertlik ağırlaşır</span>. [[K7 s. 1200]]</p><p class="kl10b-okuma">Soğuk sonrası yeniden hareket etmek sertliği artırıyorsa paramiyotoni örüntüsünü düşünün. [[K7 s. 1200]]</p></div>
<div class="kl10b-dal"><b>Ameliyatta spazm</b><p><span class="kl10b-dugum">Nöromüsküler bloker</span> → <span class="kl10b-dugum">Trismus ve yaygın spazm olabilir</span> → <span class="kl10b-dugum">Entübasyon ve ventilasyon güçleşir</span>. [[K7 s. 1200]]</p><p class="kl10b-okuma">Nöromüsküler bloker paradoksal spazm yapabilir, cerrahi sahaya sınırlı dirençli kasılmada seyreltik lokal anestezik yardımcı olabilir. [[K7 s. 1200]]</p></div></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik klinik ilişkiler.</p></div>
<h3>Miyotoni konjenita</h3>
<p>Thomsen tipi otozomal dominant, Becker tipi otozomal resesiftir. [[K7 s. 1200]] Tutulum iskelet kasıyla sınırlıdır, güçsüzlük çok hafiftir veya yoktur. [[K7 s. 1200]] Kasların neredeyse sürekli kasılı kalması birçok hastada belirgin kas gelişimine yol açar. [[K7 s. 1200]] Kalp tutulumu beklenmez ve yaşam süresi normaldir. [[K7 s. 1200]]</p>
<p>Antimiyotonik tedavi seçenekleri fenitoin, meksiletin, kinin sülfat ve prokainamiddir. [[K7 s. 1200]] Tokainid, dantrolen, prednizon, asetazolamid ve taurin de kullanılmıştır. [[K7 s. 1200]]</p>
<h3>Paramiyotoni konjenita</h3>
<p>Çok nadir görülen bu otozomal dominant hastalıkta soğuk, geçici sertlik ve bazen güçsüzlük başlatır. [[K7 s. 1200]] Aktivitenin sertliği artırması paramiyotoniyi gerçek miyotoniden ayırır. [[K7 s. 1200]] Atak sonrasında serum potasyumu hiperkalemik periyodik paralizidekine benzer biçimde yükselebilir. [[K7 s. 1200]] Soğuğa yanıtı engellemek amacıyla meksiletin ve tokainid kullanılmıştır. [[K7 s. 1200]]</p>
<h3>Ameliyathanede spazm</h3>
<p>Hipotermiden kaçınılır, süksinilkoline olağandışı yanıt ve ameliyat sırasında miyotonik kontraksiyon beklenebilir. [[K7 s. 1200]] Nöromüsküler bloker paradoksal biçimde trismusu da içeren yaygın spazma, dolayısıyla entübasyon ve ventilasyon güçlüğüne yol açabilir. [[K7 s. 1200]] Cerrahi sahada dirençli kontraksiyon gelişirse kas içine seyreltik lokal anestezik infiltrasyonu rahatlama sağlayabilir. [[K7 s. 1200]]</p>
<p>Bu iki miyotoni tipinde pozitif in vitro malign hipertermi testi bildirilmemiştir. [[K7 s. 1200]] Çıkarılan kas örneğinde süksinilkolinle uzamış miyotonik kontraksiyon görülür. [[K7 s. 1200]] Dolayısıyla anestezi sırasında aşırı kasılmanın miyotoninin alevlenmesini yansıtması daha olasıdır. [[K7 s. 1200]]</p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-paralizi">
<h2>Potasyum sonucu hangi kararı değiştirir?</h2>
<p class="intro">Periyodik paralizide kas lifi istirahat potansiyelinin kısmi depolarizasyonu yeni aksiyon potansiyeli oluşmasını engeller. [[K7 s. 1201]] Uyarılabilirliğin kaybı kendiliğinden başlayan geçici güçsüzlük veya felç atağına dönüşür. [[K7 s. 1201]]</p>
<div class="viz"><div class="viz-head"><h3>Atak sırasında veya ataklar arasında ölçülen potasyuma göre ilgili dalı açın.</h3></div>
<div data-viz="kl10b_paralizi"><div class="kl10b-dal"><b>Atakta düşük</b><p><span class="kl10b-dugum">Düşük plazma potasyumu</span> → <span class="kl10b-dugum">Glukozlu IV sıvıdan kaçın</span> → <span class="kl10b-dugum">Potasyum ve EKG izlemi</span>. [[K7 s. 1201–1202]]</p><p class="kl10b-okuma">Glukozlu intravenöz sıvılar potasyumu düşürebilir. [[K7 s. 1202]] Hiperventilasyon da alkaloz yoluyla potasyumu düşürebilir. [[K7 s. 1202]]</p></div>
<div class="kl10b-dal"><b>Tirotoksik örüntü</b><p><span class="kl10b-dugum">Güçsüzlük atağında düşük K⁺</span> → <span class="kl10b-dugum">Tiroid hormonları yüksek, TSH düşük</span> → <span class="kl10b-dugum">Hipertiroidiyi tedavi et</span>. [[K7 s. 1201]]</p><p class="kl10b-okuma">Tirotoksik paralizide primer tedavi hipertiroidiye yönelir, taşikardi için nonselektif beta blokajı kullanılır. [[K7 s. 1201–1202]]</p></div>
<div class="kl10b-dal"><b>Atakta yüksek</b><p><span class="kl10b-dugum">Hiperkalemik paralizi</span> → <span class="kl10b-dugum">Süksinilkolin kontrendike</span> → <span class="kl10b-dugum">Potasyumu yakından izle</span>. [[K7 s. 1201–1202]]</p><p class="kl10b-okuma">Hiperkalemik paralizide süksinilkolinin oluşturabileceği ek potasyum artışı ilaç seçiminde belirleyicidir. [[K7 s. 1202]]</p></div>
<div class="kl10b-dal"><b>Ataklar arasında yüksek</b><p><span class="kl10b-dugum">K⁺ > 7 mEq/L</span> → <span class="kl10b-dugum">Sekonder biçimi düşün</span> → <span class="kl10b-dugum">Nedeni tedavi et, K⁺ kısıtla</span>. [[K7 s. 1202]]</p><p class="kl10b-okuma">Potasyumun ataklar arasında 7 mEq/L’yi aşması sekonder hiperkalemik biçimi düşündürür. [[K7 s. 1202]]</p></div></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik klinik ilişkiler.</p></div>
<h3>Ataklar arasında ne beklenir?</h3>
<p>Belirtiler çoğunlukla çocuklukta başlar ve solunum kasları tipik olarak korunur. [[K7 s. 1201]] Kitap atakları birkaç saatlik epizotlar olarak tarif eder, güçsüzlüğün çoğunlukla bir saatten kısa sürdüğünü ancak günlerce de sürebildiğini belirtir. [[K7 s. 1201]] Ataklar arasında kas gücü ve serum potasyumu genellikle normaldir. [[K7 s. 1201]] Sık ataklar bazı hastalarda zamanla uzun süreli, ilerleyici güçsüzlük bırakabilir. [[K7 s. 1201]] Hipotermi atakların hem sıklığını hem şiddetini artırır. [[K7 s. 1201]]</p>
<p>Primer kanalopatiler voltaj kapılı sodyum, kalsiyum veya potasyum kanallarındaki dominant geçişli mutasyonlara bağlıdır, sekonder biçimler edinilmiştir. [[K7 s. 1201]] Aynı kanaldaki farklı kusurlar farklı klinik tablolara, farklı kanallardaki mutasyonlar benzer klinik görünümlere yol açabilir. [[K7 s. 1201]] Klinik sınıflama özgül kanalı belirlemese de prognoz ve tedaviye yön verir. [[K7 s. 1201]]</p>
<ul class="kl10b-bulgular">
<li><b>Hipokalemik biçim.</b> Güçsüzlük sırasında serum potasyumu çoğunlukla düşüktür ve kas zarında potasyum iletkenliği azalmıştır. [[K7 s. 1201]] Hiperkalemik biçimde atak sırasında potasyum yükselir ve sodyum iletkenliği artmıştır. [[K7 s. 1201]] Her iki durumda da sıvı ve elektrolit yer değiştirir, kas zarı doğrudan veya dolaylı uyarıya yanıt veremez. [[K7 s. 1201]]</li>
<li><b>Tirotoksik periyodik paralizi.</b> En sık Asyalı erkeklerde görülen belirgin güçsüzlük ataklarına yüksek tiroid hormonları, düşük tiroid uyarıcı hormon ve hipokalemi eşlik eder. [[K7 s. 1201]] Temel tedavi altta yatan hipertiroidinin düzeltilmesidir. [[K7 s. 1201]]</li>
<li><b>Böbrek veya bağırsaktan potasyum kaybı.</b> Ağır kayıpta güçsüzlük dönemsel olabilir ve potasyum diğer hipokalemik biçimlere göre çok daha düşük bulunabilir. [[K7 s. 1201–1202]] Atakları önlemek için temel hastalık tedavi edilir, potasyum yerine konur ve asidoz ya da alkaloz düzeltilir. [[K7 s. 1201–1202]]</li>
<li><b>Baryum tuzları.</b> Fazla miktarda alındığında potasyum kanallarını bloke ederek hipokalemik paraliziye yol açabilir. [[K7 s. 1202]] Tedavide baryum alımı kesilir ve ağızdan potasyum verilir. [[K7 s. 1202]]</li>
<li><b>Sekonder hiperkalemik biçim.</b> Güçsüzlük ataklarının arasında potasyumun 7 mEq/L’yi aşması sekonder nedeni düşündürür. [[K7 s. 1202]] Tedavi temel hastalığa yönelir ve potasyum kısıtlanır. [[K7 s. 1202]]</li>
</ul>
<details><summary>Güçsüzlük düzeldikten sonra ölçülen potasyum neden önemlidir?</summary><p>Primer periyodik paralizide kas gücü ve serum potasyumu ataklar arasında genellikle normaldir. [[K7 s. 1201]] Ataklar arasında ölçülen potasyum 7 mEq/L’yi aşıyorsa sekonder hiperkalemik biçim düşünülür ve altta yatan hastalık araştırılır. [[K7 s. 1202]]</p></details>
<h3>Perioperatif hedef atağı önlemektir</h3>
<p>Plazma potasyumu sık ölçülüp anormal değerler düzeltilirken aritmileri fark etmek için EKG dikkatle izlenir. [[K7 s. 1202]] Titreme ve hipotermi atağı tetikleyebileceği ya da ağırlaştırabileceği için ameliyat süresince çekirdek sıcaklığı korunur. [[K7 s. 1202]]</p>
<p>Tirotoksik biçim dahil hipokalemik paralizide glukoz infüzyonu ve alkaloz plazma potasyumunu düşürebilir. [[K7 s. 1202]] Glukoz içeren intravenöz sıvılardan ve hiperventilasyondan kaçınılır, potasyumu düşüren insülin ve epinefrin gibi ilaçların kullanımı en aza indirilir. [[K7 s. 1202]] Tirotoksik paralizide taşikardi nonselektif beta blokajıyla tedavi edilir. [[K7 s. 1202]]</p>
<p>Nöromüsküler bloker yanıtı öngörülemez, bu yüzden kullanıldığında nöromüsküler işlev yakından izlenir. [[K7 s. 1202]] Hipokalemik periyodik paralizide nondepolarizan blokerlere duyarlılığın artması beklenir. [[K7 s. 1202]] Hiperkalemi tehlikesi nedeniyle süksinilkolin hiperkalemik paralizide kontrendikedir, diğer biçimlerde de sakıncalı olabilir. [[K7 s. 1202]]</p>
</section>
<section class="wrap blk ders-sec kl10b-ders" id="kl10b-vaka">
<h2>Vaka kartı · Tanısı henüz konmamış miyopati</h2>
<p class="intro">İlerleyici proksimal güçsüzlüğü olan 16 yaşındaki erkek hastada primer miyopatiden şüpheleniliyor ve kuadriseps biyopsisi planlanıyor. [[K7 s. 1203]]</p>
<div class="viz"><div class="viz-head"><h3>Kas hedefi ile anterolateral deriyi ayrı ayrı seçin.</h3></div>
<div data-viz="kl10b_vaka"><p>Femoral blok kuadriseps biyopsisi için kullanılabilir, anterolateral deri için ek blok gerekebilir. [[K7 s. 1204]]</p></div>
<p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Yeşil alan anterolateral deriyi şematik olarak gösterir.</p></div>
<h3>Biyopsi öncesinde hangi bulgu planı değiştirir?</h3>
<p>Kalıtsal, inflamatuvar, endokrin, metabolik ve toksik hastalıklar ayırıcı tanıya girer. [[K7 s. 1203]] Kas biyopsisi klinik muayene, laboratuvar, sinir iletim çalışmaları ve elektromiyografi bulgularını tamamlayabilir. [[K7 s. 1203]] Kesin tanı beklenirken primer miyopatiye eşlik edebilecek organ sorunları araştırılır. [[K7 s. 1203]]</p>
<ul class="kl10b-bulgular">
<li><b>Solunum rezervi.</b> Kas güçsüzlüğünde solunum kaslarının da etkilenebileceği düşünülür. [[K7 s. 1203]] Dispne ve gündelik aktivite düzeyi sorgulanır, eforla belirgin dispne varsa solunum fonksiyon testi istenir. [[K7 s. 1203]]</li>
<li><b>Aspirasyon.</b> Disfaji, regürjitasyon, yineleyen akciğer enfeksiyonları veya karın şişliği aspirasyon riskini düşündürür. [[K7 s. 1203]] Akciğer grafisinde inspirasyon çabası, parankim ve kalp boyutu ile birlikte düz kas veya otonom işlev bozukluğuna bağlı mide distansiyonu değerlendirilebilir. [[K7 s. 1203]]</li>
<li><b>Kalp.</b> Aritmi, mitral kapak prolapsusu ve kardiyomiyopati araştırılır. [[K7 s. 1203]] İleti kusurlarını dışlamada 12 derivasyonlu EKG yardımcıdır. [[K7 s. 1203]]</li>
<li><b>Düzeltilebilir nedenler.</b> Sodyum, potasyum, magnezyum, kalsiyum ve fosfat ölçülerek metabolik nedenler araştırılmış olmalıdır. [[K7 s. 1203]] Tiroid, adrenal bez ve hipofiz bozuklukları da dışlanmalıdır. [[K7 s. 1203]] CK tek başına yol göstermeyebilir, ancak normalin 10 katı gibi çok yüksek değerler genellikle kas distrofisi veya polimiyoziti düşündürür. [[K7 s. 1203]]</li>
</ul>
<details><summary>CK normalin 10 katıysa biyopsi öncesi değerlendirme nasıl değişir?</summary><p>Bu değer distrofi veya polimiyozit olasılığını artırır. [[K7 s. 1203]] Anestezi planı için hâlâ hastanın efor kapasitesini, yutma güçlüğünü, geçirilmiş akciğer enfeksiyonlarını ve kalbin ileti sistemini değerlendirmek gerekir. [[K7 s. 1203]]</p></details>
<h3>İşleme ve hastaya uygun teknik</h3>
<p>Çoğu kas biyopsisi lokal veya rejyonal anestezi altında yapılabilir, ek intravenöz sedasyon gerekirse küçük doz midazolam kullanılabilir. [[K7 s. 1203–1204]] Spinal ve epidural anestezi de seçeneklerdir. [[K7 s. 1204]]</p>
<p>Kuadriseps biyopsisi için femoral sinir bloğu iyi anestezi sağlayabilir. [[K7 s. 1204]] Anterolateral uyluk derisi için lateral femoral kutanöz sinire ayrı enjeksiyon gerekebilir. [[K7 s. 1204]] Hasta iş birliği kuramıyorsa veya lokal ya da rejyonal anestezi yetersizse genel anestezi gerekebilir, bu olasılık için önceden bir plan hazırlanır. [[K7 s. 1204]]</p>
<p>Genel anestezide aspirasyonu önlemek ve solunum ile dolaşım depresyonunu sınırlamak amaçlanır. [[K7 s. 1204]] Mümkünse nöromüsküler blokerlerden ve duruma göre malign hipertermiyi tetikleyebilecek ajanlardan kaçınılır. [[K7 s. 1204]] Hastanın veya aile bireyinin daha önce sorunsuz genel anestezi almış olması güven verici olabilir, ancak sonraki yanıtı garanti etmez. [[K7 s. 1204]]</p>
<p>İndüksiyon ve idamede benzodiazepin, propofol ve kısa etkili opioid kombinasyonu azot protoksit eklenerek veya eklenmeden kullanılabilir. [[K7 s. 1204]] Aspirasyon riski artmış hastada trakea entübe edilir. [[K7 s. 1204]] Bloker zorunluysa kısa etkili nondepolarizan tercih edilir. [[K7 s. 1204]] Miyotonik kasılma, uzamış etki veya faz II blok gibi olağandışı yanıtlar, ağır hiperkalemi ve malign hipertermi tetiklenmesi olasılığı nedeniyle süksinilkolinden kaçınılır. [[K7 s. 1204]]</p>
</section>
<section class="wrap blk ders-sec" id="kl10b-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="kl10b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl10b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl10b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="kl10b-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Proksimal güçsüzlüğü ilerleyen 16 yaşındaki erkek hasta kuadriseps biyopsisi için geliyor. [[K7 s. 1203]] Henüz alt tipini bilmediğiniz bu miyopatide hangi bulgular anestezi tekniğinizi değiştirir?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Aktivite düzeyini, efor dispnesini ve yutmayı sorgularım, belirgin efor dispnesinde solunum fonksiyonlarını ölçerim. [[K7 s. 1203]]</li>
<li>EKG’de ileti kusurunu araştırırım, akciğer grafisiyle inspirasyonu, parankimi, kalp boyutunu ve mide distansiyonunu değerlendiririm. [[K7 s. 1203]]</li>
<li>Elektrolitleri ve endokrin nedenleri gözden geçirir, CK yüksekliğini klinik tabloyla birlikte yorumlarım. [[K7 s. 1203]]</li>
<li>İş birliği yeterliyse lokal ya da rejyonal tekniği değerlendiririm, kuadriseps için femoral bloğun anterolateral deriyi kapsayıp kapsamadığını ayrıca düşünürüm. [[K7 s. 1203–1204]]</li>
<li>Blok yetersizse genel anesteziye geçer, aspirasyon riski artmışsa entübe ederim. [[K7 s. 1204]] Süksinilkolinden kaçınır, bloker gerekirse kısa etkili nondepolarizan seçerim. [[K7 s. 1204]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Uyluğun ön yüzünde biyopsi kasını ve anterolateral deriyi gösterin. [[K7 s. 1203–1204]] İki hedef için hangi blokların gerekebileceğini anlatın. [[K7 s. 1204]]</div>
<h3>Ek sorular</h3><ul><li>Önceki sorunsuz anestezi planınızı ne kadar değiştirir? [[K7 s. 1204]]</li><li>Süksinilkolinden kaçınmanızın gerekçeleri nelerdir? [[K7 s. 1204]]</li><li>Hangi vital kapasite değeri Duchenne veya Becker’de geçici ventilasyon gereksinimini düşündürür? [[K7 s. 1198]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl10b-ozet"><h2>Özet</h2><ul class="ozet">
<li>LEMS’te tekrarlı efor gücü artırabilir, buna rağmen her iki bloker sınıfına duyarlılık belirgindir. [[K7 s. 1189–1191]]</li>
<li>İnen flask paralizide botulizm, ani yükselen paralizi ve disotonomide Guillain–Barré sendromu düşünülür. [[K7 s. 1192–1194]]</li>
<li>Duchenne ve Becker’de kalp ve solunum tutulumu anestezi planını etkiler. [[K7 s. 1198]] Miyotonik distrofide küçük sedatif dozları bile uzamış apneye yol açabilir. [[K7 s. 1199]]</li>
<li>Paramiyotonide soğukla başlayan sertlik hareketle artar. [[K7 s. 1200]]</li>
<li>Periyodik paralizide atak önleme planı potasyum, ritim ve çekirdek sıcaklığının izlenmesini içerir. [[K7 s. 1202]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="10b"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/10a">← Myastenia gravis: patofizyoloji, ilaç etkileşimleri ve anestezi yönetimi</a><a href="#/dersler/klinik/11a">Sonraki: Böbrek işlevinin değerlendirilmesi ve bozulmuş böbrek işlevinde anestezikler →</a></nav></section>`,
};
