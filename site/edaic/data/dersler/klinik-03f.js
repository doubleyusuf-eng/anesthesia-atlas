VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03f-1'] = {
  no: 1, kagit: 'Paper B · Klinik anestezi', kok: 'Aort darlığı', kaynak: '[[K7 s. 767–770]]',
  onermeler: [
    {t:'Aort darlığında sol ventrikül diyastol sonu hacmi hastalığın erken döneminde yükselir.', d:false, n:'Erken yükselen diyastol sonu basınçtır; diyastol sonu hacim çok geç döneme kadar normal kalır. [[K7 s. 768]]'},
    {t:'Kritik darlıkta, normal kalp debisinde istirahat transvalvüler gradyanı yaklaşık 50 mm Hg’dir.', d:true, n:'Kritik darlıkta kapak alanı 0,5–0,7 cm²’dir ve hasta eforla debisini artıramaz. [[K7 s. 768]]'},
    {t:'Ağır aort darlığında kalp hızının 50/dk’nın altına inmesi iyi tolere edilir.', d:false, n:'Atım hacmi sabit gibi davrandığından debi hıza bağımlıdır; 50/dk altı bradikardi kötü tolere edilir, 60–90/dk çoğu hastada en uygunudur. [[K7 s. 769]]'},
    {t:'Hemodinamiyi bozan intraoperatif supraventriküler taşikardi hemen senkronize kardiyoversiyonla tedavi edilir.', d:true, n:'Kitap bu durumda hemen senkronize kardiyoversiyon önerir. [[K7 s. 770]]'},
    {t:'Hafif–orta darlıkta epidural anestezi tek doz spinal anesteziden yeğlenebilir.', d:true, n:'Epiduralde hipotansiyon daha yavaş başlar ve zamanında düzeltilebilir. [[K7 s. 770]]'}
  ]
};
VERI.sorular['kl03f-2'] = {
  no: 2, kagit: 'Paper B · Klinik anestezi', kok: 'Aort ve triküspit yetersizliği', kaynak: '[[K7 s. 771–776]]',
  onermeler: [
    {t:'Aort yetersizliğinde bradikardi regürjitan hacmi artırır.', d:true, n:'Yavaş kalp hızı diyastol süresini orantısız uzatarak geri akımı artırır. [[K7 s. 771]]'},
    {t:'Akut aort yetersizliğinde pulmoner kapiller kama basıncı sol ventrikül diyastol sonu basıncını olduğundan düşük gösterebilir.', d:false, n:'Mitral kapağın erken kapanması nedeniyle kama basıncı diyastol sonu basıncı olduğundan yüksek gösterebilir. [[K7 s. 773]]'},
    {t:'Aort yetersizliğinde büyük dozda fenilefrin regürjitasyonu kötüleştirebilir.', d:true, n:'Büyük doz SVR’yi ve diyastolik arter basıncını artırarak geri akımı artırabilir; hipotansiyonda 25–50 mcg kullanılır. [[K7 s. 774]]'},
    {t:'Triküspit yetersizliğinde termodilüsyonla ölçülen kalp debisi yalancı olarak düşüktür.', d:false, n:'Kitaba göre termodilüsyon ölçümleri triküspit yetersizliğinde yalancı olarak yüksektir. [[K7 s. 776]]'},
    {t:'Triküspit yetersizliğinde santral venöz basınç dalgasında belirgin bir x inişi görülür.', d:false, n:'x inişi kaybolur ve genellikle belirgin bir cv dalgası görülür. [[K7 s. 776]]'}
  ]
};
VERI.sorular['kl03f-3'] = {
  no: 3, kagit: 'Paper B · Klinik anestezi', kok: 'Endokardit profilaksisi ve antikoagülasyon', kaynak: '[[K7 s. 776–778]]',
  onermeler: [
    {t:'Aktif enfeksiyon yoksa TEE öncesinde endokardit profilaksisi gerekir.', d:false, n:'Sınıf III öneriye göre TEE ve özofagogastroduodenoskopi dahil diş dışı girişimlerde, aktif enfeksiyon yoksa profilaksi gerekmez. [[K7 s. 777]]'},
    {t:'Endokardit öyküsü olan hastada diş eti manipülasyonu içeren diş girişimi öncesinde profilaksi önerilir.', d:true, n:'Endokardit öyküsü en yüksek risk gruplarındandır; öneri sınıf IIa’dır. [[K7 s. 776–777]]'},
    {t:'Yapısal olarak anormal kapağı olan kalp nakli hastası en yüksek risk grubundadır.', d:true, n:'Kitabın altı en yüksek risk grubundan biridir. [[K7 s. 777]]'},
    {t:'Ek sorunu olmayan, aort pozisyonunda iki yapraklı mekanik kapaklı hastada varfarin ameliyattan 48–72 saat önce kesilebilir.', d:true, n:'Amaç INR’nin 1,5’in altına inmesidir. [[K7 s. 778]]'},
    {t:'Köprüleme yapılan hastada heparin ameliyattan 12 saat önce kesilir.', d:false, n:'Kitaba göre heparin ameliyattan 4–6 saat önce kesilir ve cerrahi kanama izin verir vermez yeniden başlanır. [[K7 s. 778]]'}
  ]
};

