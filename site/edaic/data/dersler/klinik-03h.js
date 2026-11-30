VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03h-1'] = {
  no: 1, kok: 'Kalp naklinden sonra dolaşım', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 790–792]]',
  onermeler: [
    { t: 'Greftte koroner otoregülasyon kaybolur.', d: false, n: 'Koroner otoregülasyon nakilden sonra korunur. [[K7 s. 791]]' },
    { t: 'İstirahat kalp hızı 100–120/dk olabilir.', d: true, n: 'Vagal etkinin kalkması istirahat hızını yükseltir. [[K7 s. 790]]' },
    { t: 'Efedrin, doğrudan etkili vazopresörlerden daha etkilidir.', d: false, n: 'Miyokardın sinir uçlarında katekolamin deposu bulunmadığı için efedrinin etkisi daha zayıftır. [[K7 s. 791]]' },
    { t: 'Greftteki miyokart enfarktüsü sessiz seyredebilir.', d: true, n: 'Denervasyon nedeniyle iskemi ve enfarktüs hemen her zaman sessizdir. [[K7 s. 791]]' },
    { t: 'Sağ ventrikül yetersizliği sol ventrikül destek cihazının akımını artırır.', d: false, n: 'Sol kalbin doluşu azalınca pompa akımı düşebilir. [[K7 s. 792]]' }
  ]
};
VERI.sorular['kl03h-2'] = {
  no: 2, kok: 'Senkop ve iletim bozukluğu', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 796–798]]',
  onermeler: [
    { t: 'Sinüs düğümü işlev bozukluğunda başlangıç EKG’si normal olabilir.', d: true, n: 'Duraklama veya çıkış bloğu aralıklıysa başlangıçtaki 12 derivasyonlu kayıtta görülmeyebilir. [[K7 s. 796]]' },
    { t: 'Mobitz I blokta iletilmeyen P dalgasından önce PR uzar.', d: true, n: 'PR giderek uzar ve sonunda bir P dalgasını QRS izlemez. [[K7 s. 797]]' },
    { t: 'Mobitz II blok çoğunlukla AV düğümle sınırlıdır.', d: false, n: 'Blok hemen her zaman His demetinde ya da daha aşağıdadır. [[K7 s. 797]]' },
    { t: 'Uçucu anestezik altında AV blok olmadan AV disosiyasyon görülebilir.', d: true, n: 'Sinüs yavaşlaması veya kavşak ritminin hızlanması bu ayrışmaya yol açabilir. [[K7 s. 798]]' },
    { t: 'PR aralığının uzaması yüzey EKG’sinde blok yerini kesinleştirir.', d: false, n: 'Birinci derece blok atriyum ile distal His–Purkinje sistemi arasındaki farklı düzeylerden kaynaklanabilir. [[K7 s. 797]]' }
  ]
};
VERI.sorular['kl03h-3'] = {
  no: 3, kok: 'Kalp pilinin perioperatif denetimi', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 799–802]]',
  onermeler: [
    { t: 'Ventriküler pil dikenini görmek arteriyel perfüzyonu doğrular.', d: false, n: 'Her dikenden sonra QRS kompleksini ve elle alınan arter nabzını ayrı ayrı doğrulamak gerekir. [[K7 s. 801]]' },
    { t: 'Transvenöz elektrotlarda eşik akımı genellikle 2 mA’nın altındadır.', d: true, n: 'Eşik, miyokardı depolarize eden en düşük elektrot akımıdır. [[K7 s. 800]]' },
    { t: 'Hiperkalemi ventriküler yakalama kaybına yol açabilir.', d: true, n: 'Hem yüksek hem düşük potasyum elektrodun depolarizasyon eşiğini değiştirebilir. [[K7 s. 801]]' },
    { t: 'Elektrokoter kullanılırken arteriyel nabız dalgası sürekli izlenmelidir.', d: true, n: 'Koter sinyali pil uyarısını baskılayabildiğinden perfüzyonun sürdüğü doğrulanmalıdır. [[K7 s. 801]]' },
    { t: 'Kalıcı pilin mıknatısa vereceği yanıt genellikle ameliyattan önce belirlenmelidir.', d: true, n: 'Bazı cihazlarda, özellikle elektrokoter sırasında, mıknatısın etkisi öngörülemeyebilir. [[K7 s. 802]]' }
  ]
};

