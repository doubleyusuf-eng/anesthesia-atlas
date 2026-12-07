VERI.sorular = VERI.sorular || {};
VERI.sorular['yb02c-1'] = {
  no: 1, kagit: 'Paper B · Yoğun bakım', kok: 'Alkaleminin etkileri ve solunumsal alkaloz için aşağıdaki önermeleri değerlendirin.', kaynak: '[[K7 s. 2233–2235]]',
  onermeler: [
    { t: 'Alkaloz hemoglobinden dokuya oksijen verilmesini kolaylaştırır.', d: false, n: 'Oksijene afinite artar ve ayrışma eğrisi sola kayar. [[K7 s. 2233]]' },
    { t: 'Alkalozda plazma proteinlerine daha fazla kalsiyum bağlanabilir.', d: true, n: 'Anyonik bağlanma yerleri artınca iyonize kalsiyum azalabilir. [[K7 s. 2233]]' },
    { t: 'Solunumsal alkalozda pulmoner damar direnci artar.', d: false, n: 'Bronş düz kas tonusu artarken pulmoner damar direnci azalır. [[K7 s. 2233]]' },
    { t: 'Salisilatlar solunumu merkezî yolla uyarabilir.', d: true, n: 'Salisilatlar merkezî uyarı yoluyla solunumsal alkaloza neden olabilen ilaçlardandır. [[K7 s. 2234]]' },
    { t: 'Solunumsal alkalozun primer değişikliği plazma bikarbonatında artıştır.', d: false, n: 'Primer değişiklik arteriyel karbondioksit basıncında düşüştür. [[K7 s. 2233]]' },
  ],
};
VERI.sorular['yb02c-2'] = {
  no: 2, kagit: 'Paper B · Yoğun bakım', kok: 'Metabolik alkalozun nedenlerini ve tedavisini değerlendirin.', kaynak: '[[K7 s. 2235–2238]]',
  onermeler: [
    { t: 'Hipokalemi renal hidrojen iyonu sekresyonunu artırabilir.', d: true, n: 'H⁺ sekresyonunun ve bikarbonat geri emiliminin artması alkalozu sürdürür. [[K7 s. 2236]]' },
    { t: 'Klorüre duyarlı alkalozda tipik idrar klorürü 20 mEq/L üzerindedir.', d: false, n: 'Duyarlı tipte beklenen değer 10 mEq/L altındadır. [[K7 s. 2236]]' },
    { t: 'Sürekli nazogastrik aspirasyon hipokalemiye eşlik eden belirgin alkaloz yapabilir.', d: true, n: 'Mide sıvısı kaybı hücre dışı hacmi de azaltabilir. [[K7 s. 2237]]' },
    { t: 'Primer mineralokortikoid artışına bağlı alkaloz spironolaktona yanıt verir.', d: true, n: 'Spironolakton aldosteronun etkisini antagonize eder. [[K7 s. 2238]]' },
    { t: 'Masif transfüzyonda verilen sitrat karaciğerde bikarbonata dönüşebilir.', d: true, n: 'Kan ürünleriyle verilen organik anyonların bu dönüşümü alkaloza katkıda bulunabilir. [[K7 s. 2237]]' },
  ],
};
VERI.sorular['yb02c-3'] = {
  no: 3, kagit: 'Paper B · Yoğun bakım', kok: 'Kan gazı analizinde örneği ve kompansasyonu yorumlayın.', kaynak: '[[K7 s. 2239–2241]]',
  onermeler: [
    { t: 'Rutin kan gazında bikarbonat doğrudan ölçülür.', d: false, n: 'Bikarbonat, pH ve PaCO₂ kullanılarak Henderson–Hasselbalch denklemiyle hesaplanır. [[K7 s. 2240]]' },
    { t: 'Venöz oksijen basıncı akciğerin oksijenlendirme işlevini gösterir.', d: false, n: 'Venöz oksijen basıncı dokuların oksijen çekimini yansıtır. [[K7 s. 2240]]' },
    { t: 'PaCO₂ ile bikarbonatın zıt yönlerde değişmesi karma bozukluğu düşündürür.', d: true, n: 'Basit bozukluğa kompansasyonda iki değer aynı yönde değişir. [[K7 s. 2239]]' },
    { t: 'Örneği seyrelten heparin fazlası PaCO₂ değerini düşürebilir.', d: true, n: 'PaCO₂ düşüşü seyrelme yüzdesiyle orantılıdır. [[K7 s. 2241]]' },
    { t: 'Alfa-stat yaklaşımında hastanın sıcaklığından bağımsız olarak 37 °C ölçümü kullanılır.', d: true, n: 'Alfa-stat yaklaşımında ölçülen değerler hastanın sıcaklığına göre yeniden hesaplanmaz. [[K7 s. 2241]]' },
  ],
};

