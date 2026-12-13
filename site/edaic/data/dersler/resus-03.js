VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs03_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const satir = (ad, icerik, s) => `<tr><th scope="row">${ad}</th><td>${icerik} ${K8(s)}</td></tr>`;

  const resusYol = id => (globalThis.RS_HAZIR || []).includes(id) ? '#/dersler/resus/' + id : '#/dersler/resus';

  const NAV = [
    ['sistem', 'EMS modelleri'],
    ['inceleme', 'Olay yeri ve C-ABCDE'],
    ['sure', 'Kal mı, git mi?'],
    ['kanama', 'Kanama, TXA, REBOA'],
    ['kalp', 'Arrest ve AKS'],
    ['solunum', 'Solunum sıkıntısı'],
    ['noro', 'Beyin ve omurga'],
    ['toks', 'Toksidromlar'],
    ['ekg', 'Zehirlenmede EKG'],
    ['yanik', 'Donma ve yanık sevki'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/resus/03'] = {
    grup: 'dersler',
    eyebrow: 'Resüsitasyon · Bölüm 3 · Ders 03 · Miller ek',
    baslik: 'Hastane öncesi EMS modelleri, erken travma girişimleri (TXA, REBOA), toksidromlar ve yanık merkezi sevk ölçütleri',
    lede: `Ameliyathaneye gelen travma hastasının tedavisi yolda başlamıştır. Sahada neyin yapılıp yapılamadığını bilen anestezist gereksiz tekrarları ve tedavideki kesintileri azaltabilir. ${K8(602)}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="rs03-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="rs03-sistem">
  <h2>Ambulansta kim var? İki temel EMS modeli</h2>
  <p class="intro">Acil tıp hizmeti (ATH, İngilizcesi EMS) her yerde aynı işi yapar: doğru hastaya doğru sürede en iyi bakımı verip onu güvenle üst basamağa taşımak. Sistemler, sahaya kimin gittiğine göre ayrılır. ${K8('596–597')}</p>
  ${sekil('model', 'Acil çağrıdan hastaneye: tek ve iki aşamalı sistem', `Şematik; ekip bileşimi ülkeye ve bölgeye göre değişir. ${K8('596–597')}`)}
  <ul>
    <li><strong>Tek aşamalı sistem (ABD):</strong> Bütün hastalara hastane öncesi bakımı paramedikler verir. ${K8(596)}</li>
    <li><strong>İki aşamalı sistem (birçok Avrupa ülkesi):</strong> İleri yaşam desteği gereken hastayı ATH hekimi yönetir. ${K8(596)} Çoğu sistem bu iki uç arasındadır ve en azından karma hekim–paramedik ekibi kurabilir. ${K8(597)}</li>
    <li><strong>Helikopter ekipleri (HATH):</strong> Karma hekim–paramedik ekipleri ABD dışında yaygındır. Hekimin olmadığı yerlerde ileri ve yoğun bakım becerili paramedikler uçar. Amaç resüsitasyonu hastaya götürmek ve nakil boyunca sürdürmektir. ${K8(597)}</li>
  </ul>
  <p>Hangi modelin üstün olduğunu göstermek güçtür. İleri hizmete gerçekten gereksinim duyan hasta azdır ve farkı yakalayacak güçte çalışma yapmak zordur. ${K8(598)}</p>

  <h3>Beceri basamakları</h3>
  <div class="tbl-wrap"><table class="tbl"><caption>Yaşam desteği düzeyleri ve ABD’deki acil tıp teknisyeni (ATT) basamakları</caption>
    <thead><tr><th scope="col">Düzey</th><th scope="col">Kapsam</th></tr></thead>
    <tbody>
      ${satir('Temel yaşam desteği (TYD)', 'KPR, otomatik eksternal defibrilatör (OED), çene kaldırma ve itme, oksijen, orofaringeal ve nazofaringeal havayolu, torba-maske ventilasyonu, kanama kontrolü, kırık ve servikal omurga immobilizasyonu. Özelleşmiş tıbbi bilgi gerektirmez; itfaiyeci, cankurtaran ve polislerin çoğu sertifikalıdır.', 597)}
      ${satir('İleri yaşam desteği (İYD)', 'TYD’nin üzerine ileri ve invaziv izlem, tanı ve tedavi becerileri eklenir; çoğunlukla paramedik uygular.', '597–598')}
      ${satir('Hastane düzeyinde girişim', 'Endotrakeal entübasyon, torakostomi, resüsitatif torakotomi ve kan ürünü transfüzyonu. Sahada yapılmaları ciddi tartışma konusudur.', 597)}
      ${satir('ATT-temel', 'TYD ve nakil. Genellikle acil olmayan ambulanslarda çalışır.', 598)}
      ${satir('ATT-orta (ileri düzey)', 'TYD ile sınırlı İYD; yetkisi eyalet yasasına göre değişir.', 598)}
      ${satir('ATT-paramedik', '1–2 yıl yoğun eğitim. Endotrakeal entübasyon, ilaç uygulama ve manuel defibrilasyon yapar.', 598)}
    </tbody></table></div>
  <p>ABD yasası, sistemin iletişim, klinik işleyiş ve yönetimini onaylayan bir hekim yöneticiyi zorunlu tutar. Birçok ülkede ise paramedik lisans düzeyinde üniversite eğitimi alır ve hekim gibi tescil edilir. Avustralya ve Batı Avrupa’nın bazı yerlerindeki yoğun bakım paramedikleri, karmaşık tıbbi ve travma bakımının yanında yaralıya ulaşma ve kurtarma becerisi de taşır. ${K8(598)}</p>
  <p>Kitap, birincil travmatik arrestte KPR’nin hayat kurtarıcı girişimleri geciktirebileceğine dikkat çeker. KPR’ye başlamama kararını en az İYD düzeyinde özel eğitim almış personele bırakır. ${K8(597)} Arrestin geri döndürülebilir nedenleri <a href="#/dersler/resus/02c">Ders 02c</a>’dedir.</p>

  <h3>Bu noktaya nasıl gelindi?</h3>
  <ul>
    <li><strong>1700’lerin sonu:</strong> Napolyon’un baş cerrahı Larrey triyaj ve hasta naklini düzenledi. 1832’de Londra’da kolera hastaları için nakil araçları ortaya çıktı. ${K8(596)}</li>
    <li><strong>Amerikan İç Savaşı:</strong> Letterman ABD’nin ilk düzenli yaralı nakil sistemini kurdu. İlk sivil sistem 1865’te Cincinnati’de açıldı. ${K8(596)}</li>
    <li><strong>1960’lar:</strong> KPR ve taşınabilir eksternal defibrilatör, ileri kardiyak yaşam desteğinin temelini attı. ${K8(596)} 1966’da “Kazara Ölüm ve Sakatlık” raporu yetersiz donanımlı ambulansları gündeme getirdi; aynı yılın Karayolu Güvenliği Kanunu ulusal trafik güvenliği idaresinin yolunu açtı. ${K8(597)}</li>
    <li><strong>1969–1981:</strong> Ulusal ATT müfredatı (1969) ve ATH Sistemleri Kanunu (1973) ile yaklaşık 300 bölge kuruldu. 1981’de sorumluluk eyaletlere geçince sistem heterojenleşti. ${K8(597)}</li>
  </ul>
  <p>İkinci Dünya Savaşı sonrasında hastane öncesi acil tıbbın gelişimine anesteziyologlar öncülük etmiştir. Birçok ülkede bu alan; anesteziyoloji, kritik bakım ve ağrı tedavisinin yanında dördüncü direk sayılır. ${K8(596)}</p>
</section>

<section class="wrap blk ders-sec" id="rs03-inceleme">
  <h2>Olay yeri: önce güvenlik, sonra C-ABCDE</h2>
  <p class="intro">Majör travmada sıralama, kritik kanamayı havayolunun önüne alan <strong>C-ABCDE</strong>’dir. ${K8(598)}</p>

  <h3>Triyaj ve güvenlik</h3>
  <p>Triyaj, kaynakların klinik ihtiyaca ve aciliyete göre paylaştırılmasıdır. Standart numara (ABD 911, Birleşik Krallık 999, Avustralya 000, cep telefonları için verilen örnek 112) sistemi başlatır. Tıp dışından eğitimli sevk görevlisi standart bir metinle yeri ve aciliyeti belirler, görgü tanığını yönlendirir ve uygun ekibi gönderir. ${K8(602)} Yeni araçlar çarpışmayı algılayıp yardımı kendiliğinden çağırabilir. ${K8(604)}</p>
  <p>Varışta güvenlik sırası kendiniz, ekibiniz, görgü tanıkları ve sonra hastadır. Yaralı sayısını ve durumunu hızla değerlendirin. Ekibin kapasitesi aşılıyorsa ek kaynak isteyin. ${K8(602)} Olay yeri polis, itfaiye veya kamu hizmetlerince güvenceye alınana kadar hastaya erişimi ertelemek gerekebilir. ABD’de olası düşmanca ortamlar için ek eğitimli “taktik birimler” vardır. ${K8(605)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Olay yeri tehlikeleri</caption>
    <tbody>
      ${satir('Çevresel', 'Açıkta elektrik kablosu, yangın, saçılmış kimyasal veya yakıt, trafik, kapalı ve havasız alan, sağlam olmayan bina veya ağaç, aşırı hava koşulları, biyolojik tehlikeler.', 603)}
      ${satir('İnsana bağlı', 'Silahlı kişi, endişeli aile ve arkadaşlar, alkollü tanıklar, paniklemiş kalabalık, saldırı sonrası veya çatışma alanı gibi karmaşık olay yerleri.', 603)}
    </tbody></table></div>

  <h3>C-ABCDE ve iki nabız</h3>
  ${sekil('nabiz', 'Nabız yerleri ve yaklaşık sistolik basınç değerleri', `Şematik eşleştirme, basınç ölçümünün yerini tutmaz. ${K8(598)} Hedef basınç ${K8(599)}`)}
  <ol>
    <li><strong>C · Kritik kanama.</strong> Doğrudan basınç, tamponlama, turnike. Ayrıntısı aşağıdaki kanama bölümündedir. ${K8(598)}</li>
    <li><strong>A · Havayolu.</strong> Tıkanıklığı açın, gerekiyorsa havayolunu güvenceye alın. Hızlı seri entübasyon sahada çoğunlukla uygundur ama her zaman gerekli ya da yararlı değildir. Kararda naklin gecikmesi, hastane varışındaki devir, merkeze uzaklık ve ekibin becerisi tartılır. ${K8(598)}</li>
    <li><strong>B · Solunum.</strong> Hız, patern ve göğüs hareketine bakın. Tansiyon pnömotoraks gibi geri döndürülebilir nedenleri nakli en az geciktirerek tedavi edin. ${K8(598)}</li>
    <li><strong>C · Dolaşım.</strong> Nabız, kalp hızı, nabzın niteliği ve düzeni, kan basıncı ve yeni kanama odakları değerlendirilir. ${K8(598)} Geniş çaplı damar yolu açılır. Uzun kemik kırığından şüpheleniliyorsa sabitlenir. ${K8(599)}</li>
    <li><strong>D · Bilinç.</strong> Glasgow Koma Skalası (GKS) 3–15 puandır: göz 4, sözel 5, motor 6 ve her birinde en iyi yanıt yazılır. Her bileşen en az 1 puandır. Kitap 8–9 puanı havayolunu koruma yetisinin kaybı açısından uyarı kabul eder. ${K8(599)} GKS’nin kafa travmasındaki yeri <a href="#/dersler/resus/01b">Ders 01b</a>’dedir.</li>
    <li><strong>E · Maruziyet ve çevre.</strong> Yaralanmaları arayın, merkezi sıcaklığı koruyun ve hastayı nakle hazırlayın. ${K8(599)} Hipotermi, asidoz ve koagülopatiden oluşan ölümcül triadı önlemek temel hedeftir. ${K8(596)}</li>
  </ol>
  <p>Erişkin kardiyak arrestinde 2010’dan beri önerilen C-A-B sırası da aynı mantıktadır: kompresyon havayolunun önündedir. ${K8(598)} Hastane içi sistematik değerlendirme <a href="#/dersler/resus/01a">Ders 01a</a>’dadır. Sahada farklı olan, değerlendirme, tedavi ve nakil hazırlığının aynı anda yürümesidir. ${K8(603)}</p>

  <h3>Öykü, izlem ve ultrason</h3>
  <div class="cols">
    <div class="card"><h3>ATMIST</h3><p><b>A</b>ge (yaş), <b>T</b>ime (olay saati), <b>M</b>echanism (oluş biçimi), <b>I</b>njuries (yaralanmalar), <b>S</b>igns (ilk ve sonraki vital bulgular), <b>T</b>reatment (verilen tedavi). ${K8(599)}</p></div>
    <div class="card"><h3>AMPLE</h3><p><b>A</b>llergies (alerji), <b>M</b>edications (düzenli ve akut ilaçlar), <b>P</b>ast history (geçmiş), <b>L</b>ast (son öğün; ayrıca son regl ve tetanoz aşısı), <b>E</b>vents (olayın çevresi). ${K8(599)}</p></div>
  </div>
  <p>Standart izlem pulse oksimetre, noninvaziv kan basıncı, EKG, sıcaklık ve kapnografidir. Cihaz sarsıntıya ve hava koşullarına dayanmalı, kolay taşınmalı ve pili uzun gitmelidir. Uçuş için onaylı monitör, ventilatör ve pompalar vardır. ${K8(599)}</p>
  <p>Eğitimli ekip travmada genişletilmiş odaklı ultrason (e-FAST) ile pnömotoraks ve kanama odağını nakilden önce bulup merkeze bildirebilir. Hollanda’daki gözlemsel bir çalışmada ultrason incelemelerinin %61’i, hastaların %88’inde hem sahadaki hem hastanedeki kararları etkilemiştir. Deneyimli ellerde tedaviyi belirgin geciktirmez. ${K8(599)}</p>
</section>

<section class="wrap blk ders-sec" id="rs03-sure">
  <h2>Kal ve oyna mı, vur ve kaç mı?</h2>
  <p class="intro">Majör travmada sağkalımı etkileyen en büyük tek değişken nihai bakıma erken erişimdir. Tartışma, bu bakımın ne kadarının hastaya götürülebileceğidir. ${K8(602)}</p>
  ${sekil('sure', 'Nakil süresini değiştirin: süre nereye harcanıyor?', `Şerit uzunlukları şematiktir; kitap dakika vermez. ${K8('597, 603')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>İki uç yaklaşım</caption>
    <thead><tr><th scope="col"></th><th scope="col">Kal ve oyna (stay and play)</th><th scope="col">Vur ve kaç (scoop and run)</th></tr></thead>
    <tbody>
      <tr><th scope="row">Amaç</th><td>Nakilden önce sahada verilebilecek kesin tedaviyi en üst düzeye çıkarmak ${K8(603)}</td><td>Olay yeri süresini en aza indirip hastayı nihai bakıma ulaştırmak ${K8(603)}</td></tr>
      <tr><th scope="row">Sahada yapılan</th><td>İleri girişimler; en sık örnek hızlı seri entübasyon ${K8(603)}</td><td>Yalnız acil hayat kurtarıcı girişimler, en yalın biçimiyle ${K8(603)}</td></tr>
      <tr><th scope="row">Güçlü olduğu yer</th><td>Avustralya gibi uzak mesafeler ${K8(597)}</td><td>Beklenen nakil süresi uygun olan birçok travma hastası ${K8(603)}</td></tr>
      <tr><th scope="row">Bedeli</th><td>Azalmış sterilite, kısıtlı tanı ve izlem, geciken nakil ${K8(603)}</td><td>Nakil uzunsa, erken verildiğinde hayat kurtarabilecek ileri girişimler gecikir ${K8(597)}</td></tr>
    </tbody></table></div>
  <p>Hiçbiri herkese uymaz. Karar; yaralanmaya, ekibin becerisine, nakil süresine, kaynaklara ve çevreye göre verilir. ${K8(603)} Majör travmada kitabın genel yönü olay yerinde kalışı sınırlamak, kanamayı durdurmak ve nakli hızlandırmaktır; bunun için tercih edilen araç helikopterdir, ancak her zaman bulunmaz. ${K8(596)}</p>
  <p>Ekipler sahadaki süreyi standart çalışma usulleriyle kısaltır. Üzerinde her aletin yeri belli olan “alet çantası” hem kontrol listesi hem çalışma alanıdır. Becerileri birbirini tamamlayan ve örtüşen ekip en güçlüsüdür. ${K8(603)} Hedef <strong>terapötik boşluğu</strong>, yani hastaya yararlı hiçbir şeyin yapılmadığı süreyi ortadan kaldırmaktır. ${K8(599)}</p>

  <h3>Nereye, hangi bilgiyle?</h3>
  <p>Miyokart enfarktüsü kuşkusunda mümkünse perkütan koroner girişim (PKG) yapılan merkez seçilir. İnme, ekstrakorporeal membran oksijenasyonu (ECMO), travma, pediatri ve yanık için de ayrı merkezler vardır. Klinik tablo izin verirse hasta tercihi, bazı bölgelerde sigorta da dikkate alınır. Olanak varsa hastanın kullandığı ilaçlar, yakınlarından alınan öykü ve kaza yerinin fotoğrafları getirilir. ${K8(603)}</p>
  <p>Teletıp sahadaki görüntüyü hastaneye canlı taşır, hastanenin de sahadaki ekibi yönlendirmesini sağlar. Madencilik, askeriye ve denizdeki gemi gibi ücra ortamlar için özellikle uygundur. Teknik becerinin yerini tutmaz, klinik kararı iyileştirebilir. ${K8(604)} Beklenti, hastane ile saha arasındaki zamanın daralması ve devrin daha etkili olmasıdır. ${K8(596)}</p>
</section>

<section class="wrap blk ders-sec" id="rs03-kanama">
  <h2>Sahada kanamayı durdurmak: turnike, basınç hedefi, TXA ve REBOA</h2>
  <p class="intro">Travma resüsitasyonunun odağı majör kanamanın erken kontrolüdür. Kristaloidden uzaklaşılmış, kan ürünlerini erken veren “hemostatik” resüsitasyona geçilmiştir. ${K8('599, 603')}</p>
  ${sekil('kanama', 'Kanamanın yeri, durdurma yöntemini seçtirir', K8(598))}
  <ul>
    <li><strong>Ekstremite:</strong> Turnike. En yaygın olanı savaş uygulama turnikesidir (CAT). ${K8(598)} Doğru yerleştirildiğinde nakil boyunca kan kaybını belirgin azaltır ve kanamayı durdurabilir. ${K8(604)}</li>
    <li><strong>Açık ve derin yara:</strong> Doğrudan basınç, derin tamponlama, yeni hemostatik ürünler. ${K8(598)} ABD’deki “Kanamayı Durdur” kampanyası basınç, tampon ve turnikeyi halka öğretir. ${K8(604)}</li>
    <li><strong>Majör maksillofasiyal kanama:</strong> Nazal tampon ya da balon, dental sabitleyici ve çeneyi sabitleyen sert servikal boyunluk. ${K8(598)}</li>
    <li><strong>Pelvis:</strong> Göğüs travması yoksa REBOA gündeme gelebilir. ${K8(598)}</li>
  </ul>

  <h3>İzin verilen hipotansiyon</h3>
  <p>Kanayan travma hastasında kafa yaralanması yoksa hedef sistolik basınç <strong>90 mmHg</strong>’dir. ${K8(599)} Özellikle şehir ortamında delici gövde yaralanması ve hemorajik şoku olan hasta kısıtlı sıvıdan yararlanabilir. ${K8(596)} Kafa yaralanması varsa ya da kuşkulanılıyorsa hipotansiyondan kaçınılır. Ağır kafa yaralanmasında sistolik basıncın <strong>bir kez bile</strong> 90 mmHg altına inmesi ölümü iki katına çıkarabilir. ${K8(599)}</p>
  <p>Kitaba göre birçok ambulans kan ürünü taşır. Bu çoğunlukla eritrosittir, plazma taşıyanlar artmaktadır. ${K8(603)} Uyum testi, sıvı ısıtma, stok ve maliyet çözüm bekler. Faktör konsantrelerinin rolü henüz kanıtlanmamıştır. ${K8(604)}</p>

  <h3>Traneksamik asit (TXA)</h3>
  <p>CRASH-2’de yaralanmadan sonraki <strong>ilk 3 saatte</strong> intravenöz 1 g TXA yüklemesiyle tedaviye başlanan hastalarda kanamaya bağlı ölüm azalmıştır. İlk doz 3 saatten sonra verildiğinde bu yarar görülmemiştir. ${K8(604)} Yükleme ve idame rejimi <a href="#/dersler/resus/01a">Ders 01a</a>’dadır.</p>
  <p>Kitap çalışma merkezlerinin farklılığını ve her kanayan hastada fibrinoliz görülmediğini vurgular. ${K8(604)}</p>

  <h3>REBOA: aortu içeriden kapatmak</h3>
  ${sekil('reboa', 'Balon şişince kan akımı nerede durur?', `Şematik damar çizimi. ${K8('598, 604')}`)}
  <p>Aortun resüsitatif endovasküler balon oklüzyonu (REBOA; Türkçe baskıda AREBO), hastaneye ulaşamadan ölecek kadar ağır kanayan hasta için düşünülmüştür. Sahadaki kullanıma Londra Hava Ambulansı öncülük etmiştir ve olguların çoğu ağır pelvik travmadır. ${K8(604)}</p>
  <p>Kanıt sınırlıdır ve ölümü azalttığı gösterilmemiştir. Olgunlaşmış bir travma sisteminde uygun hasta bunun yerine ameliyathanede nihai bakım alabilir. ${K8('598, 604')} Kitap kendi içinde de tutarsızdır: bir yerde hastane öncesi tek belgeli başarılı kullanımdan, başka yerde defalarca ve genel olarak olumlu sonuçla uygulandığından söz eder. ${K8('598, 604')}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitap yazılırken süren PATCH çalışmasında (2023) hastane öncesi TXA ile 28 günlük ölüm oranı daha düşüktü, ancak altıncı ayda iyi işlevsel sonuçla sağkalım artmadı. UK-REBOA (2023) ise acil serviste standart bakıma REBOA eklenmesinin 90 günlük mortaliteyi azaltmadığına, hatta artırabileceğine işaret etti.</div>
</section>

<section class="wrap blk ders-sec" id="rs03-kalp">
  <h2>Hastane dışı arrest ve akut koroner sendrom: damar ne zaman açılır?</h2>
  <p class="intro">Göğüs ağrısında hastane öncesi ekibin üç görevi vardır: tanıyı koymak, tedaviyi başlatmak ve doğru merkeze triyaj. ${K8(600)}</p>
  ${sekil('stemi', 'STEMI’de K8’in reperfüzyon şeması', `Eşik ve sıra ${K8(600)}`)}
  <ul>
    <li><strong>Tanı:</strong> Sahada çekilen EKG, ST yükselmeli miyokart enfarktüsü (STEMI) tanısını destekler ve olaydan reperfüzyona kadar geçen süreyi kısaltır. Kırsal bölgede de aynı sonuç alınmıştır; EKG kullanılan olgularda düzeltilmiş ölüm riski daha düşüktür. ${K8(600)}</li>
    <li><strong>İlk tedavi:</strong> Kitabın saydığı bileşenler morfin, oksijen, nitrat ve aspirindir. ${K8(596)}</li>
    <li><strong>Reperfüzyon:</strong> K8’e göre olayın başlangıcından sonraki 90 dakika içinde yapılabiliyorsa primer PKG yeğlenir. Yetişmiyorsa uygun hastada fibrinoliz ve ardından 24 saat içinde PKG desteklenir. ${K8(600)} Hastane öncesi fibrinoliz uygulanabilir ve süreyi kısaltır ${K8(600)}, ancak yakın hekim gözetimi ister. ${K8(596)}</li>
  </ul>
  <p>ABD’de yılda 5,5 milyonun üzerinde hasta acile göğüs ağrısıyla gelir ve yaklaşık yarısını ambulans getirir. ${K8('599–600')}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitap 90 dakikayı olayın başlangıcından sayarken ESC 2023’te ölçüt, EKG ile STEMI tanısı konmasından enfarkttan sorumlu damarın kılavuz telle geçilmesine kadar beklenen sürenin 120 dakikanın altında olmasıdır. Aynı kılavuz oksijeni satürasyon %90’ın altındaysa önerir.</div>

  <h3>Hastane dışı kardiyak arrest</h3>
  <p>Sağkalımı erken KPR ve erken defibrilasyon belirler. Açık ara en sık neden kardiyaktır. Spontan dolaşımın dönmesi arrestin nedenine ve görgü tanığı KPR’sinin yeterliliğine bağlıdır. Kitabın aktardığı çalışmada ilaçlar spontan dolaşıma dönüşü artırmış, genel sonuçta iyileşme gösterilmemiştir. En uygun havayolu yöntemi de belirlenmemiştir. ${K8(599)} Uygulama <a href="#/dersler/resus/02a">Ders 02a</a> ve <a href="#/dersler/resus/02b">Ders 02b</a>’dedir.</p>
  <p>Ekstrakorporeal destek çok seçilmiş olgularda sahaya taşınmıştır. Yarar birkaç olgu sunumuyla sınırlıdır; yaygınlaşması için kanıt yoktur ve yüksek kaliteli ileri kardiyak yaşam desteğinin (İKYD) önüne geçmemelidir. ${K8(600)} Ekstrakorporeal KPR (EKPR) seçimi <a href="${resusYol('05a')}">Ders 05a</a>’dadır.</p>
</section>

<section class="wrap blk ders-sec" id="rs03-solunum">
  <h2>Solunum sıkıntısı: önce ölümcül nedeni dışlayın</h2>
  <p class="intro">Dispne öznel bir yakınmadır; tek başına nedeni de ağırlığı da göstermez. Neden ne olursa olsun solunumu erken stabilize edin. ${K8(600)}</p>
  <p><strong>Alarm bulguları:</strong> dakikada 30’un üzerinde solunum, stridor, üst havayolu tıkanıklığı, tam cümle kuramama, siyanoz. Anksiyete ve zehirlenme de hızı değiştirir. ${K8(600)}</p>
  ${sekil('toraks', 'Tansiyon pnömotoraks: iğne mi, parmak mı?', `Şematik göğüs duvarı kesiti. ${K8('598, 600')}`)}
  <p>Sahada gerekirse solunumu destekleyin ve hastayı hızla uygun merkeze taşıyın. ${K8(600)} Saha girişimleri hipokside oksijen, hışıltıda inhale bronkodilatör, ağır yetmezlikte balon-maske ya da entübasyon, anafilaksi kuşkusunda adrenalindir. Tansiyon pnömotoraks kuşkusunda iğne dekompresyonu yapılır. ${K8(600)} İleri ekipler giderek parmak torakostomiyi yeğler: amaç daha kesin dekompresyon sağlamak ve nakilde yinelemeyi azaltmaktır. ${K8('598, 600')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Dispne nedenleri: sorumlu sistemi düşünerek daraltın ${K8(601)}</caption>
    <thead><tr><th scope="col">Sistem</th><th scope="col">Durumlar</th></tr></thead>
    <tbody>
      ${satir('Pulmoner', 'Havayolu tıkanıklığı, pulmoner emboli, nonkardiyojenik ödem, ARDS, pnömoni, anafilaksi, astım, KOAH, obstrüktif uyku apnesi, kor pulmonale/pulmoner hipertansiyon, aspirasyon, plevral efüzyon, malignite', 601)}
      ${satir('Kardiyak', 'Kardiyojenik ödem, akut koroner sendrom, tamponad, perikardit, konjenital hastalık, kapak hastalığı, kardiyomiyopati', 601)}
      ${satir('Nörolojik', 'Serebrovasküler olay, intrakraniyal kanama, organofosfat zehirlenmesi, multipl skleroz, Guillain-Barré, kene felci, amyotrofik lateral skleroz, polimiyozit, porfiri', 601)}
      ${satir('Travma', 'Basit veya tansiyon pnömotoraks, hemotoraks, diyafram yaralanması, tamponad, kosta kırığı', 601)}
      ${satir('Abdominal', 'Ağır karın içi patolojiye bağlı asidoz veya şok, ağrıyla kasılma, gebelik, asit', 601)}
      ${satir('Metabolik/endokrin', 'Zehirli madde yutma, diyabetik ketoasidoz, böbrek yetmezliği/metabolik asidoz, elektrolit bozukluğu, ateş, tirotoksikoz', 601)}
      ${satir('Enfeksiyöz', 'Pnömoni, epiglottit', 601)}
      ${satir('Hematolojik', 'Karbonmonoksit veya siyanür zehirlenmesi, anemi, orak hücre krizi (akut göğüs sendromu)', 601)}
      ${satir('Psikojenik', 'Panik atak, somatizasyon, hiperventilasyon sendromu', 601)}
    </tbody></table></div>
  <h3>Püf noktaları</h3>
  <ul>
    <li>Ayrıntılı araştırmadan önce tansiyon pnömotoraks ve akut koroner sendrom gibi hızla ilerleyen nedenleri dışlayın. ${K8(601)}</li>
    <li>Normal satürasyon ciddi akciğer hastalığını dışlamaz. ${K8(601)}</li>
    <li>Nedenlerin çoğu pulmoner veya kardiyaktır; yine de diğerlerini akılda tutun. ${K8(601)}</li>
    <li>Kronik bozukluk akuttan iyi tolere edilir. Akut mitral yetmezliği acildir, kronik olan ağırlaşana dek iyi tolere edilir. ${K8(601)}</li>
    <li>Başlangıç hızı ipucu verir. Kronik nöromüsküler hastalığı olan kişi akut kötüleştiyse ek bir neden arayın. ${K8(601)}</li>
    <li>Hiçbir klinik bulgu pulmoner emboliyi dışlamaz; ileri tetkik eşiğini düşük tutun. ${K8(601)}</li>
    <li>Gereksiz oksijenin yararı yoktur, muhtemelen önlenebilir zarar verir. ${K8(601)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs03-noro">
  <h2>Beyin ve omurga: ikincil hasarı yolda önlemek</h2>
  <p class="intro">Bilinci kapalı veya nöbet sonrası hasta öykü veremez, sahada kimlik bilgisi bile eksik kalabilir. Yaralanma anından itibaren amaç, kalan sinir dokusunu korumaktır. ${K8('600–601')} Kafa travmasının hedefleri <a href="#/dersler/resus/01b">Ders 01b</a>’dedir.</p>
  ${sekil('boyun', 'Nakilde omurga: sert tahtadan havalı yatağa', K8(601))}
  <h3>Omurilik yaralanması</h3>
  <ul>
    <li>Ciddi omurilik yaralanması yapabilecek her olayda yaralanmayı <strong>varsayın</strong>; ancak spinal önlemler hayat kurtaran tedaviyi geciktirmesin. Dikkatli taşımanın yeni bir yaralanma oluşturma olasılığı çok düşüktür. ${K8(601)}</li>
    <li>Sert boyunluk artık omurga immobilizasyonunun “sihirli tedavisi” sayılmaz, sert sırt tahtaları da gözden düşmektedir. Kullanılıyorlarsa süre olabildiğince kısa tutulur. ${K8(601)} Çoğu hastane öncesi hizmet nakilde sert boyunluğu yine de sürdürür. ${K8(598)}</li>
    <li>Nakil süresine göre havalı yatakta erken Philadelphia veya Aspen tipi boyunluk uygulanabilir. ${K8(601)}</li>
    <li>Boyunluğun asıl yararı, hastaneyi olası servikal yaralanma konusunda uyarmasıdır. Bunu yumuşak boyunluk da yapar; hassas ciltli yaşlıda ve uzun nakilde uygundur. ${K8(601)}</li>
  </ul>
  <h3>İnme, nöbet ve bilinç değişikliği</h3>
  <ul>
    <li><strong>İnme:</strong> Amaç iskemi süresini kısaltmaktır. Erken tanı, nöroradyolojinin haberdar edilmesi ve pıhtıyı çıkarabilen merkeze nakil gerekir. Trombektominin yararı gösterildiği için büyük çalışmalar erken durdurulmuştur. Taşınabilir BT’li mobil inme üniteleri sahada tromboliz kararını hızlandırır, ancak istisnadır ve maliyet-etkinliği tartışmalıdır. ${K8(602)} Girişim ve anestezisi <a href="#/dersler/klinik/08b">Klinik 08b</a>’dedir.</li>
    <li><strong>Nöbet:</strong> Acil başvurularının yaklaşık %1’idir. Status epileptikus tedavisi sahada başlatıldığında sonuç daha iyidir. ${K8(602)} Benzodiazepinler <a href="#/dersler/farmakoloji/18a">Farmakoloji 18a</a>’dadır.</li>
    <li><strong>Bilinç değişikliği:</strong> Madde etkisi, kafa yaralanması, deliryum ya da başka hastalık olabilir. Hızla düzelen nedenleri, özellikle hipoglisemi ve hipoksiyi arayıp tedavi edin. Yakınlardan değişikliğin ne zaman başladığını ve hastanın olağan durumunu öğrenin. Güvenli nakil için gerekirse sedasyon verilebilir. ${K8(602)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs03-toks">
  <h2>Toksidromlar: pupil, cilt ve vital bulgular ne söyler?</h2>
  <p class="intro">Laboratuvar yutulan maddeyi gösterene kadar eldeki tek ipucu klinik tablo olabilir. ${K8(605)} Pupil, cilt ve vital bulgular birlikte okununca madde listesi daralır. ${K8(606)}</p>
  ${sekil('toks', 'Bir toksidrom seçin, hastaya bakın', `Şematik izlerde soluk alan ve çizgi (–), tablonun o sınıf için bulgu belirtmediğini gösterir. Bulgular Tablo 67.3–67.4’ten derlenmiştir. ${K8(606)}`)}

  <h3>İlk yaklaşım</h3>
  <ol>
    <li><strong>Ekibi koruyun.</strong> Çevresel maruziyet kuşkusunda hastayı maruziyetten uzaklaştırın, giysileri çıkarıp güvenli yere koyun, gerekirse yüzeyi dekontamine edin. Önemli biyolojik, kimyasal veya radyasyon maruziyetinde uzmana danışın. ${K8(605)} Kimyasal, biyolojik, radyolojik ve nükleer (KBRN) tehlikeler için <a href="#/dersler/resus">Resüsitasyon dizininde 04b</a>’ye bakın.</li>
    <li><strong>Önce vital bulguları stabilize edin,</strong> özgül tedaviye sonra geçin. ${K8(605)}</li>
    <li><strong>Hızlı testler:</strong> kan şekeri ve 12 derivasyonlu EKG. ${K8(605)}</li>
    <li><strong>Öykü ve çevre:</strong> yakınlara sorun, boş ilaç kutularını arayın. ${K8(605)}</li>
    <li>Uygun hastada ampirik <strong>nalokson</strong> düşünün. Nakil gecikecekse toksikoloji uzmanını arayın. ${K8(605)} Naloksonun farmakolojisi <a href="#/dersler/farmakoloji/10b">Farmakoloji 10b</a>’dedir.</li>
  </ol>

  <div class="tbl-wrap"><table class="tbl"><caption>Maddeden bulguya: kitabın listesi sınıflara göre okununca</caption>
    <thead><tr><th scope="col">Sınıf</th><th scope="col">Göz ve cilt</th><th scope="col">Bilinç ve vital bulgular</th></tr></thead>
    <tbody>
      <tr><th scope="row">Opioid</th><td>Miyozis (meperidin hariç) ${K8(606)}</td><td>Koma, bradipne, bradikardi, hipotansiyon, hipotermi ${K8(606)}</td></tr>
      <tr><th scope="row">Kolinerjik / organofosfat</th><td>Miyozis; organofosfatta terleme ${K8(606)}</td><td>Bradikardi (kolinerjikler, antikolinesterazlar); organofosfatta nöbet; sinir gazında takipne ${K8(606)}</td></tr>
      <tr><th scope="row">Antikolinerjik</th><td>Midriazis, <b>kuru</b> ve kızarık cilt ${K8(606)}</td><td>Taşikardi, hipertansiyon, hipertermi ${K8(606)}</td></tr>
      <tr><th scope="row">Sempatomimetik</th><td>Midriazis, <b>terleme</b> ${K8(606)}</td><td>Nöbet, taşikardi (kokain, amfetamin), hipertansiyon, hipertermi ${K8(606)}</td></tr>
      <tr><th scope="row">Sedatif-hipnotik</th><td>Barbitüratta vezikül ${K8(606)}</td><td>Koma, bradipne, hipotansiyon, hipotermi ${K8(606)}</td></tr>
      <tr><th scope="row">Trisiklik antidepresan</th><td>Özgül bulgu listelenmez ${K8(606)}</td><td>Koma, nöbet, taşikardi; antidepresanlarda hipotansiyon ve hipertermi ${K8(606)}</td></tr>
      <tr><th scope="row">Salisilat</th><td>Terleme ${K8(606)}</td><td>Takipne, nöbet, hipertermi ${K8(606)}</td></tr>
    </tbody></table></div>
  <p>Antikolinerjik ve sempatomimetik hasta benzer görünür, ama ilki kuru, ikincisi terlidir. Opioid ve organofosfat pupili küçültür, ama opioid solunumu yavaşlatır, organofosfat terletir ve nöbete yol açabilir. ${K8(606)}</p>

  <div class="tbl-wrap"><table class="tbl"><caption>Bulgudan maddeye: tam liste</caption>
    <thead><tr><th scope="col">Bulgu</th><th scope="col">Düşünülecek maddeler</th></tr></thead>
    <tbody>
      ${satir('Miyozis', 'Kolinerjikler, organofosfatlar (tarım ilacı), karbamatlar, pilokarpin, opioidler (meperidin hariç), klonidin, fenotiyazinler', 606)}
      ${satir('Midriazis', 'Antikolinerjikler, sempatomimetikler (albuterol), opioid yoksunluğu', 606)}
      ${satir('Koma <small>(önce hipotansiyonu dışlayın)</small>', 'Alkoller (etanol, etilen glikol), benzodiazepin, barbitürat ve diğer sedatif-hipnotikler, opioidler, klonidin, trisiklikler, SSRI/SNRI, antihistaminler, lityum, izoniazid, insülin ve hipoglisemikler (şekere bakın), karbonmonoksit, siyanür, arsenik, talyum, kurşun gibi ağır metaller, toluen', 606)}
      ${satir('Nöbet <small>(epilepsi öyküsü olasılığı artırır)</small>', 'İnsülin ve hipoglisemikler (şekere bakın), organofosfatlar, sempatomimetikler, kokain, amfetaminler, fensiklidin, salisilatlar, trisiklikler, bupropion, propranolol, lidokain, lityum, teofilin, kafein, nikotin, metanol, kâfur, klorlu hidrokarbonlar, kurşun; antiepileptik veya etanol yoksunluğu', 606)}
      ${satir('Terleme', 'Sempatomimetikler (kokain, amfetaminler), organofosfatlar, salisilatlar, fensiklidin/ketamin', 606)}
      ${satir('Kuru cilt', 'Antikolinerjikler, antihistaminler', 606)}
      ${satir('Cilt kızarıklığı', 'Niasin, antikolinerjikler, karbonmonoksit', 606)}
      ${satir('Vezikül', 'Barbitüratlar, hardal gazı, yılan ve örümcek ısırığı', 606)}
      ${satir('Siyanoz <small>(satürasyona bakın)</small>', 'Nitratlar, nitritler, ergotamin, anilin boyaları, dapson, fenazopiridin', 606)}
      ${satir('Bradikardi', 'β-blokerler, kalsiyum kanal blokerleri, amiodaron, digoksin, klonidin, opioidler, kolinerjikler, antikolinesterazlar, alkoller', 606)}
      ${satir('Taşikardi', 'Kokain, amfetaminler, antikolinerjikler, antihistaminler, trisiklikler, fensiklidin, ketamin, teofilin, kafein, tiroit hormonu, alkol yoksunluğu', 606)}
      ${satir('Hipotansiyon', 'Kalsiyum kanal blokerleri, antihipertansifler, klonidin, sedatifler, opioidler, antidepresanlar, aminofilin, arsenik, siyanür', 606)}
      ${satir('Hipertansiyon', 'Kokain, amfetaminler ve diğer sempatomimetikler, antikolinerjikler, nikotin, kafein, tiroit preparatları', 606)}
      ${satir('Hipotermi', 'Opioidler, sedatifler, alkoller, insülin, hipoglisemikler, karbonmonoksit', 606)}
      ${satir('Hipertermi', 'Nöroleptik malign sendrom (refleks azalır, rijidite), serotonin sendromu (hiperrefleksi, klonus), salisilatlar, sempatomimetikler (kokain, amfetaminler), antikolinerjikler, antipsikotikler, antidepresanlar, nikotin, alkol yoksunluğu', 606)}
      ${satir('Takipne', 'Salisilatlar, sinir gazları, yutmaya bağlı metabolik asidoz, inhalasyona bağlı pnömoni', 606)}
      ${satir('Bradipne', 'Opioidler, sedatifler, alkoller, marihuana', 606)}
    </tbody></table></div>
  <p>Serotonin sendromu ve nöroleptik malign sendromun perioperatif yönü <a href="#/dersler/klinik/09c">Klinik 09c</a>’de, karbonmonoksit ve siyanür <a href="#/dersler/yogun/04a">Yoğun bakım 04a</a>’dadır.</p>
</section>

<section class="wrap blk ders-sec" id="rs03-ekg">
  <h2>Zehirlenmede EKG’nin hangi parçası değişir?</h2>
  <p class="intro">Aşırı dozda 12 derivasyonlu EKG hızlı bir saha testidir. ${K8(605)} Değişen dalga ya da aralık olası maddeyi daraltır. ${K8(606)}</p>
  ${sekil('ekg', 'EKG bulgusunu seçin, normal izle karşılaştırın', `Dalga biçimleri şematiktir, ölçekli değildir. Madde listesi ${K8(606)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Aşırı dozda EKG bulguları</caption>
    <thead><tr><th scope="col">EKG parçası</th><th scope="col">Madde</th></tr></thead>
    <tbody>
      ${satir('P dalgası yok', 'Digoksin, kolinerjikler', 606)}
      ${satir('PR uzamış', 'Kalsiyum kanal blokerleri, β-blokerler, magnezyum', 606)}
      ${satir('QRS uzamış', 'Trisiklik antidepresanlar, tip 1 antiaritmikler (lidokain), kokain, antihistaminler', 606)}
      ${satir('ST çukurlaşmış', 'Digoksin', 606)}
      ${satir('QT uzamış', 'Birçok madde; en çok metadon ve antipsikotikler', 606)}
      ${satir('T sivrileşmiş', 'Hiperkalemiye yol açan asidoz', 606)}
      ${satir('T yassılaşmış', 'Lityum', 606)}
      ${satir('U dalgası var', 'Lityum, kafein, teofilin, albuterol', 606)}
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="rs03-yanik">
  <h2>Donma ve yanık: sahada ne yapılır, kim yanık merkezine gider?</h2>
  <p class="intro">Soğuk yaralanmasında en zararlı hata çözülen dokuyu yeniden dondurmaktır. Yanıkta ise sahadaki iş kısa, merkez seçimi belirleyicidir. ${K8(605)}</p>
  <h3>Soğuk ısırması</h3>
  <p>Doku donması ağır mikrovasküler hasara ve hücre ölümüne yol açar, uzuv kaybı ve şiddetli ağrıyla sonuçlanabilir. ${K8(605)}</p>
  <ul>
    <li>Isıtma kesintiye uğrayabilecekse sahada <strong>yeniden ısıtmayın</strong>. Donma–çözülme–yeniden donma en yıkıcı tedavi başarısızlığıdır. ${K8(605)}</li>
    <li>Islak giysileri çıkarın, bölgeyi hareketsiz tutup travmadan koruyun. ${K8(605)}</li>
    <li>Ağır soğuk yaralanmasında ısıtırken dikkatli olun: soğuk kanın kalbe ani dönüşü ventriküler disritmi ve arrest yapabilir. ${K8(605)}</li>
  </ul>
  <h3>Yanık merkezi sevk ölçütleri</h3>
  <p>Merkezler erişkinlere, çocuklara veya her iki gruba bakabilir. ${K8(607)}</p>
  <p>Ağır yanıkta saha bakımı üç iştir: süren yanmayı durdurmak, gerekiyorsa havayolunu güvenceye almak ve yeterli analjezi vermek. Çoğu yanık küçüktür; ağır olanda en yakın hastane ile uzman merkez arasında seçim yapılır. ${K8(605)}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitaptaki kısmi kalınlıkta yanık eşiği &gt;%10’dur. Güncel Amerikan Yanık Derneği (ABA) ölçütlerinde ≥%10 için hemen yanık merkeziyle görüşülmesi ve naklin değerlendirilmesi, &lt;%10 için de danışılması önerilir.</div>
  ${sekil('yanik', 'Bu yanık merkeze gider mi?', `Şematik örnekler, ek risk olmadığı varsayımıyla K8’deki eski sevk ölçütlerini gösterir. ${K8(607)}`)}
  <h3>K8’deki on sevk ölçütü</h3>
  <ol>
    <li>Toplam vücut yüzey alanının (TVYA) <strong>%10’undan büyük</strong> kısmi kalınlıkta yanık. ${K8(607)}</li>
    <li>Yüz, eller, ayaklar, genital bölge, perine veya büyük eklemleri tutan yanık. ${K8(607)}</li>
    <li>Her yaşta <strong>üçüncü derece</strong> yanık. ${K8(607)}</li>
    <li>Elektrik yanığı, yıldırım çarpması dahil. ${K8(607)}</li>
    <li>Kimyasal yanık. ${K8(607)}</li>
    <li>İnhalasyon hasarı. ${K8(607)}</li>
    <li>Yönetimi zorlaştıracak, iyileşmeyi uzatacak ya da mortaliteyi etkileyecek ek hastalık. ${K8(607)}</li>
    <li>Eşlik eden travma (örneğin kırık) varken en büyük morbidite veya mortalite riskini yanık oluşturuyorsa. Acil risk travmadaysa hasta önce travma merkezinde stabilize edilebilir; kararı hekim, bölgesel plan ve triyaj protokolüne uygun verir. ${K8(607)}</li>
    <li>Nitelikli çocuk personeli veya ekipmanı olmayan hastanedeki yanıklı çocuk. ${K8(607)}</li>
    <li>Özel sosyal, duygusal veya rehabilitasyon desteği gerekecek hasta. ${K8(607)}</li>
  </ol>
  <div class="tbl-wrap"><table class="tbl"><caption>Derinliği tanıma</caption>
    <tbody>
      ${satir('Birinci derece', 'Yüzeysel, kırmızı, bazen ağrılı', 607)}
      ${satir('İkinci derece (kısmi kalınlık)', 'Kırmızı, kabarcıklı, şişmiş olabilir; çok ağrılı', 607)}
      ${satir('Üçüncü derece (tam kat)', 'Beyazımsı, kömürleşmiş veya yarı saydam; iğne batması hissedilmez', 607)}
    </tbody></table></div>
  ${sekil('pay', 'Yüzey payları: erişkin ve çocuk', `Paylar yüzde olarak ve kitaptaki şekle göredir. ${K8(607)}`)}
  <p>Yüzey alanında erişkin payları baş 9, her kol 9, gövde ön 18 ve arka 18, her bacak 18, perine 1’dir. ${K8(607)} Bu şekilde çocukta baş 18, her kol 10, gövde ön 16 ve arka 16, her bacak 14, perine 1 yazılıdır. ${K8(607)} Şekildeki çocuk paylarının toplamı %99’dur. ${K8(607)} Diğer şema ve sıvı hesabı <a href="#/dersler/resus/01c">Ders 01c</a>’de, ayrıntılı yanık bakımı <a href="${resusYol('06a')}">Ders 06a</a>’dadır.</p>
</section>

<section class="wrap blk ders-sec" id="rs03-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Her önermeyi ayrı değerlendirin; bir soruda birden çok doğru olabilir.</p>
  <div data-viz="mtf" data-q="rs03-1"></div>
  <div data-viz="mtf" data-q="rs03-2"></div>
  <div data-viz="mtf" data-q="rs03-3"></div>
</section>

<section class="wrap blk ders-sec" id="rs03-p2">
  <h2>Part II · SOE · Hastane öncesinden ameliyathaneye</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Ağır pelvik travmalı, kritik kanaması olan bir hastayı değerlendiriyorsunuz. Saha ekibi karotis nabzını alıyor, radyal nabzı alamıyor. Göğüs yaralanması bulgusu yok, kafa yaralanması henüz dışlanmadı. Travma merkezinin anestezisti olarak telefondasınız: sahada ne yapılsın, hasta ne zaman yola çıksın, siz neyi hazırlarsınız?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Güvenlik ve C-ABCDE:</strong> Olay yeri güvenliği, ardından havayolundan önce kritik kanama. ${K8('598, 602')}</li>
    <li><strong>Basıncı ölçün:</strong> Kitap karotis nabzını en az 70, radyal nabzı yaklaşık 80–90 mmHg sistolik basınçla ilişkilendirir. Radyal nabzın alınmaması kesin bir üst sınır vermez. ${K8(598)}</li>
    <li><strong>Kanama ve sıvı:</strong> Dış kanamaya basınç ve tampon, ekstremite kanamasına turnike. ${K8(598)} Kristaloid yerine varsa erken kan ürünü. Olağan hedef 90 mmHg’dir, ancak kafa yaralanması dışlanmadığı için hipotansiyona izin verilmez. ${K8(599)}</li>
    <li><strong>TXA:</strong> Yaralanma saatini sorun. İlk 3 saat içindeyse intravenöz 1 g yükleme. Üç saatten sonra yarar gösterilmemiştir. ${K8(604)}</li>
    <li><strong>REBOA:</strong> Göğüs travması olmayan pelvik kanamada düşünülebilir; kanıt sınırlıdır ve olgun sistemde ameliyathaneye hızlı ulaşım seçenektir. ${K8('598, 604')}</li>
    <li><strong>Nakil:</strong> Nakil kısaysa acil hayat kurtarıcı girişimlerle yetinip travma merkezine hızla nakli değerlendirin. ${K8(603)} Isı korunur; hipotermi, asidoz ve koagülopati önlenir. ${K8(596)}</li>
    <li><strong>Devir:</strong> ATMIST ile bilgiyi alın, AMPLE ile tamamlayın. ${K8(599)} Sahadaki tedaviyi kesintisiz sürdürün. ${K8(602)} Ameliyathanede kesin kanama kontrolüne hazırlanın. ${K8(604)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> C-ABCDE sırasını bir insan çiziminin yanına yazın. Karotis ve radyal nabzın yanına yaklaşık sistolik basıncı, yanına da kafa yaralanması yoksa hedefi, varsa kaçınılacak basıncı ekleyin. ${K8('598–599')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> Tek ve iki aşamalı EMS sistemini karşılaştırın. ${K8(596)} Pupilleri geniş, taşikardik ve ateşli hastada cildin kuru ya da terli olması neyi değiştirir? ${K8(606)} Aşırı dozda QRS uzaması hangi maddeleri düşündürür? ${K8(606)} Hangi yanık yüzey alanı küçük olsa da merkeze gider? ${K8(607)} PKG merkezi uzaksa STEMI’de ne yaparsınız? ${K8(600)}</div>
</section>

<section class="wrap blk ders-sec" id="rs03-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>ABD’de sahada paramedik, birçok Avrupa ülkesinde ileri destek gereken hastada hekim vardır. Üstünlüğü kanıtlanmış model yoktur. ${K8('596, 598')}</li>
    <li>Majör travmada sıra C-ABCDE’dir: önce kritik kanama, sonra havayolu. ${K8(598)}</li>
    <li>Kanayan travma hastasında kafa yaralanması yoksa hedef sistolik basınç 90 mmHg’dir; ağır kafa yaralanmasında bir kez bile 90 mmHg’nin altına inmek ölümü iki katına çıkarabilir. ${K8(599)}</li>
    <li>Kanayan travma hastasında ilk 3 saatte TXA kanamaya bağlı ölümü azaltabilir. REBOA’nın sağkalım yararı gösterilmemiştir. ${K8(604)}</li>
    <li>STEMI’de kitabın eşiği 90 dakikadır; PKG yetişmiyorsa uygun hastada fibrinoliz, ardından 24 saat içinde PKG gelir. ${K8(600)}</li>
    <li>Geniş pupil ve taşikardide kuru cilt antikolinerjik, terli cilt sempatomimetik tabloyu düşündürür. Dar pupil ve yavaş solunum opioide uyar. ${K8(606)}</li>
    <li>K8’de %10’u aşan kısmi kalınlıktaki yanıklar, tam kat yanıklar, özel bölge yanıkları, elektrik ve kimyasal yanıklar ile inhalasyon hasarı sevk ölçütlerindendir. ${K8(607)}</li>
  </ul>
  <div data-viz="tamam" data-modul="resus" data-bolum="03"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/resus/02c">← Resüsitasyon algoritmaları ve kardiyak arrest sonrası bakım</a>
    <a href="${resusYol('04a')}">Sonraki: Doğal afetler, ezilme sendromu, patlama/kitlesel yaralanma triyajı ve hastane olay komuta yönetimi →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Resüsitasyon', onermeler });

  VERI.sorular['rs03-1'] = soru(1, 'Hastane öncesi bakım sistemleri ve olay yeri değerlendirmesi hakkında hangileri doğrudur?', 'K8 C2 B67 · Sistemler ve ilk inceleme', [
    { t: 'İki aşamalı sistemde ileri yaşam desteği gereken hastanın hastane öncesi bakımını yalnız paramedikler yürütür.', d: false, n: 'Yanlış. Bu tanım ABD’deki tek aşamalı sisteme uyar; iki aşamalı sistemde bu hastaları ATH hekimi yönetir [[K8 C2 s. 596]].' },
    { t: 'Hastane öncesi majör travmada kritik kanamanın kontrolü havayolundan önce gelir.', d: true, n: 'Doğru. Sıralama C-ABCDE’dir [[K8 C2 s. 598]].' },
    { t: 'K8’in yaklaşık eşleştirmesinde palpe edilebilen radyal nabız yaklaşık 80–90 mmHg sistolik kan basıncına karşılık gelir.', d: true, n: 'Doğru. Karotis nabzı için değer en az 70 mmHg’dir [[K8 C2 s. 598]].' },
    { t: 'Glasgow Koma Skalasında motor yanıta en fazla 5 puan verilir.', d: false, n: 'Yanlış. Motor yanıt en fazla 6, sözel yanıt en fazla 5, göz açma en fazla 4 puandır [[K8 C2 s. 599]].' },
    { t: 'ATMIST kısaltmasındaki “M”, hastanın kullandığı ilaçları ifade eder.', d: false, n: 'Yanlış. ATMIST’te M yaralanmanın oluş biçimidir (mechanism); ilaçlar AMPLE’daki M’dir [[K8 C2 s. 599]].' }
  ]);

  VERI.sorular['rs03-2'] = soru(2, 'Hastane öncesi kanama kontrolü ve reperfüzyon hakkında hangileri doğrudur?', 'K8 C2 B67 · Travma ve kardiyak aciller', [
    { t: 'Ağır kafa yaralanmasında tek bir sistolik basınç düşüşünün (90 mmHg altı) mortaliteyi iki katına çıkarabileceği bildirilmiştir.', d: true, n: 'Doğru. Bu nedenle kafa yaralanması varlığında ya da kuşkusunda hipotansiyona izin verilmez [[K8 C2 s. 599]].' },
    { t: 'CRASH-2’de TXA’nın yararı, ilk doz yaralanmanın üzerinden 3 saatten fazla geçtikten sonra verildiğinde de sürmüştür.', d: false, n: 'Yanlış. Üç saatten sonra kanamaya bağlı ölümde azalma gösterilmemiştir [[K8 C2 s. 604]].' },
    { t: 'Kitapta bildirilen saha REBOA olgularının çoğu ağır pelvik travmayla ilgilidir.', d: true, n: 'Doğru. Öncü kullanım Londra Hava Ambulansındadır [[K8 C2 s. 604]].' },
    { t: 'Doğru yerleştirilmiş savaş uygulama turnikesi nakil sırasında kan kaybını belirgin azaltabilir.', d: true, n: 'Doğru. Kanamayı tümüyle de durdurabilir [[K8 C2 s. 604]].' },
    { t: 'K8’e göre STEMI’de primer PKG zamanında yapılamıyorsa uygun hastada fibrinoliz ve ardından 24 saat içinde PKG yapılması desteklenir.', d: true, n: 'Doğru. Coğrafi uzaklık ya da PKG yapılamayan hastaneye varış bu duruma örnektir [[K8 C2 s. 600]].' }
  ]);

  VERI.sorular['rs03-3'] = soru(3, 'Toksidromlar, çevresel yaralanma ve yanık merkezine sevk hakkında hangileri doğrudur?', 'K8 C2 B67 · Toksikoloji ve yanık', [
    { t: 'Antikolinerjik zehirlenmede beklenen cilt bulgusu belirgin terlemedir.', d: false, n: 'Yanlış. Antikolinerjikler kuru ve kızarık cilt yapar; terleme sempatomimetik ve organofosfatta listelenir [[K8 C2 s. 606]].' },
    { t: 'Miyozis, bütün opioidlerin ortak bulgusudur.', d: false, n: 'Yanlış. Kitap meperidini bu listeden açıkça çıkarır [[K8 C2 s. 606]].' },
    { t: 'Aşırı dozda QRS uzaması trisiklik antidepresan ve kokain zehirlenmesinde görülebilir.', d: true, n: 'Doğru. Tip 1 antiaritmikler ve antihistaminler de listededir [[K8 C2 s. 606]].' },
    { t: 'Yeniden ısıtmanın kesintiye uğrama olasılığı varsa donmuş uzuv yine de sahada hemen ısıtılmalıdır.', d: false, n: 'Yanlış. Çözülen dokunun yeniden donması en yıkıcı sonuçtur; bu durumda sahada ısıtma denenmez [[K8 C2 s. 605]].' },
    { t: 'Toplam vücut yüzey alanının %3’ünü tutan üçüncü derece yanık, yanık merkezine sevk ölçütünü karşılar.', d: true, n: 'Doğru. Üçüncü derece yanık, yaş ve alan sınırı olmaksızın sevk ölçütüdür [[K8 C2 s. 607]].' }
  ]);
})();
