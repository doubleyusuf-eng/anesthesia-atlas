VERI.sorular = VERI.sorular || {};
VERI.sorular['kl04f-1'] = {
  no: 1, kagit: 'Paper B · Klinik anestezi', kok: 'Aort lezyonlarını ayırt etme', kaynak: '[[K7 s. 886–888]]',
  onermeler: [
    {t:'DeBakey tip II diseksiyon sol subklavyen arterin distalinden başlar.', d:false, n:'Tip II çıkan aortu tutar ve brakiyosefalik arteri aşmaz. [[K7 s. 886]]'},
    {t:'Yalnız nitroprussid verilmesi aort basıncının yükselme hızını artırabilir.', d:true, n:'Sistolik basınç düşse bile dP/dt artabilir, bu nedenle beta blokaj önemlidir. [[K7 s. 886]]'},
    {t:'Psödoanevrizmada media dış duvarı sağlam tutar.', d:false, n:'İntima ve media yırtılmıştır, dış sınırı adventisya veya pıhtı oluşturur. [[K7 s. 887]]'},
    {t:'Künt aort yaralanması en sık sol subklavyen arterin hemen distalindedir.', d:true, n:'Görece sabit arkus ile hareketli inen aort arasındaki geçişte makaslama kuvveti en büyüktür. [[K7 s. 888]]'},
    {t:'Preduktal koarktasyonda alt vücut kanını çoğunlukla aorttan alır.', d:false, n:'Alt vücut başlıca pulmoner arterden beslenir ve siyanotik olabilir. [[K7 s. 888]]'}
  ]
};
VERI.sorular['kl04f-2'] = {
  no: 2, kagit: 'Paper B · Klinik anestezi', kok: 'Torasik aortta klemp ve perfüzyon', kaynak:'[[K7 s. 889–892]]',
  onermeler: [
    {t:'İnen torasik aort cerrahisinde sol subklavyen arterin klemplenme olasılığı sağ radyal izlemi destekler.', d:true, n:'Sağ radyal arter, olası sol subklavyen klempin etkilediği alanın dışında kalır. [[K7 s. 890]]'},
    {t:'Şantsız torasik klemplemede sol ventrikülün diyastol sonu hacmi azalır.', d:false, n:'Art yükteki ani artışla debi düşerken diyastol sonu basınç ve hacim yükselir. [[K7 s. 890]]'},
    {t:'Ön spinal arter sendromunda vibrasyon duyusu korunabilir.', d:true, n:'Klasik tabloda motor işlev ve iğne ucu duyusu kaybolurken vibrasyon ve pozisyon duyusu korunur. [[K7 s. 891]]'},
    {t:'Parsiyel kardiyopulmoner baypasta heparinizasyon kan kaybını artırabilir.', d:true, n:'Parsiyel baypas heparinizasyon gerektirir ve bu durum kanamayı artırır. [[K7 s. 891]]'},
    {t:'Omurilik perfüzyon basıncı ortalama arter basıncı ile BOS basıncının toplamıdır.', d:false, n:'Ortalama arter basıncından beyin omurilik sıvısı (BOS) basıncı çıkarılır. [[K7 s. 892]]'}
  ]
};
VERI.sorular['kl04f-3'] = {
  no: 3, kagit:'Paper B · Klinik anestezi', kok:'Böbrek, epidural kateter ve ameliyat sonrası bakım', kaynak:'[[K7 s. 892–893]]',
  onermeler: [
    {t:'Klemp öncesi mannitolün renal sonuçları iyileştirdiği ikna edici biçimde gösterilmiştir.',d:false,n:'Klemp öncesi 0,5 g/kg mannitol dahil denenmiş ilaçlar için böyle bir yarar gösterilememiştir. [[K7 s. 892]]'},
    {t:'İnfrarenal klemp sistemik hemodinamiyi az değiştirse de böbrek kan akımını azaltabilir.',d:true,n:'İnfrarenal oklüzyonda azalan renal akım ameliyat sonrası böbrek yetersizliğine katkıda bulunabilir. [[K7 s. 892–893]]'},
    {t:'Epidural kateterin çıkarılması için antikoagülasyonun geri döndürülmesi beklenir.',d:true,n:'Kitaptaki güvenlik verileri, önceden atravmatik yerleştirilen ve antikoagülasyon geri döndürüldükten sonra çıkarılan kateterlere ilişkindir. [[K7 s. 893]]'},
    {t:'Açık abdominal aort ameliyatı sonunda ekstübasyon mümkün olabilir.',d:true,n:'Açık abdominal onarımdan sonra hasta ameliyat sonunda ekstübe edilebilir. [[K7 s. 893]]'},
    {t:'Aort stenti uygulanırken entübasyon gerekmeyebilir.',d:true,n:'Stent hastasında işlem sırasında da sonrasında da entübasyon gerekmeyebilir. [[K7 s. 893]]'}
  ]
};

