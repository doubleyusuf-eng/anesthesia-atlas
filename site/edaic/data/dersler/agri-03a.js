/* Ağrı 03a · Akut postoperatif ağrı (K8 = Miller Anestezi 9. baskı Türkçe çevirisi, C2 B81, PDF s. 1054–1064).
   Ders metni, sorular ve şekil açıklamaları bu atlas için yazılmıştır; kitaptan metin ya da şekil kopyalanmaz. */
VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="ag03a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (baslik, sutun, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><caption>${baslik}</caption><thead><tr>${sutun.map((s) => `<th scope="col">${s}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((h) => `<td>${h}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['donusum', 'Akuttan kroniğe'],
    ['etki', 'Akut etkiler'],
    ['preventif', 'Preventif analjezi'],
    ['cokyonlu', 'Çok yönlü analjezi'],
    ['hka', 'İV HKA'],
    ['nnt', 'NNT grafiği'],
    ['nsaii', 'NSAİİ güvenliği'],
    ['adjuvan', 'Diğer nonopioidler'],
    ['noro', 'Nöroaksiyel opioid'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/agri/03a'] = {
    grup: 'dersler',
    eyebrow: 'Ağrı · Bölüm 3 · Ders 03a · Miller ek',
    baslik: 'Akut–kronik ağrı dönüşümü, preventif analjezi, NNT grafiği, İV HKA ve nöroaksiyel opioid BOS farmakokinetiği',
    lede: `Kötü kontrol edilen postoperatif ağrı kronikleşebilir. ${K8(1054)} Bu ders, duyarlılaşmayı önleme mantığından başlayıp hasta kontrollü analjezinin ayarlarına, nonopioidlerin göreceli etkinliğine ve opioidlerin beyin omurilik sıvısındaki yolculuğuna uzanır. ${K8('1054–1064')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="ag03a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="ag03a-donusum">
  <h2>Akut ağrı ne zaman kronikleşir?</h2>
  <p class="intro">Akut ağrıdan kronik ağrıya geçiş için kesin bir zaman sınırı yoktur. ${K8(1055)} Zararlı uyaran bir saat içinde dorsal boynuzda yeni gen ifadesi başlatabilir; bu değişiklik aynı sürede ağrı davranışını değiştirmeye yeter. ${K8(1055)}</p>
  ${sekil('duyarli', 'Dorsal boynuz duyarlılaşırken', `Şematik model; deşarj sıklığı ölçülmüş değer değildir. ${K8(1055)}`)}
  <p>Nosiseptif iletim birçok düzeyde değişebilir ve sürekli uyarı sinir sistemini hızla duyarlılaştırabilir. ${K8(1054)}</p>
  <p>Cerrahi doku hasarı histamin, bradikinin, prostaglandin, serotonin ve sinir büyüme faktörü salınımına yol açar. ${K8(1055)} Uçlardan salınan P maddesi ile kalsitonin geniyle ilişkili peptit, nörojenik inflamasyonla vazodilatasyon ve ekstravazasyon oluşturur. ${K8(1055)} Aδ ve C liflerinin taşıdığı girdi dorsal boynuzda inen serotonerjik, noradrenerjik, GABA ve enkefalin aracılı sinyallerle bütünleşir. ${K8(1055)}</p>
  <p>Ağrı yollarının ayrıntısı <a href="#/dersler/agri/01a">Ders 01a</a>’da, duyarlılaşma ve wind-up <a href="#/dersler/agri/01b">Ders 01b</a>’dedir.</p>
  <ul>
    <li><b>Periferik duyarlılaşma:</b> aktivasyon eşiği düşer, uyarıya yanıt sıklığı ve bazal (spontan) deşarj artar; sessiz nosiseptörler de etkinleşir. ${K8(1055)}</li>
    <li><b>Santral duyarlılaşma:</b> doku hasarının ardından santral sinir sisteminde (SSS) kalan değişikliklerin yol açtığı, ağrıya aşırı duyarlılıktır. ${K8(1055)}</li>
    <li><b>Aşırı uyarılabilirlik:</b> nöronların normal afferent uyarıya abartılı ve uzun süren yanıtıdır. ${K8(1055)}</li>
    <li><b>Moleküler aday:</b> NMDA reseptörü, akut yaralanma sonrası kronikleşmede özellikle önemli olabilir; P maddesi ve protein kinaz C de katkıda bulunabilir. ${K8(1055)}</li>
  </ul>

  <h3>Cerrahi sonrası kronik dirençli ağrı (CSDA)</h3>
  <p>CSDA büyük ölçüde gözden kaçan bir sorundur. ${K8(1056)} Ameliyatın tipine göre hastaların %10–65’inde gelişir; bu hastaların %2–10’unda şiddetlidir. ${K8(1056)}</p>
  ${sekil('csda', 'Hangi ameliyattan sonra ne sıklıkta?', `Kesitler ameliyat bölgesini şematik olarak gösterir. Aralıklar kitapta aktarılan sıklıklardır. ${K8(1056)} Sternotomi için tek değer, safra kesesi cerrahisi için yalnız üst sınır verilir. ${K8(1056)}`)}
  <p>CSDA günlük yaşam etkinliklerini kısıtlayabilir. ${K8(1056)}</p>
  <p>Şiddetli akut postoperatif ağrı CSDA’nın önemli bir belirleyicisidir, ancak kesin bir nedensel ilişki kurulmamıştır. ${K8(1056)} Postoperatif hiperaljezi alanı öngörüde daha önemli olabilir. ${K8(1056)} Ameliyat öncesi yoğun ağrı da SSS’yi önceden duyarlılaştırarak hem postoperatif hem kronik ağrıya yatkınlık yaratabilir. ${K8(1056)}</p>
  <p>ABD’de akut ağrı kılavuzları perioperatif analjezi için kurumların sorumluluğunu vurgular. ${K8(1054)} Anestezistlerin geliştirdiği akut ağrı servisi, ameliyathane dışında da perioperatif danışmanlık ve tedavi sağlar. ${K8('1054–1055')}</p>
  <p>Şiddetli ağrı riski nedeniyle ağrı ekibinin ameliyat öncesi değerlendirmeye katılması önerilir; bu katılım postoperatif ağrının sıklığını ve şiddetini azaltabilir. ${K8('1055–1056')} Kronik ağrısı olan cerrahi hasta, “akut” ve “kronik” ağrı servislerinin keyfi ayrımı nedeniyle çoğu zaman iyi hizmet alamaz. ${K8(1055)}</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-etki">
  <h2>Giderilmeyen ağrının akut bedeli</h2>
  <p class="intro">Nosiseptif ileti üç yoldan zarar verebilir: nöroendokrin stres yanıtı, sempatik aktivasyon ve inhibitör spinal refleksler. ${K8('1055–1056')}</p>
  ${sekil('organ', 'Kontrolsüz ağrı hangi organda ne yapar?', K8(1056))}
  <p>Hasarlı dokuda sitokinler, prostaglandinler, lökotrienler ve tümör nekroz faktörü α gibi aracılar, sistemik stres yanıtına eşlik eder. ${K8('1055–1056')} Metabolizma hızlanır, oksijen tüketimi artar ve depolardan enerji kaynakları açığa çıkar. ${K8(1056)} Protein yıkımı ve negatif azot dengesi iyileşmeyi güçleştirir. ${K8(1056)}</p>
  ${tablo('Üç yol ve klinik sonucu', ['Yol', 'Ne olur?', 'Olası sonuç'], [
    ['Nöroendokrin stres', `Kortizol, ACTH, ADH, glukagon, aldosteron, renin, anjiyotensin II ve katekolaminler artar; anabolik hormonlar azalır. ${K8(1056)}`, `Sodyum–su tutulumu; kan şekeri, serbest yağ asidi, keton ve laktat artışı; negatif azot dengesi. ${K8(1056)}`],
    ['Pıhtılaşma ve bağışıklık', `Doğal antikoagülanlar azalır, prokoagülanlar artar, fibrinoliz baskılanır; trombosit reaktivitesi ve plazma viskozitesi artar. ${K8(1056)}`, `Derin ven trombozu, greft yetmezliği, miyokard iskemisi. ${K8(1056)} Cerrahi hasarın ağırlığıyla ilişkili bağışıklık baskılanması artabilir; hiperglisemi buna ve kötü yara iyileşmesine katkıda bulunabilir. ${K8(1056)}`],
    ['Sempatik aktivasyon', `Miyokardın O₂ tüketimi artar. ${K8(1056)} Koroner vazokonstriksiyon ve zayıflayan metabolik vazodilatasyon O₂ sunumunu azaltır. ${K8(1056)}`, `Miyokard iskemisi ve enfarktüsü; gecikmiş gastrointestinal motilite, paralitik ileus. ${K8(1056)}`],
    ['Spinal refleks', `Frenik sinir etkinliği ve gastrointestinal işlev refleksle baskılanır; iskelet kası tonusu artar. ${K8('1055–1056')}`, `Özellikle üst karın ve göğüs cerrahisinden sonra solunum işlevi azalır; yüzeyel soluk ve yetersiz öksürük akciğer komplikasyonuna yatkınlık yaratır. ${K8(1056)}`]
  ])}
  <p>İleusta santral ve yerel inhibitör etkiler birlikte rol oynar. ${K8(1056)} Stres yanıtı cerrahi travmanın derecesiyle orantılıdır ve anestezi tipinden etkilenir. ${K8(1056)} Hormonların ayrıntısı <a href="#/dersler/fizyoloji/79">Fizyoloji 79</a>’dadır. Stres yanıtı, sempatik etkinlik ve spinal refleksler hafiflediğinde komplikasyonlar ve ölüm riski azalabilir, hasta memnuniyeti artabilir. ${K8(1056)}</p>
  <p>Erken dönemde ağrısı, özellikle sürekli epidural veya periferik kateterle kontrol edilen hasta rehabilitasyona etkin katılabilir; yaşam kalitesi de iyileşebilir. ${K8(1056)}</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-preventif">
  <h2>Preemptif mi, preventif mi?</h2>
  <p class="intro">Blokajın yoğunluğu ve süresi, girişimin tam zamanından daha önemli olabilir. ${K8(1057)}</p>
  ${sekil('zaman', 'Aynı ameliyat, üç analjezi penceresi', `Eğriler kavramı gösteren şematik modeldir; kitap sayısal bir zaman seyri vermez. ${K8(1057)}`)}
  <div class="cols">
    <div class="card">
      <h3>Preemptif analjezi (eski terim)</h3>
      <p>Cerrahi yaralanmadan önce verilen ve aynı tedavinin cerrahi sonrası verilmesinden daha etkili olan girişimdir. ${K8(1056)} İnsizyon öncesi tek doz, ağrı davranışını ilacın beklenen süresinin ötesinde azaltmaz. ${K8(1057)} Afferent blok kalkınca hasar santral duyarlılaşmayı yeniden başlatabilir. ${K8(1057)} Klinik araştırmalar olumsuz sonuçlandığı için bu tanım gözden düşmüştür. ${K8(1057)}</p>
    </div>
    <div class="card">
      <h3>Preventif (önleyici) analjezi</h3>
      <p>Ağrının yol açtığı duyarlılaşmayı kontrol etmek için perioperatif dönemin <b>herhangi bir anında</b> verilen <b>herhangi bir rejimdir</b>. ${K8(1057)} Preoperatif, intraoperatif ve postoperatif tedaviyi birlikte kapsar. ${K8(1057)}</p>
    </div>
  </div>
  <p>Literatürdeki tanımlar giderek genişler: yalnız insizyon öncesi; yalnız insizyonel hasarı kapsayan intraoperatif dönem; insizyonel ve inflamatuar hasarı kapsayan intraoperatif ile postoperatif dönem; bütün perioperatif dönem. ${K8(1057)} İlk iki dar tanım, çalışmalarda etki bulunamamasına katkıda bulunmuş olabilir. ${K8(1057)}</p>
  <ul>
    <li>Kesiden önce yapılsa bile eksik veya yetersiz girişim preventif sayılmaz. ${K8(1057)}</li>
    <li>İnflamatuar yanıt postoperatif dönemde de duyarlılaşmayı sürdürür; tanım intraoperatif dönemle sınırlanamaz. ${K8(1057)}</li>
    <li>En büyük yarar, zararlı uyarının tam multisegmental blokajı ve bunun postoperatif döneme uzatılmasıyla görülür. ${K8(1057)}</li>
    <li>Önceden ağrısı olan hastada santral duyarlılaşma kesiden önce başlamış olabilir; postoperatif ağrı daha şiddetli seyredebilir. ${K8(1057)}</li>
  </ul>
  <p>Ağrı öyküsü olmayan hastada süreç insizyonla başlayabilir. ${K8(1057)} Mevcut akut veya kronik ağrı ise hem yatan hastada hem günübirlik cerrahide şiddetlenebilir. ${K8(1057)} Duyarlılaşmanın önlenmesi teorik olarak erken hiperaljeziyi ve kronik ağrıyı azaltabilir, iyileşme döneminde yaşam kalitesini artırabilir. ${K8(1057)}</p>
  <p>Deneysel çalışmalar kavramı güçlü biçimde destekler; klinik kanıt ise çoğunlukla yöntem sorunları nedeniyle şüphelidir. ${K8(1054)} Birçok çalışmada tasarım açık değildir ve iki terim birbirine karışır. ${K8(1057)}</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-cokyonlu">
  <h2>Çok yönlü (multimodal) analjezi ve ERAS</h2>
  <p class="intro">Cerrahi ağrıya birden çok mekanizma katkıda bulunduğundan tek bir yöntem yetersiz kalabilir. ${K8(1057)} Farklı hedeflere etki eden ilaçlar birlikte analjeziyi güçlendirebilir ve her birinin yan etkilerini azaltabilir. ${K8(1054)} ${K8(1057)}</p>
  ${sekil('yol', 'Hangi girişim ağrı yolunun neresinde çalışır?', `Halkalar seçilen hedefleri gösterir, akım şematiktir. ${K8(1055)} ${K8('1057–1058')} ${K8('1060–1063')}`)}
  <p>Yaklaşım ilaçtan ibaret değildir: hasta eğitimi ve beklenti yönetimi, lokal infiltrasyon, periferik sinir blokları ve nöroaksiyel analjezi, erken mobilizasyon, enteral beslenme ve stres yanıtının hafifletilmesi birlikte yürür. ${K8(1057)}</p>
  <p>Büyük abdominal veya torakal işlemlerde bu strateji, geleneksel tedaviye göre şunları sağlamıştır: ${K8(1057)}</p>
  <ul>
    <li>Daha az hormonal ve metabolik stres, korunan vücut proteini ${K8(1057)}</li>
    <li>Daha erken ekstübasyon ve daha düşük ağrı skoru ${K8(1057)}</li>
    <li>Daha erken bağırsak işlevi ve yoğun bakımdan çıkış ölçütlerine daha erken ulaşma ${K8(1057)}</li>
  </ul>
  <p>Ameliyat sonrası hızlandırılmış iyileşme (ERAS) programları yatışı kısaltabilir, morbiditeyi ve maliyeti azaltabilir, güvenliği koruyarak memnuniyeti artırabilir. ${K8(1057)} Çocuklarda ilgi artsa da uygulama erişkinlerde daha yaygındır. ${K8(1057)}</p>
  <p>ERAS’ta çok yönlü analjezinin anahtarı, nonopioidlerle opioid gereksinimini ve yan etkilerini en aza indirmektir. ${K8(1057)} Yaygınlaşması disiplinler arası iş birliği, ek kaynak ve genişletilmiş bir ağrı servisi ister. ${K8('1057–1058')} Protokollerin kendisi <a href="#/dersler/klinik/24a">Klinik 24a</a> ve <a href="#/dersler/klinik/24c">24c</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-hka">
  <h2>İntravenöz hasta kontrollü analjezi (İV HKA)</h2>
  <p class="intro">HKA bir negatif geri besleme döngüsüdür: ağrı duyan hasta düğmeye basar, ağrısı azalan hasta basmaz. ${K8(1058)} Döngü bozulursa aşırı sedasyon ve solunum depresyonu gelişebilir. ${K8(1058)}</p>
  ${sekil('hka', 'Talep dozu, kilit süresi ve bazal infüzyon', `Tek kompartmanlı öğretim modeli; yatay bölgeler ve eğri ölçülmüş plazma düzeyi değildir. ${K8(1059)} Talep dozu ve kilit aralığı Tablo 81.1’den alınmıştır. ${K8(1059)} Zaman ekseni, 4 saatlik kayıt sınırını örnekler. ${K8(1058)} Model doz hesaplamak için kullanılmaz. ${K8('1058–1059')}`)}

  <p>Tedaviyi seçerken hastanın tercihlerini, sistemik ve rejyonal yöntemlerin kişiye özgü yarar ve risklerini birlikte değerlendirin. ${K8(1058)} Çocuklarda, obezitede, opioid toleransında ve obstrüktif uyku apnesinde anatomik, fizyolojik, farmakolojik ve psikososyal gereksinimler değişebilir. ${K8(1054)}</p>
  <h3>Neden opioid, neden titrasyon?</h3>
  <p>Opioidler postoperatif analjezinin köşe taşıdır. ${K8(1058)} Periferik reseptörler de rol oynayabilir. ${K8(1058)} Opioidler etkilerini başlıca SSS’deki μ reseptörleriyle gösterirler; kuramsal olarak analjezik tavanları yoktur. ${K8(1058)} Gerçek sınırı tolerans ile bulantı, kusma, sedasyon ve solunum depresyonu çizer. ${K8(1058)} Reseptör düzeyi <a href="#/dersler/farmakoloji/10a">Farmakoloji 10a</a>’dadır.</p>
  <p>Sistemik tedavide en sık oral ve İV yollar seçilir. ${K8(1058)} Subkutan, transkutan, transmukozal ve intramüsküler (İM) uygulama da mümkündür. ${K8(1058)} Oral alımı tolere edemeyen hastada parenteral uygulama gerekebilir. ${K8(1058)}</p>
  <p>Doz, serum düzeyi ve analjezi arasındaki ilişki hastadan hastaya, aynı hastada da zamanla değişir. ${K8(1058)} İM yolda serum düzeyi İV yola göre daha değişkendir. ${K8(1058)} “Lüzumu halinde” (PRN) reçete, uygulama gecikmesiyle birlikte bu değişkenliği karşılayamaz. ${K8(1058)} HKA ile hasta kendi gereksinimine göre titrasyon yapar, böylece farmakokinetik ve farmakodinamik farklılıkların etkisi azalabilir. ${K8(1058)}</p>
  <p>Orta–şiddetli ağrıda parenteral yol, oral yoldan daha hızlı ve güvenilir başlar. ${K8(1058)} Ağrı dengelenip oral alım başlayınca oral tedaviye geçilir. ${K8(1058)}</p>

  <h3>Pompanın üç ayarı</h3>
  <ul>
    <li><b>Talep (bolus) dozu.</b> Azsa analjezi yetersiz kalır, fazlaysa solunum depresyonu riski artar. ${K8(1058)} En uygun talep dozu kesinleşmemiştir. ${K8(1058)} Opioid kullanmamış hastada veriler morfin için 1 mg, fentanil için 40 µg’ı düşündürür. ${K8(1058)} Klinikte fentanil genellikle daha az, 10–20 µg verilir. ${K8('1058–1059')}</li>
    <li><b>Kilit süresi.</b> Pompanın güvenlik özelliğidir. ${K8(1059)} Uzunsa etkinlik düşer; kısaysa hasta önceki dozun etkisini tam hissetmeden yeni bir doz alabilir ve yan etkiler artabilir. ${K8(1059)} Çoğu 5–10 dakikadır. ${K8(1059)} En uygun süre bilinmez; bu aralıkta değiştirmenin analjezi ya da yan etkiye etkisi gösterilmemiştir. ${K8(1059)}</li>
    <li><b>Bazal infüzyon.</b> Opioid kullanmamış erişkinde rutin önerilmez: analjeziyi, uykuyu ve derlenmeyi iyileştirmez; opioid dozunu ve solunum olaylarını artırır. ${K8(1059)} Opioid toleranslı ya da pediatrik hastada yararlı olabilir. ${K8(1059)}</li>
  </ul>

  ${tablo(`İV HKA rejimleri ${K8(1059)}`, ['İlaç (konsantrasyon)', 'Bolus', 'Kilit (dk)', 'Devamlı infüzyon'], [
    ['<b>Morfin</b> (1 mg/mL), erişkin', '0,5–2,5 mg', '5–10', '—'],
    ['Morfin, pediatrik', '0,01–0,03 mg/kg (en çok 0,15 mg/kg/sa)', '5–10', '0,01–0,03 mg/kg/sa'],
    ['<b>Fentanil</b> (0,01 mg/mL), erişkin', '10–20 µg', '4–10', '—'],
    ['Fentanil, pediatrik', '0,5–1 µg/kg (en çok 4 µg/kg/sa)', '5–10', 'Baskıdaki değer şüpheli; nota bakın'],
    ['<b>Hidromorfon</b> (0,2 mg/mL), erişkin', '0,05–0,25 mg', '5–10', '—'],
    ['Hidromorfon, pediatrik', '0,003–0,005 mg/kg (en çok 0,02 mg/kg/sa)', '5–10', '0,003–0,005 mg/kg/sa'],
    ['<b>Alfentanil</b> (0,1 mg/mL)', '0,1–0,2 mg', '5–8', '—'],
    ['<b>Metadon</b> (1 mg/mL)', '0,5–2,5 mg', '8–20', '—'],
    ['<b>Oksimorfon</b> (0,25 mg/mL)', '0,2–0,4 mg', '8–10', '—'],
    ['<b>Sufentanil</b> (0,002 mg/mL)', '2–5 µg', '4–10', '—'],
    ['<b>Buprenorfin</b> (0,03 mg/mL) *', '0,03–0,1 mg', '8–20', '—'],
    ['<b>Nalbufin</b> (1 mg/mL) *', '1–5 mg', '5–15', '—'],
    ['<b>Pentazosin</b> (10 mg/mL) *', '5–30 mg', '5–15', '—']
  ])}
  <p>* Agonist–antagonist. ${K8(1059)} Aksi yazılmadıkça dozlar erişkin içindir. ${K8(1059)} Gerekirse önce titre edilen İV yükleme dozuyla analjezi sağlanır. ${K8(1059)} Yaşlıda ve riskli hastada doz küçültülür. ${K8(1059)}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitap pediatrik fentanil infüzyonunu 0,003–0,005 “µxg/kg/saat” olarak basar; sayısal aralık hidromorfon satırıyla aynı, birim ise belirsizdir. ${K8(1059)} Dizgi hatası olası olduğundan bu değeri doz olarak kullanmayın. ${K8(1059)}</div>

  <h3>PRN opioide göre ne kazandırır?</h3>
  ${tablo('İV HKA ile PRN opioid karşılaştırması', ['Sonuç', 'Bulgu'], [
    ['Analjezi ve hasta memnuniyeti', `HKA’da daha iyi ${K8(1059)}`],
    ['Opioid tüketimi ve kaşıntı', `HKA’da daha fazla ${K8(1059)}`],
    ['İstenmeyen olayların genel sıklığı', `Fark yok ${K8('1059–1060')}`],
    ['Solunum depresyonu', `Seyrek (yaklaşık %1,5); PRN sistemik veya nöroaksiyel opioidden sık değil ${K8(1060)}`],
    ['Maliyet', `Ucuz olup olmadığı açık değil ${K8(1059)}`]
  ])}
  <p>Hastalar genellikle İV, İM veya subkutan PRN opioid yerine İV HKA’yı tercih eder. ${K8(1059)} Memnuniyette kontrol duygusu ve hemşireden ilaç istemek zorunda kalmamak da rol oynar; bu yüzden ölçümü karmaşıktır. ${K8('1059–1060')} Geleneksel yöntemlere üstünlük yalnız İV yola özgü değildir: HKA oral, subkutan, iyontoforetik, paravertebral ve epidural de uygulanabilir. ${K8(1054)}</p>
  <p><b>Solunum depresyonunu kolaylaştıranlar:</b> bazal infüzyon, ileri yaş, birlikte verilen sedatif–hipnotik, obstrüktif uyku apnesi (OSA) gibi eşlik eden solunum hastalıkları ve programlama ya da uygulama hatası. ${K8(1060)} Cihaz nispeten sorunsuzdur; sorunların çoğu kullanıcı veya operatörden kaynaklanır. ${K8(1058)}</p>
  ${sekil('pompa', 'Yatak başında HKA: neyi kontrol edersiniz?', K8(1058))}
  <p>Günlük izlemde yazılı istemi, uygulama kaydını ve hastanın klinik yanıtını birlikte gözden geçirin. ${K8(1058)} Bu izlem başlıkları hem sistemik opioid hem rejyonal analjezi için geçerlidir. ${K8(1058)}</p>
  ${tablo(`Postoperatif analjezide izlem ve kayıt ${K8(1058)}`, ['Başlık', 'Kaydedilecekler'], [
    ['İlaç ve pompa', 'İlaç, konsantrasyon, doz; talep dozu, kilit, bazal hız; verilen toplam miktar, başarılı ve başarısız istekler; 1 ve 4 saatlik limitler; eklenen analjezikler'],
    ['Rutin izlem', 'Sıcaklık, nabız, kan basıncı, solunum hızı, ortalama ağrı skoru; dinlenirken ve hareketle ağrı skoru; ağrının dinmesi'],
    ['Yan etki', 'Hipotansiyon, bradikardi, taşikardi; solunum hızı ve <b>sedasyon düzeyi</b>; bulantı–kusma, kaşıntı, idrar retansiyonu'],
    ['Nörolojik muayene', 'Motor blok veya işlev, duyusal seviye, epidural hematom bulgusu'],
    ['Talimatlar', 'Yan etki tedavisi; eşzamanlı SSS depresanları; hekimin aranacağı sınırlar; 24 saat/7 gün iletişim; pompa arızasında acil analjezi']
  ])}
</section>

<section class="wrap blk ders-sec" id="ag03a-nnt">
  <h2>NNT grafiği nasıl okunur?</h2>
  <p class="intro">Orta–şiddetli postoperatif ağrıda NNT, plaseboya kıyasla bir ek hastada %50’den fazla rahatlama elde etmek için tedavi edilmesi gereken hasta sayısıdır. ${K8('1060–1061')} Bu sonlanım için <b>ortalama NNT küçüldükçe etkinlik artar</b>. ${K8('1060–1061')}</p>
  ${sekil('nnt', 'Tek doz analjeziklerin etkinlik sıralaması', `Noktalar ortalama NNT’yi, çizgiler %95 güven aralığını gösterir. ${K8(1060)} İlaç simgeleri şematiktir. Dar görünümde Oksi. oksikodonu, Kod. kodeini, A. asetaminofeni belirtir. Tam adı ve dozu görmek için satırı seçin. ${K8('1060–1061')}`)}
  ${tablo(`Tek doz analjeziklerde NNT ${K8(1060)}`, ['İlaç ve doz', 'NNT', '%95 GA'], [
    ['Diklofenak 100 mg PO', '1,9', '1,6–2,2'],
    ['Selekoksib 400 mg PO', '2,1', '1,8–2,5'],
    ['Diklofenak 50 mg PO', '2,3', '2,3–2,7'],
    ['İbuprofen 600 mg PO', '2,4', '1,9–3,3'],
    ['Oksikodon 15 mg PO', '2,4', '1,5–4,9'],
    ['Oksikodon 5 mg + asetaminofen 325 mg PO', '2,5', '2,0–3,2'],
    ['Ketorolak 10 mg PO', '2,6', '2,3–3,1'],
    ['Naproksen 550 mg PO', '2,7', '2,3–3,3'],
    ['Morfin 10 mg İM', '2,9', '2,6–3,6'],
    ['Ketorolak 30 mg İM', '3,4', '2,5–4,9'],
    ['Selekoksib 200 mg PO', '3,5', '2,9–4,4'],
    ['Asetaminofen 1000 mg PO (Şekil 81.1)', '3,8', '3,4–4,4'],
    ['Aspirin 1000 mg PO', '4,0', '3,2–5,4'],
    ['Kodein 60 mg + asetaminofen 600–650 mg PO', '4,2', '3,4–5,3'],
    ['Aspirin 600–650 mg PO', '4,4', '4,0–4,9'],
    ['Tramadol 100 mg PO', '4,8', '3,8–6,1'],
    ['Gabapentin 600 mg PO', '11', '6,0–35'],
    ['Kodein 60 mg PO', '16,7', '11,0–48,0']
  ])}
  <div class="note plain"><b>Atlas notu.</b> Kitabın Tablo 81.2’si asetaminofen dozunu 100 mg basar, ancak Şekil 81.1 1000 mg gösterir. ${K8('1060–1061')} Ders, grafikteki 1000 mg etiketini kullanır. ${K8('1060–1061')}</div>
  <p>PO oral, İM intramüsküler uygulamayı belirtir. ${K8(1060)} Üç karşılaştırma yapın.</p>
  <ul><li>İlk olarak, tek doz oral NSAİİ’lerin birçoğu İM 10 mg morfinle aynı bölgededir. ${K8(1060)}</li><li>Selekoksib 200 mg’dan 400 mg’a çıkınca NNT 3,5’ten 2,1’e iner. ${K8(1060)}</li><li>Tek başına kodein için güven aralığı 11–48 kadar geniştir. ${K8(1060)}</li></ul>
  <p>Şekil 81.1 ayrıca ibuprofen 400 mg, asetaminofen 1000 mg + kodein 60 mg, valdekoksib 20 ve 40 mg ile rofekoksib 50 mg gösterir; bunların %95 GA’ları grafikten okunduğunda yaklaşık 1,3–2,9 arasındadır. ${K8(1061)} Koksiblerin ayrıntıları <a href="#/dersler/farmakoloji/10d">Farmakoloji 10d</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-nsaii">
  <h2>NSAİİ: yarar, kanama, böbrek ve kemik</h2>
  <p class="intro">NSAİİ’ler siklooksijenazı, dolayısıyla periferik duyarlılaşmanın aracısı prostaglandinleri baskılar; spinal COX inhibisyonu da analjeziye katılabilir. ${K8(1060)} Enzim ve ilaç ayrıntısı <a href="#/dersler/farmakoloji/10c">Farmakoloji 10c</a>’dedir.</p>
  ${sekil('cox', 'Enzimi seçin, dokudaki sonucu izleyin', `Şematik gösterim. ${K8('1060–1061')}`)}
  <p>Oral veya parenteral uygulanabilen NSAİİ’ler opioidlerden ve lokal anesteziklerden farklı bir mekanizmayla analjezi sağlar. ${K8(1060)} Yapısal COX-1 hemostaz ve mide mukozasının korunmasına, inflamasyonla indüklenebilen COX-2 ise ağrı ve ateşe katılır. ${K8(1060)}</p>
  <p>Tek başına hafif–orta ağrıda etkilidir, orta–şiddetli ağrıda opioide eklenir. ${K8(1060)} Opioidli İV HKA’ya eklendiğinde NSAİİ’ler ağrı skorunu istatistiksel olarak anlamlı, ama muhtemelen klinik olarak önemsiz ölçüde düşürür. ${K8(1060)} NSAİİ, COX-2 inhibitörü ve asetaminofenin hepsi morfin tüketimini azaltır. <b>Bulantı, kusma ve sedasyonu azaltan yalnız NSAİİ’lerdir.</b> ${K8(1060)}</p>
  ${tablo('NSAİİ güvenliği: soru ve kanıt', ['Soru', 'Kitabın yanıtı'], [
    ['Kanama', `COX-1 ürünü tromboksan A₂ damar daralmasına ve trombosit agregasyonuna aracılık eder. ${K8(1060)} Azalması hemostazı bozabilir. ${K8(1060)} Kanıt belirsizdir: ketorolak sürveyansı ameliyat yeri kanamasında önemli artış göstermemiş, yeni metaanalizler ibuprofen ve ketorolakla perioperatif kanamada artış bulmamıştır. ${K8('1060–1061')} COX-2 inhibitörleri tedavi dozunun üstünde bile trombositleri çok az etkiler. ${K8(1061)} Metaanalizlerde bu ilaçlarla perioperatif kanama artışı görülmemiştir. ${K8('1060–1061')}`],
    ['Böbrek', `Prostaglandinler böbrek damarlarını genişletir, diürez ve natriüreze katkıda bulunur. ${K8(1061)} Risk hipovolemi, anormal böbrek işlevi veya elektrolit bozukluğunda artar. ${K8(1061)} Övolemik ve böbreği normal hastada yalnız geçici, önemsiz bir azalma olabilir; bu hastadan NSAİİ esirgenmemelidir. ${K8(1061)}`],
    ['Mide ve bronş', `COX-1 inhibisyonu gastrointestinal kanamayı kolaylaştırır; COX-2 inhibitöründe komplikasyon daha azdır. ${K8(1061)} Aspirin dahil NSAİİ’ler bronkospazmı artırabilir. ${K8(1061)}`],
    ['Kırık kaynaması', `Osteogenez etkisi tartışmalıdır. ${K8(1060)} Yüksek kaliteli çalışmalarda kaynamama riski artmamıştır; kırık ağrısında kısa süreli kullanılabilir. ${K8(1060)} Asetabulum/kalça kırığı ve kalça protezi sonrası heterotopik ossifikasyonu azaltmak için de kullanılmıştır. ${K8(1060)}`],
    ['Spinal füzyon', `Kitap kısa süreli (&lt;14 gün) normal doz kullanımını güvenli bulur ve ketorolak için &lt;120 mg örneğini verir. ${K8(1060)} Bu örnekte zaman birimi belirtilmemiştir. ${K8('1060–1061')} Ketorolak &gt;120 mg/gün ile kaynamama riskinde artış bildirilmiştir. ${K8('1060–1061')} Omurga cerrahları yine de çekimser olabilir. ${K8('1060–1061')}`],
    ['Anastomoz kaçağı', `İlişki öne süren çalışmaların çoğu kusurlu veya yanlıdır; bir metaanalizde istatistiksel olarak anlamlı artış yoktur. ${K8(1061)}`]
  ])}
  <h3>COX-2 inhibitörü ve kalp</h3>
  <p>Uzun süreli kullanım kardiyovasküler riski artırır; rofekoksib bu nedenle çekilmiştir. ${K8(1061)} Risk ilaca, doza ve hastaya göre değişir. ${K8(1061)} Güçlü COX-2 inhibitörlerinin perioperatif kullanımı koroner baypas gibi yüksek riskli hastada komplikasyonu artırmış, majör kalp cerrahisi dışındaki düşük riskli hastada artırmamıştır. ${K8(1061)}</p>
  <ul>
    <li><b>Selekoksib</b> rofekoksibden daha az COX-2 seçicidir. ${K8(1061)} 24 081 hastalık randomize çalışmada kardiyovasküler güvenlikte ibuprofen ve naproksenden aşağı bulunmamıştır. ${K8(1061)}</li>
    <li>10 873 total eklem artroplastisi hastasında perioperatif NSAİİ, miyokard iskemisinde artışla ilişkili değildi ve yatış süresini kısaltabilirdi. ${K8(1061)}</li>
  </ul>
  <p>İV ibuprofen ve intranazal ketorolak akut postoperatif ağrı için onaylanan yeni formlardır; maliyet sorun olmayı sürdürür. ${K8('1061–1062')}</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-adjuvan">
  <h2>Asetaminofen, gabapentinoid, ketamin ve tramadol</h2>
  <p class="intro">Analjezikleri karşılaştırırken opioid gereksinimiyle birlikte ağrı şiddetindeki değişimi ve yan etkileri de değerlendirin. ${K8('1062–1063')}</p>
  ${sekil('sinaps', 'Bir sinaps, farklı hedefler', `Şematik gösterim; molekül sayıları ölçülmüş değer değildir. ${K8('1062–1063')}`)}

  <h3>Asetaminofen</h3>
  <ul>
    <li>Santral etkilidir: inen serotonerjik yolları etkinleştirir, prostaglandin sentezini baskılar. ${K8(1062)} COX-3 ile ilişkisi belirsizdir. ${K8(1060)}</li>
    <li>Erişkinde önerilen en yüksek doz <b>4 g/gün</b>’dür. ${K8(1062)}</li>
    <li>Eklem artroplastisi çalışmasında İV form (FDA onayı 2011) plaseboya göre ağrıyı ve opioid tüketimini azaltmış, kurtarma morfinine kadar geçen süreyi uzatmış ve memnuniyeti artırmıştır. ${K8(1062)}</li>
    <li>Kalça–diz artroplastisinde 4 çalışma ve 865 hastalık metaanaliz, 1–3. günlerde ağrı, opioid, bulantı ve kusmada azalma bulmuştur; çalışmaların kalitesi sorgulanmıştır. ${K8(1062)}</li>
    <li>İV yol tepe düzeye daha hızlı ulaşır, ancak bunun klinik etkinliği artırdığı gösterilmemiştir. ${K8(1062)} Karar oral alım ve maliyete göre verilir. ${K8(1062)}</li>
  </ul>
  <p>Ateş düşürücü etkisi de olan asetaminofen genellikle başka analjeziklerle birlikte kullanılır. ${K8(1062)} Kitabın aktardığı 2013 verilerinde İV formu benimseyen hastanelerde maliyet artışı kullanım miktarına göre önemli olabilmiştir. ${K8(1062)}</p>

  <h3>Gabapentin ve pregabalin</h3>
  <ul>
    <li>Kalsiyum kanalının α₂δ alt birimine bağlanır; kalsiyum girişini ve uyarıcı nörotransmiter salınımını azaltır. ${K8(1062)}</li>
    <li>Pregabalin daha hızlı emilir; biyoyararlanımı ≥%90, gabapentininki &lt;%60’tır. ${K8(1062)} Kinetik: <a href="#/dersler/farmakoloji/18c">Farmakoloji 18c</a>.</li>
    <li>Gabapentin dinlenirken ve hareketle opioid etkisini artırır, opioid tüketimini ve yan etkisini azaltır; sedasyon ve baş dönmesini muhtemelen artırır. ${K8(1062)}</li>
    <li>Pregabalin metaanalizlerinden biri opioid tüketimi ve ilişkili yan etkilerde azalmaya karşın ağrı yoğunluğunda fark bulmamış; diğeri kısa vadeli ek analjeziye karşılık sersemlik ve görme bozukluğunda artış bildirmiştir. ${K8(1062)}</li>
    <li>Bazı çalışmalarda klinik yarara ilişkin kanıtın kalitesi düşük, ciddi yan etkilerin bildirimi yetersizdir. ${K8(1062)}</li>
    <li>Yanlılık riski düşük çalışmalarda opioid tasarrufu çok azdır. ${K8(1062)} Laparoskopik cerrahide gabapentinoid kullanımı <b>solunum depresyonu</b> artışıyla ilişkilidir. ${K8(1062)} Total kalça artroplastisinde ek analjezi sağlamayabilir. ${K8(1062)} Kullanım bireyselleştirilir. ${K8(1062)}</li>
  </ul>

  <h3>Ketamin</h3>
  <ul>
    <li>Subanestezik (analjezik) dozda NMDA antagonizmasıyla santral duyarlılaşmayı ve opioid toleransını azaltabilir. ${K8(1062)} Genel farmakolojisi <a href="#/dersler/farmakoloji/09c">Farmakoloji 09c</a>’dedir.</li>
    <li>Oral, İV (HKA veya infüzyon), subkutan ve İM verilebilir. ${K8(1062)}</li>
    <li>Sistematik derlemelerde analjezik dozda ketamin ağrı yoğunluğunu, kurtarma analjeziğini, 24 saatlik HKA morfinini ve bulantı–kusmayı azaltmış, az sayıda yan etki bildirilmiştir. ${K8(1062)} İV ketamin özellikle üst batın, toraks ve büyük ortopedik cerrahide yararlıdır. ${K8(1062)} Çocukta da ağrı yoğunluğunu azaltır. ${K8(1062)}</li>
    <li>Analjezik dozda amnestik ve bilişsel etkiler nadirdir. ${K8(1062)} En uygun doz ve süre belirlenmemiştir. ${K8(1062)}</li>
    <li><b>Rasemik ketamin nörotoksiktir; nöroaksiyel kullanımı kesinlikle önerilmez.</b> ${K8(1062)}</li>
  </ul>

  <h3>Tramadol</h3>
  <ul>
    <li>Tramadol ağırlıklı olarak santral etkili sentetik bir opioiddir. ${K8(1062)} Zayıf μ agonistidir, serotonin ve noradrenalin geri alımını inhibe eder; periferik lokal anestezik özelliği de vardır ve brakiyal pleksus bloğuna eklenmiştir. ${K8('1062–1063')} Ayrıntı: <a href="#/dersler/farmakoloji/10b">Farmakoloji 10b</a>.</li>
    <li>μ agonizması ve geri alım inhibisyonunun analjeziye göreceli katkısı kesinleşmemiştir. ${K8(1062)}</li>
    <li>Hafif–orta ağrıda aspirin 650 mg, kodein 60 mg veya ibuprofen 400 mg ile karşılaştırılabilir. ${K8(1063)}</li>
    <li>Asetaminofenle birleştirmek, etkinliği düşürmeden yan etkiyi azaltabilir. ${K8(1063)} HKA’da opioidlere benzer ağrı skoru verir; bulantı–kusma daha çok, kaşıntı daha azdır. ${K8(1063)}</li>
    <li>Üstünlükleri: solunum depresyonu, büyük organ toksisitesi ve motilite baskılanmasının göreceli yokluğu; kuramsal olarak daha düşük kötüye kullanım potansiyeli. ${K8(1063)}</li>
    <li>Yan etkiler (%1,6–6,1): baş dönmesi, sersemlik, terleme, bulantı, kusma, ağız kuruluğu, baş ağrısı. ${K8(1063)}</li>
    <li><b>MAO inhibitörü alanda kontrendikedir;</b> nöbet öyküsü veya kafa içi basınç artışında dikkatli kullanılır. ${K8(1063)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="ag03a-noro">
  <h2>Nöroaksiyel opioid BOS’ta nereye gider?</h2>
  <p class="intro">Tek doz nöroaksiyel opioidin başlangıcını ve süresini belirleyen başlıca etkenlerden biri <b>lipofiliklik</b> derecesidir. ${K8(1063)} Morfin BOS’ta kalıp sefalik yönde yayılır; fentanil BOS’tan hızla temizlenir. ${K8(1063)}</p>
  ${sekil('bos', 'Morfin ve fentanil: 24 saatlik yolculuk', `Yayılım şematiktir; başlangıç ve süre aralıkları kitaptandır. ${K8(1063)}`)}
  <p>Opioid tek başına veya ek analjezik olarak kullanılabilir. ${K8(1063)} İntratekal enjeksiyonda ilaç doğrudan beyin omurilik sıvısına (BOS) ulaşırken epidural aralıktan geçiş kademelidir. ${K8(1063)} Hidrofilik ajanların BOS’ta uzun süre kalması, yukarı yayılımı ve supraspinal yan etkileri artırabilir. ${K8(1063)}</p>
  ${tablo(`Lipofilik ve hidrofilik opioid ${K8(1063)}`, ['Özellik', 'Lipofilik: fentanil, sufentanil', 'Hidrofilik: morfin, hidromorfon'], [
    ['Başlangıç', '5–10 dk', '30–60 dk'],
    ['Süre (değişken)', '2–4 saat', '6–24 saat'],
    ['BOS yayılımı', 'En az', 'Yaygın'],
    ['Etki yeri', 'Spinal ± sistemik', 'Başlıca spinal ± supraspinal'],
    ['Bulantı–kusma, kaşıntı', 'Daha seyrek', 'Daha sık'],
    ['Solunum depresyonu', 'Başlıca erken; gecikmiş tip çok az', 'Erken (&lt;6 saat) ve geç (&gt;6 saat) olabilir']
  ])}
  <p><b>Seçim:</b> ayaktan cerrahide hızlı başlayan, 4 saatten kısa süren intratekal lipofilik opioid işe yarar. ${K8(1063)} Hidrofilik opioid yatan ve <b>monitörize</b> hastada yararlı olabilir. ${K8(1063)} Tek doz lipofilik opioidin etkisinin ne kadarının spinal, ne kadarının sistemik olduğu kesin değildir. ${K8(1063)}</p>

  <h3>Epidural uygulamada iki klinik karar</h3>
  <ul>
    <li><b>Fentanili seyreltin.</b> 50–100 µg’ı en az 10 mL koruyucusuz salinle vermek, muhtemelen ilk yayılım ve difüzyonu artırarak başlangıcı hızlandırır ve süreyi uzatır. ${K8(1063)}</li>
    <li><b>Kateter insizyona uymuyorsa hidrofilik opioid düşünün.</b> Torakal cerrahide lomber kateterden verilen tek doz epidural morfin buna örnektir. ${K8(1063)}</li>
  </ul>
  ${tablo(`Nöroaksiyel opioid dozları ${K8(1064)}`, ['İlaç', 'İntratekal tek doz', 'Epidural tek doz', 'Epidural infüzyon'], [
    ['Fentanil', '5–25 µg', '50–100 µg', '25–100 µg/sa'],
    ['Sufentanil', '2–10 µg', '10–50 µg', '10–20 µg/sa'],
    ['Alfentanil', '—', '0,5–1 mg', '0,2 mg/sa'],
    ['Morfin', '0,1–0,3 mg', '1–5 mg', '0,1–1 mg/sa'],
    ['Hidromorfon', '—', '0,5–1 mg', '0,1–0,2 mg/sa'],
    ['Yavaş salınımlı morfin', 'Önerilmez', '5–15 mg', 'Önerilmez']
  ])}
  <p>Dozlar opioidin tek başına kullanımı içindir; tablo sürekli intratekal infüzyon dozu vermez. ${K8('1063–1064')} Yaşlıda ve servikal veya torakal enjeksiyonda daha düşük doz yetebilir. ${K8('1063–1064')} Yavaş salınımlı morfin için ürün bilgisine bakılır. ${K8('1063–1064')}</p>
  <p>Opioid hangi yoldan verilirse verilsin solunum depresyonu sıklığı belirgin farklı değildir; uygun izlem her yolda gerekir. ${K8(1054)} Epidural ve periferik teknikler, özellikle lokal anestezikle, sistemik opioidden üstün analjezi sağlar ve morbidite ile mortaliteyi azaltabilir. ${K8(1063)} Antikoagülan alan hastada risk–yarar ayrıca tartılır. ${K8(1063)}</p>
  <h3>İlk günlerde analjezi nasıl değişir?</h3>
  <p>Kitabın aktardığı karşılaştırmada epidural grupta ortalama görsel analog ağrı skoru (VAS) her gün daha düşüktür. ${K8(1064)}</p>
  ${sekil('vas', 'Parenteral opioid ve epidural analjezi', `Şekil 81.2’deki işaretlerin konumları yaklaşık, gözlem sayıları basılı değerlerdir. Uygulama yolları şematik olarak gösterilmiştir. ${K8(1064)}`)}
  <p>Yüksek riskli hastalarda epidural analjezi bağırsak işlevinin dönüşünü kolaylaştırabilir ve solunum, pıhtılaşma ve kardiyovasküler komplikasyonları azaltabilir. ${K8(1054)} Etki kateterin kesi düzeyine, tedavi süresine ve lokal anestezik ya da opioid seçimine göre değişebilir. ${K8(1054)} Her hasta için yarar ve risk ayrı tartılır, izlem protokolü uygulanır. ${K8(1054)}</p>
  <p>Devamlı epidural rejimler <a href="#/dersler/agri/03b">Ders 03b</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Her önermeyi ayrı değerlendirin, sonra gerekçeyi açın.</p>
  <div data-viz="mtf" data-q="ag03a-1"></div>
  <div data-viz="mtf" data-q="ag03a-2"></div>
  <div data-viz="mtf" data-q="ag03a-3"></div>
</section>

<section class="wrap blk ders-sec" id="ag03a-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Obstrüktif uyku apnesi olan, daha önce opioid kullanmamış yaşlı bir hastada torakotomi için nasıl bir plan kurarsınız? İnsizyon öncesi tek doz analjeziyi ve sonrasında bazal infüzyonlu İV morfin HKA seçeneğini tartışın. ${K8(1056)} ${K8(1057)} ${K8('1059–1060')}</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Riski tanımla.</strong> Torakotomi sonrası kronik ağrı %22–67’dir. ${K8(1056)} Ameliyat öncesi ağrının şiddetini sorun. ${K8(1056)} Göğüs cerrahisinde refleks frenik inhibisyon ve yetersiz öksürük akciğer komplikasyonuna zemin hazırlar. ${K8(1056)}</li>
    <li><strong>Tek dozu düzelt.</strong> Preemptif tek doz, etki süresinin ötesinde yarar sağlamaz. ${K8(1057)} Yoğun, multisegmental ve postoperatif döneme uzanan preventif plan kurun. ${K8(1057)}</li>
    <li><strong>Çok yönlü temel.</strong> Kontrendikasyon yoksa rejyonal teknik, asetaminofen (en çok 4 g/gün) ve NSAİİ. ${K8('1060–1063')} Önce volüm durumunu ve böbrek işlevini kontrol edin. ${K8('1060–1063')} Toraks cerrahisinde subanestezik ketamin düşünülebilir. ${K8('1060–1063')}</li>
    <li><strong>HKA’yı güvenli programla.</strong> Opioid kullanmamış erişkin için bildirilen 1 mg morfin talebini yaşlı ve riskli hastaya göre azaltın. ${K8('1058–1059')} Morfin için kilit aralığı 5–10 dk’dır. ${K8('1058–1059')} Bazal infüzyon koymayın. ${K8('1058–1059')}</li>
    <li><strong>Solunum riskini topla.</strong> İleri yaş, OSA, bazal infüzyon ve sedatifler solunum depresyonu riskini artırabilir. ${K8(1060)} Gabapentinoid gereksinimini bireysel değerlendirin. ${K8(1062)}</li>
    <li><strong>Nöroaksiyel morfin seçilirse.</strong> Lomber kateterden de işe yarar; ancak 6 saatten sonra da solunum depresyonu yapabilir. ${K8('1063–1064')} Daha düşük doz gerekebilir, hastayı monitörize yatakta izleyin. ${K8('1063–1064')}</li>
    <li><strong>İzle ve belgele.</strong> Solunum hızı, sedasyon düzeyi, hareketle ağrı, pompa kayıtları, aranacak kişi ve arıza planı. ${K8(1058)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Omurilik ve BOS’u çizin. ${K8(1063)} Lomber enjeksiyon noktasından fentanilin BOS’tan hızlı temizlenmesini, morfinin beyin sapına yükselişini gösterin. ${K8(1063)} Altına başlangıç (5–10 ve 30–60 dk) ve süre (2–4 ve 6–24 saat) çubuklarını ekleyin. ${K8(1063)}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) NNT 2,4 ile 4,4 arasındaki fark hastaya nasıl anlatılır? ${K8(1060)} (2) Spinal füzyon sonrası ketorolak verir misiniz? ${K8('1060–1061')} (3) Epidural fentanil neden en az 10 mL koruyucusuz salinle seyreltilir? ${K8(1063)} (4) HKA döngüsü hangi durumda güvenliğini yitirir? ${K8('1058–1060')}</div>
</section>

<section class="wrap blk ders-sec" id="ag03a-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Dorsal boynuzdaki değişim bir saat içinde başlayabilir. ${K8('1055–1056')} CSDA %10–65 sıklıktadır; en yüksek oranlar ampütasyon (%30–83) ve torakotomidedir (%22–67). ${K8('1055–1056')}</li>
    <li>Preventif analjezide yoğunluk ve süre zamanlamadan daha önemli olabilir. ${K8(1057)} İnsizyon öncesi tek dozun yararı beklenen etki süresiyle sınırlıdır. ${K8(1057)}</li>
    <li>İV HKA: morfin 1 mg, kilit 5–10 dk; opioid kullanmamış erişkinde rutin bazal infüzyon yok. ${K8('1058–1060')} Solunum depresyonu yaklaşık %1,5. ${K8('1058–1060')}</li>
    <li>NNT küçüldükçe etkinlik artar: diklofenak 100 mg 1,9; morfin 10 mg İM 2,9; tramadol 100 mg 4,8; kodein 60 mg 16,7. ${K8(1060)}</li>
    <li>NSAİİ’de önce volüm ve böbrek işlevine, sonra doza ve süreye bakılır. ${K8('1060–1061')}</li>
    <li>Gabapentinoidin yararı sorgulanır, solunum depresyonu riski vardır; rasemik ketamin nöroaksiyel verilmez; tramadol MAO inhibitörüyle kontrendikedir. ${K8('1062–1063')}</li>
    <li>Fentanil hızlı başlar, kısa sürer, az yayılır. ${K8(1063)} Morfin geç başlar, 6–24 saat sürer, beyin sapına yükselir ve geç solunum depresyonu yapabilir. ${K8(1063)}</li>
  </ul>
  <div data-viz="tamam" data-modul="agri" data-bolum="03a"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/agri/02b">← Ölüm yörüngeleri, yaşam sonu semptom kontrolü, yaşam desteğinin kesilmesi ve pediatrik palyatif bakım</a>
    <a href="#/dersler/agri/03b">Sonraki: Devamlı epidural/HKEA rejimleri, opioid toleransında eşanaljezik dönüşüm, OSA güvenliği ve Akut Ağrı Servisi (APS) →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Ağrı', onermeler });

  VERI.sorular['ag03a-1'] = soru(1, 'Akut postoperatif ağrının kronikleşmesi ve preventif analjezi hakkında:', 'K8 C2 B81 · Duyarlılaşma ve preventif analjezi', [
    { t: 'Kötü kontrol edilen akut ağrının kronik postoperatif ağrıya kesin nedensel olarak yol açtığı kanıtlanmıştır.', d: false, n: 'Yanlış. Akut ağrının şiddeti önemli bir belirleyicidir, ancak kesin nedensel ilişki kurulmamıştır [[K8 C2 s. 1056]].' },
    { t: 'Zararlı uyaran, dorsal boynuzda bir saat içinde yeni gen ifadesine yol açabilir.', d: true, n: 'Doğru. Bu değişiklik aynı zaman diliminde ağrı davranışını değiştirmeye yeter [[K8 C2 s. 1055]].' },
    { t: 'Preventif analjezinin tanımı, tedavinin cerrahi insizyondan önce başlamış olmasını gerektirir.', d: false, n: 'Yanlış. Perioperatif dönemin herhangi bir anında verilen, duyarlılaşmayı kontrole yönelik rejimleri kapsar [[K8 C2 s. 1057]].' },
    { t: 'İnsizyon öncesi verilen tek doz analjezik, ağrı davranışını ilacın beklenen etki süresinin ötesinde azaltmaz.', d: true, n: 'Doğru. Afferent blok kalktığında cerrahi hasar santral duyarlılaşmayı yeniden başlatabilir [[K8 C2 s. 1057]].' },
    { t: 'Periferik duyarlılaşmada nosiseptörün aktivasyon eşiği yükselir.', d: false, n: 'Yanlış. Eşik düşer; uyarıyla oluşan ve spontan deşarj artar [[K8 C2 s. 1055]].' }
  ]);

  VERI.sorular['ag03a-2'] = soru(2, 'İntravenöz hasta kontrollü analjezi ve nonopioid analjezikler hakkında:', 'K8 C2 B81 · HKA ve nonopioidler', [
    { t: 'PRN opioide göre İV HKA’da opioid tüketimi ve kaşıntı daha fazladır.', d: true, n: 'Doğru. Analjezi ve memnuniyet de daha iyidir; istenmeyen olayların genel sıklığında fark bulunmamıştır [[K8 C2 s. 1059]].' },
    { t: 'Opioid kullanmamış erişkinde gece bazal infüzyonu eklemek uyku düzenini iyileştirir.', d: false, n: 'Yanlış. Uyku, analjezi veya derlenme iyileşmez; opioid dozu ve solunum olayları artar [[K8 C2 s. 1059]].' },
    { t: 'Daha düşük NNT, daha yüksek analjezik etkinlik anlamına gelir.', d: true, n: 'Doğru. Bu NNT, %50’den fazla ağrı azalması için tedavi edilmesi gereken hasta sayısıdır [[K8 C2 s. 1060]].' },
    { t: 'Opioidli İV HKA’ya eklenen NSAİİ’ler opioide bağlı bulantı, kusma ve sedasyonu azaltır.', d: true, n: 'Doğru. Bütün nonopioid rejimler morfin tüketimini azaltmış, bu yan etkileri ise yalnız NSAİİ’ler azaltmıştır [[K8 C2 s. 1060]].' },
    { t: 'Laparoskopik cerrahide gabapentinoid kullanımı artmış solunum depresyonu oranlarıyla ilişkilidir.', d: true, n: 'Doğru. Yanlılık riski düşük çalışmalarda opioid tasarrufu da çok azdır [[K8 C2 s. 1062]].' }
  ]);

  VERI.sorular['ag03a-3'] = soru(3, 'Nöroaksiyel opioidler ve analjezik adjuvanlar hakkında:', 'K8 C2 B81 · Nöroaksiyel opioid, ketamin ve tramadol', [
    { t: 'İntratekal morfinin analjezik etkisi fentanilinkinden daha geç başlar.', d: true, n: 'Doğru. Hidrofilik opioidler 30–60, lipofilik opioidler 5–10 dakikada etki gösterir [[K8 C2 s. 1063]].' },
    { t: 'Rasemik ketamin, opioid tasarrufu sağlamak için intratekal yolla güvenle verilebilir.', d: false, n: 'Yanlış. Rasemik karışımlar nörotoksiktir; nöroaksiyel kullanımları kesinlikle önerilmez [[K8 C2 s. 1062]].' },
    { t: 'Tramadol, monoamin oksidaz inhibitörü alan hastada kontrendikedir.', d: true, n: 'Doğru. Nöbet öyküsü veya artmış kafa içi basınçta da dikkatli kullanılır [[K8 C2 s. 1063]].' },
    { t: 'Nöroaksiyel morfinden sonra solunum depresyonu yalnız ilk 6 saatte görülür.', d: false, n: 'Yanlış. Hidrofilik opioidlerde erken (6 saatten önce) ve geç (6 saatten sonra) solunum depresyonu olabilir [[K8 C2 s. 1063]].' },
    { t: 'Epidural fentanil bolusunu en az 10 mL koruyucusuz salinle seyreltmek analjezi süresini uzatır.', d: true, n: 'Doğru. Başlangıç da hızlanır; muhtemel neden ilk yayılım ve difüzyonun artmasıdır [[K8 C2 s. 1063]].' }
  ]);
})();
