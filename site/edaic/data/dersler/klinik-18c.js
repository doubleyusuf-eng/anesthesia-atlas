(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/18c'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 18 · Ders 18c',
    baslik: 'Sezaryen anestezisi: rejyonal, genel ve acil sezaryen',
    lede: 'Sezaryen endikasyonları, rejyonal–genel anestezi seçimi, sol uterin yer değiştirme, T4 nöroaksiyel blokaj, obstetrik zor hava yolu algoritması ve acil sezaryen yönetimi.',
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-endikasyon">Endikasyon ve seçim</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-rejyonal">Rejyonal anestezi (T4)</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-genel">Genel anestezi ve hava yolu</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-uygulama">10 adımlık GA tekniği</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-acil">Acil sezaryen</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-p1">Part I</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-p2">Part II</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-ozet">Özet</a>
</nav>

<section class="wrap blk ders-sec" id="kl18c-endikasyon">
  <h2>Sezaryen endikasyonları ve anestezi yönteminin seçimi</h2>
  <p class="intro">Sezaryende anestezi seçimi cerrahinin aciliyetine, endikasyona, hasta ile obstetrisyenin tercihine ve anesteziyolog deneyimine bağlıdır; elektif olgularda rejyonal teknikler genel anesteziye belirgin üstünlük taşır.</p>

  <p>Başlıca sezaryen endikasyonları Tablo 41–4'te toplanır; aynı ülkede bile kurumlar arasında sezaryen oranları iki kata kadar değişebilir ve Amerika Birleşik Devletleri'nde bu oran hastaneye göre <code>%15–%35</code> aralığındadır, bazı ülkelerde ise çok daha yüksektir [[K7 s. 1624–1625]]. Elektif sezaryenlerin çoğu spinal anestezi altında yapılır çünkü genel anestezi daha yüksek maternal morbidite ve mortalite riskiyle, indüksiyon sırasında daha belirgin hemodinamik dalgalanmayla ve derlenme döneminde ek analjezi gereksinimiyle ilişkilidir [[K7 s. 1624]]. Genel anestezi ayrıca çok hızlı ve güvenilir bir başlangıçla hava yolu ve ventilasyon üzerinde tam kontrol sunmasına karşın, indüksiyon ve entübasyona verilen fizyolojik yanıt eşlik eden hipertansif gebelik bozukluklarında özellikle kaygı vericidir [[K7 s. 1626]].</p>

  <p>Genel anesteziye bağlı ölümler çoğunlukla entübe edememe, ventile edememe ve aspirasyon pnömoniti gibi hava yolu sorunlarından kaynaklanır [[K7 s. 1624]]. Ancak genel anestezinin daha yüksek risk taşıdığını bildiren çalışmaların çoğu videolaringoskopi ve diğer ileri hava yolu tekniklerinin yaygınlaşmasından önce yapılmıştır [[K7 s. 1624]]. Rejyonal anestezi kaynaklı ölümler ise genellikle bloğun aşırı dermatomal yayılımı veya lokal anestezik toksisitesiyle ilişkilidir [[K7 s. 1624]].</p>

  <table class="tablo kl18c-tablo">
    <thead>
      <tr>
        <th>Ana grup (Tablo 41–4)</th>
        <th>Alt nedenler</th>
        <th>Anestezik çıkarım</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Eylemin anne/fetüs için güvensiz olması</td>
        <td>Uterus rüptürü riski (önceki klasik sezaryen, geniş miyomektomi/rekonstrüksiyon) ve kanama riski (santral/parsiyel previa, abrupsiyo, önceki vajinal rekonstrüksiyon) [[K7 s. 1624–1625]]</td>
        <td>Previa, abrupsiyo ve uterus rüptürü acil sezaryende masif kanama nedenleridir; ağır hipovolemi rejyonal tekniği sorunlu kılabilir [[K7 s. 1634]]</td>
      </tr>
      <tr>
        <td>Distosi</td>
        <td>Anormal fetopelvik ilişkiler, fetopelvik uyumsuzluk, transvers/oblik duruş, makat gelişi ve disfonksiyonel uterus aktivitesi [[K7 s. 1625]]</td>
        <td>ABD'de elektif sezaryenlerin çoğu spinal anestezi altında yapılır [[K7 s. 1624]]</td>
      </tr>
      <tr>
        <td>Hemen / acil doğum gerekliliği</td>
        <td>Fetal distres, fetal bradikardili umbilikal kord prolapsusu, maternal kanama, membran rüptürlü genital herpes, yaklaşan anne ölümü [[K7 s. 1625]]</td>
        <td>Hemen doğum zorunlu değilse epidural ya da spinal uygun olabilir; aciliyet obstetrisyenle netleştirilir [[K7 s. 1634–1635]]</td>
      </tr>
    </tbody>
  </table>

  <div class="card">
    <p><strong>Rejyonal tekniklerin avantajları ve kritik zaman eşikleri:</strong></p>
    <ul>
      <li><strong>Dört temel rejyonal avantaj:</strong> Yenidoğanın depresan ilaçlara daha az maruz kalması, maternal aspirasyon riskinin azalması, annenin uyanık kalarak doğuma tanıklık etmesi ve postoperatif analjezi için spinal opioid kullanılabilmesidir [[K7 s. 1625]].</li>
      <li><strong>Spinal vs sürekli epidural:</strong> Sürekli epidural duyu seviyesi üzerinde sürekli kontrol sağlar; tek enjeksiyonlu spinal ise daha hızlı ve öngörülebilir başlangıçlıdır, daha yoğun tam blok yapar ve düşük dozu sayesinde ciddi sistemik toksisite riski taşımaz [[K7 s. 1625]].</li>
      <li><strong>Evrensel hazırlık ve süre sınırları:</strong> Rejyonal blok seçilse bile her an genel anesteziye geçmeye hazır olunmalı ve öngörülen cerrahiden önceki <code>30 dakika</code> içinde partikülsüz antasit verilmelidir [[K7 s. 1625–1626]]. Genel anestezide doğum indüksiyondan sonraki <code>10 dakika</code> içinde gerçekleşirse ilaca bağlı fetal depresyon genellikle klinik açıdan önemsizdir; ancak anestezi türünden bağımsız olarak uterus insizyonundan <code>&gt;3 dakika</code> sonra doğurtulan bebeklerde Apgar skorları ve pH değerleri düşer [[K7 s. 1626]].</li>
    </ul>
  </div>

  ${sekil('kl18c_secim', 'Doğum zaman eşikleri: indüksiyon–doğum ve uterus insizyonu–doğum', [
    'Tablo 41–4 üç ana grupta toplanır: eylemin güvensiz olması, distosi ve acil doğum gerekliliği.',
    'Rejyonal teknikler aspirasyonu ve fetal ilaç maruziyetini azaltır; spinal yoğun ve hızlıdır, epidural ise titre edilebilir.',
    'Genel anestezide indüksiyon–doğum süresi ≤10 dk tutulmalıdır; uterus insizyonu–doğum >3 dk olursa tüm tekniklerde pH düşer.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18c-rejyonal">
  <h2>Sezaryende rejyonal anestezi (T4 blokajı ve sol uterin deplasman)</h2>
  <p class="intro">Sezaryende T4 dermatomuna kadar blokaj şarttır; oluşan sempatik blokaj sola uterus deplasmanı ve vazopresörle yönetilir (aortokaval bası: <a href="#/dersler/fizyoloji/82">Gebelikte maternal fizyoloji</a>).</p>

  <p>Sezaryende <code>T4</code> dâhil olmak üzere bu düzeye kadar olan tüm dermatomların anestezisi gerekir [[K7 s. 1626]]. Eşlik eden sempatik blokaj nedeniyle önceden var olan hipovolemi IV sıvılarla düzeltilmelidir; buna karşılık normovolemik gebelerde profilaktik sıvı yüklemesinin nöroaksiyel hipotansiyonu azalttığı kanıtlanmamıştır [[K7 s. 1626]]. Lokal anestezik enjeksiyonuyla eş zamanlı olarak kan basıncını başlangıcın <code>%20</code> sınırı içinde tutacak şekilde <code>fenilefrin</code> titre edilir ve yaklaşık <code>%10</code> kan basıncı düşüşü beklenir [[K7 s. 1626]].</p>

  <p>Bazı çalışmalar fenilefrinin efedrine kıyasla daha az neonatal asidoza yol açtığını düşündürmektedir; ancak kalp hızı düşük olan hipotansif gebede intravenöz <code>5–10 mg efedrin</code> verilmesi gerekebilir [[K7 s. 1626]]. Spinal enjeksiyon sonrası hasta sağ kalçası yükseltilerek sola uterus deplasmanıyla (LUD) sırtüstü yatırılır, <code>%40–50</code> ek oksijen verilir ve kan basıncı stabilize olana dek her <code>1–2 dakikada</code> bir ölçülür [[K7 s. 1626]]. Epidural blok sonrası hipotansiyon genellikle daha yavaş gelişir; hafif Trendelenburg pozisyonu <code>T4</code> düzeyine çıkmayı ve ağır hipotansiyonu önlemeyi kolaylaştırabilirse de aşırı Trendelenburg akciğer gaz değişimini bozabilir [[K7 s. 1626]].</p>

  <p>Spinal anestezide hangi ajan seçilirse seçilsin anestezinin maksimum dermatomal yayılımında belirgin bireysel değişkenlik beklenmelidir [[K7 s. 1627]]. Kalem uçlu <code>22G</code> veya daha ince iğneler (Whitacre, Sprotte, Gertie Marx) PDPH insidansını azaltır [[K7 s. 1627]]. Obez hastalarda standart <code>9 cm (3,5 inç)</code> iğne kısa kalabildiğinden <code>12–15,2 cm (4,75–6 inç)</code> uzun iğnelere (bükülmeyi önlemek için 22G Sprotte gibi daha kalın çaplılara) veya <code>25G</code> kalem uçlu iğne için <code>6,3 cm (2,5 inç) 20G Quincke</code> introdüsere gereksinim duyulabilir [[K7 s. 1627]]. Epidural anestezi veya KSE tercih edildiğinde ise cerrahi uzarsa ek doz yapılabilmesi ve postoperatif analjezi sağlanabilmesi temel üstünlüktür; KSE'de spinal iğnenin açtığı dural delikten epidural ilaç geçişi hızlanabileceğinden titrasyon dikkatle yapılmalıdır [[K7 s. 1627–1629]].</p>

  <table class="tablo kl18c-tablo">
    <thead>
      <tr>
        <th>Teknik</th>
        <th>İğne, ajan ve dozlar</th>
        <th>Klinik ayrıntılar ve yan etkiler</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Spinal anestezi</td>
        <td>Lateral dekübit veya oturur pozisyonda <code>≤22G</code> kalem uçlu (Whitacre, Sprotte, Gertie Marx); hiperbarik <code>50–60 mg lidokain</code> (cerrahi ≤45 dk) veya <code>10–15 mg bupivakain</code> (&gt;45 dk) + <code>10–25 mcg fentanil</code> veya <code>5–10 mcg sufentanil</code> + <code>0,1–0,3 mg</code> koruyucusuz morfin; intratekal fentanil/sufentanil bloğu yoğunlaştırıp uzatır, yenidoğanı olumsuz etkilemez [[K7 s. 1627]]</td>
        <td>Obezitede standart <code>9 cm (3,5 inç)</code> iğne kısa kalıp <code>12–15,2 cm</code> iğne (bükülmeyi önlemek için 22G Sprotte) veya <code>6,3 cm 20G Quincke</code> introdüser gerekebilir; morfin 24 saate dek analjezi verir ama gecikmiş solunum depresyonu açısından izlem ister [[K7 s. 1627]]</td>
      </tr>
      <tr>
        <td>Sürekli spinal anestezi</td>
        <td>Epidural girişimde istem dışı dura ponksiyonu sonrası kateter subaraknoid aralığa <code>3–5 cm</code> ilerletilir [[K7 s. 1627]]</td>
        <td>Özellikle obez hastalarda makul bir seçenektir; titre edilebilir enjeksiyon ve gerektiğinde ameliyat içi ek doz olanağı sağlar [[K7 s. 1627]]</td>
      </tr>
      <tr>
        <td>Epidural anestezi</td>
        <td>Negatif aspirasyon ve test dozu sonrası <code>15–35 mL</code> (%2 lidokain + 1:200 000 epinefrin veya %3 kloroprokain) <code>5 mL</code> artışlarla + <code>50–100 mcg fentanil</code> veya <code>10–20 mcg sufentanil</code>; hızlandırmak için <code>10 mL</code> lidokaine <code>1 mEq</code> sodyum bikarbonat (<code>%7,5–%8,4</code>) [[K7 s. 1627–1628]]</td>
        <td>Gerileyen ağrıda 5 mL ek doz verilir; doğum öncesi yamalı blokta <code>10–20 mg ketamin + 1–2 mg midazolam</code> veya <code>%30 N2O</code>, doğum sonrası aşırı sedasyonsuz IV opioid, dirençli ağrıda GA + ETT; bulantıda <code>ondansetron 4 mg IV</code> [[K7 s. 1628]]</td>
      </tr>
      <tr>
        <td>Epidural postop ve KSE</td>
        <td><code>5 mg</code> epidural morfin (<code>6–24 sa</code>) veya fentanil <code>25–75 mcg/sa</code> / sufentanil <code>5–10 mcg/sa</code> (~<code>10 mL/sa</code>) ya da <code>2 mg</code> butorfanol; KSE'de spinal + epidural kateter [[K7 s. 1628–1629]]</td>
        <td>Epidural morfin 2–5 gün sonra <code>%3,5–30</code> yineleyen herpes labialis yapabilir; butorfanol belirgin somnolans verir; KSE'de dural delik ilaç geçişini artırdığından epidural dozlar dikkatle titre edilir [[K7 s. 1628–1629]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl18c_lud', 'Sezaryende sol uterin yer değiştirme (LUD) ve aortokaval dekompresyon')}
</section>

<section class="wrap blk ders-sec" id="kl18c-genel">
  <h2>Genel anestezi, aspirasyon profilaksisi ve başarısız entübasyon</h2>
  <p class="intro">Genel anestezi kaynaklı maternal mortalitenin iki ana nedeni mide içeriği aspirasyonu ve başarısız entübasyondur; bu nedenle önceden antasit profilaksisi, doğru baş-omuz pozisyonu ve net bir başarısız hava yolu planı şarttır.</p>

  <p>Tüm sezaryen hastalarına indüksiyondan <code>30–45 dakika</code> önce partikülsüz antasit olarak <code>30 mL 0,3 M sodyum sitrat</code> verilmelidir [[K7 s. 1629]]. Morbid obezite, gastroözofageal reflü belirtileri, olası zor hava yolu veya açlık süresi tamamlanmamış acil cerrahi gibi ek aspirasyon riski taşıyanlarda indüksiyondan <code>1–2 saat</code> önce intravenöz <code>ranitidin 50 mg</code> veya <code>metoklopramid 10 mg</code> (ya da ikisi birlikte) uygulanmalıdır [[K7 s. 1629]]. Yüksek riskli elektif olgularda gece ve sabah <code>40 mg oral omeprazol</code> oldukça etkilidir [[K7 s. 1629]]. Antikolinerjikler alt özofagus sfinkter tonusunu kuramsal olarak azaltabilse de zor hava yolu öngörülenlerde hava yolu sekresyonlarını azaltmak için <code>0,1 mg glikopirolat</code> premedikasyonu düşünülmelidir [[K7 s. 1629]].</p>

  <p>Gebelerde başarısız entübasyon riskinin gebe olmayanlara göre yüksek olması hava yolu ödemine, genç yaşta tüm dişlerin tam bulunmasına ve kısa boyunlu hastalarda büyük memelerin laringoskop sapını engellemesine bağlanır [[K7 s. 1629]]. Boyun, mandibula, dişler ve orofarenks muayenesinde Mallampati sınıflaması, kısa boyun, geride mandibula, çıkıntılı üst kesici dişler ve önceki zor entübasyon öyküsü dikkatle değerlendirilmelidir [[K7 s. 1629]]. Obez gebelerde düz sırtüstü yatış başın ekstansiyonunu kısıtlayarak laringoskopiyi güçleştirir; omuzların yükseltilmesi (rampa pozisyonu) bir miktar servikal fleksiyon ve atlanto-oksipital eklemde daha uygun ekstansiyon sağlayarak endotrakeal entübasyonu kolaylaştırır [[K7 s. 1629–1630]].</p>

  <p>Zor hava yolundan kuşkulanıldığında standart hızlı seri indüksiyona alternatif olarak rejyonal anestezi ya da uyanık fiberoptik teknikler değerlendirilmelidir [[K7 s. 1630]]. K7 yazarları video destekli laringoskopinin (GlideScope veya Storz C-MAC) kurumlarında zor ve başarısız trakeal entübasyon olasılığını büyük ölçüde azalttığını vurgulamaktadır [[K7 s. 1629, 1631]]. Buna rağmen indüksiyon sonrasında gelişebilecek başarısız entübasyon için net bir kurtarma planı ameliyat öncesinden hazırlanmış olmalıdır [[K7 s. 1631–1632]].</p>

  <div class="card">
    <p><strong>Ameliyathanede hazır bulunacak zor hava yolu araçları ve başarısız entübasyon planı (Şekil 41–3):</strong></p>
    <ul>
      <li><strong>Zorunlu hava yolu donanımı:</strong> Çeşitli laringoskop bleydleri, kısa saplı laringoskop, stilesi takılı en az bir yedek <code>6 mm</code> endotrakeal tüp, Magill pensi, LMA, entübasyon LMA'sı (Fastrach), fiberoptik bronkoskop, videolaringoskop (GlideScope veya C-MAC), transtrakeal jet ventilasyon (TTJV) düzeneği ve gerekirse özofagotrakeal Combitube hemen hazır olmalıdır [[K7 s. 1629–1630]].</li>
      <li><strong>Öngörülen zor hava yolu:</strong> Standart hızlı seri indüksiyon yerine rejyonal anestezi veya uyanık fiberoptik entübasyon düşünülmelidir; videolaringoskopi zor ve başarısız entübasyon olasılığını belirgin azaltmıştır [[K7 s. 1630–1631]].</li>
      <li><strong>Başarısız entübasyon — fetal distres YOKSA:</strong> Yardım çağırılır; krikoid basıyla yüz maskesi veya LMA üzerinden oksijenasyon ve ventilasyon yeterliyse hasta uyandırılır ve uyanık entübasyon veya rejyonal anesteziye geçilir [[K7 s. 1631–1632]].</li>
      <li><strong>Başarısız entübasyon — fetal distres VARSA:</strong> Maske veya LMA (+ krikoid bası) ile ventilasyon yeterliyse doğum başlatılır; oksijen içinde güçlü volatil ajan (ventilasyonu en az baskılayabilen <code>sevofluran</code> veya halotan, mümkünse spontan solunum) sürdürülüp bebek doğunca volatil düşürülerek nitröz oksit eklenebilir ve LMA içinden entübasyon düşünülebilir [[K7 s. 1631–1632]].</li>
      <li><strong>Can't intubate, can't ventilate:</strong> Maske, krikoid basılı LMA, Combitube veya TTJV ile ventilasyon sağlanamazsa derhal cerrahi hava yolu (<code>krikotirotomi</code> veya <code>trakeostomi</code>) açılarak bebek doğurtulur [[K7 s. 1631–1632]].</li>
    </ul>
  </div>

  ${sekil('kl18c_hava', 'Obez gebede rampa (omuz yükseltme) pozisyonu', [
    'Düz sırtüstü pozisyonda baş ekstansiyonu kısıtlıdır; kısa boyunlu obez gebede laringoskopi zorlaşır.',
    'Omuz altı yükseltilince servikal fleksiyon ve atlanto-oksipital ekstansiyon sağlanır.'
  ])}

  <div class="viz"><div class="viz-head"><h3>Düz sırtüstü ve rampa pozisyonunda baş, boyun ve omuzlar</h3></div><div data-viz="kl18c_hava_res"></div><p class="viz-cap" aria-live="polite"></p></div>
  ${sekil('kl18c_alg', 'Obstetrik başarısız entübasyon algoritması', [
    'Başarısız entübasyonda krikoid basılı maske/LMA ventilasyonu yeterliyse fetal distres yokluğunda hasta uyandırılır.',
    'Fetal distres varsa sevofluran + oksijen altında ventilasyon korunarak doğum yapılır; ventilasyon yetersizse TTJV ya da cerrahi hava yolu açılır.'
  ])}

  <div class="viz"><div class="viz-head"><h3>Obstetrik zor hava yolu arabasındaki araçlar</h3></div><div data-viz="kl18c_alg_res"></div><p class="viz-cap" aria-live="polite"></p></div></section>

<section class="wrap blk ders-sec" id="kl18c-uygulama">
  <h2>Sezaryende önerilen 10 adımlık genel anestezi tekniği</h2>
  <p class="intro">Genel anestezi uygulanan sezaryende hızlı seri indüksiyon, kontrollü ventilasyon, doğum sonrası düşük doz volatil idamesi ve uterotonik protokolü standart bir dizi halinde yürütülür.</p>

  <p>Sezaryen için önerilen genel anestezi sırası önce hastanın sağ kalçası altına kama konarak sola uterus deplasmanı (LUD) ile sırtüstü yatırılması ve monitörler bağlanırken <code>3–5 dakika %100 oksijen</code> ile denitrojenasyon uygulanmasıyla başlar [[K7 s. 1633]]. Cerrahi alan boyanıp örtüldükten sonra cerrahlar hazırken krikoid bası altında <code>2 mg/kg propofol</code> veya hipovolemik hastalarda <code>1–2 mg/kg ketamin</code> ile birlikte <code>1,5 mg/kg süksinilkolin</code> verilerek hızlı seri indüksiyon yapılır; metoheksital ve etomidatın ek yararı azdır ya da yoktur [[K7 s. 1633]]. Cerrahiye neredeyse her zaman ancak endotrakeal tüpün doğru yerleşimi doğrulandıktan sonra başlanır ve uterus kan akımını azaltıp fetal asidozla ilişkili olabilen aşırı hiperventilasyondan (<code>PaCO2 &lt;25 mm Hg</code>) kaçınılır [[K7 s. 1633]].</p>

  <div class="card">
    <p><strong>İdame, uterotonik tedavisi ve uyanma basamakları:</strong></p>
    <ul>
      <li><strong>Doğum öncesi ve sonrası idame:</strong> Bebek doğana kadar oksijen içinde <code>%50 hava</code> ve ekspiratuvar <code>1 MAC</code> düzeyine kadar volatil ajan kullanılır; doğumdan sonra volatil ajan <code>0,75 MAC</code> düzeyine düşürülerek <code>%70</code>'e kadar nitröz oksit eklenebilir (kitapta "0.75% MAC" diye basılmıştır) [[K7 s. 1633]]. Bu düşük volatil düzeyi amnezi sağlar ancak genellikle aşırı uterus gevşemesine veya oksitosin yanıtının engellenmesine yol açmaz [[K7 s. 1633]].</li>
      <li><strong>Kas gevşetici ve magnezyum etkileşimi:</strong> Sisatrakuryum, vekuronyum veya roküronyum gibi orta etki süreli gevşeticiler seçilir; ancak magnezyum sülfat alan gebelerde blokaj süresi uzayabilir [[K7 s. 1633]].</li>
      <li><strong>Oksitosin ve atoni yönetimi:</strong> Düşük kanama riskli elektif sezaryende 1 dakikada yavaş <code>0,3–1 IU IV oksitosin</code> bolusunun ardından 4 saat boyunca <code>5–10 IU/saat IV</code> infüzyon kanıta dayalı bir yaklaşımdır; amnezi için propofol, opioid veya benzodiazepin eklenebilir [[K7 s. 1633]]. Uterus kolay kasılmazsa opioid verilip halojenli ajan kesilir; <code>100 mL</code> SF içinde <code>0,2 mg metilergonovinin</code> 10 dakikada IV infüzyonu veya intramüsküler <code>0,25 mg 15-metilprostaglandin F2α (Hemabate)</code> uygulanabilir [[K7 s. 1633–1634]].</li>
      <li><strong>Uyanık ekstübasyon:</strong> Çıkış öncesi orogastrik tüple mide içeriği aspire edilir, kas gevşetici tamamen geri döndürülür, mide tüpü çıkarılır ve aspirasyonu önlemek için hasta tam uyanıkken ekstübe edilir [[K7 s. 1634]].</li>
    </ul>
  </div>

  <p class="atlas-not"><strong>Atlas notu:</strong> Kitap IV <code>50 mg ranitidin</code> önerir; ranitidin 2020'de NDMA kirliliği nedeniyle ABD ve AB pazarından çekilmiştir, yerine başka bir H2 reseptör antagonisti (ör. famotidin) kullanılır.</p>
  <p class="atlas-not"><strong>Atlas notu:</strong> Kitap metilergonovinin IV infüzyonla verilebileceğini söyler; ürün bilgisi ani hipertansiyon ve serebrovasküler olay riski nedeniyle IV yolun rutin kullanılmamasını önerir ve ilaç hipertansiyon/preeklampside kontrendikedir.</p>

  ${sekil('kl18c_rsi', 'Sezaryende 10 adımlık genel anestezi: anestezi kaydı çizelgesi', [
    'Adım 1–5: Sağ kalça kaması (LUD), 3–5 dk %100 O2, krikoid basılı propofol/ketamin + süksinilkolin RSI, PaCO2 ≥25 mm Hg koruma.',
    'Adım 6–7: Doğuma dek 1 MAC volatil + %50 O2/hava; doğum sonrası %70 N2O + 0,75 MAC volatil ve 0,3–1 IU oksitosin bolusu + 5–10 IU/saat infüzyon.',
    'Adım 8–10: Atonide halojenli ajanı kes + opioid/metilergonovin/karboprost; orogastrik aspirasyon, tam nöromüsküler dönüş ve uyanık ekstübasyon.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18c-acil">
  <h2>Acil sezaryenle doğum ("crash C-section" vs seçilmiş gecikme)</h2>
  <p class="intro">Acil sezaryende anne ve fetüsün gerçek zamanlı tehlike derecesi obstetrisyenle netleştirilmeli; böylece uygun seçilmiş olgularda gereksiz genel anesteziden kaçınılarak rejyonal anestezi şansı korunabilir.</p>

  <p>Acil sezaryen endikasyonları arasında masif kanama (plasenta previa veya akreta, abrupsiyo plasenta, uterus rüptürü), umbilikal kord prolapsusu ve şiddetli fetal distres yer alır [[K7 s. 1634]]. Hemen doğum gerektiren gerçek bir acil durum ("crash C-section") ile bir miktar gecikmeye izin veren durum birbirinden ayrılmalıdır; bunun için fetüsün, annenin ya da ikisinin birden acil tehlikede olup olmadığı obstetrisyenle yakın iletişim içinde belirlenmelidir [[K7 s. 1634]].</p>

  <p>Teknik seçimini maternal güvenlik (hava yolu, aspirasyon riski), teknik sorunlar ve anestezistin deneyimi belirler [[K7 s. 1634]]. Belirsiz tanımlı bir terim olan güven vermeyen fetal durum tanısı çoğu kez öngörü doğruluğu sınırlı olan fetal kalp hızı izlemine dayandığından ve fetal durum ameliyathaneye alınırken değişebildiğinden kriterler yeniden gözden geçirilmelidir [[K7 s. 1634–1635]]. Ameliyathanede fetal izlemin sürdürülmesi ek süre bulunduğunu göstererek gereksiz genel anestezi indüksiyonunu önleyebilir [[K7 s. 1635]]. Özellikle zor hava yolu öngörülen veya yüksek aspirasyon riski taşıyan gebelerde hızlı rejyonal anestezi (<code>%3 kloroprokain</code> ya da alkalileştirilmiş <code>%2 lidokain</code> ile epidural veya spinal anestezi) savunulan bir seçenektir; buna karşılık ağır hipovolemik veya hipotansif hastalarda rejyonal teknik sorunlu olabilir [[K7 s. 1634–1635]]. Genel anestezi seçildiğinde monitörler bağlanırken <code>%100 oksijenle dört maksimal soluk</code> hızlı ve yeterli denitrojenasyon sağlar; hipotansif/hipovolemik hastada propofol yerine <code>1 mg/kg ketamin</code> kullanılabilir ve videolaringoskop hemen hazır tutulur [[K7 s. 1634]].</p>

  <table class="tablo kl18c-tablo">
    <thead>
      <tr>
        <th>Fetal distres ölçütü (Tablo 41–5)</th>
        <th>Tanısal anlam ve sınırlılık</th>
        <th>Anestezik karar etkisi</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Güven vermeyen FKH örüntüsü</td>
        <td>Tekrarlayan geç deselerasyonlar, geç/derin deselerasyonlarla atımdan atıma değişkenlik kaybı veya sürekli <code>&lt;80 atım/dk</code> kalp hızı [[K7 s. 1635]]</td>
        <td>Yanlış pozitiflik oranı görece yüksek olduğundan ameliyathanede FKH yeniden değerlendirilmelidir [[K7 s. 1635]]</td>
      </tr>
      <tr>
        <td>Fetal skalp pH ve ek bulgular</td>
        <td>Fetal skalp <code>pH &lt;7,20</code>, mekonyumla boyalı amniyotik sıvı ve intrauterin büyüme kısıtlılığı [[K7 s. 1635]]</td>
        <td>Skalp pH ve pulse oksimetri doğrulaması gereksiz acil genel anesteziyi azaltabilir; gerçek acilde 4 maksimal soluk + ketamin/propofol RSI seçilir [[K7 s. 1634–1635]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl18c_acil', 'Acil sezaryen: gerçek acil mi, ek süre var mı?', [
    'Gerçek acil (masif kanama, şiddetli fetal distres, kord prolapsusu): ağır hipovolemide 4 maksimal soluk %100 O2 + ketamin 1 mg/kg + süksinilkolin RSI.',
    'Zaman izin veriyorsa (yalancı pozitif FKH şüphesi / zor hava yolu): ameliyathanede FKH teyidi sonrası %3 kloroprokain, alkalileştirilmiş %2 lidokain veya spinal.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18c-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">K7 Bölüm 41'deki sezaryen anestezisi, T4 nöroaksiyel blokajı ve obstetrik zor hava yoluna dayalı 3 adet beşli D/Y sorusu.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18c-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18c-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl18c-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <p><strong>Senaryo.</strong> VKİ 41 kg/m² ve kısa boyunlu, 38 haftalık gebe acil olmayan tekrarlayan fetal geç deselerasyonlar ve mekonyumla boyalı sıvı nedeniyle sezaryene alınıyor. Hastada işlevsel bir epidural kateter bulunmuyor ve yapılan hızlı değerlendirmede Mallampati III ile geride mandibula saptanıyor. Ameliyathaneye alındığında fetal kalp hızı 125 atım/dk ve atımdan atıma değişkenlik mevcut ölçülüyor.</p>
    <p><strong>Soru.</strong> Bu hastada anestezi tekniğini nasıl seçersiniz, seçtiğiniz teknikte hangi özel hazırlıkları yaparsınız ve zorunlu genel anestezi altında entübasyon başarısız olursa algoritmayı nasıl uygularsınız?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Aciliyet yeniden değerlendirmesi ve yöntem seçimi:</strong> Ameliyathanede fetal izlemle FKH'nin 125 atım/dk ve değişkenliğinin korunmuş olması hemen saniyeler içinde doğum ("crash C-section") zorunluluğu olmadığını gösterir; özellikle Mallampati III + obezite gibi öngörülen zor hava yolunda hızlı rejyonal (spinal veya KSE) anestezi tercih edilir [[K7 s. 1630, 1634–1635]]. Yine de 30 mL 0,3 M sodyum sitrat (+ gerekirse ranitidin/metoklopramid) ve videolaringoskop hazır bulundurulur [[K7 s. 1626, 1629–1630]].</li>
    <li><strong>Obez gebede spinal anestezi ve LUD yönetimi:</strong> Standart 9 cm iğne kısa kalabileceği için 12–15,2 cm uzun spinal iğne (örn. 22G Sprotte) veya 6,3 cm 20G Quincke introdüser içinden 25G kalem uçlu iğne kullanılır; hedef dermatom T4'tür [[K7 s. 1626–1627]]. Enjeksiyon sonrası sağ kalça altına kama (LUD), %40–50 O2 ve başlangıcın %20'si içinde tutmak üzere profilaktik fenilefrin titrasyonu uygulanır [[K7 s. 1626]].</li>
    <li><strong>Genel anestezi gerekirse hazırlık:</strong> Omuzlar rampa pozisyonuyla yükseltilerek servikal fleksiyon ve atlanto-oksipital ekstansiyon sağlanır; kısa saplı laringoskop, 6 mm stileli yedek tüp, videolaringoskop, LMA/Fastrach ve TTJV hazır tutulur [[K7 s. 1629–1630]].</li>
    <li><strong>Başarısız entübasyon algoritması (Şekil 41–3):</strong> Yardım çağrılıp krikoid basıyla maske veya LMA üzerinden ventilasyon denenir; ventilasyon yeterliyse fetal distres yoksa hasta uyandırılıp uyanık fiberoptik entübasyon/rejyonal uygulanır; fetal distres varsa sevofluran + oksijen altında doğum başlatılır; maske/LMA/Combitube/TTJV ile de ventile edilemezse derhal krikotirotomi veya trakeostomi açılır [[K7 s. 1631–1632]].</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Sınavda obez gebede omuz altı rampa pozisyonunun normal düz yatışa göre laringoskop sapının memeye takılmasını nasıl önlediğini ve Şekil 41–3'teki "fetal distres var / yok" ayrımını özetleyiniz.</div>
  <div class="note plain"><b>Ek sorular.</b> Sınav yöneticisi anestezi türünden bağımsız olarak uterus insizyonundan doğuma kadar sürenin neden 3 dakikanın altında tutulması gerektiğini veya postoperatif 5 mg epidural morfin sonrası görülebilen herpes labialis (%3,5–30) yan etkisini sorabilir.</div>
</section>

<section class="wrap blk ders-sec" id="kl18c-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Sezaryende rejyonal anestezi (<code>T4</code> duyusal düzeyi) aspirasyon, fetal ilaç maruziyeti ve hava yolu ölümlerini azalttığı için ilk tercihtir; tüm tekniklerde uterus insizyonu–doğum <code>&gt;3 dk</code> olursa Apgar ve pH düşer [[K7 s. 1624–1626]].</li>
    <li>Spinalde <code>≤45 dk</code> için hiperbarik lidokain (<code>50–60 mg</code>), <code>&gt;45 dk</code> için bupivakain (<code>10–15 mg</code>) + opioid seçilir; hipotansiyonda sola uterus deplasmanı, <code>fenilefrin</code> (daha az fetal asidoz) ve bradikardide <code>5–10 mg efedrin</code> kullanılır [[K7 s. 1626–1627]].</li>
    <li>Epidural sezaryende <code>15–35 mL</code> fraksiyone <code>%2 lidokain</code> (+ bikarbonat 1 mEq/10 mL) veya <code>%3 kloroprokain</code> verilir; yamalı blokta doğum öncesi <code>10–20 mg ketamin + 1–2 mg midazolam</code> veya <code>%30 N2O</code> uygulanabilir [[K7 s. 1627–1628]].</li>
    <li>Genel anestezide <code>30 mL 0,3 M sodyum sitrat</code>, yüksek risklide ranitidin/metoklopramid, obezde omuz yükseltme (rampa), PaCO2 <code>&lt;25 mm Hg</code>'dan kaçınma ve doğum sonrası düşük MAC volatil idamesi temeldir [[K7 s. 1629–1633]].</li>
    <li>Acil sezaryende gerçek "crash" olgular ile ameliyathanede FKH teyidiyle hızlı rejyonal anesteziye izin veren olgular ayrılır; 4 maksimal soluk %100 O2 ve hipovolemide <code>1 mg/kg ketamin</code> kullanılır [[K7 s. 1634–1635]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="18c"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/18b">← Önceki: Doğumda nöroaksiyel analjezi: epidural, KSE ve komplikasyonlar</a>
    <a href="#/dersler/klinik/18d">Sonraki: Komplike gebelik: preeklampsi/HELLP, antepartum–postpartum kanama ve AFE →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl18c-1'] = soru(
    1,
    'Sezaryen için rejyonal anestezi, farmakoloji ve zaman eşikleri hakkında aşağıdaki ifadelerden hangileri doğrudur?',
    'K7 Bölüm 41 · Obstetrik anestezi',
    [
      {
        t: 'Efedrin, fenilefrine göre daha az neonatal asidoza yol açtığından sezaryen hipotansiyonunda kalp hızından bağımsız ilk seçenektir.',
        d: false,
        n: 'Yanlış. K7 bazı çalışmaların fenilefrinin efedrine göre daha az neonatal asidoza yol açtığını düşündürdüğünü belirtir; efedrin (5–10 mg IV) kalp hızı düşük olan hipotansif hastada gerekebilir [[K7 s. 1626]].'
      },
      {
        t: 'Sezaryende yeterli visseral anestezi sağlamak için nöroaksiyel bloğun T4 dermatomuna kadar yükselmesi gerekir.',
        d: true,
        n: 'Doğru. Sezaryen cerrahisinde T4 dâhil bu düzeye kadar olan dermatomların blokajı gereklidir [[K7 s. 1626]].'
      },
      {
        t: 'Anestezi türünden bağımsız olarak, uterus insizyonundan 3 dakikadan uzun süre sonra doğurtulan yenidoğanların Apgar ve pH değerleri daha düşüktür.',
        d: true,
        n: 'Doğru. Genel anestezide indüksiyon–doğum <10 dk iken fetal depresyon minimaldir; ancak uterus insizyonu–doğum >3 dk olması teknikten bağımsız olarak Apgar ve pH değerini düşürür [[K7 s. 1626]].'
      },
      {
        t: 'Normovolemik gebelerde spinal anestezi öncesi rutin profilaktik sıvı yüklemesinin hipotansiyonu önlemede kesin etkili olduğu kanıtlanmıştır.',
        d: false,
        n: 'Yanlış. Var olan hipovolemi düzeltilmelidir; ancak normovolemik hastada profilaktik hidrasyonun nöroaksiyel hipotansiyonu azaltmada etkili olduğu kanıtlanmamıştır [[K7 s. 1626]].'
      },
      {
        t: 'Spinal sezaryende cerrahinin 45 dakikadan uzun sürmesi bekleniyorsa hiperbarik lidokain yerine 10–15 mg hiperbarik bupivakain seçilmelidir.',
        d: true,
        n: 'Doğru. Hiperbarik lidokain (50–60 mg) 45 dk veya kısa süren işlemlerde yeterliyken, >45 dk sürecek sezaryende 10–15 mg bupivakain tercih edilir [[K7 s. 1627]].'
      }
    ]
  );

  VERI.sorular['kl18c-2'] = soru(
    2,
    'Sezaryende epidural ek dozları, obez gebede nöroaksiyel teknik ve aspirasyon profilaksisiyle ilgili hangileri doğrudur?',
    'K7 Bölüm 41 · Obstetrik anestezi',
    [
      {
        t: 'Epidural blok sırasında bebeğin doğumundan hemen önce gelişen yamalı ağrıyı gidermek için yüksek doz intravenöz meperidin veya fentanil ilk tercihtir.',
        d: false,
        n: 'Yanlış. Bebek doğurtulmadan önceki yamalı ağrı 10–20 mg IV ketamin + 1–2 mg midazolam veya %30 nitröz oksitle tedavi edilir; IV opioidler doğum sonrasına bırakılır [[K7 s. 1628]].'
      },
      {
        t: 'Partikülsüz antasit profilaksisi yalnız ek aspirasyon risk etkeni taşıyan gebelere verilir; diğer sezaryen hastalarında gerekmez.',
        d: false,
        n: 'Yanlış. Tüm hastalara indüksiyondan 30–45 dk önce 30 mL 0,3 M sodyum sitrat verilir; ek risk etkeni olanlara ayrıca IV ranitidin ve/veya metoklopramid eklenir [[K7 s. 1629]].'
      },
      {
        t: 'Epidural %2 lidokain solüsyonuna her 10 mL başına 1 mEq sodyum bikarbonat eklenmesi iyonize olmayan serbest bazı artırarak blok başlangıcını hızlandırır.',
        d: true,
        n: 'Doğru. %7,5 veya %8,4 sodyum bikarbonat çözeltisinden 10 mL lidokaine 1 mEq eklenmesi daha hızlı başlangıç ve yayılım sağlar [[K7 s. 1628]].'
      },
      {
        t: 'Kısa boyunlu obez gebelerde entübasyonu kolaylaştırmak için omuzlar desteklenmeden baş düz zeminde mümkün olduğunca geriye atılmalıdır.',
        d: false,
        n: 'Yanlış. Normal düz sırtüstü yatış baş ekstansiyonunu engeller; omuzların yükseltilmesi boyun fleksiyonu ve atlanto-oksipital ekstansiyon sağlayarak entübasyonu kolaylaştırır [[K7 s. 1629–1630]].'
      },
      {
        t: 'Sezaryen sonunda postoperatif analjezi amacıyla verilen 5 mg epidural morfin sonrası 2–5 gün içinde yineleyen herpes simpleks labialis insidansı artabilir.',
        d: true,
        n: 'Doğru. Epidural morfin sonrası 2–5. günlerde %3,5–%30 oranında yineleyen herpes simpleks labialis enfeksiyonu bildirilmiştir [[K7 s. 1628]].'
      }
    ]
  );

  VERI.sorular['kl18c-3'] = soru(
    3,
    'Sezaryende genel anestezi, başarısız entübasyon algoritması ve acil sezaryen hakkında aşağıdaki ifadelerden hangileri doğrudur?',
    'K7 Bölüm 41 · Obstetrik anestezi',
    [
      {
        t: 'Genel anestezi altında sezaryende fetus asidozunu düzeltmek amacıyla maternal PaCO2 25 mm Hg’nin altına düşürülmelidir.',
        d: false,
        n: 'Yanlış. PaCO2 <25 mm Hg gibi aşırı hiperventilasyon uterus kan akımını azaltabildiğinden ve fetal asidozla ilişkili olduğundan kaçınılmalıdır [[K7 s. 1633]].'
      },
      {
        t: 'Fetal distres yokluğunda entübasyon başarısız olur ancak krikoid basılı yüz maskesi veya LMA ile ventilasyon yeterliyse hasta uyandırılmalıdır.',
        d: true,
        n: 'Doğru. Fetal distres yoksa hasta uyandırılıp uyanık entübasyon veya rejyonal anestezi planlanır; fetal distres varsa ventilasyon sürdürülerek doğuma geçilir [[K7 s. 1631–1632]].'
      },
      {
        t: 'Magnezyum sülfat alan gebelerde sisatrakuryum, vekuronyum veya roküronyum gibi orta etki süreli kas gevşeticilerin etkisi belirgin şekilde kısalır.',
        d: false,
        n: 'Yanlış. Magnezyum sülfat alan hastalarda nondepolarizan nöromüsküler blok uzayabilir [[K7 s. 1633]].'
      },
      {
        t: 'Elektif sezaryende doğum sonrası düşük kanama riskli gebelerde 1 dakikada yavaş 0,3–1 IU IV oksitosin bolusu ve 4 saat 5–10 IU/saat infüzyon kanıta dayalı bir rejimdir.',
        d: true,
        n: 'Doğru. K7 düşük PPH riskli elektif sezaryenler için bu oksitosin şemasını önerir; atoni sürerse halojenli ajan kesilir ve uterotonik eklenir [[K7 s. 1633–1634]].'
      },
      {
        t: 'Acil genel anestezide monitörler bağlanırken %100 oksijenle dört maksimal soluk alınması hızlı ve yeterli denitrojenasyon sağlayabilir.',
        d: true,
        n: 'Doğru. Acil durumda 4 maksimal soluk %100 oksijen yeterli denitrojenasyon sağlar ve hipotansif/hipovolemik hastada propofol yerine 1 mg/kg ketamin kullanılır [[K7 s. 1634]].'
      }
    ]
  );
})();
