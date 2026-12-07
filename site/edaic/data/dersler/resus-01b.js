VERI.sorular = VERI.sorular || {};
VERI.sorular['rs01b-1'] = {
  no: 1, kok: 'Kanayan travma hastasında ameliyathanenin öncelikleri', kagit: 'Paper B · Resüsitasyon', kaynak: '[[K7 s. 1545–1548]]',
  onermeler: [
    {t:'Basınçlı kan infüzyonuna elverişli periferik yol varsa santral kateter yine de zorunludur.', d:false, n:'Yeterli akım sağlanıyorsa mevcut periferik yollar kullanılabilir. [[K7 s. 1545]]'},
    {t:'Kemik içi infüzyonda ilik direncini aşmak için basınç gerekir.', d:true, n:'Yalnız yerçekimi, kemik iliğinin akıma direncini yenmeye yetmez. [[K7 s. 1546]]'},
    {t:'Masif transfüzyonda trombositler de diğer sıvılar gibi ısıtılır.', d:false, n:'Kitap trombositleri ısıtmanın dışında tutar. [[K7 s. 1546]]'},
    {t:'Arter kanülasyonu güçse kanama kontrolü için insizyon geciktirilir.', d:false, n:'Hemostaz önceliklidir ve transfüzyonla basınç düzeldikçe arter girişimi kolaylaşabilir. [[K7 s. 1547]]'},
    {t:'Hasar kontrol laparotomisinde bağırsak devamlılığı sonraki ameliyata bırakılabilir.', d:true, n:'Bağırsağı hasta stabil olana kadar ayrık bırakmak kontaminasyonu ve ameliyat süresini azaltır; devamlılık planlı ikinci ameliyatta sağlanır. [[K7 s. 1547–1548]]'}
  ]
};
VERI.sorular['rs01b-2'] = {
  no:2, kok:'Beyin travmasında lezyon ve perfüzyon', kagit:'Paper B · Resüsitasyon', kaynak:'[[K7 s. 1549–1552]]',
  onermeler:[
    {t:'Subdural hematomda orta hat kayması hematomun boyutunu aşabilir.', d:true, n:'Ödem veya alttaki intraserebral kanama ek kitle etkisi yaratabilir. [[K7 s. 1549]]'},
    {t:'Epidural hematomda arka çukur için bildirilen dekompresyon hacmi supratentoryal eşikten daha düşüktür.', d:true, n:'Kitap infratentoryal bölge için >10 mL, supratentoryal bölge için >30 mL verir. [[K7 s. 1549]]'},
    {t:'Diffüz nöronal hasarın yaygınlığı ilk değerlendirmede her zaman belirgindir.', d:false, n:'Hasarın boyutu seri manyetik rezonans incelemelerinde ortaya çıkabilir. [[K7 s. 1550]]'},
    {t:'Aynı ortalama arter basıncında intrakraniyal basınç artarsa serebral perfüzyon basıncı düşer.', d:true, n:'Serebral perfüzyon basıncı, ortalama arter basıncı ile intrakraniyal basıncın farkıdır. [[K7 s. 1551]]'},
    {t:'Kanayan ve hipotansif hastada hiperventilasyon serebral iskemi riskini azaltır.', d:false, n:'Vazokonstriksiyon serebral kan akımını daha da azaltabileceğinden normotansiyon sağlanana kadar hiperventilasyondan kaçınılır. [[K7 s. 1552]]'}
  ]
};
VERI.sorular['rs01b-3'] = {
  no:3, kok:'Omurga ve omurilik yaralanması', kagit:'Paper B · Resüsitasyon', kaynak:'[[K7 s. 1553–1555]]',
  onermeler:[
    {t:'Omurganın instabil sayılması için üç kolonun da bozulması gerekir.', d:false, n:'İki kolonun bozulması instabilite için yeterlidir. [[K7 s. 1553]]'},
    {t:'Bilateral kalkaneus kırığı torakolomber omurganın incelenmesini gerektirir.', d:true, n:'Bu kırık örüntüsüne omurga kırığı eşlik etme olasılığı artar. [[K7 s. 1554]]'},
    {t:'Yüksek torakal lezyondan sonraki belirgin bradikardi T1–T4 işlev kaybıyla ilişkili olabilir.', d:true, n:'Kalp hızını artıran sempatik etkinliğin bozulması 24–48 saat sonra belirgin bradikardiyle kendini gösterebilir. [[K7 s. 1554]]'},
    {t:'İzole penetran servikal yaralanmada boyunluk trakea deviasyonunu fark etmeyi güçleştirebilir.', d:true, n:'Boyunluk, hava yolu tehdidini haber veren şişliği ve trakea deviasyonunu örtebilir. [[K7 s. 1555]]'},
    {t:'Omurilik yaralanmasında hipotansiyondan kaçınma gereği ameliyat sonrasında da sürer.', d:true, n:'Perfüzyonun korunması indüksiyonu, cerrahi stabilizasyonu ve ameliyat sonrasını kapsar. [[K7 s. 1555]]'}
  ]
};

