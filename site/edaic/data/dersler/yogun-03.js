VERI.sorular = VERI.sorular || {};
VERI.sorular['yb03-1'] = {
  no: 1, kok: 'Enerji gereksinimi ve desteğin zamanlaması', kagit: 'Paper B · Yoğun bakım', kaynak: '[[K7 s. 2311–2313]]',
  onermeler: [
    {t:'Obez hastada günlük enerji hesabı için gerçek vücut ağırlığını kullanmak aşırı beslenme riskini azaltır.', d:false, n:'Kitap bu riski azaltmak için ideal ağırlığın tahmin edilmesini önerir. [[K7 s. 2312]]'},
    {t:'Yanıklarda enerji gereksinimi bazal düzeyin belirgin üzerine çıkabilir.', d:true, n:'Yanık, günlük gereksinimin bazal enerji harcamasını önemli ölçüde aşabildiği örnektir. [[K7 s. 2312]]'},
    {t:'Açlık sırasında plazma glukozu düşerken insülin salgısı artar.', d:false, n:'İnsülin salgısı azalır, glukagon gibi karşı düzenleyici hormonlar artar. [[K7 s. 2311]]'},
    {t:'Kritik hastada gerekli ilk hemodinamik resüsitasyon, enteral beslenmeye başlamadan önce yapılır.', d:true, n:'Besinlerin emilmesi ve kullanılması yeterli doku perfüzyonu gerektirir. [[K7 s. 2313]]'},
    {t:'Ağır malnütrisyonda ameliyat sonrasında beslenmeye başlamak için beş gün beklenmelidir.', d:false, n:'Ağır malnütrisyon acil destek gerektirir. [[K7 s. 2312]]'}
  ]
};
VERI.sorular['yb03-2'] = {
  no: 2, kok: 'Beslenme yolu ve erişim güvenliği', kagit: 'Paper B · Yoğun bakım', kaynak: '[[K7 s. 2313–2314]]',
  onermeler: [
    {t:'İnce bağırsak tıkanıklığı enteral solüsyonların kullanımını engellediğinde TPN düşünülebilir.', d:true, n:'Kitap ince bağırsak tıkanıklığını enteral solüsyonların emilemediği durumlar arasında sayar. [[K7 s. 2313]]'},
    {t:'TPN kateterinin ucu genellikle sağ atriyum içine ilerletilir.', d:false, n:'Kitabın belirttiği yer vena kava süperior lümenidir. [[K7 s. 2314]]'},
    {t:'Gecikmiş mide boşalmasında beslenme tüpünün ucu ince bağırsağa yerleştirilebilir.', d:true, n:'İnce bağırsak yerleşimi mide distansiyonu ve regürjitasyon olasılığını azaltır. [[K7 s. 2313–2314]]'},
    {t:'Periferik yoldan parenteral beslenme, daha düşük ozmolarite için daha büyük sıvı hacmi gerektirir.', d:true, n:'Periferik infüzyonda solüsyonun ozmolaritesi sınırlanır ve gereken sıvı hacmi artar. [[K7 s. 2314]]'},
    {t:'Beslenme tüpünün yerini doğrulamak için ilk beslemenin tamamlanması beklenir.', d:false, n:'Beslenmeye başlamadan önce her tüpün uç konumu doğrulanmalıdır. [[K7 s. 2314]]'}
  ]
};
VERI.sorular['yb03-3'] = {
  no: 3, kok: 'Ameliyat sırasında ve sonrasında metabolik riskler', kagit: 'Paper B · Yoğun bakım', kaynak: '[[K7 s. 2316–2318]]',
  onermeler: [
    {t:'TPN yerine %10 dekstroz verilmesi uzun cerrahi girişimlerde kan glukozunu izleme gereğini kaldırır.', d:false, n:'Kısa ve küçük girişimler dışında infüzyon kararı ne olursa olsun glukoz izlenir. [[K7 s. 2318]]'},
    {t:'Hipofosfatemi postoperatif solunum yetmezliğine katkıda bulunabilir.', d:true, n:'Fosfat eksikliği gözden kaçabilir ve ameliyattan sonra kas güçsüzlüğüne ve solunum yetmezliğine katkı sağlayabilir. [[K7 s. 2318]]'},
    {t:'Fazla glukoza bağlı lipogenezde solunum katsayısı 1’i aşabilir.', d:true, n:'Aşırı glukoz verilmesi karbondioksit üretimini artırabilir ve lipogenez sırasında solunum katsayısı 1’i geçebilir. [[K7 s. 2316]]'},
    {t:'TPN hızının aniden azaltılması hipoglisemiye yol açabilir.', d:true, n:'Ani hız düşüşü veya kesinti genel anestezide sık kan glukozu ölçümünü gerektirir. [[K7 s. 2318]]'},
    {t:'Aşırı beslenmeye bağlı kolestatik sarılık geri dönüşlü olabilir.', d:true, n:'Kitap aşırı beslenmeyi geri dönüşlü kolestatik sarılığın nedenlerinden biri olarak verir. [[K7 s. 2316]]'}
  ]
};

