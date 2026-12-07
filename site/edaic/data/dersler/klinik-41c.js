VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl41c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['adlandirma', '2018 PNKB adlandırması'],
    ['risk', 'Risk ve CAM taraması'],
    ['yonetim', 'Önleme ve tedavi'],
    ['mekanizma', 'Mekanizma ve biyobelirteç'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/41c'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 41 · Ders 41c · Miller ek',
    baslik: 'Perioperatif nörokognitif bozukluklar (PNKB/PND 2018 adlandırması), CAM tanısı, koruyucu stratejiler ve biyobelirteçler',
    lede: `2018 uluslararası konsensüsü eski POKD tanımını DSM-5 ve NIA-AA ile uyumlu Perioperatif Nörokognitif Bozukluklar (PNKB) çerçevesiyle değiştirdi; ileri yaş ve önceden var olan bilişsel bozukluk en güçlü risk etkenleridir ve cerrahi kaynaklı nöroinflamasyon en çok destek gören mekanizma hipotezidir. ${K8('1079–1080, 1088')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl41c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl41c-adlandirma">
  <h2>PNKB tanısı: zaman, günlük işlev ve ölçülen değişim</h2>
  <p class="intro">Yaşlı bir hasta ameliyattan sonra “Eskisi kadar iyi düşünemiyorum” dediğinde önce değişimin ne zaman başladığını sorun. Ardından yakınmanın hangi işini etkilediğini ve hangi bilişsel alanda ölçülebildiğini belirleyin. Perioperatif nörokognitif bozukluklar (PNKB), ameliyat çevresinde saptanan farklı bilişsel tabloları kapsayan üst terimdir. ${K8('1079–1080')}</p>
  <h3>Adlandırma neden değişti?</h3>
  <p>Yaşlı hastalar ve yakınları ameliyattan sonra bellekte ve düşünmede değişiklikleri yüz yılı aşkın süredir bildiriyordu. 1990’ların sonunda ISPOCD araştırması bu gözlemleri sistematik testlerle ele aldı. Çalışmalar, anesteziklerin ve cerrahinin erken fizyolojik etkileri geçtikten sonra ölçülebilen gerilemeye postoperatif kognitif disfonksiyon (POKD) adını verdi. ${K8('1079–1081')}</p>
  <p>Araştırmacılar POKD terimini ameliyattan bir gün sonra da 7,5 yıl sonra da kullanabiliyordu. Hastanın bir yakınmasının olması veya eskiden yaptığı işleri artık yapamaması tanı için gerekmiyordu. Dolayısıyla aynı adı kullanan iki çalışma hem farklı bir zaman aralığını hem de farklı ağırlıkta bir değişimi ölçmüş olabilirdi. ${K8('1080–1081')}</p>
  <p>Eski araştırmalarda ameliyat öncesi düşük performans “önceden var olan kognitif bozukluk” (VoKB) olarak kaydedilirdi. Bu bulgu yaş normlarıyla karşılaştırmaya dayanırdı. Oysa hasta ameliyat olmasa da toplumda aynı bozukluğa tanı konabilirdi. Yeni adlandırma ameliyat öncesi bulguya da toplumda kullanılan hafif veya majör nörokognitif bozukluk (NKB) adını verir. ${K8('1080')}</p>
  <p>DSM-5’in hafif ve majör NKB kategorileri, NIA-AA sınıflamasındaki hafif kognitif bozukluk (HKB) ve demansa kabaca karşılık gelir. NIA-AA biyokimyasal ve görüntüleme belirteçlerini de ele alır. Miller bu ayrıntının özellikle araştırma için önemini vurgular. İki sistem de klinik yakınmaya ve kişinin günlük işlerini nasıl yürüttüğüne yer verir. ${K8('1080')}</p>
  <h3>İlk tanı hangi dönemde kondu?</h3>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Zaman</th><th>Kullanılan terim</th><th>Kararı belirleyen bulgu</th></tr></thead><tbody>
    <tr><td>Ameliyat öncesi</td><td>Hafif veya majör NKB</td><td>Normlara göre bozukluk girişimden önce vardır. Düzeyini belirlerken bağımsızlığı değerlendirin. ${K8('1080–1081')}</td></tr>
    <tr><td>Hastanede, ilk hafta içinde veya daha erken taburculuğa kadar</td><td>Postoperatif deliryum (POD)</td><td>Akut ve dalgalanan dikkatsizliğe bilişsel bozulma eşlik eder. DSM-5 ölçütlerini ve diğer olası nedenleri değerlendirin. ${K8('1080')}</td></tr>
    <tr><td>Ameliyat sonrası 1–30. gün</td><td>Gecikmiş nörokognitif derlenme (gNKD)</td><td>Deliryumdan ayrı olarak, iyileşme sürerken saptanan bilişsel gerilemeyi tanımlar. NKB ölçütleri uygulanabilir. ${K8('1080–1081')}</td></tr>
    <tr><td>30. günden sonra ve 12. aydan önce</td><td>Hafif veya majör NKB (postoperatif)</td><td>Ölçütler bu aralıkta ilk kez karşılandığında zaman ilişkisini adında belirtin. ${K8('1080–1081')}</td></tr>
    <tr><td>12. ayda veya daha sonra ilk tanı</td><td>Hafif veya majör NKB</td><td>Yeni tanıya “postoperatif” nitelemesi eklenmez. Önceden konmuş tanının tarihi ayrı değerlendirilir. ${K8('1080–1081')}</td></tr>
  </tbody></table></div>
  <p>Postoperatif nitelemesi zaman ilişkisini bildirir. Başlı başına nedensellik kanıtı taşımaz. Örneğin 65 yaş ve üzerindeki kişilerin yaklaşık %30’u bir yıl içinde cerrahi işlem geçirir. Bu oran, yaşlılarda cerrahinin ne kadar yaygın olduğunu gösterir. POD sıklığı ise deliryumu hangi yöntemle ve ne kadar etkin aradığınıza bağlıdır. ${K8('1080–1081')}</p>
  <p>Hastaneden yeni çıkan kişi henüz olağan yaşamına dönmemiş olabilir. Aile de alışveriş yapma veya para yönetme gibi becerilerdeki küçük kayıpları henüz gözleyememiş olabilir. İlk 30 gün için “gecikmiş derlenme” teriminin seçilmesinde bu belirsizlik önemlidir. Başlangıç performansı çok yüksek bir kişinin anlamlı yakınması, test sonucu hâlâ normal görünse bile klinik bağlamında incelenir. ${K8('1081')}</p>
  <h3>Tanıyı destekleyen üç bilgi</h3>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Bilgi kaynağı</th><th>Görüşmede veya testte aranan</th></tr></thead><tbody>
    <tr><td>Öznel değişim</td><td>Hastanın kendisi, yakını, bakım vereni veya klinisyen önceki işlevle karşılaştırıldığında bir değişiklik bildirebilir. Kimin, hangi değişimi, ne zaman fark ettiğini kaydedin. ${K8('1081')}</td></tr>
    <tr><td>Günlük bağımsızlık</td><td>Temel günlük yaşam aktiviteleri kişisel bakımı kapsar. Alışveriş, araç kullanma ve mali işleri yönetme gibi enstrümantal aktiviteler daha ince kayıpları ortaya çıkarır. Hafif NKB’de bağımsızlık korunur, majör NKB’de geriler. ${K8('1080–1081')}</td></tr>
    <tr><td>Nesnel performans</td><td>En az bir bilişsel alanda, norma veya kontrollere göre 1 ile 2 standart sapma arasındaki düşüş (1 dâhil, 2 hariç) hafif NKB’yi destekler. Majör NKB için eşik 2 standart sapma veya daha fazladır. ${K8('1080–1081')}</td></tr>
  </tbody></table></div>
  <p>İncelenen alanlar karmaşık dikkat, yürütücü işlev, öğrenme ve bellek, dil, algısal-motor işlev ve sosyal biliştir. DSM-5 ve NIA-AA belirli bir test dizisi veya sabit test sayısı zorunlu tutmaz. Seçilecek psikometrik araç, değiştiği düşünülen alanı doğrudan değerlendirmelidir. ${K8('1081')}</p>
  <p>MMSE ve MoCA kısa tarama araçlarıdır. Preoperatif görüşmede daha ayrıntılı değerlendirme gereksinimini gösterebilirler. Toplam puanın değişmemesi, bellekte veya yürütücü işlevde ince bir kaybı dışlamaz. Bir tarama puanını tek başına başlangıç normalliğinin veya ameliyat sonrası tam derlenmenin kanıtı saymak bu nedenle yanıltıcıdır. ${K8('1081')}</p>
  ${sekil('zaman', 'Ameliyat çevresinde bireysel bilişsel seyir', `Şekil 82.1’in nitel modeli. Çizgi kalınlığı o seyri izleme olasılığının kaba göstergesidir. Zaman aralıkları eşit ölçekli değildir ve düşey uzaklık bir test puanına karşılık gelmez. ${K8('1082')}`)}
  <h3>Eğrileri klinik bilgiyle birlikte okumak</h3>
  <p>Şekilde yatay bir çizgi izleyen iki kişiden biri ameliyata normal bilişle, diğeri zaten azalmış işlevle girebilir. Bu iki kişi ameliyat sonrası değişim açısından birbirine benzese de başlangıçta aynı tanıyı paylaşmaları gerekmez. Tek başına ameliyat sonrası puana bakmak bu ayrımı göstermez. Önceki işlevin yakınından öğrenilmesi ve ameliyat öncesi ölçüm bu nedenle farklı bilgiler sağlar. ${K8('1081–1082')}</p>
  <p>Akut düşüşü gösteren eğrinin biçimi de kendi başına bir tanı koydurmaz. Hastanede dalgalanan dikkat bozukluğu bulunan kişide erken sorun deliryum olabilir. Günlük yaşamına dönmeye çalışan bir kişinin sürmekte olan yakınması ise zamanına ve değerlendirme bulgularına göre gecikmiş derlenme çerçevesinde ele alınır. Aynı dönemde ölçülen iki düşük puan, klinik bulgular bilinmeden tek bir gruba alınmamalıdır. ${K8('1080–1082')}</p>
  <p>İlk aylarda toparlayan kişinin daha sonra yeniden gerilemesi, ameliyat öncesindeki aşağı yönlü seyrine dönmesiyle de açıklanabilir. Şekildeki uzun dönem aralığı bir izlem ufkudur. Bir ile beş yıl arasında çizgi üzerinde gösterilen düşüş, o aralıkta ilk kez tanınan bozukluğa otomatik olarak “postoperatif” adı verilmesini gerektirmez. Adlandırmayı ilk tanının zamanı belirler. ${K8('1081–1082')}</p>
  <h3>Aynı test puanları neden farklı sonuç verir?</h3>
  <p>Tek bir başlangıç ölçümüyle yapılan karşılaştırma üç varsayım taşır. Kısa taraması olağan bulunan kişinin başlangıç bilişi normal kabul edilir. O tek ölçümün kararlı bir düzeyi temsil ettiği varsayılır. Son olarak, girişim yapılmasa tekrar testte aynı puanın alınacağı düşünülür. İç ve dış etkenler son varsayımı, önceden var olan bilişsel gerileme ilk ikisini bozabilir. ${K8('1081')}</p>
  <p>Eski POKD araştırmalarının bir bölümünde sekiz ila on testten en az ikisinde kontrollere göre 1,96 standart sapma düşüş aranırdı. Eski VoKB ölçütü ise başlangıçta en az iki testte normdan en az iki standart sapma aşağıda olmaktı. Yeni sınıflamada tek bir alandaki bozulma yeterli olabilir. Ancak kişinin bu bozulmayı günlük yaşamda nasıl deneyimlediği de değerlendirilir. ${K8('1080–1082')}</p>
  <p>Test sayısı arttıkça tek kişide eşik altına inen iki sonuç bulma olasılığı değişir. Kaynaktaki örnekte ölçüt iki testte iki standart sapma gerilemedir. Diziyi sekiz testten ona çıkarmak bu ölçütü karşılama olasılığını iki katına çıkararak 0,10’a ulaştırır. Farklı dizilerle elde edilen sıklıkları karşılaştırırken bu etkiyi hesaba katmak gerekir. ${K8('1082')}</p>
  <p>Bir çalışmada aynı sonuçlar üç yolla değerlendirildi. Bir standart sapma kuralıyla katılımcıların %10,5’i, %20 değişim kuralıyla %31’i, güvenilir değişim endeksiyle (GDE) %7,7’si POKD ölçütünü karşıladı. Hasta grubu ve test sonuçları sabitti. Değişen, hangi puan farkının anlamlı gerileme kabul edildiğiydi. ${K8('1081–1082')}</p>
  <p>GDE, benzer süreyle izlenen kontrol grubunun puanlarındaki değişimi kullanır. Böylece kişinin ikinci testte sırf görevi tanıdığı veya aradan zaman geçtiği için gösterdiği değişim hesaba katılabilir. GDE’nin kontrol veya normatif veriyle ilişkilendirilebilmesi, DSM-5’in karşılaştırma yaklaşımıyla uyumludur. Sonucun güvenilirliği karşılaştırma grubunun ne kadar iyi eşleştiğine bağlıdır. ${K8('1081–1082')}</p>
  <p>Çok sayıda testte ayrı ayrı eşik aramak yerine bileşik z puanı da hesaplanabilir. Bu yaklaşım, birkaç testteki küçük düşüşleri veya tek testteki çok büyük bir düşüşü fark etmeyi kolaylaştırabilir. Bilgisayarlı diziler daha kısa, uygulanması kolay ve standart olabilir. Dil ve kültür farklarını azaltma potansiyelleri vardır. Miller’ın incelediği dönemde PNKB araştırmalarındaki doğrulama verileri sınırlıydı. ${K8('1082')}</p>
  <p>Bireysel analiz “bu kişi geriledi mi?” sorusunu sorar. Grup analizi çoğu zaman önceden seçilmiş sürekli bir ölçütün ortalamasını karşılaştırır. Ağrısı hafifleyen ve hareketliliği artan hastaların puanları düzelebilir. Bu iyileşme, aynı grupta belirgin kayıp yaşayan az sayıdaki kişinin değişimini ortalamada örtebilir. Klinik açıdan en çok izlem gerektiren kişi bu grupta olabilir. ${K8('1082')}</p>
  <p>Seri ölçümler kişinin eğilimini gösterir, fakat tavan veya taban etkisi değişimin görünmesini sınırlayabilir. Öğrenme etkisi 2,5 yıl sonra bile saptanabilmiştir. Yaş, cinsiyet, eğitim, kültür, dil, eşlik eden hastalıklar ve başlangıç bilişi performansı etkileyebilir. Test günü yaşanan anksiyete, ağrı ve kullanılan ilaçlar da yorumda dikkate alınır. ${K8('1082')}</p>
  <p>Aynı beceriyi sınayan paralel test biçimleri tekrarın etkisini azaltmaya yardımcı olur. Kontrol grubunun yaşının benzemesi tek başına yeterli olmayabilir. Cerrahinin etkisini ayırmak için eşlik eden hastalıkların ve mümkün olduğunca ameliyat gereksiniminin de benzemesi istenir. Aksi halde gözlenen farkın bir bölümü hastaların baştan farklı olmasına bağlı olabilir. ${K8('1082')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41c-risk">
  <h2>Risk değerlendirmesi, onam ve CAM</h2>
  <p class="intro">Yaşlı bir hastada başlangıç bilişini ameliyat öncesinde kaydetmek iki karara yardım eder. Önceden var olan kaybı fark edebilir ve yeni bir değişikliği sonradan karşılaştırabilirsiniz. İleri yaş ve önceden var olan bilişsel bozukluk en tutarlı risk etkenleridir. Yaşlanan beynin genel özellikleri için <a href="#/dersler/klinik/20b">geriatrik anestezi dersine</a> bakın. ${K8('1079, 1082–1083')}</p>
  <p>Cerrahi işlemin türü, işleme eşlik eden komplikasyonlar ve hastanın duyarlılığı birlikte önem taşır. Aynı girişimin bütün hastalarda aynı bilişsel sonucu doğurması beklenmez. Daha önce deliryum geçirmiş olmak, kırılganlık, psikotrop ilaç kullanımı, ASA fiziksel durumu, kullanılan ilaç sayısı, günlük işlevde bozulma ve sigara kullanımı araştırmalarda bildirilen diğer etkenlerdir. ${K8('1082–1083')}</p>
  <p>Yaş ve geçmişte deliryum geçirmiş olmak değiştirilemez. Buna karşılık depresyon, işlev kaybı ve ilaç yükünü ameliyat öncesinde belirlemek bakım planını etkileyebilir. Değiştirilebilir etkenlerin araştırılması, multidisipliner değerlendirme ve rehabilitasyon bu ayrım üzerine kuruludur. Bir risk etkeniyle istatistiksel ilişki bulunması, o etkeni düzeltmenin sonucu mutlaka değiştireceğini göstermez. ${K8('1082–1083')}</p>
  <p>Apolipoprotein E ε4 genotipi, incelenen çalışmalarda POD gelişimiyle ilişkili bulunmamıştır. Gecikmiş derlenme veya daha geç postoperatif NKB için çalışmalar aynı yönde sonuç vermemiştir. Deliryum, erken derlenme ve geç bozukluk için elde edilen genetik sonuçları tek bir risk tahmini olarak kullanmak bu ayrımı kaybettirir. ${K8('1082–1083')}</p>
  <h3>Yaşlı hastanın ameliyat öncesi görüşmesi</h3>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Değerlendirme alanı</th><th>Görüşmenin bakıma katkısı</th></tr></thead><tbody>
    <tr><td>Biliş</td><td>Hastanın planlanan girişimi, anesteziyi ve olası sonuçlarını nasıl anladığını değerlendirin. Önceden fark edilmemiş HKB hem anlama güçlüğüne hem de ameliyat sonrası bilişsel sorunlara yatkınlık oluşturabilir. ${K8('1083')}</td></tr>
    <tr><td>Depresyon</td><td>Depresyonun varlığını özellikle araştırın. Bilişsel sorunlarla birlikte saptanması, ameliyat öncesi ruh sağlığı değerlendirmesini düşünmek için bir gerekçedir. ${K8('1083')}</td></tr>
    <tr><td>İşlev</td><td>Günlük işlerini sürdürebilmesini ve hangi işlerde yardıma gereksinim duyduğunu değerlendirin. Sonraki değişimi yorumlarken bu bilgi başlangıç düzeyini gösterir. ${K8('1083')}</td></tr>
    <tr><td>Kırılganlık</td><td>Kırılganlığı başlangıç değerlendirmesine katın. Birinci basamak hekimi veya geriatristle optimizasyon ve rehabilitasyon olanaklarını gözden geçirin. ${K8('1083')}</td></tr>
    <tr><td>İlaçlar</td><td>Reçeteli ilaçlarla birlikte reçetesiz kullanılanları da sorun. Psikotrop ilaçları ve yaşlılarda sakıncalı olabilen ilaçları belirlemek ameliyat sonrası ilaç incelemesine de zemin hazırlar. ${K8('1083–1084')}</td></tr>
  </tbody></table></div>
  <p>Amerikan Cerrahlar Koleji ve Amerikan Geriatri Derneği bu alanları birlikte değerlendirmeyi önerir. Yüksek risk saptanırsa hasta ve yakını beklenebilecek sorunları önceden konuşabilir. Ekip de danışmanlık, rehabilitasyon ve izlem kaynaklarını en fazla gereksinimi olanlara ayırabilir. Başvuru yeri ihtiyaca göre birinci basamak, geriatri veya ruh sağlığı olabilir. ${K8('1083')}</p>
  <p>Toplumdaki yaşlıların %70’e varan bir bölümünde çeşitli derecelerde bilişsel bozukluk bulunabilir. Elektif cerrahi için başvuranlarda sıklık daha düşük görünür. Bu nedenle toplum oranı, ameliyat olacak bir bireyin POD olasılığı olarak aktarılmamalıdır. Görüşmenin amacı hastanın kendi başlangıç işlevini, anlama kapasitesini ve bakım gereksinimini ortaya koymaktır. ${K8('1083')}</p>
  <p>PNKB, yaşlılarda sık bir perioperatif komplikasyon olduğu halde onam görüşmelerinde seyrek ele alınır. Hastayı risk konuşmasına doğrudan katın. Planlanan girişimi ve bilişsel değişiklik olasılığını anlayabildiğini değerlendirin. Yararlı olabilecek bir ameliyattan vazgeçmenin de risk taşıdığını görüşmeye katın. Onamın genel çerçevesi için <a href="#/dersler/klinik/27a">ilgili derse</a> bakın. ${K8('1079, 1083')}</p>
  <h3>Yatak başında yeni değişikliği tanımak</h3>
  <p>Ameliyat öncesi risk taramasıyla postoperatif deliryum taraması farklı soruları yanıtlar. İlkinde hastanın yatkınlığı ve başlangıç işlevi değerlendirilir. İkincisinde akut bir değişim ve dalgalanma aranır. Konfüzyon Değerlendirme Metodu (CAM, Türkçe kısaltmasıyla KDM) bu ikinci değerlendirmeyi dört bulgu üzerinden yapılandırır. ${K8('1080–1081')}</p>
  ${sekil('cam', 'CAM bulguları hangi yolda pozitif sonuç verir?', `Kutu 82.1’in karar yolu. Bir bulgu birleşimi seçin; imleç eşkenar dörtgenlerdeki kararları izler. Soldaki seyir izi şematiktir. ${K8('1081')}`)}
  <p>A ve B, birlikte gerekli olan akut başlangıç ve dalgalı seyir ile dikkatsizliktir. C ve D ise dağınık düşünce ile değişmiş bilinç düzeyidir. Son iki bulgudan biri yeterlidir. Örneğin düşünce akışı dağınık görünmese bile bilinç düzeyi değişmişse son koşul karşılanabilir. Bu yorumun geçerli olması için ilk iki koşulun ikisi de bulunmalıdır. ${K8('1081, 1084')}</p>
  <p>Sessiz veya az etkileşim kuran hastada ajitasyon beklemek hipoaktif deliryumu gözden kaçırır. Yapılandırılmış bir araçla POD aranmazsa hem olguların bir kısmı saptanamaz hem de önleme girişimlerinin başarılı olup olmadığı değerlendirilemez. Pozitif taramadan sonra tedavi edilebilir nedenlerin araştırılması gerekir. ${K8('1084')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41c-yonetim">
  <h2>Deliryum riskini azaltmak ve yeni deliryumu değerlendirmek</h2>
  <p class="intro">Ameliyat sırasında beyin işlevini etkileyen kararları ayrı ayrı değerlendirin. Uygulanan anestezi tekniği, sedasyon altında beynin ne kadar baskılandığı ve bu durumun süresi aynı şeyi ölçmez. Deliryumu önlediği düşünülen bir girişimi incelerken çalışmanın gerçekten POD’yi mi, yoksa daha geç dönemdeki test performansını mı ölçtüğüne bakın. ${K8('1083–1084')}</p>
  <h3>Koruyucu bir çalışmayı okurken</h3>
  <p>Önce karşılaştırma gruplarının gerçekte hangi bakımı aldığını belirleyin. Rejyonal anestezi grubunda derin sedasyon uygulanmışsa, yalnız tekniğin adını bilmek iki grubun beynin baskılanması yönünden farklı olduğunu göstermeye yetmez. İkinci soru, gerçek sonlanımın ne olduğudur. Kurtarma analjezisi gereksiniminin azalması, hastada CAM ile belirlenen deliryumun da azaldığını göstermez. ${K8('1083–1084')}</p>
  <p>Beyin monitörizasyonunda gözlem ile müdahaleyi ayırmak özellikle önemlidir. Serebral oksijen satürasyonu düşük olan hastalarda daha çok deliryum görüldüğünü bildiren çalışma, düşük değerin bir risk göstergesi olabileceğini düşündürür. Aynı gözlem, monitör değerini yükseltmeye yönelik bir müdahalenin hastanın bilişsel sonucunu düzelttiğini sınamaz. Bu ikinci soruya yanıt için uygulanan tedavinin ve sonlanımın birlikte değerlendirilmesi gerekir. ${K8('1084')}</p>
  <h3>Teknik, sedatif ve beyin monitörizasyonu</h3>
  <p>Genel anestezinin hedefi santral sinir sistemi olduğu için rejyonal tekniğin bilişi daha iyi koruyabileceği düşünülmüştür. Ancak çoğu karşılaştırmada genel ve rejyonal anesteziden sonra POD veya POKD bakımından fark gösterilememiştir. Bir açıklama, rejyonal tekniğe eşlik eden sedasyonun işlenmiş EEG’de bazen genel anesteziye benzer bir derinliğe ulaşmasıdır. ${K8('1083')}</p>
  <p>Sedasyonun sınırlandığı veya derinliğinin rastgele belirlendiği az sayıdaki rejyonal anestezi çalışmasında da fark küçüktür. Bu sonuçlar, önceden var olan beyin duyarlılığıyla cerrahi yanıtın birlikte rol oynayabileceği hipotezini destekler. Veriler, rejyonal tekniğin seçilmesinin tek başına ameliyat sonrası bilişsel koruma sağlayacağını söylemek için yeterli değildir. ${K8('1083')}</p>
  <p>Yoğun bakımda sedasyon için deksmedetomidin alanlar, benzodiazepin veya propofol alanlarla karşılaştırıldığında daha az deliryum göstermiştir. Bu gözlem ilacın yaşlılarda rejyonal ya da genel anesteziye eklenerek incelenmesine yol açmıştır. Kardiyak ve kardiyak dışı cerrahiyi kapsayan çalışmaların çoğunda perioperatif deksmedetomidin, propofole göre daha düşük PNKB sıklığıyla ilişkili bulunmuştur. ${K8('1083')}</p>
  <p>Bu ilişkinin ilaca özgü bir etkiden mi, beynin daha az veya daha kısa süre baskılanmasından mı kaynaklandığı açıklığa kavuşmamıştır. Deksmedetomidinin analjezik etkisiyle opioid gereksinimini azaltması da olası açıklamalardan biridir. Aynı reseptör ailesinde etkili klonidin için yaşlı cerrahi hastada POD azalmasına ilişkin kanıt azdır. Bir ilaç için gözlenen sonucu bütün sınıfa genişletmek doğru olmaz. ${K8('1083–1084')}</p>
  <p>Ketamin ameliyat sonrası ağrıyı ve opioid gereksinimini azaltmak amacıyla kullanılabilir. İncelenen çalışmaların çoğunda intraoperatif ketamin POD sıklığını düşürmemiştir. Bazılarında risk artışı olabileceği ileri sürülmüş, en az birinde halüsinasyonlar ve kâbuslarla ilişki bildirilmiştir. Bu nedenle opioid tasarrufu, aynı hastada deliryumun da önlendiği anlamına gelmez. ${K8('1083–1084')}</p>
  <p>İşlenmiş EEG ile anesteziyi yönlendirmek POD riskini ve daha sınırlı kanıtla diğer bilişsel bozuklukları azaltabilir. Burada iki farklı açıklama vardır. Biri uygulanan anestezik miktarının, diğeri beynin baskılanma örüntüsünün önemli olmasıdır. Dozla PNKB arasında kuvvetli bir ilişki gösterilememesi, EEG’de baskılanma dönemleri arasına aktivite patlamalarının girdiği burst supresyonuna dikkat çekmiştir. ${K8('1084')}</p>
  <p>EEG izlemenin çoğu girişimde düşük risk taşıması, bazı yazarların yaşlı hastalarda EEG rehberli yönetimi önermesine yol açmıştır. Miller bu yaklaşımı olasılık ve kanıt düzeyiyle aktarır. Bölüm, tek bir sayısal derinlik hedefi veya belirli bir anestezik dozunun bütün hastalarda bilişsel koruma sağlayacağı yönünde bir eşik vermez. ${K8('1084')}</p>
  <p>Serebral oksimetri için iki ayrı soru vardır. Oksijen satürasyonu daha yüksek hastalarda POD daha az görülebilir. Ancak bölgesel serebral desatürasyonu müdahaleyle düzeltmenin POD’yi azalttığı gösterilmemiştir. Oksimetriyi destekleyen bulgular POKD için nispeten daha fazladır ve çalışmaların çoğu kalp cerrahisindedir. Bu verilerden rutin cerrahi için bir öneri çıkarmak güçtür. ${K8('1084')}</p>
  <p>Hastaların daha yüksek veya daha düşük kan basıncı hedeflerine rastgele atandığı erken çalışmalarda bilişsel sonuçlar farklı bulunmamıştır. Gözlemsel çalışmalarda ise hipotansiyon, hipertansiyon, basınç değişkenliği, vazopresör kullanımı ve ameliyat sonrası hipertansiyonla PNKB arasında ilişkiler bildirilmiştir. Bu iki çalışma türü farklı soruları yanıtlar. Vazopresör verilmiş olması tek başına ilacın bilişsel hasar yaptığını göstermez. ${K8('1084')}</p>
  <p>Yaşlı hasta için evrensel bir optimal basınç hedefi belirlenmemiştir. Miller’ın desteklediği pratik yaklaşım, belirgin değişkenlik olmadan normal basınçları korumaktır. ${K8('1084')} Ameliyat süresi, anestezi yönetimi, hipotansiyon veya hipoksemi ile bulunan ilişkiler de başlangıç yaşı ve önceden var olan bilişsel bozukluk kadar tutarlı değildir. Bu sınırlılık mekanizma çalışmalarının yorumunda da önemlidir. [[K8 C2 s. 1085]]</p>
  <h3>Ağrı giderildiğinde deliryum da azalır mı?</h3>
  <p>Hem ameliyat sonrası ağrı hem de opioid kullanımı POD gelişimiyle ilişkilidir. Bu nedenle yalnız opioid dozuna bakmak, yaşlı hastanın analjezisinin bilişsel sonucunu değerlendirmek için yetersizdir. Multimodal çalışmada ağrı şiddeti, opioid tüketimi ve yapılandırılmış deliryum değerlendirmesi ayrı sonuçlar olarak okunmalıdır. Genel ameliyat sonrası ağrı bakımı için <a href="#/dersler/klinik/28b">derlenme dersi</a> kullanılabilir. ${K8('1084')}</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Girişim</th><th>Çalışmada görülen sonuç ve sınırı</th></tr></thead><tbody>
    <tr><td>Rejyonal analjezi</td><td>Opioid tüketimi azalabilir. POD gelişimini önleyip önlemediği açıklığa kavuşmamıştır. Rejyonal analjezinin bu sonucu, anestezi tekniği karşılaştırmalarından ayrı ele alınır. ${K8('1084')}</td></tr>
    <tr><td>Gabapentin</td><td>İlk bulgular daha az POD olabileceğini düşündürmüştür. Sonraki çalışmalarda opioid kullanımı azalsa bile POD azalmamış, solunumsal yan etkilerin artabileceği görülmüştür. ${K8('1084')}</td></tr>
    <tr><td>Parasetamol</td><td>Ameliyat sonrası opioid kullanımının azalmasıyla ilişki bildirilmiştir. Aynı çalışmalarda POD sıklığında azalma gösterilmemiştir. ${K8('1084')}</td></tr>
    <tr><td>COX-2 inhibitörleri</td><td>Alt ekstremite eklem replasmanı geçiren 60 yaşından büyük hastalarda ağrı şiddeti, opioid tüketimi ve POD azalmıştır. Çalışmanın yaş ve girişim sınırları korunmalıdır. Multimodal yaklaşım maliyeti artırabilir. ${K8('1084')}</td></tr>
    <tr><td>Parekoksib</td><td>Yaşlılarda bildirilen ayrı araştırmalarda ağrı ve proinflamatuvar sitokinlerle birlikte gNKD de azalmıştır. Bu sonuç, erken deliryumu ölçen eklem replasmanı çalışmasından farklı bir sonlanımı anlatır. ${K8('1090')}</td></tr>
  </tbody></table></div>
  <h3>Yatak başında koruyucu bakım</h3>
  <p>Uykuyu ve beslenmeyi destekleyin, hastanın harekete geçmesini kolaylaştırın ve tanıdığı kişilerle temasını erken sağlayın. Yaşlı hasta çevresini tanımak için kendi gözlüğüne ve işitme cihazına gereksinim duyabilir. Cerrahiden önce bunları kullanan hastanın ameliyat sonrası erişimini sağlamak, yönelim desteğinin somut bir parçasıdır. ${K8('1084')}</p>
  <p>İdrar yolu enfeksiyonu riskini azaltmak için gereksiz Foley kateterini çıkarın, bağırsakların olağan çalışmasını destekleyin ve Beers ölçütlerinde sakıncalı görülen ilaçları gözden geçirin. Bu önlemler bir bakım paketi olarak uygulanır. Sonucu değerlendirirken ajitasyon görülmemesini başarı saymak yerine CAM gibi doğrulanmış bir araçla deliryumu arayın. ${K8('1084')}</p>
  ${sekil('onlem', 'Hastanın çevresine yeniden yönelmesi', `Gözlük ve işitme cihazı duyusal erişimi, saat ise zaman yönelimini destekler. ${K8('1084')}`)}
  <h3>Deliryum saptanırsa</h3>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Klinik karar</th><th>Araştırılacak veya düzeltilecek durum</th></tr></thead><tbody>
    <tr><td>Solunum ve enfeksiyon</td><td>Fark edilmemiş hipoksi, pnömoni ve idrar yolu enfeksiyonu deliryumla kendini gösterebilir. Davranış değişikliğini yalnız ameliyatın beklenen etkisine bağlamadan altta yatan nedeni araştırın. ${K8('1084')}</td></tr>
    <tr><td>Metabolizma ve dolaşım</td><td>Elektrolit bozukluğu, hipoglisemi, akut böbrek yetersizliği ve disritmi olasılığını değerlendirin. Tanınan fizyolojik sorunun tedavisi davranışı baskılamaktan önce gelir. ${K8('1084')}</td></tr>
    <tr><td>Mesane, bağırsak ve ilaçlar</td><td>İdrar retansiyonu ve dışkı birikimini araştırın. İlaç kaydını yeni belirtilerle birlikte inceleyin. Deliryumla ilişkili olabilecek ilacı mümkünse kesin. ${K8('1084')}</td></tr>
    <tr><td>Çevresel destek</td><td>Sakin bir ortam sağlayın. Saat, takvim, tanıdık eşyalar ve aile desteğiyle hastanın yeniden yönelmesine yardım edin. Fiziksel kısıtlayıcıları kaldırmayı değerlendirin. ${K8('1084')}</td></tr>
    <tr><td>Güvenlik</td><td>İlaçlar deliryumun görünümünü maskeleyebilir. Farmakolojik girişimi kendine veya başkasına tehdit oluşturan hastaya saklayın. Kullanıldığında deksmedetomidin veya haloperidole düşükten başlanır ve yavaş artırılır. ${K8('1084')}</td></tr>
    <tr><td>İzlem</td><td>PNKB veya POD sonraki bilişsel gerilemenin habercisi olabilir. PNKB’nin herhangi bir biçimi gelişen hastayı birinci basamak hekimine, geriatriye veya ruh sağlığı uzmanına yönlendirerek izlem sürekliliği sağlayın. ${K8('1085')}</td></tr>
  </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl41c-mekanizma">
  <h2>Hassas beyin, cerrahi inflamasyon ve biyobelirteçler</h2>
  <p class="intro">İleri yaş ve başlangıçta bilişsel bozukluk klinikte tutarlı risk etkenleridir. Bu gözlem, bir hastanın neden gerilediğini tek başına açıklamaz. Miller’da en çok destek gören hipotez, cerrahiye verilen inflamatuvar yanıtın zaten hassas bir beyinde sinaps işlevini değiştirmesidir. Amiloid, tau, hücre içi kalsiyum ve bağışıklık yanıtı aynı kişide birlikte rol oynayabilir. ${K8('1079, 1085, 1090')}</p>
  <h3>Deneysel bulgudan klinik soruya</h3>
  <p>Hücre deneyinin avantajı, tek bir ajanın belirli bir moleküler basamağa etkisini ayırabilmesidir. Örneğin peptit üretimini artırmak ile var olan peptidin kümelenmesini hızlandırmak ayrı ayrı sınanabilir. Canlı hayvanda aynı ajanla plak artışı gözlenmesi bu basamağı destekler. Plak artışıyla birlikte öğrenme kaybı gösterilemezse, deney bilişsel sonuç için aynı gücü taşımaz. ${K8('1085–1087')}</p>
  <p>Bir başka ayrım, ölçüm yapılan bölmedir. Kanda cerrahi alanın da katkısı olabilecek bir hasar belirtecinin yükselmesi, BOS’ta santral hücre stresiyle ilişkili bir belirtecin yükselmesi ve beyinde glial PET sinyalinin değişmesi farklı gözlemlerdir. Birini diğerinin yerine kullanabilmek için örneklerin aynı süreçle nasıl ilişkili olduğunu ve bu ilişkinin zamanla değişip değişmediğini bilmek gerekir. ${K8('1085, 1087–1089')}</p>
  <p>Risk ve seyir soruları için gerekli karşılaştırmalar da farklıdır. Ameliyata düşük BOS Aβ düzeyiyle giren kişide ileride bilişsel bozukluk görülmesi başlangıçtaki yatkınlığa işaret edebilir. Bu tek örnek, cerrahinin beyinde yeni amiloid birikimine neden olup olmadığını göstermez. Bu soruda ameliyat öncesi ve sonrası ölçümlerle, uygun ameliyatsız kontrollerde aynı sürede oluşan değişim önem kazanır. ${K8('1085–1087')}</p>
  <h3>Bir belirteçten hangi bilgi beklenir?</h3>
  <p>Ameliyattan önce alınan örnek kişinin altta yatan yatkınlığını gösterebilir. Böyle bir risk belirtecinin cerrahinin başlattığı yolakta doğrudan yer alması gerekmez. Ameliyat öncesi ve sonrasında seri ölçülen belirteç ise yeni hasarın veya devam eden bir sürecin seyrini gösterebilir. Bazı belirteçler her iki amaç için incelenir. ${K8('1085')}</p>
  <p>Bir belirteci değerlendirirken örnek zamanını, hangi dokuyu temsil ettiğini ve hangi klinik sonuçla karşılaştırıldığını sorun. Bir molekülün ameliyattan sonra değişmesi, sonraki bilişsel işlevi öngördüğünü kanıtlamaz. Miller’ın aktardığı dönemde klinik risk sınıflaması veya izlem için onaylanmış bir görüntüleme ya da biyosıvı belirteci bulunmuyordu. Klinik bilişsel değerlendirme bu nedenle merkezi yerini korur. ${K8('1079, 1085')}</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Yol ve deneysel anestezik etkisi</th><th>Biyosıvı ve amaç</th><th>Görüntüleme</th></tr></thead><tbody>
    <tr><td>Amiloid birikimi: halotan > izofluran > desfluran > propofol</td><td>Plazma veya BOS’ta Aβ₁₋₄₂ ve Aβ₁₋₄₀ risk sınıflaması için incelenir.</td><td>Amiloid bağlayan ligandlarla PET, örneğin ¹⁸F-florbetapir. ${K8('1085')}</td></tr>
    <tr><td>Tau patolojisi: izofluran > propofol</td><td>Plazma veya BOS’ta toplam tau ve fosfo-tau hem risk hem seyir amacıyla araştırılır.</td><td>Tauya bağlanan PET ligandlarından biri ¹⁸F-AV1451’dir. ${K8('1085')}</td></tr>
    <tr><td>Apoptoz, nekroz ve lizis: izofluran > propofol</td><td>S100B, nörofilament hafif zincir (NFL) ve nörona özgü enolaz (NSE) seyir belirteçleridir. Toplam tau risk veya seyir için incelenebilir.</td><td>Yapısal MR’da doku kalınlığı kaybı veya ventrikül genişlemesi aranabilir. ${K8('1085')}</td></tr>
    <tr><td>Kalsiyum düzensizliği: izofluran > sevofluran = desfluran > propofol</td><td>Bu yol için tabloda biyosıvı belirteci tanımlanmamıştır.</td><td>Doğrudan izleyen bir görüntüleme yöntemi verilmemiştir. ${K8('1085')}</td></tr>
    <tr><td>Nöroinflamasyon: sevofluran ve izofluranın etkisi değişken, propofolle azalma bildirilmiş</td><td>Plazma, BOS veya idrarda incelenen adaylar arasında sitokinler, kemokinler ve CRP (risk veya seyir) ile prostanoidler ve resolvinler (seyir) vardır.</td><td>Aktive gliaya yönelik PET ligandlarından biri ¹¹C-PBR28’dir. ${K8('1085')}</td></tr>
  </tbody></table></div>
  <h3>Beyindeki patoloji ile gözlenen biliş arasındaki zaman farkı</h3>
  <p>Alzheimer hastalığı ile PNKB arasında hem yakınma hem risk profili bakımından benzerlikler vardır. Bu benzerlik amiloid ve tau yollarının araştırılmasına yol açmıştır. Bir hastada ameliyattan önce normal görünen biliş, önemli miktarda altta yatan patolojiyle bir arada bulunabilir. Klinik belirtinin ortaya çıktığı tarihi patolojinin başlangıcı saymak bu uzun sessiz dönemi gözden kaçırır. ${K8('1085–1086')}</p>
  ${sekil('belirtec', 'Amiloid, tau ve biliş aynı anda mı değişir?', `Şekil 82.2’deki varsayımsal model. Düşey eksen belirtecin anormalliğidir. Tüm eğrilerin üst sınırda buluşması eşit konsantrasyon anlamına gelmez. Gri bant, bilişsel bozukluğun yüksek riskten düşük riske uzanan aralığıdır. Kaydırıcı ameliyat anını evreler boyunca taşır. ${K8('1086')}`)}
  <p>Modelde BOS Aβ₄₂ anormalliği ve amiloid PET’te birikim erken belirir. BOS tau değişikliği bunları izler. Yapısal MR ve FDG PET nörodejenerasyona ilişkin bilgi verir. Bilişsel işlevin bozulması daha sonra belirginleşebilir. Bu sıralama için yatay eksen on yıllar mertebesindedir. Bireyler arasındaki değişkenlik nedeniyle sabit bir evre süresi okunamaz. ${K8('1086')}</p>
  <p>Düşey eksenin anlamı özellikle BOS amiloidini yorumlarken önemlidir. BOS’taki peptit miktarı azalırken anormalliğin derecesi artabilir. Diğer yandan plaklara bağlanan PET ligandının sinyali yükselebilir. İkisi birden modelde yukarı yönlü çizilir. Bu, iki yöntemin aynı örneği veya peptidin aynı havuzunu ölçtüğü anlamına gelmez. ${K8('1086')}</p>
  <h3>Amiloid: kültürden insan çalışmalarına</h3>
  <p>Aβ, hücre zarındaki amiloid prekürsör proteininin (APP) parçalanmasıyla ortaya çıkar. Alzheimer plakları birikmiş peptit içerir. Daha kararsız ve çözünür küçük kümelerin, yaklaşık on iki alt birimli oligomerlerin, nörotoksisite açısından daha önemli olabileceği düşünülür. Plakta tutulan form görece daha az toksik olabilir. Belirti vermeden uzun süre önce oluşan oligomerlerin bir bölümü temizlenir. ${K8('1085')}</p>
  <p>Oligomerin hücreyi nasıl zedelediği kesin değildir. Önerilen açıklamalardan biri hem sulu hem yağlı ortamla etkileşebilen peptidin hücre zarına girerek bütünlüğünü bozmasıdır. Plakta birikme, temizlenme ve çözünür oligomer miktarı ayrı süreçlerdir. Bu ayrım, yüksek plak yükünün neden aynı anda ağır bilişsel kayıp göstergesi olmayabileceğini anlamaya yardım eder. ${K8('1085')}</p>
  <p>Hücre dışından Aβ eklenen deneylerde halotan peptidin kümelenmesini ve hücreler üzerindeki toksik etkiyi artırmıştır. İzofluran ise peptidin kesilip açığa çıkmasında görevli enzim etkinliğini artırarak üretimi de etkileyebilir. Böylece dışarıdan peptit eklenmeden de hücre kültüründe apoptoz görülebilir. Üretim, kümelenme ve toksisite birbirinden ayrı deneysel sonlanımlardır. ${K8('1085–1086')}</p>
  <p>Presenilin-1 sekretaz kompleksini düzenler. Aβ üretimini artıran presenilin-1 mutasyonu taşıyan nöronlarda izofluranla sitotoksisite artmıştır. Halotan ve izofluran Aβ üretimini ve kümelenmeyi belirgin etkilerken desfluranla üretim ve apoptoz daha azdır. Klinik düzeye yakın yaklaşık 1 µM propofol ise deney tüpünde kümelenmeyi baskılamış ve bu kültürlerde sitotoksisite göstermemiştir. ${K8('1086')}</p>
  <p>Yaşlı yabanıl tip sıçanlarda izoflurandan sonra öğrenme ve bellek bozukluğu daha belirgin bulunmuştur. Tg2576 modeli, APP’nin İsveç mutasyonunu taşır. Bu hayvanlar fazla Aβ üretir ve 10–12 aylıkken bilişsel kusurlar geliştirir. Yaşlı hayvanların birkaç defa ikişer saat halotan veya izoflurana maruz bırakılması beyindeki plak sayısını ve yoğunluğunu artırmıştır. ${K8('1086')}</p>
  <p>Aynı hayvanlarda önceden bozuk olan öğrenme ve bellek, daha fazla plak bulunmasına rağmen daha da kötüleşmemiştir. Başka deneylerde yabanıl tip hayvanlarda da anestezik maruziyetle beyindeki Aβ artmıştır. Halotanın plak üzerindeki etkisi izoflurandan daha fazla, propofolün etkisi farklı bir transgenik modelde (3xTgAD) küçüktür. Model ve sonuç ölçütü belirtilmeden bu sıralamadan klinik öneri çıkarılamaz. ${K8('1086')}</p>
  <p>İnsanda amiloid patolojisi ölüm sonrasında, yaşayan kişide ise BOS’un ELISA ile incelenmesi veya amiloid PET ile değerlendirilebilir. Peptidin plakta tutulması BOS’a daha az geçmesine yol açabilir. APP sinapslarda bol olduğundan düşük BOS Aβ’sı daha az etkin sinapsı da yansıtabilir. Yüksek PET ligand bağlanması ve düşük BOS Aβ’sı bu yüzden birlikte görülebilir. ${K8('1086–1087')}</p>
  <p>Spinal anestezi başlarken BOS örneği almak görece kolaydır. Örneğin analizi ise standardize bir laboratuvar gerektirir. Bir çalışmada ameliyat öncesi düşük BOS amiloidi üçüncü aydaki bilişsel bozukluğu öngörmüştür. Bu bulgunun zamanını korumak önemlidir. Yeni terminolojide üçüncü ay, ilk 30 güne ait gecikmiş derlenme penceresinin dışındadır. ${K8('1086–1087')}</p>
  <p>Kalp cerrahisi geçiren hastalarda amiloid PET ameliyattan 6 hafta ve 1 yıl sonra karşılaştırılmıştır. Her iki ölçümde de amiloid yükü ile PNKB arasında ilişki gösterilememiştir. Buna karşılık iki ölçüm arasındaki yük artışı, eşleştirilmiş ameliyatsız kontrollerdekinden fazladır. Hastalık belirteci değişimiyle bilişsel sonucun aynı yönde olmak zorunda olmadığına insan verisinden bir örnektir. ${K8('1087')}</p>
  <p>Lomber dren bulunan hastalarda ameliyat sonrası iki güne kadar tekrarlanan BOS örneklerinde Aβ belirgin değişmemiştir. Kontrol grubu olmayan bir kalp cerrahisi çalışmasında altıncı ayda BOS Aβ azalmış, başka bir çalışmada anestezi ve cerrahinin hemen ardından artış görülmüştür. Ölçüm zamanları bu kadar farklıyken tek bir ameliyat sonrası amiloid yanıtı tanımlanamaz. ${K8('1087')}</p>
  <p>Klinik ve deneysel bulgular, amiloidopatinin erken gecikmiş derlenmenin başlıca nedeni olma olasılığını sınırlar. Daha geç hafif veya majör NKB’ye katkısı hâlâ mümkündür. Başlangıçta alınan BOS veya PET, yatkınlık araştırmalarında değerli olabilir. Miller’ın değerlendirdiği dönemde kandaki Aβ testlerinin duyarlılık ve özgüllüğü bu amaç için yeterli kabul edilmiyordu. ${K8('1087')}</p>
  <h3>Tau: mikrotübülden BOS örneğine</h3>
  <p>Tau, mikrotübüllerin kararlılığını ve yeniden düzenlenmesini sağlayan bir proteindir. Bu özellikler nöronun yapısını koruması ve hücre içinde madde taşıması için önemlidir. Birden çok bölgesinden fosforillenince tau mikrotübülden ayrılır. Ayrılan miktar arttığında mikrotübül işlevi bozulabilir. Yoğunlaşan fosforillenmiş tau düzenli lifler ve hücre içinde nörofibriller yumaklar oluşturabilir. ${K8('1087')}</p>
  <p>Yumaklar hücre stresine doğrudan katkı sağlayabilir veya tauyu mikrotübülden uzakta tutabilir. Nörofibriller yumakların yaygınlığı, nörodejenerasyon ve bilişsel kayıpla amiloid plak yükünden daha yakın ilişki gösterir. Olası açıklama, bu bulgunun hücre hasarı ve ölümüne zaman bakımından daha yakın olmasıdır. Zedelenmiş hücreden çıkan taunun komşu hücrelerde benzer değişimi tetikleyebileceği de düşünülmektedir. ${K8('1087')}</p>
  <p>Hücre kültüründe yaklaşık %2 izofluranla tau hiperfosforilasyonu izlenmiştir. Olası mekanizmalardan biri GSK-3β kinaz etkinliğinin artmasıdır. Bir nöronal hücre hattında propofol ve deksmedetomidin de tau fosforilasyonuna yol açmıştır. Diğer açıklama tau üzerindeki fosfatları uzaklaştıran PP2A fosfatazının inhibisyonudur. Sıcaklık ve olası doğrudan ilaç etkileşimleri bu basamağı etkileyebilir. ${K8('1087')}</p>
  <p>İzofluran verilen farelerde başlangıçta belirgin görünen hiperfosforilasyonun önemli bölümü, hayvanların anestezi sırasında soğumasına bağlanmıştır. PP2A sıcaklığa çok duyarlıdır. Sonraki deneylerde sıcaklık korununca etkinin küçüldüğü, ancak birkaç gün sürebilen bir fosforilasyonun yine de kaldığı görülmüştür. Bu nedenle örnekler yorumlanırken anestezik kadar sıcaklığın nasıl kontrol edildiği de sorulmalıdır. ${K8('1087')}</p>
  <p>Amiloid ve tau patolojisine yatkın insan genlerini taşıyan farelerde desfluran altında abdominal cerrahiden sonra tau birikimiyle birlikte öğrenme ve davranış kusurları görülmüştür. Kısa cerrahi işlem için propofol kullanıldığında aynı artış ve bilişsel kusurlar gözlenmemiştir. Bu karşılaştırmanın sonucu, ilgili hayvanın yatkınlığına ve uygulanan cerrahi modele aittir. ${K8('1087')}</p>
  <p>İnsanlarda işlemin gerektirdiği subaraknoid kateterden seri örnekler veya ayrı BOS girişimleri kullanılmıştır. Çalışmaların ortak bulgusu, ameliyattan sonra toplam taunun artması ve örneklemenin sonlandırıldığı ilk bir ya da iki güne kadar yükselmenin sürmesidir. Fosfo-tau için aynı örüntü gösterilmemiştir. Toplam tau artışı santral hücre stresini düşündürür. Gelecekteki bilişsel işlevi nasıl öngördüğü belirsizdir. ${K8('1087–1088')}</p>
  <p>Nörofibriller yumaklara bağlanan PET ligandları geliştirilmiş olsa da Miller’ın taradığı literatürde cerrahi öncesi ve sonrasını karşılaştıran tau PET çalışması bulunmuyordu. Tau, NFL ve S100B kanda da ölçülebilir. Kan örneği BOS’tan kolay alınır, ancak cerrahi sırasında hasarlanan periferik dokular sinyale katkıda bulunabilir. Yüksek kan değerini yalnız santral hasara bağlamak bu yüzden güçtür. ${K8('1087–1088')}</p>
  <h3>Kalsiyum: hücresel bulgu ile tedavi arasındaki mesafe</h3>
  <p>Hücre içi kalsiyum normal hücresel işlevin düzenleyicisidir. Aşırı yükselmesi stres, apoptoz, otofaji veya nekrozla sonuçlanabilir. Böylece amiloid ve tau patolojileriyle hücre ölümü arasında bir bağlantı oluşturabileceği düşünülmüştür. Nöronda başlıca depo endoplazmik retikulumdur. Kalsiyum bu depodan riyanodin reseptörü (RyR) ve inozitol trifosfat reseptörü (InsP₃R) üzerinden salınabilir. ${K8('1088')}</p>
  <p>Elektrofizyoloji ve kültür deneylerinde volatil anestezikler her iki kanalın açılmasını artırmıştır. Yükselen sitozolik kalsiyuma apoptotik yolların etkinleşmesi eşlik etmiştir. InsP₃R taşımayan hücre hatlarında aynı etki belirgin değildir. Normal hücrelerde RyR antagonisti dantrolen veya InsP₃R antagonisti xestospongin-C verilmesi etkiyi baskılamıştır. Bu deneyler kanalın süreçteki rolünü sınar. ${K8('1088')}</p>
  <p>Hücre kültüründe söz konusu hasarı üretmek için yüksek konsantrasyonda ve uzun süre volatil anestezik gerekmiştir. Propofolle sitotoksik kalsiyum düzeylerine ulaşmak için daha da yüksek konsantrasyon gerekir. Dolayısıyla kanalların bu koşullarda açıldığını göstermek, olağan klinik maruziyette aynı derecede nöron kaybı oluştuğunu göstermeye yetmez. ${K8('1088')}</p>
  <p>Dantrolen olağan parenteral uygulamada beyne az geçer ve iskelet kasında güçsüzlük yapar. Birkaç kemirgen çalışmasında uzun süreli uygulama bilişsel gerileme ve nörodejenerasyonu sınırlı ölçüde yavaşlatmıştır. Ancak akut uygulamanın POD’yi veya bellek kaybını önlediği araştırılmamış, perioperatif insan verisi bildirilmemiştir. Bölümde tartışılan intraoperatif kullanım bir araştırma fikridir. ${K8('1088')}</p>
  <h3>Cerrahi inflamasyon beyne nasıl ulaşabilir?</h3>
  <p>Hayvanlarda tek başına anesteziden sonra görülen davranış değişiklikleri genellikle küçüktür. Kısa bir cerrahi işlem eklendiğinde etkiler daha güçlü ve uzun süreli olabilir. Doku hasarıyla açığa çıkan moleküler sinyaller doğal bağışıklığı uyarır. Sitokinler ve kemokinler bu yanıtı dolaşımla iletir. Aynı yanıtın yara iyileşmesi ve mikroplara karşı savunmada da görevi vardır. ${K8('1088–1090')}</p>
  ${sekil('mekanizma', 'Dolaşımdan sinapsa: nöroinflamasyon hipotezi', `Kapiller duvar, mikroglia ve nöronun komşuluğu şematiktir. Görsel, bariyer açıklığını veya bir hasta örneğindeki aktivasyonu ölçmez. ${K8('1088–1090')}`)}
  <p>Sağlam kan-beyin bariyeri dolaşımdaki bağışıklık hücrelerinin ve habercilerin beyne etkisini sınırlar. Yaşlılıkta veya önceden nöroinflamasyon varlığında bariyer geçirgenliği artabilir. Yaş, önceki bilişsel kayıp, kardiyovasküler hastalık, diyabet ve kırılganlık ile PNKB arasındaki ilişki için bu olası bir açıklamadır. Hayvanlarda yaşlılık, metabolik sendrom ve hastalığa yatkın transgenler cerrahi yanıtı güçlendirmiştir. ${K8('1088–1089')}</p>
  <p>Kültürde cerrahinin bütün etkilerini taklit etmek mümkün değildir. Mikroglia hücre hattında sevofluran veya izofluran 1 ve 2 MAK’ta, propofol ise 1 ve 2 ED₅₀ düzeyinde tek başına çok az sitokin yanıtı oluşturmuştur. Düşük doz lipopolisakarit (LPS) eklenince aynı hücrelerin yanıtı belirginleşmiştir. Başlangıçtaki inflamatuvar uyaran, ilacın gözlenen etkisini değiştirir. ${K8('1088')}</p>
  <p>LPS ile uyarılmış kültürde volatiller yanıtı güçlendirmiş, sevofluranın etkisi izoflurandan daha belirgin olmuştur. Klinik konsantrasyonda propofol bu deneyde LPS’ye sitokin yanıtını baskılamıştır. Bu sıralama amiloid kümelenmesi için verilen halotan ağırlıklı sıralamadan farklı bir sonlanıma aittir. Hücre kültüründen hareketle insanlar için koruyucu bir anestezik seçimi yapılamaz. ${K8('1088')}</p>
  <p>Kemirgenlerde periferik ve santral sitokin yükselişlerine astrosit ve mikroglia aktivasyonu eşlik eder. Glia ile nöron arasındaki sinyal alışverişi bozulabilir. IL-6 veya TNF-α’ya yönelik antikorlar, deksametazon veya statinlerle yapılan bazı deneylerde davranışsal ve patolojik değişiklikler kısmen azalmıştır. Bununla birlikte sitokin blokajı bazı modellerde yara iyileşmesini de bozmuştur. ${K8('1089')}</p>
  <p>İnflamasyonu bütünüyle baskılamanın sakıncası, yanıtın sona ermesini sağlayan doğal yolları araştırmaya yöneltmiştir. Kolinerjik sinyaller, resolvin adı verilen küçük lipit aracılar ve IL-4 ile IL-10 bu bağlamda incelenir. İki kemirgen çalışmasında kolinerjik agonistlerle veya resolvin tedavisiyle olumlu sonuç bildirilmiştir. Ağrı ve analjezinin nöroinflamasyonla çift yönlü ilişkisi bilinse de PNKB’deki rolleri sistematik olarak incelenmemiştir. ${K8('1089')}</p>
  <p>Transgenik hayvanda desfluran yerine propofol kullanılması cerrahiden sonra patolojik ve davranışsal değişiklikleri azaltmıştır. Bir fare Alzheimer modelinde kronik subanestezik propofol uygulaması gerileme eğimini hafifletmiştir. İnsanlarda ise çoğu hasta hem propofol hem volatil ajan alır. Bu nedenle tek bir ilacın yanıtın büyüklüğüne veya süresine katkısını ayırmak daha zordur. ${K8('1089')}</p>
  <h3>Hazırlanmış beyin hipotezinin sınanması</h3>
  <p>Hassasiyet hipotezini sınarken başlangıçta inflamasyonu olmayan bir sistem ile zaten uyarılmış bir sistemi ayırmak gerekir. Kültürde LPS eklenmeden önce küçük olan sitokin yanıtının aynı ilaçlara LPS varlığında belirginleşmesi bu ayrımı görünür kılar. Hayvanda yaş veya metabolik sendrom, insanda ise önceden var olan bilişsel bozukluk değerlendirmeye katılmadığında cerrahi uyaranın etkisi kişiler arasındaki farklarla karışabilir. ${K8('1088–1090')}</p>
  <h3>İnsan verisinde örnekleme anını okuyun</h3>
  <p>Seri incelemeyi yorumlarken üç soruyu sırayla yanıtlayın. Başlangıç örneği ameliyattan önce mi alındı? En son örnek olası erken yanıtı mı, daha geç dönemi mi temsil ediyor? Bilişsel performans aynı kişide ve aynı dönemde mi değerlendirildi? Bu ayrım, ilk günlerde yükselen BOS sitokinleriyle dördüncü günde baskılanmış glial PET sinyalinin neden birlikte görülebileceğini açıklar. ${K8('1089')}</p>
  <p>Cerrahinin sistemik inflamasyon oluşturduğuna ilişkin kanıt vardır, ancak yanıtın büyüklüğü ve süresi kişiler arasında değişir. Ameliyattan önce ve 24 veya 48 saat sonra BOS alınan çalışmalarda hem proinflamatuvar hem antiinflamatuvar sitokinler artmıştır. Bazı ölçümlerde artış 48. saatte hâlâ sürüyor görünür. Son örnekte yükselme görmek, yanıtın ne zaman doruğa ulaştığını belirlemez. ${K8('1089')}</p>
  <p>Ortopedik cerrahiden sonra BOS/plazma albümin oranında erken ve geçici yükselme görülmesi bariyer bütünlüğünün değişebileceği görüşünü destekler. Randomize olmayan bir araştırmada total intravenöz anesteziyle BOS proinflamatuvar sitokinleri daha düşük bulunmuştur. Daha geniş randomize çalışmada ise izofluran ile propofol temelli yönetimler arasında fark saptanmamıştır. ${K8('1089')}</p>
  <p>Her iki karşılaştırmada da izofluran grubuna indüksiyon için propofol verilmiştir. Propofolün olası antiinflamatuvar etkisinin doz-yanıt ilişkisi de belirlenmemiştir. Dolayısıyla bu çalışmalar birbirinden bütünüyle ayrı iki ilaç maruziyetini karşılaştırmaz. Hem cerrahi uyaranın hem hastaların hem de gerçek ilaç maruziyetinin değişmesi, hayvan sonuçlarının insanda neden aynı açıklıkta görülmediğini anlamaya yardımcı olur. ${K8('1089')}</p>
  <p>Şekil 82.3 abdominal cerrahi geçiren iki kişinin ¹¹C-PBR28 PET görüntülerini karşılaştırır. Gliadaki bağışıklık aktivitesiyle ilişkilendirilen ligandın sinyali ameliyat öncesine göre 4. günde baskılanmıştır. Üçüncü ayda iki kişide de başlangıcın üstüne çıkan sinyale bilişsel performansta azalma eşlik etmiştir. Bunlar aynı kişinin farklı zamanlardaki gözlemleridir. İki örnekten bütün hastalar için sıklık çıkarılamaz. ${K8('1089')}</p>
  <p>Dördüncü gündeki baskılanma, ilk bir veya iki günde gerçekleşmiş olabilecek kısa aktivasyonu dışlamaz. Aynı probla LPS yanıtını inceleyen primat ve insan araştırmalarında 4. saatte erken proinflamatuvar sinyal, 22. saatte ise baskılanma görülmüştür. Saatlerle ölçülen bu deney, ameliyat sonrası gün ve aylarla ölçülen PET izlemiyle karıştırılmamalıdır. ${K8('1089')}</p>
  <p>Ameliyattan hemen önce veya indüksiyondan sonra verilen antiinflamatuvar ilaçların sonuçları değişkendir. İki randomize çalışmada deksametazon inflamasyonu ve POKD sıklığını azaltmış, başka iki klinik çalışmada yarar gösterilememiş veya daha kötü sonuç bildirilmiştir. Uygun doz ve zamanlama netleşmemiştir. İnflamasyonun çözülmesini desteklemek, proinflamatuvar yanıtı baştan engellemekten farklı bir araştırma sorusudur. ${K8('1090')}</p>
  <p>Çoklu omik yaklaşımlar ameliyattan sonra farklı bağışıklık hücrelerinin nasıl yanıt verdiğini birlikte araştırır. Amaç yalnız yüksek bir sitokin değeri bulmak değil, hangi yanıtın hangi zaman aralığında ve hangi bilişsel sonuçla birlikte görüldüğünü anlamaktır. Seri örnekleme ve görüntüleme bu sorular için değerlidir, ancak zahmetli ve pahalıdır. ${K8('1089–1090')}</p>
  <p>Bir hastada amiloid ve tau patolojisi ameliyattan önce hafif, süregelen bir nöroinflamasyon zemini oluşturabilir. Cerrahinin akut yanıtı bu hazırlanmış zeminle etkileştiğinde sinaptik işlev geçici olarak bozulabilir ve gecikmiş derlenme görülebilir. Başka bir olasılık, alttaki nörodejenerasyonun hızlanması ve bilişsel bozukluğun sürmesidir. Bu model farklı klinik seyirleri bir araya getirir, birey için kesin bir sonuç öngörmez. ${K8('1090')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41c-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">2018 PNKB adlandırması, CAM ölçütleri, koruyucu stratejiler ve biyobelirteçler üzerine 3 adet beşli doğru–yanlış sorusu.</p>
  <div data-viz="mtf" data-q="kl41c-1"></div>
  <div data-viz="mtf" data-q="kl41c-2"></div>
  <div data-viz="mtf" data-q="kl41c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl41c-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>78 yaşında, önceden hafif bilişsel bozukluğu olduğu bilinen ve kırılgan bir hasta elektif total diz artroplastisi için ameliyata alınacaktır. Ameliyat öncesi bilgilendirilmiş onam ve risk taramasını nasıl yaparsınız? İntraoperatif dönemde bilişsel komplikasyon riskini azaltmak için hangi kanıta dayalı stratejileri seçersiniz ve postoperatif 2. günde hipoaktif deliryum gelişirse nasıl yönetirsiniz?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Preoperatif tarama ve bilgilendirilmiş onam:</strong> ACS/AGS kılavuzuna göre bilişsel performans, depresyon, GYA/GYEA, kırılganlık ve ilaçlar taranır; hasta yüksek riskli olduğundan geriatrist/birinci basamak optimizasyonu düşünülür ve PNKB riski bilgilendirilmiş onam görüşmesine mutlaka dahil edilir. ${K8('1079, 1083')}</li>
    <li><strong>2018 terminolojisiyle tanımlama:</strong> Başlangıçtaki yakınma ve hafif bilişsel gerileme (1–&lt;2 SD, korunmuş GYEA) artık VoKB değil preoperatif <em>Hafif NKB</em> olarak adlandırılır; hastane içinde 1. haftada gelişen deliryum <em>POD</em>, ilk 30 günde deliryum dışındaki bilişsel gerileme <em>gNKD</em>, 30. gün–12. ay arası <em>postoperatif NKB</em> sayılır. ${K8('1080–1081')}</li>
    <li><strong>İntraoperatif strateji:</strong> Rejyonal anestezi tek başına POD/POKD riskini kesin düşürmese de derin sedasyondan ve EEG burst supresyonundan kaçınmak için işlenmiş EEG rehberliği kullanılır; büyük dalgalanmalar olmaksızın normotansiyon korunur, ketamin POD profilaksisi amacıyla seçilmez. Deksmedetomidin ve COX-2 inhibitörleri hasta ve girişim bağlamında değerlendirilir. ${K8('1083–1084')}</li>
    <li><strong>CAM taraması ve postoperatif yönetim:</strong> Hipoaktif deliryumu yakalamak için rutin CAM (A+B ve C veya D) uygulanır; deliryum saptanınca önce hipoksi, enfeksiyon, elektrolit bozukluğu, idrar retansiyonu ve ilaçlar gibi geri döndürülebilir nedenler düzeltilir. ${K8('1081, 1084')}</li>
    <li><strong>Farmakolojik olmayan bakım ve izlem:</strong> Uyku/beslenme hijyeni, gözlük/işitme cihazı, saat/takvim/aile yönelimi, erken mobilizasyon ve Foley çıkarılması uygulanır; haloperidol/deksmedetomidin yalnız tehlike durumunda "düşük başla-yavaş git" ile verilir ve hasta taburculuk sonrası bilişsel izleme yönlendirilir. ${K8('1084–1085')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> 2018 PNKB zaman eksenini (Preop temel → ≤1 hafta/taburculuk POD → ≤30 gün gNKD → 30 gün–12 ay Postop NKB → ≥12 ay NKB) ve Kutu 82.1 CAM algoritmasını çizin. ${K8('1080–1081')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> Sınav yöneticisi şu soruları sorabilir: (1) Neden klinik uygulamada rutin PNKB risk tahmini için henüz onaylı bir biyobelirteç kullanamıyoruz? ${K8('1079, 1087')} (2) Güvenilir Değişim İndeksi (GDE) diğer POKD analiz kurallarına göre hangi avantajı sağlar? ${K8('1081–1082')} (3) "Hazırlanmış beyin" (primed brain) ve cerrahi nöroinflamasyon hipotezini nasıl açıklarsınız? ${K8('1088, 1090')}</div>
</section>

<section class="wrap blk ders-sec" id="kl41c-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>2018 PNKB sınıflaması DSM-5’le uyumlu olarak öznel şikâyet, GYEA ve psikometrik test (Hafif NKB 1–&lt;2 SD, Majör NKB ≥2 SD) gerektirir; ≤30 gün gNKD, 30 gün–12 ay postoperatif NKB olarak adlandırılır. ${K8('1080–1081')}</li>
    <li>CAM pozitifliği için akut başlangıç/dalgalı seyir (A) ve dikkatsizlik (B) ile birlikte dağınık düşünce (C) veya değişmiş bilinç düzeyi (D) gerekir; resmi tarama olmadan hipoaktif deliryum atlanır. ${K8('1081, 1084')}</li>
    <li>En güçlü risk faktörleri ileri yaş ve önceden var olan bilişsel bozukluktur; ACS/AGS kılavuzu preoperatif bilişsel taramayı içerir; PNKB riski onam görüşmesinde konuşulmalıdır. ${K8('1079, 1082–1083')}</li>
    <li>POD riskini azaltmada çok bileşenli farmakolojik olmayan bakım öne çıkar. İşlenmiş EEG yararlı olabilir. Yaşlı hastalarda optimal kan basıncı hedefi belirsizdir. ${K8('1083–1084')}</li>
    <li>Hassas beyinde cerrahinin tetiklediği nöroinflamasyon, en çok destek gören mekanizma hipotezidir; BOS total tau ve Aβ₄₂ araştırılsa da henüz klinik onaylı görüntüleme veya biyoakışkan belirteci yoktur. ${K8('1079, 1087–1090')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="41c"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/41b">← İleri direktifler, vekil karar vericiler, ameliyathanede DNAR yeniden değerlendirmesi, yaşam sonu ve vicdani ret</a>
    <a href="#/dersler/klinik">İçindekiler →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl41c-1'] = soru(
    1,
    '2018 Perioperatif Nörokognitif Bozukluklar (PNKB) adlandırması ve ölçüm ilkeleri hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B82 · 2018 PNKB adlandırması',
    [
      {
        t: '2018 PNKB terminolojisi, hafif ve majör NKB tanısı için nesnel nöropsikolojik test düşüşüne ek olarak öznel şikâyet ve günlük yaşam işlevi değerlendirmesi gerektirir.',
        d: true,
        n: 'Doğru. Eski POKD’den farklı olarak DSM-5 uyumlu yeni PNKB adlandırması öznel şikâyet ve GYA/GYEA değerlendirmesi gerektirir [[K8 C2 s. 1079–1081]].'
      },
      {
        t: 'Ameliyattan 30 güne kadar olan iyileşme döneminde NKB kriterlerini karşılayan bilişsel bozukluk "gecikmiş nörokognitif derlenme (gNKD)" olarak adlandırılır.',
        d: true,
        n: 'Doğru. Tablo 82.1’e göre postoperatif 30. güne dek gNKD, 30. gün–12. ay arası Hafif/Majör NKB (postoperatif) terimi kullanılır [[K8 C2 s. 1080–1081]].'
      },
      {
        t: 'Ameliyattan 18 ay sonra ilk kez saptanan bilişsel gerileme yeni terminolojide "postoperatif majör NKB" olarak sınıflandırılır.',
        d: false,
        n: 'Yanlış. İlk tanı ameliyattan 12 ay veya daha sonra konursa "postoperatif" eki kullanılmaz [[K8 C2 s. 1080–1081]].'
      },
      {
        t: 'MMSE ve MoCA gibi kısa tarama araçları belirli bilişsel alanlardaki perioperatif değişimleri ölçmek için tam psikometrik testlerin yerini tutacak kadar hassastır.',
        d: false,
        n: 'Yanlış. Kısa tarama araçları preop risk değerlendirmesi için yararlı olsa da belirli alanlardaki değişimi saptayacak hassasiyete sahip değildir [[K8 C2 s. 1081]].'
      },
      {
        t: 'Güvenilir Değişim İndeksi (GDE), benzer süre boyunca izlenen bir kontrol grubundaki değişimi hesaba katarak uygulama ve zaman etkilerini düzeltmeye çalışır.',
        d: true,
        n: 'Doğru. GDE kontrol grubunda zamanla ve testi tekrarlamakla oluşan değişimi hesaba katar; kontrol veya normatif veriyle ilişkilendirilebildiği için DSM-5 ölçütleriyle de uyumludur [[K8 C2 s. 1081]].'
      }
    ]
  );

  VERI.sorular['kl41c-2'] = soru(
    2,
    'PNKB risk faktörleri, CAM tanısı ve perioperatif önleme stratejileri hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B82 · Risk, CAM ve koruyucu stratejiler',
    [
      {
        t: 'Konfüzyon Değerlendirme Metodu (CAM) ile taramada, dikkatsizlik olmaksızın yalnız akut başlangıç ve dalgalı seyir pozitif sonuç için yeterlidir.',
        d: false,
        n: 'Yanlış. Kutu 82.1’e göre hem A (akut başlangıç/dalgalı seyir) hem B (dikkatsizlik) bulunmalı, ayrıca C veya D’den biri eşlik etmelidir [[K8 C2 s. 1081]].'
      },
      {
        t: 'Çoğu klinik çalışma, uygun cerrahi olgularda rejyonal anestezinin genel anesteziye kıyasla postoperatif deliryum ve POKD insidansını belirgin biçimde azalttığını göstermiştir.',
        d: false,
        n: 'Yanlış. Sezgisel beklentiye karşın çoğu çalışma (sınırlı sedasyonlu çalışmalar dahil) rejyonal ve genel anestezi arasında POD/POKD risk farkı gösterememiştir [[K8 C2 s. 1083]].'
      },
      {
        t: 'İntraoperatif ketamin uygulamasının postoperatif deliryum insidansını tutarlı biçimde azalttığı kanıtlanmıştır.',
        d: false,
        n: 'Yanlış. Ketamin opioid ihtiyacını azaltsa da POD’u azaltmamış, bazı çalışmalarda artırabileceği ve halüsinasyon/kabusla ilişkili olabileceği bildirilmiştir [[K8 C2 s. 1083–1084]].'
      },
      {
        t: 'Anestezi yönetimine rehberlik etmek için işlenmiş EEG kullanılması, özellikle burst supresyonundan kaçınarak POD ve PNKB riskini azaltabilir.',
        d: true,
        n: 'Doğru. Kanıtlar doğrudan ilaç dozundan çok EEG burst supresyonu ve aşırı beyin depresyonunun önlenmesinin riski azaltabileceğini düşündürür [[K8 C2 s. 1084]].'
      },
      {
        t: 'Deliryum tanısı konduğunda farmakolojik ajanlar (haloperidol veya deksmedetomidin) kendilerine ya da başkalarına tehdit oluşturan hastalar için saklanmalıdır.',
        d: true,
        n: 'Doğru. Farmakolojik ilaçlar deliryumu maskeleyebileceğinden yalnız tehdit durumunda "düşük başla, yavaş git" ilkesiyle verilir; temel yaklaşım farmakolojik olmayan önlemlerdir [[K8 C2 s. 1084]].'
      }
    ]
  );

  VERI.sorular['kl41c-3'] = soru(
    3,
    'PNKB patofizyolojik mekanizmaları ve biyobelirteçleri hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B82 · Mekanizmalar ve biyobelirteçler',
    [
      {
        t: 'Günümüzde risk sınıflandırması veya hastalık takibi için bilişsel tarama dışında klinik olarak onaylanmış bir biyoakışkan veya görüntüleme biyobelirteci mevcut değildir.',
        d: true,
        n: 'Doğru. BOS Aβ₄₂, tau ve PET ligandları araştırma aşamasındadır; klinik olarak onaylanmış görüntüleme veya biyoakışkan biyobelirteci henüz yoktur [[K8 C2 s. 1079]].'
      },
      {
        t: 'Hücre kültürü çalışmalarında klinik propofol konsantrasyonları amiloid-β agregasyonunu ve LPS kaynaklı mikroglial sitokin yanıtını artırmıştır.',
        d: false,
        n: 'Yanlış. Amiloid agregasyonu ile LPS’ye sitokin yanıtı ayrı deneylerde incelenmiştir. Klinik konsantrasyondaki propofol her iki yanıtı da in vitro baskılamıştır [[K8 C2 s. 1086, 1088]].'
      },
      {
        t: 'İnsanlarda ameliyat sonrasında BOS’ta toplam tau düzeyi tutarlı biçimde yükselirken fosfo-tau düzeyi benzer tutarlı artış göstermez.',
        d: true,
        n: 'Doğru. Klinik çalışmalarda BOS toplam tau (ancak fosfo-tau değil) ameliyattan sonra yükselir ve örnekleme bittiğinde en az 1–2 gün daha yükselmeye devam eder [[K8 C2 s. 1087]].'
      },
      {
        t: 'Hassas ve önceden "hazırlanmış" (primed) bir beyinde cerrahi kaynaklı nöroinflamasyon günümüzde PNKB’ye katkıda bulunan en çok desteklenen mekanizmadır.',
        d: true,
        n: 'Doğru. Hayvan ve insan çalışmaları tek başına anesteziden çok cerrahinin başlattığı sistemik ve SSS nöroinflamasyonunun ana mekanizma olduğunu destekler [[K8 C2 s. 1079, 1088, 1090]].'
      },
      {
        t: 'Bilişsel kayıp ve nörodejenerasyonun derecesi, amiloid-β plak yükünden çok nörofibriller yumak (tau) prevalansı ile daha iyi korelasyon gösterir.',
        d: true,
        n: 'Doğru. Nörofibriller yumaklar hücre ölümüne zaman bakımından daha yakın bir olayı yansıtıyor olabilir. Yumak yükü bilişsel kayıpla Aβ’dan daha iyi ilişkilidir [[K8 C2 s. 1087]].'
      }
    ]
  );
})();
