VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="ag02a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['tanim', 'Palyatif ve hospis'],
    ['cerrahi', 'Cerrahi ve kanser'],
    ['iletisim', 'SUPPORT ve iletişim'],
    ['protokol', 'VALUE / SPIKES / NURSE'],
    ['prognoz', 'KPR ve prognoz'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/agri/02a'] = {
    grup: 'dersler',
    eyebrow: 'Ağrı · Bölüm 2 · Ders 02a · Miller ek',
    baslik: 'Palyatif ve hospis bakımı, ciddi hastada cerrahi kararları, kanser rekürrensi ve yapılandırılmış iletişim (SPIKES/VALUE)',
    lede: `Palyatif bakım yaşamın yalnızca son günleriyle sınırlı olmayıp ciddi hastalığın her evresinde bulguları ve maliyeti azaltır; yapılandırılmış iletişim araçları (Best Case/Worst Case, VALUE, SPIKES, NURSE) hasta hedefleriyle uyumlu bakımı destekler. ${K8('62–75')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="ag02a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="ag02a-tanim">
  <h2>Palyatif bakım ve hospis: tanımlar, ekip, YBÜ entegrasyonu ve sonuçlar</h2>
  <p class="intro">DSÖ ve İleri Palyatif Bakım Merkezi (CAPC) palyatif bakımı, herhangi bir yaş ve evredeki ciddi hastalıkta tam şifa sağlayacak tedavilerle eşzamanlı olarak fiziksel, psikososyal ve manevi acıyı önleyen ve hafifleten disiplinler arası yaklaşım olarak tanımlar. ${K8('62–63')}</p>

  ${sekil('palyatif', 'Evde hospis ziyaretinde kim ne sağlar?', `Hemşire, hasta, ayarlanabilir yatak ve bakım veren üzerindeki noktalar evde hospis hizmetlerini gösterir. ${K8(67)}`)}

  <h3>Ciddi hastalıkta bakım ne zaman başlar?</h3>
  <p>Hasta ağrısını ilk kez anlattığında henüz tanıya yönelik tedavi alıyor olabilir. Bu aşamada semptomu araştırmak, bakım verenin kaygısını anlamak ve hastanın tedaviden beklentisini sormak palyatif bakımın parçasıdır. Hasta ağırlaştıkça hastalığı değiştiren tedavinin ve rahatlatıcı bakımın göreli ağırlığı değişir. Ölümden sonra da ekibin aileyle ilişkisi yas desteği biçiminde sürebilir. ${K8('62–64')}</p>
  <p>Palyatif bakım, birden çok meslek grubunun yaptığı işi anlatır. Palyatif tıp ise bu alanda eğitim almış hekimin, ciddi hastalığın belirtilerini tedavi etmesini ve güç kararları desteklemesini de kapsayan uzmanlık dalıdır. İlk yakınma ile son bakım gereksinimi arasında keskin bir geçiş yoktur. Hasta aynı gün hem hastalığa yönelik tedavi hem de o tedavinin doğurduğu sıkıntı için yardım alabilir. ${K8('62–64')}</p>
  <h3>Hastalığın hastaya ve aileye yükünü değerlendirmek</h3>
  <p>Şekil 52.1’in merkezinde tanı kadar hastanın kim olduğu da yer alır. Aynı hastalık farklı yaş, gelişim düzeyi, engellilik, dil, eğitim ve sağlık okuryazarlığına sahip kişilerde farklı bir bakım planı gerektirebilir. Kişinin inançları, güçlü yanları, yaşam koşulları ve aile içindeki sorumluluğu görüşmede ortaya çıkar. ${K8('63')}</p>
  <ul>
    <li><strong>Hastalık ve tedavi.</strong> Birincil tanıyı ve gidişini etkileyen bulguları belirleyin. Demans, psikiyatrik hastalık veya madde kullanımı gibi ikincil sorunları, yeni gelişen deliryumu, nöbeti ya da organ yetmezliğini ayırt edin. İlaç yan etkisi, toksisite ve alerji de hastanın çektiği sıkıntıyı açıklayabilir. ${K8('63')}</li>
    <li><strong>Fiziksel işlev.</strong> Ağrı ve nefes darlığı kadar uyanıklık, biliş, hareket, yutma ve tuvalet gereksinimini sorun. İşitme ve görme kaybı, cinsel işlev, sıvı ve besin alımı, yara bakımı ve güvenli hareket edebilme hastanın hangi yardımla yaşayabileceğini belirler. Sigara ve alkol alışkanlıkları da değerlendirmeye girer. ${K8('63')}</li>
    <li><strong>Belirti taraması.</strong> Solunum ve dolaşım sorunları öksürük, ödem, hıçkırık, apne ya da agonal solunum biçiminde ortaya çıkabilir. Bulantı, kusma, ishal, karında şişlik, dirençli kabızlık, tıkanma, hazımsızlık ve yutma güçlüğü beslenmeyi bozabilir. Ağız kuruluğu ve mukozit ayrıca sorgulanır. ${K8('63')}</li>
    <li><strong>Daha kolay gözden kaçan yakınmalar.</strong> Kuru cilt, nodül, döküntü ya da kaşıntı hastanın dinlenmesini engelleyebilir. İştahsızlık, kaşeksi, yorgunluk, güçsüzlük, uykusuzluk, ajitasyon ve uyuklama işlev kaybına eşlik edebilir. Kanama, ateş veya titreme, plevral ya da peritoneal sıvı, lenfödem, inkontinans, miyoklonus, koku, terleme, baş dönmesi ve bayılma da bu taramanın parçalarıdır. ${K8('63')}</li>
    <li><strong>Psikolojik yük.</strong> Kaygı ve depresyonla birlikte öfke, umutsuzluk, yalnızlık ve suçluluk duygusunu araştırın. Hasta yük olmaktan, terk edilmekten ya da kontrolünü yitirmekten korkabilir. Hastanın kendisini nasıl gördüğü, daha önce güçlüklerle nasıl baş ettiği ve bağımsızlık duygusunu neyin koruduğu bakım hedeflerini anlamayı kolaylaştırır. ${K8('63')}</li>
    <li><strong>Sosyal yaşam ve günlük işler.</strong> Evde kişisel bakımını kimin yapabildiğini, hastanın baktığı bir yakını ya da hayvanı olup olmadığını öğrenin. Telefon ve ulaşım olanağı, maddi kaynaklar, çalışma koşulları ve çevrenin güvenliği bir planın evde uygulanabilirliğini etkiler. Sosyal destek, mahremiyet, aile içindeki roller ve bakıcının korunması ayrıca ele alınır. ${K8('63')}</li>
    <li><strong>Manevi ve hukuki gereksinimler.</strong> Kişinin yaşamına anlam veren değerleri, bağlı olduğu topluluğu ve sürdürmek istediği ritüelleri sorun. Vekâlet, ileri direktif, vasiyet, miras, velayet ve vesayet gibi işler aileyi meşgul edebilir. Manevi danışmanla görüşme ya da özel bir tören isteği hastanın kendi tercihine göre düzenlenir. ${K8('63')}</li>
    <li><strong>Kayıp ve yas.</strong> Keder ölümden önce başlayabilir. Hasta vedalaşmak, yarım kalan ilişkilerini tamamlamak, bir eşya veya düşüncesini aktarmak isteyebilir. Ölüm yaklaştığında aileyi beklenen değişikliklere hazırlama, son saatlerde destek, bildirim ve belgeleme, cenazenin nakli ve anma törenleri bakımın sonraki parçalarıdır. ${K8('63')}</li>
  </ul>
  <h3>Her klinisyenin rolü ve uzman ekibin katkısı</h3>
  <p>Şekil 52.2’deki birincil bakım becerileri anestezistler dahil her klinisyenin sorumluluğundadır. ${K8('62–65')} Hastanın ağrısını ve diğer belirtilerini ilk değerlendiren hekim tedaviyi başlatır. Temel depresyon ve kaygı yönetimi, prognozu ve tedavi hedeflerini konuşma, hastanın çektiği sıkıntıyı anlama ve resüsitasyon tercihlerini öğrenme de birincil becerilerdir. Bir uzmana başvurmak için bütün bakımın devredilmesi gerekmez. Örneğin ekip ağrıyı izlemeye devam ederken aile içindeki hedef uyuşmazlığı için uzman desteği isteyebilir. ${K8('62–64')}</p>
  <p>Uzman desteğini düşündüren sorunlar arasında dirençli ağrı ve diğer belirtiler, karmaşık keder ve varoluşsal sıkıntı vardır. Anlaşmazlık aile üyeleri arasında, aile ile çalışanlar arasında veya iki tedavi ekibi arasında çıkabilir. Sürdürülen tedavinin hastanın hedeflediği yararı sağlayamayacağı düşünüldüğünde uzman ekip, tarafların hangi sonuçtan söz ettiğini netleştirmeye yardım eder. ${K8('64')}</p>
  <p>Kutu 52.1’de yer alan disiplinler ortak bir bakım planı hazırlar. Hekim hastalıkları ve belirtileri tedavi eder, danışmanlık verir. Hemşire görev alanı içinde belirti kontrolüne katılır, psikososyal ve manevi gereksinimleri değerlendirir ve hasta ile ekip arasındaki iletişimi sürdürür. Görevlerin sınırı eğitim ve bölgesel uygulamaya göre değişebilir. ${K8('65')}</p>
  <p>Sosyal hizmet uzmanı aile ve ekiple görüşerek taburculuğun önündeki sosyal engelleri belirler ve toplum hizmetleriyle bağlantı kurar. Manevi danışman hastanın yaşadığı manevi sıkıntıyı araştırır, istediği uygulamalara ve yerel destek kaynaklarına ulaşmasını kolaylaştırır. Anesteziyoloji kökenli ağrı uzmanı, eczacı, rehabilitasyon ekibi ve psikiyatrist gereksinime göre bu çekirdek ekibe katılır. ${K8('65')}</p>
  <h3>Hizmete erişim ve bakımın verildiği yer</h3>
  <p>Palyatif sözcüğü Latincede “örtmek” anlamına dayanır. Dr. Cicely Saunders’ın 1960’larda İngiltere’de başlattığı hospis hareketi 1970’lerde ABD’ye ulaştı. Hospisin acıyı hafifletme ilkesi zamanla, yaşam beklentisi ne olursa olsun ciddi hastalığı bulunan kişilere uygulandı. ${K8('62–63')}</p>
  <p>ABD’de palyatif tıp 2006’da ayrı bir uzmanlık olarak tanındı. İlk yeterlilik sınavı 2008’de yapıldı. Anesteziyoloji, uzmanları bu alanda eğitim alabilen on daldan biridir. 2008–2017 arasında 125 anestezist sertifika aldı. Kitabın aktardığı dönemde ABD’de 7600’ü aşkın uzman vardı ve her yıl yan dal eğitimini bitirenlerin %1–2’si anesteziyoloji kökenliydi. ${K8('62–63')}</p>
  <p>Yaşlanan nüfus ve tedavideki ilerleme, birden çok kronik hastalıkla yaşayan grubun büyümesine katkıda bulunmuştur. Kitapta aktarılan ABD verilerinde tıbbi bakım harcaması 600 milyar doları aşar ve harcamaların %42’si hastaların %5’ine gider. ${K8('62–65')} Sık veya uzun yatışlar, birden fazla ek hastalık ve bir yıldan kısa yaşam beklentisi yüksek gereksinimli grupta sık görülür. Aileler yetersiz ağrı kontrolü kadar prognozu anlayabilecekleri biçimde konuşamamaktan yakınır. ${K8('63–64')}</p>
  <p>Kitabın aktardığı dönemde ülkelerin yaklaşık yarısında en az bir palyatif bakım veya hospis hizmeti vardı. Bir palyatif bakım hekimine Niue’de 1000, Çin’de 8,5 milyon, Pakistan’da ise 90 milyon kişi düşüyordu. Dünya genelinde ağrısı olanların tahminen %80’i opioidlere erişemiyordu. ${K8(64)} Opioid erişimini bağımlılık korkusu ve ulusal düzenlemeler sınırlayabilir. DSÖ’nün halk sağlığı yaklaşımı bu nedenle eğitim, ilaç bulunabilirliği ve sağlık politikasını birlikte ele alır. ${K8('64–65')}</p>
  <p>ABD’de hastane içi hizmet, ayrı yataklı birim veya konsültasyon biçiminde sunulur. Hastanelerin yaklaşık üçte ikisinde, orta ve büyük hastanelerin %85’inde ekip bildirilmiştir. Yatak sayısına göre incelendiğinde oran 300’den fazla yatağı olan hastanelerde %90, en az 50 yatağı olanlarda %67’dir. Kanser merkezlerinin %20–26’sı yataklı palyatif hizmet sunmuştur. ${K8('62–65')} New Hampshire ve Vermont’ta incelenen hastanelerin tümünde, Rhode Island’da %89’unda, Massachusetts’te %88’inde program vardır. Kuzeydoğudaki bu %88–100 aralığına karşılık Arkansas, Mississippi ve Alabama’da her üç hastaneden birinden azında program bildirilmiştir. Geri ödeme kısıtları, hospise henüz uygun olmayan bir hastanın evinde aynı hizmeti almasını güçleştirebilir. ${K8('65')}</p>
  <h3>Yatan hastada konsültasyon neyi değiştirebilir?</h3>
  <p>Altı hastaneyi inceleyen geriye dönük çalışmada konsültasyonla ilişkili maliyet azalması yatış başına sağ taburcu olanlarda 1700 dolar, hastanede ölenlerde 5000 dolardı. Medicaid yararlanıcılarını inceleyen ayrı bir çalışmada yatış maliyeti ortalama 6900 dolar daha düşüktü. ${K8(65)} Farklı çalışmalardaki dolar tutarları toplanarak tek hasta için beklenen tasarruf hesaplanamaz. İleri kanser ve çok sayıda ek hastalık birlikte olduğunda yatışın erken döneminde görüş istenmesi daha düşük maliyetle ilişkili bulunmuştur. ${K8('65')}</p>
  <p>Konsültasyonun yararı yalnız harcama ile ölçülmez. Ekip, invazif desteğin hastanın hedeflerine hizmet edip etmeyeceği konusunda ortak bir görüş oluşmasını kolaylaştırabilir. 41.000 hastalık bir kohortta konsültasyon alanların acil bakım maliyeti, hizmet kullanımı ve 30 gün içinde yeniden yatış oranı daha düşüktü. ${K8(65)} Çalışmalarda yaşam kalitesi, belirti yükü ve bakım verenin memnuniyeti de değerlendirilmiştir. Bazı serilerde hastanede geçirilen süre ve hastanede ölüm azalırken hastane içi mortalitede artış görülmemiştir. ${K8('65')}</p>
  <ul>
    <li><strong>İlk değerlendirme.</strong> Büyük travma, sepsis ya da çoklu organ yetmezliği gibi akut tablolarla metastatik kanser, siroz ve kronik böbrek yetmezliği gibi ilerleyici hastalıkları tanıyın. İlk değerlendirmeyi hastayı tedavi eden ekip yapar. Temel hastalıkla birlikte ek bir gereksinim aranır. ${K8('66')}</li>
    <li><strong>Uzman görüşü.</strong> Aynı sorunla yeniden hastaneye gelmek, günlük işlevleri kaybetmek ya da YBÜ’de en az 7 gün kalmak ek göstergelerdir. Kontrolü zor semptom, zor bir karar veya bakım verenin destek gereksinimi, konsültasyondan ne beklendiğini somutlaştırır. ${K8('66')}</li>
    <li><strong>Uygulama modeli.</strong> Konsültatif modelde uzman ekip sorumlu hekime öneri verir. Bütünleştirici modelde bu işi cerrah veya yoğun bakım hekimi kendi olağan bakımının içinde yürütür. Hibrit model iki yolu birleştirir. Kitap bir modeli bütün hastaneler için üstün göstermemektedir. ${K8('66')}</li>
  </ul>
  <p>Cerrahi YBÜ’de erken görüşme için iki farklı fırsat vardır. Bazı hastalar acil işlemler ile yoğun bakım arasında gidip gelir, uzun yatış sırasında prognoz belirsiz kalır. Travma veya akut cerrahi hastasında ise kötüleşme çok hızlı olabilir. Bir travma serisinde erken tercih değerlendirmesi ve ekip görüşmesi, mortalite değişmeden DNR ve yaşam desteğini sonlandırma kararlarına, ölen hastalarda da daha kısa YBÜ kalışına eşlik etmiştir. ${K8('66')}</p>
  <p>Tarama yalnız bir uyarı üretirse konsültasyonun gerçekten yapılacağı kesin değildir. Cerrahi YBÜ’de 10 tetikleyicinin incelendiği bir çalışmada bir aydan uzun YBÜ yatışı, aynı hastane yatışında üçten fazla YBÜ kabulü, çoklu organ yetmezliği ve mevcut yatışta ölüm beklentisi ölçütler arasındaydı. Son karar sorumlu hekime bırakıldı ve konsültasyonlar artmadı. Kitaptaki genel yedi günlük göstergeyle bu çalışmanın bir aylık ölçütü farklı amaçlarla kullanılmıştır. ${K8('66')}</p>
  <p>Başka bir programda taramayı yoğun bakım hekimi ve palyatif ekip arasında doğrudan temas izledi. Bir yılda konsültasyon sayısı medikal YBÜ’de %113, cerrahi YBÜ’de %51 arttı. ${K8(66)} Karaciğer nakli hastalarına yönelik ayrı bir programda cerrahi YBÜ’ye kabulden sonraki 72 saat içinde aile toplantısı yapıldı. DNR kararı alınana kadar geçen süre ve YBÜ’de kalış kısaldı, mortalite değişmedi. ${K8(66)} Bu programda hasta tercihleri daha çok belgelendi ve aileler ölüm öncesinde hastalarıyla daha fazla zaman geçirebildi. Hastane yöneticilerinin, yoğun bakım çalışanlarının ve palyatif ekibin kendi hasta verileriyle birlikte ölçüt geliştirmesi önerilir. ${K8('66')}</p>
  <h3>Ayaktan destek ve hospis uygunluğu</h3>
  <p>Ayaktan klinik taburculuktan sonra takibi sürdürebilir veya hastaneye hiç yatırılmamış bir hastaya belirti yönetimi ve psikososyal destek sağlayabilir. Kliniklerin personeli ve erişilebilirliği kurumdan kuruma değişir. Temel ve arkadaşlarının 2010’daki randomize çalışmasında metastatik akciğer kanserli 151 hasta izlendi. Standart onkoloji tedavisine erken ayaktan palyatif bakım eklendiğinde yaşam kalitesi daha yüksek, depresyon daha azdı. Yaşam sonunda daha az agresif tedavi alan bu grupta sağkalım ortalama 2,7 ay daha uzundu. ${K8(67)} Evre IV akciğer kanseri ya da yüksek belirti yükünde erken başlama önerisinin ardından, ASCO 2017’de ileri kanser türlerinin tümü için erken konsültasyon önerdi. ${K8('66–67')}</p>
  <p>Sistematik derlemelerde son dönemde daha az agresif tedavi, daha az ve daha kısa hastane yatışı, daha iyi belirti kontrolü ve daha yüksek bakım veren memnuniyeti bildirilmiştir. İleri kanserde erken müdahaleleri inceleyen Cochrane derlemesinde yaşam kalitesi ve belirti yoğunluğundaki farkların büyüklüğü küçüktür. Tek bir randomize çalışmadaki sağkalım farkı bütün hastalar için beklenen bir kazanç olarak sunulamaz. ${K8('67')}</p>
  <p>Hospisin anlamı ülkeye göre değişir. ABD modelinde (Şekil 52.4) hospise geçerken küratif tedavinin yerini konfor odaklı bakım alır. Uygunluğu iki hekim onaylar. ${K8('67–68')} Takip eden hekim ile hospisin tıbbi direktörü, hastalık olağan seyrini sürdürürse yaşam beklentisinin altı ayı aşmayacağını değerlendirir. Prognozu başlangıçtaki tahmini aşan hasta yüz yüze muayenede hâlâ uygun bulunursa hizmet altmış gün daha uzatılabilir. Kanser dışı hastalıklarda altı aylık gidişi kestirmek daha güçtür. ${K8('67–68')}</p>
  <p>Kronik akciğer hastalığında bronkodilatöre zayıf yanıt, istirahatte hipoksemi, tekrarlayan acil başvuru ve hastane yatışları uygunluk değerlendirmesinde dikkate alınan bulgulardandır. Kılavuzların yoruma açık olması nedeniyle aynı hasta farklı birimlerde farklı değerlendirilebilir. Resüsitasyon tercihi ayrıca konuşulur. Hospise kabul edilmek için hastanın yazılı bir DNR emrine sahip olması gerekmez. ${K8('67–68')}</p>
  <ul>
    <li><strong>Evde sunulanlar.</strong> Hastanın seçtiği hekim, hemşire, yardımcı personel, sosyal hizmet uzmanı, manevi danışman ve gönüllüler bakımda rol alabilir. Aileye hastanın ölümünden sonra 1 yıl yas danışmanlığı sunulur. Tıbbi yatak ya da yürüteç gibi araçlarla pansuman malzemesi ve kateter gibi sarf malzemeleri anlamlı bir ihtiyacı karşılar. ${K8('67')}</li>
    <li><strong>Evde bakımın sınırı.</strong> Haftanın 7 günü 24 saat hemşireye ulaşma, sürekli evde bakım ve belirtiler denetlenemiyorsa kısa süreli yatış ayrı hizmetlerdir. Telefonla erişim, hastanın yanında sürekli bir görevli bulunacağı anlamına gelmez. Gündelik gözetim ve vesayet hizmeti bu paketin dışındadır. ${K8('67')}</li>
    <li><strong>Ödeme ve tedaviler (Şekil 52.5).</strong> Medicare hospis bakımının yaklaşık %80’ini karşılar. ABD modelinde kişi başına günlük ödeme yapılır. Hospis tanısıyla ilgisiz ilaç, yatış ve tedavi bu ödemenin kapsamı dışındadır. Palyatif radyoterapi gibi bazı tedavileri bir hospis birimi karşılayabilirken bir diğeri karşılamayabilir. Özel sigortaların çoğu benzer ölçütleri kullanır. ${K8('67')}</li>
  </ul>
  <p>1990’dan 2010’a hospis hastaları içinde kanser dışı tanıların payı %16’dan %69’a, Medicare yararlanıcıları içinde hospis hizmeti alanların payı %5,5’ten %44’e çıktı. Ancak 2010’da ortalama kalış süresi 18 gündü. Hastaların yaklaşık üçte biri kabulden sonra 1 haftadan az yaşadı. Kanser hastalarının %14,3’ü hospise ancak yaşamlarının son 3 gününde başvurdu. ${K8(68)}</p>
  <p>Aile üyelerinin %98’i hospisi başkalarına öneriyordu. 1500’ü aşkın yaslı yakının katıldığı ayrı bir ankette bakımı “mükemmel” bulanların oranı hospiste %70, olağan evde sağlık hizmetinde %50’nin altındaydı. ${K8(68)}</p>
  <p>Bir çalışmada hospiste 53–107 gün kalmak, bir diğerinde daha kısa kalışlar da tasarrufla ilişkiliydi. Kötü prognozlu kanserlerde hospis kullanımının %60’tan %80’e, kalış süresinin 2 haftadan 6 haftaya çıkması halinde yıllık tasarrufun 1,79 milyar dolara ulaşabileceği hesaplandı. ${K8('68')}</p>
</section>

<section class="wrap blk ders-sec" id="ag02a-cerrahi">
  <h2>Ciddi hastada cerrahi kararları, anestezist endişeleri ve kanser rekürrensi</h2>
  <p class="intro">Palyatif cerrahi iyileşmeyen hastalıkta semptomları ve sıkıntıyı azaltmayı amaçlar; ancak cerrah ile hasta arasında çoğu kez dile getirilmeyen örtük bir "maksimum postoperatif bakım anlaşması" varsayıldığı için ameliyat öncesi net karar araçlarına gereksinim vardır. ${K8('68–71')}</p>

  <h3>Ameliyatın başarısını hasta nasıl tanımlıyor?</h3>
  <p>Cerrah tümörü çıkarmayı, hasta ise ağrısız biçimde eve dönebilmeyi hedefliyor olabilir. İyileştirilemeyen bir hastalıkta girişim planlarken önce işlemin hangi belirtiyi hafifleteceğini ve hastanın hangi etkinliğini geri kazanmayı umduğunu konuşmak gerekir. Teknik olarak başarılı bir girişim, hasta için kabul edilemez bir işlev kaybı veya uzun bir yoğun bakım dönemiyle sonuçlanabilir. ${K8('68–69')}</p>
  <p>2004’te 1000’den fazla ileri kanser hastasını kapsayan seride 30 günlük morbidite %29, mortalite %11’di. Hastaların %80’inde belirti hafifledi. 2011’deki 227 kişilik seride aynı sonuçlar sırasıyla %20, %4 ve %90’dı. ${K8(68)} Otuz günlük sonuçlarda belirtinin hafiflemesi, morbidite ve mortalite ayrı sonlanımlardır. Bir hastanın belirtisi azalırken ameliyata bağlı bir komplikasyon da gelişebilir. Yazarlar seriler arasındaki iyileşmenin bir bölümünü ortak karara ve daha iyi hasta seçimine bağlamıştır. Bu yorum bir neden-sonuç karşılaştırmasına dayanmaz. ${K8('68')}</p>
  <p>Risk görüşmesinde yalnız komplikasyon adlarını sıralamak hastanın kendisini sonuçların içinde görebilmesine yetmez. Ameliyatın gerektireceği iyileşme süreci, bilişsel ve fiziksel işlevde olası değişiklikler, uzamış ventilasyon, diyaliz veya bakımevi gereksinimi ve eve dönme olanağı somutlaştırılır. ${K8('68–69, 71')} Aynı konuşmada ameliyatsız tedaviyle hangi bakımın sürdürüleceği de açıklanır. Her iki seçeneğin sonuçları için hastanın ek hastalıkları ve işlemin kendine özgü riskleri hesaba katılır. ${K8('68–69')}</p>
  <p>En iyi/en kötü durum aracında kalemle kâğıda çizilen her çizgi ayrı bir tedavi seçeneğidir. Uçlar iki olası yaşam deneyimini, aradaki oval klinisyenin kanıt ve deneyimine göre en muhtemel gördüğü seyri anlatır. Oval her zaman ortada durmaz. Hekim iki çizgiyi anlatırken hasta özellikle hangi sonucun kendisi için kabul edilebilir olduğuna karar verebilir. ${K8('68–69')}</p>
  ${sekil('karar', 'Aynı hasta için iki sonuç yelpazesi', `Her çizgide yıldız en iyi, oval en olası, kare en kötü sonucu gösterir. Seçtiğiniz sonucun iki tedavideki karşılığını halkalar belirtir. Dikey uzaklık bir olasılık ya da süre ölçeği değildir. ${K8(69)}`)}

  <p>Odak gruplarında yaşlı hastalar ve yakınları farklı yolları yan yana görmenin karar vermeyi kolaylaştırdığını bildirmiştir. Cerrahlar ise çizimin konuşmaya bir düzen verdiğini ve ameliyatsız seçenekte de hastanın bakımının süreceğini açıklamayı kolaylaştırdığını belirtmiştir. Bunlar aracın nasıl algılandığına ilişkin nitel bulgulardır. Araç, belirli bir hastanın kaç hafta yaşayacağını hesaplayan bir model değildir. ${K8('68–69')}</p>
  <h3>Anestezi değerlendirmesinde üç zaman noktası</h3>
  <ul>
    <li><strong>Onamdan önce.</strong> Karar verme kapasitesi aynı yatış içinde değişebilir. Onam verileceği sıradaki bilişsel durumu değerlendirin. Son kullanılan ilaçları ve kemoterapiyi, metastazları, yaraları ve işlem öncesi işlev düzeyini gözden geçirin. Nöroaksiyel blok planlıyorsanız koagülopati, trombositopeni ve nötropeniyi kontrendikasyonlar açısından değerlendirin. ${K8(69)} Prognozu bilmek hem seçilecek anestezi planını hem de hastaya anlatılan yarar ile yükü etkiler. ${K8('69')}</li>
    <li><strong>Ameliyathaneye geçerken.</strong> İntraoperatif dönemde hassas cildi koruyun ve postoperatif bulantı-kusma (POBK) profilaksisini planlayın. Ekip perioperatif resüsitasyon planını bilmelidir. Mevcut bir sınırlama geçici olarak kaldırılıyorsa önceki planın ne zaman yeniden yürürlüğe gireceğini hasta, cerrah ve hemşireyle netleştirin. Yüksek doz opioid kullananlarda analjezi gereksinimini önceden planlayın. Kronik opioid tedavisinde analjezi <a href="#/dersler/agri/01e">Ağrı 01e</a>’de ele alınır. ${K8(69)} ASA’nın perioperatif sınırlamalara yaklaşımı, onam ve DNAR değerlendirmesi <a href="#/dersler/klinik/41b">ilgili etik dersindedir</a>. ${K8('69')}</li>
    <li><strong>Derlenme ve devir.</strong> Çoğu hasta için standart ameliyat sonrası bakım uygundur. Ağrı, deliryum, bulantı ve kusma riski hastadan hastaya değişir. Devralan ekip hem mevcut tedavi sınırlamasını hem de geçici değişikliğin bitiş koşulunu öğrenmelidir. ${K8('69')}</li>
  </ul>
  <p>Ağrı uzmanı hospiste ilaç tedavisini düzenleyebilir ve girişimsel yöntemlere katkı sağlayabilir. Yoğun bakımda çalışan anestezistten hastanın hospise uygunluğunu değerlendirmesi ve aileyle evde bakım olanağını tartışması istenebilir. Ameliyathanede ise bu iki bakış, girişimin hastanın gerçek hedefini karşılayıp karşılamayacağını ekipçe tartışmayı kolaylaştırır. ${K8('64, 68')}</p>
  <h3>Kanser cerrahisinde anesteziye ilişkin kanıt nasıl okunur?</h3>
  <p>Tablo 52.1’i okurken önce çalışmanın modelini, ardından ölçülen sonucu belirleyin. Bir immün hücrenin sayısı ile etkinliği ayrı ölçümlerdir. Hayvanda bir hücre yanıtının değişmesi, hastada tümörün yineleyeceğini tek başına göstermez. ${K8(70)}</p>
  <p>Hücre kültüründe çoğalmayı ölçen bir deney, bir ilacın hastanın yıllar içindeki nüks riskine etkisini doğrudan sınamaz. İnsan çalışmasında da hangi sonlanımın izlendiğine bakmak gerekir. ${K8('69–70')}</p>
  <p>Tek bir ilacın hücresel etkisi ile anestezi tekniğinin hasta sonucuna etkisi iki ayrı araştırma sorusudur. Rejyonal yöntemlerle ilgili bazı çalışmalarda mortalite bakımından olası bir yarar bildirilmiştir. Ancak ölüm ve tümör nüksü farklı sonlanımlardır. Kitabın aktardığı meta-analizler genel ve rejyonal anestezi arasında nüks açısından kesin bir yarar veya zarar göstermemiştir. ${K8(69)}</p>
  <div class="tbl-wrap">
    <table class="tbl">
      <thead><tr><th>İlaç / Teknik (Tablo 52.1)</th><th>Antitümör konak savunması üzerine potansiyel etkiler</th><th>Klinik özet ve kanıt durumu</th></tr></thead>
      <tbody>
        <tr><td><strong>Ketamin / Tiyopental / Propofol</strong></td><td>Hayvan modellerinde doğal öldürücü (NK) hücre sayısını (propofol) ve hem sayı hem aktivitesini (ketamin, tiyopental) azaltır. ${K8(70)}</td><td>Çoğunlukla in vivo/in vitro hayvan verileridir. ${K8('69–70')}</td></tr>
        <tr><td><strong>Volatil ajanlar</strong></td><td>Hayvanda NK sitotoksisitesinin IFN uyarımını inhibe eder; insanda NK sayısını azaltır; melanom eksizyonunda lokal anesteziye göre daha kötü sonuçla ilişkilendirilmiştir. ${K8(70)}</td><td>Melanom bulgusu bir ilişkidir. Buradan volatil anesteziğin nükse neden olduğu sonucu çıkarılamaz. ${K8('69–70')}</td></tr>
        <tr><td><strong>Nitröz oksit (N₂O)</strong></td><td>Hayvanda akciğer/karaciğer metastazını hızlandırır ve hematopoietik hücre oluşumunu baskılar. ${K8(70)}</td><td>İnsanlarda kolorektal kanser cerrahisinin sonuçlarına etkisi gösterilmemiştir. ${K8(70)}</td></tr>
        <tr><td><strong>Lokal anestetikler ve COX-2 inh.</strong></td><td>Lidokain in vitro EGF reseptörünü ve tümör proliferasyonunu, ropivakain kanser büyümesini inhibe eder; COX-2 inhibitörleri hayvanda anti-anjiogenez ve anti-tümör etki gösterir. ${K8(70)}</td><td>In vitro / preklinik olumlu etkiler ileri çalışmalarla araştırılmaktadır. ${K8('69–70')}</td></tr>
        <tr><td><strong>Opioidler vs Tramadol</strong></td><td>Morfin hayvanda ve insanda hücresel immünite/NK aktivitesini, fentanil insanda NK aktivitesini inhibe eder; buna karşın <strong>tramadol</strong> hayvanda ve insanda NK aktivitesini uyarır. ${K8(70)}</td><td>Bu hücre yanıtları tek başına nüks riskini belirlemez. ${K8('69–70')}</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="ag02a-iletisim">
  <h2>İleri bakım planlaması, SUPPORT bulguları, cerrahi anlaşma ve maneviyat</h2>
  <p class="intro">Amerikan Klinisyenler Derneği kaliteli iletişimi ciddi hastalarda "düşük maliyetli, yüksek değerli bir müdahale" olarak tanımlar; buna karşın SUPPORT çalışması ve asistan/hekim anketleri gerçek klinik pratikte derin iletişim boşluklarını göstermiştir. ${K8('69–72')}</p>

  <h3>Bir direktif yazmakla ortak bir bakım planı kurmak arasındaki fark</h3>
  <p>İleri bakım planlaması, kişinin ileride karar veremez duruma geldiğinde hangi bakımı isteyeceğini önceden konuşma fırsatıdır. Hastalık ve yaşam koşulları değiştikçe önceden bildirilen tercih de değişebilir. ABD’de 1991’de yürürlüğe giren Hasta Öz Belirleme Yasası (PSDA), sağlık kuruluşlarına hastaları hakları konusunda bilgilendirme ve bu konuda politika ve eğitim geliştirme yükümlülüğü getirmiştir. Bir belgenin bulunması, onu uygulayacak ekibin hastanın niyetini anladığını tek başına göstermez. ${K8('69–70')}</p>
  <p>1995’te yayımlanan iki yıllık SUPPORT çalışmasına 5 merkezden, dokuz ileri hastalık grubunda 9105 hasta katıldı. Altı aylık mortalite %45–48’di. Çalışmanın gözlem bölümünde araştırmacılar hastanın kararı, yazılı istem ve hekimin bilgisi arasındaki uyuşmayı inceledi. Müdahale bölümünde klinisyene prognoz bilgisi verildi. Bir hemşire bilgi paylaşımını, ileri bakım planlamasını ve ağrı değerlendirmesini kolaylaştırdı. Dolayısıyla çalışma, yalnız hastalara bir form verip sonucu izlemekten daha kapsamlıydı. ${K8('70')}</p>
  <p>Daha çok karar kayda girmesine rağmen iletişim, ağrı ve kaynak kullanımı bakımından beklenen iyileşme gösterilemedi. KPR istemeyenlerin %49’unda yazılı DNR emri yoktu. İleri direktif dolduran hastaların yalnız %14’ü bu konuda hekimiyle konuşmuştu. Yatıştan 1 hafta sonra hekimlerin yalnız %25’i hastasının direktifinden haberdardı. ${K8(70)} Bu yüzdeleri birbirini izleyen basamaklar veya aynı hasta grubunun kayıpları gibi okumamak gerekir. (Atlas notu: Türkçe çeviride müdahalenin “olumsuz etkisi olmadığı” yazar; özgün SUPPORT sonucu, ölçülen sonuçlarda iyileşme olmamasıdır.) ${K8('70')}</p>
  <p>Başarılı görünen bir görüşmede bile klinisyen ve hasta “tedavi” sözcüğünden farklı sonuçlar anlayabilir. Şifa olanağı kalmayan kanserde sistemik tedavi, ışın tedavisi veya ameliyat önerildiğinde hastaların %50–75’i bu tedaviden tam iyileşme bekliyordu. ${K8(70)} Kitap bu farkın ne kadarının açıklamadan, ne kadarının bilgiyi anlamanın veya kabul etmenin güçlüğünden kaynaklandığının bilinmediğini vurgular. ${K8('70')}</p>
  <p>Erken görüşme için hastayı tanıyan bir hekimin, yaşam beklentisi yaklaşık 1 yılken, hasta henüz ayaktan izleniyor ve konuşmaya katılabiliyorken zaman ayırması önerilir. Araştırmalarda daha iyi iletişim, daha erken hospis yönlendirmesi, yaşam sonunda daha az yaşam uzatıcı girişim ve tercihle daha uyumlu bakım ile ilişkili bulunmuştur. Buna karşılık görüşme mekanik ventilasyon gereksinimine kadar ertelendiğinde hastanın sesini doğrudan duymak zorlaşabilir. ${K8('69–70')}</p>
  <h3>Ameliyatı kabul etmek ne anlama geliyor?</h3>
  <p>Bir hasta ameliyatın akut sorunu düzeltip kendisini önceki yaşamına döndüreceğini düşünebilir. Cerrah ise ameliyatı kabul etmenin, sonrasında ortaya çıkacak komplikasyonlar için en ileri yaşam desteğini de kabul etmek anlamına geldiğini varsayabilir. Bu örtük cerrahi anlaşma (<em>buy-in</em>) ulusal ankette de görülmüştür. Cerrahların yarısından fazlası ameliyat sonrası süresiz yaşam desteğini istemeyen bir hastayı ameliyat etmekten kaçınmıştır. ${K8('70–71')} Bu iki beklenti ameliyat onamında açıkça konuşulmadığında, aile daha sonra tedaviyi sınırlamak istediğinde ekipler arasında çatışma çıkabilir. ${K8('70–71')}</p>
  <p>Yüksek riskli ameliyat görüşmelerinin kayıtlarında “büyük ameliyat” ifadesini çoğu kez işlemin teknik açıklaması izler. Olağan iyileşme seyri anlatılsa da uzun süreli solunum desteği veya diyaliz gibi hastanın gündelik yaşamını değiştiren sonuçlar daha az yer bulmuştur. Yüksek riskli ameliyat geçiren hastalar üç konuda daha açık bilgi istemiştir. Ameliyatın gerekliliğini ve alternatiflerini, nasıl bir iyileşme bekleyebileceklerini ve ameliyat dönemindeki tedavi sınırlamalarını bilmek istemişlerdir. Hastanın kaygısı, bilgiyi anlamakta zorlanması, kısa görüşme süresi ve daha önce bakım hedeflerinin konuşulmamış olması bu açıklığı büyütebilir. ${K8('71')}</p>
  <p>Üç yoğun bakım birimindeki gözlemler farklı çalışma biçimlerini de kapsıyordu. Bir birimi travma cerrahları, birini cerrah ve yoğun bakım hekimleri birlikte, diğerini yoğun bakım hekimleri yönetiyordu. Cerrahlar hastanın ameliyat sonrası iyileşmesine odaklandığında yaşam desteğini çekme kararı gecikebiliyordu. Yoğun bakım ekibi ise genel prognozu ve sınırlı kaynakları gözetiyordu. Aile bu nedenle iki ekipten çelişen mesajlar duyabiliyordu. ${K8(71)} Bu gözlemler her cerrah veya yoğun bakım hekimi için değişmez bir tutum tarif etmez. ${K8('71')}</p>
  <h3>Hastanın ve yakınının sesini duymak</h3>
  <p>İletişim eğitimi tıp fakültelerinde yaygınlaşsa da öğrenilen becerilerin kalıcılığı sınırlı olabilir. Girişim için onam isteyen hekim bile resüsitasyon tercihini sormakta güçlük çekebilir. Hekimlerin %40–75’i kötü haber vermede kendini yetersiz görüyordu. Cerrahi asistanlarının yalnız %9’u palyasyon eğitimini yeterli bulurken dahiliye asistanlarının %90’ı DNR görüşmeleri için ek eğitim istiyordu. ${K8('70–71')} Bu görüşmeleri sıklıkla asistanların yürütmesi önemlidir. Kurul sınavında temel palyasyon bilgisinin aranması, asistanın zor bir aile görüşmesini yönetmek için kendisini hazır hissetmesini garanti etmez. ${K8('70–71')}</p>
  <p>Doktorun kendi açıklığını değerlendirmesiyle hastanın anladığı birbirinden ayrılabilir. Onkolog kendini açık bulurken hasta evre veya prognozu yanlış anlayabilmiştir. Bir YBÜ araştırmasında prognoz iletişimini olumlu değerlendirenlerin oranı cerrahlarda %90, yoğun bakım uzmanlarında %23, hemşirelerde %3’tü. Ayrı bir çalışmada hekimler metastatik kanserli hastaların %30’unun KPR tercihini yanlış anlamıştı. ${K8(71)} Kayıt çalışmalarında hekimlerin teknik ayrıntılara ağırlık verdiği, duygusal konulardan uzaklaştığı ve konuşmanın çoğunu kendilerinin yaptığı görülmüştür. Ailenin daha çok konuşabildiği ve destekleyici ifadeler duyduğu görüşmelerde memnuniyet daha yüksek bildirilmiştir. Kitap anestezistlere özgü karşılaştırılabilir veri vermemektedir. ${K8('71')}</p>
  <p>Virdun’un nitel meta-analizinde aileler hekime güveni, anlaşılır ve dürüst bilgiyi, ortak kararı ve empatiyi öncelikli buldu. Ortak karar vermek, aileye bütün sorumluluğu bırakmak anlamına gelmez. Hekim anlaşılır dil kullanır, karar için gereken bilgiyi sağlar ve hastayı tanımak için yakına söz verir. Hastanın ne kadar bilgi istediğini ırkı veya etnik kökeninden çıkarmaya çalışmadan kendisine sorun. İsterse kendisini temsil edecek bir vekil seçebilir. ${K8('71–72')} Bazı bakım verenler hastanın istediğinden fazla ayrıntı isteyebilir. Hastanın karar sürecine ne kadar katılmak istediği hastalığı ilerledikçe değişebileceği için tercihine yeniden dönmek gerekir. ${K8('71–72')}</p>
  <p>Maneviyat kişinin yaşamına anlam ve amaç veren, kendisini çevresine bağlı hissettiren deneyimleri kapsar. Din bunun bir parçası olabilir. Swinton’ın yoğun bakımda ölmekte olan 70 hastanın bakımını inceleyen nitel çalışmasında aileler ve klinisyenler bu boyutun ölümden önce, ölüm sırasında ve sonrasında önem taşıdığını belirtmiştir. İnançların tedavi kararını nasıl etkilediğini öğrenmek isteyen hekim, önce hastanın bu konuyu konuşmak isteyip istemediğini sorabilir. ${K8('72')} “Din ya da maneviyatın yaşamınızda nasıl bir yeri var?” sorusu bu görüşmeyi açabilir. ${K8(72)}</p>
  <p>Bir aile tanının hastadan saklanmasını istediğinde önce bu isteğin ardındaki kaygıyı empatiyle dinleyin. Ülkelerin ve ailelerin bilgiyi açıklama konusundaki alışkanlıkları değişebilir. ${K8('72–73')} Uzmanların önerdiği yaklaşım, kararı hastanın tercihine bağlamaktır. “Bu bilgiyi doğrudan siz mi almak istersiniz, yoksa önce seçtiğiniz bir yakınınızla mı konuşalım?” diye sorabilirsiniz. ${K8(72)}</p>

  ${sekil('iletisim', 'Aile tanının saklanmasını istediğinde', `Önce ailenin kaygısını dinleyin. Görüşmeye kimin katılacağını karar verebilen hastanın tercihi belirler. ${K8(72)}`)}
</section>

<section class="wrap blk ders-sec" id="ag02a-protokol">
  <h2>Yapılandırılmış iletişim protokolleri: VALUE, SPIKES, NURSE ve süreli deneme</h2>
  <p class="intro">Tüm kılavuzlar aktif dinleme, duyguyu doğrulama ve anlamanın kontrolü ilkelerinde birleşir; aile toplantılarında VALUE, kötü haberde SPIKES, yoğun duyguda NURSE ve ciddi hastalık görüşmesinde Ariadne rehberi görüşmeye yön verir. ${K8('72–74')}</p>

  <h3>Ciddi hastalık görüşmesinde hastanın önceliğinden öneriye geçmek</h3>
  <p>Ariadne Ciddi Hastalık Görüşme Rehberi’nde (Şekil 52.7) görüşmenin amacı başta açıklanır. Hasta henüz bir karar vermeye zorlanmadan, gelecekte alacağı bakımı kendisi açısından önemli olanla ilişkilendirme fırsatı bulur. Hastalığın içinde bulunduğu evreyi nasıl anladığı ve ilerisi hakkında ne kadar bilgi istediği ayrı ayrı sorulur. Bir kişi tanısını biliyor olabilir ama olası işlev kaybını henüz hiç konuşmamış olabilir. ${K8('72–73')}</p>
  <ol>
    <li><strong>Prognozun hangi yönünü anlatacağınızı seçin.</strong> Gidiş çok belirsizse bunu açıkça söyleyip hızlı ilerleme ihtimaline neden hazırlanmak istediğinizi açıklayın. ${K8(73)} Zaman hakkında makul bir tahmin varsa günler ile haftalar veya haftalar ile aylar gibi bir aralık kullanın. İşlev daha iyi öngörülebiliyorsa gündelik yaşamın nasıl güçleşebileceğini anlatın. ${K8('73')}</li>
    <li><strong>Hedef, kaygı ve güç kaynaklarını araştırın.</strong> Sağlık kötüleşirse hastanın öncelikle neyi korumak istediğini sorun. En çok kaygı duyduğu olasılığa ve onunla baş etmesini sağlayan desteğe zaman ayırın. Hasta için vazgeçilmez bir becerinin kaybı, hekim açısından küçük görünen bir işlev değişikliğinin anlamını değiştirebilir. ${K8('73')}</li>
    <li><strong>Kabul edilebilir yükü öğrenin.</strong> Daha fazla zaman kazanma olasılığı için hastanın ne ölçüde tedavi yükünü göze alabileceğini konuşun. Ailenin bu tercihleri ne kadar bildiğini sorun. Bu iki konu, ileride hasta yerine karar vermesi gerekebilecek bir yakının konuşmaya hangi noktada katılacağını belirlemeye yardım eder. ${K8('73')}</li>
    <li><strong>Öneriyi hastaya geri götürün.</strong> Duyduğunuz önceliği kendi cümlenizle özetleyin. Hastalık hakkında bildiklerinizle bu önceliği birleştirerek bir bakım önerisi sunun. Hastaya önerinin kendisine uygun gelip gelmediğini sorun, desteğin süreceğini belirtin. Görüşmeyi belgeleyin ve sonraki kararlarda rol alacak klinisyenlere aktarın. ${K8('72–73')}</li>
  </ol>
  <p>Hasta ve ailesiyle görüşürken bütün iletişim araçlarını sırayla tamamlamak gerekmez. Kaynak, kılavuzların birbirine üstünlüğünü sınayan çalışma olmadığını ve belirli bir kılavuzun hasta ya da aile sonuçlarına etkisinin seyrek incelendiğini belirtir. ${K8('72')}</p>
  <h3>Aile toplantısı, kötü haber ve duyguya yanıt</h3>
  ${sekil('protokol', 'Kötü haber görüşmesi için ortamı hazırlamak', `Kapalı kapı görüşmenin mahremiyetini, kişiler üzerindeki noktalar ise bilgi tercihini, hastanın değerlerini ve empatik yanıtı gösterir. ${K8(74)}`)}

  <p>Aile toplantısına kimlerin katıldığını açıklamak, ekibi ve aileyi birbirine tanıtmak yararlı bir başlangıçtır. Yakının hastaya şimdiye kadar ne söylendiğini kendi sözcükleriyle anlatması istenir. Ardından toplantının amacı özetlenir. Bu açılış hem bilgi boşluğunu ortaya çıkarır hem de uzun bir klinik sunumdan önce ailenin asıl sorusunun duyulmasını sağlar. ${K8('72')} YBÜ’ye yatıştan sonraki ilk 72 saatte yapılan aile görüşmeleri mortalite artışı olmadan daha kısa hastane yatışıyla ilişkili bulunmuştur. ${K8('72, 74')}</p>
  <p><strong>VALUE ile aile toplantısı (Kutu 52.2).</strong> Yakın, hastanın geçen yıl içinde neleri yapamaz hâle geldiğini anlattığında verdiği bilginin değerini belirtin (V). Üzüntüsünü kabul edin (A) ve ona sessizce kulak verin (L). Hastayı bir insan olarak tanımaya çalışın (U) ve ailenin sorularına yer açın (E). ${K8('74')} Lautrette ve arkadaşlarının 2007 çalışmasında bu görüşme yas broşürüyle birlikte uygulandı. Üçüncü ayda aile üyeleri daha az psikolojik sıkıntı bildirdi. ${K8('72, 74')}</p>
  <p><strong>SPIKES ile kötü haber (Baile, 2000, Kutu 52.3).</strong> Görüşme için geniş, sessiz ve özel bir oda seçin (Setting). Hastanın ne anladığını sorun (Perception). Ardından ayrıntıları mı, genel gidişi mi duymak istediğini öğrenin (Invitation). Bilgiyi tıbbi jargon kullanmadan paylaşın (Knowledge). Zor haberin ardından sessizliğe izin verin ve duyguyu kabul edin (Empathy). Bir sonraki adımda uzlaşın (Sequelae/Strategy). Yakını o anda ayrıntılara hazır değilse sonraki bilgilendirmenin zamanını birlikte belirleyin. Görüşmeyi kültürel tercihlere ve ailenin tepkisine göre uyarlayın. ${K8('72, 74')}</p>
  <p><strong>NURSE ile duyguya yanıt (Back, 2005, Kutu 52.4).</strong> Öfke yasla baş etmenin bir parçası olabilir. Tepkiyi kişiselleştirmeden ve savunmaya geçmeden güvenlik için gereken sınırı koyun. ${K8('72, 74')} Gördüğünüz duyguya, hastanın ne hissettiğini kesin bildiğinizi varsaymadan bir ad önerin (N). Yaşantının güçlüğünü kabul edin (U), gösterdiği çabaya saygınızı belirtin (R) ve desteğinizin süreceğini söyleyin (S). Açık bir soruyla duyguyu araştırın (E). Böylece öfkenin altında yatan korku, kayıp veya karşılanmamış beklenti dile gelebilir. ${K8('72, 74')}</p>
  <p><strong>Zaman sınırlı deneme.</strong> Bir girişimin yararı belirsizse hasta veya ailesiyle, tedavinin etkisini belirli bir sürenin sonunda birlikte değerlendirmek üzere anlaşın. ${K8('72–73')} Bu görüşmede karar verilecek konu, girişimin hastanın önemsediği sonucu sağlayıp sağlamadığıdır. ${K8('72–74')}</p>
</section>

<section class="wrap blk ders-sec" id="ag02a-prognoz">
  <h2>Resüsitasyon sonuçları, kod durumu ve prognoz belirsizliği</h2>
  <p class="intro">Hekimler yaşam sonuna yakın hastalarda sağkalımı fazla tahmin etme, YBÜ’de ise karamsar olma eğilimindedir; aileler belirsizlik açıkça ifade edilse bile aralıklar biçiminde prognoz bilgisi ister. ${K8('74–75')}</p>

  <h3>Resüsitasyon hakkında konuşurken hangi sonucu kastediyoruz?</h3>
  <p>KPR ilk kez 1960’larda ameliyat sırasında gelişen olaylar için tanımlanmış, daha sonra cerrahi alanın dışında da kullanılmıştır. İlk canlandırmadan sağ çıkma, hastaneden canlı taburcu olma, bir yıl sonra hayatta olma ve önceki işlev düzeyine dönebilme farklı sonuçlardır. Hastane içi arrest geçirenlerin yarısından fazlası ilk resüsitasyondan sağ çıkar, yaklaşık dörtte biri taburcu olur. ${K8(74)} Aile “yaşama şansı” diye sorduğunda hangi zaman noktasının ve hangi işlevin önemli olduğunu öğrenmek bu nedenle önem taşır. ${K8('73–74')}</p>
  <p>Başlangıç ritmi ve defibrilasyona kadar geçen süre hastane içi arrestin sonucunu etkiler. Sağkalım şoklanabilir ritimde %37, nabızsız elektriksel aktivitede %12, asistolde %11 olarak bildirilmiştir. ${K8('74')}</p>
  <p>Cerrahi hastalarda arrestlerin yaklaşık %85’i ameliyattan sonra gelişir. KPR sonrası taburcu olan yaşlı cerrahi hastaların yaklaşık yarısında orta veya ağır nörolojik kayıp saptanmış, %60’ı 1 yıl sonra hayatta bulunmuştur. Bu oranların paydası taburcu olabilen hastalardır. Kitapta aktarılan çalışmalarda hafif hipoterminin nörolojik yararı hastane dışı arrestte daha belirgindi. Taburcu olanları inceleyen bir çalışmanın çok değişkenli analizinde kadınların bilişsel, işlevsel ve psikiyatrik sonuçları daha kötüydü. ${K8(74)}</p>
  <p>Kod durumu konuşması hastanın genel sağlığı ve hedefleriyle başlar. Ömrünü uzatmayı öncelik sayan bir kişi, başarı olasılığı düşük bir girişimi de kabul edebilir. Aynı hastalığı taşıyan başka bir kişi bağımsızlığını korumaya öncelik verebilir ve uzun yoğun bakım yatışıyla sonuçlanabilecek bir girişimi istemeyebilir. Hekimin önerisinin bu farkı nasıl yansıttığı, kullanılacak kısaltmadan daha anlamlı bir konuşma konusudur. ${K8('74')}</p>
  <p>Kanser hastalarıyla yapılan küçük bir simülasyonda hastaya tercihini sormakla doğrudan “canlandırmayın” (DNR) emrini önermek arasında seçim bakımından belirgin fark gösterilmemiştir. ${K8(74)} Başka bir çalışmada “doğal ölüme izin verme” (AND) ifadesinin DNR’ye üstünlüğü saptanmamıştır. Bu çalışmalar tek bir en iyi görüşme biçimi belirlemez. ${K8('74')}</p>
  <h3>Tahminin doğruluğu hangi sonuca ve hangi hastaya bağlı?</h3>
  <p>Ortalama sağkalımın 4 hafta olduğu 8 çalışmada hekimlerin tahmini gerçek süreyi yaklaşık %30 aştı. Performans durumu daha kötü olan hastalarda doğruluk artmıştır. 365 hekimin 504 hastayı değerlendirdiği bir kohortta tahminlerin %63’ü iyimserdi. Hekimler sağkalımı gerçekleşenin yaklaşık beş katı öngörmüştü. ${K8('74–75')} Bu kohortta hastayı daha uzun süredir tanımak daha az isabetli tahminle ilişkiliydi. Bu bulgular kısa yaşam beklentili hastalara aittir ve her hasta grubundaki tahmin hatasının yönünü vermez. ${K8('74–75')}</p>
  <p>Yoğun bakımda ise karamsar bir tahminle karşılaşılabilir. Mekanik ventilasyon uygulanan 851 hastalık kohortta hekimlerin sağkalım şansını %10’un altında gördüğü alt grubun YBÜ mortalitesi %71’di. ${K8(75)} İlk 24 saatteki mortaliteyi değerlendiren bir meta-analizde hekimlerin tahminleri algoritmik skorlardan daha doğru görünmüştür. Bununla birlikte iki yaklaşım da tek bir hasta için yeterince güvenilir değildir. Klinik değerlendirmeyi içeren araçlar salt nesnel verilere dayananlardan, birden çok ekip üyesinin uzlaştığı değerlendirmeler de tek kişinin tahmininden daha iyi sonuç verebilir. ${K8('75')}</p>
  <p>Ölümü öngörmek ile bilişsel işlevin geri döneceğini veya hastanın kendi yaşam kalitesinden memnun kalacağını öngörmek aynı şey değildir. 521 medikal YBÜ hastasını izleyen çalışmada hekimler ve hemşireler hastaların 6 ay sonraki yaşam kalitesi memnuniyetini öngöremedi. Hemşireler daha karamsardı ve tedaviyi kesmeyi daha sık önerdi. ${K8(75)} Altıncı ayda kendisini iyi hisseden bir kişi bazı işlerde yardıma gereksinim duyabilir. Bu nedenle Şekil 52.8 ve 52.9 hastanın kendisini nasıl hissettiğiyle günlük yaşamda ne ölçüde bağımsız olduğunu ayrı ayrı gösterir. ${K8('75')}</p>
  <ul>
    <li><strong>Sağkalıma katkısı kuşkulu görülen tedavi.</strong> Altı ay sonra sağ kalanlarda hemşire değerlendirmesine göre oluşan grupta bağımsız, kısmen bağımlı ve bağımlı olanların oranları sırasıyla %45, %42 ve %13’tür. Hekim grubunda aynı sıra %17, %83 ve %0’dır. Kendi durumlarını iyi, zayıf ya da kötü olarak değerlendirmeleri grafiğin ilk görünümündedir. ${K8('75')}</li>
    <li><strong>Yaşam kalitesine katkısı kuşkulu görülen tedavi.</strong> Bağımsızlık, kısmi bağımlılık ve bağımlılık oranları hemşire grubunda %44, %39 ve %17, hekim grubunda %41, %32 ve %27’dir. İkinci görünümdeki öz değerlendirme oranları bu işlev kategorilerinden farklı bir soruyu yanıtlar. ${K8('75')}</li>
  </ul>
  <p>179 vekilin %87’si belirsizliğe rağmen prognozu öğrenmek istedi. ${K8(75)} Aileye bir zaman çerçevesi sunmak ziyaret, izin ve mali işler için hazırlık yapmayı kolaylaştırabilir. Saatler ile günler, günler ile haftalar, haftalar ile aylar ya da aylar ile yıllar arasında bir aralık vermek bu amaçla kullanılan bir yaklaşımdır. Hangi aralığın uygun olduğu hastanın işlevindeki değişimle birlikte değerlendirilir. ${K8('75')}</p>
  <p>Kesin bir süre söylemekten kaçınmakla konuşmadan bütünüyle kaçınmak farklıdır. Hekim tahminin neden güç olduğunu açıklayıp hâlâ mümkün gördüğü seyri paylaşabilir. Varsayımsal ifadelerle yapılan çalışmada vekiller özellikle kötü prognozları hekimin kastettiğinden daha iyimser yorumlayabilmiştir. Ailenin duyduğunu kendi sözcükleriyle anlatması bu farkı görünür kılabilir. Hastalıkların işlevsel seyirleri <a href="#/dersler/agri/02b">sonraki derste</a> ele alınır. ${K8('72, 75')}</p>

  ${sekil('prognoz', 'Yoğun bakımdan altı ay sonra hastalar kendilerini nasıl değerlendirdi?', `Şekil 52.8 ve 52.9’daki iki ayrı klinik soruyu karşılaştırın. Her sütun çiftinde solda hemşire, sağda hekim değerlendirmesine göre oluşan grup vardır. ${K8(75)}`)}
</section>

<section class="wrap blk ders-sec" id="ag02a-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Palyatif/hospis ayrımı, ciddi hastada cerrahi ve kanser rekürrensi, SUPPORT ve iletişim protokolleri ile prognoz doğruluğu üzerine 3 adet beşli doğru–yanlış sorusu.</p>
  <div data-viz="mtf" data-q="ag02a-1"></div>
  <div data-viz="mtf" data-q="ag02a-2"></div>
  <div data-viz="mtf" data-q="ag02a-3"></div>
</section>

<section class="wrap blk ders-sec" id="ag02a-p2">
  <h2>Part II · SOE 3 · Palyatif cerrahi ve aile iletişimi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>İleri kanser nedeniyle yüksek riskli ameliyat önerilen bir hasta için palyatif cerrahi veya destekleyici tedavi seçenekleri tartışılmaktadır. Cerrah "ameliyat sonrası 2–6 hafta YBÜ gerekebilir ama hasta ameliyat isterse tam kod olmalı" demekte; hastanın eşi ise "lütfen kanserin yayıldığını ve durumun ciddiyetini ona söylemeyin" talebinde bulunmaktadır. Bu hastanın palyatif bakım entegrasyonunu, cerrahi risk iletişimini, aile gizlilik talebini ve prognoz görüşmesini nasıl yönetirsiniz?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Palyatif/hospis ayrımı ve cerrahi hedefler:</strong> Palyatif cerrahinin hedefi semptomları hafifletmektir. Bir seride %20 morbidite ve %4 mortalite bildirilmiştir; hastanın palyatif bakım alması için tedavi kesilmesi gerekmez (hospiste ise &lt;6 ay prognoz gerekir ve DNR şart değildir). ${K8('67–68')}</li>
    <li><strong>Ortak karar verme ve cerrahi anlaşmanın aşılması:</strong> Cerrahın örtük "maksimum YBÜ desteği" varsayımı yerine <strong>En İyi Durum / En Kötü Durum</strong> aracıyla cerrahi ve destekleyici bakımın en iyi, en kötü ve en muhtemel sonuçları görselleştirilir; perioperatif DNAR yeniden değerlendirilir (<a href="#/dersler/klinik/41b">Bölüm 41b</a>). ${K8('68–69, 71')}</li>
    <li><strong>Ailenin gizlilik talebi ve yapılandırılmış iletişim:</strong> Ailenin korumacı kaygısı empatiyle dinlenir, ardından hastaya doğrudan bilgiyi kendisinin mi yoksa ailesinin mi almak istediği sorulur; aile görüşmesinde <strong>VALUE</strong>, kötü haberde <strong>SPIKES</strong> ve öfke/korkuda <strong>NURSE</strong> adımları uygulanır. ${K8('72, 74')}</li>
    <li><strong>Prognoz çerçevesi ve zaman sınırlı deneme:</strong> Vekillerin %87’sinin belirsiz de olsa prognoz istediği bilinerek zaman aralığı (örn. haftalar–aylar) ve fonksiyonel beklenti paylaşılır; belirsiz cerrahi/YBÜ müdahalelerinde belirli süre sonunda yeniden değerlendirme koşuluyla zaman sınırlı deneme önerilebilir. ${K8('72–75')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Cerrahi ve destekleyici bakım için En İyi (★), En Muhtemel (⬭) ve En Kötü (■) durum yelpazesini yan yana çizin ve Ariadne Rehberi’nin zaman aralığı yaklaşımını açıklayın. ${K8('69, 73')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> Sınav yöneticisi şu soruları sorabilir: (1) Cerrahi YBÜ’de palyatif bakım konsültasyonunu artırmak için neden hekim takdirine bırakılan kriterler yerine otomatik tarama tercih edilir? ${K8(66)} (2) 9105 hastalık SUPPORT çalışması ileri bakım planlamasında hangi boşluğu göstermiştir? ${K8(70)} (3) Rejyonal ve genel anestezinin kanser rekürrensi üzerindeki kanıt durumu nasıldır? ${K8('69–70')}</div>
</section>

<section class="wrap blk ders-sec" id="ag02a-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Palyatif bakım yaşamın sonuyla sınırlı olmayıp her evrede agresif/küratif tedaviyle birlikte verilebilir (akciğer kanserinde erken ayaktan bakım +2,7 ay sağkalımla ilişkili bulunmuştur), hastanede yatış maliyetini ve YBÜ süresini mortaliteyi artırmadan düşürür. ${K8('62, 65–67')}</li>
    <li>ABD hospis modeli ≤6 ay yaşam beklentisi gerektirir (2 hekim onayı), konfor odaklıdır ve ölümden sonra 1 yıl yas desteği sağlar; DNR direktifi şart değildir ve kanser dışı hastalar %69’a ulaşmıştır. ${K8('67–68')}</li>
    <li>En İyi / En Kötü Durum aracı ciddi hastada cerrahi ile destekleyici tedaviyi görselleştirerek örtük cerrahi anlaşmayı netleştirir; meta-analizler kanser rekürrensinde rejyonal vs genel anestezi farkını kesin kanıtlamamıştır. ${K8('68–71')}</li>
    <li>SUPPORT çalışmasında KPR istemeyenlerin %49’unda yazılı DNR eksikti; yapılandırılmış <strong>VALUE</strong>, <strong>SPIKES</strong> ve <strong>NURSE</strong> farklı iletişim gereksinimlerine yöneliktir. Üçüncü ayda aile sıkıntısının azalması, VALUE ile yas broşürünün birlikte kullanıldığı çalışmanın bulgusudur. ${K8('70–74')}</li>
    <li>Yaşam sonuna yakın hastalarda sağkalım tahminleri iyimser, bazı YBÜ alt gruplarında ise karamsar olabilir. Altıncı aydaki yaşam kalitesi ayrıca değerlendirilmelidir. Bir çalışmada vekillerin %87’si belirsizliğe rağmen prognozu öğrenmek istemiştir. ${K8('74–75')}</li>
  </ul>
  <div data-viz="tamam" data-modul="agri" data-bolum="02a"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/agri/01h">← İntravenöz rejyonal blok, nörolitik teknikler, nöromodülasyon ve multidisipliner tedavi</a>
    <a href="#/dersler/agri/02b">Sonraki: Ölüm yörüngeleri, yaşam sonu semptom kontrolü, yaşam desteğinin kesilmesi ve pediatrik palyatif bakım →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['ag02a-1'] = soru(
    1,
    'Palyatif bakım, hospis modeli ve cerrahi YBÜ entegrasyonu hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B52 · Palyatif ve hospis',
    [
      {
        t: 'ABD’de hospis bakımına kabul edilebilmek için hastanın yazılı bir resüsitasyon yapılmaması (DNAR) direktifine sahip olması zorunludur.',
        d: false,
        n: 'Yanlış. Hospise kayıt için prognozun 6 ay veya daha az olduğunun iki hekimce onaylanması gerekir, ancak DNAR talimatına sahip olma şartı yoktur [[K8 C2 s. 67–68]].'
      },
      {
        t: 'Metastatik akciğer kanserinde standart onkolojiye eklenen erken ayaktan palyatif bakım, daha az agresif bakıma karşın ortalama 2,7 ay daha uzun sağkalımla ilişkilendirilmiştir.',
        d: true,
        n: 'Doğru. Temel ve ark. (2010) RKÇ’sinde erken palyatif bakım grubu daha yüksek yaşam kalitesi, daha az depresyon ve 2,7 ay daha uzun yaşam göstermiştir [[K8 C2 s. 67]].'
      },
      {
        t: 'Yatan hasta palyatif bakım konsültasyonları daha düşük maliyet ve daha az 30 günlük yeniden yatışla ilişkiliyken hastane içi mortaliteyi artırmaz.',
        d: true,
        n: 'Doğru. Çalışmalar palyatif bakım konsültasyonunun maliyeti (1700–6900 $) ve YBÜ ölüm/kalışını düşürüp hastane içi mortaliteyi artırmadığını göstermiştir [[K8 C2 s. 65]].'
      },
      {
        t: 'Aile ile tedavi ekibi arasındaki bakım hedefi uyuşmazlıklarının çözümü, her klinisyenden beklenen birincil palyatif bakım becerileri arasında sayılır.',
        d: false,
        n: 'Yanlış. Temel ağrı/bulgu yönetimi, prognoz ve kod durumu görüşmesi birincil palyatif bakımdır ve tüm klinisyenlerden beklenir; dirençli ağrı ve uyuşmazlık çözümü uzman palyatif bakım becerisidir [[K8 C2 s. 62, 64]].'
      },
      {
        t: 'Kanser dışı hastalıkların (demans, KOAH, KKY) ABD hospis hastaları içindeki oranı 1990’daki %16 düzeyinden 2010’da %69’a yükselmiştir.',
        d: true,
        n: 'Doğru. Kanser dışı tanılar hospiste %69’a çıkmış olup öngörü belirsizliği nedeniyle geç sevkler sıktır [[K8 C2 s. 68]].'
      }
    ]
  );

  VERI.sorular['ag02a-2'] = soru(
    2,
    'Ciddi hastada cerrahi karar verme, anesteziklerin tümör yanıtı ve iletişim boşlukları hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B52 · Cerrahi ve iletişim',
    [
      {
        t: 'Yüksek riskli cerrahi için geliştirilen "En İyi Durum / En Kötü Durum" görsel aracı, ameliyat ile destekleyici bakımın en iyi, en kötü ve en muhtemel sonuçlarını karşılaştırarak ortak karar almayı sağlar.',
        d: true,
        n: 'Doğru. Şekil 52.6’daki kalem-kâğıt diyagramı yıldız (en iyi), kutu (en kötü) ve oval (en muhtemel) noktalarla gerçekçi tercihleri ortaya çıkarır [[K8 C2 s. 68–69]].'
      },
      {
        t: 'Meta-analizler, kanser cerrahisinde rejyonal anestezinin genel anesteziye kıyasla kanser rekürrensini belirgin biçimde azalttığını kesin olarak kanıtlamıştır.',
        d: false,
        n: 'Yanlış. Rejyonal vs genel anestezide olası mortalite farkı bildirilse de meta-analizler kanser tekrarlaması üzerinde kesin yararlı veya zararlı bir etki bulamamıştır [[K8 C2 s. 69]].'
      },
      {
        t: 'Tablo 52.1’e göre morfin ve fentanil insanlarda doğal öldürücü (NK) hücre aktivitesini baskılarken, tramadol NK aktivitesini uyarır.',
        d: true,
        n: 'Doğru. Morfin ve fentanil insan NK aktivitesini inhibe ederken tramadol hem hayvanda hem insanda NK aktivitesini stimüle eder [[K8 C2 s. 70]].'
      },
      {
        t: 'SUPPORT çalışmasında KPR istemeyen hastaların neredeyse yarısında (%49) yazılı DNR emri bulunmadığı ve direktiflerin hekimlerce yeterince bilinmediği saptanmıştır.',
        d: true,
        n: 'Doğru. 9105 hastalık SUPPORT çalışmasında KPR istemeyenlerin %49’unda yazılı onay yoktu ve hekimlerin yalnız %25’i bir hafta sonra direktiften haberdardı [[K8 C2 s. 70]].'
      },
      {
        t: 'Yoğun bakım iletişim değerlendirmesinde hemşirelerin %90’ı, cerrahların ise yalnızca %3’ü cerrahların prognoz iletişim becerisini olumlu puanlamıştır.',
        d: false,
        n: 'Yanlış; tam tersidir. Cerrahların %90’ı kendi iletişiminden memnunken yoğun bakım uzmanlarının yalnız %23’ü ve hemşirelerin %3’ü bu beceriyi olumlu değerlendirmiştir [[K8 C2 s. 71]].'
      }
    ]
  );

  VERI.sorular['ag02a-3'] = soru(
    3,
    'Yapılandırılmış iletişim protokolleri (VALUE/SPIKES/NURSE), KPR sonuçları ve prognoz tahmini hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B52 · Protokoller ve prognoz',
    [
      {
        t: 'YBÜ aile görüşmelerinde VALUE protokolü ve yas broşürü kullanımı, 3 ay sonra aile üyelerinde psikolojik sıkıntıyı azaltmıştır.',
        d: true,
        n: 'Doğru. Lautrette ve ark. (2007) çalışmasında VALUE yaklaşımı (Değer ver, Kabullen, Dinle, Anla, Soruları ortaya çıkar) 3. ayda aile sıkıntısını azaltmıştır [[K8 C2 s. 72, 74]].'
      },
      {
        t: 'Öfkeli bir hasta veya aile üyesine NURSE protokolüyle yanıt verirken öfkeyi kişiselleştirmeden savunmacı olmamak, saygıyla dinlemek ve güvenlik sınırları koymak esastır.',
        d: true,
        n: 'Doğru. Öfke yas sürecinin başa çıkma mekanizması olabilir; NURSE (Adlandır, Anla, Saygı duy, Destekle, Keşfet) bu tepkiyi profesyonelce yönetir [[K8 C2 s. 72, 74]].'
      },
      {
        t: 'Bir hekimin hastasını uzun süredir tanıması, kalan yaşam süresini daha doğru tahmin etmesini sağlar.',
        d: false,
        n: 'Yanlış. Doktor bir hastayı ne kadar uzun süre tanırsa prognozunu tahmin etmesi o kadar zorlaşır; sekiz çalışmanın birleşik bulgusunda sağkalım tahmini yaklaşık %30 uzundur. Ayrı bir kohortta da iyimser tahminler baskındır [[K8 C2 s. 74–75]].'
      },
      {
        t: 'Yoğun bakımdaki doktor ve hemşireler, hastaların YBÜ kabulünden 6 ay sonraki yaşam kalitesi memnuniyetlerini doğru biçimde öngörebilmiştir.',
        d: false,
        n: 'Yanlış. 521 YBÜ hastasında doktorlar ve hemşireler 6 ay sonraki yaşam kalitesi memnuniyetini tahmin edememiş, hemşireler doktorlardan daha karamsar kalmıştır [[K8 C2 s. 75]].'
      },
      {
        t: 'Bir çalışmada 179 vekil karar vericinin %87’si, tahmin belirsiz olsa dahi hekimin prognoz bilgisi vermesini istemiştir.',
        d: true,
        n: 'Doğru. 179 vekilin %87’si tahmin belirsiz olsa da prognoz bilgisi istemiştir. Zamanı aralıkla ifade etmek kitapta önerilen görüşme yöntemlerinden biridir [[K8 C2 s. 75]].'
      }
    ]
  );
})();
