VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl41a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['ilkeler', 'Etik ilkeler'],
    ['kapasite', 'Kapasite ve onam'],
    ['ozel', 'Özel gruplar ve testler'],
    ['gebe', 'Gebelik ve kısıtlama'],
    ['hata', 'Hata açıklaması ve özür'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/41a'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 41 · Ders 41a · Miller ek',
    baslik: 'Anestezi bakımında etik ilkeler, karar verme kapasitesi, bilgilendirilmiş onam/ret ve tıbbi hata açıklaması',
    lede: `Modern anestezi etiği, klasik hekim paternalizminin yerine hasta özerkliğine saygı, fayda sağlama, zarar vermeme ve adalet ilkelerini koyar; karar verme kapasitesi göreve özgü değerlendirilir ve hataların açık bildirimi ortak karar vermeyi korur. ${K8('274–275, 281')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl41a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl41a-ilkeler">
<h2>Bir yoğun bakım yatağına kim karar verir?</h2>
<p class="intro">Yatağın başındaki hekim bu hastaya neyin yarar sağlayacağını düşünür. Aynı yatağın hangi hastaya ayrılacağı ise kıt bir kaynağın adil paylaşılması sorusunu doğurur. [[K8 C1 s. 274–275]]</p>
<h3>Kararda hangi yükümlülük öne çıkıyor?</h3>
<ul>
<li><strong>Özerkliğe saygı.</strong> Hastanın anlayarak ve baskı altında kalmadan kendi bedeni hakkında karar verebilmesini destekleyin. Yanlış bilgiyi düzeltmek ve karara katılımı engelleyen giderilebilir bir durumu tedavi etmek bu yükümlülüğün içindedir. [[K8 C1 s. 274–276]]</li>
<li><strong>Yarar sağlama.</strong> Önerilen girişimin bu hastaya sağlayabileceği yararı belirleyin. Testin sağlayacağı bilginin hasta bakımında hangi işe yarayacağını sormak bunun bir örneğidir. [[K8 C1 s. 274, 278]]</li>
<li><strong>Zarar vermeme.</strong> Bir girişimin yol açabileceği zararı hesaba katın. Bu ilke kasıtlı zarar kadar hatadan, kazadan veya sistem aksaklığından doğan zararı da kapsar. [[K8 C1 s. 274, 280]]</li>
<li><strong>Adalet.</strong> Bakımın yararlarının ve yüklerinin kimlere düştüğünü sorun. Yoğun bakım olanakları, nakledilecek organlar ve afet sırasında gerekecek kaynaklar birden çok hastayı ilgilendirir. [[K8 C1 s. 274–275]]</li>
</ul>
${sekil('etik', 'Yoğun bakımda bireysel tercih ve kaynak paylaşımı', 'Hasta, hekim ve boş yatak üç ayrı etik soruyu görünür kılar. [[K8 C1 s. 274–275]]')}
<h3>Karakter, sonuç ve görev</h3>
<p>Klasik erdem etiğinde güvenin dayanağı hekimin karakteriydi. Mesleki yeterlik, içtenlik, sır saklama ve özveri, iyi hekimin özellikleri sayılıyordu. Hastanın tıbbi eğitimi olmadığı için doğru seçimi hekime bırakacağı varsayımı, paternalist uygulamayı besledi. Günümüz hekiminin gücü, toplumsal konumu ve ekonomik etkileşimleri büyüktür; ASA hastaların etik yönetimi için ilkeler belirlemiştir. [[K8 C1 s. 274]]</p>
<p>Faydacılıkta seçenekleri karşılaştırırken karardan etkilenen herkesin çıkarına eşit ağırlık verilir. Ölçüt, bir eylemin ortaya çıkardığı toplam yarar ve zarardır. Birden çok kişiye karşı eş zamanlı yükümlülük olduğunda bu bakış açısı kaynak tahsisine yardımcı olur. [[K8 C1 s. 274]]</p>
<p>Bu hesabın iki güçlüğü vardır. Hasta ile toplum aynı sonucu farklı değerlendirebilir. Ayrıca sonuçlar zaman içinde değişebilir. Bugün kurtarılan bir yaşamın yirmi yıl sonra başkalarını nasıl etkileyeceği karar anında bilinemez. Bir başka sınır da kullanılan araçtır. Toplam yararın artması, masum bir kişiye zarar veren her yöntemi ahlaken kabul edilebilir kılmaz. [[K8 C1 s. 274]]</p>
<p>Görev temelli etikte eylemi yönlendiren niyet ve kişiye karşı yükümlülük önem taşır. Bir insanın özerk onamı olmadan onu başka birinin amacına araç etmek bu anlayışla bağdaşmaz. Bir başkasını kurtarma amacı, masum bir kişinin öldürülmesini haklı çıkarmaz. [[K8 C1 s. 274]]</p>
<p>Bu iki yaklaşım özellikle bireysel tedavi isteği bir sağlık politikasıyla karşılaştığında farklı sonuçlara götürebilir. Yaşam sonu bakımı, organ nakli, toplu yaralanma triyajı ve kamu kaynaklarıyla karşılanan yaşlı ya da yoksul hasta bakımı kitaptaki örneklerdir. Hem belirli bir hastanın isteği hem de aynı kaynağı kullanacak diğer hastaların çıkarları tartışmaya dahildir. [[K8 C1 s. 275]]</p>
<h3>Hekimin karşısındaki sorunun ölçeği</h3>
<table class="tbl"><thead><tr><th>Kararın verildiği yer</th><th>Kararı değiştiren soru</th></tr></thead><tbody>
<tr><th>Hasta başı</th><td>Hekim bir tedavinin yaşamı uzatabileceğini biliyor. Hasta ise bağımsızlığını veya mahremiyetini daha önemli buluyor. Görüşmenin konusu, hekimin beklediği tıbbi sonuçla hastanın değer verdiği sonucun nerede ayrıldığıdır. Hastanın gerekçesi dinlenmeden onun adına “en iyi” sonucu belirlemek paternalizme geri döndürür. [[K8 C1 s. 274–275]]</td></tr>
<tr><th>Birden fazla hastanın bakımı</th><td>Bir organın veya sınırlı bir yoğun bakım olanağının tahsisi, bakım bekleyen başka insanlara karşı yükümlülük doğurur. Herkesin çıkarına eşit ağırlık vermek ile herkesin aynı tedaviyi alması farklı iddialardır. Faydacı değerlendirme ilkinden yola çıkar ve seçeneklerin doğuracağı toplam sonucu tartar. [[K8 C1 s. 274–275]]</td></tr>
<tr><th>Sağlık politikası</th><td>Bir harcamanın azaltılması tek başına adil dağıtım sağlandığını göstermez. Hangi bakımın finanse edileceğini tartışırken kazanılan kaynağın kime yarayacağı ve yükün hangi gruba düştüğü de sorulur. Bu nedenle tek hastanın iradesiyle nüfus düzeyindeki harcama hedefi arasındaki uyuşmazlık, yalnız ekonomik bir sorun değildir. [[K8 C1 s. 274–275]]</td></tr>
</tbody></table>
<p><strong>Yararın kime göre tanımlandığını sorun.</strong> Faydacı hesapta çıkarları eşit tartmak, hangi sonuca “iyi” denileceği sorusunu açık bırakır. Olası bir iyiliği toplum ortalamasına göre tanımlamakla onu tedaviyi yaşayacak kişinin değerlerinden yola çıkarak tanımlamak aynı seçeneğe götürmeyebilir. Miller’ın tartışmasında bu belirsizlik, sonuç hesabının tek başına çözemediği temel sorunlardan biridir. [[K8 C1 s. 274]]</p>
<p><strong>Kararın gerekçesini yönteminden ayırın.</strong> Bir eylemden çok sayıda kişinin yararlanacağı düşüncesi, o eylem için kullanılan yöntemin kabul edilebilirliğini açıklamaz. Görev temelli değerlendirme bu noktada, etkilenen kişinin kendi amacı olan bir özne olarak görülüp görülmediğini sorar. Batı tıbbında hekim otoritesi ile hastanın kişisel hedefleri karşı karşıya geldiğinde özerk onama verilen ağırlığın gerekçesi budur. [[K8 C1 s. 274–275]]</p>
<p><strong>Araştırmada aynı ilkeler nasıl uygulanır?</strong> İnsanların katıldığı bir araştırmada gelecekteki hastaların olası yararı, bugünkü katılımcının hakları ve araştırmacının mali veya mesleki çıkarları karşı karşıya gelebilir. Özerkliğe saygı, karar verebilme olanakları sınırlı kişilerin korunmasını da içerir. Yarar sağlama yükümlülüğü riskleri azaltmayı ve araştırmayı bilimsel açıdan sağlam tasarlamayı gerektirir. Adalet ise araştırmanın yararlarından kimlerin pay alacağı ve araştırma yükünü kimlerin taşıyacağı sorularını birlikte gündeme getirir. Çocukların araştırmaya katılımı değerlendirilirken bu üç soru aynı kararda buluşur. [[K8 C1 s. 274, 277–278]]</p>
</section>

<section class="wrap blk ders-sec" id="kl41a-kapasite">
<h2>Hasta bu kararın sahibi olabilir mi?</h2>
<p class="intro">Önce hangi kararın verileceğini belirleyin. Mali işlerini yönetmekte güçlük çeken biri kendi tedavisini anlayıp seçebilir. Bir alandaki işlev kaybından bütün kararlar için yetersizlik sonucu çıkarılamaz. [[K8 C1 s. 275]]</p>
<h3>Görüşmede aranacak dört işlev</h3>
<table class="tbl"><thead><tr><th>İşlev</th><th>Hastaya ne sorulur?</th></tr></thead><tbody>
<tr><th>Anlama</th><td>“Size önerilen işlemi kendi sözlerinizle nasıl anlatırsınız?” Bilginin hastaya ulaşması ile onun tarafından anlaşılması ayrı değerlendirilir. [[K8 C1 s. 276]]</td></tr>
<tr><th>İdrak</th><td>“Bu durum sizin için ne anlama geliyor? Tedavinin size nasıl bir yararı olabilir?” Hasta, hastalığı ve seçenekleri kendi durumuyla ilişkilendirir. [[K8 C1 s. 276]]</td></tr>
<tr><th>Muhakeme</th><td>“Seçenekleri karşılaştırırken hangi risk ve yararlar kararınızda etkili oldu?” Hekim hastanın gerekçesini ve seçenekleri tartma biçimini dinler. [[K8 C1 s. 276]]</td></tr>
<tr><th>Seçim bildirme</th><td>“Şimdi hangi yolu seçiyorsunuz?” Hasta bir karara varabildiğini ve bu kararı bildirebildiğini gösterir. [[K8 C1 s. 273, 276]]</td></tr>
</tbody></table>
${sekil('kapasite', 'Bilgi karara dört işlevden geçerek ulaşır', 'Şematik akış: bir durum seçin; engelin hangi işlevi tıkadığını ve giderilebilir engelin kalkınca değerlendirmenin nasıl sürdüğünü izleyin. [[K8 C1 s. 275–276]]')}
<h3>Klinik değerlendirme ve hukuki yetkinlik</h3>
<p>Miller’ın anlattığı ABD çerçevesinde yetkinlik hukuki bir belirlemedir. Kapasite, tıbbi karara katılım için gereken beceriler hakkında klinik bir değerlendirmedir. Terimlerin birbirinin yerine kullanılması bu ayrımı bulanıklaştırabilir. Beceride bir eksiklik göstermek, hastanın söz konusu kararı veremediğini göstermeye tek başına yetmez. [[K8 C1 s. 275]]</p>
<p>Özerk seçim için hem dış baskının hem de anlamlı seçimi engelleyen kişisel sınırlamaların değerlendirilmesi gerekir. Bilgisi eksik hastaya açıklama yapmak, yanlış anlaşılmayı düzeltmek ve iletişim engelini gidermek hastanın karar verebilmesine hizmet eder. İşitme kaybı, afazi veya ortak dil bulunmaması görüşmeyi güçleştirebilir. Bu durumlarda alınamayan bir yanıtı bilişsel yetersizlik diye yorumlamak hatalıdır. [[K8 C1 s. 275]]</p>
<p>Bazı ruhsal hastalıklar, demans, gelişimsel olgunlaşmamışlık, ağrı ve anksiyete kapasiteyi değişik derecelerde etkiler. Etki geçici ya da kalıcı olabilir. Miller’ın aktardığı komisyon, kişiyi bütün kararlar için yeterli veya yetersiz ilan etmek yerine kararın niteliğini dikkate alan değişken ölçek yaklaşımını benimser. Kitap bu yaklaşım için puan ya da sayısal eşik vermez. [[K8 C1 s. 275]]</p>
<p>Hekimle anlaşmazlık çıkması, kapasite değerlendirmesinin en çok yanılabileceği durumlardan biridir. Hastanın önceliği yaşamı uzatmak yerine saygınlığını, mahremiyetini veya bağımsızlığını korumak olabilir. Bazen de korku gibi ele alınabilecek bir duygu kararı etkiler. Görüşme, bu olasılıkları hastanın kendi anlatımından ayırt etmeye yarar. [[K8 C1 s. 275]]</p>
<p>Katz ve arkadaşlarının incelediği başvurularda ciddi veya acil tedavi isteyen ekip, psikiyatri danışmanından müdahaleyi mümkün kılacak bir yetersizlik kararı bekleyebiliyordu. Oysa yetkinliği sorgulanan hastaların çoğu yetkin bulunur. Klinik görüş ayrılığını danışmana aktarmak, hastanın karar verme becerisini incelemenin yerini tutmaz. [[K8 C1 s. 275]]</p>
<p>Yaşlılar, engelli bireyler ve çocuklar, tercihleri başkaları tarafından kolayca göz ardı edilebilen gruplardır. Aktarılan çalışmalarda hekimler yaşlı hastaların yaşam uzatıcı tedavi isteklerini olguların %30–40’ında olduğundan az tahmin etmiştir. Engellilik hakkındaki kişisel yargılar da sağlık çalışanının hasta adına yaptığı değerlendirmeyi etkileyebilir. [[K8 C1 s. 275]]</p>
<h3>Premedikasyon sonrası onam</h3>
<p>İlaç etkisi hastanın dikkati ve muhakemesi üzerinden değerlendirilir. Sırf benzodiazepin veya opioid kullanılması yeterli bir ölçüt olsaydı, kronik ağrı nedeniyle düzenli ilaç alan çok sayıda hasta karar sürecinden dışlanırdı. Geriatrik cerrahi hastalarını inceleyen bir çalışmada hastaların %37,5’i kendi seçtikleri ilaçları kullanıyordu. Bu ilaçların dörtte birinden fazlası analjezik veya benzodiazepindi. [[K8 C1 s. 276]]</p>
<p>Premedikasyon bazı hastalarda konuşmayı güçleştirirken, şiddetli ağrının tedavisi başka bir hastanın riskleri ve seçenekleri dikkatle dinleyebilmesini sağlar. Ağrı giderildikten sonra hasta yeniden değerlendirilir. Gerekirse uzman görüşü veya düzelebilecek bir engelin tedavisi için elektif işlem ertelenir. Gecikmenin gerekli tedaviyi yararsız bırakacağı noktaya kadar beklenmez. [[K8 C1 s. 276]]</p>
<p>Acil durumda kararı kimin vereceği yine kapasiteye bağlıdır. Hasta karar verebiliyorsa tedaviyi kabul edebilir veya reddedebilir. Karar veremiyorsa ve işlem bekleyemiyorsa vekile başvurmak ya da bu mümkün olmadığında hastanın yararına hareket etmek gerekebilir. Vekilin kim olacağı ve önceki talimatların değerlendirilmesi <a href="#/dersler/klinik/41b">sonraki derste</a> ele alınır. [[K8 C1 s. 276, 282]]</p>
<h3>Hasta neyi bilirse karar verebilir?</h3>
<p>ABD’de 1914 tarihli Schloendorff kararı, karar verebilen erişkinin bedenine yapılacak işleme ilişkin söz hakkını vurguladı. Salgo davasında 1957’de kullanılan bilgilendirilmiş onam kavramı, hekimin işlemi, sonuçlarını, risklerini ve alternatifleri açıklama yükümlülüğünü belirginleştirdi. Malpraktisin hukuki temeli için <a href="#/dersler/klinik/27a">Klinik 27a</a> dersine bakın. [[K8 C1 s. 275]]</p>
<ul>
<li><strong>Makul kişi standardı.</strong> Aynı durumda bulunan bir kişinin öneriyi kabul edip etmeyeceğini etkileyebilecek bilgiyi açıklayın. Sık karşılaşılan riskleri ortaya çıkma olasılıkları nedeniyle, ağır riskleri ise sonuçlarının ciddiyeti nedeniyle görüşmeye dahil edin. Her teknik ayrıntının sıralanması beklenmez. [[K8 C1 s. 276]]</li>
<li><strong>Hastaya özgü standart.</strong> Anesteziyle ilgili özel kaygıları ve hekimin bilmesini istediği bir durum olup olmadığını sorun. Konser kemancısı için aksiller bloktan sonra sinir hasarı, opera sanatçısı için entübasyonun sesi etkilemesi belirleyici olabilir. [[K8 C1 s. 276]]</li>
<li><strong>Seçenekler.</strong> Önerilen tedavi ve alternatifleri yanında tedavi uygulanmazsa ne olacağını da konuşun. Hasta alışılmış yaklaşımı reddettiğinde veya daha riskli bir yol seçtiğinde bu karşılaştırma özellikle önemlidir. [[K8 C1 s. 276–277]]</li>
</ul>
<p>Hastanın riskleri dinlemek istemediğini kendisinin belirtmesi ile hekimin “kaygılanmasın” diye bilgi saklaması ayrı durumlardır. İlkinde hasta görüşmenin kapsamını sınırlayabilir. İkincisinde hekim, terapötik ayrıcalık iddiasıyla hastanın yerine karar vermektedir. Kitapta aktarılan çalışmalar, risk konuşmasının çoğu hastada stresi azalttığını bildirir. [[K8 C1 s. 276]]</p>
<p>Hekimin bilgisi, otoritesi ve hastanın bakıma bağımlılığı görüşmede güç farkı yaratır. Öneriyi gerekçelendirmek uygundur. Önemli bir bilgiyi saklamak, yanlış aktarmak veya gerçek ya da uydurulmuş tehditlerle hastayı yönlendirmek gönüllü seçimi ortadan kaldırır. Böyle alınmış bir imza geçerli bilgilendirme sağlamaz. [[K8 C1 s. 276]]</p>
<p>Onam, olumsuz sonuç geliştiğinde hekimi sorumluluktan kendiliğinden kurtarmaz. ASA’nın sonuçlanmış dosyalarının yaklaşık %1’inde onam konusuna değinilmiştir. Yetersiz onam belgeleri daha yüksek tazminatlarla ilişkilidir. Kısa bir preoperatif görüşme bile anestezist ile hasta arasında güven kurmak için bir fırsattır. [[K8 C1 s. 276]]</p>
<p>Bilgilendirilmiş ret, yoğun bakımda yaşam desteğine başlanmamasını veya desteğin çekilmesini, ameliyathanede resüsitasyon istememeyi, kan transfüzyonunu ya da bir testi reddetmeyi kapsayabilir. Hasta iyi bilgilendirildikten sonra hekimin tercih etmeyeceği bir yolu seçebilir. Buna karşılık bir tekniğin ameliyatı tehlikeye atması veya makul olmayan risk taşıması halinde anestezist o tekniği uygulamakla yükümlü değildir. [[K8 C1 s. 276–277]]</p>
<h3>Görüşme tıkandığında sorunun yerini bulmak</h3>
<table class="tbl"><thead><tr><th>Görüşmede karşılaşılan güçlük</th><th>Sonraki konuşma</th></tr></thead><tbody>
<tr><th>Hasta öneriyi tekrarlıyor, ancak kendisiyle ilgisini kuramıyor.</th><td>İşlemin adını ve risklerini söyleyebilmesi bilgiyi aldığını gösterir. Kendi hastalığına, tedaviden olası kazancına ve tedavisiz durumda ortaya çıkabilecek sonuçlara ne anlam verdiğini ayrıca sorun. Bu ayrım, işitilen sözleri tekrarlamayı hastalığa ilişkin içgörüyle karıştırmayı önler. [[K8 C1 s. 276]]</td></tr>
<tr><th>Hasta gerekçesini açıklıyor, ancak klinisyenin beklediğinden farklı bir seçeneği seçiyor.</th><td>Olası sonuçları karşılaştırırken nelere öncelik verdiğini dinleyin. Gerekçesi özgürlüğünü veya insan onurunu korumak olabilir. Yalnızca ulaşılan seçimi ölçüt alırsanız hekimle aynı fikirde olan herkes yeterli, karşı çıkan herkes yetersiz sayılır. Böyle bir değerlendirme hastanın özerkliğini işlevsiz bırakır. [[K8 C1 s. 275–276]]</td></tr>
<tr><th>Hasta açıklama sırasında ağrısına odaklanıyor.</th><td>Burada iki ayrı soru vardır. Ağrı tedavisinin kendisi dikkati bozabilir mi? Ağrı giderilmeden seçeneklere odaklanmak mümkün mü? Her iki olasılığı da o hastanın görüşmedeki işleviyle sınayın. Önceden alınmış bir ilacı saptamak, bunlardan hangisinin geçerli olduğunu göstermez. [[K8 C1 s. 276]]</td></tr>
<tr><th>Hekim özel bir riski konuşup konuşmayacağından emin değil.</th><td>Hastanın mesleğini ve önem verdiği işlevleri sormak, genel risk açıklamasını kişiselleştirir. Örneğin ses değişikliğinin anlamı bir opera sanatçısı için geçici rahatsızlıktan daha kapsamlı olabilir. Hastanın bu sonuca verdiği ağırlık, nadir bir risk hakkında ne kadar bilgiye ihtiyaç duyduğunu değiştirir. [[K8 C1 s. 276]]</td></tr>
</tbody></table>
<p><strong>Ret kararını açıklığa kavuşturun.</strong> Hekimin yararlı gördüğü tedaviyi reddetmek ve tıbben uygulanamayacak bir girişim istemek farklı durumlardır. İlkinde temel soru hastanın seçeneklerin sonuçlarını anlayıp istemediği müdahaleyi reddedip reddetmediğidir. İkincisinde ise hekim, talep edilen tekniğin güvenli biçimde sunulabilir olup olmadığını değerlendirir. Hastanın bilgilendirilmiş seçimi, kabul edilemez bir riskin mesleki sorumluluğunu ortadan kaldırmaz. [[K8 C1 s. 276–277]]</p>
</section>

<section class="wrap blk ders-sec" id="kl41a-ozel">
<h2>Kan reddi, çocukların katılımı ve preoperatif testler</h2>
<p class="intro">Bir hastanın dini aidiyeti hangi kan ürünlerini kabul edeceğini, yaşı ise görüşmeye ne ölçüde katılabileceğini tek başına söylemez. Kararı etkileyen bilgiyi ve hastanın kendi tercihini doğrudan kendisinden öğrenin. [[K8 C1 s. 277–278]]</p>
<h3>Kan transfüzyonu reddedildiğinde</h3>
<ul>
<li><strong>Gerekçeyi öğrenin.</strong> Yehova Şahitleri arasında dini öğretinin yorumu kişiden kişiye değişir. Öğretinin zaman içinde değişmesi veya başka bir hastanın farklı karar vermiş olması, bu hastanın açık tercihinin göz ardı edilmesini haklı çıkarmaz. [[K8 C1 s. 277]]</li>
<li><strong>Kararı somutlaştırın.</strong> Hangi tedavilerin kabul edilebileceğini ameliyattan önce hasta ile ayrıntılı olarak görüşün. Kabul ve ret sınırlarını dosyada belirtin. Kanı reddetme hakkı dini inanca bağlı değildir. Bazı hastalar enfeksiyon veya başka komplikasyonlardan kaygı duydukları için transfüzyon istemez. [[K8 C1 s. 277]]</li>
<li><strong>Bakımın devamını gözetin.</strong> Yetkin erişkinin tercihine uyamayacak hekim, mümkün olduğunda bakımı devralabilecek başka bir hekim bulur. Kan koruma teknikleri <a href="#/dersler/klinik/17b">Klinik 17b</a> dersindedir. [[K8 C1 s. 277]]</li>
<li><strong>Kimin adına karar verildiğini ayırt edin.</strong> Miller’ın aktardığı mahkemeler erişkinin kendisi için kanı reddetmesini genellikle korumuştur. Gebe hastalar hakkındaki kararlar tutarsızdır. Çocuklarda mahkeme kararıyla transfüzyon yaygın olmakla birlikte, kansız seçeneklerin gelişmesi ve çocuğun kapasitesinin daha iyi anlaşılması bu uygulamanın etik değerlendirmesini değiştirebilir. [[K8 C1 s. 277]]</li>
</ul>
<h3>Çocuğun yaşı görüşmeyi nasıl değiştirir?</h3>
<p>Daha önce kendi başına karar verebilmiş bir hastada önceki tercihleri veya talimatları yol gösterebilir. Hiçbir zaman özerk karar verecek kapasiteye ulaşmamış bir kişinin bakımında ise onurunu koruma, yarar sağlama, zararı önleme ve adalet ilkeleri öne çıkar. Çocuğun kendi görüşünü dile getirebileceği alan bu süreçte korunur. [[K8 C1 s. 277–278]]</p>
<table class="tbl"><thead><tr><th>Kitaptaki gözlem</th><th>Görüşmeye etkisi</th></tr></thead><tbody>
<tr><th>2 yaş ve erken okul çağı</th><td>İki yaşındaki çocukların çoğu tıbbi karar veremez. Yedi veya sekiz yaşında ise çocuklar arasında belirgin farklar vardır. Her çocuk, kapasitesinin izin verdiği ölçüde karara katılır. [[K8 C1 s. 277–278]]</td></tr>
<tr><th>6–9 yaş</th><td>Grip aşısı çalışmasına davet edilen çocuklar yalnız kendileri için risk ve yararı değil, araştırmanın diğer çocuklara veya toplumlarına yarar sağlayıp sağlamayacağını da sorgulayabilmiştir. [[K8 C1 s. 277]]</td></tr>
<tr><th>Yaklaşık 12 yaş</th><td>Ortalama olarak tıbbi karar için gereken beceriler görülebilir. Ödül sistemi ile davranış kontrolünden sorumlu sistemlerin farklı hızlarda olgunlaşması, aynı ergenin kararını koşullara duyarlı kılar. Bu yaş tek başına yasal yetki sağlamaz. [[K8 C1 s. 277]]</td></tr>
<tr><th>7–17 yaş</th><td>Bu yaş aralığındaki çocuklar, anestezinin ve girişimin nasıl yapılacağı, riskleri ve komplikasyonları hakkında ayrıntı istediklerini bildirmiştir. Yalnız ebeveyne bilgi vermek çocuğun bu ihtiyacını karşılamaz. [[K8 C1 s. 278]]</td></tr>
</tbody></table>
<p>Miller’ın ABD örneklerinde bağımsız tıbbi karar için yasal yaş çoğu eyalette 18’dir. Mahkeme bir küçüğün özgürleştirilmiş statüde kendi kararlarını verebileceğini belirleyebilir. Bu statüde olmayan ancak karar becerisi bulunan bir çocuğun belirli bir kararı için yargıç “olgun küçük” statüsünü tanıyabilir. Kapasite konusunda kuşku varsa resmi danışma ve değerlendirme gerekebilir. [[K8 C1 s. 277–278]]</p>
<p>Ebeveyn izni aramak bazen çocuğun yardıma ulaşmasını engeller, hatta onu tehlikeye sokabilir. Kitapta gebe ergenlerin dörtte birinin fiziksel veya cinsel saldırı riski altında olduğu, failin sıklıkla aileden olduğu bildirilir. Bazı eyaletlerde madde bağımlılığı, cinsel yolla bulaşan hastalık, ruhsal hastalık, gebelik bakımı ve kürtaj için ebeveyn izninden istisnalar bu bağlamda tartışılır. [[K8 C1 s. 277]]</p>
<p><em>Onay (assent)</em>, yasal olarak kendi onamını verme statüsü bulunmayan çocuğun anlayarak tedaviye katılmayı kabul etmesidir. Amerikan Pediatri Akademisi (AAP), her çocuğun karara katılma becerisinin dikkate alınmasını ister. Araştırmada 12 yaş ve üzerinde onay yerine bilgilendirilmiş onam alınmasını önerenler ise kitapta anılan yazarlardır. Bu öneri genel bir yasal yaş sınırı değildir. [[K8 C1 s. 278]]</p>
<p>Çocuk itiraz ederse korktuğu şeyi öğrenmek ve neyi anladığını sormak gerekir. Araştırmaya katılımı ısrarla reddetmesinin bağlayıcı etik ağırlığı olabilir. Müdahale iyiliği için zorunlu değilse veya önemli risk doğurmadan ertelenebiliyorsa, klinik bakımda da direnç ciddiye alınır. [[K8 C1 s. 278]]</p>
<h3>Test sonucunu öğrenmenin bedeli</h3>
<p>Preoperatif test, anestezi riskini artırabilecek gözden kaçmış bir hastalığı ortaya çıkarabilir. Endikasyonu tartışırken yalnız kan almanın veya görüntülemenin doğrudan riskini hesaba katmak yetersizdir. Asıl soru, sonucun hangi kararı değiştireceği ve bu değişikliğin hastaya yarar sağlayacağının hangi kanıtla desteklendiğidir. [[K8 C1 s. 278–279]]</p>
<ul>
<li><strong>Yanlış pozitif sonuç</strong> sağlıklı kişiye hastalık tanısı konmasına, yeni testlere, gereksiz tedaviye ve bunların komplikasyonlarına götürebilir. <strong>Yanlış negatif sonuç</strong> yersiz güven vererek hastayı yararlanacağı tedaviden yoksun bırakabilir. [[K8 C1 s. 278]]</li>
<li><strong>Kaynak kullanımı</strong> hastayı olduğu kadar diğer hastaları da etkiler. Düşük getirili testlere ayrılan para başka gereksinimlerden çekilir. İstemi yapan hekimin testi yapan kuruluşla ekonomik ilişkisi varsa çıkar çatışması da doğar. [[K8 C1 s. 278]]</li>
<li><strong>Geçerlilik</strong> geleneksel kullanım sıklığıyla ölçülmez. Geniş çalışmalarda rutin koagülasyon taraması, akciğer grafisi ve EKG maliyeti artırmış, perioperatif sonuçlarda yarar gösterilememiştir. ASA çalışma grubu çoğu rutin testin gereksiz olduğunu kabul eder. Klinik olarak doğrulanmış seçici test algoritması varsa karara rehberlik eder. [[K8 C1 s. 279]]</li>
</ul>
<p>Kanıta dayalı tıp, sistematik araştırmadan gelen en iyi kanıtı klinik deneyimle ve bireyin kararıyla birleştirir. Anekdot veya sınanmamış teori, yaygın bir uygulamanın hastaya yararlı olduğunu göstermeye yetmez. Kitapta tarihsel örnek olarak verilen bir derlemede, şokta insan albümini uygulaması artmış mortalite ile ilişkili olabilecek bir uygulama olarak tartışılmıştır. [[K8 C1 s. 278]]</p>
<p>Bir diğer örnek bir tarama programında aynı kişilere düşen yarar ve zarardır. Aktarılan mamografi derlemesinde on yılda taranan 2000 kadından birinin yaşamı uzarken, on kadın hatalı kanser tanısı alıp tedavi görmüştür. Bu sayılar preoperatif testlere ait değildir. Testi önermeden önce hem beklenen yararın hem de gereksiz tedavinin konuşulmasının nedenini açıklar. [[K8 C1 s. 278]]</p>
<p>Kanıtın kimlerden elde edildiği de önemlidir. Yoksulluk, etnik köken, maneviyat ve cinsiyetin hastalık deneyimine etkisi araştırma tasarımında yeterince temsil edilmeyebilir. Rogers, hastalık yükü ağır grupların hem araştırmada az temsil edilebildiğine hem de etkili tedaviye erişmekte güçlük çekebildiğine dikkat çeker. Teknik olarak doğru bir sonuç, bu koşulları tek başına anlatmaz. [[K8 C1 s. 278]]</p>
${sekil('ozel', 'Bir testin getirisi ve sonucun kime ait olduğu', 'Nokta dizisi kitapta aktarılan tarama sayılarıyla çizildi; gebelik testi paneli şematiktir. Kesik halka, birçok ABD eyaletinde gebeliğin ebeveyne açıklanmasının yasa dışı olduğu durumu gösterir. [[K8 C1 s. 278–279]]')}
<h3>HIV ve gebelik testlerinde mahremiyet</h3>
<p>Ameliyathane ekibini koruma gerekçesiyle zorunlu HIV testi istemek, evrensel korunma önlemlerinin yerini tutmaz ve daha maliyetlidir. Negatif sonuca güvenerek önlemleri gevşetmek bulaş riskini artırabilir. Personelin test istemesi hastanın onamı olduğu anlamına gelmez. [[K8 C1 s. 279]]</p>
<p>HIV durumunun açığa çıkması iş veya sigorta kaybına yol açabilir. Seropozitif kadınlarda terk edilme, evliliğin sona ermesi, sözlü veya fiziksel şiddet bildirilmiştir. Zorunlu test olasılığı bile bazı hastaları gereksinim duydukları ameliyata başvurmaktan caydırabilir. [[K8 C1 s. 279]]</p>
<p>Miller’da özetlenen çalışmalarda erken gebelik kaybı ile anestezikler arasında kesin neden ilişkisi gösterilmemiş, belirli bir anestezik insanlarda teratojen etkiyle açıkça ilişkilendirilmemiştir. Gebe olduğunu öğrenen bir hasta yine de elektif ameliyatı ertelemeyi seçebilir. Bu bilgiye ulaşmak isteyip istemediğini belirleyecek kişi hastadır. [[K8 C1 s. 279]]</p>
<p>Ergenler yalnız görüşüldüğünde gebelik olasılığını çoğunlukla doğru bildirebilir. Kitabın aktardığı ABD uygulamalarının üçte birinden azında rutin preoperatif gebelik testi zorunluydu ve testin yapılmaması çok seyrek hukuki sonuç doğuruyordu. Hekimin kendini koruma isteği hastanın mahremiyetini ihlal etmek için yeterli gerekçe oluşturmaz. [[K8 C1 s. 279]]</p>
<p>Kitabın bildirdiği cinsel saldırı mağdurlarının üçte ikisi reşit değildir. Pozitif sonucun aileye açıklanması bazı ergenleri terk edilme veya şiddet riskiyle karşı karşıya bırakabilir. Miller, çocuk koruma hizmetlerine yönlendirmeyi değerlendirmeyi ve birçok eyalette ebeveyne açıklama, hatta ima etme konusunda hukuki sınırlamalar bulunduğunu hatırlatır. Bu örnekler kitabın ele aldığı ABD bağlamına aittir. [[K8 C1 s. 279]]</p>
<p>ASA çalışma grubu ve Etik Komitesinin aktarılan yaklaşımı, testi isteyebilecek hastaya seçeneği sunmak, olası yarar ve zararları konuşmak ve bilgilendirilmiş onam veya ret almaktır. Ameliyathane dışındaki sosyal sonuçlar da bu konuşmaya dahildir. [[K8 C1 s. 279]]</p>
<h3>Test istemini hasta ile birlikte değerlendirmek</h3>
<p><strong>Sonuç bakımı değiştirir mi?</strong> Standart bir istem listesinin bulunması bu soruyu yanıtlamaz. Örneğin elektif ameliyat öncesi gebelik durumunu bilmek, ameliyatı ertelemek isteyen hastaya anlamlı bir seçenek sağlar. Aynı istemi yalnız kurumun hukuki riskini azaltmak amacıyla yapmak ise hastaya gösterilmiş bir yarara dayanmaz. Tek bir test bu iki durumda farklı etik gerekçelere sahiptir. [[K8 C1 s. 278–279]]</p>
<p><strong>Sonucu kim öğrenebilir?</strong> Gebelik olasılığını yakınları yanındayken sormak ile ergene kendini güvenle ifade edebileceği özel bir görüşme sağlamak aynı bilgiyi vermeyebilir. Sonucu bilmek isteyen kişinin ebeveyn veya hekim olması, bu kişinin açıklama konusunda yetkili olduğunu göstermez. Teste onam alınması ile sonucun başkalarına açıklanması ayrı kararlardır. [[K8 C1 s. 279]]</p>
<p><strong>Bulgular kimin deneyimini yansıtıyor?</strong> Bir testin nüfus düzeyindeki getirisi, her hastanın ondan eşit yararlanacağı anlamına gelmez. Örneğin izlem veya tedaviye erişimi sınırlı bir kişi için hastalığın araştırılmış olması tek başına çözüm sağlamaz. Bireysel görüşmede testin getirisi, hastanın seçenekleri ve taşıyacağı sosyal yük birlikte ele alınır. [[K8 C1 s. 278–279]]</p>
<p><strong>Ekip testin negatif sonucuyla ne yapacak?</strong> HIV testi istemenin gerekçesi hangi hastada korunma önlemlerinin uygulanacağını belirlemekse istem hatalı bir varsayıma dayanır. Evrensel önlemler her hasta için geçerlidir. Burada ekibin güvenliğini sağlayan davranış ile hastanın HIV durumunu öğrenmeye yönelik kişisel kararı birbirinden ayrılabilir. [[K8 C1 s. 279]]</p>
<p><strong>Araştırma ile zorunlu tedavinin gerekçesini ayırın.</strong> Aşı araştırması örneğinde çocuk başka çocukların yararlanıp yararlanmayacağını sorarak toplumsal bir yararı da değerlendirebilir. Böyle bir düşünceyi dile getirmesi, araştırmaya katılmayı kabul ettiği anlamına gelmez. Israrlı bir itirazla karşılaşıldığında çocuğun durumu ne kadar anladığı, neyin onu korkuttuğu ve müdahalenin ertelenebilir olup olmadığı ayrı sorular olarak ele alınır. [[K8 C1 s. 277–278]]</p>
</section>

<section class="wrap blk ders-sec" id="kl41a-gebe">
<h2>Gebelikte bedensel bütünlük, doğumda tercih ve zorlamanın sınırı</h2>
<p class="intro">Doğum eylemi başlamış bir hastaya doğrudan ne istediğini sorun. Ağrı, ortamın zaman baskısı ve önceden bildirilmiş bir tercih görüşmeyi etkileyebilir. Bunların hiçbiri tek başına hastanın o anda karar veremediğini göstermez. [[K8 C1 s. 279–280]]</p>
<ul>
<li><strong>Gebelikte ret.</strong> Fetüsün yaşayabilirliği öncesinde annenin hakları ön plandadır. Yaşayabilirlik yaklaşıp geçildikçe fetüse olası geri dönüşsüz zarar daha fazla ağırlık kazanır. Gebelik, kadının tıbbi karar verici konumunu ve bedensel bütünlüğünü ortadan kaldırmaz. [[K8 C1 s. 279]]</li>
<li><strong>AAP Etik Komitesinin görüşü.</strong> Komitenin ret kararını aşmayı tartışmak için birlikte aradığı koşullar, tedavisiz fetüsün geri dönüşsüz zarar görecek olması, açıkça endike ve büyük olasılıkla etkili bir tedavi bulunması ve kadının riskinin düşük olmasıdır. [[K8 C1 s. 279]]</li>
<li><strong>ACOG’un görüşü.</strong> Kadın hastalıkları ve doğum uzmanlarının meslek örgütü tedavi tercihinde zorlamayı kınar. Riskler konusunda özenli danışmanlık ve etik komiteye danışılmasını savunur. İki komitenin tutumları tek bir zorunlu müdahale algoritması oluşturmaz. [[K8 C1 s. 279]]</li>
</ul>
${sekil('gebe', 'Doğumda epidural isteği değiştiğinde', 'Görüşmenin taraflarını seçerek hastanın önceki tercihi, güncel deneyimi ve hekimin rolünü inceleyin. [[K8 C1 s. 279–280]]')}
<p>Kitaptaki tarihsel ABD mahkeme örneklerinde erken gebelikte kan reddi, uyuşturucu testini kabul etmeme ve gebeliği sonlandırma kararları korunmuştur. Fetüse zarar verebileceği düşünülen davranışlar nedeniyle kadınları ceza hukukuyla sorumlu tutma girişimlerinin çoğu sonuçsuz kalmıştır. Bu örneklerin ortak etik sorusu, kadının bedeni üzerinde karar yetkisinin kime ait olduğudur. [[K8 C1 s. 279]]</p>
<h3>Epidural analjeziyi ne zaman konuşmalı?</h3>
<p>İdeal koşullar her zaman sağlanamaz. Bu durum elektif cerrahi görüşmeleri için de geçerlidir. Dolayısıyla doğumdaki görüşmenin idealden uzak olması onu kendiliğinden geçersiz kılmaz. Kitapta incelenen çalışmaların çoğunda doğum yapan hastaların onam kapasitesi genel cerrahi hastalarınınkine benzer bulunmuştur. [[K8 C1 s. 280]]</p>
<p>Kadınlar doğumdan uzun süre sonra bile onam görüşmesinin ayrıntılarını anımsayabilmiştir. Ağrının varlığı, analjezi risklerini ve görüşmenin diğer unsurlarını daha sonra hatırlamalarını çok az etkilemiştir. Bazı yazarlar ise hastanın, ağrının şiddeti ve analjezisiz devam etmenin kendisi için ne anlama geldiği konusunda en doğrudan bilgiyi ancak aktif doğum eyleminde edinebildiğine dikkat çeker. [[K8 C1 s. 280]]</p>
<p><strong>Ulysses direktifi</strong> sıradan bir doğum tercihinden daha ileri gider. Kadın doğumdan önce epidural istemediğini belirtir ve daha sonra fikrini değiştirse bile yeni talebinin dikkate alınmamasını ister. Çatışma, kapasitesi olan bir kişinin farklı zamanlarda dile getirdiği iki tercih arasındadır. [[K8 C1 s. 280]]</p>
<p>Önceki talimata ağırlık verenler uzun vadeli tercihe saygıyı vurgular. Güncel isteği öne alanlar ise kadının ilk kararı verirken sahip olmadığı deneyime artık sahip olduğunu belirtir. Miller evrensel bir çözüm bildirmez. Kurum bu talimatları standart olarak dikkate almayacaksa yaklaşımını mümkün olduğunca doğumdan önce hastaya açıklamalıdır. [[K8 C1 s. 280]]</p>
<h3>Ekip kısıtlama istediğinde</h3>
<p>Fiziksel kısıtlamanın araştırmadaki kullanımı, 1947–1949 Doktorlar Davası ardından Nürnberg Kodu bağlamında ele alınmıştır. Anesteziden istenen müdahale çoğu kez ilaçla davranışı kontrol etmektir. Yöntemin kimyasal olması, gerekliliğini bağımsız olarak değerlendirme yükümlülüğünü değiştirmez. Karar verebilen bir erişkine reddettiği tedaviyi zorla vermek etik ve hukuki açıdan kabul edilemez. [[K8 C1 s. 280]]</p>
<ol><li>Hastada gerçekten karar yetersizliğine işaret eden nörolojik bozukluk, akut zehirlenme veya ağır zihinsel işlev bozukluğu var mı? Öfke, korku ve işbirliği yapmama tek başına yeterli kanıt değildir. [[K8 C1 s. 280]]</li>
<li>Hasta yakın bir tehlike altında mı? Müdahale gecikirse ortaya çıkacak zarar ne kadar yakın? [[K8 C1 s. 280]]</li>
<li>Çalışanlar veya diğer hastalar için doğrudan bir tehdit var mı? [[K8 C1 s. 280]]</li>
<li>Hayatı tehdit eden bir yaralanmayı hemen tedavi etmek gerekiyor mu? Kapasiteyi değerlendirmeye veya vekili aramaya zaman yoksa, makul bir kişinin o koşullarda isteyeceği bakım yol gösterir. [[K8 C1 s. 280]]</li></ol>
<p>Bu dört durumdan hiçbiri yoksa zorlama veya fiziksel ya da kimyasal kısıtlama ne etik ne de yasaldır. Bu sorgulama, sırf bakımın uygulanması kolaylaşsın diye güç kullanılmasını önler. Kapasitesi bulunmayan bir hastaya karşı da yarar sağlama, zararı önleme ve insan onurunu koruma yükümlülükleri sürer. [[K8 C1 s. 280]]</p>
<p>Çocukta kısıtlama fiziksel zarar verebilir. Yaşanan korku ve öfke ileride sağlık çalışanlarına güvensizliğe ve gerekli bakımdan kaçınmaya yol açabilir. AAP komitesi, hasta çocukta doğru tanı veya tedavi için gerekli olmadıkça kısıtlama kullanılmamasını önerir. Yüksek ateşli ve kulak enfeksiyonu olabilecek bir çocuğun gerekli muayenesi, kaynakta verilen örnektir. [[K8 C1 s. 280]]</p>
<p>Çocuğa uyutulma biçimiyle ilgili seçenek sunmak, hayal gücünden veya hipnotik telkinden yararlanmak denenebilir. Elektif işlemi yeniden planlamak stresi azaltabilir, uygun premedikasyona zaman kazandırabilir ve indüksiyonu güvenli kılabilir. Program ve maliyet baskısı zorlamayı haklı çıkarmaz. Tedavi acilse veya beklemek yarar sağlamayacaksa, hastanın güvenliğini ve saygınlığını koruyarak ilerlenir. [[K8 C1 s. 280]]</p>
<h3>Doğum öncesi ve doğum sırasındaki iki konuşma</h3>
<p>Doğum öncesi konuşmada, “epidural istemiyorum” sözünün anlamını açmak önemlidir. Hasta o andaki tercihini mi bildiriyor, yoksa doğumda kendisi istese bile epidural verilmemesini mi talep ediyor? Yalnız ikinci ifade Ulysses direktifindeki özgül sorunu doğurur. Birimin böyle bir talimat karşısında nasıl davranacağını o aşamada açıklamak, hastanın neye güvenerek plan yaptığını bilmesini sağlar. [[K8 C1 s. 280]]</p>
<p>Doğum sırasındaki konuşmada ise daha önce verilen bilgiye, ilk elden edinilen deneyim eklenmiştir. Anestezist hem güncel isteği hem de hastanın önceki isteğine verdiği anlamı dinler. Yalnız ağrı içinde dile getirildiği için yeni isteği reddetmek, ağrının onam kapasitesi üzerindeki etkisini gösteren çalışmalarla desteklenmez. Önceki talimata uymak veya onu aşmak konusunda kitap koşullara bağlı değerlendirmeye yer verir. [[K8 C1 s. 280]]</p>
<p>Doğumda ortaya çıkan bu tercih çatışmasının ayrı bir mesele olan anne–fetüs çatışmasıyla karıştırılmaması gerekir. Birinde aynı kadının iki farklı zamanda açıkladığı değerler karşılaştırılır. Diğerinde ise kadının tedaviyi reddetmesi ile fetüse sağlanması beklenen yarar arasında gerilim vardır. İkinci tartışmadaki fetal zarar ve maternal risk ölçütleri, epidural isteğinin geçerliliğini ölçen bir test oluşturmaz. [[K8 C1 s. 279–280]]</p>
<p><strong>Beklemenin yararını tartın.</strong> Elektif girişimi ertelemenin gerekçesi yalnız takvimde başka bir yer bulmak değildir. Bekleme süresi, çocuğun korkusuyla başa çıkmasına ve uygun premedikasyon altında daha güvenli indüksiyona olanak veriyorsa bakımın niteliğini değiştirir. Tersine, beklemenin sonucu iyileştirmeyeceği veya hastalığın hemen tedavi gerektirdiği durumda aynı zaman kazanımı beklenemez. Bu ayrım, davranış kontrolü talebine verilecek yanıtı belirler. [[K8 C1 s. 280]]</p>
</section>

<section class="wrap blk ders-sec" id="kl41a-hata">
<h2>Bir hata olduğunda hasta neyi bilmelidir?</h2>
<p class="intro">Hatanın tanımı ile açıklama yükümlülüğünü ayrı değerlendirin. Hata zarara yol açmadan da gerçekleşebilir. Zarar oluşmuşsa hasta, başına ne geldiğini ve önerilen yeni tedavinin nedenini anlayacak bilgiye ihtiyaç duyar. [[K8 C1 s. 280–281]]</p>
<ul>
<li><strong>Hata.</strong> Wu ve arkadaşlarının tanımında ölçüt, davranışın olay anındaki bilgilerle yetkin meslektaşlar tarafından yanlış bulunması ve hasta için zarar potansiyeli taşımasıdır. Yanlış bir eylem kadar yapılması gerekenin atlanması da bu tanıma girer. [[K8 C1 s. 280]]</li>
<li><strong>Zarar.</strong> Beklenmedik komplikasyonlar, kazalar, sistem sorunları ve hatalar zarar doğurabilir. Bir komplikasyonun görülmesi tek başına hatayı kanıtlamaz. Zararın kasıtsız olması da önleme sorumluluğunu kaldırmaz. [[K8 C1 s. 280]]</li>
<li><strong>Sıklık.</strong> Aktarılan çalışmalarda hastane yatışlarının %3–5’inde hata görülmüştür. Hataların %40’tan fazlası önlenebilir görünmüş, %15’ten fazlası ölümle sonuçlanmıştır. İlk yüzde yatışlara, sonraki ikisi hatalara aittir. ABD Tıp Enstitüsünün 1999 raporu soruna kamuoyunun dikkatini çekmiştir. [[K8 C1 s. 280–281]]</li>
</ul>
${sekil('hata', 'Hata ne sıklıkta görülür, kimi etkiler?', 'Noktalar ve çubuklar kitapta aktarılan oranlarla çizildi. Yüzdeler farklı çalışmalardan gelir; paydaları aynı değildir. [[K8 C1 s. 280–281]]')}
<h3>Hastanın sonraki kararını korumak</h3>
<p>Hekim hem olay hakkında uzman bilgisine sahiptir hem de hastanın güvenini taşır. Bu durum, bir komplikasyonun gerçek nedenini gizlemeyi kolaylaştırır. Hasta sonucu kendi davranışına veya ilgisiz bir nedene bağlayabilir. Örneğin komplikasyon için yeni bir tedavi öneriliyorsa, bu tedavinin neden gerektiğini bilmesi bilgilendirilmiş onam açısından önemlidir. [[K8 C1 s. 281]]</p>
<p>Amerikan Tabipler Birliğinin (AMA) kitapta aktarılan etik kuralları, zararın anlaşılması için gerekli olguların paylaşılmasını ister. Kitaba göre asgari bir açıklama standardı da yoktur. Kurallar zarara odaklandığı için, zarar doğurmamış her hata için aynı yükümlülük bu metinden çıkarılamaz. Yine de ramak kala olayın paylaşılması bakımın konuşulmasına ve güvenin güçlenmesine hizmet edebilir. [[K8 C1 s. 281]]</p>
<p>Bazı hukukçular bunu onam ilkesinin devamı olarak görür. Girişimden önce nelerin ters gidebileceğini bilme hakkı olan kişi, gerçekleşen bir sorunu da öğrenebilmelidir. Doğru açıklama, hastanın sonraki bakıma katılımının yanında iş veya ücret kaybı gibi ekonomik zararlara ilişkin adil tazminat alabilmesine de yardımcı olabilir. [[K8 C1 s. 281]]</p>
<h3>Hekim neden açıklamaktan çekinir?</h3>
<p>Bir araştırmada hekimlerin %76’sı hastaya açıklamadığı ciddi bir hatası olduğunu bildirmiştir. Başka bir çalışmada %22’si ölümle sonuçlanan bir hatayı açıklamayacağını söylemiştir. İlki geçmişteki davranış, ikincisi bildirilen tutumdur. Oranlar aynı sorunun iki yanıtı gibi okunmamalıdır. [[K8 C1 s. 281]]</p>
<p>Utanç, saygınlık kaybı veya misilleme korkusu, zor haber verme deneyiminin azlığı ve aileye daha çok acı verme kaygısı açıklamayı güçleştirir. Dava korkusu ve zaman zaman hekimlere verilen hukuki tavsiyeler de susmayı teşvik etmiştir. Açıklama stres yaratabilir, hekimin mesleki sorumluluk sigortası ve çalışma olanakları etkilenebilir. Bu kişisel sonuçlar hastaya karşı yükümlülükle birlikte tartılır. [[K8 C1 s. 281]]</p>
<p>Tam açıklamanın genel olarak davaları artıracağı veya hekime güveni azaltacağı kaygısı aktarılan araştırmalarda doğrulanmamıştır. Açık bilgi alan hastalar daha fazla güven ve memnuniyet bildirmiş, hekim değiştirmeye daha az eğilim göstermiştir. Dava açan hastaların bir bölümü gerçeği öğrenmek ve hekimin olaydan ders çıkardığına, aynı zararın başka hastalarda önlenmesi için çalışıldığına güvenmek istemiştir. [[K8 C1 s. 281]]</p>
<h3>Ciddi olaydan sonra ekip</h3>
<p>Beklenmedik ölüm veya ciddi yaralanma, olayda yer alan kişilerde korku, öfke, suçluluk, utanç, hayal kırıklığı ve kendi becerilerinden kuşku duyma yaratabilir. Hekim ve hemşirelerde etkiler uzun sürebilir. Kitap ciddi olayların ardından madde kullanımı ve intihara varabilen sonuçları da bildirir. [[K8 C1 s. 281]]</p>
<table class="tbl"><thead><tr><th>Anestezist anketinde sorulan konu</th><th>Bildirilen yanıt</th></tr></thead><tbody>
<tr><th>Mesleki deneyim</th><td>Katılanların %84’ü en az bir beklenmedik ölüm veya ciddi yaralanma olayında yer almıştı. Bu oran, her olayda anestezistin hata yaptığı anlamına gelmez. [[K8 C1 s. 281]]</td></tr>
<tr><th>Toparlanma</th><td>%88 toparlanmak için daha uzun süreye gereksinim duyduğunu, %19 hiç tam toparlanamadığını bildirdi. [[K8 C1 s. 281]]</td></tr>
<tr><th>Hasta bakımına dönüş</th><td>%67 ilk dört saatte bakım verme yetisinin etkilendiğini düşündü. İzin verilenlerin oranı %7 idi. Bunlar ayrı soruların yanıtlarıdır. [[K8 C1 s. 281]]</td></tr>
<tr><th>Uzun vadeli sonuçlar</th><td>%12 meslek değişikliği düşündü. %5 baş etmek için alkol veya madde kullandığını bildirdi. Çoğu, kurumdan veya meslektaşlarından gördüğü desteği yetersiz buldu. [[K8 C1 s. 281]]</td></tr>
</tbody></table>
<p>Hekim açısından açıklamanın kendisi de iyileşmeye katkı sağlayabilir. Bazı hekimler konuşmanın ardından rahatladıklarını ve hastanın kendilerini bağışladığını bildirmiştir. Kurum açısından hata ile olası çözümün paylaşılması gelecekte aynı olayın önlenmesini sağlar. Tekrarlanabilecek bir hatanın gizli kalması, henüz o zarara uğramamış hastaları da ilgilendirir. [[K8 C1 s. 281]]</p>
<h3>Başka bir hekimin hatası ve özür</h3>
<p>Tanık olan hekim olayın tüm ayrıntılarını bilmeyebilir. Meslektaşın hasta ile ilişkisine müdahale etme, sevklerin veya performans değerlendirmelerinin etkilenmesi ve hakaret davası kaygısı bildirimi güçleştirebilir. Kitabın aktardığı bazı Kuzey Amerika mahkemeleri tanığa genel bir hukuki bildirim görevi yüklememiştir. Etik değerlendirmede belirleyici olan, hastanın bakımında ne olduğunu anlayabilmesidir. [[K8 C1 s. 281]]</p>
<p>Miller, sessiz kalma dahil gözlenen seçenekleri sıralar. Hekim olaya katılan meslektaşını açıklama yapmaya teşvik edebilir, kurumun risk yönetimi birimine başvurabilir veya hastayla doğrudan konuşabilir. Sessizlik bir davranış olasılığıdır. Hastanın yanlış bir tıbbi geçmişle sonraki kararlarını vermesine yol açıyorsa etik amaçla çatışır. [[K8 C1 s. 281]]</p>
<p>Açıklama hastaya ne olduğunu anlatır. Özür ise hastanın yaşadığı zararı tanıyan ayrı bir iletişim eylemidir. Hekimler bazen özrün ihmal kabulü sayılacağından kaygılanır. Buna karşılık özür çoğu durumda dava riskini azaltıyor görünür ve özür duyulmaması hastaların dava açmak için sık bildirdiği gerekçeler arasındadır. Önemli sayıda davacı, özrün kendilerini dava açmaktan alıkoyacağını söylemiştir. [[K8 C1 s. 281–282]]</p>
<p>Birçok ABD eyaleti çeşitli özür ifadelerinin malpraktis davasında hekim aleyhine kullanılmasını sınırlayan yasalar çıkarmıştır. Bu yasaların hangi ifadeleri kapsadığı ve özrün davaların sıklığı ile sonuçları üzerindeki etkisi birbirinden ayrı sorulardır. Miller, davalar üzerindeki net etki konusunda kesin sonuca varmaz. [[K8 C1 s. 281–282]]</p>
<h3>Üç farklı görüşmenin amacı</h3>
<table class="tbl"><thead><tr><th>Görüşme</th><th>Yanıt bekleyen soru</th></tr></thead><tbody>
<tr><th>Hastayla açıklama</th><td>“Yaşadığım sorun neden oldu ve şimdi bana neden bu tedaviyi öneriyorsunuz?” Hekimin olaydan duyduğu üzüntüyü belirtmesi, komplikasyonun nedenini anlatmanın yerini tutmaz. Hasta, iyileştirici girişimi kabul edip etmeyeceğine karar verirken hem olayı hem de bugün karşı karşıya olduğu seçeneği anlayabilmelidir. [[K8 C1 s. 281–282]]</td></tr>
<tr><th>Meslektaşla görüşme</th><td>“Olay hastaya açıklandı mı, eldeki bilgi ne kadar kesin?” Bir başkasının bakımına ilişkin kuşku ile doğrulanmış bir olayı ayırt etmek önemlidir. Açıklama önerisi veya risk yönetimine başvurma, hastanın bilgi gereksinimini gözden kaybetmeden meslektaşla ilişkinin ve eksik bilginin getirdiği güçlükleri ele alma yollarıdır. [[K8 C1 s. 281]]</td></tr>
<tr><th>Kurum içinde bildirim</th><td>“Aynı yanlışın başka bir hastada tekrarlanmasını ne önleyebilir?” Bir klinisyenin hatasını fark etmesi kurumu kendiliğinden bilgilendirmez. Hatanın, ondan öğrenilenlerin ve olası çözümün başkalarına iletilmesi gerekir. Olay sonrası personelin bakım verme yetisinde hissettiği değişiklik ve kurumdan gördüğü destek de bu güvenlik tartışmasının parçasıdır. [[K8 C1 s. 281]]</td></tr>
</tbody></table>
<p><strong>Anketi klinik kayıttan ayırın.</strong> Bakım verme yetisinin etkilendiğini bildiren anestezistler kendi deneyimlerini anlatmıştır. “İlk dört saat” ifadesi bu öz değerlendirmeye aittir. Kitap dört saatin sonunda herkesin göreve dönebileceğini söylemez. İzin verilenlerin düşük oranı ile duygusal toparlanma için daha uzun süre gerektiğini bildirenlerin yüksek oranı, kurum desteğinin neden ayrıca tartışıldığını gösterir. [[K8 C1 s. 281]]</p>
<p><strong>Hastanın sorusuyla hekimin kaygısını ayırın.</strong> Bir hekimin özrünün mahkemede nasıl değerlendirileceğine ilişkin kaygısı, hastanın kendisine dürüst davranılıp davranılmadığı sorusunu yanıtlamaz. Hastanın açıklama ve özürden beklediği şey kimi zaman geçmiş zararın tanınması, kimi zaman da bundan bir ders çıkarıldığını bilmektir. Bu beklentinin varlığı, tek bir görüşmeyle gelecekteki davanın sonucunu öngörmeyi mümkün kılmaz. [[K8 C1 s. 281–282]]</p>
</section>

<section class="wrap blk ders-sec" id="kl41a-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Etik kuramlar, karar verme kapasitesi, özel testler, kısıtlama ve tıbbi hata açıklaması üzerine 3 adet beşli doğru–yanlış sorusu.</p>
  <div data-viz="mtf" data-q="kl41a-1"></div>
  <div data-viz="mtf" data-q="kl41a-2"></div>
  <div data-viz="mtf" data-q="kl41a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl41a-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Kronik ağrısı nedeniyle düzenli oral opioid ve benzodiazepin kullanan 72 yaşındaki bir hasta elektif diz cerrahisi öncesi şiddetli ağrı yaşamaktadır. Cerrahi ekibin bir üyesi "ilaç aldığı için hastanın rıza kapasitesi yok" diyerek vekilden imza almak istemektedir. Ayrıca hasta rutin preoperatif HIV testini reddetmektedir. Bu durumu etik ve hukuki ilkeler çerçevesinde nasıl yönetirsiniz?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Kapasite ve premedikasyon ayrımı:</strong> Kapasite göreve özgü ve işlevseldir; opioid veya benzodiazepin kullanımı ya da ileri yaş onamı otomatik olarak geçersiz kılmaz. Tersine, şiddetli ağrının tedavi edilmesi hastanın odaklanmasını ve karar verme kapasitesini iyileştirebilir. ${K8('275–276')}</li>
    <li><strong>Dört işlevsel unsurun değerlendirilmesi:</strong> Hastanın (1) bilgiyi anlama, (2) hastalığı ve seçenekleri idrak etme, (3) risk–yarar muhakemesi yapma ve (4) bir seçim bildirme yetisi sınanır; hekimlerin olguların %30–40’ında yaşlı hastaların yaşam uzatıcı tedavi isteklerini hafife aldığı unutulmaz. ${K8('275–276')}</li>
    <li><strong>Açıklama standardı ve onay:</strong> Hem mantıklı kişi hem hastaya özel (subjektif) riskler ile alternatifler (tedavisiz kalma dahil) tartışılır; hasta yetkinse vekile gidilmez, ancak geçici/geri döndürülebilir bir engel varsa elektif cerrahi ertelenebilir. ${K8(276)}</li>
    <li><strong>Preoperatif HIV testi reddi:</strong> Zorunlu HIV testi her zaman daha güvenli anestezi yönetimi sağlamaz, evrensel önlemlerden daha maliyetlidir (yanlış negatiflik bulaş riskini paradoksal artırabilir) ve ciddi sosyal/ekonomik zararlar doğurur; evrensel önlemler esas alınarak hastanın bilgilendirilmiş reddine saygı gösterilir. ${K8('277, 279')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Karar verme kapasitesinin 4 işlevsel unsurunu ve geçici engel durumunda "elektif cerrahiyi ertele + tedavi et" vs "acil durumda vekil / makul kişi" dallanmasını şematize edin. ${K8('276, 280')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> Sınav yöneticisi şu soruları sorabilir: (1) Doğum eyleminde olan ve doğum öncesi "Ulysses direktifi" imzalamış bir hasta şimdi epidural analjezi isterse ne yaparsınız? ${K8(280)} (2) 14 yaşındaki olgun bir çocuğun elektif bir girişime karşı ısrarlı reddi nasıl ele alınır? ${K8('277–278')} (3) Ameliyathanede hastaya zarar veren bir tıbbi hata sonrası açıklama ve özür süreci neden önemlidir? ${K8('281–282')}</div>
</section>

<section class="wrap blk ders-sec" id="kl41a-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Tıp etiğinin dört temel direği özerkliğe saygı, fayda sağlama, zarar vermeme ve adalettir; kaynak dağıtımında faydacı yaklaşım ile birey haklarını koruyan deontoloji sıkça çatışır. ${K8('274–275')}</li>
    <li>Kapasite göreve özgü ve değişkendir (anlama, idrak, muhakeme, seçim kanıtı); premedikasyon, ağrı veya yaş tek başına onamı geçersiz kılmaz ve acil durum yetkin hastanın reddetme hakkını ortadan kaldırmaz. ${K8('275–276')}</li>
    <li>Rutin preop koagülasyon/grafi/EKG sonuçları iyileştirmez; HIV testi bilgilendirilmiş onam gerektirir, gebelik testi isteyen hastaya seçenek olarak sunulur. ${K8('278–279')}</li>
    <li>Doğum yapan kadınlar genel cerrahi hastalarıyla benzer rıza kapasitesine sahiptir; yetkin hastaya istemediği tedavi zorla verilemez, çocukta ise kısıtlamanın tanı veya tedavi için gerekli olup olmadığı değerlendirilir. ${K8('279–280')}</li>
    <li>Zarar veren hataların açıkça paylaşılması özerklik gereğidir ve dava riskini artırdığı gösterilmemiştir; ankete katılan anestezistlerin %67’si olaydan sonraki ilk dört saatte bakım yetisinin etkilendiğini bildirmiş, yalnız %7’sine izin verilmiştir. ${K8('281–282')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="41a"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/40b">← Sakrokoksigeal teratom, CPAM, doğrudan fetal anestezi, açık fetal cerrahi ve EXIT prosedürü</a>
    <a href="#/dersler/klinik/41b">Sonraki: İleri direktifler, vekil karar vericiler, ameliyathanede DNAR yeniden değerlendirmesi, yaşam sonu ve vicdani ret →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl41a-1'] = soru(
    1,
    'Etik kuramlar, karar verme kapasitesi ve bilgilendirilmiş onam hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C1 B8 · Etik ilkeler ve kapasite',
    [
      {
        t: 'Opioid veya benzodiazepin premedikasyonu almış her hastanın bilgilendirilmiş onam verme yetkinliği otomatik olarak ortadan kalkar.',
        d: false,
        n: 'Yanlış. Kapasite işlevsel ve göreve özgüdür; ilaç varlığı onamı otomatik geçersiz kılmaz ve şiddetli ağrıyı tedavi etmek kapasiteyi iyileştirebilir [[K8 C1 s. 276]].'
      },
      {
        t: 'Yetkin karar vermenin dört işlevsel unsuru anlama, idrak (bilginin kendi durumu için anlamını kavrama), muhakeme ve bir seçim yapıldığının kanıtıdır.',
        d: true,
        n: 'Doğru. Miller yetkinlik/kapasite değerlendirmesinde bu dört temel işlevsel unsuru tanımlar [[K8 C1 s. 273, 276]].'
      },
      {
        t: 'Acil bir klinik durum ortaya çıktığında hekim, yetkin bir hastanın tedaviyi reddetme kararını otomatik olarak geçersiz sayabilir.',
        d: false,
        n: 'Yanlış. Yalnızca acil durumun varlığı yetkin bir hastanın tedaviyi kabul etme veya reddetme hakkını geçersiz kılmaz [[K8 C1 s. 276]].'
      },
      {
        t: 'Subjektif açıklama standardı, belirli hastaların meslek veya yaşamlarına özgü riskleri (örneğin opera sanatçısında ses riski) bilme gereksinimini gözetir.',
        d: true,
        n: 'Doğru. Subjektif standart hastanın özel endişe ve ihtiyaçları hekimin dikkatine sunulduğunda bu bilgilerin paylaşılmasını gerektirir [[K8 C1 s. 276]].'
      },
      {
        t: 'Hekim, riskleri öğrenmenin hastayı kaygılandıracağını düşünüyorsa hastaya danışmadan risk görüşmesini atlayabilir.',
        d: false,
        n: 'Yanlış. Çalışmalar risk konuşmasının stresi genelde azalttığını gösterir; hekimin tek taraflı risk gizlemesi etik ve yasal değildir [[K8 C1 s. 276]].'
      }
    ]
  );

  VERI.sorular['kl41a-2'] = soru(
    2,
    'Özel hasta grupları, preoperatif test etiği ve kısıtlama hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C1 B8 · Özel gruplar, testler ve kısıtlama',
    [
      {
        t: 'Zorunlu preoperatif HIV testi, yanlış negatif sonuca güvenildiğinde ameliyathane önlemlerinin gevşetilmesine ve bulaş riskinin artmasına yol açabilir.',
        d: true,
        n: 'Doğru. Yanlış negatif sonuçlar hatalı güvence vererek evrensel önlemlerden sapmaya ve paradoksal bulaş artışına neden olabilir [[K8 C1 s. 279]].'
      },
      {
        t: 'ASA kılavuzları doğurganlık çağındaki tüm kadınlara bilgilendirilmiş onam veya ret almadan zorunlu rutin gebelik testi uygulanmasını önerir.',
        d: false,
        n: 'Yanlış. ASA Preoperatif Test Çalışma Grubu ve Etik Komitesi gebelik testinin zorlanmamasını, seçenek olarak sunulup bilgilendirilmiş rıza veya ret alınmasını önerir [[K8 C1 s. 279]].'
      },
      {
        t: 'Doğum eylemindeki kadınların genel cerrahi hastalarıyla benzer bilgilendirilmiş rıza kapasitesine sahip olduğu ve ağrının onam ayrıntılarını hatırlamayı minimal etkilediği gösterilmiştir.',
        d: true,
        n: 'Doğru. Çalışmalar doğum ağrısının rıza kapasitesi ve sonradan hatırlama üzerindeki etkisinin minimal olduğunu ortaya koymuştur [[K8 C1 s. 279–280]].'
      },
      {
        t: 'Yetkin bir hastanın tıbbi tedaviyi öfkeyle reddetmesi, hastanın yetersiz ilan edilerek kimyasal olarak kısıtlanması için tek başına yeterlidir.',
        d: false,
        n: 'Yanlış. Kızgın davranış ve bakımın reddi yetersizlik kanıtı değildir; yetkin hastayı fiziksel veya kimyasal yöntemle zorlamak etik ve yasa dışıdır [[K8 C1 s. 280]].'
      },
      {
        t: 'Yetişkin bir Yehova şahidi hasta kan transfüzyonunu reddettiğinde hekim bu isteğe uymakla ya da mümkün olduğunda alternatif bir hekim bulmakla yükümlüdür.',
        d: true,
        n: 'Doğru. Yetkin yetişkinin transfüzyon reddi mahkemelerce güçlü biçimde korunur ve uymayan hekim alternatif hekim bulmalıdır [[K8 C1 s. 277]].'
      }
    ]
  );

  VERI.sorular['kl41a-3'] = soru(
    3,
    'Tıbbi hataların açıklanması, ikinci mağdur etkisi ve özür yasaları hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C1 B8 · Tıbbi hata ve özür',
    [
      {
        t: 'Hastaya zarar veren tıbbi bir hatanın tam olarak açıklanması hastaların doktoru değiştirme olasılığını artırır ve hekime güveni azaltır.',
        d: false,
        n: 'Yanlış. Çalışmalar tam açıklamanın doktor değiştirme olasılığını azalttığını, memnuniyeti ve güveni artırdığını göstermiştir [[K8 C1 s. 281]].'
      },
      {
        t: 'Amerikan Tabipler Birliği (AMA) Etik Kuralları zarara yol açan durumların açıklanmasını gerektirirken zarara yol açmayan hatalar için aynı zorunluluğu getirmez.',
        d: true,
        n: 'Doğru. AMA Etik Kuralları "zararları" işaret eder; ancak zararsız/ramak kala olayların açıklanması da güveni güçlendirebilir [[K8 C1 s. 281]].'
      },
      {
        t: 'Anestezist anketlerinde beklenmedik ölüm veya ciddi yaralanma sonrası olaydan sonraki ilk 4 saatte tedavi yetisinin bozulduğunu düşünenlerin neredeyse tamamına kurum tarafından izin verilmiştir.',
        d: false,
        n: 'Yanlış. Ankette %67’si ilk 4 saatte yetisinin tehlikeye girdiğini hissetmesine karşın yalnızca %7’sine izin verilmiştir [[K8 C1 s. 281]].'
      },
      {
        t: 'Malpraktis davası açan hastaların önemli bir bölümü, hekimin hatadan ders çıkardığına ve dürüst davrandığına dair güvence istedikleri için yasal işlem başlatmaktadır.',
        d: true,
        n: 'Doğru. Çalışmalar hastaların dürüstlük ve gelecekteki hastaların aynı zararı görmeyeceğine dair güvence beklentisinin dava nedenlerinden biri olduğunu gösterir [[K8 C1 s. 281]].'
      },
      {
        t: 'Birçok eyalet özrün mahkemede ihmal kanıtı sayılmasını engelleyen "özür yasaları" çıkarmış olsa da bu yasaların dava sıklığı üzerindeki net etkisi hâlâ belirsizdir.',
        d: true,
        n: 'Doğru. Özür dilememe yaygın dava nedeni olsa da özür yasalarının dava sıklığı ve sonuçlarına net etkisi belirsizliğini korumaktadır [[K8 C1 s. 281–282]].'
      }
    ]
  );
})();
