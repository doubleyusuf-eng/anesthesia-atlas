VERI.sorular = VERI.sorular || {};
VERI.sorular['kl08b-1'] = {
  no: 1, kok: 'Kafa travmasında ilk kararlar', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1123–1128]]',
  onermeler: [
    {t:'Kabulde GKS 8 olması tek başına kitabın kalıcı düşük skorla entübasyon ölçütünü karşılar.', d:false, n:'Kabulde GKS ≤8 kötü prognozla ilişkilidir. [[K7 s. 1123]] Entübasyon için belirtilen skor ölçütü GKS’nin kalıcı olarak 8’in altında olmasıdır. [[K7 s. 1126]]'},
    {t:'Hipotansif hastada kanama kontrolü beyin BT’sinden önce gelir.', d:true, n:'Kanama kontrolü ve hipotansiyonun düzeltilmesi görüntülemeden önceliklidir. [[K7 s. 1127]]'},
    {t:'Kafa tabanı kırığında kör nazogastrik sonda güvenle geçirilebilir.', d:false, n:'Sonda kırık hattından kafa içine ilerleyebilir. [[K7 s. 1126]]'},
    {t:'Hipofiz yaralanmasından sonra uygunsuz derecede seyreltik poliüri gelişebilir.', d:true, n:'Diabetes insipidus olasılığı idrar ve serum osmolalitesiyle araştırılır. [[K7 s. 1128]]'},
    {t:'Hipotermi travmatik beyin hasarında sağkalımı artırmıştır.', d:false, n:'Kitabın aktardığı çalışmalarda sağkalım yararı gösterilememiştir. [[K7 s. 1125]]'}
  ]
};
VERI.sorular['kl08b-2'] = {
  no: 2, kok: 'Anevrizmal subaraknoid kanama', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1129–1133]]',
  onermeler: [
    {t:'Büyüyen anevrizmada en sık fizik muayene bulgusu üçüncü sinir felcidir.', d:true, n:'Rüptür öncesinde en sık yakınma baş ağrısı, en sık muayene bulgusu okülomotor sinir felcidir. [[K7 s. 1129]]'},
    {t:'GKS 14 iken motor defisit WFNS derecesini II’den III’e değiştirir.', d:true, n:'GKS 13–14 iken motor defisit yoksa derece II, varsa III’tür. [[K7 s. 1131]]'},
    {t:'Gecikmiş iskemik infarktın yeri her zaman spazm görülen arterle örtüşür.', d:false, n:'Spazmın dağılımı infarktla sıklıkla örtüşmez. [[K7 s. 1131]]'},
    {t:'Beyin dokusu oksijen basıncının 20 mmHg altında olması kaygı vericidir.', d:true, n:'Doku oksijen izlemi, vazospazm tedavisini yönlendirebilir. [[K7 s. 1132]]'},
    {t:'Dura açılmadan intrakraniyal basıncın hızla düşürülmesi yeniden kanamayı önler.', d:false, n:'Anevrizma üzerindeki tamponadın kalkması yeniden kanamayı kolaylaştırabilir. [[K7 s. 1133]]'}
  ]
};
VERI.sorular['kl08b-3'] = {
  no: 3, kok: 'AVM ve akut iskemik inme', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1134–1135]]',
  onermeler: [
    {t:'AVM kanaması en sık subaraknoid yerleşimlidir.', d:false, n:'AVM daha sık beyin parankimi içine kanar. [[K7 s. 1134]]'},
    {t:'AVM embolizasyonu sonraki eksizyonu kolaylaştırabilir.', d:true, n:'Besleyici damarların kapatılması tek başına yeterli olabilir veya cerrahiyi kolaylaştırabilir. [[K7 s. 1134]]'},
    {t:'AVM rezeksiyonundan sonra hiperemi gelişebilir.', d:true, n:'Kalan normal beyindeki otoregülasyon değişikliği hiperemi ve şişmeyi açıklayabilir. [[K7 s. 1134–1135]]'},
    {t:'Proksimal büyük arter tıkanıklığında arter kateteri için revaskülarizasyon geciktirilmemelidir.', d:true, n:'Endovasküler girişime mümkün olduğunca çabuk ulaşılması amaçlanır. [[K7 s. 1135]]'},
    {t:'Yazarlar damar açıldıktan sonra çoğu hastada basıncın 140/90 mmHg veya altında tutulmasını önerir.', d:true, n:'Rekanalizasyon sonrası basınç kontrolü, pıhtı çıkarılmadan önceki yaklaşımdan ayrılır. [[K7 s. 1135]]'}
  ]
};