// Her seçenek bir neden, mekanizma ve klinik sonuç içerir.
const KL04F_DALLAR = {
  segment: [
    ['Çıkan aort','Aort kapağı','Çıkan aort','Brakiyosefalik arter','Kapaktan brakiyosefalik (innominate) artere kadar uzanan lezyon çıkan aortu tutar. [[K7 s. 885]]'],
    ['Arkus','Brakiyosefalik arter','Aort arkusu','Sol subklavyen arter','Arkus lezyonu brakiyosefalik arter ile sol subklavyen arter arasındadır. [[K7 s. 885]]'],
    ['İnen torasik','Sol subklavyen arter','İnen torasik aort','Diyafram','Sol subklavyen arterin distalinde, diyaframın üzerinde kalan bölüm inen torasik aorttur. [[K7 s. 885–886]]'],
    ['Abdominal','Diyafram','Abdominal aort','Bifurkasyon','Diyafram altındaki lezyon abdominal aorttadır, aterosklerotik tıkanma en sık bifurkasyon yakınında görülür. [[K7 s. 886–887]]']
  ],
  sinif: [
    ['Proksimal','Çıkan aort tutulumu','Stanford A · DeBakey I veya II','Hemen her zaman cerrahi','En sık proksimal diseksiyon görülür ve bu hastalar hemen her zaman cerrahi olarak tedavi edilir. [[K7 s. 886]]'],
    ['Tip II sınırı','Çıkan aort','Brakiyosefalik arteri aşmaz','Stanford A · DeBakey II','Çıkan aortu tutan diseksiyonun brakiyosefalik arterin ötesine uzanmaması DeBakey tip II için ayırt edicidir. [[K7 s. 886]]'],
    ['Distal','Sol subklavyenin distalinde başlangıç','Yalnız distale ilerleme','Stanford B · DeBakey III','Kitabın tarif ettiği distal diseksiyon sol subklavyen arterden sonra başlar ve medikal tedaviyle izlenebilir. [[K7 s. 886]]']
  ],
  anevrizma: [
    ['Normal çap','Erişkin aortu','2–3 cm','Başa doğru daha geniş','Erişkinde normal çap aort boyunca sabit değildir, başa yakın kesimlerde daha geniştir. [[K7 s. 887]]'],
    ['Elektif onarım','Abdominal anevrizma ≥5 cm','Çoğu hastada elektif tedavi','Anatomi elverirse stent','Kitap çoğu hastada 5 cm ve üzerindeki anevrizmalar için elektif tedavi bildirir, anatomi uygunsa stent tercih edilir. [[K7 s. 887]]'],
    ['Rüptür riski','Abdominal anevrizma ≥6 cm','Tedavisiz izlem','Bir yıl içinde %50 rüptür','Abdominal anevrizmanın çapı 6 cm veya üzerindeyse bir yıl içinde hastaların yarısında rüptür gelişir. [[K7 s. 887]]'],
    ['Sızıntı','Sızıntıyla akut genişleme','Ani ve şiddetli ağrı','Yaklaşan rüptür olasılığı','Ani şiddetli ağrı, anevrizmanın sızıntıyla hızla genişlediğini ve rüptürün yaklaşabileceğini düşündürür. [[K7 s. 887]]']
  ],
  diger: [
    ['Tıkanma','Plak ve tromboz','Aort bifurkasyonu','Leriche sendromu','Aterosklerotik plak üzerine tromboz eklenmesi aort lümenini çoğunlukla bifurkasyon yakınında tıkar. [[K7 s. 887]]'],
    ['Künt travma','Ani yavaşlama','Sabit arkus / hareketli inen aort','Subklavyenin distalinde yırtık','Yüksek hızdan ani yavaşlamada makaslama, arkustan inen aorta geçişte yoğunlaşır. [[K7 s. 888]]'],
    ['Preduktal','Darlık duktus ağzından önce','Alt vücuda pulmoner arter kanı','Bebekte alt vücut siyanozu','Üst vücudu aort beslerken alt vücudun kanı esas olarak pulmoner arterden gelir, perfüzyon farkı bebeklikte dikkati çeker. [[K7 s. 888]]'],
    ['Postduktal','Darlık duktus ağzından sonra','Alt vücuda kollateral dolaşım','Üst vücutta hipertansiyon','Kollaterallerin gelişme derecesi ve darlığın şiddeti klinik tabloyu belirler, tanı erişkinliğe kadar gecikebilir. [[K7 s. 888]]']
  ],
  proksimal: [
    ['Çıkan aort','Median sternotomi','Kardiyopulmoner baypas','Gerekirse dolaşım arresti','Çıkan aort cerrahisinde genellikle median sternotomi ve kardiyopulmoner baypas (KPB) kullanılır, derin hipotermik dolaşım arresti gerekebilir. [[K7 s. 889]]'],
    ['Kök ve kapak','Aort kökü onarımı','Aort kapağının değiştirilmesi','Koronerlerin reimplantasyonu','Aort kapağını değiştirmek ve koroner arterleri yeniden implante etmek sıklıkla gerekir (Bentall işlemi). [[K7 s. 889]]'],
    ['Sternotomi riski','Sternotomide rüptür olasılığı','Femoral ven ve arter','Önceden parsiyel KPB düşün','Sternum açılırken anevrizma yırtılabilecekse femoral ven ve femoral arter kullanılarak önceden parsiyel baypas kurulması düşünülebilir. [[K7 s. 889]]'],
    ['Arkus','Median sternotomi ve KPB','Sistemik ve topikal soğutma','Derin hipotermik dolaşım arresti','Arkus girişimlerinde beyin koruması için KPB kurulduktan sonra genellikle derin hipotermik dolaşım arrestine geçilir. [[K7 s. 889]]']
  ],
  klemp: [
    ['Kapatma','Şant veya baypas yok','Üstte hipertansiyon','Altta hipotansiyon','Lezyonun üstüne ve altına klemp konduğunda, distal akımı sürdüren bir yol yoksa iki bölgenin basınçları zıt yönde değişir. [[K7 s. 890]]'],
    ['Ventrikül','Sol ventrikül art yükü ↑','Diyastol sonu basınç ve hacim ↑','Kalp debisi ↓','Art yükteki ani yükselişin sonuçları ventrikül işlevi bozuksa daha belirgindir, özellikle koroner hastalıkta iskemi gelişebilir. [[K7 s. 890]]'],
    ['Açma','Art yükte ani düşüş ve kanama','İskemik dokudan asit metabolitler','Ağır sistemik hipotansiyon','Klemp açılınca alt vücuttan gelen vazodilatör asit metabolitler, kan kaybı ve art yükteki düşüşün etkisine eklenir. [[K7 s. 890]]'],
    ['Yanıt','Anesteziyi hafiflet ve hacim ver','Klempi yavaş veya kısmen aç','Gerekirse vazopresör bolusu','Hacim yükleme, anestezi derinliğini azaltma ve klempi kontrollü kaldırma ağır hipotansiyonu önlemeye yardımcı olur. [[K7 s. 890–891]]']
  ],
  kord: [
    ['Klemp','Deneysel aort klemplemesi','BOS basıncı ↑','Omurilik perfüzyon basıncı ↓','Deneysel klempleme sırasında beyin omurilik sıvısı (BOS) basıncı yükselir, arter basıncı sabitse perfüzyon farkı daralır. [[K7 s. 892]]'],
    ['BOS drenajı','Lomber kateterle BOS drenajı','BOS basıncı ↓','Perfüzyon basıncı artabilir','Lomber kateterden BOS boşaltmanın olası koruyucu etkisi, omurilik çevresindeki basıncı azaltmasıyla açıklanabilir. [[K7 s. 891–892]]'],
    ['Mannitol','BOS üretimi azalabilir','BOS basıncı düşebilir','Perfüzyon farkı büyüyebilir','Mannitolün olası spinal koruyucu etkisi, BOS üretiminin ve dolayısıyla basıncının azalmasına bağlanır. [[K7 s. 892]]'],
    ['Vazodilatör','Aşırı vazodilatasyon','Distal arter basıncı ↓','Omurilik iskemisi riski','İlacın klemp altında da etkili olması distal hipotansiyonu derinleştirebilir, proksimal basıncı aşırı düşürmekten kaçınılır. [[K7 s. 892]]']
  ],
  abdomen: [
    ['Stent','Uyanık, sedasyon altında hasta','Femoral arterden kateter','İşlemde entübasyon gerekmeyebilir','Abdominal stent çoğunlukla uyanık fakat sedatize hastada femoral arter yoluyla yerleştirilir, entübasyon gerekmeyebilir. [[K7 s. 892–893]]'],
    ['Açık onarım','Lezyona göre klemp düzeyi','Supraçölyak / suprarenal / infrarenal','Daha distalde art yük etkisi azalır','Açık cerrahide klemp çölyak arterin üzerinde, renal arterlerin üzerinde veya altında uygulanabilir. [[K7 s. 892]]'],
    ['İnfrarenal klemp','Sistemik değişiklik hafif olabilir','Böbrek kan akımı yine azalır','Ameliyat sonrası renal risk','Renal arterlerin altına konan klemp sol ventrikül art yükünü az değiştirse de böbreğin kan akımını azaltır. [[K7 s. 892–893]]'],
    ['Klempi açma','Klempin kaldırılması','Hipotansiyon sık','Hacim ve kontrollü açma','İnfrarenal oklüzyonun dolaşıma etkisi küçük olsa bile klemp kaldırılınca genellikle hipotansiyon görülür. [[K7 s. 892]]']
  ],
  derlenme: [
    ['Stent','Endovasküler onarım','Entübasyon gerekmeyebilir','Ameliyat sonrasında da geçerli','Stent uygulanan hasta işlemden sonra da entübasyona gerek duymayabilir. [[K7 s. 893]]'],
    ['Torasik açık','Çıkan aort, arkus veya torasik aort','Çoğu hasta entübe kalır','Ventilasyon genellikle 1–24 saat','Açık torasik onarım sonrası erken bakımda hemodinamik stabilite ve cerrahi kanamanın izlenmesi önceliklidir. [[K7 s. 893]]'],
    ['Abdominal açık','Açık abdominal onarım','Ameliyatın sonu','Ekstübasyon mümkün','Açık abdominal aort ameliyatı geçiren hastanın tüpü girişimin sonunda çıkarılabilir. [[K7 s. 893]]']
  ]
};

