VERI.sorular = VERI.sorular || {};
const YB01D_OKUMA = {
  olcum: [
    'Albümin azalınca proteine bağlı kalsiyum azalır ve total ölçüm düşer, ancak serbest fraksiyon korunur. [[K7 s. 2181–2182]]',
    'pH yükselince proteinlere bağlanma artar ve hücrelerin kullanabildiği iyonize kalsiyum azalır. [[K7 s. 2182]]',
    'pH düştüğünde proteinden ayrılan kalsiyum serbest fraksiyona geçer, bu yüzden hiperkalsemide asidozdan kaçınılır. [[K7 s. 2182]][[K7 s. 2184]]',
  ],
  hiper: [
    'Semptomatik hastada önce salinle hacim açığını giderin, hacmi eksik hastada erken diüretik kalsiyumu daha da yükseltebilir. [[K7 s. 2183–2184]]',
    'Rehidrasyondan sonra kıvrım diüretiğiyle idrar çıkışını 200–300 mL/saat düzeyine çıkarırken idrarla kaybedilen potasyum ve magnezyumu izleyin. [[K7 s. 2183–2184]]',
    'Serum kalsiyumu yüksek kalabilir, özellikle 15 mg/dL üzerinde bifosfonat ya da kalsitonin gerekebilir ve kalp veya böbrek yetmezliğinde hemodiyaliz seçenekler arasındadır. [[K7 s. 2184]]',
  ],
  tuz: [
    'Klorür seçildiğinde %10 çözeltinin 10 mL’sindeki elementer kalsiyum miktarı 272 mg’dır, semptomatik hastada kitap 3–5 mL intravenöz uygulama tarif eder. [[K7 s. 2187]]',
    'Glukonat seçildiğinde aynı hacimdeki elementer kalsiyum miktarı 93 mg’a iner, semptomatik hastada kullanılan %10 çözelti hacmi 10–20 mL’dir. [[K7 s. 2187]]',
  ],
  fosfat: [
    'Alkaloz, insülin veya karbonhidrat alımı hücre dışındaki fosforun hücre içine geçmesine yol açabilir, plazmadaki ölçüm bu dağılım değişikliğini yansıtır. [[K7 s. 2189]]',
    'Hücre yıkımında ters yönde hareket eden fosfat plazmaya geçer ve kalsiyumu bağlayabilir, böbrekte kalsiyum fosfat çökelmesi hasarı ağırlaştırabilir. [[K7 s. 2186]]',
    'PTH proksimal tübülde fosfatın kana geri dönüşünü azaltır, idrarda fosfat atılımı artar ancak kemikten salınan fosfat bu etkiyi dengeleyebilir. [[K7 s. 2188]]',
  ],
  renal: [
    'Hücre dışı hacim azaldığında böbrek magnezyumu daha fazla geri emer, hipokalsemi ve PTH de geri emilimi artıran etkenler arasındadır. [[K7 s. 2191]]',
    'Akut hacim genişlemesinde böbreğin yanıtı ters yöndedir ve idrarla magnezyum atılımı artar, diüretikler de kaybı artırabilir. [[K7 s. 2191]]',
  ],
  toksisite: [
    'Hafif yükseklikte öncelikle alınan antasit veya laksatifleri sorgulayın, magnezyum kaynağının kesilmesi çoğu zaman yeterlidir. [[K7 s. 2192]]',
    'Toksisite bulgularında intravenöz kalsiyum çoğu klinik etkiyi geçici olarak antagonize eder, hastanın ventilasyon veya dolaşım desteğine gereksinimi olabilir. [[K7 s. 2192–2193]]',
    'Böbrek işlevi yeterliyse sıvı ve kıvrım diüretiği idrarla atılımı artırır, bu yolda idrar sondası ve seri kalsiyum ve magnezyum ölçümleri gerekir. [[K7 s. 2192–2193]]',
    'Belirgin böbrek işlev bozukluğunda veya böbrek yetmezliğinde magnezyumun uzaklaştırılması için diyaliz gerekir. [[K7 s. 2193]]',
  ],
  konduit: [
    'Üreterlerden gelen idrar izole ileum ansından geçerek ciltteki stomaya ulaşır, temas uzadığında asidoz olasılığı artar. [[K7 s. 2197–2198]]',
    'Üreterler konduitin proksimal ucuna bağlanır ve idrarı izole bağırsak segmentine taşır. [[K7 s. 2197]]',
    'İdrar ileal mukozayla temas ederken klorür emilir ve lümene bikarbonat verilir. [[K7 s. 2197]]',
    'Konduitin distal ucu ciltten çıkarılarak stoma oluşturulur, olguda ilk adım serbest drenajı değerlendirmektir. [[K7 s. 2197–2198]]',
  ],
};
(() => {
  const onerme = (t, d, n) => ({ t, d, n });
  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, onermeler, kagit: 'Paper B · Yoğun bakım' });
  VERI.sorular['yb01d-1'] = soru(1, 'Kalsiyumun ölçümü ve tedavisi', '[[K7 s. 2181–2187]]', [
    onerme('Albümin düşüşü tek başına iyonize kalsiyumu düşürür.', false, 'Albümin değişikliği total kalsiyuma yansır, iyonize fraksiyon korunur. [[K7 s. 2181–2182]]'),
    onerme('Alkaloz iyonize kalsiyumu azaltabilir.', true, 'pH yükseldikçe proteine bağlanan kalsiyum artar. [[K7 s. 2182]]'),
    onerme('Hiperkalsemide diüreze rehidrasyondan önce başlanır.', false, 'Erken diürez hacim açığını ve hiperkalsemiyi ağırlaştırabilir. [[K7 s. 2183–2184]]'),
    onerme('İntravenöz kalsiyum ve bikarbonat aynı çözeltide çökelebilir.', true, 'Çökelme riski nedeniyle kalsiyum bikarbonatlı veya fosfatlı çözeltilerle birlikte verilmez. [[K7 s. 2187]]'),
    onerme('Eşit hacimdeki %10 kalsiyum glukonat ve %10 kalsiyum klorür eşit miktarda kalsiyum içerir.', false, '10 mL içinde sırasıyla 93 ve 272 mg kalsiyum bulunur. [[K7 s. 2187]]'),
  ]);
  VERI.sorular['yb01d-2'] = soru(2, 'Fosfatın dağılımı ve replasmanı', '[[K7 s. 2188–2191]]', [
    onerme('Karbonhidrat alımı plazma fosforunu geçici olarak düşürebilir.', true, 'Fosforun hücreye girişi ölçümü etkilediğinden açlık örneği tercih edilir. [[K7 s. 2188–2189]]'),
    onerme('PTH proksimal tübülde fosfat geri emilimini artırır.', false, 'PTH proksimal geri emilimi baskılayarak idrarla fosfat kaybını artırır. [[K7 s. 2188]]'),
    onerme('Belirgin hiperfosfatemi akut hipokalsemiye yol açabilir.', true, 'Fosfat plazmadaki iyonize kalsiyumu bağlayabilir. [[K7 s. 2189]]'),
    onerme('Ağır hipofosfatemide ameliyat sonrası mekanik ventilasyon gerekebilir.', true, 'Kas güçsüzlüğü solunum desteğini gerekli kılabilir. [[K7 s. 2191]]'),
    onerme('Hafif, belirtisiz hipofosfatemide öncelik intravenöz replasmandır.', false, 'Parenteral replasmanın riskleri nedeniyle genellikle oral yol tercih edilir. [[K7 s. 2190]]'),
  ]);
  VERI.sorular['yb01d-3'] = soru(3, 'Magnezyum ve perioperatif izlem', '[[K7 s. 2191–2195]]', [
    onerme('Magnezyum toksisitesinde intravenöz kalsiyum vücuttaki fazla magnezyumu uzaklaştırır.', false, 'Kalsiyum toksik etkilerin çoğunu geçici olarak antagonize eder. [[K7 s. 2192]]'),
    onerme('Hipermagnezemide QRS genişleyebilir.', true, 'PR uzaması ve QRS genişlemesi görülebilir. [[K7 s. 2192]]'),
    onerme('Hipermagnezemide nondepolarizan kas gevşetici dozu azaltılır.', true, 'Magnezyum nöromüsküler blok etkisini güçlendirir. [[K7 s. 2191–2193]]'),
    onerme('Hipomagnezemi böbrekten potasyum kaybına eşlik edebilir.', true, 'Renal potasyum kaybı birlikte görülen hipokalemiyi açıklar. [[K7 s. 2194]]'),
    onerme('Nöbetle seyreden hipomagnezemide magnezyum sülfat intravenöz verilir.', true, 'Ciddi bulguda 1–2 g magnezyum sülfat 10–60 dakikada uygulanır. [[K7 s. 2195]]'),
  ]);

  const nav = [
    ['denge', 'Kalsiyum ölçümü'], ['hiper', 'Hiperkalsemi'], ['hipo', 'Hipokalsemi'],
    ['fosfor', 'Fosfor'], ['magnezyum', 'Magnezyum dengesi'], ['mgklinik', 'Magnezyum bozuklukları'],
    ['vaka', 'İleal konduit'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Özet'],
  ];
  const sekil = (id, baslik) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb01d_${id}">${YB01D_OKUMA[id].map(metin => '<p>' + metin + '</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  SAYFALAR['dersler/yogun/01d'] = {
    grup: 'dersler', eyebrow: 'Yoğun bakım · Bölüm 1 · Ders 01d', baslik: 'Kalsiyum, fosfor ve magnezyum bozuklukları',
    lede: 'Düşük total kalsiyum ne zaman tedavi gerektirir? Fosfat ya da magnezyumdaki bir değişiklik, aynı hastanın kalbini, solunum kaslarını ve anesteziye yanıtını nasıl etkiler?',
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${nav.map(([id, ad]) => `<button type="button" data-scroll="yb01d-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="yb01d-denge"><h2>Kalsiyum sonucunu hangi fraksiyon açıklar?</h2>
<p class="intro">Plazmadaki kalsiyumun yaklaşık yarısı serbesttir ve fizyolojik etkiyi en iyi bu iyonize fraksiyon gösterir. [[K7 s. 2181]]</p>
${sekil('olcum','pH değişimi iyonize kalsiyumu ne kadar etkiler?')}
<ul><li><b>Total kalsiyum.</b> Normal aralık 8,5–10,5 mg/dL (2,1–2,6 mmol/L) olup ölçüm serbest, proteine bağlı ve kompleks hâlindeki kalsiyumu birlikte kapsar. [[K7 s. 2181]] Yaklaşık %40’ı başta albümin olmak üzere proteinlere bağlıdır, %10’u sitrat ve amino asitler gibi anyonlarla kompleks oluşturur. [[K7 s. 2181]]</li>
<li><b>İyonize kalsiyum.</b> Normal plazma düzeyi 4,75–5,3 mg/dL (1,19–1,33 mmol/L) olarak verilir. [[K7 s. 2181]] Albümin her 1 g/dL arttığında veya azaldığında total kalsiyum aynı yönde yaklaşık 0,8–1,0 mg/dL değişir, iyonize kalsiyum bundan etkilenmez. [[K7 s. 2181–2182]]</li>
<li><b>Proteinlere bağlanma.</b> pH her 0,1 birim azaldığında iyonize kalsiyum yaklaşık 0,16 mg/dL artar, pH aynı miktarda yükseldiğinde ise yaklaşık 0,16 mg/dL düşer. [[K7 s. 2182]]</li></ul>
<h3>Bağırsaktan böbreğe günlük denge</h3>
<p>Erişkin günde ortalama 600–800 mg kalsiyum alır ve emilim ağırlıkla proksimal ince bağırsakta gerçekleşir. [[K7 s. 2181]] Bağırsağa salgılanan miktar emilimden bağımsız ve görece sabit görünür, alınan kalsiyumun %80’e kadarı dışkıyla kaybedilir. [[K7 s. 2181]]</p>
<p>Emilmiş kalsiyumun başlıca atılım yolu böbrektir ve idrardaki miktar ortalama 100 mg/gün olup 50 mg/günden 300 mg/günün üzerine kadar değişebilir. [[K7 s. 2181]] Süzülebilir kalsiyumun %98’i geri emilir ve proksimal tübül ile Henle kulpunun çıkan kolunda geri emilim sodyumu izler. [[K7 s. 2181]]</p>
<p>Distal tübülde sodyum geri emilimini aldosteron, kalsiyum geri emilimini paratiroid hormon (PTH) düzenler. [[K7 s. 2181]] PTH yükseldiğinde distal geri emilim artar ve idrarla kalsiyum kaybı azalır. [[K7 s. 2181]] <a href="#/dersler/fizyoloji/68">Renal filtrasyon ve geri emilim</a></p>
<p>Hücre dışı sıvıya kalsiyum bağırsaktan ve kemik rezorpsiyonundan gelir, ancak kemikteki kalsiyumun yalnız %0,5–1’i bu sıvıyla değişime açıktır. [[K7 s. 2182]] Kemiğe çökelme, idrar, bağırsak salgısı ve ter hücre dışı havuzdan çıkış yollarıdır. [[K7 s. 2182]] PTH, D vitamini ve kalsitonin bu dengeyi başlıca kemik, distal tübül ve ince bağırsak üzerinden düzenler. [[K7 s. 2182]]</p></section>

<section class="wrap blk ders-sec" id="yb01d-hiper"><h2>Hiperkalsemide önce hacim, ardından kalsiyum atılımı</h2>
<p class="intro">Semptomatik hiperkalsemide hızla tedavi gerekir, ancak hacim açığı kapatılmadan verilen diüretik hiperkalsemiyi ağırlaştırabilir. [[K7 s. 2183–2184]]</p>
${sekil('hiper','Semptomatik hiperkalsemide karar sırası')}
<h3>Kaynağı ayırt edin</h3>
<ul><li><b>Paratiroid.</b> Primer hiperparatiroidide PTH iyonize kalsiyuma göre uygunsuz yüksektir. [[K7 s. 2182]] Sekonder biçimde kronik böbrek yetmezliği veya malabsorpsiyonun yol açtığı kronik hipokalsemi PTH’yi yükseltir. [[K7 s. 2182]] Uzun süren uyarı bazen otonom salgıya dönüşür ve tersiyer hiperparatiroidide iyonize kalsiyum normal ya da yüksek bulunur. [[K7 s. 2182]]</li>
<li><b>Malignite.</b> Kemik yıkımı, tümörden salınan PTH benzeri maddeler, sitokinler ve prostaglandinler tek başına veya birlikte etkili olabilir, bu nedenle kemik metastazı şart değildir. [[K7 s. 2183]] Akut tehdit giderilince PTH ölçümü, olguların yaklaşık %90’ını açıklayan iki nedeni ayırmada en yararlı testtir. [[K7 s. 2184]] Malignitede PTH genellikle baskılı, hiperparatiroidide yüksektir. [[K7 s. 2184]]</li>
<li><b>Kemik ve bağırsak.</b> Paget hastalığı ve uzun süreli hareketsizlik kemikten kalsiyum geçişini artırabilir. [[K7 s. 2183]] Süt-alkali sendromunda fazla kalsiyum alımı, D vitamini fazlalığında veya sarkoidoz ve tüberküloz gibi granülomatöz hastalıklarda artmış bağırsak emilimi öne çıkar. [[K7 s. 2182–2183]] Granülomatöz hastalıkta D vitaminine duyarlılık artmıştır. [[K7 s. 2183]]</li>
<li><b>Diğer nedenler.</b> Adrenal yetmezlik, tiyazid diüretikleri ve lityum da ayırıcı tanıya girer. [[K7 s. 2183]]</li></ul>
<h3>Başvuru ve tedavi</h3>
<p>İştahsızlık, bulantı, kusma, güçsüzlük ve poliüri sıktır, başlangıçtaki hipertansiyonu hipovolemi izleyebilir. [[K7 s. 2183]] Ataksi, irritabilite, letarji veya konfüzyon hızla komaya ilerleyebilir. [[K7 s. 2183]] ST segmenti ve QT aralığı kısalır, kalbin dijitale duyarlılığı artar ve pankreatit, peptik ülser veya böbrek yetmezliği gelişebilir. [[K7 s. 2183]]</p>
<ol><li><b>Hacmi yerine koyun.</b> Kitap intravenöz salinle rehidrasyonun ardından kıvrım diüretiğiyle idrar çıkışını 200–300 mL/saate ulaştırmayı tarif eder. [[K7 s. 2183]] Diürez sırasında böbrekten potasyum ve magnezyum kaybı beklendiğinden her ikisini seri ölçün ve gerekirse intravenöz yerine koyun. [[K7 s. 2184]]</li>
<li><b>Yanıtı değerlendirin.</b> Dolaşım ve nörolojik komplikasyon riski azalırken serum kalsiyumu yüksek kalabilir. [[K7 s. 2184]] Özellikle &gt;15 mg/dL düzeyinde salin ve furosemidden sonra çoğunlukla bifosfonat veya kalsitonin gerekir, intravenöz pamidronat ve etidronat kullanılan bifosfonatlardır. [[K7 s. 2184]]</li>
<li><b>Eliminasyon ve nedene yönelik tedavi.</b> Hemodiyaliz ağır hiperkalsemiyi etkili biçimde düzeltir ve kalp ya da böbrek yetmezliğinde gerekebilir. [[K7 s. 2184]] D vitamini aracılı hiperkalsemide, örneğin granülomatöz hastalıkta, glukokortikoid düşünülebilir. [[K7 s. 2184]]</li></ol>
<p><b>Anestezi.</b> Belirgin hiperkalsemi tıbbi acildir ve elektif anesteziden önce düzeltilmelidir. [[K7 s. 2184]] Cerrahi bekleyemiyorsa salin diürezini sürdürün, hipovolemiyi önleyin ve özellikle kalp veya böbrek işlevi bozuksa sıvı ve hemodinami yönetimini hedefe göre yönlendirin. [[K7 s. 2184]]</p>
<p>İyonize kalsiyumu yakından, potasyum ve magnezyumu seri izleyin. [[K7 s. 2184]] Anesteziklere ve nöromüsküler blokerlere yanıt öngörülemez, genel anestezide ventilasyonu kontrol ederek iyonize kalsiyumu daha da yükseltecek asidozdan kaçının. [[K7 s. 2184]]</p></section>

<section class="wrap blk ders-sec" id="yb01d-hipo"><h2>Hipokalsemide tanı ve acil replasman</h2>
<p class="intro">Tanı iyonize kalsiyuma dayanır, doğrudan ölçüm yapılamıyorsa total kalsiyumu düşük albümine göre düzeltin. [[K7 s. 2185]]</p>
${sekil('tuz','Aynı konsantrasyondaki iki kalsiyum tuzunu karşılaştırın')}
<h3>Kalsiyum neden düşer?</h3>
<ul><li><b>PTH eksikliği veya direnci.</b> Semptomatik olgularda sık görülen hipoparatiroidi cerrahiye bağlı, idiyopatik veya en sık adrenal yetmezliğin eşlik ettiği çoklu endokrin bozukluğun parçası olabilir. [[K7 s. 2185–2186]] Magnezyum eksikliği hem PTH salınımını hem de PTH’nin kemikteki etkisini azaltabilir, sepsiste de PTH salınımı sıklıkla baskılanır. [[K7 s. 2186]] Psödohipoparatiroidide ailesel PTH yanıtsızlığı vardır. [[K7 s. 2186]]</li>
<li><b>D vitamini ve fosfat.</b> Yetersiz beslenme, gastrektomi veya kısa bağırsak sonrası malabsorpsiyon, inflamatuvar bağırsak hastalığı ve D vitamini metabolizmasındaki bozukluk eksikliğe yol açabilir. [[K7 s. 2185–2186]] Hiperfosfatemi özellikle kronik böbrek yetmezliğinde sık bir hipokalsemi nedenidir. [[K7 s. 2186]]</li>
<li><b>Şelasyon ve çökelme.</b> Hızlı ve çoklu eritrosit transfüzyonunda koruyucu sitrat kalsiyumu bağlar, büyük hacimli albüminin hızla verilmesi de iyonize kalsiyumu geçici olarak düşürebilir. [[K7 s. 2185–2186]] Pankreatitte lipolitik enzimler ve yağ nekrozu sonrasında kalsiyumun yağlarla sabun oluşturduğu düşünülür, yağ embolisinde benzer mekanizma olasıdır. [[K7 s. 2186]] Rabdomiyolizde hasarlı kasta çökelme ve akut böbrek hasarını önlemek için uygulanan zorlu diürez ayrı ayrı veya birlikte rol oynayabilir. [[K7 s. 2186]]</li>
<li><b>Daha seyrek.</b> Kalsitonin salgılayan medüller tiroid karsinomu ve osteoblastik meme veya prostat metastazları hipokalsemiye neden olabilir. [[K7 s. 2186]] Heparin, protamin ya da glukagon sonrası geçici düşüş görülebilir. [[K7 s. 2186]]</li></ul>
<div class="note"><b>Tümör lizisinde böbrek neden hızla kötüleşir?</b> Kemoterapi veya radyoterapi sonrası hızlı hücre yıkımı potasyum, fosfor ve nükleik asitleri hücre dışına taşır ve düzenleyici mekanizmaların kapasitesini aşar. [[K7 s. 2186]] En sık onkolojik acil olan bu sendromun sıklığı bazı kanserlerin tedavisinde %25’e ulaşabilir. [[K7 s. 2186]]
<p>Nükleik asitlerin yıkımı akut ürik asit nefropatisine yol açınca böbreğin potasyum ve fosfat atma kapasitesi azalır veya kaybolur. [[K7 s. 2186]] Fosfat kalsiyumu bağlayarak akut hipokalsemi yapar, böbrekte çöken kalsiyum fosfat hasarı ilerletir. [[K7 s. 2186]] Akut hipokalsemi ve hiperkalemi güçsüzlük, tetani, aritmi, nöbet ve ölümle sonuçlanabilir. [[K7 s. 2186]]</p></div>
<p><b>Yatak başında.</b> Parestezi, konfüzyon, karpopedal spazm (Trousseau), masseter spazmı (Chvostek), laringospazma bağlı stridor ve nöbet görülebilir, biliyer kolik ve bronkospazm da bildirilmiştir. [[K7 s. 2187]] Kardiyak irritabilite ve QT uzamasının derecesi kalsiyum düşüşüyle örtüşmeyebilir. [[K7 s. 2187]] Kontraktilitenin azalması hipotansiyon veya kalp yetmezliği yapabilir, digoksin ve β-adrenerjik agonistlere yanıt zayıflayabilir. [[K7 s. 2187]]</p>
<ul><li><b>Semptom varsa.</b> Gecikmeden intravenöz %10 kalsiyum klorür 3–5 mL veya %10 kalsiyum glukonat 10–20 mL verilir. [[K7 s. 2187]] Her iki çözeltinin 10 mL’si karşılaştırıldığında klorür 272 mg, glukonat 93 mg Ca²⁺ içerir. [[K7 s. 2187]]</li>
<li><b>Uygulama ve izlem.</b> Kalsiyum, çökelme riski nedeniyle bikarbonat veya fosfat içeren çözeltilerle birlikte verilmemelidir. [[K7 s. 2187]] Seri iyonize kalsiyum ölçümü zorunludur, gerekirse bolus tekrarlanır veya elementer Ca²⁺ olarak 1–2 mg/kg/saat infüzyon kullanılır. [[K7 s. 2187]] Plazma magnezyumunu da kontrol edin, kronik hipokalsemide oral kalsiyum karbonat ve D vitamini genellikle yeterlidir. [[K7 s. 2187]]</li>
<li><b>Ameliyatta.</b> Belirgin hipokalsemiyi önceden düzeltin, öyküsü olanlarda ameliyat sırasında seri iyonize kalsiyum ölçün ve daha fazla düşüşü önlemek için alkalozdan kaçının. [[K7 s. 2187]] Hızlı sitratlı kan ürünü ya da yüksek hacimli albümin sonrası intravenöz kalsiyum gerekebilir. [[K7 s. 2187]] Anesteziklerin negatif inotropisi güçlenebilir, kas gevşeticilere yanıt değişken olduğu için sinir stimülatörüyle izleyin. [[K7 s. 2187]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb01d-fosfor"><h2>Fosfor hangi yöne hareket ediyor?</h2>
<p class="intro">Plazma fosforu, vücut fosforunun çok küçük bir bölümünü gösterir ve alımdan, böbrekle atılımdan veya hücre içine geçişten etkilenir. [[K7 s. 2188–2189]]</p>
${sekil('fosfat','Fosfat hareketini ve klinik sonucunu izleyin')}
<h3>Ölçümü yorumlayın</h3>
<p>Toplam fosforun yaklaşık %85’i kemikte, %15’i hücre içinde ve yalnız %0,1’i hücre dışı sıvıdadır. [[K7 s. 2188]] Fosfor, hücre zarları ve organellerdeki fosfolipit ve fosfoproteinlerin, protein sentezi ve çoğalmada kullanılan fosfonükleotitlerin ve enerji depolayan ATP’nin yapısına girer. [[K7 s. 2188]]</p>
<p>Erişkinin günlük alımı 800–1500 mg’dır ve yaklaşık %80’i proksimal ince bağırsakta emilir, D vitamini emilimi artırır. [[K7 s. 2188]] Vücut fosforunu düzenleyen başlıca organ böbrektir ve idrarla atılan miktar hem alıma hem plazma düzeyine bağlıdır. [[K7 s. 2188]] PTH proksimal tübülde geri emilimi azaltır, ancak kemikten fosfat salınması bu kaybı dengeleyebilir. [[K7 s. 2188]]</p>
<ul><li><b>Hangi biçim?</b> Plazmanın organik fosforu çoğunlukla fosfolipittir, inorganik fraksiyonun ise %80’i böbrekte süzülebilir ve %20’si proteine bağlıdır. [[K7 s. 2188]] İnorganik fosfat başlıca H₂PO₄⁻ ve HPO₄²⁻ hâlindedir, bu iki biçimin oranı 1:4’tür. [[K7 s. 2188]]</li>
<li><b>Hangi örnek?</b> Sonuç elementer fosforun kütlesi olarak bildirilir ve yakın zamanda karbonhidrat alınması geçici düşüş yaptığından genellikle açlık örneği kullanılır. [[K7 s. 2188]] Erişkin plazmasında 2,5–4,5 mg/dL (0,8–1,45 mmol/L) normaldir, çocuklarda 6 mg/dL’ye ulaşabilir. [[K7 s. 2188]]</li>
<li><b>Hormon yanıtı.</b> Düşük fosfat D vitamini üretimini artırır, yüksek fosfat ise baskılar. [[K7 s. 2188]] Bu baskılanma kronik böbrek hastalığında sekonder hiperparatiroidi gelişmesine katkıda bulunur. [[K7 s. 2188]] <a href="#/dersler/klinik/11b">Böbrek yetmezliğinin sistemik etkileri</a></li></ul>
<h3>Yüksek fosfat bulunduğunda</h3>
<p>Fosfatlı laksatiflerin aşırı kullanımı veya fazla potasyum fosfat verilmesi yükü artırır, kronik böbrek hastalığı atılımı azaltır, tümör lizisi ise hücre içi fosfatı serbestleştirir. [[K7 s. 2189]] Yüksekliğin kendisine bağlanan doğrudan bir işlev bozukluğu tanımlanmamıştır, ancak kalsiyumun bağlanması hipokalsemiye, parankim ve tübüllerde kalsiyum fosfat birikmesi akut böbrek hasarına yol açabilir. [[K7 s. 2189]]</p>
<p>Kronik böbrek hastalığı ve böbrek yetmezliğinde yüksek fosfat artmış mortaliteyle ilişkilidir. [[K7 s. 2189]] Diyette kısıtlama, fosfat bağlayıcıları ve diyaliz tek başına veya birlikte kullanılır, kitap bağlayıcı antasitlere alüminyum hidroksit ve alüminyum karbonatı örnek verir. [[K7 s. 2189]] Anesteziyle özgül bir etkileşim tanımlanmamıştır, ancak böbrek işlevi değerlendirilmeli ve hipokalsemi dışlanmalıdır. [[K7 s. 2189]]</p>
<h3>Düşük fosfatta kayıp mı, hücreye geçiş mi?</h3>
<ul><li><b>Dağılım.</b> Alkaloz, karbonhidrat alımı veya insülin verilmesinden sonra fosfor hücre içine geçebilir. [[K7 s. 2189]]</li>
<li><b>Negatif denge.</b> Yüksek doz alüminyumlu veya magnezyumlu antasit, ağır yanık, total parenteral beslenmede yetersiz fosfor desteği, diyabetik ketoasidoz, alkol yoksunluğu ve uzun süren solunumsal alkaloz ağır hipofosfatemiyle sonuçlanabilir. [[K7 s. 2189–2190]] Metabolik alkalozda bu derecede düşüş seyrektir. [[K7 s. 2190]]</li>
<li><b>Ağırlık.</b> Hafif ve orta hipofosfatemi (1,5–2,5 mg/dL) genellikle belirtisizdir, &lt;1,0 mg/dL düzeyi kritik hastalarda artmış morbidite ve mortaliteyle ilişkilidir. [[K7 s. 2190]] Düşüklüğün bu sonuçlara bağımsız katkısı mı olduğu, yoksa hastalık ağırlığını mı gösterdiği belirsizdir. [[K7 s. 2190]]</li></ul>
<div class="note"><b>Atlas notu</b><p>Kitap ağır hipofosfatemi için &lt;1,0 mg/dL karşısına &lt;0,3 mmol/dL yazar. [[K7 s. 2190]] Elementer fosfor için doğru dönüşüm yaklaşık &lt;0,32 mmol/L’dir, aynı sayfanın replasman paragrafında da bu birim kullanılır. [[K7 s. 2188–2190]]</p></div>
<ul><li><b>Oksijen ve kan hücreleri.</b> Eritrositte 2,3-difosfogliserat azalması oksijen sunumunu bozabilir, ayrıca hemoliz, lökosit ve trombosit işlev bozukluğu bildirilmiştir. [[K7 s. 2190]]</li>
<li><b>Kas, kalp ve diğer organlar.</b> Kardiyomiyopati, aritmi, iskelet kası miyopatisi, solunum yetmezliği, rabdomiyoliz, ensefalopati, kemik demineralizasyonu, metabolik asidoz ve karaciğer işlev bozukluğu ağır düşüklüğe eşlik edebilir. [[K7 s. 2190]]</li>
<li><b>Replasman yolu.</b> Oral fosfat genellikle tercih edilir ve emilimi için D vitamini gerekir. [[K7 s. 2190]] Parenteral fosfat kalsiyumla çökerek hipokalsemi yapabilir, ayrıca hiperfosfatemi, hipomagnezemi ve hipotansiyon riskini artırır. [[K7 s. 2190]] İntravenöz yol genellikle belirtili hipofosfatemi veya çok düşük fosfat düzeyleri (&lt;0,32 mmol/L) için ayrılır. [[K7 s. 2190]]</li>
<li><b>Anestezi.</b> Fosforun daha fazla düşmesini önlemek için hiperglisemi ve solunumsal alkalozdan kaçının. [[K7 s. 2190–2191]] Kas gevşetici verildiğinde nöromüsküler işlevi yakından izleyin, ağır hipofosfatemide güçsüzlük ameliyat sonrası mekanik ventilasyon gerektirebilir. [[K7 s. 2191]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb01d-magnezyum"><h2>Magnezyum dengesini hangi organ belirler?</h2>
<p class="intro">Magnezyum çok sayıda enzim yolunda kofaktördür ve toplam deponun yalnız %1–2’si hücre dışı sıvıda, %67’si kemikte, kalan %31’i hücre içindedir. [[K7 s. 2191]]</p>
<ul><li><b>Hacim kaybı.</b> Mg²⁺ geri emilimi artar. [[K7 s. 2191]]</li><li><b>Akut hacim genişlemesi.</b> İdrarla Mg²⁺ atılımı artar. [[K7 s. 2191]]</li></ul>
${sekil('renal','Süzülen magnezyum nefronun neresinde geri emilir?')}
<ul><li><b>Giriş ve çıkış.</b> Erişkinde günlük ortalama alım 20–30 mEq (240–370 mg) olup yalnız %30–40’ı, ağırlıklı olarak distal ince bağırsakta emilir. [[K7 s. 2191]] Başlıca eliminasyon yolu böbrektir ve idrarla günde ortalama 6–12 mEq atılır. [[K7 s. 2191]] Süzülen magnezyumun %25’i proksimal tübülde, %50–60’ı Henle kulpunun kalın çıkan kolunda geri emilir. [[K7 s. 2191]]</li>
<li><b>Geri emilimi artıranlar.</b> Hipomagnezemi, PTH, hipokalsemi, hücre dışı sıvı hacminde azalma ve metabolik alkaloz böbrekte magnezyum tutulmasını artırır. [[K7 s. 2191]]</li>
<li><b>Atılımı artıranlar.</b> Hipermagnezemi, akut hacim genişlemesi, aldosteron, hiperkalsemi, ketoasidoz, diüretikler, fosfat eksikliği ve alkol alımı idrarla magnezyum kaybını artırır. [[K7 s. 2191]]</li>
<li><b>Ölçüm.</b> Bağırsak emilimi, kemikte depolanma ve böbrekten atılım plazma düzeyini 1,7–2,1 mEq/L (0,7–1 mmol/L veya 1,7–2,4 mg/dL) aralığında tutar. [[K7 s. 2192]] Plazmadaki magnezyumun yaklaşık %50–60’ı bağlanmamıştır ve difüze olabilir. [[K7 s. 2192]]</li></ul>
<h3>Anestezi sırasında magnezyumun etkisi</h3>
<p>Magnezyum anestezik gereksinimini ve nosisepsiyonu azaltır, laringoskopi ve entübasyona kardiyovasküler yanıtı hafifletir, nöromüsküler blokerlerin etkisini güçlendirir. [[K7 s. 2191]] Öne sürülen mekanizmalar merkezi nörotransmiter salınımının değişmesi, adrenal medulladan katekolamin salınımının sınırlanması ve damar düz kasında kalsiyum etkisinin antagonize edilmesidir. [[K7 s. 2191]]</p>
<p>Presinaptik uçta kalsiyuma bağlı asetilkolin salınımı azalır, motor son plağın asetilkoline duyarlılığı azalabilir ve kas hücresinin membran potansiyeli değişebilir. [[K7 s. 2191]] Magnezyum, eksiklik tedavisine ek olarak preeklampsi ve eklampside, torsades de pointes ve digoksine bağlı kardiyak taşiaritmilerde kullanılır. [[K7 s. 2191]]</p></section>

<section class="wrap blk ders-sec" id="yb01d-mgklinik"><h2>Magnezyum fazlalığında ve eksikliğinde yaklaşım</h2>
<p class="intro">Magnezyum toksisitesinde ilk karar klinik bulgulara ve böbreğin fazla magnezyumu uzaklaştırabilmesine bağlıdır. [[K7 s. 2192–2193]]</p>
${sekil('toksisite','Magnezyum toksisitesinde hangi müdahale neyi değiştirir?')}
<h3>Yüksek magnezyum</h3>
<p>Başlıca neden fazla alım (örneğin magnezyum hidroksitli antasit veya laksatif), böbrek işlev bozukluğu (glomerüler filtrasyon hızı &lt;30 mL/dk) veya ikisinin birlikteliğidir. [[K7 s. 2192]] Daha seyrek olarak adrenal yetmezlik, hipotiroidi, rabdomiyoliz ve lityum kullanımı rol oynar. [[K7 s. 2192]] Preeklampsi veya eklampsi için verilen magnezyum sülfat hem annede hem fetüste hipermagnezemi yapabilir. [[K7 s. 2192]]</p>
<ul><li><b>Bulgular.</b> Hiporefleksi, sedasyon, kas güçsüzlüğü ve solunum depresyonu tipiktir. [[K7 s. 2192]] Vazodilatasyon, bradikardi ve miyokart depresyonu hipotansiyona yol açabilir, EKG’de PR uzayabilir ve QRS genişleyebilir. [[K7 s. 2192]] Ağır toksisitede solunum ve kalp durması gelişebilir. [[K7 s. 2192]]</li>
<li><b>Kaynağı kesin ve etkileri antagonize edin.</b> Görece hafif yükseklikte antasidi veya laksatifi kesmek genellikle yeterlidir. [[K7 s. 2192]] Daha yüksek düzeyde, özellikle klinik toksisite varsa intravenöz kalsiyum etkilerin çoğunu geçici olarak antagonize edebilir. [[K7 s. 2192]]</li>
<li><b>Eliminasyon.</b> Böbrek işlevi yeterliyse intravenöz sıvı replasmanı ve kıvrım diüretiğiyle zorlu diürez magnezyum atılımını artırır. [[K7 s. 2192]] Acil diürezde idrar sondası gerekir, Ca²⁺ ve Mg²⁺ seri ölçülür ve hedefe yönelik hemodinami ve sıvı yönetimi düşünülür. [[K7 s. 2192–2193]] Belirgin böbrek işlev bozukluğu veya yetmezliğinde diyaliz gerekir, ayrıca solunum veya dolaşım desteği gerekebilir. [[K7 s. 2193]]</li>
<li><b>Anestezi.</b> EKG, kan basıncı ve nöromüsküler işlev yakından izlenir. [[K7 s. 2193]] Anesteziklerin vazodilatör ve negatif inotrop etkilerinde artış beklenir, nondepolarizan nöromüsküler blokerlerin dozu azaltılır. [[K7 s. 2193]]</li></ul>
<h3>Düşük magnezyum</h3>
<p>Hipomagnezemi büyük kardiyotorasik veya abdominal girişimlerde sık görülür, yoğun bakımdaki sıklığı %50’yi aşabilir ve potasyum veya fosfor eksikliği eşlik edebilir. [[K7 s. 2193]] Kardiyopulmoner baypasta hemodilüsyon, albümin, transfüzyon ve pompa başlangıç sıvısındaki diğer bileşenler nedeniyle ameliyat sırasında destek verilmezse hipomagnezemi sıktır. [[K7 s. 2193]]</p>
<ul><li><b>Alım veya emilim azlığı.</b> Beslenmeyle yetersiz alım, malabsorpsiyon, ince bağırsak veya safra fistülü, uzun süreli nazogastrik aspirasyon, ağır kusma ya da ishal ve kronik laksatif kötüye kullanımı sorgulanır. [[K7 s. 2193–2194]] Uzun süreli proton pompası inhibitörü kullanımıyla ilişkili olgularda bağırsak emiliminin azaldığı düşünülür, ancak bu hastalarda prevalans muhtemelen %1’in altındadır. [[K7 s. 2193]]</li>
<li><b>Böbrekten kayıp.</b> Diürez, obstrüksiyonun giderilmesi sonrası diürez, diyabetik ketoasidoz, hiperparatiroidi, hiperaldosteronizm, hipofosfatemi ve nefrotoksik ilaçlar böbrekten kayba neden olabilir. [[K7 s. 2194]] Etanol, teofilin, diüretikler, sisplatin, aminoglikozidler, siklosporin, amfoterisin B, pentamidin ve granülosit koloni uyarıcı faktör renal magnezyum kaybını artırabilir. [[K7 s. 2193]]</li>
<li><b>Birden fazla mekanizma.</b> Kronik alkol kullanımı, protein ve enerji malnütrisyonu, hipertiroidi, pankreatit ve yanıkta birden çok etken birlikte rol oynayabilir. [[K7 s. 2194]]</li></ul>
<p>Çoğu hasta belirtisizdir, ancak güçsüzlük, fasikülasyon, parestezi, konfüzyon, ataksi ve nöbet görülebilir. [[K7 s. 2194]] PTH salgısı azalınca hipokalsemi, böbrekten potasyum kaybıyla hipokalemi gelişebilir. [[K7 s. 2194]] Kalpte aritmi ve digoksin toksisitesinde artış görülür, hipokalemi ikisini de ağırlaştırır, atriyal fibrilasyon daha sık görülür ve PR ile QT aralıkları uzayabilir. [[K7 s. 2194–2195]]</p>
<p><b>Replasman.</b> Belirtisiz hastada oral veya intramüsküler tedavi kullanılabilir. [[K7 s. 2195]] Nöbet gibi ciddi bulgularda intravenöz magnezyum sülfat 1–2 g (8–16 mEq veya 4–8 mmol) 10–60 dakikada verilir. [[K7 s. 2195]]</p>
<p><b>Cerrahi öncesi.</b> Özgül bir anestezik etkileşim tanımlanmamıştır, ancak eşlik eden hipokalemi, hipofosfatemi ve hipokalsemi düzeltilmelidir. [[K7 s. 2195]] İzole hipomagnezemi de aritmi riski nedeniyle elektif girişimden önce düzeltilir. [[K7 s. 2195]] Magnezyumun kendine özgü antiaritmik ve olası serebral koruyucu etkileri vardır, kalp cerrahisinde sıklıkla önleyici amaçla verilir. [[K7 s. 2195]]</p></section>

<section class="wrap blk ders-sec" id="yb01d-vaka"><h2>Vaka · İleal konduit sonrası ilk saat</h2>
<p class="intro">Mesane kanserli hastada radikal sistektomi ve ileal konduit sonrası idrar çıkışı azalırken kan gazında asidemi saptanıyor. [[K7 s. 2195–2196]]</p>
${sekil('konduit','İdrarın bağırsak mukozasıyla temas ettiği yolu bulun')}
<div class="card"><h3>Derlenme ünitesinden devir</h3>
<ul><li><b>Başlangıç.</b> Hasta 70 yaşında, 70 kg, erkek ve 20 yıldır hipertansiftir, ameliyat öncesi elektrolitleri normal, BUN 20 mg/dL ve kreatinini 1,5 mg/dL’dir. [[K7 s. 2195]]</li>
<li><b>Ameliyat.</b> Genel anestezi altında dört saat süren girişimde tahmini kan kaybı 900 mL’dir, hasta 3500 mL laktatlı Ringer ve 750 mL %5 albümin almıştır. [[K7 s. 2195]]</li>
<li><b>İlk saat.</b> Hasta uyanık, basıncı 130/70 mmHg, solunum sayısı 18/dk ve FiO₂ 0,4 iken rahat solumaktadır, ancak son bir saatte idrar çıkışı yalnız 20 mL’dir. [[K7 s. 2195–2196]]</li>
<li><b>Kan.</b> Hb 10,4 g/dL, Na⁺ 133, K⁺ 3,8 ve Cl⁻ 104 mEq/L, toplam CO₂ 20 mmol/L’dir. [[K7 s. 2196]] Arter kanında pH 7,29, PaCO₂ 38 mmHg, PaO₂ 156 mmHg ve hesaplanan HCO₃⁻ 18 mEq/L’dir. [[K7 s. 2196]]</li></ul></div>
<h3>Vakayı nasıl açıklarsınız?</h3>
<ol><li><b>Sodyum.</b> Cerrahi stres, ağrı ve hipovolemi ozmotik olmayan ADH salınımını uyarır, buharlaşma, dokularda sıvı sekestrasyonu ve hipotonik sıvılar da ameliyat sonrası hiponatremiyi kolaylaştırır. [[K7 s. 2197]] Fazla miktarda laktatlı Ringer alındığında plazma sodyumu çözeltideki 130 mEq/L’ye yaklaşabilir, bu hastanın replasmanı idame, kanama ve cerrahi kayıplar dikkate alındığında uygun bulunmuştur. [[K7 s. 2197]] <a href="#/dersler/yogun/01c">Perioperatif sodyum ve potasyum dengesi</a></li>
<li><b>Klorür ve bikarbonat.</b> Supravezikal üriner diversiyonda ileum, ileoçekal segment, jejunum veya sigmoid kolon kanal ya da rezervuar olarak kullanılabilir. [[K7 s. 2197]] En basit ve sık yaklaşımda üreterler izole ileum ansının proksimaline bağlanır, distal uç ciltte stoma oluşturur. [[K7 s. 2197]] İleum idrardan klorürü bikarbonat karşılığında, sodyumu ise potasyum veya hidrojen iyonu karşılığında emer. [[K7 s. 2197]] Klorür emilimi sodyum emilimini aştığında plazma klorürü yükselir, bikarbonat düşer ve hiperkloremik metabolik asidoz gelişir. [[K7 s. 2197]] Kolon idrardaki amonyumu doğrudan emebilir ve üreyi parçalayan bakteriler de amonyum üretebilir. [[K7 s. 2197]]</li>
<li><b>Potasyum.</b> Sodyumun önemli miktarda potasyum karşılığı emilmesi hipokalemiye neden olabilir ve idrar sodyumu yükseldikçe konduitten potasyum kaybı artar. [[K7 s. 2197]] Asidoz potasyumu hücre dışına kaydırabildiği için plazma düzeyi belirgin düşmeden de toplam potasyum açığı gelişebilir. [[K7 s. 2197]]</li>
<li><b>Temas süresi.</b> Konduitin yetersiz boşalması, fazla uzun veya kıvrımlı olması ve hipovolemi idrarın bağırsakla temasını uzatır. [[K7 s. 2198]] Önceden böbrek hastalığı bulunması da önemli bir risk etkeni görünür, olası neden artan bikarbonat kaybının telafi edilememesidir. [[K7 s. 2198]] İleal veya kolonik konduitte hiperkloremik asidoz rezervuara göre daha seyrektir, üreterosigmoidostomi sonrasında sıklık %80’e yaklaşır. [[K7 s. 2198]]</li>
<li><b>İlk müdahale.</b> Kısmi tıkanıklığı dışlamak ve serbest drenajı sağlamak için ileal ans salinle yıkanır. [[K7 s. 2198]] Hipovolemi hedefe yönelik hemodinami ve sıvı izlemiyle veya sıvı yüklemesine yanıtla değerlendirilir ve tedavi edilir. [[K7 s. 2198]] Normal arter pH’sı 7,35–7,45’tir, ancak pH &gt;7,25 olan hafif veya orta asidozu çoğu hasta tolere eder. [[K7 s. 2197–2198]] İleal konduitte asidoz sıklıkla geçici staza bağlıdır, sürerse veya ağırlaşırsa sodyum bikarbonat, hipokalemi varsa potasyum replasmanı gerekebilir. [[K7 s. 2198]] <a href="#/dersler/fizyoloji/70">Asit–baz fizyolojisi</a> · <a href="#/dersler/klinik/12b">Ürolojik malignite cerrahisi</a></li></ol>
<h3>Vakada elektrolit sonuçlarını karşılaştırın</h3>
<p>K7’nin vaka tablosu normal aralıkları mmol/L olarak verir, iyonize kalsiyum, magnezyum ve fosfat için sınırlar ilgili konu metnindekilerden bir miktar farklıdır. [[K7 s. 2181–2182]][[K7 s. 2188]][[K7 s. 2192]][[K7 s. 2196]]</p>
<div class="yb01d-grid">
<div><h4>Sodyum · 136–145 mmol/L [[K7 s. 2196]]</h4><p>Yükseklikte serebral kanama, venöz tromboz, bilinç değişikliği, nöbet ve koma, hızlı düzeltmede beyin ödemi görülebilir. [[K7 s. 2196]] Düşüklükte hiperrefleksi, bilinç değişikliği, letarji, irritabilite, nöbet ve koma, hızlı düzeltmede demiyelinizasyon sendromları görülebilir. [[K7 s. 2196]]</p></div>
<div><h4>Potasyum · 3,5–5,0 mmol/L [[K7 s. 2196]]</h4><p>Yükseklikte sivri T, geniş QRS, ventriküler aritmi, arrest ve özellikle ailesel hiperkalemik periyodik paralizide flask paralizi görülebilir. [[K7 s. 2196]] Düşüklükte ST çökmesi, bifazik T, belirgin U, taşiaritmi, güçsüzlük, tetani, kramp, rabdomiyoliz, ileus, solunum yetmezliği ve poliüriye bağlı polidipsi görülebilir. [[K7 s. 2196]]</p></div>
<div><h4>Kalsiyum · Total 2,10–2,60 ve iyonize 1,10–1,35 mmol/L [[K7 s. 2196]]</h4><p>Yükseklikte baş ağrısı, yorgunluk, apati, konfüzyon, karın ağrısı, kabızlık, kusma, poliüri, böbrek taşı veya yetmezliği, aritmi, kısa QT, atriyoventriküler veya dal bloğu, iskelet ağrısı ve artralji görülebilir. [[K7 s. 2196]] Düşüklükte tetani, yaygın ensefalopati, nöbet, hiperrefleksi ve laringospazm görülebilir. [[K7 s. 2196]]</p></div>
<div><h4>Magnezyum · 0,6–1,2 mmol/L [[K7 s. 2196]]</h4><p>Yükseklikte uzun PR, geniş QRS, hiporefleksi, solunum depresyonu ve kardiyak arrest, düşüklükte kas güçsüzlüğü, tetani, hiperrefleksi, nöbet ve aritmiler görülebilir. [[K7 s. 2196]] Düşüklüğe sıkça hipokalsemi ve hipokalemi eşlik eder. [[K7 s. 2196]]</p></div>
<div><h4>Klorür · 95–105 mmol/L [[K7 s. 2196]]</h4><p>Yükseklik akut böbrek işlev bozukluğuyla ilişkili olabilir, düşüklüğün özgül etkisi belirsizdir ve bulgular eşlik eden bozuklukla ilişkili olabilir. [[K7 s. 2196]] Vakadaki 104 mEq/L bu aralıktadır, asidozun yorumunda klorürün sodyuma göre değişimini ve bikarbonat kaybını birlikte değerlendirin. [[K7 s. 2196–2197]]</p></div>
<div><h4>Fosfat · 0,8–1,5 mmol/L [[K7 s. 2196]]</h4><p>Yükseklikte akut hipokalsemi bulguları, akut tübüler nekroz ve ektopik kalsifikasyon görülebilir. [[K7 s. 2196]] Düzey &lt;0,32 mmol/L olduğunda solunum kası ve miyokart işlevi bozulabilir, oksihemoglobin eğrisi sola kayabilir. [[K7 s. 2196]] Aritmi, miyopati, ensefalopati, irritabilite, nöbet, koma, rabdomiyoliz ve hemolitik anemi eşlik edebilir. [[K7 s. 2196]]</p></div></div>
<div class="note"><b>Atlas notu</b><p>Kitabın vaka tablosu hiperkalsemik nefrojenik diabetes insipidusa bağlı dehidrasyonu kalsiyum eksikliği sütununda gösterir. [[K7 s. 2196]] Bu bulgunun yeri kalsiyum fazlalığı sütunudur. [[K7 s. 2183]][[K7 s. 2196]]</p></div></section>

<section class="wrap blk ders-sec" id="yb01d-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="yb01d-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb01d-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb01d-3"></div></div></section>
<section class="wrap blk ders-sec" id="yb01d-p2"><h2>Part II · SOE 4 · Yoğun bakım ve resüsitasyon</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>İleal konduit sonrası derlenmedeki hastanın ilk saatte idrar çıkışı 20 mL, kan basıncı 130/70 mmHg, pH’sı 7,29 ve bikarbonatı 18 mEq/L. [[K7 s. 2195–2196]] Önce neyi kontrol eder, hangi bulguyla tedaviyi değiştirirsiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Konduitten serbest akışı değerlendirin, kısmi tıkanıklığı dışlamak için salinle yıkayın. [[K7 s. 2198]]</li><li>Hacim açığını araştırın, hemodinamik hedeflere veya sıvı yüklemesine yanıta göre replasman yapın. [[K7 s. 2198]]</li><li>İleumun idrardan klorür emerken bikarbonat kaybettirdiğini ve uzamış temasın asidozu artırdığını açıklayın. [[K7 s. 2197–2198]]</li><li>Staz giderildiğinde asidoz geçici olabilir, kalıcı veya ağır asidozda sodyum bikarbonat gerekir. [[K7 s. 2198]] Asidoz potasyum açığını maskeleyebilir ve hipokalemi gelişirse replasman gerekebilir. [[K7 s. 2197–2198]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Üreterlerden stomaya idrar yolunu çizin, ileumun lümen ve kan taraflarını işaretleyin. [[K7 s. 2197]] Cl⁻/HCO₃⁻ ve Na⁺/K⁺ değişimlerini ters yönlü oklarla gösterin ve staz giderildiğinde asidozun neden gerileyebileceğini anlatın. [[K7 s. 2197–2198]]</div>
<div class="note plain"><b>Ek sorular.</b> Büyük hacimli albümin hızla verildiğinde hangi kalsiyum ölçümünü izlersiniz? [[K7 s. 2186–2187]] Plazma potasyumu 3,8 mEq/L iken açık nasıl maskelenebilir? [[K7 s. 2196–2197]] Rezervuarla konduit arasında asidoz riski nasıl değişir? [[K7 s. 2198]]</div></section>
<section class="wrap blk ders-sec" id="yb01d-ozet"><h2>Özet</h2><ul class="ozet">
<li>Albümin total kalsiyumu, pH ise iyonize kalsiyumu etkiler ve hipokalsemi tanısında iyonize ölçüm esastır. [[K7 s. 2181–2182]][[K7 s. 2185]]</li>
<li>Semptomatik hiperkalsemide rehidrasyon diürezden önce gelir, semptomatik hipokalsemide intravenöz kalsiyum ve seri iyonize kalsiyum izlemi gerekir. [[K7 s. 2183–2184]][[K7 s. 2187]]</li>
<li>Fosfat fazlalığı kalsiyumu bağlayabilir, ağır fosfat eksikliği ise solunum kaslarını etkileyebilir. [[K7 s. 2189–2191]]</li>
<li>Magnezyum toksisitesinde intravenöz kalsiyum geçici antagonizma sağlar, magnezyum eksikliğinde potasyum ve kalsiyum da değerlendirilir. [[K7 s. 2192]][[K7 s. 2194–2195]]</li>
<li>İleal konduit sonrası asidozda drenajı ve hacmi değerlendirmek tedavinin ilk adımıdır. [[K7 s. 2198]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="01d"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/yogun/01c">← Sodyum dengesi, hipokalemi ve hiperkalemi</a><a href="#/dersler/yogun/02a">Sonraki: Asit–baz kimyası, tamponlar ve kompansasyon →</a></nav></section>`,
  };
})();