// Aynı açıklamalar şekil yüklenmeden önce de okunabilsin.
const YB03_DALLAR = {
  yakit: [
    {ad:'Beslenmiş', yol:['Karbonhidrat fazlası','Karaciğer ve kasta glikojen','Depo dolunca trigliserit'], metin:'Erişkinde glikojen depoları 200–400 g ile dolunca fazla karbonhidrat yağ asitlerine çevrilir ve başlıca yağ hücrelerinde trigliserit olarak depolanır. [[K7 s. 2311]]'},
    {ad:'Erken açlık', yol:['Kan glukozunda düşüş','İnsülinde azalma, glukagonda artış','Glikojenoliz ve glukoneogenez'], metin:'Açlıkta glukoz üretimi başlıca karaciğerde, daha az ölçüde böbrekte artar. [[K7 s. 2311]] Glikojen depoları 24 saat içinde tükenirken amino asitlerden glukoz yapımı önem kazanır. [[K7 s. 2311]]'},
    {ad:'Uzamış açlık', yol:['Trigliseritlerden yağ asitleri','Asetil-KoA fazlasından ketonlar','Beyin, böbrek ve kasta kullanım'], metin:'Yağlar başlıca yakıt hâline gelirken trigliseritlerden ayrılan gliserol glikoliz yoluna girer. [[K7 s. 2311]] Açlık uzadığında beyin, böbrek ve kas keton cisimlerini etkin biçimde kullanmaya başlar. [[K7 s. 2311]]'}
  ],
  zaman: [
    {ad:'İyi beslenmiş', yol:['Elektif cerrahi','Ameliyat sonrası oral alım yok','En geç beşinci günde destek'], metin:'Ameliyat öncesi iyi beslenmiş hastada cerrahi sonrası açlığın beş günü geçmesine izin vermeden destek başlanır. [[K7 s. 2312]]'},
    {ad:'Ağır malnütrisyon', yol:['Eksik besin depoları','Cerrahi öncesi yerine koyma','Cerrahi sonrasında erken destek'], metin:'Malnütrisyonlu hastalar cerrahi öncesi enteral ya da parenteral destekten yarar görür. [[K7 s. 2309]] Akut hastalıkta en uygun miktar ve zaman belirsiz olsa da, ağır malnütrisyonu olan hastada ameliyat sonrasında desteğin başlaması geciktirilmemelidir. [[K7 s. 2311–2312]]'},
    {ad:'Kritik hastalık', yol:['Devam eden kritik hastalık','Gerekli hemodinamik resüsitasyon','Gecikmeden beslenme desteği'], metin:'Süren kritik hastalıkta beslenme desteği gecikmeden verilir. [[K7 s. 2312]] Hem enteral hem parenteral yolda önce gereken ilk hemodinamik resüsitasyon yapılır. [[K7 s. 2313]]'}
  ],
  yol: [
    {ad:'Bağırsak işlevsel', yol:['Emilim var','Enteral alım tolere ediliyor','Enteral beslenme'], metin:'Akut pankreatitte de işlevsel bağırsak kullanılabilir. [[K7 s. 2313]] Bu hastalarda enteral yol yerine total parenteral beslenme seçildiğinde sonuçlar daha kötüdür. [[K7 s. 2313]]'},
    {ad:'EN yetersiz', yol:['Enteral alım var','Gereksinim karşılanamıyor','Tamamlayıcı PN düşünülebilir'], metin:'Enteral beslenmenin karşılayamadığı gereksinim için kısmi parenteral destek düşünülebilir. [[K7 s. 2313]] Önceden iyi beslenenlerde tamamlayıcı desteği geciktirmeyi destekleyen veriler vardır. [[K7 s. 2313]]'},
    {ad:'Emilim yok', yol:['Tıkanıklık veya kısa bağırsak','Enteral solüsyondan yararlanamama','Total parenteral beslenme'], metin:'İnce bağırsak tıkanıklığı ve kısa bağırsak sendromu, enteral solüsyonların emilemediği sınırlı TPN endikasyonlarına örnektir. [[K7 s. 2313]]'}
  ],
  risk: [
    {ad:'Enteral yol', yol:['Midede distansiyon','Regürjitasyon','Pulmoner aspirasyon riski'], metin:'Enteral beslenme sırasında mide gerilirse içeriğin geri gelme ve akciğere kaçma riski artar. [[K7 s. 2314]] Duodenal ya da jejunal tüple beslenme mide distansiyonu olasılığını azaltabilir. [[K7 s. 2314]]'},
    {ad:'Venöz erişim', yol:['Santral veya periferik hat','Kateterle ilişkili enfeksiyon','Kan dolaşımı enfeksiyonu'], metin:'Hem periferik hem santral venöz hatla ilişkili kan dolaşımı enfeksiyonu, özellikle kritik hastalık veya bağışıklık baskılanması varsa önemli bir kaygıdır. [[K7 s. 2314]]'},
    {ad:'Glukoz fazlası', yol:['Gereksinimi aşan glukoz','Lipogenez ve CO₂ artışı','Solunum katsayısı > 1 olabilir'], metin:'Fazla glukoz verilmesi hem enerji gereksinimini hem karbondioksit üretimini artırabilir. [[K7 s. 2316]] Lipogenez sırasında solunum katsayısı 1’in üzerine çıkabilir. [[K7 s. 2316]]'}
  ],
  formul: [
    {ad:'Standart ürün', yol:['Çoğu EN veya PN hastası','Kullanıma hazır formül','Daha kısa hazırlık süresi'], metin:'Hazır ürünler, hastaya özel karışımlara göre hazırlık sırasında kontaminasyon riskini azaltır. [[K7 s. 2316–2317]] Daha düşük maliyetle benzer klinik sonuçlar bildirilmiştir. [[K7 s. 2317]]'},
    {ad:'Sodyum yükü', yol:['Ağır kalp yetmezliği','Sodyum yükünü tolere edememe','Formülü bireyselleştirme'], metin:'Sodyum yükünü tolere edemeyen hasta standart TPN bileşimini değiştirmenin anlamlı olduğu istisnalardandır. [[K7 s. 2316]]'},
    {ad:'Böbrek veya karaciğer', yol:['Renal replasman veya karaciğer hastalığı','Özel gereksinimi değerlendir','Çoğu hastada standart ürün'], metin:'Renal replasman alanlarda ayarlama gerekebilir fakat çoğu kez gerekmez. [[K7 s. 2316]] Önceden hepatik ensefalopatisi olanlar dışında, karaciğer hastalarının çoğu standart amino asit solüsyonunu güvenle alabilir. [[K7 s. 2316]]'}
  ],
  ameliyat: [
    {ad:'Gastrik EN', yol:['Besin mideye veriliyor','Mide içeriğini değerlendir','Gerekirse aralıklı aspirasyon'], metin:'Mideye ulaşan bir nazogastrik tüp varsa anestezi ve ameliyattan hemen önce 5–10 dakika aralıklı aspirasyonla mide boşaltılabilir. [[K7 s. 2317]] Doğru yerleştirilmiş bir beslenme tüpünden EN verilmesinin aspirasyon pnömonitini artırdığını gösteren kanıt sınırlıdır. [[K7 s. 2317]]'},
    {ad:'Postpilorik EN', yol:['Besin pilorun ötesine veriliyor','Perioperatif ve intraoperatif EN','Sürdürme seçeneğini değerlendir'], metin:'Kritik hastada infüzyonu kesme kararı yalnızca besin verilmesini etkilemez, intravenöz idame sıvısı ile insülin infüzyon hızlarının da değiştirilmesi gerekebilir. [[K7 s. 2317]] Kitap özellikle besin pilorun ötesine ulaşıyorsa ameliyat sırasında da enteral infüzyonu sürdürmeyi destekleyen veriler bulunduğunu belirtir. [[K7 s. 2317]]'},
    {ad:'Oral karbonhidrat', yol:['Diyabeti olmayan hasta','Cerrahi öncesi karbonhidrat yükü','Postoperatif insülin direncinde azalma'], metin:'Diyabeti olmayan hastada ameliyattan kısa süre önce verilen karbonhidrat yükünün bildirilen metabolik etkileri, plazma insülininde artış ve ameliyat sonrası insülin direncinde azalmadır. [[K7 s. 2317]] Kitap ayrıca hemodinamik instabilite ve ameliyat sonrası bulantı veya kusma olasılığının azaldığını bildirir. [[K7 s. 2317]]'}
  ],
  glukoz: [
    {ad:'Azalt veya kes', yol:['TPN hızında ani düşüş','Hipoglisemi olasılığı','Anestezide sık glukoz ölçümü'], metin:'Ameliyat çevresinde TPN hızının birden düşürülmesi veya infüzyonun kesilmesi hipoglisemiye yol açabilir. [[K7 s. 2318]] Genel anestezi altında bu durumda kan glukozu sık ölçülmelidir. [[K7 s. 2318]]'},
    {ad:'Aynı hızda sürdür', yol:['TPN sürüyor','Stresle glukoz intoleransı','Ağır hiperglisemi olasılığı'], metin:'İnfüzyon aynı hızda sürerken ağır hiperglisemi hiperozmolar nonketotik komaya veya diyabetli hastada ketoasidoza ilerleyebilir. [[K7 s. 2318]] Cerrahiye nöroendokrin yanıt glukoz intoleransını sıklıkla ağırlaştırır. [[K7 s. 2318]]'},
    {ad:'%10 dekstroza geç', yol:['TPN yerine %10 dekstroz','Girişimin süresi ve kapsamı','Kan glukozu izlemi'], metin:'TPN yerine %10 dekstroz verilse de kısa süreli küçük girişimler dışında ameliyat sırasında kan glukozu izlenmelidir. [[K7 s. 2310]]'}
  ]
};

