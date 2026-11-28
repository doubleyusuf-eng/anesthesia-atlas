(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/18d'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 18 · Ders 18d',
    baslik: 'Komplike gebelik: preeklampsi/HELLP, antepartum–postpartum kanama ve AFE',
    lede: 'Umbilikal kord prolapsusu ve malprezentasyon acilleri, antepartum hemorajiler, koryoamniyonit ve preterm tokoliz, ağır preeklampsi/HELLP ile magnezyum yönetimi, kalp hastalığı, AFE ve postpartum kanama.',
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-kord-distosi">Kord prolapsusu ve distosi</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-antepartum">Antepartum kanama</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-prom-preterm">PROM, koryoamniyonit ve preterm</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-preeklampsi">Preeklampsi, HELLP ve MgSO4</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-kalp-afe">Kalp hastalığı ve AFE</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-pph">Postpartum kanama</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-p1">Part I</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-p2">Part II</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-ozet">Özet</a>
</nav>

<section class="wrap blk ders-sec" id="kl18d-kord-distosi">
  <h2>Umbilikal kord prolapsusu, distosi ve malprezentasyonlar</h2>
  <p class="intro">Umbilikal kord prolapsusu ve fetal baş sıkışması gibi intrapartum mekanik acillerde anne ve fetüsün korunması hızlı pozisyon değişikliği, acil uterus gevşemesi veya genel anestezi altında acil doğum gerektirir.</p>

  <p><strong>Umbilikal kord prolapsusu</strong> doğumların <code>%0,2–%0,6</code>'sını komplike eder ve kord kompresyonu hızla fetal asfiksiye yol açar [[K7 s. 1635]]. Yatkınlık etkenleri aşırı kord uzunluğu, malprezentasyon (özellikle makat gelişi kord prolapsusunu <code>10 kattan fazla</code> artırır), düşük doğum ağırlığı, grand parite (&gt;5 gebelik), çoğul gebelikler ve membranların yapay açılmasıdır [[K7 s. 1635, 1637]]. Ani fetal bradikardi veya derin deselerasyonlarla tanıdan kuşkulanılır ve fizik muayeneyle doğrulanır [[K7 s. 1635]]. Tedavide genel anestezi altında acil sezaryen yapılana dek hasta hemen dik Trendelenburg ya da diz–göğüs pozisyonuna alınır ve fetüsün gelen kısmı elle pelvise doğru yukarı itilir; fetüs canlı değilse vajinal doğuma izin verilir [[K7 s. 1635–1636]].</p>

  <p><strong>Primer disfonksiyonel doğum eyleminde</strong> tanımlanan eşikler şunlardır: uzamış latent faz nulliparda <code>&gt;20 saat</code>, multiparda <code>&gt;14 saat</code> (serviks <code>≤4 cm</code> ancak tam silinmiş); dilatasyon arresti aktif fazda <code>2 saat</code> boyunca değişiklik olmaması; uzamış aktif faz servikal açılmanın nulliparda <code>&lt;1,2 cm/saat</code>, multiparda <code>&lt;1,5 cm/saat</code> olması; uzamış deselerasyon fazı <code>8 cm</code> sonrası belirgin yavaşlama (ödemli ve silinmesini kaybetmiş görünen serviks); uzamış ikinci evre (iniş bozukluğu) nulliparda <code>&lt;1 cm/saat</code>, multiparda <code>&lt;2 cm/saat</code> iniş ve iniş arresti yeterli ıkınmaya karşın <code>1 cm</code> ilerleme olmamasıdır [[K7 s. 1636]]. Etiyoloji büyük olasılıkla baskın bir miyometriyal uyarı odağı olmadan gelişen etkisiz kontraksiyonlardır [[K7 s. 1636]]. Kontraksiyon bozukluğunda seçilen tedavi intravenöz oksitosindir (<code>1–6 mU/dk</code> başlanıp protokole göre her <code>15–40 dakikada</code> bir <code>1–6 mU/dk</code> artırılarak) [[K7 s. 1636]]. Amniyotomi kullanımı tartışmalıdır; anne ve fetüs uzamış eylemi tolere ettiği sürece bekle-gör yaklaşımı izlenir, ancak oksitosin denemesi başarısız olduğunda veya malprezentasyon ya da sefalopelvik uyumsuzluk bulunduğunda girişimsel vajinal doğum veya sezaryen gerekir [[K7 s. 1636]].</p>

  <p><strong>Makat prezentasyonu</strong> doğumların <code>%3–%4</code>'ünü komplike eder ve hem maternal hem fetal morbidite ve mortaliteyi belirgin artırır [[K7 s. 1637]]. Gebeliğin <code>34. haftasından</code> sonra eylem başlamadan önce eksternal sefalik versiyon (ECV) denenebilir; ancak fetüs eylem başlamadan önce kendiliğinden tekrar makat gelişine dönebilir ve bazı obstetrisyenler işlemle eşzamanlı tokolitik verir [[K7 s. 1637]]. <code>%2 lidokain + fentanil</code> ile epidural analjezi ECV'yi kolaylaştırıp başarı oranını artırabilir; ECV hastaların <code>%75</code>'inde başarılı olsa da plasenta dekolmanına ve kord basısına yol açarak acil sezaryen gerektirebilir [[K7 s. 1637]]. Gövdenin vajinal doğumundan sonra omuzlar veya baş takılabileceği için bazı obstetrisyenler tüm makat olgularında sezaryeni seçer; vajinal doğum seçilirse genellikle elle veya forseps yardımıyla parsiyel makat ekstraksiyonu gerekir [[K7 s. 1637]]. Eylem epiduralden önce iyice yerleşmişse epidural analjezi ekstraksiyon gereksinimini artırmıyor görünür ve perineyi gevşeterek baş takılması olasılığını azaltabilir; buna karşın rejyonal sezaryende dahi fetal baş uterus içinde sıkışırsa hızlı genel endotrakeal anestezi ile volatil ajan verilmesi veya IV <code>50–100 mcg nitrogliserin</code> ile uterus gevşetilebilir [[K7 s. 1637]].</p>

  <p><strong>Anormal verteks prezentasyonlarında</strong> fetal oksiput kendiliğinden öne dönmediğinde oluşan persistan oksiput posterior gelişi daha uzun ve ağrılı eyleme yol açar; elle, vakumla veya forsepsle rotasyon genellikle gerekir ancak maternal ve fetal yaralanma riskini artırır; rejyonal anestezi perineal analjezi ve pelvik gevşeme sağlayarak rotasyonu ve forseps doğumunu kolaylaştırır [[K7 s. 1637]]. Baş hiperekstansiyonundaki yüz prezentasyonu genellikle sezaryen gerektirir; bir ekstremitenin baş ya da kalçayla pelvise girdiği bileşik prezentasyonda ise eylem ilerledikçe ekstremite çoğunlukla geri çekildiğinden vajinal doğum genellikle mümkündür [[K7 s. 1637]]. <strong>Omuz distosisi</strong> (omzun simfizis pubise takılması, <code>%0,2–%2</code>) doğum yaralanmalarının başlıca nedenlerindendir, öngörülmesi güçtür ve en önemli risk faktörü fetal makrozomidir; manevralar sırasında gecikme fetal asfiksi yapabileceğinden epidural kateter yoksa acil genel anestezi gerekebilir [[K7 s. 1638]]. <strong>Çoğul gebelikler</strong> (<code>~1:150</code> doğum) sıklıkla makat ve prematüriteyle komplike olur; versiyon, ekstraksiyon veya sezaryen için anestezi gerekebilir ve ikinci (ve sonraki) bebek genellikle ilkinden daha deprese ve asfiksiktir [[K7 s. 1638]]. Rejyonal anestezi sedatif/analjezik gereksinimini en aza indirip iki bebek arasındaki süreyi kısaltabilir ve ikinci ikizin asit–baz durumunu iyileştirebilir; ancak çoğul gebeliklerde özellikle rejyonal blok sonrası aortokaval basıya bağlı hipotansiyon eğilimi belirgindir [[K7 s. 1638]].</p>

  ${sekil('kl18d_distosi', 'Kord prolapsusu, disfonksiyonel eylem, makat ve omuz distosisi yönetimi', [
    'Kord prolapsusu (%0,2–0,6): acil GA sezaryene kadar dik Trendelenburg/diz-göğüs ve gelen kısmın elle yukarı itilmesi.',
    'Makat (%3–4) ve baş sıkışması: ECV %75 başarılı ancak dekolman riski taşır; hapsolmuş başta volatil GA veya 50–100 mcg IV nitrogliserin.',
    'Çoğul gebelik (1:150): ikinci ikiz asfiksiye daha yatkındır ve gebe aortokaval bası hipotansiyonunu daha ağır yaşar.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18d-antepartum">
  <h2>Antepartum kanama: previa, abrupsiyo ve uterus rüptürü</h2>
  <p class="intro">Antepartum hemoraji obstetrik anestezide ağır maternal morbiditenin baş nedenlerindendir; ağrının varlığı, gizli kanama olasılığı ve koagülopati gelişimi acil anestezi stratejisini belirler; nedenler uterus atonisi, plasenta previa, abrupsiyo plasenta ve uterus rüptürüdür [[K7 s. 1638]].</p>

  <table class="tablo kl18d-tablo">
    <thead>
      <tr>
        <th>Tablo ve sıklık</th>
        <th>Klinik ve patofizyoloji</th>
        <th>Anestezik yönetim ve kritik uyarı</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Plasenta previa (<code>~%0,5</code>)</td>
        <td>Plasentanın gelen fetal kısmın önüne yerleşmesi; önceki sezaryen, miyomektomi, multiparite, ileri yaş ve büyük plasenta riski artırır [[K7 s. 1638–1639]]. Klasik bulgu <strong>ağrısız vajinal kanamadır</strong>; ön yerleşimli previa sezaryende aşırı kanama riskini artırır [[K7 s. 1639]].</td>
        <td><code>&lt;37 hf</code> hafif–orta kanamada yatak istirahati; <code>&gt;37 hf</code> genellikle sezaryen (aşağı yerleşimli hafif olguda nadiren vajinal) [[K7 s. 1639]]. Aktif kanama/instabilitede iki geniş IV kateter, hazır kan ve genel anestezili acil sezaryen gerekir; alt uterus segmenti zayıf kasıldığı için doğum sonrası kanama sürebilir [[K7 s. 1639]].</td>
      </tr>
      <tr>
        <td>Abrupsiyo plasenta (<code>%1–%2</code>)</td>
        <td>Normal plasentanın erken ayrılması; çoğu hafif (derece I), <code>%25</code>'e kadarı ağırdır (derece III) [[K7 s. 1639]]. Hipertansiyon, travma, kısa kord, uzamış EMR, alkol/kokain ve uterus anomalisi risktir [[K7 s. 1639]]. <strong>Ağrılı vajinal kanama</strong> + uterus hassasiyeti olur; kanama uterus içinde gizli kalabilir [[K7 s. 1639]].</td>
        <td>Fibrinojen orta derecede <code>150–250 mg/dL</code>'ye, fetal ölümle birlikte tipik olarak <code>&lt;150 mg/dL</code>'ye düşer; plazminojen aktivasyonu + doku tromboplastini ile DİK (trombosit, Faktör V ve VIII düşüşü, fibrin yıkım ürünleri artışı) gelişir [[K7 s. 1639–1640]]. Ağır dekolman acil sezaryen, pıhtılaşma faktörleri ve trombosit dâhil masif transfüzyon gerektirir [[K7 s. 1639–1640]].</td>
      </tr>
      <tr>
        <td>Uterus rüptürü (<code>1:1000–3000</code>)</td>
        <td>(1) Klasik sezaryen skarı ayrışması (VBAC) / geniş miyomektomi; (2) iyatrojenik (forseps, intrauterin manevra); (3) uzamış eylemde hipertonik kasılma (özellikle oksitosinle), fetopelvik uyumsuzluk ya da çok büyük, ince ve zayıf uterusta spontan rüptür; uterus rekonstrüksiyonu da (1)'e girer [[K7 s. 1640]]. Açık kanama, fetal distres, uterus tonus kaybı ve karın içine gizli kanamalı hipotansiyon görülür [[K7 s. 1640]].</td>
        <td>Doğumda epidural analjezi uygulanıyor olsa bile rüptür sıklıkla <strong>aniden başlayan sürekli karın ağrısı ve hipotansiyonla</strong> kendini gösterir [[K7 s. 1640]]. Tedavi volüm resüsitasyonu, genellikle genel anestezi altında acil laparotomi ve gerekirse internal iliak (hipogastrik) arter ligasyonu ile birlikte/tek başına histerektomidir [[K7 s. 1640]].</td>
      </tr>
    </tbody>
  </table>

  <p>Abrupsiyoda rejyonal ve genel anestezi arasındaki seçim doğumun aciliyetine, annenin hemodinamik stabilitesine ve koagülopati varlığına göre yapılmalıdır [[K7 s. 1639]]. Plasenta previada kanama çoğunlukla kendiliğinden dursa da herhangi bir anda masif hemoraji gelişebilir; aktif kanamada iki geniş lümenli damar yolu açılır, intravasküler açık yerine konur ve transfüzyon için kan hazır bulundurulur; önceki plasenta previa veya sezaryen öyküsü anormal plasentasyon riskini artırır [[K7 s. 1639]]. Abrupsiyo plasentada abdominal ultrasonografi tanıyı destekleyebilir; ancak kanama uterus içinde gizli kalabileceği için kan kaybı olduğundan az tahmin edilebilir ve özellikle fetal ölüm sonrası gelişen fibrinoliz ile doku tromboplastini salınımına bağlı DİK tablosu acil sezaryenle birlikte pıhtılaşma faktörleri ve trombosit replasmanını gerektirir [[K7 s. 1639–1640]]. Benzer şekilde uterus rüptürü de açık vajinal kanama, fetal distres, uterus tonus kaybı veya karın içine gizli kanamaya eşlik eden hipotansiyonla seyrettiğinden hızlı volüm resüsitasyonu ve genellikle genel anestezi altında acil laparotomi gerektirir [[K7 s. 1640]].</p>

  ${sekil('kl18d_kanama', 'Antepartum kanama üçlüsü: plasenta previa, abrupsiyo ve uterus rüptürü', [
    'Previa (%0,5): ağrısız kanama, ön duvar yerleşiminde yüksek hemoraji riski, aktif kanamada GA + 2 geniş IV.',
    'Abrupsiyo (%1–2): ağrılı kanama + uterus hassasiyeti, gizli kanama + fibrinojen <150 mg/dL + DİK.',
    'Uterus rüptürü (1:1000–3000): epidural varken bile ani sürekli karın ağrısı + hipotansiyon → acil laparotomi.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18d-prom-preterm">
  <h2>PROM, koryoamniyonit ve preterm doğum eylemi</h2>
  <p class="intro">Erken membran rüptürü ve preterm doğum enfeksiyon riski ile neonatal immatürite arasındaki dengeyi gerektirir; tokolitik ilaçlar ise hem genel hem de rejyonal anestezide önemli ilaç etkileşimleri yaratır.</p>

  <p><strong>Erken membran rüptürü (PROM)</strong> eylem başlamadan amniyotik sıvı sızıntısıdır; gebeliklerin <code>%10</code>'unu ve prematüre doğumların <code>%35</code>'e kadarını komplike eder; yatkınlık etkenleri kısa serviks, önceki PROM ya da preterm doğum, enfeksiyon, çoğul gebelik, polihidramniyos ve sigaradır [[K7 s. 1640]]. Normal asidik vajinal sekresyonların (pH &lt;6) aksine alkali amniyotik sıvı (<code>pH &gt;7,1</code>) nitrazin kâğıdını turuncudan maviye çevirir [[K7 s. 1640]]. Hastaların <code>%90</code>'ında 24 saat içinde spontan eylem başlar; genellikle <code>&gt;34 haftada</code> doğum endikedir, <code>&lt;34 haftada</code> ise profilaktik antibiyotikler, tokolitikler ve akciğer olgunlaşmasını hızlandırmak için iki doz glukokortikoid ile bekleyici yaklaşım uygulanabilir [[K7 s. 1640–1641]]. Uzamış rüptür koryoamniyonit, dekolman ve postpartum endometriti artırır [[K7 s. 1641]].</p>

  <p><strong>Koryoamniyonit</strong> koryonik ve amniyotik zarların (plasenta, uterus, kord ve fetüsü de tutabilen) enfeksiyonudur, gebeliklerin <code>%1–%2</code>'sine kadarında görülür, her zaman olmasa da genellikle membran rüptürüyle birliktedir ve normalde steril olan amniyotik boşluğa serviks açıldığında ya da zarlar yırtıldığında vajinadan yükselen bakteriyel yayılımla (daha seyrek hematojen veya fallop tüpleri yoluyla retrograd yayılımla) gelişir [[K7 s. 1641]]. Başlıca maternal komplikasyonları sıklıkla sezaryenle sonuçlanan prematüre veya disfonksiyonel doğum, intraabdominal enfeksiyon, septisemi ve postpartum kanama; fetal komplikasyonları ise asidoz, hipoksi ve septisemidir [[K7 s. 1641]]. Ateş (<code>&gt;38°C</code>), maternal ve fetal taşikardi, uterus hassasiyeti, kötü kokulu/pürülan sıvı, belirgin lökositoz (eylemde normal ortalama <code>15 000/μL</code> olduğu için yalnız aşırı yükselmede anlamlıdır) ve <code>CRP &gt;2 mg/dL</code> başlıca bulgulardır; amniyosentez Gram boyaması enfeksiyonu dışlamada yardımcıdır [[K7 s. 1641]]. Menenjit veya epidural apse gelişme riski teorik olarak tartışılsa da kanıtlar bu riskin çok düşük olduğunu gösterir; açık septisemi, trombositopeni veya koagülopati yoksa antibiyotik tedavisi almış hastalara çoğu klinisyen rejyonal anestezi sunar [[K7 s. 1641]].</p>

  <p><strong>Preterm doğum eylemi</strong> <code>20–37. haftalar</code> arasında gelişir (üçüncü trimesterin en sık komplikasyonu; ABD canlı doğumlarının <code>~%8</code>'i) ; maternal etkenler yaş uçları, yetersiz prenatal bakım, alışılmadık vücut yapısı, artmış fiziksel aktivite, enfeksiyonlar, önceki preterm eylem, çoğul gebelik ve diğer hastalık ya da gebelik komplikasyonlarıdır [[K7 s. 1642]]. Özellikle <code>&lt;30 hafta</code> veya <code>&lt;1500 g</code> yenidoğanlarda komplikasyon fazladır [[K7 s. 1642]]. Prematüre doğumların üçte birinde PROM eşlik eder; PROM ile preterm eylem birlikteliği kord basısı olasılığını, makat gelişi ise preterm bebekte kord prolapsusunu artırır [[K7 s. 1642]]. Sürfaktan üretimi genellikle <code>35. haftadan</code> sonra yeterli olduğundan hiyalin membran hastalığı (RDS) sıktır ve yumuşak, az kalsifiye kranyum vajinal doğumda intrakraniyal kanamaya zemin hazırlar [[K7 s. 1642]]. Güncel kılavuzlar fetal akciğer olgunluğu (FLM) testlerinin akciğer olgunluğunu göstermesinin tek başına erken term doğuma geçmek için gerekçe olmadığını vurgular; çünkü olgun FLM sonrası erken term doğurtulanlarda sonuçlar tam term doğumlara kıyasla daha kötü bulunmuştur [[K7 s. 1642]].</p>

  <div class="card">
    <p><strong>Preterm tokolizi ve anestezik etkileşimler:</strong></p>
    <ul>
      <li><strong>Tokoliz hedefi (&lt;35 hafta):</strong> Betametazonun etki etmesi için hastaların <code>%75</code>'inde doğumu 48 saat geciktirir ancak kalıcı preterm doğumu önlemede kanıt zayıftır [[K7 s. 1642]].</li>
      <li><strong>Terbutalin (2,5–5 mg PO q4–6h):</strong> β2 yanında β1 etkisi nedeniyle taşikardi, aritmiler, miyokard iskemisi, hafif hipotansiyon, hiperglisemi, hücre içi geçişe bağlı hipokalemi (nadiren tedavi gerektirir; kas gevşeticilere duyarlılığı artırabilir) ve nadiren pulmoner ödem yapar [[K7 s. 1642–1643]]. Genel anestezide ketamin, efedrin ve izofluranla dikkatli olunmalıdır [[K7 s. 1643]].</li>
      <li><strong>Magnezyum (6 g / 30 dk + 2–4 g/saat), nifedipin ve NSAİİ:</strong> Magnezyum vazodilatasyona bağlı hipotansiyonu kolaylaştırır ve kas gevşeticileri güçlendirir; <code>&gt;32 haftada</code> indometazin geçici fetal duktal konstriksiyon ve oligohidramniyos yapabilir [[K7 s. 1642–1643]].</li>
      <li><strong>Doğum yönetimi:</strong> Tokoliz başarısız olursa vajinal doğumda kontrollü, az ıkınmalı doğum için epizyotomi, alt forseps ve tam pelvik gevşeme sağlayan spinal/epidural seçilir; sezaryen fetal distres, makat, intrauterin büyüme geriliği veya eylemin ilerlememesinde yapılır; kalıntı tokolitikler doğum sonrası uterus kasılmasını bozabilir ve preterm bebekler sıklıkla doğum öncesi resüsitasyon hazırlığı gerektirir [[K7 s. 1643]].</li>
    </ul>
  </div>

  ${sekil('kl18d_preterm', 'PROM, koryoamniyonit ve preterm doğum anestezik yönetimi', [
    'PROM (%10): nitrazin testi (pH >7,1 mavi); >34 hf doğum, <34 hf antibiyotik + tokolitik + 2 doz glukokortikoid.',
    'Koryoamniyonit: >38°C ateş, CRP >2 mg/dL; açık sepsis ve koagülopati yoksa antibiyotik sonrası rejyonal blok güvenlidir.',
    'Preterm (<35 hf): terbutalin (hipokalemi, taşikardi) ve MgSO4 kas gevşeticilerle etkileşir; kalıntı tokoliz PPH riskini artırır.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18d-preeklampsi">
  <h2>Hipertansif bozukluklar: preeklampsi, HELLP ve magnezyum yönetimi</h2>
  <p class="intro">Preeklampsi plasental vasküler disfonksiyonla yaygın vazokonstriksiyon, hipovolemi ve organ hasarına yol açar; uygun koagülasyon koşullarında sürekli epidural analjezi maternal stres yanıtını ve hava yolu riskini azaltan ilk tercihtir.</p>

  <p>Gebelikte hipertansiyon üç ana grupta sınıflandırılır: gebeliğin indüklediği hipertansiyon (sıklıkla preeklampsi olarak adlandırılır), gebelikten önce var olan kronik hipertansiyon ve kronik hipertansiyon üzerine eklenmiş preeklampsi [[K7 s. 1643]]. Preeklampsi genellikle önceden normal kan basıncına sahip bir kadında, gebeliğin <code>20. haftasından sonra</code> en az 4 saat arayla yapılan iki ayrı ölçümde sistolik kan basıncının <code>140 mm Hg</code>'den veya diyastolik basıncın <code>90 mm Hg</code>'den yüksek saptanması olarak tanımlanır [[K7 s. 1643]]. Proteinüri (<code>&gt;300 mg/gün</code> veya protein/kreatinin oranının <code>0,3</code>'ten büyük olması) preeklampsi tanısı için zorunlu değildir ancak olguların yaklaşık <code>%75</code>'inde bulunur [[K7 s. 1643–1644]]. Nöbetler ortaya çıktığında tablo eklampsi, preeklampsiye hemoliz, yüksek karaciğer enzimleri ve düşük trombosit sayısı eşlik ettiğinde ise HELLP sendromu adını alır [[K7 s. 1644]]. Amerika Birleşik Devletleri'nde preeklampsi gebeliklerin yaklaşık <code>%7–%10</code>'unu komplike ederken eklampsi çok daha nadirdir (<code>10 000–15 000</code> gebelikte 1); ağır preeklampsi maternal ölümlerin <code>%7</code>'sine ve perinatal ölümlerin yaklaşık <code>%20</code>'sine yol açar ya da katkıda bulunur ve anne ölümleri çoğunlukla inme, pulmoner ödem, karaciğer nekrozu/rüptürü ya da bunların kombinasyonundan gelişir [[K7 s. 1644]].</p>

  <p>Patofizyolojide plasental vasküler disfonksiyonla <code>TXA2</code> (güçlü vazokonstriktör ve trombosit agregasyonu artırıcısı) ve <code>endotelin-1</code> (güçlü vazokonstriktör ve trombosit aktivatörü) üretimi artarken, <code>PGI2</code> (güçlü vazodilatör ve agregasyon inhibitörü) ile <code>nitrik oksit (NO)</code> üretimi azalır; bu şiddetli vasküler reaktivite ve endotel hasarı plasental perfüzyonu azaltıp yaygın organ tutulumu başlatır [[K7 s. 1644]]. Ağır preeklampsi ölçütleri standart bulgulara ek olarak <code>KB &gt;160/110 mm Hg</code>, trombositopeni (<code>&lt;100 000/μL</code>), proteinüri <code>&gt;5 g/gün</code>, karaciğer işlev bozukluğu, ilerleyici böbrek yetersizliği (serum kreatinin <code>&gt;1,1 mg/dL</code>), oligüri, pulmoner ödem ve MSS belirtileridir (baş ağrısı, görme bozukluğu); HELLP sendromlu hastalarda karaciğer rüptürü gelişebilir [[K7 s. 1644–1645]]. Ağır preeklampsi veya eklampside hemodinamik profiller büyük değişkenlik gösterir: çoğu gebede sistemik vasküler direnç yüksek ve kardiyak dolum basınçları normalin alt sınırındadır, ancak kalp debisi azalmış, normal veya artmış bulunabilir [[K7 s. 1646]].</p>

  <table class="tablo kl18d-tablo">
    <thead>
      <tr>
        <th>Sistem (Tablo 41–6)</th>
        <th>Preeklampsi komplikasyonları</th>
        <th>Anestezik çıkarım</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Nörolojik &amp; Pulmoner</td>
        <td>Baş ağrısı, görme bozukluğu, hipereksitabilite, nöbet, intrakraniyal kanama, serebral ödem; <strong>üst hava yolu ödemi</strong> ve pulmoner ödem [[K7 s. 1645]]</td>
        <td>Hava yolu ödemi başarısız entübasyon riskini artırır; doğumda koagülopati yoksa sürekli epidural entübasyondan koruyarak ilk tercihtir [[K7 s. 1646]]</td>
      </tr>
      <tr>
        <td>Kardiyovasküler &amp; Renal</td>
        <td>Azalmış intravasküler hacim, artmış arteriyoler direnç, hipertansiyon, kalp yetersizliği; proteinüri, Na tutulumu, ↓ GFH, böbrek yetersizliği [[K7 s. 1645]]</td>
        <td>Hafif hastada standart bakım; ağır hastada blok öncesi KB ve hipovolemi stabilize edilmeli, ağır HT/ödem/oligüride A-line/CVP ve eko kılavuzlu sıvı düşünülmelidir [[K7 s. 1646–1647]]</td>
      </tr>
      <tr>
        <td>Hepatik &amp; Hematolojik</td>
        <td>KC işlev bozukluğu, enzim yüksekliği, hematom, rüptür; koagülopati, trombositopeni, trombosit disfonksiyonu, uzamış aPTT, mikroanjiyopatik hemoliz [[K7 s. 1645–1646]]</td>
        <td>Rejyonal öncesi trombosit ve koagülasyon bakılır: <code>&lt;100 000/μL</code> altında kaçınılması önerilir ancak değer stabil ve tromboelastografi (TEG) normalse <code>50 000/μL</code>'ye dek kabul edilebilir [[K7 s. 1646–1647]]</td>
      </tr>
    </tbody>
  </table>

  <p>Koagülopati bulunmadığında doğum eylemi ve vajinal doğum sırasında preeklamptik gebelerin çoğunda sürekli epidural anestezi ilk seçenektir; üstelik bu yaklaşım ağır üst hava yolu ödemine bağlı başarısız entübasyon riskinden hastayı korur [[K7 s. 1646]]. Trombosit sayısı <code>100 000/μL</code> altında rejyonal anesteziden kaçınılması önerilse de sayı stabil seyrettiğinde ve tromboelastografiyle global pıhtılaşma normal doğrulandığında seçilmiş olgularda <code>50 000/μL</code>'ye kadar rejyonal blok uygulanabilir [[K7 s. 1646–1647]].</p>

  <div class="card">
    <p><strong>Antihipertansif tedavi, MgSO4 protokolü ve sezaryen/doğum anestezisi:</strong></p>
    <ul>
      <li><strong>Medikal kontrol ve kesin tedavi:</strong> Tedavi yatak istirahati, sedasyon, tekrarlanan antihipertansifler (genellikle <code>5–10 mg IV labetalol</code> veya <code>5 mg IV hidralazin</code>), hiperrefleksi ve konvülziyonları önlemek için <code>MgSO4</code> (<code>4 g</code> yükleme + <code>1–3 g/saat IV</code>, terapötik düzey <code>4–6 mEq/L</code>) ve fetüs canlı/<code>≤33 hafta</code> ise kortikosteroidden oluşur [[K7 s. 1646]]. Ağır hipertansiyon, pulmoner ödem veya dirençli oligüride invaziv arteriyel/santral venöz izlem gerekir, IV vazodilatör infüzyonu gerekebilir; kesin tedavi fetüs ve plasentanın doğurtulmasıdır [[K7 s. 1646]].</li>
      <li><strong>Hafif vs ağır hastalık ve nöroaksiyel ilkeler:</strong> Hafif preeklampside standart yaklaşım uygulanır ve spinal ile epidural benzer kan basıncı düşüşleri yapar; ağır hastalıkta ise anestezi öncesi hipertansiyon ve hipovolemi stabilize edilmelidir [[K7 s. 1646]]. Hipotansiyondan kaçınılırsa sürekli epidural katekolamin salgılanmasını azaltıp uteroplasental perfüzyonu <code>%75</code>'e kadar artırır ve hipovolemiyi düzeltmek için arteriyel nabız dalga konturu analizi ya da ekokardiyografi rehberliğinde dikkatli sıvı bolusları verilebilir [[K7 s. 1647]]. Epinefrinli test dozu güvenilirlik kuşkusu ve hipertansiyonu ağırlaştırma riski nedeniyle tartışmalıdır; preeklamptik gebeler vazopresörlere çok duyarlı olduğundan hipotansiyon normalden küçük dozlarla düzeltilir [[K7 s. 1647]]. Güncel kanıtlar spinal anestezinin maternal kan basıncını epidurale göre daha ağır düşürmediğini gösterdiğinden sezaryende ikisi de makul seçeneklerdir [[K7 s. 1647]].</li>
      <li><strong>Genel anestezi ve MgSO4 toksisitesi:</strong> Ağır hipertansiyonda gerek genel gerekse rejyonal anestezide intraarteriyel basınç izlemi endikedir; entübasyona hipertansif yanıt <code>5–10 mg IV labetalol</code> (plasental akımı değiştirmiyor görünür) ve ameliyat içi hipertansiyon kısa süreli <code>nikardipin</code> veya <code>klevidipin</code> infüzyonlarıyla kontrol edilir [[K7 s. 1647]]. MgSO4 nondepolarizan gevşeticileri güçlendirdiğinden dozlar azaltılıp periferik sinir stimülatörüyle yönlendirilir; hiporefleksi, aşırı sedasyon, bulanık görme, solunum bozukluğu ve kardiyak depresyonla gelen MgSO4 toksisitesi <code>10 dakikada 1 g IV kalsiyum glukonat</code> ile tedavi edilir [[K7 s. 1647]].</li>
    </ul>
  </div>

  ${sekil('kl18d_mgso4', 'Preeklampsi/HELLP kriterleri, magnezyum toksisitesi ve anestezi yönetimi', [
    'Ağır kriterler: >160/110, Plt <100k, >5 g/gün proteinüri, KCFT ↑, Cr >1,1 mg/dL, oligüri, pulmoner ödem, MSS bulguları.',
    'MgSO4 (4 g + 1–3 g/saat) terapötik 4–6 mEq/L; toksisitede 10 dk’da 1 g IV kalsiyum glukonat + NMB azaltılması.',
    'Sürekli epidural katekolaminleri azaltıp perfüzyonu %75’e kadar artırabilir; preeklampside küçük vazopresör dozları seçilir.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18d-kalp-afe">
  <h2>Gebelikte kalp hastalığı ve amniyotik sıvı embolisi (AFE)</h2>
  <p class="intro">Gebeliklerin %2'sinde görülen kalp hastalıkları SVR düşüşüne verdikleri yanıta göre iki ayrı anestezi stratejisine ayrılır; amniyotik sıvı embolisi ise ani kollaps, DİK ve atoniyle seyreden ölümcül bir peripartum acildir.</p>

  <p>Gebelik, doğum eylemi ve doğum sırasındaki belirgin kardiyovasküler değişiklikler kalp hastalığı bulunan gebelerin (<code>%2</code>) bu dönemde sıkça dekompanse olmasına yol açar [[K7 s. 1647–1648]]. Kalp hastalığı olan gebe hastaların çoğunda hâlâ romatizmal kalp hastalığı bulunmasına karşın, cerrahi olarak düzeltilmiş ya da palyasyon uygulanmış doğumsal kalp lezyonuyla başvuranların sayısı giderek artmaktadır; anestezi yönetiminin temel amacı doğum ve doğum eyleminin getirdiği ek hemodinamik stresleri en aza indirmektir [[K7 s. 1648]]. Hastaların çoğu sistemik vasküler dirençteki (SVR) düşüşe verdikleri yanıta göre iki gruba ayrılır [[K7 s. 1648]]:</p>

  <div class="card">
    <p><strong>Gebelikte kardiyak hastaların hemodinamik sınıflaması:</strong></p>
    <ul>
      <li><strong>Grup 1 (Nöroaksiyel SVR düşüşünden yararlananlar):</strong> Mitral yetersizliği, aort yetersizliği, kronik kalp yetersizliği ve soldan sağa şantlı doğumsal lezyonlardır [[K7 s. 1648]]. Bu hastalar nöroaksiyel analjezi ve anestezinin yol açtığı sistemik vasküler direnç azalmasından yarar görürler, ancak aşırı sıvı verilmesinden yarar görmezler; spinal veya epidural sempatektomi hem önyükü hem artyükü düşürerek pulmoner konjesyonu hafifletir ve bazı olgularda kalp debisini artırabilir [[K7 s. 1648]].</li>
      <li><strong>Grup 2 (SVR ve venöz dönüş düşüşünü tolere edemeyenler):</strong> Aort darlığı, sağdan sola veya iki yönlü şantlı doğumsal lezyonlar ve primer pulmoner hipertansiyondur [[K7 s. 1648]]. Bu hastalarda venöz dönüş (önyük) veya artyükteki azalmalar genellikle kötü tolere edildiğinden saf intraspinal opioidler, sistemik ilaçlar, pudendal sinir blokları ve gerektiğinde genel anestezi ile daha güvenli yönetim sağlanır [[K7 s. 1648]].</li>
    </ul>
  </div>

  <p><strong>Amniyotik sıvı embolisi (AFE)</strong> yaklaşık her <code>20 000</code> doğumda bir görülen nadir fakat sıklıkla ölümcül bir komplikasyondur; bazı serilerde mortalite oranı <code>%86</code>'ya ulaşır ve ilk bir saatte mortalite <code>%50</code>'yi aşabilir [[K7 s. 1648]]. Doğum eylemi, vajinal doğum, sezaryen sırasında ya da postpartum dönemde ortaya çıkabilir; amniyotik sıvının maternal dolaşıma girişi normal doğum/sezaryen esnasında veya plasenta dekolmanı, plasenta previa ve uterus rüptürünü takiben uteroplasental zarlardaki herhangi bir açıklıktan gerçekleşir [[K7 s. 1648]]. Fetal artıkların mekanik etkilerine ek olarak amniyotik sıvıdaki çeşitli prostaglandinler ve lökotrienler de sendromun gelişiminde kilit rol oynadığından, kimyasal mediyatörlerin sistemik etkisini vurgulamak için "gebeliğin anafilaktoid sendromu" terimi önerilmiştir [[K7 s. 1648]].</p>

  <p>Hastalar tipik olarak ani takipne, siyanoz, şok ve yaygın kanamayla başvurur, nöbetler dahil mental durum değişiklikleri gelişebilir; tabloyu üç ana patofizyolojik süreç tetikler: (1) <strong>akut pulmoner emboli</strong>, (2) <strong>DİK</strong> ve (3) <strong>uterus atonisi</strong> [[K7 s. 1648–1649]]. Pulmoner ödem hem kardiyojenik hem nonkardiyojenik bileşen taşır ve akut sol ventrikül disfonksiyonu sıktır [[K7 s. 1649]]. Kesin tanı yalnızca maternal dolaşımda fetal elemanların gösterilmesiyle (çoğunlukla otopside ya da nadiren santral venöz kateterden amniyotik sıvı aspire edilerek) konulabilse de ani solunum sıkıntısı ve dolaşım kollapsı daima AFE düşündürmelidir; başlangıç tablosu akut pulmoner tromboemboli, venöz hava embolisi, ağır septisemi ya da preeklamptik hastada karaciğer rüptürü ve serebral kanamayı taklit edebilir [[K7 s. 1649]]. Tedavide KPR ve destek bakımı esastır; ancak fetüs doğurtulmadan kardiyak arrest gelişirse kapalı göğüs kompresyonlarının etkinliği en iyi olasılıkla sınırlı kalır çünkü supin pozisyonda aortokaval bası resüsitasyonu bozar, yana eğimli pozisyonda ise kompresyonların gücü düşer [[K7 s. 1649]]. Hızlı doğum hem maternal hem fetal sonuçları iyileştirdiğinden derhal acil sezaryen uygulanmalıdır [[K7 s. 1649]]. Resüsitasyon sonrasında invaziv hemodinamik izlem altında mekanik ventilasyon, sıvı resüsitasyonu ve inotroplar verilir; atoni oksitosin, metilergonovin ve prostaglandin F2α ile, koagülopati ise laboratuvar sonuçlarına göre trombosit ve pıhtılaşma faktörleriyle tedavi edilir [[K7 s. 1649]].</p>

  ${sekil('kl18d_kalp_afe', 'Gebelikte kalp hastalığı grupları ve amniyotik sıvı embolisi (AFE)', [
    'Grup 1 (MY, AY, KKY, L→R şant): nöroaksiyel sempatektomi preload/afterload düşürerek yarar sağlar.',
    'Grup 2 (AD, R→L şant, primer PHT): ↓ SVR kötü tolere edilir; saf intraspinal opioid veya GA seçilir.',
    'AFE (1:20 000): akut PE + DİK + uterus atonisi; doğum öncesi arrestte derhal acil sezaryen yapılır.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18d-pph">
  <h2>Postpartum kanama (PPH) tanı ve anestezik yönetimi</h2>
  <p class="intro">Doğum sonrası kan kaybının 500 mL'yi aşmasıyla tanımlanan postpartum kanamada etiyolojinin hızla saptanması, hipovolemide yeni nöroaksiyel bloktan kaçınılması ve basamaklı uterotonik ile cerrahi kontrol hayati önem taşır.</p>

  <p><strong>Postpartum kanama</strong> gelişmekte olan ülkelerde maternal mortalitenin önde gelen nedenidir, doğum sonrası kan kaybı <code>500 mL</code>'yi aştığında tanı konur ve doğuran kadınların <code>%4</code>'üne kadarını etkiler; sıklıkla doğumun üçüncü evresinin uzaması, preeklampsi, çoğul gebelik ve forseps doğumuyla ilişkilidir [[K7 s. 1649]]. En yaygın nedenler <strong>uterus atonisi</strong> (sıklıkla çoğul gebelik ve polihidramniyos gibi uterusun aşırı gerilmesine ya da doğum öncesinde tokolitik ajan kullanımına bağlı), plasenta retansiyonu, obstetrik laserasyonlar ve uterus inversiyonudur; daha seyrek olarak altta yatan bir pıhtılaşma bozukluğu da sorumlu olabilir [[K7 s. 1649]].</p>

  <p>Anesteziyolog venöz erişim, sıvı/kan resüsitasyonu ve vajina, serviks ile uterusun dikkatli muayenesi için anestezi sağlamak amacıyla davet edilir [[K7 s. 1650]]. Perineal laserasyonlar genellikle lokal anestezik infiltrasyonu veya pudendal sinir bloklarıyla onarılabilir [[K7 s. 1650]]. Önceki epidural veya spinal anesteziden kalan blok hastanın muayenesini kolaylaştırır; ancak yeterli konfor için bir opioid, azot protoksit veya her ikisiyle ek destek gerekebilir [[K7 s. 1650]]. Buna karşılık <strong>belirgin hipovolemi varlığında spinal veya epidural anestezi başlatmaktan kaçınılmalıdır</strong> [[K7 s. 1650]]. Retansiyone plasentanın elle çıkarılması, inverte uterusun yerine yerleştirilmesi veya büyük bir laserasyonun onarımı için ise genellikle genel anestezi gereklidir [[K7 s. 1650]].</p>

  <div class="card">
    <p><strong>Uterus atonisi ilaç protokolü ve cerrahi kontrol:</strong></p>
    <ul>
      <li><strong>Oksitosin:</strong> Uterus atonisinde <code>1 dakikada</code> yavaş <code>0,3–1 IU intravenöz</code> bolus uygulanır, ardından <code>5–10 IU/saat intravenöz</code> infüzyonla devam edilir [[K7 s. 1650]].</li>
      <li><strong>Metilergonovin ve prostaglandin F2α:</strong> <code>100 mL</code> serum fizyolojik içinde <code>0,2 mg</code> metilergonovin (10 dakikada intravenöz) ve intramüsküler <code>0,25 mg</code> prostaglandin F2α kullanılır [[K7 s. 1650]].</li>
      <li><strong>Cerrahi ve vasküler kontrol:</strong> Nadir olgularda acil laparotomi ve histerektomi gerekebilir; bununla birlikte internal iliak (hipogastrik) arterlerin erken ligasyonu veya radyolojik embolizasyonu histerektomiden kaçınmaya ve kan kaybını azaltmaya yardımcı olabilir [[K7 s. 1650]].</li>
    </ul>
  </div>

  <p class="atlas-not"><strong>Atlas notu:</strong> Kitap metilergonovini 0,2 mg IV (10 dk) olarak verir; güncel ürün bilgisi rutin IV kullanımı önermez, IM uygulamayı esas alır ve hipertansiyon/preeklampside kontrendike sayar. Kitaptaki 0,25 mg IM PGF2α, 15-metil PGF2α (karboprost) dozudur ve astımda bronkospazm riski nedeniyle kaçınılır.</p>

  ${sekil('kl18d_pph', 'Postpartum kanama (>500 mL): etiyoloji, anestezi seçimi ve uterotonikler', [
    'PPH (>500 mL, %4 sıklık): başlıca neden aşırı gerilme veya tokolitik kalıntısına bağlı uterus atonisidir.',
    'Belirgin hipovolemide yeni nöroaksiyel blok kontrendikedir; retansiyone plasenta ve uterus inversiyonu GA gerektirir.',
    'Atonide oksitosin (0,3–1 IU + 5–10 IU/sa), metilergonovin ve 0,25 mg IM PGF2α ile dirençte internal iliak ligasyon uygulanır.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18d-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">K7 Bölüm 41'deki komplike gebelik, preeklampsi/HELLP, hemoraji ve AFE konularına dayalı 3 adet beşli D/Y sorusu.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18d-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18d-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18d-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl18d-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <p><strong>Senaryo.</strong> 32. gebelik haftasındaki 34 yaşında preeklamptik gebe şiddetli baş ağrısı, epigastrik ağrı ve 172/114 mm Hg kan basıncı ile acil servise başvuruyor. Hastaya magnezyum sülfat (4 g yükleme + 2 g/saat) ve labetalol başlanıyor. İki saat sonra hafif ağrılı vajinal kanama ve ultrasonda retroplasental hematom şüphesi saptanıyor; trombosit sayısı 82 000/μL, fibrinojen 140 mg/dL ölçülüyor ve fetüs taşikardik seyrediyor.</p>
    <p><strong>Soru.</strong> Hastadaki klinik tabloları tanısal olarak yorumlayınız, acil sezaryen için anestezi yöntemini nasıl seçip yöneteceğinizi ve magnezyum sülfat ile pıhtılaşma bozukluğunun anestezi planını nasıl etkilediğini anlatınız.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Tanısal değerlendirme:</strong> 172/114 mm Hg KB, baş ağrısı, epigastrik ağrı ve trombosit 82 000/μL bulguları ağır preeklampsiyi (HELLP olasılığını) gösterir; ağrılı kanama, retroplasental hematom ve fibrinojen 140 mg/dL değeri ise akut abrupsiyo plasenta ve gelişmekte olan DİK tablosuna işaret eder [[K7 s. 1639, 1644]].</li>
    <li><strong>Yöntem seçimi (genel anestezi):</strong> Her ne kadar stabil koagülasyonda preeklampsi için spinal veya epidural uygun olsa da aktif abrupsiyo plasentaya bağlı hemodinamik instabilite riski ve fibrinojen &lt;150 mg/dL ile DİK/koagülopati gelişimi rejyonal anestezinin kontrendikasyonunu doğurur; bu nedenle genel anestezi altında acil sezaryen seçilir [[K7 s. 1639–1640, 1646]].</li>
    <li><strong>Hava yolu, hemodinami ve farmakoloji:</strong> Ağır preeklampside üst hava yolu ödemi başarısız entübasyon riskini artırır, zor hava yoluna hazırlanılır; intraarteriyel kateterle yakın KB izlemi yapılır [[K7 s. 1645–1647]]. Entübasyona hipertansif yanıtı baskılamak için IV labetalol (5–10 mg) veya kısa etkili nikardipin/klevidipin kullanılır [[K7 s. 1647]]. MgSO4 infüzyonu nondepolarizan kas gevşeticileri güçlendirdiğinden dozlar azaltılır ve PNS ile izlenir; hiporefleksi/solunum depresyonu gibi toksisite gelişirse 10 dakikada 1 g IV kalsiyum glukonat verilir [[K7 s. 1647]].</li>
    <li><strong>Kanama ve PPH/DİK hazırlığı:</strong> İki geniş damar yoluyla kriyopresipitat/fibrinojen, Taze Donmuş Plazma, eritrosit ve trombosit hazırlığı başlatılır; doğum sonrası atoni gelişirse IV oksitosin (ve preeklampside hipertansif metilergonovinden kaçınarak 0,25 mg IM karboprost) düşünülür [[K7 s. 1640, 1650]].</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Sınavda preeklampsi patofizyolojisindeki TXA2 / Endotelin-1 artışıyla PGI2 / NO azalması arasındaki dengesizliği ve abrupsiyo plasentada fibrinojen düşüşünün DİK ile bağlantısını netleştiriniz.</div>
  <div class="note plain"><b>Ek sorular.</b> Sınav yöneticisi bu hastada doğum sonrası ani siyanoz, kardiyovasküler kollaps ve durdurulamayan atoni eklenirse amniyotik sıvı embolisi (AFE) şüphesini ve arrest durumunda derhal acil doğum gerekliliğini sorabilir.</div>
</section>

<section class="wrap blk ders-sec" id="kl18d-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Umbilikal kord prolapsusunda acil GA sezaryene dek dik Trendelenburg/diz–göğüs ve gelen kısmı elle itme yapılır; makat sezaryende hapsolmuş baş için volatil ajan veya <code>50–100 mcg IV nitrogliserin</code> kullanılır [[K7 s. 1635–1637]].</li>
    <li>Plasenta previa (<code>%0,5</code>) ağrısız, abrupsiyo plasenta (<code>%1–2</code>) ise ağrılı/gizli kanamayla gelir ve ağır abrupsiyoda fibrinojen <code>&lt;150 mg/dL</code> düşerek DİK gelişir; uterus rüptürü epidural altında dahi ani karın ağrısı ve hipotansiyonla belirir [[K7 s. 1638–1640]].</li>
    <li>Koryoamniyonitte açık sepsis veya koagülopati yoksa antibiyotik sonrası rejyonal blok güvenlidir; preterm tokolizdeki terbutalin hipokalemi/taşikardi, MgSO4 ise gevşetici potansiyalizasyonu ve atoni riski yaratır [[K7 s. 1641–1643]].</li>
    <li>Preeklampside doğum için sürekli epidural ilk tercihtir (perfüzyonu <code>%75</code>'e kadar artırır); <code>MgSO4</code> terapötik aralığı <code>4–6 mEq/L</code> olup toksisite <code>10 dk'da 1 g IV kalsiyum glukonat</code>la tedavi edilir ve vazopresörler düşük doz verilir [[K7 s. 1646–1647]].</li>
    <li>AFE (<code>1:20 000</code>) akut PE + DİK + uterus atonisiyle seyreder ve arrestte acil sezaryen gerektirir; PPH'de (<code>&gt;500 mL</code>) hipovolemide yeni nöroaksiyel bloktan kaçınılarak oksitosin, metilergonovin ve PGF2α ile gerekirse internal iliak ligasyon yapılır [[K7 s. 1648–1650]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="18d"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/18c">← Önceki: Sezaryen anestezisi: rejyonal, genel ve acil sezaryen</a>
    <a href="#/dersler/klinik/18e">Sonraki: Fetal ve yenidoğan resüsitasyonu ve gebede non-obstetrik cerrahi →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl18d-1'] = soru(
    1,
    'Umbilikal kord prolapsusu, malprezentasyon ve antepartum kanama yönetimiyle ilgili aşağıdaki ifadelerden hangileri doğrudur?',
    'K7 Bölüm 41 · Obstetrik anestezi',
    [
      {
        t: 'Plasenta previa genellikle ağrılı vajinal kanama ve sert, hassas uterus palpasyonuyla başvururken abrupsiyo plasentada kanama tipik olarak ağrısızdır.',
        d: false,
        n: 'Yanlış. Plasenta previa tipik olarak ağrısız vajinal kanamayla gelir; ağrılı vajinal kanama ve uterus hassasiyeti ise abrupsiyo plasentanın özelliğidir [[K7 s. 1639]].'
      },
      {
        t: 'Umbilikal kord prolapsusunda canlı fetüs varsa genel anesteziyle acil sezaryen yapılana dek dik Trendelenburg/diz-göğüs pozisyonu ve gelen kısmın elle pelvise itilmesi gerekir.',
        d: true,
        n: 'Doğru. Amaç acil doğuma kadar kord üzerindeki kompresyonu hemen ortadan kaldırmaktır; fetüs canlı değilse vajinal doğuma bırakılır [[K7 s. 1635–1636]].'
      },
      {
        t: 'Sezaryen sırasında rejyonal anestezi altında fetal baş uterus içinde sıkışırsa uterusu gevşetmek için intravenöz 50–100 mcg nitrogliserin veya hızlı GA ile volatil ajan verilebilir.',
        d: true,
        n: 'Doğru. Her ikisi de hapsolmuş başın doğurtulmasını kolaylaştırmak için hızlı uterus gevşemesi sağlar [[K7 s. 1637]].'
      },
      {
        t: 'Doğum eyleminde kullanılan epidural analjezi çoğul gebelikte ikinci ikizin doğumunu her zaman geciktirir ve asit–baz durumunu bozar.',
        d: false,
        n: 'Yanlış. Rejyonal anestezi birinci ve ikinci bebek arasındaki süreyi kısaltabilir ve bazı çalışmalar epidural ile ikinci ikizin asit–baz durumunun iyileştiğini düşündürmektedir [[K7 s. 1638]].'
      },
      {
        t: 'Doğum eyleminde epidural analjezi kullanılıyor olsa dahi uterus rüptürü sıklıkla aniden başlayan sürekli karın ağrısı ve hipotansiyonla haber verir.',
        d: true,
        n: 'Doğru. Epidural analjezi bulunmasına karşın ani sürekli karın ağrısı ve açıklanamayan hipotansiyon uterus rüptürünü düşündürür ve acil laparotomi gerektirir [[K7 s. 1640]].'
      }
    ]
  );

  VERI.sorular['kl18d-2'] = soru(
    2,
    'PROM, koryoamniyonit, preterm doğum eylemi ve preeklampsi/HELLP yönetimiyle ilgili hangileri doğrudur?',
    'K7 Bölüm 41 · Obstetrik anestezi',
    [
      {
        t: 'Açık septisemi, trombositopeni veya koagülopati bulgusu olmayan ve antibiyotik tedavisi almış koryoamniyonitli gebelerde rejyonal anestezi genellikle sunulabilir.',
        d: true,
        n: 'Doğru. Koryoamniyonitte menenjit/epidural apse riski kanıtlara göre çok düşüktür; antibiyotik almış ve sepsis/koagülopatisi olmayan gebelerde rejyonal blok uygulanabilir [[K7 s. 1641]].'
      },
      {
        t: 'Preeklampsi patofizyolojisinde prostasiklin (PGI2) ve nitrik oksit üretimi aşırı artarken tromboksan A2 (TXA2) belirgin şekilde azalır.',
        d: false,
        n: 'Yanlış. Preeklampside vazokonstriktör TXA2 ve endotelin-1 üretimi artarken vazodilatör PGI2 ve nitrik oksit üretimi azalır [[K7 s. 1644]].'
      },
      {
        t: 'Preeklampsi tedavisinde kullanılan magnezyum sülfatın terapötik düzeyi 4–6 mEq/L olup toksisite geliştiğinde intravenöz kalsiyum glukonat (10 dk’da 1 g) ile tedavi edilir.',
        d: true,
        n: 'Doğru. Hiporefleksi, sedasyon, bulanık görme ve solunum/kardiyak depresyon gibi MgSO4 toksisitesi bulgularında antidot IV kalsiyum glukonattır [[K7 s. 1646–1647]].'
      },
      {
        t: 'Preeklamptik gebeler vazopresörlere dirençli olduklarından hipotansiyon geliştiğinde normalin iki katı dozda fenilefrin veya efedrin verilmelidir.',
        d: false,
        n: 'Yanlış. Preeklamptik hastalar vazopresörlere çok duyarlı olma eğilimindedir; bu nedenle hipotansiyon alışılmıştan daha küçük dozlarla tedavi edilmelidir [[K7 s. 1647]].'
      },
      {
        t: 'Gebeliğin 32. haftasından sonra tokolitik amaçla indometazin gibi NSAİİ’lerin verilmesi fetal duktal konstriksiyona ve oligohidramniyosa yol açabilir.',
        d: true,
        n: 'Doğru. Fetal duktal konstriksiyon ilaç kesilince genellikle düzelir ancak NSAİİ ilişkili fetal akut böbrek hasarı oligohidramniyos yapabilir [[K7 s. 1643]].'
      }
    ]
  );

  VERI.sorular['kl18d-3'] = soru(
    3,
    'Gebelikte kalp hastalığı, amniyotik sıvı embolisi (AFE) ve postpartum kanama (PPH) hakkında aşağıdakilerden hangileri doğrudur?',
    'K7 Bölüm 41 · Obstetrik anestezi',
    [
      {
        t: 'Ağır aort darlığı veya primer pulmoner hipertansiyonu olan gebeler nöroaksiyel sempatektomiye bağlı SVR ve önyük düşüşünü kötü tolere ederler.',
        d: true,
        n: 'Doğru. Grup 2 hastalar (AD, sağdan sola şant, primer PHT) saf intraspinal opioidler, sistemik ajanlar, pudendal blok ve gerekirse genel anestezi ile daha iyi yönetilir [[K7 s. 1648]].'
      },
      {
        t: 'Amniyotik sıvı embolisi akut pulmoner emboli, dissemine intravasküler koagülasyon (DİK) ve uterus atonisi üçlüsüyle seyreder.',
        d: true,
        n: 'Doğru. Bu üç patofizyolojik bileşen ani takipne, siyanoz, şok, sol ventrikül disfonksiyonu ve yaygın kanamadan sorumludur [[K7 s. 1648–1649]].'
      },
      {
        t: 'AFE nedeniyle fetüs doğurtulmadan önce kardiyak arrest gelişirse kapalı göğüs kompresyonları çok etkili olduğundan sezaryen doğum stabilizasyon sonrasına ertelenmelidir.',
        d: false,
        n: 'Yanlış. Aortokaval bası supinde KPR’yi bozar ve yan eğimde göğüs basısı zayıflar; hızlı doğum sonucu iyileştirdiğinden derhal acil sezaryen yapılmalıdır [[K7 s. 1649]].'
      },
      {
        t: 'Postpartum kanamada perineal laserasyonlar genellikle lokal anestezik infiltrasyonu veya pudendal sinir bloğuyla onarılabilir.',
        d: true,
        n: 'Doğru. Perineal laserasyon onarımı çoğunlukla lokal infiltrasyon ya da pudendal blokla yapılır; belirgin hipovolemide ise yeni spinal/epidural başlatılmaz [[K7 s. 1650]].'
      },
      {
        t: 'Dirençli postpartum kanamada internal iliak (hipogastrik) arterlerin erken ligasyonu veya embolizasyonu histerektomiden kaçınmaya ve kan kaybını azaltmaya yardımcı olabilir.',
        d: true,
        n: 'Doğru. Uterotoniklere yanıt vermeyen ağır kanamada erken internal iliak ligasyon ya da embolizasyon histerektomi gereksinimini önleyebilir [[K7 s. 1650]].'
      }
    ]
  );
})();
