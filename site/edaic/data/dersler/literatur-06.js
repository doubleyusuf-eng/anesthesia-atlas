VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';
  const kagit = 'Paper B · Klinik anestezi';
  const ref = (n) => '[[L04 s. ' + n + ']]';
  function oner(kod, drc, sayfa, metin) {
    return `<li><strong>${kod}</strong> <span class="lt06-derece">${drc}</span> ${metin} ${ref(sayfa)}</li>`;
  }
  function sekil(ad, baslik, cap) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="lt06_${ad}"></div><p class="viz-cap"></p><p class="viz-foot">${cap}</p></div>`;
  }
  const nav = [
    ['anemi','Anemi ve 2017 ilkeleri'], ['antitrombotik','Antitrombotikler'], ['komorbid','Komorbidite ve kalıtsal'],
    ['kalp-ort','Kalp ve ortopedi'], ['visseral-gis','Visseral, GİS ve jinekoloji'], ['obst-masif','Obstetrik ve masif kanama'],
    ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
  ];

  SAYFALAR['dersler/literatur/06'] = {
    grup: 'dersler',
    eyebrow: 'Güncel literatür · ESAIC · 2023',
    baslik: 'ESAIC 2023: ağır perioperatif kanamanın yönetimi',
    lede: 'Ameliyat öncesi anemi ve antitrombotiklerden hedefe yönelik koagülasyon tedavisine kadar 16 sistematik öneri grubu ve 4 korunan ilke. [[L04 s. 1, 5–10]]',
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${nav.map(([id, ad]) => `<button type="button" data-scroll="lt06-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="lt06-anemi"><h2>Preoperatif anemi ve yeniden doğrulanan 2017 ilkeleri</h2>
<aside class="note"><b>Kılavuz künyesi.</b> Kietaibl, Ahmed, Afshari ve arkadaşlarının Avrupa Anesteziyoloji ve Yoğun Bakım Derneği (ESAIC) adına hazırladığı 2022 ikinci güncellemesi 2023 yılında <i>European Journal of Anaesthesiology</i> dergisinde yayımlanmıştır (40, 226–304). [[L04 s. 1]] Travma hastaları hariç elektif veya (yarı) acil cerrahi geçiren erişkin ve çocuklar ile peripartum kanama riskli gebeleri kapsar; ağır kanama 2017 tanımına göre peri-girişimsel kan hacminin %20’sinden fazla kayıptır. [[L04 s. 2]] GRADE sisteminde 1 güçlü, 2 zayıf öneriyi; A yüksek, B orta, C düşük kanıtı gösterir (derecesiz harfler klinik beyandır). [[L04 s. 4]] 137.999 kayıt taranıp 5.131 çalışmadan 16 yeni/güncel öneri grubu (R1–R16) ve 2017’den korunan 4 ilke grubu (G1–G4) çıkarılmış; 253 rehber cümlesinde Delphi oylamasıyla %97 güçlü uzlaşı (&gt;%90) ve %3 uzlaşı (%75–90) sağlanmıştır. [[L04 s. 1, 4, 11]]</aside>

<ul>
<li>Kanser dışı elektif majör cerrahide ameliyat anemi düzelene kadar ertelenir (1A). [[L04 s. 5]]</li>
<li>Korunan ilkeler arasında yapılandırılmış kanama öyküsü, viskoelastik testlere dayalı müdahale ve normoterminin sağlanması yer alır. [[L04 s. 10]]</li>
</ul>
${sekil('anemi', 'Anemi tedavisine ne kadar zaman ayrılır?', 'Çizgilerin uçları önerilen en kısa ve en uzun süreyi gösterir (2C). [[L04 s. 5]]')}

<h3>R1 · Preoperatif anemisi olan hastalar</h3>
<ul class="lt06-liste">
${oner('R1.1', 'A', 5, 'Erişkin ve çocuklarda preoperatif anemi perioperatif kan transfüzyonu için güçlü bir öngörücüdür ve olumsuz olaylarla ilişkilidir.')}
${oner('R1.2', '1B', 5, 'Kanama riski taşıyan hastaların gerektiğinde anemi düzeltilmesine zaman tanımak için ameliyattan yeterince önce anemi açısından değerlendirilmesi önerilir.')}
${oner('R1.3', '2C', 5, 'Parenteral eritropoez uyarımı ve komplike olmayan anemi nedeninde 1–2 hafta, demir eksikliği anemisinin (DEA) oral düzeltilmesinde ve karmaşık nedenlerde 3–8 hafta süre bırakılması önerilir.')}
${oner('R1.4', '1A', 5, 'Elektif majör cerrahi planlanan preoperatif anemili kanser dışı hastalarda cerrahinin anemi düzeltilene kadar ertelenmesi önerilir.')}
${oner('R1.5', '1C', 5, 'Preoperatif anemi varsa nedeninin (demir eksikliği, böbrek yetmezliği veya inflamasyon) belirlenmesi önerilir.')}
${oner('R1.6', '1C', 5, 'Preoperatif aneminin kapsamlı ayırıcı tanısı için hastane içi bir algoritma tanımlanması önerilir.')}
${oner('R1.7', '1A', 5, 'Demir eksikliği anemisinin kontrendikasyonlar göz önüne alınarak vücut ağırlığına göre dozlanan demir takviyesiyle tedavi edilmesi önerilir.')}
${oner('R1.8', '1C', 5, 'İntravenöz demirin oral demire tercih edilmesi önerilir.')}
${oner('R1.9', '2A', 5, 'Preoperatif anemi varsa ve diğer nedenler (otoimmün, kemik iliği işlev bozukluğu, beslenme eksiklikleri) dışlanıp tedavi edildiyse eritropoiez uyarıcı ajanlar (ESA) önerilir.')}
${oner('R1.10', '1C', 5, 'Hafif-orta preoperatif anemiyi maskelemek için preoperatif eritrosit (RBC) transfüzyonuna karşı öneride bulunulur.')}
${oner('R1.11', '2C', 5, 'Kapsamlı hematolojik tedaviyle düzeltilemeyen preoperatif anemide RBC transfüzyonunun düşünülebileceği önerilir.')}
${oner('R1.12', 'C', 5, 'Cerrahi endikasyonunda veya preanestezi polikliniğinde erken dönemde noninvaziv hemoglobin izlemi kullanımı preoperatif anemi saptamasını ve tedavisini hızlandırabilir.')}
${oner('R1.13', '2C', 5, 'Otolog kan bağışı yapılıyorsa preoperatif anemiyi ve toplam transfüzyon artışını önlemek için eş zamanlı demir ve/veya ESA tedavisi önerilir.')}
</ul>