const YB03_NOKTA = {
  tup: [
    {x:807,y:452,ad:'Mide',metin:'Mide içine verilen solüsyonun burada birikme olasılığı, tüpün hedefini seçerken önemlidir. [[K7 s. 2313–2314]] Mide boşalması yeterli olan ve aspirasyon riski düşük hastada tüp ucu midede kalabilir. [[K7 s. 2313]]'},
    {x:258,y:635,ad:'Pilor geçişi',metin:'Nazoenteral tüp piloru geçtiğinde besini mide yerine ince bağırsağa ulaştırır. [[K7 s. 2314]] Bu konum mide distansiyonu ve içeriğin geri gelmesi olasılığını azaltır. [[K7 s. 2314]]'},
    {x:97,y:868,ad:'Duodenumdaki tüp ucu',metin:'Beslenmeye başlamadan önce solüsyonun çıkacağı distal ucun hedeflenen yerde bulunduğu doğrulanır. [[K7 s. 2314]] Duodenal ya da jejunal beslenme mide distansiyonu olasılığını azaltabilir. [[K7 s. 2314]]'}
  ],
  kateter: [
    {x:512,y:205,ad:'TPN kateteri',metin:'Kateter veya port mümkünse yalnız parenteral beslenme solüsyonu için ayrılır. [[K7 s. 2314]] Kateter takılırken uygulanan sıkı asepsi, hat kullanıldığı sürece bakımda da sürdürülür. [[K7 s. 2314]]'},
    {x:512,y:546,ad:'Kateterin distal ucu',metin:'Total parenteral beslenme için genellikle ucu vena kava süperior içinde bulunan bir venöz kateter gerekir. [[K7 s. 2314]]'},
    {x:615,y:432,ad:'Vena kava süperior',metin:'Bu santral yerleşimden farklı olarak periferik kateterden PN verirken daha düşük ozmolariteli solüsyona ve daha fazla sıvı hacmine gerek vardır. [[K7 s. 2314]]'}
  ]
};