const KL03F_NAV = [
  ['as','Aort darlığı'], ['asyon','AD’de anestezi'], ['ar','Aort yetersizliği'], ['aryon','AY’de anestezi'],
  ['tr','Triküspit yetersizliği'], ['endo','Endokardit profilaksisi'], ['antikoag','Antikoagülasyon'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
function kl03fSekil(ad, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl03f_${ad}"></div><p class="viz-cap">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/03f'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 3 · Ders 03f', baslik: 'Aort ve triküspit kapak hastalıkları, endokardit profilaksisi ve antikoagülasyon',
  lede: 'Aort darlığında neden yavaş ve düzenli bir kalp, aort yetersizliğinde neden biraz hızlı bir kalp istenir? Mekanik kapaklı hastada varfarini ne zaman keser, kime heparin köprüsü kurarsınız?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${KL03F_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl03f-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03f-as"><h2>Aort darlığı: neden ve fizyopatoloji</h2>
<p class="intro">Valvüler aort darlığı, sol ventrikül çıkış yolu obstrüksiyonunun en sık nedenidir. [[K7 s. 767]] Obstrüksiyon hemen her zaman yavaş geliştiği için ventrikül konsantrik hipertrofiyle bir süre atım hacmini korur. [[K7 s. 768]]</p>
${kl03fSekil('asalan', 'Kapak alanını daraltın', 'Kaydırıcı kapak alanını değiştirir; normal (2,5–3,5 cm²) ve kritik (0,5–0,7 cm²) aralıklarda kapak açıklığı, sol ventrikül duvarı ve efor yanıtı değişir. [[K7 s. 768]]', 'Şematik gösterim · Yalnız aralık sınırları ve 50 mm Hg değeri kitaptan; ara alanlar için sayı verilmez. [[K7 s. 768]]')}
${kl03fSekil('asalan_res', 'Kısa eksende normal, kalsifik ve biküspit kapak', 'TEE orta özofageal kısa eksen bakışında üç kapak biçimi. [[K7 s. 767–768]]', '')}
<p>Kritik darlıkta, normal debide istirahat transvalvüler gradyanı yaklaşık 50 mm Hg’dir ve hasta eforla debisini artıramaz. [[K7 s. 768]] Gradyanın daha da artması atım hacmini anlamlı artırmaz. [[K7 s. 768]] Konsantrik hipertrofi gereken gradyanı üretir ve duvar gerimini azaltır, ancak uzun süreli darlıkta kontraktilite giderek bozulur. [[K7 s. 768]]</p>
<div class="cols"><div class="card"><h3>Nedenler</h3><ul>
<li><b>Konjenital.</b> Kapakçık sayısındaki (en sık biküspit kapak) ya da yapısındaki bozukluk türbülans yapar, kapağı örseler ve sonunda darlığa yol açar. [[K7 s. 767]]</li>
<li><b>Romatizmal.</b> Nadiren tek başınadır; çoğunlukla aort yetersizliği ya da mitral kapak hastalığıyla birliktedir. [[K7 s. 767]]</li>
<li><b>Dejeneratif (en sık).</b> Kalsifik aort darlığında aşınma, normal kapakçıklarda kalsiyum birikimine ve kapağın tam açılamamasına yol açar. [[K7 s. 767]] Kalsifikasyon genellikle senil dejenerasyonla ilişkilidir; TEE’de orta özofageal kısa eksen aort kapağı görüntüsünde izlenir. [[K7 s. 768]]</li>
<li><b>Kapak dışı obstrüksiyon (daha seyrek).</b> Hipertrofik kardiyomiyopati, ayrık konjenital subvalvüler darlık ve nadiren supravalvüler darlık. [[K7 s. 767]]</li></ul></div>
<div class="card"><h3>Diyastolik işlev ve atriyal katkı</h3><ul>
<li>Hipertrofiye bağlı kompliyans azalması belirgin bir özelliktir; kas kitlesi artışı, fibrozis ya da iskemiye bağlı diyastolik disfonksiyon beklenir. [[K7 s. 768]]</li>
<li>Diyastol sonu hacim çok geç döneme kadar normal kalır, diyastol sonu basınç ise erken yükselir. [[K7 s. 768]]</li>
<li>Sol atriyum ile ventrikül arasındaki diyastolik gradyan azaldığından dolum normal atriyal kasılmaya bağımlı hâle gelir. [[K7 s. 768]] Atriyal sistolün kaybı konjestif kalp yetersizliği ya da hipotansiyon başlatabilir. [[K7 s. 768]]</li></ul></div></div>
<h3>Belirtiler</h3>
<ul><li><b>Klasik üçlü.</b> İleri (son) evre hastada kalp yetersizliği, angina ve senkop görülür. [[K7 s. 768]] Günümüzde tanı daha erken konur ve eforla gelen dispne, vertigo ya da angina daha tipik yakınmalardır. [[K7 s. 768]]</li>
<li><b>Debi.</b> Belirtili hastada istirahat debisi normal olabilir, ancak eforla yeterince artmaz. [[K7 s. 768]]</li>
<li><b>Angina.</b> Koroner arter hastalığı olmadan da görülebilir. [[K7 s. 768]] Hipertrofi oksijen talebini artırırken 300 mm Hg’ye varan kavite içi sistolik basınç intramiyokardiyal damarları sıkıştırarak sunumu azaltır. [[K7 s. 768–769]]</li>
<li><b>Senkop.</b> Eforla gelen senkop ya da senkop öncesi durumun, kaslardaki vazodilatasyonun tolere edilememesinden kaynaklandığı düşünülür. [[K7 s. 769]] Ağır hipoperfüzyon yapan aritmiler de senkop ve ani ölümü açıklayabilir. [[K7 s. 769]]</li></ul>
<p><b>Tedavi.</b> Belirtiler başladıktan sonra hastaların çoğu kapak replasmanı yapılmazsa birkaç yıl içinde ölür. [[K7 s. 769]] Kateterle yerleştirilen aort kapakları giderek daha çok hastada kullanılmaktadır; mekanik kapak gereken genç hastalarda cerrahi replasman yapılır. [[K7 s. 769]] Mitral darlık ve yetersizliği önceki derstedir: <a href="#/dersler/klinik/03e">Mitral kapak hastalıkları →</a></p></section>

<section class="wrap blk ders-sec" id="kl03f-asyon"><h2>Aort darlığında anestezi</h2>
<p class="intro">Aort darlığında normal sinüs ritmini, kalp hızını, damar direncini ve intravasküler hacmi korumak kritiktir. [[K7 s. 769]]</p>
${kl03fSekil('asolay', 'Ameliyatta bir olay seçin', 'Her olayda monitördeki EKG ve arter basıncı dalgası, sol ventrikülün pasif dolumu ile atriyal katkısı ve miyokart oksijen talep–sunum terazisi değişir; altta kitabın önerdiği yanıt yer alır. [[K7 s. 769–770]] Kırmızı yanıt hemen müdahaleyi, sarı yanıt dikkatli izlemi işaretler; AF ve SVT dalında yanıt kardiyoversiyondur. [[K7 s. 769–770]]', 'Şematik gösterim · Kalp hızı sınırları kitaptan; dalga genlikleri ve dolum payları sayısal değildir. [[K7 s. 769]]')}
<p>Ventrikül kompliyansı azaldığı için hasta intravasküler hacmin ani değişimlerine çok duyarlıdır. [[K7 s. 769]] Hastaların çoğu yeterli hidrasyona karşın sabit atım hacmi varmış gibi davranır; bu nedenle debi kalp hızına bağımlıdır. [[K7 s. 769]] Zamanında gelen atriyal sistolün kaybı, özellikle taşikardiyle birlikteyse, hızlı kötüleşmeye yol açar. [[K7 s. 769]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Hedef</th><th>Kitabın önerisi</th></tr></thead><tbody>
<tr><td>Kalp hızı</td><td>Çoğu hastada 60–90/dk en uygunudur; 50/dk altı bradikardi kötü tolere edilir. [[K7 s. 769]]</td></tr>
<tr><td>Ritim</td><td>Hızlı ventrikül yanıtlı AF dolumu ciddi bozar ve hemen kardiyoversiyon gerektirir. [[K7 s. 769]] Hemodinamiyi bozan intraoperatif SVT hemen senkronize kardiyoversiyonla tedavi edilir. [[K7 s. 770]]</td></tr>
<tr><td>Ektopi</td><td>Sık ventriküler ektopi çoğu zaman iskemiyi yansıtır, hemodinamik olarak kötü tolere edilir ve tedavi edilmelidir. [[K7 s. 770]]</td></tr>
<tr><td>Kan basıncı</td><td>Hafif hipotansiyon bile kötü tolere edilir, çünkü miyokart oksijen talep–sunum dengesi zaten pamuk ipliğindedir. [[K7 s. 770]] Orta derecede hipertansiyon çoğunlukla tolere edilir. [[K7 s. 770]]</td></tr>
<tr><td>Taşikardi, ağır hipertansiyon</td><td>İskemi başlatabilir; hemen anestezi derinleştirilir ya da β-adrenerjik bloker verilir. [[K7 s. 770]]</td></tr></tbody></table></div>
<div class="cols"><div class="card"><h3>Monitörizasyon</h3><ul>
<li>Bazal ST segmenti ve T dalgası anormallikleri iskemi izlemini güçleştirir. [[K7 s. 769]]</li>
<li>Ağır darlıkta intraarteriyel basınç izlemi istenir, çünkü bu hastaların çoğu kısa süreli hipotansiyonu bile tolere edemez. [[K7 s. 769]]</li>
<li>Hastalar vazodilatörlere çok duyarlı olduğundan bu ilaçlar dikkatle, mümkünse hiç kullanılmaz. [[K7 s. 770]]</li>
<li>TEE iskemiyi, ventrikül ön yükünü, kontraktiliteyi, kapak işlevini ve tedavinin etkilerini izlemede yararlıdır. [[K7 s. 770]]</li></ul></div>
<div class="card"><h3>Ajan ve teknik</h3><ul>
<li><b>Hafif–orta darlık</b> (genellikle belirtisiz): spinal ya da epidural anestezi tolere edilebilir, ama çok dikkatli uygulanmalıdır. [[K7 s. 770]] Ön yük, ard yük ya da ikisi birden düştüğünde hipotansiyon kolayca gelişir; vazokonstriktör hemen ulaşılabilir olmalıdır. [[K7 s. 770]]</li>
<li>Epidural, hipotansiyonu daha yavaş başlattığı ve zamanında düzeltmeye izin verdiği için tek doz spinalden yeğlenebilir. [[K7 s. 770]] Kuramsal olarak sürekli spinal kateterle de blok düzeyi kademeli yükseltilebilir. [[K7 s. 770]]</li>
<li><b>Ağır darlık:</b> ajan ve teknik seçimi, hemodinamik etkilerin etkili yönetiminden daha az önemlidir. [[K7 s. 770]] Genel anesteziklerin çoğu indüksiyondan sonra tedavi gerektiren vazodilatasyon ve hipotansiyon yapar. [[K7 s. 770]]</li>
<li>Volatil ajanın konsantrasyonu aşırı vazodilatasyon, miyokart depresyonu ve normal atriyal sistol kaybından kaçınacak biçimde denetlenir. [[K7 s. 770]]</li>
<li>Kan basıncını korumak için çoğunlukla vazopressin, fenilefrin ya da norepinefrin gibi vazokonstriktörler gerekir. [[K7 s. 770]]</li></ul></div></div></section>

<section class="wrap blk ders-sec" id="kl03f-ar"><h2>Aort yetersizliği: kronik ve akut</h2>
<p class="intro">Nedeni ne olursa olsun aort yetersizliği sol ventrikülde hacim yüklenmesi yapar; diyastolde ventriküle geri akan kan efektif ileri atım hacmini azaltır. [[K7 s. 771]]</p>
${kl03fSekil('arhacim', 'Geri akımı artırın, kronik ve akutu karşılaştırın', 'Kaydırıcı regürjitan hacmi atım hacminin yüzdesi olarak değiştirir; seçim kronik ventrikülün genişlemiş, akut ventrikülün normal boyutta kaldığını gösterir. [[K7 s. 771–772]]', 'Şematik gösterim · %40 ve %60 eşikleri kitaptan; ventrikül boyutları oransal değildir. [[K7 s. 772]]')}
<p>Total atım hacmi, efektif atım hacmi ile regürjitan hacmin toplamıdır. [[K7 s. 771]] Regürjitan hacim kalp hızına (diyastol süresi) ve kapaktaki diyastolik basınç gradyanına (aort diyastolik basıncı eksi sol ventrikül diyastol sonu basıncı) bağlıdır. [[K7 s. 771]] Yavaş kalp hızı diyastol süresini orantısız uzatarak, diyastolik arter basıncının artması ise gradyanı büyüterek geri akımı artırır. [[K7 s. 771]] Sistemik diyastolik basınç ve SVR genellikle düşüktür; ard yükün azalması ejeksiyonu kolaylaştırır. [[K7 s. 771]]</p>
<div class="cols"><div class="card"><h3>Kronik</h3><ul>
<li><b>Nedenler.</b> Kapak bozukluğu genellikle konjenitaldir (biküspit kapak) ya da romatizmal ateşe bağlıdır; aort kökü de tutulabilir. [[K7 s. 771]] Asendan aort hastalıkları anulusu genişletir: sifiliz, anüloaortik ektazi, kistik medial nekroz (Marfan sendromlu ya da sendromsuz), ankilozan spondilit, romatoid ve psöriatik artrit ve diğer bağ dokusu hastalıkları. [[K7 s. 771]]</li>
<li><b>Uyum.</b> Ventrikül giderek genişler ve eksantrik hipertrofiye uğrar; ağır aort yetersizliği bütün kalp hastalıkları içinde en büyük diyastol sonu hacimleri yapar. [[K7 s. 771]] Her regürjitan hacim artışı diyastol sonu hacim artışıyla karşılanır ve efektif atım hacmi korunur. [[K7 s. 771]] Kompliyans başlangıçta arttığı için diyastol sonu basınç normal ya da hafif yüksektir. [[K7 s. 771]]</li>
<li><b>Bozulma.</b> Ventrikül işlevi kötüleştikçe ejeksiyon fraksiyonu düşer; diyastol sonu basınç ve sistol sonu hacim giderek artar. [[K7 s. 771–772]] Sonunda konjestif kalp yetersizliği gelişir. [[K7 s. 772]]</li></ul></div>
<div class="card"><h3>Akut</h3><ul>
<li><b>Nedenler.</b> En sık infektif endokardit, travma ya da aort diseksiyonundan sonra gelişir. [[K7 s. 771]]</li>
<li><b>Mekanizma.</b> Ani yetersizlik kompansatuvar genişleme ya da hipertrofiye zaman bırakmaz; normal boyuttaki ventrikül büyük regürjitan hacmi alamaz ve efektif atım hacmi hızla düşer. [[K7 s. 772]] Diyastol sonu basıncın ani yükselmesi pulmoner dolaşıma yansır ve akut pulmoner venöz konjesyon yapar. [[K7 s. 772]]</li>
<li><b>Tablo.</b> Tipik olarak ani başlayan pulmoner ödem ve hipotansiyonla gelir. [[K7 s. 772]]</li></ul></div></div>
<ul><li><b>Belirtiler ve regürjitan hacim.</b> Kronik formda regürjitan hacim atım hacminin %40’ının altındayken belirti yoktur ya da çok azdır; %60’ı aşınca belirtiler ağırlaşır. [[K7 s. 772]]</li>
<li><b>Angina.</b> Koroner hastalık olmadan da görülebilir. [[K7 s. 772]] Hipertrofi ve genişleme oksijen talebini artırır; aortadaki düşük diyastolik basınç miyokart kan akımını azaltır ve en yüksek miyokart akımı diyastol yerine sistolde olur. [[K7 s. 772]]</li></ul>
<h3>Tedavi</h3>
<ul><li>Kronik aort yetersizliği olan hastaların çoğu 10 yıl ya da daha uzun süre belirtisiz kalır; belirgin belirtiler başlayınca kapak replasmanı yapılmazsa beklenen yaşam süresi yaklaşık 5 yıldır. [[K7 s. 772]]</li>
<li>İleri kronik yetersizlikte diüretikler ve ard yük azaltılması, özellikle ACE inhibitörleri, genellikle yararlıdır; arter basıncının düşmesi geri akımın diyastolik gradyanını azaltır. [[K7 s. 772]]</li>
<li>Kronik yetersizlikte kapak, geri dönüşsüz ventrikül disfonksiyonu gelişmeden değiştirilmelidir. [[K7 s. 772]]</li>
<li>Akut yetersizlikte genellikle intravenöz inotrop ve vazodilatör gerekir; erken girişim endikedir, çünkü yalnız tıbbi tedavinin mortalitesi yüksektir. [[K7 s. 772]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03f-aryon"><h2>Aort yetersizliğinde anestezi</h2>
<p class="intro">Aort yetersizliğinde kalp hızı normalin üst sınırına yakın, 80–100/dk tutulur, çünkü bradikardi ve SVR artışı regürjitan hacmi artırır. [[K7 s. 773]]</p>
${kl03fSekil('arbasinc', 'Arter basınç dalgası ve aortada geri akım', 'Seçime göre normal dalga, orta ve ağır yetersizlikte geniş nabız basınçlı dalga ve pulsus bisferiens çizilir; alttaki aortada diyastolik ters akım, yetersizlik ağırlaştıkça inen ve abdominal aortaya uzanır. [[K7 s. 773–774]]', 'Şematik gösterim · Dalga biçimleri sayısal değildir. [[K7 s. 773]]')}
<p>Taşikardi miyokart iskemisine katkıda bulunabilir; aşırı miyokart depresyonundan da kaçınılır. [[K7 s. 773]] Kompansatuvar ön yük artışı korunur, ancak aşırı istekli sıvı replasmanı kolayca pulmoner ödeme yol açar. [[K7 s. 773]]</p>
<div class="cols"><div class="card"><h3>Monitörizasyon</h3><ul>
<li>Akut yetersizlikte ya da ağır kronik yetersizlikte invaziv hemodinamik izlem kullanılır. [[K7 s. 773]]</li>
<li>Akut yetersizlikte mitral kapak sıklıkla erken kapanır; bu nedenle pulmoner kapiller kama basıncı diyastol sonu basıncı olduğundan yüksek gösterebilir. [[K7 s. 773]]</li>
<li>Arter dalgasında nabız basıncı tipik olarak çok geniştir. [[K7 s. 773]] Orta–ağır yetersizlikte pulsus bisferiens görülebilir; büyük atım hacminin hızlı atılmasına bağlandığı düşünülür. [[K7 s. 773]]</li>
<li>Renkli akım Doppler TEE yetersizliğin şiddetini ölçmede ve tedaviyi yönlendirmede çok değerlidir; jet eksantrik olabilir. [[K7 s. 773–774]]</li>
<li>Ağır yetersizlik diyastolde sol ventrikül basıncını hızla yükseltir. [[K7 s. 774]] Ekokardiyografide aortada diyastolik akım tersine dönmesi görülür; yetersizlik ağırlaştıkça bu tersine akım aortanın daha distalinde saptanır. [[K7 s. 774]]</li></ul></div>
<div class="card"><h3>Ajan seçimi</h3><ul>
<li>İntravasküler hacim korunursa hastaların çoğu spinal ve epidural anesteziyi iyi tolere eder. [[K7 s. 774]]</li>
<li>Genel anestezi gerekirse, yaptıkları vazodilatasyon nedeniyle inhalasyon ajanları ideal olabilir. [[K7 s. 774]]</li>
<li>Anesteziye bağlı aşırı vazodilatasyonun yaptığı hipotansiyonda fenilefrin (25–50 mcg) ya da norepinefrin kullanılabilir. [[K7 s. 774]] Her ikisinin de büyük dozu SVR’yi ve diyastolik arter basıncını geri akımı kötüleştirecek kadar artırabilir. [[K7 s. 774]]</li></ul></div></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Hedef</th><th>Aort darlığı</th><th>Aort yetersizliği</th></tr></thead><tbody>
<tr><td>Kalp hızı</td><td>60–90/dk; bradikardiden kaçınılır [[K7 s. 769]]</td><td>80–100/dk; bradikardiden kaçınılır [[K7 s. 773]]</td></tr>
<tr><td>SVR</td><td>Korunur; vazodilatöre çok duyarlı [[K7 s. 770]]</td><td>Artıştan kaçınılır; anestezik vazodilatasyon yararlı [[K7 s. 773–774]]</td></tr>
<tr><td>Nöraksiyel blok</td><td>Hafif–orta darlıkta çok dikkatli; epidural yeğlenebilir [[K7 s. 770]]</td><td>Hacim korunursa iyi tolere edilir [[K7 s. 774]]</td></tr></tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl03f-tr"><h2>Triküspit yetersizliği</h2>
<p class="intro">Klinik olarak anlamlı triküspit yetersizliği en sık, kronik sol ventrikül yetersizliğine eşlik eden pulmoner hipertansiyonun genişlettiği sağ ventrikülden kaynaklanır. [[K7 s. 774]]</p>
${kl03fSekil('trzincir', 'Sol kalpten santral venöz basınca: adım adım', 'Adımlar, sol ventrikül yetersizliğinden triküspit anulusunun genişlemesine, oradan venöz basınç dalgasına ve karaciğere uzanan zinciri izler. [[K7 s. 774–776]] Basınç kutusunda normal dalga, anulus genişledikten sonra x inişinin kaybolduğu, cv dalgasının belirginleştiği dalgayla yan yana durur. [[K7 s. 776]]', 'Şematik gösterim · Basınç dalgası sayısal değildir. [[K7 s. 776]]')}
<p>Ekokardiyografide hastaların çoğunda eser ya da hafif triküspit yetersizliği vardır ve regürjitan hacim hemen her zaman önemsizdir. [[K7 s. 774]] Yetersizlik infektif endokardit, romatizmal ateş, karsinoid sendrom ya da göğüs travmasından sonra da gelişebilir; Ebstein anomalisinde kapakçıkların anormal tutunması kapağı aşağı yer değiştirir. [[K7 s. 774]]</p>
<h3>Fizyopatoloji</h3>
<ul><li>Kronik sol ventrikül yetersizliği pulmoner damar basınçlarını sürekli artırır; süreğen ard yük artışı ince duvarlı sağ ventrikülü giderek genişletir ve anulusun aşırı genişlemesi sonunda yetersizlik yapar. [[K7 s. 774–775]]</li>
<li>Diyastol sonu hacmin artması sağ ventrikülün regürjitan hacmi karşılamasını ve efektif ileri akımı sürdürmesini sağlar. [[K7 s. 775]] Sağ atriyum ve vena kava kompliyan olduğu için ortalama sağ atriyum ve santral venöz basınç genellikle yalnız hafif yükselir. [[K7 s. 775]]</li>
<li>Pulmoner arter basıncının akut ya da belirgin artışı regürjitan hacmi artırır ve santral venöz basınç yükselmesiyle yansır. [[K7 s. 775]] Sağ ventrikül ard yükünün ani ve belirgin artışı efektif sağ ventrikül çıkışını keskin düşürür, sol ventrikül ön yükünü azaltır ve sistemik hipotansiyon başlatabilir. [[K7 s. 775]]</li>
<li>Kronik venöz hipertansiyon karaciğerde pasif konjesyona ve ilerleyici karaciğer disfonksiyonuna yol açar. [[K7 s. 775]] Ağır sağ ventrikül yetersizliği sol kalbi yetersiz doldurursa açık foramen ovaleden sağdan sola şant ve belirgin hipoksemi gelişebilir. [[K7 s. 775]]</li>
<li>Ekokardiyografide normal sağ ventrikül kalp apeksine uzanmaz. [[K7 s. 775]] Sağ kalp genişledikçe küreselleşir, apekse uzanır ve interventriküler septum düzleşir; bu değişiklikler sol kalbin işlevini bozabilir. [[K7 s. 775]]</li></ul>
<p><b>Tedavi.</b> Triküspit yetersizliği çoğu hastada iyi tolere edilir; altta yatan bozukluk genellikle daha önemli olduğundan tedavi ona yöneliktir. [[K7 s. 775]] Orta–ağır yetersizliği olan hasta başka bir kapağın replasmanına alındığında anüloplastiyle düzeltmenin yararlı olduğu bildirilmektedir. [[K7 s. 775]]</p>
<div class="cols"><div class="card"><h3>Hedefler</h3><ul>
<li>Hemodinamik hedefler öncelikle altta yatan bozukluğa yöneltilir. [[K7 s. 775]]</li>
<li>Efektif sağ ventrikül atım hacmini ve sol ventrikül ön yükünü korumak için hipovolemiden ve hipoksi, asidoz gibi sağ ventrikül ard yükünü artıran etkenlerden kaçınılır. [[K7 s. 775–776]]</li>
<li>Mekanik ventilasyonda PEEP ve yüksek ortalama hava yolu basıncı venöz dönüşü azaltıp sağ ventrikül ard yükünü artırdığı için istenmeyebilir. [[K7 s. 776]]</li></ul></div>
<div class="card"><h3>Monitörizasyon ve ajan</h3><ul>
<li>İnvaziv izlem yararlı olabilir. [[K7 s. 776]] Pulmoner arter kateteri seyrek kullanılır ve çoğu zaman uygulanamaz; nadiren büyük regürjitan akım kateterin triküspit kapaktan geçişini zorlaştırır. [[K7 s. 776]]</li>
<li>Yükselen santral venöz basınç sağ ventrikül disfonksiyonunun kötüleştiğini gösterir. [[K7 s. 776]] Dalga biçiminde x inişi kaybolur ve genellikle belirgin bir cv dalgası vardır. [[K7 s. 776]]</li>
<li>Termodilüsyonla kalp debisi ölçümleri yetersizlik nedeniyle yalancı olarak yüksektir. [[K7 s. 776]] Renkli akım Doppler TEE şiddeti ve eşlik eden bozuklukları değerlendirir. [[K7 s. 776]]</li>
<li>Ajan seçimi altta yatan bozukluğa göre yapılır; hastaların çoğu spinal ve epidural anesteziyi iyi tolere eder. [[K7 s. 776]] Her rejyonal teknikten önce karaciğer disfonksiyonuna bağlı koagülopati dışlanmalıdır. [[K7 s. 776]]</li></ul></div></div></section>

<section class="wrap blk ders-sec" id="kl03f-endo"><h2>Endokardit profilaksisi</h2>
<p class="intro">ACC/AHA kılavuzları son yıllarda belirgin değişerek antibiyotik profilaksisi endikasyonlarını azaltmıştır; antibiyotik vermenin riski çoğu zaman perioperatif endokardit olasılığından büyük kabul edilir. [[K7 s. 776]]</p>
${kl03fSekil('endokarar', 'Profilaksi gerekli mi?', 'Bir senaryo seçin; karar ağacı ilgili dalı ve öneri sınıfını vurgular, alt şerit endotel hasarlı alanda bakterinin tutunmasını gösterir. [[K7 s. 776–778]] Profilaksiye yalnız iki koşul birlikte varsa ulaşılır: en yüksek risk grubu ve diş eti ya da ağız mukozasını ilgilendiren diş girişimi. [[K7 s. 776–777]]', 'Karar ağacı kitaptaki ACC/AHA önerilerini izler. [[K7 s. 776–777]]')}
<p>Profilaksi, diş eti manipülasyonu ya da ağız mukozasının delinmesini içeren diş girişimine alınan en yüksek riskli hastalarda önerilir (sınıf IIa). [[K7 s. 776]] Sınıf III önerilere göre TEE ve özofagogastroduodenoskopi dahil diş dışı girişimlerde, aktif enfeksiyon yoksa profilaksi gerekmez. [[K7 s. 777]]</p>
<div class="card"><h3>En yüksek risk grupları</h3><ol>
<li>Protez kalp kapağı ya da kalpte protez materyali olanlar [[K7 s. 777]]</li>
<li>Endokardit öyküsü olanlar [[K7 s. 777]]</li>
<li>Kısmen onarılmış ya da onarılmamış konjenital kalp hastalığı [[K7 s. 777]]</li>
<li>Onarımdan sonra rezidüel defekt kalan konjenital kalp hastalığı [[K7 s. 777]]</li>
<li>Kateterle ya da cerrahiyle tam onarımdan sonraki ilk 6 ay içindeki konjenital kalp hastalığı [[K7 s. 777]]</li>
<li>Yapısal olarak anormal kapağı olan kalp nakli hastaları [[K7 s. 777]]</li></ol></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Durum (diş girişimi; işlemden 30–60 dk önce tek doz)</th><th>Ajan</th><th>Erişkin</th><th>Çocuk</th></tr></thead><tbody>
<tr><td>Oral alabilen</td><td>Amoksisilin</td><td>2 g</td><td>50 mg/kg [[K7 s. 777]]</td></tr>
<tr><td rowspan="2">Oral alamayan</td><td>Ampisilin</td><td>2 g IM ya da IV</td><td>50 mg/kg IM ya da IV [[K7 s. 777]]</td></tr>
<tr><td>Sefazolin ya da seftriakson</td><td>1 g IM ya da IV</td><td>50 mg/kg IM ya da IV [[K7 s. 777]]</td></tr>
<tr><td rowspan="3">Penisilin ya da ampisilin alerjisi, oral alabilen</td><td>Sefaleksin</td><td>2 g</td><td>50 mg/kg [[K7 s. 777]]</td></tr>
<tr><td>Klindamisin</td><td>600 mg</td><td>20 mg/kg [[K7 s. 777]]</td></tr>
<tr><td>Azitromisin ya da klaritromisin</td><td>500 mg</td><td>15 mg/kg [[K7 s. 777]]</td></tr>
<tr><td rowspan="2">Penisilin ya da ampisilin alerjisi, oral alamayan</td><td>Sefazolin ya da seftriakson</td><td>1 g IM ya da IV</td><td>50 mg/kg IM ya da IV [[K7 s. 777]]</td></tr>
<tr><td>Klindamisin</td><td>600 mg IM ya da IV</td><td>20 mg/kg IM ya da IV [[K7 s. 777]]</td></tr></tbody></table></div>
<p>Tablo, kitabın ACC/AHA 2008 güncellemesinden aldığı Tablo 21–12’dir. [[K7 s. 777]] Sefaleksin yerine eşdeğer erişkin ya da çocuk dozunda başka bir birinci veya ikinci kuşak oral sefalosporin kullanılabilir. [[K7 s. 777]] Penisilin ya da ampisiline karşı anafilaksi, anjiyoödem ya da ürtiker öyküsü olanlarda sefalosporin kullanılmamalıdır. [[K7 s. 777]]</p>
<p>Endokarditin, bakteremi sırasında bakterilerin yerleşip çoğalabildiği endotel hasarlı alanlarda geliştiği düşünülür; kan akım hızının arttığı alanlar endoteli örseleyerek bakteriye tutunma yeri sağlar. [[K7 s. 778]] Kılavuzlar sürekli değişir ve “bakım standardı” sayılmaz; yine de kılavuzdan sapmanın “kanıta dayalı” uygulama dışında kaldığı gerekçesiyle açıklanması çoğu zaman gerekir. [[K7 s. 778]] Böyle yüksek riskli bir hastayla karşılaşınca ACC/AHA kılavuzunu gözden geçirmek önerilir. [[K7 s. 778]]</p>
<div class="note plain"><b>Atlas notu.</b> Kitabın tablosu penisilin alerjisinde klindamisini seçenek olarak verir. AHA’nın 2021 bilimsel bildirisinde klindamisin diş girişimi profilaksisi için artık önerilmez.</div></section>

<section class="wrap blk ders-sec" id="kl03f-antikoag"><h2>Protez kapakta antikoagülasyon</h2>
<p class="intro">Mekanik protez kapaklı hastalar antikoagülasyon gerektirir ve bu günümüzde varfarinle yapılır. [[K7 s. 778]]</p>
${kl03fSekil('kopru', 'Ameliyat öncesi varfarin planı', 'Tromboz riskini seçin; zaman çizelgesi varfarinin kesilmesini, INR eşiğini, heparin köprüsünü ve yeniden başlamayı gösterir. [[K7 s. 778]] Düşük risk dalında köprü yoktur; yüksek risk dalında heparin INR 2,0’ın altına inince başlar ve ameliyattan 4–6 saat önce durur. [[K7 s. 778]]', 'Saat ve INR değerleri kitaptan; zaman ekseni ölçekli değildir. [[K7 s. 778]]')}
${kl03fSekil('kopru_res', 'İki yapraklı mekanik aort kapağı protezi', 'Açık mekanik protez yapısı ve aort köküne yerleştirilmiş hali. [[K7 s. 778]]', '')}
<p>Trombüs oluşumunu önlemek için hem mekanik hem biyoprotez kapaklı hastalarda aspirin de endikedir. [[K7 s. 778]] Mitral biyoprotez kapaklarda başlangıçta bazen varfarin de kullanılır. [[K7 s. 778]] Kalp dışı cerrahi çoğu zaman antikoagülasyona geçici ara vermeyi gerektirir. [[K7 s. 778]]</p>
<ol><li><b>Düşük tromboz riski.</b> Ek sorunu olmayan (ör. AF ya da hiperkoagülabilite yok), aort pozisyonunda iki yapraklı mekanik kapaklı hastada varfarin ameliyattan 48–72 saat önce kesilir ve INR’nin 1,5’in altına inmesi beklenir. [[K7 s. 778]]</li>
<li><b>Yüksek tromboz riski.</b> Varfarin kesilir; INR 2,0’ın altına inince fraksiyone olmayan ya da düşük molekül ağırlıklı heparin başlanır. [[K7 s. 778]]</li>
<li><b>Heparin.</b> Ameliyattan 4–6 saat önce kesilir, cerrahi kanama izin verir vermez yeniden başlanır ve hasta yeniden varfarine geçene kadar sürdürülür. [[K7 s. 778]]</li>
<li><b>Acil cerrahi.</b> Varfarin etkisini kesmek için gerekirse taze donmuş plazma ya da protrombin kompleks konsantresi verilebilir. [[K7 s. 778]]</li></ol>
<p>Anestezist, perioperatif antikoagülan ya da antiplatelet rejimi değiştirmeden önce her zaman cerrahla ve antikoagülanı düzenleyen hekimle görüşmelidir. [[K7 s. 778]]</p>
<div class="note plain"><b>Atlas notu.</b> Kitaptaki 4–6 saatlik kesme süresi intravenöz fraksiyone olmayan heparine uyar. Terapötik dozda düşük molekül ağırlıklı heparinin son dozu güncel önerilerde ameliyattan yaklaşık 24 saat önce verilir.</div></section>

<section class="wrap blk ders-sec" id="kl03f-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03f-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03f-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03f-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03f-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Ağır kalsifik aort darlığı olan yaşlı bir hasta genel anesteziyle kalp dışı cerrahiye alınıyor. [[K7 s. 767–770]] İndüksiyondan sonra kan basıncı düşüyor ve monitörde hızlı ventrikül yanıtlı AF beliriyor. [[K7 s. 769–770]] Ne düşünürsünüz, neyi hangi sırayla yaparsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Atriyal katkının kaybı ve taşikardi, kompliyansı azalmış ventrikülün dolumunu ciddi bozar; bu tablo hemen kardiyoversiyon gerektirir. [[K7 s. 768–769]]</li>
<li>Hipotansiyonu vazopressin, fenilefrin ya da norepinefrin gibi bir vazokonstriktörle hemen düzeltirim, çünkü bu hasta hafif hipotansiyonu bile kötü tolere eder. [[K7 s. 770]]</li>
<li>Volatil ajan konsantrasyonunu vazodilatasyon ve miyokart depresyonu yapmayacak düzeyde tutar, vazodilatörden kaçınırım. [[K7 s. 770]]</li>
<li>Hedefim sinüs ritmi, 60–90/dk kalp hızı, korunmuş damar direnci ve hacimdir; 50/dk altı bradikardiye de izin vermem. [[K7 s. 769]]</li>
<li>İntraarteriyel kateterle sürekli basınç izler, TEE ile iskemi, ön yük, kontraktilite ve tedavi yanıtını değerlendiririm. [[K7 s. 769–770]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Aort darlığında ventrikül hipertrofisinden diyastol sonu basınç yükselmesine ve atriyal sistol bağımlılığına giden zinciri, aort yetersizliğinde ise kalp hızı ile diyastolik gradyanın regürjitan hacmi nasıl belirlediğini çizin. [[K7 s. 768]][[K7 s. 771]]</div>
<h3>Ek sorular</h3><ul><li>Bu hasta ortopedik bir girişim için nöraksiyel blok isteseydi hangi tekniği, hangi önlemlerle seçerdiniz?</li><li>Aort yetersizliğinde hedef kalp hızı neden daha yüksektir, fenilefrin dozunu neden sınırlarsınız?</li><li>Triküspit yetersizliğinde santral venöz basınç dalgası ve termodilüsyon ölçümü nasıl değişir?</li><li>Mekanik mitral kapaklı ve AF’li hastanın varfarinini ameliyat öncesi nasıl yönetirsiniz?</li><li>Hangi hastaya diş girişiminden önce endokardit profilaksisi verirsiniz, TEE öncesinde verir misiniz?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03f-ozet"><h2>Özet</h2><ul class="ozet">
<li>Kritik aort darlığında kapak alanı 0,5–0,7 cm²’dir; diyastol sonu basınç erken yükselir ve dolum atriyal kasılmaya bağımlıdır. [[K7 s. 768]]</li>
<li>Aort darlığında sinüs ritmi, 60–90/dk kalp hızı, damar direnci ve hacim korunur; hipotansiyon vazokonstriktörle hemen düzeltilir. [[K7 s. 769–770]]</li>
<li>Aort yetersizliğinde 80–100/dk kalp hızı ve düşük SVR geri akımı azaltır; akut formda kama basıncı yanıltıcı yüksek olabilir. [[K7 s. 773]]</li>
<li>Triküspit yetersizliğinde tedavi altta yatan bozukluğa yöneliktir; hipoksi, asidoz ve yüksek hava yolu basıncı sağ ventrikül ard yükünü artırır. [[K7 s. 775–776]]</li>
<li>Endokardit profilaksisi yalnız en yüksek riskli hastada diş eti ya da mukozayı ilgilendiren diş girişiminde önerilir. [[K7 s. 776–777]]</li>
<li>Düşük riskli mekanik aort kapağında varfarin 48–72 saat önce kesilir; yüksek riskte INR 2,0’ın altına inince heparin köprüsü kurulur. [[K7 s. 778]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03f"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/03e">← Kapak hastalıkları: mitral darlık, mitral yetersizlik ve mitral kapak prolapsusu</a><a href="#/dersler/klinik/03g">Sonraki: Konjenital kalp hastalıkları →</a></nav></section>`
};
