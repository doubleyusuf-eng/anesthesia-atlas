VERI.sorular = VERI.sorular || {};
VERI.sorular['kl18a-1'] = {
  no: 1, kok: 'Obstetrik risk ve hazırlık', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 1602–1606]]',
  onermeler: [
    {t:'Maternal mortalite oranının paydası tüm gebeliklerdir.', d:false, n:'Payda olarak genellikle canlı doğum sayısı kullanılır. [[K7 s. 1602]]'},
    {t:'Ağır obstetrik morbidite, peripartum sonuçları değerlendirmede mortaliteden daha yararlı olabilir.', d:true, n:'Birleşik Krallık verilerinde ağır morbidite ölümden yaklaşık 100 kat sıktır. [[K7 s. 1603]]'},
    {t:'Elektif sezaryende hafif öğünden sonra tipik açlık önerisi sekiz saattir.', d:false, n:'Hafif öğün için altı, ağır öğün için sekiz saat önerilir. [[K7 s. 1605]]'},
    {t:'Metoklopramid alt özofagus sfinkterinin tonusunu artırır.', d:true, n:'Sfinkter tonusu artarken mide boşalması hızlanır ve mide hacmi azalır. [[K7 s. 1605]]'},
    {t:'Uterusu sola kaydırmak için kama sol kalçanın altına yerleştirilir.', d:false, n:'Kama hastanın sağ kalçasını yükseltir. [[K7 s. 1605–1606]]'}
  ]
};
VERI.sorular['kl18a-2'] = {
  no: 2, kok: 'Doğum ağrısı ve fetal değerlendirme', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 1606–1607]]',
  onermeler: [
    {t:'Latent fazda ağrı başlangıçta genellikle T11–T12 dermatomlarıyla sınırlıdır.', d:true, n:'Aktif faza geçişle tutulan alan T10–L1’e genişler. [[K7 s. 1606]]'},
    {t:'İlk evrede visseral afferentler önce inferior hipogastrik pleksusa ulaşır.', d:false, n:'İlk durak uterovajinal pleksustur, ardından inferior hipogastrik pleksus gelir. [[K7 s. 1606]]'},
    {t:'Perine ağrısının başlaması fetüsün inişine işaret edebilir.', d:true, n:'Birinci evrenin sonunda başlayan perine ağrısı ikinci evreye geçişi haber verir. [[K7 s. 1606]]'},
    {t:'Parenteral santral depresanlar fetal kalp hızı değişkenliğinin kısa süreli bileşenini daha fazla etkiler.', d:false, n:'Uzun süreli değişkenlik kısa süreliden daha fazla etkilenir. [[K7 s. 1607]]'},
    {t:'Prematüre yenidoğanlar parenteral depresanların etkilerine özellikle duyarlıdır.', d:true, n:'Duyarlılık fetal olgunlukla ilişkilidir ve prematürelerde en yüksektir. [[K7 s. 1607]]'}
  ]
};
VERI.sorular['kl18a-3'] = {
  no: 3, kok: 'Nöroaksiyel analjezi dışındaki seçenekler', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 1607–1609]]',
  onermeler: [
    {t:'Fentanilin annedeki solunum depresyonu analjezisinden önce sonlanır.', d:false, n:'Analjezi geçtikten sonra annede solunum depresyonu sürebilir. [[K7 s. 1608]]'},
    {t:'Remifentanille hasta kontrollü analjezide bire bir izlem gerekir.', d:true, n:'Kısa etkili olmasına rağmen remifentanil verilen anne dikkatle ve bire bir izlenir. [[K7 s. 1608]]'},
    {t:'Ketorolak fetal duktus arteriozusun kapanmasını kolaylaştırabilir.', d:true, n:'Duktusun kapanması ve uterus kasılmalarının baskılanması antepartum kullanımdan kaçınma nedenleridir. [[K7 s. 1608]]'},
    {t:'Paraservikal enjeksiyon bölgesinin uterin artere yakınlığı fetal bradikardiyle ilişkili olabilir.', d:true, n:'Paraservikal blokta uterin arter vazokonstriksiyonu ve uteroplasental yetersizlik gelişebilir. [[K7 s. 1609]]'},
    {t:'Pudendal blok kılavuzu enjeksiyon derinliğini sınırlamaya yardım eder.', d:true, n:'Kılavuz derinliği sınırlar, vajinayı ve fetüsü iğneden korur. [[K7 s. 1609]]'}
  ]
};

