VERI.sorular = VERI.sorular || {};
VERI.sorular['yb04a-1'] = {
  no: 1, kok: 'Solunum yetmezliği ve akciğer ödemi', kagit: 'Paper B · Yoğun bakım', kaynak: '[[K7 s. 2459–2466]]',
  onermeler: [
    {t:'Hipoksemik solunum yetmezliğinde PaCO₂ mutlaka yüksektir.', d:false, n:'CO₂ atılımı korunabilir, hatta artabilir. [[K7 s. 2459]]'},
    {t:'Ani pulmoner ödem geliştikten sonra ölçülen normal oklüzyon basıncı kardiyak nedeni dışlamaz.', d:true, n:'Ödemi başlatan basınç artışı ölçüm anında geçmiş olabilir. [[K7 s. 2462]]'},
    {t:'Geçirgenlik ödeminde alveole geçen sıvı proteinden fakirdir.', d:false, n:'Bariyer hasarı ödem sıvısının protein içeriğini artırır. [[K7 s. 2462–2464]]'},
    {t:'ARDS’de ölü boşluk artarken PaCO₂ düşebilir.', d:true, n:'Dakika ventilasyonundaki belirgin artış CO₂ atılımını sürdürebilir. [[K7 s. 2464]]'},
    {t:'Kapalı glottise karşı inspirasyon interstisyel hidrostatik basıncı yükselterek ödem yapar.', d:false, n:'İnterstisyel basıncın belirgin olarak negatifleşmesi kapiller transmural basıncı artırabilir. [[K7 s. 2462]]'},
  ],
};
VERI.sorular['yb04a-2'] = {
  no: 2, kok: 'Sudan kurtarılan hastada mekanizma ve resüsitasyon', kagit: 'Paper B · Yoğun bakım', kaynak: '[[K7 s. 2467–2468]]',
  onermeler: [
    {t:'Akciğere su girmeden de asfiksi gelişebilir.', d:true, n:'Su aspire edilmediğinde temel bozukluk asfiksidir. [[K7 s. 2467]]'},
    {t:'Deniz suyu alveolden kapillere hızla emilerek hemodilüsyon yapar.', d:false, n:'Hipertonik deniz suyu dolaşımdan alveole su çeker ve hemokonsantrasyon yapabilir. [[K7 s. 2467]]'},
    {t:'Dalış sonrası entübasyon sırasında servikal omurga eksende sabitlenmelidir.', d:true, n:'Dalış kazasına omurga kırığı eşlik edebilir. [[K7 s. 2468]]'},
    {t:'Başarılı ilk resüsitasyon sonrasında ARDS gelişebilir.', d:true, n:'Akut akciğer hasarı ve ARDS ilk resüsitasyondan sonra sık görülür. [[K7 s. 2468]]'},
    {t:'Tuzlu suyu akciğerden boşaltmak için kardiyopulmoner resüsitasyon ertelenmelidir.', d:false, n:'Suyu boşaltma girişimi resüsitasyonu geciktirmemelidir. [[K7 s. 2468]]'},
  ],
};
VERI.sorular['yb04a-3'] = {
  no: 3, kok: 'Yangın sonrası hava yolu ve toksik gazlar', kagit: 'Paper B · Yoğun bakım', kaynak: '[[K7 s. 2469–2471]]',
  onermeler: [
    {t:'Başlangıçta normal akciğer grafisi inhalasyon hasarını dışlar.', d:false, n:'Başvuruda grafi sıklıkla normaldir. [[K7 s. 2469]]'},
    {t:'Standart nabız oksimetresi CO zehirlenmesini güvenle dışlayabilir.', d:false, n:'Oksihemoglobin ile karboksihemoglobini ayırmak için arteriyel ko-oksimetri gerekir. [[K7 s. 2471]]'},
    {t:'Siyanür sitokrom enzimlerine bağlanarak hücresel ATP üretimini engeller.', d:true, n:'Hücrenin enerji üretimindeki bu bozulmaya laktik asidoz eşlik edebilir. [[K7 s. 2470]]'},
    {t:'Yüzde yüz oksijen karboksihemoglobinin yarı ömrünü uzatır.', d:false, n:'Yarı ömür oda havasında yaklaşık 5 saat, %100 oksijenle 72 dakikadır. [[K7 s. 2470]]'},
    {t:'Duman inhalasyonundaki şant hipoksemisi için kortikosteroid verilmesi önerilir.', d:false, n:'Bu endikasyonda etkisizdir ve enfeksiyon sıklığını artırır. [[K7 s. 2471]]'},
  ],
};

