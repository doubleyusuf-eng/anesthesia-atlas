VERI.sorular = VERI.sorular || {};
VERI.sorular['kl34c-1'] = {
  no: 1, kok: 'Pıhtılaşma testlerinin yorumu', kagit: 'Paper B · Klinik anestezi', kaynak: 'K8 C1 · B50',
  onermeler: [
    { t: 'Normal plazmayla PT’nin düzelmesi inhibitörü destekler.', d: false, n: 'Düzelme faktör eksikliğini destekler. [[K8 C1 s. 1630]]' },
    { t: 'Hipotermi ACT’yi yalancı yüksek gösterebilir.', d: true, n: 'Hipotermi ve hemodilüsyon süreyi uzatabilir. [[K8 C1 s. 1631]]' },
    { t: 'Trombosit işlev kusuru MA’yı azaltabilir.', d: true, n: 'MA kuvveti yansıtır ve trombosit niteliğinden etkilenir. [[K8 C1 s. 1632]]' },
    { t: 'Şekil 50.5’te düşük fibrinojenli örneğin K süresi normalden kısadır.', d: false, n: 'K değeri 1,9 dk’dan 9,1 dk’ya çıkar. [[K8 C1 s. 1633]]' },
    { t: 'Multiplate ışık geçişini ölçer.', d: false, n: 'Elektrotlara yapışmayla artan empedansı ölçer. [[K8 C1 s. 1632]]' },
  ],
};
VERI.sorular['kl34c-2'] = {
  no: 2, kok: 'Antifibrinolitikler ve replasman', kagit: 'Paper B · Klinik anestezi', kaynak: 'K8 C1 · B50',
  onermeler: [
    { t: 'TXA plazminojenin fibrine tutunmasını sınırlar.', d: true, n: 'Lizin analogları plazminojene yarışmalı bağlanır. [[K8 C1 s. 1638]]' },
    { t: 'CRASH-2’de 3 sa sonrasındaki alt grupta kanamaya bağlı ölüm azalmıştır.', d: false, n: 'Geç grupta RR 1,44’tür. [[K8 C1 s. 1638]]' },
    { t: 'Yüksek doz TXA ile kalp cerrahisinde nöbet ilişkisi bildirilmiştir.', d: true, n: 'Merkezi GABA-A reseptörü aracılı inhibisyonun engellenmesi olası açıklamadır. [[K8 C1 s. 1638]]' },
    { t: 'FEIBA aktive faktör VII içerir.', d: true, n: 'FEIBA, aktive VII içeren bir protrombin kompleks konsantresidir. [[K8 C1 s. 1639]]' },
    { t: 'Endikasyon dışı rFVIIa ile arteriyel olay artışı bildirilmiştir.', d: true, n: 'Çalışmada oranlar rFVIIa ile %5,5 ve plaseboyla %3,2’dir. [[K8 C1 s. 1638]]' },
  ],
};
VERI.sorular['kl34c-3'] = {
  no: 3, kok: 'Antikoagülan etkisinin geri döndürülmesi', kagit: 'Paper B · Klinik anestezi', kaynak: 'K8 C1 · B50',
  onermeler: [
    { t: 'Protamin fondaparinuksu tamamen nötralize eder.', d: false, n: 'Beş sakkarit protamin etkisi için yetersizdir. [[K8 C1 s. 1636]]' },
    { t: 'VKA etkisini düzeltirken PCC’ye K vitamini eklenmesi yanıtı uzatır.', d: true, n: 'Verilen faktörler varfarinden daha kısa ömürlüdür. [[K8 C1 s. 1641]]' },
    { t: 'Trombin zamanı dabigatran miktarını güvenilir biçimde verir.', d: false, n: 'Varlığına duyarlıdır, miktarı belirlemez. [[K8 C1 s. 1637]]' },
    { t: 'İdarucizumab dabigatran etkisini dakikalar içinde geri çevirebilir.', d: true, n: 'Dabigatranı yüksek afiniteyle bağlar. [[K8 C1 s. 1641]]' },
    { t: 'Miller’in andeksanet endikasyonu edoksabanı kapsamaz.', d: true, n: 'Kitap apiksaban ve rivaroksabanla akut kanamayı sayar. [[K8 C1 s. 1641]]' },
  ],
};
SAYFALAR['dersler/klinik/34c'] = {
  grup: 'dersler',
  eyebrow: 'Klinik · Bölüm 34 · Ders 34c · Miller ek',
  baslik: 'Viskoelastik koagülasyon testleri (TEG/ROTEM algoritması), TXA, faktör konsantreleri (4F-PCC, rFVIIa) ve acil antikoagülan geri döndürme',
  lede: 'Kanayan hastada pıhtının başlangıcını, dayanıklılığını ve yıkımını aynı izde değerlendirebilirsiniz. [[K8 C1 s. 1632]] Acil geri döndürmede test ve tedavi hastanın aldığı ilaca göre değişir. [[K8 C1 s. 1641]]',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste"><button type="button" data-scroll="kl34c-lab"><span>01</span>Plazma testleri</button>
<button type="button" data-scroll="kl34c-act"><span>02</span>ACT ve protamin</button>
<button type="button" data-scroll="kl34c-cihaz"><span>03</span>TEG düzeneği</button>
<button type="button" data-scroll="kl34c-iz"><span>04</span>TEG ve ROTEM</button>
<button type="button" data-scroll="kl34c-trombosit"><span>05</span>Trombosit ölçümü</button>
<button type="button" data-scroll="kl34c-anti"><span>06</span>Antitrombositler</button>
<button type="button" data-scroll="kl34c-hep"><span>07</span>Antikoagülanlar</button>
<button type="button" data-scroll="kl34c-lizis"><span>08</span>Tromboliz</button>
<button type="button" data-scroll="kl34c-txa"><span>09</span>TXA</button>
<button type="button" data-scroll="kl34c-faktor"><span>10</span>Faktör replasmanı</button>
<button type="button" data-scroll="kl34c-kopru"><span>11</span>Köprüleme</button>
<button type="button" data-scroll="kl34c-nor"><span>12</span>Nöraksiyel süreler</button>
<button type="button" data-scroll="kl34c-acil"><span>13</span>Acil geri döndürme</button>
<button type="button" data-scroll="kl34c-p1"><span>14</span>Part I</button>
<button type="button" data-scroll="kl34c-p2"><span>15</span>Part II</button>
<button type="button" data-scroll="kl34c-ozet"><span>16</span>Özet</button></nav>
<section class="wrap blk ders-sec" id="kl34c-lab">
<h2>Uzamış pıhtılaşma süresi ne anlatır?</h2>
<p class="intro">Protrombin zamanı (PT) uzadığında normal plazma eklemek, faktör eksikliği ile inhibitörü ayırmaya yardım eder. [[K8 C1 s. 1630]]</p>
<div class="viz"><div class="viz-head"><h3>Karıştırma testi · Eksik faktör mü, inhibitör mü?</h3></div>
<div data-viz="kl34c_lab"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Şematik gösterim · [[K8 C1 s. 1630]]</p></div>
<h3>PT ve uluslararası normalleştirilmiş oran (INR)</h3>
<p>Laboratuvar, hasta plazmasına doku faktörü (tromboplastin) ve kalsiyum ekler, pıhtı oluşana kadar geçen süreyi sn cinsinden ölçer. [[K8 C1 s. 1630]] Test fibrinojen ile II, V, VII ve X eksikliklerine duyarlıdır. [[K8 C1 s. 1630]] II, VII ve X sentezi K vitaminine bağımlı olduğundan PT ile varfarin gibi K vitamini antagonistleri (VKA) izlenir. [[K8 C1 s. 1630]]</p>
<p>Hayvansal veya rekombinan tromboplastinler VII’yi farklı etkinlikte bağlar ve pıhtılaşmayı farklı hızlarda başlatır. [[K8 C1 s. 1630]] Laboratuvarlar arası farkı azaltmak için her ayraç uluslararası rekombinan standarda göre sınanır ve uluslararası duyarlılık indeksi (ISI) alır. [[K8 C1 s. 1630]]</p>
<div class="note plain"><b>INR = (hasta PT / standart PT)<sup>ISI</sup></b> ifadesindeki standart PT, aynı laboratuvardaki birden çok normal örneğin geometrik ortalamasıdır. [[K8 C1 s. 1630]]</div>
<p>PT, VII ve X azalmasına fibrinojen, II ve V azalmasından daha duyarlıdır. [[K8 C1 s. 1630]] Yine de ayraca göre faktörlerde %40–50 azalma bile süreyi uzatmayabilir. [[K8 C1 s. 1630]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Karıştırma sonrası</th><th scope="col">Uzamış PT’nin yorumu</th></tr></thead><tbody>
<tr><td data-ad="Karıştırma sonrası">Süre normale döner</td><td data-ad="Uzamış PT’nin yorumu">Normal donör plazması hastada eksik olan faktörü sağlar. [[K8 C1 s. 1630]]</td></tr>
<tr><td data-ad="Karıştırma sonrası">Uzama sürer</td><td data-ad="Uzamış PT’nin yorumu">Antifosfolipit antikoru veya fibrin yıkım ürünleri gibi bir inhibitör düşünülür. [[K8 C1 s. 1630]]</td></tr>
</tbody></table>
<h3>Aktive parsiyel tromboplastin zamanı (aPTT)</h3>
<p>Fosfolipit, kalsiyum ve temas aktivatörü (selit, kaolin, silika veya ellajik asit) eklenmiş plazmada pıhtıya kadar geçen süre intrensek ve ortak yolları yansıtır. [[K8 C1 s. 1630]] VIII ve IX eksikliğine özellikle duyarlıdır. [[K8 C1 s. 1630]]</p>
<p>Çoğu kez %30–40 azalma saptanır, ancak bazı ayraçlarla faktör düzeyi %15’in altına inene kadar süre uzamayabilir. [[K8 C1 s. 1630]] INR benzeri bir standart yoktur, merkezler kendi referanslarını belirler ve sonuçlar doğrudan karşılaştırılamaz. [[K8 C1 s. 1630]]</p>
<h3>Heparin alan hastada hangi test?</h3>
<p>Kardiyak ve damar cerrahisinde aynı doza yanıt yaş, ağırlık, damar içi hacim, antitrombin (AT), heparin kofaktörü II, trombosit faktörü 4 (PF4) ve diğer bağlayıcı proteinlerle değişir. [[K8 C1 s. 1630]] Lupus antikoagülanı veya faktör inhibitörü nedeniyle başlangıç aPTT’si uzunsa anti-Xa aktivitesi ya da heparin düzeyi değerlendirilir. [[K8 C1 s. 1630]]</p>
<p>Anti-Xa testinde plazmaya Xa ve parçalandığında renk veren yapay substrat eklenir. [[K8 C1 s. 1630]] Heparin aracılı AT etkisini ölçen bu işlevsel test, aPTT’yi bozan faktör eksikliklerinden, inhibitörlerden ve lupus antikoagülanından etkilenmez. [[K8 C1 s. 1630]] Düşük molekül ağırlıklı heparin (DMAH), fondaparinuks ve Xa inhibitörleri de değerlendirilebilir. [[K8 C1 s. 1630]]</p>
<p>Anti-Xa yeterince standartlaşmamıştır, sonuç yöntem ve hasta grubuna bağlıdır. [[K8 C1 s. 1630]] Hastanede heparin alanlarda iki test belirgin ayrışabilir. [[K8 C1 s. 1630]] Üstünlük kanıtı sınırlı olduğundan heparin etkisi için anti-Xa, genel koagülasyon için aPTT birlikte yararlı olabilir. [[K8 C1 s. 1630]]</p>
<details class="kl34c-okuma"><summary>PT ile aPTT aynı ölçü birimini kullanıyorsa neden birlikte yorumlanır?</summary>
<p>Her iki tüpte de ölçülen sonuç pıhtının oluşmasına kadar geçen süredir. [[K8 C1 s. 1630]] Farkı başlatıcıda arayın. [[K8 C1 s. 1630]] PT’de doku faktörü üzerinden VII ile başlayan yanıt, aPTT’de ise temasla başlayan intrensek yol değerlendirilir. [[K8 C1 s. 1630]]</p>
<p>VII düzeyindeki azalmaya görece duyarlı bir PT sonucundan VIII ve IX hakkında aynı duyarlılık beklenemez. [[K8 C1 s. 1630]] Tersine, VIII ve IX azaldığında özellikle duyarlı olan test aPTT’dir. [[K8 C1 s. 1630]] İki testin de duyarlılığı kullanılan ayraçla değişir. [[K8 C1 s. 1630]]</p>
<p>Varfarin alan hastanın farklı laboratuvarlarda ölçülen PT sonuçlarını karşılaştırmak için neden yalnızca saniyeye bakılmaz? [[K8 C1 s. 1630]] Tromboplastinin VII’yi bağlama gücündeki farkı hesaba katmak gerekir. [[K8 C1 s. 1630]] INR hesabında hasta PT’sinin yerel normal PT’ye oranı ve ayraca özgü ISI bu yüzden birlikte kullanılır. [[K8 C1 s. 1630]]</p>
<p>Başlangıç aPTT’si zaten uzun olan hastada ikinci bir sorun ortaya çıkar. [[K8 C1 s. 1630]] Heparinden önce var olan inhibitör, ilacın etkisi izlenirken de pıhtılaşma süresini değiştirebilir. [[K8 C1 s. 1630]] Anti-Xa’nın yararı, heparine bağlı işlevsel etkiyi bu karışıklıktan ayırabilmesidir. [[K8 C1 s. 1630]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-act">
<h2>Heparin miktarı ile etkisi nasıl ayrılır?</h2>
<p class="intro">Hasta başında işlevsel pıhtılaşma, heparin konsantrasyonu, pıhtının viskoelastik özellikleri ve trombosit işlevi ayrı ayrı incelenebilir. [[K8 C1 s. 1631]] Böylece kan bileşeni ve hemostatik ilaç yanıtını laboratuvar gecikmesi olmadan izlemek mümkün olabilir. [[K8 C1 s. 1631]]</p>
<div class="viz"><div class="viz-head"><h3>Aktive pıhtılaşma zamanı · Sensör ne zaman durur?</h3></div>
<div data-viz="kl34c_act"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Şematik gösterim · [[K8 C1 s. 1631]]</p></div>
<p>Hattersley’nin 1966’da Lee–White tam kan yönteminden geliştirdiği aktive pıhtılaşma zamanı (ACT), selit (diyatom toprağı) veya kaolinle temas aktivasyonunu hızlandırır. [[K8 C1 s. 1631]] Cihaz pıhtıyı otomatik algılar. [[K8 C1 s. 1631]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Sistem</th><th scope="col">Süreyi sonlandıran olay</th></tr></thead><tbody>
<tr><td data-ad="Sistem">Hemochron Response</td><td data-ad="Süreyi sonlandıran olay">İçinde küçük mıknatıs bulunan cam tüp 37 °C’de yavaş döner. [[K8 C1 s. 1631]] Fibrin mıknatısı yakalayıp yakınlık sensöründen uzaklaştırınca alarm çalar. [[K8 C1 s. 1631]]</td></tr>
<tr><td data-ad="Sistem">Hepcon HMS Plus</td><td data-ad="Süreyi sonlandıran olay">Kan ve aktivatör içinde sürekli kaldırılıp indirilen çekülün inişi pıhtıyla yavaşlar. [[K8 C1 s. 1631]] Optik sensör alarmı tetikler. [[K8 C1 s. 1631]]</td></tr>
<tr><td data-ad="Sistem">i-STAT</td><td data-ad="Süreyi sonlandıran olay">Elektrokimyasal ACT’de tek ölçüm yeterince hassas olabilir. [[K8 C1 s. 1631]] Geleneksel ölçümde tekrar kesinliği artırır. [[K8 C1 s. 1631]]</td></tr>
</tbody></table>
<p>Normal ACT kitapta 107 ± 13 sn olarak verilir. [[K8 C1 s. 1631]] İntrensek ve ortak yolu ölçen testi heparin ve diğer antikoagülanlar uzatır. [[K8 C1 s. 1631]] Kitap trombosit işlev kusuru ve trombositopeninin ACT’yi etkilemediğini belirtir. [[K8 C1 s. 1631]]</p>
<p>Basit ve ucuz olan ACT yüksek heparin konsantrasyonunda doğrusal yanıt verir, ancak 600 sn üzeri bu aralığı aşar. [[K8 C1 s. 1631]] Düşük konsantrasyonda duyarlılık ve genel olarak tekrarlanabilirlik zayıftır. [[K8 C1 s. 1631]] Hemodilüsyon veya hipotermi yalancı yüksek sonuç verebilir. [[K8 C1 s. 1631]]</p>
<div class="viz"><div class="viz-head"><h3>Protamin titrasyonu · Önce hangi örnek pıhtılaşır?</h3></div>
<div data-viz="kl34c_titre"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Şematik gösterim · [[K8 C1 s. 1631]]</p></div>
<p>Güçlü bazik, polikatyonik protaminin 1 mg’ı yaklaşık 100 üniteye karşılık gelen 1 mg heparini inhibe eder. [[K8 C1 s. 1631]] Bu oran hasta başında en sık kullanılan heparin konsantrasyonu yönteminin temelidir. [[K8 C1 s. 1631]]</p>
<p>Aynı kandan alınan örneklere giderek daha fazla protamin eklenir. [[K8 C1 s. 1631]] Heparin miktarı aşılana dek pıhtılaşma süresi kısalır ve miktarların en yakın olduğu tüp önce pıhtılaşır. [[K8 C1 s. 1631]] Hepcon bu karşılaştırmayı otomatik yapabilir. [[K8 C1 s. 1631]]</p>
<p>Hastanın titrasyon eğrisi ameliyat boyunca sabitse hedef konsantrasyon için heparin veya geri döndürme için protamin gereksinimi hesaplanabilir. [[K8 C1 s. 1631]] Yöntem düşük konsantrasyona duyarlıdır, hipotermi ve hemodilüsyondan etkilenmez. [[K8 C1 s. 1631]] Homozigot AT kusurunda yeterli heparin düzeyi, yetersiz antikoagülan yanıtı gizleyebilir. [[K8 C1 s. 1631]]</p>
<details class="kl34c-okuma"><summary>ACT uzunken heparin konsantrasyonu neden ayrıca ölçülebilir?</summary>
<p>ACT pıhtının saptandığı ana kadar geçen süreyi verir. [[K8 C1 s. 1631]] Örneğin Hemochron’da sonlanma noktası mıknatısın fibrine takılmasıdır. [[K8 C1 s. 1631]] Aynı örnekte protamin titrasyonu ise heparini en iyi dengeleyen protamin miktarını arar. [[K8 C1 s. 1631]]</p>
<p>Hipotermi veya hemodilüsyonda ACT yüksek çıkabilirken protamin titrasyonuyla ölçülen konsantrasyon bu iki etkenden bağımsızdır. [[K8 C1 s. 1631]] Düşük heparin konsantrasyonlarında da titrasyonun duyarlılığı korunur. [[K8 C1 s. 1631]] Bu, özellikle ACT’nin en az duyarlı olduğu aralıkta iki yöntemi ayırır. [[K8 C1 s. 1631]]</p>
<p>Ters yönde bir uyuşmazlık da mümkündür. [[K8 C1 s. 1631]] Heparin kanda bulunmasına karşın hastanın AT işlevi doğuştan ciddi biçimde bozuk olabilir. [[K8 C1 s. 1631]] Titrasyonla ölçülen miktar tek başına beklenen antikoagülasyonun gerçekleştiğini doğrulayamaz. [[K8 C1 s. 1631]]</p>
<p>Bu ayrım kardiyopulmoner baypas (KPB) sırasında yetersiz heparin yanıtını değerlendirirken önem kazanır. [[K8 C1 s. 1636]] Direncin nedeni AT eksikliğiyse eksik olanı yerine koymak yanıtı düzeltebilir, yalnız heparin dozunu artırmak çoğu zaman yeterli olmaz. [[K8 C1 s. 1636]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-cihaz">
<h2>Kan örneğinden elektrik sinyaline</h2>
<p class="intro">İlk fibrin ipliğinden pıhtı retraksiyonu ve fibrinolize kadar mekanik değişimler aynı kayıtta izlenebilir. [[K8 C1 s. 1631]]</p>
<div class="viz"><div class="viz-head"><h3>TEG 5000 · Hareketi küvetten kaydediciye izleyin</h3></div>
<div data-viz="kl34c_cihaz"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Şematik gösterim · [[K8 C1 s. 1631–1632]]</p></div>
<p>1940’larda geliştirilen yöntemde Hartert’in 1948 tarihli tromboelastografından modern TEG ve rotasyonel tromboelastometri (ROTEM) doğdu. [[K8 C1 s. 1631]] TEG 5000’de tek kullanımlık küvete 0,35 mL kan konur. [[K8 C1 s. 1631]] Küvet 37 °C’de yaklaşık 5° döner. [[K8 C1 s. 1631]]</p>
<p>Kaolin veya selit pıhtılaşmayı başlatır. [[K8 C1 s. 1631]] Fibrin ve trombositler kana batırılmış pistonu kavradıkça küvetin hareketi torsiyon teli üzerinden elektronik kaydediciye ulaşır. [[K8 C1 s. 1631]]</p>
<p>ROTEM farklı aktivatörlerle tam kandaki viskoelastik değişimi ölçer. [[K8 C1 s. 1632]] Sonoclot ise 0,4 mL kana yüksek frekansta titreşen bir prob daldırır. [[K8 C1 s. 1632]] Pıhtı geliştikçe harekete direnç artar ve karakteristik bir elektriksel iz oluşur. [[K8 C1 s. 1632]] Bu iz ACT hesabına, pıhtı gücü ve fibrinoliz değerlendirmesine olanak verir. [[K8 C1 s. 1632]]</p>
<details class="kl34c-okuma"><summary>Üç cihazın mekanik sinyalini karşılaştırın</summary>
<p>Resimde yukarıdan aşağıya önce elektronik kaydediciyi, ardından ince teli ve telin ucundaki pistonu bulun. [[K8 C1 s. 1631]] Şimdi ters yönde izleyin. [[K8 C1 s. 1631]] Ölçümü başlatan mekanik hareket küvetten gelir, piston ve tel bu hareketi kaydediciye taşır. [[K8 C1 s. 1631]]</p>
<p>Küvetin dönmesi ile bu hareketin kaydedilmesi arasındaki bağlantıyı kan örneği kurar. [[K8 C1 s. 1631]] Başlangıçta piston yalnızca kana batmıştır. [[K8 C1 s. 1631]] Gelişen fibrin ve trombosit tıkacı pistonu yakaladığında küvet hareketini tele aktarabilir. [[K8 C1 s. 1631]]</p>
<p>Sonoclot’ta aynı soruyu prob üzerinden sorun. [[K8 C1 s. 1632]] Burada titreşim zaten vardır ve pıhtının gelişmesi probun hareketini giderek zorlaştırır. [[K8 C1 s. 1632]] Cihazın çizdiği elektriksel iz, örneğin bu harekete karşı gösterdiği dirençteki değişimi anlatır. [[K8 C1 s. 1632]]</p>
<p>ROTEM’de aktivatör seçimi farklıdır. [[K8 C1 s. 1632]] Dolayısıyla yöntemleri karşılaştırırken ortak fizyolojik evreyi bulun, süreyi, açıyı ve milimetreyle ifade edilen sertliği birbirinden ayırın. [[K8 C1 s. 1632]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-iz">
<h2>Pıhtı geç mi başlıyor, zayıf mı kalıyor, erken mi çözülüyor?</h2>
<p class="intro">Kaolinle etkinleştirilmiş üç TEG 5000 örneğinde ilk ayrılmaya, en geniş açıklığa ve ardından izin daralıp daralmadığına bakın. [[K8 C1 s. 1633]]</p>
<div class="viz"><div class="viz-head"><h3>Şekil 50.5 · Üç kaydı aynı ölçekte karşılaştırın</h3></div>
<div data-viz="kl34c_iz"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Eğriler şematiktir. α açısı ayrı gösterilir. Ölçümler örnek kayıtlara aittir. [[K8 C1 s. 1633]]</p></div>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">TEG ölçümü</th><th scope="col">Referans</th><th scope="col">Normal</th><th scope="col">Hipofibrinojenemi</th><th scope="col">Hiperfibrinoliz</th></tr></thead><tbody>
<tr><td data-ad="TEG ölçümü">SP (dk)</td><td data-ad="Referans">—</td><td data-ad="Normal">5,3</td><td data-ad="Hipofibrinojenemi">8,3</td><td data-ad="Hiperfibrinoliz">4,4 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="TEG ölçümü">R (dk)</td><td data-ad="Referans">5–10</td><td data-ad="Normal">5,8</td><td data-ad="Hipofibrinojenemi">9,2</td><td data-ad="Hiperfibrinoliz">5,9 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="TEG ölçümü">K (dk)</td><td data-ad="Referans">1–3</td><td data-ad="Normal">1,9</td><td data-ad="Hipofibrinojenemi">9,1</td><td data-ad="Hiperfibrinoliz">Ölçülemedi [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="TEG ölçümü">α (°)</td><td data-ad="Referans">53–72</td><td data-ad="Normal">65,2</td><td data-ad="Hipofibrinojenemi">31,1</td><td data-ad="Hiperfibrinoliz">24,4 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="TEG ölçümü">MA (mm)</td><td data-ad="Referans">50–70</td><td data-ad="Normal">55,9</td><td data-ad="Hipofibrinojenemi">30,9</td><td data-ad="Hiperfibrinoliz">7,7 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="TEG ölçümü">G (K d/sc)</td><td data-ad="Referans">4,5–11,0</td><td data-ad="Normal">6,3</td><td data-ad="Hipofibrinojenemi">2,2</td><td data-ad="Hiperfibrinoliz">0,4 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="TEG ölçümü">EPL (%)</td><td data-ad="Referans">0–15</td><td data-ad="Normal">0</td><td data-ad="Hipofibrinojenemi">0</td><td data-ad="Hiperfibrinoliz">89,4 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="TEG ölçümü">LY30 (%)</td><td data-ad="Referans">0–8</td><td data-ad="Normal">0</td><td data-ad="Hipofibrinojenemi">0</td><td data-ad="Hiperfibrinoliz">89,4 [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="TEG ölçümü">CI</td><td data-ad="Referans">−3–3</td><td data-ad="Normal">−0,5</td><td data-ad="Hipofibrinojenemi">−11,1</td><td data-ad="Hiperfibrinoliz">— [[K8 C1 s. 1633]]</td></tr>
<tr><td data-ad="TEG ölçümü">A (mm)</td><td data-ad="Referans">—</td><td data-ad="Normal">56,5</td><td data-ad="Hipofibrinojenemi">33,3</td><td data-ad="Hiperfibrinoliz">0,4 [[K8 C1 s. 1633]]</td></tr>
</tbody></table>
<div class="viz"><div class="viz-head"><h3>İzden karara · Hangi bulgu hangi soruyu doğurur?</h3></div>
<div data-viz="kl34c_yorum"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Şematik gösterim · [[K8 C1 s. 1631–1633]] [[K8 C1 s. 1636]] [[K8 C1 s. 1638–1639]]</p></div>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Evre</th><th scope="col">TEG ve ROTEM’de okuma</th></tr></thead><tbody>
<tr><td data-ad="Evre">Başlangıç</td><td data-ad="TEG ve ROTEM’de okuma">TEG reaksiyon süresi R ilk pıhtıya kadar geçen zamandır. [[K8 C1 s. 1631]] Uzaması bir veya daha fazla faktörün eksikliğine ya da heparin gibi bir inhibitöre bağlı olabilir. [[K8 C1 s. 1632]] ROTEM’de pıhtılaşma zamanı (CT) sn ile verilir. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Evre">Büyüme</td><td data-ad="TEG ve ROTEM’de okuma">TEG’de K ve α açısı pıhtının gelişme hızını yansıtır. [[K8 C1 s. 1632]] Faktör eksikliği veya heparin gelişmeyi yavaşlatabilir. [[K8 C1 s. 1632]] ROTEM’de saniyeyle ölçülen pıhtı oluşum süresi (CFT) ile dereceyle ölçülen α açısı bu evreyi tarif eder. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Evre">Dayanıklılık</td><td data-ad="TEG ve ROTEM’de okuma">TEG maksimum amplitüdü (MA) pıhtı kuvvetini gösterir. [[K8 C1 s. 1632]] Düşük fibrinojen, trombosit sayısında veya işlevinde azalma MA’yı düşürebilir. [[K8 C1 s. 1632]] ROTEM’de maksimum pıhtı sertliği (MCF) mm ile ölçülür. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Evre">Yıkım</td><td data-ad="TEG ve ROTEM’de okuma">ROTEM’de lizis zamanı (LT) sn ile ifade edilir. [[K8 C1 s. 1632]] TEG örneğinde hiperfibrinolizle LY30 %89,4’e çıkarken normal kayıtta %0’dır. [[K8 C1 s. 1633]]</td></tr>
</tbody></table>
<p>Aktivatörler değiştirilerek fibrin ile trombositin kuvvete katkısı ayrıştırılabilir. [[K8 C1 s. 1632]] TEG sonuçları standart laboratuvar testlerine bire bir çevrilemez. [[K8 C1 s. 1631]]</p>
<p>Karaciğer nakli veya kalp cerrahisinde aşırı fibrinoliz gerçek zamanlı görülebilir. [[K8 C1 s. 1632]] İz, cerrahi kanamayla koagülopatiyi ayırmaya yardım eder ve tanı algoritmasına katıldığında iki yöntem de transfüzyon gereksinimini azaltabilir. [[K8 C1 s. 1632]]</p>
<p>Anormal örüntülerin özgül olmaması ve nitel yorum güçlüğü kullanımı sınırlar. [[K8 C1 s. 1632]] Otomasyon yorumu kolaylaştırır ve tekrarlanabilirliği artırır. [[K8 C1 s. 1632]]</p>
<div class="note plain"><b>Karar sınırı</b> · Hipofibrinojenemide bazı merkezler viskoelastik ölçüme göre fibrinojen konsantresi kullanır. [[K8 C1 s. 1639]] UFH etkisi doğrulanırsa protamin bu etkiyi geri çevirebilir. [[K8 C1 s. 1636]] Fibrinoliz baskılanacaksa traneksamik asidin hedefi plazminojendir. [[K8 C1 s. 1638]] Şekil 50.5’teki sayılar örnek kayıtlardır. [[K8 C1 s. 1633]]</div>
<details class="kl34c-okuma"><summary>Üç kaydı adlarını gizleyerek nasıl ayırırsınız?</summary>
<p>Önce yalnız R satırını okuyun. [[K8 C1 s. 1633]] Üç kayıtta da değer 5–10 dk aralığındadır. [[K8 C1 s. 1633]] Normal örnekteki 5,8 dk ile hiperfibrinolizdeki 5,9 dk neredeyse aynıdır. [[K8 C1 s. 1633]] Bu ikisi arasındaki belirgin fark, ilk pıhtı oluştuktan sonra ortaya çıkar. [[K8 C1 s. 1633]]</p>
<p>Normal örnekte K 1,9 dk ile referans içindedir. [[K8 C1 s. 1633]] Hipofibrinojenemi örneğinde ise K 9,1 dk’ya çıkarken açı 65,2° yerine 31,1° olur. [[K8 C1 s. 1633]] Çizimde aynı değişimi, üst ve alt sınırın birbirinden daha yavaş uzaklaşması olarak görebilirsiniz. [[K8 C1 s. 1633]]</p>
<p>Ardından en geniş bölgeyi karşılaştırın. [[K8 C1 s. 1633]] Normal kayıtta MA 55,9 mm, düşük fibrinojen örneğinde 30,9 mm’dir. [[K8 C1 s. 1633]] İkinci iz daha dar kalır, ancak ikisinde de LY30 sıfırdır. [[K8 C1 s. 1633]] Düşük maksimum genişlikle hızlı yıkımın aynı bulgu olmadığını bu iki kayıt gösterir. [[K8 C1 s. 1633]]</p>
<p>Son örnekte maksimum açıklık yalnızca 7,7 mm’dir. [[K8 C1 s. 1633]] K için sayısal sonuç yoktur. [[K8 C1 s. 1633]] Cihazın A satırındaki 0,4 mm ve LY30 satırındaki %89,4 birlikte okunduğunda kısa süre görünen açıklığın neden kaybolduğu anlaşılır. [[K8 C1 s. 1633]]</p>
<p>Şimdi sonuçtan olası nedene geri gidin. [[K8 C1 s. 1632]] Yalnız MA’yı bilseydiniz düşük fibrinojen dışında azalmış trombosit sayısı veya bozuk trombosit işlevi de olasıydı. [[K8 C1 s. 1632]] Farklı aktivatörlerle ölçümün klinik değeri bu iki katkıyı ayrı ayrı sınayabilmesidir. [[K8 C1 s. 1632]]</p>
<p>Kalp cerrahisinde veya karaciğer naklinde sürmekte olan kanamanın cerrahi kaynaktan mı, koagülopatiden mi geldiği araştırılabilir. [[K8 C1 s. 1632]] Gerçek zamanlı yıkım bulgusu bu ayrımda yararlıdır. [[K8 C1 s. 1632]] Anormal şeklin birden fazla nedeni olabileceğinden yorumun tanı algoritması içinde yapılması önem taşır. [[K8 C1 s. 1632]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-trombosit">
<h2>Trombosit sayısı işlevi gösterir mi?</h2>
<p class="intro">Otomatik sayım optik veya empedans temellidir. [[K8 C1 s. 1630]] Kesin bir optimum sayı belirlenmemişse de ≥100.000/µL sıklıkla normal hemostazla birliktedir. [[K8 C1 s. 1630]]</p>
<div class="viz"><div class="viz-head"><h3>Agregasyon ve kapanma · Ölçülen sinyal nasıl değişir?</h3></div>
<div data-viz="kl34c_trombosit"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Şematik gösterim · [[K8 C1 s. 1632]]</p></div>
<p>Beklenmedik düşüklükte kan yaymasıyla doğrulama gerekir. [[K8 C1 s. 1630]] Örneğin seyrelmesi veya trombosit kümelenmesi yalancı düşüklüğe yol açabilir. [[K8 C1 s. 1630]]</p>
<p>Kanama zamanı uzun sürer, tekrarlanabilirliği düşüktür ve iz bırakabilir. [[K8 C1 s. 1630–1631]] Cildin sıcaklığı ve kalınlığı, yaş, etnik köken ve ölçüm bölgesi sonucu etkiler. [[K8 C1 s. 1631]] Kanamayı iyi öngörmediğinden ameliyat öncesi taramada önerilmez. [[K8 C1 s. 1631]]</p>
<p>Kalıtsal veya edinilmiş kusur adezyon ve agregasyon reseptörlerinde, granüllerde, hücre içi aktivasyon yollarında ya da fosfolipit zarında olabilir. [[K8 C1 s. 1632]] Standart kalite kontrolü yoksa normal aralığı belirlemek için yerel donör kanı gerekir. [[K8 C1 s. 1632]] Alım, taşıma, saklama ve işlem sırasında trombositler kolayca aktive olabilir veya duyarsızlaşabilir. [[K8 C1 s. 1632]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Yöntem</th><th scope="col">Örnek, sinyal ve yorum</th></tr></thead><tbody>
<tr><td data-ad="Yöntem">Optik agregometri</td><td data-ad="Örnek, sinyal ve yorum">1960’larda geliştirilen altın standartta santrifüjle ayrılmış trombositten zengin plazma 37 °C’de ışık kaynağı ile fotosel arasındadır. [[K8 C1 s. 1632]] Adrenalin, ADP, kolajen veya ristosetinle agregasyon bulanıklığı azaltır ve ışık geçişini artırır. [[K8 C1 s. 1632]] Yanıtların hızı ve genliği belirli kusurları ayırt ettirir. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Yöntem">Tam kan agregometrisi</td><td data-ad="Örnek, sinyal ve yorum">Plazma hazırlığını atlar, eritrosit ve plazma proteinlerinin etkisini içerir. [[K8 C1 s. 1632]] Agonistle trombositler platin elektrotlara yapıştıkça empedans artar. [[K8 C1 s. 1632]] Çok kanallı Multiplate, kusurları ve antitrombosit tedaviyi izler. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Yöntem">Akım sitometrisi</td><td data-ad="Örnek, sinyal ve yorum">Floresan işaretli antikorlarla aktivasyon, yanıt ve yüzey reseptörleri duyarlı biçimde değerlendirilir. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Yöntem">TEG ile trombosit haritalama</td><td data-ad="Örnek, sinyal ve yorum">TEG ve ROTEM’in tek başına duyarlılığı ve özgüllüğü sınırlıdır. [[K8 C1 s. 1632]] Haritalama ilaçla inhibisyonu viskoelastik olarak ölçer ve optik agregometriyle kabul edilebilir uyum gösterir. [[K8 C1 s. 1632]]</td></tr>
<tr><td data-ad="Yöntem">PFA-100</td><td data-ad="Örnek, sinyal ve yorum">Yüksek kesme kuvveti altında ADP veya adrenalinle küçük damar hasarını taklit eder. [[K8 C1 s. 1632]] Tıkacın açıklığı kapatma süresini ölçer. [[K8 C1 s. 1632]] von Willebrand faktörü (vWF) ile ilişkili kusurları ve aspirine bağlı işlev kaybını tanıyabilir. [[K8 C1 s. 1632]] Trombositopeni ve hemodilüsyon sonucu etkiler. [[K8 C1 s. 1632]]</td></tr>
</tbody></table>
<p>Laboratuvar yöntemleri bakım standardı sayılmalarına karşın pahalı ve zaman alıcıdır. [[K8 C1 s. 1632]] Primer hemostaz değerlendirmesinde kanama zamanının yerini alan PFA-100 standart taramaya katıldığında tanı ve sınıflandırmayı hızlandırabilir. [[K8 C1 s. 1632]]</p>
<p>Aynı örneği farklı cihazlar ağır kusurdan normal işleve kadar farklı sınıflayabilir. [[K8 C1 s. 1632]] Yöntemi, güçlü ve zayıf yanları, kalite gereklerini ve tam kan, plazma ya da işlem görmüş trombosit kullanımını kontrol edin. [[K8 C1 s. 1632]] Hasta başı sonuçları bu nedenle laboratuvarla uyuşmayabilir. [[K8 C1 s. 1632–1634]] Ayraç duyarlılığı üretici ve ürünle değişebilir. [[K8 C1 s. 1634]]</p>
<details class="kl34c-okuma"><summary>Aynı agregasyon neden bir yöntemde ışığı, diğerinde direnci artırır?</summary>
<p>Optik yöntemde kaynağın karşısında duran fotoseli düşünün. [[K8 C1 s. 1632]] Başlangıçta plazmadaki dağınık trombositler örneği bulanıklaştırır. [[K8 C1 s. 1632]] Bir agonist eklendiğinde kümelenme arttıkça bulanıklık azalır ve karşıya daha fazla ışık ulaşır. [[K8 C1 s. 1632]]</p>
<p>Farklı agonistlerle birden fazla yanıt elde edilir. [[K8 C1 s. 1632]] Farklı uyaranlara yanıtın ne hızla geliştiği ve ne büyüklüğe ulaştığı birlikte değerlendirilir. [[K8 C1 s. 1632]] Böylece belirli işlev kusurlarıyla ilişkili yanıt örüntüleri ortaya çıkabilir. [[K8 C1 s. 1632]]</p>
<p>Multiplate’te aynı süreç elektrotlar üzerinde gerçekleşir. [[K8 C1 s. 1632]] Tam kandaki trombositler agonistle etkinleşir ve platin yüzeye daha fazla tutunur. [[K8 C1 s. 1632]] Ölçülen empedans zaman içinde yükselir, üstelik eritrositler ile plazma proteinlerinin etkileri de korunur. [[K8 C1 s. 1632]]</p>
<p>PFA-100’de sonlanma noktası değişir. [[K8 C1 s. 1632]] Küçük bir açıklığın kapanması için gereken süre ölçüldüğünden örnekteki trombosit sayısı ve seyrelme derecesi de sonucu etkileyebilir. [[K8 C1 s. 1632]] Bu nedenle yöntemi seçerken hangi bileşenin ölçüldüğünü bilmek gerekir. [[K8 C1 s. 1632]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-anti">
<h2>Trombositler arasındaki köprü nerede kesilir?</h2>
<p class="intro">Koroner veya serebral aterosklerozda ve damar trombozunda antitrombotikler pıhtı oluşumunu azaltır. [[K8 C1 s. 1634]] Antitrombositler hasarlı endotele ya da pıhtıya yapışmayı ve kümelenmeyi geri dönüşlü veya kalıcı olarak baskılayabilir. [[K8 C1 s. 1634]]</p>
<div class="viz"><div class="viz-head"><h3>COX, P2Y12 ve GPIIb/IIIa · Bağlantıyı değiştirin</h3></div>
<div data-viz="kl34c_anti"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Şematik gösterim · [[K8 C1 s. 1634–1635]]</p></div>
<p>Üç ana hedef siklooksijenaz (COX), P2Y12 ve glikoprotein IIb/IIIa’dır. [[K8 C1 s. 1634]] Fosfodiesteraz, proteazla aktive olan reseptör 1, adenozin geri alımı ve tromboksan da diğer ilaçların hedefleridir. [[K8 C1 s. 1634]]</p>
<h3>İlaç haritası · Tablo 50.1</h3>
<p>Kitap ilaçları trombosit yanıtını değiştirenler, koagülasyonu baskılayanlar, pıhtıyı çözenler ve kanama kontrolüne yardım edenler olarak gruplar. [[K8 C1 s. 1634]] Aşağıda perioperatif dönemde karşılaşılan örnekler yer alır. [[K8 C1 s. 1634]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Hedef veya sınıf</th><th scope="col">Örnekler</th></tr></thead><tbody>
<tr><td data-ad="Hedef veya sınıf">COX</td><td data-ad="Örnekler">Aspirin ve diğer NSAİİ [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">P2Y12</td><td data-ad="Örnekler">Tiklopidin, klopidogrel, prasugrel, kangrelor ve tikagrelor [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">GPIIb/IIIa</td><td data-ad="Örnekler">Absiksimab, eptifibatid ve tirofiban [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">K vitamini antagonizması</td><td data-ad="Örnekler">Varfarin [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">Heparin grubu</td><td data-ad="Örnekler">UFH, DMAH ve fondaparinuks [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">Doğrudan trombin inhibisyonu</td><td data-ad="Örnekler">İntravenöz argatroban ve bivalirudin, cilt altı desirudin, oral dabigatran [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">Xa inhibisyonu</td><td data-ad="Örnekler">Rivaroksaban, apiksaban ve edoksaban [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">Fibrine özgü tromboliz</td><td data-ad="Örnekler">Alteplaz, reteplaz ve tenekteplaz [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">Fibrine özgü olmayan tromboliz</td><td data-ad="Örnekler">Streptokinaz [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">Antifibrinolitik lizin analogları</td><td data-ad="Örnekler">Traneksamik asit ve epsilon-aminokaproik asit [[K8 C1 s. 1634]]</td></tr>
<tr><td data-ad="Hedef veya sınıf">Faktör replasmanı</td><td data-ad="Örnekler">Rekombinan VIIa, VIII–vWF, üç veya dört faktörlü PCC, aktive PCC (FEIBA) ve fibrinojen konsantreleri [[K8 C1 s. 1634]]</td></tr>
</tbody></table>
<h3>Aspirin ve diğer nonsteroid antiinflamatuvar ilaçlar (NSAİİ)</h3>
<p>COX-1 mide mukozasını ve renal akımı korur, agregasyon için tromboksan A₂ (TXA₂) üretimini başlatır. [[K8 C1 s. 1634]] COX-2 ağrı ve inflamasyonda rol alan prostaglandinleri üretir. [[K8 C1 s. 1634]]</p>
<p>Aspirin seçici değildir, COX-1’in serinine asetil bağlayarak TXA₂ sentezini geri dönüşsüz durdurur. [[K8 C1 s. 1634]] Kitaba göre COX-2 yaklaşık 170 kat daha az duyarlıdır ve iki izoenzim ancak yüksek dozlarda birlikte baskılanır. [[K8 C1 s. 1634]]</p>
<p>Çekirdeksiz trombosit COX-1’i yeniden sentezleyemez. [[K8 C1 s. 1634]] Aspirinin yarı ömrü 15–20 dk olsa da etki trombosit ömrü boyunca, 7–10 gün sürer. [[K8 C1 s. 1634]] Megakaryositler her gün havuzun %10–12’sini yeniler ve normal döngüde hemostaz son dozdan 2–3 gün sonra düzelebilir. [[K8 C1 s. 1634]]</p>
<p>Esansiyel trombositemide üretim, inflamasyonda tüketim hızlanırsa daha sık aspirin gerekebilir. [[K8 C1 s. 1634]] Kitap, acil durumda aspirin etkisini geri çevirmek için trombosit transfüzyonunu olası bir seçenek olarak sıralar. [[K8 C1 s. 1634]]</p>
<p>Çoğu NSAİİ her iki COX’u geri dönüşlü inhibe eder, ateş, ağrı ve agregasyonu azaltır. [[K8 C1 s. 1634]] Kesildikten sonra işlev genellikle 3 gün içinde döner. [[K8 C1 s. 1634]] Selekoksib gibi seçici COX-2 inhibitörleri 1990’larda gastrointestinal komplikasyonları azaltma amacıyla kullanıma girdi. [[K8 C1 s. 1634]]</p>
<p>Trombosit COX-2 sentezlemediğinden seçici inhibitörler trombosit işlevini bozmaz. [[K8 C1 s. 1635]] TXA₂ korunurken prostasiklinin (PGI₂) baskılanması trombozu ve gözlenen kardiyovasküler riski açıklayabilir. [[K8 C1 s. 1635]] Kitap yarar ve risk tartıldıktan sonra yalnız ağrı için en düşük etkili dozu önerir. [[K8 C1 s. 1635]]</p>
<h3>ADP sinyali ve son bağlanma basamağı</h3>
<p>P2Y12 antagonizması aktive trombosit yüzeyinde GPIIb/IIIa aracılı adezyon ve agregasyonu sınırlar. [[K8 C1 s. 1635]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">İlaç</th><th scope="col">Klinik fark</th></tr></thead><tbody>
<tr><td data-ad="İlaç">Tiklopidin, klopidogrel, prasugrel</td><td data-ad="Klinik fark">Bu tienopiridinler karaciğerde etkinleşen ön ilaçlardır. [[K8 C1 s. 1635]] Aktif metabolit ADP bağlanma bölgesini geri dönüşsüz kapatır. [[K8 C1 s. 1635]] İşlev klopidogrel kesildikten 7 gün, tiklopidinden 14–21 gün sonra döner. [[K8 C1 s. 1635]]</td></tr>
<tr><td data-ad="İlaç">Klopidogrel</td><td data-ad="Klinik fark">Grubun en sık reçetelenen ilacıdır. [[K8 C1 s. 1635]] CYP2C19 ile aktivasyon ve ABCB1 ile bağırsak geçirgenliği ve biyoyararlanım değiştiğinden ADP yanıtı farklılaşır. [[K8 C1 s. 1635]] Düşük enzim ve taşıyıcı aktivitesi daha çok majör kardiyovasküler olayla ilişkilidir. [[K8 C1 s. 1635]]</td></tr>
<tr><td data-ad="İlaç">Tikagrelor</td><td data-ad="Klinik fark">Farklı bölgeye bağlanarak reseptör biçimini geri dönüşlü değiştirir. [[K8 C1 s. 1635]] Hem ilaç hem metaboliti etkindir. [[K8 C1 s. 1635]] Kitap genetik polimorfizmin tikagreloru etkilemediğini belirtir. [[K8 C1 s. 1635]] Kısa etki nedeniyle günde iki kez alınması cerrahi öncesi avantaj sağlayabilir. [[K8 C1 s. 1635]]</td></tr>
<tr><td data-ad="İlaç">Kangrelor</td><td data-ad="Klinik fark">Grubun intravenöz (IV) uygulanabilen tek üyesi reseptör biçimini geri dönüşlü değiştirip ADP yanıtını engeller. [[K8 C1 s. 1635]] Erişkinde perkütan koroner girişim (PKG) için 2015’te onaylandı. [[K8 C1 s. 1635]] Saniyeler içinde etkiler, kesildikten 60 dk sonra işlev döner. [[K8 C1 s. 1635]] İlaç salınımlı stentte köprüleme için yararlı olabilir. [[K8 C1 s. 1635]]</td></tr>
</tbody></table>
<p>FDA, yaklaşık %14’lük düşük CYP2C19 aktivitesi grubunda klopidogrel başarısızlığı riskine ve tedavi öncesi genotiplemenin olası yararına dikkat çekmiştir. [[K8 C1 s. 1635]]</p>
<h3>GPIIb/IIIa antagonistleri</h3>
<p>Absiksimab, eptifibatid ve tirofiban aktive trombosite vWF ve fibrinojen bağlanmasını engeller. [[K8 C1 s. 1635]] IV kullanımın amaçları mevcut arter trombozunu durdurmak ve hastalıklı damarda aşırı aktivasyonu azaltıp tıkayıcı trombüs ile restenozu önlemektir. [[K8 C1 s. 1635]]</p>
<p>Balon anjiyoplasti sonrası akut tıkanma kaygısıyla sık kullanılırlardı. [[K8 C1 s. 1635]] Stentler, P2Y12 antagonistleri ve kanama riski rutin kullanımı azaltmıştır. [[K8 C1 s. 1635]] Kitap yüksek anjiyografik riskte veya ikili tedavinin yüklemesi henüz etki etmediyse kullanımı öne çıkarır. [[K8 C1 s. 1635]]</p>
<p>Absiksimabın plazma yarı ömrü yaklaşık 10 dk olsa da etki infüzyon sonrasına uzar. [[K8 C1 s. 1635]] Nadiren uygulamanın hemen ardından ciddi trombositopeni gelişebilir. [[K8 C1 s. 1635]] Hafif trombositopeni (&lt;100 × 10⁹/L) sıklığı ilaçla %4,2, kontrolde %2,0 bulunmuştur (p&lt;0,001). [[K8 C1 s. 1635]]</p>
<details class="kl34c-okuma"><summary>İlacı kesmekle trombosit işlevi neden hemen geri dönmez?</summary>
<p>Aspirin örneğinde üç ayrı süre vardır. [[K8 C1 s. 1634]] Plazmadaki ilacın yarı ömrü dakikalarla, etkilenen trombositin ömrü günlerle ölçülür. [[K8 C1 s. 1634]] Hemostazın toparlanması ise çalışan yeni trombositlerin dolaşıma katılma hızına bağlıdır. [[K8 C1 s. 1634]]</p>
<p>Normal üretimde hemostazın 2–3 gün içinde düzelebilmesi, dolaşımdaki bütün trombositlerin o sürede yenilendiği anlamına gelmez. [[K8 C1 s. 1634]] Aspirinle karşılaşmış trombosit, kendi COX-1’ini yeniden üretemez ve ömrü boyunca etkilenmiş kalır. [[K8 C1 s. 1634]]</p>
<p>P2Y12 grubunda önce bağlanmanın geri dönüşlü olup olmadığını sorun. [[K8 C1 s. 1635]] Tienopiridinlerde etkin metabolit reseptörün ADP bölgesini kalıcı olarak etkiler. [[K8 C1 s. 1635]] Tikagrelor ve kangrelor ise farklı biçimde bağlanıp reseptörün yapısını geri dönüşlü değiştirir. [[K8 C1 s. 1635]]</p>
<p>İkinci soru ilacın etkinleşmesi için ne gerektiğidir. [[K8 C1 s. 1635]] Klopidogrelin bağırsaktan geçişindeki değişkenliğe karaciğerdeki aktivasyon farkı eklenir. [[K8 C1 s. 1635]] Tikagrelorda ana molekül de etkin olduğundan kitap aynı genetik değişkenliğin etkiyi belirlemediğini vurgular. [[K8 C1 s. 1635]]</p>
<p>GPIIb/IIIa grubunda hedef daha farklıdır. [[K8 C1 s. 1635]] Aktive olmuş trombositin yüzeyinde fibrinojenin ve vWF’nin bağlanabileceği yer kapatılır. [[K8 C1 s. 1635]] Absiksimabda plazma yarı ömrünün kısalığı, infüzyon sonlandığında trombosit işlevinin hemen döneceğini göstermez. [[K8 C1 s. 1635]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-hep">
<h2>Hangi ilaç AT’ye ihtiyaç duyar?</h2>
<p class="intro">Heparin AT üzerinden etki ederken direkt trombin inhibitörleri (DTİ) serbest ve fibrine bağlı trombini kofaktör olmadan inhibe eder. [[K8 C1 s. 1636]]</p>
<div class="viz"><div class="viz-head"><h3>Zincir uzunluğu, trombin ve Xa · Protamin neyi geri çevirir?</h3></div>
<div data-viz="kl34c_hep"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Şematik gösterim · [[K8 C1 s. 1636]]</p></div>
<h3>Varfarin neden geç etki eder?</h3>
<p>ABD’de yaygın oral VKA olan varfarin, II, VII, IX ile protein C ve S’nin K vitaminine bağımlı karboksilasyonunu baskılar. [[K8 C1 s. 1635]] Faktör X sentezi de K vitaminine bağımlıdır. [[K8 C1 s. 1630]] Varfarin venöz ve arteriyel tromboemboliyi azaltır ve kitapta özellikle valvüler atriyal fibrilasyon (AF) ve mekanik kapakta öne çıkar. [[K8 C1 s. 1635]]</p>
<p>Varfarinin yarı ömrü 40 sa, en uzun ömürlü faktör II’ninki yaklaşık 60 sa olduğundan tam etki 3–4 gün alır. [[K8 C1 s. 1635]] Yüksek tromboz riskinde hedef INR’ye dek genellikle fraksiyone olmayan heparin (UFH) veya DMAH ile köprüleme gerekir. [[K8 C1 s. 1635]]</p>
<p>Protein C erken azaldığında başlangıçta geçici hiperkoagülabilite, tromboz veya cilt nekrozu oluşabilir. [[K8 C1 s. 1635]] Kitap protein C’nin yarı ömrünü 3–6 sa olarak verir. [[K8 C1 s. 1635]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">İzlem</th><th scope="col">Yorum</th></tr></thead><tbody>
<tr><td data-ad="İzlem">INR</td><td data-ad="Yorum">Genel hedef 2,0–3,0, mekanik kapakta kitapta verilen aralık 2,5–3,5’tir. [[K8 C1 s. 1635]] INR karaciğer hastalığına bağlı yetmezlik için kalibre edilmemiştir ve başka antikoagülanların takibine uygun değildir. [[K8 C1 s. 1635]]</td></tr>
<tr><td data-ad="İzlem">Tedavi aralığı</td><td data-ad="Yorum">Dar pencere, ilaç etkileşimleri, bireysel farklılıklar ve sık ölçüm uyumu zorlaştırır. [[K8 C1 s. 1635]] AF’de hedefte geçen zaman %65 ± %20 olarak bildirilmiştir. [[K8 C1 s. 1635]]</td></tr>
</tbody></table>
<p>CYP2C9’daki genetik değişiklikler varfarin metabolizmasını etkiler. [[K8 C1 s. 1635]] VKORC1’deki değişiklikler ise oksitlenmiş K vitaminini indirgeyen epoksit redüktazın üretimini etkiler. [[K8 C1 s. 1636]] Meta-analizlerde farmakogenetik testle kanama veya tromboemboli azalmamıştır. [[K8 C1 s. 1636]] Kitap testi sürekli hedef dışı INR veya tedavide istenmeyen etki durumuyla sınırlar. [[K8 C1 s. 1636]]</p>
<h3>UFH ve direnç</h3>
<p>Domuz veya sığır bağırsağından elde edilen UFH değişken uzunlukta polisakkaritlerden oluşur (ortalama 15.000 dalton, 35–45 birim). [[K8 C1 s. 1636]] AT aracılığıyla trombin (IIa) ve Xa’yı inhibe eder. [[K8 C1 s. 1636]] Yarı ömrü kısadır, protaminle tamamen geri çevrilebilir ve mevcut pıhtıyı eritmez. [[K8 C1 s. 1636]]</p>
<p>Kardiyak cerrahide kitap tam doz olarak 300–400 Ü/kg IV bolus bildirir. [[K8 C1 s. 1636]] Kitap, KPB’ye başlamak için aşılması gereken ACT eşiğini 400–480 sn aralığında verir. [[K8 C1 s. 1636]] KPB’de heparin direnci sıklığı %21 bildirilmiştir. [[K8 C1 s. 1636]]</p>
<p>Genetik eksiklik veya uzun heparin kullanımına bağlı AT azalmasında heparini artırmak çoğunlukla etkisizdir. [[K8 C1 s. 1636]] Taze donmuş plazma (TDP) ya da AT konsantresi düzeyi ve yanıtı düzeltebilir. [[K8 C1 s. 1636]] Artmış heparin klirensi, bağlayıcı proteinler, fibrinojen ve VIII de dirence katkıda bulunabilir. [[K8 C1 s. 1636]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Özellik</th><th scope="col">DMAH</th><th scope="col">Fondaparinuks</th></tr></thead><tbody>
<tr><td data-ad="Özellik">Yapı</td><td data-ad="DMAH">UFH parçaları, ortalama 4.000 dalton ve 15 sakkarit</td><td data-ad="Fondaparinuks">AT bağlanma bölgesinin sentetik pentasakkariti, 1.700 dalton [[K8 C1 s. 1636]]</td></tr>
<tr><td data-ad="Özellik">Uygulama</td><td data-ad="DMAH">UFH’den uzun yarı ömürle günde bir veya iki kez cilt altı uygulanabilir. [[K8 C1 s. 1636]] Renal atılım nedeniyle böbrek yetmezliğinde yarı ömrü uzar. [[K8 C1 s. 1636]]</td><td data-ad="Fondaparinuks">Yarı ömrü 17–21 sa olduğundan günde bir kez verilebilir. [[K8 C1 s. 1636]]</td></tr>
<tr><td data-ad="Özellik">Protamin</td><td data-ad="DMAH">Bağlanma için 14’ten fazla sakkarit gerekir. [[K8 C1 s. 1636]] Büyük parçaları nötralize eder, anti-Xa etkisini tam gideremez. [[K8 C1 s. 1636]]</td><td data-ad="Fondaparinuks">Beş birim nedeniyle etkisizdir. [[K8 C1 s. 1636]]</td></tr>
</tbody></table>
<p>DMAH moleküllerinin yaklaşık %25–50’si en az 18 sakkaritle hem Xa hem trombini inhibe edebilir. [[K8 C1 s. 1636]] Kalan %50–75 daha kısadır ve yalnız Xa’yı inhibe eder. [[K8 C1 s. 1636]]</p>
<p>Her iki ilaçta AT üzerinden daha seçici Xa inhibisyonu olur. [[K8 C1 s. 1636]] Kitaba göre aPTT değişmez ve rutin pıhtılaşma testi çoğunlukla gerekmez. [[K8 C1 s. 1636]] Böbrek yetmezliği, gebelik, ağırlık &lt;50 kg veya &gt;80 kg gibi düzeyin öngörülemediği durumlarda anti-Xa gerekebilir. [[K8 C1 s. 1636]]</p>
<p>PF4–heparin antijeni en az 8–10 birim gerektirdiğinden fondaparinuksla heparine bağlı trombositopeni (HİT) beklenmez, ancak kitap sekiz olası olgu bildirir. [[K8 C1 s. 1636]] HİT için FDA onayı olmamakla birlikte DTİ’ye kıyasla daha az kanama gibi olumlu deneyimler aktarılmıştır. [[K8 C1 s. 1636]]</p>
<h3>Parenteral direkt trombin inhibitörleri</h3>
<p>Heparin yalnız serbest trombine etkilidir. [[K8 C1 s. 1636]] DTİ’ler diğer plazma proteinlerine daha az bağlandığı için etkileri daha öngörülebilir ve immün trombositopeni oluşturmazlar. [[K8 C1 s. 1636]] Hirudin sülükte doğal olarak bulunur, argatroban ve bivalirudin sentetiktir. [[K8 C1 s. 1636]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">İlaç</th><th scope="col">Seçim ve izlem</th></tr></thead><tbody>
<tr><td data-ad="İlaç">Argatroban</td><td data-ad="Seçim ve izlem">Trombinin aktif bölgesine geri dönüşlü bağlanır, yarı ömrü 45 dk’dır. [[K8 C1 s. 1636]] Hepatik eliminasyon böbrek yetmezliğinde avantaj sağlayabilir. [[K8 C1 s. 1636]] HİT’te tromboz profilaksisi, tedavisi ve PKG antikoagülasyonu için onaylıdır. [[K8 C1 s. 1636]]</td></tr>
<tr><td data-ad="İlaç">Argatroban takibi</td><td data-ad="Seçim ve izlem">Ameliyatta ACT veya aPTT izlenir, hedef aPTT başlangıcın 1,5–3 katıdır. [[K8 C1 s. 1636]] PT ve INR’yi de uzatması varfarine geçişi güçleştirir. [[K8 C1 s. 1636]]</td></tr>
<tr><td data-ad="İlaç">Bivalirudin</td><td data-ad="Seçim ve izlem">Hirudinin 20 amino asitli analoğudur ve trombine geri dönüşlü bağlanır. [[K8 C1 s. 1636]] Proteolizle parçalanır ve kitapta ele alınan IV DTİ’ler içinde yarı ömrü en kısa olandır. [[K8 C1 s. 1636]] Böbrek işlev bozukluğunda doz ayarı gerekebilir. [[K8 C1 s. 1636]]</td></tr>
<tr><td data-ad="İlaç">Bivalirudin seçimi</td><td data-ad="Seçim ve izlem">Kararsız ya da enfarktüs sonrası anjinada koroner anjiyoplastide UFH’den az kanama bildirilmiştir. [[K8 C1 s. 1636]] HİT’li hastada PKG planlanırken heparine alternatif olabilir. [[K8 C1 s. 1636]]</td></tr>
<tr><td data-ad="İlaç">Desirudin</td><td data-ad="Seçim ve izlem">2010’da onaylanan ve kitapta cilt altı uygulanabilen tek DTİ olarak geçen ajandır. [[K8 C1 s. 1636]] Olası HİT’te 16 hastalık açık çalışmada argatrobana ekonomik alternatif olabileceği görülmüştür. [[K8 C1 s. 1636]] Öngörülebilir kinetiğiyle kreatinin klirensi ≥30 mL/dk ise kitap doz değişikliği veya aPTT takibi öngörmez. [[K8 C1 s. 1636]]</td></tr>
</tbody></table>
<h3>Direkt oral antikoagülanlar (DOAK)</h3>
<p>Öngörülebilir ilaç yanıtı ve daha az ilaç etkileşimi sayesinde günlük laboratuvar izlemi çoğu kez gerekmez. [[K8 C1 s. 1636–1637]] Kitap varfarine göre daha kısa yarı ömür ve benzer etkinlik bildirir. [[K8 C1 s. 1637]] Özgül geri döndürücülerin sınırlılığı bir dezavantajdır. [[K8 C1 s. 1637]]</p>
<p>Birçok DOAK diz veya kalça replasmanı sonrası venöz tromboembolinin önlenmesi, tedavisi veya ikincil korunma ile nonvalvüler AF’de inme önleme için onaylanmıştır. [[K8 C1 s. 1637]] Kitap akut koroner sendrom sonrası ikincil korunma, elektif PKG ve mekanik kapakta trombüs önlemeyi araştırma alanı olarak verir. [[K8 C1 s. 1637]] Olumlu erken bulgular klinik öncesi çalışmalara dayanır. [[K8 C1 s. 1637]]</p>
<p>AF’de faz II ve III çalışmalarının meta-analizinde VKA’ya göre majör kanama için göreli risk (RR) 0,86 (%95 güven aralığı [GA] 0,72–1,02), kafa içi kanama için 0,46’dır (%95 GA 0,39–0,56). [[K8 C1 s. 1637]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Hedef</th><th scope="col">Etkinlik ve laboratuvar</th></tr></thead><tbody>
<tr><td data-ad="Hedef">Trombin · Dabigatran</td><td data-ad="Etkinlik ve laboratuvar">Nonvalvüler AF’de varfarin sonrası inme önleme onayı alan ilk yeni oral ajandır. [[K8 C1 s. 1637]] Kitap günde iki kez 150 mg dabigatranı, hedef INR’si 2,0–3,0 olan varfarinle karşılaştırır. [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Hedef">Kanama ve atılım</td><td data-ad="Etkinlik ve laboratuvar">Kitaba göre kanama riski benzerken majör gastrointestinal kanama daha fazla, intrakraniyal kanama daha azdı. [[K8 C1 s. 1637]] Renal atılım nedeniyle kitap kreatinin klirensi ≤30 mL/dk için doz azaltımından söz eder. [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Hedef">Dabigatran ölçümü</td><td data-ad="Etkinlik ve laboratuvar">Kitabın belirttiği gibi ideal bir izlem testi yoktur. [[K8 C1 s. 1637]] aPTT ile miktar tayini güvenilir değildir, metinde &gt;200 ng/mL çok yüksek düzey olarak geçer. [[K8 C1 s. 1637]] Trombin zamanı varlığa duyarlıdır ama miktarı vermez. [[K8 C1 s. 1637]] Dilüe trombin zamanı ve ekarin pıhtılaşma zamanı klinik düzeylerde doğrusal yanıt verir. [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Hedef">Aktif Xa bölgesi · Rivaroksaban, apiksaban, edoksaban</td><td data-ad="Etkinlik ve laboratuvar">Varfarine göre daha az inme, emboli, intrakraniyal kanama ve tüm nedenlere bağlı ölümle ilişkilendirilmişlerdir. [[K8 C1 s. 1637]] AF’de apiksabanla majör kanama ve inme daha azdır. [[K8 C1 s. 1637]] Anti-Xa ölçümü her ilaca ayrı kalibre edilmelidir. [[K8 C1 s. 1637]]</td></tr>
</tbody></table>
<div class="note plain"><b>Atlas notu</b> · Miller dabigatran için doz azaltımından söz eder. [[K8 C1 s. 1637]] Avrupa ürün bilgisine göre erişkinde kreatinin klirensi &lt;30 mL/dk ise veya antikoagülasyon gerektiren protez kalp kapağı varsa dabigatran kontrendikedir.</div>
<details class="kl34c-okuma"><summary>Antikoagülan etkiyi ölçerken hangi sonuca güvenebilirsiniz?</summary>
<p>Önce ilacın trombini doğrudan mı yoksa AT aracılığıyla mı baskıladığını belirleyin. [[K8 C1 s. 1636]] UFH etkisi için AT gerekir. [[K8 C1 s. 1636]] Argatroban ve bivalirudin trombine kendileri bağlanır, bu nedenle serbest trombin yanında fibrine tutunmuş trombini de inhibe edebilirler. [[K8 C1 s. 1636]]</p>
<p>Sonra zincir uzunluğunun neyi açıkladığını ayırın. [[K8 C1 s. 1636]] DMAH’ın trombini de inhibe edebilen bölümü için sınır en az 18 sakkarittir. [[K8 C1 s. 1636]] Protaminle etkileşebilmek için verilen koşul ise 14’ten fazla sakkarit bulunmasıdır. [[K8 C1 s. 1636]] Bunlar farklı etkileşimleri tarif eder. [[K8 C1 s. 1636]]</p>
<p>Fondaparinuksun yalnız beş birimden oluşması iki gözlemi birlikte açıklar. [[K8 C1 s. 1636]] Protaminle yeterli etkileşim kurulamaz. [[K8 C1 s. 1636]] Ayrıca PF4 ile antijenik kompleks oluşması için gereken en kısa zincire ulaşılamaz, dolayısıyla HİT olasılığı düşük kabul edilir. [[K8 C1 s. 1636]]</p>
<p>Argatrobandan varfarine geçişte INR uzamasını yorumlamak güçleşir. [[K8 C1 s. 1636]] Trombin aracılı pıhtılaşmayı uzatan argatroban, tedavi sırasında izlenen aPTT veya ACT yanında PT’yi ve buna bağlı INR’yi de uzatabilir. [[K8 C1 s. 1636]]</p>
<p>Dabigatran söz konusuysa iki ayrı soru sorun. [[K8 C1 s. 1637]] Örnekte ilaç bulunup bulunmadığını araştırırken duyarlı bir trombin zamanı yararlı olabilir. [[K8 C1 s. 1637]] Miktarı araştırırken ise klinik açıdan anlamlı konsantrasyonlarda doğrusal yanıt veren dilüe trombin zamanı veya ekarin testi daha uygundur. [[K8 C1 s. 1637]]</p>
<p>Rivaroksaban, apiksaban ve edoksabanda hedef değiştiği için ölçüm de değişir. [[K8 C1 s. 1637]] İnhibe edilen faktör Xa’dır. [[K8 C1 s. 1637]] Bir anti-Xa sonucu yorumlanırken kullanılan kalibrasyonun hastanın aldığı ilaca ait olması gerekir. [[K8 C1 s. 1637]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-lizis">
<h2>Pıhtıyı eritmek ne zaman yararlı, ne zaman riskli?</h2>
<p class="intro">Trombolitiklerin çoğu plazminojeni plazmine dönüştüren serin proteazlardır. [[K8 C1 s. 1637]] Plazmin fibrinojen ve fibrini parçalayarak pıhtıyı çözer. [[K8 C1 s. 1637]]</p>
<div class="viz"><div class="viz-head"><h3>Fibrin seçiciliği · Pıhtı ile dolaşımı karşılaştırın</h3></div>
<div data-viz="kl34c_lizis"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Şematik gösterim · [[K8 C1 s. 1637]]</p></div>
<p>Akut miyokart enfarktüsü, iskemik inme, masif pulmoner emboli ve arteriyel veya venöz tromboembolide ilaç IV ya da doğrudan tıkanıklık bölgesine verilebilir. [[K8 C1 s. 1637]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Sınıf</th><th scope="col">Etki</th></tr></thead><tbody>
<tr><td data-ad="Sınıf">Fibrine özgü</td><td data-ad="Etki">Alteplaz (tPA), reteplaz ve tenekteplaz fibrin yokken teorik olarak daha az plazminojen dönüştürür ve daha az fibrinojen tüketir. [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Sınıf">Fibrine özgü olmayan</td><td data-ad="Etki">Hemolitik streptokok kaynaklı streptokinaz sistemik fibrinoliz yapar. [[K8 C1 s. 1637]] Yıllar sonra tekrar kullanımda bile duyarlanma ve alerji yapabilir. [[K8 C1 s. 1637]] ABD’de seyrek kullanılır, düşük maliyeti başka ülkelerde avantajdır. [[K8 C1 s. 1637]]</td></tr>
</tbody></table>
<p>Doku plazminojen aktivatörleri dolaşan fibrin yıkım ürünlerini artırıp trombosit agregasyonunu da engeller. [[K8 C1 s. 1637]] Bu nedenle antikoagülan etki de gösterir. [[K8 C1 s. 1637]] Kitap tromboliz sonrası 10 güne kadar cerrahi ve bası uygulanamayan damarların ponksiyonunu kontrendike sayar. [[K8 C1 s. 1637]]</p>
<h3>Hızlı tarama · Tablo 50.2</h3>
<p>Miller hızlı öykü ve muayene, kesin ve göreli engellerin taranması, gerekli laboratuvar incelemeleri ve konsültasyonlarla karar verilmesini anlatır. [[K8 C1 s. 1637]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Kitaptaki sınıf</th><th scope="col">Bulgular</th></tr></thead><tbody>
<tr><td data-ad="Kitaptaki sınıf">Kesin</td><td data-ad="Bulgular">Vasküler lezyon, aktif kanama, beyin tümörü veya ciddi kontrolsüz hipertansiyon (sistolik &gt;185 mmHg ya da diyastolik &gt;110 mmHg). [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Kitaptaki sınıf">Kesin · Zaman</td><td data-ad="Bulgular">Yakın dönemde kraniyal cerrahi veya travma, 3 aydan kısa süre önce iskemik inme. [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Kitaptaki sınıf">Göreli</td><td data-ad="Bulgular">Aktif peptik ülser, eşzamanlı antikoagülan kullanımı, gebelik veya 3 aydan daha eski iskemik inme. [[K8 C1 s. 1637]]</td></tr>
<tr><td data-ad="Kitaptaki sınıf">Göreli · Son 3 hafta</td><td data-ad="Bulgular">Uzamış ya da travmatik kardiyopulmoner resüsitasyon veya majör cerrahi. [[K8 C1 s. 1637]]</td></tr>
</tbody></table>
<h3>Üç klinik durum</h3>
<ul>
<li>Pulmoner emboliye bağlı hemodinamik kararsızlıkta tromboliz endikedir. [[K8 C1 s. 1637]] Masif embolide sistemik tedaviyle ölüm ve tekrarlayan tromboemboli %9,4’e karşı %19 bulunmuştur (olasılıklar oranı [OR] 0,45, %95 GA 0,22–0,92). [[K8 C1 s. 1637]]</li>
<li>ST yükselmeli miyokart enfarktüsünde (STEMI) deneyimli ekip acile gelişten sonraki 2 sa içinde uygulayabiliyorsa primer PKG tercih edilir. [[K8 C1 s. 1637]] Erişim kısıtlıysa fibrinoliz önemlidir. [[K8 C1 s. 1637]]</li>
</ul>
<ul>
<li>STEMI’de belirtilerden sonra &lt;2 sa ile &gt;4 sa karşılaştırıldığında erken trombolizle 30 günlük mortalite %5,5’e karşı %9’dur. [[K8 C1 s. 1638]]</li>
<li>İskemik inmede amaç erken reperfüzyonla morbidite ve mortaliteyi düşürmektir. [[K8 C1 s. 1638]] Başlangıçtan itibaren 4,5 sa dolmadan başlanabilirse alteplaz bir seçenektir. [[K8 C1 s. 1638]] Tromboliz uygulanmış olsa da mekanik trombektomi değerlendirilir. [[K8 C1 s. 1638]]</li>
</ul>
<details class="kl34c-okuma"><summary>Tromboliz kararında hangi olaydan itibaren süre tutulur?</summary>
<p>STEMI için kitapta iki ayrı karşılaştırma vardır. [[K8 C1 s. 1637–1638]] Primer PKG’ye erişim tartışılırken saat hastanın acile gelişinde başlar. [[K8 C1 s. 1637]] Burada önemli olan, deneyimli uygulayıcının ilk 2 sa içinde girişimi yapıp yapamayacağıdır. [[K8 C1 s. 1637]]</p>
<p>Erken ve geç trombolizin mortalite karşılaştırmasında ise başlangıç noktası belirtilerin ortaya çıkışıdır. [[K8 C1 s. 1638]] Sonuç, ilk 2 sa dolmadan trombolitik verilenlerle 4 sa geçtikten sonra verilenlerin 30 günlük mortalitesini karşılaştırır. [[K8 C1 s. 1638]]</p>
<p>İskemik inmede de başlangıç noktası semptomların ortaya çıkışıdır. [[K8 C1 s. 1638]] Alteplaz seçeneği değerlendirilirken tedavinin 4,5 sa dolmadan başlatılabilir olması önem taşır. [[K8 C1 s. 1638]] Tedavinin amacı iskemik dokuya kan akımını yeniden sağlamaktır. [[K8 C1 s. 1638]]</p>
<p>Kontrendikasyon taramasında yakın dönemdeki olayın türünü de ayırın. [[K8 C1 s. 1637]] Geçirilmiş iskemik inmenin hangi sütuna gireceği aylarla, uzamış veya travmatik resüsitasyon ve majör cerrahi öyküsü ise haftalarla değerlendirilir. [[K8 C1 s. 1637]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-txa">
<h2>Traneksamik asitte zaman neden belirleyici?</h2>
<p class="intro">Travmada CRASH-2 alt grup analizinde traneksamik asit (TXA) ile kanamaya bağlı ölüm riski ilk 3 sa içinde azalmış, daha geç uygulamada artmıştır. [[K8 C1 s. 1638]]</p>
<div class="viz"><div class="viz-head"><h3>CRASH-2 · Uygulama zamanına göre göreli risk ve %95 GA</h3></div>
<div data-viz="kl34c_txa"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Şematik gösterim · [[K8 C1 s. 1638]]</p></div>
<p>Kanama riski veya cerrahi kan kaybında prokoagülan yaklaşım fibrinolizi sınırlamak ya da faktörleri yerine koymaktır. [[K8 C1 s. 1638]] Antifibrinolitiklerden TXA ve epsilon-aminokaproik asit (EAKA) lizin analoğu, aprotinin serin proteaz inhibitörüdür. [[K8 C1 s. 1638]]</p>
<p>Lizin analogları plazminojene yarışmalı bağlanarak aktivasyonunu ve fibrine tutunmasını engeller. [[K8 C1 s. 1638]] TXA daha çok araştırılmış olsa da perioperatif kayıp üzerindeki etkileri benzerdir. [[K8 C1 s. 1638]] Kitap aprotininin renal ve kardiyovasküler toksisite kaygısıyla ABD piyasasından çekildiğini, Avrupa ve Kanada’da kullanıldığını aktarır. [[K8 C1 s. 1638]]</p>
<h3>Travma ve doğum</h3>
<p>Hastaneye yatırılan travma hastalarında CRASH-2’de tıkayıcı vasküler olay artışı bildirilmeden tüm nedenlere bağlı ölüm TXA ile %14,5, kontrolde %16 bulunmuştur (p=0,0035). [[K8 C1 s. 1638]] Kanamaya bağlı ölüm sırasıyla %4,9 ve %5,8’dir (p=0,0077). [[K8 C1 s. 1638]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Travmadan sonra</th><th scope="col">Kanamaya bağlı ölüm · RR (%95 GA)</th></tr></thead><tbody>
<tr><td data-ad="Travmadan sonra">≤1 sa</td><td data-ad="Kanamaya bağlı ölüm · RR (%95 GA)">0,68 (0,57–0,82), p&lt;0,0001 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Travmadan sonra">1 sa sonrası–3 sa</td><td data-ad="Kanamaya bağlı ölüm · RR (%95 GA)">0,79 (0,64–0,97), p=0,03 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Travmadan sonra">&gt;3 sa</td><td data-ad="Kanamaya bağlı ölüm · RR (%95 GA)">1,44 (alt sınır 1,12, basılı üst sınır belirsiz), p=0,004 [[K8 C1 s. 1638]]</td></tr>
</tbody></table>
<p>WOMAN çalışmasında özellikle doğumdan sonraki ilk 3 sa içinde TXA ile kanamaya bağlı ölümler azalmış, istenmeyen sonuçlarla ilişki saptanmamıştır. [[K8 C1 s. 1638]] Kalp, ortopedi, obstetri ve jinekoloji, beyin ve karaciğer cerrahisinde de kullanım araştırılmıştır. [[K8 C1 s. 1638]]</p>
<h3>Cerrahi verileri nasıl okunmalı?</h3>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Meta-analiz sonucu</th><th scope="col">RR (%95 GA)</th></tr></thead><tbody>
<tr><td data-ad="Meta-analiz sonucu">Transfüzyon gereksinimi</td><td data-ad="RR (%95 GA)">0,62 (0,58–0,65), p&lt;0,001 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Meta-analiz sonucu">Ölüm</td><td data-ad="RR (%95 GA)">0,61 (0,38–0,98), p=0,04 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Meta-analiz sonucu">Miyokart enfarktüsü</td><td data-ad="RR (%95 GA)">0,68 (0,43–1,09), p=0,11 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Meta-analiz sonucu">İnme</td><td data-ad="RR (%95 GA)">1,14 (0,65–2,0), p=0,65 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Meta-analiz sonucu">Derin ven trombozu (DVT)</td><td data-ad="RR (%95 GA)">0,86 (0,53–1,39), p=0,54 [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Meta-analiz sonucu">Pulmoner emboli</td><td data-ad="RR (%95 GA)">0,61 (0,25–1,47). [[K8 C1 s. 1638]] Basılı p değeri güven aralığıyla uyumsuzdur. [[K8 C1 s. 1638]] Kitap etkiyi belirsiz kabul eder. [[K8 C1 s. 1638]]</td></tr>
</tbody></table>
<p>Ayrı bir Cochrane incelemesi transfüzyonda %39 azalma bulmuş, mortalite azalması göstermemiştir. [[K8 C1 s. 1638]] Lizin analogları majör cerrahi ve kritik kanamada düşük maliyetli, düşük riskli yardımcılar gibi görünür. [[K8 C1 s. 1638]] Tromboz artışı belirgin değildir ancak kesin yargı için ek veri gerekir. [[K8 C1 s. 1638]]</p>
<div class="note plain"><b>Nöbet</b> · Kalp cerrahisinde yüksek doz TXA ile nöbet arasında ilişki bildirilmiştir. [[K8 C1 s. 1638]] Olası mekanizma TXA’nın GABA<sub>A</sub> reseptörlerine bağlanıp merkezi inhibitör etkiyi engellemesidir. [[K8 C1 s. 1638]]</div>
<details class="kl34c-okuma"><summary>Bir ölüm sonucu diğerinin yerine kullanılabilir mi?</summary>
<p>CRASH-2’de önce hastaneye yatırılan travma hastalarının tümüne ait iki sonuca bakın. [[K8 C1 s. 1638]] İlk karşılaştırma nedenine bakılmaksızın bütün ölümleri, ikincisi yalnız kanamaya bağlanan ölümleri içerir. [[K8 C1 s. 1638]] Her iki sonuçta da TXA grubunda oran daha düşüktür. [[K8 C1 s. 1638]]</p>
<p>Sonra hastaları travmadan ilacın verilmesine kadar geçen süreye göre ayırın. [[K8 C1 s. 1638]] Alt grup grafiğinde yatay çizgiler ilk iki grubun güven aralıklarını gösterir. [[K8 C1 s. 1638]] Her ikisinde de kanamaya bağlı ölüm riski azalmıştır, ancak en erken gruptaki göreli risk daha düşüktür. [[K8 C1 s. 1638]]</p>
<p>Son grupta yön tersine döner. [[K8 C1 s. 1638]] Travmayı izleyen 3 sa geçtikten sonra verilen TXA ile kanamaya bağlı ölüm artmıştır. [[K8 C1 s. 1638]] Çalışmanın genel sonucunu bu geç başlanan alt gruba olduğu gibi taşımak zamanın etkisini gizler. [[K8 C1 s. 1638]]</p>
<p>WOMAN’da süre doğumdan itibaren ölçülür. [[K8 C1 s. 1638]] İlk 3 sa içinde belirginleşen yarar yine kanamaya bağlı ölümler üzerinden değerlendirilmiştir. [[K8 C1 s. 1638]] Bu iki çalışmanın sonuçları okunurken olayın ne olduğu ile tedavinin ne zaman başladığı birlikte belirtilmelidir. [[K8 C1 s. 1638]]</p>
<p>Cerrahi çalışmaları ise farklı bir soruya da yanıt verir. [[K8 C1 s. 1638]] Transfüzyon gereksiniminde azalma hem meta-analizde hem Cochrane incelemesinde bildirilmiştir. [[K8 C1 s. 1638]] Ölüm üzerindeki sonuçlar aynı yönde kesinleşmediğinden transfüzyondaki azalmadan tek başına sağkalım yararı çıkarılamaz. [[K8 C1 s. 1638]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-faktor">
<h2>Pıhtıyı güçlendirmek için hangi eksik hedefleniyor?</h2>
<p class="intro">Rekombinan aktive faktör VII (rFVIIa) hasar yerinde trombin üretimini artırır. [[K8 C1 s. 1638]] Hipofibrinojenemide ise hazır fibrinojen verilmesi düşünülebilir. [[K8 C1 s. 1639]]</p>
<div class="viz"><div class="viz-head"><h3>Hasar bölgesi · Faktör X aktivasyonu ve fibrin ağı</h3></div>
<div data-viz="kl34c_faktor"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Şematik gösterim · [[K8 C1 s. 1638–1639]]</p></div>
<h3>rFVIIa · Hemostaz ile tromboz arasındaki denge</h3>
<p>Başlangıçta hemofili için FDA onayı alan rFVIIa hasar yerinde doku faktörüne ve aktive trombosit yüzeyine bağlanır. [[K8 C1 s. 1638]] X aktivasyonu üzerinden intrensek ve ekstrensek yolları kullanarak trombin ve fibrin üretimini hızla artırır. [[K8 C1 s. 1638]] Yarı ömrü 2–2,5 sa olduğundan kanama kontrolüne dek başlangıç dozunu tekrarlamak gerekebilir. [[K8 C1 s. 1638]]</p>
<p>İnhibitörlü hemofilideki başarı üzerine intrakraniyal kanama, travma, travmatik beyin hasarı, kalp cerrahisi ve karaciğer naklinde endikasyon dışı denenmiştir. [[K8 C1 s. 1638]] İntrakraniyal kanamada hematom gelişiminin, travmada ise akut solunum sıkıntısı sendromu riskinin azaldığı bildirilmiştir. [[K8 C1 s. 1638]] İkinci sonuç için risk farkı −0,05’tir (%95 GA −0,08 ile −0,02). [[K8 C1 s. 1638]] Bu sonuçlara karşın mortalite veya işlevsel sonuçlarda yarar gösterilmemiştir. [[K8 C1 s. 1638]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Endikasyon dışı kullanım</th><th scope="col">Güvenlik bulgusu</th></tr></thead><tbody>
<tr><td data-ad="Endikasyon dışı kullanım">Arteriyel tromboemboli</td><td data-ad="Güvenlik bulgusu">rFVIIa ile %5,5, plaseboyla %3,2 (p=0,003) [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Endikasyon dışı kullanım">Koroner olay</td><td data-ad="Güvenlik bulgusu">%2,9’a karşı %1,1 (p=0,002) [[K8 C1 s. 1638]]</td></tr>
<tr><td data-ad="Endikasyon dışı kullanım">Yaş ve doz</td><td data-ad="Güvenlik bulgusu">Risk doz ve yaşla artar. [[K8 C1 s. 1638]] 65–74 yaş için OR 2,12 (%95 GA 0,95–4,71), ≥75 yaş için 3,02 (%95 GA 1,22–7,48). [[K8 C1 s. 1638]]</td></tr>
</tbody></table>
<p>Venöz trombozlar da bildirilmiştir. [[K8 C1 s. 1638]] Randomize çalışmalarda yoğun bakım veya hastane yatışı kısalmamış, sağkalım iyileşmemiştir. [[K8 C1 s. 1638]] Kitabın aktardığı kılavuzlar hemofili yoksa kanamayı önlemek veya tedavi etmek için endikasyon dışı kullanımı önermez. [[K8 C1 s. 1638]]</p>
<p>Masif kanamada etki resmen değerlendirilmemiştir. [[K8 C1 s. 1638]] Dirençli kanamada son çare olarak gündeme gelirse olası yarar tromboemboli riskine karşı tartılır. [[K8 C1 s. 1638]]</p>
<h3>Protrombin kompleks konsantreleri (PCC)</h3>
<p>İnsan plazmasından saflaştırılan PCC’ler değişen miktarlarda K vitaminine bağımlı faktör taşır. [[K8 C1 s. 1639]] En az bir viral yük azaltma işlemi enfeksiyon riskini, düşük hacim ise transfüzyonla ilişkili dolaşım yüklenmesi (TACO) olasılığını azaltır. [[K8 C1 s. 1639]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Ürün</th><th scope="col">Ayırt edici özellik</th></tr></thead><tbody>
<tr><td data-ad="Ürün">3F-PCC ve 4F-PCC</td><td data-ad="Ayırt edici özellik">Üç ve dört faktörlü ürünleri ayıran VII miktarıdır. [[K8 C1 s. 1639]] Trombojeniteyi sınırlamak için faktörlerin çoğu inaktif tutulur. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Ürün">FEIBA</td><td data-ad="Ayırt edici özellik">Aktive VII içeren aktive PCC’dir. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Ürün">Denge</td><td data-ad="Ayırt edici özellik">Ürünlerde tromboz riskini azaltmak üzere heparin, AT, protein C ve S de bulunabilir. [[K8 C1 s. 1639]] Risk genellikle düşük olsa da II düzeyi ve inhibitörlerle dengesi önemli görünmektedir. [[K8 C1 s. 1639]]</td></tr>
</tbody></table>
<h3>Fibrinojen konsantresi</h3>
<p>Havuzlanmış insan plazmasından viral inaktivasyonla üretilir. [[K8 C1 s. 1639]] Hipofibrinojenemide koagülopatiyi, kanamayı ve transfüzyon gereksinimini azaltmak için kullanılır. [[K8 C1 s. 1639]] TDP ve kriyopresipitata göre içeriği standarttır, küçük hacimde hızla verilebilir. [[K8 C1 s. 1639]]</p>
<p>Kriyopresipitat ve TDP daha ucuzdur ve masif kanamada yararlı olabilecek ek prokoagülanlar içerir. [[K8 C1 s. 1639]] Yedi randomize çalışmanın meta-analizinde kanama ve transfüzyon azalmıştır, ancak çalışmalar heterojendir ve mortalite verisi yoktur. [[K8 C1 s. 1639]]</p>
<p>Bazı hastaneler bu belirsizliğe rağmen viskoelastik ölçümle yönlendirilen fibrinojen replasmanını algoritmalarına almıştır. [[K8 C1 s. 1639]] Kitabın replasman listesinde VIII–vWF de yer alır. [[K8 C1 s. 1634]]</p>
<details class="kl34c-okuma"><summary>Faktör replasmanında hangi klinik sonlanım gösterilmiş?</summary>
<p>rFVIIa için önce etki mekanizmasını sonra klinik sonucu tartın. [[K8 C1 s. 1638]] Doku faktörüne bağlanma ile aktive trombosit yüzeyine bağlanma farklı başlangıç noktalarıdır. [[K8 C1 s. 1638]] Her iki mekanizma da X aktivasyonunda buluşur ve hızlı trombin üretimine katkıda bulunur. [[K8 C1 s. 1638]]</p>
<p>Bu etki hemofili dışında da ilgi çekmiştir. [[K8 C1 s. 1638]] Ancak intrakraniyal kanamada hematom gelişimi gibi belirli sonuçlara ilişkin gözlemler ile sağkalım veya işlevsel iyileşme aynı anlama gelmez. [[K8 C1 s. 1638]] Endikasyon dışı kullanımın değerlendirilmesinde arteriyel olayların artması özellikle önem taşır. [[K8 C1 s. 1638]]</p>
<p>Fibrinojen konsantresinde klinik soru farklıdır. [[K8 C1 s. 1639]] Yedi çalışmanın ortak değerlendirmesi kanama ve transfüzyon gereksinimini incelemiştir. [[K8 C1 s. 1639]] Sonuçlar bu iki ölçüt açısından olumludur, fakat çalışmaların farklılığı ve mortalite verisi bulunmaması yorumu sınırlar. [[K8 C1 s. 1639]]</p>
<p>Masif kanama sırasında ürün seçilirken eksik fibrinojeni küçük hacimde hızla verebilme avantajı, kriyopresipitat veya plazmadaki diğer prokoagülanların olası katkısıyla karşılaştırılır. [[K8 C1 s. 1639]] Konsantre kullanımıyla sağlanan en belirgin farklardan biri her uygulamada fibrinojen içeriğinin standart olmasıdır. [[K8 C1 s. 1639]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-kopru">
<h2>Ameliyat öncesi kesme ve yeniden başlama</h2>
<p class="intro">Elektif cerrahiden yeterince önce cerrahi kanama olasılığını ameliyat sonrası tromboemboli riskiyle karşılaştırın. [[K8 C1 s. 1639]] İlacı kesme ve yeniden başlama planını birlikte yapın. [[K8 C1 s. 1639]]</p>
<div class="viz"><div class="viz-head"><h3>Miller’de köprüleme · Ameliyata göre son ve ilk doz</h3></div>
<div data-viz="kl34c_kopru"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Miller’in köprüleme örnekleri · Zaman ekseni şematiktir. [[K8 C1 s. 1639]]</p></div>
<h3>VKA kullanan hastada tromboemboli riski · Tablo 50.3</h3>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Risk</th><th scope="col">Kitapta verilen örnekler</th></tr></thead><tbody>
<tr><td data-ad="Risk">Yüksek</td><td data-ad="Kitapta verilen örnekler">Mekanik kalp kapağı, romatizmal kapak hastalığı, CHADS &gt;5, son 3 ayda DVT veya VKA kesilince DVT öyküsü. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Risk">Orta</td><td data-ad="Kitapta verilen örnekler">CHADS 3 veya 4, 3–12 ay önce DVT, tekrarlayan DVT veya aktif kanser. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Risk">Düşük</td><td data-ad="Kitapta verilen örnekler">CHADS 0–2, 12 aydan eski DVT veya başka risk faktörü olmaması. [[K8 C1 s. 1639]]</td></tr>
</tbody></table>
<p>CHADS bileşenleri konjestif kalp yetmezliği, hipertansiyon, yaş ≥75, diyabet ve inme öyküsüdür. [[K8 C1 s. 1639]] Basılı tabloda yüksek risk için &gt;5 yazıldığından tam 5 puan açıkça sınıflanmamıştır. [[K8 C1 s. 1639]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Durum</th><th scope="col">Miller’de aktarılan yaklaşım</th></tr></thead><tbody>
<tr><td data-ad="Durum">Düşük tromboemboli riski</td><td data-ad="Miller’de aktarılan yaklaşım">VKA cerrahiden 5 gün önce kesilir. [[K8 C1 s. 1639]] Yeterli hemostaz varsa ameliyattan 12–24 sa sonra yeniden başlanabilir. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Durum">Orta risk</td><td data-ad="Miller’de aktarılan yaklaşım">Kesin kanıt olmadığından hastaya ve ameliyata ait risklere göre karar verilir. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Durum">Yüksek risk</td><td data-ad="Miller’de aktarılan yaklaşım">Miller bu grupta VKA kesilince UFH veya DMAH ile köprüleme önerisini aktarır. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Durum">UFH köprüsü</td><td data-ad="Miller’de aktarılan yaklaşım">İnfüzyon 4–6 sa önce durdurulur ve kanama riski düşükse ameliyat sonrası en geç 12 sa içinde bolussuz başlatılır. [[K8 C1 s. 1639]] Kanama riski yüksekse yeterli hemostaz için 48–72 sa beklenebilir. [[K8 C1 s. 1639]]</td></tr>
<tr><td data-ad="Durum">DMAH köprüsü</td><td data-ad="Miller’de aktarılan yaklaşım">Son doz 24 sa öncedir. [[K8 C1 s. 1639]] Düşük kanama riskinde 24 sa, yüksek riskte 48–72 sa sonra yeniden başlanır. [[K8 C1 s. 1639]]</td></tr>
</tbody></table>
<h3>Aspirin ve koroner stent</h3>
<p>Kararı perioperatif kardiyovasküler risk, girişimin minör, majör veya kardiyak oluşu ve yakın PKG’de stentin tipi ve tarihi belirler. [[K8 C1 s. 1639]] Düşük doz asetilsalisilik asit (ASA) inme ve enfarktüs riskini %25–30 azaltabilir. [[K8 C1 s. 1639]]</p>
<p>Kesildiğinde trombüs kararlılığı ve fibrin çapraz bağları artabilir, fibrinoliz azalabilir. [[K8 C1 s. 1639]] Perioperatif ASA ile majör kanama hafifçe artabilir (%2,9’a karşı %2,4, p=0,04). [[K8 C1 s. 1639]]</p>
<p>Bir çalışmada ASA sürdürüldüğünde miyokart enfarktüsü ve diğer majör kardiyovasküler olaylar %1,8’e karşı %9,0 bulunmuştur (p=0,02). [[K8 C1 s. 1640]] Klopidogrel ve kalp dışı cerrahiye girecek stentli hastalar için veriler daha sınırlıdır. [[K8 C1 s. 1640]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Klinik durum</th><th scope="col">Kitaptaki öneri</th></tr></thead><tbody>
<tr><td data-ad="Klinik durum">Kalp dışı cerrahi</td><td data-ad="Kitaptaki öneri">Kardiyovasküler risk orta veya yüksekse ASA sürdürülür, düşükse 7–10 gün önce kesilir. [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Klinik durum">Minör dental, dermatolojik girişim veya katarakt</td><td data-ad="Kitaptaki öneri">İkincil korunma için ASA kullananlarda tedavi sürdürülür. [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Klinik durum">Kanama sonucu ağır olabilecek girişimler</td><td data-ad="Kitaptaki öneri">İntrakraniyal, göz içi girişimler, transüretral prostatektomi ve aşırı yüksek kanama riskli cerrahiler genel devam yaklaşımının istisnalarıdır. [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Klinik durum">Koroner stent</td><td data-ad="Kitaptaki öneri">Tedaviyi kesmek stent trombozuna yol açabilir. [[K8 C1 s. 1640]] Kitap çıplak metal stent sonrası en az 6 hafta, ilaç salınımlı stent sonrası en az 6 ay erteleme önerir. [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Klinik durum">Daha erken ameliyat</td><td data-ad="Kitaptaki öneri">Kanama riski tromboz riskinden ağır basmıyorsa ikili antitrombosit tedavi sürdürülür. [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="Klinik durum">Çok yüksek stent trombozu riski</td><td data-ad="Kitaptaki öneri">IV geri dönüşlü glikoprotein veya P2Y12 inhibitörüyle köprüleme önerilmiştir. [[K8 C1 s. 1640]] Buna parenteral antikoagülan eklenmesi önerilmez. [[K8 C1 s. 1640]]</td></tr>
</tbody></table>
<details class="kl34c-okuma"><summary>Köprüleme kararıyla köprüyü yeniden başlatma kararı nasıl ayrılır?</summary>
<p>İlk soruda VKA kesildiğinde hastanın tromboemboliye ne kadar yatkın olduğunu değerlendirin. [[K8 C1 s. 1639]] Özellikle VKA daha önce kesildiğinde DVT gelişmiş olması, yalnız uzak tarihli bir DVT öyküsünden farklı değerlendirilir. [[K8 C1 s. 1639]] Orta grupta ameliyat türü de karara girer. [[K8 C1 s. 1639]]</p>
<p>İkinci soruda ameliyatın kanama riskini değerlendirin. [[K8 C1 s. 1639]] Tromboemboli açısından köprüleme gereken hastada cerrahi kanama riski yüksek olabilir. [[K8 C1 s. 1639]] Bu durumda kitap hem UFH hem DMAH için ameliyat sonrası daha uzun bir bekleme aralığı tanımlar. [[K8 C1 s. 1639]]</p>
<p>Koroner stent söz konusuysa kesilen tedavinin hangi trombozu önlediğini belirleyin. [[K8 C1 s. 1640]] İkili antitrombosit tedaviyi erken kesmek stentin içinde trombüs oluşmasına yol açabilir. [[K8 C1 s. 1640]] Stentin türü ile yerleştirilmesinden beri geçen süre bu nedenle birlikte sorulur. [[K8 C1 s. 1640]]</p>
<p>Çok yüksek stent trombozu riskinde önerilmiş olan kısa etkili IV seçenekler trombosit reseptörlerini hedefler. [[K8 C1 s. 1640]] VKA kesintisinde sözü edilen heparin köprüsünü bu yaklaşıma eklemek kitapta önerilmemiştir. [[K8 C1 s. 1640]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-nor">
<h2>Miller’de kateter yerleştirme ve çekme süreleri nasıl okunur?</h2>
<p class="intro">Nöraksiyel girişimde son dozdan yerleştirmeye kadar geçen süreyle kateter çekildikten sonraki bekleme süresini ayrı değerlendirin. [[K8 C1 s. 1640]]</p>
<div class="note plain"><b>Atlas notu</b> · Miller’in yerel UCSF tablosu günde tek doz enoksaparinde yerleştirmeden sonra 6 saat verir. [[K8 C1 s. 1640]] ASRA’nın 5. baskısına göre günde tek düşük doz DMAH kullanıldığında ameliyat sonrası ilk doz için iğne veya kateter yerleştirilmesinden itibaren en az 12 saat beklenir.</div>
<div class="viz"><div class="viz-head"><h3>UCSF örneği · Yerleştirme öncesi ve çekme sonrası</h3></div>
<div data-viz="kl34c_nor"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Miller’deki yerel UCSF tablosunun şematik gösterimi · [[K8 C1 s. 1640]]</p></div>
<p>Antitrombotik kullanan pek çok hasta nöraksiyel anesteziden yararlanabilir. [[K8 C1 s. 1640]] DOAK kullanımının artması zamanlamayı karmaşıklaştırır. [[K8 C1 s. 1640]] Klinik deneyim ve randomize çalışmalar sınırlı olduğundan birçok kılavuz kinetik ve ilaç etkisine dayanır. [[K8 C1 s. 1640]]</p>
<div class="note plain"><b>Tablo 50.4’ün kapsamı</b> · Bunlar Miller’in aktardığı yerel UCSF asgari süreleridir. [[K8 C1 s. 1640]] Yeni kanama ve tromboemboli verileri geldikçe öneriler değişebilir. [[K8 C1 s. 1640]]</div>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">İlaç</th><th scope="col">Son doz → yerleştirme</th><th scope="col">Yerleştirme → ilaç</th><th scope="col">Son doz → çekme</th><th scope="col">Çekme → ilaç</th></tr></thead><tbody>
<tr><td data-ad="İlaç">NSAİİ veya ASA</td><td data-ad="Son doz → yerleştirme">Kısıt yok</td><td data-ad="Yerleştirme → ilaç">—</td><td data-ad="Son doz → çekme">Kısıt yok</td><td data-ad="Çekme → ilaç">— [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Cilt altı heparin günde iki kez</td><td data-ad="Son doz → yerleştirme">Kısıt yok</td><td data-ad="Yerleştirme → ilaç">—</td><td data-ad="Son doz → çekme">Kısıt yok</td><td data-ad="Çekme → ilaç">— [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Cilt altı heparin günde üç kez</td><td data-ad="Son doz → yerleştirme">4 sa</td><td data-ad="Yerleştirme → ilaç">2 sa</td><td data-ad="Son doz → çekme">4 sa</td><td data-ad="Çekme → ilaç">2 sa [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Enoksaparin günde bir kez</td><td data-ad="Son doz → yerleştirme">12 sa</td><td data-ad="Yerleştirme → ilaç">6 sa</td><td data-ad="Son doz → çekme">12 sa</td><td data-ad="Çekme → ilaç">4 sa [[K8 C1 s. 1640]]</td></tr>
</tbody></table>
<p>Aşağıdaki ilaçların tümü için aynı tablo kateter yerindeyken kullanımı kontrendike sayar. [[K8 C1 s. 1640]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">İlaç</th><th scope="col">Son doz → yerleştirme</th><th scope="col">Çekme → yeni doz</th></tr></thead><tbody>
<tr><td data-ad="İlaç">Varfarin</td><td data-ad="Son doz → yerleştirme">5 gün ve INR &lt;1,5</td><td data-ad="Çekme → yeni doz">2 sa [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Klopidogrel</td><td data-ad="Son doz → yerleştirme">7 gün</td><td data-ad="Çekme → yeni doz">2 sa [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Tiklopidin</td><td data-ad="Son doz → yerleştirme">14 gün</td><td data-ad="Çekme → yeni doz">2 sa [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Dabigatran</td><td data-ad="Son doz → yerleştirme">5 gün</td><td data-ad="Çekme → yeni doz">6 sa [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Rivaroksaban</td><td data-ad="Son doz → yerleştirme">3 gün</td><td data-ad="Çekme → yeni doz">6 sa [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Apiksaban</td><td data-ad="Son doz → yerleştirme">3 gün</td><td data-ad="Çekme → yeni doz">6 sa [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Absiksimab</td><td data-ad="Son doz → yerleştirme">48 sa</td><td data-ad="Çekme → yeni doz">2 sa [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Eptifibatid</td><td data-ad="Son doz → yerleştirme">8 sa</td><td data-ad="Çekme → yeni doz">2 sa [[K8 C1 s. 1640]]</td></tr>
<tr><td data-ad="İlaç">Alteplaz (tam doz)</td><td data-ad="Son doz → yerleştirme">10 gün</td><td data-ad="Çekme → yeni doz">10 gün [[K8 C1 s. 1640]]</td></tr>
</tbody></table>
<p>Alteplaz satırı inme veya miyokart enfarktüsündeki tam doza aittir. [[K8 C1 s. 1640]] Dipnot düşük dozda (2 mg) kateter yerleştirme veya çekme kısıtlaması belirtmez. [[K8 C1 s. 1640]]</p>
<details class="kl34c-okuma"><summary>Kateter yerindeyken doz verilebiliyorsa dört aralık nasıl okunur?</summary>
<p>Günde bir kez enoksaparin satırını soldan sağa izleyin. [[K8 C1 s. 1640]] Son uygulamadan kateter yerleştirilmesine kadar en az 12 sa geçer. [[K8 C1 s. 1640]] Yerleştirmenin ardından ilacın verilebilmesi için tabloda ayrıca 6 saatlik bir aralık gösterilir. [[K8 C1 s. 1640]]</p>
<p>Kateteri çekerken artık son uygulamanın zamanını yeniden bulmanız gerekir. [[K8 C1 s. 1640]] İlacın son dozundan çekmeye kadar 12 sa, çekmeden bir sonraki doza kadar 4 sa öngörülmüştür. [[K8 C1 s. 1640]] Yerleştirme sonrası süreyle çekme sonrası süre birbirinden farklıdır. [[K8 C1 s. 1640]]</p>
<p>Günde üç kez cilt altı heparinde ise yerleştirme ve çekme öncesindeki aralıklar birbirine eşittir. [[K8 C1 s. 1640]] Her iki işlemden sonra ilaç için de aynı süre verilir. [[K8 C1 s. 1640]] Günde iki uygulama satırında yerleştirme ve çekme için böyle bir kısıtlama bulunmaz. [[K8 C1 s. 1640]]</p>
<p>Kateter varken kontrendike sayılan ilaçlarda ortadaki iki sütun birlikte okunur. [[K8 C1 s. 1640]] Örneğin varfarin için ilk değerlendirmede süreyle birlikte INR gerekir. [[K8 C1 s. 1640]] Kateter çekildikten sonraki aralık ayrı bir karardır. [[K8 C1 s. 1640]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="kl34c-acil">
<h2>Kanama veya acil girişimde önce ilacı tanıyın</h2>
<p class="intro">VKA alanlarda yıllık majör kanama sıklığı çalışma tasarımına göre %1,1–8,1’dir. [[K8 C1 s. 1641]] Kanamayı durdurmak veya acil ameliyata hazırlanmak için etkiyi geri çevirmek gerekebilir. [[K8 C1 s. 1641]]</p>
<div class="note plain"><b>Atlas notu</b> · Miller, apiksaban veya rivaroksabanla akut kanamada andeksanet alfayı anlatır. [[K8 C1 s. 1641]] FDA 2025’te tromboembolik olaylar nedeniyle risklerin yararı aştığını bildirdi ve üretici ABD’de satışı durdurdu.</div>
<div class="viz"><div class="viz-head"><h3>Miller’de acil geri döndürme · İlaca göre test ve etki</h3></div>
<div data-viz="kl34c_acil"></div><p class="viz-cap" aria-live="polite"></p>
<p class="viz-foot">Miller’deki seçenekler şematiktir. İlaçlara göre eşleştirme aşağıdaki Tablo 50.5’te yer alır. [[K8 C1 s. 1637]] [[K8 C1 s. 1641]]</p></div>
<h3>Varfarinde neden iki müdahale gerekir?</h3>
<p>Miller oral VKA etkisini hızla düzeltmek için 4F-PCC’yi 3F-PCC, rFVIIa ve TDP’ye tercih eder. [[K8 C1 s. 1641]] Konsantredeki faktörlerin yarı ömrü varfarinden kısa olduğundan düzeltme geçicidir. [[K8 C1 s. 1641]]</p>
<p>Eşzamanlı K vitamini karaciğerde karboksilasyonu yeniden sağlayarak verilen faktörler metabolize edildikten sonra da düzelmeyi sürdürür. [[K8 C1 s. 1641]] IV yanıt oral veya cilt altından hızlıdır. [[K8 C1 s. 1641]] Doz klinik duruma ve ameliyattan sonra antikoagülasyona ne kadar erken dönüleceğine bağlıdır. [[K8 C1 s. 1641]]</p>
<div class="note plain"><b>Dozun bağlamı</b> · Kitaptaki 3 mg düşük doz örneği, varfarin direnci yaratmadan terapötik INR’ye kısa sürede geri dönülmesi gereken durum içindir. [[K8 C1 s. 1641]]</div>
<p>TDP ile VKA etkisini tamamen geri çevirmek güç, kimi zaman olanaksızdır. [[K8 C1 s. 1641]] ABO uyumlu TDP’nin çözünmesini beklemek tedaviyi geciktirir. [[K8 C1 s. 1641]] K vitaminine bağımlı faktörleri %50 artıracak hacim kalp, akciğer veya böbrek hastalığına yatkın kişilerde tolere edilemeyebilir. [[K8 C1 s. 1641]] Viral bulaş, hacim yükü, TACO ve transfüzyonla ilişkili akut akciğer hasarı da sınırlayıcıdır. [[K8 C1 s. 1641]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Acil cerrahi veya invaziv işlem öncesi randomize karşılaştırma</th><th scope="col">4F-PCC</th><th scope="col">TDP</th></tr></thead><tbody>
<tr><td data-ad="Acil cerrahi veya invaziv işlem öncesi randomize karşılaştırma">Etkin hemostaz</td><td data-ad="4F-PCC">%90</td><td data-ad="TDP">%75 [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Acil cerrahi veya invaziv işlem öncesi randomize karşılaştırma">Sıvı yüklenmesi</td><td data-ad="4F-PCC">%3</td><td data-ad="TDP">%13 [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Acil cerrahi veya invaziv işlem öncesi randomize karşılaştırma">Tromboemboli</td><td data-ad="4F-PCC">%7</td><td data-ad="TDP">%8 [[K8 C1 s. 1641]]</td></tr>
</tbody></table>
<h3>Direkt inhibitörler</h3>
<ul>
<li>IV DTİ için doğrudan antidot yoktur. [[K8 C1 s. 1641]] Görece kısa yarı ömür nedeniyle zaman ve destek tedavisi çoğu kez yeterlidir. [[K8 C1 s. 1641]]</li>
<li>İdarucizumab insan antikor parçasına benzetilmiş bir ajandır. [[K8 C1 s. 1641]] Dabigatrana afinitesi, trombinin dabigatrana afinitesinin 350 katıdır. [[K8 C1 s. 1641]] 2015’te FDA onayı almıştır ve etkiyi dakikalar içinde tamamen geri çevirebilir. [[K8 C1 s. 1641]]</li>
<li>Andeksanet alfa rekombinan Xa türevidir ve inhibitörleri doğal Xa’dan daha yüksek afiniteyle bağlayan yalancı hedeftir. [[K8 C1 s. 1641]] Kitaptaki akut kanama endikasyonu apiksaban ve rivaroksabanı kapsar, edoksaban ve enoksaparini kapsamaz. [[K8 C1 s. 1641]]</li>
<li>Ciraparantag (PER977) küçük, sentetik, suda çözünen katyonik bir moleküldür. [[K8 C1 s. 1641]] Hidrojen bağları veya yük etkileşimleriyle UFH, DMAH, fondaparinuks, dabigatran ve Xa inhibitörlerini nötralize edebilir. [[K8 C1 s. 1641]] Kitap sağlıklı gönüllülerde faz I’i tamamlamış araştırma ajanı olarak tanıtır. [[K8 C1 s. 1641]]</li>
</ul>
<h3>İşlem öncesi ara, test ve acil seçenek · Tablo 50.5</h3>
<p>Tablodaki süreler planlı işlem öncesi ilaç arasıdır. [[K8 C1 s. 1641]] Son sütun, Miller’in sıraladığı olası acil seçenekleri gösterir. [[K8 C1 s. 1641]]</p>
<table class="tbl kl34c-tbl"><thead><tr><th scope="col">Ajan</th><th scope="col">İşlemden önce kesme</th><th scope="col">Laboratuvar</th><th scope="col">Acil seçenek</th></tr></thead><tbody>
<tr><td data-ad="Ajan">ASA</td><td data-ad="İşlemden önce kesme">7 gün</td><td data-ad="Laboratuvar">Tabloda belirtilmemiş</td><td data-ad="Acil seçenek">Trombosit transfüzyonu [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">P2Y12 antagonistleri</td><td data-ad="İşlemden önce kesme">7–14 gün</td><td data-ad="Laboratuvar">Tabloda belirtilmemiş</td><td data-ad="Acil seçenek">Trombosit transfüzyonu [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">GPIIb/IIIa antagonistleri</td><td data-ad="İşlemden önce kesme">24–72 sa</td><td data-ad="Laboratuvar">Tabloda belirtilmemiş</td><td data-ad="Acil seçenek">Trombosit transfüzyonu [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">Varfarin</td><td data-ad="İşlemden önce kesme">2–5 gün</td><td data-ad="Laboratuvar">PT, INR</td><td data-ad="Acil seçenek">4F-PCC ile eşzamanlı K vitamini tercih edilir. [[K8 C1 s. 1641]] TDP de tabloda yer alır. [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">IV UFH</td><td data-ad="İşlemden önce kesme">6 sa</td><td data-ad="Laboratuvar">aPTT</td><td data-ad="Acil seçenek">Protamin [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">DMAH</td><td data-ad="İşlemden önce kesme">12–24 sa</td><td data-ad="Laboratuvar">Rutin gerekmez, anti-Xa yararlı olabilir</td><td data-ad="Acil seçenek">Protaminle kısmi [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">Fondaparinuks</td><td data-ad="İşlemden önce kesme">Profilakside 3 gün</td><td data-ad="Laboratuvar">Rutin gerekmez, anti-Xa yararlı olabilir</td><td data-ad="Acil seçenek">Yok [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">Argatroban</td><td data-ad="İşlemden önce kesme">4–6 sa</td><td data-ad="Laboratuvar">aPTT veya ACT</td><td data-ad="Acil seçenek">Yok [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">Bivalirudin</td><td data-ad="İşlemden önce kesme">3 sa</td><td data-ad="Laboratuvar">aPTT veya ACT</td><td data-ad="Acil seçenek">Yok [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">Dabigatran</td><td data-ad="İşlemden önce kesme">2–4 gün, böbrek bozukluğunda daha uzun</td><td data-ad="Laboratuvar">Rutin gerekmez, trombin zamanı yararlı olabilir</td><td data-ad="Acil seçenek">İdarucizumab [[K8 C1 s. 1641]]</td></tr>
<tr><td data-ad="Ajan">Rivaroksaban, apiksaban, edoksaban</td><td data-ad="İşlemden önce kesme">Her biri 2–3 gün</td><td data-ad="Laboratuvar">Rutin gerekmez, anti-Xa yararlı olabilir</td><td data-ad="Acil seçenek">Yalnız ilk ikisinde andeksanet [[K8 C1 s. 1641]]</td></tr>
</tbody></table>
<p>Kanama riski taşıyan hastayı erkenden tanımak, ameliyat sırasında ve sonrasında edinilmiş koagülopati ile kan kaybını yönetmeyi kolaylaştırır. [[K8 C1 s. 1642]] Hasta, birincil hekim, cerrah, hematolog ve anesteziyolog birlikte plan yapmalıdır. [[K8 C1 s. 1642]]</p>
<details class="kl34c-okuma"><summary>Aynı ilaç için farklı tablolarda neden farklı süreler var?</summary>
<p>Önce amaçlanan işlemi belirleyin. [[K8 C1 s. 1641]] Tablo 50.5’te dabigatran için verilen 2–4 gün genel işlem öncesi kesinti aralığıdır. [[K8 C1 s. 1641]] Böbrek işlevi bozulmuşsa aralık uzayabilir. [[K8 C1 s. 1641]] Aynı satırdaki idarucizumab ise acilen etkinin kaldırılması gerektiğinde gündeme gelir. [[K8 C1 s. 1641]]</p>
<p>Miller, nöraksiyel kateter için dabigatran sürelerini ayrı bir yerel tabloda verir. [[K8 C1 s. 1640]] Burada son dozdan sonra 5 gün bekleme ile kateter çekildikten sonra 6 sa bekleme iki ayrı işlem için tarif edilmiştir. [[K8 C1 s. 1640]]</p>
<p>Varfarin satırında da planlı kesintiyi akut kanamadan ayırın. [[K8 C1 s. 1641]] Acil geri döndürmede verilen faktörler kısa sürede işe yarar ama varfarinin etkisi daha uzun sürebilir. [[K8 C1 s. 1641]] K vitamini, konsantreyle verilen faktörler metabolize edildikten sonra karaciğerde yeni faktörlerin işlev kazanmasını sağlar. [[K8 C1 s. 1641]]</p>
<p>Randomize çalışmanın üç sonucunu ayrı okuyun. [[K8 C1 s. 1641]] Etkin hemostaz ve sıvı yükü bakımından karşılaştırma 4F-PCC lehinedir. [[K8 C1 s. 1641]] Tromboembolik olay sıklıkları ise birbirine yakındır. [[K8 C1 s. 1641]] Daha az sıvı yükü görülmesinden tromboembolik olayların da önlendiği sonucu çıkmaz. [[K8 C1 s. 1641]]</p>
<p>Son olarak özgül bağlanma ile yalancı hedef arasındaki farkı anlatın. [[K8 C1 s. 1641]] İdarucizumab dabigatranı yüksek afiniteyle yakalar. [[K8 C1 s. 1641]] Andeksanet ise Xa inhibitörünün doğal hedefi yerine bağlanabileceği rekombinan bir türevdir. [[K8 C1 s. 1641]] Kitabın saydığı endikasyonları bütün Xa etkili ilaçlara genişletmemek gerekir. [[K8 C1 s. 1641]]</p>
</details>
</section>
<section class="wrap blk ders-sec" id="kl34c-p1">
<h2>Part I · Her önermeyi ayrı değerlendirin</h2>
<div data-viz="mtf" data-q="kl34c-1"></div>
<div data-viz="mtf" data-q="kl34c-2"></div>
<div data-viz="mtf" data-q="kl34c-3"></div>
</section>
<section class="wrap blk ders-sec" id="kl34c-p2">
<h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3>
<p>Varfarin kullanan bir hastanın acil cerrahi öncesi antikoagülan etkisini geri döndürmeniz gerekiyor. [[K8 C1 s. 1641]] Hangi testi istersiniz, hangi iki müdahaleyi birlikte düşünürsünüz ve neden?</p></div>
<h3>Cevap iskeleti</h3>
<ol>
<li>Endikasyonu ve tromboemboli riskini sorgular, kanama ile girişimin aciliyetini birlikte değerlendiririm. [[K8 C1 s. 1639]] [[K8 C1 s. 1641]]</li>
<li>PT ve INR isterim. [[K8 C1 s. 1641]] INR’yi başka bir antikoagülanın düzeyi gibi yorumlamam. [[K8 C1 s. 1635]]</li>
<li>Hızlı faktör replasmanı için 4F-PCC’yi tercih eder, kalıcı yanıt için eşzamanlı K vitamini veririm. [[K8 C1 s. 1641]] IV yol daha hızlıdır, doz seçimine antikoagülasyona dönüş gereksinimi de girer. [[K8 C1 s. 1641]]</li>
<li>TDP’nin çözünme süresini ve hacim yükünü açıklarım. [[K8 C1 s. 1641]] Hemostaz ile tromboz riskine göre yeniden başlama planını ekiple belirlerim. [[K8 C1 s. 1639–1640]]</li>
</ol>
<div class="note plain"><b>Çizin/Anlatın</b> · Normal TEG ile düşük fibrinojen ve hızlı lizis örneklerini aynı eksende çizin. [[K8 C1 s. 1633]] MA düşüklüğünün neden tek başına fibrinojen eksikliğini kanıtlamadığını anlatın. [[K8 C1 s. 1632]]</div>
<h3>Ek sorular</h3>
<ul><li>İlaç dabigatran olsaydı varlığını ve miktarını hangi farklı testlerle araştırırdınız? [[K8 C1 s. 1637]]</li>
<li>Andeksanet için kitap hangi iki Xa inhibitörünü sayıyor? [[K8 C1 s. 1641]]</li>
<li>Travmadan sonra TXA’nın zamanla değişen sonucunu ve yüksek dozda nöbet mekanizmasını nasıl açıklarsınız? [[K8 C1 s. 1638]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl34c-ozet">
<h2>Özet</h2>
<ul><li>R başlangıcı, K ve α gelişimi, MA kuvveti anlatır. [[K8 C1 s. 1631–1632]] Hızlı daralma ve yüksek LY30 hiperfibrinoliz örneğini ayırır. [[K8 C1 s. 1633]]</li>
<li>CRASH-2’de TXA ile kanamaya bağlı ölüm riski ilk 3 sa içinde daha düşük, 3 sa geçtikten sonra daha yüksekti. [[K8 C1 s. 1638]]</li>
<li>3F-PCC ile 4F-PCC’yi VII miktarı, FEIBA’yı aktive VII ayırır. [[K8 C1 s. 1639]]</li>
<li>Acil VKA geri dönüşünde 4F-PCC hızlı etki sağlar, eşzamanlı K vitamini yanıtı sürdürür. [[K8 C1 s. 1641]] Dabigatranın özgül antidotu idarucizumabdır. [[K8 C1 s. 1641]]</li></ul>
<p>İlgili dersler · <a href="#/dersler/fizyoloji/72">Hemostaz</a>, <a href="#/dersler/fizyoloji/73">transfüzyon</a>, <a href="#/dersler/fizyoloji/74">anemi ve polisitemi</a>, <a href="#/dersler/klinik/25b">kan uyumu</a>, <a href="#/dersler/klinik/25c">transfüzyon komplikasyonları</a> ve <a href="#/dersler/klinik/13a">karaciğer hemostazı</a>.</p>
<div data-viz="tamam" data-modul="klinik" data-bolum="34c"></div>
<nav class="ders-gec" aria-label="Dersler arasında">
<a href="#/dersler/klinik/34b">← Ciddi perioperatif kanama, masif transfüzyon algoritması, KPB ve travmaya bağlı koagülopati (TİK)</a>
<a href="#/dersler/klinik/35a">Sonraki: Perioperatif TÖE endikasyonları, kantitatif ventrikül–kapak ölçümleri ve odaklanmış kardiyak ultrason (TTE / FoCUS) pencereleri →</a>
</nav></section>`
};
