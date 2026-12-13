VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb06b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['pompa', 'Pompa ve akış'],
    ['oksijenator', 'Oksijenatör'],
    ['vv', 'VV fizyolojisi'],
    ['va', 'VA fizyolojisi'],
    ['kanulvv', 'VV kanülasyonu'],
    ['kanulva', 'VA kanülasyonu'],
    ['donusum', 'V-PA ve dönüşüm'],
    ['izlem', 'İzlem'],
    ['antikoag', 'Antikoagülasyon'],
    ['weaning', 'Weaning'],
    ['komplikasyon', 'Komplikasyonlar'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/yogun/06b'] = {
    grup: 'dersler',
    eyebrow: 'Yoğun bakım · Bölüm 6 · Ders 06b · Miller ek',
    baslik: 'ECMO mekaniği, gaz değişim fizyolojisi (Harlequin, resirkülasyon), kanülasyon, antikoagülasyon (HIT) ve weaning',
    lede: `Hastanın kan gazı, devreden gelen kanla kendi kalp ve akciğerinden geçen kanın karışımıdır. ${K8(1143)} VV’de resirkülasyon, VA’da Harlequin sendromu bu karışımın bozulduğu iki durumdur. ${K8('1143–1144')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb06b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb06b-pompa">
  <h2>Pompada yalnız devri ayarlarsınız, akış doluma ve dirence bağlıdır</h2>
  <p class="intro">Ekstrakorporeal membran oksijenasyonu (ECMO) devresi, santrifüj pompa ile membran oksijenatörünün hortumlarla hastaya seri bağlanmasıdır. ${K8(1142)} Kanüller pompaya göre adlandırılır: <strong>drenaj (inflow)</strong> kanülü hastadan venöz kanı çeker, <strong>dönüş (outflow)</strong> kanülü arteriyelleşmiş kanı hastaya verir. ${K8(1142)} Endikasyonlar ve mod seçimi <a href="#/dersler/yogun/06a">Ders 06a</a>’dadır.</p>
  ${sekil('pompa', 'Aynı devirde akış neden değişir?', `Kaydırıcılar düşükten yükseğe göreli ayarları gösterir. Ön yük, son yük ve devir ilişkisi ${K8(1142)}`)}
  <p>Konsolda ayarlanabilen tek değişken dakikadaki devir sayısıdır (RPM). Belirli bir devirde oluşan akış, dolum (ön yük) ve ejeksiyon empedansına (son yük) bağlıdır. ${K8(1142)}</p>
  <ul>
    <li><strong>Ana belirleyiciler:</strong> venöz dolaşımın hacmi ve kanülün iç çapı. ${K8(1142)}</li>
    <li><strong>VA ECMO’da ortalama arter basıncı (OAB):</strong> hipertansiyon pompa akışını azaltır. ${K8(1142)}</li>
    <li><strong>Hemoliz:</strong> pompa eritrositlere görece az zarar verir, ancak yüksek devirde hemoliz gelişebilir. ${K8(1142)} Ön yükü koruyup son yükü azaltarak düşük devirde en yüksek akışı hedefleyin. ${K8(1142)} Damarın izin verdiği en büyük arteriyel kanül de hemolizi azaltır. ${K8(1142)}</li>
    <li><strong>Laboratuvar izlemi:</strong> laktat dehidrojenaz, haptoglobin, bilirubin ve serbest hemoglobin. ${K8(1143)}</li>
  </ul>
  <p><strong>Ne kadar akış gerekir?</strong> Yanıt doğal kalp işlevine, vücut ısısına, sepsise ve iskemiye göre değişir. Çoğu merkez <strong>2,2–2,4 L/dk/m²</strong> ile başlar; iri hastada kanül boyutu buna izin vermeyebilir. ${K8(1142)} Hedef sonra bilinç durumu, laktat, mikst venöz oksijen satürasyonu, karaciğer testleri ve kreatininle düzeltilir. ${K8('1142–1143')} Devrenin hastanın kendi kalp debisinin tümünü üstlenmesi gerekmez. ${K8(1143)}</p>
  <div class="cols">
    <div class="card"><h3>İki yaygın sistem</h3><p>Maquet Cardiohelp’te pompa başlığı ve oksijenatör tek kullanımlık tek ünitededir. Thoratec CentriMag’de ikisi ayrı ayrı kullanılabilir. Her ikisinin rotoru manyetik sürüşlüdür. ${K8(1142)} Kuzey Amerika’da en yaygın membran oksijenatörü ikisinde de görülen Quadrox’tur. ${K8(1143)}</p></div>
    <div class="card"><h3>Sürekli akışın bedeli</h3><p>Sürekli akışlı pompalar basit ve dayanıklı oldukları, kan hücrelerini daha az zedeledikleri için pulsatil pompaların yerini almıştır. Kitap, günler veya haftalar süren ECMO için organ etkilerine ilişkin veri eksikliği bildirir. ${K8(1143)} Kalıcı sol ventrikül destek cihazı (LVAD) kullanımında aort yetersizliği (kapak açılmıyorsa), aortta sertleşme, arteriyovenöz malformasyonla ilişkili gastrointestinal mukoza değişiklikleri, kanama artışı ve edinilmiş von Willebrand hastalığı görülür. ${K8(1143)}</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="yb06b-oksijenator">
  <h2>Oksijenatör: O₂ için FiO₂, CO₂ için süpürücü gaz</h2>
  <p class="intro">Membran, mikrotübüllerdeki gazı çevresinden geçen kandan ayırır; ek bir devre ısı değişimi sağlar. ECMO dilinde “akış” kan akışıdır, oksijenatörden geçen hava–oksijen karışımına <strong>süpürücü gaz</strong> (sweep) denir. ${K8(1143)}</p>
  ${sekil('oksijenator', 'Membranda iki ayrı ayar düğmesi', `Şematik; noktalar gaz moleküllerini temsil eder. Değerler ${K8(1143)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Amaç</th><th>Ana ayar</th><th>Bilinmesi gereken</th></tr></thead>
    <tbody>
      <tr><td>Kanı oksijenlemek</td><td>Süpürücü gazın FiO₂’si ${K8(1143)}</td><td>%100 O₂ ile oksijenatör sonrası PO₂ genellikle &gt;300 mmHg’dir ${K8(1143)}</td></tr>
      <tr><td>CO₂ uzaklaştırmak</td><td>Süpürücü gaz akımı, yaygın aralık 1–5 L/dk ${K8(1143)}</td><td>Metabolik durum, vücut boyutu, doğal akciğer ve ventilatör ayarları da etkiler ${K8(1143)}</td></tr>
    </tbody>
  </table></div>
  <p>Günler–haftalar içinde fibrin ve trombüs birikir, membranın verimi düşer. FiO₂ ya da süpürücü gaz gereksinimi artıyorsa membran boyunca basınç düşüşüne ve oksijenatör sonrası kan gazına bakın. ${K8(1143)} Oksijenatör sonrası PO₂’nin düşmesi ya da PCO₂’nin yükselmesi oksijenatörün değişmesi gerektiğini gösterir. ${K8('1147–1148')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06b-vv">
  <h2>VV ECMO: hipokseminin iki nedeni, şant ve resirkülasyon</h2>
  <p class="intro">VV devresi toplam venöz dönüşün yalnız bir kısmını oksijenler; kalanı zayıf oksijenlenmiş hâlde akciğerlerden geçer. ${K8(1143)} Bu yüzden pompa ve oksijenatör kusursuz çalışırken de hasta hipoksemik kalabilir. ${K8(1143)}</p>
  ${sekil('vv', 'Etkin ECMO akışı ile kalp debisi yarışıyor', `Kaydırıcılar örnektir. Debiden fazla pompalanan kan modelde yeniden devreye girer. VKS ve VKİ sırasıyla vena kava superior ve inferioru gösterir. ${K8(1146)} İki kanülün konumu ve karışım ${K8('1143–1146')}`)}
  <div class="cols">
    <div class="card"><h3>1. Doğal kalp debisi yüksek</h3><p>Debi ECMO akışına eşit ya da ondan yüksekse akciğerlerden geçen yetersiz oksijenlenmiş kan büyük bir işlevsel şant oluşturabilir. ${K8(1143)}</p></div>
    <div class="card"><h3>2. Resirkülasyon</h3><p>Drenaj ve dönüş uçları sağ atriyum çevresinde birbirine yakın olabilir. ${K8(1143)} Oksijenli kanın bir kısmı triküspit kapaktan geçmeden drenaj kanülüne geri emilir, gaz değişimi zayıflar. ${K8(1143)}</p></div>
  </div>
  <p><strong>Oksijenasyon yetmiyorsa</strong> PEEP artışı, yüzüstü pozisyon veya hemoglobini artırmak için transfüzyon düşünülebilir; ikinci bir ECMO devresi de olasıdır. ${K8(1143)}</p>
  <p>VV’de sol ventrikül normal dolar, arteriyel pulsatilite etkilenmez. Gaz değişiminin düzelmesi pulmoner hipertansiyonu kısmen hafifletebilir ve sağ ventrikül için V-PA ya da VA desteğe gerek bırakmayabilir. ${K8(1143)}</p>
</section>

<section class="wrap blk ders-sec" id="yb06b-va">
  <h2>VA ECMO: aortta iki akım karşılaşır</h2>
  <p class="intro">Femoral arterden gelen retrograd ECMO akımı, sol ventrikülün attığı kanla yarışır ve yetmezlikteki sol ventrikülün (SV) son yükünü artırır. ${K8(1143)} Bu yarışın iki sonucu vardır: Harlequin sendromu ve sol ventrikül distansiyonu. ${K8('1144, 1147')}</p>
  ${sekil('harlequin', 'Karışım bulutu nerede? Harlequin (kuzey–güney) sendromu', `Şematik; renk yalnız oksijenlenmenin yönünü gösterir. ${K8(1144)}`)}
  <p>İki akımın aortta buluştuğu yere <strong>karışım bulutu</strong> denir; ideali kalbe olabildiğince yakın olmasıdır. Akciğer kötü, sol ventrikül ejeksiyonu güçlüyse ECMO kanı arkusa ulaşamayabilir. Alt vücut iyi oksijenlenirken koroner ve serebral damarlar hipoksik kalır. ${K8(1144)} Ad, asimetrik üst vücut terlemesi ve kızarmasıyla giden otonomik bir tablodan alınmıştır. ${K8(1144)}</p>
  <ul>
    <li><strong>Arter kan gazı (AKG) için sağ radiyal arter tercih edilir.</strong> Kalbe ve beyne en yakın aort akımını yansıtır. ${K8(1144)} Sol üst ekstremite örneği, bulutun yerine göre koroner ve beyin kanını yansıtmayabilir. ${K8(1148)}</li>
    <li><strong>Çözüm 1, merkezi kanülasyon:</strong> arteriyel kanül asendan aortaya alınır; sternotomi ya da torakotomi gerekir. ${K8(1144)}</li>
    <li><strong>Çözüm 2, VAV ECMO:</strong> dönüş akımının bir kısmı ek kanülle sağ atriyuma yönlendirilir. Atriyumda resirkülasyon olabilir. Pulmoner direnç düşük olduğundan akımın büyük bölümü bu kola kayabilir; ek kanülü kısmen klemplemek akımı sistemik kanüle geri çevirir. ${K8(1144)}</li>
  </ul>
  ${sekil('lv', 'Sol ventrikül distansiyonu ve boşaltılması', `Şematik; basınç–hacim sayıları verilmez. ${K8('1144, 1147–1148')}`)}
  <p>Kalp yetmezliğinde amaç duvar stresini, miyokardın oksijen tüketimini ve pulmoner basınçları düşürmektir; VA ECMO bunu bozabilir. İnotrop ve düşük sistemik basınç yetmezse ventrikül <strong>Impella</strong> ya da cerrahi <strong>sol ventrikül venti</strong> ile boşaltılır. ${K8(1144)} Vent genellikle sol atriyuma ya da pulmoner vene konur. ${K8(1147)}</p>
  <p><strong>Pulsatilite ne söyler?</strong> VA ECMO’da devreyi venöz kan doldurur, bu nedenle arter izindeki pulsatilite tümüyle sol ventrikül ejeksiyonundandır. Başlangıçta çok azdır, ventrikül düzeldikçe artar. ${K8(1143)} Kalıcı LVAD’de durum farklıdır: ventrikül kasılması cihazın dolumunu artırdığı için aort kapağı açılmadan da pulsatilite görülebilir. ${K8(1143)}</p>
  <p>Ağır kalp yetmezliğinde devre kan akımının çoğunu sağlayabilir. Kalp iyileştikçe doğal akım toplam akımın önemli bir payı olur ve kötü akciğerden geçen kan ECMO’nun gaz değişimi yararını seyreltir. ${K8(1143)}</p>
</section>

<section class="wrap blk ders-sec" id="yb06b-kanulvv">
  <h2>VV kanülasyonu: iki kanül ya da tek çift lümen</h2>
  <p class="intro">Yer ve teknik; desteğin türüne, hastanın yaşına, boyutuna, klinik durumuna ve görüntüleme gereksinimine göre seçilir. ${K8(1145)} Avalon ELITE, birçok merkezin mümkünse ilk tercihidir. ${K8(1146)}</p>
  ${sekil('avalon', 'Sağ internal juguler vende çift lümenli kanül', `Portların yeri ve dönüş jetinin yönü ${K8('1144, 1146')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Yol</th><th>Drenaj</th><th>Dönüş</th><th>Özellik</th></tr></thead>
    <tbody>
      <tr><td>Klasik iki kanül</td><td>Sağ femoral venden vena kava inferior–sağ atriyum bileşkesine ${K8(1146)}</td><td>Sağ internal juguler venden (sağ İJV) vena kava superior yoluyla sağ atriyuma ${K8(1146)}</td><td>Mümkün olan en büyük kanüller; resirkülasyon önemli dezavantaj ${K8(1146)}</td></tr>
      <tr><td>İki taraflı femoral</td><td>Uç vena kava inferiorda ${K8(1146)}</td><td>Uç sağ atriyumda ${K8(1146)}</td><td>İnternal juguler ven kullanılamadığında; resirkülasyon yine olur ${K8(1146)}</td></tr>
      <tr><td>Avalon ELITE (sağ İJV)</td><td>Portlar vena kava superior ve inferiorda, sağ atriyumda değil ${K8(1146)}</td><td>Sağ atriyumda, jet triküspit kapağa dönük ${K8(1146)}</td><td>Tek giriş, azalan resirkülasyon, konfor ve daha kolay mobilizasyon ve rehabilitasyon; kasık enfeksiyonu riski azalabilir ${K8(1146)}</td></tr>
    </tbody>
  </table></div>
  <p>Avalon’un ana sınırı, akışı belirleyen drenaj lümeninin ulaşılabilen en büyük iç çapıdır. ${K8(1146)}</p>
  <h3>Her kanülasyonda ortak noktalar</h3>
  <ul>
    <li><strong>Teknik:</strong> perkütan ponksiyon, kılavuz tel, seri dilatatörler, kanül (Seldinger). Seçenekler: periferik damarın cerrahi olarak açılması ya da sternotomi/torakotomiyle sağ atriyum, pulmoner arter ve asendan aorta. ${K8(1145)}</li>
    <li><strong>Ultrason</strong> perkütan girişte çok değerlidir; ECMO’ya özgü kanıt azdır, başka alanlardaki kanıt ikna edicidir. ${K8(1145)}</li>
    <li><strong>Transözofageal ekokardiyografi (TÖE)</strong> venöz kanülün sağ atriyum ya da kava bileşkesindeki yerini ve aorttaki kılavuz teli doğrular. ${K8('1145–1146')} Avalon’da tel radyografik görüntülemeyle yönlendirilebilir; portların yeri ve triküspit kapağa giden jet TÖE ile doğrulanır. ${K8(1146)}</li>
    <li><strong>İki operatör ve heparin:</strong> özellikle arteriyel kanül konurken heparin verilir; tel, dilatatör ve aralıklı damar tıkanması için ikinci kişi gerekir. ${K8(1146)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb06b-kanulva">
  <h2>VA kanülasyonu: femoral yol ve bacağın korunması</h2>
  <p class="intro">Genellikle ilk seçenek femoral arterdir. ${K8(1146)} Venöz kanül femoral venden vena kava inferior–sağ atriyum bileşkesine, arteriyel kanülün ucu ana iliak artere ilerletilir. ${K8(1146)} Femoral arter kanülü Seldinger tekniğiyle veya cerrahi yolla yerleştirilebilir. ${K8(1146)} Ulaşılabilen en yüksek akışı çoğunlukla venöz kanülün iç çapı ve uzunluğu belirler. ${K8(1146)}</p>
  ${sekil('distal', 'Distal perfüzyon kanülü: kanın bacağa giden ikinci yolu', `Çizimde venöz kanülün ucu gerçek hedefinden aşağıda gösterilmiştir. Hedef, vena kava inferior ile sağ atriyumun birleşimidir. ${K8(1146)}`)}
  <p>Kitabın femoral VA tarifinde görüntüleme zorunlu tutulmaz. ${K8(1146)} Venöz kanül bileşkenin yeri tahmin edilerek konur, gerekirse sonra düzeltilir. ${K8(1146)}</p>
  <p><strong>Distal iskemiyi azaltma yolları:</strong></p>
  <ul>
    <li>ECMO kanülünün distaline, bacağın aşağısına yönelen küçük bir <strong>distal perfüzyon kateteri</strong>. En sık femoral arter kullanılır; yüzeyel femoral ve posterior tibial arter de tarif edilmiştir. ${K8(1146)}</li>
    <li>Kanülü damara değil, femoral artere dikilen <strong>sentetik grefte</strong> yerleştirmek. ${K8(1146)}</li>
    <li>Arter ve ven kanüllerini <strong>ayrı bacaklara</strong> koymak: arteriyel perfüzyonun azalmasıyla venöz tıkanıklığın aynı bacakta birleşmesini önler. Bazı merkezler yine de aynı tarafı kullanır. ${K8(1146)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Seçenek</th><th>Ne zaman</th><th>Artısı</th><th>Eksisi</th></tr></thead>
    <tbody>
      <tr><td>Subklavyan/aksiller arter</td><td>Yanık, açık yara, önemli periferik damar hastalığı ${K8(1146)}</td><td>Ateroskleroz nadir, kollateral zengin, kontaminasyon daha az olası; distal arkusa antegrad akım ${K8('1146–1147')} Venöz kanül sağ İJV’ye konursa hasta daha hareketli olur ${K8(1147)}</td><td>Cerrahi açılım ve her zaman greft gerekir ${K8(1146)} Obezite ve göğüs duvarı ödeminde diseksiyon zordur; damar küçüktür, hiperperfüzyon riski vardır. Zaman aldığından acil kanülasyonda (kararsız kardiyojenik şok, arrest) kullanılmaz ${K8(1147)}</td></tr>
      <tr><td>Merkezi (sağ atriyum → asendan aorta)</td><td>Genellikle ameliyathanede kardiyopulmoner baypastan (KPB) çıkamayan hasta, KPB kanülleriyle; periferik akımın ya da üst gövde oksijenlenmesinin yetmemesi, periferik damar komplikasyonu ${K8(1147)}</td><td>Kısa ve geniş venöz kanülle mükemmel drenaj, üst vücut hipoksemisi kaygısı daha az; göğüs duvarı stabilse mobilizasyon kolaylaşabilir ${K8(1147)}</td><td>Cerrahi erişim: sternotomi/torakotomi ${K8(1145)}</td></tr>
    </tbody>
  </table></div>
  <div class="note plain"><b>Atlas notu.</b> Metinde ve Şekil 85.10 açıklamasında internal iliak arter geçer. ${K8('1143, 1146')} Burada VA kanülasyonu bölümündeki tarif esas alındı. Femoral yoldan eksternal iliak arter üzerinden ana iliak artere ulaşılır. ${K8(1146)}</div>
</section>

<section class="wrap blk ders-sec" id="yb06b-donusum">
  <h2>Sağ kalp desteği (V-PA) ve mod değiştirme</h2>
  <p class="intro">Başlangıç modu kalıcı değildir. Perfüzyon yetersizse, hedeflere ulaşılamıyorsa ya da kanülasyona bağlı komplikasyon çıkarsa dönüşümü düşünün. ${K8(1147)}</p>
  ${sekil('donusum', 'Sorun ne, hangi kanül eklenir?', `Dönüşüm seçenekleri ${K8('1143–1145, 1147')}`)}
  <ul>
    <li><strong>VV’de hemodinami bozulursa</strong> (sağ, sol ya da biventriküler yetmezlik): femoral ya da subklavyan arteriyel kanül eklenir; bu hibrit moda veno-arteriyel-venöz (VAV) ECMO denir. ${K8(1147)}</li>
    <li><strong>Femoral VA’da üst vücut hipoksikse:</strong> sağ İJV’den sağ atriyuma ek dönüş kanülü (VAV) ya da merkezi kanülasyon. ${K8(1147)}</li>
    <li><strong>VA’da inotropa yanıtsız sol ventrikül distansiyonunda:</strong> sol tarafa vent ya da Impella. ${K8(1147)}</li>
    <li>Gereksinim değişince VV’den VA’ya ya da VA’dan VV’ye geçilebilir. ${K8(1147)}</li>
  </ul>
  <p>Yalnız sağ kalbin desteğe gereksinim duyması daha nadirdir. İki örnek: akciğer nakli öncesi pulmoner hipertansiyonla sağ ventrikül yetmezliği ve acil takılan kalıcı LVAD’den sonra sağ ventrikül yetmezliği. ${K8(1145)} Sol ventrikül korunmuşsa periferik arter kanülünden kaçınmak idealdir. ${K8(1147)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Akciğer</th><th>Sağ ventrikül desteği</th></tr></thead>
    <tbody>
      <tr><td>Yeterli</td><td>Oksijenatör gerekmeyebilir: geçici perkütan cihaz (TandemHeart, Impella) ya da cerrahi RVAD devresi ${K8('1145, 1147')}</td></tr>
      <tr><td>Yetersiz</td><td><strong>V-PA ECMO:</strong> venöz kanül sağ atriyumda, dönüş cerrahi greftle pulmoner arterde ${K8(1145)}</td></tr>
      <tr><td>Yetersiz, ikinci seçenek</td><td><strong>Protek Duo:</strong> sağ İJV’den konan çift lümenli kanül; drenaj portu sağ atriyumda, dönüş portu pulmoner arterde. Sistemik arter kanülü gerekmez; deneyim Avalon’dan azdır ${K8(1147)}</td></tr>
    </tbody>
  </table></div>
  <p>LVAD ile birlikte kullanılan, oksijenatör eklenmiş sağ ventrikül destek cihazı (RVAD) sağ ventrikülü, akciğeri ve sol ventrikülü görece bağımsız yönetmeyi sağlar. ${K8(1145)}</p>
  <p>Her ek kanül kanama ve pıhtılaşma riskini artırabilir; kararı dikkatle verin, kanülün akışını izleyin. ${K8(1147)}</p>
</section>

<section class="wrap blk ders-sec" id="yb06b-izlem">
  <h2>İzlem: devrenin basınçları, sağ radiyal kateter ve bacak</h2>
  <p class="intro">Cardiohelp üç yerde basınç ölçer: pompa öncesi (venöz), pompa ile oksijenatör arası ve oksijenatör sonrası (dönüş). Dönüş kanülünde akış, drenaj kanülünde hava probu vardır. ${K8(1147)}</p>
  ${sekil('basinc', 'Arıza nerede? Üç basıncı birlikte okuyun', `Göstergeler yön bildirir, sayı vermez. ${K8('1147–1148')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Bulgu</th><th>Düşünün</th></tr></thead>
    <tbody>
      <tr><td>Venöz basınç daha negatif</td><td>Hipovolemi, kanül tıkanması ya da kötü pozisyon; küçük kanül aynı akış için daha negatif basınç ister ${K8(1147)}</td></tr>
      <tr><td>Venöz hatta titreme (“chatter”), akış azalıyor ya da duruyor</td><td>Hacim az: drenaj portları ven duvarını emiyor ${K8(1147)}</td></tr>
      <tr><td>Oksijenatör boyunca basınç farkında artış</td><td>Fibrin ya da pıhtıyla tıkanma ${K8('1143, 1147')}</td></tr>
      <tr><td>Dönüş basıncı yüksek</td><td>Kanül tıkanması ya da yüksek arter basıncı; küçük kanül daha yüksek basınç gerektirir ${K8(1147)}</td></tr>
      <tr><td>Yan kolda akış aniden düşüyor (distal perfüzyon kanülü, sol ventrikül venti)</td><td>Kol muhtemelen fibrin/trombüsle tıkandı; bu kollara ayrı akış probu takılabilir ${K8(1148)}</td></tr>
    </tbody>
  </table></div>
  <p>Kitapta anlatılan Cardiohelp’te oksijenatör sonrasında kan gazı örnekleme portu vardır. ${K8(1147)} Venöz tarafta örnekleme portu yoktur. ${K8(1148)} Pompa öncesi örnek VV’de resirkülasyon kuşkusunda yararlıdır, ama bu erişim noktası hava girişi için olası kaynaktır. ${K8(1148)}</p>
  <h3>Hastadaki monitörler</h3>
  <ul>
    <li><strong>Arter kateteri:</strong> sürekli basınç izlemi ve kan gazı için örnekleme sağlar; VA’da doğal kalbin (pulsatil) ve pompanın (nonpulsatil) payını gerçek zamanlı gösterir. Manşon, pulsatilite yokken basıncı hiç ölçemeyebilir. Kitap, sürekli akımlı sistemlerden ayrı olarak intraaortik balon pompasını belirtir. ${K8(1148)}</li>
    <li><strong>Santral venöz kateter:</strong> vazoaktif ve inotrop ilaç yoludur. Sağ atriyumdaki büyük kanül ölçümü etkileyebilir; akış kesilirken eğilim yararlıdır. ${K8(1148)}</li>
    <li><strong>Pulmoner arter kateteri (VA):</strong> yüksek ya da yükselen pulmoner arter basıncı sol ventrikül distansiyonunun ilk işareti olabilir; pulmoner ödem, hatta pulmoner kanama gelişebilir. İnotrop ya da Impella kararını ve tedavinin etkisini izler; weaning’de iki ventrikülü değerlendirir. ${K8(1148)}</li>
    <li><strong>Doku oksimetresi (yakın kızılötesi spektroskopi, NIRS):</strong> sedasyon altındaki hastada serebral oksijenlenmeyi ve kanüllü bacakla öteki bacak arasındaki farkı izler. Klinik muayene ve akış problarıyla birlikte kanül yeri ya da akış değişikliğini yönlendirir. Hiperperfüzyona bağlı ödem ya da kompartman sendromunda kanüllü bacağın perfüzyonunu azaltmak da gerekebilir. ${K8('1148, 1151')} Ölçüm ilkesi <a href="#/dersler/fizik/15b">Fizik 15b</a>’dedir.</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb06b-antikoag">
  <h2>Antikoagülasyon: devre pıhtılaşmasın, hasta kanamasın</h2>
  <p class="intro">Yabancı yüzey trombojeniktir; pıhtı hem pompa verimini düşürür hem emboli kaynağıdır. Heparin ya da heparin–albümin kaplama sorunu yalnız kısmen çözer. Membran oksijenatörü ve femoral distal perfüzyon hattı pıhtının sık bildirildiği yerlerdir. ${K8(1148)} Kuzey Amerika’da standart hedef, kardiyopulmoner baypas düzeyinin altıdır. ${K8(1148)}</p>
  ${sekil('antikoag', 'Heparin etkisini hangi test neyle karıştırır?', `Şematik; göstergeler yalnız etkilenip etkilenmemeyi gösterir. ${K8('1148–1149')}`)}
  <p><strong>Fraksiyone olmayan heparin (UFH)</strong> en sık kullanılan ilaçtır: antitrombin III (AT3) ile kompleks yapar, trombin ve faktör Xa’yı inhibe eder. Kanülasyonda genellikle <strong>50–100 ünite/kg</strong> bolus verilir; sonraki doz ve hedef kuruma özeldir. ${K8(1148)}</p>
  <ul>
    <li><strong>Hedefi değiştiren etkenler:</strong> devrede pıhtı, akış hızı (düşük akışta daha yüksek hedef), trombositopeni ve öteki pıhtılaşma bozuklukları. ${K8(1148)}</li>
    <li><strong>UFH’nin sorunları:</strong> öngörülemeyen biyoyararlanım, AT3 gereksinimi ve trombozun eşlik ettiği heparine bağlı trombositopeni (HİTT). ${K8(1148)}</li>
    <li><strong>Doz gereksinimi artıyorsa AT3’e bakın.</strong> AT3 düşükse yüksek doz heparinle bile pıhtı oluşabilir. Tedavi taze donmuş plazma ya da rekombinant AT3’tür. ${K8(1148)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Test</th><th>ECMO’daki yeri</th><th>Sınırı</th></tr></thead>
    <tbody>
      <tr><td><strong>Aktive pıhtılaşma zamanı (ACT)</strong></td><td>En yaygın test, yatak başı tam kan, hemen sonuç ${K8('1148–1149')} Hedef genellikle normalin 1,5 katı: <strong>180–220 sn</strong> ${K8(1149)}</td><td>Anemi, hipofibrinojenemi, trombositopeni, faktör eksikliği, hipotermi ve hemodilüsyondan etkilenir ${K8(1149)}</td></tr>
      <tr><td><strong>Aktive parsiyel tromboplastin zamanı (aPTT)</strong></td><td>Orta doz UFH’de standart laboratuvar testi; yoğun bakımda heparin etkisini daha doğru yansıttığı görülür ${K8(1149)}</td><td>Sonuç gecikir; yatak başı tam kan cihazları laboratuvar kadar güvenilir olmayabilir. Faktör eksikliği ya da inhibitör etkiler. Trombosit/lökosit yüksekliği ya da hiperkoagülabilitede çok heparin gerekebilir; trombositopeni, böbrek yetmezliği ya da fibrin yıkım ürünlerinde hedef düşürülebilir ${K8(1149)}</td></tr>
      <tr><td><strong>Anti-Xa</strong></td><td>Bazı kurumlarda altın standart. Heparin düzeyini değil, UFH–AT3 kompleksinin Xa’yı inhibe etme gücünü ölçer ${K8(1149)}</td><td>Kitaba göre UFH etkisine özgüdür ve koagülopati, trombositopeni ve dilüsyondan etkilenmez. ACT ile korelasyonu zayıftır; birçok durumda aPTT’den daha doğru ve tekrarlanabilirdir ${K8(1149)}</td></tr>
    </tbody>
  </table></div>
  <div class="tbl-wrap"><table class="tbl">
    <caption>Antikoagülasyon seçenekleri ${K8(1149)}</caption>
    <thead><tr><th>Strateji</th><th>Yeri</th><th>Mutlak/göreli kontrendikasyon ya da kısıt</th></tr></thead>
    <tbody>
      <tr><td>Antikoagülansız</td><td>Hemorajik inme, postoperatif kanama gibi yüksek riskte ${K8(1149)} Hiç ya da düşük düzey antikoagülasyonla çalışmak mümkündür, iyi çalışılmamıştır ${K8(1148)}</td><td>Trombüs, emboli ve kısa devre ömrü riski yüksek ${K8(1149)}</td></tr>
      <tr><td>UFH</td><td>En sık ${K8(1149)}</td><td>HİTT ${K8(1149)}</td></tr>
      <tr><td>Düşük molekül ağırlıklı heparin</td><td>Seyrek ${K8(1149)}</td><td>Böbrek işlevine ve kiloya çok bağımlı; HİTT ${K8(1149)}</td></tr>
      <tr><td>Argatroban</td><td>HİTT kaygısı yok ${K8(1149)}</td><td>Karaciğerden temizlenir ${K8(1149)}</td></tr>
      <tr><td>Bivalirudin</td><td>HİTT kaygısı yok, yarı ömür kısa ${K8(1149)}</td><td>Eliminasyonunda böbreğin de payı vardır ${K8(1149)}</td></tr>
      <tr><td>Heparin kaplı devre</td><td>Fibrin birikimini azaltır ${K8(1149)}</td><td>HİTT ${K8(1149)}</td></tr>
    </tbody>
  </table></div>
  <h3>ECMO’da heparine bağlı trombositopeni (HİT)</h3>
  <p>Nadir ama ciddidir. Tanısı zordur, çünkü trombositopeninin başka nedenleri yaygındır: çoklu organ yetmezliği, sepsis, devrede aktivasyon ve tüketim, kanama, hemodilüsyon. ${K8(1149)} PF4 mekanizması ve tanı testleri <a href="#/dersler/klinik/34b">Ders 34b</a>’de, heparin farmakolojisi <a href="#/dersler/farmakoloji/24b">Farmakoloji 24b</a>’dedir.</p>
  <div class="cols">
    <div class="card"><h3>Tip I</h3><p>Nonimmün, erken başlar, görece iyi huyludur. Tromboz yapmaz, heparin sürerken genellikle kendiliğinden düzelir. ${K8(1149)}</p></div>
    <div class="card"><h3>Tip II (immün HİT)</h3><p>İmmün, geç başlar, yaşamı tehdit eder; venöz veya arteriyel tromboza yol açabilir. ${K8(1149)} Tromboz eşlik ettiğinde HİTT denir. ${K8(1149)}</p></div>
  </div>
  <ul>
    <li>UFH infüzyonunu ve heparinin her biçimiyle teması durdurun. ${K8(1149)}</li>
    <li>Rutin trombosit transfüzyonundan kaçının. ${K8(1149)}</li>
    <li>Doğrudan trombin inhibitörü olarak argatroban ya da bivalirudin başlayın; dozu dikkatle ayarlayıp izleyin. ${K8(1149)}</li>
    <li><strong>Devreyi unutmayın:</strong> Kitap kaplama konusunda çelişir. HİTT bölümünde Maquet heparin kaplı, CentriMag kaplamasız örnek olarak geçer. ${K8('1148–1149')} HİTT’ye etkisi belirsiz olduğundan heparin kaplaması bulunmadığı doğrulanmış bir devreye geçmeye çalışın. ${K8(1149)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb06b-weaning">
  <h2>Weaning: VA’da kan akışını, VV’de süpürücü gazı azaltın</h2>
  <p class="intro">VA’da kalp, gerekirse akciğerle birlikte sınanır. VV’de pompa kalbi desteklemediğinden yalnız membrana giden gaz değiştirilir. ${K8('1149–1150')} Baypastan ayırma ilkelerinin çoğu VA için de geçerlidir (<a href="#/dersler/klinik/04d">Ders 04d</a>). ${K8(1149)}</p>
  ${sekil('rampa', 'Rampa denemesi: desteği azaltın, yanıtı izleyin', `İzler ve 4 L/dk başlangıç değeri örnektir. Kitabın yatak başı VA ve VV gaz akımı sınırları ${K8(1150)}`)}
  <h3>VA rampa denemesi</h3>
  <ol>
    <li><strong>Önce</strong> pulmoner konjesyon ya da ödem çözülmüş olmalı. ${K8(1149)} Yeterli antikoagülasyonu sağlayın; genellikle küçük bir heparin bolusu (ör. <strong>1000 ünite</strong>) verilir. ${K8(1150)}</li>
    <li><strong>Akışı kademeli azaltın.</strong> ${K8(1149)} Kitabın yoğun bakımda yatak başı denemeleri için verdiği genel kurala göre <strong>2 L/dk’nın altına</strong> inilmez. ${K8(1150)} Bu sırada kan basıncını, dolum basınçlarını, oksijenasyonu, arter izini ve genellikle sürekli ekokardiyografiyi izleyin. ${K8(1149)}</li>
    <li><strong>İstenen yanıt:</strong> en az inotrop ve vazopresörle sabit kan basıncı ve pulsatilite, dolum basınçlarında anlamlı artış olmaması, ventrikül işlevinin korunması. ${K8(1149)}</li>
    <li><strong>Akciğeri de sınayın:</strong> hazır hastada pulsatilite iyidir, asendan aorta doğal debiyle beslenir ve sağ radiyal kan gazı hastanın kendi akciğerini yansıtır. Gerekirse süpürücü gazın FiO₂’sini ve akımını azaltıp kan gazını yineleyin. ${K8(1150)}</li>
    <li><strong>Yan kolları izleyin:</strong> distal perfüzyon kanülü ve sol ventrikül ventinin akışı da düşer; riskli bacakta dikkatli olun. ${K8(1150)}</li>
    <li><strong>Dekanülasyon:</strong> ameliyathanede genellikle TÖE ile deneme yinelenir. Bazı kurumlar arter onarımını ameliyathane benzeri düzenekle yatak başında yapar. ${K8(1150)}</li>
  </ol>
  <p><strong>V-PA’da</strong> yöntem benzerdir; odak sol kalp yerine sağ kalp ve en az onun kadar akciğerin gaz değişimidir. ${K8(1150)}</p>
  <h3>VV rampa denemesi</h3>
  <ul>
    <li>Kan akışı değişmez. Oksijenasyon desteği için süpürücü gazın FiO₂’si, CO₂ uzaklaştırma için süpürücü gaz akımı azaltılır. ${K8(1150)}</li>
    <li>Son basamakta gaz tümüyle kesilebilir; gaz girişine kapak takılan bu teste <strong>“kapak” denemesi</strong> denir. Oksijenatöre zarar verebilir, deneme başarısızsa oksijenatör değişimi gerekebilir. ${K8(1150)}</li>
    <li>Kitap, süpürücü gazın <strong>0,8 L/dk altında</strong> birkaç dakikadan uzun tutulmamasını önerir. ${K8(1150)}</li>
    <li>Venöz kanüller genellikle damar onarımı gerekmeden yoğun bakımda çıkarılır. ${K8(1150)}</li>
  </ul>
  <p><strong>LVAD + RVAD + oksijenatör:</strong> biventriküler yetmezlik ve pulmoner ödemde akciğer, sağ kalp ve sol kalp ayrı ayrı sınanır. Akciğer için pompa akışları değiştirilmeden süpürücü gazın FiO₂’si ve akımı azaltılır, kan gazıyla oksijenatörün çıkarılıp çıkarılamayacağına bakılır. RVAD ve LVAD, kendi ventriküllerinin işlevine göre ayrı ayrı azaltılır. ${K8(1150)}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitabın VA için 2 L/dk ve VV için 0,8 L/dk uyarıları kendi deneme yöntemine aittir. ${K8(1150)} Güncel uygulamada VA akış sınırı protokole göre değişir ve ELSO, uygun VV hastasında gazın tamamen kesildiği daha uzun bir denemeyi de tarif eder.</div>
</section>

<section class="wrap blk ders-sec" id="yb06b-komplikasyon">
  <h2>Komplikasyonlar ve anesteziyoloğun yeri</h2>
  <p class="intro">Bütün modlarda dört ana sorun vardır: kanülasyona bağlı damar hasarı, kanama ya da pıhtılaşma, nörolojik hasar (ör. intraserebral kanama) ve enfeksiyon. ${K8(1150)} VA’da toplam komplikasyon VV’den fazladır; V-PA ve VAV’de deneyim daha azdır. ${K8(1150)}</p>
  ${sekil('oranlar', 'VV ve VA ECMO’da bildirilen komplikasyon oranları', `Seriler farklı hasta gruplarındandır; çubuklar doğrudan karşılaştırma için değildir. ${K8('1150–1151')}`)}
  <ul>
    <li><strong>ARDS’de VV</strong> (Vaquer, 12 çalışma, 1042 hasta, 2000–2015): hastane mortalitesi ortalama %38, komplikasyona bağlı mortalite %7. Tıbbi komplikasyon %40, kanama %29, intraserebral kanama %5, enfeksiyon %17. ${K8(1150)}</li>
    <li><strong>ELSO 2016, solunumsal:</strong> benzer kanama oranı, kanül enfeksiyonu %10. Kitap genel mortaliteyi %38, hastane mortalitesini %42 olarak aktarır. Paydalar ve izlem süreleri açık değildir. ${K8(1150)}</li>
    <li><strong>ELSO 2016, kardiyak:</strong> kanama %42 (VV’de %32). Enfeksiyon benzer, böbrek yetmezliği ve hiperbilirubinemi daha fazladır. ${K8(1150)}</li>
    <li><strong>Arrest ya da kardiyojenik şokta VA</strong> (Cheng, 1866 hasta, 2005–2012): majör kanama %40; kardiyotomi sonrası merkezi ECMO’da yeniden torakotomi oranı buna yakındır. ${K8('1150–1151')} Anlamlı enfeksiyon %30, akut böbrek hasarı %55, diyaliz %46. Alt ekstremite iskemisi %17, fasiyotomi gerektiren kompartman sendromu %10, amputasyon %5. ${K8(1151)}</li>
    <li><strong>Hastane mortalitesiyle ilişkili bulunanlar</strong> (Kaushal, tek merkez): ileri yaş, arrest varlığında ECMO, uzun ECMO süresi, ECMO öncesi diyaliz (ECMO sırasında başlanan değil) ve ekstremite iskemisi. ${K8(1151)} ECMO öncesinde ya da sırasında gelişen böbrek hasarı da kötü sonuçla ilişkilidir. ${K8(1150)}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> Türkçe metin %46’yı akut böbrek hasarı gelişenlerin payı gibi okutabilir. ${K8(1151)} Meta-analiz, böbrek hasarı ve renal replasman tedavisi için iki ayrı oran bildirir.</div>
  <p>VA’daki damar komplikasyonlarının çoğu arteriyeldir. VV’de, özellikle çift lümenli Avalon’la, damar komplikasyonu daha azdır. ${K8(1150)}</p>
  <h3>Kanüllü ekstremite: az kan da çok kan da zarar verir</h3>
  <div class="cols">
    <div class="card"><h3>İskemi</h3><p>Kanül boyutunu özenle seçin, titiz teknik uygulayın, distal perfüzyon kanülü ya da greft kullanın. ${K8(1151)} Bunlar iskemiyi azaltır, ortadan kaldırmaz. Nabız, ödem, ağrı, doku gerginliği ve ısıyı izleyin; iskemide stratejiyi erken değiştirin. ${K8(1151)}</p></div>
    <div class="card"><h3>Hiperperfüzyon</h3><p>Daha seyrektir, genellikle femoral ya da aksiller arterdeki greftle ilişkilidir; hiperemi, rahatsızlık ve kompartman sendromu yapabilir. Kanülün artere dikilen greftte kaldığı bir aksiller seride hastaların %20’sinde gelişmiş, bunların da %20’sinde kompartman sendromu bildirilmiştir; aksiller arterin ilk tercih olmamasının bir nedeni budur. Aynı taraftaki femoral vende kanül, arterde greft olan küçük yapılı bir hastada da görülmüştür. ${K8(1151)}</p></div>
  </div>
  <p>Arteriyel giriş ile venöz çıkış uyumsuzluğu da kompartman sendromu yapar; kanülleri ayrı bacaklara koymak bunu önleyebilir. ${K8(1151)}</p>
  <h3>Anesteziyolog nerede?</h3>
  <ul>
    <li>Birçok kurumda bütün süreci kalp ya da göğüs cerrahları, bazılarında solunumsal ECMO’yu tıbbi yoğun bakım ekibi yürütür. Kardiyolog, göğüs hastalıkları uzmanı ve yoğun bakım hekimi de ekiptedir. ${K8(1151)}</li>
    <li>ECMO’nun birçok yönü kardiyopulmoner baypasla ortaktır (<a href="#/dersler/klinik/04a">Ders 04a</a>). Kardiyak eğitimli yoğun bakım anestezisti bu yüzden ideal ekip üyesidir; anestezistlerin güçlü katılımıyla sonuçların düzelebildiği bildirilmiştir. ${K8(1151)}</li>
    <li>TÖE ile kalp işlevini değerlendirir, kanülün ilerletilmesine ve konumlandırılmasına rehberlik eder; kardiyak ECMO’da dekanülasyon sırasında ve sonrasında kalbi değerlendirir. ${K8(1151)}</li>
    <li>ECMO transfer ekibi dış hastanede desteği başlatıp yolda yönetebilir. Avrupa’da anesteziyologların bu süreçteki rolü ABD’dekinden güçlüdür. ${K8(1151)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb06b-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Devre ve gaz değişimi, kanülasyon ve izlem, antikoagülasyon ve weaning üzerine üç soru. Her önermeyi ayrı değerlendirin.</p>
  <div data-viz="mtf" data-q="yb06b-1"></div>
  <div data-viz="mtf" data-q="yb06b-2"></div>
  <div data-viz="mtf" data-q="yb06b-3"></div>
</section>

<section class="wrap blk ders-sec" id="yb06b-p2">
  <h2>Part II · SOE 4 · Yoğun bakım ve resüsitasyon</h2>
  <div class="card soe-soru"><h3>Açılış sorusu</h3><p>Femoral VA ECMO’da sol ventrikül ejeksiyonu artarken akciğer işlevi hâlâ zayıf. Alt vücut iyi oksijenlenirken sağ radiyal kanın oksijenlenmesi düşük. ${K8('1143–1144')} Bu farkı nasıl açıklar, doğrular ve yönetirsiniz?</p></div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Tanıyı söyleyin:</strong> Harlequin (kuzey–güney) sendromu. Sol ventrikül, akciğerde yeterince oksijenlenmeyen kanı arkusa atıyor; ECMO kanı alt vücutta kalıyor. ${K8('1143–1144')}</li>
    <li><strong>Tehlikeyi söyleyin:</strong> koroner ve serebral dolaşım hipoksik kalabilir. ${K8(1144)}</li>
    <li><strong>Doğrulayın:</strong> sağ radiyal arterden kan gazı alın; sol koldan alınan örnek yanıltabilir. ${K8('1144, 1148')} Serebral doku oksimetresi yardımcıdır. ${K8(1148)}</li>
    <li><strong>Devreyi dışlayın:</strong> oksijenatör sonrası kan gazı, oksijenatör boyunca basınç farkı, akış ve venöz basınç. ${K8('1143, 1147')}</li>
    <li><strong>Sol ventrikül distansiyonunu arayın:</strong> yükselen pulmoner arter basıncı, pulmoner ödem. İnotrop ve sistemik basıncın düşürülmesi yetmezse Impella ya da vent. ${K8('1144, 1148')}</li>
    <li><strong>Harlequin’i düzeltin:</strong> sağ İJV’den sağ atriyuma ek dönüş kanülüyle VAV’ye geçin ya da arteriyel kanülü merkezi (asendan aorta) konuma alın. ${K8('1144, 1147')} VAV’de akımın pulmoner kola kaçmasını kısmi klemple sınırlayın. ${K8(1144)}</li>
    <li><strong>Geleceği planlayın:</strong> akciğer düzelip konjesyon çözülünce VA rampa denemesi; kalp yeterli ama akciğer yetersizse VV’ye dönüşüm. ${K8('1147, 1149')}</li>
  </ol>
  <p class="note"><b>Çizin/Anlatın.</b> Kalp, arkus ve femoral arter kanülüyle aortu çizin. Karışım bulutunu önce asendan, sonra desendan aortaya koyun; sağ radiyal, sol radiyal ve femoral örneğin hangi kanı gösterdiğini işaretleyin. ${K8('1144, 1148')}</p>
  <p class="note plain"><b>Ek sorular.</b> (1) VV ECMO’da pompa ve oksijenatör normalken hipoksemi neden sürer, ne yaparsınız? ${K8(1143)} (2) Heparin gereksinimi giderek artıyor, devrede pıhtı var; neye bakarsınız? ${K8(1148)} (3) HİTT tanısında hangi devreyi ve hangi ilacı seçersiniz? ${K8(1149)} (4) Venöz hat titriyor; ilk düşünceniz nedir? ${K8(1147)} (5) VV ile VA weaning denemesi nasıl ayrılır? ${K8('1149–1150')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06b-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Pompada yalnız devir ayarlanır; akışı ön yük, son yük ve kanül çapı belirler. Başlangıç hedefi 2,2–2,4 L/dk/m². ${K8(1142)}</li>
    <li>O₂ oksijenatörde süpürücü gazın FiO₂’siyle, CO₂ süpürücü gaz akımıyla (1–5 L/dk) yönetilir. ${K8(1143)}</li>
    <li>VV’de hipoksemi: kalp debisine göre yetersiz kan akışı ya da resirkülasyon. Avalon resirkülasyonu azaltır. ${K8('1143, 1146')}</li>
    <li>Femoral VA’da üst vücudu sağ radiyal arterden izleyin. Harlequin’de VAV ya da merkezi kanülasyon, distansiyonda Impella ya da vent. ${K8('1144, 1147')}</li>
    <li>Kitabın tarifinde UFH bolusu 50–100 ünite/kg, ACT genellikle 180–220 sn; anti-Xa koagülopati, trombositopeni ve dilüsyondan etkilenmez. ${K8('1148–1149')}</li>
    <li>HİTT’de heparinin her biçimi kesilir, argatroban ya da bivalirudin başlanır, kaplamasız devreye geçilmeye çalışılır. ${K8(1149)}</li>
    <li>Kitabın yatak başı VA denemesinde kan akışı ≥2 L/dk tutulur. VV’de kan akışı sabit kalır ve süpürücü gaz azaltılır. ${K8(1150)}</li>
    <li>VA’nın ağır bedelleri kanama, böbrek hasarı ve bacak iskemisidir; distal perfüzyon kanülü iskemi riskini azaltır, sıfırlamaz. ${K8('1150–1151')}</li>
  </ul>
  <div data-viz="tamam" data-modul="yogun" data-bolum="06b"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/yogun/06a">← ECMO ilkeleri, VV/VA/V-PA endikasyonları, köprü kavramları, etik ve sağkalım skorları (RESP/SAVE)</a>
    <a href="#/dersler/yogun/07a">Sonraki: Nöroyoğun bakım: İKB/SPB, ağır travmatik beyin hasarı ve ileri nöromonitörizasyon (PbtO₂, SjvO₂, mikrodiyaliz, NIRS) →</a>
  </nav>
</section>`
  };

  VERI.sorular['yb06b-1'] = {
    no: 1, kok: 'ECMO devresi ve gaz değişimi hakkında aşağıdakilerden hangileri doğrudur?', kagit: 'Paper B · Yoğun bakım', kaynak: K8('1142–1144'),
    onermeler: [
      { t: 'Santrifüj pompada istenen kan akışı konsoldan doğrudan ayarlanır ve hastanın hacim durumundan bağımsız olarak sabit kalır.', d: false, n: `Yanlış. Ayarlanabilen tek değişken devir sayısıdır; akış ön yük ve son yüke göre değişir. ${K8(1142)}` },
      { t: 'VA ECMO’da sistemik hipertansiyon, devir değişmeden pompa akışını azaltabilir.', d: true, n: `Doğru. Santrifüj pompanın akışı son yüke bağlıdır. ${K8(1142)}` },
      { t: 'VV ECMO’da hastanın kalp debisi ECMO akışına eşit ya da ondan yüksekse, oksijenatör normal çalışsa bile hipoksemi sürebilir.', d: true, n: `Doğru. Devreden geçmeyen venöz kan akciğerlerden büyük bir işlevsel şant olarak geçer. ${K8(1143)}` },
      { t: 'Resirkülasyon, VA ECMO’da sol ventrikülden atılan kanın femoral kanüle geri dönmesidir.', d: false, n: `Yanlış. VV’de sağ atriyuma dönen oksijenli kanın triküspit kapaktan geçmeden drenaj kanülüne yeniden emilmesidir. ${K8(1143)}` },
      { t: 'Süpürücü gaz akımı başlıca CO₂ uzaklaştırılmasını, süpürücü gazın FiO₂’si kanın oksijenlenmesini belirler.', d: true, n: `Doğru. Süpürücü gaz akımı yaygın olarak 1–5 L/dk aralığındadır. ${K8(1143)}` }
    ]
  };

  VERI.sorular['yb06b-2'] = {
    no: 2, kok: 'ECMO kanülasyonu ve izlemi hakkında aşağıdakilerden hangileri doğrudur?', kagit: 'Paper B · Yoğun bakım', kaynak: K8('1143–1148'),
    onermeler: [
      { t: 'Femoral VA ECMO’da koroner ve serebral dolaşıma giden kanı en iyi yansıtan arter örneği sağ radiyal arterden alınır.', d: true, n: `Doğru. Sağ radiyal arter kalbe ve beyne en yakın aort akımını yansıtır. ${K8(1144)}` },
      { t: 'Çift lümenli Avalon kanülünün drenaj portları sağ atriyumun ortasında, dönüş portu vena kava inferiorda olmalıdır.', d: false, n: `Yanlış. Drenaj portları vena kava superior ve inferiorda, dönüş portu sağ atriyumda triküspit kapağa dönüktür. ${K8(1146)}` },
      { t: 'VA ECMO’da arteriyel pulsatilitenin artması, pompa devrinin yükseldiğini gösterir.', d: false, n: `Yanlış. VA ECMO’da pulsatilite tümüyle sol ventrikül ejeksiyonuna bağlıdır. ${K8(1143)}` },
      { t: 'Aksiller arter kanülasyonu, kardiyak arrestte hızlı uygulanabildiği için femoral yola yeğlenir.', d: false, n: `Yanlış. Damarın cerrahi olarak açılması ve greft yerleştirilmesi zaman aldığından acil kanülasyonda kullanılmaz. ${K8('1146–1147')}` },
      { t: 'VA ECMO’da yükselen pulmoner arter basıncı sol ventrikül distansiyonunun ilk göstergesi olabilir.', d: true, n: `Doğru. Son yük stresi ventrikülü gerer; pulmoner ödem, hatta pulmoner kanama gelişebilir. ${K8(1148)}` }
    ]
  };

  VERI.sorular['yb06b-3'] = {
    no: 3, kok: 'ECMO’da antikoagülasyon ve weaning hakkında aşağıdakilerden hangileri doğrudur?', kagit: 'Paper B · Yoğun bakım', kaynak: K8('1148–1150'),
    onermeler: [
      { t: 'Antitrombin III düzeyi düşükse, yüksek doz fraksiyone olmayan heparin verilirken bile pıhtı oluşabilir.', d: true, n: `Doğru. Heparin AT3 aracılığıyla etki eder; eksiklik taze donmuş plazma ya da rekombinant AT3 ile tedavi edilebilir. ${K8(1148)}` },
      { t: 'Miller’e göre ACT’den farklı olarak anti-Xa testi trombositopeni ve hemodilüsyondan etkilenmez.', d: true, n: `Doğru. Anti-Xa testi heparinin antikoagülan etkisine özgüdür. ${K8(1149)}` },
      { t: 'VV ECMO’da weaning denemesinin ilk adımı pompa akışını 2 L/dk’ya düşürmektir.', d: false, n: `Yanlış. VV’de kan akışı değiştirilmeden süpürücü gazın FiO₂’si ve akımı azaltılır; 2 L/dk sınırı kitabın yatak başı VA denemesine aittir. ${K8(1150)}` },
      { t: 'Miller’e göre HİTT tanısı konan hastada heparin kaplı olmayan bir devreye geçmeye çalışılmalıdır.', d: true, n: `Doğru. Kaplamanın HİTT’nin gelişmesine ya da sürmesine etkisi tam anlaşılmamıştır. ${K8(1149)}` },
      { t: 'Miller’e göre VA rampa denemesinden önce pulmoner konjesyon ya da ödemin çözülmüş olması gerekir.', d: true, n: `Doğru. Ayrıca yeterli antikoagülasyon sağlanır; genellikle küçük bir heparin bolusu verilir. ${K8('1149–1150')}` }
    ]
  };
})();
