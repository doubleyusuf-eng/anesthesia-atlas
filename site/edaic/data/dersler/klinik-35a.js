VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl35a_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (bas, satirlar) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${bas.map((b) => `<th>${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map((s) => `<tr>${s.map((h) => `<td>${h}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['endikasyon', 'TÖE kime?'],
    ['goruntu', 'TÖE görüntüleri'],
    ['tte', 'TTE ve FoCUS'],
    ['solv', 'Sol ventrikül, gözle'],
    ['sagv', 'Sağ ventrikül'],
    ['yetersizlik', 'Kapak ve kaçak'],
    ['ef', 'EF ve sistol'],
    ['diyastol', 'Diyastol'],
    ['debi', 'Atım hacmi'],
    ['darlik', 'Darlık, gradyent'],
    ['basinc', 'Boşluk basınçları'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/35a'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 35 · Ders 35a · Miller ek',
    baslik: 'Perioperatif TÖE endikasyonları, kantitatif ventrikül–kapak ölçümleri ve odaklanmış kardiyak ultrason (TTE / FoCUS) pencereleri',
    lede: `Bir görüntü, doğru soruyu sorduğunuzda ölçüme dönüşür: hangi hastaya TÖE, göğüs duvarında hangi pencere, ekrandaki hızdan kaç mmHg? Bu ders endikasyondan sayıya giden yolu izler. ${K8('1242–1254')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl35a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl35a-endikasyon">
  <h2>TÖE kime yapılır, kimde prob ilerletilmez?</h2>
  <p class="intro">Kontrendikasyon yoksa erişkin açık kalp cerrahisinde transözofageal ekokardiyografi (TÖE) önerilir. ${K8(1242)} Kalp dışı cerrahide kalıcı, açıklanamayan ve hayatı tehdit eden dolaşım bozukluğu TÖE endikasyonudur. ${K8(1242)}</p>
  ${sekil('yol', 'Probun geçtiği yolda ne var?', `Bir bulgu seçin: yolun neresinde, kesin mi göreceli mi kontrendikasyon? ${K8(1242)}`, `Şematik yol. Kontrendikasyon grupları: ${K8(1242)}`)}
  ${tablo(['Ortam', 'ASA/SCA önerisi'], [
    ['Erişkinde bütün açık kalp ve torasik aort cerrahisi', `Kontrendikasyon yoksa <b>kullanılmalıdır</b> ${K8(1242)}`],
    ['Koroner arter baypas greftleme', `Tanıyı doğrulamak, patoloji saptamak, anestezi ya da cerrahi planı yönlendirmek ve cerrahiyi değerlendirmek için <b>dikkate alınmalıdır</b> ${K8(1242)}`],
    ['Kalp ameliyatı geçirecek küçük çocuk', `Bu gruba özgü riskler nedeniyle <b>her vakada ayrı karar</b> ${K8(1242)}`],
    ['Kateterle intrakardiyak işlem', `<b>Kullanılabilir</b> ${K8(1242)}`],
    ['Kalp dışı cerrahi', `Kalıcı, açıklanamayan ve hayatı tehdit eden hemodinamik instabilitede <b>endikedir</b>. Cerrahi ya da hastanın bilinen veya şüphelenilen hastalığı ciddi hemodinamik, pulmoner ya da nörolojik risk taşıyorsa <b>kullanılabilir</b> ${K8(1242)}`],
    ['Yoğun bakım', `Tanı öteki yöntemlerle konamıyor ve sonuç tedaviyi değiştirecekse <b>önerilir</b> ${K8(1242)}`]
  ])}
  <p>İlk ASA/SCA kılavuzu 1996’da yayımlandı, endikasyonlar 2010’da güncellendi. Avrupa kılavuzları benzer öneriler verir; AHA/ACC ise belirli intraoperatif endikasyonlarda daha sınırlıdır. ${K8(1242)}</p>
  <p>Eğitim iki basamaklıdır: temel ve ileri. ASE/SCA’nın 2002 eğitim kılavuzu TÖE, epikardiyal ve epiaortik incelemeyi kapsar, TTE’yi kapsamaz; gereken becerileri ve en az inceleme sayılarını tanımladı. Yoğun bakım dernekleri de benzer bir temel–ileri ayrımı yapar ve kritik hastada yatak başı TÖE ile TTE’yi kanıta dayalı olarak önerir. ${K8(1242)}</p>

  <h3>Kontrendikasyonlar</h3>
  <p>TÖE görece az invazivdir. Probun yerleştirilmesi ve hareket ettirilmesi komplikasyona yol açabilir. Özofagus veya mide hastalığında yarar ve riski birlikte değerlendirin. ${K8(1242)}</p>
  ${tablo(['Kesin', 'Göreceli'], [
    [`Özofagus divertikülü, laserasyonu, darlığı, tümörü ${K8(1242)}`, `Öyküde disfaji, boyun ve göğüs kafesine radyoterapi, üst gastrointestinal cerrahi ${K8(1242)}`],
    [`Aktif üst gastrointestinal kanama ${K8(1242)}`, `Yakın zamanda üst gastrointestinal kanama ${K8(1242)}`],
    [`Özofajektomi öyküsü ${K8(1242)}`, `Aktif peptik ülser, özofajit; özofagus varisleri; Barrett özofagusu; semptomatik hiatus hernisi ${K8(1242)}`],
    [`Perfore organ ${K8(1242)}`, `Servikal hareket kısıtlılığı (atlantoaksiyel instabilite, ciddi servikal artrit); koagülopati ya da trombositopeni ${K8(1242)}`]
  ])}
  <h3>Komplikasyon ne sıklıkta?</h3>
  <ul>
    <li><b>Derleme.</b> Erişkinde genel komplikasyon %0,18–2,8, majör komplikasyon %0,2–1,2. ${K8(1242)}</li>
    <li><b>2017 tarihli retrospektif kalp cerrahisi serisi.</b> 7948 hastanın 111’inde (%1,4) muhtemelen TÖE’ye bağlı komplikasyon; belirgin disfaji %0,3, özofagus ya da mide komplikasyonu %0,9. ${K8(1243)}</li>
    <li><b>Bağımsız risk faktörleri.</b> Yaş, vücut kitle indeksi, inme öyküsü, izole koroner baypas dışındaki ameliyatlar, kardiyopulmoner baypas (KPB) süresi ve herhangi bir nedenle ameliyathaneye geri dönüş. ${K8(1243)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl35a-goruntu">
  <h2>On bir görüntüyle temel inceleme</h2>
  <p class="intro">Temel perioperatif TÖE, dolaşım ya da solunum bozukluğunun kalp kaynaklı olup olmadığını arayan bir izlem aracıdır ve 11 görüntüden oluşur. ${K8(1243)}</p>
  ${sekil('onbir', 'Prob nerede, açı kaç derece?', `Sıradaki görüntüye geçin: prob düzeyi, demet açısı ve ekrandaki kesit birlikte değişir. ${K8('1243–1244')}`, `Kesitler şematiktir; düzey, açı ve manevralar ${K8(1244)}`)}
  <p>Prob ilerletilir, geri çekilir, sağa ya da sola çevrilir. Saptaki büyük düğme antefleksiyon–retrofleksiyonu, küçük düğme sağa–sola fleksiyonu yönetir. Görüntüleme düzlemi 0–180° arasında döner. ${K8(1243)} Dört düzey vardır: üst özofagus (UE), orta özofagus (ME), transgastrik (TG) ve derin transgastrik (DTG). ${K8(1243)} Prob ucunun ayrıntısı: <a href="#/dersler/klinik/04b">Ders 04b</a>.</p>
  ${tablo(['Temel görüntü (önerilen sıra)', 'Açı', 'Başlıca yapılar'], [
    ['1. ME dört boşluk (ME 4C)', '0–10°', `İki atriyum, iki ventrikül, septumlar, mitral (A3A2–P2P1) ve triküspit kapak ${K8(1244)}`],
    ['2. ME iki boşluk (ME 2C)', '80–100°', `Sol atriyum ve apendiksi, koroner sinüs, sol ventrikül, mitral kapak (P3–A3A2A1) ${K8(1244)}`],
    ['3. ME uzun eksen (ME LAX)', '120–140°', `Sol atriyum, sol ventrikül, LVOT, RVOT, mitral (P2–A2) ve aort kapağı, proksimal çıkan aort ${K8(1244)}`],
    ['4. Çıkan aort uzun eksen', '90–110°', `Orta çıkan aort, sağ pulmoner arter ${K8(1244)}`],
    ['5. Çıkan aort kısa eksen', '0–30°', `Çıkan aort, ana pulmoner arter ve çatallanması, vena kava süperior ${K8(1244)}`],
    ['6. ME aort kapağı kısa eksen', '25–45°', `Aort kapağı, atriyumlar, interatriyal septumun üstü, RVOT, pulmoner kapak ${K8(1244)}`],
    ['7. ME sağ ventrikül giriş–çıkış', '50–70°', `Triküspit kapak, RVOT, pulmoner kapak, aort kapağı, atriyumlar ${K8(1244)}`],
    ['8. ME bikaval', '90–110°', `İki vena kava, sağ atriyum ve apendiksi, interatriyal septum, sol atriyum ${K8(1244)}`],
    ['9. TG orta papiller kısa eksen', '0–20°', `İki ventrikülün orta düzeyi, papiller kaslar ${K8(1244)}`],
    ['10. İnen aort kısa eksen', '0–10°', `İnen aort, sol toraks, azigos–hemiazigos venler, interkostal arterler ${K8(1244)}`],
    ['11. İnen aort uzun eksen', '90–100°', `İnen aort, sol toraks ${K8(1244)}`]
  ])}
  <h3>Kapsamlı inceleme: 28 görüntü</h3>
  <p>LV ve RV sol ve sağ ventrikülü, LA ve RA sol ve sağ atriyumu gösterir. LVOT ve RVOT ilgili ventrikülün çıkış yoludur. ${K8(1244)}</p>
  <p>Uygun eğitim almış hekim, bu 11’e 17 görüntü daha ekler. Sistemli sıra önemli bulgunun atlanmasını önler; yine de anatomi ve ameliyattaki zaman darlığı yüzünden her hastada bütün görüntüler alınamayabilir. ${K8(1243)}</p>
  ${tablo(['Düzey', 'Eklenen görüntüler ve açıları'], [
    ['Orta özofagus', `Beş boşluk 0–10° · mitral komissüral 50–70° · aort kapağı uzun eksen 120–140° · modifiye bikaval (triküspit) 50–70° · sol atriyal apendiks 90–110° ${K8(1244)}`],
    ['Üst özofagus', `Sağ pulmoner ven 0–30° (adı ME) · sağ ve sol pulmoner venler 90–110° · arkus aort uzun eksen 0–10° · arkus aort kısa eksen 70–90° ${K8(1244)}`],
    ['Transgastrik', `Bazal kısa eksen, apikal kısa eksen, sağ ventrikül bazal, sağ ventrikül giriş–çıkış ve derin TG beş boşluk 0–20° · iki boşluk ve sağ ventrikül girişi 90–110° · uzun eksen 120–140° ${K8(1244)}`]
  ])}
  <h3>TÖE’nin yetmediği yer: epikardiyal ve epiaortik prob</h3>
  <p>TÖE kontrendikeyse ya da kalbin ön yüzü daha iyi görülecekse epikardiyal ekokardiyografi seçenektir. ${K8(1243)} Epiaortik ultrason ise çıkan aort ve arkusun TÖE’den gizli kalan bölümlerini gösterir. Çıkan aort ateromunu TÖE’den ve elle palpasyondan daha iyi saptar. Cerrahi stratejiyi değiştirebilir, ancak sonucu iyileştirdiğine ilişkin veriler heterojen ve sınırlıdır. ${K8('1243–1245')}</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-tte">
  <h2>Göğüs duvarından bakış: TTE pencereleri ve FoCUS</h2>
  <p class="intro">Odaklanmış kardiyak ultrason (FoCUS) protokollerinin çoğu, üç pencereden alınan beş görüntüyle belirli bir klinik soruya “evet” ya da “hayır” yanıtı arar. ${K8('1245–1246')}</p>
  ${sekil('pencere', 'Probu koyun, kesiti görün', `Beş görüntüden birini seçin: prob göğüs duvarında yer değiştirir, karşısında kesit ve TÖE’deki eşi görünür. ${K8('1246–1247')}`, `Kesitler şematiktir. Pencere yerleri ${K8(1246)}`)}
  <p>Transtorasik ekokardiyografide (TTE) bir görüntüyü üç öğe tanımlar: pencere, görüntü düzlemi ve görülen yapılar. Olabiliyorsa hasta sol elini başının arkasına koyup sola döner. Ana pencereler parasternal, apikal, subkostal ve suprasternaldir. Prob kaydırılır, eğilir, açılandırılır ve döndürülür. ${K8(1245)}</p>
  ${tablo(['Görüntü', 'Prob nerede?', 'Ne görülür, neye yarar?'], [
    ['Parasternal uzun eksen (PLAX)', `Sternumun solunda, 3.–5. interkostal aralık ${K8(1246)}`, `RVOT, sol ventrikül, mitral ve aort kapağı, sol atriyum, inen aort. TÖE eşi ME LAX ${K8(1246)}`],
    ['Parasternal kısa eksen (PSAX)', `Aynı pencere ${K8(1246)}`, `Sağ ventrikül, septum, sol ventrikül. TÖE eşi TG orta papiller kısa eksen ${K8(1246)}`],
    ['Apikal dört boşluk (A4C)', `Maksimum impuls noktasına yakın, çoğunlukla 5. interkostal aralık ${K8(1246)}`, `Dört boşluk. TÖE eşi ME 4C ${K8(1247)}`],
    ['Subkostal dört boşluk (S4C)', `Ksifoidin hemen altı, orta hat ya da biraz sağı ${K8(1246)}`, `Dört boşluk. Göğüs basısı kesilmeden alınabildiği için kalp durmasında kullanışlıdır ${K8(1247)}`],
    ['Subkostal vena kava inferior (SIVC)', `Aynı pencere ${K8(1246)}`, `VKİ çapı ve kollabsibilitesi; spontan solunumda sağ atriyum basıncı tahmini ${K8(1247)}`]
  ])}
  <p><b>Ekranı ters okumayın.</b> Proba yakın yapılar üstte görünür. Parasternal TTE’de bunlar ön, orta özofageal TÖE’de arka yapılardır. ${K8(1246)}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitap apikal pencereyi orta aksiller çizgide tarif eder. ${K8(1246)} Maksimum impuls noktası normalde orta klaviküler çizgiye yakındır.</div>
  <h3>FoCUS mu, sınırlı TTE mi?</h3>
  ${tablo(['', 'FoCUS', 'Sınırlı TTE'], [
    ['Amaç', `Fizik muayeneyi tamamlar; belirli bağlamda belirli soru ${K8(1245)}`, `Kapsamı geniştir; normal, patolojik ve tesadüfi bulguları yorumlar ${K8(1245)}`],
    ['Yanıt', `Bozukluk var ya da yok; niteliksel veya yarı niceliksel ${K8(1245)}`, `Kantitatif teknikler kullanılabilir ${K8(1245)}`],
    ['Kullanıcı', `Genellikle hastaya bakan klinisyen, yatak başında ${K8(1245)}`, `İleri eğitim ve uzmanlık gerekir ${K8(1245)}`],
    ['Görüntü', `Çoğu protokolde beş ana görünüm; genellikle akciğer ultrasonu da eklenir ${K8(1245)}`, `Kapsamlı incelemeden az ${K8(1245)}`]
  ])}
  <p>FoCUS ayrıca amaca ve probleme yönelik, basitleştirilmiş, zamana duyarlı ve tekrarlanabilirdir. ${K8(1245)} Bozukluk bulursa kapsamlı ekokardiyografi gerekir. Bulmazsa da klinik şüphe sürüyorsa yine kapsamlı inceleme istenir. ${K8(1245)}</p>
  <p>Kapsamlı TTE’yi yapacak ya da resmî olarak yorumlayacak eğitimi olan anestezist azdır. Bu inceleme şunları ekler: PLAX sağ ventrikül girişi ve çıkışı; apikal, mitral (bazal) ve aortik düzeyde PSAX; sağ ventrikül odaklı apikal, apikal beş (A5C), iki (A2C) ve üç (A3C) boşluk; suprasternal çentik uzun ekseni. ${K8(1245)}</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-solv">
  <h2>Sol ventrikülü gözle değerlendirmek</h2>
  <p class="intro">Normal sol ventrikülde bütün duvarlar sistolde simetrik ve kuvvetle kalınlaşır; aradığınız şey bu simetrinin bozulduğu segmenttir. ${K8(1245)}</p>
  ${sekil('segment', 'Duvar kalınlaşmıyor: hangi arter?', `Görüntüyü ve hareket tipini seçin, bir segmente dokunun: duvar adı ve onu besleyen arter görünür. ${K8('1245–1248')}`, `Tipik dağılım; arter sınırları kişiden kişiye değişir. ${K8(1248)}`)}
  <p>Sol ventrikül ejeksiyon fraksiyonunun (EF) TTE ile görsel tahmini, kantitatif yöntemlerle iyi uyuşur. Ameliyatta gerçek zamanlı TÖE yorumu da çevrimdışı ölçüme yakın bir tahmin verir. ${K8(1245)}</p>
  ${tablo(['Global işlev için TÖE', 'TTE karşılığı', 'TÖE’de görülen duvarlar'], [
    ['TG SAX', 'PSAX', `İnferior, inferolateral, anterolateral, anterior, anteroseptal, inferoseptal ${K8('1245–1247')}`],
    ['ME 4C', 'A4C', `İnferoseptal, anterolateral ${K8('1245–1248')}`],
    ['ME 2C', 'A2C', `İnferior, anterior ${K8('1245–1248')}`],
    ['ME LAX', 'PLAX', `İnferolateral, anteroseptal ${K8('1245–1248')}`]
  ])}
  <p>TG SAX üç koroner arterin alanını birden gösterdiği için yeni iskemi aramada yararlıdır. Bazal ve apikal segmentleri göstermez; bu yüzden ME ya da TG LAX görüntüleri de alınır. ${K8(1247)}</p>
  <h3>17 segment</h3>
  <ul>
    <li><b>6 bazal:</b> mitral anulustan papiller kas uçlarına. ${K8(1245)}</li>
    <li><b>6 orta:</b> papiller kas uçlarından tabanına. ${K8(1245)}</li>
    <li><b>4 apikal:</b> papiller kas tabanından apekse. ${K8(1245)}</li>
    <li><b>1 apikal başlık:</b> TÖE’de kısalmış göründüğü için zor seçilir. ${K8(1245)}</li>
  </ul>
  ${tablo(['Arter', 'Her zaman ya da tipik olarak', 'Değişken katkı'], [
    ['LAD', `Anterior ve anteroseptal segmentler, apeks ${K8(1245)}`, `Orta inferoseptal, anterolateral ${K8('1245–1246')}`],
    ['RCA', `Sağ ventrikül; bazal inferior, bazal inferoseptal, orta inferior ${K8(1245)}`, `Orta inferoseptal, inferolateral ${K8('1245–1246')}`],
    ['Sirkumfleks', `Lateral segmentler ${K8(1245)}`, `Anterolateral segmenti LAD, inferolateral segmenti RCA ile paylaşabilir ${K8('1245–1246')}`]
  ])}
  <p>Her segment normal/hiperkinetik, hipokinetik (kalınlaşma azalmış), akinetik (çok az ya da hiç) veya diskinetik (incelme, esneme, anevrizma) diye derecelenir. Ekokardiyografi iskemik değişikliğe EKG’den daha duyarlıdır. ${K8(1246)}</p>
  <p><b>Yanıltanlar.</b> Kalbin kayma hareketi, komşu dokunun segmenti çekmesi (tethering), ileti gecikmesi ya da pacing’e bağlı senkron bozukluğu. ${K8(1245)}</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-sagv">
  <h2>Sağ ventrikül: septum yükü söyler, anulus kasılmayı</h2>
  <p class="intro">Sağ ventrikülün geometrisi karmaşıktır; ME 4C ya da A4C’de sol ventrikülün yaklaşık üçte ikisi kadar görünmeli ve tipik olarak sol ventrikül apeksine uzanmamalıdır. ${K8('1246–1247')}</p>
  ${sekil('septum', 'D harfi ne zaman beliriyor?', `Normal, hacim yükü ya da basınç yükünü seçip döngüyü izleyin: septum hangi evrede düzleşiyor? ${K8(1247)}`, `Kısa eksen kesiti şematiktir. ${K8(1247)}`)}
  <ul>
    <li><b>Normal.</b> Septum sağ ventriküle doğru kavislidir, sol ventrikül boşluğu kısa eksende daireseldir. ${K8(1247)}</li>
    <li><b>Hacim yükü.</b> Septum düzleşir, boşluk esas olarak orta–geç diyastolde D biçimini alır. ${K8(1247)}</li>
    <li><b>Basınç yükü.</b> Sola kayma ve düzleşme bütün döngü boyunca sürer, en belirgin olduğu an sistol sonudur. ${K8(1247)}</li>
    <li><b>Hipertrofi.</b> Kronik pulmoner hipertansiyon ya da kardiyomiyopati düşündürür. ${K8(1247)}</li>
  </ul>
  ${sekil('tapse', 'Triküspit anulusun sistolik yer değiştirmesi (TAPSE)', `Kaydırıcıyla anulusun sistolik yolunu değiştirin: M-mod izi ve 17 mm eşiği birlikte okunur. ${K8(1251)}`, `İz ve eğik imlecin etkisi şematiktir. Eşik ${K8(1251)}`)}
  ${tablo(['Ölçüm', 'Anormal', 'Nasıl, hangi sınırla?'], [
    ['FAC', `&lt; %35 ${K8(1251)}`, `(Diyastol sonu alan − sistol sonu alan) / diyastol sonu alan × 100. Endokart, serbest duvarda anulustan apekse, septumda apeksten anulusa çizilir; trabeküller dışarıda kalır ${K8(1250)}`],
    ['TAPSE', `&lt; 17 mm ${K8(1251)}`, `A4C’de M-mod imleci triküspit anulus hareketine paralel tutulur ${K8(1251)}`],
    ['Anulus s′ (doku Doppleri, DTI)', `&lt; 9,5 cm/s ${K8(1251)}`, `TAPSE gibi uzunlamasına işlevi gösterir; kalp cerrahisinden sonra azalabilir ${K8(1251)}`],
    ['MPI', `PWD ile &gt; 0,43; DTI ile &gt; 0,54 ${K8(1251)}`, `Miyokardiyal performans indeksi ${K8(1251)}`],
    ['3B EF', `Genellikle &lt; %45 ${K8(1251)}`, `Uzmanlık varsa önerilir. 2B EF geometrik varsayım gerektirir, kılavuzlar önermez ${K8(1251)}`],
    ['Gerinim ve gerinim hızı', `Referans değer cihaza özgü ${K8(1251)}`, `Prognostik ölçüt olarak gelişiyor; henüz rutin değil ${K8(1251)}`]
  ])}
  <div class="note plain"><b>Atlas notu.</b> Kitabın basılı RV FAC formülünde payda “RV EDV”dir. ${K8(1250)} FAC alan oranıdır, doğru payda diyastol sonu alandır (RV EDA).</div>
  <p><b>TAPSE’yi TÖE ile ölçmek zordur.</b> İmleci anulus hareketine paralel tutmak zordur; ME 4C ölçümü TTE ile zayıf ilişkilidir. ME 4C ve DTG dört boşlukta (0°) anatomik M-mod TTE ile uyumludur. Benek takibi (speckle tracking) de iyi korelasyon gösterir, perioperatif yararı araştırılmaktadır. ${K8(1251)}</p>
  <p>Kalp cerrahisinden sonra TAPSE azalabilir. Bunun gerçek işlev kaybını mı, perikardiyotominin geometri değişikliğini mi yansıttığı tartışmalıdır. ${K8(1251)}</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-yetersizlik">
  <h2>Kapağa bakmak ve kaçağı derecelemek</h2>
  <p class="intro">Önce yaprakçıklara bakın, sonra rengi açın: jetin görünen alanı tek başına yetersizlik şiddetini güvenilir biçimde göstermez. ${K8('1247–1249')}</p>
  ${sekil('jet', 'Bir yetersizlik jetinin üç parçası', `Jetin bir parçasını seçin ve jeti santralden eksantriğe çevirin. ${K8('1247–1249')}`, `Mitral yetersizlik şeması; renkler temsilîdir. ${K8(1249)}`)}
  <p>Kapak birden fazla düzlemde incelenir: yaprakçık hareketi, kalınlaşma, kireçlenme, vejetasyon ya da kitle. Koaptasyon kusuru ve anulus genişlemesi yetersizliğin nedenini gösterir; 3B görüntü bozukluğun yerini netleştirir. ${K8(1247)} İleri akımda renk örtüşmesi (aliasing) ya da türbülans görürseniz darlık arayın. ${K8(1247)} Kalınlaşmış, az açılan aort yaprakçıkları da kantitatif darlık ölçümü gerektirir. ${K8(1248)}</p>
  <ul>
    <li><b>Akım konverjansı.</b> Kan deliğe yaklaşırken hızlanır ve alanı küçülen yarım küre kabukları oluşturur. Şiddet hakkında nitel bilgi verir, yarıçapı proksimal eş hız yüzey alanı (PISA) hesabına girer. ${K8('1247–1249')} ${K8(1252)}</li>
    <li><b>Vena kontrakta.</b> Jetin, delikte ya da hemen ilerisindeki en dar yeridir. Genişliği yarı kantitatiftir, eşiği kapaktan kapağa değişir. ${K8(1249)} ${K8(1252)}</li>
    <li><b>Jet alanı.</b> Mekanizmayı düşündürür: eksantrik jet genellikle yapısal bozukluktan doğar, santral jet ikincil olabilir. Boyutu teknik ve hemodinamik etkenlere bağlıdır, gözle tahmini şiddet için güvenilir değildir. ${K8(1249)}</li>
  </ul>
  <p>Atriyum ve ventrikül genişlemesi ağır yetersizliğin kronik olduğunu düşündürür; kronik ağır kaçakta normal boşluk boyutu olağan değildir. Sürekli dalga (CWD) kaydının yoğunluğu ve biçimi de ek bilgidir. ${K8(1249)}</p>
  <h3>Ağır yetersizliğe özgü akım bulguları</h3>
  <p>Nabızlı dalga Doppleri (PWD) ile akım örüntüleri yarı nicel olarak değerlendirilir. ${K8(1252)}</p>
  ${tablo(['Kapak', 'Bulgu'], [
    ['Mitral', `Pulmoner vende sistolik akımın tersine dönmesi ${K8(1252)}`],
    ['Triküspit', `Hepatik vende sistolik akımın tersine dönmesi ${K8(1252)}`],
    ['Aort', `İnen aortta 20 cm/s üzerinde süren holodiyastolik ters akım ${K8(1252)}`]
  ])}
  <p>Sayfa dipnotunda atriyal fibrilasyon, atriyoventriküler disosiyasyon veya ventriküloatriyal iletimli kalp pili uyarısının olmaması koşulu geçer. Hangi bulguya ait olduğu işaretlenmemiştir. ${K8(1252)}</p>
  <p>Kantitatif yöntemler yetersizlik hacmini, yetersizlik fraksiyonunu ve etkili regürjitan orifis alanını (EROA) verir. Yollar atım hacmi, ventriküler hacim ve PISA yöntemleridir. 3B ile vena kontrakta alanı ölçülebilir; bu, çoklu jette ya da dairesel olmayan delikte avantaj sağlayabilir. ${K8(1252)}</p>
  <div class="note"><b>Anestezi kaçağı hafif gösterebilir.</b> Genel anestezi önyükü, art yükü ve kontraktiliteyi düşürür, mitral yetersizliği genellikle olduğundan hafif gösterir. Art yükü ilaçla yükseltmek daha temsilî ölçüm verebilir, ama şiddeti belirgin biçimde abartabilir de. ${K8(1249)} Mekanizma ve tedavi: <a href="#/dersler/klinik/03e">Ders 03e</a>.</div>
</section>

<section class="wrap blk ders-sec" id="kl35a-ef">
  <h2>Ejeksiyon fraksiyonu ve sistolün öteki sayıları</h2>
  <p class="intro">Sistolik indekslerin çoğu aynı soruyu sorar: diyastol sonundaki ölçünün yüzde kaçı sistolde kayboldu? ${K8(1249)}</p>
  ${sekil('ef', 'Disk yığınından EF’ye', `Diyastol sonu ve sistol sonu hacmi değiştirin: disklerin toplamı, EF ve derecesi birlikte değişir. ${K8(1249)}`, `Ventrikül biçimi şematik; formül ve derece sınırları ${K8(1249)}`)}
  <p>EDV diyastol sonu, ESV sistol sonu hacmidir. ${K8(1249)} Göreli değişim uzunlukla ölçülürse fraksiyonel kısalma, alanla ölçülürse fraksiyonel alan değişimi (FAC), hacimle ölçülürse EF olur: <b>EF = (EDV − ESV) / EDV</b>. Kısalma ve FAC bölgesel duvar hareket bozukluğunda sınırlıdır. ${K8(1249)}</p>
  <p>2B’de önerilen yöntem çift düzlemli disk yöntemidir (modifiye Simpson): endokart birbirine dik iki görüntüde çizilir, boşluk eliptik disk yığını sayılır. 3B ölçüm 2B’den daha doğrudur. ${K8(1249)} Şekil 37.16’da diyastol ve sistol sonundaki elle çizilmiş sınırları yazılım diğer karelerde izler. Hacimler 88,6 ve 63,7 mL, atım hacmi 24,9 mL ve EF %28,1’dir. ${K8(1250)}</p>
  ${tablo(['', 'Erkek', 'Kadın'], [
    ['Normal EF', '%52–72', `%54–74 ${K8(1249)}`],
    ['Hafif bozukluk', '%41–51', `%41–53 ${K8(1249)}`],
    ['Orta bozukluk', '%30–40', `%30–40 ${K8(1249)}`],
    ['Ciddi bozukluk', '&lt; %30', `&lt; %30 ${K8(1249)}`],
    ['EDV üst sınırı', '74 mL/m²', `61 mL/m² ${K8(1249)}`],
    ['ESV üst sınırı', '31 mL/m²', `24 mL/m² ${K8(1249)}`]
  ])}
  <div class="note"><b>EF iki yerde aldatır.</b> İndekslerin çoğu yüke bağlıdır; ameliyatta tek sayı değil, bağlamı içinde seri ölçüm okunur. Önemli kapak yetersizliğinde ise kontraktilite azalmış, debi düşük olduğu halde EF normal kalabilir. ${K8(1249)}</div>
  <h3>EF dışındaki ölçütler</h3>
  <ul>
    <li><b>Mitral anulus s′.</b> Nabızlı doku Doppleri miyokardın apekse doğru sistolik hızını ölçer, EF ile ilişkilidir. Normal aralık cinsiyete, yaşa ve ölçüm yerine göre değişir. ${K8(1249)}</li>
    <li><b>MPI.</b> (İzovolümetrik kasılma + gevşeme süresi) / ejeksiyon süresi. Sistol ve diyastolü birlikte değerlendirir, prognostiktir, perioperatif rutinde yeri yoktur. ${K8(1249)}</li>
    <li><b>dP/dt.</b> Mitral yetersizliğin CWD kaydından bulunur. Normali &gt; 1200 mmHg/s; &lt; 800 mmHg/s ciddi bozuklukla uyumludur. ${K8(1249)}</li>
    <li><b>Global boylamsal gerinim.</b> Sistolik bozukluğu EF düşmeden gösterebilir. Cihaza göre değişmekle birlikte normal sistolik işlevde yaklaşık −%20 ya da daha negatif beklenir. ${K8(1249)} Benek takibiyle elde edilen 17 segmentli haritada bazı segmentlerde gerinim azalsa bile global değer normal olabilir (örnekte −%20,8). ${K8(1250)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl35a-diyastol">
  <h2>Diyastol: E, A ve e′ birlikte okunur</h2>
  <p class="intro">Erken dolumu gevşeme, geç dolumu kompliyans belirler; hastalık ilerledikçe E:A önce düşer, sonra yalancı biçimde düzelir, en sonunda yükselir. ${K8(1251)}</p>
  ${sekil('diyastol', 'E:A “normale dönerken” ne oluyor?', `Evreyi seçin: mitral akım, anulus hızı (e′) ve sol atriyum basıncı yan yana değişir. ${K8('1251–1252')}`, `TÖE’de mitral E ve A taban çizgisinin altındadır. Dalgalar ve basınç göstergesi şematiktir. ${K8('1250–1252')}`)}
  ${tablo(['Evre', 'Mitral akım', 'Ne oluyor?'], [
    ['Normal', `E:A &gt; 1 ${K8(1251)}`, `Dolumun çoğu erken diyastolde, gevşeme ve emmeyle ${K8(1251)}`],
    ['Derece 1 · bozulmuş gevşeme', `E &lt; A; yavaşlama süresi uzun ${K8(1251)}`, `Erken dolum azalır, atriyal kasılma telafi eder ${K8(1251)}`],
    ['Derece 2 · psödonormal', `E:A “normalleşmiş” ${K8(1251)}`, `Kompliyans düşer, sol ventrikül diyastol sonu basıncı (LVEDP) ve sol atriyum basıncı yükselir, erken dolum artar ${K8(1251)}`],
    ['Derece 3 · kısıtlı', `E:A &gt; 2; yavaşlama süresi kısa ${K8(1251)}`, `Basınçlar çok yüksektir, sol ventrikül ile atriyum hızla dengelenir ${K8(1251)}`]
  ])}
  <p>Mitral akımda E erken dolumu, A atriyal kasılmayı gösterir. Doku Dopplerinde e′ erken, a′ geç diyastolik anulus hızıdır. ${K8('1250–1251')} Derecelemeyi izovolümetrik gevşeme süresi, yavaşlama süresi, pulmoner ven akımı ve yayılma hızı destekler. ${K8(1251)}</p>
  <h3>Psödonormal akımda e′ neden düşüktür?</h3>
  <p>e′ yükleme koşullarından E’ye göre daha az etkilenir ve gevşeme bozulunca azalır. Bu yüzden psödonormal örüntüyü normalden ayırmaya yardım eder. ${K8('1251–1252')}</p>
  <ul>
    <li><b>Lateral e′ ≥ 10 cm/s:</b> diyastolik bozukluğu hemen hemen dışlar; perikardiyal konstriksiyon istisnadır. ${K8(1252)}</li>
    <li><b>Ortalama E:e′ &lt; 8:</b> dolum basıncı genellikle normal. <b>&gt; 14:</b> genellikle yüksek. ${K8(1252)}</li>
    <li><b>e′ yorumunu sınırlayanlar:</b> mitral darlık, belirgin anulus kalsifikasyonu, mitral protez ya da halka, sol dal bloğu, ventriküler pacing, ciddi mitral yetersizlik. ${K8(1252)}</li>
    <li><b>Dalganın yönü:</b> TÖE’de s′ negatif, e′ ve a′ pozitiftir; TTE’de tam tersi. ${K8(1250)}</li>
  </ul>
  <p>Kitabın aktardığı ASE yaklaşımı, EF korunmuşsa e′, mitral akım, sol atriyum hacim indeksi ve triküspit yetersizlik jetinin tepe hızını birlikte ele alır. EF düşükse değerlendirmeye E:A ile başlar. ${K8(1252)} Büyümüş sol atriyum, uzun süredir yüksek LVEDP’nin belirtecidir. Bu kılavuz perioperatif döneme genellenemez; TÖE de sol atriyum boyutunu güvenilir ölçemez. ${K8(1252)} Yaşlıdaki klinik karşılığı: <a href="#/dersler/klinik/20a">Ders 20a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-debi">
  <h2>Bir çap, bir hız: atım hacmi ve kalp debisi</h2>
  <p class="intro">Her atımda çıkış yolundan geçen kanı bir silindir gibi düşünün: tabanı kesit alanı (CSA), boyu hız–zaman integralidir (VTI). ${K8('1252–1253')}</p>
  ${sekil('debi', 'Kan silindirini kurun', `LVOT çapını, VTI’yı ve kalp hızını değiştirin: silindir, atım hacmi ve debi yeniden hesaplanır. ${K8(1253)}`, `İlk değerler kitaptan alınmıştır. Doppler zarfı şematiktir. ${K8(1253)}`)}
  <p>Atım hacmi (SV) için <b>SV = CSA × VTI</b> ve <b>debi = SV × kalp hızı</b>. VTI, Doppler zarfının altındaki alandır; ortalama bir kan hücresinin o atımda aldığı yolu verir, “vuruş mesafesi” de denir. ${K8('1252–1253')}</p>
  ${tablo(['Adım', 'TÖE', 'TTE', 'Kitabın örneği'], [
    ['LVOT çapı', 'ME aort kapağı uzun eksen', 'Parasternal uzun eksen', `2,1 cm → 3,14 × (2,1/2)² = 3,46 cm² ${K8(1253)}`],
    ['LVOT VTI (PWD)', 'Derin TG uzun eksen', 'A5C', `17,6 cm → SV ≈ 61 mL ${K8(1253)}`],
    ['Kalp hızı', '', '', `76/dk → debi ≈ 4,6 L/dk ${K8(1253)}`]
  ])}
  <p><b>Nerede hata yapılır?</b> VTI sabitken atım hacmi çapın karesiyle orantılıdır. Doppler demeti akımla iyi hizalanmayabilir. Çap ile hız farklı anatomik yerde ölçülmüş olabilir; ikisi aynı yerde alınmalıdır. ${K8(1253)}</p>
  <p>Termodilüsyonla uyum tartışmalıdır: kimi yazar iyi bulur, kimi iki yöntemin birbirinin yerine kullanılamayacağını savunur. Daha güçlü kanıt, ekokardiyografik debinin zaman içindeki <b>eğilimi</b> izlemek için kullanılmasındadır. ${K8(1253)}</p>
  <h3>Süreklilik ilkesi</h3>
  <p>Dar deliğin hemen öncesinden ve içinden geçen atım hacmi aynıdır: <b>CSA₁ × VTI₁ = CSA₂ × VTI₂</b>. Üçünü ölçüp dördüncüyü bulursunuz. Daralmış kapak, protez kapak ve regürjitan orifis alanı böyle hesaplanır. ${K8('1253–1254')} <a href="#/dersler/fizik/23">Ultrason fiziği</a> · <a href="#/dersler/fizik/05b">Doppler etkisi</a> · <a href="#/dersler/klinik/23a">Sinir bloklarında ultrason</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-darlik">
  <h2>Hızdan gradyente: aort darlığını ölçmek</h2>
  <p class="intro">Ekokardiyografi basıncı doğrudan ölçemez; hızı ölçer ve basınç farkını Bernoulli denklemiyle tahmin eder. ${K8(1254)}</p>
  ${sekil('bernoulli', 'Jet hızlandıkça gradyent kareyle büyür', `Kapaktaki ve kapağın önündeki hızı değiştirin: Doppler zarfı derinleşir, gradyent ve darlık derecesi değişir. ${K8(1252)} ${K8(1254)}`, `Zarf şematiktir; denklem ${K8(1254)}, dereceler ${K8(1252)}`)}
  <p><b>ΔP = 4 (V₂² − V₁²)</b>. V₂ kapaktaki, V₁ kapağın hemen öncesindeki tepe hızdır. V₁ genellikle çok küçük kalır ve denklem <b>ΔP = 4V²</b> olur. V₁ 1,5 m/s’yi aşarsa hesaba katılmalıdır. ${K8(1254)}</p>
  <p>Kitabın örneğinde derin TG görüntüden sürekli dalga ile tepe hız 452 cm/s’dir: tepe gradyent 82, ortalama gradyent 53 mmHg, yani ciddi darlık. Ortalama gradyent, sistol boyunca anlık gradyentlerin ortalamasıdır ve zarf çizilerek bulunur. ${K8(1254)}</p>
  ${tablo(['Aort darlığı', 'Hafif', 'Orta', 'Ciddi'], [
    ['Tepe hız (m/s)', '2,6–2,9', '3,0–4,0', `≥ 4,0 ${K8(1252)}`],
    ['Ortalama gradyent (mmHg)', '&lt; 20', '20–40', `≥ 40 ${K8(1252)}`],
    ['Kapak alanı (cm²)', '&gt; 1,5', '1,0–1,5', `&lt; 1,0 ${K8(1252)}`],
    ['Alan indeksi (cm²/m²)', '&gt; 0,85', '0,6–0,85', `&lt; 0,6 ${K8(1252)}`]
  ])}
  <p>Tabloda orta ve ciddi aralıklar sınırda örtüşür. Ciddi sütunundaki ≥ işareti gereği 4,0 m/s ve 40 mmHg ilgili ölçüt için ciddi aralığa girer. ${K8(1252)}</p>
  <p>Küçük yapılı hastada alan vücut yüzeyine endekslenir; küçük bir alan onda yalnız orta darlık olabilir. Çok geniş vücut yüzeyinde endeksleme tartışmalıdır. ${K8(1252)}</p>
  <h3>Sayılar uyuşmuyorsa</h3>
  <ul>
    <li><b>Ekokardiyografi ile kateter.</b> Ekokardiyografi <em>anlık</em> tepe farkı, kateter ise sol ventrikül ve aort tepe basınçlarının farkını (peak-to-peak) bildirir. ${K8(1252)}</li>
    <li><b>Alan ile ortalama gradyent.</b> Uyumsuzlukta sol ventrikül işlevi, atım hacmi ve akım rezervi değerlendirilir. Boyutsuz indeks ve 3B planimetri destekleyicidir. ${K8(1252)}</li>
    <li><b>Genel anestezi.</b> Gradyent darlığı hafif gösterebilir. ${K8(1252)}</li>
    <li><b>Yüksek debi.</b> Yüksek gradyent darlığı değil, debiyi yansıtabilir. ${K8(1252)}</li>
    <li><b>Süreklilik denklemi.</b> Geometrik varsayımlar alanı olduğundan küçük hesaplatabilir. ${K8(1252)}</li>
  </ul>
  <p><b>Mitral darlıkta</b> gradyent, planimetri ve basınç yarılanma zamanı önerilir; süreklilik denklemi ve PISA ek bilgi verir. ${K8(1252)} Darlıkların anestezisi: <a href="#/dersler/klinik/03e">mitral</a>, <a href="#/dersler/klinik/03f">aort</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-basinc">
  <h2>Boşluk basınçları: önce VKİ, sonra jet</h2>
  <p class="intro">Yetersizlik veya şant jetinin hızı iki boşluk arasındaki basınç farkını verir; alıcı boşluğun basıncını eklerseniz kaynak boşluğunkini bulursunuz. ${K8(1254)}</p>
  ${sekil('basinc', 'VKİ çapından pulmoner arter basıncına', `VKİ çapını, inspirasyondaki çapı ve triküspit jet hızını değiştirin: sağ atriyum ve pulmoner arter sistolik basıncı tahmin edilir. ${K8('1254–1255')}`, `VKİ ile RAP tahmini yalnız spontan solunum içindir. Doppler izi şematiktir. ${K8('1254–1255')}`)}
  <h3>1. Sağ atriyum basıncı (RAP)</h3>
  <p>Spontan soluyan hastada VKİ’nin ekspirasyondaki en büyük çapı ile inspirasyondaki (“koklama” manevrası) en küçük çapı ölçülür: <b>cIVC = (D<sub>maks</sub> − D<sub>min</sub>) / D<sub>maks</sub> × 100</b>. ${K8(1254)}</p>
  ${tablo(['VKİ çapı', 'cIVC', 'RAP (aralık), mmHg'], [
    ['≤ 2,1 cm', '&gt; %50', `<b>3</b> (0–5), normal ${K8(1254)}`],
    ['≤ 2,1 cm', '&lt; %50', `<b>8</b> (5–10), orta ${K8(1254)}`],
    ['&gt; 2,1 cm', '&gt; %50', `<b>8</b> (5–10), orta ${K8(1254)}`],
    ['&gt; 2,1 cm', '&lt; %50', `<b>15</b> (10–20), yüksek ${K8(1254)}`]
  ])}
  <p>Arada kalan hastada, yükselmiş RAP’ın ikincil belirtileri tahmini aşağı ya da yukarı çeker. ${K8(1254)}</p>
  <h3>2. Kaynak boşluk = 4V² + alıcı boşluk</h3>
  <p>Triküspit yetersizlik jetinin tepe hızından pulmoner arter sistolik basıncı (PASP) tahmin edilebilir. ${K8(1254)} Modifiye bikaval ME görüntüsünde sürekli dalga Dopplerini jetle hizalayın. Sağ ventrikül sistolik basıncı (RVSP) için <b>RVSP = 4V² + RAP</b>. Sağ ventrikül çıkış yolunda tıkanıklık ya da pulmoner darlık yoksa RVSP ile PASP eşit sayılır. Örnek: 213 cm/s → 18 mmHg + RAP. ${K8(1255)}</p>
  <p><b>mPAP = 0,61 × PASP + 2 mmHg</b>. Kitap pulmoner hipertansiyonu mPAP ≥ 25 mmHg diye tanımlar; bu, yaklaşık 38 mmHg PASP’ye karşılık gelir. mPAP pulmoner yetersizliğin tepe hızından da tahmin edilebilir. ${K8(1254)}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitap pulmoner hipertansiyon eşiğini mPAP ≥ 25 mmHg verir. ${K8(1254)} Güncel ESC/ERS tanımı (2022) istirahatte sağ kalp kateterizasyonuyla ölçülen mPAP &gt; 20 mmHg’dir.</div>
  <p>Bu ölçümlerin hepsi şokta birleşir. Ekokardiyografi mekanizmayı (kardiyojenik, hipovolemik, dağıtıcı, obstrüktif) ayırır ve tedaviye yanıtı seri olarak izler. Çoğu klinisyen o anda gözle değerlendirir; eğitimli elde sayılar da değerlidir. ${K8(1254)} Devamı: <a href="#/dersler/klinik/35b">Ders 35b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Her önermeyi ötekilerden bağımsız olarak doğru ya da yanlış diye işaretleyin.</p>
  <div data-viz="mtf" data-q="kl35a-1"></div>
  <div data-viz="mtf" data-q="kl35a-2"></div>
  <div data-viz="mtf" data-q="kl35a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl35a-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Kalp dışı cerrahide açıklanamayan, hayatı tehdit eden hemodinamik instabilite sürüyor. TÖE endikasyonunu ve Barrett özofagusunun kararınıza etkisini açıklayın. Aort darlığından kuşkulanırsanız hangi ölçümleri yaparsınız? ${K8(1242)} ${K8(1252)}</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><b>Endikasyon.</b> Kalp dışı cerrahide kalıcı, açıklanamayan ve hayatı tehdit eden instabilite TÖE endikasyonudur. ${K8(1242)}</li>
    <li><b>Risk.</b> Barrett özofagusu göreceli kontrendikasyondur. Yarar–zararı tartın; darlık, divertikül, tümör, özofagus laserasyonu, özofajektomi öyküsü, aktif üst gastrointestinal kanama ya da perforasyon varsa prob ilerletmeyin. ${K8(1242)}</li>
    <li><b>Alternatif.</b> Pencere elverişliyse FoCUS: PLAX, PSAX, A4C, S4C ve SIVC. Soru kısa olsun, yanıt var ya da yok olsun; bozukluk bulunursa veya klinik şüphe sürerse kapsamlı inceleme isteyin. ${K8(1245)}</li>
    <li><b>İlk bakış.</b> TÖE seçilirse temel 11 görüntüde sol ventrikülün sistolik duvar kalınlaşması, sağ/sol ventrikül oranı (yaklaşık üçte iki), septum biçimi ve kapaklar. ${K8('1243–1247')}</li>
    <li><b>Aort kapağı.</b> Kalın, az açılan yaprakçık görürseniz derin TG’den sürekli dalga ile ölçün. Tepe hız ≥ 4 m/s, ortalama gradyent ≥ 40 mmHg ve kapak alanı &lt; 1 cm² ciddi darlıkla uyumludur. ${K8(1248)} ${K8(1252)} ${K8(1254)}</li>
    <li><b>Yorum.</b> Anestezi altında gradyent darlığı, renkli jet de mitral yetersizliği hafif gösterebilir. Gradyent ile alan uyuşmuyorsa sol ventrikül işlevine, atım hacmine ve akım rezervine bakın. ${K8(1249)} ${K8(1252)}</li>
    <li><b>İzlem.</b> LVOT kesit alanı ile VTI’yı çarparak atım hacmini seri ölçün; tek değerden çok eğilime güvenin ve tedaviye yanıtı böyle izleyin. ${K8('1253–1254')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Silindiri çizin: taban π(d/2)², boy VTI. 2,1 cm, 17,6 cm ve 76/dk ile 4,6 L/dk’yı bulun. ${K8(1253)} Yanına normal, bozulmuş gevşeme, psödonormal ve kısıtlı mitral akımı dört küçük E–A çifti olarak ekleyin. ${K8(1251)}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Psödonormal akımı normalden nasıl ayırırsınız? ${K8('1251–1252')} (2) PASP’yi triküspit jetinden nasıl hesaplarsınız, ne zaman geçersizdir? ${K8('1254–1255')} (3) Septumun düzleşme zamanı hacim yükünü basınç yükünden nasıl ayırır? ${K8(1247)} (4) TAPSE kalp cerrahisinden sonra neden dikkatle yorumlanır? ${K8(1251)} (5) Çıkan aort ateromu için neden epiaortik ultrason? ${K8('1243–1245')}</div>
</section>

<section class="wrap blk ders-sec" id="kl35a-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Erişkin açık kalp ve torasik aort cerrahisinde, kontrendikasyon yoksa, TÖE; kalp dışı cerrahide açıklanamayan, kalıcı ve hayatı tehdit eden instabilitede TÖE. ${K8(1242)}</li>
    <li>Temel inceleme 11, kapsamlı inceleme 28 görüntü; büyük bir seride TÖE’ye bağlı olası komplikasyon %1,4. ${K8(1243)}</li>
    <li>FoCUS: üç pencere, beş görüntü, evet–hayır yanıtı. Negatif sonuç klinik şüpheyi kapatmaz. ${K8('1245–1246')}</li>
    <li>D biçimli sol ventrikül diyastolde belirginse hacim, sistol sonunda belirginse basınç yükü. ${K8(1247)}</li>
    <li>Sağ ventrikülde anormal: FAC &lt; %35, TAPSE &lt; 17 mm, s′ &lt; 9,5 cm/s. ${K8(1251)}</li>
    <li>E:A normal görünse de düşük e′ ve 14’ü aşan ortalama E:e′ yüksek dolum basıncını düşündürür. ${K8('1251–1252')}</li>
    <li>SV = CSA × VTI. Proksimal hız ihmal edilebilirse ΔP = 4V². Sağ ventrikül çıkış yolu tıkanıklığı ve pulmoner darlık yoksa PASP ≈ 4V² + RAP (V, triküspit yetersizlik jetinin tepe hızıdır). ${K8('1252–1255')}</li>
    <li>Genel anestezi altında mitral yetersizliği ve aort darlığının şiddeti olduğundan az tahmin edilebilir. ${K8(1249)} ${K8(1252)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="35a"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/34c">← Viskoelastik koagülasyon testleri (TEG/ROTEM algoritması), TXA, faktör konsantreleri ve acil antikoagülan geri döndürme</a>
    <a href="#/dersler/klinik/35b">Sonraki: Acil ekokardiyografi (Rescue Echo: hipovolemi, SAM, tamponad, PE), perioperatif FoCUS ve sıvı yanıtlılığı (ΔIVC/ΔSVC) →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler });

  VERI.sorular['kl35a-1'] = soru(1,
    'Perioperatif TÖE ve odaklanmış kardiyak ultrason (FoCUS) hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C1 B37 · Endikasyon, güvenlik ve görüntü elde etme', [
      { t: 'Özofagus varisleri TÖE için kesin kontrendikasyondur.', d: false,
        n: 'Yanlış. Varisler göreceli listededir; kesin olanlar divertikül, laserasyon, darlık, tümör, aktif üst gastrointestinal kanama, özofajektomi öyküsü ve perfore organdır [[K8 C1 s. 1242]].' },
      { t: 'Kalp dışı cerrahide kalıcı, açıklanamayan ve hayatı tehdit eden hemodinamik instabilite TÖE için endikasyondur.', d: true,
        n: 'Doğru. Kılavuz bu durumda TÖE’yi endike sayar [[K8 C1 s. 1242]].' },
      { t: 'Temel perioperatif TÖE incelemesi 28 görüntüden oluşur.', d: false,
        n: 'Yanlış. Temel inceleme 11 görüntüdür; 28 görüntü, bu 11’i de içeren kapsamlı incelemenin sayısıdır [[K8 C1 s. 1243]].' },
      { t: 'FoCUS’ta patoloji saptanmadığında, klinik kalp hastalığı kuşkusu sürse bile kapsamlı ekokardiyografi gerekmez.', d: false,
        n: 'Yanlış. Klinik kuşku sürüyorsa negatif FoCUS’un ardından da kapsamlı ekokardiyografi yapılmalıdır [[K8 C1 s. 1245]].' },
      { t: 'Subkostal dört boşluk görüntüsü göğüs kompresyonlarına ara verilmeden alınabilir.', d: true,
        n: 'Doğru. Bu özellik onu kalp durmasında kullanışlı yapar [[K8 C1 s. 1247]].' }
    ]);

  VERI.sorular['kl35a-2'] = soru(2,
    'Ventrikül işlevinin ekokardiyografik değerlendirilmesi hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C1 B37 · Sistolik ve diyastolik işlev', [
      { t: 'TTE ile ölçülen 14 mm’lik TAPSE, sağ ventrikül sistolik işlev bozukluğuyla uyumludur.', d: true,
        n: 'Doğru. Eşik 17 mm’dir; daha küçük değer sistolik disfonksiyonla uyumludur [[K8 C1 s. 1251]].' },
      { t: 'Sağ ventrikülün aşırı basınç yükünde septal düzleşme en çok sistol sonunda belirgindir.', d: true,
        n: 'Doğru. Basınç yükünde düzleşme bütün döngüde vardır ve sistol sonunda doruk yapar; hacim yükünde ise esas olarak orta–geç diyastoldedir [[K8 C1 s. 1247]].' },
      { t: 'Derece 1 diyastolik disfonksiyonda transmitral E:A oranı 2’nin üzerindedir.', d: false,
        n: 'Yanlış. Derece 1’de E, A’dan küçüktür; 2’nin üzerindeki oran kısıtlı modelin (derece 3) bulgusudur [[K8 C1 s. 1251]].' },
      { t: 'Global boylamsal gerinim, EF azalmadan önce sistolik disfonksiyonu gösterebilir.', d: true,
        n: 'Doğru. Gerinim EF düşmeden bozulabilir. Normal sistolik işlevde yaklaşık −%20 ya da daha negatif bir değer beklenir [[K8 C1 s. 1249]].' },
      { t: 'Önemli kapak yetersizliğinde normal bir EF, miyokart kontraktilitesinin normal olduğunu kanıtlar.', d: false,
        n: 'Yanlış. Bu hastalarda kontraktilite azalmış ve kalp debisi düşük olduğu halde EF normal kalabilir [[K8 C1 s. 1249]].' }
    ]);

  VERI.sorular['kl35a-3'] = soru(3,
    'Doppler ile yapılan kapak ve basınç ölçümleri hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C1 B37 · Kapak işlevi ve hemodinamik ölçümler', [
      { t: 'Renkli Doppler jet alanının gözle tahmini, mitral yetersizliğin şiddetini belirlemenin güvenilir yoludur.', d: false,
        n: 'Yanlış. Jet alanının boyutu teknik ve hemodinamik etkenlere bağlıdır, görsel tahmini güvenilir değildir [[K8 C1 s. 1249]].' },
      { t: 'Aort kapağında 5 m/s’lik tepe hız, basitleştirilmiş Bernoulli denklemine göre 100 mmHg’lik tepe gradyente karşılık gelir.', d: true,
        n: 'Doğru. ΔP = 4V² = 4 × 5² = 100 mmHg [[K8 C1 s. 1254]].' },
      { t: 'VTI sabitken hesaplanan atım hacmi LVOT çapının karesiyle doğru orantılıdır.', d: true,
        n: 'Doğru. SV = π(d/2)² × VTI olduğundan çapın iki katına çıkması, aynı VTI ile hesaplanan hacmi dört katına çıkarır [[K8 C1 s. 1253]].' },
      { t: 'Spontan soluyan hastada 2,5 cm’lik ve inspirasyonda %50’den az daralan VKİ, yüksek sağ atriyum basıncını düşündürür.', d: true,
        n: 'Doğru. Çap 2,1 cm’nin üzerinde ve kollabsibilite %50’nin altındaysa tahmin 15 (10–20) mmHg’dir [[K8 C1 s. 1254]].' },
      { t: 'İnen aortta 20 cm/s’nin üzerinde süren holodiyastolik ters akım, ciddi aort yetersizliğine özgüdür.', d: true,
        n: 'Doğru. Mitral yetersizlikte karşılığı pulmoner vende, triküspit yetersizliğinde hepatik vende sistolik ters akımdır [[K8 C1 s. 1252]].' }
    ]);
})();
