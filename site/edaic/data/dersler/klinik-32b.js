VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl32b_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['oturur', 'Oturur pozisyon'],
    ['beyin', 'Beyin perfüzyonu'],
    ['vhe', 'Hava embolisi'],
    ['boyun', 'Boyun ve pnömosefali'],
    ['robotik', 'Robotik cerrahi'],
    ['sinir', 'Sinir hasarı'],
    ['onlem', 'ASA önlemleri'],
    ['ulnar', 'Ulnar sinir'],
    ['pleksus', 'Brakiyal pleksus'],
    ['ust', 'Radyal, medyan, SSEP'],
    ['alt', 'Alt ekstremite'],
    ['emg', 'Değerlendirme ve EMG'],
    ['basi', 'Bası ve ısırık'],
    ['nora', 'NORA'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/32b'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 32 · Ders 32b · Miller ek',
    baslik: 'Oturur ve robotik pozisyonlar, periferik sinir hasarı, bası/ısırık yaralanmaları ve NORA',
    lede: `Oturur pozisyonda başlıca tehlikeler venöz hava embolisi ve beyin hipoperfüzyonudur. ${K8('1133–1135')} Periferik sinir hasarı ise nadirdir, ama Amerikan Anesteziyologlar Derneğinin (ASA) kapanmış dava verilerinde ölümden sonra ikinci sıradadır. ${K8(1136)}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl32b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl32b-oturur">
  <h2>Oturur pozisyon: cerraha kolaylık, hastaya risk</h2>
  <p class="intro">Üst posterior servikal omurga ve posterior fossaya mükemmel erişim sağlar; kan yerçekimiyle boşaldığı için cerrahi alan daha temiz, kan kaybı daha azdır. ${K8(1133)}</p>
  ${sekil('oturur', 'Mayfield pimleriyle oturur pozisyon', `Numaralara dokunun: baş tespiti, çene–göğüs aralığı, kollar, kalça, dizler ve ayaklar. ${K8('1133–1134')} ${K8(1141)}`)}
  <p>Hasta aslında dik oturmaz, yarı yatar durumdadır. ${K8(1134)} Omuz cerrahisinin <b>şezlong</b> (çim sandalyesi) pozisyonunda baş daha da yatıktır. ${K8(1133)} Lateral dekübite göre üstünlüğü, omuza önden ve arkadan erişim ile kolun geniş hareketidir. ${K8(1133)} Oturur pozisyonda hava yoluna erişim genellikle mükemmeldir, yüz ödemi daha azdır, pulmoner mekanik makul ölçüde korunur. ${K8(1133)}</p>
  <h3>Hastayı yerleştirirken</h3>
  <ul>
    <li><b>Kalça.</b> Siyatik siniri germemek için fleksiyon 90°’den az olmalıdır. ${K8(1133)}</li>
    <li><b>Diz ve ayak.</b> Dizler hafif bükülür, ayaklar desteklenip yastıklanır. ${K8(1133)} Bacaklar, venöz dönüş için olabildiğince yüksekte tutulur. ${K8(1134)}</li>
    <li><b>Kollar.</b> Omuzları hafif kaldıracak biçimde destekleyin; dirseğin ulnar bölgesine basmayın. ${K8('1133–1134')} Kolları karın üzerine yerleştirip desteklemek yaygın bir varyasyondur. ${K8(1134)}</li>
    <li><b>Baş.</b> Sert pimlerle ya da bantla özel başlığa sabitlenir. ${K8(1133)} Desteği tercihen masanın sırt bölümüne takın; acilde başlığı ayırmadan sırt indirilebilir. ${K8(1134)}</li>
  </ul>
  <h3>Pozisyonun komplikasyonları</h3>
  <p>Venöz hava embolisi (VHE), hemodinamik instabilite, serebral iskemi, pnömosefali, kuadripleji, omurilik enfarktüsü, makroglossi ve periferik sinir yaralanması. ${K8('1133–1135')}</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-beyin">
  <h2>Manşon kolda, beyin yukarıda</h2>
  <p class="intro">Baş yukarıdaki her pozisyonda kan basıncı, beynin yüksekliği hesaba katılarak düzenlenir. ${K8(1134)}</p>
  ${sekil('beyin', 'Kalp düzeyindeki basınç beyinde ne kadar kalır?', `Ortalama arter basıncını (OAB) ve başın kalpten yüksekliğini değiştirin; beyin düzeyindeki basıncı okuyun. ${K8(1135)}`, `Örnek hidrostatik modelde beyin düzeyindeki OAB (mmHg) = kalp düzeyindeki OAB − 0,78 × yükseklik (cm). Katsayı, aynı bölümde bacak için verilen basınç farkından uyarlanmıştır. ${K8(1128)} ${K8(1134)}`)}
  <p>Oturur pozisyonda kan vücudun alt kısmında birikir; hipotansiyon çok yaygındır. ${K8(1135)} Ortalama ve sistolik arter basıncı ile kardiyak indeksin üçü de düşer. ${K8(1135)} Bu yüzden hastayı <b>kademeli</b> oturtun; intravenöz sıvı ve vazopressör hazır beklesin. ${K8(1135)}</p>
  <h3>Serebral iskemi için öne sürülen nedenler</h3>
  <ul>
    <li>Azalan kalp debisine bağlı düşük serebral perfüzyon ${K8(1135)}</li>
    <li>İstemli ya da istemsiz hipotansiyon ${K8(1135)}</li>
    <li>Anestezinin kompansatuvar mekanizmaları ortadan kaldırması ${K8(1135)}</li>
    <li>Basınç ayarlanırken başın yüksekliğinin unutulması ${K8(1135)}</li>
    <li>Baş yana çevrilince vertebral arterin daralması ya da tıkanması ${K8(1135)}</li>
    <li>Hava embolisi ${K8(1135)}</li>
  </ul>
  <p>Omuz artroskopisi geçiren 124 hastada serebral desatürasyon şezlong pozisyonunda %80, lateral dekübitte %0 bulundu. ${K8(1135)} Hipotansif dönemlerdeki geçici düşüşte efedrin ve fenilefrin serebral perfüzyon basıncını düzeltti. ${K8(1135)} Serebral oksimetre erken tanıya yardımcı olabilir, ama altın standardı yoktur. ${K8(1135)} Değer pozisyon ve karbondioksitle de değişir; ventilasyon ve pozisyon sabitken yorumlayın. ${K8(1135)}</p>
  <p><b>Pratik hedef:</b> basıncı beyin düzeyine göre izleyin, hipotansiyon ve bradikardiyi önleyin ya da hızla tedavi edin, başı serebral damarları tehlikeye atan uç konumlara getirmeyin. ${K8(1135)} Şezlongda basınç izlemi: <a href="#/dersler/klinik/17b">Ders 17b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-vhe">
  <h2>Venöz hava embolisi: erken duy, girişi kapat</h2>
  <p class="intro">Cerrahi alan kalbin üzerinde, dural venöz sinüsler açık ve kapaksızdır; hava kalbe doğru çekilebilir. ${K8(1133)} Oturur pozisyonda VHE için sürekli monitörizasyon <b>şarttır</b>, ancak tek bir standart yöntem yoktur. ${K8(1135)}</p>
  ${sekil('vhe', 'Ne kadar hava, hangi monitör?', `Hava miktarını artırın ve TÖE ile TTD’nin algılama düzeylerini karşılaştırın. ${K8(1135)}`, `Eksen logaritmiktir. Kaynak yalnız TÖE, transtorasik Doppler ve tahmini ölümcül hacim için sayı verir; diğer monitör izleri şematiktir ve sayısal eşik göstermez. ${K8(1135)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>VHE monitörleri, en duyarlıdan geç bulguya</caption>
    <thead><tr><th scope="col">Monitör</th><th scope="col">Duyarlılık</th></tr></thead>
    <tbody>
      <tr><th scope="row">Transözofageal ekokardiyografi (TÖE)</th><td>En duyarlısı: 0,02 mL/kg. Oturur beyin cerrahisinde hastaların büyük çoğunluğunda bir miktar hava gösterir. ${K8(1135)}</td></tr>
      <tr><th scope="row">Transkraniyal Doppler</th><td>Orta serebral arteri izler; neredeyse TÖE kadar duyarlıdır. ${K8(1135)}</td></tr>
      <tr><th scope="row">Transtorasik Doppler (TTD)</th><td>En duyarlı noninvaziv monitör: yaklaşık 0,05 mL/kg. Prob sol ya da sağ sternal sınıra yakın, 2–4. interkostal aralıklar arasına konur. ${K8(1135)}</td></tr>
      <tr><th scope="row">Pulmoner arter kateteri, özofagus stetoskobu, soluk sonu CO₂ (ETCO₂)</th><td>Çok daha az duyarlı. ${K8(1135)}</td></tr>
      <tr><th scope="row">EKG ve puls oksimetre</th><td>Daha geç bulgu. ${K8(1135)}</td></tr>
    </tbody></table></div>
  <p>Şiddeti hava miktarı ve giriş hızı belirler. ${K8(1135)} Hayvan verileri erişkinde 3–5 mL/kg’ın öldürücü olduğunu düşündürür; gerçekte çok daha azı da yetebilir. ${K8(1135)} Aritmi, desatürasyon, akut pulmoner hipertansiyon, dolaşım bozukluğu ve kalp durması gelişebilir. ${K8(1133)} Ölçüm ve derecelendirme standardı olmadığından bildirilen insidans çok değişkendir. ${K8(1133)}</p>
  <h3>Patent foramen ovale (PFO) varsa</h3>
  <p>Hava arteriyel tarafa geçerse inme ya da miyokard enfarktüsü yapabilir. ${K8(1133)} Bu nedenle ameliyat öncesi kontrast ekokardiyografi geleneksel öneridir; negatif sonuç septumun sağlam olduğunu garanti etmez. ${K8(1133)} PFO genellikle oturur pozisyona kontrendikasyon sayılmıştır. ${K8(1135)} Kitapta aktarılan bir inceleme bu görüşü sorgular. bilinen PFO’lu hastaların %40’ında VHE saptandı, paradoksal emboli hiç görülmedi. ${K8(1135)} Kararı cerrah ve anestezist tartışarak, hastanın bilgilendirilmiş onamıyla verin. ${K8(1135)}</p>
  <h3>Tedavi</h3>
  ${sekil('tedavi', 'Her müdahale havanın hangi basamağını keser?', `Müdahaleyi seçin; açık sinüsten sağ kalbe giden havanın nerede durduğuna bakın. ${K8(1135)}`, `Kalp ve damar yolu şematiktir. ${K8(1135)}`)}
  <ol>
    <li><b>Girişi durdurun.</b> Cerrah ameliyatı durdurur, alanı normal salinle doldurur, gerekirse kemik mumu uygular. ${K8(1135)}</li>
    <li><b>Solunan gazdaki O₂ oranını %100 yapın.</b> Hipoksemi veya hipotansiyonda yardımcıdır; denitrojenasyonla embolinin hacmini küçültebilir. ${K8(1135)}</li>
    <li><b>Dolaşımı destekleyin.</b> İntravenöz sıvı ve vazoaktif ajan verin. ${K8(1135)}</li>
    <li><b>Pozisyon.</b> K8, uygun olgularda sol yan aşağıda Trendelenburg pozisyonunu tarif eder, ancak bazı ameliyatlarda zor ya da olanaksızdır. ${K8(1135)}</li>
    <li><b>Aspire edin.</b> Santral venöz kateter bunun için genellikle ameliyattan önce yerleştirilir. ${K8(1135)} Ex vivo çalışmada çok ve tek açıklıklı kateterler verilen havanın %50–60’ını geri aldı. ${K8(1135)}</li>
  </ol>
  <div class="note plain"><b>Atlas notu.</b> Çeviri sol yan baş aşağı pozisyonun sağ ventrikül çıkışında hava bloğu “oluşturmak” için verildiğini yazar ${K8(1135)}; amaç havayı çıkış yolundan uzaklaştırarak bloğu <b>önlemek ya da gidermektir</b>.</div>
  <p>Kateter ucunun yeri ve arka çukur cerrahisindeki akış: <a href="#/dersler/klinik/08a">Ders 08a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-boyun">
  <h2>Aşırı boyun fleksiyonu omuriliği, damarları ve dili riske atar</h2>
  <p class="intro">Uç boyun pozisyonu arter ve ven akımını engelleyebilir; beyinde hipoperfüzyon ya da venöz konjesyon doğar. ${K8(1133)}</p>
  ${sekil('boyun', 'Çene ile göğüs arasında kaç parmak?', `Boyun fleksiyonunu artırın, TÖE probunu ekleyin; tüp, dil ve omurilik açısından riski izleyin. ${K8(1133)} ${K8(1141)}`, `Şematik sagital kesit; fleksiyon kaydırıcısı derece vermez. ${K8(1141)}`)}
  <h3>Servikal omurilik</h3>
  <p>ASA Kapanmış Davalar’ın 1970–2007 incelemesinde oturur pozisyondaki cerrahi servikal omurilik yaralanması için risk etkeniydi. ${K8(1133)} Kesin mekanizma bilinmez; hiperekstansiyon, hiperfleksiyon ve aşırı rotasyon risk etkenidir. ${K8(1133)} Kuadripleji ve omurilik enfarktüsünün, bu konumlarda bozulan arteriyel perfüzyona bağlı olabileceği düşünülür. ${K8(1135)} Servikal hareket açıklığını ameliyattan önce muayene edin; fleksiyonda mandibula ile sternum arasında yeterli boşluk bırakın. ${K8(1133)}</p>
  <h3>Makroglossi</h3>
  <p>Oturur pozisyondaki ameliyatlardan sonra bası, iskemi ve azalan venöz dönüş dilde şişmeye yol açabilir. ${K8(1141)} Nöroşirürji sonrası bildirilen makroglossi olgularının %50’sinde ameliyat 8 saatten uzundu, %40’ı suboksipital ya da posterior fossa girişimiydi. ${K8(1141)} Aşırı fleksiyon endotrakeal tüpü de tıkayabilir. ${K8(1141)} Klasik öneri, çene ile göğüs arasında <b>iki parmak</b> boşluktur. ${K8(1141)} TÖE probu bükülmüş omurga ile hava yolu arasında kaldığından dil ve larinks üzerindeki basıyı artırır; ek dikkat ister. ${K8(1141)}</p>
  <h3>Pnömosefali</h3>
  <p>Oturur servikal ya da posterior fossa cerrahisinden sonra görüntülemelerin neredeyse tümünde saptanır. ${K8(1135)} <b>Tansiyon pnömosefali</b> çok nadirdir: subdural ya da ventriküler hava intrakraniyal yapılara basar. ${K8(1135)} Tedavisi hızlı tanı ve havanın cerrahi boşaltılmasıdır. ${K8(1135)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-robotik">
  <h2>Robotik cerrahide pozisyon ve erişim</h2>
  <p class="intro">Robot yerleştikten sonra hastaya erişim sınırlıdır; monitörler, hatlar, yastıklar ve pozisyon önceden tamamlanır. ${K8(1135)}</p>
  ${sekil('robotik', 'Karın şişer, masa eğilir, akciğer küçülür', `Sırtüstünden dik Trendelenburg’a ilerleyin; diyaframın yerini ve hava yolu basıncını izleyin. ${K8(1136)}`, `Akciğer hacimleri şematiktir; basınç artışı için kaynak üst sınırı, “%50’ye kadar”, verir. ${K8(1136)}`)}
  <p>Çalışmalar çoğunlukla ürolojik ve jinekolojik girişimleri ele alır. ${K8(1135)} Hasta 30–45° dik Trendelenburg’da ya da litotomi pozisyonundadır. Kollar gövde yanında nötraldir. ${K8(1135)} Hemodinamik değişimin büyük bölümü insüflasyondan gelir; solunum mekaniği pozisyondan da etkilenir. ${K8(1136)} Fonksiyonel rezidüel kapasite (FRK) laparoskopiyle azalır, dik eğimle daha da düşer; göğüs sabitlemesi bunu kötüleştirebilir. ${K8(1136)}</p>
  <p>Pik ve plato basınçları %50’ye kadar yükselir. ${K8(1136)} Karbondioksit insüflasyonu dakika ventilasyonu gereksinimini de artırdığından mekanik ventilasyon zorlaşır. ${K8(1136)} Sistem güvenliği ve öteki fizyolojik etkiler: <a href="#/dersler/klinik/31">Ders 31</a>.</p>
  <h3>Kaymayı ve sinir hasarını önlemek</h3>
  <ul>
    <li><b>Önce deneyin.</b> Robotu yanaştırmadan dik eğimi uygulayın: hasta kayıyor mu, fizyolojik olarak tolere ediyor mu? ${K8(1136)}</li>
    <li><b>Sabitleyin.</b> Kaymaz şilte veya göğüs kemeri kaymayı azaltabilir. ${K8(1135)} Dik Trendelenburg’da mümkünse omuzluk kullanmayın. ${K8(1137)} Omuzluk, boyun–omuz arasını gererek brakiyal pleksus hasarı yapabilir; kullanılıyorsa boyundaki gerilmeyi izleyin. ${K8(1135)}</li>
    <li><b>Hava yolu.</b> Yer değiştirmesin diye tüpü iyi sabitleyin, yüzü ekipmandan koruyan bir engel koyun. ${K8('1135–1136')} Endotrakeal tüp çevresinde hava kaçağı olup olmadığını ameliyatın başında ve ekstübasyondan önce belgeleyin. ${K8(1136)}</li>
  </ul>
  <h3>Pozisyon komplikasyonları</h3>
  <p>İnsidans %0,8–6,6’dır; çoğu çalışmada %1’in altındadır. ${K8(1136)} Bir çalışmada uzun ameliyat, yüksek ASA skoru ve fazla intravenöz sıvı risk etkeniydi; jinekolojik bir seride tek ilişkili etken geçirilmiş karın cerrahisiydi. ${K8(1136)}</p>
  <p>Robotik prostatektomide en sık göz yaralanması, periferik sinir yaralanması, rabdomiyoliz ve kompartman sendromu görüldü; insidans açık cerrahiden farklı değildi. ${K8(1136)} Ankete yanıt veren ASA üyelerinin %21,7’si Trendelenburg’a bağlı komplikasyon yaşamıştı. ${K8(1136)} En çok hava yolu–yüz ödemi ve brakiyal pleksus hasarı hatırlandı. ${K8(1136)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-sinir">
  <h2>Periferik sinir hasarı: nadir, ama çok dava edilen</h2>
  <p class="intro">1990–1999 çalışmalarında perioperatif sinir hasarı sıklığı %0,03–0,11’dir. ${K8(1136)} ASA’nın kapanmış davalarında sinir hasarının payı %22’dir. ${K8(1136)}</p>
  ${sekil('dava', 'Sinir hasarı davalarının dağılımı nasıl değişti?', `Dönemi seçin; ulnar payın azaldığını, omurilik payının arttığını görün. ${K8('1136–1138')}`, `İlk iki görünüm davaları, üçüncüsü tek merkezdeki hasarları gösterir. ${K8(1136)} Kaynakta karşılığı olmayan dönem–sinir çifti boş bırakılır. ${K8('1136–1138')}`)}
  <p>Belirti parestezi, karıncalanma, kas zayıflığı ya da ekstremitede ağrı olabilir; liste bunlarla sınırlı değildir. ${K8(1136)}</p>
  <p>Sinir hasarı davalarının payı 1970’lerdeki %15’ten yükselmiştir. ${K8(1136)} 5.280 davalık incelemede (1990–2007) çoğu hasta iyileşti, %23’ünde hasar kalıcıydı. ${K8(1136)} Omurilik ve lumbosakral kök hasarındaki artış ağırlıklı olarak bölgesel anesteziyle ilişkiliydi. ${K8(1136)} Bilinen mekanizmalar arasında epidural hematom ile kimyasal yaralanmanın toplam payı %29’du. ${K8(1136)}</p>
  <p>Tek merkezli 380.680 hastalık seride ise 112 hasar vardı: %60 duyusal, %24 duyusal ve motor, %14 saf motor. ${K8(1136)} Bu serinin sıklık verileri, bölgesel anestezi sonrasında daha çok dava bildiren ASA verilerinden farklıdır. ${K8(1136)}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitap bu seride insidansı %0,3 yazar ${K8(1136)}; 112/380.680 yaklaşık <b>%0,03</b> eder.</div>
  <h3>Sinir nasıl yaralanır?</h3>
  ${sekil('mekanizma', 'Gerilme, bası ve kesi', `Mekanizmayı seçin; aksonlara, miyeline ve sinirin damarlarına ne olduğunu karşılaştırın. ${K8(1136)}`, `Enine ve boyuna kesit şematiktir. ${K8(1136)}`)}
  <p>Aksonlar endonöryumla, fasiküller perinöryumla sarılıdır; kanı vasa nervorum getirir. ${K8(1136)} Schwann hücrelerinin oluşturduğu miyelin iletimi hızlandırır. ${K8(1136)} Ayrıntı: <a href="#/dersler/fizyoloji/44">Nöronun yapısı ve işlevi</a>. ${K8(1136)} </p>
  <p>Gerilme, bası ve transeksiyon hem duyu hem motor liflerini etkileyebilir. ${K8(1136)} Bası, siniri ya da miyelini doğrudan ezebilir veya damarını kapatıp iskemi yapabilir. ${K8(1136)} Transeksiyon kısmi ya da tam, keskin ya da künt olabilir. ${K8(1136)} Hasar, sinir anatomisine dayanan Seddon ya da Sunderland sınıflamasıyla derecelendirilir. ${K8(1136)}</p>
  <div class="cols">
    <div class="card"><h4>Hastaya ait riskler</h4><ul><li>Hipertansiyon, diyabet, periferik vasküler hastalık ${K8(1136)}</li><li>İleri yaş, ağır alkol ve tütün kullanımı ${K8(1136)}</li><li>Düşük vücut kitle indeksi (VKİ) ve obezite ${K8(1136)}</li><li>Önceden var olan nöropati ya da parestezi ${K8(1137)}</li></ul></div>
    <div class="card"><h4>Anestezi ve cerrahiye ait riskler</h4><ul><li>Genel ve epidural anestezi; monitörize bakım, spinal ve periferik blokla karşılaştırıldığında ${K8(1136)}</li><li>Uzamış cerrahi ${K8(1136)}</li><li>Duyu ya da bilinç kapalı olduğundan ağrı erken uyarı sağlayamayabilir ${K8(1136)}</li></ul></div>
  </div>
  <p><b>Çift ezilme (double crush):</b> iki ayrı subklinik hasar birlikte, klinik olarak anlamlı nöropati yapabilir. ${K8(1137)} Eski belirtileri bu yüzden ameliyattan önce sorun. ${K8(1137)} Yine de tek hastada kesin mekanizma çoğu zaman bulunamaz; uygun pozisyon ve yastığa rağmen hasar gelişebilir. ${K8(1137)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-onlem">
  <h2>ASA 2018: sinirleri eklem eklem korumak</h2>
  <p class="intro">İki şeyden kaçının: siniri geren pozisyon ve yüzeyel sinire binen bası. ${K8(1137)} Mümkün olduğunca hastanın duruşu doğal görünmelidir. ${K8(1137)}</p>
  ${sekil('onlem', 'Pozisyonu düzeltin', `Bölgeyi seçin, riskli konumdan önerilen konuma geçin; gerilen ya da ezilen sinire bakın. ${K8('1137–1138')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Sinire göre öneriler</caption>
    <thead><tr><th scope="col">Sinir</th><th scope="col">Ne yapılır?</th></tr></thead>
    <tbody>
      <tr><th scope="row">Brakiyal pleksus</th><td>Supinde kol abdüksiyonunu mümkünse 90° ile sınırlayın. ${K8(1137)} Tablo 34.1 supinde 90°’nin altını önerir. ${K8(1138)} Pronda bazı hastalar daha fazla abdüksiyonu rahat tolere edebilir. ${K8(1137)} Supin ve pronda başı yana aşırı çevirmeyin. ${K8(1138)} Dik baş aşağıda omuzluk, armut yastık ve kol abdüksiyonundan kaçının; kaymaz şilte kullanın. ${K8(1138)} Lateralde ruloyu aksilladan uzağa, göğüs altına koyun. ${K8(1138)} Santral kateter takarken internal juguler veni ultrasonla bulun. ${K8(1138)}</td></tr>
      <tr><th scope="row">Ulnar</th><td>Postkondiler (ulnar) oluğa basmayın. ${K8(1137)} Kol tahtasında ön kol supinasyonda ya da nötral, gövde yanında nötral olsun. ${K8(1137)} Mümkünse dirseği bükmeyin. ${K8(1137)}</td></tr>
      <tr><th scope="row">Radyal</th><td>Humerusun spiral oluğuna uzun süre basmayın. ${K8(1137)}</td></tr>
      <tr><th scope="row">Medyan</th><td>Dirseği, ameliyat öncesi muayenede rahat olan aralıktan fazla açmayın. ${K8(1137)}</td></tr>
      <tr><th scope="row">Siyatik</th><td>Hamstring kaslarını rahat aralığın ötesinde germeyin; kalça fleksiyonunu diz açısıyla birlikte değerlendirin. ${K8(1137)} Aşırı kalça fleksiyonundan, diz ekstansiyonundan ve belin burulmasından kaçının. ${K8(1138)}</td></tr>
      <tr><th scope="row">Femoral</th><td>Mümkün olduğunca kalçanın ekstansiyonundan ve fleksiyonundan kaçının. ${K8(1137)}</td></tr>
      <tr><th scope="row">Peroneal</th><td>Fibula başına uzun süreli basıyı önleyin, özel dolgulu yastık kullanın. ${K8(1137)} Litotomi süresini kısaltın; bacakları iki yardımcı aynı anda indirsin. ${K8(1138)}</td></tr>
      <tr><th scope="row">Omurilik ve kökler</th><td>Aşırı servikal fleksiyon ve ekstansiyondan kaçının. ${K8(1138)} Antikoagülan alan hastada bölgesel anestezi için güncel kılavuza bakın. ${K8(1138)}</td></tr>
    </tbody></table></div>
  <ul>
    <li><b>Önce.</b> Vücut şekli, nörolojik belirti, diyabet, periferik vasküler hastalık, alkol bağımlılığı, artrit ve cinsiyeti öykü ve muayenede değerlendirin. ${K8(1137)} Uygunsa hastanın planlanan pozisyonu rahat tolere edip etmediğine bakın. ${K8(1137)}</li>
    <li><b>Sırasında.</b> Üst ekstremitenin konumunu aralıklı denetleyin. ${K8(1137)} Üst kolda otomatik kan basıncı manşonunun uygun kullanımına dikkat edin. ${K8(1137)}</li>
    <li><b>Dolgu.</b> Yastıklı kol tahtası ve lateral pozisyonda göğüs rulosu kullanılabilir. ${K8(1137)} Dolgu ağırlığı geniş alana yaymalı, sıkı olmamalıdır. ${K8(1137)} Hiçbir malzemenin ötekine üstünlüğü gösterilmemiştir. ${K8(1137)}</li>
    <li><b>Sonra.</b> Ekstremite sinir işlevini basitçe muayene edin; yapılan pozisyon işlemlerini kaydedin. ${K8(1137)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32b-ulnar">
  <h2>Ulnar sinir: avuç yukarı, ama garanti yok</h2>
  <p class="intro">Sinir dirsekte yüzeyeldir; nöropatisi çok etkenlidir ve her zaman önlenemez. ${K8('1137–1138')}</p>
  ${sekil('ulnar', 'Dirsekte ulnar sinirin yolu', `Numaralara dokunun: postkondiler oluk, kübital tünel, retinakulum ve koronoid tüberkül. ${K8('1137–1138')}`)}
  <p>Uyanık gönüllülerde kol konumunun ulnar sinire bası ve somatosensoriyel uyarılmış potansiyeller (SSEP) üzerindeki etkisi araştırıldı. ${K8('1137–1138')} Ulnar sinire en az bası supinasyonda, sonra nötral konumdaydı. ${K8(1138)} Nötral kolda abdüksiyon 30°’den 90°’ye doğru açılınca bası azaldı. ${K8(1138)} SSEP bozukluğuna her zaman klinik sıkışma belirtisi eşlik etmedi. ${K8(1138)}</p>
  <h3>Kim, ne zaman?</h3>
  <ul>
    <li><b>Sıklık.</b> Kardiyak dışı cerrahide 1.502 hastanın 7’sinde gelişti; 3’ünde iki yıl sonra hâlâ belirti vardı. ${K8(1137)}</li>
    <li><b>Geç başlar.</b> Üç aydan uzun süren olguların %57’sinde belirti 24 saatten sonra ortaya çıktı. ${K8(1138)} Dava verilerinde başlangıç ortalama 3. gündü. ${K8(1138)}</li>
    <li><b>Kimde?</b> Aynı seride hastaların %70’i erkekti, %9’unda belirtiler iki taraflıydı. ${K8(1138)} Uzun yatan, çok zayıf ya da obez hasta yüksek risklidir. ${K8(1138)} Dava serisinde ileri yaş da öne çıkar. ${K8(1138)}</li>
    <li><b>Neden erkek?</b> Koruyucu yağ daha az, fleksör retinakulum daha kalın, koronoid çıkıntının tüberkülü daha büyüktür; sinir kübital tünelde daha kolay sıkışır. ${K8(1138)}</li>
    <li><b>Mekanizma çoğu kez belirsizdir.</b> İntraoperatif pozisyon ya da anestezi tekniğiyle ilişki doğrulanmadı. ${K8(1138)} Davaların yalnız %9’unda açık mekanizma vardı; %27’sinde dirsek yastığı belgelenmişti. ${K8(1138)}</li>
  </ul>
  <p>Kol dikkatle yastıklanıp kaydedilse bile felç gelişebilir. ${K8(1138)} Pronasyon ve supinasyonun karşılaştırmalı kesiti: <a href="#/dersler/klinik/27b">Ders 27b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-pleksus">
  <h2>Brakiyal pleksus iki sabit nokta arasında gerilir</h2>
  <p class="intro">Pleksus servikal vertebra ile aksiller fasyaya sabittir, arada uzun ve yüzeyel seyreder. ${K8(1138)} Hareketli klavikula ve humerusa yakındır; klavikula ile birinci kot arasında ezilebilir. ${K8(1138)}</p>
  ${sekil('pleksus', 'Pleksusu hangi hareket gerer, hangisi ezer?', `Durumu seçin: abdüksiyon, baş rotasyonu, medial ya da lateral omuzluk, sternal retraksiyon. ${K8('1138–1139')}`, `Gerilme ve bası şematiktir. ${K8('1138–1139')}`)}
  <ul>
    <li><b>Sık nedenler.</b> Kolun 90°’den fazla abdüksiyonu, başın hasarlı taraftan uzağa dönmesi, internal torasik arter için asimetrik sternal retraksiyon, doğrudan travma ya da bası. ${K8(1138)}</li>
    <li><b>Öteki zararlı hareketler.</b> Kolun rotasyonu, dirsek ve bilek ekstansiyonu, omuz depresyonu, başın koldan uzağa fleksiyonu. ${K8(1138)}</li>
    <li><b>Omuzluk.</b> Medialde proksimal kökleri ezer; lateralde omzu toraksa iterek pleksusu gerer. ${K8(1138)}</li>
    <li><b>Uyarı işareti.</b> Kolda tutarlı basınç ölçülememesi ya da zayıf puls oksimetre sinyali nörovasküler basıyı düşündürür. ${K8(1138)}</li>
    <li><b>İdeal duruş.</b> Baş orta hatta, kollar yanda, dirsekler hafif bükülü, ön kollar supinasyonda; omuz ve aksilla basısız. ${K8(1138)}</li>
  </ul>
  <p>Kardiyak dışı cerrahide insidans %0,02’dir. ${K8(1138)} Yakınma sıklıkla ulnar dağılımda duyu kaybıdır. ${K8(1138)} Omuzluk hasarında ise radyal ve medyan dağılımda, çoğu kez ağrısız motor kusur görülür. ${K8(1138)} Robotik prostatektomiden sonraki üç üst–orta trunkus olgusu, dik eğimle kol abdüksiyonunun birlikteliğine bağlandı. ${K8(1138)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Özel durumlar</caption>
    <thead><tr><th scope="col">Durum</th><th scope="col">Bulgu</th></tr></thead>
    <tbody>
      <tr><th scope="row">Median sternotomi</th><td>Hasar özellikle C8–T1 köklerindedir. ${K8(1139)} Tek taraflı sternal retraksiyon pleksusu gerebilir. ${K8(1139)} Prospektif seride %4,9; olguların %73’ü internal juguler kanülasyonla aynı taraftaydı, ancak veriler yaygın ultrason kullanımından öncedir. ${K8(1139)} Retraksiyon sırasında SSEP yaralanmayı öngördü. ${K8(1139)}</td></tr>
      <tr><th scope="row">Transaksiller robotik tiroidektomi</th><td>Kol 180° abdüksiyondadır; pleksus hasarı %0,3. ${K8('1138–1139')} Motor uyarılmış potansiyel ve SSEP izlemi gelişen hasarı yakalayıp yeniden pozisyon verme olanağı sağlar. ${K8(1139)}</td></tr>
      <tr><th scope="row">Dava verileri</th><td>Hasarların %10’u doğrudan pozisyona bağlandı; bunların yarısında Trendelenburg’da omuzluk vardı (1999). ${K8(1139)} 311 hasarın 59’u (%19) genel anestezisiz aksiller ya da interskalen blok sonrasıydı; bunlarda pozisyonun payı belirlenemez. ${K8(1139)}</td></tr>
    </tbody></table></div>
  <p>Trunkus ve kordların dizilişi: <a href="#/dersler/anatomi/04b">Brakiyal pleksus</a>. Kol açısının etkisi: <a href="#/dersler/klinik/32a">Ders 32a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-ust">
  <h2>Radyal, medyan ve kol pozisyonunu ele veren SSEP</h2>
  <p class="intro">Bin ardışık spinal cerrahide kolun konumunu değiştirmek, üst ekstremite SSEP değişikliklerinin %92’sini geri çevirdi. ${K8(1139)}</p>
  ${sekil('ssep', 'Beş kol pozisyonunda SSEP değişikliği', `Pozisyonu seçin; kolların yerini ve değişiklik oranını karşılaştırın. ${K8(1139)}`, `Supin ve pron “kollar kıvrık” ile supin “kollar açık” için kaynak tek aralık verir: %1,8–3,2. ${K8(1139)}`)}
  <p>Geri döndürülebilen değişiklikler postoperatif defisitle ilişkili bulunmadı. ${K8(1139)} Pron pozisyon için <a href="#/dersler/klinik/08c">Ders 08c</a>. SSEP’nin temeli: <a href="#/dersler/fizyoloji/ek45">fizyoloji ek dersi</a>.</p>
  <ul>
    <li><b>Radyal sinir.</b> Yaralanması oldukça nadirdir. ${K8(1139)} Kolun alt üçte birinde, spiral olukta doğrudan basıyla hasarlanır. ${K8(1139)}</li>
    <li><b>Medyan sinir.</b> İzole hasar en sık antekübital fossaya intravenöz iğne konunca gelişir; sinir orada medyan kübital ve bazilik venlere komşudur. ${K8(1139)}</li>
    <li><b>Damar yolu davaları.</b> Periferik venöz ve arteriyel hatlar 1970–2007 davalarının %2,1’iydi; özellikle kolların sarıldığı ve hattın görülemediği kalp cerrahisinde. ${K8(1139)} Komplikasyonların %28’i deri kabuklanması ya da nekrozu, %17’si sinir yaralanması, %17’si şişme, inflamasyon ve enfeksiyondu. ${K8(1139)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl"><caption>Yatak başında hangi sinir?</caption>
    <thead><tr><th scope="col">Sinir</th><th scope="col">Motor kayıp</th><th scope="col">Duyu kaybı</th></tr></thead>
    <tbody>
      <tr><th scope="row">Radyal</th><td>Düşük el bileği; başparmak abdüksiyonu ve metakarpofalangeal ekstansiyon yapılamaz. ${K8(1139)}</td><td>Kaynakta belirtilmez.</td></tr>
      <tr><th scope="row">Medyan</th><td>Birinci ve beşinci parmaklar birleştirilemez. ${K8(1139)}</td><td>Lateral üç buçuk parmağın palmar yüzü. ${K8(1139)}</td></tr>
      <tr><th scope="row">Peroneal</th><td>Düşük ayak; parmak dorsifleksiyonu ve ayak eversiyonu yapılamaz. ${K8(1139)}</td><td>Kaynakta belirtilmez.</td></tr>
      <tr><th scope="row">Femoral</th><td>Kalça fleksiyonu ve diz ekstansiyonu azalır. ${K8(1139)}</td><td>Uyluğun üst kısmı, bacağın medial ya da anteromediali. ${K8(1139)}</td></tr>
      <tr><th scope="row">Obturator</th><td>Uyluk addüksiyonu yapılamaz. ${K8(1139)}</td><td>Uyluğun mediali. ${K8(1139)}</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl32b-alt">
  <h2>Litotomide peroneal sinir: kemik ile destek arasında</h2>
  <p class="intro">Siyatik ve ana peroneal sinir yaralanmaları en sık litotomide olur; peroneal sinir çoğunlukla fibula başı ile bacak desteği arasında ezilir. ${K8(1139)}</p>
  ${sekil('peroneal', 'Dizin dış yanı ve bacak desteği', `Numaralara dokunun: siyatik sinir, ana peroneal sinir, fibula başı ve bacak desteği. ${K8(1139)}`)}
  <p>Siyatik sinir, siyatik çentik ile fibula boynu arasında sabittir. ${K8(1139)} Bacağın dış rotasyonu, kalçanın hiperfleksiyonu ve dizin ekstansiyonu siniri gerer. ${K8(1139)}</p>
  <p>Femoral ve obturator sinir genellikle alt karın cerrahisindeki aşırı retraksiyonla yaralanır. ${K8(1139)} Obturator sinir zor forsepsle doğumda ya da uyluğun kasığa aşırı fleksiyonunda da zedelenebilir. ${K8(1139)} Seyirleri: <a href="#/dersler/anatomi/04d">lomber pleksus</a>, <a href="#/dersler/anatomi/04e">siyatik sinir</a>.</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Litotomide iki büyük seri</caption>
    <thead><tr><th scope="col"></th><th scope="col">Retrospektif, 1957–1991</th><th scope="col">Prospektif, 1997–1998</th></tr></thead>
    <tbody>
      <tr><th scope="row">Hasta</th><td>198.461 ${K8(1139)}</td><td>991, genel anestezi ${K8(1139)}</td></tr>
      <tr><th scope="row">Sonuç</th><td>Şiddetli motor hasar 3.608’de 1; %78’i ana peroneal sinir ${K8(1139)}</td><td>Nöropati %1,5, hepsi duyusal; %40’ı siyatik ve peroneal ${K8(1139)}</td></tr>
      <tr><th scope="row">Risk etkeni</th><td>Düşük VKİ, yakın zamanda sigara, uzun cerrahi ${K8(1139)}</td><td>2 saatten uzun ameliyat ${K8(1139)}</td></tr>
      <tr><th scope="row">Seyir</th><td>Kaynakta belirtilmez.</td><td>Parestezi ilk 4 saatte başlar, genellikle 6 ayda düzelir ${K8(1139)}</td></tr>
    </tbody></table></div>
  <p>Prospektif seride parestezi obturator, lateral femoral kutanöz, siyatik ve peroneal alanlardaydı. ${K8(1139)} Motor hasarın görülmemesi, artan farkındalığın sonucu olabilir. ${K8(1139)} “Şeker kamışı” desteklerde sıkışmaya özellikle dikkat edin. ${K8(1139)} Litotomi için <a href="#/dersler/klinik/12a">Ders 12a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-emg">
  <h2>Ameliyattan sonra uyuşan el: muayene, ilk hafta, dördüncü hafta</h2>
  <p class="intro">Önce duyu ve motor kaybın kapsamını muayene edip kaydedin; bulguyu ameliyat öncesi durum ve intraoperatif olaylarla eşleştirin. ${K8(1140)} İlk hafta elektrofizyolojik inceleme yapmak ve 4 hafta sonra tekrarlamak yararlı olabilir. ${K8(1140)} İlk inceleme hasarın niteliği ve zamanı, ikincisi yeri ve şiddeti hakkında bilgi verir. ${K8(1140)}</p>
  ${sekil('emg', 'EMG haftalar içinde nasıl değişir?', `Zamanı ilerletin; iğne giriş aktivitesinin erken, fibrilasyonun geç belirdiğini izleyin. ${K8(1140)}`, `İzler şematiktir. Lezyon uzaklığına göre başlangıç anı örnektir. Geç dönemdeki iz kalıcı denervasyon örneğidir. ${K8(1140)}`)}
  <p>Yeni duyusal ya da motor defisitte nöroloji konsültasyonu isteyin: nörojenik nedeni tanımlar, lezyonu yerleştirir, prognozu belirler. ${K8(1140)} Ağrılı nöropatiyi, hastaların tahminen %10–40’ını etkileyen <b>cerrahinin neden olduğu nöropatik ağrıdan</b> ayırın. ${K8(1140)} Hiçbir test tek başına nedeni göstermez; sonuç klinikle yorumlanır. ${K8(1140)}</p>
  <h3>Sinir iletim çalışması</h3>
  <ul>
    <li><b>Motor.</b> Sinir iki noktada supramaksimal uyarılır, kasın yanıtı kaydedilir. ${K8(1140)} Kas aksiyon potansiyelinin boyutu, uyarılan motor akson ve kas lifi sayısını tahmin ettirir. ${K8(1140)}</li>
    <li><b>Duyusal.</b> Sinir bir noktada maksimum uyarılır, başka noktadan duyusal sinir aksiyon potansiyeli kaydedilir. ${K8(1140)}</li>
    <li><b>Ne kazandırır?</b> Subklinik polinöropatiyi ortaya çıkarır; akson kaybını demiyelinizasyondan ayırmaya yardım eder, bu ayrım prognozu değerlendirmeye yardımcıdır. ${K8(1140)}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> Çeviri duyusal yanıttaki “gecikmenin” işleyen akson sayısını yansıttığını yazar ${K8(1140)}; akson sayısını yanıtın <b>genliği</b>, miyelin durumunu ise latans ve iletim hızı yansıtır.</div>
  <h3>Elektromiyografi (EMG)</h3>
  <p>Kas içindeki elektrot elektriksel aktiviteyi kaydeder; bozukluk motor ünitenin hangi bölümünde olduğunu gösterebilir: ön boynuz hücresi, akson, sinir–kas kavşağı ya da kas lifi. ${K8(1140)}</p>
  <p>Denervasyonu üç bulgu düşündürür: artmış insersiyon aktivitesi, istirahatte fibrilasyon potansiyelleri ve pozitif keskin dalgalar. ${K8(1140)} İnsersiyon aktivitesi birkaç günde artar; spontan aktivite, lezyonun kasa uzaklığına göre 1–4 haftada gelişir. ${K8(1140)} Dağılım radikülopati, pleksopati ve nöropatiyi ayırabilir. ${K8(1140)} Sinyalin temeli: <a href="#/dersler/fizik/21b">Fizik 21b</a>.</p>
  <h3>Prognoz ve tedavi</h3>
  <div class="tbl-wrap"><table class="tbl"><caption>Hasarın derecesi ve iyileşme</caption>
    <thead><tr><th scope="col">Hasar</th><th scope="col">Yapı</th><th scope="col">Seyir</th></tr></thead>
    <tbody>
      <tr><th scope="row">Çoğu duyusal nöropati</th><td>Derece belirtilmez.</td><td>Genellikle geçici; yalnız izlem ${K8(1140)}</td></tr>
      <tr><th scope="row">Nörapraksi</th><td>Periferik liflerde demiyelinizasyon; motor nöropatilerin çoğu ${K8(1140)}</td><td>Genellikle 4–6 hafta ${K8(1140)}</td></tr>
      <tr><th scope="row">Aksonotmezis</th><td>Akson hasarlı, sinir kılıfı sağlam ${K8(1140)}</td><td rowspan="2">Şiddetli ağrı ve sakatlık olabilir; geri dönüşlüyse genellikle 3–12 ay ${K8(1140)}</td></tr>
      <tr><th scope="row">Nörotmezis</th><td>Sinir tam kopuk ${K8(1140)}</td></tr>
    </tbody></table></div>
  <p>Doğru tanı ve tedaviyle hasarların çoğu düzelir, bazen aylar ya da yıllar gerekir. ${K8(1140)} Kontraktür ve atrofiye karşı bu süre boyunca fizik tedavi önerilir. ${K8(1140)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-basi">
  <h2>Bası ve ısırık yaralanmaları</h2>
  <p class="intro">Bası ülserlerinin yaklaşık %23’ü ameliyathanede oluşur. ${K8(1140)} Ameliyat sırasında fark edilmeyebilir ve günler sonra tanınabilir. ${K8(1140)}</p>
  ${sekil('basi', 'Her pozisyonun kendi bası noktaları', `Pozisyonu seçin; en çok risk altındaki bölgeleri ve deri altındaki kası görün. ${K8(1140)}`, `Renkler basıncın ölçülmüş değerini değil, kaynağın en riskli saydığı bölgeyi gösterir. ${K8(1140)}`)}
  <p>Ulusal Bası Ülseri Danışma Paneli’nin yenilenen tanımına göre bası yaralanması, basınç ya da kesme kuvvetiyle deride ve/veya alttaki dokuda oluşan hasardır. ${K8(1140)} İlk işaret sıklıkla <b>solmayan eritemdir</b>. ${K8(1140)} Deri kastan dayanıklıdır; sağlam görünen deri alttaki geniş hasarı maskeleyebilir. ${K8(1140)} Bunun nedeni muhtemelen kasın yüksek oksijen gereksinimidir. ${K8(1140)}</p>
  <div class="cols">
    <div class="card"><h4>Risk etkenleri</h4><ul><li>Genel anestezi ve uzun cerrahi ${K8(1140)}</li><li>Kemik çıkıntıya basınç, kesme kuvveti, cilt bozulması ${K8(1140)}</li><li>Bozulmuş kan akımı, hareketsizlik, duyu azalması ${K8(1140)}</li><li>Enfeksiyon, inflamasyon, ödem, steroid ${K8(1140)}</li><li>Diyabet, periferik damar hastalığı, obezite, düşük VKİ, kötü beslenme ${K8(1140)}</li><li>Hipotermi ve hipotansiyon, örneğin kardiyopulmoner baypas (KPB) sırasında ${K8(1140)}</li></ul></div>
    <div class="card"><h4>Cihazlar ve saçlı deri</h4><p>Nazal kanül, endotrakeal tüp, nazogastrik tüp ve boyunluk bası yaralanmasına yol açabilir. ${K8(1140)}</p><p><b>Basınç alopesisi</b>, başın ağırlığı uzun süre tek noktaya, sıklıkla oksiputa binince kıl foliküllerinin iskemisiyle oluşur. ${K8(1140)} Başın altına sert nesne koymayın, bolca yastıklayın, uzun cerrahide mümkünse aralıklı çevirin. ${K8('1140–1141')}</p></div>
  </div>
  <p>K8’in yayımlandığı dönemde yazarlar evrensel bir önleme kılavuzu tanımlamamıştır. ${K8(1140)} Önleme bütün ekibin ortak sorumluluğudur. ${K8(1140)}</p>
  <h3>Isırık: uyarı motor kortekse, yara dile</h3>
  ${sekil('isirik', 'Motor uyarılmış potansiyel ve çene', `Uyarıyı verin; ısırma bloğu yerindeyken ve kaymışken dile ne olduğunu karşılaştırın. ${K8(1141)}`, `Şematik koronal ağız kesiti. ${K8(1141)}`)}
  <p>Transkraniyal motor uyarılmış potansiyel (Tc-MEP) temporalis ve masseteri kasar; dil, dudak ve diş yaralanabilir. ${K8(1141)} Omurga ve beyin cerrahisinde kullanılan bu izlemde K8’in iki retrospektif seriden aktardığı yaralanma sıklığı %0,14–0,63’tü; yaralanmaların yaklaşık %80’i dildeydi. ${K8(1141)} Tablo küçük morluktan, yaralananların %15–23’ünde dikiş gerektiren laserasyona kadar değişti. ${K8(1141)}</p>
  <p>K8, ısırık ve makroglossiyi önlemeye özgü bir öneri bildirmez. ${K8(1141)} Çift taraflı ısırma bloğu yardımcı olabilir, ancak makroglossi olgularının %50’sinde de blok vardı. ${K8(1141)} En önemli önlem, bloğu doğru yerleştirip yerini vaka boyunca yeniden kontrol etmektir. ${K8(1141)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-nora">
  <h2>Ameliyathane dışı anestezide (NORA) masa eğimi</h2>
  <p class="intro">Girişim masalarında Trendelenburg çoğu kez yoktur; hipotansiyonda bu durumda venöz dönüşü ve kalp debisini artırmak için baş aşağı eğim verilemez. ${K8(1141)}</p>
  ${sekil('nora', 'Aynı hipotansiyon, iki farklı masa', `Ameliyathane ve girişim odası arasında geçin; baş aşağı eğim isteğine masanın yanıtını görün. ${K8(1141)}`, `Cihazlar şematiktir. ${K8(1141)}`)}
  <ul>
    <li><b>Nerede?</b> Gastrointestinal endoskopi, kardiyak kateterizasyon, girişimsel radyoloji, nöroradyoloji, manyetik rezonans ve bilgisayarlı tomografi. ${K8(1141)}</li>
    <li><b>Neden çağrılırız?</b> Konjestif kalp yetmezliği, akciğer hastalığı ya da morbid obezite nedeniyle hasta gereken pozisyonu tolere edemeyebilir. ${K8(1141)}</li>
    <li><b>Tuzak.</b> Pozisyonlar çoğunlukla uyanık hasta için geliştirilmiştir; uyanıkken güvenli olan, anestezi altında ciddi risk taşıyabilir. ${K8(1141)}</li>
    <li><b>Ortam.</b> Yer daha az tanıdık, pozisyon ekipmanı görece eksik, personelin eğitimi farklıdır. ${K8(1141)}</li>
    <li><b>Görev.</b> Önceden planlayın, sürekli tetikte olun; her hastada pozisyonun güvenliğini anestezi uzmanı doğrular. ${K8(1141)}</li>
  </ul>
  <p>Birimlere göre hazırlık: <a href="#/dersler/klinik/21b">Ders 21b</a>. Perioperatif görme kaybı için <a href="#/dersler/klinik/27c">kısa özet</a> ve <a href="#/dersler/klinik/32c">Ders 32c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Oturur pozisyon, sinir hasarı ve postoperatif değerlendirme üzerine üç soru; her önermeyi ayrı ayrı doğru ya da yanlış olarak işaretleyin.</p>
  <div data-viz="mtf" data-q="kl32b-1"></div>
  <div data-viz="mtf" data-q="kl32b-2"></div>
  <div data-viz="mtf" data-q="kl32b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl32b-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Posterior fossa tümörü olan bir hastaya oturur pozisyonda kraniyotomi planlanıyor. Kontrast ekokardiyografide PFO saptanmış. Bu pozisyonu kabul eder misiniz? Hastayı nasıl yerleştirir, neyi izlersiniz? Dura açıkken Doppler sesi değişir ve kan basıncı düşerse ne yaparsınız?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><b>Karar.</b> PFO geleneksel olarak kontrendikasyon sayılır; K8’de aktarılan bir inceleme bu görüşü sorgular. ${K8(1135)} Paradoksal emboli riskini açıklarım. ${K8(1133)} Seçenekleri cerrahla tartışır, hastanın onamını alırım. ${K8(1135)}</li>
    <li><b>Hazırlık.</b> Boyun hareketini muayene eder, eski nöropatiyi sorarım. ${K8(1133)} ${K8(1137)} Havayı aspire edebilmek için santral venöz kateter yerleştiririm. ${K8(1135)}</li>
    <li><b>Pozisyon.</b> Sıvı ve vazopressör hazırken kademeli oturturum. ${K8(1135)} Kalça 90°’den az, dizler hafif bükülü, kollar destekli; çene ile göğüs arasında iki parmak vardır. ${K8(1133)} ${K8(1141)}</li>
    <li><b>İzlem.</b> Basıncı beyin düzeyine göre yorumlarım. ${K8(1135)} VHE için TÖE ya da transtorasik Doppler kullanırım; TÖE probunun bükülmüş boyunda dile ve larinkse bası riskini söylerim. ${K8(1135)} ${K8(1141)}</li>
    <li><b>VHE.</b> Cerraha durmasını, alanı salinle doldurmasını ve gerekirse kemik mumu uygulamasını isterim. ${K8(1135)} %100 O₂, sıvı ve vazoaktif ajan verir, kateterden aspire ederim. ${K8(1135)} Cerrahi koşullar uygunsa sol yan aşağıda Trendelenburg pozisyonunu değerlendiririm. ${K8(1135)}</li>
    <li><b>Uyanma ve sonrası.</b> Makroglossi, pnömosefali ve yeni nörolojik defisit ararım. ${K8(1135)} ${K8(1141)} Ekstremite sinirlerini basitçe muayene edip kaydederim. ${K8(1137)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Oturan hastanın yan görünüşünü çizin: kalp düzeyi, beyin düzeyi ve aradaki yükseklik. Açık dural sinüsten sağ atriyuma havanın yolunu gösterin; TÖE (0,02 mL/kg) ve TTD (yaklaşık 0,05 mL/kg) algılama düzeylerini, hayvan verilerinden tahmin edilen ölümcül hacimden (3–5 mL/kg) ayırın. ${K8(1135)}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Ameliyattan iki gün sonra dördüncü ve beşinci parmağı uyuşan hastayı nasıl değerlendirirsiniz? ${K8('1138–1140')} (2) Dik Trendelenburg’daki robotik cerrahide omuzluk kullanır mısınız? ${K8(1135)} ${K8('1137–1138')} (3) EMG’yi neden iki kez istersiniz? ${K8(1140)} (4) Tc-MEP izleminde dili nasıl korursunuz? ${K8(1141)}</div>
</section>

<section class="wrap blk ders-sec" id="kl32b-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Oturur pozisyonda kalça 90°’den az bükülür, hasta kademeli oturtulur, kan basıncı beyin düzeyine göre yorumlanır. ${K8('1133–1135')}</li>
    <li>VHE’de TÖE 0,02 mL/kg, TTD yaklaşık 0,05 mL/kg havayı saptayabilir. ${K8(1135)} Tahmini ölümcül hacim 3–5 mL/kg olsa da daha azı ölümcül olabilir. ${K8(1135)} Tedavinin ilk işi hava girişini durdurmaktır. ${K8(1135)}</li>
    <li>Çene–göğüs arasında iki parmak boşluk bırakın; aşırı fleksiyon tüpü, dili ve omuriliği tehdit eder. ${K8(1133)} ${K8(1141)}</li>
    <li>Robotik cerrahide hatlar ve yastıklar robottan önce tamamlanır; dik eğim önceden denenir, omuzluk brakiyal pleksusu tehlikeye atar. ${K8('1135–1136')}</li>
    <li>Ulnar nöropati çoğunlukla geç başlar ve doğru pozisyona rağmen gelişebilir; supinde kol abdüksiyonunda 90° sınırını, litotomide fibula başını koruyun. ${K8('1137–1139')}</li>
    <li>Yeni defisitte ilk hafta ve 4 hafta sonra elektrofizyolojik değerlendirme yararlı olabilir. ${K8(1140)} Nörapraksi genellikle 4–6 haftada, geri dönüşlü akson hasarı 3–12 ayda düzelir. ${K8(1140)}</li>
    <li>Sağlam görünen deri kas hasarını gizleyebilir. ${K8(1140)} Solmayan eritem erken bulgudur. ${K8(1140)} Tc-MEP’te ısırma bloğunun yerini yeniden kontrol edin. ${K8('1140–1141')}</li>
    <li>Ameliyathane dışında masa Trendelenburg’a gelmeyebilir; pozisyonun güvenliğini siz doğrularsınız. ${K8(1141)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="32b"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/32a">← Cerrahi pozisyonların fizyolojisi ve pozisyona özgü riskler (supin, litotomi, lateral, pron)</a>
    <a href="#/dersler/klinik/32c">Sonraki: Perioperatif görme kaybı (POVL): retina iskemisi, iskemik optik nöropati ve ASA önleme kılavuzu →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler });

  VERI.sorular['kl32b-1'] = soru(1, 'Oturur pozisyon ve venöz hava embolisi (VHE) için:', 'K8 C1 B34 · Oturur pozisyon', [
    { t: 'Transtorasik Doppler, VHE için transözofageal ekokardiyografiden daha duyarlıdır.', d: false, n: `Yanlış. TÖE 0,02 mL/kg havayı saptar ve en duyarlı monitördür; transtorasik Doppler yaklaşık 0,05 mL/kg ile en duyarlı noninvaziv monitördür. ${K8(1135)}` },
    { t: 'Siyatik sinir gerilmesini en aza indirmek için kalça fleksiyonu 90°’den az olmalıdır.', d: true, n: `Doğru. Dizlerin hafif bükülmesi de gerilmeyi azaltır. ${K8(1133)}` },
    { t: 'Kontrast ekokardiyografide PFO görülmemesi, interatriyal septumun sağlam olduğunu kesinleştirir.', d: false, n: `Yanlış. Negatif inceleme septumun sağlam olduğunu garanti etmez. ${K8(1133)}` },
    { t: 'VHE’de inspire edilen oksijeni %100’e çıkarmak, denitrojenasyon yoluyla embolinin hacmini azaltmaya yardımcı olabilir.', d: true, n: `Doğru. Aynı zamanda hipoksemi ve hipotansiyonun tedavisini destekler. ${K8(1135)}` },
    { t: 'Oturur posterior fossa cerrahisinden sonra postoperatif görüntülemede pnömosefali nadiren saptanır.', d: false, n: `Yanlış. Neredeyse bütün olgularda saptanır; çok nadir olan tansiyon pnömosefalidir. ${K8(1135)}` }
  ]);

  VERI.sorular['kl32b-2'] = soru(2, 'Perioperatif periferik sinir hasarı için:', 'K8 C1 B34 · Periferik sinir hasarı, ulnar sinir, brakiyal pleksus, alt ekstremite', [
    { t: 'Ulnar sinir üzerindeki bası, ön kol supinasyondayken nötral pozisyondakinden azdır.', d: true, n: `Doğru. Gönüllülerde en az bası supinasyonda bulundu; ikinci uygun konum nötraldir. ${K8(1138)}` },
    { t: 'Üç aydan uzun süren ulnar nöropatilerin çoğunda belirtiler ameliyattan sonraki ilk 24 saat içinde başlar.', d: false, n: `Yanlış. Olguların %57’sinde belirtiler 24 saatten sonra başlamıştır. ${K8(1138)}` },
    { t: 'Omuzluğun lateral yerleşimi, omzu toraksa doğru kaydırarak brakiyal pleksusu gerebilir.', d: true, n: `Doğru. Medial yerleşim ise proksimal kökleri sıkıştırabilir. ${K8(1138)}` },
    { t: 'Median sternotomi sonrası brakiyal pleksus hasarı özellikle C8–T1 köklerinden kaynaklanır.', d: true, n: `Doğru. Sternal retraksiyona bağlı gerilme muhtemel mekanizmalardandır. ${K8(1139)}` },
    { t: 'Ana peroneal sinir hasarı, ayağın dorsifleksiyonu ve eversiyonunda güçsüzlükle ortaya çıkar.', d: true, n: `Doğru. Hastada düşük ayak vardır, parmaklarını dorsal yönde kaldıramaz ve ayağını dışa çeviremez. ${K8(1139)}` }
  ]);

  VERI.sorular['kl32b-3'] = soru(3, 'Postoperatif nöropatinin değerlendirilmesi, bası ve ısırık yaralanmaları için:', 'K8 C1 B34 · Değerlendirme, bası ve ısırık yaralanmaları', [
    { t: 'Nörapraksi, sağlam sinir kılıfı içinde aksonun kopmasıdır.', d: false, n: `Yanlış. Nörapraksi demiyelinizasyondur; kılıf sağlamken akson hasarı aksonotmezistir. ${K8(1140)}` },
    { t: 'Kas denervasyonunda fibrilasyon potansiyelleri sinir hasarından sonraki ilk birkaç saatte belirir.', d: false, n: `Yanlış. Anormal spontan aktivite, lezyonun kasa uzaklığına göre 1–4 haftada gelişir. ${K8(1140)}` },
    { t: 'Kas, bası yaralanmasına deriden daha dayanıklıdır.', d: false, n: `Yanlış. Deri daha dayanıklıdır; bu yüzden alttaki geniş kas hasarını maskeleyebilir. ${K8(1140)}` },
    { t: 'Transkraniyal motor uyarılmış potansiyel izlemine bağlı ısırık yaralanmalarında en sık dil etkilenir.', d: true, n: `Doğru. Yaralanmaların yaklaşık %80’i dildedir. ${K8(1141)}` },
    { t: 'Çift taraflı ısırma bloğu yerleştirilmesi makroglossi gelişmesini kesin olarak önler.', d: false, n: `Yanlış. Makroglossi olgularının %50’sinde ısırma bloğu vardı. ${K8(1141)}` }
  ]);
})();
