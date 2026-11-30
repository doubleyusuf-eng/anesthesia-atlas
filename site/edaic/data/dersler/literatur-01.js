VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const L01 = (s) => `[[L01 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="lt01_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const oneri = (n, ad, duzey, icerik) =>
    `<div class="card lt01-oneri" id="lt01-oneri-${n}"><h3>Öneri grubu ${n} · ${ad}</h3><small>${duzey}</small>${icerik}</div>`;

  const NAV = [
    ['kunye', 'Künye ve farklar'],
    ['onleme', 'Önleme ve bilinç'],
    ['algoritma', 'ALS ve defibrilasyon'],
    ['havayolu', 'Hava yolu ve POCUS'],
    ['ilac', 'İlaçlar ve ECPR'],
    ['aritmi', 'Peri-arrest aritmi'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/literatur/01'] = {
    grup: 'dersler',
    eyebrow: 'Güncel literatür · ERC · 2025',
    baslik: 'ERC 2025: erişkin ileri yaşam desteği',
    lede: `Avrupa Resüsitasyon Konseyinin 2025 Erişkin İleri Yaşam Desteği (ALS) kılavuzu; erken ALS başlangıcı, IV erişim önceliği, i-gel ve dalga kapnografisi standartları, rutin kalsiyum/bikarbonat reddini ve yüksek izlemli ortamlarda fizyoloji kılavuzlu KPR hedeflerini tanımlar. ${L01('1–9')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="lt01-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="lt01-kunye">
  <h2>Kılavuz künyesi, yöntem ve 2021’den farkları</h2>
  <div class="card lt01-kunye">
    <h3>Kaynak künyesi ve kanıt değerlendirme yöntemi</h3>
    <p>Bu kılavuz Jasmeet Soar, Bernd W. Böttiger, Jerry P. Nolan ve Avrupa Resüsitasyon Konseyi (ERC) ALS Yazım Grubu tarafından <em>Resuscitation</em> 215 (Suppl 1): 110769’da yayımlanmıştır; hastane içi (IHCA) ve hastane dışı (OHCA) kardiyak arrest geçiren erişkin hastalara yönelik ileri yaşam desteği girişimlerini kapsar. ${L01('1')}</p>
    <p>Öneriler ILCOR (Uluslararası Resüsitasyon İrtibat Komitesi) Tedavi Önerileriyle Bilim Uzlaşısı (CoSTR) sistematik derlemelerine ve kapsanmayan başlıklarda ERC ALS Yazım Grubunun odaklanmış literatür incelemeleri ile uzman uzlaşısına dayanır; bu baskıda ilk kez bir hasta–halk temsilcisi de yazım grubunda yer almış, kamuoyu istişaresiyle 203 kişi/kurumdan gelen 325 yorum sonucu 66 değişiklik yapılmıştır. ${L01('1–2')} GRADE çerçevesinde öneriler <strong>güçlü</strong> veya <strong>zayıf/koşullu</strong>, kanıt kesinliği ise <strong>yüksek</strong>, <strong>orta</strong>, <strong>düşük</strong> veya <strong>çok düşük</strong> olarak derecelendirilir. ${L01('15, 29–31')}</p>
    <p><strong>2021’e göre ana değişiklikler (Tablo 1):</strong> Kılavuz ALS’ye mümkün olduğunca erken başlanmasını, göğüs basısıyla birlikte etkili oksijenasyon–ventilasyon sağlanmasını, apikal defibrilasyon pedinin doğru mid-aksiller yerleşimini, sürekli dalga kapnografisini, düşük kaynaklı ortamlara uyarlamayı, KPR ilişkili bilinçte sedasyon–analjeziyi, önce IV (en fazla 2 girişim sonra IO) damar yolunu, SGA’da i-gel tercihini, mekanik ventilatör ayarlarını ve yüksek izlemli fizyoloji kılavuzlu KPR’yi öne çıkarır; buna karşın prekordiyal yumruk kılavuzdan çıkarılmış ve rutin kalsiyum, sodyum bikarbonat ile kortikosteroidler reddedilmiştir. ${L01('3–4')}</p>
  </div>

  <div class="card lt01-fark">
    <h3>Kitaptan farkı (Resüsitasyon 02a–02c · K7/AHA 2020 vs ERC 2025)</h3>
    <p>Temel KPR mekaniği, arrest ritmi ayrımı ve antiaritmik farmakolojinin kitap temeli <a href="#/dersler/resus/02a">Resüsitasyon 02a</a>, <a href="#/dersler/resus/02b">02b</a> ve <a href="#/dersler/resus/02c">02c</a> derslerinde işlenmiştir; ERC 2025’in kitaptan ayrıldığı altı kritik klinik nokta aşağıdadır:</p>
    <ul>
      <li><strong>IV önce, IO ikinci basamak:</strong> <a href="#/dersler/resus/02a">Resüsitasyon 02a</a> IV kanülasyon güçse IO’yu acil yol olarak anarken, ERC 2025 (PARAMEDIC3 sonrası) önce IV erişim denemesini ve yalnızca <strong>2 IV girişimi</strong> hızla başarılamazsa IO’ya geçilmesini önerir. ${L01('4, 8, 29')}</li>
      <li><strong>Dirençli VF ve çift sıralı defibrilasyon (DSD):</strong> 3 ardışık başarısız şoktan sonra ERC 2025 doğru antero-lateral ped yerleşimi kontrol edilip <strong>antero-posterior (AP) vektör değişikliği</strong> düşünülmesini önerir, ancak iki defibrilatörlü <strong>DSD’nin rutin kullanımını önermez</strong> ve prekordiyal yumruğu tamamen çıkarır. ${L01('3–4, 7, 23')}</li>
      <li><strong>Rutin kalsiyum, NaHCO₃ ve steroidlerin kesin reddi:</strong> COCA çalışmasındaki zarar sinyaliyle ERC 2025 rutin kalsiyumu (OHCA’da güçlü, IHCA’da zayıf öneriyle), sodyum bikarbonatı ve kortikosteroidleri (tek başına veya vazopressinle) rutin dışına çıkarır. ${L01('4, 8, 31')}</li>
      <li><strong>i-gel tercihi ve net mekanik ventilatör ayarları:</strong> ERC 2025 SGA’da laringeal tüp yerine <strong>i-gel</strong> tercih eder; KPR sırasında VC modu, 6–8 mL/kg PBW, 10/dk hız, 1–1,5 s (I-zamanı), PEEP 0–5 cmH₂O, tepe basınç alarmı 60–70 cmH₂O ve akış tetik kapalı parametrelerini tanımlar. ${L01('4, 8, 26')}</li>
      <li><strong>Yüksek izlemli ortamda (ameliyathane/YBÜ) fizyoloji kılavuzlu KPR:</strong> İnvazif arter izleminde SKB &lt;50 mmHg kalırsa bası başlatılmasını, başlangıçta 1 mg yerine <strong>50–100 µg İV adrenalin</strong> titrasyonunu ve DKB ≥30 mmHg ile ETCO₂ ≥25 mmHg hedeflerini önerir. ${L01('4, 8–9, 31–32')}</li>
      <li><strong>Peri-arrest doz ve KPR bilinci farkları:</strong> ERC 2025 bradikardide atropini <strong>500 µg</strong> ile başlatır (<a href="#/dersler/resus/02b">02b</a> 0,5–1 mg verir), stabil dar düzenli taşikardide adenozini <strong>6 → 12 → 18 mg</strong> basamağıyla önerir, AF kardiyoversiyonunda maksimum başlangıç şokunu destekler ve KPR ilişkili bilinçte küçük doz opioid/ketamin/midazolam tanımlar. ${L01('3, 6, 9–10, 37–38')}</li>
    </ul>
  </div>

  <ul>
    <li><strong>2025 vurguları:</strong> Etkili ventilasyon, dalga kapnografisiyle tüp doğrulama ve lateral pedin doğru yerleşimi öne çıkar. ${L01('3–4')}</li>
    <li><strong>Dirençli VF:</strong> Üç başarısız şoktan sonra ped yerleşimini doğrulayın ve anteroposterior vektöre geçmeyi düşünün. Çift sıralı defibrilasyon rutin önerilmez. ${L01('7')}</li>
  </ul>
  ${sekil('yenilik', 'Defibrilasyon pedleri göğüste nereye yerleşir?', `İlk şok için anterolateral yerleşim tercih edilir. ${L01('3, 7, 19–20')}`)}
</section>

<section class="wrap blk ders-sec" id="lt01-onleme">
  <h2>Arrestin önlenmesi (IHCA / OHCA), düşük kaynaklar ve KPR ilişkili bilinç</h2>
  <p class="intro">Hastane içi kardiyak arrest yaklaşık 1000 yatışta 1,5 olguda görülür ve çoğunlukla öncü fizyolojik bozulma bulguları taşır; erken uyarı skorları, açık tedavi hedefleri ve ani kardiyak ölüm risk taraması arrest gelişmeden sağkalımı belirler. ${L01('2, 6, 10–11')}</p>

  <ul>
    <li><strong>Erken tanı:</strong> Erken uyarı skoru veya personelin klinik kaygısı yardım çağrısını başlatabilir. ${L01('2, 10–11')}</li>
    <li><strong>Ekip yanıtı:</strong> Vardiya başında rolleri paylaşın. Arrest çağrısında standart numara 2222, hasta devrinde yapılandırılmış iletişim aracı SBAR’dır. ${L01('6, 14–15')}</li>
  </ul>
  ${sekil('onleme', 'Hastanede kötüleşen hastada ilk karar', `¹ Yaşam bulguları kuşkuluysa arrest dalı izlenir. ${L01('14')}`)}

  ${oneri(1, 'Hastane içi arrestin (IHCA) önlenmesi', 'ERC Klinik Uygulama Önerisi · ILCOR Güçlü Öneri / Çok Düşük Kesinlik (sistem eğitimi/RRT)', `<ul>
    <li><strong>Ortak karar ve tedavi planı:</strong> KPR kararlarını acil bakım tedavi planlarıyla birleştiren ortak karar alma ve ileri bakım planlaması kullanın; bu planları tutarlı kaydedin ki KPR dışındaki diğer endike tedavilerden yanlışlıkla mahrumiyet doğmasın. ${L01('2, 10')}</li>
    <li><strong>Track-and-trigger erken uyarı ve personel yetkisi:</strong> Kritik hastaları erken tanımak için standart erken uyarı skoru (EWS/NEWS) sistemi kurun; tüm personeli akut bozulmayı tanıma ve vitallere ek olarak klinik endişeye dayanarak yardım çağırma konusunda eğitin ve yetkilendirin (akredite ALS eğitimi: <em>güçlü öneri, çok düşük kanıt</em>; bu eğitime ekip ve liderlik eğitiminin katılması: <em>zayıf öneri, çok düşük kanıt</em>). ${L01('2, 10, 15')}</li>
    <li><strong>Yanıt sistemi, SBAR ve denetim:</strong> Anormal vitallere net klinik yanıt politikası (kritik bakım erişim / hızlı yanıt ekibi: <em>zayıf/düşük</em>), devirde SBAR gibi yapılandırılmış iletişim, hastalık şiddetine uygun personel/ünite yerleştirmesi, arrest sonrası öğrenme incelemeleri ve ulusal kardiyak arrest denetimine katılım sağlayın. ${L01('2, 11')}</li>
  </ul>`)}

  ${oneri(2, 'Hastane dışı ani kardiyak ölümün (OHCA/SCD) önlenmesi', 'ERC Klinik Uygulama Önerisi · ESC Senkop/Aritmi Uyumu', `<ul>
    <li><strong>SCD epidemiyolojisi ve uyarı belirtileri:</strong> SCD olgularının %80’inden koroner kalp hastalığı (KKH), %10–15’inden iskemik olmayan kardiyomiyopatiler sorumludur; gençlerde ise kalıtsal kalp hastalıkları, doğumsal anomaliler, miyokardit ve madde kullanımı öne çıkar. ${L01('6, 11')}</li>
    <li><strong>Gençlerde senkop ve aile taraması:</strong> Özellikle egzersiz, oturma veya sırtüstü pozisyonda senkop, göğüs ağrısı, çarpıntı gibi aritmik/iskemik belirtiler mutlaka araştırılmalıdır; aritmik senkoplu genç erişkinlere EKG, ekokardiyografi, 24 saat EKG ve egzersiz testi içeren uzman kardiyoloji değerlendirmesi yapılmalıdır. ${L01('6')} Genç SCD kurbanlarının aile bireyleri veya kalıtsal risk taşıyanlar uzman klinikte sistematik taranmalı ve güncel ESC kılavuzları izlenmelidir. ${L01('6, 12')}</li>
  </ul>`)}

  ${oneri(3, 'IHCA, OHCA sistem tedavisi, TOR, brifing ve düşük kaynaklı ortamlar', 'ERC Önerileri & ILCOR Koşullu / Zayıf Öneriler (Düşük–Çok Düşük Kesinlik)', `<ul>
    <li><strong>IHCA ekip ve çağrı standardı:</strong> ALS’yi hemen başlatın; hedefler arresti tanıma, hemen KPR, şoklanabilir ritimde <strong>&lt;3 dakika</strong> içinde defibrilasyon, şoklanamazda hızlı adrenalin ve geri döndürülebilir neden tedavisidir. ${L01('6')} Standart <strong>2222</strong> "Kardiyak Arrest Çağrı" numarası, anında yanıt ekibi, liderlik/ekip eğitimli ALS sertifikalı üyeler, vardiya başı ekip rol paylaşımı toplantısı ve standardize donanım kullanın. ${L01('6, 15')}</li>
    <li><strong>Resüsitasyonu sonlandırma (TOR) sınırları:</strong> TOR kuralları IHCA’da resüsitasyonu durdurmak için <strong>tek başına strateji</strong> olarak kullanılmamalıdır (<em>ILCOR: UN10 kuralına karşı güçlü öneri, çok düşük kanıt</em>). ${L01('6, 15')} OHCA’da EMS sistemleri yerel yasal–kültürel bağlama göre doğrulanmış TOR ölçütlerini kullanmayı düşünebilir (<em>ILCOR koşullu öneri, çok düşük kanıt</em>); travmatik olmayan OHCA erişkinleri yerel protokole göre kardiyak arrest merkezine taşınmak üzere değerlendirilir; EMS personelinin resüsitasyon maruziyeti izlenir ve düşükse giderilir (<em>zayıf öneri, çok düşük kanıt</em>). ${L01('6, 16–17')}</li>
    <li><strong>Veri temelli brifing ve düşük kaynaklar:</strong> KPR kalitesini ve sonuçları iyileştirmek için kurtarıcılara performans odaklı, veri temelli brifing uygulayın (<em>zayıf öneri, çok düşük kanıt</em>). ${L01('6, 17')} Düşük kaynaklı veya kısıtlı ortamlarda kılavuzlar kaynaklara göre uyarlanır; önleme, erken ilk yardım ve temel/ileri iki kademeli yaklaşım en güvenli stratejidir. ${L01('3, 6')}</li>
  </ul>`)}

  ${oneri(4, 'KPR ilişkili bilinç ve kontrolsüz DCD', 'ILCOR İyi Uygulama Beyanları (Good Practice Statements) & ERC Uzlaşı', `<ul>
    <li><strong>KPR ilişkili bilinç (ROSC olmadan):</strong> KPR sırasında bilinci açık kalan hastalarda ağrı ve sıkıntıyı önlemek için küçük dozlarda sedatif veya analjezik ilaçlar (ya da her ikisi; ör. yoğun bakım/lokal protokole göre küçük doz <strong>fentanil, ketamin ve/veya midazolam</strong>) düşünülebilir. ${L01('3, 6, 17')} Bilinçli hastalara <strong>tek başına nöromüsküler bloker (NMB) kesinlikle verilmemelidir</strong>. ${L01('3, 6')}</li>
    <li><strong>Kontrolsüz dolaşım ölümü sonrası organ bağışı (uDCD):</strong> ROSC sağlanamadığında, yerleşik programın ve yasal/yerel protokolün bulunduğu merkezlerde kontrolsüz DCD düşünülebilir. ${L01('10')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt01-algoritma">
  <h2>2025 ALS algoritması ve defibrilasyon stratejisi</h2>
  <p class="intro">Şekil 2’deki ERC 2025 ALS algoritmasının kalbinde yüksek kaliteli kesintisiz göğüs basısı ve etkili ventilasyon, şoklanabilir ritimde hızlı ilk şok ile dirençli VF’de doğru ped yerleşimi + AP vektör değişikliği, şoklanamazda ise derhal adrenalin ve 4H–4T nedenlerinin tedavisi yer alır. ${L01('5, 7')}</p>

  <ul>
    <li><strong>İlk değerlendirme:</strong> Yanıtsız ve normal solumayan hastada yardım çağırın, 30:2 KPR başlatın ve defibrilatörü bağlayın. ${L01('5')}</li>
    <li><strong>Şok sonrası ilaçlar:</strong> VF/nabızsız VT’de üçüncü şoktan sonra adrenalin 1 mg ve amiodaron 300 mg verilir. Beşinci şoktan sonra ek amiodaron dozu 150 mg’dır. ${L01('5, 8')}</li>
  </ul>
  ${sekil('als', 'Arrest sürerken ritim hangi tedavi yolunu belirler?', `Spontan dolaşım geri dönerse arrest döngüsünden çıkılarak ABCDE değerlendirmesine geçilir. ${L01('5')}`)}

  ${oneri(5, 'AED vs manuel defibrilasyon ve defibrilasyon stratejisi', 'ERC Önerileri · ILCOR Zayıf–Çok Düşük Kanıt (Strateji, Peds, DSD)', `<ul>
    <li><strong>AED ve manuel defibrilatör geçişi:</strong> Manuel defibrilatör yalnızca arrest ritmini <strong>5 saniye içinde</strong> hızlı–doğru tanıyabilen ve bası kesintisini <strong>&lt;5 saniye</strong> tutabilen kurtarıcılarca kullanılmalıdır; ALS sağlayıcıları hem AED hem manuel cihazda yetkin olmalı, olayda AED varsa komutlarını izleyip 2 dakikalık KPR döngüsü içinde manuele geçmelidir. ${L01('3, 6–7')}</li>
    <li><strong>Minimal kesinti ve ince VF:</strong> Defibrilatör şarj edilirken göğüs basısına devam edilir; şok öncesi ve sonrası duraklama &lt;5 sn tutulup hemen basıya dönülür. Herhangi bir amplitüddeki <strong>VF (ince VF dahil)</strong> hemen şoklanmalıdır. ${L01('3, 7')} Bilinç, amaçlı hareket, arter dalgası ve ETCO₂ yükselişi gibi kombine ROSC bulguları varsa ritim/nabız kontrolü için bası durdurulabilir; hareket artefaktı süzen cihazlarda altta asistoli görünüyorsa ritim kontrolü için durmaya gerek yoktur (<em>ILCOR artefakt filtreleme rutin kullanımına karşı zayıf öneri, çok düşük kanıt</em>). ${L01('7, 23')}</li>
    <li><strong>Yangın güvenliği ve mekanik KPR:</strong> Oksijen maskesi, nazal kanül veya balon-maske göğüsten çıkarılıp <strong>en az 1 m uzağa</strong> konur; ventilatör devresi egzozu göğüsten uzağa yönlendirilir ve SGA/ETT’ye bağlı devre ayrılmaz. ${L01('7')} Mekanik KPR cihazı çalışırken manuel şok basıyı durdurmadan güvenle verilebilir; ancak manuel bası sürerken eldivenle dahi asla şok verilmez. ${L01('7')}</li>
    <li><strong>Ped yerleşimi (Şek. 4–5):</strong> Önceden şarj etme basısız süreyi azaltmak için kabul edilebilir. ${L01('7')} Kendinden yapışkanlı pedler kaşıklara tercih edilir (kaşık kullanılıyorsa sıkı bası uygulanır). Başlangıç seçimi <strong>antero-lateral</strong> yerleşimdir; apikal (lateral) pedin koltuk altı <strong>mid-aksiller hatta</strong> doğru konumlandığından emin olunur. ${L01('3, 7, 20')} Yüzüstü (prone) pozisyonda <strong>bi-aksiller</strong> veya alternatif yerleşim düşünülür. ${L01('7')}</li>
    <li><strong>Enerji düzeyleri ve ardışık şok:</strong> Tek şok ardından 2 dk KPR uygulanır; yalnızca kateterizasyon laboratuvarı veya yüksek bağımlılıklı alanda tanıklı–monitörize VF/pVT başlangıcında defibrilatör hazırsa <strong>en fazla 3 ardışık şok</strong> (stacked shocks) düşünülebilir (adrenalin/amiodaron için ilk 3 ardışık şok tek ilk şok sayılır). ${L01('7, 29')} Doğrusal/kesik üstel bifazikte ilk şok <strong>en az 150 J</strong>, darbeli bifazikte <strong>130–150 J</strong>’dür; yanıt yoksa sonraki şoklarda enerji artırılabilir (cihaz ayarı bilinmiyorsa en yüksek ayar seçilir; obezlerde standart enerji verilir). ${L01('7, 22')}</li>
    <li><strong>Dirençli VF (≥3 şok) ve DSD:</strong> DOSE VF çalışmasındaki metodolojik/pratik sınırlamalar ve kısıtlı kanıt nedeniyle ERC 3 başarısız şok sonrasında doğru AL ped kontrolünün ardından taze pedlerle <strong>antero-posterior (AP) vektör değişikliği</strong> düşünülmesini önerir (ön ped sternum solunda meme dokusundan kaçarak, arka ped sol skapula medyalinde); iki defibrilatörlü <strong>çift sıralı defibrilasyonun (DSD) rutin kullanımını önermez</strong> (<em>ILCOR: DSD veya vektör değişimi zayıf/düşük–çok düşük</em>). ${L01('3–4, 7, 23')} VF dalga formu analizinin (amplitüd vb.) şok zamanlamasını belirlemede şimdilik yeri yoktur. ${L01('8')}</li>
    <li><strong>Aktif boşalan ICD / kalp pili hastaları (Şek. 6–7):</strong> Hastaya dış bası yaparken ICD deşarjı olursa kurtarıcılar eldivenle bile kollarında anlamlı şok hissedebilir; ICD aritmiyi sonlandıramazsa ped/kaşık cihaz kutusundan <strong>&gt;8 cm uzağa</strong> yerleştirilerek konvansiyonel şok verilir; ICD uygunsuz şok veriyorsa üzerine <strong>mıknatıs</strong> koymak şokları geçici durdurur ancak pacing’i kapatmaz. ${L01('7–8, 24')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt01-havayolu">
  <h2>Hava yolu, ventilasyon, kapnografi ve intra-arrest POCUS</h2>
  <p class="intro">KPR sırasında temel hava yolu teknikleriyle başlanıp kurtarıcının becerisine göre ileri yöntemlere basamaklı geçilir; i-gel laringeal tüpe tercih edilir, özofagus entübasyonunu dışlamada sürekli dalga kapnografisi zorunludur ve POCUS kompresyon kesintisi yaratmadan &lt;10 saniyelik kliplerle yürütülür. ${L01('4, 8–9, 25–26, 34')}</p>

  <ul>
    <li><strong>İleri hava yolu:</strong> Trakeal tüpün yerini sürekli dalga kapnografisiyle doğrulayın. ${L01('8')}</li>
    <li><strong>Ventilasyon:</strong> İleri hava yolu sağlandığında basıları kesmeden dakikada 10 soluk verin. Supraglottik hava yolunda kaçak ventilasyonu yetersiz kılıyorsa 30:2’ye dönün. ${L01('8')}</li>
  </ul>
  ${sekil('havayolu', 'Balon-maske ile ventilasyon', `Maske kaçağında veya hava yolunu açık tutmak güçse iki kişilik teknik kullanılır. ${L01('8, 25')}`)}

  ${oneri(6, 'Hava yolu yönetimi, mekanik ventilasyon ve oksijenasyon', 'ERC Önerileri · ILCOR Zayıf/Düşük–Orta Kanıt & İyi Uygulama Beyanı', `<ul>
    <li><strong>Basamaklı yaklaşım ve BVM:</strong> KPR sırasında temel tekniklerden (baş-çene / çene itme; orofarengeal/nazofarengeal airway) başlanarak basamaklı ilerlenir (<em>ILCOR: BVM veya ileri hava yolu stratejisi; zayıf öneri, düşük–orta kanıt; OHCA’da düşük ETT başarısında SGA zayıf/düşük; yüksek ETT başarısında veya IHCA’da SGA veya ETT zayıf/çok düşük</em> — AIRWAYS-2’de mRS ≤3 %6,4 vs %6,8 farksız, PART’ta laringeal tüpte 72 sa %18,2 vs %15,3 ancak ETT başarısı %51). ${L01('8, 25')} Her soluk <strong>~1 saniye</strong> içinde normal göğüs kabarması sağlayacak hacimde verilir; maske kaçağını önlemek için gerekirse <strong>iki kişilik BVM</strong> tekniği uygulanır; balon-maskeyle 30:2 oranı ya da durmaksızın bası sırasında pozitif basınçlı ventilasyon kabul edilir (<em>ILCOR güçlü öneri, yüksek kanıt</em>). ${L01('4, 8, 26')}</li>
    <li><strong>SGA (i-gel) ve Trakeal Entübasyon (ETT):</strong> SGA kullanıldığında <strong>i-gel</strong> laringeal tüpe tercih edilir (daha yüksek başarı ve taburculuk). ${L01('4, 8, 25')} Trakeal entübasyonu yalnızca yüksek başarı oranına sahip (uzman uzlaşısı: <strong>≤2 girişimde &gt;%95 başarı</strong>) uygulayıcılar, sürekli dalga kapnografisi kullanarak ve göğüs basısına <strong>&lt;5 saniye</strong> ara vererek denemelidir; video laringoskopi hazırsa direkt laringoskopiye tercih edilir. ${L01('8, 25')} Krikoid bası (Sellick) ventilasyonu bozabildiğinden <strong>önerilmez</strong> (<em>uzman uzlaşısı</em>). ${L01('28')} Standart teknikler başarısız olursa eğitimli kurtarıcı <strong>cerrahi krikotiroidotomi</strong> uygular (<em>iyi uygulama beyanı</em>). ${L01('8, 28')}</li>
    <li><strong>Sürekli kompresyon ve ventilatör ayarları:</strong> ETT veya SGA yerleştirildikten sonra göğüs basısına ara vermeden <strong>dakikada 10 soluk</strong> verilir (SGA’da aşırı kaçak ventilasyonu bozarsa 30:2 oranıyla duraklanır). ${L01('8, 26')} Mekanik ventilatör kullanılıyorsa hacim kontrollü (veya basınç regülasyonlu) modda şu ayarlar seçilir: tidal hacim <strong>6–8 mL/kg</strong> (öngörülen vücut ağırlığı) veya görünür göğüs hareketi, <strong>maksimum FiO₂</strong>, solunum hızı <strong>10/dk</strong>, inspiratuvar süre <strong>1–1,5 sn</strong> (Tablo 1) / 1–2 sn (metin), PEEP <strong>0–5 cmH₂O</strong>, tepe basınç alarmı <strong>60–70 cmH₂O</strong> ve akış/inspiratuvar tetik <strong>kapalı</strong>; etkili değilse manuel ventilasyona geçilir. ${L01('4, 8, 26')}</li>
    <li><strong>Oksijen titrasyonu:</strong> KPR sırasında olası en yüksek FiO₂ verilir; ROSC sonrasında güvenilir SpO₂ veya arter kan gazı alınır alınmaz FiO₂ azaltılarak <strong>SpO₂ %94–98</strong> (PaO₂ <strong>10–13 kPa / 75–100 mmHg</strong>) hedeflenir (koyu ten tonlarında nabız oksimetrisinin satürasyonu olduğundan yüksek gösterebileceği unutulmamalıdır). ${L01('8, 25–26')}</li>
  </ul>`)}

  ${oneri(7, 'Dalga kapnografisi ve intra-arrest POCUS', 'ERC önerileri', `<ul>
    <li><strong>Sürekli dalga kapnografisi:</strong> Özofageal trakeal tüp yerleşimini dışlamak için sürekli ETCO₂ dalgası zorunludur; ayrıca KPR kalitesini izlemek ve ROSC’u (diğer klinik/fizyolojik bulgularla birlikte) tanımak için kullanılır, ancak yalnızca düşük bir ETCO₂ değeri tek başına resüsitasyonu durdurma kararı için kullanılmamalıdır. ${L01('4, 8–9')}</li>
    <li><strong>İntra-arrest POCUS:</strong> Yalnızca deneyimli operatörlerce, basılara ek veya uzamış (&lt;10 sn video klipsi kaydedip bası sürerken yorumlama) kesinti yaratmadan uygulanmalıdır; kardiyak tamponad, tansiyon pnömotoraks ve hipovolemiyi tanımaya yardım eder. ${L01('9, 30, 34')} Ancak arrest sırasında <strong>izole sağ ventrikül (RV) genişlemesi tek başına pulmoner emboli tanısı için kullanılmamalı</strong> ve miyokard kontraktilite yokluğu da tek başına KPR’ı sonlandırma göstergesi sayılmamalıdır. ${L01('9')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt01-ilac">
  <h2>Damar yolu, ilaçlar, yüksek izlemli KPR ve ileri destek (ECPR)</h2>
  <p class="intro">ERC 2025’te periferik IV yol ilk tercihtir; adrenalin güçlü öneriyle sürerken kalsiyum, NaHCO₃ ve steroidler rutin dışına çıkarılmış, ameliyathane/YBÜ gibi yüksek izlemli ortamlarda ise fizyoloji hedefli titrasyon tanımlanmıştır. ${L01('4, 8–9, 29–35')}</p>

  <ul>
    <li><strong>Erişim sırası:</strong> Önce IV erişimi deneyin. İki girişimde hızla sağlanamazsa IO erişimi düşünün. ${L01('8')}</li>
    <li><strong>Adrenalin:</strong> Standart ALS’de ilk doz şoklanamaz ritimde mümkün olan en erken zamanda, şoklanabilir ritimde üçüncü şoktan sonra verilir. Tekrar aralığı 3–5 dakikadır. ${L01('8')}</li>
  </ul>
  ${sekil('ilac', 'Önce IO veya önce IV erişim sağlandığında sonuçlar nasıl değişiyor?', `Kare etki tahminini, yatay çizgi %95 güven aralığını gösterir. OR = 1 iki stratejide sonucun odds değerinin eşit olduğu noktadır. ${L01('28–29')}`)}

  ${oneri(8, 'Damar yolu, vazopressörler ve antiaritmikler', 'ILCOR GRADE Dereceleri & ERC Klinik Önerileri', `<ul>
    <li><strong>IV önce, 2 deneme sonra IO:</strong> İlaç uygulaması için önce IO yerine <strong>IV erişim</strong> denenir (<em>meta-analizde IO-öncelikli strateji kalıcı ROSC olasılığını azaltmıştır: OR 0,89, %95 GA 0,80–0,99, orta kanıt; 30 gün sağkalım OR 0,99</em>); <strong>iki IV girişimi</strong> hızla başarılamazsa alternatif olarak IO yol düşünülebilir ve ilaçlar küçük sıvı bolusuyla (ör. 20 mL) veya yavaş infüzyonla yıkanır. ${L01('4, 8, 29, 31')}</li>
    <li><strong>Adrenalin (Güçlü öneri, düşük kanıt):</strong> PARAMEDIC2 çalışması 1 mg adrenalinin ROSC, hastane yatışı ve 12 aya kadar sağkalımı iyileştirdiğini göstermiştir (iyi nörolojik sonuç belirsiz). ${L01('29')} Şoklanamaz ritimde (NEA/asistoli) mümkün olan <strong>en kısa sürede 1 mg İV/İO</strong> (<em>güçlü/çok düşük</em>), şoklanabilir ritimde <strong>3. şoktan sonra 1 mg</strong> (<em>zayıf/çok düşük</em>) verilip ALS sürdükçe <strong>3–5 dakikada bir</strong> yinelenir; yüksek doz adrenalin veya <strong>vazopressin</strong> desteklenmez. ${L01('8, 29')} (İM 5 mg adrenalin araştırma aşamasındadır.) ${L01('29')}</li>
    <li><strong>Amiodaron ve Lidokain (Zayıf öneri, düşük kanıt):</strong> ALPS çalışması ve 2024 CoSTR güncellemesi ışığında dirençli/tekrarlayan VF/pVT’de (ardışık veya aralıklı toplam) <strong>3. şok sonrası 300 mg İV amiodaron</strong> ve <strong>5. şok sonrası ek 150 mg İV</strong> verilir. ${L01('8, 29–30')} Amiodaron yoksa veya yerel kararla tercih edilmişse <strong>100 mg İV lidokain</strong> (5. şok sonrası <strong>ek 50 mg</strong>) alternatiftir. ${L01('8, 30')} Rutin magnezyum önerilmez (<em>zayıf/çok düşük</em>); beta-bloker (landiolol/esmolol), sotalol, bretilyum veya ROSC sonrası profilaktik antiaritmik için kanıt yetersizdir. ${L01('29–30')}</li>
  </ul>`)}

  ${oneri(9, 'Trombolitik, sıvı ve rutin dışı ilaçlar (Ca²⁺, NaHCO₃, steroid)', 'ERC & ILCOR Önerileri', `<ul>
    <li><strong>Trombolitikler (Zayıf/çok düşük kanıt):</strong> Yalnızca arrest nedeni şüpheli veya doğrulanmış <strong>pulmoner emboli (PE)</strong> ise acil trombolitik düşünülür; verildiğinde seçilmiş olgularda KPR <strong>60–90 dakika</strong> sürdürülür. ${L01('8, 30')}</li>
    <li><strong>Sıvı tedavisi:</strong> Yalnızca arrest <strong>hipovolemi</strong> kaynaklıysa veya POCUS/öykü hipovolemi düşündürüyorsa izotonik salin veya dengeli kristalloid verilir; rutin büyük hacimli sıvı infüzyonundan kaçınılır. ${L01('8, 30–31')}</li>
    <li><strong>Kalsiyum, NaHCO₃ ve Kortikosteroidler:</strong> 391 hastalık COCA RKÇ’sinde zarar sinyali nedeniyle rutin kalsiyum önerilmez (<em>OHCA: güçlü öneri/orta kanıt; IHCA: zayıf/düşük</em>; hiperkalemi şüphesinde ILCOR kanıtı yetersizdir). ${L01('4, 8, 31')} Rutin sodyum bikarbonat önerilmez (<em>OHCA zayıf/düşük; IHCA zayıf/çok düşük</em>). ${L01('8, 31')} Tek başına veya vazopressinle kombine kortikosteroidlerin (<em>ILCOR, vazopressin + kortikosteroid eklenmesine karşı</em>) klinik çalışma dışında rutin kullanımı önerilmez. ${L01('4, 8, 31')}</li>
  </ul>`)}

  ${oneri(10, 'Yüksek izlemli ortamda (fizyoloji kılavuzlu) KPR ve cihaz/ekstrakorporeal destek', 'ERC 2025 Yeni Bölümü & ILCOR Zayıf Önerileri', `<ul>
    <li><strong>Yüksek izlemli ortamlar (ameliyathane, YBÜ, kateter laboratuvarı):</strong> NAP7’ye göre intraoperatif arrest insidansı 10.000’de 3’tür (%78 ROSC, yalnız %13 şoklanabilir; tetikleyiciler: nabızsızlık %57, ağır hipotansiyon %47, ETCO₂ düşüşü %25). ${L01('31')} Ani ETCO₂ düşüşü arrest veya çok düşük debi habercisidir; invazif arter izleminde müdahaleye karşın <strong>SKB &lt;50 mmHg</strong> kalırsa göğüs basısına başlanması düşünülmelidir. ${L01('4, 8, 31')} Sürekli arteriyel izlemi olan erişkinlerde başlangıçta 1 mg bolus yerine küçük artışlarla <strong>50–100 µg İV adrenalin</strong> titrasyonu önerilir (1 mg yanıtsızsa ekstravazasyon dışlanıp 3–5 dk’da bir 1 mg’a geçilir); pragmatik fizyoloji hedefleri <strong>diyastolik kan basıncı 30 mmHg</strong> ve <strong>ETCO₂ 25 mmHg (3,3 kPa)</strong>’dır. ${L01('4, 8–9, 31–32')}</li>
    <li><strong>Mekanik KPR, REBOA ve Soğutma:</strong> Mekanik göğüs basısı yalnız yüksek kaliteli manuel bası pratik değilse veya uygulayıcı güvenliğini tehlikeye atıyorsa (ör. nakil, PKI, EKMO) eğitimli ekiplerce düşünülür. ${L01('9, 34–35')} <strong>REBOA</strong> klinik çalışma dışında rutin önerilmez; <strong>intra-arrest soğutma</strong> da (4 RKÇ n=2305 fark yok) şiddetli hipertermi dışında önerilmez. ${L01('9, 35')}</li>
    <li><strong>ECPR (Zayıf öneri; OHCA düşük, IHCA çok düşük kanıt):</strong> ARREST, Prague OHCA, INCEPTION ve EROCA çalışmalarının ışığında konvansiyonel KPR ile ROSC sağlanamayan seçilmiş IHCA ve OHCA hastalarında uygulanabildiği merkezlerde kurtarma tedavisi olarak düşünülebilir (~%10 OHCA adayı). ${L01('9, 35')} Ortak seçim ölçütleri: 3 başarısız şok veya şoklanamazda 10 dk refrakter arrest; genç yaş (üst sınır <strong>50–75 yaş</strong>), kırılganlık/majör komorbidite olmaması, tanıklı arrest ve hemen KPR (<strong>no-flow ≤5 dk</strong>), başlangıç şoklanabilir veya NEA ritmi ve kısa düşük akım süresi. ${L01('35–36')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt01-aritmi">
  <h2>Peri-arrest taşiaritmiler (Şek. 8) ve bradikardi (Şek. 9)</h2>
  <p class="intro">2025 kılavuzu "taşikardiler" bölümünü "taşiaritmiler" olarak yenileyerek yaşamı tehdit eden 4 bulguyu ve ROSC hemen sonrası instabil aritmilerde R dalgasına senkronize elektriksel kardiyoversiyonu ön plana çıkarmıştır. ${L01('4, 9–10, 36–38')}</p>

  <ul>
    <li><strong>Senkronize şok:</strong> Başlangıç enerjisi atriyal fibrilasyonda cihazın en yüksek çıkışı, flutter veya paroksismal SVT’de 70–120 J, nabızlı VT’de 120–150 J’dür. ${L01('9–10')}</li>
    <li><strong>Bradikardi:</strong> Atropin uygun hastada 500 µg IV başlanır, gerekirse 3–5 dakikada bir toplam 3 mg’a kadar tekrarlanır. Kalp naklinde veya geniş QRS ile yüksek dereceli AV blokta atropinden kaçının. ${L01('10, 38')}</li>
  </ul>
  ${sekil('aritmi', 'Taşiaritmi ve bradikardide tedaviyi değiştiren kararlar', `Taşiaritmi dalı anormal kaynaklı ritimler içindir. Sinüs taşikardisinde altta yatan nedeni tedavi edin. ${L01('37–38')}`)}

  ${oneri(11, 'Peri-arrest taşiaritmiler (Şekil 8)', 'ERC Algoritması & ESC Uyumu', `<ul>
    <li><strong>İlk ABCDE ve 4 yaşamı tehdit eden bulgu:</strong> SpO₂ &lt;%94 ise O₂ ver, monitörize et, IV yol aç, 12 derivasyonlu EKG çek, nedeni tedavi et; yaşamı tehdit eden bulgular — <strong>(1) Şok (SKB &lt;90 mmHg + hipoperfüzyon), (2) Senkop, (3) Ağır kalp yetmezliği (akciğer ödemi / JVP↑), (4) Miyokard iskemisi</strong> veya ROSC hemen sonrası aritmi — varsa tercih <strong>R dalgasına senkronize elektriksel kardiyoversiyondur</strong> (≤3 deneme; bilinci açıkta hemodinamik kötüleşme riskine dikkatle anestezi/sedasyon). ${L01('9, 37')}</li>
    <li><strong>Başlangıç şok enerjileri ve yanıtsız instabil hasta:</strong> Atriyal fibrilasyonda artırmak yerine <strong>başlangıçta maksimum çıkış</strong> mantıklıdır; atriyal flutter ve PSVT’de <strong>70–120 J</strong> (sonra basamaklı↑); nabızlı VT’de <strong>120–150 J</strong> verilir. ${L01('9')} Başarısızsa <strong>amiodaron 300 mg İV (10–20 dk)</strong> veya <strong>prokainamid 10–15 mg/kg (maks 1 g, 20 dk)</strong> sonrası şok yinelenir (amiodaron yüklemesini 24 saatte 900 mg infüzyon izleyebilir). ${L01('9, 37')} Sinüs taşikardisi bu algoritmaya dahil değildir; hızı ilaç/şokla değil altta yatan nedeni düzelterek yönetin. ${L01('37')}</li>
    <li><strong>Stabil dar QRS (&lt;0,12 sn):</strong> <em>Düzenli</em> ise vagal manevra → etkisizse (preeksitasyon yoksa) hızlı İV bolus <strong>adenozin 6 mg → 12 mg → 18 mg</strong> → etkisizse verapamil veya beta-bloker → etkisizse senkronize şok. ${L01('37')} <em>Düzensiz</em> (olasılıkla AF) ise LVEF &gt;%40 beta-bloker/verapamil/diltiazem/digoksin; <strong>LVEF &lt;%40</strong> ise kalp hızını &lt;110/dk tutmak için en düşük doz beta-bloker ve gerekirse digoksin (akut instabil+ağır LVEF↓’de amiodaron); &gt;24 saatlik AF’de antikoagülasyon düşünülür. ${L01('10, 37')}</li>
    <li><strong>Stabil geniş QRS (≥0,12 sn):</strong> <em>Düzenli</em> VT veya yapısal kalp hastalığında yüksek sedasyon riski yoksa (ESC uyumlu) <strong>senkronize kardiyoversiyon</strong> önerilir; sedasyon riskliyse <strong>prokainamid 10–15 mg/kg (20 dk)</strong> veya kontrendike/yoksa <strong>amiodaron 300 mg İV (10–60 dk + 900 mg/24 sa)</strong> verilir. ${L01('9, 36–37')} <em>Düzensiz</em> preeksitasyonlu AF’de prokainamid veya kardiyoversiyon; <strong>QT uzamalı polimorfik VT (Torsades)</strong>’de tetikleyicileri kaldırıp <strong>İV Mg²⁺ 8 mmol (10 dk)</strong> + hız artışı (isoprenalin/geçici pacing) verilir ve <strong>amiodarondan kaçınılır</strong>. ${L01('36–37')}</li>
  </ul>`)}

  ${oneri(12, 'Peri-arrest bradikardi (Şekil 9)', 'ERC Algoritması', `<ul>
    <li><strong>Yaşamı tehdit eden bulgu varsa ilk basamak:</strong> <strong>Atropin 500 µg İV (İO)</strong> verilir ve yanıt yetersizse <strong>3–5 dakikada bir toplam en fazla 3 mg</strong> olacak şekilde tekrarlanır. ${L01('10, 38')}</li>
    <li><strong>Asistoli riski ölçütleri:</strong> Yaşamı tehdit eden bulgu yoksa bile şu 4 asistoli riskinden biri varsa geçici önlemlere geçilir: (1) yakın zamanda asistoli, (2) Mobitz Tip II AV blok, (3) geniş QRS’li tam kalp bloku, (4) <strong>&gt;3 saniye</strong> ventriküler duraklama; hiçbiri yoksa izlenir. ${L01('38')}</li>
    <li><strong>İkinci basamak ilaçlar, kontrendikasyonlar ve pacing:</strong> Atropin etkisizse <strong>isoprenalin (5 µg/dk başlangıç)</strong> veya <strong>adrenalin (2–10 µg/dk)</strong> infüzyonu, alternatif ilaçlar (dopamin; BB/KKB zehirlenmesinde <strong>glukagon</strong>; atropin yerine glikopirolat) ve/veya <strong>transkütan pacing</strong> köprü olarak uygulanıp erken <strong>transvenöz pacing</strong> hazırlanır. ${L01('10, 38')} <strong>Kalp nakli hastalarında atropin KESİNLİKLE verilmemelidir</strong> (yüksek derece AV blok veya sinüs arrestine yol açabilir); kalp nakli ve omurilik yaralanmasında yavaş İV <strong>aminofilin 100–200 mg</strong> düşünülür; geniş QRS’li yüksek dereceli AV blokta da atropin etkisizdir ve bloku kötüleştirebilir. ${L01('10')} İlaç yanıtı yoksa ve pacing hazır değilse beklerken <strong>yumruk pacing (fist pacing)</strong> denenebilir; asistoli tanısında pacing yanıtı verebilecek <strong>P dalgaları</strong> açısından EKG mutlaka kontrol edilir. ${L01('10')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt01-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">ERC 2025 Erişkin ALS kılavuzunun damar yolu, defibrilasyon, hava yolu/ventilasyon, ilaç GRADE önerileri, yüksek izlemli KPR ve peri-arrest aritmi ilkeleri üzerine 3 adet beşli doğru–yanlış sorusu.</p>
  <div data-viz="mtf" data-q="lt01-1"></div>
  <div data-viz="mtf" data-q="lt01-2"></div>
  <div data-viz="mtf" data-q="lt01-3"></div>
</section>

<section class="wrap blk ders-sec" id="lt01-p2">
  <h2>Part II · SOE 3 · İntraoperatif yüksek izlemli KPR ve dirençli VF</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Koroner baypas sonrası kardiyotorasik yoğun bakım ünitesinde mekanik ventilatörde ve invazif arter kateteriyle izlenen 64 yaşındaki bir hastada sistolik kan basıncı vazopressör desteğine rağmen 44 mmHg’ya düşüp nabızsız elektriksel aktiviteye ilerlemekte, ETCO₂ değeri ani olarak 11 mmHg’ya inmekte ve 2 dakika sonra ritim ventriküler fibrilasyona dönmektedir. ERC 2025 kılavuzuna göre göğüs basısı eşiği, başlangıç adrenalin stratejisi, mekanik ventilatör ayarları, dirençli VF defibrilasyon yaklaşımı ve kalsiyum/bikarbonat kullanımı hakkındaki yönetiminizi açıklayın.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Yüksek izlemli KPR başlatma ve başlangıç adrenalin:</strong> İnvazif arter izleminde SKB müdahalelere karşın &lt;50 mmHg kaldığından göğüs basısına başlanır (ani ETCO₂ düşüşü düşük debi/arrest bulgusudur). İlk anda tam 1 mg yerine küçük artışlarla <strong>50–100 µg İV adrenalin</strong> titrasyonu önerilir (1 mg toplam yanıtsızsa ekstravazasyon dışlanıp 3–5 dk’da bir 1 mg’a geçilir); fizyoloji hedefleri DKB <strong>30 mmHg</strong> ve ETCO₂ <strong>25 mmHg</strong>’dır. ${L01('4, 8–9, 31–32')}</li>
    <li><strong>Mekanik ventilatör ayarları ve ETT kontrolü:</strong> Hasta entübe olduğundan sürekli dalga kapnografisi ile tüp yeri ve KPR kalitesi izlenir; ventilatör hacim kontrollü modda TV <strong>6–8 mL/kg</strong> PBW, maks FiO₂, hız <strong>10/dk</strong>, I-zamanı 1–1,5 sn, PEEP <strong>0–5 cmH₂O</strong>, tepe basınç alarmı <strong>60–70 cmH₂O</strong> ve akış tetik kapalı olarak ayarlanır. ${L01('4, 8, 26')}</li>
    <li><strong>Defibrilasyon, dirençli VF ve ilaç zamanlaması:</strong> Antero-lateral pedlerle ≥150 J bifazik şok (&lt;5 sn duraklama; O₂ egzozu göğüsten uzak) uygulanır; 3 başarısız şok sonrası amiodaron <strong>300 mg İV</strong> (5. şokta +150 mg) verilir ve doğru AL yerleşimi doğrulanarak <strong>antero-posterior vektör değişikliği</strong> düşünülür, çift sıralı defibrilasyon (DSD) rutin uygulanmaz. ${L01('3–4, 7–8')}</li>
    <li><strong>Rutin kalsiyum / bikarbonat reddi ve ROSC hedefleri:</strong> Çok özgül bir endikasyon yoksa rutin kalsiyum veya sodyum bikarbonat verilmez; ROSC sonrası FiO₂ SpO₂ <strong>%94–98</strong>’e titre edilir, 12-EKG ve gerekirse acil POCUS (&lt;10 sn klips) ile geri döndürülebilir nedenler taranır. ${L01('5, 8–9, 31')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> ERC 2025 ALS algoritmasının (Şek. 2) şoklanabilir ve şoklanamaz kollarını, yüksek izlemli fizyoloji hedeflerini ve 3. / 5. şok ilaç–vektör zamanlamasını şematize edin. ${L01('5, 7–9')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> Sınav yöneticisi şu soruları sorabilir: (1) Kalp nakli yapılmış bir hastada hemodinamik olarak instabil bradikardi gelişirse neden atropin yerine aminofilin tercih edilir? ${L01('10')} (2) Ameliyathanede ETT ile karşılaştırıldığında SGA seçildiğinde ERC 2025 neden i-gel’i önerir? ${L01('4, 8, 25')} (3) KPR sırasında bilinci açılan (CPR-induced consciousness) hastada nasıl bir farmakolojik yaklaşım izlenir? ${L01('3, 6')}</div>
</section>

<section class="wrap blk ders-sec" id="lt01-ozet">
  <h2>Özet · Akılda kalacak öneriler</h2>
  <ul class="ozet">
    <li><strong>Önce IV erişim:</strong> Erişkin arrestte önce periferik IV denenir; yalnızca 2 IV girişimi hızla başarılamazsa IO yola geçilir. ${L01('4, 8, 29')}</li>
    <li><strong>Doğru ped ve dirençli VF:</strong> AL yerleşimde apikal ped mid-aksiller hatta olmalı; ≥3 başarısız şokta DSD yerine <strong>antero-posterior vektör değişikliği</strong> düşünülür (≥150 J bifazik, &lt;5 sn duraklama). ${L01('3, 7, 23')}</li>
    <li><strong>Hava yolu ve ventilatör:</strong> SGA’da <strong>i-gel</strong> tercih edilir; ETT yeri sürekli dalga kapnografisi ile doğrulanır; ventilatörde VC 6–8 mL/kg, 10/dk, PEEP 0–5, alarm 60–70 ve akış tetik kapalıdır. ${L01('4, 8, 25–26')}</li>
    <li><strong>İlaç kesinliği:</strong> Adrenalin 1 mg güçlü öneriyle sürerken, rutin kalsiyum (COCA zarar sinyali), sodyum bikarbonat ve kortikosteroidler artık önerilmez; trombolitik yalnız PE şüphesinde (60–90 dk KPR) düşünülür. ${L01('4, 8, 29–31')}</li>
    <li><strong>Yüksek izlemli KPR:</strong> İnvazif arter izleminde SKB &lt;50 mmHg’da bası başlatılır, başlangıçta 50–100 µg adrenalin titre edilir ve DKB 30 mmHg ile ETCO₂ 25 mmHg hedeflenir. ${L01('4, 8–9, 31–32')}</li>
    <li><strong>Peri-arrest aritmi ve nakil bradikardisi:</strong> İnstabil taşiaritmide R-senkron şok (AF maks, flutter/PSVT 70–120 J, VT 120–150 J); kalp nakli bradikardisinde atropin yasaktır, aminofilin (100–200 mg) verilir. ${L01('9–10, 37–38')}</li>
  </ul>
  <div data-viz="tamam" data-modul="literatur" data-bolum="01"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/literatur">← İçindekiler</a>
    <a href="#/dersler/literatur/02">Sonraki: ERC–ESICM 2025: kardiyak arrest sonrası bakım →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Güncel literatür', onermeler };
  }

  VERI.sorular['lt01-1'] = soru(
    1,
    'ERC 2025 Erişkin ALS kılavuzunun damar yolu, defibrilasyon stratejisi ve KPR bilinci önerileri hakkında aşağıdakilerden hangileri doğrudur?',
    'L01 · ERC 2025 · Erişim, defibrilasyon ve bilinç',
    [
      {
        t: 'Erişkin kardiyak arrestinde ilaç uygulaması için önce periferik intravenöz (IV) yol denenmeli, ancak IV yol iki girişimde hızla başarılamazsa intraosseöz (IO) yol düşünülmelidir.',
        d: true,
        n: 'Doğru. ERC 2025, IO-öncelikli stratejinin kalıcı ROSC olasılığını düşürdüğünü gösteren veriler sonrası iki IV girişimi ardından IO’ya geçilmesini önerir [[L01 s. 4, 8, 29]].'
      },
      {
        t: 'Üç ardışık şokun başarısız olduğu dirençli ventriküler fibrilasyonda, standart tedaviye üstünlüğü kanıtlandığı için iki defibrilatörle çift sıralı defibrilasyon (DSD) rutin olarak uygulanmalıdır.',
        d: false,
        n: 'Yanlış. ERC 2025 pratik güçlükler ve sınırlı kanıt nedeniyle DSD’nin rutin kullanımını önermez; bunun yerine doğru AL ped kontrolü sonrası antero-posterior vektör değişikliği düşünülür [[L01 s. 3–4, 7, 23]].'
      },
      {
        t: 'KPR sırasında ROSC olmaksızın bilinci açılan hastalarda ağrı ve sıkıntıyı azaltmak için tek başına nöromüsküler bloker uygulanması güvenli bir seçenektir.',
        d: false,
        n: 'Yanlış. KPR ilişkili bilinçte küçük doz sedatif/analjezikler (opioid, ketamin, midazolam) düşünülebilir, ancak bilinçli hastalara tek başına nöromüsküler bloker kesinlikle verilmemelidir [[L01 s. 3, 6]].'
      },
      {
        t: 'Doğrusal veya kesik üstel bifazik dalga formlu defibrilatörlerde erişkinde ilk şok enerjisi en az 150 J olmalı ve obez hastalarda da standart enerji düzeyi kullanılmalıdır.',
        d: true,
        n: 'Doğru. Rectilinear/BTE bifazikte ilk şok ≥150 J (darbeli bifazikte 130–150 J) olup obezlerde de standart enerji uygulanır [[L01 s. 7, 22]].'
      },
      {
        t: 'Prekordiyal yumruk artık 2025 ERC Erişkin ALS kılavuzundan tamamen çıkarılmıştır.',
        d: true,
        n: 'Doğru. Tablo 1’de prekordiyal yumruğun 2025 kılavuzunda artık yer almadığı açıkça belirtilmiştir [[L01 s. 3]].'
      }
    ]
  );

  VERI.sorular['lt01-2'] = soru(
    2,
    'ERC 2025 kılavuzunun hava yolu, mekanik ventilasyon, POCUS ve ilaç önerileri hakkında aşağıdakilerden hangileri doğrudur?',
    'L01 · ERC 2025 · Hava yolu, POCUS ve ilaçlar',
    [
      {
        t: 'KPR sırasında mekanik ventilatör kullanılıyorsa hacim kontrollü modda 6–8 mL/kg (PBW), 10/dk hız, PEEP 0–5 cmH₂O, tepe basınç alarmı 60–70 cmH₂O ayarlanmalı ve inspiratuvar akış tetiği açık bırakılmalıdır.',
        d: false,
        n: 'Yanlış. Ayarlar doğrudur, ancak kılavuz inspiratuvar/akış tetiğinin kapatılmasını önerir [[L01 s. 4, 8, 26–27]].'
      },
      {
        t: 'Supraglottik hava yolu cihazı (SGA) seçildiğinde ERC 2025, i-gel cihazını laringeal tüpe tercih etmektedir.',
        d: true,
        n: 'Doğru. 2025 kılavuzunda yeni bir öneri olarak SGA kullanıldığında i-gel’in laringeal tüpe tercih edilmesi yer alır [[L01 s. 4, 8, 25]].'
      },
      {
        t: 'İntra-arrest POCUS sırasında izole sağ ventrikül dilatasyonu görülmesi, tek başına pulmoner emboli tanısını koymak ve trombolitik başlatmak için yeterlidir.',
        d: false,
        n: 'Yanlış. KPR sırasında arrestin nedeninden bağımsız olarak sağ ventrikül genişleyebilir; izole RV dilatasyonu tek başına PE tanısı için kullanılmamalıdır [[L01 s. 9, 34]].'
      },
      {
        t: 'COCA çalışması da dahil güncel kanıtlar ışığında ERC 2025, özel bir endikasyon dışında kardiyak arrestte rutin kalsiyum ve sodyum bikarbonat kullanımını önermez.',
        d: true,
        n: 'Doğru. Rutin kalsiyum OHCA’da güçlü öneri/orta kanıtla, IHCA’da zayıf/düşük kanıtla; rutin NaHCO₃ ise zayıf öneriyle reddedilmiştir [[L01 s. 4, 8, 31]].'
      },
      {
        t: 'Pulmoner emboli şüphesi veya tanısı nedeniyle trombolitik ilaç verilen seçilmiş hastalarda resüsitasyona 60–90 dakika devam edilmesi düşünülmelidir.',
        d: true,
        n: 'Doğru. Trombolitik yalnızca şüpheli/doğrulanmış PE’de düşünülür ve uygulandığında 60–90 dk KPR sürdürülmesi önerilir [[L01 s. 8, 30]].'
      }
    ]
  );

  VERI.sorular['lt01-3'] = soru(
    3,
    'ERC 2025 kılavuzunun yüksek izlemli ortamda fizyoloji kılavuzlu KPR ve peri-arrest aritmi önerileri hakkında aşağıdakilerden hangileri doğrudur?',
    'L01 · ERC 2025 · Fizyoloji KPR ve aritmiler',
    [
      {
        t: 'Kalp nakli yapılmış ve yaşamı tehdit eden semptomatik bradikardisi olan bir hastada ilk basamak ilaç olarak 500 µg İV atropin hızla uygulanmalıdır.',
        d: false,
        n: 'Yanlış. Kalp nakli hastalarında atropin yüksek dereceli AV bloka hatta sinüs arrestine yol açabileceği için kesinlikle verilmez; yerine aminofilin (100–200 mg) kullanılır [[L01 s. 10]].'
      },
      {
        t: 'Sürekli intra-arteriyel kan basıncı izlenen erişkinde müdahalelere karşın sistolik basınç 50 mmHg’nın altında kalıyorsa göğüs basısı başlatılması düşünülmelidir.',
        d: true,
        n: 'Doğru. SKB <50 mmHg genellikle palpe edilemeyen nabza karşılık geldiğinden beyin/koroner akım için bası başlatılması önerilir [[L01 s. 4, 8, 31]].'
      },
      {
        t: 'Sürekli intra-arteriyel izlemi olan hastada KPR başlangıcında adrenaline 1 mg bolus yerine 50–100 µg’lık küçük İV artışlarla başlanması önerilir.',
        d: true,
        n: 'Doğru. Fizyoloji hedefli KPR’da başlangıçta küçük artışlar (50–100 µg) önerilir ve pratik hedefler olarak DKB 30 mmHg ile ETCO₂ 25 mmHg amaçlanır [[L01 s. 4, 9]].'
      },
      {
        t: 'Asistoli tanısı konduğunda EKG’de P dalgası görülüp görülmediğinin araştırılması klinik açıdan gereksizdir çünkü bu hastalar pacing’e asla yanıt vermez.',
        d: false,
        n: 'Yanlış. Gerçek asistolinin aksine P dalgalarının (ventriküler duraklama) bulunması kardiyak pacing’e yanıt verme olasılığını artırır [[L01 s. 10]].'
      },
      {
        t: 'Atriyal fibrilasyonun acil senkronize elektriksel kardiyoversiyonunda 2025 ERC kılavuzu artan enerji basamakları yerine ilk şokta maksimum defibrilatör çıkışını önerir.',
        d: true,
        n: 'Doğru. Güncel verilere göre AF kardiyoversiyonunda başlangıçta maksimum defibrilatör enerjisi mantıklı strateji olarak belirtilmiştir [[L01 s. 9]].'
      }
    ]
  );
})();
