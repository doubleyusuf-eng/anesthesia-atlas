VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01c-1'] = {
  no: 1, kok: 'Tuzak nöropatisi, tetik nokta ve fibromiyalji', kagit: 'Paper B · Ağrı', kaynak: '[[K7 s. 2000–2004]]',
  onermeler: [
    {t:'Saf motor sinirin tuzaklanması ağrı olasılığını dışlar.', d:false, n:'Kas ve eklem afferentleri, saf motor kabul edilen sinirin basısında bile belirsiz bir ağrıya aracılık edebilir. [[K7 s. 2001]]'},
    {t:'Gluteal tetik noktalar S1 radikülopatisini taklit edebilir.', d:true, n:'Kuadratus lumborum ve gluteus medius tetik noktaları bel ağrısı yapar; gluteal tetik noktalar S1 radikülopatisini taklit edebilir. [[K7 s. 2003]]'},
    {t:'Latent tetik noktada palpasyon hassasiyeti kaybolur.', d:false, n:'Akut dönem geçince nokta hassas kalabilir ve sonraki bir stresle yeniden etkinleşebilir. [[K7 s. 2003]]'},
    {t:'WPI 6 ve SS 9 birlikteliği kitapta verilen puan koşulunu karşılar.', d:true, n:'WPI 3–6 aralığında SS en az 9 olmalıdır. [[K7 s. 2003]]'},
    {t:'Düşük doz naltrekson kitapta FDA onaylı fibromiyalji ilaçları arasında yer alır.', d:false, n:'Kitap düşük doz naltreksonu araştırılan tedaviler arasında gösterir. [[K7 s. 2004]]'}
  ]
};
VERI.sorular['ag01c-2'] = {
  no: 2, kok: 'Bel ve bacağa yayılan ağrı', kagit: 'Paper B · Ağrı', kaynak: '[[K7 s. 2005–2013]]',
  onermeler: [
    {t:'L5 kökü L4–L5 diski hizasında dural keseden ayrılır.', d:true, n:'Kök bu düzeyde basıya açıktır ve kanalı daha aşağıda, L5 pedikülünün altından terk eder. [[K7 s. 2005]]'},
    {t:'Diskografide enjeksiyonla hastanın günlük ağrısının oluşması uyumlu ağrıdır.', d:true, n:'Uyum, enjeksiyon sırasında duyulan ağrının hastanın alışık olduğu ağrıya benzemesidir. [[K7 s. 2007]]'},
    {t:'Lateral L4–L5 hernisi tipik olarak S1 kökünü etkiler.', d:false, n:'Bu düzeyde lateral herni L4 köküne basabilir. [[K7 s. 2012]]'},
    {t:'Karşı bacağı kaldırırken ağrının ortaya çıkması kök basısını destekler.', d:true, n:'Çapraz testte ağrı, etkilenen bacağı kaldırmakla oluşan ağrıdan daha güvenilir bir bası bulgusudur. [[K7 s. 2011]]'},
    {t:'Nörojenik kladikasyonda omurgayı fleksiyona getirerek oturmak ağrıyı artırır.', d:false, n:'Dinlenmek, özellikle öne eğilerek oturmak, stenoz ağrısını hafifletebilir. [[K7 s. 2013]]'}
  ]
};
VERI.sorular['ag01c-3'] = {
  no: 3, kok: 'Omurga ağrısında güvenlik ve ayırıcı tanı', kagit: 'Paper B · Ağrı', kaynak: '[[K7 s. 2014–2016]]',
  onermeler: [
    {t:'Servikal girişimlerde partiküllü steroid güvenli bir seçimdir.', d:false, n:'Boyunda partiküllü steroid enjeksiyonu yıkıcı sonuçlarla ilişkilidir ve bundan kaçınılmalıdır. [[K7 s. 2014]]'},
    {t:'C8 kökü C7 pedikülünün altından çıkar.', d:true, n:'Servikal köklerin aynı adlı vertebranın üstünden çıkma düzeni C8 düzeyinde değişir. [[K7 s. 2014]]'},
    {t:'Spinal tüberküloz ateş ve lökositoz olmadan seyredebilir.', d:true, n:'Spinal enfeksiyonun tek belirgin yakınması kronik bel ağrısı olabilir. [[K7 s. 2015]]'},
    {t:'Akut spinal enfeksiyona yeni güçsüzlük eklenmesi acil cerrahi gerektirir.', d:true, n:'Kitap akut güçsüzlükte acil cerrahi girişim, akut enfeksiyon bulgularında gecikmeden antibiyotik tedavisi belirtir. [[K7 s. 2015]]'},
    {t:'Erken anti-TNF-α tedavisi ankilozan spondilitin ilerlemesini azaltabilir.', d:true, n:'Kitap bu yararla birlikte enfeksiyon ve lenfoma riskinde olası artışı bildirir. [[K7 s. 2016]]'}
  ]
};

