VERI.sorular = VERI.sorular || {};
VERI.sorular['kl11b-1'] = {
  no: 1, kok: 'Akut yetmezlikte neden ve seyir', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1273–1275]]',
  onermeler: [
    {t:'İdrar çıkışı 400 mL/günü aşınca akut böbrek yetmezliği dışlanır.', d:false, n:'Nonoligürik yetmezlikte bu miktarın üzerinde idrar oluşur, ancak filtrasyon ve tübül işlevleri bozulmuştur. [[K7 s. 1274]]'},
    {t:'Geciken postrenal obstrüksiyon intrinsik hasara ilerleyebilir.', d:true, n:'Başlangıçta geri döndürülebilen postrenal yetmezlik zamanla böbrek dokusunu da etkiler. [[K7 s. 1273]]'},
    {t:'Diüretik evre nonoligürik yetmezliğin tipik özelliğidir.', d:false, n:'Bu evre nonoligürik seyirde genellikle görülmez. [[K7 s. 1274]]'},
    {t:'Akut yetmezlikte sıvı takibine günlük tartı eklenir.', d:true, n:'Alınan ve çıkarılan sıvıyla birlikte vücut ağırlığının her gün izlenmesi önerilir. [[K7 s. 1274]]'},
    {t:'İntrinsik yetmezlikte idrar artışıyla birlikte böbrek işlevi hemen normale döner.', d:false, n:'İyileşme haftalara yayılır ve normale dönüş bir yılı bulabilir. [[K7 s. 1274]]'}
  ]
};
VERI.sorular['kl11b-2'] = {
  no: 2, kok: 'Sistemik bulgudan mekanizmaya', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1277–1281]]',
  onermeler: [
    {t:'Alkaloz eşlik ettiğinde hipokalsemi belirti verebilir.', d:true, n:'Böbrek yetmezliğinde alkaloz yokken hipokalsemiye bağlı belirtiler seyrektir. [[K7 s. 1278]]'},
    {t:'Normal pulmoner kapiller basınç akciğer ödemini dışlar.', d:false, n:'Alveol-kapiller geçirgenlik artışı normal kapiller basınçta da ödeme yol açabilir. [[K7 s. 1280]]'},
    {t:'Trombosit adezyonundaki azalma kanama eğilimine katkı verir.', d:true, n:'Çoğu hastada trombositlerin adezyon ve agregasyon yeteneği azalmıştır. [[K7 s. 1279]]'},
    {t:'Otonom nöropatiye bağlı mide boşalma gecikmesi aspirasyon riskini artırabilir.', d:true, n:'Üremide aspirasyon açısından önemli gastrointestinal bulgulardan biri gecikmiş mide boşalmasıdır. [[K7 s. 1280]]'},
    {t:'Agresif diyalizden sonra gelişen geçici fokal nörolojik bulgular serebral ödemle ilişkili olabilir.', d:true, n:'Diyaliz dengesizlik sendromunda serebral ödem bilinç değişikliği ve fokal bulgulara yol açabilir. [[K7 s. 1277]]'}
  ]
};
VERI.sorular['kl11b-3'] = {
  no: 3, kok: 'Diyaliz ve ameliyat öncesi değerlendirme', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1281–1284]]',
  onermeler: [
    {t:'Diyalizden hemen sonra göreceli hipervolemi beklenir.', d:false, n:'Sıvı çekilmesinin ardından hastalar sıklıkla göreceli olarak hipovolemiktir. [[K7 s. 1282]]'},
    {t:'Perikardiyal sürtünme sesi duyulmaması efüzyonu dışlar.', d:false, n:'Efüzyona rağmen sürtünme sesi duyulmayabilir ve sıvı ekokardiyografiyle değerlendirilebilir. [[K7 s. 1282]]'},
    {t:'Tedaviye dirençli gastrointestinal belirtiler renal replasman endikasyonu olabilir.', d:true, n:'Kitap dirençli gastrointestinal belirtileri renal replasman endikasyonları arasında sayar. [[K7 s. 1281]]'},
    {t:'Hemodinamisi aralıklı hemodiyalizi kaldırmayan hastada sürekli replasman tedavisi kullanılabilir.', d:true, n:'Bu durumda sürekli renal replasman tedavisi sıklıkla tercih edilir. [[K7 s. 1281]]'},
    {t:'Uyanık ve stabil hastaya gerekirse azaltılmış dozda benzodiazepin verilebilir.', d:true, n:'Premedikasyonda benzodiazepin gereksinimi varsa hasta stabil ve uyanıkken azaltılmış doz düşünülebilir. [[K7 s. 1284]]'}
  ]
};

