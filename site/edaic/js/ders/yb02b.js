(function () {
  'use strict';
  const VIZ = window.VIZ;

  // Dar ekranda neden → ara basamak → sonuç yukarıdan aşağı okunur.
  function zincir(S, etiketler) {
    const dar = S.dar;
    const w = dar ? 288 : 190;
    const h = 58;
    const x = i => dar ? (S.w - w) / 2 : 5 + i * 220;
    const y = i => dar ? 4 + i * 82 : 13;
    return etiketler.map((etiket, i) => {
      const kutu = S.kutu(x(i), y(i), w, h, { yazi: etiket, dolgu: i === 2 ? 'accent-soft' : 'paper', renk: i === 2 ? 'accent' : 'line' });
      if (i === 2) return kutu;
      const yol = dar ? [ [S.w / 2, y(i) + h], [S.w / 2, y(i + 1) - 3] ] : [ [x(i) + w, y(i) + h / 2], [x(i + 1) - 3, y(i) + h / 2] ];
      return kutu + S.ok(yol, { renk: 'accent' });
    }).join('');
  }
  function dallar(el, baslik, yollar) {
    return SEKIL.sahne(el, {
      baslik, vb: [640, 88], vbDar: [320, 230],
      secenek: { id: 'dal', ad: baslik, liste: yollar.map((dal, i) => ({ d: String(i), ad: dal.ad })) },
      ciz: (S, t, p) => zincir(S, yollar[p.dal].yol),
      metin: p => yollar[p.dal].metin,
    });
  }
  function adimlar(el, baslik, dizi) {
    return SEKIL.adim(el, {
      baslik, vb: [640, 88], vbDar: [320, 230], oto: false,
      adimlar: dizi.map(d => ({ ad: d.ad, metin: d.metin, ciz: S => zincir(S, d.yol) })),
    });
  }

  VIZ.yb02b_etki = el => dallar(el, 'Asidemide organ yanıtı', [
    { ad: 'Dolaşım', yol: ['pH < 7,20', ['Kasılma gücü ↓', 'Damar direnci ↓'], 'Hipotansiyon'], metin: 'Kalp ve damar düz kasındaki doğrudan depresyon ilerleyici hipotansiyona yol açabilir. [[K7 s. 2221]]' },
    { ad: 'Potasyum', yol: ['H⁺ hücreye girer', 'K⁺ hücreden çıkar', 'Plazma K⁺ ↑'], metin: 'Kitap pH’da 0,10 düşüş başına plazma potasyumunda yaklaşık 0,6 mEq/L artış verir. [[K7 s. 2221]]' },
    { ad: 'Beyin', yol: ['CO₂ birikir', ['Kan–beyin bariyerini', 'kolay geçer'], 'CO₂ narkozu'], metin: 'H⁺ kan–beyin bariyerini CO₂ kadar kolay geçmediğinden santral depresyon solunumsal asidozda daha belirgindir. [[K7 s. 2221]]' },
  ]);
  VIZ.yb02b_komp = el => SEKIL.grafik(el, {
    baslik: 'PaCO₂ ve beklenen bikarbonat artışı', vb: [640, 275], vbDar: [325, 250],
    x: { min: 40, max: 60, ad: 'PaCO₂ (mmHg)', adimlar: [40, 50, 60] },
    y: { min: 0, max: 8, ad: 'HCO₃⁻ artışı (mEq/L)', adimlar: [0, 2, 4, 6, 8] },
    param: [{ id: 'co2', ad: 'PaCO₂', min: 40, max: 60, adim: 1, deger: 50, birim: 'mmHg' }],
    egriler: [
      { f: x => (x - 40) / 10, ad: 'Akut', renk: 'basic', adYer: 0.72 },
      { f: x => 4 * (x - 40) / 10, ad: 'Kronik', renk: 'accent', kesik: true, adYer: 0.72 },
    ],
    dikey: p => [{ x: p.co2 }],
    noktalar: p => [ { x: p.co2, y: (p.co2 - 40) / 10, renk: 'basic' }, { x: p.co2, y: 4 * (p.co2 - 40) / 10, renk: 'accent' } ],
    okuma: p => {
      const artis = (p.co2 - 40) / 10;
      return `PaCO₂ ${p.co2} mmHg iken 40 mmHg’ye göre beklenen HCO₃⁻ artışı akut durumda yaklaşık <b>${artis.toLocaleString('tr-TR')} mEq/L</b>, kronik durumda <b>${(4 * artis).toLocaleString('tr-TR')} mEq/L</b> olur. [[K7 s. 2223]]`;
    },
  });
  VIZ.yb02b_vent = el => dallar(el, 'Ventilasyon hedefi', [
    { ad: 'Akut asidoz', yol: ['CO₂ atılımı yetersiz', ['Alveoler ventilasyonu', 'artır'], 'PaCO₂ düşer'], metin: 'Ağır asidoz, CO₂ narkozu veya solunum kası yorgunluğu mekanik ventilasyon endikasyonudur. [[K7 s. 2224]]' },
    { ad: 'Kronik üzerine akut', yol: [['Akut ventilasyon', 'yetersizliği'], ['Hastanın alışılmış', 'PaCO₂’sini hedefle'], ['Oksijen tedavisini', 'kontrollü uygula']], metin: 'Bazal PaCO₂’si yüksek hastada değeri 40 mmHg’ye indirmek solunumsal alkaloza eşdeğer etki yaratır. [[K7 s. 2224–2225]]' },
  ]);
  VIZ.yb02b_acik = el => dallar(el, 'Bikarbonatın yerini alan anyon', [
    { ad: 'Asit birikimi', yol: ['HCO₃⁻ tüketilir', ['Asidin ölçülmeyen', 'anyonu birikir'], 'Anyon açığı ↑'], metin: 'H⁺ bikarbonatla tamponlanırken organik anyon plazmada kalır ve ölçülen iyonlar arasındaki fark büyür. [[K7 s. 2228]]' },
    { ad: 'Bikarbonat kaybı', yol: ['HCO₃⁻ kaybedilir', 'Cl⁻ yükselir', 'Anyon açığı normal'], metin: 'Klorür ölçümde yer aldığı için bikarbonat kaybına rağmen plazma anyon açığı normal kalabilir. [[K7 s. 2229]]' },
  ]);
  VIZ.yb02b_asit = el => dallar(el, 'Maruziyetten klinik bulguya', [
    { ad: 'Salisilat', yol: ['Salisilat', ['Asit birikimi ve', 'solunum uyarısı'], ['Metabolik asidoz +', 'solunumsal alkaloz']], metin: 'Erişkinlerin çoğunda doğrudan solunum uyarısı nedeniyle karma bozukluk gelişir. [[K7 s. 2229]]' },
    { ad: 'Metanol', yol: ['Metanol', 'Formik asit', 'Retina toksisitesi'], metin: 'Alkol dehidrogenazla yavaş oksidasyon, retinit ve asidozun gecikerek ortaya çıkmasını açıklar. [[K7 s. 2229]]' },
    { ad: 'Etilen glikol', yol: ['Etilen glikol', ['Glikolik asit', 'Asidoz'], ['Oksalik asit', 'Tübüler hasar']], metin: 'Glikolik asit başlıca asit yükünü oluşturur, ondan türeyen oksalik asit böbrek tübüllerinde çökebilir. [[K7 s. 2229]]' },
  ]);
  VIZ.yb02b_idrar = el => dallar(el, 'Asidozda renal yanıt', [
    { ad: 'Uygun yanıt', yol: ['NH₄⁺ atılımı ↑', 'Cl⁻ atılımı ↑', 'İdrar açığı negatif'], metin: 'İdrardaki başlıca ölçülmeyen katyon olan amonyumun klorürle birlikte atılması hesaplanan açığı negatif yapar. [[K7 s. 2229]]' },
    { ad: 'Yetersiz sekresyon', yol: ['Sistemik asidoz', ['H⁺ veya NH₄⁺', 'sekresyonu yetersiz'], 'İdrar açığı pozitif'], metin: 'Böbrek yetmezliğinde veya renal tübüler asidozda sistemik asidoza rağmen pozitif idrar anyon açığı görülebilir. [[K7 s. 2229]]' },
  ]);
  VIZ.yb02b_rta = el => dallar(el, 'Renal tübüler asidozun sınıflaması', [
    { ad: 'Distal', yol: ['Distal tübül', 'H⁺ sekresyonu ↓', 'Tip 1 RTA'], metin: 'Distal tübülde hidrojen iyonu sekresyon kusuru tip 1 ile eşleşir. [[K7 s. 2230]]' },
    { ad: 'Proksimal', yol: ['Proksimal tübül', 'HCO₃⁻ geri emilimi ↓', 'Tip 2 RTA'], metin: 'Filtre edilmiş bikarbonatın proksimal tübülden geri alınması aksar. [[K7 s. 2230]]' },
    { ad: 'İkisi birlikte', yol: ['Proksimal + distal', ['Geri emilim ve', 'sekresyon kusurları'], 'Tip 3 RTA'], metin: 'Kitabın sınıflamasında iki kusurun birlikteliği tip 3 olarak adlandırılır. [[K7 s. 2230]]' },
    { ad: 'Aldosteron', yol: ['Aldosteron etkisi ↓', ['Eksiklik veya', 'renal duyarsızlık'], 'Tip 4 RTA'], metin: 'Tip 4, hipoaldosteronizm veya böbreğin aldosterona yanıt verememesiyle ilişkilidir. [[K7 s. 2230]]' },
  ]);
  VIZ.yb02b_tedavi = el => adimlar(el, 'Ağır metabolik asidemide yaklaşım', [
    { ad: 'Solunum', yol: ['Asidemi', ['Solunumsal bileşeni', 'düzelt'], 'pH’yı değerlendir'], metin: 'Gerekirse ventilasyon kontrol edilirken altta yatan hastalığın tedavisi sürdürülür. [[K7 s. 2231]]' },
    { ad: 'Alkali', yol: ['pH < 7,20 sürüyor', ['Alkali gereksinimini', 'değerlendir'], 'CO₂ atılımını izle'], metin: 'Asit tüketimiyle oluşan CO₂, verilen bikarbonattan sonra PaCO₂’yi geçici olarak yükseltebilir. [[K7 s. 2231]]' },
    { ad: 'Yeniden ölç', yol: ['Seri kan gazı', ['pH, PaCO₂ ve', 'tedavi yanıtı'], ['Dirençli ağır asidemi:', 'diyalizi değerlendir']], metin: 'pH’nın 7,25’i aşması çoğu kez yeterlidir, derin veya dirençli asidemide bikarbonatlı diyalizat gerekebilir. [[K7 s. 2231]]' },
  ]);
  VIZ.yb02b_doz = el => adimlar(el, 'Kitabın bikarbonat hesabı', [
    { ad: 'Hacim', yol: ['70 kg', 'Dağılım payı %30', 'Hacim 21 L'], metin: 'Bu örnekte tahmini bikarbonat dağılım hacmi 70 × 0,30 = 21 L’dir. [[K7 s. 2232]]' },
    { ad: 'Açık', yol: ['10 mEq/L', '× 21 L', 'Toplam 210 mEq'], metin: 'Baz açığının büyüklüğü hacimle çarpıldığında konsantrasyondan toplam miktara geçilir. [[K7 s. 2232]]' },
    { ad: 'İlk infüzyon', yol: ['210 mEq × %50', 'İlk doz 105 mEq', 'Kan gazını yinele'], metin: 'Hesaplanan miktarın genellikle yarısı verilir, kalan gereksinim yeni kan gazıyla değerlendirilir. [[K7 s. 2232]]' },
  ]);
  VIZ.yb02b_anestezi = el => dallar(el, 'Anestezide ilaç ve risk', [
    { ad: 'Dolaşım', yol: ['Asidemi', ['Sempatik tonusta', 'hızlı azalma'], ['Dolaşım depresyonu', 'belirginleşebilir']], metin: 'Volatil ve intravenöz anesteziklerin dolaşımı baskılayıcı etkisi asidemide artabilir. [[K7 s. 2233]]' },
    { ad: 'Halotan', yol: ['Asidoz', 'Halotan', 'Aritmi eğilimi ↑'], metin: 'Asidoz halotanın aritmojenik etkisini artırır. [[K7 s. 2233]]' },
    { ad: 'Süksinilkolin', yol: [['Asidoz ile birlikte', 'hiperkalemi'], ['Plazma K⁺ daha da', 'yükselebilir'], ['Süksinilkolinden', 'genellikle kaçın']], metin: 'Süksinilkolin seçiminde asidozla birlikte bulunan hiperkalemi önemlidir. [[K7 s. 2233]]' },
  ]);
})();
