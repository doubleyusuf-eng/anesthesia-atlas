VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl37d_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (basliklar, satirlar) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${basliklar.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map((s) => `<tr>${s.map((h, i) => (i ? `<td>${h}</td>` : `<th scope="row">${h}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['sol', 'Sol ventrikül'],
    ['sag', 'Sağ ventrikül'],
    ['kriz', 'PAH ve kriz'],
    ['vent', 'Ventilatörle PVR'],
    ['ilac', 'Pulmoner vazodilatör'],
    ['heparin', 'Heparin ve protamin'],
    ['hemostaz', 'Kanama ve tromboz'],
    ['ybu', 'YBÜ ve analjezi'],
    ['noro', 'Nöromorbidite'],
    ['destek', 'ECMO ve VAD'],
    ['nakil', 'Kalp nakli'],
    ['izlem', 'Nakilden sonra'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/37d'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 37 · Ders 37d · Miller ek',
    baslik: 'Pediatrik KPB’den ayırma (PAH krizi), hemostaz, nöromorbidite, mekanik destek ve kalp nakli',
    lede: `Çocuk pompadan ayrılamıyorsa üç soru sorulur: Sol ventrikül mü kasılmıyor, sağ ventrikül mü genişliyor, pulmoner damar direnci mi artıyor? Yanıt, inotropu, ventilatör ayarını ve gerekirse mekanik desteği belirler. ${K8('927–930')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl37d-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl37d-sol">
  <h2>Sol ventrikül kasılmıyorsa: önce koşullar, sonra inotrop</h2>
  <p class="intro">Onarımdan sonra sol ventrikül dört nedenle zayıflayabilir: cerrahi iskemi, ameliyat öncesi miyokardın durumu, derin hipotermik sirkülatuvar arrestin (DHSA) kompliyansa etkisi ve onarımın değiştirdiği yüklenme koşulları. ${K8(927)} Pompa dönemi <a href="#/dersler/klinik/37c">37c</a>’de, erişkinde ayırma <a href="#/dersler/klinik/04d">04d</a>’dedir.</p>
  <p><b>Tedavi bileşenleri.</b> Ön yükü en uygun düzeye getirin, kalp hızını ve koroner perfüzyon basıncını yükseltin, iyonize kalsiyumu düzeltin, inotrop ekleyin. ${K8(927)} Yenidoğanda debi hıza bağlıdır, miyokard az esner, kalsiyuma ve katekolaminlere yanıtı zayıftır. İnotrop gereksinimini bunlar belirler. ${K8(927)}</p>
  ${sekil('inotrop', 'Debi artışında hız mı, atım hacmi mi öne çıkar?', `Çubuklar baskın etkiyi şematik gösterir. Gri çubuk için yön belirtilmemiştir. Doz aralıkları kitaptandır. ${K8('927–928')}`)}
  ${tablo(['İlaç', 'Doz', 'Çocukta bilinmesi gereken'], [
    ['Epinefrin', `Başlangıç 0,03–0,05 µg/kg/dk ${K8(927)}; belirgin sol ventrikül disfonksiyonunda 0,02–0,2 µg/kg/dk ${K8(928)}`, `Sol atriyum basıncı yüksek olduğu hâlde hipotansif kalan ya da ekoda kasılması azalmış veya bölgesel iskemisi olan hastada yararlıdır. ${K8(928)}`],
    ['Dopamin', `3–10 µg/kg/dk ${K8(927)}`, `Küçük çocukta debiyi daha çok hızla, genç erişkinde atım hacmiyle artırır. Yine de infant ve yenidoğan epinefrin ve dopamine kan basıncı, debi ve perfüzyon artışıyla yanıt verir. ${K8(927)}`],
    ['Milrinon', `Yenidoğan: KPB’de 25–100 µg/kg yükleme, ilk dozdan sonraki 90 dakika içinde 0,2 µg/kg/dk infüzyon. Daha büyük infant ve çocuk: 0,5–1 µg/kg/dk ${K8(928)}`, `Sistemik ve pulmoner vasküler direnç (SVR ve PVR) düşer, kardiyak indeks başlıca atım hacmiyle artar. Dağılım hacmi ve klirens erişkinden büyüktür; yükleme 100 µg/kg’a çıkabilir. ${K8(928)}`],
    ['Dobutamin', 'Kitap doz vermez', `Daha zayıf inotroptur; debiyi esas olarak hızla artırır. Yenidoğanda kronotrop etkisinin dopaminden zayıf olduğu bildirilse de önemli taşiaritmi yapabilir. ${K8(928)}`]
  ])}
  <p>Kitap dobutaminin hıza dayanan etkisini yenidoğandaki α-reseptör azlığı ve dolaşımdaki yüksek katekolamin düzeyiyle uyumlu bulur; aritmiyi izoproterenole yapısal benzerliğiyle açıklayabileceğini söyler. ${K8(928)} PDE-3 inhibitörlerinin farmakolojisi: <a href="#/dersler/farmakoloji/13c">13c</a>.</p>
  <div class="note"><b>Kalsiyum.</b> Sitrat ve albüminden zengin ürünlerin (tam kan, taze donmuş plazma [TDP], trombosit ve kriyopresipitat) yüksek hacimde verilmesi iyonize kalsiyumu düşürebilir. ${K8('927–928')} Reperfüzyon hasarı kaygısına karşın kitaba göre KPB’den hemen sonra rutin replasman, özellikle sol ventrikül işlevi azalmışsa yararlıdır. ${K8('927–928')} Yavaş sinüs ya da kavşak ritminde dikkatli verin: AV iletim belirgin yavaşlayabilir. ${K8(928)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37d-sag">
  <h2>Sağ ventrikül: doldurun ama germeyin</h2>
  <p class="intro">KPB sonrası primer sağ ventrikül disfonksiyonu çocukta yaygındır. Amaç, sağ ventrikülü genişletmeden PVR’yi düşürmek ve koroner perfüzyonu korumaktır. ${K8(928)}</p>
  <p>Örnek Fallot tetralojisi (TOF) onarımıdır: önceden var olan hipertrofi, ventrikülotomi ve transannüler yama bir araya gelir. Akut pulmoner yetersizlik ve aşırı hacim yükü sağ ventrikülü yorar. ${K8(928)}</p>
  ${sekil('rv', 'Ön yük, atriyal açıklık ve sternum sağ ventrikülü nasıl etkiler?', `Santral venöz basınç (SVB) için 12–14 mm Hg bir referans aralığıdır. Şemadaki tepe bir tedavi hedefi değildir. ${K8(928)}`)}
  <ul>
    <li><b>Ön yük:</b> Normal ya da hafif yüksek tutun. Aşırı hacim diyastolik disfonksiyon, triküspit yetersizliği ve ileri akımda azalma yapar. Yenidoğan ve bebek, genellikle 12–14 mm Hg’nin çok üzerindeki SVB’yi kötü tolere eder. ${K8(928)}</li>
    <li><b>İnotrop:</b> Düşük doz epinefrin (0,01–0,03 µg/kg/dk) damarları daraltmadan inotropi sağlayabilir. ${K8(928)}</li>
    <li><b>Ventilasyon:</b> Sağ ventriküle yardım edecek ve PVR’yi en aza indirecek biçimde ayarlayın. ${K8(928)}</li>
    <li><b>Sternumu açık bırakmak:</b> Ağır disfonksiyonda göğüs duvarının ve ventilatörün yarattığı engeli kaldırır, diyastol sonu hacme yer açar. ${K8(928)}</li>
    <li><b>Atriyal sağdan sola şant:</b> Tipik olarak TOF ve trunkus arteriozus onarılan yenidoğanda açık bırakılır. Satürasyon biraz düşer; buna karşılık debi, doku oksijen sunumu ve koroner perfüzyon korunur. Ventrikül toparlandıkça sağ atriyum basıncı ve şant azalır, satürasyon yükselir. ${K8(928)}</li>
  </ul>
  <h3>Sağ koroner akım sistolde de sürer</h3>
  <p>Normal sağ ventrikülün boşluk basıncı düşüktür. Bu yüzden koroner doluşun üçte ikisi sistolde gerçekleşir. ${K8(928)} Sistolik arter basıncını normal ya da hafif yüksek tutmak bu akımı en üste çıkarır ve kasılmayı artırır; vazopressin infüzyonu avantajlı olabilir. ${K8(928)}</p>
  ${sekil('koroner', 'Sağ ventrikül basıncı yükselince koroner akıma ne olur?', `Şematik basınç eğrileri; yalnız “üçte iki” payı kitaptandır. ${K8(928)}`)}
  <p>İnotrop gereksinimi erken dönemden sonra da sürüyorsa başka bir yapısal ya da işlevsel bozukluğu ısrarla arayın. ${K8(928)} Sistemik debi tehlikedeyse mekanik destek düşünülür. ${K8(928)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37d-kriz">
  <h2>Pulmoner hipertansif kriz: kendini besleyen döngü</h2>
  <p class="intro">PVR aniden yükselince sağ ventrikülün ardyükü artar, sol ventrikül dolamaz, debi düşer. Hipotansiyon koroner iskemiyi ekler ve döngü hızlanır. ${K8(929)}</p>
  <p><b>Pulmoner arteriyel hipertansiyon (PAH), kitabın eski tanımıyla</b> ortalama pulmoner arter basıncının istirahatte 25 mm Hg’den ya da egzersizde 30 mm Hg’den yüksek olmasıdır. ${K8(929)}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitaptaki 25/30 mm Hg yerine 2022 ESC/ERS kılavuzunda pulmoner hipertansiyon için istirahatte ortalama pulmoner arter basıncı > 20 mm Hg ölçütü kullanılır. Bu değer tek başına PAH tanısı koydurmaz.</div>
  ${sekil('kriz', 'Krizin başlangıcından tedavisine', `Tedavilerin sırası öğretim içindir; kitap bunları sıra belirtmeden sayar. Basınçlar şematiktir. ${K8('929–930')}`)}
  <div class="cols">
    <div class="card">
      <h3>Tetikleyiciler</h3>
      <p>Primer pulmoner hipertansiyonda PVR’nin sürekli artması sağ kalp yetmezliğine ve ölüme yol açabilir. ${K8(929)} Krizi hipoksi, hiperkarbi, asidoz, hipotermi, ağrı ve hava yolu manipülasyonu tetikleyebilir. ${K8(929)}</p>
      <h3>Ağır hastalık işaretleri</h3>
      <p>İstirahatte dispne, düşük debi, metabolik asidoz, hipoksemi, sağ kalp yetmezliği; göğüs ağrısı, senkop ve baş dönmesi öyküsü. ${K8(929)}</p>
      <h3>Kimde risk yüksek?</h3>
      <p>PAH, kateterizasyon ve kalp dışı cerrahide kriz, arrest ve ölümün önemli bir öngördürücüsüdür. Suprasistemik pulmoner basınç majör komplikasyonu öngördürür. Yaş, neden, anestezi türü ve hava yolu yönetimi komplikasyonla ilişkili bulunmamıştır. ${K8(929)}</p>
    </div>
    <div class="card">
      <h3>PAH’lı çocukta anestezi</h3>
      <ul>
        <li>Pulmoner vazodilatör ve inotropları perioperatif dönemde kesmeyin. ${K8(929)}</li>
        <li>Değerlendirmede kapsamlı ekokardiyografi, gerektiğinde tromboemboli için BT anjiyografi bulunur. ${K8(929)}</li>
        <li>Premedikasyondan sonra hipoventilasyon ve hipoksi açısından izleyin, pulsoksimetre kullanın. ${K8(929)}</li>
        <li>Dikkatle titre edilen İV ketamin en güvenli indüksiyon olabilir. Damar yolu yoksa %100 O₂ ve olabildiğince düşük end-tidal sevofluranla başlayıp hızla damar yolu açın. ${K8(929)}</li>
        <li>Kan kaybı, instabilite ya da solunum değişikliği beklenen girişimde invaziv arter basıncı zorunludur. ${K8(929)}</li>
        <li>Sistemik hipotansiyondan kaçının, asidozu hemen tedavi edin. Övolemik hipotansiyonda inotrop, gerekirse α₁-agonist verin. ${K8(929)}</li>
      </ul>
    </div>
  </div>
  <h3>Krizde ve ameliyat sonrası pulmoner hipertansiyonda Miller’ın hedefleri</h3>
  <ul>
    <li>Sedasyon ${K8(930)}; reaktif PAH’ta opioidin krizi önlediği gösterilmiştir. ${K8(933)}</li>
    <li>Orta derecede hiperventilasyon: PCO₂ 30–35 mm Hg. ${K8(930)}</li>
    <li>Orta derecede alkaloz: pH &gt; 7,5. ${K8(930)}</li>
    <li>İnspire edilen O₂’yi artırma ve fonksiyonel rezidüel kapasiteyi (FRC) en üste çıkaran PEEP. ${K8(930)}</li>
    <li>Pulmoner vazodilatör olarak inhale nitrik oksit (iNO). ${K8(930)} Milrinon da PVR’yi azaltıp kasılmayı artırır, ancak sistemik direnci de düşürür. ${K8(929)}</li>
    <li>Debiyi korumak için kalp içi sağdan sola şantı sürdürme ya da oluşturma. ${K8(930)}</li>
  </ul>
  <p><b>Düzeltilebilir nedeni de arayın.</b> KPB’nin endotel hasarı hipertansiyona zemin hazırlar. Pulmoner akımı tıkayan ya da soldan sağa şant bırakan anatomik sorun cerrahiyle ele alınır. Mitral kapak hastalığı, sol ventrikül disfonksiyonu, pulmoner venöz obstrüksiyon, dal stenozu ve damar yatağının cerrahi kaybı da sağ ventrikül basıncını ve yükünü artırabilir. ${K8(930)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37d-vent">
  <h2>Ventilasyon PVR’yi nasıl etkiler?</h2>
  <p class="intro">Yenidoğan ve küçük bebekte akciğer damar direncini PaCO₂, pH, PaO₂, alveolar oksijen ve ventilasyon mekaniğiyle değiştirirsiniz. ${K8(929)}</p>
  ${sekil('pvr', 'PEEP’i değiştirin: çok az da çok fazla da direnci yükseltir', `Eğri şematiktir; 3–5 mm Hg aralığı kitaptandır. ${K8(929)}`)}
  <ul>
    <li><b>CO₂ ve pH:</b> Kitapta aktarılan fizyolojik gözlemde PAH’lı bebekte PaCO₂’yi 20 mm Hg’ye indirip pH’yi 7,6’ya çıkarmak PVR’yi tutarlı biçimde düşürür. PaCO₂ 40 mm Hg’de tutulurken bikarbonatla pH’yi 7,5–7,6’ya getirmek benzer yarar sağlar. ${K8(929)} Krizde kitabın klinik hedefi daha ılımlıdır: PCO₂ 30–35 mm Hg. ${K8(930)}</li>
    <li><b>Oksijen:</b> FiO₂ ve PaO₂ artışı PVR’yi azaltır. Kalp içi şant varken FiO₂, PaO₂’yi çok az değiştirir; kitap vazodilatasyonu yine de PaO₂’ye bağlar. ${K8(929)}</li>
    <li><b>Akciğer hacmi:</b> Bebekte kapanma hacmi FRC’nin üzerindedir. Olağan solukta bile hava yolları kapanır, hipoksik vazokonstriksiyon PVR’yi yükseltir. Dikkatli şişirme bunu tersine çevirir. ${K8(929)}</li>
    <li><b>PEEP:</b> Kitapta basınç birimi mm Hg’dir. ${K8(929)} Düşük PEEP (3–5 mm Hg) kapiller ve prekapiller damarların daralmasını önler. Daha yüksek PEEP ya da ortalama hava yolu basıncı kapiller ağı gerip sıkıştırır; PVR artar, pulmoner akım azalır. ${K8(929)}</li>
  </ul>
  <h3>Hızı düşürün, ekspiryuma zaman tanıyın</h3>
  <p>Pulmoner akım başlıca ekspiryumda gerçekleşir. Kitap göğsü belirgin kaldıran, görece büyük tidal hacmi düşük hızla verir: yenidoğan ve infantta 15–25/dk. ${K8(929)}</p>
  ${sekil('solunum', 'Her pozitif basınçlı soluk sol kalbi doldurabilir', `Şematik izler; 15–25/dk kitaptandır. ${K8(929)}`)}
  <p>İnspirasyonda intratorasik basınç artar ve akciğerden sol atriyuma doğru basınç farkı doğar. Debi yükselir, arter trasesinde inspirasyonla bir artış görülür. Bu, PAH ya da sağ ventrikül disfonksiyonunda belirginleşir ve resüsitasyondaki torasik pompaya benzer. Bedeli, artan ortalama hava yolu basıncının sağ ventrikül ardyükünü yükseltebilmesidir. ${K8(929)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37d-ilac">
  <h2>Pulmoner vazodilatör: etki akciğerde kalıyor mu?</h2>
  <p class="intro">İdeal ilaç pulmoner damarı gevşetir ama sistemik dolaşıma ulaşmadan etkisini yitirir. İnhale NO buna en çok yaklaşandır: hemoglobin onu hızla inaktive eder. ${K8(930)}</p>
  ${sekil('no', 'Vazodilatörü seçin, etkisinin nerede bittiğini izleyin', `Damar çapları şematiktir, ilaçların güçlerini karşılaştırmaz. ${K8('929–930')}`)}
  <div class="cols">
    <div class="card">
      <h3>İnhale NO: ne zaman, ne kadar?</h3>
      <ul>
        <li>Damar düz kasına doğrudan etki eder; KPB sonrası endotel hasarında da çalışır. Solunduğunda sistemik vazodilatasyon yapmaz. ${K8(930)}</li>
        <li>Etkili göründüğü çocuklar: açık kalp cerrahisi sonrası PVR’si akut yükselenler ve total anormal pulmoner venöz dönüş ya da konjenital mitral stenozla birlikte ameliyat öncesi hipertansiyonu olanlar. ${K8(930)}</li>
        <li>Kitabın kurumunda standart doz 20 ppm’dir. Bazı merkezler Fontan’dan sonra santral venöz basınç ile sol atriyum basıncı arasındaki fark 10 mm Hg’yi aşınca 1–5 ppm kullanır. ${K8(930)}</li>
        <li>Yanıt, reaktif vazokonstriksiyonu tıkayıcı damar hastalığından ayırmaya yardım eder. Bu ayrım “yalnız kalp mi, kalp–akciğer mi nakledilmeli?” sorusunu etkiler. ${K8(930)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Kesme kuralı</h3>
      <p><b>NO’yu birden kapatmayın.</b> Ani kesilme rebound pulmoner hipertansiyonu ve krizi tetikleyebilir. ${K8(930)}</p>
      <h3>Sildenafil ve bosentan</h3>
      <p>Sildenafil PDE-5’i seçici baskılar, görece seçici pulmoner vazodilatasyon yapar ve NO ile sinerjiktir. Bosentan ikili endotelin reseptör blokörüdür; ilk raporlarda semptomu, egzersiz toleransını ve hemodinamiyi iyileştirir. Kitabın belirttiği yan etki karaciğer enzimlerinde doza bağlı artıştır. ${K8(930)} Ayrıntı: <a href="#/dersler/farmakoloji/16b">16b</a>.</p>
    </div>
  </div>
  ${tablo(['Öteki seçenekler', 'Etki', 'Sınırı'], [
    ['Amrinon, milrinon', `PVR ve SVR azalır, kasılma artar ${K8(929)}`, `Etki pulmoner yatakla sınırlı değildir ${K8(929)}`],
    ['İzoproterenol', `Hafif pulmoner vazodilatasyon; erişkinde kalp nakli sonrası PVR azalır ${K8('929–930')}`, `Bebek ve küçük çocukta PVR verisi çok azdır. Gelişmemiş hayvanda taşikardi ve O₂ tüketimi artışı göreceli iskemi yapabilir ${K8(930)}`],
    ['PGE₁, prostasiklin', `Pulmoner vazodilatasyon. Sürekli İV prostasiklin hemodinamiyi, egzersiz toleransını ve sağkalımı iyileştirir ${K8(930)}`, `Sistemik hipotansiyon kullanımı ciddi biçimde sınırlar ${K8(930)}`],
    ['İnhale iloprost, İV epoprostenol', `Erişkin merkezlerinde kullanılmıştır ${K8(930)}`, `Kitabın yayımlandığı dönemde pediatride rutin değildi ${K8(930)}`],
    ['Adenozin, ATP', `Sağ kalbe infüzyonla saniyeler süren güçlü gevşeme ${K8(930)}`, `Kitapta geleceğe dönük seçenek olarak geçer ${K8(930)}`]
  ])}
  <p>Kitap primer pulmoner hipertansiyonda tek cerrahi seçenek olarak akciğer naklini gösterir. Bildirilen beş yıllık sağkalım %50’nin altındadır. En sık ölüm nedeni obliteratif bronşiyolittir. Listeye almadan önce hasta kateterizasyonda O₂ ve NO ile geri dönüş açısından sınanır. ${K8(930)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37d-heparin">
  <h2>Heparin ve protamin: bebekte ACT yanıltabilir</h2>
  <p class="intro">Yenidoğan, infant ve küçük çocukta aktive pıhtılaşma zamanı (ACT) plazma heparin düzeyiyle ilişkili değildir. Çok yüksek ACT’ye karşın trombin üretimi sürebilir. ${K8(931)} Heparin ve ACT’nin temeli <a href="#/dersler/klinik/04c">04c</a>’dedir.</p>
  ${sekil('heparin', 'Heparin var, ortağı azsa ne olur?', `Molekül sayıları ve göstergeler şematiktir. %50, ACT hedefi ve protamin dozu kitaptandır. ${K8(931)}`)}
  ${tablo(['Basamak', 'Uygulama'], [
    ['Heparin', `Ampirik 400 ünite/kg; KPB başlamadan ACT &gt; 480 sn ${K8(931)}`],
    ['Prime', `Heparin düzeyini ölçen sistem yoksa 1–3 ünite/mL ampirik heparin ${K8(931)}`],
    ['Protamin', `Genellikle 2–4 mg/kg. Hesapta uygulanan toplam heparin veya yalnız hastaya verilen doz esas alınabilir. İkinci yöntemde pompaya eklenen heparin dışlanır ${K8(931)}`],
    ['Protaminden sonra ACT hâlâ uzunsa', `Trombosit işlev bozukluğu, hipofibrinojenemi ve öteki pıhtılaşma sorunlarını değerlendirin. Aşırı protamin de kanamaya katkıda bulunabilir ${K8(931)}`]
  ])}
  <ul>
    <li><b>ACT neden güvenilmez?</b> Doğru sonuç normotermi, normal trombosit sayısı ve işlevi, normal antitrombin III ve öteki pıhtılaşma proteinlerini gerektirir. Bu koşullar çocuk kalp cerrahisinde sık bozulur. ${K8(931)}</li>
    <li><b>Antitrombin III:</b> Yenidoğanda düşüktür, KKH’de işlevsel düzey yaklaşık %50’dir. Düşük heparin duyarlılığının bir nedenidir; replasmanı büyük klinik çalışmalarla incelenmemiştir. α₂-makroglobulin gibi öteki kofaktörlerin rolü de yeterince anlaşılmamıştır. ${K8(931)}</li>
    <li><b>Kan heparin düzeyi:</b> Yatak başında protamin titrasyonuyla ölçülür. Çocuklarda bu yöntemle doz ayarının trombin oluşumunu daha iyi baskıladığı, transfüzyon sayısını, ventilasyon ve yoğun bakım ünitesi (YBÜ) süresini azalttığı bildirilmiştir. Bu sistemler prime heparinini devrenin özelliklerine göre hesaplar, protamini de dolaşımdaki heparine göre ayarlar. Erişkin sonuçları hayal kırıklığı yaratmıştır. ${K8(931)}</li>
    <li><b>Küçük çocuk neden daha çok protamin ister?</b> Organ immatüritesi ve hipotermik arrest karaciğerin heparin klirensini geciktirir; dolaşımda daha çok heparin kalır. ${K8(931)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37d-hemostaz">
  <h2>Pompadan sonra kanama: sonucu değil, hastayı tedavi edin</h2>
  <p class="intro">Pıhtılaşma testleri kanayan ve kanamayan birçok çocukta benzer biçimde bozulur. Kanama yokken laboratuvar değerini düzeltmek için rutin kan ürünü vermek endike değildir. ${K8('931–932')}</p>
  ${sekil('pihti', '25 çocukta pıhtılaşma profili: KPB öncesinden YBÜ’ye', `Şekil 78.13’ten yaklaşık değerler. Mor kareli seri için çevirideki “aktive edilmiş kanama zamanı” bağlama göre ACT olarak yorumlandı. Evre I: KPB öncesi; II: KPB sonrası, protamin öncesi; III: protamin sonrası; IV: ameliyathaneden ayrılmadan hemen önce; V: YBÜ’de 3. saat. ${K8(931)}`)}
  <h3>Çocuk neden daha çok kanar?</h3>
  <ul>
    <li><b>Devre:</b> Endotelsiz devre vücut yüzeyine göre büyüktür. İnflamatuar yanıt yaş küçüldükçe artar; kompleman, trombosit ve fibrinolitik sistem birlikte etkinleşir. ${K8(930)}</li>
    <li><b>Ameliyat:</b> Rekonstrüksiyon ve dikiş hattı daha geniştir, sık kullanılan DHSA hemostazı daha da bozabilir. ${K8('930–931')}</li>
    <li><b>İmmatürite ve dilüsyon:</b> KPB’nin başlaması trombositleri, II, V, VII, VIII, IX ve X numaralı faktörleri, antitrombin III’ü (AT III) ve fibrinojeni düşürür. Buna karşın ameliyattan önce işlevsel kanama eğilimi genellikle yoktur. ${K8(931)}</li>
    <li><b>Siyanotik KKH:</b> Trombositopeni, az sayıda von Willebrand multimeri, faktör eksikliği ve zayıf fibrinojen işlevi bir aradadır. ${K8(931)}</li>
  </ul>
  <p><b>KPB sonrası kanama riski:</b> düşük ağırlık, pompada düşük sıcaklık, resternotomi, ameliyat öncesi konjestif kalp yetmezliği, siyanotik KKH. ${K8(932)}</p>
  ${sekil('kanama', 'Kanayan çocukta karar yolu', `Adımlar kitabın metninden birleştirilmiştir; PCC basamağı yazarların kurumuna özgüdür. ${K8('931–932')}`)}
  <p>Süren kanamanın en sık nedeni trombosit disfonksiyonudur; ampirik trombosit verilebilir. Çoğu hastada titiz cerrahi, uygun protamin, yeterli sıcaklık ve trombosit yeterlidir. ${K8('931–932')}</p>
  ${tablo(['Araç', 'Çocuktaki yeri'], [
    ['Aminokaproik asit, traneksamik asit', `Kanamayı ve transfüzyonu azaltır. Klirens düşük olduğundan yenidoğanda yükleme ve infüzyon dozu daha küçüktür; şemalar değişkendir ${K8(932)} (<a href="#/dersler/farmakoloji/24d">24d</a>)`],
    ['Aprotinin', `22.258 hastalık gözlemsel çalışmada cerrahi gerektiren kanama ve mortalitede lizin analoglarıyla benzerdir. Yaşamı tehdit eden anafilaksi kaygısıyla ABD pazarından kaldırılmıştır ${K8(932)}`],
    ['Desmopressin', `Trombosit işlevi için denenmiştir, başarısı değişkendir ${K8(932)}`],
    ['TEG, ROTEM', `Tek merkezli çalışmalarda transfüzyonu ve YBÜ süresini azaltır. Yaşa uygun referans kullanılır; eşikler büyük prospektif çalışmalarla doğrulanmamıştır ${K8(932)}`],
    ['Fibrinojen konsantresi', `Fibrinojen yerine koyar, kriyopresipitatın yerini alabilir ${K8(932)}`],
    ['Protrombin kompleks konsantresi (PCC)', `Plazmadan elde edilir. K vitaminine bağımlı II, VII, IX ve X faktörlerinden üçünü veya dördünü içerir. Her iki form da laboratuvar çalışmalarında trombin oluşumunu artırmıştır. Pediatrik güvenlik ve etkinlik netleşmemiştir; kanıt çoğunlukla vaka ve küçük serilerdir ${K8(932)}`],
    ['rFVIIa', `Trombosit, fibrinojen ve faktörler yerine konduktan sonra kurtarma ajanı olabilir ${K8(932)}`]
  ])}
  <p>Faktör konsantreleri hacim avantajı sağlar. Küçük çocuk gereken TDP ya da kriyopresipitat hacmini kaldıramayabilir. Kullanım giderek artar ama etiket dışıdır. ${K8(932)} Konsantreler ve masif kanama: <a href="#/dersler/klinik/34b">34b</a>.</p>
  <h3>Ne zaman kan, ne zaman sıvı?</h3>
  <ul>
    <li>Transfüzyonu doku oksijenasyonu bozulduğunda ya da klinik olarak önemli kanamayla birlikte belgelenmiş koagülopatide yapın. Her bozukluğu ayrı ürünle düzeltmek kalan faktörleri seyreltir ve donör sayısını artırır. ${K8(932)}</li>
    <li>KPB’de dilüsyon sonrası hematokriti en az %20’de tutmak için eritrosit verin; siyanotik çocuk daha yükseğine gereksinim duyar. Hedefi cerrahla birlikte lezyona göre belirleyin. ${K8(932)}</li>
    <li>Bir çalışmada hedef hematokriti korumak için verilen kan morbiditeyi artırmadı; terapötik transfüzyon gerekenlerde ciddi morbidite ve mortalite görüldü. ${K8(932)}</li>
    <li>Lezyon, girişim ve merkezler arasındaki farklar ortak bir algoritma geliştirmeyi güçleştirir. ${K8(932)} Transfüzyon algoritmaları eritrositi azaltırken trombosit ve kriyopresipitatı artırabilir. Çocukta sonuç yararı büyük çok merkezli çalışmayla gösterilmemiştir. ${K8(932)}</li>
    <li>YBÜ’de izole laboratuvar bozukluğu basit olgularda sıktır, ilk gün kendiliğinden düzelir. Hacim için kan ürünü yerine Ringer laktat ya da serum fizyolojik kullanılabilir. ${K8(933)}</li>
  </ul>
  <h3>Öteki uç: tromboz</h3>
  <p>Kalp cerrahisi geçiren çocukların yaklaşık %11’inde trombotik komplikasyon gelişir. Risk etkenleri genç yaş, siyanotik hastalık, DHSA, uzun kalan santral hat ve koagülasyon testi yapılmadan verilen kan ürünüdür. ${K8(932)} Gelişimsel pıhtılaşma farklılıkları ve KPB’ye inflamatuar yanıt birlikte hiperkoagülabiliteye zemin hazırlar. ${K8(932)} Olgunlaşmamış fibrinolitik sistem, erişkin fibrinojeni içeren pıhtıyı yeterince parçalayamayabilir. Düşük AT III erişkinde trombozla ilişkilidir; çocukta değerlendirilmemiştir. ${K8(932)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37d-ybu">
  <h2>Yoğun bakım: normal derlenmeyi bilen, sapmayı görür</h2>
  <p class="intro">Derlenme dört evredir: YBÜ’ye nakil, stabilizasyon, inotrop ve ventilatörden ayrılma, sıvının mobilizasyonu. ${K8(933)} Çoğu çocukta seyir öngörülebilirdir. Geçiş hızını altta yatan hastalık, ameliyat öncesi durum, KPB süresi, cerrahi sekel ve komplikasyonlar belirler. ${K8(933)}</p>
  <p>Rezidüel anestezi, cerrahi travma ve KPB dolaşımı, solunumu, böbrek ve karaciğer işlevlerini, sıvı-elektrolit dengesini ve bağışıklığı etkileyebilir. ${K8(933)} <b>Sapma varsa</b> ekipçe yakın izlem, invaziv monitörizasyon, ilaç ve kardiyopulmoner destek gereksinimini değerlendirin. ${K8(933)}</p>
  <ul>
    <li><b>Dolaşım:</b> hipovolemi, rezidüel yapısal defekt, sağ ya da sol ventrikül yetmezliği, hiperdinamik dolaşım, PAH, tamponad, aritmi, arrest. ${K8(933)}</li>
    <li><b>Öteki sistemler:</b> pulmoner yetmezlik, oligüri, nöbet, beyin disfonksiyonu, hiperkoagülabilite ve tromboz. ${K8(933)}</li>
  </ul>
  <h3>Analjeziyi kesi ve ekstübasyon planı belirler</h3>
  ${sekil('kesi', 'Kesinin yeri analjezi planını nasıl değiştirir?', K8('933–934'))}
  <ul>
    <li><b>Gece entübe kalacaksa:</b> ventilatörden ayırma başlayana dek sürekli benzodiyazepin ve opioid infüzyonu; kitabın tarifinde ventilasyondan ayrılınca ikisi de kesilir. Kritik bebekte güçlü opioid infüzyonu stres yanıtını ve morbiditeyi azaltır. ${K8(933)}</li>
    <li><b>Erken ayrılacaksa:</b> küçük İV morfin ya da hidromorfon dozları çoğu hastada yeterlidir. Ameliyatta opioid almayan çocuk, inhalasyon anestezisi geçince erken analjezik ister. ${K8(933)}</li>
    <li><b>Kaudal opioid:</b> Tek doz veya kateterle verilen morfin ya da hidromorfonla belirgin solunum depresyonu olmaksızın 6–12 saatlik analjezi bildirilmiştir. ${K8(933)} Kitabın uygulaması: morfin 0,05–0,075 mg/kg, toplam 1,25 mL/kg steril serum fizyolojik içinde. ${K8(934)}</li>
  </ul>
  <p>Rejyonal analjezi oksijenasyonu iyileştirebilir, ventilatörden ayırmayı hızlandırabilir ve solunum komplikasyonlarını azaltabilir. Göreceli kontrendikasyonlar hemodinamik dengesizlik, anormal pıhtılaşma ve aktif kanamadır. Mesane sondası yoksa idrar retansiyonu sıktır. ${K8(934)} Teknik: <a href="#/dersler/klinik/36c">36c</a>.</p>
  ${tablo(['Durum', 'Epidural kateterin zamanı'], [
    ['Sistemik heparin gerekecek', `Heparinin etkisi nötralize olana dek ertelenir ${K8(934)}`],
    ['Sol torakotomiyle koarktasyon onarımı', `Parapleji çocukta son derece seyrektir; kitabın ekibi kateteri genellikle kesiden önce yerleştirir. Bazı merkezler nörolojik muayeneden sonra, ameliyat bitiminde yerleştirir ${K8(934)}`],
    ['Büyük torakotomi, clamshell kesi', `Torasik epidural dikkatle değerlendirilir; sistemik opioide bağlı solunum depresyonunu azaltır ${K8(934)}`],
    ['Kalp, akciğer ya da kalp–akciğer nakli', `Planlanan ekstübasyona yakın torasik epidural yerleştirilir ve birkaç gün tutulur ${K8(934)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="kl37d-noro">
  <h2>Nöromorbidite: hasarın bir bölümü ameliyattan önce vardır</h2>
  <p class="intro">Mortalite düştükçe nörolojik sonuç öne çıkar. İnme ve nöbet yenidoğanların küçük bir yüzdesinde görülür; hafif bozukluklar ise ancak uzun izlemde belirginleşir. ${K8(934)}</p>
  <p>Kalp ameliyatı geçiren term bebeklerin beşte birinde kafa ultrasonunda anormallik bulunur; bunların yarısı ameliyattan önce de vardır. Yeni hasar bebeklerin %10’undan fazlasında klinik olarak, MRG gibi duyarlı yöntemlerle %50’nin üzerinde saptanabilir. ${K8(934)}</p>
  ${sekil('beyin', 'Ne kadar dikkatli bakarsanız o kadar çok hasar görürsünüz', `Her nokta bir bebek. Kitap eşik bildirir (“%10’dan fazla”, “%50’nin üzerinde”); şekil alt sınırı gösterir. ${K8(934)}`)}
  <div class="cols">
    <div class="card">
      <h3>Geç bulgular</h3>
      <p>İnce ve kaba motor bozukluk, konuşma ve dil gecikmesi, görsel-motor ve görsel-uzaysal bozukluk, dikkat eksikliği, öğrenme güçlüğü ve üst düzey işlevlerde bozulma. ${K8(934)}</p>
      <h3>Hasarın mekanizmaları</h3>
      <p>Hipoksi–iskemi, emboli, reaktif oksijen türleri ve inflamatuar mikrovaskülopati. ${K8(934)}</p>
    </div>
    <div class="card">
      <h3>Etken ne zaman devreye girer?</h3>
      <ul>
        <li><b>Önce:</b> yapısal beyin ve kromozom anormallikleri, genetik ve çevre. Hipoksi–iskemiyi ve tromboemboliyi önleyin. ${K8(934)}</li>
        <li><b>Ameliyatta:</b> pH yönetimi, hematokrit, bölgesel serebral perfüzyon, DHSA. ${K8(934)}</li>
        <li><b>Sonra:</b> otoregülasyon değişikliği, ek hipoksik-iskemik hasar, nöbet, uzun YBÜ yatışı. ${K8(934)}</li>
      </ul>
    </div>
  </div>
  <p>Değiştirilebilir perioperatif etkenler, uzun dönem sonuçtaki farkı hastaya özgü etkenlerden daha az açıklar. Yine de yeni hasar yatışın farklı dönemlerinde oluşabildiği için bilinen riskleri azaltmak önemlidir. ${K8(934)}</p>
  <h3>Anestezi maruziyeti</h3>
  <p>Literatür üç risk etkenine işaret eder: çoklu maruziyet, yüksek kümülatif doz ve bebeklik dönemi. Pediatrik kalp cerrahisi üçünü de taşır. Kitabın yayımlandığı dönemde bu hasta grubunda prospektif randomize veri yoktu. ${K8(934)} Genel tartışma: <a href="#/dersler/klinik/19b">19b</a>.</p>
  <p><b>Kitabın ekibinin uygulaması:</b></p>
  <ul>
    <li>Damar yolu zorsa erken yardım çağrılır; cerrah indüksiyondan hemen sonra başlamaya hazır bekler. ${K8(934)}</li>
    <li>Her olguda NIRS ile debi ve transfüzyon gereksinimi değerlendirilir. ${K8(934)}</li>
    <li>Tek ilacın yüksek dozu yerine birkaç ilacın düşük dozu birleştirilir; deksmedetomidin infüzyonu ve uygunsa rejyonal teknik eklenir. Gelişimin kilit dönemlerinde nöroreseptörleri etkilemeyen ilacı seçmek de önemli olabilir. ${K8(934)}</li>
    <li>Toplam süreyi kısaltacaksa gerekli işlemler birleştirilir; gerekli olmayanlar daha güvenli yaşa ertelenebilir. ${K8(934)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37d-destek">
  <h2>ECMO mu, VAD mı? Aciliyet ve akciğer belirler</h2>
  <p class="intro">KPB sonrası hastaların %2’sinden azı mekanik desteğe gereksinim duyar. Ekstrakorporeal membran oksijenasyonu (ECMO) hızla başlatılabilir ve akciğeri de destekler. Ventrikül destek cihazı (VAD) aylarca sürebilir ama çalışan bir akciğer ister. ${K8(935)}</p>
  ${sekil('devre', 'Kan hangi odacıktan alınır, nereye verilir?', `Şematik devreler. ${K8('928, 935')}`)}
  <p><b>Ne zaman?</b> KPB’den ayrılamama, akut arrest, malign aritmi ve KKH ya da kardiyomiyopatiye bağlı miyokard yetmezliği. Amaç iyileşmeyi beklemek, nakle köprü kurmak ya da sınırda rezervi olan çocuğu girişim sırasında desteklemektir (örneğin ağır supravalvüler pulmoner ya da aort darlıklı Williams sendromu). ${K8(935)}</p>
  <p><b>Önce dışlayın:</b> şiddetli prematürite, ağır ve geri dönüşsüz çoklu organ yetmezliği, tedavi edilemeyen malignite, önceden var olan nörolojik hasar. ${K8(935)}</p>
  ${tablo([`Tablo 78.10’daki ölçüt ${K8(935)}`, 'ECMO', 'VAD'], [
    ['Yerleştirme sırasında kanama', '++', '++'],
    ['Sternotomi', 'Gerekli değil', 'Gerekli'],
    ['Sol atriyal boşaltma (vent)', '±', '−'],
    ['Kan ürünü kullanımı', '+++', '+'],
    ['Biventriküler destekte kanül sayısı', '2', '4'],
    ['Pulmoner destek', '+', '−'],
    ['İV antikoagülasyon', '+', '±'],
    ['Destek süresi', 'Haftalar', 'Aylar'],
    ['Acil destek', 'Evet', 'Hayır'],
    ['Hastanın hareketliliği', '−', '+']
  ])}
  <div class="cols">
    <div class="card">
      <h3>ECMO’daki çocuk</h3>
      <ul>
        <li>Dolaşım desteği için venoarteriyel kanülasyon seçilir: karotis arter ve internal juguler ven ya da doğrudan göğüs. ${K8(928)}</li>
        <li>Duvar gerilimini azaltır, koroner perfüzyon basıncını artırır, oksijenli kanla sistemik perfüzyonu sürdürür. İyileşme, hasarın geçici olmasına (“sersemlemiş miyokard”) bağlıdır. ${K8(928)}</li>
        <li>Tam destekte atelektaziyi önlemek için kitabın örnek ayarları 10 soluk/dk, tepe basıncı 20 cm H₂O, PEEP 5–10 cm H₂O, FiO₂ yaklaşık %40. Gaz değişimini membran oksijenatör ve devre akımı belirler. ${K8(935)}</li>
        <li>Kitapta sürekli İV antikoagülasyonla ACT hedefi 180–200 sn olarak verilir. Erken dönemde önemli kanama yapabilir. ${K8(935)}</li>
        <li>Gerektiğinde sol atriyum sternotomiyle ya da balon atriyal septostomiyle boşaltılır; ikincisi kateter laboratuvarına riskli nakil gerektirebilir. ${K8(935)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>VAD takılan çocuk</h3>
      <ul>
        <li>KPB’den ayırır gibi yönetin. Sistemik VAD’de pulmoner dolaşımı sağlayan ventrikülün yetmezliği ciddi risk taşır. Destek seçenekleri arasında PDE inhibitörü, inotrop ve gerekirse inhale NO vardır. ${K8(935)}</li>
        <li>Hacmi ve ventrikülün boşalmasını perfüzyonistle izleyin. Akciğer temizliği, rekrutman ve uygun ventilasyon gerekir. ${K8(935)}</li>
        <li>Kanama planını önceden yapın: antifibrinolitik, yeterli kan ürünü, gerekirse faktör VII ya da PCC. ${K8(935)}</li>
        <li>Erken dönemden sonra antiplatelet (aspirin ya da klopidogrel) ile varfarin ya da subkutan düşük molekül ağırlıklı heparin. ${K8(935)}</li>
      </ul>
    </div>
  </div>
  <p>Tablodaki cerrahi VAD’nin üç sınırı vardır: akciğer desteği yoktur, biventriküler destek küçük çocukta zor olan dört kanül ister, arrest sırasında ya da yatak başında takılamaz. Geniş diseksiyon ve büyük ventrikülotomi de implantasyonu zorlaştırır. ${K8(935)} Sağ ventrikül sorunu ön plandaysa ve pulmoner perfüzyon yeterliyse daha büyük infant ve çocukta sağ VAD, ECMO’ya yeğlenebilir. ${K8(928)}</p>
  <h3>Sonuçları nasıl okumalı?</h3>
  <ul>
    <li>ECMO mortalitesi 1990’larda %47’ydi, 2000’lerin başında pek iyileşmedi. VAD serilerinde %80’e varan çocuk nakle ulaştı ya da destekten ayrıldı. ${K8(935)} Nakle köprüde sağkalım VAD’de %80’in üstünde, ECMO’da %60’ın altındadır. Organ Tedariki ve Nakil Ağı verileri de nakle kadar sağkalımda VAD’yi, özellikle CentriMag’ı üstün gösterir. ${K8(936)}</li>
    <li>Karşılaştırma eşit değildir: ECMO’ya daha küçük, kompleks ve DHSA görmüş çocuklar girer. Düşük ağırlık ve DHSA süresi kötü nörolojik sonucun da risk etkenidir. Miyokardit ve kardiyomiyopatide mortalite, KKH’li küçük çocuktakinden düşüktür. ${K8(936)}</li>
    <li>ECMO sağ ventrikül yetmezliği ve PAH’ta, sol ventrikül yetmezliğinden daha başarılıdır. KPB’den ayrılamadığı için ECMO’ya alınanların mortalitesi, sonradan alınanlardan yüksektir; en düşük sağkalım Fontan sonrasındadır. ${K8(928)}</li>
    <li>İyileşmenin ortak habercisi, 3–5 gün içinde ventrikül işlevinin dönmesidir. ${K8(936)} Hemen başlatılan ECMO, ameliyat sonrası arrestte etkili bir resüsitasyon yolu olabilir. ${K8(928)}</li>
    <li>Her ikisinde morbidite nedenleri: kanamalı ya da embolik inme, devre trombozu, hemofiltrasyon gerektiren böbrek yetmezliği, sepsis, süren kanama ve çoklu organ yetmezliği. ${K8(936)}</li>
  </ul>
  <h3>Çocuk boyunda pompa</h3>
  ${sekil('pompa', 'Vücut dışında atan pompa', K8(936))}
  ${tablo(['Cihaz', 'Özellik'], [
    ['Berlin Heart', `Pulsatil; pompa boyu 10–80 mL, yenidoğanda bile kullanılabilir. Kitabın yazıldığı dönemde çocuk için FDA onaylı tek VAD. Embolik inme, kanama ve enfeksiyon bildirilmiştir ${K8(936)}`],
    ['HeartMate II, HeartWare HVAD', `Sürekli akımlı erişkin cihazları; uzun destek ya da eve taburculuk düşünülen çocukta kullanımı artmıştı ${K8(936)}`],
    ['Infant Jarvik', `Pediatriye özel sürekli akımlı cihaz; kitabın yazıldığı dönemde klinik öncesi aşamada ${K8(936)}`],
    ['CentriMag, PediMag, Rotaflow', `Kısa süreli döner ya da santrifüj pompalar; çoklu organ yetmezliğinde oksijenasyon, diyaliz ve plazma değişimi eklenebilen seçenekler arasındadır ${K8(936)}`],
    ['Impella 2.5', `Perkütan aksiyel kateter; 22 kg ağırlığındaki çocuklarda bile kullanılmıştır ${K8(936)}`],
    ['Total yapay kalp', `Biventriküler yetmezlikte nakle köprü; doğal miyokard çıkarılır, nakilsiz iyileşme olanağı kalmaz. Başarısız Fontan’da da kullanılmıştır ${K8(936)}`]
  ])}
  <div class="note plain"><b>Atlas notu.</b> Kitaptaki HeartWare HVAD’nin satışı 2021’de durduruldu. Yeni implantasyonda seçenek değildir.</div>
  <p><b>Total yapay kalp için boyut koşulları:</b> vücut yüzeyi ≥ 1,7 m², sol ventrikül diyastol sonu çapı ≥ 70 mm, BT’de T10 düzeyinde ön–arka boyut ≥ 10 cm, kardiyotorasik oran ≥ 0,5. ${K8(936)}</p>
  <p>İki yöntem birbirini tamamlar: ECMO akut dönemde köprü olur, stabilleşen ama desteğe gereksinimi süren çocuğa VAD takılabilir. ${K8(936)} Erişkin LVAD fizyolojisi <a href="#/dersler/klinik/04e">04e</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="kl37d-nakil">
  <h2>Pediatrik kalp nakli: greft çok kez yüksek PVR ile karşılaşır</h2>
  <p class="intro">Çocuk adaylarda pulmoner hipertansiyon erişkinden daha olasıdır. Yeni kalbin sağ ventrikülü bu yüzden özellikle kırılgandır. ${K8('936, 938')} Donör seçimi, greftin takılması ve denervasyonun temeli: <a href="#/dersler/klinik/04e">04e</a>, <a href="#/dersler/klinik/03h">03h</a>.</p>
  ${sekil('endikasyon', 'Kime nakil yapıldı, neden?', `Yükseklikler Şekil 78.14 ve 78.15’ten yaklaşık okunmuştur (1984–1997 kayıtları). Metin 1995’te alıcıların %70’inden fazlasının 5 yaşından küçük olduğunu söyler; grafikten okunan pay daha düşüktür. ${K8('936–937')}`)}
  <p>1984’te çocuk nakillerinin %60’tan fazlası, genellikle ergen, kardiyomiyopatili hastalara yapılıyordu. Sonraki on yılda rekonstrüksiyonu başarısız olan ya da mümkün görülmeyen KKH’li bebekler öne geçti. ${K8(936)}</p>
  <h3>PVR ne zaman engeldir?</h3>
  <p>Kitabın aktardığı dönemde çoğu erişkin programı indekslenmiş PVR’si 6 Wood ünitesi × m²’yi aşan hastaya nakil yapmıyordu. ${K8(936)} Çocukta eşik tartışmalıdır: damar yatağı O₂, NO, kalsiyum kanal blokeri ya da prostasikline yanıt veriyorsa bazı programlar 12 Wood ünitesi × m²’ye kadar kabul ediyordu. ${K8('936–937')} İlk yaşta PVR’nin önemi daha azdır; belki de geçiş dolaşımından yeni çıkan donör kalbi basınç yüküne daha hazırdır. ${K8(937)}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitap birimi “Wood ünitesi/m²” diye yazar. Vücut yüzeyine indekslenmiş PVR’nin doğru birimi Wood ünitesi × m²’dir.</div>
  <h3>İndüksiyondan pompaya</h3>
  <ul>
    <li>KKH’li alıcıda önce yüklenme koşullarını çözümleyin; adayların çoğunda ventrikül performansı da bozuktur. ${K8(937)}</li>
    <li>Miyokardı az baskılayan ilaçları titre edin. En düşük opioid dozu bile, olasılıkla endojen katekolamini azaltarak belirgin hemodinamik bozulma yapabilir. ${K8(937)}</li>
    <li>Yüksek PVR varken hava yolu ve ventilasyonu ustalıkla yönetin. İyi plana karşın bazı çocuklar indüksiyonda dekompanse olur; resüsitasyona hazır olun. ${K8(937)}</li>
    <li>Santral venöz kateter kritik andır: hasta Trendelenburg’u tolere edemez. Eğimi ayarlanan masa ve ultrason yeterlidir. ${K8(937)}</li>
    <li>Kanamaya hazırlanın. Geniş damar onarımı ve uzun süreli hipoksemi, özellikle büyük çocukta koagülopatiye yol açar. ${K8(937)}</li>
    <li>Normal anatomide kalbi değiştirmek birçok rekonstrüksiyondan daha az karmaşıktır. Güçlük, eşlik eden malformasyonu aynı seansta onarmaktır; uzun iskemik greft rezidüel hemodinamik yükü kaldıramaz. Başarıyla takılan greft ise çocukla birlikte büyür ve uyum sağlar. ${K8(937)}</li>
  </ul>
  <h3>KPB’den ayırma: miyokard, denervasyon, PVR</h3>
  ${tablo(['Sorun', 'Yaklaşım'], [
    ['İskemi–reperfüzyon', `Greftin iskemisi rekonstrüktif cerrahidekinden uzundur. Neredeyse hepsi ilaç, bazıları mekanik destek ister ${K8('937–938')}`],
    ['Denervasyon', `Miyokard sempatiği üzerinden dolaylı etkili ilaç işe yaramaz. Düşük doz epinefrin, milrinon, dopamin ve/veya izoproterenol verilir ${K8(938)}`],
    ['Yüksek PVR ve sağ ventrikül', `Akciğer tam açılınca FiO₂ 1,0 ve PaCO₂ yaklaşık 30 mm Hg. Erken dönemde genellikle inhale NO başlanır ${K8(938)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="kl37d-izlem">
  <h2>Nakilli çocuk tekrar geldiğinde</h2>
  <p class="intro">Çocuk kateterizasyon, biyopsi ve başka işlemler için yeniden gelir. Planda dört soru bulunur: denervasyon, immünosupresan yan etkisi, enfeksiyon, rejeksiyon. ${K8(938)}</p>
  ${sekil('vaskulopati', 'Allogreft vaskülopatisinde neden stent yetmez?', `Damar kesitleri şematiktir. ${K8(938)}`)}
  <p><b>Kardiyak allogreft vaskülopatisi</b> nakil sonrası morbidite ve mortalitenin önde gelen nedenidir; kalp yetmezliği, disritmi ve ani ölüme yol açar. Olağan revaskülarizasyon yaygın intimal proliferasyonu ortadan kaldırmaz. Kitap tek küratif seçenek olarak yeniden nakli gösterir. ${K8(938)}</p>
  <p><b>Dolaşım:</b> Denervasyon nedeniyle otonom yanıt bozulur, stres yanıtı ve dolaşımsal telafi gecikir. Kan basıncı ve dolum basınçları düşebilir; debi azalınca koroner ve serebral perfüzyon, özellikle hipertansif hastada, bozulur. Doğrudan miyokarda ve damara etki eden ilaç kullanın. İmmünosupresanlar karaciğer ve böbreği etkiler, anesteziklerle etkileşir. ${K8('938–939')}</p>
  ${tablo(['Sorun', 'Neden ya da risk', 'Yaklaşım'], [
    ['Rejeksiyon', `İlk yılın akut rejeksiyon oranı belirgin değişmemiştir ${K8(938)}`, `Kalsinörin inhibitörü (siklosporin, takrolimus), antimetabolit (azatioprin) ve steroid. Rejeksiyon yoksa bazı programlar, özellikle yenidoğanda, bir ya da iki ilacı azaltıp keser ${K8(938)}`],
    ['Böbrek disfonksiyonu', `Kalsinörin inhibitörü, mekanik dolaşım desteği, uzun inotrop, önceki böbrek hastalığı ${K8(938)}`, `Sirolimus, kalsinörin inhibitörünü daha düşük düzeyde kullanmaya olanak verir ${K8(938)}`],
    ['Hiperlipidemi', `Sıktır; steroid ve öteki immünosupresanlarla ağırlaşır ${K8(938)}`, `Statin; doğal immünosupresif etkisi de olasıdır. Güçlü yeni ilaçlar geç dönemde steroidi azaltmaya izin verir ${K8(938)}`],
    ['Lenfoproliferatif hastalık', `Erken lokal lezyondan polimorfik ve monomorfik hastalığa uzanır; en sık gastrointestinal sistem ve akciğer ${K8(938)}`, `Polimorfikte immünosupresyonu azaltma ya da geçici kesme; doku tanısı veya tıkanıklık için cerrahi. Yanıtsız polimorfik ve monomorfik hastalıkta kemoterapi ${K8(938)}`]
  ])}
  <h3>ABO uyumsuz kalp: bebeğe özgü pencere</h3>
  <p>Bebek yaklaşık 12–24 aya dek yabancı kan hücrelerine etkili antikor üretemez ve kompleman sistemi zayıftır. Bu, ABO uyumsuz nakle olanak verip donör havuzunu genişletir. ${K8(938)}</p>
  <div class="note"><b>Transfüzyon kuralı.</b> ABO uyumsuz nakil adayı, nakilden önce yalnız ABO uyumlu kan ürünü almalı, tam kan almamalıdır. ${K8(938)}</div>
  <h3>Sağkalım</h3>
  <ul>
    <li>Kitaptaki serilerde ortanca sağkalım infantta 18 yıl, 1–10 yaşta 15 yıl, ergende 11 yıldır. Başlıca risk 1 yaşından küçük olmak ve KKH’dir; ikisi birlikte bulunduğundan yaşın bağımsız etkisi ayrılamaz. ${K8(938)}</li>
    <li>En yüksek ölüm riski ilk yıldadır. İlk yılı atlatan bebek uzun dönemde öteki yaş gruplarından iyi seyreder. Eşzamanlı anomali onarımı kanama, rezidüel yük ve sağ kalp yetmezliği riskini artırır. ${K8(938)}</li>
    <li>Akciğer ve kalp–akciğer nakli, ağır pulmoner damar hastalığında ve seçilmiş ilerleyici akciğer hastalığında tek uygulanabilir cerrahidir. Operatif mortalite düşüktür ama obliteratif bronşiyolit nedeniyle 5 yıllık sağkalım %53’te kalır. ${K8(938)} Erişkin: <a href="#/dersler/klinik/06d">06d</a>.</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37d-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Ayırma, pulmoner hipertansif kriz, hemostaz, mekanik destek ve nakil üzerine üç soru.</p>
  <div data-viz="mtf" data-q="kl37d-1"></div>
  <div data-viz="mtf" data-q="kl37d-2"></div>
  <div data-viz="mtf" data-q="kl37d-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl37d-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Sınav senaryosu · Trunkus arteriozus onarımı yapılan yenidoğan KPB’den ayrıldı; küçük bir atriyal açıklık bırakıldı. Protaminden sonra trakeal aspirasyon yapılıyor. Pulmoner arter basıncı sistemik düzeye çıkıyor, arter basıncı düşüyor, SVB belirgin yükseliyor, satürasyon geriliyor. Ne düşünüyorsunuz, ilk dakikalarda ne yaparsınız? ${K8('928–930')}</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><b>Tanı:</b> Öncelikle hava yolu manipülasyonunun tetiklediği pulmoner hipertansif kriz ve akut sağ ventrikül yetmezliği. Sol ventrikül dolamadığı için debi düşer, koroner iskemi döngüyü hızlandırır. ${K8(929)}</li>
    <li><b>Hemen:</b> Tetikleyiciyi giderin, sedasyonu ve analjeziyi sağlayın, FiO₂’yi artırın. Hipotermi ve asidozu düzeltin. ${K8('929–930')} ${K8(933)} Kitaptaki hedefler PCO₂ 30–35 mm Hg ve pH &gt; 7,5’tir. ${K8('929–930')}</li>
    <li><b>Ventilatör:</b> Kitabın örneğinde FRC’yi koruyan 3–5 mm Hg PEEP, görece büyük tidal hacim, 15–25/dk hız ve uzun ekspiryum. Yüksek ortalama hava yolu basıncından kaçının. ${K8(929)}</li>
    <li><b>İlaç:</b> İnhale NO (kitabın kurumunda 20 ppm). Sağ ventriküle düşük doz epinefrin ya da milrinon; koroner perfüzyon için sistemik basıncı koruyun, vazopressin yararlı olabilir. ${K8('928–930')}</li>
    <li><b>Hacim:</b> SVB 12–14 mm Hg’yi belirgin aşmışken sıvı yüklemek sağ ventrikülü gerer. Atriyal sağdan sola şant, satürasyon pahasına debiyi koruyabilir. ${K8(928)}</li>
    <li><b>Neden ara:</b> Pulmoner akım tıkanıklığı, rezidüel şant, pulmoner venöz obstrüksiyon, sol ventrikül ya da kapak sorunu. ${K8(930)}</li>
    <li><b>Yanıt yoksa:</b> Sternumu açık bırakmayı ve venoarteriyel ECMO’yu zamanında konuşun. ${K8(928)} İyileşince NO’yu birden kesmeyin. ${K8(930)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Kriz döngüsünü çizin: PVR ↑ → sağ ventrikül ardyükü ↑ → sol ventrikül ön yükü ↓ → debi ve arter basıncı ↓ → koroner iskemi → sağ ventrikül daha da zayıflar. Her tedavinin döngüyü hangi noktada kırdığını işaretleyin. ${K8('929–930')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Aynı bebek protaminden sonra kanıyor ve ACT uzun; ek protamin verir misiniz? ${K8(931)} (2) ECMO ve VAD arasında nasıl seçersiniz? ${K8('935–936')} (3) ECMO’daki çocuğun ventilatör ayarları nedir? ${K8(935)} (4) İki yaşındaki nakil adayında PVR yüksekse hangi testi istersiniz? ${K8('930, 936–937')} (5) ABO uyumsuz kalp bekleyen bebeğe hangi kan ürünü verilmez? ${K8(938)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37d-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Sol ventrikülde hız, ön yük, koroner basınç ve iyonize kalsiyum inotrop desteğiyle birlikte ele alınır. Dopamin küçük çocukta daha çok kalp hızını, milrinon atım hacmini artırır. ${K8('927–928')}</li>
    <li>Sağ ventrikülü germeyin: SVB 12–14 mm Hg’nin çok üstüne çıkmasın, sistemik basınç korunsun. Atriyal şant ve açık sternum zaman kazandırır. ${K8(928)}</li>
    <li>Miller’ın kriz yaklaşımında sedasyon, oksijen, PCO₂ 30–35 mm Hg, pH &gt; 7,5, uygun PEEP ve NO. Fazla PEEP PVR’yi yükseltir; NO birden kesilmez. ${K8('929–930')}</li>
    <li>Bebekte ACT heparin düzeyini yansıtmaz. Kanama yoksa laboratuvar sonucu için ürün verilmez; kanama sürerse en olası neden trombosit disfonksiyonudur. ${K8('931–932')}</li>
    <li>MRG, yeni nörolojik hasarı bebeklerin %50’den fazlasında gösterebilir. Tekrarlanan maruziyet, yüksek toplam doz ve bebeklik dönemi nörogelişimsel gecikme riskiyle ilişkili olabilir. ${K8(934)}</li>
    <li>ECMO acilde kullanılabilir, akciğeri destekler ve haftalar sürebilir. Tablodaki cerrahi VAD sternotomi ve yeterli akciğer işlevi gerektirir, aylar sürebilir. ${K8(935)}</li>
    <li>Nakilde greftin zayıf noktası sağ ventriküldür: PaCO₂ yaklaşık 30 mm Hg, doğrudan etkili inotrop ve erken NO. ABO uyumsuz adaya tam kan verilmez. ${K8(938)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="37d"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/37c">← Pediatrik KPB: prime/hematokrit hesabı, α-stat vs pH-stat, DHSA, organ koruma ve MUF</a>
    <a href="#/dersler/klinik/37e">Sonraki: Kapalı kalp ameliyatları (PDA, koarktasyon, BT şant), kateterizasyon, erişkin KKH (ACHD), pediatrik EP ve MRG →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl37d-1'] = soru(
    1,
    'Çocukta KPB’den ayırma sırasında ventrikül disfonksiyonu hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B78 · Sol ve sağ ventrikül disfonksiyonu',
    [
      {
        t: 'Dopamin, küçük çocukta kalp debisini hızdan çok atım hacmini artırarak yükseltir.',
        d: false,
        n: 'Yanlış. Küçük çocukta artış daha çok kalp hızına bağlıdır; atım hacmi artışı genç erişkinde belirgindir [[K8 C2 s. 927]].'
      },
      {
        t: 'Normal sağ ventrikül, koroner doluşunun yaklaşık üçte ikisini sistolde alır.',
        d: true,
        n: 'Doğru. Boşluk basıncı düşük olduğu için koroner akım sistolde de sürer [[K8 C2 s. 928]].'
      },
      {
        t: 'TOF onarılan yenidoğanda atriyal düzeyde sağdan sola şant bırakmak, satürasyonu düşürürken kalp debisini koruyabilir.',
        d: true,
        n: 'Doğru. Sistemik satürasyon biraz azalır ama efektif debi, doku oksijen sunumu ve sağ koroner perfüzyon korunur [[K8 C2 s. 928]].'
      },
      {
        t: 'Sağ ventrikül disfonksiyonu olan yenidoğanda SVB’yi 12–14 mm Hg’nin çok üzerinde tutmak ileri akımı iyileştirir.',
        d: false,
        n: 'Yanlış. 12–14 mm Hg’nin çok üzerindeki SVB kötü tolere edilir; aşırı gerilme triküspit yetersizliği yapar ve ileri akımı azaltır [[K8 C2 s. 928]].'
      },
      {
        t: 'Yavaş kavşak ritmi olan çocukta kalsiyum, AV iletimi belirgin biçimde yavaşlatabilir.',
        d: true,
        n: 'Doğru. Yavaş sinüs ya da kavşak ritminde kalsiyum bu nedenle dikkatli verilir [[K8 C2 s. 928]].'
      }
    ]
  );

  VERI.sorular['kl37d-2'] = soru(
    2,
    'KPB sonrası pulmoner hipertansiyon ve pulmoner hipertansif kriz hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B78 · Pulmoner arteriyel hipertansiyon',
    [
      {
        t: 'Ağrı, hipotermi ve hava yolu manipülasyonu krizi tetikleyebilir.',
        d: true,
        n: 'Doğru. Hipoksi, hiperkarbi ve asidoz da aynı listededir [[K8 C2 s. 929]].'
      },
      {
        t: 'PEEP yükseldikçe pulmoner vasküler direnç sürekli azalır.',
        d: false,
        n: 'Yanlış. 3–5 mm Hg direnci azaltır; daha yükseği kapiller ağı gerip sıkıştırarak PVR’yi yükseltir [[K8 C2 s. 929]].'
      },
      {
        t: 'KPB endotele zarar verdiği için inhale nitrik oksit ameliyat sonrası dönemde etkisizdir.',
        d: false,
        n: 'Yanlış. NO doğrudan damar düz kasına etki eder ve endotel hasarına karşın etkilidir [[K8 C2 s. 930]].'
      },
      {
        t: 'Miller’a göre kriz tedavisinde PCO₂ 30–35 mm Hg arasında tutulur.',
        d: true,
        n: 'Doğru. Orta derecede hiperventilasyon, pH > 7,5 hedefiyle birlikte önerilir [[K8 C2 s. 930]].'
      },
      {
        t: 'İnhale nitrik oksidin ani kesilmesi güvenlidir, çünkü hemoglobin onu hızla inaktive eder.',
        d: false,
        n: 'Yanlış. Ani kesilme rebound pulmoner hipertansiyona ve krize yol açabilir [[K8 C2 s. 930]].'
      }
    ]
  );

  VERI.sorular['kl37d-3'] = soru(
    3,
    'Pediatrik kalp cerrahisinde hemostaz, mekanik destek ve kalp nakli hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B78 · Hemostaz, ECMO/VAD ve nakil',
    [
      {
        t: 'Yeterli protamin dozundan sonra uzun kalan ACT, hipofibrinojenemiye ya da trombosit işlev bozukluğuna bağlı olabilir.',
        d: true,
        n: 'Doğru. Ek protamin vermeden önce bu nedenler değerlendirilir [[K8 C2 s. 931]].'
      },
      {
        t: 'VAD’nin ECMO’dan farkı, pulmoner destek sağlamamasıdır.',
        d: true,
        n: 'Doğru. Bu yüzden VAD, akciğer işlevi yeterli hastayla sınırlıdır [[K8 C2 s. 935]].'
      },
      {
        t: 'Kanaması olmayan çocukta uzamış PTT, rutin taze donmuş plazma endikasyonudur.',
        d: false,
        n: 'Yanlış. Kanama yokken laboratuvar bozukluğunu düzeltmek için rutin kan ürünü endike değildir [[K8 C2 s. 932]].'
      },
      {
        t: 'ABO uyumsuz kalp nakli adayı olan bebek, nakilden önce tam kan almamalıdır.',
        d: true,
        n: 'Doğru. Bu bebeklere yalnız ABO uyumlu kan ürünleri verilir [[K8 C2 s. 938]].'
      },
      {
        t: 'Miller’a göre yaygın kardiyak allogreft vaskülopatisinde tek küratif seçenek yeniden nakildir.',
        d: true,
        n: 'Doğru. Olağan revaskülarizasyon yaygın intimal proliferasyonu gidermez [[K8 C2 s. 938]].'
      }
    ]
  );
})();