<h3>G1–G4 · 2017 kılavuzundan yeniden doğrulanan ilkeler</h3>
<ul class="lt06-liste">
${oner('G1.1', 'G1', 10, 'Cerrahi veya girişim öncesi klinik ve ailesel kanama öyküsü ile ayrıntılı ilaç bilgisini içeren yapılandırılmış hasta görüşmesi veya standart anket kullanılmalıdır.')}
${oner('G1.2', 'G1', 10, 'Elektif cerrahide kanama ve ilaç öyküsüne yönelik standart anketler, rutin aPTT, INR ve trombosit sayımı gibi konvansiyonel tarama testlerine yeğlenir.')}
${oner('G1.3', 'G1', 10, 'Perioperatif kanamada bireysel hemostatik müdahaleyi yönlendirmek için viskoelastik hemostatik test (VHA) temelli ön tanımlı eşik ve hedefli müdahale algoritmaları önerilir.')}
${oner('G1.4', 'G1', 10, 'VHA mevcut değilse konvansiyonel koagülasyon testlerine dayalı ön tanımlı eşikli müdahale algoritmaları kullanılmalıdır.')}
${oner('G1.5', 'G1', 10, 'Preoperatif trombosit işlev testi yalnız pozitif kanama öyküsü eşliğinde ve tıbbi durumlara veya antiplatelet ilaçlara bağlı trombosit işlev azalmasını saptamak amacıyla önerilir.')}
${oner('G1.6', 'G1', 10, 'Kanama zamanı birçok değişkenden etkilenir ve kanama riskini sınıflamada yararlı değildir.')}
${oner('G2.1', 'G2', 10, 'Kan kaybını ve transfüzyon gereksinimini azalttığından perioperatif normotermi korunmalıdır.')}
${oner('G2.2', 'G2', 10, 'Asidotik koagülopati tedavisinde tek başına koagülopatiyi hemen düzeltmese de pH düzeltmesi sürdürülmelidir; rekombinant faktör VIIa (rFVIIa) yalnızca pH düzeltilmesiyle birlikte düşünülmelidir.')}
${oner('G2.3', 'G2', 10, 'Masif transfüzyonda normokalsemiyi (&gt;0,9 mmol/L) korumak için kalsiyum düşükse kalsiyum verilmelidir; plazmadaki faktör eksiklikleri erken ve hedefli tedavi edilmelidir.')}
${oner('G2.4', 'G2', 10, 'Kanamakta olan elektif cerrahi hastalarda antitrombin takviyesine karşı öneride bulunulur.')}
${oner('G3.1', 'G3', 10, 'Ulusal hemovijilans kalite sistemleri, kısıtlayıcı transfüzyon stratejisi (allojenik transfüzyon nozokomiyal enfeksiyonu artırır), ilk giren–ilk çıkar RBC politikası, lökodeplesyon ve hasta kimliği/reaksiyon SOP’leri uygulanmalıdır.')}
${oner('G3.2', 'G3', 10, 'Taze donmuş plazma (TDP) ve trombositlerde patojen inaktivasyonu, TRALI’yi önlemek için plazma içeren ürünlerde yalnız erkek donör politikası ve 1.–2. derece akraba bağışları dahil riskli alıcılarda tüm RBC/trombosit/lökositlerin ışınlanması önerilir.')}
${oner('G3.3', 'G3', 10, 'Tek başına plazma transfüzyonu hipofibrinojenemiyi düzeltmek için yeterli değildir; işlem öncesi hafif–orta yüksek INR’yi düzeltmek, ayrım gözetmeksizin kullanmak veya hacim replasmanı yapmak için plazma transfüzyonuna karşı çıkılır.')}
${oner('G4.1', 'G4', 10, 'Yapılandırılmış personel eğitimi ve öğretimi önerilir.')}
</ul>
</section>

<section class="wrap blk ders-sec" id="lt06-antitrombotik"><h2>R2 · Antiplateletler, heparin/VKA ve doğrudan oral antikoagülanlar</h2>
<ul>
<li>Antiplatelet tedavide kesme kararı ilaca, kanama riskine ve stent öyküsüne bağlıdır. [[L04 s. 5]]</li>
<li>VKA ilişkili koagülopatinin kanamaya katkıda bulunduğu hastada dört faktörlü PCC ile IV K vitamini önerilir (1B). [[L04 s. 6]]</li>
</ul>
${sekil('antitrombotik', 'Dabigatranın son dozu ile girişim arasında kaç gün bırakılır?', 'Ağaç, orta veya yüksek kanama riskli girişim planlanan ve kreatinin klirensi en az 30 mL/dk olan hastaları kapsar (1C). [[L04 s. 6]]')}

<h3>Antiplatelet ajanlar</h3>
<ul class="lt06-liste">
${oner('R2.1', '1C', 5, 'Sekonder koruma için verilen aspirinin çoğu cerrahi durumda, özellikle kalp cerrahisinde perioperatif sürdürülmesi önerilir.')}
${oner('R2.2', '1B', 5, 'Primer koruma için reçete edildiğinde aspirinin preoperatif kesilmesi önerilir.')}
${oner('R2.3', '1C', 5, 'Ameliyat öncesi aspirin kesilmesi düşünüldüğünde son dozdan girişime kadar 3 gün beklenmeli; yüksek kanama riskli girişimlerde daha uzun (5 gün) kesinti düşünülebilir.')}
${oner('R2.4', '1B', 5, 'Önceden antiplatelet kullanmayan vasküler risk etkenli hastalarda preoperatif aspirin başlanmaması önerilir (karotis endarterektomisi hariç).')}
${oner('R2.5', '1B', 5, 'Sekonder koruma için kronik aspirin alanlarda (koroner stentliler hariç) çok yüksek kanama riskli işlemlerde aspirin kesilebilir; düşük ve orta kanama riskli işlemlerde ise sürdürülmesi gerekir.')}
${oner('R2.6', '2C', 5, 'Postoperatif kanama komplikasyonlarını azaltmak için işlem sonrası ilk antikoagülan zamanı/dozu ile aspirine yeniden başlama zamanı dikkatle tartışılmalıdır.')}
${oner('R2.7', '2C', 5, 'Aspirinle ilişkili olduğu düşünülen intraoperatif veya postoperatif kanamada (ör. nöroşirürji) erişkinlerde 0,7 × 10¹¹ / 10 kg vücut ağırlığı dozunda trombosit transfüzyonu düşünülebilir.')}
${oner('R2.8', '1A', 5, 'Yaşamı tehdit eden cerrahi kanama riski kabul edilemez ölçüde yüksek olmadıkça, aspirinin çıplak metal stentten sonra en az 4 hafta ve ilaç salınımlı stentten sonra 3–12 ay sürdürülmesi önerilir.')}
${oner('R2.9', '2A', 5, 'P2Y12 inhibitörü tedavisinin çıplak metal stentten sonra en az 4 hafta ve ilaç salınımlı stentten sonra 3–6 ay sürdürülmesi düşünülmelidir (kabul edilemez kanama riski hariç).')}
${oner('R2.10', '2B', 5, 'Yüksek iskemik olay riski yoksa, klinik olarak mümkünse tikagrelor ve klopidogrel kesildikten sonra en az 5 gün, prasugrel için 7 gün cerrahinin ertelenmesi düşünülmelidir.')}
${oner('R2.11', '1C', 5, 'Trombosit aktivasyonunu ve iskemik olayları önlemek için antiplatelet tedaviye ameliyat sonrası mümkün olan en kısa sürede yeniden başlanması önerilir.')}
${oner('R2.12', '2C', 5, 'Perioperatif kesilmesi gereken P2Y12 inhibitörlerine artmış trombotik risk nedeniyle mümkünse 24–72 saat içinde aynı ajanla erken başlanmalıdır (yükleme dozu konusunda öneri yoktur).')}
${oner('R2.13', '1C', 5, 'İkili antiplatelet tedavi altındaki hastalarda perioperatif NSAİİ kullanımına karşı çıkılır; koksib kullanımı mümkündür.')}
${oner('R2.14', '1C', 5, 'Acil ve yarı acil cerrahide antiplatelet kullanımına multidisipliner ekip toplantısı karar vermelidir.')}
${oner('R2.15', '1A', 5, 'Kalp dışı elektif cerrahi ikili antiplatelet tedavinin tam kürü tamamlanana kadar ertelenmelidir.')}
${oner('R2.16', '2C', 5, 'Acil veya yarı acil cerrahinin mümkünse aspirin/klopidogrel veya aspirin/prasugrel altında, en azından tek başına aspirin altında yapılması önerilir.')}
${oner('R2.17', '2C', 5, 'Klopidogrel veya prasugrele bağlı perioperatif kanamada aspirini nötralize etmek için verilenden daha yüksek dozda trombosit transfüzyonu düşünülebilir.')}
${oner('R2.18', 'C', 5, 'Son 12 saat içinde tikagrelor alınmışsa buna bağlı kanamada trombosit transfüzyonu etkisiz kalabilir.')}
${oner('R2.19', '2C', 5, 'İkili antiplatelet altındaki yüksek trombotik riskli hastalarda P2Y12 kesilmesi ekipçe kabul edilemez bulunursa ultra kısa etkili kangrelor veya kısa etkili GPIIbIIIa inhibitörleriyle köprüleme düşünülebilir.')}
</ul>

