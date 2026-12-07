VERI.sorular = VERI.sorular || {};
VERI.sorular['yb02b-1'] = {
  no: 1, kok: 'Hiperkapni ve organ yanıtı', kagit: 'Paper B · Yoğun bakım', kaynak: '[[K7 s. 2221–2225]]',
  onermeler: [
    { t: 'Ağır asidemide ventriküler fibrilasyon eşiği yükselir.', d: false, n: 'Kalbin fibrilasyon eşiği düşer. [[K7 s. 2221]]' },
    { t: 'Akut hiperkapnide tamponlamaya hemoglobin katılır.', d: true, n: 'İlk saatlerde böbreğin katkısı sınırlıyken hemoglobin H⁺ tamponlar. [[K7 s. 2223]]' },
    { t: 'Renal kompansasyon ilk 6 saatte en yüksek düzeyine ulaşır.', d: false, n: 'En yüksek yanıtın gelişmesi 3–5 gün sürebilir. [[K7 s. 2223]]' },
    { t: 'CO₂ narkozu mekanik ventilasyon endikasyonudur.', d: true, n: 'CO₂ narkozu, ağır asidoz ve solunum kası yorgunluğu ventilasyon desteğini gerektirebilir. [[K7 s. 2224]]' },
    { t: 'Kronik hiperkapni üzerine akut yetersizlikte hedef PaCO₂ her hasta için 40 mmHg’dir.', d: false, n: 'Hedef hastanın alışılmış PaCO₂ değeridir. [[K7 s. 2224–2225]]' },
  ],
};
VERI.sorular['yb02b-2'] = {
  no: 2, kok: 'Anyon açığı hangi ipucunu verir?', kagit: 'Paper B · Yoğun bakım', kaynak: '[[K7 s. 2227–2230]]',
  onermeler: [
    { t: 'Hipoalbüminemi plazma anyon açığını küçültebilir.', d: true, n: 'Albümin ölçülmeyen anyonların başlıca bileşenidir; her 1 g/dL azalış açığı 2,5 mEq/L küçültür. [[K7 s. 2227]]' },
    { t: 'Etilen glikol zehirlenmesindeki asidozun başlıca sorumlusu glikolik asittir.', d: true, n: 'Glikolik asit asidoza, sonraki ürün olan oksalik asit ise tübüler hasara katkıda bulunabilir. [[K7 s. 2229]]' },
    { t: 'Kısa bağırsak sendromunda rutin laktat ölçümü D-laktatı saptar.', d: false, n: 'D-laktat rutin testin ölçmediği izomerdir. [[K7 s. 2228]]' },
    { t: 'Tip 2 renal tübüler asidozun temel kusuru distal H⁺ sekresyonundadır.', d: false, n: 'Tip 2’de proksimal tübülde bikarbonat geri emilimi bozulur. [[K7 s. 2230]]' },
    { t: 'Metabolik asidozda idrar anyon açığının negatifleşmesi amonyum atılımındaki artışla uyumludur.', d: true, n: 'NH₄⁺ ile birlikte Cl⁻ atılımı artınca hesaplanan fark negatife döner. [[K7 s. 2229]]' },
  ],
};
VERI.sorular['yb02b-3'] = {
  no: 3, kok: 'Nedene yönelik tedavi ve yeniden ölçüm', kagit: 'Paper B · Yoğun bakım', kaynak: '[[K7 s. 2231–2233]]',
  onermeler: [
    { t: 'Düşük akımda laboratuvar izlemi olmadan rutin yüksek doz bikarbonat önerilir.', d: false, n: 'Kitap bunu önermez: CO₂ atılımı bozulmuşsa paradoksal hücre içi asidoz gelişebilir. [[K7 s. 2231]]' },
    { t: 'Diyabetik ketoasidozda ozmotik diüreze bağlı sıvı açığı öncelikle karşılanır.', d: true, n: 'Hipergliseminin yol açtığı su kaybı tedavinin ilk hedefidir. [[K7 s. 2232]]' },
    { t: 'Laktik asidozda ilk hedefler oksijenasyon ve doku perfüzyonudur.', d: true, n: 'Tedavi önce dokunun oksijenlenmesini ve kanlanmasını yeniden sağlamaya yönelir. [[K7 s. 2232]]' },
    { t: 'Hesaplanan 210 mEq bikarbonatın yarısı verildikten sonra kan gazı yeniden ölçülür.', d: true, n: 'Kitaptaki örnekte ilk infüzyon 105 mEq ile sınırlıdır. [[K7 s. 2232]]' },
    { t: 'Hiperkalemik asidotik hastada süksinilkolinden genellikle kaçınılır.', d: true, n: 'Süksinilkolin plazma potasyumunu daha da yükseltebilir. [[K7 s. 2233]]' },
  ],
};

