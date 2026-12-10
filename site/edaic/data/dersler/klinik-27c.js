VERI.sorular = VERI.sorular || {};
VERI.sorular['kl27c-1'] = {
  no: 1, kok: 'Farkındalık ve ameliyat sonrası görme kaybı', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 2347–2349]]',
  onermeler: [
    { t: 'BIS izlemi, uygun volatil ajan konsantrasyonu kullanımına göre farkındalığı azaltmıştır.', d: false, n: 'Randomize çalışmalarda bu üstünlük gösterilmemiştir. [[K7 s. 2348]]' },
    { t: 'Baş pinlerle sabitlenmiş ve gözlere bası yokken iskemik optik nöropati gelişebilir.', d: true, n: 'Doğrudan göz basısı olmadan da İON bildirilmiştir. [[K7 s. 2349]]' },
    { t: 'Monitörize bakımda orta derecede sedasyon alan hastanın işlemi hatırlaması beklenebilir.', d: true, n: 'Bu olasılık hastaya işlemden önce açıklanmalıdır. [[K7 s. 2347]]' },
    { t: 'İskemik optik nöropatide görme yakınması mutlaka uyanma anında başlar.', d: false, n: 'Belirtiler çoğunlukla uyanmada görülse de ameliyattan 12 gün sonra bildirilmiş olgular vardır. [[K7 s. 2349]]' },
    { t: 'Kornea abrazyonu genellikle kalıcı hasarla sonuçlanır.', d: false, n: 'Çoğu abrazyon 72 saat içinde iyileşir. [[K7 s. 2349]]' },
  ],
};
VERI.sorular['kl27c-2'] = {
  no: 2, kok: 'Spinal anestezide arrest ve işitme kaybı', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 2350–2351]]',
  onermeler: [
    { t: 'İlk spinal arrest serisinde arrest öncesinde nabız ve basınç giderek düşmüştür.', d: true, n: 'Bu seyir serideki 14 hastanın tamamında görülmüştür. [[K7 s. 2350]]' },
    { t: 'Bu serideki hastaların tümüne aşırı doz lokal anestezik verilmiştir.', d: false, n: 'T4’e ulaşan blok, uygun lokal anestezik dozlarıyla oluşmuştur. [[K7 s. 2350]]' },
    { t: 'Geniş sempatik blok, vagal tonusun baskın kalmasına yol açabilir.', d: true, n: 'Bu mekanizma spinal anestezideki derin bradikardiyle ilişkilendirilmiştir. [[K7 s. 2350]]' },
    { t: 'Dural ponksiyon sonrasında düşük frekansta işitme kaybı gelişebilir.', d: true, n: 'Bu kayıp BOS kaçağına bağlanmıştır. [[K7 s. 2351]]' },
    { t: 'Genel anestezi sonrası işitme kaybında orta kulak barotravması düşünülebilir.', d: true, n: 'Diğer olası nedenler vasküler hasar ve ilaç ototoksisitesidir. [[K7 s. 2351]]' },
  ],
};
VERI.sorular['kl27c-3'] = {
  no: 3, kok: 'Perioperatif aşırı duyarlılık', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 2352–2361]]',
  onermeler: [
    { t: 'Tip IV reaksiyonda hücre yüzeyinde IgE çapraz bağlanması belirleyicidir.', d: false, n: 'Tip IV yanıt antijene duyarlanmış CD4+ T lenfositleriyle gelişir. [[K7 s. 2352]]' },
    { t: 'Uygun bulgularla birlikte yüksek triptaz mast hücresi aktivasyonunu destekler.', d: true, n: 'Serum triptazı anafilaksi tanısını desteklemek için kullanılır. [[K7 s. 2353]]' },
    { t: 'ACE inhibisyonu bradikinin yıkımını hızlandırır.', d: false, n: 'ACE bradikinini inaktive ettiğinden ACE inhibisyonuyla bradikinin birikebilir. [[K7 s. 2355]]' },
    { t: 'Lateks anafilaksisinin belirtileri ilk temastan bir saatten daha geç başlayabilir.', d: true, n: 'Gecikme nedeniyle sorumlu etken ilaç veya kan ürünü sanılabilir. [[K7 s. 2360]]' },
    { t: 'Protaminin anafilaktoid reaksiyonunda pulmoner hipertansiyon ve sistemik hipotansiyon birlikte görülebilir.', d: true, n: 'Bu birliktelik, protaminin daha sık görülen vazodilatör hipotansiyonundan ayrı bir tablodur. [[K7 s. 2361]]' },
  ],
};
SAYFALAR['dersler/klinik/27c'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 27 · Ders 27c',
  baslik: 'Anestezi altında farkındalık, görme kaybı (POVL), spinal arrest ve anafilaksi',
  lede: 'Hasta ameliyatı hatırladığını söylediğinde ne sorarsınız? Spinal anestezide yavaşlayan nabız veya indüksiyondan sonra başlayan bronkospazm yaklaşımınızı nasıl değiştirir?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">
<button type="button" data-scroll="kl27c-fark">Farkındalık</button>
<button type="button" data-scroll="kl27c-kornea">Kornea</button>
<button type="button" data-scroll="kl27c-povl">Görme kaybı</button>
<button type="button" data-scroll="kl27c-spinal">Spinal arrest</button>
<button type="button" data-scroll="kl27c-isitme">İşitme</button>
<button type="button" data-scroll="kl27c-tip">Aşırı duyarlılık</button>
<button type="button" data-scroll="kl27c-odem">Anjiyoödem</button>
<button type="button" data-scroll="kl27c-ana">Anafilaksi</button>
<button type="button" data-scroll="kl27c-tetik">Tetikleyiciler</button>
<button type="button" data-scroll="kl27c-p1">Part I</button>
<button type="button" data-scroll="kl27c-p2">Part II</button>
<button type="button" data-scroll="kl27c-ozet">Özet</button>
</nav>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-fark">
<h2>Genel anestezi sırasında ne hatırlanabilir?</h2>
<p class="intro">Paralizi sırasında çevresini algılayıp bunu belli edememek, hastaların genel anesteziye ilişkin başlıca korkularındandır. [[K7 s. 2346]]</p>
<div class="viz"><div class="viz-head"><h3>İlaç sırası ve volatil sunumu farkındalık penceresini nasıl açar?</h3></div>
<div data-viz="kl27c_fark"><p><b>Genel anestezi.</b> Genel anestezi sırasında hatırlama bildirildiğinde volatil ajan sunumunu, olası vaporizatör arızasını ve ilaç uygulama kaydını gözden geçirin. [[K7 s. 2347–2348]]</p>
<p><b>Uyanık paralizisi.</b> Paralizanın indüksiyondan önce verilmiş olması, özellikle etiketleme ve ilaç uygulama hatasını düşündürür. [[K7 s. 2347]]</p>
<p><b>Sedasyon.</b> Monitörize bakımda sedasyon sırasında algı korunabilir, hastanın beklentisi işlemden önce açıklığa kavuşturulmalıdır. [[K7 s. 2347]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Medya haberleri bu korkunun yayılmasına katkıda bulunmuştur. [[K7 s. 2346]] İstenmeyen farkındalığın ardından hafif kaygıdan travma sonrası stres bozukluğuna kadar değişen belirtiler görülebilir. [[K7 s. 2346]] Uyku bozukluğu, kâbuslar ve sosyal yaşamda güçlük, ameliyat sonrasındaki görüşmede sorulabilecek yakınmalardır. [[K7 s. 2346]]</p>
<h3>Oranları hangi payda ile okumalı?</h3>
<ul>
<li><b>Kapanmış dosyalar.</b> Gerçek sıklığı ölçmek güçtür. [[K7 s. 2346]] ASA veri tabanındaki kapanmış tazminat dosyalarının yaklaşık %2’si farkındalıkla ilgilidir. [[K7 s. 2346–2347]] İngiltere NHS kayıtlarında 1995–2007 arasındaki ilgili 93 başvurudan 19’u uyanıkken paraliziye ilişkindir. [[K7 s. 2347]]</li>
<li><b>Ameliyat türü.</b> Majör travma, obstetri ve büyük kalp cerrahisi farkındalıkla en sık ilişkilendirilen girişimlerdir. [[K7 s. 2347]] Kimi zaman hastanın tolere edebildiği anestezi derinliği azdır ve farkındalık buna bağlı olabilir. [[K7 s. 2347]] Eski çalışmalarda majör travma cerrahisinde ameliyatı hatırlama oranı %43’e kadar çıkmıştır. [[K7 s. 2347]] Kalp cerrahisinde farkındalık için %1,5, sezaryende %0,4 bildirilmiştir. [[K7 s. 2347]]</li>
<li><b>Hastanın yaşadığı olay.</b> ASA’nın 1999’a kadar topladığı 79 dosyanın yaklaşık %20’sinde hasta uyanıkken paralize olmuştur. [[K7 s. 2347]] Kalan başvurular genel anestezi altındaki olayların hatırlanmasına ilişkindir. [[K7 s. 2347]] Sonraki dönemde veri tabanına 71 olgu daha eklenmiştir. [[K7 s. 2347]]</li>
</ul>
<h3>Önce nedeni ve beklentiyi ayırt edin</h3>
<ul>
<li><b>İlaç ve cihaz.</b> Uyanık paralizisi dosyalarının çoğu yanlış etiketleme veya uygulama sırası hatasına, örneğin indüksiyondan önce kas gevşetici verilmesine bağlanmıştır. [[K7 s. 2347]] Vaporizatör arızasıyla inhalasyon anesteziğinin yetersiz iletilmesi de özgül bir nedendir. [[K7 s. 2347]]</li>
<li><b>Gereksinim.</b> Uzun süreli madde kullanımı anestezik gereksinimini artırabilir ve bu artış karşılanmazsa farkındalık gelişebilir. [[K7 s. 2347]] Volatil ajan kullanılmadan genel anestezi alan kadınlarda hatırlamaya ilişkin başvurular daha sık görülmüştür. [[K7 s. 2347]]</li>
<li><b>Onam.</b> Bazı klinisyenler genel anestezi onamında hatırlama olasılığını ve bunu azaltmak için alacakları önlemleri açıklar. [[K7 s. 2347]] Bu konuşma özellikle farkındalıkla daha sık ilişkilendirilen ameliyatlarda anlamlıdır. [[K7 s. 2347]]</li>
<li><b>Sedasyon.</b> Lokal veya rejyonal anestezide hastanın neyi duymak ya da hatırlamak istediğini önceden konuşun. [[K7 s. 2347]] Orta derecede sedasyon veya monitörize anestezi bakımı sırasında çevreyi algılamak beklenebilir. [[K7 s. 2347]] Buna karşılık, girişimi izlemek ve kontrolü elinde tutmak isteyen bir hasta sedasyonun anılarını silmesinden rahatsız olabilir. [[K7 s. 2347]]</li>
</ul>
<h3>Ameliyatta korunma ve sonrasında görüşme</h3>
<p>Volatil ajanı amnezi sağlayacak düzeyde verin. [[K7 s. 2347]] Bu düzeye ulaşılamıyorsa benzodiazepin, skopolamin veya her ikisi düşünülebilir. [[K7 s. 2347–2348]] Hastanın hareket etmesi anestezi derinliğinin yetersizliğine işaret edebilir. [[K7 s. 2348]] Varsa ekspirasyon sonu anestezik gaz konsantrasyonlarını ve verilen amnezik ilaç dozlarını kaydedin. [[K7 s. 2348]]</p>
<p>Bispektral indeks (BIS) ve benzeri monitörler yardımcı olabilir. [[K7 s. 2348]] Randomize çalışmalarda BIS, uygun volatil ajan konsantrasyonu kullanımıyla karşılaştırıldığında farkındalık sıklığını azaltmamıştır. [[K7 s. 2348]]</p>
<p>Ameliyat sonrası vizitte hasta bir olayı hatırlıyorsa deneyimi kendi sözleriyle ayrıntılı anlatmasına fırsat verin, empatiyle yaklaşın, sorularını yanıtlayın ve gerekirse psikolojik danışmanlığa yönlendirin. [[K7 s. 2348]] Kuzey Amerika farkındalık kayıt sistemine bildirim yapan hastaların çoğu, kaygılarının ele alınış biçiminden memnun kalmamıştır. [[K7 s. 2348]]</p>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-kornea">
<h2>Göz yüzeyi nasıl korunur?</h2>
<p class="intro">Perioperatif göz yaralanmalarının en sık görüleni, genellikle geçici olan kornea abrazyonudur. [[K7 s. 2348]]</p>
<div class="viz"><div class="viz-head"><h3>Kapakları ne zaman ve nasıl korursunuz?</h3></div>
<div data-viz="kl27c_goz"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>ASA serisinde kornea abrazyonuna ilişkin başvuru azdır. [[K7 s. 2348]] Bu dosyaların yalnız %20’sinde bir neden belirlenmiş, %16’sında kalıcı hasar bildirilmiştir. [[K7 s. 2348]] Oftalmik cerrahide hastanın hareketiyle ilişkili körlük dosyaları hem genel anestezi hem monitörize anestezi bakımı sırasında yaşanan olayları içerir. [[K7 s. 2348]]</p>
<ul>
<li><b>İndüksiyon ve taşıma.</b> Bilinç kaybından sonra, entübasyondan önce kapakları bant veya saydam yapışkan örtüyle güvenle kapatın. [[K7 s. 2348]] Oksijen maskesi, örtü, hat ve yastıkların gözlere değmesini önleyin. [[K7 s. 2348]] Monitörize bakım sırasında, taşıma esnasında ve sırtüstü dışındaki pozisyonlarda bu temasa özellikle dikkat edin. [[K7 s. 2348]]</li>
<li><b>Göz cerrahisi.</b> Genel anestezide hareketi önleyecek derinliği ve çoğu olguda kas gevşemesini sağlayın. [[K7 s. 2348]] Monitörize bakımda hareket etmenin tehlikesini hastaya açıklayın. [[K7 s. 2348]] İş birliği yapabilmesi için yalnız minimal sedasyon verilebilir. [[K7 s. 2348]]</li>
<li><b>Uyanma ve izlem.</b> Gözde kalan kayganlaştırıcı merhem bulanık görmeye, bu da gözü ovuşturma isteğine yol açabilir. [[K7 s. 2348–2349]] Kitap, abrazyonun başlangıç tedavisinde topikal anestezik, antibiyotik profilaksisi ve kayganlaştırıcı damla sayar. [[K7 s. 2349]] Çoğu abrazyon 72 saat içinde iyileşir. [[K7 s. 2349]] İyileşme gecikirse veya yakınmalar artarsa göz hastalıkları değerlendirmesi gerekir. [[K7 s. 2349]]</li>
</ul>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-povl">
<h2>Ameliyat sonrası görme kaybı (POVL)</h2>
<p class="intro">Görme keskinliğinin azalmasından tam körlüğe uzanan kayıp en sık kardiyopulmoner baypas, radikal boyun diseksiyonu ve yüzüstü omurga cerrahisinden sonra bildirilmiştir. [[K7 s. 2349]]</p>
<div class="viz"><div class="viz-head"><h3>Yüzüstü hastada göz ve karın ilişkisini inceleyin</h3></div>
<div data-viz="kl27c_pron"></div><p class="viz-cap" aria-live="polite"></p></div>
<p><b>İskemik optik nöropati (İON)</b> ameliyat sonrası görme kaybının en sık nedenidir. [[K7 s. 2349]] ASA görme kaybı kayıt sistemine gönderilen 93 olgunun 83’ünde neden İON olarak belirlenmiştir. [[K7 s. 2349]] Yakınmalar çoğunlukla hasta uyanır uyanmaz vardır, ancak ameliyattan 12 gün sonra bile bildirilmiştir. [[K7 s. 2349]]</p>
<ul>
<li><b>Damar zemini.</b> Olgu bildirimlerinde önceden var olan hipertansiyon, diyabet, koroner arter hastalığı ve sigara öyküsü dikkati çeker. [[K7 s. 2349]] Bunlar ameliyat öncesindeki damar değişikliklerinin rol oynayabileceğini düşündürür. [[K7 s. 2349]]</li>
<li><b>Oksijen sunumu.</b> Omurga cerrahisinde kontrollü hipotansiyon ve anemi, oksijen sunumunu azaltabilmeleri nedeniyle İON ile ilişkilendirilmiştir. [[K7 s. 2349]] Enstrümantasyon uygulanan hastalarda ameliyatın 6 saati ve kan kaybının 1 L’yi aşmasıyla İON arasında ilişki bulunmuştur. [[K7 s. 2349]]</li>
<li><b>Venöz dönüş.</b> Yüzüstü veya baş aşağı kalma ve karna bası venöz çıkışı bozabilir, bu pozisyonlarda ameliyatın uzun sürmesi riske katkıda bulunabilir. [[K7 s. 2349]] Trendelenburg pozisyonunda artan venöz basınç optik sinir kan akımını azaltabilir. [[K7 s. 2349]] Başın pinlerle sabitlendiği, gözlere bası olmayan olgularda da İON görülmüştür. [[K7 s. 2349]]</li>
<li><b>Önlemenin sınırları.</b> Risklerin tümünden kaçınmak güçtür. [[K7 s. 2349]] Kontrollü hipotansiyonun derecesi ve süresi sınırlanabilir, riskli ve ağır anemik hastada transfüzyon düşünülebilir. [[K7 s. 2349]] Yüksek riskte kesintisiz ameliyat süresini kısaltmak için cerrahla aşamalı girişim olasılığını görüşün. [[K7 s. 2349]]</li>
<li><b>Diğer nedenler.</b> Derin hipoperfüzyon veya emboli yükü kortikal körlüğe yol açabilir ve düzelme olasılığı diğer perioperatif görme kaybı nedenlerine göre daha yüksektir. [[K7 s. 2349]] Açı kapanması glokomu, korteks veya retinaya emboli ve posterior reversibl ensefalopati sendromu (PRES) da düşünülmelidir. [[K7 s. 2350]] PRES pariyeto-oksipital bölgelerde beyin ödemiyle ilişkilidir. [[K7 s. 2350]] Yeni görme kaybı acil değerlendirme gerektirir. [[K7 s. 2350]]</li>
</ul>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-spinal">
<h2>Spinal anestezide nabız ve basınç birlikte düşerse</h2>
<p class="intro">Rutin görünen bir spinal anestezide ani arrest seyrektir, ancak arrest öncesindeki ilerleyici bradikardi ve hipotansiyon müdahale fırsatı sunar. [[K7 s. 2350]]</p>
<div class="viz"><div class="viz-head"><h3>T4’e ulaşan blokta kalp hızı ve basınç birlikte düşer</h3></div>
<div data-viz="kl27c_spinal"><p><b>Erken uyarı.</b> Kalp hızıyla birlikte basıncın da giderek düşmesi arrest öncesinde tarif edilen seyirdir. [[K7 s. 2350]]</p>
<p><b>Bradikardi.</b> Erken atropin, giderek ağırlaşan bradikardi döngüsünü kesebilir. [[K7 s. 2350]]</p>
<p><b>Hipotansiyon.</b> Kitap hipotansiyon için efedrin, epinefrin veya diğer vazoaktif ilaçların kademeli dozlarını tarif eder. [[K7 s. 2350]]</p>
<p><b>Arrest.</b> K7, spinal anestezi sırasındaki bu arrest tablosunda ventilasyon ve KPR ile birlikte gecikmeden tam resüsitasyon dozunda atropin ve epinefrin bildirir. [[K7 s. 2350]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="card"><h3>Olgu kartı · Kapanmış 14 dosya</h3>
<p>İlk seride hastaların ortalama yaşı 36, fiziksel durumları ASA I–II idi. [[K7 s. 2350]] Uygun lokal anestezik dozlarına rağmen blok arrest öncesinde T4 düzeyine ulaşmıştı. [[K7 s. 2350]] Spinal indüksiyon ile arrest arasında ortalama 36 dakika vardı ve bütün olgularda öncesinde kalp hızı ve kan basıncı giderek düşmüştü. [[K7 s. 2350]] Arrestin hemen öncesinde en sık bradikardi, hipotansiyon ve siyanoz görüldü. [[K7 s. 2350]]</p>
<p>Ventilasyon desteği, efedrin, atropin, kardiyopulmoner resüsitasyon ve epinefrin uygulandı. [[K7 s. 2350]] Resüsitasyon ortalama 10,9 dakika sürdü, 10 hasta komada kaldı ve bilinci açılan 4 hastada belirgin nörolojik kayıp vardı. [[K7 s. 2350]]</p>
</div>
<p>İlk incelemede sedatiflerin solunum yetersizliği ve hiperkarbi yoluyla katkısı olabileceği düşünülmüştü. [[K7 s. 2350]] Sonraki çalışma sedasyonla ilişkinin zayıf olduğunu, geniş sempatik blok altında karşılıksız kalan vagal tonusun derin bradikardiye yol açtığını bildirdi. [[K7 s. 2350]] Bradikardi ve hipotansiyonun hızla düzeltilmesi ağır bradikardi, tam kalp bloğu veya arreste ilerleme olasılığını azaltabilir. [[K7 s. 2350]]</p>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-isitme">
<h2>Ameliyattan sonra işitme azalırsa</h2>
<p class="intro">Perioperatif işitme kaybı çoğunlukla geçicidir ve fark edilmeyebilir. [[K7 s. 2351]]</p>
<div class="viz"><div class="viz-head"><h3>Dural delikten iç kulağa: öyküye göre olası yol</h3></div>
<div data-viz="kl27c_isitme"><p><b>Dural ponksiyon.</b> Dural ponksiyondan sonra düşük frekansta işitme kaybı sürüyorsa epidural kan yaması yakınmayı giderebilir. [[K7 s. 2351]]</p>
<p><b>Genel anestezi.</b> Barotravma ve vasküler hasarın yanında aminoglikozid veya kıvrım diüretiği gibi ilaçlarla karşılaşmayı araştırın. [[K7 s. 2351]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Dural ponksiyon sonrası düşük frekanslarda işitme kaybının sıklığı %50’ye ulaşabilir. [[K7 s. 2351]] Olası neden beyin omurilik sıvısı (BOS) kaçağıdır ve yakınma sürerse epidural kan yamasıyla rahatlama sağlanabilir. [[K7 s. 2351]]</p>
<p>Genel anestezi sonrasındaki kayıp daha az öngörülebilir. [[K7 s. 2351]] Orta kulak barotravması, vasküler hasar veya ilaç ototoksisitesi düşünülür. [[K7 s. 2351]] Aminoglikozidler, kıvrım diüretikleri, nonsteroid antiinflamatuvar ilaçlar ve antineoplastikler ototoksik örnekler arasındadır. [[K7 s. 2351]]</p>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-tip">
<h2>Aşırı duyarlılıkta hangi bağışıklık yolu etkin?</h2>
<p class="intro">Aşırı duyarlılık, daha önce duyarlanmış kişide antijenle karşılaşmaya verilen abartılı bağışıklık yanıtıdır. [[K7 s. 2351]]</p>
<div class="viz"><div class="viz-head"><h3>Dört tip reaksiyonun hücre düzeyindeki mekanizması</h3></div>
<div data-viz="kl27c_tip"><p><b>Tip I.</b> Ani ürtikerde antijen, mast hücresi üzerindeki komşu IgE moleküllerini birleştirerek mediyatör salınımını tetikleyebilir. [[K7 s. 2351–2353]]</p>
<p><b>Tip II.</b> Hemolitik transfüzyon reaksiyonu hücre yüzeyini hedefleyen sitotoksik reaksiyona örnektir. [[K7 s. 2351]]</p>
<p><b>Tip III.</b> Serum hastalığında olduğu gibi çöken immün kompleksler, kompleman ve nötrofiller aracılığıyla dokuyu zedeleyebilir. [[K7 s. 2351–2352]]</p>
<p><b>Tip IV.</b> Kontakt dermatit gecikmiş hücresel reaksiyonun örneklerinden biridir. [[K7 s. 2352]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Alerjen bir protein, polipeptit veya daha küçük bir molekül olabilir. [[K7 s. 2351]] Yanıtı başlatan madde bazen asıl bileşik, bazen onun metaboliti veya parçalanma ürünüdür. [[K7 s. 2351]] Antijenle solunum ve sindirim yolunda, gözde veya deride karşılaşılabilir. [[K7 s. 2351]] Önceki intravenöz, intramüsküler ve peritoneal uygulamalar da maruziyet yollarıdır. [[K7 s. 2351]] Lateks gibi tek bir alerjen farklı tiplerde reaksiyona yol açabilir. [[K7 s. 2351]]</p>
<ul>
<li><b>Tip I · Ani.</b> Antijen, mast hücresi üzerindeki IgE molekülleri arasında çapraz bağ kurar ve inflamatuvar mediyatörler salınır. [[K7 s. 2351]] Atopi, ürtiker, anjiyoödem ve anafilaksi bu grubun örnekleridir. [[K7 s. 2352]]</li>
<li><b>Tip II · Sitotoksik.</b> Hücre yüzeyi antijenine bağlanan IgG, C1’i bağlayarak klasik kompleman yolunu etkinleştirir ve hücre lizisi gelişebilir. [[K7 s. 2351]] Hemolitik transfüzyon reaksiyonu, otoimmün hemolitik anemi ve heparine bağlı trombositopeni bu grupta sayılır. [[K7 s. 2351–2352]]</li>
<li><b>Tip III · İmmün kompleks.</b> Antijen ile IgG veya IgM’nin oluşturduğu kompleksler dokuda birikir ve komplemanı etkinleştirir. [[K7 s. 2351]] Kemotaktik etmenlerin çektiği nötrofiller lizozomal enzimler ve toksik ürünler salarak dokuyu zedeler. [[K7 s. 2351–2352]] Arthus reaksiyonu, serum hastalığı ve akut aşırı duyarlılık pnömonisi örnektir. [[K7 s. 2352]]</li>
<li><b>Tip IV · Gecikmiş.</b> Önceki karşılaşmada duyarlanmış CD4+ T lenfositleri hücresel yanıta aracılık eder. [[K7 s. 2352]] Kontakt dermatit, tüberkülin tipi yanıt ve kronik aşırı duyarlılık pnömonisi bu gruptadır. [[K7 s. 2352]] Tüberküloz, histoplazmoz, şistozomiyaz ve bazı otoimmün hastalıklarda da bu tip reaksiyon görülür. [[K7 s. 2352]]</li>
</ul>
<h3>İlk karşılaşmadan yeniden maruziyete</h3>
<p>Duyarlı kişide ilk karşılaşma CD4+ T hücrelerinden lenfokin salınmasına yol açar ve özgül B lenfositleri plazma hücrelerine dönüşür. [[K7 s. 2352]] Üretilen özgül IgE’nin Fc ucu, doku mast hücreleri ile dolaşımdaki bazofillerin yüksek afiniteli reseptörlerine tutunur. [[K7 s. 2352]]</p>
<p>Aynı antijen yeniden geldiğinde komşu IgE moleküllerinin Fab uçlarını birleştirir. [[K7 s. 2353]] Mast hücresinde degranülasyonla birlikte lipid mediyatörler ve ek sitokinler salınır. [[K7 s. 2353]] Açığa çıkan ürünler arasında histamin, triptaz, karboksipeptidazlar ve proteoglikanlardan heparin ile kondroitin sülfat bulunur. [[K7 s. 2353]] Bulgularla birlikte yüksek serum triptazı mast hücresi aktivasyonuna işaret eder ve anafilaksiyi doğrulamak için tercih edilen testtir. [[K7 s. 2353]]</p>
<p>Kitabın mekanizma çiziminde küçük bir ilaç molekülü albümin gibi taşıyıcıyla birleşebilir ve makrofaj aracılığıyla antikor yanıtına katılabilir. [[K7 s. 2354]] Prednizon antikor üreten hücrelerin gelişimini baskılayan noktada gösterilir. [[K7 s. 2354]] İzoproterenol, teofilin, epinefrin ve kromolin mediyatör salınımını kısmen, antihistaminikler ise hedef organ yanıtının bir bölümünü baskılayabilir. [[K7 s. 2354]] Salınan kininler, lökotrienler, prostaglandinler, serotonin ve trombosit aktive edici faktör de son organ yanıtına katılır. [[K7 s. 2354]]</p>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-odem">
<h2>Ürtiker ve anjiyoödemde hava yolu kararı</h2>
<p class="intro">Farenks veya larenks mukozasını tutan anjiyoödem hava yolunu hızla daraltabilir ve acilde anestezi ekibinden yardım istenmesinin sık nedenlerindendir. [[K7 s. 2355]]</p>
<div class="viz"><div class="viz-head"><h3>Hava yolundan sonra: kinin mi, mast hücresi mi? (Şekil 54–8)</h3></div>
<div data-viz="kl27c_odem"><p><b>Mast hücresi bulguları.</b> Hava yolunu gerekiyorsa güvenceye alın ve mast hücresi bulgularında olası uyaranı uzaklaştırarak epinefrin ve sıvı desteğini değerlendirin. [[K7 s. 2356]]</p>
<p><b>C1-INH eksikliği.</b> Yetersiz C1 inhibitörü düşünüldüğünde C1-INH replasmanı, bradikinin reseptörü veya kallikreine yönelik seçenekler öne çıkar. [[K7 s. 2355–2356]]</p>
<p><b>ACE inhibitörü / ARB.</b> ACE inhibitörü veya anjiyotensin reseptör blokeri (ARB) ile ilişkili atakta sorumlu ilaç kesilir ve hava yolu gereksinimine göre yönetilir. [[K7 s. 2356]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="viz"><div class="viz-head"><h3>Anjiyoödemde üst hava yolu kesiti</h3></div><div data-viz="kl27c_odem_resim"></div><p class="viz-cap" aria-live="polite">Şiş dil, yumuşak damak, epiglot ve daralan glottik aralık. [[K7 s. 2355]]</p></div>
<p>Atopik tip I yanıt çoğunlukla deri veya solunum yolunu tutar, örnekleri alerjik rinit, atopik dermatit ve alerjik astımdır. [[K7 s. 2354]] Atopik olmayan hafif reaksiyon deride ürtiker, orta şiddetteki reaksiyon deri altında anjiyoödem, ağır ve yaygın reaksiyon yaşamı tehdit eden anafilaksi şeklinde görülebilir. [[K7 s. 2354–2355]]</p>
<p>Ürtiker plağı keskin sınırlı, yoğun kaşıntılıdır, kenarı kızarık ve kabarık, ortası soluktur. [[K7 s. 2355]] Anjiyoödemde deri altı damarların genişlemesi ve geçirgenlik artışı derin, gode bırakmayan şişlik oluşturur. [[K7 s. 2355]] Yaygın tutulumda önemli miktarda sıvı damar dışına geçebilir. [[K7 s. 2355]]</p>
<ul>
<li><b>Mast hücresi bulguları varsa.</b> Ürtiker, kaşıntı, kızarma, hipotansiyon veya bayılacak gibi olma bu yolu destekler. [[K7 s. 2356]] İlaç, nonsteroid antiinflamatuvar, kontrast veya lateks gibi uyaranı belirleyip uzaklaştırın. [[K7 s. 2356]] Kitabın şemasında damar yolu, epinefrin, IV sıvı, inhaler salbutamol, antihistaminikler ve glukokortikoidler yer alır. [[K7 s. 2356]]</li>
<li><b>C1 inhibitörü yetersizse.</b> Etkin C1 inhibitörünün (C1-INH) yetersizliği kalıtsal anjiyoödeme yol açabilir. [[K7 s. 2355]] İkatibant bradikinin reseptörünü engeller, C1-INH replasmanı kinin sentezini ve kallikrein inhibitörü ekallantid bradikinin üretimini azaltır. [[K7 s. 2355]] Şemada ikatibant 30 mg subkutan, C1-INH replasman proteini 20 ünite/kg ve ekallantid 30 mg subkutan seçenekleri verilmiştir. [[K7 s. 2356]] Replasman bulunamadığında taze donmuş plazmayla başarı bildirilmiş, ancak atağı kuramsal olarak ağırlaştırabileceği de belirtilmiştir. [[K7 s. 2356]]</li>
<li><b>ACE inhibitörü veya anjiyotensin reseptör blokeri söz konusuysa.</b> ACE normalde bradikinini inaktive eder, bu nedenle ACE inhibisyonu bradikinin birikimine ve anjiyoödeme yol açabilir. [[K7 s. 2355]] Sorumlu ilaç kesilir. [[K7 s. 2356]] Bu mekanizmada epinefrin, antihistaminik ve glukokortikoidler kullanılabilse de etkinlikleri kanıtlanmamıştır. [[K7 s. 2356]] ACE inhibisyonunun katkısı düşünülüyorsa ACE düzeyini artırmak için taze donmuş plazma verilebilir. [[K7 s. 2355]] Plazma veya C1-INH replasmanıyla düzelme olgu bildirimlerine dayanır. [[K7 s. 2356]]</li>
</ul>
<aside class="note plain"><b>Atlas notu.</b> Kitabın anjiyoödem şemasında C1-INH replasmanı yoksa “androjen veya fibrinolitik” dozunun iki katına çıkarılması yazılıdır. [[K7 s. 2356]] Buradaki “fibrinolitik” ifadesi hatalıdır; kalıtsal anjiyoödemde kullanılan grup antifibrinolitiklerdir (ör. traneksamik asit).</aside>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-ana">
<h2>Anafilaksi nasıl tanınır ve tedavi edilir?</h2>
<p class="intro">Duyarlanmış kişide özgül antijenle karşılaştıktan dakikalar sonra akut solunum sıkıntısı, dolaşım şoku veya her ikisi birden gelişebilir. [[K7 s. 2356]]</p>
<div class="viz"><div class="viz-head"><h3>Mediyatörler hava yolunu ve damarı nasıl daraltır, genişletir?</h3></div>
<div data-viz="kl27c_ana"><p><b>Üst hava yolu.</b> Üst hava yolunda ödem asfiksiye kadar ilerleyebilir. [[K7 s. 2356–2357]]</p>
<p><b>Alt hava yolu.</b> H1 reseptörü aracılı kasılma ve mukozal ödem hava geçişini sınırlar. [[K7 s. 2357]]</p>
<p><b>Dolaşım.</b> Arteriyel hipoksemi koroner hipoperfüzyona eşlik ederse iskemi ve aritmi gelişebilir. [[K7 s. 2357]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Antibiyotiğe karşı gelişen IgE aracılı tip I reaksiyon bu tablonun bir örneğidir. [[K7 s. 2356]] Ölüm asfiksi veya geri döndürülemeyen dolaşım şokuna bağlı olabilir. [[K7 s. 2356]] Anestezi sırasında tahmini anafilaksi sıklığı 3.500–20.000 anestezide birdir. [[K7 s. 2356]] Anafilaktik ve anafilaktoid reaksiyonları içeren 789 olguluk çalışmada en sık kaynaklar nöromüsküler blokerler (%58), lateks (%17) ve antibiyotiklerdir (%15). [[K7 s. 2356]]</p>
<h3>Bulguları organ sistemine göre okuyun</h3>
<ul>
<li><b>Dolaşım.</b> Hipotansiyon, taşikardi ve aritmi görülebilir. [[K7 s. 2357]] Deri ve iç organlara sıvı kaçışı hipovolemiye, arteriyollerin genişlemesi sistemik damar direncinde düşüşe yol açar. [[K7 s. 2357]] Koroner hipoperfüzyon ve arteriyel hipoksemi miyokart iskemisi ve aritmiyi kolaylaştırır. [[K7 s. 2357]] Lökotrien ve prostaglandinler koroner spazma da yol açabilir. [[K7 s. 2357]] Uzamış şokta laktik asidoz ilerler ve yaşamsal organlarda iskemik hasar oluşur. [[K7 s. 2357]]</li>
<li><b>Solunum.</b> Farenks, larenks ve trakeadaki ödem üst hava yolunu, bronkospazm ile mukoza ödemi alt hava yolunu daraltır. [[K7 s. 2357]] Öksürük, dispne, akciğer ödemi, larenks ödemi ve hipoksi tabloya eşlik edebilir. [[K7 s. 2357]]</li>
<li><b>Deri.</b> Ürtiker, yüzde ödem ve kaşıntı görülebilir. [[K7 s. 2357]] Genel anestezi altında özellikle hipotansiyon, bronkospazm ve ürtiker dikkat çekicidir. [[K7 s. 2357]]</li>
</ul>
<h3>Bir mediyatörden birden fazla bulguya</h3>
<p>Histamin, lökotrienler, bazofil kallikreini (BK-A) ve trombosit aktive edici faktör damar geçirgenliğini artırır ve düz kas kasılmasına katkıda bulunur. [[K7 s. 2356–2357]] Histaminin H1 reseptörü üzerinden etkisi bronş düz kasını kasar. [[K7 s. 2357]] H2 uyarısı vazodilatasyon, mukus salgısı, taşikardi ve miyokart kasılma gücünde artışla ilişkilidir. [[K7 s. 2357]]</p>
<p>BK-A kininojenden bradikinin açığa çıkarır, böylece damar genişlemesi, geçirgenlik artışı ve düz kas kasılması gelişir. [[K7 s. 2357]] Hageman faktörünün aktivasyonu damar içi pıhtılaşmayı başlatabilir. [[K7 s. 2357]] Eozinofil ve nötrofil kemotaktik faktörleri ile lökotrien B4 inflamatuvar hücreleri bölgeye çeker ve doku hasarı artabilir. [[K7 s. 2357]]</p>
<h3>IgE olmadan aynı tablo nasıl gelişir?</h3>
<p>Kitap, IgE-antijen etkileşimi olmadan benzer bulgularla seyreden reaksiyonları <i>anafilaktoid</i> olarak adlandırır. [[K7 s. 2351]] Komplemanın doğrudan veya IgG aracılığıyla etkinleşmesi benzer mediyatörlerin salınmasına yol açabilir. [[K7 s. 2351]] İlaç mast hücresinden doğrudan histamin de salabilir, yüksek doz morfin sülfat sonrası ürtiker buna örnektir. [[K7 s. 2357]] İki tablo klinikte genellikle ayırt edilemez ve ikisi de yaşamı tehdit eder. [[K7 s. 2357–2358]]</p>
<h3>K7’de akut tedavi · Tablo 54–8</h3>
<div class="viz"><div class="viz-head"><h3>Akut tedavi basamakları ve kullanılan donanım</h3></div>
<div data-viz="kl27c_tedavi"><p><b>Maruziyet.</b> Serum triptazı tanıyı destekler, tedavi reaksiyonun şiddetine göre hemen başlatılır. [[K7 s. 2358]]</p>
<p><b>Epinefrin.</b> Kitap doz ve uygulama yolu seçimini reaksiyonun şiddetine bağlar, erişkinde epinefrin infüzyonu gerekebilir. [[K7 s. 2358–2359]]</p>
<p><b>Destek.</b> Kitabın akut tedavi tablosunda hava yolunun değerlendirilmesiyle birlikte intravenöz sıvı bolusu yer alır. [[K7 s. 2358]]</p>
<p><b>Yardımcı tedavi.</b> K7, antihistaminikleri ve kortikosteroidleri epinefrin, oksijen, hava yolu ve sıvı desteğinden sonra listeler. [[K7 s. 2358–2359]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="viz"><div class="viz-head"><h3>Anafilaksi akut tedavisinde ekipman düzeni</h3></div><div data-viz="kl27c_tedavi_resim"></div><p class="viz-cap" aria-live="polite">Tetikleyicinin kesilmesi, %100 oksijen, basınçlı sıvı, epinefrin ve yardımcı ilaçlar. [[K7 s. 2358–2359]]</p></div>
<p>Tedaviye hemen başlanır, epinefrinin yolu ve dozu reaksiyonun şiddetine göre seçilir. [[K7 s. 2358–2359]]</p>
<ul>
<li><b>Maruziyet ve oksijen.</b> Sorumlu ilacın verilmesini durdurun ve %100 oksijen verin. [[K7 s. 2358]]</li>
<li><b>Epinefrin ve dolaşım.</b> K7’nin tablosu epinefrin için 0,01–0,5 mg IV veya IM aralığını verir. [[K7 s. 2358]] Erişkinde 1–5 mikrogram/dk infüzyon gerekebilir. [[K7 s. 2359]] Entübasyon gereksinimini değerlendirin ve intravenöz sıvı bolusu uygulayın. [[K7 s. 2358]]</li>
<li><b>Yardımcı ilaçlar.</b> K7 tablosunda difenhidramin 50–75 mg IV ve ranitidin 150 mg IV olarak yer alır. [[K7 s. 2358]] Steroid seçenekleri hidrokortizon en çok 200 mg IV veya metilprednizolon 1–2 mg/kg’dır. [[K7 s. 2359]]</li>
</ul>
<aside class="note plain"><b>Atlas notu.</b> Kitap epinefrinin IV ve IM dozlarını ortak bir aralıkta, ranitidini ise 150 mg IV olarak listeler. [[K7 s. 2358–2359]] Güncel önerilerde erişkinde IM doz 0,5 mg, anestezi altında IV doz ise 50 mikrogramlık titre bolustur; ranitidinin IV dozu 50 mg idi ve ilaç 2020’de piyasadan çekilmiştir.</aside>
</section>
<section class="wrap blk ders-sec kl27c-ders" id="kl27c-tetik">
<h2>Maruziyet öyküsü hangi tetikleyiciyi düşündürür?</h2>
<p class="intro">Anesteziklere bağlı gerçek anafilaksi seyrektir ve kitap anafilaktoid reaksiyonların daha sık olduğunu belirtir. [[K7 s. 2359]]</p>
<div class="viz"><div class="viz-head"><h3>Tetikleyicilerin payı, sıklığı ve başlangıç zamanı</h3></div>
<div data-viz="kl27c_tetik"><p><b>Kas gevşetici.</b> Kas gevşeticiyi ilk kez alan kişide bile başka ürünlerdeki amonyum iyonlarıyla duyarlanma olasılığı öne sürülmüştür. [[K7 s. 2359]]</p>
<p><b>Lateks.</b> İlk lateks temasından bir saatten uzun süre sonra başlayan reaksiyon ilaçlara veya kan ürünlerine yanlış bağlanabilir. [[K7 s. 2360]]</p>
<p><b>Vankomisin.</b> Vankomisin infüzyonundaki kızarma ve hipotansiyonun yanı sıra gerçek anafilaksi olasılığı da vardır. [[K7 s. 2361]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Kadın cinsiyet, atopi, bilinen alerji ve önceki anestezi maruziyetleri aşırı duyarlılıkla ilişkilendirilmiştir. [[K7 s. 2359]] Öykü alırken daha önce kullanılan ilaçlar kadar tekrarlanan işlemleri ve günlük yaşamdaki temasları da sorgulamak önemlidir. [[K7 s. 2359–2360]]</p>
<h3>K7’de nedenler · Tablo 54–7</h3>
<ul>
<li><b>Polipeptitler ve doğal alerjenler.</b> Örnekler arı ve diğer zar kanatlıların, ateş karıncası, yılan ve denizanasının zehirleri, polen, küf, hayvan kepeği ve latekstir. [[K7 s. 2358]] Besinler arasında yer fıstığı, süt, yumurta, deniz ürünleri ve tahıllar sayılır. [[K7 s. 2358]]</li>
<li><b>Biyolojik ürünler.</b> Tripsin, streptokinaz, kimopapain ve asparaginaz gibi enzimler veya tetanos antitoksini, antilenfosit globülin ve antivenom gibi heterolog serumlar sorumlu olabilir. [[K7 s. 2358]] İnsan kaynaklı örnekler insülin, kortikotropin, vazopressin, serum ve seminal sıvı proteinleridir. [[K7 s. 2358]]</li>
<li><b>Hapten ve taşıyıcı.</b> Penisilin, sefalosporin, sülfonamid, etilen oksit, klorheksidin ve lokal anesteziklerden prokain bu grupta listelenir. [[K7 s. 2358]]</li>
<li><b>Anafilaktoid örnekler.</b> Tabloda radyokontrast ve polimiksin B gibi poliiyonik maddeler, morfin, meperidin, propofol, tiyopental, rokuronyum, süksinilkolin ve sisatrakuryum yer alır. [[K7 s. 2358]] Sentetik diyaliz membranları, nonsteroid antiinflamatuvarlar, koruyucu sülfit ve benzoatlar, protamin, dekstran ve steroidler de sayılır. [[K7 s. 2358]] Egzersizle ilişkili ve idiyopatik tablolar da bildirilmiştir. [[K7 s. 2358]]</li>
</ul>
<h3>Bir anestezi ilacına reaksiyon bildirildiğinde</h3>
<ul>
<li><b>Kas gevşeticiler.</b> Alerjik reaksiyon yaklaşık 6.500 hastada bir görülür ve birçok hasta sorumlu ajanı önceden almamıştır. [[K7 s. 2359]] Reçetesiz ilaç, kozmetik ve besinlerdeki tersiyer veya kuaterner amonyum iyonlarının duyarlı kişileri önceden duyarlılaştırabileceği öne sürülmüştür. [[K7 s. 2359]]</li>
<li><b>Hipnotikler ve opioidler.</b> Anafilaksi propofolde 60.000’de bir, tiyopentalde 30.000’de bir bildirilmiştir. [[K7 s. 2359]] Etomidat, ketamin ve benzodiazepinlere karşı alerjik reaksiyon son derece seyrektir. [[K7 s. 2359]] Opioidlerde bağışıklık yanıtından bağımsız histamin salınımı gerçek anafilaksiden çok daha sıktır. [[K7 s. 2359]] Volatil anesteziklerin anafilaksiyi başlatması beklenmez. [[K7 s. 2359]]</li>
<li><b>Lokal anestezikler.</b> Vazovagal yanıt, yanlışlıkla damar içine enjeksiyona bağlı toksisite veya emilen ya da damar içine verilen epinefrinin etkileri gerçek anafilaksiden daha sıktır. [[K7 s. 2359]] Prokain ve benzokain gibi esterlerde paraaminobenzoik asit metabolitine IgE aracılı yanıt tanımlanmıştır. [[K7 s. 2359]] Amid ajanlarda gerçek anafilaksi çok seyrektir ve aralarındaki çapraz reaksiyon düşük görünür. [[K7 s. 2359]] Bazı görünür anafilaktoid reaksiyonlardan paraben veya metilparaben gibi koruyucular sorumlu tutulmuştur. [[K7 s. 2359]] <a href="#/dersler/farmakoloji/11a">Lokal anesteziklerin etkisi ve toksisitesi →</a></li>
</ul>
<h3>Lateks riskini ameliyat öncesinde tanıyın</h3>
<p>Lateks teması hafif kontakt dermatitten yaşamı tehdit eden anafilaksiye kadar farklı tablolar oluşturabilir. [[K7 s. 2359]] Tıbbi ortamdan lateks ürünlerin çıkarılmasıyla anestezi sırasında lateks anafilaksisi çok daha seyrek hale gelmiştir. [[K7 s. 2359–2360]] Ağır reaksiyonların çoğunda doğal lateksteki polipeptitlere doğrudan IgE yanıtı düşünülür. [[K7 s. 2360]]</p>
<ul>
<li><b>Deri öyküsü.</b> Üretim sırasında eklenen kimyasallar tip IV kontakt dermatite yol açabilir. [[K7 s. 2360]] Kontakt dermatit geçirmiş olmakla ileride anafilaksi olasılığı arasında ilişki olabileceği öne sürülmüştür. [[K7 s. 2360]]</li>
<li><b>Tekrarlanan temas.</b> Atopi ve kronik maruziyet duyarlanma riskini artırır. [[K7 s. 2360]] Sağlık çalışanları, tekrarlayan mesane kateterizasyonu veya baryumlu lavman incelemesi geçiren hastalar risk altındadır. [[K7 s. 2360]] Spina bifida, omurilik yaralanması ve doğumsal genitoüriner anomalilerde lateks alerjisi belirgin olarak daha sık görülür. [[K7 s. 2360]] Çocuklarda lateks anafilaksisi yaklaşık 10.000’de bir olarak tahmin edilmiştir. [[K7 s. 2360]]</li>
<li><b>Görüşme.</b> Her hastaya anestezi öncesi lateksle karşılaştığında alerjik belirti yaşayıp yaşamadığını sorun. [[K7 s. 2360]] Mango, kivi, kestane, avokado, çarkıfelek meyvesi ve muz lateksle çapraz reaksiyon gösterebilir. [[K7 s. 2360]] IL-18 ve IL-13 tek nükleotid polimorfizmleri duyarlılığı ve alerjik yanıtı etkileyebilir. [[K7 s. 2360]]</li>
<li><b>Zamanlama.</b> Belirtiler ilk temastan bir saatten daha geç başlayabildiği için sorumlu etken ilaç veya kan ürünü sanılabilir. [[K7 s. 2360]] Akut tedavi diğer anafilaktik reaksiyonlardaki gibidir. [[K7 s. 2360]]</li>
<li><b>Hazırlık.</b> Duyarlanmış hastada lateksten bütünüyle kaçının. [[K7 s. 2360]] Ameliyat öncesi H1 ve H2 antagonistleri ile steroidlerin kısmi koruyuculuğu olabileceği ileri sürülse de kullanımları tartışmalıdır. [[K7 s. 2360]] Cihazların çoğu lateks içermese de üreticinin etiketini kontrol edip yalnız lateks içermediği bilinen ürünü seçin. [[K7 s. 2360]] Polivinil veya neopren eldiven, silikon endotrakeal tüp veya larengeal maske ve plastik yüz maskesi örnektir. [[K7 s. 2360]]</li>
</ul>
<h3>Antibiyotiklerde oranı hangi öykü değiştirir?</h3>
<ul>
<li><b>β-laktamlar.</b> Cerrahi hastalarda gerçek ilaç alerjilerinin önemli bölümü penisilin ve sefalosporin gibi antibiyotiklere bağlıdır. [[K7 s. 2360]] β-laktam uygulamalarının %1–4’ünde alerjik reaksiyon bildirilirken kitap bu reaksiyonların %0,004–0,015’inin anafilaksiyle sonuçlandığını belirtir. [[K7 s. 2360–2361]] Genel toplumda penisilin alerjisi %2’ye kadar bildirilir ve penisilin uygulamalarının %0,01’i anafilaksiyle sonuçlanır. [[K7 s. 2361]]</li>
<li><b>Çapraz duyarlılık.</b> Penisilin alerjisinde sefalosporine çapraz duyarlılık %2–7 olarak tahmin edilmiş, penisilin anafilaksisi öyküsü olanlarda %50’ye kadar bildirilmiştir. [[K7 s. 2361]] Bu oranlar, penisilinden yapısal olarak farklı sefazolin gibi bazı sefalosporinlerle IgE aracılı çapraz reaksiyonu muhtemelen olduğundan yüksek gösterir. [[K7 s. 2361]] Alternatif olarak seçilen vankomisin kimi hastalarda sefalosporinden daha büyük risk taşıyabilir. [[K7 s. 2361]]</li>
<li><b>Sülfonamidler.</b> Sülfonamid alerjisi cerrahi hastalarda görece sıktır. [[K7 s. 2361]] Kitap sülfonamid antibiyotiklerle birlikte furosemid, hidroklorotiyazid ve kaptoprili sayar ve bu ajanlar arasında çapraz reaksiyonun seyrek olduğunu bildirir. [[K7 s. 2361]]</li>
<li><b>Vankomisin.</b> Cerrahi profilakside sık kullanılan vankomisin, baş ve üst gövdede yoğun kaşıntı, kızarma, eritem ve arteriyel hipotansiyona yol açabilir. [[K7 s. 2361]] Kitap bu infüzyon tablosunu “kırmızı adam” veya “kırmızı boyun” sendromu adıyla anar. [[K7 s. 2361]] İzole hipotansiyonda histamin salınımı başlıca mekanizma gibi görünür ve önceden H1 ve H2 antagonisti uygulanması hızlı infüzyonda bile hipotansiyonu önleyebilir. [[K7 s. 2361]] Vankomisine bağlı gerçek anafilaktik veya anafilaktoid reaksiyon da gelişebilir. [[K7 s. 2361]]</li>
<li><b>Protamin.</b> En sık vazodilatasyona bağlı hipotansiyon yapar. [[K7 s. 2361]] Daha seyrek görülen anafilaktoid tabloda pulmoner hipertansiyon ile sistemik hipotansiyon birliktedir. [[K7 s. 2361]]</li>
</ul>
<aside class="note plain"><b>Atlas notu.</b> Kitap kaptoprili sülfonamidlerle birlikte sayar. [[K7 s. 2361]] Kaptopril sülfhidril grubu taşıyan bir ACE inhibitörüdür ve sülfonamid sınıfına girmez.</aside>
<h3>Kan ürünleri ve heparinle ilişkili iki ayrı tablo</h3>
<p>Donör plazmasındaki antikorların tetiklediği aşırı duyarlılık, transfüzyonla ilişkili akciğer hasarında infiltrasyon ve hipoksemiye neden olabilir. [[K7 s. 2361]] Heparin ile trombosit faktörü 4 (PF4) kompleksine yönelen IgG ise trombosit aktivasyonuna, tromboza ve heparine bağlı trombositopeniye yol açar. [[K7 s. 2361]]</p>
</section>
<section class="wrap blk ders-sec" id="kl27c-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="kl27c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl27c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl27c-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl27c-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card"><h3>Vaka açılışı · Spinal bloktan sonra yavaşlayan nabız</h3>
<p>K7’nin olgu serisinde uygun dozla yapılan spinal anesteziden sonra blok T4’e ulaşmış, kalp hızı ve arter basıncı birlikte düşmüştür. [[K7 s. 2350]] Siyanoz eklenirken olası mekanizmayı ve müdahalenizi nasıl anlatırsınız?</p></div>
<details><summary>Cevap iskeleti</summary><ol>
<li>Bloğun yaygınlığıyla sempatik desteğin azalmasını ve karşılıksız vagal tonusu ilişkilendirin. [[K7 s. 2350]] İlk seride sedatiflere bağlı hiperkarbi de olası katkı olarak değerlendirilmiştir. [[K7 s. 2350]]</li>
<li>Bradikardiyi erken atropinle, hipotansiyonu kademeli efedrin, epinefrin veya diğer vazoaktif ilaçlarla ele alın. [[K7 s. 2350]]</li>
<li>Arrest geliştiğinde ventilasyon desteği ve KPR’ye gecikmeden başlayın. [[K7 s. 2350]] K7’nin bu seriye ilişkin anlatımı tam resüsitasyon dozlarında epinefrin ve atropini de içerir. [[K7 s. 2350]]</li>
</ol></details>
<p><b>Çizin/Anlatın.</b> Geniş sempatik bloktan derin bradikardi ve arreste giden yolu çizin, kalp hızı ile basınç düşerken müdahale edebileceğiniz noktaları işaretleyin. [[K7 s. 2350]]</p>
<h3>Ek sorular</h3>
<details><summary>Düşük frekanslarda işitme azalması sürerse hangi mekanizma ve tedavi akla gelir?</summary><p>Dural ponksiyondan BOS kaçağı düşünülür ve epidural kan yaması rahatlama sağlayabilir. [[K7 s. 2351]]</p></details>
<details><summary>Hipotansiyona bronkospazm ve ürtiker eşlik ederse hangi tabloyu araştırırsınız?</summary><p>Bu üç bulgu genel anestezi altında anafilaksinin tanınmasına yardım eder. [[K7 s. 2357]] Triptaz tanıyı destekler ve tedaviye gecikmeden başlanır. [[K7 s. 2358]]</p></details>
<details><summary>Yüzüstü omurga girişiminden sonra gözlere bası olmadan görme kaybı nasıl açıklanır?</summary><p>İskemik optik nöropati bası olmadan da gelişebilir, anemi, hipotansiyon ve venöz çıkış güçlüğü olası katkılardır. [[K7 s. 2349]]</p></details></section>
<section class="wrap blk ders-sec" id="kl27c-ozet"><h2>Özet</h2><ul>
<li>Hatırlama öyküsünü hastanın aldığı anestezi tekniğiyle birlikte değerlendirin ve yaşadıklarını ayrıntılı dinleyin. [[K7 s. 2347–2348]]</li>
<li>Kapakları bilinç kaybından sonra ve entübasyondan önce koruyun. [[K7 s. 2348]] Yeni görme kaybında acil değerlendirme gerekir. [[K7 s. 2350]]</li>
<li>Spinal blokta azalan nabız ve basınca erken müdahale, derin bradikardiye ve arreste ilerlemeyi önleyebilir. [[K7 s. 2350]]</li>
<li>Anjiyoödemde hava yolunu değerlendirin, anafilakside uyaranı kesin, oksijen, epinefrin ve dolaşım desteğini geciktirmeyin. [[K7 s. 2356–2358]]</li>
</ul></section>
<div data-viz="tamam" data-modul="klinik" data-bolum="27c"></div>
<nav class="wrap kl27c-gecis" aria-label="Ders geçişi"><a href="#/dersler/klinik/27b">← Mortalite, kanülasyon, ekipman, hava yolu ve pozisyonlama/sinir yaralanmaları</a>
<a href="#/dersler/klinik/27d">Sonraki: Kalite yönetimi, mesleki tehlikeler ve intraoperatif taşikardi olgusu →</a></nav>
`,
};