<h3>Heparin, fondaparinuks, VKA ve DOAC’lar</h3>
<ul class="lt06-liste">
${oner('R2.20', '1A', 5, 'İntravenöz UFH’ye bağlı ağır kanamada önceki 2–3 saatte verilen her 100 IU UFH başına 1 mg IV protamin önerilir.')}
${oner('R2.21', '2C', 5, 'Tek doz IV protamine yanıtsız subkutan UFH kanamasında anti-Xa aktivitesiyle (yoksa aPTT ile) yönlendirilen sürekli IV protamin; subkutan LMWH kanamasında her 100 anti-FXa birimi için 1 mg IV protamin (yanıtsızsa anti-Xa ölçümü); subkutan fondaparinuks kanamasında endikasyon dışı rFVIIa düşünülebilir.')}
${oner('R2.22', '1C', 5, 'Düşük kanama riskli işlemlerde (cilt, diş/ağız, biyopsili fakat polipektomisiz GİS endoskopisi ve ön kamara/katarakt gibi çoğu göz cerrahisi) VKA kesilmemelidir.')}
${oner('R2.23', '1C', 5, 'Düşük, orta ve yüksek trombotik riskli hastalarda INR &lt;1,5 gereken işlemlerde son VKA dozundan girişime dek 3–5 gün beklenmeli; ameliyattan önceki gün INR &gt;1,5 ise 5 mg oral K vitamini önerilir.')}
${oner('R2.24', '2C', 6, 'Düşük, orta ve yüksek trombotik riskli hastalarda VKA’nın LMWH veya UFH ile köprülenmesine karşı öneride bulunulur; çok özgül yüksek riskli olgular bireysel değerlendirilir.')}
${oner('R2.25', '1C', 6, 'Preoperatif VKA alan hastalarda işlem sonrası 24 saat içinde VKA yeniden başlanmalı ve art arda iki ölçümde hedef INR görülene dek profilaktik doz LMWH verilmelidir; oral alamayan seçilmiş olgularda hemostaz sağlanınca 48–72 saatte terapotik LMWH ile postoperatif köprüleme başlanabilir.')}
${oner('R2.26', '1B', 6, 'Orta–yüksek kanama riskli acil işleme alınan VKA’lı hastada hastaneye yatışta INR ölçülmeli ve VKA etkisini geri çevirmek için plazma yerine dört faktörlü PCC (INR 4’te başlangıç 25 IU FIX/kg) verilmelidir.')}
${oner('R2.27', '1B', 6, 'VKA koagülopatisinin katkıda bulunduğu kanayan hastalarda 25–50 IU FIX/kg dört faktörlü PCC artı 5–10 mg IV K vitamini önerilir; PCC yoksa 15–20 mL/kg plazma + 5–10 mg IV K vitamini uygulanır (1C).')}
${oner('R2.28', '1B', 6, 'Cerrahi planlanan DOAC kullanıcılarında kreatinin klirensi değerlendirilmelidir.')}
${oner('R2.29', '2C', 6, 'Düşük kanama riskli işlemlerde (cilt, diş, polipektomisiz endoskopi, çoğu oftalmik cerrahi) DOAC’lar cerrahiden önceki güne kadar verilebilir.')}
${oner('R2.30', '1C', 6, 'Orta ve yüksek kanama riskli işlemlerde Cockcroft–Gault kreatinin klirensi &gt;30 mL/dk iken rivaroksaban, apiksaban ve edoksaban son dozdan sonra 3 gün; dabigatran ise &gt;50 mL/dk iken 3 gün, 30–50 mL/dk arasındaysa 5 gün kesilir ve hiçbirinde köprüleme önerilmez.')}
${oner('R2.31', '2C', 6, 'Dabigatranlı ağır kanamada özgül antidot (idarucizumab); anti-Xa ajanlarına bağlı kanamada ise andexanet alfa yerine öncelikle PCC (25 IU/kg) düşünülebilir.')}
${oner('R2.32', '2C', 6, 'Düşük riskli işlemlerde hemostaz sağlanınca DOAC’lar LMWH verilmeden ~6 saat sonra yeniden başlanır; orta/yüksek riskli işlemlerde gerektiğinde postoperatif profilaktik LMWH/DOAC verilip cerrahi hemostaz sağlanınca ≤72 saat içinde tam terapotik DOAC dozuna dönülür.')}
</ul>
</section>

<section class="wrap blk ders-sec" id="lt06-komorbid"><h2>R3–R6 · Hemostatik komorbiditeler, ilaçlar, kalıtsal bozukluklar ve kritik hastalar</h2>
<ul>
<li>Sirozda hafif veya orta dereceli PT/INR uzaması girişim sırasında kanamayı güvenilir biçimde öngörmez. [[L04 s. 6]]</li>
<li>COVID-19 koagülopatisinde majör elektif cerrahiden kaçınılması önerilir (1C). [[L04 s. 6]]</li>
</ul>
${sekil('komorbid', 'Majör kanama veya cerrahide hemofili A ve B', 'Kalıtsal kanama bozukluğunda tedavi hematologla birlikte, tercihen deneyimli bir merkezde planlanır (1B). [[L04 s. 6]]')}