const yb03Sekil = (id, baslik, aciklama) => `<div class="viz yb03-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb03_${id}">${(YB03_DALLAR[id] || YB03_NOKTA[id] || []).map(d => '<p><b>' + d.ad + '.</b> ' + d.metin + '</p>').join('')}</div><p class="viz-cap" aria-live="polite">${aciklama}</p></div>`;
const YB03_NAV = [
  ['yakit','Yakıtlar'], ['zaman','Zaman ve enerji'], ['yol','Yol seçimi'], ['erisim','Tüp ve kateter'], ['risk','Komplikasyonlar'], ['formul','Formül seçimi'], ['cerrahi','Ameliyata geçiş'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
SAYFALAR['dersler/yogun/03'] = {
  grup:'dersler', eyebrow:'Yoğun bakım · Bölüm 3', baslik:'Perioperatif ve yoğun bakımda beslenme',
  lede:'Ameliyata gidecek yoğun bakım hastasında beslenmeyi sürdürür müsünüz? Yanıtınızı hastanın beslenme durumu, bağırsak işlevi, tüpün yeri ve infüzyon değiştiğinde beklediğiniz risklerle gerekçelendirin.',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${YB03_NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb03-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb03-yakit"><h2>Beslenmeden açlığa geçerken hangi yakıt kullanılır?</h2>
<p class="intro">Vücut kütlesini, yapısını ve işlevini korumak için su, enerji sağlayan maddeler ve özgül besin öğeleri gerekir. [[K7 s. 2310]]</p>
${yb03Sekil('yakit','Yakıtın kaynağını izleyin','Açlık uzadıkça yağlar başlıca enerji kaynağı olur. [[K7 s. 2311]]')}
<p>Vücudun başka besin öğelerinden sentezleyemediği iyon ve bileşiklere <b>esansiyel</b> denir. [[K7 s. 2310]] Binlerce bileşiğin yapımı için gereken bu küçük grup, 8–10 amino asit, 2 yağ asidi, 13 vitamin ve yaklaşık 16 mineral içerir. [[K7 s. 2310–2311]]</p>
<ul><li><b>Enerji ve yapı.</b> Besinle alınan veya vücut depolarından sağlanan karbonhidrat, yağ ve proteinlerin yıkımı hücre işlevleri için ATP sağlar. [[K7 s. 2311]] Normalde enerjinin büyük bölümünü karbonhidratlar ve yağlar karşılar, besinsel proteinler ise protein sentezi için amino asit sağlar. [[K7 s. 2311]]</li>
<li><b>Depolar dolarken.</b> Metabolik yolların kesişmesi sayesinde gereksinimi aşan amino asitler enerji için kullanılabilir veya karbonhidrat ve yağ asidi öncüllerine çevrilebilir. [[K7 s. 2311]]</li>
<li><b>Depolar boşalırken.</b> Glukoz kullanımı sinir dokusu, böbrek medullası ve eritrositlerde sürerken lipoliz artar ve yaşamsal dokuların proteini korunur. [[K7 s. 2311]] Yağ asitleri asetil-KoA’ya yıkılır, bazıları glukoneogeneze katkıda bulunabilir. [[K7 s. 2311]]</li></ul>
<p>Bu yakıt değişiminin ayrıntılarını <a href="#/dersler/fizyoloji/77">Metabolizma</a> ve <a href="#/dersler/fizyoloji/78">Açlık</a> derslerinde inceleyin.</p></section>

<section class="wrap blk ders-sec" id="yb03-zaman"><h2>Kim bekleyebilir, kime hemen destek gerekir?</h2>
<p class="intro">Ağır malnütrisyon birçok organın işlevini bozar ve ameliyat çevresinde morbidite ile mortalite riskini artırır. [[K7 s. 2310]]</p>
${yb03Sekil('zaman','Başlangıç durumuna göre zamanı seçin','Önceden iyi beslenen hasta ile kritik hastanın zamanlaması farklıdır. [[K7 s. 2312]]')}
<p>Kitap, genel durumu iyi ve önceden iyi beslenmiş elektif cerrahi hastasında bir haftaya varan postoperatif açlıkta belirgin sonuç kötüleşmesi görülmeyebileceğini bildirir. [[K7 s. 2309]] Bir haftalık süre, açlığı tolere edebilen hasta için yapılan bir gözlemdir ve bu süre boyunca sıvı ve elektrolit gereksiniminin karşılanmasını gerektirir. [[K7 s. 2309]]</p>
<p>Erken desteğin yararı ameliyat öncesi malnütrisyonun derecesine, eksik öğelerin sayısına ve hastalık, yaralanma ya da ameliyatın ağırlığına bağlı olabilir. [[K7 s. 2311]] Akut hastalıktan sonraki dönemde beslenme desteğine tam olarak ne zaman başlanacağı ve ne kadar besin verileceği henüz kesinleşmemiştir. [[K7 s. 2311]] COVID-19 ile ilişkili sarkopenisi olanlar dahil malnütrisyonlu hastalar ameliyat öncesi ve sonrası eksiklerin giderilmesinden muhtemelen yararlanır. [[K7 s. 2311–2312]]</p>
<h3>Beslenme desteği iyileşmeye nasıl katkıda bulunur?</h3>
<ul><li><b>Yara ve enfeksiyon.</b> Yara iyileşmesi enerji, protein, lipit, elektrolit, eser element ve vitamin gerektirir. [[K7 s. 2312]] Herhangi birinin eksikliği iyileşmeyi geciktirip enfeksiyona zemin hazırlayabilir. [[K7 s. 2312]]</li>
<li><b>Kas ve solunum.</b> Besin eksikliği kas işlevinin toparlanmasını geciktirebilir, oysa artan solunum işini karşılamak ve erken mobilizasyon için kas gücü gerekir. [[K7 s. 2312]]</li>
<li><b>Kritik hastalık.</b> Eksiklerin giderilmesi bağışıklık işlevini ve yara iyileşmesini destekleyebilir, morbidite ile mortaliteyi azaltabilir. [[K7 s. 2310]]</li></ul>
<p><a href="#/dersler/klinik/24a">Hızlandırılmış iyileşme protokolleri</a>, gastrointestinal cerrahi sonrasında bile erken enteral alımı içerir ve uzun postoperatif açlık artık seyrektir. [[K7 s. 2312]] Bu protokollerde ameliyattan önceki akşam ve ameliyattan kısa süre önce karbonhidratlı içecek yer alabilir. [[K7 s. 2312]]</p>
<h3>Günlük enerji hedefi</h3><p>Hedefi belirlerken iki soruyu birlikte sorun. Hastanın günlük gereksinimini hangi ağırlık üzerinden tahmin ediyorsunuz? Hastalık veya yaralanma, enerji harcamasını bazal düzeyin üzerine çıkarmış olabilir mi? [[K7 s. 2312]]</p>
<div class="yb03-kartlar"><div class="card"><h4>Ölçüm veya tahmin</h4><p>İstirahat metabolizma hızı indirekt kalorimetriyle ölçülebilir ancak metabolik ölçüm cihazının sonucu sıklıkla hatalıdır. [[K7 s. 2312]] Harris–Benedict denklemi gibi standart yöntemler günlük enerji harcamasını tahmin etmeye yarar. [[K7 s. 2312]]</p></div>
<div class="card"><h4>Pratik hesap</h4><p>Günlük yaklaşık hedef 25–30 kcal/kg’dır ve hesapta genellikle ideal veya düzeltilmiş vücut ağırlığı kullanılır. [[K7 s. 2312]] Obez hastada aşırı beslenmeyi önlemek için ideal ağırlık tahmin edilirken yanıklarda gereksinim bazalin çok üzerine çıkabilir. [[K7 s. 2312]]</p></div></div></section>

<section class="wrap blk ders-sec" id="yb03-yol"><h2>Enteral, tamamlayıcı parenteral veya total parenteral?</h2>
<p class="intro">Kritik hastada önce gerekli ilk hemodinamik resüsitasyon yapılır, ardından besinleri emebilen ve tolere edebilen bağırsak öncelikle kullanılır. [[K7 s. 2313]]</p>
${yb03Sekil('yol','Bağırsağın durumuna göre yolu seçin','Enteral beslenme uygun değilse, tolere edilmiyorsa veya yetersizse parenteral yol değerlendirilir. [[K7 s. 2313]]')}
<p>Besinlerin emilmesi, dokulara dağılımı ve metabolizması için kan akımı, oksijen sunumu ve karbondioksitin uzaklaştırılması gerekir. [[K7 s. 2313]] Besini doğrudan bir vene vermek de dokunun bu gereksinimlerini ortadan kaldırmaz. [[K7 s. 2313]] Kritik hastada resüsitasyon önceliği bu nedenle hem enteral (EN) hem parenteral beslenme (PN) için geçerlidir. [[K7 s. 2313]]</p>
<p>İşlevsel bağırsağı olmayan hastada total parenteral nütrisyonun (TPN) mümkün olması, geçmişte kullanım alanının genişlemesine yol açtı. [[K7 s. 2312]] Örneğin 1970’lerde pankreatitte bağırsağı ve pankreası dinlendirmenin kilo aldıracağı ve ağrıyı gidereceği düşünülüyordu. [[K7 s. 2312–2313]] Klinik sonuçlar işlevsel bağırsakta EN’yi destekler. [[K7 s. 2313]]</p>
<h3>Tamamlayıcı PN’nin zamanı neden tartışmalı?</h3>
<p>Önceden iyi beslenenlerde bazı Avrupa kılavuzlarının desteklediği erken tamamlayıcı PN, büyük bir randomize çalışmada daha kötü sonuç vermiştir. [[K7 s. 2313]] Küçük randomize çalışmalar ise aksi yönde bulgular bildirmiştir. [[K7 s. 2313]]</p>
<p>Hasta grupları, kullanılan parenteral formül, başlama zamanı ve kontrol grubunun tedavisi bu farkı açıklayabilir. [[K7 s. 2313]] Çalışmanın sonucunu yorumlarken erken PN verilen grubun hangi hastalardan oluştuğuna, karşı grupta nasıl bir beslenme uygulandığına ve verilen ürünün bileşimine birlikte bakmak gerekir. [[K7 s. 2313]] Hangi hastanın, hangi zamanda, hangi formülden yararlanacağı konusunda araştırma gereklidir. [[K7 s. 2313]] EN yaygınlaştığı için birçok merkez daha seyrek kullandığı TPN’nin sorumluluğunu beslenme destek ekibine verir. [[K7 s. 2313]]</p></section>

<section class="wrap blk ders-sec" id="yb03-erisim"><h2>Besin nereye ulaşmalı?</h2>
<p class="intro">Enteral yolda hedefi mide boşalması ve aspirasyon riski belirler, TPN’de ise kateter ucu genellikle vena kava süperiorda bulunur. [[K7 s. 2313–2314]]</p>
${yb03Sekil('tup','Enteral tüpü mideden pilorun ötesine izleyin','Pilor ötesi yerleşimde besin ince bağırsağa verilir. [[K7 s. 2314]]')}
<ul><li><b>Mide.</b> Kritik hastada EN çoğunlukla tüp gerektirir. [[K7 s. 2313]] Mide boşalması yeterli ve aspirasyon riski düşükse tüp mideye yerleştirilebilir. [[K7 s. 2313]]</li>
<li><b>İnce bağırsak.</b> Mide geç boşalıyorsa veya aspirasyon riski yüksekse ince bağırsak tercih edilir. [[K7 s. 2313–2314]] Nazoenteral tüp pilorun ötesine ilerletilebilir veya karın cerrahisi sırasında perkütan yolla doğrudan jejunuma girilebilir. [[K7 s. 2314]]</li>
<li><b>Uzun süreli erişim.</b> Ağızdan yiyemeyen ve uzun süre EN gereken hastaya sıklıkla perkütan endoskopik gastrostomi (PEG) açılır. [[K7 s. 2314]] Beslenme tüpünün ucu bu yolla da pilorun distaline uzatılabilir. [[K7 s. 2314]]</li></ul>
<div class="note"><b>İlk beslemeden önce.</b> Her beslenme tüpünün ucunun doğru yerde bulunduğunu doğrulayın. [[K7 s. 2314]] Yanlış yerleşimde solüsyon trakeobronşiyal ağaca veya karın boşluğuna verilebilir. [[K7 s. 2314]]</div>
${yb03Sekil('kateter','TPN kateterinin ucunu bulun','TPN için genellikle ucu vena kava süperiorda olan santral venöz erişim gerekir. [[K7 s. 2314]]')}
<p>Olanak varsa TPN infüzyonu için ayrı bir kateter veya port ayrılır ve hem takılırken hem bakım sırasında sıkı asepsi uygulanır. [[K7 s. 2314]] PN periferik venöz kateterden de verilebilir ancak ozmolariteyi azaltmak için daha fazla sıvı gerekir ve flebit riski artar. [[K7 s. 2314]]</p></section>

<section class="wrap blk ders-sec" id="yb03-risk"><h2>Komplikasyonun kaynağını ayırın</h2>
<p class="intro">EN’de gastrointestinal tolerans önemlidir, TPN’de komplikasyonlar venöz erişimden veya besinlerin metabolik etkilerinden kaynaklanabilir. [[K7 s. 2314]]</p>
${yb03Sekil('risk','Sorunun hangi yoldan geliştiğini izleyin','Mide distansiyonu aspirasyon riskini artırabilir. [[K7 s. 2314]]')}
<p>EN sırasında sık görülen ishal, solüsyonun hiperozmolar olmasına veya laktoz intoleransına bağlı olabilir. [[K7 s. 2314]] Distansiyon ve regürjitasyon geliştiğinde besinin mideye mi yoksa pilorun ötesine mi verildiği önem kazanır. [[K7 s. 2314]]</p>
<h3>TPN sırasında hangi komplikasyonlar aranır?</h3>
<div class="yb03-kartlar"><div class="card"><h4>Kateter ve damar</h4><ul><li>Pnömotoraks, hemotoraks, şilotoraks ve hidrotoraks. [[K7 s. 2314–2315]]</li><li>Hava embolisi ve kardiyak tamponad. [[K7 s. 2315]]</li><li>Santral ven trombozu ve kan dolaşımı enfeksiyonu. [[K7 s. 2315]]</li></ul></div>
<div class="card"><h4>Substrat yükü ve organ işlevi</h4><ul><li>Azotemi, karaciğer işlev bozukluğu ve kolestaz. [[K7 s. 2315]]</li><li>Hiperglisemi, hiperozmolar koma veya diyabetik ketoasidoz, infüzyon kesilince hipoglisemi. [[K7 s. 2315]]</li><li>Aşırı CO₂ üretimi, hiperlipidemi, pankreatit ve yağ embolisi sendromu. [[K7 s. 2315]]</li></ul></div>
<div class="card"><h4>Elektrolit ve asit–baz dengesi</h4><ul><li>Hipernatremi, hiperkalemi veya hipokalemi. [[K7 s. 2315]]</li><li>Hipokalsemi ve hipofosfatemi. [[K7 s. 2315]]</li><li>Metabolik asidoz veya alkaloz. [[K7 s. 2315]]</li></ul></div>
<div class="card"><h4>Eksik veya fazla verilen öğeler</h4><ul><li>Demir eksikliğiyle ilişkili anemi. [[K7 s. 2315]]</li><li>D, K veya B₁₂ vitamini eksikliği ve esansiyel yağ asidi eksikliği. [[K7 s. 2315]]</li><li>A veya D hipervitaminozu. [[K7 s. 2315]]</li></ul></div></div>
<p>Aşırı beslenme geri dönüşlü kolestatik sarılığa yol açabilir. [[K7 s. 2316]] Transaminaz ve alkalen fosfatazdaki hafif artışlar karaciğerde besin fazlasına bağlı yağlanmayı yansıtabilir. [[K7 s. 2316]]</p>
<p>Elektrolit ve pH düzenlenmesini <a href="#/dersler/fizyoloji/69">Su ve elektrolit dengesi</a> ile <a href="#/dersler/fizyoloji/70">Asit–baz fizyolojisi</a> derslerinde gözden geçirin.</p></section>

<section class="wrap blk ders-sec" id="yb03-formul"><h2>Standart formül ne zaman yeterli?</h2>
<p class="intro">EN veya PN alan çoğu hastada kullanıma hazır, standart bir formül güvenle kullanılabilir. [[K7 s. 2316]]</p>
<table class="tbl"><thead><tr><th>Hasta</th><th>Formül kararı</th></tr></thead><tbody><tr><td>Çoğu EN veya PN hastası</td><td>Kullanıma hazır standart ürün; hazırlıkta kontaminasyon riski daha az. [[K7 s. 2316–2317]]</td></tr><tr><td>Ağır kalp yetmezliği</td><td>Sodyum yükü tolere edilemiyorsa bileşim bireyselleştirilir. [[K7 s. 2316]]</td></tr><tr><td>Renal replasman, karaciğer hastalığı</td><td>Çoğu kez ayar gerekmez; hepatik ensefalopati öyküsü istisnadır. [[K7 s. 2316]]</td></tr></tbody></table>
${yb03Sekil('formul','Hastanın özelliğine göre formülü değerlendirin','TPN bileşimini her hasta için yeniden düzenlemeyi destekleyen kanıt azdır. [[K7 s. 2316]]')}
${yb03Sekil('formul_resim','Üç bölmeli parenteral beslenme torbası','Glukoz, amino asit ve lipit bölmeleri; hazır biçim hazırlığı kısaltır. [[K7 s. 2316–2317]]')}
<p>Eskiden TPN karışımını her hasta için ayrı hazırlamak yaygındı. [[K7 s. 2316]] Seçimi belirleyen sorular arasında hastanın sodyum yükünü kaldırıp kaldıramadığı ve karaciğer hastalığına ensefalopatinin eşlik edip etmediği vardır. [[K7 s. 2316]]</p>
<h3>İmmün yanıtı etkileyen besinler</h3>
<p>Cerrahi ve anestezi inflamasyonu tetikler, yara çevresinde ve plazmada nörohormon, sitokin ve diğer aracıların derişimleri değişir. [[K7 s. 2316]] Özgül besinlerle bu yanıtların istenmeyen etkilerini hafifletmek araştırılmıştır. [[K7 s. 2316]]</p>
<ul><li><b>Enteral katkı.</b> Klinik çalışmalar ve bir meta-analiz, yüksek riskli cerrahi hastalarında EN’ye arjinin ve balık yağı eklenmesinin enfeksiyon riskini azaltabileceğini ve yatışı kısaltabileceğini düşündürür. [[K7 s. 2316]]</li>
<li><b>Parenteral yağ seçimi.</b> Kitabın aktardığı perioperatif PN kılavuzları n-3 yağ asitlerinin eklenmesini de destekler. [[K7 s. 2316]] Uzun zincirli n-3 çoklu doymamış, zeytinyağındaki uzun zincirli tekli doymamış veya orta zincirli yağ asitlerini destekleyen bazı veriler vardır. [[K7 s. 2316]]</li>
<li><b>Karşılaştırma.</b> Bu seçenekler uzun zincirli n-6 çoklu doymamış yağ asitlerince zengin soya kökenli solüsyonlara tercih edilebilir. [[K7 s. 2316]] Kitap bu ürünlerin ABD dışında yaygın olduğunu, yazıldığı dönemde ABD’de kullanım onaylarının bulunmadığını bildirir. [[K7 s. 2316]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb03-cerrahi"><h2>Beslenme infüzyonuyla ameliyata geçiş</h2>
<p class="intro">Ameliyata giden hastada EN kararını tüpün yeriyle, TPN kararını ise kan glukozu izlemiyle birlikte değerlendirin. [[K7 s. 2317–2318]]</p>
${yb03Sekil('glukoz','TPN kararı glukoz riskini nasıl değiştirir?','Kısa süreli küçük girişimler dışında her TPN stratejisinde kan glukozu izlenir. [[K7 s. 2318]]')}
<h3>Enteral infüzyon ve ağızdan alım</h3>
${yb03Sekil('ameliyat','Ameliyata giderken besinin verildiği yolu seçin','Perioperatif karar, besinin mideye mi yoksa pilorun ötesine mi verildiğine göre değerlendirilir. [[K7 s. 2317]]')}
${yb03Sekil('ameliyat_resim','Ameliyathanede enteral tüp ve beslenme pompası','Doğru konumlu pilor ötesi tüpte enteral infüzyon sürdürülebilir. [[K7 s. 2317]]')}
<p>Elektif cerrahiden önce geceden itibaren aç bırakma alışkanlığı, aspirasyon pnömonitinin tanımlanmasından önceye dayanır. [[K7 s. 2317]] Katı gıda için uygulanan açlık süresi özellikle bebeklerde ve küçük çocuklarda zamanla kısalmıştır. [[K7 s. 2317]]</p>
<ul><li><b>Tüple beslenme.</b> Kritik hastada EN’yi kesmek insülin infüzyonu ve intravenöz idame sıvısı hızlarında riskli ayarlamalar gerektirebilir. [[K7 s. 2309–2310]] Doğru konumlu gastrointestinal tüpten verilen EN’nin aspirasyon pnömonitini artırdığına ilişkin kanıt azdır. [[K7 s. 2317]]</li>
<li><b>Mide içeriği.</b> Anesteziden hemen önce nazogastrik tüpten 5–10 dakika aralıklı aspirasyonla mide boşaltılabilir. [[K7 s. 2317]] Kitabın değerlendirdiği kanıtlar ve kılavuzlar, özellikle pilor distalinden verilen EN’nin ameliyat çevresinde ve ameliyat sırasında sürdürülmesini destekler. [[K7 s. 2317]]</li>
<li><b>Berrak sıvı.</b> Yazarlar berrak sıvıları katı gıdadan ayrı değerlendirir. [[K7 s. 2317]] Kitaba göre ameliyata kadar isteğe bağlı berrak sıvı alımı aspirasyon pnömonitine bağlı olumsuz sonuç riskini değiştiriyor görünmemektedir. [[K7 s. 2317]]</li>
<li><b>Karbonhidrat yükü.</b> Diyabeti olmayanlarda ameliyattan kısa süre önce verilen karbonhidrat plazma insülinini artırır, ameliyat sonrası insülin direncini azaltır. [[K7 s. 2317]] Hemodinamik instabilite ve postoperatif bulantı ya da kusma olasılığı da azalır. [[K7 s. 2317]] Yazarlar bu yaklaşımın uygulamada yeterince kullanılmadığını belirtir. [[K7 s. 2317]]</li></ul>
<div class="card"><h3>Vaka kartı · TPN alan hasta ameliyata gidiyor</h3><p><b>Hangi bozukluk gözden kaçabilir?</b> TPN alan cerrahi hastalarında metabolik bozukluklar sıktır ve mümkünse ameliyat öncesinde düzeltilir. [[K7 s. 2317–2318]] Özellikle hipofosfatemi fark edilmeyebilir ve postoperatif kas güçsüzlüğü ile solunum yetmezliğine katkıda bulunabilir. [[K7 s. 2318]]</p><p><b>İnfüzyon kararı neyi değiştirir?</b> TPN’yi aniden kesmek hipoglisemi, aynı hızda sürdürmek ise cerrahi stres altında ağır hiperglisemi riski taşır. [[K7 s. 2318]]</p></div></section>

<section class="wrap blk ders-sec" id="yb03-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="yb03-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb03-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb03-3"></div></div></section>
<section class="wrap blk ders-sec" id="yb03-p2"><h2>Part II · SOE 4 · Yoğun bakım ve resüsitasyon</h2>
<div class="card soe-soru"><span class="tag clin">Açılış sorusu</span><p>Akut pankreatitli bir yoğun bakım hastasında beslenme desteğini planlıyorsunuz. İlk resüsitasyon, yol seçimi ve tüpün güvenli kullanımı için nasıl ilerlersiniz? Hasta ameliyata giderse planınızı nasıl gözden geçirirsiniz? [[K7 s. 2313–2314]] [[K7 s. 2317–2318]]</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Gerekli ilk hemodinamik resüsitasyonu tamamlarım, besinlerin emilmesi ve metabolizması yeterli doku kan akımı gerektirir. [[K7 s. 2313]]</li>
<li>Önceden malnütrisyonu ve süren kritik hastalığı değerlendirir, günlük enerji gereksinimini ideal veya düzeltilmiş ağırlık üzerinden tahmin ederim. [[K7 s. 2312]]</li>
<li>Pankreatitte bağırsak işlevselse EN seçerim, gereksinim karşılanamazsa tamamlayıcı PN’yi değerlendiririm. [[K7 s. 2313]]</li>
<li>Mide iyi boşalıyor ve aspirasyon riski düşükse gastrik tüp kullanabilirim. [[K7 s. 2313]] Boşalma gecikmişse veya aspirasyon riski yüksekse ince bağırsak yerleşimini tercih ederim. [[K7 s. 2313–2314]] Beslemeden önce uç konumunu doğrularım. [[K7 s. 2314]]</li>
<li>Ameliyata geçerken özellikle postpilorik EN’nin sürdürülebileceğini, kesintinin ise insülin ve idame sıvısı ayarlarını etkileyebileceğini dikkate alırım. [[K7 s. 2317]]</li>
<li>TPN gerekiyorsa fosfat dahil metabolik bozuklukları ameliyattan önce değerlendiririm ve kısa süreli küçük girişimler dışında kan glukozunu izlerim. [[K7 s. 2317–2318]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Resüsitasyondan sonra enteral emilim ve yeterliliğe göre EN, tamamlayıcı PN ve TPN dallarını çizin. [[K7 s. 2313]]</div>
<div class="note plain"><b>Olası ek sorular.</b> Periferik PN’de neden daha fazla sıvı gerekir? [[K7 s. 2314]] Solunum katsayısının 1’i aşması hangi metabolik süreci düşündürür? [[K7 s. 2316]] TPN kesildiğinde hangi yönde glukoz değişimi beklersiniz? [[K7 s. 2318]]</div></section>
<section class="wrap blk ders-sec" id="yb03-ozet"><h2>Özet</h2><ul class="ozet">
<li>Önceden iyi beslenenlerde postoperatif açlık beş günü geçmeden, ağır malnütrisyonda ve süren kritik hastalıkta gecikmeden destek başlanır. [[K7 s. 2312]]</li>
<li>Kritik hastada gerekli ilk resüsitasyonun ardından bağırsak işlevselse enteral yol önceliklidir. [[K7 s. 2313]]</li>
<li>Yüksek aspirasyon riskinde postpilorik yerleşim tercih edilir ve ilk beslemeden önce tüpün yeri doğrulanır. [[K7 s. 2313–2314]]</li>
<li>TPN hattı mümkünse beslenmeye ayrılır ve kateter bakımında asepsi gözetilir. [[K7 s. 2314]]</li>
<li>TPN alan cerrahi hastasında fosfat eksikliği solunum kaslarının işlevini etkileyebilir, infüzyon kararı ise glukoz izlemiyle birlikte ele alınır. [[K7 s. 2318]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="03"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/yogun/02c">← Alkaloz, asit–baz bozukluklarının tanısı ve kan gazı ölçümü</a><a href="#/dersler/yogun/04a">Sonraki: Solunum yetmezliği, pulmoner ödem, boğulma ve duman inhalasyonu →</a></nav></section>`
};
