VERI.sorular = VERI.sorular || {};
VERI.sorular['yb01a-1'] = {
  no: 1, kok: 'Çözelti ve kompartman', kagit: 'Paper A · Yoğun bakım', kaynak: '[[K7 s. 2134–2139]]',
  onermeler: [
    { t: 'Molalitenin paydası çözeltinin litre cinsinden hacmidir.', d: false, n: 'Molalite bir kilogram çözücü başına mol sayısıdır. [[K7 s. 2134]]' },
    { t: 'İzotonik bir çözelti hücrenin hacmini değiştirmez.', d: true, n: 'Tonisiteyi hücre hacmine olan etki tanımlar. [[K7 s. 2135]]' },
    { t: 'Plazma ile interstisyumun protein derişimleri birbirine yakındır.', d: false, n: 'Endotel protein geçişini kısıtlar, protein derişimi plazmada 7, interstisyumda 2 g/dL’dir. [[K7 s. 2136]] [[K7 s. 2138]]' },
    { t: 'İskemi sırasında sodyum-potasyum pompasının aksaması hücreyi şişirebilir.', d: true, n: 'Pompa aksayınca hücre içindeki ozmotik denge bozulur ve su hücreye girer. [[K7 s. 2136–2137]]' },
    { t: 'Glukoz hücre zarının lipid tabakasından taşıyıcısız geçer.', d: false, n: 'Glukozun difüzyonuna zardaki taşıyıcı proteinler yardım eder. [[K7 s. 2139]]' },
  ],
};
VERI.sorular['yb01a-2'] = {
  no: 2, kok: 'Kapiller değişim ve sıvı yükü', kagit: 'Paper B · Yoğun bakım', kaynak: '[[K7 s. 2137–2144]]',
  onermeler: [
    { t: 'İnterstisyel basınç pozitifleşince dokuda serbest sıvı hızla artabilir.', d: true, n: 'Jeldeki serbest su artışı ödemi ve ek hacmin interstisyuma gitmesini açıklar. [[K7 s. 2137]]' },
    { t: 'Kitabın kapiller örneğinde arteriyel uçta net basınç damar dışına doğrudur.', d: true, n: 'Dışa yönelen 30 + 5 + 6 mmHg’ye karşı içe 28 mmHg etkir, net dışa 13 mmHg kalır. [[K7 s. 2141]]' },
    { t: 'Lenf akımı süzülen sıvının tamamını dolaşıma geri taşır.', d: false, n: 'Klasik modelde süzüntünün yaklaşık %10’u lenf yoluyla döner. [[K7 s. 2140]]' },
    { t: 'Örnekte iki litre serbest su hem hücre içini hem hücre dışını genişletir.', d: true, n: 'Su kazancı hücre içinde 1,2 L, hücre dışında 0,8 L’dir. [[K7 s. 2144]]' },
    { t: 'Aynı örnekte iki litre izotonik salin plazma osmolalitesini düşürür.', d: false, n: 'Hücre dışı hacim artarken osmolalite 280 mOsm/kg kalır. [[K7 s. 2144]]' },
  ],
};
VERI.sorular['yb01a-3'] = {
  no: 3, kok: 'Osmolal açık ve suyun denetimi', kagit: 'Paper B · Yoğun bakım', kaynak: '[[K7 s. 2145–2147]]',
  onermeler: [
    { t: 'Üre etkin osmolalite hesabında zorunlu bir terimdir.', d: false, n: 'Üre hücre zarını kolay geçtiği için etkin osmolalite hesabından çıkarılır. [[K7 s. 2145]]' },
    { t: 'Ketoasidozda osmolal açık görülebilir.', d: true, n: 'Yüksek keton cismi derişimi ölçülen ve hesaplanan değerleri birbirinden uzaklaştırabilir. [[K7 s. 2145]]' },
    { t: 'Atriyumun gerilmesi sodyum ve su atılımını artırabilir.', d: true, n: 'Atriyal gerilme natriüretik peptit salınımını artırır. [[K7 s. 2146]]' },
    { t: 'Ağrı, ozmotik uyarıdan bağımsız ADH salınımını artırabilir.', d: true, n: 'Ağrıyla artan sempatik etkinlik ADH salınımını destekler. [[K7 s. 2146]]' },
    { t: 'Hiperosmolaliteye karşı su alımını artıran savunma susamadır.', d: true, n: 'Susama su içmeyi uyarır ve hipernatremiye karşı başlıca savunmayı oluşturur. [[K7 s. 2146–2147]]' },
  ],
};