<h3>R3–R4 · Üremi, karaciğer hastalığı ve kronik ilaçlar</h3>
<ul class="lt06-liste">
${oner('R3.1', '2C', 6, 'Üremik hastalarda invaziv işlem öncesi kanama riskini öngörmede POC trombosit işlev testleri ve kanama zamanı yararlı değildir; yüksek riskli üremiklerde kanamayı azaltmak için desmopressin ve trombosit işlev bozukluğunda konjuge östrojen düşünülebilir.')}
${oner('R3.2', 'C', 6, 'Stabil kronik karaciğer hastalığında standart testler bozuk olsa da hemostaz dengeli olabilir; işlem öncesi hafif–orta PT/INR uzaması ve orta trombositopeni kanamayı öngörmez.')}
${oner('R3.3', '2C', 6, 'İleri karaciğer hastalığında invaziv işlem öncesi fibrinojen düzeyi değerlendirilmelidir.')}
${oner('R3.4', '1C', 6, 'İnvaziv işleme giren sirotik hastalarda allojenik kan ürünü transfüzyonunu azaltmak için VHA rehberliği önerilir.')}
${oner('R3.5', '2B', 6, 'Yüksek kanama riskli girişim planlanan ağır trombositopenili sirotiklerde trombopoietin reseptör agonistleri (avatrombopag veya lusutrombopag) düşünülebilir.')}
${oner('R3.6', '1C', 6, 'Kronik karaciğer hastalığı olanlar oto-antikoagüle değildir; bireyselleştirilmiş tromboprofilaksi stratejisi önerilir.')}
${oner('R3.7', '1C', 6, 'Akut karaciğer yetmezliğinde yüksek INR kanama riskini öngörmez (C); intrakraniyal basınç monitörü yerleştirilmesi dışında invaziv işlemler öncesi orta düzeyde yüksek INR düzeltilmemelidir.')}
${oner('R4.1', '2B/2C', 6, 'Seçici serotonin gerialım inhibitörlerinin (SSRI · 2B) ve kanamayı artırabilen valproik asit gibi antiepileptiklerin (2C) perioperatif yönetimi bireyselleştirilmelidir.')}
${oner('R4.2', '1B', 6, 'Ginkgo biloba ekstrelerinin ameliyat öncesi kesilmesi önerilmez.')}
</ul>

<h3>R5 · Kalıtsal kanama bozuklukları</h3>
<ul class="lt06-liste">
${oner('R5.1', '2B/1B', 6, 'Şüpheli veya doğrulanmış kalıtsal kanama bozukluğunda risk saptaması için kanama değerlendirme araçları önerilir (2B); hastalar tercihen koagülopati uzmanlık merkezlerinde hematologla iş birliği içinde yönetilmelidir (1B).')}
${oner('R5.2', '2C', 6, 'Bozukluğun türüne, cerrahiye ve kanama fenotipine göre bireyselleştirilmiş preoperatif hemostatik düzeltme önerilir.')}
${oner('R5.3', '1C', 6, 'Von Willebrand hastalığı (vWD) veya hemofili A ve B’de majör kanama/cerrahide plazma türevli veya rekombinant faktör konsantreleriyle replasman önerilir; inhibitörlü hemofilide rFVIIa veya aktive PCC’ler düşünülür (2C).')}
${oner('R5.4', '1C', 6, 'Kalıtsal trombosit bozukluklarında rutin perioperatif trombosit transfüzyonuna karşı çıkılır.')}
${oner('R5.5', '2C/2B', 6, 'vWD veya hafif hemofili A’da minör kanama/cerrahide test dozundan sonra kontrendikasyon yoksa birinci basamakta desmopressin (2C); hemofili/vWD’de ek antifibrinolitik (2B) ve minör mukozal/diş girişimleriyle trombosit kusurlarında antifibrinolitik monoterapi (2C) önerilir.')}
${oner('R5.6', '2C', 6, 'Cerrahi geçiren Glanzmann trombastenisinde ve kalıtsal faktör VII eksikliğine bağlı perioperatif kanamada rFVIIa önerilir.')}
</ul>

<h3>R6 · Kritik hastalık, COVID-19 koagülopatisi ve iyileşme dönemi</h3>
<ul class="lt06-liste">
${oner('R6.1', '1C', 6, 'COVID-19 koagülopatisi olan hastalarda majör elektif cerrahiye karşı öneride bulunulur.')}
${oner('R6.2', '2C', '6–7', 'COVID-19 koagülopatili hastada (yarı) acil cerrahide profilaktik traneksamik asitten (TXA) kaçınılmalı; kazanılmış koagülopatik kanamada VHA eşliğinde aşırı düzeltmeden kaçınarak hedefe yönelik prokoagülan tedavi uygulanmalıdır.')}
${oner('R6.3', '2C', 7, 'COVID-19 yoğun bakımda standart antikoagülan LMWH’nin perioperatif izlemi önerilir; klinik kanamada anti-Xa aktivitesi &gt;0,3 IU/mL ise protaminle geri çevirme düşünülebilir.')}
${oner('R6.4', '2C/1C', 7, 'COVID-19’da da kısıtlayıcı RBC stratejisi izlenir (2C); semptomsuz iyileşenlerde genel ilkeler geçerlidir (2C); postoperatif tromboprofilaksi en erken sürede verilir (1C).')}
${oner('R6.5', '1C/2C', '7, 11', 'Kritik hastalıkta kısıtlayıcı RBC, plazma ve trombosit stratejisi önerilir (1C); süren kanamada laboratuvar + VHA’lı hedefe yönelik algoritma uygulanır (2C), yanıtsız kanama veya yara iyileşme kusurunda FXIII izlenip eksiklik düzeltilir (2C; %60 eşiği Delphi’de kaldırılmıştır), fibrinolitik kapanmada TXA kısıtlı verilir (2C) ve tromboemboli riski ağır basınca tromboprofilaksi hemen başlanır (1C).')}
</ul>
</section>

<section class="wrap blk ders-sec" id="lt06-kalp-ort"><h2>R7–R8 · Kardiyovasküler ve ortopedik cerrahi</h2>
<ul>
<li>Majör kalp cerrahisinde hastanın kendi eritrositlerinin geri kazanılması önerilir (1B). [[L04 s. 7]]</li>
<li>Anlamlı kanama riski taşıyan majör ortopedik cerrahide profilaktik traneksamik asit önerilir (1A). [[L04 s. 7]]</li>
</ul>
${sekil('kalp_ort', 'Trokanterik kırıkta çivi ve kırık hattı', 'Önden kesit, proksimal intramedüller çivinin kırık hattıyla ilişkisini gösterir. [[L04 s. 7]]')}

