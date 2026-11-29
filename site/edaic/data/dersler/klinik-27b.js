VERI.sorular = VERI.sorular || {};
VERI.sorular['kl27b-1'] = {
  no: 1, kok: 'Ölüm, beyin hasarı ve damar yolu', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 2331–2334]]',
  onermeler: [
    { t: 'Santral venöz girişim yapılan hastaların %47’si ölmüştür.', d: false, n: 'Payda, santral venöz girişimle ilgili kapanmış davalardır. [[K7 s. 2333]]' },
    { t: 'Özofagus entübasyonu kapnografi kullanılırken de gözden kaçabilir.', d: true, n: 'Kapnogramın yanlış yorumlanması özofagus entübasyonunun tanınmasını engelleyebilir. [[K7 s. 2332]]' },
    { t: 'Karotis kanülasyonu ile ilişkili davalarda inme bildirilmiştir.', d: true, n: 'Yanlışlıkla karotis kanülasyonu beyin hasarı ve inmeyle ilişkilidir. [[K7 s. 2333]]' },
    { t: 'Kılavuz tel embolisi davalarında bakım genellikle yeterli bulunmuştur.', d: false, n: 'Tel veya kateter embolileri çoğunlukla standart altı bakıma bağlanmıştır. [[K7 s. 2333]]' },
    { t: 'Periferik damar yolu davalarında en sık neden arter spazmıdır.', d: false, n: 'Bu incelemede davaların %91’i periferik venöz hattan sıvı veya ilaç ekstravazasyonuna bağlı ekstremite hasarıyla ilgilidir. [[K7 s. 2333]]' },
  ],
};
VERI.sorular['kl27b-2'] = {
  no: 2, kok: 'Özel hasta grupları ve ekipman', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 2335–2341]]',
  onermeler: [
    { t: 'Maternal nöropati obstetrik nedenlerle gelişebilir.', d: true, n: 'Erken nörolojik değerlendirme obstetrik nedenleri nöroaksiyel girişimin etkilerinden ayırmaya yardımcı olabilir. [[K7 s. 2335–2336]]' },
    { t: 'Çocuklarda solunumsal arrestler en sık ameliyat sırasında görülmüştür.', d: false, n: 'Kayıtta kardiyovasküler arrestler çoğunlukla cerrahi sırasında, solunumsal arrestler ise daha çok cerrahi sonrasında görülmüştür. [[K7 s. 2338]]' },
    { t: 'Tek ventriküllü çocuklarda perioperatif arrest riski artmıştır.', d: true, n: 'Konjenital kalp hastalığı olan çocuklar arasında tek ventrikül özellikle risk taşır. [[K7 s. 2338–2339]]' },
    { t: 'Barkodla ilaç tanımlama uygulama hatalarını azaltabilir.', d: true, n: 'Kitap, açık etiketlemeye ek olarak barkod taramasının yararlı olabileceğini belirtir. [[K7 s. 2341]]' },
    { t: 'Gaz sunum sistemi davalarında teknik arıza yanlış kullanımdan üç kat sık görülmüştür.', d: false, n: 'İncelenen 72 davada üç kat sık olan olay ekipmanın yanlış kullanımıdır. [[K7 s. 2340]]' },
  ],
};
VERI.sorular['kl27b-3'] = {
  no: 3, kok: 'Hava yolu travması, pozisyon ve sinir hasarı', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 2342–2346]]',
  onermeler: [
    { t: 'Kolay entübasyon trakea hasarını dışlar.', d: false, n: 'Olağan ve kolay görünen entübasyonlardan sonra da trakea yaralanması bildirilmiştir. [[K7 s. 2342]]' },
    { t: 'Lateral dekübitusta göğüs rulosu aksillanın kaudaline konur.', d: true, n: 'Rulo, pleksusa doğrudan bası yapmadan alttaki omuzun yatakla temas basıncını gidermelidir. [[K7 s. 2344]]' },
    { t: 'Dirseğe ped konmuş olsa da ulnar nöropati gelişebilir.', d: true, n: 'Çok sayıda olguda dirseğin ayrıca yastıklandığı kaydedilmiştir. [[K7 s. 2343]]' },
    { t: 'Yüksek litotomi alt ekstremite nöropatisiyle ilişkilidir.', d: true, n: 'Yüksek veya iki saatten uzun süren litotomide özellikle peroneal sinir tutulabilir. [[K7 s. 2344]]' },
    { t: 'Akut sinir hasarının ilk günlerinde elektromiyografide fibrilasyon beklenmez.', d: true, n: 'Fibrilasyonlar kronik denervasyonu destekler. [[K7 s. 2345]]' },
  ],
};