(function () {
  const nav = [
    ['etki','Organ etkileri'], ['solunum','Hiperkapni'], ['ventilasyon','Ventilasyon hedefi'],
    ['acik','Plazma anyon açığı'], ['yuksek','Yüksek açık'], ['normal','Normal açık'],
    ['tedavi','Metabolik tedavi'], ['doz','Dağılım hacmi'], ['anestezi','Anestezi'],
    ['p1','Part I'], ['p2','Part II'], ['ozet','Özet'],
  ];
  const sekil = (id, baslik, aciklama) => `<div class="viz"><div class="viz-head"><b>${baslik}</b></div><div data-viz="yb02b_${id}"></div><p class="viz-cap">${aciklama}</p></div>`;
  SAYFALAR['dersler/yogun/02b'] = {
    grup: 'dersler', eyebrow: 'Yoğun bakım · Bölüm 2 · Ders 02b', baslik: 'Asidemi: solunumsal ve metabolik asidoz',
    lede: 'Arter pH’sı düştüğünde önce hangi değişkeni açıklamanız gerekir? PaCO₂, bikarbonat ve anyon açığını birlikte okuyarak ventilasyon hedefini ve tedavinin ilk adımını seçin.',
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${nav.map(([id, ad], i) => `<button type="button" data-scroll="yb02b-${id}"><span>${i + 1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="yb02b-etki"><h2>pH düştüğünde hangi organ yanıtı ağır basar?</h2>
<p class="intro">Asideminin toplam etkisini iki karşıt etkinin dengesi belirler: H⁺ iyonunun dokulara doğrudan etkisi ve sempatoadrenal aktivasyon. [[K7 s. 2220–2221]]</p>
<ul><li><b>Dolaşım.</b> pH 7,20’nin altına düştüğünde miyokardın kasılma gücü ve periferik damar direnci azalır, hipotansiyon giderek derinleşebilir. [[K7 s. 2221]] Oksihemoglobin ayrışma eğrisi sağa kaysa da ağır asidozda dokular hipoksik kalabilir. [[K7 s. 2221]]</li>
<li><b>Ritim ve vazopresör yanıtı.</b> Hem miyokardın hem damar düz kasının endojen ve dışarıdan verilen katekolaminlere yanıtı azalır, ventriküler fibrilasyon eşiği düşer. [[K7 s. 2221]]</li>
<li><b>Potasyum.</b> Hücre dışındaki H⁺ hücreye girerken K⁺ dışarı çıkar ve yaşamı tehdit eden hiperkalemi gelişebilir. [[K7 s. 2221]] Kitabın yaklaşık ilişkisinde pH’nın her 0,10 birimlik düşüşüne plazma K⁺ düzeyinde 0,6 mEq/L artış karşılık gelir. [[K7 s. 2221]]</li>
<li><b>Bilinç.</b> CO₂ kan–beyin bariyerini kolay geçer, H⁺ ise güçlükle geçer. [[K7 s. 2221]] Bu nedenle santral sinir sistemi depresyonu solunumsal asidozda daha belirgindir ve CO₂ narkozu olarak adlandırılır. [[K7 s. 2221]]</li></ul>
${sekil('etki','pH düşüşü plazma potasyumunu ne kadar artırır?','Ağır asidemide doğrudan kas depresyonu dolaşımı bozabilir. [[K7 s. 2221]]')}
<p>H⁺ iyonunun yük yoğunluğu yüksektir ve oluşturduğu elektrik alanı, fizyolojik moleküllerdeki hidrojen bağlarının gücünü değiştirebilir. [[K7 s. 2220]] Biyokimyasal tepkimeler bu değişime duyarlıdır ve H⁺ derişimi 36–43 nmol/L gibi dar bir aralıkta tutulur. [[K7 s. 2220]]</p>
</section>

<section class="wrap blk ders-sec" id="yb02b-solunum"><h2>Hiperkapni yeni mi, kronik mi?</h2>
<p class="intro">Solunumsal asidozda ilk değişiklik arter PaCO₂’sinin yükselmesidir, bikarbonat yanıtının büyüklüğü ise bu yükselmenin ne kadar sürdüğüne bağlıdır. [[K7 s. 2221–2223]]</p>
${sekil('komp','Aynı PaCO₂ artışında iki farklı bikarbonat yanıtı','Eğriler 40 mmHg üzerindeki PaCO₂ için plazma bikarbonatındaki yaklaşık artışı gösterir. [[K7 s. 2223]]')}
<p>CO₂ biriktikçe CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ dengesi sağa kayar, H⁺ artar ve arter pH’sı düşer. [[K7 s. 2221]] Başlangıçta bikarbonat derişimi çok az değişir. [[K7 s. 2221]] <a href="#/dersler/fizyoloji/70">Asit–baz fizyolojisi</a> · <a href="#/dersler/yogun/02a">Tamponlar ve kompansasyon</a></p>
<ul><li><b>Akut artış (6–12 saat).</b> Tampon yükünü başlıca hemoglobin ile hücre içi sıvı ve kemikteki iyon değişimi taşır. [[K7 s. 2223]] Hücre dışındaki H⁺ karşılığında bu depolardan Na⁺ ve K⁺ çıkar, böbreğin ek bikarbonat tutma kapasitesi henüz sınırlıdır. [[K7 s. 2223]] PaCO₂’nin 40 mmHg üzerine her 10 mmHg çıkışında HCO₃⁻ yaklaşık 1 mEq/L artar. [[K7 s. 2223]]</li>
<li><b>Süren hiperkapni.</b> Renal kompansasyon 12–24 saat sonra belirginleşir ve en yüksek düzeyine ulaşması 3–5 gün sürebilir. [[K7 s. 2223]] Kronik durumda aynı 10 mmHg artışın karşılığı yaklaşık 4 mEq/L bikarbonattır. [[K7 s. 2223]]</li></ul>
<details><summary>Eğriyi okuyun: PaCO₂ 50 mmHg’ye geldiğinde iki nokta neden ayrılır?</summary><p>40 mmHg’den 50 mmHg’ye yükseliş her iki durumda da aynı CO₂ artışıdır. [[K7 s. 2223]] Ancak ilk saatlerde eğrideki nokta başlangıcın yalnızca 1 mEq/L üzerinde kalırken, kronik yanıtta fark 4 mEq/L’ye çıkar. [[K7 s. 2223]] Düşey eksen hastanın toplam bikarbonat derişimini değil, başlangıca göre beklenen değişimi gösterir. [[K7 s. 2223]]</p></details>
<h3>CO₂ üretimi mi arttı, alveoler ventilasyon mu azaldı?</h3>
<p>PaCO₂, CO₂ üretiminin alveoler ventilasyona oranıyla değişir. [[K7 s. 2221]] Yağ ve karbonhidrat metabolizması CO₂ üretir, üretim hızını kas etkinliği, vücut sıcaklığı ve tiroit hormonlarının etkinliği değiştirebilir. [[K7 s. 2221]] Üretim çoğu durumda fazla değişmediği için en sık neden alveoler hipoventilasyondur. [[K7 s. 2221–2222]]</p>
<dl class="yb02b-kartlar">
<dt>Merkez ve solunum pompası</dt><dd>İlaçlar, uyku bozuklukları, obezite hipoventilasyon (Pickwick) sendromu, serebral iskemi ve travma merkezi solunum denetimini baskılayabilir. [[K7 s. 2222]] Miyopati ve nöropatiler kas yanıtını, yelken göğüs ve kifoskolyoz ise göğüs kafesinin hareketini kısıtlayabilir. [[K7 s. 2222]]</dd>
<dt>Plevra ve hava yolu</dt><dd>Pnömotoraks ve plevral efüzyon plevral nedenlerdir. [[K7 s. 2222]] Üst hava yolunda yabancı cisim, tümör, laringospazm veya uyku bozukluğu, alt hava yolunda ağır astım, kronik obstrüktif akciğer hastalığı veya tümör düşünülür. [[K7 s. 2222]]</dd>
<dt>Akciğer ve ventilatör</dt><dd>Kardiyojenik ya da nonkardiyojenik akciğer ödemi, pulmoner emboli, pnömoni, aspirasyon ve interstisyel akciğer hastalığı ayırıcı tanıya girer. [[K7 s. 2223]] Mekanik ventilasyon alan hastada cihaz arızası da hipoventilasyon nedeni olabilir. [[K7 s. 2223]]</dd>
<dt>Artmış CO₂ yükü</dt><dd>Ventilasyonu artırma kapasitesi sınırlıysa malign hipertermi, status epileptikus, tiroit fırtınası, nöroleptik malign sendrom veya serotonin sendromunda üretim artışı asidozu başlatabilir. [[K7 s. 2222]] Aşırı kalori yükü, şiddetli titreme, uzamış nöbet ve geniş yanıklar da CO₂ üretimini artırabilir. [[K7 s. 2223]]</dd></dl></section>

<section class="wrap blk ders-sec" id="yb02b-ventilasyon"><h2>Solunumsal asidozda hangi PaCO₂ hedeflenir?</h2>
<p class="intro">Tedavinin amacı CO₂ üretimi ile uzaklaştırılması arasındaki dengeyi kurmaktır ve çoğu hastada bu, alveoler ventilasyonu artırmayı gerektirir. [[K7 s. 2224]]</p>
${sekil('vent','Alveoler ventilasyon CO₂ atılımını nasıl değiştirir?','Kronik hiperkapnisi olan hastada akut yetersizlik gelişirse PaCO₂ hastanın kendi bazal düzeyine getirilir. [[K7 s. 2224]]')}
<ul><li><b>Ventilasyonu düzelt.</b> Nedene göre bronkodilatasyon, narkozun geri çevrilmesi veya diürezle akciğer kompliyansının iyileştirilmesi alveoler ventilasyonu artırabilir. [[K7 s. 2224]] Ağır asidoz (pH &lt;7,20), CO₂ narkozu ve solunum kaslarının yorulması mekanik ventilasyon endikasyonlarıdır. [[K7 s. 2224]]</li>
<li><b>Oksijenasyonu değerlendir.</b> Hipoksemi sık eşlik ettiği için solutulan oksijen derişimini artırmak çoğu kez gerekir. [[K7 s. 2224]] Kronik hiperkapnili bazı hastalarda solunum dürtüsü hipoksemiye bağımlı olabilir. [[K7 s. 2224–2225]] Bu hastalarda göreli hiperoksi veya PaCO₂’yi hızla 40 mmHg’ye indirmek ağır hipoventilasyonu tetikleyebilir, ayrıca bu PaCO₂ düzeyi solunumsal alkaloza eşdeğer bir durum yaratır. [[K7 s. 2224–2225]]</li>
<li><b>Üretimi azalt.</b> Malign hipertermide dantrolen, tiroit fırtınasında antitiroit ilaç, aşırı enteral ya da parenteral beslenmede kalori kısıtlaması nedene yöneliktir. [[K7 s. 2224]] Kitap, status epileptikusta kas aktivitesinin yol açtığı CO₂ üretimini azaltmak için kas paralizisini örnek verir. [[K7 s. 2224]]</li></ul>
<div class="note plain"><b>Atlas notu.</b> Kitap status epileptikusta kas paralizisini CO₂ üretimini azaltan girişimler arasında sayar. [[K7 s. 2224]] Bu doğrudur, ancak nöromüsküler blok beyindeki nöbet aktivitesini tedavi etmez ve gizler; antiepileptik tedavi sürmelidir.</div>
<h3>Tamponun sınırı</h3>
<p>Solunumsal asidozda intravenöz NaHCO₃ gereksinimi nadirdir, kitap istisna olarak pH &lt;7,10 ile HCO₃⁻ &lt;15 mEq/L’nin birlikte bulunduğu durumu verir. [[K7 s. 2224]] H⁺ + HCO₃⁻ ⇌ CO₂ + H₂O tepkimesi nedeniyle özellikle bolus bikarbonat PaCO₂’yi geçici olarak yükseltir. [[K7 s. 2224]]</p>
<p>Carbicarb, 0,3 M sodyum bikarbonat ile 0,3 M sodyum karbonat karışımıdır ve tamponlama sırasında başlıca bikarbonat oluşturur. [[K7 s. 2224]] Trometamin (THAM) sodyum içermez ve hücre içinde daha etkili bir tampon olabilir. [[K7 s. 2224]]</p>
<p>CO₂ oluşturmamaları kuramsal bir avantajdır ancak bu iki tamponun bikarbonattan daha etkili olduğunu gösteren kanıt çok sınırlıdır. [[K7 s. 2224]] Kitap, yayımlandığı dönemde her ikisinin de ABD’de klinik kullanım için temin edilemediğini belirtir. [[K7 s. 2224]]</p></section>

<section class="wrap blk ders-sec" id="yb02b-acik"><h2>Bikarbonat düşerken yerini hangi anyon alır?</h2>
<p class="intro">Metabolik asidozun başlangıç bulgusu plazma HCO₃⁻ derişiminin düşmesidir, nedenini ayırmada plazma anyon açığı yol gösterir. [[K7 s. 2225]]</p>
${sekil('acik','Bikarbonat azalınca hangi anyonun payı artar?','Bikarbonatın yerini ölçülmeyen bir anyon alırsa açık büyür, klorür alırsa açık genellikle normal kalır. [[K7 s. 2228–2229]]')}
<p>Bikarbonat üç yolla azalır: güçlü bir uçucu olmayan asidi tamponlarken tüketilir, sindirim kanalı veya böbrekten kaybedilir ya da hücre dışı sıvı hızla bikarbonatsız sıvıyla seyrelir. [[K7 s. 2225]] PaCO₂ aynı oranda düşmezse arter pH’sı azalır. [[K7 s. 2225]] Basit metabolik asidozda akciğer yanıtı Kussmaul solunumu kadar belirgin hiperventilasyon oluşturabilir ama pH’yı genellikle tam normalleştiremez. [[K7 s. 2225]]</p>
<div class="note"><b>Plazma anyon açığı</b> = [Na⁺] − ([Cl⁻] + [HCO₃⁻]); kitap örneğinde 140 − (104 + 24) = 12 mEq/L, normal aralık 7–14 mEq/L’dir. [[K7 s. 2226–2227]] Bazı hesaplamalarda ölçülen katyonlara K⁺ da eklenir. [[K7 s. 2227]]</div>
<p>Plazmada toplam pozitif ve negatif yükler eşittir. [[K7 s. 2227]] Hesaplanan açık, ölçüme girmeyen anyonların toplamından ölçüme girmeyen katyonların toplamı çıkarılınca kalan farkı gösterir. [[K7 s. 2227]] K⁺’u dışarıda bırakan formülde ölçülmeyen katyonlar arasında K⁺, Ca²⁺ ve Mg²⁺ bulunur. [[K7 s. 2227]] Ölçülmeyen anyonlara plazma proteinleri dâhil organik anyonlar, fosfatlar ve sülfatlar dahildir. [[K7 s. 2227]]</p>
<ul><li><b>Albümin etkisi.</b> Normal açığın en büyük payı, yaklaşık 11 mEq/L, albüminden gelir. [[K7 s. 2227]] Albümin derişiminde her 1 g/dL azalma beklenen açığı 2,5 mEq/L küçültür. [[K7 s. 2227]]</li>
<li><b>Açığın yükselmesi.</b> Ölçülmeyen anyonlar arttığında veya ölçülmeyen katyonlar azaldığında açık büyür. [[K7 s. 2227]] Asidoz sırasında 20 mEq/L’ye kadar yükselmeler tek başına tanıyı ayırt ettirmeyebilir, 30 mEq/L üzeri ise genellikle yüksek anyon açıklı asidoza işaret eder. [[K7 s. 2227]] Metabolik alkaloz da hücre dışı hacmin azalması, albüminin yükünün artması ve kompansatuar laktat üretimiyle açığı büyütebilir. [[K7 s. 2227]]</li>
<li><b>Açığın küçülmesi.</b> Ölçülmeyen anyonlar azaldığında ya da ölçülmeyen katyonlar arttığında açık daralır. [[K7 s. 2227]] Hipoalbüminemi, bromür veya lityum zehirlenmesi ve multipl miyelom düşük plazma anyon açığına eşlik edebilir. [[K7 s. 2227]]</li></ul>
<details><summary>Albümin düşmüşse aynı sayısal açığı nasıl okursunuz?</summary><p>Albüminin 1 g/dL azalmasıyla, diğer yükler aynı kaldığında, kitap örneğindeki 12 mEq/L açık yaklaşık 9,5 mEq/L’ye iner. [[K7 s. 2227]] Böyle bir plazmada yeni ölçülmeyen anyonların birikmesi açığı bu daha düşük başlangıç noktasından yükseltir. [[K7 s. 2227]] Bu nedenle tek bir sayıyı yorumlarken albüminin ölçülmeyen anyonlara katkısını da hesaba katın. [[K7 s. 2227]]</p></details></section>

<section class="wrap blk ders-sec" id="yb02b-yuksek"><h2>Yüksek açıkta hangi asit birikmiştir?</h2>
<p class="intro">Uçucu olmayan güçlü bir asit ayrıştığında H⁺ bikarbonatı tüketerek CO₂ oluşturur, eşlenik anyon ise hücre dışı sıvıda birikir. [[K7 s. 2228]]</p>
${sekil('asit','Maruziyetin etkisini organ üzerinde bulun','Salisilat, metanol ve etilen glikol yüksek anyon açığına farklı yollarla neden olur. [[K7 s. 2229]]')}
<h3>Vücutta oluşan asitler</h3>
<dl class="yb02b-kartlar"><dt>Böbrekten atılamayan asitler</dt><dd>Organik asitleri normalde böbrek idrarla uzaklaştırır. [[K7 s. 2228]] Böbrek hasarı veya yetmezliğinde glomerüler filtrasyon hızı 20 mL/dk’nın altına inerse bu asitler birikir ve metabolik asidoz genellikle ilerler. [[K7 s. 2228]] <a href="#/dersler/klinik/11b">Böbrek yetmezliğinin sistemik etkileri</a></dd>
<dt>Laktat üretimi ve kullanımı</dt><dd>Anaerobik glikolizin son ürünü laktik asit, ağır doku hipoksisinde hızla birikebilir. [[K7 s. 2228]] Hipoksemi, hipoperfüzyona bağlı iskemi veya siyanür zehirlenmesinde olduğu gibi dokunun oksijen kullanamaması bu sonucu doğurabilir. [[K7 s. 2228]] Daha seyrek olarak sorun laktat kullanımının azalmasıdır, bu işlevi başlıca karaciğer ve daha az ölçüde böbrek üstlenir. [[K7 s. 2228]] Hipoperfüzyon, alkolizm ve karaciğer hastalığı laktat kullanımını azaltabilir. [[K7 s. 2228]]</dd>
<dt>Kısa bağırsakta ölçümün sınırı</dt><dd>Rutin olarak ölçülen laktatın normal derişimi 0,3–1,3 mEq/L’dir. [[K7 s. 2228]] Kısa bağırsak sendromunda kolon bakterileri besinlerdeki glikoz ve nişastadan D-laktat üretebilir ve bu ürün sistemik dolaşıma geçebilir. [[K7 s. 2228]] D-laktat, rutin ölçümde kullanılan laktat dehidrogenaz tarafından tanınmadığı için test bu asit yükünü göstermez. [[K7 s. 2228]]</dd>
<dt>Ketonlar ve karma asit yükü</dt><dd>Mutlak veya göreli insülin eksikliği hiperglisemiye, β-hidroksibütirik asit ile asetoasetik asit birikimine ve ilerleyici diyabetik ketoasidoza yol açabilir. [[K7 s. 2228]] Açlık veya aşırı alkol alımından sonra da ketoasidoz görülebilir. [[K7 s. 2228]] Ağır alkol zehirlenmesinde ve nonketotik hiperozmolar komada laktik asit, ketoasitler veya tanımlanmamış başka asitler tabloya birlikte katkıda bulunabilir. [[K7 s. 2228]]</dd>
<dt>Doğuştan metabolizma bozuklukları</dt><dd>Akçaağaç şurubu idrar hastalığı, metilmalonik asidüri, propiyonik asidemi ve izovalerik asidemide anormal amino asitlerin birikmesi yüksek açık oluşturabilir. [[K7 s. 2228–2229]]</dd></dl>
<details><summary>Oksijenlenme, perfüzyon ve laktat kullanımı nasıl ayrılır?</summary><p>Hipoksemide dokunun oksijen kaynağı azalır, iskemide sorun oksijeni taşıyan kanın dokuya yeterince ulaşamamasıdır. [[K7 s. 2228]] Siyanür örneğindeyse doku kendisine ulaşan oksijeni kullanamaz. [[K7 s. 2228]] Bu üç yol laktat üretimini artırabilir, oysa karaciğer hastalığında laktatın kandan uzaklaştırılmasındaki azalma da yüksek düzeyi açıklayabilir. [[K7 s. 2228]]</p></details>
<h3>Dışarıdan alınan maddeler ve diğer nedenler</h3>
<ul><li><b>Salisilat.</b> Yüksek miktarda alındığında salisilik asit ve asidik ara ürünler birikir. [[K7 s. 2229]] Salisilat solunumu da doğrudan uyardığından erişkinlerin çoğunda metabolik asidoza solunumsal alkaloz eklenir. [[K7 s. 2229]]</li>
<li><b>Metanol.</b> Alkol dehidrogenaz metanolü yavaş oksitler ve retinaya toksik formik asit oluşana kadar belirtiler gecikebilir. [[K7 s. 2229]] Asidoz ve retinit sık görülür, artmış açığa asetik asit dâhil birden fazla organik asit katkı verir. [[K7 s. 2229]]</li>
<li><b>Etilen glikol.</b> Alkol dehidrogenaz aracılığıyla oluşan glikolik asit asidozun başlıca nedenidir. [[K7 s. 2229]] Ardından oluşan oksalik asit böbrek tübüllerinde çökerek akut böbrek hasarına yol açabilir. [[K7 s. 2229]]</li>
<li><b>Diğer nedenler.</b> Kitabın yüksek açık ayırıcı tanısında paraldehit, toluen, kükürt ve rabdomiyoliz de yer alır. [[K7 s. 2226]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb02b-normal"><h2>Normal açıkta böbrek asit yüküne yanıt veriyor mu?</h2>
<p class="intro">Hiperkloremik asidozda kaybolan bikarbonatın yerini klorür alır, en sık nedenler sindirim kanalı veya böbrekten kayıp ve aşırı intravenöz %0,9 NaCl verilmesidir. [[K7 s. 2229]]</p>
${sekil('idrar','Amonyum yanıtını değiştirin, idrar anyon açığını okuyun','Sistemik asidozda beklenen amonyum klorür atılımı idrar anyon açığını negatife çevirir. [[K7 s. 2229]]')}
<p>İdrar anyon açığını idrarda ([Na⁺] + [K⁺]) − [Cl⁻] ile hesaplayın. [[K7 s. 2229]] Olağan koşullarda sonuç pozitiftir veya sıfıra yakındır, başlıca ölçülmeyen katyon NH₄⁺’tur. [[K7 s. 2229]] Metabolik asidoza uygun renal yanıt NH₄⁺ ile Cl⁻ atılımının artmasıdır ve sonuç negatif olur. [[K7 s. 2229]] Böbrek yetmezliğinde veya tübüler asidozda H⁺ ya da NH₄⁺ sekresyonu yetersiz kalırsa sistemik asidoza rağmen sonuç pozitiftir. [[K7 s. 2229]]</p>
<h3>Sindirim kanalı ve üriner diversiyon</h3>
<ul><li>İshal sıvısı 20–50 mEq/L bikarbonat içerir ve ishal hiperkloremik asidozun sık bir nedenidir. [[K7 s. 2230]] İnce bağırsak, safra veya pankreas fistüllerinden bikarbonattan zengin salgıların büyük hacimde kaybı da aynı tabloyu oluşturabilir. [[K7 s. 2226–2230]]</li>
<li>Üreterosigmoidostomi sonrasında veya ileal ansla oluşturulan yeni mesane fazla uzun ya da kısmen tıkalıysa hiperkloremik asidoz sık gelişir. [[K7 s. 2230]]</li>
<li>Klorür içeren, emilmeyen anyon değiştirici reçinelerden kolestiramin bağırsakta bikarbonatı bağlar. [[K7 s. 2230]] Fazla miktarda alınan kalsiyum veya magnezyum klorürde ise katyonlar bikarbonatla çözünmeyen tuz oluşturur, sonuçta bikarbonat kaybı ve klorür emilimi artar. [[K7 s. 2230]]</li></ul>
<h3>Renal tübüler asidozun (RTA) yerini bulun</h3>
<p>Böbrekten baz kaybı, filtre edilen bikarbonatın geri emilememesinden veya H⁺’ın titre edilebilir asit ve amonyum şeklinde yeterince atılamamasından kaynaklanabilir. [[K7 s. 2230]] Asetazolamid gibi karbonik anhidraz inhibitörleri ve RTA bu kusurlarla ilişkilidir. [[K7 s. 2230]]</p>
<p>RTA’da böbreğin sistemik asit üretimine yanıtı yetersizdir, diğer böbrek işlevleri normaldir. [[K7 s. 2230]] Kitap, sistemik asidemiye göre uygunsuz yüksek idrar pH’sını yetersiz asitleşmenin bir bulgusu olarak tarif eder. [[K7 s. 2230]] <a href="#/dersler/fizyoloji/68">Renal filtrasyon ve geri emilim</a></p>
<ul><li><b>Tip 1.</b> Distal tübülde H⁺ sekresyon kusuru vardır. [[K7 s. 2230]]</li>
<li><b>Tip 2.</b> Proksimal tübül filtre edilmiş bikarbonatı yeterince geri ememez. [[K7 s. 2230]]</li>
<li><b>Tip 3.</b> Distal sekresyon ve proksimal geri emilim kusurları birliktedir. [[K7 s. 2230]]</li>
<li><b>Tip 4.</b> Aldosteron eksikliği veya böbreğin aldosterona duyarsızlığı söz konusudur. [[K7 s. 2230]]</li></ul>
${sekil('rta','Tübüler kusuru seçerek RTA tipini bulun','Distal sekresyon ve proksimal geri emilim kusurları ayrı ayrı veya birlikte görülebilir. [[K7 s. 2230]]')}

<details><summary>Plazma anyon açığı ile idrar anyon açığı aynı soruyu mu yanıtlar?</summary><p>Plazmada normal açıkla birlikte hiperkloremi, bikarbonatın yerini büyük ölçüde klorürün aldığını düşündürür. [[K7 s. 2229]] İdrarda ise sorulan soru, böbreğin sistemik asit yüküne daha fazla amonyum atarak yanıt verip vermediğidir. [[K7 s. 2229]] Örneğin ishalde bikarbonat kaybı bağırsaktadır, bu kayba uygun renal yanıt idrar açığının negatife dönmesidir. [[K7 s. 2229–2230]]</p></details>
<h3>Verilen sıvı ve klorür yükü</h3>
<p>Hücre dışı hacim klorürden zengin, bikarbonatsız sıvıyla hızla genişletilirse HCO₃⁻ verilen hacimle orantılı seyrelir ve Cl⁻ yükselir. [[K7 s. 2230–2231]] Yazarlar bu nedenle sıvı resüsitasyonunda %0,9 NaCl yerine dengeli tuz çözeltilerini tercih eder. [[K7 s. 2231]]</p>
<p>Parenteral beslenmede amino asit infüzyonları organik anyonlardan daha fazla organik katyon içerir, katyonik amino asitlerin karşı iyonu olan klorür hiperkloremik asidoza katkıda bulunabilir. [[K7 s. 2231]] Amonyum klorür, lizin hidroklorür ve arjinin hidroklorür de klorür içeren asit kaynaklarıdır. [[K7 s. 2226]] Özellikle metabolik alkaloz tedavisi amacıyla yüksek klorür yükü verilmesi asidoza yol açabilir. [[K7 s. 2231]]</p></section>

<section class="wrap blk ders-sec" id="yb02b-tedavi"><h2>Metabolik asidozda önce ne düzeltilir?</h2>
<p class="intro">Asıl hastalık tedavi edilirken ağır asideminin etkilerini sınırlamak için önce eşlik eden solunumsal bozukluk düzeltilir. [[K7 s. 2231]]</p>
${sekil('tedavi','Ventilasyon düzeldikten sonra pH’ya göre karar verin','Alkali tedavisinde seri kan gazları hem komplikasyonları saptamaya hem de sonraki doza karar vermeye yardım eder. [[K7 s. 2231]]')}
<ol><li><b>Ventilasyon.</b> Gerekirse solunumu kontrol altına almak ve PaCO₂’yi 30’lu mmHg değerlerinin alt ucunda tutmak pH’yı kısmen düzeltmek için uygun olabilir. [[K7 s. 2231]]</li>
<li><b>Alkali kararı.</b> Arter pH’sı 7,20’nin altında kalıyorsa genellikle %7,5 NaHCO₃ çözeltisiyle alkali verilmesi gerekebilir. [[K7 s. 2231]] Asitler bikarbonatı tüketirken oluşan CO₂, PaCO₂’yi geçici olarak yükseltebildiğinden ağır asidemide ventilasyonun kontrolü önem taşır. [[K7 s. 2231]]</li>
<li><b>Doz ve izlem.</b> Ampirik 1 mEq/kg verilebilir veya miktar baz fazlası ve tahmini bikarbonat dağılım hacminden hesaplanabilir. [[K7 s. 2231]] Her iki yöntemde de seri kan gazı ölçümü zorunludur, aşırı düzeltmeye bağlı alkaloz ve sodyum yüklenmesi gözetilir. [[K7 s. 2231]]</li>
<li><b>Yanıt.</b> Arter pH’sının 7,25 üzerine çıkması asideminin olumsuz fizyolojik etkilerini gidermek için genellikle yeterlidir. [[K7 s. 2231]] Çok ağır veya dirençli asidemide bikarbonatlı diyalizatla akut hemodiyaliz gerekebilir. [[K7 s. 2231]]</li></ol>
<div class="note"><b>Kardiyak arrest ve düşük akım.</b> Özellikle laboratuvar izlemi yoksa büyük miktarlarda NaHCO₃’ün rutin kullanımı önerilmez. [[K7 s. 2231]] CO₂ hücreye hızla girerken bikarbonat kolay giremez, dolayısıyla CO₂ atılımı bozuk hastada paradoksal hücre içi asidoz gelişebilir. [[K7 s. 2231]] CO₂ oluşturmayan Carbicarb ve THAM’ın bu koşullarda klinik üstünlüğü gösterilmemiştir. [[K7 s. 2231]]</div>
<details><summary>Resüsitasyonda pH hedefi ile tedavi başarısı aynı şey mi?</summary><p>Arter pH’sının düzelmesi asideminin dolaşım üzerindeki yükünü azaltabilir. [[K7 s. 2231]] Ancak laktik asidozda tedavi önce yeterli oksijenasyon ve doku perfüzyonunun yeniden sağlanmasına yönelir. [[K7 s. 2232]]</p></details>
<h3>Nedene yönelik tedavi</h3>
<ul><li><b>Diyabetik ketoasidoz.</b> Hiperglisemik ozmotik diürezin oluşturduğu sıvı açığı önce karşılanır, tedavi ayrıca insülin, potasyum, fosfat ve magnezyumu kapsar. [[K7 s. 2232]]</li>
<li><b>Laktik asidoz.</b> Öncelik yeterli oksijenasyon ile doku perfüzyonunun yeniden sağlanmasıdır. [[K7 s. 2232]]</li>
<li><b>Salisilat.</b> NaHCO₃ ile idrar pH’sını 7,0 üzerine çıkarmak salisilatın atılımını artırır. [[K7 s. 2232]]</li>
<li><b>Toksik alkoller.</b> Etilen glikol zehirlenmesinde etanol infüzyonu veya fomepizol alkol dehidrogenazla yarışarak toksik metabolit oluşumunu sınırlar, seçenekler arasında hemodiyaliz ve hemofiltrasyon da vardır. [[K7 s. 2232]]</li></ul>
<div class="note plain"><b>Atlas notu.</b> Kitap bu tedavi cümlesinde “etanol veya etilen glikol” der. [[K7 s. 2232]] Doğrusu, alkol dehidrogenaz inhibisyonunun hedeflediği zehirlenmelerin metanol ve etilen glikol olmasıdır. [[K7 s. 2229–2232]]</div></section>

<section class="wrap blk ders-sec" id="yb02b-doz"><h2>Bikarbonat açığından ilk infüzyona</h2>
<p class="intro">Bikarbonat dağılım hacmi intravenöz verilen HCO₃⁻’ün dağıldığı hacimdir, hesaplanan toplam miktarın yalnız bir bölümü genellikle ilk infüzyonda verilir. [[K7 s. 2232]]</p>
${sekil('doz','Dağılım payını değiştirip iki miktarı karşılaştırın','Örnekte 70 kg ve %30 dağılım payından 21 L elde edilir, açığın büyüklüğüyle çarpılarak toplam miktar bulunur. [[K7 s. 2232]]')}
<p>Kuramsal dağılım hacmi hücre dışı sıvıya, yani vücut ağırlığının yaklaşık %25’ine karşılık gelir. [[K7 s. 2232]] Gerçekte asidozun süresi ve şiddetiyle bu oran %25–60 arasında değişir, hücre içi ve kemik tamponlarının ne ölçüde kullanıldığı da bu değişkenliğe katkıda bulunur. [[K7 s. 2232]]</p>
<p>Hesabı iki karar olarak okuyun: dağılım hacmi baz açığından toplam miktara geçişi sağlar, ilk verilecek miktarı ise bu toplamın seçilen payı belirler. [[K7 s. 2232]] Dağılım payı tahmini olduğu için ikinci dozu başlangıç hesabından otomatik olarak çıkarmak yerine ilk infüzyona alınan yanıt yeni kan gazıyla değerlendirilir. [[K7 s. 2232]]</p>
<div class="card"><h3>Vaka kartı · 70 kg erişkin</h3><p>Kitabın hesap örneğinde 70 kg bir erkekte baz açığı −10 mEq/L, tahmini dağılım payı %30’dur. [[K7 s. 2232]] Dağılım hacmi 21 L olduğundan açığın büyüklüğü olan 10 mEq/L ile çarpılır ve toplam 210 mEq bulunur. [[K7 s. 2232]] Bunun genellikle %50’si, örnekte 105 mEq, infüze edilir ve devam kararı için yeni kan gazı alınır. [[K7 s. 2232]]</p></div></section>

<section class="wrap blk ders-sec" id="yb02b-anestezi"><h2>Asidemi anestezi kararını nasıl etkiler?</h2>
<p class="intro">Asidemi çoğu sedatif ve anesteziğin merkezi sinir sistemi ile dolaşım üzerindeki baskılayıcı etkisini güçlendirebilir. [[K7 s. 2232–2233]]</p>
<ul><li><b>Dolaşım.</b> Volatil veya intravenöz anesteziklerin dolaşımı baskılayıcı etkisi artabilir. [[K7 s. 2233]] Sempatik tonusu hızla azaltan bir ilaç, asideminin dolaşımı baskılayıcı etkisini karşılıksız bırakabilir. [[K7 s. 2233]]</li>
<li><b>Ritim.</b> Asidoz varlığında halotanın aritmi oluşturma eğilimi artar. [[K7 s. 2233]]</li>
<li><b>Kas gevşetici.</b> Asidoza hiperkalemi eşlik ediyorsa potasyumun daha da yükselmesini önlemek için süksinilkolinden genellikle kaçınılır. [[K7 s. 2233]]</li></ul>
${sekil('anestezi','Sempatik tonus azalırken ventrikül kasılmasını izleyin','Dolaşım depresyonu, aritmi ve hiperkalemi kullanılan ilaca göre farklı önem taşır. [[K7 s. 2233]]')}

<div class="note plain"><b>Atlas notu.</b> Kitap, asidozda çoğu opioidin noniyonize fraksiyonunun arttığını ve bu yolla beyne geçişin ve sedasyonun güçlendiğini söyler. [[K7 s. 2232–2233]] Doğrusu, zayıf bir bazda pH düştükçe protonlanmış (iyonize) fraksiyonun artmasıdır. [[K7 s. 2232–2233]]</div></section>

<section class="wrap blk ders-sec" id="yb02b-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="yb02b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb02b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb02b-3"></div></div></section>

<section class="wrap blk ders-sec" id="yb02b-p2"><h2>Part II · SOE 4 · Yoğun bakım ve resüsitasyon</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Kitaptaki 70 kg erişkinin baz açığı −10 mEq/L ve tahmini bikarbonat dağılım payı %30’dur. [[K7 s. 2232]] Yoğun bakımda bu sonuç önünüze geldiğinde alkali kararından önce neyi düzeltirsiniz? Alkali gerekiyorsa ilk infüzyonu nasıl hesaplar ve ne zaman yeniden değerlendirirsiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Eşlik eden solunumsal bozukluğu düzeltir, arter pH’sını ve CO₂ atılımını değerlendiririm. [[K7 s. 2231]]</li>
<li>pH 7,20 altında kalıyorsa alkali düşünülebilir, aynı anda asıl nedenin tedavisi sürer. [[K7 s. 2231]]</li>
<li>21 L × 10 mEq/L = 210 mEq hesaplar, kitap örneğinde ilk infüzyon için 105 mEq ayırırım. [[K7 s. 2232]]</li>
<li>Kan gazını tekrarlar, PaCO₂ yükselişini, aşırı alkali düzeltmesini ve sodyum yükünü gözetirim. [[K7 s. 2231–2232]] Dirençli ağır asidemide bikarbonatlı hemodiyalizi değerlendiririm. [[K7 s. 2231]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Bikarbonatın tüketilmesinden CO₂ oluşumuna bir ok çizin, ardından dışarı atılım ve hücreye giriş yollarını gösterin. [[K7 s. 2231]] Düşük akımda rutin yüksek dozun sakıncasını bu çizim üzerinden açıklayın. [[K7 s. 2231]]</div>
<h3>Ek sorular</h3><ul><li>Laktik asidozda ilk iki tedavi hedefi nelerdir? [[K7 s. 2232]]</li><li>PaCO₂’nin yükseldiği hastada akut ve kronik kompansasyonu bikarbonat üzerinden nasıl ayırırsınız? [[K7 s. 2223]]</li><li>Hiperkloremik asidozda negatif idrar anyon açığı size böbreğin yanıtı hakkında ne söyler? [[K7 s. 2229]]</li></ul></section>
<section class="wrap blk ders-sec" id="yb02b-ozet"><h2>Özet</h2><ul class="ozet">
<li>Primer PaCO₂ artışını değerlendirirken hem CO₂ üretimini hem alveoler ventilasyonu, bikarbonat yanıtını yorumlarken geçen süreyi dikkate alın. [[K7 s. 2221–2223]]</li>
<li>Primer HCO₃⁻ düşüşünde plazma anyon açığı ayırıcı tanıya yön verir, hipoalbüminemi açığı küçültebilir. [[K7 s. 2225–2227]]</li>
<li>Normal açık ve hiperkloremi varsa idrar anyon açığı, böbreğin asit yüküne yanıtını değerlendirmeye yardım eder. [[K7 s. 2229]]</li>
<li>Ağır metabolik asidemide ventilasyonu ve nedeni düzeltin, alkali gerekiyorsa yanıtı seri kan gazıyla izleyin. [[K7 s. 2231–2232]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="02b"></div>
<nav class="yb02b-gecis" aria-label="Ders geçişi"><a href="#/dersler/yogun/02a">← Asit–baz kimyası, tamponlar ve kompansasyon</a><a href="#/dersler/yogun/02c">Sonraki: Alkaloz, asit–baz bozukluklarının tanısı ve kan gazı ölçümü →</a></nav></section>`,
  };
})();
