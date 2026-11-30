VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl41b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['direktif', 'Talimatname ve vekil'],
    ['dnar', 'Ameliyathanede DNAR'],
    ['yasamsonu', 'Yaşam sonu ve NMB'],
    ['cied', 'CIED, HDİ ve organ'],
    ['ret', 'Araştırma ve vicdani ret'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/41b'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 41 · Ders 41b · Miller ek',
    baslik: 'İleri direktifler, vekil karar vericiler, ameliyathanede DNAR yeniden değerlendirmesi, yaşam sonu ve vicdani ret',
    lede: `İleri direktifler yasal ve etik olarak bağlayıcıdır; ameliyathanede DNAR kararları otomatik askıya alınmaz, mutlaka yeniden değerlendirilir ve yaşam sonu bakımda nöromüsküler bloker kullanımı ile CIED deaktivasyonu özel etik kurallara tabidir. ${K8('282–285')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl41b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl41b-direktif">
  <h2>İleri direktifler (talimatname) ve vekil karar vericiler</h2>
  <p class="intro">Talimatname (ileri direktif), hastanın kendi adına karar veremeyeceği duruma gelmeden önce hazırladığı ve yaşamsal vasiyet, DNAR talimatı ve tıbbi bakıma ilişkin diğer tercihlerini içeren, yasal ve etik açıdan bağlayıcı belgedir. ${K8('282–283')} 1990 Hasta Kendi Kaderini Tayin Yasası (PSDA), Medicare ve Medicaid ödemesi alan kurumların hastaları tedaviyi reddetme hakları konusunda bilgilendirmesini ve tercihlerini sormasını gerektirir. ${K8(283)}</p>

  <ul>
    <li><b>Yaşamsal vasiyet</b> hastanın terminal dönemde istediği veya reddettiği tedavileri kaydeder. ${K8(282)}</li>
    <li><b>DNAR</b> resüsitasyon konusundaki tercihi bildirir. ${K8(282)}</li>
    <li><b>Kalıcı sağlık vekâletnamesi</b> (direktiften ayrı bir belge) karar verme yetisi kaybolursa hasta adına kimin konuşacağını belirler. ${K8(282)}</li>
  </ul>
  ${sekil('vekil', 'Vekil onayı hangi durumda yeterlidir?', K8('282'))}

  <div class="cols">
    <div class="card">
      <h3>Kalıcı vekâletname ve hiyerarşi</h3>
      <ul>
        <li>Sağlık bakımı için kalıcı vekâletnameyle (DPOAHC) atanan vekil, mahkemece atanan yasal vasi dışındaki tüm aile üyelerinin yerini alır. ${K8(282)}</li>
        <li>Atanmış vekil yoksa yasal hiyerarşi genellikle şu sırayı izler: eş veya yasal olarak tanınan ortak → çocuklar (hepsi anlaşırsa) → her iki ebeveyn (anlaşarak) → tüm kardeşler (anlaşarak). ${K8(282)}</li>
        <li>Birçok eyalette kısırlaştırma, elektrokonvülsif tedavi (EKT) gibi temel özgürlükleri kısıtlayan veya tarihsel kötüye kullanıma açık işlemler yalnız vekil onayıyla değil mahkeme incelemesiyle karara bağlanır. ${K8(282)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>İkame edilmiş yargı ve ameliyat öncesi kontrol</h3>
      <ul>
        <li>Vekiller hastanın kendisi karar verebilseydi ne isteyeceğini esas alan <strong>ikame edilmiş yargı</strong> (<em>substituted judgment</em>) ilkesiyle hareket eder; ancak aile içi önyargılar, duygusal yük ve çıkar çatışmaları vekillerin hastanın gerçek tercihinden sapmasına yol açabilir. ${K8(282)}</li>
        <li><strong>Ameliyathane öncesi kayıt incelemesi:</strong> Talimatnamenin varlığını ve vekilin kimliğini araştırın. İşlemin vekil onayıyla yapılıp yapılamayacağını kontrol edin. Mahkeme kararı gerekiyorsa belgesini görün. ${K8(282)}</li>
      </ul>
    </div>
  </div>

  <h3>Vekil hastanın hangi kararını temsil ediyor?</h3>
  <p>Yaşamsal vasiyet ile sağlık vekâletnamesi farklı soruları yanıtlar. Vasiyet, hasta terminal dönemde karar bildiremezse hangi tedavileri kabul edeceğini veya reddedeceğini anlatır. Vekâletname ise karar veremeyeceği dönemde onun adına konuşacak kişiyi belirler. Birini görmek diğerinin içeriğini bilmeye yetmez. ${K8('282')}</p>
  <p>Vekilin yetkisi iki yoldan doğabilir. Hasta karar verebildiği sırada belirli bir kişiyi görevlendirmiş olabilir. Böyle bir görevlendirme yoksa yakınla hasta arasındaki ilişki o kişiye yerel hukuk çerçevesinde yetki verebilir. Hangi aile bireyinin karar verebileceğini saptamak için anestezistin çalıştığı yerdeki düzenlemeyi bilmesi gerekir. ${K8('282')}</p>
  <p>Yaşamı sürdüren tedavinin çekilmesini isteyen bir yakınla görüşürken iki soruyu ayırın. Yakın böyle bir karar vermeye yetkili mi? Hastanın kendisinin bu tedaviyi istemeyeceğini gösteren ne var? İlki temsil yetkisini, ikincisi kararın hastanın değerlerini gerçekten yansıtıp yansıtmadığını araştırır. ${K8('282')}</p>
  <p>Yetkili bir yakının hastayla bu konuları daha önce konuşmuş olması beklenebilir. Oysa araştırmalarda ailelerin yaşam desteği ve ona yön veren değerleri seyrek konuştukları görülmüştür. Özellikle hastanın duygusal durumu veya yaşamından duyduğu memnuniyet konusunda yakının değerlendirmesi hastanın kendi değerlendirmesinden ayrılabilir. ${K8('282')}</p>
  <p>Aynı sırada bulunan yakınların sayısı da önemlidir. Söz gelimi erişkin çocuklardan yalnızca birinin görüşünü almak, o basamağın ortak kararını her zaman göstermez. Kaynak, çocuklar ve kardeşler için grubun anlaşmasını, anne ve baba için ikisinin anlaşmasını tarif eder. Karar öncesinde bu uzlaşmanın ve o yerde geçerli sıralamanın araştırılması gerekir. ${K8(282)}</p>
  <p>Yakın, ağır bakım yükü altında karar veriyor olabilir. Hastalığın maddi ve duygusal sonuçları hem hangi sonucun istenir göründüğünü hem de yakının önceki konuşmaları nasıl hatırladığını etkileyebilir. Hastayı tanımak bu yanılgı olasılığını ortadan kaldırmaz. Hekimlerin de hastanın yaşam desteği tercihini doğru tahmin edemediği gösterilmiştir. ${K8('282')}</p>
  <p>Bu sınırlılıklar, vekilin devre dışı bırakılmasını gerektirmez. Hasta tercihini belirli bir talimatla açıklamamışsa onun bakış açısına ulaşmanın eldeki tek yolu vekille görüşmek olabilir. Görüşmede yakının kendi yaşamı için neyi seçeceğinden çok, hastanın sözleri ve değerlerinin söz konusu karara nasıl ışık tuttuğunu sorun. ${K8('282')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41b-dnar">
  <h2>Ameliyathanede DNAR direktiflerinin yeniden değerlendirilmesi</h2>
  <p class="intro">Anestezistlerin yaklaşık %60’ı DNAR direktifinin ameliyatta otomatik olarak askıya alındığına yanlış biçimde inanmaktadır; oysa ASA, ACS, AORN ve Joint Commission kılavuzlarının tümü perioperatif dönemde zorunlu <strong>yeniden değerlendirme</strong> (reconsideration) önerir. ${K8(282)}</p>



  <p>2006’da New Mexico’da ACLU, ameliyatı DNAR’ın kaldırılmasına bağlayan ortopedi cerrahlarına dava açtı. ACLU bunun hem 1990 yasasına hem anayasal haklara aykırı olduğunu savundu. Cerrahlar uygulamayı bırakmak, değişikliği duyurmak ve davanın mali sonuçlarını üstlenmek zorunda kaldı. ${K8(283)} Ameliyathanedeki kardiyak arrestlerin neden ve sonuçları diğer ortamlardan farklıdır. Miller’ın aktardığı seride sağkalım yaklaşık %25’tir. Bazı hastalar işlemden çok kalıcı nörolojik sakatlıkla yaşamaktan korkarlar. ${K8(282)} Üstelik DNAR kararı asla hastaya "bakmamak" (ör. yoğun izlemden, pulmoner arter kateterinden veya standart perioperatif bakımdan kaçınma) anlamına gelmez. ${K8(283)}</p>

  <div class="card">
    <p><strong>Anestezistin hasta ve ekiple yürütmesi gereken 4 adım:</strong> ${K8('282–283')}</p>
    <ol>
      <li>Hastanın cerrahi girişime ve olası resüsitasyona ilişkin hedeflerini belirlemek. ${K8(282)}</li>
      <li>Entübasyon, vazoaktif ilaç, doğru akım şoku ve göğüs basısını tek tek ele almak. Hastanın planlı anestezi desteği ile resüsitasyon arasındaki sınırı nasıl çizdiğini netleştirmek. ${K8(282)}</li>
      <li>Ameliyathane ortamında gelişebilecek kardiyak resüsitasyonun başarı oranını (kaynakta yaklaşık %25 sağkalım), risklerini, yararlarını ve olası nörolojik sonuçlarını hastaya dürüstçe anlatmak. ${K8(282)}</li>
      <li>Hangi müdahalelerin kabul edilebilir olduğu konusundaki anlaşmayı (girişimlerin tümü, bir kısmı veya hiçbiri) belgelemek ve vicdani retçi ekip üyelerinin çekilebilmesi için ameliyathane ekibiyle paylaşmak. ${K8('282–283')}</li>
    </ol>
  </div>
  ${sekil('dnar', 'Görüşmeden perioperatif resüsitasyon planına', K8('282–283'))}

  <h3>Aynı girişimin amacı değişebilir</h3>
  <p>Hasta açısından “resüsitasyon istemiyorum” ifadesinin kapsamı açık olmayabilir. Örneğin entübasyon planlanan anestezinin bir parçası olarak gündeme gelebilir. Aynı girişim bir arrest sırasında da önerilebilir. Sadece işlem adını kaydetmek, hasta ile anestezistin bu iki durumu aynı biçimde yorumladığını göstermez. ${K8('282')}</p>
  <p>Önce ameliyattan beklenen yararı hastanın kendi sözleriyle dinleyin. Ardından ameliyat sırasında dolaşım durursa hangi sonucu kabul edilebilir bulacağını sorun. Görüşme bir dizi teknik işleme izin almaya indirgenirse hastanın asıl kaygısı, örneğin kalıcı nörolojik kayıpla yaşama ihtimali, ortaya çıkmayabilir. ${K8('282')}</p>
  <p>Hasta resüsitasyondan sonra kendisi için anlamlı bir iyileşme şansı bulunmasını önemsiyorsa ameliyat sonrası desteğin sınırları da görüşmeye dahildir. Girişime bir şans tanımak ile yarar sağlamadığı anlaşıldığında desteği sürdürmek ayrı kararlardır. Hangi koşullarda ameliyat sonrası girişimlerden vazgeçileceği önceden konuşulabilir. ${K8('282–283')}</p>
  <p>Cerrah, anestezist ve ameliyathane hemşiresinin her biri hastaya karşı mesleki sorumluluk taşır. Kayda geçen anlaşmayı müdahale edecek kişilerle paylaşmak, hızlı karar gereken bir arrest sırasında farklı yorumların ilk kez karşı karşıya gelmesini önler. Ciddi vicdani itirazı olan kişinin ekipten çekilmesi de ancak plan zamanında bilinirse düzenlenebilir. ${K8('283')}</p>
  <p>Talimatnamenin ameliyathanede hekimi bağlamadığı veya uygulamanın hekimin takdirinde olduğu varsayımı ciddi sonuç doğurabilir. Direktif göz ardı edildikten sonra sağ kalan hastanın devam eden bakım giderleri, çektiği acı ve ruhsal sıkıntı ailelerce açılan davalara konu olmuştur. ${K8('283')}</p>
  <p>İzlem kararını kendi yararı üzerinden değerlendirin. Miller’ın örneğinde durumu kırılgan bir hastada pulmoner arter kateteri hemodinamik yönetimi kolaylaştırabilir. Bu izlem, hastanın reddettiği bir resüsitasyon girişimine gerek duyulacak kadar kötüleşmesini önlemeye katkıda bulunabilir. DNAR kaydından tek başına kateteri istemediği sonucunu çıkarmak hastanın tercihini genişletir. ${K8('283')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41b-yasamsonu">
  <h2>Yaşam sonu kararlar: tedaviyi çekme, çift etki, DSS ve NMB yasağı</h2>
  <p class="intro">2000–2010 döneminde ABD’de ölümlerin yaklaşık üçte biri kısa hastane yatışlarında gerçekleşti. Miller, yoğun bakım ölümlerinin çoğunun açık bir tedaviye başlamama (withholding) veya çekme (withdrawing) kararının ardından gerçekleştiğini aktarır. Hasta konforu sürdürülürken fizyolojik yaşam desteği sonlandırılabilir. ${K8('283–284')}</p>

  <ul>
    <li><strong>Fizyolojik destek.</strong> Hasta için yarar ve yük dengesini yeniden değerlendirin. İnvaziv bir tedaviye zamanında başlanmış olması artık aynı amaca hizmet ettiğini göstermez. ${K8('283–284')}</li>
    <li><strong>Konfor.</strong> Hangi girişimlerin ağrı, nefes darlığı veya başka bir sıkıntıyı hafiflettiğini belirleyin. Destek çekilse de bu amaçla verilen bakım sürer. ${K8(284)}</li>
    <li><strong>Yakınların katılımı.</strong> Ailenin yanında kalma ve mahremiyet tercihlerini öğrenin. Görmeyi bekledikleriyle hastanın desteğe bağımlılığına göre gözleyebilecekleri değişiklikleri önceden konuşun. ${K8(284)}</li>
  </ul>
  ${sekil('yasamsonu', 'Ventilatör ve infüzyon pompası hangi hedeflere hizmet eder?', K8('284'))}

  <ul>
    <li><strong>Hukuki zemin ve orantılılık:</strong> 1976 <em>Quinlan</em>, <em>Conroy</em>, <em>Cruzan</em> (açık ve ikna edici kanıt standardı) ve 2005 <em>Schiavo</em> davaları yetkin hastanın veya açık kanıtla vekilin yaşam kurtaran tedaviyi sonlandırma hakkını pekiştirmiştir. ${K8(283)} "Aktif öldürme" ile "ölmesine izin verme" ayrımı yerine tedavi yararının hastaya yüklediği yükten fazla olmasını arayan <strong>orantılılık ilkesi</strong> uygulanır; destek çekilince ölümün hemen gerçekleşmeyebileceği aileye açıkça anlatılır ve yapay sıvı ve beslenme desteği görüşülürken aile için taşıdığı duygusal anlam gözetilmelidir. ${K8('283–284')}</li>
    <li><strong>Çift etki ilkesi:</strong> Ağrı ve nefes darlığını gidermek amacıyla verilen yüksek doz opioid ve sedatiflerin ikincil olarak solunumu baskılayıp ölümü hızlandırma olasılığı tüm büyük tıbbi, yasal ve dini otoritelerce etik ve yasal kabul edilir (asıl niyet semptom gidermektir); buna karşın hastayı öldürmek veya ölümü açıkça hızlandırmak niyetiyle ilaç vermek aktif ötanazidir. ${K8(284)}</li>
    <li><strong>Derin sürekli sedasyon (DSS / terminal sedasyon):</strong> Yaşam sonu dayanılmaz semptomları olan ve aralıklı palyatif tedaviye yanıtsız hastalarda ölüm niyeti olmadan kalıcı bilinçsizlik sağlanmasıdır; gerekçe varoluşsal ızdırapsa AMA karşı çıkar, Hollanda Kraliyet Tıp Derneği ve Harvard Komitesi destekler, VHA ise ağırlıkla karşı duruş sergiler. ${K8(284)}</li>
    <li><strong>Nöromüsküler bloker (NMB) yasağı:</strong> NMB’lerin hiçbir anestezik, analjezik veya sedatif özelliği yoktur; solunum desteği kesilirken hastanın solunum çabasını veya agonal hareketlerini gizleyip aileyi "rahatlatmak" amacıyla NMB uygulamak kesinlikle kabul edilemez çünkü sıkıntı belirtilerini maskeleyip yeterli opioid/sedatifle acının giderilmesini önler — olağanüstü istisnalar dışında yaşam sonu desteğin çekilmesinde NMB asla kullanılmamalıdır. ${K8(284)}</li>
  </ul>

  <h3>Destek çekilmeden önce yatak başı görüşmesi</h3>
  <p>AMA’nın 1996 derlemesinde hastaların önem verdiği konular arasında nerede ve ne zaman ölecekleri üzerinde söz sahibi olmak, ağrı ve nefes darlığının giderilmesi, kaygı ve depresyonun yönetimi bulunur. Bakımın mali yükü ile yaşam sonundaki tedavi seçeneklerini koruyabilmek de hasta için önemli olabilir. ${K8('283')}</p>
  <p>Yaşam desteğine başlamamak ile başlanmış bir tedaviyi geri çekmek, hasta yakınlarına ve hekime farklı hissedilebilir. Daha önce ölümün önlenmesi iyiliğin ana ölçütü sayıldığında, cihazı durdurmak hekimin ölümden sorumlu tutulacağı kaygısını doğuruyordu. Hastanın tedaviyi reddetme hakkının tanınması bu ikilemin değerlendirilmesini değiştirdi. ${K8('283')}</p>
  <p>Orantılılığı tartarken yalnız fizyolojik yanıtı sormayın. Bir tedavinin tıbbi, sosyal ve ruhsal yararını, bunlara karşılık gelen yükleri hastanın nasıl değerlendirdiğini öğrenin. Hekim tıbbi yarar beklese bile karar verebilen hasta hayat kurtarıcı bir tedaviyi reddedebilir. Aynı değerlendirme yoğun bakımda ve organ bağışı öncesi ameliyathanede geçerlidir. ${K8('283')}</p>
  <p>Miller, destek çekilmesini yalnız cihaz kullanımı konusunda deneyim gerektiren bir işlem olarak ele almaz. Ekibin ölmekte olan hastada beklenen değişiklikleri tanıması, belirti tedavisi yapabilmesi, aileye danışmanlık vermesi ve mahremiyete saygı göstermesi gerekir. Dini ve kültürel tercihlerle uyumlu bir ortam hazırlamak bu bakımın parçasıdır. ${K8('283–284')}</p>
  <p>Önce hastanın fizyolojik durumunu, hangi desteğe ne ölçüde bağımlı olduğunu ve bilinç düzeyini değerlendirin. Analjezi ve sedasyon tercihlerini öğrenin. Aile görüşmesinde kimin hastanın yanında kalmak istediğini ve mahremiyet gereksinimini sorun. Yeni hedefleri belirledikten sonra mevcut tedavi talimatlarını tek tek gözden geçirin. ${K8('284')}</p>
  <p>Sadece fizyolojik işlevi sürdüren bir tedavi çekilebilirken hastaya rahatlık sağlayan tedaviler genellikle sürdürülür. Aileye, desteğin çekilmesiyle gözleyebileceği fiziksel ve zihinsel değişiklikleri önceden açıklayın. Ölümün ne kadar çabuk geleceğine ilişkin kesin bir beklenti oluşturmayın. Desteğin kesilmesinden sonra hasta bir süre daha yaşayabilir. ${K8('284')}</p>
  <p>Sıvı ve beslenme desteği ayrı bir görüşme gerektirebilir. Damar yolu veya enteral erişimin açılması ve sürdürülmesi komplikasyona ya da sıkıntıya yol açabilir. Destek kimi zaman ölme sürecini uzatır. Buna karşılık besleyebilmek aile ve bakım ekibi için hastaya bakmayı sürdürmenin somut bir işareti olabilir. Bu anlamı öğrenmek, terk edilme duygusunu konuşmayı kolaylaştırır. ${K8('284')}</p>
  <p>Ağrı ve dispne için verilen ilaçları değerlendirirken hedeflenen etkiyi açıkça belirtin. Hastanın sıkıntısı giderilirken solunumun baskılanması öngörülebilir. Çift etki ilkesi bu riskin farkında olarak semptom tedavisi yapmayı açıklar. Ölümün bizzat amaçlandığı bir uygulama için aynı etik gerekçe kullanılamaz. ${K8('284')}</p>
  <h3>Sürekli sedasyon kararında hangi belirsizlikler vardır?</h3>
  <p>Semptom ortaya çıktıkça verilen ilaçların etkisi yetersiz kalırsa hasta veya uygun vekiliyle başka bir hedef görüşülebilir. Derin sürekli sedasyonda intravenöz infüzyonla hasta ölümüne dek bilinçsiz tutulur. Burada tartışılan karar yalnızca gerektiğinde verilen bir dozun artırılması değildir. Hasta geri kalan zamanını bilinçli geçirme olanağından vazgeçmektedir. ${K8('284')}</p>
  <p>Terimlerin ve uygulamaların standartlaşmaması, sonuç araştırmalarının azlığı ve hekimin niyetinin dışarıdan değerlendirilmesindeki güçlük etik tartışmayı besler. Bazı eleştiriler sürekli bilinçsizliğin kişiliği ifade etme olanağını kalıcı olarak ortadan kaldırmasına odaklanır. Bazı çalışmalarda hekimlerin ölümü hızlandırmayı da amaçladıklarını bildirmesi, niyetin açıkça sorgulanmasının önemini gösterir. ${K8('284')}</p>
  <p>Yalnızlık, korku ve ruhsal kriz fiziksel bir belirti kadar ağır yaşanabilir. Bununla birlikte yalnız varoluşsal sıkıntı nedeniyle sürekli sedasyon konusunda meslek kuruluşları ortak bir tutum almamıştır. AAHPM ve ACP bu özel gerekçe için açık görüş bildirmez. VHA olasılığı bütünüyle dışlamasa da kullanım aleyhindeki gerekçelere ağırlık verir. Çocuklarda karar ayrıca tartışmalıdır. ${K8('284')}</p>
  <p>Hasta zaten nöromüsküler bloker alıyorsa Miller olağanüstü durumlar dışında sürdürülmemesini önerir; ekstübasyon öncesi mevcut bloğun yönetimi <a href="#/dersler/agri/02b">Ders 02b</a>’dedir. ${K8('284')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41b-cied">
  <h2>CIED deaktivasyonu, HDİ / ötanazi ve organ bağışı etiği</h2>
  <p class="intro">Yaşamının sonuna yaklaşan hastalarda implante edilebilir kardiyak elektronik cihazların (CIED) devre dışı bırakılması, hekim destekli intihar (HDİ) ile ötanazi ayrımı ve organ bağışında ölüm tanımı özel etik hassasiyet gerektirir. ${K8('284–287')}</p>

  <div class="tbl-wrap"><table class="tbl"><caption>Yaşam sonunda ICD hakkında üç ayrı gözlem</caption>
    <thead><tr><th scope="col">Çalışmada sorulan soru</th><th scope="col">Bulguyu nasıl okumalı?</th></tr></thead>
    <tbody>
      <tr><td>MADIT II’de son günlerinde birden fazla şok aldıktan sonra ölen hastaların kaçında ICD kapatılmıştı?</td><td>Bu grupta oran %15’ti. Payda, çalışmadaki bütün ICD taşıyıcıları değildi. ${K8(284)}</td></tr>
      <tr><td>Ölümden sonra cihaz kayıtlarına bakıldığında son 24 saatte ne sıklıkta şok saptandı?</td><td>İncelenen hastaların %31’inde şok kaydı vardı. Bu, hasta yakınlarının hatırladığı olaylara dayanan bir anket değildi. ${K8(284)}</td></tr>
      <tr><td>Başka bir çalışmada hastaların ne kadarı yaşam sonunda cihazın devre dışı bırakılmasını görüşmüştü?</td><td>%27. Ölçülen sonuç, cihazın kapatılması değil, bu seçeneğin gündeme gelmesiydi. ${K8(284)}</td></tr>
    </tbody></table></div>
  ${sekil('cied', 'ICD şokları için ayrı bir karar', K8('284–285'))}

  <div class="cols">
    <div class="card">
      <h3>CIED/ICD ve HDİ–Ötanazi ayrımı</h3>
      <ul>
        <li><strong>ICD şok yükü ve "biyofikstür" yanılgısı:</strong> İmplantın bedenin ayrılmaz parçası sayılması ("biyofikstür") itirazına karşın kalp pilini veya ICD’yi yetkin hasta ya da vekil talebiyle devre dışı bırakmak mekanik ventilatörü kapatmakla etik olarak eşdeğerdir; ancak DNAR kararı otomatik ICD deaktivasyon talebi sayılmaz ve ayrıca görüşülmelidir. ${K8('284–285')}</li>
        <li><strong>HDİ ve ötanazi:</strong> HDİ’de hekim, yetkin hastanın kendi isteğiyle kendisinin uygulayacağı ilacı/reçeteyi sağlar. ${K8(285)} Ötanazide ise letal ilacı hekim veya başka bir kişi doğrudan uygular. ${K8(285)} Halkın ve hastaların HDİ/ötanazi tercihleri ile yaşam sonu bakımda çalışan hekimlerin görüşleri belirgin biçimde ayrışabilir. ${K8(285)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Beyin ölümü ve KÖB (DCD) etiği</h3>
      <ul>
        <li><strong>Beyin ölümü (BD):</strong> 1968 Harvard Ad Hoc Komitesi ve 1980 Tekdüze Ölüm Tanımı Yasası uyarınca sedatif ilaç, nöromüsküler bloker ve hipotermi yokluğunda beyin sapı dahil tüm beynin tüm işlevlerinin geri dönüşsüz kaybıdır; <em>Aden Hailu</em> davasında ölçütleri karşıladığı bildirilen hastanın ölüm ilanına itiraz edilmiştir. ${K8(286)} Anestezist donör bakımından önce ölüm tanı belgesini ve beyanın dayandığı tanı ölçütlerini bizzat denetlemelidir (herhangi bir çelişki varsa bağış ertelenir). ${K8(286)}</li>
        <li><strong>Kardiyak ölüm sonrası bağış (KÖB / DCD):</strong> IOM (1997 ve 2000) raporlarında ele alındığı üzere, dolaşımın geri dönüşsüz durmasını beklemek için gereken süre (bazı protokollerde 2 dakika, en az bir merkezde birkaç saniye) ve organları korumak için ölüm öncesi verilen ilaçların donöre getirdiği risk önemli etik tartışma alanlarıdır. ${K8('286–287')} Bir kişiyi diğerine yarar sağlamak için öldürme yasağı gereği ölmekte olan hastanın çıkarı asla alıcı lehine feda edilemez ve yaşam sonu bakım/KÖB sürecinde deneyimsiz anestezist bu işlemlere katılmamalıdır. ${K8('286–287')}</li>
      </ul>
    </div>
  </div>

  <h3>Cihaz tedavisini hasta konuşabilirken ele almak</h3>
  <p>Şok tedavisini sürdüren hasta yaşamının son saatlerinde yaşadığı acıyı anlatamayabilir. O anda kapatma için gereken ekipman veya deneyime hemen ulaşmak da mümkün olmayabilir. Bu yüzden görüşmeyi ilk ağrılı şoka bırakmak hastanın isteklerini öğrenmek ve uygulamak için eldeki fırsatı kaçırabilir. ${K8('284–285')}</p>
  <p>Bazı yazarlar implante edilen bir cihazın artık bedenin ayrılmaz parçası olduğunu öne sürer. Miller bu görüşü, işlevini veya hasta için yararını kaybettiğinde çıkarılabilen yapay eklem, göz içi lensi ve ilaç verme cihazlarıyla karşılaştırır. İmplantasyonun kendisi, hastayı o aygıtın sunduğu tedaviyi ömür boyu kabul etmekle yükümlü kılmaz. ${K8('285')}</p>
  <p>Bir hasta kalp piline, bir başkası mekanik ventilasyona bağımlı olabilir. Her iki desteğin çekilmesinden sonra da ölüm hızla gelebilir. Etik değerlendirmede önemli olan hastanın artık istemediği tedavinin belirlenmesi, kararı kimin hangi bilgiyle verdiğinin anlaşılması ve ortaya çıkabilecek rahatsızlık için konfor planı hazırlanmasıdır. ${K8('285')}</p>
  <p>Birleşik Krallık, Avrupa ve Kanada’daki kardiyoloji, ritim ve palyatif bakım kuruluşlarının aktarılan görüşleri, yaşam sonunda cihaz deaktivasyonunun hastayla konuşulması yönündedir. Görüşmede karar kapasitesi ve bilgilendirilmiş onam değerlendirilir. Cihazla ilgili irade ayrıca öğrenilmeden bir DNAR belgesine dayanarak şok tedavisinin durdurulması bu süreci atlar. ${K8('285')}</p>
  <h3>Yaşam sonu tercihlerini sayılarla okuma</h3>
  <p>Hekim destekli intihar ile ötanaziyi ayırırken talebin kimden geldiğini, kişinin kararını iletebilmesini ve eylemi kimin gerçekleştirdiğini sorun. HDİ tanımında kişinin kendi isteğini ifade etmesi ve ilacı kendisinin uygulayabilmesi gerekir. Ötanazi tanımında uygulayan başka bir kişidir. Her iki tanımda da ölüm amaçlanır. İstenmeyen bir desteği çekmenin amacı ise o tedavinin yükünü sonlandırmaktır. ${K8('285')}</p>
  <p>Kitabın anlattığı dönemde Hollanda, Belçika ve Lüksemburg her iki uygulamaya, Almanya ve İsviçre ise HDİ’ye izin veren ülke örnekleridir. Kolombiya hakkındaki haberlerin iki kavramı karıştırabildiği belirtilir. Bir uygulamayı değerlendirirken haber başlığındaki adlandırma yerine kişinin talebini ve eylemin kim tarafından yapıldığını tanımlamak gerekir. ${K8('285')}</p>
  <p>Miller’ın 2018 dönemine ait ABD örneklerinde Oregon, Washington, Montana, Vermont, Colorado, Kaliforniya ve Columbia Bölgesi HDİ’ye izin verilen yerler arasında sayılır. Kitap diğer eyaletlerden 37’sinde açık yasak, dördünde özgül düzenleme bulunmadığını aktarır. New Mexico ve Hawaii’deki yasama tartışmalarını da örnek verir. Bunlar kitabın yayıma hazırlandığı dönemin hukuk verileridir. ${K8('285')}</p>
  <p>Kitabın ABD örneğinde ötanazi hangi koşulda olursa olsun yasaktı. HDİ tartışması ise eyalet düzeyinde yürüyordu. New Mexico’da girişim 2017’de kabulün eşiğinde kaldı. Hawaii’de Mart 2018’de eyalet temsilciler meclisinden geçti. Bir tasarının tek meclisten geçmesi ile yürürlükteki uygulama aynı bilgi değildir. ${K8(285)}</p>
  <p>HDİ’yi savunanlar ölümün koşullarını belirlemede mahremiyet ve özerkliğe önem verir. Kontrolün veya değer verilen etkinlikleri sürdürme olanağının yitirilmesi, onur kaybı ve giderilemeyen belirtiler hastaların kaygıları arasındadır. Karşı görüş, ölümün tıbbileştirilmesiyle hekim ve hasta arasında çıkar çatışması ya da güven kaybı gelişebileceğini vurgular. ${K8('285')}</p>
  <p>Maddi güçlüğü olan, yaşlı veya engelli bir kişi yeterli palyatif ve sosyal desteğe erişemiyorsa seçim özgürlüğü zayıflayabilir. Daha ucuz bir seçeneğin uzun vadeli bakım gereksinimlerinin önüne geçmesi özellikle kaygı uyandırır. Kitap, incelediği dönemde düzenleme bulunan yerlerde sistematik kötüye kullanımı gösteren kanıtın yetersiz olduğunu bildirir. Bu gözlem her bireyde baskının dışlandığı anlamına gelmez. ${K8('285–286')}</p>
  <p>ABD anketlerinde katılımcıların üçte ikisinden fazlası HDİ’nin yasallaşmasını, yaklaşık %70’i ötanazinin yasallaşmasını desteklemiştir. Onkoloji hastalarının yaklaşık %65’i yaşam sonu bakımında böyle bir seçeneği istemiştir. Yoğun bakım, onkoloji ve palyatif bakım hekimleri arasında karşı çıkış belirgindir. Bir grubun yanıtını tek bir hastanın tercihine genellemek güvenilir olmaz. ${K8('285')}</p>
  <p>Oregon’un 1997’de başlayan programının 2015 verilerinde hastaların %78’i 65 yaşın üzerinde, %72’si kanser hastasıydı. Sigortalı olanların oranı %99,2’nin üzerindeydi. Hospis bakımına kayıtlı olanlar %92,2 idi. Başvuranlar arasında beyaz, eğitim ve ekonomik düzeyi görece yüksek kişilerin daha sık temsil edildiği bildirildi. ${K8('285')}</p>
  <p>Kitabın aktardığı toplam 1545 reçete alıcısının %36’sı ilacı hiç kullanmadı ve altta yatan hastalığı nedeniyle öldü. Bazıları beklenenden uzun yaşadı. Programa katılma nedenlerinde özerklik kaybını bildirenlerin oranı %92’nin üzerindeydi. Seçeneğin varlığının bazı erken ölümleri önleyebileceği görüşü bir yazar yorumudur. Bu veriler tek başına bir nedensellik göstermez. ${K8('285–286')}</p>
  <h3>Ölüm belirlemesi ve bağış kararını ayırmak</h3>
  <p>Mekanik ventilasyon ve resüsitasyon olanakları geliştikçe kalp atımı ve solunumun gözlenmesi, ölümün ne zaman gerçekleştiği sorusunu her durumda yanıtlayamaz oldu. Harvard komitesinin tartıştığı iki dayanak, kardiyorespiratuvar işlevlerin geri dönüşsüz kaybı ve beyin sapı dahil tüm beyin işlevlerinin geri dönüşsüz kaybıdır. ${K8('286')}</p>
  <p>1968 önerisinin iki gerekçesi vardı. Ölüm belirlenince makinelerle desteği sonlandırmak yas sürecine olanak verir ve kaynakları yararlanabilecek hastalara ayırır. Ayrıca dolaşım henüz durmadan organ bağışı mümkün olabilir. Ölüm ilanı miras, vergi, cenaze ve ceza soruşturması gibi sonuçlar da doğurduğu için eyaletler arasında tutarlı bir tanım aranmıştır. ${K8('286')}</p>
  <p>Göğsü ventilatörle hareket eden bir kişinin öldüğünü anlamak ailesi için güç olabilir. Yakınlar sevdikleri kişinin ölümü hakkında doğru ve dürüst bilgi için hekime güvenir. Nörolojik ölçütlerin karşılanmış olması toplumsal belirsizliği tek başına gidermeyebilir. Nevada’da Aden Hailu’nun ölüm ilanına itiraz edilmesi bu güçlüğe örnektir. ${K8('286')}</p>
  <p>Kaynak, geri döndürülebilir karıştırıcılar dışlandıktan sonra kortikal işlev ve beyin sapı reflekslerinin yokluğunun klinik değerlendirilmesini, ayrıca serebral kan akımının bütünüyle yokluğunu gösterebilen incelemeleri anlatır. Beyin ölümü beyanını doğrulamak ve bağış için hasta ya da vekilin onamını doğrulamak ayrı sorumluluklardır. ${K8('286')}</p>
  <p>Dolaşımın durmasından sonra bağışta hasta hem yaşam desteğinin çekilmesini hem de ölümünden sonra organ bağışını ister. İki kararın önceden konuşulması bilgilendirilmiş onama zaman ayırır ve organın iskemi süresini kısaltabilir. Ancak alıcı açısından yararlı bir zamanlama, ölüm gerçekleşmeden önce donörü ek riske sokmayı haklı çıkarmaz. ${K8('286–287')}</p>
  <p>1997 ve 2000’deki incelemeler, asistoliyle organ alımı arasındaki zamanın yanı sıra ölümden önce verilecek ve yalnız organı korumaya yönelik ilaçların kimin yararına olduğunu gündeme getirdi. Hastanın organlarını bağışlama arzusu değerlidir. Bununla birlikte ekip, henüz hayatta olan kişiye karşı sorumluluğunu o kişinin olası donör sıfatından bağımsız olarak sürdürür. ${K8(286)}</p>
  <p>Asistoliden sonra bilincin hızla kaybolması ile geri dönüşsüz beyin hasarının ortaya çıkması aynı an değildir. Farklı merkezlerin bildirdiği bekleme süreleri bu belirsizlik bağlamında okunmalıdır. Yalnız organı korumak amacıyla ölümden önce yapılacak bir müdahaleyi değerlendirirken donörün o müdahaleden göreceği yükü ayrıca ele alın. ${K8('286–287')}</p>
  <p>Beyin ölümü ölçütleri açıkken bile tanı hatası bildirilmiştir. Dolaşım sonrası bağışta ortak klinik ölçütler üzerinde uzlaşma daha az olduğundan hata kaygısı artar. Güven kaybı gelecekteki bağışları da azaltabilir. Anestezist hastanesinin etik bağış politikaları geliştirmesine katkıda bulunabilir. Doğrudan görev almak ise yaşam sonu deneyimi ve ilgili etik, tıbbi ve hukuki konulara hâkimiyet gerektirir. ${K8('287')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41b-ret">
  <h2>Araştırma etiği, infazlara katılım ve vicdani ret</h2>
  <p class="intro">Klinik araştırmalarda bireyin refahı her zaman bilim ve toplum çıkarının üstünde tutulur; hekimlerin infazlara katılımı meslek örgütlerince kesin biçimde reddedilirken vicdani ret ise yerleşik mesleki standartlarla sınırlıdır. ${K8('287–289')}</p>



  <ul>
    <li><strong>İnsan araştırmaları:</strong> İnsan denek araştırması üç ilkeye uyar: özerkliğe saygı, yarar (fayda) ve adalet. ${K8(287)} Tutuklularda ve hastanede yatanlarda durumsal zorlamadan (bakımın aksamasından korkarak "gönüllü" olma baskısı) kaçınılmalıdır; ağrı ve bulantı çalışmalarında etkili standart tedavi varken salt plasebo yerine aktif karşılaştırıcı ve hızlı kurtarma analjezisi kullanılır; Miller, ABD uygulamasını anlatırken ≥7 yaş çocukta yaşına uygun <em>katılma onayının (assent)</em> arandığını belirtir. ${K8('287–288')}</li>
    <li><strong>Hayvan araştırmaları (3R):</strong> Russell ve Burch (1959) insancıl muameleyi nitelikli araştırmanın koşulu saymıştır; araştırmacılar <strong>Üç R</strong>’ye uyar: <em>Replacement</em> (canlı olmayan ikame arama), <em>Reduction</em> (hayvanı yalnız gerektiğinde kullanma) ve <em>Refinement</em> (ızdırabı en aza indirme); 1985 düzenlemeleriyle ABD’de protokoller IACUC (Kurumsal Hayvan Bakım ve Kullanım Komiteleri) tarafından denetlenir. ${K8(288)}</li>
    <li><strong>İnfazlara hekim katılımı:</strong> AMA (1980) hekimlerin ölüm cezasına herhangi bir biçimde katılmasını (doğrudan yardım veya gözetim dahil) etik dışı sayar; 2010’da Amerikan Anesteziyoloji Kurulu (ABA) ölümcül enjeksiyona katılan hekimlerin kurul sertifikasının veya diplomat statüsünün iptalini içeren disiplin yaptırımları uygulayabileceğini açıklayan ilk hekim örgütü olmuştur (kitaptaki itirazlar: devlet adına hareket, kaygan zemin, ahlaki çözülme). ${K8(288)}</li>
    <li><strong>Vicdani ret:</strong> ASA, BMA ve Hastings Merkezi kişisel ahlaki veya dini değerlerle ciddi çelişki doğduğunda (ör. DNAR uygulaması, kürtaj, HDİ) klinisyenin bakımdan çekilme hakkını tanır; ancak bilgilendirilmiş rıza gibi yerleşik standartlara itiraz makul değildir. ${K8(289)} ABD Sağlık ve İnsan Hizmetleri Bakanlığı (HHS 2018) hekim vicdani ret korumasını genişleten düzenlemeler yaparken, Ontario’da bir mahkeme hekimlerin itiraz ettikleri yasal tedaviler için bile hastayı başka bir hekime "etkili sevk" (effective referral) etmesini din özgürlüğüne meşru ve makul bir sınır saymıştır. ${K8(289)}</li>
  </ul>

  <h3>Araştırma onamında gönüllülüğü değerlendirmek</h3>
  <p>Klinik bakımda müdahalenin gerekçesi tek hastanın yararıdır. Araştırmada kazanılacak bilgiden gelecekteki hastalar yararlanabilirken katılımcıya doğrudan yarar düşmeyebilir. Sağlıklı gönüllü çalışmaları ve esas amacı toksisiteyi değerlendirmek olan faz I kanser araştırmaları buna örnektir. Çalışmaya davet edilen hastaya tedavi olma beklentisi verilmesi bu ayrımı bulanıklaştırır. ${K8('287')}</p>
  <p>Araştırmacının terfi, prestij veya mali kazanç beklentisi ile kurumun ya da sponsorun çıkarı, gönüllüyü koruma sorumluluğunu ve sonuçların tarafsız yorumlanmasını etkileyebilir. Bu nedenle onam görüşmesinde girişimin yarar ve riskleri yanında olası ticarileşme, maddi ilişkiler ve gerçek ya da dışarıdan algılanabilecek çıkar çatışmaları da açıklanır. ${K8('287')}</p>
  <p>İkinci Dünya Savaşı sonrası Nürnberg ve Helsinki metinleri insan üzerinde araştırmanın sınırlarını belirledi. Fox ve Beecher’ın aktarılan gözlemleri araştırmacıların ilkeleri bilmelerinin onlara her zaman uyduklarını göstermediğini ortaya koydu. ABD’de 1974 yasasıyla kurulan komisyon insan araştırmalarının bağımsız kurul incelemesine uzanan kurumsal yapının temelini attı. ${K8('287')}</p>
  <p>Özerkliğe saygı, kararları başkalarının etkisine açık katılımcının ayrıca korunmasını gerektirir. Gönüllü araştırmaya hiç katılmamayı seçebilmeli ve başladıktan sonra ceza görmeden ayrılabilmelidir. Tutuklu için barınma koşullarının, hastanede yatan kişi için bakım kalitesinin karara bağlı olduğu duygusu, açık bir tehdit bulunmasa bile baskı yaratabilir. ${K8('287')}</p>
  <p>Ödeme gönüllünün reddetme özgürlüğünü bozmayacak düzeydeyse kabul edilebilir. Çok yüksek bir ödül, kişinin dışlanmasına neden olacak sağlık bilgisini saklamasını teşvik edebilir. Bu durumda iki ayrı zarar ortaya çıkar. Katılımcı öngörülenden fazla risk alır, araştırmacı da güvenilir olmayan veriden sonuç çıkarır. ${K8('287')}</p>
  <p>Yarar ilkesi iyi niyetin yanında bilimsel açıdan sağlam bir tasarım gerektirir. Soru, katılımcının üstleneceği riske değmeli ve çalışma onaylanan protokole uygun yürütülmelidir. Olası fiziksel zararların yanında ruhsal, sosyal, hukuki ve mali zararlar değerlendirilir. Bulgular gecikmeden ve doğru bildirilir. Katılımcıya zarar kuşkusu doğduğunda çalışma durdurulur. ${K8('287')}</p>
  <p>Adalet, bir grubun çalışmanın yükünü taşıyıp olası yararlarına erişimden dışlanmamasını gerektirir. Anestezi araştırmasında bunun kadar somut bir başka yükümlülük de etkili tedaviyi esirgememektir. Ağrı veya bulantı için etkin tedavi biliniyorsa karşılaştırmayı etkin seçenekler arasında yapın. Hasta istediğinde kurtarma analjezisi veya antiemetik sağlayın. ${K8('287')}</p>
  <p>Bir çocuk otorite karşısında itirazını saklayabilir. Akut hastalıkta hızlı karar baskısı anlamayı güçleştirir. Öte yandan karar verebilecek bir çocuğu yalnız yaşı nedeniyle görüşmeden dışlamak da özerkliğini zedeler. Katılma onayını çocuğun anlayacağı biçimde alın. Özellikle doğrudan yarar beklenmeyen araştırmada çocuğun karşı çıkışına saygı gösterilmesini savunan etikçiler vardır. ${K8('287–288')}</p>
  <h3>Hayvan deneyinin gerekçesi ve denetimi</h3>
  <p>Russell ve Burch’ün yaklaşımında hayvana insancıl muamele yüksek nitelikli araştırmanın da koşuludur. Acı, korku veya yetersiz bakım hayvanın zarar görmesine yol açar. Beklenen bilimsel yarar bu zararlarla birlikte değerlendirilir. Temiz barınma koşulları ve uygun veteriner bakımı sağlanması araştırmacının sorumlulukları arasındadır. ${K8('288')}</p>
  <p>Hayvan deneyleri üzerine tartışmanın iki ucunda farklı kabuller vardır. Bir uçta tıbbi ilerlemenin deneylere bağımlı olduğu için ahlaki çekincelerin yersiz kaldığı ileri sürülür. Diğer uçta hayvanın deneye alınması insandakiyle aynı ahlaki ağırlıkta görülür. Miller, bu iki görüşün de tek başına hangi araştırmanın savunulabilir olduğunu açıklamaya yetmediğini belirtir. ${K8(288)}</p>
  <p>Hayvanların acıyı algılayabilmesi yanında beklenti, korku ve haz yaşayabilmesi de önemlidir. Pek çok biyoetikçi, bu farkındalığın hayvanın çıkarlarına ahlaki ağırlık kazandırdığını savunur. Acı yalnız deney sırasında ortaya çıkmaz. Hastalık, korku ve barınma koşullarının yetersizliği de araştırmanın toplam yükünü artırır. Bunlar protokolün değerlendirilmesine dahil edilmelidir. ${K8(288)}</p>
  <p>ABD’de 1966 tarihli laboratuvar hayvanları refahı yasasını 1985’te komitelerin kurulmasını gerektiren düzenlemeler izledi. Komite barınma koşullarını denetler, protokolleri inceler ve onaylar. Araştırmacıya anestezi, analjezi ve ötanazi konusunda eğitim verir, toplumla ilişki kurar. Hayvana gereksiz yük getiren niteliksiz veya tekrarlayıcı deneylere izin verilmemelidir. ${K8('288')}</p>
  <p>Protokol hazırlanırken soruyu canlı olmayan bir yöntemle yanıtlama olanağı aranır. Hayvan kullanmak gerekirse sayıyı sınırlamak ve her hayvanın maruz kalacağı sıkıntıyı azaltmak ayrı yükümlülüklerdir. Bilim topluluğunun sorumluluğu tek bir deneyi incelemekle bitmez. Alternatif yöntemlerin geliştirilmesini ve kullanılmasını da desteklemelidir. ${K8('288')}</p>
  ${sekil('ret', 'Vicdani itirazda bakımın sürekliliği', K8('289'))}
  <h3>İnfazda mesleki rol ve vicdani itirazın sınırı</h3>
  <p>İnfazlara katılımı savunanlar hekimin becerisinin acıyı azaltabileceğini ileri sürer. Miller’ın ele aldığı temel itiraz, hekimin kişiye bakıyor görünürken gerçekte devlet adına hareket etmesidir. Yetkisinin bu amaçla kullanılması, hastaların hekimlik mesleğine duyduğu güveni aşındırabilir ve masum bir kişinin ölümüne katılma riskini de taşır. ${K8('288')}</p>
  <p>Anestezistlerin becerileri nedeniyle infaz için özellikle uygun görülmesi, mesleki yetkinlikle bir görevin etik olarak üstlenilebilirliğini karıştırır. Kaynak, ABD meslek kuruluşları katılımı reddetmesine rağmen araştırmalarda bazı hekimlerin böyle bir görevi kabul edebileceklerini bildirdiğini aktarır. Mesleki tutum ile bireysel tercih bu örnekte ayrışır. ${K8(288)}</p>
  <p>Toplumsal yarar gerekçesini tek başına yeterli görmek, işkence ve zorlamaya hekim katılımına karşı etik sınırı da zayıflatabilir. Sorumluluğu bütünüyle mahkemeye veya yasaya yüklemek, hekimin kendi eylemindeki payını görünmez kılar. Kitabın ahlaki çözülme dediği süreçte mahkûmun insan olarak değeri gözden kaybolur. ${K8('288')}</p>
  <p>AMA’nın 1980 tarihli katılım tanımı, ölüme doğrudan yol açan eylemlerin yanı sıra başkasının bunu yapmasına yardım etmeyi ve süreci denetlemeyi kapsar. Bu görüş doğrudan yaptırım belirlememiştir. ABA’nın 2010 açıklaması ise etik değerlendirmeye, kurulca belgelendirilmiş anestezistler için sertifika iptalini de içeren disiplin yaptırımlarını eklemiştir. ${K8('288')}</p>
  <p>Vicdani itirazın gerekçesi değerlendirilirken hekimin kişisel inancıyla birlikte meslek içinde kabul edilmiş etik standartlar ele alınır. Yerleşik bir onam sorumluluğundan kaçınmak ile üzerinde meşru etik tartışma olan bir uygulamadan çekilmeyi istemek farklı sonuçlar doğurur. Çekilme hastanın bakıma erişimi bakımından da değerlendirilmelidir. ${K8('289')}</p>
  <p>Kişisel inançların hastanın değerlerinin önüne geçmesi özellikle kadınlar, ergenler ve yaşlılar için engel oluşturabilir. Miller, 2018’de ABD’de sevki reddetme hakkını genişletme girişimine AMA’nın itirazını aktarır. Eleştirinin bir yönü hekimin kurumsal gücü ile hasta ve korkmuş kişinin kırılganlığı arasındaki farktır. ${K8('289')}</p>
  <p>Ontario kararında mahkeme aynı gerilimi sevk üzerinden değerlendirmiştir. Hekimin karşı çıktığı yasal bir tedaviye hastanın erişimini sağlama yükümlülüğü, zararı ve eşitsiz erişimi önlemek için din özgürlüğüne getirilebilen makul bir sınır olarak kabul edilmiştir. İki ülke örneği kitabın ele aldığı tarihsel tartışmayı gösterir. ${K8('289')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41b-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">İleri direktifler, ameliyathanede DNAR, yaşam sonu bakımı, CIED, organ bağışı ve vicdani ret üzerine 3 adet beşli doğru–yanlış sorusu.</p>
  <div data-viz="mtf" data-q="kl41b-1"></div>
  <div data-viz="mtf" data-q="kl41b-2"></div>
  <div data-viz="mtf" data-q="kl41b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl41b-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>İleri evre metastatik kanseri ve kalıcı DNAR direktifi bulunan, ayrıca implante edilebilir kardiyoverter defibrilatörü (ICD) olan 74 yaşındaki yetkin bir hasta palyatif bağırsak tıkanıklığı cerrahisi için ameliyata alınacaktır. Cerrah "ameliyat sırasında tüm DNAR’lar zaten otomatik iptal olur" demektedir. Perioperatif DNAR ve ICD yönetimini, ayrıca ameliyat ekibindeki bir üyenin vicdani ret bildirmesi durumunda izleyeceğiniz yolu açıklayın.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>DNAR otomatik iptal yanılgısı:</strong> DNAR direktifleri anestezi ve cerrahi için otomatik olarak askıya alınmaz (kaynakta bildirilen oran yaklaşık %60); ASA, ACS, AORN ve Joint Commission zorunlu yeniden değerlendirme önerir ve New Mexico örneğinde cerrahların iptali şart koşan uygulamayı bırakmaları gerekmiştir. ${K8('282–283')}</li>
    <li><strong>Dört adımlı DNAR görüşmesi:</strong> (1) Hastanın cerrahi/resüsitasyon hedefleri belirlenir, (2) rutin anesteziyle resüsitasyon (entübasyon, vazoaktif ilaç, DC şok, göğüs basısı) sınırı çizilir, (3) ameliyathane arrest sağkalımı (~%25) ve risk/yararları anlatılır, (4) anlaşma belgelenir; DNAR asla olağan monitörizasyon/bakımdan kaçınma gerekçesi olmaz. ${K8('282–283')}</li>
    <li><strong>ICD deaktivasyonu ayrımı:</strong> DNAR direktifi ICD tedavisinin durdurulması için otomatik bir talep sayılmaz; ancak hasta veya vekil yaşam sonu ya da ameliyat hedefleriyle bağlantılı olarak deaktivasyon isterse bu etik olarak ventilatör kesilmesiyle eşdeğerdir ve ayrıca tartışılıp belgelenmelidir. ${K8('284–285')}</li>
    <li><strong>Ekip iletişimi ve vicdani ret:</strong> Resüsitasyon anlaşması tüm ameliyathane ekibiyle paylaşılır; vicdani retçi bir üyenin çekilmesine önceden olanak tanınır; yerleşik standartlar (ör. bilgilendirilmiş onam) itiraz konusu olamaz. ${K8(283)} ${K8(289)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Ameliyathane öncesi DNAR yeniden değerlendirmesinin 4 adımını ve sonunda varılan 3 olası anlaşmayı (askıya alma / kabul edilen girişimlerle sınırlı / DNAR’ı sürdürme) bir akış şeması olarak çizin. ${K8('282–283')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> Sınav yöneticisi şu soruları sorabilir: (1) Yaşam desteğinin çekilmesi sırasında neden nöromüsküler bloker ajan kullanılmamalıdır? ${K8(284)} (2) Çift etki ilkesi ile ötanazi arasındaki ahlaki ve hukuki sınır nedir? ${K8('284–285')} (3) Beyin ölümü gerçekleşmiş bir organ donörünün bakımını üstlenmeden önce anestezistin ilk görevi nedir? ${K8('286–287')}</div>
</section>

<section class="wrap blk ders-sec" id="kl41b-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Kalıcı sağlık vekâletnamesi mahkeme vasisi dışındaki aile üyelerinin önüne geçer; vekil kendi fikrini değil hastanın isteyeceğini esas alan "ikame edilmiş yargı" ile karar verir. ${K8(282)}</li>
    <li>DNAR direktifleri ameliyathanede otomatik askıya alınmaz; 4 adımlı yeniden değerlendirme görüşmesiyle resüsitasyon sınırları belirlenip belgelenir ve ekiple paylaşılır. ${K8('282–283')}</li>
    <li>Çift etki ilkesi acıyı dindirmek için ölümü hızlandırma yan etkisi olabilen opioid/sedatif kullanımına izin verir; buna karşın solunum desteği kesilirken NMB verilmesi sıkıntıyı maskelediğinden kesinlikle kabul edilmez. ${K8(284)}</li>
    <li>Yetkin hasta/vekil talebiyle ICD/kalp pilinin kapatılması ventilatörü kapatmaktan etik olarak farksızdır, ancak DNAR varlığı otomatik cihaz kapatma talebi değildir. ${K8('284–285')}</li>
    <li>Anestezist beyin ölümü belgesini doğrulamadan donör bakımını üstlenmemelidir; ABA 2010’dan beri ölümcül enjeksiyon infazlarına katılanlar için sertifika iptalini de içeren yaptırımlar öngörmektedir. Vicdani ret yerleşik mesleki standartlarla sınırlıdır. ${K8('286–289')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="41b"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/41a">← Anestezi bakımında etik ilkeler, karar verme kapasitesi, bilgilendirilmiş onam/ret ve tıbbi hata açıklaması</a>
    <a href="#/dersler/klinik/41c">Sonraki: Perioperatif nörokognitif bozukluklar (PNKB/PND 2018 adlandırması), CAM tanısı, koruyucu stratejiler ve biyobelirteçler →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl41b-1'] = soru(
    1,
    'İleri direktifler, vekil karar vericiler ve ameliyathanede DNAR yönetimi hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C1 B8 · Talimatname, vekil ve DNAR',
    [
      {
        t: 'Sağlık bakımı kararları için verilen kalıcı bir vekâletname, mahkeme tarafından atanmış bir vasi dışındaki aile üyelerinin karar yetkisinin önüne geçer.',
        d: true,
        n: 'Doğru. Kalıcı vekâletnameyle atanan vekil, mahkeme vasisi hariç diğer aile üyelerinin yerini alır [[K8 C1 s. 282]].'
      },
      {
        t: 'Kısırlaştırma ve elektroşok tedavisi gibi özel özgürlükleri kısıtlayan işlemler vekil karar vericinin tek başına onayıyla mahkeme incelemesi olmadan yapılabilir.',
        d: false,
        n: 'Yanlış. Yoğun kültürel anlam taşıyan veya tarihsel kötüye kullanıma açık bu tür işlemler vekilce onaylanmamalı, mahkeme incelemesi gerektirmelidir [[K8 C1 s. 282]].'
      },
      {
        t: 'ASA ve Joint Commission kılavuzları, ameliyat öncesi tüm DNAR direktiflerinin anestezi süresince otomatik olarak askıya alınmasını önerir.',
        d: false,
        n: 'Yanlış. Tüm büyük kılavuzlar (ASA, ACS, AORN, Joint Commission) otomatik askıya alma yerine perioperatif yeniden değerlendirme önerir [[K8 C1 s. 282]].'
      },
      {
        t: 'Hastanın DNAR direktifine sahip olması, ameliyat sırasında pulmoner arter kateteri gibi yararlı monitörizasyon veya bakım girişimlerinden kaçınmayı gerektirir.',
        d: false,
        n: 'Yanlış. DNAR asla hastaya "bakmamak" için mazeret değildir; resüsitasyondan vazgeçmek diğer yararlı müdahalelerden kaçınma anlamına gelmez [[K8 C1 s. 283]].'
      },
      {
        t: 'Vekil karar vericilerden, kendi kişisel tercihlerine göre değil, hastanın kendisi karar verebilseydi seçeceği doğrultuda "ikame edilmiş yargı" ile hareket etmeleri beklenir.',
        d: true,
        n: 'Doğru. Vekiller ikame edilmiş yargı ilkesiyle hastanın isteyeceğini yansıtmaya çalışırlar [[K8 C1 s. 282]].'
      }
    ]
  );

  VERI.sorular['kl41b-2'] = soru(
    2,
    'Yaşam sonu bakımı, çift etki ilkesi, NMB kullanımı ve CIED deaktivasyonu hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C1 B8 · Yaşam sonu ve CIED',
    [
      {
        t: 'Solunum desteği kesilirken aileyi rahatlatmak amacıyla hastanın rahatsız edici solunum hareketlerini gizlemek için nöromüsküler bloker verilmesi uygundur.',
        d: false,
        n: 'Yanlış. NMB’lerin analjezik/sedatif etkisi yoktur; sıkıntı belirtilerini maskeleyip acının giderilmesini önlediğinden yaşam desteği kesilirken başlanmaz ve olağanüstü durumlar dışında sürdürülmez [[K8 C1 s. 284]].'
      },
      {
        t: 'Çift etki ilkesine göre, ölmekte olan hastada ağrı ve dispneyi gidermek için ölümü hızlandırma yan etkisi olsa bile yüksek doz opioid vermek etik ve yasaldır.',
        d: true,
        n: 'Doğru. Amaç acıyı dindirmekse ikincil olarak ölümü hızlandırma riski etik ve yasal kabul edilir; açıkça ölümü hızlandırmak amacıyla ilaç vermek ise ötanazidir [[K8 C1 s. 284]].'
      },
      {
        t: 'Bir hastada DNAR direktifinin bulunması, implante edilebilir kardiyoverter defibrilatörün (ICD) devre dışı bırakılması için otomatik bir talep anlamına gelir.',
        d: false,
        n: 'Yanlış. DNAR varlığı cihaz tedavisini kesmek için otomatik bir talep sayılmaz; ICD kapatılması yetkin hasta/vekil ile ayrıca görüşülüp onamlanmalıdır [[K8 C1 s. 285]].'
      },
      {
        t: 'Yetkin hasta veya vekil talep ettiğinde implante edilmiş kalp pilini ya da ICD’yi devre dışı bırakmak ile ventilatörü kapatmak arasındaki etik ayrım asgari düzeydedir.',
        d: true,
        n: 'Doğru. Her iki eylem de hastanın artık istemediği yapay tedavilerin sonlandırılmasıdır ve konfor önlemleri eşliğinde yönetilmelidir [[K8 C1 s. 285]].'
      },
      {
        t: 'Hekim destekli intiharda (HDİ) hasta kendi kendine ilaç uygularken, ötanazide ilacı hastadan başka bir kişi uygular.',
        d: true,
        n: 'Doğru. HDİ hastanın isteğiyle ilaç/reçete sağlanması ve kendi uygulamasıdır; ötanazi ise hasta dışında biri tarafından ölüme neden olmak için ilaç verilmesidir [[K8 C1 s. 285]].'
      }
    ]
  );

  VERI.sorular['kl41b-3'] = soru(
    3,
    'Organ bağışı etiği, araştırma etiği, infazlar ve vicdani ret hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C1 B8 · Organ bağışı, araştırma ve vicdani ret',
    [
      {
        t: 'Anestezist, beyin ölümü gerçekleşmiş bir organ vericisinin bakımını üstlenmeden önce beyin ölümü beyanını ve dayandığı kriterleri gözden geçirmelidir.',
        d: true,
        n: 'Doğru. Tanıyla ilgili herhangi bir çelişki varsa endişeler giderilene kadar organ bağışı ertelenmelidir [[K8 C1 s. 286]].'
      },
      {
        t: 'Hayvan araştırmalarında "Üç R" ilkesi değiştirme (replacement), azaltma (reduction) ve iyileştirme (refinement) anlamına gelir.',
        d: true,
        n: 'Doğru. Üç R; hayvanı yalnız gerektiğinde kullanmayı, ızdırabı en aza indirmeyi ve canlı olmayan ikameler aramayı ifade eder [[K8 C1 s. 288]].'
      },
      {
        t: 'Amerikan Anesteziyoloji Kurulu (ABA), ölümcül enjeksiyonla infaza katılan kurul sertifikalı anestezistlerin diplomat statüsünün iptalini de içeren disiplin yaptırımları bildirmiştir.',
        d: true,
        n: 'Doğru. ABA 2010’da infaza katılımı etik dışı sayıp diplomat statüsünün iptalini de içeren disiplin cezası öngören ilk hekim örgütü olmuştur [[K8 C1 s. 288]].'
      },
      {
        t: 'Miller’ın aktardığı ABD uygulamasında 7 yaş ve üstü çocuk araştırmaya alınırken ebeveyn izni tek başına yeterlidir.',
        d: false,
        n: 'Yanlış. Miller, ABD uygulamasını anlatırken yasal temsilci iznine ek olarak çocuğun katılma onayı için 7 yaş ve üstünü belirtir [[K8 C1 s. 287–288]].'
      },
      {
        t: 'Hekimin vicdani ret hakkı sınırsızdır ve hastadan bilgilendirilmiş rıza alma gibi yerleşik mesleki standartları reddetmek için de kullanılabilir.',
        d: false,
        n: 'Yanlış. Bilgilendirilmiş rıza gibi yerleşik standartlara itirazlar makul değildir; kürtaj veya HDİ gibi tartışmalı konulardaki itirazlar ise makul olabilir [[K8 C1 s. 289]].'
      }
    ]
  );
})();
