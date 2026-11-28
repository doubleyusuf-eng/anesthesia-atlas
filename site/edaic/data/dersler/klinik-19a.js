(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/19a'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 19 · Ders 19a',
    baslik: 'Pediatrik anatomik–fizyolojik gelişim ve farmakolojik farklar',
    lede: 'Yenidoğan ve bebeklerde üst hava yolu anatomisi, solunum–kardiyovasküler olgunlaşma, termoregülasyon, böbrek/glukoz dengesi ile inhalasyon, intravenöz ajan ve kas gevşetici farmakokinetiği.',
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-solunum">Solunum ve üst hava yolu</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-kardiyo">Kardiyovasküler sistem</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-termo">Termoregülasyon, böbrek ve glukoz</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-farmako">PK/PD, inhalasyon ve IV ajanlar</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-kas">Kas gevşeticiler ve süksinilkolin</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-p1">Part I</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-p2">Part II</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-ozet">Özet</a>
</nav>

<section class="wrap blk ders-sec" id="kl19a-solunum">
  <h2>Solunum sistemi ve üst hava yolu anatomisi</h2>
  <p class="intro">Pediatrik anestezi yalnızca dozların ve ekipmanın küçültülmesi değildir; anestezi riski yaşla ters orantılıdır ve özellikle bebekler büyük çocuklara kıyasla belirgin daha yüksek morbidite ile mortalite riski taşır [[K7 s. 1672]].</p>

  <p>Pediatrik hastalar klinik açıdan yenidoğan (<code>0–1 ay</code>), bebek (<code>1–12 ay</code>), yeni yürümeye başlayan çocuk (<code>12–24 ay</code>) ve küçük çocuk (<code>2–12 yaş</code>) olarak sınıflanır ve her grubun anestezi gereksinimleri farklıdır [[K7 s. 1672]]. Temel pediatrik solunum–dolaşım fizyolojisi için <a href="#/dersler/fizyoloji/84">Fizyoloji 84</a> ve üst hava yolu anatomisi için <a href="#/dersler/anatomi/01c">Anatomi 01c</a> derslerine bakılabilir. Yenidoğan ve bebeklerde tip I kas liflerinin azlığı nedeniyle interkostal kaslar ve diyafram daha zayıftır; kaburgalar daha esnek, karın ise çıkıktır [[K7 s. 1673]].</p>

  <p>Alveoller yaklaşık <code>8 yaşında</code> tam olgunlaşır; küçük çocuklarda alveol sayısının ve boyutunun az olması akciğer kompliyansını düşürürken kıkırdak yapıdaki göğüs kafesi göğüs duvarını aşırı kompliyan kılar ve hava yolu direncini artırır [[K7 s. 1670, 1673]]. Bu zıtlık solunum işini artırıp kasları hızla yorar, inspirasyonda göğüs duvarının içe çökmesine ve ekspirasyonda rezidüel akciğer hacminin düşmesine yol açar [[K7 s. 1673]]. Sonuçta azalan fonksiyonel rezidüel kapasite (FRC) apne dönemlerinde oksijen rezervini daraltır ve erişkinlerdeki <code>3–4 mL/kg/dk</code>'ya karşılık <code>6–8 mL/kg/dk</code>'ya ulaşan oksijen tüketimiyle birleşerek bebekleri hızla atelektaziye ve hipoksemiye sürükler; kilogram başına tidal hacim ile ölü boşluk ise gelişim boyunca neredeyse sabittir [[K7 s. 1670, 1673]].</p>

  <p>Ayrıca erişkinlerin aksine yenidoğan ve bebeklerde hipoksik ve hiperkapnik solunum uyarı yanıtları henüz tam gelişmemiştir; bu nedenle hipoksi ve hiperkapni solunumu uyarmak yerine doğrudan deprese edebilir [[K7 s. 1673]]. Anatomik olarak yenidoğan ve bebeklerin başı ile dili oransal olarak daha büyüktür [[K7 s. 1673]]. Nazal pasajları daha dardır, larinksleri daha anterior ve yukarıdadır (glottis erişkindeki <code>C6</code> yerine <code>C4</code> vertebra düzeyindedir), epiglotları daha uzundur, adenoid ve tonsilleri daha belirgindir ve trakea ile boyunları daha kısadır [[K7 s. 1673, 1675]]. Bu anatomik özellikler yenidoğanların ve küçük bebeklerin yaklaşık <code>5 aylık</code> olana kadar zorunlu olarak burundan solumasına neden olur [[K7 s. 1670, 1673]]. <code>5 yaşın altındaki</code> çocuklarda hava yolunun en dar noktası glottis değil <strong>krikoid kıkırdaktır</strong> (erişkinde ses telleri/glottistir) [[K7 s. 1673]]. Çocuklarda trakea çapı çok daha küçük olduğundan yalnızca <code>1 mm</code>'lik mukoza ödemi bile trakeanın kesit alanında ve gaz akımında erişkine kıyasla daha büyük bir azalmaya yol açar [[K7 s. 1673]]. Ayrıca solunum sayısı yenidoğanda yüksektir ve ergenliğe kadar kademeli biçimde erişkin değerlerine düşer [[K7 s. 1673]].</p>

  ${sekil('kl19a_havayolu', 'Erişkin ve bebek üst hava yolunun sagittal anatomik karşılaştırması', [
    'Bebekte oransal olarak büyük baş/dil, dar nazal pasajlar (~5 aya zorunlu burun solunumu) ve C4 düzeyinde anterior larinks bulunur.',
    'Bebekte epiglot daha uzun, trakea ve boyun daha kısa, adenoid ve tonsiller daha belirgindir.',
    '<5 yaşta en dar nokta subglottik krikoid kıkırdaktır (erişkinde glottis); 1 mm ödem akımı dramatik düşürür.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19a-kardiyo">
  <h2>Kardiyovasküler sistem ve perioperatif risk dinamikleri</h2>
  <p class="intro">Yenidoğan ve bebeklerde sol ventrikülün olgunlaşmamış ve sert yapısı nedeniyle atım hacmi görece sabittir; bu durum kalp debisini doğrudan kalp hızına bağımlı kılar.</p>

  <p>İmmatür ve kompliyansı düşük sol ventrikül atım hacmini artırmayı sınırlandırdığından, bazal kalp hızı yenidoğan ve bebeklerde erişkinlerden yüksek olsa da vagal uyarı, aşırı anestezik dozu veya hipoksi kalp debisinde ani düşüşle birlikte ağır bradikardiyi hızla tetikler [[K7 s. 1670, 1675]]. Acil ya da uzun süreli cerrahi geçiren hasta bebekler hipotansiyona, asistoliye ve ameliyat içi ölüme ilerleyebilen bradikardi ataklarına özellikle duyarlı görünmektedir; kalıntı fetal dolaşımın varlığı ve güç venöz–arteriyel kanülasyon da yönetimi güçleştirir [[K7 s. 1675]].</p>

  <p>Yenidoğan ve bebeklerde sempatik sinir sistemi ile baroreseptör refleksleri henüz tam olgunlaşmamıştır [[K7 s. 1675–1676]]. Bebeğin kardiyovasküler sistemi eksojen katekolaminlere küntleşmiş yanıt verir; olgunlaşmamış kalp volatil anesteziklerin depresan etkilerine ve opioidlerin tetiklediği bradikardiye daha duyarlıdır [[K7 s. 1676]]. Hipovolemiye kompansatuvar vazokonstriksiyonla yanıt verme yeteneği de düşük olduğundan, yenidoğan ve bebeklerde intravasküler hacim kaybı sıklıkla <strong>taşikardi olmaksızın hipotansiyonla</strong> kendini gösterir [[K7 s. 1676]]. Ek olarak pediatrik hastalarda anestezi öncesindeki temel güvenlik ilkeleri arasında geçirilmiş viral solunum yolu enfeksiyonlarının ve ekstübasyon planının sorgulanması yer alır [[K7 s. 1671–1672]].</p>

  <div class="card">
    <p><strong>Tablo 42–1'den öne çıkan temel fizyolojik ve klinik başlıklar:</strong></p>
    <ul>
      <li><strong>Solunum ve hava yolu:</strong> Düşük akciğer kompliyansı, yüksek göğüs duvarı kompliyansı, azalmış FRC, yüksek metabolizma hızı (<code>6–8 mL/kg/dk</code>), belirgin adenoid/tonsiller ve yüksek hava yolu direnci [[K7 s. 1673–1675]].</li>
      <li><strong>Kardiyovasküler ve nörohumoral:</strong> Kalp hızına bağımlı kalp debisi, azalmış bazal kan basıncı, kompliyansı düşük sol ventrikül, kalıntı fetal dolaşım olasılığı ve güç venöz/arteriyel kanülasyon [[K7 s. 1674–1675]].</li>
      <li><strong>Klinik uyarılar (Temel Kavramlar):</strong> Cerrahiden önceki <code>2–4 hafta</code> içinde geçirilen viral enfeksiyon hırıltı, laringospazm, hipoksemi ve atelektazi riskini artırır; ekstübasyon ise laringospazmı önlemek için ya tam uyanıkken ya da derin anestezi altında yapılmalıdır (aradaki hafif düzlem en tehlikelidir) [[K7 s. 1671–1672]].</li>
    </ul>
  </div>

  <table class="tablo kl19a-tablo">
    <caption>Yaşa göre ortalama yaşamsal bulgular (Tablo 42–2; normal aralık bu değerlerden %25–50 sapabilir) [[K7 s. 1676]]</caption>
    <thead><tr><th>Yaş</th><th>Solunum sayısı (/dk)</th><th>Kalp hızı (/dk)</th><th>Sistolik / diyastolik KB (mm Hg)</th></tr></thead>
    <tbody>
      <tr><td>Yenidoğan</td><td>40</td><td>140</td><td>65 / 40</td></tr>
      <tr><td>12 ay</td><td>30</td><td>120</td><td>95 / 65</td></tr>
      <tr><td>3 yaş</td><td>25</td><td>100</td><td>100 / 70</td></tr>
      <tr><td>12 yaş</td><td>20</td><td>80</td><td>110 / 60</td></tr>
    </tbody>
  </table>

  ${sekil('kl19a_solunum_kardiyo', 'Yenidoğan ve bebekte solunum mekaniği ile hız bağımlı kalp debisi', [
    'Küçük ve az alveol + yumuşak göğüs duvarı → düşük FRC; VO2 6–8 mL/kg/dk olduğundan apnede hızla hipoksemi ve atelektazi gelişir.',
    'Olgunlaşmamış ventrikül atım hacmini sınırlar → kalp debisi kalp hızına bağımlıdır; hipovolemi taşikardisiz hipotansiyon yapabilir.',
    'Son 2–4 haftadaki viral enfeksiyon perioperatif hırıltı, laringospazm, hipoksemi ve atelektazi riskini artırır; ekstübasyon tam uyanık veya derin planda yapılmalıdır.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19a-termo">
  <h2>Metabolizma, sıcaklık regülasyonu, böbrek ve glukoz</h2>
  <p class="intro">Kilogram başına geniş vücut yüzey alanı, ince deri ve sınırlı böbrek–glikojen rezervi nedeniyle yenidoğanlarda ısı ve sıvı–glukoz yönetiminde hata payı son derece dardır.</p>

  <p>Pediatrik hastalarda kilogram başına yüzey alanı erişkinlerden büyüktür (vücut kitle indeksi daha düşüktür); oksijen tüketimi, CO2 üretimi, kalp debisi ve alveoler ventilasyon gibi metabolik parametreler ağırlıktan çok vücut yüzey alanıyla ilişkilidir [[K7 s. 1676]]. İnce deri, düşük subkütan yağ ve geniş yüzey alanı nedeniyle soğuk ameliyathane ortamına maruz kalma, oda sıcaklığında IV/irrigasyon sıvıları, nemlendirilmemiş anestezik gazlar ve anesteziklerin termoregülasyonu bozması hızla hipotermiye yol açar [[K7 s. 1670–1671, 1676]]. Hafif hipotermi bile anesteziden uyanmada gecikmeye, kardiyak aritmilere, solunum depresyonuna, <strong>pulmoner vasküler direnç artışına</strong> ve anesteziklerle kas gevşeticilere duyarlılığın artmasına neden olur [[K7 s. 1671, 1676–1677]]. Yenidoğanlar ısıyı başlıca <strong>kahverengi yağ metabolizmasıyla (titremesiz termogenez)</strong> ve hepatik oksidatif fosforilasyonu termojenik yöne kaydırarak üretir; ancak yağ depoları yetersiz olan prematüre ve hasta yenidoğanlarda bu mekanizma kısıtlıdır ve volatil anestezikler kahverengi yağ termogenezini baskılar [[K7 s. 1677]]. Ayrıca çocuklarda malign hipertermi ile intraoperatif hipotermi/hipertermi riski yüksek olduğundan vücut sıcaklığı yakından izlenmelidir [[K7 s. 1672]].</p>

  <p>Bu nedenle ısı koruması ameliyathane ortamının ısıtılmasıyla başlamalı, ısıtılmış ve nemlendirilmiş gazlar ile ısıtılmış IV ve irrigasyon sıvıları kullanılmalıdır [[K7 s. 1676]]. Böbrek ve metabolik olgunlaşma eksikliği de sıvı ve ilaç seçimini doğrudan belirler: prematürelerde azalmış kreatinin klirensi, bozulmuş sodyum tutulumu, glukoz atılımı ve bikarbonat geri emilimi sıvı–elektrolit dengesini kırılgan kılar; vücut büyüklüğüne göre böbrek işlevi genellikle <code>6. ayda</code> normale yaklaşsa da tam olgunlaşma <code>2 yaşına</code> dek uzayabilir [[K7 s. 1677]]. Küçük çocuklarda hata payı çok dar olduğu için tüm sıvılar ve ilaçlar programlanabilir infüzyon pompası ya da mikrodamla hazneli büret aracılığıyla verilmeli, gereksiz sıvı yükünü önlemek adına ilaçlar düşük ölü boşluklu hatlardan minimal yıkama ile itilmelidir [[K7 s. 1672, 1677]]. Ayrıca artmış gastroözofageal reflü eğilimi, immatür karaciğer konjugasyonu ve azalmış glikojen depoları nedeniyle özellikle prematürelerde, SGA bebeklerde, TPN alanlarda ve diyabetik anne bebeklerinde hipoglisemi riski yüksektir [[K7 s. 1677]].</p>

  <table class="tablo kl19a-tablo">
    <thead>
      <tr>
        <th>Organ sistemi</th>
        <th>Gelişimsel özellik ve zaman çizelgesi</th>
        <th>Klinik ve anestezik sonuç</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Böbrek işlevi</td>
        <td>Vücut büyüklüğüne göre genellikle <code>6. ayda</code> normale yaklaşır; ancak tam olgunlaşma <code>2 yaşına</code> dek gecikebilir [[K7 s. 1677]]</td>
        <td>Prematürelerde azalmış kreatinin klirensi, bozulmuş sodyum tutulumu, glukoz atılımı ve bikarbonat geri emilimi ile azalmış idrar seyreltme/konsantre etme yeteneği görülür [[K7 s. 1677]]</td>
      </tr>
      <tr>
        <td>Sıvı ve uygulama disiplini</td>
        <td>Küçük çocuklarda hata marjı çok dardır [[K7 s. 1672, 1677]]</td>
        <td>Programlanabilir infüzyon pompası veya mikrodamla hazneli büret kullanılmalı; ilaçlar gereksiz sıvı yükünü önlemek için düşük ölü boşluklu hatlardan sıvıyla itilerek verilmelidir [[K7 s. 1672]]</td>
      </tr>
      <tr>
        <td>Gastrointestinal &amp; Karaciğer</td>
        <td>Yenidoğanlarda gastroözofageal reflü olasılığı artmıştır ve karaciğer konjugasyonu immatürdür [[K7 s. 1677]]</td>
        <td>Regürjitasyon riski ve hepatik yolla metabolize edilen/konjuge edilen ilaçların yavaş temizlenmesi beklenmelidir [[K7 s. 1677, 1686]]</td>
      </tr>
      <tr>
        <td>Glukoz homeostazı</td>
        <td>Yenidoğanların glikojen depoları görece azalmıştır [[K7 s. 1677]]</td>
        <td>Hipoglisemi açısından en yüksek risk prematürelerde, gestasyon yaşına göre küçük (SGA) bebeklerde, total parenteral beslenme alanlarda ve diyabetik anne bebeklerindedir [[K7 s. 1677]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19a_termo_renal', 'Yenidoğan ısı kaybı, kahverengi yağ termogenezi, böbrek ve glukoz dengesi', [
    'Geniş yüzey alanı + ince deri → ısı kaybı; hafif hipotermi bile PVR artışı, aritmi, solunum depresyonu ve gecikmiş uyanma yapar.',
    'Kahverengi yağ (titremesiz termogenez) prematüre ve hasta yenidoğanda yetersizdir ve volatil ajanlarla inhibe edilir.',
    'Böbrek işlevi 6 ay–2 yaşta olgunlaşır; mikrodamla büret/programlı pompa ve düşük ölü boşluklu yıkama sıvı taşmasını önler.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19a-farmako">
  <h2>Pediatrik farmakokinetik, inhalasyon ve intravenöz ajanlar</h2>
  <p class="intro">Toplam vücut suyunun yüksekliği, düşük kas–yağ kütlesi, düşük plazma proteini bağlanması ve yüksek dakika ventilasyonu/FRC oranı çocuklarda ilaçların hem dağılımını hem de etki süresini belirgin biçimde değiştirir.</p>

  <p>Pediatrik ilaç dozları pratikte genellikle kilogram başına ayarlansa da büyük damar içi/ekstrasellüler kompartımanı, immatür karaciğer biyotransformasyonunu, yüksek organ kan akımını, azalmış protein bağlanmasını ve yüksek metabolizma hızını hesaba katan doğrusal olmayan <strong>allometrik dozlama</strong> da güçlü biçimde savunulmaktadır [[K7 s. 1677, 1683]]. Yenidoğan ve bebeklerde toplam vücut suyu (<code>%70–%75</code>) erişkinlere (<code>%50–%60</code>) göre oransal olarak yüksektir; yaşla su azalırken kas ve yağ artar [[K7 s. 1683]]. Bu nedenle suda çözünen birçok ilacın (örneğin kas gevşeticiler) dağılım hacmi geniştir ve kilogram başına başlangıç dozu genellikle daha yüksektir [[K7 s. 1683]]. Tersine, düşük yağ ve kas kütlesi yeniden dağılımı geciktirerek propofol ve fentanil gibi yağda çözünen ajanların klinik süresini uzatır [[K7 s. 1683]]. Yenidoğanlarda ayrıca düşük GFH, düşük hepatik kan akımı (karın içi basınç artışı ve abdominal cerrahiyle daha da azalır), bozulmuş tübüler/biliyer atılım ve immatür enzimler ilaç temizlenmesini yavaşlatır; lokal anestezikler (özellikle <strong>bupivakain</strong>) ile antibiyotiklerin plazma proteinlerine bağlanması da azaldığından serbest ilaç artışı sistemik toksisite riskini yükseltir [[K7 s. 1683]].</p>

  <p><strong>İnhalasyon anesteziklerinde</strong> daha büyük çocuklar ve erişkinlere kıyasla yenidoğan, bebek ve küçük çocukların alveoler ventilasyonu görece yüksek, FRC'si ise düşüktür; bu yüksek dakika ventilasyonu/FRC oranı alveoler anestezik konsantrasyonunun (<code>FA/FI</code>) hızla yükselmesine katkıda bulunarak beyne giden yüksek kan akımıyla birlikte inhalasyon indüksiyonunu hızlandırır [[K7 s. 1671, 1684]]. Üstelik volatil ajanların kan/gaz partisyon katsayıları yenidoğanlarda erişkinden düşük olduğundan indüksiyon süreleri daha da kısalır ancak kazara aşırı doz riski artar [[K7 s. 1684]]. Halojenli ajanların <strong>MAC değeri bebeklerde yenidoğanlara ve erişkinlere göre daha yüksektir; buna karşılık sevofluranda yenidoğanlar ile bebekler arasında MAC artışı gösterilemez</strong> ve azot protoksit çocuklarda sevofluran veya desfluranın MAC değerini diğer ajanlardaki kadar azaltmıyor görünür [[K7 s. 1671, 1684]].</p>

  <table class="tablo kl19a-tablo">
    <caption>Yaklaşık pediatrik MAC değerleri, % atm (Tablo 42–4) [[K7 s. 1684]]</caption>
    <thead><tr><th>Ajan</th><th>Yenidoğan</th><th>Bebek</th><th>Küçük çocuk</th><th>Erişkin</th></tr></thead>
    <tbody>
      <tr><td>Halotan</td><td>0,90</td><td>1,1–1,2</td><td>0,9</td><td>0,75</td></tr>
      <tr><td>Sevofluran</td><td>3,2</td><td>3,2</td><td>2,5</td><td>2</td></tr>
      <tr><td>İzofluran</td><td>1,6</td><td>1,8–1,9</td><td>1,3–1,6</td><td>1,2</td></tr>
      <tr><td>Desfluran</td><td>8–9</td><td>9–10</td><td>7–8</td><td>6</td></tr>
    </tbody>
  </table>

  <p>Yenidoğan ve bebek kan basıncı kompansatuvar vazokonstriksiyon/taşikardi yanıtlarının eksikliği ve immatür miyokardın depresanlara yüksek duyarlılığı nedeniyle volatillere çok duyarlıdır [[K7 s. 1684]]. Günümüzde nadiren kullanılan halotan kalbi katekolaminlere duyarlılaştırdığı için lokal anesteziklerdeki maksimum epinefrin dozunu kısıtlar; kardiyovasküler depresyon, bradikardi ve aritmi halotanla sevoflurandan daha sıktır; halotana bağlı karaciğer işlev bozukluğu puberte öncesi çocuklarda erişkinden çok daha nadirdir [[K7 s. 1684–1685]]. Volatiller bebeklerde ventilasyonu büyük çocuklardan daha çok deprese eder [[K7 s. 1685]]. Sevofluran ise halotana göre daha yüksek terapötik indekse sahiptir, kardiyak depresyon ve aritmisi daha seyrektir, indüksiyonda hava yolu iritasyonu/nefes tutma/laringospazm olasılığı düşüktür, ventilasyonu en az deprese eder ve çocuklarda florür nefrotoksisitesi bildirilmemiştir; bu nedenle pediatrik inhalasyon indüksiyonunda tercih edilen ajandır [[K7 s. 1671, 1685]]. Sevofluran ve desfluran sonrasında uyanma hızlıdır ancak her ikisi de özellikle küçük çocuklarda <strong>uyanma ajitasyonu veya deliryumla</strong> ilişkilidir; bu yüzden bazı klinisyenler sevofluran indüksiyonunun ardından idame için izoflurana geçer [[K7 s. 1685]].</p>

  <p>Bebek ve küçük çocuklarda büyük dağılım hacmi nedeniyle kilogram başına propofol gereksinimi erişkinden yüksektir; buna karşılık yoğun bakımdaki kritik hasta çocuklarda uzun süreli propofol sedasyonu mortaliteyle ilişkili propofol infüzyon sendromu nedeniyle önerilmez [[K7 s. 1685]]. Barbitüratlara duyarlı olan yenidoğanlarda tiyopental klirensi ve proteine bağlanması düşük olduğundan bebeklere göre daha düşük indüksiyon dozu (<code>3–4 mg/kg</code> vs <code>5–6 mg/kg</code>) tercih edilir [[K7 s. 1685–1686]]. Opioidler yenidoğanda daha potenttir; hepatik konjugasyon ve renal metabolit klirensi azaldığından morfin (özellikle tekrarlanan dozlarda) dikkatle kullanılmalıdır; büyük çocuklarda yüksek hepatik kan akımı biyotransformasyonu hızlandırır, remifentanil ise yüksek klirensine karşın erişkinle benzer eliminasyon yarı ömrü sunar [[K7 s. 1686]]. Damar yolu bulunmayan çocuklarda intranazal <code>1–2 mcg/kg</code> deksmedetomidin pratik bir sedasyon seçeneğidir [[K7 s. 1686]].</p>

  <table class="tablo kl19a-tablo">
    <thead>
      <tr>
        <th>İntravenöz ajan</th>
        <th>Pediatrik farmakokinetik fark</th>
        <th>Doz ve kritik güvenlik uyarısı</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Propofol</td>
        <td>Bebek ve küçük çocuklarda geniş dağılım hacmi, kısa eliminasyon yarı ömrü ve yüksek plazma klirensi [[K7 s. 1685]]</td>
        <td>Daha yüksek indüksiyon ve idame infüzyonu (<code>250 mcg/kg/dk</code>'ya kadar) gerekir; tek bolustan derlenme erişkinden farklı değil, infüzyondan sonra daha hızlı olabilir. YBÜ'de kritik hasta çocukta uzun süreli sedasyon <strong>propofol infüzyon sendromu</strong> (rabdomiyoliz, metabolik asidoz, hemodinamik instabilite, hepatomegali, çoklu organ yetmezliği; mortalite) nedeniyle önerilmez; erişkinde özellikle <code>&gt;5 mg/kg/saat</code> dozlarda bildirilmiştir [[K7 s. 1685]]</td>
      </tr>
      <tr>
        <td>Tiyopental</td>
        <td>Büyük çocuklarda daha kısa yarı ömür ve yüksek klirens; ancak yenidoğanlarda proteine bağlanma az, yarı ömür uzun ve klirens düşüktür [[K7 s. 1685–1686]]</td>
        <td>İndüksiyon dozu bebeklerde <code>5–6 mg/kg</code> iken barbitüratlara duyarlı olan yenidoğanlarda <code>3–4 mg/kg</code>'dır [[K7 s. 1686]]</td>
      </tr>
      <tr>
        <td>Opioidler (Morfin, Remifentanil)</td>
        <td>Opioidler yenidoğanda daha potenttir; CYP450 neonatal dönem sonunda olgunlaşır, morfin konjugasyonu ve renal metabolit klirensi yenidoğanda düşüktür [[K7 s. 1686]]</td>
        <td>Yenidoğanda morfin, özellikle tekrarlanan dozlarda, dikkatle kullanılmalıdır; remifentanil klirensi yenidoğan ve bebekte artmıştır ancak eliminasyon yarı ömrü erişkinle benzerdir [[K7 s. 1686]]</td>
      </tr>
      <tr>
        <td>Ketamin, Midazolam, Deksmedetomidin, Etomidat</td>
        <td>Ketamin yenidoğan/bebekte minimal farkla hafif yüksek doz isteyebilir, farmakokinetiği erişkinden belirgin farklı değildir; midazolam benzodiazepinler içinde en hızlı klirense sahip olsa da yenidoğanda klirensi belirgin düşüktür; etomidat &lt;10 yaşta yeterince çalışılmamıştır (büyük çocukta profili erişkine benzer) [[K7 s. 1686]]</td>
        <td>IV damar yolu olmayan çocuklarda sedasyon için deksmedetomidin intranazal yolla <code>1–2 mcg/kg</code> uygulanabilir [[K7 s. 1686]]</td>
      </tr>
    </tbody>
  </table>

  <p class="atlas-not"><strong>Atlas notu:</strong> Kitap Tablo 42–3'te aminofilinin terapötik düzeyini <code>10–20 mg/mL</code> yazar; doğrusu <code>10–20 mcg/mL</code>'dir [[K7 s. 1678]].</p>

  ${sekil('kl19a_inh_iv', 'Pediatrik farmakokinetik farklar: inhalasyon ve intravenöz ajanlar', [
    'Toplam su (%70–75) Vd’yi artırır; düşük kas/yağ lipofilik ilaç reddini geciktirir; azalmış protein bağlanması serbest bupivakaini yükseltir.',
    'Yüksek dakika ventilasyonu/FRC ve düşük kan/gaz katsayısı FA/FI’yi hızlandırır; sevofluranda yenidoğan–bebek arası MAC artışı yoktur ve tercih edilen indüksiyon ajanıdır.',
    'YBÜ’de uzun süreli propofol sedasyonu PRIS riski nedeniyle önerilmez; yenidoğan tiyopental dozu (3–4 mg/kg) bebeklerden (5–6 mg/kg) düşüktür.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19a-kas">
  <h2>Kas gevşeticiler ve pediatrik süksinilkolin güvenliği</h2>
  <p class="intro">Kısa dolaşım süresi tüm kas gevşeticilerin etkisini hızlandırır; ancak çocuklarda hayatı tehdit eden aritmi ve hiperkalemi riski nedeniyle rutin entübasyonda süksinilkolinden kaçınılır.</p>

  <p>Kuzey Amerika'da pediatrik indüksiyonda erişkinlere göre daha seyrek kas gevşetici kullanılır; çocukların çoğunda inhalasyon indüksiyonu ve IV kateter sonrası propofol, opioid veya lidokain kombinasyonlarıyla LMA ya da ETT yerleştirilir [[K7 s. 1686]]. Çocuklarda dolaşım süresinin kısa olması nedeniyle tüm kas gevşeticilerin etki başlangıcı erişkinlere göre <code>%50</code>'ye kadar daha hızlıdır [[K7 s. 1686]].</p>

  <p>Yenidoğanların nondepolarizan kas gevşeticilere yanıtı değişkendir: prematüre yenidoğanlarda immatür nöromüsküler kavşağın duyarlılığı artırdığı öne sürülse de (kanıtlanmamış), bunu konsantrasyonu azaltan orantısız büyük ekstrasellüler kompartıman (kanıtlanmış) dengeler [[K7 s. 1687]]. Bebekler genellikle büyük çocuklardan daha düşük nondepolarizan doz gerektirir (sisatrakuryum istisna olabilir), öte yandan büyük çocuklar ağırlık bazında atrakuryum gibi ajanlardan erişkinlerden yüksek doz isteyebilir [[K7 s. 1687]]. Karaciğer işlevi immatür olan yenidoğanda başlıca hepatik metabolizmayla temizlenen <code>rokuronyum</code>, <code>vekuronyum</code> ve <code>pankuronyum</code>un etkisi uzarken, karaciğerden bağımsız yıkılan <code>atrakuryum</code> ve <code>sisatrakuryum</code> kısa işlemler geçiren küçük bebeklerde dahi güvenilir biçimde kısa–orta etki süresi sergiler [[K7 s. 1687–1688]]. Müsküler distrofiye bağlı skolyozu olan çocuklar kardiyak aritmilere ve süksinilkolinin istenmeyen etkilerine (hiperkalemi, miyoglobinüri, süreğen kas kontraktürü) yatkındır [[K7 s. 1672]].</p>

  <table class="tablo kl19a-tablo">
    <caption>Yaklaşık ED95 (uyarılmış seğirmeyi %95 baskılayan doz), N2O/O2 anestezisinde, mg/kg (Tablo 42–5) [[K7 s. 1686–1687]]</caption>
    <thead><tr><th>Ajan</th><th>Bebek</th><th>Çocuk</th></tr></thead>
    <tbody>
      <tr><td>Süksinilkolin</td><td>0,7</td><td>0,4</td></tr>
      <tr><td>Atrakuryum</td><td>0,25</td><td>0,35</td></tr>
      <tr><td>Sisatrakuryum</td><td>0,05</td><td>0,06</td></tr>
      <tr><td>Rokuronyum</td><td>0,25</td><td>0,4</td></tr>
      <tr><td>Vekuronyum</td><td>0,05</td><td>0,08</td></tr>
      <tr><td>Pankuronyum</td><td>0,07</td><td>0,09</td></tr>
    </tbody>
  </table>

  <div class="card">
    <p><strong>Süksinilkolin güvenlik kuralları, rokuronyum ve kas bloğunun geri döndürülmesi:</strong></p>
    <ul>
      <li><strong>Süksinilkolin dozları:</strong> Çocuk ve erişkinlerde IV <code>1–1,5 mg/kg</code> en hızlı başlangıcı sağlarken, bebeklere kilogram başına daha büyük dağılım hacmi yüzünden <code>2–3 mg/kg IV</code> verilir (vücut yüzey alanına göre hesaplandığında fark kaybolur) [[K7 s. 1686]]. Damar yolu yoksa tam mide gibi acillerde <code>4–6 mg/kg IM süksinilkolin</code> (+ <code>0,02 mg/kg IM atropin</code>) ya da orta hatta <code>2 mg/kg intralingual</code> yol kullanılabilir [[K7 s. 1688]].</li>
      <li><strong>Ağır komplikasyonlar ve rutin yasağı:</strong> Çocuklar süksinilkoline bağlı kardiyak aritmiler, <strong>hiperkalemi</strong>, rabdomiyoliz, miyoglobinemi, masseter spazmı ve malign hipertermiye erişkinlerden çok daha yatkındır (özellikle müsküler distrofiye bağlı skolyozu olanlar!) [[K7 s. 1671–1672, 1687]]. Çocukta süksinilkolin sonrası kardiyak arrest gelişirse derhal hiperkalemi tedavisine başlanmalı ve gerekirse kardiyopulmoner baypas dâhil uzun resüsitasyon yürütülmelidir [[K7 s. 1671, 1688]]. Ön atropin olmadan ilk dozda derin bradikardi ve sinüs düğümü arresti gelişebildiğinden çocuklarda süksinilkolin öncesi <strong>en az 0,1 mg atropin</strong> verilir [[K7 s. 1671, 1688]]. Bu nedenlerle çocuk ve ergenlerde rutin elektif entübasyonda süksinilkolinden kaçınılır; genel kabul gören IV endikasyonlar "dolu" mide hızlı seri indüksiyonu ve pozitif basınçlı ventilasyona yanıt vermeyen <strong>laringospazmdır</strong> [[K7 s. 1688]].</li>
      <li><strong>Rokuronyum ve geri döndürme:</strong> En hızlı başlayan nondepolarizan olduğu için rutin pediatrik IV entübasyonda <code>0,6 mg/kg rokuronyum</code> tercih edilir; hızlı seri indüksiyonda uzun etki süresi (<code>90 dk</code>'ya kadar) sorun değilse <code>0,9–1,2 mg/kg</code> kullanılır ve intramüsküler çalışılmış tek nondepolarizan olarak <code>1,0–1,5 mg/kg IM</code> (etki <code>3–4 dk</code>) verilebilir [[K7 s. 1688]]. Nöromüsküler blok mutlaka periferik sinir stimülatörüyle izlenmelidir; eskiden neostigmin (<code>0,03–0,07 mg/kg</code>) veya edrofonyum (<code>0,5–1 mg/kg</code>) + glikopirolat (<code>0,01 mg/kg</code>) ya da atropin (<code>0,01–0,02 mg/kg</code>) kullanılırken, günümüzde rokuronyum ve vekuronyum için özgül antagonist <strong>sugammadeks</strong> tercih edilen ajandır [[K7 s. 1688]].</li>
    </ul>
  </div>

  <p class="atlas-not"><strong>Atlas notu:</strong> Kitap (s. 1672) müsküler distrofiye bağlı skolyozlu hastaların "malign hipertansiyona" yatkın olduğunu yazar; bu bir baskı hatasıdır, doğrusu malign hipertermidir [[K7 s. 1672]].</p>

  ${sekil('kl19a_kasgevsetici', 'Pediatrik kas gevşeticiler: süksinilkolin kısıtlamaları ve rokuronyum seçimi', [
    'Tüm kas gevşeticilerin başlangıcı kısa dolaşım süresiyle %50’ye dek hızlanır; bebekte süksinilkolin dozu 2–3 mg/kg (Vd büyük) şeklindedir.',
    'Rutin elektif çocuk entübasyonunda süksinilkolin kullanılmaz (hiperkalemik arrest; sinüs arresti için önce en az 0,1 mg atropin); genel kabul gören endikasyonlar dolu mide RSI ve PBV’ye yanıtsız laringospazmdır.',
    'Rokuronyum (0,6 rutin; 0,9–1,2 RSI; 1,0–1,5 IM) ve yenidoğanda non-hepatik atrakuryum/sisatrakuryum öne çıkar; sugammadeks tercih edilen geri döndürücüdür.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19a-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">K7 Bölüm 42'deki pediatrik anatomi–fizyoloji, inhalasyon/IV ajanlar ve kas gevşetici farklılıklarına dayalı 3 adet beşli D/Y sorusu.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19a-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19a-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl19a-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <p><strong>Senaryo.</strong> 4 haftalık, 3,2 kg ağırlığındaki bir yenidoğan acil inguinal herni onarımı için ameliyata alınıyor. Ameliyathane sıcaklığı 20°C olarak ölçülüyor ve hastada önceden damar yolu bulunmuyor. İnhalasyon indüksiyonu planlanıyor.</p>
    <p><strong>Soru.</strong> Bu yenidoğanda solunum, hava yolu, kardiyovasküler sistem ve termoregülasyon açısından başlıca fizyolojik kırılganlıkları açıklayarak inhalasyon anestezisi, ısı koruması ve olası bir kas gevşetici gereksinimi durumunda ajan seçiminizi anlatınız.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Hava yolu ve solunum kırılganlığı:</strong> Yenidoğanda büyük baş/dil, C4 düzeyinde anterior larinks, uzun epiglot ve en dar yer olan krikoid kıkırdak vardır; ~5 aya dek zorunlu burun solunumu yapar [[K7 s. 1673]]. Zayıf diyafram/interkostaller ve kompliyan göğüs kafesi nedeniyle FRC düşüktür; 6–8 mL/kg/dk yüksek O2 tüketimi ve hipoksinin solunumu deprese etmesi yüzünden apnede hızla hipoksemi gelişir [[K7 s. 1673]].</li>
    <li><strong>Kardiyovasküler yönetim:</strong> Sert sol ventrikül atım hacmini sabitlediği için kalp debisi doğrudan kalp hızına bağımlıdır; olgunlaşmamış baroreseptörler ve zayıf kompansatuvar vazokonstriksiyon nedeniyle hipovolemi taşikardi olmadan hipotansiyonla seyreder, vagal uyarı veya hipokside hızla bradikardi–asistoli gelişebilir [[K7 s. 1675–1676]].</li>
    <li><strong>Isı ve metabolik koruma:</strong> 20°C ortam, oda sıcaklığı sıvılar ve kuru gazlar hızla hipotermiye yol açar; kahverengi yağ termogenezi yenidoğanda sınırlıdır ve volatillerce baskılanır; hafif hipotermi bile PVR artışı, aritmi, solunum depresyonu ve gecikmiş uyanmaya neden olur [[K7 s. 1671, 1676–1677]]. Sıcaklık izlenmeli, ortam/gaz/sıvılar ısıtılmalı ve glikojen deposu sınırlı olduğundan hipoglisemi izlenmelidir [[K7 s. 1672, 1677]].</li>
    <li><strong>İnhalasyon ve farmakolojik seçim:</strong> Yüksek dakika ventilasyonu/FRC ve düşük kan/gaz katsayısı nedeniyle FA/FI hızla yükselip aşırı doz riski oluşturur; sevofluran yenidoğan–bebek arası MAC artışı göstermemesi ve minimal hava yolu/kardiyak depresyonu nedeniyle tercih edilir [[K7 s. 1671, 1684–1685]]. Suda çözünen ilaçların Vd'si geniştir (%70–75 toplam su); hepatik klirens immatür olduğundan kısa işlemde karaciğerden bağımsız atrakuryum veya sisatrakuryum tercih edilebilir ve rutin entübasyonda süksinilkolinden kaçınılır (verilecekse önceden ≥0,1 mg atropin şarttır) [[K7 s. 1683, 1687–1688]].</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Sınavda bebek hava yolunun erişkinden 5 temel anatomik farkını (büyük baş/dil, zorunlu burun solunumu, C4 anterior larinks, uzun epiglot, krikoid darlığı) ve sevofluranın MAC istisnasını net sayınız.</div>
  <div class="note plain"><b>Ek sorular.</b> Sınav yöneticisi süksinilkolin sonrası kardiyak arrest gelişen bir çocukta ilk tedavinin ne olduğunu (hiperkalemi tedavisi + uzun KPR/KPB) veya YBÜ'de propofol infüzyon sendromunun bulgularını sorabilir.</div>
</section>

<section class="wrap blk ders-sec" id="kl19a-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Yenidoğanlar <code>~5 aya</code> dek zorunlu burun solunumu yapar, <code>&lt;5 yaşta</code> en dar nokta <strong>krikoid kıkırdaktır</strong> ve düşük FRC + <code>6–8 mL/kg/dk</code> VO2 nedeniyle apnede hızla desatüre olurlar; hipoksi/hiperkapni solunumu deprese edebilir [[K7 s. 1670, 1673]].</li>
    <li>Olgunlaşmamış sol ventrikülde atım hacmi sabit olduğundan kalp debisi <strong>kalp hızına bağımlıdır</strong>; bradikardi hızla asistoliye ilerler ve hipovolemi taşikardisiz hipotansiyon verebilir [[K7 s. 1675–1676]].</li>
    <li>Geniş yüzey alanı hipotermiyi kolaylaştırır (↑ PVR, aritmi, gecikmiş uyanma); kahverengi yağ termogenezi volatillerle baskılanır, böbrek <code>6 ay–2 yaşta</code> olgunlaşır ve ilaçlar düşük ölü boşluklu hatla verilir [[K7 s. 1671–1672, 1677]].</li>
    <li>Yüksek toplam su (<code>%70–%75</code>) suda çözünen ilaçların Vd'sini büyütür; sevofluran yenidoğan–bebek arası MAC artışı göstermeyen tek ajandır ve inhalasyon indüksiyonunda seçilir; YBÜ'de uzun süreli propofol sedasyonu PRIS riski nedeniyle önerilmez [[K7 s. 1683–1685]].</li>
    <li>Süksinilkolin rutin çocuk entübasyonunda kullanılmaz (hiperkalemi, rabdomiyoliz, sinüs arresti → ≥0,1 mg atropin; IV endikasyon: dolu mide RSI, PBV’ye yanıtsız laringospazm); bebek dozu <code>2–3 mg/kg</code>, rokuronyum <code>0,6–1,2 mg/kg</code> ve geri döndürmede sugammadeks öne çıkar [[K7 s. 1686–1688]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="19a"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/18e">← Önceki: Fetal ve yenidoğan resüsitasyonu ve gebede non-obstetrik cerrahi</a>
    <a href="#/dersler/klinik/19b">Sonraki: Pediatrik risk, preoperatif hazırlık, indüksiyon ve hava yolu →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl19a-1'] = soru(
    1,
    'Yenidoğan ve bebeklerde solunum, üst hava yolu ve kardiyovasküler gelişim hakkında aşağıdaki ifadelerden hangileri doğrudur?',
    'K7 Bölüm 42 · Pediatrik anestezi',
    [
      {
        t: '5 yaşın altındaki çocuklarda hava yolunun en dar noktası glottik açıklık (ses telleri) değil, subglottik krikoid kıkırdaktır.',
        d: true,
        n: 'Doğru. <5 yaşta hava yolunun en dar yeri krikoid kıkırdaktır; erişkinlerde ise vokal kordlar/glottistir [[K7 s. 1673]].'
      },
      {
        t: 'Yenidoğan ve bebeklerde hipoksi ve hiperkapni erişkinlerde olduğu gibi dakika ventilasyonunu güçlü biçimde artırarak solunumu korur.',
        d: false,
        n: 'Yanlış. Yenidoğan ve bebeklerde hipoksik ve hiperkapnik ventilatuvar uyarı yanıtları tam gelişmemiştir; erişkinlerin aksine hipoksi ve hiperkapni solunumu deprese edebilir [[K7 s. 1673]].'
      },
      {
        t: 'Yenidoğanlarda immatür ve kompliyansı düşük sol ventrikül nedeniyle atım hacmi görece sabit olup kalp debisi büyük ölçüde kalp hızına bağımlıdır.',
        d: true,
        n: 'Doğru. Bu nedenle vagal uyarı, hipoksi veya aşırı anestezik dozu hızla bradikardiye ve ciddi kalp debisi düşüşüne yol açar [[K7 s. 1670, 1675]].'
      },
      {
        t: 'Yenidoğan ve bebeklerde glottis, erişkinlerde olduğu gibi C6 vertebra düzeyindedir.',
        d: false,
        n: 'Yanlış. Bebekte larinks daha anterior ve yukarıdadır: glottis C4 düzeyindedir, erişkinde C6 [[K7 s. 1673]].'
      },
      {
        t: 'Hafif dereceli hipotermi yenidoğanlarda pulmoner vasküler direnci belirgin biçimde düşürerek anesteziden uyanmayı hızlandırır.',
        d: false,
        n: 'Yanlış. Hafif hipotermi bile pulmoner vasküler direnci artırır, anesteziden uyanmayı geciktirir, aritmilere ve ilaç duyarlılığı artışına yol açar [[K7 s. 1671, 1676–1677]].'
      }
    ]
  );

  VERI.sorular['kl19a-2'] = soru(
    2,
    'Pediatrik hastalarda farmakokinetik farklılıklar, inhalasyon ajanları ve intravenöz anestezikler hakkında hangileri doğrudur?',
    'K7 Bölüm 42 · Pediatrik anestezi',
    [
      {
        t: 'Yenidoğanlarda toplam vücut suyu (%70–%75) erişkinlere göre daha yüksek olduğu için suda çözünen ilaçların dağılım hacmi (Vd) küçüktür.',
        d: false,
        n: 'Yanlış. Yüksek toplam vücut suyu nedeniyle suda çözünen birçok ilacın (örneğin kas gevşeticilerin) dağılım hacmi yenidoğan ve bebeklerde oransal olarak daha BÜYÜKTÜR [[K7 s. 1683]].'
      },
      {
        t: 'Diğer halojenli ajanların aksine sevofluranın MAC değerinde yenidoğanlar ile bebekler arasında bir artış gösterilememiştir.',
        d: true,
        n: 'Doğru. Diğer halojenlilerde MAC bebekte yenidoğandan yüksekken sevofluranda bu artış görülmez; yüksek terapötik indeksiyle indüksiyonda tercih edilir [[K7 s. 1671, 1684–1685]].'
      },
      {
        t: 'Yenidoğanlarda lokal anesteziklerin (özellikle bupivakain) plazma proteinlerine bağlanması azaldığından serbest ilaç artışı sistemik toksisite riskini yükseltebilir.',
        d: true,
        n: 'Doğru. Azalmış protein bağlanması serbest bupivakain fraksiyonunu artırarak toksisite riskini yükseltir [[K7 s. 1683]].'
      },
      {
        t: 'Tiyopental indüksiyon dozu bebeklerde 5–6 mg/kg iken barbitüratlara duyarlılığı yüksek ve klirensi bozuk yenidoğanlarda 3–4 mg/kg’dır.',
        d: true,
        n: 'Doğru. Büyük çocuklar erişkine göre yüksek tiyopental dozu isterken yenidoğanlarda proteine bağlanma az ve yarı ömür uzun olduğundan doz düşüktür [[K7 s. 1685–1686]].'
      },
      {
        t: 'Propofol, hızlı metabolize edildiği için yoğun bakım ünitesindeki kritik hasta çocuklarda 5 mg/kg/saat üzerindeki dozlarda uzun süreli sedasyon için ilk seçenektir.',
        d: false,
        n: 'Yanlış. Yoğun bakımda kritik hasta çocuklarda uzun süreli propofol sedasyonu mortaliteyle ilişkili propofol infüzyon sendromu (rabdomiyoliz, asidoz, çoklu organ yetmezliği) nedeniyle önerilmez; >5 mg/kg/saat dozlar erişkin olgularda vurgulanır [[K7 s. 1685]].'
      }
    ]
  );

  VERI.sorular['kl19a-3'] = soru(
    3,
    'Çocuklarda nöromüsküler bloker kullanımı ve süksinilkolin güvenliğiyle ilgili aşağıdaki ifadelerden hangileri doğrudur?',
    'K7 Bölüm 42 · Pediatrik anestezi',
    [
      {
        t: 'Bir çocukta süksinilkolin uygulamasının hemen ardından kardiyak arrest gelişirse yalnız standart adrenalin yeterlidir; hiperkalemi tedavisi laboratuvar sonucuna bırakılmalıdır.',
        d: false,
        n: 'Yanlış. Süksinilkolin sonrası kardiyak arrest gelişen bir çocukta derhal hiperkalemi tedavisine başlanmalı ve gerekirse KPB dâhil uzun resüsitasyon uygulanmalıdır [[K7 s. 1671, 1688]].'
      },
      {
        t: 'Çocuklarda dolaşım süresi erişkinlere göre daha kısa olduğu için tüm kas gevşeticilerin etki başlangıcı %50’ye kadar daha hızlıdır.',
        d: true,
        n: 'Doğru. Kısa dolaşım zamanı tüm kas gevşeticilerde başlangıç gecikmesini %50’ye kadar azaltır [[K7 s. 1686]].'
      },
      {
        t: 'Çocuklarda rutin elektif entübasyonlarda ilk tercih süksinilkolindir ve öncesinde atropin verilmesine hiç gerek yoktur.',
        d: false,
        n: 'Yanlış. Hiperkalemi, aritmi, rabdomiyoliz ve MH riski nedeniyle rutin elektif entübasyonda süksinilkolinden kaçınılır; verilecekse sinüs arrestini önlemek için önceden ≥0,1 mg atropin uygulanır [[K7 s. 1671, 1687–1688]].'
      },
      {
        t: 'Bebeklerde dağılım hacminin kilogram başına büyük olması nedeniyle intravenöz süksinilkolin dozu 2–3 mg/kg (büyük çocukta 1–1,5 mg/kg) olarak uygulanır.',
        d: true,
        n: 'Doğru. Doz vücut yüzey alanına göre hesaplandığında ise bebek ile büyük çocuk arasındaki bu fark ortadan kalkar [[K7 s. 1686]].'
      },
      {
        t: 'Yenidoğanlarda karaciğer işlevi immatür olduğundan hepatik metabolizmaya bağımlı rokuronyum ve vekuronyum yerine atrakuryum veya sisatrakuryum kısa işlemlerde daha öngörülebilir etki süresi sağlar.',
        d: true,
        n: 'Doğru. Atrakuryum ve sisatrakuryum hepatik biyotransformasyondan bağımsızdır ve genç bebeklerde kısa–orta süreyi güvenilir biçimde korur [[K7 s. 1687–1688]].'
      }
    ]
  );
})();