// Her dalın açıklaması etkileşim kurulmadan önce de okunabilir.
const KL11B_DALLAR = {
  neden: [
    ['Prerenal','Renal perfüzyon azalır','Prerenal yetmezlik','Debiyi ve akımı düzelt','Böbreğe gelen kanın aniden azalması prerenal yetmezliğe yol açar. [[K7 s. 1273]] Erken evrede nedeni düzeltmek işlevi geri kazandırabilir, gecikilirse intrinsik hasar gelişir. [[K7 s. 1273–1275]]'],
    ['İntrinsik','Böbrek dokusu etkilenir','Hastalık, iskemi veya toksin','Nefrotoksinleri araştır','Altta yatan böbrek hastalığı, iskemi ve nefrotoksinler intrinsik yetmezliğin başlıca nedenleridir. [[K7 s. 1273]] Reçeteli ilaçlarla birlikte hastanın kendisinin aldığı maddeleri sorgula ve olası nefrotoksinleri kes. [[K7 s. 1274]]'],
    ['Postrenal','Toplayıcı sistem etkilenir','İdrar akışı bozulur','Nedeni erken düzelt','Toplayıcı sistemin tıkanması veya bütünlüğünün bozulması postrenal yetmezlik yapar. [[K7 s. 1273]] Obstrüksiyon şüphesinde yatak başında da uygulanabilen ultrasonografi hızlı, girişimsiz değerlendirme sağlar. [[K7 s. 1275]]']
  ],
  seyir: [
    ['Oligüri','İntrinsik yetmezlik','Çoğu erişkinde oligüri','Tipik süre yaklaşık 2 hafta','Erişkinlerde başlangıç bulgusu çoğunlukla oligüridir. [[K7 s. 1273]] İntrinsik akut yetmezlikte süre hastadan hastaya değişmekle birlikte oligürik evre tipik olarak iki hafta sürer. [[K7 s. 1274]]'],
    ['Diürez','Oligürik evreyi izler','İdrar çıkışı giderek artar','Hacim kaybına dikkat','Diüretik evrede idrar çıkışı çok yüksek değerlere ulaşabilir. [[K7 s. 1274]] Kayıplar yeterince karşılanmazsa damar içi hacim azalabilir. [[K7 s. 1280]]'],
    ['İyileşme','Haftalar içinde düzelme','Normale dönüş 1 yılı bulabilir','Kronik hastalık gelişebilir','İdrarın artmasıyla işlevin tamamen düzelmesi aynı zamana denk gelmeyebilir ve akut olaydan sonra kronik böbrek hastalığı sık görülür. [[K7 s. 1274]]']
  ],
  diyaliz: [
    ['Hipotansiyon','Diyalizatla vazodilatasyon','Hızlı sıvı çekilmesi','Basınç düşüşü','Diyalizatın damar genişletici etkisi ve hızlı sıvı çekilmesinin yanı sıra otonom nöropati de diyaliz sırasında hipotansiyona katkıda bulunur. [[K7 s. 1277]]'],
    ['Hipoksemi','Lökosit ve membran teması','Akciğer işlevinde bozulma','Hipoksemi','Lökositlerin diyaliz membranıyla etkileşmesi geçici nötropeniye ve lökosit aracılı pulmoner işlev bozukluğuna yol açabilir. [[K7 s. 1277]]'],
    ['Dengesizlik','Özellikle agresif diyaliz','Serebral ödem','Bilinçte değişim, fokal bulgu','Agresif diyalizin ardından geçici mental durum değişikliği ve fokal nörolojik kayıp birlikte görülürse diyaliz dengesizlik sendromu düşünülür. [[K7 s. 1277]]']
  ],
  metabolik: [
    ['Potasyum','Kreatinin klirensi <5 mL/dk','Potasyum birikimi','Yaşamı tehdit edebilir','Hiperkalemi genellikle kreatinin klirensi 5 mL/dk altına indiğinde görülür. [[K7 s. 1278]] Travma, hemoliz, enfeksiyon veya dışarıdan potasyum verilmesiyle yük artarsa daha yüksek klirenste de hızla gelişebilir. [[K7 s. 1278]]'],
    ['Kalsiyum','Aktif D vitamini sentezi azalır','Bağırsaktan emilim azalır','Hipokalsemi','Böbrekte 1,25-dihidroksikolekalsiferol sentezinin azalmasına parathormon direnci ve hiperfosfatemiyle ilişkili kemikte kalsiyum birikimi eklenir. [[K7 s. 1278]] Alkaloz eşlik etmedikçe hipokalseminin belirti vermesi seyrektir. [[K7 s. 1278]]'],
    ['Su ve sodyum','Su tutulumu','Sodyuma göre su fazlası','Hiponatremi derinleşebilir','Su tutulması hiponatremiyi ağırlaştırabilirken sodyum tutulması hücre dışı sıvı hacmini artırır. [[K7 s. 1278]] Hipernatremi ve hipokalemi böbrek yetmezliğinin seyrek komplikasyonlarıdır. [[K7 s. 1278]]']
  ],
  organ: [
    ['Anemi','Oksijen taşıma kapasitesi azalır','Kalp debisi artar','Oksijen sunumu korunur','Anemide dolaşım oksijen sunumunu sürdürmek için debiyi artırır. [[K7 s. 1279]] Eritrositte artan 2,3-difosfogliserat oksijenin dokulara bırakılmasını kolaylaştırır, metabolik asidoz da ayrışma eğrisini sağa kaydırır. [[K7 s. 1279]]'],
    ['Hacim yükü','Sodyum ve sıvı tutulur','Kalbin iş yükü artar','Kalp yetmezliği ve ödem','Hücre dışı hacim artışına anemi ve hipertansiyonun getirdiği yük eklenince konjestif kalp yetmezliği ve akciğer ödemine yatkınlık artar. [[K7 s. 1279]]'],
    ['Geçirgenlik','Alveol-kapiller bariyer','İnterstisyel su artar','Oksijenlenme bozulabilir','İnterstisyel ödem alveol-arter oksijen farkını genişletir ve hipoksemiye zemin hazırlar. [[K7 s. 1280]] Bazı hastalarda geçirgenlik artışı normal pulmoner kapiller basınçta bile ödeme yol açabilir. [[K7 s. 1280]]']
  ],
  inceleme: [
    ['Dispne / takipne','Arter kan gazı','Oksijenlenme ve ventilasyon','Hemoglobin ve asit–baz','Dispne veya takipnede arter kan gazı solunum işleviyle birlikte hemoglobin düzeyi ve asit–baz durumunu değerlendirmeye yardım eder. [[K7 s. 1282]]'],
    ['Ritim / iskemi','Elektrokardiyogram','Elektrolit etkileri ve iskemi','Blok ve hipertrofi','Elektrokardiyogramı hiperkalemi ve hipokalsemi bulguları, iskemi, iletim bloğu ve ventrikül hipertrofisi yönünden incele. [[K7 s. 1282]]'],
    ['Perikard / ventrikül','Ekokardiyografi','Duvar hareketi ve hipertrofi','İşlev ve perikard sıvısı','Ekokardiyografi ventrikül işlevi, hipertrofi ve bölgesel duvar hareketleri yanında perikard sıvısını gösterir. [[K7 s. 1282]] Oskültasyonda sürtünme sesi duyulmaması efüzyonu dışlamaz. [[K7 s. 1282]]']
  ]
};

