VERI.sorular = VERI.sorular || {};
VERI.sorular['yb02a-1'] = {
  no: 1, kagit: 'Paper A · Asit–baz kimyası', kok: 'Denge ve tampon çiftleri için hangi önermeler doğrudur?', kaynak: '[[K7 s. 2204–2208]]',
  onermeler: [
    {t:'Arteriyel pH yükselirken hidrojen iyonu derişimi artar.', d:false, n:'pH, molar H⁺ derişiminin negatif onluk logaritmasıdır. [[K7 s. 2204]]'},
    {t:'Güçlü iyon farkı hesaplanırken laktat anyon tarafında yer alır.', d:true, n:'Klorür ve laktatın yükleri güçlü katyonların yük toplamından çıkarılır. [[K7 s. 2207]]'},
    {t:'H⁺, Stewart yaklaşımında bağımsız bir değişkendir.', d:false, n:'H⁺ derişimi SID, PaCO₂ ve toplam zayıf asit derişimine bağlıdır. [[K7 s. 2207]]'},
    {t:'Bir tampon çiftinin iki üyesi eşit derişimdeyken pH, pK’ye eşittir.', d:true, n:'Eşlenik bazın aside oranı bir olduğunda logaritmik terim sıfırdır. [[K7 s. 2206–2208]]'},
    {t:'Saf suyun nötr pH değeri 37 °C’de 7,0’dır.', d:false, n:'Nötr pH 25 °C’de 7,0 iken 37 °C’de yaklaşık 6,8’dir. [[K7 s. 2205]]'}
  ]
};
VERI.sorular['yb02a-2'] = {
  no: 2, kagit:'Paper B · Yoğun bakım', kok:'Tamponlama ve ventilasyon yanıtını değerlendirin.', kaynak:'[[K7 s. 2210–2215]]',
  onermeler:[
    {t:'Hemoglobin uçucu olmayan asit yükünü de tamponlar.', d:true, n:'Hemoglobinin proton bağlayan grupları hem karbonik hem de karbonik olmayan asitlere karşı etkilidir. [[K7 s. 2214]]'},
    {t:'İnterstisyel bikarbonatın tampon etkisi 15–20 dakika gerektirir.', d:true, n:'Plazmada etki hemen görülürken interstisyel sıvıdaki yanıt daha yavaştır. [[K7 s. 2210]]'},
    {t:'Metabolik asidozda kompansasyon için alveoler ventilasyon azalır.', d:false, n:'Medüller uyarı ventilasyonu artırır ve PaCO₂ düşer. [[K7 s. 2214]]'},
    {t:'Hipoksemi, metabolik alkalozda kompansatuvar hipoventilasyonu sınırlar.', d:true, n:'Oksijene duyarlı kemoreseptörlerin uyarılması ventilasyonu yeniden artırır. [[K7 s. 2215]]'},
    {t:'Bikarbonattaki akut artış, solunumsal asidozun şiddetini doğrudan ölçer.', d:false, n:'Yalnız CO₂ artışının bikarbonat tampon çiftinde oluşturduğu bikarbonat değişimi ihmal edilecek kadar küçüktür. [[K7 s. 2213]]'}
  ]
};
VERI.sorular['yb02a-3'] = {
  no:3, kagit:'Paper B · Yoğun bakım', kok:'Böbrek yanıtı ve baz fazlası için hangi önermeler doğrudur?', kaynak:'[[K7 s. 2216–2220]]',
  onermeler:[
    {t:'Filtre edilen bikarbonatın çoğu distal tübülde geri emilir.', d:false, n:'Proksimal tübül filtre edilen yükün %80–90’ını geri kazanır. [[K7 s. 2216]]'},
    {t:'Asidemide böbreğin en yüksek kompansatuvar yanıtı beş günü bulabilir.', d:true, n:'Etki genellikle 12–24 saatten sonra belirginleşir ve tam yanıta daha geç ulaşılabilir. [[K7 s. 2216]]'},
    {t:'Proksimal tübül mitokondrisinde glutamin, amonyak için başlıca kaynaktır.', d:true, n:'Glutaminin deaminasyonuyla oluşan NH₃ lümene geçebilir. [[K7 s. 2218–2219]]'},
    {t:'Distal mineralokortikoid etkisi bikarbonat oluşumunu artırabilir.', d:true, n:'Sodyum geri emilimine eşlik eden H⁺ salgısı alkalozu başlatabilir veya sürdürebilir. [[K7 s. 2220]]'},
    {t:'Negatif baz fazlası metabolik asidoz yönünde bir bileşeni gösterir.', d:true, n:'Standart koşullara dönüş için baz eklemek gerekir. [[K7 s. 2220]]'}
  ]
};

