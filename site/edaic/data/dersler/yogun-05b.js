VERI.sorular = VERI.sorular || {};
VERI.sorular['yb05b-1'] = {
  no: 1, kok: 'Bir soluğun başlangıcı ve sonu', kagit: 'Paper B · Yoğun bakım', kaynak: '[[K7 s. 2521–2523]]',
  onermeler: [
    {t:'İnspiratuvar hedefe ulaşılması her zaman ekspirasyonu başlatır.', d:false, n:'Hedef, solukta ulaşılacak düzeyi belirtir. [[K7 s. 2522]] Ekspirasyonu başlatan ölçüt çevrim değişkenidir. [[K7 s. 2522]]'},
    {t:'Zaman tetiklemesinde hasta çabası olmadan inspirasyon başlayabilir.', d:true, n:'Ayarlı sıklığın belirlediği süre dolunca cihaz soluğu başlatır. [[K7 s. 2521]]'},
    {t:'Basınç çevrimli cihazda büyük kaçak ekspirasyona geçişi engelleyebilir.', d:true, n:'Kaçak nedeniyle çevrim için gereken basınç oluşmayabilir. [[K7 s. 2522]]'},
    {t:'Hacim çevriminde basınç güvenlik sınırı aşılırsa cihaz ayarlı hacmi tamamlar.', d:false, n:'Cihaz ayarlanan hacmi vermeden ekspirasyona geçebilir. [[K7 s. 2522]]'},
    {t:'Ekshale tidal hacmin en doğru ölçüm yeri ventilatörün ekspirasyon valfidir.', d:false, n:'Kitap, devre genişlemesinin etkisini ayırmak için spirometrenin trakeal tüpte olmasını ister. [[K7 s. 2522]]'}
  ]
};
VERI.sorular['yb05b-2'] = {
  no: 2, kok: 'Zorunlu ve spontan soluklar', kagit: 'Paper B · Yoğun bakım', kaynak: '[[K7 s. 2525–2530]]',
  onermeler: [
    {t:'Hasta, asist-kontrol modunda zorunlu soluğu tetikleyebilir.', d:true, n:'Yeterli çaba ayarlanan zorunlu soluğu başlatır. [[K7 s. 2529]]'},
    {t:'Spontan solukta hasta hem tetiklemeyi hem çevrimi belirler.', d:true, n:'Hasta soluğun zamanını ve büyüklüğünü belirler. [[K7 s. 2525]]'},
    {t:'SIMV, mekanik soluğun spontan soluk üzerine binmesini önlemeye çalışır.', d:true, n:'Cihaz mekanik soluğu mümkünse spontan çabanın başlangıcıyla eşler. [[K7 s. 2527]]'},
    {t:'Konvansiyonel PCV, kompliyans azalsa da aynı tidal hacmi garanti eder.', d:false, n:'Basınç sınırı sabit kalırsa kompliyansın düşmesi yetersiz tidal hacme yol açabilir. [[K7 s. 2528]]'},
    {t:'IMV dizisinde spontan soluklara basınç desteği eklenebilir.', d:true, n:'Spontan solukta destek devrenin eklediği işi azaltırken zorunlu soluklar yedek sağlar. [[K7 s. 2530]]'}
  ]
};
VERI.sorular['yb05b-3'] = {
  no: 3, kok: 'Basınç desteği ve iki basınç düzeyi', kagit: 'Paper B · Yoğun bakım', kaynak: '[[K7 s. 2530–2532]]',
  onermeler: [
    {t:'Tek başına PSV, opioid sonrası frekans düşünce yedek hız sağlar.', d:false, n:'Frekansı hasta belirler ve saf PSV’de zorunlu yedek hız bulunmaz. [[K7 s. 2530]]'},
    {t:'IRV’de ekspirasyon tamamlanmadan yeni soluk başlarsa intrinsik PEEP oluşabilir.', d:true, n:'Hava hapsi yeni bir dengeye ulaşılana kadar fonksiyonel rezidüel kapasiteyi artırır. [[K7 s. 2532]]'},
    {t:'APRV’de yüksek basınç evresi boyunca spontan soluk engellenir.', d:false, n:'Hasta yüksek PEEP altında spontan soluyabilir. [[K7 s. 2532]]'},
    {t:'APRV’de kısa basınç salıvermesi CO₂ atılımına katkı sağlar.', d:true, n:'PEEP’in aralıklı düşürülmesi karbondioksit uzaklaştırılmasını destekler. [[K7 s. 2532]]'},
    {t:'Akciğer mekaniği değiştiğinde saf PSV ile sağlanan tidal hacim yetersiz kalabilir.', d:true, n:'Tidal hacim inspiratuvar akıma, hasta çabasına ve akciğer mekaniğine bağlıdır. [[K7 s. 2530]]'}
  ]
};

