VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl36a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (baslik, bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><caption>${baslik}</caption><thead><tr>${bas.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => (r.length === 1 ? `<tr><th scope="colgroup" colspan="${bas.length}">${r[0]}</th></tr>` : `<tr>${r.map((h) => `<td>${h}</td>`).join('')}</tr>`)).join('')}</tbody></table></div>`;

  const NAV = [
    ['omurga', 'Omurga ve iğne yolu'],
    ['kilif', 'Kılıf, yağ, miyelin'],
    ['agri', 'Ağrı, kaygı, dolaşım'],
    ['protein', 'AGP, HSA, eritrosit'],
    ['emilim', 'Emilim: Cmaks, Tmaks'],
    ['doz', 'Tekrar dozu ve infüzyon'],
    ['karaciger', 'Dağılım ve CYP'],
    ['toksisite', 'Toksisite eşikleri'],
    ['aditif', 'Aditifler'],
    ['endikasyon', 'Endikasyon ve teknik'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/36a'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 36 · Ders 36a · Miller ek',
    baslik: 'Pediatrik rejyonal anatomi, lokal anestezik farmakokinetiği (AGP, eritrosit, CYP), aditifler ve endikasyonlar',
    lede: `İnfantta kord daha aşağıda biter, lokal anestezik sinire daha kolay girer, ama kandaki serbest ilaç oranı yüksek, eliminasyon yavaştır. Dilüe ilaç iyi blok yapar; tekrar dozu ve infüzyon ise birikim riski taşır. ${K8('808–813')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl36a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl36a-omurga">
  <h2>Omurga, omurilik ve iğnenin yolu</h2>
  <p class="intro">K8’in şematik anlatımında yenidoğanda konus medullaris L3 veya L4’te, dura mater S3 veya S4’te biter. Erişkin düzeyine (konus L1, dural kese S2) ancak ilk yaşın sonunda ulaşılır. ${K8(808)}</p>
  ${sekil('omurga', 'Yenidoğan sakrumundan erişkin omurgasına', `Oranlar şematiktir; sonlanma düzeyleri K8’deki örneklerdir. Bireysel düzeyler bu çizimden belirlenemez. ${K8('808–810')}`)}

  <p>Gelişimin başında omurilik spinal kanalı tümüyle doldurur; sonra omurlar omurilikten hızlı büyür. Miadında yenidoğan 3–3,5 kg ve 50 cm’dir. Ağırlığı 10–15 yılda 12 katından, boyu 3 katından fazlasına çıkar. Kılavuz noktalar da büyümeyle sürekli yer değiştirir. ${K8('808–809')}</p>

  ${tablo(`Anatomik özellik, tehlike ve iğneye yansıması ${K8(810)}`, ['Özellik', 'Sonuç', 'Uygulama'], [
    ['Omurilik daha aşağıda biter', 'Korda doğrudan travma riski artar', 'L3’ün üzerindeki epidural yaklaşımlardan mümkün olduğunca kaçının'],
    ['Dural kese daha aşağıdadır', 'Dura yanlışlıkla delinebilir', 'Kaudal dahil her yaklaşımda BOS kaçağını kontrol edin; epidural alana alt düzeylerden girmeyi yeğleyin'],
    ['Omur ve kemikler kıkırdaksıdır', 'Keskin iğneye direnç azdır; ossifikasyon merkezinde travma ve bakteriyel kontaminasyon olabilir', 'İnce ve keskin yerine kısa ve kısa eğimli iğne kullanın; dirençte zorlamayın, ilerletmeyin'],
    ['Sakral omurlar kaynaşmamıştır', 'Sakral intervertebral aralıklar açık kalır', 'İntervertebral sakral epidural yaklaşım çocukluk boyunca uygulanabilir'],
    ['Omurga eğrileri geç gelişir', 'Servikal lordoz 3–6, lomber lordoz 8–9 ayda oluşur', '6 aydan önce epidural iğne her düzeyde aynı yönde tutulur; sonra yön eğrilere göre değişir'],
    ['Koksiks ekseni değişir, sakral hiatus büyümez', 'Hiatus yaşla göreli olarak küçülür', '6–8 yaştan sonra hiatusu bulmak zorlaşır, kaudal başarısızlığı artar'],
    ['İliak kristalar geç kemikleşir ve büyür', 'Bebekte Tuffier çizgisi omurgayı L5’te veya altında keser', 'Çizgi L4–L5 yerine L5–S1 aralığından geçer']
  ])}

  <p>Kıkırdaktaki hasar ileride kemik ve eklem gelişimini bozabilir. Bu nedenle özellikle infantta kemik temasından kaçının. Aynı kıkırdak yapı röntgen ve ultrasonun geçişini kolaylaştırır. ${K8(809)}</p>
  <p>Doğumda tek bir omurga eğrisi vardır. Sonraki eğriler de çocukluğun büyük bölümünde sabit değildir; zorlu fleksiyonla düzleşir. Bu esneklik ve osteofit bulunmaması blok için avantajdır. ${K8(809)}</p>
  <p>Konjenital malformasyonlar, genetik bozukluklar veya fetal ve neonatal asfiksiye bağlı serebral palsi cerrahi gerektirebilir. Amaç mobiliteyi geliştirmek veya normal çocukluk yaşamına uyumu kolaylaştırmaktır. ${K8(809)}</p>
  <p>Erişkin–çocuk düzey karşılaştırması <a href="#/dersler/klinik/22a">Ders 22a</a>’da, temel kaudal blok <a href="#/dersler/klinik/19c">Ders 19c</a>’dedir.</p>
  <div class="note plain"><b>Atlas notu.</b> Kitabın tablosu Tuffier çizgisini anterior superior iliak çıkıntıları birleştiren çizgi diye tanımlar; doğrusu, iliak kristaların en yüksek noktalarını birleştirir. ${K8(810)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36a-kilif">
  <h2>Gevşek kılıf, akışkan yağ ve ince miyelin</h2>
  <p class="intro">İnfantta lokal anestezik hem daha uzağa yayılır hem sinir lifine daha kolay girer. Blok bu yüzden çabuk başlar, dilüe solüsyonla oluşur ve daha kısa sürer. ${K8('809, 811')}</p>
  ${sekil('miyelin', 'Aynı ilaç, iki farklı sinir ve epidural boşluk', `Parçacık sayısı ve süre şematiktir; “en az iki kat” ve 1,25 mL/kg kitaptandır. ${K8(809)}`)}

  <ul>
    <li><b>Miyelin.</b> Miyelinizasyon fetal dönemde servikal nöromerlerde başlar, sefal ve kaudal yönde ilerler, 12 yaşından önce tamamlanmaz. İnfantta zayıf oluşu yürüyememenin ana nedenidir. ${K8(809)}</li>
    <li><b>Konsantrasyon.</b> Dilüe solüsyon, erişkindeki en az iki kat konsantre solüsyonla aynı nitelikte blok sağlar. ${K8(809)}</li>
    <li><b>Süre.</b> Miyelinde tutulan ve oradan salınan ilaç azdır; yerel kan akımı ve vasküler emilim fazladır. Blok süresi kısalır. ${K8(809)}</li>
    <li><b>Gevşek kılıf.</b> Fasya ve perinörovasküler kılıflar alttaki yapılara gevşek tutunur. Geniş yayılım yüksek kaliteli blok sağlar; bazen uzak sinir ve boşluklara istenmeden ulaşır. ${K8(809)}</li>
    <li><b>Epidural yağ.</b> 6–7 yaşa kadar çok akışkandır. İlaç uzunlamasına ve çepeçevre daha çok yayılır, kök kılıfları boyunca da sürekli sızar. ${K8('809, 811')}</li>
  </ul>
  <p>Bu sızıntı hacim hesabını ikiye ayırır: epidural blok görece büyük hacim (1,25 mL/kg’a kadar) ister, periferik blok için daha küçük hacim yeter. ${K8('809–810')} Kaudal anesteziyle 6–7 yaşa kadar mükemmel blok elde edilebilir. ${K8(810)}</p>
  <p>İlacın hedefi sinir lifindeki voltaj bağımlı sodyum kanalıdır. Zarı yalnız noniyonize molekül geçer; hız, yaşla artan kılıf sayısı ve kalınlığına bağlıdır. ${K8(811)} Kimyasal özellikler ve etki mekanizması çocukta da aynıdır (<a href="#/dersler/farmakoloji/11a">Farmakoloji 11a</a>); asıl fark farmakokinetiktedir. ${K8(811)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36a-agri">
  <h2>Ağrı, kaygı ve dolaşım</h2>
  <p class="intro">Yenidoğanın ağrılı uyarıya yanıtı uzayabilir. C lifleri erken fetal yaşamdan beri tam işlevseldir, inhibitör yollar ise doğumda immatürdür. ${K8(809)}</p>
  ${sekil('agri', 'Doğumdan sonraki iki haftada dorsal boynuz', `Zaman akışı kitaptan, eğri ve sayılar şematiktir. ${K8(809)}`)}

  <p>Somatik ağrının üç bileşeni vardır: motivasyonel-yönlendirici, duyusal-ayrımcı ve bilişsel-değerlendirici. İlkini miyelinsiz C lifleri (“yavaş” ya da “gerçek” ağrı) taşır. Bu ağrı otonomik reaksiyon, kas kasılması ve rijidite gibi koruyucu refleksler doğurur. ${K8(809)}</p>
  <p>C lifi ile dorsal boynuz nöronu arasındaki bağlantı ikinci haftadan önce olgunlaşmaz. Buna karşın uyarı, muhtemelen bol substans P üretimi çevre nöronları aşırı depolarize ettiği için uzun süren yanıt doğurur. Substans P reseptörleri ilk 2 haftada azalır, inhibitör kontrol gelişir ve abartılı tepki söner. ${K8(809)}</p>
  <ul>
    <li>Yenidoğan dönemindeki ağrılı girişimler sonraki ağrı tepkisini değiştirir. Etki, bebeğin gelişim düzeyine ve birikmiş ağrı deneyimine bağlıdır. ${K8(809)}</li>
    <li>Zararlı işlemde matür yenidoğan abartılı, prematüre baskılanmış davranışsal yanıt verir. ${K8(809)}</li>
    <li>İşlemden önce lokal anestezik veya opioid verilirse ağrı belirtileri azalır, uzun vadeli davranış değişikliği küçülür. ${K8(809)}</li>
    <li>Çocuk sıkıntısını tam anlatamaz. Ağrının şiddeti ve tedavinin etkisi yaşa göre güvenilir ölçeklerle izlenir. ${K8(809)}</li>
  </ul>

  <div class="cols">
    <div class="card">
      <h3>Çocuk bloğu nasıl algılar?</h3>
      <ul>
        <li>Yabancı ortam, anne babadan ayrılma ve iğne korkusu kaygıyı artırır. 10 yaşından küçükler beden imajını tam kazanmamıştır; kol ve ön kol gibi yakın bölgeleri net ayıramaz. ${K8(815)}</li>
        <li>Parestezi ve diferansiyel blok (“dokunma ağrı değildir”) kavranmaz. Sinir ve boşluk, iş birliği gerektirmeyen yöntemle bulunur: direnç kaybı, sinir stimülasyonu, ultrason. ${K8(815)}</li>
        <li>Panik ve ani hareketi önlemek için bloktan önce sedasyon veya hafif genel anestezi gerekebilir. ${K8(815)} Tehlikeli teknikte çoğu hastada derin sedasyon ya da genel anestezi gerekir. ${K8(810)}</li>
        <li>Prospektif kayıtlarda bloğun uyanık veya uykuda yapılması sonuçları kötüleştirmemiştir. ${K8(815)}</li>
        <li>Ağrısız dönem çocuk, aile ve hemşirenin moralini yükseltir. Cerrahlar da hastanın uyanık ve sakin olmasını olumlu karşılar. Beklenen motor ya da duyusal blok ise özellikle 3–5 yaşta, önceden anlatılsa bile korkutabilir; dostane ortam, empati ve ek açıklama kaygıyı azaltır. ${K8(815)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Stres yanıtı ve hemodinami</h3>
      <ul>
        <li>Cerrahi, metabolik durumu ve immün işlevi bozan nöroendokrin stres yanıtı doğurur. Epidural anestezi bunu azaltır, hatta baskılar. ${K8(814)}</li>
        <li>Santral blok sol ventrikül işlevini etkilemez; en az 8 yaşa kadar ölçülebilir hemodinamik etki neredeyse yoktur. ${K8(814)}</li>
        <li>Nedenleri sempatik immatürite, kalbin otonomik uyumunun azlığı ve alt ekstremite damar yatağının küçüklüğüdür. ${K8(810)}</li>
        <li>Ortalama arter basıncı (OAB), sol ventrikül diyastol sonu çapı, ejeksiyon fraksiyonu ve lif kısalma hızı değişmez. Pulmoner Doppler akım hızı ise, muhtemelen pulmoner arter direnci arttığı için azalır. ${K8(814)}</li>
        <li>Çocukta salinle ön yükleme önerilmez. Adolesanda bile sıvı veya vazoaktif ajan nadiren gerekir. ${K8(814)}</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl36a-protein">
  <h2>Kanda bağlanma: AGP, albümin ve eritrosit</h2>
  <p class="intro">Toksisiteyi bağlanmamış ilaç yapar. Bebekte iki bağlayıcı protein de az olduğundan serbest fraksiyon genellikle yükselir. ${K8(811)} Tablo 76.2’de ropivakainin bağlanma oranı infantta ve erişkinde aynıdır. ${K8(813)}</p>
  ${sekil('baglanma', 'Kapillerde ilacı kim tutuyor?', `Molekül sayıları şematiktir; AGP, afinite, hematokrit ve eritrosit payı kitaptandır. ${K8(811)}`)}

  ${tablo(`Üç tutucu ${K8(811)}`, ['Tutucu', 'Özellik', 'Yenidoğan ve infantta'], [
    ['α₁-asit glikoprotein (AGP, orosomukoid)', 'Afinitesi HSA’dan 5000–10 000 kat fazla; asıl koruyucu', 'Doğumda 0,2–0,3 g/L; erişkin düzeyine (0,7–1,0 g/L) 1 yaşından önce ulaşmaz'],
    ['İnsan serum albümini (HSA)', 'Afinitesi düşük; pek çok ilaç aynı bölgeler için yarışır', 'İlk aylarda, özellikle prematüre ve aç bebekte düşük; koruması postoperatif dönemde daha da azalır'],
    ['Eritrosit', 'İlaca ve hematokrite göre toplam dozun %20–30’unu tutar; genellikle kinetiğe etkisi çok azdır', 'Yenidoğanda tuzak, infantta zayıf tampon']
  ])}

  <div class="cols">
    <div class="card">
      <h3>Yenidoğan: eritrosit tuzağı</h3>
      <p>Hematokrit %70’i aşabilir ve eritrositler büyüktür (fizyolojik makrositoz). İlacı tutmaları tek doz sonrası C<sub>maks</sub>’ı düşürür. Sekonder salınım ise bütün lokal anesteziklerin yarı ömrünü uzatır. ${K8(811)}</p>
    </div>
    <div class="card">
      <h3>İnfant: fizyolojik anemi</h3>
      <p>Eritrosit deposu küçülür. Protein bölgeleri doyduğunda, yani toksik düzeye yaklaşıldığında eritrositin koruyucu etkisi azalır; bu, yalnız tek enjeksiyondan sonra geçerlidir. ${K8(811)}</p>
    </div>
  </div>

  <p>AGP stresle artar: özellikle enfeksiyonlu bebekte ve acil cerrahide yükselebilir. Bağlı ilacın artması ropivakainin serbest bölümünü değiştirerek tek enjeksiyonda toksisiteden koruyabilir. ${K8(811)}</p>
  <p>Yine de bu artışa güvenip doz yükseltilmez. Karaciğer yetmezliğinde postoperatif AGP artışı görülmeyebilir. Kitap, artış olsa bile bebekte tüm aminoamidlerin maksimum dozunun önemli ölçüde azaltılmasını önerir. ${K8(811)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36a-emilim">
  <h2>Emilim: doruk ne kadar yüksek, ne zaman?</h2>
  <p class="intro">Noniyonize lokal anestezik enjeksiyon yerindeki kapiller duvardan kolayca geçer. Bebekte kalp debisi ve yerel kan akımı erişkinin 2–3 katıdır; sistemik emilim buna bağlı olarak artar. Epinefrin gibi vazoaktif ajanlar bu emilimi yavaşlatmada oldukça etkilidir. ${K8(811)}</p>
  ${sekil('emilim', 'Çocuk derlenmeden çıktığında doruk geçti mi?', `Eğri biçimi ve yükseklik şematik; T<sub>maks</sub> değerleri kitaptandır. ${K8(811)}`)}

  <ul>
    <li><b>Epidural emilim.</b> Çocuk ve infantta benzer kinetik bildirilmiştir. Hasta küçüldükçe eğrinin bifazik biçimi silikleşir, C<sub>maks</sub> ve düşüş eğimi artar. ${K8(811)}</li>
    <li><b>Bupivakain.</b> T<sub>maks</sub> yaştan bağımsız yaklaşık 30 dakikadır. ${K8(811)} Kitabın özet tablosu ise artmış bölgesel kan akımının genel olarak T<sub>maks</sub>’ı ve blok süresini kısalttığını yazar. ${K8(810)}</li>
    <li><b>Ropivakain istisnadır.</b> Kaudal veya lomber epidural sonrası bebekte T<sub>maks</sub> 2 saate kadar uzar, C<sub>maks</sub> artar. Enzim immatüritesi, yavaş emilim, küçük dağılım hacmi ve ilacın kendi vazokonstriktör etkisi rol oynayabilir. ${K8(811)}</li>
    <li><b>Levobupivakain.</b> 2 yaş altında 2 mg/kg kaudal dozdan sonra C<sub>maks</sub> 0,41–2,42 µg/mL’dir (0,91 ± 0,40); aynı dozda rasemik bupivakainden yüksektir. 3 aydan küçükte klirens azaldığı için T<sub>maks</sub> 30 yerine 50 dakikadır. ${K8(811)}</li>
  </ul>
  <p>İnfantta cerrahi kısadır. Ropivakain verilen çocuk, doruğa ulaşılmadan yalnız ameliyathaneden değil derlenme ünitesinden de ayrılmış olabilir. ${K8(811)}</p>

  <h3>Diğer enjeksiyon yerleri</h3>
  <ul>
    <li><b>Mukoza.</b> Bebekte emilim artar; topikal mukozal anestezi uzun süre kontrendike sayılmıştır. Kitap, uygun önlemlerle özel transmukozal yamaları veya seyreltilmiş lidokain spreyini seçenek olarak verir. Topikal lidokain laringomalaziyi belirginleştirebilir. ${K8(812)}</li>
    <li><b>Deri (EMLA).</b> Doruk 4 saat sonra gelir ve düşüktür: 6 aydan küçükte bile lidokain &lt; 200 ng/mL, prilokain &lt; 131 ng/mL. ${K8(812)} Karışımın farmakolojisi <a href="#/dersler/farmakoloji/11b">Farmakoloji 11b</a>’dedir.</li>
    <li><b>Kompartman blokları</b> (fasya iliaka, umbilikal, ilioinguinal, pudendal). Epiduralle aynı bifazik eğri görülür. Emilim yüzeyi geniştir: özellikle %0,5 ropivakain gibi konsantre solüsyon toksik olabilecek doruk yapabilir, dilüe solüsyon oldukça düşük düzey bırakır. ${K8(812)}</li>
    <li><b>Periferik sinir.</b> Emilim bifaziktir. C<sub>maks</sub> ve T<sub>maks</sub> ilaca, epinefrine ve yere göre değişir. Enjeksiyon ne kadar distaldeyse emilim o kadar yavaştır. ${K8(812)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36a-doz">
  <h2>Tekrar dozu ve sürekli infüzyon</h2>
  <p class="intro">Tekrar dozunda amaç, C<sub>maks</sub>’ı ilk enjeksiyondaki aralıkta tutmaktır. Bunun için epidural doz azaltılır. ${K8(811)}</p>
  ${sekil('tekrar', 'İkinci ve üçüncü enjeksiyon: ne kadar, ne zaman?', `Şırınga doluluğu ilk doza orandır. Birikim eğrileri şematiktir ve ilaca özgü doruk zamanını göstermez. ${K8(812)}`)}

  ${tablo(`İkinci enjeksiyon için iki seçenek ${K8(812)}`, ['İkinci doz', 'Lidokain, mepivakain, prilokain', 'Bupivakain, levobupivakain, ropivakain'], [
    ['İlk dozun üçte biri', 'En erken 30. dakika', 'En erken 45. dakika'],
    ['İlk dozun yarısı', '60. dakikada (kloroprokain de bu gruptadır)', '90. dakikada']
  ])}
  <p>Sonraki enjeksiyonlar için aynı bekleme süresi verilir. Kitaptaki “ikinci dozun yarısı” ve “ilk dozun altıda biri” ifadeleri yalnız üçte birlik seçenekte uyuşur. Yarım doz seçeneğinde üçüncü doz belirsizdir. ${K8(812)}</p>

  ${sekil('infuzyon', 'Plato kuruluyor mu?', `Eğriler şematiktir. Hız her ilaç için kendi referans hızına oranlanır. Bebekte hız bupivakain eş değeridir. Kesikli eğri bazı bebeklerde 9 aya dek sürebilen birikimi gösterir. ${K8(812)}`)}
  ${tablo(`Sürekli infüzyon hızı ${K8(812)}`, ['Hasta', 'İlaç', 'Hız'], [
    ['Adolesan', 'Bupivakain, levobupivakain', 'Yaklaşık 0,3 mg/kg/saat'],
    ['Adolesan', 'Ropivakain', 'Yaklaşık 0,4 mg/kg/saat'],
    ['4 aydan büyük bebek', 'Bupivakain veya eş değeri', 'En çok 0,25 mg/kg/saat'],
    ['4 aydan küçük bebek', 'Bupivakain veya eş değeri', 'En çok 0,2 mg/kg/saat']
  ])}
  <p>Hedef, postoperatif 24. saatte kararlı durumdur. 4 aydan küçük (bazen 9 aya kadar) bebekte rasemik bupivakain 48. saatte bile platoya ulaşmaz ve “güvenli” hızda bile toksisite yapabilir. Kitap bu grupta levobupivakain veya ropivakaini yeğler. Ropivakain için 24. saatten itibaren plato bildirir. Levobupivakain için aynı sayfada çelişkili sonuçlar vardır. ${K8(812)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36a-karaciger">
  <h2>Dağılım hacmi, CYP olgunlaşması ve yarı ömür</h2>
  <p class="intro">Bebekte hücre dışı sıvı hacminin büyüklüğü tek dozda doruğu ve toksisite tehlikesini azaltır. Aynı bebekte düşük klirens, tekrarlanan dozun birikmesini kolaylaştırır. ${K8('812–813')}</p>
  ${sekil('cyp', 'Hepatositte hangi enzim çalışıyor?', `Enzim etkinlikleri niteldir (düşük, yüksek); yüzde olarak okunmaz. ${K8(813)}`)}

  <ul>
    <li><b>Bupivakain.</b> Erişkinde başlıca CYP3A4’le metabolize edilir. Bu enzim bebekte eksiktir, ama çok aktif olan fetal CYP3A7 neredeyse aynı etkinlikte iş görür. ${K8(813)}</li>
    <li><b>Ropivakain ve levobupivakain.</b> Başlıca CYP1A2, az oranda CYP3A4 kullanır. CYP1A2 üçüncü yaştan önce tam işlevsel değildir. ${K8(813)}</li>
    <li><b>Klinik sonuç sınırlıdır.</b> Klirens düşer, T<sub>maks</sub> gecikir; yalnız ropivakainde C<sub>maks</sub> kabul edilebilir sınırlar içinde artar. Bu durum yenidoğan ve bebekte kullanımı engellemez. ${K8(813)}</li>
    <li><b>Faz I ve II.</b> Faz I’de CYP450 hepatik mikrozomda amid bağını oksitler. Faz II’de glukuronik asit veya amino asit eklenir; suda çözünen, toksik olmayan ürün kolay atılır. ${K8(813)}</li>
    <li><b>Faz II olgunluğu.</b> Glukuronid konjugasyonu üçüncü yaşa kadar immatürdür. Sülfokonjugasyon ilk aylarda da oldukça etkindir. ${K8(813)}</li>
  </ul>

  ${tablo(`Aminoamidlerin yaşa göre kinetiği (Tablo 76.2, hacim birimi metinden) ${K8('812–813')}`, ['İlaç, yaş', 'Proteine bağlanma (%)', 'Vd<sub>ss</sub> (L/kg)', 'Klirens (mL/kg/dk)', 't½β (saat)'], [
    ['Lidokain, yenidoğan', '25', '1,4–4,9', '5–19', '2,9–3,3'],
    ['Lidokain, yetişkin', '55–65', '0,2–1,0', '11–15', '1,0–2,2'],
    ['Mepivakain, yenidoğan', '36', '1,2–2,8', '1,6–3', '5,3–11,3'],
    ['Mepivakain, yetişkin', '75–80', '0,6–1,5', '10–13', '1,7–6,9'],
    ['Bupivakain, yenidoğan', '50–70', '3,9 (±2,01)', '7,1 (±3,2)', '6,0–22,0'],
    ['Bupivakain, yetişkin', '95', '0,8–1,6', '7–9', '1,2–2,9'],
    ['Levobupivakain, infant', '50–70', '2,7', '13,8', '4'],
    ['Levobupivakain, yetişkin', '95', '0,7–1,4', '28–39', '1,27 ± 0,37'],
    ['Ropivakain, infant', '94', '2,4', '6,5', '3,9'],
    ['Ropivakain, yetişkin', '94', '1,1 ± 0,25', '4–6', '1,15 ± 0,41']
  ])}
  <p><b>Tabloyu okurken.</b> Kitabın yaklaşık formülüyle erişkin levobupivakain satırından en çok 0,58 saat, ropivakain satırından ortalama hacimle 2,12–3,18 saat çıkar. Bunlar tablodaki 1,27 ve 1,15 saatle uyuşmaz. ${K8(813)}</p>

  <p>Kitabın yarı ömür hesabında hacim ve klirens aynı hacim birimine çevrilir (mL/kg ve mL/kg/dk ile sonuç dakikadır). <b>t½β = 0,693 × Vd<sub>ss</sub> ÷ klirens</b>. 1 yaşından sonra t½β erişkindekiyle aynıdır; büyük Vd, artmış klirensle dengelenir. Çocukta karaciğer vücudun %4’üdür (erişkinde %2) ve kan akımı görece yüksektir. ${K8(813)}</p>
  <p>1 yaşından önce klirens düşük olduğundan bütün lokal anesteziklerin yarı ömrü uzar. Bricker ve arkadaşları ise bebek ile yetişkin arasında belirgin fark bulmamıştır. ${K8(813)}</p>

  ${tablo(`Vücut sıvısı (vücut ağırlığının %’si) ${K8(813)}`, ['Bölme', 'Preterm', 'Term yenidoğan', 'İnfant', 'Çocuk', 'Yetişkin'], [
    ['Toplam', '80–85', '70–75', '65', '55–60', '50–55'],
    ['Hücre içi', '20–25', '30–35', '35', '35–40', '40–45'],
    ['Hücre dışı', '55–60', '45', '30', '20–25', '20']
  ])}
  <p>İntravenöz dozdan sonra Vd<sub>ss</sub> tüm aminoamidlerde 1–2 L/kg’dır. Diğer yollarda, özellikle uzun etkililerde, “flip-flop” etkisi hesaplanan hacmi önemli ölçüde büyütür. Bebekte tekrarlayan doz birikir: plazma konsantrasyonu ve yarı ömür artarken klirens azalır. ${K8(812)}</p>

  <div class="cols">
    <div class="card">
      <h3>Akciğer ve karaciğerden geçiş</h3>
      <ul>
        <li>Akciğer venöz kandaki aminoamidi tutar; koroner ve serebral arterlere giden düzeyi geçici olarak düşürür. ${K8(812)}</li>
        <li><b>Sağdan sola şantta</b> bu filtre atlanır, küçük doz bile toksik olabilir. Propranolol gibi ilaçlar pulmoner ekstraksiyonu anlamlı azaltır. ${K8(812)}</li>
        <li>Kısa etkili ajanların hepatik ekstraksiyonu yüksektir (lidokainde 0,65–0,75) ve başlıca hepatik kan akımına bağlıdır. Plazma konsantrasyonu değişikliklerinin etkisi sınırlıdır. ${K8(812)}</li>
        <li>Levobupivakain klirensi ilk aylarda tek dozdan sonra artar. Sürekli infüzyonda (%0,0625’le bile) rasemik bupivakaine yakın ölçüde azalma eğilimindedir; plato oluşmaz. ${K8(812)}</li>
      </ul>
      <p>Son madde, aynı kitabın infüzyonda levobupivakaini plato sağladığı için yeğlemesiyle çelişir; pediatrik veri sınırlıdır. ${K8(812)}</p>
    </div>
    <div class="card">
      <h3>Esterler ve plasenta</h3>
      <ul>
        <li>Plazma kolinesteraz etkinliği doğumda düşüktür, 1 yaşına kadar erişkin düzeyine çıkar. Bu düşüklüğün olumsuz klinik sonucu beklenmez. ${K8('812–813')}</li>
        <li>Aminoesterleri plazma kolinesterazı hidrolize eder. Kitapta hidroliz hızları kloroprokain için 4,7, prokain için 1,1 ve kokain için 0,3 olarak verilir. Basılı “mol/mL/saat” birimi kuşkuludur, hesapta kullanılmamalıdır. Prokain ve kloroprokain kısmen karaciğer kolinesterazlarıyla da yıkılır. ${K8('812–813')}</li>
        <li>Umbilikal ven/maternal arter kan konsantrasyonu oranı prilokainde 0,85, lidokainde 0,73, bupivakainde 0,32’dir; proteine bağlanma geçişi etkiler. ${K8(812)}</li>
        <li>Plasentadan D-bupivakain, L-bupivakaine göre daha fazla geçer; bu fark yalnız epinefrinli solüsyonda görülür. ${K8(812)}</li>
        <li>Çoğu ester hızla hidrolize olduğundan geçişi sorun olmaz. Yavaş yıkılan tetrakain ve kokain topikal (tetrakain ayrıca spinal) kullanılır; sistemik alımları yavaş, düzeyleri düşüktür. ${K8(812)}</li>
      </ul>
    </div>
  </div>

</section>

<section class="wrap blk ders-sec" id="kl36a-toksisite">
  <h2>Toksisite ve serbest ilaç konsantrasyonu</h2>
  <p class="intro">Aynı toplam düzeyde bağlanması düşük bebek, erişkinden daha fazla serbest ilaç taşır. Sistemik toksisite riski bu nedenle artabilir. ${K8(814)}</p>
  ${sekil('serbest', 'Toplam düzeyden serbest düzeye', `Hesap: serbest = toplam × (1 − bağlı oran). Bağlanma oranları Tablo 76.2’den, eşikler yetişkin gönüllü verisindendir. ${K8('813–814')}`)}

  ${tablo(`Bildirilen plazma eşikleri (serbest düzeyler erişkin gönüllülerden) ${K8('813–814')}`, ['Ölçülen', 'İlaç', 'Düzey'], [
    ['Toplam, nörolojik belirti', 'Lidokain, mepivakain', '7–10 µg/mL'],
    ['Toplam, intraoperatif', 'Bupivakain', '1,5–2 µg/mL'],
    ['Toplam, postoperatif', 'Bupivakain', '2–2,5 µg/mL'],
    ['Serbest', 'Bupivakain', '0,3 µg/mL'],
    ['Serbest', 'Levobupivakain, ropivakain', '0,6 µg/mL']
  ])}
  <p>Toplam düzey tek başına karar verdirmez: klinik bulgu olmadan 4 µg/mL’nin üzerinde bupivakain düzeyleri de bildirilmiştir. ${K8(814)}</p>
  <p>Bebekte kardiyak toksisite çoğunlukla merkezi sinir sistemi toksisitesinden önce değil, onunla birlikte gelişir. ${K8(814)} Dozun hacmini ve konsantrasyonunu birlikte hesaplayın. Lipid kurtarma tedavisi ciddi komplikasyonların insidansını azaltmıştır. ${K8(808)} Tedavisi ve maksimum dozlar <a href="#/dersler/klinik/36b">Ders 36b</a>’dedir.</p>
  <p>Çocukta ilaç yanıtını enzimlerin olgunlaşması, alternatif metabolik yollar ve büyüyen vücut yüzey alanı etkiler. Vücut yüzey alanına göre doz erişkin hesabıyla aynıdır, ama alanı hesaplamak zordur. Pratikte kilo kullanılır; çocuk büyüdükçe hesap yenilenmelidir, hata seyrek değildir. ${K8(809)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36a-aditif">
  <h2>Aditifler: neyi, ne kadar, hangi yaşta?</h2>
  <p class="intro">Aditif seçerken şu soruları değerlendirin. Analjeziyi uzatıyor mu, yaş uygun mu, solunumu ne zaman baskılayabilir? ${K8(814)}</p>
  ${tablo(`K8 Tablo 76.4’teki aditif dozları ${K8(814)}`, ['Aditif', 'Yol', 'Önerilen', 'Maksimum'], [
    ['Morfin', 'Epidural', '30 µg/kg', '50 µg/kg'],
    ['Morfin', 'İntratekal', '10 µg/kg', '20 µg/kg'],
    ['Fentanil', 'Epidural', '1–1,5 µg/kg', '2,5 µg/kg'],
    ['Sufentanil', 'Epidural', '0,25–0,5 µg/kg', '0,75 µg/kg'],
    ['Klonidin', 'Epidural veya periferik sinir boyunca', '1–1,5 µg/kg', '2 µg/kg'],
    ['Ketamin (koruyucusuz, tercihen S-ketamin)', 'Epidural, bazen periferik sinir boyunca', '0,5 mg/kg', '1 mg/kg']
  ])}
  ${sekil('opioid', 'Epidural morfin: plazma doruğu 10 dakikada, etki BOS’ta', `Eğri yüksekliği şematik; 10 dakika, 10 ng/mL ve 12–24 saat kitaptandır. ${K8(814)}`)}

  <ul>
    <li><b>Morfin.</b> Epidural dozdan sonra plazma doruğu 10 dakikada gelir, fakat analjezi için çok düşüktür. BOS düzeyi çok yüksektir; minimum etkin düzeyin (yaklaşık 10 ng/mL) altına inmesi 12–24 saat sürer. ${K8(814)}</li>
    <li><b>Yarı ömür.</b> Nöroaksiyel opioidlerin eliminasyon yarı ömrü yenidoğan ve bebekte önemli ölçüde uzar. BOS yarı ömrü plazmadakine benzer. ${K8(814)}</li>
    <li><b>Fentanil, sufentanil.</b> Yağda çözünürler. Tekrarlanmadıkça veya infüze edilmedikçe postoperatif analjeziyi önemli ölçüde uzatmazlar; etkileri başlıca sistemiktir. ${K8(814)}</li>
  </ul>
  ${tablo(`İki farklı solunum depresyonu ${K8(814)}`, ['Opioid', 'Seyir', 'Bildirilen bulgular'], [
    ['Fentanil, sufentanil', 'Akut', 'Ani apne'],
    ['Aşırı doz epidural veya intratekal morfin', 'Gecikmiş ve ilerleyici', 'Yaygın kaşıntı, sedasyon, bradipne']
  ])}

  <div class="cols">
    <div class="card">
      <h3>Epinefrin</h3>
      <ul>
        <li>5 mg/L (1/200 000), özellikle 4 yaş altında C<sub>maks</sub>’ı düşürür ve bloğu uzatır. ${K8(814)}</li>
        <li>Küçük çocuk aritmojenik etkisine çok duyarlıdır; test dozunda kazara intravenöz enjeksiyonun erken tanınmasını sağlar. ${K8(814)}</li>
        <li>Kitap nöroaksiyel epinefrine bağlı spinal iskemi kaygısını yersiz bulur. Yine de birçok anestezist yenidoğan ve bebekte 2,5 mg/L (1/400 000) önerir; bu düzey kaudal bupivakainin emilim hızını %25 azaltır. ${K8(814)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Klonidin</h3>
      <ul>
        <li>α₂-agonisttir. Hemodinamiyi bozmadan bloğu yaklaşık 2 kat uzatır, lokal anestezik C<sub>maks</sub>’ını düşürür. ${K8(814)}</li>
        <li>1–3 saatlik hafif sedasyon taburculuğu engellemez. Çoğu kez kateter gereğini, dolayısıyla morbidite ve maliyeti azaltır. ${K8(814)}</li>
        <li><b>İlk 6 ayda kaçının.</b> Yenidoğan klirensi erişkinin yaklaşık üçte biridir; yenidoğan ve küçük bebekte solunum depresyonu bildirilmiştir. ${K8(814)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Ketamin</h3>
      <ul>
        <li>NMDA reseptörünü bloke eder, sodyum kanalında lokal anesteziğin bağlanma yerini paylaşır. ${K8(814)}</li>
        <li>0,25–0,5 mg/kg, ciddi yan etki oluşturmadan analjeziyi saatlerce uzatır. ${K8(814)}</li>
        <li>ABD’de bu kullanım için onaylı değildir. ${K8(814)}</li>
      </ul>
    </div>
  </div>
  <p>Kortikosteroid, buprenorfin, neostigmin, tramadol ve midazolamın analjezik etkisi gösterilmiştir. Yan etkileri çoğu hastada kullanımı engeller. Pediatrik kullanımları ABD’de onaylı değildir ve etik soru doğurur. ${K8(814)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36a-endikasyon">
  <h2>Endikasyonlar ve teknik seçimi</h2>
  <p class="intro">Çocukta rejyonal bloğun ana endikasyonu analjezidir ve blok çoğu kez genel anestezi altında yapılır. Verilere göre uykuda uygulama güvenlidir. ${K8(815)}</p>
  ${sekil('teknik', 'Blok yerine dokunun: kolaylık, yarar–risk, ultrason', `Dereceler kitabın Tablo 76.5 değerlendirmesidir. ${K8(816)}`)}

  <h3>Anestezinin kendisi olarak blok</h3>
  <p>Bazı çocuk ve ergenler uyanık ameliyatı ister; blok yeterliyse, özellikle kısa cerrahide, reddetmek için neden yoktur. Genel anestezinin ciddi risk taşıdığı durumlarda da düşünülebilir: ${K8(815)}</p>
  <ul>
    <li>Açlık kuralına uyulmamış acil olgu: testis torsiyonu, inkarsere herni. ${K8(815)}</li>
    <li>Prematüre doğmuş, postkonsepsiyonel yaşı 60 haftadan küçük infantta inguinal herni onarımı: şiddetli postoperatif apne riski. ${K8(815)}</li>
    <li>Şiddetli akut veya kronik solunum yetmezliği; ciddi metabolik ya da endokrin bozuklukta acil girişim. ${K8(815)}</li>
    <li>Nöromüsküler bozukluk, miyastenia gravis, bazı porfiriler. ${K8(815)}</li>
    <li>Servikal instabilite (entübasyonda tetrapleji riski): Chiari malformasyonu, akondroplazi, Down sendromu. ${K8(815)}</li>
    <li>Beklenen zor entübasyon: yüz deformitesi, mikrostomi, mandibular hipoplazi, Hurler ve Hunter sendromları. ${K8(815)}</li>
    <li>Epidermolizis bülloza: bazı bloklar daha düşük morbiditeli seçenektir. ${K8(815)}</li>
  </ul>

  <h3>Analjezi ve analjezi dışı yarar</h3>
  <ul>
    <li><b>Cerrahi analjezi.</b> Ortopedik (skolyoz dahil), torasik, ürolojik, üst ve alt karın cerrahisinde en iyi risk–yarar oranını sunar. ${K8(815)}</li>
    <li><b>Kardiyak cerrahi.</b> Tartışmalıdır. K8, bloktan 60 dakika sonra heparinizasyona değinen ASRA önerilerini aktarır. Ancak birçok anestezist antikoagülan alacak çocukta nöroaksiyel bloktan kaçınır. ${K8(815)}</li>
    <li><b>Prosedürel ağrı.</b> Öngörülebilir; çoğunlukla topikal anestezi veya infiltrasyonla önlenir. ${K8(815)}</li>
    <li><b>Perinöral kateter.</b> Karar beklenen ağrı süresine göredir: majör ortopedik cerrahi, el veya ayak amputasyonu, günlerce ağrılı fizik tedavi (diz artroskopisi ve onarımı). ${K8(815)}</li>
    <li><b>Ekstremite travması.</b> Periferik blok, kafa travması veya hemodinamik bozukluk izlemini engellemeden pansuman ve geçici kırık stabilizasyonuna olanak verir. Kompartman sendromunu maskelememek için önlem alınır. ${K8(815)}</li>
    <li><b>Cerrahi dışı ağrı.</b> Herpes zoster, AIDS, mukozal ve kutanöz lezyon, kanser. ${K8(815)} Orak hücre hastalığında vazooklüzif kriz veya sınırlı torasik sendrom sırasında epidural analjezi yararlı olabilir. ${K8(816)}</li>
    <li><b>Kronik ağrı ve palyasyon.</b> Fantom uzuv ve kompleks bölgesel ağrı sendromunda epidural, stellat ganglion bloğu veya sürekli periferik blok rehabilitasyonu kolaylaştırır. ${K8(816)}</li>
    <li><b>Dirençli ağrı.</b> Kronik çıkık kalçada uzun süreli perinöral kateter, eritromelaljide sürekli epidural başarılı olmuştur. Kanser ağrısında, ilaçlar yetmez veya yan etki çok olursa, intratekal infüzyon, çölyak ya da brakiyal pleksus bloğu dahil hemen her teknik bildirilmiştir. ${K8(816)}</li>
    <li><b>Sempatik blokaj.</b> Ciddi travmada ekstremite akımını korur. Sürekli epidural blok Kawasaki hastalığı, kazara intraarteriyel anestezik ilaç enjeksiyonu, epinefrinli penil blok ve şiddetli donmaya bağlı vasküler yetmezlikte etkilidir. Aksiller ve stellat ganglion blokları üst ekstremitenin akut vasküler yetmezliğini tedavi etmiştir. ${K8(816)}</li>
  </ul>

  <div class="note plain"><b>Atlas notu.</b> Kitaptaki 60 dakika bilgisi, kardiyopulmoner baypas (KPB) için güvence sağlamaz. Yüksek doz antikoagülasyonla KPB uygulanacaksa nöroaksiyel anestezi önerilmez. ${K8(815)}</div>
  <div class="note plain"><b>Atlas notu.</b> Kitap orak hücre krizine eşlik eden ateşi bakteriyemiyle ilişkisiz sayar. Ateş enfeksiyonun tek belirtisi olabilir ve bakteriyemi dışlanmalıdır. ${K8(816)}</div>

  <h3>Hangi teknik ne kadar uygun?</h3>
  ${tablo(`Kolaylık ve yarar–risk oranı (daha çok + daha iyi) ${K8(816)}`, ['Teknik', 'Kolaylık', 'Yarar–risk', 'Ultrason fizibilitesi', 'Kateter'], [
    ['Santral'],
    ['Spinal', '+/++', '+++', 'Düşük', 'Hayır'],
    ['Kaudal', '+++', '++++', 'Kolay', 'Nadiren'],
    ['Lomber epidural', '+++', '+++', 'Zor', 'Evet'],
    ['Torasik epidural', '+++', '+++', 'Zor', 'Evet'],
    ['Sakral epidural', '++', '++', 'Zor', 'Evet'],
    ['Servikal epidural', 'Kaçının', 'Çok düşük', 'Kaçının', 'Kaçının'],
    ['Ekstremite'],
    ['İnterskalen', '++', '++', 'Düşük', 'Nadiren'],
    ['Paraskalen', '+++', '++++', 'Düşük', 'Evet'],
    ['Subklaviküler', '+++', '+++', 'Düşük', 'Evet'],
    ['Aksiller', '++++', '++++', 'Kolay', 'Nadiren'],
    ['Psoas kompartman', '+++', '++', 'Zor', 'Nadiren'],
    ['Femoral', '+++', '++++', 'Kolay', 'Evet'],
    ['Proksimal siyatik', '++/+++', '+++', 'Düşük', 'Evet'],
    ['Subgluteal siyatik', '+++', '++++', 'Kolay', 'Evet'],
    ['Popliteal siyatik', '+++', '++++', 'Kolay', 'Evet'],
    ['Distal', '++/+++', '+++', 'Yok', 'Hayır (bilekte tibial sinir dışında)'],
    ['Gövde'],
    ['İnterkostal', '++', '+', 'Yok', 'Nadiren'],
    ['İntraplevral', '++++', '0/+', 'Yok', 'Evet'],
    ['Torasik paravertebral', '++', '+', 'Zor', 'Evet'],
    ['Rektus kılıfı', '++++', '+++', 'Kolay', 'Hayır'],
    ['İlioinguinal–iliohipogastrik', '++++', '+++', 'Kolay', 'Nadiren'],
    ['Transversus abdominis planı (TAP)', '++++', '+++', 'Kolay', 'Nadiren'],
    ['Penil', '++++', '++++', 'Düşük', 'Hayır'],
    ['Pudendal', '+++', '+++', 'Zor', 'Hayır'],
    ['Yüz'],
    ['Yüzeyel trigeminal', '++++', '++++', 'Düşük', 'Hayır'],
    ['Suprazigomatik maksiller', '+++', '+++', 'Düşük', 'Nadiren'],
    ['Mandibular', '+++', '+++', 'Zor', 'Hayır'],
    ['Diğer'],
    ['Bier (İV rejyonal)', '++/+++', '+', 'Yok', 'Hayır'],
    ['Yara infiltrasyonu', '++++', '+++', 'Yok', 'Evet'],
    ['Topikal', '++++', '++++ (cilt)', 'Yok', 'Hayır']
  ])}
  <p>Ultrason kılavuzluğu, anatomik işaretlerle ve sinir stimülasyonuyla yer belirlemenin yerini büyük ölçüde almıştır. Siniri, boşluğu ve ilacın yayılımını gösterir; blok güvenliğini artırabilir. Periferik blokta iğne girişimi sayısını ve lokal anestezik dozunu azaltabilir, duyusal bloğu uzatabilir. ${K8(808)}</p>
  <p>Periferik bloklar ve kateterler çocukta giderek yaygınlaşır. Kateterler erken ambulasyonu, evde tedaviyi ve rehabilitasyonu destekler. Rejyonal teknikler pediatrik hızlandırılmış iyileşme (ERAS) protokollerinde de yer alır; düşük doğum ağırlıklı yenidoğana bile uyarlanmıştır. Avrupa ve Kuzey Amerika’nın geniş veritabanları yaygın kabulü ve periferik blokların güvenliğini destekler. ${K8(808)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36a-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Anatomi, farmakokinetik, aditif ve endikasyonlar üzerine üç soru; her önermeyi ayrı değerlendirin.</p>
  <div data-viz="mtf" data-q="kl36a-1"></div>
  <div data-viz="mtf" data-q="kl36a-2"></div>
  <div data-viz="mtf" data-q="kl36a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl36a-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>34. haftada doğmuş, şimdi 14 haftalık (postkonsepsiyonel yaş 48 hafta), 4 kg ağırlığında bir bebeğe inguinal herni onarımı yapılacak. Cerrah kaudal blok öneriyor. Bu bebekte rejyonal anestezinin yerini, anatomiyi, lokal anestezik farmakokinetiğini ve aditif seçiminizi anlatın.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><b>Endikasyon.</b> Eski prematüre ve postkonsepsiyonel yaş &lt; 60 hafta: şiddetli postoperatif apne riski vardır. Rejyonal teknik genel anesteziye alternatif olarak düşünülür. ${K8(815)}</li>
    <li><b>Anatomi.</b> K8’e göre doğumda konus L3 veya L4, dural kese ucu S3 veya S4 düzeyindedir. Bu düzeyler büyümeyle değişir. L3’ün üzerindeki epidural yaklaşımdan kaçınırım, kaudalde BOS kaçağını kontrol ederim. Kısa, kısa eğimli iğne kullanır, dirençte zorlamam. ${K8('808–810')}</li>
    <li><b>Blok özelliği.</b> Miyelin ince olduğundan dilüe solüsyon yeter; başlangıç hızlı, süre kısadır. Akışkan yağ ve kök boyunca sızıntı epidural hacim gereğini artırır. ${K8('809–810')}</li>
    <li><b>Serbest ilaç.</b> AGP doğumda 0,2–0,3 g/L’dir. İlk aylarda AGP ve HSA düşüktür, serbest fraksiyon artar. Maksimum aminoamid dozunu azaltırım. ${K8(811)}</li>
    <li><b>Doruk ve izlem.</b> Bupivakainde T<sub>maks</sub> yaklaşık 30 dakika, ropivakainde 2 saate kadardır. Çocuk derlenmeden çıktığında ropivakain doruğu geçmemiş olabilir. ${K8(811)}</li>
    <li><b>Birikim.</b> Klirens düşük, yarı ömür uzundur. Bupivakain, levobupivakain veya ropivakain için ikinci epidural dozu üçte bire (en erken 45. dakika) veya yarıya (90. dakika) indiririm. İnfüzyon gerekirse bupivakain eş değeri olarak 0,2 mg/kg/saati aşmam; levobupivakain veya ropivakain yeğlerim. ${K8('812–813')}</li>
    <li><b>Aditif.</b> Klonidinden ilk 6 ayda kaçınırım. Epinefrini 1/400 000 düzeyinde düşünebilirim. Opioidde solunum depresyonu riskini tartışırım. ${K8(814)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Yan yana iki sagittal omurga çizin: yenidoğanda konus L3–L4, dura S3–S4; erişkinde L1 ve S2. Altına konsantrasyon–zaman eksenleri koyup bupivakain (30 dk) ve bebekte ropivakain (2 saate kadar) doruklarını işaretleyin. ${K8('808, 811')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Bupivakain CYP3A4 eksikliğine karşın nasıl metabolize edilir? ${K8(813)} (2) Yenidoğanda eritrosit, C<sub>maks</sub>’ı ve yarı ömrü nasıl değiştirir? ${K8(811)} (3) Sağdan sola şant lokal anestezik riskini neden artırır? ${K8(812)} (4) Fentanil ve morfine bağlı solunum depresyonu nasıl ayrılır? ${K8(814)} (5) Santral blokta neden ön yükleme yapmazsınız? ${K8(814)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36a-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>K8’e göre doğumda konus L3–L4, dura S3–S4’te; 1 yaş sonunda L1 ve S2’dedir. ${K8(808)}</li>
    <li>İnce miyelin: dilüe ilaç, hızlı başlangıç, kısa süre. Akışkan yağ: 6–7 yaşa kadar iyi kaudal yayılım, 1,25 mL/kg’a varan epidural hacim. ${K8('809–810')}</li>
    <li>AGP doğumda 0,2–0,3 g/L’dir ve 1 yaşından önce erişkin düzeyine gelmez; serbest ilaç artar, aminoamid dozu azaltılır. ${K8(811)}</li>
    <li>T<sub>maks</sub>: bupivakain yaklaşık 30 dakika; bebekte ropivakain 2 saate kadar. ${K8(811)}</li>
    <li>Bebekte infüzyon 4 ay altında en çok 0,2, üstünde en çok 0,25 mg/kg/saat bupivakain eş değeridir. ${K8(812)}</li>
    <li>Bupivakaini bebekte CYP3A7 metabolize eder; ropivakain ve levobupivakain için gereken CYP1A2 üçüncü yaştan önce tam işlevsel değildir. ${K8(813)}</li>
    <li>Erişkin gönüllülerde serbest eşik bupivakainde 0,3, levobupivakain ve ropivakainde 0,6 µg/mL’dir. ${K8(814)}</li>
    <li>Klonidinden ilk 6 ayda kaçınılır. Postkonsepsiyonel yaşı 60 haftadan küçük eski prematürede herni onarımı rejyonal anestezi için düşünülecek bir endikasyondur. ${K8('814–815')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="36a"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/35b">← Acil ekokardiyografi (Rescue Echo), perioperatif FoCUS ve sıvı yanıtlılığı</a>
    <a href="#/dersler/klinik/36b">Sonraki: Pediatrik rejyonal güvenlik, kontrendikasyonlar, LAST, ekipman/maksimum dozlar ve ultrason ilkeleri →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler: onermeler.map(([t, d, n]) => ({ t, d, n })) };
  }

  VERI.sorular['kl36a-1'] = soru(1, 'İnfantta rejyonal anesteziyi etkileyen anatomik ve gelişimsel özellikler hakkında aşağıdakilerden hangileri doğrudur?', 'K8 C2 B76 · Anatomi ve gelişim', [
    ['K8’e göre miadında yenidoğanda konus medullaris L1 düzeyinde sonlanır.', false, 'Yanlış. Doğumda L3 veya L4’tedir; L1 erişkin düzeyidir ve ilk yaşın sonunda ulaşılır [[K8 C2 s. 808]].'],
    ['Bebekte Tuffier çizgisi omurgayı L5 hizasında veya daha aşağıda keser.', true, 'Doğru. İliak kristalar geç kemikleşip büyür; çizgi L4–L5 yerine L5–S1 aralığından geçer [[K8 C2 s. 810]].'],
    ['Miyelinizasyon ilk yaşın sonunda tamamlanır.', false, 'Yanlış. Fetal dönemde başlar, 12 yaşından önce tamamlanmaz [[K8 C2 s. 809]].'],
    ['Santral blok öncesinde çocuklara salinle ön yükleme yapılması önerilir.', false, 'Yanlış. En az 8 yaşa kadar hemodinamik etki neredeyse yoktur; çocukta salinle ön yükleme önerilmez [[K8 C2 s. 814]].'],
    ['Sakral hiatusun belirlenmesi 6–8 yaştan sonra zorlaşır.', true, 'Doğru. Hiatus yaşla göreli olarak küçülür, kaudal başarısızlığı artar [[K8 C2 s. 810]].']
  ]);

  VERI.sorular['kl36a-2'] = soru(2, 'Yenidoğan ve infantta lokal anestezik farmakokinetiği hakkında aşağıdakilerden hangileri doğrudur?', 'K8 C2 B76 · Farmakokinetik', [
    ['α₁-asit glikoproteinin plazma konsantrasyonu doğumda yaklaşık 0,2–0,3 g/L’dir.', true, 'Doğru. Erişkin düzeyi 0,7–1,0 g/L’dir ve 1 yaşından önce ulaşılmaz [[K8 C2 s. 811]].'],
    ['Yenidoğanda ilacın eritrositlerde tutulması tek dozdan sonra doruk konsantrasyonu yükseltir.', false, 'Yanlış. Tutulma doruğu düşürür; sekonder salınım ise yarı ömrü uzatır [[K8 C2 s. 811]].'],
    ['Bebekte kaudal ropivakainin doruk plazma konsantrasyonuna ulaşması 2 saate kadar uzayabilir.', true, 'Doğru. Ropivakain istisnadır; bupivakainde süre yaştan bağımsız yaklaşık 30 dakikadır [[K8 C2 s. 811]].'],
    ['Fetal CYP3A7, bebekte bupivakain metabolizmasında CYP3A4 eksikliğini büyük ölçüde karşılar.', true, 'Doğru. CYP3A7 çok aktiftir ve bupivakaini neredeyse CYP3A4 kadar etkili metabolize eder [[K8 C2 s. 813]].'],
    ['Dört aydan küçük bebekte epidural bupivakain infüzyonu 0,4 mg/kg/saate kadar artırılabilir.', false, 'Yanlış. Bu yaşta üst sınır 0,2 mg/kg/saattir ve bu hızda bile toksisite gelişebilir [[K8 C2 s. 812]].']
  ]);

  VERI.sorular['kl36a-3'] = soru(3, 'Çocuklarda rejyonal anestezide aditifler, toksisite ve endikasyonlar hakkında aşağıdakilerden hangileri doğrudur?', 'K8 C2 B76 · Aditif, toksisite, endikasyon', [
    ['Klonidin, uygun dozda verildiğinde 3 aylık bebekte kaudal blok için önerilen bir aditiftir.', false, 'Yanlış. Yenidoğanda klirensi yetişkinin yaklaşık üçte biridir, küçük bebekte solunum depresyonu bildirilmiştir; ilk 6 ayda kaçınılmalıdır [[K8 C2 s. 814]].'],
    ['K8 Tablo 76.4’e göre epidural morfin için önerilen doz 30 µg/kg, maksimum doz 50 µg/kg’dır.', true, 'Doğru. İntratekal karşılıkları 10 ve 20 µg/kg’dır [[K8 C2 s. 814]].'],
    ['Bağlanmamış bupivakain için tanımlanan toksisite eşiği levobupivakain eşiğinden düşüktür.', true, 'Doğru. Erişkin gönüllülerde serbest eşik bupivakainde 0,3, levobupivakain ve ropivakainde 0,6 µg/mL’dir [[K8 C2 s. 814]].'],
    ['Sağdan sola şantı olan çocukta küçük lokal anestezik dozuyla bile sistemik toksisite gelişebilir.', true, 'Doğru. Pulmoner dolaşım baypas edilince arteriyel konsantrasyon önemli ölçüde artar [[K8 C2 s. 812]].'],
    ['Epinefrinli lokal anestezikle yapılan penil bloğa bağlı vasküler yetmezlikte sürekli epidural blokaj etkili bulunmuştur.', true, 'Doğru. Kawasaki hastalığı, kazara intraarteriyel enjeksiyon ve şiddetli donma da aynı endikasyon grubundadır [[K8 C2 s. 816]].']
  ]);
})();
