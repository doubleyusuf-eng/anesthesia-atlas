VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl36e_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${bas.map((b) => `<th>${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((h) => `<td>${h}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['harita', 'Hangi ameliyat, hangi blok?'],
    ['rektus', 'Rektus kılıfı'],
    ['ilio', 'İlioinguinal'],
    ['tap', 'TAP'],
    ['penil', 'Penil ve pudendal'],
    ['interkostal', 'İnterkostal'],
    ['pvb', 'Paravertebral'],
    ['esp', 'Erektör spina'],
    ['yuz', 'Yüz: yüzeyel bloklar'],
    ['derin', 'Maksiller, mandibular, burun'],
    ['kulak', 'Kulak'],
    ['skalp', 'Oksipital ve skalp'],
    ['boyun', 'Boyun'],
    ['ivra', 'IVRA ve infiltrasyon'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/36e'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 36 · Ders 36e · Miller ek',
    baslik: 'Pediatrik gövde (rektus, ilioinguinal, TAP, penil, PVB/ESP), baş–boyun blokları ve IVRA',
    lede: `Gövde ameliyatları çocukta en sık yapılanlardandır. ${K8(844)} Ultrason karın duvarındaki hedef düzlemi gösterir ve bazı bloklarda gereken lokal anestezik hacmini azaltabilir. ${K8('844–847')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl36e-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl36e-harita">
  <h2>Hangi ameliyat, hangi blok?</h2>
  <p class="intro">Gövde cerrahisinde geleneksel seçim santral nöroaksiyel bloktur. ${K8(844)} Karın duvarı blokları küçük karın ameliyatlarında yeterli analjezi sağlar. ${K8(844)}</p>
  ${sekil('harita', 'Ameliyatı seçin, hedef bölgeyi görün', `Boyalı alanlar şematiktir, dermatom haritası değildir. ${K8('845–851')} ${K8(854)}`)}
  <p>Santral blok istenmeyen motor bloğa, idrar retansiyonuna, kaşıntıya, bulantı ve kusmaya yol açabilir. ${K8(844)} Omurilik yaralanması ve epidural hematom da olasıdır. ${K8(844)} Ultrason, karın duvarı bloklarının çocukta kullanımını artırmıştır. ${K8(844)}</p>
  <p>Erişkin teknikleri için <a href="#/dersler/klinik/23h">karın duvarı blokları</a>, <a href="#/dersler/klinik/23g">toraks duvarı blokları</a> derslerine bakın. İlaçların kiloya göre üst sınırları <a href="#/dersler/klinik/36b">Ders 36b</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="kl36e-rektus">
  <h2>Rektus kılıfı (paraumbilikal) bloğu</h2>
  <p class="intro">Hedef, göbek çevresinin duyusunu taşıyan onuncu interkostal sinirin terminal dalıdır. ${K8(845)} İlaç, rektus kası ile arka kılıf arasındaki dar boşluğa verilir. ${K8(845)}</p>
  ${sekil('rektus', 'İğne arka kılıfa dayanır, kas yukarı kalkar', `Şematik enine kesit; kalınlıklar ölçekli değildir. ${K8(845)}`)}
  <p><b>Kullanım:</b> umbilikal ve diğer orta hat kesileri, umbilikal ve epigastrik herni, laparoskopi, piloromiyotomi. ${K8(845)}</p>
  <div class="cols">
    <div class="card">
      <h3>Ultrasonla adımlar</h3>
      <ol>
        <li>Yüksek frekanslı lineer ya da hokey sopası probu göbek hizasına enine koyun. ${K8(845)}</li>
        <li>Rektus kasını, ön ve arka kılıfı, peritonu tanıyın. ${K8(845)} Kılıf ve pariyetal periton hiperekoiktir. ${K8(845)}</li>
        <li>27 G iğneyi görüntü düzleminde mediale ilerletin. ${K8(845)} Boyuna yayılım için yüzeyel fasyayı geçip derin fasyaya kadar ilerleyin. ${K8(845)}</li>
        <li>Boşluk dardır; yeri hidrodiseksiyonla doğrulayın. ${K8(845)}</li>
        <li>İlacı verin: bikonveks siyah gölge oluşur. ${K8(845)}</li>
      </ol>
    </div>
    <div class="card">
      <h3>Doz ve giriş</h3>
      <ul>
        <li>Göbeğin her iki yanından birer giriş gerekir. ${K8(845)}</li>
        <li>%0,2–0,5 uzun etkili lokal anestezik; her iki tarafta verilen toplam hacim <b>0,1–0,5 mL/kg</b>. ${K8(845)}</li>
        <li>Ultrason basamaklarında verilen hacim <b>0,1 mL/kg</b>’dir. ${K8(845)}</li>
        <li>Düzlemleri hissetmek için kısa eğimli iğne, 45° açı. ${K8(845)}</li>
      </ul>
    </div>
  </div>
  ${sekil('konum', 'İğnenin ucu nerede? Ultrason ve fasyal klik', `Kitaptaki oranlar aynen gösterildi. Toplamlar ultrasonda %99,5, fasyal klikte %99,4’tür. ${K8(845)}`)}
  <p>Ultrason, periton delinmesini ve iğne yerindeki değişkenliği önleyebilir. ${K8(845)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36e-ilio">
  <h2>İlioinguinal ve iliohipogastrik blok</h2>
  <p class="intro">Kasığın duyusunu üç sinir paylaşır: ilioinguinal, iliohipogastrik ve genitofemoral. ${K8(845)} Hastaların yarısında inguinal kanal yalnız genitofemoral sinirin genital dalından (erkekte eksternal spermatik sinir) duyu alır. ${K8(845)}</p>
  ${sekil('ilio', 'Göbek–SİAS çizgisi ve kiloya göre hacim', `Hacimler %0,25 levobupivakain içindir. ${K8(846)} Ultrasonografi (USG) kesiti ve yüzey çizimi şematiktir. ${K8('845–846')}`)}
  <p><b>Kullanım:</b> inguinal herni ve hidrosel başta olmak üzere kasık cerrahisi. ${K8(845)} Orşiopekside tam analjezi için genitofemoral sinire ek enjeksiyon ya da skrotal infiltrasyon gerekir. ${K8(845)}</p>
  <div class="cols">
    <div class="card">
      <h3>Fasyal klik (kör)</h3>
      <ul>
        <li>Kılavuzlar: göbek, aynı taraf SİAS (spina iliaca anterior superior), inguinal ligamentin orta noktası. ${K8(845)}</li>
        <li>Göbek–SİAS çizgisini dörde bölün; SİAS’a yakın ilk çeyreğin bittiği yerden kısa eğimli iğneyle girin. ${K8('845–846')}</li>
        <li>Kitapta üç sinir, eksternal oblik aponevrozunun oluşturduğu yüzeyel inguinal halkaya yakın aynı düzlemdedir. ${K8(845)} Tek enjeksiyonun gerekçesi budur. ${K8(845)}</li>
        <li>Kitap olguların <b>%85’inde başarısız blok</b>, %45’inde hatalı iğne yerleşimi bildirir. ${K8(846)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Ultrason (kitabın tercihi)</h3>
      <ul>
        <li>Yüksek frekanslı lineer veya hokey sopası probunu SİAS’ın yanına, göbeğe doğru koyun. ${K8(846)}</li>
        <li>Burada çoğu kez iki kas görünür: internal oblik ve transvers. ${K8(846)} Eksternal ve internal oblik ortak bir aponevroz oluşturabilir, bazen üç kat da seçilir. ${K8(846)}</li>
        <li>Sinirler bu iki kas arasında iki hipoekoik yapıdır. ${K8(846)}</li>
        <li>İğne görüntü düzlemi içinde veya dışında ilerleyebilir. ${K8(846)} Basamak listesinde 27 G iğne düzlem içinde ilerletilir ve aspirasyondan sonra <b>0,1 mL/kg</b> verilir. ${K8(846)}</li>
      </ul>
    </div>
  </div>
  <p>Willschke’nin karşılaştırmasında ultrasonla 0,19 mL/kg, fasyal klikle 0,3 mL/kg kullanıldı. ${K8(846)} Ultrasonla ideal hacim en az 0,075 mL/kg olarak bulundu. ${K8(846)}</p>
  <p>Kitap, ilacı belirtmeden uzun etkili lokal anestezik için 2,5 mg/kg verir. ${K8('845–846')} Bu değer, aynı bölümün tablosundaki sade bupivakain sınırını (2 mg/kg) aşar; ilaca özgü sınırı esas alın. ${K8(820)} Cerrahi gerektirirse blok iki taraflı yapılabilir. ${K8(846)}</p>
  <p><b>Riskler:</b> damar içi enjeksiyon (çok düşük), üç kas tabakasını geçip karın boşluğuna ya da organlara girme. ${K8(845)} İstenmeyen femoral blok %10’a kadar bildirilmiştir. ${K8(845)} Fasyal klikte bağırsak yaralanabilir. ${K8(846)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36e-tap">
  <h2>Transversus abdominis düzlem (TAP) bloğu</h2>
  <p class="intro">Tek enjeksiyon, internal oblik ile transvers kas arasına yayılır. ${K8(846)} Amaç T9–T12 torakoabdominal sinirleri ve ilioinguinal–iliohipogastrik sinirleri birlikte tutmaktır. ${K8(846)}</p>
  ${sekil('tap', 'Üç kas, iki “pop”, bir düzlem', `Şematik kesit. ${K8('846–847')}`)}
  <div class="cols">
    <div class="card">
      <h3>Kör teknik</h3>
      <p>Giriş Petit üçgenidir: iliak krest, latissimus dorsi ve eksternal oblik arasındaki alan. ${K8(846)} İlk pop eksternal oblik fasyasında, ikincisi internal oblik geçilince duyulur. ${K8(846)} Uygulaması kolay, komplikasyonu az diye tanımlanır. ${K8(846)}</p>
    </div>
    <div class="card">
      <h3>Ultrason (çocukta önerilen)</h3>
      <p>Yüksek frekanslı lineer ya da hokey sopası probu göbeğin yanından laterale kaydırıp üç kası sayın. ${K8(847)} İğne görüntü düzleminde ilerler; transvers kas derine itilirken boşluk açılır. ${K8(847)} Siniri görmek gerekmez, kas tabakaları yeter. ${K8('846–847')}</p>
    </div>
  </div>
  <p>Kitap probu iliak krest ile son kosta arasında midklaviküler çizgiye koyar. ${K8(846)} Basamak listesinde ise enjeksiyon yeri midaksiller çizgidir. ${K8(847)}</p>
  <p><b>Herni cerrahisinde hangisi?</b> İki blok da ultrasonla yapıldığında ilioinguinal–iliohipogastrik blok daha iyi postoperatif analjezi verdi. ${K8(847)} Olası neden, TAP’ın genitofemoral sinirin genital dalını yeterince tutmamasıdır. ${K8(847)}</p>
  <p>Geniş prospektif bir çalışma TAP’ı çocukta güvenli ve komplikasyonu çok az bulmuştur; farmakokinetik veriler yenidoğanda da güvenliği destekler. ${K8(847)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36e-penil">
  <h2>Penis cerrahisi: penil ve pudendal blok</h2>
  <p class="intro">Sünnet ve penis cerrahisi çoğunlukla günübirliktir, ama 12–24 saat güçlü analjezi gerektirebilir. ${K8(847)} Temel duyu, pudendal sinirin terminal dalı olan dorsal sinirden gelir. ${K8(847)}</p>
  ${sekil('penil', 'Subpubik boşluğa giden yol', `Sagittal kesit şematiktir. Yüzde derinlik ölçüsü değildir. Orta hattan giriş dorsal arteri yaralayabilir. ${K8('847–848')}`)}
  <div class="cols">
    <div class="card">
      <h3>Subpubik penil blok</h3>
      <ul>
        <li>Hedef, Scarpa fasyasının arkasındaki subpubik boşluğun <b>iki ayrı bölmesidir</b>. ${K8(847)}</li>
        <li>Penise hafif traksiyon uygulayın: fasya gerilir, klik daha iyi duyulur. ${K8(847)} İğneyi cilde dik ilerletin. ${K8(847)}</li>
        <li>İlaç dirençsiz akmalıdır. ${K8(847)} Uzun etkili lokal anestezik, <b>her tarafa 0,1 mL/kg</b>, en çok 5 mL. ${K8(847)}</li>
        <li>Ultrason Scarpa fasyasının geçildiğini doğrulayabilir. ${K8(848)} Fasyal klikle karşılaştırıldığında ilk saatlerdeki ağrıyı azaltır, ilk analjezik gereksinimini geciktirir. ${K8(848)}</li>
        <li>Öğrenmesi kısa sürer. ${K8(848)} Başarısızlığı azaltmak için perineal sinire ventral enjeksiyon eklenebilir. ${K8(848)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Kime, kime değil?</h3>
      <ul>
        <li><b>Elektif:</b> sünnet, fimozis. ${K8(848)} <b>Acil:</b> parafimozis redüksiyonu, fermuara sıkışan derinin kurtarılması. ${K8(848)}</li>
        <li><b>Mutlak kontrendikasyon:</b> epinefrin (adrenalin) kullanmak ve girişim yerinde deri enfeksiyonu. ${K8(848)}</li>
        <li><b>Orta hattan girmeyin:</b> dorsal arter yaralanabilir. ${K8(848)} Korpus kavernozuma enjeksiyon, damar içi enjeksiyona eşdeğerdir. ${K8(848)}</li>
        <li>Epinefrinsiz ilaçla morbidite yok denecek kadar azdır. ${K8(848)} Buck fasyasının altına infiltrasyonda ise komplikasyon bildirilmiştir. ${K8(848)}</li>
      </ul>
    </div>
  </div>
  <h3>Pudendal blok: hacim, uyuşan alanı belirler</h3>
  <p>Penil bloğun etkisi değişken olduğundan bazı ekipler sünnette pudendal bloğu savunur. ${K8(848)} Pudendal sinir dış genital organlar dahil pelvisin motor ve duyu liflerini taşır. ${K8(848)} Yeterli hacimde tek enjeksiyon dorsal ve perineal dalları birlikte tutabilir. ${K8(848)}</p>
  ${sekil('pudendal', 'Hacmi artırın, yayılımı izleyin', `Alanlar şematiktir. Kitap yalnız 0,1 ve 0,3–0,4 mL/kg için dağılım bildirir. ${K8(848)}`)}
  <ul>
    <li><b>Kılavuzlar:</b> iki iskiyal çıkıntı ve anüs. ${K8(848)}</li>
    <li><b>Hacim.</b> 0,1 mL/kg (en çok 5 mL) genellikle yalnız skrotumun arkasını tutar. ${K8(848)} Perinenin tamamı için kitap her tarafa 0,3–0,4 mL/kg (en çok 15 mL) bildirir. ${K8(848)}</li>
    <li><b>Stimülatör</b> yararlı olabilir, çünkü sinir karmadır. 1,5–2,0 mA ile başlayın (0,1–0,2 ms, 1 Hz). Beklenen yanıt eksternal anal sfinkter kasılmasıdır; 0,5–0,8 mA’de sürüyorsa yer uygundur. ${K8(848)}</li>
    <li><b>İlaç uyarısı.</b> Kitap eşlik eden pudendal arter nedeniyle katkılı çözeltiden kaçınmayı söyler, ancak baskıdaki “efedrin” adı kuşkuludur. ${K8(848)}</li>
    <li><b>Ultrason:</b> erişkinde sinir, uygulamaların ancak yarısında görülebilmiştir. ${K8(848)}</li>
    <li><b>Karşılaştırma:</b> Naja, 60 sünnet olgusunda stimülatörlü pudendal bloğu fasyal klikli dorsal penil blokla karşılaştırdı. ${K8(848)} Pudendal grupta ağrı skoru ve analjezik tüketimi daha düşük, ebeveyn ve cerrah memnuniyeti daha yüksekti. ${K8(848)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36e-interkostal">
  <h2>İnterkostal blok: etkili ama izlem ister</h2>
  <p class="intro">Sinir, kostanın alt kenarı boyunca üçgen bir boşlukta gider; hemen içinde plevra vardır. ${K8(848)}</p>
  ${sekil('interkostal', 'Önce kostaya yakın, sonra altından', `Kesit şematiktir; 80° ve yönler kitaptandır. ${K8(849)}`)}
  ${tablo(['Üçgen boşluğun sınırı', 'Yapılar'], [
    [`Medial ${K8(848)}`, 'Posterior ve internal interkostal kaslar, endotorasik fasya, pariyetal plevra'],
    [`Lateral ${K8(848)}`, 'İnternal ve eksternal interkostal kaslar, interkostal membran (eksternal kasın iç fasyasının kalınlaşması)'],
    [`Taban ${K8(848)}`, 'Alttaki kosta']
  ])}
  <ul>
    <li><b>Kullanım:</b> komşu birkaç aralık tutulursa torakotomi, karaciğer nakli, plevral drenaj ve kosta kırığı. ${K8(848)}</li>
    <li><b>Teknik:</b> çocuk yan yatar, midaksiller hattan 20–22 G kısa Tuohy iğnesi. ${K8(848)} İntradermal iğne uygun değildir. ${K8(848)}</li>
    <li><b>Kateter</b>, uyuşacak bölgenin ortasındaki aralığa konur; cerrah da görerek yerleştirebilir. ${K8(849)} Sistemik emilim yüksek olduğundan sürekli tekniğin güvenliği tartışmalıdır. ${K8(849)}</li>
    <li><b>Yayılım:</b> büyük hacim uzak, hatta karşı taraf aralıklara ulaşabilir. ${K8(849)} Paravertebral alan üzerinden tek enjeksiyon yetebilir; epidurale de geçebilir. ${K8(849)}</li>
    <li><b>Kimde yapmayın?</b> Oksijenlenmesi ve gaz alışverişi bozuk hastada ve günübirlik cerrahide. ${K8(848)}</li>
    <li><b>Sonrası:</b> gecikmiş pnömotoraks ve solunum izlemi için yoğun bakım. ${K8('848–849')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36e-pvb">
  <h2>Torasik paravertebral blok (PVB)</h2>
  <p class="intro">Çocuklarda 1990’larda tanımlanan bu blokta arkadan tek enjeksiyon aynı tarafta birkaç dermatomu tutabilir. ${K8(849)} Sempatik zincir aynı alanda olduğundan blok hem somatik hem sempatiktir. ${K8(849)}</p>
  ${sekil('pvb', 'Kiloyu girin: ne kadar lateral, ne kadar derin?', `Kesit şematiktir. İki doğru kitabın tahminlerini gösterir, lateral uzaklık 10,2 + 0,12 × kg; derinlik 18,7 + 0,48 × kg (mm). ${K8(849)}`)}
  <ul>
    <li><b>Kullanım:</b> torakotomi (infantta aort koarktasyonu dahil), tek taraflı subkostal kesi (böbrek, kolesistektomi, splenektomi). Tek taraflı inguinal hernide de tanımlanmıştır. ${K8(849)}</li>
    <li><b>Düzey:</b> torakotomide T5–T6, subkostal keside T9–T10. ${K8(849)}</li>
    <li><b>Teknik:</b> spinöz çıkıntının lateralinden girin, transvers çıkıntıya değin. ${K8(849)} Tuohy iğnesi kostotransvers ligamenti geçerken direnç kaybolur. ${K8(849)}</li>
    <li><b>Yardımcılar:</b> stimülatör spinal siniri bulabilir. ${K8(849)} Ultrason transvers çıkıntı ve ligamenti gösterir; deri–pariyetal plevra uzaklığını bloktan önce ölçtürür. ${K8(849)}</li>
    <li><b>Doz:</b> uzun etkili lokal anestezik <b>0,5 mL/kg</b>, ardından kateterden aynı solüsyon <b>0,2–0,25 mL/kg/saat</b>. ${K8(849)}</li>
  </ul>
  <p><b>Kontrendikasyonlar:</b> aynı taraftan geçirilmiş torakotomi (pnömotoraks, parankim delinmesi) ve plevra delinme riskini artıran omurga deformitesi. ${K8(849)} Gaz değişimi zayıf hastada da kaçınılır. ${K8(849)}</p>
  <p>İyi teknik beceri ister. ${K8(849)} Yazarın hastanesinde pektus ekskavatum onarımının ERAS protokolüne girmiştir; bu, kişisel deneyim olarak aktarılır. ${K8(849)}</p>
  <div class="note plain"><b>Atlas notu.</b> Türkçe baskıda omurilik yaralanması riski daha düşük olan seçenek torasik epidural gibi okunur. Cümlenin yönü kuşkulu olduğundan bu ifadeden iki tekniğin göreli riski çıkarılamaz. ${K8(849)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36e-esp">
  <h2>Erektör spina düzlem (ESP) bloğu ve diğerleri</h2>
  <p class="intro">2016’da tanımlandı. ${K8(850)} İğne transvers çıkıntıya yönelir; ilaç erektör spina kasının altındaki düzlemde yukarı ve aşağı yayılır. ${K8(850)}</p>
  ${sekil('esp', 'Paravertebral ve ESP bloklarında iğne ucunu karşılaştırın', `Şematik enine ve boyuna kesit. ${K8('849–851')}`)}
  <ul>
    <li><b>Teknik:</b> ultrasonla vertebranın lateralinde kası bulun, iğneyi transvers çıkıntıya yöneltin, düzlemi hidrodiseksiyonla açın. ${K8(850)}</li>
    <li><b>Öne sürülen mekanizma:</b> torasik spinal sinirlerin dorsal ve ventral dalları ile sempatik lifler tutulur; somatik ve viseral ağrı azalır. ${K8(850)}</li>
    <li><b>Bildirilen kullanım:</b> torakotomi, piyeloplasti, kasık fıtığı, kalça cerrahisi. ${K8(850)} Tek doz, programlı aralıklı bolus ve sürekli kateter tanımlanmıştır. ${K8(850)}</li>
    <li><b>Beklenen yarar:</b> dural ponksiyon, pnömotoraks, spinal hematom ve olası mesane kateteri gereği azalabilir. ${K8(850)} Antikoagülasyon ve kardiyopulmoner baypas (KPB) uygulanan kalp cerrahisinde, preterm ve term bebekte kullanım potansiyeli vardır. ${K8(850)}</li>
    <li><b>Kanıt:</b> bu baskıda incelenen yayınlar olgu raporları ve serilerle sınırlıdır. ${K8(850)} Kitap, ESP ve serratus düzlem bloğunu bazen paravertebral blok yerine kullandığını, çocukta etkinlik için kesin kanıt olmadığını söyler. ${K8(849)}</li>
  </ul>
  <p><b>Çocukta yeri olmayanlar:</b> plevra boşluğuna pnömotoraks oluşturmadan ilaç verilen interplevral blok pediatrik pratiğe yerleşmedi. ${K8(849)} Paravertebral gangliyon, genitofemoral, paraservikal (uterosakral) ve transsakral bloklar kullanılmaz. ${K8(849)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36e-yuz">
  <h2>Yüz: üç dal, üç foramen</h2>
  <p class="intro">Yüzün duyusunu trigeminal sinir ile C2–C4’ten gelen yüzeyel servikal pleksus sağlar. ${K8(850)} Üç yüzeyel hedef, göz bebeğinden inen tek dikey çizginin yakınındadır. ${K8(850)}</p>
  ${sekil('yuz', 'Göz bebeğinden inen çizgi', `Bölge bilgisi ve teknik kitaptandır. ${K8('850–852')}`)}
  <p>Trigeminal sinirin duyu ve motor lifleri vardır. ${K8(850)} Duyu lifleri petröz kemik tepesine yakın Meckel boşluğundaki trigeminal gangliyonda (Gasser gangliyonu) birleşir. ${K8(850)} V2 ve V3 kafa tabanına yakın derin yaklaşımla, üç dalın uçları ise yüzde yüzeyel olarak bloke edilebilir. ${K8(850)} Dalların ayrıntısı: <a href="#/dersler/anatomi/06b">Trigeminal sinir</a>.</p>
  ${tablo(['Dal', 'Duyu alanı', 'Yüzeyel blok'], [
    [`V1, oftalmik ${K8(850)}`, 'Alın, kaş, üst göz kapağı, burnun ön bölgesi', 'Frontal sinir: supraorbital, supratroklear'],
    [`V2, maksiller ${K8(850)}`, 'Alt göz kapağı, üst dudak, burun yanı ve septum, yanak, üst dişler, maksiller sinüs, sert ve yumuşak damak', 'İnfraorbital sinir'],
    [`V3, mandibular ${K8(850)}`, 'Mandibula derisi ve mukozası, alt dişler, dilin ön üçte ikisi', 'Mental sinir']
  ])}
  <div class="cols cols-3">
    <div class="card">
      <h3>Supraorbital, supratroklear</h3>
      <ul>
        <li>Foramen, orbita kenarının medial 1/3 ile lateral 2/3’ünün birleşimindedir; erişkinde orta hattan 2 cm. ${K8(850)}</li>
        <li>Çocukta 30 G, erişkinde 25 G iğneyle kaşın alt kenarının 0,5 cm altından girin, mediale ve yukarı yöneltin. ${K8(850)}</li>
        <li>Negatif aspirasyondan sonra çentik yakınına, foramene girmeden 0,5–1 mL verilir ve cilt altında kabarıklık oluşur. ${K8(850)}</li>
        <li>İğneyi çıkarmadan orta hatta doğru yaklaşık 1 cm ilerletip 0,5 mL daha verin: supratroklear sinir tutulur. ${K8(850)} Yeri, kaş ile burun çatısının yaptığı üçgenin tepesidir. ${K8(850)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>İnfraorbital</h3>
      <ul>
        <li>Her iki yaklaşımda da forameni palpe ederek foramene girmekten ve gözü yaralamaktan kaçının. ${K8(850)} Üst dudağın deri ve mukozası, alt göz kapağı ve yanak uyuşur. ${K8(850)} Aynı adlı arter ve ven sinire paraleldir. ${K8(850)}</li>
        <li><b>Ağız içi:</b> 25–27 G iğne, kanin ya da birinci premolar hizasında mukozadan yukarı ve dışa, kanin fossaya. ${K8(850)} Foramenin üstündeki parmak gözü korur. ${K8(851)}</li>
        <li><b>Ağız dışı:</b> göz bebeği çizgisi ile burun kanadından geçen yatayın kesişiminde, orbita kenarının hemen altı. ${K8(851)} 25–27 G iğne kemiğe değene dek yukarı ve mediale ilerler. ${K8(851)}</li>
        <li><b>Başlıca endikasyon:</b> yarık dudak onarımı; analjezi iyileşir, opioid azalır. ${K8(851)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Mental</h3>
      <ul>
        <li>İnferior alveolar sinirin terminal dalıdır. ${K8(851)} Foramen, alt premolar düzeyinde göz bebeği hizasındadır. ${K8(851)}</li>
        <li>Foramenin 1 cm lateralinden, 25–27 G iğneyle lateralden mediale girin. ${K8(851)} Bu yön foramene girmeyi önler. ${K8(851)}</li>
      </ul>
    </div>
  </div>
  <p>İnfraorbital ve mental yaklaşımlarda negatif aspirasyondan sonra 1–3 mL verilir. ${K8(851)} Komplikasyonlar hematom, uzun süren uyuşma, kalıcı parestezi ve damar içi enjeksiyondur. ${K8(851)}</p>
  <p>Ultrasonda foramen, kemik çizgisindeki kesinti olarak görünür; yöntem kolay ve güvenli görünmektedir. ${K8('851–852')}</p>
  <div class="note plain"><b>Atlas notu.</b> Türkçe baskıda “vagus” diye de anılan beşinci kraniyal sinir trigeminal sinirdir. ${K8(850)} V1 oftalmik daldır, supratroklear sinir onun uç dallarındandır. ${K8(850)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36e-derin">
  <h2>Maksiller, mandibular ve burun blokları</h2>
  <p class="intro">Suprazigomatik yol, kitaba göre çocukta maksiller sinire ulaşmanın en güvenli ve kolay tekrarlanabilir yolu gibi görünmektedir. ${K8(851)} Tek enjeksiyon damağı da kapsar. ${K8(851)}</p>
  ${sekil('derin', 'Derin yüz bloklarında yön ve derinlik', `Aralıklar kitaptandır. Kemik teması için örnek değerler maksiller blokta 12 mm, mandibular blokta 30 mm’dir. Kafatasındaki yüzey işaretleri şematiktir. ${K8('851–854')}`)}
  ${tablo(['', 'Maksiller, suprazigomatik', 'Mandibular'], [
    ['Çıkış ve hedef', `Foramen rotundum; hedef pterigopalatin fossa ${K8(851)}`, `Foramen ovale; hedef lateral pterigoid plaka çevresi ${K8('852–853')}`],
    ['Giriş', `Zigomatik ark üst kenarı ile orbita arka kenarının açısı; hasta sırtüstü, baş nötral ya da hafif karşıya dönük ${K8(851)}`, `Tragusun önünde, arkın altında, kondil ile koronoid çıkıntı arasındaki mandibular çentik hizası; arterden kaçınmak için aralığın olabildiğince tepesi ${K8(852)}`],
    ['İğne yolu', `22–25 G, dik: 10–15 mm’de sfenoid büyük kanat. Sonra kaudale ve posteriora, 35–45 mm ${K8(851)}`, `22–25 G, dik: 2–4 cm’ye kadar lateral pterigoid plaka. Sonra aynı derinlikte posteriora ve inferiora ${K8(853)}`],
    ['Doğrulama', `Kan gelmemesi; istenirse ultrason ${K8(851)}`, `Çenenin yukarı seğirmesi, yaklaşık 0,5 mA; kan gelmemesi ${K8(853)}`],
    ['Doz', `<b>0,15 mL/kg</b>, en çok 5 mL, yavaş ${K8(851)}`, `<b>0,1 mL/kg</b>, en çok 5 mL, yavaş ${K8(853)}`]
  ])}
  <p><b>Maksiller blok neyi uyuşturur?</b> Alt göz kapağı, burun kanadı, yanak, üst dudak, zigomatik ve temporal deri, üst dişler, damak, maksilla. ${K8(851)} Pterigopalatin fossada zigomatik, üst alveolar, pterigopalatin, parasempatik, palatin ve faringeal dallar hedeflenir. ${K8(851)} Duraya giden orta meningeal dal kapsam dışındadır. ${K8(851)}</p>
  <p><b>Ultrason:</b> prob, zigomatik arkın altında maksilla üzerine, frontal ve horizontal düzlemlere 45° konur. ${K8(851)} Fossa önde maksilla, arkada sfenoid büyük kanat arasındadır. ${K8(851)} İğne görüntü düzlemi dışında ilerler, yayılım anlık izlenir. ${K8('851–852')}</p>
  <p><b>Mandibular sinir</b> trigeminalin en büyük dalıdır. ${K8(852)} Motor lifleri çiğneme kaslarına, milohiyoid, tensör timpani ve tensör veli palatini kaslarına gider. ${K8(852)} Bukkal sinir ön gövdeden çıkar. ${K8(852)} Arka gövdeden aurikulotemporal, lingual ve inferior alveolar sinirler çıkar. ${K8(852)} Sinir stimülasyonu yaklaşımı kolaylaştırabilir ve kitap yüksek başarı bildirir. ${K8(853)}</p>
  <h3>Burun: V1 ve V2 birlikte</h3>
  <ul>
    <li><b>Nazosiliyer:</b> sinir, anterior etmoidal ve infratroklear dallara ayrılmadan önce hedeflenir. ${K8(853)} Medial kantusun 1 cm üstünden, kaş ile göz kapağı kıvrımı arasından 25–27 G iğne. ${K8(853)} Orbita çatısına değerek arkaya ve mediale 1,5 cm; hedef anterior etmoidal foramenin yakınıdır. ${K8(854)} Negatif aspirasyondan sonra yavaşça <b>en çok 2 mL</b>. ${K8(854)}</li>
    <li><b>Eksternal nazal:</b> anterior etmoidal sinirin bu dalı için nazal kemiğin kıkırdakla birleştiği yere infiltrasyon. ${K8(854)} İnfraorbital blokla birlikte yarık dudak onarımından sonra çok etkilidir. ${K8(854)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36e-kulak">
  <h2>Dış kulak: dört sinir</h2>
  <p class="intro">Kulak kepçesini trigeminal sinir ve servikal pleksus, konkayı ve dış kulak yolu arka duvarının büyük kısmını vagusun auriküler dalı innerve eder. ${K8(854)} Kepçe çevresindeki alan bloğu vagusun bölgesini tutmaz. ${K8(854)}</p>
  ${sekil('kulak', 'Siniri seçin, alanını ve iğneyi görün', `Alanların sınırı şematiktir. ${K8('854–855')}`)}
  ${tablo(['Sinir', 'Alan', 'Blok'], [
    [`Aurikulotemporal (V3) ${K8(854)}`, 'Ön yüzün üst üçte ikisi', '27 G iğne tragusun ön üstünden; zigomanın arka kısmı üzerine, yüzeyel temporal arterin arkasına. Arter çok yakındır.'],
    [`Büyük auriküler (aurikularis magnus, C2–C3) ${K8(854)}`, 'Kepçenin alt arka kısmı, kulak memesi, mandibula açısı', 'Mastoid üzerinde: kulak memesinin arkasından girip arka oluk boyunca ilerletin.'],
    [`Küçük oksipital (C2–C3) ${K8(854)}`, 'Kepçenin üst kısmı, oksipital bölgenin yanı', 'Kulak memesinin arkasından arka oluk boyunca.'],
    [`Vagusun auriküler dalı (Arnold) ${K8(854)}`, 'Konka, dış kulak yolu arka duvarının çoğu (Ramsay Hunt bölgesi), zarın alt kısmı', 'Tragusu ters çevirin, 30 G iğneyle girin; aspirasyondan sonra 0,2 mL.']
  ])}
  <ul>
    <li>Arka yüz ve ön yüzün alt üçte biri büyük auriküler ve küçük oksipital sinirlerden duyu alır. ${K8(854)}</li>
    <li>Aurikulotemporal sinir parotisten geçer ve yüzeyel temporal arterle birlikte kulak yolunun önünde yükselir. ${K8(854)} Büyük auriküler sinir sternokleidomastoidin arka kenarından çıkar, ön ve arka dalları mandibula, parotis ve kepçeye yönelir. ${K8(854)}</li>
    <li><b>Yüzeyel servikal pleksus bloğu</b> büyük auriküler ve küçük oksipital sinirleri daha proksimalde tutar: apse ya da hematom drenajı, kulak kesisi, timpanomastoid cerrahi, koklear implant, otoplasti. ${K8(854)}</li>
    <li><b>Büyük auriküler sinir bloğu</b> timpanomastoid cerrahide opioidi ve bulantı–kusmayı azaltır. ${K8(854)}</li>
    <li><b>Vagus dalı bloğu:</b> miringotomi ve tüp, timpanoplasti, rüptüre zarın yamayla onarımı. ${K8(854)}</li>
    <li>Halka (ring) infiltrasyonu da dış kulak analjezisine etkili katkı sağlar. ${K8(854)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36e-skalp">
  <h2>Büyük oksipital sinir ve skalp bloğu</h2>
  <p class="intro">Skalpin duyusu yedi sinirle gelir. ${K8(855)} Hepsi yüzeyelleşir ve tek bir halka infiltrasyonuyla tutulabilir. ${K8(855)}</p>
  ${sekil('skalp', 'Yedi sinir, tek halka', `Alanlar şematiktir. ${K8(855)}`)}
  ${tablo(['Köken', 'Sinir', 'Alan'], [
    [`C2 ${K8('854–855')}`, 'Büyük oksipital', 'Oksipital çıkıntıdan vertekse'],
    [`C2–C3 ${K8(855)}`, 'Küçük oksipital', 'Kulak arkasındaki deri'],
    [`C2–C3 ${K8('854–855')}`, 'Büyük auriküler', 'Kulak memesi ve çevresi'],
    [`V1 ${K8(855)}`, 'Supraorbital, supratroklear', 'Alından lambdoid sütüre'],
    [`V2 ${K8(855)}`, 'Zigomatikotemporal', 'Alın ve şakağın küçük bir kısmı'],
    [`V3 ${K8(855)}`, 'Aurikulotemporal', 'Şakağın arka kısmı']
  ])}
  <div class="cols">
    <div class="card">
      <h3>Büyük oksipital sinir bloğu</h3>
      <ul>
        <li>Atlas ile aksis arasından çıkan C2’den köken alır, obliquus capitis inferior ile semispinalis capitis arasında yükselir. ${K8(854)} Üst ense çizgisinin biraz altında trapezius aponevrozunu deler; genellikle oksipital arterin hemen medialindedir. ${K8(854)}</li>
        <li>Mastoidden oksipital çıkıntıya, üst ense çizgisi boyunca çizilen hattın yaklaşık üçte ikisinde siniri, hemen lateralinde oksipital arter atımını arayın. ${K8('854–855')} Palpasyon parestezi yapabilir. ${K8(855)}</li>
        <li>25–27 G iğne oksiputa 90°; aspirasyondan sonra <b>1–3 mL</b>. Ardından bası: hem yayılım hem hemostaz. ${K8(855)}</li>
        <li>Başın üstünde uyuşma, başarı göstergesidir. ${K8(855)}</li>
        <li>Ultrasonda sinir iki kasın arasında, arterin yakınındadır; kitap bu tekniği tercih eder. ${K8(855)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Skalp bloğu</h3>
      <ul>
        <li><b>Kullanım:</b> laserasyon, yabancı cisim, yara eksplorasyonu, apse ya da subdural hematom drenajı, beyin cerrahisi, uyanık kraniyotomi; baş ağrısının tanı ve tedavisi. ${K8(855)}</li>
        <li><b>Teknik:</b> oksipital çıkıntıdan kaşlara, kulak üst kenarından geçen hat boyunca 1:200 000 epinefrinli infiltrasyon. ${K8(855)}</li>
        <li><b>Hacim:</b> tam halka için yaklaşık 30 mL. ${K8(855)} Bu hacim %0,25 bupivakainle 75 mg eder; 25 kg’da epinefrinli çözeltinin 3 mg/kg sınırına eşittir, daha düşük ağırlıkta bu sınırı aşar. ${K8(820)}</li>
        <li><b>Komplikasyon:</b> en sık hematom ve damar içi enjeksiyon. ${K8(855)}</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl36e-boyun">
  <h2>Boyun: servikal pleksus, larinks, stellat gangliyon</h2>
  <p class="intro">Servikal pleksus ve stellat bloğun çocukta endikasyonu az ama belirgindir. ${K8('855–856')} Stellat blok oldukça tehlikeli bir girişimdir. ${K8('855–856')}</p>
  ${sekil('boyun', 'Hiyoid boynuzu: değ, hafif geri çek, ver', `Larinks önden, stellat bölge enine kesitte, yüzeyel pleksus yandan gösterilir. ${K8('855–856')}`)}
  <ul>
    <li><b>Servikal pleksus:</b> servikal lenf nodu biyopsisi, tiroid nodülü eksizyonu, vokal kord cerrahisi. ${K8(855)} Sternokleidomastoid lateral kenarı boyunca deri altı infiltrasyon yalnız yüzeyel dalları tutar. ${K8(855)}</li>
    <li><b>Laringeal sinir, kullanım:</b> uyanık hastada kısa laringoskopi, zor hava yolu beklenirken uyanık entübasyon. ${K8('855–856')} Laringospazmın önlenmesinde ve tedavisinde de kullanılabilir. ${K8(856)}</li>
    <li><b>Laringeal sinir, teknik:</b> iki tarafta hiyoid boynuzunun dorsal ucunun hemen lateraline 27 G iğne. ${K8(856)} Temastan sonra iğne hafifçe geri çekilir ve ilaç cilt altına verilir. ${K8(856)} Kitaptaki miktar <b>%1 lidokain 0,1–0,2 mL/kg</b>, en çok 8 mL. ${K8(856)} Kitap bu hacmin taraf başına mı yoksa toplam mı olduğunu belirtmez. ${K8(856)}</li>
    <li><b>Stellat gangliyon, kullanım:</b> konjenital uzun QT’ye bağlı ventriküler taşiaritmi (sol taraf önerilir) ve üst ekstremitede ciddi aynı taraf dolaşım bozukluğu. ${K8(856)}</li>
    <li>Herpes zoster oftalmikus gibi belirli akut ağrılarda ve sempatik kökenli nadir kronik ağrılarda da yararlı olabilir. ${K8(856)}</li>
    <li><b>Stellat gangliyon, teknik:</b> ultrasonla longus colli kası bulunur, ilaç kasın üzerine verilir. ${K8(856)} Horner sendromu başarıyı doğrular. ${K8(856)} Anatomisi: <a href="#/dersler/anatomi/04a">Stellat gangliyon</a>.</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36e-ivra">
  <h2>İntravenöz rejyonal anestezi (IVRA) ve infiltrasyon teknikleri</h2>
  <p class="intro">Bier bloğu çocukta hiç yaygınlaşmadı. ${K8(856)} Kitap tekniği eskimiş sayar; bazı acil servislerde kırık onarımında sürmektedir. ${K8(856)}</p>
  ${sekil('ivra', 'Kilo ve sistolik basınçtan turnike ve doz', `İbre kitaptaki aralığın alt ucunu gösterir. Bu tarihsel hesap klinik turnike ayarı için kullanılmamalıdır. ${K8(856)}`)}
  <p>Kitaba göre teknik erişkindekiyle aynıdır, ayrıntısı <a href="#/dersler/klinik/23c">Ders 23c</a>’dedir. ${K8(856)} Aşağıdaki sıra Miller’ın 9. baskısındaki tarifi özetler.</p>
  <ol>
    <li>Kolu Esmarch bandajı ya da yer çekimiyle boşaltın. ${K8(856)}</li>
    <li>Kitapta proksimal turnike bandaj çıkarılmadan <b>sistolik basıncın 2–3 katına</b> şişirilir. ${K8(856)}</li>
    <li>%0,5 lidokain verin; <b>3 mg/kg’ı geçmeyin</b>. Adölesanda prilokain kullanılabilir. ${K8(856)}</li>
  </ol>
  <p>İki sorun vardır: çocuk turnike ağrısına çok az dayanır ve yöntem geçmişte birçok ölümden sorumlu tutulmuştur. ${K8(856)}</p>
  <div class="note"><b>Atlas notu.</b> Kitap %0,5 lidokaini hem 1 mL/kg hem en çok 3 mg/kg diye verir; 1 mL/kg ise 5 mg/kg eder. 3 mg/kg sınırına uyan en yüksek hacim 0,6 mL/kg’dır. ${K8(856)}</div>
  <div class="cols">
    <div class="card">
      <h3>İntradermal kabarcık</h3>
      <ul>
        <li>Çocukta neredeyse yalnız, uyanık hastada blok giriş yerini uyuşturmak için kullanılır. ${K8(856)}</li>
        <li>25–27 ya da 30 G iğne deriye teğet, eğim aşağı; deri altına geçmeyin. ${K8(856)}</li>
        <li>%0,5–1 lidokain ya da prilokain, epinefrinli veya epinefrinsiz, <b>0,5 mL’den az</b>. Portakal kabuğu görünümü oluşur, etki neredeyse anidir. ${K8(856)}</li>
        <li>Tek dezavantajı, enjeksiyonun orta derecede ağrılı olmasıdır. ${K8(856)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Yara infiltrasyonu</h3>
      <ul>
        <li>Sürekli yara kateterinin yararı erişkinde gösterilmiştir; çocukta yayın sınırlıdır. ${K8(856)}</li>
        <li><b>Ouaki:</b> alveolar greft için iliak krest donör yerinde periosta yakın kateter ve tek kullanımlık elastomerik pompayla 48 saat <b>%0,2 ropivakain 0,125 mL/kg/saat</b>. Analjezi iyiydi; üçüncü ayda ağrı skoru düşük, kronik ağrı azdı. ${K8(856)}</li>
        <li><b>Dashow:</b> ön iliak krestte kesi öncesi bupivakain infiltrasyonuna bupivakainli sünger eklendi. ${K8(856)} Ağrı, ilaç gereksinimi ve yatış süresi azaldı. ${K8(856)}</li>
        <li>Geniş yarada ve yineleyen enjeksiyonda bakteri bulaşı ile doz aşımına karşı önlem alın. ${K8(856)}</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl36e-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Karın duvarı ve penis, toraks, baş–boyun ve IVRA üzerine üç soru. Her önermeyi ayrı ayrı değerlendirin.</p>
  <div data-viz="mtf" data-q="kl36e-1"></div>
  <div data-viz="mtf" data-q="kl36e-2"></div>
  <div data-viz="mtf" data-q="kl36e-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl36e-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu · hesap alıştırması</h3>
    <p>Günübirlik tek taraflı inguinal herni onarımı ve sünnet için blok seçiminizi ve güvenlik önlemlerinizi anlatın. ${K8('845–848')} Hesap alıştırmasında 16 kg kullanın.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Seçenekler:</strong> geleneksel seçim santral bloktur, ama motor blok, idrar retansiyonu, kaşıntı, bulantı ve kusma yapabilir. ${K8(844)} Küçük karın cerrahisinde periferik blok yeterli analjezi sağlar. ${K8(844)}</li>
    <li><strong>Herni:</strong> ultrasonla ilioinguinal–iliohipogastrik blok. ${K8(847)} Kitaptaki karşılaştırmada TAP’tan daha iyi analjezi sağlamıştır. ${K8(847)} Hedef, internal oblik ile transvers kas arası; 0,1 mL/kg, yani 1,6 mL. ${K8(846)}</li>
    <li><strong>Sünnet:</strong> subpubik penil blok, her tarafa 0,1 mL/kg, yani 1,6 mL; epinefrinsiz. ${K8('847–848')} Pudendal blok seçenektir: her tarafa 0,3–0,4 mL/kg, en çok 15 mL. ${K8(848)}</li>
    <li><strong>Toplam doz:</strong> İlioinguinal ve iki taraflı penil blok örneğinde 3 × 1,6 = 4,8 mL. ${K8('846–847')} %0,25 levobupivakainle bu hacim 12 mg, yani 0,75 mg/kg eder. ${K8(846)} Tablo 76.7’de sade levobupivakain sınırı 3 mg/kg (en çok 200 mg) olarak verilir. ${K8(820)}</li>
    <li><strong>Güvenlik:</strong> İlioinguinal blokta enjeksiyondan önce aspire et. ${K8(846)} Penil blokta giriş yerinde enfeksiyonu dışla, orta hattan girme. ${K8(848)} Kavernöz cisme enjeksiyon damar içi enjeksiyona eşdeğerdir. ${K8(848)}</li>
    <li><strong>Eksik blok:</strong> genitofemoral dal ${K8(847)} ve perineal sinir atlanmış olabilir. ${K8('847–848')} Orşiopekside genitofemoral enjeksiyon ya da skrotal infiltrasyon ekle. ${K8(845)}</li>
    <li><strong>Taburculuk:</strong> istenmeyen femoral blok riskini (%10’a kadar) hesaba kat. ${K8(845)} Penis cerrahisinden sonra 12–24 saat güçlü analjezi gerekebileceğini aileye anlat. ${K8(847)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Göbek–SİAS çizgisini dörde bölüp fasyal klik giriş noktasını işaretleyin. ${K8(845)} Yanına karın duvarı kesitini çizin: üç kas, hedef düzlem, periton. ${K8('846–847')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) 20 kg çocukta T5 paravertebral blok: lateral uzaklık ve derinlik? ${K8(849)} (2) ESP’nin olası avantajları ve kitaptaki kanıt düzeyi nedir? ${K8('849–850')} (3) Yarık dudakta hangi bloklar? ${K8(851)} ${K8(854)} (4) Uzun QT’li çocukta hangi taraf stellat blok, başarı nasıl anlaşılır? ${K8(856)} (5) Çocukta Bier bloğu neden terk ediliyor? ${K8(856)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36e-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Rektus kılıfı orta hat içindir; ultrason doğru iğne yerini %44’ten %88’e çıkarır. ${K8(845)}</li>
    <li>Kitap ilioinguinal blokta fasyal klikle %85 başarısızlık bildirir. ${K8(846)} Ultrason basamaklarında hacim 0,1 mL/kg’dır. ${K8(846)} Herni çalışmasında TAP’tan daha iyi analjezi sağlamıştır. ${K8(847)}</li>
    <li>Penil blokta epinefrinsiz ilaç her tarafa 0,1 mL/kg (en çok 5 mL) ${K8('847–848')}; pudendal: tam perine için her tarafa 0,3–0,4 mL/kg. ${K8(848)}</li>
    <li>İnterkostal bloktan sonra gecikmiş pnömotoraks için izlem gerekir; günübirlik hastada yapılmaz. ${K8('848–849')}</li>
    <li>Paravertebral: 0,5 mL/kg, sonra 0,2–0,25 mL/kg/saat; derinlik 18,7 + 0,48 × kg mm. ${K8(849)} Bu baskıda ESP kanıtı sınırlıdır. ${K8('849–850')}</li>
    <li>İnfraorbital bloğun başlıca endikasyonu yarık dudak onarımıdır. ${K8(851)} Damağı da kapsamak için suprazigomatik maksiller blok: 0,15 mL/kg, en çok 5 mL. ${K8(851)}</li>
    <li>Larinks: hiyoid boynuzunda %1 lidokain, en çok 8 mL. Stellat blok: uzun QT’ye bağlı ventriküler taşiaritmide sol taraf, Horner başarı belirtisi. ${K8(856)}</li>
    <li>Miller’ın bu baskısında Bier bloğu için lidokain üst sınırı 3 mg/kg’dır. ${K8(856)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="36e"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/36d">← Pediatrik üst ekstremite (brakiyal pleksus, terminal) ve alt ekstremite periferik sinir blokları</a>
    <a href="#/dersler/klinik/37a">Sonraki: Pediatrik kalp fizyolojisi, konjenital kalp hastalıkları, sendromlar ve evreli tek ventrikül palyasyonu (Norwood–Glenn–Fontan) →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler });

  VERI.sorular['kl36e-1'] = soru(1,
    'Çocukta karın duvarı ve penis blokları hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B76 · Gövde blokları',
    [
      { t: 'Rektus kılıfı bloğunda lokal anestezik, rektus kası ile ön rektus kılıfı arasına verilir.', d: false, n: 'Yanlış. Hedef, rektus kası ile arka kılıf arasındaki potansiyel boşluktur [[K8 C2 s. 845]].' },
      { t: 'Orşiopekside ilioinguinal blok tam analjezi için genitofemoral enjeksiyon ya da skrotal infiltrasyonla desteklenir.', d: true, n: 'Doğru. Orşiopekside tam analjezi bu eklerden birini gerektirir [[K8 C2 s. 845]].' },
      { t: 'Herni cerrahisinde ultrason eşliğinde TAP bloğu, ultrason eşliğinde ilioinguinal–iliohipogastrik bloktan daha iyi postoperatif analjezi sağlamıştır.', d: false, n: 'Yanlış. Üstün olan ilioinguinal–iliohipogastrik bloktur; TAP olasılıkla genitofemoral sinirin genital dalını yeterince tutmaz [[K8 C2 s. 847]].' },
      { t: 'Penil blokta lokal anesteziğe adrenalin eklenmesi mutlak kontrendikedir.', d: true, n: 'Doğru. Adrenalin kullanımı ve girişim yerinde deri enfeksiyonu mutlak kontrendikasyonlardır [[K8 C2 s. 848]].' },
      { t: 'Pudendal blokta her tarafa 0,3–0,4 mL/kg verildiğinde dorsal penis siniri de bloke olur.', d: true, n: 'Doğru. Bu hacim (en çok 15 mL) pudendal sinirin bütün dallarını tutar; 0,1 mL/kg ise genellikle skrotumun arkasıyla sınırlı kalır [[K8 C2 s. 848]].' }
    ]);

  VERI.sorular['kl36e-2'] = soru(2,
    'Çocukta interkostal, paravertebral ve erektör spina blokları hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B76 · Toraks blokları',
    [
      { t: 'Torasik paravertebral blok hem somatik hem sempatik blok oluşturur.', d: true, n: 'Doğru. Sempatik zincir, ilacın verildiği alanın içindedir [[K8 C2 s. 849]].' },
      { t: 'İnterkostal blok, izlem gerektirmediği için günübirlik cerrahiye uygundur.', d: false, n: 'Yanlış. Gecikmiş pnömotoraks tehlikesi yakın izlem gerektirir; blok günübirlik cerrahiye uygun değildir [[K8 C2 s. 848]].' },
      { t: 'Kitabın formülüne göre 10 kg bir çocukta paravertebral alan derinliği yaklaşık 48 mm’dir.', d: false, n: 'Yanlış. 18,7 + 0,48 × 10 = 23,5 mm’dir [[K8 C2 s. 849]].' },
      { t: 'Aynı taraftan geçirilmiş torakotomi, torasik paravertebral blok için kontrendikasyondur.', d: true, n: 'Doğru. Pnömotoraks ya da akciğer parankimi delinmesi riski artar [[K8 C2 s. 849]].' },
      { t: 'Miller’ın 9. baskısında erektör spina bloğunun çocukta etkinliği kesin kanıtlanmış kabul edilir.', d: false, n: 'Yanlış. Bu baskıdaki veriler olgu raporları ve serilerle sınırlıdır; kesin kanıt yoktur [[K8 C2 s. 849–850]].' }
    ]);

  VERI.sorular['kl36e-3'] = soru(3,
    'Çocukta baş–boyun blokları ve intravenöz rejyonal anestezi hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B76 · Yüz, baş, boyun ve IVRA',
    [
      { t: 'İnfraorbital sinir bloğunun çocuktaki başlıca cerrahi endikasyonu yarık dudak onarımıdır.', d: true, n: 'Doğru. Blok bu çocuklarda analjeziyi iyileştirir ve opioid kullanımını azaltır [[K8 C2 s. 851]].' },
      { t: 'Suprazigomatik maksiller blokta iğne, sfenoidin büyük kanadına değdikten sonra pterigopalatin fossaya yönlendirilir.', d: true, n: 'Doğru. Büyük kanada 10–15 mm’de, yeniden yönlendirilen iğneyle fossaya 35–45 mm’de ulaşılır [[K8 C2 s. 851]].' },
      { t: 'Kulak kepçesi çevresine yapılan bölgesel alan bloğu, vagusun auriküler dalının beslediği dış kulak yolu bölgesini de uyuşturur.', d: false, n: 'Yanlış. Çevresel alan bloğu Ramsay Hunt bölgesini kapsamaz; bu bölge için auriküler dal ayrıca bloke edilir [[K8 C2 s. 854]].' },
      { t: 'Konjenital uzun QT sendromuna bağlı ventriküler taşiaritmide sol stellat gangliyon bloğu önerilir.', d: true, n: 'Doğru. Çocuktaki az sayıdaki özgül endikasyondan biridir [[K8 C2 s. 856]].' },
      { t: 'Miller’ın 9. baskısındaki intravenöz rejyonal anestezi tarifinde turnike, Esmarch bandajı çıkarılmadan önce sistolik basıncın 2–3 katına şişirilir.', d: true, n: 'Doğru. Kitapta ekstremite boşaltıldıktan sonra turnike sistolik basıncın 2–3 katına şişirilir, ardından bandaj çıkarılır ve ilaç verilir [[K8 C2 s. 856]].' }
    ]);
})();
