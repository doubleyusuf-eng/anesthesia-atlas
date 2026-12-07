VERI.sorular = VERI.sorular || {};
// Her dalın açıklaması, şekil kurulmadan önce de sayfa içeriğinde okunabilir.
const KL11A_DALLAR = {
  neden: [
    ['Başlangıç', 'ABH şüphesi', 'Kan, idrar ve ultrasonografi', 'İlk incelemeler hem idrar yolu tıkanıklığına hem de böbrek dokusundaki bir hastalığa işaret edebilir. [[K7 s. 1258]]'],
    ['İmmün neden', 'Glomerülonefrit veya vaskülit', 'Seroloji ve gerekirse biyopsi', 'Kan ve idrar bulguları glomerüler hastalığı düşündürüyorsa antikorları, komplemanı ve enfeksiyon serolojilerini klinik bağlamda seçin. [[K7 s. 1258]]'],
    ['İnterstisyel nefrit', 'İnterstisyel nefrit şüphesi', 'Kan ve idrarda eozinofil', 'Klinik bulgular interstisyel nefrite yöneltiyorsa periferik eozinofili ve eozinofilüri araştırılabilir, böbrek biyopsisi de düşünülebilir. [[K7 s. 1258]]'],
    ['Kompartman', 'Abdominal kompartman şüphesi', 'Mesane içi basınç', 'Klinik tablo abdominal kompartman sendromuna işaret ediyorsa basıncı mesane üzerinden değerlendirmek nedene yönelik bir incelemedir. [[K7 s. 1258]]'],
    ['TTP / HÜS', 'TTP veya HÜS şüphesi', 'Kan hücreleri ve hemoliz bulguları', 'TTP veya HÜS düşünülüyorsa trombosit ve retikülositleri, eritrosit fragmanlarını, LDH, bilirubin ve haptoglobini birlikte değerlendirin. [[K7 s. 1258]]'],
    ['Miyelom', 'Miyelom şüphesi', 'Serum ve idrar elektroforezi', 'Miyelom olasılığı ileri incelemeyi serum ve idrarda protein elektroforezine yöneltir, böbrek biyopsisi de düşünülebilir. [[K7 s. 1258]]'],
    ['Sepsis', 'Sepsis şüphesi', 'Kan ve idrar kültürleri', 'Sepsis düşünüldüğünde kültürler ve inflamasyon belirteçleri, klinik değerlendirmeyi tamamlayan incelemeler arasındadır. [[K7 s. 1258]]'],
    ['Kas hasarı', 'Rabdomiyoliz şüphesi', 'Kreatin kinaz ve miyoglobin', 'Başlangıç incelemelerinin ardından kas yıkımı ön plana çıkıyorsa kreatin kinaz ve miyoglobin bu olasılığı araştırmaya yardım eder. [[K7 s. 1258]]'],
    ['Kalp', 'Kardiyorenal sendrom şüphesi', 'Kalp belirteçleri ve görüntüleme', 'Kalbin katkısı düşünülüyorsa troponin, CK-MB ve NT-proBNP ile kalp görüntülemesi ileri incelemenin yönünü oluşturur. [[K7 s. 1258]]']
  ],
  evre: [
    ['Evre I', ['Kreatinin ×1,5–1,9 veya','48 saatte ≥26,5 µmol/L artış'], ['İdrar <0,5 mL/kg/saat','6 saatten uzun'], 'İdrar çıkışı eşiğin altındaysa süreyi belirleyin, kreatinin ölçütü için de önceki değerle karşılaştırın. [[K7 s. 1262]]'],
    ['Evre II', 'Kreatinin ×2,0–2,9', ['İdrar <0,5 mL/kg/saat','12 saatten uzun'], 'İdrar çıkışı için eşik evre I ile aynıdır, fakat bu düzeyde daha uzun süre kalınması evre II ölçütünü karşılar. [[K7 s. 1262]]'],
    ['Evre III', ['Kreatinin ×3 veya ≥353,6 µmol/L','ya da replasman tedavisi'], ['İdrar <0,3 mL/kg/saat ≥24 saat','veya 12 saat anüri'], 'Replasman tedavisine başlanması kreatinin düzeyinden bağımsız bir evre III ölçütüdür. [[K7 s. 1262]]']
  ],
  opioid: [
    ['Morfin', 'Morfin-6-glukuronid', 'Solunum depresyonu uzayabilir', 'Ana ilaç karaciğerde metabolize edilse bile böbrek yetmezliğinde aktif morfin metaboliti birikebilir. [[K7 s. 1270]]'],
    ['Meperidin', 'Normeperidin birikimi', ['Solunum depresyonu uzayabilir','Nöbet eğilimi artabilir'], 'Meperidinin biriken metaboliti normeperidin için solunum depresyonuna ek olarak nöbet olasılığını da değerlendirin. [[K7 s. 1270]]'],
    ['Remifentanil', 'Kanda hızlı ester hidrolizi', ['Farmakokinetik böbrek','işlevinden etkilenmez'], 'Bu opioidin etkisini sonlandıran hızlı hidroliz, böbrek işlevindeki azalmanın farmakokinetiği neden değiştirmediğini açıklar. [[K7 s. 1270]]']
  ],
  gaz: [
    ['Uçucu ajan', ['Kronik yetmezlik ve','hemoglobin <5 g/dL'], 'İndüksiyon ve uyanma hızlanabilir', 'Ağır anemide olası açıklama kan/gaz dağılım katsayısındaki azalmadır, hafif veya orta derecede böbrek bozukluğunda ise alım ve dağılım değişmez. [[K7 s. 1271]]'],
    ['Oksijen', ['Son dönem hastalık ve','hemoglobin <7 g/dL'], 'FiO₂ ≥%50 düşünülebilir', 'Bazı klinisyenler arteriyel oksijen içeriğini artırmak için azot protoksiti veya havayı sınırlar. [[K7 s. 1271]]']
  ],
  potasyum: [
    ['Hiperkalemi yok', 'İndüksiyonda hiperkalemi yok', 'Süksinilkolin kullanılabilir', 'Böbrek yetmezliğinin varlığı tek başına süksinilkolin kullanımına engel oluşturmaz, karar indüksiyon anındaki potasyumla birlikte verilir. [[K7 s. 1271]]'],
    ['Potasyum yüksek', 'Hiperkalemi saptanmış', 'Süksinilkolinden kaçının', 'Serum potasyumunun yüksek olduğu bilinen böbrek yetmezliği hastasında kitap süksinilkolinden kaçınılmasını önerir. [[K7 s. 1271]]'],
    ['Sonuç bilinmiyor', 'Potasyum henüz bilinmiyor', 'Süksinilkolinden kaçının', 'Potasyum sonucu bilinmiyorsa hasta, indüksiyon sırasında hiperkalemisi olmadığı gösterilmiş gruba alınamaz. [[K7 s. 1271]]']
  ]
};
(function () {
  const soru = (no, kok, kaynak, onermeler) => ({
    no, kok, kaynak, kagit: 'Paper B · Klinik anestezi',
    onermeler: onermeler.map(([t, d, n]) => ({ t, d, n }))
  });
  VERI.sorular['kl11a-1'] = soru(1, 'Kreatinin ve filtrasyon', '[[K7 s. 1265–1267]]', [
    ['Akut GFR düşüşünden hemen sonra kreatinin yeni denge değerine ulaşır.', false, 'Serum düzeyinin yeni dengeye ulaşması 48–72 saat sürer. [[K7 s. 1266]]'],
    ['Azalan kas kütlesi yaşlı hastada GFR kaybını maskeleyebilir.', true, 'Kas kütlesi azalınca kreatinin üretimi de düşer. [[K7 s. 1266]]'],
    ['İleri böbrek hastalığında tübüler sekresyon ölçülen kreatinin klirensini gerçek GFR’nin altına indirir.', false, 'Proksimal sekresyon, ölçülen klirensi gerçek GFR’nin üzerine çıkarır. [[K7 s. 1267]]'],
    ['Düşük tübüler akımda ürenin geri emilimi artar.', true, 'Kreatinin atılımı bu mekanizmayla değişmediğinden BUN/kreatinin oranı yükselebilir. [[K7 s. 1267]]'],
    ['Kreatininin böbrekten atılımında tübüler geri emilim belirleyicidir.', false, 'Kreatinin süzülür, az miktarda salgılanır ve geri emilmez. [[K7 s. 1265]]']
  ]);
  VERI.sorular['kl11a-2'] = soru(2, 'İdrar ve ilaç metabolitleri', '[[K7 s. 1268–1270]]', [
    ['Gece açlığından sonra idrar özgül ağırlığının 1,018 üzerinde olması korunmuş konsantrasyon yeteneğini destekler.', true, 'Bu koşulda eşik üzerindeki değer, tübüllerin idrarı yoğunlaştırabildiğini gösterir. [[K7 s. 1268]]'],
    ['Proteinüri saptandığında günlük atılımı ölçmek için iki saatlik toplama önerilir.', false, 'Protein atılımı 24 saatlik idrarda ölçülür. [[K7 s. 1268]]'],
    ['Normeperidin birikimi nöbet eğilimini artırabilir.', true, 'Meperidinin bu metaboliti böbrek yetmezliğinde birikebilir ve nöbeti kolaylaştırabilir. [[K7 s. 1270]]'],
    ['Hipoalbüminemide etomidatın etkisi güçlenebilir.', true, 'Proteine daha az bağlanması etomidatın farmakolojik etkisini artırabilir. [[K7 s. 1269]]'],
    ['Remifentanilin ana yıkım yolu glomerüler filtrasyondur.', false, 'Remifentanil kanda hızlı ester hidrolizine uğrar. [[K7 s. 1270]]']
  ]);
  VERI.sorular['kl11a-3'] = soru(3, 'Nöromüsküler blok ve geri döndürme', '[[K7 s. 1271–1273]]', [
    ['Böbrek yetmezliğinde indüksiyon potasyumu bilinmiyorsa süksinilkolin kullanılabilir.', false, 'Potasyum yüksekse veya bilinmiyorsa süksinilkolinden kaçınılır. [[K7 s. 1271]]'],
    ['Diyaliz sonrası kolinesteraz azalmasına rağmen süksinilkolin bloğunda belirgin uzama seyrektir.', true, 'Üremik hastada bildirilen enzim azalması nadiren belirgin blok uzamasına yol açar. [[K7 s. 1271]]'],
    ['Pankuronyum kullanılırsa nöromüsküler işlev yakından izlenmelidir.', true, 'Pankuronyumun eliminasyonu büyük ölçüde böbreğe bağımlıdır. [[K7 s. 1272]]'],
    ['Böbrek bozukluğunda neostigminin yarı ömrü uzar.', true, 'Böbrekten atılım baskın olduğu için neostigminin yarı ömrü en az kas gevşeticiler kadar uzar. [[K7 s. 1272–1273]]'],
    ['Böbrek replasman tedavisi alan hastada kitap sugammadeks kullanımını önermemektedir.', true, 'Gerekçe, hastanın dolaşımda kalan ilaç kompleksine uzun süre maruz kalabilmesidir. [[K7 s. 1273]]']
  ]);
  const nav = [['risk','Risk ve neden'],['evre','Evreleme'],['kan','Kan testleri'],['idrar','İdrar'],['ilac','İntravenöz ilaçlar'],['gaz','İnhalasyon'],['blok','Blok ve geri döndürme'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];
  const sekil = (id, baslik, cap) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl11a_${id}">${(KL11A_DALLAR[id] || []).map(([ad,,,metin]) => `<p><b>${ad}.</b> ${metin}</p>`).join('')}</div><p class="viz-cap" aria-live="polite">${cap}</p></div>`;
  const liste = rows => '<dl class="kl11a-liste">' + rows.map(([ad, metin]) => `<div><dt>${ad}</dt><dd>${metin}</dd></div>`).join('') + '</dl>';
  SAYFALAR['dersler/klinik/11a'] = {
    grup:'dersler', eyebrow:'Klinik · Bölüm 11 · Ders 11a',
    baslik:'Böbrek işlevinin değerlendirilmesi ve bozulmuş böbrek işlevinde anestezikler',
    lede:'Kreatinin henüz yükselmemişken filtrasyon azalmış olabilir. [[K7 s. 1266]] Böbreğin atılım gücünü nasıl değerlendirirsiniz ve bu bilgi anestezik seçiminizi nasıl değiştirir?',
    html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${nav.map(([id,ad])=>`<button type="button" data-scroll="kl11a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl11a-risk"><h2>Akut böbrek hasarının nedenini aramak</h2>
<p class="intro">Ameliyat sonrası serum kreatininindeki küçük artışlar bile morbidite ve mortalite artışıyla ilişkilidir. [[K7 s. 1259]]</p>
${sekil('neden','Klinik şüphe → hedef doku → örnek ve test','Bir şüphe seçin: şekil ilgili organı ya da nefron bölümünü ve istenecek örneği gösterir. [[K7 s. 1258]]')}
${sekil('ustsistem','Üriner sistem anatomisi ve mesane içi basınç ölçümü','Koronal böbrek kesiti, üreterler ve abdominal kompartman şüphesinde mesane basıncı düzeneği. [[K7 s. 1258]]')}
<p>Akut böbrek hasarı (ABH) hastaneye yatırılanların %5’ine kadarında, yoğun bakım hastalarının ise yaklaşık yarısında görülür. [[K7 s. 1257]] Genel cerrahi sonrası sıklık %1–5 veya daha yüksek olabilir, kardiyotorasik ve vasküler girişimlerde %30’a ulaşabilir. [[K7 s. 1257]]</p>
${liste([
['Ameliyat öncesi risk','Önceden böbrek hastalığı, hipertansiyon, diyabet, karaciğer hastalığı, multipl miyelom ve yaşın 55’in üzerinde olması riski artırır. [[K7 s. 1258]] Travma, ezilme yaralanması, sepsis, hipovolemi ve obstrüktif sarılık da değerlendirilir. [[K7 s. 1257–1258]]'],
['İlaç ve kontrast öyküsü','Radyokontrast madde, bazı antibiyotikler, anjiyotensin dönüştürücü enzim inhibitörleri ve nonsteroid antiinflamatuvar ilaçlar akut kötüleşmeye katkıda bulunabilir. [[K7 s. 1257–1258]]'],
['Organ etkileri','Sıvı ve elektrolit bozukluklarına solunum yetmezliği, majör kardiyovasküler olaylar, bilinç değişikliği, karaciğer işlev bozukluğu ve gastrointestinal kanama eşlik edebilir. [[K7 s. 1257–1258]] Bağışıklık yanıtının zayıflaması enfeksiyon ve sepsise zemin hazırlar. [[K7 s. 1258]] ABH kronik böbrek hastalığının önemli bir nedenidir ve perioperatif bakım maliyetini artırır. [[K7 s. 1257–1258]]'],
['Perioperatif korunma','Kalp cerrahisinde, büyük aort rekonstrüksiyonlarında ve ağır fizyolojik stres yaratan girişimlerde yeterli hidrasyon ve renal kan akımının korunması özellikle önemlidir. [[K7 s. 1257]] Bu girişimlerde renal yetersizliği olan hastanın yönetimi, belirgin böbrek yetmezliği olan hastanınki kadar önem taşır. [[K7 s. 1257]] Koruma amacıyla mannitol, düşük doz dopamin infüzyonu, kıvrım diüretiği veya fenoldopamın etkinliği kanıtlanmamıştır. [[K7 s. 1257]]']
])}
<p>Glomerüler veya tübüler işlev bozukluğu ile üriner obstrüksiyon ayırıcı tanıdadır. [[K7 s. 1259]] İlk incelemede lökosit formüllü kan sayımı, idrar çubuğu, sediment mikroskopisi, renal ultrasonografi ve serum kalsiyumu değerlendirilir. [[K7 s. 1258]] Gerektiğinde idrarda elektrolitler, üre, ürik asit ve osmolarite incelenir. [[K7 s. 1258]]</p>
<p>Hipovolemi ve obstrüksiyon dışlandığı halde neden belirsizse veya başlangıç testleri anormalse, klinik şüpheye göre aşağıdaki incelemeler düşünülür. [[K7 s. 1258]]</p>
${liste([
['Glomerülonefrit veya vaskülit','ANCA, ANA, anti-GBM, anti-dsDNA, C3/C4, ENA, immünoglobulinler ve kriyoglobulinler araştırılabilir. [[K7 s. 1258]] Hepatit ve HIV serolojisi ile böbrek biyopsisi değerlendirmeyi tamamlayabilir. [[K7 s. 1258]]'],
['İnterstisyel nefrit','Kanda ve idrarda eozinofiller değerlendirilir, böbrek biyopsisi düşünülebilir. [[K7 s. 1258]]'],
['Abdominal kompartman sendromu','Mesane içi basınç ölçümü düşünülebilir. [[K7 s. 1258]]'],
['Trombotik trombositopenik purpura (TTP) veya hemolitik üremik sendrom (HÜS)','Eritrosit fragmanları, laktat dehidrogenaz (LDH), trombositler, retikülositler, haptoglobin ve bilirubin değerlendirilir. [[K7 s. 1258]]'],
['Rabdomiyoliz veya miyelom','Rabdomiyoliz için kreatin kinaz ve miyoglobin, miyelom için serum ve idrar protein elektroforezi ile böbrek biyopsisi düşünülür. [[K7 s. 1258]]'],
['Sepsis veya kardiyorenal sendrom','Sepsis şüphesinde kan ve idrar kültürleri ile inflamasyon belirteçleri araştırılır. [[K7 s. 1258]] Kardiyorenal neden düşünülüyorsa troponin, CK-MB, NT-proBNP ve kalp görüntülemesi incelenir. [[K7 s. 1258]]']
])}</section>

<section class="wrap blk ders-sec" id="kl11a-evre"><h2>Kreatinin değişimi ve idrar çıkışıyla evreleme</h2>
<p class="intro">KDIGO, RIFLE ve AKIN sistemlerini birleştirir ve kreatinin değişimini belirli bir zaman aralığında değerlendirir. [[K7 s. 1259]]</p>
${sekil('evre','KDIGO evresi: kreatinin artışı ve oligürinin süresi','Kreatinin oranını, idrar çıkışını ve süresini değiştirin, iki ölçütten yüksek olan evreyi belirler. [[K7 s. 1262]]')}
${sekil('idrarolcer','Saatlik idrar ölçümü ve kapalı drenaj sistemi','ABH evrelemesinde saatlik idrar çıkışının izlendiği kapalı ölçüm haznesi ve toplama sistemi. [[K7 s. 1262]]')}
<p>KDIGO için kreatininin 48 saatte en az 0,3 mg/dL yükselmesi veya önceki 7 günde başlangıcın en az 1,5 katına çıktığının bilinmesi ya da varsayılması tanıyı destekler. [[K7 s. 1259–1262]] Tablo, KDIGO tanımı için mutlak artışı ≥26 µmol/L olarak da verir. [[K7 s. 1262]] AKIN tanımında hem mutlak artış (≥0,3 mg/dL, ≥26,4 µmol/L) hem de oransal artış (≥%50) için pencere 48 saattir. [[K7 s. 1262]]</p>
${liste([
['Evre I · RIFLE risk','RIFLE’de kreatinin başlangıcın 1,5–2 katına çıkar veya glomerüler filtrasyon hızı (GFR) >%25 düşer. [[K7 s. 1262]] AKIN için artış ≥26 µmol/L veya düzey başlangıcın 1,5–2 katıdır. [[K7 s. 1262]] KDIGO evre I ölçütü 48 saatte ≥26,5 µmol/L artış veya başlangıcın 1,5–1,9 katıdır. [[K7 s. 1262]] Üç sistemde de idrar çıkışının 6 saatten uzun süre <0,5 mL/kg/saat olması bu evreyi karşılar. [[K7 s. 1262]]'],
['Evre II · RIFLE hasar','RIFLE ve AKIN’da kreatinin başlangıcın 2 katını aşar ve 3 katına kadar çıkar. [[K7 s. 1262]] RIFLE ayrıca GFR’de >%50 düşüşü kabul eder. [[K7 s. 1262]] KDIGO için kreatinin başlangıcın 2,0–2,9 katıdır, ortak idrar ölçütü 12 saatten uzun süre <0,5 mL/kg/saattir. [[K7 s. 1262]]'],
['Evre III · RIFLE yetmezlik','RIFLE ve AKIN’da kreatinin başlangıcın 3 katını aşar veya en az 44 µmol/L akut artışla ≥354 µmol/L olur. [[K7 s. 1262]] RIFLE için GFR’de >%75 düşüş, AKIN için ise önceki evreden bağımsız olarak böbrek replasman tedavisine başlanması da yeterlidir. [[K7 s. 1262]] KDIGO’da kreatininin başlangıcın 3 katına çıkması, ≥353,6 µmol/L’ye yükselmesi veya kreatininden bağımsız olarak replasman tedavisine başlanması bu evreyi karşılar. [[K7 s. 1262]] Ortak idrar ölçütü en az 24 saat <0,3 mL/kg/saat çıkış veya 12 saat anüridir. [[K7 s. 1262]]'],
['RIFLE’de süre','Kayıp, böbrek işlevinin 4 haftadan uzun süre tamamen yitirilmesidir. [[K7 s. 1262]] Son dönem kategorisinde hastalık 3 aydan uzun sürer. [[K7 s. 1262]]']
])}
<p>Kreatinin ve idrar miktarı böbreğin atılım işlevini değerlendirir, endokrin, metabolik ve immünolojik işlevlerini göstermez. [[K7 s. 1259]] Plazma ve idrarda araştırılan belirteçlerin bazıları ticari olarak mevcuttur ve tanı, evreleme veya prognoza katkı sağlayabilir. [[K7 s. 1259]]</p>
${liste([
['Glomerüler işlev','Kreatinin, sistatin C ve hepsidin bu grupta yer alır. [[K7 s. 1264]]'],
['Tübüler işlev veya hasar','Kitap AAP, ALP, α-GST, n-GST, γ-GT, hepsidin, IGFBP-7, KIM-1, L-FABP, α₁ ve β₂ mikroglobulin, mikroRNA, NAG, netrin-1, NGAL, RBP ve TIMP-2’yi gösterir. [[K7 s. 1264]] AAP alanin aminopeptidazı, ALP alkalen fosfatazı, KIM-1 böbrek hasarı molekülü-1’i ve RBP retinol bağlayıcı proteini ifade eder. [[K7 s. 1264]]'],
['İnflamasyon ve onarım','Kalprotektin, IL-18, hepatosit büyüme faktörü ve proenkefalin bu süreçlerin belirteçleri arasında yer alır. [[K7 s. 1264]]']
])}
</section>
<section class="wrap blk ders-sec" id="kl11a-kan"><h2>Üre, kreatinin ve klirens aynı soruyu mu yanıtlar?</h2>
<p class="intro">Serum kreatinini, üretim ve dağılım dengedeyken filtrasyon hakkında bilgi verir, kritik hastada tek ölçüm yanıltıcı olabilir. [[K7 s. 1265]]</p>
${sekil('egri','Kreatinin iki katına çıkarsa GFR nasıl değişir?','Eğri, üretim sabitken iki denge durumu arasındaki ters ilişkiyi gösterir: her iki katına çıkış GFR’nin yarıya indiğini gösterir. [[K7 s. 1265–1266]]')}
<h3>Kan üre azotu (BUN)</h3>
<p>Amino asitlerin deaminasyonu sırasında açığa çıkan amonyak, başlıca karaciğerde üreye çevrilir ve toksik düzeylere ulaşması önlenir. [[K7 s. 1264]] Kitabın özet tepkimesi 2 NH₃ + CO₂ → H₂N–CO–NH₂ + H₂O şeklindedir. [[K7 s. 1264]]</p>
${liste([
['Üretim ve atılım','BUN, protein katabolizması arttıkça yükselir, glomerüler filtrasyon arttıkça düşer. [[K7 s. 1265]] Bu nedenle katabolizma normal ve kararlı olmadıkça tek başına GFR’yi güvenilir biçimde göstermez. [[K7 s. 1265]] Süzülen ürenin %40–50’si tübüllerden pasif olarak geri emilir, hipovolemide bu pay artar. [[K7 s. 1265]]'],
['Düzeyi yorumlama','Normal BUN 10–20 mg/dL’dir, açlık ve karaciğer hastalığında daha düşük olabilir. [[K7 s. 1265]] Yüksek değer düşük GFR’den veya artmış protein yıkımından kaynaklanabilir. [[K7 s. 1265]] Travma, sepsis, gastrointestinal sistemde ya da büyük hematomda kanın parçalanması ve proteinden zengin beslenme BUN’u yükseltebilir. [[K7 s. 1265]] BUN >50 mg/dL genellikle böbrek işlev bozukluğuna eşlik eder. [[K7 s. 1265]]'],
['BUN/kreatinin oranı','Perfüzyon azalır veya idrar yolu tıkanırsa tübüler akım yavaşlayabilir. [[K7 s. 1267]] Üre geri emilimi artarken kreatinin atılımı bu mekanizmayla değişmez ve oran 10:1’i aşar. [[K7 s. 1267]] Hacim kaybında, konjestif kalp yetmezliği, siroz veya nefrotik sendrom gibi ödemli durumlarda ve obstrüktif üropatide >15:1 görülebilir. [[K7 s. 1267]] Artmış protein katabolizması da oranı yükseltebilir. [[K7 s. 1267]]']
])}
<h3>Kreatininin üretimi ve ölçümün zamanlaması</h3>
<p>Kas metabolizmasının ürünü kreatin, enzim gerektirmeden kreatinine dönüşür. [[K7 s. 1265]] Günlük üretim çoğu kişide görece sabittir ve kas kütlesine bağlıdır, erkeklerde ortalama 20–25, kadınlarda 15–20 mg/kg’dır. [[K7 s. 1265]] Kreatinin glomerülden süzülür, az miktarda tübüler sekresyona uğrar ve geri emilmez. [[K7 s. 1265]]</p>
<p>Ayaktan izlenen, kas kütlesi kararlı hastada serum kreatinini genellikle GFR hakkında güvenilir bilgi verir. [[K7 s. 1265]] Normal aralık erkeklerde 0,8–1,3, kadınlarda 0,6–1 mg/dL’dir. [[K7 s. 1266]] GFR akut olarak değiştiğinde kreatininin yeni dengeye ulaşması 48–72 saat alır. [[K7 s. 1266]]</p>
${liste([
['Beklenenden yüksek','Et yenmesi, rabdomiyoliz, ABH’ye bağlı filtrasyon kaybı veya trimetoprim ve simetidine bağlı tübüler sekresyon azalması akut yükselmeye yol açabilir. [[K7 s. 1263]] Kaslı vücut yapısı ve kronik böbrek hastalığı bazal değeri yükseltebilir, kitap Afro-Karayip kökenini de yüksek üretimle ilişkilendirir. [[K7 s. 1263]]'],
['Beklenenden düşük','Sepsiste üretim azalabilir, akut sıvı yükü veya siroz, nefrotik sendrom ve kalp yetmezliğine bağlı ödem dağılım hacmini artırarak yükselişi maskeleyebilir. [[K7 s. 1263]] Beslenmede protein ve pişmiş et miktarının düşük olması bazal değeri düşürebilir. [[K7 s. 1263]] Kadınlarda, ileri yaşta, kas kaybında, ampütasyonda, malnütrisyonda ve kritik hastalıkta düşük kas kütlesi üretimi azaltabilir. [[K7 s. 1263]]'],
['Ölçüm girişimi','Jaffé yönteminde hiperglisemi, diyabetik ketoasidoz, geç santrifüj, hemoliz ve yüksek total protein yalancı yüksek değer verebilir. [[K7 s. 1263]] Enzimatik yöntemde yüksek total protein ve lidokain aynı yönde etki gösterebilir. [[K7 s. 1263]] Hiperbilirubinemi her iki yöntemde, hemoliz ise enzimatik yöntemde yalancı düşüklük yapabilir. [[K7 s. 1263]]']
])}
<p>Çoğu kişide 20 yaşından sonra GFR her on yılda yaklaşık %5 azalırken kas kütlesi de azalır ve kreatinin görece normal kalabilir. [[K7 s. 1266]] Günlük üretim 10 mg/kg’a inebildiğinden yaşlı hastada küçük bir kreatinin artışı büyük bir GFR değişimini yansıtabilir. [[K7 s. 1266]]</p>
<h3>Tahmini ve ölçülen kreatinin klirensi</h3>
<p>Erkekte tahmini klirens (mL/dk) = [(140 − yaş) × yağsız vücut ağırlığı (kg)] / [72 × plazma kreatinini (mg/dL)]. [[K7 s. 1266]] Kitap kadınlarda daha düşük kas kütlesini hesaba katmak için sonucu 0,85 ile çarpar. [[K7 s. 1266]]</p>
<p>Kitaba göre klinikte GFR’yi değerlendirmenin en doğru yolu kreatinin klirensini ölçmektir. [[K7 s. 1267]] Alışılmış 24 saatlik toplama yerine daha kolay uygulanabilen 2 saatlik ölçüm de makul doğruluk sağlayabilir. [[K7 s. 1267]]</p>
${liste([
['Normal ve azalmış rezerv','Kitabın glomerüler işlev tablosunda normal klirens 100–120 mL/dk, azalmış rezerv 60–100 mL/dk olarak verilir. [[K7 s. 1260]]'],
['İşlev bozukluğu','40–60 mL/dk hafif, 25–40 mL/dk orta derecede bozuklukla ilişkilidir, ikinci grupta hemen her zaman belirti vardır. [[K7 s. 1267]]'],
['Yetmezlik ve son dönem','<25 mL/dk belirgin yetmezliğe işaret eder, kronik yetmezlikte <10 mL/dk son dönem kategorisidir. [[K7 s. 1260]]']
])}
<p>Hastalık ilerledikçe proksimal tübülün kreatinin sekresyonu artar ve ölçülen klirens gerçek GFR’yi giderek daha yüksek gösterir. [[K7 s. 1267]] Kalan nefronlarda hiperfiltrasyon ve artan glomerüler filtrasyon basıncı GFR’yi görece koruyabilir. [[K7 s. 1267]] Bu nedenle hipertansiyon, proteinüri ve anormal sedimenti de arayın. [[K7 s. 1267]]</p>
<a href="#/dersler/fizyoloji/68">Fizyoloji 68 · Renal filtrasyon ve geri emilim</a></section>

<section class="wrap blk ders-sec" id="kl11a-idrar"><h2>İdrar örneğinde ne aranır?</h2>
<p class="intro">Rutin idrar incelemesinin genel taramadaki yararı ve maliyet etkinliği tartışmalı olsa da tübüler bozukluklara ve böbrek dışı hastalıklara ipucu verebilir. [[K7 s. 1267–1268]]</p>
${sekil('sediment','Sedimentte serbest eritrosit ve eritrosit silendiri','Eritrosit silendiri glomerülonefriti düşündürebilir. [[K7 s. 1261]]')}
${liste([
['pH','İdrar pH’sı arteriyel pH ile birlikte anlam kazanır. [[K7 s. 1268]] Sistemik asidoza rağmen idrar pH’sının >7,0 olması renal tübüler asidozu düşündürür. [[K7 s. 1268]]'],
['Özgül ağırlık','1,010 özgül ağırlık genellikle 290 mOsm/kg idrar osmolalitesine karşılık gelir. [[K7 s. 1268]] Gece açlığı sonrası >1,018 yeterli konsantrasyon yeteneğini destekler. [[K7 s. 1268]] Plazma osmolalitesi yüksekken düşük özgül ağırlık diabetes insipidus ile uyumludur. [[K7 s. 1268]]'],
['Glikoz, protein ve bilirubin','Hiperglisemi, normalde 180 mg/dL olan tübüler glikoz eşiğinin düşmesi veya tip 2 diyabette SGLT2 inhibitörü kullanımı glikozüriye yol açabilir. [[K7 s. 1268]] Proteinüri saptanırsa 24 saatlik idrar toplanır, günlük protein atılımının 150 mg’ı aşması anlamlıdır. [[K7 s. 1268]] İdrar bilirubininde artış safra yolu tıkanıklığında görülür. [[K7 s. 1268]]'],
['Sediment','Eritrositler tümör, taş, enfeksiyon, koagülopati veya travmaya bağlı kanamayı gösterebilir, sık bir travmatik neden üriner kateterizasyondur. [[K7 s. 1268]] Lökosit ve bakteri birlikteliği genellikle enfeksiyona eşlik eder, tübüler silendirler ise nefron düzeyindeki hastalığı düşündürür. [[K7 s. 1268]] Kristaller oksalik asit, ürik asit veya sistin metabolizmasında bozukluğa işaret edebilir. [[K7 s. 1268]]']
])}
<h3>Bir sonraki incelemeyi seçerken</h3>
${liste([
['Kolay erişilen testler','Serum kreatinini ve BUN ucuzdur ancak böbreğe özgü değildir. [[K7 s. 1261]] Kreatinin geç yükselir ve kas kütlesi, ilaçlar, laboratuvar yöntemi ve sıvı durumundan etkilenir, BUN ise karaciğer hastalığı, sindirim sistemi kanaması ve hipovolemiden etkilenir. [[K7 s. 1261]] Fraksiyonel sodyum atılımı da ucuz ve erişilebilirdir, ancak kronik böbrek hastalığı ve diüretik kullanımı yorumu güçleştirir. [[K7 s. 1261]]'],
['Mikroskopi veya histoloji','İdrar mikroskopisi girişimsiz ve ucuzdur, tanısal verimi inceleyenin eğitim ve deneyimine bağlıdır. [[K7 s. 1261]] Biyopsi hasarın nedenini ve kronik değişikliklerin derecesini gösterebilir, ancak deneyim gerektiren invaziv bir işlemdir ve kanama riski taşır. [[K7 s. 1261]]'],
['Erken tanı yöntemleri','Yeni belirteçler kreatinin yükselmeden tanıya ve prognoza katkı sağlayabilir, ancak maliyetleri ve sonucu etkileyen başka değişkenler kullanımlarını sınırlar. [[K7 s. 1261]] Gerçek zamanlı GFR ölçümü erken tanı olanağı sunar, fakat kitap bu tekniklerin henüz klinik kullanıma girmediğini, pahalı olduğunu ve eğitim gerektirdiğini belirtir. [[K7 s. 1261]]']
])}</section>
<section class="wrap blk ders-sec" id="kl11a-ilac"><h2>İntravenöz ilaçlarda etki neden uzar?</h2>
<p class="intro">Uçucu anestezikler dışında sık kullanılan ilaçların çoğu en azından kısmen böbrekten atılır, ana ilacın veya aktif metabolitin birikmesini önlemek için doz değişikliği gerekebilir. [[K7 s. 1268]]</p>
${sekil('opioid','Karaciğerde yıkım, böbrekten atılım: hangi metabolit birikir?','Opioidin karaciğerde metabolize edilmesi aktif ürünlerinin böbrekten atılmasını gereksiz kılmaz. [[K7 s. 1270]]')}
<p>ABH’de azalan protein bağlanması, kan-beyin bariyerinin bozulmasına bağlı artmış beyin geçişi veya biriken toksinlerle sinerji anestezik etkiyi güçlendirebilir. [[K7 s. 1268–1269]]</p>
${liste([
['Propofol ve etomidat','Böbrek işlev bozukluğu her iki ilacın farmakokinetiğini çok az değiştirir. [[K7 s. 1269]] Bununla birlikte hipoalbüminemide etomidatın proteine bağlanması azalabilir ve farmakolojik etkisi güçlenebilir. [[K7 s. 1269]]'],
['Barbitüratlar','Farmakokinetik profil değişmemiş görünse de indüksiyonda duyarlılık sıklıkla artar. [[K7 s. 1269]] Azalan protein bağlanması dolaşımdaki serbest ilacı artırabilir, asidoz ise iyonize olmayan fraksiyonu artırarak beyne girişi hızlandırabilir. [[K7 s. 1269]]'],
['Ketamin','Böbrek hastalığı ana ilacın farmakokinetiğini çok az değiştirir. [[K7 s. 1269]] Karaciğerde oluşan bazı aktif metabolitler böbrekten atıldığı için yetmezlikte birikebilir. [[K7 s. 1269]]'],
['Benzodiazepinler','İdrarla atılmadan önce karaciğerde metabolize ve konjuge edilirler. [[K7 s. 1269]] Proteine yüksek oranda bağlandıklarından hipoalbüminemide duyarlılık artabilir. [[K7 s. 1269]] Diazepam ve midazolam, aktif metabolit birikimi olasılığı nedeniyle dikkatle uygulanır. [[K7 s. 1269]]'],
['Opioidler','Morfin, meperidin, fentanil, sufentanil ve alfentanilin metabolizmasında karaciğer başlıca organdır ve metabolitlerin bir kısmı idrarla atılır. [[K7 s. 1270]] Morfin-6-glukuronid ve normeperidin birikimi solunum depresyonunu uzatabilir, normeperidin nöbet eğilimini de artırabilir. [[K7 s. 1270]] Fentanil, sufentanil ve alfentanilde genellikle anlamlı aktif metabolit birikimi görülmez. [[K7 s. 1270]]'],
['Remifentanil ve karma etkili opioidler','Remifentanil kanda hızlı ester hidrolizine uğrar, farmakokinetiği böbrek işlevinden etkilenmez. [[K7 s. 1270]] Butorfanol, nalbufin ve buprenorfinin farmakokinetiği de böbrek yetmezliğinde değişmez. [[K7 s. 1270]]'],
['Antikolinerjikler','Atropin ve glikopirolat premedikasyon dozlarında genellikle güvenle kullanılabilir. [[K7 s. 1270]] Kendilerinin ve aktif metabolitlerinin %50’ye kadarı normalde idrarla atıldığından tekrarlanan dozlarda birikim mümkündür. [[K7 s. 1270]] Skopolaminin atılımı böbreğe daha az bağımlıdır, ancak santral etkileri güçlenebilir. [[K7 s. 1270]]'],
['Fenotiyazinler ve droperidol','Prometazin dahil çoğu fenotiyazin karaciğerde inaktif ürünlere dönüşür. [[K7 s. 1270]] Farmakokinetik belirgin değişmese de böbrek hastalığının sistemik etkileri fenotiyazinlerin santral depresyonunu güçlendirebilir. [[K7 s. 1270]] Droperidol atılımı kısmen böbreğe bağlı olabilir. [[K7 s. 1270]]'],
['Asit baskılama ve antiemetikler','H₂ reseptör blokerlerinin tümü renal atılıma bağımlıdır ve dozları azaltılır, proton pompası inhibitörlerinde doz azaltımı gerekmez. [[K7 s. 1270]] Metoklopramidin bir kısmı idrarda değişmeden atılır ve yetmezlikte birikir. [[K7 s. 1270]] Dolasetronun %50’ye kadarı idrarla atılsa da böbrek hastalığında 5-HT₃ blokerleri için doz ayarlaması önerilmez. [[K7 s. 1270]]']
])}<a href="#/dersler/farmakoloji/10b">Farmakoloji 10b · Diğer opioidler ve opioid antagonistleri</a></section>

<section class="wrap blk ders-sec" id="kl11a-gaz"><h2>İnhalasyon anestezisinde anemi neyi değiştirir?</h2>
<p class="intro">Uçucu anesteziklerin eliminasyonu böbreğe bağımlı değildir ve renal kan akımı üzerindeki doğrudan etkileri azdır. [[K7 s. 1271]]</p>
${sekil('gaz','Ağır anemide uçucu ajan alımı ve çözünmüş oksijen','Hemoglobin düştüğünde oksijen içeriği ve uçucu ajanın kan/gaz dağılımı ayrı sorular doğurur. [[K7 s. 1271]]')}
${liste([
['Uçucu ajanların alımı','Hafif ve orta derecede böbrek işlev bozukluğunda alım ve dağılım değişmez. [[K7 s. 1271]] Kronik yetmezlikte hemoglobin <5 g/dL ise muhtemelen kan/gaz dağılım katsayısının azalmasına bağlı olarak indüksiyon ve uyanma hızlanabilir. [[K7 s. 1271]] Uzun girişimlerde bazı klinisyenler sevoflurandan ve 2 L/dk altındaki gaz akımlarından kaçınır. [[K7 s. 1271]]'],
['Azot protoksit ve oksijen','Son dönem böbrek hastalığı ve ağır anemide bazı klinisyenler FiO₂’yi ≥%50 tutmak için azot protoksiti veya havayı sınırlar ya da kullanmaz. [[K7 s. 1271]] Hemoglobin <7 g/dL olduğunda çözünmüş oksijendeki küçük bir artış bile arteriyovenöz oksijen farkının anlamlı bir payını oluşturabilir. [[K7 s. 1271]]'],
['Ventilasyon ve dolaşım','Genel anestezide böbrek yetmezliği varsa kontrollü ventilasyon düşünülmelidir. [[K7 s. 1257]] Yetersiz spontan veya yardımlı ventilasyon ilerleyici hiperkarbi ve respiratuvar asidozla mevcut asidemiyi ağırlaştırabilir, dolaşımı baskılayabilir ve potasyumu tehlikeli düzeye çıkarabilir. [[K7 s. 1257]]'],
['İndüksiyon öncesi','Son dönemde sodyum tutulmasına bağlı hücre dışı sıvı yükü, anemi ve hipertansiyonun kalbe bindirdiği yükle birleşince kalp yetmezliği ve akciğer ödemine eğilim artar. [[K7 s. 1256]] Böbrek hastalığına eşlik eden otonom nöropati mide boşalmasını geciktirerek perioperatif aspirasyona zemin hazırlayabilir. [[K7 s. 1257]]']
])}</section>

<section class="wrap blk ders-sec" id="kl11a-blok"><h2>Kas gevşeticiyi ve geri döndürme ajanını seçmek</h2>
<p class="intro">Böbrek yetmezliğinde süksinilkolin kararını indüksiyon anındaki potasyum belirler. [[K7 s. 1271]]</p>
${sekil('potasyum','Süksinilkolin kararı: indüksiyondaki potasyum','Potasyum yüksekse veya bilinmiyorsa kitap süksinilkolinden kaçınılmasını önerir. [[K7 s. 1271]]')}
<p>Hiperkalemi yoksa süksinilkolin güvenle kullanılabilir. [[K7 s. 1271]] Diyaliz sonrası üremik hastada plazma kolinesterazı düşük bulunabilir, ancak belirgin blok uzaması seyrektir. [[K7 s. 1271]]</p>
${liste([
['Sisatrakuryum ve atrakuryum','Kitap bu iki ajan için plazmada ester hidrolizini ve enzim gerektirmeyen Hofmann eliminasyonunu tanımlar. [[K7 s. 1272]] Özellikle nöromüsküler izlemin zor veya olanaksız olduğu böbrek yetmezliği hastalarında sıklıkla tercih edilirler. [[K7 s. 1272]]'],
['Vekuronyum ve roküronyum','Vekuronyum başlıca karaciğerden elimine edilir, %20’ye kadarı idrarla atılır. [[K7 s. 1272]] >0,1 mg/kg dozlarda etkisi böbrek hastalığında yalnızca sınırlı ölçüde uzar. [[K7 s. 1272]] Roküronyum da başlıca karaciğerden elimine edilir, ancak ağır böbrek hastalığında etki uzaması bildirilmiştir. [[K7 s. 1272]] Her ikisi uygun nöromüsküler izlemle ağır hastalıkta genellikle az sorunla kullanılabilir. [[K7 s. 1272]]'],
['d-Tübokürarin','Safra ve böbrek yoluyla atılır, normalde dozun %40–60’ı idrarda çıkar. [[K7 s. 1272]] Böbrek işlevi azaldığında ardışık dozların etkisi giderek uzar, bu nedenle idamede daha küçük dozlar ve daha uzun aralıklar gerekir. [[K7 s. 1272]]'],
['Pankuronyum','Başlıca böbrekten atılır (%60–90) ve karaciğerde daha az aktif ara ürünler oluşur. [[K7 s. 1272]] Kitap eliminasyon yarı ömrünü belirleyen başlıca yol olarak yine renal atılımı (%60–80) verir ve kullanımda yakın nöromüsküler izlem önerir. [[K7 s. 1272]]'],
['Antikolinesterazlarla geri döndürme','Edrofonyum, neostigmin ve piridostigmin esas olarak böbrekten atılır. [[K7 s. 1272]] Yarı ömürleri en az gevşeticiler kadar uzadığından yetersiz geri döndürme çoğunlukla başka nedenlere bağlıdır. [[K7 s. 1272–1273]] Antagonistin etkisinin erken sonlanmasına bağlı yeniden blok gelişmesi düşük olasılıktır. [[K7 s. 1273]]'],
['Sugammadeks','Steroid yapılı roküronyum veya vekuronyumu kapsüller, kompleks normal böbrek işlevinde metabolize edilmeden hızla ve bütünüyle böbrekten atılır. [[K7 s. 1273]] Erken çalışmalar böbrek işlevi azaldığında geri dönüşün başlangıcının gecikebileceğini ve kompleksin plazmada günlerce kalabileceğini düşündürür. [[K7 s. 1273]] Uzun maruziyetin olası güvenlik sonuçları nedeniyle kitap kreatinin klirensi <30 mL/dk ise veya hasta böbrek replasman tedavisi alıyorsa sugammadeksi önermez. [[K7 s. 1273]]']
])}<a href="#/dersler/farmakoloji/12a">Farmakoloji 12a · Nöromüsküler kavşak ve blok monitörizasyonu</a></section>
<section class="wrap blk ders-sec" id="kl11a-p1"><h2>Part I · Doğru / yanlış</h2><p>Her önermeyi bağımsız değerlendirin.</p>
<div data-viz="mtf" data-q="kl11a-1"></div><div data-viz="mtf" data-q="kl11a-2"></div><div data-viz="mtf" data-q="kl11a-3"></div></section>
<section class="wrap blk ders-sec" id="kl11a-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Sözlü sınav açılışı</h3><p>Aort rekonstrüksiyonu için değerlendirilen, böbrek işlevi azalmış bir hastada tek bir kreatinin sonucu ile karşılaşıyorsunuz. Böbrek rezervini nasıl değerlendirir, indüksiyon ve nöromüsküler blok planınızı hangi bulgulara göre kurarsınız? [[K7 s. 1257–1259]]</p></div>
<ol class="iskelet"><li>Önceki kreatinini, değişimin hızını ve idrar çıkışının miktar ve süresini birlikte değerlendiririm. [[K7 s. 1259–1262]]</li>
<li>Hipovolemi, nefrotoksin maruziyeti ve obstrüksiyonu araştırır, sedimenti ve ultrasonografiyi klinik bulgularla birlikte yorumlarım. [[K7 s. 1257–1258]]</li>
<li>Kas kütlesi ve sıvı durumunu hesaba katar, akut değişimde kreatininin dengeye gelmesini beklemeden ölçümün sınırını belirtirim. [[K7 s. 1263–1266]]</li>
<li>Hipoalbüminemide serbest etomidat etkisini, opioid seçiminde morfin ve meperidinin aktif metabolitlerini dikkate alırım. [[K7 s. 1269–1270]]</li>
<li>İndüksiyonda potasyumu kontrol eder, yüksek veya belirsizse süksinilkolinden kaçınırım. [[K7 s. 1271]]</li>
<li>Gevşeticinin atılımı, nöromüsküler izlem olanağı, klirens ve replasman tedavisi geri döndürme planımı belirler. [[K7 s. 1272–1273]]</li></ol>
<div class="note"><b>Çizin / Anlatın</b><p>Yatay eksene kreatinini, düşey eksene göreli GFR’yi koyun. Kreatininin iki katına çıktığı yeni dengede GFR’nin neden yarıya indiğini ve bu eğrinin akut değişimin ilk saatlerinde neden yanıltabileceğini anlatın. [[K7 s. 1265–1266]]</p></div>
<h3>Olası ek sorular</h3><ul><li>Ödemli hastada BUN/kreatinin oranı neden artabilir?</li><li>Diyaliz sonrasında kolinesteraz azalması süksinilkolin etkisine nasıl yansır?</li><li>Replasman tedavisinde sugammadeks seçiminde hangi güvenlik kaygısı vardır?</li></ul></section>
<section class="wrap blk ders-sec" id="kl11a-ozet"><h2>Özet</h2><ul class="ozet">
<li>Perioperatif ABH riskini hastanın mevcut hastalıkları, hacim durumu, nefrotoksin maruziyeti ve girişimin türüyle birlikte değerlendirin. [[K7 s. 1257–1258]]</li>
<li>Akut değişimde tek kreatinin gecikir, başlangıç değeri ve idrar çıkışının süresi evrelemeye yön verir. [[K7 s. 1259–1262]] [[K7 s. 1266]]</li>
<li>Klirens ileri hastalıkta GFR’yi yüksek gösterebilir, proteinüri ve sediment ek ipuçları sağlar. [[K7 s. 1267]]</li>
<li>Morfin ve meperidin metabolitleri solunum depresyonunu uzatabilir, normeperidin nöbet eğilimini artırabilir. [[K7 s. 1270]]</li>
<li>Potasyum bilinmiyorsa süksinilkolinden kaçının, gevşetici seçiminde nöromüsküler izlemin uygulanabilirliğini değerlendirin. [[K7 s. 1271–1272]]</li>
<li>Sugammadeks kompleksinin uzun sürebilen maruziyeti nedeniyle kitap klirens <30 mL/dk olduğunda veya replasman tedavisinde kullanımı önermez. [[K7 s. 1273]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="11a"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/10b">← Paraneoplastik nöromüsküler sendromlar, kas distrofileri, miyotoniler ve periyodik paralizi</a><a href="#/dersler/klinik/11b">Sonraki: Akut ve kronik böbrek yetmezliğinin sistemik etkileri ve preoperatif hazırlık →</a></nav></section>`
  };
})();
