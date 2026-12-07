VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01d-1'] = {
  no: 1, kok: 'Nöropatik ağrıda örüntü ve işlev', kagit: 'Paper B · Ağrı', kaynak: '[[K7 s. 2016–2019]]',
  onermeler: [
    { t: 'CRPS tip 1 tanısında belgelenmiş sinir hasarı aranır.', d: false, n: 'Belgelenmiş sinir hasarı tip 2’yi ayırt eder. [[K7 s. 2017]]' },
    { t: 'Diyabetik polinöropatide propriosepsiyon kaybı yürüyüşü bozabilir.', d: true, n: 'Derin duyu kaybı yürümeyi, yüzeyel duyu kaybı ise tekrarlayan travmaları fark etmeyi güçleştirebilir. [[K7 s. 2017]]' },
    { t: 'Desipraminin antikolinerjik etkileri amitriptilinden daha ağır olma eğilimindedir.', d: false, n: 'Sekonder amin olan desipramin daha az antikolinerjik yan etki yapabilir. [[K7 s. 2016]]' },
    { t: 'Kozaljide korku ve gürültü ağrıyı artırabilir.', d: true, n: 'Sempatik tonusu artıran uyaranlar ağrıyı şiddetlendirebilir. [[K7 s. 2018]]' },
    { t: 'Kronik CRPS’de cerrahi sempatektomi çoğunlukla kalıcı rahatlama sağlar.', d: false, n: 'Rahatlama sıklıkla geçicidir ve yeni bir ağrı sendromu gelişebilir. [[K7 s. 2019]]' },
  ],
};
VERI.sorular['ag01d-2'] = {
  no: 2, kok: 'Zoster ve baş ağrısında zaman', kagit: 'Paper B · Ağrı', kaynak: '[[K7 s. 2019–2024]]',
  onermeler: [
    { t: 'Zoster ağrısı döküntüden 48–72 saat önce başlayabilir.', d: true, n: 'Ağrı sıklıkla veziküller görülmeden önce ortaya çıkar. [[K7 s. 2019]]' },
    { t: 'Epidural steroid enjeksiyonlarının postherpetik nevraljiyi önlediği kanıtlanmıştır.', d: false, n: 'Koruyucu etki kanıtlanmamıştır. [[K7 s. 2020]]' },
    { t: 'Küme baş ağrısında tek atak 30–120 dakika sürebilir.', d: true, n: 'Haftalar süren kümenin içindeki tek atağın süresi 30–120 dakikadır. [[K7 s. 2023]]' },
    { t: 'Klasik migrende aura baş ağrısından önce gelir.', d: true, n: 'Kitap klasik migreni öncü auranın varlığıyla tanımlar. [[K7 s. 2022]]' },
    { t: 'Temporal arteritte oftalmik arter tutulumu görmeyi tehdit eder.', d: true, n: 'Hastalığın ilerlemesi körlüğe yol açabilir. [[K7 s. 2024]]' },
  ],
};
VERI.sorular['ag01d-3'] = {
  no: 3, kok: 'Ağrının kaynağı ve tedavi yolu', kagit: 'Paper B · Ağrı', kaynak: '[[K7 s. 2024–2029]]',
  onermeler: [
    { t: 'TAP bloğuyla rahatlamayan karın ağrısı visseral kökeni kesinleştirir.', d: false, n: 'Lokal anestezik etkiliyken rahatlama olmaması visseral veya santral kökenle uyumludur. [[K7 s. 2025]]' },
    { t: 'Kanser hastasında yeni ağrı tümörden bağımsız olabilir.', d: true, n: 'Kanserle ilişkisiz akut ya da kronik ağrı da değerlendirilir. [[K7 s. 2025]]' },
    { t: 'İntratekal zikonotidin aniden kesilmesi belirgin yoksunluk yapar.', d: false, n: 'Ani kesilmede belirgin yoksunluk beklenmez. [[K7 s. 2026]]' },
    { t: 'Enteral emilimin yetersizliği parenteral tedavi gerekçesidir.', d: true, n: 'Oral ilaç alınabilse bile emilim yetersizse parenteral yol gerekir. [[K7 s. 2025]]' },
    { t: 'Antikonvülzanın kan düzeyi ile analjezik etkinliği birbirinden ayrışabilir.', d: true, n: 'Terapötik kan düzeyi ağrı kontrolüyle örtüşmeyebilir. [[K7 s. 2029]]' },
  ],
};

// Satırın son hücresindeki kaynak işareti aynı ilacın bütün değerlerini kapsar.
function ag01dTablo(baslik, sutunlar, satirlar, sayfa) {
  const satir = ([ilac, ...degerler]) => '<tr><th scope="row">' + ilac + '</th>' +
    degerler.map((deger, i) => '<td data-etiket="' + sutunlar[i + 1] + '">' + deger +
      (i === degerler.length - 1 ? ' [[K7 s. ' + sayfa + ']]' : '') + '</td>').join('') + '</tr>';
  return '<details class="ag01d-tablo"><summary>' + baslik + '</summary><table><thead><tr>' +
    sutunlar.map(ad => '<th scope="col">' + ad + '</th>').join('') + '</tr></thead><tbody>' +
    satirlar.map(satir).join('') + '</tbody></table></details>';
}

