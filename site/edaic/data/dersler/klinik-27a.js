VERI.sorular = VERI.sorular || {};
VERI.sorular['kl27a-1'] = {
  no: 1, kagit: 'Paper B · Klinik anestezi', kok: 'Malpraktis koşulları, onam ve olumsuz sonuç bildirimi', kaynak: '[[K7 s. 2322–2324]]',
  onermeler: [
    { t: 'Hasta ile olumlu bir ilişki kurulmuşsa beklenmedik kötü sonuç sonrası dava açılması beklenmez.', d: false, n: 'Hasta, aile veya vasilerle olumlu ilişkiye bakılmaksızın beklenmedik kötü sonuçta dava açılabileceği beklenmelidir. [[K7 s. 2322]]' },
    { t: 'Malpraktisin oluşması için zararın yakın nedeninin bakım standardından sapma olması gerekir.', d: true, n: 'Yükümlülük, ihlal, zarar ve bu ihlalin yakın neden olmasıyla dört koşul birlikte tamamlanır. [[K7 s. 2322–2323]]' },
    { t: 'Aydınlatılmış onam, hastaya imzalaması için bir form verilmesinden ibarettir.', d: false, n: 'Aydınlatılmış onam yalnız form imzalatmak değildir; hastanın sunulan makul seçeneklerin risk ve yararlarını anlamasını gerektirir. [[K7 s. 2323]]' },
    { t: 'Olumsuz bir sonuçta suçu kabul etmeden üzüntü dile getirmek mümkündür.', d: true, n: 'Risk yöneticilerinin çoğu açık bilgilendirmeyi savunur ve suçu üstlenmeden üzüntü ifade edilebileceğini belirtir. [[K7 s. 2323]]' },
    { t: 'Davanın içeriği meslektaşlarla yapılan olağan sohbetlerde serbestçe tartışılabilir.', d: false, n: 'Risk yöneticisi, sigortacı veya avukat dışındaki görüşmeler delil toplama sürecine karşı koruma altında değildir. [[K7 s. 2324]]' }
  ]
};
VERI.sorular['kl27a-2'] = {
  no: 2, kagit: 'Paper B · Klinik anestezi', kok: 'Dava süreci, bakım standardı ve mortalite insidansı', kaynak: '[[K7 s. 2324–2328]]',
  onermeler: [
    { t: 'Duruşma öncesi yeminli ifade alma işlemi hâkim önünde yapılmaz.', d: true, n: 'Yalnız avukatlar, ifade veren kişi, mahkeme zabıt görevlisi ve bazen bir video kayıt görevlisi bulunur. [[K7 s. 2324–2325]]' },
    { t: 'Uzmanlık derneklerinin klinik kılavuzları hukuken standartlarla aynı ağırlığı taşır.', d: false, n: 'Kılavuzlar randomize çalışmalardan uzman görüşüne değişen kanıtlara dayanır ve standartlarla aynı ağırlığa sahip değildir. [[K7 s. 2326–2327]]' },
    { t: 'Klinik kılavuzdan sapılması gerektiğinde bunun gerekçesi anestezi kaydına yazılmalıdır.', d: true, n: 'Davacı avukatları kılavuzları fiilî bakım standardı gibi sunmaya çalışabildiğinden sapma gerekçesi kaydedilmelidir. [[K7 s. 2327]]' },
    { t: 'Perioperatif mortalite genellikle cerrahiden sonraki ilk 7 gün içindeki ölümü tanımlar.', d: false, n: 'Perioperatif mortalite genellikle cerrahiden sonraki 48 saat içinde gerçekleşen ölüm olarak tanımlanır. [[K7 s. 2327]]' },
    { t: 'Gazi İşleri hastaneleri çalışmasında perioperatif ölümle en güçlü ilişki cerrahi türüyle saptanmıştır.', d: true, n: 'Cerrahi türüne ek olarak dispne, düşük albümin, yüksek bilirubin ve yüksek kreatinin de risk artışıyla ilişkili bulunmuştur. [[K7 s. 2328]]' }
  ]
};
VERI.sorular['kl27a-3'] = {
  no: 3, kagit: 'Paper B · Klinik anestezi', kok: 'ASA Kapanmış Davalar, insan hatası ve durumsal farkındalık', kaynak: '[[K7 s. 2329–2331]]',
  onermeler: [
    { t: 'ASA Kapanmış Davalar Projesi verileri komplikasyonların gerçek insidansını hesaplamaya olanak tanır.', d: false, n: 'Ne gerçek komplikasyon sayısı ne de risk altındaki toplam anestezi sayısı bilindiğinden insidans belirlenemez. [[K7 s. 2329–2330]]' },
    { t: 'Önlenebilir anestezi kazalarının çoğu cihaz arızasından çok insan hatasıyla ilişkilidir.', d: true, n: 'Çalışmalar önlenebilir olayların çoğunun ekipman arızasından ziyade insan hatasına bağlı olduğunu göstermektedir. [[K7 s. 2320]][[K7 s. 2330]]' },
    { t: 'Solunum devresinin ayrıldığının fark edilmemesi önlenebilir insan hataları arasında sayılır.', d: true, n: 'Yanlış ilaç uygulama, hatalı hava yolu ve sıvı yönetimi, cihazın yanlış kullanımı ve damar hattı ayrılması da bu gruptadır. [[K7 s. 2330]]' },
    { t: 'Durumsal farkındalık algılama, kavrama ve öngörme unsurlarından oluşur.', d: true, n: 'Bu üç aşama bilginin saptanmasını, tanıya ulaşılmasını ve klinik seyrin tahmin edilerek zararın azaltılmasını kapsar. [[K7 s. 2331]]' },
    { t: '2002–2013 arasında ölüm ve beyin hasarı davalarının dörtte üçünde durumsal farkındalık hataları katkıda bulunmuştur.', d: true, n: 'Kapanmış davaların incelenmesi bu dönemde ölüm ve beyin hasarı dosyalarının dörtte üçünde durumsal farkındalık hatasına işaret etmiştir. [[K7 s. 2331]]' }
  ]
};

