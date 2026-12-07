VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="ag02b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['yorunge', 'Ölüm yörüngeleri'],
    ['agri', 'Ağrı ve adjuvanlar'],
    ['semptom', 'Semptom yönetimi'],
    ['olum', 'Desteğin kesilmesi'],
    ['pediatri', 'Pediatrik palyatif'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/agri/02b'] = {
    grup: 'dersler',
    eyebrow: 'Ağrı · Bölüm 2 · Ders 02b · Miller ek',
    baslik: 'Ölüm yörüngeleri, yaşam sonu semptom kontrolü, yaşam desteğinin kesilmesi ve pediatrik palyatif bakım',
    lede: `İşlevin zaman içindeki seyri prognoz görüşmesini yönlendirir. Yaşam sonuna yaklaşırken ağrı ve dispne tedavisi, ventilasyon desteği sonlandırıldığında da sürer. ${K8('75–85')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="ag02b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="ag02b-yorunge">
  <h2>Hastalık ilerlerken işlev nasıl değişir?</h2>
  <p>İleri hastalıkta aileler çoğu zaman hastanın önünde nasıl bir dönem olduğunu öğrenmek ister. İşlevin şimdiye kadarki seyri bu konuşmaya başlangıç sağlar. Özellikle kalp yetmezliği ve kronik obstrüktif akciğer hastalığında (KOAH) bir alevlenme ağır işlev kaybına, ardından kısmi düzelmeye yol açabilir. ${K8('75–76')}</p>
  ${sekil('yorunge', 'Hastalık boyunca işlev düzeyi', `Şekil 52.10’un nitel eksenleri korunmuştur. Her eğri kendi zaman çizgisinde okunur. ${K8('76')}`)}
  <h3>Dört yörüngeyi okumak</h3>
  <ul>
    <li>Ani ölüm yörüngesinde kişi yüksek bir işlev düzeyindeyken birden ağır engellilik veya ölüm gelişebilir. ${K8('75–76')}</li>
    <li>Terminal hastalık yörüngesinde işlev başlangıçta görece iyi korunur. Ardından işlev kaybı hızlanır ve düzenli biçimde ilerler. İleri kanserde performansın zaman içindeki değişimi bu nedenle önemlidir. ${K8('75–76')}</li>
    <li>Organ yetmezliği yörüngesinde düşüşlerin arasında düzelme dönemleri bulunur. KOAH veya konjestif kalp yetmezliğinde (KKY) yatış sırasında ölçülen işlev düzeyini bu dalgalanmalar içinde yorumlamak gerekir. ${K8('75–77')}</li>
    <li>Kırılganlık yörüngesinde başlangıç düzeyi zaten düşüktür. Zaman içinde daha yavaş gelişen kayıp, başlangıç işlevi yüksek bir hastadaki hızlı son dönem düşüşünden farklı görünür. ${K8('75–76')}</li>
  </ul>
  <h3>Kanserde hangi bilgi ağırlık kazanır?</h3>
  <p>Lokalize bir tümörde primer odağın özellikleri, ikincil odaklar, tümör yükü ve antikanser tedavinin etkisi sağkalımı değerlendirirken önem taşır. Nüks, metastatik hastalık ve son dönem boyunca hasta, tümör ve tedavi arasındaki ilişki değişir. Şekil 52.11’de hastaya ait başlangıç özellikleri arasında yaş, cinsiyet ve komorbidite yer alır. Tümöre ait özellikler ve tedavinin etkileri bunlardan ayrı değerlendirilir. İleri dönemde şekil, performans durumunun, semptomların ve laboratuvar bulgularının artan önemini gösterir. ${K8('76')}</p>
  <p>Kanser türüne özgü tahmin araçları vardır. Ancak ileri hastalıkta hastanın gününü nasıl geçirdiğini sormak önemlidir. Örneğin lokal ileri veya metastatik solid tümörü olan bir hastanın günün yarısından fazlasını yatakta geçirmesi, medyan sağkalımın altı ay veya daha kısa olduğu gruplarda görülen özelliklerdendir. ${K8('76–77')}</p>
  <ul>
    <li>İleri solid tümörde Kutu 52.5’in diğer işaretleri arasında kalsiyum düzeyindeki bozukluk, ekstremitede venöz tromboemboli veya pulmoner emboli, iki ya da daha fazla beyin metastazı, omurilik basısı nedeniyle yürümenin bozulması ve malign perikard efüzyonu bulunur. Grupta sayılan özelliklerin biri veya birkaçı olabilir. Omurilik basısı örneğinde prognostik işaret, basının hastanın yürüyebilme yetisini etkilemesidir. ${K8('77')}</li>
    <li>Primer odağı bilinmeyen metastatik adenokarsinom veya farklılaşmamış karsinomda hasta kendine bakabildiği halde çalışamayabilir. Karaciğer, kemik veya adrenal metastazı, kemoterapiden sonra hastalığın yinelemesi, düşük albümin ya da son altı ayda kilo kaybı diğer göstergelerdir. ${K8('77')}</li>
  </ul>
  <div class="note ag02b-uyari"><b>Atlas notu · Kutu 52.5 ve Tablo 52.2.</b> Türkçe baskıda kalsiyum ve siroz kreatinini için küçüktür işareti basılmıştır; aynı baskının İngilizce özgün metninde bu değerler sırasıyla &gt;11,2 mg/dL ve &gt;1,5 mg/dL’dir. Kutu 52.5’teki albümin birimi ve kilo kaybının yönü iki dilde de kuşkulu olduğundan bu ikisi sayısal klinik eşik olarak kullanılmamıştır. ${K8('77–78')}</div>
  <h3>Organ yetmezliğinde prognoz</h3>
  <p>YBÜ mortalite puanları klinik araştırmalardaki hasta gruplarını değerlendirmede daha kullanışlıdır. Aynı puanı taşıyan hastalar farklı seyirler izleyebilir. Bir grubun medyan sağkalımı altı aysa, bu süre dağılımın ortasını tarif eder. Bir kişinin mutlaka bu süre içinde öleceği sonucunu vermez. Tablo 52.2 de kanser dışı hastalıklarda medyan sağkalımı altı ay veya daha kısa olan grupları tanımlar. Bu özelliklerin bireysel hastadaki tahmin doğruluğu bilinmez. ${K8('76–78')}</p>
  <ul>
    <li><b>Kalp yetmezliği.</b> Seattle modeli bir ile üç yıllık sağkalımı tahmin eder. Bireysel hastanın son yılına girdiğini belirlemek daha zordur. Yatış gereksinimi, taşikardi, hipotansiyon, düşük ejeksiyon fraksiyonu ve kreatinin yüksekliği olumsuz işaretlerdir. Akut dekompansasyonla yatanlarda ileri yaş ve eşlik eden KOAH, bir yıllık sağkalımın azalmasıyla ilişkilidir. ${K8('76–77')}</li>
    <li><b>Demans.</b> İleri yaş, hareketsizlik, nefes darlığı ve oral alım güçlüğü altı ay içinde ölüm olasılığını artırır. Enfeksiyon ya da yemek yiyememe gelişmesi hastalığın gidişinde önemli bir değişikliktir. ${K8('77')}</li>
    <li><b>KOAH.</b> BODE indeksi vücut kitle indeksini, hava akımı obstrüksiyonunu, dispneyi ve egzersiz kapasitesini birlikte değerlendirir. Altı dakikalık yürüme gerektirmesi, yatak başında kullanımını güçleştirir. Üç günü aşan mekanik ventilasyon ve başarılı ekstübasyon sağlanamaması olumsuz işaretlerdir. ${K8('77')}</li>
    <li><b>Karaciğer yetmezliği.</b> Dekompanse sirozda MELD, prognozu tahminde kullanılan araçlardandır. Hepatik ensefalopati ya da hepatorenal sendrom gelişmesi de kötü prognozla ilişkilidir. ${K8('77')}</li>
    <li><b>Diyaliz.</b> Diyaliz alan kronik böbrek hastalarında bildirilen yaşam beklentisi, yaş ve cinsiyeti benzer karşılaştırma grubunun %16–33’ü kadardır. Altmış beş yaş üzerindeki diyaliz hastalarında on yıllık sağkalım %3,1’dir. İşlev kaybı, yetersiz beslenme ve eşlik eden hastalıklar prognozu olumsuz etkiler. ${K8('77')}</li>
    <li><b>Diyalizin kesilmesi.</b> Diyaliz hastalarındaki yıllık ölümlerin yaklaşık %20’si desteğin sonlandırılmasını izler. Diyaliz bırakıldıktan sonra bildirilen ortalama yaşam süresi 8–12 gündür. ${K8('77')}</li>
  </ul>
  <h3>Tablo 52.2’yi yatak başında okumak</h3>
  <div class="tbl-wrap">
    <table class="tbl"><thead><tr><th>Tanı ve giriş ölçütü</th><th>Eşlik eden özellikler</th></tr></thead><tbody>
      <tr><th scope="row">NYHA III–IV kalp yetmezliğiyle yatış; en az üç ek özellik</th><td>Yaş >70, sol ventrikül ejeksiyon fraksiyonu ≤%20, CRP >3,5 mg/L, BNP >950 pg/mL, troponin I >0,4 ng/mL, dört yatış veya iki ay içinde tekrarlayan yatış, en az iki günlük yaşam etkinliğinde bağımlılık veya taburculuktan sonra evde bakım gereksinimi, iki ayda kilo kaybı veya albümin &lt;2,5 g/dL. Şok, aritmi, arrest, resüsitasyon veya ventilasyon öyküsü de dikkate alınır. ${K8('78')}</td></tr>
      <tr><th scope="row">Kalp yetmezliğinde diğer göstergeler</th><td>Sistolik basınç &lt;110 mmHg, kreatinin >2 mg/dL veya BUN >40 mg/dL, sodyum &lt;135 mEq/L, periferik ya da serebrovasküler hastalık. Diyabet, demans, KOAH, siroz ve kanser eşlik edebilir. ${K8('78')}</td></tr>
      <tr><th scope="row">İleri demansla hastaneye veya bakım kurumuna kabul; en az bir ek özellik</th><td>Günlük etkinliklerde tam bağımlılık, yatağa bağımlılık, idrar ve dışkı inkontinansı, sözlü iletişim kaybı temel tablodur. Ek özellikler arasında BKİ &lt;18,5 kg/m², azalan alım veya belirgin kilo kaybı, bası ülseri, komorbidite, 90 yaş üzeri olma, erkek cinsiyet ve beslenme tüpü ya da aspirasyon öyküsü bulunur. ${K8('78')}</td></tr>
      <tr><th scope="row">Dekompanse siroz; akut yatış bağlamını ayırt et</th><td>Dekompanse siroz için MELD ≥21 bildirilir. Akut karaciğer hastalığı nedeniyle yatan dekompanse hastada MELD ≥18, ağır dekompansasyonla yoğun bakım gereksinimi, hepatopulmoner sendrom veya hızla ilerleyen hepatorenal sendrom dikkate alınır. Yoğun bakım gerekçeleri arasında vazopressör gerektiren hipotansiyon ve sarılık bulunur. ${K8('78')}</td></tr>
      <tr><th scope="row">Ağır KOAH alevlenmesiyle yatış, yeni oksijen bağımlılığı, PaO₂ ≤55 ve PaCO₂ ≥50 mmHg; en az üç ek özellik</th><td>Yaş >70, sağ kalp yetmezliği, iki ay içinde yeniden yatış veya önceki entübasyon ve ventilasyon öyküsü. Yatıştan önce yoğun yardım ve bakım ihtiyacı, en az üç günlük etkinlikte bağımlılık veya taburculuk sonrası evde bakım gereksinimi önemlidir. ${K8('78')}</td></tr>
      <tr><th scope="row">KOAH’ta beslenme ve böbrek bulguları</th><td>En az 2,3 kg kilo kaybı, albümin &lt;2,5 g/dL veya BKİ &lt;18 kg/m² malnütrisyonu düşündürür. Kreatinin >2 mg/dL de tabloda yer alan ek özelliklerdendir. ${K8('78')}</td></tr>
    </tbody></table>
  </div>
</section>

<section class="wrap blk ders-sec" id="ag02b-agri">
  <h2>İlaç yolunu ve ağrı tedavisini seçmek</h2>
  <p>Ağız lezyonu, bulantı veya ölüm sürecinde yutmanın bozulması oral ilaç kullanımını engelleyebilir. Sık damar girişimleri ve dehidratasyon da venöz erişimi güçleştirir. İlacın hangi yoldan verileceği bu iki soruna birlikte bakılarak seçilir. ${K8('77')}</p>
  <ul>
    <li>Subkutan infüzyon özellikle opioid uygulamasında tekrarlayan damar girişimlerini azaltabilir. Bazı intramüsküler enjeksiyonların gerçekte subkutan dokuya ulaştığı gözlemi de bu yolun güvenliği tartışılırken aktarılmıştır. ${K8('77')}</li>
    <li>Benzodiazepinler, bazı antiemetikler, antibiyotikler, nöroleptikler ve sıvılar da deri altından verilebilir. Opioid uygulamasında yol değiştirirken kullanılacak en uygun dönüşüm oranı tartışmalıdır. ${K8('77')}</li>
    <li>Opioidler için mukozal, dilaltı ve rektal uygulamayı destekleyen çalışmalar vardır. Özellikle dirençli ağrıda sürekli epidural infüzyon veya intratekal pompa bir başka seçenektir. ${K8('77')}</li>
  </ul>
  ${sekil('agri', 'Subkutan infüzyon hangi dokuda sonlanır?', `Kanülün ucu yağ dokusunda, kas tabakasının üzerinde görülür. ${K8('77')}`)}
  <h3>Ağrının kaynağını belirlemek</h3>
  <p>Solid tümörlerde ağrı sıklığı %15–90 arasında değişir. Tümörün türü ve evresi ile hastanın yaşı, cinsiyeti ve çalışılan popülasyon bu geniş aralıkta rol oynar. En sık neden tümörün kendisidir. Hastaların yaklaşık beşte birinde kanser tedavisi de ağrıya yol açar. ${K8('77')}</p>
  <p>DSÖ ağrı basamaklarını kullanan 2118 kanser hastasının ileriye dönük izleminde %76’sında az yan etkiyle rahatlama bildirilmiştir. Buna karşılık ileri evrede hastaların %60–90’ı günlük işlevi, uykuyu veya ruh halini bozan ağrı tarif eder. Psikolojik destek, palyatif kemoterapi, radyoterapi ve ağrı uzmanının yapacağı girişimler seçilmiş hastalarda tedaviyi tamamlayabilir. ${K8('77')}</p>
  <p>Meme, akciğer, böbrek ve prostat tümörleri sıklıkla kemiğe metastaz yapar. Hem kemik yapımının baskın olduğu osteoblastik lezyonlar hem de kemik yıkımının baskın olduğu osteolitik lezyonlar şiddetli ağrıya neden olabilir. Meme, prostat veya endometriyum kanserinde hormonal tedavi de yarar sağlayabilir. ${K8('77')}</p>
  <p>Kemik metastazına uygulanan palyatif radyoterapinin analjezik etkisi birkaç haftayı bulabilir. Deksametazonun oral, subkutan veya intravenöz kullanımı uzman görüşüne ve az sayıda küçük çalışmaya dayanır. Uygun onkolojik endikasyonda zoledronik asit ya da pamidronat düşünülebilir. ${K8('79–80')}</p>
  <p>Nonsteroid antiinflamatuvar ilaçlar (NSAİİ) kemik ağrısında yararlı olabilir. Opioidle birlikte kullanmanın ek yararı konusunda görüş birliği yoktur. Bazı hastalarda epidural steroid, vertebroplasti, kifoplasti, cerrahi veya intratekal kateter gündeme gelir. ${K8('77–80')}</p>
  <h3>Adjuvan seçimini hangi özellik değiştirir?</h3>
  <p>İleri kanserde nöropatik ağrı sıklığı %17–28’dir. Tedaviyi seçerken beklenen yaşam süresi önem taşır. Yavaş artırılması gereken bir ilacın etkili dozuna ulaşmak için yeterli zaman olmayabilir. Nöropatik ve kanser ağrısının ayrıntıları için <a href="#/dersler/agri/01d">Ağrı 01d</a> dersine bakılabilir. ${K8('80')}</p>
  <div class="tbl-wrap">
    <table class="tbl"><thead><tr><th>Klinik durum</th><th>Tablo 52.3’teki seçenek ve sınırlılık</th></tr></thead><tbody>
      <tr><th scope="row">Birden fazla ağrı mekanizması</th><td>Deksametazon veya prednizon kemik ve nöropatik ağrıda, lenfödeme bağlı ağrıda, baş ağrısında ve bağırsak tıkanıklığında kullanılabilir. ${K8('78')}</td></tr>
      <tr><th scope="row">Nöropatik ağrı ve depresyon</th><td>Trisiklik antidepresanlardan amitriptilin veya desipramin düşünülebilir. Sekonder amin olan desipramin daha az yan etki gösterebilir. Duloksetin ve milnasipran gibi SNRI’lar trisikliklerden daha az etkili olsa da daha iyi yan etki profilleri nedeniyle ilk seçenek olabilir. Paroksetin ve sitalopram gibi SSRI’ların analjezik etkisine ilişkin kanıt daha sınırlıdır. ${K8('78')}</td></tr>
      <tr><th scope="row">Yorgunluk ya da uykuya eğilim</th><td>Bupropionun analjezik etkinlik kanıtı azdır. Bazı diğer antidepresanlardan daha az sedatif olması, yorgun veya uykulu hastada değerlendirilmesine gerekçe oluşturabilir. ${K8('79')}</td></tr>
      <tr><th scope="row">Diğer sistemik adjuvanlar</th><td>Tizanidin ve klonidinin sistemik kullanımını yan etkileri sınırlar. Kitap tizanidin için sınırlı çalışma desteğinden ve klonidinin nöroaksiyel kullanımından söz eder. Kanser ağrısında THC/kannabidiol birleşimi için bildirilen kanıt nabilon ve tek başına THC dahil diğer kannabinoid preparatlarına genellenemez. ${K8('79')}</td></tr>
      <tr><th scope="row">Lokalize ağrı</th><td>Topikal lokal anestezikler, postherpetik nevraljide yüksek konsantrasyonlu %8 kapsaisin yaması, fokal kas-iskelet ağrısında diklofenak gibi topikal NSAİİ’ler düşünülebilir. Tabloda %8 yamadan ayrı olarak %0,25–0,75 kapsaisin kremleri de listelenir. Topikal trisiklik antidepresan kaşıntıda kullanılır, ağrıda da denenebilir. Birden çok ilacı birleştiren kremlerin analjezik etkinliği gösterilmemiştir. ${K8('79')}</td></tr>
      <tr><th scope="row">Opioide dirençli nöropatik ağrı</th><td>Depresyon eşlik etmiyorsa gabapentin ya da pregabalin ilk adjuvan seçeneklerinden olabilir. Santral N tipi kalsiyum kanalları üzerinden etki gösteren bu ilaçlara yanıt hastadan hastaya değişir. ${K8('79')}</td></tr>
      <tr><th scope="row">İlk adjuvanlara yetersiz yanıt</th><td>Okskarbazepin, lamotrijin, topiramat, lakosamid, valproat, karbamazepin ve fenitoin için kanıt sınırlıdır. Yeni kuşak ilaçların yan etki profili seçimi etkileyebilir. ${K8('79')}</td></tr>
      <tr><th scope="row">Ağrı krizi veya eşlik eden kaygı</th><td>Sodyum kanalına etkili ilaçlar arasında meksiletin ve intravenöz lidokain yer alır. İntravenöz lidokain için kanıt daha güçlüdür. Lakosamidin analjezik verisi azdır. Kaygının eşlik ettiği nöropatik ağrıda klonazepam için kanıt sınırlıdır. Baklofen verisinin bir bölümü trigeminal nevraljiden gelir. ${K8('79')}</td></tr>
      <tr><th scope="row">NMDA reseptörüne etkili ajanlar</th><td>Ketamin ve memantin bu grupta yer alır. İleri hastalıkta ağır ağrı krizinde intravenöz ketaminle olumlu klinik deneyim bildirilmiştir. Oral kullanımın ve genel analjezik etkinliğin kanıtı sınırlıdır. ${K8('79')}</td></tr>
      <tr><th scope="row">Kemik ağrısı</th><td>Pamidronat, ibandronat ve klodronat gibi bifosfonatlar ağrıyı ve iskeletle ilişkili olayları azaltabilir. Çene osteonekrozu ve böbrek yetmezliği seçimde önemlidir. Kalsitonin iyi tolere edilebilse de kanıtı azdır. Stronsiyum-89 ve samaryum-153 kullanımını kemik iliği etkileri ve uzmanlık gereksinimi sınırlar. ${K8('79')}</td></tr>
    </tbody></table>
  </div>
  <h3>Yoğun bakımda değerlendirme ve opioid güvenliği</h3>
  <p>Cerrahi yaralar, invazif izlem araçları ve hareketsizlik yoğun bakımda ağrıya katkıda bulunur. Entübe hasta ağrısını sözle bildiremeyebilir. Davranışsal Ağrı Ölçeği (BPS) ve Yoğun Bakım Ağrı Gözlem Ölçeği (CPOT) yüz ifadesini, vücut hareketini ve ventilatörle uyumu değerlendirmede ortak öğeler içerir. ${K8('80')}</p>
  <p>SUPPORT çalışmasında bakım verenlerin bildirimine göre hastanede ölen hastaların yarısı, son üç günlerinin en az yarısında orta veya şiddetli ağrı yaşamıştı. Daha sonraki bir çalışmada yoğun bakımda değerlendirme ve tedavinin iyileştiği bildirilmiştir. ${K8('80')}</p>
  <ul>
    <li>Altı ABD merkezindeki 1068 hastanın %70’i son haftada, %47’si son 24 saatte opioid almıştı. Kullanım sıklığı ülkeler arasında değişir. Tek başına bu sıklık, opioidin sağkalıma etkisini göstermez. ${K8('80')}</li>
    <li>Morita’nın 209 hastayı kapsayan geriye dönük çalışmasında son 48 saatte opioid veya sedatif kullanımıyla sağkalım arasında ilişki saptanmadı. Daha küçük bir çalışmada da dozun artış hızıyla ölüm zamanı arasında ilişki görülmedi. O çalışmada toplam morfin dozları düşüktü. ${K8('80')}</li>
    <li>Portenoy’un çalışmasında toplam opioid dozu ile ölüme kalan süre arasında zayıf bir ilişki vardı. Diğer değişkenlerle birlikte değerlendirildiğinde bile değişkenliğin %10’undan azı açıklanabiliyordu. Uzmanların genel görüşü, ağrıya göre titre edilen opioidlerin ölümü hızlandırmadığı yönündedir. Bu yüzden uygun opioid tedavisini gerekçelendirmek için, amaçlanan yarara öngörülen bir zararın eşlik ettiği çift etki ilkesine genellikle başvurmak gerekmez. ${K8('80')}</li>
    <li>Tedaviden sonra uzun sağkalım olasılığı bulunan ve prognozu belirsiz kanser hastasında bağımlılık ve kötüye kullanım riski de değerlendirilir. Ağrının şiddeti ve tedaviye yanıt titrasyona yön verir. ${K8('80')}</li>
  </ul>
  <h3>Girişimden kim yararlanabilir?</h3>
  <p>Kanser hastalarının %10–20’sinde parenteral tedaviye rağmen ağrı sürer. Pankreas kanserine bağlı karın ağrısında çölyak pleksus bloğu veya nörolizi, pelvik ağrıda superior hipogastrik pleksus bloğu veya nörolizi düşünülebilir. Periferik sinir bloğu ya da tetik nokta enjeksiyonu daha az invazif seçeneklerdir. Teknik ayrıntılar <a href="#/dersler/agri/01g">Ağrı 01g</a> dersindedir. ${K8('80')}</p>
  <p>Girişim planlanırken koagülopati veya trombositopeniye bağlı kanama ve immünosüpresyona bağlı enfeksiyon riski değerlendirilir. Epidural veya intratekal analjezi ağrı puanını ve oral opioid gereksinimini azaltabilir. Böylece kabızlık ve sedasyon gibi sistemik yan etkiler hafifleyebilir. ${K8('80')}</p>
  <p>Dirençli ağrısı olan 202 kanser hastasında implante intratekal sistem kapsamlı tıbbi tedaviyle karşılaştırılmıştır. İntratekal grupta yorgunluk ve bilinç düzeyindeki baskılanma daha azdı. Altı ayda sağ kalanların oranları sırasıyla %53,9 ve %37,2 idi. Kitap bu farkı sağkalım lehine bir eğilim olarak aktarır. ${K8('80')}</p>
</section>

<section class="wrap blk ders-sec" id="ag02b-semptom">
  <h2>Bulantıdan deliryuma yaşam sonu semptomlarını değerlendirmek</h2>
  <p>Bulantıyı değerlendirirken önce hangi uyaranın yakınmayı başlattığı araştırılır. Kemoterapi, hareket, kaygı ve gastrointestinal staz farklı yollarla kusma merkezini etkileyebilir. Artmış intrakraniyal basınç da olası bir nedendir. ${K8('80–81')}</p>
  <div class="tbl-wrap">
    <table class="tbl"><thead><tr><th>Uyaran</th><th>İlgili yol ve ileticiler</th></tr></thead><tbody>
      <tr><th scope="row">Anksiyete</th><td>Serebral korteks üzerinden gelen girdide GABA yer alır. ${K8('81')}</td></tr>
      <tr><th scope="row">Hareket</th><td>Vestibüler çekirdeklerde histamin ve asetilkolin rol oynar. ${K8('81')}</td></tr>
      <tr><th scope="row">İlaçlar veya biyokimyasal değişiklikler</th><td>Kemoreseptör tetik bölgesinde dopamin ve serotonin yer alır. ${K8('81')}</td></tr>
      <tr><th scope="row">Gastrik staz, kabızlık veya tıkanıklık</th><td>Gastrointestinal yoldan dopamin ve serotonin aracılı girdiler gelir. Kusma merkezinde histamin, asetilkolin ve serotonin rol oynar. ${K8('81')}</td></tr>
    </tbody></table>
  </div>
  ${sekil('semptom', 'Bulantıyı başlatan uyaran nereden gelir?', `Şekil 52.12’deki yolların anatomik bağlamı. Beyin sapı noktası ilgili bölgeyi gösterir; tek tek çekirdekler resimde ayırt edilemez. ${K8('81')}`)}
  <h3>Antiemetik seçimi ve malign bağırsak tıkanıklığı</h3>
  <p>Kemoterapi alan hasta bir sonraki uygulamada bulantı ve kusma bekleyebilir. Miller’ın aktardığı 2011 ASCO yaklaşımında en yüksek emetojen potansiyelli rejimlerde ondansetron gibi bir 5-HT₃ antagonisti, deksametazon ve aprepitant gibi bir NK₁ antagonisti birlikte kullanılır. Benzodiazepinlerin de yararı olabilir. ${K8('80')}</p>
  <p>Kemoterapi veya radyoterapiyle ilişkili olmayan palyatif bulantıda ajan seçimine yön verecek düzey 1a veya 1b kanıt bildirilmemiştir. Semptom süreklilik gösteriyorsa düzenli planlanmış antiemetik tedavi ve gerektiğinde ek ilaç kullanımı yararlı olabilir. ${K8('80')}</p>
  <ul>
    <li>Abdominal tümör bağırsak geçişini kısmen veya tamamen engelleyebilir. Cerrahi uygulanmayan tıkanıklıkta glukokortikoidle birlikte oktreotid ya da hiyosin türevi veya glikopironyum gibi bir antikolinerjik ilk basamak adjuvanlar arasındadır. Oktreotid bir somatostatin analoğudur. Bu ilaçların tablodaki kullanım yeri, cerrahi uygulanmayan hastada glukokortikoide eşlik etmeleridir. ${K8('79, 81')}</li>
    <li>Yaşam beklentisi iki aydan kısa olan hastalarda cerrahi sonuçları kötüdür. Gastrointestinal stent düşünülebilir. Diğer seçenekler tartışılırken nazogastrik dekompresyonla hastanın kısa sürede rahatlatılması amaçlanır. ${K8('81')}</li>
    <li>Semptomları tedaviye dirençli hastada dekompresyon gastrostomisi bir seçenektir. Bu yöntem mide içeriğinin boşaltılmasına ve hastanın yiyeceklerin tadını almaya devam etmesine olanak verebilir. ${K8('81')}</li>
  </ul>
  <h3>Beslenme ve sıvı kararını aileyle konuşmak</h3>
  <p>Yutma güçlüğü, bulantı ve tıkanıklık hem gıda hem sıvı alımını azaltabilir. Hastanın ve yakınlarının aç kalma korkusu ile kültürel veya dinî değerleri görüşmede ele alınır. İleri hastalıkta açlık hissi azalabilir. Ağız bakımı, buz parçaları veya nemli ağız çubukları susuzluk hissini giderebilir. ${K8('81')}</p>
  <p>Enteral ya da parenteral beslenme ve hidrasyon tıbbi girişimlerdir. Aileyle hangi yararın beklendiği ve hangi sorunun tedaviyi güçleştireceği konuşulur. Aşırı sıvı yükü nefes darlığı ve ödeme yol açabilir. İshal ve bulantı görülebilir. Gastrostomi tüpü yerinden çıkabilir veya tıkanabilir. ${K8('81')}</p>
  <p>Kitap destekten yarar bildirilen durumlar arasında akut inme veya kafa travmasını, kısa süreli kritik hastalığı, orofarenks kanserini ve kalıcı vejetatif durumu sayar. Bulber amyotrofik lateral sklerozda olası yarardan söz eder. Hastanın tanısı ile beklenen klinik sonuç birlikte değerlendirilir. ${K8('81')}</p>
  <p>İleri kanserde sıvı desteği bazı hastaların deliryum bulgularını hafifletebilir. Çoğu ileri kanser hastasında sağkalım yararı gösterilmemiştir. Belirli bir hedef varsa sıvı veya beslenme desteği sınırlı süreyle denenebilir. Bu sırada hedeflenen düzelme ve olası yan etkiler birlikte izlenir. İleri demansta perkütan beslenme tüpü pnömoniyi önlemez ve sağkalımı uzatmaz. ${K8('81')}</p>
  <h3>Hastanın bildirdiği nefes darlığı</h3>
  <p>Dispne kişinin hissettiği solunum rahatsızlığıdır. Solunum hızını saymak veya solunum çabasına bakmak bu deneyimin şiddetini ölçmeye yetmez. Kendini ifade edebilen YBÜ hastaları mekanik ventilasyon alıp almadıklarından bağımsız olarak dispneyi en rahatsız edici semptom olarak bildirmiştir. Bilinen kalp veya akciğer hastalığı bulunmayanlarda bile ölüme yaklaştıkça artabilir. ${K8('81')}</p>
  <p>Plevral efüzyon varsa torasentez gibi bir girişim nedeni ortadan kaldırabilir. Fanla hava akımı ve pulmoner rehabilitasyon semptomu hafifletebilecek diğer seçeneklerdir. Efüzyonu boşaltma ile yüze hava akımı sağlamanın amaçları ayrıdır. İlkinde nefes darlığına katkıda bulunan patolojiye, ikincisinde hastanın hissettiği rahatsızlığa yönelik bir girişim yapılır. Dirençli dispnede düşük doz opioidleri destekleyen çalışmalar vardır. ${K8('81')}</p>
  <p>Çift kör, çapraz tasarımlı bir çalışmada 48 KOAH hastasında günde 20 mg sürekli salınımlı morfinle az yan etki ve dispnede belirgin düzelme bildirilmiştir. Bu sayı çalışmada kullanılan günlük dozdur. Benzodiazepinlerin tek başına veya opioidle birlikte etkisini araştıran çalışmalar küçüktür ve sonuçları tutarlı değildir. ${K8('81')}</p>
  <h3>Yas, depresyon ve kaygı</h3>
  <p>Yaşamın son döneminde depresyon sıklığı %5–30, kaygı sıklığı %7–13 olarak bildirilmiştir. Ciddi hastalığın sosyal, ekonomik, manevi ve fiziksel yükleri psikolojik sıkıntıya katkıda bulunur. İçe kapanan hastada depresyon, yas ve deliryum ayrı ayrı düşünülür. ${K8('81–82')}</p>
  <p>Hastaya kendini depresif hissedip hissetmediği ve önceden zevk aldığı etkinliklere ilgisinin azalıp azalmadığı sorulabilir. Bu iki soruluk taramanın palyatif bakımda duyarlılığı %91, özgüllüğü %68’dir. Başka bir deyişle depresyonu olan hastaların çoğu taramada saptanır, ancak depresyonu olmayan hastalar da pozitif yanıt verebilir. Bu nedenle pozitif sonuç ayrıntılı görüşme için bir başlangıçtır. Pozitif taramada veya kendine ya da başkasına zarar verme düşüncesinde psikiyatriye ya da bu konuda deneyimli bir merkeze yönlendirme gerekir. ${K8('82')}</p>
  <div class="tbl-wrap">
    <table class="tbl"><thead><tr><th>Görüşmede araştırılan özellik</th><th>Yas ve depresyonda beklenen örüntü</th></tr></thead><tbody>
      <tr><th scope="row">Kaybın odağı ve zaman içindeki değişim</th><td>Yasta sıkıntı belirli bir kayba odaklanabilir. Dalga dalga gelir ve zaman içinde hafifleyebilir. Depresyonda çökkünlük süreklidir ve yaşamın birçok alanına yayılır. ${K8('82')}</td></tr>
      <tr><th scope="row">İlgi ve umut</th><td>Yas tutan kişi fiziksel olarak katılamasa da bir etkinliği önemseyebilir ve ondan zevk alabilir. Umut zamanla yön değiştirebilir. Depresyonda yaygın ilgi kaybı, anhedoni ve kalıcı umutsuzluk öne çıkar. ${K8('82')}</td></tr>
      <tr><th scope="row">Özdeğer ve suçluluk</th><td>Yasta çaresizlik veya belirli olaylara ilişkin pişmanlık olsa da özdeğer korunabilir. Depresyonda kişi kendini değersiz görebilir ve yaygın, aşırı suçluluk duyabilir. ${K8('82')}</td></tr>
      <tr><th scope="row">Ölüm düşüncesi</th><td>Ölümün çabuk gelmesine ilişkin geçici ve pasif bir dilek yas sırasında görülebilir. Sürekli ölme isteğiyle meşgul olmak depresyon açısından değerlendirme gerektirir. ${K8('82')}</td></tr>
    </tbody></table>
  </div>
  <p>Yaşam beklentisi daha uzun hastada SSRI veya monoamin oksidaz inhibitörü düşünülebilir. Kitap bu ilaçların etki başlangıcını bir ile iki ay olarak verir. Haftalar veya birkaç ay ömrü kalan kanser hastasında metilfenidatın etkisi bir ile üç günde başlayabilir. Depresyon ve yorgunlukta genellikle iyi tolere edildiği bildirilmiştir. ${K8('82')}</p>
  <h3>Deliryumda araştırmanın sınırını belirlemek</h3>
  <p>Terminal hastalığı olanların %28–88’inde deliryum bildirilmiştir ve ölüm yaklaştıkça görülme sıklığı artar. Konfüzyon Değerlendirme Yöntemi (CAM) palyatif bakımda incelenmiştir. Deliryum cerrahi dahil tedavi kararlarına katılma yetisini bozabilir. İyileşen hastaların çoğu dönemi anımsar ve yaşadıklarını üzücü bulur. ${K8('82')}</p>
  <p>Yaklaşık yarısında deliryum düzelebilir. Daha genç yaş, daha hafif bozukluk ve organ yetmezliğinin bulunmaması düzelme olasılığıyla ilişkilidir. Daha önce kabul edilebilir bir yaşam kalitesi olan hastada geri döndürülebilir etkenlerin araştırılması bakım hedefi olabilir. Saatler veya günler içinde ölmesi beklenen, önceden komaya yakın bir hastada ileri tetkikin yükü farklı değerlendirilir. ${K8('82–83')}</p>
  <div class="tbl-wrap">
    <table class="tbl"><thead><tr><th>Olası neden</th><th>Öykü, muayene ve seçilmiş incelemeler</th></tr></thead><tbody>
      <tr><th scope="row">Metabolik veya hematolojik bozukluk</th><td>Hiperkalsemi, hipo/hipernatremi, dehidratasyon ve glisemi bozuklukları araştırılır. Anemi veya dissemine intravasküler koagülasyon da düşünülebilir. Tam kan sayımı ve metabolik panel başlangıç değerlendirmesine katkı sağlar. ${K8('82–83')}</td></tr>
      <tr><th scope="row">Organ yetmezliği ve hipoksi</th><td>Böbrek, karaciğer ve solunum yetmezliği olası nedenlerdir. Oksijen satürasyonu değerlendirilir. Bir hastada aynı anda birden fazla neden bulunabildiği için bir metabolik bozukluk saptanması ilaç öyküsünün değerlendirilmesini dışlamaz. Klinik soruya göre arter kan gazı, koagülasyon incelemeleri veya tiroit uyarıcı hormon ölçümü seçilebilir. ${K8('82–83')}</td></tr>
      <tr><th scope="row">İlaç veya yoksunluk</th><td>Opioid, benzodiazepin, antikolinerjik ve steroid kullanımı gözden geçirilir. Alkol veya benzodiazepin yoksunluğu da deliryuma neden olabilir. ${K8('82–83')}</td></tr>
      <tr><th scope="row">Enfeksiyon veya santral sinir sistemi hastalığı</th><td>Pnömoni, üriner enfeksiyon ve sepsis araştırılabilir. Leptomeningeal hastalık veya nonkonvülzif status epileptikus da düşünülür. İdrar incelemesi, akciğer grafisi, EEG ya da beyin BT/MRG seçimi şüpheye ve bakım hedefine bağlıdır. ${K8('82–83')}</td></tr>
    </tbody></table>
  </div>
  <p>Hipoaktif deliryumda öne çıkan bulgu ajitasyon yerine dikkatsizlik ve çevreyle etkileşimin azalması olabilir. Sessiz görünen hasta da sıkıntı yaşayabilir. Hipoaktif tipin tedavisi konusunda görüş birliği yoktur. Palyatif bakım ortamına özgü ilaç önerileri için kanıt sınırlıdır. ${K8('83')}</p>
  <p>Kitap klasik ve atipik antipsikotiklerin kullanılabildiğini, dirençli terminal deliryumda son seçenek olarak palyatif sedasyon gerekebildiğini belirtir. Genel deliryum çerçevesi için <a href="#/dersler/klinik/20b">yaşlı hastada beyin işlevi ve deliryum</a> dersine bakılabilir. ${K8('83')}</p>
  <h3>Kanamada iki ayrı amaç</h3>
  <p>Koagülopati veya tümör kanamaya yol açabilir. Hastanın hedefleri ve beklenen yaşam süresi uygunsa traneksamik asit, embolizasyon veya cerrahi değerlendirilebilir. Ağır kan kaybı nadirdir. Hasta ve yakınları için çok sarsıcı olabilir ve kriz yönetiminin en iyi biçimini gösteren randomize çalışma bulunmamaktadır. ${K8('83')}</p>
  <p>Kriz sırasında hasta yalnız bırakılmaz. Bası, aspirasyon ve koyu renkli havlular pratik önlemlerdir. Benzodiazepin, opioid veya ketamin sedasyon ve amnezi amacıyla kullanılan ilaçlar arasındadır. Bu önlemlerin amacı hastanın sıkıntısını azaltmaktır. ${K8('83')}</p>
</section>

<section class="wrap blk ders-sec" id="ag02b-olum">
  <h2>Ölüm sürecini tanımak ve ventilasyon desteğini sonlandırmak</h2>
  <p>Miller’ın aktardığı ABD verisinde yılda 500.000’den fazla kişi YBÜ’de ölmektedir. Aile, solunumun nasıl değişeceğini veya hastanın tepki verip vermeyeceğini sorabilir. Bulguların ortaya çıkış zamanı kişiler arasında değişir. Ölümden 24 saat önce hastaların %84’ünde uykuya eğilim veya koma bildirilmiştir. Akrosiyanoz ve radyal nabzın kaybı ortalama bir saat önce gözlenmiştir. ${K8('83')}</p>
  <h3>Son saatlerde gözlenebilen değişiklikler</h3>
  <div class="tbl-wrap">
    <table class="tbl"><thead><tr><th>Gözlem</th><th>Aileye nasıl açıklanabilir?</th></tr></thead><tbody>
      <tr><th scope="row">İşlev ve deri</th><td>Güçsüzlük, hijyenini sürdürememe ve yatakta dönememe ve başını yastıktan kaldıramama görülebilir. Kemik çıkıntılarında kızarıklık, deri bütünlüğünün bozulması veya yara gelişebilir. Yüzünü buruşturma ile alın ve kaş çevresindeki gerginlik ağrının işareti olabilir. ${K8('84')}</td></tr>
      <tr><th scope="row">Beslenme, sıvı ve gözler</th><td>Alımın azalmasına kilo ve kas kaybı, şakaklarda incelme eşlik edebilir. Ağız ve konjonktiva kuruyabilir. Hipoalbüminemiye bağlı periferik ödem de görülebilir. Göz kapakları tam kapanamadığında gözün beyaz kısmı görünür kalabilir. ${K8('84')}</td></tr>
      <tr><th scope="row">Dolaşım ve böbrek işlevi</th><td>Taşikardi ve uçlarda soğuma gelişebilir. İdrar koyulaşabilir, miktarı azalabilir veya idrar çıkışı durabilir. Periferik veya santral siyanoz, ciltte ağsı beneklenme ve yüzeyel venlerde göllenme görülebilir. Bu bulgular birlikte ve hastanın genel seyri içinde yorumlanır. ${K8('83–84')}</td></tr>
      <tr><th scope="row">Bilinç ve iletişim</th><td>Hasta sözcük bulmakta güçlük çekebilir. Kısa, tek heceli veya gecikmiş yanıtları sözlü yanıtın kaybı izleyebilir. Sözel veya dokunsal uyarana tepki giderek azalabilir. Hasta uyandırıldığında uyanıklığını sürdürmekte zorlanabilir. Huzursuzluk, inleme veya terminal deliryum gözlenebilir. Uyku-uyanıklık düzeni tersine dönebilir ya da amaçsız tekrarlayan hareketler gözlenebilir. ${K8('84')}</td></tr>
      <tr><th scope="row">Solunum ve yutma</th><td>Önce hızlanan solunum yavaşlayabilir ve her solukta alınan hava miktarı azalabilir. Apne, Cheyne–Stokes veya agonal solunum gelişebilir. Yutma güçlüğü, öksürme, boğulur gibi olma ve öğürme refleksinin kaybı sekresyonların temizlenmesini güçleştirir. ${K8('83–84')}</td></tr>
      <tr><th scope="row">Sfinkter kontrolü ve beklenmedik değişiklikler</th><td>İdrar veya dışkı inkontinansı ciltte maserasyona ve perinede kandidiyaza eşlik edebilir. Nadiren ölümden önce kısa süreli ve beklenmedik bir canlanma görülür. ${K8('84')}</td></tr>
    </tbody></table>
  </div>
  <h3>Gürültülü solunum aileyi kaygılandırdığında</h3>
  <p>Hasta yeterince öksüremediğinde veya yutamadığında ağız, farenks ve hava yollarında biriken salgılar solunumu duyulur hale getirebilir. Aynı sesi aile üyeleri farklı yorumlar. Bilinci kapalı hastanın bu sesten rahatsız olmadığı görüşünü doğrudan destekleyen kanıt yoktur. ${K8('83')}</p>
  <p>Atropin, hiyosin butilbromür ve skopolamini karşılaştıran çalışmada bulgularda iyileşme bildirilmiş, ilaçlar arasında fark saptanmamıştır. Dilaltı atropin de plaseboya üstün bulunmamıştır. Çalışmaların yöntemsel sınırlılıkları, ailenin duyduğu sesin tek bir ilaçla giderileceği yönünde güvence vermeyi güçleştirir. ${K8('83')}</p>
  <h3>Desteğin kesilmesi kararı verildiğinde</h3>
  <ul>
    <li>Hastanın mekanik ventilasyon veya başka bir yaşam desteğini sonlandırma isteğine saygı gösterilir. Bu karar etik açıdan kabul edilebilir. Anestezist ventilasyon desteğinin sonlandırılması, ağrı ve kaygının yönetimi konusunda ekibe katkı sağlar. ${K8('83')}</li>
    <li>Ağrı veya nefes darlığı için opioid, ajitasyon veya kaygı için benzodiazepin içeren protokoller vardır. Ekstübasyondan hemen önce yeni nöromüsküler blok uygulanması sıkıntıyı görünmez kılabilir. Mevcut bloğun değerlendirilmesi bu yüzden ayrı bir karardır. ${K8('83, 85')}</li>
  </ul>
  <ul>
    <li>Mevcut nöromüsküler blok sürüyorsa, beklemek hastaya aşırı yük getirmediği sürece ekstübasyondan önce nöromüsküler işlevin geri dönmesi beklenir. ${K8('85')}</li>
  </ul>
  ${sekil('olum', 'Ekstübasyondan sonra ölüm ne zaman gerçekleşti?', `Çalışmaya, ekstübasyondan kısa süre sonra ölmesi beklenen yoğun bakım hastaları alındı. ${K8('84')}`)}
  <p>Protokol kullanılan çalışmalarda bakım verenlerin algıladığı ölüm kalitesinde belirgin bir iyileşme gösterilmemiştir. Pilot çalışmada ekstübasyon sırasında semptomlar genellikle kontrol altındaydı. Buna karşılık aile toplantılarının kaydı, aile ve personele duygusal veya manevi destek verilmesi iyileştirme alanlarıydı. Dolayısıyla yalnız ekstübasyon sırasında hastanın semptomlarının kontrol edilip edilmediğini kaydetmek, ailenin ve bakım ekibinin deneyimini değerlendirmek için yetersiz kalabilir. ${K8('83')}</p>
  <p>Kimin hastanın yanında bulunacağı, ailenin bir tören isteyip istemediği ve manevi danışman ya da din görevlisinin katılımı aileyle konuşulabilir. Bu ihtiyaçlar ekstübasyon sırasında dispnenin veya anksiyetenin giderilmesinden ayrı olarak ele alınır. ${K8('83')}</p>
  <h3>Ekstübasyondan ölüme kadar geçen süre</h3>
  <p>Ekstübasyondan kısa süre sonra ölmesi beklenen 74 yoğun bakım hastasında son ventilasyon saatinde ortalama morfin dozu 5,3 mg/saat, ölümden önceki son saatte 10,6 mg/saat idi. Ekstübasyondan ölüme kadar geçen süre ortalama 153 dakikaydı. Dağılımın 4 ile 934 dakika arasında olması aileye kesin bir saat söylemenin güçlüğünü gösterir. ${K8('84')}</p>
  <p>Aynı seride morfin hızının her 1 mg/saat daha yüksek olması ölümün ortalama sekiz dakika daha geç görülmesiyle ilişkiliydi. Ayrı bir çalışmada benzodiazepin hızında 1 mg/saat fark için 13 dakikalık ilişki bildirildi. Bunlar çalışmalarda ölçülmüş ortalamalar ve ilişkilerdir. Hastaya başlanacak bir infüzyon hızını vermezler. Ekstübasyondan sonra iki hastanın aynı hızda ilaç alması, aynı süre içinde ölecekleri anlamına gelmez. Başka bir çalışmada daha uzun aralık, daha yüksek aile memnuniyetiyle ilişkili bulunmuştur. ${K8('84–85')}</p>
</section>

<section class="wrap blk ders-sec" id="ag02b-pediatri">
  <h2>Çocuk ve ailesiyle palyatif bakım görüşmesi</h2>
  <p>Kronik, ciddi hastalığı olan çocuklar palyatif bakımdan yararlanabilir. DSÖ bu bakımın kaynakların sınırlı olduğu ortamlarda da sunulabileceğini vurgular. Çocuğun hastalık ve ölüm hakkında anlayabileceği şeyler gelişim düzeyine göre değişir. ${K8('85')}</p>
  <ul>
    <li>İki yaşından küçük çocukta ölüm kavramı henüz gelişmemiştir. On yaşındaki bir çocuk ise ölüm sürecinin ayrıntılarını sorabilir. Açıklamanın kapsamı çocuğun gelişim evresine göre belirlenir. ${K8('85')}</li>
    <li>Pediatrik hospis ve palyatif bakım erişkindekine benzer, ancak çocuğun gelişim aşaması bakım planına katılır. ${K8('85')}</li>
  </ul>
  ${sekil('pediatri', 'Çocuk, ebeveyn ve klinisyen hangi bilgiyi getirir?', `Şematik görüşmede her kişiyi seçerek değerlendirmeye katkısını okuyun. ${K8('85')}`)}
  <h3>Konsültasyonlarda karşılaşılan hastalar</h3>
  <p>Pediatrik palyatif bakımda tanılar yetişkinlere göre daha çeşitlidir. En sık doğuştan gelen ve nöromüsküler hastalıklar görülür. Kromozomal bozukluklar ve ağır gelişimsel anomaliler, erişkin palyatif bakım hekimlerinin seyrek karşılaştığı örneklerdir. ${K8('85')}</p>
  <p>Geniş bir gözlemsel seride konsültasyona yönlendirilen çocukların üçte birinden fazlası 1–9 yaşındaydı. Yaklaşık üçte biri 10–18 yaş grubundaydı. Bir yaşın altındakiler tüm grubun %20’sinden azını oluşturuyordu. Bu dağılım konsültasyon grubunu tanımlar. ${K8('85')}</p>
  <p>Çocuklar ilk palyatif bakım konsültasyonundan sonra genel olarak erişkinlerden daha uzun yaşar. Buna rağmen tek bir çocuğun prognozunu öngörmek güçtür. Hastalığı iyileştirmeye yönelik tedavinin sonlandırılması aile için zor bir karardır. Çocukta tedavinin sınırlandırılması erişkinlerden farklı hukuki sorular da doğurur. ${K8('85')}</p>
  <h3>Ailenin bildirdiği semptomlar ve tedavi kanıtı</h3>
  <p>Çocuğunu kaybeden ebeveynlerle geriye dönük görüşmelerde ağrı, yorgunluk ve nefes darlığının ağır sıkıntıya yol açtığı bildirilmiştir. 2011’deki bir çalışmada ise nörolojik bulguların belirginliği dikkat çekmiştir. Değerlendirme bu nedenle çocuğun nörolojik yakınmalarını da kapsar. ${K8('85')}</p>
  <p>Çocuklara özgü ilaç çalışmaları sınırlıdır. Bazı ilaç seçimleri erişkin verilerinden uyarlanır. Sistemik tedavi ile ağrısı kontrol edilemeyen çocuklarda rejyonal anesteziden yarar bildirildiği için bu seçenek de ağrı değerlendirmesinde ele alınabilir. ${K8('85')}</p>
</section>

<section class="wrap blk ders-sec" id="ag02b-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Ölüm yörüngeleri, prognoz araçları, kanser ağrısı/opioid güvenliği, yaşam sonu semptomlar, desteğin kesilmesi ve pediatrik palyatif bakım üzerine 3 adet beşli doğru–yanlış sorusu.</p>
  <div data-viz="mtf" data-q="ag02b-1"></div>
  <div data-viz="mtf" data-q="ag02b-2"></div>
  <div data-viz="mtf" data-q="ag02b-3"></div>
</section>

<section class="wrap blk ders-sec" id="ag02b-p2">
  <h2>Part II · SOE 3 · Yoğun bakımda yaşam sonu ve destek çekme</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>İleri evre KOAH alevlenmesi nedeniyle 9 gündür mekanik ventilatörde olan, PaO₂ ≤55 mmHg, PaCO₂ ≥50 mmHg, sağ kalp yetmezliği, serum albümini &lt;2,5 g/dL bulunan ve sürekli sisatrakuryum infüzyonu alan 78 yaşındaki bir hastanın ailesi ortak karar sonucu yaşam desteğinin (ventilatörün) kesilmesini ve hastanın rahat etmesini istemektedir. Bu hastanın prognozunu, ekstübasyon öncesi NMB yönetimini, ekstübasyon sırasında dispne/anksiyete kontrolünü ve aileye ölüm süreci hakkında vereceğiniz bilgiyi açıklayın.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Yörünge ve prognoz çerçevesi:</strong> Bu seyir organ yetmezliği yörüngesine uyar. Uzamış ventilasyon, ileri yaş, sağ kalp yetmezliği ve düşük albümin kötü prognostik işaretlerdir. İlk kez oksijen bağımlılığı ve ekstübasyon başarısızlığı olguda belirtilmemiştir. Grup medyanından kişisel sağkalım süresi çıkarılamaz. ${K8('75–78')}</li>
    <li><strong>NMB infüzyonunun kesilmesi:</strong> Ekstübasyon öncesi hasta kesinlikle paralizi edilmemelidir; mevcut sisatrakuryum infüzyonu kapatılır ve aşırı yük yaratmadıkça ekstübasyondan önce nöromüsküler fonksiyonun geri dönmesi beklenir (aksi halde dispne ve sıkıntı maskelenir). ${K8(85)}</li>
    <li><strong>Semptom kontrolü ve ilaç güvenliği:</strong> Ağrı ve nefes darlığı için opioid (ör. morfin), ajitasyon ve anksiyete için benzodiazepin titre edilir; hedef hastanın rahatlamasıdır. Ayrı çalışmalarda daha yüksek ilaç hızıyla ekstübasyondan ölüme kadar geçen sürenin uzaması arasında ilişki bildirilmiştir. ${K8('83–85')}</li>
    <li><strong>Ölüm süreci ve aile bilgilendirmesi:</strong> Aileye akrosiyanoz, radyal nabız kaybı (~1 saat önce), düzensiz solunum/Cheyne-Stokes ve terminal sekresyonlar ("can çekişme hırıltısı", hastanın yaşadığı sıkıntıyı yalnız sesten çıkarmak güçtür; antimuskarinik kanıtı zayıftır) açıklanır, dini/manevi destek sunulur. ${K8('83–84')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Lunney’nin 4 ölüm yörüngesini (işlev vs zaman) yan yana çizin ve KOAH/KKY hastasındaki alevlenme–iyileşme basamaklarını kanser yörüngesinden ayırt edin. ${K8('75–76')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> Sınav yöneticisi şu soruları sorabilir: (1) İleri evre demans hastasında aile beslenme tüpü (PEG) takılmasını isterse kanıta dayalı nasıl yanıt verirsiniz? ${K8(81)} (2) Yaşam beklentisi haftalar–aylar arasında olan depresif bir kanser hastasında neden SSRI yerine metilfenidat düşünülür? ${K8(82)} (3) Pediatrik palyatif bakım hastalarının tanı profili ve semptomları yetişkinlerden nasıl ayrılır? ${K8(85)}</div>
</section>

<section class="wrap blk ders-sec" id="ag02b-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Dört ölüm yörüngesi ani ölüm, terminal hastalık, dekompansasyonlu organ yetmezliği (KOAH/KKY) ve yavaş gerileyen kırılganlıktır (Şek. 52.10); diyaliz kesilince hastalar ortalama 8–12 gün yaşar. ${K8('75–77')}</li>
    <li>Oral alamayan hastada SC infüzyon güvenlidir; DSÖ basamağı %76 rahatlama sağlarken dirençli %10–20 olguda intratekal analjezi (n=202) yorgunluğu azaltıp 6 ay sağkalım eğilimi göstermiştir (%53,9 vs %37,2). ${K8('77–80')}</li>
    <li>Düşük doz morfin (KOAH RKÇ 20 mg/gün SR) dispneyi düzeltir, uygun opioid titrasyonu ölümü hızlandırmaz; malign bağırsak tıkanıklığında steroid + oktreotid 1. basamaktır ve ileri demansta PEG önerilmez. ${K8('80–82')}</li>
    <li>Metilfenidat kısa ömürlü depresif hastada 1–3 günde etki eder; yaşam sonu deliryumu (%28–88) yaklaşık yarısında düzelebilir ve kriz kanamasında koyu havlu + sedasyon uygulanır. ${K8('82–83')}</li>
    <li>Yaşam desteği sonlandırılırken ekstübasyon amacıyla nöromüsküler blok başlatılmaz; pediatrik konsültasyonlarda konjenital ve nöromüsküler tanılar öne çıkar, ilk görüşmeden sonra sağkalım genellikle daha uzundur ve nörolojik bulguları daha yaygındır. ${K8('84–85')}</li>
  </ul>
  <div data-viz="tamam" data-modul="agri" data-bolum="02b"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/agri/02a">← Palyatif ve hospis bakımı, ciddi hastada cerrahi kararları, kanser rekürrensi ve yapılandırılmış iletişim (SPIKES/VALUE)</a>
    <a href="#/dersler/agri/03a">Sonraki: Akut–kronik ağrı dönüşümü, preventif analjezi, NNT grafiği, İV HKA ve nöroaksiyel opioid BOS farmakokinetiği →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['ag02b-1'] = soru(
    1,
    'Ölüm yörüngeleri, prognoz ölçütleri ve kanser dışı yaşam sonu göstergeleri hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B52 · Ölüm yörüngeleri ve prognoz',
    [
      {
        t: 'KOAH ve konjestif kalp yetmezliği hastaları tipik olarak iyi bir işlevsel dönem sonrası tek düze ve hızlı gerileme gösteren "terminal hastalık" yörüngesini izler.',
        d: false,
        n: 'Yanlış. KOAH ve KKY hastaları genellikle artan–azalan dekompansasyon ve iyileşme dönemleriyle seyreden "organ yetmezliği" yörüngesini izler [[K8 C2 s. 75–76]].'
      },
      {
        t: 'Diyalize giren son dönem böbrek yetmezliği hastalarında her yıl görülen ölümlerin yaklaşık %20’si diyalizin kesilmesine bağlıdır ve kesilme sonrası ortalama 8–12 gün yaşanır.',
        d: true,
        n: 'Doğru. Diyaliz hastalarında yıllık ölümlerin %20’si desteğin kesilmesine bağlıdır; kesilme sonrası hastalar ortalama 8–12 gün hayatta kalmaktadır [[K8 C2 s. 77]].'
      },
      {
        t: 'Kanser hastalığı ilerledikçe sağkalımı öngörmede hastanın performans durumu ve laboratuvar değerleri, tümörün primer tipinden daha belirleyici hale gelir.',
        d: true,
        n: 'Doğru. Şekil 52.11’e göre hastalık ilerledikçe kanser türünün önemi azalır; fonksiyonel durum ve semptom/laboratuvar faktörleri öne çıkar [[K8 C2 s. 76]].'
      },
      {
        t: 'KOAH’ta 6 dakikalık egzersiz testini içeren BODE indeksi, yatak başı anestezi değerlendirmesi için her zaman en pratik günlük araçtır.',
        d: false,
        n: 'Yanlış. 6 dakikalık yürüme kapasitesi testi gerektirdiği için BODE indeksi yatak başı anestezist açısından pratik değildir [[K8 C2 s. 77]].'
      },
      {
        t: 'Kronik böbrek yetmezliği nedeniyle diyalize giren 65 yaşından büyük hastalarda 10 yıllık sağkalım olasılığı yalnızca %3,1 dolayındadır.',
        d: true,
        n: 'Doğru. Yaş-cinsiyet benzeri akranlara göre yaşam süresi %16–33 düzeyinde olup >65 yaşta 10 yıllık sağkalım %3,1’dir [[K8 C2 s. 77]].'
      }
    ]
  );

  VERI.sorular['ag02b-2'] = soru(
    2,
    'Yaşam sonu ağrı tedavisi, adjuvanlar ve semptom yönetimi hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B52 · Ağrı ve semptom kontrolü',
    [
      {
        t: 'Dirençli kanser ağrılı 202 hastalı randomize kontrollü çalışmada, intratekal ilaç uygulama sistemi kontrol grubuna göre yorgunluk/sedasyonu azaltmış ve 6 ayda daha yüksek sağkalım eğilimi (%53,9 vs %37,2) göstermiştir.',
        d: true,
        n: 'Doğru. İntratekal analjezi ağrı skorunu ve sistemik opioid yan etkilerini azaltıp 6 aylık sağkalım açısından olumlu bir eğilim göstermiştir [[K8 C2 s. 80]].'
      },
      {
        t: 'Klinik çalışmalar, ölümden önceki son 48 saatte uygun biçimde titre edilen opioidlerin hastanın ölümünü hızlandırdığını tutarlı biçimde kanıtlamıştır.',
        d: false,
        n: 'Yanlış. Morita (n=209) sağkalıma etki saptamamış, Portenoy ise diğer değişkenlerle birlikte değişkenliğin %10’undan azını açıklayan zayıf bir ilişki bildirmiştir; uygun opioid kullanımı ölümü hızlandırmaz [[K8 C2 s. 80]].'
      },
      {
        t: 'İlerlemiş demansı olan hastalarda perkütan beslenme tüpü (PEG) yerleştirilmesi pnömoniyi önlemez ve sağkalımı iyileştirmez; bu nedenle önerilmez.',
        d: true,
        n: 'Doğru. Kitaba göre ileri demansta perkütan beslenme tüpü pnömoniyi önlemez, sağkalımı iyileştirmez ve önerilmez [[K8 C2 s. 81]].'
      },
      {
        t: 'Cerrahiye uygun olmayan malign bağırsak tıkanıklığında steroidler ile oktreotid veya antikolinerjik ajanlar birinci basamak adjuvan tedaviler olarak kabul edilir.',
        d: true,
        n: 'Doğru. Tablo 52.3 ve metin MBO’da birinci basamak tedavi olarak glukokortikoidlerle birlikte oktreotid veya hiyosin/glikopironyum önerir [[K8 C2 s. 79, 81]].'
      },
      {
        t: 'Yaşam beklentisi haftalar ile birkaç ay arasında olan depresif palyatif bakım hastalarında SSRI’lar 1–3 günde etki gösterdiği için ilk tercih olarak metilfenidattan daha hızlıdır.',
        d: false,
        n: 'Yanlış. SSRI/MAOİ’lerin etkisi 1–2 ayda başlarken, metilfenidatın etki başlangıcı 1–3 gündür ve kısa yaşam beklentisinde iyi çalışılmıştır [[K8 C2 s. 82]].'
      }
    ]
  );

  VERI.sorular['ag02b-3'] = soru(
    3,
    'Ölüm süreci, yaşam desteğinin kesilmesi ve pediatrik palyatif bakım hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B52 · Ölüm süreci ve pediatri',
    [
      {
        t: 'Yoğun bakım hastalarında mekanik ventilasyonun kesilmesi (ekstübasyon) öncesinde mevcut paralitik ajanların etkisi, hastada aşırı yük oluşturmadıkça geri dönene dek beklenmelidir.',
        d: true,
        n: 'Doğru. Hastalar ekstübasyon öncesi paralizi edilmemelidir çünkü NMB sıkıntıyı değerlendirmeyi önleyip gizli acıya yol açar [[K8 C2 s. 85]].'
      },
      {
        t: 'Plasebo kontrollü büyük çalışmalar dil altı atropinin terminal sekresyonlara ("can çekişme hırıltısı") karşı belirgin üstünlüğünü kesin olarak kanıtlamıştır.',
        d: false,
        n: 'Yanlış. Atropin, hiyosin ve skopolamin arasında fark bulunmamış ve dil altı atropin plaseboya karşı üstünlük göstermemiştir [[K8 C2 s. 83]].'
      },
      {
        t: 'Ekstübasyon sonrası izlenen 74 hastada hem morfin hem de benzodiazepin artışının ölüme kadar geçen süreyi uzattığı aynı çalışmada gösterilmiştir.',
        d: false,
        n: 'Yanlış. Morfin için 8 dakika ve benzodiazepin için 13 dakika, ayrı çalışmalarda her 1 mg/saatlik farkla ilişkili sürelerdir. Nedensellik gösterilmemiştir [[K8 C2 s. 84–85]].'
      },
      {
        t: 'Palyatif bakıma sevk edilen çocuklarda en sık görülen tanılar yetişkinlerde olduğu gibi ileri evre solid organ kanserleridir ve nörolojik bulgular nadirdir.',
        d: false,
        n: 'Yanlış. Pediatrik palyatif bakımda en sık bozukluklar doğuştan/konjenital ve nöromüsküler kökenlidir ve nörolojik bulgular yetişkinlere göre daha yaygındır [[K8 C2 s. 85]].'
      },
      {
        t: 'Sistemik tedavi ile ağrısı kontrol altına alınamayan pediatrik palyatif bakım hastalarında rejyonal anestezi tekniklerinin faydalı olduğu bildirilmiştir.',
        d: true,
        n: 'Doğru. Spesifik pediatrik ilaç verileri sınırlı olsa da rejyonal anestezinin dirençli pediatrik ağrıda yararlı olduğu rapor edilmiştir [[K8 C2 s. 85]].'
      }
    ]
  );
})();