const ag01dIlaclar = [
  ag01dTablo('Oral nonopioidler · doz ve aralık', ['İlaç ve grup', 'Başlangıç (saat)', 'Tek doz (mg)', 'Aralık (saat)', 'Günlük üst sınır (mg)'], [
    ['Aspirin · salisilat', '0,5–1', '500–1000', '4', '3600–6000'],
    ['Diflunisal · salisilat', '1–2', '500–1000', '8–12', '1500'],
    ['Kolin magnezyum trisalisilat', '1–2', '500–1000', '12', '2000–3000'],
    ['Parasetamol · p-aminofenol', '0,5', '500–1000', '4', '1200–4000 (tablo değeri)'],
    ['İbuprofen · propiyonik asit türevi', '0,5', '400', '4–6', '3200'],
    ['Naproksen · propiyonik asit türevi', '1', '250–500', '12', '1500'],
    ['Naproksen sodyum · propiyonik asit türevi', '1–2', '275–550', '6–8', '1375'],
    ['İndometazin · indol', '0,5', '25–50', '8–12', '150–200'],
    ['Ketorolak · indol', '0,5–1', '10', '4–6', '40'],
    ['Selekoksib · COX-2 inhibitörü', '3', '100–200', '12', '400'],
  ], 2026),
  ag01dTablo('Oral opioidler · kitaptaki preparat karşılaştırması', ['İlaç', 'Başlangıç (saat)', 'Göreli potens¹', 'Tabloda başlangıç dozu (mg)', 'Aralık (saat)'], [
    ['Kodein', '0,25–1', '20', '30–60', '4'],
    ['Hidromorfon', '0,3–0,5', '0,6', '2–4', '4'],
    ['Hidrokodon²', '0,5–1', '3', '5–7,5', '4–6'],
    ['Oksikodon³', '0,5', '3', '5–10', '6'],
    ['Levorfanol', '1–2', '0,4', '4', '6–8'],
    ['Metadon', '0,5–1', '1', '20', '6–8'],
    ['Propoksifen⁴', '1–2', '30', '100', '6'],
    ['Tramadol', '1–2', '30', '50', '4–6'],
    ['Morfin solüsyonu⁵', '0,5–1', '1', '10', '3–4'],
    ['Uzatılmış salımlı morfin⁵ · MS Contin / Oramorph SR', '1', '1', '15', '8–12'],
    ['Uzatılmış salımlı morfin⁵ · Kadian', '1', '1', '10–20', '12–24'],
    ['Uzatılmış salımlı morfin⁵ · Avinza', '1', '1', '30', '24'],
  ], 2027).replace('</details>', '<p>¹ Göreli potens, K7 tablosunun sütun başlığıdır. [[K7 s. 2027]] ² Listelenen hidrokodon preparatları parasetamol içerir. [[K7 s. 2027]] ³ Oksikodon parasetamol veya aspirinle, ⁴ propoksifen ise bazı preparatlarda parasetamolle birliktedir. [[K7 s. 2027]] ⁵ Listelenen morfin preparatlarının başlıca kullanım alanı kanser ağrısıdır. [[K7 s. 2027]]</p></details>'),
  ag01dTablo('Antidepresanlar · geri alım, yan etki ve doz', ['İlaç', 'Noradrenalin geri alım inhibisyonu', 'Serotonin geri alım inhibisyonu', 'Sedasyon', 'Antimuskarinik etki', 'Ortostatik hipotansiyon', 'Yarı ömür (saat)', 'Günlük doz (mg)'], [
    ['Amitriptilin', '++', '++++', 'Yüksek', 'Yüksek', 'Orta', '30–40', '25–300'],
    ['Bupropion', '+', '+', 'Düşük', 'Düşük', 'Düşük', '11–14', '300–450'],
    ['Sitalopram', '0', '+++', 'Düşük', 'Düşük', 'Düşük', '35', '20–40'],
    ['Klomipramin', '+++', '+++', 'Yüksek', 'Orta', 'Orta', '20–80', '75–300'],
    ['Desipramin', '+++', '0', 'Düşük', 'Düşük', 'Düşük', '12–50', '50–300'],
    ['Doksepin', '+', '++', 'Yüksek', 'Yüksek', 'Orta', '8–24', '75–400'],
    ['Essitalopram', '0', '+++', 'Düşük', 'Düşük', 'Düşük', '27–32', '10–20'],
    ['Fluoksetin', '0', '+++', 'Düşük', 'Düşük', 'Düşük', '160–200', '20–80'],
    ['İmipramin', '++', '+++', 'Orta', 'Orta', 'Yüksek', '6–20', '75–400'],
    ['Nefazodon', '0', '+', 'Düşük', 'Düşük', 'Düşük', '2–4', '300–600'],
    ['Nortriptilin', '++', '+++', 'Orta', 'Orta', 'Düşük', '15–90', '40–150'],
    ['Paroksetin', '0', '+++', 'Düşük', 'Düşük', 'Düşük', '31', '20–40'],
    ['Sertralin', '0', '+++', 'Düşük', 'Düşük', 'Düşük', '26', '50–200'],
    ['Trazodon', '0', '++', 'Yüksek', 'Düşük', 'Orta', '3–9', '150–400'],
    ['Venlafaksin', '+', '+++', 'Düşük', 'Düşük', 'Düşük', '5–11', '75–375'],
  ], 2028),
  ag01dTablo('Antikonvülzanlar · yarı ömür, doz ve kan düzeyi', ['İlaç', 'Yarı ömür (saat)', 'Günlük doz (mg)', 'Terapötik düzey (µg/mL)'], [
    ['Karbamazepin', '10–20', '200–1200', '4–12'],
    ['Klonazepam', '40–30 (kitaptaki sıra)', '1–40', '0,01–0,08'],
    ['Gabapentin', '5–7', '900–4000', '>2'],
    ['Lamotrijin', '24', '25–400', '2–20'],
    ['Fenitoin', '22', '200–600', '10–20'],
    ['Pregabalin', '6', '150–600', '2,8–8,2'],
    ['Topiramat', '20–30', '25–200', 'Bilinmiyor'],
    ['Valproik asit', '6–16', '750–1250', '50–100'],
  ], 2029).replace('</details>', '<p>Kan düzeyi ile ağrı tedavisindeki etkinlik örtüşmeyebilir. [[K7 s. 2029]]</p></details>'),
].join('');