<h3>R7 · Kardiyovasküler cerrahi</h3>
<ul class="lt06-liste">
${oner('R7.1', 'B', 7, 'Cerrahi öncesi aspirini kesmek koroner tromboz riskini artırabilirken devam etmek kanama riskini artırır; benzer biçimde P2Y12 kesilmesi tromboz riskini artırırken klopidogrele devam etmek kanamayı artırır.')}
${oner('R7.2', '2B/B', 7, 'Acil olmayan kalp cerrahisinde DAPT alanlarda tikagrelor/klopidogrel kesiminden sonra ≥5 gün ve prasugrelden sonra 7 gün erteleme (2B); son zamanlarda P2Y12 almış hastalarda zamanlama için trombosit işlev testi (B) düşünülebilir.')}
${oner('R7.3', '1A/2B', 7, 'Oral antiplateletlerin LMWH ile köprülenmesi önerilmez (1A); yüksek iskemik riskte GPIIbIIIa veya kangrelor ile P2Y12 köprülemesi düşünülebilir (2B). Erken postoperatif dönemde aspirin/P2Y12 başlanması kanama riskini artırmadan uygulanabilir (2C).')}
${oner('R7.4', '1B/2C', 7, 'Kardiyopulmoner baypas (KPB) öncesi postoperatif kan kaybı ve transfüzyonu azaltmak için düşük dozlarda IV profilaktik TXA (yoksa ε-aminokaproik asit) önerilir (1B); sistemik TXA kontrendikeyse (ör. dirençli nöbet) topikal TXA önerilir (2C).')}
${oner('R7.5', '2B', 7, 'KPB’den ayrılırken protamin/heparin doz oranının 1’in üzerine çıkmasını önlemek için heparin izlemi önerilir.')}
${oner('R7.6', '1B', 7, 'Kanamaya hipofibrinojenemi (VHA’da işlevsel fibrinojen eksikliği veya plazma Clauss fibrinojeni ≤1,5 g/L) eşlik ediyorsa fibrinojen konsantresi veya kriyopresipitat önerilir; faktör eksikliği bulgularında (VHA veya yüksek PT oranı) TDP yerine PCC önerilir.')}
${oner('R7.7', '2B', 7, 'Konvansiyonel hemostatik tedaviye dirençli kanamalarda tromboz riski tartılarak rFVIIa düşünülebilir.')}
${oner('R7.8', '1B/2C', 7, 'Kalp cerrahisi koagülopatisinde klinisyen takdirine göre karar vermek yerine ön tanımlı müdahale tetikli standart hemostatik algoritmalar (1B) ve konvansiyonel testlere kıyasla POC hemostatik testler (2C) önerilir.')}
${oner('R7.9', '2C/1B', '7, 11', 'Tikagrelor veya rivaroksaban altında acil kalp/aort cerrahisi geçiren KPB hastalarında adjuvan hemoadsorpsiyon düşünülebilir (2C · ECMO sitokin hemoadsorpsiyonu cümlesi Delphi’de silinmiştir). Normal/yüksek başlangıç Hb’de akut normovolemik hemodilüsyon (2C) ve majör kalp cerrahisinde cell salvage (1B) önerilir; KPB’de rutin intraoperatif trombosit-zengin plazmafereze karşı çıkılır (1B).')}
</ul>

<h3>R8 · Ortopedik cerrahi</h3>
<ul class="lt06-liste">
${oner('R8.1', '1A/1B', 7, 'Anlamlı kanama riski olan majör ortopedik cerrahide güvenli olarak profilaktik TXA önerilir (1A); oral, IV ve/veya topikal verilebilir ve sistemik+topikal kombinasyon kan kaybını daha da azaltır (1B); yoksa ε-aminokaproik asit alternatifidir (2B).')}
${oner('R8.2', 'C', 7, 'Primer diz artroplastisinde turnike küresel kanama ve transfüzyonu azaltmayabilir; diz/kalça/omurga cerrahisinde dren kullanımı ve total kalça artroplastisinde cerrahi yaklaşım türü kan kaybını azaltmayabilir.')}
${oner('R8.3', '1B/B', 7, 'Küresel komplikasyonları önlemek için kalça kırığı ≤48 saat içinde tedavi edilmelidir (1B); trokanterik femur kırığında proksimal endomedüller çivileme kan kaybını azaltabilir (1B). Allojenik kan transfüzyonu artmış cerrahi alan enfeksiyonlarıyla ilişkilidir (B).')}
${oner('R8.4', '2C/2B', 7, 'Kalça kırığında kısıtlayıcı transfüzyon eşikleri (2C), hedefe yönelik koagülasyon algoritması içinde süren kanamada FXIII izlemi ve düzeltilmesi (2C) ile yüksek kanama riskli majör ortopedide intra/postoperatif cell salvage (2B) önerilir.')}
</ul>
</section>

<section class="wrap blk ders-sec" id="lt06-visseral-gis"><h2>R9–R11 · Visseral, transplant, akut üst GİS ve jinekolojik cerrahi</h2>
<ul>
<li>Karaciğer rezeksiyonunda kanamayı azaltmak için düşük santral venöz basınç ve kısıtlı sıvı uygulaması önerilir (1A). [[L04 s. 7]]</li>
<li>Gastrointestinal kanamanın tedavisinde sistemik traneksamik asit önerilmez (1B). [[L04 s. 8]]</li>
</ul>
${sekil('visseral_gis', 'Endoskopide özofagus varisi ve ligasyon bandı', 'Bant varisin tabanını çevreler. Akut varis kanamasında ilk tedaviye yanıt alınamazsa kurtarma amaçlı şant düşünülebilir (2C). [[L04 s. 8]]')}

<h3>R9 · Visseral ve transplant cerrahisi</h3>
<ul class="lt06-liste">
${oner('R9.1', '1A/2C/2B', '7–8', 'Karaciğer rezeksiyonunda kanamayı azaltmak için düşük santral venöz basınç (CVP) ve kısıtlayıcı sıvı yönetimi önerilir (1A); seçilmiş olgularda hipovolemik flebotomi veya infrahepatik VCI klempajı (2C), düşük tidal hacimli ve PEEP’siz düşük hava yolu basınçlı ventilasyon (2B) ve topikal hemostatik ajanlar (2C) önerilir; yüksek atım hacmi değişkenliği (%10–20 · 2B) ve terlipresin infüzyonu (2B) düşünülebilir. Preoperatif aspirin monoterapisine devam (2C), kolanjiyokarsinom/kronik karaciğerde hiperkoagülabilite için VHA (2C) ve sirotik rezeksiyonda TXA (2C) düşünülebilir.')}
${oner('R9.2', '1C', 8, 'Ortotopik karaciğer naklinde (OLT) yüksek kan kaybı ve transfüzyon sağkalımı azaltır (C); diseksiyon ve rezeksiyonda portal basıncı düşürme stratejisi ve VHA rehberli transfüzyon önerilir (1C). Konvansiyonel testler kanamayı öngörmez ve hiperkoagülabiliteyi dışlamaz; preoperatif VHA kaybı öngörebilir (C).')}
${oner('R9.3', '1C/2C', 8, 'OLT sırasında ve postoperatif dönemde fibrinojen replasmanı ve faktör yönetiminde VHA kılavuzluğu önerilir (1C/2C); fibrinojen konsantresi yalnız belgelenmiş hipofibrinojenemide kullanılmalı, nakil öncesi pre-emptif fibrinojene karşı çıkılmalıdır (1C).')}
${oner('R9.4', '1C/2C', 8, 'OLT’de rutin profilaksi için değil fibrinoliz tedavisi için TXA (1C; marjinal/DCD greftlerde fibrinoliz riski artar), düşük doz VHA eşlikli PCC (2C), kontrolsüz kanamada yalnız kurtarma olarak rFVIIa (1C) ve HCC hastaları dahil lökodeplesyon filtreli cell salvage/ototransfüzyon (2C) önerilir.')}
${oner('R9.5', '2B/1C/2C', 8, 'Perkütan nefrolitotomi ve prostat cerrahisinde TXA önerilir (2B); prostatta profilaktik fibrinojene karşı çıkılır (1C). Pankreatektomi sonrası geç kanamada BT/anjiyografi ve primer endovasküler tedavi önerilir (2C); HPB cerrahisinde kronik antitrombotik ve kimyasal profilaksi kanamayı artırmaz görünür (C). Kanser cerrahisinde tümör yakını aspirasyondan kaçınıp lökodeplesyon filtresi kullanılırsa cell salvage kontrendike değildir (2C).')}
</ul>