// Seçenek metinleri etkileşim açılmadan önce de okunabilir.
const KL27B_SEMA = {
  mortalite: [
    ['Sonuç', '1975', 56, '2000', 27, '1975’te her 100 kapanmış davanın 56’sı ölüm veya beyin hasarıyla ilgiliyken 2000’de bu pay 27’ye inmişti. [[K7 s. 2331]]'],
    ['Mekanizma', 'Solunumsal', '>50', 'Kardiyovasküler', 27, 'İlk yıllarda ölüm veya beyin hasarı davalarının yarıdan fazlasında solunumsal olay vardı. [[K7 s. 2331]] Aynı ağır sonuçlara yol açan olaylar içinde kardiyovasküler nedenlerin payı %27 idi. [[K7 s. 2331–2332]]'],
    ['Bakım standardı', 'Solunumsal', 64, 'Kardiyovasküler', 28, 'İncelemeciler, ağır hasara solunumsal komplikasyonun katkıda bulunduğu davaların %64’ünde ve başlıca mekanizmanın kardiyovasküler olduğu davaların %28’inde bakımı standart altı buldu. [[K7 s. 2332]]'],
  ],
  obstetri: [
    ['Sürveyans', 'Canlı doğumlar', 'Anne ölümü', '1991–2002 arasında ABD’de gebelikle nedensel ilişkisi bildirilen 5.946 ölümün 86’sının anesteziyle ilişkili olduğu düşünüldü. [[K7 s. 2334]] Kitap bu payı yaklaşık %1,6 olarak verir. [[K7 s. 2334]]'],
    ['Doğum kayıtları', 'Tüm doğumlar', 'Komplikasyon', 'New York eyaletinde 2002–2005 arasındaki 957.471 doğumun 4.438’inde anesteziye bağlı komplikasyon bildirildi (%0,5). [[K7 s. 2335]]'],
    ['Kapanmış davalar', 'Dava dosyaları', 'Anne ve bebek', '2009’da bildirilen ASA analizinde 1990–2003 arasındaki 426 dava, 1990 öncesine ait 190 davayla karşılaştırıldı. [[K7 s. 2335]] Daha sonraki dönemde anne veya fetüs ölümüyle ilgili davaların payı azaldı, maternal sinir hasarı davalarının sayısı arttı. [[K7 s. 2335]]'],
  ],
  bolgesel: [
    ['Geçici hasar', 'Periferik blok', 'Geçici hasar · %56', 'İncelenen 6.894 davanın 159’u periferik sinir bloğuyla ilgiliydi. [[K7 s. 2336]] Bu alt grubun %56’sında yaralanma geçiciydi. [[K7 s. 2336]]'],
    ['Kalıcı hasar', 'Periferik blok', 'Kalıcı hasar · %36', 'Periferik sinir bloğu davalarının %36’sında kalıcı hasar vardı ve sinir hasarı en sık brakiyal pleksusta görülmüştü. [[K7 s. 2336]]'],
    ['Ölüm', 'Periferik blok', 'Ölüm · %8', 'Periferik blokla ilgili davaların %8’i ölümle sonuçlanan olaylara ilişkindi. [[K7 s. 2336]] Retrobulber blok sonrası göz yaralanmasının yanı sıra kardiyak arrest de davaya konu oldu. [[K7 s. 2336]]'],
  ],
  cocuk: [
    ['Solunumsal olay', '1970’ler', 51, '1990–2000', 23, 'Solunumsal olayların pediatrik davalardaki payı 1970’lerde %51 iken 1990–2000 döneminde %23’e indi. [[K7 s. 2337]]'],
    ['İzlemle önlenebilirlik', '1970’ler', 63, '1990’lar', 16, 'İncelemecilerin daha iyi monitörizasyonla önlenebileceğini düşündüğü olayların payı, 1970’lerdeki %63’ten 1990’larda %16’ya düştü. [[K7 s. 2337]]'],
    ['İlaçla ilişkili arrest', '1994–1997', 37, '1998–2004', 18, 'Perioperatif arrest kayıtlarında ilaçla ilişkili kabul edilen olayların payı, 1994–1997 döneminde %37 iken 1998–2004 döneminde %18 oldu. [[K7 s. 2338]] Burada payda bildirilen arrestlerdir. [[K7 s. 2338]]'],
  ],
  bakim: [
    ['Sedasyon', 'Aşırı sedasyon', 'Hipoventilasyon', 'Ameliyathane dışı uygulamalarda aşırı sedasyon ve yetersiz ventilasyon hastayı tehlikeye sokar. [[K7 s. 2339]] Monitörize anestezi bakımı (MAC) davaları ayrıca incelendiğinde aşırı sedasyon ve solunum arresti sık nedenlerdi. [[K7 s. 2339]]'],
    ['Yangın', 'Oksijen ve örtüler', 'Koter ve yanıcı sıvı', 'Ek oksijen, ameliyat örtüleri, birikmiş yanıcı antiseptik solüsyon ve koter bir araya geldiğinde cerrahi yangın çıkabilir. [[K7 s. 2339]] MAC dosyalarında yangına bağlı yanıklar da vardı. [[K7 s. 2339]]'],
  ],
  ekipman: [
    ['Hazırlık', 'İş istasyonu', 'Kullanmadan denetle', 'Zorunlu preoperatif anestezi iş istasyonu kontrolünde fark edilen arızaların çoğunda hastaya verilecek zarar azaltılabilir ya da önlenebilir. [[K7 s. 2340]]'],
    ['İlaç seçimi', 'Mevcut hasta', 'Ampul ve enjektör', 'Çalışma alanında yalnız o hastaya gereken ampul ve enjektörleri bulundurun. [[K7 s. 2341]] Her ilacı her kullanımda aynı yöntemle aynı konsantrasyona seyreltin, açıkça etiketleyin. [[K7 s. 2341]]'],
    ['İzlem', 'Tekrarlanan tarama', 'Hasta, saha, monitör', 'Anestezi boyunca hastayı, monitörleri ve cerrahi alanı düzenli bir sırayla yeniden değerlendirin. [[K7 s. 2341]] Bası veya gerilmeyi fark etmek için pozisyonu da sık kontrol edin. [[K7 s. 2341]]'],
    ['Devir', 'Bakım devri', 'Standart süreç', '2018 tarihli retrospektif kohortta ameliyat sırasında bakımın devredildiği olgularda postoperatif istenmeyen olaylar daha sıktı. [[K7 s. 2341]] Devirlerin sayısını azaltmak ve gereken devirleri standartlaştırmak önerilir. [[K7 s. 2341]]'],
  ],
  perforasyon: [
    ['Girişim öyküsü', 'Tekrarlanan girişimler', 'Mediastiniti düşün', 'Birden çok başarısız hava yolu girişiminin ardından mediastinit olasılığını akılda tutmak gerekir. [[K7 s. 2333]] Hasarı sınırlamak için en elverişli zaman, erken müdahale edilebilen dönemdir. [[K7 s. 2333]]'],
    ['İlk yakınmalar', 'Boğaz ve boyun ağrısı', 'Öksürük', 'Perforasyonun ilk yakınmaları boğaz ağrısı, boyun ağrısı veya öksürük olabilir. [[K7 s. 2342]] Girişim bitiminde belirgin bir bulgunun olmaması, daha sonra belirtilerin ortaya çıkmasını dışlamaz. [[K7 s. 2342]]'],
    ['Gecikmiş bulgular', 'Ateş, disfaji, dispne', 'Mediastinit, apse, pnömoni', 'Başlangıç yakınmalarına ateş, yutma güçlüğü ve nefes darlığının eklenmesi mediastinit, apse veya pnömoni gelişimine eşlik edebilir. [[K7 s. 2342]] Subkutan amfizem ve pnömotoraks da gecikmeli ortaya çıkabilir. [[K7 s. 2342]]'],
  ],
  temas: [
    ['Pron', 'Göz', 'Kornea ve retina', 'Pron hastada göz kapaklarının bantlanması veya gözün kayganlaştırılması kornea abrazyonuna karşı önlemdir. [[K7 s. 2346]] Retina iskemisini önlemek için ayrıca göz küresine dış bası olup olmadığını kontrol edin. [[K7 s. 2346]]'],
    ['Litotomi', 'Bacak', 'Fibula ve kompartman', 'Litotomide fibulanın üst dış yüzüne sürekli bası ortak peroneal siniri tehlikeye sokar. [[K7 s. 2346]] Aynı pozisyonda ekstremite kompartman sendromunu önlemek için hem dış basıyı hem de perfüzyon basıncını değerlendirin. [[K7 s. 2346]]'],
    ['Lateral dekübitus', 'Omuz ve bacak', 'Pleksus ve peroneal sinir', 'Göğüs rulosunun yerini değerlendirirken alttaki omuzun yatak basısından kurtulduğunu ve rulonun aksillaya doğrudan basmadığını kontrol edin. [[K7 s. 2344]] Bacakta ise fibula çevresindeki yüzeyel siniri sürekli basıdan koruyun. [[K7 s. 2346]]'],
    ['Oturur', 'Göz ve venler', 'Retina ve hava embolisi', 'Oturur pozisyonda göz küresine basıdan kaçınılması retina iskemisine karşı önlemdir. [[K7 s. 2346]] Aynı pozisyonda venöz hava embolisini önlemek için venöz basıncı yeterli tutmak ve açık venleri bağlamak gerekir. [[K7 s. 2346]]'],
  ],
  noropati: [
    ['Yakınma', 'Duyu veya motor kayıp', 'Muayeneyi kaydet', 'Ameliyat sonrası duyu veya hareket kusurunda her iki işlevi de değerlendirin ve kaydedin. [[K7 s. 2344]] Hastaya bu durumun genellikle geçici olduğunu açıklayın. [[K7 s. 2344]]'],
    ['Süre', 'Belirti >24 saat', 'Uzmana yönlendir', 'Yakınma 24 saati aşarsa perioperatif sinir hasarını bilen bir nörolog, fizik tedavi ve rehabilitasyon uzmanı veya el cerrahından değerlendirme isteyin. [[K7 s. 2344]]'],
    ['İnceleme', 'İletim çalışması ve EMG', 'Akut mu, kronik mi?', 'Sinir iletim çalışmaları ve elektromiyografi hasarın yeni mi kronik mi olduğunu belgelemeye yardımcı olabilir. [[K7 s. 2344–2345]] Kronik denervasyonda fibrilasyonlar görülür, akut hasarın ilk günlerinde bunlar beklenmez. [[K7 s. 2345]]'],
  ],
};
const KL27B_RESIM = {
  juguler: {resim:'img/klinik/27b-juguler.webp', boy:683, ad:'Juguler ven ve karotis kesiti', noktalar:[
    {x:277,y:361,ad:'İnternal juguler ven',metin:'Santral venöz girişimde hedefin internal juguler ven olduğunu doğrulamak için ultrason dahil birden fazla yöntem kullanılmalıdır. [[K7 s. 2333]]'},
    {x:382,y:375,ad:'Ven lümeni',metin:'Damarın doğru seçilmesiyle kateter ucunun uygun yerde olması ayrı kontrollerdir. [[K7 s. 2333]] Hat yerleştirildikten sonra ucun kalp içine uzanması veya dar açı yapması perforasyon ve tamponad açısından önem taşır. [[K7 s. 2333]]'},
    {x:661,y:367,ad:'Karotis arteri',metin:'Santral venöz erişim dosyalarında karotis ponksiyonu yaralanma nedenleri arasındadır. [[K7 s. 2333]] Karotise yanlışlıkla kanül yerleştirilmesiyle ilgili dosyalarda inme ve beyin hasarı bildirilmiştir. [[K7 s. 2333]]'},
  ]},
  cihaz: {resim:'img/klinik/27b-cihaz.webp', boy:512, ad:'Hava yolu araçları', noktalar:[
    {x:478,y:227,ad:'Endotrakeal tüp',metin:'Trakeaya yerleştirilen tüpün aşırı hareketi trakea yaralanmasının olası mekanizmalarındandır. [[K7 s. 2342]] Girişimin kolay görünmesi hasarı dışlamaz. [[K7 s. 2342]]'},
    {x:844,y:151,ad:'Trakeal tüp kafı',metin:'Kafın gereğinden fazla şişirilmesi basınç nekrozu üzerinden trakeaya zarar verebilir. [[K7 s. 2342]]'},
    {x:819,y:405,ad:'Laringeal maske',metin:'Laringeal maske yerleştirilmesi de hava yolunu yaralayabilen günlük girişimler arasındadır. [[K7 s. 2342]] Girişim sonrası yutma güçlüğü hem kendini sınırlayan hem de daha ciddi bir yaralanmanın belirtisi olabilir. [[K7 s. 2342]]'},
  ]},
  pozisyon: {resim:'img/klinik/27b-pozisyon.webp', boy:525, ad:'Lateral dekübitusta göğüs desteği', noktalar:[
    {x:515,y:407,ad:'Göğüs rulosu',metin:'Rulo aksillanın kaudalinde, göğüs kafesinin altında durmalıdır. [[K7 s. 2344]] Doğrudan aksillaya yerleştirmek brakiyal pleksusa bası yapabilir. [[K7 s. 2344]]'},
    {x:313,y:370,ad:'Altta kalan omuz',metin:'Destek, yatağın alttaki omuza yaptığı basıyı giderecek büyüklükte seçilir. [[K7 s. 2344]] Örtüler yerleştirilmeden önce son pozisyon kontrol edilir. [[K7 s. 2344]]'},
    {x:235,y:233,ad:'Baş ve boyun',metin:'Çoğu hastada baş ve boyun nötr konumda tutulmalıdır. [[K7 s. 2344]] Boyun, omuz veya aksillada gerilme ve doğrudan bası brakiyal pleksus açısından önemlidir. [[K7 s. 2346]]'},
  ]},
};
const kl27bSekil = (ad, baslik, metin) => `<figure class="viz kl27b-viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl27b_${ad}">${(KL27B_SEMA[ad] || []).map(row => '<p>'+row[row.length-1]+'</p>').join('') || KL27B_RESIM[ad].noktalar.map(n => '<p><b>'+n.ad+'.</b> '+n.metin+'</p>').join('')}</div><figcaption class="viz-cap" aria-live="polite">${metin}</figcaption></figure>`;
const kl27bNav = [
  ['olum','Ölüm ve beyin hasarı'], ['damar','Kanülasyon'], ['anne','Obstetri'], ['blok','Bölgesel anestezi'],
  ['pediatri','Çocuk'], ['mac','Ameliyathane dışı'], ['hata','Ekipman ve insan hatası'], ['hava','Hava yolu'],
  ['sinir','Nöropati'], ['poz','Pozisyon'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet'],
];
SAYFALAR['dersler/klinik/27b'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 27 · Ders 27b',
  baslik: 'Mortalite, kanülasyon, ekipman, hava yolu ve pozisyonlama/sinir yaralanmaları',
  lede: 'Kapanmış davalardaki oranları hangi paydayla okumalı? Gözden kaçan bir ekstravazasyonu, hava yolu yaralanmasını veya sinir basısını hangi bulgular düşündürür?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${kl27bNav.map(([id,ad]) => '<button type="button" data-scroll="kl27b-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl27b-olum"><h2>Ölüm ve beyin hasarı davalarında ne değişti?</h2>
<p class="intro">1975–2000 arasında incelenen 6.750 kapanmış davanın 2.613’ü beyin hasarı veya ölümle ilgiliydi ve bu sonuçların tüm davalar içindeki payı zamanla azaldı. [[K7 s. 2331]]</p>
${kl27bSekil('mortalite','Önce paydayı seçin','Her karşılaştırmada çubuklar seçilen dava grubunun yüzdesini gösterir. [[K7 s. 2331–2332]]')}
<p>Ölüm ve kalıcı beyin hasarı eğilimi, davanın kapanış yılına göre değil hasarın meydana geldiği yıla göre incelendi. [[K7 s. 2333]] Geriye dönük veri toplama 1985’te başladı ve şekilde Aralık 2003’e kadar toplanan veriler kullanıldı. [[K7 s. 2333]]</p>
<ul><li><b>Solunumsal mekanizma.</b> Zor hava yolu, özofagus entübasyonu ve beklenmedik ekstübasyon ağır sonuçlarla ilişkiliydi. [[K7 s. 2332]] Bakımın yetersiz bulunduğu dosyalarda özellikle özofagus entübasyonu, erken ekstübasyon ve yetersiz ventilasyon öne çıktı. [[K7 s. 2332]]</li>
<li><b>Kardiyovasküler mekanizma.</b> Genellikle birden fazla etken birlikte rol oynadı. [[K7 s. 2332]] 1980’lerin sonuna gelindiğinde solunumsal ve kardiyovasküler olayların ağır beyin hasarı veya ölüme katkı payları benzerdi. [[K7 s. 2332]]</li>
<li><b>Monitörden karara.</b> Solunumsal nedenlere bağlanan ölümlerin göreli azalması, puls oksimetresi ve kapnometrinin yaygınlaşmasına bağlandı. [[K7 s. 2332]] Ancak kapnogram yanlış yorumlandığında özofagus entübasyonu hâlâ atlanabilir. [[K7 s. 2332]] <a href="#/dersler/fizik/11a">Kapnogramın oluşumu ve okunması →</a></li>
<li><b>Kurtarma kararı.</b> 2019’daki zor trakeal entübasyon davaları incelemesinde klinik karar hataları sıktı. [[K7 s. 2332]] Entübe ve ventile edilemeyen hastada cerrahi hava yolu açılmasında gecikmeler sürüyordu. [[K7 s. 2332]]</li></ul>
<p>Birleşik Krallık NHS dava verilerinin 2010 analizinde hava yolu davaları diğer davalardan daha kötü sonuçlarla ve daha yüksek tazminatla ilişkiliydi. [[K7 s. 2333]] Ölümle en güçlü ilişki hava yolu girişimleri ve santral venöz kateterizasyon davalarında görüldü. [[K7 s. 2333]]</p></section>

<section class="wrap blk ders-sec" id="kl27b-damar"><h2>Kanülasyon sonrası hangi hasar aranır?</h2>
<p class="intro">Santral venöz girişimde yanlış damara girilmesi, tel embolisi ve kateter ucunun konumu önemlidir. [[K7 s. 2333]] Periferik venöz yolda davaların çoğu damar dışına kaçan sıvı veya ilaçla ilişkilidir. [[K7 s. 2333]]</p>
${kl27bSekil('juguler','Boyun kesitinde hedefi ve komşu arteri bulun','İnternal juguler ven kanülasyonu ultrason dahil birden çok yöntemle doğrulanmalıdır. [[K7 s. 2333]]')}
<h3>Santral yol</h3><p>ASA veri tabanında incelenen 6.449 davanın %1,7’si santral venöz girişimle ilgiliydi. [[K7 s. 2333]] Bu alt gruptaki davaların %47’sinde hasta ölmüştü. [[K7 s. 2333]]</p>
<ul><li><b>Tel veya kateter embolisi.</b> Hasar çoğunlukla diğer santral yol yaralanmalarından daha hafifti, fakat bakım genellikle standart altı değerlendirildi. [[K7 s. 2333]]</li>
<li><b>Perforasyon ve tamponad.</b> Hat yerleştirildikten sonra gelişen tamponad sıklıkla ölüm davasına yol açtı. [[K7 s. 2333]] 2004 analizinin yazarları işlem sonrası akciğer grafisini incelemeyi ve kalp içinde ya da dar açı yapan hatları yeniden konumlandırmayı önerdi. [[K7 s. 2333]]</li>
<li><b>Diğer yaralanmalar.</b> Karotis ponksiyonu, hemotoraks, pnömotoraks ve kan dolaşımı enfeksiyonları bildirildi. [[K7 s. 2333]] Karotise kanül yerleştirilen olgularda inme ve beyin hasarı davaya konu oldu. [[K7 s. 2333]]</li></ul>
<h3>Periferik yol</h3><p>Ayrı bir incelemede 6.849 davanın %2’si periferik damar yoluyla ilgiliydi. [[K7 s. 2333]] Bunların %91’inde periferik venöz kateterden sıvı veya ilaç ekstravazasyonu ekstremiteyi yaralamıştı. [[K7 s. 2333]] Hava embolisi, enfeksiyon ve arter spazmı veya tromboza bağlı dolaşım yetersizliği de dava nedenleriydi. [[K7 s. 2333–2334]]</p>
<p>Periferik venöz kateter davalarında en büyük hasta grubu kalp cerrahisi geçirenlerdi. [[K7 s. 2334]] Olası açıklama, kollar gövde yanına alındığında giriş yerinin anestezi ekibinin görüşünden çıkmasıdır. [[K7 s. 2334]] Radiyal arter kateterleri az sayıda davaya konu olurken femoral arter kateterleri daha büyük komplikasyonlara ve daha yüksek hukuki riske yol açabilir. [[K7 s. 2334]]</p>
<details><summary>İntravenöz kateterle ilişkili 127 dosyada bildirilen sonuçlar</summary><ul>
<li>Deri kaybı veya nekroz %28, şişlik/inflamasyon/enfeksiyon %17, sinir hasarı %17. [[K7 s. 2334]]</li>
<li>Fasyotomi skarı %16, hava embolisi %8, infiltrasyon tedavisine bağlı yanık %3. [[K7 s. 2334]]</li>
<li>Diğer sonuçlar ve temelsiz talepler ayrı ayrı %6. [[K7 s. 2334]]</li></ul></details></section>

<section class="wrap blk ders-sec" id="kl27b-anne"><h2>Obstetride hangi sonuç ölçülüyor?</h2>
<p class="intro">Anne ölümlerinin sürveyansı, doğum sırasındaki komplikasyon kayıtları ve sonuçlanmış davalar obstetrik anestezinin farklı sonuçlarını gösterir. [[K7 s. 2334–2335]]</p>
${kl27bSekil('obstetri','Veri kaynağından ölçülen sonuca','Üç kayıtta hasta grubu ve ölçülen sonuç değişir. [[K7 s. 2334–2335]]')}
<p>ABD’de anesteziyle ilişkili anne ölümü, 1979–1990’da milyon canlı doğumda 2,9 iken 1991–2002’de 1,2 olarak bildirildi. [[K7 s. 2334–2335]] Genel anestezinin daha seyrek kullanılması, epidural bupivakain dozlarının azalması, hava yolu protokol ve cihazlarının gelişmesi bu düşüşe katkıda bulunmuş olabilir. [[K7 s. 2335]] Epidural kateterden tek bolus yerine dozun bölünerek verilmesinin yaygınlaşması da olası açıklamalar arasındadır. [[K7 s. 2335]]</p>
<ul><li><b>Doğumda komplikasyon.</b> New York çalışmasında sezaryen geçirenlerde, kırsalda yaşayanlarda ve ek hastalığı olanlarda komplikasyon daha sık bildirildi. [[K7 s. 2335]] İlk sırada dural ponksiyon sonrası baş ağrısı gibi nöroaksiyel komplikasyonlar, ardından aspirasyon ve kardiyak olaylar gibi sistemik sorunlar vardı. [[K7 s. 2335]] Doz uygulama hataları ve istemsiz doz aşımı da bildirildi. [[K7 s. 2335]]</li>
<li><b>Yenidoğanın sonucu.</b> Anestezinin katkısı olduğu düşünülen olgularda gecikme, iletişim eksikliği ve yetersiz bakım kötü sonuçla ilişkilendirildi. [[K7 s. 2335]] Acil sezaryende nöroaksiyel bloğu sağlamak için girişimleri uzatmak fetüse zarar verebilir. [[K7 s. 2335]] Doğumun aciliyeti konusunda obstetrisyen ve anestezist arasındaki iletişim eksikliğinin yenidoğan ölümü ve beyin hasarına katkıda bulunduğu düşünüldü. [[K7 s. 2335]]</li>
<li><b>Annenin sonucu.</b> Anne ölümü davalarında zor hava yolu, kanama ve yüksek nöroaksiyel blok bildirildi. [[K7 s. 2335]] 2019 incelemesinde anne ölümü veya beyin hasarı davaları arasında ödeme olasılığı en yüksek nedenler yüksek blok, embolik olaylar ve başarısız entübasyondu. [[K7 s. 2336]]</li>
<li><b>Doğum sonrası sinir hasarı.</b> Obstetrik anestezide en sık dava konusu rejyonal anestezi sonrası sinir hasarıydı. [[K7 s. 2335]] Nöroaksiyel anestezi veya analjezinin yanı sıra doğumun kendisi de neden olabileceğinden erken nöroloji görüşü önerilir. [[K7 s. 2335–2336]] İçeride kalan epidural kateter parçaları da davalara konu olmuştur. [[K7 s. 2335]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl27b-blok"><h2>Bölgesel anesteziden sonra hasarın kaynağı</h2>
<p class="intro">Periferik blokla ilişkili davaların çoğunda yaralanma geçiciydi; rejyonal anesteziyle ilişkili ağır yaralanmalarda ise kardiyak arrest ve epidural hematom öne çıkıyordu. [[K7 s. 2336]]</p>
${kl27bSekil('bolgesel','Periferik blok dosyalarında sonuca göre dağılım','Yüzdeler periferik sinir bloğu ile ilgili davaları tanımlar. [[K7 s. 2336]]')}
<p>Obstetrik ve obstetrik dışı hastalarda nöroaksiyel hematom, hastanın kendi koagülopatisiyle veya tedaviye bağlı pıhtılaşma bozukluğuyla ilişkiliydi. [[K7 s. 2336]] Bir incelemede her iki gruptaki ölüm veya beyin hasarı davalarının yaklaşık üçte birine nöroaksiyel anesteziyle ilişkili kardiyak arrest katkıda bulunmuştu. [[K7 s. 2336]] İstemsiz intravenöz enjeksiyon ve lokal anestezik toksisitesi de bu ağır sonuçlara yol açan nedenler arasındaydı. [[K7 s. 2336]]</p>
<h3>Ameliyat sonrası nöropati nasıl yorumlanır?</h3>
<ul><li><b>Sıklık ve yatkınlık.</b> Sinir hasarı anesteziyle ilgili davaların üçüncü en sık nedenidir. [[K7 s. 2336]] Hasta kayıtları ve dava verilerini geriye dönük inceleyen çalışmada 380.680 hastanın 112’sinde (%0,03) perioperatif sinir hasarı saptandı. [[K7 s. 2336]] Hipertansiyon, diyabet ve sigara kullanımı daha yüksek riskle ilişkiliydi. [[K7 s. 2336]]</li>
<li><b>Mekanizma.</b> Bası, gerilme, iskemi, başka bir travma veya belirlenemeyen bir neden rol oynayabilir. [[K7 s. 2336]] Uygunsuz pozisyon bası ve iskemiye yol açabilir, ancak spinal anestezi sırasında uyanık hastalarda bile üst ekstremite yaralanması bildirilmiştir. [[K7 s. 2336]]</li>
<li><b>Zamanlama.</b> Birçok periferik sinir hasarında belirtiler ameliyat ve anesteziden 48 saatten daha uzun süre sonra ortaya çıkar. [[K7 s. 2336–2337]] Bazı hasarlar hasta ameliyathaneden çıktıktan sonra gelişmiş olabilir. [[K7 s. 2336–2337]]</li>
<li><b>Bakım değerlendirmesi.</b> ASA kayıtlarında ulnar sinir hasarı olan hastalarda bakımın yetersiz bulunduğu dosya azdı. [[K7 s. 2336]] Genel anestezi sonrası periferik sinir hasarına ilişkin 2018 incelemesinde olguların yaklaşık yarısında neden saptanamadı, %91’inde bakım uygun bulundu. [[K7 s. 2337]] İskemi, inflamasyon, genetik yatkınlık ve çift ezilme (“double crush”) olası katkılardır. [[K7 s. 2337]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl27b-pediatri"><h2>Çocukta dava kayıtlarından arrest kayıtlarına</h2>
<p class="intro">1973–2000 arasındaki 16 yaş altı çocuklara ait 532 davanın 2007 incelemesinde, üç on yıl içinde ölüm ve beyin hasarı davalarının payı azaldı. [[K7 s. 2337]]</p>
${kl27bSekil('cocuk','Hangi olayın payı azaldı?','İlk iki görünüm dava dosyalarına, son görünüm pediatrik arrest kayıtlarına dayanır. [[K7 s. 2337–2338]]')}
<p>Ölüm ve beyin hasarı, paylarındaki azalmaya karşın dava açılan başlıca ağır sonuçlardı. [[K7 s. 2337]] 1990’larda kardiyovasküler olaylar da solunumsal olaylarla birlikte pediatrik davaların önde gelen nedenleri arasındaydı. [[K7 s. 2337]] Daha iyi monitörizasyon ve yeni hava yolu teknikleri, davaya yol açan solunumsal olayların azalmasına katkıda bulunmuş olabilir. [[K7 s. 2337]] ASA fiziksel durum sınıfı 3, 4 veya 5 olan çocuklarda ölüm veya beyin hasarı nedeniyle dava açılma olasılığı daha yüksekti. [[K7 s. 2337]]</p>
<h3>Arrestin mekanizması ve zamanı</h3><p>Yaklaşık 80 Kuzey Amerika merkezinden veri alan Pediatrik Perioperatif Kardiyak Arrest Kaydı’na 1998–2004 arasında 193 arrest bildirildi. [[K7 s. 2338]]</p>
<ul><li><b>Kardiyovasküler (%41).</b> En sık arrest grubuydu; bu grupta hipovolemi ve hiperkalemi önde geliyordu. [[K7 s. 2338]] Kardiyovasküler nedenli arrestler en sık ameliyat sırasında gerçekleşti. [[K7 s. 2338]] Santral venöz kateter takılırken gelişen damar yaralanması da bazı arrestlere katkıda bulundu. [[K7 s. 2338]]</li>
<li><b>Solunumsal (%27).</b> En sık eşlik eden olay laringospazmdı; bu arrestler daha çok cerrahiden sonra görüldü. [[K7 s. 2338]]</li>
<li><b>Konjenital kalp hastalığı.</b> Bu çocuklarda perioperatif arrestin kardiyovasküler nedenli olma olasılığı daha yüksekti. [[K7 s. 2338–2339]] Özellikle tek ventrikül, ayrıca aort darlığı ve kardiyomiyopati artmış arrest riskiyle ilişkiliydi. [[K7 s. 2339]]</li>
<li><b>Obezite ve uyku apnesi.</b> Cerrahiye gelen obez çocuklarda obstrüktif uyku apnesi, opioidlere duyarlılık ve solunum arresti riski özellikle önemlidir. [[K7 s. 2339]] Uyku apnesi riski taşıyan çocuklarda tonsillektomi sonrasında ölüm ve nörolojik hasar bildirilmiştir. [[K7 s. 2339]] Perioperatif apneye bağlı ölümü önlemek için riskli çocuklarda postoperatif izlem uzatılmalıdır. [[K7 s. 2339]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl27b-mac"><h2>Ameliyathane dışında ve monitörize bakımda risk</h2>
<p class="intro">Ameliyathane dışı anestezi davalarının %54’ü ölümle ilgiliydi; ameliyathane içindeki davalarda bu oran %29’du. [[K7 s. 2339]]</p>
${kl27bSekil('bakim','Sedasyon ve yangın dosyalarını ayırın','Monitörize bakım sırasında solunum arresti de cerrahi yangına bağlı yanık da davaya yol açmıştır. [[K7 s. 2339]]')}
<p>Ameliyathane dışı davaların en sık geldiği yerler endoskopi ünitesi ve kardiyak kateterizasyon laboratuvarıydı. [[K7 s. 2339]] Bu dosyalarda en sık kullanılan teknik monitörize anestezi bakımıydı ve yaralanmaların büyük çoğunluğundan solunumsal olaylar sorumluydu. [[K7 s. 2339]]</p></section>

<section class="wrap blk ders-sec" id="kl27b-hata"><h2>Ekipman, ilaç ve insan hatası</h2>
<p class="intro">Gaz sunum sistemlerine ilişkin 72 davada ekipmanın yanlış kullanımı teknik arızadan üç kat sıktı ve ağır yaralanmayla ilişkiliydi. [[K7 s. 2340]]</p>
${kl27bSekil('ekipman','Hata zincirini hangi aşamada kesebilirsiniz?','İş istasyonunun kontrolünden bakımın devrine kadar her aşamada farklı bir hata kaynağı vardır. [[K7 s. 2340–2341]]')}
<p>Gaz sunumu davaları zaman içinde azalarak 2000’li yıllarda tüm davaların yalnız %1’ini oluşturdu. [[K7 s. 2340]] Ölümle sonuçlanan birçok olayda rastlantısal koşullar, hatalı kararlar ve teknik hatalar art arda gelerek bir kaza zinciri oluşturur. [[K7 s. 2340]] Fiksasyon hatasında kişi daha az önemli bir soruna veya yanlış bir çözüme odaklanırken asıl kritik sorunu gözden kaçırır. [[K7 s. 2340]]</p>
<h3>Hangi koşullar hata olasılığını artırır?</h3><ul>
<li><b>Hazırlık eksikliği.</b> Cihaz kontrolünün veya ameliyat öncesi değerlendirmenin atlanması, acele, dikkatsizlik ve işi yetiştirme baskısı. [[K7 s. 2341]]</li>
<li><b>Deneyim ve eğitim eksikliği.</b> Anestezi tekniğine veya kullanılan ekipmana yabancı olma. [[K7 s. 2341]]</li>
<li><b>Çalışma ortamı.</b> Cerrahi alanı görememe veya cerrahi ekiple iletişimin yetersiz kalması. [[K7 s. 2341]]</li>
<li><b>Fiziksel ve duygusal etkenler.</b> Yorgunluk veya kişisel sorunların dikkati dağıtması. [[K7 s. 2341]]</li></ul>
<p>Hastanede yatan hastalara verilen ilaç dozlarının %20’ye kadarının hatalı olabileceği öne sürülmüştür. [[K7 s. 2340]] ASA dava verisinde ise dosyaların %4’ü ilaç uygulama hatalarıyla ilgilidir. [[K7 s. 2340]] En sık yanlış doz veya enjektörlerin karışmasıyla yanlış ilacın uygulanması bildirilmiş, özellikle istemsiz adrenalin uygulaması tehlikeli bulunmuştur. [[K7 s. 2340]]</p>
<p>Barkodlu etiketlerin taranması ilaç hatalarını azaltabilir. [[K7 s. 2341]] Anestezi uygulanan alanlardaki protokoller ve algoritmalar işlem öncesi kontrol listelerinin kullanımını, olumsuz olaylara verilen yanıtın standardizasyonunu ve bakım devrinde hataların azaltılmasını destekler. [[K7 s. 2341]]</p></section>

<section class="wrap blk ders-sec" id="kl27b-hava"><h2>Hava yolu girişiminden sonra hangi yakınma önemlidir?</h2>
<p class="intro">Boğaz ağrısı ve yutma güçlüğü çoğunlukla kendiliğinden geçer, ancak bazen daha ağır bir yaralanmanın özgül olmayan ilk belirtileridir. [[K7 s. 2342]]</p>
${kl27bSekil('cihaz','Tüp, kaf ve laringeal maskeyi ayırt edin','Endotrakeal tüp ve laringeal maske yerleştirilirken hava yolu yaralanabilir. [[K7 s. 2342]]')}
<p>Özellikle stileli endotrakeal tüplerin yanı sıra oral veya nazal hava yolları, mide sondaları, transözofageal ekokardiyografi probları, özofagus bujileri ve acil hava yolu girişimleri de travma riski taşır. [[K7 s. 2342]]</p>
<ul><li><b>Dişler.</b> En sık kalıcı hava yolu yaralanması diş travmasıdır. [[K7 s. 2342]] 600.000 cerrahi girişimin incelendiği seride diş hekimi müdahalesi ve onarım gerektiren yaralanma yaklaşık 4.500 girişimde bir görüldü. [[K7 s. 2342]] Çoğu olgu laringoskopi ve entübasyonla ilişkiliydi; en sık üst kesici dişler yaralandı. [[K7 s. 2342]]</li>
<li><b>Ön değerlendirme.</b> Trakeal entübasyon, dişlerin önceden kötü durumda olması ve zor hava yolu özellikleri diş travması riskini artırır. [[K7 s. 2342]] Boyun hareket kısıtlılığı, geçirilmiş baş-boyun cerrahisi, kraniyofasiyal anomali ve zor entübasyon öyküsü sorgulanır. [[K7 s. 2342]] Dişlerin ve yapılmış diş tedavilerinin durumu belgelenmeli, ASA zor hava yolu algoritması her anestezi alanında hemen erişilebilir olmalıdır. [[K7 s. 2342]]</li>
<li><b>Larenks ve trakea.</b> Vokal kord paralizisi, granülom ve aritenoid çıkığı larenks yaralanmaları arasındadır. [[K7 s. 2342]] Trakea yaralanmalarının çoğu acil cerrahi trakeotomiyle, az bir kısmı entübasyonla ilişkiliydi; bazı entübasyonlar kolay ve olağan görünmüştü. [[K7 s. 2342]] Tüpün trakeada aşırı hareketi ve kafın aşırı şişirilmesiyle gelişen basınç nekrozu olası mekanizmalardır. [[K7 s. 2342]]</li>
<li><b>Farinks ve özofagus.</b> Zor entübasyon, 60 yaş üzeri ve kadın cinsiyet faringoözofageal perforasyonla ilişkilidir. [[K7 s. 2342]] Trakea perforasyonunda olduğu gibi belirti ve bulgular gecikebilir. [[K7 s. 2342]] Boğaz veya boyun ağrısı ve öksürüğü, mediastinit, apse ya da pnömoni geliştikçe ateş, disfaji ve dispne izleyebilir. [[K7 s. 2342]]</li></ul>
${kl27bSekil('perforasyon','Girişimden sonra bulguların seyrini izleyin','Perforasyonda belirtiler gecikebilir. [[K7 s. 2342]]')}
<p>Gecikmiş subkutan amfizem veya pnömotoraks, beklenmeyen ateş ve sepsis özofagus perforasyonunu düşündürür. [[K7 s. 2342]] İncelenen 13 hastanın 5’inde perforasyon ölüme katkıda bulunmuş, başka bildirimlerde mortalite %50’ye kadar çıkmıştır. [[K7 s. 2342]] Trakea veya özofagus rüptürü ciddi davalara yol açar; tekrarlanan başarısız hava yolu girişimlerinden sonra mediastiniti erken düşünmek hasarı sınırlamak için en iyi fırsattır. [[K7 s. 2333]] Erken tanı ve tedavi daha iyi sonuçla ilişkilidir. [[K7 s. 2342]]</p></section>

<section class="wrap blk ders-sec" id="kl27b-sinir"><h2>Ulnar nöropati ve gecikmiş yakınma</h2>
<p class="intro">Periferik sinirler arasında en sık ulnar sinir yaralanır; ilk belirtiler sıklıkla cerrahiden 24 saatten daha sonra fark edilir. [[K7 s. 2343]]</p>
${kl27bSekil('noropati','Yeni yakınmadan uzman değerlendirmesine','Belirtinin süresi ve duyu-motor muayene, ameliyat sonrası değerlendirmeye yön verir. [[K7 s. 2344–2345]]')}
<p>Bir milyondan fazla hastanın geriye dönük incelemesinde üç aydan uzun süren ulnar nöropati yaklaşık 2.700 hastada bir görüldü. [[K7 s. 2343]] Erkek cinsiyet, 14 günden uzun yatış, çok zayıf veya obez vücut yapısı riskle ilişkiliydi. [[K7 s. 2343]] Hastaların yarısından fazlası bir yıl içinde duyu ve motor işlevlerini tamamen geri kazandı. [[K7 s. 2343]]</p>
<ul><li><b>Teknik.</b> Anestezi tekniği risk etkeni olarak saptanmadı; olguların %25’i monitörize bakım veya alt ekstremiteye yönelik rejyonal anestezi almıştı. [[K7 s. 2343]]</li>
<li><b>Dirsek.</b> Önkol pronasyondayken ulnar sinir kübital tünelde dış basıya uğrayabilir; supinasyon bu basıyı önler. [[K7 s. 2343]] Dirseğe ek ped konduğu belgelenen çok sayıda hastada da ulnar nöropati bildirilmiştir. [[K7 s. 2343]]</li>
<li><b>Basıya yatkın bölgeler.</b> Dış basınç sinirin perfüzyonunu ve hücresel bütünlüğünü bozarak ödem, iskemi ve nekroza yol açabilir. [[K7 s. 2344]] Kapalı bir kompartmandan geçen veya fibula çevresindeki peroneal sinir gibi yüzeyel seyreden sinirler özellikle duyarlıdır. [[K7 s. 2344]]</li>
<li><b>Alt ekstremite.</b> Yüksek litotomi veya litotominin iki saatten uzun sürmesi, özellikle peroneal nöropatiyle ilişkilidir. [[K7 s. 2344]] Hipotansiyon, zayıf vücut yapısı, ileri yaş, damar hastalığı, diyabet ve sigara diğer risk etkenleridir. [[K7 s. 2344]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl27b-poz"><h2>Pozisyon verirken hangi bölgeyi korursunuz?</h2>
<p class="intro">Hasta ağrıya yanıt olarak hareket edemediğinde kısa süre tolere edilen bir pozisyon bile zamanla hasara yol açabilir. [[K7 s. 2345]]</p>
${kl27bSekil('pozisyon','Yan yatan hastada göğüs rulosunun yeri','Lateral dekübitusta göğüs rulosu alttaki omuz ve brakiyal pleksus üzerindeki basıyı azaltmak için kullanılır. [[K7 s. 2344]]')}
<p>Hastalık, pozisyon değişikliğine verilen fizyolojik yanıtı belirginleştirebilir; genel ve rejyonal anestezi kardiyovasküler dengelemeyi sınırlayabilir. [[K7 s. 2345]] Her iki teknik de koruyucu refleksleri ortadan kaldırarak hastayı yaralanmaya açık bırakır. [[K7 s. 2345]]</p>
<ul><li><b>İndüksiyondan önce.</b> Preanestezik görüşmede postür kısıtlılıklarını değerlendirin ve bazı periferik nöropatilerin tüm önlemlere rağmen gelişebileceğini onam görüşmesinde anlatın. [[K7 s. 2344–2345]] Kontraktür veya başka esneklik kısıtlılığı varsa, uygun olduğunda hasta uyanıkken pozisyonu deneyerek rahatsızlık duyup duymadığını sorun. [[K7 s. 2344–2345]]</li>
<li><b>Örtmeden önce.</b> Son pozisyonu kontrol edin, çoğu durumda baş ve boynu nötr tutun. [[K7 s. 2344]] Eklemleri son fleksiyon veya ekstansiyon derecesine zorlamayın. [[K7 s. 2345]] Olanaklıysa dik Trendelenburg’dan ve bu pozisyonda kullanılan omuz desteklerinden kaçının. [[K7 s. 2344]] Omuz abdüksiyonunu ve dış rotasyonunu sınırlayın, kolu 90°’den fazla açmayın. [[K7 s. 2344]]</li>
<li><b>Temas noktaları.</b> Sinirlerin, kemik çıkıntılarının, masa ve eklentileriyle temas edebilecek bölgelerin altını yastıklayın. [[K7 s. 2344–2345]] Diz, ayak bileği ve topuğa sürekli dış bası olmamalıdır. [[K7 s. 2344]] Pozisyon ve kullanılan pedler kayda geçirilmelidir. [[K7 s. 2344]]</li>
<li><b>Yeniden pozisyon verirken.</b> Monitörlerin bağlantısı sıkça geçici olarak ayrılır; bu sırada hemodinamik bozulma veya hipoventilasyon fark edilmeyebilir. [[K7 s. 2345]]</li></ul>
${kl27bSekil('temas','Pozisyonu seçip riskli temas bölgesini bulun','Kontrol edilecek sinir, organ veya dolaşım riski pozisyona göre değişir. [[K7 s. 2344–2346]]')}
<h3>Pozisyona göre komplikasyon ve korunma</h3>
<div class="kl27b-tablo"><table><thead><tr><th scope="col">Risk ve pozisyon</th><th scope="col">Kontrol edilecek nokta</th></tr></thead><tbody>
<tr><th scope="row">Venöz hava embolisi · oturur, pron, ters Trendelenburg</th><td>Yeterli venöz basıncı koruyun, açık venleri bağlayın. [[K7 s. 2346]]</td></tr>
<tr><th scope="row">Alopesi · supin, litotomi, Trendelenburg</th><td>Uzun süreli hipotansiyondan kaçının, başa ped koyun ve ara sıra başın yönünü değiştirin. [[K7 s. 2346]]</td></tr>
<tr><th scope="row">Sırt ağrısı · her pozisyon</th><td>Beli destekleyin, ped kullanın ve kalçaya hafif fleksiyon verin. [[K7 s. 2346]]</td></tr>
<tr><th scope="row">Ekstremite kompartman sendromu · özellikle litotomi</th><td>Perfüzyon basıncını koruyun ve dış basıyı giderin. [[K7 s. 2346]]</td></tr>
<tr><th scope="row">Kornea abrazyonu · her pozisyon, özellikle pron</th><td>Göz kapaklarını bantlayın veya gözü kayganlaştırın. [[K7 s. 2346]]</td></tr>
<tr><th scope="row">Parmak amputasyonu · her pozisyon</th><td>Masayı yeniden ayarlamadan önce dışarı taşan, ezilme riski taşıyan parmakları kontrol edin. [[K7 s. 2345–2346]]</td></tr>
<tr><th scope="row">Brakiyal pleksus · her pozisyon</th><td>Boyun, omuz ve aksillada gerilme veya doğrudan basıyı önleyin. [[K7 s. 2346]]</td></tr>
<tr><th scope="row">Ortak peroneal sinir · litotomi, lateral dekübitus</th><td>Fibulanın proksimal dış yüzünde sürekli basıyı önleyin. [[K7 s. 2346]]</td></tr>
<tr><th scope="row">Radiyal sinir · her pozisyon</th><td>Humerusun dış yüzüne basıdan kaçının. [[K7 s. 2346]]</td></tr>
<tr><th scope="row">Ulnar sinir · her pozisyon</th><td>Ulnar oluk üzerinde sürekli basıyı önleyin. [[K7 s. 2346]]</td></tr>
<tr><th scope="row">Retina iskemisi · pron, oturur</th><td>Göz küresine sürekli bası körlüğe yol açabilir; gözü basıdan koruyun. [[K7 s. 2345–2346]]</td></tr>
<tr><th scope="row">Deri nekrozu · her pozisyon</th><td>Kemik çıkıntıları üzerinde sürekli basıdan kaçının. [[K7 s. 2346]]</td></tr>
</tbody></table></div>
<p><b>Kompartman basıncı neden yükselir?</b> Damar ponksiyonundan sonra kapalı alana kanama veya venöz çıkışın uzun süre engellenmesi, özellikle hipotansiyon da varsa kompartman sendromuna yol açabilir. [[K7 s. 2346]] Ağır olgularda basınç giderilmezse kas nekrozu, miyoglobinüri ve böbrek hasarı gelişebilir. [[K7 s. 2346]] Cerrahi dekompresyon ekstremitede fasyotomi, abdominal kompartmanda laparotomi ile sağlanır. [[K7 s. 2346]]</p></section>

<section class="wrap blk ders-sec" id="kl27b-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl27b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl27b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl27b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl27b-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Tekrarlanan başarısız hava yolu girişimlerinin ardından boğaz ve boyun ağrısını, daha sonra ateş ve yutma güçlüğünü değerlendirmeniz isteniyor. [[K7 s. 2333]] [[K7 s. 2342]] Hangi yaralanmayı düşünür, hangi bulgularla gerekçelendirirsiniz?</p></div>
<details open><summary>Cevap iskeleti</summary><ol><li>Başlangıçtaki boğaz ağrısı özgül değildir; girişim öyküsü ve gecikmiş belirtiler faringoözofageal perforasyon ve mediastiniti düşündürür. [[K7 s. 2333]] [[K7 s. 2342]]</li>
<li>Subkutan amfizem, pnömotoraks, beklenmeyen ateş veya sepsis perforasyonla uyumludur. [[K7 s. 2342]] Disfaji ve dispneye mediastinit, apse veya pnömoni eşlik edebilir. [[K7 s. 2342]]</li>
<li>Tekrarlanan girişimlerden sonra mediastiniti erken düşünmek gerekir; perforasyonda erken tanı ve tedavi daha iyi sonuçla ilişkilidir. [[K7 s. 2333]] [[K7 s. 2342]]</li></ol></details>
<p><b>Çizin/Anlatın.</b> İlk yakınmaları, geciken bulguları ve olası komplikasyonları zaman sırasıyla gösterin. [[K7 s. 2342]]</p>
<h3>Ek sorular</h3><ul><li>Kolay görünen entübasyon sonrası trakea yaralanmasını hangi iki mekanizma açıklayabilir? [[K7 s. 2342]]</li><li>Bir sonraki anestezi öncesinde diş durumunu ve zor hava yolu riskini nasıl belgelersiniz? [[K7 s. 2342]]</li><li>Entübasyon ve ventilasyonun sağlanamadığı olgularda dava incelemeleri hangi kararda gecikme saptamıştır? [[K7 s. 2332]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl27b-ozet"><h2>Özet</h2><ul>
<li>Ağır hasarda monitör verisini doğru yorumlamak ve cerrahi hava yolu kararında gecikmeyi fark etmek önemlidir. [[K7 s. 2332]]</li>
<li>Santral girişimde damarı doğrulayın, periferik hatta ekstremiteyi ekstravazasyon açısından değerlendirin. [[K7 s. 2333–2334]]</li>
<li>Hastayı, monitörleri, cerrahi alanı ve pozisyonu düzenli olarak yeniden değerlendirin. [[K7 s. 2341]]</li>
<li>Yeni nöropatide duyu ve motor işlevi kaydedin; belirtiler 24 saati aşarsa uzman değerlendirmesi isteyin. [[K7 s. 2344]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="27b"></div>
<nav class="kl27b-gecis" aria-label="Ders geçişi"><a href="#/dersler/klinik/27a">← Adli yönler, ASA kapalı dava analizi ve istenmeyen anestezi sonuçları</a><a href="#/dersler/klinik/27c">Sonraki: Anestezi altında farkındalık, görme kaybı (POVL), spinal arrest ve anafilaksi →</a></nav></section>`
};
