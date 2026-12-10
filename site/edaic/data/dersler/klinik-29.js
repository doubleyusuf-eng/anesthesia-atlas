VERI.sorular = VERI.sorular || {};
VERI.sorular['kl29-1'] = {
  no: 1, kok: 'Güvenlik çalışmalarından hangi sonuçlar çıkarılabilir?', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 2550–2552]]',
  onermeler: [
    { t: 'Ulusal Halotan Çalışması halotan hepatiti tartışmasını sonuçlandırmıştır.', d: false, n: 'Karşılaştırma halotanın o dönemdeki alternatiflerine göre güvenli olduğunu gösterdi, ancak özgül hepatit sorusu açık kaldı. [[K7 s. 2550]]' },
    { t: 'Spinal anestezi serisinde ağır ve kalıcı nörolojik sekel gelişen hastada spinal menenjiyom saptanmıştır.', d: true, n: 'Bu hastanın menenjiyomu spinal anesteziden önce tanınmamıştı. [[K7 s. 2550]]' },
    { t: 'Temel izlem standartları ekshale gazda karbondioksitin saptanmasını kapsıyordu.', d: true, n: 'ASA standartlarında genel anestezi sırasında solukla çıkan gazda karbondioksitin aranması yer alıyordu. [[K7 s. 2550]]' },
    { t: 'Deming’in yaklaşımında hatayı azaltmanın başlıca yolu çalışanı daha sıkı denetlemektir.', d: false, n: 'Deming’in yaklaşımı, hataya zemin hazırlayan işleyişi değiştirmeyi hedefler. [[K7 s. 2552]]' },
    { t: 'Bir sistem aksadığında kök neden incelemesinin tek bir açıklamaya ulaşması beklenir.', d: false, n: 'Başarısızlığa çoğu kez birden çok etken birlikte katkıda bulunur. [[K7 s. 2552]]' },
  ],
};
VERI.sorular['kl29-2'] = {
  no: 2, kok: 'Girişim öncesi doğrulama ve ekip iletişimi', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 2552–2557]]',
  onermeler: [
    { t: 'Evrensel protokol, girişim için gereken görüntülerin hazır olduğunu da doğrular.', d: true, n: 'Ekip, gerekli donanım ile görüntülerin kullanılabilirliğini işlem öncesinde kontrol eder. [[K7 s. 2552]]' },
    { t: 'Kitaptaki santral kateter demetinde cilt hazırlığı için povidon iyot tercih edilir.', d: false, n: 'Çalışmalarda bildirilen demette giriş yeri klorheksidinle hazırlanmıştır. [[K7 s. 2552]]' },
    { t: 'Kitaptaki örnekte ikinci blok için pozisyon değişince yeniden duraklama yapılır.', d: true, n: 'Virginia Commonwealth University formunda ek duraklamayı kaydetmek için yer ayrılmıştır. [[K7 s. 2554–2555]]' },
    { t: 'Kontrol listesini kaydeden hekim dışı ekip üyesi listeye uyulmasını isteyebilir.', d: true, n: 'Kayıt görevini üstlenen kişi, listenin uygulanmasını sağlama yetkisini de taşır. [[K7 s. 2557]]' },
    { t: 'Planlanan ameliyatın eksiksiz bildirilmesi uygun bölgesel anestezinin seçimine yardım eder.', d: true, n: 'Ameliyat kaydı hem hemşirenin alet hazırlığını hem de bölgesel anestezi planını yönlendirir. [[K7 s. 2557]]' },
  ],
};
VERI.sorular['kl29-3'] = {
  no: 3, kok: 'Kalite ölçümü ve sürekli iyileştirme', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 2558–2559]]',
  onermeler: [
    { t: 'Kolorektal cerrahiden sonra derlenme ünitesindeki sıcaklık, anestezi kalitesini doğrudan belirleyen uzlaşı ölçütüdür.', d: false, n: 'Kitap bu sıcaklığı izlenen dolaylı göstergeler arasında sayar. [[K7 s. 2558]]' },
    { t: 'Elektronik anestezi kayıtları, geçerli istatistikler için gereken verilerin birleştirilmesini kolaylaştırır.', d: true, n: 'Yeterli miktarda verinin toplanması elektronik kayıt ve anestezi bilgi yönetim sistemlerinin yaygın kullanımına bağlıdır. [[K7 s. 2558]]' },
    { t: 'PDSA projesinde hedefe yaklaşmanın nasıl ölçüleceği planlama sırasında belirlenir.', d: true, n: 'Başarıyı değerlendirme yöntemi hedefle birlikte tanımlanır. [[K7 s. 2559]]' },
    { t: 'PDSA’da değişikliği uygulama basamağını sonuçları inceleme izler.', d: true, n: 'Ekip uygulama sonuçlarını inceler ve sonraki düzenlemeye bu bulgularla karar verir. [[K7 s. 2559]]' },
    { t: 'Kitap, Altı Sigma eğitimini PDSA’ya başlamanın önkoşulu olarak tanımlar.', d: false, n: 'Altı Sigma daha özel eğitim gerektirirken PDSA özel eğitim gerektirmeden uygulanabilir. [[K7 s. 2559]]' },
  ],
};

