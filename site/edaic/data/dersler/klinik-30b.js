VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl30b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['preop', 'Preoperatif değerlendirme'],
    ['havayolu', 'Pozisyon ve hava yolu'],
    ['apne', 'Güvenli apne süresi'],
    ['ventilasyon', 'PEEP, rekruitman, ekstübasyon'],
    ['ilac', 'İlaç dozu: hangi ağırlık?'],
    ['rejyonal', 'Aspirasyon, rejyonal, izlem'],
    ['postop', 'Masa, sıvı, postoperatif'],
    ['reop', 'Komplikasyon ve reoperasyon'],
    ['gec', 'Geç dönem ve diğer cerrahiler'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/30b'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 30 · Ders 30b · Miller ek',
    baslik: 'Obezite ve bariatrik cerrahide anestezi yönetimi, ilaç dozlaması ve komplikasyonlar',
    lede: `Obez hastada apne sırasında oksijen satürasyonu hızla düşebilir. ${K8(362)} Bu ders o süreyi uzatan pozisyon ve basıncı, her ilacın hangi ağırlığa göre dozlanacağını ve Roux-en-Y sonrası yeniden ameliyatın neden ayrı bir aspirasyon sorunu olduğunu anlatır. ${K8('360–367')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl30b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl30b-preop">
  <h2>Preoperatif değerlendirme: indüksiyon için iki uyarı</h2>
  <p class="intro">Uyku çalışmasında apne-hipopne indeksinin (AHİ) 30’u aşması hızlı ve şiddetli desatürasyonu, sürekli pozitif hava yolu basıncının (CPAP) 10’u aşması olası zor maske ventilasyonunu düşündürür. ${K8(360)}</p>
  ${sekil('uyku', 'Uyku çalışması indüksiyon için ne söyler?', `Eşikler (AHİ 30, CPAP 10) kaynaktandır ${K8(360)}; hava yolu kesiti şematiktir.`)}
  <p>Morbid obezitenin eldeki en iyi uzun süreli tedavisi bariatrik cerrahidir. ${K8(360)} Ancak birden çok organ sistemi etkilenmiş olabileceğinden her bariatrik girişim önemli morbidite ve mortalite riski taşır. ${K8(360)} Preoperatif risk sınıflaması yüksek riskli hastayı seçmeye yarar; perioperatif dönemin tümü yine ayrıntılı planlanır. ${K8(360)} Uygun değerlendirme, hazırlık ve perioperatif yönetimle, bilinen koroner arter hastalığı (KAH) olsa bile morbidite ve mortalite KAH’sızlarla kıyaslanabilir düzeydedir. ${K8(360)}</p>
  <div class="cols">
    <div class="card"><h3>Sorgulayın ve inceleyin</h3><ul>
      <li>Hipertansiyon, diyabet, kalp yetmezliği, obezite hipoventilasyon sendromu ${K8(360)}</li>
      <li>Ağırlık öyküsü, önceki ameliyatlar ve sonuçları; hava yolu ve damar yolunda yaşanan güçlük, yoğun bakım gereksinimi ${K8(360)}</li>
      <li>Dispepsi <i>Helicobacter pylori</i> enfeksiyonunu düşündürebilir. ${K8(361)} Enfeksiyon saptanırsa standart tedavi uygulanır. ${K8(361)}</li>
    </ul></div>
    <div class="card"><h3>Önerilen laboratuvar</h3><ul>
      <li>Açlık kan şekeri, lipid profili ${K8(360)}</li>
      <li>Böbrek ve karaciğer fonksiyonunu gösteren serum testleri ${K8(360)}</li>
      <li>Tam kan sayımı, ferritin, B12 vitamini ${K8(360)}</li>
      <li>Tirotropin, 25-hidroksivitamin D ${K8(360)}</li>
    </ul></div>
  </div>
  <p><b>Obstrüktif uyku apnesi (OUA).</b> Perioperatif risk üzerindeki etkisi tartışmalıdır; yine de hastaların çoğu gece oksimetresi, polisomnografi ya da ikisiyle taranır. ${K8(361)} CPAP önerilirse hasta evde tedaviye başlamaya ve perioperatif dönem boyunca sürdürmeye teşvik edilir. ${K8(361)} ASA ve Anestezi ve Uyku Tıbbı Derneği, tanı almış ve tanısız ama riskli hastalar için literatür ile uzman görüşüne dayalı öneriler yayımlamıştır. ${K8(361)} OUA’da eşlik eden hastalıklar anesteziklerin solunum üzerindeki olumsuz etkilerini ağırlaştırabilir. ${K8(361)} Anestezik ajan riskine ilişkin bilgi ise olgu anlatımlarına dayanır; en iyi yönetimi sınayan çalışma azdır. ${K8(361)} Günübirlik uygunluk, bir gece yatış, opioid ve NSAİİ kullanımı, boyun çevresi ve cerrahi yaklaşımın sonuca etkisi ise yüksek düzeyli kanıtla yanıtlanmış değildir. ${K8(361)} Tarama araçları ve ayaktan seçim için <a href="#/dersler/klinik/21a">Ders 21a</a>’ya bakın.</p>
  <p><b>Karaciğer.</b> Fonksiyon bozukluğu, özellikle alkole bağlı olmayan yağlı karaciğer hastalığı sıktır; yaygınlığı hem perioperatif riski hem sonucu etkiler. ${K8(361)}</p>
  <div class="card"><h3>Bariatrik cerrahi için kontrendikasyon kabul edilebilecek durumlar ${K8(361)}</h3><ul>
    <li>Portal hipertansiyon ve sirotik karaciğer hastalığı ${K8(361)}</li>
    <li>Stabil olmayan KAH; kontrol edilemeyen şiddetli OUA ${K8(361)}</li>
    <li>Kontrol edilemeyen psikiyatrik bozukluk; zihinsel engellilik (IQ &lt; 60); ameliyatı anlayamama ${K8(361)}</li>
    <li>Ameliyat sonrası kısıtlamalara uyamayacağını düşündüren işaretler; sürmekte olan ilaç bağımlılığı ${K8(361)}</li>
    <li>5 yıllık sağkalım beklentisi düşük kanser ${K8(361)}</li>
  </ul><p>Çoğu durumda eşlik eden hastalıkların ameliyat öncesinde yönetilmesi, çok yüksek riski kabul edilebilir düzeye indirebilir. ${K8(361)}</p></div>
</section>

<section class="wrap blk ders-sec" id="kl30b-havayolu">
  <h2>Pozisyon ve hava yolu: önce rampa, sonra laringoskop</h2>
  <p class="intro">Obez hastada laringoskopi için verilen pozisyon, pozisyonla ilgili bütün konuların en önemlisidir: rampada kulak, sternumla aynı yatay düzleme gelir. ${K8('361–362')}</p>
  ${sekil('pozisyon', 'Rampa ve bası noktaları', `Rampa ve bası noktaları ${K8('361–363')}, masa ve destekler ${K8(365)}.`)}
  <p>Hazır pozisyon cihazı kullanılabilir ya da battaniye ve çarşaflarla rampa yapılabilir. ${K8(362)} Rampa direkt laringoskopiyle entübasyonu kolaylaştırabilir. ${K8(362)} Koklama, nötr baş ve rampanın karşılaştırması <a href="#/dersler/klinik/02a">Ders 02a</a>’dadır.</p>
  <h3>Zor entübasyonu ne öngörür?</h3>
  <p>Güçlük genellikle kısa ve kalın boyna, büyük dile ve farenksteki fazla yumuşak dokuya bağlanır. ${K8(361)} Ancak morbid obezite her zaman zor laringoskopi demek değildir. ${K8(361)} Çalışmalarda hem pozisyonlar hem bulgular farklıdır. ${K8('361–362')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Obezitede zor laringoskopi ve entübasyon çalışmaları</caption>
    <thead><tr><th scope="col">Çalışma ve pozisyon</th><th scope="col">Bulgu</th></tr></thead>
    <tbody>
      <tr><td>VKİ’den bağımsız olarak en iyi koklama pozisyonu</td><td>Orofaringeal Mallampati sınıfı ve VKİ zor laringoskopiyi öngörebilir. ${K8(361)}</td></tr>
      <tr><td>Yalnız obezler; omuz altı destekli, baş yüksek, boyun ekstansiyonda</td><td>VKİ zor entübasyonla ilişkisiz; yüksek Mallampati “olası sorunları” öngördü, yine de 100 hastanın 99’u direkt laringoskopiyle entübe edildi. ${K8(361)}</td></tr>
      <tr><td>Zayıf ve obezler; 30° yarı yatar, baş koklama pozisyonunda</td><td>Obezlerde tek bağımsız risk faktörü Mallampati III–IV (özgüllük %62, pozitif öngörü değeri %29). Yazarlara göre obezde entübasyon daha zordur. ${K8(362)}</td></tr>
      <tr><td>Ses teli düzeyinde cilt–trakea ön yüzü ultrasonu; koklama</td><td>Yalnız fazla pretrakeal yumuşak doku ve boyun çevresi ilişkili. ${K8(362)} Tiromental mesafe, ağız açıklığı, boyun hareketi, Mallampati ve OUA ilişkisiz. ${K8(362)}</td></tr>
      <tr><td>35 çalışmalık meta-analiz; hava yolu patolojisi yok</td><td>Zor entübasyon obezlerde üç kat sık; yetersiz pozisyon bunu açıklayabilir. ${K8(362)}</td></tr>
      <tr><td>Morbid obezde rampa ile koklama karşılaştırması</td><td>Laringeal görünüm rampada anlamlı olarak daha iyi. ${K8(362)}</td></tr>
      <tr><td>Morbid obez; rampa</td><td>Mallampati III–IV ve erkek cinsiyet ilişkili. ${K8(362)} OUA, boyun çevresi ve VKİ ilişkisiz. ${K8(362)}</td></tr>
    </tbody></table></div>
  <p>Her hastada küçük ağız açıklığı, büyük öne çıkık dişler, sınırlı boyun hareketi ve retrognati aranır. ${K8(362)} Bariatrik cerrahide videolaringoskopi, direkt laringoskopiye göre glottisi daha iyi gösterir ve entübasyon süresini kısaltır. ${K8(362)}</p>
  <p><b>Kararsız kalınca uyanık bakış.</b> Orta düzey sedasyon ve topikal anesteziyle direkt laringoskopi yapılır. ${K8(362)} Laringoskopik görünüme göre ya genel anestezi altında entübasyona ya da uyanık, sedasyonlu fiberoptik entübasyona geçilir. ${K8(362)} Laringeal maske ve fiberoptik bronkoskop dahil acil hava yolu ekipmanı hazır bekler. ${K8(362)}</p>
  <h3>Ameliyat pozisyonu ve bası</h3>
  <p>Pozisyon komplikasyonlarının obezlerde daha sık olduğunu gösteren kanıta dayalı çalışma yoktur; yine de ek özen makuldür. ${K8(361)}</p>
  <ul>
    <li><b>Sırtüstü:</b> Gluteal kaslara binen bası bile rabdomiyolize, böbrek yetmezliğine ve ölüme yol açabilir. ${K8(361)}</li>
    <li><b>Yüzüstü:</b> Jel ped ve rulolara aşırı yük binebilir. ${K8(361)} Bası noktaları kontrol edilmelidir. ${K8(361)} İyi desteklenmiş bölgelerde bile cilt hasarı oluşabilir; uzun ameliyatta doku nekrozu ve enfeksiyon gelişebilir. ${K8(361)}</li>
    <li><b>Lateral dekübit:</b> Altta kalan kalçayı basıdan korumak güçtür. ${K8(361)} Aksilladaki fazla doku nedeniyle aksiller rulo konamayabilir ya da gerekmeyebilir. ${K8(361)}</li>
    <li><b>Litotomi:</b> Standart ayak destekleri bacak ağırlığını taşımayabilir. ${K8(361)} Bası yaralanması ve kompartman sendromu riskini azaltmak için bacaklar askıda olabildiğince kısa kalmalıdır. ${K8(361)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl30b-apne">
  <h2>Güvenli apne süresi: pozisyon ve basıncın etkisi</h2>
  <p class="intro">%100 oksijenle denitrojenasyondan sonra SpO₂ obez hastada 3 dakikadan kısa sürede %90’a iner; VKİ’si normal hastada bu 6 dakika sürer. ${K8(362)}</p>
  ${sekil('apne', 'SpO₂ eşiğe ne zaman iner?', `Çalışmaların sonlanım noktaları ve oksijen uygulamaları farklı olabilir; süreler yalnız aynı çalışma içinde karşılaştırılır. ${K8('362–363')}`)}
  <p>Neden hızlıdır? Vital kapasite, inspiratuar kapasite, ekspiratuar rezerv hacmi ve fonksiyonel rezidüel kapasite (FRC) azalmıştır. ${K8(362)} Sırtüstü ve dekübit yatışta kapanma kapasitesi tidal solunuma yaklaşır ya da içine girer. ${K8(362)} Hem akciğerin hem solunum sisteminin kompliyansı düşüktür. ${K8(362)} Temel mekanik <a href="#/dersler/fizyoloji/86">Fizyoloji 86</a>’da işlenmiştir. Uygun önlem alınırsa OUA indüksiyonda desatürasyon riskini bağımsız olarak artırmaz. ${K8(362)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Preoksijenasyonda ne denendi, ne değişti?</caption>
    <thead><tr><th scope="col">Uygulama</th><th scope="col">Sonuç</th></tr></thead>
    <tbody>
      <tr><td>Sırtüstü preoksijenasyonda 10 cmH₂O CPAP</td><td>Entübasyon sonrası PaO₂ daha yüksek, atelektazi daha az ${K8(362)}</td></tr>
      <tr><td>Preoksijenasyonda CPAP + indüksiyon sonrası maskeyle PEEP ve mekanik ventilasyon</td><td>Hipoksemisiz apne 2 dakikadan 3 dakikaya uzar ${K8(362)}</td></tr>
      <tr><td>Sırtüstü, 7,5 cmH₂O CPAP ile 3 dakika</td><td>SpO₂’nin %90’a inme süresi değişmez ${K8(362)}</td></tr>
      <tr><td>Pozitif basınç yok, 25° baş yukarı (sırt rampada)</td><td>%92’ye inme süresi uzar; indüksiyondan hemen önceki PaO₂ daha yüksektir ${K8(362)}</td></tr>
      <tr><td>Entübasyon sonrası 5 dakika %50 oksijen/%50 hava, sonra devre ayrılır</td><td>%92’ye iniş sırtüstü 2 dakika; sırt 30° yukarıda 30 saniye, 30° ters Trendelenburg’da 1 dakika daha uzun ${K8(363)}</td></tr>
    </tbody></table></div>
  <p>30° ters Trendelenburg ayrıca alveolar–arteriyel (A–a) oksijen farkını, tepe ve plato basınçlarını azaltır, toplam solunum kompliyansını artırır. ${K8(363)} Gaz değişimi bozukluğu bel–kalça oranıyla ilişkilidir ve morbid obez erkeklerde kadınlardan daha olasıdır. ${K8(362)}</p>
  <div class="card"><h3>Bölüm yazarlarının kurumundaki sıra ${K8(363)}</h3><ol>
    <li>Preoksijenasyondan önce göğüs kafesi 25–30° eğime gelecek biçimde rampa; gerekirse ardından ters Trendelenburg ${K8(363)}</li>
    <li>Pozitif basınçla 3–5 dakika %100 oksijen ${K8(363)}</li>
    <li>Evde CPAP kullanan hastada maskeyle CPAP ya da basınç desteği, evdeki basınç düzeyinde; diğerlerinde 8–10 cmH₂O CPAP ${K8(363)}</li>
    <li>İndüksiyondan sonra 8–10 cmH₂O PEEP; hipotansiyona dikkat ${K8(363)}</li>
  </ol><p>Bölüm yazıldığında yazarlar bu hasta grubunda oksijenasyon ve solunum mekaniğinin idamesine özgü yayımlanmış kılavuz bulunmadığını bildiriyordu. ${K8(363)}</p></div>
</section>

<section class="wrap blk ders-sec" id="kl30b-ventilasyon">
  <h2>İdame ve ekstübasyon: önce aç, sonra PEEP ile açık tut</h2>
  <p class="intro">Anestezi boyunca gaz değişim birimleri yeniden kapanabilir; rekruitman manevrasının ardından PEEP uygulamak, ikisini tek başına uygulamaktan üstündür. ${K8('362–363')}</p>
  ${sekil('peep', 'Pnömoperitonyum altında alveol: aç ve açık tut', `Basınçlar kaynaktandır ${K8(363)}; alveol ve diyafram çizimi şematiktir.`)}
  <ul>
    <li><b>Tidal hacmi büyütmek çözüm değildir:</b> 13’ten 22 mL/kg’a kademeli artış gaz değişimini düzeltmez, hava yolu basıncını yükseltir. ${K8(363)}</li>
    <li><b>10 cmH₂O PEEP:</b> Nöromüsküler blok altında solunum mekaniği, PaO₂ ve A–a farkındaki yarar obezde normal kilolulara göre daha belirgindir. ${K8(363)}</li>
    <li><b>Rekruitman + PEEP:</b> 10 saniye, 55 cmH₂O’ya kadar kesintisiz şişirme ve ardından PEEP atelektaziyi önler, oksijenasyonu iyileştirir. ${K8(363)}</li>
    <li><b>Genel anestezi</b> vital kapasiteyi obez hastada normal kiloludan daha çok düşürür. ${K8(363)}</li>
  </ul>
  <p><b>Pnömoperitonyum</b> pulmoner direnci artırır, dinamik kompliyansı azaltır. ${K8(363)} Bu sırada pozisyonu, tidal hacmi ya da solunum hızını değiştirmek A–a farkını etkilememiştir. ${K8(363)} Bir çalışmada 50 cmH₂O ile yinelenen rekruitman ve ardından 12 cmH₂O PEEP, PaO₂’yi artırmış ancak vazopresör gerektiren hipotansiyona yol açmıştır. ${K8(363)} Normal FRC’yi koruyan 15 ± 1 cmH₂O PEEP de intravasküler hacim genişletici gerektirmiştir. ${K8(363)} Laparoskopinin genel etkileri <a href="#/dersler/klinik/05c">Ders 05c</a>’dedir.</p>
  <p>Rampayla birlikte preoksijenasyon, indüksiyon ve idamede PEEP kullanmak A–a farkını azaltır. ${K8(363)} Basınç desteği ve maskeyle BiPAP da oksijenasyonu ve solunum mekaniğini korumaya yarar. ${K8(363)}</p>
  <h3>Ekstübasyon sırası</h3>
  <ol>
    <li>Uyanmadan önce hastayı baş yukarı pozisyona getirin. ${K8(363)}</li>
    <li>Nöromüsküler bloğu tam geri çevirin. ${K8(363)}</li>
    <li>Spontan solunum başlayınca basınç desteğinde tutulabilir. ${K8(363)}</li>
    <li>Kas gücü yeterliyse, hasta uyanıksa ve komutlara uyuyorsa ekstübasyon düşünülebilir. ${K8(363)}</li>
    <li>Hemen maskeyle basınç desteği ya da CPAP verilebilir. ${K8(363)} Erken PEEP ve non-invaziv ventilasyon solunum fonksiyonunu 24 saat sonrasına kadar iyileştirir. ${K8(363)} Derlenmede CPAP, özellikle OUA için CPAP önerilmiş hastalarda uygulanır. ${K8(363)}</li>
  </ol>
  <div class="note plain"><b>Atlas notu.</b> Kitap kas gücü için kesintisiz tetaniyi ya da başı 5 saniye kaldırmayı tarif eder ${K8(363)} ancak bu testler rezidüel bloğu dışlamaz. Güncel öneri, kantitatif izlemde adduktor pollisiste TOF oranının ≥ 0,9 olmasıdır.</div>
</section>

<section class="wrap blk ders-sec" id="kl30b-ilac">
  <h2>İlaç dozu: her ilaç için doğru ağırlığı seçin</h2>
  <p class="intro">Miller’da ilaç, yağda çözünürlüğüne göre toplam (TVA) ya da ideal vücut ağırlığıyla (İVA) dozlanır; yağsız vücut kütlesi (YVK) ise yaklaşık İVA’nın %120’si kabul edilir. ${K8(364)}</p>
  ${sekil('doz', 'Doz ağırlığı seçicisi', `Ağırlıklar örnektir; YVK ≈ 1,2 × İVA ve ilaç–ağırlık eşleşmeleri kaynaktandır. ${K8(364)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Miller’a göre dozun dayandığı ağırlık</caption>
    <thead><tr><th scope="col">İlaç</th><th scope="col">Başlangıç</th><th scope="col">İdame ya da ek doz</th></tr></thead>
    <tbody>
      <tr><td>Propofol</td><td>İVA ${K8(364)}</td><td><b>TVA</b> ${K8(364)}</td></tr>
      <tr><td>Sufentanil</td><td>TVA ${K8(364)}</td><td><b>İVA</b> ${K8(364)}</td></tr>
      <tr><td>Remifentanil</td><td>İVA ${K8(364)}</td><td>Ayrı ağırlık verilmez</td></tr>
      <tr><td>Vekuronyum, rokuronyum</td><td>İVA ${K8(364)}</td><td>Yakın nöromüsküler izleme göre ${K8(364)}</td></tr>
      <tr><td>Sugammadeks</td><td>İVA (rokuronyuma benzer farmakokinetik, aşağıdaki nota bakın) ${K8(364)}</td><td>—</td></tr>
      <tr><td>Midazolam, fentanil, süksinilkolin, sisatrakuryum</td><td>TVA ${K8(364)}</td><td>Ayrı ağırlık verilmez</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas notu.</b> Kitap sugammadeksi İVA’ya göre dozlar ${K8(364)} ancak ürün bilgisi ise dozun gerçek (toplam) vücut ağırlığıyla hesaplanmasını belirtir. İVA ile eksik doz ve rezidüel blok riski doğabileceğinden geri dönüş kantitatif izlemle doğrulanmalıdır.</div>
  <p><b>Kuralın mantığı.</b> Geçmişte İVA, yağsız ağırlığın yerine kullanılabilir sanılmıştır. ${K8(364)} Hidrofilik ilaçlarda YVK, kullanılacak ağırlığı tahmin etmeye yarar. ${K8(364)} Lipofilik ilaçların, özellikle benzodiazepin ve barbitüratların dağılım hacmi obezitede değişir. ${K8(364)} Prokainamid ve remifentanil istisnadır: Miller bu ilaçların dağılım hacmiyle lipofiliklik arasında ilişki bildirmez. ${K8(364)}</p>
  <p>TVA’ya göre hesap daha büyük benzodiazepin, fentanil ya da sufentanil dozu çıkarabilir. ${K8(364)} Bu nedenle doz, istenen klinik etkiye göre ayarlanır. ${K8(364)} Hastayı uyutmak için ise gerçek ağırlığın düşündürdüğünden az propofol yeter. ${K8(364)} Temel bilimler kaynağı midazolam ve fentanil bolusunda İVA ya da yağsız ağırlığı önerir; farkın farmakokinetik arka planı <a href="#/dersler/fizyoloji/86">Fizyoloji 86</a>’dadır. [[K1 s. 428]]</p>
  <ul>
    <li><b>Blok derinliği ilaç seçiminden önemlidir.</b> Morbid obezde tam blok hem cerrahi koşulları hem mekanik ventilasyonu kolaylaştırır. ${K8(364)}</li>
    <li><b>OUA’da abartılı yanıt:</b> Opioid, propofol ve benzodiazepinler faringeal tonusu azaltıp hava yolunu kapatabilir. ${K8(363)} İnhalasyon ajanları, özellikle tonsil hipertrofili çocuklarda, CO₂’ye solunum yanıtını azaltır. ${K8(363)}</li>
    <li><b>Çocuk verisi:</b> OUA öyküsü olan, spontan soluyan entübe çocukların yarısında 0,5 µg/kg IV fentanille apne gelişmiştir. ${K8('363–364')} Aksi kanıtlanana dek aynı ihtiyat obez erişkine uygulanır. ${K8('363–364')}</li>
    <li>Miller, solunumu korumak amacıyla α₂-agonist <b>deksmedetomidini</b> örnek verir. ${K8(364)} Bazal solunuma daha hızlı dönüş teorik bir avantajdır. ${K8(364)}</li>
    <li><b>Volatil ajan:</b> Kan–gaz ve yağ–kan dağılım katsayılarına göre seçilir. ${K8(364)} Bazı veriler desfluranla uyanmanın sevofluran ve propofolden hızlı ve tutarlı olduğunu gösterir; bazıları sevofluranla farkı klinik olarak anlamsız bulur. ${K8(364)}</li>
    <li><b>Nitröz oksit:</b> Analjezik katkısına ve hızlı atılımına karşın Miller kaçınmayı yeğler. ${K8(364)} Obezde oksijen gereksinimi yüksektir; kısa girişimlerde sınırlı önem taşıyan bağırsak distansiyonu laparoskopik ve robotik bariatrik cerrahiyi zorlaştırabilir. ${K8(364)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl30b-rejyonal">
  <h2>Aspirasyon, rejyonal anestezi ve izlem: karar kiloya değil, eşlik eden duruma bakar</h2>
  <p class="intro">Obezite tek başına ne aspirasyon riskini artırır ne de invaziv izlem gerektirir; epidural boşluk ise daha dardır ve aynı ilaç daha yukarı yayılır. ${K8(364)}</p>
  ${sekil('epidural', 'Aynı epidural hacim, daha yüksek blok', `Boşluk genişliği ve yayılım düzeyi şematiktir; kaynak sayı vermez. ${K8(364)}`)}
  <h3>Aspirasyon</h3>
  <p>Aç kalan obez hasta ile anesteziden 2 saat önce 300 mL’ye kadar berrak sıvı içen obez hastada mide sıvı hacmi ve pH aynıdır. ${K8(364)} Vücut yapısının anestezi sırasında reflüyü öngördüğüne dair kanıt bulunamamıştır. ${K8(364)} Diyabetlide ise karında şişkinlik, doluluk hissi ve kadın cinsiyet gecikmiş mide boşalmasıyla ilişkilidir. ${K8(364)}</p>
  <p>Riski artıran başka özellik varsa asit baskılayıcı ilaçlarla (örneğin proton pompası inhibitörüyle) profilaksi düşünülür; hızlı sıralı indüksiyon veya uyanık fiberoptik entübasyon da seçenektir. ${K8(364)}</p>
  <h3>Rejyonal anestezi ve epidural analjezi</h3>
  <ul>
    <li>Obstetrik deneyim, epidural ve spinalin büyük vücut yüzeyli hastada güvenli ve uygulanabilir olduğunu gösterir. ${K8(364)}</li>
    <li>Kateteri yerleştirmek zordur ve kateter epidural boşluktan çıkabilir. ${K8(364)} Uzun iğne ya da özel ultrason probu gerekebilir. ${K8(364)}</li>
    <li>Sefalik yayılım arttığından doz dikkatle ayarlanır; yüksek blok obezde daha ağır solunum sıkıntısı yapar. ${K8(364)} Segment başına doz azaltımı <a href="#/dersler/klinik/14c">Ders 14c</a>’dedir.</li>
    <li>Epidural analjezinin genel sonucu iyileştirdiğine dair kanıt azdır. ${K8(364)} Laparoskopinin yaygınlaşmasıyla bu konunun önemi azalmıştır. ${K8(364)} En anlamlı yarar, açık laparotomide torasik epiduralle vital kapasitenin daha az düşmesidir. ${K8(364)}</li>
  </ul>
  <h3>İzlem ve damar yolu</h3>
  <p>Eşlik eden hastalıklar invaziv izlem gerektirebilir. ${K8(364)} Bariatrik cerrahi adaylarında birden çok eşlik eden hastalık sık görüldüğünden girişimsel izlem oranı yüksektir. ${K8(364)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Hangi durumda ne eklenir?</caption>
    <thead><tr><th scope="col">Durum</th><th scope="col">Yaklaşım</th></tr></thead>
    <tbody>
      <tr><td>Eşlik eden ciddi hastalık yok</td><td>Gastrik baypas (GBP) rutin izlemle güvenle yapılabilir ${K8(364)}</td></tr>
      <tr><td>Pulmoner hipertansiyon ve kor pulmonale, obezite hipoventilasyon sendromu gibi ciddi hastalık</td><td>Pulmoner arter kateteri ya da transözofageal ekokardiyografi gerekebilir ${K8(364)}</td></tr>
      <tr><td>Periferik damar yolu güç</td><td>Santral venöz yolun sık bir gerekçesidir. ${K8(364)} Ultrason rehberliği girişimi kolaylaştırır ve komplikasyonları azaltabilir ${K8(364)}</td></tr>
      <tr><td>Manşon uygun yerleşmiyor</td><td>Arter kateteri gerekebilir; kan gazları ventilasyon ve ekstübasyona yol gösterir ${K8(364)}</td></tr>
      <tr><td>Yüksek derin ven trombozu ve pulmoner emboli riski</td><td>Miller, koruyucu inferior vena kava (İVK) filtresinin ameliyat öncesinde de kullanıldığını bildirir ${K8(364)} ${K8(366)}</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl30b-postop">
  <h2>Masa, sıvı ve postoperatif bakım: ek oksijen hipoventilasyonu gizleyebilir</h2>
  <p class="intro">Ek oksijen hipoventilasyon tanısını geciktirebilir; bu yüzden ameliyat sonrası morbid obez hastada kapnometri kritik önem taşır. ${K8(365)}</p>
  ${sekil('monitor', 'Oksijen altında hipoventilasyon', `Dalgalar ve eğilim şematiktir; kaynak sayı vermez. ${K8(365)}`)}
  <h3>Ameliyathane ve sıvı</h3>
  <ul>
    <li>Masa hastanın ağırlığını taşımalıdır. ${K8(365)} Yetersiz taşıma kapasitesi hem hastayı hem ekibi tehlikeye atar. ${K8(365)} Hasta sedasyon ve uyku boyunca bağlı tutulabilir; kemerle birlikte altına konan kum torbası benzeri minder kaymayı önleyebilir. ${K8(365)}</li>
    <li>Kol ve omzu anatomik pozisyonda tutmak için kol tahtasına ek destek gerekebilir. ${K8(365)} Kollar yana sabitlenecekse geniş, yastıklı kol kızakları kullanılır. ${K8(365)} Isı en iyi basınçlı hava ısıtıcısıyla korunur. ${K8(365)}</li>
    <li>Hipovolemi uzamış prerenal tabloya ve akut tübüler nekroza katkıda bulunabilir. ${K8(365)} Miller, normal kilolulara göre daha fazla sıvı gerekebileceğini bildirir. ${K8(365)} Aktarılan örnekte 2–3 saatlik girişimde bile 3–4 L kristalloid gerekebilir. ${K8(365)}</li>
    <li>Tek merkezli geriye dönük veride ameliyat sonrası birincil akut böbrek yetmezliği yaklaşık %2’dir. ${K8(365)} Riski VKİ > 50 kg/m², uzun cerrahi, böbrek hastalığı öyküsü ve perioperatif hipotansiyon artırır. ${K8(365)}</li>
  </ul>
  <h3>Analjezi</h3>
  <p>İntravenöz hasta kontrollü analjezi (HKA) ile torasik epiduralin birbirine net üstünlüğü yoktur; seçimi açık ya da laparoskopik teknik yönlendirebilir. ${K8(365)} Miller’ın ekibi açık GBP’de epidurali yeğler, süperobezde yaklaşık %80 başarı bildirir ve indüksiyondan önce epidurali sınamayı önerir. ${K8(365)}</p>
  <p>Çoğu hastada makul seçenek, yara infiltrasyonu + opioid HKA + opioid dışı ilaçlardır. ${K8(365)} Lokal anestezik kesiden önce preemptif verilebilir. ${K8(365)} Asetaminofen (oral, IV), NSAİİ, düşük doz ketamin ve deksmedetomidin opioid gereksinimini ve yan etkilerini azaltır. ${K8(365)}</p>
  <h3>Derlenme ve servis</h3>
  <ul>
    <li><b>Solunum:</b> Yazarların merkezinde aynı birimde sürekli nitelikli hemşirelik bakımı, olabildiğince uzun CPAP ya da BiPAP, nabız oksimetresi ve end-tidal CO₂ izlemi. ${K8(365)}</li>
    <li><b>Zor hava yolu işareti:</b> Kol bandı, yatak, dosya ve elektronik kayıt işaretlenir. ${K8(365)} Anestezistin odaya bıraktığı not, entübasyonun zor olduğunu ve hava yolunun hangi yöntemle sağlandığını resüsitasyon ekibine bildirir. ${K8(365)}</li>
    <li><b>Bulantı–kusma:</b> Derlenme ünitesinden çıkışı geciktirebilir. ${K8(365)} Karın içi cerrahi riski artırır, mide manipülasyonu da katkıda bulunabilir. ${K8(365)} Ondansetron, deksametazon ve kontrendike değilse skopolamin bandıyla multimodal profilaksi; aspirasyonu, yara ve anastomoz ayrılmasını önlemeyi amaçlar. ${K8(365)}</li>
    <li><b>ERAS:</b> Preoperatif eğitim, kısa açlık, multimodal analjezi ve antiemetik, aşırı sıvıdan kaçınma, erken hareket ve beslenme, teşvik spirometrisi. ${K8(365)} Sleeve gastrektomide medyan yatış 2 günden 1 güne inmiş, komplikasyon ve yeniden yatış değişmemiştir. ${K8(365)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl30b-reop">
  <h2>Komplikasyon ve reoperasyon: pilorsuz poş geri akışı durduramaz</h2>
  <p class="intro">Roux-en-Y GBP sonrası ince bağırsak tıkanırsa içerik mide poşuna geri akabilir, çünkü arada bunu önleyecek pilor yoktur. ${K8(366)}</p>
  ${sekil('roux', 'Tıkalı Roux-en-Y: poştan aspirasyona, sondadan dikiş hattına', `Anatomi sadeleştirilmiştir. ${K8(366)}`)}
  <p>Bariatrik cerrahi güvenli kabul edilir; yine de yatış sırasındaki yeniden ameliyat ölüm riskiyle yakından ilişkilidir. ${K8(365)} Bağırsak kaçağı da birçok ölüme yol açmıştır. ${K8(365)} Diğer risk faktörleri ileri yaş, aşırı obezite, kötü fiziksel kapasite, konjestif kalp yetmezliği ve böbrek yetmezliğidir. ${K8(365)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Laparoskopik ve açık cerrahi</caption>
    <thead><tr><th scope="col">Sonuç</th><th scope="col">Laparoskopik</th><th scope="col">Açık</th></tr></thead>
    <tbody>
      <tr><td>Hastane içi ölüm (bariatrik cerrahi)</td><td>%0,17 ${K8(365)}</td><td>%0,79 ${K8(365)}</td></tr>
      <tr><td>Morbidite (GBP)</td><td>%3,4 ${K8(365)}</td><td>%7,4 ${K8(365)}</td></tr>
      <tr><td>Yeniden ameliyat (GBP)</td><td>%3,6 ${K8(365)}</td><td>%4,9 ${K8(365)}</td></tr>
      <tr><td>Ortalama yatış (GBP)</td><td>2 gün ${K8(365)}</td><td>3 gün ${K8(365)}</td></tr>
    </tbody></table></div>
  <p>Hastanede görülen morbidite dört kümede toplanır: yara, gastrointestinal, pulmoner ve kardiyovasküler. ${K8(365)} Laparoskopi her kümede oranı belirgin düşürür. ${K8(365)}</p>
  <div class="cols">
    <div class="card"><h3>Erken komplikasyonlar ${K8(366)}</h3><ul>
      <li>Kanama, dehidrasyon ${K8(366)}</li><li>Enfeksiyon, peritonit, pnömoni ${K8(366)}</li><li>Anastomoz kaçağı, perforasyon ${K8(366)}</li><li>Bağırsak obstrüksiyonu ${K8(366)}</li><li>Derin ven trombozu, pulmoner emboli ${K8(366)}</li><li>Ölüm ${K8(366)}</li>
    </ul></div>
    <div class="card"><h3>Geç komplikasyonlar ${K8(366)}</h3><ul>
      <li>Anoreksi, beslenme sorunları, yağda çözünen vitamin ve B12 eksikliği ${K8(366)}</li><li>Kolelitiyazis, kolesistit, pankreatit ${K8(366)}</li><li>Poşta genişleme ya da daralma, marjinal ülser ${K8(366)}</li><li>Gastroözofageal reflü, yutma güçlüğü ${K8(366)}</li><li>Ameliyat yerinde herniasyon, ince bağırsak tıkanıklığı ${K8(366)}</li>
    </ul></div>
  </div>
  <div class="note plain"><b>Atlas notu.</b> Kitabın kutusu B12’yi yağda çözünen vitamin eksiklikleri içinde anar ${K8(366)} ancak B12 suda çözünür.</div>
  <p><b>Yeniden ameliyatın en sık nedenleri</b> karın içi kanama, anastomoz kaçağı, sütür hattı ayrılması, ince bağırsak tıkanması ve derin yara enfeksiyonudur; hepsinde genel anesteziyle laparotomi gerekebilir. ${K8('365–366')} Tromboz profilaksisine karşın derin ven trombozu ya da emboli gelişebilir ve vena kava filtresi için anestezi gerekebilir. ${K8(366)} Açık obezite cerrahisinde venöz tromboembolizm riski erkeklerde, alt ekstremite ödeminde ve pulmoner hipertansiyonda daha yüksektir. ${K8(366)}</p>
  <h3>Erken reoperasyonda anestezi planı</h3>
  <ol>
    <li><b>Önceki anestezi kaydını açın:</b> hava yolunda işe yarayan pozisyon ve teknik. ${K8(366)}</li>
    <li><b>Hipovolemiyi arayın:</b> kan kaybı, yetersiz sıvı, vazodilatasyon, ateş ve enfeksiyona bağlı fark edilmeyen kayıplar. ${K8(366)}</li>
    <li><b>Aspirasyonu hesaba katın:</b> postoperatif ileus, ince bağırsak obstrüksiyonu ve poş ile Roux kolu arasında pilor bulunmaması. ${K8(366)}</li>
    <li><b>Poşu boşaltma kararını cerrahla verin:</b> Obstrüksiyonda indüksiyondan hemen önce dikkatle konan nazogastrik ya da orogastrik tüp basıncı düşürebilir; yeni ama sağlam dikiş hattını bozabilir. ${K8(366)} Ayrılan hat laparotomide onarılabilir, tüp drenaj için bırakılabilir. ${K8(366)}</li>
    <li><b>Uzun ventilasyona hazırlanın:</b> cerrahinin kapsamı, sıvı ve kan gereksinimi, peritonitin şiddeti, sepsis ve süren diğer riskler belirler. ${K8(366)}</li>
    <li><b>Ağrı planını yenileyin:</b> Gereksinim ilk ameliyattan farklı olabilir. ${K8(366)} Hemodinamisi yeterince stabil hastada indüksiyondan önce epidural kateter konabilir; laparotomi yapılan obezde özellikle değerlidir. ${K8(366)}</li>
  </ol>
</section>

<section class="wrap blk ders-sec" id="kl30b-gec">
  <h2>Geç dönem ve diğer cerrahiler: kilo gitse de iz kalır</h2>
  <p class="intro">Ağır malnütrisyonda albümin düşer, ilaçların albümine bağlanan bölümü azalır; anestezi rejimi buna göre kurulur. ${K8(366)}</p>
  ${sekil('albumin', 'Albümin düşünce serbest ilaç', `Molekül sayıları şematiktir. ${K8(366)}`)}
  <div class="cols">
    <div class="card"><h3>Protein ve enerji malnütrisyonu</h3><p>Kilo kaybı çok hızlı ya da hedefin ötesinde olabilir. ${K8(366)} Steatore, şiddetli diyare, hipoalbüminemi, marasmus, ödem ve hiperfaji görülebilir. ${K8(366)} Ağır olguda enteral ya da parenteral beslenme, aşırı kilo kaybı ve hipoalbüminemi için cerrahi revizyon gerekebilir. ${K8(366)}</p></div>
    <div class="card"><h3>Nörolojik komplikasyonlar</h3><p>GBP sonrası polinöropati, poliradikülonöropati, miyelopati, ensefalopati ve optik nöropati gelişebilir. ${K8(366)} En sık miyelopatidir ve yaklaşık 10 yıl sonra ortaya çıkar; B12 ve bakır eksikliği eşlik eder. ${K8(366)} Bu hastalarda belirgin beslenme eksiklikleri olabilir ancak diğer nörolojik tablolarla ilişkili özgül bir eksiklik profili bulunmamıştır. ${K8(366)}</p></div>
  </div>
  <p>Nörolojik belirtiler genellikle yeniden cerrahi gerektirmez, ama yeni ya da ek birer eşlik eden hastalık olarak değerlendirilir. ${K8(366)}</p>
  <p><b>Haftalar ya da yıllar sonra gelen hasta.</b> Anastomoz darlığı veya ülseri, ventral fıtık, gastrogastrik fistül, ciddi reflü ve ince bağırsak tıkanması yeniden cerrahi gerektirebilir. ${K8(366)} Hasta sarkan derinin çıkarılması, liposaksiyon ya da mide bandının ayarlanması veya çıkarılması için de başvurabilir. ${K8(366)} Eski anestezi kaydını hava yolu ve ağrı açısından inceleyin. ${K8(366)} Verilen kilo ve diyabet, hipertansiyon ile OUA’daki düzelme planı önemli ölçüde değiştirebilir. ${K8(366)}</p>
  <h3>Bariatrik dışı cerrahide obez hasta</h3>
  <p>Bu alanda morbiditeyi inceleyen çalışma azdır. ${K8('366–367')} 6336 hastalık seride (Dindo ve ark.) elektif genel cerrahi sonrası komplikasyonların sıklığı ve şiddeti, yara enfeksiyonu dışında, obezlerde farklı değildi; komplikasyon türleri de benzerdi. ${K8(367)} Yara enfeksiyonunun obezlerde arttığını başka çalışmalar da gösterir. ${K8(367)} Bağımsız risk faktörleri cerrahinin ciddiyeti ve açık cerrahiydi. ${K8(367)} Jinekolojik, ortopedik, kardiyovasküler, ürolojik ve nakil cerrahisinde ise artmış risk bildiren çalışmalar da, değişmediğini bildirenler de vardır. ${K8(367)} Riskin yüksek olduğu düşüncesi, kısmen teknik güçlüklerin yarattığı algıdan doğuyor olabilir. ${K8(367)}</p>
  <p>Miller, morbid obez hastalarda laparoskopik kolesistektominin açık girişimden %25 daha uzun sürdüğünü bildirir. ${K8(367)} Yara enfeksiyonunun çok daha az olması yine de laparoskopiyi destekler. ${K8(367)}</p>
</section>

<section class="wrap blk ders-sec" id="kl30b-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Hava yolu ve oksijenasyon, ilaç dozu ve indüksiyon, postoperatif dönem ve reoperasyon üzerine üç soru.</p>
  <div data-viz="mtf" data-q="kl30b-1"></div>
  <div data-viz="mtf" data-q="kl30b-2"></div>
  <div data-viz="mtf" data-q="kl30b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl30b-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Roux-en-Y gastrik baypastan kısa süre sonra ince bağırsak obstrüksiyonu nedeniyle yeniden laparotomi gereken hastayı değerlendirin. ${K8(366)} Anestezi yönetiminizi anlatın.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Hızlı değerlendirme:</strong> Önceki anestezi kaydında hava yolu pozisyonu ve tekniği; hipovolemi (kanama, yetersiz sıvı, ateş, vazodilatasyon) ve sepsis. ${K8(366)} sürekli pozitif hava yolu basıncının (CPAP) 10’un üstünde olması olası zor maske demektir. ${K8(360)}</li>
    <li><strong>Aspirasyon:</strong> İleus, obstrüksiyon ve poş çıkışında pilor bulunmaması riski artırır. ${K8(366)} İndüksiyon öncesi poş dekompresyonunu dikiş hattı riskiyle birlikte cerrahla tartışırım. ${K8(366)} Hızlı sıralı indüksiyon ya da uyanık fiberoptik entübasyonu düşünürüm. ${K8(364)}</li>
    <li><strong>Pozisyon ve preoksijenasyon:</strong> Göğüs 25–30° eğimde, kulak–sternum hizasında rampa, gerekirse ters Trendelenburg; 3–5 dakika %100 oksijen. ${K8('362–363')} Yazarların protokolünde evde CPAP kullananlarda ev basıncı esas alınır. ${K8(363)}</li>
    <li><strong>İlaç ağırlığı:</strong> Propofol ve rokuronyum başlangıcı İVA’ya, süksinilkolin ve fentanil TVA’ya göre; fentanili etkiye göre ayarlarım. ${K8(364)}</li>
    <li><strong>Ventilasyon:</strong> Büyük tidal hacim yerine rekruitman + PEEP; hipotansiyonu izler, hacim ve vazopresöre hazır olurum. ${K8(363)}</li>
    <li><strong>İzlem ve analjezi:</strong> Manşon uymuyorsa arter kateteri, damar yolu güçse ultrasonla santral yol. ${K8(364)} Hemodinami yeterince stabilse indüksiyon öncesi epidural düşünülebilir. ${K8(366)}</li>
    <li><strong>Sonrası:</strong> Sepsis ve peritonit varsa uzun ventilasyon olasılığı. ${K8(366)} Ekstübasyon uyanık, baş yukarı ve tam geri dönüşle; ${K8(363)} ardından end-tidal CO₂ izlemi. ${K8(365)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Yandan rampadaki hastayı çizin: kulak–sternum yatay çizgisi ve 25–30° göğüs eğimi. ${K8('362–363')} Yanına Roux-en-Y’yi ekleyin: küçük poş, gastrojejunostomi, poş çıkışında pilor bulunmaması ve tıkanıklıktan poşa geri akış oku. ${K8(366)}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Obez hastada apne süresini neler değiştirir, kanıt ne söyler? ${K8('362–363')} (2) Propofol ve sufentanilin başlangıç ve idame dozlarında hangi ağırlıklar kullanılır? ${K8(364)} (3) Her obez hastaya hızlı sıralı indüksiyon gerekir mi? ${K8(364)} (4) Ek oksijen alan hastada neden kapnometri istersiniz? ${K8(365)} (5) Yıllar önce GBP geçirmiş hastada hangi nörolojik komplikasyonları araştırırsınız? ${K8(366)}</div>
</section>

<section class="wrap blk ders-sec" id="kl30b-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>AHİ > 30 hızlı desatürasyon, CPAP > 10 olası zor maske uyarısıdır. ${K8(360)}</li>
    <li>Rampada kulak sternum hizasındadır; göğüs 25–30° eğimdedir. ${K8('362–363')} Yazarlar 3–5 dakika %100 oksijenle preoksijenasyonda evde CPAP kullananlarda ev basıncını, diğerlerinde 8–10 cmH₂O CPAP’ı kullanır. ${K8('362–363')}</li>
    <li>Laparoskopide bir çalışmada 50 cmH₂O rekruitman ve 12 cmH₂O PEEP ile vazopresör, diğerinde 15 ± 1 cmH₂O PEEP ile hacim desteği gerekmiştir. ${K8(363)}</li>
    <li>Miller’da başlangıç ağırlığı: propofol, rokuronyum, vekuronyum ve remifentanil İVA; süksinilkolin, sisatrakuryum, midazolam, fentanil ve sufentanil TVA. ${K8(364)} İdamede propofol TVA’ya, sufentanil İVA’ya döner. ${K8(364)} Sugammadeks için yukarıdaki ürün bilgisi uyarısına bakın.</li>
    <li>Obezite tek başına aspirasyon riski ya da invaziv izlem gerekçesi değildir. ${K8(364)}</li>
    <li>Ek oksijen hipoventilasyonu gizleyebilir; postoperatif izleme kapnometri eklenir. ${K8(365)}</li>
    <li>Roux-en-Y reoperasyonunda pilorsuz poş aspirasyona açıktır; sonda kararı dikiş hattı riski nedeniyle cerrahla verilir. ${K8(366)}</li>
    <li>Geç dönemde B12 ve bakır eksikliğiyle miyelopati, hipoalbüminemiyle azalmış ilaç bağlanması akılda tutulur. ${K8(366)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="30b"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/30a">← Obezite sınıflaması, metabolik sendrom, uyku apnesi ve bariatrik cerrahi teknikleri</a>
    <a href="#/dersler/klinik/31">Sonraki: Robotik cerrahide anestezi: sistem güvenliği, fizyolojik etkiler ve çoklu branş yönetimi →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl30b-1'] = soru(1, 'Morbid obez hastada hava yolu ve perioperatif oksijenasyon için aşağıdakilerden hangileri doğrudur?', 'K8 C2 B58 · Hava yolu ve oksijenasyon', [
    { t: 'Rampa pozisyonunda çene ucu ile ksifoid aynı yatay düzleme getirilir.', d: false, n: 'Yanlış. Rampada kulak sternumla yatay düzlemde hizalanır. [[K8 C2 s. 362]]' },
    { t: 'Entübasyon sonrası apnede 30° ters Trendelenburg, SpO₂’nin %92’ye inme süresini sırtüstüne göre yaklaşık 1 dakika uzatır.', d: true, n: 'Doğru. Sırtüstü süre 2 dakikadır; sırtın 30° yükseltilmesi 30 saniye, 30° ters Trendelenburg 1 dakika ekler. [[K8 C2 s. 363]]' },
    { t: 'Tidal hacmi 13’ten 22 mL/kg’a çıkarmak obez hastada gaz değişimini belirgin düzeltir.', d: false, n: 'Yanlış. Gaz değişimi iyileşmez, hava yolu basınçları artar. [[K8 C2 s. 363]]' },
    { t: 'Sırtüstü pozisyonda 3 dakika 7,5 cmH₂O CPAP ile preoksijenasyon, SpO₂’nin %90’a inme süresini iki katına çıkarır.', d: false, n: 'Yanlış. Bu uygulama süreyi değiştirmemiştir. [[K8 C2 s. 362]]' },
    { t: 'Rekruitman manevrasının ardından PEEP uygulanması, ikisinin tek başına uygulanmasından daha iyi pulmoner koruma sağlar.', d: true, n: 'Doğru. 10 saniye 55 cmH₂O’ya kadar şişirme ve ardından PEEP atelektaziyi önler; tek başlarına aynı korumayı sağlamazlar. [[K8 C2 s. 363]]' }
  ]);

  VERI.sorular['kl30b-2'] = soru(2, 'Miller’a göre obez hastada ilaç dozu ve indüksiyon için aşağıdakilerden hangileri doğrudur?', 'K8 C2 B58 · İlaçlar ve indüksiyon', [
    { t: 'Süksinilkolin ve sisatrakuryum dozu toplam vücut ağırlığına göre belirlenir.', d: true, n: 'Doğru. Midazolam, fentanil ve sufentanil başlangıcı da toplam ağırlığa dayanır. [[K8 C2 s. 364]]' },
    { t: 'Propofolün idame dozu ideal vücut ağırlığına göre ayarlanır.', d: false, n: 'Yanlış. Propofolün başlangıcı ideal, idamesi toplam ağırlığa göredir; sufentanilde durum terstir. [[K8 C2 s. 364]]' },
    { t: 'Yağsız vücut kütlesi genellikle ideal vücut ağırlığının yaklaşık %120’si olarak hesaplanır.', d: true, n: 'Doğru. Bu ağırlık hidrofilik ilaçların dozunu ayarlamada yararlıdır. [[K8 C2 s. 364]]' },
    { t: 'Obezite tek başına hızlı sıralı indüksiyon gerektirir.', d: false, n: 'Yanlış. Obezite kendi başına riski artırmaz; profilaksi ve hızlı sıralı indüksiyon ek risk özelliği olanda düşünülür. [[K8 C2 s. 364]]' },
    { t: 'Aynı epidural doz obez hastada normal kiloluya göre daha yukarı yayılabilir.', d: true, n: 'Doğru. Epidural aralık daha küçüktür; bu nedenle kateter dozu dikkatle ayarlanır. [[K8 C2 s. 364]]' }
  ]);

  VERI.sorular['kl30b-3'] = soru(3, 'Miller’ın aktardığı verilere göre bariatrik cerrahi sonrası dönem için aşağıdakilerden hangileri doğrudur?', 'K8 C2 B58 · Postoperatif dönem ve komplikasyonlar', [
    { t: 'Ek oksijen hipoventilasyonun tanınmasını geciktirebilir.', d: true, n: 'Doğru. Bu nedenle kapnometri morbid obez hastanın postoperatif izleminde kritiktir. [[K8 C2 s. 365]]' },
    { t: 'Roux-en-Y sonrası ince bağırsak obstrüksiyonunda bağırsak içeriğinin mide poşuna geri akmasını önleyecek pilor yoktur.', d: true, n: 'Doğru. Bu yapı, reoperasyon indüksiyonunda aspirasyon riskini artırır. [[K8 C2 s. 366]]' },
    { t: 'İndüksiyon öncesi konan nazogastrik tüp yeni, sağlam bir anastomoz hattını bozma riski taşımaz.', d: false, n: 'Yanlış. Tüp poş basıncını düşürür ama yeni dikiş hattını bozabilir; karar cerrahla birlikte verilir. [[K8 C2 s. 366]]' },
    { t: 'Gastrik baypastan sonra en sık nörolojik komplikasyon, yaklaşık 10 yıl sonra ortaya çıkan miyelopatidir.', d: true, n: 'Doğru. Miyelopatili hastalarda B12 vitamini ve bakır eksikliği görülür. [[K8 C2 s. 366]]' },
    { t: 'Hastane içi ölüm oranı açık bariatrik cerrahide laparoskopik cerrahiden yüksektir.', d: true, n: 'Doğru. Oranlar açık cerrahide %0,79, laparoskopik cerrahide %0,17’dir. [[K8 C2 s. 365]]' }
  ]);
})();