const AG01C_OKUMA = {
  "sinir": [
    "Önce uyuşmanın sınırını bulun: duyu siniri sıkıştığında ağrı ve uyuşma genellikle dar geçidin distalinde, o sinirin ulaştığı alanda hissedilir. [[K7 s. 2001]]",
    "Güç kaybının hangi kaslarla sınırlı kaldığına bakın; motor sinir basısında bu kaslar etkilenen sinirin beslediği kaslardır. [[K7 s. 2001]] Kas veya eklem afferentleri belirsiz ağrıya katkıda bulunabilir. [[K7 s. 2001]]",
    "Karma sinir de anatomik bir geçitte sıkışabilir; duyu yakınmasının dağılımı ve ilgili kasların gücü birlikte değerlendirilir. [[K7 s. 2000–2001]]"
  ],
  "tetik": [
    "Büyük travma veya yineleyen küçük travmalar başlangıçta rol oynayabilir; akut yaralanmayı izleyen etkin tetik nokta uyarılınca ağrı oluşur. [[K7 s. 2003]]",
    "Etkin noktadan başlayan ağrıya kas spazmı eklenir; spazmın sürmesi ağrının da devam etmesine katkıda bulunur. [[K7 s. 2003]]",
    "Akut yakınma yatıştığında ağrı üreten nokta latent duruma geçebilir; hasta artık aynı ağrıyı duymasa da bölge palpasyonda hassastır. [[K7 s. 2003]]",
    "Yeni bir stres latent noktayı yeniden etkinleştirebilir; bu nedenle ilk atağın düzelmesi her zaman tetik noktanın kaybolduğu anlamına gelmez. [[K7 s. 2003]]"
  ],
  "puan": [
    "WPI 3–6 aralığında SS için eşik 9’dur; eşik sağlansa bile en az üç aylık benzer belirti düzeyi ve alternatif açıklama bulunmaması ayrıca aranır. [[K7 s. 2003]]",
    "WPI en az 7 olduğunda SS için 5 puan yeterlidir; bu eşleşme üç tanı koşulundan yalnızca puan koşulunu karşılar. [[K7 s. 2003]]"
  ],
  "patrick": [
    "Sırtüstü hastada muayene edilen kalçanın hareketini ve topuğun karşı bacakla temasını izleyin. [[K7 s. 2004]]",
    "Muayene edilen bacağın topuğu karşı dizin üzerindedir; bu konum bükülü dizin dışa açılmasına izin verir. [[K7 s. 2004]]",
    "Muayeneyi yapan kişi topuğu karşı dizde tutan pozisyonda aynı tarafın dizine aşağı doğru basar. [[K7 s. 2004]]",
    "Kalçada ya da sakroiliyak eklemde ağrı oluşması pozitif Patrick bulgusudur ve bel ağrısının kaynağını araştırmaya yardım eder. [[K7 s. 2004]]"
  ],
  "bazivertebral": [
    "Görüntüde sağ L4 pedikülünden vertebra cismine uzanan transpediküler ablasyon yolu şematik olarak gösterilmiştir. [[K7 s. 2007–2008]]",
    "Kitaptaki ön-arka floroskopi örneğinde trokar sağ L4 pedikülünden ilerletilmiştir; hedef vertebra cisminin içindedir. [[K7 s. 2008]]",
    "Kıvrımlı probun ucu orta hattı geçerek bazivertebral sinirin dağılımına ulaşır. [[K7 s. 2008]]",
    "Olgu görüntüsünde prob ucu, cismin arka yüzünün orta noktasına göre 1 cm öndedir. [[K7 s. 2008]]"
  ],
  "bacak": [
    "Sırtüstü hastada muayene edilen bacak kaldırılırken diz açık tutulur; ağrı oluştuğunda bacağın açısı kaydedilir. [[K7 s. 2011]]",
    "Etkilenen tarafın dizi tam ekstansiyonda tutulur; testte ağrının başladığı açı hasta üzerinde gözlenir. [[K7 s. 2011]]",
    "Bacak kaldırılmışken ayak bileğini dorsifleksiyona getirmek lumbosakral pleksusta gerilmeyi artırır ve genellikle ağrıyı şiddetlendirir. [[K7 s. 2011]]",
    "Karşı bacağın kaldırılmasıyla ağrının ortaya çıkması sinir kökü basısını destekler ve aynı taraftaki teste göre daha güvenilir bir işarettir. [[K7 s. 2011]]"
  ],
  "konum": [
    "Dural keseden L4–L5 hizasında ayrılan L5 kökü aşağı ve laterale doğru ilerler; santral L4–L5 hernisi bu geçiş sırasında köke basabilir. [[K7 s. 2005]] [[K7 s. 2012]]",
    "Lateral L4–L5 hernisinde aynı düzeyden çıkan L4 kökü etkilenebilir; yalnız disk aralığının adı bası altındaki kökü belirlemeye yetmez. [[K7 s. 2012]]"
  ],
  "stenoz": [
    "Hafif–orta darlıkta radiküler yakınmalar epidural steroide yanıt verebilir; amaçlardan biri hastanın fizik tedaviye katlanabilmesidir. [[K7 s. 2013]]",
    "Orta–ağır darlıkta MILD için uygunluk değerlendirilebilir; lamina ve ligamentum flavumun perkütan şekillendirilmesi santral basıyı azaltmayı amaçlar. [[K7 s. 2013]]",
    "Birden çok düzeyde ağır belirtiler varsa cerrahi dekompresyon gerekebilir. [[K7 s. 2013]]"
  ],
  "enfeksiyon": [
    "Kronik ağrıda ateş ve lökositozun bulunmaması, özellikle spinal tüberküloz olasılığını ortadan kaldırmaz. [[K7 s. 2015]]",
    "Akut diskit, osteomiyelit ve epidural apse ateş ve inflamasyon belirteçlerinde yükselmeyle ortaya çıkabilir; antibiyotik tedavisi gecikmeden başlatılır. [[K7 s. 2015]]",
    "Akut enfeksiyona akut güçsüzlük eklendiğinde antibiyotik tedavisinin yanı sıra acil cerrahi girişim gerekir. [[K7 s. 2015]]"
  ]
};
const AG01C_NAV = [
  ['tuzak','Tuzak nöropatileri'], ['kas','Tetik nokta'], ['fibro','Fibromiyalji'], ['bel','Bel ve kalça'],
  ['disk','Disk ve son plak'], ['kok','Kök basısı'], ['stenoz','Stenoz ve faset'], ['diger','Diğer nedenler'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
const ag01cSekil = (id, baslik, aciklama) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="ag01c_${id}">${AG01C_OKUMA[id].map(m => '<p>'+m+'</p>').join('')}</div><p class="viz-cap" aria-live="polite">${aciklama}</p></div>`;
SAYFALAR['dersler/agri/01c'] = {
  grup:'dersler', eyebrow:'Ağrı · Bölüm 1 · Ders 01c',
  baslik:'Tuzak sendromları, miyofasiyal ağrı, fibromiyalji ve bel ağrısı',
  lede:'Ağrının dağılımı hangi yapıyı düşündürür? Muayenede hangi bulgu ilk kararınızı değiştirir?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${AG01C_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="ag01c-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="ag01c-tuzak"><h2>Tuzak nöropatisi: ağrıyı sinirin alanında aramak</h2>
<p class="intro">Anatomik olarak dar bir geçitten geçen duyu, motor ya da karma sinir basıya uğrayabilir. [[K7 s. 2000]] Ağrının dağılımı ve hangi kasların güç kaybettiği, basının yerini bulmaya yardım eder. [[K7 s. 2001]]</p>
${ag01cSekil('sinir','Bası hangi lifleri etkiliyor?','Duyu alanını, kas gücünü ve ağrının bası noktasına göre yerini karşılaştırın. [[K7 s. 2001]]')}
<p>Genetik yatkınlıkla birlikte tekrarlayan büyük veya küçük travmalar rol oynayabilir. [[K7 s. 2000]] Komşu tendon kılıfının iltihabı sık bir bası nedenidir. [[K7 s. 2000]] Duyu siniri tutulunca hasta çoğu kez sıkışmanın distalinde, sinirin alanında ağrı ve uyuşma tarif eder. [[K7 s. 2001]] Daha seyrek olarak ağrı proksimale yansır. [[K7 s. 2001]]</p>
<p>Motor sinirin beslediği kaslarda güç azalır. [[K7 s. 2001]] Saf motor kabul edilen bir sinir sıkıştığında bile kas ve eklemden gelen afferentler iyi lokalize edilemeyen ağrıya aracılık edebilir. [[K7 s. 2001]] Siyatik sinir tuzaklanması disk hernisine benzer yakınma verebilir. [[K7 s. 2001]]</p>
<h3>Hangi dar geçit, hangi ağrı dağılımı?</h3>
<div class="ag01c-kartlar">
<div><h4>Baş, boyun ve omuz</h4><ul>
<li><b>Eagle sendromu.</b> Stiloid çıkıntı veya stilohiyoid bağ VII, IX ve X. kraniyal sinirleri etkileyebilir; ağrı aynı tarafta tonsil, dil kökü, temporomandibüler eklem ve kulakta hissedilir. [[K7 s. 2002]]</li>
<li><b>Brakiyal pleksus.</b> Ön skalen kas veya servikal kosta düzeyindeki sıkışma kol ve önkolun ulnar yanında ağrı yapar (skalenus antikus sendromu). [[K7 s. 2002]]</li>
<li><b>Supraskapular sinir.</b> Supraskapular çentikte sıkıştığında ağrı omzun arka ve dış yüzüne dağılır. [[K7 s. 2002]]</li></ul></div>
<div><h4>Önkol ve el</h4><ul>
<li><b>Median sinir.</b> Pronator teres düzeyinde proksimal önkol ve ilk üç parmağın palmar yüzü ağrır (pronator sendromu); karpal tünelde ağrı ilk üç parmağın palmar yüzündedir (karpal tünel sendromu). [[K7 s. 2002]]</li>
<li><b>Ulnar sinir.</b> Dirsekte kubital fossadaki sıkışma (kubital tünel sendromu) ve el bileğinde Guyon kanalındaki sıkışma dördüncü ve beşinci parmaklarda ağrı oluşturabilir. [[K7 s. 2002]]</li></ul></div>
<div><h4>Pelvis ve uyluk</h4><ul>
<li><b>Lateral femoral kutanöz sinir.</b> Ön iliyak diken hizasında inguinal bağın altında sıkışma, uyluğun ön-dış yüzünde ağrıya yol açar (meraljia parestetika). [[K7 s. 2002]]</li>
<li><b>Obturator sinir.</b> Obturator kanaldaki tuzaklanmanın ağrısı uyluğun üst-iç kesimindedir. [[K7 s. 2002]]</li>
<li><b>Safen sinir.</b> Subsartoryal tünel (adduktor kanal) basısı baldırın iç yanında hissedilir. [[K7 s. 2002]]</li>
<li><b>Siyatik sinir.</b> Siyatik çentik düzeyinde ağrı kalça ve bacağa yayılabilir (piriformis sendromu). [[K7 s. 2002]]</li></ul></div>
<div><h4>Bacak ve ayak</h4><ul>
<li><b>Ortak peroneal sinir.</b> Fibula boynundaki bası bacağın alt-dış kısmı ve ayakta ağrı yapar. [[K7 s. 2002]]</li>
<li><b>Derin peroneal sinir.</b> Ön tarsal tüneldeki sıkışma ayak başparmağında veya ayakta hissedilir. [[K7 s. 2002]]</li>
<li><b>Yüzeyel peroneal sinir.</b> Ayak bileği üstündeki derin fasya düzeyinde bası, bileğin önünde ve ayak sırtında ağrı yapar. [[K7 s. 2002]]</li>
<li><b>Posterior tibial sinir.</b> Arka tarsal tünel sıkışmasında ayak tabanı ağrır (tarsal tünel sendromu). [[K7 s. 2002]]</li>
<li><b>İnterdijital sinir.</b> Derin transvers tarsal bağ düzeyindeki sıkışma parmak araları ve ayakta hissedilir (Morton nöroması). [[K7 s. 2002]]</li></ul></div></div>
<p>Elektromiyografi ve sinir iletim çalışmaları çoğu kez tanıyı doğrular. [[K7 s. 2001]] Lokal anestezikle, gerektiğinde kortikosteroid ekleyerek yapılan sinir bloğu hem tanıya katkı sağlayabilir hem geçici analjezi verebilir. [[K7 s. 2001]] Tedavi genellikle oral analjezik ve geçici immobilizasyonla başlar; zamanla cerrahi dekompresyon gerekebilir. [[K7 s. 2001]] Kompleks bölgesel ağrı sendromu gelişirse sempatik bloktan yarar görülebilir. [[K7 s. 2001]]</p></section>

<section class="wrap blk ders-sec" id="ag01c-kas"><h2>Miyofasiyal ağrı: tanıdık ağrıyı yeniden oluşturmak</h2>
<p class="intro">Bir kas veya ilişkili bağ dokusundaki küçük, belirgin hassas bölgeye basınca hastanın ağrısının yeniden ortaya çıkması miyofasiyal tetik noktayı düşündürür. [[K7 s. 2002–2003]] Yayılım tekrarlanabilir bir örüntü gösterir, ancak dermatom sınırlarını izlemez. [[K7 s. 2002]]</p>
${ag01cSekil('tetik','Yaralanmadan latent tetik noktaya','Akut yaralanma, spazm ve yeni stres arasında tetik noktanın davranışını izleyin. [[K7 s. 2003]]')}
<p>Bu sık tablonun başlıca yakınmaları sızlayıcı kas ağrısı, spazm, sertlik ve güçsüzlüktür. [[K7 s. 2002]] Birden çok kas tutulabilir; palpasyonda tetik nokta üzerinde ip gibi gergin bir bant ele gelebilir. [[K7 s. 2002]] Bazen bölgede vazokonstriksiyon veya piloereksiyon gibi otonom bulgular vardır. [[K7 s. 2002]]</p>
<p>Büyük bir yaralanma ya da tekrarlayan mikrotravmalar başlangıçta önemli olabilir, ancak mekanizma tam açıklanamamıştır. [[K7 s. 2003]] Akut yaralanmadan sonra etkinleşen noktanın uyarılması ağrı doğurur ve ardından gelişen spazm ağrıyı sürdürür. [[K7 s. 2003]] Atak yatışınca nokta hassas kalabilir, kendiliğinden ağrı üretmez ve sonraki bir stresle yeniden etkinleşebilir. [[K7 s. 2003]]</p>
<ul><li><b>Nerede aranır?</b> Levator skapula, masseter, kuadratus lumborum ve gluteus medius sık yerleşimlerdir. [[K7 s. 2003]] Bel ağrısında son iki kas mutlaka düşünülmelidir; gluteal tetik nokta S1 radikülopatisini taklit edebilir. [[K7 s. 2003]]</li>
<li><b>Etkin noktada hedef.</b> Sendrom sekelsiz düzelebilse de birçok hastada latent noktalar kalır. [[K7 s. 2003]] Aktif dönemde amaç kasın uzunluğunu ve esnekliğini geri kazandırmaktır; tetik noktaya 1–3 mL lokal anestezik enjeksiyonu analjezi sağlayabilir. [[K7 s. 2003]]</li>
<li><b>Hareket açıklığı.</b> Etil klorür veya florokarbon (florometan) spreyiyle yüzeyel soğutma refleks gevşeme sağlayarak germe, masaj ve ultrason tedavisini kolaylaştırabilir. [[K7 s. 2003]] Fizik tedavi normal hareket açıklığını yeniden kazanmaya ve korumaya yönelir; biyogeribildirim de yardımcı olabilir. [[K7 s. 2003]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01c-fibro"><h2>Fibromiyalji: iki puan, üç koşul</h2>
<p class="intro">Kitabın aktardığı Amerikan Romatoloji Koleji ölçütlerinde ağrının yaygınlığı, belirti şiddeti, süre ve başka bir açıklamanın varlığı birlikte değerlendirilir. [[K7 s. 2003]]</p>
${ag01cSekil('puan','Aynı SS puanı iki WPI aralığında yeterli mi?','WPI aralığı değiştiğinde karşılanması gereken belirti şiddeti eşiği de değişir. [[K7 s. 2003]]')}
<ol><li><b>Puan koşulu.</b> Yaygın Ağrı İndeksi (WPI) en az 7 ise Belirti Şiddeti (SS) puanının en az 5 olması gerekir. [[K7 s. 2003]] WPI 3–6 arasındaysa gereken SS puanı en az 9’dur. [[K7 s. 2003]]</li>
<li><b>Süre.</b> Belirtiler en az 3 aydır benzer düzeyde sürmelidir. [[K7 s. 2003]]</li>
<li><b>Alternatif açıklama.</b> Ağrıyı açıklayan başka bir hastalık bulunmamalıdır; bu üç koşul bir arada fibromiyalji tanısını düşündürür. [[K7 s. 2003]]</li></ol>
<p>Tedaviye kardiyovasküler kondisyon ve kuvvet egzersizleri, uyku hijyeni, bilişsel davranışçı tedavi, tai chi ve hasta eğitimi dahil edilebilir. [[K7 s. 2004]] Kitap ABD’de fibromiyalji için FDA onayı bulunan ilaçları pregabalin, duloksetin ve milnasipran olarak sıralar. [[K7 s. 2004]] Düşük doz naltrekson, kitabın yayımlandığı dönemde araştırılmaktadır. [[K7 s. 2004]]</p></section>

<section class="wrap blk ders-sec" id="ag01c-bel"><h2>Bel, sakroiliyak eklem ve kalça ağrısını ayırmak</h2>
<p class="intro">Bel ağrısı sık görülür ve önemli bir işlev kaybı nedenidir; en sık lumbosakral zorlanma, dejeneratif disk hastalığı ve miyofasiyal sendromlarla ilişkilidir. [[K7 s. 2004]] Kalça hastalığı da belden kaynaklanan ağrıyı taklit edebilir. [[K7 s. 2004]]</p>
${ag01cSekil('patrick','Patrick testi: topuk, diz ve ağrının yeri','Muayenede kalça veya sakroiliyak eklemde ağrı oluşması bu yapılardan kaynaklanan bel ağrısını düşündürür. [[K7 s. 2004]]')}
<p>Sırtüstü hastada muayene edilen tarafın topuğu karşı dizin üzerine konur ve bükülü diz aşağı bastırılır. [[K7 s. 2004]] Bu sırada kalça veya sakroiliyak eklemde ağrı ortaya çıkması pozitif Patrick bulgusudur. [[K7 s. 2004]] FABERE adı sırasıyla fleksiyon, abdüksiyon, dış rotasyon ve ekstansiyonu anlatır. [[K7 s. 2004]]</p>
<p>Bacak ağrısı eşlik etsin veya etmesin, doğumsal, travmatik, dejeneratif, inflamatuvar, enfeksiyöz, metabolik, psikolojik ve neoplastik nedenler de değerlendirilir. [[K7 s. 2004]] Pankreas, böbrek, üreter ve aort gibi retroperitoneal yapıların hastalıkları bele yansıyabilir. [[K7 s. 2004]] Pelviste uterus ve adneksler, prostat veya rektosigmoid kolon ağrı kaynağı olabilir. [[K7 s. 2004]]</p>
<h3>Hangi yapı ağrı iletebilir?</h3>
<p>Önde silindirik vertebra cisimleri disklerle birleşir ve ön-arka longitudinal bağlarla desteklenir. [[K7 s. 2004]] Arkada her cisimden uzanan kemik arkta iki pedikül, iki transvers çıkıntı, iki lamina ve bir spinöz çıkıntı bulunur. [[K7 s. 2004]] Transvers ve spinöz çıkıntılara omurgayı hareket ettiren ve koruyan kaslar tutunur; komşu omurlar arkada iki kayıcı faset eklemle birleşir. [[K7 s. 2004]] <a href="#/dersler/anatomi/03a">Servikal, torasik ve lomber vertebralar</a></p>
<p>Sinüvertebral dal, spinal sinir ön ve arka dallarına ayrılmadan çıkar ve intervertebral foramene geri döner. [[K7 s. 2005]] Arka longitudinal bağa, anulus fibrozusun arka kesimine, periosta, duraya ve epidural damarlara duyu lifleri taşır. [[K7 s. 2005]] Paraspinal yapıları primer arka dal besler; her faset eklem bir üst ve bir alt düzeydeki arka dalların medial dallarından lif alır. [[K7 s. 2005]]</p>
<h3>Zorlanma mı, eklem ağrısı mı?</h3>
<ul><li><b>Akut burkulma ve tekrarlayan zorlanma.</b> Bel ağrısı yakınmalarının yaklaşık %80–90’ı ağır kaldırma, düşme veya ani olağandışı omurga hareketiyle ilişkili burkulma ya da zorlanmadan kaynaklanır. [[K7 s. 2005]] Kitap belirgin bir akut yaralanma için <i>sprain</i>, tekrarlayan küçük hasarlara bağlı daha kronik ağrı için <i>strain</i> terimini kullanır. [[K7 s. 2005]]</li>
<li><b>Kas ve bağ.</b> Paravertebral kas veya bağ yaralanması refleks spazm yapar; tetik nokta eşlik edebilir. [[K7 s. 2005]] Künt ve sızlayıcı ağrı bazen gluteal bölgeye veya kalçalara yayılır. [[K7 s. 2005]] Akut burkulma genellikle 1–2 haftada kendiliğinden düzelir; istirahat ve oral analjezik semptomatik tedaviyi oluşturur. [[K7 s. 2005]]</li>
<li><b>Sakroiliyak eklem.</b> Vücudun en büyük eklemlerinden biri olan bu eklem yükü gövdeden alt ekstremitelere aktarır ve rotasyon yaralanmasına açıktır. [[K7 s. 2005]] Akut veya kronik travma subluksasyona yol açabilir; ağrı posterior iliumdan kalçaya, uyluğun arkasına ve dize uzanır. [[K7 s. 2005]]</li>
<li><b>Sakroiliyak kaynağı sınamak.</b> Özellikle arka üst iliyak dikenin medialinde palpasyon hassasiyeti ve eklem kompresyonuyla ağrı tanıyı düşündürür. [[K7 s. 2005]] Eklem içine 3 mL lokal anestezik sonrası ağrının geçmesi tanısaldır ve tedavi edici de olabilir. [[K7 s. 2005–2006]] İntraartiküler steroid düşünülebilir. [[K7 s. 2006]]</li>
<li><b>Analjeziyi uzatmak.</b> Eklem enjeksiyonuna veya ilgili sinirlerin tanısal enjeksiyonuna iyi ilk yanıt alınmışsa L5 dorsal dalı ile S1, S2 ve S3 lateral dallarına radyofrekans ablasyonu düşünülebilir. [[K7 s. 2006]]</li></ul>
<h3>Gluteal bölge ve koksiks</h3>
<p>Koksiks ya da çevre bağların travması koksidini yapabilir. [[K7 s. 2006]] Fizik tedavi, koksiksin yanlarına uygulanan koksigeal sinir blokları, ablasyon veya nöromodülasyon ağrıyı giderebilir. [[K7 s. 2006]] Piriformis sendromunda gluteal ağrıya siyatik dağılımda uyuşma ve karıncalanma eşlik edebilir; gerçek bir sinir tuzaklanması şart değildir. [[K7 s. 2006]]</p>
<p>Piriformis kasının gövdesine veya başlangıç ve tutunma yerindeki tetik noktalara lokal anestezik enjeksiyonu yarar sağlayabilir. [[K7 s. 2006]] Gluteal ağrı belirgin işlev kaybı yapabilir; spinal stenoz ve disk hastalığı da bu bölgede ağrı oluşturabilir. [[K7 s. 2006]]</p></section>
<section class="wrap blk ders-sec" id="ag01c-disk"><h2>Disk mi, vertebra son plağı mı?</h2>
<p class="intro">Sürekli aksiyel bel ağrısında uzun süre oturmak, ayakta durmak ya da aynı pozisyonda kalmakla artan rahatsızlık disk kaynaklı bir bileşeni düşündürebilir. [[K7 s. 2006–2007]] Son plakta dejenerasyon varsa vertebrojenik ağrı da değerlendirilir. [[K7 s. 2007]]</p>
${ag01cSekil('bazivertebral','Vertebrojenik ağrıda transpediküler yol','L4’ün sağ pedikülünden vertebra cismindeki bazivertebral sinir dağılımına uzanan yolu izleyin. [[K7 s. 2008]]')}
<h3>Yük taşıyan disk nasıl değişir?</h3>
<p>Diskler omurganın taşıdığı yükün en az üçte birini üstlenir. [[K7 s. 2006]] Gençlikte jel kıvamındaki nükleus pulpozus yaş ve travmayla dejenerasyona uğrar ve fibrözleşir. [[K7 s. 2006]] Çevresindeki anulus fibrozus arkada en incedir; üst ve alt sınırları kıkırdak plaklar oluşturur. [[K7 s. 2006]]</p>
<ul><li><b>Arkaya yer değiştirme.</b> Nükleusun posteriora protrüzyonu veya ekstrüzyonu diskojenik ağrının iki ana mekanizmasından biridir. [[K7 s. 2006]]</li>
<li><b>Yükseklik kaybı.</b> Disk çöktükçe komşu vertebra cisimlerinin diske bakan kenarlarında reaktif kemik çıkıntıları (osteofitler) gelişebilir. [[K7 s. 2006]]</li></ul>
<p>Lomber bölgenin geniş hareket açıklığı ve arka longitudinal bağın L2–L5 arasında en ince oluşu burada dejenerasyonun sık görülmesini açıklar. [[K7 s. 2006]] Fazla vücut ağırlığı ve sigara da rol oynayabilir. [[K7 s. 2006]] Ancak diskin kronik bel ağrısına katkısı her hastada açık değildir. [[K7 s. 2006–2007]]</p>
<h3>Diskografide basınç ve ağrının niteliği</h3>
<ol><li><b>Başlangıç.</b> Bazen belirli bir diskin ağrı kaynağı olup olmadığına nesnel bir ipucu aranır; disk içine yerleştirilen iğneyle açılış basıncı ölçülebilir. [[K7 s. 2007]]</li>
<li><b>Kontrast.</b> Radyokontrast enjeksiyonu genellikle disk içi basıncı yükseltir; hastanın ağrısını tetikleyebilir ve disk içindeki yırtığı görüntüde ortaya çıkarabilir. [[K7 s. 2007]]</li>
<li><b>Yorum.</b> Hastanın günlük ağrısına benzeyen yanıt uyumlu, benzemeyen yanıt uyumsuz ağrıdır. [[K7 s. 2007]] Enjeksiyon sonu basıncı açılış değerinin pek üstüne çıkmıyorsa epidural boşluğa uzanan bir fissür olasılığı vardır. [[K7 s. 2007]]</li></ol>
<p>Diskojenik ağrıda konservatif tedavi, disk içine steroid, posterior anulusu radyofrekansla ısıtma, herniye parçaları cerrahi olarak çıkarma veya kemik grefti ya da implantla füzyon seçenekleri vardır. [[K7 s. 2007]] Başarı değişkendir; hem değerlendirme hem tedavi tartışmalıdır ve araştırılmaktadır. [[K7 s. 2007]]</p>
<div class="note plain"><b>Görüntü üzerinden vaka kartı.</b> Kitabın iki düzeyli ablasyon örneğinde aksiyel ağrı ve dejeneratif son plak değişiklikleri için ele alınan hedef intraosseöz bazivertebral sinirdir. [[K7 s. 2007–2009]] Transpediküler radyofrekans klinik çalışmalarla desteklenmiştir ve tanısal diskografi gereksinimini ortadan kaldırabilir. [[K7 s. 2007]]</div>
<ul><li><b>Ön-arka floroskopi.</b> Trokar sağ L4 pedikülünden ilerler; kıvrımlı prob orta hattı geçerek vertebra cisminin arka yüzünün orta noktasından 1 cm önde sonlanır. [[K7 s. 2008]]</li>
<li><b>Sagittal T2 MRG.</b> İşlemden sonra L3 ve L4’te 1 cm’lik küresel lezyonlar görülür; Modic değişiklikleri L3 alt ve L4 üst son plaklarındadır. [[K7 s. 2009]]</li>
<li><b>STIR sekansı.</b> Yağ sinyalini baskılar, neoplastik ve inflamatuvar dokunun sinyalini belirginleştirir. [[K7 s. 2010]] L3 ve L4’ün ilgili son plaklarındaki inflamasyon bu örnekte aktif dejenerasyonu gösterir. [[K7 s. 2010]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01c-kok"><h2>Disk hernisi: kökü bulmak ve önceliği belirlemek</h2>
<p class="intro">Anulus fibrozus ve arka longitudinal bağ zayıfladığında nükleus pulpozus arkaya, spinal kanala doğru herniye olabilir. [[K7 s. 2010]] Hernilerin %90’ı L4–L5 ya da L5–S1 düzeyindedir. [[K7 s. 2010–2011]]</p>
${ag01cSekil('bacak','Düz bacak kaldırma testinde hangi bulgu kaydedilir?','Sırtüstü hastada diz tam ekstansiyondayken ağrının başladığı açı kaydedilir. [[K7 s. 2011]]')}
<p>Yakınmalar genellikle fleksiyon yaralanması veya ağır kaldırma sonrasında başlar; diskte bombeleşme, protrüzyon ya da ekstrüzyon eşlik edebilir. [[K7 s. 2011]] Herni çoğu kez posterolateraldir ve komşu kökün basısı ilgili dermatom boyunca radiküler ağrıya yol açar. [[K7 s. 2011]] Alt lomber kök basısıyla siyatik sinir boyunca yayılan ağrıya siyatalji denir. [[K7 s. 2011]]</p>
<p>Disk materyali anulusu ve arka longitudinal bağı aştığında serbest parçalar kanal veya foramende sıkışabilir. [[K7 s. 2011]] Büyük bir posterior bombeleşme veya büyük ekstrüde parçalar daha seyrek olarak dural kese içindeki kauda ekuinaya basar. [[K7 s. 2011]] İki taraflı ağrı ve idrar retansiyonu, daha seyrek de dışkı inkontinansı bu olasılığı düşündürür. [[K7 s. 2011]]</p>
<p>Eğilmek, yük kaldırmak, uzun süre oturmak ve karın içi basıncı artıran öksürme, hapşırma veya ıkınma ağrıyı artırır; yatmak genellikle rahatlatır. [[K7 s. 2011]] Arka longitudinal bağ yönündeki bombeleşme belden kalçaya veya gluteal bölgeye yayılan ağrı da yapabilir. [[K7 s. 2011]] Uyuşma veya güçsüzlük kök tutulumunu düşündürür. [[K7 s. 2011]]</p>
<p>Testte etkilenen bacak kaldırılırken ayak bileğini dorsifleksiyona getirmek lumbosakral pleksusu daha fazla gerer ve genellikle ağrıyı artırır. [[K7 s. 2011]] Karşı bacağı kaldırırken ağrı oluşması kök basısı için daha güvenilir bir bulgudur. [[K7 s. 2011]]</p>
<h3>Ağrı dağılımını kas gücü ve refleksle eşleştirmek</h3>
<div class="ag01c-kartlar"><div><h4>L3–L4 diski · L4 kökü</h4><p>Ağrı uyluğun ön-dış yüzünden baldırın ön-iç yüzüne, ayak bileğine kadar uzanır. [[K7 s. 2011]] Kuadriseps zayıflar ve diz refleksi etkilenir. [[K7 s. 2011]]</p></div>
<div><h4>L4–L5 diski · L5 kökü</h4><p>Ağrı lateral uyluk, anterolateral baldır ve ayak sırtının medialine, özellikle ilk iki parmak arasına yayılır. [[K7 s. 2011]] Ayak dorsifleksiyonu zayıflar; etkilenen refleks yoktur. [[K7 s. 2011]]</p></div>
<div><h4>L5–S1 diski · S1 kökü</h4><p>Gluteal bölge, posterior uyluk, posterolateral baldır, ayak sırtının dışı ve taban ağrıyabilir; özellikle dördüncü ve beşinci parmak arası etkilenir. [[K7 s. 2011]] Plantar fleksiyon zayıflar ve ayak bileği refleksi etkilenir. [[K7 s. 2011]]</p></div></div>
${ag01cSekil('konum','L4–L5 diskinde herninin yerini değiştirin','Aynı diskin santral ve lateral hernileri farklı köklere basabilir. [[K7 s. 2012]]')}
<p>Lomber sinir kökü dural keseden ayrılıp kendi foramenine ulaşıncaya kadar laterale doğru 1–2 cm iner. [[K7 s. 2005]] Örneğin L5 kökü L4–L5 diski hizasında keseden ayrılır ve burada basıya daha yatkındır; kanaldan L5 pedikülünün altında, L5–S1 diskinin karşısında çıkar. [[K7 s. 2005]] Santral herni genellikle alttaki kökü, lateral herni ise diskle aynı düzeydeki kökü etkiler. [[K7 s. 2012]]</p>
<h3>Görüntüleme kime gerekir?</h3>
<p>Kitabın aktardığı Amerikan Ağrı Derneği önerisinde özgül olmayan bel ağrısı için rutin görüntüleme veya başka tanısal test istenmez. [[K7 s. 2012]] MRG kullanımındaki artışla birlikte bel cerrahileri birkaç kat artmış, ancak hasta sonuçları iyileşmemiştir. [[K7 s. 2012]] Yakınması olmayan kişilerin %30–40’a varan bölümünde BT ya da MRG’de yapısal anormallik saptanabilir. [[K7 s. 2012]]</p>
<p>Hastanın bu bulguları öğrenmesi sağlığına ve işlevsel kapasitesine ilişkin algısını etkileyebilir. [[K7 s. 2012]] Ağır veya ilerleyici nörolojik kayıp ya da ciddi bir altta yatan hastalık kuşkusu varsa görüntüleme ve diğer incelemeler gerekir. [[K7 s. 2012]] İnce sinir basısını değerlendirmede en duyarlı test BT miyelografidir; ağrı örüntüsü ile klinik bulgular uyuşmuyorsa diskografi düşünülebilir. [[K7 s. 2012]]</p>
<h3>Seyir ve tedavi</h3>
<ol><li><b>Hedef.</b> Disk hernisinin seyri çoğunlukla iyidir; ağrı genellikle 2 aydan kısa sürer. [[K7 s. 2012]] Radikülopatisi olanlar dahil, cerrahi dışı tedavi alanların %75’inden fazlasında ağrı tamamen veya hemen tamamen geçer. [[K7 s. 2012]] Hedef ağrıyı azaltmak, mümkün olan en iyi işlev düzeyine ve çalışıyorsa işine dönüşü sağlamaktır. [[K7 s. 2012]]</li>
<li><b>Akut ağrı.</b> Aktiviteyi düzenleme, nonsteroid antiinflamatuvar ilaç (NSAİİ) ve parasetamol başlangıç seçenekleridir. [[K7 s. 2012]] Şiddetli ağrıda kısa süreli opioid düşünülebilir. [[K7 s. 2012]] <a href="#/dersler/farmakoloji/10c">NSAİİ ve parasetamol</a> · <a href="#/dersler/farmakoloji/10a">Opioid farmakolojisi</a></li>
<li><b>Rehabilitasyon.</b> Akut yakınmalar yatışınca fizyoterapist bel egzersizlerini öğretebilir. [[K7 s. 2012]] Sigara bırakılmalıdır; nikotin zaten görece damarsız olan diskin kanlanmasını daha da bozabilir. [[K7 s. 2012]]</li>
<li><b>Dekompresyon.</b> Nükleustan az miktarda materyalin perkütan çıkarılması kök basısını azaltabilir. [[K7 s. 2012]] Herni düzeyiyle uyumlu akut güçsüzlük varsa cerrahi tedavi düşünülmelidir. [[K7 s. 2012]]</li>
<li><b>Üç aydan uzun süren yakınmalar.</b> Ağrı kronik kabul edilebilir ve çok disiplinli yaklaşım gerektirebilir. [[K7 s. 2012–2013]] Fizik tedavi rehabilitasyonun önemli bir parçasıdır; NSAİİ ve antidepresanlar yararlı olabilir, perkütan girişimler değerlendirilebilir. [[K7 s. 2013]] Bel destekleri paraspinal kasları zayıflatabileceğinden önerilmez. [[K7 s. 2013]]</li></ol></section>

<section class="wrap blk ders-sec" id="ag01c-stenoz"><h2>Stenoz, faset ve servikal ağrı</h2>
<p class="intro">Uzun süre ayakta durmak veya yürümekle başlayan ve öne eğilip oturmakla hafifleyen ağrı nörojenik kladikasyonu düşündürür. [[K7 s. 2013]] Faset ağrısında ise omurganın hiperekstansiyonu ve yana rotasyonu yakınmayı belirginleştirir. [[K7 s. 2013–2014]]</p>
${ag01cSekil('stenoz','Stenozda bulgu ve şiddete göre hangi yol açılır?','Radiküler belirtileri, kanal darlığının şiddetini ve tutulan düzeyleri birlikte değerlendirin. [[K7 s. 2013]]')}
<p>Yaşla nükleus dejenerasyonu disk yüksekliğini azaltır; komşu vertebra son plaklarında osteofitler gelişir (spondiloz). [[K7 s. 2013]] Faset hipertrofisi ile ligamentum flavumun hipertrofi ve kalsifikasyonu eklendiğinde kanal ve nöral foramenler giderek daralır. [[K7 s. 2013]] Kök basısı disk hernisini taklit edebilir; yaygın osteofitler birden fazla köke basarak iki taraflı ağrı yapabilir. [[K7 s. 2013]]</p>
<p>Belden kalçaya, uyluğa ve bacağa yayılan ağrı eforla artar, dinlenmeyle azalır. [[K7 s. 2013]] Özellikle omurgayı öne eğerek oturmanın rahatlatması “alışveriş arabası” bulgusudur; bu ağrıya psödokladikasyon da denir. [[K7 s. 2013]] Klinik şüphe MRG, BT veya miyelografiyle doğrulanır; elektromiyografi ve sinir iletim çalışmaları nörolojik etkilenmenin derecesini değerlendirmeye yardım edebilir. [[K7 s. 2013]]</p>
<ul><li><b>Hafif–orta stenoz, radiküler yakınma.</b> Transforaminal, interlaminar veya kaudal epidural steroid enjeksiyonu yarar sağlayabilir ve fizik tedaviyi daha tolere edilebilir kılabilir. [[K7 s. 2013]]</li>
<li><b>Orta–ağır stenoz.</b> Minimal invaziv lomber dekompresyonda (MILD) lamina ve ligamentum flavum perkütan olarak şekillendirilerek santral kanal üzerindeki bası azaltılır. [[K7 s. 2013]]</li>
<li><b>Birden çok düzeyde ağır belirtiler.</b> Cerrahi dekompresyon gerekebilir. [[K7 s. 2013]]</li></ul>
<h3>Faset eklemi ve medial dal</h3>
<p>Dejeneratif zigapofizyel eklem ağrısı orta hatta yakın hissedilebilir, gluteal bölgeye, uyluğa ve dize yayılabilir; kas spazmı eşlik edebilir. [[K7 s. 2013]] Etkilenen ekleme lokal anestezik enjeksiyonu veya eklemi besleyen arka dalın medial dalına blok sonrası rahatlama tanıyı doğrulayabilir. [[K7 s. 2014]]</p>
<p>Uzun dönem çalışmalar medial dal bloklarının eklem içi enjeksiyondan daha etkili olabileceğini düşündürür. [[K7 s. 2014]] Medial dal rizotomisi uzun süreli analjezi sağlayabilir. [[K7 s. 2014]]</p>
<h3>Boyunda kök ve girişim güvenliği</h3>
<p>Disk hastalığı, stenoz ve faset dejenerasyonu en sık bel ve alt ekstremitelerde ağrı oluşturur, ancak aynı süreçler boyunda da görülebilir. [[K7 s. 2014]] C7’ye kadar servikal kökler aynı adlı vertebranın üstünden çıkar; ek servikal kök C8 ise C7 pedikülünün altından geçer. [[K7 s. 2014]] Bundan sonra adlandırma torakal ve lomber düzene döner. [[K7 s. 2014]]</p>
<p>Muayenede kuşkulanılan kökü seçici blokla doğrulamak mümkündür. [[K7 s. 2014]] Perkütan servikal girişimlerde lokal anestezik veya steroid yanlışlıkla damar içine verilebilir. [[K7 s. 2014]] <strong>Boyunda partiküllü steroid enjeksiyonu yıkıcı sonuçlarla ilişkilidir ve bundan kaçınılmalıdır.</strong> [[K7 s. 2014]]</p>
<p>Baş veya omuzlara uzanan, ağırlıklı olarak aksiyel boyun ağrısında servikal medial dal blokları tanıyı aydınlatabilir. [[K7 s. 2014]] Faset eklemleri innerve eden medial dalların radyofrekans ablasyonu uzun süreli analjezi sağlayabilir. [[K7 s. 2014]]</p></section>
<section class="wrap blk ders-sec" id="ag01c-diger"><h2>Doğumsal, neoplastik, enfeksiyöz ve romatolojik nedenler</h2>
<p class="intro">Kronik ağrıya ateş eşlik etmemesi spinal enfeksiyonu dışlamaz; akut enfeksiyon bulgularına güçsüzlük eklenmesi ise cerrahi önceliği değiştirir. [[K7 s. 2015]]</p>
${ag01cSekil('enfeksiyon','Spinal enfeksiyonda hangi bulgu yaklaşımı değiştirir?','Kronik ve akut sunumu seçin, ardından akut güçsüzlüğün karara etkisini inceleyin. [[K7 s. 2015]]')}
<h3>Doğumsal anomaliler</h3>
<p>Yıllarca sessiz kalan bir anomali, omurga mekaniğini değiştirerek ağrıya ve bazen ilerleyici deformiteye yatkınlık oluşturur. [[K7 s. 2014]] Tanı radyografik görüntülemeyle konur; ilerleyici yakınma ve omurga instabilitesi varsa füzyon gerekebilir. [[K7 s. 2015]] <a href="#/dersler/anatomi/03b">Sakrum, omur anomalileri ve omurlar arası bağlar</a></p>
<ul><li><b>Sakralizasyon ve lumbalizasyon.</b> Sakralizasyonda L5 cismi sakruma kaynamıştır; lumbalizasyonda S1 altıncı lomber omur gibi işlev görür. [[K7 s. 2014]]</li>
<li><b>Spondilolizis.</b> Pars interartikülarisin bütünlüğü bozulur. [[K7 s. 2014]]</li>
<li><b>Spondilolistezis.</b> Arka elemanlardaki, genellikle pars interartikülaristeki kesinti nedeniyle bir vertebra cismi alttakine göre öne kayar. [[K7 s. 2014–2015]]</li>
<li><b>Spondiloptoz.</b> Subluksasyon sonucunda vertebra cisimlerinden biri diğerinin önünde yer alır. [[K7 s. 2015]]</li></ul>
<h3>Tümör ve enfeksiyon</h3>
<p>İyi veya kötü huylu birçok tümör bel ağrısı yapabilir. [[K7 s. 2015]] Görüntülemeyle tümör tanısı konduğunda tedaviyi beyin cerrahisi, radyasyon onkolojisi ve/veya medikal onkoloji üstlenir; ağrı uzmanı üstlenmez. [[K7 s. 2015]]</p>
<p>Piyojenik bakteriler ya da tüberküloz etkeni omurgayı tutabilir; enfeksiyon genellikle diskit olarak başlar ve osteomiyelite ilerler. [[K7 s. 2015]] Spinal tüberkülozda ateş ve lökositoz olmaksızın kronik ağrı görülebilir. [[K7 s. 2015]] Akut diskit, osteomiyelit veya epidural apsede akut ağrıya ateş, lökositoz, yüksek eritrosit sedimentasyon hızı ve yüksek C-reaktif protein eşlik edebilir. [[K7 s. 2015]]</p>
<p>Bu akut tabloda antibiyotik tedavisi derhal başlatılır. [[K7 s. 2015]] Akut güçsüzlük de varsa acil cerrahi girişim gerekir. [[K7 s. 2015]]</p>
<h3>Sabah tutukluğundan ilerleyici hareket kısıtlılığına</h3>
<p>Ankilozan spondilit ailesel özellik gösterir ve HLA-B27 antijeniyle ilişkilidir. [[K7 s. 2015]] Tipik başlangıç genç erkekte sinsi bel ağrısı ve sabah erken saatlerde tutukluktur; başlangıçta hareketle rahatlama olabilir. [[K7 s. 2015]] Aylar-yıllar içinde ağrı şiddetlenir ve omurganın hareketi giderek kısıtlanır. [[K7 s. 2015]]</p>
<p>Erken tanı güç olabilir, ancak grafide çoğunlukla sakroiliit görülür. [[K7 s. 2015]] İleri evrede omurga bambu görünümü alır; bazı hastalarda kalça ve omuz artriti ya da eklem dışı inflamatuvar bulgular gelişir. [[K7 s. 2015]] Tedavinin temel amacı postürü işlevsel olarak korumaktır. [[K7 s. 2015]]</p>
<ul><li><b>Analjezi.</b> NSAİİ’ler ağrıyı ve sabah tutukluğunu azaltır. [[K7 s. 2015–2016]]</li>
<li><b>Hastalığın ilerlemesi.</b> Erken verilen anti-TNF-α ilaçlar (infliksimab, etanersept, adalimumab, golimumab) ilerlemeyi azaltır; enfeksiyon ve lenfoma gelişme riski artabilir. [[K7 s. 2016]]</li>
<li><b>Diğer artritler.</b> Reiter sendromu, psöriyatik artrit ve inflamatuvar bağırsak hastalığında bel ağrısı olabilir, ancak genellikle omurga dışı bulgular daha belirgindir. [[K7 s. 2016]] Romatoid artritte servikal faset eklemleri dışında omurga çoğunlukla korunur. [[K7 s. 2016]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01c-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="ag01c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01c-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01c-p2"><h2>Part II · SOE 3–4 · Belden bacağa yayılan ağrı</h2>
<div class="card soe-soru"><span class="tag basic">Açılış sorusu</span><p>Ağır kaldırmayı izleyen, öksürmekle artan ve ayak sırtına yayılan ağrı tarif ediliyor. [[K7 s. 2011]] Muayenede hangi hareketi ve duyu dağılımını araştırırsınız? Hangi ek bulgu görüntüleme veya cerrahi değerlendirme kararınızı değiştirir?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Ağrının ayak sırtında medialde, özellikle ilk iki parmak arasında olup olmadığını ve ayak dorsifleksiyon gücünü sorgularım; bu birliktelik L5 tutulumuyla uyumludur. [[K7 s. 2011]]</li>
<li>Sırtüstü hastada dizi tam açık tutarak bacağı kaldırır, ağrının başladığı açıyı kaydederim; dorsifleksiyonun ve karşı bacağı kaldırmanın ağrıya etkisini araştırırım. [[K7 s. 2011]]</li>
<li>İki taraflı ağrı, idrar retansiyonu veya dışkı inkontinansında kauda ekuina basısını düşünürüm. [[K7 s. 2011]] Ağır ya da ilerleyici defisit veya ciddi hastalık kuşkusu görüntülemeyi gerektirir. [[K7 s. 2012]]</li>
<li>Akut motor kayıp herni düzeyiyle uyumluysa cerrahiyi değerlendiririm; başlangıçtaki diğer seçenekler aktivite düzenlemesi, NSAİİ ve parasetamoldür. [[K7 s. 2012]] Akut dönem sonrasında hedef hareket ve işlevin geri kazanılmasıdır. [[K7 s. 2012]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> L4–L5 diski hizasında keseden ayrılan L5 kökünü ve daha aşağıdaki çıkışını çizin; aynı diskte santral basının L5, lateral basının L4 köküyle ilişkisini anlatın. [[K7 s. 2005]] [[K7 s. 2012]]</div>
<div class="note plain"><b>Ek sorular.</b> Hangi gluteal kasın tetik noktası S1 tutulumunu taklit edebilir? [[K7 s. 2003]] Yürümekle başlayıp öne eğilerek oturmakla geçen ağrı değerlendirmeyi nasıl değiştirir? [[K7 s. 2013]] Boyunda partiküllü steroid için hangi güvenlik kuralı geçerlidir? [[K7 s. 2014]]</div></section>
<section class="wrap blk ders-sec" id="ag01c-ozet"><h2>Özet</h2>
<ul class="ozet"><li>Sinir basısında duyu alanı ve kas gücü, miyofasiyal ağrıda ise palpasyonla tanıdık ağrıyı üreten tetik nokta yol gösterir. [[K7 s. 2001–2003]]</li>
<li>Fibromiyaljide WPI ile SS eşleşmesi, en az üç aylık benzer belirti düzeyi ve başka açıklama bulunmaması birlikte değerlendirilir. [[K7 s. 2003]]</li>
<li>Radiküler ağrıda kökün duyu, güç ve refleks örüntüsünü görüntüyle eşleştirin; belirtisiz kişilerde de yapısal anormallik görülebilir. [[K7 s. 2011–2012]]</li>
<li>Stenozda fleksiyonla rahatlama, faset ağrısında ekstansiyon ve rotasyonla artış kaynak hakkında ipucu verir. [[K7 s. 2013–2014]]</li>
<li>Akut spinal enfeksiyonda antibiyotik geciktirilmez; akut güçsüzlük acil cerrahi endikasyonudur. [[K7 s. 2015]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="01c"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/agri/01b">← Nosisepsiyon fizyolojisi, kronik ağrı patofizyolojisi ve ağrının değerlendirilmesi</a><a href="#/dersler/agri/01d">Sonraki: Nöropatik ağrı, herpes zoster, baş ağrısı, karın ve kanser ağrısı →</a></nav></section>`
};