// Bileşenin her görünümü aynı kaynaklı açıklamayı etkileşimli ve düz okumada kullanır.
const YB02A_GORUNUM = {
  iyon: [
    {ad:'Güçlü iyonlar', yol:['Güçlü katyonların yükü','Güçlü anyonların yükünü çıkar','Güçlü iyon farkı (SID)'], metin:'Sodyum, potasyum, kalsiyum ve magnezyum gibi güçlü katyonlar suda tümüyle ya da hemen tümüyle ayrışır. [[K7 s. 2207]] Bunların toplam pozitif yükünden klorür ve laktat gibi güçlü anyonların negatif yük miktarını çıkararak görünür güçlü iyon farkını (SIDa) buluruz. [[K7 s. 2207]]'},
    {ad:'CO₂', yol:['Alveoler ventilasyon','Arteriyel CO₂ basıncı','Suyun ayrışma dengesi'], metin:'Ventilasyon sürdüğü sürece arteriyel karbondioksit basıncı (PaCO₂) bağımsız bir değişken olarak ele alınır. [[K7 s. 2207]] PaCO₂ değiştiğinde suyun ayrışma dengesi de değişir ve yeni bir H⁺ derişimi ortaya çıkar. [[K7 s. 2205–2207]]'},
    {ad:'Zayıf asitler', yol:['Ayrışmamış HA','Eşlenik baz A⁻ ile topla','Toplam zayıf asit (Aᴛᴏᴛ)'], metin:'A⁻ havuzuna başlıca fosfatlar ve proteinler katkıda bulunur. [[K7 s. 2207]] A⁻ derişimi dengeden etkilenir, ancak ayrışmış ve ayrışmamış biçimlerin toplamı bağımsızdır. [[K7 s. 2207]]'}
  ],
  tani:[
    {ad:'Asidemi · HCO₃⁻ düşük', yol:['pH < 7,35','PaCO₂ ↓ (birincil HCO₃⁻ ↓)','Metabolik asidoz'], metin:'Asidemiye yol açan birincil değişiklik bikarbonat kaybı veya tüketimiyse süreç metabolik asidozdur. [[K7 s. 2208–2210]] Basit bozuklukta akciğerin beklenen yanıtı CO₂ atılımını artırmaktır. [[K7 s. 2214]]'},
    {ad:'Asidemi · CO₂ yüksek', yol:['pH < 7,35','PaCO₂ ↑ (birincil)','Solunumsal asidoz'], metin:'Asidemiye birincil CO₂ birikimi yol açıyorsa süreç solunumsal asidozdur. [[K7 s. 2208–2210]] Kronik durumda PaCO₂’nin 40 mmHg üzerindeki her 10 mmHg artışı için plazma bikarbonatı yaklaşık 4 mEq/L yükselir. [[K7 s. 2202]]'},
    {ad:'Alkalemi · CO₂ düşük', yol:['pH > 7,45','PaCO₂ ↓ (birincil)','Solunumsal alkaloz'], metin:'PaCO₂’nin birincil düşüşü pH’yi yükseltir. [[K7 s. 2208–2210]] Kronik solunumsal alkalozda 40 mmHg altındaki her 10 mmHg düşüşe 2–5 mEq/L bikarbonat azalması eşlik edebilir. [[K7 s. 2202–2203]] Bu yanıt değişken olduğundan akut ve kronik biçimler her zaman ayrılmaz. [[K7 s. 2202–2203]]'},
    {ad:'Alkalemi · HCO₃⁻ yüksek', yol:['pH > 7,45','PaCO₂ ↑ (birincil HCO₃⁻ ↑)','Metabolik alkaloz'], metin:'Plazma bikarbonatındaki birincil yükseliş pH’yi artırır. [[K7 s. 2208–2210]] Basit metabolik alkalozda solunum merkezi baskılanır, alveoler ventilasyon azalır ve PaCO₂ yükselme eğilimi gösterir. [[K7 s. 2215]]'}
  ],
  zaman:[
    {ad:'Plazma', yol:['Asit yükü','Plazma bikarbonatı','Hemen'], metin:'Hücre dışı sıvının başlıca tamponu bikarbonattır ve plazmadaki payı asit yüküyle hemen hemen anında tepkimeye girer. [[K7 s. 2210]] Damar içinde eritrositlerin hemoglobini de bu savunmaya katılır. [[K7 s. 2210]]'},
    {ad:'İnterstisyum', yol:['Asit yükü','İnterstisyel bikarbonat','15–20 dakika'], metin:'Doku aralığında da aynı tampon çifti bulunur, ancak bu bölümün tampon etkisinin ortaya çıkması 15–20 dakika alır. [[K7 s. 2210]] Bir tamponun bulunduğu sıvıdaki derişimi o bölmedeki etkinliğini belirler. [[K7 s. 2210]]'},
    {ad:'Hücre ve kemik', yol:['Asit yükü','Proteinler ve kemik','2–4 saat'], metin:'Hücre içi proteinler ile kemiğin katkısı 2–4 saat içinde ortaya çıkar. [[K7 s. 2210]] Sonunda asit yükünün %50–60’a varan bölümü bu iki yolla tamponlanabilir. [[K7 s. 2210]]'}
  ],
  yuk:[
    {ad:'Başlangıç', yol:['PaCO₂ 40 mmHg','HCO₃⁻ 24 mEq/L','H⁺ ≈ 40 nEq/L'], metin:'İki deney için aynı hücre dışı sıvıdan başlayın. [[K7 s. 2212–2213]] Başlangıç değerlerini pratik denklemde yerine koyunca 24 × 40 / 24 = 40 nEq/L bulunur ve arteriyel pH yaklaşık 7,40’tır. [[K7 s. 2204]] [[K7 s. 2211–2213]]'},
    {ad:'HCl ekle', yol:['3 mEq/L uçucu olmayan asit','HCO₃⁻ 24 → 21 mEq/L','H⁺ 45,7 nEq/L · pH 7,34'], metin:'Eklenen HCl’nin H⁺ iyonları bikarbonatla birleşir, oluşan CO₂ normal çalışan akciğerden uzaklaşır. [[K7 s. 2212–2213]] PaCO₂ 40 mmHg düzeyinde kalırken bikarbonattaki 3 mEq/L düşüş eklenen uçucu olmayan asit miktarını gösterir. [[K7 s. 2213]]'},
    {ad:'CO₂ biriktir', yol:['PaCO₂ 40 → 80 mmHg','H⁺ 80 nEq/L · pH 7,10','HCO₃⁻ yaklaşık 24 mEq/L'], metin:'Yalnız bikarbonat çiftini ele alan örnekte H⁺ ve HCO₃⁻ eşit miktarda oluşur. [[K7 s. 2213]] 40 nEq/L artış H⁺ derişimini iki katına çıkarıp pH’yi 7,10’a düşürürken bikarbonatı yalnız 24’ten 24,000040 mEq/L’ye yükseltir. [[K7 s. 2213]]'}
  ],
  bobrek:[
    {ad:'Bikarbonatı geri kazan', yol:['Hücrede CO₂ + H₂O','H⁺ lümene · HCO₃⁻ kana','Lümende CO₂ yeniden oluşur'], metin:'Tübül hücresinde karbonik anhidrazın yardımıyla CO₂ ve sudan karbonik asit oluşur ve hızla H⁺ ile HCO₃⁻’ye ayrışır. [[K7 s. 2216]] Bikarbonat kana geçerken lümene salgılanan proton, süzülmüş bikarbonatla birleşir. [[K7 s. 2216]] Fırçamsı kenardaki karbonik anhidrazın etkisiyle yeniden oluşan CO₂ hücreye geri dönebilir. [[K7 s. 2216]]'},
    {ad:'Fosfata proton bağla', yol:['Lümende HPO₄²⁻ + H⁺','H₂PO₄⁻ idrarla atılır','Yeni HCO₃⁻ kana geçer'], metin:'Tübül sıvısındaki bikarbonat geri kazanıldıktan sonra salgılanan proton fosfata bağlanabilir. [[K7 s. 2217]] Oluşan H₂PO₄⁻, yükü nedeniyle kolay geri emilmez ve idrarla atılırken hücrede oluşan bikarbonat kana kazandırılır. [[K7 s. 2217]]'},
    {ad:'Amonyumu lümende tut', yol:['Glutaminden NH₃','Lümende NH₃ + H⁺','NH₄⁺ idrarla atılır'], metin:'Bikarbonatın geri emilimi tamamlanıp fosfatın kapasitesi tükendiğinde amonyak/amonyum çifti başlıca idrar tamponu olur. [[K7 s. 2218]] Proksimal tübül mitokondrilerinde glutaminin deaminasyonu NH₃ sağlar ve asidemi bu üretimi belirgin artırır. [[K7 s. 2218]] NH₃ lümene pasif geçer, proton bağlayınca oluşan NH₄⁺ ise zarı kolay geçemediğinden idrarla uzaklaşır. [[K7 s. 2219]]'}
  ],
  alkali:[
    {ad:'Bikarbonat yükü', yol:['Yüksek filtre edilen yük','Geri emilmeyen HCO₃⁻','İdrarla baz atılımı'], metin:'Normalde çok miktarda bikarbonat süzülür ve geri emilir. [[K7 s. 2219]] Gerektiğinde böbrek bu yükün büyük bir bölümünü hızla atabildiği için metabolik alkaloza karşı güçlü bir koruma sağlar. [[K7 s. 2219–2220]]'},
    {ad:'Sodyum eksikliği', yol:['Hücre dışı hacim azalır','Proksimal Na⁺ geri emilimi ↑','HCO₃⁻ geri kazanımı ↑'], metin:'Hacim azalınca proksimal tübül sodyumu daha çok geri emer ve elektriksel denge için klorür sodyuma eşlik eder. [[K7 s. 2220]] İdrar klorürü 10 mEq/L’nin altına indiğinde sodyuma eşlik edecek klorür azalır ve bikarbonat geri emilir. [[K7 s. 2220]]'},
    {ad:'Mineralokortikoid etkisi', yol:['Aldosteron etkisi ↑','Distal Na⁺ alımı · H⁺ salgısı','Yeni HCO₃⁻ oluşumu ↑'], metin:'Artmış mineralokortikoid etkinliği distal tübülde sodyumun geri emilimini ve karşılığında proton salgısını artırır. [[K7 s. 2220]] Yeni bikarbonat oluşumu alkalozu başlatabilir ya da mevcut alkalozu sürdürebilir. [[K7 s. 2220]]'}
  ],
  baz:[
    {ad:'Negatif', yol:['Standart koşullarda kan','pH 7,40 için baz gerekir','Metabolik asidoz bileşeni'], metin:'Baz fazlasının negatif olması baz açığını gösterir. [[K7 s. 2220]] Bu işaret, kanın standart koşullara getirilmesi için baz eklemek gerektiğini ve metabolik bileşenin asidoz yönünde olduğunu belirtir. [[K7 s. 2220]]'},
    {ad:'Pozitif', yol:['Standart koşullarda kan','pH 7,40 için asit gerekir','Metabolik alkaloz bileşeni'], metin:'Baz fazlası pozitifse standart koşullardaki örneği hedef pH’ye getirmek için asit eklemek gerekir. [[K7 s. 2220]] Sonuç, metabolik bileşenin alkaloz yönünde olduğunu gösterir. [[K7 s. 2220]]'}
  ]
};