(function () {
  const nav = [
    ['etki','Solunumsal alkaloz'], ['klorur','Metabolik alkaloz'], ['tani','Kan gazını yorumlama'],
    ['ornek','Ölçüm ve örnek'], ['olgu','Karma bozukluk'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet'],
  ];
  const sekil = (ad, baslik, cap) => `<div class="viz"><div class="viz-head"><b>${baslik}</b></div><div data-viz="yb02c_${ad}"></div><p class="viz-cap">${cap}</p></div>`;
  SAYFALAR['dersler/yogun/02c'] = {
    grup: 'dersler', eyebrow: 'Yoğun bakım · Bölüm 2 · Ders 02c',
    baslik: 'Alkaloz, asit–baz bozukluklarının tanısı ve kan gazı ölçümü',
    lede: 'Arteriyel pH yüksekken ağır bir laktik asidozu nasıl fark edersiniz? Koarktasyonlu bir bebeğin ardışık kan gazlarında beklenen bikarbonatı, anyon açığını ve perfüzyonu birlikte değerlendirin. [[K7 s. 2241–2244]]',
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${nav.map(([id,ad]) => `<button type="button" data-scroll="yb02c-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="yb02c-etki"><h2>Solunumsal alkalozda ne değişir?</h2>
<p class="intro">Solunumsal alkalozun başlangıç noktası PaCO₂ düşüşüdür. [[K7 s. 2233]] Çoğu kez alveoler ventilasyon, vücudun CO₂ üretimine göre fazladır. [[K7 s. 2233]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Alkaleminin hedefi</th><th>Değişim</th></tr></thead><tbody>
<tr><th>Hemoglobin</th><td>O₂ afinitesi artar, ayrışma eğrisi sola kayar. [[K7 s. 2233]]</td></tr>
<tr><th>Plazma proteinleri</th><td>Ca²⁺ bağlanması artar, iyonize kalsiyum azalabilir. [[K7 s. 2233]]</td></tr>
<tr><th>Beyin dolaşımı</th><td>Solunumsal alkalozda kan akımı azalır. [[K7 s. 2238]]</td></tr>
</tbody></table></div>
${sekil('etki','Alkalozda H⁺ ve K⁺ hücre zarını hangi yönde geçer?','Alkalozda H⁺ hücreden çıkarken hücre dışı K⁺ hücreye girer. [[K7 s. 2233]]')}
<p>Oksijen ayrışma eğrisindeki sola kaymayı <a href="#/dersler/fizyoloji/08">Oksijen taşınması</a> dersindeki eğriyle karşılaştırın. [[K7 s. 2233]]</p>
<ul><li><b>Potasyum.</b> Hücreden dışarı H⁺ çıkarken hücre dışı K⁺ içeri girer ve hipokalemi gelişebilir. [[K7 s. 2233]]</li>
<li><b>Kalsiyum.</b> Plazma proteinlerinde Ca²⁺ bağlayabilen negatif yüklü yerlerin sayısı artar. [[K7 s. 2233]] İyonize kalsiyumun azalması dolaşımın baskılanmasına ve nöromüsküler uyarılabilirliğin artmasına yol açabilir. [[K7 s. 2233]]</li>
<li><b>Beyin ve akciğer.</b> Solunumsal alkaloz serebral kan akımını azaltır. [[K7 s. 2233]] Bronş düz kas tonusu artarak bronkokonstriksiyon gelişirken pulmoner damar direnci düşer. [[K7 s. 2233]]</li></ul>
<h3>Solunum dürtüsü nereden geliyor?</h3>
<div class="cols"><div class="card"><h4>Merkezî uyarı</h4><p>Ağrı, kaygı, iskemi, inme, tümör, enfeksiyon ve ateş merkezî nedenlerdir. [[K7 s. 2234]] Salisilatları, gebelikte progesteronu ve doksapram gibi analeptikleri de sorgulayın. [[K7 s. 2234]]</p></div>
<div class="card"><h4>Periferik uyarı</h4><p>Hipoksemi, yüksek rakım ve ağır anemi bu gruptadır. [[K7 s. 2234]] Akciğerle ilişkili nedenler arasında konjestif kalp yetersizliği, kardiyojenik olmayan akciğer ödemi, astım ve pulmoner emboli bulunur. [[K7 s. 2234]]</p></div>
<div class="card"><h4>Diğer nedenler</h4><p>Kitap sepsisi ve metabolik ensefalopatileri mekanizması bilinmeyenler arasında sınıflandırır. [[K7 s. 2234]] Ventilatöre bağlı aşırı ventilasyon iyatrojenik nedendir. [[K7 s. 2234]]</p></div></div>
<p>Solunumsal alkalozda PaCO₂’nin 40 mmHg altındaki her 10 mmHg düşüşüne genellikle plazma HCO₃⁻ düzeyinde 2–5 mEq/L azalma eşlik eder. [[K7 s. 2233]] Yanıtın değişkenliği nedeniyle akut ve kronik solunumsal alkaloz ayrımı her zaman yapılmaz. [[K7 s. 2233]]</p>
<p><b>Anestezi sırasında</b> hipotansiyon da varsa serebral kan akımındaki belirgin düşüş iskemiye yol açabilir. [[K7 s. 2238]] Alkalemi ile hipokalemi birlikte ağır aritmileri tetikleyebilir. [[K7 s. 2238]] Nöromüsküler blokerlerin etkisinin nasıl değiştiğine ilişkin bildirimler tutarsızdır. [[K7 s. 2238]]</p>
<p>Tedaviyi solunumsal alkaloza yol açan sürece yöneltin. [[K7 s. 2235]] Kitaba göre arteriyel pH &gt;7,60 olduğunda intravenöz hidroklorik asit, arjinin klorür veya amonyum klorür gerekebilir. [[K7 s. 2235]]</p></section>
<section class="wrap blk ders-sec" id="yb02c-klorur"><h2>Metabolik alkalozda idrar klorürü ne anlatır?</h2>
<p class="intro">Primer değişiklik plazma HCO₃⁻ konsantrasyonunda artıştır. [[K7 s. 2235]] Olguların çoğunda ya NaCl ve hücre dışı sıvı kaybı ya da artmış mineralokortikoid etkinliği vardır. [[K7 s. 2235]]</p>
${sekil('klorur','Tübülde geri emilim ve sekresyon','Hacim kaybında idrar klorürü tipik olarak 10 mEq/L altında, mineralokortikoid artışında 20 mEq/L üzerindedir. [[K7 s. 2236–2237]]')}
<h3>Klorüre duyarlı alkaloz</h3>
<p>Hücre dışı hacim azaldığında tübüller Na⁺ geri emilimini artırır. [[K7 s. 2236]] Sodyuma eşlik edecek Cl⁻ yetersizse elektriksel dengeyi korumak üzere H⁺ sekresyonu artar ve idrarla atılabilecek bikarbonat geri emilir. [[K7 s. 2236]] Böylece böbrek hacmi korurken alkaloz sürer. [[K7 s. 2236]]</p>
<p>Elektriksel dengeyi K⁺ sekresyonu da sağlayabilir. [[K7 s. 2236]] Artan potasyum kaybıyla gelişen hipokalemi H⁺ sekresyonunu ve HCO₃⁻ geri emilimini daha da artırır. [[K7 s. 2236]] Ağır hipokalemi tek başına da alkaloza neden olabilir. [[K7 s. 2236]]</p>
<ul><li><b>Böbrek.</b> En sık neden diüretik kullanımıdır. [[K7 s. 2236]] Furosemid, etakrinik asit ve tiyazidler Na⁺, Cl⁻ ve K⁺ atılımını artırır. [[K7 s. 2236]] Sonuç NaCl kaybı, hipokalemi ve genellikle hafif metabolik alkalozdur. [[K7 s. 2236]]</li>
<li><b>Hiperkapni sonrası.</b> Kronik solunumsal asidozda yükselmiş olan bikarbonat henüz düşmeden PaCO₂ hızla normale getirilirse metabolik alkaloz ortaya çıkar. [[K7 s. 2237]]</li>
<li><b>Klorür alımı.</b> Klorür içermeyen sodyumlu mamayla beslenen bebekte sodyum geri emilimine H⁺ veya K⁺ sekresyonu eşlik eder ve kolayca alkaloz gelişir. [[K7 s. 2237]]</li>
<li><b>Sindirim sistemi.</b> Kusma ve sürekli nazogastrik aspirasyon belirgin metabolik alkaloz, hacim kaybı ve hipokalemi yapabilir. [[K7 s. 2236–2237]] Mide sıvısında H⁺ 25–100, Na⁺ 40–160, K⁺ yaklaşık 15 ve Cl⁻ yaklaşık 200 mEq/L’dir. [[K7 s. 2237]] Klorür kaybettiren ishal ve villöz adenom da duyarlı tipin nedenleridir. [[K7 s. 2235]]</li>
<li><b>Ter.</b> Kistik fibroziste terle kayıp klorüre duyarlı alkaloza yol açabilir. [[K7 s. 2235]]</li></ul>
<h3>Klorüre dirençli alkaloz</h3>
<p>Mineralokortikoid etkinliği uygunsuz biçimde arttığında sodyum tutulur ve hücre dışı sıvı hacmi genişler. [[K7 s. 2237]] Artmış sodyum geri emilimini dengeleyen H⁺ ve K⁺ sekresyonu alkaloza ve hipokalemiye yol açar. [[K7 s. 2237]] Bu tabloda hacim eksikliği gerekmeksizin alkaloz gelişir ve idrar klorürü genellikle 20 mEq/L üzerindedir. [[K7 s. 2237]]</p>
<p>Bu grupta primer hiperaldosteronizm, ödemli hastalıklarda sekonder hiperaldosteronizm, Cushing sendromu, meyan kökü tüketimi ve Bartter sendromu yer alır. [[K7 s. 2235–2236]] Ağır hipokalemi de dirençli nedenler arasındadır. [[K7 s. 2236]]</p>
<h3>Diğer metabolik nedenler</h3>
<ul><li>Böbrek bikarbonatı atabiliyorsa yüksek doz NaHCO₃ verilse bile metabolik alkaloz seyrektir. [[K7 s. 2237]] Böbrek yetersizliğinde alkali tedavisi veya antasitle birlikte katyon değiştirici reçine kullanımı neden olabilir. [[K7 s. 2236]]</li>
<li>Fazla miktarda kan ürünü veya plazma proteini içeren bazı kolloidler verildiğinde sitrat, laktat ve asetat karaciğerde bikarbonata dönüşür. [[K7 s. 2237]] Masif transfüzyon ve asetat içeren kolloidler bu nedenle öyküde aranır. [[K7 s. 2236–2237]]</li>
<li>Yüksek doz sodyum penisilinleri, özellikle karbenisilin, tübülde geri emilemeyen anyon gibi davranır. [[K7 s. 2237]] Sodyum geri emilirken H⁺ veya K⁺ sekresyonu artabilir. [[K7 s. 2237]]</li>
<li>Paratiroid dışı hiperkalsemi nedenlerinden süt-alkali sendromu ve kemik metastazları metabolik alkalozla sık birliktedir. [[K7 s. 2237]] Açlık sonrası glukozla beslenme de ayırıcı tanıdadır. [[K7 s. 2236]]</li></ul>
<h3>Tedaviyi nedene bağlayın</h3>
<ul><li>Kalıcı düzelme için altta yatan bozukluğu giderin. [[K7 s. 2238]] Kontrollü ventilasyonda solunumsal bir bileşen de alkalemiye katkıda bulunuyorsa dakika ventilasyonunu azaltarak PaCO₂’yi normale getirin. [[K7 s. 2238]]</li>
<li>Klorüre duyarlı tipte tercih intravenöz NaCl ve KCl verilmesidir. [[K7 s. 2238]] Aşırı mide sıvısı kaybında H₂ reseptör blokeri yararlıdır. [[K7 s. 2238]] Ödemli hastada asetazolamid yararlı olabilir. [[K7 s. 2238]]</li>
<li>Primer mineralokortikoid artışında aldosteron antagonisti spironolakton etkilidir. [[K7 s. 2238]]</li>
<li>Arteriyel pH &gt;7,60 ise kitap intravenöz hidroklorik asit (0,1 mol/L), amonyum klorür (0,1 mol/L), arjinin hidroklorür veya hemodiyalizin değerlendirilmesini önerir. [[K7 s. 2238]]</li></ul></section>
<section class="wrap blk ders-sec" id="yb02c-tani"><h2>Kan gazında ikinci bir bozukluğu nasıl ararsınız?</h2>
<p class="intro">pH ile ön tanıyı kurduktan sonra PaCO₂ ve HCO₃⁻ değişimlerinin yönünü ve büyüklüğünü karşılaştırın. [[K7 s. 2238–2239]]</p>
${sekil('tani','Ön tanıdan karma bozukluğa','Beklenen kompansasyondan her iki yöndeki sapma karma bozukluğa işaret eder. [[K7 s. 2239]]')}
<ol><li>Arteriyel pH’a bakın ve asidemi ya da alkalemi bulunduğunu belirleyin. [[K7 s. 2238]]</li>
<li>PaCO₂ hangi yönde değişmiş? Bu değişiklik pH’ın yönünü açıklıyorsa solunumsal bileşeni tanıyın. [[K7 s. 2238]]</li>
<li>PaCO₂ değişimi pH’ı açıklamıyorsa HCO₃⁻ değişiminin metabolik bileşeni gösterip göstermediğine bakın. [[K7 s. 2239]]</li>
<li>Bu bulgularla primer bozukluk için bir ön tanı koyun. [[K7 s. 2239]]</li>
<li>pH iki değişkenin oranına bağlıdır ve basit bozukluğa verilen kompansatuar yanıtta PaCO₂ ile HCO₃⁻ aynı yönde değişir. [[K7 s. 2239]] Birinin artıp diğerinin azalması karma bozukluğu gösterir. [[K7 s. 2239]]</li>
<li>Yön uygunsa aşağıdaki beklenen değişimle karşılaştırın. [[K7 s. 2239]] Yanıt gerekenden az ya da fazlaysa eşlik eden ikinci bir primer süreç vardır. [[K7 s. 2239]]</li>
<li>Metabolik asidoz saptadığınızda plazma anyon açığını hesaplayın. [[K7 s. 2239]]</li>
<li>Metabolik alkaloz saptadığınızda idrar klorür konsantrasyonunu ölçün. [[K7 s. 2239]]</li></ol>
<h3>Beklenen kompansasyon ne kadar?</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Primer değişiklik</th><th>Beklenen yanıt</th></tr></thead><tbody>
<tr><th>Solunumsal asidoz</th><td>PaCO₂ her 10 mmHg arttığında HCO₃⁻ akut durumda 1, kronik durumda 4 mEq/L artar. [[K7 s. 2239]]</td></tr>
<tr><th>Solunumsal alkaloz</th><td>PaCO₂ her 10 mmHg azaldığında HCO₃⁻ akut durumda 2, kronik durumda 4 mEq/L azalır. [[K7 s. 2239]]</td></tr>
<tr><th>Metabolik asidoz</th><td>HCO₃⁻ her 1 mEq/L azaldığında PaCO₂ yaklaşık 1,2 mmHg düşer. [[K7 s. 2239]]</td></tr>
<tr><th>Metabolik alkaloz</th><td>HCO₃⁻ her 1 mEq/L arttığında PaCO₂ yaklaşık 0,7 mmHg yükselir. [[K7 s. 2239]]</td></tr>
</tbody></table></div>
<h3>PaCO₂’yi değiştirin, beklenen bikarbonatı bulun</h3>
<p>Başlangıçta PaCO₂’yi 40 mmHg ve HCO₃⁻ düzeyini 24 mEq/L kabul ederek yalnız solunumsal alkaloza verilecek yanıtı inceleyin. [[K7 s. 2239]][[K7 s. 2242]] Önce akut yanıtı seçin, ardından aynı PaCO₂ değerinde kronik yanıtı açın. [[K7 s. 2239]]</p>
${sekil('beklenen','Solunumsal alkalozda beklenen HCO₃⁻','Model, akut ve kronik yanıt için kompansasyon tablosundaki katsayıları kullanır. [[K7 s. 2239]]')}
<details><summary>Modeli ilk olgu örneğiyle nasıl karşılaştırırsınız?</summary><p>İlk örnekte PaCO₂ 11 mmHg’dir. [[K7 s. 2241]] Kitap ilk hesapta 40 mmHg’den düşüşü yaklaşık 30 mmHg’ye yuvarlar. [[K7 s. 2242]] Kaydırıcıdaki hesap ise seçtiğiniz basınç farkını doğrudan kullanır. [[K7 s. 2239]][[K7 s. 2242]] Her iki hesapta da akut solunumsal alkaloz için beklenen bikarbonat, bebeğin 7,7 mEq/L değerinin belirgin üzerindedir. [[K7 s. 2242]]</p>
<p>Solunumsal alkalozda bikarbonatın bir miktar düşmesi beklenir. [[K7 s. 2233]] Bu örnekte ikinci bir primer bozukluğu gösteren bulgu, düşüşün beklenen miktarı aşmasıdır. [[K7 s. 2239]][[K7 s. 2242]] Kronik seçeneği için kullanılan 4 mEq/L tablo değeridir; kitap yanıtın genellikle 2–5 mEq/L arasında değiştiğini de belirtir. [[K7 s. 2233]][[K7 s. 2239]]</p></details>
<p><b>Hızlı kestirim.</b> Daha az kesin olan alternatif yöntemde primer değişikliği doğrudan pH değişimiyle karşılaştırın. [[K7 s. 2240]] Solunumsal bozuklukta PaCO₂’de her 10 mmHg değişim için pH ters yönde yaklaşık 0,08 değişir. [[K7 s. 2240]] Metabolik bozuklukta bikarbonattaki her 6 mEq/L değişime karşı pH aynı yönde yaklaşık 0,1 değişir. [[K7 s. 2240]]</p>
<p>pH değişimi bu tahminin üstünde veya altındaysa karma bozukluk olasıdır. [[K7 s. 2240]] Temel mekanizmaları gözden geçirmek için <a href="#/dersler/fizyoloji/70">Asit–baz dengesi</a> ve <a href="#/dersler/fizyoloji/ek70">Asit–baz kompansasyonu</a> derslerine geçebilirsiniz.</p></section>
<section class="wrap blk ders-sec" id="yb02c-ornek"><h2>Kan gazı sonucu hangi örneği yansıtır?</h2>
<p class="intro">Arteriyel, venöz ve kapiller örneklerin anlamı farklıdır. [[K7 s. 2240]] Örneğin nereden ve nasıl alındığını bilerek sonucu yorumlayın. [[K7 s. 2240–2241]]</p>
${sekil('ornek','Kan gazı şırıngasında örneği inceleyin','Heparin kaplı şırıngadaki hava kabarcıkları uzaklaştırılır ve uç kapatılır. [[K7 s. 2240]]')}
<div class="cols"><div class="card"><h3>Doğrudan ölçülenler</h3><p>Rutin analizde kural olarak arteriyel oksijen basıncı (PaO₂), karbondioksit basıncı (PaCO₂) ve pH ölçülür. [[K7 s. 2240]] Hemoglobin konsantrasyonu ile hemoglobinin yüzde oksijen satürasyonunu ko-oksimetre ölçer. [[K7 s. 2240]]</p></div>
<div class="card"><h3>Hesaplananlar</h3><p>Rapordaki HCO₃⁻ Henderson–Hasselbalch denkleminden, baz fazlası ise Siggaard–Andersen nomogramından elde edilir. [[K7 s. 2240]] Elektrolitlerle ölçülen total CO₂, plazma bikarbonatı ile plazmada çözünmüş CO₂’nin toplamını içerir. [[K7 s. 2242]]</p></div></div>
<h3>Örneğin kaynağı</h3>
<ul><li><b>Arter.</b> Klinik uygulamada en sık kullanılan örnektir. [[K7 s. 2240]]</li>
<li><b>Ven.</b> Venöz PO₂ normalde yaklaşık 40 mmHg’dir ve dokuların oksijen çekimini yansıttığı için akciğer işlevini değerlendirmeye uygun değildir. [[K7 s. 2240]] Venöz PCO₂ genellikle arteriyel değerden 4–6 mmHg yüksek, venöz pH ise yaklaşık 0,05 düşüktür. [[K7 s. 2240]] Bu sınırlılıklar göz önünde tutulduğunda ven kanı asit–baz durumunu değerlendirmede sıklıkla yararlıdır. [[K7 s. 2240]]</li>
<li><b>Kapiller.</b> Arter ve ven kanının karışımını içerdiği için kapiller ölçüm iki kaynağın etkisini birlikte taşır. [[K7 s. 2240]]</li></ul>
<p><b>Örneğin korunması.</b> Kitap kabarcıklar çıkarılıp şırınga kapatıldıktan sonra örneğin buz üzerine konmasını ve en kısa sürede analizini tarif eder. [[K7 s. 2240]] Amaç kandaki hücrelerin gaz tüketimini ve gazların atmosfere kaçışını sınırlamaktır. [[K7 s. 2240]] Heparin güçlü bir asit olsa da fazlası pH’ı genellikle çok az düşürür. [[K7 s. 2240–2241]] PaCO₂ seyrelme yüzdesiyle orantılı azalırken PaO₂ üzerindeki etki değişkendir. [[K7 s. 2241]]</p>
<h3>Hipotermide ölçümü nasıl okuyalım?</h3>
<p>Sıcaklık düşünce gazların çözünürlüğü artar. [[K7 s. 2241]] Toplam gaz içeriği sabitken bile çözeltideki parsiyel basınç düştüğünden hipotermide PaCO₂ ile PaO₂ azalır. [[K7 s. 2241]] Bikarbonat konsantrasyonu belirgin değişmezken suyun ayrışması azalır, H⁺ düşer ve pH yükselir. [[K7 s. 2241]]</p>
<p>Analiz 37 °C’de yapılır. [[K7 s. 2241]] Başka sıcaklıklarda normal değerler bilinmediği için sonucu hastanın sıcaklığına göre düzeltmek tartışmalıdır. [[K7 s. 2241]] Birçok klinisyen <b>alfa-stat</b> yaklaşımıyla 37 °C’de ölçülen sonucu doğrudan kullanır. [[K7 s. 2241]] Baypas sırasında uygulama için <a href="#/dersler/klinik/04a">Kardiyopulmoner baypas ve hipotermi</a> dersine bakın.</p></section>
<section class="wrap blk ders-sec" id="yb02c-olgu"><h2>Olgu · pH yükselirken perfüzyon neden düzelmedi?</h2>
<p class="intro">Anorektal malformasyon nedeniyle anoplasti geçiren bir aylık erkek bebekte aort koarktasyonuna bağlı konjestif kalp yetersizliği saptanıyor. [[K7 s. 2241]]</p>
${sekil('olgu','Üç örnekte baskın bozukluğu izleyin','İlk örnekte alkalemiye rağmen bikarbonat beklenenden çok düşüktür. [[K7 s. 2241–2242]]')}
<div class="card"><h3>Yoğun bakıma kabul</h3><p>Taşipne, azalmış idrar çıkışı, kötü periferik perfüzyon, hepatomegali ve kardiyomegali var. [[K7 s. 2241]] Bebek entübe edilip basınç destekli ventilasyona alınıyor. [[K7 s. 2241]]</p></div>
<h3>Ardışık ölçümler</h3>
<div class="tbl-wrap"><table class="tbl yb02c-olcut"><thead><tr><th>Ölçüm</th><th>İlk örnek [[K7 s. 2241–2242]]</th><th>Diürez sonrası [[K7 s. 2243–2244]]</th><th>24 saat içinde [[K7 s. 2244]]</th></tr></thead><tbody>
<tr><th>FiO₂</th><td>1,0</td><td>0,5</td><td>—</td></tr>
<tr><th>pH</th><td>7,47</td><td>7,52</td><td>7,51</td></tr>
<tr><th>PaCO₂ (mmHg)</th><td>11</td><td>23</td><td>35</td></tr>
<tr><th>PaO₂ (mmHg)</th><td>209</td><td>136</td><td>124</td></tr>
<tr><th>HCO₃⁻ (mEq/L)</th><td>7,7</td><td>18</td><td>26,8</td></tr>
<tr><th>Baz açığı / fazlası (mEq/L)</th><td>−14,6</td><td>−3,0</td><td>+5,0</td></tr>
<tr><th>Hb (g/dL)</th><td>9,5</td><td>10,3</td><td>15</td></tr>
<tr><th>Na⁺ (mEq/L)</th><td>135</td><td>137</td><td>136</td></tr>
<tr><th>Cl⁻ (mEq/L)</th><td>95</td><td>92</td><td>91</td></tr>
<tr><th>K⁺ (mEq/L)</th><td>5,5</td><td>3,9</td><td>3,2</td></tr>
<tr><th>Total CO₂ (mEq/L)</th><td>8</td><td>18,5</td><td>27</td></tr>
<tr><th>Laktat (mEq/L)</th><td>14,4</td><td>13,2</td><td>2,7</td></tr>
</tbody></table></div>
<p><b>İlk örnek.</b> pH 7,45’in üzerinde ve PaCO₂ 40 mmHg’nin altında olduğundan alkaleminin solunumsal bir bileşeni var. [[K7 s. 2241–2242]] PaCO₂ düşüşü yaklaşık 30 mmHg alınırsa, akut yanıtta HCO₃⁻ düzeyi 24 − 3 × 2 = 18 mEq/L beklenir. [[K7 s. 2242]] Hesaplanan 7,7 mEq/L bunun yaklaşık 10 mEq/L altındadır ve aradaki fark metabolik asidozun katkısını kabaca yansıtır. [[K7 s. 2242]]</p>
<p>Anyon açığı 135 − (95 + 8) = 32 mEq/L ve laktat 14,4 mEq/L’dir. [[K7 s. 2242]] Kötü perfüzyon laktik asidozu, muhtemelen sıvı yükünün tetiklediği kalp yetersizliği ise taşipne ve solunumsal alkalozu açıklar. [[K7 s. 2241–2243]] Tedavi kalp yetersizliğine yöneltilerek diürez sağlanmış ve inotrop verilmiştir. [[K7 s. 2243]]</p>
<p><b>Diürez sonrası.</b> Taşipne gerilerken perfüzyon hâlâ kötüdür. [[K7 s. 2243]] Hemoglobin biraz yükselmiş, potasyum düşmüş ve baz açığı azalmıştır. [[K7 s. 2243]] Solunumsal alkaloz sürerken beklenen bikarbonat 20,6 mEq/L, bulunan değer 18 mEq/L’dir. [[K7 s. 2243]] Fark baz açığına yakındır ve eşlik eden metabolik asidozu destekler. [[K7 s. 2243]]</p>
<aside class="note plain"><b>Atlas notu</b><p>Kitap ikinci örneğin denkleminde “40 − 10” yazar. [[K7 s. 2243]] O örnekteki PaCO₂ ile doğru hesap 24 − (40 − 23) × 2/10 = 20,6 mEq/L’dir. [[K7 s. 2243]]</p></aside>
<p>Anyon açığı 137 − (92 + 18) = 27 mEq/L, laktat hâlâ 13,2 mEq/L’dir. [[K7 s. 2243–2244]] Perfüzyon ve laktat bu kadar az değişmişken baz açığındaki düzelme asidozun ağırlığını maskeleyen yeni bir süreci düşündürür. [[K7 s. 2243–2244]] Olası üçüncü bozukluk, aşırı diüreze bağlı hipovolemiyle gelişen klorüre duyarlı metabolik alkalozdur ve büyüklüğü metabolik asidoza yakındır. [[K7 s. 2244]]</p>
<details><summary>İkinci örnekte bikarbonatın yükselmesi neden yanıltıcı?</summary><p>PaCO₂ ilk ölçümde 11 mmHg iken diürezden sonra 23 mmHg’ye çıktığı için yalnız solunumsal sürece göre beklenen bikarbonat değeri de yükselir. [[K7 s. 2241–2243]] İkinci ölçümü yorumlarken karşılaştırmayı bu yeni beklentiye göre yapın. [[K7 s. 2243]]</p><p>İkinci örnekteki baz açığı, metabolik asidoz ile olası metabolik alkalozun birlikte bulunduğu sıradaki net sonucu yansıtır. [[K7 s. 2243–2244]] İki metabolik etkinin birbirine yakın olması, laktat yüksekliğinin ve klinikte süren kötü perfüzyonun önemini açıklar. [[K7 s. 2243–2244]]</p></details>
<p><b>İzlem.</b> Salin içinde eritrosit süspansiyonu verilmesini izleyen 24 saatte üç süreçte de düzelme başlamıştır. [[K7 s. 2244]] Solunumsal alkaloz ile metabolik asidoz çözülünce metabolik alkaloz belirgin kalmıştır. [[K7 s. 2244]] Dikkatli intravenöz KCl replasmanı ve az miktarda salinle metabolik alkaloz tamamen düzelmiş, ardından koarktasyon cerrahi olarak onarılmıştır. [[K7 s. 2244]]</p></section>
<section class="wrap blk ders-sec" id="yb02c-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi bağımsız değerlendirin.</p>
<div data-viz="mtf" data-q="yb02c-1"></div><div data-viz="mtf" data-q="yb02c-2"></div><div data-viz="mtf" data-q="yb02c-3"></div></section>
<section class="wrap blk ders-sec" id="yb02c-p2"><h2>Part II · SOE 4 · Yoğun bakım ve resüsitasyon</h2>
<div class="card soe-soru"><p>Koarktasyonlu bebekte diürez sonrasında taşipne hafifliyor, ancak periferik perfüzyon hâlâ kötü. [[K7 s. 2243]] pH 7,52 ve baz açığı −3,0 mEq/L iken ekibe hangi sürecin gözden kaçabileceğini nasıl anlatırsınız? [[K7 s. 2243–2244]]</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Alkalemiyi tanıyın ve PaCO₂’nin 23 mmHg olmasını süren solunumsal alkalozla ilişkilendirin. [[K7 s. 2243]]</li>
<li>Beklenen HCO₃⁻ değerini 20,6 mEq/L olarak hesaplayıp bulunan 18 mEq/L ile karşılaştırın. [[K7 s. 2243]]</li>
<li>Anyon açığının 27 mEq/L ve laktatın 13,2 mEq/L kalmasını perfüzyon bulgusuyla birleştirin. [[K7 s. 2243–2244]]</li>
<li>Laktik asidoz sürerken baz açığının küçülmesini diürezle ortaya çıkmış olabilecek metabolik alkalozla açıklayın. [[K7 s. 2243–2244]]</li>
<li>Olguda salin içinde eritrosit verilmesinden sonra laktatın 2,7 mEq/L’ye düştüğünü ve kalan metabolik alkalozun KCl ile az miktarda salin verilince düzeldiğini anlatın. [[K7 s. 2244]]</li></ol>
<div class="note"><b>Çizin / Anlatın</b><p>İlk iki örnek için beklenen ve bulunan bikarbonatı yan yana yazın. [[K7 s. 2242–2243]] Yanına laktat ve anyon açığını ekleyip pH tek başına izlendiğinde hangi sürecin maskelendiğini gösterin. [[K7 s. 2242–2244]]</p></div>
<h3>Olası ek sorular</h3><ul><li>İdrar klorürü hangi metabolik alkaloz tipini ayırmaya yardım eder?</li><li>Ven kanında PO₂ neden arteriyel oksijenlenmeyi göstermez?</li><li>Heparin fazlası ölçülen PaCO₂’yi nasıl etkiler?</li></ul></section>
<section class="wrap blk ders-sec" id="yb02c-ozet"><h2>Özet</h2><ul class="ozet">
<li>Solunumsal alkalozda primer değişiklik PaCO₂ düşüşüdür ve hipotansiyon eşliğinde serebral iskemi gelişebilir. [[K7 s. 2233]][[K7 s. 2238]]</li>
<li>İdrar klorürü hacim ve klorür kaybında genellikle &lt;10 mEq/L, artmış mineralokortikoid etkinliğinde ise genellikle &gt;20 mEq/L’dir. [[K7 s. 2236–2237]]</li>
<li>PaCO₂ ile HCO₃⁻ aynı yönde değişse bile kompansasyonun büyüklüğünü kontrol edin. [[K7 s. 2239]]</li>
<li>Metabolik asidozda anyon açığı, metabolik alkalozda idrar klorürü tanıyı ilerletir. [[K7 s. 2239]]</li>
<li>Rutin kan gazında pH, PaCO₂ ve PaO₂ ölçülür, bikarbonat hesaplanır. [[K7 s. 2240]]</li>
<li>Koarktasyon olgusunda laktat ve anyon açığı yüksek kalırken baz açığının azalması üçüncü bir süreci düşündürmüştür. [[K7 s. 2243–2244]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="02c"></div>
<nav class="ders-gec"><a href="#/dersler/yogun/02b">← Asidemi: solunumsal ve metabolik asidoz</a><a href="#/dersler/yogun/03">Sonraki: Perioperatif ve yoğun bakımda beslenme →</a></nav></section>`,
  };
})();
