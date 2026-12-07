VERI.sorular = VERI.sorular || {};
VERI.sorular['kl14a-1'] = {
  no: 1, kok: 'Akut metabolik tabloları ayırın.', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1408–1409]]',
  onermeler: [
    {t:'Plazmada keton saptanması eşlik eden laktik asidozu dışlar.', d:false, n:'DKA veya açlık ketozuna laktik asidoz eşlik edebilir, bu nedenle laktat ölçülür. [[K7 s. 1408]]'},
    {t:'DKA tedavisinde insülin potasyumu hücre içine kaydırabilir.', d:true, n:'Başlangıçtaki toplam vücut açığına bu kayma eklenince kritik hipokalemi gelişebilir. [[K7 s. 1408]]'},
    {t:'Hiperozmolar komada bilinç değişikliği nöronların su kaybıyla ilişkili olabilir.', d:true, n:'Hiperozmolarite nöronları dehidrate eder ve nöbete de yol açabilir. [[K7 s. 1409]]'},
    {t:'Alkolik ketoasidoz belirgin hiperglisemi gerektirir.', d:false, n:'Yoğun alkol tüketimi ardından glukoz normal veya hafif yüksek olabilir. [[K7 s. 1408]]'},
    {t:'Genel anestezide hastanın hipoglisemiyi semptomlarıyla bildirmesi beklenir.', d:false, n:'Genel anestezi hipogliseminin bütün semptomlarını ve bulgularının çoğunu maskeler. [[K7 s. 1409]]'}
  ]
};
VERI.sorular['kl14a-2'] = {
  no:2, kok:'Ameliyat öncesi değerlendirme ve ilaçlar', kagit:'Paper B · Klinik', kaynak:'[[K7 s. 1410–1414]]',
  onermeler:[
    {t:'Ağrı öyküsü olmasa da EKG eski infarktüs bulguları gösterebilir.', d:true, n:'Diyabetik nöropati miyokart iskemisini sessiz kılabilir. [[K7 s. 1410]]'},
    {t:'Kardiyak otonom bulgu yoksa gastroparezi dışlanabilir.', d:false, n:'Gastrointestinal otonom tutulum kardiyak bulgu olmadan da görülebilir. [[K7 s. 1410]]'},
    {t:'Çene eklemi ve servikal omurga hareketleri birlikte değerlendirilmelidir.', d:true, n:'Doku proteinlerinin glikozilasyonu eklem hareketini kısıtlayarak entübasyonu güçleştirebilir. [[K7 s. 1411]]'},
    {t:'Planlı ameliyattan önce ertugliflozin için en az dört gün ara önerilir.', d:true, n:'Kitap ertugliflozin için en az dört gün, diğer üç SGLT2 inhibitörü için en az üç gün belirtir. [[K7 s. 1414]]'},
    {t:'Metformini yeniden başlatmak için yalnız oral alımın açılması yeterlidir.', d:false, n:'Böbrek ve karaciğer işlevleri de yeterli olmalıdır. [[K7 s. 1414]]'}
  ]
};
VERI.sorular['kl14a-3'] = {
  no:3, kok:'İnsülinin uygulanması ve izlemi', kagit:'Paper B · Klinik', kaynak:'[[K7 s. 1412–1415]]',
  onermeler:[
    {t:'Sepsiste insülin hızını kitabın yaklaşık formülünden güvenle belirleyebiliriz.', d:false, n:'Kitap yaklaşık dozları sepsis ve hipertermi gibi katabolik durumların dışında tanımlar. [[K7 s. 1413]]'},
    {t:'Deri perfüzyonu bozulursa subkütan insülinin emilimi öngörülemez hâle gelebilir.', d:true, n:'Subkütan ve intramüsküler uygulamanın emilimi doku kan akımına bağlıdır. [[K7 s. 1412–1413]]'},
    {t:'İntraoperatif insülin infüzyonunda saatlik glukoz ölçümü gerekebilir.', d:true, n:'Bireysel gereksinim ve cerrahi stres değiştiğinden sık ölçüm gerekir. [[K7 s. 1414–1415]]'},
    {t:'Pompanın bazal hızı açlıktaki insülin gereksinimini karşılar.', d:true, n:'Kısa günübirlik girişimde hasta pompasını bazal ayarda sürdürebilir. [[K7 s. 1415]]'},
    {t:'NPH kullanan hastada protamin sülfata ağır reaksiyon riski artar.', d:true, n:'Protamin içeren insülinlere maruziyet, protaminle anafilaktoid reaksiyon ve ölüm riskinde artışla ilişkilidir. [[K7 s. 1415]]'}
  ]
};