(() => {
  const nav = [
    ['greft', 'Nakilli kalp'], ['destek', 'Ventrikül desteği'], ['vaka', 'Senkop vakası'],
    ['iletim', 'EKG ve blok'], ['zaman', 'Cerrahi kararı'], ['elektrot', 'Geçici uyarım'],
    ['mod', 'Pil modları'], ['izlem', 'Pil denetimi'], ['ariza', 'Uyarı kaybı'],
    ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Özet']
  ];
  // Şekil kurulmadan da bütün dallar ve kaynakları okunabilir.
  const sekil = (id, baslik, dallar) => `<figure class="viz kl03h-sekil"><div class="viz-head"><h3>${baslik}</h3></div>
    <div data-viz="kl03h_${id}">${dallar.map(([ad, metin]) => `<p><b>${ad}</b> <span>${metin}</span></p>`).join('')}</div>
    <figcaption class="viz-cap" aria-live="polite"></figcaption></figure>`;
  SAYFALAR['dersler/klinik/03h'] = {
    grup: 'dersler', eyebrow: 'Klinik · Bölüm 3 · Ders 03h',
    baslik: 'Kalp nakilli hastada anestezi ve perioperatif senkop değerlendirmesi',
    lede: 'Nakilli kalp hipotansiyona nasıl yanıt verir? Kalça kırığıyla gelen hastada senkop öyküsü ve uzun PR aralığı anestezi planını nasıl değiştirir?',
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${nav.map(([id, ad]) => `<button type="button" data-scroll="kl03h-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl03h-greft"><h2>Nakilli kalp yük değişimine nasıl yanıt verir?</h2>
<p class="intro">Nakledilen kalpte uyarı oluşumu ve iletimi normaldir, ancak tam denervasyon doğrudan otonom etkileri ortadan kaldırır. [[K7 s. 790]]</p>
${sekil('greft','Koşulu değiştirin, greftin yanıtını izleyin', [
  ['İstirahat','Vagal etkinin kaybıyla istirahat hızı görece yüksektir (100–120/dk), kalp debisi ise genellikle normal aralığın alt ucundadır. [[K7 s. 790]]'],
  ['Egzersiz','Sempatik lifler kesildiğinden debi artışı dolaşımdaki katekolaminlerin yükselmesini bekler ve görece yavaş gelişir. [[K7 s. 790]] Reseptör yoğunluğundaki artış nedeniyle bu katekolaminlere yanıt normal, hatta artmış olabilir. [[K7 s. 790]]'],
  ['Doluş','Diyastol sonu hacim ile kalp debisi arasındaki Starling ilişkisi korunur, bu nedenle greft ön yüke bağımlı kabul edilir. [[K7 s. 790–791]]'],
  ['Vazodilatasyon','Damarlar hızla genişlediğinde refleks taşikardi gelişmemesi hastayı bu değişime özellikle duyarlı kılabilir. [[K7 s. 791]]']
])}
<p>Nakil sıklığı arttıkça ve nakilden sonra sağkalım uzadıkça ameliyathanede bu hastalarla daha sık karşılaşılır. [[K7 s. 790]] Erken dönemde mediastinal eksplorasyon veya yeniden nakil, daha sonra enfeksiyon odağının insizyonu ve drenajı, ortopedik ya da başka bir cerrahi gerekebilir. [[K7 s. 790]]</p>
<h3>Ameliyattan önce grefti ve tedavinin etkilerini değerlendirin</h3><ul>
<li><b>Greft işlevi ve rejeksiyon.</b> İlk 6 ayda aritmi, zamanla miyokart performansı bozuldukça egzersiz toleransında azalma rejeksiyonun habercisi olabilir. [[K7 s. 791]] İzlemde periyodik ekokardiyografi yaygındır, en güvenilir yöntem ise endomiyokardiyal biyopsidir. [[K7 s. 791]]</li>
<li><b>Koroner dolaşım.</b> Koroner otoregülasyon korunur, ancak hızlanmış ateroskleroz sık görülür ve greft ömrünü sınırlar. [[K7 s. 791]] Denervasyon iskemi ve enfarktüsü hemen her zaman sessiz kıldığı için anjiyografiyi de içeren periyodik değerlendirme gerekir. [[K7 s. 791]]</li>
<li><b>İmmünosupresyon.</b> Siklosporin, takrolimus ve prednizon kullanılabilir. [[K7 s. 791]] Nefrotoksisite, kemik iliği baskılanması, hepatotoksisite, fırsatçı enfeksiyonlar ve osteoporoz araştırılmalıdır. [[K7 s. 791]] Hipertansiyon ve sıvı tutulumu sıktır, çoğu kez diüretik ve anjiyotensin dönüştürücü enzim inhibitörü gerekir. [[K7 s. 791]]</li></ul>
<details><summary>Egzersiz toleransı azalırsa hangi iki greft sorunu akla gelir?</summary><p>Önceden yapabildiği eforu artık sürdüremeyen hastada miyokart performansındaki ilerleyici azalma rejeksiyonu düşündürebilir. [[K7 s. 791]] Diğer yandan greft koronerlerinde hızlanan aterosklerozun oluşturduğu iskemi, hasta bunu hissedip bildirmeden ilerleyebilir. [[K7 s. 791]] Bu nedenle rejeksiyon için yapılan ekokardiyografi ve gerektiğinde biyopsi ile koroner hastalık için yapılan anjiyografik değerlendirme farklı klinik soruları yanıtlar. [[K7 s. 791]]</p></details>
<h3>Anestezi sırasında</h3><ul>
<li>Rejyonal anestezi dahil hemen her teknik başarıyla kullanılmıştır, ön yükün normal veya yüksek tutulması istenir. [[K7 s. 791]] <a href="#/dersler/fizyoloji/30">Starling ilişkisini inceleyin →</a></li>
<li>Miyokardın sinir uçlarında katekolamin deposu bulunmadığından efedrin gibi dolaylı vazopresörler doğrudan etkili ajanlardan daha az etkilidir. [[K7 s. 791]] Kalp hızını artırmak gerekirse kullanmak üzere adrenalin veya günümüzde nadiren bulunan izoproterenol infüzyonu hazır olmalıdır. [[K7 s. 791]] Beta blokerler ancak çok dikkatli kullanılmalıdır. [[K7 s. 791]]</li>
<li>İskemi açısından elektrokardiyografik izlem gerekir. [[K7 s. 791]] EKG’de genellikle iki P dalgası dizisi görülür, biri vericinin diğeri yerinde bırakılan alıcının sinüs düğümünden kaynaklanır. [[K7 s. 791]] Alıcının düğümü otonom uyarılara yanıt verebilse de greftin işlevini belirlemez. [[K7 s. 791]]</li>
<li>Büyük ameliyatlarda doğrudan arter basıncı izlemi yapılmalı, arter hattı yerleştirilirken sıkı asepsi uygulanmalıdır. [[K7 s. 791–792]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03h-destek"><h2>Sağ ventrikülden destek pompasına</h2>
<p class="intro">Yeni nakledilen kalbin sağ ventrikülü pulmoner damar direncini yenemeyebilir. [[K7 s. 792]] Gelişen perioperatif sağ ventrikül yetersizliği inhale nitrik oksit, inotrop ve bazen sağ ventrikül destek cihazı gerektirebilir. [[K7 s. 792]]</p>
${sekil('lvad','Sol ventrikül destek cihazında kanın yolunu bulun',[
  ['Apikal giriş','Cihaz oksijenlenmiş kanı sol ventrikülün apeksinden alır. [[K7 s. 792–793]]'],
  ['Pompa','Sol ventrikül destek cihazı (LVAD) kanı pulsatil olmayan akımla ileriye pompalar. [[K7 s. 792]]'],
  ['Aort bağlantısı','Pompadan çıkan kan aorta ulaşır ve dokulara kan sunumu yeniden sağlanır. [[K7 s. 792–793]]']
])}
<p>Nakle uygun kalp sayısının sınırlı olması nedeniyle LVAD kullanımı artmaktadır. [[K7 s. 792]] Pompa trombozunu önlemek için antikoagülasyon gerekir. [[K7 s. 792]]</p>
<p><b>Akım azaldığında doluşu sorgulayın.</b> Pompanın ileri göndereceği kanın sol kalbe ulaşabilmesi için sağ kalp işlevinin korunması gerekir. [[K7 s. 792]] Hipovolemi, pulmoner hipertansiyon veya sağ kalp yetersizliği sol kalbin doluşunu ve dolayısıyla cihaz akımını azaltabilir. [[K7 s. 792]]</p>
<details><summary>Pompa çalışırken akım neden azalabilir?</summary><p>Şekli bu kez çıkıştan geriye doğru okuyun. Aorta gönderilebilecek kan miktarı, cihazın apikal girişine sol ventrikülden ne kadar kan ulaşabildiğine bağlıdır. [[K7 s. 792]] Sağ kalp pulmoner dolaşıma yeterli kan gönderemezse sol tarafın doluşu azalabilir ve bunun sonucu cihazda düşük akım olarak görülebilir. [[K7 s. 792]] Hipovolemi ile pulmoner hipertansiyon da yetersiz doluşa giden bu yolun farklı başlangıç noktalarıdır. [[K7 s. 792]]</p></details>
<p>Kalp dışı cerrahiye gelen LVAD hastalarının bakımını genellikle cihazın işleyişini bilen, ileri perioperatif ekokardiyografi konusunda deneyimli kardiyak anestezistler üstlenir. [[K7 s. 792]]</p></section>

<section class="wrap blk ders-sec" id="kl03h-vaka"><h2>Vaka · Düşme öncesindeki son an</h2>
<div class="kl03h-vaka"><p>71 yaşındaki kadın sol kalça kırığının açık redüksiyonu ve içten tespiti için geliyor. [[K7 s. 793–794]] Birkaç gün önce iki kez sersemlik yaşamış. [[K7 s. 794]] Bugün banyoda ayakta dişlerini fırçaladığını, sonra yerde kalça ağrısıyla uyandığını hatırlıyor. [[K7 s. 794]]</p><p><b>EKG</b> · Sinüs ritmi, PR 220 ms ve sağ dal bloğu. [[K7 s. 794]]</p></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Grup</th><th>Senkop nedenleri</th></tr></thead><tbody>
<tr><th>Aritmi</th><td>Taşiaritmi (genellikle &gt;180/dk), bradiaritmi (genellikle &lt;40/dk) [[K7 s. 794]]</td></tr>
<tr><th>Sol ventrikül ejeksiyonu</th><td>Aort darlığı, hipertrofik kardiyomiyopati, masif miyokart enfarktüsü, atriyal miksoma [[K7 s. 794]]</td></tr>
<tr><th>Sağ ventrikül debisi</th><td>Fallot tetralojisi, primer pulmoner hipertansiyon, pulmoner emboli, pulmoner kapak darlığı [[K7 s. 794–795]]</td></tr>
<tr><th>İki ventrikül</th><td>Kardiyak tamponad, masif miyokart enfarktüsü [[K7 s. 795]]</td></tr>
<tr><th>Artmış refleks</th><td>Vazodepresör refleks (vazovagal senkop), karotis sinüsü aşırı duyarlılığı, nevraljiler [[K7 s. 795]]</td></tr>
<tr><th>Postüral hipotansiyon</th><td>Hipovolemi, sempatektomi, otonom işlev bozukluğu [[K7 s. 795]]</td></tr>
<tr><th>Diğer</th><td>Uzamış Valsalva manevrası, serebrovasküler hastalık, nöbetler [[K7 s. 795]]</td></tr>
<tr><th>Metabolik</th><td>Hipoksi, belirgin hipokapni, hipoglisemi [[K7 s. 795]]</td></tr></tbody></table></div>
${sekil('senkop','Dolaşımın nerede bozulduğunu seçin',[
  ['Ritim','Kardiyak senkop genellikle kalp debisini aniden düşürüp serebral perfüzyonu bozan ani bir aritmiden kaynaklanır. [[K7 s. 794]]'],
  ['Pompa','Ritim bozulmasa da sol ventrikül ejeksiyonu, sağ ventrikül debisi ya da iki ventrikülün işlevi bozulabilir. [[K7 s. 794–795]]'],
  ['Refleks ve postür','Kalp dışı nedenlerin iki büyük grubu artmış refleksler ve postüral hipotansiyondur. [[K7 s. 795]]'],
  ['Diğer nedenler','Valsalva, serebrovasküler hastalık, nöbetler ve metabolik nedenler de ayırıcı tanıya girer. [[K7 s. 795]]']
])}
<p>İleri yaşta senkop öyküsü aritmi ve altta yatan yapısal kalp hastalığı olasılığını düşündürmelidir. [[K7 s. 794]] Aritmi tek başına da ortaya çıkabilir, ancak bu iki durum sıklıkla birliktedir. [[K7 s. 794]] Sersemlik ve presenkop, beyin perfüzyonundaki daha hafif bozulmanın belirtisi olabilir. [[K7 s. 794]]</p>
<details><summary>Vakanın öyküsünde hangi ayrıntı değerlendirmeyi değiştiriyor?</summary>
<p>Hasta yalnız kırığın yol açtığı ağrıyı tarif etmiyor: ayakta olduğu son an ile yerde kendine geldiği an arasında ne olduğunu hatırlamıyor. [[K7 s. 794]] Önceki iki sersemlik atağıyla birlikte bu öykü, kalp debisini geçici olarak azaltan bir ritim bozukluğunu araştırmak için gerekçe oluşturur. [[K7 s. 794]] Başvuru EKG’sinde sinüs ritmi görülmesi aralıklı bir bradiaritmiyi dışlamaz. [[K7 s. 795–796]]</p></details>
<h3>Yavaş ritim nereden kaynaklanır?</h3>
<p>Sinüs düğümünde uyarı oluşumu bozulabilir veya uyarı sinüs düğümünden distal His–Purkinje sistemine kadar herhangi bir düzeyde gecikebilir ya da kesilebilir. [[K7 s. 795]]</p>
<ul><li><b>Geri dönebilir nedenler.</b> Anormal vagal tonus, elektrolit bozukluğu, ilaç toksisitesi, hipotermi ve miyokart iskemisi araştırılır. [[K7 s. 795]]</li>
<li><b>Kalıcı bozukluk.</b> Başlangıçta aralıklı olabilir; yalnız iletim sistemi bozukluğunu ya da en sık hipertansif, koroner veya kapak hastalığı olan altta yatan kalp hastalığını yansıtır. [[K7 s. 795]]</li></ul>
<p><b>Sinüs durması ve çıkış bloğu.</b> İlki düğümün uyarı üretimine ara vermesi, ikincisi üretilen uyarının çevre dokuya aralıklı olarak iletilememesidir. [[K7 s. 796]] Başlangıçtaki 12 derivasyonlu EKG normal olabilir. [[K7 s. 796]] Duraklama 3 saniyeyi aştığında veya etkin ventrikül hızı 40/dk’nın altına indiğinde genellikle belirti ortaya çıkar. [[K7 s. 796]]</p>
<ul><li><b>Belirtiler.</b> Aralıklı baş dönmesi, senkop, konfüzyon, yorgunluk veya nefes darlığı görülebilir. [[K7 s. 796]]</li>
<li><b>Hastalık hangi koşulda görünür olur?</b> Beta blokerler, kalsiyum kanal blokerleri, digoksin veya kinidin semptomatik sinüs düğümü işlev bozukluğunu (hasta sinüs sendromu) açığa çıkarabilir. [[K7 s. 796]]</li>
<li><b>Taşikardi–bradikardi sendromu.</b> Paroksismal taşiaritmiyi, çoğunlukla atriyal flutter veya fibrilasyonu, sinüs duraklaması ya da bradikardi izler. [[K7 s. 796]] Olası açıklama, taşiaritminin baskıladığı sinüs düğümünün normal otomatisitesini hemen geri kazanamamasıdır. [[K7 s. 796]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03h-iletim"><h2>P dalgasını hangi QRS izliyor?</h2>
<p class="intro">Bir iletim bozukluğunun önemini blok düzeyi, tam bloğa ilerleme olasılığı ve daha aşağıdaki bir odağın kararlı, yeterli bir kaçış ritmi (>40/dk) sağlayabilmesi belirler. [[K7 s. 796]]</p>
${sekil('blok','Aynı atriyal uyarıları farklı bloklarda izleyin', [
  ['Birinci derece','Her P ventriküle iletilir ama PR aralığı 200 ms’yi aşar. [[K7 s. 796–797]] Gecikme atriyum ile distal His–Purkinje sistemi arasında herhangi bir yerde olabileceğinden yüzey EKG’si tek başına yerini göstermez. [[K7 s. 797]]'],
  ['Mobitz I','İkinci derece blokta bazı atriyal uyarılar ventrikülü depolarize edemez. [[K7 s. 796]] Mobitz I’de PR giderek uzar, sonunda bir P dalgasından sonra QRS oluşmaz. [[K7 s. 797]] Blok genellikle AV düğümdedir, dijital toksisitesi veya miyokart iskemisiyle gelişebilir ve nadiren tam bloğa ilerler. [[K7 s. 797]]'],
  ['Mobitz II','Aralıklı olarak bir P dalgası ventriküle iletilmez, ancak öncesinde PR giderek uzamaz. [[K7 s. 797]] QRS tipik olarak geniştir ve blok hemen her zaman His demetinde veya daha aşağıdadır. [[K7 s. 797]] Özellikle akut anteroseptal enfarktüsten sonra tam bloğa ilerleme sıktır. [[K7 s. 797]]'],
  ['Tam blok','Üçüncü derece blokta atriyal uyarıların hiçbiri ventriküle ulaşmaz, atriyumlar ve ventriküller birbirinden bağımsız çalışır. [[K7 s. 797]]']
])}
<p class="viz-foot">Üstte EKG şeridi, altta merdiven diyagramı: A atriyumu, AV iletim aralığını, V ventrikülü gösterir; kesik ve çubukla biten yol iletilmeyen uyarıdır. [[K7 s. 796–797]] Zaman aralıkları şematiktir. [[K7 s. 797]]</p>
<h3>Kaçış ritmi ve QRS genişliği</h3>
${sekil('kacis','İletim kesildiğinde ventrikülün ritmini kim sürdürür?', [
  ['His üstünde blok','Atriyumların uyarısı His demetine ulaşmasa da sağlam bir His demeti kalbin ritmini devralabilir. [[K7 s. 796]] Uyarı buradan normal ventrikül içi yollarla yayılabiliyorsa yüzey EKG’sinde QRS olağan biçimini korur. [[K7 s. 796]]'],
  ['His düzeyinde blok','Blok His demetini de içeriyorsa ventriküllerin depolarizasyonunu daha distal bir odak başlatır ve QRS genişler. [[K7 s. 797–798]] Bu durumda klinik değerlendirmede kaçış ritminin dolaşımı sürdürecek kadar hızlı ve kararlı olup olmadığı önem kazanır. [[K7 s. 796]]'],
  ['Yalnız geniş QRS biliniyor','Aynı yüzey bulgusunun başka bir açıklaması vardır: His demeti sağlamken uyarı daha aşağıda sağ veya sol dalda bir blokla karşılaşabilir. [[K7 s. 798]] Bu nedenle geniş QRS’den yola çıkarak kaçış odağının kesinlikle His demetinin altında olduğunu söyleyemeyiz. [[K7 s. 796–798]]']
])}
<ul><li><b>His demetinden kaçış.</b> Kararlı ritim sağlayabilen en alt odak genellikle His demetidir (çoğunlukla 40–60/dk). [[K7 s. 796]] Blok daha yukarıdaysa ve distal iletim sağlamsa His odağı normal QRS ile ritmi sürdürebilir. [[K7 s. 796]] AV düğüm düzeyindeki tam blokta atropin verildiğinde ventrikül hızı sıklıkla artar. [[K7 s. 797]]</li>
<li><b>Distal kaçış.</b> His demetini tutan blokta daha aşağıdan çıkan ritim geniş QRS oluşturur, genellikle yavaştır (&lt;40/dk) ve sıklıkla kararsızdır. [[K7 s. 796–798]] Geniş QRS sağlam bir His demetini dışlamaz, daha distaldeki dal bloğundan da kaynaklanabilir. [[K7 s. 798]]</li></ul>
<h3>Dal bloğu ile fasikül tutulumunu ayırın</h3>
<ul><li><b>Sağ dal.</b> Sağ dalda gecikme veya blok V1’de M biçiminde ya da rSR′ görünümlü QRS oluşturur, doğumsal olabilir veya yapısal kalp hastalığına işaret edebilir. [[K7 s. 797]]</li>
<li><b>Sol dal.</b> Ana sol dalın bloğunda V5’te yükselişi geciken geniş R dalgası görülür ve hemen her zaman altta kalp hastalığı vardır. [[K7 s. 797]] Yalnız sol ön veya sol arka fasikülün bloğuna hemiblok denir. [[K7 s. 797]] PR normalse ve akut enfarktüs yoksa izole sağ ya da sol dal bloğu nadiren tam bloğa ilerler. [[K7 s. 797]]</li>
<li><b>Bifasiküler blok.</b> Sağ dal, sol ön fasikül ve sol arka fasikülden ikisinde tam veya kısmi blok vardır. [[K7 s. 798]] Bir fasikül tam bloke iken başka bir fasikülde iletim kısmen bozulursa dal bloğuna birinci veya ikinci derece AV blok eşlik edebilir. [[K7 s. 798]]</li>
<li><b>Trifasiküler blok.</b> Üç yolun tümü tutulur, üçünde de kısmi blok PR uzaması veya dönüşümlü sağ ve sol dal bloğu şeklinde görülebilir. [[K7 s. 798]] Üç yolda da tam kesinti üçüncü derece AV blok oluşturur. [[K7 s. 798]]</li></ul>
<h3>AV disosiyasyon her zaman tam blok mudur?</h3>
<p>Uçucu anestezi altında sinüs bradikardisi veya hızlanmış AV kavşak ritmi, AV blok olmaksızın disosiyasyona neden olabilir. [[K7 s. 798]] İzoritmik tipte iki bağımsız ritmin hızları yakındır, P dalgası çoğu kez QRS’nin hemen önünde ya da arkasında kalır ve bu ilişki genellikle korunur. [[K7 s. 798]]</p>
<p>İnterferans tipinde kavşak ritmi sinüsten hızlıdır, her sinüs uyarısı AV düğüme düğüm henüz refrakterken ulaşır. [[K7 s. 798]] <a href="#/dersler/fizyoloji/58">Elektrokardiyogramın temelleri →</a></p></section>

<section class="wrap blk ders-sec" id="kl03h-zaman"><h2>Kalça kırığı ne kadar bekleyebilir?</h2>
<p class="intro">Vakadaki birinci derece AV blok ve sağ dal bloğu bifasiküler tutulumu düşündürür, ancak iletim gecikmesinin yerini kesinleştirmek için kalp içi elektrik kaydı gerekir. [[K7 s. 798]]</p>
${sekil('karar','Cerrahi zamanına göre hazırlığı seçin', [
  ['Acil onarım','Kalça kırığının gecikmeden onarılması gerekir. [[K7 s. 799]] Bu semptomatik hastada genel veya rejyonal anesteziye başlamadan önce geçici transvenöz uyarı kateteri ya da transkütan kalp pili endikedir. [[K7 s. 799]]'],
  ['24–48 saat bekleyebilir','Cerrahi 24–48 saat ertelenebiliyorsa sürekli EKG izlemi, ekokardiyografi, seri 12 derivasyonlu EKG ve kardiyak biyobelirteç ölçümleri yapılabilir. [[K7 s. 799]] Amaç iskemi veya enfarktüs, kapak hastalığı, konjestif kalp yetersizliği ve cerrahi sonucu kötüleştirebilecek diğer durumları araştırmaktır. [[K7 s. 799]]']
])}
<p>Yaygın iletim sistemi hastalığı olasıdır, senkop ve presenkop atakları yaşamı tehdit edebilecek üçüncü derece blok riskini düşündürür. [[K7 s. 798]] Semptomatik bifasiküler blok kardiyak değerlendirme gerektirir. [[K7 s. 799]]</p></section>

<section class="wrap blk ders-sec" id="kl03h-elektrot"><h2>Geçici uyarım için hangi elektrot?</h2>
<p class="intro">Belgelenmiş semptomatik bradiaritmi, Mobitz II ve üçüncü derece AV blok geçici uyarım için önerilen endikasyonlardır ve genellikle ventrikülün uyarılmasını gerektirir. [[K7 s. 799]]</p>
${sekil('elektrot','Transvenöz elektrot ve transkütan uyarım pedleri', [
  ['Uyarı teli','Geçici transvenöz uyarım için tel veya balon uçlu kateter kullanılabilir, tel floroskopiyle yerleştirilmelidir. [[K7 s. 799]]'],
  ['Sağ ventrikül','Akımla yönlenen kateter basınç izlemi altında sağ ventriküle yerleştirilebilir. [[K7 s. 799]]'],
  ['Elektrot ucu','Hastanın kendi ritmi varsa elektrot sağ ventrikül endokardına değdiğinde kalp içi EKG’de ST yükselmesi her iki elektrot türünde de konumu doğrular. [[K7 s. 799]]'],
  ['Ön ped','Öndeki yapışkan ped göğüs duvarına temas eder. [[K7 s. 799]]'],
  ['Arka ped','Şekil ikinci pedi sırtta gösterir; kitap yalnız göğüse konan büyük yapışkan pedlerden söz eder. [[K7 s. 799]]'],
  ['Kalbin konumu','Kalp silueti, ventriküllerin ön pede göre konumunu gösterir. [[K7 s. 799]]'],
  ['Kablolar','Kablolar dış jeneratörden gelen uyarıyı pedlere taşır. [[K7 s. 799–800]]']
])}
<p>Dirençli supraventriküler taşiaritmi de geçici uyarım için önerilen bir endikasyondur, ancak atriyal elektrotlar ve hızlı uyarı verebilen programlanabilir atriyal jeneratör gerektirir. [[K7 s. 799]]</p>
<ul><li><b>Transvenöz.</b> Geçici uyarım için genellikle en güvenilir yoldur. [[K7 s. 799]]</li>
<li><b>Transkütan.</b> Göğse yapıştırılan geniş pedler ventrikülü uyarabilir, transvenöz uyarım hemen sağlanamıyorsa bu yol kullanılmalıdır. [[K7 s. 799]]</li>
<li><b>Epikardiyal.</b> Elektrotlar genellikle kalp cerrahisi sırasında kullanılır. [[K7 s. 799]]</li>
<li><b>Transözofageal.</b> Özofagus elektroduyla sol atriyumu uyarmak basit ve görece az invazivdir, ancak yalnız semptomatik sinüs bradikardisinde ve bazı supraventriküler taşiaritmileri sonlandırmada yararlıdır. [[K7 s. 799]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03h-mod"><h2>Pil neyi uyarır, neyi algılar?</h2>
<p class="intro">Elektrotlara bağlanan jeneratör, ayarlanan hız ve şiddette uyarı verir, çoğu cihaz kalbin kendiliğinden oluşan elektriksel etkinliğini de algılar. [[K7 s. 800]]</p>
${sekil('mod','Uyarım modunu değiştirin', [
  ['Asenkron','Algılama eşiği sabit hızlı (asenkron) uyarım sağlayacak biçimde ayarlanabilir. [[K7 s. 800]]'],
  ['Talep modu','Duyarlılık artırıldığında jeneratör genellikle ventrikülün kendi elektriksel etkinliğini algılar ve sıradaki uyarısını baskılar. [[K7 s. 800]]'],
  ['AV ardışık','Yalnız ventrikül uyarılırsa doluşa atriyal katkı kaybolur ve kalp debisi sıklıkla azalır. [[K7 s. 800]] AV iletim sistemi hastalığında atriyum ve ventrikülün ayrı elektrotlarla sırayla uyarılması atriyal kasılmayı korur. [[K7 s. 800]] İki uyarı arasındaki gecikme PR aralığını belirler ve genellikle 150–200 ms’ye ayarlanır. [[K7 s. 800]]']
])}
<p><b>Yakalama eşiği</b> elektrot üzerinden verildiğinde miyokardı depolarize edebilen en düşük akımdır, transvenöz elektrotta genellikle 2 mA’nın altındadır. [[K7 s. 800]]</p>
<h3>Kitaptaki beş harfli kodu soldan sağa okuyun</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Konum</th><th>Anlamı</th><th>Harfler</th></tr></thead><tbody>
<tr><th>I</th><td>Uyarılan boşluk</td><td>O yok · A atriyum · V ventrikül · D ikisi [[K7 s. 800]]</td></tr>
<tr><th>II</th><td>Algılanan boşluk</td><td>O yok · A atriyum · V ventrikül · D ikisi [[K7 s. 800]]</td></tr>
<tr><th>III</th><td>Algılamaya yanıt</td><td>O yok · T tetikleme · I baskılama · D ikisi [[K7 s. 800]]</td></tr>
<tr><th>IV</th><td>Programlanabilirlik</td><td>O yok · P basit · M çoklu · C iletişim · R hız modülasyonu [[K7 s. 800]]</td></tr>
<tr><th>V</th><td>Antitaşiaritmi işlevi</td><td>O yok · P uyarım · S şok · D ikisi [[K7 s. 800]]</td></tr></tbody></table></div>
${sekil('kod','VVI ve DDD kodlarını kalpte konum konum çözün', [
  ['Uyarım','VVI yalnız ventrikülü, DDD hem atriyumu hem ventrikülü uyarabilir. [[K7 s. 800]]'],
  ['Algılama','VVI’da algılanan boşluk ventriküldür, DDD’de atriyumun ve ventrikülün etkinliği algılanabilir. [[K7 s. 800]]'],
  ['Yanıt','VVI’daki I, ventrikülde algılanan sinyalin sıradaki uyarıyı baskıladığını gösterir; DDD’deki D tetikleme ya da baskılama anlamına gelir. [[K7 s. 800]]'],
  ['Programlama','Dördüncü konum programlanabilirliği gösterir; VVI ve DDD yazılırken son iki harf çoğu kez atlanır. [[K7 s. 800]]'],
  ['Antitaşiaritmi','Beşinci konum antitaşiaritmi işlevidir; buradaki D iki boşluğu değil, uyarım ile şokun ikisini birden ifade eder. [[K7 s. 800]]']
])}
<p>En sık kullanılan modlar VVI ve DDD’dir, son iki harf çoğu kez yazılmaz. [[K7 s. 800]] VVI ventrikülü uyarır, ventrikülü algılar ve algılayınca uyarıyı baskılar. [[K7 s. 800]] DDD her iki boşluğu uyarıp algılayabilir, algılamaya tetikleme veya baskılama ile yanıt verebilir. [[K7 s. 800]] <a href="#/dersler/fizik/21b">Kalp pilinin elektriksel çalışma ilkeleri →</a></p></section>

<section class="wrap blk ders-sec" id="kl03h-izlem"><h2>EKG’deki pil dikeninden arter nabzına</h2>
<p class="intro">Talep modundaki bir pilin işlevini değerlendirirken önce hastanın kendi hızını pilin ayarlanan hızıyla karşılaştırın. [[K7 s. 801]]</p>
${sekil('izlem','Monitördeki bulguya göre yorumu seçin', [
  ['Kendi ritmi yavaş','Hastanın ritmi ayarlanan hızdan yavaşsa EKG’de pil dikenleri beklenir. [[K7 s. 801]] Diken sıklığı geçici pilin ayarına veya kalıcı pilin programlanmış hızına (kitapta genellikle 72/dk) eşit olmalıdır, daha düşük hız bataryanın zayıfladığını düşündürebilir. [[K7 s. 801]]'],
  ['Kendi ritmi hızlı','Kalp hızı pil ayarının üzerindeyken algılama düzgünse diken görülmez. [[K7 s. 801]] Bu durumda pil hızı artırılmadıkça veya hastanın hızı azalmadıkça ventriküler yakalama değerlendirilemez. [[K7 s. 801]]'],
  ['Diken var','Ventrikülü uyaran her dikeni bir QRS izlemeli (%100 yakalama), ayrıca her uyarıdan sonra elle arter nabzı alınmalıdır. [[K7 s. 801]]']
])}
<p>Geçici pilin hızı kısa süreliğine azaltılarak alttaki kaçış ritmi belirlenebilir. [[K7 s. 801]]</p>
<details><summary>Pil dikeni görülmüyorsa uyarımın bozulduğunu söyleyebilir misiniz?</summary><p>Önce spontan ritmi ayarlanan hızla karşılaştırın: hızlı bir spontan ritim, talep modunda çalışan jeneratörün uyarılarını uygun biçimde baskılayabilir. [[K7 s. 800–801]] O sırada pil uyarı vermediği için izlenen QRS kompleksleri elektrodun ventrikülü yakalayabildiğini kanıtlamaz. [[K7 s. 801]] Spontan hız ayarın altına indiğinde ise yanıtı üç ayrı bulgudan okuyabilirsiniz: jeneratörün dikeni, ventrikülün QRS kompleksi ve arterin elle alınan nabzı. [[K7 s. 801]]</p></details>
<h3>Ameliyathanede uyarıyı veya yakalamayı ne bozar?</h3>
<ul><li><b>Elektrokoter.</b> Jeneratör elektriksel girişimi miyokardın etkinliği sanıp uyarı vermeyi durdurabilir. [[K7 s. 801]] Kısa uygulamalar, düşük güç, dönüş plağının jeneratörden olabildiğince uzağa konması ve bipolar koter kullanımı bu sorunu azaltabilir. [[K7 s. 801]]</li>
<li><b>Perfüzyon.</b> Koter sırasında arteriyel basınç dalgası, pletismogram veya oksimetre nabız sinyali sürekli izlenerek dolaşımın sürdüğü doğrulanmalıdır. [[K7 s. 801]]</li>
<li><b>Eşik değişikliği.</b> Hipokalemi ve hiperkalemi eşik akımını değiştirerek ventrikülün uyarılmasını engelleyebilir. [[K7 s. 801]] Miyokart iskemisi, enfarktüs veya skar da eşiği yükseltip yakalama kaybına yol açabilir. [[K7 s. 801]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03h-ariza"><h2>Ameliyat sırasında pil çalışmazsa</h2>
<p class="intro">Geçici pil işlevini yitirdiğinde solunan oksijen konsantrasyonunu %100’e çıkarın ve sistemin uyarı üretip ventriküle iletebildiğini denetleyin. [[K7 s. 801–802]]</p>
${sekil('ariza','Geçici pilde yakalamayı geri kazanma adımları', [
  ['Jeneratör','Tüm bağlantıları ve jeneratör bataryasını kontrol edin. [[K7 s. 801]] Çoğu cihazda batarya düzeyini gösteren bir işaret ve her uyarıda yanıp sönen bir ışık bulunur. [[K7 s. 801]]'],
  ['Ayar ve temas','Asenkron moda geçin ve ventriküler çıkışı en yüksek değere ayarlayın. [[K7 s. 801–802]] Geçici transvenöz elektrotta yakalama kaybının en sık nedeni ucun endokarttan uzaklaşmasıdır, uyarım sürerken kateter veya teli dikkatle ve yavaşça ilerletmek çoğu kez yakalamayı geri getirir. [[K7 s. 802]]'],
  ['Dolaşım desteği','Sorun giderilene dek atropin, izoproterenol veya adrenalin yararlı olabilir. [[K7 s. 802]] Adrenerjik agonistlerle yeterli arter basıncı sağlanamıyorsa yeni elektrot yerleştirilene veya yeni jeneratör temin edilene kadar kardiyopulmoner resüsitasyon uygulanmalıdır. [[K7 s. 802]] Transkütan uyarım da kullanılabilir. [[K7 s. 802]]']
])}
${sekil('ariza_res','Geçici pilin bağlantıları, ayarları ve elektrot ucu', [
  ['Bağlantı uçları','Yerleştirilen elektrotlar elektriksel uyarı jeneratörüne bağlanır. [[K7 s. 800]]'],
  ['Hız kadranı','Dakikadaki uyarı sayısını ayarlar. [[K7 s. 801]]'],
  ['Çıkış kadranı','Ventriküle verilen akımı (mA) ayarlar. [[K7 s. 800–802]]'],
  ['Duyarlılık kadranı','Jeneratörün kalbin elektriksel etkinliğini algılama eşiğini ayarlar. [[K7 s. 800]]'],
  ['Uyarı ışığı','Jeneratör her uyarı verdiğinde yanıp söner. [[K7 s. 801]]'],
  ['Batarya göstergesi','Bataryanın doluluk düzeyini gösterir. [[K7 s. 801]]'],
  ['Vena kava süperiyordaki tel','Tel sağ atriyumdan geçerek sağ ventriküle ulaşır. [[K7 s. 799]]'],
  ['Endokarda değen uç','Ucun endokarttan ayrılması ventriküler yakalama kaybına yol açabilir. [[K7 s. 802]]']
])}
<details><summary>Uyarı ışığı yanıyor, ancak her dikenden sonra QRS yok. Hangi iki olasılığı ayırırsınız?</summary><p>Geçici transvenöz elektrot yer değiştirdiyse jeneratör uyarı üretmeyi sürdürdüğü halde uç endokartla temasını kaybetmiş olabilir. [[K7 s. 801–802]] Elektrot yerinde kalsa da potasyum bozukluğu veya miyokart hasarı nedeniyle verilen akım artık depolarizasyon için yeterli olmayabilir. [[K7 s. 801]] Yakalama geri geldiğinde elektriksel yanıtı EKG’de, mekanik yanıtı ise her uyarıya karşılık gelen arter nabzında arayın. [[K7 s. 801]]</p></details>
<p><b>Kalıcı pilde</b> örneğin koter sırasında işlev bozulursa genellikle asenkron moda geçilmelidir. [[K7 s. 802]] Bazı cihazlar arızayı algılayıp kendiliğinden geçer, diğerlerinde jeneratör üzerine dışarıdan mıknatıs ya da tercihen programlayıcı konması gerekir. [[K7 s. 802]]</p><p>Mıknatısın etkisi bazı pillerde özellikle koter sırasında öngörülemediğinden yanıt genellikle ameliyattan önce belirlenmelidir. [[K7 s. 802]]</p>
<p><b>Anestezik seçimi.</b> Pili olan hastalarda tüm anestezik ajanlar güvenle kullanılmıştır, uçucu ajanların bile elektrot eşiğini etkilemediği görülmektedir. [[K7 s. 802]] Kalıcı pil yerleştirilirken genellikle lokal anesteziye orta veya derin intravenöz sedasyon eşlik eder. [[K7 s. 802]]</p></section>

<section class="wrap blk ders-sec" id="kl03h-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03h-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03h-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03h-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl03h-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<p>Kalça kırığı olan 71 yaşındaki hasta düşme anını hatırlamıyor, EKG’de PR 220 ms ve sağ dal bloğu var. [[K7 s. 794]] İndüksiyondan önce hangi riski ele alırsınız?</p>
<details><summary>Cevap iskeleti</summary><ol>
<li>Önceki iki presenkop atağını düşme öyküsüyle ilişkilendirir, aritmi ve eşlik eden yapısal kalp hastalığını araştırırım. [[K7 s. 794]]</li>
<li>EKG bifasiküler hastalığı düşündürür ve ataklar tam blok riskini düşündürür, gecikmenin yerini yüzey EKG’siyle kesinleştiremem. [[K7 s. 798]]</li>
<li>Kardiyak değerlendirmeyi planlar, acil onarımda genel ya da rejyonal anesteziden önce geçici transvenöz veya transkütan uyarım sağlarım. [[K7 s. 799]]</li>
<li>Ventriküler uyarımda her dikenden sonra QRS ve elle alınan nabız ararım, koter sırasında arteriyel nabız dalgasını sürekli izlerim. [[K7 s. 801]]</li></ol></details>
<p><b>Çizin/Anlatın.</b> Mobitz I ve II için P ve QRS dizilerini çizin. İletilmeyen P’den önce PR nasıl değişir? Kırığın onarımı 24–48 saat bekleyebilse değerlendirmeyi nasıl genişletirsiniz?</p>
<h3>Ek sorular</h3><ul><li>Hangi kaçış odağından kararlı, dar QRS’li ritim beklersiniz?</li><li>Transvenöz pilde uyarı ışığı yanarken QRS kaybolursa neyi kontrol edersiniz?</li><li>Kalp nakilli bir hastada indüksiyonla hızlı vazodilatasyon geliştiğinde kalp hızının yanıtı nasıl değişir?</li></ul></section>
<section class="wrap blk ders-sec" id="kl03h-ozet"><h2>Özet</h2><ul class="ozet">
<li>Denervasyon refleks hız artışını ortadan kaldırır, ancak greftin doluşa ve dolaşımdaki katekolaminlere yanıtı korunur. [[K7 s. 790–791]]</li>
<li>LVAD akımı için sol ventriküle yeterli kan gelmesi gerekir, bu nedenle sağ ventrikülün işlevi önemlidir. [[K7 s. 792]]</li>
<li>Vakadaki senkop ve olası bifasiküler blok, acil kalça onarımı öncesinde geçici uyarım gerektirir. [[K7 s. 798–799]]</li>
<li>Pil dikenini QRS ve nabızla eşleştirin, özellikle koter sırasında perfüzyonu arteriyel dalgayla izleyin. [[K7 s. 801]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03h"></div>
<nav class="kl03h-gecis" aria-label="Ders geçişi"><a href="#/dersler/klinik/03g">← Konjenital kalp hastalıkları</a><a href="#/dersler/klinik/04a">Sonraki: Kardiyopulmoner baypas: devre, hipotermi, kardiyopleji ve fizyolojik etkiler →</a></nav></section>`
  };
})();