const ag01dNav = [
  ['sinir', 'Nöropati'], ['crps', 'CRPS'], ['zoster', 'Zona'], ['bas', 'Baş ağrısı'],
  ['yuz', 'Şakak ve yüz'], ['karin', 'Karın'], ['kanser', 'Kanser'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Özet'],
];
const ag01dSekil = (ad, baslik) => '<div class="viz"><div class="viz-head"><h3>' + baslik +
  '</h3></div><div data-viz="ag01d_' + ad + '"></div><p class="viz-cap" aria-live="polite"></p></div>';
SAYFALAR['dersler/agri/01d'] = {
  grup: 'dersler', eyebrow: 'Ağrı · Bölüm 1 · Ders 01d',
  baslik: 'Nöropatik ağrı, herpes zoster, baş ağrısı, karın ve kanser ağrısı',
  lede: 'Ağrı nerede başlıyor, ne kadar sürüyor, ona hangi bulgu eşlik ediyor? Bu üç soruyu tanı ve tedavi seçimine bağlayın.',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${ag01dNav.map(([id, ad]) => '<button type="button" data-scroll="ag01d-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="ag01d-sinir"><h2>Nöropatik ağrı ve diyabetik nöropati</h2>
<p class="intro">Ataklar halinde gelen yanıcı, bazen saplanıcı ağrıya çoğu kez hiperpati eşlik eder. [[K7 s. 2016]]</p>
${ag01dSekil('dagilim','Diyabetik polinöropatide eldiven-çorap dağılımı')}
<p>Diyabetik nöropati, kozalji, fantom ekstremite ağrısı ve postherpetik nevralji bu örüntüyü gösterebilir. [[K7 s. 2016]] İnme, omurilik yaralanması ve multipl skleroz da olası nedenlerdir. [[K7 s. 2016]] Kanser ağrısı ve kronik bel ağrısı belirgin bir nöropatik bileşen taşıyabilir. [[K7 s. 2016]]</p>
<p><a href="#/dersler/anatomi/08">Ağrı yollarının anatomisi</a> · <a href="#/dersler/agri/01b">Kronik ağrının mekanizmaları</a></p>
<h3>Tedaviyi ne sınırlar?</h3><ul>
<li><b>İlaç seçimi.</b> Tek yöntem yetersiz kalabilir. [[K7 s. 2016]] Gabapentin veya pregabalin, trisiklik antidepresanlar ve serotonin-noradrenalin geri alım inhibitörleri seçenekler arasındadır. [[K7 s. 2016]] Meksiletin (antiaritmik), klonidin (α₂ agonisti), topikal lidokain veya kapsaisin, nonsteroid antiinflamatuvar ilaçlar (NSAİİ) ve opioidler de kullanılabilir. [[K7 s. 2016]]</li>
<li><b>Tolerans.</b> Trisikliklerde antikolinerjik etkiler kullanımı sınırlayabilir. [[K7 s. 2016]] Sekonder aminler nortriptilin ve desipramin, tersiyer aminler amitriptilin ve imipramine göre daha az veya daha hafif antikolinerjik etki yapabilir. [[K7 s. 2016]]</li>
<li><b>Girişimler.</b> Seçilmiş tablolarda sempatik blok etkilidir. [[K7 s. 2016]] Diğer tedavileri tolere edemeyen veya yanıt alamayan hastada omurilik stimülasyonu, seçilmiş hastada spinal opioid yararlı olabilir. [[K7 s. 2016]]</li></ul>
<h3>Diyabette hangi sinirler etkilenmiş?</h3>
<p>Nöropatik ağrının en sık nedeni olan diyabetik nöropati, önemli bir hastalık yükü ve işlev kaybı doğurur. [[K7 s. 2017]] Kronik hiperglisemiye bağlı anormal protein glikasyonu ve mikroanjiyopati patogenezde rol oynayabilir. [[K7 s. 2017]] Tutulum yaygın, simetrik, fokal veya multifokal olabilir ve periferik duyu ya da motor sinirleri, kraniyal veya otonom sinirleri etkileyebilir. [[K7 s. 2017]]</p>
<ul><li><b>Polinöropati.</b> En sık örüntü, eldiven-çorap dağılımında simetrik uyuşma, parestezi, dizestezi ve ağrıdır. [[K7 s. 2017]] Ağrının şiddeti değişir, bazen ağırdır ve genellikle geceleri artar. [[K7 s. 2017]] Propriosepsiyon kaybı yürüyüşü bozabilir, duyu kusuru tekrarlayan travmatik yaralanmalara yol açabilir. [[K7 s. 2017]]</li>
<li><b>Mononöropati.</b> Tek sinir tutulduğunda düşük el, düşük ayak veya kraniyal sinir felci görülebilir. [[K7 s. 2017]] Başlangıç genellikle anidir ve tablo birkaç hafta içinde kendini sınırlar. [[K7 s. 2017]]</li>
<li><b>Otonom tutulum.</b> İshal, mide boşalmasında gecikme ve özofagus motilite bozukluğu tipik gastrointestinal sonuçlardır. [[K7 s. 2017]] Ortostatik hipotansiyon ve diğer otonom bozukluklar sıktır. [[K7 s. 2017]]</li></ul>
<p>Glisemik kontrolü iyileştirmek ilerlemeyi yavaşlatmayı, semptomatik tedavi ağrıyı azaltmayı hedefler. [[K7 s. 2017]] Orta-ağır ağrıda parasetamol ve NSAİİ genellikle etkisiz kalır, opioidlerin kullanımını riskleri sınırlar. [[K7 s. 2017]] Adjuvanlar önemlidir ve antiepileptik ile trisiklik antidepresanın birlikte kullanılması özellikle etkili olabilir. [[K7 s. 2017]]</p></section>
<section class="wrap blk ders-sec" id="ag01d-crps"><h2>Kompleks bölgesel ağrı sendromu (CRPS)</h2>
<p class="intro">Otonom bulgular her iki tipte de belirgindir ve iki tipi ayıran özellik sinir hasarının belgelenmesidir. [[K7 s. 2017]]</p>
${ag01dSekil('tip','Sinir hasarı belgelenmiş mi?')}
<p>Tip 1 eskiden refleks sempatik distrofi, tip 2 kozalji olarak adlandırılırdı. [[K7 s. 2017]] Bulgular, olası mekanizmalar ve tedavi yanıtı benzerdir. [[K7 s. 2017]] Ağrının her olguda sempatik etkinliğe bağlı olmadığına ilişkin kanıt vardır. [[K7 s. 2017–2018]]</p>
<ul><li><b>Tanı ipuçları.</b> Yanıcı ağrıya hiperaljezi ve allodini eşlik edebilir. [[K7 s. 2018]] Terleme, deri rengi veya sıcaklığındaki değişiklikler ile deri, saç ve tırnaklardaki trofik değişiklikleri arayın. [[K7 s. 2018]] Ekstremitenin gücü ve hareket açıklığı azalabilir. [[K7 s. 2018]]</li>
<li><b>Kimde görülür?</b> Sıklıkla tanınmayan CRPS, yalnız ABD’de yılda en az 50.000 kişiyi etkiler. [[K7 s. 2018]] Çocukluktan ileri yaşa kadar görülebilir ve kadınlarda daha sık olabilir. [[K7 s. 2018]] Tip 2 küçük yaralanmalardan sonra da gelişebilir, sık tetikleyiciler cerrahi, kırık, ezilme ve burkulmadır. [[K7 s. 2018]]</li>
<li><b>Mekanizma.</b> Sempatik ve santral sinir sistemi muhtemelen birlikte rol oynar. [[K7 s. 2018]] Yaralanma sonrası kutanöz innervasyon ile santral ve periferik duyarlılaşma değişebilir. [[K7 s. 2018]] Genetik, inflamatuvar ve psikolojik etkenler de katkıda bulunabilir. [[K7 s. 2018]]</li></ul>
<p><b>Kozalji</b> “yanıcı ağrı” anlamına gelir ve Weir Mitchell tarafından Amerikan İç Savaşı’nda yaralanan askerlerde tanımlanmıştır. [[K7 s. 2018]] Büyük sinirde ateşli silah yaralanması veya başka ağır travma sonrasında ağrı sıklıkla hemen başlar. [[K7 s. 2018]] Allodini, hiperpati, vazomotor ve sudomotor bozukluklar eşlik eder. [[K7 s. 2018]] Korku, kaygı, ışık, ses ve dokunma sempatik tonusu artırarak ağrıyı şiddetlendirebilir. [[K7 s. 2018]]</p>
<p>Süre günlerden aylara uzanabilir ve ağrı kalıcı olabilir. [[K7 s. 2018]] Üst ekstremitede brakiyal pleksus, özellikle median sinir, alt ekstremitede siyatik sinirin tibial bölümü sık etkilenir. [[K7 s. 2018]]</p>
<h3>Tedavide hedef hareketi geri kazandırmaktır</h3>
<ul><li><b>Erken rehabilitasyon.</b> Bazı hastalar kendiliğinden iyileşirken tedavisiz seyir ağır, geri dönüşsüz işlev kaybına ilerleyebilir. [[K7 s. 2018]] İşlevsel ve psikolojik kaybı önlemek için multidisipliner yaklaşım gerekir. [[K7 s. 2018]] Fizik tedavinin merkezinde ağırlıksız aktif hareket ve duyarsızlaştırma çalışmaları vardır. [[K7 s. 2018]]</li>
<li><b>Blokların rolü.</b> Sempatik blok ile intravenöz rejyonal sempatolitik blok benzer etkinlikle fizik tedaviyi kolaylaştırır. [[K7 s. 2018]] Bloklar iyileşmeye veya yanıtın plato çizmesine kadar sürdürülebilir, birçok hasta 3–7 blok gerektirir. [[K7 s. 2018]] Kitap, belirtilerin ilk ayında başlanan tedavide iyileşme olasılığını &gt;%90 olarak bildirir ve gecikmeyle olasılığın düştüğünü belirtir. [[K7 s. 2018–2019]]</li>
<li><b>Stimülasyon.</b> Bazı hastalar transkütan elektriksel sinir stimülasyonundan (TENS) yarar görür. [[K7 s. 2019]] Omurilik stimülasyonu akut ve kronik dönemde etkili olabilir. [[K7 s. 2019]] Akut dönemde fizik tedaviyi tolere etmeyi kolaylaştırmak için tünelli epidural kateterle infüzyon ve perkütan elektrotla uzatılmış stimülasyon denemeleri araştırılmaktadır. [[K7 s. 2019]] Yaralanmış büyük sinir üzerine cerrahi olarak yerleştirilen periferik stimülatör birçok hastaya yarar sağlayabilir. [[K7 s. 2019]]</li>
<li><b>Sempatik etkinliğin sürdürdüğü ağrı.</b> Oral fenoksibenzamin (seçici olmayan α bloker) veya prazosin (α₁ seçici) yararlı olabilir. [[K7 s. 2019]] Ortostatik hipotansiyon gelişebildiğinden doz kademeli artırılır. [[K7 s. 2019]] Antikonvülzanlar ve antidepresanlar da yarar sağlayabilir. [[K7 s. 2019]]</li>
<li><b>Dirençli seyir.</b> Kronik olguda cerrahi sempatektomi sıklıkla geçici rahatlama sağlar, bazen farklı bir ağrı sendromu ortaya çıkar. [[K7 s. 2019]] İlaçlara veya girişimlere dirençli ağrıda monitörizasyon altında intravenöz ketamin infüzyonuna yanıt alınabilir. [[K7 s. 2019]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01d-zoster"><h2>Zona ve postherpetik nevralji</h2>
<p class="intro">Çocuklukta suçiçeği sırasında arka kök gangliyonlarına yerleşen varisella-zoster virüsü latent kalır, yeniden etkinleştiğinde dermatomal ağrı ve döküntü gelişir. [[K7 s. 2019]]</p>
${ag01dSekil('seyir','Ağrıdan döküntü sonrasına')}
<p>En sık T3–L3 dermatomları tutulur ve eritemli zeminde veziküllere çoğunlukla şiddetli ağrı eşlik eder. [[K7 s. 2019]] Ağrı sıklıkla döküntüden 48–72 saat önce başlar, döküntü genellikle 1–2 hafta sürer. [[K7 s. 2019]] Yaşam boyu yaklaşık her üç kişiden biri zona geçirir. [[K7 s. 2019]] Her yaşta görülebilse de ileri yaşta ve bağışıklığı baskılanmış kişilerde daha sıktır, sağlıklı 50 yaş altı hastalarda genellikle kendini sınırlar. [[K7 s. 2019]]</p>
<ul><li><b>Akut dönem.</b> Destek tedavisinde oral analjeziklerle birlikte oral asiklovir, famsiklovir, gansiklovir veya valasiklovir kullanılır. [[K7 s. 2019]] Antiviral tedavi döküntünün süresini kısaltır ve iyileşmeyi hızlandırır. [[K7 s. 2019–2020]] Bağışıklığı baskılanmış hastada dermatom dışına yayılan veziküller dissemine enfeksiyonu düşündürür ve intravenöz asiklovir gerektirir. [[K7 s. 2020]]</li>
<li><b>Döküntü geçtikten sonra.</b> Şiddetli radiküler ağrının sürmesine postherpetik nevralji (PHN) denir. [[K7 s. 2020]] Kitap, 50 yaş üzerindeki hastalarda sıklığı yaklaşık %50 olarak verir. [[K7 s. 2020]] Güçten düşüren ağrı aylar veya yıllar sürebilir ve tedavisi zordur. [[K7 s. 2020]]</li>
<li><b>Önleme kanıtı.</b> Akut dönemde oral kortikosteroidin PHN’yi azaltabileceği tartışmalıdır ve immün baskılanmada viral yayılım riski artabilir. [[K7 s. 2020]] Sempatik blok akut ağrıyı sıklıkla belirgin azaltır, PHN’yi önleyici etkisi ise tartışmalıdır. [[K7 s. 2020]] Bazı çalışmalarda döküntüden sonraki ilk iki ayda başlanan sempatik blokla hastaların %80’ine kadarında PHN’nin düzeldiği bildirilmiştir. [[K7 s. 2020]] Yerleşmiş PHN’de bloklar ve diğer tedaviler genellikle etkisizdir. [[K7 s. 2020]]</li>
<li><b>Semptom kontrolü.</b> Antidepresanlar, antikonvülzanlar ve TENS bazı hastalarda yarar sağlar. [[K7 s. 2020]] Trisiklikler özellikle etkili olabilir, ancak antikolinerjik yan etkiler kullanımı sınırlar. [[K7 s. 2020]] En ağrılı alana uygulanan %5 lidokain yaması, muhtemelen reseptör ve sinir uçlarındaki periferik duyarlılaşmayı azaltarak rahatlatır. [[K7 s. 2020]]</li>
<li><b>Kapsaisin.</b> Krem veya %8 yama yararlı olabilir ve yüksek konsantrasyonlu yama monitörizasyon altında uygulanır. [[K7 s. 2020]] Yamadan bir saat önce ötektik lokal anestezik krem (EMLA) uygulamak kapsaisine bağlı ağrının sıklığını ve şiddetini azaltabilir. [[K7 s. 2020]]</li>
<li><b>Korunma.</b> Epidural steroidin PHN’yi önlediği kanıtlanmamıştır. [[K7 s. 2020]] Kitap, kontrendikasyonu bulunmayan, bağışıklığı yeterli 50 yaş ve üzeri kişiler için zoster aşısını (Shingrix) güçlü biçimde önerir. [[K7 s. 2020]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01d-bas"><h2>Baş ağrısı: atak örüntüsünü okuyun</h2>
<p class="intro">Hemen herkes baş ağrısı yaşar ve çoğu atak tıbbi başvuru gerektirmese de ciddi bir nedeni düşündüren eşlikçi belirti ve bulgular her zaman sorgulanmalıdır. [[K7 s. 2020–2021]]</p>
${ag01dSekil('atak','Atağın yerini, süresini ve eşlikçisini eşleştirin')}
<p>Özellikle migren ile gerilim tipi baş ağrısında belirtiler örtüşebilir. [[K7 s. 2021]]</p>
<details class="ag01d-tablo"><summary>Baş ağrısında ayırıcı tanı</summary><ul>
<li><b>Klasik sendromlar ve damar hastalıkları.</b> Migren, gerilim tipi ve küme baş ağrısının yanında temporal arterit, inme ve venöz trombozu düşünün. [[K7 s. 2021]]</li>
<li><b>Nevraljiler.</b> Trigeminal, glossofaringeal veya oksipital sinir kaynaklı ağrı görülebilir. [[K7 s. 2021]]</li>
<li><b>İntrakraniyal nedenler.</b> Tümör, beyin-omurilik sıvısı kaçağı, psödotümör serebri, menenjit ve anevrizma ayırıcı tanıdadır. [[K7 s. 2021]]</li>
<li><b>Komşu yapılar.</b> Glokom, optik nörit, alerjik veya bakteriyel sinüs hastalığı, temporomandibular eklem hastalığı ve diş hastalıkları baş ağrısıyla başvurabilir. [[K7 s. 2021–2022]]</li>
<li><b>Madde ve sistemik hastalık.</b> Akut madde alımı veya yoksunluğu (kafein, alkol), viral (örneğin influenza), bakteriyel ya da fungal enfeksiyonlar, hipoglisemi, hipoksemi ve hiperkarbi olası nedenlerdir. [[K7 s. 2022]]</li>
<li><b>Diğer nedenler.</b> Travma ve soğuk sıvı yutma gibi soğuk uyaranlar da ağrı oluşturabilir. [[K7 s. 2022]]</li></ul></details>
<h3>Gerilim tipi baş ağrısı</h3><p>Başı bant gibi sıkan ağrıya sıklıkla boyun kaslarında gerginlik eşlik eder. [[K7 s. 2022]] Frontal, temporal veya oksipital yerleşimlidir ve daha çok iki taraflıdır. [[K7 s. 2022]] Şiddeti yavaşça artıp dalgalanır ve saatlerden günlere uzanabilir. [[K7 s. 2022]] Duygusal stres veya depresyon eşlik edebilir. [[K7 s. 2022]] Semptomatik tedavide NSAİİ, parasetamol veya ikisi birlikte kullanılır, kombine preparatlarda kafein de bulunabilir. [[K7 s. 2022]]</p>
<h3>Migren</h3><p>Zonklayıcı ağrıya fotofobi, skotom, bulantı ve kusma eşlik edebilir. [[K7 s. 2022]] Aura geçici, odaksal bir nörolojik belirtidir ve duyusal, motor, görsel ya da koku ile ilişkili olabilir. [[K7 s. 2022]] Kitabın klasik migren tanımında ağrıdan önce aura vardır, yaygın migren tipinde öncü aura görülmez. [[K7 s. 2022]]</p>
<p>Atak 4–72 saat sürer ve genellikle tek taraflıdır, ancak iki taraflı frontotemporal ağrı da olabilir. [[K7 s. 2022–2023]] Çocuklarda iki cinsiyet eşit etkilenirken genç erişkinlerde kadınlar daha sık etkilenir ve aile öyküsü yaygındır. [[K7 s. 2023]] Kokular, kırmızı şarap gibi besin ve içecekler, menstruasyon ve uykusuzluk tetikleyebilir, uyku genellikle ağrıyı hafifletir. [[K7 s. 2023]] Vazomotor işlev, serotonerjik beyin sapı sistemleriyle ilişkili otonom işlev ve trigeminal çekirdek işlevindeki bozukluklar rol oynayabilir. [[K7 s. 2023]]</p>
<ul><li><b>Hızlı atak tedavisi.</b> Kitabın seçenekleri oksijen, 6 mg subkutan sumatriptan, 1 mg intramüsküler veya subkutan dihidroergotamin, 100 mg intravenöz lidokain, 1–2 mg nazal butorfanol ve sfenopalatin gangliyon bloğudur. [[K7 s. 2023]]</li>
<li><b>Diğer uygulama yolları.</b> Zolmitriptan, sumatriptan ve dihidroergotamin nazal sprey şeklinde uygulanabilir. [[K7 s. 2023]] Oral 5-HT₁B/₁D agonistleri arasında almotriptan, frovatriptan, naratriptan, rizatriptan, eletriptan ve sumatriptan sayılır. [[K7 s. 2023]]</li>
<li><b>Profilaksi.</b> β blokerler, kalsiyum kanal blokerleri, valproik asit, amitriptilin ve onabotulinumtoksin A enjeksiyonları kullanılabilir. [[K7 s. 2023]] FDA 2018’de CGRP yolunu hedefleyen erenumab, fremanezumab ve galkanezumabı koruyucu tedavi için onaylamıştır. [[K7 s. 2023]]</li></ul>
<h3>Küme baş ağrısı</h3><p>Tek taraflı, göz çevresinde yanıcı veya oyucu ağrı uykudan uyandırabilir. [[K7 s. 2023]] Her biri 30–120 dakika süren ataklar, 4–8 hafta boyunca günde 1–3 kez yinelenir. [[K7 s. 2023]] Bir yıl süren remisyonlar sık görülür, ancak remisyonsuz kronik seyir de mümkündür. [[K7 s. 2023]]</p>
<p>Gözde kızarıklık ve yaşarma, burun tıkanıklığı, pitoz ve Horner sendromu klasik eşlikçilerdir. [[K7 s. 2023]] Hastaların %90’ı erkektir. [[K7 s. 2023]] Atakta oksijen ve sfenopalatin blok, profilakside lityum, kısa süreli steroid ve verapamil kullanılabilir. [[K7 s. 2023]]</p></section>
<section class="wrap blk ders-sec" id="ag01d-yuz"><h2>Şakakta künt ağrı mı, yüzde elektrik çarpması mı?</h2>
<p class="intro">Temporal arteritte ağrı saatler içinde gelişir, trigeminal nevraljide tek bir ağrı atağı saniyeler ile dakikalar sürer. [[K7 s. 2024]]</p>
${ag01dSekil('yuz','Şakak, yanak ve çenede ağrının yeri')}
${ag01dSekil('temas','Trigeminal sinirin çıkışında damar teması')}
<ul><li><b>Temporal arterit.</b> Ekstrakraniyal arterlerin inflamasyonudur ve ağrı bir ya da iki taraflı olabilir. [[K7 s. 2024]] Hastaların en az %50’sinde şakak tutulur ve saçlı deri çoğunlukla hassastır. [[K7 s. 2024]] Ağrı genellikle künt, bazen saplanıcıdır ve gece veya soğuk havada artabilir. [[K7 s. 2024]] Polimiyalji romatika, ateş ve kilo kaybı sık eşlik eder. [[K7 s. 2024]]</li>
<li><b>Görme riski.</b> Özellikle 55 yaş üzerinde görülür, yıllık insidans yaklaşık 1/10.000’dir ve kadınlarda biraz daha sıktır. [[K7 s. 2024]] Oftalmik arter tutulumu körlüğe yol açabileceğinden erken tanı ve steroid tedavisi önemlidir. [[K7 s. 2024]]</li>
<li><b>Trigeminal nevralji (tic douloureux).</b> Özellikle V2 veya V3 alanında, tek taraflı, elektrik çarpar gibi ağrıyı belirli bir noktaya dokunmak tetikleyebilir. [[K7 s. 2024]] Yüz kaslarında spazm olabilir. [[K7 s. 2024]] Orta ve ileri yaşta görülür, kadın/erkek oranı 2/1’dir. [[K7 s. 2024]] <a href="#/dersler/anatomi/06b">Trigeminal gangliyon ve dalları</a></li>
<li><b>Neden ve tedavi.</b> Beyin sapından çıkışta superior serebellar arterin sinire basısı, multipl skleroz ve serebellopontin köşe tümörü sık nedenlerdir. [[K7 s. 2024]] İlk seçenek karbamazepindir ve agranülositoz riski taşır. [[K7 s. 2024]] Yeterli doz tolere edilemiyorsa özellikle fenitoin veya baklofen eklenebilir. [[K7 s. 2024]] İlaca yanıtsızlıkta gliserol enjeksiyonu, radyofrekans ablasyon, Gasser gangliyonunun balonla kompresyonu ve trigeminal sinirin mikrovasküler dekompresyonu seçeneklerdir. [[K7 s. 2024]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01d-karin"><h2>Kronik karın ağrısında kaynağı ayırın</h2>
<p class="intro">Karın duvarından gelen somatoduysal ağrı, visseral ağrı ve santral kökenli ağrı farklı tedavilere yanıt verebilir. [[K7 s. 2024–2025]]</p>
${ag01dSekil('karin','Blok yanıtından olası kaynağa')}
<p>Ayırıcı epidural blok baskın kaynağı aydınlatabilir, ancak zaman alması ve yorumunun güçlüğü nedeniyle seyrek kullanılır. [[K7 s. 2024]] Karın duvarı kaynağından şüphelenildiğinde ultrason eşliğinde transversus abdominis plan (TAP) bloğu tanı ve tedaviye katkı sağlayabilir. [[K7 s. 2024–2025]] <a href="#/dersler/klinik/23h">Karın duvarı bloklarının anatomisi ve uygulaması</a></p>
<ul><li><b>Duvar kaynaklı ağrı.</b> Anterior kutanöz abdominal sinir bloğu veya karın duvarındaki tetik noktalara enjeksiyon diğer tedavi seçenekleridir. [[K7 s. 2025]]</li>
<li><b>TAP ile rahatlama yoksa.</b> Lokal anesteziğin etki süresince ağrı değişmiyorsa visseral ve santral kökenlerin ikisi de olasıdır. [[K7 s. 2025]]</li>
<li><b>Visseral köken.</b> Çölyak veya splanknik sinir bloğundan yarar görülebilir, ardından splanknik radyofrekans ablasyon düşünülebilir. [[K7 s. 2025]]</li>
<li><b>Santral köken.</b> Danışmanlık ve biyogeribildirim eğitimi içeren multidisipliner tedaviye yanıt alınabilir. [[K7 s. 2025]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01d-kanser"><h2>Kanser ağrısında neden, şiddet ve uygulama yolu</h2>
<p class="intro">Kanserli hastanın ağrısı primer tümörden, metastazdan, sinir basısından, enfeksiyondan veya cerrahi, kemoterapi ve radyoterapiden kaynaklanabilir. [[K7 s. 2025]]</p>
<table class="tbl"><caption>Kanser ağrısında oral analjezik basamakları [[K7 s. 2025]]</caption><thead><tr><th scope="col">Ağrı</th><th scope="col">İlaç grubu</th><th scope="col">K7’deki örnekler</th></tr></thead><tbody>
<tr><th scope="row">Hafif</th><td>Nonopioid</td><td>Aspirin, parasetamol veya NSAİİ [[K7 s. 2025]]</td></tr>
<tr><th scope="row">Orta</th><td>“Zayıf” opioid</td><td>Kodein veya oksikodon [[K7 s. 2025]]</td></tr>
<tr><th scope="row">Şiddetli</th><td>Güçlü opioid</td><td>Morfin veya hidromorfon [[K7 s. 2025]]</td></tr></tbody></table>
${ag01dSekil('basamak','Oral basamaklar hangi durumda yeterli olur?')}
<p>Ağrı kanserden bağımsız, akut veya kronik bir hastalığa da bağlı olabilir. [[K7 s. 2025]] Değerlendirmede tümörün türünü, evresini, metastaz varlığını ve uygulanan tedavileri birlikte ele alın. [[K7 s. 2025]] Cerrahi, radyoterapi, kemoterapi ve kapsamlı palyatif bakım sağkalımı uzatabilir. [[K7 s. 2029]] Sağkalım döneminde radyasyon fibrozu veya kemoterapiye bağlı periferik nöropati gibi nedenlerle akut ya da kronik ağrı görülebilir. [[K7 s. 2029]]</p>
<ul><li><b>Oral basamaklar.</b> Kanser ağrısının çoğu oral analjeziklerle yönetilebilir. [[K7 s. 2025]] Kitap DSÖ yaklaşımını hafif ağrıda aspirin, parasetamol veya NSAİİ, orta ağrıda kodein veya oksikodon, şiddetli ağrıda morfin veya hidromorfon olarak aktarır. [[K7 s. 2025]]</li>
<li><b>Zamanlama ve yol.</b> Çoğu durumda düzenli saatlerde tedavi verilir ve araya giren ağrı için kısa etkili ek ilaç hazır tutulur. [[K7 s. 2025]] Ağrı dirençliyse, hasta ağızdan alamıyorsa veya enteral emilim yetersizse parenteral tedavi gerekir. [[K7 s. 2025]]</li>
<li><b>Adjuvanlar.</b> Antidepresanlar ve antikonvülzanlar analjeziyi güçlendirebilir ve opioide bağlı yan etkileri azaltabilir. [[K7 s. 2025]] <a href="#/dersler/farmakoloji/10a">Opioid reseptörleri ve morfin</a></li>
<li><b>İntratekal yol.</b> İntratekal ilaç sistemleri analjeziyi iyileştirebilir ve oral veya intravenöz ilaç gereksinimini azaltarak yan etkileri hafifletebilir. [[K7 s. 2025]] Çeşitli ajanlar araştırılmıştır ve opioidler tek başına ya da başka ilaçlarla birlikte kullanılmıştır. [[K7 s. 2025]]</li>
<li><b>Zikonotid.</b> Doğrudan etkili N-tipi kalsiyum kanal blokeri olarak dirençli ağrıda veya ilk seçenek olarak yararlı olabilir. [[K7 s. 2025–2026]] İntratekal uygulandığında omurilik arka boynuzundaki presinaptik uçtan P maddesi salınımını azaltır. [[K7 s. 2026]] İşitsel halüsinasyon ve mevcut depresyon veya psikozda kötüleşme doza bağlıdır, ani kesilmede belirgin yoksunluk görülmez. [[K7 s. 2026]]</li>
<li><b>Diğer girişimler.</b> Lokal anestezik ve steroidle ya da nörolitik solüsyonla sinir bloğu, radyofrekans ablasyon ve nöromodülasyon uygulanabilir. [[K7 s. 2029–2030]] Psikolojik girişimler, fizik tedavi, ergoterapi ve akupunktur multidisipliner seçeneklerdir. [[K7 s. 2030]]</li></ul>
<h3>İlaç tabloları</h3><p>Karşılaştırmak istediğiniz ilaç grubunu açın. Opioid dönüşümü veya kişisel başlangıç dozu hesaplamak için bu tabloları kullanmayın. Değerler K7’nin 2022 baskısındaki tablolara aittir. [[K7 s. 2026–2029]]</p>
<p>Parasetamolün tabloda verilen üst sınırı ile metindeki öneri farklıdır. [[K7 s. 2026–2030]] <a href="#/dersler/agri/01e">Parasetamol doz sınırının metindeki açıklaması</a></p>
${ag01dIlaclar}
<div class="note plain"><b>Atlas notu.</b> Kitabın opioid tablosu propoksifeni seçenekler arasında sayar. Güncel durum: ilaç kardiyotoksisite nedeniyle 2009–2010’da Avrupa’da ve ABD’de piyasadan çekilmiştir.</div>
</section>
<section class="wrap blk ders-sec" id="ag01d-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="ag01d-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01d-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01d-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01d-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><b>Açılış sorusu</b><p>Zona döküntüsü iyileştiği halde aynı bölgede şiddetli radiküler ağrı sürdüğünde hangi tanıyı düşünürsünüz? [[K7 s. 2020]] Akut dönemdeki tedavi hedefi ile bugünkü seçeneklerinizi nasıl açıklarsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Döküntü öncesi ağrıyı, veziküllü dönemi ve döküntü sonrası süren radiküler ağrıyı zaman sırasına koyarım. [[K7 s. 2019–2020]]</li>
<li>Akut zonada analjezi sağlar ve antiviral tedaviyle döküntünün süresini kısaltmayı hedeflerim. [[K7 s. 2019–2020]] Bağışıklığı baskılanmış kişide dermatom dışı yayılım varsa intravenöz asiklovir gerekir. [[K7 s. 2020]]</li>
<li>Döküntü geçtikten sonra süren ağrı PHN ile uyumludur ve yerleşmiş nevraljide sempatik bloğun yararı genellikle sınırlıdır. [[K7 s. 2020]]</li>
<li>En ağrılı alana %5 lidokain yaması, antikonvülzan, antidepresan veya TENS seçeneklerini değerlendiririm. [[K7 s. 2020]] %8 kapsaisin yaması için monitörizasyon gerekir. [[K7 s. 2020]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Döküntüyü zaman çizgisinin ortasına koyun, 48–72 saatlik öncü ağrıyı, 1–2 haftalık döküntüyü ve olası PHN dönemini işaretleyin. [[K7 s. 2019–2020]]</div>
<div class="note plain"><b>Ek sorular</b><ul><li>Akut zonada sempatik blokla analjezi sağlamak ile PHN’yi önlemek arasında kanıt açısından nasıl bir fark vardır? [[K7 s. 2020]]</li><li>Kapsaisin yaması öncesinde EMLA ne zaman ve ne amaçla uygulanabilir? [[K7 s. 2020]]</li><li>Kitabın aşı önerisi hangi yaş ve bağışıklık grubunu kapsar? [[K7 s. 2020]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="ag01d-ozet"><h2>Özet</h2><ul class="ozet">
<li>Diyabetik nöropatide dağılım işlev kaybını, CRPS’de belgelenmiş sinir hasarı sendromun tipini belirlemeye yardım eder. [[K7 s. 2017]]</li>
<li>Zonada döküntü gerilerken radiküler ağrı kalabilir ve yerleşmiş PHN’nin tedavisi güçtür. [[K7 s. 2020]]</li>
<li>Baş ağrısında atağın süresi ve eşlikçileri ayırıcı tanıya yön verir, temporal arteritte görme kaybı erken tedaviyi önemli kılar. [[K7 s. 2022–2024]]</li>
<li>TAP bloğuyla rahatlamayan karın ağrısında hem visseral hem santral kaynak düşünülür. [[K7 s. 2025]]</li>
<li>Kanser ağrısında düzenli analjeziyi araya giren ağrı için kısa etkili ilaçla tamamlayın. [[K7 s. 2025]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="01d"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/agri/01c">← Tuzak sendromları, miyofasiyal ağrı, fibromiyalji ve bel ağrısı</a><a href="#/dersler/agri/01e">Sonraki: Kronik ağrıda farmakolojik tedavi →</a></nav></section>`,
};