// Her dal bir bulgudan mekanizmaya, oradan klinik sonuca gider.
const YB04A_DALLAR = {
  co: [
    ['Oda havası','Oda havası solunurken','Yaklaşık 5 saat','COHb yavaş çözünür','Kanda taşınan oksijen miktarını azaltan CO, hemoglobinden yavaş ayrılır. [[K7 s. 2470]] Oda havası soluyan kişide yarı ömür yaklaşık 5 saattir. [[K7 s. 2470]]'],
    ['Saf oksijen','%100 oksijen solunurken','72 dakika','COHb daha hızlı çözünür','Solunan oksijenin %100 olması karboksihemoglobinin yarı ömrünü 72 dakikaya indirir. [[K7 s. 2470]] Bu tedaviye yanıt vermeyen hastada kitap hiperbarik oksijeni yararlı bir seçenek olarak belirtir. [[K7 s. 2471]]'],
  ],
  kurtarma: [
    ['İlk müdahale','Sudan çıkarılan kişi','Açık hava yolu, oksijen ve KPR','Su boşaltmak için bekleme','Akciğere giren sıvının türü ilk önceliği değiştirmez. [[K7 s. 2467–2468]] Tuzlu su alveolde sıvı birikimine neden olsa da onu boşaltmaya çalışmak, ventilasyon ve dolaşımı yeniden kurmak için yapılacak girişimleri geciktirmemelidir. [[K7 s. 2467–2468]]'],
    ['Dalış öyküsü','Eşlik eden travma olasılığı','Entübasyonda boynu eksende sabitle','Servikal omurgayı koru','Dalıştan sonra sudan kurtarılan kişide solunum sorununa omurga kırığı eşlik edebilir. [[K7 s. 2468]] Hava yolunu güvenceye almak için entübasyon gerekiyorsa bunu servikal omurgayı eksende sabitleyerek yapın. [[K7 s. 2468]]'],
    ['Soğuk su','Çekirdek sıcaklığı düşmüş hasta','Yeniden ısınana kadar sürdür','Erken sonlandırmaktan kaçın','Su altında kalma süresi ile asfiksinin şiddeti nörolojik hasarı etkiler, fakat soğukta hipoterminin beyin üzerindeki koruyucu etkisi de hesaba katılır. [[K7 s. 2467–2468]] Bu nedenle yeniden ısıtmadan önce uzamış asfiksiyi tek başına resüsitasyonun yararsızlığına kanıt saymayın. [[K7 s. 2468]]'],
    ['İlk yanıt','Dolaşım ve ventilasyon sağlandı','Akciğer hasarını yeniden değerlendir','PEEP ve bronkospazm tedavisi','İlk yanıtın alınması akciğer veya beyin hasarının sona erdiği anlamına gelmez. [[K7 s. 2468]] Pozitif basınç ve PEEP gereksinimini değerlendirin, bronkospazma ve elektrolit bozukluklarına yönelik tedaviyi sürdürün. [[K7 s. 2468]]'],
  ],
  gaz: [
    ['Oksijen geçişi','Alveolden kana geçiş ↓','PaO₂ düşer','Oksijen desteği','Alveolden kana oksijen aktarımı bozulunca hipoksemi gelişir. [[K7 s. 2459]] Ağır ventilasyon–perfüzyon uyumsuzluğu yoksa karbondioksit atılımı normal, hatta artmış olabilir. [[K7 s. 2459]]'],
    ['Ventilasyon','CO₂ atılımı ↓','PaCO₂ yükselir','Ventilasyonu destekle','Saf ventilatuvar yetmezlikte ventilasyon–perfüzyon uyumsuzluğu azdır ya da yoktur. [[K7 s. 2459]] Oda havası solurken PaCO₂ 75–80 mmHg düzeyine ulaştığında bu mekanizma tek başına hipoksemiye yol açabilir. [[K7 s. 2459]]'],
  ],
  odem: [
    ['Hidrostatik','Kapiller basınç ↑','Sıvı interstisyuma geçer','Ödem sıvısında protein az','Pulmoner arter kateteri varsa oklüzyon basıncının 18 mmHg üzerinde olması hidrostatik basıncın ödeme katkısını destekler. [[K7 s. 2462]]'],
    ['Geçirgenlik','Bariyer geçirgenliği ↑','Albümin interstisyuma geçer','Ödem sıvısında protein fazla','İnterstisyuma kaçan albümin plazma onkotik basıncının koruyucu etkisini azaltır. [[K7 s. 2463–2464]] Normal, hatta düşük kapiller hidrostatik basınçta bile akciğerde sıvı birikebilir. [[K7 s. 2464]]'],
    ['Ani ödem','Geçici basınç artışı','Ölçüm daha sonra yapılır','Normal basınç yanıltabilir','Ani gelişen ödemde ölçüm bir anlık görüntüdür. [[K7 s. 2462]] Akciğerde sıvı birikimini başlatan yüksek basınç kateter ölçümü sırasında normale dönmüş olabilir. [[K7 s. 2462]]'],
  ],
  ventilator: [
    ['Tidal hacim','Alveoler aşırı gerilme','Tidal hacim ve plato basıncı','Kitaptaki karşılaştırma: 6 ve 12 mL/kg','Ağır hipoksemiyi görür görmez tidal hacmi yükseltmeden önce, bunun aşırı gerilme yoluyla zaten hasarlı akciğere verebileceği zararı düşünün. [[K7 s. 2465]] Düşük hacimle ventilasyonun sonucu, yalnız oksijen basıncındaki bir değişiklik üzerinden değerlendirilmemiştir: 12 mL/kg kullanılan grupta mortalite daha yüksektir. [[K7 s. 2465]]'],
    ['Plato basıncı','İnspirasyon sonu','Plato basıncı >30 cmH₂O','Aşırı gerilme riskini gözden geçir','Tidal hacmi değerlendirirken plato basıncını da okuyun. [[K7 s. 2465]] Kitap, düşük hacimli çalışma grubunda plato basıncının 30 cmH₂O altında tutulduğunu aktarır ve 30 cmH₂O üzerindeki plato basınçlarından kaçınılmasını önerir. [[K7 s. 2465]]'],
    ['FiO₂ ve PEEP','Oksijen gereksinimi','FiO₂ >0,5','Uygunsa PEEP ile FiO₂ gereğini azalt','PEEP kararı, oksijen desteği sürerken solunan oksijen oranını mümkün olduğunca 0,5 veya altında tutma hedefiyle ilişkilidir. [[K7 s. 2465]] Bu hedefin kanıtını tidal hacim karşılaştırmasından ayırın: yüksek FiO₂’nin insanda doğrudan hasar oluşturduğu kesin olarak gösterilmemiştir. [[K7 s. 2465]]'],
  ],
  ani: [
    ['Güçlü inspirasyon','Kapalı glottis veya tıkalı tüp','İnterstisyel basınç çok negatif','Negatif basınç ödemi','Olayın hemen öncesinde hastanın kapalı bir hava yoluna karşı güçlü nefes alma çabası gösterip göstermediğini sorun. [[K7 s. 2466]] Bu öykü varsa alveoldeki sıvıyı açıklamak için önce sol ventrikül yetmezliği varsaymanız gerekmez: belirgin negatif interstisyel basınç kapiller boyunca basınç farkını artırabilir. [[K7 s. 2462]]'],
    ['Nörolojik olay','Kafa travması veya kanama','Sempatik tonusta ani yükseliş','Nörojenik ödem olasılığı','Başlangıç zamanını nörolojik olayla ilişkilendirin: ödem hemen görülebileceği gibi hasta ilk saatlerde bu bulguyu göstermeyebilir. [[K7 s. 2466]] Üstelik ağır nörolojik hasarın kalp üzerindeki etkisi, ödemin yalnız nörojenik mi yoksa kardiyojenik bir bileşen de taşıyor mu sorusunu açık bırakabilir. [[K7 s. 2466–2467]]'],
    ['Sol ventrikül yetmezliği','Akut koroner iskemi','Sol ventrikül işlevi bozulur','Pulmoner venöz basınç yükselir','Sol ventrikül yetmezliğiyle ilişkili konjesyonda hedef yüksek kapiller basıncı düşürmektir. [[K7 s. 2463]] Akut iskemi bu tabloyu başlattıysa tedaviyi yalnız oksijenlenme yanıtıyla değerlendirmeyin: kitap revaskülarizasyon ve gerektiğinde dolaşım desteğini de bu bağlamda ele alır. [[K7 s. 2463]]'],
  ],
  ards: [
    ['Bariyer hasarı','Sistemik inflamasyon','Kapiller kaçak','Alveolü sıvı doldurur','Sistemik inflamatuvar yanıtın (SIRS) tetikleyicisi değişse de akciğerin yanıtı benzerdir. [[K7 s. 2464]] İkincil mediyatörler geçirgenliği artırır, pulmoner vazokonstriksiyona yol açar ve hipoksik pulmoner vazokonstriksiyonu baskılar. [[K7 s. 2464]]'],
    ['Kollaps','Tip II pnömosit kaybı','Sürfaktan üretimi azalır','Alveol kollapsı ve şant','Alveol epitelinin yıkımı belirgindir. [[K7 s. 2464]] Sıvıyla dolan alveolde sürfaktan üretiminin de azalması kollapsı kolaylaştırır. [[K7 s. 2464]]'],
    ['Geç dönem','Eksüdatif evre','Fibrozan alveolit gelişebilir','Kalıcı skar olasılığı','Eksüdatif evrenin süresi değişir. [[K7 s. 2464]] Ardından sıklıkla fibrotik bir evre gelir ve bazı hastalarda kalıcı skar bırakabilir. [[K7 s. 2464]]'],
  ],
  su: [
    ['Aspirasyon yok','Su hava yoluna girmez','Gaz değişimi kesilir','Asfiksi','Su aspirasyonu olmadan da ölüm ya da geçici sağkalımla sonuçlanan asfiksi gelişebilir. [[K7 s. 2467]]'],
    ['Tatlı su','Hipotonik alveol sıvısı','Su dolaşıma emilir','Hemodilüsyon gelişebilir','Tatlı su hızla pulmoner dolaşıma geçtiğinden çoğu zaman hava yolundan geri alınamaz. [[K7 s. 2467]] Yetmiş kilogramlık erişkinde 800 mL’den fazla emilim geçici hemodilüsyon, hiponatremi, hatta hemoliz yapabilir. [[K7 s. 2467]]'],
    ['Deniz suyu','Hipertonik alveol sıvısı','Su dolaşımdan alveole geçer','Alveoler sıvı artar','Tuzlu su alveollerde sıvı birikimini artırırken bazen hemokonsantrasyon ve hipernatremi gelişir. [[K7 s. 2467]] Sağ kurtulanlarda hipermagnezemi ve hiperkalsemi de bildirilmiştir. [[K7 s. 2467]]'],
  ],
  duman: [
    ['Üst hava yolu','Isı hasarı','Ses kısıklığı ve stridor','Hava yolunu hemen güvenceye al','Isı hasarı çoğunlukla supraglottiktir, uzun süre buhar solunması istisnadır. [[K7 s. 2469]] Tıkanma 12–18 saatte gelişebilir ve yanık resüsitasyonunda verilen sıvı ödemi sıklıkla ağırlaştırır. [[K7 s. 2469]]'],
    ['Alt hava yolu','Partiküller ve kimyasal yanık','Bronş tıkanması ve atelektazi','24–48 saatte ağır hipoksemi','Bronş ödemi ve dökülen mukoza küçük hava yollarını tıkarken ventilasyon–perfüzyon uyumsuzluğu ilerler. [[K7 s. 2470]] Hipoksemi akut akciğer hasarı veya ARDS ölçütlerini karşılayabilir. [[K7 s. 2470]]'],
    ['Sistemik yanıt','İnhalasyon hasarı','Gecikmiş inflamatuvar yanıt','Akciğer hasarı ve ARDS','Akut akciğer hasarı veya ARDS bulguları tipik olarak yaralanmadan 2–3 gün sonra ortaya çıkar. [[K7 s. 2469]] Bu zamanlama doğrudan akut maruziyetten çok gecikmiş SIRS ile ilişkili görünür. [[K7 s. 2469]]'],
  ],
  gazlar: [
    ['Karbonmonoksit','Hemoglobine bağlanma','Oksijen taşıma kapasitesi azalır','Arteriyel ko-oksimetri','Karbonmonoksit (CO) hemoglobine oksijenden 210 kat, miyoglobine 60 kat daha yüksek afinite gösterir. [[K7 s. 2469–2470]] Miyoglobin bağlanması miyokart depresyonuna katkıda bulunabilir. [[K7 s. 2470]]'],
    ['Siyanür','Sitokrom enzimlerine bağlanma','Hücresel ATP üretimi engellenir','Laktik asidoz','Siyanür solunumla alınabilir, mukozadan veya deriden de emilebilir. [[K7 s. 2470]] Hücresel enerji üretimi aksarken nörolojik bozukluk ve laktik asidoza sıklıkla aritmi, yüksek kalp debisi ve belirgin vazodilatasyon eşlik eder. [[K7 s. 2470]]'],
  ],
  tip: [
    ['Spontan olay','Spontan plak olayı','Örnek: plak rüptürü','Tip 1','Öyküde bir koroner girişim aramadan, plak rüptürü gibi spontan bir olayın enfarktüsü başlatıp başlatmadığını sorun. [[K7 s. 2472]] ST yükselmeli enfarktüslerin çoğunda bu mekanizma vardır ve tutulan miyokart tıkanmanın distalindedir. [[K7 s. 2472]]'],
    ['Sunum / talep','Oksijen dengesi bozulur','Talep artar veya sunum azalır','Tip 2','Miyokardın oksijen gereksinimi artarken hipotansiyon nedeniyle perfüzyonun azalması iki mekanizmayı bir araya getirir. [[K7 s. 2472]] Tipi belirlerken bu dengesizliği, EKG’yi değerlendirirken ise ST yükselmesi bulunup bulunmadığını tarif edin. [[K7 s. 2471–2472]]'],
    ['Ani ölüm','Ani kardiyak ölüm','Belirtiler veya otopside iskemi','Tip 3','Ani kardiyak ölüm bağlamında ölüm öncesi iskemik belirtiler ya da ölüm sonrası miyokart iskemisi kanıtı bu sınıfa yönlendirir. [[K7 s. 2472]] İlk gün içinde ölen bir hastada otopside koroner ateroskleroz dışında kardiyak bulgu görülmeyebileceğini hatırlayın. [[K7 s. 2472]]'],
    ['Perkütan girişim','Koroner girişim öyküsü','Perkütan girişimle ilişkili','Tip 4','Öyküdeki belirleyici ayrıntı enfarktüsün perkütan koroner girişimle ilişkisidir. [[K7 s. 2472]] Girişimle ilişkiyi belirttikten sonra tutulan damarın dağılımını ve kollaterallerin varlığını ayrıca değerlendirin. [[K7 s. 2472]]'],
    ['Baypas cerrahisi','Cerrahi revaskülarizasyon','Koroner baypasla ilişkili','Tip 5','Enfarktüs koroner arter baypas cerrahisiyle ilişkiliyse tip 5 olarak sınıflanır. [[K7 s. 2472]] Pompadan ayrılırken görülen düşük debi için kısa süreli ağır iskemi sonrası sersemlemiş miyokardı da akılda tutun. [[K7 s. 2472]]'],
  ],
  kalp: [
    ['Ön / apikal','Sol ön inen arter','Sol ventrikül','Ön duvar, apeks ve septum','Ön duvar, apeks ve septum enfarktları genellikle sol ön inen arter dolaşımındaki tromboza bağlıdır. [[K7 s. 2472]]'],
    ['Lateral','Sol sirkumfleks arter','Sol ventrikül','Lateral ve posterior duvar','Sol sirkumfleks sistemin tıkanması sol ventrikülün lateral ve posterior kesimlerinde enfarkta yol açabilir. [[K7 s. 2472]]'],
    ['Sağ / inferoposterior','Sağ koroner arter','Sağ ve sol ventrikül','Sağ ventrikül / sol alt-arka duvar','Sağ koroner trombozu sağ ventrikülü ve sol ventrikülün posteroinferior bölgesini etkileyebilir. [[K7 s. 2472]]'],
  ],
  bobrek: [
    ['Düzelme','Basınç, hacim, debi düzeltilir','Üriner tıkanma giderilir','Böbrek işlevini yeniden değerlendir','Kitap akut böbrek hasarını, bu düzeltmelerle hemen geri dönmeyen hızlı işlev kaybı olarak tanımlar. [[K7 s. 2474]]'],
    ['Azotemi','Prerenal neden?','Postrenal neden?','Renal azotemi dışlama tanısıdır','Renal azotemi demeden önce hem prerenal hem postrenal nedenler dışlanmalıdır. [[K7 s. 2474]] Akut azotemi görülen her hastada böbrek yetmezliği bulunmaz. [[K7 s. 2474]]'],
  ],
};
const yb04aSekil = (id, ad) => `<figure class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="yb04a_${id}">${(YB04A_DALLAR[id] || []).map(([kip, , , , metin]) => '<p><b>'+kip+'.</b> '+metin+'</p>').join('')}</div><figcaption class="viz-cap" aria-live="polite"></figcaption></figure>`;
SAYFALAR['dersler/yogun/04a'] = {
  grup: 'dersler', eyebrow: 'Yoğun bakım · Bölüm 4 · Ders 04a',
  baslik: 'Solunum yetmezliği, pulmoner ödem, boğulma ve duman inhalasyonu',
  lede: 'Hipoksemik bir hastada ilk kararı hangi bulgu değiştirir? Kan gazından ödemin mekanizmasına, sudan kurtarmadan yangın sonrası hava yolu kararına ilerleyin.',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${Object.entries({gaz:'Kan gazı',odem:'Pulmoner ödem',ards:'ARDS',su:'Boğulma',duman:'Duman',gazlar:'Toksik gazlar',kalp:'Enfarktüs',bobrek:'Azotemi',p1:'Part I',p2:'Part II',ozet:'Özet'}).map(([id,ad])=>'<button type="button" data-scroll="yb04a-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="yb04a-gaz"><h2>Kan gazında hangi işlev bozulmuş?</h2>
<p class="intro">Solunum yetmezliği, gaz değişiminin acil tedavi gerektirecek kadar bozulmasıdır. [[K7 s. 2459]]</p>
${yb04aSekil('gaz','Oksijenlenme ile ventilasyonu ayırın')}
<p>İki uç örüntünün saf biçimi az görülür. [[K7 s. 2459]] Kronik akciğer hastasında tek bir arter kan gazı eşiği yanıltabilir. [[K7 s. 2459]] Kronik CO₂ retansiyonu olan hastada dispneye solunumsal asidozun giderek derinleşmesi eşlik edebilir. [[K7 s. 2459]] <a href="#/dersler/fizyoloji/18">Oda havasında alveoler gaz denklemi</a> · <a href="#/dersler/fizyoloji/70">Asit–baz fizyolojisi</a></p>
<h3>Geri döndürülebilir nedeni tedavi ederken</h3>
<ul><li><b>Hipoksemi.</b> Oksijen verilir, fonksiyonel rezidüel kapasite azalmışsa pozitif hava yolu basıncı uygulanabilir ve yüzüstü pozisyon düşünülebilir. [[K7 s. 2460]]</li>
<li><b>Hiperkapni.</b> Ventilatuvar yetmezlikte etkili bir farmakolojik karşılık yoksa mekanik ventilasyon gerekir. [[K7 s. 2460]] Daha hafif opioid doz aşımında nalokson böyle bir karşılığa örnektir. [[K7 s. 2460]]</li>
<li><b>Eşlik eden sorun.</b> Gereksinime göre aerosol bronkodilatör, intravenöz antibiyotik, sıvı yükü için diüretik, kalp işlevini iyileştiren tedavi ve beslenme desteği eklenebilir. [[K7 s. 2460]] <a href="#/dersler/yogun/03">Yoğun bakımda beslenme</a></li></ul>
<details><summary>Kan gazını yorumlayın · Hipoksemi ile düşük PaCO₂ bir arada olabilir mi?</summary>
<p>Önce alveolden kana oksijen geçişini, ardından hastanın karbondioksiti uzaklaştırabilme kapasitesini değerlendirin. [[K7 s. 2459]] Bu iki işlev aynı derecede etkilenmediği için düşük arteriyel oksijen basıncına normal veya düşük bir karbondioksit basıncı eşlik edebilir. [[K7 s. 2459]]</p>
<p>Tersine, oda havasında saf ventilatuvar yetmezlik ağırlaştığında hiperkapniye hipoksemi de eklenebilir. [[K7 s. 2459]] Bu örüntüyü, kronik CO₂ retansiyonu olan kişide yeni dispne ve giderek derinleşen asidozla birlikte bulunan yüksek PaCO₂’den ayırarak anlatın. [[K7 s. 2459]]</p></details>
<details><summary>Yoğun bakımdaki diğer klinik sorunlar</summary>
<p>Kitap hava yolu, inhalasyon ve ventilasyon tedavisi, sıvı-elektrolit dengesi, adrenerjik agonistler ve vazodilatörler için ilgili bölümlere yönlendirir. [[K7 s. 2458]] Aynı yaklaşım yanık, aritmi, akut hipertansiyon, astım ve KOAH, karaciğer ve böbrek hastalıkları, travmatik beyin ve omurilik hasarı, intrakraniyal basınç izlemi, resüsitasyon, diyabet, beslenme ve deliryum için geçerlidir. [[K7 s. 2458]]</p>
<p>Zehirlenme ve ilaç doz aşımı sık yatış nedenleridir, ilk tedavi çoğunlukla acilde başlar. [[K7 s. 2458]] Olası ilaç kombinasyonları geniştir ve anestezik doz aşımı, hipotermi ile malign hipertermi başka bölümlerde ele alınır. [[K7 s. 2458–2459]]</p>
<p>Yoğun bakımdan sağ çıkanlarda travma sonrası stres bozukluğu bazı çalışmalarda %25’e kadar bildirilmiştir. [[K7 s. 2459]] Pandemi sırasında tedaviler hızla değişirken hekim, hemşire ve terapistlerde travma sonrası stres ve tükenmişliği önleme gereksinimi de belirginleşmiştir. [[K7 s. 2459]]</p>
<p>Kitap septik şoku sepsiste akut dolaşım yetmezliği olarak tanımlar ve hacim tedavisine yanıtsız sistolik basınç &lt;90 mmHg ile vazopresör gereksinimini vurgular. [[K7 s. 2457–2458]] Kanın sistemik dolaşımda göllenmesi ve sıvının dokulara geçmesi göreli hipovolemiye yol açar. [[K7 s. 2458]]</p>
<p>Yaş, yetersiz beslenme, ilaçlar, mukokütanöz bariyerlerin bozulması ve altta yatan hastalık savunmayı zayıflatabilir. [[K7 s. 2458]] Hastane enfeksiyonu için sayılan riskler 70 yaş üzeri olmak, kortikosteroid, kanser kemoterapisi, uzun süreli invaziv araç, solunum veya böbrek yetmezliği, kafa travması ve yanıktır. [[K7 s. 2458]] <a href="#/dersler/yogun/04c">Yoğun bakım enfeksiyonları ve septik şok</a></p></details></section>

<section class="wrap blk ders-sec" id="yb04a-odem"><h2>Alveole sıvıyı hangi kuvvet taşıyor?</h2>
<p class="intro">Pulmoner ödemde sıvı önce kapillerden interstisyuma, sonra interstisyumdan alveole geçer. [[K7 s. 2461]] Bu iki alandaki sıvının toplamı ekstravasküler akciğer suyudur. [[K7 s. 2461]]</p>
${yb04aSekil('odem','Ödem sıvısı ile oklüzyon basıncını birlikte okuyun')}
<h3>Normal akciğer bu geçişi nasıl sınırlar?</h3>
<p class="yb04a-formul">Q = K [(P<sub>c′</sub> − P<sub>i</sub>) − σ (π<sub>c′</sub> − π<sub>i</sub>)] [[K7 s. 2461]]</p>
<p>Q kapillerden net sıvı akımıdır, K ise doku kütlesi başına etkin kapiller yüzey alanıyla ilişkili filtrasyon katsayısıdır. [[K7 s. 2461]] P hidrostatik, π onkotik basıncı gösterir ve c′ kapiller, i interstisyel tarafı belirtir. [[K7 s. 2461]]</p>
<ul><li><b>Albümin bariyeri.</b> Yansıma katsayısı σ = 1 ise endotel albümini geçirmez, σ = 0 ise albümin ve diğer parçacıklar serbestçe geçebilir. [[K7 s. 2461]] İnterstisyuma albümin kaçtığında su kaybı da artar. [[K7 s. 2461]]</li>
<li><b>Onkotik denge.</b> Normal pulmoner endotel albümine kısmen geçirgendir. [[K7 s. 2461]] İnterstisyel albümin düzeyi plazmanın yaklaşık yarısıdır ve buradaki onkotik basınç da plazmanın yaklaşık yarısı, yani 14 mmHg kadardır. [[K7 s. 2461]]</li>
<li><b>Hidrostatik denge.</b> Kapiller basınç akciğerdeki düşey konuma göre yaklaşık 0–15 mmHg arasında değişir, ortalaması 7 mmHg’dir. [[K7 s. 2461]] İnterstisyel hidrostatik basıncın yaklaşık −4 ile −8 mmHg arasında olduğu düşünülür. [[K7 s. 2461]]</li>
<li><b>Lenfatik rezerv.</b> Kapiller hidrostatik basınç, negatif interstisyel basınç ve interstisyel onkotik basınç dışa akımı desteklerken plazmanın onkotik basıncı bu kuvvetleri hemen hemen dengeler. [[K7 s. 2461]] Erişkinde çıkan yaklaşık 10–20 mL/saat sıvı lenfatiklerle santral venlere döner. [[K7 s. 2461]]</li></ul>
<p>Alveol epiteli suyu ve gazları geçirir, albümin ve diğer proteinleri genellikle geçirmez. [[K7 s. 2461]] Alveole net su geçişi için interstisyel hidrostatik basıncın atmosfere göre pozitif olması gerekir. [[K7 s. 2461]] Akciğerin ince yapısı ve lenf akımındaki artış yüksek filtrasyonu bir süre karşılar, bu rezerv aşılınca ödem gelişir. [[K7 s. 2461–2462]]</p>
<h3>Hidrostatik basınç hangi yoldan arttı?</h3>
<div class="yb04a-kartlar"><article class="card"><h4>Venöz basınç geriye iletilir</h4><p>Sol ventrikül yetmezliği, mitral darlık veya sol atriyumda obstrüksiyon pulmoner venöz hipertansiyon yapabilir. [[K7 s. 2463]] Basınç kapillerlere geriye doğru pasif iletilir, plazma onkotik basıncı düşükse akciğer suyundaki artış belirginleşebilir. [[K7 s. 2463]]</p></article>
<article class="card"><h4>Akım damar yatağının kapasitesini aşar</h4><p>Büyük kardiyak veya periferik soldan sağa şantlar, hipervolemi, çok ağır anemi ya da aşırı egzersiz pulmoner kan akımını belirgin artırabilir. [[K7 s. 2463]] Bu akım damar yatağının taşıyabileceği düzeyi aşarsa kapiller hidrostatik basınç yükselir. [[K7 s. 2463]]</p></article></div>
<p>Tedavinin hedefi pulmoner kapiller basıncı düşürmektir. [[K7 s. 2463]] Nedene göre sol ventrikül işlevi desteklenir, diüretikle hacim yükü düzeltilir veya pulmoner kan akımı azaltılır. [[K7 s. 2463]] Sol atriyum basıncı düşünce konjesyon hafifler, sistemik damar direncinin azalması ise kalp debisini artırabilir. [[K7 s. 2463]]</p>
<ul><li>Kitabın akut kardiyojenik ödem için aktardığı tedaviler arasında oksijen, morfin, özellikle kıvrım diüretikleri, nitratlar ve dobutamin ya da milrinon gibi inotroplar bulunur. [[K7 s. 2463]] Pozitif hava yolu basıncı oksijenlenmeye yardımcı olabilir. [[K7 s. 2463]]</li>
<li>Akut koroner iskemiye bağlı sol ventrikül yetmezliğinde tromboliz ve revaskülarizasyona ek olarak intraaortik balon kontrpulsasyonu veya başka bir kardiyak destek cihazı gerekebilir. [[K7 s. 2463]]</li></ul>
<details><summary>Bir ölçüm seçin · Basınç mı, ödem sıvısındaki protein mi?</summary>
<p>Yüksek oklüzyon basıncı ölçtüğünüzde, kapiller içinden dışarıya doğru sıvı iten kuvvetin arttığına ilişkin kanıt elde edersiniz. [[K7 s. 2462]] Ölçüm ödem başladıktan sonra yapılmışsa o andaki basınç ile sıvının interstisyuma geçmeye başladığı andaki basıncı ayrı düşünün. [[K7 s. 2462]]</p>
<p>Ödem sıvısına bakmak farklı bir soruyu yanıtlar: sıvıyla birlikte bariyerin öbür tarafına ne kadar protein geçmiştir? [[K7 s. 2462]] Proteince zengin sıvı geçirgenlik artışını desteklerken proteince fakir sıvı hemodinamik mekanizmayla uyumludur. [[K7 s. 2462]]</p></details>
${yb04aSekil('ani','Ani ödemde hangi olay önce geldi?')}
<ul><li><b>Negatif basınç.</b> Kapalı glottise veya tıkalı hava yoluna karşı güçlü inspirasyon interstisyel basıncı çok negatif yaparak kapiller transmural basıncı artırabilir. [[K7 s. 2462]] [[K7 s. 2466]] Erişkinde tipik olay genel anestezi sırasında veya sonrasında laringospazm, çocukta enfeksiyon (örneğin epiglottit) veya tümöre bağlı tıkanmadır. [[K7 s. 2466]] Endotrakeal tüpün kapanması dahil hemen her hava yolu obstrüksiyonu bunu başlatabilir. [[K7 s. 2466]]</li>
<li><b>Başlangıç ve düzelme.</b> Sağlıklı erişkinlerde (ASA 1–2) ve erkeklerde daha sık görünmesi muhtemelen daha güçlü inspiratuvar çabayla ilişkilidir. [[K7 s. 2466]] Başlangıç çok hızlıdır ve uygun tedaviyle düzelme diğer ödem biçimlerinden çok daha hızlı olabilir. [[K7 s. 2466]]</li>
<li><b>Nörojenik ödem.</b> Kafa travması, intrakraniyal kanama veya opioid doz aşımının naloksonla aniden tersine çevrilmesi tetikleyebilir. [[K7 s. 2466]] Kesin mekanizma bilinmez, ani sempatik deşarjın ağır pulmoner hipertansiyona ve alveol–kapiller bariyer hasarına yol açtığı düşünülür. [[K7 s. 2462]] [[K7 s. 2466]]</li>
<li><b>Zamanlama.</b> Nörojenik ödem çoğu kez olayın hemen ardından gelişip yaklaşık 24 saatte geriler, bazen başlangıç 12–18 saat gecikir. [[K7 s. 2466]] Ağır nörolojik hasar kalbi de etkilediğinden kardiyojenik ve nörojenik ödem örtüşebilir. [[K7 s. 2466–2467]]</li>
<li><b>Diğer bağlamlar.</b> Kollabe akciğerin ani yeniden genişlemesi, yüksek irtifa, pulmoner lenfatik tıkanma ve ağır kafa travması daha seyrek nedenlerdir. [[K7 s. 2462]] Kitap bu durumları da hemodinamik değişiklikler veya geçirgenlik artışıyla ilişkilendirir. [[K7 s. 2462]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb04a-ards"><h2>ARDS’de oksijenlenmeyi düzeltirken alveolü koruyun</h2>
<p class="intro">Sepsis, travma ve pulmoner aspirasyon, kapiller–alveoler bariyerin ağır hasarıyla ilişkili akut akciğer hasarı tablolarına eşlik edebilir. [[K7 s. 2463–2464]]</p>
${yb04aSekil('ards','Bariyer hasarından fibrotik evreye')}
<p>Kitap akut akciğer hasarını ilk tanımda PaO₂/FiO₂ ≤300, klinik tanı paragrafında &lt;300 ile verir ve ağır tablo için ARDS eşiğini &lt;200 olarak kullanır. [[K7 s. 2464]] Bu sınıflamada grafide yaygın infiltratlar aranır ve belirgin sol ventrikül işlev bozukluğu dışlanır. [[K7 s. 2464]] Tutulum heterojendir ve yerçekimine bağımlı bölgeler daha fazla etkilenir. [[K7 s. 2464]]</p>
<p>Hasta ağır dispne ve belirgin solunum çabasıyla gelir, intrapulmoner şant hipoksemiye yol açar. [[K7 s. 2464]] Ölü boşluk artmasına karşın dakika ventilasyonundaki artış nedeniyle PaCO₂ genellikle düşüktür. [[K7 s. 2464]] Ağır olgularda ventilatuvar yetmezlik solunum kaslarının yorulmasına veya membranın geniş ölçüde yıkılmasına bağlı olabilir. [[K7 s. 2464]] Pulmoner hipertansiyona düşük ya da normal sol ventrikül doluş basınçları eşlik etmesi tipiktir. [[K7 s. 2465]]</p>
<ul><li>Tidal hacim ve plato basıncı birlikte değerlendirilir. [[K7 s. 2465]]</li><li>Plato basıncının 30 cmH₂O üzerine çıkmasından kaçınılır. [[K7 s. 2465]]</li><li>Mümkünse PEEP ile FiO₂ gereksinimi 0,5 veya altına indirilir. [[K7 s. 2465]]</li></ul>
${yb04aSekil('ventilator','Tidal hacim alveolü nasıl gerer?')}
<ol class="iskelet"><li>Sepsis ve hipotansiyon gibi geri döndürülebilen süreçleri araştırıp tedavi ederken hipoksemiye oksijenle müdahale edin. [[K7 s. 2465]] Hafif olgular noninvaziv destekle izlenebilir, ancak çoğu hastada entübasyon ve mekanik ventilasyon gerekir. [[K7 s. 2465]]</li>
<li>Alveolün aşırı gerilmesi iyatrojenik hasara yol açabilir, bu nedenle kitap plato basıncı &gt;30 cmH₂O ve tidal hacim &gt;6 mL/kg değerlerinden kaçınmayı önerir. [[K7 s. 2465]] ARDS çalışmasında 12 mL/kg ile mortalite, 6 mL/kg ve plato basıncı &lt;30 cmH₂O uygulamasına göre daha yüksek bulunmuştur. [[K7 s. 2465]]</li>
<li>Kitap yayımlandığı tarihe kadar randomize çalışmalarda sonuçlarla en güçlü iyileşme ilişkisinin düşük tidal hacimle gösterildiğini vurgular. [[K7 s. 2457]] Yüksek FiO₂ ile hasar olası görülse de insanda kesin gösterilmemiştir. [[K7 s. 2465]] Mümkünse öncelikle ekspirasyon sonu pozitif basıncı (PEEP) artırarak FiO₂’yi 0,5 veya altında tutun. [[K7 s. 2465]]</li>
<li>İnhale nitrik oksit, inhale prostasiklin ya da prostaglandin E₁ ve yüzüstü ventilasyon birçok hastada oksijenlenmeyi iyileştirebilir, ancak bu girişimlerin de riskleri vardır. [[K7 s. 2465]]</li></ol>
${yb04aSekil('pron','Yüzüstü ventilasyonda hasta ve hava yolu')}
<p>Kitabın aktardığı meta-analizde orta doz kortikosteroidlerin ARDS’de morbidite ve mortaliteyi muhtemelen azalttığı sonucuna varılmış, dayanak verilerin tartışmalı olduğu belirtilmiştir. [[K7 s. 2465]] COVID-19 akciğer hastalığında steroid yararı ve yüzüstü pozisyonla oksijenlenmede düzelme gösterilmiştir. [[K7 s. 2465]]</p>
<p>COVID-19’da pulmoner emboli riski artar ve antikoagülasyon kritik hasta tedavisinin bir parçasıdır. [[K7 s. 2465]] Kitap bu bilgileri pandemi sırasında değişmekte olan yoğun bakım önerileri bağlamında verir. [[K7 s. 2459]] [[K7 s. 2465]]</p>
<details><summary>Ventilatörü yorumlayın · Oksijenlenme ve aşırı gerilme için hangi değişkenlere bakarsınız?</summary>
<p>Tidal hacim ve plato basıncı alveollerin aşırı gerilmesi açısından birlikte okunur. [[K7 s. 2465]] Kitabın karşılaştırdığı iki grupta daha iyi sonuç alınan yaklaşım küçük tidal hacmi düşük plato basıncıyla birlikte kullanmıştır. [[K7 s. 2465]]</p>
<p>Oksijenlenme için ayrı karar verin: solunan oksijen oranı yüksek kalıyorsa PEEP’i artırarak FiO₂’yi azaltmak mümkün mü? [[K7 s. 2465]] Yüzüstü pozisyonla oksijenlenmede düzelme, düşük tidal hacimle mortalite arasındaki çalışma bulgusundan farklı bir sonuç ölçütüdür. [[K7 s. 2465]]</p></details>
<h3>Prognozu solunum dışındaki hangi sorun belirler?</h3>
<p>Morbidite ve ölüm çoğu kez ARDS’yi başlatan hastalıktan veya komplikasyonlardan kaynaklanır. [[K7 s. 2465]] Sepsis, akut böbrek yetmezliği ve gastrointestinal kanama en sık ciddi komplikasyonlar arasındadır. [[K7 s. 2466]]</p>
<ul><li><b>Enfeksiyon.</b> Kateterlerin bariyer bütünlüğünü bozması, malnütrisyon ve değişen konak bağışıklığı enfeksiyonu kolaylaştırır. [[K7 s. 2466]] Hastane pnömonisini tanımak güçtür, ateş, pürülan sekresyon, lökositoz ve grafide değişiklik güçlü kuşku uyandırdığında genellikle antibiyotik gerekir. [[K7 s. 2466]] Fleksibl bronkoskopla fırçalama ve bronkoalveoler lavaj örneklemesi yararlı olabilir. [[K7 s. 2466]]</li>
<li><b>Böbrek.</b> Yetersiz renal kan akımı ve perfüzyon basıncı, sepsis ve nefrotoksinler tek başına veya birlikte yetmezliğe neden olabilir. [[K7 s. 2466]] Kitap eşlik eden böbrek yetmezliğinde ARDS mortalitesinin %60’ın üzerine çıktığını bildirir. [[K7 s. 2466]]</li>
<li><b>Kanama.</b> Gastrointestinal kanamaya karşı profilaksi önerilir. [[K7 s. 2466]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb04a-su"><h2>Sudan çıkarılan hastada ilk öncelik</h2>
<p class="intro">Asfiksi su aspire edilmeden de gelişebilir, bu nedenle ilk soru hastanın soluyup solumadığıdır. [[K7 s. 2467–2468]]</p>
${yb04aSekil('su','Suyun türü sıvı hareketinin yönünü nasıl değiştirir?')}
<p>Kitabın terminolojisinde “boğulma” su altında asfiksi ve ölümü, “boğulayazma” ise en azından geçici sağkalımı anlatır. [[K7 s. 2467]] Sağkalımı hipoksinin şiddeti, süresi ve suyun sıcaklığı etkiler. [[K7 s. 2467]] Boğulanların yaklaşık %90’ı tatlı su, deniz suyu, acı su veya başka bir sıvı aspire eder. [[K7 s. 2467]]</p>
<p>Aspire edilen miktar genellikle küçüktür, ancak alveolde sıvı, refleks bronkospazm ve sürfaktan kaybı belirgin ventilasyon–perfüzyon uyumsuzluğu yapabilir. [[K7 s. 2467]] Su aspirasyonu asfiksiye belirgin intrapulmoner şant ekler. [[K7 s. 2467]] Bilinç kaybının öncesinde, sonrasında veya resüsitasyon sırasında mide içeriği de aspire edilebilir. [[K7 s. 2467]]</p>
<div class="yb04a-kartlar"><article class="card"><h4>Soğuk su</h4><p>Kitap çekirdek sıcaklık 32 °C’nin altına düştüğünde bilinç kaybı, yaklaşık 28–30 °C’de ventriküler fibrilasyon tarif eder. [[K7 s. 2467]] Hipotermi beyni koruyabilir ve resüsitasyon başarılı olursa normotermik boğulmaya göre sonucu iyileştirebilir. [[K7 s. 2467]]</p></article>
<article class="card"><h4>İlk değerlendirme</h4><p>Gerçek boğulayazma olgularının hemen hepsinde hipoksemi ve hiperkapniye hem metabolik hem solunumsal asidoz eşlik eder. [[K7 s. 2468]] Dalış sonrası omurga kırığı gibi ek yaralanmaları hesaba katın. [[K7 s. 2468]]</p></article></div>
<ul><li>Açık hava yolu, oksijen ve gerektiğinde KPR önceliklidir. Akciğerden su boşaltmak için resüsitasyon geciktirilmez. [[K7 s. 2468]]</li><li>İlk yanıttan sonra akciğer hasarı, PEEP gereksinimi, bronkospazm ve elektrolit bozuklukları değerlendirilir. [[K7 s. 2468]]</li></ul>
${yb04aSekil('kurtarma','Dalış öyküsü ve hipotermi ilk müdahaleyi nasıl etkiler?')}
<ol class="iskelet"><li><b>Hava yolu, oksijen ve dolaşım.</b> Hedef ventilasyon, perfüzyon, oksijenlenme ve asit–baz dengesini hızla düzeltmektir. [[K7 s. 2468]] Açık ve güvenli hava yolu sağlayın, oksijen verin ve kardiyopulmoner resüsitasyonu başlatın. [[K7 s. 2468]] Akciğerden tuzlu su boşaltmaya çalışarak resüsitasyonu geciktirmeyin. [[K7 s. 2468]]</li>
<li><b>Boyun ve sıcaklık.</b> Dalış sonrası entübasyonda servikal omurgayı eksende sabitleyin. [[K7 s. 2468]] Soğuk sudan çıkarılan hastada yeniden ısıtma tamamlanmadan çabayı yararsız sayıp sonlandırmayın, uzun asfiksiden sonra bile tam iyileşme mümkündür. [[K7 s. 2468]]</li>
<li><b>İlk yanıt sonrası.</b> Sıklıkla pozitif basınçlı ventilasyon ve PEEP gerekir. [[K7 s. 2468]] Bronkospazmı bronkodilatörle tedavi edin, elektrolit bozukluklarını düzeltin ve gelişen akut akciğer hasarı veya ARDS’yi akciğer koruyucu yaklaşımla yönetin. [[K7 s. 2465]] [[K7 s. 2468]]</li></ol>
<p>Beyin hasarı su altında kalma süresi ve asfiksinin ağırlığıyla ilişkilidir. [[K7 s. 2468]] Uzamış asfiksiden sonra serebral ödem resüsitasyonu güçleştirebilir, ilk resüsitasyon başarılı olsa bile pek çok hastada akut akciğer hasarı ve ARDS gelişebilir. [[K7 s. 2468]]</p></section>

<section class="wrap blk ders-sec" id="yb04a-duman"><h2>Yangın sonrası normal ilk muayene ne kadar güven verir?</h2>
<p class="intro">Yangında dumana maruz kalma, aksi gösterilene kadar inhalasyon hasarı kabul edilir ve deride yanık bulunmayabilir. [[K7 s. 2468]]</p>
${yb04aSekil('duman','Hasarın yerine göre beklenen seyri seçin')}
<p>Duman inhalasyonu yangın ölümlerinin başlıca nedenidir ve benzer genişlikte yanığı olan hastalarda mortalite inhalasyon hasarı eşlik ettiğinde daha yüksektir. [[K7 s. 2468]] Kapalı alanda yanık, yangın sırasında bilinç kaybı veya yönelim bozukluğu şüpheyi artırır. [[K7 s. 2468]]</p>
<p>Hasarı hava yolunda ısı, toksik gaz maruziyeti ve alt hava yollarında karbon parçacıklarının biriktiği kimyasal yanık olarak düşünün. [[K7 s. 2469]] Yanıtı maruziyet süresi, yanan maddenin bileşimi ve önceden var olan akciğer hastalığı etkiler. [[K7 s. 2469]]</p>
<ul><li><b>Erken ipuçları.</b> İlk yakınmalar hafif olabilir, yüz ve ağız içinde yanık, burun kıllarında kavrulma, öksürük, isli balgam ve hışıltı aranır. [[K7 s. 2469]] Başvuruda grafi sıklıkla normaldir, arter kan gazı normal olabilir veya hafif hipoksemi ve CO ile ilişkili metabolik asidoz gösterebilir. [[K7 s. 2469]]</li>
<li><b>Bronkoskopi.</b> Üst hava yolu ve trakeobronşiyal ağaçta eritem, ödem, mukoza ülserleri ve karbon birikintilerinin görülmesi tanıyı doğrular. [[K7 s. 2469]] Entübe edilmemiş hastada yazarlar, ödem açıklığı tehdit ederse hemen entübe edebilmek için bronkoskop üzerine trakeal tüp geçirilmesini önerir. [[K7 s. 2470]]</li>
<li><b>Hava yolu kararı.</b> Belirgin termal hasarda erken elektif entübasyon önerilir. [[K7 s. 2457]] İlerleyen ses kısıklığı ve stridor tıkanmanın habercisidir, bu bulgular birlikteyse hemen entübasyon veya cerrahi hava yolu gerekir. [[K7 s. 2469–2471]] <a href="#/dersler/klinik/02c">Fleksibl entübasyon</a> · <a href="#/dersler/klinik/02d">Cerrahi hava yolu</a></li></ul>
${yb04aSekil('bronkoskop','Bronkoskopiye tüp hazır girin')}
<details><summary>İlk grafi normalken hangi bulguyu beklemezsiniz?</summary>
<p>Bronkoskopide görülen eritem ve karbon birikimi inhalasyon hasarını gösterebilir, fakat hava yolunu güvenceye alma kararında ilerleyen ses kısıklığı ve stridorun ayrı bir ağırlığı vardır. [[K7 s. 2469–2471]] İkisi birlikteyse acil entübasyon veya cerrahi hava yolu için grafide infiltrat gelişmesini beklemeyin. [[K7 s. 2469–2471]]</p>
<p>Başlangıçta hava yolu açık olan hastada bile süreyi izleyin: yanık için sıvı verilirken üst hava yolu ödemi ağırlaşabilir. [[K7 s. 2469]] Daha geç ortaya çıkan ağır hipoksemi ise alt hava yollarında mukozanın dökülmesi, tıkanma ve atelektaziyle ilişkili olabilir. [[K7 s. 2470]]</p></details>
<p>Büyük miktarda yanmış veya yanmakta olan parçacık, özellikle toksik dumanla birlikte solunduğunda mukozada kimyasal yanık yapabilir. [[K7 s. 2470]] Doğrudan hasar ödem, inflamasyon ve epitelin dökülmesine neden olur, siliyer aktivite kaybıyla mukus ve bakteri temizliği aksar. [[K7 s. 2469]] İnflamasyonun klinik karşılığı bronkore ve hışıltıdır. [[K7 s. 2470]]</p>
<p>Şanta bağlı ağır hipoksemide trakeal entübasyon, oksijen, bronkodilatör, pozitif basınçlı ventilasyon ve PEEP uygulanır. [[K7 s. 2471]] Bu endikasyonda kortikosteroid etkisizdir ve enfeksiyon sıklığını artırır. [[K7 s. 2471]]</p></section>

<section class="wrap blk ders-sec" id="yb04a-gazlar"><h2>Oksijen taşınamıyor mu, hücrede kullanılamıyor mu?</h2>
<p class="intro">Karbonmonoksit oksijen sunumunu azaltırken siyanür hücrenin ATP üretimini engeller, yangın dumanında her iki zehirlenme de sık görülür. [[K7 s. 2469–2470]]</p>
${yb04aSekil('gazlar','Toksik gazı seçip hasarın düzeyini bulun')}
<p>Sentetik malzemeler yandığında CO, hidrojen siyanür, hidrojen sülfür, hidrojen klorür, amonyak, klor, benzen ve aldehitler açığa çıkabilir. [[K7 s. 2469]] Hava yolundaki suyla tepkime sonucu hidroklorik, asetik, formik ve sülfürik asitler oluşabilir. [[K7 s. 2469]] Poliüretan içeren malzemelerin yandığı ortamda siyanür maruziyeti özellikle akla gelir. [[K7 s. 2470]]</p>
${yb04aSekil('co','Solunan gaz değiştiğinde COHb ne kadar sürede yarılanır?')}
<ul><li><b>Ölçüm.</b> Kitap kanda karboksihemoglobinin (COHb) %15’in üzerinde olmasını sık kullanılan zehirlenme tanımı olarak verir. [[K7 s. 2469]] Standart nabız oksimetresi COHb ile oksihemoglobini güvenilir biçimde ayıramaz, tanı için arteriyel ko-oksimetri gerekir. [[K7 s. 2471]]</li>
<li><b>Klinik.</b> Doku hipoksisi oksijen sunumundaki azalmadan doğar. [[K7 s. 2470]] Kitap %20–40’ı aşan COHb düzeyleriyle nörolojik bozulma, bulantı, yorgunluk, dezoryantasyon ve şok arasında ilişki bildirir. [[K7 s. 2470]] CO sitokrom c ve miyoglobine de bağlandığından daha düşük düzeyler de belirti verebilir. [[K7 s. 2470]]</li>
<li><b>Kompansasyon ve eliminasyon.</b> Kalp debisi artar ve periferik damarlar genişler. [[K7 s. 2470]] CO hemoglobinden yavaş ayrılır, oda havasında COHb yarı ömrü yaklaşık 5 saatken %100 oksijenle 72 dakikaya iner. [[K7 s. 2470]]</li>
<li><b>Tedavi.</b> CO veya siyanür zehirlenmesinde belirgin bilinç baskılanması ya da koma varsa gecikmeden entübasyon ve oksijenle ventilasyon gerekir. [[K7 s. 2471]] CO zehirlenmesinde %100 oksijene yanıt alınmazsa hiperbarik oksijen yararlı olabilir. [[K7 s. 2471]]</li></ul>
<aside class="note"><b>Atlas notu</b><p>Kitap CO bağlanınca kalan hem bölgelerinin oksijene afinitesinin azaldığını ve eğrinin sağa kaydığını söyler. [[K7 s. 2470]] Doğrusu, kalan bölgelerin oksijene afinitesinin artması ve eğrinin sola kaymasıdır. <a href="#/dersler/fizyoloji/08">Oksijen taşınması</a></p></aside>
<details><summary>Aynı yangında iki mekanizmayı nasıl ayırırsınız?</summary>
<p>COHb ölçümü, oksijen taşıyabilecek hemoglobinin kaybını değerlendirmeye yardım eder, ancak CO’nun etkisi hemoglobin bağlanmasıyla sınırlı değildir. [[K7 s. 2469–2470]] Miyoglobine ve sitokrom c’ye bağlanma, belirtilerin neden daha düşük COHb düzeylerinde de görülebileceğini açıklar. [[K7 s. 2470]]</p>
<p>Siyanürde ise hücre oksijeni enerji üretiminde kullanamaz. [[K7 s. 2470]] Laktik asidozla birlikte yüksek debi ve belirgin vazodilatasyon görüldüğünde, güvenilir siyanür ölçümünün çoğu kez hemen elde edilemeyeceğini hesaba katın. [[K7 s. 2470–2471]]</p></details>
<h3>Siyanür maruziyeti</h3>
<p>Güvenilir siyanür ölçümü hemen elde edilemediğinden tanı güçtür, kitap normal düzeyi &lt;0,1 mg/L olarak verir. [[K7 s. 2471]] Rodanaz enzimi siyanürü daha az toksik tiyosiyanata dönüştürür, tiyosiyanat böbrekten atılır. [[K7 s. 2471]]</p>
<details><summary>Kitapta aktarılan ağır siyanür toksisitesi rejimi</summary><ol>
<li>Yazarların tarif ettiği ilk basamak %3 sodyum nitrit çözeltisinden 300 mg’ın intravenöz yoldan 3–5 dakikada verilmesidir. [[K7 s. 2471]] Nitrit hemoglobini methemoglobine dönüştürür, methemoglobinin siyanüre afinitesi sitokrom oksidazdan yüksektir. [[K7 s. 2471]]</li>
<li>Ardından %25 sodyum tiyosülfat çözeltisinden 12,5 g intravenöz yoldan 1–2 dakikada verildiği bildirilir. [[K7 s. 2471]] Siyanomethemoglobinden yavaşça ayrılan siyanürü rodanaz tiyosiyanata çevirir. [[K7 s. 2471]]</li></ol></details>
<aside class="note"><b>Atlas notu</b><p>Kitap ağır siyanür zehirlenmesinde nitrit–tiyosülfat rejimini verir. [[K7 s. 2471]] Duman inhalasyonunda eşzamanlı CO maruziyeti olasıysa nitritin oluşturduğu methemoglobin oksijen taşınmasını daha da azaltabileceğinden hidroksokobalamin tercih edilir.</p></aside></section>

<section class="wrap blk ders-sec" id="yb04a-kalp"><h2>Akut miyokart enfarktüsünde tanıdan reperfüzyona</h2>
<p class="intro">Enfarktüsün yerini tıkanan damarın beslediği bölge, büyüklüğünü ise damar dağılımı ve kollateral dolaşımın varlığı belirler. [[K7 s. 2472]]</p>
${yb04aSekil('kalp','Koroner damar ile enfarktüs bölgesini eşleştirin')}
<p>Kitabın verdiği genel mortalite %25’tir, ölümlerin yarıdan fazlası başlangıçtan kısa süre sonra ve çoğunlukla ventriküler fibrilasyon gibi aritmilerle olur. [[K7 s. 2471]] Girişimsel kardiyolojideki ilerlemelerle hastane içi mortalitenin %10’un altına indiği bildirilir. [[K7 s. 2471]]</p>
<p>Tanı öykü, elektrokardiyografi ve kan troponin yüksekliğinin birlikte yorumuna dayanır. [[K7 s. 2471]] Perioperatif tanı güç olabilir ve büyük ölçüde troponin ölçümüne dayanabilir. [[K7 s. 2471]] ST yükselmeli enfarktüs (STEMI) ve ST yükselmesiz enfarktüs (NSTEMI) ayrımında, ikincisi çoğunlukla troponin başta olmak üzere biyobelirteç artışıyla tanınır. [[K7 s. 2471–2472]] <a href="#/dersler/klinik/03c">İskemik kalp hastalığında perioperatif değerlendirme</a></p>
<table class="tbl"><caption>Enfarktüsün klinik bağlama göre sınıflaması [[K7 s. 2472]]</caption><thead><tr><th scope="col">Tip</th><th scope="col">Klinik bağlam</th></tr></thead><tbody>
${YB04A_DALLAR.tip.map(([, , baglam, tip]) => '<tr><th scope="row">'+tip+'</th><td>'+baglam+' [[K7 s. 2472]]</td></tr>').join('')}
</tbody></table>
${yb04aSekil('tip','Plak rüptürü ve oksijen sunumunun azalması')}
<p>Çoğu enfarktüste birden çok koroner arterin kesit alanında %75’ten fazla daralma bulunur. [[K7 s. 2472]] İlk 24 saatte ölen hastada otopside saptanabilen tek kardiyak anormallik koroner ateroskleroz olabilir. [[K7 s. 2472]]</p>
<p>STEMI çoğunlukla tip 1’dir ve tam tıkanmanın distalinde gelişir. [[K7 s. 2472]] Tıkanma hemen her zaman darlık oluşturan aterom plağı üzerinde tromboza, daha seyrek koroner emboli veya ağır spazma bağlıdır. [[K7 s. 2472]] Kitap NSTEMI bağlamında, artmış talebe hipotansiyon veya intimal kanamaya bağlı azalmış perfüzyonun eklenmesini öne çıkarır, plak rüptürü ve trombozu da sayar. [[K7 s. 2472]]</p>
<div class="yb04a-kartlar"><article class="card"><h4>Sersemlemiş miyokart</h4><p>Kısa fakat ağır iskemiden sonra kasılma işlevi yavaş ve başlangıçta eksik dönebilir. [[K7 s. 2472]] İskemi giderildiğinde kontraktilite zamanla düzelebilir, ancak bu süreç enfarktüs sonrası ventrikül işlev bozukluğuna katkıda bulunur. [[K7 s. 2472]] Baypasta aort kros klempi sonrasında pompadan ayrılırken düşük debiyle karşılaşılabilir. [[K7 s. 2472]]</p></article>
<article class="card"><h4>Hibernasyondaki miyokart</h4><p>Ağır kronik iskemide enfarkte olmamış bir bölge ileri hipokinetik veya akinetik olabilir. [[K7 s. 2472–2473]] Pozitron emisyon tomografisinde canlı dokunun gösterilmesi veya kasılması azalmış bölgenin dobutamine yanıt vermesi tanıyı destekler. [[K7 s. 2473]]</p></article></div>
<h3>Hangi karar gecikmemeli?</h3>
<p>Nekroz genişledikçe prognoz kötüleşir, bu nedenle gelişmekte olan STEMI’de öncelik hızlı reperfüzyondur. [[K7 s. 2473]] Kitap hastanın önceden bildirdiği aksi yöndeki tedavi isteği gibi engeller yoksa tromboliz ve kateter laboratuvarında perkütan koroner girişimi reperfüzyon yöntemleri arasında sayar. [[K7 s. 2473]]</p>
<p>Merkezin olanakları, zamanlama ve anjiyografik anatomiye göre stent veya koroner baypas gerekebilir. [[K7 s. 2473]] NSTEMI yaklaşımı tanının zamanına ve ilerleme riskine bağlıdır. [[K7 s. 2473]] Oksijen arteriyel satürasyonu düşük hastalara ayrılır. [[K7 s. 2473]]</p>
<ul><li><b>İkincil korunma.</b> Kitap enfarktüs sonrası kontrendikasyon yoksa aspirin ve β-bloker, ayrıca ACE inhibitörü, statin ve sigaranın bırakılmasını vurgular. [[K7 s. 2473]]</li>
<li><b>Süren iskemi.</b> Tekrarlayan anjinada nitrat, anjina sürerse veya β-bloker kontrendikeyse kalsiyum kanal blokeri tarif edilir. [[K7 s. 2473]] Süren veya tekrarlayan anjina anjiyografi gereğine işaret eder. [[K7 s. 2473]]</li>
<li><b>Hemodinamik destek.</b> Dirençli iskemiyle birlikte hemodinamik bozulmada eskiden sık kullanılan intraaortik balon kontrpulsasyonunun sonuçları iyileştirdiğine ilişkin kanıt sınırlıdır. [[K7 s. 2473]]</li>
<li><b>Geçici kalp pili.</b> Mobitz tip II blok, tam kalp bloğu, yeni bifasiküler blok ve hipotansiyonla birlikte bradikardi enfarktüs sonrası geçici uyarım endikasyonlarıdır. [[K7 s. 2473]]</li></ul>
<details><summary>Kitabın enfarktüs sonrası ritim tedavisi örnekleri</summary>
<p>Yazarlar enfarktüs tedavisi için güncel ACC/AHA ve Avrupa Kardiyoloji Derneği kılavuzlarının, acil aritmiler için güncel ileri kardiyak yaşam desteği algoritmalarının izlenmesini önerir. [[K7 s. 2473]]</p>
<ul><li>Ventriküler taşikardide ilaç seçildiğinde verilen örnek amiodaronun 150 mg intravenöz bolus olarak 10 dakikada uygulanmasıdır. [[K7 s. 2473]] Nabızlı ventriküler taşikardide senkronize kardiyoversiyon kullanılabilir. [[K7 s. 2474]]</li>
<li>Kitap stabil dar kompleksli supraventriküler taşikardi için amiodaronu, ejeksiyon fraksiyonu korunmuş paroksismal supraventriküler taşikardi için kalsiyum kanal blokerini, β-blokeri veya doğru akım kardiyoversiyonunu sayar. [[K7 s. 2474]] Hemodinamik olarak kararsız, hipotansif hastada kardiyoversiyon önerir. [[K7 s. 2474]]</li>
<li>Ektopik veya multifokal atriyal taşikardide doğru akım kardiyoversiyonu önerilmez, kitap kalsiyum kanal blokeri, β-bloker veya amiodaronu sıralar. [[K7 s. 2474]] <a href="#/dersler/klinik/03d">Perioperatif aritmi yönetimi</a></li></ul></details></section>

<section class="wrap blk ders-sec" id="yb04a-bobrek"><h2>Azotemi saptandığında ilk ayrım</h2>
<p class="intro">Akut böbrek hasarının (ABH) ayırt edici bulgusu azotemidir ve sıklıkla oligüri eşlik eder. [[K7 s. 2474]]</p>
${yb04aSekil('bobrek','İşlev kaybı ve azotemiyi değerlendirin')}
<p>Azotemi prerenal, renal veya postrenal olabilir. [[K7 s. 2474]] Günlük idrar çıkışının 500 mL üzerinde olması böbrek işlevinin korunduğunu göstermez. [[K7 s. 2474]] Kreatinin veya kan üre azotundaki artışı tek başına yorumlamak güçtür, kreatinin klirensi de glomerüler filtrasyon hızını her zaman iyi yansıtmaz. [[K7 s. 2474]] <a href="#/dersler/fizyoloji/68">Renal filtrasyon ve geri emilim</a></p>
<p>Kitap evrelemede Acute Kidney Injury Network (AKIN) ölçütlerine gönderme yapar. [[K7 s. 2474]] Tanı paragrafında 48 saat veya daha kısa zamanda kreatininde &gt;%50 ya da mutlak 0,3 mg/dL artışı ve en az 6 saat idrar çıkışının &lt;0,5 mL/kg/saat olmasını birlikte sıralar. [[K7 s. 2457]] [[K7 s. 2474]]</p>
<aside class="note"><b>Atlas notu</b><p>Kitap kreatinin ve idrar çıkışı ölçütlerini “ve” ile birleştirir. [[K7 s. 2474]] AKIN tanısında kreatinin artışı (≥0,3 mg/dL veya başlangıca göre ≥%50) ya da oligüri ölçütlerinden birinin karşılanması yeterlidir.</p></aside>
<details><summary>İdrar miktarı tek başına hangi soruları yanıtsız bırakır?</summary>
<p>Günlük idrar hacmi, böbreğin süzme işlevini tek başına göstermez. [[K7 s. 2474]] Azotemiye oligüri sık eşlik etse de idrarı devam eden hastada işlev kaybı olasılığını yalnız bu gözlemle dışlayamazsınız. [[K7 s. 2474]]</p>
<p>İkinci soru azoteminin yeridir: perfüzyon veya üriner tıkanma sorunu var mı? [[K7 s. 2474]] Kan basıncı, damar içi hacim, kalp debisi ve idrar yolu açıklığı düzeltildiğinde işlevin hemen geri dönüp dönmediği, kitabın akut hasar tanımındaki ayrımı oluşturur. [[K7 s. 2474]]</p></details>
<p><a href="#/dersler/yogun/04b">Prerenal azotemiden başlayarak ayırıcı tanıya devam edin →</a></p></section>

<section class="wrap blk ders-sec" id="yb04a-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="yb04a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb04a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb04a-3"></div></div></section>
<section class="wrap blk ders-sec" id="yb04a-p2"><h2>Part II · SOE 4 · Yoğun bakım ve resüsitasyon</h2>
<article class="card"><h3>Kapalı alan yangını</h3><p>Kapalı alandaki yangından çıkarılan bir kişide yönelim bozukluğu ve isli balgam var, ilk akciğer grafisi normal. [[K7 s. 2468–2469]] İzlemde ses kısıklığına stridor ekleniyor. [[K7 s. 2469]]</p><p><b>Açılış sorusu.</b> Hangi bulgu beklemeye izin vermez? Hava yolunu güvenceye alırken eşzamanlı hangi iki zehirlenmeyi araştırırsınız?</p></article>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Normal ilk grafi inhalasyon hasarını dışlamaz, maruziyetin süresi, kapalı alan öyküsü ve bilinç değişikliğini sorgularım. [[K7 s. 2468–2469]]</li>
<li>Ses kısıklığı ile stridor birlikteyse hemen entübasyon veya cerrahi hava yolu gerekir, tanısal inceleme için beklemem. [[K7 s. 2470–2471]]</li>
<li>CO için arteriyel ko-oksimetri isterim, nabız oksimetresine güvenmem ve %100 oksijen veririm. [[K7 s. 2471]] Nörolojik bozukluğa laktik asidoz ve belirgin vazodilatasyon eşlik ediyorsa siyanürü de düşünürüm. [[K7 s. 2470]]</li>
<li>Bronkoskopide mukoza ve partikül birikimini değerlendiririm, takipte ağır şant hipoksemisi gelişirse pozitif basınçlı ventilasyon ve PEEP uygularım. [[K7 s. 2469]] [[K7 s. 2471]]</li></ol>
<p><b>Çizin / Anlatın.</b> Hava yolu ödemi, alt hava yolu tıkanması ve gecikmiş inflamatuvar akciğer hasarını üç ayrı satırda gösterin. Her birine zaman aralığını ve beklediğiniz bulguyu ekleyin.</p>
<h3>Ek sorular</h3><ul><li>Oda havasından %100 oksijene geçildiğinde COHb yarı ömrü nasıl değişir?</li><li>Henüz entübe edilmemiş bir hastada bronkoskopu nasıl hazırlarsınız?</li><li>ARDS gelişirse oksijenlenme düzelirken aşırı alveoler gerilmeyi nasıl önlersiniz?</li></ul></section>
<section class="wrap blk ders-sec" id="yb04a-ozet"><h2>Özet</h2><ul class="ozet">
<li>Ödem sonrasında ölçülen normal oklüzyon basıncı, olay anındaki hidrostatik basınç artışını dışlamaz. [[K7 s. 2462]]</li>
<li>ARDS’de düşük tidal hacimle ventilasyon ve plato basıncının izlenmesi aşırı gerilme riskini sınırlar. [[K7 s. 2465]]</li>
<li>Sudan çıkarılan hastada akciğeri boşaltmaya çalışmak resüsitasyonu geciktirmemelidir. [[K7 s. 2468]]</li>
<li>Yangın sonrası ses kısıklığı ve stridor acil hava yolu gerektirir, CO için tanısal ölçüm arteriyel ko-oksimetridir. [[K7 s. 2471]]</li>
<li>Akut STEMI’de öncelik hızlı reperfüzyondur, akut azotemide ise renal neden demeden önce prerenal ve postrenal nedenler dışlanır. [[K7 s. 2473–2474]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="04a"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/yogun/03">← Perioperatif ve yoğun bakımda beslenme</a><a href="#/dersler/yogun/04b">Sonraki: Azotemi ve akut böbrek hasarı →</a></nav></section>`,
};
