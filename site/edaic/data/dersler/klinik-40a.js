VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl40a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['ilkeler', 'İlkeler ve sınıflar'],
    ['figsit', 'FIGS-IT: İUT ve kalp'],
    ['luto', 'LUTO ve TRAP'],
    ['ttts', 'TTTS ve ABS'],
    ['kdh', 'KDH ve FETO'],
    ['mmc', 'Miyelomeningosel'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/40a'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 40 · Ders 40a · Miller ek',
    baslik: 'Fetal cerrahi ilkeleri, minimal invaziv girişimler (FIGS-IT) ve fetoskopik cerrahi (TTTS, FETO, miyelomeningosel)',
    lede: `Çoğu fetal anomali doğum sonrası tedavi edilir; ancak geri dönüşümsüz organ hasarı veya ölümün erken müdahaleyle azaltılabildiği seçilmiş olgularda minimal invaziv, açık ya da intrapartum fetal girişimler uygulanır. ${K8(482)}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl40a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl40a-ilkeler">
  <h2>Fetal cerrahi ilkeleri, seçim ölçütleri ve üç girişim sınıfı</h2>
  <p class="intro">Fetal tedavide maternal güvenlik ve "zarar verme" ilkesi her kararın önünde gelir; müdahale yalnızca geri dönüşümsüz son organ hasarının doğum öncesi düzeltmeyle hafifletilebildiği durumlarda düşünülür. ${K8(482)}</p>



  <p>Gebede non-obstetrik cerrahinin genel maternal fizyolojisi ve anestezi temelleri önceki derste işlenmiştir (<a href="#/dersler/klinik/18e">Bölüm 18e · Gebede non-obstetrik cerrahi</a>); fetal cerrahi buna ek olarak fetal anestezi-analjezi, fetal izlem, uterin gevşeme, acil fetal bradikardi veya maternal kanama hazırlığı ve postoperatif tokoliz gerektirir. ${K8(482)} Aileye fetal tedavi olmadan gebeliğin devamı veya planlı sonlandırılması seçenekleri dâhil çok disiplinli danışmanlık sunulur. ${K8('482–483')}</p>

  <div class="card">
    <p><strong>Fetal girişim için sekiz ön koşul</strong> ${K8(482)}</p>
    <ol>
      <li>Fetal lezyonun kesin olarak tanınması. ${K8(482)}</li>
      <li>Lezyonun ilerleyişinin ve şiddetinin öngörülebilmesi. ${K8(482)}</li>
      <li>Müdahaleye kontrendikasyon oluşturabilecek ciddi ek anomalilerin dışlanması. ${K8(482)}</li>
      <li>Tedavisiz durumda fetal ölüm, geri dönüşümsüz organ hasarı veya ağır morbidite gelişmesi ve prenatal girişimin neonatal sonuca yarar sağlaması. ${K8(482)}</li>
      <li>Anne riskinin kabul edilebilir düzeyde düşük olması. ${K8(482)}</li>
      <li>Tekniğin hayvan modellerinde uygulanabilirliğinin gösterilmesi. ${K8(482)}</li>
      <li>Etik kurul onaylı protokollerle, annenin bilgilendirilmiş onamı alınarak uzmanlaşmış merkezde uygulanması. ${K8(482)}</li>
      <li>Ailenin biyoetik ve psikolojik danışmanlığı da kapsayan uzman bakıma erişebilmesi. ${K8(482)}</li>
    </ol>
  </div>

  <div class="tbl-wrap">
    <table class="tbl">
      <thead><tr><th>Girişim sınıfı</th><th>Anestezi ve teknik</th><th>Uterus ve doğum yolu</th><th>Başlıca riskler</th></tr></thead>
      <tbody>
        <tr><td><strong>Basit invazif: FIGS-IT</strong></td><td>USG kılavuzlu perkütan girişim. Genellikle lokal infiltrasyon veya nöroaksiyel blok ${K8(482)}</td><td>Histerotomi uygulanmaz. Bu ve sonraki gebeliklerde vajinal doğum mümkün ${K8(483)}</td><td>Erken membran yırtılması (EMR), preterm eylem, fetal bradikardi ${K8('483')} ${K8(485)}</td></tr>
        <tr><td><strong>Basit invazif: Fetoskopi</strong></td><td>Gerçek zamanlı USG + kamera kılavuzlu perkütan endoskopik aletler; lokal veya nöroaksiyel blok ${K8(483)} ${K8(490)}</td><td>Histerotomi yok; vajinal doğum korunur, ancak EMR riski önemlidir ${K8(483)}</td><td>Preterm EMR, erken doğum, koryoamniyon ayrılması ${K8(483)} ${K8(491)}</td></tr>
        <tr><td><strong>Açık fetal cerrahi</strong></td><td>Genellikle genel anestezi; maternal laparotomi, histerotomi ve derin uterin gevşeme ${K8('482–483')}</td><td>Sonraki tüm gebeliklerde rüptür riski nedeniyle sezaryen gerekir ${K8(483)}</td><td>Preterm EMR, oligohidramniyoz, pulmoner ödem, kanama, koryoamniyonit, uterus rüptürü ${K8(483)}</td></tr>
        <tr><td><strong>İntrapartum (EXIT)</strong></td><td>Uteroplasental baypas altında hava yolu veya rezeksiyon (2,5 saati aşsa da normal kord pH/CO₂ ile); gerekirse EKMO başlatılabilir (<a href="#/dersler/klinik/40b">Bölüm 40b</a>) ${K8(484)}</td><td>Kord dolaşımı fetal hava yolu veya dolaşım desteği sağlanana kadar korunur ${K8(484)}</td><td>Kanama için hazırlık ve uterin gevşemenin planlanması ${K8(482)}</td></tr>
      </tbody>
    </table>
  </div>

  ${sekil('yaklasim', 'Perkütan girişime bir örnek · kordon kesitinde ven seçimi', `Kordosentez için hedef damarı ve iğne ucunu seçin. ${K8('485')}`)}

  <p><strong>Görüntüleme ve tarihsel temel:</strong> Yüksek çözünürlüklü gerçek zamanlı USG (1. trimester CVS, amniyosentez, kordosentez) tüm girişimlerin temel kılavuzudur; kemik artefaktından etkilenmeyen fetal MRG tamamlayıcı tanı sağlar. ${K8(484)} Tarihte 1960’larda Liley (intraperitoneal transfüzyon), 1970’lerde Liggins (maternal kortikosteroidle sürfaktan artırımı) ve 1980’lerde Harrison ile Rosen (ilk insan vezikostomisi, uterin gevşeme ve fetal anestezi) alanı başlatmıştır. ${K8(484)}</p>
  <h3>Anne ve fetüs için ortak karar</h3>
  <p>Ölçütlerin temeli 1982’de beş ülkeden 13 merkezin katıldığı toplantıda atılmıştır. ${K8(482)} İlk görüşmede iki ayrı soru yanıtlanır. Lezyon doğumdan sonra düzeltilebilse bile bekleme döneminde fetüsün hangi işlevi kaybetmesi beklenir? Bu kaybı azaltmak için sağlıklı bir gebenin üstleneceği risk kabul edilebilir mi? Zaman içinde ağırlaşması beklenmeyen ya da yenidoğanda güvenle ele alınabilecek bir anomali, yalnız erken tanı konduğu için fetal girişim endikasyonu oluşturmaz. ${K8('482–483')}</p>
  <p>Bir fetal kalp kapağının açılmasında amaç, dolaşımın başka bir yola yönelmesiyle geride kalan ventrikülün büyümesine zaman kazandırmaktır. Miyelomeningoselde ise anatomik defekt zaten oluşmuştur. Açık nöral dokunun daha fazla zedelenmesi önlenmeye çalışılır. Doğum anında hava yolunun sağlanamadığı olgularda yarar başka bir zamana aittir: plasenta desteği, solunum güvenceye alınana kadar fetüse zaman kazandırır. ${K8('483–486')} ${K8(493)} ${K8('482')}</p>
  <p>Adayın değerlendirmesinde radyolog ve perinatolog görüntüleme bulgularını, genetik uzmanı eşlik eden anomalileri, neonatolog da doğum sonrası tedavi olasılığını ekip ile tartışır. Cerrahi ve anestezi ekipleri erişimin uygulanabilirliğini ve maternal riski değerlendirir. Psikolojik danışmanlık ile sosyal hizmet desteği, ailenin girişim ve bekleme seçenekleri arasındaki kararı için bakımın parçasıdır. ${K8('483')}</p>
  <p>Onam görüşmesi yalnız fetal yararı kapsamaz. Erken membran yırtılması, prematürite ve histerotominin sonraki doğumlara etkisi anneyle işlem öncesinde konuşulur. Gebeliğin tedavisiz devamı ve sonlandırılması da değerlendirilir. Merkezler için önerilen yapı, etik denetim altında araştırma, ortak veri paylaşımı ve aileye kapsamlı danışmanlığı bir arada içerir. ${K8('482–483')}</p>
  <p>Uluslararası fetal tıp ve cerrahi kayıtlarının amacı, tek bir merkezin az gördüğü durumlarda teknikleri ve sonuçları karşılaştırabilmektir. Amerikan obstetri ve pediatri kuruluşlarının biyoetik önerileri de ortak fetal tedavi ağına katılımı vurgular. ${K8('483')}</p>
  <p>Perkütan yöntemde karın ve uterus duvarından ince bir alet geçirilir. Fetoskopi eklenirse operatör hem ultrason kesitini hem de kameranın gösterdiği yüzeyi kullanır. Açık cerrahide uterusu açmak ve ameliyat boyunca gevşek tutmak gerekir. Membranların ayrılması, suların erken gelmesi ve doğum eyleminin başlaması, fetal girişimin teknik olarak tamamlandığı olgularda bile sonucu belirleyebilir. ${K8('482–483')}</p>
  <p>EXIT sırasında kordun gaz değişimini sürdürmesi, doğum sonrası hipoksi gelişmeden hava yolunu güvenceye alma fırsatı verir. Örnek endikasyonlar laringeal stenoz veya web, kistik higroma, lenfanjiyom ve servikal teratomdur. Bu ilkeden ağır kardiyopulmoner hastalıkta EKMO başlatılırken ya da seçilmiş akciğer ve sakral kitleler çıkarılırken de yararlanılmıştır. ${K8('484')}</p>
  <h3>Tanı görüntüsü girişim planına nasıl dönüşür?</h3>
  <p>Ultrason transdüserleri ve dijital sinyal işleme, hem yakın hem uzak alandaki yapıların ayırt edilmesini geliştirmiştir. Gerçek zamanlı inceleme, tanıda yapıyı tarif etmekle kalmaz, iğne ilerlerken hedefin yerini de gösterir. Açık cerrahide bile başlangıçta erişim yerinin belirlenmesi ve sonraki fetal izlemin planlanması için kullanılır. ${K8('484')}</p>
  <p>Koryon villusu örneklemesi, embriyofetoskopi, amniyosentez, kord kanı örneği ve fetal biyopsi bu gelişmenin tanısal uygulamalarıdır. Tanıyı erken kesinleştirmek, aileyi bilgilendirmek ve girişim uygunsa gebelik haftasını seçmek için zaman kazandırır. Girişim planlanmasa bile antepartum bakımın veya doğumun hangi merkezde yapılacağı değişebilir. ${K8('484')}</p>
  <p>Fetal MRG geniş bir alanı, kemiklerin akustik gölgesinden etkilenmeden gösterir. Görüntü alma süresinin kısalması hareket artefaktını azaltır. Ultrasonun yetersiz kaldığı anatomik ayrıntı böylece değerlendirilebilir. Maliyet ve erişilebilirlik merkezler arasında değişir. Perkütan aleti gerçek zamanlı yönlendiren temel yöntem ultrasondur. ${K8('484')}</p>
  <p>Liley’nin intraperitoneal tekniğinde verilen eritrositler diyafram altı lenfatiklerden torasik kanala ve oradan fetal dolaşıma geçiyordu. Doğrudan umbilikal damara ulaşmak başlangıçta güvenilir değildi. 1981’de fetoskopik bir yöntem tanımlandı. Daha yüksek çözünürlüklü ultrason, daha sonra damara doğrudan iğneyle girişe olanak sağladı. ${K8('484')}</p>
  <p>Koyun ve primat çalışmalarında cerrahi teknikle birlikte uterin gevşeme ve fetal anestezi de araştırıldı. İlk başarılı insan vezikostomisinde amaç bilateral hidronefroza neden olan çıkış tıkanıklığını gidermekti. Alanın kanıtı başlangıçtaki tek olgu bildirimlerinden ileriye dönük kontrollü çalışmalara uzanır. Bölümde randomize kanıtın örnekleri TTTS lazer tedavisi ve açık prenatal MMC onarımıdır. ${K8(482)} ${K8('484')}</p>

</section>

<section class="wrap blk ders-sec" id="kl40a-figsit">
  <h2>FIGS-IT girişimleri: fetal anemi (İUT) ve doğumsal kalp anomalileri</h2>
  <p class="intro">Görüntü kılavuzlu perkütan girişimler (FIGS-IT), histerotomi olmadan iğne veya balon kateterle fetal dolaşıma ya da kalp boşluklarına erişim sağlar. ${K8('483–486')}</p>



  <h3>Fetal anemi ve intrauterin transfüzyon (İUT)</h3>
  <p>RhD immünoglobulin profilaksisiyle RhD’ye bağlı fetal anemi ~1/1000 gebeliğe inmiş olsa da diğer eritrosit antijenleri, parvovirüs B19, maternal-fetal kanama ve homozigot talasemiyle toplam sıklık ~6/1000 canlı doğumdur. ${K8(484)} Tarama amacıyla orta serebral arter (MCA) pik sistolik hızı kullanılır; medyanın 1,5 katının üzeri (>1,5 MoM) orta–şiddetli anemiyi gösterir (seri transfüzyonlarda yalancı pozitifliği azaltmak için eşik artırılabilir). ${K8('484–485')} Kesin tanı kordosentezle konur; umbilikal ven girişi güvenilir olmadığından 18. haftadan önce intravasküler yol yerine intraperitoneal transfüzyon tercih edilebilir. ${K8(485)}</p>

  <div class="cols">
    <div class="card">
      <h3>İUT tekniği ve fetal ilaçlar</h3>
      <ul>
        <li><strong>Erişim:</strong> Lokal anestezi altında (fetüs doğurtulabilecek gebelik haftasına ulaştıysa acil sezaryen hazırlığıyla) plasental kordon girişine yakın umbilikal vene 20 veya 22 G iğneyle girilir; artere girilmesi uzamış kanama ve spazmla fetal bradikardi yapar. ${K8(485)}</li>
        <li><strong>Fetal analjezi/paralizi:</strong> İntrahepatik ven girişi ağrı reseptörlerini uyardığından fetüse İM fentanil (10–20 µg/kg) verilir; fetal hareketi engellemek için İM roküronyum 2,5 mg/kg (doğrudan umbilikal vene 1,0 mg/kg) uygulanabilir. ${K8(485)}</li>
        <li><strong>Transfüzyon:</strong> Tip O Rh(-), ışınlanmış, viral taranmış eritrosit süspansiyonu %45–55 Hct hedefiyle 5–10 mL/dk hızda verilir; fetal Hb günde ~0,3 g/dL azaldığından 1–3 haftada bir tekrarlanır. ${K8(485)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>İUT sonuçları ve komplikasyonlar</h3>
      <ul>
        <li>İşlem başına perinatal fetal kayıp ~%2, geçici fetal bradikardi %8; acil sezaryen, enfeksiyon, preterm EMR ve erken doğum işlemlerin ~%3’ünde görülür. ${K8(485)}</li>
        <li>Güncel genel sağkalım %95’i aşsa da hidropik fetüslerde belirgin düşüktür. ${K8(485)}</li>
        <li>Uzun süreli izlemde (n=291) %4,8 nörogelişimsel bozukluk (serebral palsi %2,1, ciddi gecikme %3,1, bilateral sağırlık %1) saptanmıştır; ciddi hidrops bağımsız risk etkenidir. ${K8(485)}</li>
      </ul>
    </div>
  </div>

  <h3>Doğumsal kalp anomalileri ve perkütan balon valvüloplasti</h3>
  <p>Konjenital kalp hastalıkları ~1/100 canlı doğumda görülür (en sık VSD); tanı 12–16. haftada mümkün olsa da genellikle 18–22. haftada konur. ${K8(485)} Kapak ya da septum düzeyinde girişim düşünülen üç örnek vardır: (1) kritik aort darlığında gelişen hipoplastik sol kalp sendromunu (HLHS) önlemek için aortik balon valvüloplasti, (2) kısıtlayıcı/sağlam atriyal septumlu HLHS’de atriyal septostomi (stentsiz kapanma eğilimi; stent başarısı %44–62) ve (3) sağlam ventriküler septumlu pulmoner atrezide pulmoner valvüloplasti (7/11 teknik başarı). ${K8('485–487')} İn utero kalp pili girişimleri çoğunlukla başarısızdır. ${K8(487)}</p>

  <ul>
    <li><strong>Aortik valvüloplasti tekniği:</strong> Fetüs sol göğsü önde konumlandırılır (eksternal versiyon için gerekirse maternal genel anestezi, genelde lokal/nöroaksiyel blok + fetüse İM fentanil ve paralitik; fetal resüsitasyon ilaçları hazır); 18 veya 19 G kanül sol ventrikül apeksinden geçirilerek stenotik aort kapağı koroner balonla şişirilir. ${K8('485–486')}</li>
    <li><strong>Sonuçlar ve riskler:</strong> Teknik başarı ~%75, canlı doğum %90, başarılıların ~%50’sinde doğumda biventriküler dolaşım, ~%40’ında aort yetmezliği gelişir; derlemede fetal bradikardi %52 (Linz/Boston %17–38), hemoperikardiyum/efüzyon %20 (%13–14), ventriküler tromboz %15–21, erken doğum %16 ve neonatal ölüm %16 bildirilmiştir. ${K8(486)}</li>
  </ul>
  ${sekil('figsit', 'Aortik valvüloplasti · balon hangi eksende ilerler?', `Şemada sol ventrikül apeksi ile kapak aynı giriş hattındadır. ${K8('486')}`)}

  <h3>Anemide tarama, doğrulama ve tekrar transfüzyonu</h3>
  <p>MCA Doppler sonucu bir hız ölçümüdür. Değer, o gebelik haftasındaki medyana bölünerek yorumlanır. Önceleri seri amniyosentez örneklerindeki bilirubinin spektral analiziyle karar veriliyordu. Doppler, fetüse iğneyle girilmeden orta veya ağır anemi açısından tarama yapılmasını sağlar. Aneminin derecesini transfüzyondan hemen önce belirleyen referans yöntem ise umbilikal venden fetal kan örneği almaktır. ${K8('484–485')}</p>
  <p>Seri transfüzyon yapılan bir fetüste aynı hız eşiğini her kontrolde uygulamak yalancı pozitif sonuçlara yol açabilir. Kaynak, sonraki transfüzyonlarda eşiğin artırılabileceğini bildirir. Fetal anestezinin transfüzyon sonrasındaki MCA sistolik hız örüntüsünü değiştirmediğine ilişkin sınırlı kanıt vardır. Doppler ile doğrudan ölçülen hemoglobin bu nedenle farklı klinik sorulara yanıt verir. ${K8('484–485')}</p>
  <p>Giriş yeri seçilirken damar çapı kadar iğnenin işlem boyunca sabit kalması da önemlidir. Plasentaya tutunma noktası bu yüzden tercih edilir. Seçilmiş olgularda kordonun serbest halkasına ya da umbilikal venin karaciğer içindeki bölümüne ulaşılabilir. İntrahepatik yolda iğne fetal dokudan geçer. Bu fark, fetal analjezi planını değiştirir. ${K8('485')}</p>
  <p>Kordda bilinen ağrı reseptörü yoktur. Karaciğer yolundan iğne girişinde fentanilin stres yanıtını azalttığı gösterilmiştir. Bir çalışmada giriş yerleri arasında hormon yanıtı farklı bulunmamıştır. Ancak aneminin kendisi ve transfüzyonla damar içi hacmin artması da hormon düzeylerini etkileyebilir. Bu nedenle tek bir hormonal ölçüm ağrıyı güvenle dışlamaz. ${K8('485')}</p>
  <p>Kas gevşetmenin hedefi işlem sırasında iğnenin yer değiştirmesini ve venin yaralanmasını azaltmaktır. Maternal lokal anestezi, fetal analjezi ve fetal hareketsizlik ayrı amaçlara yöneliktir. Anestezist gebelik haftası elveriyorsa acil sezaryene hazırdır. Takipte geçici bradikardi ile uzayan veya doğum gerektiren bir komplikasyonun ayrılması gerekir. ${K8('485')}</p>
  <p>Eritrosit hacmi planlanırken gebelik haftası, tahmini fetal ağırlık, donör ünitesinin hemoglobini ve işlem öncesi fetal hemoglobin birlikte değerlendirilir. İnfüzyon sürerken Doppler ile iğne ucu izlenebilir. Aralıklı kan örnekleri hedef hematokrite ulaşıldığını gösterir ve son hacmi belirlemeye yardım eder. Kaynakta tüm fetüslere uygulanacak tek bir sabit hacim verilmez. ${K8('485')}</p>
  <p>Sonraki transfüzyonun zamanı önceki işlemden sonra hemoglobinin ne hızda düştüğüne bağlıdır. İşlem başına kayıp ile bir tedavi dizisi sonundaki genel sağkalımın paydaları farklıdır. Özellikle girişim öncesinde ağır hidrops bulunması hem daha düşük sağkalımla hem de ilerleyen yaşta nörogelişimsel bozuklukla ilişkilidir. ${K8('485')}</p>
  <p>Hemolitik hastalık nedeniyle tedavi edilen 291 çocuğun izlemi ortalama 8,2 yaşında yapılmıştır. Yaş aralığı 2–17 yıldır. Serebral palsi, ağır gelişme gecikmesi ve iki taraflı sağırlık gibi sonuçlar ayrı ayrı değerlendirilmiştir. Tedavi sonrası yüksek canlı doğum oranı, ağır hidropsu olan çocukların nörogelişimsel izlem gereksinimini ortadan kaldırmaz. ${K8('485')}</p>
  <h3>Kapak darlığında teknik başarı ve dolaşım sonucu</h3>
  <p>Belirgin aort darlığında kan düşük dirençli foramen ovale yoluna yönelir ve sol ventrikülün gelişimi geride kalır. Seçimde darlığın ciddiyeti, hipoplastik sol kalbe ilerleme bulguları, kapağa ulaşabilme olasılığı ve doğumda iki ventriküllü dolaşım potansiyeli birlikte tartılır. Ağır kalp defektlerinde bildirilen erken çocukluk mortalitesi %25–35’tir ve sağ kalanlarda nörogelişimsel sorunlar görülebilir. ${K8('485–486')}</p>
  <p>Sol göğsün önde olması, maternal karından fetal apeks ve aort çıkış yoluna kesintisiz bir hat sağlar. Ultrason altında kanül uterusu ve fetal göğüs duvarını geçer. Kanül ucu stenotik açıklığın önünde çıkış yoluyla aynı eksende olmalıdır. Balon kılavuz tel üzerinden yerleştirilip anülüste birkaç kez şişirilir ve söndürülür. ${K8('486')}</p>
  <p>Fetal konum uygun değilse dışarıdan versiyonu kolaylaştıracak uterin gevşeme için genel anestezi seçilebilir. Bazı olgularda küçük bir laparotomi de kanülün eksenini iyileştirir. İğne geçirilmeden önce fetal intramüsküler analjezi ve kas gevşetme uygulanır. Hemoperikardiyum ve bradikardi olasılığı, fetal resüsitasyon ilaçlarının girişim başlamadan hazır edilmesini gerektirir. ${K8('486')}</p>
  <p>Balonun kapağı geçip açması teknik başarıdır. İzlemde aort ve mitral kapağın gelişmesi, sol ventrikül işlevi, canlı doğum ve doğumda iki ventrikülün dolaşıma katılması ayrı sonuçlardır. Başarıyla genişletilen bir kapakta aort yetmezliği gelişirse sonraki ventrikül büyümesi sınırlı kalabilir. Bu yüzden teknik başarı yüzdesiyle doğumdaki dolaşım oranı aynı anlamda kullanılamaz. ${K8('486')}</p>
  <p>Linz serisinde 24, Boston serisinde 70 girişim değerlendirilmiştir. Bradikardi sırasıyla %17 ve %38, perikardiyal efüzyon %13 ve %14, ventriküler tromboz %21 ve %15, fetal ölüm %13 ve %8’dir. Sistematik derlemedeki %16 neonatal ölüm doğum sonrasına aittir. Merkez serilerindeki fetal ölümle birleştirilerek tek bir risk aralığı gibi yorumlanmamalıdır. ${K8('486')}</p>
  <p>Atriyal septostomide genişletilen açıklık zamanla daralabilir. Stent bu soruna yönelik olsa da küçük serilerde yerleştirme ancak %44–62 oranında başarılmıştır. Pulmoner valvüloplastide amaç sağ ventrikül gelişimini korumaktır. On bir girişimin yedisinde teknik başarı bildirilmiş, uzun dönem için yeterli sonuç verisi elde edilmemiştir. ${K8('486–487')}</p>
  <p>Kalp tümörü ya da anevrizmaya eşlik eden durumlarda perikardiyosentez de fetal kardiyak girişimler arasında sayılır. Diğer bir araştırma alanı, anne yoluyla verilen antiaritmiklere yanıt vermeyen fetal aritmilerde kalp pilidir; ilk denemeler sıklıkla başarısız olmuştur. ${K8('485–487')}</p>

</section>

<section class="wrap blk ders-sec" id="kl40a-luto">
  <h2>Obstrüktif üropati (LUTO) ve ikiz ters arteriyel perfüzyon (TRAP)</h2>
  <p class="intro">Alt üriner sistem obstrüksiyonu (LUTO) oligohidramniyozla akciğer gelişimini durdururken, TRAP sekansında akardiyak ikiz normal pompa ikizi yüksek debili kalp yetmezliğine sürükler. ${K8('487–488')}</p>

  ${sekil('luto', 'TRAP sekansında radyofrekans elektrodu', `Açılmış elektrot uçları Şekil 63.3’teki çalışma konumunda gösterilmiştir. ${K8('488')}`)}

  <div class="cols">
    <div class="card">
      <h3>LUTO (2/10.000 canlı doğum)</h3>
      <ul>
        <li><strong>Neden ve prognoz:</strong> Erkeklerde en sık posterior üretral valv (PUV), kızlarda üretral obstrüksiyon ve karmaşık anomaliler; bilateral/üretral tam obstrüksiyonda perinatal mortalite %90’a çıkar, sağ kalanların >%50’sinde böbrek yetmezliği görülür; doğum sonrası düzeltilenlerin %25–30’u 5 yaşına kadar diyaliz gerektirir. ${K8(487)}</li>
        <li><strong>Gelişimsel sonuçlar (Kutu 63.1):</strong> Oligohidramniyoz (Potter yüzü, hipoplastik akciğer, fleksiyon kontraktürü), hidronefroz (tip 4 kistik displazi, böbrek yetmezliği) ve megasistis/hidroüreter (karın kas defekti, <em>prune belly</em>). ${K8(487)}</li>
        <li><strong>Kötü belirteçler:</strong> Erken başlangıç, ağır oligohidramniyoz, ek anomali ve yüksek fetal idrar elektrolitleri, ozmolalite, protein ile β2-mikroglobulin. ${K8(487)}</li>
        <li><strong>VAS vs fetal sistoskopi:</strong> Çift sarmallı kapaksız vezikoamniyotik şant (VAS) lokal anesteziyle yerleştirilir; %60’a varan şant malfonksiyonu/göçü ve gastroşizis riski taşır; PLUTO RKÇ’si (31/150 hasta) 28 gün, 1 ve 2 yaşta mortalite yararı gösterse de 2 yaşta yalnız 2 çocukta normal böbrek işlevi saptandı. ${K8(487)} Fetal sistoskopi ölümcül üretral atreziyi PUV’dan ayırır ve PUV lazer ablasyonuna olanak tanır. ${K8('487–488')}</li>
      </ul>
    </div>
    <div class="card">
      <h3>TRAP sekansı (1/35.000 gebelik)</h3>
      <ul>
        <li><strong>Patofizyoloji:</strong> Monozigotik ikizlerin 1/100’ünde ve üçüzlerin 1/30’unda bir ikizin kalbi yoktur veya işlevsizdir; umbilikal arter yoluyla pompa ikizden retrograd perfüze olur. ${K8(488)}</li>
        <li><strong>Doğal seyir:</strong> Pompa ikizi yüksek debili KKY, polihidramniyoz, hidrops ve erken doğum riski taşır; tedavisiz pompa ikiz ölümü %35–55, ortalama doğum 29. haftadır. ${K8(488)}</li>
        <li><strong>Tedavi ve zamanlama:</strong> Akardiyak ikizin umbilikal kord tabanının perkütan radyofrekans ablasyonu (RFA; 98 vakada %80 sağkalım, ort. 37. hafta doğum) veya intrafetal lazer; ablatif teknikler kord ligasyonu veya oklüzyonundan muhtemelen üstündür; 12. haftada uygulanabilir, 16. haftadan sonraya ertelenirse pompa ikizlerin 1/3’ünde ciddi KKY/ölüm gelişebilir. ${K8(488)}</li>
        <li><strong>Anestezi ve izlem:</strong> Lokal infiltrasyon veya nöroaksiyel blok; başarı işlem sonunda ve 12–24 saat sonra akardiyak ikizde akım yokluğuyla doğrulanır. ${K8(488)}</li>
      </ul>
    </div>
  </div>
  <h3>İdrar yolu tıkanıklığında hangi sonuç değişebilir?</h3>
  <p>Üriner tıkanıklık üreteropelvik bileşkede, üreterovezikal bileşkede veya üretrada olabilir. Üst yollardaki tıkanıklığın tek ya da çift taraflı olması önemlidir. Üretral ya da iki taraflı tıkanıklıkta azalan idrar çıkışı amniyotik sıvıyı da azaltır. Böbrekteki hasar, akciğer hipoplazisi ve ekstremite kontraktürleri aynı tıkanıklığın farklı sonuçlarıdır. ${K8('487')}</p>
  <p>Erkek fetüste bilateral hidronefrozun en sık nedeni posterior üretral valvdir. Ayırıcı tanıda ektopik üreter, üreterosel, megasistis-megaüreter, multikistik böbrek ve daha karmaşık anomaliler vardır. Sistoskopide üretral atrezinin valvden ayrılması bu nedenle tedaviyi değiştirir. Atrezide yalnız mesaneyi boşaltmak altta yatan ağır gelişim kusurunu gidermez. ${K8('487')}</p>
  <p>Ultrasonda üriner sistem genişlemesi ve böbrek çapı hidronefrozu derecelendirmede kullanılır. Önerilen sınıflamalardan biri amniyotik sıvı indeksi, böbreğin görüntüsü ve fetal idrar kimyasını birlikte değerlendirir. Ağır oligohidramniyoz eşlik eden yapısal anomalilerin görülmesini güçleştirdiğinde MRG ek bilgi sağlayabilir. Görüntüleme bulguları, girişimden yarar görme olasılığı ile birlikte yorumlanır. ${K8('487')}</p>
  <p>Beklenen morbiditeyi tıkanmanın düzeyi ve süresi, başlangıçtaki gebelik haftası ve fetüsün cinsiyeti etkiler. Erken doğumdan sonra üriner sistemi boşaltmak mümkün olsa da çok erken doğan bebekte akciğer olgunlaşmamıştır. Böylece böbreği daha erken dekomprese etmenin olası yararı, prematüritenin solunumsal yüküyle sınırlanır. ${K8('487')}</p>
  <p>Şantın bir kıvrımı mesanede, diğeri amniyotik boşlukta kalır. Kapaksız lümen idrarı tıkanıklığın ötesine taşır. Çok az amniyotik sıvı varsa önceden boşluğa sıvı verilmesi yerleştirmeyi kolaylaştırabilir. Hayvan modellerinde bu yolla mesane boşalması ve akciğer gelişimi düzelmiş, mesane duvarında fibrozis ve displastik renal değişiklikler azalmıştır. ${K8('487')}</p>
  <p>İnsanda yerleştirme güçlüğü, lümen tıkanması ve şantın göçü teknik başarıyı sınırlar. Fetal travma, karın duvarı hasarı, gastroşizis ve amniyoperitoneal kaçak doğrudan erişimle ilişkili sorunlardır. Enfeksiyon, preterm membran yırtılması, erken eylem ve doğum da anne ve fetüs için izlenmesi gereken komplikasyonlardır. ${K8('487')}</p>
  <p>VAS serilerinde neonatal sağkalım %40–90 arasında değişmiştir. Sağ kalanların yaklaşık yarısında böbrek işlevi normaldir. 2015’e kadar olan çalışmaların meta-analizinde perinatal sağkalım şantla %57, standart bakımla %39 bulunmuştur. İki yaş sağkalımı ve böbrek işlevi açısından fark gösterilememiştir. Erken sağkalım avantajı, kalıcı renal korunmanın kanıtı sayılamaz. ${K8('487')}</p>
  <p>PLUTO çalışması, dört yıldan uzun sürede hedeflediği 150 olgunun ancak 31’ini kaydedebilmiştir. Küçük grupta şant lehine 28 günlük, bir ve iki yıllık mortalite bulguları bildirilmiştir. İki yaşında normal böbrek işlevi olan yalnız iki çocuk bulunması ve her iki grupta ağır morbidite görülmesi, aileye anlatılacak yararın sınırlarını belirler. ${K8('487')}</p>
  <p>Valv saptanan fetüste sistoskopik lazer ile obstrüksiyon açılınca hem mesane basıncı azalabilir hem de amniyon sıvısı normale dönebilir. Geriye dönük seriler müdahalesiz izleme göre altı aylık sağkalımda, şanta göre doğumdaki renal işlevde olası kazanım bildirmiştir. Uzun dönem böbrek, mesane ve nörolojik işlevler için ileriye dönük doğrulama gerekir. ${K8('487–488')}</p>
  <h3>TRAP’ta tedavi edilen dolaşım</h3>
  <p>TRAP’ta ağır anomalili ikizin kalbi yoktur veya işlev görmez. Kan, pompa ikizden damar bağlantıları üzerinden gelir ve alıcının umbilikal arterinde olağan yönün tersine ilerler. Dönüş dolaşımı da plasental değişim yatağını atlayabilir. Yetersiz perfüzyon akardi ve baş gelişimindeki ağır anomalilerle ilişkilidir. Doppler’de ters arteriyel akımı göstermek tanıyı doğrular. ${K8('488')}</p>
  <p>Normal ikiz iki dolaşımın yükünü taşır. Yüksek debi kalp yetmezliği ve hidropsa ilerleyebilir. Büyüyen hidropik ikiz ve polihidramniyoz erken doğuma katkıda bulunur. Tedavinin hedefi akardiyak ikizde kalp işlevi oluşturmak değildir. İki fetus arasındaki damar bağlantısını kapatmak pompa ikizin devam eden dolaşım yükünü ortadan kaldırabilir. ${K8('488')}</p>
  <p>Kordun lazer, radyofrekans veya bipolar enerjiyle koagülasyonu, plasental bağlantıların fetoskopik lazerle kapatılması ve kord tabanına intrafetal lazer ya da RFA uygulanması tanımlanmıştır. Kord ligasyonu, kesilmesi, koil veya trombojenik materyalle tıkanması ve histerotomiyle seçici doğum da bildirilmiştir. Gözlemsel sonuçlar ablasyon lehine olsa da en uygun yöntem ve zaman kesinleşmemiştir. ${K8('488')}</p>
  <p>Enerji verildiğinde elektrot çevresinde ekojenite artabilir. USG’de bu değişikliği görmek, ters kan akımının durduğunu tek başına göstermez. İşlem bittiğinde ve 12–24 saat sonra alıcıdaki akım yeniden değerlendirilir. Girişimden sonra en sık bildirilen sorunlar preterm membran yırtılması, erken doğum ve intrauterin fetal ölümdür. ${K8('488')}</p>

</section>

<section class="wrap blk ders-sec" id="kl40a-ttts">
  <h2>İkizden ikize transfüzyon sendromu (TTTS) ve amniyotik bant sendromu (ABS)</h2>
  <p class="intro">Monokoryonik ikiz plasentasındaki tek yönlü arteriyovenöz anastomozlar eşit olmayan kan dağılımı yaratarak bir ikizde hipovolemi ve oligohidramniyoz, diğerinde ise hipervolemi ve hidrops oluşturur. ${K8(489)}</p>

  <h3>Quintero evreleri ultrasonla nasıl ayrılır?</h3>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Evre</th><th>Ayırt ettiren bulgu</th></tr></thead><tbody>
    <tr><th>I</th><td>Donörde en derin dikey cep &lt;2 cm, alıcıda &gt;8 cm. Donör mesanesi görülebilir. ${K8('489–490')}</td></tr>
    <tr><th>II</th><td>Sıvı uyumsuzluğuna ek olarak bir saatten uzun gözlemde donör mesanesi görülmez. ${K8(490)}</td></tr>
    <tr><th>III</th><td>Kaynağın Tablo 63.2’sinde evre II ölçütlerine üç Doppler bulgusundan en az biri eklenir. Umbilikal arterde diyastol sonu akım kaybı veya ters akım, duktus venozusta ters a dalgası ya da umbilikal vende pulsatil akım aranır. ${K8(490)}</td></tr>
    <tr><th>IV</th><td>Sıvı uyumsuzluğuna fetal hidrops eşlik eder. ${K8(490)}</td></tr>
    <tr><th>V</th><td>Bir veya iki ikizde kardiyak aktivite kaybolmuştur. ${K8(490)}</td></tr>
  </tbody></table></div>

  ${sekil('ttts', 'Kotiledonun kanı hangi ikize döner?', `Akım noktaları kanın yönünü gösterir. Damar çapları ve akım hızları şematiktir. ${K8('489–490')}`)}

  <p>Monokoryonik (MC) gebelikler tüm ikizlerin %20–25’ini oluşturur ve TTTS bu MC gebeliklerin ~%10’unda (1–3/10.000 doğum) gelişir. ${K8('488–489')} MC plasentaların %90–95’inde ikizler arası AV anastomoz bulunsa da %85–90 oranında görülen çift yönlü arteriyoarteriyel (AA) ve %15–20 venövenöz (VV) bağlantılar direnci eşitleyerek koruyucu rol oynar. ${K8(489)} Tanı için MC diamniyotik gebelikte donörde maksimal vertikal cep (MVP) &lt;2 cm ve alıcıda MVP &gt;8 cm olması gerekir (ikiz boyut uyumsuzluğu şart değildir); alıcıda polisitemi, poliüri ve hipertrofik kardiyomiyopati (Rychik EKO puanlaması), "sıkışmış" donörde ise İUGG, böbrek ve kalp yetmezliği gelişir. ${K8(489)}</p>

  <div class="cols">
    <div class="card">
      <h3>SFLP, ardışık lazer ve Solomon tekniği</h3>
      <ul>
        <li><strong>Seçkin tedavi:</strong> 18–26. haftalarda Evre II–IV TTTS’de selektif fetoskopik lazer fotokoagülasyonu (SFLP; 3 mm trokar alıcı kesesine, lokal + MAK veya nöroaksiyel blok) seri amniyoredüksiyona göre 28. gün ve 6. ay sağkalımı (%76 vs %56/%51) ve nörolojik sonucu anlamlı iyileştirir; ardından amniyoredüksiyon yapılır. ${K8(490)}</li>
        <li><strong>Teknik farkları:</strong> Ardışık SFLP (donör-arter AV → alıcı-arter AV → AA → VV) donör hipotansiyonunu azaltıp 30 günlük sağkalımı iyileştirir; <em>Solomon tekniği</em> ise görünen damarlardan sonra tüm vasküler ekvatoru koagüle ederek TTTS/TAPS nüksünü azaltır. ${K8(490)}</li>
        <li><strong>Sonuç/komplikasyon:</strong> İkili sağkalım &gt;%60, en az bir ikiz ~%90; %12–30 pPROM, ~%30 &lt;32. hafta doğum ve 24 ayda ort. %14 nörogelişimsel hasar (iletişim %17, motor %11, bilişsel %8, CP %6). ${K8('490–491')}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Amniyotik bant sendromu (ABS)</h3>
      <ul>
        <li><strong>Tanım ve sıklık:</strong> 3.000–15.000 canlı doğumda bir görülür. Nedeni kesinleşmemiştir. Fibröz bantlar parmakları, ekstremiteleri veya kordu sıkarak ödem ve ampütasyon yapabilir (MC ikiz girişimleri sonrası iyatrojenik de gelişebilir). ${K8(491)}</li>
        <li><strong>Fetoskopik lazer:</strong> Müdahale öncesi arteriyel akım varsa lazerle bandın kesilmesi %50–80 ekstremite form ve işlevini korur (tek ekstremite tutulumu daha iyidir); PROM oranı diğer fetoskopilerden daha yüksektir. ${K8(491)}</li>
      </ul>
    </div>
  </div>
  <h3>İkizler arasında kan aktarımını okumak</h3>
  <p>Monokoryonik gebelikte tek plasenta üzerinde iki ayrı fetal dolaşım vardır. Normal bir kotiledonda oksijeni düşük kanı getiren arter ile değişimden sonra kanı götüren ven aynı ikize aittir. Yüzeyde yan yana görülen damarların hangi kordon girişine döndüğünü izlemek, ortak kotiledonun neden iki ikiz arasında net aktarım oluşturduğunu açıklar. ${K8('488–489')}</p>
  <p>TTTS’de bir ikizin arteriyel dalı kotiledona iner ve dönüş diğer ikizin venine yönelir. Arteriyoarteriyel bir bağlantıdaki akım ise iki yönde değişebilir. Bu bağlantı iki dolaşımın direnç ve akım farkını dengeleyebilir. Dolayısıyla plasentada AV bağlantı bulunması tek başına klinik TTTS tanısı koydurmaz. Net aktarımın iki fetüsteki etkileri değerlendirilir. ${K8('489')}</p>
  <p>Sendrom çoğunlukla ilk trimesterden sonra ortaya çıkar ve gebeliğin ortasında tanınır. Alıcıda artan dolaşım yüküne polisitemi, poliüri ve polihidramniyoz eşlik eder. Kalpte hipertrofik değişiklik, hidrops ve ölüm gelişebilir. Donör ise sıvısı çok az olan kesede uterusa yaslanmış görünür. Hipovolemiyle birlikte renal ve kardiyak işlev bozulabilir. ${K8('489')}</p>
  <p>Boyut farkı ve büyüme kısıtlılığı sık eşlik eder, ancak tanı için zorunlu değildir. Quintero evresi ultrason bulgularını özetler. Rychik yaklaşımı özellikle alıcıdaki hipertrofik kardiyomiyopatinin ekokardiyografik ilerleyişini değerlendirir. İkisinin birlikte kullanılması aynı sıvı bulgularına sahip gebeliklerde kardiyak etkilenmenin farklı düzeylerde olabileceğini gösterir. ${K8('489')}</p>
  <p>Tedavi edilmiş evre I olgularında bildirilen sağkalım yaklaşık %85’tir. İleri evre hastalık tedavisiz kaldığında mortalite %80’i aşabilir. Evreye özgü ileri dönem sonuç verileri sınırlıdır. Prematürite ve beyaz cevher lezyonları uzun süreli sakatlıkla ilişkilidir. Doğumdaki gebelik haftası düştükçe nörogelişimsel bozukluk daha sık görülür. ${K8('489')}</p>
  <h3>Basıncı azaltmak ve damar bağlantısını kapatmak</h3>
  <p>Alıcı kesesinden sıvı boşaltılması uterin gerilmeyi ve maternal solunum sıkıntısını azaltabilir. Plasenta üzerindeki hidrostatik basınç düşünce perfüzyon da iyileşebilir. Seri amniyoredüksiyonun hedefi bu basınç ve hacim yüküdür. İkizler arasındaki damar bağlantısı açık kaldığı için mekanizmanın kaynağına yönelik lazerden farklı bir sonuç ölçülür. ${K8('489–490')}</p>
  <p>Amniyoredüksiyon uygulanan 223 ikiz çiftinin geriye dönük değerlendirmesinde doğumdaki toplam sağkalım %78’dir. Bir ayda alıcıların %65’i ve donörlerin %55’i yaşamaktadır. Başka bir 112 olguluk seride perinatal sağkalım %61 bulunmuştur. Bir aylık tek fetüs sağkalımı ile bir gebelikte en az bir ikizin sağkalımı farklı ölçütlerdir. ${K8('490')}</p>
  <p>Septostomi, iğneyle iki keseyi birleştirerek amniyotik basıncı eşitlemeyi amaçlar. Randomize karşılaştırmada seri amniyoredüksiyona göre sağkalım üstünlüğü görülmemiştir. Tek kese oluşursa kordonlar dolanabileceğinden nadir kullanılır. Bir ikizin dolaşımını seçici olarak kesip diğerini koruma seçeneği ise genellikle yalnız en ağır olgular için değerlendirilir. ${K8('490')}</p>
  <p>Lazer öncesi ultrasonla plasentanın yeri, iki kordun girişleri, fetüslerin anatomisi ve yönleri belirlenir. Alıcının daha geniş kesesine tel üzerinden ilerletilen trokar donör ikizin uzun eksenine dik yönlendirilir. Fetoskop kılıftan, lazer lifi fetoskopun kanalından ilerler. Membranı geçen damarların akım yönü ve büyüklüğü gerektiğinde Doppler ile doğrulanır. ${K8('490')}</p>
  <p>Bir damarın ayırıcı membranı geçmesi tek başına ablasyon gerekçesi değildir. Seçici olmayan uygulama normal damarları da kapatabilir ve daha fazla intrauterin ölümle ilişkilidir. Amaç işlevsel olarak her fetüsü kendi plasental bölgesinden beslemektir. Klinik başarı için görülebilecek bütün anormal bağlantıların tek tek ortadan kaldırılması her zaman şart değildir. ${K8('490')}</p>
  <p>Ardışık teknikte donör arterinden alıcıya giden yol önce kapatılır. Ters yöndeki bağlantı kısa süre açık kalınca net akım donöre yönelerek işlemsel hipotansiyon olasılığını azaltabilir. Ardından alıcının arteriyel bağlantıları, sonra AA ve VV bağlantıları kapatılır. Özellikle ön duvar plasentasında bu sıra işlemi zorlaştırabilir ve süresini uzatabilir. ${K8('490')}</p>
  <p>Solomon tekniğinde görünen damarlar kapatıldıktan sonra plasental vasküler ekvator boyunca koagülasyon uygulanır. Amaç gözden kaçmış bağlantıları azaltmaktır. Randomize çalışmada reküren TTTS ve ikiz anemi-polisitemi sekansı daha az görülmüştür. İki yaşında nörogelişimsel yetersizlik olmadan sağkalım açısından fark gösterilememiştir. Nüksün azalması ile uzun dönem işlevsel yarar ayrı sonlanımlardır. ${K8('490')}</p>
  <p>2004’teki çok merkezli çalışma 15–26. haftada tanınan ciddi olguları karşılaştırmıştır. En az bir ikizin yaşama oranı lazer ve amniyoredüksiyon gruplarında 28. günde sırasıyla %76 ve %56, altıncı ayda %76 ve %51’dir. Her iki karşılaştırmada p&lt;0,01’dir. İzlenen alt grupta altı yıllık sonuçlar altıncı aydaki sağkalım ve nörolojik bulgulardan belirgin ayrılmamıştır. ${K8('490')}</p>
  <p>2014 derlemesi lazer lehine sonuçları desteklemiştir. Evre I için erken girişim olası bir yarar olarak bildirilmiş olsa da en uygun zamanlama sorusu sürmektedir. Lazerden sağ kalanlarda majör nörolojik sorun oranları seriler arasında %3–25’tir. Dokuz çalışmanın 24 aylık sonuçları değerlendirildiğinde ortalama nörolojik hasar %14’tür. Neonatal serebral lezyonlar iki yaşta işlev kaybıyla ilişkilidir. ${K8('490–491')}</p>
  <p>İşlem sırasında trokarın plasentadan geçmesi, kanama ve membran perforasyonu oluşabilir. Perforasyondan geçen ekstremite sıkışırsa iskemi gelişebilir. İzlemde ablasyo, koryoamniyonit, membran yırtılması ve erken doğum yanında tekrar lazer girişimi gereksinimi de değerlendirilir. Teknik olarak başarılı bir işlem sonraki gebelik ve nörogelişim izlemini gereksiz kılmaz. ${K8('491')}</p>
  <h3>Amniyotik bantta tanı ve müdahale seçimi</h3>
  <p>Bant parmak veya ekstremitenin yanı sıra umbilikal kordu da sıkıştırabilir. Kraniyofasiyal bozukluklar, visseral defektler ve vücut duvarı defektleri bildirilen spektrumun diğer parçalarıdır. Etiyoloji kesinleşmemiştir. Embriyonik gelişim bozukluğu, erken amniyon yırtılmasıyla amniyokoryonik liflerin oluşması ve erken vasküler hasar öne sürülen mekanizmalardır. ${K8('491')}</p>
  <p>Tanı için ultrasonun bandın kendisini göstermesi şart değildir. Etkilenen yapının biçimi ve perfüzyon bulguları önemlidir. MRG ek anatomik bilgi sağlayabilir ancak etkinliğine ilişkin veriler olgu bildirimleri ve küçük serilere dayanır. Monokoryonik diamniyotik gebelikte girişimi izleyen koryoamniyon ayrılması veya septostomi sonrası yeni ekstremite sıkışması iyatrojenik bandı düşündürmelidir. ${K8('491')}</p>
  <p>Bant sıkılaştıkça venöz dönüş ve arteriyel giriş azalır. Distal ödem ilerleyebilir ve doku kaybına dönüşebilir. Fetoskopik lazerle bandın serbestleştirilmesinden yarar bildirilen olgularda işlem öncesinde bir miktar arteriyel perfüzyon vardır. Tek ekstremitenin tutulması daha elverişli bir bulgudur. Seriler küçüktür ve her fetüste işlevin ne kadar korunacağı öngörülemez. ${K8('491')}</p>

</section>

<section class="wrap blk ders-sec" id="kl40a-kdh">
  <h2>Konjenital diyafragma hernisi (KDH) ve fetoskopik trakeal oklüzyon (FETO)</h2>
  <p class="intro">KDH’de abdominal organların toraksa fıtıklaşması fetal akciğeri sıkıştırarak pulmoner hipoplaziye yol açar; geçici fetoskopik trakeal oklüzyon (FETO) akciğer sıvısını içeride tutarak akciğer büyümesini uyarır. ${K8('491–492')}</p>

  ${sekil('feto', 'Trakeal balon akciğer sıvısının yolunu nasıl değiştirir?', `Şemada akciğer boyutu göreli gösterilir. Balonun çıkarılmasıyla trakea yeniden açılır. ${K8('492–493')}`)}

  <p>KDH ~1/2.500 yenidoğanda görülür; üçüncü basamak merkezlerde EKMO gerekmezse sağkalım &gt;%70, EKMO gerekirse %50–80’dir. ${K8('491–492')} Açık fetal diyafragma onarımı, herniye karaciğerin redüksiyonu umbilikal dolaşımı bozup mortaliteyi artırdığı için yerini trakeal oklüzyona bırakmıştır. ${K8(492)} Fetal akciğer &gt;100 mL/kg/gün sıvı salgılar; trakeal oklüzyon hidrostatik basıncı artırarak hipoplastik akciğeri genişletir ve organları toraks dışına iter. ${K8(492)}</p>

  <ul>
    <li><strong>Prognostik ölçütler:</strong> USG’de akciğer alanı/baş çevresi oranı (LHR) ve toraks içi karaciğer herniasyonu ("karaciğer yukarı/toraksta" vs "aşağı/abdomende") temel belirteçlerdir; toraks içi karaciğeri olan sol KDH’nin postnatal yönetiminde LHR ≤0,7’de sağkalım %0 iken ≥1,4’te ≥%72,7’dir. ${K8(492)} LHR gebelik haftasıyla arttığından 28. haftadan sonra gözlenen/beklenen LHR (o/e LHR) ve fetal MRG ile total fetal akciğer hacmi (o/e TFLV) için %25 eşiği en iyi öngörüyü sağlar. ${K8(492)}</li>
    <li><strong>FETO tekniği ve zamanlaması:</strong> Annede lokal veya nöroaksiyel anestezi, fetüste intramüsküler anesteziyle trakeaya çıkarılabilir balon yerleştirilir (ortalama işlem &lt;10 dk, &gt;%95 ilk denemede başarılı). ${K8('492–493')} Erken yerleştirmenin trakeayı zedeleyebileceği kaygısıyla Avrupa serisinde balon 26–28. haftada konur (TOTAL çalışmasında ciddi KDH 27–30. hf, orta KDH 30–32. hf) ve tip II pnömosit/sürfaktan iyileşmesi ile vajinal doğum olasılığı için ~34. haftada ikinci fetoskopiyle söndürülüp çıkarılır. ${K8('492–493')}</li>
    <li><strong>Araştırma verileri.</strong> Erken randomize çalışmada girişim kolunun tamamında membran yırtılması görülmüştür. Ağır olguları içeren Avrupa serisinde FETO ile %47, tarihsel postnatal kontrollerde %20 sağkalım bildirilmiştir. Yeni veriler, prenatal sildenafilin fetal girişimle ya da girişimsiz neonatal pulmoner hipertansiyonu azaltabileceğini düşündürür. ${K8('492–493')}</li>
  </ul>
  <h3>KDH’de akciğer büyüklüğü ve yenidoğan sonucu</h3>
  <p>Sol diyafragma defektinden geçen bağırsak ve bazen karaciğer sol hemitoraksta yer kaplar. Akciğerin büyümesi ve olgunlaşması kısıtlanır, kalp ve mediasten yer değiştirir. Doğumdan sonraki gidişi yalnız defektin anatomik boyutu belirlemez. Pulmoner damar yatağının etkilenmesi, pulmoner hipertansiyon ve gaz değişimindeki bozukluğun derecesi de önemlidir. ${K8('491–492')}</p>
  <p>Kitabın aktardığı üçüncü basamak merkezlerde bakım erken entübasyon, sürfaktan uygulaması, akciğer travmasını azaltacak ventilasyon, cerrahi kapatma ve gerektiğinde EKMO’yu içerir. Fetal müdahalenin hedefi bu tedavilerin hepsini ortadan kaldırmak değil, doğumdan önce hipoplastik akciğerin büyümesi için zaman kazandırmaktır. Sonuçları karşılaştırırken postnatal bakım olanakları bu nedenle dikkate alınır. ${K8('491–492')}</p>
  <p>Kuzu modellerinde diyafragma defektinin onarılması hem akciğer parankimindeki hem pulmoner damar yatağındaki gelişme bozukluğunu geriletebilmiştir. İnsanda ise karın organlarını torakstan geri getirmek karın içi basıncı yükseltebilir. Duktus venozus akımını koruyacak hacim için karın duvarına yama gerekmiştir. Özellikle karaciğeri geri yerleştirmek umbilikal dolaşımı tehlikeye atmıştır. ${K8('492')}</p>
  <p>Açık cerrahi deneyimi uterusu stapler ile açmanın hemostaz açısından yararını göstermiştir. Ameliyat sonrasında uterus tonusunu denetlemek yine de güç kalmıştır. Karaciğeri toraksta olmayan fetüsleri değerlendiren ileriye dönük çalışmada açık prenatal onarım, standart postnatal tedaviye göre neonatal sağkalımı artırmamıştır. Araştırmacılar bunun ardından akciğer büyümesini sağlayacak geri dönüşümlü trakeal oklüzyona yönelmiştir. ${K8('492')}</p>
  <p>İlk açık işlemlerde trakeaya yerleştirilen köpük tıkaç yeterli oklüzyon sağlayamamıştır. Boyun diseksiyonu sonrası uygulanan dış metal kliplerle sağkalım %15, standart postnatal tedavide ise %38 bulunmuştur. Sonraki denemelerde kaf, valf, tıkaç ve balon kullanılmıştır. Çıkarılabilir endolüminal balon, fetal boyun çevresinde açık diseksiyon gereksinimini ortadan kaldırır. ${K8('492')}</p>
  <p>Fetüste sıvının normal yönü akciğerden trakeaya, ağızdan amniyotik boşluğa doğrudur. Oklüzyon bu sıvının içeride kalmasını sağlar. Balonun erken uygulandığında trakeayı zedeleme olasılığı ile çok geç uygulandığında büyüme için kalacak süre birlikte düşünülür. İlk uygulamalarda balon doğuma kadar bırakılmıştır. İkinci fetoskopi, doğumdan önce tıkanıklığı geri çevirmeyi sağlar. ${K8('492–493')}</p>
  <p>LHR akciğer alanının baş çevresine oranıdır. Gebelik haftası ilerledikçe ham oran doğrusal olmayan biçimde büyür ve 28. haftadan sonra yorumlanması güçleşir. Gözlenen değeri aynı hafta için beklenene bölmek bu yaş etkisini azaltır. MRG’de benzer mantıkla hesaplanan o/e TFLV, tek kesitteki alan yerine akciğerin toplam hacmini kullanır. ${K8('492')}</p>
  <p>Karaciğerin toraks içinde olması oranlardan bağımsız olarak kaydedilir. Şekil 63.8, izole sol KDH’de o/e LHR için &lt;%15, %15–25, %26–35, %36–45 ve %46 ve üstü grupları karaciğerin yerine göre ayırır. Ham LHR değerleriyle o/e LHR yüzdeleri aynı eksende okunamaz. Tarihsel kohortların eşikleri kendi seçilme ölçütleriyle birlikte değerlendirilmelidir. ${K8('492–493')}</p>

  <h3>Sol KDH ve toraksta karaciğer · doğum sonrası tedavide sağkalım</h3>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Ham LHR</th><th>Yaşayan / izlenen</th><th>Sağkalım</th></tr></thead><tbody>
    <tr><td>≤0,7</td><td>Sağ kalan yok</td><td>%0 ${K8(492)}</td></tr>
    <tr><td>0,8–0,9</td><td>3 / 19</td><td>%15,8 ${K8(492)}</td></tr>
    <tr><td>1,0–1,1</td><td>14 / 23</td><td>%60,8 ${K8(492)}</td></tr>
    <tr><td>1,2–1,3</td><td>13 / 19</td><td>%68,4 ${K8(492)}</td></tr>
    <tr><td>1,4–1,5</td><td>8 / 11</td><td>%72,7 ${K8(492)}</td></tr>
    <tr><td>≥1,6</td><td>5 / 6</td><td>%83,3 ${K8(492)}</td></tr>
  </tbody></table></div>
  <p>Tablo 63.3’ün tüm postnatal grubunda 86 fetüsten 43’ü (%50), fetoskopik oklüzyon grubunda ise 28 fetüsten 16’sı (%57,1) yaşamıştır. İki grubun başlangıçtaki LHR dağılımı farklıdır. Bu toplamları doğrudan bir tedavi etkisi gibi yorumlamak yanıltıcıdır. ${K8(492)}</p>

  <h3>FETO sonuçlarında hasta seçimi</h3>
  <p>1999–2001 çalışmasına 22–28 haftalık, sol KDH’si ve toraksta karaciğeri olan, LHR’si 1,4’ün altında fetüsler alınmıştır. Klip veya balon kullanılan tedavi kolunda 11, kontrol kolunda 13 olgu vardır. Çalışma erken sonlandırılmıştır. Sağkalım (%73 ve %77) ve 90 günlük morbiditede fark gösterilmemiş, girişim grubunda membran yırtılması ve prematürite daha sık görülmüştür. ${K8('492')}</p>
  <p>Bu çalışma daha az ağır hipoplazisi olan fetüsleri de içermiştir. Örneğin doğum sonrasına bırakılan LHR’si 1,2–1,3 olan grupta bile sağkalım %68,4’tür. Başlangıçta postnatal tedaviden yararlanma şansı yüksek olan hastaları dahil etmek, oklüzyonun gerçekten ağır hipoplazide sağlayabileceği yararı saptamayı güçleştirir. ${K8('492')}</p>
  <p>Üç Avrupa merkezinin işbirliğinde daha ağır bir grup seçilmiştir. Başlıca ölçütler LHR’nin 1,0’ın altında olması ve karaciğerin hemitoraksa girmesidir. 2008’e kadar toplanan 210 olguda ortalama yerleştirme haftası 27, doğum haftası 35’tir. Karşılaştırma eşzamanlı randomize bir kolla değil, 1995–2004 yıllarında doğum sonrası tedavi edilen tarihsel kontrollerle yapılmıştır. ${K8('493')}</p>
  <p>Bu serideki sağkalım farkı yorumlanırken iki olasılık ayrı tutulmalıdır. Seçim süreci farklı başlangıç riskleri yaratmış olabilir. Yıllar içinde hem fetoskopik deneyim hem de yenidoğan bakımı gelişmiştir. 2016 analizinde ise izole KDH ve LHR ≤1,0 grubunda çağdaş kontrollerle karşılaştırılmış taburculuk sonuçları verilmiştir. FETO grubunda 51/110, kontrolde 6/101 fetüs taburcu edilmiştir. ${K8('493')}</p>
  <p>Ağır KDH için FETO sonrası gözlenen morbidite, bir çalışmada orta dereceli hipoplazisi olan fetüslerdekine yaklaşmıştır. Akciğer büyümesindeki düzelme ve azalan EKMO gereksinimine rağmen sol kalp hipoplazisi postnatal diyafragma onarımına kadar sürebilir. Pulmoner işlev ve nörolojik gelişimin uzun dönem sonuçları da sağkalımdan ayrı değerlendirilmelidir. ${K8('493')}</p>
  <p>Kitap yazılırken süren TOTAL çalışmasında şiddet o/e LHR ile belirlenmiş ve postnatal bakım için ortak bir protokol seçilmiştir. Planlanan oklüzyon penceresi orta hipoplazide 30–32, ağır hipoplazide 27–30. haftadır. Her iki grupta balonun çıkarılması 34. haftaya planlanmıştır. Bu haftalar çalışmanın tasarımını anlatır. Kaynakta bu çalışmanın nihai sonuçları yer almaz. ${K8('493')}</p>

</section>

<section class="wrap blk ders-sec" id="kl40a-mmc">
  <h2>Miyelomeningosel (MMC): MOMS çalışması ve fetoskopik vs açık onarım</h2>
  <p class="intro">Miyelomeningoselde açık kalan nöral doku amniyotik sıvı ve mekanik travmayla ilerleyici ikincil hasara uğrar; 19–26. haftalarda prenatal kapatma arka beyin herniasyonunu ve şant gereksinimini azaltır. ${K8('493–494')}</p>

  <h3>MOMS · anne açısından hangi riskler değişti?</h3>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Maternal sonuç</th><th>Prenatal onarım (n=91)</th><th>Postnatal onarım (n=91)</th><th>p</th></tr></thead><tbody>
    <tr><th>Koryoamniyotik ayrılma</th><td>30 (%33)</td><td>0</td><td>&lt;0,0001 ${K8(494)}</td></tr>
    <tr><th>Pulmoner ödem</th><td>5 (%6)</td><td>0</td><td>0,03 ${K8(494)}</td></tr>
    <tr><th>Oligohidramniyoz</th><td>19 (%20)</td><td>3 (%3)</td><td>&lt;0,001 ${K8(494)}</td></tr>
    <tr><th>Plasenta dekolmanı</th><td>6 (%7)</td><td>0</td><td>0,01 ${K8(494)}</td></tr>
    <tr><th>Spontan membran yırtılması</th><td>40 (%44)</td><td>7 (%8)</td><td>&lt;0,0001 ${K8(494)}</td></tr>
    <tr><th>Spontan doğum eylemi</th><td>39 (%43)</td><td>8 (%9)</td><td>&lt;0,0001 ${K8(494)}</td></tr>
    <tr><th>Doğumda maternal transfüzyon</th><td>13 (%14)</td><td>1 (%1)</td><td>0,02 ${K8(494)}</td></tr>
    <tr><th>İncelmiş veya ayrılmış histerotomi skarı</th><td>31 (%35)</td><td>Uygulanamaz</td><td>— ${K8(494)}</td></tr>
  </tbody></table></div>

  ${sekil('mmc', 'Miyelomeningoselde kapatmanın hedefi', `Şematik enine kesitte sırt üsttedir. Açık ve örtülmüş nöral dokunun amniyotik ortamla ilişkisini karşılaştırın. ${K8('493–494')}`)}

  <p>Gebeliğin 3–4. haftasında nöral tüp kapanma kusuru olarak gelişen MMC, folat takviyesiyle ~%50 azalmasına karşın ~1/3.000 canlı doğumda görülür (AFP/USG taraması sonrası %25–40 gebelik sonlandırılır). ${K8(493)} Arnold-Chiari tip II malformasyonu, hidrosefali (VP şantlılarda ort. IQ 80), santral hipoventilasyon, vokal kord disfonksiyonu ve 5 yaşta %14 (beyin sapı disfonksiyonunda %35) mortalite ile seyreder. ${K8(493)} Postnatal onarım planlanıyorsa doğum eylemi öncesi sezaryenle doğanlarda 2 yaş motor işlevi daha iyi bulunmuştur. ${K8('493–494')}</p>

  <div class="cols">
    <div class="card">
      <h3>MOMS · randomize karşılaştırma (183 hasta, 19–26. hafta)</h3>
      <ul>
        <li><strong>Fetal kazanımlar (30. ay):</strong> VP şant gereksinimi ve arka beyin herniasyonu azaldı; beklenenden ≥2 düzey daha iyi motor işlev (%26,4 vs %11,4), bağımsız yürüme (%44,8 vs %23,9) ve Bayley/Peabody puanları iyileşti (54 hastalık pilot izlemde 10 yaşta işlevsel sonuçlar daha iyi). ${K8(494)}</li>
        <li><strong>Maternal/obstetrik yük (Tablo 63.4):</strong> Prenatal onarım grubunda daha fazla membran komplikasyonu ve daha erken doğum görülmüştür (ortalama 34,0 ± 3,0 ve 37,3 ± 1,1 hafta). ${K8(494)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Fetoskopik MMC onarımı</h3>
      <ul>
        <li><strong>Teknik evrim:</strong> Saf perkütan yaklaşımda yüksek PROM ve preterm doğum (ort. 32 hf) görülünce maternal laparotomi sonrası dışarı alınan uterusta CO₂ insüflasyonuyla iki portlu teknik geliştirildi (standart iki port, n=10: ort. 39 hf doğum, %10–30 PROM; fetoskopik onarılan 22 hastanın %50’si vajinal doğum). ${K8(494)}</li>
        <li><strong>2017 meta-analizi (11 çalışma):</strong> Açık ve endoskopik onarım arasında mortalite ve VP şant farkı yoktur; perkütan fetoskopide PROM (%91 vs %36), preterm doğum (%96 vs %81) ve BOS sızıntısı (%30 vs %7) daha yüksek, açık onarımda ise uterus ayrışması (%11 vs %0) daha yüksektir — hâlâ deneysel kabul edilir. ${K8(495)}</li>
      </ul>
    </div>
  </div>
  <h3>Lezyon seviyesi ile doğumdan sonraki işlev</h3>
  <p>Spina bifida, nöral tüpün kapanmadığı defektlerin genel adıdır. Miyelomeningoselde vertebraların ve üzerindeki dokuların arka açıklığından meninksler ile omurilik açığa çıkar. Lezyon yükseldikçe daha fazla motor ve duyusal işlev etkilenebilir. Bağırsak ve mesane işlev bozukluğu, cinsel işlev bozukluğu, gergin omurilik ve bilişsel etkilenme de yaşam boyu morbiditenin parçalarıdır. ${K8('493')}</p>
  <p>Lumbosakral lezyona eşlik eden hidrosefali sıklıkla ventriküloperitoneal şant gerektirir. Şant başarıyla çalışsa bile Chiari II malformasyonunun beyin sapındaki etkileri sürebilir. Santral hipoventilasyon, yutma güçlüğü ve vokal kord işlev bozukluğu bunun klinik örnekleridir. Şant gerektiren çocukların ortalama bilişsel performansı gerektirmeyenlere göre daha düşüktür. ${K8('493')}</p>
  <p>İki aşamalı hasar varsayımında ilk olay embriyonik nöral dokunun ve onu çevreleyen yapıların anormal gelişimidir. İkinci olay gebelik ilerledikçe açık dokunun travmaya ve amniyotik ortamla temasa maruz kalmasıdır. Hayvan modellerinde prenatal kapatma sonrası işlevin düzelmesi ve seri ultrasonda hasarın ilerleyebilmesi, ikinci bileşenin önlenebilir olabileceğini düşündürmüştür. ${K8('493–494')}</p>
  <p>Postnatal onarım seçildiğinde defekt doğumu izleyen ilk günlerde kapatılır. Doğum eylemi başlamadan yapılan sezaryen ile iki yaşta daha iyi motor işlev arasında ilişki bildirilmiştir. Bu gözlem, korunmamış nöral dokuya doğum sırasında ek travmayı azaltma yaklaşımını destekler. Prenatal girişimde beklenen başlıca kazanım genel sağkalımdan çok işlev ve yaşam kalitesidir. ${K8('493–494')}</p>
  <h3>Prenatal açık onarımda izlenen sonuçlar</h3>
  <p>Açık onarımın anestezi planı maternal değerlendirme ve konsültasyonla başlar. Ekip, olası kanamayı ve derin uterin gevşeme gereksinimini önceden değerlendirir. Fetüse doğrudan analjezik ve kas gevşetici uygulanması, fetal izlem, resüsitasyon veya acil doğum gereksinimi planın içindedir. Ameliyat sonrasında maternal analjeziyle birlikte uterin aktivite ve fetal durum izlenir. ${K8('494')}</p>
  <p>İlk insan serilerinde arka beyin herniasyonunun gerileyebildiği ve bir yaşından önce şant yerleştirme gereksiniminin azalabildiği görülmüştür. 1999 serisinde 22–25. haftada onarılan 10 fetüs bildirilmiştir. Bir olgu 25. haftada erken doğum ve ilişkili solunum yetmezliği nedeniyle kaybedilmiştir. Motor işlev değerlendirilirken anatomik lezyonun öngördüğü düzey karşılaştırma noktası olarak alınmıştır. ${K8('494')}</p>
  <p>MOMS çalışması 2003–2010 arasında üç ABD merkezinde yürütülmüştür. Randomize edilen 183 hastanın iki kolunda da ikişer perinatal ölüm bildirilmiştir. Maternal komplikasyon tablosunda her kol için 91 hasta gösterilir. Tabloda yalnız kollar arasındaki farkın anlamlı olduğu maternal sonuçlar bulunur. Yürüme ve motor işlev sonuçlarının paydasıyla maternal risklerin paydası aynı kabul edilmemelidir. ${K8('494')}</p>
  <p>Prenatal grupta doğumda incelmiş veya kısmen ya da tamamen ayrılmış histerotomi skarı 31 hastada görülmüştür. Birleşik sonuç %35’tir. Bu yüzdeyi yalnız tam uterus rüptürünün sıklığı olarak okumak riski yanlış aktarır. Doğum haftasının düşmesi yenidoğanda solunum sıkıntısı sendromu açısından da önem taşır. ${K8('494')}</p>
  <p>Motor işlevin anatomik seviyeden en az iki düzey daha iyi olması ve yardımsız yürüyebilmek ayrı ölçütlerdir. Bayley ve Peabody değerlendirmeleri gelişimin başka yönlerini de kapsar. Uzun dönemdeki 54 hastalık pilot izlemde özellikle şant gerektirmeyen çocuklarda 10 yaşındaki işlevsel ve davranışsal sonuçlar daha elverişli bulunmuştur. Pilot izlem tüm kohortun uzun dönem sonucu yerine kullanılamaz. ${K8('494')}</p>
  <p>MOMS’un yarar ve risk dengesi, çalışmanın seçilme ölçütlerini karşılayan hastalar için geçerlidir. Sonuçların ölçütler dışındaki gebelere genellenmemesi önerilir. Aday seçimiyle birlikte maternal ve fetal yoğun bakımı sağlayacak uzmanların, hizmetlerin ve teknik olanakların aynı merkezde bulunması önemlidir. Perioperatif ekip yalnız onarımı değil prematür doğum ve sonrasını da yönetebilmelidir. ${K8('494')}</p>
  <h3>Fetoskopik erişim teknikleri neden ayrı değerlendirilir?</h3>
  <p>İlk faz I serisinde on olguda defekt üzerine biyoselüler yama yerleştirilip cilt kapatılması planlanmıştır. İki girişim uterin erişim kaybedildiği için tamamlanamamıştır. Arka beyin ve motor işlev açısından olumlu bulgulara karşın on olgunun tümünde preterm membran yırtılması görülmüş, bir fetal ve bir neonatal ölüm bildirilmiştir. Ortalama doğum haftası 32’dir. ${K8('494')}</p>
  <p>Daha sonra maternal laparotomiyle uterus dışarı alınarak portların denetimli yerleştirilmesi denenmiştir. Amniyotik sıvının bir kısmı geri çekilir ve görüş alanı için karbondioksit verilir. Bir başka teknikte önce sıvı boşaltmadan kısmi karbondioksit insüflasyonu kullanılmıştır. Uterusa portlarla girilmesi ile geniş histerotomi açılması farklı maternal skarlar ve doğum seçenekleri doğurur. ${K8('494')}</p>
  <p>Geriye dönük 28 olguluk seride 22 onarım fetoskopik olarak tamamlanmış, dört olguda histerotomiye geçilmiş, ikisi yarıda kalmıştır. Standart iki port tekniğinin uygulandığı on hastada ortalama doğum haftası 39 olarak bildirilmiştir. Vajinal doğum oranı %50 olarak verilen grup ise fetoskopik onarımı tamamlanan 22 hastadır. Bu iki sonucu aynı alt grubun sonucu gibi aktarmamak gerekir. ${K8('494')}</p>
  <p>On bir çalışmayı birleştiren analizde mortalite veya şant gereksinimi için fark gösterilememesi, her yaklaşımın bütün sonuçlarının eşdeğer olduğu anlamına gelmez. Tam perkütan yaklaşımda membran yırtılması, prematürite ve defektten BOS kaçağı daha sıktır. Açık cerrahide ise uterin ayrışma daha sık bildirilmiştir. Laparotomi sonrası fetoskopide prematür doğum oranı tam perkütan tekniğe göre daha düşüktür. ${K8('495')}</p>
  <p>Yeni tekniğin öğrenme süreci ve uzun dönem izlem eksikliği, kitabın fetoskopik onarımı deneysel olarak değerlendirmesinin gerekçeleridir. Ailenin danışmanlığında açık prenatal onarım ile postnatal onarımı karşılaştıran randomize sonuçlar ve farklı fetoskopik teknikleri değerlendiren seriler ayrı sunulur. Bir teknik için bildirilen maternal yarar, diğeri için kanıtlanmış motor yararın doğrudan karşılığı değildir. ${K8('495')}</p>

</section>

<section class="wrap blk ders-sec" id="kl40a-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Fetal cerrahi ilkeleri, FIGS-IT ve fetoskopik girişimler üzerine 3 adet beşli doğru–yanlış sorusu.</p>
  <div data-viz="mtf" data-q="kl40a-1"></div>
  <div data-viz="mtf" data-q="kl40a-2"></div>
  <div data-viz="mtf" data-q="kl40a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl40a-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>22 haftalık monokoryonik diamniyotik ikiz gebelikte donör kesesinde MVP 1,2 cm (mesane 75 dakika boyunca görülemiyor), alıcı kesesinde MVP 9,5 cm saptanmış ve umbilikal arterde diyastol sonu akım kaybı izlenmiştir. Seçici fetoskopik lazer fotokoagülasyonu (SFLP) planlanmaktadır. Quintero evresini belirleyin, anestezi yönetimini ve olası komplikasyonları özetleyin.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Evreleme ve endikasyon:</strong> Donörde MVP &lt;2 cm, alıcıda MVP &gt;8 cm, donör mesanesinin &gt;1 saat görülmemesi ve umbilikal arter diyastol sonu akım kaybı nedeniyle olgu Quintero Evre III TTTS’dir; 18–26. haftalarda Evre II–IV için seçkin tedavi SFLP’dir. ${K8(490)}</li>
    <li><strong>Maternal ve anestezi hazırlığı:</strong> İşlem lokal infiltrasyon + monitörize anestezi bakımı veya nöroaksiyel anesteziyle yapılır; histerotomi gerekmez ve vajinal doğum şansı korunur; fetal bradikardi ve maternal kanama gibi acil olaylara hazırlık planlanır. ${K8('482–483')} ${K8(490)}</li>
    <li><strong>Cerrahi strateji ve lazer sırası:</strong> 3 mm trokar alıcı kesesine yerleştirilir; normal kotiledonları korumak için seçici koagülasyon yapılır (ardışık yaklaşımda önce donör-arter AV → alıcı-arter AV → AA → VV; Solomon tekniğinde ekvator çizgisi de koagüle edilir) ve ardından amniyoredüksiyon uygulanır. ${K8(490)}</li>
    <li><strong>Komplikasyonlar ve sonuçlar:</strong> En sık sorunlar preterm EMR (%12–30) ve &lt;32. hafta erken doğumdur (~%30); ayrıca ablasyo plasenta, kanama, koryoamniyonit ve membran perforasyonu gelişebilir. ${K8(491)}</li>
    <li><strong>Fetal sağkalım ve izlem:</strong> İkili sağkalım &gt;%60, en az bir ikiz sağkalımı ~%90’dır; 24 ayda ortalama %14 nörogelişimsel hasar riski açısından uzun dönem izlem gerekir. ${K8('490–491')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Monokoryonik plasentada normal eşleşmiş kotiledon ile TTTS’deki tek yönlü arteriyovenöz (AV) ve koruyucu arteriyoarteriyel (AA) anastomozların yönünü çizin; ardışık SFLP sırasını işaretleyin. ${K8('489–490')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> Sınav yöneticisi şu soruları sorabilir: (1) İntrauterin transfüzyon (İUT) sırasında neden umbilikal vene girilir ve intrahepatik yaklaşımda neden fetüse İM fentanil verilir? ${K8(485)} (2) KDH’li bir fetüste FETO balonunun neden 34. haftada çıkarılması planlanır? ${K8('492–493')} (3) Açık MMC onarımı ile fetoskopik onarım arasında anne ve fetüs komplikasyonları nasıl farklılaşır? ${K8('494–495')}</div>
</section>

<section class="wrap blk ders-sec" id="kl40a-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Fetal cerrahide maternal güvenlik esastır; basit invazif girişimler (FIGS-IT, fetoskopi) vajinal doğumu korurken açık histerotomi sonraki tüm gebeliklerde sezaryen gerektirir. ${K8('482–483')}</li>
    <li>Fetal anemi taramasında MCA pik hızı &gt;1,5 MoM eşiği kullanılır; 18. haftadan sonra umbilikal vene İUT (%45–55 Hct, 5–10 mL/dk) uygulanır, intrahepatik girişte İM fentanil (10–20 µg/kg) ve İM roküronyum (2,5 mg/kg) verilir. ${K8('484–485')}</li>
    <li>LUTO’da VAS perinatal sağkalımı artırabilse de %60’a varan şant malfonksiyonu görülür ve 2 yaş böbrek işlevinde fark gösterilmemiştir; TRAP sekansında RFA 12. haftadan itibaren yararlıdır, 16. haftadan sonraya ertelenmemelidir (%80 sağkalım). ${K8('487–488')}</li>
    <li>Quintero Evre II–IV TTTS’de (18–26. hf) SFLP / Solomon lazer tedavisi amniyoredüksiyondan üstündür (~%90 en az bir ikiz sağkalımı, %12–30 pPROM). ${K8('490–491')}</li>
    <li>Ciddi izole sol KDH’de geçici oklüzyon uygulanan seçilmiş gruplarda daha yüksek sağkalım bildirilmiştir. Avrupa serisinde balon 26–28. haftada konmuş ve yaklaşık 34. haftada çıkarılmıştır. ${K8('492–493')}</li>
    <li>MOMS çalışmasında 19–26. hafta açık MMC onarımı şant gereksinimini azaltıp bağımsız yürümeyi (%44,8 vs %23,9) artırsa da pPROM (%44), preterm doğum ve histerotomi skarında incelme ya da dehisens (%35) riskini yükseltir. ${K8(494)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="40a"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/39c">← Akut karaciğer yetmezliği, canlı/pediatrik KC nakli, bağırsak/multiviseral nakil ve post-tx komplikasyonlar (TSLB)</a>
    <a href="#/dersler/klinik/40b">Sonraki: Sakrokoksigeal teratom, CPAM, doğrudan fetal anestezi, açık fetal cerrahi ve EXIT prosedürü →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl40a-1'] = soru(
    1,
    'Fetal cerrahi ilkeleri, İUT ve fetal kardiyak girişimler hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B63 · Fetal cerrahi ilkeleri ve FIGS-IT',
    [
      {
        t: 'Basit invazif fetoskopik bir girişimden sonra annenin sonraki gebeliklerinde mutlaka sezaryen doğum gerekir.',
        d: false,
        n: 'Yanlış. Histerotomi gerektiren açık fetal cerrahiden sonra tüm gelecek gebeliklerde sezaryen gerekirken, minimal invaziv (FIGS-IT/fetoskopik) işlemlerden sonra anne güvenli biçimde vajinal doğum yapabilir [[K8 C2 s. 483]].'
      },
      {
        t: 'Orta serebral arter (MCA) pik sistolik hızının medyan değerin 1,5 katını aşması orta–şiddetli fetal anemiyi saptamada kullanılan eşiktir.',
        d: true,
        n: 'Doğru. Noninvazif MCA Doppler çalışmasında >1,5 MoM değeri müdahale gerektiren orta–şiddetli fetal anemiyi gösterir [[K8 C2 s. 484]].'
      },
      {
        t: 'İntrauterin transfüzyonda umbilikal arterin delinmesi, umbilikal vene göre daha kısa süren kanamayla ilişkilidir.',
        d: false,
        n: 'Yanlış. Giriş plasental kordon insersiyonuna yakın umbilikal vene yapılır; umbilikal arterin delinmesi uzamış kanama ve vazospazma bağlı fetal bradikardiyle ilişkilidir [[K8 C2 s. 485]].'
      },
      {
        t: 'İntrahepatik umbilikal ven yoluyla İUT uygulanmadan önce fetüse İM fentanil (10–20 µg/kg) verilmesi fetal stres tepkisini azaltır.',
        d: true,
        n: 'Doğru. Umbilikal kordda bilinen ağrı reseptörü yokken intrahepatik yaklaşım fetal ağrı reseptörlerini uyarır; İM fentanil 10–20 µg/kg uygulanır [[K8 C2 s. 485]].'
      },
      {
        t: 'Kritik aort darlığı nedeniyle yapılan fetal aortik balon valvüloplastide teknik başarı oranı yaklaşık %75’tir.',
        d: true,
        n: 'Doğru. Kılavuz tel üzerinden koroner anjiyoplasti balonuyla teknik başarı ~%75, canlı doğum oranı %90 olarak bildirilmiştir [[K8 C2 s. 486]].'
      }
    ]
  );

  VERI.sorular['kl40a-2'] = soru(
    2,
    'LUTO, TRAP sekansı ve TTTS hakkında aşağıdaki ifadelerden hangileri doğrudur?',
    'K8 C2 B63 · LUTO, TRAP ve TTTS',
    [
      {
        t: 'Fetal sistoskopi, ölümcül üretral atreziyi girişime uygun posterior üretral valvden ayırmaya ve valv ablasyonu yapmaya olanak tanır.',
        d: true,
        n: 'Doğru. Üretral atrezi neredeyse evrensel olarak ölümcüldür ve VAS ile düzelmezken PUV fetal sistoskopiyle lazer ablasyonuna uygundur [[K8 C2 s. 487–488]].'
      },
      {
        t: 'Monokoryonik plasentada çift yönlü arteriyoarteriyel (AA) anastomozların varlığı TTTS riskini artırır.',
        d: false,
        n: 'Yanlış. Tek yönlü AV anastomozlar TTTS oluştururken, AA anastomozlar ikizler arasında direnci ve kan akışını eşitleyerek koruyucu rol oynar ve TTTS’de anlamlı azalmayla ilişkilidir [[K8 C2 s. 489]].'
      },
      {
        t: 'Quintero Evre III TTTS, donör mesanesinin >1 saat görülmemesine ek olarak umbilikal arter, duktus venozus veya umbilikal vende anormal Doppler akımı bulunmasıdır.',
        d: true,
        n: 'Doğru. Tablo 63.2’ye göre Evre II ölçütlerine anormal Doppler bulgularının eklenmesi Evre III’ü tanımlar; hidrops Evre IV, fetal ölüm Evre V’tir [[K8 C2 s. 490]].'
      },
      {
        t: 'TRAP sekansında ablatif tedavinin 16. gebelik haftasından sonraya ertelenmesi pompa ikizlerin yaklaşık üçte birinde kalp yetmezliği veya ölüme yol açabilir.',
        d: true,
        n: 'Doğru. Ablatif girişim 12. haftadan itibaren yararlıdır ve 16. haftadan sonra gecikme pompa ikizlerin 1/3’ünde ciddi KKY ve ölümle ilişkilidir [[K8 C2 s. 488]].'
      },
      {
        t: 'TTTS tedavisinde cerrahi septostomi uzun dönem sağkalımı SFLP’den daha fazla iyileştirdiği için standart yaklaşımdır.',
        d: false,
        n: 'Yanlış. Septostomi amniyoredüksiyona göre sağkalım avantajı sağlamaz ve tek kese oluşturarak kordon dolanma riskini artırabileceği için artık nadiren kullanılır [[K8 C2 s. 490]].'
      }
    ]
  );

  VERI.sorular['kl40a-3'] = soru(
    3,
    'Konjenital diyafragma hernisi (KDH) ve miyelomeningosel (MMC) için fetal cerrahi hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B63 · KDH ve MMC',
    [
      {
        t: 'Ciddi KDH’de FETO balonu, tip II pnömosit işlevi ve sürfaktan üretimindeki iyileşmeye olanak tanımak üzere yaklaşık 34. gebelik haftasında çıkarılır.',
        d: true,
        n: 'Doğru. İkinci bir fetoskopiyle ~34. haftada balon söndürülüp çıkarılır; böylece tip II pnömosit işlevi ve sürfaktan üretimi iyileşir ve vajinal doğum mümkün olabilir [[K8 C2 s. 492–493]].'
      },
      {
        t: 'KDH’de açık intrauterin karaciğer redüksiyonu duktus venozus akımını düzelttiği için en güvenli yöntemdir.',
        d: false,
        n: 'Yanlış. Erken açık müdahaleler herniye karaciğerin intrauterin redüksiyonunun umbilikal dolaşımı tehlikeye atarak fetal mortaliteyi belirgin artırdığını göstermiştir [[K8 C2 s. 492]].'
      },
      {
        t: 'MOMS çalışmasında 19–26. haftalarda açık prenatal MMC onarımı 30. ayda ventriküloperitoneal şant gereksinimini ve arka beyin herniasyonunu azaltmıştır.',
        d: true,
        n: 'Doğru. MOMS RKÇ’de prenatal açık onarım VP şant gereksinimini, arka beyin herniasyonunu azaltmış ve bağımsız yürüme oranını (%44,8 vs %23,9) artırmıştır [[K8 C2 s. 494]].'
      },
      {
        t: 'Açık prenatal MMC onarımı sonrası doğumda histerotomi yerinde incelme veya dehisens görülmez.',
        d: false,
        n: 'Yanlış. MOMS çalışmasında prenatal açık onarım grubunun %35’inde doğumda histerotomi yerinde incelme, parsiyel veya tam dehisens saptanmıştır [[K8 C2 s. 494]].'
      },
      {
        t: '2017 meta-analizine göre perkütan fetoskopik MMC onarımında erken membran yırtılması (PROM) ve BOS sızıntısı açık cerrahiye kıyasla daha yüksektir.',
        d: true,
        n: 'Doğru. 11 çalışmalık meta-analizde perkütan fetoskopide PROM (%91 vs %36), preterm doğum (%96 vs %81) ve BOS sızıntısı (%30 vs %7) daha yüksek bulunmuştur [[K8 C2 s. 495]].'
      }
    ]
  );
})();