(function () {
  const nav = [
    ['ph','pH ve H⁺'], ['iyon','Güçlü iyon farkı'], ['tani','Kan gazını adlandırma'],
    ['zaman','Tamponların zamanlaması'], ['yuk','İki asit yükü'], ['solunum','Solunumsal yanıt'],
    ['bobrek','Renal asit atılımı'], ['alkali','Alkalozun sürmesi'], ['baz','Baz fazlası'],
    ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
  ];
  function sekil(id, baslik, aciklama, foot) {
    const gorunum = YB02A_GORUNUM[id] || [];
    return `<div class="viz yb02a-sekil"><div class="viz-head"><h3>${baslik}</h3></div>
      <div data-viz="yb02a_${id}">${gorunum.map(g => `<p><b>${g.ad}.</b> ${g.metin}</p>`).join('')}</div>
      <p class="viz-cap" aria-live="polite">${aciklama || ''}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
  }
  SAYFALAR['dersler/yogun/02a'] = {
    grup:'dersler', eyebrow:'Yoğun bakım · Bölüm 2 · Ders 02a', baslik:'Asit–baz kimyası, tamponlar ve kompansasyon',
    lede:'Arteriyel pH düştüğünde önce neyin değiştiğini nasıl bulursunuz? Kan gazında tamponlamanın ve organ yanıtının izini sürün.',
    html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${nav.map(([id,ad],i)=>`<button type="button" data-scroll="yb02a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb02a-ph"><h2>pH düştüğünde H⁺ ne kadar artar?</h2>
<p class="intro">Normal arter kanında 40 nEq/L H⁺, pH ölçeğinde yaklaşık 7,40’a karşılık gelir. [[K7 s. 2204]]</p>
${sekil('ph','pH’yi değiştirin, H⁺ derişimini okuyun','H⁺ derişimi pH yükseldikçe azalır. [[K7 s. 2204–2205]]')}
<p>pH, mol/L cinsinden H⁺ derişiminin negatif onluk logaritmasıdır. [[K7 s. 2204]] Grafikteki 6,8–7,8 aralığı, yaşamla bağdaşabilen yaklaşık 160–16 nEq/L aralığına karşılık gelir. [[K7 s. 2204]] Eğrinin 7,10 ile 7,50 arasında kalan parçası neredeyse doğrusaldır. [[K7 s. 2205]]</p>
<p>Su, geri dönüşümlü olarak H⁺ ve OH⁻ iyonlarına ayrışır. [[K7 s. 2204]] Su derişimi pek değişmediğinden denge sabitine katılır ve K<sub>w</sub> = [H⁺] × [OH⁻] bağıntısında iyonlardan birini bilmek diğerini bulmaya yeter. [[K7 s. 2204]] Saf suda nötr noktada iki derişim eşittir. [[K7 s. 2205–2206]]</p>
<div class="note plain"><b>Atlas notu.</b> Kitap su örneğindeki 10⁻⁸ ve 10⁻⁶ derişimlerine nEq/L birimini verir. [[K7 s. 2204]] Doğru birim mol/L’dir: K<sub>w</sub> = 10⁻¹⁴ iken [H⁺] = 10⁻⁸ mol/L ise [OH⁻] = 10⁻⁶ mol/L olur. [[K7 s. 2204]]</div>
<details class="card"><summary>pH ile H⁺ arasında nasıl geçilir?</summary>
<p>Arter kanındaki 40 nEq/L değerini mol/L’ye çevirmek için 40 × 10⁻⁹ yazın ve negatif logaritmasını alın. [[K7 s. 2204]] Ters yönde, pH biliniyorsa 10⁻ᵖᴴ mol/L değerini 10⁹ ile çarparak grafiğin düşey eksenindeki nEq/L birimine geçin. [[K7 s. 2204]]</p>
<table class="yb02a-tablo"><caption>pH ile H⁺ arasındaki ilişki [[K7 s. 2212]]</caption><thead><tr><th scope="col">Arteriyel pH</th><th scope="col">H⁺ (nEq/L)</th></tr></thead><tbody>
<tr><td>6,80</td><td>158</td></tr><tr><td>6,90</td><td>126</td></tr><tr><td>7,00</td><td>100</td></tr><tr><td>7,10</td><td>79</td></tr><tr><td>7,20</td><td>63</td></tr><tr><td>7,30</td><td>50</td></tr><tr><td>7,40</td><td>40</td></tr><tr><td>7,50</td><td>32</td></tr><tr><td>7,60</td><td>25</td></tr><tr><td>7,70</td><td>20</td></tr></tbody></table></details>
<p><b>Sıcaklık.</b> Nötr suyun pH’si 25 °C’de 7,0 iken 37 °C’de yaklaşık 6,8’dir. [[K7 s. 2205]] Hipotermide PaCO₂ ve PaO₂ düşer, bikarbonat derişimi belirgin değişmez ve suyun ayrışması azaldığından H⁺ azalırken pH yükselir. [[K7 s. 2203]]</p>
<p>Biyokimyasal tepkimelerin çoğu fizyolojik H⁺ derişimine bağlıdır ve bu derişim bozulduğunda birçok organda işlev bozukluğu görülebilir. [[K7 s. 2203]] Anestezide ventilasyon ve perfüzyon değişiklikleri kadar elektrolit içeren sıvıların infüzyonu da dengeyi hızla değiştirebilir. [[K7 s. 2203]]</p>
</section>

<section class="wrap blk ders-sec" id="yb02a-iyon"><h2>H⁺ derişimini hangi değişkenler belirler?</h2>
<p class="intro">Fizyolojik sıvıda H⁺ derişimini öngörmek için güçlü iyon farkını, PaCO₂’yi ve toplam zayıf asit derişimini birlikte değerlendirin. [[K7 s. 2203–2207]]</p>
${sekil('iyon','Üç bağımsız değişkeni inceleyin','','Sütun yükseklikleri şematiktir; iki sütunun toplam yükü elektronötralite gereği eşittir. SIG = SIDa − SIDe. [[K7 s. 2207]]')}
<p><b>Yük ve kütle dengesi.</b> H⁺ güçlü iyonlar arasında sayılmaz, çünkü su tam ayrışmaz. [[K7 s. 2207]] Bağımsız değişkenlerden biri değiştiğinde suyun ayrışması H⁺ üretir veya tüketir ve böylece elektriksel nötrlük ile kütlenin korunumu sağlanır. [[K7 s. 2207]] Güçlü iyonların yükleri birbirini karşılamıyorsa çözeltide farkı dengeleyen başka iyonlar bulunmalıdır. [[K7 s. 2207]]</p>
<p>Görünür güçlü iyon farkından etkin güçlü iyon farkı (SIDe) çıkarıldığında güçlü iyon açığı (SIG) bulunur. [[K7 s. 2207]] Bu fark anyon açığını temsil eder. [[K7 s. 2207]]</p>
<div class="cols">
<div class="card"><h3>Proton alışverişi</h3><p>Brønsted–Lowry tanımında asit proton verir, baz proton alır. [[K7 s. 2205]] Güçlü asit protonu kolayca ve neredeyse geri dönüşsüz bırakırken güçlü baz protonu sıkıca bağlar. [[K7 s. 2206]] Zayıf asit ve bazlarda alışveriş geri dönüşümlüdür, dolayısıyla aynı derişimde H⁺ üzerindeki etki daha küçüktür. [[K7 s. 2206]]</p></div>
<div class="card"><h3>Sulu çözeltide</h3><p>Arrhenius tanımında hidrojen içeren asit suyla etkileşince H⁺, baz ise suda OH⁻ oluşturur. [[K7 s. 2205–2206]] Kitap, diğer katyon ve anyonların suyun ayrışmasını da etkilediği fizyolojik çözeltiler için bu tanımı daha elverişli bulur. [[K7 s. 2205–2206]]</p></div></div>
<p><b>Eşlenik çift.</b> Biyolojik asit ve bazlar zayıftır: HA ⇌ H⁺ + A⁻ dengesinde A⁻ protonu yeniden alabilen eşlenik bazdır. [[K7 s. 2206–2208]] Benzer biçimde B’nin proton almasıyla oluşan BH⁺ onun eşlenik asididir. [[K7 s. 2208]]</p>
<p>Zayıf asidin ayrışma sabiti K = [H⁺][A⁻]/[HA] olduğundan Henderson–Hasselbalch bağıntısı pH = pK + log₁₀([A⁻]/[HA]) biçimini alır. [[K7 s. 2206]] Asit ve eşlenik baz yeterli miktardaysa proton alıp vererek pH değişimini sınırlar. [[K7 s. 2208]] İki biçimin derişimi eşitken pH = pK olur ve tampon en etkin bölgesindedir. [[K7 s. 2208]]</p>
<details class="card"><summary>Tamponun iki üyesi nasıl çalışır?</summary><p>Ortama proton eklendiğinde A⁻ protonu alarak HA’ya dönüşür, proton bağlayan bir baz eklendiğinde ise HA proton verebilir. [[K7 s. 2207–2208]] Bu nedenle yalnızca zayıf asidin adını bilmek yetmez: çözeltide karşı biçimin de anlamlı miktarda bulunması gerekir. [[K7 s. 2208]]</p>
<p>Oran ve toplam derişim farklı soruları yanıtlar. [[K7 s. 2206–2208]] A⁻/HA oranı çözeltinin pH’siyle ilişkilidir, A⁻ ve HA’nın toplamı ise fizyolojik sıvıdaki bağımsız zayıf asit değişkenidir. [[K7 s. 2206–2207]]</p></details>
<p>Temel dengeleri <a href="#/dersler/fizyoloji/70">Asit–baz fizyolojisi</a> dersinde izleyebilirsiniz.</p></section>

<section class="wrap blk ders-sec" id="yb02a-tani"><h2>Kan gazındaki durum ve onu oluşturan süreç</h2>
<p class="intro">Arteriyel pH bütün süreçlerin net sonucunu, birincil değişken ise bozukluğun türünü gösterir. [[K7 s. 2208–2210]]</p>
${sekil('tani','Basit bozuklukta pH ve birincil değişkeni eşleştirin','','Önce pH net durumu, sonra birincil değişken bozukluğun türünü belirler. [[K7 s. 2208–2210]]')}
${sekil('kangazi_res','Arteriyel kan gazında ölçülen ve hesaplanan değerler')}
<p>Erişkinde arteriyel pH’nin olağan aralığı 7,35–7,45’tir. [[K7 s. 2209–2210]] Bu aralığın altındaki ölçüm <b>asidemi</b>, üstündeki ölçüm <b>alkalemi</b> adını alır. [[K7 s. 2210]] Bir sürecin asidoz veya alkaloz diye adlandırılması ise pH’yi hangi yöne çektiğine bağlıdır. [[K7 s. 2208]]</p>
<p><b>Basit mi, karma mı?</b> Bir patolojik süreç basit bozukluk, iki ya da daha fazla birincil süreç karma bozukluk oluşturur. [[K7 s. 2209]] İkincil fizyolojik yanıtı kompansasyon olarak adlandırın: örneğin “solunumsal kompansasyonlu metabolik asidoz”. [[K7 s. 2208]]</p>
<details class="card"><summary>İki değişken aynı yönde hareket ediyorsa hangisi birincil?</summary>
<p>Basit bir bozuklukta hem PaCO₂ hem bikarbonat düşebilir. [[K7 s. 2208–2209]] pH düşükse bikarbonat azalması asidemiyi açıklar ve PaCO₂ düşüşü bu değişimi sınırlar. [[K7 s. 2208–2210]] [[K7 s. 2214]] pH yüksekse aynı iki okun anlamı değişir: birincil PaCO₂ düşüşü alkalemiyi açıklar ve bikarbonat düşüşü kompansasyon yönündedir. [[K7 s. 2202–2203]] [[K7 s. 2208–2210]]</p>
<p>İki değer birlikte yükseldiğinde de önce arteriyel pH’ye bakın. [[K7 s. 2208–2210]] Asidemide yüksek PaCO₂, alkalemide ise yüksek bikarbonat pH’nin gözlenen yönünü açıklar. [[K7 s. 2208–2210]]</p></details>
<ul><li>İshal, hiperkloremik metabolik asidozun sık nedenlerindendir. [[K7 s. 2202]]</li>
<li>Kusma veya nazogastrik aspirasyonla sürekli mide sıvısı kaybı belirgin metabolik alkaloza, hücre dışı hacim kaybına ve hipokalemiye yol açabilir. [[K7 s. 2203]]</li>
<li>Alkalemiye hipokalemi eşlik ettiğinde ağır atriyal ve ventriküler aritmiler tetiklenebilir. [[K7 s. 2203]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb02a-zaman"><h2>Bir asit yükünü önce hangi tampon karşılar?</h2>
<p class="intro">İlk savunma kimyasal tamponlamadır, ardından mümkünse solunumsal yanıt ve daha yavaş gelişen renal kompansasyon gelir. [[K7 s. 2210]]</p>
${sekil('zaman','Tamponların devreye giriş sırasını izleyin','','Zaman ekseni logaritmiktir; renal yanıt 12–24 saatte belirginleşir, en yüksek düzeye 5 günde ulaşabilir. [[K7 s. 2210]] [[K7 s. 2216]]')}
<p>Hücre dışında karbonik asit/bikarbonat (H₂CO₃/HCO₃⁻), eritrositte hemoglobin (HbH/Hb⁻), diğer hücrelerde ise muhtemelen başlıca proteinler (PrH/Pr⁻) etkilidir. [[K7 s. 2210]] İdrarda fosfat (H₂PO₄⁻/HPO₄²⁻) ve amonyak/amonyum (NH₃/NH₄⁺) önem kazanır. [[K7 s. 2210]]</p>
<p>Hücre dışındaki H⁺, hücre içindeki K⁺ veya kemikteki Na⁺ ve Ca²⁺ ile yer değiştirebilir. [[K7 s. 2210]] Asit yükü kemikte demineralizasyona ve CaCO₃ ile CaHPO₄ gibi alkali bileşiklerin açığa çıkmasına neden olabilir. [[K7 s. 2210]] NaHCO₃ biçimindeki alkali yükü ise kemikte karbonat birikimini artırır. [[K7 s. 2210]]</p>
<p>Böbrek yanıtı tamponlamadan daha yavaş gelişse de etkilidir: altta yatan patolojik süreç devam ederken bile arteriyel pH’yi normale yaklaştırabilir. [[K7 s. 2210]]</p></section>

<section class="wrap blk ders-sec" id="yb02a-yuk"><h2>Bikarbonat neden iki asit yüküne farklı yanıt verir?</h2>
<p class="intro">Uçucu olmayan asit bikarbonat tüketir, oysa CO₂ birikiminde tek başına bikarbonat çiftinin sağladığı tamponlama çok sınırlıdır. [[K7 s. 2212–2213]]</p>
${sekil('yuk','Aynı başlangıçtan HCl ve CO₂ yükünü karşılaştırın','','Kesikli çizgi başlangıç değeridir. Sayılar kitabın örneğindendir; nokta sayıları şematiktir. [[K7 s. 2212–2213]]')}
<p>Karbonik anhidraz CO₂’nin suyla birleşmesini hızlandırır ve oluşan H₂CO₃, H⁺ ile HCO₃⁻ arasında denge kurar. [[K7 s. 2211]] Çözünmüş CO₂ için 0,03 × PaCO₂ kullanıldığında oran, pH = 6,1 + log₁₀([HCO₃⁻]/(0,03 × PaCO₂)) biçiminde yazılır. [[K7 s. 2206]] [[K7 s. 2211]]</p>
<p>Bu çiftin pK′ değeri olan 6,1 arteriyel pH 7,40’tan uzaktır. [[K7 s. 2211]] Yine de hücre dışında bikarbonat boldur ve oranın iki bileşeni ayrı organların denetimindedir: akciğerler PaCO₂’yi, böbrekler plazma bikarbonatını düzenler. [[K7 s. 2211]]</p>
<div class="card"><h3>Kan gazından bikarbonatı bulun</h3><p>Pratik bağıntı [H⁺] (nEq/L) ≈ 24 × PaCO₂ (mmHg) / [HCO₃⁻] (mEq/L) şeklindedir. [[K7 s. 2211–2213]] Kitabın yaklaşık dönüşümünde 7,40’ın altında her 0,01 pH düşüşü H⁺ için 1,25 nEq/L artışa, üstünde her 0,01 yükseliş 0,8 nEq/L azalmaya karşılık gelir. [[K7 s. 2211]]</p>
<p>pH 7,28 ve PaCO₂ 24 mmHg örneğinde 7,40’tan fark 0,12’dir. [[K7 s. 2211–2212]] Bu kısa yolla [H⁺] ≈ 40 + 12 × 1,25 = 55 nEq/L ve [HCO₃⁻] ≈ 24 × 24 / 55 = 10,5 mEq/L bulunur. [[K7 s. 2211–2212]]</p></div>
<details class="card"><summary>Kısa yol ile logaritmik hesabı karşılaştırın</summary>
<p>pH 7,28 için negatif logaritmayı doğrudan tersine çevirdiğinizde H⁺ yaklaşık 52,5 nEq/L çıkar. [[K7 s. 2204]] [[K7 s. 2212]] Aynı PaCO₂ ile pratik bağıntı bu kez yaklaşık 11 mEq/L bikarbonat verir. [[K7 s. 2211–2212]] İki tahmin arasındaki fark, ilk hesapta logaritmik eğrinin yerine her 0,01 pH için sabit bir artış kullanılmasından kaynaklanır. [[K7 s. 2204–2205]] [[K7 s. 2211]]</p></details>
<p><b>Şekildeki deneyleri okuyun.</b> HCl eklendiğinde payda (HCO₃⁻) küçülür, pay (PaCO₂) sabit kalır ve [H⁺] yaklaşık 24 × 40 / 21 = 45,7 nEq/L olur. [[K7 s. 2213]] CO₂ yükünde ise çözünen gazın sınırlı bir bölümü hidratlandığından bikarbonat derişimindeki değişim, solunumsal asidozun şiddetini göstermez. [[K7 s. 2213]]</p>
<div class="note plain"><b>Atlas notu.</b> Kitap PaCO₂ 40’tan 80 mmHg’ye çıkarken çözünmüş CO₂’yi 1,2 ve 2,2 mEq/L olarak verir. [[K7 s. 2213]] Verilen 0,03 katsayısıyla doğru ikinci değer 0,03 × 80 = 2,4 mEq/L’dir. [[K7 s. 2211–2213]]</div>
<p><b>Hemoglobinin farkı.</b> Eritrositte hemoglobin, zayıf asit HHb ile potasyum tuzu KHb arasında dengede düşünülebilir. [[K7 s. 2214]] Histidinden zengindir ve histidinin pKa’sı 6,8 olduğundan pH 5,7–7,7 aralığında etkili tamponlama sağlar. [[K7 s. 2214]] Damar içindeki başlıca karbonik olmayan tampon olarak hem CO₂ kökenli hem de uçucu olmayan asitlerden gelen protonu bağlayabilir: H⁺ + KHb ⇌ HHb + K⁺ ve H₂CO₃ + KHb ⇌ HHb + KHCO₃. [[K7 s. 2214]]</p>
<p>Bu iki tamponu yorumlarken modelin sınırına dikkat edin: 24,000040 mEq/L değeri yalnız bikarbonat çiftinin CO₂ artışına verdiği kimyasal yanıt için hesaplanmıştır. [[K7 s. 2213]] Tam kanda hemoglobin de protonu bağlar, kronik CO₂ yüksekliğinde ise böbreklerin katkısıyla ölçülen bikarbonat belirgin biçimde artar. [[K7 s. 2202]] [[K7 s. 2214–2216]]</p></section>

<section class="wrap blk ders-sec" id="yb02a-solunum"><h2>Metabolik değişime karşı beklenen PaCO₂</h2>
<p class="intro">Metabolik asidoz ventilasyonu uyarır, metabolik alkalozda ise hipoventilasyonun derecesini gelişen hipoksemi sınırlar. [[K7 s. 2214–2215]]</p>
${sekil('solunum','Bikarbonat değişince beklenen PaCO₂ aralığını bulun','Başlangıçta HCO₃⁻ 24 mEq/L ve PaCO₂ 40 mmHg alınmıştır. [[K7 s. 2213]]','Düz çizgi beklenen aralığın büyük, kesikli çizgi küçük PaCO₂ ucudur; turuncu nokta Part II örneğidir (HCO₃⁻ 10,5, PaCO₂ 24). [[K7 s. 2212–2215]]')}
<details class="card"><summary>Şekildeki aralığı elde hesaplayın</summary>
<p>Metabolik asidoz dalında 3 mEq/L’lik değişimi seçin: bikarbonat 24’ten 21 mEq/L’ye iner. [[K7 s. 2213–2214]] PaCO₂’de beklenen düşüşün küçük ucu 3 × 1 = 3 mmHg, büyük ucu 3 × 1,5 = 4,5 mmHg’dir. [[K7 s. 2214]] Bunları 40 mmHg’den çıkardığınızda beklenen basınç aralığı 35,5–37 mmHg olur. [[K7 s. 2213–2214]]</p>
<p>Önceki HCl deneyinde 40 mmHg sabit alınmıştı, çünkü orada yalnızca tampon tepkimesiyle açığa çıkan CO₂’nin atılması inceleniyordu. [[K7 s. 2213]] Buradaki ek PaCO₂ düşüşü, medüller uyarıyla gelişen ventilasyon artışının katkısıdır. [[K7 s. 2214]]</p>
<p>Şimdi alkaloz dalında aynı büyüklükteki değişimi seçin: bikarbonat 24’ten 27 mEq/L’ye yükselir. [[K7 s. 2213–2215]] Beklenen artış 3 × 0,25 ile 3 × 1 mmHg arasında olduğundan yeni PaCO₂ aralığı 40,75–43 mmHg olur. [[K7 s. 2213–2215]] Aynı büyüklükteki bikarbonat değişiminin iki yönde farklı basınç aralıkları vermesi, solunumsal yanıtların farklı eğimlerinden kaynaklanır. [[K7 s. 2214–2215]]</p></details>
<p>Beyin sapı, karotis ve aort cisimciklerindeki kemoreseptörler alveoler ventilasyon yanıtına katılır ve beyin omurilik sıvısının pH’sindeki değişim bu düzenlemede rol oynar. [[K7 s. 2214]] Akut PaCO₂ artışının her 1 mmHg’si için dakika ventilasyonu 1–4 L/dk artar. [[K7 s. 2214]] Temel devre için <a href="#/dersler/fizyoloji/22">Ventilasyonun kontrolü</a> dersine bakın.</p>
<p>Akciğerler karbonhidrat ve yağ metabolizmasının günlük yan ürünü olan yaklaşık 15.000–20.000 mEq CO₂’yi uzaklaştırır. [[K7 s. 2214]] Metabolik bir bozuklukta aynı CO₂ atılım yolunu kullanarak arteriyel pH’deki sapmayı sınırlarlar. [[K7 s. 2214]]</p>
<div class="cols"><div class="card"><h3>Bikarbonat azalırsa</h3><p>Arter pH’sinin düşmesi medüller solunum merkezlerini uyarır, böylece artan alveoler ventilasyon PaCO₂’yi düşürür. [[K7 s. 2214]] Bikarbonattaki her 1 mEq/L azalışa karşılık PaCO₂’nin 40 mmHg’den 1–1,5 mmHg aşağı gelmesi beklenir. [[K7 s. 2214]] Yanıt hızlı başlar, fakat öngörülebilir denge 12–24 saat alabilir ve pH tam normalleşmez. [[K7 s. 2214]]</p></div>
<div class="card"><h3>Bikarbonat artarsa</h3><p>pH artışı solunum merkezlerini baskılar ve alveoler hipoventilasyon PaCO₂’yi yükseltir. [[K7 s. 2215]] Bikarbonattaki her 1 mEq/L artış için beklenen PaCO₂ yükselişi 0,25–1 mmHg’dir. [[K7 s. 2215]] Yanıt asidozdakinden daha az öngörülebilirdir; gelişen hipoksemi oksijene duyarlı kemoreseptörleri uyarıp hipoventilasyonu sınırladığından PaCO₂ genellikle 55 mmHg’yi aşmaz. [[K7 s. 2215]]</p></div></div>
</section>

<section class="wrap blk ders-sec" id="yb02a-bobrek"><h2>Böbrek süzülen bazı nasıl korur, yeni bazı nasıl kazanır?</h2>
<p class="intro">Asidemide böbrek süzülmüş bikarbonatın geri emilimini, titre edilebilir asit atılımını ve amonyak üretimini artırır. [[K7 s. 2202]] [[K7 s. 2216]]</p>
${sekil('bobrek','Protonun lümendeki alıcısını izleyin','','KA: karbonik anhidraz. Lümen, tübül hücresi ve peritübüler kapiller soldan sağa. [[K7 s. 2216–2219]]')}
${sekil('nefron_res','Nefron boyunca bikarbonat ve asit atılımı')}
<p><b>Yanıtın zamanı.</b> Bu mekanizmalar muhtemelen hemen etkinleşir, fakat etkileri genellikle 12–24 saat içinde belirginleşir ve en yüksek yanıta ulaşmak beş günü bulabilir. [[K7 s. 2216]] Böylece böbrek hem solunumsal hem de metabolik bozukluk sırasında pH üzerinde etkili olabilir. [[K7 s. 2215]]</p>
<details class="card"><summary>Kana geçen bikarbonat hangi aşamada yenidir?</summary>
<p>İlk aşamada lümen tarafındaki protonun alıcısı zaten süzülmüş bikarbonattır. [[K7 s. 2216]] Hücreden kana bir bikarbonat girerken lümendeki bir bikarbonat harcanır ve süzülen baz dolaşıma geri kazandırılmış olur. [[K7 s. 2216]] Lümen tarafında oluşan CO₂ hücreye döndüğünde döngünün başlangıcında kullanılan CO₂’nin yerini alabilir. [[K7 s. 2216]]</p>
<p>Fosfat aşamasında ise salgılanan proton idrarda H₂PO₄⁻ olarak kalır. [[K7 s. 2217]] Böylece kana giren bikarbonatın karşılığında lümende bikarbonat tüketilmez: aynı hücresel tepkime bu kez dolaşıma yeni baz kazandırır. [[K7 s. 2216–2217]]</p></details>
<p><b>Günlük yük.</b> Besinlerle alınan ve endojen proteinler, nükleoproteinler ve organik fosfatların metabolizmasından sülfürik, fosforik, ürik ve tam oksitlenmemiş organik asitler doğar. [[K7 s. 2215]] Fosfoproteinler ve fosfolipitler organik fosfat kaynaklarıdır ve böbreğin uzaklaştırdığı normal asit yükü yaklaşık 1 mEq/kg/gündür. [[K7 s. 2215]]</p>
<p>Yağ asitlerinin eksik metabolizması ketoasitleri, glukozunki laktik asidi oluşturur. [[K7 s. 2215]] Glutamat ve aspartat gibi anyonik amino asitlerin, ayrıca sitrat, asetat ve laktatın metabolizması baz sağlar, ancak bu üretim endojen asit yükünü karşılamaya yetmez. [[K7 s. 2215]]</p>
<ul><li><b>Geri kazanımın yeri.</b> Proksimal tübül normalde filtre edilen bikarbonatın %80–90’ını sodyumla birlikte geri emer, kalan %10–20’yi distal tübül kazanır. [[K7 s. 2216]] <a href="#/dersler/fizyoloji/68">Renal filtrasyon ve geri emilim</a> dersinde süzülen yükü izleyebilirsiniz.</li>
<li><b>Distal gradyan.</b> Distal proton pompası sodyum geri emilimine zorunlu olarak bağlı değildir ve hücre ile lümen arasında dik bir H⁺ gradyanı kurabilir. [[K7 s. 2216]] Plazma pH’si 7,40 iken idrar pH’si 4,4’e kadar inebilir. [[K7 s. 2216]]</li>
<li><b>Fosfatın sınırı.</b> H₂PO₄⁻/HPO₄²⁻ çiftinin pK değeri 6,8 olduğundan normalde idrar için elverişli bir tampondur. [[K7 s. 2217]] İdrar pH’si 4,4’e yaklaşınca distale ulaşan fosfatın tamamı H₂PO₄⁻ biçimindedir ve yeni proton bağlayacak HPO₄²⁻ kalmaz. [[K7 s. 2217–2218]]</li>
<li><b>Amonyum tuzağı.</b> Amonyak lümene geçip proton alarak amonyuma dönüştüğünde yükü değişir. [[K7 s. 2218–2219]] NH₃ ile NH₄⁺ arasındaki geçirgenlik farkı, salgılanan H⁺ iyonunun idrarda tutulup atılmasını sağlar. [[K7 s. 2219]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb02a-alkali"><h2>Böbrek baz atabilirken alkaloz nasıl sürer?</h2>
<p class="intro">Böbrek bikarbonatı hızla atabildiği için metabolik alkaloz genellikle sodyum eksikliği veya mineralokortikoid fazlalığıyla birlikte görülür. [[K7 s. 2219–2220]]</p>
${sekil('alkali','Bikarbonatın atıldığı ve korunduğu koşulları karşılaştırın','','Sağdaki çubuklar yönü gösterir, ölçek şematiktir; tek sayı idrar Cl⁻ eşiğidir. [[K7 s. 2219–2220]]')}
<p>Sodyum eksikliğinde hücre dışı hacim azalır ve proksimal tübülde sodyumu geri kazanma eğilimi güçlenir. [[K7 s. 2220]] Sodyum geri emilimine karşılık artan H⁺ salgısı, bikarbonat oluşumunu da destekler. [[K7 s. 2220]]</p>
<p>Mineralokortikoid etkinliği artmışsa sodyum ve klorür eksikliği olmasa bile metabolik alkaloz görülebilir. [[K7 s. 2220]] Bu nedenle aynı kan gazı görünümüne proksimalde hacim kaybına verilen yanıtla veya distalde artmış aldosteron etkisiyle ulaşılabilir. [[K7 s. 2220]]</p></section>

<section class="wrap blk ders-sec" id="yb02a-baz"><h2>Baz fazlasının işareti neyi gösterir?</h2>
<p class="intro">Baz fazlası, kanın karbonik olmayan tamponlarını da hesaba katarak bozukluğun metabolik bileşenini özetler. [[K7 s. 2220]]</p>
${sekil('baz','Standart koşullarda hangi yönde düzeltme gerekir?','','Kaydırıcıdaki değerler örnektir; baz fazlası klinikte hemoglobin ölçülerek nomogramdan bulunur. [[K7 s. 2220]]')}
<p>Kan tam oksijen doygunluğunda ve 37 °C’de ele alınır, PaCO₂ 40 mmHg’ye getirilir. [[K7 s. 2220]] Bu koşullarda pH’yi 7,40’a döndürmek için gereken asit ya da baz miktarı mEq/L cinsinden ifade edilir. [[K7 s. 2220]]</p>
<p><b>İki ölçümü birlikte okuyun.</b> Arteriyel pH gerçek örnekteki birincil süreçlerin ve fizyolojik yanıtların toplam etkisini gösterir. [[K7 s. 2209–2210]] Baz fazlasını yorumlarken ise PaCO₂ standart düzeyde tutulduğu için soru, metabolik bileşeni karşılamak üzere ne kadar asit veya baz gerektiğidir. [[K7 s. 2220]]</p>
<p>Hesapta hemoglobinin de katkısı bulunduğundan hemoglobin derişimini ölçmek gerekir ve baz fazlası genellikle bir nomogramdan elde edilir. [[K7 s. 2220]]</p></section>

<section class="wrap blk ders-sec" id="yb02a-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="yb02a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb02a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb02a-3"></div></div></section>

<section class="wrap blk ders-sec" id="yb02a-p2"><h2>Part II · SOE 4 · Yoğun bakım ve resüsitasyon</h2>
<div class="card soe-soru"><h3>Resüsitasyonda kan gazı</h3><p>Size arteriyel pH 7,28 ve PaCO₂ 24 mmHg verilen kan gazını yorumlayın. [[K7 s. 2212]] Bikarbonatı nasıl tahmin eder, ventilasyonun yönünü ve büyüklüğünü nasıl değerlendirirsiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>pH 7,35’in altında olduğu için net durum asidemidir. [[K7 s. 2209–2210]]</li>
<li>7,40’tan 0,12 birim düşüş, kitabın yaklaşık dönüşümüyle H⁺ derişimini 40’tan yaklaşık 55 nEq/L’ye çıkarır. [[K7 s. 2211–2212]]</li>
<li>24 × PaCO₂ / [H⁺] hesabıyla bikarbonat yaklaşık 10,5 mEq/L bulunur. [[K7 s. 2211–2212]]</li>
<li>Düşük bikarbonat asidemiyi açıklar ve PaCO₂’nin de düşmüş olması metabolik asidoza karşı beklenen solunumsal yanıt yönündedir. [[K7 s. 2208–2210]] [[K7 s. 2214]]</li>
<li>Bikarbonatın 24’ten yaklaşık 10,5’e düşmesi için PaCO₂’nin 40’tan yaklaşık 19,8–26,5 mmHg aralığına inmesi beklenir, ölçülen 24 mmHg bu aralıktadır. [[K7 s. 2212–2214]]</li>
<li>Ventilasyon yanıtı hızlı başlasa da kararlı düzeye ulaşması 12–24 saat alabilir. [[K7 s. 2214]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Bikarbonat azalınca pH, alveoler ventilasyon ve PaCO₂’nin değişim yönlerini oklarla bağlayın. [[K7 s. 2214]] Aynı şemayı alkaloz için çizin ve hipokseminin yanıtı nerede sınırladığını gösterin. [[K7 s. 2215]]</div>
<div class="note plain"><b>Ek sorular.</b> Titre edilebilir asit atılımı süzülmüş bikarbonatın geri kazanımından nasıl ayrılır? [[K7 s. 2216–2217]] Amonyum lümende nasıl tutulur? [[K7 s. 2218–2219]] Baz fazlasını yorumlarken hangi koşulları sabit kabul edersiniz? [[K7 s. 2220]]</div></section>
<section class="wrap blk ders-sec" id="yb02a-ozet"><h2>Özet</h2><ul class="ozet">
<li>SID, PaCO₂ ve toplam zayıf asit derişimi birlikte H⁺ derişimini belirler. [[K7 s. 2206–2207]]</li>
<li>Arteriyel pH net durumu, HCO₃⁻ veya PaCO₂’deki birincil değişim bozukluğun türünü gösterir. [[K7 s. 2208–2210]]</li>
<li>Bikarbonat özellikle metabolik asit yükünde etkilidir, hemoglobin ise hem karbonik hem uçucu olmayan asitleri tamponlar. [[K7 s. 2212–2214]]</li>
<li>Metabolik asidozda ventilasyon artar, alkalozda ventilasyon azalırken hipoksemi bu yanıtı sınırlar. [[K7 s. 2214–2215]]</li>
<li>Böbrek süzülen bazı geri kazanır, fosfat ve amonyumla net asit atar. [[K7 s. 2216–2219]]</li>
<li>Pozitif baz fazlası metabolik alkaloz, negatif baz fazlası metabolik asidoz yönünde bir bileşen gösterir. [[K7 s. 2220]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="02a"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/yogun/01d">← Kalsiyum, fosfor ve magnezyum bozuklukları</a><a href="#/dersler/yogun/02b">Sonraki: Asidemi: solunumsal ve metabolik asidoz →</a></nav></section>`
  };
})();
