VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23a-1'] = {
  no: 1, kok: 'Hasta seçimi ve komplikasyonlar', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 1863–1865]]',
  onermeler: [
    { t: 'Giriş yerinde lokal enfeksiyon mutlak kontrendikasyondur.', d: false, n: 'Giriş yerinden enfeksiyonun derine taşınabilmesi nedeniyle kontrendikasyon görecelidir. [[K7 s. 1864]]' },
    { t: 'Posterior lomber pleksus bloğunda retroperitoneal alana yakınlık kanama açısından önemlidir.', d: true, n: 'Antikoagülan kullanan hastada bu komşuluk yarar–risk değerlendirmesine girer. [[K7 s. 1864]]' },
    { t: 'Süren motor kayıp, nöroloji görüşü ve sinir iletim çalışması gerektirebilir.', d: true, n: 'Süren motor kayıp, duyunun tamamen kaybı ve şiddetli ağrı daha ileri değerlendirmeyi düşündürür. [[K7 s. 1865]]' },
    { t: 'Sistemik lokal anestezik toksisitesine bağlı kollapsta lidokain tercih edilen antiaritmiktir.', d: false, n: 'Bu durumda antiaritmik olarak lidokainden kaçınılır. [[K7 s. 1865]]' },
    { t: 'Kateterin kullanım süresi uzadıkça bakteriyel kolonizasyon azalır.', d: false, n: 'Kolonizasyon süreyle artar; enfeksiyon açısından klinik izlem gerekir. [[K7 s. 1864]]' }
  ]
};

VERI.sorular['kl23a-2'] = {
  no: 2, kok: 'Sinirin ve iğnenin görüntülenmesi', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 1867–1870]]',
  onermeler: [
    { t: 'Motor yanıtın 0,2 mA altında görülmesi intranöral yerleşimi kanıtlamaz.', d: true, n: 'Önerilmiş bu sınırı kesin tanı ölçütü olarak destekleyen kanıt azdır. [[K7 s. 1868]]' },
    { t: 'Enjeksiyon sırasında parestezi iğne ucunun sinir içinde olabileceğini düşündürür.', d: true, n: 'Parestezi gelişmesi yön değiştirmeyi gerektirir ve enjeksiyon sırasında oluşması intranöral yerleşim uyarısıdır. [[K7 s. 1867]]' },
    { t: 'Yüksek frekanslı probun doku penetrasyonu düşük frekanslı probdan fazladır.', d: false, n: 'Yüksek frekans çözünürlüğü artırırken penetrasyonu azaltır. [[K7 s. 1869]]' },
    { t: 'Kısa eksende görüntülenen periferik sinir bal peteği görünümü verebilir.', d: true, n: 'Sinirin enine kesitindeki karakteristik örüntü bal peteğidir. [[K7 s. 1869]]' },
    { t: 'Düzlem içi yaklaşım iğne gövdesinin izlenebilmesine olanak verir.', d: true, n: 'İğne ses dalgalarının düzlemine paralel ilerler. [[K7 s. 1869–1870]]' }
  ]
};

VERI.sorular['kl23a-3'] = {
  no: 3, kok: 'Sürekli blok ve fasyal planlar', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 1871–1874]]',
  onermeler: [
    { t: 'Perinöral infüzyonun etkisini toplam dozdan bağımsız olarak yalnız konsantrasyon belirler.', d: false, n: 'Kanıtlar blok etkisi için toplam ilaç kütlesinin belirleyici olduğunu düşündürür. [[K7 s. 1871]]' },
    { t: 'Perinöral lokal anestezik hasta kontrollü boluslar hâlinde verilebilir.', d: true, n: 'Boluslar tek başına veya bazal infüzyonla birlikte kullanılabilir. [[K7 s. 1871]]' },
    { t: 'Femoral siniri etkileyen perinöral infüzyon düşme riskini artırır.', d: true, n: 'Risk artışının boyutu ve hangi işlev kaybından kaynaklandığı belirsizdir. [[K7 s. 1873]]' },
    { t: 'Fasyal plan bloğu belirli bir siniri doğrudan perinöral enjeksiyondan daha güvenilir biçimde bloke eder.', d: false, n: 'Belirli sinir doğrudan hedeflenmediğinden o siniri bloke etme olasılığı daha düşüktür. [[K7 s. 1874]]' },
    { t: 'Bir fasyal plana tek enjeksiyonla birden çok dermatom etkilenebilir.', d: true, n: 'Lokal anestezik aynı plandaki birden çok sinire yayılabilir. [[K7 s. 1874]]' }
  ]
};