const KL11B_NAV = [
  ['neden','Akut nedenler'], ['seyir','Klinik seyir'], ['diyaliz','Kronik hastalık ve diyaliz'],
  ['metabolik','Metabolizma'], ['organ','Organ bulguları'], ['erisim','Replasman ve erişim'],
  ['inceleme','Ameliyat öncesi'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
const KL11B_VENLER = [
  {x:235,y:273,ad:'İnternal juguler ven',metin:'Boyun panelinde işaretlenen internal juguler ven, kitapta geçici hemodiyaliz kateteri yerleştirilmesi için sayılan üç venden biridir. [[K7 s. 1281]]'},
  {x:125,y:399,ad:'Subklavyen ven',metin:'Üst gövdedeki diğer seçenek subklavyen vendir ve buraya yerleştirilen geçici kateter de hemodiyaliz için kullanılabilir. [[K7 s. 1281]]'},
  {x:758,y:361,ad:'Femoral ven',metin:'Sağ panelde işaretlenen femoral ven, geçici hemodiyaliz erişimi için alt ekstremiteden kullanılabilecek yoldur. [[K7 s. 1281]]'}
];
const KL11B_DIPNOT = {
  neden: 'Aort, renal arter, böbrek, üreter ve mesane ile büyütülmüş nefron şematiktir. Sınıflama ve yaklaşım: [[K7 s. 1273–1275]]',
  seyir: 'Eğriler şematiktir; kitaptaki sayılar 400 mL/gün sınırı, yaklaşık 2 haftalık oligüri ve 1 yılı bulabilen iyileşmedir. [[K7 s. 1274]]',
  diyaliz: 'İçi boş lifli diyalizör kesiti ve doku çizimleri şematiktir. Geçici bulgular tedaviyi izleyen saatlerde düzelir. [[K7 s. 1277]]',
  metabolik: 'Plazma potasyum göstergesi şematiktir; kitabın sayısal sınırı kreatinin klirensinin 5 mL/dk altına inmesidir. [[K7 s. 1278]]',
  organ: 'Alveol, interstisyum ve kapiller kesiti şematiktir. Anemi ve dolaşım: [[K7 s. 1279]] Akciğer: [[K7 s. 1280]]',
  diyalizor: 'İçi boş lifli hemodiyalizörün anatomik kesiti şematiktir. [[K7 s. 1277]]',
  fistul: 'Ön kolda arteriyovenöz fistül ve iki diyaliz hattı resmi şematiktir; kitap yalnız fistül açılması/revizyonunu ve fistül kolunda manşon yasağını belirtir. [[K7 s. 1281]] [[K7 s. 1284]]',
  inceleme: 'Solunum izi, EKG ve dört odacık eko görüntüsü şematiktir; neye bakılacağı: [[K7 s. 1280]] [[K7 s. 1282]]'
};
const KL11B_RESIM_OKUMA = {
  diyalizor: [
    ['Kan girişi', '', '', '', 'Diyalizör liflerine kan girişi. [[K7 s. 1277]]'],
    ['İçi boş lifler', '', '', '', 'Membranla lökosit teması geçici nötropeniye yol açabilir. [[K7 s. 1277]]'],
    ['Diyalizat bölmesi', '', '', '', 'Diyalizatın vazodilatör etkisi ve hızlı sıvı çekilmesi hipotansiyona katkıda bulunur. [[K7 s. 1277]]']
  ],
  fistul: [
    ['Arteriyovenöz anastomoz', '', '', '', 'Fistül açılması veya revizyonu sıklıkla lokal ya da bölgesel anesteziyle yapılır. [[K7 s. 1281]]'],
    ['Genişlemiş sefalik ven', '', '', '', 'Fistül kolunda tromboz riski nedeniyle manşonla kan basıncı ölçülmez. [[K7 s. 1284]]']
  ]
};
const kl11bSekil = (id, baslik) => `<div class="viz kl11b-sekil"><div class="viz-head"><h3>${baslik}</h3></div>
<div data-viz="kl11b_${id}">${(KL11B_DALLAR[id] || KL11B_RESIM_OKUMA[id] || KL11B_VENLER.map(n => [n.ad, '', '', '', n.metin])).slice(0, id === 'metabolik' ? 1 : 9).map(([ad,,,,metin]) => `<p><b>${ad}</b> · ${metin}</p>`).join('')}</div>
<p class="viz-cap" aria-live="polite"></p>${KL11B_DIPNOT[id] ? `<p class="viz-foot">${KL11B_DIPNOT[id]}</p>` : ''}</div>`;
SAYFALAR['dersler/klinik/11b'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 11 · Ders 11b',
  baslik: 'Akut ve kronik böbrek yetmezliğinin sistemik etkileri ve preoperatif hazırlık',
  lede: 'Akut yetmezlikte ilk yaklaşımı neden belirler. [[K7 s. 1273]] Kronik hastada ameliyat öncesi değerlendirme, diyalize rağmen sürebilen üremik bulguları ve diyalizin kendi etkilerini birlikte ele alır. [[K7 s. 1277–1278]] [[K7 s. 1281–1282]]',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${KL11B_NAV.map(([id,ad]) => `<button type="button" data-scroll="kl11b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl11b-neden"><h2>Akut yetmezlikte sorun nerede?</h2>
<p>Böbrek işlevi hızla bozulduğunda protein ve amino asit metabolizmasından gelen azotlu atıklar birikir (azotemi). [[K7 s. 1273]] Bu ürünlerin çoğu toksik etki gösterir ve böbreğin metabolik işlevindeki azalma da çoklu organ bozukluğuna katkıda bulunabilir. [[K7 s. 1273]]</p>
${kl11bSekil('neden','Sorun nerede: perfüzyon, böbrek dokusu ya da idrar yolu')}
<p>Prerenal ve postrenal yetmezlikte gidişi belirleyen, nedenin ne kadar erken tanınıp düzeltildiğidir. [[K7 s. 1274–1275]]</p>
<h3>İlk değerlendirmede tedavi öncelikleri</h3>
<ul><li><b>Perfüzyon ve ilaçlar.</b> Geri döndürülebilir nedenleri düzelt, kalp debisini ve böbrek kan akımını en uygun düzeye getir, sürdürülen ilaçların dozlarını klirense göre ayarla. [[K7 s. 1274]]</li>
<li><b>Sıvı ve metabolizma.</b> Alınan ve çıkarılan sıvıyı kaydet, hastayı her gün tart ve hiperkalemi, hiponatremi, asidoz, hiperfosfatemi ile akciğer ödemini arayıp tedavi et. [[K7 s. 1274]]</li>
<li><b>Enfeksiyon ve beslenme.</b> Enfeksiyon odağını ve sepsisi araştır, saptandığında etkin tedaviyi başlat ve erken beslenme desteği sağla. [[K7 s. 1274]]</li>
<li><b>Destek bakımı.</b> Kateter ve cilt bakımını sürdür, bası yarası ile derin venöz tromboemboliyi önleyici bakım uygula ve psikolojik destek sağla. [[K7 s. 1274]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl11b-seyir"><h2>İdrar çıkışı ile böbrek işlevini ayrı izleyin</h2>
<p>Oligürik ve nonoligürik yetmezlikte hem glomerüler filtrasyon hem tübül işlevi bozulur. [[K7 s. 1274]]</p>
${kl11bSekil('seyir','Oligürik ve nonoligürik seyirde idrar çıkışı ve GFR')}
<p><b>Nonoligürik seyirde</b> günlük idrar miktarı 400 mL’nin üzerindedir, ancak oluşan idrarın niteliği bozulmuştur. [[K7 s. 1274]] Glomerüler filtrasyon hızı (GFR) görece daha iyi korunur, işlev kaybı genellikle daha hafiftir ve belirgin bir diüretik evre çoğu kez görülmez. [[K7 s. 1274]]</p>
<a href="#/dersler/fizyoloji/68">Fizyoloji · Renal filtrasyon ve geri emilim</a></section>

<section class="wrap blk ders-sec" id="kl11b-diyaliz"><h2>Kronik hastalık ve diyaliz sonrasında beklenenler</h2>
<p>Kronik böbrek hastalığının (KBH) sık nedenleri hipertansif nefroskleroz, diyabetik nefropati, kronik glomerülonefrit ve polikistik böbrek hastalığıdır. [[K7 s. 1275]]</p>
${kl11bSekil('diyaliz','Diyaliz sırasında gelişen geçici bulguların mekanizması')}
<p>Tedaviyle düzeltilmemiş sistemik bulgular genellikle GFR 25 mL/dk altına indiğinde belirginleşir. [[K7 s. 1275]] Kitap, GFR 10 mL/dk altında yaşamın sürdürülmesi için hemodiyaliz, hemofiltrasyon veya periton diyaliziyle renal replasman tedavisi (RRT) gerektiğini belirtir. [[K7 s. 1275]]</p>
<p>Ağır KBH’nin yaygın etkileri genellikle RRT ile kontrol edilebilir ve nakil yapılmayan son dönem hastaların çoğu haftada üç kez tedavi alır. [[K7 s. 1277]] Hipotansiyon, nötropeni, hipoksemi ve dengesizlik sendromu gelişirse bunlar çoğu kez geçicidir ve tedaviyi izleyen saatlerde düzelir. [[K7 s. 1277]]</p>
${kl11bSekil('diyalizor','Hemodiyalizör yapısı ve fizyolojik etkileri')}
<h3>Replasman tedavisinin komplikasyonları</h3>
<ul><li><b>Sinir sistemi ve dolaşım.</b> Dengesizlik sendromu, demans, damar içi hacim kaybı, hipotansiyon ve aritmi görülebilir. [[K7 s. 1277]]</li>
<li><b>Akciğer ve karın.</b> Hipoksemi ve asit gelişebilir. [[K7 s. 1277]]</li>
<li><b>Kan ve metabolizma.</b> Replasman tedavisine anemi, geçici nötropeni ve işlemden sonra süren antikoagülan etki eşlik edebilir. [[K7 s. 1277]] Ayrıca kompleman düzeyinde azalma, hipokalemi ve yüksek miktarda protein kaybı görülebilir. [[K7 s. 1277–1278]]</li>
<li><b>Kas, eklem ve enfeksiyon.</b> Osteomalazi, artropati ve miyopati yanında peritonit ve transfüzyonla ilişkili hepatit de bildirilen komplikasyonlardır. [[K7 s. 1278]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl11b-metabolik"><h2>Elektrolit, asit–baz ve endokrin değişiklikler</h2>
<p>Potasyumu yorumlarken böbreğin atılım kapasitesini ve hastaya gelen potasyum yükünü birlikte değerlendirin. [[K7 s. 1278]]</p>
<ul><li><b>Kalsiyum.</b> ${KL11B_DALLAR.metabolik[1][4]}</li>
<li><b>Su ve sodyum.</b> ${KL11B_DALLAR.metabolik[2][4]}</li></ul>
${kl11bSekil('metabolik','Potasyum yükü ile böbrekten atılımın dengesi')}
<ul><li><b>Asit ve diğer elektrolitler.</b> Uçucu olmayan asitlerin atılamaması anyon açığı artmış metabolik asidoza yol açar. [[K7 s. 1278]] Böbrek yetmezliğinde fosfat ve ürik asit düzeyleri sıklıkla yükselir. [[K7 s. 1278]] Magnezyum yüksekliği saptandığında hastanın antasit kullanımını sorgula, çünkü magnezyum içeren preparatlarla alım artmadıkça hipermagnezemi genellikle hafif kalır. [[K7 s. 1278]]</li>
<li><b>Protein dengesi.</b> Doku proteini hızla kaybedilir ve hipoalbüminemi kolay gelişir. [[K7 s. 1279]] İştahsızlık, diyetle protein kısıtlaması ve diyaliz bu kayba katkıda bulunur. [[K7 s. 1279]]</li>
<li><b>Glukoz ve lipidler.</b> Tip 2 diyabet KBH’nin sık nedenlerindendir ve KBH’de glukoz intoleransı genellikle periferik insülin direnciyle ilişkilidir. [[K7 s. 1280]] Lipid metabolizmasındaki bozulma sıklıkla hipertrigliseridemiye yol açar ve hızlanmış ateroskleroza katkıda bulunur. [[K7 s. 1280]]</li>
<li><b>Hormonlar ve kemik.</b> Normalde böbrekte yıkılan parathormon, insülin, glukagon, büyüme hormonu, luteinizan hormon ve prolaktinin dolaşımdaki düzeyleri yükselebilir. [[K7 s. 1280]] Sekonder hiperparatiroidi metabolik kemik hastalığına ve kırık eğilimine yol açabilir. [[K7 s. 1280]] İskelet bulguları arasında osteodistrofi ve eklem çevresinde kalsifikasyon bulunur. [[K7 s. 1276]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl11b-organ"><h2>Anemi, ödem ve diğer organ bulguları</h2>
<p>Akciğer ödemi gelişen hastada damar içi hacmin yanı sıra kalbin yükünü ve alveol-kapiller geçirgenliği de hesaba katın. [[K7 s. 1279–1280]]</p>
${kl11bSekil('organ','Alveol–kapiller birimde anemi, hacim yükü ve geçirgenlik')}
<div class="kl11b-kartlar">
<article class="card"><h3>Anemi ve hemostaz</h3>
<p>Kreatinin klirensi 30 mL/dk altına düşen hastada anemi hemen daima vardır. [[K7 s. 1279]] Kitap bu grupta ölçülen hemoglobin düzeyinin genellikle 6–8 g/dL aralığında olduğunu bildirir. [[K7 s. 1279]] Eritropoietin ve eritrosit üretimi azalır, eritrosit ömrü kısalır. [[K7 s. 1279]] Gastrointestinal kanama, hemodilüsyon, tekrarlayan enfeksiyonlarla kemik iliği baskılanması ve tetkik için kan alımı da katkıda bulunabilir. [[K7 s. 1279]]</p>
<p>Transfüzyonla bile hemoglobini 9 g/dL üzerinde tutmak güç olabilir, eritropoietin anemiyi kısmen düzeltebilir. [[K7 s. 1279]] Semptomatik kalp hastalığı yoksa çoğu hasta anemiyi iyi tolere eder. [[K7 s. 1279]]</p>
<p>Trombosit faktör III aktivitesi, adezyon ve agregasyon çoğunlukla azalır, kanama zamanı uzar. [[K7 s. 1279]] Yakın zamanda hemodiyaliz alan hastada heparin etkisi sürebilir ve lökosit işlev bozukluğu enfeksiyona yatkınlığı artırır. [[K7 s. 1279]]</p></article>
<article class="card"><h3>Dolaşım ve solunum</h3>
<p>Sodyum tutulması ve renin–anjiyotensin sistemindeki bozukluk sistemik hipertansiyona yol açar, sol ventrikül hipertrofisi sıktır. [[K7 s. 1279]] Damar kalsifikasyonu ve hızlanmış koroner ve periferik ateroskleroz görülebilir. [[K7 s. 1275]] [[K7 s. 1280]]</p>
<p>Aritmiler ve iletim blokları metabolik bozukluklarla veya iletim sisteminde kalsiyum birikimiyle ilişkili olabilir. [[K7 s. 1280]] Üremik perikardit belirtisiz kalabilir, göğüs ağrısıyla ya da tamponadla ortaya çıkabilir. [[K7 s. 1280]]</p>
<p>Takipnenin metabolik bir açıklaması da olabilir. [[K7 s. 1280]] Hasta RRT veya bikarbonat tedavisi almıyorsa metabolik asidozun solunumsal telafisini sürdürebilmek için dakika ventilasyonundaki artışa bağımlı olabilir. [[K7 s. 1280]] İnterstisyel ve alveoler ödemin yanı sıra plevral efüzyon da görülebilir. [[K7 s. 1276]]</p></article>
<article class="card"><h3>Sindirim ve karaciğer</h3>
<p>Üremide iştahsızlık, bulantı, kusma ve adinamik ileus sıktır. [[K7 s. 1276]] [[K7 s. 1280]] Gastrik asit sekresyonunun artması peptik ülser ve kanamaya yatkınlık yaratır, gastrointestinal kanama hastaların %10–30’unda görülür. [[K7 s. 1280]]</p>
<p>Otonom nöropati mide boşalmasını geciktirerek perioperatif aspirasyona zemin hazırlayabilir. [[K7 s. 1280]] Hepatit B ve C daha sık görülür ve bunlara sıklıkla karaciğer işlev bozukluğu eşlik eder. [[K7 s. 1281]]</p></article>
<article class="card"><h3>Sinir sistemi ve deri</h3>
<p>Üremik ensefalopatinin belirtileri genellikle azoteminin derecesiyle ilişkilidir. [[K7 s. 1281]] Asteriksis, miyoklonus, letarji, konfüzyon, nöbet ve koma görülebilir, kas seğirmeleri de nörolojik bulgular arasındadır. [[K7 s. 1275]]</p>
<p>Otonom ve periferik nöropati sıktır, periferik tutulum tipik olarak duyusaldır ve alt ekstremitelerin distalinde belirgindir. [[K7 s. 1281]] Deride hiperpigmentasyon, ekimoz ve kaşıntı görülebilir. [[K7 s. 1277]]</p></article></div>
<details class="card"><summary>Sayısal bulguları hangi ölçüme bağlarsınız?</summary>
<ul><li><b>Glomerüler filtrasyon hızı.</b> Kitabın sistemik belirtilerin ortaya çıkışı için verdiği 25 mL/dk sınırı ile replasmana bağımlılık için verdiği 10 mL/dk sınırı GFR değerleridir. [[K7 s. 1275]]</li>
<li><b>Kreatinin klirensi.</b> Aneminin hemen her hastada görülmesi için verilen değer 30 mL/dk altında, hiperkaleminin genellikle görüldüğü değer ise 5 mL/dk altındadır. [[K7 s. 1278–1279]]</li>
<li><b>Hemoglobin.</b> Kitaba göre aneminin tipik düzeyi 6–8 g/dL’dir. [[K7 s. 1279]] Ameliyat öncesi transfüzyon kararı ağır aneminin hastanın klinik durumuyla birlikte değerlendirilmesine dayanır. [[K7 s. 1282]]</li></ul></details>
<a href="#/dersler/fizyoloji/08">Fizyoloji · Oksijen taşınması</a></section>

<section class="wrap blk ders-sec" id="kl11b-erisim"><h2>Replasman gereksinimi ve geçici erişim</h2>
<p>Perioperatif akut yetmezliği olan hastaların çoğu kritik durumdadır, travma ya da tıbbi veya cerrahi bir komplikasyon geçirmiştir ve genellikle kataboliktir. [[K7 s. 1281]] Bu hastaların perioperatif yönetiminde RRT belirleyicidir. [[K7 s. 1281]]</p>
${kl11bSekil('erisim','Geçici hemodiyaliz kateteri için üç ven')}
<p>Hemodiyaliz periton diyalizinden daha etkilidir ve geçici bir venöz kateterle uygulanabilir. [[K7 s. 1281]] Yöntem seçiminde hastanın aralıklı tedaviyi tolere edip edemeyeceğini değerlendir. [[K7 s. 1281]] Hemodinamik kararsızlığı aralıklı hemodiyalizi tolere edemeyecek kadar belirgin olan hastada sıklıkla sürekli renal replasman tedavisi kullanılır. [[K7 s. 1281]]</p>
<h3>Replasman endikasyonlarını gruplandırın</h3>
<ul><li><b>Sıvı ve metabolizma.</b> Sıvı yükü, hiperkalemi ve ağır asidoz RRT endikasyonları arasındadır. [[K7 s. 1281]]</li>
<li><b>Organ bulguları.</b> Metabolik ensefalopati, perikardit, koagülopati ve tedaviye dirençli gastrointestinal belirtiler RRT gerektirebilir. [[K7 s. 1281]]</li>
<li><b>Toksisite.</b> İlaç toksisitesi de replasman endikasyonları arasındadır. [[K7 s. 1281]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl11b-inceleme"><h2>Ameliyat öncesi hazırlık</h2>
<p>KBH’de sık bir başvuru, lokal veya bölgesel anestezi altında arteriyovenöz diyaliz fistülü açılması ya da revizyonudur. [[K7 s. 1281]] Diyaliz genellikle ameliyat günü veya önceki gün yapılır, ancak her girişim ve anestezi tekniği öncesinde düzeltilebilir üremik bulgular ele alınmalıdır. [[K7 s. 1281–1282]]</p>
${kl11bSekil('inceleme','Klinik soruya göre incelemenin gösterdiği')}
${kl11bSekil('fistul','Diyaliz fistülü ve kanülasyon hatları')}
<p><b>Hacim durumu.</b> Öykü ve muayenede kalp ve solunum işlevini, sıvı yükünü ve hipovolemiyi birlikte değerlendir. [[K7 s. 1282]] Diyalizde aşırı sıvı çekilmesi hipovolemiye yol açabilir ve hastalar diyalizden hemen sonra sıklıkla göreceli hipovolemiktir. [[K7 s. 1280]] [[K7 s. 1282]]</p>
<p>Güncel ağırlığı önceki diyalizlerin öncesinde ve sonrasında ölçülen ağırlıklarla karşılaştırmak yararlı olabilir. [[K7 s. 1282]] Hacim yükünden kuşkulanıldığında eldeki hemodinamik veriler ve akciğer grafisi klinik değerlendirmeyi destekleyebilir. [[K7 s. 1282]]</p>
<p><b>Kan ve biyokimya.</b> Ameliyat öncesi eritrosit transfüzyonu genellikle klinik duruma göre yalnız ağır anemide yapılır. [[K7 s. 1282]] Özellikle nöroaksiyel anestezi düşünülüyorsa kanama zamanı ve koagülasyon incelemeleri veya tromboelastogram yararlı olabilir. [[K7 s. 1282]]</p>
<p>Elektrolitler, kan üre azotu (BUN) ve kreatinin diyalizin yeterliliğini değerlendirmeye yardım eder, glukoz ölçümü ise perioperatif insülin gereksinimine yön verir. [[K7 s. 1282]]</p>
<details class="card"><summary>Hangi bulgu hazırlık planını değiştirir?</summary>
<ul><li><b>Son diyalizi yeni tamamladı.</b> Sıvı yükü kadar tedaviyle çekilmiş sıvıyı da düşün ve muayene bulgularını önceki tartı kayıtlarıyla karşılaştır. [[K7 s. 1282]]</li>
<li><b>Kanama eğilimi var.</b> Böbrek yetmezliğine bağlı trombosit işlev bozukluğuna yakın zamanda yapılan hemodiyalizin heparin etkisi eklenmiş olabilir. [[K7 s. 1279]]</li>
<li><b>Göğüs ağrısı var.</b> İskeminin yanı sıra üremik perikarditi de düşün, çünkü bu tablo göğüs ağrısı ve bazen tamponadla ortaya çıkabilir. [[K7 s. 1280]]</li>
<li><b>Solunum sıkıntısı var.</b> Kan gazıyla oksijenlenme ve ventilasyonu değerlendirirken metabolik asidozun solunumsal telafisini de hesaba kat. [[K7 s. 1280]] [[K7 s. 1282]]</li></ul></details>
<h3>İlaç listesini birikim açısından gözden geçirin</h3>
<p>Böbrekten önemli ölçüde atılan ilaçlardan mümkünse kaçınılır, toksisiteyi azaltmak için doz ayarlanır ve olanak varsa kan ilaç düzeyi ölçülür. [[K7 s. 1282]]</p>
<dl class="kl11b-ilac">
<dt>Kas gevşetici ve geri döndürme ajanı</dt><dd>Listede kas gevşeticilerden panküronyum, diğer ilaçlar arasında da sugammadeks yer alır. [[K7 s. 1282]] [[K7 s. 1284]]</dd>
<dt>Antikolinerjikler ve gastrointestinal ilaçlar</dt><dd>Atropin ve glikopirolatın yanı sıra metoklopramid ile H₂ reseptör antagonistlerinden simetidin ve ranitidin birikebilir. [[K7 s. 1282–1283]]</dd>
<dt>Kalp ve damar</dt><dd>Dijital preparatları, diüretikler, diltiazem ve nifedipin ile beta blokerlerden atenolol, nadolol, pindolol ve propranolol. [[K7 s. 1283]]</dd>
<dt>Antihipertansifler</dt><dd>Kaptopril, klonidin, enalapril, hidralazin, lisinopril ve nitroprussid kullanımında tiyosiyanat. [[K7 s. 1283]]</dd>
<dt>Antiaritmikler</dt><dd>Bretilyum, dizopiramid, enkainid (birikim genetik özelliklere bağlıdır), prokainamid ve tokainid. [[K7 s. 1283]]</dd>
<dt>Solunum ve sinir sistemi</dt><dd>Bronkodilatörlerden terbutalin, psikiyatride kullanılan lityum ve antikonvülzanlardan karbamazepin, etosüksimid ve primidon listede yer alır. [[K7 s. 1283–1284]]</dd>
<dt>Antibiyotikler</dt><dd>Aminoglikozidler, sefalosporinler, penisilinler, tetrasiklin ve vankomisin. [[K7 s. 1283–1284]]</dd></dl>
<p><b>Premedikasyon.</b> Uyanık ve stabil hastada gerekirse azaltılmış dozda benzodiazepin verilebilir. [[K7 s. 1284]] Kitap aspirasyon riski olan hastada farmakolojik profilaksiyi ve diyabetli hastanın yönetimini ilgili bölümlere yönlendirir. [[K7 s. 1284]] Kitabın bu bölümünde özellikle antihipertansifler olmak üzere ameliyat öncesi kullanılan ilaçların cerrahiye kadar sürdürülmesi önerilir. [[K7 s. 1284]]</p></section>

<section class="wrap blk ders-sec" id="kl11b-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="kl11b-1"></div></div><div class="viz"><div data-viz="mtf" data-q="kl11b-2"></div></div><div class="viz"><div data-viz="mtf" data-q="kl11b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl11b-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card"><h3>Fistül revizyonu için hazırlık</h3><p>Kronik hemodiyaliz alan hastayı arteriyovenöz fistül revizyonu öncesinde değerlendiriyorsunuz. [[K7 s. 1281–1282]] Diyalizin yeterliliğini, dolaşım durumunu ve bölgesel anesteziye hazırlığı nasıl değerlendirirsiniz?</p></div>
<h3>Cevap iskeleti</h3><ol><li>Son diyalizin zamanını öğrenir, bugünkü ağırlığı önceki seansların öncesi ve sonrasıyla karşılaştırır, hem hacim yükü hem hipovolemi ararım. [[K7 s. 1281–1282]]</li>
<li>Elektrolitler, BUN ve kreatinini inceler, EKG’de elektrolit etkileri ile iskemiyi araştırır, dispne veya takipnede kan gazını değerlendiririm. [[K7 s. 1282]]</li>
<li>Anemiyi klinik durumla birlikte yorumlar, hemodiyaliz sonrası heparin etkisini ve trombosit işlev bozukluğunu hesaba katarım. [[K7 s. 1279]] [[K7 s. 1282]] Nöroaksiyel teknik düşünülürse hemostaz incelemelerini değerlendiririm. [[K7 s. 1282]]</li>
<li>İlaçları renal birikim açısından tarar, gerekiyorsa dozu ayarlar ve ölçülebilen ilaçların kan düzeyini kontrol ederim. [[K7 s. 1282]]</li></ol>
<p><b>Çizin/Anlatın.</b> Diyaliz sırasında hipotansiyona katkıda bulunan üç etkeni bir şemada birleştirin. [[K7 s. 1277]]</p>
<h3>Ek sorular</h3><ul><li>Hacim yükü olmaksızın akciğer ödemini hangi mekanizma açıklar?</li><li>Perikardiyal sürtünme sesi duymadığınız hastada efüzyonu nasıl değerlendirirsiniz?</li><li>Aralıklı hemodiyalizi tolere edemeyen hastada hangi replasman yöntemi düşünülebilir?</li></ul></section>
<section class="wrap blk ders-sec" id="kl11b-ozet"><h2>Özet</h2>
<ul><li>Akut yetmezlikte geri döndürülebilir perfüzyon ve idrar akışı sorunlarını erken ara, idrar miktarı korunmuş olsa bile işlev kaybını göz önünde tut. [[K7 s. 1273–1275]]</li>
<li>Anemi, hipertansiyon ve sıvı tutulumu kalbin yükünü artırır, bozulmuş trombosit işlevi ve kalıntı heparin ise kanama değerlendirmesini etkiler. [[K7 s. 1279]]</li>
<li>Ameliyat öncesinde diyalizin zamanını, sıvı dengesini, elektrolitleri ve ilaç klirensini hastanın klinik bulgularıyla birleştir. [[K7 s. 1281–1282]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="11b"></div>
<div class="ders-gec"><a href="#/dersler/klinik/11a">← Böbrek işlevinin değerlendirilmesi ve bozulmuş böbrek işlevinde anestezikler</a><a href="#/dersler/klinik/11c">Sonraki: Böbrek yetmezliğinde ve hafif-orta böbrek bozukluğunda intraoperatif yönetim →</a></div></section>`
};
