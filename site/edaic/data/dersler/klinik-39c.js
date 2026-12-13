VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl39c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['tanim', 'AKY tanısı'],
    ['ikb', 'Beyin ödemi'],
    ['karar', 'Nakil kararı'],
    ['hemostaz', 'Hemostaz ve dolaşım'],
    ['paylasim', 'Eşleştirme, MELD'],
    ['nakilli', 'Nakilli hasta'],
    ['bagirsak', 'Bağırsak nakli'],
    ['cerrahi', 'Cerrahi'],
    ['preop', 'Hazırlık'],
    ['intraop', 'Ameliyat'],
    ['postop', 'Greft izlemi'],
    ['erken', 'Komplikasyonlar'],
    ['immun', 'İmmünosüpresyon'],
    ['kanser', 'Malignite, TSLB'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/39c'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 39 · Ders 39c · Miller ek',
    baslik: 'Akut karaciğer yetmezliği, canlı/pediatrik KC nakli, bağırsak/multiviseral nakil ve post-tx komplikasyonlar (TSLB)',
    lede: `Akut karaciğer yetmezliğinde hastayı en çok beyin ödemi tehdit eder; bağırsak ve multiviseral nakilde ise damar yolu sorunları, kanama ve büyük greftin reperfüzyonu öne çıkar. ${K8('424–428')} Nakilden sonra risk yıllara yayılır: önce enfeksiyon ve rejeksiyon, sonra kanser. ${K8('423–430')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl39c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl39c-tanim">
  <h2>Akut karaciğer yetmezliği nasıl tanınır?</h2>
  <p class="intro">Akut karaciğer yetmezliği (AKY; eski adı fulminan yetmezlik), önceden karaciğer hastalığı olmayan kişide 26 haftadan kısa hastalık süresinde <strong>ensefalopati ve koagülopatinin (INR ≥ 1,5)</strong> birlikte ortaya çıkmasıdır. ${K8(423)}</p>
  ${sekil('tanim', 'AKY, siroz ve kronik hastalıkta akut dekompansasyon', `Karaciğer kesitleri şematiktir. ${K8('423–424')}`)}
  <p>AKY nadirdir: ABD’de yılda yaklaşık 2000 olgu, Birleşik Krallık’ta milyonda 1–8. ${K8(423)} Kronik hastalığın akut dekompansasyonu (akut-kronik karaciğer hastalığı) nedenleri, tedavisi ve prognostik göstergeleriyle ayrı bir durumdur. ${K8(424)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Neden, nakilsiz prognozu belirler ${K8('423–424')}</caption><thead><tr><th>En iyi prognoz</th><th>Nakil yapılmazsa kötü prognoz</th></tr></thead><tbody>
    <tr><td>Asetaminofen (parasetamol) toksisitesi</td><td>Asetaminofen dışı ilaca bağlı hasar</td></tr>
    <tr><td>İskemik hasar</td><td>Akut hepatit B</td></tr>
    <tr><td>Hepatit A</td><td>Wilson hastalığı, otoimmün hepatit</td></tr>
  </tbody></table></div>
  <ul>
    <li><b>Coğrafya:</b> ABD ve Avrupa’da olguların çoğu başta asetaminofen olmak üzere ilaç toksisitesidir. ${K8(423)} Birçok Asya ülkesinde ve gelişmekte olan ülkelerde viral enfeksiyon öndedir. ${K8(423)}</li>
    <li><b>Öteki nedenler:</b> idiyopatik, otoimmün, iskemik. ${K8(423)}</li>
    <li><b>Ortak tablo:</b> masif hepatik nekrozda akut serebral ödem ve intrakraniyal hipertansiyon en ağır ve ölümcül olandır. ${K8(424)} Koagülopati, dolaşım bozukluğu ve hipotansiyon, akut böbrek hasarı ve metabolik bozukluk eşlik eder. ${K8(424)}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> K8’in bu bölümünde anılmayan N-asetilsistein (NAC), parasetamole bağlı AKY’de gecikmeden başlanması gereken antidottur (bkz. <a href="#/dersler/yogun/04c">yoğun bakım 04c</a>). Parasetamol dışı AKY’de özellikle erken evre ensefalopatili erişkinlerde de düşünülebilir.</div>
</section>

<section class="wrap blk ders-sec" id="kl39c-ikb">
  <h2>Önce beyni koruyun: SPB 50–80 mmHg</h2>
  <p class="intro">Amaç intrakraniyal basıncı (İKB) düşürmek ve ortalama arter basıncını (OAB) korumaktır. ${K8(424)} Serebral perfüzyon basıncı SPB = OAB − İKB’dir ve 50–80 mmHg arasında tutulur. ${K8(424)}</p>
  ${sekil('ikb', 'OAB ve İKB’yi değiştirin, perfüzyonu izleyin', `Önlemlerin okları yalnız yön gösterir; kaynak etki büyüklüğü vermez. ${K8(424)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>AKY’de serebral ödem önlemleri ${K8(424)}</caption><thead><tr><th>Önlem</th><th>Nasıl / neden</th><th>Sınırı</th></tr></thead><tbody>
    <tr><td>Pozisyon</td><td>Baş 30° yukarıda ve nötr; venöz dönüş engellenmez</td><td>—</td></tr>
    <tr><td>Entübasyon, ventilasyon</td><td>Hava yolu korunur. Normokarbi; hiperventilasyon yalnız akut İKB artışında</td><td>—</td></tr>
    <tr><td>Sedasyon ve kas gevşetici</td><td>Öksürme ve titremeye bağlı İKB artışını azaltır</td><td>—</td></tr>
    <tr><td>Hipertonik salin</td><td>Serum sodyumu hedefi 145–155 mEq/L</td><td>—</td></tr>
    <tr><td>Mannitol</td><td>Ozmotik diürez</td><td>Böbrek işlevi bozuksa yararı sınırlı</td></tr>
    <tr><td>Erken renal replasman</td><td>Amonyak, elektrolit ve asit–baz kontrolü</td><td>—</td></tr>
    <tr><td>Barbitürat</td><td>Serebral metabolizmayı azaltır</td><td>Hipotansiyon</td></tr>
  </tbody></table></div>
  <p>Normovolemi, gerektiğinde vazopresör ve sepsisin önlenmesi destek tedavisinin geri kalanıdır. ${K8(424)} İKB fizyolojisi ve genel tedavi: <a href="#/dersler/klinik/08a">08a</a>.</p>
  <h3>İKB monitörü takılsın mı?</h3><div class="note plain"><b>Atlas notu.</b> K8 evre III–IV komada invaziv izlem kullanan merkezleri anlatır. ${K8(424)} SCCM 2023, ileri evre ensefalopatili kritik erişkin AKY hastalarında invaziv İKB izlemi yapılmamasını koşullu olarak önerir.</div>
  <ul>
    <li><b>Yarar:</b> SPB hesaplanır, akut tedavi yönlenir, nakle artık uygun olmayan hasta ayırt edilebilir. ${K8(424)}</li>
    <li><b>Bedel:</b> çoğu kez koagülopatinin agresif düzeltilmesi ve kritik hastanın ameliyathaneye taşınması gerekir. ${K8(424)}</li>
    <li><b>Kanıt:</b> birçok merkez evre III–IV komada takar, ama destekleyen randomize çalışma yoktur. ${K8(424)} Evre III–IV ensefalopati için tanımlanan bir protokolde 20 mmHg üzerindeki İKB ataklarının yaklaşık %95’i tedaviye yanıt verdi. ${K8(424)}</li>
    <li>Herkesin izlendiği prospektif bir çalışmada izole serebral ödemden ölüm olmadı. ${K8(424)} Takmadan önce rFVIIa içeren protokol kullanıldı ve önemli kanama görülmedi. ${K8(424)}</li>
    <li><b>Seri BT</b> İKB artışına duyarlı değildir; kafa içi kanama gibi yapısal sorunları gösterir. ${K8(424)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39c-karar">
  <h2>En zor soru: iyileşecek mi, nakil mi gerekecek?</h2>
  <p class="intro">Kitabın aktardığı dönemde tedavi ve nakildeki 40 yıllık ilerlemeyle AKY’de sağkalım %70’i aştı. ${K8(424)} Kimin kendiliğinden iyileşeceğini, kimin nakilden yarar göreceğini önceden bilmek ise güçtür. ${K8(424)}</p>
  ${sekil('sonuc', 'ABD’de 13 yıllık çalışmanın sonuçları', `Çalışmadaki nakil oranı tüm AKY hastalarına genellenemez. ${K8(424)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>İki prognostik model ${K8(424)}</caption><thead><tr><th>Model</th><th>Neye bakar?</th><th>Zayıf yanı</th></tr></thead><tbody>
    <tr><td>Clichy (Paul Brousse Hastanesi)</td><td>Evre III–IV komada yaş ve faktör V düzeyi</td><td>Etiyolojiyi ayırmaz</td></tr>
    <tr><td>King’s College Hastanesi</td><td>Asetaminofen toksisitesinde sonucu daha iyi öngörür</td><td>Asetaminofen dışı nedenlerde negatif prediktif değer %50’nin altında</td></tr>
  </tbody></table></div>
  <p>Düşük negatif prediktif değerin pratik anlamı şudur: ölçütleri karşılamamak güvence değildir. ${K8(424)} Bu gruptan çok sayıda hasta nakil için değerlendirilemeden kaybedilir. ${K8(424)} Son yıllarda dinamik modeller de kullanılmaktadır. ${K8(424)}</p>
  <ul>
    <li><b>Nakil içindeki pay:</b> AKY nadir endikasyondur; Avrupa’da yıllık karaciğer nakillerinin yaklaşık %7’si. ${K8(424)} ABD’de incelenen 12 yılda erişkin liste kayıtları ve nakil oranı hafifçe düştü. ${K8(424)}</li>
    <li><b>Nakil sonrası 1 yıllık sağkalım</b> %74–84’tür; erken ve geç sonuçlar genellikle kronik yetmezliktekinden düşüktür. ${K8(424)}</li>
    <li><b>Sonucu değiştirenler:</b> asetaminofen ve akut viral hepatitte sonuç daha iyidir. ${K8(424)} Nörolojik tutulum gibi, nakil öncesi çoklu organ yetmezliğinin ağırlığı da sonucu etkiler. ${K8(424)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39c-hemostaz">
  <h2>Girişim öncesi hemostaz ve serebral perfüzyon</h2>
  <p class="intro">Koagülopati AKY’nin tanım ölçütüdür. ${K8(423)} Düzeltme, invaziv işlem planlandığında ya da değerler çok ağır bozulduğunda gündeme gelir. ${K8('423–424')}</p>
  ${sekil('prob', 'İKB probu için K8’deki laboratuvar hedefleri sağlandı mı?', `Eşikler AKY’de invaziv işlem içindir. ${K8(424)} Şema tek başına işlem kararı verdirmez. ${K8(424)}`)}
  <ul>
    <li><b>K8’e göre invaziv işlemden önce:</b> trombosit ≥ 50.000/mm³ ve INR ≤ 1,5. ${K8(424)}</li>
    <li><b>İşlem olmasa da profilaksi başlatılabilir:</b> ciddi bozukluk, ör. trombosit ≤ 10.000/mm³, INR &gt; 7 ve fibrinojen &lt; 100 mg/dL. ${K8(424)}</li>
    <li><b>Viskoelastik testler</b> tedaviyi yönlendirebilir. ${K8(424)} Protrombin kompleks konsantresinin (PKK) de rolü olabilir. ${K8(424)}</li>
    <li><b>rFVIIa:</b> yüksek plazma hacmini kaldıramayan hastada hızlı seçenektir. ${K8(424)} Tromboz riski taşır ve hiperkoagülabilitede kontrendikedir. ${K8(424)} İşlem planlanmıyorsa profilaksi amacıyla genellikle önerilmez. ${K8(424)}</li>
  </ul>
  <h3>Hipotansif AKY hastası</h3>
  <p>İnotrop ya da vazopresörden önce damar içi hacmi ve kalp işlevini değerlendirin. ${K8(424)} Ardından OAB’yi yeterli SPB sağlayacak düzeye çıkarın. ${K8(424)} Septik hastada norepinefrin önerilir. ${K8('424–425')} Vazopressin, İKB’yi artırdığına dair kanıtlar nedeniyle tartışmalıdır. ${K8(425)} Terlipressinle yapılan bir çalışmada benzer artış görülmedi. ${K8(425)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39c-paylasim">
  <h2>Grefti kime veriyoruz? ABO, boyut ve MELD</h2>
  <p class="intro">Eşleştirmede ABO grubu ve greft boyutu esas alınır. ${K8(425)} Kitabın anlattığı ABD sisteminde UNOS, kadavra karaciğerlerini bekleme süresi yerine hastalık ağırlığına göre paylaştırır. ${K8(425)}</p>
  ${sekil('meld', 'MELD arttıkça üç aylık ölüm olasılığı', `Eğri, hastanede yatan sirozlu hastalara ait K8 Şekil 60.11’den yaklaşık okunmuştur. ${K8(425)} <b>Dikkat:</b> K7 aynı skorlar için çok daha düşük risk verir: MELD 20’de bu eğri yaklaşık %64, K7 yaklaşık %20 der. [[K7 s. 1392]] Bireysel risk hesabında kullanmayın; bkz. <a href="#/dersler/klinik/13c">Ders 13c</a>.`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Child-Turcotte-Pugh (CTP) puanı ${K8(425)}</caption><thead><tr><th>Değişken</th><th>1 puan</th><th>2 puan</th><th>3 puan</th></tr></thead><tbody>
    <tr><td>Ensefalopati (evre)</td><td>Yok</td><td>1–2</td><td>3–4</td></tr>
    <tr><td>Asit</td><td>Yok</td><td>Az</td><td>Orta düzeyde</td></tr>
    <tr><td>Protrombin zamanında uzama (sn)</td><td>&lt; 4</td><td>4–6</td><td>&gt; 6</td></tr>
    <tr><td>Albümin (g/dL)</td><td>&gt; 3,5</td><td>2,8–3,5</td><td>&lt; 2,8</td></tr>
    <tr><td>Bilirubin (mg/dL)</td><td>&lt; 2</td><td>2–3</td><td>&gt; 3</td></tr>
  </tbody></table></div>
  <p>Toplam puan 5–6 ise sınıf A, 7–9 ise B, 10–15 ise C’dir. ${K8(425)} MELD 2002’de paylaşımda CTP’nin yerini aldı. ${K8(425)}</p>
  <div class="cols">
    <div class="card"><h3>MELD neden daha iyi?</h3><ul>
      <li>Bilirubin, kreatinin ve INR’den hesaplanır; asit ve ensefalopati gibi öznel değerlendirme içermez. ${K8(425)}</li>
      <li>Kategorik değil süreklidir, ayırt gücü daha yüksektir. ${K8(425)}</li>
      <li>Kreatinin, böbrek işlev bozukluğunun prognoza etkisini yansıtır. ${K8(425)}</li>
      <li>Bekleme listesindeki 90 günlük mortaliteyi çok iyi öngörür. ${K8(425)}</li>
    </ul></div>
    <div class="card"><h3>MELD neyi kaçırır?</h3><ul>
      <li><b>Hiponatremi:</b> mortalite göstergesidir; 2016’da sodyum eklendi (MELD-Na). ${K8(425)}</li>
      <li><b>Hepatoselüler karsinom:</b> MELD değişmeden inoperabl olabilir, bu yüzden 2002’den beri ek puan verilir. ${K8(425)}</li>
      <li><b>Öteki ek puan grupları:</b> portopulmoner hipertansiyon (PPHT), hepatopulmoner sendrom (HPS), amiloidoz, hiler kolanjiokarsinom. ${K8(425)}</li>
    </ul></div>
  </div>
  <ul>
    <li><b>MELD &lt; 15:</b> K8’de aktarılan çalışmada nakilsiz sağkalım daha iyiydi. ${K8(425)} Donör risk indeksi düşük greftle MELD 12–14 olan aday da yarar görür. ${K8(425)}</li>
    <li><b>Bölge farkı:</b> ABD’de tarihsel Bölgesel Paylaşım 35/Ulusal Paylaşım 15 politikasıyla ele alındı. ${K8(425)} Avrupa’da farklı ölçütler kullanan çok sayıda bölgesel ve ulusal sistem vardır. ${K8(425)}</li>
    <li><b>ABO uyumsuz nakil</b> K8’de genellikle acil durumlara ayrılmıştır. ${K8(425)} Erken raporlarda erişkinlerin yaklaşık yarısına yeniden nakil gerekti; sonraki raporlar daha iyi sonuç alınan hasta gruplarını tanımladı. ${K8(425)} K8, O grubu alıcıların ve çocukların bu nakli daha iyi tolere ettiğini bildirir. ${K8(425)}</li>
  </ul>
  <p>MELD formülü, canlı verici güvenliği ve çocukta karaciğer nakli <a href="#/dersler/klinik/13c">13c</a>’de anlatılır; K8 canlı verici için Bölüm 61’e, pediatrik nakil için Bölüm 77 ve 78’e yönlendirir. ${K8(425)}</p>
  <p>MELD’in yeni sürümü için <a href="#/dersler/klinik/39b">39b</a>’deki nota bakın.</p>
</section>

<section class="wrap blk ders-sec" id="kl39c-nakilli">
  <h2>Karaciğer nakilli hasta başka ameliyata geldi</h2>
  <p class="intro">Greft iyi çalışıyorsa ilaçlar normal metabolize edilir. ${K8(425)} İlk iş greft işlevini değerlendirmektir; protrombin zamanı (PZ) ya da INR sentez işlevinin çok iyi belirtecidir. ${K8(425)}</p>
  ${sekil('nakilli', 'Greft ilacı temizliyor mu?', `Akım ve temizlenme görelidir. ${K8('425–426')}`)}
  <p>Karaciğer nakli alıcıları nakil dışı her türlü ameliyat için başvurabilir. ${K8(425)}</p>
  <div class="cols">
    <div class="card"><h3>Greft işlevi bozuksa</h3><ul>
      <li><b>Pıhtılaşma:</b> K vitamini veya taze donmuş plazma. ${K8(426)}</li>
      <li><b>Asit:</b> diüretik, albümin veya parasentez. ${K8(426)}</li>
      <li><b>Ensefalopati riski:</b> laktuloz; sedatifi dikkatle verin. ${K8(426)}</li>
    </ul></div>
    <div class="card"><h3>Her nakilli hastada</h3><ul>
      <li>Katı asepsi; kronik steroid kullananda stres dozu kortikosteroid. ${K8(426)}</li>
      <li>İmmünosüpresana bağlı böbrek yetmezliğini alevlendirmeyin. ${K8(426)}</li>
      <li>Siklosporin gibi kalsinörin inhibitörleriyle hipertansiyon sıktır. ${K8(426)}</li>
      <li>Hepatik kan akımını azaltan ilaçlardan (ör. propranolol) kaçının. ${K8(426)}</li>
      <li>Pıhtılaşma kabul edilebilirse rejyonal anestezi bir seçenektir. ${K8(426)}</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl39c-bagirsak">
  <h2>Bağırsak nakli: endikasyonlar ve greft tipleri</h2>
  <p class="intro">Nakil, bağırsak yetmezliğinde parenteral beslenmenin (PN) hayatı tehdit eden komplikasyonları ya da altta yatan hastalığın yüksek ölüm riski nedeniyle yapılır. ${K8(426)}</p>
  ${sekil('greft', 'Dört greft tipinde hangi organlar var?', `Tanımlar tartışmalıdır; burada en yaygın kullanım gösterilir. ${K8(426)}`)}
  <p>Pankreas kompozit grefte teknik kolaylık için ve bazen pankreas yetmezliğini tedavi etmek üzere katılır; bir kolon segmenti de eklenebilir. ${K8(426)}</p>
  <div class="cols">
    <div class="card"><h3>Hangi hastalıklar?</h3><ul>
      <li><b>Çocuk:</b> gastroşizis, nekrotizan enterokolit ve volvulusa bağlı kısa bağırsak; mikrovillus inklüzyon hastalığı. ${K8(426)}</li>
      <li><b>Erişkin:</b> trombotik veya travmatik bağırsak enfarktüsü, desmoid tümör, Crohn’a bağlı kısa bağırsak, motilite bozuklukları. ${K8(426)}</li>
    </ul></div>
    <div class="card"><h3>Hangi noktada nakil?</h3><ul>
      <li><b>PN komplikasyonu:</b> ilerleyici kolestaz ve karaciğer yetmezliği; venöz trombozla iki santral erişim bölgesinin kaybı; yineleyen kateter sepsisi. ${K8(426)}</li>
      <li><b>Hastalığın kendi riski:</b> konjenital mukozal bozukluk, desmoid tümör, ultra kısa bağırsak. ${K8(426)}</li>
      <li><b>Bazı hastalarda:</b> stomadan sıvı kaybına bağlı dehidratasyonla sık hastane yatışı. ${K8(426)}</li>
    </ul></div>
  </div>
  <p>Yeni lipid formülasyonları PN’ye bağlı karaciğer hastalığını belirgin azalttı. ${K8(426)} Gündeme gelen yeni endikasyonlar: son dönem karaciğer hastalığında portomezenterik tromboz, kronik abdominal fistül ve sepsis, yaşam boyu PN’yi istememe. ${K8(426)} Kitabın yazıldığı dönemde bu endikasyonların sonuçları henüz bildirilmemişti. ${K8(426)}</p>
  ${sekil('sagkalim', 'Bağırsak nakli kaydı: hasta sağkalımı', `82 program, 1985–2013, 2699 hasta. ${K8(426)} İşaretli üç nokta veridir; aradaki çizgi yalnız noktaları birleştirir. ${K8(426)}`)}
  <p>Bu nakiller 1980’lerin ortalarından beri uygulanıyor. ${K8(426)} Sonuçlar 1990’larda takrolimus ve antilenfosit monoklonal antikorlarla rejeksiyon denetlenince düzeldi. ${K8(426)} Eşleştirme, cerrahi, immünosüpresyon ve perioperatif bakımdaki gelişmelere rağmen sağkalım ve maliyet etkinliği diğer organ nakillerinin gerisindeydi. ${K8(426)} Uzun izlem uzman bir ekip gerektirir. ${K8(426)} Erken sevk ve deneyimli bölgesel ya da ulusal merkezlerin iş birliği önemlidir. ${K8(429)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39c-cerrahi">
  <h2>Greft nereye bağlanır? Giriş, çıkış ve stoma</h2>
  <p class="intro">Hangi organların nakledileceğini endikasyon, alıcı karaciğerinin işlevi ve geçirilmiş ameliyatlar belirler. ${K8(426)}</p>
  ${sekil('cerrahi', 'İzole bağırsak greftinde anastomozlar', `Temsilî çizim; bağlantı yerleri kaynağın anlatımına dayanır. ${K8('426–427')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Damar bağlantıları ${K8(426)}</caption><thead><tr><th></th><th>Karaciğer içermeyen bağırsak grefti (± mide ve duodenum)</th><th>Karaciğer içeren greft</th></tr></thead><tbody>
    <tr><td>Kimde?</td><td>Kısa bağırsak, motilite bozukluğu, desmoid tümör</td><td>PN’ye bağlı karaciğer hastalığı</td></tr>
    <tr><td>Arteriyel giriş</td><td>Alıcı arterinden donörün süperior mezenterik arterine (SMA) anastomoz</td><td>Aorttan SMA’ya doğrudan anastomoz veya damar kanalı (konduit)</td></tr>
    <tr><td>Venöz çıkış</td><td>Donör portal veni → alıcının alt ana toplardamarı veya portal veni</td><td>Donör hepatik venleri → alt ana toplardamar ya da retrohepatik alt ana toplardamarların yan yana anastomozu (piggyback)</td></tr>
  </tbody></table></div>
  <ul>
    <li><b>Pankreas neden kalır?</b> Pankreası greftte bırakmak, çıkarma sırasında oluşabilecek hilus yaralanmasını önler ve damarların (süperior mezenterik damarlar, portal ven, orta kolik arter) bükülme riskini azaltır; Roux ansıyla safra drenajı gerekmez, diyabetik alıcıya yarar sağlar. ${K8(426)}</li>
    <li><b>Böbrek de eklenebilir:</b> obstrüktif üropati, renal ven trombozu veya yineleyen ağır dehidratasyon böbrek işlevini bozmuşsa. ${K8(426)}</li>
    <li><b>Bağırsak devamlılığı reperfüzyondan sonra kurulur:</b> önce proksimal intestinal, gastrik ya da gastroözofageal anastomoz; ardından alıcı kolonu donör ileumuna uç-yan bağlanabilir. ${K8(426)}</li>
    <li><b>İleostomi:</b> greftin distal ucu geçici stoma olur, grefti gerilmekten korur ve rejeksiyonun endoskopiyle izlenmesini sağlar. ${K8(426)} İleoçekal valvi korumak için donör ileumu alıcının distal ileumuna da bağlanabilir. ${K8(426)}</li>
    <li><b>Kolon</b> zorunlu değildir, ama sıvı ve elektrolit emilimini artırır. ${K8(426)}</li>
    <li><b>Karın kapanmayabilir:</b> gecikmiş primer kapatma, güçlendirilmiş meş, kas flebi, hatta donör karın duvarı grefti gerekebilir. ${K8(426)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39c-preop">
  <h2>Listeye yazmadan önce damar haritası çıkarın</h2>
  <p class="intro">Önceki kateterlere bağlı enfeksiyon veya tromboz santral venöz erişimi güçleştirebilir. ${K8(427)} Erişim planı ameliyat sabahına bırakılmaz. ${K8(427)}</p>
  ${sekil('damar', 'Hangi ven ne için açık olmalı?', `Temsilî anatomi. ${K8('427–428')}`)}
  <ul>
    <li><b>Görüntüleme:</b> tüm santral venler ultrasonla, kuşku varsa manyetik rezonans anjiyografiyle değerlendirilir. ${K8(427)}</li>
    <li><b>Gizli superior vena kava tıkanıklığı</b> sıvı yüklenmesi veya egzersizle belirginleşebilir. ${K8(427)} Karaciğer içeren greftler için kontrendikasyon oluşturabilir. ${K8(427)}</li>
    <li><b>Karaciğer içeren greft:</b> Alt ana toplardamar kısmen ya da tamamen kapanabileceğinden diyafram üstünde erişim şarttır. ${K8(427)}</li>
    <li><b>Yalnız bağırsak:</b> bu zorunlu değildir, ama iki femoral venin açıklığı doğrulanır. ${K8(427)} Gerekirse liste öncesinde girişimsel radyolog devreye girer. ${K8(427)}</li>
  </ul>
  <div class="cols">
    <div class="card"><h3>Pıhtılaşma ve ağrı</h3><ul>
      <li>Değerlendirmeye rotasyonel tromboelastometri ve trombofili taraması girer. ${K8(427)}</li>
      <li>Multiviseral adayların çoğu, karaciğer işlevi bozukken bile viskoelastik testte <strong>protrombotiktir</strong>. ${K8(427)}</li>
      <li>Kronik karın ağrısı ve opioid kullanımı sıktır; ağrı uzmanı önceden görmelidir. ${K8(427)}</li>
    </ul></div>
    <div class="card"><h3>Adaylığı durdurabilenler</h3><ul>
      <li><b>PPHT ve HPS:</b> karaciğer hastalığı olan adayda rutin taranır. ${K8(428)} Yük daha ağır olduğundan ikisi de multiviseral nakilde kontrendikasyon olabilir (<a href="#/dersler/klinik/39b">39b</a>). ${K8(428)}</li>
      <li><b>Özellikle 60 yaş üstünde:</b> sarkopeni, iskemik kalp hastalığı, diyabet; risk engelleyici düzeye çıkabilir. ${K8(428)}</li>
      <li>Beslenme rezervi ve kardiyorespiratuvar durum yeterli olmalıdır; ameliyatta majör kanama, instabilite, elektrolit bozukluğu ve metabolik asidoz beklenir. ${K8('426–427')}</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl39c-intraop">
  <h2>24 saati aşabilen karaciğer-bağırsak nakli: kanama, tromboz, büyük greft</h2>
  <p class="intro">Teknik, damar yolu ve monitörler esas olarak karaciğer naklindeki gibidir (<a href="#/dersler/klinik/39b">39b</a>). ${K8(428)} Literatür ise büyük ölçüde anekdot düzeyindedir. ${K8(428)}</p>
  ${sekil('devre', 'Hangi hat neye bağlı?', `Devre şematiktir. ${K8(428)}`)}
  <ul>
    <li><b>Ekip:</b> çoğu işlem çok deneyimli iki anestezi uzmanı ile hemofiltrasyon, venö-venöz baypas (VVB), hücre kurtarma, hızlı infüzyon ve hasta başı testlere bakan yardımcı personel ister. ${K8(428)}</li>
    <li><b>Zamanlama:</b> donör ve alıcı ekipleri iskemiyi kısaltmak için koordineli çalışır. ${K8(428)} Organ uygun bulunur bulunmaz, bazen donör ameliyatından bile önce alıcı anestezisi başlar. ${K8(428)}</li>
    <li><b>Ayrı hatlar:</b> hızlı infüzyon kanülleri, erişkinde pulmoner arter kateteri, vazoaktifler için çok lümenli kateter; masif transfüzyonda asidoz ve hiperkalemi sık olduğundan bazı merkezlerde önleyici hemofiltrasyon için başka bir santral vende çift lümenli diyaliz kateteri. ${K8(428)}</li>
    <li>Sağ internal juguler vene baypas dönüş kanülü ve dört lümenli kateter tek başına ya da yan yana konabilir. ${K8(428)} Ultrason vazgeçilmezdir; bu ven kapalıysa girişimsel radyoloji veya cerrahiyle diyafram üstü bir yol önceden planlanır. ${K8(428)}</li>
  </ul>
  <h3>Diseksiyon: kan kaybı beklenir</h3>
  <p>Geçirilmiş ameliyatlara bağlı yapışıklık ve portal hipertansiyon (portomezenterik tromboz ya da PN’ye bağlı karaciğer hastalığı) diseksiyonu uzatır ve kanatır. ${K8(428)} Güç diseksiyon iskemi süresini uzatır, grefte zarar verebilir. ${K8(428)} Kan bankasıyla uzlaşılmış transfüzyon protokolü esastır. ${K8(428)}</p>
  <ul>
    <li><b>Kanamayı azaltma:</b> bazı multiviseral olgularda hemen önce masada anjiyografi ve SMA/çölyak embolizasyonu; yer yeterliyse sol üst kadran diseksiyonu ve splenektomiden kaçınma. ${K8(428)}</li>
    <li><b>VVB:</b> bazı merkezler portal hipertansiyonu ve majör kanama beklentisi olan erişkinde diseksiyonun başından kullanır; portal basınç düşer, debi desteklenir. ${K8(428)} Çıkış femoral ve/veya portal; dönüş internal juguler, subklavyen veya brakiyal vendir. ${K8(428)}</li>
    <li><b>Hücre kurtarma</b> bağırsak ya da fistül açılana, alan kirlenene kadar kullanılabilir; bu dönem kısadır. ${K8(428)} Hemofiltrasyon yoksa banka kanını yıkayarak hiperkalemi riskini azaltır. ${K8(428)}</li>
  </ul>
  <h3>Pıhtılaşma: iki yönlü risk</h3>
  <p>Spontan tromboembolizm riski tek başına karaciğer naklinden yüksek görünür. ${K8(428)} Hiperkoagülabilite ve büyük hacimli transfüzyonun öngörülemeyen etkisi TEG’de izlenir. ${K8(428)} Transözofageal eko kalpteki hava ve trombüsü anında gösterir; bu, VVB’de ayrıca değerlidir. ${K8(428)}</p>
  <p>Tedaviyi cerrahi alan ve TEG yönlendirir. ${K8(428)} Tromboz öyküsü ya da TEG’de hiperkoagülabilite varsa <strong>traneksamik asitten kaçının</strong>; klinik koagülopatiyle majör kanama ve TEG’de fibrinoliz varsa düşünülebilir. ${K8(428)} Transfüzyon uzmanıyla açık iletişim protrombin ve fibrinojen konsantrelerine zamanında ulaşmayı sağlar. ${K8(428)}</p>
  ${sekil('reper', 'Klemp açılıyor: yalnız bağırsak mı, karaciğerli kompozit mi?', `Eğriler şematiktir; kaynak sayısal büyüklük vermez. ${K8(428)}`)}
  <p>Karaciğer içeren greftte hepatik arter ve portal ven yolları sırayla açılır. ${K8(428)} OAB sıvı ve dikkatli vazopresör uygulamasıyla korunur. ${K8(428)} Isı değiştiricili VVB’ye rağmen sıcaklık düşebilir ve yavaş düzelebilir. ${K8(428)}</p><p>Sürekli venö-venöz hemodiyafiltrasyon hiperkalemi ve ağır asidozu önlemeye yardımcı olabilir, ama yararı kanıtlanmamıştır. ${K8(428)} Filtrede veya ısıtıcıda pıhtı oluşması tedaviyi sık sık kesintiye uğratır. ${K8(428)} Bazı uygulayıcılar VVB’yi karmaşık ortamda dikkat dağıtıcı bulur. ${K8(428)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39c-postop">
  <h2>Stoma, greftin penceresidir</h2>
  <p class="intro">Bağırsak greftinin perfüzyonu Doppler ultrason ve stoma endoskopisiyle izlenir. ${K8(428)}</p>
  ${sekil('stoma', 'Greft perfüzyonunu iki yoldan izleyin', `Mukoza görünümleri şematiktir. ${K8('426–428')}`)}
  <ul>
    <li><b>İlk günler:</b> mekanik ventilasyon süresi değişir. ${K8(428)} Dokuya sıvı geçişi azalana kadar (1–3 gün) damar içi hacim korunur. ${K8(428)}</li>
    <li><b>Aynı anda:</b> profilaktik antimikrobiyal ve çok ilaçlı yoğun immünosüpresyon indüksiyonu. ${K8(428)}</li>
    <li><b>Analjezi:</b> rektus kılıfı ve subkostal transversus abdominis plan infüzyonları (<a href="#/dersler/klinik/23h">23h</a>) ekstübasyondan sonra yardımcı olur. ${K8(428)} Yüksek doz hasta kontrollü analjeziye karşın opioid gereksinimi taburculuktan sonra da sürebilir; uzun süreli psikolojik destek gerekebilir. ${K8('428–429')}</li>
    <li><b>Sonuç:</b> cerrahi komplikasyon sıktır, greft kaybı artık nadirdir. ${K8(429)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39c-erken">
  <h2>Abdominal nakil sonrası: cerrahi sorunlar ve enfeksiyon</h2>
  <p class="intro">Erken ameliyat sonrası dönem geçince enfeksiyon birinci ölüm nedeni olur; rejeksiyonu önleyen ilaçlar bu riskin büyük bölümünden sorumludur. ${K8(429)}</p>
  ${sekil('zaman', 'Nakilden sonra hangi sorun ne zaman?', `Bantlar yaklaşık dönemleri gösterir. Belirli bir gündeki riski veya sıklığı göstermez. ${K8('429–430')}`)}
  <h3>Cerrahi komplikasyonlar</h3>
  <ul>
    <li><b>Erken:</b> kanama, sızıntı (safra, idrar, pankreas salgısı), vasküler tromboz. ${K8(429)}</li>
    <li><b>Denge:</b> prokoagülanlar ile antikoagülanlar (protein C, S, antitrombin) dengelenince hem kanama hem tromboz riski azalır. ${K8(429)} Standart testler bu dengeyi göstermez; tam kan viskoelastik testi yoksa değerlendirmek güçtür. ${K8(429)}</li>
    <li><b>Kimde ne sık?</b> Hepatik arter trombozu, damar çapı küçük olduğundan çocukta; safra kaçağı, kardiyak ölüm sonrası donör greftinde. ${K8(429)}</li>
  </ul>
  <h3>Enfeksiyon</h3>
  <div class="tbl-wrap"><table class="tbl"><caption>Etken ve dönem ${K8(429)}</caption><thead><tr><th></th><th>Bakteriyel</th><th>Viral ve fungal</th></tr></thead><tbody>
    <tr><td>Dönem</td><td>Erken dönemde baskın</td><td>İlk haftadan sonra daha olası</td></tr>
    <tr><td>Tipik tablo</td><td>Cerrahi alan enfeksiyonu, karın içi apse, enfekte hematom; çoklu ilaca dirençli etkenler yaygın</td><td>Mantar: oral, özofagus, pulmoner, intraserebral</td></tr>
    <tr><td>Karaciğer alıcısında</td><td>Translokasyon veya safra sızıntısı → peritonit, kolanjit, perihepatik apse</td><td>Mantar riski: önceki viral hepatit, diyabet, çoklu organ bozukluğu, uzun PN, uzun ventilasyon, yoğun antibiyotik</td></tr>
  </tbody></table></div>
  <ul>
    <li>Karaciğer alıcılarıyla yapılan bir çalışmada yoğun bakım hastalarının %47’sinde kan dolaşımı enfeksiyonu, %35’inde karın içi apse, %17’sinde ventilatörle ilişkili pnömoni saptandı. ${K8(429)}</li>
    <li><b>Karın içi apsede:</b> hızlı tanı ve minimal invaziv drenaj; başarısız olursa laparotomi. ${K8(429)}</li>
    <li><b>Kaynak kontrolü:</b> endotrakeal tüp, santral ven ve idrar kateteri olabildiğince erken çıkar; durdukları sürece katı asepsi. ${K8(429)}</li>
    <li>Diyabet ve böbrek işlev bozukluğu riski artırabilir. ${K8(429)} İnvaziv mantar enfeksiyonu, uzun amfoterisin veya itrakonazol tedavisine karşın kötü prognozludur. ${K8(429)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39c-immun">
  <h2>Kalsinörin inhibitörlerinin etkileri ve böbrek toksisitesi</h2>
  <p class="intro">Siklosporin ve takrolimus (eski adı FK506) indüksiyon ve idame rejimlerinin çoğunun temelidir; yardımcı T lenfositte interlökin-2 ve öteki sitokinlerin transkripsiyonunu baskılar. ${K8(429)}</p>
  ${sekil('cni', 'Doz arttıkça T hücresi ve glomerül', `Doz ve filtrasyon görelidir. ${K8(429)}`)}
  <div class="cols">
    <div class="card"><h3>Yan etkiler</h3><ul>
      <li><b>Böbrek:</b> afferent arteriyol daralır, glomerüler filtrasyon hızı (GFH) düşer. ${K8(429)} Azotemi doz azaltılınca geri dönebilir. ${K8(429)}</li>
      <li><b>Hipertansiyon:</b> vazokonstriksiyon ve sodyum tutulması; tipik olarak ilk haftalarda. ${K8(429)}</li>
      <li><b>Nörotoksisite:</b> tremor, baş ağrısı, nöbet, hatta fokal bulgu. ${K8(429)}</li>
    </ul></div>
    <div class="card"><h3>Öteki ilaçlar</h3><ul>
      <li><b>Mikofenolat mofetil:</b> kalsinörin inhibitörü dozunu azaltmayı sağlar. ${K8(429)}</li>
      <li><b>Sirolimus (mTOR inhibitörü):</b> kalsinörin inhibitörü istenmeyen etki yaptığında ve hepatoselüler karsinom nüksünü azaltmak için. ${K8(429)}</li>
      <li><b>Basiliksimab (anti-CD25):</b> karaciğer naklinde indüksiyonda steroide seçenek. ${K8(429)}</li>
    </ul></div>
  </div>
  <p>En sık kullanılan ilaç takrolimustur. ${K8(429)} Yeni immünosüpresanlar genellikle önce böbrek, sonra karaciğer naklinde kullanılır. ${K8(429)}</p><h3>Rejeksiyon</h3>
  <ul>
    <li><b>Akut hücresel rejeksiyon</b> ilk yılda greft işlev bozukluğunun önemli nedenidir: karaciğer alıcısında %15–25, böbrek alıcısında %10’dan az. ${K8(429)} Genellikle tedaviye iyi yanıt verir. ${K8(429)}</li>
    <li><b>Kronik rejeksiyon</b> tüm organlarda greft kaybının önemli nedenidir. ${K8(429)}</li>
    <li><b>Tanı için biyopsi gerekir</b> ve biyopsi eşiği düşük tutulur. ${K8(429)} Yanıltanlar: böbrekte diffüz lenfositik infiltrasyon lenfoproliferatif bozukluk da olabilir; karaciğerde yineleyen hepatit C rejeksiyonu andırır. ${K8(429)}</li>
    <li><b>Karaciğer ayrıcalıklıdır:</b> daha az immünosüpresyon ister ve aynı donörden nakledilen öteki organları korur. ${K8(429)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39c-kanser">
  <h2>Baskılanan bağışıklığın geç bedeli: kanser ve TSLB</h2>
  <p class="intro">Malignite riski öncelikle immünosüpresyon düzeyiyle ilgilidir; dönüştürücü büyüme faktörü-β üretimi de katkı yapabilir. ${K8('429–430')} Tümör yelpazesi HIV enfeksiyonundakine benzer. ${K8('429–430')}</p>
  ${sekil('sio', 'Genel nüfusa göre kaç kat?', `Çoğu böbrek veya karaciğer alıcısı olan 175.000 kişinin 10.000’den fazlasında malignite saptandı. ${K8(430)} Tüm kanserler birlikte değerlendirildiğinde standart insidans oranı (SİO) 2’nin üzerindeydi. ${K8(430)}`)}
  <p>Kanserler nakilden ortalama 3–5 yıl sonra ortaya çıkar; süre kanser türüne göre değişir. ${K8(430)} Böbrek alıcısının kendi böbreğinde karsinom riski artar. ${K8(430)} Nakil öncesi uzun diyaliz süresi buna katkıda bulunabilir. ${K8(430)}</p>
  <h3>Transplantasyon sonrası lenfoproliferatif bozukluk (TSLB, PTLD)</h3>
  ${sekil('tslb', 'EBV, B hücresi ve immünosüpresyon dengesi', `Hücre sayıları görelidir. ${K8(430)}`)}
  <ul>
    <li><b>Mekanizma:</b> Epstein-Barr virüsü (EBV) ile ilişkili TSLB’de virüse yanıt olarak B hücreleri çoğalır. ${K8(430)}</li>
    <li><b>Klinik:</b> mononükleoz benzeri tablodan malign lenfomaya kadar değişir. ${K8(430)}</li>
    <li><b>Yüksek risk:</b> çocuk (EBV ile önceden karşılaşma olasılığı düşük), EBV seronegatif alıcı, seropozitif donör grefti. ${K8(430)}</li>
    <li><b>Tanı:</b> grefti de içerebilen etkilenmiş bölgeden biyopsi. ${K8(430)}</li>
    <li><b>Tedavi:</b> immünosüpresyon azaltılır. ${K8(430)} İmmünosüpresif ilaç erken kesilirse lenfoma gerileyebilir. ${K8(430)}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> K8 antiviral profilaksiyi ve tedavide gansikloviri öne çıkarır. ${K8(430)} TSLB’de antiviral profilaksi ve tedavi rutin değildir, CD20 pozitif hastalıkta immünosüpresyonu azaltmak yetmezse rituksimab kullanılabilir.</div>
  <div class="tbl-wrap"><table class="tbl"><caption>İlaç seçimi kanser riskini değiştirir ${K8(430)}</caption><thead><tr><th>İlaç</th><th>Etki</th></tr></thead><tbody>
    <tr><td>OKT3 (T lenfosite karşı antikor)</td><td>TSLB insidansı artar</td></tr>
    <tr><td>Rituksimab (B lenfosite karşı antikor)</td><td>TSLB insidansını azaltabilir</td></tr>
    <tr><td>Sirolimus</td><td>Kanser riskiyle ilişkili değil; antitümör etkisi olabilir</td></tr>
  </tbody></table></div>
  <p>Hodgkin lenfomada 250.000’den fazla alıcının verisi üç risk etkeni gösterir: erkek cinsiyet, genç yaş, nakilde EBV seronegatifliği. ${K8(430)}</p>
  <p>Uzun vadede hipertansiyon, hiperlipidemi ve diyabet sağkalımı etkiler. ${K8(430)} Karaciğer naklinden sonra geç ölümlerin önde gelen nedenleri hepatik süreçler (hastalığın yinelemesi, rejeksiyon), malignite ve kardiyovasküler hastalıktır. ${K8(430)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39c-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Akut karaciğer yetmezliği, bağırsak ve multiviseral nakil, nakil sonrası komplikasyonlar üzerine beşer önermeli üç soru. Her önermeyi ayrı değerlendirin.</p>
  <div data-viz="mtf" data-q="kl39c-1"></div>
  <div data-viz="mtf" data-q="kl39c-2"></div>
  <div data-viz="mtf" data-q="kl39c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl39c-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Önceden karaciğer hastalığı olmayan bir hastada asetaminofen toksisitesi sonrası 26 haftadan kısa sürede evre III ensefalopati, INR ≥ 1,5, trombositopeni ve hipotansiyon gelişiyor. ${K8('423–424')} İKB monitörü düşünülüyor. Tanınız nedir? Beyni nasıl korursunuz, monitör için nasıl hazırlarsınız ve nakil kararına nasıl katkı verirsiniz?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Tanı:</strong> önceden karaciğer hastalığı yok, ensefalopati var, INR ≥ 1,5 ve süre 26 haftadan kısa. ${K8(423)} Tanı AKY. ${K8(424)} En ölümcül tehdit serebral ödemdir; portal hipertansiyon beklenmez. ${K8('423–424')}</li>
    <li><strong>Hemen:</strong> parasetamol için NAC’ı geciktirmem (bkz. NAC notu). Hava yolunu korumak için entübasyon, normokarbi, baş 30° yukarıda ve nötr, sedasyon ve gerekirse kas gevşetici. ${K8(424)}</li>
    <li><strong>Dolaşım:</strong> önce hacim ve kalp işlevi, sonra vazopresör. ${K8(424)} OAB − İKB ile hesaplanan SPB için hedef 50–80 mmHg’dir. ${K8(424)} Septikse norepinefrin; vazopressin tartışmalı. ${K8('424–425')}</li>
    <li><strong>İKB tedavisi:</strong> sodyum hedefi 145–155 mEq/L olacak şekilde hipertonik salin, böbrek işlevi uygunsa mannitol, erken renal replasman, akut artışta hiperventilasyon, hipotansiyonu gözeterek barbitürat. ${K8(424)}</li>
    <li><strong>Monitör kararı:</strong> rutin invaziv izlem önermem (bkz. İKB notu). İşlem planlanırsa K8’e göre trombosit ≥ 50.000/mm³ ve INR ≤ 1,5 hedeflenir. ${K8(424)} Viskoelastik test yol gösterebilir; hacim kaldırılamıyorsa ve hiperkoagülabilite yoksa tromboz riskini gözeterek rFVIIa düşünülebilir. ${K8(424)} Randomize kanıt olmadığını ve taşıma riskini söylerim. ${K8(424)}</li>
    <li><strong>Nakil kararı:</strong> asetaminofende prognoz görece iyidir ve King’s College ölçütleri bu grupta daha iyi öngörür. ${K8(424)} Clichy evre III–IV komada yaş ve faktör V’e bakar. ${K8('423–424')}</li>
    <li><strong>Nakilden sonra:</strong> greft işlevini PZ/INR ile, enfeksiyonu, kalsinörin inhibitörü toksisitesini ve EBV durumuna göre TSLB riskini izlerim. ${K8('425–430')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> (1) OAB, İKB ve SPB’yi aynı eksende çizin; 50–80 mmHg bandını ve her önlemin hangi basıncı değiştirdiğini gösterin. ${K8(424)} (2) İzole bağırsak greftini çizin: SMA girişi, portal ven çıkışı, proksimal anastomoz, ileokolik anastomoz ve ileostomi. ${K8('426–427')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Multiviseral nakil adayında damar yolunu nasıl planlarsınız? ${K8('427–428')} (2) Kompozit greft reperfüzyonu neden yalnız bağırsaktan daha tehlikelidir? ${K8(428)} (3) Multiviseral nakilde traneksamik asidi ne zaman verir, ne zaman vermezsiniz? ${K8(428)} (4) MELD, CTP’den neden üstündür? ${K8(425)} (5) Karaciğer nakilli hasta herni ameliyatına geldi; neye bakarsınız? ${K8('425–426')} (6) Çocukta TSLB neden daha sıktır, nasıl tedavi edilir? ${K8(430)}</div>
</section>

<section class="wrap blk ders-sec" id="kl39c-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>AKY = önceden sağlam karaciğer + ensefalopati + INR ≥ 1,5 + 26 haftadan kısa süre. ${K8(423)} Ölümcül olan serebral ödemdir. ${K8('423–424')}</li>
    <li>SPB 50–80 mmHg, sodyum 145–155 mEq/L, baş 30° ve nötr, normokarbi. ${K8(424)}</li>
    <li>K8’e göre invaziv işlem için trombosit ≥ 50.000/mm³ ve INR ≤ 1,5. ${K8(424)} King’s College asetaminofende güçlü; öteki nedenlerde ölçütü karşılamamak güvence vermez. ${K8(424)}</li>
    <li>Özgün MELD bilirubin, kreatinin ve INR’den hesaplanan nesnel ve sürekli bir puandır. ${K8(425)} MELD &lt; 15 olan adayın sağkalımı nakilsiz daha iyidir; uygun greftle 12–14 istisnadır. ${K8(425)}</li>
    <li>Bağırsak naklinde önce santral ven haritası çıkarılır. ${K8(427)} Multiviseral adayların çoğu protrombotiktir. ${K8(427)} Tromboz öyküsü veya TEG’de hiperkoagülabilite varsa traneksamik asitten kaçınılır. ${K8(428)} Klinik koagülopati, majör kanama ve TEG’de fibrinoliz birlikteyse düşünülebilir. ${K8('427–428')}</li>
    <li>Yalnız bağırsak reperfüzyonu genellikle sorunsuzdur. ${K8(428)} Karaciğer içeren greft hiperkalemi, hipotansiyon ve ısı düşüşü yapabilir. ${K8(428)}</li>
    <li>Erken dönemde bakteriler baskındır. ${K8(429)} İlk haftadan sonra viral ve fungal enfeksiyonlar daha olasıdır. ${K8(429)} Rejeksiyon tanısı biyopsi gerektirir. ${K8(429)}</li>
    <li>EBV ile ilişkili TSLB riski çocuklarda ve EBV seronegatif alıcılarda yüksektir. ${K8(430)} Tanı biyopsiyle konur, tedavide immünosüpresyon azaltılır. ${K8(430)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="39c"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/39b">← Karaciğer nakli: HPS ve PPHT, piggyback ve VVB ve TEG/ROTEM rehberliğinde hemostaz</a>
    <a href="#/dersler/klinik/40a">Sonraki: Fetal cerrahi ilkeleri, minimal invaziv girişimler (FIGS-IT) ve fetoskopik cerrahi (TTTS, FETO, miyelomeningosel) →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl39c-1'] = soru(
    1,
    'Akut karaciğer yetmezliği (AKY) hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B60 · Akut karaciğer yetmezliği',
    [
      {
        t: 'Tanı için hastada önceden bilinen siroz ve portal hipertansiyon bulunmalıdır.',
        d: false,
        n: 'Yanlış. AKY önceden karaciğer hastalığı olmayan kişide tanımlanır [[K8 C2 s. 423]]. Hızlı gidiş nedeniyle portal hipertansiyon ve siroz bulgusu yoktur [[K8 C2 s. 424]].'
      },
      {
        t: 'Asetaminofen toksisitesine bağlı AKY’nin prognozu, Wilson hastalığına bağlı olandan daha iyidir.',
        d: true,
        n: 'Doğru. Asetaminofen, iskemi ve hepatit A en iyi prognozlu gruptur; Wilson hastalığında nakil yapılmazsa prognoz kötüdür [[K8 C2 s. 423–424]].'
      },
      {
        t: 'Seri bilgisayarlı tomografi, intrakraniyal basınç artışını göstermede duyarlı bir yöntemdir.',
        d: false,
        n: 'Yanlış. Seri tomografi İKB artışına duyarlı değildir; kafa içi kanama gibi yapısal bozuklukları gösterir [[K8 C2 s. 424]].'
      },
      {
        t: 'Serebral ödemi azaltmak için hipertonik salinle serum sodyumunun 145–155 mEq/L olması hedeflenir.',
        d: true,
        n: 'Doğru. Kaynak ideal aralığı 145–155 mEq/L olarak verir [[K8 C2 s. 424]].'
      },
      {
        t: 'K8’e göre AKY’de invaziv işlemden önce trombosit sayısının en az 50.000/mm³, INR’nin en çok 1,5 olması önerilir.',
        d: true,
        n: 'Doğru. İKB monitörü gibi invaziv işlemler için önerilen eşikler bunlardır [[K8 C2 s. 424]].'
      }
    ]
  );

  VERI.sorular['kl39c-2'] = soru(
    2,
    'Bağırsak, karaciğer-bağırsak ve multiviseral nakil hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B60 · Bağırsak ve multiviseral nakil',
    [
      {
        t: 'Modifiye multiviseral greft mide ve bağırsağı içerir, karaciğeri içermez.',
        d: true,
        n: 'Doğru. Karaciğer de eklendiğinde greft multiviseral nakil adını alır [[K8 C2 s. 426]].'
      },
      {
        t: 'Karaciğer işlevi bozuk multiviseral adayların çoğu viskoelastik testlerde hipokoagülabl bulunur.',
        d: false,
        n: 'Yanlış. Adayların çoğu, karaciğer işlevi bozuk olsa bile viskoelastik testlerde protrombotiktir [[K8 C2 s. 427]].'
      },
      {
        t: 'Yalnız bağırsak greftinin reperfüzyonu, karaciğer içeren kompozit greftinkinden daha ağır hiperkalemi yapar.',
        d: false,
        n: 'Yanlış. Yalnız bağırsak reperfüzyonu genellikle sorunsuzdur; hiperkalemi ve geçici hipotansiyon büyük doku kitlesi içeren kompozit greftte beklenir [[K8 C2 s. 428]].'
      },
      {
        t: 'Karaciğer içeren greft planlanan alıcıda diyafram üstünde venöz erişim sağlanması gerekir.',
        d: true,
        n: 'Doğru. Ameliyatta inferior vena kava kısmen ya da tamamen kapatılabilir [[K8 C2 s. 427]].'
      },
      {
        t: 'Hücre kurtarma, bağırsak açılıp cerrahi alan kirlendikten sonra da güvenle sürdürülür.',
        d: false,
        n: 'Yanlış. Yalnız bağırsak veya fistül açılmadığı ve alan kirlenmediği sürece diseksiyonda kullanılabilir [[K8 C2 s. 428]].'
      }
    ]
  );

  VERI.sorular['kl39c-3'] = soru(
    3,
    'Abdominal organ nakli sonrası komplikasyonlar hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B60 · Nakil sonrası komplikasyonlar',
    [
      {
        t: 'Hepatik arter trombozu çocuk alıcılarda erişkinlerden daha sık görülür.',
        d: true,
        n: 'Doğru. Neden, damar çapının küçük olmasıdır [[K8 C2 s. 429]].'
      },
      {
        t: 'Takrolimus, afferent arteriyolde vazokonstriksiyonla glomerüler filtrasyon hızını düşürebilir.',
        d: true,
        n: 'Doğru. Siklosporin ve takrolimusun böbrek toksisitesi bu yolla gelişir; azotemi doz azaltılınca geri dönebilir [[K8 C2 s. 429]].'
      },
      {
        t: 'Karaciğer alıcıları, öteki organ alıcılarından daha yoğun immünosüpresyon gerektirir.',
        d: false,
        n: 'Yanlış. Karaciğer immünolojik olarak ayrıcalıklıdır; daha az immünosüpresyon gerekir ve aynı donörün öteki organlarını da korur [[K8 C2 s. 429]].'
      },
      {
        t: 'TSLB tedavisinde immünosüpresyon düzeyi azaltılır.',
        d: true,
        n: 'Doğru. İmmünosüpresyonun azaltılması tedavinin temel adımlarındandır [[K8 C2 s. 430]].'
      },
      {
        t: 'K8’de aktarılan 175.000 alıcılı çalışmada standart insidans oranı en yüksek kanser Kaposi sarkomudur.',
        d: true,
        n: 'Doğru. Standart insidans oranı 61’dir; ikinci sıradaki dudak kanserinde 17’dir [[K8 C2 s. 430]].'
      }
    ]
  );
})();