<h3>R10–R11 · Akut üst GİS kanaması ve jinekolojik cerrahi</h3>
<ul class="lt06-liste">
${oner('R10.1', '1C/1B', 8, 'Yüksek riskli özofagus varisinde primer profilaksi için beta-bloker, bant ligasyonu, skleroterapi veya beta-bloker+nitrat (1C); sekonder profilakside beta-bloker+bant ligasyonu (1C) önerilir. Akut varis kanamasında multidisipliner ekip ve multimodal protokol (1C) ile somatostatin/terlipresin/oktreotid eşliğinde erken girişimsel endoskopi (1B) uygulanır; başarısızlıkta kurtarma amaçlı TIPS veya cerrahi şant ya da seçilmiş yüksek riskli olguda endoskopiden sonraki 72 saat içinde erken TIPS düşünülür (2C).')}
${oner('R10.2', '1B/1C', 8, 'Sirotik varis kanamasında TDP kullanımı artmış mortalite ve kanama kontrolsüzlüğüyle ilişkilidir (C); hemodinamik olarak stabil üst GİS kanamasında Hb 7–8 g/dL hedefiyle kısıtlayıcı transfüzyon (1B) ve GİS kanamasında sistemik TXA’ya güçlü karşı öneri (1B) verilir. Varis dışı peptik ülser kanamasında endoskopi+yüksek doz PPI (1C), başarısızlıkta anjiyografik embolizasyon/cerrahi (2C) uygulanır.')}
${oner('R11.1', '2B/1C', 8, 'Jinekolojik kanserde normovolemik hemodilüsyon (2B) ve jinekolojik cerrahide cell salvage (B) allojenik transfüzyonu azaltabilir. Kemoterapi alan anemik jinekolojik kanserde (1C) ve menorajide (2B) preoperatif IV demir, DEA’da EPO+demir kombinasyonu (1C) ve miyomektomide preoperatif misoprostol (1C) önerilir.')}
${oner('R11.2', '1C/C', 8, 'Tüm jinekolojik kanser cerrahilerinde, her yoldan miyomektomide ve histerektomide TXA önerilir (1C; tek 1000 mg IV, 10–15 mg/kg veya topikal · 1C); histeroskopi ve ektopik gebelikte rutin önerilmez (C).')}
</ul>
</section>

<section class="wrap blk ders-sec" id="lt06-obst-masif"><h2>R12–R16 · Obstetrik, nöroşirürji, pediatri, hacim ve postoperatif anemi</h2>
<ul>
<li>Postpartum kanamada 1 g IV traneksamik asit mümkün olan en erken zamanda, ilk 3 saat içinde verilir (1B). [[L04 s. 9]]</li>
<li>Aktif kanamada hemoglobin hedefi 7–9 g/dL’dir (1B). [[L04 s. 9]]</li>
</ul>
${sekil('obst_masif', 'Devam eden postpartum kanamada fibrinojen kararı', 'Kanayan hastada fibrinojenin 2 g/L altında olması ağır postpartum kanama riskine işaret edebilir (1C). [[L04 s. 9]]')}

<h3>R12 · Obstetrik cerrahi ve postpartum kanama (PPH)</h3>
<ul class="lt06-liste">
${oner('R12.1', '1C/1B/2C', 9, 'PPH multidisipliner ekipçe (1C) ve uterotonikler, cerrahi/endovasküler girişimler ile prokoagülanları içeren kademeli bir protokolle (1B) yönetilmelidir; risk farkındalığı ve erken tanı esastır (C). Bilinen plasenta akreta spektrumunda (PAS) multidisipliner bakım (2C) ve obstetrik PBM (2B) önerilir.')}
${oner('R12.2', '1B/2B', 9, 'Hemodinamik stabil anemik hastalarda 2 yerine tek ünite RBC stratejisi (1B) ve yüksek kanama riskli sezaryende Rh izoimmünizasyon önlemleriyle cell salvage (C/2B) önerilir. Postpartum IV demir oral demire göre daha hızlı iyileşme ve daha az GİS yan etkisi sağlar (1B) ve yorgunluk/depresyon puanını iyileştirir (B).')}
${oner('R12.3', '1C/1B', 9, 'Kanayan gebede fibrinojen düzeyi &lt;2 g/L ve dinamik trombosit düşüşü veya &lt;150 × 10⁹/L ağır PPH riskini gösterebilir (1C/C), doğum başında PT/aPTT ise öngörücü değildir (C); koagülopati riski yalnız tahminî kan kaybıyla değil obstetrik durumla değerlendirilir (1C) ve yüksek hacimli kristalloid/kolloid koagülopatiyi artırır (C). VHA obstetrik koagülopatiyi saptar ve kan ürünü gereksinimini azaltır (B/2C); pre-emptif fibrinojene karşı çıkılır, hipofibrinojenemili süren PPH’da replasman yapılır, ancak fibrinojen &gt;2 g/L veya FIBTEM A5 &gt;12 mm ise verilmesi endike değildir (1B).')}
${oner('R12.4', '1B/2B/2C', 9, 'PPH’da 3 saat içinde mümkün olan en kısa sürede 1 g IV TXA önerilir ve kanama sürerse tekrarlanabilir (1B); yüksek riskli sezaryen/vajinal doğum ve antepartum kanamada önceden TXA düşünülebilir (2B). Yaşamı tehdit eden ve standart/cerrahi/radyolojik tedaviyle durmayan PPH’da rFVIIa düşünülebilir (2C), ancak fatal tromboz riski nedeniyle profilaktik/genel kullanımına karşı çıkılır (1C).')}
</ul>

<h3>R13–R14 · Nöroşirürji ve pediatrik cerrahi</h3>
<ul class="lt06-liste">
${oner('R13.1', '1B/2C', 9, 'VKA’ya bağlı travma dışı intrakraniyal kanamayı (n-İKB) geri çevirmede PCC önerilir (1B) ve plazma transfüzyonuna karşı çıkılır (1B). İntrakraniyal cerrahi düşük doz aspirin altında güvenle yapılabilir (2C); antiplatelet ilişkili n-İKB’de trombosit veya desmopressin önerilir (2C). Elektif intrakraniyal ve omurga cerrahisinde indüksiyondan cerrahi sonuna dek bolus ± infüzyon IV profilaktik TXA önerilir (1B).')}
${oner('R14.1', '2C/1C/1B/2B', 9, 'Kardiyak ve kalp dışı cerrahi geçiren yenidoğan ve çocuklarda VHA rehberliği önerilir (2C); RBC kararı yalnız laboratuvara değil klinik duruma ve yarar–zarara dayanmalıdır (1C). Çocuk hemodinamik stabil ve Hb ≥7 g/dL ise transfüzyona karşı çıkılır (1B); hipofibrinojenemili kanayan çocukta fibrinojen konsantresi (2B), yüksek kanama riskli kalp dışı cerrahide profilaktik antifibrinolitik (1C) önerilir.')}
</ul>

