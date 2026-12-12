VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl33b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['zar', 'Hemoglobin, zar, enzim'],
    ['oiha', 'İmmün hemoliz'],
    ['trombosit', 'Trombosit sorunları'],
    ['hit', 'HIT ve tromboz'],
    ['test', 'INR ve aPTT uzaması'],
    ['hemofili', 'Hemofili'],
    ['vwd', 'von Willebrand'],
    ['litik', 'Fibrinolitik ve DDAVP'],
    ['granulosit', 'Granülositopeni'],
    ['onko', 'Kanser tedavisi'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/33b'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 33 · Ders 33b · Miller ek',
    baslik: 'Nadir hematolojik bozukluklar (hemolitik anemiler, ITP/TTP/HIT, hemofili/vWD) ve onkolojik kemoterapi–radyoterapi toksisiteleri',
    lede: `Eritrosit yıkımında sıcaklık ve antikor tipi, kanama bozukluğunda eksik parçanın adı, kanser hastasında ise alınan ilaç ve ışın dozu anestezi planını değiştirir. ${K8('1095–1098')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl33b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl33b-zar">
  <h2>Hemoglobin, zar ve enzim kusurları</h2>
  <p class="intro">Orak hücre, talasemi ve G6PD eksikliğinin temeli ile perioperatif hedefleri <a href="#/dersler/klinik/25c">Ders 25c</a>’dedir. Burada Miller’ın eklediği sayılar ile zar kusurları var. ${K8('1093–1095')}</p>
  ${sekil('membran', 'Zar kusuru ve eritrosit ömrü', `Biçimler şematiktir; ömür sayıları kitaptandır. ${K8(1094)}`)}
  <p>Herediter sferositoz (5000 kişide 1) ve eliptositoz otozomal dominant geçer. ${K8(1094)} İkisinde de kusurun, zar iskeletinin yapısal proteini spektrindeki mutasyondan kaynaklandığı düşünülür. ${K8(1094)} Zar katyonlara daha geçirgendir; hücre enerjisi tükenince normalden kolay lipit kaybeder. ${K8(1094)}</p>
  <p>Splenektominin yeri tam tanımlanmamıştır. ${K8(1094)} Ağır hastalıkta 20–30 güne inmiş eritrosit ömrünü 40–70 güne çıkarır. ${K8(1094)} Bedeli, başta pnömokok olmak üzere gram pozitif septisemiye yatkınlıktır; ameliyat öncesi pnömokok aşısı düşünülür. ${K8(1094)} Bu hastalıklara özgü bir anestezi sorunu bildirilmemiştir. ${K8(1094)}</p>

  <h3>Hemoglobinopatilerde Miller’ın ek sayıları</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Konu</th><th scope="col">Akılda kalacak bilgi</th></tr></thead>
    <tbody>
      <tr><td>Orak hücre özelliği (HbAS)</td><td>Miller’a göre Afrikalı Amerikalılarda HbAS sıklığı %8–10, HbSS sıklığı %0,2’dir. ${K8(1094)} HbAS’ta HbA baskındır. ${K8(1094)} Miller’a göre HbAS’lı hücreler ancak hemoglobin satürasyonu %20’nin altına inince oraklaşır. ${K8(1094)} Yaşam beklentisi normale yakındır, ama pulmoner enfarktüs %50 daha sıktır. ${K8(1094)} Anestezide aortokaval basıya bağlanan ölümcül bir oraklaşma krizi bildirilmiştir. ${K8(1094)} Gebede kulak ve ayak parmağı dahil birkaç bölgeden sık satürasyon ölçümü önerilir. ${K8(1094)}</td></tr>
      <tr><td>HbSC hastalığı</td><td>Organ enfarktüsü yapabilir; perioperatif yaklaşım HbSS gibidir. ${K8(1093)}</td></tr>
      <tr><td>Orak hücrede hasar</td><td>Deoksijene HbS kümelenir. ${K8(1093)} Sertleşen hücreler endotelyuma yapışır ve akımı engeller. ${K8(1093)} Damar tıkanması iskemiye, hemoliz ve kemik iliği baskılanması ağır anemiye yol açabilir. ${K8(1094)}</td></tr>
      <tr><td>Komplikasyonlar</td><td>Akciğer işlev bozukluğu ve şant artışı, böbrek yetmezliği, safra taşı, inme, avasküler nekroz, iskemik ülser, retina dekolmanı ve tekrarlanan transfüzyonlara bağlı sorunlar görülebilir. ${K8(1094)}</td></tr>
      <tr><td>Krizdeki hasta</td><td>Elektif cerrahi ertelenir. ${K8(1094)} Miller acil cerrahi öncesi kan değişimi önerir. ${K8(1094)} Transfüzyon kararı hematologla bireyselleştirilir. ${K8(1007)}</td></tr>
      <tr><td>Oraklaşmayı önleme</td><td>Düşük oksijen basıncı, asidoz, hipotermi ve desatürasyon oraklaşmayı artırır. ${K8(1094)} Sıcaklık, hidrasyon, ek oksijen, yüksek kalp debisi; bası ve turnikeyle staz yaratmamak. ${K8(1094)} Premedikasyon alanındaki bekleme ve erken postoperatif dönem gözden kaçan anlardır. ${K8(1094)} Bazı serilerde mortalite %1’e inmiştir. ${K8(1094)} Orak hücre hastalığı ile anestezinin etkileşimine atfedilen mortalite en çok %0,5’tir. ${K8(1094)}</td></tr>
      <tr><td>Transfüzyon amacı</td><td>HbS’yi %30’un altına indirmek, dalak sekestrasyonunu azaltmak, ağır anemiyi düzeltmek ve düşük PaO₂’ye bağlı akut göğüs sendromundan kaçınmak. ${K8(1094)} Kan değişimi HbS’yi düşürür, eritrosit transfüzyonu anemiyi düzeltir. ${K8(1094)}</td></tr>
      <tr><td>Transfüzyonun kanıtı</td><td>Kısmi değişim, akut göğüs sendromlu çocuklarda belirti ve oksijenasyonu düzeltmiştir; perioperatif morbiditeyi de azaltabilir. ${K8(1094)} Uzun dönem sağkalımla yalnız düzenli transfüzyon ilişkilidir. ${K8(1094)} Kalça revizyonu geçiren 14 hastalık seri, basit transfüzyonu yalnız Hb hastanın olağan düzeyinin belirgin altındaysa destekler. ${K8(1094)}</td></tr>
      <tr><td>Kan değişimi sonrası gözlemler</td><td>Akut karaciğer hasarında bilirubinde düşüş, pnömokok menenjitinde klinik iyileşme ve papiller nekrozda hematürinin durması bildirilmiştir. ${K8(1094)} Ameliyat sırasında transfüzyon kararı Hb’ye veya kan kaybına dayanır. ${K8(1094)}</td></tr>
      <tr><td>Hangi cerrahide ne kadar?</td><td>Agresif yaklaşımda Hb ≥100 g/L’ye çıkarılır. ${K8(1007)} Majör kardiyovasküler ya da intrakraniyal cerrahide HbS &lt;%30 hedefi yeğlenebilir. ${K8(1007)} Kararı hematologla verin. ${K8(1007)}</td></tr>
      <tr><td>Preoperatif plan</td><td>Açlığı kısaltın, hastayı sabahın ilk vakalarına alın; dehidratasyonu önleyin. ${K8(1007)} Hastayı izleyen orak hücre ekibiyle görüşün. ${K8(1007)}</td></tr>
      <tr><td>Talasemi</td><td>α-globin genleri 16. kromozomdadır. ${K8(1094)} Dört delesyon in utero ölüme, üç delesyon ağır kronik hemolize ve kısa yaşama yol açabilir. ${K8(1094)} α-talasemi-1 iki delesyonla hafif anemi yapar, HbA₂ normaldir; α-talasemi-2 sessizdir. ${K8(1094)} β-talasemide fazla α zinciri öncül hücreleri öldürür; taşıyıcıda HbA₂ yüksektir. ${K8(1094)} Eritroid ilik hiperplazisi iskelet anomalilerine, yüz deformitesi zor entübasyona yol açabilir. ${K8(1094)}</td></tr>
      <tr><td>G6PD eksikliği</td><td>X’e bağlıdır. ${K8(1095)} Yaşlı eritrositlerde aktivite azalır, hemoliz ve Heinz cisimcikleri görülür. ${K8(1095)}</td></tr>
      <tr><td>G6PD tetikleyicileri</td><td>Miller’ın saydığı olası tetikleyiciler arasında sülfonamidler, kinidin, sıtma ilacı, ateş düşürücü, narkotik olmayan analjezik, K vitamini analoğu, prilokain, lidokain ve olasılıkla nitroprussid vardır. ${K8(1095)} Ayrıca nitrat, bakla, enfeksiyon, hipoksi, hipotermi ve kan ürünü. ${K8(1007)}</td></tr>
      <tr><td>G6PD’de hazırlık</td><td>Geçmiş hemoliz atakları, yatkınlaştırıcı etken ve güncel hematokrit sorulur. ${K8(1007)} Tedavi tetikleyiciden kaçınma ve folik asittir; atakta hidrasyon, ağır anemide eritrosit verilir. ${K8(1007)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas notu.</b> Miller’daki “Coombs pozitif” ifadesinin aksine G6PD eksikliğine bağlı hemoliz tipik olarak Coombs negatiftir. ${K8(1007)} HbS’de değişimin yönü ters basılmıştır, β zincirinin altıncı konumunda glutamik asidin yerini valin alır. ${K8(1093)}</div>
</section>

<section class="wrap blk ders-sec" id="kl33b-oiha">
  <h2>Otoimmün hemolitik anemiler (OİHA) ve ilaca bağlı hemoliz</h2>
  <p class="intro">Üç tipte de eritrositi antikor yıkar. ${K8(1095)} Soğuk tipte perioperatif öncelik ısıyı korumaktır; sıcak tipte asıl güçlük uygun kanı bulmaktır. ${K8(1095)}</p>
  ${sekil('aglutinin', 'Kan soğuyunca hangi antikor hücreleri kümeler?', `Kümelenme derecesi şematiktir; kitap “oda sıcaklığı ve altı” ile 37 °C hedefini verir. ${K8(1095)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col"></th><th scope="col">Soğuk antikor</th><th scope="col">Sıcak antikor (idiyopatik)</th></tr></thead>
    <tbody>
      <tr><th scope="row">Antikor</th><td>IgM veya IgG ${K8(1095)}</td><td>IgG ${K8(1095)}</td></tr>
      <tr><th scope="row">Tablo</th><td>Oda sıcaklığında ve daha soğukta eritrositler kümelenir. ${K8(1095)}</td><td>Kronik anemi, eritrosite karşı aktif antikor, pozitif Coombs, zor çapraz karşılaştırma. ${K8(1095)}</td></tr>
      <tr><th scope="row">Anestezide</th><td>Verilen hücreler ve bütün sıvılar ılık olmalı, vücut ısısı titizlikle 37 °C’de tutulmalıdır. ${K8(1095)}</td><td>Elektif cerrahide kan kaynağı önceden planlanır. ${K8(1095)}</td></tr>
    </tbody></table></div>
  <p>Sıcak tipte Miller’ın elektif cerrahi için sıraladığı seçenekler: ${K8(1095)}</p>
  <ul>
    <li>Otolog transfüzyon. ${K8(1095)}</li>
    <li>Hastanın kanını önceden almak; eritropoetin desteği eklenebilir. ${K8(1095)}</li>
    <li>Nadir Rh negatif vericilerden ya da birinci derece akrabalardan alınan kan. ${K8(1095)}</li>
  </ul>
  <p>Acilde ototransfüzyon, splenektomi, kortikosteroid, rituksimab, siklofosfamid veya azatioprin seçenekleri bu alanda deneyimli bir hematologla konuşulur. ${K8(1095)}</p>
  ${sekil('ilachemoliz', 'İlaç eritrositi hangi yolla hedef yapar?', K8(1095))}
  <p>İlaca bağlı hemoliz genellikle ilaç kesilince biter. ${K8(1095)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-trombosit">
  <h2>Trombosit azlığı ve işlev bozukluğu</h2>
  <p class="intro">Kanamanın yeri ipucu verir. ${K8(1095)} Trombosit bozukluğu deri ve mukoza kanamasına yol açar; plazma pıhtılaşma kusuru derin dokuda ya da gecikmiş kanama yapar. ${K8(1095)}</p>
  <p>Trombositopeni, trombosit sayısının 150.000/mm³’ün altına inmesidir. ${K8(1008)} Üretim azalabilir, yıkım artabilir ya da trombosit dalakta tutulur. ${K8(1008)} Edinsel bozukluklar cerrahi ve dahili yoğun bakım hastalarının en az %20’sindedir; başlıca nedenler enfeksiyon ve ilaçtır. ${K8(1095)}</p>
  <ul>
    <li><b>Nedenler:</b> malignite, primer immün trombositopeni (ITP), ilaç (kinin, sülfonamid, ampisilin), SLE ve romatoid artrit, gebelik (gestasyonel trombositopeni, preeklampsi), kronik karaciğer hastalığı (hipersplenizm), alkol, beslenme yetersizliği, enfeksiyon (hepatit C, sepsis), kalıtsal hastalık ve yaygın damar içi pıhtılaşma (DİK). ${K8(1008)}</li>
    <li><b>Beklenmedik düşük sayı:</b> testi tekrarlayın, periferik yaymaya bakın ve EDTA’sız tüpe kan alın. ${K8(1008)} EDTA trombositleri kümeleyerek sahte düşüklük (psödotrombositopeni) yapabilir. ${K8(1008)}</li>
    <li><b>Yeni saptanan trombositopeni:</b> elektif cerrahiden önce hematoloji görüşü gerekebilir. ${K8(1008)}</li>
  </ul>
  ${sekil('immun', 'ITP ve TTP: antikor iki ayrı hedefte', `Trombosit ve damar çizimi şematiktir. ${K8('1008, 1095')}`)}
  <div class="cols">
    <div class="card"><h3>ITP</h3>
      <p>Otoantikorlar trombositleri yıkar. ${K8(1008)} Hastalık kronikleşebilir. ${K8(1008)} Çok düşük sayıda bile beklenenden az kanar; olası neden, hızlı döngüyle genç trombositlerin baskın olmasıdır. ${K8(1008)}</p>
      <p>Tedavi kortikosteroid, splenektomi ve İV immünoglobulindir. ${K8(1008)} Dalak, trombositin başlıca uzaklaştırıldığı yerdir. ${K8(1008)} Splenektomi geleneksel olarak steroid yetmediğinde ya da dozu kabul edilemez toksisiteye ulaştığında yapılır. ${K8(1095)} İmmünoglobulin ve rituksimab ameliyatsız remisyon sağlayabilir. ${K8(1095)}</p></div>
    <div class="card"><h3>İmmün trombotik trombositopenik purpura (TTP)</h3>
      <p>ADAMTS13’e karşı antikorların yol açtığı, nadir bir trombotik mikroanjiyopatidir; ölüm oranı hâlâ yüksektir. ${K8(1095)}</p>
      <p>Plazma değişimi, kortikosteroid ve rituksimab sağkalımı iyileştirmiştir. ${K8(1095)} Kontrolsüz bir çalışmada erken plazmaferez oksijenasyonu düzeltmiş; yararın bir bölümünün, önde gelen ölüm nedeni ARDS’yi önlemekten geldiği düşünülmüştür. ${K8(1095)}</p></div>
  </div>
  <p>Miller’ın sıraladığı diğer trombosit bozuklukları SLE, üremi, hemolitik üremik sendrom, trombosit transfüzyonu, heparin ve trombositozla ilişkilidir. Steroid, splenektomi, trombositferez, <em>Helicobacter pylori</em> eradikasyonu ya da alkilleyici ajana yanıt verebilir; trombosit, plazma değişimi, tam kan değişimi gerekebilir. ${K8(1095)} Bazısı hiçbirine yanıt vermez. ${K8(1095)}</p>
  <p>Kalıtsal işlev bozuklukları (Glanzmann trombastenisi, Bernard–Soulier, Hermansky–Pudlak) nadirdir ve perioperatif tedavileri trombosit transfüzyonudur. Trombositopenik hastada epsilon aminokaproik asit (EACA) perioperatif kanamayı azaltmak için başarıyla kullanılmıştır. ${K8(1095)} Kalp cerrahisindeki antifibrinolitik profilaksi <a href="#/dersler/klinik/04c">Ders 04c</a>’dedir.</p>

  <h3>En sık neden: ilaç</h3>
  ${sekil('ilac', 'Son dozdan kaç gün geçti?', `Süreler kitaptandır; trombositlerin yenilenme oranı şematik ve doğrusal çizilmiştir. ${K8('1095, 1097')}`)}
  <p>Aspirin trombosit siklooksijenazını geri dönüşümsüz asetiller (bkz. <a href="#/dersler/farmakoloji/10c">Farmakoloji 10c</a>). Tek tablet işlevi bir hafta etkileyebilir; yenilenme için olağan süre 8 gündür. ${K8(1095)}</p>
  <p>E vitamini, indometasin, sülfinpirazon, dipiridamol, trisiklik antidepresan, fenotiyazin, furosemid ve steroid ise işlevi yalnız 24–48 saat bozar. ${K8(1095)}</p>
  <p>Miller, aspirin sonrası 8 gün veya listedeki diğer ilaçlardan sonra 2 gün dolmadan acil cerrahi gereken 70 kg’lık erişkini örnek verir. ${K8('1095, 1097')} Bu örnekte 2–5 ünite trombosit konsantresi işlevi düzeltebilir. ${K8('1095, 1097')} Miller normal pıhtılaşma için 30.000–50.000/mm³ işlevsel trombositten söz eder. ${K8(1097)} Transfüzyon sonrası artış miktarı metinde belirsizdir. ${K8(1097)}</p>
  <div class="note plain"><b>Atlas notu.</b> Miller’daki hücre sayıları mL yerine µL (mm³) başına okunmalıdır. ${K8('1095, 1097')} Güncel yaklaşımda immün heparine bağlı trombositopeni (HIT) olasılığı yüksekse heparin kesilir ve heparin dışı antikoagülan başlanır.</div>
</section>

<section class="wrap blk ders-sec" id="kl33b-hit">
  <h2>Heparine bağlı trombositopeni ve tromboza yatkınlık</h2>
  <p class="intro">İmmün HIT’te antikor heparinle kompleks yapmış trombosit faktör 4’ü (PF4) hedefler. ${K8(1008)} Tip I–II ayrımı ve trombotik seyir <a href="#/dersler/farmakoloji/24b">Farmakoloji 24b</a>’dedir.</p>
  ${sekil('hit', 'Heparin ne zaman verildi, trombosit ne zaman düştü?', `Eğrinin biçimi şematiktir; 5–10 gün ve “saatler içinde” kitaptandır. ${K8('1008, 1097')}`)}
  <p>İlk karşılaşmada tablo genellikle 5–10 gün içinde çıkar. ${K8(1008)} Önceden duyarlanmış hastada heparin yeniden verilince saatler yeter. ${K8(1097)} Yoğun bakımda sıklığının arttığı gösterilmiştir. ${K8(1097)}</p>
  <ol>
    <li><b>4T skoru ile başlayın:</b> trombositopeni, düşmenin zamanı, tromboz varlığı, trombositopeninin başka nedeni. ${K8(1097)}</li>
    <li><b>Antikor araştırın:</b> enzimatik immün inceleme. ${K8(1097)}</li>
    <li><b>Beklemeyin:</b> şüphe yüksekse doğrulama sonucu gelmeden tedaviye başlanabilir. ${K8(1097)} Argatroban etkili bir doğrudan trombin inhibitörüdür. ${K8(1097)}</li>
  </ol>
  <p>HIT öyküsü olan hastada kardiyopulmoner baypas (KPB) için heparin kararı <a href="#/dersler/klinik/04c">Ders 04c</a>’de anlatılır. Tromboza yatkınlığın başlıca nedenleri faktör V Leiden, protrombin 20210A mutasyonu, yüksek plazma homosisteini ve antifosfolipid antikor sendromudur; yerel uzmana danışın. ${K8(1097)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-test">
  <h2>Kanama öyküsü ve beklenmedik INR ya da aPTT uzaması</h2>
  <p class="intro">Rutin koagülasyon taraması endike değildir; test kararı öyküye ve riske dayanır. ${K8(1007)} Tanıları, tedavileri, önceki kanamaları ve aile öyküsünü sorgulayın. ${K8(1007)} Beklenmedik sonuçta önce testi tekrarlayın. ${K8(1007)}</p>
  <p>Kolay morarma, kesikten sonra uzun kanama, ağır adet ve diş eti kanaması duyarlıdır ama özgül değildir. ${K8(1007)} Yakın zamandaki değişiklik, ömür boyu süren yakınmadan daha anlamlıdır. ${K8(1007)} Ameliyat ya da doğum sonrası, özellikle beklenmedik transfüzyon gerektiren kanama daha güçlü ipucudur, tanı koydurmaz. ${K8(1007)} Peteşi, çoklu morluk, hematom, sarılık ve açık kanama aranır. ${K8(1007)}</p>
  <div class="cols">
    <div class="card"><h3>Kime test?</h3>
      <p>Bilinen kanama bozukluğu, karaciğer hastalığı ya da antikoagülan kullanımı olana: trombositli tam kan sayımı, INR, aPTT. Nedene göre karaciğer testi, protein ve albümin eklenir. ${K8(1007)}</p></div>
    <div class="card"><h3>Miller’ın aktardığı Birleşik Krallık ölçütü</h3>
      <p>Üç koşul birlikte aranır: ASA III–IV; orta, büyük veya karmaşık cerrahi; antikoagülan kullanımı ya da bilinen kronik karaciğer hastalığı. ${K8(1007)}</p></div>
  </div>
  ${sekil('aptt', 'Uzamış test sonucundan nedene', K8(1007))}
  <ul>
    <li><b>INR uzun, K vitamini antagonisti yok:</b> en sık neden laboratuvar hatası, karaciğer hastalığı ve malnütrisyondur. ${K8(1007)} Tekrar testi de bozuksa karaciğer testleri ve hepatit paneli istenir, hematolojiye sevk düşünülür. ${K8(1007)} Oral K vitamini 3 gün, günde 1–5 mg denenebilir. ${K8(1007)}</li>
    <li><b>aPTT uzun:</b> kanamaya da tromboza da eşlik edebilir. ${K8(1007)} Lupus antikoagülanı ikinci duruma örnektir. ${K8(1007)} Normal plazmayla karıştırınca aPTT’nin düzelmesi faktör eksikliğini, düzelmemesi inhibitörü düşündürür. ${K8(1007)}</li>
    <li><b>Heparin:</b> kalıcı kateterden alınan kandaki az miktar heparin bile aPTT’yi uzatabilir. ${K8(1007)} Heparin dışındaki nedenler arasında vWD ve hemofili vardır. ${K8(1007)}</li>
  </ul>
  <p>Neden bulunup düzeltilinceye kadar elektif cerrahi ertelenir. ${K8(1007)} Testlerin ölçtüğü yollar <a href="#/dersler/fizyoloji/72">Fizyoloji 72</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-hemofili">
  <h2>Hemofili: düzeyi ölç, dozu hesapla, inhibitörü ara</h2>
  <p class="intro">Hemofilide aPTT genellikle uzar; INR ve trombosit sayısı normaldir. ${K8(1007)} Faktör aktivitesi düştükçe kanama riski artar. ${K8(1007)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Tip</th><th scope="col">Eksik faktör</th><th scope="col">Kalıtım ve sıklık</th><th scope="col">Ağır olgu payı</th></tr></thead>
    <tbody>
      <tr><th scope="row">A</th><td>VIII</td><td>X’e bağlı resesif; 5000 erkek doğumda 1 ${K8(1007)}</td><td>Yaklaşık üçte iki ${K8(1007)}</td></tr>
      <tr><th scope="row">B (Christmas)</th><td>IX</td><td>X’e bağlı resesif; 30.000 erkek doğumda 1 ${K8(1007)}</td><td>%50 ${K8(1007)}</td></tr>
      <tr><th scope="row">C (Rosenthal)</th><td>XI</td><td>Otozomal resesif; Aşkenazi Yahudi kökenlilerde ${K8(1007)}</td><td>Verilmemiş</td></tr>
    </tbody></table></div>
  <p>Hemofili A ve B’de taşıyıcı annenin oğlu hastalanabilir. ${K8(1097)} Hasta baba hastalığı oğluna geçirmez. ${K8(1097)} Aynı mutasyonu taşıyan akrabalarda kanama şiddeti benzerdir. ${K8(1007)} Ağır tipte kanama erken yaşta başlar, ciddi ve kendiliğinden kanama riski yüksektir. ${K8(1007)}</p>
  <ul>
    <li><b>Ağır:</b> faktör aktivitesi &lt;%1. ${K8(1007)}</li>
    <li><b>Orta:</b> %1–5. ${K8(1007)}</li>
    <li><b>Hafif:</b> &gt;%5 ve &lt;%40. ${K8(1007)}</li>
  </ul>
  ${sekil('faktor', 'Faktör dozunu hesaplayın, düzeyin düşüşünü izleyin', `Üstel düşüş ve sabit hızda infüzyon şematiktir. Artış formülleri, hedefler ve yarı ömürler kitaptandır. ${K8('1007–1008, 1097')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col"></th><th scope="col">Hemofili A · FVIII</th><th scope="col">Hemofili B · FIX</th></tr></thead>
    <tbody>
      <tr><th scope="row">Majör cerrahi öncesi hedef</th><td>%80–100 ${K8(1007)}</td><td>%60–80 ${K8(1007)}</td></tr>
      <tr><th scope="row">Yara iyileşene kadar</th><td colspan="2">%50 ${K8(1007)}</td></tr>
      <tr><th scope="row">Doz (ünite)</th><td>kg × 0,5 × istenen mutlak artış (%) ${K8(1007)}</td><td>kg × istenen mutlak artış (%) ${K8(1008)}</td></tr>
      <tr><th scope="row">%100’e yaklaştıran olağan doz</th><td>50 ünite/kg ${K8(1008)}</td><td>100–120 ünite/kg ${K8(1008)}</td></tr>
      <tr><th scope="row">Yarı ömür</th><td>6–10 saat ${K8(1097)}</td><td>8–16 saat ${K8(1097)}</td></tr>
      <tr><th scope="row">Miller’da sürdürme örneği</th><td>1,5 ünite/kg/saat ${K8(1097)}</td><td>2 saatte 1,5 ünite/kg ${K8(1097)}</td></tr>
    </tbody></table></div>
  <p>Elektif cerrahide düzey 48 saat önce ölçülür. ${K8(1097)} Miller’ın eşlik eden hastalıklar bölümü %40 hedefi verir. ${K8(1097)} Sıfır aktiviteden bu hedefe 20 ünite/kg ile ulaşma örneği FVIII’e uyar. ${K8(1097)} Preoperatif değerlendirme bölümünün formüllerinde 1 ünite/kg ile beklenen artış FVIII’de 2, FIX’te 1 yüzde puandır. ${K8('1007–1008')} Preoperatif bölümün aktardığı kılavuz hedefleri majör cerrahi için daha yüksektir. ${K8(1007)}</p>
  <p>Replasman ameliyattan sonra yaklaşık 6–10 gün, faktör aktivitesine göre sürer. ${K8(1097)} Planı hematologla yapın; kas içi enjeksiyondan kaçının. ${K8('1007–1008')}</p>
  <h3>Düzey beklendiği gibi yükselmiyorsa inhibitörü düşünün</h3>
  <p>Hemofili A veya B’lilerin yaklaşık %10’unda faktörü inaktive eden, çoğunlukla IgG yapısında antikor gelişir. ${K8(1097)} İpucu, hastanın plazması taze donmuş plazmayla inkübe edilince faktör aktivitesinin artmamasıdır. ${K8(1097)} Plazmaferez antikoru iyi uzaklaştırmaz, immünosupresyona yanıt değişkendir. ${K8(1097)} İnhibitör varlığında tedaviyi hematologla planlayın. ${K8(1007)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-vwd">
  <h2>von Willebrand hastalığı: tipi bilmeden DDAVP verme</h2>
  <p class="intro">von Willebrand hastalığı (vWD) en sık doğumsal koagülopatidir; toplumun yaklaşık %1’inde, iki cinste de görülür. ${K8(1008)} Desmopressin (DDAVP) endotelden von Willebrand faktörü (vWF) salınımını artırır. ${K8(1008)} Tip 3’te salınacak vWF çok azdır ya da yoktur; tip 2B’de salınan anormal vWF trombositopeni yapabilir. ${K8(1008)}</p>
  ${sekil('vwd', 'DDAVP endotelden ne salar?', `Molekül sayıları şematiktir; 3–4 kat artış ve tip farkları kitaptandır. ${K8(1008)}`)}
  <p>INR ve trombosit sayısı çoğunlukla normaldir; tip 2B’de hafif trombositopeni olabilir. aPTT uzayabilir, hafif hastalıkta normal kalabilir. ${K8(1008)}</p>
  <p>Tanı üç ölçüme dayanır: ristosetin kofaktörüyle vWF işlevi, vWF antijeni ve faktör VIII. Çoğu hastada kanama öyküsü vardır. ${K8(1008)} Bazı hastalar ise büyük cerrahiye ya da aspirin/NSAİİ kullanımına kadar tanı almaz. ${K8(1008)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Tip</th><th scope="col">Kusur</th><th scope="col">Miller’a göre tedavi (DDAVP yanıtı test edilir)</th></tr></thead>
    <tbody>
      <tr><th scope="row">1</th><td>Olguların %80’i; nicel ${K8(1008)}</td><td>Desmopressin ${K8(1008)}</td></tr>
      <tr><th scope="row">2A</th><td>Nicel ve nitel ${K8(1008)}</td><td>Desmopressin ${K8(1008)}</td></tr>
      <tr><th scope="row">2B</th><td>Nadir; nicel ve nitel ${K8(1008)}</td><td>vWF içeren FVIII konsantresi, yoksa kriyopresipitat; <b>DDAVP kontrendike</b> ${K8(1008)}</td></tr>
      <tr><th scope="row">2M</th><td>Nitel ${K8(1008)}</td><td>Desmopressin ${K8(1008)}</td></tr>
      <tr><th scope="row">2N</th><td>Nitel; vWF düzeyi normal, FVIII düşük ${K8(1008)}</td><td>Desmopressin; etkisi çok kısa sürebilir ${K8(1008)}</td></tr>
      <tr><th scope="row">3</th><td>Nadir; vWF çok düşük ya da ölçülemez ${K8(1008)}</td><td>Desmopressin genellikle etkisiz, önerilmez; vWF preparatı ${K8(1008)}</td></tr>
    </tbody></table></div>
  <p>Tip 1, 2A, 2B ve 2M genellikle otozomal dominant, tip 3 otozomal resesiftir. ${K8(1008)}</p>
  <div class="card"><h3>DDAVP uygulaması</h3>
    <ul>
      <li><b>İV:</b> 0,3 µg/kg, 15–30 dakikada. ${K8(1008)} Yavaş verme hipotansiyon, kızarma ve taşikardiyi azaltır. ${K8(1008)}</li>
      <li><b>Burun spreyi:</b> 50 kg altında 150 µg, 50 kg ve üstünde 300 µg. ${K8(1008)}</li>
      <li><b>Beklenen:</b> vWF tipik olarak 3–4 kat artar. ${K8(1008)} FVIII ve plazminojen aktivatörü de salınır. ${K8(1008)}</li>
      <li><b>Deneme dozu:</b> yanıt kişiden kişiye değişir. ${K8(1008)} Ameliyattan önce test dozu verin, vWF ve FVIII’i 4 saat izleyin. ${K8(1008)}</li>
    </ul></div>
  <p>Yanıt yetersizse vWF verilir: vWF içeren FVIII konsantresi, saflaştırılmış vWF ya da rekombinant vWF. Kriyopresipitat kullanılabilir, ama viral bulaş riski daha yüksek olduğundan bunlar varsa geri plandadır. ${K8(1008)} Bakıma hematolog katılır. ${K8(1008)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-litik">
  <h2>Fibrinolitik almış hasta, kalp cerrahisinde DDAVP ve masif transfüzyon</h2>
  <p class="intro">Heparin pıhtının büyümesini durdurur, eritmez. ${K8(1097)} Ürokinaz, streptokinaz ve t-PA ise pıhtıyı eritir; bunu yaparken cerrahi alandaki hemostatik tıkacı da çözer. ${K8(1097)}</p>
  ${sekil('litik', 'Aynı trombüs: heparin ya da fibrinolitik', `Erime hızı ve ilacın kesildiği an şematiktir. ${K8(1097)}`)}
  <p>Bu ilaçlar pulmoner emboli, derin ven trombozu, inme ve tıkayıcı arter hastalığında kullanılır. ${K8(1097)} İlacı kesip fibrinojeni kriyopresipitat ya da plazmayla yerine koymak kanamayı hızla kontrol altına alabilir. ${K8(1097)} Ürokinaz ve streptokinazın etkisi genellikle 1 saatte bittiğinden ameliyat öncesi buna nadiren gerek olur. ${K8(1097)}</p>
  <p>Yakın zamanda t-PA almış hastada en iyi hazırlık için veri yetersizdir. ${K8(1097)} Üç yarı ömür beklemek her zaman mümkün olmaz; plazmin etkinliğindeki artış 4–8 saat, bazen daha uzun süre ölçülebilir. ${K8(1097)} Sahayı titizlikle izlemek de yetmeyebilir. ${K8(1097)} İntraoperatif heparin gereken damar ya da kalp hastasında bazı klinisyenler önceden kriyopresipitat, heparin sırasında EACA verir. ${K8(1097)}</p>
  <h3>DDAVP rutin mi?</h3>
  <p>Kalp cerrahisi meta-analizinde DDAVP, seçilmemiş hastalarda transfüzyonu klinik olarak anlamlı azaltmamıştır; rutin önerilmez. ${K8(1098)} Üç alt grupta ameliyat sonrası kanamayı azaltabilir: ${K8(1098)}</p>
  <ul>
    <li>Son 7 günde aspirin alanlar. ${K8(1098)}</li>
    <li>KPB süresi 140 dakikayı geçenler. ${K8(1098)}</li>
    <li>Trombosit işlev bozukluğu gösterilmiş olanlar. ${K8(1098)}</li>
  </ul>
  <p>Masif gastrointestinal kanama ve travmada önce trombosit, sonra faktörler tükenir; eksiklik yaklaşık 10 ünite kandan sonra belirir ve trombosit konsantresi ile taze donmuş plazmayla düzeltilir. 1:1:1 eritrosit, plazma ve trombosit oranı yararlı olabilir. ${K8(1097)} Uygulama ve izlem <a href="#/dersler/klinik/25c">Ders 25c</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-granulosit">
  <h2>Granülositopeni ve büyüme faktörleri</h2>
  <p class="intro">Miller, granülosit sayısı 500/mm³’ün altındaki septik hastalarda büyüme faktörü ve granülosit transfüzyonuyla sağkalım yararı bildirir. ${K8(1095)}</p>
  ${sekil('ilik', 'Hangi faktör hangi hücreyi çoğaltır?', `Hücre ağacı sadeleştirilmiştir. ${K8('1096–1097')}`)}
  <p>Eritropoetine ek olarak 14’ten fazla hemolenfopoetik büyüme faktörü ya da sitokin tanımlanıp klonlanmıştır; hücre yüzeyi reseptörleri üzerinden etkir. ${K8(1095)} Koloni uyarıcı faktörler daha yoğun kanser tedavisine olanak verir. ${K8(1095)} Birkaç perioperatif raporda, olumsuz immün etkiler ortaya çıktığında gaz değişiminin bozulabildiği bildirilmiştir. ${K8(1095)}</p>
  <p>Kemik iliği naklinde komplikasyon çoğunlukla hücre toplanırken değil, nakilden sonra çıkar. ${K8(1095)} Nakil öncesi anormal akciğer fonksiyon testi sonraki komplikasyonu öngörür, ama nakli engelleyecek kadar güçlü değildir. ${K8(1095)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Büyüme faktörlerinin başlıca etkileri</caption>
    <thead><tr><th scope="col">Faktör (diğer adı)</th><th scope="col">Etki</th></tr></thead>
    <tbody>
      <tr><th scope="row">Eritropoetin</th><td>Eritrosit üretimi ${K8(1096)}</td></tr>
      <tr><th scope="row">G-CSF</th><td>Granülosit çoğalma ve farklılaşması; nötrofilleri ilikten salar, kemotaksisini, fagositozunu, antikora bağımlı sitotoksisitesini ve oksidatif metabolizmasını artırır. IL-3 ile megakaryosit kolonisini uyarır. Monositin <em>Candida</em>, <em>M. avium-intracellulare</em> ve tümör hücresi öldürmesini artırır ${K8(1096)}</td></tr>
      <tr><th scope="row">GM-CSF</th><td>Granülosit, makrofaj ve megakaryosit; eritropoetin varlığında eritropoez. ${K8(1096)} Nötrofil, eozinofil ve makrofaj etkinliğini, nötrofil adezyonunu, bazofilden histamin salınımını, IL-2 ile T hücre çoğalmasını ve B hücre dizilerini artırır ${K8(1096)}</td></tr>
      <tr><th scope="row">CSF-1 (makrofaj CSF)</th><td>Ağırlıkla monosit–makrofaj; fagositoz, öldürme, göç ve antitümör etkinlik; plazminojen aktivatörü, G-CSF, interferon, IL-3 ve TNF salgısı ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-3 (çoklu CSF)</th><td>Granülosit, makrofaj, eozinofil, mast hücresi, megakaryosit, T ve B hücreleri ile erken miyeloid kök hücre; eritropoetinle eritroid koloni; AML blast çoğalması; mast hücresinden histamin ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-1 (endojen pirojen)</th><td>Akut faz proteini; dinlenen T hücresi; monosit ve nötrofil kemotaksisi; öteki büyüme faktörlerinin yapımı; farede ışından koruma ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-2 (T hücre büyüme faktörü)</th><td>T hücresi, sitotoksik T ve doğal öldürücü hücre; öteki sitokinlerin sentezi ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-4 (BSF-1)</th><td>IgG ve IgE; B hücresinde sınıf II MHC ve Fc reseptörü, DNA sentezi; aktive T ve mast hücresi; G-CSF ile granülosit, eritropoetin ve IL-1 ile eritroid ve megakaryosit kolonisi ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-5 (eozinofil farklılaşma faktörü)</th><td>Eozinofil (GM-CSF ve IL-3 ile sinerji); IgA ve IgG; B hücre farklılaşması; IL-2 reseptörü ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-6 (BSF-2, interferon-β₂)</th><td>B hücre farklılaşması ve IgG; T hücre sitotoksisitesi; IL-3 ile erken miyeloid hücre; trombosit üretimi ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-7 (lenfopoetin-1)</th><td>Öncül B hücresi üretimi ve T hücresi çoğalması ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-8</th><td>Nötrofili aktive eden inflamatuar mediatör; gerçek büyüme faktörü sayılmaz ${K8('1096–1097')}</td></tr>
      <tr><th scope="row">IL-9</th><td>Eritroid koloni ve megakaryosit ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-10</th><td>T<sub>H</sub>1 hücresinde sitokin üretimini <b>baskılar</b> ${K8(1097)}</td></tr>
      <tr><th scope="row">IL-11</th><td>B hücresi, megakaryosit ve mast hücre öncülleri ${K8(1097)}</td></tr>
      <tr><th scope="row">Kök hücre faktörü (mast hücre faktörü)</th><td>Öteki sitokinlerle sinerjik; görece öncü kök hücre ve öncül B hücresi ${K8(1097)}</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl33b-onko">
  <h2>Kanser hastası: tümörün etkisi, ilacın ve ışının izi</h2>
  <p class="intro">Kanserli hasta bunun dışında sağlıklı da olabilir, her sistemi etkilenmiş de. ${K8(1098)} Bu yüzden bütün sistemler değerlendirilir; kemoterapi toksisitesi ilaca ve doza bağlıdır. ${K8(1098)}</p>
  <ul>
    <li><b>Metabolik:</b> kemik invazyonu ya da ektopik PTH ve benzeri maddeyle hiperkalsemi; ürik asit nefropatisi; özellikle küçük hücreli akciğer kanserinde hiponatremi; tümöre bağlı hipoglisemi. ${K8(1098)}</li>
    <li><b>Genel:</b> bulantı, kusma, iştahsızlık, kaşeksi, ateş. ${K8(1098)}</li>
    <li><b>Nörolojik:</b> intrakraniyal metastaz (tüm kanserlerin %10–20’si), periferik sinir ve omurilik tutulumu, meningeal karsinomatozis, tedaviye bağlı nöropati. ${K8(1098)}</li>
    <li><b>Paraneoplastik:</b> dermatomiyozit, Lambert–Eaton sendromu, miyopati, distal nöropati. ${K8(1098)} Lambert–Eaton sendromunun ayrıntısı <a href="#/dersler/klinik/10b">Ders 10b</a>’dedir.</li>
  </ul>
  ${sekil('kemo', 'İlacı seçin, zarar gören organı görün', K8(1098))}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Grup</th><th scope="col">Toksisite</th></tr></thead>
    <tbody>
      <tr><th scope="row">Alkilleyiciler (siklofosfamid, mekloretamin)</th><td>Trombositopeni dahil ilik baskılanması, alopesi, hemorajik sistit, bulantı–kusma. <b>Antikolinesteraz gibi davranıp nöromüsküler bloğu uzatabilir.</b> ${K8(1098)}</td></tr>
      <tr><th scope="row">Vinkristin</th><td>Periferik nöropati, uygunsuz ADH sendromu ${K8(1098)}</td></tr>
      <tr><th scope="row">Vinblastin</th><td>Miyelotoksisite ${K8(1098)}</td></tr>
      <tr><th scope="row">Sisplatin</th><td>Periferik nöropati, şiddetli bulantı ${K8(1098)}</td></tr>
      <tr><th scope="row">Nitrozoüreler</th><td>Ciddi karaciğer ve böbrek hasarı, ilik toksisitesi, miyalji, parestezi ${K8(1098)}</td></tr>
      <tr><th scope="row">Folik asit analoğu (metotreksat)</th><td>İlik baskılanması, ülseratif stomatit, pulmoner interstisyel infiltrat, Gİ toksisite, bazen ciddi karaciğer bozukluğu ${K8(1098)}</td></tr>
      <tr><th scope="row">Pirimidin analogları (florourasil, floksuridin)</th><td>İlik toksisitesi, megaloblastik anemi, sinir sistemi bozukluğu, karaciğer ve Gİ değişiklikleri ${K8(1098)}</td></tr>
      <tr><th scope="row">Pürin analogları (merkaptopurin, tiyoguanin)</th><td>Başlıca ilik baskılanması ${K8(1098)}</td></tr>
      <tr><th scope="row">Antitümör antibiyotikler (doksorubisin, daunorubisin, mitramisin, mitomisin C, bleomisin)</th><td>Pulmoner infiltrat, kardiyomiyopati (özellikle doksorubisin ve daunorubisin), miyelotoksisite, Gİ, karaciğer ve böbrek bozukluğu ${K8(1098)}</td></tr>
      <tr><th scope="row">Biyolojik ve immünomodülatör tedavi</th><td>Toksisite, yol açtıkları immün işlev değişikliğine bağlıdır ${K8(1098)}</td></tr>
    </tbody></table></div>
  <p>Doksorubisinin kümülatif doz sınırı <a href="#/dersler/klinik/17b">Ders 17b</a>’de, bleomisin sonrası oksijen ve sıvı yönetimi <a href="#/dersler/klinik/12b">Ders 12b</a>’dedir.</p>
  <div class="note plain"><b>Atlas notu.</b> Miller beş antibiyotiğin tümünü “antrasiklin” sayar; doğrusu yalnız doksorubisin ve daunorubisin antrasiklindir. ${K8(1098)} Siklofosfamid plazma kolinesterazını baskılayarak süksinilkolin bloğunu uzatabilir.</div>

  <h3>Işının dokuya göre sınırı</h3>
  ${sekil('rad', 'Doz arttıkça hangi doku sınırını aşar?', `Değerler Miller’ın örnek eşikleridir. Birim dönüşümü 100 rad = 1 Gy’dir. Gray tanımı <a href="#/dersler/fizik/26">Fizik 26</a>’dadır. ${K8(1098)}`)}
  <p>Miller’ın listelediği dokular arasında hasar eşiği en düşük organ akciğerdir. ${K8(1098)} Kalbin eşiği bunun iki katıdır; kemik en yüksek doza dayanır. ${K8(1098)}</p>
  <h3>Ağrı ve bulantı</h3>
  <p>Birçok hasta yüksek doz analjezik kullanır; özellikle son dönemde perioperatif konfor önemlidir. ${K8(1098)} Ondansetron kusmayı, midazolam anıyla tetiklenen kusmayı önler. ${K8(1098)} Nörokinin-1 antagonistleri de onkoloji hastaları için onaylıdır. ${K8(1098)} İmmünomodülatörler, uyarıcı faktörler ve gen tanımlama daha etkili, daha az yan etkili tedavi umudu verir. ${K8(1098)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Hemoliz ve trombosit bozuklukları, kalıtsal kanama hastalıkları ve kanser tedavisinin toksisitesi üzerine üç soru.</p>
  <div data-viz="mtf" data-q="kl33b-1"></div>
  <div data-viz="mtf" data-q="kl33b-2"></div>
  <div data-viz="mtf" data-q="kl33b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl33b-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Ağır hemofili A’da elektif majör cerrahi planını anlatın. Örnek hesap için ağırlığı 70 kg, başlangıç FVIII aktivitesini %0 kabul edin. Hedefiniz ve yükleme dozunuz nedir? İlk dozdan sonra düzey beklendiği gibi yükselmezse ne düşünürsünüz?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><b>Tanıyı ve şiddeti söyleyin:</b> aktivite &lt;%1 ağır hemofili A’dır. aPTT uzun, INR ve trombosit normal beklenir. ${K8(1007)}</li>
    <li><b>Ekip ve öykü:</b> hematologla ayrıntılı plan; önceki kanamalar ve aile öyküsü. ${K8(1007)} Düzey ameliyattan 48 saat önce ölçülür. ${K8(1097)}</li>
    <li><b>Hedef:</b> majör cerrahi için %80–100. ${K8(1007)}</li>
    <li><b>Doz:</b> %100 hedefi için 70 × 0,5 × (100 − 0) = 3500 ünite (50 ünite/kg). ${K8('1007–1008')}</li>
    <li><b>Sürdürme:</b> yarı ömür 6–10 saattir; yaklaşık 1,5 ünite/kg/saat, yani 105 ünite/saat. ${K8(1097)} Hızı ölçülen aktivite belirler. ${K8(1097)}</li>
    <li><b>Ameliyat sonrası:</b> yara iyileşene kadar hedef %50. ${K8(1007)} Replasman ölçülen aktiviteye göre yaklaşık 6–10 gün sürer. ${K8(1097)} Kas içi enjeksiyon yapılmaz. ${K8(1008)}</li>
    <li><b>Düzey yükselmiyorsa:</b> inhibitör düşünün (Miller’da yaklaşık %10, çoğunlukla IgG). ${K8(1097)} Taze donmuş plazmayla inkübasyonda aktivite artmaz. ${K8(1097)} Tedaviyi hematologla planlayın. ${K8(1007)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Yatay eksene saat, dikey eksene faktör VIII aktivitesini koyun. Yükleme dozundan sonra 6–10 saatte yarıya inen eğriyi, %80–100 ve %50 hedef çizgilerini ve infüzyonun düşüşü yavaşlatmasını gösterin. ${K8('1007, 1097')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Hasta tip 2B vWD olsaydı DDAVP verir miydiniz? ${K8(1008)} (2) Uzamış aPTT’de karıştırma testi neyi ayırır? ${K8(1007)} (3) Ameliyat sonrası 7. günde heparin alan hastada trombosit düşerse HIT olasılığını nasıl değerlendirirsiniz? ${K8('1008, 1097')} (4) Soğuk antikorlu hemolitik anemide ameliyathaneyi nasıl hazırlarsınız? ${K8(1095)} (5) Siklofosfamid almış hastada nöromüsküler blok neden uzayabilir? ${K8(1098)}</div>
</section>

<section class="wrap blk ders-sec" id="kl33b-ozet">
  <h2>Özet</h2>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Bozukluk</th><th scope="col">Ayırt ettiren bulgu</th></tr></thead>
    <tbody>
      <tr><th scope="row">OİHA</th><td>Soğukta kümelenme veya sıcak tipte IgG ve güç çapraz karşılaştırma. ${K8(1095)}</td></tr>
      <tr><th scope="row">ITP</th><td>Otoantikor aracılı trombosit yıkımı. ${K8(1008)}</td></tr>
      <tr><th scope="row">İmmün TTP</th><td>ADAMTS13’e karşı antikor ve trombotik mikroanjiyopati. ${K8(1095)}</td></tr>
      <tr><th scope="row">İmmün HIT</th><td>Heparin–PF4 kompleksine karşı antikor. ${K8(1008)}</td></tr>
      <tr><th scope="row">Hemofili A/B</th><td>FVIII veya FIX eksikliği. ${K8(1007)}</td></tr>
      <tr><th scope="row">vWD</th><td>vWF miktarında ya da işlevinde bozukluk. ${K8(1008)}</td></tr>
    </tbody></table></div>
  <ul class="ozet">
    <li>Soğuk antikorda eritrosit ve sıvılar ısıtılır, hasta 37 °C’de tutulur; sıcak antikorda uyumlu kan ameliyattan önce planlanır. ${K8(1095)}</li>
    <li>Beklenmedik trombositopenide EDTA’sız tüple tekrar; ITP’de steroid, splenektomi, immünoglobulin; TTP’de plazma değişimi. ${K8('1008, 1095')}</li>
    <li>İmmün HIT ilk karşılaşmada genellikle 5–10 günde, duyarlanmış hastada saatler içinde gelişebilir; klinik şüphe yüksekse tedaviye test sonucu beklenmeden başlanabilir. ${K8('1008, 1097')}</li>
    <li>Uzamış aPTT’de sıra: tekrar, heparin araştırması, karıştırma. ${K8(1007)} Düzelme faktör eksikliğini, düzelmeme inhibitörü düşündürür. ${K8(1007)}</li>
    <li>Majör cerrahide hedef hemofili A’da %80–100, B’de %60–80’dir. ${K8('1007–1008')} FVIII dozunda 0,5 çarpanı vardır, FIX’te yoktur. ${K8('1007–1008')}</li>
    <li>DDAVP 0,3 µg/kg tip 1’de ilk seçenek, tip 2B’de kontrendike, tip 3’te genellikle etkisizdir. ${K8(1008)}</li>
    <li>Kanser hastasında ilacı organa çevirin: doksorubisin kalp, metotreksat akciğer ve ilik, vinkristin ve sisplatin sinir, siklofosfamid hemorajik sistit ve uzamış nöromüsküler blok. ${K8(1098)}</li>
    <li>Miller’ın listesinde ışına en duyarlı organ akciğerdir (1500 rad), en dayanıklısı kemiktir (7500 rad). ${K8(1098)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="33b"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/33a">← Porfiriler, primer immün yetmezlikler, mastositoz, kistik fibroz ve bağ dokusu hastalıkları</a>
    <a href="#/dersler/klinik/33c">Sonraki: Gebelikte nadir komorbiditeler, koagülopatiler, kalp hastalığı ve peripartum kardiyomiyopati (PPKMP) →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl33b-1'] = soru(1,
    'Hemolitik anemiler ve trombosit bozuklukları hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C1 B31–B32 · Hemoliz ve trombosit', [
      { t: 'Sıcak antikorlu otoimmün hemolitik anemide temel önlem, eritrosit kümelenmesini engellemek için hastayı 37 °C’de tutmaktır.', d: false, n: 'Yanlış. Isıyla önlenen kümelenme soğuk antikor tipinin özelliğidir; sıcak tipte IgG aracılık eder ve asıl güçlük çapraz karşılaştırmadır [[K8 C1 s. 1095]].' },
      { t: 'İmmün trombotik trombositopenik purpurada antikorlar ADAMTS13’ü hedefler.', d: true, n: 'Doğru. Nadir, immün aracılı bir trombotik mikroanjiyopatidir; plazma değişimi, kortikosteroid ve rituksimab sağkalımı iyileştirmiştir [[K8 C1 s. 1095]].' },
      { t: 'İmmün trombositopenide hastalar, aynı trombosit sayısında beklenenden daha çok kanar.', d: false, n: 'Yanlış. Muhtemelen genç trombositler baskın olduğundan çok düşük sayılarda bile beklenenden az kanama olur [[K8 C1 s. 1008]].' },
      { t: 'Önceden duyarlanmış bir hastada heparine bağlı trombositopeni, heparin yeniden verildikten sonra saatler içinde gelişebilir.', d: true, n: 'Doğru. İlk maruziyette genellikle 5–10 gün geçer, yeniden maruziyette saatler yetebilir [[K8 C1 s. 1008]] [[K8 C1 s. 1097]].' },
      { t: 'EDTA’lı tüpte trombositlerin kümelenmesi yalancı trombositopeniye yol açabilir.', d: true, n: 'Doğru. Bu nedenle beklenmedik düşük sayıda test tekrarlanır, yaymaya bakılır ve EDTA içermeyen tüp kullanılır [[K8 C1 s. 1008]].' }
    ]);

  VERI.sorular['kl33b-2'] = soru(2,
    'Kalıtsal kanama bozukluklarının perioperatif yönetimi hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C1 B31–B32 · Hemofili ve vWD', [
      { t: 'Desmopressin tip 2B von Willebrand hastalığında kontrendikedir.', d: true, n: 'Doğru. Anormal vWF salınımını artırıp trombositopeni yapabilir; vWF içeren faktör VIII konsantresi kriyopresipitata tercih edilir [[K8 C1 s. 1008]].' },
      { t: 'Hemofili B’de FIX aktivitesini 60 yüzde puan artırmak için gereken doz 30 ünite/kg’dır.', d: false, n: 'Yanlış. FIX dozu kg × istenen artıştır, yani 60 ünite/kg; 0,5 çarpanı yalnız FVIII formülündedir [[K8 C1 s. 1007–1008]].' },
      { t: 'Hemofili A’da INR tipik olarak uzar, aPTT normal kalır.', d: false, n: 'Yanlış. aPTT uzar; INR ve trombosit sayısı normaldir [[K8 C1 s. 1007]].' },
      { t: 'Uzamış aPTT’nin normal plazmayla karıştırma sonrası düzelmesi faktör eksikliğini düşündürür.', d: true, n: 'Doğru. Faktör eksikliğinde aPTT düzelir, inhibitör varlığında düzelmez [[K8 C1 s. 1007]].' },
      { t: 'Hemofilide gelişen inhibitör antikorları plazmaferezle etkin biçimde uzaklaştırılır.', d: false, n: 'Yanlış. Çoğunlukla IgG’dir ve plazmaferezle zayıf uzaklaştırılır, immünosupresyona yanıt değişkendir [[K8 C1 s. 1097]].' }
    ]);

  VERI.sorular['kl33b-3'] = soru(3,
    'Kanser tedavisinin toksisitesi ve kalp cerrahisinde DDAVP kullanımı hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C1 B32 · Onkolojik hastalık ve DDAVP', [
      { t: 'Siklofosfamid nöromüsküler bloğu uzatabilir.', d: true, n: 'Doğru. Alkilleyici ajanlar antikolinesteraz gibi davranabilir [[K8 C1 s. 1098]].' },
      { t: 'Vinkristin periferik nöropatiye ve uygunsuz ADH sendromuna yol açabilir.', d: true, n: 'Doğru. Vinblastinin belirgin etkisi ise miyelotoksisitedir [[K8 C1 s. 1098]].' },
      { t: 'Miller’ın verdiği radyasyon eşiklerine göre böbreğin hasar eşiği omuriliğinkinden yüksektir.', d: false, n: 'Yanlış. Miller böbrek için 2400 rad, omurilik için 4000 rad verir [[K8 C1 s. 1098]].' },
      { t: 'Metotreksat pulmoner interstisyel infiltratlara neden olabilir.', d: true, n: 'Doğru. İlik baskılanması, ülseratif stomatit, Gİ toksisite ve bazen ciddi karaciğer bozukluğu da yapar [[K8 C1 s. 1098]].' },
      { t: 'Kardiyopulmoner baypas uygulanan seçilmemiş hastalarda rutin desmopressin önerilmez.', d: true, n: 'Doğru. Meta-analizde transfüzyona maruziyet klinik olarak anlamlı azalmamıştır; yarar seçilmiş alt gruplarda olabilir [[K8 C1 s. 1098]].' }
    ]);
})();