// Her seçimin kaynaklı açıklaması hem şekilde hem de açılır okuma listesinde kullanılabilir.
const KL29_SEKIL = {
  kanit: [
    ['Spinal anestezi', 'Birleşik Krallık’ta spinal anesteziden sonra iki hastada parapleji gelişmesi, tekniğin kullanımını neredeyse sona erdirdi. [[K7 s. 2550]] Dripps ve Vandam, Kuzey Amerika’da aynı kararın verilmesinden önce spinal anestezi uygulanan geniş bir hasta grubunda ağır nörolojik sekellerin ne sıklıkta görüldüğünü inceledi. [[K7 s. 2550]]'],
    ['Halotan', 'Halotan 1954’te klinik kullanıma girince karaciğer hasarı riskini artırıp artırmadığı soruldu. [[K7 s. 2550]] Ulusal Halotan Çalışması, sonuç araştırması terimi yaygınlaşmadan önce halotan alan hastaların sonuçlarını o sırada kullanılabilen diğer ajanları alanların sonuçlarıyla karşılaştırdı. [[K7 s. 2550]]'],
    ['Temel izlem', 'Genel anestezide ekshale gazda karbondioksit aranmasını da içeren izlem standartlarının benimsenmesi, ventilasyonla ilgili aksiliklere bağlı beyin hasarı veya ölüm görülen hasta sayısında azalmayla ilişkiliydi. [[K7 s. 2550]]'],
  ],
  sistem: [
    ['Çalışan', 'Bir hata görüldüğünde ilk tepki, çalışana yeniden eğitim vermek, ondan daha iyi performans istemek veya yönetsel denetimi artırmak olabilir. [[K7 s. 2552]] Bu bakış, hatayı kişinin başarısızlığı olarak açıklar. [[K7 s. 2552]]'],
    ['Süreç', 'Aynı olayı sistem açısından incelerken, işin yürütülme biçiminde hataya fırsat veren etkenler birlikte aranır. [[K7 s. 2552]] Süreci değiştirerek istenmeyen uygulama farklılıklarını azaltmak, rastlantısal hataları daha az olası kılar. [[K7 s. 2549]]'],
  ],
  protokol: [
    ['İnvaziv işlem', 'İşlem öncesinde ekip hastayı, yapılacak işlemi, uygulama bölgesini ve işlemi yapacak hekimi birlikte doğrular. [[K7 s. 2552]] Bilgilendirilmiş onamın alındığını, gereken donanım ile görüntülerin hazır olduğunu kontrol eder. [[K7 s. 2552]]'],
    ['İkinci blok', 'Virginia Commonwealth University Sağlık Sisteminde her bölgesel anestezi girişiminden önce bir doğrulama duraklaması yapılır. [[K7 s. 2554]] İkinci blok için hastanın pozisyonu değiştiğinde ekip yeniden durur ve bu doğrulamayı ayrıca kaydeder. [[K7 s. 2554–2555]]'],
    ['Santral kateter', 'Her santral venöz kateter takılmadan önce kontrol listesi kullanılması zorunlu olduğunda, enfeksiyonu önleme demetindeki uygulamaların tek tek atlanma olasılığı azalır. [[K7 s. 2552–2553]]'],
  ],
  iletisim: [
    ['Protamin', 'Kalp ameliyatında ekstrakorporeal perfüzyon sonlandırıldıktan sonra anestezist protamin infüzyonuna başladığını cerrahın ve perfüzyonistin açıkça duyacağı biçimde bildirir. [[K7 s. 2557]] Bu uyarı, cerrahın ameliyat sahasındaki kan için pompa aspiratörünü kullanmasını ve perfüzyonistin ek heparin verilmeden ekstrakorporeal perfüzyonu yeniden başlatmasını önlemeye yardım eder. [[K7 s. 2557]]'],
    ['Ameliyat kaydı', 'Cerrah planladığı ameliyatı doğru ve eksiksiz bildirdiğinde ameliyathane hemşireleri o işleme uygun aletleri hazırlayabilir. [[K7 s. 2557]] Aynı kaydın doğru olması, yapılacak bölgesel anestezinin de ameliyatla uyumlu olmasına yardım eder. [[K7 s. 2557]]'],
    ['Güvenlik kaygısı', 'İyi işleyen ekipte kıdem farkı bir güvenlik kaygısını dile getirmeye engel olmaz. [[K7 s. 2557]] Hastaya zarar gelmesini önlemek için her ekip üyesi işleyişi durdurma yetkisine sahiptir ve bunu gerektiğinde kendi sorumluluğu olarak görür. [[K7 s. 2557]]'],
  ],
  olcum: [
    ['Cerrahi sonuç', 'Cerrahi alan enfeksiyonlarının çok seyrek görülmesi cerrahi bakım kalitesi için kabul gören göstergelerdendir. [[K7 s. 2558]] Perioperatif ölüm sıklığının çok düşük olması da aynı amaçla kullanılan bir sonuç ölçütüdür. [[K7 s. 2558]]'],
    ['Antibiyotik', 'Ameliyat öncesinde hangi antibiyotiğin seçildiği ve ne zaman verildiği kayıtlardan izlenebilir. [[K7 s. 2558]] Kuruluşlar bu iki bilgiyi anestezi bakımının kalitesini değerlendirmede dolaylı gösterge olarak kullanmıştır. [[K7 s. 2558]]'],
    ['Sıcaklık', 'Kolorektal cerrahi geçiren hastanın anestezi sonrası bakım ünitesindeki vücut sıcaklığı da izlenen dolaylı göstergelerden biridir. [[K7 s. 2558]]'],
  ],
  bildirim: [
    ['2006', 'Medicare ve Medicaid Hizmetleri Merkezleri, performansa dayalı ödeme programını başlattı. [[K7 s. 2558]] Bu aşamada prim, sağlık çalışanının kalite ölçütlerini bildirmesine bağlıydı. [[K7 s. 2558]]'],
    ['2013', 'Kitabın aktardığına göre tüm anestezistler, ağrı hekimleri ve sertifikalı kayıtlı anestezi hemşireleri Medicare kalite ölçütlerini bildirmekle yükümlü oldu. [[K7 s. 2558]]'],
    ['2015', 'Kitap bu tarihten itibaren kalite ölçütlerini bildirenlere prim ödenmediğini aktarır. [[K7 s. 2558]] Anlatılan dönemde bildirim yapmayanlar için uygulanan kesinti %0,5 idi. [[K7 s. 2558]]'],
  ],
  pdsa: [
    ['Planla', 'Değişiklikle neyi başarmak istediğinizi ve ekibin bu hedefe yaklaştığını nasıl ölçeceğinizi baştan tanımlayın. [[K7 s. 2559]] Yöntemin adı ne olursa olsun, başarı için uygun planlama gerekir. [[K7 s. 2559]]'],
    ['Uygula', 'Grubun sürekli plan yaparak uygulamayı ertelemesi ilerlemeyi engeller. [[K7 s. 2559]] Planlanan değişikliği bakım sürecinde uygulayın. [[K7 s. 2559]]'],
    ['İncele', 'Değişikliği yaptıktan sonra elde edilen sonuçları inceleyin. [[K7 s. 2559]] Başlangıçta hedefe ulaşmayı nasıl ölçeceğinizi tanımlamış olmanız, bu sonuçları değerlendirmeye olanak verir. [[K7 s. 2559]]'],
    ['Harekete geç', 'Sonuçları kullanarak mevcut iyileştirme planının nasıl geliştirileceğine karar verin. [[K7 s. 2559]] Güncellenen plan sonraki çevrimin başlangıcıdır. [[K7 s. 2559]]'],
    ['Çevrim durursa', 'Sürekli iyileştirmede sonuç alındıktan sonra da çevrim sürdürülür, çünkü çevrimler kesildiğinde performans zamanla geriler. [[K7 s. 2559]]'],
  ],
};