const KL27A_NAV = [
  ['temel', 'Temel ilkeler'], ['malpraktis', 'Malpraktis ve kayıt'], ['bildirim', 'Bildirim ve taraflar'],
  ['surec', 'Dava süreci'], ['standart', 'Standart ve kılavuz'], ['insidans', 'Mortalite insidansı'],
  ['kapali', 'Kapanmış davalar'], ['neden', 'Nedenler ve farkındalık'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Özet']
];
function kl27aSekil(ad, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl27a_${ad}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/27a'] = {
  grup: 'dersler',
  eyebrow: 'Klinik · Bölüm 27 · Ders 27a',
  baslik: 'Adli yönler, ASA kapalı dava analizi ve istenmeyen anestezi sonuçları',
  lede: 'Anestezi komplikasyonları neden hiçbir zaman sıfırlanmaz? Hukuki malpraktis hangi dört koşulla kurulur, bakım standardı klinik kılavuzdan nasıl ayrılır ve kapanmış davalar bize neden insidans vermez?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${KL27A_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl27a-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl27a-temel"><h2>Anestezi komplikasyonları ve güvenlik ilkeleri</h2>
<p class="intro">Anestezi komplikasyonlarının ortaya çıkma olasılığı hiçbir zaman sıfır olmayacaktır; deneyimleri, yetenekleri, özenleri ve iyi niyetleri ne olursa olsun tüm anestezi uygulayıcıları hasta hasarıyla ilişkili uygulamalarda yer alacaktır. [[K7 s. 2320–2321]]</p>
${kl27aSekil('zincir', 'Kaza zinciri ve bölümün temel güvenlik ilkeleri', 'İlk adımda üç savunma katmanının delikleri hizalandığında tehlikenin zarara ulaştığını izleyin; sonraki adımlar monitör izi, alerji ve mesleki eşikleri gösterir. [[K7 s. 2320–2321]]', 'Delikli katman, monitör izleri ve göreli pay çubukları şematiktir; ppm eşikleri ve 1/10.000 kitaptandır. [[K7 s. 2320–2321]]')}
<p>Şekildeki dört adım bölümün başındaki ana ilkeleri özetler: ilk adımda kazaların tek bir hatadan değil çoklu etkenlerin birleşiminden doğduğu, ikinci adımda monitörizasyonun solunum kaynaklı ölümlere etkisi, üçüncü adımda alerjik tablolar ve dördüncü adımda ameliyathane çalışanına yönelik mesleki eşikler incelenir. [[K7 s. 2320–2321]]</p>
<p>Beklenmedik olumsuz perioperatif sonuçlar, doğrudan anestezinin hatalı yönetiminden kaynaklanmamış olsalar bile dava açılmasına yol açabilir. [[K7 s. 2321]] Bu bölüm anesteziye ikincil komplikasyonların yönetim yaklaşımlarını gözden geçirir ve tıbbi malpraktis ile hukuki konuları Amerika Birleşik Devletleri (ABD) perspektifinden tartışır; başka ülkelerde çalışan okuyucular hukuki kısmı kendi uygulamalarıyla aynı ölçüde ilgili bulmayabilir. [[K7 s. 2321]]</p>
<h3>Kaza zinciri ve temel kavramlar</h3>
<ul><li><b>Önlenebilirlik ve insan hatası.</b> Anestezi kazaları önlenebilir veya önlenemez olarak sınıflandırılır; önlenebilir olayların çoğu cihaz arızalarından çok insan hatalarıyla ilgilidir. [[K7 s. 2320]]</li>
<li><b>Kaza zinciri.</b> Anesteziye bağlı ölümlerin birçoğu ancak bir dizi rastlantısal koşul, hatalı değerlendirme ve teknik hata bir araya geldiğinde ortaya çıkar. [[K7 s. 2320]]</li>
<li><b>Solunum–dolaşım eğilimi.</b> Kardiyovasküler hasar verici olaylara kıyasla solunumsal olaylara atfedilen ölümlerdeki göreli azalma, puls oksimetri ve kapnometri kullanımının artmasına bağlanmıştır. [[K7 s. 2320]]</li>
<li><b>Anafilaksi ve anafilaktoid ayrımı.</b> Mekanizmaları farklı olsa da anafilaktik ve anafilaktoid reaksiyonlar klinik olarak genellikle ayırt edilemez ve yaşamı aynı derecede tehdit eder; anestezik ajanlara bağlı gerçek anafilaksi nadir, anafilaktoid reaksiyonlar çok daha sıktır. [[K7 s. 2320–2321]] <a href="#/dersler/klinik/27c">Anafilaksi ve lateks →</a></li></ul>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Güvenlik alanı</th><th>Temel bulgu veya önerilen eşik</th></tr></thead><tbody>
<tr><td>Lateks alerjisi</td><td>Spina bifida, omurilik hasarı ve doğumsal genitoüriner sistem anomalileri olan hastalarda belirgin artmıştır; çocuklarda lateks anafilaksisi insidansının 10.000’de 1 olduğu tahmin edilir. [[K7 s. 2321]]</td></tr>
<tr><td>Eser anestezik gazlar</td><td>Ameliyathane çalışanları için sağlık tehlikesi oluşturduğuna dair açık kanıt yoktur; yine de ABD İş Sağlığı ve Güvenliği İdaresi (OSHA) kabul edilebilir en yüksek eser düzeyleri azot protoksit için &lt;25 ppm, halojenli anestezikler için 0,5 ppm (tek başına kullanılırsa 2 ppm) olarak sürdürür. [[K7 s. 2321]]</td></tr>
<tr><td>İğne yaralanmaları</td><td>İçi boş (hipodermik) iğneler olası inokülum daha büyük olduğundan dolu (cerrahi) iğnelerden daha yüksek risk taşır; eldiven, iğnesiz sistem ve korumalı iğne araçları bazı yaralanma türlerini azaltabilir ama tümünü önlemez. [[K7 s. 2321]]</td></tr>
<tr><td>Madde kötüye kullanımı</td><td>Anesteziyoloji madde kötüye kullanımı açısından yüksek riskli bir tıp uzmanlık dalıdır. [[K7 s. 2321]]</td></tr>
<tr><td>Radyasyon korunması</td><td>Radyasyon dozunu en aza indirmenin en önemli üç yöntemi işlemlerde toplam maruziyet süresini sınırlamak, uygun bariyerler kullanmak ve kaynaktan olabildiğince uzak durmaktır. [[K7 s. 2321]]</td></tr>
</tbody></table></div>
${kl27aSekil('radyasyon', 'Skopi altında mesafe, bariyer ve kişisel korunma', 'Kaynak, bariyer ve anestezi cihazı konumu bileşenlerini inceleyin; dozu azaltmanın üç yolu süre, bariyer ve mesafedir. [[K7 s. 2321]]', '')}
<div class="note plain"><b>Atlas notu.</b> Kitap eser gaz sınırlarını OSHA’ya bağlar; doğrusu bu değerlerin (N₂O 25 ppm, halojenli ajan 2 ppm, N₂O ile birlikte 0,5 ppm) NIOSH önerisi olmasıdır. OSHA’nın bu gazlar için bağlayıcı bir sınırı yoktur.</div></section>

<section class="wrap blk ders-sec" id="kl27a-malpraktis"><h2>Malpraktisin dört koşulu, onam ve eşzamanlı kayıt</h2>
<p class="intro">Bütün anestezi uygulayıcılarının olumsuz sonuç yaşayan hastaları olacaktır ve ABD’de anesteziyologların çoğu meslek yaşamlarının bir noktasında malpraktis davalarına az ya da çok dahil olur. [[K7 s. 2322]]</p>
${kl27aSekil('unsur', 'Malpraktisin dört hukuki koşulu', 'Bir halkayı kaldırın: dört koşuldan biri eksik kalınca zincir kopar ve tazminat yükü taşınmaz. [[K7 s. 2320]][[K7 s. 2322–2323]]')}
<p>Bu nedenle uygulayıcılar dava süreçlerinin mesleki yaşamın parçası olmasını beklemeli ve çalıştıkları çevreye uygun teminat sağlayan yeterli mesleki sorumluluk sigortasını sürdürmelidir. [[K7 s. 2322]] Şekilde tek tek seçilebilen dört hukuki koşulun tümü aynı anda karşılanmadıkça malpraktis oluşmaz. [[K7 s. 2320]][[K7 s. 2322–2323]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Malpraktis koşulu</th><th>Hukuki tanımı</th></tr></thead><tbody>
<tr><td>1. Yükümlülük (duty)</td><td>Uygulayıcının hastaya bakım sağlama zorunluluğu bulunduğunda, yani hekim–hasta ilişkisi kurulduğunda doğar. [[K7 s. 2322–2323]]</td></tr>
<tr><td>2. Yükümlülük ihlali (breach of duty)</td><td>Uygulayıcının bu yükümlülüğü yerine getirmemesi, yani kabul edilen bakım standardından sapmasıdır. [[K7 s. 2322–2323]]</td></tr>
<tr><td>3. Zarar (injury)</td><td>Hasta (davacı) fiziksel, duygusal veya mali bir zarara uğramış olmalıdır. [[K7 s. 2322–2323]]</td></tr>
<tr><td>4. Yakın neden (proximate cause)</td><td>Yükümlülük ihlali olmasaydı hasta söz konusu zararı yaşamayacak idiyse hukuken uygun nedensellik kurulmuş olur. [[K7 s. 2322–2323]]</td></tr>
</tbody></table></div>
<p>Haklı temele dayanan bir talepte haksız fiil sistemi zarar gören hastaya, aile üyelerine veya her ikisine parasal tazminat verilerek zararın giderilmesini amaçlar. [[K7 s. 2323]] Ancak talebin algılanan haklılığı ne olursa olsun dava edilmek son derece streslidir. [[K7 s. 2323]]</p>
<h3>Davaların öngörülemezliği</h3>
<p>Davacıların hangi olguların peşine düşeceğini öngörmek çoğu zaman zordur. [[K7 s. 2322]] En azından savunma ekibine göre bakım standartlara tamamen uyduğunda bile dava açılabilir; tersine, belirgin anestezi kusuru varken dava açılmayabilir. [[K7 s. 2322]] Bununla birlikte genç ve ekonomik açıdan üretken bireylerde beklenmedik ölüm, felç veya beyin hasarı davacı avukatları için özellikle çekicidir; beklenmedik kötü bir sonuç geliştiğinde hasta, aile veya vasilerle kurulan “olumlu” ilişkiye bakılmaksızın dava beklenmelidir. [[K7 s. 2322]]</p>
<div class="cols"><div class="card"><h4>Beklenmedik olay anında klinik ve kayıt görevi</h4><ul>
<li>Beklenmedik bir olay geliştiğinde uygun bir ayırıcı tanı oluşturulur, gerekli konsültasyonlar istenir ve hasarı mümkün olan en büyük ölçüde azaltacak tedavi planı uygulanır. [[K7 s. 2322]]</li>
<li>Olumsuz sonuçlar kalite güvencesi ve performans iyileştirme yetkililerince inceleneceğinden eşzamanlı ve uygun kayıt kritik önem taşır; kabul edilebilir uygulamadan sapmalar kalite güvencesi dosyasına işlenebilir. [[K7 s. 2322]]</li>
<li>Dava sürecinin uygulayıcıya soru sorulacak aşamaya gelmesi yıllar alabilir ve anılar silikleşir; açık ve eksiksiz bir anestezi kaydı komplikasyonun fark edildiğini ve uygun tedavi edildiğini belgeler. [[K7 s. 2322]]</li>
</ul></div>
<div class="card"><h4>Hasar öncesi hazırlık ve aydınlatılmış onam</h4><ul>
<li>Savunmaya hazırlık hasar ortaya çıkmadan önce başlar; hasta, mevcut ve makul anestezi seçeneklerinin risk ve yararları tartışıldıktan sonra aydınlatılmış onam verir. [[K7 s. 2323]]</li>
<li>Aydınlatılmış onam hastaya imzalaması için bir form vermekten ibaret değildir; hastanın sunulan seçenekleri anlamasını gerektirir. [[K7 s. 2323]]</li>
<li>Bakım etkinliklerinin, ayırıcı tanıların ve tedavi girişimlerinin belgelenmesi, zamanın geçişine ve dava stresine dayanıklı, savunulabilir bir kayıt oluşturur. [[K7 s. 2323]] <a href="#/dersler/klinik/01b">Perioperatif dokümantasyon →</a></li>
</ul></div></div></section>

<section class="wrap blk ders-sec" id="kl27a-bildirim"><h2>Olumsuz sonuç bildirimi ve çekişmeli dava sistemi</h2>
<p class="intro">Olumsuz bir sonuç ortaya çıktığında hastanenin ya da uygulamanın risk yönetimi grubu veya her ikisi derhal bilgilendirilmeli, mesleki sorumluluk sigortacısına da tazminat talebi olasılığı bildirilmelidir. [[K7 s. 2323]]</p>
${kl27aSekil('bildirim', 'Olumsuz sonuç sonrası ilk bildirim ve taraflar', 'Akışta sigortacının ortak olup olmamasına ve uzlaşmaya göre dallanan yolları adım adım izleyin. [[K7 s. 2323–2324]]')}
<p>Şekildeki sıra olay sonrası ilk idari ve hukuki adımları gösterir: önce risk yönetimi ve sigorta bildirimi, ardından hasta ve aileyle görüşme, çoklu davalı yapısı ve son olarak resmi sicil bildirimleri izlenir. [[K7 s. 2323–2324]] Bazı sigorta poliçeleri uygulayıcının hastalara ve ailelerine hata yaptığını kabul etmesini yasaklayan bir madde içerdiğinden, kurumun ve sigortacının olumsuz sonuçlara yaklaşımını bilmek ve buna uymak önemlidir. [[K7 s. 2323]]</p>
<ul><li><b>Açık bilgilendirme ve üzüntü.</b> Risk yöneticilerinin çoğu olumsuz olayların hastalara veya yetkilendirilmiş aile üyelerine açık ve dürüst biçimde anlatılmasını savunur. [[K7 s. 2323]] “Suçu” kabul etmeden olumsuz sonuçtan duyulan üzüntüyü dile getirmek mümkündür; bu görüşmeleri risk yönetimi personeli veya bölüm yöneticisi eşliğinde yapmak yararlı olabilir. [[K7 s. 2323]]</li>
<li><b>Çekişmeli sistem.</b> Haksız fiil sisteminin çekişmeli olacak biçimde tasarlandığı unutulmamalıdır; bu yapı her hastayı mahkemede potansiyel bir karşı tarafa dönüştürür. [[K7 s. 2323]] Malpraktis sigortacıları ilgili anestezi uygulayıcısını temsil etmesi için bir savunma avukatlığı bürosu tutar. [[K7 s. 2323]]</li>
<li><b>Çoklu davalı stratejisi.</b> Davacının kazanması hâlinde ödeme yapabilecek olabildiğince çok sigorta poliçesini davaya katmak ve davalıların olumsuz olayın “suçunu” davada adı geçmeyen kişi veya kuruma yüklemelerini önlemek amacıyla birden çok uygulayıcı ve çalıştıkları hastaneler davalı gösterilir. [[K7 s. 2323]]</li>
<li><b>Ortak ve ayrı savunma.</b> Sağlık sistemindeki herkes aynı sigortacı tarafından sigortalandığında adı geçen tüm tarafları tek savunma ekibi temsil edebilir; daha sık olarak ise farklı sigortacılar ve avukatlar ayrı uygulayıcıları ve kurumları temsil eder, bu durumda taraflar kusuru kendilerinden uzaklaştırıp diğer davalılara yöneltebilir. [[K7 s. 2323–2324]]</li>
<li><b>Uzlaşma ve bildirim yükümlülüğü.</b> Pratik yararlar ve mali risk davanın uzlaşmayla sonuçlandırılmasını gündeme getirebilir; sigorta poliçesine bağlı olarak uygulayıcı bu karara katılabilir veya katılamaz. [[K7 s. 2324]] Uzlaşmayla biten davalar National Practitioner Data Bank’e (NPDB) bildirilir ve sicile işlenir; ayrıca tüm malpraktis davaları, uzlaşmalar ve hükümler hastane yetkilendirmesinde, meslek ruhsatı ve hastane görevi başvurularında bildirilmelidir, bildirmemek olumsuz sonuçlara yol açabilir. [[K7 s. 2324]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl27a-surec"><h2>Dava süreci: tebligattan yargılama ve temyize</h2>
<p class="intro">Davalı hekim için dava süreci bir dava açıldığını bildiren mahkeme çağrı kâğıdının tebliğiyle başlar ve delil toplama, değerleme ile uzlaşma görüşmeleri üzerinden yargılamaya dek uzanabilir. [[K7 s. 2324–2325]]</p>
${kl27aSekil('surec', 'Malpraktis davasının beş aşaması', 'Zaman çizgisinde ilerleyin: tebligatın yolu, korunan görüşme, hâkimsiz ifade masası, poliçe sınırı ve jüri seçimi sırayla görünür. [[K7 s. 2324–2326]]', 'Tazminat çubuğu ve jüri sandalyeleri şematiktir; kitapta tutar ya da jüri sayısı verilmez. [[K7 s. 2325]]')}
<p>Şekilde dava sürecinin beş ana durağını sırayla izleyebilir ve her aşamada hekimin uyması gereken temel korunma ilkelerini görebilirsiniz. [[K7 s. 2324–2326]] Tebligatın ardından davalı anestezi uygulayıcısı malpraktis sigortacısı veya risk yönetimi bölümüyle iletişim kurar ve kendisi için bir hukuk danışmanı atanır. [[K7 s. 2324]] Hem davacı hem savunma avukatları dosyayı incelemek üzere zaman ve giderleri ödenen “bağımsız uzman danışmanlar” belirler; bu danışmanlar aynı dava materyallerini birbirinden dramatik ölçüde farklı biçimlerde değerlendirebilir ve inceleme sonrasında davacı avukatı olayda yer alan başlıca kişilerin yeminli ifadelerini alabilir. [[K7 s. 2324]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Dava aşaması</th><th>Temel işleyiş ve kritik kurallar</th></tr></thead><tbody>
<tr><td>Delil toplama (discovery)</td><td>Uzman incelemesinden sonra davacı avukatları yükümlülük, ihlal, zarar ve nedenselliği ortaya koymak için tıbbi kayıtlara erişir ve tanıkların yeminli ifadelerini alır. [[K7 s. 2324]] Gerçeğe aykırı tanıklık yalan yere yemin nedeniyle ceza davasına yol açabilir; ayrıca risk yöneticisi, sigortacı veya avukat dışındaki görüşmeler delil toplamaya karşı koruma altında olmadığından davanın unsurları kimseyle konuşulmamalıdır. [[K7 s. 2324]]</td></tr>
<tr><td>Yeminli ifade (deposition)</td><td>“Duruşma öncesi sorgu” olarak da bilinen işlem hâkim önünde yapılmaz; yalnız avukatlar, ifade veren kişi, mahkeme zabıt görevlileri ve bazen video kayıt görevlisi bulunur. [[K7 s. 2324–2325]] İfade vermek streslidir; davacı avukatları taleplerine uygun yanıt almak için ifade vereni kızdırmaya veya kafasını karıştırmaya çalışabilir. [[K7 s. 2324]] Kendi avukatı uygulayıcıyı önceden hazırlar, ifade sırasında hazır bulunur, saldırgan veya yanıltıcı sorularda tutanağa itiraz eder ve müvekkiline gereksiz yorum eklemeden soruları sözcüğü sözcüğüne, basit biçimde yanıtlamasını önerir. [[K7 s. 2324]]</td></tr>
<tr><td>Değerleme ve özet hüküm</td><td>Delil toplamanın ardından sigortacılar, davacılar ve savunma avukatları davaya “değer biçer”; acı ve ıstırap, eşle birliktelikten yoksun kalma ve ücret kaybı gibi unsurlarla zararın parasal karşılığı hesaplanır. [[K7 s. 2325]] Delil toplama sırasında malpraktis kanıtı ortaya çıkmadıysa savunma avukatı mahkemeden “özet hüküm” (summary judgment) ile davalının çıkarılmasını isteyebilir; davacı avukatları da bazen ifadeleri diğer davalıları sorumlu gösteren kişilere karşı davayı tanıklık sonrası düşürür. [[K7 s. 2325]]</td></tr>
<tr><td>Uzlaşma ve kişisel varlıklar</td><td>Jürilerin kararları öngörülemez olduğundan ve dava giderleri nedeniyle neredeyse her dosyada uzlaşma görüşmeleri yapılır; iki taraf da yargılama belirsizliğinden kaçınmaya çalışır. [[K7 s. 2325]] Birçok anestezi sağlayıcısı bildirilmesi gerektiği için uzlaşmak istemez; buna karşın sigorta poliçesi üst sınırını aşan bir tazminat kararı (yargı çevresine bağlı olarak) kişisel varlıkları riske sokabilir ve anesteziyologların çoğunun bakımı kabul edilebilir bulacağı bir olguda bile aleyhte karar çıkabilir. [[K7 s. 2325]]</td></tr>
</tbody></table></div>
<h3>Yargılama (voir dire), karar ve temyiz</h3>
<ul><li><b>Jüri seçimi.</b> Dava yargılamaya ilerlediğinde ilk adım Fransızca “görmek, söylemek” anlamındaki <i>voir dire</i> sürecidir; avukatlar çeşitli profil çıkarma teknikleriyle kendi savlarına yakınlık olasılığı düşük adayları belirleyip elerken kendi taraflarını desteklemesi olası görülenleri tutar. [[K7 s. 2325]] Her avukat aday havuzundan belirli sayıda kişiyi çıkarabilir; jüri adaylarına eğitim düzeyleri, kendi dava geçmişleri ve meslekleri sorulur, hekimler ve hemşireler genellikle jüriden çıkarılır. [[K7 s. 2325]]</li>
<li><b>Davanın sunumu.</b> Jüri oluşturulduktan sonra her avukat sağlık hizmetleri bilgisi sınırlı jüri üyelerine ilgili işlemde bakım standardının ne olduğunu ve davalıların hastaya karşı yükümlülüklerini ihlal edip etmediklerini anlatmaya çalışır. [[K7 s. 2325]] Uzman tanıklar ilgili çevredeki bakım standardını tanımlamaya çalışır; davacı ve davalı kendi savlarını destekleyen uzmanları sunar ve avukatlar karşı tarafın uzmanlarının güvenilirliğini zayıflatıp görüşlerine itiraz eder. [[K7 s. 2325–2326]] Jüriye neyin olması veya olmaması gerektiğini ve tazminat istenen yaralanmaların uygulayıcının ihmali sonucu neden oluştuğunu anlatmak için sıklıkla sergilenen kanıtlar kullanılır. [[K7 s. 2326]]</li>
<li><b>Jüri kararı ve tazminat.</b> Son konuşmaların ardından hâkim jüri üyelerine görevlerini bildirir ve karar verirken neleri dikkate alabileceklerini açıklar. [[K7 s. 2326]] Dava jüriye geçtikten sonra her şey olabileceğinden birçok dava yargılama sürerken uzlaşmayla biter; uzlaşma olmazsa jüri ihmal ve nedensellik saptadığında tazminata hükmeder, ancak tutar benzer zararlar için verilenlerle bağdaşmayacak kadar aşırı yüksekse hâkim tutarı azaltabilir. [[K7 s. 2326]]</li>
<li><b>Temyiz ve psikolojik yük.</b> Karar sonrası çok sayıda temyiz başvurusu yapılabilir; temyizler genellikle davanın tıbbi yönleriyle ilgili değil, yargılama sürecinin kendisinin kusurlu olması nedeniyledir. [[K7 s. 2326]] Dava yıllar sürebildiğinden süreç stres ve depresyona yol açtığında davalının bir ruh sağlığı uzmanına danışması uygun olabilir. [[K7 s. 2326]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl27a-standart"><h2>Bakım standardı ve klinik kılavuzlar</h2>
<p class="intro">“Bakım standardı”nın ne olduğunun belirlenmesi giderek karmaşıklaşmaktadır; ABD’de bakım standardı her eyalette ayrı tanımlanır ve mutlaka “en iyi uygulamalar” ya da başka bir hekimin tercih edeceği bakım anlamına gelmez. [[K7 s. 2326]]</p>
${kl27aSekil('standart', 'Bakım standardı ve klinik kılavuzlar', 'Kaydırıcıyla hekimin seçimini değiştirin: makul hekim aralığında kalıp kalmadığını ve kılavuzdan sapınca kayda gerekçe gerektiğini görün. [[K7 s. 2326–2327]]', 'Eğri, aralık ve dernek işaretlerinin yerleri şematiktir. [[K7 s. 2326–2327]]')}
<p>Şekilde odak seçicisini değiştirerek eyalet düzeyindeki bakım standardı tanımını, ASA standartlarını, dernek kılavuzlarının sınırlılığını ve sapma durumunda kayıt zorunluluğunu ayrı ayrı inceleyebilirsiniz. [[K7 s. 2326–2327]] Genel kural olarak hasta, benzer koşullardaki diğer makul hekimlerin yeterli bulacağı bakımı aldığında bakım standardı karşılanmış olur. [[K7 s. 2326]] Amerikan Anesteziyologlar Derneği (ASA), monitörizasyon gibi rutin anestezi uygulamaları için temel bir çerçeve sağlayan standartlar yayımlamıştır. [[K7 s. 2326]]</p>
<ul><li><b>Kılavuzların artışı ve çelişkiler.</b> Birçok uzmanlık derneği literatür kanıtlarına göre en iyi uygulamaları tanımlamak için giderek artan sayıda “kılavuz” geliştirmektedir; bu kılavuzların artması ve sık güncellenmesi klinisyenlerin uygulamadaki değişimleri izlemesini güçleştirebilir. [[K7 s. 2326]] İki derneğin aynı verileri kullanarak aynı konuda çelişkili kılavuzlar hazırlaması özellikle sorun yaratır. [[K7 s. 2326]]</li>
<li><b>Kanıt düzeyi ve hukuki ağırlık.</b> Kılavuzların dayandığı bilgiler randomize klinik çalışmalardan alandaki “uzman” görüşlerine kadar değişebildiğinden kılavuzlar standartlarla aynı ağırlığa sahip değildir. [[K7 s. 2326–2327]] Saygın derneklerin hazırladığı kılavuzlar genellikle oluşturulmalarında kullanılan kanıt düzeyine uygun bir sorumluluk sınırlaması açıklaması içerir. [[K7 s. 2327]]</li>
<li><b>Sapmanın kaydedilmesi.</b> Klinik kılavuzlar tedavinin uygulanmasına yol göstermek için hazırlanmış olsa da davacı avukatları bunları “bakım standardı”nı belirlemek amacıyla fiilî ölçüt olarak kullanmaya çalışır. [[K7 s. 2327]] Bu nedenle iyi hasta bakımı için kılavuzdan sapılması gerektiğinde bu eylemin gerekçesi anestezi kaydına yazılmalıdır. [[K7 s. 2327]]</li></ul>
<div class="note plain"><b>Atlas notu.</b> Kitap malpraktis, eyalet temelli bakım standardı, jüri yargılaması ve Ulusal Uygulayıcı Veri Bankası bildirimini ABD hukuk sistemine göre anlatır; Türkiye’de ve Avrupa ülkelerinin çoğunda tıbbi malpraktis davalarında jüri yoktur; karar hâkimce, bilirkişi incelemesine dayanarak verilir.</div></section>

<section class="wrap blk ders-sec" id="kl27a-insidans"><h2>İstenmeyen anestezi sonuçları ve mortalite insidansı</h2>
<p class="intro">Anesteziyle ilişkili olumsuz sonuçların insidansını doğru ölçmek zordur; ancak ABD ölüm nedeni verileri 1940’lardan 1999–2005 dönemine anestezi mortalitesinde %97 azalma düşündürmektedir. [[K7 s. 2327]]</p>
${kl27aSekil('insidans', 'Anestezi mortalitesi: payda ve bulgu karşılaştırması', 'Çalışma grubunu değiştirin: oranlar ortak log ölçekte, nüfus (daire) ve işlem/anestezi (kare) paydasıyla yan yana durur. [[K7 s. 2327–2328]]', 'Noktalar kitaptaki oranların 100.000’e çevrilmiş hâlidir (log ölçek); etiketler kitaptaki biçimdedir. Şekil 54–1 ve 54–2’nin metinde verilmeyen değerleri eklenmemiştir. [[K7 s. 2327–2328]]')}
<p>Şekilde çalışma grubu değiştirildiğinde pay ve paydanın nasıl değiştiği görülür. [[K7 s. 2327–2328]] İnsidansı kesin ölçmenin önünde üç temel güçlük vardır: ilk olarak kötü sonucun hastanın altta yatan hastalığından mı, cerrahi işlemden mi yoksa anestezi yönetiminden mi doğduğunu ayırmak çoğu zaman güçtür ve bazı olgularda üç etken birden katkıda bulunur. [[K7 s. 2327]]</p>
<p>İkinci olarak, elektif anestezilerden sonra klinik açıdan önemli ve ölçülebilir sonuçlar görece nadirdir; ölüm açık bir sonlanım noktasıdır ve perioperatif ölümler belli bir düzenlilikle görülür, ancak doğrudan anesteziye atfedilebilen ölümler çok daha nadir olduğu için istatistiksel anlamlılık adına çok geniş hasta serileri incelenmelidir. [[K7 s. 2327]] Üçüncü olarak, çalışmalar olumsuz sonucun tanımlanmasında farklı ölçütler kullanır ve retrospektif analizle sınırlıdır. [[K7 s. 2327]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Veri kaynağı / Çalışma</th><th>Dönem ve örneklem</th><th>Bildirilen oran ve ana bulgu</th></tr></thead><tbody>
<tr><td>Perioperatif mortalite tanımı</td><td>Genel ölçüt</td><td>Genellikle cerrahiden sonraki 48 saat içinde gerçekleşen ölümdür; ölümlerin çoğunun hastanın ameliyat öncesi hastalığına veya cerrahi işleme bağlı olduğu açıktır. [[K7 s. 2327]]</td></tr>
<tr><td>Erken ABD çalışması</td><td>1948–1952</td><td>Anestezi mortalitesi yılda yaklaşık 5.100 ölüm ya da 100.000 nüfusta 3,3 ölüm olarak bildirilmiştir. [[K7 s. 2327]]</td></tr>
<tr><td>ABD ölüm nedeni dosyaları (Şekil 54–1)</td><td>1999–2005</td><td>1.000.000 nüfusta 1,1 ölüm veya 100.000 işlemde 1 anestezi ölümü (%97 azalma); Şekil 54–1 yaş gruplarında (0–4, 5–14, 15–24, 25–34, 35–44, 45–54, 55–64, 65–74, 75–84 ve ≥85) bir milyon cerrahi taburculuk başına yıllık ölüm oranlarını ve %95 güven aralıklarını gösterir; en yüksek oran ≥85 yaştadır. [[K7 s. 2327–2328]]</td></tr>
<tr><td>2002 tarihli çalışma</td><td>2002 tahmini</td><td>Tahmini oran 13.000 anestezide 1 ölüm olarak bildirilmiştir; yöntem farkları anesteziyolojinin güvenlilik başarısı konusunda literatürde tutarsızlıklara yol açar. [[K7 s. 2327–2328]]</td></tr>
<tr><td>ABD Gazi İşleri (VA) çalışması (Şekil 54–2)</td><td>2008, 815.077 hasta (ASA 1, 2 veya 3, elektif cerrahi)</td><td>Cerrahi günündeki mortalite oranı %0,08 bulunmuştur; perioperatif ölümle en güçlü ilişki cerrahi türündedir (omurga, intrakraniyal, ürolojik, abdominal, baş/boyun, diğer vasküler, aort, toraks ve kemik; en çok ölüm kemik ve abdominal cerrahide). [[K7 s. 2328–2329]]</td></tr>
</tbody></table></div>
<p>Gazi İşleri çalışmasında ölüm riskinin artmasıyla ilişkili diğer ameliyat öncesi etkenler dispne, düşük albümin konsantrasyonu, artmış bilirubin ve artmış kreatinin konsantrasyonlarıdır. [[K7 s. 2328]] Cerrahi gününde meydana gelen 88 ölümün daha sonraki incelemesinde 13 hastanın daha iyi anestezi bakımından yarar görebileceği belirtilmiş ve 13.900 olgudan 1’inde daha iyi anestezi uygulamasıyla ölümün önlenebileceği tahmin edilmiştir. [[K7 s. 2328]] Ayrıca bu çalışma beklenmedik ölümlerin ameliyatın hemen sonrasındaki dönemde ortaya çıkma eğiliminde olduğunu ve anestezi bakımını iyileştirme fırsatlarının sıklıkla komplikasyonlar sonrasında “kurtarmada başarısızlık” hastanın ölümüne katkıda bulunduğunda kaçırıldığını bildirmiştir. [[K7 s. 2328]]</p></section>

<section class="wrap blk ders-sec" id="kl27a-kapali"><h2>ASA Kapanmış Davalar Projesi ve veri sınırları</h2>
<p class="intro">ASA Kapanmış Davalar Projesi’nin amacı anestezide tazminat taleplerine yol açan yaygın olayları, hasar örüntülerini ve hasarı önleme stratejilerini belirlemektir. [[K7 s. 2329]]</p>
${kl27aSekil('kapali', 'Kapanmış dava analizi ile kritik olayın farkı', 'Buzdağı, kesişen kümeler ve halka grafikleriyle kapanmış dava, kritik olay ve NHS 2009 verilerinin kapsamını karşılaştırın. [[K7 s. 2329–2330]]', 'Buzdağı ve küme büyüklükleri şematiktir; yüzdeler kitaptandır. [[K7 s. 2330]]')}
<p>Şekilde veri türü değiştirildiğinde tazminat davası dosyaları ile zarar veya ramak kala bildirimlerinin neden farklı sorulara yanıt verdiği ve Birleşik Krallık verisindeki dağılım görülür. [[K7 s. 2329–2330]] Proje yalnızca malpraktis davası açılmasına neden olan olayları ele aldığından anestezi komplikasyonlarının insidansını araştıran bir çalışma değil, anestezi sorumluluğunun bir “anlık görüntüsünü” sunan kapanmış malpraktis davaları derlemesidir. [[K7 s. 2329]] Bazı ABD malpraktis sigortacılarınca temsil edilen anesteziyoloji uzmanı hekimlere karşı açılmış davaları inceleyen eğitimli hekimlerden oluşur ve yeni davalar kapanıp bildirildikçe veri tabanındaki dava sayısı her yıl artmayı sürdürür. [[K7 s. 2329]]</p>
<ul><li><b>Gruplama ve yayımlanan analizler.</b> Davalar belirli hasar verici olaylara ve komplikasyon türüne göre gruplanır; hava yolu hasarı, sinir hasarı, farkındalık ve benzeri konularda analizler yayımlanmıştır. [[K7 s. 2329]]</li>
<li><b>İnsidans neden belirlenemez?</b> Bu analizler dava açılmasına yol açan koşullar hakkında fikir verir; ancak ne komplikasyonun gerçek insidansı (komplikasyonu yaşayan bazı kişiler dava açmayabilir) ne de o komplikasyonun gelişme olasılığı bulunan kaç anestezi yapıldığı bilindiğinden kapanmış dava verilerinden insidans hesaplanamaz. [[K7 s. 2329–2330]]</li>
<li><b>Birleşik Krallık NHS Dava Kurumu (2009).</b> Benzer analizler Birleşik Krallık’ta da yapılmıştır; 2009 raporunda anesteziyle ilişkili davalar toplam açılan davaların %2,5’ini ve tüm NHS davalarının parasal değerinin %2,4’ünü oluşturmuştur. [[K7 s. 2330]] Aynı raporda bölgesel anestezi ve obstetrik anestezi, anesteziyle ilişkili davaların sırasıyla %44 ve %29’undan sorumluydu. [[K7 s. 2330]]</li>
<li><b>Kritik olay ve kapanmış dava karşılaştırması.</b> Hasta zararına ilişkin verileri incelemenin iki yolu kritik olay analizi ve kapanmış dava analizidir; klinik (kritik) olay verileri ya zarara neden olan ya da “ramak kala” ile sonuçlanan olayları kapsar. [[K7 s. 2330]] Bu veri kümelerinin karşılaştırılması bütün kritik olayların dava oluşturmadığını ve ihmalkâr bakım bulunmadan da dava açılabileceğini gösterir; bu nedenle kapanmış dava raporları her zaman bu bağlamda değerlendirilmelidir. [[K7 s. 2330]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl27a-neden"><h2>Önlenebilir kazalar: insan hatası, cihaz ve durumsal farkındalık</h2>
<p class="intro">Ölümcül idiyosenkratik ilaç reaksiyonları veya doğru yönetime karşın ortaya çıkan herhangi bir kötü sonuç önlenemez kazalara örnekken, anestezi ölümleri ve ramak kala olayları üzerine çalışmalar birçok kazanın önlenebilir olduğunu düşündürmektedir. [[K7 s. 2330]]</p>
${kl27aSekil('farkindalik', 'Durumsal farkındalık ve dava verileri', 'Aynı monitör izinde algılama, kavrama ve öngörme basamaklarını, son adımda dava verilerini izleyin. [[K7 s. 2330–2331]]', 'Kapnogram ve SpO₂ eğilimi şematiktir; yüzdeler ve 3/4 kitaptandır. [[K7 s. 2330–2331]]')}
<p>Şekilde durumsal farkındalığın algılama, kavrama ve öngörme basamakları ile bu hataların ölüm ve beyin hasarı davalarındaki payı adım adım izlenir. [[K7 s. 2330–2331]] Önlenebilir olayların çoğu cihaz arızalarından çok insan hatalarıyla ilişkilidir; ne yazık ki belli bir oranda insan hatası kaçınılmazdır. [[K7 s. 2330]] 1990’larda ASA Kapanmış Davalar Projesi’ndeki başlıca üç dava nedeni ölüm (%22), sinir hasarı (%18) ve beyin hasarı (%9) olarak bildirilmiştir. [[K7 s. 2330]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Önlenebilir insan hataları (Tablo 54–1)</th><th>Önlenebilir cihaz arızaları (Tablo 54–2)</th></tr></thead><tbody>
<tr><td>Solunum devresinin ayrıldığının fark edilmemesi [[K7 s. 2330]]</td><td>Solunum devresi [[K7 s. 2331]]</td></tr>
<tr><td>Yanlış ilaç uygulanması [[K7 s. 2330]]</td><td>Monitörizasyon cihazı [[K7 s. 2331]]</td></tr>
<tr><td>Hava yolunun hatalı yönetimi [[K7 s. 2330]]</td><td>Ventilatör [[K7 s. 2331]]</td></tr>
<tr><td>Anestezi cihazının yanlış kullanılması [[K7 s. 2330]]</td><td>Anestezi cihazı [[K7 s. 2331]]</td></tr>
<tr><td>Sıvı yönetiminin hatalı olması [[K7 s. 2330]]</td><td>Laringoskop [[K7 s. 2331]]</td></tr>
<tr><td>İntravenöz hattın ayrılması [[K7 s. 2330]]</td><td>—</td></tr>
</tbody></table></div>
${kl27aSekil('ekipman', 'Anestezi iş istasyonu, devre ayrılması ve önlenebilir hatalar', 'Ayrılmış Y-parçası, sarkan IV hat, kapnografi ve monitör bileşenlerini inceleyin. [[K7 s. 2330–2331]]', '')}
<h3>Durumsal farkındalığın üç unsuru</h3>
<p>Durumsal farkındalık hatalarının hasta hasarına önemli ölçüde katkıda bulunduğu düşünülmektedir. [[K7 s. 2331]] Şekilde sıralanan üç unsur birlikte çalışır: [[K7 s. 2331]]</p>
<ul><li><b>Algılama:</b> İlgili klinik veya monitör bilgisinin zamanında saptanmasıdır. [[K7 s. 2331]]</li>
<li><b>Kavrama:</b> Algılanan bilgiyi kullanarak doğru tanıya ulaşabilme yeteneğidir. [[K7 s. 2331]]</li>
<li><b>Öngörme:</b> Hastanın klinik seyrini tahmin edip olası zararları azaltabilmektir. [[K7 s. 2331]]</li></ul>
<p>Kapanmış davaların bir incelemesi 2002–2013 arasındaki ölüm ve beyin hasarı davalarının dörtte üçünde durumsal farkındalık hatalarının katkısı bulunduğunu düşündürmektedir; mortalite ve beyin hasarı eğilimlerinin ayrıntıları sonraki derste ele alınır. [[K7 s. 2331]] <a href="#/dersler/klinik/27b">Mortalite ve beyin hasarı davaları →</a></p></section>

<section class="wrap blk ders-sec" id="kl27a-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl27a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl27a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl27a-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl27a-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Genç ve aktif bir hastada beklenmedik bir perioperatif solunumsal komplikasyon sonrası kalıcı hasar geliştiğini ve yıllar sonra ailenin malpraktis davası açtığını varsayın. [[K7 s. 2322]] Olay anından yargılama sürecine kadar hekimin klinik, kayıt, bildirim ve hukuki süreç açısından nasıl davranması gerektiğini anlatın.</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Olay anında hemen ayırıcı tanı kurar, gerekli konsültasyonları ister ve hasta hasarını en aza indirecek tedaviyi uygularım. [[K7 s. 2322]]</li>
<li>Kalite güvencesi incelemesi ve yıllar sonra silikleşecek anılar için olayla eşzamanlı, açık ve eksiksiz bir anestezi kaydı tutarım; kılavuzdan sapma varsa gerekçesini yazarım. [[K7 s. 2322]][[K7 s. 2327]]</li>
<li>Hastane veya klinik risk yönetimi birimine ve mesleki sorumluluk sigortacısına hemen haber veririm; kurum ve poliçe kurallarına uyarak risk yöneticisi veya bölüm yöneticisi eşliğinde suçu üstlenmeden üzüntüyü ve olguyu açıkça paylaşırım. [[K7 s. 2323]]</li>
<li>Tebligat gelince sigortacının atadığı avukatla çalışır, dava unsurlarını risk yöneticisi, sigortacı ve avukat dışında kimseyle konuşmam; yeminli ifadede soruları ek yorumsuz, sade ve sözcüğü sözcüğüne yanıtlarım. [[K7 s. 2324]]</li>
<li>Uzlaşma ve hükümlerin NPDB, hastane yetkilendirme ve ruhsat başvurularında bildirilmesi gerektiğini bilirim; malpraktisin yükümlülük, ihlal, zarar ve yakın neden koşullarının birlikte değerlendirildiğini gözetirim. [[K7 s. 2322–2324]]</li>
</ol>
<div class="note"><b>Çizin / Anlatın.</b> Durumsal farkındalığın üç unsurunu (algılama, kavrama, öngörme) ve malpraktisin dört hukuki koşulunu adım adım şematize edin. [[K7 s. 2322–2323]][[K7 s. 2331]]</div>
<h3>Ek sorular</h3><ul>
<li>ASA Kapanmış Davalar Projesi verileri neden bir komplikasyonun gerçek insidansını göstermez? [[K7 s. 2329–2330]]</li>
<li>Bakım standardı ile uzmanlık derneği klinik kılavuzları arasındaki hukuki fark nedir? [[K7 s. 2326–2327]]</li>
<li>Önlenebilir anestezi kazalarında insan hatası ve cihaz arızası örnekleri nelerdir? [[K7 s. 2330–2331]]</li>
<li>Gazi İşleri çalışmasında cerrahi günü ölümüyle ilişkili bulunan ameliyat öncesi etkenler ve zaman penceresi nedir? [[K7 s. 2328]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl27a-ozet"><h2>Özet</h2><ul class="ozet">
<li>Malpraktis yükümlülük, bakım standardından sapma (ihlal), zarar ve yakın nedenselliğin aynı anda bulunmasıyla oluşur; savunma aydınlatılmış onam ve eşzamanlı kayıtla hasardan önce başlar. [[K7 s. 2322–2323]]</li>
<li>Olumsuz sonuç sonrası risk yönetimi ve sigortacı derhal bilgilendirilir; poliçe sınırları gözetilerek suçu kabul etmeden üzüntü dile getirilebilir ve dava detayları koruma dışı kişilerle tartışılmaz. [[K7 s. 2323–2324]]</li>
<li>Bakım standardı benzer koşullarda makul hekimin yeterli bulacağı bakımdır; dernek kılavuzları standart değildir, ancak sapma gerekçesi kaydedilmelidir. [[K7 s. 2326–2327]]</li>
<li>ABD mortalite verileri 1940’lardan 2000’lere belirgin azalma gösterir; VA çalışmasında en güçlü etken cerrahi türüdür; beklenmedik ölüm ameliyatın hemen sonrasında yoğunlaşır ve kaçırılan fırsatlar sıklıkla komplikasyon sonrası kurtarmada başarısızlıkla ilişkilidir. [[K7 s. 2327–2328]]</li>
<li>ASA Kapanmış Davalar insidans vermez; önlenebilir kazaların çoğu insan hatasına bağlıdır ve 2002–2013 ölüm/beyin hasarı davalarının dörtte üçünde durumsal farkındalık hataları yer almıştır. [[K7 s. 2329–2331]]</li>
</ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="27a"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/26">← Perioperatif hipotermi ve malign hipertermi</a><a href="#/dersler/klinik/27b">Sonraki: Mortalite, kanülasyon, ekipman, hava yolu ve pozisyonlama/sinir yaralanmaları →</a></nav></section>`
};