<h3>R15–R16 · İntraoperatif transfüzyon eşikleri, hacim ve postoperatif anemi</h3>
<ul class="lt06-liste">
${oner('R15.1', '1B/1C/2C', 9, 'Aktif kanamada hedef Hb 7–9 g/dL’dir (1B); SVK varsa ScvO₂ veya AVDO₂ farkı (1C), hematokrit/Hb + laktat + baz açığı (1C) ve kalp debisi, SVV/PPV ile CO₂ açığı (1C) izlenmelidir. Ekstraselüler sıvı kaybı protokolle izotonik kristalloidlerle yerine konur (1B); izoonkotik kolloidler stabilizasyonu daha az hacim ve ödemle sağlasa da ağır kanamada fibrin polimerizasyonu ve trombosit kümeleşmesini bozabilir (C), kristalloid ve taşıyıcı olarak dengeli solüsyonlar önerilir (2C).')}
${oner('R16.1', '2C/1C/1A', '9–10', 'Kontrolsüz masif elektif cerrahi kanamanın erken evresinde yüksek plazma:RBC oranıyla (1:1) masif transfüzyon (6–10 ünite · 2C) ve mümkün olan en kısa sürede hedefe yönelik stratejiye geçiş (1C) önerilir. Yüksek riskli cerrahide ve gizli kanama kuşkusu varsa ameliyat öncesi, sırası, sonrası ve ilk postop günlerde Hb izlenmeli (1A/1C), çocuklarda kan alımını azaltmak için sürekli noninvaziv Hb düşünülebilir (2C).')}
${oner('R16.2', '2C/1B/1C', 10, 'Postoperatif anemide Hb ≥10 g/dL iken ferritin &lt;100 µg/L veya ferritin &lt;300 µg/L + transferrin satürasyonu &lt;%20 ise ağırlığa göre IV demir önerilir (2C). Hb &lt;10 g/dL ise zamanında IV demir (1B) ± ESA (2C) verilir; Hb &lt;6–8 g/dL veya fizyolojik iskemi eşiklerinin altındaysa tek ünite RBC önerilir (1C). Postoperatif IV demir orala tercih edilir (1B); izomaltozid ve karboksimaltoz gibi yüksek tek doz formülasyonları sükrozdan etkili olabilir (B).')}
</ul>

<aside class="note"><h3>Kitaptan farkı</h3><ul>
<li><a href="#/dersler/klinik/25b">Klinik 25b · Kan grupları ve kan bileşenleri</a> dersinde travma resüsitasyonundaki 1:1:1 yaklaşımı ve plazmanın faktör replasmanındaki yeri anlatılırken, ESAIC 2023 travma dışı cerrahide kanayan VKA veya kardiyak hastalarda TDP yerine PCC’yi (1B) öne çıkarır ve işlem öncesi hafif–orta yüksek INR ya da hacim replasmanı için plazmaya karşı çıkar. [[L04 s. 6–7, 10]]</li>
<li><a href="#/dersler/klinik/25c">Klinik 25c · Masif transfüzyon ve kan koruma</a> dersinde travma kaynaklı eşzamanlı ürün yaklaşımı ve viskoelastik analizin yararı anlatılırken, kılavuz travma dışı elektif cerrahi kanamada erken evrede 6–10 Ü, 1:1 plazma:RBC ile başlayıp mümkün olan en kısa sürede hedefe yönelik stratejiye geçmeyi (2C/1C) ve kanser cerrahisinde lökodeplesyon filtresiyle cell salvage’ı (2C) netleştirir. [[L04 s. 8–10]]</li>
<li><a href="#/dersler/klinik/18d">Klinik 18d · Postpartum kanama ve dekolman</a> dersinde abrupsiyoda fibrinojenin &lt;150 mg/dL’ye düşmesi DİK göstergesi olarak anlatılırken, ESAIC 2023 kanayan gebede &lt;2 g/L düzeyini ağır PPH riski göstergesi sayar (1C), FIBTEM A5 &gt;12 mm veya &gt;2 g/L iken fibrinojeni reddeder (1B) ve PPH’da mümkün olan en kısa sürede, 3 saat içinde 1 g IV TXA önerir (1B). [[L04 s. 9]]</li>
</ul></aside>
</section>

<section class="wrap blk ders-sec" id="lt06-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<p>Her önermeyi ESAIC 2023 ağır perioperatif kanama kılavuzunun öneri sınıfına ve sayısal eşiklerine göre değerlendirin.</p>
<div data-viz="mtf" data-q="lt06-1"></div>
<div data-viz="mtf" data-q="lt06-2"></div>
<div data-viz="mtf" data-q="lt06-3"></div>
</section>