// Seçenek, klinik bulgu, ara basamak, sonuç ve kaynaklı okuma metni.
const RS01B_DALLAR = {
  izlem: [
    ['Uyanık hasta','Bilinç açık, hasta uyanık','Seri klinik değerlendirme','İnvaziv izlem gerekmiyor','Önce hastanın uyanıklığını ve nörolojik muayenenin izlenebilirliğini değerlendirin. [[K7 s. 1551]] Ardışık değerlendirmelerde bozulma saptanırsa ya da intrakraniyal basıncın yükselme riski artarsa monitör gereksinimini yeniden ele alın. [[K7 s. 1551]]'],
    ['Anormal BT','Resüsitasyon sonrası GKS ≤8','Başvuru BT’si anormal','İKB izlemi endikasyonu','Ağır kafa travmasını tanımlayan GKS değerinin hangi anda ölçüldüğüne dikkat edin. [[K7 s. 1551]] Tablo, kardiyopulmoner resüsitasyondan sonraki puanı kullanır ve anormal başvuru BT’si varsa ek yaş veya postür ölçütü aramaz. [[K7 s. 1551]]'],
    ['Normal BT','Resüsitasyon sonrası GKS ≤8','Ek risk bulgularını say','En az iki bulgu ile izlem','Başvuru BT’sinin normal olması bu dalı kapatmaz. [[K7 s. 1551]] Kitabın tablosunda yaş, sistolik basınç ve motor postür birlikte değerlendirilir, bunlardan en az ikisi varsa izlem endikasyonu karşılanır. [[K7 s. 1551]] Basınç ölçütü baskı düzeltmesiyle birlikte okunmalıdır. [[K7 s. 1551]]'],
    ['Kanama diyatezi','Travmaya bağlı kanama eğilimi','İnvaziv girişimi değerlendir','Kitap monitörden kaçınır','İKB yüksekliğinden kuşkulanmak ile güvenle invaziv monitör yerleştirebilmek ayrı kararlardır. [[K7 s. 1551]] Kitap, travma sonrası kanama diyatezini ve tedavi amaçlı antikoagülasyonu monitör yerleştirmeye engel durumlar arasında sayar. [[K7 s. 1551]]']
  ],
  ikinci: [
    ['Servikal grafi','Künt hızlanma–yavaşlama','Servikal omurga ve T1 üstü','Hizalanmayı kontrol et','Lateral grafi yorumlanırken önce en alt düzeyin görüntüye girip girmediğini kontrol edin. [[K7 s. 1553]] Kitaptaki saptama oranı (önemli servikal anormalliklerin %85–90’ı), T1 üst sınırına kadar bütün servikal omurganın görülebildiği incelemeye aittir. [[K7 s. 1553]]'],
    ['Omurga kırığı','Bir omurga kırığı bulundu','Diğer düzeyleri değerlendir','İkinci kırık %10–15','Kırık saptandığında yalnız bu düzeyin yapısını ve dizilimini değerlendirmek eşlik eden kırığı gözden kaçırabilir. [[K7 s. 1553]] Genel omurga kırığı grubunda ikinci kırık için bildirilen yüzde ile torakolomber yaralanmalarda kaudalde kırık olasılığını ayrı okuyun. [[K7 s. 1553–1554]]'],
    ['Torakolomber kırık','Torakolomber yaralanma','İlk lezyonun kaudaline bak','İkinci kırık olasılığı %40','Fleksiyon yükünün en sık etkilediği bölge T11 ile L3 arasındadır. [[K7 s. 1553]] Buradaki %40, ilk torakolomber yaralanmadan daha aşağıda başka bir kırık bulunması olasılığını anlatır. [[K7 s. 1553–1554]]'],
    ['Kalkaneus kırıkları','İki kalkaneusta kırık','Torakolomber alanı incele','Eşlik eden omurga kırığını ara','Her iki topuk kemiğinde kırık görülmesi omurga kırığı olasılığını artıran bir yaralanma örüntüsüdür. [[K7 s. 1554]] Torakolomber bölgeyi ayrıntılı değerlendirmek için önce omurgada bir kırığın gösterilmesi gerekmez. [[K7 s. 1554]]']
  ],
  kanama: [
    ['Ara ver','Derin hipotansiyon','Bası veya tampon','Transfüzyona zaman kazan','Cerrah kanayan alana bası yaparken ya da tampon yerleştirirken transfüzyon sürer. [[K7 s. 1548]] Kitabın bu kısa ara için tarif ettiği kabul edilebilir sistolik basınç 80–90 mmHg’dir. [[K7 s. 1548]]'],
    ['Basınç düzelmedi','Tampona karşın hipotansiyon','Aorta doğrudan bası','Dolumu yeniden değerlendir','Yumuşak aorta ağır hipovolemiyi düşündürür. [[K7 s. 1548]] Transfüzyon sırasında aortun yeniden gergin ve pulsatil hâle gelmesi dolaşan hacmin daha yeterli olduğunu düşündürür. [[K7 s. 1548]] Kısa süreli bradikardi veya asistoli görülebilir. [[K7 s. 1548]]'],
    ['Odak erişilemiyor','Perfüzyon sürdürülemiyor','Cerrahiye ara ve tampon','Girişimsel radyoloji','Cerrah ve anestezi ekibi, ameliyatla ulaşılamayan kanama odağının kateter yoluyla tedavisi için hastanın girişimsel radyolojiye taşınıp taşınamayacağına birlikte karar verir. [[K7 s. 1548]]'],
    ['Fizyoloji bozuk','Perfüzyon sürdürülemiyor','Cerrahiye ara ve tampon','Yoğun bakım','Diğer seçenek, hastayı yeniden ısıtmak, koagülopatiyi düzeltmek ve dolaşımı kararlı hâle getirmek için yoğun bakıma almaktır. [[K7 s. 1548]]']
  ],
  lezyon: [
    ['Subdural','Köprü venlerinde yırtılma','Hematom ve kitle etkisi','Orta hat kayması','Künt darbe veya yavaşlama küçük köprü venlerini yırtabilir. [[K7 s. 1549]] Biriken kan beyin dokusunu sıkıştırır, intrakraniyal basıncı yükseltir ve serebral kan akımını azaltır. [[K7 s. 1549]]'],
    ['Epidural','Kraniyal damar yaralanması','Başlangıçta bilinç açık olabilir','Yanıtsızlık ve koma gelişebilir','Sıklıkla kafatası kırığı eşlik eder. [[K7 s. 1549]] Epidural hematom nöroşirürjik travma acillerinin %10’undan azını oluşturur ve prognozu akut subdural hematomdan daha iyidir. [[K7 s. 1549]]'],
    ['İntraparankimal','Kafatası içinde ani yavaşlama','Frontal ve temporal lob uçları','Çevrede ödem, nekroz, enfarkt','İntraparankimal yaralanmalar travma sonrası nöroşirürjik acillerin yaklaşık %20’sini oluşturur. [[K7 s. 1550]] Subdural hematomun altında da bulunabilirler. [[K7 s. 1550]]'],
    ['Diffüz','Hızlı hareket veya yavaşlama','Nöron ve aksonlarda hasar','Seri MR ile yaygınlığı değerlendir','Diffüz nöronal yaralanma çocuklarda daha sık görülür. [[K7 s. 1550]] Erken dönemde belirsiz kalan hasarın yaygınlığı seri manyetik rezonans görüntülemede anlaşılabilir. [[K7 s. 1550]] Yaygınlık arttıkça ölüm ve ağır engellilik olasılığı artar. [[K7 s. 1550]]']
  ],
  epidural: [
    ['Supratentoryal','Hematom tentoryumun üstünde','Hacim >30 mL','Acil cerrahi dekompresyon','Önce hematomun hangi kompartımanda olduğunu belirleyin. [[K7 s. 1549]] Supratentoryal lezyonda kitapta acil dekompresyon için verilen hacim sınırı 30 mL’nin üzeridir. [[K7 s. 1549]] Hastanın başlangıçta bilincinin açık olması sonradan yanıtsızlık ve koma gelişmeyeceğini göstermez. [[K7 s. 1549]]'],
    ['İnfratentoryal','Hematom tentoryumun altında','Hacim >10 mL','Acil cerrahi dekompresyon','Arka çukurda supratentoryal hacim sınırını kullanmak beyin sapı basısını gözden kaçırabilir. [[K7 s. 1549]] Kitap infratentoryal hematom için 10 mL’nin üzerini acil dekompresyon endikasyonu olarak verir ve beyin sapının daha küçük hacimlerde bile basıya uğrayabileceğine dikkat çeker. [[K7 s. 1549]]'],
    ['Küçük hematom','Nörolojik muayene normal','Yakın gözlem ve seri muayene','Nöroşirürji hemen erişilebilir mi?','Küçük bir epidural hematomu izleme kararı yalnız görüntüdeki hacme dayanmaz. [[K7 s. 1549–1550]] Nörolojik işlev korunmuş olmalı, yakın gözlem ve tekrar muayene yapılabilmeli, kötüleşme olursa acil dekompresyonu gerçekleştirecek nöroşirürji ekibine derhâl ulaşılabilmelidir. [[K7 s. 1549–1550]] Bu koşullar birlikte sağlandığında hemen boşaltma gerekmeyebilir. [[K7 s. 1549–1550]]']
  ],
  ikincil: [
    ['İzole kafa travması','Ortalama arter basıncı <60 mmHg','Sıvı ve/veya vazopresör','Serebral perfüzyonu destekle','İzole kafa travmasında ortalama arter basıncı 60 mmHg’nin altına inerse hipotansiyon sıvı, vazopresör veya ikisiyle etkin biçimde tedavi edilir. [[K7 s. 1550]]'],
    ['Aktif büyük kanama','Hayatı tehdit eden kanama','Önce kanama kontrolü','Ardından serebral perfüzyon','Aktif kanama sırasında serebral perfüzyon basıncını yükseltmeye çalışmak kanamayı artırır. [[K7 s. 1551]] Acil nöroşirürji ile hasar kontrol laparotomisini eşzamanlı yürütmek neredeyse olanaksızdır. [[K7 s. 1550]]'],
    ['Hipoksemi','PaO₂ <60 mmHg','Oksijenlenmeyi erken düzelt','İkincil hasarı sınırla','Hipoksemi, kafa travması sonrası kötü nörolojik sonuçla en güçlü ilişki gösteren tek değişkendir ve ilk fırsatta düzeltilmelidir. [[K7 s. 1550]]']
  ],
  tedavi: [
    ['PaCO₂ azalır','Arteriyel CO₂ düşer','Serebral vazokonstriksiyon','Kan akımı ve İKB azalır','Hiperventilasyonun etkisi hızlıdır. [[K7 s. 1552]] Sistemik hipotansiyon varsa, özellikle kanayan hastada iskemi riski nedeniyle normotansiyon sağlanana kadar bu girişimden kaçınılır. [[K7 s. 1552]]'],
    ['PaCO₂ artar','Arteriyel CO₂ yükselir','Serebral vazodilatasyon','Kan akımı ve İKB artar','Arteriyel karbondioksitteki değişiklik serebral kan akımına ve intrakraniyal basınca hızla yansır. [[K7 s. 1552]]'],
    ['Mannitol','IV 0,25–1,0 g/kg mannitol','Dokudan damara su geçişi','Ödem ve İKB azalır','Mannitol beyin dokusundaki ekstravasküler suyu damar içine çeker. [[K7 s. 1552]] Belirgin diüreze yol açtığı için plazma osmolalitesi ve serum elektrolitleri izlenmelidir. [[K7 s. 1552]]'],
    ['Barbitürat','Pentobarbital','EEG’de burst-supresyon','Serebral metabolizma azalır','Pentobarbital tiyopentale tercih edilir ve doz elektroensefalografide burst-supresyon görülmesine göre ayarlanır. [[K7 s. 1552–1553]] Bu EEG örüntüsü oksijen ve glikoz metabolizmasının en fazla baskılandığı eşiği gösterir. [[K7 s. 1553]]']
  ],
  kord: [
    ['Yüksek servikal','C2 üzerindeki yaralanma','Solunumun kaybı','Apne ve ölüm','Frenik sinir C3–C5 köklerinden oluşur. [[K7 s. 1554]] Kitap C2 üzerindeki yaralanmaları apne ve ölümle ilişkilendirir. [[K7 s. 1554]]'],
    ['Yüksek torakal','Yüksek torakal lezyon','T1–T4 sempatik işlev kaybı','24–48 saatte ağır bradikardi','Ağır bradikardinin gecikmeli ortaya çıkması, kalp hızını artıran sempatik etkinliğin bozulduğunu düşündürür. [[K7 s. 1554]]'],
    ['İnkomplet lezyon','İskemik omurilik alanı','Hipotansiyonla hipoperfüzyon','Nörolojik kayıp genişleyebilir','Kısmi omurilik lezyonunda dolaşımın dikkatle yönetilmesi ve omurganın cerrahi stabilizasyonu mevcut hasarın ilerlemesini önlemeyi amaçlar. [[K7 s. 1554]]'],
    ['İzole penetran','Mermi veya şarapnel','Hasar yaralanma anında','Hava yolu bulgularını gözle','İzole penetran yaralanmada instabilite beklenmez ve boyunluk ya da uzun sırt tahtası gerekmeyebilir. [[K7 s. 1555]] Servikal boyunluk, hava yolu tehlikesini haber veren yumuşak doku şişliğini ve trakea deviasyonunu gizleyebilir. [[K7 s. 1555]]']
  ]
};
const RS01B_RESIM = {
  tibia: [
    [202,349,'Kemik içi yol','Kemik içi infüzyonda ilik direncini aşmak için sıvı basınçla verilmelidir. [[K7 s. 1546]]'],
    [429,361,'İlik içindeki uç','Küçük kemik matkabıyla yerleştirilen cihaz, ilik içindeki venöz ağ üzerinden dolaşıma erişim sağlar. [[K7 s. 1546]]'],
    [571,224,'Proksimal tibia','Proksimal tibia veya humerus kullanılabilir. [[K7 s. 1546]] Giriş yerinin hem proksimalinde hem distalinde kemik bütünlüğü aranır. [[K7 s. 1546]]']
  ],
  kolon: [
    [200,190,'Ön kolon','Kitabın üç kolon modelinde gövdenin ön üçte ikisi ile ön longitudinal bağ ön kolonu oluşturur. [[K7 s. 1553]]'],
    [381,191,'Orta kolon','Gövdenin arka üçte biri, arka longitudinal bağ ve anulus fibrozusun arka bölümü orta kolondadır. [[K7 s. 1553]]'],
    [847,202,'Arka kolon','Lamina, fasetler, spinöz çıkıntılar ve interspinöz bağlar arka kolonu oluşturur. [[K7 s. 1553]]'],
    [803,355,'İnterspinöz bağ','Komşu spinöz çıkıntıların arasındaki bağ arka kolona aittir. [[K7 s. 1553]]']
  ]
};
function rs01bSekil(id, ad, giris) {
  const metinler = RS01B_DALLAR[id]?.map(s => s[4]) || RS01B_RESIM[id]?.map(s => s[3]) || [];
  return `<div class="viz rs01b-sekil"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="rs01b_${id}">${metinler.map(m => '<p>'+m+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${giris}</p></div>`;
}
const RS01B_NAV = [
  ['hazirlik','Ameliyathaneye geçiş'], ['cerrahi','Hasar kontrolü'], ['lezyon','Primer beyin hasarı'],
  ['ikincil','İkincil hasar'], ['izlem','Basınç izlemi'], ['tedavi','İKB tedavisi'],
  ['omurga','Omurgada stabilite'], ['kord','Omuriliğin korunması'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
SAYFALAR['dersler/resus/01b'] = {
  grup:'dersler', eyebrow:'Resüsitasyon · Bölüm 1 · Ders 01b',
  baslik:'Kesin travma girişimleri, travmatik beyin hasarı ve omurilik yaralanması',
  lede:'Batın içi kanaması ve kafa travması olan hastada önce hangi basıncı düzeltirsiniz? Kanama kontrol altına alınınca önceliğiniz nasıl değişir?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${RS01B_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="rs01b-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="rs01b-hazirlik"><h2>Ameliyathaneye geçerken hangi bilgiler gerekir?</h2>
<p class="intro">Anestezist ağır yaralının acil servisteki ilk değerlendirmesine katıldığında hava yolunu, kan verebileceği damar yolunu ve hastanın indüksiyonu kaldırıp kaldıramayacağını erkenden değerlendirebilir. [[K7 s. 1545]]</p>
${rs01bSekil('tibia','Periferik yol açılamadığında ilik yoluyla erişim','İlik boşluğuna açılan uç, basınçlı infüzyonla venöz dolaşıma erişim sağlar. [[K7 s. 1546]]')}
<p>Öykü, muayene, acil girişimler ve ameliyat kararına temel olan incelemeler çoğu kez anestezi ekibine haber verilmeden tamamlanır. [[K7 s. 1545]] Devirde hipotermiyi önleme planını, kan bankasının sağlayabileceği ürünleri ve kanama kontrol edilene kadar kristalloid ile vazopresör kullanımını nasıl sınırlayacağınızı netleştirin. [[K7 s. 1545]]</p>
<ul><li><b>Hasta ile görüşme.</b> Bilinci açık, yönelimi tam ağır yaralıda kısa öykü ve muayene yapın, transfüzyon onamını görüşün ve acil cerrahide ameliyat sırasında farkındalık olabileceğini açıklayın. [[K7 s. 1545]] Bu görüşmeyi hasta dosyasına kaydedin. [[K7 s. 1545]]</li>
<li><b>Oda ve hava yolu.</b> Ameliyathaneyi olabildiğince sıcak tutun, sıvı ısıtıcılarını ve hızlı infüzyon cihazını hazırlayın. [[K7 s. 1545]] Mideyi dolu kabul edin ve aspirasyon riskini hesaba katın. [[K7 s. 1545]] Servikal boyunluk entübasyonu güçleştirebilir, bu nedenle fiberoptik bronkoskop, videolaringoskop ve yeterli aspirasyon donanımı hemen kullanılabilir olmalıdır. [[K7 s. 1545]]</li>
<li><b>Damar yolu.</b> Sahada veya acilde açılan periferik yollar basınçla kan vermeye elverişliyse santral yol gerekmeyebilir. [[K7 s. 1545]] Ağır hipotansiyon ve hipovolemi periferik girişimi olanaksız kılıyorsa subklavyen kateter veya kemik içi yolla kan temelli resüsitasyona başlayın. [[K7 s. 1545–1546]]</li>
<li><b>Yol seçimini belirleyen anatomi.</b> Klavikula ile birinci kaburga arasındaki konumu, hipovolemide bile subklavyen venin açık kalmasına yardım eder. [[K7 s. 1546]] Yatak başı ultrason, derin hipovolemide juguler vene geniş çaplı veya santral kateterin güvenle yerleştirilmesine olanak sağlayabilir. [[K7 s. 1546]] Kemik içi girişimde çevrede kırık varsa sıvı en az direnç gösteren kırık hattından dokuya kaçar. [[K7 s. 1546]]</li></ul>
<h3>Bilinç açık, dolaşım kırılgan</h3>
<p>Kan kaybeden hastada hem indüksiyon hem idame için olağandan belirgin az ilaç yeterli olabilir. [[K7 s. 1546]] İlaç seçerken verilen doza hastanın dolaşımının nasıl yanıt vereceğini düşünün. [[K7 s. 1546]]</p>
<dl class="rs01b-kartlar"><div><dt>Propofol</dt><dd>IV 0,25–0,5 mg/kg gibi düşük dozlar bile ağır yaralıda derin hipotansiyona yol açabilir. [[K7 s. 1546]]</dd></div>
<div><dt>Etomidat</dt><dd>Sempatik tonusu koruduğundan propofolden bir ölçüde daha güvenli bir seçenek olabilir. [[K7 s. 1546]]</dd></div>
<div><dt>Ketamin</dt><dd>Hasta yanıt vermeyene kadar 10 mg’lık IV boluslarla titrasyon makul bir seçenektir. [[K7 s. 1546]]</dd></div>
<div><dt>Skopolamin</dt><dd>Kitap, bilinci açık ve indüksiyonla dolaşım kollapsı riski çok yüksek hastada amnezi amacıyla 0,4 mg IV skopolaminin düşünülebileceğini belirtir. [[K7 s. 1546]]</dd></div></dl>
<p>İlaçların etki mekanizmaları için <a href="#/dersler/farmakoloji/09b">propofol</a> ve <a href="#/dersler/farmakoloji/09c">ketamin ve etomidat</a> derslerine geçebilirsiniz.</p>
<p><b>Kan, hasta gelmeden hazır olsun.</b> Büyük kanamada <a href="#/dersler/klinik/25c">masif transfüzyon protokolünü</a> isteyin ve izleyin, kristalloid yerine kan ürünlerine ağırlık verin. [[K7 s. 1546]] Trombositler dışındaki tüm sıvıları ısıtın ve hızlı transfüzyonda hızla düşen iyonize kalsiyumu yerine koyun. [[K7 s. 1546]] Mümkünse vazopresörü kanama kontrolüne kadar erteleyin, çünkü basıncı yükseltmenin yeni pıhtıları bozup kanamayı artırabileceğini düşündüren çalışmalar vardır. [[K7 s. 1546–1547]]</p>
<p><b>Arter hattı insizyonu bekletmemeli.</b> İnvaziv basınç izlemi yararlıdır ancak başlangıçta zorunlu değildir ve derin hipotansiyonda ultrasonla bile kanülasyon güç olabilir. [[K7 s. 1547]] Bu derecede dolaşım bozukluğunda travmaya bağlı koagülopati ve masif transfüzyon gereksinimi varsayılır, öncelik hemostaz ve hasar kontrol resüsitasyonudur. [[K7 s. 1547]]</p>
<p>Girişim cerrahi hazırlıkla eşzamanlı sürdürülebilir, gerekirse kateteri takacak kişi steril önlük ve eldivenle örtünün cerrahi tarafında çalışabilir. [[K7 s. 1547]] Hemostaz ve transfüzyonla basınç düzeldikten sonra yeniden denemenin başarı olasılığı artar. [[K7 s. 1547]]</p></section>

<section class="wrap blk ders-sec" id="rs01b-cerrahi"><h2>Hasar kontrol cerrahisinde ne zaman ara verilir?</h2>
<p class="intro">Batın içi kanama için yapılan hasar kontrol laparotomisinin ilk hedefleri kanamayı durdurmak ve gastrointestinal içeriğin batına yayılmasını sınırlamaktır. [[K7 s. 1547]]</p>
${rs01bSekil('kanama','Cerrahi sırasında dolaşım bozulursa','İnstabilite, hipotermi veya koagülopati geliştiğinde anestezi ekibi bunu cerraha bildirmeli ve resüsitasyon için ara gereksinimini açıkça söylemelidir. [[K7 s. 1547–1548]]')}
<ol><li><b>İlk eksplorasyon.</b> Cerrah orta hat insizyonundan sonra batını kadran kadran tarar, yaralı damarları ve solid organlardaki kanamayı kontrol eder. [[K7 s. 1547]] Derin karaciğer laserasyonu ve retroperitoneal kanama gibi orta hattan erişimi güç odakları girişimsel radyoloji olanağı açısından inceler. [[K7 s. 1547]] Karmaşık yaralanmaların kesin onarımı bu seansta amaçlanmaz. [[K7 s. 1547]]</li>
<li><b>İçi boş organ.</b> Yaralı segment rezeke edilebilir, stapler ile kapatılabilir veya iki işlem birlikte yapılabilir. [[K7 s. 1547]] Bağırsak uçlarını hasta daha stabil olana kadar ayrı bırakmak hem kontaminasyonu hem ameliyat süresini azaltır. [[K7 s. 1547]]</li>
<li><b>Geçici kapatma.</b> Masif transfüzyondan sonra ödemli bağırsakların üzerine fasyayı kapatmak abdominal kompartman sendromuna, solunum bozulmasına ve çoklu organ yetersizliğine yol açabilir. [[K7 s. 1548]] Fasya bu nedenle sıklıkla açık bırakılır ve vakum süngerinin üstü oklüzif örtüyle kapatılabilir. [[K7 s. 1548]]</li>
<li><b>Planlı ikinci ameliyat.</b> Hasta stabil olduğunda yeniden ameliyat ilk girişimin planlı bir parçasıdır. [[K7 s. 1548]] Bu seansta bağırsak devamlılığı sağlanabilir veya kolostomi açılabilir. [[K7 s. 1548]]</li></ol>
<p><b>Girişimsel radyolojinin iki görevi.</b> Kateterle kanayan damara ulaşarak koil veya köpük bırakılması özellikle karaciğer, böbrek ve retroperiton kanamalarını kontrol edebilir. [[K7 s. 1548]] Pelvik halka kırıkları ile toraks veya batındaki büyük damar yaralanmalarında da bu yaklaşım mümkün olabilir. [[K7 s. 1548]]</p>
<p>Hasar kontrol cerrahisinden sonra radyolojiye geçişin bir başka nedeni, travmada yaralanan veya cerrahi sırasında kanlanması tehlikeye girmiş organlarda perfüzyonu ve hemostazı değerlendirmektir. [[K7 s. 1548]]</p></section>

<section class="wrap blk ders-sec" id="rs01b-lezyon"><h2>Primer beyin hasarında hangi lezyon acil cerrahi gerektirir?</h2>
<p class="intro">Travma sonrasında bilinç düzeyi değişen hastada aksi gösterilene kadar travmatik beyin hasarı (TBH) varsayılır ve bakımın her aşamasında serebral perfüzyon ile oksijenlenme korunur. [[K7 s. 1548–1549]]</p>
${rs01bSekil('lezyon','Dört primer yaralanmanın kesitteki yerleşimi','Doğrudan travmanın oluşturduğu ve kesitte şematik olarak gösterilen dört primer hasar türü de intrakraniyal basıncı (İKB) yükseltip serebral kan akımını bozabilir. [[K7 s. 1549]]')}
<p>Sedasyon veya nöromüsküler blok altında olmayan hastada klinik ağırlığı değerlendirmek için en güvenilir araç Glasgow Koma Skalasıdır (GKS). [[K7 s. 1549]] Motor puanda düşüş ilerleyen bozulmayı düşündürür ve acil nörolojik değerlendirme, bazen de cerrahi girişim gerektirir. [[K7 s. 1549]] Kafa yaralanması sık olsa da azı acil nöroşirürji gerektirir, erken ölümler ise çoğunlukla primer hasara bağlıdır. [[K7 s. 1549]]</p>
<dl class="rs01b-kartlar"><div><dt>Akut subdural hematom</dt><dd>Acil nöroşirürjinin en sık nedenidir ve en yüksek mortaliteyle ilişkilidir. [[K7 s. 1549]] Morbidite ve mortalite hem hematom boyutuna hem orta hat kaymasına bağlıdır. [[K7 s. 1549]] Kayma hematomdan beklenenden fazlaysa beyin ödemini veya alttaki intraserebral kanamayı düşünün. [[K7 s. 1549]]</dd></div>
<div><dt>Epidural hematom</dt><dd>Supratentoryal hacim >30 mL veya infratentoryal hacim >10 mL ise kitap acil cerrahi dekompresyon belirtir. [[K7 s. 1549]] Beyin sapı çok daha küçük hematom hacimlerinde bile basıya uğrayabilir. [[K7 s. 1549]] Küçük hematomda hasta nörolojik olarak sağlamsa, yakın gözlem ve tekrarlanan muayene yapılabiliyorsa ve gerektiğinde nöroşirürji hemen müdahale edebilecekse boşaltma ertelenebilir. [[K7 s. 1549–1550]]</dd></div>
<div><dt>İntraparankimal kanama</dt><dd>Cerrahi yaklaşım konusunda uzlaşı yoktur, ancak tehlikeli derecede yüksek ve süreğen İKB için cerrahi dekompresyon gerekebilir. [[K7 s. 1550]]</dd></div>
<div><dt>Diffüz nöronal hasar</dt><dd>Dirençli İKB yüksekliği için dekompresif kraniektomi gerekmesi dışında cerrahi girişim endike değildir. [[K7 s. 1550]]</dd></div></dl>
${rs01bSekil('epidural','Epidural hematomda boşaltma mı, yakın izlem mi?','Hacmin klinik anlamı hematomun yerleşimine ve seri nörolojik değerlendirme olanağına bağlıdır. [[K7 s. 1549–1550]]')}
<div class="note plain"><b>Atlas notu.</b> Kitap epidural hematomla ilişkili damar olarak orta serebral arteri anar, ancak klasik arteriyel kaynak orta meningeal arterdir. [[K7 s. 1549]]</div></section>

<section class="wrap blk ders-sec" id="rs01b-ikincil"><h2>İkincil beyin hasarında kanama önceliği nasıl değiştirir?</h2>
<p class="intro">Primer darbeyi izleyen ikincil hasar potansiyel olarak önlenebilir ve hipotansiyon ile hipoksemi ağır TBH sonrası kötü nörolojik iyileşmeye en çok katkı veren etkenlerdendir. [[K7 s. 1550]]</p>
${rs01bSekil('ikincil','Hastanın durumunu seçin ve ilk hedefi belirleyin','Hayatı tehdit eden kanama durdurulduktan sonra serebral perfüzyonun yeniden sağlanmasına odaklanılır. [[K7 s. 1550–1551]]')}
<h3>İkincil hasarla ilişkili eşikler</h3>
<dl class="rs01b-kartlar"><div><dt>Sistemik hipotansiyon</dt><dd>Sistolik arter basıncı &lt;90 mmHg. [[K7 s. 1550]]</dd></div><div><dt>Hipoksi</dt><dd>Arteriyel oksijen parsiyel basıncı (PaO₂) &lt;60 mmHg. [[K7 s. 1550]]</dd></div><div><dt>Hiperkapni</dt><dd>Arteriyel karbondioksit parsiyel basıncı (PaCO₂) >50 mmHg. [[K7 s. 1550]]</dd></div><div><dt>Hipertermi</dt><dd>Vücut sıcaklığı >38,0 °C. [[K7 s. 1550]]</dd></div></dl>
<p>Bu bozukluklar, olasılıkla ödemi ve İKB’yi artırarak morbidite ve mortaliteyi olumsuz etkiler. [[K7 s. 1550]] Kafa travmasına hayatı tehdit eden başka bir kanama eşlik ediyorsa çoğu durumda nöroşirürjiden önce hemostaz sağlanır. [[K7 s. 1550]] Bu sırada serebral hipoperfüzyonun uzaması kötü nörolojik sonuçla ilişkilidir. [[K7 s. 1551]]</p>
<div class="card"><h3>Vaka kartı · Aynı hastada iki acil girişim</h3><p>Kitabın ele aldığı ikilem, ağır kafa travması için acil nöroşirürji düşünülürken başka bir bölgedeki kanamanın da yaşamı tehdit etmesidir. [[K7 s. 1550–1551]] Kanama henüz sürerken beyin perfüzyonunu yükseltmek için arter basıncını artırmanın bedeli daha fazla kan kaybı olabilir. [[K7 s. 1551]]</p><p><b>Kararı değiştiren bulgu nedir?</b> Nöroşirürji dışındaki kanama kontrol altına alındığı anda öncelik değişir ve serebral perfüzyonun düzeltilmesi öne geçer. [[K7 s. 1551]] Bu geçişi geciktirmenin nörolojik bedeli, beynin düşük perfüzyon basıncına maruz kaldığı sürenin uzamasıdır. [[K7 s. 1551]]</p></div></section>

<section class="wrap blk ders-sec" id="rs01b-izlem"><h2>İntrakraniyal basınç kime izlem gerektirir?</h2>
<p class="intro">Cerrahi boşaltma gerektiren bir pıhtı yoksa kafa travması sonrasında yüksek İKB öncelikle tıbbi girişimlerle yönetilir. [[K7 s. 1551]]</p>
${rs01bSekil('perfuzyon','Perfüzyon basıncını iki bileşeninden hesaplayın','Ortalama arter basıncından (OAB) İKB çıkarıldığında serebral perfüzyon basıncı (SPB) bulunur ve normal SPB yaklaşık 80–100 mmHg’dir. [[K7 s. 1551]]')}
<div class="card"><h3>Basınç farkını okuyun</h3><p>Kitabın denkleminde OAB dolaşımın sağladığı basıncı, İKB ise bundan çıkarılacak basıncı temsil eder. [[K7 s. 1551]] Aynı OAB’de İKB yükselirse beyin için kalan perfüzyon basıncı azalır. [[K7 s. 1551]] Dolayısıyla tek bir İKB değeri, OAB bilinmeden serebral perfüzyonun yeterliliğini göstermez. [[K7 s. 1551]]</p><p>Hesap örneğinde OAB 90 mmHg iken İKB 20 mmHg seçilirse SPB 70 mmHg olur. [[K7 s. 1551]] İKB 25 mmHg’ye çıkınca OAB değişmediği hâlde SPB 65 mmHg’ye iner. [[K7 s. 1551]] Şekildeki 90 mmHg, kitaptaki 70 mmHg SPB ile 20 mmHg İKB’nin toplamından türetilen örnek OAB’dir. [[K7 s. 1551]]</p></div>
<p>Bilinci açık ve uyanık hastada İKB monitörü gerekmez. [[K7 s. 1551]] Kitap, tedavi amacıyla antikoagüle edilmiş hastalarda ve travmaya bağlı kanama diyatezinde de invaziv İKB izlemi yapılmaması gerektiğini belirtir. [[K7 s. 1551]] Seri muayene ve klinik değerlendirmede bozulma veya İKB artışı için yüksek risk saptanması monitör yerleştirmeyi gerektirir. [[K7 s. 1551]]</p>
${rs01bSekil('izlem','İKB monitörü için klinik dalı seçin','GKS, başvuru BT’si, muayenenin izlenebilirliği ve kanama eğilimi izlem kararını farklı yollardan etkiler. [[K7 s. 1551–1552]]')}
<h3>Tablo 39–1’in izlem ölçütleri</h3>
<ul><li><b>Ağır kafa travması ve anormal BT.</b> Kardiyopulmoner resüsitasyon sonrası GKS ≤8 ise başvurudaki anormal beyin bilgisayarlı tomografisi (BT) izlem ölçütünü karşılar. [[K7 s. 1551]]</li>
<li><b>Ağır kafa travması ve normal BT.</b> Aynı GKS koşulunda tabloda üç bulgudan en az ikisi aranır. [[K7 s. 1551]] Bunlar yaş >40 yıl, sistolik arter basıncı ölçütü (aşağıdaki baskı notuna bakın) ve deserebre veya dekortike postürdür. [[K7 s. 1551]]</li>
<li><b>Muayenenin sınırlı olduğu durumlar.</b> Sedasyon, ağır TBH sonrası indüklenmiş koma veya bilinç değişikliğiyle birlikte çoklu sistem yaralanması izlem nedenleridir. [[K7 s. 1552]]</li>
<li><b>Tedavi ve cerrahi.</b> Yüksek hacimde IV sıvı gibi İKB artışı riskini yükselten tedaviler sırasında ve intrakraniyal kitlenin çıkarılmasından sonra izlem düşünülür. [[K7 s. 1552]]</li>
<li><b>Noninvaziv inceleme.</b> Noninvaziv İKB değerlerinin anormalliği, modelle tahmin edilen değerlerde dalgalanmanın artması veya transkraniyal Doppler akım hızı dalgasında artmış pulsatilite değerlendirilir. [[K7 s. 1552]] Bu bulgular yorumlanırken arteriyel hipotansiyon ve hipokapni dışlanır. [[K7 s. 1552]]</li></ul>
<div class="note plain"><b>Atlas notu.</b> Kitabın Tablo 39–1’inde normal BT dalının sistolik basınç ölçütü >90 mmHg basılmıştır, ancak bu tarihsel ölçütte doğru risk bulgusu sistolik basıncın 90 mmHg’nin altında olmasıdır. [[K7 s. 1551]]</div>
<p><b>Tedavi eşiği ile tedavi hedefini ayırın.</b> Kitap İKB 20–25 mmHg’nin üzerine çıktığında basıncı düşürecek girişim gerektiğini bildirir. [[K7 s. 1551]] Ağır kafa travmasında kitabın aktardığı hedef SPB 50–70 mmHg, İKB ise 20 mmHg’nin altıdır. [[K7 s. 1551]] Değişik tedavi düzenlerini karşılaştıran çalışmalar belirli bir yaklaşım için açık sonuç üstünlüğü göstermemiştir. [[K7 s. 1551]]</p>
<div class="note plain"><b>Atlas notu.</b> Kitap Brain Trauma Foundation hedefini SPB 50–70 mmHg ve İKB &lt;20 mmHg olarak aktarır. [[K7 s. 1551]] Kılavuzun 2016 tarihli 4. baskısı SPB 60–70 mmHg hedefini ve İKB >22 mmHg olduğunda tedaviyi önerir.</div></section>

<section class="wrap blk ders-sec" id="rs01b-tedavi"><h2>İKB düşürülürken perfüzyon nasıl korunur?</h2>
<p class="intro">Kafa travmasında basıncı düşürmek için seçilen girişimin serebral kan akımı ve sistemik dolaşım üzerindeki etkisi birlikte değerlendirilir. [[K7 s. 1552]]</p>
${rs01bSekil('tedavi','Ventilasyon, ozmotik diürez ve metabolik baskılama','Şematik gösterimde arteriyel CO₂’nin etkisi damar çapı, mannitolün etkisi suyun yer değiştirmesi, barbitüratın etkisi serebral metabolizmanın baskılanması üzerinden izlenebilir. [[K7 s. 1552–1553]]')}
<ul><li><b>Ventilasyon.</b> CO₂ azalınca İKB ile birlikte <a href="#/dersler/fizyoloji/48">serebral kan akımı</a> da azalır, dolayısıyla hipotansif hastada basınç düşüşü tek başına tedavi başarısını göstermez. [[K7 s. 1552]]</li>
<li><b>Barbitürat koması.</b> Serebral perfüzyon düzelene kadar metabolizma hızını, kan akımını, oksijen gereksinimini ve intrakraniyal hipertansiyonu azaltmak için kullanılmıştır. [[K7 s. 1552]] Hipotansiyon sık görülür ve dolaşımı kararsız hastada kullanımı sınırlar. [[K7 s. 1552]] Bu koşulda SPB’yi 50–70 mmHg’de tutmak için vazopresör kullanılabilir. [[K7 s. 1552]]</li>
<li><b>İzole TBH’de sıvı.</b> Kitap kristalloidleri tercih eder ve aktardığı bir çalışmada albüminle resüsitasyon sonrası mortalitenin neredeyse iki katına çıktığını bildirir. [[K7 s. 1553]] Travmada <a href="#/dersler/fizyoloji/47">kan–beyin bariyeri</a> sıklıkla bozulduğundan albümin ödemi ve İKB’yi artırarak daha kötü sonuca katkıda bulunabilir. [[K7 s. 1553]]</li></ul></section>

<section class="wrap blk ders-sec" id="rs01b-omurga"><h2>Omurgada stabilite ve ikinci kırık nasıl değerlendirilir?</h2>
<p class="intro">Hızlanma ve yavaşlama içeren künt travmada, uygun görüntülemeyle dışlanana kadar omurilik yaralanmasından kuşkulanılır. [[K7 s. 1553]]</p>
${rs01bSekil('kolon','Omurganın üç kolonu','Üç kolondan ikisinin veya üçünün bütünlüğünün bozulması omurgayı instabil hâle getirir. [[K7 s. 1553]]')}
${rs01bSekil('ikinci','İlk bulgu omurganın hangi bölgesine yöneltir?','Şematik haritada ilk kırığın bölgesi ikinci kırık için nereye bakılacağını belirlemeye yardım eder. [[K7 s. 1553–1554]]')}
<p><a href="#/dersler/anatomi/03a">Vertebra anatomisini</a> kesitte incelerken önce gövdeyi bulun, ardından arka kenarı ve spinöz çıkıntıya uzanan yapıları izleyin.</p>
<ul><li><b>Servikal grafide kapsam.</b> T1’in üst kısmına kadar bütün servikal omurgayı gösteren lateral grafi, önemli servikal omurga anormalliklerinin %85–90’ını saptar. [[K7 s. 1553]]</li>
<li><b>Grafiyi okuma sırası.</b> Vertebra gövdelerinin yapısını ve dizilimini, interspinöz mesafeler ile santral kanalda daralma veya genişlemeyi inceleyin. [[K7 s. 1553]] Ön ve arka longitudinal bağ çizgilerinin hizasını, spinolaminar hattı ve C2–C7’nin arka spinöz çıkıntılarını değerlendirin. [[K7 s. 1553]]</li>
<li><b>Bir kırık bulunduğunda.</b> Herhangi bir omurga kırığına ikinci kırığın eşlik etme sıklığı %10–15’tir. [[K7 s. 1553]] Torakolomber yaralanma varsa ilkinin kaudalinde ikinci kırık olasılığı %40’tır ve bu artış alt omurgayı kırmak için gereken kuvvetle ilişkili olabilir. [[K7 s. 1553–1554]]</li>
<li><b>Mekanizmanın işareti.</b> Fleksiyon kuvvetleriyle oluşan torakolomber yaralanmalar en sık T11–L3 bölgesini tutar. [[K7 s. 1553]] İki taraflı kalkaneus kırığında eşlik eden omurga kırığı olasılığı arttığından torakolomber omurga dikkatle değerlendirilmelidir. [[K7 s. 1554]]</li></ul></section>

<section class="wrap blk ders-sec" id="rs01b-kord"><h2>Omurilik yaralanmasında hangi kayıplar önlenebilir?</h2>
<p class="intro">Tedavi, primer yapısal bozulmanın artmasını ve hipotansiyonun iskemik omurilik alanlarında hasarı genişletmesini önlemeyi amaçlar. [[K7 s. 1554]]</p>
<ul>${RS01B_DALLAR.kord.map(([ad,,ara,sonuc,metin]) => `<li><b>${ad}.</b> ${ara} · ${sonuc}. ${metin.match(/\[\[K7 s\. [^\]]+\]\]/)[0]} ${metin}</li>`).join('')}</ul>
${rs01bSekil('kord','İnkomplet lezyonda perfüzyon azalırsa','Yüksek omurilik yaralanmasında sempatik tonus kaybı nörojenik şoka yol açabilir ve büyük travmada hipotansiyon yalnız kan kaybına bağlanabilir. [[K7 s. 1554]]')}
<p><b>Tam ve kısmi kesi.</b> Tam omurilik kesisinde iyileşmeyi değiştirebilen girişimler çok sınırlıdır. [[K7 s. 1554]] Kısmi lezyonda korunabilecek işlev bulunduğundan hipotansiyonu önlemek ve omurgayı stabilize etmek önem taşır. [[K7 s. 1554]]</p>
<dl class="rs01b-kartlar"><div><dt>Dekompresyon ve stabilizasyon</dt><dd>Vertebra gövdesi normal yüksekliğinin %50’sinden fazlasını kaybetmişse veya kanal normal çapına göre %30’dan fazla daralmışsa kitap cerrahi dekompresyon ve stabilizasyon endikasyonu bildirir. [[K7 s. 1554]]</dd></div>
<div><dt>Girişimin zamanlaması</dt><dd>Kitaba göre kısmi omurilik kesisi düzeyinde basısı kaldırılabilecek bir lezyonun varlığı tek başına erken ameliyat gerekçesi değildir ve eşlik eden, yaşamı daha fazla tehdit eden durumlar ayrıca değerlendirilir. [[K7 s. 1554]]</dd></div>
<div><dt>Metilprednizolon</dt><dd>Kitap, daralmış kanalda kord ödemini antiinflamatuvar etkiyle azaltabileceği düşüncesiyle metilprednizolon kullanıldığını aktarır. [[K7 s. 1554]] Hayvan çalışmalarında erken cerrahi, steroid veya ikisiyle yarar görülmüş olsa da insan çalışmalarında iki girişim için de tutarlı yarar gösterilememiştir. [[K7 s. 1554]]</dd></div>
<div><dt>Perfüzyonun sürekliliği</dt><dd>Bası veya damar hasarı nedeniyle az kanlanan alanları desteklemek için OAB’yi normalin üzerinde tutmak steroid vermekten daha yararlı olabilir. [[K7 s. 1554–1555]] İndüksiyonda, dekompresyon ve stabilizasyon boyunca ve ameliyat sonrasında hipotansiyondan kaçınılmalıdır. [[K7 s. 1555]]</dd></div></dl>
<p><b>Yaşlı hastada düşme.</b> Hareket ve esneklik azalır, spondiloz ve osteofitler sıklaşır, kanal içinde travma sonrası ödemi karşılayacak boşluk daralır. [[K7 s. 1555]] Kitap, yaşlılarda düşmeye bağlı omurga yaralanması sıklığının gençlerde motorlu araç kazasına bağlı omurilik yaralanması sıklığına yaklaştığını bildirir. [[K7 s. 1555]] Özellikle 75 yaş üzerindekilerde mortalite, benzer yaralanma geçiren gençlerden yüksektir. [[K7 s. 1555]]</p>
<p><b>Penetran yaralanma.</b> Kitap, künt travmadan farklı olarak mermi veya şarapnel yaralanmasında kord hasarının darbe anında gerçekleştiğini ve sonradan mekanik olarak ağırlaşmasının beklenmediğini belirtir. [[K7 s. 1555]] Omurilik işlevi ayrıntılı değerlendirilene kadar perfüzyonun normalin üzerinde OAB ile korunması bu durumda da önerilir. [[K7 s. 1555]]</p></section>

<section class="wrap blk ders-sec" id="rs01b-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi bağımsız değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="rs01b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs01b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs01b-3"></div></div></section>
<section class="wrap blk ders-sec" id="rs01b-p2"><h2>Part II · SOE 4 · Resüsitasyon ve acil tıp</h2>
<div class="card soe-soru"><h3>Vaka açılışı</h3><p>Ağır kafa travmasına hayatı tehdit eden karın içi kanama eşlik ediyor. [[K7 s. 1550]] Cerrah laparotomiye hazırlanırken serebral perfüzyonu, arter hattını ve kanama kontrolünü hangi sırayla ele alırsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Hava yolunu ve oksijenlenmeyi değerlendirin, hipoksemiyi ilk fırsatta düzeltin. [[K7 s. 1545]] [[K7 s. 1550]]</li><li>Kan ürünlerini hazır edin, transfüzyona uygun yolu kullanın ve arter kateteri için insizyonu geciktirmeyin. [[K7 s. 1545–1547]]</li><li>Hayatı tehdit eden kanamada çoğunlukla önce hemostaz gerekir, basıncı erkenden yükseltmek kanamayı artırabilir. [[K7 s. 1550–1551]]</li><li>Derin hipotansiyonu cerraha bildirin ve gerekirse tampon altında transfüzyon için ara isteyin. [[K7 s. 1547–1548]]</li><li>Kanama durunca serebral perfüzyonu yeniden sağlayın ve nöroşirürjik acili ele alın. [[K7 s. 1551]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> İzole kafa travması ve kontrolsüz kanama için ayrı dallar çizin, her dalda hipotansiyona ilk yanıtı ve SPB = OAB − İKB ilişkisini açıklayın. [[K7 s. 1550–1551]]</div>
<h3>Ek sorular</h3><ul><li>Hipotansif hastada hiperventilasyonun İKB’yi düşürmesi neden yanıltıcı olabilir? [[K7 s. 1552]]</li><li>Küçük epidural hematomu hemen boşaltmadan izlemek için hangi koşullar gerekir? [[K7 s. 1549–1550]]</li><li>Yüksek torakal yaralanmanın ardından gelişen bradikardiyi hangi segmentlerle ilişkilendirirsiniz? [[K7 s. 1554]]</li></ul></section>
<section class="wrap blk ders-sec" id="rs01b-ozet"><h2>Özet</h2><ul class="ozet"><li>Kanayan hastada ameliyathaneye geçişin öncelikleri, kullanılabilir hava yolu, kan verecek yol, ısının korunması ve gecikmeden hemostazdır. [[K7 s. 1545–1547]]</li><li>Hasar kontrolünde ilk ameliyat kanamayı ve kontaminasyonu sınırlar, kesin onarım için stabilizasyon beklenir. [[K7 s. 1547–1548]]</li><li>Kafa travmasında hipoksemiyi hızla düzeltin, sürmekte olan büyük kanamayı kontrol edin ve ardından serebral perfüzyona odaklanın. [[K7 s. 1550–1551]]</li><li>Omurilik yaralanmasında ikinci kırığı arayın ve korunabilecek işlev için perioperatif hipotansiyondan kaçının. [[K7 s. 1553–1555]]</li></ul>
<div data-viz="tamam" data-modul="resus" data-bolum="01b"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/resus/01a">← Travmada birincil değerlendirme ve resüsitasyon</a><a href="#/dersler/resus/01c">Sonraki: Yanıklar ve travma bakımında yeni yaklaşımlar →</a></nav></section>`
};