const KL04F_RESIM = {
  radyal_res: {
    dosya:'img/klinik/04f-torakotomi.webp', boy:768, baslik:'Sol torakotomi için hasta ve hatların yerleşimi',
    noktalar:[
      {x:197,y:327,ad:"Çift lümenli tüp",metin:"Tek akciğer ventilasyonu sol torakotomide cerrahi görüşü kolaylaştırır. [[K7 s. 890]]"},
      {x:228,y:543,ad:"Sağ radyal arter kanülü",metin:"Sol subklavyen arter klemplenebileceği için basınç sağ bilekten izlenir. [[K7 s. 890]]"},
      {x:518,y:270,ad:"Sol torakotomi hattı",metin:"İnen torasik aorta sol torakotomiyle ulaşılabilir. [[K7 s. 889]]"},
      {x:319,y:460,ad:"Geniş lümenli IV kanüller ve ısıtıcı hattı",metin:"Kan kaybını karşılamak için birden çok 14 G venöz kanül ve kan ısıtıcısı kullanılabilir. [[K7 s. 890]]"},
      {x:625,y:357,ad:"Sağ lateral dekübit",metin:"Çizimde sol hemitoraks üsttedir, kitap sol torakotomiyle erişimi anlatır. [[K7 s. 889–890]]"}
    ]
  },
  kord_res: {
    dosya:'img/klinik/04f-bos-dren.webp', boy:1024, baslik:'Lomber BOS drenajında kateterin konumu',
    noktalar:[
      {x:380,y:549,ad:"Lomber kateter",metin:"Lomber kateterden BOS boşaltılması omurilik perfüzyonunu destekleyebilir. [[K7 s. 892]]"},
      {x:434,y:416,ad:"İntratekal BOS aralığı",metin:"Bu aralıktaki basınç yükselirse aynı ortalama arter basıncında omurilik perfüzyon basıncı düşer. [[K7 s. 892]]"},
      {x:410,y:332,ad:"Konus medullaris",metin:"Çizimde konus ucu kateter girişinin üstündedir, kitap lomber kateterle BOS boşaltmayı anlatır. [[K7 s. 892]]"},
      {x:913,y:731,ad:"Drenaj haznesi ve transdüser",metin:"Hazne boşaltılan BOS’u toplar. Drenajın amacı BOS basıncını düşürmektir. [[K7 s. 891–892]]"},
      {x:173,y:548,ad:"Aort ve segmenter arter",metin:"Omuriliğin kanlanmasına torasik ve abdominal aorttan gelen dallar katkıda bulunur. [[K7 s. 891]]"}
    ]
  },
  abdomen_res: {
    dosya:'img/klinik/04f-stent.webp', boy:1366, baslik:'İnfrarenal anevrizmada stent greftin yerleşimi',
    noktalar:[
      {x:617,y:400,ad:"Renal arterler",metin:"Çizimde greft düzeyi şematiktir, kitap stentin femoral arterden kateterle yerleştirildiğini anlatır. [[K7 s. 892]]"},
      {x:505,y:539,ad:"Stent greft gövdesi",metin:"Çizimde greft anevrizmanın içinden geçer, kitap stentleri kateterle yerleştirilen girişim olarak anlatır. [[K7 s. 892]]"},
      {x:415,y:831,ad:"İliyak bacaklar",metin:"Çizimde greftin iki bacağı iki ortak iliyak artere uzanır, ayrıntı şematiktir. [[K7 s. 892]]"},
      {x:579,y:634,ad:"Dışlanan anevrizma kesesi",metin:"Çizimde kese greftin dışında soluk görünür, ayrıntı şematiktir. [[K7 s. 892]]"},
      {x:234,y:1192,ad:"Sağ femoral arter girişi",metin:"Stent çoğunlukla femoral arterden ilerletilen bir kateterle yerleştirilir. [[K7 s. 892]]"}
    ]
  },
  diseksiyon: {
    dosya:'img/klinik/04f-diseksiyon.webp', baslik:'Aort kesitinde diseksiyon', giris:'İntimadaki yırtık, kanın media içinde kendine yeni bir yol açmasına izin verir. [[K7 s. 886]]',
    noktalar:[
      {x:415,y:512,ad:'Gerçek lümen',metin:'Aortun asıl lümeninden gelen kan, intima yırtığından damar duvarına geçebilir. [[K7 s. 886]]'},
      {x:765,y:510,ad:'İntimal flep',metin:'İntima yırtıldıktan sonra kanın media içinde ilerlemesiyle asıl lümen ile yeni akım yolu birbirinden ayrılır. [[K7 s. 886]]'},
      {x:834,y:512,ad:'Yalancı lümen',metin:'Buradaki ikinci yol aort duvarının media tabakasında açılmıştır. [[K7 s. 886]]'},
      {x:722,y:232,ad:'İntima yırtığı',metin:'Diseksiyon intimadaki bir yırtıkla başlar, kan bu açıklıktan duvarın içine girer. [[K7 s. 886]]'},
      {x:205,y:819,ad:'Media',metin:'Kistik medial nekroz bu tabakanın dejenerasyonudur ve birçok hastada diseksiyona zemin hazırlar. [[K7 s. 886]]'},
      {x:512,y:40,ad:'Adventisya',metin:'Psödoanevrizmada intima ve media yırtıldığında kanı dışta yalnız adventisya ya da pıhtı sınırlar. [[K7 s. 887]]'}
    ]
  },
  radyal: {
    dosya:'img/klinik/04f-radyal.webp', baslik:'İnen torasik aort cerrahisinde arter hattı',giris:'Sol subklavyen artere klemp gerekebileceği için kan basıncı sağ radyal arterden izlenir. [[K7 s. 890]]',
    noktalar:[
      {x:446,y:567,ad:'Sağ radyal arter kanülü',metin:'İnen torasik aort onarımında sağ radyal kanül proksimal arter basıncını izlemeye yarar. [[K7 s. 890]]'},
      {x:456,y:828,ad:'Basınç izlem hattı',metin:'Şantsız klemplemede bu hattan ölçülen yüksek basınca, klempin altında hipotansiyon eşlik edebilir. [[K7 s. 890]]'}
    ]
  }
};
const KL04F_NAV = [['yer','Lezyonun yeri'],['dis','Diseksiyon'],['anev','Anevrizma'],['diger','Diğer lezyonlar'],['ark','Çıkan aort ve arkus'],['toraks','Torasik hazırlık'],['klemp','Klemp geçişleri'],['kord','Omurilik'],['abd','Abdominal aort ve böbrek'],['sonra','Derlenme'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];
function kl04fSekil(ad,baslik,alt = '') {
  const resim = KL04F_RESIM[ad];
  const aciklamalar = resim ? resim.noktalar.map(n => '<b>'+n.ad+'.</b> '+n.metin) : KL04F_DALLAR[ad].map(d => '<b>'+d.slice(1,4).join(' → ')+'</b> '+d[4]);
  return `<div class="viz kl04f-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl04f_${ad}">${aciklamalar.map(s => '<p>'+s+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${alt ? '<p class="viz-foot">'+alt+'</p>' : ''}</div>`;
}
SAYFALAR['dersler/klinik/04f'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 4 · Ders 04f', baslik:'Aort cerrahisi: anevrizma, diseksiyon ve organ koruma',
  lede:'Sağ radyal arterde basınç yükselirken omuriliğin kanlanması neden azalabilir? Klemp açılınca hangi değişikliğe hazırlanırsınız?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL04F_NAV.map(([id,ad]) => '<button type="button" data-scroll="kl04f-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl04f-yer"><h2>Önce lezyonun yerini belirleyin</h2>
<p class="intro">Açık aort cerrahisinde aynı anda iki sorunla karşılaşılır: klemp kan akımını keser ve ameliyat sırasında büyük miktarda kan kaybedilebilir. [[K7 s. 885]]</p>
${kl04fSekil('segment','Lezyonu hangi iki sınır arasına yerleştirirsiniz?', 'Segment sınırları şematik gösterilmiştir. [[K7 s. 885–886]]')}
<p>Aort girişiminin nedeni diseksiyon, anevrizma, tıkayıcı hastalık, travma veya koarktasyon olabilir. [[K7 s. 885]] Pek çok lezyonun stentle tedavi edilebilmesi açık cerrahinin getirdiği güçlüklerin bir bölümünü ortadan kaldırır. [[K7 s. 885]]</p>
<ul><li><b>Klempin üstü.</b> Kardiyopulmoner baypas kullanılmadığında sol ventrikülün önüne birden yüksek direnç çıkar, ağır hipertansiyon, miyokart iskemisi, ventrikül yetersizliği veya aort yetersizliği gelişebilir. [[K7 s. 885]]</li>
<li><b>Klempin altı.</b> Kesilen kan akımı omurilikte paraplejiye, böbrekte yetersizliğe, bağırsakta enfarkta yol açabilir. [[K7 s. 885]]</li>
<li><b>Acil girişim.</b> Kritik hastada akut hipovolemiye önceden var olan kalp, akciğer ve böbrek hastalıkları, hipertansiyon veya diyabet eşlik edebilir. [[K7 s. 885]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04f-dis"><h2>Diseksiyon hangi yolu izliyor?</h2>
<p class="intro">İntima yırtılınca kan aortun duvarına girer, ameliyat kararında belirleyici soru çıkan aortun tutulup tutulmadığıdır. [[K7 s. 886]]</p>
${kl04fSekil('diseksiyon','Kesitte asıl lümeni ve duvar içindeki yolu bulun')}
<p>Kistik medial nekroz birçok hastada diseksiyona zemin hazırlayan bir dejenerasyondur. [[K7 s. 886]] Marfan veya Ehlers–Danlos sendromu gibi kalıtsal bağ dokusu bozukluklarında gelişen bu değişiklik riski artırır. [[K7 s. 886]] Aterom plağı içine kanama veya kalp cerrahisi sonrası aort kanülasyon yeri de başlangıç noktası olabilir. [[K7 s. 886]]</p>
${kl04fSekil('sinif','Başlangıç ve uzanıma göre tedavi yolunu seçin','Stanford A çıkan aortu tutar (DeBakey I ve II), Stanford B sol subklavyen arterin distalinde başlar (DeBakey III). Uzanımlar şematiktir. [[K7 s. 886]]')}
<ul><li><b>Dal ağzı.</b> Diseksiyon aorttan doğrudan çıkan herhangi bir arterin ağzını kapatabilir. [[K7 s. 886]]</li>
<li><b>Aort kökü.</b> Kök tutulduğunda kapak kapanışı bozulabilir ve aort yetersizliği gelişebilir. [[K7 s. 886]]</li>
<li><b>Dışa rüptür.</b> Perikarda açılma kalp tamponadına, plevraya açılma hemotoraksa yol açabilir. [[K7 s. 886]]</li></ul>
<p>Transözofageal ekokardiyografi (TEE) hem tanıda hem diseksiyonun yayılımını değerlendirmede önemlidir. [[K7 s. 886]] Hipertansiyon sık görülür ve yırtığın hemodinamik makaslama kuvvetleriyle ilerlediği düşünülür. [[K7 s. 886]]</p>
<p><b>Şüphe doğduğu anda</b> hem proksimal hem distal diseksiyonda aort duvarı stresini azaltmaya başlanır, sistolik basınç genellikle 90–120 mmHg’ye indirilir. [[K7 s. 886]] İntravenöz nikardipin veya nitroprusside esmolol ya da daha uzun etkili bir beta bloker eşlik eder. [[K7 s. 886]] Tek başına nitroprussid basıncın yükselme hızını (dP/dt) artırabilir, beta blokaj bu hızla ilişkili makaslama kuvvetini azaltır. [[K7 s. 886]]</p></section>

<section class="wrap blk ders-sec" id="kl04f-anev"><h2>Anevrizmada çap, ağrı ve bası bulguları</h2>
<p class="intro">Tedavisiz aort anevrizmasında en büyük tehlike rüptürle kan kaybıdır, abdominal aortta rüptür olasılığını değerlendirirken çap yol gösterir. [[K7 s. 887]]</p>
${kl04fSekil('anevrizma','Çap ve ağrı hangi soruyu yanıtlar?','Eksendeki eşikler kitabın abdominal anevrizma verileridir, damar çizimi şematiktir, 2,5 cm normal aralığın (2–3 cm) ortası olarak gösterilir. [[K7 s. 887]]')}
<p>Anevrizma abdominal aortta torasik aorttan daha sıktır ve olguların büyük çoğunluğu ateroskleroza bağlıdır. [[K7 s. 887]] Torasik anevrizmada kistik medial nekroz önemli bir diğer nedendir, sifilitik anevrizma ise karakteristik olarak çıkan aortu tutar. [[K7 s. 887]] Bağ dokusu hastalıkları ve travma da etiyolojide yer alır. [[K7 s. 887]]</p>
<ul><li><b>Kapak ve hava yolu.</b> Kök genişlemesi sıklıkla aort yetersizliği oluşturur, üst torasik anevrizma büyüdükçe trakea veya bronşlar basıya uğrayabilir ya da yer değiştirebilir. [[K7 s. 887]] Hemoptizi ve vena kava superior sendromu görülebilir. [[K7 s. 887]]</li>
<li><b>Ses ve girişim güçlüğü.</b> Sol rekürren laringeal sinire bası ses kısıklığı ve sol vokal kord paralizisi yapar. [[K7 s. 887]] Anatominin bozulması trakeal veya endobronşiyal entübasyonu, internal juguler ve subklavyen ven kanülasyonunu güçleştirebilir. [[K7 s. 887]]</li>
<li><b>Psödoanevrizma.</b> İntima ile media yırtılmıştır, kanı çevreleyen dış tabakayı yalnız adventisya ya da kan pıhtısı oluşturur. [[K7 s. 887]]</li></ul>
<p>Anatomi elverdiğinde daha düşük riskli intravasküler stent tercih edilir, açık cerrahiyle protez greft daha seyrek kullanılır. [[K7 s. 887]] Kitap iyi risk grubunda ameliyat mortalitesini yaklaşık %2–5 verir, sızıntı veya rüptür gelişmişse oran %50’yi aşar. [[K7 s. 887]]</p></section>

<section class="wrap blk ders-sec" id="kl04f-diger"><h2>Tıkanma, travma ve koarktasyonu ayırın</h2>
<p class="intro">Kan akımının bozulduğu yeri bulmak için aterosklerozda bifurkasyona, künt travmada arkusun sonuna, koarktasyonda duktus arteriyozusa bakılır. [[K7 s. 887–888]]</p>
${kl04fSekil('diger','Mekanizmadan ayırt edici bulguya','Mavi damar pulmoner arteri, yeşil kesik yollar kollateral dolaşımı gösterir. [[K7 s. 887–888]]')}
<ul><li><b>Tıkayıcı hastalık.</b> Ateroskleroz genellikle yaygındır, serebral, koroner ve renal arterleri de etkiler. [[K7 s. 887]] Stent veya açık aortobifemoral baypas grefti uygulanabilir, ayrıca proksimal tromboendarterektomi gerekebilir. [[K7 s. 887–888]]</li>
<li><b>Travma.</b> Penetran ve künt yaralanmaların ikisi de masif kanamaya ve acil ameliyat gereğine yol açabilir. [[K7 s. 888]] Penetran yaralanma çoğu kez açıktır, künt yaralanma ise şüphe edilip araştırılmazsa gözden kaçabilir. [[K7 s. 888]]</li>
<li><b>Travmada tanı.</b> Yüksekten düşme veya sürücünün göğsünü direksiyona çarptığı bir kazada hasar parsiyel yırtıktan aortun tam kopmasına kadar uzanır. [[K7 s. 888]] Başlangıçta en tutarlı bulgu akciğer grafisinde mediasten genişlemesidir, kesin tanı BT, MR veya TEE ile konabilir. [[K7 s. 888]]</li>
<li><b>Koarktasyon.</b> Bu doğumsal darlığın preduktal (infantil) tipine sıklıkla başka kalp kusurları eşlik eder. [[K7 s. 888]] Postduktal tipte internal mammaryan, subskapular ve lateral torasik arterlerden interkostal arterlere kollateraller gelişebilir. [[K7 s. 888]]</li>
<li><b>Postduktal bulgular.</b> Üst vücutta hipertansiyon genellikle vardır, sol ventrikül yetersizliği eşlik edebilir. [[K7 s. 888]] Genişleyen interkostal kollateraller akciğer grafisinde kaburga çentiklenmesi oluşturabilir. [[K7 s. 888]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04f-ark"><h2>Çıkan aort ve arkus onarımında hazırlık</h2>
<p class="intro">Çıkan aortta uzayan klemp süresi ve büyük kan kaybı, arkusta ise dolaşım arresti sırasında beynin korunması anestezi planını belirler. [[K7 s. 889]]</p>
${kl04fSekil('proksimal','Cerrahi bölgeye göre baypas ve koruma planı','Baypas devresi şematiktir: venöz kan rezervuara, pompa ve oksijenatörden geçip arter kanülüyle hastaya döner. Kitapta yalnız 15 °C ve düz EEG hedefi geçer, 37 °C başlangıcı ve soğuma eğrisi şematiktir. [[K7 s. 889]]')}
<ul><li><b>İzlem ve kanama.</b> Anestezi KPB kullanılan diğer kalp ameliyatlarına benzer, TEE özellikle değerlidir. [[K7 s. 889]] Epsilon-aminokaproik asit veya traneksamik asit kan kaybını azaltabilir. [[K7 s. 889]] <a href="#/dersler/klinik/04b">Perioperatif TEE ve monitörizasyon</a></li>
<li><b>Kanül seçimi.</b> Radyal arter kanülünün tarafını subklavyen veya brakiyosefalik artere klemp konma olasılığına göre seçin. [[K7 s. 889]] Diseksiyonda KPB’nin hastaya kan veren arter kanülü femoral artere yerleştirilir. [[K7 s. 889]]</li>
<li><b>Basınç ve hız.</b> Nikardipin veya nitroprussid ile basınç hassas biçimde ayarlanabilir, diseksiyonda beta blokaj da uygulanır. [[K7 s. 889]] Eşlik eden aort yetersizliğini ağırlaştırdığı için bradikardiden kaçınılır. [[K7 s. 889]]</li>
<li><b>Arkus ve beyin.</b> Kitap 15 °C’ye kadar soğutmayı ve EEG’yi izoelektrik tutacak ilaç infüzyonunu tarif eder. [[K7 s. 889]] Metilprednizolon veya deksametazon, mannitol ve fenitoin de sık kullanılır ancak bu ilaç uygulamalarının etkinlik kanıtı son derece sınırlıdır. [[K7 s. 889]]</li>
<li><b>Yeniden ısıtma.</b> Uzun yeniden ısıtma süresi KPB sonrasında sık görülen fazla kan kaybına muhtemelen katkıda bulunur. [[K7 s. 889]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04f-toraks"><h2>İnen torasik aortta monitör ve cerrahi erişim</h2>
<p class="intro">İnen aorta sol torakotomiyle ulaşılırken sol subklavyen arterin de klemplenmesi gerekebilir, bu yüzden arter basıncı için sağ radyal arter seçilir. [[K7 s. 889–890]]</p>
${kl04fSekil('radyal','Klempin proksimalindeki basınç nereden izlenir?','Basınç izleri şematiktir, sayısal değer göstermez. [[K7 s. 890]]')}
${kl04fSekil('radyal_res', KL04F_RESIM.radyal_res.baslik)}
<p>Lezyon inen torasik aortla sınırlıysa KPB olmadan sol torakotomi yapılabilir. [[K7 s. 889–890]] Cerrah yalnız klempleyip onarabilir veya sol ventrikül apeksi ile femoral arter arasına heparin kaplı geçici şant koyabilir. [[K7 s. 889–891]] Diğer seçenek sağ atriyumdan femoral artere parsiyel baypastır, stent ise uygun olguda karmaşık açık girişimi önleyebilir. [[K7 s. 890]]</p>
<ul><li><b>Görüş alanı.</b> Lezyon abdominal aorta uzanıyorsa torakoabdominal kesi gerekir, tek akciğer ventilasyonu cerrahi görüşü belirgin biçimde kolaylaştırır. [[K7 s. 890]] Çift lümenli tüp veya standart trakeal tüple bronşiyal bloker gerekebilir, değişmiş anatomide fiberoptik bronkoskopla bile doğru konumlandırma zor olabilir. [[K7 s. 890]]</li>
<li><b>Kan kaybına hazırlık.</b> Yeterli venöz erişim ve ameliyat içi izlem kritik önem taşır, tercihen kan ısıtıcısıyla birlikte birden çok geniş lümenli 14 G intravenöz kateter yararlıdır. [[K7 s. 890]]</li>
<li><b>Kanın geri kazanımı.</b> Ototransfüzyon için hücre kurtarma cihazı rutin kullanılır, profilaktik antifibrinolitik yararlı olabilir ve TEE sıklıkla izleme eklenir. [[K7 s. 890]]</li></ul>
<p><a href="#/dersler/fizik/06b">Arter hattının basıncı nasıl ölçtüğünü inceleyin.</a></p></section>

<section class="wrap blk ders-sec" id="kl04f-klemp"><h2>Klemp konunca ve kaldırılınca ne değişir?</h2>
<p class="intro">Torasik klempin konması ventrikülün kanı ileri atmasını güçleştirir, en büyük dolaşım oynaklığı ise klemp kaldırıldıktan sonra görülür. [[K7 s. 890]]</p>
${kl04fSekil('klemp','Klempin iki yanında basıncı ve ventrikül yanıtını izleyin', 'İzler şematiktir, kesik çizgi klemp öncesi düzeyi gösterir. Kitap sayısal değer vermez. [[K7 s. 890]]')}
<p><b>Kapatmadan önce.</b> Ventrikül işlevi iyiyse hemen önce anesteziyi derinleştirmek yararlı olabilir, aşırı basınç yükselmesini engellemek için sıklıkla vazodilatör infüzyonu gerekir. [[K7 s. 890]] Klemp ne kadar distaldeyse hemodinamik etkisi o kadar hafiftir, şant ve parsiyel baypas da yükü azaltır. [[K7 s. 890]]</p>
<p><b>Klemp altında.</b> Önceden ventrikül işlev bozukluğu veya koroner arter hastalığı olanlarda akut sol ventrikül yetersizliği ve miyokart iskemisi gelişebilir, mevcut aort yetersizliği ağırlaşabilir. [[K7 s. 890]]</p>
<ul><li><b>Klemp açıldığında.</b> Ağır hipotansiyona daha seyrek olarak hiperkalemi eşlik edebilir. [[K7 s. 890]]</li>
<li><b>Asidoz.</b> Kitap sodyum bikarbonatın hem profilaktik olarak hem de hipotansiyonla birlikte süren ağır metabolik asidozda (pH &lt;7,20) sıklıkla verildiğini bildirir. [[K7 s. 890–891]]</li>
<li><b>Masif transfüzyon.</b> Sitratlı kan ürünlerinden sonra semptomatik hipokalsemi gelişirse kalsiyum klorür gerekebilir. [[K7 s. 891]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04f-kord"><h2>Omuriliği besleyen basınç farkını koruyun</h2>
<p class="intro">Omurilik perfüzyon basıncı, ortalama arter basıncından BOS basıncı çıkarılarak bulunur. [[K7 s. 892]]</p>
${kl04fSekil('kord','Hangi değişiklik perfüzyon farkını daraltır?', 'OAB ortalama arter basıncını, BOS beyin omurilik sıvısını, OPB omurilik perfüzyon basıncını gösterir, sütun yükseklikleri şematiktir. Adamkiewicz çıkış oranları kitaptandır. [[K7 s. 891–892]]')}
${kl04fSekil('kord_res', KL04F_RESIM.kord_res.baslik)}
<p>Torasik klempleme sonrası geçici nörolojik defisit %11, parapleji %6 oranında bildirilmiştir. [[K7 s. 891]] Klempin 30 dakikadan uzun kalması, geniş cerrahi diseksiyon ve acil ameliyat riski artırır. [[K7 s. 891]]</p>
<ul><li><b>Klasik muayene.</b> Ön spinal arter sendromunda motor işlev ve iğne ucu duyusu kaybolur, vibrasyon ve propriosepsiyon korunur. [[K7 s. 891]]</li>
<li><b>Değişken kanlanma.</b> Omuriliğe vertebral arterler ile torasik ve abdominal aorttan kan gelir, bir anterior ve iki posterior arter kord boyunca aşağı iner. [[K7 s. 891]] Üst torasik bölgede interkostal arterler hem anterior hem posterior sisteme katkıda bulunur. [[K7 s. 891]] <a href="#/dersler/anatomi/03c">Omurilik ve meninkslerin anatomisi</a></li>
<li><b>Adamkiewicz arteri.</b> Alt torasik ve lomber kordda anterior spinal arteri besleyen tek büyük torakolomber arter her kişide ayırt edilemez. [[K7 s. 891]] Varsa hemen her zaman soldan çıkar, cerrahi diseksiyonla yaralanabilir veya aort klempiyle akımı kesilebilir. [[K7 s. 891]]</li></ul>
<table class="kl04f-tablo"><caption>Adamkiewicz arterinin aorttan çıkış düzeyi [[K7 s. 891]]</caption><thead><tr><th scope="col">Çıkış</th><th scope="col">Bildirilen dağılım</th></tr></thead><tbody><tr><th scope="row">T5–T8</th><td>%15 [[K7 s. 891]]</td></tr><tr><th scope="row">T9–T12</th><td>%60 [[K7 s. 891]]</td></tr><tr><th scope="row">L1–L2</th><td>%25 [[K7 s. 891]]</td></tr></tbody></table>
<p>Damarların değişkenliği defisitin ortaya çıkışını ve tipini öngörmeyi güçleştirir. [[K7 s. 891]] Motor ve somatosensoriyel uyarılmış potansiyellerin izlemi yararlı olabilir, paraplejiyi önlemede en önemli etkenler cerrahi teknik ve hızdır. [[K7 s. 891]]</p>
<p>Geçici heparin kaplı şant veya hipotermiyle parsiyel KPB distal perfüzyonu sürdürerek parapleji, hipertansiyon ve ventrikül yetersizliği sıklığını azaltır. [[K7 s. 891]] Parsiyel KPB’de gerekli olan heparinizasyon kan kaybını artırır, heparin kaplı apiko-femoral şant sistemik heparin gerektirmez. [[K7 s. 891]]</p>
<p>Metilprednizolon, hafif hipotermi, mannitol ve BOS drenajı omuriliği koruyabilecek diğer yaklaşımlardır. [[K7 s. 891–892]] Klemp üstündeki hipertansiyonu düzeltirken aşağıdaki basıncın aşırı düşmesi, korunmak istenen omuriliğin akımını yetersiz bırakabilir. [[K7 s. 892]]</p></section>

<section class="wrap blk ders-sec" id="kl04f-abd"><h2>Abdominal aortta klemp düzeyi ve böbrek riski</h2>
<p class="intro">İnfrarenal klemp konduğunda dolaşımda çok az değişiklik görülmesi, böbrek kan akımının korunduğunu göstermez. [[K7 s. 892–893]]</p>
${kl04fSekil('abdomen','Girişimden klemp düzeyine ve organ etkisine','Klemp düzeyleri çölyak ve renal arterlere göre adlandırılır, çizim şematiktir. [[K7 s. 892–893]]')}
${kl04fSekil('abdomen_res', KL04F_RESIM.abdomen_res.baslik)}
<p>Açık cerrahide aorta önden transperitoneal veya anterolateral retroperitoneal yolla ulaşılabilir. [[K7 s. 892]] Genellikle klemp öncesinde heparin verilir, invaziv basınç izlemi her iki üst ekstremiteden biri kullanılarak yapılabilir. [[K7 s. 892]]</p>
<ul><li><b>Sıvı gereksinimi.</b> Geniş kesi ve yaygın retroperitoneal diseksiyon, sıvı gereksinimini kan kaybıyla açıklanabilecek miktarın üzerine çıkarır. [[K7 s. 892–893]] Replasman santral venöz basınçla veya tercihen noninvaziv atım hacmi izlemi ya da TEE ile yönlendirilebilir. [[K7 s. 893]]</li>
<li><b>Akut böbrek yetersizliği.</b> Acil girişim, uzayan klemp süresi ve uzun hipotansiyon dönemleri riski artırır, önceden böbrek hastalığı olanlar özellikle duyarlıdır. [[K7 s. 892]] İnfrarenal klempin azalttığı renal akım ameliyat sonrası böbrek yetersizliğine katkıda bulunabilir. [[K7 s. 893]]</li>
<li><b>İlaçların sınırı.</b> Klemp öncesi 0,5 g/kg mannitol infüzyonu, furosemid ve fenoldopam veya düşük doz dopamin denenmiştir, renal sonuçların iyileştiğine dair ikna edici kanıt yoktur. [[K7 s. 892]] Epidural anestezi veya renin–anjiyotensin sisteminin blokajı infrarenal klemple renal akımdaki düşüşü önlemez. [[K7 s. 893]]</li>
<li><b>Analjezi ve antikoagülasyon.</b> Bazı merkezlerde genel anesteziye sürekli epidural anestezi eklenmesi genel anestezik ihtiyacını azaltır ve ameliyat sonrası etkin analjezi sağlar. [[K7 s. 893]] Sistemik heparinizasyonda kaygı, epidural hematoma bağlı paraplejidir. [[K7 s. 893]]</li></ul>
<p>Kitabın aktardığı çalışmalarda, kateter heparinizasyondan yeterince önce atravmatik yerleştirilip antikoagülasyon geri döndürüldükten sonra çıkarıldığında nöroaksiyel hematom riskinde artış saptanmamıştır. [[K7 s. 893]]</p></section>

<section class="wrap blk ders-sec" id="kl04f-sonra"><h2>Onarımdan sonra ventilasyon ve izlem</h2>
<p class="intro">Açık torasik onarımdan sonra hastaların çoğu entübe kalır, ilk bakımda dolaşımın stabil tutulması ve kanamanın izlenmesi önceliklidir. [[K7 s. 893]]</p>
${kl04fSekil('derlenme','Yapılan onarımı seçip ventilasyon beklentisini karşılaştırın','Süreler kitabın verdiği aralıklardır. [[K7 s. 893]]')}
<p>Çıkan aort, arkus veya torasik aortun açık cerrahisinden sonra mekanik ventilasyon çoğunlukla 1–24 saat sürer. [[K7 s. 893]] Açık abdominal girişimde ameliyat sonunda ekstübasyon mümkünken stent hastasında baştan itibaren entübasyon gerekmeyebilir. [[K7 s. 893]]</p></section>

<section class="wrap blk ders-sec" id="kl04f-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl04f-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04f-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04f-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl04f-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><span class="tag clin">Vaka açılışı</span><p>İnen torasik aort onarımında şant kullanılmıyor, lezyonun üstünde ve altında klemp var. [[K7 s. 890]] Cerrah klempi kaldırmak üzereyken hangi dolaşım değişikliğini beklersiniz ve nasıl hazırlanırsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Önce sağ radyal basıncın neyi gösterdiğini açıklarım: klemp üstünde hipertansiyon, altında hipotansiyon olabilir. [[K7 s. 890]]</li>
<li>En oynak dönem açılma sonrasıdır, art yük azalır ve kanamaya iskemik dokudan dönen asit metabolitlerin vazodilatör etkisi eklenir. [[K7 s. 890]]</li>
<li>Hacim yükler, anestezi derinliğini azaltır, cerrahla kısmi veya yavaş açmayı planlarım, gerekirse vazopresör bolusu veririm. [[K7 s. 890–891]]</li>
<li>Hiperkalemi olasılığını, hipotansiyonla süren ağır metabolik asidozu ve masif sitratlı transfüzyon sonrasında semptomatik hipokalsemiyi değerlendiririm. [[K7 s. 890–891]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Klempin iki yanını çizin, kapalıyken basınç yönlerini ayrı oklarla gösterin ve açılınca sistemik basıncı düşüren üç etkeni anlatın. [[K7 s. 890]]</div>
<h3>Ek sorular</h3><ul><li>Hangi motor ve duysal bulgular ön spinal arter sendromunu düşündürür? [[K7 s. 891]]</li><li>BOS drenajı hangi basınç farkını değiştirebilir? [[K7 s. 892]]</li><li>İnfrarenal klemp sonrası hafif hemodinamik değişiklik böbrek açısından neden güvence vermez? [[K7 s. 892–893]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl04f-ozet"><h2>Özet</h2><ul class="ozet">
<li>Diseksiyonda tedavi yönünü çıkan aort tutulumu belirler, duvar stresini azaltmaya şüphe doğduğunda başlanır. [[K7 s. 886]]</li>
<li>Klemp kapatılınca kalbin art yükü artar, açılınca hipotansiyon için hazırlık gerekir. [[K7 s. 890]]</li>
<li>Distal arter basıncı ve BOS basıncı omurilik perfüzyonunu birlikte belirler, böbrek kan akımı infrarenal klempte bile azalabilir. [[K7 s. 892–893]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="04f"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/04e">← Pediatrik kalp cerrahisi, kalp nakli ve perikard hastalıkları</a><a href="#/dersler/klinik/04g">Sonraki: Kardiyak NORA, karotis cerrahisi ve kardiyoversiyon →</a></nav></section>`
};