<section class="wrap blk ders-sec" id="lt06-p2"><h2>Part II · SOE 3 · Kronik antitrombotik kullanan veya PPH gelişen hastada hedefe yönelik hemostaz</h2>
<div class="card soe-soru"><b>Vaka açılışı</b><p>Orta–yüksek kanama riskli acil karın cerrahisine alınan, VKA kullanan ve yüksek trombotik risk taşımayan 68 yaşındaki hastada INR 4,0 ölçülüyor; ikinci vaka olarak sezaryen sonrası ağır postpartum kanama geliştiren bir gebede tahminî kayıp 1600 mL ve plazma fibrinojeni 1,6 g/L ölçülüyor. [[L04 s. 6, 9]] Her iki hastada sırasıyla hangi antikoagülan geri çevirme, TXA ve faktör stratejilerini uygularsınız?</p></div>
<h3>Cevap iskeleti</h3>
<ol class="iskelet">
<li>Acil VKA hastasında plazma yerine dört faktörlü PCC (INR 4’te başlangıç 25 IU FIX/kg; aktif kanamada 25–50 IU/kg) ve 5–10 mg IV K vitamini uygular, rutin LMWH köprülemesi yapmam. [[L04 s. 6]]</li>
<li>Hasta apiksaban veya rivaroksaban kullansaydı ve elektif orta–yüksek riskli cerrahi planlansaydı KrKl &gt;30 mL/dk koşuluyla son dozdan itibaren 3 gün (köprülemesiz) bekler, anti-Xa kanamasında andexanet yerine ilk PCC (25 IU/kg) düşünürdüm. [[L04 s. 6]]</li>
<li>Sezaryen PPH olgusunda kademeli protokole ek olarak kanama başlangıcından itibaren 3 saat içinde 1 g IV TXA veririm (sürerse tekrarlanabilir). [[L04 s. 9]]</li>
<li>Fibrinojen &lt;2 g/L olduğundan pre-emptif değil belgelenmiş hipofibrinojenemi için fibrinojen replasmanı yapar; yüksek hacimli kristalloidden kaçınıp VHA (FIBTEM A5 ≤12 mm) eşliğinde yönetir ve tek ünite RBC ile IV demir planlarım. [[L04 s. 9]]</li>
<li>İntraoperatif aktif kanamada genel hedefi Hb 7–9 g/dL, kalsiyumu &gt;0,9 mmol/L ve normotermiyi koruyarak sürdürürüm. [[L04 s. 9–10]]</li>
</ol>
<div class="note"><b>Çizin/Anlatın.</b> Sol kolda VKA acil çevirme (4F-PCC + IV K vitamini) ile DOAC kesme/çevirme sürelerini (Xa 3 gün; dabigatran 3 vs 5 gün), sağ kolda PPH TXA (≤3 sa 1 g IV) ve fibrinojen (&lt;2 g/L / FIBTEM A5 ≤12 mm) eşiğini karşılaştırın. [[L04 s. 6, 9]]</div>
<h3>Olası ek sorular</h3>
<ul><li>Akut üst GİS kanamasında neden obstetrik veya ortopedik cerrahideki gibi sistemik TXA verilmez? [[L04 s. 8]]</li><li>Sirozlu bir hastada işlem öncesi hafif uzamış INR ve orta trombositopeni varsa TDP transfüzyonu gerekir mi? [[L04 s. 6, 10]]</li><li>Postoperatif Hb 10,5 g/dL ancak ferritin 75 µg/L ölçülen hastaya ne önerirsiniz? [[L04 s. 10]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="lt06-ozet"><h2>Aklında kalacak öneriler</h2>
<ul class="ozet">
<li>Kanser dışı majör elektif cerrahide preoperatif anemi düzelene kadar ertelenir (1A) ve oral yerine ağırlığa göre IV demir tercih edilir (1A/1C). [[L04 s. 5]]</li>
<li>Düşük–yüksek trombotik riskte VKA ve DOAC’lar rutin köprülenmez; acil VKA kanamasında TDP yerine 4F-PCC + IV K vitamini verilir (1B). [[L04 s. 6]]</li>
<li>Kardiyak cerrahide KPB öncesi düşük doz TXA, Clauss ≤1,5 g/L fibrinojen ve TDP yerine PCC (1B); PPH’da ≤3 saatte 1 g IV TXA ve &lt;2 g/L (FIBTEM A5 ≤12 mm) eşiği uygulanır (1B). [[L04 s. 7, 9]]</li>
<li>Akut üst GİS kanamasında sistemik TXA’ya güçlü karşı öneri (1B), sirozda VHA rehberliği (1C) ve çocukta stabil Hb ≥7 g/dL iken transfüzyona karşı öneri (1B) vardır. [[L04 s. 6, 8–9]]</li>
<li>Aktif kanamada hedef Hb 7–9 g/dL (1B), masif kanamada 6–10 Ü (1:1) sonrası mümkün olan en kısa sürede hedefe yönelik transfüzyon stratejisine geçiş (1C) ve postoperatif Hb &lt;10 g/dL’de IV demir (1B) önerilir. [[L04 s. 9–10]]</li>
</ul>
<div data-viz="tamam" data-modul="literatur" data-bolum="06"></div>
<nav class="ders-gec"><a href="#/dersler/literatur/05">← ESAIC 2024: elektif kalp dışı cerrahi öncesi erişkin değerlendirmesi</a><a href="#/dersler/literatur/07">Sonraki: ESAIC/ESRA 2022: antitrombotik ilaç kullananda rejyonal anestezi →</a></nav>
</section>`
  };

  function soru(no, kok, sayfa, satirlar) {
    return {
      no, kok, kagit, kaynak: ref(sayfa),
      onermeler: satirlar.map(([t, d, n, s]) => ({ t, d, n: n + ' ' + ref(s) }))
    };
  }

  VERI.sorular['lt06-1'] = soru(1, 'Preoperatif anemi ve antitrombotik yönetimi', '5–6', [
    ['Kanser cerrahisi planlanan preoperatif anemili hastada cerrahi mutlaka anemi düzeltilene kadar ertelenmelidir.', false, '1A düzeyindeki erteleme önerisi kanser dışı elektif majör cerrahi hastaları içindir.', 5],
    ['Orta–yüksek kanama riskli cerrahi öncesinde kreatinin klirensi >30 mL/dk olan hastada apiksabanın son dozu ile girişim arasında 3 gün bırakılır ve köprüleme yapılmaz.', true, 'Rivaroksaban, apiksaban ve edoksaban için KrKl >30 mL/dk iken 3 gün ve köprülemesiz bekleme önerilir.', 6],
    ['Acil cerrahiye alınan VKA’lı hastada INR 4 iken geri çevirme için öncelikle 4 faktörlü PCC yerine taze donmuş plazma verilmelidir.', false, 'R2 acil geri çevirmede plazma yerine 4 faktörlü PCC (başlangıç 25 IU FIX/kg) önerir.', 6],
    ['İlaç salınımlı stent yerleştirildikten sonra kabul edilemez kanama riski yoksa aspirine 3–12 ay devam edilmelidir.', true, 'R2 çıplak metal stentte en az 4 hafta, ilaç salınımlı stentte 3–12 ay aspirin devamı (1A) önerir.', 5],
    ['Son 12 saat içinde tikagrelor almış hastadaki kanamada trombosit transfüzyonu mutlaka etkilidir.', false, 'Son 12 saat içinde alınan tikagrelorda trombosit transfüzyonu etkisiz kalabilir.', 5]
  ]);

  VERI.sorular['lt06-2'] = soru(2, 'Komorbiditeler, kardiyak ve visseral cerrahi', '6–8', [
    ['İnvaziv işlem öncesi sirotik hastalarda VHA rehberliği allojenik kan ürünü transfüzyonunu azaltmak için önerilir.', true, 'R3 sirotik hastalarda işlem öncesi VHA rehberliğini 1C düzeyinde önerir.', 6],
    ['Akut karaciğer yetmezliğinde orta düzeyde yüksek INR, intrakraniyal basınç monitörü takılmasa da işlemden önce düzeltilmelidir.', false, 'Yüksek INR kanama riskini öngörmez ve yalnızca ICP monitörü yerleşimi hariç düzeltilmemelidir.', 6],
    ['Kardiyopulmoner baypas öncesi düşük doz profilaktik traneksamik asit önerilir.', true, 'R7 KPB öncesi düşük doz IV TXA (yoksa EACA) verilmesini 1B düzeyinde önerir.', 7],
    ['Kardiyovasküler cerrahide faktör eksikliğine bağlı kanamada taze donmuş plazma PCC’ye tercih edilir.', false, 'R7 faktör eksikliğinde mümkünse TDP yerine PCC verilmesini (1B) önerir.', 7],
    ['Akut üst GİS kanamasının tedavisinde sistemik traneksamik asit kullanımına güçlü biçimde karşı çıkılır.', true, 'R10 GİS kanamasında sistemik TXA kullanımına 1B düzeyinde karşı çıkar.', 8]
  ]);

  VERI.sorular['lt06-3'] = soru(3, 'Obstetrik kanama, pediatri ve transfüzyon eşikleri', '9–10', [
    ['Postpartum kanamada plazma fibrinojeni 2 g/L’nin veya FIBTEM A5 12 mm’nin üzerinde olsa da profilaktik fibrinojen verilmelidir.', false, 'Fibrinojen >2 g/L veya FIBTEM A5 >12 mm iken ve pre-emptif olarak fibrinojen replasmanı endike değildir.', 9],
    ['Postpartum kanamada traneksamik asit 1 g IV dozunda mümkün olan en kısa sürede ve 3 saat içinde uygulanmalıdır.', true, 'R12 PPH’da mümkün olan en kısa sürede, 3 saat içinde 1 g IV TXA verilmesini ve sürerse tekrarını 1B ile önerir.', 9],
    ['Aktif perioperatif kanama sırasında hedeflenen hemoglobin derişimi 7–9 g/dL’dir.', true, 'R15 aktif kanamada 7–9 g/dL hemoglobin hedefini 1B düzeyinde önerir.', 9],
    ['Kardiyak ve kalp dışı cerrahi geçiren hemodinamik stabil bir çocukta hemoglobin 7 g/dL ise eritrosit transfüzyonu yapılmalıdır.', false, 'R14 hemodinamik stabil ve Hb ≥7 g/dL olan çocukta transfüzyona 1B düzeyinde karşı çıkar.', 9],
    ['Postoperatif hemoglobin 10 g/dL’nin altında olan hastalarda kontrendikasyon yoksa zamanında intravenöz demir verilmelidir.', true, 'R16 Hb <10 g/dL postoperatif anemide orala kıyasla zamanında IV demir verilmesini 1B önerir.', 10]
  ]);
})();