const YB01A_NAV = [
  ['uyari','Klinik öncelikler'], ['tonisite','Tonisite'], ['hacim','Kompartmanlar'], ['bariyer','İki bariyer'],
  ['kapiller','Kapiller basınçlar'], ['bilanco','Su bilançosu'], ['yuk','Sıvı yükü'], ['acik','Osmolal açık'],
  ['kontrol','ADH ve susama'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet'],
];
// Şekil yüklenene kadar aynı seçimlerin kaynaklı açıklamaları okunabilir.
const YB01A_OKUMA = {
  uyari: [
    'Plazma sodyumunu yorumlarken nörolojik bulguları ve düzeltme hızını birlikte değerlendirin. [[K7 s. 2132]]',
    'Potasyum bozukluğunda kardiyak etkiler ve ağır kas güçsüzlüğü, intravenöz replasmanın aciliyetini belirleyebilir. [[K7 s. 2133]]',
    'Kalsiyum bozukluğunda belirtilerin varlığı hızlı tedavi gerektirir, tedavinin yönü kalsiyumun yüksek veya düşük olmasına bağlıdır. [[K7 s. 2133]]',
    'Ameliyat sonrasında fosfatı ciddi derecede düşük hastada ventilasyon gereksinimi kas güçsüzlüğünden kaynaklanabilir. [[K7 s. 2133]]',
    'Magnezyum fazlalığında solunum ve kalp durması, eksikliğinde ise aritmi riski öne çıkar. [[K7 s. 2133]]',
  ],
  tonisite: [
    'İzotonik dış sıvı hücrenin hacmini korur, kesikli çevre başlangıçtaki hücre büyüklüğünü gösterir. [[K7 s. 2135]]',
    'Hipotonik sıvıyla karşılaşan hücreye su girer ve hücrenin dış sınırı başlangıç çevresini aşar. [[K7 s. 2135]] [[K7 s. 2139]]',
    'Hipertonik sıvıda su hücreden dışarı çıkar ve hücrenin son hacmi başlangıçtakinden küçük olur. [[K7 s. 2135]] [[K7 s. 2139]]',
  ],
  hacim: [
    'Hücre içindeki 28 L su, vücut ağırlığının %40’ına ve toplam suyun yaklaşık %67’sine karşılık gelir. [[K7 s. 2135]]',
    'İnterstisyumdaki 10,5 L su, vücut ağırlığının %15’ini ve toplam suyun %25’ini oluşturur. [[K7 s. 2135]]',
    'Plazmadaki 3,5 L su, vücut ağırlığının %5’i ve toplam suyun yaklaşık %8’idir. [[K7 s. 2135]]',
  ],
  kapiller: [
    'Arteriyel uçta üç dışa yönelik katkının toplamı içe yönelik plazma onkotik basıncını aşar, su dokuya yönelir. [[K7 s. 2141]]',
    'Venöz uçta dışa yönelik hidrostatik katkının azalmasıyla plazma onkotik basıncı baskın hale gelir, net yön damar içidir. [[K7 s. 2141]]',
  ],
  odem: [
    'İlk bölümde hücre dışı hacim arttığında kan hacmi de yükselir ve interstisyel sıvı çoğalır. [[K7 s. 2137–2138]]',
    'İnterstisyel basınç pozitifleştiğinde serbest sıvı hızla birikir, kan hacmi eğrisi yataylaşırken doku ödemi artar. [[K7 s. 2137–2138]]',
  ],
  bilanco: [
    'Günlük girişte metabolik suyu ayrı sayın ve kalan suyu toplam girişten metabolik miktarı çıkararak bulun. [[K7 s. 2142]]',
    'Günlük çıkışta hem deriden buharlaşma hem ter ayrı kalemlerdir, solunumla buharlaşma da bilançoya dahildir. [[K7 s. 2142]]',
  ],
  yuk: [
    'Yük hesabında iki kompartmanın başlangıç osmolalitesi eşit, toplamları 42 L ve başlangıç su kazançları sıfırdır. [[K7 s. 2143]]',
    'İzotonik salinle hücre içi hacim ve osmolalite korunur, hücre dışı hacimdeki artış verilen sıvının hacmine eşittir. [[K7 s. 2144]]',
    'Serbest su eklendiğinde çözünen parçacıkların toplam miktarı sabitken osmolalite düşer, her iki kompartman su kazanır. [[K7 s. 2144]]',
    'Susuz hipertonik yükte toplam su miktarı korunur, hücre dışının kazandığı su miktarı hücre içinin kaybettiği miktara eşittir. [[K7 s. 2144]]',
  ],
  acik: [
    'Plazma osmolalitesinin hesaplanan toplamına üre azotunu ve glukozu, kitaptaki birim dönüşümlerini yaparak ekleyin. [[K7 s. 2145]]',
    'Etkin osmolaliteyi hesaplarken ürenin hücre zarını kolay geçtiğini göz önünde bulundurun ve glukoz terimini koruyun. [[K7 s. 2145]]',
    'Ölçülen ve hesaplanan toplam arasındaki farkı yorumlarken hem beklenmeyen çözünen maddeleri hem plazmanın su payını düşünün. [[K7 s. 2145]]',
  ],
  kontrol: [
    'Osmoreseptörün küçülmesi arka hipofizden ADH salınımını uyarır, böbrek su tutarken susama da su alımını destekler. [[K7 s. 2146]]',
    'Osmoreseptörün şişmesi ADH salınımını baskılar, su diürezi plazma osmolalitesinin yeniden yükselmesine yardım eder. [[K7 s. 2146]]',
    'Duvar geriliminin azalması refleks yolla ADH salınımını artırır ve toplayıcı tübülde suyun geri emilimini destekler. [[K7 s. 2146]]',
    'Artan gerilme ADH salınımını baskılar, atriyumdaki gerilme ayrıca ANP salınımını artırarak su ve sodyum atılımına katkıda bulunur. [[K7 s. 2146]]',
  ],
};
const yb01aSekil = (ad, baslik, aciklama) => `<figure class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb01a_${ad}">${(YB01A_OKUMA[ad] || []).map(m => `<p>${m}</p>`).join('')}</div><figcaption class="viz-cap" aria-live="polite">${aciklama}</figcaption></figure>`;

SAYFALAR['dersler/yogun/01a'] = {
  grup: 'dersler', eyebrow: 'Yoğun bakım · Bölüm 1 · Ders 01a', baslik: 'Sıvı kompartmanları, osmolalite ve su dengesi',
  lede: 'Aynı iki litre sıvı hangi durumda hücreyi şişirir, hangi durumda damar dışında ödemi artırabilir? Plazma sodyumu ile dolaşan hacmi ayrı ayrı nasıl yorumlarsınız?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${YB01A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb01a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="yb01a-uyari"><h2>Perioperatif dönemde hangi bulgu önceliklidir?</h2>
<p class="intro">Cerrahi sırasında sıvı açığını ve kan kaybını karşılamak için büyük hacimlerde intravenöz sıvı ve kan bileşeni gerekebilir. [[K7 s. 2133]]</p>
${yb01aSekil('uyari','Elektroliti seçin, tehdit altındaki işlevi görün','Belirgin sıvı ve elektrolit bozuklukları dolaşımı, sinir sistemini ve nöromüsküler işlevi hızla etkileyebilir. [[K7 s. 2133]]')}
${yb01aSekil('periop_res','Ameliyat sonrası sıvı tedavisi ve izlem','Yatak başındaki araçları seçerek hangi klinik bulguyla ilişkili olduklarını inceleyin.')}
<p>Perioperatif dönemde bu bozukluklar sıktır. [[K7 s. 2133]] Hacim değerlendirmesini ve verilecek sıvının seçimini <a href="#/dersler/klinik/25a">klinik sıvı tedavisi</a>, tampon yanıtını <a href="#/dersler/fizyoloji/70">asit–baz fizyolojisi</a> dersinde inceleyin.</p>
<div class="yb01a-kartlar">
<article class="card"><h3>Sodyum ve hacim</h3><p>Ağır hiponatremi bulguları genellikle plazma sodyumu 120 mEq/L’nin altındayken görülür. [[K7 s. 2132]] Aşırı hızlı düzeltme, ponsta demiyelinizasyonla (santral pontin miyelinoliz) ve pontin ya da ekstrapontin alanları tutan ozmotik demiyelinizasyon sendromuyla ilişkilidir. [[K7 s. 2132]] Nörolojik sekel geçici veya kalıcı olabilir. [[K7 s. 2132]]</p><p>Hücre dışı hacim artışında pulmoner interstisyel ya da alveoler ödem, büyük plevral efüzyon veya fazla asit sıvısı gaz değişimini bozabilir. [[K7 s. 2132]]</p></article>
<article class="card"><h3>Potasyum</h3><p>İntravenöz potasyum klorür genellikle belirgin kardiyak bulgu veya ağır kas güçsüzlüğü olan ya da bu riskleri taşıyan hastalara ayrılır. [[K7 s. 2133]] İlk amaç yakın tehlikeyi gidermektir, potasyum açığının tamamlanması ayrı bir hedeftir. [[K7 s. 2133]] Kitap, ölümcül olabildiği için 6 mEq/L’yi aşan hiperkaleminin her zaman düzeltilmesini önerir. [[K7 s. 2133]]</p></article>
<article class="card"><h3>Kalsiyum</h3><p>Semptomatik hiperkalsemi hızlı tedavi gerektirir. [[K7 s. 2133]] K7 başlangıçta intravenöz salinle rehidrasyonu, ardından kıvrım diüretiğiyle kalsiyum atılımını hızlandıran diürezi (idrar 200–300 mL/saat) tarif eder. [[K7 s. 2133]] Semptomatik hipokalsemi acildir, kitap hemen intravenöz %10 kalsiyum klorürden 3–5 mL veya %10 kalsiyum glukonattan 10–20 mL verilmesini belirtir. [[K7 s. 2133]]</p></article>
<article class="card"><h3>Fosfat ve magnezyum</h3><p>Ağır hipofosfatemide kas güçsüzlüğü bazı hastalarda ameliyat sonrası mekanik ventilasyon gerektirebilir. [[K7 s. 2133]] Ağır hipermagnezemi solunum ve kalp durmasına yol açabilir. [[K7 s. 2133]] İzole hipomagnezemi kardiyak aritmiye zemin hazırladığı için elektif girişimden önce düzeltilmelidir. [[K7 s. 2133]]</p></article></div></section>

<section class="wrap blk ders-sec" id="yb01a-tonisite"><h2>Torbadaki derişim hücre için ne ifade eder?</h2>
<p class="intro">Bir çözeltiyi tarif ederken çözünen maddenin miktarını, oluşturduğu parçacık sayısını ve hücre hacmine etkisini ayrı okuyun. [[K7 s. 2134–2135]]</p>
${yb01aSekil('tonisite','Dış sıvıyı değiştirin, hücrenin yanıtını izleyin','Hipotonik ortamda hücre büyür, hipertonik ortamda küçülür, izotonik ortamda hacmini korur. [[K7 s. 2135]]')}
<p>Klinikte SI birimleriyle birlikte eski derişim ifadeleri de kullanılır. [[K7 s. 2134]] Miktar gram, mol ya da eşdeğerle belirtilirken paydada çözeltinin hacmi veya çözücünün kütlesi yer alabilir. [[K7 s. 2134]]</p>
<dl class="yb01a-sozluk">
<dt>Mol ve eşdeğer</dt><dd>Bir mol 6,02 × 10²³ moleküle karşılık gelir. [[K7 s. 2134]] İyonun eşdeğer sayısı mol miktarı ile değerliğinin büyüklüğünün çarpımıdır. [[K7 s. 2134]] Bir litre 1 M MgCl₂ çözeltisinde magnezyum için 2, klorür için de 2 eşdeğer bulunur. [[K7 s. 2134]]</dd>
<dt>Molarite ve molalite</dt><dd>Molarite bir litre çözeltideki mol sayısını (mol/L veya M), molalite bir kilogram çözücüdeki mol sayısını verir. [[K7 s. 2134]]</dd>
<dt>Osmol ve osmolalite</dt><dd>Ayrışmayan maddenin bir molü bir osmol eder, tam iyonlaşmada ise bir molün oluşturduğu parçacık sayısı hesaba girer. [[K7 s. 2134]] Bir mol NaCl ideal olarak iki osmol verir, ancak katyon-anyon etkileşimi etkinliği azaltır ve tuz yaklaşık %75 iyonlaşmış gibi davranır. [[K7 s. 2134–2135]]</dd>
<dt>Hacim mi, kütle mi?</dt><dd>Osmolarite litre çözelti başına, osmolalite kilogram çözücü başına düşen osmol sayısıdır. [[K7 s. 2135]] Sıklıkla bu iki terimle eş anlamlı kullanılan tonisite ise çözeltinin hücre hacminde oluşturduğu değişimle tanımlanır. [[K7 s. 2135]]</dd></dl>
<p>Ozmozda yarı geçirgen zarı aşamayan parçacıkların derişim farkı suyu bu parçacıkların yoğun olduğu tarafa çeker. [[K7 s. 2134]] Bu tarafta net su girişini durdurmak için uygulanması gereken basınç ozmotik basınçtır. [[K7 s. 2134]]</p>
<p>Parçacıkların ortalama kinetik enerjisi kütlelerinden bağımsız olarak benzerdir, dolayısıyla ozmotik basıncı genellikle zarı geçemeyen parçacıkların sayısı belirler. [[K7 s. 2132]] İki çözelti arasındaki 1 mOsm/L fark 19,3 mmHg ozmotik basınç oluşturur. [[K7 s. 2135]]</p></section>

<section class="wrap blk ders-sec" id="yb01a-hacim"><h2>Toplam suyun paydası ve sodyumun yeri</h2>
<p class="intro">Hücre dışı sıvı besin ve elektrolitleri hücreye ulaştırır, atıkları uzaklaştırır ve özellikle dolaşan bölümü yaşamsal önem taşır. [[K7 s. 2137]]</p>
${yb01aSekil('hacim','70 kg erkekte bir kompartman seçin','Hücre zarı hücre içini dışından, damar endoteli ise plazmayı interstisyel sıvıdan ayırır. [[K7 s. 2135]]')}
<p><a href="#/dersler/fizyoloji/01">Vücut sıvılarının temel dağılımını</a> klinik hesaba taşırken paydayı belirtin. [[K7 s. 2135]] Ortalama 70 kg erkek için toplam 42 L su, vücut ağırlığının %60’ıdır. [[K7 s. 2135]] Bunun 28 L’si hücre içinde, 10,5 L’si hücrelerin ve damar endotelinin dışında, 3,5 L’si damar içindedir. [[K7 s. 2135]]</p>
<p>Doğumda ağırlığın yaklaşık %75’i, bir aylıkken %65’i sudur. [[K7 s. 2142]] Erişkinde su payı erkekte %60, kadında %50’dir, kitap farkı yağ dokusunun payıyla açıklar. [[K7 s. 2142]] Obezite ve ileri yaşta da yağ oranıyla birlikte suyun ağırlıktaki payı azalır. [[K7 s. 2142]]</p>
<h3>Hangi madde hangi tarafta kalır?</h3>
<p>Zarların seçici geçirgenliği iki tarafta farklı maddeleri tutar ve bunların ozmotik etkisi kompartmanın su hacmini belirler. [[K7 s. 2136]] Aşağıdaki karşılaştırmada iyonlar mEq/L, protein g/dL, mol kütlesi g/mol cinsindendir. [[K7 s. 2136]]</p>
<table class="yb01a-tablo"><caption>Kompartmanlara göre derişimler ve mol kütleleri [[K7 s. 2136]]</caption><thead><tr><th>Madde</th><th>Hücre içi</th><th>Plazma</th><th>İnterstisyum</th><th>Mol kütlesi</th></tr></thead><tbody>
${[
  ['Sodyum','10','145','142','23,0'], ['Potasyum','140','4','4','39,1'], ['Kalsiyum','&lt;1','3','3','40,1'],
  ['Magnezyum','50','2','2','24,3'], ['Klorür','4','105','110','35,5'], ['Bikarbonat','10','24','28','61,0'],
  ['Fosfor','75','2','2','31,0'], ['Protein','16','7','2','—']
].map(([ad,...hucre])=>`<tr><th scope="row">${ad}</th>${hucre.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}
</tbody></table>
<p>Fosfor satırındaki 31 g/mol elemente aittir, fosfatın (PO₄³⁻) mol kütlesi 95 g/mol’dür. [[K7 s. 2136]]</p>
<p>Hücre zarı Na⁺’a, daha az ölçüde de K⁺’a geçirimsizdir. [[K7 s. 2136]] ATP kullanan pompa dışarı üç Na⁺ gönderirken içeri iki K⁺ alır, böylece başlıca ozmotik belirleyici içeride potasyum, dışarıda sodyum olur. [[K7 s. 2136]]</p>
<p>Hücrede kalan protein anyonları su çeker, pompanın eşitsiz değişim oranı göreli hücre içi hiperosmolaliteyi önler. [[K7 s. 2136–2137]] İskemi veya hipokside pompa aksadığında hücre giderek şişer. [[K7 s. 2137]] Hücre dışı hacimdeki değişim toplam vücut sodyumuyla ilişkilidir, bu miktarı alım, böbrekten atılım ve böbrek dışı kayıplar belirler. [[K7 s. 2137]]</p></section>

<section class="wrap blk ders-sec" id="yb01a-bariyer"><h2>Plazmadan hücreye giderken iki engel</h2>
<p class="intro">Plazma ve interstisyel sıvının elektrolit bileşimi birbirine yakındır, buna karşılık endotel plazma proteinlerinin, özellikle albüminin, geçişini büyük ölçüde sınırlar. [[K7 s. 2138]]</p>
${yb01aSekil('bariyer','Lümenden doku hücresine kesit','Kapiller duvarda tek sıra endotel hücresi ve bunların bazal membranı bulunur. [[K7 s. 2139]]')}
<p>Kompartmanlar arasındaki su ve çözünen madde alışverişinin çoğu, moleküllerin kinetik enerjisine bağlı rastgele hareketinden doğan difüzyonla gerçekleşir. [[K7 s. 2138]] Hızı, zarın geçirgenliği ve derişim farkı yanında basınç farkı da etkiler, çünkü basınç kinetik enerjiyi artırır. [[K7 s. 2138–2139]] Yüklü tanecikler için zarın iki tarafı arasındaki elektriksel potansiyel farkı da önemlidir. [[K7 s. 2139]]</p>
<div class="yb01a-kartlar"><article class="card"><h3>Kapiller endotel</h3>
<p>Tipik duvar yaklaşık 0,5 µm kalınlığında, komşu hücreler arasındaki yarık 6–7 nm genişliğindedir. [[K7 s. 2139]] Oksijen, karbondioksit, su ve yağda çözünen maddeler endotel hücresinin iki yüzündeki zarlardan geçebilir. [[K7 s. 2139]] Sodyum, klorür, potasyum ve glukoz gibi küçük, suda çözünen maddeler hücreler arasındaki yarıktan kolay geçer. [[K7 s. 2139]]</p>
<p>Büyük plazma proteinleri bu yarıklardan güç geçer, kitap daha geniş yarıkların bulunduğu karaciğer ve akciğeri istisna olarak verir. [[K7 s. 2139]] İnterstisyuma ulaşan protein lenfle dolaşıma döner, bu sıvının protein derişimi yaklaşık 2 g/dL’de kalır. [[K7 s. 2138]]</p></article>
<article class="card"><h3>Doku hücresinin zarı</h3>
<p>Lipid çift tabakadan oksijen, karbondioksit, su ve yağda çözünen moleküller doğrudan geçebilir. [[K7 s. 2139]] Na⁺, K⁺ ve Ca²⁺ ise özgül iyon kanallarından geçer, kanalın açılması voltaja veya bazı kanallarda asetilkolin gibi bir ligandın reseptöre bağlanmasına bağlıdır. [[K7 s. 2139]]</p>
<p>Glukoz ve amino asitler zardaki taşıyıcılara geri dönüşümlü bağlanarak kolaylaştırılmış difüzyonla geçer. [[K7 s. 2139]] Su, geçemeyen maddelerin oluşturduğu fark nedeniyle düşük osmolaliteli taraftan yüksek osmolaliteli tarafa yönelir. [[K7 s. 2139]] <a href="#/dersler/fizyoloji/04">Hücre zarında taşınma</a></p></article></div></section>

<section class="wrap blk ders-sec" id="yb01a-kapiller"><h2>Süzülen sıvı ne zaman dokuda birikir?</h2>
<p class="intro">Kapiller duvar boyunca suyun yönünü hem hidrostatik hem ozmotik kuvvetler belirler, her iki kuvvet de arteriyel ve venöz uçta etkilidir. [[K7 s. 2140]]</p>
${yb01aSekil('kapiller','Konumu kaydırın, dört basıncı toplayın','K7’nin klasik örneğinde arteriyel uçta dışa süzülme, venöz uçta içe dönüş eğilimi vardır. [[K7 s. 2140–2141]]')}
<p>Arteriyel uçta kapiller hidrostatik basınç dışa 30 mmHg’lik katkı yapar. [[K7 s. 2141]] İnterstisyumun negatif hidrostatik basıncı dışa 5, interstisyel proteinlerin onkotik etkisi dışa 6 mmHg daha ekler. [[K7 s. 2141]] Plazma onkotik basıncı içe 28 mmHg çektiğinde net basınç 13 mmHg dışa yönelir. [[K7 s. 2141]]</p>
<p>Venöz uçta kapiller hidrostatik katkı 10 mmHg’ye iner, diğer üç katkı aynı kaldığında net basınç 7 mmHg içeri yönelir. [[K7 s. 2141]] Kuvvetlerin büyüklükleri doku yatağına göre değişir. [[K7 s. 2140]] Arteriyel kapiller basıncı prekapiller sfinkter tonusu belirler. [[K7 s. 2140]] Yüksek basınç gerektiren glomerülde prekapiller sfinkter tonusu düşükken, düşük basınçlı kas kapillerinde tonus yüksektir. [[K7 s. 2140]]</p>
<p>Kitabın modelinde süzüntünün yaklaşık %90’ı kapillere geri emilir, kalan %10 (yaklaşık 2 mL/dk) interstisyumdan lenf yoluyla damar içine döner. [[K7 s. 2140]] <a href="#/dersler/fizyoloji/36">Kapillerler ve endotel</a> · <a href="#/dersler/fizyoloji/39">Lenfatik sistem</a></p>
${yb01aSekil('odem','İnterstisyum dolarken kan hacmini izleyin','Hücre dışı hacim başlangıçta her iki alana yansırken ilerleyen genişleme ağırlıkla dokuda görülür. [[K7 s. 2137–2138]]')}
<p>Normalde interstisyel suyun çoğu proteoglikanlara bağlı jel halindedir, serbest sıvı azdır ve doku basıncının yaklaşık −5 mmHg olduğu düşünülür. [[K7 s. 2137]] Hacim artarken basınç yükselir, pozitifleştiğinde jel içindeki serbest su hızla çoğalır. [[K7 s. 2137]] Bu evrede ek hacim yalnızca interstisyumu genişletir ve doku ödemi belirginleşir. [[K7 s. 2137]]</p></section>

<section class="wrap blk ders-sec" id="yb01a-bilanco"><h2>Günlük su bilançosunu kapatın</h2>
<p class="intro">Normal erişkinde günlük ortalama 2.500 mL su girişi, aynı miktardaki su kaybını karşılar. [[K7 s. 2142]]</p>
${yb01aSekil('bilanco','Su girişini ve kayıp yollarını karşılaştırın','Metabolizma enerji substratlarını kullanırken oluşan yaklaşık 300 mL su günlük toplam girişe dahildir. [[K7 s. 2142]]')}
<p>Ortalama günlük çıkışın 1.500 mL’si idrarla, 400 mL’si solunum yolundan buharlaşmayla, 400 mL’si deriden buharlaşmayla kaybedilir. [[K7 s. 2142]] Ter ve dışkı ile ayrı ayrı 100 mL kayıp toplamı 2.500 mL’ye tamamlar. [[K7 s. 2142]]</p>
<p>Buharlaşmanın ısı düzenlenmesinde de payı vardır, normal ısı kaybının %20–25’i bu yolla olur. [[K7 s. 2142]] Dokunun su içeriğini korumak için hücre içi ve dışı osmolalite sıkı denetlenir, hücre hacmindeki değişim özellikle beyinde belirgin işlev kaybına yol açabilir. [[K7 s. 2142]]</p></section>

<section class="wrap blk ders-sec" id="yb01a-yuk"><h2>Aynı başlangıçtan üç farklı sıvı yüküne</h2>
<p class="intro">Hücre dışı sıvıda osmolalite, çözünmüş parçacıkların derişimleri toplamıdır, bunların yaklaşık %90’ını sodyum ve beraberindeki anyonlar oluşturur. [[K7 s. 2142]]</p>
${yb01aSekil('yuk','Yükü seçmeden önce iki kompartmanın hacmini tahmin edin','Hücre içi ve dışı ozmotik dengede olduğundan plazma sodyumu genellikle tüm vücudun osmolalitesini yansıtır. [[K7 s. 2143]]')}
<p>İlk yaklaşımda plazma osmolalitesi ≈ 2 × [Na⁺] olarak yazılır. [[K7 s. 2142]] Bütün vücut için pay, hücre içi ve dışındaki toplam osmol miktarı, payda toplam vücut suyudur. [[K7 s. 2143]] Başlıca katyonları ve eşlik eden anyonları sayınca pay yaklaşık 2 × (hücre dışı Na⁺ miktarı + hücre içi K⁺ miktarı) olur. [[K7 s. 2142–2143]] Önemli potasyum kayıpları bu nedenle hiponatremiye katkıda bulunabilir. [[K7 s. 2143]]</p>
<div class="note plain"><b>Atlas notu.</b> Kitap birleşik denklemde plazma [Na⁺] için paydaki 2 çarpanını korur. [[K7 s. 2143]] Önceki iki bağıntı birleştirildiğinde bu çarpan sadeleşir ve [Na⁺] ≈ (hücre dışı Na⁺ miktarı + hücre içi K⁺ miktarı) / toplam vücut suyu elde edilir. [[K7 s. 2142–2143]]</div>
<div class="yb01a-kartlar">
<article class="card"><h3>Başlangıç hesabı</h3><p>K7’nin yük hesabı 70 kg erkekte 42 L suyu örnek olarak 25 L hücre içi ve 17 L hücre dışı sıvıya ayırır. [[K7 s. 2143–2145]] Her iki yerde 280 mOsm/kg ile başlandığında toplam 11.760 mOsm’un 7.000’i içeride, 4.760’ı dışarıdadır. [[K7 s. 2143]] Başlangıçta net su kazancı her iki alanda sıfır, hücre dışı sodyum 280 / 2 = 140 mEq/L’dir. [[K7 s. 2143]]</p></article>
<article class="card"><h3>2 L izotonik salin</h3><p>Toplam su 44 L’ye çıkarken toplam parçacık miktarı da 12.320 mOsm’a yükselir, osmolalite 280 mOsm/kg kalır. [[K7 s. 2144]] Hücre dışındaki 5.320 mOsm 19 L içinde dağılırken içeride 7.000 mOsm ve 25 L korunur. [[K7 s. 2144]] Verilen iki litrenin tümü hücre dışında kalır. [[K7 s. 2144]]</p></article>
<article class="card"><h3>2 L serbest su</h3><p>Osmol eklenmeden su 44 L’ye çıktığı için 11.760 / 44 ≈ 267 mOsm/kg olur. [[K7 s. 2144]] Hücre içi su 7.000 / 267 ≈ 26,2 L’ye, dışı 17,8 L’ye çıkar, kazanımlar sırasıyla 1,2 ve 0,8 L’dir. [[K7 s. 2144]] K7’nin yuvarlanmış hesabında hücre dışı sodyum yaklaşık 133 mEq/L’ye iner. [[K7 s. 2144]]</p></article>
<article class="card"><h3>Susuz hipertonik yük</h3><p>Tablo bu örneği “600 mEq NaCl” diye adlandırır ve hesapta hücre dışına 600 mOsm ekler. [[K7 s. 2144]] Bu sayısal varsayımla 12.360 mOsm / 42 kg ≈ 294 mOsm/kg olur. [[K7 s. 2144]] Dışarıdaki 5.360 mOsm yaklaşık 18,2 L su tutar, içeride 23,8 L kalır. [[K7 s. 2144]] Böylece 1,2 L su içeriden dışarı geçer, hücre dışı sodyum yaklaşık 147 mEq/L’ye çıkar. [[K7 s. 2144]]</p></article></div>
<div class="note plain"><b>Atlas notu.</b> Kitap hipertonik yükün başlığında mEq kullanır, oysa satırlardaki hacimler 600 mOsm parçacık eklenmesiyle bulunur. [[K7 s. 2144]] Eşdeğer elektrik yükünü, osmol parçacık miktarını saydığından bu iki birim birbirinin yerine kullanılamaz. [[K7 s. 2134]]</div></section>

<section class="wrap blk ders-sec" id="yb01a-acik"><h2>Ölçülen değer hesabı aşarsa</h2>
<p class="intro">Hastalıkta glukoz, daha az ölçüde de üre, hücre dışı osmolaliteye anlamlı katkıda bulunabilir. [[K7 s. 2145]]</p>
${yb01aSekil('acik','Hesaba hangi parçacıklar girer?','Üre hücre zarını kolay geçer, bu nedenle etkin osmolalite hesabından çıkarılır. [[K7 s. 2145]]')}
<p><b>Hesaplanan osmolalite ≈ 2 × [Na⁺] + glukoz / 18 + BUN / 2,8</b> olup sonuç mOsm/kg’dır. [[K7 s. 2145]] Sodyumu mEq/L, glukozu ve kan üre azotunu (BUN) mg/dL olarak kullanın. [[K7 s. 2145]] Etkin osmolalite için 2 × [Na⁺] + glukoz / 18 alınır. [[K7 s. 2145]]</p>
<p>K7 olağan plazma aralığını hacim birimiyle 280–290 mOsm/L olarak bildirir. [[K7 s. 2145]] Glukozun her 62 mg/dL artışı için plazma sodyumunda yaklaşık 1 mEq/L düşüş beklenir. [[K7 s. 2145]] Ölçülen osmolaliteyle hesaplanan toplam osmolalite arasındaki farka <b>osmolal açık</b> denir. [[K7 s. 2145]]</p>
<ul><li><b>Hesaba girmeyen molekül.</b> Belirgin açık plazmada etanol, metanol, etilen glikol, izopropil alkol ya da mannitol gibi ozmotik açıdan etkin bir maddenin yüksek derişimini düşündürür. [[K7 s. 2145]]</li>
<li><b>Biriken veya verilen çözünen madde.</b> Kronik böbrek hastalığında tutulan küçük moleküller, ketoasidozda artan keton cisimleri veya prostatın transüretral rezeksiyonu sırasında alınan büyük miktarda glisin açık oluşturabilir. [[K7 s. 2145]] <a href="#/dersler/klinik/12a">TURP sendromu</a></li>
<li><b>Plazma suyu payı.</b> Normalde plazmanın %93’ü su, %7’si lipid ve proteindir. [[K7 s. 2145]] Belirgin hiperlipidemi veya hiperproteinemide su dışındaki hacim artar, plazma sodyumu düşük ölçülebilirken su fazındaki sodyum ve gerçek osmolalite normal kalabilir. [[K7 s. 2145]] Bu durumda da osmolal açık görülebilir. [[K7 s. 2145]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb01a-kontrol"><h2>Böbrek ne kadar su tutar, hasta ne kadar su içer?</h2>
<p class="intro">Hipotalamus, su atılımını antidiüretik hormon (ADH), su alımını ise susama üzerinden ayarlayarak plazma osmolalitesini dar bir aralıkta tutar. [[K7 s. 2146]]</p>
${yb01aSekil('kontrol','Uyaranı değiştirip su yanıtını izleyin','Hücre dışı osmolalite ile dolaşımın doluluğu ADH salınımına farklı yollardan etki eder. [[K7 s. 2146]]')}
${yb01aSekil('adhyol_res','ADH salınımını ve su geri emilimini belirleyen yapılar','Önce hipotalamus ile arka hipofizi, ardından dolaşımdaki gerilme reseptörlerini ve böbrekteki hedefi bulun.')}
<ul><li><b>Osmolalite yükseldiğinde</b> hipotalamustaki duyarlı nöronlar su kaybedip küçülür, arka hipofizden ADH salınır. [[K7 s. 2146]] Toplayıcı tübüllerde su geri emilimi belirgin artar ve plazma osmolalitesi normale doğru iner. [[K7 s. 2146]] <a href="#/dersler/fizyoloji/69">Böbrekte su ve elektrolit dengesi</a></li>
<li><b>Osmolalite düştüğünde</b> osmoreseptörler şişer, ADH salınımı baskılanır ve su diürezi osmolaliteyi normale doğru yükseltir. [[K7 s. 2146]] Dolaşımdaki ADH metabolize edilince diürez 90–120 dakikada en yüksek düzeye ulaşır. [[K7 s. 2146]] Salınım tamamen baskılanırsa böbrek günde 10–20 L’ye kadar su atabilir. [[K7 s. 2146]]</li>
<li><b>Duvar gerilimi azaldığında</b> karotis baroreseptörleri ile atriyum, vena kavalar ve pulmoner arterlerdeki düşük basınç reseptörleri refleks ADH artışına aracılık eder. [[K7 s. 2146]] Gerilme artışı ADH’yi baskılar, atriyal gerilmenin artırdığı atriyal natriüretik peptit (ANP) ise sodyum ve suyun böbrekten atılmasını destekler. [[K7 s. 2146]] Ağrı, duygusal stres ve hipoksiye eşlik eden sempatik etkinlik de ADH salınımını artırır. [[K7 s. 2146]]</li>
<li><b>Su alımı gerektiğinde</b> artan osmolalite hipotalamusun lateral preoptik alanındaki osmoreseptörleri uyarır, susama kişiyi su içmeye yöneltir. [[K7 s. 2146]] Hipoosmolalite bu isteği baskılar. [[K7 s. 2146]] Su alımını artırabilen tek mekanizma olduğu için susama, hiperosmolalite ve hipernatremiye karşı başlıca savunmadır. [[K7 s. 2147]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb01a-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="yb01a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb01a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb01a-3"></div></div></section>
<section class="wrap blk ders-sec" id="yb01a-p2"><h2>Part II · SOE 4 · Yoğun bakım ve resüsitasyon</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Transüretral prostat rezeksiyonu sırasında fazla glisin alınması osmolal açıkla ilişkili olabilir. [[K7 s. 2145]] Yoğun bakımda bu durumda plazma sodyumunu, osmolaliteyi ve hacim yükünün solunumsal etkisini nasıl değerlendirirsiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Plazma sodyumunu glukozla birlikte yorumlarım, belirgin hiperglisemide sodyum düşebilir. [[K7 s. 2145]]</li><li>Toplam osmolaliteyi sodyum, glukoz ve BUN ile hesaplar, ölçülen değerle farkını alırım. [[K7 s. 2145]] Glisin yükü hesapta görünmeyen parçacıklara örnektir. [[K7 s. 2145]]</li><li>Etkin osmolalite hesabından üreyi çıkarırım ve tonisiteyi hücre hacmine etkisi üzerinden açıklarım. [[K7 s. 2135]] [[K7 s. 2145]]</li><li>Hacim artışında pulmoner interstisyel veya alveoler ödemin ve büyük efüzyonların gaz değişimini bozabileceğini değerlendiririm. [[K7 s. 2132]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Başlangıçta 25 L hücre içi ve 17 L hücre dışı suyu gösterin, 2 L izotonik salin ile 2 L serbest suyun son dağılımlarını karşılaştırın. [[K7 s. 2143–2144]]</div>
<h3>Ek sorular</h3><ul><li>Normal su fazı sodyumuna karşın plazma sodyumu hangi koşullarda düşük ölçülebilir? [[K7 s. 2145]]</li><li>Hangi hacim reseptörleri ADH salınımını etkiler? [[K7 s. 2146]]</li><li>Hiponatremi aşırı hızlı düzeltilirse hangi nörolojik sekel gelişebilir? [[K7 s. 2132]]</li></ul></section>
<section class="wrap blk ders-sec" id="yb01a-ozet"><h2>Özet</h2><ul class="ozet">
<li>Toplam sodyum hücre dışı hacimle ilişkilidir, plazma sodyum derişimi ise genellikle vücut sıvılarının osmolalitesini yansıtır. [[K7 s. 2137]] [[K7 s. 2143]]</li>
<li>İzotonik salin hücre dışında kalırken serbest su iki alana da dağılır, hipertonik yük hücreden su çeker. [[K7 s. 2144]]</li>
<li>Osmolal açık için ölçülen değeri hesaplanan toplam osmolaliteyle karşılaştırın, hücre hacmi için etkin osmolaliteyi yorumlayın. [[K7 s. 2135]] [[K7 s. 2145]]</li>
<li>ADH su atılımını azaltır, susama ise hiperosmolaliteye karşı su alımını artırır. [[K7 s. 2146–2147]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="01a"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/yogun">← İçindekiler</a><a href="#/dersler/yogun/01b">Sonraki: Hiperosmolalite/hipernatremi ve hipoosmolalite/hiponatremi →</a></nav></section>`,
};