const YB05B_NAV = [
  ['gereksinim','Ventilasyon kararı'], ['faz','Soluk çevrimi'], ['cevrim','Çevrim ölçütleri'],
  ['kontrol','Kontrol değişkeni'], ['dizi','Soluk dizisi'], ['imv','IMV ve SIMV'],
  ['pc','Kontrollü soluklar'], ['psv','Basınç desteği'], ['irv','IRV ve APRV'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
const yb05bSekil = (id, baslik, okuma) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb05b_${id}">${okuma.map(s=>`<p>${s}</p>`).join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
const YB05B_OKUMA = {
  bitis: ['Basınç kontrollü zorunlu solukta önce basınç izini, sonra inspirasyonun sonunu işaretleyen geçişi bulun. [[K7 s. 2529]] Basınç hedefi önceden belirlenir ve ekspirasyona geçiş için seçilen inspirasyon süresinin dolması beklenir. [[K7 s. 2529]]','Basınç desteğini seçip aynı geçişi inspiratuvar akım üzerinde izleyin. [[K7 s. 2530]] Akım seçilmiş düzeye indiğinde akımdaki azalmayı algılayan cihaz desteği sonlandırır ve hava yolu basıncı başlangıç düzeyine döner. [[K7 s. 2530]]','Akım çevriminin kitapta verilen tipik örneğinde eşik, başlangıçtaki mekanik tepe inspiratuvar akımın %25’idir. [[K7 s. 2523]] Böyle bir solukta basınç düzeyi hedefi, akım eşiği ise inspirasyonun sonunu tanımlar. [[K7 s. 2522–2523]]'],
  pencere: ['CMV örneğinde ekspirasyonun başlangıcındaki refrakter dönemi tetikleme penceresi izler. [[K7 s. 2522]] Tetikleme penceresini seçin ve hasta sinyalini inspirasyonun başladığı anla karşılaştırın. [[K7 s. 2522]] Pencere içindeki çaba yeni soluğu başlatır. [[K7 s. 2522]]','Eşzamanlama penceresini seçin ve mekanik soluğun başlangıcını izleyin. [[K7 s. 2522]] Çaba bu pencereye düşerse cihaz vereceği soluğu hasta ile eşzamanlar. [[K7 s. 2522]]','İnspirasyon sonundaki eşzamanlama penceresinde algılanan sinyal, ekspirasyona geçişin hastayla eşlenmesine de olanak verir. [[K7 s. 2522]]'],
  basinc: ['Basınç çevrimini izlerken önce hava yolu basıncının ayarlı eşiğe ulaştığı anı bulun. [[K7 s. 2522]] Bu an inspirasyonun bitişini, o ana kadar verilen gaz da hastaya ulaşan tidal hacmi belirler. [[K7 s. 2522]]','Büyük kaçak seçildiğinde hava yolu basıncının eşik altında kaldığı örneği izleyin. [[K7 s. 2522]] Devre gerekli basınca ulaşamazsa basınçla çevrim tetiklenmez. [[K7 s. 2522]]','Dirençte ani artış seçildiğinde aynı basınç sınırına daha erken ulaşılır. [[K7 s. 2522]] İnspirasyonun erken sonlanması verilen tidal hacmi düşürür. [[K7 s. 2522]]'],
  maske: ['Yüze sıkı oturan maske, pozitif basıncın üst hava yoluna noninvaziv olarak uygulanmasına olanak verir. [[K7 s. 2519]]','Cihaz devresi ile alveoller arasında basınç farkı kurulduğunda gaz hastaya doğru akar. [[K7 s. 2520]]'],
  faz: ['Tetikleme için zaman, basınç, akım veya hacim önceden seçilen değere ulaşır. [[K7 s. 2521]]','İnspirasyon boyunca hedef değişken, basınç, hacim veya akımın ulaşacağı düzeyi tanımlar. [[K7 s. 2522]]','Çevrim ölçütüne ulaşılınca inspirasyon sona erer. [[K7 s. 2522]]','Ekspirasyon pasiftir ve sonraki tetiklemeye kadar sürer. [[K7 s. 2520–2521]]'],
  kayip_res: ['Ekspiratuvar tidal hacmi ölçen sensörü Y parça ile trakeal tüp arasında bulun. [[K7 s. 2522]]'],
  kayip: ['Devre kompliyansı, basınçtaki birim artış başına solunum devresinin ne kadar genişlediğini gösterir. [[K7 s. 2522]]','İnspirasyon basıncı 30 cmH₂O olduğunda devre kompliyansının 3’ten 5 mL/cmH₂O’ya çıkması, devrede kalan hacmi 90’dan 150 mL’ye çıkarır. [[K7 s. 2522]]'],
  kontrol: ['İnspirasyon başlarken tidal hacim ve akım ayarlanmışsa hacim kontrolü söz konusudur. [[K7 s. 2524]]','Başlangıçta ayarlanan basınç veya inspiratuvar çabayla orantılı değişen hava yolu basıncı, basınç kontrolünü gösterir. [[K7 s. 2524]]','Bu koşulların hiçbiri karşılanmıyorsa Şekil 58–2’deki karar yolu zaman kontrolüne çıkar. [[K7 s. 2524]]'],
  dizi: ['Her solukta hasta hem başlangıcı hem bitişi belirliyorsa ve zorunlu soluk yoksa dizi CSV’dir. [[K7 s. 2525–2527]]','Mekanik soluklarla birlikte spontan soluklara izin veriliyorsa dizi IMV’dir. [[K7 s. 2526–2527]]','Her soluk zorunluysa, hasta bunların bazılarını tetikleyebilse bile dizi CMV’dir. [[K7 s. 2527]]'],
  imv: ['Zorunlu hız 10–12 soluk/dk olduğunda ventilasyonun hemen tümünü makine üstlenebilir. [[K7 s. 2527]]','Zorunlu hız 1–2 soluk/dk olduğunda hasta neredeyse bağımsız solur. [[K7 s. 2527]]','Yorgun veya güçsüz hastada 4 soluk/dk gibi düşük bir yedek hız yetersiz kalabilir. [[K7 s. 2527]]'],
  pc: ['Aynı inspiratuvar basınçta direnç artar veya kompliyans azalırsa akım ve verilen tidal hacim değişir. [[K7 s. 2528]]','Hacim ventilasyonunda süre, akım ve tidal hacim önceden belirlenince aynı mekanik değişiklik inspiratuvar basıncı belirgin yükseltebilir. [[K7 s. 2528–2529]]'],
  psv: ['Hastanın başlattığı solukta cihaz akımı ayarlayarak inspirasyon boyunca seçilen pozitif basıncı sürdürür. [[K7 s. 2530]]','Akım eşik düzeyine inince geri besleme döngüsü ekspirasyonu başlatır ve hava yolu basıncı taban düzeyine döner. [[K7 s. 2530]]','Kitabın örneğinde 5 cmH₂O sürekli pozitif hava yolu basıncının üzerine 15 cmH₂O destek eklenir. [[K7 s. 2531]]'],
  irv: ['Normal örnekte inspirasyon/ekspirasyon süre oranı 1:3 iken ters oran örneğinde 1,5:1 olur. [[K7 s. 2532]]','APRV’de hasta yüksek basınçta spontan solurken kısa süreli basınç düşüşü CO₂ atılımına katkıda bulunur. [[K7 s. 2532]]']
};
const yb05bViz = (id, ad) => yb05bSekil(id, ad, YB05B_OKUMA[id]);

SAYFALAR['dersler/yogun/05b'] = {
  grup:'dersler', eyebrow:'Yoğun bakım · Bölüm 5 · Ders 05b', baslik:'Mekanik ventilasyon: ventilatör sınıflaması ve modlar',
  lede:'Bir soluğu kim başlatıyor, cihaz neyi sabit tutuyor ve ekspirasyona ne zaman geçiliyor? Aynı hasta çabasının farklı modlarda nasıl karşılandığını izleyin.',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${YB05B_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="yb05b-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="yb05b-gereksinim"><h2>Mekanik ventilasyona ne zaman ihtiyaç duyulur?</h2>
<p class="intro">Kritik hastada mekanik ventilasyon spontan solunumu destekler veya onun yerini alır. [[K7 s. 2518]] Kararı klinik değerlendirme belirler, ölçümler bu karara yol gösterir. [[K7 s. 2518–2519]]</p>
${yb05bViz('maske','Maske ve demir akciğer basıncı nereye uygular?')}
<p>Ventilatuvar yetmezlikte temel sorun CO₂’nin uzaklaştırılamamasıdır. [[K7 s. 2518]] Hipoksemide ise mekanik ventilasyon çoğunlukla pozitif basınç tedavisini tamamlar. [[K7 s. 2518]] <a href="#/dersler/fizyoloji/25">Ventilatuvar yetmezliğin fizyolojisi →</a></p>
<h3>Kararı destekleyen göstergeler</h3>
<table class="yb05b-tablo"><thead><tr><th>Ölçüm</th><th>K7’de verilen gösterge</th></tr></thead><tbody>
<tr><th>Arteriyel oksijen basıncı</th><td>Oda havasında PaO₂ &lt;50 mmHg. [[K7 s. 2519]]</td></tr>
<tr><th>Arteriyel karbondioksit basıncı</th><td>Metabolik alkaloz yokken PaCO₂ &gt;50 mmHg. [[K7 s. 2519]]</td></tr>
<tr><th>Oksijenlenme indeksleri</th><td>PaO₂ / inspire edilen oksijen fraksiyonu (FiO₂) &lt;300 mmHg. [[K7 s. 2519]] Alveol–arter oksijen basıncı farkı &gt;350 mmHg. [[K7 s. 2519]]</td></tr>
<tr><th>Ölü boşluk oranı</th><td>Ölü boşluk hacmi / tidal hacim (Vᴅ/Vᴛ) &gt;0,6. [[K7 s. 2519]]</td></tr>
<tr><th>Solunum sıklığı</th><td>&gt;35 soluk/dk. [[K7 s. 2519]]</td></tr>
<tr><th>Solunum mekaniği</th><td>Tidal hacim (Vᴛ) &lt;5 mL/kg. [[K7 s. 2519]] Vital kapasite &lt;15 mL/kg. [[K7 s. 2519]] Maksimum inspiratuvar kuvvet &gt;−25 cmH₂O, örneğin −15 cmH₂O. [[K7 s. 2519]]</td></tr>
</tbody></table>
<ul><li><b>Negatif basınç.</b> Demir akciğer trakeal entübasyon gerektirmez, ancak dirençteki belirgin artışı veya akciğer kompliyansındaki belirgin azalmayı aşamaz ve hastaya erişimi kısıtlar. [[K7 s. 2519]]</li>
<li><b>Pozitif basınç.</b> En yaygın teknikte akciğerler maske, trakeal tüp veya trakeostomi tüpü üzerinden aralıklı basınç uygulanarak şişirilir. [[K7 s. 2519]] İnspiratuvar akım ve basınç ayarlanarak yüksek direnç veya düşük kompliyans aşılabilir. [[K7 s. 2519–2520]] <a href="#/dersler/klinik/02a">Maske ventilasyonu ve hava yolu değerlendirmesi →</a></li></ul>
<h3>Pozitif basıncın bedeli</h3>
<ul><li><b>Gaz değişimi.</b> Gaz daha kompliyan, üstte kalan akciğer bölgelerine yönelirken kan akımı yerçekimiyle altta kalan bölgeleri tercih eder ve fizyolojik ölü boşluk artar. [[K7 s. 2520]] <a href="#/dersler/fizyoloji/15">Ventilasyon–perfüzyon ilişkileri →</a></li>
<li><b>Dolaşım.</b> Toraks içi basıncın yükselmesi kalbe venöz dönüşü azaltır ve kalp debisindeki düşüşü büyük ölçüde açıklar. [[K7 s. 2520]]</li>
<li><b>Akciğer hasarı.</b> K7 barotravmayı tekrarlayan yüksek tepe şişirme basınçları ve altta yatan akciğer hastalığıyla, volütravmayı alveollerin tekrarlayan kapanıp açılmasıyla ilişkilendirir. [[K7 s. 2520]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb05b-faz"><h2>Bir soluğu dört evrede okuyun</h2>
<p class="intro">Devre ile alveol arasında basınç farkı kurulduğunda inspiratuvar akım başlar, ekspirasyonda ise gaz pasif olarak çıkar. [[K7 s. 2520]]</p>
${yb05bViz('faz','Tetiklemeden bir sonraki tetiklemeye')}
<ul><li><b>Enerji ve gaz yolu.</b> Ventilatör ve denetim sistemi basınçlı gazla, elektrikle veya ikisiyle çalışabilir. [[K7 s. 2520]] Akımı doğrudan basınçlı gaz kaynağı ya da döner veya doğrusal hareketli piston oluşturur. [[K7 s. 2520]]</li>
<li><b>Tek ve çift devre.</b> Tek devrede gaz doğrudan hastaya ulaşır. [[K7 s. 2520]] Ameliyathane ventilatörlerinde sık görülen çift devrede sürücü gaz, hasta devresindeki rezervuar balonu veya körüğü sıkıştırır. [[K7 s. 2520]]</li>
<li><b>Soluk tarifi.</b> Tidal hacim, solunum sıklığı, inspirasyon süresi, inspiratuvar gaz akımı ve ekspirasyon süresi birlikte çevrimi tanımlar. [[K7 s. 2520]]</li></ul>
<p>Zaman tetiklemesinde cihaz ayarlı sıklığa göre çabadan bağımsız soluk verir. [[K7 s. 2521]] Hasta tetiklemesinde ise çabanın basınç, akım veya hacimde oluşturduğu değişim algılanır. [[K7 s. 2521]]</p>
${yb05bViz('pencere','Hasta sinyalinin zamanını okuyun')}
<p><b>Çaba hangi pencereye düştü?</b> Tetikleme penceresindeki sinyal inspirasyonu hastanın başlatmasını sağlar ve bu pencere genellikle CMV’de kullanılır. [[K7 s. 2522]] Genellikle IMV’de kullanılan eşzamanlama penceresinde cihaz, inspirasyonun başlangıcını veya sonundaki çevrimi hastanın sinyaliyle eşler. [[K7 s. 2522]]</p>
<p>Önceden “limit” denen hedef, her solukta basınç, akım veya hacmin ulaşacağı üst sınırı belirtir. [[K7 s. 2522]] Hedefe ulaşıldıktan sonra inspirasyon, seçilen çevrim ölçütü gerçekleşene kadar sürebilir. [[K7 s. 2522]]</p></section>

<section class="wrap blk ders-sec" id="yb05b-cevrim"><h2>İnspirasyonu ne bitirir?</h2>
<p class="intro">Cihaz, seçilen basınç, hacim, akım ya da zaman ölçütü gerçekleştiğinde ekspirasyona geçer. [[K7 s. 2522–2523]]</p>
${yb05bViz('kayip','Ayarlı hacmin ne kadarı devrede kalır?')}
${yb05bViz('kayip_res','Spirometre devrenin neresinde olmalı?')}
<ul><li><b>Basınç çevrimi.</b> Hava yolu basıncı eşiğe ulaşınca inspirasyon biter. [[K7 s. 2522]] Hava yolu direnciyle akciğer ve devre kompliyansı hem inspirasyon süresini hem Vᴛ’yi etkiler. [[K7 s. 2522]] Büyük bir kaçakta basınç yeterince yükselmeyebilir ve cihaz çevrimi tamamlayamayabilir. [[K7 s. 2522]] Tüpün kıvrılması, direncin ani artması veya kompliyansın düşmesi erken çevrime ve düşük Vᴛ’ye yol açabilir. [[K7 s. 2522]] Bu ventilatörler en çok transport gibi kısa süreli uygulamalarda kullanılmıştır. [[K7 s. 2522]]</li>
<li><b>Hacim çevrimi.</b> Seçilen hacim verilince inspirasyon biter. [[K7 s. 2522]] Bu şekilde çalışan birçok erişkin ventilatöründe ikincil inspiratuvar basınç sınırı barotravmaya karşı koruma sağlar. [[K7 s. 2522]] Sınır aşılırsa cihaz Vᴛ tamamlanmadan ekspirasyona geçer. [[K7 s. 2522]]</li>
<li><b>Akım çevrimi.</b> Basınç ve akım sensörleri, önceden belirlenmiş sabit basınçta inspiratuvar akımın azalmasını izler. [[K7 s. 2523]] Akım genellikle başlangıçtaki tepe mekanik inspiratuvar akımın %25’ine indiğinde ekspirasyon başlar. [[K7 s. 2523]]</li>
<li><b>Zaman çevrimi.</b> İnspirasyonun başlangıcından itibaren ayarlanan süre dolunca cihaz ekspirasyona geçer. [[K7 s. 2523]] Sabit akımda Vᴛ, inspirasyon süresiyle inspiratuvar akımın çarpımıdır. [[K7 s. 2523]] Bu çevrim yenidoğanlarda ve ameliyathanede sık kullanılır. [[K7 s. 2523]]</li></ul>
${yb05bViz('basinc','Kaçak ve direnç artışında basınç çevrimi')}
<p><b>Hacmi nerede ölçmeli?</b> İnspirasyonda devre genişlediği için ayarlı hacmin bir bölümü hastaya ulaşmaz. [[K7 s. 2522]] Akciğer kompliyansı düştükçe bu hacim kaybı artar. [[K7 s. 2522]] Ekshale Vᴛ’yi doğru ölçmek için spirometre ventilatörün ekspirasyon valfinden trakeal tüpe alınır. [[K7 s. 2522]]</p></section>

<section class="wrap blk ders-sec" id="yb05b-kontrol"><h2>Kontrol değişkeni ve hedefleme</h2>
<p class="intro">Bir modu tanımlamak için kontrol edilen değişkeni, soluk dizisini ve hedefleme yöntemini birlikte belirtin. [[K7 s. 2523]] Faz değişkenleri de cihazın soluğu nasıl verdiğini açıklar. [[K7 s. 2523]]</p>
${yb05bViz('kontrol','Tek solukta ne önceden belirleniyor?')}
<p>Mikroişlemciler ve benzer işlevlere verilen üreticiye özgü adlar, modern ventilatörlerin sınıflamasını güçleştirir ve tek tip bir mod sınıflaması gereksinimi doğurur. [[K7 s. 2520–2521]] K7 bu nedenle Chatburn sınıflamasındaki ortak özellikleri kullanır. [[K7 s. 2521]]</p>
<p><b>Bağımsız değişken.</b> Basınç kontrolünde (PCV) basınç dalgasının biçimi, örneğin dikdörtgen bir dalga, önceden belirlenir. [[K7 s. 2523]] Hacim kontrolünde (VCV) hacmin zamana göre değişimi belirlenir. [[K7 s. 2523]] Akım hacmin zamana göre türevi olduğundan hacmi kontrol etmek akımı da belirler ve ayrı bir “akım kontrolü” adı seyrek kullanılır. [[K7 s. 2523]]</p>
<p>Önce cihazın özellikleriyle kullanıcının ve cihazın belirlediği ayarları gözden geçirin, sonra tek bir solukta ne olduğunu inceleyin. [[K7 s. 2524]] Şemadaki <b>P = E × V + R × V̇</b> ilişkisinde basınç, elastans ile hacmin ve direnç ile akımın çarpımlarının toplamıdır. [[K7 s. 2524]]</p>
<ul><li><b>Hacim ve akım ayarlı.</b> Hacim asist-kontrolü ve hacim SIMV bu dala girer. [[K7 s. 2524]]</li>
<li><b>Basınç ayarlı.</b> Sürekli pozitif hava yolu basıncı (CPAP), basınç desteği ve basınç düzenlemeli hacim kontrolü bu dalın örnekleridir. [[K7 s. 2524]]</li>
<li><b>Basınç çabayla orantılı.</b> Otomatik tüp kompanzasyonu, orantılı yardımcı ventilasyon ve nöral ayarlı ventilatuvar destek de basınç kontrolü olarak sınıflanır. [[K7 s. 2524]]</li>
<li><b>Zaman kontrolü.</b> İntrapulmoner perküsif ventilasyon, karar ağacının zaman kontrolüyle sonuçlanan dalına örnektir. [[K7 s. 2524]]</li></ul>
<p><b>Hedefleme yöntemi</b> istenen soluk örüntüsünü sağlamak için kullanılan geri besleme düzenidir. [[K7 s. 2525]] En basit yöntemde kullanıcı bir değer seçer, cihaz bu ayar noktasına ulaşmaya çalışır. [[K7 s. 2525]] VCV’de Vᴛ ve akım, PCV’de çoğunlukla inspiratuvar basınç ve inspirasyon süresi seçilir. [[K7 s. 2525]]</p></section>

<section class="wrap blk ders-sec" id="yb05b-dizi"><h2>Soluğu kim başlatır, kim bitirir?</h2>
<p class="intro">Spontan solukta hasta hem zamanlamayı hem büyüklüğü belirler. [[K7 s. 2525]] Hasta tarafından başlatılmış bir solukta işin bir kısmını cihaz üstleniyorsa bu, yardımlı bir soluktur. [[K7 s. 2525]]</p>
${yb05bViz('dizi','Solukların dizisini seçin')}
<p><b>Tek soluğu sınıflayın.</b> Hasta hem tetikleyip hem çevrimi belirleyebiliyorsa spontan soluk mümkündür. [[K7 s. 2525–2526]] Bu iki koşuldan biri eksikse soluk zorunludur. [[K7 s. 2525–2526]] Cihazın alarm veya güvenlik yedeği sırasındaki davranışı yerine normal çalışmadaki tetikleme ve çevrimi değerlendirin. [[K7 s. 2526]]</p>
<ul><li><b>Hasta sinyali.</b> Hava yolu basıncı, inspiratuvar veya ekspiratuvar akım değişimi, biyoelektrik sinyal ya da başka bir çaba sinyali tetikleme sağlayabilir. [[K7 s. 2526]] Hastaya bağlı çevrimde basınç değişimi, inspiratuvar akımdaki değişim veya çabayı bildiren elektriksel ya da başka bir sinyal kullanılabilir. [[K7 s. 2526]]</li>
<li><b>Cihaz sinyali.</b> Ayarlı sıklığın belirlediği zaman, dakika ventilasyonu veya hastanın kas basıncı, direnci ve kompliyansından bağımsız bir cihaz sinyali soluğu başlatabilir. [[K7 s. 2526]] Cihaz çevrimi ayarlı inspirasyon süresine, hacme veya hasta mekaniğinden bağımsız başka bir sinyale bağlayabilir. [[K7 s. 2526]]</li></ul>
<p><b>Diziyi adlandırın.</b> Sürekli spontan ventilasyonda (CSV) tüm soluklar spontandır. [[K7 s. 2527]] Aralıklı zorunlu ventilasyonda (IMV) zorunlu soluklar arasında spontan soluklara izin verilir. [[K7 s. 2527]] Sürekli zorunlu ventilasyonda (CMV), hasta çabasıyla başlatılanlar dahil her soluk zorunludur. [[K7 s. 2527]]</p>
<p>Cihaz normal çalışmada soluk başlatabiliyor veya bitirebiliyorsa zorunlu soluk mümkündür. [[K7 s. 2526]] Spontan solunumun serbest olduğu APRV ve yüksek frekanslı ventilasyon örnekleriyle, yalnız zorunlu soluklar arasında spontan solunabilen SIMV örneği IMV dalında birleşir. [[K7 s. 2526]]</p>
<p><b>Beş örüntü.</b> Hacim kontrolü VC-CMV ve VC-IMV ile, basınç kontrolü PC-CMV, PC-IMV ve PC-CSV ile eşleşir. [[K7 s. 2527]] VC-CSV oluşmaz çünkü hacim cihazda önceden belirlendiğinde hasta spontan soluğun büyüklüğünü seçemez. [[K7 s. 2527]]</p></section>

<section class="wrap blk ders-sec" id="yb05b-imv"><h2>IMV ve SIMV’de iş nasıl paylaşılır?</h2>
<p class="intro">IMV’de seçilen sayıda mekanik soluk spontan ventilasyonu tamamlar. [[K7 s. 2527]] Hacim sınırlı örnekte mekanik solukların Vᴛ’si ayarlıdır, spontan solukların sıklığı ve hacmi ise hastanın solunum dürtüsüne ve kas gücüne bağlıdır. [[K7 s. 2527]]</p>
${yb05bViz('imv','Zorunlu hız değişince hastaya kalan solunum işi')}
<p>Zorunlu hız istenen dakika ventilasyonunu sürdürecek şekilde değiştirilebilir ve IMV en çok ventilatörden ayırmada kullanılmıştır. [[K7 s. 2527]] Hasta yorulduğunda mekanik soluklar yedek oluşturur, ancak hız çok düşükse (4 soluk/dk) kas gücü düşük hasta spontan solukların ek işini karşılayamayabilir. [[K7 s. 2527]]</p>
<p><b>Eşzamanlama.</b> SIMV, mekanik soluğu mümkün olduğunda hastanın inspiratuvar çabasının başlangıcına denk getirir. [[K7 s. 2527]] Böylece spontan soluğun ortasında ikinci bir soluk verilmesi ve aşırı büyük Vᴛ oluşması önlenir, hasta konforu artar. [[K7 s. 2527]] CMV ve asist-kontrolde olduğu gibi inspiratuvar basınç sınırı barotravmaya karşı korur. [[K7 s. 2527]]</p>
<p><b>Devrede gaz bulunurluğu.</b> IMV devresi mekanik soluklar arasında spontan ventilasyon için sürekli gaz akımı sağlar. [[K7 s. 2528]] Modern cihazlarda SIMV yerleşiktir, eski cihazlarda paralel devre, sürekli akım sistemi veya talep valfi gerekirdi. [[K7 s. 2528]] Özellikle pozitif ekspirasyon sonu basınç (PEEP) kullanılırken tek yönlü valflerin düzgün çalışması ve akımın yeterli olması solunum işinin artmasını önler. [[K7 s. 2528]]</p>
<p>IMV basınç sınırlı da uygulanabilir. [[K7 s. 2528]] Bu durumda cihazın başlattığı soluk basınç sınırlı ve zaman çevrimlidir, aradaki spontan solukların Vᴛ’sini hasta belirler. [[K7 s. 2528]]</p></section>

<section class="wrap blk ders-sec" id="yb05b-pc"><h2>Kontrollü ve asist-kontrollü soluklar</h2>
<p class="intro">Akciğer sertleştiğinde aynı inspiratuvar basınçla daha küçük bir Vᴛ verilebilir, aynı hacmi vermek ise daha yüksek basınç gerektirebilir. [[K7 s. 2528–2529]]</p>
${yb05bViz('pc','Kompliyans azalırken sabit kalan değişkeni bulun')}
<ul><li><b>Kontrollü ventilasyon.</b> VC-CMV örneğinde cihaz sabit aralıkla inspirasyona geçer, sabit hız ve Vᴛ ile dakika ventilasyonunu belirler. [[K7 s. 2529]] Hasta arada spontan soluyamaz. [[K7 s. 2529]] Basınç sınırı barotravmaya karşı koruma sağlar ve CMV basınç sınırlı da uygulanabilir. [[K7 s. 2529]]</li>
<li><b>Hasta seçimi.</b> Kontrollü ventilasyon en çok solunum çabası çok az olan veya hiç olmayan hastaya uygundur. [[K7 s. 2529]] Uyanık ve aktif soluyan hastada güvenli uygulama için sedasyon ve bazen kas paralizisi gerekir. [[K7 s. 2529]]</li>
<li><b>Asist-kontrol (AC).</b> Devredeki basınç sensörü inspirasyon çabasını algılar, duyarlılık ayarı tetikleme için gereken çabayı belirler. [[K7 s. 2529]] Ayarlı bir temel hız vardır ve yeterli her ek çaba hacim sınırlı AC’de ayarlı Vᴛ’yi tetikler. [[K7 s. 2529]] Çaba algılanmazsa cihaz kontrollü ventilasyondaki gibi çalışır. [[K7 s. 2529]]</li>
<li><b>PC-CMV seçeneği.</b> AC çoğunlukla hacim sınırlıdır, ancak basınç sınırlı da seçilebilir. [[K7 s. 2529]] Basınç kontrollü AC’de soluğu hasta da cihaz da başlatsa tüm soluklar basınç sınırlı ve zaman çevrimlidir. [[K7 s. 2528]]</li></ul>
<p><b>PCV’de kazanç ve bedel.</b> İnspiratuvar basıncın sınırlanması barotravma ve volütravma olasılığını azaltabilir. [[K7 s. 2528]] Yeterli PEEP ile inspirasyonun uzatılması gazların daha iyi karışmasına, kapanmış veya sıvıyla dolu alveollerin açılmasına yardım edebilir. [[K7 s. 2528]]</p>
<p>Konvansiyonel PCV’de basınç ve inspirasyon süresi ayarlanır, akım ve hacim ise dirençle kompliyansa bağlıdır. [[K7 s. 2528]] Bazı modlar PCV’nin basınç sunumunu önceden belirlenmiş hacim sunumuyla birleştirir. [[K7 s. 2528]] Akut akciğer hasarında kompliyans düşer ve basınç sınırı artırılmazsa Vᴛ yetersiz kalabilir. [[K7 s. 2528]]</p>
<p>Akut akciğer hasarında veya akut solunum sıkıntısı sendromunda (ARDS) alveolleri açmak amacıyla uzatılmış inspirasyon ya da ters inspirasyon/ekspirasyon oranıyla PCV uygulanmıştır. [[K7 s. 2528]] Ters oranlı PCV’yi tolere etmek için derin sedasyon ve bazen paralizi gerekir. [[K7 s. 2528]]</p></section>

<section class="wrap blk ders-sec" id="yb05b-psv"><h2>Basınç desteğinde hastaya hangi iş kalır?</h2>
<p class="intro">PC-CSV örüntüsünün örneği olan basınç destekli ventilasyon (PSV), spontan soluyan hastanın Vᴛ’sini artırmayı ve cihazın eklediği inspiratuvar direnci karşılamayı amaçlar. [[K7 s. 2530]]</p>
${yb05bViz('psv','PSV ve basınç destekli IMV soluklarını karşılaştırın')}
<p>Trakeal tüp, devre hortumları, bağlantılar, nemlendirici ve ventilatörün pnömatik yollarıyla valfleri inspiratuvar direnci artırabilir. [[K7 s. 2530]] Mikroişlemcili ventilatör, her inspiratuvar çabada seçilen pozitif basıncı koruyacak kadar akım verir. [[K7 s. 2530]]</p>
${yb05bViz('bitis','Benzer basınç izlerinde çevrim ölçütünü ayırt edin')}
<p><b>Hangi ayar, hangi yanıt?</b> K7’nin saf PSV örneğinde ayarlanan değişken inspiratuvar destek basıncıdır. [[K7 s. 2530]] Frekansı hasta belirler ve Vᴛ inspiratuvar akım, akciğer mekaniği ve hastanın çabasına göre değişir. [[K7 s. 2530]] Hem PSV’de hem PCV’de tepe hava yolu basıncı kontrol edilir. [[K7 s. 2529]] PCV’de ayrıca zorunlu hız ve inspirasyon süresi seçilir, akım dursa bile ayarlı süre dolana kadar ekspirasyona geçilmez. [[K7 s. 2529]]</p>
<ul><li><b>5–10 cmH₂O destek.</b> Düşük destek genellikle solunum düzeneğinin getirdiği ek direnci karşılamaya yeter. [[K7 s. 2530]]</li>
<li><b>10–40 cmH₂O destek.</b> Yeterli spontan solunum dürtüsü ve kararlı akciğer mekaniği varsa yüksek destek bağımsız bir ventilasyon modu olarak kullanılabilir. [[K7 s. 2530]]</li>
<li><b>Yarar ve sınır.</b> PSV spontan Vᴛ’yi artırabilir, solunum işini azaltabilir ve hasta konforunu iyileştirebilir. [[K7 s. 2530]] Hasta yorulursa veya akciğer mekaniği değişirse Vᴛ yetersiz kalabilir. [[K7 s. 2530]] Opioid uygulamasından sonra olduğu gibi hastanın solunum sıklığı azalırsa saf PSV’de yedek hız yoktur. [[K7 s. 2530]]</li>
<li><b>IMV’ye eklenen destek.</b> Zorunlu soluklar yedeği sağlar, düşük düzeyde basınç desteği ise aradaki spontan soluklarda tüpün, devrenin ve cihazın eklediği işi karşılar. [[K7 s. 2530]] Kitabın örneğinde makine soluğu ayarlı hacimle verilir, spontan solukta 5 cmH₂O PEEP üzerine 15 cmH₂O destek uygulanır. [[K7 s. 2531]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb05b-irv"><h2>İnspirasyonu uzatmak ve basıncı kısa süreyle düşürmek</h2>
<p class="intro">Ters oranlı ventilasyonda (IRV) inspirasyon ekspirasyondan uzun sürer. [[K7 s. 2532]] Hava yolu basınç salıverme ventilasyonunda (APRV) hasta yüksek basınç düzeyinde spontan solumayı sürdürebilir. [[K7 s. 2532]] Bu modlar genellikle PC-IMV örüntüsünün örnekleridir. [[K7 s. 2531]]</p>
${yb05bViz('irv','Zaman ekseninde inspirasyon, ekspirasyon ve salıverme')}
<p><b>IRV nasıl elde edilir?</b> K7 normal I:E örneğini 1:3 veya daha uzun ekspirasyonla verir, ters oranda I:E değeri 1:1’i aşar. [[K7 s. 2532]] İnspirasyon sonu duraklama eklenebilir, hacim kontrollü CMV’de tepe inspiratuvar akım azaltılabilir veya PCV’de inspirasyon süresi ekspirasyondan uzun ayarlanabilir. [[K7 s. 2532]]</p>
<p>Yeni soluk başladığında akciğer henüz taban basıncına boşalamamışsa hava hapsi intrinsik PEEP oluşturabilir. [[K7 s. 2532]] Fonksiyonel rezidüel kapasite (FRC) yeni dengeye kadar artar. [[K7 s. 2532]] FRC’si azalmış hastada PEEP ile IRV oksijenlenmeyi iyileştirir. [[K7 s. 2532]] Spontan solunuma izin vermeyen bu uygulama derin sedasyon veya nöromüsküler blok gerektirir. [[K7 s. 2532]]</p>
<h3>APRV’de iki basınç düzeyi</h3>
<p><b>Eğriyi okuma.</b> K7’nin APRV çiziminde basınç yüksek evrede yaklaşık 20 cmH₂O, salıvermede yaklaşık 5 cmH₂O düzeyindedir. [[K7 s. 2532]] Basınç izindeki küçük dalgalanmalar sürerken yüksek evreden düşük evreye geçişi ve yeniden yüksek basınca dönüşü izleyebilirsiniz. [[K7 s. 2532]]</p>
<p>İki düzeyli ventilasyon olarak da adlandırılan APRV’de görece yüksek PEEP aralıklı olarak düşürülür. [[K7 s. 2532]] Yüksek ve düşük PEEP düzeyleri, inspirasyon ve ekspirasyon süreleri ile hastanın spontan solunumu birlikte dakika ventilasyonunu belirler. [[K7 s. 2532]]</p>
<ul><li><b>Başlangıç örneği.</b> K7 en az 10–12 cmH₂O PEEP ve 5–10 cmH₂O salıverme düzeyi bildirir. [[K7 s. 2532]] Kitapta başlangıç için genellikle 10–12 salıverme seçilir. [[K7 s. 2532]]</li>
<li><b>Düşük düzeyde kalış.</b> Düşük PEEP süresi ekspiratuvar akımın yalnız %50–70’ine izin verecek biçimde seçilerek oto-PEEP oluşturulur. [[K7 s. 2532]]</li>
<li><b>Olası yararlar.</b> Dolaşım baskılanması, pulmoner barotravma ve sedasyon gereksinimi daha az olabilir. [[K7 s. 2532]] Düşük kompliyanslı hastada yüksek tepe inspiratuvar basınçları sorun olduğunda APRV, PC-IRV’ye bir alternatif olabilir. [[K7 s. 2532]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb05b-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="yb05b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb05b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb05b-3"></div></div></section>
<section class="wrap blk ders-sec" id="yb05b-p2"><h2>Part II · SOE 4 · Yoğun bakım ve resüsitasyon</h2>
<div class="card soe-soru"><b>Açılış sorusu</b><p>Basınç desteğiyle spontan soluyan bir hastada opioid uygulamasından sonra solunum sıklığı düşüyor. [[K7 s. 2530]] Solunum desteğinin yeterliliğini nasıl değerlendirir, zorunlu soluk içeren bir dizinin katkısını nasıl açıklarsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>PSV’de frekansı hastanın belirlediğini ve solukları başlatacak yeterli dürtü gerektiğini açıklayın. [[K7 s. 2530]]</li><li>Frekansla birlikte Vᴛ’yi değerlendirin çünkü yorgunluk ve değişen akciğer mekaniği Vᴛ’yi de düşürebilir. [[K7 s. 2530]]</li><li>Saf PSV’de yedek hız yoktur, IMV’ye eklenen basınç desteğinde ise mekanik soluklar yedek sağlar. [[K7 s. 2530]]</li><li>AC’de yeterli çaba ayarlı soluğu tetikler, çaba algılanmazsa cihaz temel hızında kontrollü soluk verir. [[K7 s. 2529]]</li></ol>
<p class="note"><b>Çizin/Anlatın.</b> Bir zaman ekseninde iki zorunlu soluk arasına basınç destekli spontan soluk yerleştirin. [[K7 s. 2531]] Hangisinde Vᴛ ayarlı, hangisinde çaba ve akciğer mekaniğine bağlı? [[K7 s. 2531]]</p>
<p class="note plain"><b>Ek sorular.</b> Basınç kontrollü zorunlu soluğu ve PSV soluğunu hangi ölçüt bitirir? [[K7 s. 2529–2530]] SIMV’de 4 soluk/dk yedek hız güçsüz bir hastada neden yetersiz kalabilir? [[K7 s. 2527]]</p></section>
<section class="wrap blk ders-sec" id="yb05b-ozet"><h2>Özet</h2><ul class="ozet"><li>Tetikleyici inspirasyonu başlatır, hedef inspirasyonda ulaşılacak düzeyi belirtir, çevrim ölçütü ekspirasyona geçişi belirler. [[K7 s. 2521–2522]]</li><li>Bir modu tarif etmek için kontrol değişkenini, soluk dizisini ve hedefleme yöntemini belirtin. [[K7 s. 2523]]</li><li>Hasta tetiklemeli zorunlu soluk AC’de mümkündür, saf PSV’de ise soluklar spontandır ve yedek hız yoktur. [[K7 s. 2529–2530]]</li><li>IRV’de ekspirasyon kısalır, APRV’de yüksek basınç altında spontan solunuma kısa salıvermeler eşlik eder. [[K7 s. 2532]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="05b"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/yogun/05a">← Medikal gaz tedavisi ve oksijen tedavisi cihazları</a><a href="#/dersler/yogun/05c">Sonraki: Ventilatör mekaniği, başlangıç ayarları, ayırma ve pozitif hava yolu basıncı tedavisi →</a></nav></section>`
};
