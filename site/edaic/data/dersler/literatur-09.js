VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';
  const ref = n => '[[L10 s. ' + n + ']]';
  const p = (n, s) => '<p>' + s + ' ' + ref(n) + '</p>';
  const liste = (n, satirlar) => '<ul>' + satirlar.map(s => '<li>' + s + ' ' + ref(n) + '</li>').join('') + '</ul>';
  function tablo(n, basliklar, satirlar) {
    return '<table class="lt09-tablo"><thead><tr>' + basliklar.map(s => '<th scope="col">' + s + '</th>').join('') +
      '</tr></thead><tbody>' + satirlar.map(s => {
        const hucreler = s.split('|');
        return '<tr>' + hucreler.map((v,i) => i === 0 ? '<th scope="row">' + v + '</th>' : '<td>' + v + (i === hucreler.length - 1 ? ' ' + ref(n) : '') + '</td>').join('') + '</tr>';
      }).join('') + '</tbody></table>';
  }
  const bolumler = [
    ['risk','Riski tanı'], ['azalt','Riski azalt'], ['koru','Erişkinde profilaksi'], ['tedavi','Kurtarma ve taburculuk'],
    ['cocuk','Çocukta karar'], ['kurum','Kurumda uygulama'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
  ];
  function sekil(ad, baslik) {
    return '<div class="viz"><div class="viz-head"><h3>' + baslik + '</h3></div><div data-viz="lt09_' + ad + '"></div><p class="viz-cap"></p></div>';
  }
  VERI.sorular['lt09-1'] = {
    no:1, kagit:'Paper B · Perioperatif tıp', kok:'Erişkinde risk ve profilaksiyi değerlendiriniz.', kaynak:ref(2),
    onermeler:[
      {t:'İki Apfel etkeni yüksek risk grubuna girer.',d:false,n:'Bir veya iki etken orta risk, üç veya dört etken yüksek risk oluşturur. [[L10 s. 2]]'},
      {t:'Derlenme ünitesinde bulantı, PDNV skoruna bir puan ekler.',d:true,n:'Beş bileşenli taburculuk sonrası risk skorunda derlenme bulantısı yer alır. [[L10 s. 3]]'},
      {t:'Erişkinde profilaktik deksametazon için önerilen zaman indüksiyondur.',d:true,n:'4–8 mg IV indüksiyonda verilir, doz ve zamanlama için kanıt A1’dir. [[L10 s. 4]]'},
      {t:'Karbonhidratlı içecek berrak sıvıdan daha güçlü PONV koruması sağlar.',d:false,n:'Bu karşılaştırmada ek yarar gösterilmemiştir (C1). [[L10 s. 4]]'},
      {t:'Palonosetronun yarı ömrü yaklaşık 40 saattir.',d:true,n:'Uzun yarı ömrü tek dozun geç dönemdeki etkisini anlamaya yardım eder. [[L10 s. 4]]'}
    ]
  };
  VERI.sorular['lt09-2'] = {
    no:2, kagit:'Paper B · Perioperatif tıp', kok:'Profilaksi sonrası başlayan PONV için karar veriniz.', kaynak:ref(7),
    onermeler:[
      {t:'Kurtarmada profilakside kullanılandan farklı bir farmakolojik sınıf seçilir.',d:true,n:'Panelin ilk tercihi farklı bir sınıftan kurtarma tedavisidir. [[L10 s. 7]]'},
      {t:'Skopolamin bandı hızlı kurtarma tedavisine uygundur.',d:false,n:'Bandın etkisi geç başladığından akut kurtarma için uygun değildir. [[L10 s. 7]]'},
      {t:'Alternatif ilaç varsa altı saatin dolması aynı kısa etkili ilacı yinelemeyi öncelikli kılar.',d:false,n:'Tekrar ancak altı saatten uzun süre geçmişse ve alternatif yoksa düşünülebilir. [[L10 s. 7]]'},
      {t:'Ondansetron profilaksisi başarısız olduğunda amisülpirid 10 mg etkili bulunmuştur.',d:true,n:'Bu kullanım için kanıt düzeyi A3’tür. [[L10 s. 8]]'},
      {t:'PACU’da palonosetronun ikinci dozunu vermek önerilir.',d:false,n:'Panel uzun etkili palonosetronun derlenme ünitesinde yeniden verilmesinden kaçınılmasını ister. [[L10 s. 7]]'}
    ]
  };
  VERI.sorular['lt09-3'] = {
    no:3, kagit:'Paper B · Pediatrik anestezi', kok:'Çocukta kusmayı önleme yaklaşımını değerlendiriniz.', kaynak:ref(11),
    onermeler:[
      {t:'Risk etkeni olmayan çocukta panel ilaçsız izlem önerir.',d:false,n:'Panel bu grupta tercihen ondansetron veya deksametazon ile tek ajan profilaksisi önerir. [[L10 s. 11]]'},
      {t:'POVOC hesabında şaşılık cerrahisi bir puandır.',d:true,n:'Cerrahi türü dört ölçütten biridir. [[L10 s. 9]]'},
      {t:'Çocukta profilaktik ondansetron 0,1 mg/kg verildiğinde üst sınır 4 mg’dır.',d:true,n:'Pediatrik doz tablosunda bu rejimin kanıt düzeyi A1’dir. [[L10 s. 10]]'},
      {t:'Bir veya iki risk etkeni olan çocukta ondansetron ve deksametazon birlikte kullanılabilir.',d:true,n:'Panel bu risk grubunda iki ajan önerir. [[L10 s. 11]]'},
      {t:'Üç veya daha fazla risk etkeninde başlangıç riskini azaltmaya öncelik verilir.',d:true,n:'İki ajanla birlikte risk azaltımı yoğunlaştırılır, rutin üçüncü ajanı destekleyen veri sınırlıdır. [[L10 s. 11]]'}
    ]
  };
  SAYFALAR['dersler/literatur/09'] = {
    grup:'dersler', eyebrow:'Güncel literatür · Uluslararası PONV uzlaşı grubu (ASER desteği, SAMBA ve diğer derneklerin onayı) · 2026',
    baslik:'Beşinci PONV uzlaşı kılavuzu',
    lede:'Profilaksiye rağmen derlenmede bulantı başlayan hastada hangi ilacı seçersiniz? Yanıtı, ameliyat öncesindeki risk değerlendirmesi ve verilmiş antiemetiklerin sınıfı belirler. [[L10 s. 7]]',
    html:`
<nav class="wrap ders-nav" aria-label="Ders bölümleri">${bolumler.map(([id,ad]) => '<button type="button" data-scroll="lt09-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="lt09-risk"><h2>1. Hastanın PONV riskini belirle</h2>
<div class="note"><b>Kılavuzun künyesi</b>
${p(1,'Gan TJ, Jin Z, Ayad S ve arkadaşlarının uluslararası, çok disiplinli uzlaşı grubu tarafından hazırlanan yönetici özeti, Anesthesia &amp; Analgesia dergisinin 2026 yılı 143. cildinin 3. sayısında yayımlandı (497–513).')}
${p(1,'Kapsam, cerrahi geçiren erişkin ve çocuklarda postoperatif bulantı ve kusmanın (PONV) önlenmesinden taburculuk sonrası bulantı ve kusmaya (PDNV) kadar uzanır.')}
${p(2,'Yöntem, Cochrane ilkeleriyle tarama, PRISMA 2020 ve PRISMA-S ile raporlama ve önceki sürümdeki ASA akut ağrı sistemine göre kanıt derecelendirmesidir.')}
${p(2,'Yedi ana başlık panel uzlaşısını bildirir, harf ve sayıdan oluşan dereceler ise metinde ilgili bulguya veya tablodaki doz ve zamanlamaya aittir.')}
${p(1,'Güncelleme yeni risk etkenlerini, kombinasyon seçimini, pediatrik yönetimi, bakım maliyetini ve hızlandırılmış iyileşme programlarını birlikte ele alır.')}
</div>
<ul>
<li>PONV için birer puan: kadın cinsiyet, sigara içmeme, PONV veya taşıt tutması öyküsü, postoperatif opioid. [[L10 s. 2]]</li>
<li>PDNV için birer puan: kadın cinsiyet, 50 yaşından küçük olma, PONV öyküsü, PACU’da opioid kullanımı, PACU’da bulantı. [[L10 s. 3]]</li>
</ul>
${sekil('risk','Apfel puanı arttıkça PONV ve PDNV riski nasıl değişir?')}
${p(2,'Öneri 1 için risk değerlendirme araçları ve riske göre düzenlenen protokoller PONV sıklığını azaltır (B1).')}
${p(2,'Apfel hesabında kadın cinsiyet, sigara içmeme, önceki PONV veya taşıt tutması öyküsü ve postoperatif opioid kullanımı birer puandır.')}
${p(2,'Puanı sıfır olan hasta düşük, bir veya iki olan orta, en az üç olan yüksek risklidir.')}
${p(2,'Sıfırdan dörde artan puanlar yaklaşık %10, %20, %40, %60 ve %80 PONV olasılığına karşılık gelir.')}
${p(2,'Hatırlatıcı sistemler risk temelli algoritmaya uyumu artırabilir, ancak gözden kaçan risk etkenleri ve ölçütlerin farklı yorumlanması profilaksinin eksik kalmasına yol açabilir.')}
${p(2,'Multimodal profilaksinin daha geniş uygulanması, özellikle perioperatif dozlarda antiemetik güvenliliğine ilişkin veriler arttıkça anlam kazanır ve iyi uygulanan bir risk protokolüyle bağdaşır.')}
<h3>Hastanın puanını hangi bilgiler tamamlar?</h3>
${liste(2,[
'Bariatrik cerrahi, laparoskopik kolesistektomi, ürolojik girişimler ve diz artroplastisi artmış riskle ilişkilidir (B1).',
'Meme cerrahisi, jinekolojik ve obstetrik girişimler de risk değerlendirmesinde dikkate alınır.',
'Gözlemsel serilerde ASA fiziksel durum sınıfı III ile daha düşük PONV olasılığı, yüksek hemoglobin ve hematokrit ile daha az PONV bildirilmiştir (B1).',
'Hematokrit için bir çalışmada bulunan en ayırt edici değer >%39,3’tür, nötrofil/lenfosit ve trombosit/lenfosit oranı arttıkça daha yüksek risk gözlenmiştir (B1).',
'Eşleştirilmiş bir analizde beden kitle indeksi >25 ve >30 kg/m² olanlarda PONV daha düşük bulunurken bariatrik cerrahi geçirenler yüksek riskli bir gruptur (B1).',
'İntraoperatif hipotansiyondan kaçınma (B1) ve hedefe yönelik hemodinamik yönetim (A1) riski azaltabilir.'
])}
${p(3,'Yeni değişkenleri nüfus düzeyindeki modele eklemenin öngörüyü iyileştirmesi beklenmez, ancak intrakraniyal basınç artışı veya çenenin telle sabitlenmesi kusmanın bireysel sonuçlarını ağırlaştırabilir.')}
${p(3,'CYP2D6 ve serotonin, dopamin, asetilkolin reseptörleriyle ilişkili genetik farklılıklar risk ve ilaç yanıtıyla ilişkili olabilir, bunların puanlamaya nasıl katılacağı belirsizdir.')}
${p(3,'Sosyoekonomik durumu düşük hastaların diğer etkenler hesaba katıldıktan sonra bile daha az antiemetik aldığı gözlenmiştir, standart bakım tedaviye erişimdeki farklılıkları azaltabilir.')}
${p(3,'Obstetrik dışı cerrahi için genel anestezi alan gebelerde PONV sıklığı gebe olmayanlarla benzer bulunmasına rağmen gebelere daha az profilaksi verilmiştir.')}
<h3>Taburculuk sonrası risk nasıl değişir?</h3>
${p(3,'Taburcu olan hasta hızlı etkili intravenöz (IV) antiemetiğe ve doğrudan bakıma erişemediğinden PDNV önemli bir risktir.')}
${p(3,'PDNV skoru kadın cinsiyet, 50 yaşın altında olma, PONV öyküsü, PACU’da opioid kullanımı ve PACU’da bulantı için birer puan verir.')}
${p(3,'Sıfırdan beşe kadar puanların yaklaşık PDNV olasılıkları sırasıyla %10, %20, %30, %50, %60 ve %80’dir.')}
${p(3,'Daha önce taburculuk sonrası bulantı yaşanması, cerrahinin süresi, PACU’da antiemetik kullanımı ve eve çıktıktan sonra ağrı da ilişkili olabilir.')}
</section>
<section class="wrap blk ders-sec" id="lt09-azalt"><h2>2. Anestezi planıyla başlangıç riskini azalt</h2>
${p(3,'Öneri 2, antiemetik seçmeden önce anestezi idamesi ve analjezinin oluşturduğu riski azaltmayı hedefler.')}
<ul>
<li>İdame ve analjezi seçenekleri arasında propofol TIVA, opioid tüketimini azaltan multimodal analjezi ve rejyonal teknikler bulunur. [[L10 s. 3]]</li>
<li>Diğer seçenekler ek kristalloid ve nöromüsküler blok geri çevrilirken sugammadeks kullanımıdır. [[L10 s. 3–4]]</li>
</ul>
${sekil('azalt','Propofol idamesi ve kristalloid desteği')}
${p(3,'Tek başına propofolle total intravenöz anestezi (TIVA) uygulanan hastanın riski, volatil anesteziye bir 5-HT₃ antagonisti veya droperidol eklenen hastanınkiyle karşılaştırılabilir (A1).')}
${p(3,'Propofol TIVA veya subhipnotik propofol infüzyonu başka bir antiemetikle birleştirildiğinde de etkilidir (A2).')}
<h3>Analjezi tekniği hangi koşulda yararlı?</h3>
${liste(3,[
'Parasetamol (A1), intraoperatif ketamin (A1) ve esmolol infüzyonu (A2) analjezi planında PONV riskini azaltan seçeneklerdir.',
'Lidokain infüzyonunun yararı laparoskopik abdominal girişimlerde gösterilmiştir, diğer cerrahilere genellenemez (A1).',
'Nonsteroid antiinflamatuvar ilaçlar ve siklooksijenaz-2 inhibitörleri riski azaltır (A1), ancak gastrointestinal cerrahide nonselektif ajan seçerken anastomoz kaçağı olasılığı dikkate alınır.',
'Düşük doz gabapentinoidler, günlük pregabalin <300 mg veya gabapentin <900 mg olduğunda, anlamlı analjezi gösterilmese bile PONV riskini azaltmıştır (A1).',
'Opioidsiz anestezi opioid temelli anesteziye göre PONV’yi azaltır (A1), opioid tüketimini azaltan multimodal analjeziye karşı göreli yararı ise belirsizdir.',
'Epidural analjezi riski azaltır (A1), ancak yalnız lokal anestezik kullanılan epidurale göre opioidi de içeren karışımda risk daha yüksektir (B1).',
'Abdominal cerrahi öncesi transversus abdominis plan bloğu (A1), kuadratus lumborum bloğu (A1) ve sürekli yara infiltrasyonu (A3) diğer seçeneklerdir.'
])}
${p(3,'Nitröz oksit ile idame PONV riskini artırır (A1), yalnız uyanma sırasında kullanıldığında risk değişikliği gösterilmemiştir (A3).')}
${p(4,'Nöromüsküler blok geri döndürülürken sugammadeks kullanımı özellikle PACU’da PONV sıklığını ve şiddetini azaltır (A1).')}
${p(4,'Ek kristalloid erken ve geç PONV’yi azaltır (A1), üç saatten uzun büyük cerrahide kolloid daha etkili olabilir (A1).')}
${p(4,'Gastrektomi hastalarında atım hacmiyle yönlendirilen sıvı tedavisi hem PONV’yi hem antiemetik gereksinimini azaltmıştır (A3).')}
${p(4,'Karbonhidratlı içecek berrak sıvıya ek yarar sağlamamıştır (C1), perioperatif ek oksijen de randomize çalışmaların derlemesinde riski azaltmamıştır (C1).')}
</section>
<section class="wrap blk ders-sec" id="lt09-koru"><h2>3. Risk taşıyan erişkinde iki girişimle profilaksi uygula</h2>
${p(4,'Öneri 3, PONV açısından herhangi bir risk taşıyan erişkinde iki girişim kullanılmasını ister.')}
<ul>
<li>Örnek kombinasyon: indüksiyonda deksametazon 4–8 mg ve ameliyat sonunda ondansetron 4 mg. [[L10 s. 4–5]]</li>
</ul>
${sekil('koru','Risk taşıyan erişkinde kaç ajan seçilir?')}
${p(8,'Şekil 2, bir veya iki risk etkeninde iki ajanla birlikte başlangıç riskini azaltmayı, en az üç etkende ise üç veya dört ajanla risk azaltımını en üst düzeye çıkarmayı gösterir.')}
${p(6,'Panel, üçüncü veya dördüncü ajanı eklemenin klinik kanıtını sınırlı bulur ve yüksek riskli hastada değiştirilebilir etkenlerin tümünden yararlanılmasını özellikle vurgular.')}
${p(7,'Bu kararda personel ve ekipman gereksinimi ile maliyet, kusmanın o hasta açısından doğuracağı sonuçlarla birlikte tartılır.')}
<h3>Erişkin profilaksisinde doz ve zamanlama</h3>
${p(4,'Tablo 1’de doz ve uygulama zamanı ayrı derecelendirilir, bazı ilaçlarda yalnız doza derece verilir ve kanıta dayalı seçeneklerin her birinin FDA onaylı PONV endikasyonu yoktur.')}
${tablo(4,['İlaç','Profilaktik doz · kanıt','Uygulama zamanı'],[
'Aprepitant|40–80 mg oral veya 32 mg IV · A1|İndüksiyon · A2',
'Amisülpirid|5 mg IV · A2|Ürün bilgisine göre',
'Deksametazon|4–8 mg IV · A1|İndüksiyon · A1',
'Dimenhidrinat|25–50 mg IV · A1|Zaman belirtilmemiş, mevcut preparata göre 62,5 mg düşünülebilir',
'Droperidol|0,625 mg IV · A1|Ameliyat sonu · A1',
'Efedrin|0,5 mg/kg intramüsküler (IM) · A2|Tabloda belirtilmemiş',
'Granisetron|0,1–3 mg IV · A1|Ameliyat sonu · A1',
'Haloperidol|0,5 mg ile 2 mg’ın altı, IM veya IV · A1|Belirtilmemiş',
'Metoklopramid|10 mg · A1|Ürün bilgisine göre',
'Ondansetron|4 mg IV veya 16 mg ağızda dağılan tablet · A1|IV ameliyat sonunda (A1), oral tablet indüksiyondan 1 saat önce',
'Palonosetron|0,075 mg IV · A1|Ürün bilgisine göre',
'Prometazin|6,25 mg · A2|Belirtilmemiş',
'Ramosetron|0,3 mg IV · A1|Ameliyat sonu · A2',
'Rolapitant|70–200 mg oral · A3|İndüksiyon',
'Skopolamin|Transdermal bant · A1|Önceki akşam veya ameliyattan 2 saat önce · A1',
'Tropisetron|2 mg IV · A1|İndüksiyondan önce'
])}
<h3>İlaç seçerken etki süresi ve yan etkiler</h3>
${p(4,'Serotonin 5-HT₃ reseptör antagonistleri genel olarak kusmayı bulantıdan daha iyi önler ve baş ağrısı sık görülen bir yan etkidir.')}
${p(4,'Ondansetron yavaş IV uygulanır, tek ajan olarak deksametazondan daha etkili ve proklorperazin veya droperidolden daha az yan etkili bulunmuştur.')}
${p(4,'Ondansetron verilen 32.737 hastalık geriye dönük seride başlangıç QTc değeri >450 ms olan 4.331 hasta dahil, ilaca doğrudan bağlanan torsades de pointes veya ölüm görülmemiştir.')}
${p(4,'Palonosetronun yarı ömrü 40 saattir, 24 saatlik PONV’yi tek doz ondansetrondan daha iyi önler ve sekiz saatte bir tekrarlanan ondansetrona benzer etki gösterir.')}
${p(4,'Obez hastada 1 mikrogram/kg palonosetronun daha etkili olabileceği bildirilmiştir, ancak önerilen standart doz 0,075 mg’dır.')}
${p(4,'Granisetron 2–3 mg özellikle geç PONV’de ondansetrondan daha etkili bulunurken 0,3 mg ramosetron 4 mg ondansetrondan üstün, 8 mg ile benzer veya üstün bulunmuştur.')}
${p(4,'Tropisetron postoperatif kusmayı (POV) önlemede ondansetrondan üstündür (A1), geç PONV’de ise palonosetron daha etkilidir.')}
${p(5,'Deksametazon kusmayı önlemede en etkili beş tek ajandan biridir (A1), 8 mg dozun antiemetik ve analjezik yararı en elverişli görünmektedir.')}
${p(5,'Tek doz 8 mg’a kadar deksametazon diyabeti olan hastalar dahil yara veya sistemik enfeksiyon riskini artırmamıştır (A1).')}
${p(5,'Diyabette geçici glukoz artışı yaklaşık 2 mmol/L (36 mg/dL) düzeyindedir ve bu artışla yara iyileşmesinde bozulma arasında ilişki gösterilmemiştir.')}
${p(5,'Amisülpirid profilakside 5 mg (A2) etkilidir, 10 mg FDA’nın önerdiği kurtarma dozudur ve dopamin antagonisti dışı profilaksi almış hastada etkilidir (A3).')}
${p(5,'Tek başına veya kombinasyonda 10 mg IV doza kadar klinik açıdan anlamlı QTc uzaması veya ekstrapiramidal yan etki görülmemiştir.')}
${p(5,'Droperidol ani kardiyak ölüm riski için kutulu uyarı taşır, ancak 20.000’den fazla hastanın geriye dönük değerlendirmesinde 0,625 mg ile polimorfik ventriküler taşikardi veya ölüm artışı görülmemiştir.')}
${p(5,'Antiemetik dozda droperidolün QT üzerindeki etkisi ondansetrona benzerdir, iki ilacın birlikte verilmesi bildirilen QT uzaması riskini artırmamıştır.')}
${p(5,'Haloperidolün 0,5–2 mg IV aralığında etkinliği ve QT etkisi 5-HT₃ antagonistlerine benzer (A1), deksametazondan etkilidir (A3), indüksiyonda veya cerrahi sonunda verilmesi 24 saatlik etkinliği değiştirmemiştir.')}
${p(5,'Metoklopramid 10 mg tek başına etkili olsa da (A1) diğer antiemetiklerden daha zayıftır, kombinasyona katkısı azdır ve panel profilakside ancak başka dopamin antagonisti bulunmadığında kullanılmasını önerir.')}
${p(5,'Spinal anesteziyle sezaryende kordon klemplendikten sonra verilen metoklopramidin intraoperatif antiemetik etkisi deksametazondan daha çabuk başlamıştır.')}
${p(5,'Oral olanzapin 10 mg multimodal profilaksiye eklendiğinde etkilidir (A1), ancak taburculuk planında sedatif etkisi hesaba katılır. [[L10 s. 9]]')}
${p(5,'Aprepitantın yarı ömrü yaklaşık 40 saattir ve özellikle kusmaya karşı etkilidir, 40 mg ile 80 mg’ı doğrudan karşılaştıran çalışma yoktur.')}
${p(5,'Yavaş infüzyonla verilen fosaprepitant bir ön ilaçtır, aprepitantın 32 mg IV lipid emülsiyonu ise 30 saniyede uygulanır ve 5 dakika içinde reseptörlerin %97’sini işgal eder.')}
${p(5,'POV açısından aprepitant tek başına 5-HT₃ antagonistlerinden üstün ve bazı kombinasyonlarla benzer bulunmuştur (A1), 180 saat yarı ömürlü rolapitant için klinik veri sınırlıdır.')}
${p(5,'Vestipitantın sınıfındaki ajanlara benzer etkinlik göstermesi beklenirken kasopitant dünya genelinde yaygın bulunmadığı için önerilerden çıkarılmıştır.')}
${p(5,'Dimenhidrinat etkili bir profilaktiktir (A1), ancak optimal doz ve zamanlama kesin değildir, uyku hali, baş dönmesi, baş ağrısı ve ağız kuruluğu bildirilmiştir.')}
${p(5,'Prometazin 6,25 mg ile hem profilakside hem kurtarmada yarar gösterir, sedasyon ve özellikle yoğun çözeltilerin IV ekstravazasyonunda cilt nekrozu seçimde önem taşır.')}
${p(6,'Skopolamin bandı ilk 24 saatte PONV riskini azaltır (A1), görme bozukluğu, ağız kuruluğu ve baş dönmesi yapabilir, özellikle ürojinekolojik cerrahi sonrası idrar retansiyonu riski artabilir.')}
<h3>Kombinasyon nasıl seçilir?</h3>
${p(6,'İlk 24 saatte kusmayı önlemede NK₁ antagonisti ile 5-HT₃ antagonisti, NK₁ antagonisti ile deksametazon ve 5-HT₃ antagonisti ile deksametazon için etkinlik gösterilmiştir.')}
${p(6,'Farklı reseptörleri hedefleyen her ikili aynı sonucu vermez ve ilaçlar birlikte kullanıldığında dozun düşürülebileceğini gösterecek veri sınırlıdır.')}
${tablo(7,['Eşleştirme','Kombinasyonun kanıtı'],[
'Deksametazon + 5-HT₃ antagonisti|Ondansetron, granisetron ve palonosetron A1, ramosetron ve tropisetron A2. Palonosetron ile deksametazon 4–8 mg kullanılmış, kurtarma gereksiniminin azalmasına ilişkin kanıt zayıf bulunmuştur.',
'Metilprednizolon + 5-HT₃ antagonisti|Tropisetron veya palonosetron ile A3.',
'Aprepitant + 5-HT₃ antagonisti|Ondansetron, ramosetron veya palonosetron ile A1.',
'NK₁ temelli diğer rejimler|Aprepitant ve deksametazon ile ilk 24 saatte bir PONV olayını önlemek için tedavi gereken hasta sayısı (NNT) 3,8 (A1). Aprepitant 80 mg oral veya fosaprepitant 150 mg satırında NNT 6 (A1), dördüncü antiemetik olarak kullanım A3.',
'Droperidol + 5-HT₃ antagonisti|Ondansetron, granisetron, tropisetron veya palonosetron ile A3.',
'Diğer serotonin antagonisti rejimleri|Ondansetron + haloperidol A1, ondansetron + betahistin A2, midazolam + ramosetron A3, haloperidol + deksametazon + ondansetron A2.',
'Dopamin antagonisti içeren rejimler|Amisülpirid (5 mg IV veya 25 mg oral) + dopaminerjik olmayan antiemetik A2, droperidol + deksametazon A2, droperidol + propofol A3.',
'Haloperidol veya olanzapin|Haloperidol + deksametazon A2, haloperidol + midazolam A3, üçüncü ajan oral olanzapin 10 mg için 24 saatlik PONV’de NNT 4 (A2).',
'Diğer seçenekler|Difenhidramin 0,4 mg/kg + ondansetron 4 mg A3, deksametazon + dimenhidrinat A3, propofol + deksametazon A2.',
'İlaçla birlikte nokta uyarımı|PC6, LI4 veya ST36 uyarımı ya da akupunkturun 1–3 antiemetiğe eklenmesi A2, tedavi gereken hasta sayısı değişkendir.'
])}
${p(6,'Deksmedetomidin PONV’yi (A1) ve postoperatif ağrıyı azaltır, ancak bradikardi, hipotansiyon ve sedasyon derlenme ünitesinden çıkışı geciktirebilir.')}
${p(6,'Ameliyat sonuna doğru verilen efedrin 0,5 mg/kg IM özellikle erken dönemde etkilidir, deksametazona göre daha az koruyucu olabilir.')}
${p(6,'Perioperatif benzodiazepinler riski azaltsa da (A1) optimal doz ve zaman bilinmez, panel sedasyon nedeniyle yalnız PONV profilaksisi amacıyla kullanılmalarını önermez.')}
${p(6,'Perikard meridyenindeki altıncı noktanın (PC6) uyarımı farmakolojik profilaksiye benzer yarar gösterebilir, 5-HT₃ antagonisti ve deksametazona eklendiğinde etkinlik gösterilmiştir (A1).')}
${p(6,'Median sinir üzerine nöromüsküler monitör elektrotlarının yerleştirilmesi özellikle tetanik uyarımda erken PONV’yi azaltabilir.')}
${p(6,'Nane aromaterapisi plaseboya üstün bulunmamış, izopropil alkol ek kurtarma gereksinimini azaltmış (A1), ameliyat sabahı başlanan limon aromaterapisi bir çalışmada yarar göstermiştir (A3).')}
${p(6,'Zencefil preparatlarının bulantıyı azaltma olasılığına karşın kusmada yararı gösterilmemiştir, sakız için kurtarma verisi sınırlıdır ve profilakside etkili görünmez.')}
</section>
<section class="wrap blk ders-sec" id="lt09-tedavi"><h2>4. Profilaksi verilmemişse veya başarısızsa PONV’yi tedavi et</h2>
${p(7,'Öneri 4, profilaksi almamış ya da profilaksisi başarısız olmuş PONV’li hastaya antiemetik tedavi verilmesini ister, kurtarma tedavisine ilişkin yayımlanmış kanıt azdır.')}
<ul>
<li>PACU’da palonosetron, aprepitant ve fosaprepitant yinelenmez. Yavaş etki başlangıcı nedeniyle skopolamin bandı kurtarmaya uygun değildir. [[L10 s. 7]]</li>
</ul>
${sekil('tedavi','Derlenmede PONV gelişirse ilk kurtarma seçimi')}
${p(7,'Profilaksinin başarısız olduğu hastada başka bir farmakolojik sınıfa geçilir, profilakside etkili her ilacın kurtarmada da aynı başarıyı göstereceği varsayılamaz.')}
${p(7,'Yalnız alternatif bulunmuyorsa ve son dozdan altı saatten uzun süre geçmişse 5-HT₃ antagonisti veya butirofenon ikinci kez düşünülebilir.')}
${p(7,'Uzun etkili aprepitant, fosaprepitant ve palonosetron PACU’da tekrar verilmemelidir, transdermal skopolaminin yavaş başlangıcı ise akut kurtarmaya elvermez.')}
${p(7,'Daha önce antiemetik almayan hastada ondansetron 4–8 mg veya droperidol 1–1,25 mg etkili bulunmuştur (A3).')}
${p(8,'Bu durumda metoklopramid 10 mg’ın etkinliği sınırlıdır (A2), propofol 20–40 mg ise yerleşmiş PONV tedavisinde etkilidir (A3).')}
${p(8,'Ondansetrona rağmen semptom geliştiğinde başka bir 5-HT₃ antagonistine geçmek, ondansetronu yinelemeye veya plaseboya göre ek yarar göstermemiştir (A3, düşük kesinlik).')}
${p(8,'Aynı durumda prometazin 6,25 mg (B1, düşük kesinlik) veya amisülpirid 10 mg (A3) etkilidir, seçimde taburculuğu geciktirebilecek sedasyon da dikkate alınır.')}
${p(5,'Kurtarmada haloperidol 1 mg ile ondansetron 4 mg benzer etki göstermiştir, ancak haloperidol grubunda sedasyon daha fazladır.')}
<h3>Hastanın evde geçireceği ilk iki gün</h3>
${p(8,'PDNV riski yüksek hastaya taburculuktan önce uzun etkili profilaktik antiemetik verilmelidir (B1).')}
${p(9,'Palonosetronla ameliyat sonrası birinci ve ikinci günlerde hem PDNV hem de ek antiemetik gereksinimi azalmıştır.')}
${p(9,'Oral olanzapin taburculuk sonrası riski azaltabilir, ancak sedasyon daha sık görülür, ağızda dağılan tabletler ise evde hastanın kendisinin kullanabileceği bir seçenektir.')}
${p(9,'Evde birinci ve ikinci gün düzenli alınan ağızda dağılan ramosetron PDNV’yi azaltmıştır (A3).')}
</section>
<section class="wrap blk ders-sec" id="lt09-cocuk"><h2>5. Çocukta kusma riskini öngör, azalt ve profilaksiyi seç</h2>
${p(9,'Öneri 5 çocukta risk öngörüsü, risk azaltımı ve profilaksiyi birleştirir, bulantının bildirilmesi güç olan küçük çocuklarda daha çok postoperatif kusma (POV) ele alınır.')}
<ul>
<li>Şekil 4’te risk etkeni olmayan çocuk için tek ajan, bir veya iki etken için iki ajan gösterilir. [[L10 s. 12]]</li>
<li>Üç veya daha fazla etken varsa iki ajanla birlikte değiştirilebilir riskler en aza indirilir. [[L10 s. 12]]</li>
</ul>
${sekil('cocuk','VPOP ve POVOC puanları hangi kusma riskine karşılık gelir?')}
<h3>İki pediatrik modelin ölçütleri</h3>
${p(9,'POVOC modelinde cerrahi süresinin ≥30 dakika olması, yaşın ≥3 olması, şaşılık cerrahisi ve çocukta POV veya ailede PONV öyküsü birer puan getirir.')}
${p(9,'POVOC toplamı sıfırdan dörde yükselirken tahmini kusma olasılığı sırasıyla %9, %10, %30, %55 ve %70 olur.')}
${p(9,'VPOP modelinde yaş >3 ve <6 ise bir, 6–13 yaş dahil iki, >13 yaşta bir puandır, diğer yaşlarda yaş puanı sıfırdır.')}
${p(9,'Çocukta kusma veya taşıt tutması ya da ailede PONV öyküsü, >45 dakika anestezi, birden çok opioid dozu ve yüksek riskli cerrahi birer puandır.')}
${p(9,'VPOP için yüksek riskli cerrahiler timpanoplasti, tonsillektomi ve şaşılık cerrahisidir, 0–6 puan sırasıyla yaklaşık %5, %6, %13, %21, %36, %48 ve %52 kusma olasılığına karşılık gelir.')}
${p(9,'Puberte sonrası kız cinsiyet, antikolinesteraz kullanımı ve TIVA yerine volatil anestezik kullanılması ayrıca değerlendirilir, bu ek etkenlerle yapılan bireysel sınıflama kesin bir yüzde vermez.')}
<h3>Riskten profilaksiye</h3>
${liste(11,[
'Risk etkeni bulunmayan çocukta tercihen ondansetron veya deksametazon ile tek ajan profilaksisi önerilir, iki modelde de sıfır ve bir etken arasındaki mutlak risk farkı küçüktür.',
'Bir veya iki risk etkeninde iki ajana geçilir, en iyi incelenmiş ikili ondansetron ve deksametazondur.',
'En az üç etkende iki ajanla birlikte başlangıç riski olabildiğince azaltılır, rutin üçüncü ilacı destekleyen kesin veri yoktur.',
'Yüksek riskli çocukta ondansetron ve deksametazona skopolamin veya difenhidramin eklenmesinin olası yararı tarihsel kontrol kullanan tek geriye dönük çalışmaya dayanır.'
])}
${p(12,'Çocuk algoritması ilk seçenekler arasında 5-HT₃ antagonisti, deksametazon ve propofol TIVA’yı, diğer seçenekler arasında aprepitant, droperidol, antikolinerjik ve antihistaminikleri gösterir.')}
${p(12,'Profilaksiye rağmen kusma gelişen çocukta kurtarma için profilaktik ilaçtan farklı bir sınıf seçilir.')}
${p(8,'FDA, çocukta kullanılmak üzere transdermal skopolamin bandının kesilmesine karşı uyarır.')}
${tablo(10,['Çocukta profilaksi','Vücut ağırlığına göre doz ve tek doz üst sınırı','Kanıt'],[
'Ondansetron|0,1 mg/kg, en çok 4 mg|A1','Dolasetron|0,35 mg/kg, en çok 12,5 mg|A2','Granisetron|0,04 mg/kg, en çok 0,6 mg|A2',
'Palonosetron|0,5–1,5 mikrogram/kg|A2','Tropisetron|0,1 mg/kg, en çok 2 mg|A1','Droperidol|10–15 mikrogram/kg, en çok 1,25 mg|A1',
'Dimenhidrinat|0,5 mg/kg, en çok 25 mg|A1','Deksametazon|0,15 mg/kg, en çok 4 mg|A1','Aprepitant|3 mg/kg, en çok 125 mg|A3'
])}
${p(10,'Ondansetron 0,05–0,1 mg/kg için güvenlilik ve etkinlik iyi tanımlanmıştır (A1), önceden kardiyak ileti bozukluğu olan çocuklarda dikkat gereklidir.')}
${p(10,'Deksametazonun çalışılan aralığı 0,1–0,5 mg/kg’dır (A1), ancak 0,15 mg/kg ve en çok 4 mg sınırının üzerine çıkmanın ek klinik yararı gösterilmemiştir.')}
${p(10,'Aprepitantın çocuklarda klinik verileri azdır, adölesanlarda ağırlığa göre dozlama erişkinin sabit dozuyla benzer plazma düzeyleri sağlamıştır (A3).')}
${p(10,'Ondansetron ve deksametazon ikilisi tek ajandan etkilidir (A1), tropisetron ile deksametazon veya ondansetron ile droperidol için veri daha sınırlıdır (A3).')}
${p(11,'Deksametazonla birlikte droperidol kullanımı deksametazonla birlikte ondansetrondan daha az etkili bulunmuştur (A3).')}
<h3>Çocukta değiştirilebilir etkenlerin kanıtı</h3>
${p(9,'Propofol TIVA, inhalasyon anestezisi ve tek ajan profilaksisine göre hem POV hem PONV oranını azaltır (A1), volatil idamede <100 mikrogram/kg/dk subhipnotik propofol infüzyonu da düşünülebilir.')}
${p(9,'Daha liberal sıvı uygulaması standart sıvıya göre yararlı bulunmuştur (A1), ancak çalışmalarda kullanılan hacimler farklı olduğundan optimal rejim belirlenememiştir.')}
${p(9,'Karbonhidratlı içecek standart açlığa göre riski azaltmış, aynı hacimde aromalı suyla karşılaştırıldığında fark göstermemiştir.')}
${p(9,'İntraoperatif %5 dekstroz idame infüzyonu ondansetrondan daha az etkilidir (A3), küçük bir randomize çalışmada PACU’da erken oral sıvı hem opioid ihtiyacını hem PONV’yi azaltmıştır (A3).')}
${p(10,'Nöraksiyel ve rejyonal tekniklerin koruyuculuğuna ilişkin çalışmalar heterojendir, seçim cerrahinin türüne ve çocuğun bireysel riskine göre yapılır.')}
${p(10,'Lidokainin POV’yi azaltabileceğine ilişkin kanıtın kesinliği çok düşüktür, PONV için yarar gösterilmemiştir ve bolusla birlikte infüzyonun etkisi deksametazon monoterapisine benzer olabilir.')}
${p(10,'Şaşılık cerrahisinde IV parasetamol PONV’yi azaltır (A2), diğer pediatrik cerrahiler için veriler sınırlıdır.')}
${p(10,'İntranazal deksmedetomidin premedikasyonu intranazal midazolam veya klonidine göre PONV’yi azaltır (A1), şaşılık cerrahisinde IV deksmedetomidin okülokardiyak refleksi de azaltır (A1).')}
${p(10,'Oral klonidin premedikasyonu midazolama veya plaseboya üstündür (A1), bu bulguların büyük bölümü şaşılık cerrahisinden gelmektedir.')}
${p(10,'İnspire edilen oksijen oranını artırmak, adenotonsillektomide fentanili ameliyat sonu yerine 10–15 dakika önce vermek veya hipofarinkse tampon koymak PONV açısından yarar göstermemiştir.')}
${p(11,'Akupunktur ve akupresür erken kusmayı azaltabilir, özellikle akupunktur ameliyattan önce uygulandığında, derleme A1 olarak sınıflansa da kanıt kesinliği çok düşüktür.')}
${p(10,'PC6 uyarımında erken bulantı azalabilir, uzun dönem etkiler değişkendir (A1), izopropil alkol aromaterapisinin ise kısa süreli rahatlama sağladığı bildirilmiştir (B2).')}
</section>
<section class="wrap blk ders-sec" id="lt09-kurum"><h2>6–7. Profilaksiyi ve zamanında kurtarmayı bakım yoluna yerleştir</h2>
${p(11,'Öneri 6, klinikte multimodal korunmanın uygulanmasını ve semptom geliştiğinde kurtarma tedavisinin zamanında verilmesini güvence altına almayı ister (panel uzlaşısı).')}
<ul>
<li>Klinik bakım yolunda multimodal korunma ve zamanında kurtarma tedavisi birlikte planlanır. [[L10 s. 11]]</li>
<li>Hızlandırılmış iyileşme programında antiemetiklere ek olarak propofol TIVA, hidrasyon, opioid azaltıcı analjezi ve rejyonal teknikler değerlendirilir. [[L10 s. 11]]</li>
</ul>
${sekil('kurum','Derlenme ünitesinde zamanında kurtarma')}
${p(11,'Kurum maliyeti değerlendirirken hasta güvenliğini, bakım deneyimini, yaşam kalitesini, işlevsel iyileşmeyi ve personel ile alan kullanımını birlikte ele alır.')}
${p(11,'Hasta açısından ek başvuru ücreti doğrudan, gelir kaybı ve bakım verenin harcadığı kaynaklar dolaylı maliyettir, tedaviye erişim eşitsizlikleri her ikisini de artırabilir.')}
${p(11,'Bölüm düzeyinde maliyet verilerini ekiple paylaşmak ilaç seçerken maliyetin dikkate alınmasını kolaylaştırır, erişilebilirlik de uygulayıcının alışkanlıklarını şekillendirir.')}
${p(11,'İlaç dışı girişimlerin klinik etkisi çoğu durumda mütevazı olsa da uygun maliyetli olabilir ve uygulamada yeterince kullanılmıyor olabilir.')}
${p(11,'Öneri 7, hızlandırılmış iyileşme programına genel multimodal antiemetik profilaksinin dahil edilmesini, ayrıca propofol TIVA, yeterli hidrasyon, opioid tüketimini azaltan analjezi ve rejyonal anestezinin değerlendirilmesini ister (panel uzlaşısı).')}
${p(11,'Kurumsal iyileşme protokolü PONV algoritmasına uyumu kolaylaştırabilir, böylece hem PONV sıklığı hem bakım maliyeti azalabilir.')}
<h3>Hangi sorular araştırma gündeminde?</h3>
${p(13,'Panel genetik yatkınlık, inflamasyon göstergeleri, GLP-1 reseptör agonistleri ve cerrahi tekniklerin bireysel riskle ilişkisini araştırma başlıkları arasında sayar.')}
${p(13,'Yeni kombinasyonlar incelenirken sinerji ile birlikte ilaç etkileşimleri ve yan etkiler de izlenmelidir, yaşlılar, çocuklar ve gebelerde veri eksikliği özellikle vurgulanır.')}
${p(13,'Giyilebilir cihazlarla evde semptom izleme, hasta tarafından bildirilen iyileşme ölçütleri ve kaynakları kısıtlı ortamlarda maliyet etkinliği gelecekteki çalışmalar için önerilen konulardır.')}
<div class="note"><h3>Kitaptan farkı</h3><p><a href="#/dersler/klinik/28b">Klinik 28b · Rutin derlenme ve PONV</a></p>
${p(4,'Klinik derste rutin profilaksi tartışılırken bu kılavuz risk taşıyan erişkinde iki girişimle korunmayı açık bir öneri olarak tanımlar.')}
${p(4,'Klinik dersteki 4–10 mg IV deksametazon aralığına karşılık kılavuz erişkin profilaksisi için indüksiyonda 4–8 mg IV verir (doz ve zaman A1).')}
${p(4,'Klinik dersteki 0,625–1,25 mg IV droperidol aralığı yerine profilaksi tablosu ameliyat sonunda 0,625 mg IV dozunu belirtir (doz ve zaman A1).')}
${p(7,'Klinik dersteki PACU ilaç seçeneklerine bir karar ölçütü eklenir: başarısız profilaksiden sonra sınıf değiştirilir, kısa etkili aynı sınıf ancak alternatif yoksa ve altı saatten uzun süre geçmişse düşünülebilir.')}
${p(11,'Çocuk için ayrı algoritma, risk etkeni yokken tek ajanı, bir veya iki etkende iki ajanı, üç ve üzerinde iki ajanla birlikte yoğun risk azaltımını tanımlar.')}
</div></section>
<section class="wrap blk ders-sec" id="lt09-p1"><h2>Part I · Doğru veya yanlış?</h2>
<div data-viz="mtf" data-q="lt09-1"></div><div data-viz="mtf" data-q="lt09-2"></div><div data-viz="mtf" data-q="lt09-3"></div></section>
<section class="wrap blk ders-sec" id="lt09-p2"><h2>Part II · SOE 3</h2>
<div class="card soe-soru"><h3>Günübirlik cerrahiden sonra bulantı</h3><p>Sigara içmeyen, önceki ameliyatta kusmuş, 42 yaşında bir kadında postoperatif opioid planladığınızı düşünün. İndüksiyonda deksametazon ve ameliyat sonunda ondansetron vermenize rağmen PACU’da bulantı gelişirse planınızı nasıl değiştirirsiniz?</p></div>
<ol class="iskelet">
<li>Dört Apfel etkenini saptarım, yaklaşık %80 riskle yüksek risk dalına girerim. [[L10 s. 2]]</li>
<li>Propofol TIVA, opioid tüketimini azaltan multimodal analjezi ve uygun rejyonal teknikle başlangıç riskini düşürürüm. [[L10 s. 3]]</li>
<li>Erişkin şemasında ≥3 etkende 3–4 ajan yer alır. [[L10 s. 8]] Üçüncü veya dördüncü ajan için kanıt sınırlı olduğundan risk azaltımını yoğunlaştırırım. [[L10 s. 6]]</li>
<li>Verilen sınıfları kontrol eder, örneğin ondansetron profilaksisi başarısızlığında amisülpirid 10 mg IV seçeneğini değerlendiririm (A3). [[L10 s. 8]]</li>
<li>PACU’daki opioid kullanımını ve bulantıyı PDNV hesabına katar, risk yüksekse taburculuktan önce uzun etkili koruma planlarım (B1). [[L10 s. 3]][[L10 s. 8]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Erişkin risk dallarını çizin, başarısız profilaksiden kurtarmaya giden okun yanına önceki ilaç sınıfını ve altı saat koşulunu yazın. [[L10 s. 7]][[L10 s. 8]]</div>
<h3>Olası ek sorular</h3><ul><li>Profilaksi almamış hastada hangi iki kurtarma dozunu söyleyebilirsiniz?</li><li>Palonosetron verilmişse PACU’da tekrar doz kararınız nedir?</li><li>Aynı algoritmada hasta çocuk olsaydı ≥3 risk etkeninde kaç ajan seçerdiniz?</li></ul></section>
<section class="wrap blk ders-sec" id="lt09-ozet"><h2>Aklında kalacak öneriler</h2>
<ul class="ozet"><li>Erişkinde Apfel ile PONV’yi, derlenme bilgilerini de kullanarak ayrı skorla PDNV’yi öngör. [[L10 s. 2]][[L10 s. 3]]</li>
<li>Anestezi tekniğini ve analjeziyi başlangıç riskini azaltacak biçimde seç. [[L10 s. 3]]</li>
<li>Risk taşıyan erişkinde iki girişim kullan, yüksek riskte ek ajanların kanıt sınırını gözet. [[L10 s. 4]][[L10 s. 6]]</li>
<li>Profilaksi başarısızsa farklı sınıftan kurtarma tedavisi ver, uzun etkili ilacı PACU’da yineleme. [[L10 s. 7]]</li>
<li>Çocukta sıfır etkende bir, bir veya iki etkende iki ajan ver, üç ve üzerinde iki ajanla birlikte risk azaltımını en üst düzeye çıkar. [[L10 s. 12]]</li>
<li>Multimodal profilaksiyi hızlandırılmış iyileşme protokolüne yerleştir ve kurtarma tedavisine zamanında erişim sağla. [[L10 s. 11]]</li></ul>
<div data-viz="tamam" data-modul="literatur" data-bolum="09"></div>
<nav class="ders-gec"><a href="#/dersler/literatur/08">← ESAIC 2024: postoperatif deliryum</a><a href="#/dersler/literatur/10">Sonraki: PROSPECT 2026: sezaryen sonrası ağrı yönetimi →</a></nav></section>`
  };
})();