SAYFALAR['dersler/klinik/23a'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 23 · Ders 23a',
  baslik: 'Periferik sinir blokları: ilkeler, ultrason, kateterler ve fasyal planlar',
  lede: 'Bir blok seçerken cerrahi alanı, ağrının beklenen süresini ve hastaya özgü riskleri birlikte değerlendirmek gerekir. [[K7 s. 1863–1865]]',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">
<button type="button" data-scroll="kl23a-secim"><span>01</span>Hasta seçimi</button>
<button type="button" data-scroll="kl23a-harita"><span>02</span>Bölgesel kapsam</button>
<button type="button" data-scroll="kl23a-risk"><span>03</span>Risk ve hazırlık</button>
<button type="button" data-scroll="kl23a-teknik"><span>04</span>Siniri bulma</button>
<button type="button" data-scroll="kl23a-ultrason"><span>05</span>Ultrason</button>
<button type="button" data-scroll="kl23a-kateter"><span>06</span>Sürekli blok</button>
<button type="button" data-scroll="kl23a-fasya"><span>07</span>Fasyal plan</button>
<button type="button" data-scroll="kl23a-p1"><span>08</span>Part I</button>
<button type="button" data-scroll="kl23a-p2"><span>09</span>Part II</button>
<button type="button" data-scroll="kl23a-ozet"><span>10</span>Özet</button>
</nav>
<section class="wrap blk ders-sec" id="kl23a-secim">
<h2>Blok hangi sorunu çözecek?</h2>
<p class="intro">Öykü ve fizik muayeneden sonra hastanın genel anesteziyle karşılaşacağı riski, bloktan beklenen yararla birlikte değerlendirin. [[K7 s. 1863]]</p>
<div class="viz"><div class="viz-head">Hasta özelliğinden analjezi planına</div><div data-viz="kl23a_secim">
<p><b>Ek hastalık · Genel anestezi riski → Birden çok ek hastalık → Rejyonal tekniği değerlendir.</b> Genel anestezi riski yüksekse rejyonal tekniğin yararları daha ağır basabilir. [[K7 s. 1863]]</p>
<p><b>Opioid intoleransı · Opioide bağlı sorunlar → Apne veya bulantı riski → Opioid gereksinimini azalt.</b> Obstrüktif uyku apnesi veya bulantı riski yüksek hastada opioid tüketimini azaltan analjezi yararlı olabilir. [[K7 s. 1863]]</p>
<p><b>Uzamış ağrı · Ağrının beklenen süresi → Tek enjeksiyonu aşan ağrı → Perinöral infüzyonu düşün.</b> Tek enjeksiyonun etkisi geçtikten sonra oral ilaçlarla giderilemeyecek ağrı bekleniyorsa kateter düşünülebilir. [[K7 s. 1873]]</p>
</div><p class="viz-cap" aria-live="polite">Sorun ve beklenen kazanç arasındaki ilişkiyi görmek için hasta özelliğini seçin. [[K7 s. 1863]]</p></div>
<p>Anatomik ilişkiler aynı kalsa da siniri bulma yolları değişti: Winnie’nin parestezi arayan yaklaşımını sinir stimülasyonu ve ardından ultrason rehberliği izledi. [[K7 s. 1863]] Rejyonal anestezi planı bugün ameliyat sırasındaki gereksinimin yanında, sonraki günlerin ağrı tedavisini ve hastanın toparlanmasını da kapsar. [[K7 s. 1860]] [[K7 s. 1863]]</p>
<h3>Hasta açısından beklenen kazanç</h3>
<ul><li><b>Genel anestezinin yükü.</b> Birden çok ek hastalığı olan kişide genel anestezi daha riskliyse yarar–risk dengesi çoğu kez rejyonal teknik lehine döner. [[K7 s. 1863]] Güçlü analjeziye stres yanıtında, sistemik analjezik tüketiminde ve genel anestezi gereksiniminde azalma eşlik edebilir. [[K7 s. 1863]]</li>
<li><b>Opioid toleransı ile intoleransını ayırın.</b> Obstrüktif uyku apnesi olan veya bulantı riski yüksek hasta, aynı analjezi için daha az opioide gereksinim duymaktan yarar görebilir. [[K7 s. 1863]] Opioid toleransı veya kronik ağrısı olan ya da uzamış ameliyat sonrası ağrı beklenen hastada sürekli periferik blok (perinöral infüzyon) en iyi analjeziyi sağlayabilir. [[K7 s. 1863]]</li>
<li><b>İyileşme dönemi.</b> Rejyonal analjezi opioide bağlı yan etkileri azaltabilir ve iyileşmeyi hızlandırabilir; kronik ameliyat sonrası ağrı gelişimini azaltması da olasıdır. [[K7 s. 1860]] [[K7 s. 1863]]</li></ul>
<h3>Cerrahi ekiple ne konuşulur?</h3>
<p>Planlanan girişimi bölgesel anatomiyle eşleştirin: turnikenin nereye konacağını, deri veya kemik otogreftinin nereden alınacağını ve ameliyatın tahmini süresini önceden sorun. [[K7 s. 1863]] Tek enjeksiyon ile sürekli blok arasında karar verirken beklenen ağrı şiddetini, ne kadar süreceğini ve öngörülen iyileşme seyrini birlikte değerlendirin. [[K7 s. 1863]]</p>
</section>

<section class="wrap blk ders-sec" id="kl23a-harita">
<h2>Cerrahi saha bloğun neresinde kalır?</h2>
<p class="intro">Enjeksiyon yerini seçerken operasyon sahasının hangi bölümünün uyuşacağını, hangi sinirin bu alanın dışında kalabileceğini belirleyin. [[K7 s. 1860–1862]]</p>
<div class="viz"><div class="viz-head">Cerrahi bölgeden blok kapsamına</div><div data-viz="kl23a_harita">
<p><b>Omuz · Omuz ve proksimal humerus → İnterskalen yaklaşım → Frenik sinir etkilenebilir.</b> Aynı tarafta frenik blok hemen her zaman gelişir; solunum rezervi ve karşı diyafragmanın işlevi önemlidir. [[K7 s. 1860–1861]]</p>
<p><b>Medial kol · Dirsek üstünde medial kol → Brakiyal pleksus bloğu → T2 alanını ayrıca değerlendir.</b> Brakiyal pleksus bloğu interkostobrakiyal alanı korur; medial üst kol cerrahisinde alan bloğu eklenebilir. [[K7 s. 1861]] [[K7 s. 1866]]</p>
<p><b>Medial ayak bileği · Ayak ve ayak bileği → Popliteal siyatik blok → Safen alanını kontrol et.</b> Siyatik blok medial bacak ve ayak bileğini kapsamaz; safen veya femoral blok diz altındaki anesteziyi tamamlar. [[K7 s. 1862]]</p>
</div><p class="viz-cap" aria-live="polite">Bir bölge seçip bloğun kapsadığı alanı ve tamamlayıcı siniri izleyin. [[K7 s. 1860–1862]]</p></div>
<h3>Üst ekstremite</h3>
<p><a href="#/dersler/klinik/23b">Brakiyal pleksus blokları</a> arasında omuz ve proksimal humerus için interskalen, humerus ortasının distalindeki cerrahi için supraklaviküler, infraklaviküler veya aksiller yaklaşım seçilebilir. [[K7 s. 1860]] Başarılı interskalen blok hemen her zaman aynı taraftaki frenik siniri de etkiler; ağır akciğer hastalığı ve karşı tarafta frenik paralizi özellikle önemlidir. [[K7 s. 1860–1861]] Bilateral interskalen blok kontrendikedir. [[K7 s. 1861]]</p>
<p>Kord düzeyinde blok dirsek ve distalinde güçlü cerrahi anestezi sağlar; üst kol ve omuz kapsam dışındadır. [[K7 s. 1861]] Diğer brakiyal pleksus yaklaşımlarında olduğu gibi interkostobrakiyal sinir (T2 dermatomu) korunur. [[K7 s. 1861]] Aksiller yaklaşımda aksiller, muskülokutanöz ve medial brakiyal kutanöz sinirler çoğunlukla korunur çünkü enjeksiyon yerinin proksimalinde ayrılırlar. [[K7 s. 1861]] Lateral önkolu uyuşturmak için muskülokutanöz sinir ayrıca bloke edilebilir. [[K7 s. 1861]]</p>
<p>Sınırlı bir ameliyat sahasında veya eksik pleksus bloğunu tamamlamak için <a href="#/dersler/klinik/23c">tek bir terminal sinir</a> seyri boyunca bloke edilebilir. [[K7 s. 1861]] Ekstremitede yaklaşık 45–60 dakika sürecek cerrahide intravenöz rejyonal anestezi (Bier bloğu) yoğun cerrahi anestezi sağlayabilir. [[K7 s. 1861]]</p>
<h3>Alt ekstremite</h3>
<ul><li><a href="#/dersler/klinik/23d">Femoral blok</a> tek başına cerrahi anesteziye nadiren yeter; kalça, uyluk, diz ve ayak bileği ameliyatlarından sonra analjezi amacıyla sık kullanılır. [[K7 s. 1861]]</li>
<li>Total diz artroplastisini izleyen ilk gün, <a href="#/dersler/klinik/23e">sürekli adduktor kanal kateteri</a> olanlar daha uzağa yürüyebilir; femoral blok grubunu kas güçsüzlüğü, blok uygulanmayan grubu ise ağrı sınırlar. [[K7 s. 1861]]</li>
<li><a href="#/dersler/klinik/23f">Siyatik sinir</a> seyri boyunca bloke edilebilir; cerrahi saha arka uyluk, diz, bacak, ayak bileği veya ayak olabilir. [[K7 s. 1861]] Popliteal yaklaşım ayak ve ayak bileğini kapsarken hamstring kaslarının büyük bölümünü korur; diz fleksiyonuyla ayağı kaldırabilmek yürümeyi kolaylaştırır. [[K7 s. 1862]]</li>
<li>Her siyatik yaklaşımda medial bacak ve medial ayak bileğinin safen duyusu kalır; safen veya femoral blok eklemek diz altındaki anesteziyi tamamlar. [[K7 s. 1862]] Tüm ayağın anestezisi beş ayak bileği sinirine enjeksiyon gerektirir; girişler birleştirilebilir ve sınırlı cerrahi için beşinin de blokajı gerekmeyebilir. [[K7 s. 1862]]</li></ul>
<h3>Boyun ve gövde</h3>
<p><a href="#/dersler/klinik/23g">Yüzeyel servikal pleksus bloğu</a> kutanöz dalları, derin yaklaşım ise vertebral foramenlerden çıkarken C2–C4 köklerini hedefler. [[K7 s. 1862]] Randomize çalışmalarda cerrahi anestezi kalitesi açısından fark gösterilememiştir; her iki yaklaşımda da hemidiyafragma paralizisi gelişebilir. [[K7 s. 1862]]</p>
<p>Verilen doz başına en yüksek lokal anestezik kan düzeyi interkostal blokta görülür; birden çok düzey bloke edilecekse sistemik toksisite riski gözetilir. [[K7 s. 1862]] Torasik paravertebral aralığı arkada superior kostotransvers bağ, ön yanda pariyetal plevra, medialde omurlar ve intervertebral foramenler, üstte ve altta kosta başları sınırlar. [[K7 s. 1862]]</p>
<p><a href="#/dersler/klinik/23h">Transversus abdominis planı (TAP) bloğu</a> subkostal (T12), ilioinguinal (L1) ve iliohipogastrik (L1) sinirleri hedefleyerek göbeğin altında aynı taraf alt karın bölgesini uyuşturur. [[K7 s. 1862]]</p>
</section>

<section class="wrap blk ders-sec" id="kl23a-risk">
<h2>Hangi bulgu planı değiştirir?</h2>
<p class="intro">İş birliği, giriş yerindeki koşullar ve hastanın nörolojik ya da solunumsal rezervi aynı bloğun farklı hastalardaki riskini değiştirir. [[K7 s. 1864–1865]]</p>
<div class="viz"><div class="viz-head">Blok sonrası bulgudan eyleme</div><div data-viz="kl23a_risk">
<p><b>Parestezi · Blok sonrası hafif parestezi → Subjektif duyu azalması → Bilgilendir ve aralıklı izle.</b> Bu hafif yakınmalar çoğu zaman kendiliğinden geriler. [[K7 s. 1864–1865]]</p>
<p><b>Motor kayıp · Süren motor kayıp → Cerrahi ekiple görüş → Nörolojik incelemeyi düşün.</b> Duyunun tümden kaybı ve şiddetli ağrı da nöroloji görüşü ve sinir iletim çalışması gerektirebilir. [[K7 s. 1865]]</p>
<p><b>Kollaps · Toksisiteye bağlı kollaps → Yardım çağır ve KPR başlat → Azaltılmış adrenalin ve lipid.</b> Adrenalini kademeli verin, intravenöz lipid emülsiyonu uygulayın; diğer önlemler başarısızsa kardiyopulmoner baypasa hazırlanın. [[K7 s. 1865]]</p>
</div><p class="viz-cap" aria-live="polite">Hafif duyu değişikliği, süren motor kayıp ve dolaşım kollapsında izlenecek yolları karşılaştırın. [[K7 s. 1864–1865]]</p></div>
<ul><li><b>Hareketsiz kalamayan hasta.</b> İşlemi anlamak ve iş birliği yapmak güvenlik açısından önemlidir; çocuklarda, gelişimsel yetersizliği, demansı veya hareket bozukluğu olan bazı hastalarda girişim riski artabilir. [[K7 s. 1864]] Derin sedasyon ya da genel anestezi altında blok yapmanın riskini beklenen yararla tartın. [[K7 s. 1864]]</li>
<li><b>Kanama.</b> Kanama bozukluğu ve antikoagülan tedavi lokal hematom veya kanama riskini artırır. [[K7 s. 1864]] Posterior lomber pleksus yaklaşımında retroperitoneal alana, paravertebral yaklaşımda nöraksise yakınlık özellikle önem taşır. [[K7 s. 1864]]</li>
<li><b>Plevra ve diyafragma.</b> Paravertebral, interkostal ve supraklaviküler bloklarda pnömotoraks gelişebilir. [[K7 s. 1864]] Ağır solunum bozukluğunda veya tek taraflı diyafragma paralizisinde, işlev gören tarafta interskalen ya da servikal pleksus bloğuna bağlı frenik blok ağır sonuç doğurabilir. [[K7 s. 1865]]</li>
<li><b>Enfeksiyon.</b> Enfekte giriş yerinden ilerleyen iğne kuramsal olarak etkeni sinire ve çevre dokulara taşıyabilir; lokal enfeksiyon göreceli kontrendikasyondur. [[K7 s. 1864]] Kalıcı kateter enfeksiyon odağı olabilir; sistemik enfeksiyonu olan hastadaki risk bilinmemektedir. [[K7 s. 1864]]</li></ul>
<h3>Nörolojik bulguyu yorumlama</h3>
<p>Periferik nöropati veya önceki sinir hasarı, uzamış ya da kalıcı duyu ve motor kayıp olasılığını artırabilir. [[K7 s. 1864]] Süregen nöropatik yakınmalar brakiyal pleksus ve distal üst ekstremite bloklarından sonra alt ekstremite veya gövde bloklarına göre daha sıktır. [[K7 s. 1864]]</p>
<p>Mekanizma kesinleşmemiştir; yüksek enjeksiyon basıncına veya vazokonstriktöre bağlı lokal iskemi, lokal anesteziğin nörotoksik etkisi ve doğrudan sinir travması olası açıklamalardır. [[K7 s. 1864]] Hafif parestezi ve hastanın tarif ettiği duyu azalması çoğunlukla kendiliğinden düzelir; hastaya bilgi verip aralıklarla izleyin. [[K7 s. 1864–1865]] Süren motor kayıp, duyunun tamamen kaybı veya şiddetli ağrıda cerrahi ekiple görüşerek nöroloji değerlendirmesi ve sinir iletim çalışması düşünün. [[K7 s. 1865]]</p>
<h3>Sistemik toksisite ve dolaşım kollapsı</h3>
<div class="viz"><div class="viz-head">Toksisiteyi tanımadan dirençli kollapsa</div>
<div data-viz="kl23a_kollaps">
<p><b>Tanı · Nöbet veya kollaps → Sistemik toksisiteyi tanı.</b> Lokal anesteziğin damar içine verilmesi veya damar çevresinden emilmesiyle nöbet ya da dolaşım kollapsı gelişebilir. [[K7 s. 1865]] Destek önlemlerini hemen başlatın. [[K7 s. 1865]]</p>
<p><b>Destek · Dolaşım kollapsı → Yardım ve resüsitasyon.</b> Kardiyovasküler kollapsta yardım çağırın ve kardiyopulmoner resüsitasyona başlayın. [[K7 s. 1865]]</p>
<p><b>İlaç seçimi · Azaltılmış adrenalin dozları → İntravenöz lipid emülsiyonu.</b> Adrenalini azaltılmış dozlarda kademeli verin ve intravenöz lipid emülsiyonunu infüze edin. [[K7 s. 1865]]</p>
<p><b>Kaçınılacak ilaçlar · Antiaritmik olarak lidokain → Beta bloker, KKB, vazopressin.</b> Lidokaini antiaritmik olarak kullanmaktan, beta blokerlerden, kalsiyum kanal blokerlerinden ve vazopressinden kaçının. [[K7 s. 1865]]</p>
<p><b>Yanıtsız kollaps · Diğer önlemler başarısız → Baypas için hazırlık.</b> Diğer girişimlere karşın kollaps sürüyorsa kardiyopulmoner baypas için hazırlanın. [[K7 s. 1865]]</p>
</div><p class="viz-cap" aria-live="polite">Kollapsta resüsitasyonun ilaç seçimlerini ve yanıtsızlık durumunda sonraki adımı izleyin. [[K7 s. 1865]]</p></div>
<p>Damar içine enjeksiyon veya damar çevresinden emilim <a href="#/dersler/farmakoloji/11a">lokal anestezik sistemik toksisitesine</a> yol açabilir; nöbet ve kardiyovasküler kollaps geliştiğinde destek hemen başlar. [[K7 s. 1865]] Kollapsta yardım çağırın, kardiyopulmoner resüsitasyona başlayın, azaltılmış adrenalin dozlarını kademeli verin ve intravenöz lipid emülsiyonu uygulayın; diğer önlemler başarısızsa kardiyopulmoner baypasa hazırlanın. [[K7 s. 1865]]</p>
<p>Standart ileri yaşam desteğinden ayrılan ilaç seçimlerini hatırlayın: antiaritmik olarak lidokainden, ayrıca beta blokerlerden, kalsiyum kanal blokerlerinden ve vazopressinden kaçının. [[K7 s. 1865]]</p>
<h3>İğne cilde değmeden önce</h3>
<ul><li><b>İlaç.</b> <a href="#/dersler/farmakoloji/11b">Lokal anesteziği</a> seçerken istenen başlangıç hızını, etki süresini ve duyusal blok ile motor blok dengesini belirleyin; sistemik toksisite ve bölgeye özgü riskleri hesaba katın. [[K7 s. 1865]]</li>
<li><b>Ortam.</b> Standart anestezi monitörleri, ek oksijen, resüsitasyon ilaçları ve ekipmanı hemen ulaşılabilir olmalıdır. [[K7 s. 1860]] [[K7 s. 1866]] Nabız oksimetresi, noninvaziv kan basıncı ve EKG ile izleyin; soluk sonu karbondioksit ve inspire edilen oksijen fraksiyonu ölçümü de yapılabilmelidir. [[K7 s. 1866]]</li>
<li><b>Hasta ve uygulayıcı.</b> Pozisyon hastaya rahatlık, uygulayıcıya ergonomik çalışma olanağı sağlamalıdır. [[K7 s. 1866]] Anksiyete ve rahatsızlığı azaltmak için intravenöz premedikasyon düşünülebilir; sık kullanılan kısa etkili benzodiazepin ve opioid hastanın sözel uyarıya yanıtı korunacak şekilde titre edilir. [[K7 s. 1866]] Tüm işlem boyunca steril teknik uygulanır. [[K7 s. 1866]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="kl23a-teknik">
<h2>Alan bloğu, parestezi ve motor yanıt</h2>
<p class="intro">Alan bloğunda hedef terminal deri dallarıdır; sinir stimülasyonunda ise iğne ucunun motor sinire yakınlığı, oluşan kas yanıtıyla değerlendirilir. [[K7 s. 1866]] [[K7 s. 1868]]</p>
<div class="viz"><div class="viz-head">Uyarı akımı nasıl yorumlanır?</div><div data-viz="kl23a_uyari">
<p><b>0,2 mA altında · Motor yanıt &lt; 0,2 mA → İntranöral konum kuşkusu → Kesin yerleşim ölçütü yok.</b> Bu eşikteki kasılmanın iğne ucunun sinir içinde olduğunu gösterdiğine ilişkin kanıt sınırlıdır. [[K7 s. 1868]]</p>
<p><b>0,2–0,5 mA · Motor yanıt 0,2–0,5 mA → Sık kullanılan enjeksiyon aralığı → Bölünmüş dozlar ve aspirasyon.</b> Çoğu uygulayıcı bu aralıkta motor yanıt aldığında lokal anesteziği verir; erişkinde çoğu blokta toplam hacim 30–40 mL’dir. [[K7 s. 1868]]</p>
<p><b>0,5 mA ölçütü · Motor yanıt için &lt; 0,5 mA → Yaygın kullanılan hedef → Her blok için kanıt sınırlı.</b> İğnenin daha düşük akımda yanıt alınana dek yönlendirilmesi yaygındır; tek bir akım tüm girişimler için doğrulanmamıştır. [[K7 s. 1868]]</p>
</div><p class="viz-cap" aria-live="polite">Motor yanıt alınan akımı seçin ve bu bulgudan hangi sonucun çıkarılabileceğini inceleyin. [[K7 s. 1868]]</p></div>
<h3>Alan bloğu hangi sahayı kapsar?</h3>
<p>Cerrahlar insizyon ağrısını azaltmak için terminal kutanöz sinirlerin dağılım alanına lokal anestezik enjekte edebilir; küçük, yüzeyel girişimlerde alan bloğu tek başına veya başka bir tekniğe ek olarak kullanılabilir. [[K7 s. 1866]]</p>
<ul><li>Boyun veya omuz girişiminde yüzeyel servikal pleksusun kutanöz dalları hedeflenebilir. [[K7 s. 1866]]</li><li>Dirseğin proksimalinde, kolun iç yüzündeki bir girişimde brakiyal pleksus bloğu interkostobrakiyal alan bloğuyla tamamlanabilir. [[K7 s. 1866–1867]]</li><li>Ayak bileği bloğunun bir parçası olarak ayak ve ayak bileğini innerve eden subkutan sinirler hedeflenebilir. [[K7 s. 1866]]</li></ul>
<p>Enjekte edilen sıvı cerrahi anatomiyi örter ya da biçimini bozarsa alan bloğu istenmeyebilir; enfeksiyonun yol açtığı doku asidozu da lokal anesteziğin etkisini engelleyebilir. [[K7 s. 1866]]</p>
<h3>Parestezi olduğunda</h3>
<p>Eskiden iğne, yüzey işaretleri ve anatomik ilişkiler kılavuzluğunda sinire veya pleksusa ilerletilirdi; duyu sinirine temas, dağılım alanında anormal bir his oluştururdu. [[K7 s. 1867]] Bugün sinirin yerini belirlemek için parestezi arama yöntemi nadiren öğretilir; parestezi hissedilirse iğnenin yönü değiştirilir. [[K7 s. 1867]] Enjeksiyon sırasında ortaya çıkan parestezi, iğne ucunun sinir içinde olabileceğine işaret eder. [[K7 s. 1867]]</p>
<h3>Stimülatör devresi ve enjeksiyon</h3>
<p>Pille çalışan stimülatör, iğne göbeğine bağlı kablo üzerinden 0–5 mA akım verir; uyarı sıklığı genellikle 1 veya 2 Hz’dir. [[K7 s. 1868]] İğnenin yalıtımı akımı uçta yoğunlaştırır, hastaya takılan dönüş elektrodu devreyi tamamlar. [[K7 s. 1868]] Motor sinirin yakınında o sinire özgü kasılma görülür. [[K7 s. 1868]]</p>
<p>Kasılma elde etmek için iğne sıklıkla 0,5 mA’in altında yanıt alınana kadar yönlendirilir; bu değerin her blokta geçerli olduğunu destekleyen kanıt sınırlıdır. [[K7 s. 1868]] Benzer biçimde 0,2 mA’in altındaki yanıtın intranöral konumu kesin gösterdiği söylenemez. [[K7 s. 1868]] Uygulamada çoğu klinisyen 0,2–0,5 mA ile motor yanıt aldığında enjeksiyon yapar. [[K7 s. 1868]] Erişkinde bu teknikle yapılan blokların çoğunda toplam 30–40 mL lokal anestezik bölünmüş dozlarla verilir ve dozlar arasında nazikçe aspirasyon yapılır. [[K7 s. 1868]]</p>
</section>

<section class="wrap blk ders-sec" id="kl23a-ultrason">
<h2>Probu ve iğne düzlemini seçmek</h2>
<p class="intro">Ultrason, siniri bulma ve iğneye yön verme eğitiminde başlıca yöntemdir; tek başına ya da sinir stimülasyonuyla birlikte kullanılabilir. [[K7 s. 1868–1869]]</p>
<div class="viz"><div class="viz-head">Probun temas yüzünü tanıyın</div><div data-viz="kl23a_problar">
<p><b>Lineer dizi · Düz temas yüzü.</b> Lineer prob görüntü geometrisini korur; iğne dik ilerlediğinde iğnenin görünürlüğü azalır. [[K7 s. 1869]]</p>
<p><b>Konveks dizi · Eğri temas yüzü.</b> Derin hedefte eğri dizi, dik ilerleyen iğneden daha fazla sesin proba dönmesini sağlayabilir. [[K7 s. 1869–1870]]</p>
</div><p class="viz-cap" aria-live="polite">Düz ve eğri yüzleri seçerek hedef derinliği ile iğne görünürlüğü arasındaki ilişkiyi inceleyin. [[K7 s. 1869–1870]]</p></div>
<h3>Ekrandaki gri ton nereden gelir?</h3>
<p>Probdaki piezoelektrik kristaller 1–20 MHz ses dalgaları yayar; farklı yoğunluktaki dokular bu dalgaları farklı ölçülerde geri yansıtır. [[K7 s. 1869]] Geri dönen ses kristalleri deforme ederek voltaj oluşturur; sinyalin genliği ve dönüş zamanı iki boyutlu gri tonlu görüntüye dönüştürülür. [[K7 s. 1869]] <a href="#/dersler/fizik/23">Ultrason fiziği</a></p>
<p>Ekojenite, dokunun sesi ne ölçüde ilettiğini veya yansıttığını anlatır. [[K7 s. 1869]] Sesin kolay geçtiği hipoekoik yapılar koyu veya siyah, daha çok ses yansıtan hiperekoik yapılar parlak veya beyaz görünür. [[K7 s. 1869]]</p>
<h3>Önce derinlik, sonra iğnenin açısı</h3>
<ul><li><b>Yüzeyel hedef.</b> Yüksek frekansta çözünürlük artar, doku penetrasyonu azalır; yüzeyel sinirlerde bu sayede daha net görüntü elde edilir. [[K7 s. 1869]] Lineer dizilim görüntü geometrisini koruduğu için sıklıkla ilk tercihtir. [[K7 s. 1869]]</li>
<li><b>Derin hedef.</b> Düşük frekans daha derine ulaşır, ancak görüntü ayrıntısı azalır. [[K7 s. 1869]] Derin sinire ulaşmak için iğne dik bir seyir izlediğinde lineer probla iğneyi görmek güçleşir; konveks prob iğneden dönen sesi artırarak görüntüyü iyileştirebilir. [[K7 s. 1869–1870]]</li></ul>
<h3>Sinirin ekseni ile iğnenin düzlemini ayırın</h3>
<p>Sinir en iyi kısa eksende, yani enine kesitte görülür; karakteristik görünüm bal peteğini andırır. [[K7 s. 1869]] İğne için kullanılan “düzlem içi” ve “düzlem dışı” terimleri ise iğnenin ultrason demetinin düzlemine göre seyrini anlatır. [[K7 s. 1869–1870]]</p>
<div class="viz"><div class="viz-head">İğnenin görüntü düzlemindeki izi</div><div data-viz="kl23a_duzlem">
<p><b>Düzlem içi · İğnenin gövdesi.</b> İğne ses düzlemi boyunca ilerler; gövdeyi hedefe yaklaşırken izlemek mümkündür. [[K7 s. 1869–1870]]</p>
<p><b>Düzlem dışı · İğne ile düzlemin kesişimi.</b> İğne ses düzlemini keser; kesişim görüntüsü tek başına gövdenin tüm seyrini göstermez. [[K7 s. 1869–1870]]</p>
</div><p class="viz-cap" aria-live="polite">İki yaklaşımı seçerek iğne gövdesinin ne kadarının görüntü düzleminde kaldığını karşılaştırın. [[K7 s. 1869–1870]]</p></div>
<p>Düzlem içi yaklaşımda iğne ses düzlemine paralel ilerler; hedefe yaklaşırken ve çevredeki yapılardan geçerken gövdesinin tamamı izlenebildiği için bu yaklaşım daha sık kullanılır. [[K7 s. 1869]] Düzlem dışı yaklaşımda iğne ses düzlemine paralel değildir. [[K7 s. 1869]]</p>
<p>Tek başına stimülasyondan farklı olarak ultrason, enjeksiyonun son hacmini gözlenen yayılıma göre ayarlamayı sağlar. [[K7 s. 1869]] Genellikle hedef sinirin çevresini saran bir yayılım aranır; bunun için çoğu kez daha küçük bir toplam hacim, 10–30 mL yeterli olur. [[K7 s. 1869]]</p>
</section>

<section class="wrap blk ders-sec" id="kl23a-kateter">
<h2>Tek enjeksiyonun süresi yetmeyecekse</h2>
<p class="intro">Sürekli periferik sinir bloğunda perkütan kateter sinirin yanına yerleştirilir; kateterden verilen lokal anestezik bloğun süresini uzatır. [[K7 s. 1871–1872]]</p>
<div class="viz"><div class="viz-head">Kateterin cilt girişini ve ucunu bulun</div><div data-viz="kl23a_kateter">
<p><b>Cilt girişi · Perkütan geçiş.</b> Kateter perkütan olarak yerleştirilir. [[K7 s. 1871–1872]]</p>
<p><b>Kateter ucu · İnfüzyon yeri.</b> Lokal anestezik sinire komşu kateterden verilerek bloğun süresi uzatılır. [[K7 s. 1871–1872]]</p>
<p><b>Periferik sinir · Hedef yapı.</b> Hedef, kateter ucunun periferik sinirin yanında kalmasıdır. [[K7 s. 1871–1872]]</p>
</div><p class="viz-cap" aria-live="polite">Cilt girişinden ilerleyerek sinirin yanındaki kateter ucunu belirleyin. [[K7 s. 1871–1872]]</p></div>
<h3>Kim yarar görebilir?</h3>
<p>Kateter genellikle oral analjeziklerle kontrolü güç olacak ve tek enjeksiyonun etki süresinden önce geçmesi beklenmeyen ameliyat sonrası ağrı için ayrılır. [[K7 s. 1873]] Kronik ağrı veya opioid toleransı varlığında da perinöral infüzyon uygun analjezi sağlayabilir. [[K7 s. 1863]]</p>
<ul><li><b>Ağrı ve uyku.</b> İstirahatte ve hareketle ağrı, ek analjezik gereksinimi, opioide bağlı yan etkiler ve uyku bozukluğu azalabilir. [[K7 s. 1871]]</li>
<li><b>İşlev ve taburculuk.</b> Bazı hastalarda memnuniyet, yürüme ve işlevsellik artabilir; pasif eklem hareketlerine daha erken dönülebilir. [[K7 s. 1871]] Taburculuğa hazır olma süresi ve hastaneden ya da rehabilitasyon merkezinden fiilen ayrılana kadar geçen süre kısalabilir. [[K7 s. 1871]]</li>
<li><b>Kalıcı ağrı.</b> Erken ameliyat sonrası dönemde siyatik, femoral veya paravertebral perinöral infüzyonun kronik cerrahi sonrası ağrı riskini azaltabileceğini düşündüren bulgular vardır. [[K7 s. 1871]]</li></ul>
<h3>Kateter ve infüzyon seçimi</h3>
<p>Kateter uyarı ileten veya iletmeyen, esnek veya görece sert yapıda olabilir; iğne içinden geçirilen, iğne üzerine yerleşen ve sütür tipi tasarımlar vardır. [[K7 s. 1871]] Tek bir tasarımın daha iyi sonuç verdiğine ilişkin kanıt sınırlıdır. [[K7 s. 1871]]</p>
<p>İnfüzyonda duyusal bloğun motor bloğa oranı daha elverişli olduğundan hemen her zaman ropivakain veya bupivakain gibi uzun etkili ajanlar seçilir. [[K7 s. 1871]] Motor bloğu sınırlamak amacıyla sıklıkla %0,1–0,2 ropivakain veya bupivakain kullanılır; ancak eldeki kanıtlar etkiyi belirleyenin konsantrasyondan çok toplam ilaç kütlesi olduğunu düşündürür. [[K7 s. 1871]]</p>
<p>İlaç yalnız hasta kontrollü ya da otomatik boluslar hâlinde, yalnız bazal infüzyonla veya sık uygulandığı gibi her ikisi birlikte verilebilir. [[K7 s. 1871]] Tek enjeksiyon uygulamasından farklı olarak perinöral infüzyona eklenen hiçbir adjuvanın yararı gösterilmemiştir. [[K7 s. 1871]] Küçük, taşınabilir elastomerik veya elektronik pompalarla hastane dışında da infüzyon sürdürülebilir. [[K7 s. 1871–1873]]</p>
<h3>İzlemde hangi risk aranır?</h3>
<ul><li>Ciddi komplikasyonlar görece seyrektir; sistemik lokal anestezik toksisitesi, kateterin içeride kalması, sinir hasarı ve enfeksiyon bunlar arasındadır. [[K7 s. 1873]]</li>
<li>Kateter kaldıkça bakteriyel kolonizasyon artar; enfeksiyon belirti ve bulguları izlenir. [[K7 s. 1864]] Kateter yarar sağlıyor ve enfeksiyon kuşkusu bulunmuyorsa çıkarılması için sabit bir zaman noktası tanımlanmamıştır. [[K7 s. 1864]]</li>
<li>Femoral siniri etkileyen infüzyon düşme riskini artırır; etkisi başlıca femoral bloktan kaynaklanan fasyal plan blokları da buna dahildir. [[K7 s. 1873]] Artışın büyüklüğü ve duyu, motor işlev ya da propriyosepsiyon kaybının göreli katkısı bilinmemektedir. [[K7 s. 1873]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="kl23a-fasya">
<h2>İğnenin hedefi sinirden plana kayınca</h2>
<p class="intro">Fasyal plan bloğunda lokal anestezik, hedef sinirlerin seyrettiği doku planına yüksek hacimde bırakılır. [[K7 s. 1860]] [[K7 s. 1874]]</p>
<div class="viz"><div class="viz-head">Enjeksiyon hedefi ve yayılım</div><div data-viz="kl23a_fasya">
<p><b>Sinir çevresi · Belirli sinirin blokajı.</b> Doğrudan çevresine enjeksiyon yapıldığında belirli siniri bloke etme olasılığı daha yüksektir. [[K7 s. 1874]]</p>
<p><b>Fasyal plan · Birden çok sinire yayılım.</b> Plana verilen yüksek hacim birden çok sinire ulaşabilir; belirli bir sinirde bloğun başarısı daha az öngörülebilir. [[K7 s. 1874]]</p>
</div><p class="viz-cap" aria-live="polite">Hedefi değiştirerek belirli bir sinirin çevresine enjeksiyonu fasyal plan boyunca yayılımla karşılaştırın. [[K7 s. 1874]]</p></div>
<p>Fasyal plan blokları geleneksel alt ekstremite periferik sinir bloklarına veya torasik epidural analjeziye bir seçenek olarak yaygınlaşmıştır. [[K7 s. 1874]] Seçim yaparken iki ayrı soruyu yanıtlayın: Tek girişle kaç sinirin alanına ulaşılabilir ve cerrahi için yeterli yoğunlukta blok beklenir mi? [[K7 s. 1874]]</p>
<ul><li><b>Kapsama alanı.</b> Geleneksel yaklaşımda ayrı enjeksiyonlar gerektirebilecek birden çok sinir veya dermatom, uygun bir plana tek enjeksiyonla bloke edilebilir. [[K7 s. 1874]] Plan bloklarının genellikle daha yüzeyel olması ve giriş sayısını azaltabilmesi güvenlik açısından avantaj sağlayabilir. [[K7 s. 1874]]</li>
<li><b>Hacim ve yoğunluk.</b> Geniş yayılım için gereken hacim arttığında genellikle lokal anestezik konsantrasyonu düşürülür; bunun sonucunda cerrahi anestezi sağlama olasılığı azalır. [[K7 s. 1874]]</li>
<li><b>Hedefe ulaşma.</b> Anestezik doğrudan sinirin çevresine bırakılmadığı için belirli bir siniri başarıyla bloke etme olasılığı doğrudan perinöral enjeksiyona göre daha düşüktür. [[K7 s. 1874]] Bu nedenle fasyal plan bloğu özellikle amaç analjezi olduğunda elverişlidir. [[K7 s. 1874]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="kl23a-p1">
<h2>Part I · Doğru / yanlış</h2>
<p>Her önermeyi bağımsız olarak yanıtlayın.</p>
<div class="viz"><div data-viz="mtf" data-q="kl23a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23a-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="kl23a-p2">
<h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Sözlü sınav açılışı</h3><p>Ameliyattan sonra oral analjeziklerle kontrolü güç ve tek enjeksiyonun etkisini aşacak ağrı bekleniyor. [[K7 s. 1873]] Bu durumda hastaya sürekli periferik blok önerip önermeyeceğinize nasıl karar verirsiniz?</p></div>
<h3>Cevap iskeleti</h3>
<ol class="iskelet">
<li>Öykü, muayene, önceki nörolojik bulgular, antikoagülasyon ve giriş yerinde enfeksiyon üzerinden bireysel riski tartarım. [[K7 s. 1863–1864]]</li>
<li>Cerrahla operasyon alanını, turnikeyi, greft sahasını ve ağrının beklenen süresini konuşup kapsanması gereken siniri belirlerim. [[K7 s. 1863]]</li>
<li>Standart monitörizasyon, oksijen ve resüsitasyon olanaklarını hazırlar, sözel yanıtı koruyan premedikasyon ve steril teknik planlarım. [[K7 s. 1866]]</li>
<li>Hedef derinliği ve iğnenin açısına göre probu seçer, ultrasonla iğne ve anestezik yayılımını izlerim. [[K7 s. 1869]]</li>
<li>Perkütan kateter ucunu sinire komşu yerleştirir, uzun etkili lokal anesteziği bazal infüzyon, bolus veya ikisiyle uygularım. [[K7 s. 1871–1872]]</li>
<li>Analjezinin sağladığı yararı, enfeksiyon bulgularını ve yeni nörolojik yakınmaları izler, femoral tutulumda düşme riskini hesaba katarım. [[K7 s. 1864–1865]] [[K7 s. 1873]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Enine sinir kesitini, düzlem içi iğne seyrini ve sinirin çevresine yayılan lokal anesteziği çizin; sürekli blokta kateter ucunun yerini gösterin. [[K7 s. 1869]] [[K7 s. 1872]]</div>
<h3>Olası ek sorular</h3><ul><li>Tek başına stimülasyonla enjeksiyon hacmine ve motor yanıta nasıl karar verirsiniz?</li><li>Hangi nörolojik bulgular ileri incelemeyi gerektirir?</li><li>Fasyal plan bloğunda geniş bir alanın kapsanması neden cerrahi anesteziyi garanti etmez?</li></ul>
</section>

<section class="wrap blk ders-sec" id="kl23a-ozet">
<h2>Özet</h2><ul class="ozet">
<li>Hasta seçiminde iki ayrı gereksinimi belirleyin: ameliyat alanının kapsamı ve analjezinin sürmesi gereken süre. [[K7 s. 1863]]</li>
<li>Blok öncesinde hastaya özgü riskleri değerlendirin; standart monitörler, oksijen ve resüsitasyon donanımı hemen erişilebilir olsun. [[K7 s. 1864–1866]]</li>
<li>Stimülatörle alınan motor yanıt sinire yakınlığı düşündürür; tek bir akım sınırı intranöral konumu kanıtlamaz. [[K7 s. 1868]]</li>
<li>Ultrasonla izlenen çevresel yayılım enjeksiyonun son hacmine yön verir. [[K7 s. 1869]]</li>
<li>Perinöral kateter tek enjeksiyonun süresini aşan analjezi sağlayabilir; femoral tutulumda düşme riski artar. [[K7 s. 1871]] [[K7 s. 1873]]</li>
<li>Fasyal plan bloğunda geniş yayılım analjezi için elverişlidir; belirli bir sinirde yoğun cerrahi blok daha az öngörülebilir. [[K7 s. 1874]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23a"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/22e">← Nöroaksiyel blok komplikasyonları (PDPH, hematom, total spinal, TNS)</a><a href="#/dersler/klinik/23b">Sonraki: Brakiyal pleksus blokları (interskalen, supraklaviküler, infraklaviküler, aksiller) →</a></nav>
</section>`
};
