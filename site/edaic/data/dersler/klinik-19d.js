(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/19d'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 19 · Ders 19d',
    baslik: 'Yenidoğan cerrahi acilleri ve özel pediatrik durumlar',
    lede: 'Prematürite, ROP ve PCA apne eşikleri, malrotasyon/volvulus, CDH ve TEF hava yolu stratejileri, omfalosel/gastroşizis silo kriterleri, pilor stenozu, krup–epiglottit–yabancı cisim, tonsillektomi kanaması, Trizomi 21, kistik fibrozis ve skolyoz.',
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-prematurite">Prematürite ve volvulus</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-cdh-tef">CDH ve TEF</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-karin">Gastroşizis, omfalosel ve pilor</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-havayolu-kbb">Krup, epiglottit ve KBB</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-sendrom">Down, CF ve skolyoz</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-p1">Part I</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-p2">Part II</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-ozet">Özet</a>
</nav>

<section class="wrap blk ders-sec" id="kl19d-prematurite">
  <h2>Prematürite, retinopati (ROP), postoperatif apne ve malrotasyon/volvulus</h2>
  <p class="intro">37. gebelik haftasından önce doğan prematüre yenidoğanlarda organ immatüritesi hava yolu, sıvı, oksijen titrasyonu, sıcaklık ve postoperatif apne izleminde katı eşikler gerektirirken; orta bağırsak volvulusu yüksek mortaliteli gerçek bir cerrahi acildir.</p>

  <p><strong>Prematürite</strong>, <code>37. gebelik haftasından</code> önce doğum olarak tanımlanır ve yaşa göre düzeltilmiş ağırlığı <code>5. persentilin</code> altında olan term veya prematüre bebeği ifade eden <strong>gebelik yaşına göre küçük (SGA)</strong> kavramından farklıdır [[K7 s. 1710]]. Sıklıkla <code>&lt;1000 g</code> ağırlığındaki prematürelerde hiyalen membran hastalığı/RDS (eksojen sürfaktanla etkili tedavi edilir), apne atakları, bronkopulmoner displazi (BPD), şant nedeniyle pulmoner ödem ve kalp yetersizliğine yol açabilen patent duktus arteriyozus (PDA), şok/hipoksiye ikincil nekrotizan enterokolit (NEK), enfeksiyon, hipotermi, intrakraniyal kanama, kernikterus ve artmış konjenital anomali sıklığı görülür [[K7 s. 1710]].</p>

  <p>Retinanın fibrovasküler proliferasyonu sonucu ilerleyici görme kaybına yol açan <strong>prematüre retinopatisi (ROP)</strong> açısından güncel kanıtlar, tek başına yüksek oksijen basıncından çok <strong>dalgalanan oksijen düzeylerinin</strong> daha zararlı olabileceğini düşündürmektedir [[K7 s. 1710]]. ROP için ayrıca solunum sıkıntısı, apne, mekanik ventilasyon, hipoksi, hiperkarbi, asidoz, kalp hastalığı, bradikardi, enfeksiyon, TPN, anemi ve çoklu kan transfüzyonu gibi başka major risk etkenlerinin de bulunması gerekir [[K7 s. 1710]]. Özellikle postkonsepsiyonel yaşı (PCA) <code>44 haftadan</code> küçük bebeklerde oksijenasyon sürekli izlenmeli, yenidoğanlardaki normal <code>60–80 mm Hg PaO2</code> aralığını aşmamak için oksijen hava ile karıştırılmalıdır; aşırı yüksek inspiratuvar oksijen ayrıca kronik akciğer hastalığına da zemin hazırlar [[K7 s. 1710–1711]]. Prematürelerde anestezik gereksinim azalmıştır ve saf volatil tekniklerin miyokard depresyonu yaptığı düşünüldüğünden <strong>opioid temelli anesteziler</strong> sıkça tercih edilir [[K7 s. 1711]]. Ek olarak sık kan transfüzyonu alan immünsüprese prematürelerde transfüzyon kaynaklı CMV enfeksiyonunu önlemek için yalnızca <strong>lökositleri azaltılmış eritrosit süspansiyonu</strong> verilmelidir [[K7 s. 1711]].</p>

  <p><strong>Anestezi sonrası apne izlemi:</strong> Cerrahi sırasında <strong>PCA <code>&lt;50 hafta</code></strong> (bazı otoritelerde <code>&lt;60 hafta</code>) olan prematüre bebekler postoperatif <code>24 saate</code> dek obstrüktif ve santral apne ataklarına yatkındır; hatta term bebeklerde bile genel anestezi sonrası nadir apne görülebilir [[K7 s. 1711]]. Apne risk etkenleri doğumda düşük gestasyon yaşı, <strong>anemi (<code>&lt;%30</code>)</strong>, hipotermi, sepsis ve nörolojik anormalliklerdir; <strong>İV kafein (<code>10 mg/kg</code>)</strong> veya aminofilin riski azaltabilir [[K7 s. 1711]]. Bu nedenle elektif (özellikle günübirlik) girişimler PCA <strong>en az <code>50 haftaya</code></strong> ulaşana dek (apne veya BPD öyküsünde <code>6 aylık</code> semptomsuz dönem) ertelenmelidir; cerrahi daha erken zorunluysa PCA <code>&lt;50 haftadaki</code> bebeklerde <strong>postoperatif <code>12–24 saat</code> puls oksimetri izlemi zorunludur</strong>, PCA <code>50–60 hafta</code> arasındaki bebekler ise PACU'da <strong>en az <code>2 saat</code></strong> yakından gözlenmelidir [[K7 s. 1711]].</p>

  <p><strong>İntestinal malrotasyon ve orta bağırsak volvulusu:</strong> Bağırsağın superior mezenterik arter (SMA) çevresinde anormal dönüşüne izin veren malrotasyon yaklaşık <code>1:500</code> canlı doğumda görülür, çoğu bebeklikte bağırsak tıkanmasıyla başvurur; duodenumun çıkan kolonla dolanması tam/kısmi duodenal tıkanma yapar [[K7 s. 1711–1712]]. Bağırsak kanlanmasını hızla bozup infarkta ilerleyen <strong>orta bağırsak volvulusu</strong> mortalitesi <code>%25</code>'e ulaşabilen gerçek bir cerrahi acildir, en sık bebeklikte görülür ve üçte birine kadarı yaşamın ilk haftasındadır; tipik olarak safralı kusma, ilerleyici abdominal distansiyon–hassasiyet, metabolik asidoz, hemodinamik instabilite ve bağırsak infarktına işaret eden kanlı ishalle seyreder (tanı üst GİS görüntülemeyle doğrulanır) [[K7 s. 1712]]. Tek kesin tedavi cerrahidir (volvulusun çözülmesi, tıkanmanın giderilmesi, nekrotik bağırsağın rezeksiyonu). Volvulus gelişmeden önce yakalanan basit tıkanmada NG/OG dekompresyon, geniş spektrumlu antibiyotik ve sıvı–elektrolit düzeltmesi yapılabilirken, volvulusta cerrahi geciktirilmez [[K7 s. 1712]]. Aspirasyon riski yüksek, hipovolemik ve asidotik olan bu bebeklerde hastanın boyutuna göre <strong>hızlı seri indüksiyon (RSI) veya uyanık entübasyon</strong>, opioid temelli anestezi (çoğunda postop ventilasyon gerekir), kan ürünlerini de içeren sıvı–asidoz resüsitasyonu ve arteriyel/santral kateterler yararlıdır [[K7 s. 1712]]. Bağırsak ödemi primer kapatmada ventilasyonu bozan, venöz dönüşü engelleyen ve akut böbrek hasarı yapan <strong>abdominal kompartman sendromuna</strong> yol açabileceğinden gecikmiş fasyal kapama ve kalan bağırsağın canlılığını görmek için <code>24–48 saat</code> sonra ikinci bakış (<em>second-look</em>) laparotomisi gerekebilir [[K7 s. 1712]].</p>

  <table class="tablo kl19d-tablo">
    <thead>
      <tr>
        <th>Klinik başlık</th>
        <th>Tanım veya kritik eşik</th>
        <th>Anestezik ve postoperatif karar</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>ROP ve O2 titrasyonu</td>
        <td>PCA <code>&lt;44 hafta</code> sürekli SpO2 izlemi; normal neonatal <code>PaO2 60–80 mm Hg</code> [[K7 s. 1710–1711]]</td>
        <td>Dalgalanan O2 düzeyleri aşırı basınçtan zararlı olabilir; aşırı FiO2 hava/O2 karıştırılarak önlenir ve kronik akciğer hastalığı riski azaltılır [[K7 s. 1710–1711]]</td>
      </tr>
      <tr>
        <td>Anestezi sonrası apne</td>
        <td>PCA <code>&lt;50 hafta</code> (bazılarına göre <code>60 hafta</code>) ilk <code>24 saat</code> obstrüktif/santral apne [[K7 s. 1711]]</td>
        <td>Elektif cerrahi PCA <code>≥50 hafta</code>ya (BPD/apne öyküsünde <code>6 ay</code> semptomsuz) ertelenir; erken cerrahide <code>12–24 sa</code> SpO2 (<code>50–60 hf</code>'da <code>≥2 sa</code> PACU) ve İV kafein <code>10 mg/kg</code> [[K7 s. 1711]]</td>
      </tr>
      <tr>
        <td>Malrotasyon &amp; Volvulus</td>
        <td><code>1:500</code> canlı doğum; <code>1/3</code> ilk haftada; mortalite <code>%25</code>'e dek (safralı kusma, kanlı ishal, şok) [[K7 s. 1711–1712]]</td>
        <td>Acil RSI/uyanık entübasyon + opioid anestezi + asidoz/kan resüsitasyonu + arter/santral hat; ödem varsa geç fasya kapama ve <code>24–48 sa</code> <em>second-look</em> [[K7 s. 1712]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19d_prem_volv', 'Prematürite, postoperatif apne eşikleri ve malrotasyon/volvulus yönetimi', [
    'Prematüritede (<37 hf) dalgalanan O2 düzeyi ROP açısından daha zararlı olabilir (PCA <44 hf izlem, normal PaO2 60–80 mm Hg); yalnız lökoredukte kan verilir.',
    'PCA <50 hf’da elektif ertelenir; erken cerrahi şartsa 12–24 sa SpO2 zorunlu (50–60 hf’da ≥2 sa PACU), İV kafein 10 mg/kg apne riskini düşürür.',
    'Orta bağırsak volvulusu (%25 mortalite) gerçek cerrahi acildir: RSI/uyanık entübasyon, asidoz düzeltmesi, opioid anestezi ve gecikmiş fasya kapama + 24–48 sa second-look.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19d-cdh-tef">
  <h2>Konjenital diyafram hernisi (CDH) ve trakeoözofageal fistül (TEF)</h2>
  <p class="intro">CDH'de temel sorun fıtıklaşan organların kitle etkisinden çok pulmoner hipoplazi ve pulmoner hipertansiyondur; TEF'te ise anestezinin başarısı endotrakeal tüpün ucunu fistülün distaline fakat karinanın proksimaline yerleştirmeye bağlıdır.</p>

  <p><strong>Konjenital diyafram hernisi (CDH)</strong> <code>1:3000–5000</code> canlı doğumda görülür; fetal bağırsaklar sıklıkla sol veya sağ posterolateral <strong>Bochdalek</strong> forameninden ya da anterior Morgagni forameninden toraksa geçer ve olguların <strong><code>%90</code>'ı sol taraflıdır</strong> [[K7 s. 1713]]. Sıklıkla antenatal obstetrik USG ile tanınır; doğumda hipoksemi, <strong>kayık karın (<em>scaphoid abdomen</em>)</strong> ve toraksta bağırsak bulguları tipiktir; hemen her zaman <strong>pulmoner hipoplazi</strong> (alveol/bronşiyol azlığı, özellikle ipsilateral, ancak her iki akciğerde olgunlaşma geriliği) ve bağırsak malrotasyonu eşlik eder [[K7 s. 1713]]. Ağır pulmoner hipertansiyonla birlikte mortalite <code>%40–%50</code>'dir ve kardiyopulmoner bozulma esas olarak herniye organların basısından değil pulmoner hipoplazi ile pulmoner hipertansiyondan kaynaklanır [[K7 s. 1713]].</p>

  <p>Tedavide cerrahi öncesi sedasyon, paralizi, orta hiperventilasyon ve basınç sınırlı ventilasyonla stabilizasyon hedeflenir; bazı merkezler barotravmayı azaltmak için <strong>permisif hiperkapni (postduktal <code>PaCO2 &lt;65 mm Hg</code>)</strong> ve hafif hipoksemiyi (preduktal <code>SpO2 &gt;%85</code>) kabul ederken, yüksek frekanslı osilatuvar ventilasyon (HFOV) barotravmayı düşürebilir ve inhale nitrik oksit pulmoner basıncı azaltabilir (sağkalım artışı gösterilmemiştir) [[K7 s. 1713]]. Pulmoner hipertansiyon stabilleşir ve sağdan sola şant azsa erken onarım yapılabilir; stabilize olamayan olgularda <strong>venoarteriyel ECMO</strong> uygulanabilir; prenatal intrauterin cerrahi sonuçları iyileştirmemiştir [[K7 s. 1713]]. Ameliyathanede mide nazogastrik sondayla boşaltılmalı ve yüksek pozitif basınçlı ventilasyondan kaçınılmalıdır; yenidoğan preoksijenasyon sonrası genellikle kas gevşeticisiz entübe edilir, düşük konsantrasyonlu volatil veya opioid + kas gevşetici ve O2'den zengin hava ile idame sağlanır [[K7 s. 1713–1714]]. Bağırsak gazını genişlettiği ve hipoksiyi derinleştirdiği için <strong>azot protoksit (N2O) kontrendikedir</strong>; tepe inspiratuvar basınç mümkünse <strong><code>&lt;30 cm H2O</code></strong> tutulmalıdır [[K7 s. 1714]]. Ameliyat sırasında akciğer kompliyansında, kan basıncında veya oksijenasyonda ani düşüş gelişmesi <strong>kontralateral (çoğunlukla sağ) pnömotoraks</strong> belirtisidir ve acil göğüs tüpü gerektirir [[K7 s. 1714]]. Umbilikal arter kateteri yoksa kan gazı preduktal arterden alınır; etkilenen taraftan subkostal insizyonla onarım sonrası <strong>ipsilateral hipoplazik akciğeri agresif şekilde şişirmeye çalışmak zararlıdır</strong> [[K7 s. 1714]].</p>

  <p><strong>Trakeoözofageal fistül (TEF):</strong> Beş anatomik tip içinde olguların <strong><code>%90</code>'ını oluşturan Tip IIIB</strong>, kör bir poşla sonlanan üst özofagus ile trakeaya bağlanan alt özofagusun birlikteliğidir [[K7 s. 1714–1715]]. Solunumla hava fistülden mideye kaçıp distansiyon yaparken, beslenme boğulur gibi olma, öksürme ve siyanoza (<strong>üç C</strong>: <em>choking, coughing, cyanosis</em>) yol açar; nazogastrik kateterin mideye geçmeyip üst poşta kıvrılması tanıyı doğrular [[K7 s. 1714]]. Eşlik eden kalp başta olmak üzere <strong>VATER</strong> (Vertebra, Anal atrezi, TEF/EA, Radial displazi) veya <strong>VACTERL</strong> (kardiyak ve ekstremite anomalileri dâhil) anomalileri taranır; ameliyat öncesi baş yukarı pozisyon, üst poş aspirasyonu, oral-özofageal tüp, beslenmeme ve gerekirse lokal anesteziyle gastrostomi ile aspirasyon pnömonisi önlenir; kesin cerrahi, pnömoni antibiyotikle düzelene dek genellikle ertelenir [[K7 s. 1714]].</p>

  <p>Bol faringeal sekresyon sık aspire edilmeli, mide distansiyonuyla akciğer ekspansiyonunu bozacağından <strong>entübasyon öncesi pozitif basınçlı ventilasyondan kaçınılmalı</strong> ve entübasyon sıklıkla <strong>uyanık ve kas gevşeticisiz</strong> yapılır; bu bebekler çoğu kez dehidrate ve malnütredir [[K7 s. 1715]]. Başarılı yönetimin anahtarı ETT ucunun <strong>fistülün distalinde, karinanın proksimalinde</strong> konumlanmasıdır; fistül doğrudan karinaya veya ana bronşa açılıyorsa aşırı mide şişmesini önlemek için gastrostomi tüpü aralıklı olarak ventile edilir; gastrostomi ve üst poş tüpünün aspirasyonu aspirasyon pnömonisini önler [[K7 s. 1715]]. Fistül ayrılması ve özofagus anastomozu sol lateral pozisyonda sağ ekstraplevral torakotomiyle yapılır; cerrahi ekartasyon sol ana bronşu tıkayabildiğinden <strong>prekordiyal stetoskop alttaki (sol) aksillaya</strong> yerleştirilir (SpO2 düşerse ekarte akciğer yeniden şişirilir) ve büyük damar/trakea/kalp/vagus basısına karşı sürekli arteriyel kan basıncı izlenir, <code>%100 O2</code> ve hazır kan bulundurulur [[K7 s. 1715–1716]]. Postoperatif erken dönemde çoğu bebek entübe kalır; GÖRH, aspirasyon, trakeal bası ve anastomoz kaçağı görülebileceğinden cerrahi onarımı bozabilecek <strong>boyun ekstansiyonu ve özofagus enstrümantasyonu/aspirasyonundan kesinlikle kaçınılmalıdır</strong> [[K7 s. 1716]].</p>

  <div class="card">
    <p><strong>CDH ve TEF ameliyathane güvenlik kontrol listesi:</strong></p>
    <ul>
      <li><strong>CDH'de ventilasyon sınırları:</strong> Mide NG ile boşaltılır, yüksek PBV verilmez, preoksijenasyon sonrası kas gevşeticisiz entübasyon tercih edilir; bağırsakta hava genişlemesini ve hipoksiyi önlemek için <strong>N2O kesinlikle kullanılmaz</strong> ve PIP <code>&lt;30 cm H2O</code> tutulur [[K7 s. 1713–1714]].</li>
      <li><strong>CDH'de ani çöküş ve onarım sonrası:</strong> Kompliyans, kan basıncı veya oksijenasyondaki ani düşüş kontralateral (genelde sağ) pnömotoraksa işaret eder ve acil göğüs tüpü gerektirir; subkostal onarım sonrasında hipoplazik ipsilateral akciğeri zorla genişletme çabaları zararlıdır [[K7 s. 1714]].</li>
      <li><strong>TEF Tip IIIB'de tüp ve ekartasyon izlemi:</strong> Üst kör poş sürekli/sık aspire edilir, entübasyon öncesi PBV'den kaçınılır; ETT ucu <strong>fistülün distalinde, karinanın proksimalinde</strong> konur (karina/ana bronş fistülünde aralıklı gastrostomi açılır) ve sağ ekstraplevral torakotomide alttaki <strong>sol aksillaya prekordiyal stetoskop</strong> yerleştirilir [[K7 s. 1714–1715]].</li>
    </ul>
  </div>

  ${sekil('kl19d_cdh_tef', 'Konjenital diyafram hernisi (CDH) ve trakeoözofageal fistül (TEF) yönetimi', [
    'CDH (%90 sol Bochdalek): Pulmoner hipoplazi + PHT (%40–50 mortalite); N2O kontrendike, PIP <30 cm H2O, ani çöküş = kontralateral pnömotoraks (göğüs tüpü); onarım sonrası akciğeri zorla şişirme!',
    'TEF Tip IIIB (%90): 3 C bulgusu + VATER/VACTERL taraması; pre-entübasyon PBV yok, uyanık paralizansız entübasyon; ETT ucu fistül distali / karina proksimalinde.',
    'Sağ torakotomide (sol yan) sol aksilla prekordiyal stetoskopu + arteriyel hat; postop boyun ekstansiyonu ve özofagus aspirasyonu anastomozu bozar.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19d-karin">
  <h2>Gastroşizis, omfalosel ve hipertrofik pilor stenozu</h2>
  <p class="intro">Karın duvarı defektlerinde primer kapatma abdominal kompartman sendromu yapabilirken, hipertrofik pilor stenozunda hipokloremik metabolik alkaloz ve paradoksik asidüri düzeltilmeden asla acil cerrahiye girilmez.</p>

  <p><strong>Gastroşizis ve omfalosel</strong> visseranın dışarı herniasyonuna yol açan doğumsal karın duvarı defektleridir [[K7 s. 1716]]. <strong>Omfalosel</strong> umbilikus tabanında yer alır, üzerinde koruyucu bir <strong>herni kesesi vardır</strong> ve sıklıkla <strong>Trizomi 21, diyafram hernisi, kardiyak ve mesane malformasyonlarıyla</strong> birliktedir [[K7 s. 1716]]. <strong>Gastroşizis</strong> ise genellikle umbilikusun lateralinde oluşur, <strong>herni kesesi yoktur</strong> ve çoğunlukla izole bir bulgudur; ancak koruyucu kesenin yokluğu nedeniyle <strong>hipotermi, enfeksiyon ve dehidratasyon gastroşiziste genellikle daha ağırdır</strong> [[K7 s. 1716]]. Antenatal USG tanısı sonrasında <code>38. haftada</code> elektif sezaryen ve hemen cerrahi onarım yapılabilir; indüksiyon öncesi mide nazogastrik sondayla boşaltılır, entübasyon uyanık ya da anestezi altında yapılır, <strong>N2O'dan kaçınılır</strong> ve bağırsakların karın içine yerleştirilmesi için <strong>kas gevşemesi</strong> sağlanır [[K7 s. 1716]].</p>

  <p>Tek aşamalı primer kapatma <strong>abdominal kompartman sendromu</strong> geliştirebileceğinden çoğu kez önerilmez; geçici bir <strong>Silastic "silo"</strong> ile aşamalı kapatma gerekebilir ve birkaç gün sonra tam kapatma yapılır [[K7 s. 1716]]. Aşamalı kapatma için önerilen sınır değerler: <strong>intragastrik veya intravezikal basıncın <code>&gt;20 cm H2O</code> olması, tepe inspiratuvar basıncın (PIP) <code>&gt;35 cm H2O</code> çıkması veya soluk sonu CO2'nin <code>&gt;50 mm Hg</code> yükselmesidir</strong>; yenidoğan işlem sonrası entübe bırakılıp <code>1–2 gün</code> içinde YBÜ'de ayrılır [[K7 s. 1716]].</p>

  <p><strong>Hipertrofik pilor stenozu</strong> mide çıkış obstrüksiyonuna yol açar ve sürekli kusmayla K+, Cl-, H+ ve Na+ kaybı sonucunda <strong>hipokloremik metabolik alkaloz</strong> geliştirir [[K7 s. 1717]]. Başlangıçta böbrekler idrarla <code>NaHCO3</code> atarak alkalozu kompanse etmeye çalışsa da hiponatremi ve dehidratasyon ilerledikçe böbrek sodyumu tutmak uğruna H+ iyonu atmaya başlar ve <strong>paradoksik asidüri</strong> ortaya çıkar [[K7 s. 1717]]. Sıvı–iyon açıklarını ve alkalozu düzeltmek için laktatlı Ringer yerine <strong>potasyum klorür eklenmiş sodyum klorür çözeltisi</strong> ile hidrasyon şarttır [[K7 s. 1717]]. <strong>Pilor stenozu ameliyatı hiçbir zaman acil değildir</strong>; sıvı ve elektrolit bozuklukları tamamen düzeltilene dek cerrahi ertelenmelidir [[K7 s. 1717]]. İndüksiyondan önce mide NG/OG tüple hem <strong>supin hem de lateral</strong> pozisyonlarda aspire edilmeli, kontrastlı grafi çekilmişse tüm kontrast madde boşaltılmalıdır [[K7 s. 1717]]. Yüksek aspirasyon riski altında uyanık entübasyon, İV RSI veya seçilmiş hastalarda dikkatli inhalasyon uygulanabilir; kısa süren piloromiyotomi kas gevşemesi isteyebilir ve bu yenidoğanlar arteriyel pH normale dönmüş olsa bile süregelen metabolik veya <strong>BOS alkalozu</strong> nedeniyle derlenme odasında <strong>solunum depresyonu ile hipoventilasyon</strong> açısından artmış risk taşır [[K7 s. 1717]].</p>

  <table class="tablo kl19d-tablo">
    <thead>
      <tr>
        <th>Yenidoğan durumu</th>
        <th>Ayırt edici patofizyoloji</th>
        <th>Kritik anestezik eşik / kural</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Omfalosel vs Gastroşizis</td>
        <td>Omfalosel: orta hat, keseli, Trizomi 21/KKH sık · Gastroşizis: lateral, kesesiz, ağır ısı/sıvı kaybı [[K7 s. 1716]]</td>
        <td>Silo eşikleri: intragastrik/vezikal <code>&gt;20 cm H2O</code>, PIP <code>&gt;35 cm H2O</code>, EtCO2 <code>&gt;50 mm Hg</code>; N2O yok [[K7 s. 1716]]</td>
      </tr>
      <tr>
        <td>Hipertrofik pilor stenozu</td>
        <td>Kusmayla H+, Cl-, K+, Na+ kaybı → hipokloremik alkaloz + geç dönemde paradoksik asidüri [[K7 s. 1717]]</td>
        <td>Cerrahi acil değil! KCl'li NaCl ile düzelt, supin+lateral NG aspire et; postop BOS alkalozu hipoventilasyonu [[K7 s. 1717]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19d_karin', 'Karın duvarı defektleri (omfalosel/gastroşizis) ve pilor stenozu yönetimi', [
    'Omfaloselde herni kesesi ve ek anomaliler sıkken, gastroşizis kesesiz olduğundan hipotermi, enfeksiyon ve dehidratasyon daha ağırdır.',
    'Primer kapamada intragastrik/vezikal basınç >20 cm H2O, PIP >35 cm H2O veya EtCO2 >50 mm Hg ise Silastic silo ile aşamalı kapama yapılır.',
    'Pilor stenozu cerrahi acil değildir: KCl ekli NaCl ile düzeltilip mide supin+lateral aspire edilir; postop BOS alkalozu hipoventilasyon yapabilir.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19d-havayolu-kbb">
  <h2>Enfeksiyöz krup, yabancı cisim, epiglottit ve KBB girişimleri</h2>
  <p class="intro">Üst hava yolu acillerinde hafif bir manipülasyon bile kısmi tıkanmayı tam obstrüksiyona çevirebilir; post-tonsillektomi kanamasında ise hava yolu tıkanmamışsa önce damar içi hacim yerine konur, ardından hızlı seri indüksiyon uygulanır.</p>

  <p><strong>Enfeksiyöz krup</strong> genellikle <code>3 ay–3 yaş</code> çocuklarda viral ÜSYE sonrasında gelişen, epiglot altını tutan (laringotrakeobronşit), havlar tarzda öksürükle seyreden, yavaş ilerleyen ve nadiren entübasyon gerektiren bir tablodur [[K7 s. 1718]]. Tedavide oksijen, nemlendirilmiş hava, <strong>nebülize rasemik epinefrin</strong> ve <strong>İV deksametazon (<code>0,25–0,5 mg/kg</code>)</strong> kullanılır; ilerleyici interkostal çekilme, belirgin solunum yorgunluğu veya santral siyanoz entübasyon endikasyonudur [[K7 s. 1718]]. <strong>Yabancı cisim aspirasyonu</strong> en sık <code>6 ay–5 yaşta</code> akut başlar (fıstık, bozuk para, küçük pil, vida, çivi, raptiye, oyuncak parçası; net öykü olmayabilir): supraglottik/glottik yerleşimde <strong>stridor</strong>, subglottik yerleşimde <strong>hışıltı</strong> belirgindir [[K7 s. 1718]]. Özellikle lityum <strong>düğme piller</strong> büyük çapları ve yüksek voltaj/akımlarıyla hızla ağır doku yanığına yol açtığından aspirasyon veya yutulması <strong>acil çıkarma</strong> gerektirir [[K7 s. 1718]]. Supraglottik cisimde dikkatli inhalasyon indüksiyonu + nazik üst hava yolu endoskopisi, subglottikte ise RSI veya inhalasyon sonrası rijit/fleksibl bronkoskopi uygulanır; cerrah–anestezist yakın işbirliği şarttır [[K7 s. 1718–1719]].</p>

  <p><strong>Akut epiglottit (supraglottit)</strong> klasik olarak <code>2–6 yaşta</code> görülen ancak <em>H. influenzae</em> tip B aşısı sayesinde giderek erişkin hastalığına dönüşen bakteriyel bir acildir; endotrakeal entübasyon ve antibiyotik hayat kurtarır [[K7 s. 1718]]. Hızla ilerleyen stridor, salya akması, ses kısıklığı, disfaji, takipne, göğüs çekilmesi ve <strong>dik oturma tercihi</strong> yaklaşan tam obstrüksiyonu haber verir (lateral boyun grafisindeki "başparmak işareti" özgül olsa da sıklıkla yoktur) [[K7 s. 1718–1719]]. İndüksiyon öncesi olası <strong>trakeostomi</strong> için hazırlık yapılmalı ve laringospazm tetiklememek için <strong>anestezi öncesi laringoskopiden kesinlikle kaçınılmalıdır</strong> [[K7 s. 1719]]. Hasta oturur pozisyondayken volatil + O2 ile inhalasyon indüksiyonu yapılarak normalden <strong><code>0,5–1 numara</code> küçük oral ETT</strong> yerleştirilir (sonrasında postop daha iyi tolere edilen nazal tüple değiştirilebilir; entübasyon imkânsızsa acil rijit bronkoskopi veya cerrahi hava yolu gerekir) [[K7 s. 1719]].</p>

  <p><strong>Tonsillektomi, adenoidektomi ve miringotomi:</strong> Lenfoid hiperplazi üst hava yolu obstrüksiyonuna, zorunlu ağız solunumuna ve nadiren kor pulmonaleyle pulmoner hipertansiyona yol açabilir; her çocuk perioperatif hava yolu sorunları açısından artmış riskli sayılır [[K7 s. 1719]]. Akut enfeksiyon veya koagülopati şüphesinde cerrahi ertelenir; antikolinerjik sekresyonu azaltır; obstrüksiyon/apne öyküsünde pozitif basınçla ventile edilebildiği doğrulanana dek paralizansız inhalasyon indüksiyonu ve ağız ekartörüne dirençli zırhlı veya <strong>RAE tüpü</strong> seçilir [[K7 s. 1720]]. Transfüzyon nadiren gerekir ama gizli kan kaybına dikkat edilir; postop kusma sık olduğundan mide ve farenks aspire edilir; derin ekstübasyon laringospazmı azaltsa da aspirasyon riski nedeniyle genellikle <strong>uyanık ekstübasyon</strong> yeğlenir; <code>&lt;3 yaş</code>, uyku apnesi veya yakın enfeksiyon postop yatış gerektirebilir [[K7 s. 1720]]. PACU'da huzursuzluk, solukluk, taşikardi veya hipotansiyon kanama uyarısıdır: kanama reoperasyonunda acil hava yolu obstrüksiyonu yoksa <strong>önce damar içi hacim düzeltilmeli</strong>, ardından NG ile mide boşaltılıp <strong>RSI</strong> uygulanmalıdır [[K7 s. 1720]]. Çok kısa (<code>10–15 dk</code>) günübirlik bir işlem olan <strong>miringotomi ve timpanostomi tüpü</strong> yerleşiminde orta kulak havalanana dek geçen süre çok kısa olduğu için timpanoplastiden farklı olarak <strong>N2O difüzyonu sorun oluşturmaz</strong>; kan kaybı yoksa İV yol bile çoğu kez gerekmez (etkenler genellikle bakteriyeldir: pnömokok, <em>H. influenzae</em>, streptokok, <em>Mycoplasma pneumoniae</em>) ve yüz maskesi/LMA entübasyona bağlı laringospazmı önler [[K7 s. 1720–1721]].</p>

  <table class="tablo kl19d-tablo">
    <thead>
      <tr>
        <th>Hava yolu / KBB acili</th>
        <th>Tipik yaş ve ayırt edici klinik</th>
        <th>Anestezik ve cerrahi yönetim</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Enfeksiyöz krup (laringotrakeobronşit)</td>
        <td><code>3 ay–3 yaş</code>; viral ÜSYE sonrası yavaş seyirli havlar tarzda öksürük (subglottik tutulum) [[K7 s. 1718]]</td>
        <td>O2 + nem + nebülize rasemik epinefrin + İV deksametazon <code>0,25–0,5 mg/kg</code>; ilerleyici çekilme/yorgunluk/santral siyanozda entübe edilir [[K7 s. 1718]]</td>
      </tr>
      <tr>
        <td>Yabancı cisim &amp; Düğme pil</td>
        <td><code>6 ay–5 yaş</code>; supraglottik/glottik <strong>stridor</strong>, subglottik <strong>hışıltı</strong>; lityum düğme pil ağır doku yanığı yapar [[K7 s. 1718]]</td>
        <td>Düğme pil acil çıkarılır; üstte dikkatli inhalasyon + nazik endoskopi, altta RSI/inhalasyon + rijit veya fleksibl bronkoskopi uygulanır [[K7 s. 1718–1719]]</td>
      </tr>
      <tr>
        <td>Akut epiglottit (supraglottit)</td>
        <td>Klasik <code>2–6 yaş</code> (Hib aşısı sonrası erişkinde arttı); hızla salya akması, disfaji, ses kısıklığı, dik oturma [[K7 s. 1718–1719]]</td>
        <td>İndüksiyon öncesi laringoskopi yasak; trakeostomi hazırlığıyla oturur inhalasyon → <code>0,5–1</code> küçük oral ETT (sonra nazal tüpe çevrilebilir) [[K7 s. 1719]]</td>
      </tr>
      <tr>
        <td>Tonsillektomi kanaması</td>
        <td>Huzursuzluk, solukluk, taşikardi, hipotansiyon (gizli kan kaybı); <code>&lt;3 yaş</code> ve OSAS yatış ister [[K7 s. 1720]]</td>
        <td>Aktif obstrüksiyon yoksa <strong>önce İV hacim</strong> düzeltilir, ardından NG ile mide boşaltılıp RSI ile entübe edilir [[K7 s. 1720]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19d_usthavayolu', 'Çocuklarda akut üst hava yolu acilleri, tonsillektomi ve miringotomi', [
    'Epiglottitte indüksiyon öncesi laringoskopi yasaktır; trakeostomi hazırlığıyla oturur inhalasyon ve 0,5–1 küçük oral ETT (sonra nazal) uygulanır.',
    'Lityum düğme pil aspirasyonu/yutulması hızlı doku yanığı nedeniyle derhal çıkarılmalıdır; tonsillektomi sonrası kanamada önce volüm sonra NG + RSI yapılır.',
    'Miringotomide kısa süre nedeniyle N2O difüzyonu sorun değildir ve maske/LMA tercih edilir; çocuklarda ÜSYE günü sık görülür.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19d-sendrom">
  <h2>Trizomi 21 (Down sendromu), kistik fibrozis ve skolyoz</h2>
  <p class="intro">Kromozomal, ekzokrin ve omurga patolojileri pediatrik anestezide servikal instabilite, gizli şantlar, viskoz sekresyonlar, restriktif pulmoner hipertansiyon ve nöromüsküler hiperkalemi gibi özgün riskler doğurur.</p>

  <p><strong>Trizomi 21 (Down sendromu):</strong> Kısa boyun, büyük dil, düzensiz diş yapısı, hipotoni, mental gerilik ve <strong>atlantooksipital instabilite</strong> anesteziyolog için başlıca anatomik özelliklerdir [[K7 s. 1721]]. Hastaların <strong><code>%40</code>'ında konjenital kalp hastalığı</strong> (özellikle endokardiyal yastık defekti ve VSD), ayrıca subglottik stenoz, TEF, kronik akciğer enfeksiyonları ve nöbetler eşlik eder; yenidoğanlar sıklıkla prematüre ve SGA'dır [[K7 s. 1721]]. Anatomik zor hava yolu nedeniyle genellikle <strong>yaşa göre tahmin edilenden daha küçük bir ETT</strong> gerekir, laringoskopi sırasında doğuştan gevşek bağlar yüzünden <strong>boyun fleksiyonundan (atlantooksipital dislokasyon!) kaçınılmalı</strong>, sağdan sola şantlara bağlı paradoksal hava embolisini önlemek için İV hatta kabarcık bırakılmamalı ve postoperatif stridor/apne sık görüldüğünden yakın izlem sağlanmalıdır [[K7 s. 1721–1722]].</p>

  <p><strong>Kistik fibrozis:</strong> Ekzokrin bezlerin genetik hastalığı koyu–viskoz sekresyonlar ve azalmış siliyer aktiviteyle pnömoni, hışıltı ve bronşektazi yapar; SFT'de rezidüel hacim ve hava yolu direnci artmış, vital kapasite ve ekspiratuvar akım hızı azalmıştır ve malabsorpsiyon dehidratasyon/elektrolit bozukluğu oluşturabilir [[K7 s. 1722]]. Antikolinerjik kullanımının ya da kullanılmamasının belirgin bir fark yaratmadığı bildirilmiştir; ağır akciğer tutulumunda <strong>inhalasyon indüksiyonu uzayabilir</strong> [[K7 s. 1722]]. Öksürük ve mukus sekresyonlarını uyarmamak için hasta <strong>derin anestezi altına girmeden entübasyon yapılmamalı</strong>, genel anestezi sırasında ve ekstübasyondan önce akciğerler mutlaka aspire edilmelidir [[K7 s. 1722]]. Bronkodilatörler, insentif spirometri, postüral drenaj ve patojene özgü antibiyotikten oluşan pre/postop solunum tedavisi sonuçları olumlu etkiler [[K7 s. 1722]].</p>

  <p><strong>Skolyoz ve nöromüsküler uyarılar:</strong> İdiyopatik, konjenital, nöromüsküler veya travmatik skolyozda göğüs kafesi deformitesi akciğer hacimlerini ve göğüs duvarı kompliyansını azaltır; kronik hipoksiye bağlı artmış PVR <strong>pulmoner hipertansiyona ve sağ ventrikül hipertrofisine</strong> yol açar; V/Q uyumsuzluğu PaO2'yi düşürürken <strong>artmış PaCO2 ağır hastalığı</strong> gösterir [[K7 s. 1722–1723]]. Preoperatif SFT, AKG ve EKG değerlendirilebilir; düzeltici cerrahide yüzüstü pozisyon, majör kan kaybı ve parapleji riski yönetimi güçleştirir [[K7 s. 1723]]. Omurilik işlevi nörofizyolojik monitörizasyonla (<strong>SSEP ve MEP</strong>) ya da alt ekstremite gücünü sınamak için <strong>intraoperatif uyandırma testiyle</strong> izlenir; ağır solunum hastaları postop entübe bırakılabilir [[K7 s. 1723]]. <strong>Müsküler distrofiye bağlı skolyozda</strong> hastalar kardiyak aritmilere, malign hipertermiye ve <strong>süksinilkolinin ağır etkilerine (hiperkalemi, miyoglobinüri, süreğen kas kontraktürleri)</strong> yatkındır [[K7 s. 1723]].</p>

  <p class="atlas-not"><strong>Atlas notu:</strong> Kitap müsküler distrofiyi malign hipertermi yatkınlığıyla birlikte sayar; güncel görüşe göre Duchenne/Becker distrofisinde volatil ajan ya da süksinilkolinle görülen rabdomiyoliz ve hiperkalemik arrest gerçek MH değildir. Süksinilkolinden bu hastalarda yine kaçınılır.</p>

  <table class="tablo kl19d-tablo">
    <thead>
      <tr>
        <th>Özel durum</th>
        <th>Başlıca organ ve hava yolu patolojisi</th>
        <th>Perioperatif öncelikler</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Trizomi 21 (Down sendromu)</td>
        <td>Kısa boyun, büyük dil, <strong>atlantooksipital instabilite</strong>, subglottik stenoz, <code>%40</code> KKH (endokardiyal yastık/VSD), TEF [[K7 s. 1721]]</td>
        <td>Yaştan küçük ETT seçilir, boyun fleksiyonundan kesinlikle kaçınılır, sağ–sol şant nedeniyle İV hattan hava kabarcığı çıkarılır, postop stridor/apne izlenir [[K7 s. 1721–1722]]</td>
      </tr>
      <tr>
        <td>Kistik fibrozis</td>
        <td>Koyu viskoz sekresyon, bronşektazi, ↑ RV/direnç, ↓ VC/akım, malabsorpsiyona bağlı dehidratasyon [[K7 s. 1722]]</td>
        <td>İnhalasyon indüksiyonu uzayabilir; derin anestezi olmadan entübe edilmez, işlem sırası/öncesi akciğerler aspire edilir, göğüs fizyoterapisi ve antibiyotik verilir [[K7 s. 1722]]</td>
      </tr>
      <tr>
        <td>Skolyoz ve kas distrofisi</td>
        <td>↓ Akciğer hacmi/kompliyansı, V/Q uyumsuzluğu (↓ PaO2, ağırda ↑ PaCO2), kronik hipoksi → PHT/RVH [[K7 s. 1722–1723]]</td>
        <td>Preop SFT/AKG/EKG; yüzüstü kanama ve paraplejiye karşı <strong>SSEP/MEP</strong> veya uyandırma testi; müsküler distrofide süksinilkolin ve aritmi/MH riski [[K7 s. 1723]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19d_ozel', 'Down sendromu, kistik fibrozis ve skolyozda anestezik ilkeler', [
    'Trizomi 21 (Down): %40 KKH (endokardiyal yastık/VSD), subglottik stenoz (küçük ETT), atlantooksipital instabilite (boyun fleksiyonu yasak) ve şantlarda kabarcıksız İV hat.',
    'Kistik fibrozis: Ağır hastalıkta inhalasyon indüksiyonu uzar; derin anestezi olmadan entübasyon yapılmaz, anestezi sırası/öncesinde akciğer aspirasyonu + fizyoterapi uygulanır.',
    'Skolyoz: Kronik hipoksi → PHT/RVH (↑ PaCO2 = ağır hastalık); yüzüstü kanama & SSEP/MEP/wake-up; müsküler distrofide süksinilkolinden kesin kaçınılır.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19d-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">K7 Bölüm 42'deki prematürite/apne, CDH/TEF/karın defektleri/pilor ve akut üst hava yolu–sendrom konularına yönelik 3 adet beşli D/Y sorusu.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19d-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19d-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19d-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl19d-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <p><strong>Senaryo.</strong> Doğumda 3.200 g olan ve antenatal tanılı sol konjenital diyafram hernisi (CDH) saptanan yenidoğanda doğumu izleyen ilk saatte hipoksemi, kayık karın ve sol hemitoraksta bağırsak sesleri tespit ediliyor. Stabilizasyon sonrası cerrahi onarım için ameliyathaneye alınıyor. Onarım sırasında aniden tepe inspiratuvar basınç yükselip kompliyans, kan basıncı ve SpO2 keskin biçimde düşüyor.</p>
    <p><strong>Soru.</strong> Bu yenidoğanda CDH'nin temel patofizyolojik nedenlerini, ameliyat öncesi ventilasyon stratejilerini, ameliyat içi anestezik/gaz kurallarını ve onarım sırasında gelişen ani hemodinamik–respiratuvar çöküşün en olası nedenini ve acil tedavisini açıklayınız.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Patofizyoloji (%90 sol Bochdalek):</strong> Fetal bağırsaklar sol posterolateral Bochdalek forameninden toraksa herniye olur (hipoksemi + kayık karın + hemen her zaman bağırsak malrotasyonu) [[K7 s. 1713]]. Ancak kardiyopulmoner bozulma (%40–50 mortalite) herniye organların kitle etkisinden ziyade iki taraflı <strong>pulmoner hipoplazi</strong> ve eşlik eden ağır <strong>pulmoner hipertansiyondan</strong> kaynaklanır [[K7 s. 1713]].</li>
    <li><strong>Cerrahi öncesi stabilizasyon:</strong> Sedasyon, paralizi ve basınç sınırlı orta hiperventilasyon uygulanır; barotravmayı azaltmak için permisif hiperkapni (postduktal PaCO2 &lt;65 mm Hg) ve hafif hipoksemi (preduktal SpO2 &gt;%85) kabul edilebilir, gerekirse HFOV, inhale NO ve stabilize olamazsa venoarteriyel ECMO kullanılır [[K7 s. 1713]].</li>
    <li><strong>Ameliyat içi anestezi ve gaz kuralları:</strong> Mide NG ile boşaltılmalı, yüksek pozitif basınçlı ventilasyondan kaçınılmalı ve preoksijenasyon sonrası kas gevşeticisiz entübasyon yapılmalıdır [[K7 s. 1713]]. Bağırsak gazını genişletip hipoksiyi artırdığından <strong>N2O kontrendikedir</strong>; PIP &lt;30 cm H2O tutulmalı ve kan gazı preduktal arterden (UAC yoksa) izlenmelidir [[K7 s. 1714]].</li>
    <li><strong>Ani çöküşün nedeni ve cerrahi sonrası kural:</strong> Kompliyans, kan basıncı ve SpO2'deki ani düşüş <strong>kontralateral (çoğunlukla sağ) pnömotoraksı</strong> gösterir ve acil göğüs tüpü yerleştirilmesini gerektirir [[K7 s. 1714]]. Bağırsak karına indirildikten sonra hipoplazik ipsilateral akciğeri agresif şekilde şişirmeye çalışmak zararlıdır [[K7 s. 1714]].</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Sözlü sınavda "CDH'de kitle etkisi değil pulmoner hipoplazi + PHT", "N2O yasağı + PIP &lt;30 cm H2O" ve "ani düşüş = kontralateral pnömotoraks → göğüs tüpü" başlıklarını net vurgulayınız.</div>
  <div class="note plain"><b>Ek sorular.</b> Sınav yöneticisi bunun yerine trakeoözofageal fistül Tip IIIB olan bir yenidoğanda ETT ucunun ideal konumunu (fistülün distali, karinanın proksimali) ve prekordiyal stetoskopun nereye konacağını (alttaki sol aksilla) sorabilir.</div>
</section>

<section class="wrap blk ders-sec" id="kl19d-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Prematürelerde (<code>&lt;37 hf</code>) ROP açısından dalgalanan O2 önlenir (<code>PaO2 60–80 mm Hg</code>, PCA <code>&lt;44 hf</code> izlem, lökoredukte kan); PCA <code>&lt;50 hf</code>'da <code>12–24 sa</code> SpO2 izlemi zorunludur (<code>50–60 hf</code> <code>≥2 sa</code> PACU; İV kafein <code>10 mg/kg</code>) [[K7 s. 1710–1711]].</li>
    <li>Volvulus (%25 mortalite) RSI/uyanık entübasyon ve asidoz düzeltmesi isteyen cerrahi acildir; CDH'de (<code>%90</code> sol Bochdalek) N2O yasak, PIP <code>&lt;30 cm H2O</code> ve ani çöküş <strong>kontralateral pnömotorakstır</strong>; TEF Tip IIIB'de (<code>%90</code>) ETT fistül distaline/karina proksimaline konur ve sol aksillaya stetoskop konur [[K7 s. 1712–1716]].</li>
    <li>Gastroşizis kesesiz olduğu için ısı/sıvı kaybı ağırdır; intragastrik/vezikal basınç <code>&gt;20 cm H2O</code>, PIP <code>&gt;35 cm H2O</code> veya EtCO2 <code>&gt;50 mm Hg</code> ise Silastic silo seçilir; pilor stenozu KCl'li NaCl ile düzeltilir ve acil değildir (postop BOS alkalozu hipoventilasyonu!) [[K7 s. 1716–1717]].</li>
    <li>Epiglottitte indüksiyon öncesi laringoskopi yasaktır (oturur inhalasyon + trakeostomi hazırlığı + <code>0,5–1</code> küçük ETT); lityum düğme pil acil çıkarılır; post-tonsillektomi kanamasında obstrüksiyon yoksa <strong>önce hacim</strong>, sonra NG + RSI; miringotomide N2O sorun değildir [[K7 s. 1718–1721]].</li>
    <li>Down sendromunda (<code>%40</code> KKH, küçük ETT) entübasyonda boyun fleksiyonundan (atlantooksipital instabilite!) kaçınılır; kistik fibroziste derin anestezide entübasyon + aspirasyon yapılır; skolyozda ↑ PaCO2 ağır hastalığı gösterir, SSEP/MEP izlenir ve müsküler distrofide süksinilkolinden kaçınılır [[K7 s. 1721–1723]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="19d"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/19c">← Önceki: Pediatrik sıvı tedavisi, rejyonal anestezi, derlenme ve laringospazm</a>
    <a href="#/dersler/klinik/20a">Sonraki: Geriatrik preoperatif değerlendirme, kırılganlık ve organ değişiklikleri →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl19d-1'] = soru(
    1,
    'Prematüre yenidoğanlarda oksijen yönetimi, anestezi sonrası apne, intestinal malrotasyon/volvulus ve konjenital diyafram hernisi hakkında aşağıdaki ifadelerden hangileri doğrudur?',
    'K7 Bölüm 42 · Pediatrik anestezi',
    [
      {
        t: 'Prematürite retinopatisinde (ROP) güncel kanıtlar, sabit yüksek oksijen basıncından çok dalgalanan oksijen düzeylerinin daha zararlı olabileceğini düşündürmektedir.',
        d: true,
        n: 'Doğru. Dalgalanan O2 düzeyleri daha zararlı olabilir; PCA <44 haftalık bebeklerde SpO2 sürekli izlenmeli ve hava/O2 karıştırılarak normal PaO2 (60–80 mm Hg) hedeflenmelidir [[K7 s. 1710–1711]].'
      },
      {
        t: 'Postkonsepsiyonel yaşı 50 haftanın altındaki prematüre bebekler genel anestezi sonrası 24 saate dek obstrüktif ve santral apne riski taşır; bu risk İV kafein (10 mg/kg) ile azaltılabilir.',
        d: true,
        n: 'Doğru. PCA <50 haftada erken cerrahi zorunluysa 12–24 saat SpO2 izlemi şarttır; İV kafein (10 mg/kg) veya aminofilin postoperatif apne riskini azaltabilir [[K7 s. 1711]].'
      },
      {
        t: 'İmmünsüprese prematüre bebeklerde transfüzyona bağlı CMV enfeksiyonundan korunmak için yalnızca taze donmuş plazmayla yıkanmamış tam kan kullanılmalıdır.',
        d: false,
        n: 'Yanlış. İmmünsüprese prematüre yenidoğanlarda transfüzyon sonrası CMV enfeksiyonunu önlemek için yalnızca lökositleri azaltılmış (lökoredukte) eritrosit süspansiyonu kullanılmalıdır [[K7 s. 1711]].'
      },
      {
        t: 'Orta bağırsak volvulusu bebeklikte %25’e varan mortaliteye sahip gerçek bir cerrahi acildir ve bağırsak ödemi nedeniyle gecikmiş fasyal kapama ile second-look laparotomi gerekebilir.',
        d: true,
        n: 'Doğru. Malrotasyon/volvulusta primer kapatma abdominal kompartman sendromu yapabileceğinden gecikmiş kapama ve 24–48 saatte ikinci bakış laparotomisi gerekebilir [[K7 s. 1712]].'
      },
      {
        t: 'Konjenital diyafram hernisinde bağırsaktaki gazın genişlemesini kolaylaştırdığı için azot protoksit inhalasyon idamesinde rutin ilk seçenektir.',
        d: false,
        n: 'Yanlış. Hem hipoksiyi artırması hem de toraks içindeki bağırsakta hava hacmini genişletmesi nedeniyle CDH’de azot protoksit kontrendikedir [[K7 s. 1714]].'
      }
    ]
  );

  VERI.sorular['kl19d-2'] = soru(
    2,
    'Konjenital diyafram hernisi, trakeoözofageal fistül, karın duvarı defektleri ve hipertrofik pilor stenozu hakkında aşağıdaki ifadelerden hangileri doğrudur?',
    'K7 Bölüm 42 · Pediatrik anestezi',
    [
      {
        t: 'Hipertrofik pilor stenozu mide perforasyonuna eşdeğer bir cerrahi acildir ve elektrolit düzeltmesini beklemeden laktatlı Ringer infüzyonuyla hemen ameliyat edilmelidir.',
        d: false,
        n: 'Yanlış. Pilor stenozu hiçbir zaman cerrahi acil değildir; KCl ekli sodyum klorürle (RL değil) sıvı–elektrolit ve alkaloz düzeltilene dek ertelenmelidir [[K7 s. 1717]].'
      },
      {
        t: 'Konjenital diyafram hernisinin ameliyatı sırasında akciğer kompliyansında, kan basıncında ve oksijenasyonda ani düşüş gelişmesi kontralateral pnömotoraksı akla getirmelidir.',
        d: true,
        n: 'Doğru. Ani kompliyans, kan basıncı ve SpO2 düşüşü kontralateral (genellikle sağ) pnömotoraks bulgusudur ve acil göğüs tüpü yerleştirilmesini gerektirir [[K7 s. 1714]].'
      },
      {
        t: 'En sık görülen TEF tipi olan Tip IIIB onarımında, sol ekstraplevral yaklaşımla retraksiyona bağlı ana bronş tıkanmasını izlemek için prekordiyal stetoskop sağ aksillaya konur.',
        d: false,
        n: 'Yanlış. Fistül ayrılması sol lateral pozisyonda sağ ekstraplevral torakotomiyle yapılır; bu nedenle retraksiyon sırasında tıkanabilen sol ana bronşu izlemek için prekordiyal stetoskop altta kalan (sol) aksillaya yerleştirilir [[K7 s. 1715]].'
      },
      {
        t: 'Gastroşizis umbilikusun lateralinde yer alır, koruyucu herni kesesi bulunmaz ve bu nedenle hipotermi ile dehidratasyon omfalosele kıyasla genellikle daha ağırdır.',
        d: true,
        n: 'Doğru. Omfalosel umbilikus tabanında keseli olup ek anomalilerle sıkken, gastroşizis kesesizdir ve ısı/sıvı/enfeksiyon riski daha ciddidir [[K7 s. 1716]].'
      },
      {
        t: 'Omfalosel veya gastroşizis kapatılırken intragastrik basıncın 20 cm H2O’nun ya da tepe inspiratuvar basıncın 35 cm H2O’nun üzerine çıkması, tek aşamalı primer kapatmanın güvenle tamamlanabileceğini gösterir.',
        d: false,
        n: 'Yanlış. İntragastrik/intravezikal basınç >20 cm H2O, PIP >35 cm H2O veya EtCO2 >50 mm Hg, Silastic silo ile aşamalı kapatma için önerilen ölçütlerdir; primer kapatma abdominal kompartman sendromu yapabilir [[K7 s. 1716]].'
      }
    ]
  );

  VERI.sorular['kl19d-3'] = soru(
    3,
    'Çocuklarda akut üst hava yolu acilleri, KBB girişimleri ve Trizomi 21, kistik fibrozis ile skolyoz hakkında aşağıdaki ifadelerden hangileri doğrudur?',
    'K7 Bölüm 42 · Pediatrik anestezi',
    [
      {
        t: 'Miringotomi ve timpanostomi tüpü yerleştirilmesi sırasında azot protoksitin orta kulağa difüzyonu, timpanoplastiyle aynı şiddette greft ayrılması ve basınç artışı sorununa yol açar.',
        d: false,
        n: 'Yanlış. Timpanoplastinin aksine miringotomide orta kulak havalandırılmadan önceki anestezi maruziyeti çok kısa (10–15 dk işlem) olduğundan N2O difüzyonu sorun değildir [[K7 s. 1721]].'
      },
      {
        t: 'Akut epiglottitte laringospazmı tetikleyebileceğinden anestezi indüksiyonundan önce laringoskopi yapılmamalı; çoğu olguda indüksiyon oturur pozisyonda inhalasyonla yapılır.',
        d: true,
        n: 'Doğru. Epiglottitte önceden trakeostomi hazırlığı yapılır, uyanıkken laringoskopi yapılmaz, oturur inhalasyonla normalden 0,5–1 numara küçük oral ETT yerleştirilir [[K7 s. 1719]].'
      },
      {
        t: 'Trizomi 21’li (Down sendromu) hastalarda laringoskopi sırasında doğuştan bağ gevşekliğine bağlı atlantooksipital dislokasyonu önlemek için boyun fleksiyonundan kaçınılmalıdır.',
        d: true,
        n: 'Doğru. Down sendromunda atlantooksipital instabilite nedeniyle boyun fleksiyonu tehlikelidir; ayrıca ETT genellikle yaşa göre tahmin edilenden küçüktür [[K7 s. 1721–1722]].'
      },
      {
        t: 'Müsküler distrofiye bağlı skolyozu olan çocuklarda süksinilkolin güvenli bir hızlı seri indüksiyon seçeneği olup yalnızca idiyopatik skolyozda kontrendikedir.',
        d: false,
        n: 'Yanlış. Müsküler distrofiye bağlı skolyozu olan hastalar süksinilkolinin ağır etkilerine (hiperkalemi, miyoglobinüri, süreğen kontraktürler), aritmilere ve MH benzeri olaylara yatkın olduğundan süksinilkolinden kesinlikle kaçınılır [[K7 s. 1723]].'
      },
      {
        t: 'Tonsillektomi sonrası kanama nedeniyle reoperasyona alınan bir çocukta aktif hava yolu obstrüksiyonu yoksa önce intravasküler hacim yerine konmalı, ardından NG aspirasyonu ve hızlı seri indüksiyon yapılmalıdır.',
        d: true,
        n: 'Doğru. Hava yolu tıkanıklığı mevcut veya yakın değilse önce volüm restore edilir, yutulan kan NG ile boşaltılıp RSI uygulanır [[K7 s. 1720]].'
      }
    ]
  );
})();