const KL08B_DALLAR = {
  havayolu: [
    ['Kararı ver','Ventilasyon ve refleksler','Entübasyon veya yakın izlem','Öğürme refleksi kayıpsa veya ventilasyon yetersizse skorun düşmesini beklemeyin. [[K7 s. 1126]] Bu bulguların yokluğunda da GKS kalıcı olarak 8’in altındaysa entübasyon gerekir. [[K7 s. 1126]]'],
    ['Hazırlan','Tok hasta ve boyun yaralanması','Preoksijenasyon ve stabilizasyon','Servikal yaralanma görüntülemeyle dışlanmamışsa hava yolu girişimi boyunca başı nötr eksende tutun. [[K7 s. 1126]] Entübasyon sırasında İKB artışını sınırlayacak indüksiyon ve hızlı nöromüsküler blok planlayın. [[K7 s. 1126]]'],
    ['Entübe et','Videolaringoskopi','Bujiyi hazır tut','Elle stabilizasyon sürerken videolaringoskopi genellikle nötr pozisyonu koruyarak entübasyona olanak verir. [[K7 s. 1126]]'],
    ['Güçlük varsa','Alternatif entübasyon tekniği','Başarısızsa cerrahi hava yolu','Videolaringoskopla güçlük yaşanırsa fiberoptik girişim veya entübasyona uygun laringeal maske düşünülebilir. [[K7 s. 1126]] Hava yolu girişimleri başarısız kalırsa cerrahi hava yolu açılır. [[K7 s. 1126]]']
  ],
  basinc: [
    ['Hipotansiyon','İndüksiyon sonrası düşüş','Perfüzyonu destekle','Vazodilatasyon ve hipovolemi birlikte arter basıncını düşürebilir. [[K7 s. 1127]] Gerektiğinde α-adrenerjik agonist ve hacim replasmanı uygulanır. [[K7 s. 1127–1128]]'],
    ['Hipertansiyon','Cerrahi uyarı veya İKB artışı','Nedeni ayırt et','Cerrahi uyarıyla hipertansiyon sık görülür. [[K7 s. 1128]] Bradikardi eşliğinde arter basıncı ve intrakraniyal basınç (İKB) yükseliyorsa Cushing refleksini düşünün. [[K7 s. 1128]]'],
    ['Herniasyon tehdidi','Akut intrakraniyal hipertansiyon','Acil nöroşirürji','Osmolar tedavi ve barbitüratlar kullanılabilir. [[K7 s. 1125]] Hiperventilasyon serebral vazokonstriksiyon yapar, kullanılacaksa yaklaşan herniasyonu önlemek için kullanılmalıdır. [[K7 s. 1125]]']
  ],
  derlenme: [
    ['Lokal lezyon','Lokal lezyon çıkarıldı','Ekstübasyonu değerlendir','Ameliyattan önce bilinci açık olan genç hastada lokal lezyon çıkarıldıktan sonra ekstübasyon mümkün olabilir. [[K7 s. 1128]] Bu kararı verirken ameliyat öncesi bilinç düzeyinin yanı sıra eşlik eden göğüs veya karın yaralanmasını ve önceden var olan hastalıkları da değerlendirin. [[K7 s. 1128]]'],
    ['Yaygın hasar','Yaygın beyin yaralanması','Entübasyonu sürdür','Ameliyatın sona ermesi, yaygın beyin hasarı olan hastada tüpün çıkarılması için tek başına yeterli değildir. [[K7 s. 1128]] Kitap bu hastaların entübe kalmasını önerir. [[K7 s. 1128]]'],
    ['İKB yüksek','Süren intrakraniyal hipertansiyon','İKB tedavisine devam et','Ameliyat sonunda İKB hâlâ yüksekse nöromüsküler blok ve sedasyonu sürdürün. [[K7 s. 1128]] BOS drenajı ve başın yükseltilmesi de devam eden tedavinin parçalarıdır. [[K7 s. 1128]]']
  ],
  iskemi: [
    ['Doppler','Akım hızı >200 cm/sn','Ağır spazm göstergesi','Transkraniyal Doppler’de akım hızının 200 cm/sn’yi aşması ağır spazma işaret eder. [[K7 s. 1132]] Orta serebral arter ile servikal karotis akım hızlarını karşılaştıran Lindegaard oranının >3 olması da kitapta ağır spazm göstergesi sayılır. [[K7 s. 1132]]'],
    ['Doku oksijeni','Doku PO₂ <20 mmHg','Oksijenlenme kaygısı','Beyin dokusunun oksijen basıncı 20 mmHg’nin altındaysa bulgu kaygı vericidir. [[K7 s. 1132]] Bu izlem vazospazm tedavisini yönlendirebilir. [[K7 s. 1132]]'],
    ['Dirençli spazm','Tedaviye rağmen semptom','Kateterle tedavi','Dirençli olguda kateterden vazodilatör, anjiyoplasti veya ikisi birlikte uygulanabilir. [[K7 s. 1132]] Damar çapındaki radyolojik düzelmeye klinik iyileşme her zaman eşlik etmez. [[K7 s. 1132]]']
  ],
  girisim: [
    ['Koilleme','Endovasküler girişim','Antikoagülasyonu planla','Anevrizmaların büyük çoğunluğunda endovasküler yol seçilir ve sıklıkla genel anestezi kullanılır. [[K7 s. 1133]] Koillemede heparin ve radyolojik kontrast gerekir. [[K7 s. 1133]] Hedef aktive pıhtılaşma zamanını ve protaminle geri döndürme gereğini girişim ekibiyle netleştirin. [[K7 s. 1133]]'],
    ['Dura kapalı','Anevrizma çevresinde basınç','Tamponadı koru','Açık kraniyotomide dura açılmadan İKB’nin hızla azalması, anevrizmayı destekleyen basıncı kaldırarak yeniden kanamaya yol açabilir. [[K7 s. 1133]]'],
    ['Dura açık','Cerrahi görüş alanı','Retraksiyonu azalt','Dura açıldıktan sonra mannitol sıklıkla cerrahi alanı rahatlatmak ve beyni daha az ekarte etmek için verilir. [[K7 s. 1133]]']
  ],
  avm: [
    ['Embolizasyon','Besleyici damarlar','Damarı kapat','Hibrit ameliyathanede veya nörogirişim ünitesinde çoğu kez önce besleyici damarların endovasküler kapatılması denenir. [[K7 s. 1134]] Koil, doku yapıştırıcısı veya balon kullanılan girişim kesin tedavi sağlayabilir ya da eksizyonu kolaylaştırabilir. [[K7 s. 1134]]'],
    ['Rezeksiyon','Geniş kan kaybı olasılığı','Geniş venöz erişim','Rezeksiyon sırasında kan kaybı fazla olabilir ve birden çok geniş lümenli venöz kanül gerekir. [[K7 s. 1134]] Cerrahi erişimi kolaylaştırmak için hiperventilasyon ve mannitol kullanılabilir. [[K7 s. 1134]]'],
    ['Uyanma','Rezeksiyon sonrası hipertansiyon','Serebral akımı gözet','Uyanma hipertansiyonu genellikle serebral kan akımını artırmayan ilaçlarla, örneğin β-blokerle kontrol edilir. [[K7 s. 1135]]']
  ],
  inme: [
    ['tPA verildi','Damar henüz kapalı','Basınç <180 mmHg','Doku plazminojen aktivatörü (tPA) verilmişse kitap, endovasküler tedavi sırasında arter basıncının 180 mmHg altında tutulmasını hedefler. [[K7 s. 1135]]'],
    ['tPA verilmedi','Damar henüz kapalı','Perfüzyonu sürdür','Pıhtının çıkarılması ve stentleme beklenirken serebral perfüzyonu korumak için göreli hipertansiyon tercih edilebilir. [[K7 s. 1135]]'],
    ['Damar açıldı','Rekanalizasyon sonrası','Çoğunlukla ≤140/90 mmHg','Tıkalı damar açılınca yazarlar basıncın sıkı kontrolünü ve çoğu hastada 140/90 mmHg veya altında tutulmasını önerir. [[K7 s. 1135]]']
  ]
};
const KL08B_GKS = [
  ['Göz açma',['Yok','Ağrıyla','Sesle','Kendiliğinden']],
  ['En iyi sözel yanıt',['Yok','Anlaşılmaz ses','Uygunsuz sözcük','Konfüze konuşma','Oryante']],
  ['En iyi motor yanıt',['Yok','Ağrıya ekstansiyon','Ağrıya dekortike fleksiyon','Ağrıdan çekme','Ağrıyı lokalize etme','Komuta uyma']]
];
const KL08B_OLCEK = {
  'Hunt–Hess': [
    ['I','Belirti yoktur ya da çok hafif baş ağrısı ve hafif ense sertliği vardır. [[K7 s. 1130]]'],
    ['II','Orta veya şiddetli baş ağrısı ve ense sertliği vardır, kraniyal sinir felci dışında nörolojik defisit yoktur. [[K7 s. 1130]]'],
    ['III','Uyuklama, konfüzyon veya hafif fokal defisit görülür. [[K7 s. 1130]]'],
    ['IV','Stupor ve orta ya da ağır hemiparezi vardır, erken deserebre rijidite ve vejetatif bozukluklar eşlik edebilir. [[K7 s. 1130]]'],
    ['V','Derin koma, deserebre rijidite ve ölümün yakın olduğunu düşündüren görünüm vardır. [[K7 s. 1130]]']
  ],
  WFNS: [
    ['I','GKS 15’tir ve motor defisit yoktur. [[K7 s. 1131]]'],
    ['II','GKS 13–14’tür ve motor defisit yoktur. [[K7 s. 1131]]'],
    ['III','GKS 13–14’tür ve motor defisit vardır. [[K7 s. 1131]]'],
    ['IV','GKS 7–12’dir, motor defisit bulunabilir veya bulunmayabilir. [[K7 s. 1131]]'],
    ['V','GKS 3–6’dır, motor defisit bulunabilir veya bulunmayabilir. [[K7 s. 1131]]']
  ],
  Fisher: [
    ['1','BT’de subaraknoid kan görülmez. [[K7 s. 1131]]'],
    ['2','Kan yaygındır veya dikey kan tabakasının kalınlığı ≤1 mm’dir. [[K7 s. 1131]]'],
    ['3','Lokal pıhtı, kalınlığı >1 mm olan dikey kan tabakası veya her ikisi görülür. [[K7 s. 1131]]'],
    ['4','İntraserebral veya intraventriküler pıhtı vardır, subaraknoid kanama yaygındır ya da görülmez. [[K7 s. 1131]]']
  ]
};
const KL08B_RESIM = {
  willis: {
    giris:'Beyin tabanına alttan bakıyorsunuz. Ön loblar üstte, beyincik altta. Keseden başlayarak arterleri ve üçüncü siniri bulun. [[K7 s. 1129]]',
    noktalar:[
      {x:557,y:353,ad:'Sakküler anevrizma kesesi',metin:'Sakküler anevrizma rüptürü subaraknoid kanamanın en sık nedenidir. [[K7 s. 1129]]'},
      {x:502,y:381,ad:'Ön iletişim arteri',metin:'Kese bu kısa damarın ön serebral arterle birleştiği yerde görülüyor. [[K7 s. 1129]]'},
      {x:428,y:431,ad:'İç karotis arteri',metin:'Dairesel açıklık damarın kesitidir. [[K7 s. 1129]]'},
      {x:326,y:415,ad:'Orta serebral arter',metin:'İç karotisten dışa doğru uzanan kalın dalı izleyin. [[K7 s. 1129]]'},
      {x:394,y:533,ad:'Arka iletişim arteri',metin:'İç karotis ile arka serebral arter arasındaki bağlantıyı izleyin. [[K7 s. 1129]]'},
      {x:587,y:603,ad:'Okülomotor sinir',metin:'Beyin tabanında Willis poligonunun hemen yanından geçen üçüncü kraniyal sinir. Kitap bu sinirden söz etmez; yalnız konum işaretidir. [[K7 s. 1129]]'},
      {x:506,y:621,ad:'Baziler arter tepesi',metin:'Baziler arter burada iki arka serebral artere ayrılır. [[K7 s. 1129]]'},
      {x:687,y:603,ad:'Arka serebral arter',metin:'Baziler arter tepesinden dışa uzanan üst dalı izleyin. [[K7 s. 1129]]'}
    ]
  },
  trombektomi: {
    giris:'Orta serebral arterin boyuna kesitinde pıhtıyı kavrayan ağı bulun. [[K7 s. 1135]]',
    noktalar:[
      {x:552,y:187,ad:'Trombüs',metin:'Proksimal büyük arter tıkanıklığı; hedef en erken revaskülarizasyondur. [[K7 s. 1135]]'},
      {x:326,y:165,ad:'Pıhtı yakalayıcı stent',metin:'Kitap pıhtı alma ve stent yerleştirmeyi anar; ağın ayrıntısı şematiktir. [[K7 s. 1135]]'},
      {x:126,y:180,ad:'Mikrokateter',metin:'Endovasküler girişimde araç damara kateterle ulaşır; çizim şematiktir. [[K7 s. 1135]]'},
      {x:918,y:74,ad:'Çatallanma sonrası dallar',metin:'Tıkanıklığın ötesindeki dallar; amaç damarı en erken açmaktır. [[K7 s. 1135]]'}
    ]
  },
  servikal: {
    giris:'Radyografi servikal yaralanmayı dışlayana kadar baş hava yolu girişimleri boyunca nötr pozisyonda tutulur. [[K7 s. 1126]]',
    noktalar:[
      {x:308,y:365,ad:'Elle stabilizasyon',metin:'Yardımcı, hava yolu manipülasyonu sırasında başın nötr konumunu aynı eksende elle stabilizasyonla korur. [[K7 s. 1126]]'},
      {x:512,y:607,ad:'Nötr baş–boyun ekseni',metin:'Servikal yaralanma dışlanmamış hastada videolaringoskopi ve aynı eksende stabilizasyon genellikle bu pozisyonda entübasyona olanak verir. [[K7 s. 1126]]'}
    ]
  },
  anevrizma: {
    giris:'Sakküler keseyi ve kesenin yerleştiği arter çatallanmasını bulun. [[K7 s. 1129]]',
    noktalar:[
      {x:500,y:176,ad:'Sakküler kese',metin:'Bu tip anevrizmanın rüptürü, subaraknoid kanamanın en sık nedenidir. [[K7 s. 1129]]'},
      {x:502,y:455,ad:'Arter çatallanması',metin:'Anevrizmalar sıklıkla beyin tabanındaki arterlerin dallanma noktasında, çoğunlukla Willis poligonunun ön bölümünde yer alır. [[K7 s. 1129]]'}
    ]
  }
};
const kl08bResimMetni = ad => '<p>'+KL08B_RESIM[ad].giris+'</p>'+KL08B_RESIM[ad].noktalar.map(n => '<p><b>'+n.ad+'</b> · '+n.metin+'</p>').join('');
const kl08bSekil = (ad, baslik, yedek = '', ayak = '') => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl08b_${ad}">${yedek || (KL08B_DALLAR[ad] || []).map(([dal,,,metin]) => '<p><b>'+dal+'</b> · '+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${ayak ? '<p class="viz-foot">'+ayak+'</p>' : ''}</div>`;
const KL08B_NAV = [
  ['travma','Hasarın ağırlığı'],['havayolu','Acil değerlendirme'],['ameliyat','Travmada anestezi'],
  ['anevrizma','Anevrizma'],['sak','Kanamayı derecelendirme'],['iskemi','Gecikmiş iskemi'],
  ['girisim','Koil ve klip'],['avm','AVM'],['inme','Akut inme'],['p1','Part I'],['p2','Part II'],['ozet','Özet']
];
SAYFALAR['dersler/klinik/08b'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 8 · Ders 08b', baslik:'Kafa travması, intrakraniyal anevrizma, AVM ve akut iskemik inme',
  lede:'Kafa travmasında hangi bulgu görüntülemeden önce müdahale gerektirir? Kanayan bir anevrizmada ya da tıkalı bir serebral arterde basınç hedefini ne belirler?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL08B_NAV.map(([id,ad]) => '<button type="button" data-scroll="kl08b-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl08b-travma"><h2>İlk hasar ve önlenebilir ikinci hasar</h2>
<p class="intro">Kafa travmasında sonlanımı, darbe anındaki nöron hasarı kadar sonradan gelişen hipoksemi, hiperkapni, hipotansiyon ve intrakraniyal basınç artışı belirler. [[K7 s. 1123]]</p>
${kl08bSekil('gks','Glasgow Koma Skalası · yanıtları seçin, toplamı eşiklerle karşılaştırın',KL08B_GKS.map(([ad,yanit])=>'<p><b>'+ad+'</b> · '+yanit.map((v,i)=>v+' ('+(i+1)+')').join(', ')+'. [[K7 s. 1124]]</p>').join(''),'Basamaklar [[K7 s. 1124]] · ≤8 ve %35 [[K7 s. 1123]] · kalıcı <8 [[K7 s. 1126]]')}
<p>Kafa yaralanması travmaya bağlı ölümlerin %50’ye varan bölümünde rol oynar. [[K7 s. 1122]] Hastaların çoğu gençtir ve %10–40’ında karın, göğüs, uzun kemik veya omurga yaralanması eşlik eder. [[K7 s. 1122–1123]] Hastalar intoksike gelebilir, yoğun bakımda sepsis ve akut solunum sıkıntısı sendromu (ARDS) tabloya eklenebilir. [[K7 s. 1123]]</p>
<p>Glasgow Koma Skalası (GKS) genel olarak yaralanmanın ağırlığı ve sonlanımla ilişkilidir. [[K7 s. 1123]] Kabulde GKS ≤8 olduğunda mortalite yaklaşık %35’tir. [[K7 s. 1123]] Görüntülemede orta hattın 5 mm’den fazla kayması ve ventrikül basısı da belirgin biçimde kötü prognozla ilişkilidir. [[K7 s. 1123]]</p>
<p><b>Skoru yorumlarken zamanı belirtin.</b> Kabuldeki skor yaralanmanın ağırlığı hakkında bilgi verir. [[K7 s. 1123]] Hava yolu kararında ise düşük skorun sürüp sürmediği, ventilasyon ve öğürme refleksi değerlendirilir. [[K7 s. 1126]] GKS tam 8 olduğunda hasta kabulde kötü prognozla ilişkili gruptadır. [[K7 s. 1123]] Bu hastada hipoventilasyon veya öğürme refleksinin kaybı varsa entübasyon için skorun daha da düşmesi beklenmez. [[K7 s. 1126]]</p>
<h3>Yaralanma biçimi hangi lezyonu düşündürür?</h3>
<ul><li><b>Kırık.</b> Kafatası kırığı, intrakraniyal lezyon olasılığını belirgin artırır. [[K7 s. 1124]] Lineer kırığa sıklıkla epidural veya subdural hematom, çökme kırığına alttaki beyinde kontüzyon eşlik eder. [[K7 s. 1124]] Kafa tabanı kırığında beyin omurilik sıvısı (BOS) rinoresi, pnömosefali, kraniyal sinir felci veya karotis–kavernöz sinüs fistülü görülebilir. [[K7 s. 1124]]</li>
<li><b>Kontüzyon.</b> Hasar beyin yüzeyinde kalabilir veya hemisferlerin derin yapılarında ya da beyin sapında kanama yapabilir. [[K7 s. 1124]] Ani yavaşlama frontal darbe (coup) ve oksipital karşı darbe (contrecoup) lezyonlarını birlikte oluşturabilir. [[K7 s. 1124]]</li>
<li><b>Kanama ve damar hasarı.</b> Epidural, subdural veya intraserebral hematomun oluşması ve büyümesi ikincil hasara katkıda bulunur. [[K7 s. 1123]] Epidural ve subdural hematom tek başına görülebilir, kontüzyon subdural hematoma daha sık eşlik eder. [[K7 s. 1124–1125]] Penetran yaralanma, travmatik damar tıkanması ve diseksiyon da olasıdır. [[K7 s. 1124]]</li></ul>
<p>Çökme kırığının onarımı, epidural, subdural ve seçilmiş intraserebral hematomların boşaltılması ya da penetran yaranın debridmanı için genellikle cerrahi seçilir. [[K7 s. 1125]] Dekompresif kraniektomi şişen beyne yer açar, ödem gerileyince kafatası yeniden yapılandırılır. [[K7 s. 1125]]</p></section>

<section class="wrap blk ders-sec" id="kl08b-havayolu"><h2>Acil serviste hava yolu, boyun ve dolaşım</h2>
<p class="intro">Nörolojik ve cerrahi değerlendirme sürerken hava yolu açılır, oksijenlenme ve ventilasyon sağlanır, servikal omurga korunur ve hipotansiyon düzeltilir. [[K7 s. 1125]]</p>
${kl08bSekil('servikal','Hava yolu girişiminde nötr baş pozisyonu',kl08bResimMetni('servikal'))}
<p>Obstrüksiyon ve hipoventilasyon sıktır, ağır kafa travmalı hastaların %70’e varan bölümünde hipoksemi görülür. [[K7 s. 1125]] Akciğer kontüzyonu, yağ embolileri ve nörojenik akciğer ödemi hipoksemiyi ağırlaştırabilir. [[K7 s. 1125]] Nörojenik ödem, yoğun sempatik aktivitenin oluşturduğu belirgin sistemik ve pulmoner hipertansiyona bağlanır. [[K7 s. 1125]]</p>
${kl08bSekil('havayolu','Hava yolu karar akışı: endikasyon, hazırlık, entübasyon, kurtarma','','Karar noktaları, doz ve kurtarma seçenekleri [[K7 s. 1125–1126]]')}
<ol><li><b>Hava yolunu değerlendirirken oksijen verin.</b> Her hastaya ek oksijen verilir, ilaç veya alkol etkisi akılda tutulur. [[K7 s. 1125]] Servikal yaralanma sıklığı %10’a ulaşabildiğinden radyolojik olarak dışlanana kadar mevcut kabul edilir. [[K7 s. 1125–1126]] Hipoventilasyon, öğürme refleksinin kaybı veya GKS’nin kalıcı olarak 8’in altında olması entübasyon gerektirir, diğer hastalar kötüleşme açısından yakından izlenir. [[K7 s. 1126]]</li>
<li><b>İndüksiyon.</b> Tüm hastalar tok kabul edilir ve ventilasyon ile entübasyon sırasında aspirasyon önlemleri alınır, Sellick manevrasının koruyuculuğu tartışmalıdır. [[K7 s. 1126]] Preoksijenasyondan sonra propofol (1,5–3,0 mg/kg) ve hızlı etkili nöromüsküler bloker, entübasyonun İKB üzerindeki etkisini azaltır. [[K7 s. 1126]] Rokuronyum sık kullanılır. [[K7 s. 1126]] Süksinilkolin kapalı kafa travmasında İKB’yi hafif ve geçici yükseltebilir, ancak hava yolunu gecikmeden güvenceye almak önceliklidir. [[K7 s. 1126]]</li>
<li><b>Girişim ve kurtarma.</b> Sert boyunluk entübasyonu güçleştirir, elle aynı eksende stabilizasyon ve videolaringoskopi genellikle başın nötr tutulmasına olanak verir. [[K7 s. 1126]] Entübasyon bujisi hazır bulundurulur. [[K7 s. 1126]] Videolaringoskopi güçse fiberoptik teknik veya entübasyona uygun laringeal maske denenebilir, girişimler başarısızsa cerrahi hava yolu sağlanır. [[K7 s. 1126]]</li>
<li><b>Kafa tabanı kırığı.</b> BOS rinoresi veya otoresi, hemotimpanum, göz çevresinde ekimoz (rakun gözü) ya da kulak arkasında ekimoz (Battle bulgusu) kırığı düşündürür. [[K7 s. 1126]] Tüp kırık hattından beyne girebileceği için kör nazal entübasyondan ve kör nazogastrik sonda geçişinden kaçınılır. [[K7 s. 1126]]</li></ol>
<h3>Hipotansiyon varsa BT bekler</h3>
<p>Hipotansiyon hemen her zaman eşlik eden, sıklıkla karın içi bir yaralanmaya bağlıdır. [[K7 s. 1126]] Çocuklarda saçlı deri kesisi hipovolemi yapacak kadar kanayabilir, omurilik yaralanmasında spinal şoka bağlı sempatik tonus kaybı basıncı düşürebilir. [[K7 s. 1126–1127]] Sistolik basıncın 80 mmHg altında olması kötü sonlanımı öngördüğünden kanama kontrolü ve hipotansiyonun düzeltilmesi görüntüleme ve kesin nöroşirürjik tedaviden önce gelir. [[K7 s. 1127]]</p>
<p>Glikoz içeren ve hipotonik sıvılardan kaçınılır, gereğine göre kristalloid ve kan ürünleri verilir. [[K7 s. 1127]] Çoklu travmada masif kayıp varsa eritrosit süspansiyonu, taze donmuş plazma ve trombosit akışını sürdürecek masif transfüzyon protokolü başlatılır. [[K7 s. 1127]] Arter basıncı, santral venöz basınç ve İKB’nin invaziv izlemi değerlidir ancak tanıyı ve tedaviyi geciktirmemelidir. [[K7 s. 1127]]</p>
<p>Aritmi ve EKG’de T veya U dalgası, ST segmenti ve QT aralığı değişiklikleri sıktır, bunlar kalp hasarı olmaksızın otonom işlev değişikliğini yansıtabilir. [[K7 s. 1127]] Cerrahi veya tıbbi tedavi kararı klinik bulgular ve görüntülemeye dayanır. [[K7 s. 1127]] Hasta önce stabilize edilir ve kritik hastanın izlemi görüntüleme sırasında da sürdürülür. [[K7 s. 1127]]</p>
<p>Huzursuz ya da iş birliği kurulamayan hastada görüntüleme için genel anestezi gerekebilir. [[K7 s. 1127]] Hava yolunu güvenceye almadan sedasyon uygulamak aspirasyona, hiperkapni veya hipoksemi yoluyla da İKB’nin daha fazla yükselmesine neden olabilir. [[K7 s. 1127]]</p></section>

<section class="wrap blk ders-sec" id="kl08b-ameliyat"><h2>Travma ameliyatında perfüzyonu korumak</h2>
<p class="intro">Anestezi sırasında amaç serebral perfüzyonu koruyarak İKB artışını sınırlamaktır, hızla kötüleşen hastada invaziv monitör kurulması cerrahi dekompresyonu geciktirmemelidir. [[K7 s. 1127]]</p>
${kl08bSekil('basinc','Monitör izinden serebral perfüzyon basıncına','','Dalga biçimleri ve basınç değerleri şematiktir; SPB = OAB − İKB, hedef 70–110 mmHg [[K7 s. 1128]]')}
<p>Büyük kontüzyon, kitle lezyonu, intraserebral kanama veya görüntülemede ödem varsa İKB izlemi genellikle endikedir. [[K7 s. 1125]] İntrakraniyal hipertansiyon bulguları olan hastada nöroşirürji dışı bir işlem yapılacaksa da izlem düşünülür. [[K7 s. 1125]] İKB’nin sürekli 60 mmHg üzerinde kalması ağır sakatlık veya ölümle ilişkilidir. [[K7 s. 1125]]</p>
<p>Herniasyon tehdidi acil nöroşirürjik müdahale gerektirir. [[K7 s. 1125]] Randomize çalışmalar erken dönemde yüksek doz glukokortikoidin etkili olduğunu gösterememiş, hipotermi de sağkalımı iyileştirmemiştir. [[K7 s. 1125]] Kitleye yaklaşım için <a href="#/dersler/klinik/08a">intrakraniyal hipertansiyon dersine</a>, perfüzyonun fizyolojisi için <a href="#/dersler/fizyoloji/48">serebral kan akımı dersine</a> bakın.</p>
<ul><li><b>Basınç ve ventilasyon.</b> Kitap kafa travması ameliyatında serebral perfüzyon basıncı için 70–110 mmHg aralığını verir. [[K7 s. 1128]] Hipertansiyonda indüksiyon ajanı eklenebilir, hiperkapni yoksa inhalasyon ajanı artırılabilir veya antihipertansif verilebilir. [[K7 s. 1128]] Taşikardi eşliğinde esmolol genellikle etkilidir, vazodilatörlerden dura açılana kadar kaçınılır. [[K7 s. 1128]] Oksijen sunumunu aşırı düşürmemek için yaklaşan herniasyon bulgusu dışında PaCO₂’yi 35 mmHg’nin altına indiren hiperventilasyondan kaçınılır. [[K7 s. 1128]]</li>
<li><b>Koagülasyon ve akciğer.</b> Ağır beyin hasarında yüksek miktarda beyin tromboplastini salınır, bazen yaygın damar içi pıhtılaşma veya ARDS görülür. [[K7 s. 1128]] Aspirasyon ve nörojenik ödem de akciğer işlevini bozabilir. [[K7 s. 1128]] Pozitif ekspirasyon sonu basıncı (PEEP) uygulanırken İKB izlemi, serebral perfüzyon basıncının yeterliliğini değerlendirmeye yardım eder. [[K7 s. 1128]]</li>
<li><b>Poliüri ve sindirim sistemi.</b> Özellikle hipofiz yaralanmasından sonra uygunsuz derecede seyreltik ve bol idrar, diabetes insipidusu düşündürür. [[K7 s. 1128]] Poliürinin diğer olası nedenleri dışlanır, tanı idrar ve serum osmolalitesiyle doğrulanır. [[K7 s. 1128]] Profilaksi almayan hastalarda stres ülserinden gastrointestinal kanama sıktır. [[K7 s. 1128]]</li>
</ul>
${kl08bSekil('derlenme','Ameliyat bittiğinde trakeal tüp çıkarılabilir mi?','','Karar etkenleri [[K7 s. 1128]]')}
</section>

<section class="wrap blk ders-sec" id="kl08b-anevrizma"><h2>Sakküler anevrizma nasıl fark edilir?</h2>
<p class="intro">Serebral anevrizmalar tipik olarak beyin tabanındaki arterlerin çatallanma yerlerinde oluşur, çoğu Willis poligonunun ön bölümündedir. [[K7 s. 1129]]</p>
${kl08bSekil('anevrizma','Willis poligonunda sakküler anevrizma yerleri',kl08bResimMetni('anevrizma'),'Alttan görünüş, şematik. ACA/MCA/PCA: ön/orta/arka serebral arter · ACoA/PCoA: ön/arka iletişim arteri · ICA: iç karotis · SCA: süperior serebellar arter · III: okülomotor sinir [[K7 s. 1129]]')}
${kl08bSekil('anevrizma_res','Beyin tabanında anevrizma ve komşu yapılar',kl08bResimMetni('willis'),'Şematik çizim, ölçekli değildir.')}
<p>Sakküler anevrizma ve arteriyovenöz malformasyon (AVM) travma dışı intrakraniyal kanamanın sık nedenleridir. [[K7 s. 1129]] Kanamayı önlemek için elektif, kanama sonrası komplikasyonları önlemek için acil cerrahi veya girişimsel nöroradyolojik tedavi seçilebilir. [[K7 s. 1129]] Hipertansiyon, orak hücre hastalığı veya vaskülite bağlı kanamalar ise genellikle tıbbi tedavi edilir. [[K7 s. 1129]]</p>
<ul><li><b>Sıklık.</b> Bazı tahminler sakküler anevrizma sıklığını %5 olarak verir, yalnızca küçük bir bölümünde komplikasyon gelişir. [[K7 s. 1129]] Hastaların yaklaşık %10–30’unda birden fazla anevrizma vardır. [[K7 s. 1129]]</li>
<li><b>Rüptürün bedeli.</b> Sakküler anevrizma rüptürü subaraknoid kanamanın (SAK) en sık nedenidir ve akut mortalitesi yaklaşık %10’dur. [[K7 s. 1129]] İlk kanamayı atlatanların yaklaşık %25’i sonraki üç ayda gecikmiş komplikasyonlardan ölür, sağ kalanların %50’ye varan bölümünde nörolojik defisit kalır. [[K7 s. 1129]] Amaç rüptürü önlemektir ancak çoğu hasta rüptürden sonra başvurur. [[K7 s. 1129]]</li>
<li><b>Rüptürden önce.</b> Büyüyen anevrizmada en sık yakınma baş ağrısı, en sık muayene bulgusu üçüncü kraniyal sinir felcidir. [[K7 s. 1129]] Beyin sapı işlev bozukluğu, görme alanı kaybı, trigeminal tutulum, kavernöz sinüs sendromu, nöbet ve hipotalamus–hipofiz işlev bozukluğu da görülebilir. [[K7 s. 1129]]</li>
<li><b>Tanıdan girişime.</b> En sık kullanılan yöntemler manyetik rezonans görüntüleme, anjiyografi ve helikal BT anjiyografidir. [[K7 s. 1129]] Koilleme veya klipleme için hasta ameliyathaneye, daha sıklıkla hibrit salona alınır. [[K7 s. 1129]] Rüptür öncesinde tanınan hastaların çoğu 40–60 yaşında ve bunun dışında sağlıklıdır. [[K7 s. 1129]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08b-sak"><h2>Rüptür sonrası kanamayı derecelendirme</h2>
<p class="intro">Tipik başlangıç ani ve şiddetli baş ağrısıdır, sıklıkla bulantı ve kusma eşlik ederken fokal nörolojik defisit görülmez. [[K7 s. 1130]]</p>
<div class="tbl-wrap"><table class="tbl kl08b-tablo"><thead><tr><th>Derece</th><th>Hunt–Hess (klinik)</th><th>WFNS (GKS, motor defisit)</th><th>Fisher (BT)</th></tr></thead><tbody>${KL08B_OLCEK['Hunt–Hess'].map(([d,m],i)=>'<tr><th>'+d+'</th><td>'+m+'</td><td>'+KL08B_OLCEK.WFNS[i][1]+'</td><td>'+(KL08B_OLCEK.Fisher[i] ? '<b>'+KL08B_OLCEK.Fisher[i][0]+'</b> · '+KL08B_OLCEK.Fisher[i][1] : '—')+'</td></tr>').join('')}</tbody></table></div>
${kl08bSekil('olcek','WFNS haritası ve Fisher BT görünümü','<p>Derece tanımları yukarıdaki tablodadır. [[K7 s. 1130–1131]]</p>','BT kesiti ve kalınlık ölçeği şematiktir; dereceler [[K7 s. 1130–1131]]')}
<p>İKB’nin aniden yükselmesiyle serebral perfüzyon basıncı hızla düşebilir ve geçici bilinç kaybı gelişebilir. [[K7 s. 1130]] İlk yükselişten sonra İKB hızla gerilemezse hasta genellikle kaybedilir. [[K7 s. 1130]] Büyük pıhtı fokal bulgulara yol açabilir, küçük kanama yalnızca hafif baş ağrısı, kusma ve ense sertliğiyle kendini gösterebilir. [[K7 s. 1130]]</p>
<p>Hunt–Hess ve Dünya Nöroşirürji Dernekleri Federasyonu (WFNS) ölçekleri kanamanın klinik ağırlığını derecelendirir. [[K7 s. 1130]] WFNS tablosunun motor defisit ölçütü kraniyal nöropatileri dışlar, disfaziyi içerir. [[K7 s. 1131]] Fisher derecesi BT’de kan yükünü kullanır ve kitapta vazospazm olasılığı ile sonlanım için en iyi gösterge olarak tanımlanır. [[K7 s. 1130]]</p>
<h3>Muayeneden dereceye</h3>
<ul><li><b>Hunt–Hess.</b> Baş ağrısı ve ense sertliği bulunan hastada kraniyal sinir felci tek başına derece II’yi dışlamaz. [[K7 s. 1130]] Uyuklama, konfüzyon veya hafif fokal defisit saptanması derece III’ü düşündürür. [[K7 s. 1130]]</li>
<li><b>WFNS.</b> GKS 14 olduğunda yalnız toplam puanı bildirmek yetmez, eşlik eden motor defisit dereceyi II’den III’e değiştirir. [[K7 s. 1131]] GKS 7–12 aralığına indiğinde ise motor defisitin varlığı da yokluğu da derece IV ile uyumludur. [[K7 s. 1131]]</li>
<li><b>Fisher.</b> Dikey kan tabakası tam 1 mm ise derece 2’dir, 1 mm’yi aşıyorsa derece 3 ölçütünü karşılar. [[K7 s. 1131]] Lokal pıhtı da derece 3 için yeterlidir. [[K7 s. 1131]] Ventrikülde veya beyin parankiminde pıhtı varken yaygın subaraknoid kan görülmesi ya da hiç subaraknoid kan görülmemesi derece 4 ile uyumludur. [[K7 s. 1131]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08b-iskemi"><h2>SAK sonrası gecikmiş serebral iskemi</h2>
<p class="intro">Gecikmiş serebral iskemi hastaların %30’unda, genellikle kanamadan 4–14 gün sonra ortaya çıkar ve önemli bir ölüm ve morbidite nedenidir. [[K7 s. 1131]]</p>
${kl08bSekil('iskemi','Vazospazm: damar daralması, Doppler hızı ve doku oksijeni','','Hız, oran ve doku PO₂ daralmaya göre temsilîdir (ICA hızı 50 cm/sn varsayıldı); eşikler kitaptandır: 200 cm/sn, 3, 20 mmHg [[K7 s. 1132]]')}
<p>Yeniden rüptür ve hidrosefali de gecikmiş komplikasyonlardır. [[K7 s. 1131]] Arter spazmının dağılımı infarkt alanlarıyla sıklıkla örtüşmediğinden başka mekanizmalar da düşünülür. [[K7 s. 1131]] Klinik bulgular, iskemi ve infarktın ağırlığı ile etkilenen damarların dağılımına bağlıdır. [[K7 s. 1132]]</p>
<ul><li><b>Kortikal yayılan depolarizasyon.</b> Gri maddede ilerleyen nöronal depolarizasyon dalgasını inhibisyon izler. [[K7 s. 1131–1132]] Dalga serebral akımı artırabilir veya azaltabilir, yaralı beyinde ardından gelen yetersiz perfüzyon iskemiye neden olabilir. [[K7 s. 1132]] Ketamin gibi NMDA reseptör antagonistleri bu dalgaları modüle edebilir. [[K7 s. 1132]]</li>
<li><b>Mikrotromboz.</b> SAK’ın trombosit aktivasyonuna ve iskemiye yol açabilen mikrotrombüslerin oluşumuna katkıda bulunduğu düşünülür. [[K7 s. 1132]]</li>
<li><b>Semptomatik vazospazm.</b> Kalsiyum kanal antagonisti nimodipin, SAK sonrası gecikmiş iskeminin etkilerini azaltmak için kullanılır. [[K7 s. 1132]] Yanıt yetersizse geleneksel üç H yaklaşımı hacim genişletme, hemodilüsyon ve indüklenmiş hipertansiyonu birleştirir. [[K7 s. 1132]] Kitabın aktardığı derlemeler hipervolemiyi sorgular, övoleminin korunmasını önerir ve en yararlı bileşenin hipertansiyon olabileceğini belirtir. [[K7 s. 1132]] Akımı artırmak için milrinon önerilmiş olsa da standart tedavi değildir. [[K7 s. 1132]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08b-girisim"><h2>Anevrizma girişiminde yeniden kanama ve iskemi</h2>
<p class="intro">Koillemede de açık cerrahide de anestezinin amacı rüptürü veya yeniden kanamayı önlemek ve iskemi ya da vazospazmı kolaylaştıran koşullardan kaçınmaktır. [[K7 s. 1133]]</p>
${kl08bSekil('girisim','Anevrizma kesesinde basınç farkı: koil, dura kapalı, dura açık','','Basınç değerleri şematiktir; fark = OAB − İKB [[K7 s. 1133–1134]]')}
<ul><li><b>Başlangıç muayenesi.</b> Nörolojik bulgular kaydedilir, hipertansiyon, böbrek hastalığı, kalp hastalığı ve iskemik serebrovasküler hastalık araştırılır. [[K7 s. 1132]] SAK sonrası sık görülen EKG değişiklikleri altta yatan kalp hastalığını tek başına göstermez. [[K7 s. 1132]] Troponin artışı miyokart hasarıyla ilişkilidir ve kötü sonlanımın habercisi olabilir, strese bağlı kardiyomiyopati de görülebilir. [[K7 s. 1132–1133]]</li>
<li><b>Premedikasyon.</b> Rüptür sonrası bilinci açık ve İKB’si normal hastaların çoğunda yeniden kanamayı önlemek için verilen sedasyon indüksiyona kadar sürdürülür. [[K7 s. 1133]] İKB yüksekliği devam ediyorsa hiperkapniden kaçınmak için premedikasyon sınırlanır veya verilmez. [[K7 s. 1133]]</li>
<li><b>Kan ve dolaşım.</b> Rüptür veya yeniden kanama ölümcül kan kaybına yol açabileceğinden ameliyat başlamadan kan hemen kullanılabilir durumda olmalıdır. [[K7 s. 1133]] İntraarteriyel basınç izlemi yararlıdır, entübasyon ve cerrahi uyarı sırasında ani basınç artışları önlenir. [[K7 s. 1133]] Ölçülü hacim yüklemesi, basıncı aşırı düşürmeden yeterli anestezi derinliği sağlamaya yardım eder. [[K7 s. 1133]] Kalsiyum kanal blokeri, anjiyotensin reseptör blokeri veya ACE inhibitörü alanlarda sistemik vazodilatasyon ve direnç azalması hipotansiyona yatkınlık yaratır. [[K7 s. 1133]] Nöroradyoloji salonunda da ekip açık cerrahideki gibi basıncı izlemeye ve değiştirmeye hazır olmalıdır. [[K7 s. 1133]]</li></ul>
<p>Kontrollü hipotansiyon, ortalama arter basıncını ve anevrizma duvarındaki transmural gerilimi azaltarak kliplemeyi kolaylaştırmak için kullanılmıştır. [[K7 s. 1133–1134]] Rüptür veya yeniden kanama olasılığı azalabilir, kanama olduğunda kan kaybı sınırlanıp cerrahi görüş iyileşebilir. [[K7 s. 1134]] Başın hafif yükseltilmesi ve volatil anestezik birlikte kullanıldığında hipotansif ilaçların etkisi artar. [[K7 s. 1134]]</p>
<p>İstenmeyen rüptürde cerrah kanamayı kontrol edebilmek için geçici hipotansiyon isteyebilir. [[K7 s. 1134]] Klip uygulanırken olası iskemiyi belirlemek için nörofizyolojik izlem kullanılabilir, büyük baziler arter anevrizmalarında nadiren hipotermik dolaşım arrestine başvurulur. [[K7 s. 1134]] Nörolojik durum elveriyorsa çoğu hasta ameliyat sonunda ekstübe edilir, hızlı uyanma yoğun bakıma nakilden önce ameliyathanede nörolojik muayeneye olanak verir. [[K7 s. 1134]]</p></section>

<section class="wrap blk ders-sec" id="kl08b-avm"><h2>AVM’de besleyici damardan uyanmaya</h2>
<p class="intro">Arteriyovenöz malformasyon, arteriyovenöz fistüller oluşturan ve genellikle zamanla büyüyen gelişimsel bir bozukluktur. [[K7 s. 1134]]</p>
${kl08bSekil('avm','AVM: besleyici arter, nidus, drenaj veni ve tedavi aşamaları','','Şematik [[K7 s. 1134–1135]]')}
<p>AVM her yaşta belirti verebilir, kanama en sık 10–30 yaş arasında görülür ve subaraknoid kanamadan çok intraserebral kanama biçimindedir. [[K7 s. 1134]] Baş ağrısı ve nöbet de sık başvuru nedenleridir. [[K7 s. 1134]] Yüksek kan akımı ile düşük damar direnci nadiren yüksek debili kalp yetersizliğine yol açabilir. [[K7 s. 1134]]</p>
<p>Embolizasyon sırasında normal beyni besleyen arterlere istenmeyen embolizasyon, sistemik emboli veya pulmoner emboli gelişebilir. [[K7 s. 1134]] Rezeksiyondan sonra kalan normal beyindeki otoregülasyon değişikliği hiperemi ve şişmeye yol açabilir. [[K7 s. 1134–1135]]</p></section>

<section class="wrap blk ders-sec" id="kl08b-inme"><h2>Akut iskemik inmede damar açılmadan önce ve sonra</h2>
<p class="intro">Proksimal büyük serebral arter tıkanmasında randomize çalışmalar, acil endovasküler girişimin yalnız trombolize göre sonlanımı belirgin iyileştirdiğini göstermiştir. [[K7 s. 1135]]</p>
${kl08bSekil('inme','tPA ve rekanalizasyon basınç hedefini nasıl değiştirir?','','Zaman ekseni ve göreli hipertansiyon bölgesi şematiktir (kitap sayı vermez); basınç hedefleri [[K7 s. 1135]]')}
${kl08bSekil('inme_res','Orta serebral arterde mekanik trombektomi',kl08bResimMetni('trombektomi'),'Şematik çizim, ölçekli değildir.')}
<p>Tedavi seçenekleri endovasküler girişim, tPA ile tromboliz veya ikisinin birlikte uygulanmasıdır. [[K7 s. 1135]] “Zaman beyindir” ilkesiyle amaç olabilecek en erken revaskülarizasyondur, arter kateteri takılması gibi hazırlıklar endovasküler tedaviyi geciktirmemelidir. [[K7 s. 1135]] Tedavisiz ölüm ve sakatlık riski acildir, yazarlar bu hastaların ASA fiziksel durum 5E ölçütlerini karşıladığını belirtir. [[K7 s. 1135]]</p>
<p>İlk çalışmaların sonradan yapılan analizlerinde endovasküler embolektomi sırasında genel anestezi, sedasyon ve izleme kıyasla daha kötü sonuçlarla ilişkili bulunmuştur. [[K7 s. 1135]] Buna karşın birçok merkez genel anesteziyi tercih eder ve birçok hastada genel anestezi gerekir. [[K7 s. 1135]]</p></section>

<section class="wrap blk ders-sec" id="kl08b-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="kl08b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl08b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl08b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl08b-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="kl08b-vaka"><h3>Vaka açılışı</h3><p>Ani, şiddetli baş ağrısı ve kusma ile başvuran hastada belirgin fokal defisit saptanmıyor. [[K7 s. 1130]] Anevrizma rüptüründen kuşkulanıyorsunuz. Kanamanın ağırlığını nasıl bildirir ve koilleme için nasıl hazırlanırsınız?</p></div>
<details><summary>Cevap iskeleti</summary><ol>
<li>Bilinç düzeyini ve nörolojik muayeneyi kaydeder, klinik ağırlığı Hunt–Hess veya WFNS ile, BT’de kanın dağılımını Fisher ile bildiririm. [[K7 s. 1130–1132]]</li>
<li>Eşlik eden kardiyak, renal ve serebrovasküler hastalığı araştırır, troponin artışını olası miyokart hasarı açısından değerlendiririm. [[K7 s. 1132]] Sedasyonu İKB’ye göre planlarım. [[K7 s. 1133]]</li>
<li>Kanı hazır eder, arter basıncını izler, entübasyonda ani yükselmeyi ve anesteziyle aşırı düşüşü önlerim. [[K7 s. 1133]] Heparin, kontrast, hedef aktive pıhtılaşma zamanı ve olası protamin gereğini ekiple görüşürüm. [[K7 s. 1133]]</li>
<li>Uyanmada nörolojik durumu değerlendiririm. [[K7 s. 1134]] İzlemde yeniden kanama, hidrosefali ve gecikmiş iskemiyi gözetirim. [[K7 s. 1131]]</li></ol></details>
<p><b>Çizin/Anlatın.</b> Aynı GKS ile WFNS II ve III’e giden iki dalı çizin, ardından BT’de ince kan tabakası ile lokal pıhtının Fisher karşılığını açıklayın. [[K7 s. 1131]]</p>
<details><summary>Ek sorular</summary><ul><li>İKB yüksekse premedikasyon neden değişir?</li><li>Dura açılmadan hızlı İKB düşüşü yeniden kanamayı nasıl kolaylaştırır?</li><li>SAK sonrasında anjiyografik düzelmeye rağmen klinik tablonun sürmesini hangi mekanizmalar açıklayabilir?</li></ul></details></section>
<section class="wrap blk ders-sec" id="kl08b-ozet"><h2>Özet</h2><ul>
<li>Travmada oksijenlenme, servikal koruma ve dolaşımın düzeltilmesi nörolojik değerlendirmeyle eşzamanlı yürütülür. [[K7 s. 1125]]</li>
<li>SAK’ta klinik ağırlığı ve BT’de kan yükünü ayrı değerlendirin, gecikmiş iskemiye vazospazm dışındaki mekanizmalar da katkıda bulunabilir. [[K7 s. 1130–1132]]</li>
<li>AVM rezeksiyonunda kan kaybına, sonrasında hiperemi ve uyanma hipertansiyonuna hazırlıklı olun. [[K7 s. 1134–1135]]</li>
<li>İskemik inmede damar açılmasını geciktirmeyin, kan basıncı yaklaşımını tPA kullanımına ve rekanalizasyona göre belirleyin. [[K7 s. 1135]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="08b"></div>
<nav class="kl08b-gecis" aria-label="Ders geçişi"><a href="#/dersler/klinik/08a">← İntrakraniyal hipertansiyon, supratentoryal kitleler ve arka çukur cerrahisi</a><a href="#/dersler/klinik/08c">Sonraki: Omurga cerrahisi ve hipofiz tümörü rezeksiyonu →</a></nav></section>`
};
