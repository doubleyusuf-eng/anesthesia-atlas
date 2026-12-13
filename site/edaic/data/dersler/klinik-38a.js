VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl38a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['kod', 'Kalp pili ve kod'],
    ['icd', 'ICD ve CRT'],
    ['tani', 'Cihazı tanıma'],
    ['emi', 'EMI'],
    ['miknatis', 'Mıknatıs'],
    ['elektif', 'Elektif plan'],
    ['izlem', 'İzlem ve sonrası'],
    ['acil', 'Acil cerrahi'],
    ['ozel', 'Özel işlemler'],
    ['yeni', 'Micra ve S-ICD'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/38a'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 38 · Ders 38a · Miller ek',
    baslik: 'İmplante edilebilir kardiyak puls jeneratörleri (CIED): NASPE kodu, CXR tanıma, EMI ve Micra/S-ICD yönetimi',
    lede: `Ameliyattan önce dört soru yanıtlanır: cihaz nedir, hasta pile bağımlı mı, elektromanyetik girişim (EMI) nerede, mıknatıs ne yapar? Bu yanıtlar cihazı yeniden programlayıp programlamayacağınızı belirler. ${K8('1273')} ${K8('1280–1281')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl38a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl38a-kod">
  <h2>Kalp pili ne yapar, kodu nasıl okunur?</h2>
  <p class="intro">CIED (kitapta İEEC) üç cihazın ortak adıdır: kalıcı kalp pili, implante edilebilir kardiyoverter-defibrilatör (ICD, İKD) ve kardiyak resenkronizasyon tedavisi (CRT, KRT) cihazı. ${K8('1274')} Kitap, ABD’de 3 milyondan fazla kalp pili ve 300.000’den fazla ICD taşıyıcısı, dünyada yılda yaklaşık 1 milyon yeni pil ya da ICD hastası bildirir. ${K8('1274')}</p>
  ${sekil('mod', 'SVT ya da koter: hangi mod ne yapar?', `Şeritler şematiktir; modların davranışı kitaptaki tanımlara dayanır. ${K8('1274–1275')}`)}

  <p>Kalp pili, sinüs düğümü hastalığına bağlı semptomatik bradikardinin ve tam blok gibi iletim kusurlarının tek etkili tedavisidir. ${K8('1274')} Standart pilde bir ya da iki kablo bulunur. ${K8('1274')} Çift odacıklı pil en düşük atriyal hızı güvenceye alır ve her atriyal kasılmadan sonra belirli süre içinde ventrikülün kasılmasını sağlar; üst ventrikül hızı programla sınırlanır. ${K8('1274')} Pilin yapısı, EGM ve VOO/VVI/DDD zamanlaması: <a href="#/dersler/fizik/21b">Fizik 21b</a>.</p>

  <div class="cols">
    <div class="card"><h3>Yakalama eşiği</h3>
      <p>Refrakter dönem dışında kalbi sürekli yakalayan en düşük elektrik enerjisidir. ${K8('1274')} Üç şey belirler: miyokardın uyarılabilirliği, elektrot–doku arayüzündeki akım yoğunluğu ve uyarı süresi. ${K8('1274')}</p></div>
    <div class="card"><h3>Hız yanıtı ve uyku işlevi</h3>
      <p>Hız yanıtı efor sırasında hızı artırır, uyku işlevi dinlenmede düşürür. ${K8('1274')} Sensör çoğunlukla vücut hareketini algılayan piezoelektrik tiptir; bazıları biyoempedansla solunum hızını ve/veya hacmini izler. ${K8('1274')}</p></div>
  </div>

  <div class="tbl-wrap"><table class="tbl"><caption>NASPE/BPEG genel kodu: ilk kez 1987’de yayımlandı, 2002’de gözden geçirildi ${K8('1274')}</caption>
    <thead><tr><th scope="col">I · Uyarılan</th><th scope="col">II · Algılanan</th><th scope="col">III · Algılamaya yanıt</th><th scope="col">IV · Hız modülasyonu</th><th scope="col">V · Çok bölgeli pacing</th></tr></thead>
    <tbody><tr>
      <td>A atriyum<br>V ventrikül<br>D ikisi (A+V)<br>O yok</td>
      <td>A atriyum<br>V ventrikül<br>D ikisi (A+V)<br>O yok</td>
      <td>T tetikleme<br>I inhibisyon<br>D ikisi (T+I)<br>O yok</td>
      <td>R var<br>O yok</td>
      <td>A atriyum<br>V ventrikül<br>D ikisi (A+V)<br>O yok</td>
    </tr></tbody></table></div>

  <div class="tbl-wrap"><table class="tbl"><caption>Ameliyathanede karşılaşılan modlar ${K8('1274–1275')}</caption>
    <thead><tr><th scope="col">Mod</th><th scope="col">Davranış</th><th scope="col">Tipik kullanım</th></tr></thead>
    <tbody>
      <tr><td><b>AAI</b></td><td>Atriyumu pace eder; hastanın atriyal atımı pili inhibe eder. ${K8('1275')}</td><td>AV iletisi sağlam hasta sinüs sendromu ${K8('1275')}</td></tr>
      <tr><td><b>DDDR</b></td><td>Kendi atımı çıkışı inhibe eder; atriyal atımı ventriküler atım izlemezse ventrikül pace edilir. ${K8('1275')} Hız yanıtı vardır. ${K8('1275')}</td><td>AV blok ve/veya hasta sinüs sendromu ${K8('1274–1275')}</td></tr>
      <tr><td><b>DDIR</b></td><td>Her iki odacığı uyarır ve algılar. ${K8('1275')} Hız yanıtı vardır ancak hızlı atriyal ritmi ventriküle aktarmaz. ${K8('1275')}</td><td>Supraventriküler taşiaritmisi (SVT) olan hasta ${K8('1275')}</td></tr>
      <tr><td><b>VVIRV</b></td><td>Ventriküler atım pili inhibe eder; hız yanıtı vardır ve ventrikül birden çok bölgeden uyarılır. ${K8('1275')}</td><td>Uzamış QRS ve kalp yetersizliği ${K8('1275')}</td></tr>
      <tr><td><b>DOO</b></td><td>Asenkron: hiçbir şeyi algılamaz, iki odacığı sabit hızla pace eder. ${K8('1275')}</td><td>Perioperatif EMI’den korunma ${K8('1275')}</td></tr>
    </tbody></table></div>

  <p>DDD’de ventrikül atriyumu izler; SVT başlarsa ventrikül de hızlı pace edilebilir. ${K8('1275')} Modern pillerin çoğu bu sırada kendiliğinden DDI’ye geçer (otomatik mod değişimi). ${K8('1275')} Asenkron mod ise monopolar koterin kalp atımı sanılmasını ve pile bağımlı hastada uyarımın durmasını önler. ${K8('1275')}</p>
</section>

<section class="wrap blk ders-sec" id="kl38a-icd">
  <h2>ICD ve CRT: pilden farkı ne?</h2>
  <p class="intro">Transvenöz ICD’nin dört işlevi vardır. ${K8('1275')} Cihaz atriyal ya da ventriküler aktiviteyi algılar, programlanmış hız bölgelerine ayırır, ventriküler taşikardi (VT) veya ventriküler fibrilasyonu (VF) kademeli tedaviyle sonlandırır ve bradikardide pace eder. ${K8('1275')}</p>
  ${sekil('atp', 'Antitaşikardi pacing VT döngüsünü nasıl kırar?', `Halka, ritim ve zamanlama şematiktir. K8’de yavaş VT sınırı 188–200 olarak geçer, birim bağlamdan /dk olarak okunmuştur. ${K8('1275')}`)}

  <div class="cols">
    <div class="card"><h3>Kime takılır?</h3><ul>
      <li><b>Birincil koruma:</b> ventriküler aritmi geçirmemiş ama riskli hasta. ${K8('1275')} K8, en uygun tıbbi tedaviye karşın sol ventrikül ejeksiyon fraksiyonu (SVEF) %40’ın altında olan yüksek riskli hastalarda sağkalım yararı bildirir. ${K8('1275')}</li>
      <li><b>İkincil koruma:</b> ventriküler aritmi geçirmiş hasta. ${K8('1275')}</li>
      <li>İskemik ve iskemik olmayan kardiyomiyopatide mortalite yaklaşık %23–55 azalır. ${K8('1275')}</li>
      <li>Yakın zamanda miyokart enfarktüsü ya da koroner baypas geçiren bazı gruplarda yarar gösterilmemiştir. ${K8('1275')}</li>
      <li>Belirleyici çalışmalarda ortalama/medyan yaş 58–67 idi; kitabın yayımlandığı dönemde alıcıların birçoğu 70 yaşın üzerindeydi. ${K8('1275')}</li>
    </ul></div>
    <div class="card"><h3>Uygunsuz şok</h3><ul>
      <li>K8’in aktardığı serilerde tüm şokların %30–50’si uygunsuzdur. ${K8('1275')}</li>
      <li>Nedenleri: SVT’nin VT sanılması, fizyolojik T dalgasının aşırı algılanması, kablo kırığı. ${K8('1275')}</li>
      <li>Proaritmiktir; anksiyete ve depresyon yapabilir, yaşam kalitesini düşürür. ${K8('1275')}</li>
    </ul></div>
  </div>

  <p><b>Tedavi sırası.</b> Antitaşikardi pacing (ATP), yeniden giriş halkasını bloke ederek yavaş VT’yi (&lt;188–200/dk) olguların yaklaşık %90’ında sonlandırır. ${K8('1275')} ATP uygunsuz şoku azaltır, pil ömrünü uzatır. ${K8('1275')} ATP’ye yanıtsız VT’de ve VF’de defibrilasyon seçilir. ${K8('1275')} Enerji her şokta artırılabilir ya da baştan en yükseğe ayarlanabilir. ${K8('1275')}</p>
  <p><b>VT mi, SVT mi?</b> Tek odacıklı ICD ventriküler aralıklara ve QRS biçimine, çift odacıklı ICD atriyal aralıklara ve aritminin başladığı odacığa, subkutan ICD yüzey EKG’sine bakar. ${K8('1275')} QRS biçimiyle VT tanımanın duyarlılığı ve özgüllüğü %90’ın üzerindedir. ${K8('1275')}</p>

  <h3>CRT: %100 pacing isteyen cihaz</h3>
  <p>CRT, sağ ventrikül kablosuna koroner sinüsten lateral duvara uzanan bir sol ventrikül kablosu ekler ve iki ventrikülü birlikte uyarır. ${K8('1276')} Geç kasılan lateral duvarın nasıl düzeldiğini <a href="#/dersler/klinik/03d">03d</a>’deki şekilde oynatabilirsiniz.</p>
  <ul>
    <li><b>Zemin:</b> sistolik kalp yetersizliğinde hastaların yaklaşık %25–40’ında QRS &gt;120 ms’dir; septum lateral duvardan önce kasılır, dolum ve atım azalır. ${K8('1276')}</li>
    <li><b>K8’deki standart endikasyon:</b> QRS &gt;120 ms, SVEF &lt;%35, sinüs ritmi ve en uygun tıbbi tedaviye karşın NYHA III–IV. ${K8('1276')} En sık iletim kusuru sol dal bloğudur. ${K8('1276')}</li>
    <li><b>Kazanç:</b> sistolik basınç, atım hacmi, kalp debisi ve dP/dt artar; inotroplardan farklı olarak miyokardın metabolik gereksinimi azalır. ${K8('1276')} Zamanla mitral yetersizlik azalır, NYHA sınıfı iyileşir, yatışlar ve mortalite azalır. ${K8('1276')}</li>
    <li><b>Yanıtsızlık:</b> uygun hastaların yaklaşık %30’u. ${K8('1276')} Risk etkenleri: iskemik kardiyomiyopati, sürekli VT, ağır mitral yetersizlik, genişlemiş sol ventrikül. ${K8('1276')}</li>
    <li><b>Anestezi için anlamı:</b> Senkronizasyonu korumak için CRT hastasını pile bağımlı kabul edin. ${K8('1276')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl38a-tani">
  <h2>Cihazı tanıma ve ameliyat öncesi bilgi</h2>
  <p class="intro">Hasta kartı yoksa göğüs grafisinde (CXR) kabloları izleyin. ${K8('1277')} Ventrikül kablosunda kalın şok bobini varsa ICD, koroner sinüste kablo varsa CRT düşünün. ${K8('1277')} Subkutan ICD’de (S-ICD) jeneratör sol yan göğüste, kablo sternum boyunca cilt altındadır. ${K8('1284')}</p>
  ${sekil('grafi', 'Göğüs grafisinde pil, ICD ve CRT-D', `Eğitim amaçlı çizim; hasta grafisi değildir. ${K8('1277')}`)}

  <p>Jeneratörün üzerindeki harf işareti üreticiyi de gösterebilir. ${K8('1277')} Bilgiyi şu sırayla arayın: CIED ekibinin notu ya da hasta kartı, göğüs grafisi, sonuç alınamazsa üretici. ${K8('1277')} Üretici cihaz tipini, yerleştirilme tarihini ve ilk ayarları bildirir; güncel pil ömrünü ve bağımlılığı genellikle bildiremez. ${K8('1277')}</p>

  <div class="cols">
    <div class="card"><h3>Anestezi ekibi bildirir</h3><ul>
      <li>EMI olacak mı? ${K8('1276')}</li>
      <li>Kardiyoversiyon ya da defibrilasyon olasılığı ${K8('1276')}</li>
      <li>Hasta pozisyonu ${K8('1276')}</li>
      <li>Kablolara zarar verebilecek cerrahi alan ${K8('1276')}</li>
      <li>Ameliyat sonrası izlem planı ${K8('1276')}</li>
    </ul></div>
    <div class="card"><h3>CIED ekibi bildirir</h3><ul>
      <li>Son sorgulama tarihi, cihaz türü ve takılma nedeni ${K8('1276')}</li>
      <li>Pil ömrü, pile bağımlılık, mıknatıs yanıtı ${K8('1276')}</li>
      <li>Hastaya özgü plan; planı endüstri temsilcisinin belirlemesi önerilmez. ${K8('1276')}</li>
    </ul></div>
  </div>

  <div class="tbl-wrap"><table class="tbl"><caption>Ameliyattan önce bilinmesi gerekenler ${K8('1278')}</caption>
    <thead><tr><th scope="col">Bilgi</th><th scope="col">Ölçüt</th></tr></thead>
    <tbody>
      <tr><td>Son sorgulama</td><td>Kalp pili: son 12 ay. ${K8('1276')} ICD ve CRT: son 6 ay. ${K8('1276')} ICD/CRT grubunda kalp yetersizliği ve dekompansasyon riski daha yüksektir. ${K8('1276')} Klinik değişmediyse ameliyattan önce rutin yeniden sorgulama gerekmez. ${K8('1276')} ${K8('1278')}</td></tr>
      <tr><td>Cihaz türü</td><td>Kalp pili, ICD, CRT ya da döngü kaydedici ${K8('1278')}</td></tr>
      <tr><td>Üretici ve model</td><td>Kart, öykü, CIED notu, grafi ya da üreticiye telefon ${K8('1278')}</td></tr>
      <tr><td>Pil ömrü</td><td>Önerilen süre &gt;3 ay. ${K8('1277–1278')} Opioid, β-bloker ve kalsiyum kanal blokeri pacing gereksinimini artırabilir, yatış uzayabilir. ${K8('1277–1278')} Pil azsa jeneratör planlı ameliyattan önce değiştirilir. ${K8('1277–1278')}</td></tr>
      <tr><td>Bağımlılık</td><td>Altta yatan ritim; CRT’de pacing %100 olmalı ${K8('1278')}</td></tr>
      <tr><td>Mıknatıs yanıtı</td><td>Üreticiye ve pil ömrüne göre değişir. ${K8('1278')}</td></tr>
      <tr><td>Pacing eşiği</td><td>Güvenlik için çıkış, eşiğin birkaç katına ayarlanır. ${K8('1278')}</td></tr>
    </tbody></table></div>

  <p>Majör cerrahi ya da jeneratörün 15 cm yakınında monopolar koter planlanıyorsa ve cihaz zaten değişim dönemine yakınsa, jeneratörü önceden değiştirmeyi düşünün. ${K8('1273')}</p>

  <div class="card"><h3>Hasta pile bağımlı mı?</h3><ul>
    <li><b>Tanım:</b> pacing olmadan perfüzyon sağlayan ritmin bulunmaması. ${K8('1277')}</li>
    <li><b>Öykü:</b> bayılmaya yol açan bradiaritmi; dirençli SVT için AV düğüm ablasyonu (tam blok oluşturur, hasta bağımlıdır). ${K8('1277')}</li>
    <li><b>Test:</b> CIED ekibi pacing hızını basamak basamak düşürür. ${K8('1277–1278')} Kendi ritmi yaklaşık 40–45/dk düzeyinde ortaya çıkmazsa ya da semptom çıkarsa hasta bağımlı sayılır. ${K8('1277–1278')}</li>
    <li><b>CRT:</b> sinüs hızı ve AV ileti normal olsa bile bağımlı kabul edilebilir. ${K8('1277')}</li>
    <li>Bağımlı olmayan hasta, SA ve AV düğümünü baskılayan ilaçlarla ameliyat sırasında bağımlı hâle gelebilir. ${K8('1278')}</li>
  </ul></div>

  <p>İşlem başlamadan <b>yedek pacing</b> için ekipman ve destek hazır olmalıdır. ${K8('1278')} Transözofageal pacing sol atriyumu uyarır, AV iletisi gerektirir ve kalp bloğunda işe yaramaz. ${K8('1278')} Transkütan pacing doğru ped yerleşimi ve yüksek çıkış ister, uyanık hastayı çok rahatsız eder. ${K8('1278')} Transvenöz tel veya pulmoner arter kateteri aracılığıyla uyarım zaman alır, acil durumda ideal değildir. ${K8('1278')} Geçici pilin ayarı: <a href="#/dersler/klinik/03h">03h</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl38a-emi">
  <h2>Elektromanyetik girişim (EMI): cihaz neyi yanlış görür?</h2>
  <p class="intro">En sık EMI kaynağı monopolar koterdir. ${K8('1278')} Koter sinyali kalp atımı sanılırsa uyarım durabilir, aritmi sanılırsa ICD uygunsuz şok verebilir. ${K8('1278')}</p>
  ${sekil('emi', 'Akımın yolu ve 15 cm kuralı', `Akım alanı ve izler şematiktir; 15 cm sınırı ve göbek düzeyi kitaptandır. ${K8('1278–1279')}`)}

  <p>Monopolar akım probdan dokuya, oradan dönüş plağına gider; bu nedenle plağın yeri cerrahi alan kadar önemlidir. ${K8('1278')} Bipolar akım iki uç arasında kalır. ${K8('1278')} Doğrudan cihaza uygulanmadıkça EMI beklenmez. ${K8('1278')} Koter fiziği: <a href="#/dersler/fizik/20">Fizik 20</a>.</p>

  <div class="cols">
    <div class="card"><h3>EMI ne yapabilir?</h3><ul>
      <li><b>Aşırı algılama:</b> pilde inhibisyon ve bağımlı hastada hemodinamik çöküş; ICD’de uygunsuz şok. ${K8('1278')}</li>
      <li><b>Kablo–doku arayüzü hasarı:</b> eşik yükselir; aritmi ya da yakalama kaybı gelişir. ${K8('1278–1279')}</li>
      <li><b>Jeneratör hasarı.</b> Modern cihazlarda sık değildir. ${K8('1278–1279')}</li>
      <li><b>Elektriksel sıfırlama:</b> iyonlaştırıcı radyasyonla ya da nadiren koterle. ${K8('1279')}</li>
    </ul></div>
    <div class="card"><h3>Sıfırlanan cihaz</h3><ul>
      <li>Sıfırlama, üreticiye özgü bir yedek güvenlik modunu etkinleştirir. ${K8('1279')} Pil genellikle VVI 65–70/dk çalışır. ${K8('1279')}</li>
      <li>ICD de tipik olarak VVI 65–70/dk pace eder, ancak VT algılama sınırları değişir. ${K8('1279')}</li>
      <li>Mıknatıs da yeniden programlama da sıfırlamayı önlemez. ${K8('1279')} En iyi korunma kaynağı &gt;15 cm uzak tutmaktır. ${K8('1279')}</li>
      <li>Mıknatıs yanıtı değişebilir; CIED ekibiyle işlevi doğrulayın. ${K8('1279')}</li>
    </ul></div>
  </div>

  <h3>Koter kullanımı: cerrahla konuşulacaklar</h3>
  <ul>
    <li>Mümkünse bipolar; özellikle jeneratörün yakınında. ${K8('1273')} ${K8('1279')}</li>
    <li>Monopolar gerekiyorsa saf “kesme”, “karışım” ya da “koagülasyon” modundan iyidir. ${K8('1273')}</li>
    <li>Kısa vuruş: &lt;4 saniye, aralar en az 2 saniye. ${K8('1273')}</li>
    <li>Plak, akım jeneratör–kalp hattından geçmeyecek yere yapıştırılır. ${K8('1273')}</li>
    <li>Koter sırasında pacing duraklar ya da uygunsuz hızlanırsa: vuruşu kısaltın, plağın yerini değiştirin, yanıtı doğrulanmış kalp pilinde mıknatıs kullanın. ${K8('1273')} ICD’de mıknatıs pacing inhibisyonunu önlemez. ${K8('1279')}</li>
  </ul>

  <p><b>Göbek sınırı.</b> Göğüste jeneratör bulunan hastada cerrahi alan ve dönüş plağı göbeğin altındaysa yeniden programlama ya da mıknatıs gerekmez. ${K8('1280')} Göbeğin üstünde olup EMI oluşturmayan işlemler için de böyledir. ${K8('1278')} Plan değişebileceğinden mıknatıs her CIED hastasında odada bulunur. ${K8('1278')} ${K8('1280')}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitabın metni, göbek altı cerrahide hastanın mıknatıs ya da programlama olmadan ameliyata “geçmemesi gerektiğini” yazar ${K8('1278')}; doğrusu bunların gerekmediğidir. Kitabın kendi algoritması da böyle der ${K8('1280')}.</div>
</section>

<section class="wrap blk ders-sec" id="kl38a-miknatis">
  <h2>Mıknatıs pilde ve ICD’de farklı iş yapar</h2>
  <p class="intro">Mıknatıs kalp pillerinin çoğunu asenkron moda geçirir. ${K8('1279')} ICD’de ise yalnız taşiaritmi algılamasını ve şoku durdurur; alttaki pili asenkron yapmaz. ${K8('1279')}</p>
  ${sekil('miknatis', 'Mıknatıs hızı pil ömrünü ele verir', `Hızlar kitaptandır; yatay eksen ve St. Jude düşüşünün biçimi şematiktir. ${K8('1279')}`)}

  <div class="tbl-wrap"><table class="tbl"><caption>Kalp pilinde mıknatıs hızı ${K8('1278–1279')}</caption>
    <thead><tr><th scope="col">Üretici</th><th scope="col">Pil yeterli</th><th scope="col">Elektif değişim dönemi</th><th scope="col">Geçiş</th></tr></thead>
    <tbody>
      <tr><td>Medtronic (tek odacıklıda tek, çift odacıklıda iki odacık)</td><td>85/dk, asenkron</td><td>65/dk</td><td>İkili: 85 ya da 65 ${K8('1278–1279')}</td></tr>
      <tr><td>St. Jude (mıknatıs yanıtı açıksa)</td><td>100/dk, asenkron</td><td>85/dk</td><td>Kademeli düşüş ${K8('1279')}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas notu.</b> Kitabın bir cümlesi Medtronic’te pil azalınca hızın 65’ten 85’e çıktığını yazar; doğrusu 85’ten 65’e düşmesidir. Aynı paragraftaki değerler de bunu gösterir ${K8('1279')}.</div>

  <p>Bazı pillerde mıknatıs yanıtı programla kapatılmıştır ve mıknatıs hiçbir şey yapmaz. ${K8('1279')} Etkiyi ameliyattan önce doğrulayın. ${K8('1279')} Mıknatıs hızı çoğunlukla 90/dk dolayındadır: aort darlığında ya da koroner hastada fazla, doku oksijen sunumunun artması gereken hastada az olabilir. ${K8('1279')}</p>

  <div class="tbl-wrap"><table class="tbl"><caption>Mıknatıs mı, yeniden programlama mı? ${K8('1279')}</caption>
    <thead><tr><th scope="col"></th><th scope="col">Mıknatıs</th><th scope="col">Yeniden programlama</th></tr></thead>
    <tbody>
      <tr><th scope="row">Üstünlüğü</th><td>Kolaydır; kaldırılınca cihaz eski ayarına döner. ${K8('1279')}</td><td>Hız hastaya göre seçilebilir, mıknatısı yerinde tutmak gerekmez. ${K8('1279')}</td></tr>
      <tr><th scope="row">Sakıncası</th><td>Hız seçilemez. ${K8('1279')} Sırtüstü olmayan hastada yerinde tutmak zordur. ${K8('1279')} Cerrahi uyarıyla sinüs hızı artarsa pil hastanın atımıyla yarışır, refrakter döneme düşen uyarı ciddi aritmi yapabilir. ${K8('1279')}</td><td>Programlayıcı ve CIED ekibi olmadan geri alınamaz. ${K8('1279')} Ameliyattan sonra taşiaritmi tedavisini açmayı unutmak felakete yol açabilir. ${K8('1279')}</td></tr>
      <tr><th scope="row">Ne zaman?</th><td>Sırtüstü hasta, mıknatıs işlevi bilinen pil, uygun hız ${K8('1280')}</td><td>Pile bağımlı ICD hastasında önemli EMI ${K8('1279–1280')}</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl38a-elektif">
  <h2>Acil olmayan cerrahide karar yolu</h2>
  <p class="intro">İlk soru EMI’nin göbeğin üstünde olup olmadığıdır; sonra cihazın türü, en son pile bağımlılık gelir. ${K8('1280')}</p>
  ${sekil('elektif', 'Hastanızı algoritmadan geçirin', `Algoritma, cihazın mıknatıs özelliğinin açık olduğunu varsayar. ${K8('1280')}`)}

  <div class="cols">
    <div class="card"><h3>Ortak hazırlık</h3><ul>
      <li>Mıknatıs, dış pacing ve defibrilasyon hazırdır. ${K8('1280')}</li>
      <li>Dakika ventilasyonuna bağlı hız yanıtını kapatın. ${K8('1273')} Mıknatıs veya yeniden programlama planında hız yanıtını devre dışı bırakın. ${K8('1280')} Ventilatör dakika ventilasyonu sensörünü, koter torasik empedans sensörünü uyararak hızı artırabilir. ${K8('1280')} Bu artış arıza sanılabilir, hız denetimi gereken hastaya zarar verebilir. ${K8('1280')}</li>
      <li>Öteki hız iyileştirme işlevlerini de kapatmayı düşünün; ritim yanlış yorumlanabilir. ${K8('1273')}</li>
      <li>Büyük işlemlerde oksijen sunumu için alt hız sınırını yükseltmeyi düşünün. ${K8('1273')}</li>
    </ul></div>
    <div class="card"><h3>Göbek üstü EMI ve kalp pili</h3><ul>
      <li>Bağımlı hasta: mıknatıs ya da asenkron moda programlama. ${K8('1280')}</li>
      <li>Bağımlı değil: kaynak jeneratöre &lt;15 cm ise mıknatısı ya da programlamayı düşünün; mıknatıs hazır dursun. ${K8('1280')}</li>
    </ul></div>
    <div class="card"><h3>ICD</h3><ul>
      <li>EMI ya da dönüş plağı göbek üstündeyse taşiaritmi tedavisi mıknatısla ya da programlayıcıyla kapatılır. ${K8('1280')}</li>
      <li>Hasta pile de bağımlıysa mıknatıs yetmez: cihaz asenkron moda programlanır. ${K8('1280')}</li>
    </ul></div>
    <div class="card"><h3>CRT</h3><ul>
      <li>Göbek üstü EMI’de asenkron moda, hastanın kendi hızının üzerinde programlanır. ${K8('1280')}</li>
      <li>Defibrilatörlü CRT’de (CRT-D) taşiaritmi tedavisini de kapatın. ${K8('1280')} Mıknatıs bu tedaviyi askıya alır ancak pacing’i asenkron yapmaz. ${K8('1280')}</li>
      <li>QRS, yalnız sağ ventrikül uyarımındaki tipik geniş görünümü taşımayabilir. ${K8('1280')}</li>
      <li>Programlanmamışsa, sinüs hızı ve ileti normal hasta kısa monopolar vuruşu kaldırabilir; uzun kullanım uyumu bozar ve hemodinamiyi kötüleştirir. ${K8('1280')}</li>
    </ul></div>
  </div>

  <p>Hedef cihaza göre değişir. ${K8('1276–1277')} Sıradan çift odacıklı pilde sağ ventrikül pacing’i septumu lateral duvardan önce uyarır; bu yüzden olanak varsa hastanın kendi iletisi korunur. ${K8('1276–1277')} CRT’de ise tersine, %100 ventriküler pacing istenir. ${K8('1276–1277')} ${K8('1280')}</p>
</section>

<section class="wrap blk ders-sec" id="kl38a-izlem">
  <h2>Ameliyat sırasında izlem ve ameliyat sonrası</h2>
  <p class="intro">Mekanik yanıtı nabız dalgasından doğrulayın. ${K8('1280–1281')} Ventriküler uyarımda pace hızı ile oksimetredeki nabız hızı aynı olmalıdır. ${K8('1280–1281')}</p>
  ${sekil('nabiz', 'Her ventriküler uyarıyı nabız izliyor mu?', `Altı saniyelik örnek izlerde hızlar temsilidir ve sayılan olaylara karşılık gelir. ${K8('1280–1281')}`)}

  <ul>
    <li><b>EKG yanıltır.</b> Koter kaydı bozar. ${K8('1280–1281')} Monitör spike ile QRS’i ayrı sayıp hızı iki kat gösterebilir. ${K8('1280–1281')} Düşük voltajlı spike görünmeyebilir; spike vurgulama işlevi de yanlış tanıyabilir. ${K8('1280–1281')}</li>
    <li><b>Arter hattı</b> mekanik yanıtı izlemeyi sağlar, ama yalnız CIED nedeniyle rutin takılmaz. ${K8('1281')}</li>
    <li><b>Santral ven ya da pulmoner arter kateteri:</b> ameliyattan 1–2 ay önce takılmış yeni kablolar daha kolay yerinden çıkar. ${K8('1281')} Koroner sinüs kablosunun sabitleme düzeneği yoktur, tek odacıklı kablodan daha kolay oynar. ${K8('1281')}</li>
  </ul>

  <h3>Cihazı ne zaman yeniden sorgulamalı?</h3>
  <div class="cols">
    <div class="card"><h3>Çoğu hasta</h3><p>Hemen sorgulama gerekmez; ameliyattan sonraki 1 ay içinde ayaktan değerlendirme uygundur. ${K8('1281')} K8’in aktardığı dönemde bu esnekliği düşük riskli olgularda Kalp Ritmi Derneği (HRS) tanıyor, Amerikan Anestezistler Derneği (ASA) tanımıyordu. ${K8('1273')} CIED tek başına daha uzun izlem nedeni değildir; hastanın durumu ve ameliyatın seyri belirler. ${K8('1281')}</p></div>
    <div class="card"><h3>Monitörden ayrılmadan önce</h3><ul>
      <li>Taşiaritmi tedavisi kapatılmış hasta (yeniden açılana kadar izlenir) ${K8('1273')} ${K8('1281')}</li>
      <li>Büyük hacim değişimi olan önemli işlem ${K8('1281')}</li>
      <li>Kardiyoversiyon, defibrilasyon ya da tedavi amaçlı radyasyon ${K8('1281')}</li>
      <li>Özellikle ameliyat öncesinde yeniden programlanmış cihaz: hız iyileştirmeleri geri açılır, uygun hız ve pacing ayarları belirlenir. ${K8('1273')}</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl38a-acil">
  <h2>Acil cerrahi: CIED ekibine ulaşılamıyorsa</h2>
  <p class="intro">Pletismografi veya arter hattıyla izleme başlayın, dış pacing ve defibrilasyon pedlerini yerleştirin. ${K8('1282')} EKG’yi (12 derivasyon) veya ritim şeridini inceleyin. ${K8('1281')} QRS’lerin çoğundan önce spike varsa hastayı pile bağımlı kabul edin. ${K8('1281')}</p>
  ${sekil('acil', 'Göbek üstü EMI beklenen acil cerrahi', `Göbek üstü EMI için HRS/ASA akışı. ${K8('1282')} Düşük voltajlı pil uyarısı (spike) görünmeyebilir. ${K8('1280–1281')}`)}

  <div class="tbl-wrap"><table class="tbl"><caption>Dört bilgi, dört kaynak ${K8('1281')}</caption>
    <thead><tr><th scope="col">Ne gerekli?</th><th scope="col">Nereden öğrenilir?</th></tr></thead>
    <tbody>
      <tr><td>Cihaz türü</td><td>Hasta kartı, tıbbi kayıt, göğüs grafisi, üretici (Medtronic, St. Jude, Boston Scientific, Biotronik), programlayıcı</td></tr>
      <tr><td>Pile bağımlılık</td><td>Tıbbi kayıt, EKG, ritim kaydı, programlayıcı</td></tr>
      <tr><td>EMI riski</td><td>Cerrahla görüşme: monopolar/bipolar, koterin ve plağın yeri</td></tr>
      <tr><td>Mıknatıs işlevi</td><td>Tıbbi kayıt, programlayıcı</td></tr>
    </tbody></table></div>

  <ul>
    <li><b>Pile bağımlı, kalp pili:</b> göbek üstü EMI’de mıknatıs koyun. ${K8('1281')} Az sayıda pilde mıknatıs işlevi kapalıdır; pacing’in sürdüğünü nabız oksimetresinden izleyin. ${K8('1281')}</li>
    <li><b>Bağımlı değil, kalp pili:</b> mıknatıs el altında dursun. ${K8('1281')}</li>
    <li><b>ICD:</b> defibrilatör pedlerini yapıştırın, göbek üstü EMI’de mıknatıs koyun. ${K8('1281')} Mıknatıs pili asenkron yapmayacağından cerrah monopolar koteri &lt;5 saniyelik vuruşlarla kullanır. ${K8('1281')}</li>
    <li>Cihazı deneyimli bir hekimin gözetiminde en kısa sürede, telemetriden ayrılmadan önce değerlendirin. ${K8('1281–1282')}</li>
  </ul>

  <div class="card"><h3>Programlayıcıyı açıp yalnız okumak</h3>
    <p>Yeniden programlama deneyiminiz olmasa da ana ekran cihaz türünü, modu, pace edilen sürenin yüzdesini, pil durumunu ve kablo empedansını gösterir. ${K8('1282')} Aşağıdaki değerler yalnızca kitaptaki örnek cihaza aittir. ${K8('1283')}</p>
    <ul>
      <li><b>Mod:</b> DDD, 60/dk; taşiaritmi tedavisi açık. ${K8('1283')}</li>
      <li><b>Pil:</b> 3,1 V; bu cihazda değişim sınırı (ERI) 2,45 V. ${K8('1283')}</li>
      <li><b>Pacing yükü:</b> atriyum %87, ventrikül %95. ${K8('1283')}</li>
      <li><b>Hız bölgeleri ve tedavi sırası</b> (enerjiler J cinsinden) ${K8('1283')}
        <ul>
          <li>VT-1 (140/dk) → üç ATP dizisi → 30 → 36 → 36 × 2. ${K8('1283')}</li>
          <li>VT-2 (160/dk) → 17,5 → 30 → 36 → 36 × 2. ${K8('1283')}</li>
          <li>VF (182/dk) → 17,5 → 36 → 36 × 4. ${K8('1283')}</li>
        </ul></li>
      <li><b>Üst izleme ve sensör hızları</b> 90 ve 110/dk, uyarılan ve algılanan atriyal atım sonrası AV gecikmeler 170 ve 150 ms. ${K8('1283')}</li>
      <li><b>Son yakalama eşikleri</b> (atriyum, sağ ve sol ventrikül sırasıyla) 1,0 / 1,25 / 1,5 V, güncel kablo empedansları 500 / 415 / 410 Ω. ${K8('1283')}</li>
      <li><b>Algılanan sinyal</b> atriyumda 2,2 mV, sağ ventrikülde 8,2 mV. ${K8('1283')}</li>
    </ul></div>
</section>

<section class="wrap blk ders-sec" id="kl38a-ozel">
  <h2>Cihaza yüksek enerji gönderen işlemler</h2>
  <p class="intro">Yüksek enerji cihazı etkileyebilir. ${K8('1282–1283')} İşleme göre akım yolunu, ışın alanını veya uyarı süresini değerlendirin. ${K8('1282–1283')}</p>
  ${sekil('enerji', 'Enerji kaynağını cihazdan uzaklaştırın', `Uzaklıklar merkezden ölçülen şematik örneklerdir. Doz göstergesi temsilidir, hasar eşiği göstermez. ${K8('1282–1283')}`)}

  <div class="tbl-wrap"><table class="tbl"><caption>İşleme göre risk ve önlem ${K8('1282–1283')}</caption>
    <thead><tr><th scope="col">İşlem</th><th scope="col">Sorun</th><th scope="col">Ne yapılır?</th></tr></thead>
    <tbody>
      <tr><td><b>Kardiyoversiyon</b></td><td>Eski unipolar kablolarda akım jeneratörle kablo ucu arasında dolaşır; anterior–lateral pedlerle yakalama kaybı ve sıfırlama bildirilmiştir. ${K8('1282')} Bipolar kabloda nadirdir. ${K8('1282')}</td><td>Ön–arka pedlerle ön pedin jeneratörden &gt;8 cm uzakta olduğu 44 hastalık çalışmada arıza görülmedi. ${K8('1282')}</td></tr>
      <tr><td><b>Radyofrekans ablasyon</b></td><td>Arıza nadir; sıfırlama, aşırı ya da yetersiz algılama. ${K8('1282')}</td><td>Kateter jeneratöre ve kablolara değmez; akımın uçtan dönüş pedine yolu cihazdan uzak tutulur. ${K8('1282')}</td></tr>
      <tr><td><b>Şok dalgasıyla taş kırma</b></td><td>Başlangıçta CIED kontrendikasyondu; yeni teknoloji daha az enerji aktarır. ${K8('1282')}</td><td>K8’in aktardığı Kanada kılavuzu 15 cm mesafe önerir ve karında CIED varsa taş kırmayı kontrendike sayar. ${K8('1282–1283')} Başka bir çalışmada çoğu cihazda komplikasyon görülmedi; sorun çıkarsa cihaz hemen yeniden programlanır. ${K8('1282–1283')}</td></tr>
      <tr><td><b>Radyasyon</b></td><td>Tanısal doz genellikle önemli etki yapmaz; tedavi ışını devreye doğrudan zarar verebilir. ${K8('1283')}</td><td>K8’e göre cihaz alanın dışında kalır, birikmiş doz &lt;5 Gy tutulur. ${K8('1283')} Bazen jeneratör önceden cerrahiyle taşınır. ${K8('1283')}</td></tr>
      <tr><td><b>Elektrokonvülsif tedavi (EKT)</b></td><td>Doğrudan cihaz hasarı bildirilmemiştir. ${K8('1283')} Akımın ya da miyopotansiyellerin aşırı algılanması bağımlı hastada pacing’i susturabilir; uygunsuz ICD tedavisi gelişebilir. ${K8('1283')}</td><td>Uyarı &lt;5 saniyeyse anlamlı aşırı algılama ve şok beklenmez. ${K8('1283')} Uzunsa asenkron mod + antitaşikardi kapalı. ${K8('1283')} Her hastada mıknatıs hazır. ${K8('1283')}</td></tr>
      <tr><td><b>Endoskopi</b></td><td>Çoğunda koter kullanılmaz. ${K8('1283')} Kullanılanlarda uygunsuz ICD tedavisi bildirilmiştir. ${K8('1283')}</td><td>Koter planlanıyorsa aynı EMI değerlendirmesi ve CIED ekibiyle görüşme. ${K8('1283')}</td></tr>
    </tbody></table></div>
  <p>EKT tekrarlanan bir tedavidir; CIED ekibi ile psikiyatrist planı baştan birlikte kurar. ${K8('1283')} EKT, cihazdan bağımsız olarak sinüs taşikardisi ve ventriküler aritmi de yapabilir. ${K8('1283')} EKT anestezisi: <a href="#/dersler/klinik/09c">09c</a>; ablasyon ve cihaz takılması: <a href="#/dersler/klinik/38b">38b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl38a-yeni">
  <h2>Micra ve subkutan ICD: alışılmış kural nerede bozulur?</h2>
  <p class="intro">Micra’da mıknatıs sensörü yoktur, mıknatıs hiçbir şey yapmaz. ${K8('1284')} S-ICD ise mıknatısa öteki ICD’ler gibi yanıt verir ve bunu bip sesiyle bildirir. ${K8('1284')}</p>
  ${sekil('yeni', 'Kablosuz pil ve subkutan ICD nerede durur?', `Eğitim amaçlı çizim. ${K8('1284')}`)}

  <div class="cols">
    <div class="card"><h3>Micra (kablosuz kalp pili)</h3><ul>
      <li>Kablo kırığı ve enfeksiyon gibi kablo komplikasyonlarından kaçınmak için geliştirildi. ${K8('1284')}</li>
      <li>Kitapta anlatılan model tek odacıklıdır ve femoral venden sağ ventriküle yerleştirilir. ${K8('1284')} Modları VVIR, VVI, VOO ve OVO’dur. ${K8('1284')}</li>
      <li>K8, EMI bekleniyorsa <b>programlayıcıyla VOO’ya</b> geçilmesini önerir. ${K8('1284')} Cihazda tam boyutlu pillerle aynı programlayıcı kullanılır. ${K8('1284')} Kitabın yayımlandığı dönemde perioperatif veri sınırlıydı. ${K8('1284')}</li>
    </ul></div>
    <div class="card"><h3>S-ICD</h3><ul>
      <li>2012’de defibrilasyon için onaylandı. ${K8('1284')} Kalıcı bradikardi uyarımı veya ATP gerekmeyen ve malign ventriküler aritmi riski taşıyan hastalarda kullanılır. ${K8('1284')} Damar erişimi güçse avantaj sağlar ve transvenöz kablo çıkarma sorununu önler. ${K8('1284')}</li>
      <li>Tümü göğüs kafesinin dışındadır. ${K8('1284')} Jeneratör solda, altıncı interkostal aralıkta ön ile orta aksiller çizgi arasında; kablo ksifoide, oradan sol parasternal kenar boyunca yukarı tünellenir. ${K8('1284')}</li>
      <li>Uzun süreli pacing yapamaz. ${K8('1284')} Yalnız şoktan sonra derin bradikardide 30 saniye boyunca 50/dk pace edebilir. ${K8('1284')}</li>
      <li>Mıknatıs taşiaritmi tedavisini askıya alır, kaldırılınca eski ayar döner. ${K8('1284')} Bip duyulmuyorsa duyulana kadar mıknatısı kaydırın. ${K8('1284')}</li>
      <li>Aksiller yerleşim nedeniyle ameliyatta en iyisi yeniden programlamaktır; kapatınca dış defibrilatör pedlerini yapıştırın. ${K8('1284')}</li>
    </ul></div>
  </div>
  <div class="note plain"><b>Atlas notu.</b> Kitap Micra’yı ABD’de onaylı tek kablosuz pil sayar ${K8('1284')}; Micra VR ve AV mıknatısa yanıt vermezken Aveir VR ve DR yanıt verebilir. Pile bağımlı Micra hastasında göbek üstü EMI bekleniyorsa asenkron programlama planlayın.</div>
</section>

<section class="wrap blk ders-sec" id="kl38a-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Pacing kodu, mıknatıs, EMI ve özel cihazlar üzerine üç soru; her önermeyi ayrı ayrı doğru ya da yanlış olarak işaretleyin.</p>
  <div data-viz="mtf" data-q="kl38a-1"></div>
  <div data-viz="mtf" data-q="kl38a-2"></div>
  <div data-viz="mtf" data-q="kl38a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl38a-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Sol göğsünde cihaz bulunan bir hastaya göbek üstünde elektif cerrahi planlanıyor. Cihaz kartı yanında değil. Göğüs grafisinde sağ ventrikül kablosunun ucuna doğru kalın bir bölüm görülüyor; EKG’de QRS’lerin hemen hepsinden önce spike var. Cerrah monopolar koter kullanmak istiyor. Bu hastayı ameliyata nasıl hazırlarsınız?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Cihazı tanı:</strong> Kalın bölüm şok bobinidir; cihaz ICD’dir. ${K8('1277')} Koroner sinüste kablo arar, CRT olup olmadığını belirlerim. ${K8('1277')}</li>
    <li><strong>Bağımlılığı belirle:</strong> Bağımlılık varsayımıyla önlem alır, CIED ekibinden altta yatan ritmi ve bağımlılığı doğrularım. ${K8('1277–1278')} ${K8('1281')}</li>
    <li><strong>Bilgi alışverişi:</strong> Son 6 ay içinde sorgulama raporu, takılma nedeni, pil ömrü (&gt;3 ay), eşik ve mıknatıs yanıtı; karşılığında cerrahi alan, EMI, kardiyoversiyon veya defibrilasyon olasılığı, pozisyon ve ameliyat sonrası planı. ${K8('1276–1278')}</li>
    <li><strong>EMI riskini tart:</strong> Göbek üstü cerrahide bipolar koter isterim. ${K8('1278–1280')} Olmazsa en az 2 saniye arayla 4 saniyeden kısa saf kesme vuruşları ve akımı jeneratör–kalp hattından uzak tutan plak isterim. ${K8('1273')} ${K8('1278')}</li>
    <li><strong>Cihaz planı:</strong> Taşiaritmi tedavisi kapatılır, pacing asenkron moda programlanır, hız yanıtı kapatılır. ${K8('1279–1280')} Mıknatıs tek başına yetmez, çünkü ICD’nin pilini asenkron yapmaz. ${K8('1279–1280')}</li>
    <li><strong>İzlem ve yedek:</strong> Dış defibrilasyon/pacing pedleri, mıknatıs, pletismografi; pace hızı ile nabız hızını karşılaştırırım. ${K8('1280–1281')}</li>
    <li><strong>Ameliyat sonrası:</strong> Cihaz sorgulanıp taşiaritmi tedavisi açılana kadar hasta monitörden ayrılmaz. ${K8('1273')} ${K8('1281')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Elektif algoritmayı çizin: EMI göbek üstünde mi → pil mi, ICD mi → pile bağımlı mı → eylem. ${K8('1280')} ICD kolunda iki ayrı eylem gösterin: taşiaritmi tedavisini kapatmak ve bağımlı hastada asenkron moda programlamak. ${K8('1280')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Aynı hasta acil cerrahiye gelse ve CIED ekibine ulaşılamasa ne yaparsınız? ${K8('1281–1282')} (2) Koter sırasında EKG okunmuyor, nabız dalgası kayboldu: ilk isteğiniz nedir? ${K8('1273')} ${K8('1280–1281')} (3) Cihaz kalp pili ya da Micra olsaydı mıknatıs ne yapardı? ${K8('1279')} ${K8('1284')} (4) Ameliyatta kardiyoversiyon gerekirse pedleri nereye koyarsınız? ${K8('1282')}</div>
</section>

<section class="wrap blk ders-sec" id="kl38a-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Kod sırası: pace edilen, algılanan, yanıt, hız modülasyonu, çok bölgeli pacing. ${K8('1274–1275')} DOO hiçbir şeyi algılamaz; EMI’ye karşı bu yüzden seçilir. ${K8('1274–1275')}</li>
    <li>Grafide şok bobini ICD’yi, koroner sinüs kablosu CRT’yi gösterir. ${K8('1277–1278')} Sorgulama: pilde 12, ICD ve CRT’de 6 ay; pil ömrü &gt;3 ay. ${K8('1277–1278')}</li>
    <li>Mıknatıs: kalp pillerinin çoğunda asenkron pacing, ICD’de pacing modu değişmeden taşiaritmi tedavisinin askıya alınması, Micra’da etki yok. ${K8('1279')} ${K8('1284')}</li>
    <li>Göğüsteki cihazda koter ve plak göbeğin altındaysa programlama ya da mıknatıs gerekmez; göbek üstünde önce cihaz türüne, sonra bağımlılığa göre karar verilir. ${K8('1280')}</li>
    <li>Göbek üstü EMI’de pile bağımlı ICD hastası ve CRT için asenkron moda yeniden programlama. ${K8('1280')}</li>
    <li>Acilde QRS’lerin çoğundan önce spike varsa hastayı bağımlı kabul edin ve nabzı izleyin. ${K8('1281')} Göbek üstü EMI’de ICD için mıknatıs, dış pedler ve &lt;5 saniyelik vuruşlar kullanın. ${K8('1281–1282')}</li>
    <li>Taşiaritmi tedavisi kapatılan hasta, tedavi yeniden açılmadan monitörden ayrılmaz. ${K8('1281')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="38a"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/37e">← Kapalı kalp ameliyatları (PDA, koarktasyon, BT şant), kateterizasyon, erişkin KKH (ACHD), pediatrik EP ve MRG</a>
    <a href="#/dersler/klinik/38b">Sonraki: Elektrofizyoloji laboratuvarında anestezi: cihaz implantasyonu, lazer lead ekstraksiyonu ve kateter ablasyonu (HFJV/ICE) →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler });

  VERI.sorular['kl38a-1'] = soru(1, 'NASPE/BPEG kodu, pacing modları ve cihazların işlevi hakkında aşağıdakilerden hangileri doğrudur?', 'K8 C1 B38 · Temel cihaz işlevi', [
    { t: 'NASPE/BPEG kodunun ikinci harfi pace edilen odacığı gösterir.', d: false, n: 'Yanlış. Birinci harf pace edilen, ikinci harf algılanan odacıktır [[K8 C1 s. 1274]].' },
    { t: 'DOO modunda kalp pili kalbin kendi elektriksel aktivitesini algılamaz.', d: true, n: 'Doğru. DOO asenkrondur; iki odacığı altta yatan ritimden bağımsız, sabit hızla pace eder [[K8 C1 s. 1275]].' },
    { t: 'DDI modunda supraventriküler taşikardi sırasında ventrikül atriyumla aynı hızda pace edilir.', d: false, n: 'Yanlış. Bu risk DDD modundadır; DDI hızlı atriyal hızı ventriküle aktarmaz [[K8 C1 s. 1275]].' },
    { t: 'Transvenöz ICD, bradikardide kalp pili işlevi de görebilir.', d: true, n: 'Doğru. Transvenöz ICD bradikardide uyarım sağlar [[K8 C1 s. 1275]]. S-ICD’de bu destek şok sonrası kısa süreyle sınırlıdır [[K8 C1 s. 1284]].' },
    { t: 'CRT’de sol ventrikül kablosu interatriyal septumdan geçirilerek sol ventrikül boşluğuna yerleştirilir.', d: false, n: 'Yanlış. Standart yol koroner sinüstür; kablo lateral duvara bitişik yerleştirilir [[K8 C1 s. 1276]].' }
  ]);

  VERI.sorular['kl38a-2'] = soru(2, 'Mıknatıs uygulaması ve elektromanyetik girişim (EMI) hakkında aşağıdakilerden hangileri doğrudur?', 'K8 C1 B38 · EMI ve mıknatıslar', [
    { t: 'Mıknatıs yanıtı etkin bir ICD’ye mıknatıs uygulanması taşiaritmi algılamasını durdurur, ancak cihazın pacing modunu asenkron yapmaz.', d: true, n: 'Doğru. Şok tedavisi önlenir, alttaki kalp pilinin modu değişmez [[K8 C1 s. 1279]].' },
    { t: 'K8’de anlatılan transvenöz Medtronic kalp pilinde, pil ömrü yeterliyken mıknatıs hızı 65/dk’dır.', d: false, n: 'Yanlış. Yeterli pilde 85/dk, elektif değişim döneminde 65/dk’dır [[K8 C1 s. 1279]].' },
    { t: 'Mıknatıs uygulamak, EMI’ye bağlı elektriksel sıfırlamayı önler.', d: false, n: 'Yanlış. Mıknatıs da yeniden programlama da sıfırlamayı engellemez; kaynağı jeneratörden uzak tutmak gerekir [[K8 C1 s. 1279]].' },
    { t: 'Jeneratör göğüsteyken cerrahi alan da dönüş plağı da göbeğin altındaysa cihazın yeniden programlanması gerekmez.', d: true, n: 'Doğru. Algoritmada göbek üstünde EMI yoksa programlama ya da mıknatıs uygulaması gerekmez; mıknatıs odada bulunur [[K8 C1 s. 1280]].' },
    { t: 'Bipolar koter, doğrudan cihaza uygulanmadıkça EMI oluşturmaz.', d: true, n: 'Doğru. Akım alanı küçüktür ve ucun iki kutbuyla sınırlıdır [[K8 C1 s. 1278]].' }
  ]);

  VERI.sorular['kl38a-3'] = soru(3, 'CIED’li hastanın perioperatif yönetimi ve yeni cihazlar hakkında aşağıdakilerden hangileri doğrudur?', 'K8 C1 B38 · Perioperatif yönetim ve gelişen teknolojiler', [
    { t: 'Micra kablosuz kalp pili, üzerine mıknatıs konduğunda VOO moduna geçer.', d: false, n: 'Yanlış. Micra’nın mıknatıs sensörü yoktur; VOO moduna programlayıcıyla alınır [[K8 C1 s. 1284]].' },
    { t: 'ICD ya da CRT cihazı olan hastada ameliyat öncesi son 6 ay içinde yapılmış bir sorgulama raporu bulunmalıdır.', d: true, n: 'Doğru. İzole kalp pilinde bu süre 12 aydır [[K8 C1 s. 1276]].' },
    { t: 'Subkutan ICD, şoktan sonra gelişen derin bradikardide 30 saniye boyunca 50/dk hızla pace edebilir.', d: true, n: 'Doğru. Cihaz uzun süreli pacing sağlayamaz; yalnız bu kısa şok sonrası destek vardır [[K8 C1 s. 1284]].' },
    { t: 'Transözofageal pacing için AV iletinin sağlam olması gerekir.', d: true, n: 'Doğru. Sol atriyumu uyardığından tam AV blokta etkisizdir [[K8 C1 s. 1278]].' },
    { t: 'Koroner sinüs kablosu, tek odacık kablosuna göre santral kateterizasyon sırasında daha kolay yerinden çıkabilir.', d: true, n: 'Doğru. Koroner sinüste kabloyu sabitleyen bir düzenek yoktur [[K8 C1 s. 1281]].' }
  ]);
})();