// Her seçim, şeklin içinde bir bulgu → mekanizma → sonuç yolunu açar.
// Aynı açıklamalar bileşen kurulmadan önce de okunabilir.
const KL14A_YOLLAR = {
  doku: [
    ['Karaciğer','Glukoz ve yapı taşları','Glikoliz ve sentez artar','Glikojen depolanır','Karaciğerde glikojen, protein, trigliserit, kolesterol ve çok düşük yoğunluklu lipoprotein (VLDL) sentezi artar. [[K7 s. 1406]] Glikoliz hızlanırken glikojen yıkımı, glukoneogenez ve ketogenez baskılanır. [[K7 s. 1406]]'],
    ['Kas','Glukoz ve amino asit alımı','Glikojen sentaz etkinliği artar','Protein ve glikojen sentezi','İnsülin kasa glukoz ve amino asit taşınmasını artırır, protein sentezini destekler. [[K7 s. 1406]] Glikojen sentazı etkinleştirir ve glikojen fosforilazı baskılar. [[K7 s. 1406]]'],
    ['Yağ dokusu','Lipoprotein lipaz artar','Yağ asitleri hücreye girer','Trigliserit depolanır','Lipoprotein lipaz yağ asitlerini yağ hücresinin alabileceği hâle getirir. [[K7 s. 1406]] Glukoz taşınması artınca trigliserit sentezi için daha çok α-gliserol fosfat sağlanır, hücre içi lipoliz baskılanır. [[K7 s. 1406]]']
  ],
  kriz: [
    ['Ketoasidoz','İnsülin etkinliği azalır','Yağ asitlerinden keton oluşur','Anyon açıklı metabolik asidoz','İnsülin etkisi azaldığında serbest yağ asitleri asetoasetat ve β-hidroksibütirata dönüşür. [[K7 s. 1408]] Organik asitlerin birikimi diyabetik ketoasidoza (DKA), metabolik asidozun solunumsal kompansasyonu ise takipneye yol açar. [[K7 s. 1408]]'],
    ['Hiperozmolar koma','Hiperglisemi ve diürez','Su kaybı ve hiperozmolarite','Nöronlarda dehidratasyon','Keton oluşumunu baskılayacak kadar insülin kalmış olabilir. [[K7 s. 1409]] Glukoza bağlı diürezle gelişen hiperozmolarite sıklıkla 360 mOsm/L’yi aşar, bilinç değişikliği ve nöbet görülebilir. [[K7 s. 1409]]'],
    ['Hipoglisemi','Gereksinime göre fazla insülin','Beyne glukoz sunumu azalır','Konfüzyon, nöbet veya koma','Karbonhidrat alımı ve egzersize göre insülinin mutlak veya göreli fazlalığı hipoglisemiye yol açar. [[K7 s. 1409]] Glukagon ve adrenalin salınsa bile karşı düzenleyici yanıt yetersiz kalabilir. [[K7 s. 1409]]']
  ],
  dka: [
    ['Hacim','Belirgin hipovolemi','İlk saat %0,9 NaCl: 1–2 L','Ardından 200–500 mL/saat','Erişkinde dehidratasyonu gidermek için birkaç litre izotonik sıvı gerekebilir. [[K7 s. 1408]] Tedavi hipovolemiyle birlikte hiperglisemiyi ve toplam vücut potasyum açığını hedefler. [[K7 s. 1408]]'],
    ['İnsülin','İntravenöz sürekli insülin','Başlangıç: 0,1 ünite/kg/saat','Glukozun düşüş hızını izle','Glukozun saatte en fazla 100 mg/dL veya %10 düşmesi hedeflenir. [[K7 s. 1408]] DKA’da insülin direnci görülebilir ve glukoz düşmüyorsa infüzyon hızını artırmak gerekebilir. [[K7 s. 1408]]'],
    ['Potasyum','Glukoz hücre içine girer','Potasyum da hücre içine geçer','Glukoz ve potasyumu sık ölç','İzotonik sıvı ve insülin infüzyonu sırasında potasyum açığı da karşılanır. [[K7 s. 1408]] Eksik replasman kritik hipokalemiye, aşırı replasman yaşamı tehdit eden hiperkalemiye yol açabilir. [[K7 s. 1408]]'],
    ['Dekstroz','Plazma glukozu 250 mg/dL','İnsülin sürerken %5 dekstroz ekle','Hücreye glukoz sunumu sürer','Glukoz 250 mg/dL’ye düşünce insülin infüzyonuna suda %5 dekstroz (D5W) eklemek hipoglisemi riskini azaltır. [[K7 s. 1408–1409]] İnsülinle birlikte sürekli glukoz sunumu hücre metabolizmasının normale dönmesini destekler. [[K7 s. 1409]]']
  ],
  risk: [
    ['Dolaşım','İntravasküler hacim değişikliği','Taşikardi ve damar yanıtı yetersiz','İndüksiyon sonrası hipotansiyon','Otonom nöropati, hacim değiştiğinde kalp hızının ve periferik direncin artmasını sınırlayabilir. [[K7 s. 1410]] Sonuç kardiyovasküler instabilite, hatta ani kardiyak ölüm olabilir. [[K7 s. 1404]]'],
    ['Mide','Gastrointestinal otonom tutulum','Mide boşalması gecikir','Erken doyma öyküsünü sorgula','Diyabetik gastroparezi kardiyak otonom bulgu olmadan da görülebilir. [[K7 s. 1410]] Kardiyak otonom bulguları olan obez diyabetlilerde partikülsüz antasit ve metoklopramid ile premedikasyon sık kullanılır. [[K7 s. 1410]]'],
    ['Hava yolu','Kronik hiperglisemi','Doku proteinleri glikozillenir','Çene ve boyun hareketini incele','Eklem hareketindeki kısıtlılık beklenmedik zor entübasyona yol açabilir. [[K7 s. 1411]] Tip 1 diyabetlilerde zor entübasyon sıklığı %30’a kadar bildirilmiştir. [[K7 s. 1404]]']
  ],
  ilac: [
    ['Metformin','Planlı cerrahi','Sıklıkla 24–48 saat önce kesilir','Oral alım ve organ işlevleri','Metformin ve sülfonilürelerin yarı ömürleri uzundur. [[K7 s. 1404]] Oral alım dönünce metforminin yeniden başlanabilmesi için böbrek ve karaciğer işlevleri de yeterli olmalıdır. [[K7 s. 1414]]'],
    ['Üç gliflozin','Kanagliflozin • dapagliflozin','veya empagliflozin','En az 3 gün önce kes','Ameliyatın yol açtığı sıvı ve hormon değişiklikleri SGLT2 inhibitörü alan tip 2 diyabetlilerde DKA riskini artırır. [[K7 s. 1414]] Glukoz normal düzeydeyken de ketoasidoz gelişebilir. [[K7 s. 1414]]'],
    ['Ertugliflozin','Planlı cerrahi','En az 4 gün önce kes','Oral alım normale dönünce başla','İlaç kesildiği andan ameliyat sonrası olağan oral alım yeniden sağlanana kadar glukoz başka yöntemlerle kontrol edilir. [[K7 s. 1414]] Bu geçiş planı diğer üç SGLT2 inhibitörü için de geçerlidir. [[K7 s. 1414]]']
  ],
  yol: [
    ['Enjeksiyon','Sabah glukozunu ölç','Damar yolu açıkken yarım NPH','Glukoza göre IV regüler bolus','Geleneksel yöntemde sabah orta etkili insülinin yarısı verilir. [[K7 s. 1412]] Ameliyat sırasında deri ve kas kan akımı değişebildiğinden subkütan veya intramüsküler emilimi öngörmek güçtür. [[K7 s. 1412]]'],
    ['İnfüzyon','Olağan ameliyat öncesi doz yerine','Sürekli IV regüler insülin','Ölçümlere göre hızı ayarla','Kısa işlemler dışında yazarlar sürekli infüzyonu tercih eder. [[K7 s. 1413]] Özellikle deri ve kas perfüzyonu kötüyken bu yol verilen insülin miktarını daha hassas denetlemeyi sağlar. [[K7 s. 1413]]'],
    ['Kişisel pompa','Tip 1 diyabet ve açlık','Kısa günübirlik işlem: bazal hız','Büyük yatarak girişim: IV insülin','Bazal hız açlıkta gereken insülin miktarını karşılar. [[K7 s. 1415]] Kısa günübirlik cerrahide bazal ayar sürdürülebilir, daha kapsamlı yatarak girişimlerde pompa genellikle durdurulup IV insülin ve aralıklı ölçüme geçilir. [[K7 s. 1415]]']
  ]
};
// Aralıklar dakika cinsinden çizilir. Açıklamalar tablonun özgün birimlerini korur.
const KL14A_ZAMAN = [
  {ad:'Lispro', aralik:[[10,20],[30,90],[240,360]], metin:'Lispro için başlangıç 10–20 dakika, tepe 30–90 dakika, toplam süre 4–6 saattir. [[K7 s. 1416]]'},
  {ad:'Regüler', aralik:[[15,30],[60,180],[300,420]], metin:'Regüler insülinin 15–30 dakikalık başlangıç aralığını 1–3 saatteki tepe izler ve toplam süre 5–7 saattir. [[K7 s. 1416]]'},
  {ad:'NPH', aralik:[[120,240],[480,600],[1080,1440]], metin:'Tabloda NPH için 2–4 saatte başlangıç, 8–10 saatte tepe ve 18–24 saatlik toplam süre yer alır. [[K7 s. 1416]] Metin, kimi hastalarda bu son sınırın aşılabildiğini belirtir. [[K7 s. 1415]]'}
];
const kl14aSekil = (ad, baslik, foot = '', liste = true) => `<div class="viz kl14a-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl14a_${ad}">${liste ? (ad === 'zaman' ? KL14A_ZAMAN.map(z=>[z.ad,'','','',z.metin]) : KL14A_YOLLAR[ad] || []).map(([etiket,,,,metin]) => '<p><b>'+etiket+'</b> · '+metin+'</p>').join('') : ''}</div><p class="viz-cap" aria-live="polite"></p>${foot ? '<p class="viz-foot">'+foot+'</p>' : ''}</div>`;
const KL14A_NAV = [['tani','Tanı ve insülin'],['kriz','Üç akut tablo'],['dka','DKA tedavisi'],['risk','Preoperatif değerlendirme'],['ilac','Oral ilaçlar'],['yol','İnsülin planı'],['izlem','Ölçüm ve derlenme'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];
SAYFALAR['dersler/klinik/14a'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 14 · Ders 14a', baslik:'Diyabetes mellitus: perioperatif glisemik yönetim',
  lede:'Ameliyat sabahı hastanın glukozunu ölçtünüz. Bu değer hangi insülin planıyla anlam kazanır? Anestezi altında hipoglisemiyi nasıl fark edersiniz?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL14A_NAV.map(([id,ad],i)=>'<button type="button" data-scroll="kl14a-'+id+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl14a-tani"><h2>İnsülin eksikliğinden diyabet tanısına</h2>
<p class="intro">İnsülinin mutlak ya da göreli eksikliği veya dokuların insüline yetersiz yanıtı, diyabette hiperglisemi ve glukozüriye yol açar. [[K7 s. 1407]]</p>
${kl14aSekil('doku','İnsülin hedef hücrede ne değiştirir?','Şematik hücre çizimi; etkiler K7 Tablo 35–1’e göre. [[K7 s. 1405–1406]]')}
<p>Erişkin pankreasının β hücreleri günde yaklaşık 50 ünite insülin salgılar ve salgı hızını başlıca plazma glukozu belirler. [[K7 s. 1405]] İnsülin kas ve yağ hücrelerine glukozla birlikte potasyum girişini kolaylaştırır. [[K7 s. 1405]]</p>
<p>İnsülin glikojen, protein ve yağ asidi sentezini destekler, protein yıkımını azaltır. [[K7 s. 1405]] Anabolizma kilo alımını desteklerken insülin eksikliğinde katabolizma, negatif azot dengesi ve kilo kaybı görülür. [[K7 s. 1406]] <a href="#/dersler/fizyoloji/77">Endokrin fizyolojisinde insülin ve glukagon</a></p>
<h3>Hangi ölçümü okuyorsunuz?</h3>
<ul><li><b>Açlık plazma glukozu.</b> K7 metninde tanı değeri &gt;126 mg/dL olarak ifade edilir, tanı tablosunda eşik 126 mg/dL (7,0 mmol/L) olarak gösterilir. [[K7 s. 1407]]</li>
<li><b>Diğer ölçütler.</b> Glukoz tolerans testinde tablonun verdiği değer 200 mg/dL (11,1 mmol/L), glike hemoglobin (HbA1c) için metindeki eşik ≥%6,5’tir. [[K7 s. 1407]]</li>
<li><b>Örnek ve gösterilen sonuç.</b> Tam kanda glukoz plazmadakinden %12–15 daha düşüktür, ancak yeni ölçüm cihazları tam kan örneğinden plazma eşdeğerini hesaplayıp gösterir. [[K7 s. 1407]]</li></ul>
<h3>Klinik sınıflama</h3><ul>
<li><b>Tip 1.</b> İmmün aracılı veya idiyopatik nedenlerle endojen insülin mutlak olarak eksiktir ve hastanın insüline gereksinimi vardır. [[K7 s. 1407]]</li>
<li><b>Tip 2.</b> İnsüline göreli duyarsızlık çocuklukta veya erişkinlikte ortaya çıkabilir. [[K7 s. 1407]] Cerrahiye gelen pek çok hasta tip 2 diyabeti olduğunu bilmeyebilir. [[K7 s. 1410]]</li>
<li><b>Gestasyonel diyabet.</b> Gebelikte başlar ve doğum sonrasında düzelebilir ya da sürebilir. [[K7 s. 1407]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl14a-kriz"><h2>Glukoz değiştiğinde hangi akut tablo gelişir?</h2>
<p class="intro">Diyabet ve tedavisi üç yaşamı tehdit eden tabloyla ilişkilidir, ayrıca diyabet sepsis gibi başka akut hastalıkların tedavisini güçleştirebilir. [[K7 s. 1408]]</p>
${kl14aSekil('kriz','Mekanizmadan klinik bulguya','Şematik; eşikler kitaptan: ağır asidoz pH &lt;7,1, ozmolarite sıklıkla &gt;360 mOsm/L, önemli hipoglisemi &lt;50 mg/dL. [[K7 s. 1409]]')}
<h3>Keton, laktat ve öykü birlikte değerlendirilir</h3><ul>
<li><b>Diyabetik ketoasidoz.</b> Tip 1 diyabet ilk kez DKA ile ortaya çıkabilir veya iyi kontrollü bir hastada enfeksiyon DKA’yı tetikleyebilir. [[K7 s. 1408]] Nadiren hastanın fenotipi tip 2 diyabeti düşündürür. [[K7 s. 1408]] Takipneye karın ağrısı, bulantı, kusma ve bilinç değişikliği eşlik edebilir. [[K7 s. 1408]]</li>
<li><b>Laktik asidoz.</b> K7, izole laktik asidozu plazma laktatının &gt;6 mmol/L olması ve plazma ile idrarda keton bulunmamasıyla tarif eder. [[K7 s. 1408]] DKA ve açlık ketozu laktik asidozla birlikte bulunabileceğinden keton saptansa da laktat ölçmek gerekir. [[K7 s. 1408]]</li>
<li><b>Alkolik ketoasidoz.</b> Diyabeti olmayan bir kişide yoğun alkol tüketiminden sonra glukoz normal veya hafif yüksek olabilir. [[K7 s. 1408]] DKA ile karşılaştırıldığında β-hidroksibütiratın asetoasetata göre artışı orantısız olabilir. [[K7 s. 1408]]</li></ul>
<h3>Hiperozmolar nonketotik koma</h3>
<p>Ketoasidozun eşlik etmediği bu tabloda sıvı kaybı böbrek yetmezliğine, laktik asidoza ve yaygın damar içi pıhtılaşmaya kadar ilerleyebilir. [[K7 s. 1409]] Ciddi hiperglisemi yalancı (faktisyöz) hiponatremiye yol açar: plazma glukozunun her 100 mg/dL artışına ölçülen sodyumda 1,6 mEq/L düşüş karşılık gelir. [[K7 s. 1409]] Tedavide izotonik salinle hacim replasmanı, küçük dozlarda insülin ve potasyum desteği kullanılır. [[K7 s. 1409]]</p>
${kl14aSekil('sodyum','Glukoz artarken ölçülen sodyum ne kadar düşer?','Doğru: plazma glukozundaki her 100 mg/dL artış için 1,6 mEq/L düşüş. [[K7 s. 1409]]')}
<p>Yatay eksende plazma glukozunun başlangıca göre ne kadar arttığını, düşey eksende sodyumun kaç mEq/L düştüğünü okuyun. [[K7 s. 1409]] Örneğin glukoz artışı 200 mg/dL olduğunda sodyumun ölçülen değeri yaklaşık 3,2 mEq/L azalır. [[K7 s. 1409]] Böylece hiperglisemiye eşlik eden düşük sodyum değeriyle aynı anda gelişen belirgin su kaybını birlikte yorumlayabilirsiniz. [[K7 s. 1409]]</p>
<h3>Hipoglisemi neden anestezide gözden kaçar?</h3>
<ul><li><b>Beyin.</b> Enerji için glukoza bağımlı olduğundan hipoglisemik hasara en duyarlı organdır. [[K7 s. 1409]] Tedavisiz anksiyete, sersemlik, baş ağrısı ve konfüzyon nöbete ve komaya ilerleyebilir. [[K7 s. 1409]]</li>
<li><b>Adrenerjik yanıt.</b> Adrenalin salınımı terleme, taşikardi ve sinirliliğe neden olur, ancak genel anestezi semptomların tamamını ve bulguların çoğunu maskeler. [[K7 s. 1409]]</li>
<li><b>Eşik ve uygulama yolu.</b> Normalin alt sınırı kesin olmamakla birlikte kitap &lt;50 mg/dL plazma glukozunu klinik açıdan önemli hipoglisemi olarak tanımlar. [[K7 s. 1409]] Uyanık hastada glukoz veya sükroz içeren tablet ya da sıvı, anestezi altındaki veya kritik hastada intravenöz (IV) %50 glukoz kullanılır. [[K7 s. 1409]] Bu çözeltinin her 1 mL’si 70 kg’lık hastada kan glukozunu yaklaşık 2 mg/dL yükseltir. [[K7 s. 1409]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl14a-dka"><h2>DKA tedavisinde sıvı, insülin ve potasyum</h2>
<p class="intro">DKA’da yalnız glukozu düşürmek hipovolemiyi ve toplam vücut potasyum açığını gidermez. [[K7 s. 1408]]</p>
<ul>${KL14A_YOLLAR.dka.map(([etiket,,,,metin]) => '<li><b>'+etiket+'.</b> '+metin+'</li>').join('')}</ul>
${kl14aSekil('dka','Glukoz hangi hızla düşürülür, dekstroz ne zaman eklenir?','Eğri biçimi şematik; hız sınırları, sıvı ve insülin dozları ve 250 mg/dL eşiği kitaptan. [[K7 s. 1408–1409]]',false)}
<p>Glukoz düşmeye başladığında hem düşüş hızını hem de potasyumun hücre içine geçişini izleyin. [[K7 s. 1408]] Sıvı replasmanı ve plazma glukozunun normale dönmesiyle asidoz da düzelir, pH &lt;7,1 olan ağır asidozda bile bikarbonat nadiren gerekir. [[K7 s. 1409]]</p></section>

<section class="wrap blk ders-sec" id="kl14a-risk"><h2>Ameliyat öncesinde hangi organ hasarı planı değiştirir?</h2>
<p class="intro">Perioperatif morbidite, diyabetin ameliyattan önce oluşturduğu hedef organ hasarıyla ilişkilidir. [[K7 s. 1410]]</p>
${kl14aSekil('risk','Dolaşım, mide veya hava yolu için riski izleyin','Şematik; derin solukta kalp hızı farkı eşiği (&gt;10 atım/dk) ve zor entübasyon sıklığı (%30’a kadar) kitaptan. [[K7 s. 1404]] [[K7 s. 1411]]')}
${kl14aSekil('risk_res','Diyabetlide boyun ekstansiyonu ve ağız açıklığı kısıtlılığı','Yan profil şematiktir; eklem hareket kısıtlılığı tip 1 diyabette %30’a varan zor entübasyon riskiyle ilişkilidir. [[K7 s. 1404]] [[K7 s. 1411]]',false)}
<p>Yüksek HbA1c uzun dönem glukoz kontrolünün yetersizliğini gösterir. [[K7 s. 1410]] Bu hastalarda ameliyat günü hiperglisemi, komplikasyonlar, olumsuz sonuçlar ve artmış bakım maliyeti daha olasıdır. [[K7 s. 1410]]</p>
<ul><li><b>Kalp ve damarlar.</b> Hipertansiyon, koroner arter hastalığı, periferik ve serebral damar hastalıkları uzun dönem komplikasyonlar arasındadır. [[K7 s. 1407]] Preoperatif EKG’de ST segmenti ve T dalgası anormallikleri daha sıktır ve öykü sessiz olsa bile iskemi ya da geçirilmiş infarktüs saptanabilir. [[K7 s. 1410]] Diyabet tek başına rutin akciğer grafisi gerektirmez. [[K7 s. 1410]]</li>
<li><b>Böbrek ve retina.</b> Retinopati ve böbrek hastalığı kronik komplikasyonlardır. [[K7 s. 1407]] Böbrek tutulumunun erken bulgusu proteinüri, daha geç bulgusu serum kreatinininde yükselmedir. [[K7 s. 1411]] Kitaba göre bu ölçütlerle tip 1 diyabetlilerin çoğunda 30 yaşına gelindiğinde böbrek hastalığına ilişkin bulgu vardır. [[K7 s. 1411]]</li>
<li><b>Sinir sistemi.</b> Nöropati periferik veya otonom olabilir. [[K7 s. 1407]] Hipertansiyonun eşlik ettiği diyabette otonom nöropati olasılığı %50’dir. [[K7 s. 1410]] İleri yaş, diyabetin 10 yıldan uzun sürmesi, koroner hastalık veya β-adrenerjik blokaj refleks bozukluğunu artırabilir. [[K7 s. 1410]]</li></ul>
<details class="card"><summary>Bölüm açılışındaki diğer endokrin uyarılar</summary>
<ul><li>Yeterince tedavi edilmemiş hipertiroidide kronik hipovolemi indüksiyonla abartılı hipotansiyona yol açabilir. [[K7 s. 1404]] Klinik hipotiroidide düşük kalp debisi, künt barorefleks ve azalmış intravasküler hacim anesteziklerin hipotansif etkisine duyarlılığı artırır. [[K7 s. 1404]] <a href="#/dersler/klinik/14b">Tiroit ve paratiroit hastalıkları</a></li>
<li>Glukokortikoid eksikliğinde perioperatif steroid replasmanı yeterli olmalıdır. [[K7 s. 1405]] Feokromositomada efedrin, hipoventilasyon veya bolus ketamin katekolamin salınımını artırabilir, halotan katekolaminlerin aritmojenik etkisini güçlendirebilir. [[K7 s. 1405]] Yüksek doz atrakuryum veya morfin sülfatın histamin salıcı etkisi de hipertansiyonu tetikleyebileceğinden bu etkenlerden kaçınılması önerilir. [[K7 s. 1405]]</li>
<li>Obezitede çene ve atlanto-oksipital eklemlerde hareketin azalması, üst hava yolunun daralması ve mandibula ile sternal yağ yastıkları arasındaki mesafenin kısalması entübasyonu güçleştirebilir. [[K7 s. 1405]] Karsinoid sendromda tümörden vazoaktif madde salınımını uyaran cerrahi ve anestezik etkenlerden kaçınılır. [[K7 s. 1405]] <a href="#/dersler/klinik/14c">Adrenal hastalıklar, morbid obezite ve karsinoid</a></li></ul></details>
<h3>Otonom nöropatinin yatak başı ipuçları</h3>
<ul><li><b>Öykü ve muayene.</b> Hipertansiyon, ortostatik hipotansiyon, istirahat taşikardisi ve ağrısız miyokart iskemisi kardiyovasküler bulgulardır. [[K7 s. 1410]]</li>
<li><b>Kalp hızının yanıtı.</b> Atropin ve propranolole kalp hızı yanıtı azalmış olabilir, kalp hızı değişkenliği kaybolabilir. [[K7 s. 1410]] Dakikada altı istemli derin solukla normal değişkenlik &gt;10 atım/dk olmalıdır. [[K7 s. 1411]]</li>
<li><b>Kalp dışı belirtiler.</b> Erken doyma, nörojen mesane, terleyememe ve erektil işlev bozukluğunu sorgulayın. [[K7 s. 1411]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl14a-ilac"><h2>Oral antidiyabetiklere ne zaman ara verilir?</h2>
<p class="intro">K7 oral ajanların ameliyat gününe dek sürdürülebileceğini belirtir, ancak ilaca özgü kesme ve yeniden başlama zamanlarını ayrıca tanımlar. [[K7 s. 1414]]</p>
${kl14aSekil('ilac','İlacı seçerek ameliyat öncesi arayı bulun','Kesme süreleri kitaptan; yeniden başlama günü oral alıma göre hastadan hastaya değişir. [[K7 s. 1414]]')}
<p>Birçok klinisyen sülfonilüreleri de metformin gibi ameliyattan 24–48 saat önce keser ve oral alım başlayınca yeniden verir. [[K7 s. 1414]] Böbrek yetmezliğinde normalde kısa etkili oral ajanların etkisi uzayabilir. [[K7 s. 1414]] <a href="#/dersler/farmakoloji/25b">Oral antidiyabetiklerin farmakolojisi</a></p>
<p>Ameliyatla karşı düzenleyici hormonlar, tümör nekroz faktörü ve interlökinler gibi inflamatuvar aracılar artar. [[K7 s. 1414]] Buna bağlı stres hiperglisemisi insülin gereksinimini artırır ve oral ajan alan birçok hastada ameliyat sırasında ve sonrasında insülin gerekir. [[K7 s. 1414]]</p>
<p>Tip 2 diyabetliler küçük ve kısa işlemleri genellikle dışarıdan insülin almadan tolere edebilir. [[K7 s. 1414]] Buna karşılık diyabeti olmadığı düşünülen hastada kritik hastalık sırasında belirgin hiperglisemi gelişebilir ve bir süre insülin gerekebilir. [[K7 s. 1414]]</p></section>

<section class="wrap blk ders-sec" id="kl14a-yol"><h2>İnsülin planı cerrahinin kapsamına göre nasıl değişir?</h2>
<p class="intro">Ameliyat sırasında amaç hipoglisemiden kaçınarak glukozu 180 mg/dL veya altında tutmaktır, K7 makul idame aralığını &gt;85 ve &lt;180 mg/dL olarak verir. [[K7 s. 1411–1413]]</p>
${kl14aSekil('yol','Enjeksiyon, infüzyon ve kişisel pompa','Şematik doku kesiti; derişim ve hızlar kitaptan. [[K7 s. 1412–1415]]')}
${kl14aSekil('yol_res','İnsülin ve dekstroz için ayrılmış infüzyon hattı','Ayrılmış insülin–dekstroz hattı başka ilaç veya sıvıların hızını istemeden değiştirmesini önler. [[K7 s. 1413]]',false)}
<div class="card"><h3>Kitabın sabah dozu örneği</h3>
<p>Hasta her sabah 30 ünite orta etkili nötral protamin Hagedorn (NPH) ve 10 ünite kısa etkili regüler insülin veya lispro kullanmaktadır. [[K7 s. 1412]] Geleneksel şemada önce damar yolu açılır ve sabah glukozu ölçülür. [[K7 s. 1412]] Değer ≥150 mg/dL ise ameliyat öncesi 15 ünite NPH subkütan uygulanır ve %5 dekstroz 1,5 mL/kg/saat hızda verilir. [[K7 s. 1412]]</p>
<p>Yazarlar etkinliğini yetersiz buldukları bu yöntemi önermemektedir. [[K7 s. 1412]] Şemanın ameliyat sırası ve sonrası basamaklarında ölçülen glukoza göre regüler insülin bolusları kullanılır. [[K7 s. 1412–1413]] Ameliyatta &gt;180 mg/dL için IV regüler insülin verilebilir, erişkinde 1 ünite genellikle plazma glukozunu 25–30 mg/dL düşürür. [[K7 s. 1412]]</p></div>
<details class="card"><summary>Sabah dozu örneğini çözün: Hangi dozu ikiye bölersiniz?</summary>
<p>Önce preparatları ayırın: kitapta yarıya indirilen, etkisi orta süreli olan sabah NPH dozudur. [[K7 s. 1412]] Kısa etkili 10 üniteyi bu hesaba katarsanız, örnekte verilen 15 ünite NPH sonucuna ulaşamazsınız. [[K7 s. 1412]] Bu uygulamada dekstroz hızının birimi mL/kg/saat, subkütan NPH dozunun birimi ise ünitedir. [[K7 s. 1412]]</p>
<p>Sabah glukozu insülinden önce ölçülür ve damar yolunun önceden açılması hipoglisemi riskini azaltmaya yönelik önlemlerden biridir. [[K7 s. 1412]] Ameliyat uzadığında o sabah enjekte edilen NPH’nin ne kadarının emildiğini doku perfüzyonundaki değişiklikler belirsiz kılabilir. [[K7 s. 1412–1413]]</p></details>
<h3>Sürekli infüzyonun kurulması</h3><ol>
<li><b>Çözelti ve hız.</b> Regüler insülin izotonik saline 1 ünite/mL olacak biçimde eklenebilir, başlangıç hızı 0,1 ünite/kg/saat veya daha düşüktür. [[K7 s. 1413]] K7 tablosunda eşlik eden D5W hızı 1 mL/kg/saat olup sürekli infüzyon yaklaşımı ameliyat sırasında ve sonrasında da sürer. [[K7 s. 1413]]</li>
<li><b>Yaklaşık hesap.</b> Saatte regüler insülin miktarı (ünite/saat) ≈ plazma glukozu (mg/dL) / 150. [[K7 s. 1413]] Bireysel gereksinim çok değişir, bu yüzden hesap yalnız kaba bir başlangıç tahminidir ve ölçümlerle ayarlanır. [[K7 s. 1413–1414]] Bu yaklaşık dozlar sepsis ve hipertermi gibi katabolik durumlar için geçerli değildir. [[K7 s. 1413]]</li>
<li><b>Hat ve ek dekstroz.</b> Dekstroz ve insüline ayrılmış damar yolu, başka sıvı veya ilaçların infüzyon hızını istemeden değiştirmesini önler. [[K7 s. 1413]] Bu rejimde glukoz &lt;100 mg/dL olduğunda ek dekstroz verilebilir. [[K7 s. 1413]]</li>
<li><b>Potasyum ve izlem.</b> İnsülin potasyumu hücre içine kaydırdığı için idame sıvısının litresine örneğin 20 mEq KCl eklenmesi yararlı olabilir. [[K7 s. 1414]] İntraoperatif insülin infüzyonunda saatlik glukoz ölçümü gerekebilir. [[K7 s. 1414]]</li></ol>
<div class="note plain"><b>Atlas notu.</b> Kitap bazal pompa uygulamasında regüler insülin yanında glarjini de anar. [[K7 s. 1415]] Doğrusu, insülin glarjin pompayla uygulanmaz.</div>
<details class="card"><summary>İnfüzyon hesabında birimler nasıl okunur?</summary>
<p>Kitabın denkleminde paya plazma glukozunun mg/dL cinsinden sayısal değerini yazın, sonucu saatte ünite olarak okuyun. [[K7 s. 1413]] Örneğin 180 mg/dL için hesap 180 / 150 = 1,2 ünite/saat verir. [[K7 s. 1413]] Çözelti 1 ünite/mL hazırlanmışsa bu miktar 1,2 mL/saat insülin çözeltisine karşılık gelir. [[K7 s. 1413]]</p>
<p>Bu sonucun birimini ağırlığa göre verilen başlangıç hızından ayırın: 0,1 ünite/kg/saat hesabında hastanın ağırlığı da kullanılır. [[K7 s. 1413]] Ayrı verilen %5 dekstrozun hacim hızı ise sürekli infüzyon şemasında yine kilogram başına belirtilmiştir. [[K7 s. 1413]] Sonraki glukoz ölçümü değiştiğinde insülin hızı yeniden değerlendirilir. [[K7 s. 1413–1414]]</p></details>
<h3>Hedef aralığının iki ucu</h3>
<ul><li><b>Sıkı kontrol.</b> Cerrahi veya kritik hastalıkta &lt;150 mg/dL hedefleyen sıkı kontrol, kritik erişkinlerde ve çocuklarda daha gevşek kontrole kıyasla daha kötü sonuçlarla ilişkilendirilmiştir. [[K7 s. 1411]] Beynin glukoza bağımlılığı nedeniyle hipoglisemiden kaçınmak gerekir. [[K7 s. 1411]]</li>
<li><b>Yüksek glukoz.</b> Glukozun &gt;180 mg/dL seyretmesi de risk taşır, hiperglisemi hiperozmolarite, enfeksiyon, kötü yara iyileşmesi ve artmış mortalite ile ilişkilidir. [[K7 s. 1411]] Ciddi hiperglisemi serebral iskemi sonrası nörolojik sonucu, kalp cerrahisi veya akut miyokart infarktüsü sonrası klinik sonucu kötüleştirebilir. [[K7 s. 1411]]</li>
<li><b>Özel durumlar.</b> Kardiyopulmoner baypasta glukozu &lt;180 mg/dL tutmak enfeksiyöz komplikasyonları azaltır, diyabetli gebede glukoz kontrolü fetal sonuçları iyileştirir. [[K7 s. 1411]]</li>
<li><b>Bakım kalitesi.</b> Perioperatif glukoz yönetimi anestezi bakımının kalite ölçütü olarak kullanıldığından protokolün kurumsal ve ulusal beklentilerle uyumu gözetilir. [[K7 s. 1411]] Hiperglisemik diyabetlide enfeksiyona yatkınlık artar, aseptik teknik ve titiz yara bakımı özellikle önemlidir. [[K7 s. 1407]] [[K7 s. 1411–1412]]</li></ul>
<h3>Üç glukoz değeri, üç ayrı karar</h3>
<ul><li><b>250 mg/dL’ye düşüş.</b> Bu değer DKA tedavisinde insülin sürerken dekstroz ekleme zamanını belirtir, çünkü hücre metabolizmasının toparlanması için insülinle birlikte glukoz sunumu da sürmelidir. [[K7 s. 1408–1409]]</li>
<li><b>100 mg/dL’nin altı.</b> Ameliyatta sürekli regüler insülin alan hastada ek dekstroz düşünülebilecek düzeydir ve kitabın verdiği idame hedefiyle birlikte yorumlanır. [[K7 s. 1413]]</li>
<li><b>50 mg/dL’nin altı.</b> K7 bu değeri klinik açıdan önemli hipoglisemi için verir ve anestezi altındaki hastada semptomlar maskelendiği için tanıyı ölçümle koymak gerekir. [[K7 s. 1409]]</li></ul>
<p><b>Protaminle heparin antagonizması.</b> Diyabetli hastalarda heparin ve ardından protamin gerektiren kalp ve damar ameliyatları daha sık yapılır. [[K7 s. 1415]] NPH veya protamin içeren başka insülinleri kullananlarda protamin sülfata bağlı anafilaktoid reaksiyon ve ölüm riski artmıştır. [[K7 s. 1415]] Yazarlar immünolojik gerekçeler ve kendi klinik deneyimleriyle tam antagonizma dozundan önce protamin test dozunu önermemektedir. [[K7 s. 1415]]</p></section>

<section class="wrap blk ders-sec" id="kl14a-izlem"><h2>Ölçüm ve derlenme boyunca izlem</h2>
<p class="intro">İnsülinin başlangıç ve etki süresi kişiden kişiye değiştiğinden yakın glukoz izlemi ameliyat sonrasında da sürmelidir. [[K7 s. 1415]]</p>
${kl14aSekil('cihaz','Glukometrede şeritten ekrana')}
<p>Tip 2 diyabette insülin üretimi ve insüline yanıt bireyler arasında değişir, gereken insülin miktarı cerrahinin kapsamına da bağlıdır. [[K7 s. 1414–1415]] Yatak başı cihazı bir damla kandan bir dakika içinde sonuç verebilir. [[K7 s. 1415]]</p>
<p>Ölçüm doğruluğu cihaza özgü test protokolüne uyulmasına bağlıdır, özellikle çok düşük ve çok yüksek glukozda standart laboratuvar ölçümünün doğruluğuna ulaşmaz. [[K7 s. 1415]] İdrarda glukoz izlemi yalnızca glukozüriyi saptamaya yarar. [[K7 s. 1415]]</p>
<h3>Son dozun etkisi ne zaman biter?</h3>
<p>K7’nin tablosunda başlangıç, tepe ve toplam süre ayrı verilir, preparatların bulunabilirliği ülkeye göre değişir. [[K7 s. 1416]]</p>
${kl14aSekil('zaman','Enjeksiyondan sonra başlangıç, tepe ve bitiş','Eğriler K7 Tablo 35–5 aralıklarının orta noktalarıyla çizilmiş şematik göreli etkidir. [[K7 s. 1416]]')}
<p>Bir preparat seçin ve üç aralığın yatay eksendeki yerini okuyun. Şekilde son bant, enjeksiyondan sonra etkinin sona ermesi beklenen zaman aralığını gösterir. [[K7 s. 1416]] Bu aralıkları okurken K7’nin hastalar arasında belirgin değişkenlik bildirdiğini göz önünde tutun. [[K7 s. 1415–1416]]</p>
<table class="kl14a-tablo"><caption>K7 Tablo 35–5’teki insülin grupları</caption><thead><tr><th scope="col">Preparat</th><th scope="col">Başlangıç</th><th scope="col">Tepe</th><th scope="col">Süre</th></tr></thead><tbody>
<tr><th scope="row">Kısa · Lispro</th><td>10–20 dk</td><td>30–90 dk</td><td>4–6 sa [[K7 s. 1416]]</td></tr>
<tr><th scope="row">Kısa · Regüler</th><td>15–30 dk</td><td>1–3 sa</td><td>5–7 sa [[K7 s. 1416]]</td></tr>
<tr><th scope="row">Kısa · Semilente, Semitard</th><td>30–60 dk</td><td>4–6 sa</td><td>12–16 sa [[K7 s. 1416]]</td></tr>
<tr><th scope="row">Orta · Lente, Lentard, NPH</th><td>2–4 sa</td><td>8–10 sa</td><td>18–24 sa [[K7 s. 1416]]</td></tr>
<tr><th scope="row">Uzun · Ultralente, glarjin, Insulatard</th><td>4–5 sa</td><td>8–14 sa</td><td>25–36 sa [[K7 s. 1416]]</td></tr></tbody></table>
<div class="note plain"><b>Atlas notu.</b> Kitap Insulatard’ı uzun etkili grupta, glarjini de 8–14 saatlik tepeyle listeler. [[K7 s. 1416]] Doğrusu, Insulatard orta etkili NPH insülindir ve glarjinin belirgin bir etki tepesi yoktur.</div>
<p>Metindeki klinik örnekte subkütan regüler insülinin etkisi bir saatten önce başlar ve nadir hastalarda altı saat sürebilir. [[K7 s. 1415]] NPH genellikle iki saat içinde etkisini göstermeye başlar, ancak etki 24 saati aşabilir. [[K7 s. 1415]] <a href="#/dersler/farmakoloji/25a">İnsülin preparatlarının farmakolojisi</a></p></section>
<section class="wrap blk ders-sec" id="kl14a-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl14a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl14a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl14a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl14a-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Kitaptaki hasta sabahları 30 ünite NPH ve 10 ünite kısa etkili insülin kullanıyor. [[K7 s. 1412]] Ameliyat sabahı hangi bilgileri toplarsınız? Cerrahi uzayacaksa insülini nasıl verir, glukoz düştüğünde neyi değiştirirsiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>HbA1c, güncel glukoz, hedef organ hasarı ve otonom nöropati bulgularını değerlendirin, çene ve boyun hareketini inceleyin. [[K7 s. 1410–1412]]</li>
<li>Örnekte damar yolu açılıp glukoz ≥150 mg/dL ölçülürse geleneksel yarım doz 15 ünite NPH’dir, yazarlar kısa olmayan işlemde sürekli IV regüler insülini tercih eder. [[K7 s. 1412–1413]]</li>
<li>Dekstroz ve insülin için ayrılmış hattı, 1 ünite/mL regüler insülini ve en çok 0,1 ünite/kg/saat başlangıç hızını açıklayın. [[K7 s. 1413]] Glukozu sık ölçüp infüzyonu bireysel yanıta göre ayarlayın. [[K7 s. 1413–1414]]</li>
<li>İdame hedefini &gt;85 ve &lt;180 mg/dL olarak belirtin, infüzyon sırasında &lt;100 mg/dL’de ek dekstrozu değerlendirin. [[K7 s. 1413]] Anestezi altında klinik açıdan önemli hipogliseminin tedavisi IV %50 glukozdur. [[K7 s. 1409]]</li>
<li>Son uygulamanın derlenmede de etkili olabileceğini açıklayın ve yakın glukoz izlemini sürdürün. [[K7 s. 1415]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> DKA için iki paralel ok çizin: birinde sıvı ve glukozu, diğerinde insülinle hücreye kayan potasyumu izleyin. [[K7 s. 1408]] Glukoz 250 mg/dL’ye indiğinde dekstrozun neden eklendiğini anlatın. [[K7 s. 1409]]</div>
<h3>Ek sorular</h3><ul><li>Otonom nöropatide hacim kaybına taşikardi yanıtı nasıl değişir? [[K7 s. 1410]]</li><li>Hastanın ilacı ertugliflozin olsaydı planlı cerrahi için ne zaman keserdiniz? [[K7 s. 1414]]</li><li>NPH öyküsü kalp cerrahisinde protamin kararını neden ilgilendirir? [[K7 s. 1415]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl14a-ozet"><h2>Özet</h2><ul class="ozet">
<li>Ketozla birlikte laktik asidoz bulunabilir, DKA’da hacim, glukoz ve potasyum birlikte izlenir. [[K7 s. 1408]]</li>
<li>Otonom nöropati indüksiyon sonrası hipotansiyona yatkınlık oluşturabilir, kardiyak bulgu olmadan gastroparezi görülebilir. [[K7 s. 1410]]</li>
<li>Kısa olmayan cerrahide sürekli IV insülin daha hassas ayarlanabilir, hız seri glukoz ölçümlerine göre değiştirilir. [[K7 s. 1413–1414]]</li>
<li>SGLT2 inhibitörleri ameliyattan önce ilaca göre en az üç veya dört gün kesilir ve normal oral alıma kadar glisemi başka yollarla yönetilir. [[K7 s. 1414]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="14a"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/13c">← Karaciğer rezeksiyonu ve karaciğer nakli</a><a href="#/dersler/klinik/14b">Sonraki: Tiroit (tiroit fırtınası, hipotiroidi) ve paratiroit hastalıkları →</a></nav></section>`
};