function kl29Sekil(id, baslik) {
  const secimler = KL29_SEKIL[id];
  return `<figure class="viz kl29-sekil"><h3>${baslik}</h3><div data-viz="kl29_${id}"></div><p class="viz-cap">${secimler[0][1]}</p>
  <details><summary>Tüm açıklamaları oku</summary><dl>${secimler.map(([ad, metin]) => `<dt>${ad}</dt><dd>${metin}</dd>`).join('')}</dl></details></figure>`;
}

SAYFALAR['dersler/klinik/29'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 29', baslik: 'Hasta güvenliği, kalite ve performans iyileştirme',
  lede: 'İkinci sinir bloğu için hastanın pozisyonu değiştiğinde ekip neden yeniden durur? Bir güvenlik uygulamasının işe yaradığını nasıl ölçersiniz?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${Object.entries({kanit:'Güvenlik kanıtları',sistem:'Sistem hataları',protokol:'Kontrol listeleri',iletisim:'Ekip iletişimi',olcum:'Kalite ölçütleri',pdsa:'PDSA',p1:'Part I',p2:'Part II',ozet:'Özet'}).map(([id,ad]) => `<button type="button" data-scroll="kl29-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl29-kanit"><h2>Bir güvenlik kaygısı nasıl araştırılır?</h2>
<p class="intro">Bakımın güvenliğini değerlendiren ilk çalışmaların bir kısmı, anestezinin uygulanmasını ve sonrasında hastanın başına gelenleri inceledi. [[K7 s. 2550]]</p>
${kl29Sekil('kanit','Gözlemden hangi sonuç çıkar?')}
<div class="card"><h3>Vaka kartı · Spinal anesteziden sonra nörolojik sekel</h3>
<p>Dripps ve Vandam’ın izlediği 10.098 hastadan yalnız birinde ağır, uzun süreli nörolojik sekel gelişti. [[K7 s. 2550]] Bu hastada önceden tanınmamış bir spinal menenjiyom bulundu. [[K7 s. 2550]] Serinin sonuçları, spinal anestezinin Kuzey Amerika’da terk edilmesini önlemeye yardım etti. [[K7 s. 2550]]</p></div>
<p>Ulusal Halotan Çalışması’nda halotan dönemin alternatiflerine göre oldukça güvenli bulundu. [[K7 s. 2550]] Buna karşılık çalışmanın sonuçları, halotana özgü bir hepatitin gerçekten var olup olmadığı sorusunu çözmeye yetmedi. [[K7 s. 2550]]</p>
<p>1980’lerde zorunlu klinik güvenlik kılavuzlarını benimseyen ilk uzmanlık alanı olarak anesteziyoloji tanındı. [[K7 s. 2549–2550]] Amerikan Anestezistler Derneğinin (ASA) hekimlerin nasıl çalışacağını belirlemesi başlangıçta tartışma yarattı. [[K7 s. 2550]] Standartların kabulünden sonra ABD’de anestezistlerin mesleki sorumluluk sigortası maliyeti de düştü. [[K7 s. 2550]]</p>
<p><a href="#/dersler/fizik/11a">Kapnografinin ölçüm ilkesi →</a></p>
<h3>Tek bir çalışmadan sürekli güvenlik çalışmasına</h3>
<ul><li><b>ASA ve APSF.</b> ASA başkanı Ellison Pierce 1984’te Hasta Güvenliği ve Risk Yönetimi Komitesini kurdu. [[K7 s. 2550]] Yine onun kurduğu Anestezi Hasta Güvenliği Vakfı (APSF), 2021’de 35. yılını kutladı. [[K7 s. 2550]] Vakıf hem hastalar hem de çalışanlar için anestezi ve perioperatif bakım güvenliğini geliştirmeye çalışır. [[K7 s. 2550]]</li>
<li><b>Klinikte süreklilik.</b> ASA kılavuzlar, görüş belgeleri, öneriler ve uygulama ölçütleriyle klinisyene yol gösterir. [[K7 s. 2550]] Pierce’a göre güvenlik sürekli bir gereksinimdir ve araştırma, eğitim ve işyerindeki günlük uygulamayla sürdürülür. [[K7 s. 2550–2551]]</li>
<li><b>Uzmanlık alanları arasında.</b> ABD Ulusal Bilimler Akademisinin Tıp Enstitüsü (IOM), 1999 tarihli <i>To Err Is Human</i> raporunda güvenlik verilerini bir araya getirerek bakımın nerelerde iyileştirilebileceğini gösterdi. [[K7 s. 2551]] Ardından <i>Crossing the Quality Chasm</i> raporu, gereksiz uygulama farklılıklarının kaliteyi ve güvenliği nasıl azalttığını inceledi. [[K7 s. 2551]]</li>
<li><b>Bakım modelleri.</b> Sağlık Hizmetlerini İyileştirme Enstitüsü (IHI), değişim isteğini güçlendirir, hastalar ve sağlık çalışanlarıyla yeni bakım modelleri belirleyip sınar, etkili yeniliklerin ve iyi uygulamaların yaygınlaşmasını destekler. [[K7 s. 2551]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl29-sistem"><h2>Bir hata tekrarlanıyorsa neyi değiştirmeli?</h2>
<p class="intro">Kalite ve güvenlik, aynı işin tutarlı yapılması ve süreçteki gereksiz değişkenliğin azaltılmasıyla yakından ilişkilidir. [[K7 s. 2549]]</p>
${kl29Sekil('sistem','Aynı hataya iki bakış')}
<p>Walter Shewhart ve çalışma arkadaşı W. Edwards Deming, sanayide süreç güvenilirliğini geliştirmek için istatistik ve kontrol grafiklerinin kullanımını yaygınlaştırdı. [[K7 s. 2551]] Tıptaki kalite ve güvenlik çalışmalarının kökeni bu yaklaşıma dayanır. [[K7 s. 2551]]</p>
<ul><li><b>Üretimde.</b> Bir süreçte hata oranı düşünce kusurlu ürün sayısı ve ürünleri tek tek denetleme gereksinimi azalır. [[K7 s. 2551]] Müşterinin hem üründen hem de üreticiden memnuniyeti artar. [[K7 s. 2551]]</li>
<li><b>Klinikte.</b> Profilaktik antibiyotiğin zamanında ve doğru verilmesi, cerrahinin veya bölgesel bloğun doğru tarafta ve doğru yerde yapılması aynı ilkenin örnekleridir. [[K7 s. 2551–2552]] Bu süreçlerde hataları azaltmak önlenebilir hasta zararını azaltır, hatanın yol açtığı ek maliyeti ortadan kaldırır ve bakım kalitesini artırır. [[K7 s. 2552]]</li></ul>
<p>Kök neden analizi adı tek bir neden düşündürse de sistemin aksamasında genellikle birkaç etken birlikte rol oynar. [[K7 s. 2552]] Arthur Jones’un dile getirdiği ve Paul Batalden’in yaygınlaştırdığı görüşe göre, kazalar da bir kuruluşun mevcut işleyişinin ürettiği sonuçlar arasındadır. [[K7 s. 2552]]</p></section>

<section class="wrap blk ders-sec" id="kl29-protokol"><h2>Girişime başlamadan ekip neyi doğrular?</h2>
<p class="intro">Evrensel protokol, invaziv girişim öncesindeki kritik doğrulamaları işin olağan akışına yerleştiren bir sistem değişikliğidir. [[K7 s. 2552]]</p>
${kl29Sekil('protokol','İşlemi seçin, gereken doğrulamayı görün')}
<figure class="viz kl29-sekil"><h3>Bölgesel anestezi öncesi zaman aşımı duraklaması</h3><div data-viz="kl29_duraklama_resim"></div><p class="viz-cap">Doğru hasta, işaretli bölge, dokunulmamış tepsi ve kontrol listesi. [[K7 s. 2552]][[K7 s. 2554–2557]]</p></figure>
<p>Profilaktik antibiyotik gerekiyorsa ekip doğru ilacın doğru zamanda verildiğini de doğrular. [[K7 s. 2552]] Atul Gawande’nin geniş okur kitlesine tanıttığı standart kontrol listesi bir bilişsel yardımcıdır. [[K7 s. 2552]] Liste, işlem öncesi duraklamada hangi konuların ekipçe dile getirileceğini belirler. [[K7 s. 2552]]</p>
<p>İkinci blok için pozisyon değiştirme gereksinimi en sık alt ekstremite cerrahisinde ortaya çıkar. [[K7 s. 2555]] Kitaptaki kurum iki duraklamayı aynı forma kaydeder ve kullanım kolaylığı için listeyi anestezi onam belgesinin arkasına basar. [[K7 s. 2554–2555]]</p>
<h3>Santral venöz kateter için enfeksiyonu önleme demeti</h3>
<ul><li><b>Eller.</b> Kateteri yerleştiren kişi ellerini yeterince temizler ve dezenfekte eder. [[K7 s. 2552]]</li>
<li><b>Bariyerler.</b> Uygulayıcı cerrahi bone ve maske takar, steril önlük ve steril eldiven giyer. [[K7 s. 2552]]</li>
<li><b>Cilt hazırlığı.</b> Giriş yerinin antisepsisinde çalışmalarda kullanılan ajan povidon iyot yerine klorheksidindir. [[K7 s. 2552]]</li>
<li><b>Örtü.</b> Steril alanı işlem boyunca koruyacak genişlikte steril örtüler kullanılır. [[K7 s. 2552]]</li></ul>
<figure class="viz kl29-sekil"><h3>Santral venöz kateter enfeksiyon önleme demeti</h3><div data-viz="kl29_kateter_resim"></div><p class="viz-cap">El hijyeni, tam steril bariyer ve klorheksidin hazırlığı. [[K7 s. 2552–2553]]</p></figure>
<p>Çalışmalarda bu uygulamalarla kateter ilişkili kan dolaşımı enfeksiyonlarının sıklığının azaltılabildiği gösterilmiştir. [[K7 s. 2552]] Virginia Commonwealth University örneğindeki zorunlu form, o sırada anestezi ve cerrahi uygulanmayan hastalara kateter yerleştirilirken kullanılır. [[K7 s. 2556]] Anestezi bilgi yönetim sisteminde santral kateterler için benzer bir elektronik belge yer alır. [[K7 s. 2556–2557]]</p></section>

<section class="wrap blk ders-sec" id="kl29-iletisim"><h2>Hangi bilgi kime ulaşmalı?</h2>
<p class="intro">Kontrol listesinin doğru kullanımı hekimi ekiple konuşmaya yöneltir ve her üyenin hasta güvenliği ile cerrahi sonuçta payı olduğunu hatırlatır. [[K7 s. 2557]]</p>
${kl29Sekil('iletisim','Bir ekip durumunu seçin')}
<figure class="viz kl29-sekil"><h3>Kardiyopulmoner baypasta protamin ve pompa aspiratörü</h3><div data-viz="kl29_cpb_resim"></div><p class="viz-cap">Protamin infüzyonundan önce pompa aspiratörünün durdurulması ekip iletişimine bağlıdır. [[K7 s. 2557]]</p></figure>
<p>Yazarlar, hem protamin hem de ameliyat kaydı örneğini bu bilgilerin aktarılmaması sonucunda zarar gören hastaları bildikleri için seçmiştir. [[K7 s. 2557]]</p>
<p>İyi iletişim ekipte hataları önler, kaliteyi artırır ve çalışma ortamından duyulan memnuniyeti yükseltir. [[K7 s. 2557]] Liste sonucunu kaydeden kişi çoğunlukla hekim değildir ve görevi, listeye uyulmasını sağlama yetkisini de içerir. [[K7 s. 2557]]</p>
<p>Kötü işleyen ve otoriteye aşırı boyun eğilen ekiplerde çalışanlar görüşlerine değer verilmediğini düşünebilir, bir güvenlik kaygısını dile getirirlerse olumsuz karşılık görmekten çekinebilir. [[K7 s. 2557]] Toyota’daki uygulamada, bir sorundan şüphelenen herhangi bir çalışan üretim hattını durdurabilir. [[K7 s. 2557]]</p></section>

<section class="wrap blk ders-sec" id="kl29-olcum"><h2>Ölçülen değer hangi soruyu yanıtlar?</h2>
<p class="intro">Cerrahi bakım için kabul gören sonuç göstergeleri vardır, ancak kitabın yayımlandığı dönemde anestezi bakımının kalitesini en iyi hangi ölçümlerin göstereceği konusunda uzlaşı yoktu. [[K7 s. 2558]]</p>
${kl29Sekil('olcum','Sonuç ölçütünü dolaylı göstergeden ayırın')}
<h3>ABD’de kalite bildirimi · Kitapta anlatılan dönem</h3>
<p>Hekim Kalite Bildirim Sistemi (PQRS), uygun sağlık çalışanları ile uygulama gruplarının bakım kalitesi verilerini ABD Medicare programına bildirmesini teşvik ediyordu. [[K7 s. 2558]]</p>
${kl29Sekil('bildirim','Yılı seçin: prim, bildirim yükümlülüğü ve kesinti')}
<div class="note plain"><b>Atlas notu.</b> Kitap bildirmeyenlere uygulanan kesintiyi %0,5 olarak verir; CMS’in uyguladığı kesinti 2015’te %1,5, 2016’dan itibaren %2 idi. PQRS 2017’de yerini MIPS (Merit-based Incentive Payment System) programına bıraktı.</div>
<h3>Bir hekimin sonuçları neyle karşılaştırılır?</h3>
<p>ASA, 2009’da Anestezi Kalite Enstitüsünü (AQI) iyileştirme programlarında kullanılabilecek geçerli anestezi bakım göstergeleri geliştirmek ve toplamakla görevlendirdi. [[K7 s. 2558]] ASA’nın destekleyip finanse ettiği enstitü, hekimlerin ve uygulama gruplarının performanslarını on milyonlarca anestezi uygulamasını içeren ulusal veri tabanıyla karşılaştırabilmesini sağlar. [[K7 s. 2551]]</p>
<p>İstatistiksel açıdan geçerli değerlendirme için gereken büyük veri hacmini bir araya getirmek, elektronik tıbbi kayıtların ve anestezi bilgi yönetim sistemlerinin (AIMS) yaygın kullanılmasına bağlıdır. [[K7 s. 2558]] Beklenti, birleştirilen göstergelerin anestezi kalitesi ile hastaların önem verdiği klinik sonuçlar arasındaki ilişkiyi aydınlatmasıdır. [[K7 s. 2558]]</p></section>

<section class="wrap blk ders-sec" id="kl29-pdsa"><h2>Bir iyileştirme çevrimi nasıl yürütülür?</h2>
<p class="intro">Yazarlar her merkezin kalite iyileştirme projelerini planlamak ve yürütmek için standart bir yöntem kullanmasını önerir. [[K7 s. 2559]]</p>
${kl29Sekil('pdsa','Planla → Uygula → İncele → Harekete geç')}
<p>Her bölümde ve tıp merkezinde bakım kalitesini geliştirecek çok sayıda fırsat vardır ve anesteziyoloji çalışanlarının bunların birçoğuna katılması gerekir. [[K7 s. 2558]] ABD Mezuniyet Sonrası Tıp Eğitimi Akreditasyon Konseyi asistanların kalite iyileştirme çalışmalarına katılmasını ister. [[K7 s. 2558]]</p>
<div class="card"><h3>Çevrimi santral kateter örneğine uygulayın</h3>
<p><b>Hedefiniz ne?</b> Kateter ilişkili kan dolaşımı enfeksiyonlarını azaltmayı hedefliyorsanız, izlenecek hasta sonucu bu enfeksiyonların görülme sıklığıdır. [[K7 s. 2552–2553]] <b>Neyi değiştirebilirsiniz?</b> Her kateter öncesinde ekibin demetteki uygulamaları bir kontrol listesiyle gözden geçirmesi, öğelerin atlanma olasılığını azaltır. [[K7 s. 2552–2553]]</p>
<p><b>Sonra ne yaparsınız?</b> Değişikliği uyguladıktan sonra sonuçları inceleyip sonraki çevrimde süreci nasıl düzenleyeceğinize karar verin. [[K7 s. 2559]]</p></div>
<p>Kitap, yöntemi bilen anestezistlerin sınırlı sayıda olduğunu, IHI’nin ise performans iyileştirmeyi öğretmek için çeşitli araçlar sunduğunu belirtir. [[K7 s. 2558–2559]] Bazı merkezlerin tercih ettiği Altı Sigma makul bir yöntemdir ancak daha özel eğitim gerektirir. [[K7 s. 2559]]</p>
<p>Yazarlar, Shewhart’ın geliştirdiği, Deming ve IHI’nin uyarladığı PDSA çevrimini basitliği ve özel eğitim gerektirmeden uygulanabilmesi nedeniyle tercih eder. [[K7 s. 2559]] Sürekli iyileştirmede sonuç alındıktan sonra da çevrim sürdürülür, çünkü çevrimler kesildiğinde performans zamanla geriler. [[K7 s. 2559]]</p></section>

<section class="wrap blk ders-sec" id="kl29-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl29-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl29-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl29-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl29-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Alt ekstremite cerrahisinde ikinci bölgesel blok için hastanın pozisyonu değiştirildi. [[K7 s. 2555]] Blok başlamadan ekiple hangi doğrulamayı yaparsınız? Bir ekip üyesi güvenlik kaygısı bildirirse nasıl davranırsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>İkinci blok öncesinde yeni pozisyonda yeniden duraklayıp doğrulamayı ayrı kaydederim. [[K7 s. 2554–2555]]</li>
<li>Hastayı, işlemi, tarafı ve bölgeyi, uygulayıcıyı ve bilgilendirilmiş onamı ekiple doğrularım. [[K7 s. 2552]] Gerekli donanım ve görüntülerin hazır olduğunu, gerekiyorsa uygun antibiyotiğin zamanında verildiğini kontrol ederim. [[K7 s. 2552]]</li>
<li>Kaygıyı dile getiren üyenin işlemi durdurma yetkisini desteklerim. [[K7 s. 2557]] Doğrulamada aksama varsa katkıda bulunan süreç etkenlerini incelerim. [[K7 s. 2552]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Bir duraklama uygulamasını iyileştirmek üzere PDSA çevrimini çizin: hedef ve ölçütü belirleyin, değişikliği uygulayın, sonucu inceleyin, sonraki planı düzenleyin. [[K7 s. 2559]]</div>
<div class="note plain"><b>Ek sorular.</b> Santral kateter kontrol listesinde hangi bariyerler yer alır? [[K7 s. 2552]] Protamin başlandığını bildirmeniz hangi iki hatayı önlemeye yardımcı olur? [[K7 s. 2557]] Derlenme ünitesindeki sıcaklık nasıl bir göstergedir? [[K7 s. 2558]]</div></section>
<section class="wrap blk ders-sec" id="kl29-ozet"><h2>Özet</h2><ul class="ozet">
<li>Hataların tekrarlanmasını önlemek için sürecin hangi aşamalarda değişkenliğe izin verdiğini araştırın. [[K7 s. 2549–2552]]</li>
<li>Girişim öncesi duraklamayı ekiple yürütün ve güvenlik kaygısı olan her üyenin işlemi durdurabilmesini sağlayın. [[K7 s. 2552–2557]]</li>
<li>İyileştirme hedefini ve başarı ölçütünü baştan belirleyin, sonra uygulama sonuçlarını bir sonraki PDSA çevrimine taşıyın. [[K7 s. 2559]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="29"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/28c">← PACU'da solunum ve dolaşım komplikasyonları ile ayırıcı tanı</a><a href="#/dersler/klinik">İçindekiler →</a></nav></section>`,
};