const KL18A_NAV = [
  ['risk','Anne için risk'], ['hazirlik','Doğumhaneye kabul'], ['agri','Ağrı yolları'],
  ['solunum','İlaçsız analjezi'], ['ilac','Sistemik analjezi'], ['blok','Perine anestezisi'],
  ['baglanti','Nöroaksiyel seçenekler'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
const KL18A_OKUMA = {
  risk: [
    'Gebelik sırasında veya gebeliğin sonlanmasını izleyen 42 gün içinde ölen kadınlar sayılır, kazalar ve gebelikle ilgisiz nedenler dışlanır. [[K7 s. 1602]] Bu sayı genellikle canlı doğum sayısına oranlanır. [[K7 s. 1602]] ABD için verilen 17,4 değeri, 2018 yılında her 100.000 canlı doğuma düşen anne ölümü sayısıdır. [[K7 s. 1602]] Anne ölüm göstergesi 1900’den bu yana yaklaşık 100 kat azalmıştır. [[K7 s. 1602]]',
    'Birleşik Krallık verilerinde her 1000 doğumun 12’sinde ağır obstetrik morbidite görülmüştür. [[K7 s. 1603]] Ölümden yaklaşık 100 kat sık görüldüğü için peripartum bakımın sonucunu değerlendirmede daha yararlı bir gösterge olabilir. [[K7 s. 1603]] Bu ölçütte paya giren olay, kadının ağır bir obstetrik komplikasyon geçirmesidir. [[K7 s. 1603]]',
    '1985–1990 verilerinde anesteziye bağlanan ölüm, bir milyon canlı doğum başına genel anestezide 32, rejyonal anestezide 1,9 olarak bildirilmiştir. [[K7 s. 1604]] Bu karşılaştırma tekniklere göre ölüm sıklığını verirken sonraki dönemlerin yüzdeleri gebelikle ilişkili ölümlerin ne kadarının anesteziye bağlandığını gösterir. [[K7 s. 1604]] Bu pay 2006–2010 verilerinde yaklaşık %0,9, 2014–2017 verilerinde %0,4 olarak tahmin edilmiştir. [[K7 s. 1604]]'
  ],
  kama: [
    'Sırtüstü pozisyonda hastanın sağ kalçası ile masa arasındaki kamayı bulun. [[K7 s. 1605–1606]]',
    'Kama sağ kalçanın altına yerleştirilir. [[K7 s. 1606]]',
    'Kitap hipotansiyonu önlemek için eğimi 15°’den büyük bir kama tarif eder. [[K7 s. 1606]]',
    'Sağ kalça yükseldiğinde uterus sola yer değiştirir. [[K7 s. 1606]]'
  ],
  agri: [
    'Latent fazda miyometriyumun kasılması ve serviksin açılması başlıca visseral ağrıya yol açar. [[K7 s. 1606]] Ağrı başlangıçta alt karında hissedilir ve genellikle T11–T12 dermatomlarına sınırlıdır. [[K7 s. 1606]]',
    'Aktif fazda visseral ağrının alanı T10–L1’e genişler. [[K7 s. 1606]] Sempatik liflere eşlik eden afferentler önce uterovajinal, sonra inferior hipogastrik pleksustan geçerek T10–L1 kökleriyle omuriliğe girer. [[K7 s. 1606]]',
    'Fetüs inerken pelvis ve perinedeki dokular gerilip sıkışır. [[K7 s. 1606]] Perinenin duyusunu pudendal sinirler (S2–S4) taşır, bu yüzden ikinci evrede analjezi T10–S4 alanını kapsamalıdır. [[K7 s. 1606]] İlk evrede gereken nöral blok düzeyi T10–L1’dir. [[K7 s. 1600]] Bu evrede tek başına perine anestezisi uygulamak, ilk evrede başlayan visseral ağrının iletim yolunu kapsamına almaz. [[K7 s. 1606]]'
  ],
  dermatom: [
    'Latent fazda ağrı alt karında T11–T12 alanında başlar, aktif fazda T10–L1 ve lumbosakral bölgeye yayılır. [[K7 s. 1606]]',
    'Fetal inişle S2–S4 perineal ağrı eklenir; ikinci evrede analjezi T10–S4 dermatomlarını kapsamalıdır. [[K7 s. 1606]]'
  ],
  lamaze: [
    'Kadına kontraksiyon başladığında derin bir nefes alması öğretilir. [[K7 s. 1607]]',
    'Kontraksiyon sürdükçe derin nefesi hızlı ve yüzeyel soluklar izler. [[K7 s. 1607]] Solunum çizgileri şematiktir, bu yöntemde anlatılan değişim solukların hızı ve derinliğidir. [[K7 s. 1607]]',
    'Kadın odadaki bir nesneye odaklanarak dikkatini ağrıdan uzaklaştırmaya çalışır. [[K7 s. 1607]] Nesneye odaklanma, solunumla birlikte uygulanan bir dikkat tekniğidir. [[K7 s. 1607]]'
  ],
  ilac: [
    'İntravenöz meperidinden sonra anne ve fetüste solunum depresyonunun en belirgin olduğu dönem 10–20 dakikadır. [[K7 s. 1607]]',
    'İntramüsküler meperidinde en belirgin solunum depresyonu 1–3 saat sonra görülür. [[K7 s. 1607]] Her iki yolda da zamanlama önemlidir, genellikle doğuma en az 4 saat olduğu öngörülen erken evre seçilir. [[K7 s. 1607–1608]]',
    'Fentanilde 25–100 mikrogramlık dozun analjezik etkisi 3–10 dakikada başlar ve ilk dozun etkisi yaklaşık 60 dakika sürer. [[K7 s. 1608]] Tekrarlanan dozlarla analjezi uzar, annedeki solunum depresyonu ise analjeziden uzun sürer. [[K7 s. 1608]]'
  ],
  pudendal: [
    'Tek tarafın yakın planında önce iskial spinayı, ardından sakrospinöz bağı ve iğne kılavuzunu bulun. [[K7 s. 1609]]',
    'Transvajinal yaklaşımda iğne her iki tarafta iskial spinanın hemen altına yöneltilir. [[K7 s. 1609]]',
    'İğne sakrospinöz bağdan 1–1,5 cm ilerletilir. [[K7 s. 1609]]',
    'Kılavuzun iki görevi vardır. [[K7 s. 1609]] İğnenin ilerleme derinliğini sınırlar ve transvajinal geçiş sırasında hem vajinayı hem fetüsü iğneden korur. [[K7 s. 1609]]',
    'Enjeksiyondan önce iğneyle aspirasyon yapılır. [[K7 s. 1609]] Negatif aspirasyonu izleyen enjeksiyon ile perine anestezisi hedeflenir. [[K7 s. 1609]]'
  ],
  secim: [
    'Doğumun ilk evresinde analjezi için yerleştirilen sürekli lomber epidural kateter, vajinal doğumda veya sezaryende analjezi ya da anestezi için de kullanılabilir. [[K7 s. 1601]]',
    'Erken evrede şiddetli ağrısı olan veya doğumdan hemen önce analjezi ya da anestezi gereken hastalar kombine spinal–epidural teknikten özellikle yarar görebilir. [[K7 s. 1601]]',
    'Sezaryende spinal blok daha hızlı ve öngörülebilir başlar ve daha yoğun blok sağlayabilir. [[K7 s. 1601]] Sürekli epiduralde duyu düzeyini denetlemek daha kolaydır. [[K7 s. 1601]]'
  ],
  kse_res: [
    'Lomber epidural kateter ilk evreden doğuma kadar farklı gereksinimleri karşılar. [[K7 s. 1601]]',
    'Spinal iğne Tuohy iğnesinin içinden geçerek subaraknoid aralığa ulaşır. Spinal enjeksiyonun ardından ince iğne çıkarılır ve epidural kateter yerleştirilir. [[K7 s. 1622–1623]]'
  ]
};
const kl18aSekil = (ad, baslik, alt) => `<div class="viz kl18a-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl18a_${ad}">${KL18A_OKUMA[ad].map(m => '<p>'+m+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
SAYFALAR['dersler/klinik/18a'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 18 · Ders 18a', baslik:'Obstetrik anestezi riski ve non-nöroaksiyel doğum analjezisi',
  lede:'Doğumhaneye kabulde hangi riskleri ararsınız? Doğum ilerledikçe ağrının yeri ve analjezi seçiminiz nasıl değişir?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${KL18A_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="kl18a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl18a-risk"><h2>Anne için risk nasıl ölçülür?</h2>
<p class="intro">Doğurganlık çağında cerrahi risk genellikle düşük olsa da gebelik, anneye ve fetüse ait etkenler ve önceden var olan hastalıklar obstetrik ve cerrahi riski artırır. [[K7 s. 1602]]</p>
${kl18aSekil('risk','Hangi sonuç, hangi payda? Beş ölçüt tek ölçekte','Değerler kitaptaki paydalardan 100.000 doğuma çevrildi: 12/1000 = 1200, 32/1.000.000 = 3,2, 1,9/1.000.000 = 0,19. Ağır morbiditenin paydası doğum, diğerlerinin canlı doğumdur. [[K7 s. 1602–1604]]')}
<p>Maternal mortalite indeksi 1900’den bu yana yaklaşık yüz kat azalmıştır. [[K7 s. 1602]] ABD’de 2018’de 100.000 canlı doğum başına 17,4 anne ölümü bildirilirken 2017 dünya ortalaması 211’dir. [[K7 s. 1602]] Dünyadaki anne ölümlerinin %99’u Afrika, Asya, Latin Amerika ve Karayipler’de gerçekleşir. [[K7 s. 1602]]</p>
<div class="kl18a-kartlar"><article class="card"><h3>ABD’de gebelikle ilişkili ölüm</h3>
<p>Aşağıdaki oranlar ABD’de 2017’de gebelikle ilişkili ölümlerin nedenlere göre payını gösterir. [[K7 s. 1600]]</p>
<ul class="kl18a-nedenler">
${[ ['Kardiyovasküler hastalık','14'],['Enfeksiyon veya sepsis','13'],['Kardiyomiyopati','12'],['Kanama','11'],['Emboli','10'],['İnme','8'],['Gebeliğin hipertansif bozuklukları','7'],['Amniyon sıvısı embolisi','6'],['Cinayet','3'],['İstemsiz yaralanma','3'],['Otoimmün hastalık','2'] ].map(([ad,pay])=>`<li><span>${ad}</span><span>%${pay} [[K7 s. 1600]]</span></li>`).join('')}</ul>
<p>Geri kalanı çeşitli nedenler oluşturur, ölümlerin yalnız %0,4’ü anesteziyle ilişkilidir. [[K7 s. 1603]]</p></article>
<article class="card"><h3>Riski hangi hasta özellikleri değiştirir?</h3>
<p>ABD’de ölüm riski 40 yaş üzerindeki kadınlarda, Siyah kadınlarda ve prenatal bakım almayanlarda daha yüksektir. [[K7 s. 1603]] Gebeliğe bağlı ölümlerde preeklampsi/eklampsinin payı Siyah ve Beyaz kadınlarda sırasıyla %12 ve %5, ruhsal hastalıkların payı %1 ve %11’dir. [[K7 s. 1603]]</p>
<p>Ağır morbiditenin risk etkenleri 34 yaşın üzerinde olmak, Beyaz olmayan etnik gruptan olmak, çoğul gebelik, hipertansiyon veya önceki postpartum kanama öyküsü ve acil sezaryendir. [[K7 s. 1603]]</p></article></div>
<table class="tbl kl18a-tablo"><caption>Birleşik Krallık verilerinde ağır obstetrik morbidite [[K7 s. 1603–1604]]</caption><thead><tr><th scope="col">Klinik tablo</th><th scope="col">Her 1000 doğumda</th></tr></thead><tbody>
${[ ['Ağır kanama','6,7'],['Ağır preeklampsi','3,9'],['HELLP sendromu','0,5'],['Ağır sepsis','0,4'],['Eklampsi','0,2'],['Uterus rüptürü','0,2'] ].map(([ad,n])=>`<tr><th scope="row">${ad}</th><td>${n} [[K7 s. 1604]]</td></tr>`).join('')}</tbody></table>
<p>Tabloyu okurken sonucun ve bölgenin adını birlikte söyleyin. Örneğin ağır kanama için 6,7 değeri, Birleşik Krallık verilerinde her 1000 doğuma düşen ağır kanama olgularının tahmini sayısıdır. [[K7 s. 1603–1604]]</p>
<p>En sık iki ağır morbidite kanama ve preeklampsidir. [[K7 s. 1603–1604]] HELLP, hemoliz, karaciğer enzimlerinde yükselme ve trombosit düşüklüğü birlikteliğidir. [[K7 s. 1604]] Ölümle sonuçlanmayan olgulara tanı koymak güç olduğundan tromboembolik hastalık tablo dışında tutulmuştur. [[K7 s. 1603–1604]]</p>
<h3>Anesteziye bağlanan ölümler ve bakım aksaklıkları</h3>
<p>Gebelikle ilişkili ölümler içinde anesteziye atfedilen pay 2006–2010’da tahminen %0,9, 2014–2017’de %0,4’tür. [[K7 s. 1604]] Doğum analjezisi ve sezaryende rejyonal tekniklerin yaygınlaşması bu düşüşü açıklayabilir. [[K7 s. 1604]] Ölümlerin çoğu sezaryen sırasında veya sonrasında görülür ve acil sezaryende olumsuz sonuç riski elektif girişimden çok daha yüksektir. [[K7 s. 1604]]</p>
<p>Amerikan Anesteziyologlar Derneği (ASA) kapalı dosya veri tabanında 2000–2012 yıllarına ait tazminat dosyalarının yaklaşık %3’ü obstetrik anesteziyle ilgilidir. [[K7 s. 1604]] Sezaryenle ilgili dosya sayısı 1993–1999 dönemine göre anlamlı değişmemiştir. [[K7 s. 1604]]</p>
<p>Tazminat ödenen dosyalarda bakımda gecikme, sezaryenin aciliyetinin yanlış aktarılması, zor entübasyon veya yüksek blok yönetimine ilişkin kaygılar, bakım ya da kayıt eksikleri öne çıkar. [[K7 s. 1604–1605]]</p></section>
<section class="wrap blk ders-sec" id="kl18a-hazirlik"><h2>Doğumhaneye kabulde neyi değerlendirirsiniz?</h2>
<p class="intro">Doğumhaneye gelen her kadın anestezi hizmetine gereksinim duyabilir. [[K7 s. 1605]] Doğum analjezisi veya sezaryen için odaklanmış anestezi değerlendirmesi olabildiğince erken yapılır. [[K7 s. 1605]]</p>
${kl18aSekil('kama','Sırtüstü gebede sağ kalçanın desteği')}
<p>Hipotansiyonu önlemek için uterus sola kaydırılmadıkça sırtüstü pozisyondan kaçınılır. [[K7 s. 1605–1606]] Gebeliğe uyumun ayrıntıları için <a href="#/dersler/fizyoloji/82">Gebelikte maternal fizyoloji</a> dersine bakın.</p>
<div class="kl18a-kartlar"><article class="card"><h3>Öykü ve muayene</h3><p>Annenin genel sağlığını, tıbbi ve cerrahi geçmişini, önceki anestezilerini ve obstetrik anestezi öyküsünü sorgulayın. [[K7 s. 1605]] Yaşam bulgularını ve hava yolunu değerlendirin, olası rejyonal girişim için sırtı inceleyin ve beden kitle indeksini kaydedin. [[K7 s. 1605]]</p>
<p>ABD’de giderek sıklaşan obezite, gestasyonel hipertansiyon, preeklampsi, gestasyonel diyabet, gebelik yaşına göre iri bebek ve konjenital anomali riskindeki artışla ilişkilidir. [[K7 s. 1605]]</p></article>
<article class="card"><h3>Oral alım ve aspirasyon</h3><p>Son oral alım zamanı ne olursa olsun tüm obstetrik hastalar tok mide ve pulmoner aspirasyon riskiyle değerlendirilir. [[K7 s. 1600]] Eylem uzayabildiğinden komplikasyonsuz doğumda az miktarda berrak sıvıya genellikle izin verilir. [[K7 s. 1605]]</p>
<p>Elektif sezaryen için asgari açlık süresi tartışmalıdır, ancak hafif öğünden sonra genellikle 6 saat, ağır öğünden sonra 8 saat önerilir. [[K7 s. 1605]]</p></article></div>
<p>Oral alımı değerlendirirken iki ayrı soruyu yanıtlayın. Komplikasyonsuz eylemde hangi sıvıya izin verilebilir? Elektif sezaryen planlandığında son öğünün niteliği bekleme süresini nasıl değiştirir? Elektif sezaryen öncesi açlık süresine uyulmuş olması, gebenin tok mide kabul edilmesini değiştirmez. [[K7 s. 1605]]</p>
<h3>Sezaryen öncesi aspirasyon profilaksisi</h3>
<ul><li><b>Berrak antasit.</b> Sezaryen öncesinde 30 dakikada bir oral 15–30 mL 0,3 M sodyum sitrat, mide pH’sını 2,5 üzerinde tutmaya ve ağır aspirasyon pnömoniti olasılığını azaltmaya yardım edebilir. [[K7 s. 1605]]</li>
<li><b>H₂ reseptör antagonisti.</b> Yüksek riskte veya genel anestezi bekleniyorsa K7’nin verdiği örnek ranitidin, oral 100–150 mg ya da intravenöz 50 mg’dır. [[K7 s. 1605]] Sodyum sitrat mide içeriğine yönelik bir antasittir, H₂ blokeri ise salgı hacmini azaltır ve midede zaten bulunan içeriğe etki etmez. [[K7 s. 1605]]</li>
<li><b>Prokinetik.</b> Aynı durumlarda oral ya da intravenöz 10 mg metoklopramid düşünülebilir. [[K7 s. 1605]] Mide boşalmasını hızlandırır, mide hacmini azaltır ve alt özofagus sfinkter tonusunu artırır. [[K7 s. 1605]]</li></ul>
<div class="note plain"><b>Atlas notu.</b> Kitap H₂ blokerinin mide pH’sını düşürdüğünü söyler, doğrusu asit salgısı azaldığında mide pH’sının yükselmesidir. [[K7 s. 1605]] Bkz. <a href="#/dersler/farmakoloji/20">Mide asiditesini etkileyen ilaçlar</a>.</div></section>
<section class="wrap blk ders-sec" id="kl18a-agri"><h2>Doğum ilerledikçe ağrının yeri neden değişir?</h2>
<p class="intro">Doğum ağrısı miyometriyumun serviks ve perinenin direncine karşı kasılmasından, serviks ve alt uterus segmentinin genişlemesinden, pelvis ve perinedeki yapıların gerilip sıkışmasından kaynaklanır. [[K7 s. 1606]] Perine ağrısının birinci evrenin sonunda başlaması fetal inişi ve ikinci evreye geçişi haber verir. [[K7 s. 1606]]</p>
${kl18aSekil('agri','Ağrının kaynağından omurilik segmentine','Organ ve sinir yolları şematiktir; segmentler eşit aralıkla çizildi. Evre seçimi blok gereken segmentleri vurgular. [[K7 s. 1600]] [[K7 s. 1606]]')}
${kl18aSekil('dermatom','Doğum evrelerine göre ağrı dermatomları','T10–L1 visseral ağrı ile S2–S4 perineal ağrı dağılımı şematiktir. [[K7 s. 1600]] [[K7 s. 1606]]')}
<p>Serviks açıldıkça, kontraksiyonlar sıklaşıp güçlendikçe ağrı artar, lumbosakral bölgeye, kalçalara ve uyluklara yayılabilir. [[K7 s. 1606]] İlk evrede nullipar kadınlar genellikle daha önce doğum yapmış kadınlardan daha fazla ağrı hisseder. [[K7 s. 1606]]</p></section>
<section class="wrap blk ders-sec" id="kl18a-solunum"><h2>Kontraksiyon sırasında solunum ve dikkat</h2>
<p class="intro">Bilinmeyenden korkmak veya önceki olumsuz deneyimler doğum ağrısını artırabilir. [[K7 s. 1607]] Eğitim sırasında doğum eylemiyle ilgili beklentiler ve kadının daha önce yaşadığı olumsuz deneyimler bu nedenle önem taşır. [[K7 s. 1607]] Bradley, Dick-Read, Lamaze ve LeBoyer yöntemlerinde ortak yaklaşım, kadını doğum süreci hakkında eğitmek ve olumlu koşullanmayı desteklemektir. [[K7 s. 1607]]</p>
${kl18aSekil('lamaze','Lamaze yönteminde bir kontraksiyon','Kasılma ve solunum izleri şematiktir; kitap süre, hız ya da hacim değeri vermez. [[K7 s. 1607]]')}
<p>Lamaze yaygın kullanılan yöntemler arasındadır. [[K7 s. 1607]] Daha seyrek uygulanan seçenekler hipnoz, transkütan elektriksel sinir uyarımı, biyolojik geri bildirim ve akupunkturdur. [[K7 s. 1607]] Yanıt kadından kadına belirgin değişir ve birçok kadın ek analjeziye gereksinim duyar. [[K7 s. 1607]]</p></section>
<section class="wrap blk ders-sec" id="kl18a-ilac"><h2>Sistemik analjezide ilaç, zamanlama ve izlem</h2>
<p class="intro">Parenteral opioidlerin ve sedatiflerin hemen hepsi plasentayı kolayca geçerek fetüsü etkileyebilir. [[K7 s. 1600]] Doğum ağrısında rejyonal yöntemler tercih edilir, fetal depresyon kaygısı parenteral kullanımı erken eylemle veya rejyonal tekniğin bulunmadığı ya da uygun olmadığı durumlarla sınırlar. [[K7 s. 1607]]</p>
${kl18aSekil('ilac','Dozdan sonra hangi etkiyi, ne zaman bekliyorsunuz?','Eğri biçimleri şematiktir. Renkli pencereler (10–20 dk, 1–3 sa, 3–10 dk), yaklaşık 60 dk analjezi süresi ve 4 saat sınırı kitaptaki değerlerdir. [[K7 s. 1607–1608]]')}
<div class="kl18a-kartlar"><article class="card"><h3>Fetüs ve yenidoğan</h3><p>Santral sinir sistemi depresyonu yenidoğanda düzenli solunumun başlamasında gecikme, respiratuvar asidoz veya anormal nörodavranışsal muayene bulgularıyla ortaya çıkabilir. [[K7 s. 1607]]</p>
<p>Çoğu santral depresan fetal kalp hızının atımdan atıma değişkenliğini azaltır, sedasyon ise fetal hareketleri azaltarak iyilik hâlinin değerlendirilmesini güçleştirir. [[K7 s. 1607]] Uzun süreli değişkenlik kısa süreliden daha fazla etkilenir. [[K7 s. 1607]]</p></article><article class="card"><h3>Anne ve doğum zamanı</h3>
<p>Etkinin önemi kullanılan ilaca, doza, uygulama ile doğum arasındaki zamana ve fetal olgunluğa bağlıdır. [[K7 s. 1607]] Prematüre yenidoğanlar en duyarlı gruptur. [[K7 s. 1607]] Opioidler annede solunumu baskılayabilir, bulantı ve kusmaya yol açabilir ve mide boşalmasını geciktirebilir. [[K7 s. 1607]]</p></article></div>
<div class="note plain"><b>Zaman penceresini okuyun.</b> Meperidin için belirtilen süre anne ve fetüste solunum depresyonunun zirvesini, fentanil için belirtilen başlangıç süresi ise analjezinin ortaya çıkışını anlatır. [[K7 s. 1607–1608]] Fentanil verilen annede ağrının geri dönmesi solunum depresyonunun geçtiği anlamına gelmez. [[K7 s. 1608]]</div>
<h3>Opioid seçimi</h3><dl class="kl18a-doz">
<dt>Meperidin (petidin)</dt><dd>Sık kullanılan bu opioid intravenöz 10–25 mg veya intramüsküler 25–50 mg verilebilir, toplam doz genellikle 100 mg’a kadardır. [[K7 s. 1607]]</dd>
<dt>Fentanil</dt><dd>Doğum analjezisinde intravenöz 25–100 mikrogram/saat uygulama da kullanılmıştır. [[K7 s. 1608]] Daha düşük dozlarda yenidoğanda solunum depresyonu az olabilir veya görülmeyebilir ve Apgar puanlarının etkilenmediği bildirilmiştir. [[K7 s. 1608]]</dd>
<dt>Remifentanil</dt><dd>Çok kısa etkili bu opioidin doğum analjezisinde kullanımını destekleyen geniş bir kanıt birikimi vardır. [[K7 s. 1608]] Analjezisi diğer parenteral opioidler veya inhalasyon seçenekleri kadar güçlü ya da daha güçlü olabilir, ancak nöroaksiyel analjezi düzeyine ulaşmaz. [[K7 s. 1608]] Hasta kontrollü uygulamada sık kullanılan ayar 40 mikrogram bolus ve 2 dakika kilit süresidir, dikkatli bire bir hasta izlemi zorunludur. [[K7 s. 1608]]</dd>
<dt>Butorfanol ve nalbufin</dt><dd>Karma agonist–antagonistlerden butorfanol 1–2 mg, nalbufin 10–20 mg intravenöz veya intramüsküler uygulanabilir. [[K7 s. 1608]] İkisi de etkilidir, birikici solunum depresyonu çok azdır veya görülmez, ancak tekrarlanan dozlar aşırı sedasyon yapabilir. [[K7 s. 1608]]</dd></dl>
<h3>Yardımcı ilaçlar ve inhalasyon</h3><dl class="kl18a-doz">
<dt>Prometazin ve hidroksizin</dt><dd>Prometazin 25–50 mg veya hidroksizin 50–100 mg intramüsküler olarak tek başına ya da opioidle birlikte kullanılabilir. [[K7 s. 1608]] İkisi de anksiyeteyi, opioid gereksinimini ve bulantı sıklığını azaltır, neonatal depresyona belirgin katkı yapmaz. [[K7 s. 1608]] Hidroksizinin intramüsküler enjeksiyonu ağrılıdır. [[K7 s. 1608]]</dd>
<dt>Nonsteroid antiinflamatuvarlar</dt><dd>Ketorolak gibi ilaçlar uterus kasılmalarını baskıladığı ve fetal duktus arteriozusun kapanmasını kolaylaştırdığı için antepartum tedavide önerilmez. [[K7 s. 1608]]</dd>
<dt>Benzodiazepinler</dt><dd>Sağlıklı term gebede nöroaksiyel bloğun analjezisini desteklemek için intravenöz midazolam (en çok 2 mg), düşük doz intravenöz fentanille (en çok 100 mikrogram) birlikte verilebilir. [[K7 s. 1608]] Bu dozlarda maternal amnezi gözlenmemiştir, daha uzun etkili diazepamın kronik kullanımı ise fetal depresyonla ilişkilendirilmiştir. [[K7 s. 1608]]</dd>
<dt>Ketamin</dt><dd>İntravenöz 10–15 mg ile bilinç kaybı olmadan 2–5 dakikada iyi analjezi sağlanabilir. [[K7 s. 1608]] Büyük boluslar (&gt;1 mg/kg) hipertonik uterus kontraksiyonlarıyla ilişkili olabilir. [[K7 s. 1608]] Bu nedenle düşük doz uygulama ile büyük bolusların uterus üzerindeki olası etkisi birbirinden ayrılmalıdır. [[K7 s. 1608]] Düşük doz en çok doğumdan hemen önce veya rejyonal anesteziye yardımcı olarak yararlıdır. [[K7 s. 1608–1609]]</dd>
<dt>Azot protoksit ve oksijen</dt><dd>Hafif doğum ağrısında bu karışımın inhalasyonu yaygın kullanılır. [[K7 s. 1609]] Azot protoksitin uterin kan akımı ve kontraksiyonlar üzerindeki etkisi çok azdır. [[K7 s. 1609]]</dd></dl></section>
<section class="wrap blk ders-sec" id="kl18a-blok"><h2>İkinci evrede perine anestezisi</h2>
<p class="intro">Diğer yöntemler kullanılmadığında veya yetersiz kaldığında pudendal blok, ikinci evrede perine anestezisi sağlamak üzere sıklıkla perineye lokal anestezik infiltrasyonuyla birleştirilir. [[K7 s. 1609]]</p>
${kl18aSekil('pudendal','İskial spinanın altında bağ, iğne ve kılavuz')}
<ul><li><b>Yerleşim.</b> Koback iğnesi veya Iowa trompeti adı verilen kılavuzla her iki tarafta transvajinal yaklaşım uygulanır. [[K7 s. 1609]]</li>
<li><b>Enjeksiyon.</b> Bağ geçildikten ve aspirasyon negatif bulunduktan sonra 10 mL %1 lidokain ya da %2 kloroprokain enjekte edilir. [[K7 s. 1609]]</li>
<li><b>Olası komplikasyonlar.</b> İntravasküler enjeksiyon, retroperitoneal hematom, retropsoas veya subgluteal apse gelişebilir. [[K7 s. 1609]]</li></ul>
<p>İkinci evrede hedefi adlandırın. Pudendal blok perine duyusunu taşıyan sinire yöneliktir ve perine infiltrasyonu ile tamamlanabilir. [[K7 s. 1606–1609]]</p>
<p><b>Paraservikal pleksus bloğu neden terk edildi?</b> Fetal bradikardi oranı görece yüksektir. [[K7 s. 1609]] Enjeksiyon yerinin uterin artere yakınlığı arterde vazokonstriksiyona, uteroplasental yetersizliğe ve fetal kanda lokal anestezik düzeyinin artmasına yol açabilir. [[K7 s. 1609]]</p></section>
<section class="wrap blk ders-sec" id="kl18a-baglanti"><h2>Bölümün ana kavramları doğum planını nasıl değiştirir?</h2>
<p class="intro">Sürekli lomber epidural, ilk evreden doğuma kadar farklı gereksinimleri karşılayabildiği için en yaygın kullanılan ve en çok yönlü tekniktir. [[K7 s. 1601]]</p>
${kl18aSekil('secim','Klinik duruma göre nöroaksiyel seçeneği inceleyin','Lomber sagittal kesit ve blok–zaman eğrileri şematiktir; sezaryende epidural doz 5 mL’lik parçalarla verilir. [[K7 s. 1601–1602]]')}
${kl18aSekil('kse_res','Kombine spinal–epidural (KSE) · İğne içinden iğne tekniği','Solda omur gövdeleri, sağda cilt görülüyor. Kesit, epidural kateter yerleştirilmeden önceki aşamayı gösteriyor. [[K7 s. 1622–1623]]')}
<ul><li><b><a href="#/dersler/klinik/18b">Doğum analjezisi</a>.</b> Epiduralde lokal anestezikle opioidin birlikte verilmesi, her birini tek başına kullanmaya göre ilaç gereksinimini belirgin azaltır. [[K7 s. 1600]] Seyreltik karışımla epidural analjezi operatif doğum oranını artırmaz, eylemin ilerlemesine etkisi azdır veya yoktur. [[K7 s. 1601]]</li>
<li><b>Yerleşim ve hipotansiyon.</b> Aspirasyonda kan veya beyin omurilik sıvısı gelmemesi, epidural iğne ya da kateterin damar içinde veya intratekal olmasını dışlamaz. [[K7 s. 1601]] Rejyonal tekniklerde hipotansiyon sıktır, fetüsü korumak için intravenöz fenilefrin bolusları (40–120 mikrogram), ek oksijen, uterusun sola kaydırılması ve intravenöz sıvı bolusu kullanılabilir. [[K7 s. 1601]]</li>
<li><b><a href="#/dersler/klinik/18c">Sezaryen anestezisi</a>.</b> Daha az hemodinamik dalgalanma, derlenmede analjezinin daha yavaş çözülmesi ve daha düşük maternal mortalite nedeniyle spinal veya epidural anestezi genel anesteziye tercih edilir. [[K7 s. 1601]] Spinalde düşük lokal anestezik dozu ciddi sistemik toksisite riskini önler. [[K7 s. 1601]] Epiduralde sistemik toksisite riski, eylemde seyreltik solüsyonu yavaş vererek, sezaryende ise toplam dozu 5 mL’lik parçalara bölerek azaltılır. [[K7 s. 1601–1602]]</li>
<li><b><a href="#/dersler/klinik/18d">Anne kanaması</a>.</b> Maternal morbiditenin sık nedenlerinden olan kanama, doğum öncesinde plasenta previa, plasenta dekolmanı veya uterus rüptürüne bağlı olabilir. [[K7 s. 1602]] Doğum sonrasında uterus atonisi, plasenta retansiyonu, obstetrik yırtıklar, uterus inversiyonu ve doğumdan önce tokolitik kullanımı sık nedenler arasındadır. [[K7 s. 1602]]</li>
<li><b><a href="#/dersler/klinik/18e">Fetal izlem ve yenidoğan</a>.</b> Doğum sırasında intrauterin asfiksi neonatal depresyonun en sık nedenidir. [[K7 s. 1602]] Eylem boyunca sürekli fetal kalp hızı izleminin yararı tartışmalıdır, ancak klinik yönetime rehberlik etmek için başka fetal gözetim yöntemleriyle birlikte rutin kullanılır. [[K7 s. 1602]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl18a-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl18a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl18a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl18a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl18a-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><b>Açılış sorusu</b><p>Doğum eyleminin erken döneminde rejyonal analjezi uygulanamayan bir gebeyi değerlendirmeniz isteniyor. Hangi bilgileri toplar, analjezi seçeneklerini nasıl tartışırsınız? Perine ağrısı başladığında yaklaşımınız nasıl değişir?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Öykü, yaşam bulguları, hava yolu, sırt muayenesi ve beden kitle indeksini değerlendirin, son öğünün zamanından bağımsız olarak aspirasyon riskini hesaba katın. [[K7 s. 1605]]</li>
<li>Evreye göre beklenen ağrıyı açıklayın, odaklanma ve kontrollü solunumun yanı sıra hafif ağrıda azot protoksit–oksijen seçeneğini tartışın. [[K7 s. 1606–1609]]</li>
<li>Parenteral ilaç seçimini doğuma kalan süre, fetal olgunluk ve anne ile yenidoğanda solunum depresyonuyla ilişkilendirin. [[K7 s. 1607–1608]] Remifentanil seçilirse bire bir izlem gerekir. [[K7 s. 1608]]</li>
<li>İkinci evrede ağrıya perine dokularının gerilmesi eklenir, diğer yöntemlerin yetersiz kaldığı durumda pudendal blok ve perine infiltrasyonunu tartışın. [[K7 s. 1606–1609]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Birinci evrede uterovajinal ve inferior hipogastrik pleksuslardan omuriliğe giden yolu çizin, ikinci evrede pudendal sinirin S2–S4 katkısını ekleyin. [[K7 s. 1606]]</div>
<div class="note plain"><b>Ek sorular</b><ul><li>Meperidini intravenöz veya intramüsküler verdiğinizde en belirgin solunum depresyonunu ne zaman beklersiniz? [[K7 s. 1607]]</li><li>Paraservikal blokta fetal bradikardiyi hangi mekanizma açıklayabilir? [[K7 s. 1609]]</li><li>Remifentanil pompasında bolusu ve kilit süresini nasıl tarif edersiniz? [[K7 s. 1608]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="kl18a-ozet"><h2>Özet</h2><ul class="ozet">
<li>Ağır obstetrik morbiditede kanama ve preeklampsi öne çıkar. [[K7 s. 1603–1604]]</li>
<li>Gebede son oral alım zamanı aspirasyon riskini ortadan kaldırmaz. [[K7 s. 1605]]</li>
<li>İlk evrenin visseral ağrısına ikinci evrede pudendal sinirle taşınan perine ağrısı eklenir. [[K7 s. 1606]]</li>
<li>Parenteral analjezi seçiminde ilacın plasentayı geçişi, doğuma kalan süre ve maternal solunum depresyonu birlikte değerlendirilir. [[K7 s. 1607–1608]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="18a"></div>
<div class="ders-gec"><a href="#/dersler/klinik/17b">← Total kalça ve diz artroplastisi, üst ekstremite ve kan koruma (Yehova şahidi)</a><a href="#/dersler/klinik/18b">Sonraki: Doğumda nöroaksiyel analjezi: epidural, KSE ve komplikasyonlar →</a></div></section>`
};
