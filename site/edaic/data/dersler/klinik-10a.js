VERI.sorular = VERI.sorular || {};
VERI.sorular['kl10a-1'] = {
  no:1, kok:'Tutulum ve klinik sınıf', kagit:'Paper B · Klinik', kaynak:'[[K7 s. 1179–1182]]',
  onermeler:[
    {t:'Oküler myastenide göz kapama gücü korunmak zorundadır.',d:false,n:'Sınıf I hastada göz kapama da zayıflayabilir. [[K7 s. 1179]]'},
    {t:'Rutin postoperatif bakım dışındaki entübasyon MGFA sınıf V ölçütüdür.',d:true,n:'Entübasyon yeterlidir, mekanik ventilasyon ayrıca şart koşulmaz. [[K7 s. 1180]]'},
    {t:'Jeneralize myastenide antikorların başlıca hedefi presinaptik sinir ucudur.',d:false,n:'Anti-reseptör IgG kasın postsinaptik nikotinik asetilkolin reseptörüne yönelir. [[K7 s. 1180]]'},
    {t:'Bulbar güçsüzlük sekresyonları temizlemeyi zorlaştırabilir.',d:true,n:'Farinks ve larinks kaslarının zayıflaması aspirasyona kadar gidebilir. [[K7 s. 1182]]'},
    {t:'Myastenik kas gücü istirahatte tipik olarak azalır.',d:false,n:'Güç istirahatle toparlanır ve eforla hızla azalır. [[K7 s. 1182]]'}
  ]};
VERI.sorular['kl10a-2'] = {
  no:2,kok:'Tedavi ve ilaç etkileşimleri',kagit:'Paper B · Klinik',kaynak:'[[K7 s. 1184–1187]]',
  onermeler:[
    {t:'Piridostigminin oral etkisi 2–4 saat sürer.',d:true,n:'Kitap oral piridostigmin için bu etki süresini verir. [[K7 s. 1185]]'},
    {t:'Kolinerjik krizde miyozis ve bradikardi görülebilir.',d:true,n:'Güçsüzlüğe antikolinesteraz fazlalığının muskarinik bulguları eşlik eder. [[K7 s. 1185]]'},
    {t:'Edrofonyumdan sonra gücün artması kolinerjik krizi destekler.',d:false,n:'Gücün artması myastenik kriz lehinedir. [[K7 s. 1185]]'},
    {t:'Magnezyum myastenik güçsüzlüğü artırabilir.',d:true,n:'Magnezyum güçsüzlüğü artırabilen ajanlar arasındadır. [[K7 s. 1185]]'},
    {t:'Timektominin klinik yararı yalnızca timoması olanlarda görülür.',d:false,n:'Tümör bulunmasa da klinik iyileşme görülebilir. [[K7 s. 1185]]'}
  ]};
VERI.sorular['kl10a-3'] = {
  no:3,kok:'Anestezi ve derlenme',kagit:'Paper B · Klinik',kaynak:'[[K7 s. 1187–1188]]',
  onermeler:[
    {t:'Süksinilkoline görece direnç olması paralizinin uzama olasılığını dışlar.',d:false,n:'Yanıt değişkendir ve direnci aşmak için doz artırıldığında süre de uzayabilir. [[K7 s. 1187–1188]]'},
    {t:'Defasikülasyon dozu bazı hastalarda neredeyse tam paralizi oluşturabilir.',d:true,n:'Nondepolarizan blokörlere duyarlılık çok belirgin olabilir. [[K7 s. 1188]]'},
    {t:'Ekstübasyondan önce ventilasyon işlevi değerlendirilmelidir.',d:true,n:'Blok izleminin yanı sıra hastanın ventilasyon yeterliliği ayrıca değerlendirilir. [[K7 s. 1188]]'},
    {t:'Çok yüksek epidural motor blok hipoventilasyona yol açabilir.',d:true,n:'Gebede epidural genellikle tercih edilse de yüksek motor bloğun solunuma etkisi gözetilir. [[K7 s. 1188]]'},
    {t:'Anneden geçen antikorlar yenidoğanda geçici myasteni yapabilir.',d:true,n:'Plasentayı geçen asetilkolin reseptör antikorlarının etkisi doğumdan sonra 1–3 hafta sürebilir. [[K7 s. 1188]]'}
  ]};

// Her seçim için klinik bulgu, karşılığı ve kaynaklı açıklama.
const KL10A_DALLAR = {
  sinif:[
    ['I','Yalnız oküler tutulum','Diğer kaslar normal','Göz kasları etkilenir, gözleri kapatmak da güçleşebilir. [[K7 s. 1179]]'],
    ['II','Hafif güçsüzlük','Göz dışı kaslar','Göz dışı güçsüzlük hafiftir, eşlik eden oküler güçsüzlüğün şiddeti sınıfı belirlemez. [[K7 s. 1179]]'],
    ['III','Orta güçsüzlük','Göz dışı kaslar','Oküler tutulum herhangi bir şiddette olabilir, sınıfı göz dışı kaslardaki orta dereceli kayıp belirler. [[K7 s. 1179]]'],
    ['IV','Ağır güçsüzlük','Göz dışı kaslar','Göz dışı kaslarda ağır güç kaybı vardır ve buna her şiddette oküler bulgu eşlik edebilir. [[K7 s. 1180]]'],
    ['V','Entübasyon','Rutin postop bakım hariç','Rutin postoperatif uygulama dışında entübasyon, mekanik ventilasyon uygulansın veya uygulanmasın, sınıf V demektir. [[K7 s. 1180]] Entübe edilmeden beslenme tüpü gereken hasta IVb sayılır. [[K7 s. 1180]]']
  ],
  solunum:[
    ['Üst hava yolu','Kas tonusu düşük','Obstrüksiyon / uyku apnesi','Üst hava yolu tıkanması veya obstrüktif uyku apnesinde noninvaziv ventilasyon, tonsillektomi, adenoidektomi ya da iki girişim birlikte düşünülebilir. [[K7 s. 1183]]'],
    ['Göğüs duvarı','Kompliyans bozuk','Restriksiyon / atelektazi / skolyoz','Akciğer hacmini artıran manevralar ve skolyoza yönelik cerrahi, göğüs duvarı sorunu için bildirilen seçeneklerdir. [[K7 s. 1183]]'],
    ['İnspirasyon','İnspiratuvar kaslar zayıf','Sekresyon temizliği yetersiz','Restriksiyon ve atelektazi de gelişebilir. [[K7 s. 1183]] Solunum kas eğitimi, akciğer hacmini artıran manevralar ve hava yolu temizleme tedavileri kullanılabilir. [[K7 s. 1183]]'],
    ['Yutma','Disfaji','Aspirasyon / yineleyen enfeksiyon','Bronşektazi, fibrozis ve oksijenasyon bozukluğu gelişebilir. [[K7 s. 1183]] Beslenme terapisi, tüple enteral beslenme ve hava yolunu temizlemeye yönelik tedaviler düşünülür. [[K7 s. 1183]]'],
    ['Ventilasyon','Solunum yetersizliği','Akut veya kronik solunum yetmezliği','Noninvaziv ventilasyon ya da trakeostomi tüpü aracılığıyla invaziv ventilasyon seçenekleri değerlendirilir. [[K7 s. 1183]]']
  ],
  kriz:[
    ['Güç artar','Edrofonyum sonrası güç artışı','Myastenik kriz lehine','Kitabın tarif ettiği testte 10 mg’a kadar intravenöz edrofonyum sonrası gücün artması myastenik krizi düşündürür. [[K7 s. 1185]]'],
    ['Güç azalır','Edrofonyum sonrası kötüleşme','Kolinerjik kriz lehine','Aynı testte güçsüzlüğün artması kolinerjik krizi destekler. [[K7 s. 1185]] Aşırı antikolinesteraz alımında salya artışı, ishal, miyozis ve bradikardiye bakılır. [[K7 s. 1185]]'],
    ['Yanıt belirsiz','Belirsiz test veya belirgin kolinerjik bulgu','Antikolinesterazı kes ve yakından izle','Sonuç kuşkuluysa ya da kolinerjik aşırı etkinlik açıksa tüm kolinesteraz inhibitörleri kesilir ve hasta yoğun bakımda veya yakın gözlem biriminde izlenir. [[K7 s. 1185]]']
  ],
  blok:[
    ['Volatil','Derin volatil anestezi','Gevşeme yeterli olabilir','Tek başına derin volatil anestezi trakeal entübasyon ve çoğu girişim için yeterli gevşeme sağlayabilir. [[K7 s. 1187]] Yazarlar volatil anestezi ile timektomide nondepolarizan bloköre gerek duymadıklarını bildirir. [[K7 s. 1188]]'],
    ['Süksinilkolin','Görece direnç veya uzamış etki','Doz artarsa süre uzayabilir','Kitap, direnç söz konusuysa dozun 2 mg/kg’a çıkarılabileceğini ve paralizinin 5–10 dakika uzayabileceğini belirtir. [[K7 s. 1187–1188]]'],
    ['Nondepolarizan','Çok belirgin duyarlılık','Gerekirse küçük doz ve yakın izlem','Defasikülasyon için kullanılan doz bile bazı hastalarda tama yakın paralizi yapabilir. [[K7 s. 1188]] Blokör gerekirse nispeten kısa etkili bir nondepolarizan ajan küçük dozlarda tercih edilir. [[K7 s. 1188]]']
  ],
  derlenme:[
    ['Timektomi','Ekstübasyon öncesi','Ventilasyon yeterli mi?','Sinir stimülatörüyle blok yakından izlenir ve ekstübasyondan önce ventilasyon işlevi dikkatle değerlendirilir. [[K7 s. 1188]]'],
    ['Anne','Son trimester ve erken lohusalık','Güçsüzlük artabilir','Epidural anestezi, genel anesteziyle ilişkili solunum depresyonu ve kas gevşetici sorunlarından kaçınmayı sağladığı için genellikle tercih edilir. [[K7 s. 1188]] Çok yüksek motor blok da hipoventilasyona yol açabilir. [[K7 s. 1188]]'],
    ['Yenidoğan','Plasentadan geçen reseptör antikorları','Geçici neonatal myasteni','Doğumdan sonraki 1–3 hafta boyunca geçici myasteni görülebilir ve bebekte entübasyon ile mekanik ventilasyon gerekebilir. [[K7 s. 1188]]']
  ]
};
const KL10A_PLAK = [
  {x:502,y:264,ad:'Motor sinir ucu',metin:'Myastenide güçsüzlüğü açıklayan hasar, bu sinir ucunun karşısındaki kas zarında gelişir. [[K7 s. 1180]]'},
  {x:644,y:421,ad:'Nikotinik asetilkolin reseptörü',metin:'Otoantikorlar postsinaptik reseptörleri yıkabilir veya işlevsiz bırakabilir. [[K7 s. 1180]]'},
  {x:251,y:567,ad:'Son plak zarı',metin:'Reseptör kaybına ek olarak kompleman aracılı hasar postsinaptik zarı etkiler. [[K7 s. 1180]]'}
];
const kl10aViz = (id,ad,foot) => `<div class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="kl10a_${id}">${(id === 'plak' ? KL10A_PLAK.map(n=>n.metin) : (KL10A_DALLAR[id] || []).map(d=>d[3])).map(m=>'<p>'+m+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${foot ? '<p class="viz-foot">'+foot+'</p>' : ''}</div>`;
const kl10aListe = satirlar => '<dl class="kl10a-liste">'+satirlar.map(([ad,metin])=>'<div><dt>'+ad+'</dt><dd>'+metin+'</dd></div>').join('')+'</dl>';
SAYFALAR['dersler/klinik/10a'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 10 · Ders 10a', baslik:'Myastenia gravis: patofizyoloji, ilaç etkileşimleri ve anestezi yönetimi',
  lede:'Çift görmeyle başvuran hasta ile sekresyonlarını yutamayan hastanın anestezi planı nasıl değişir? Timektomiden sonra kimin ventilasyon desteğine ihtiyacı olabilir?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${[['kavsak','Motor son plak'],['klinik','Klinik sınıf'],['solunum','Solunum'],['tedavi','Tedavi ve kriz'],['ameliyat','Anestezi'],['derlenme','Derlenme ve gebelik'],['p1','Part I'],['p2','Part II'],['ozet','Özet']].map(([id,ad])=>'<button type="button" data-scroll="kl10a-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl10a-kavsak"><h2>Kas neden çabuk yorulur?</h2>
<p class="intro">Myastenia graviste otoimmün hasarın hedefi nöromüsküler kavşağın kas tarafıdır. [[K7 s. 1176]]</p>
${kl10aViz('plak','Motor son plakta hedefi bulun')}
<p>Antikorlar postsinaptik asetilkolin reseptörlerini yıkar veya işlevsiz bırakır, kompleman da son plak zarını zedeler. [[K7 s. 1180]] Böylece hem reseptör sayısı hem kalan reseptörlerin işlevi azalır ve iskelet kasında güçsüzlük ile kolay yorulma ortaya çıkar. [[K7 s. 1179–1180]]</p>
<p><a href="#/dersler/fizyoloji/53">Normal iletimi gözden geçirin · Sinapslar ve nöromüsküler kavşak</a></p>
${kl10aListe([
['Kimlerde görülür?','Tahmini prevalans milyonda 50–200’dür. [[K7 s. 1179]] İnsidans kadınlarda yaşamın üçüncü on yılında, erkeklerde ise üçüncü ve altıncı on yıllarda tepe yapar. [[K7 s. 1179]]'],
['Antikor ve timus','Nikotinik reseptöre karşı IgG, jeneralize hastaların %85–90’ında saptanır, oküler formda bildirilen oran %50–70’e ulaşır. [[K7 s. 1180]] Hastaların %10–15’inde timoma gelişir ve yaklaşık %70’inde histolojik inceleme timusta lenfoid foliküler hiperplazi gösterir. [[K7 s. 1180]]'],
['Eşlik eden hastalıklar','Hastaların %10’una varan bir bölümünde hipotiroidi, hipertiroidi, romatoid artrit veya sistemik lupus eritematozus gibi başka otoimmün hastalıklar görülür. [[K7 s. 1180–1181]]'],
['Onkoloji öyküsü','İmmün kontrol noktası inhibitörlerinden nivolumab, pembrolizumab ve ipilimumab infüzyonları akut seronegatif myasteni ile ilişkilendirilmiştir. [[K7 s. 1181]]']
])}</section>
<section class="wrap blk ders-sec" id="kl10a-klinik"><h2>Göz bulgusundan klinik sınıfa</h2>
<p class="intro">MGFA sınıflaması güç kaybının şiddetini ve hangi kasların etkilendiğini birlikte tanımlar. [[K7 s. 1179–1180]]</p>
${kl10aViz('sinif','MGFA sınıfı: hangi kas grubu ne kadar zayıf?','Kas lifi dilimleri hafif/orta/ağır güçsüzlüğü gösterir; II–IV için a ve b alt tipleri yan yanadır. MGFA sınıflaması (Tablo 29–2). [[K7 s. 1179–1180]]')}
<p><b>II, III ve IV için alt tip.</b> Ekstremite veya aksiyel kaslar baskın, orofarinks daha hafif etkilenmişse “a” alt tipi seçilir. [[K7 s. 1179–1180]] Orofarinks veya solunum kasları baskınsa “b” seçilir, ekstremite ve aksiyel kasların tutulumu daha hafif veya eşit olabilir. [[K7 s. 1179–1180]]</p>
<p>Güçsüzlük asimetrik olabilir, bir kas grubuyla sınırlı kalabilir ya da yaygınlaşabilir. [[K7 s. 1182]] Eforla hızla belirginleşir, istirahatle azalır. [[K7 s. 1182]] Alevlenmeleri kısmi veya tam remisyonlar izleyebilir. [[K7 s. 1182]] Enfeksiyon, stres, cerrahi ve gebeliğin etkisi öngörülemez, ancak çoğu kez alevlenme görülür. [[K7 s. 1182]]</p>
${kl10aListe([
['Oküler','En sık göz kasları etkilenir ve değişken pitozis ile diplopi görülür. [[K7 s. 1182]]'],
['Bulbar','Larinks ve farinks güçsüzlüğü konuşmayı, çiğnemeyi, yutmayı ve sekresyon temizliğini bozabilir, pulmoner aspirasyona neden olabilir. [[K7 s. 1182]]'],
['Ağır hastalık','Proksimal kaslar, özellikle boyun ve omuz kasları zayıflar ve solunum kasları da sıklıkla etkilenir. [[K7 s. 1182]]']
])}
<h3>Hangi hastalıklar myasteniyi taklit eder?</h3>
${kl10aListe([
['Kavşak','Konjenital myastenik sendromlar, Lambert–Eaton sendromu ve botulizm ayırıcı tanıya girer. [[K7 s. 1181]]'],
['Kraniyal sinir bulguları','Diyabet, intrakraniyal anevrizma, orbital kırık gibi travmalar ve doğumsal Duane sendromu düşünülür. [[K7 s. 1181]] Bazal menenjit, kavernöz sinüs sendromları, bazal menenjiyom ve Horner sendromu da benzer bulgular verebilir. [[K7 s. 1181]]'],
['Kas ve sinir sistemi','Miyotonik ve okülofaringeal kas distrofileri, kronik progresif eksternal oftalmopleji gibi mitokondriyal miyopatiler, inme ve demiyelinizan hastalıklar değerlendirilir. [[K7 s. 1181]] Motor nöron hastalığı ve tiroid hastalıkları gibi metabolik nedenler de ayırıcı tanıdadır. [[K7 s. 1182]]']
])}</section>
<section class="wrap blk ders-sec" id="kl10a-solunum"><h2>Solunum bozulduğunda hangi işlev aksıyor?</h2>
<p class="intro">Nedeni açıklanamayan akut solunum yetmezliğinde kalıtsal veya edinsel nöromüsküler hastalık düşünülür. [[K7 s. 1178]]</p>
${kl10aViz('solunum','Solunum pompasının hangi halkası bozuldu?','Önden şematik görünüm; hacim izi şematiktir. Solunum komplikasyonları ve tedavileri (Tablo 29–4). [[K7 s. 1182–1183]]')}
${kl10aViz('solunum_res','Solunum pompasının anatomik halkaları ve aspirasyon riski')}
<p>Kasın kendisi, onu uyaran sinir veya nöromüsküler kavşak hastalanabilir. [[K7 s. 1177]] Bu hastalar tanı, komplikasyon tedavisi veya başka girişimler için ameliyathanede ya da ameliyathane dışında görülebilir. [[K7 s. 1177]] Acilde, serviste veya yoğun bakımda başvuru nedeni hızla ilerleyen, yaşamı tehdit eden solunum bozukluğu olabilir. [[K7 s. 1177–1178]]</p>
<p>Genel düşkünlük, solunum kası zayıflığı ve blokör duyarlılığı ameliyat sonrası ventilasyon yetmezliği, aspirasyon ve pnömoniye zemin hazırlar. [[K7 s. 1178]] Yürüme güçlüğü ve düşmeler derlenmeyi geciktirebilir, kardiyak tutulum kardiyomiyopati veya ritim bozukluğuyla ortaya çıkabilir. [[K7 s. 1178]]</p>
<h3>Akut nöromüsküler solunum yetmezliğinde ayırıcı tanı</h3>
${kl10aListe([
['Sinir, kavşak ve kas','Guillain–Barré sendromu, myastenia gravis, Batı Nil miyelopatisi, paraneoplastik nöropati, motor nöron hastalığı, endokrin ve mitokondriyal miyopatiler ile asit maltaz eksiklikleri düşünülür. [[K7 s. 1178]]'],
['Metabolik ve sistemik','Hipofosfatemi, hipokalemi veya hiperkalemi, hipermagnezemi, vaskülit ve akut porfiri olası nedenlerdir. [[K7 s. 1178]]'],
['Maruziyet','Organofosfat veya sarin zehirlenmesi, kene paralizisi, botulizm, tetrodotoksin veya ciguatera ile balık zehirlenmesi ve yılan ısırığı sorgulanır. [[K7 s. 1178]]']
])}
<p>Nöromüsküler hastalık yelpazesi ALS’yi, akut flask paralizi, tetanos ve botulizm gibi enfeksiyöz tabloları, Charcot–Marie–Tooth hastalığını ve polimiyoziti de içerir. [[K7 s. 1177]]</p>
<details><summary>Diğer hastalıklarda perioperatif ipuçları</summary><p>Lambert–Eaton ve diğer paraneoplastik sendromlarda hem depolarizan hem nondepolarizan blokörlere belirgin duyarlılık olabilir. [[K7 s. 1176]] Becker, Duchenne, fasiyoskapulohumeral ve miyotonik distrofiler kas hastalıkları arasındadır. [[K7 s. 1177]] Solunum kası dejenerasyonu öksürüğü zayıflatır, sekresyon birikimi ve sık enfeksiyona yol açar. [[K7 s. 1177]] Kalp kası dejenerasyonu sıkken dilate veya hipertrofik kardiyomiyopati hastaların yalnız %10’unda görülür. [[K7 s. 1177]]</p><p>Kitap Duchenne ve Becker distrofilerinde öngörülemez yanıt, ağır hiperkalemi ve malign hipertermi tetikleme riski nedeniyle süksinilkolinden kaçınılmasını belirtir. [[K7 s. 1177]] Periyodik paralizide amaç atağı önlemektir, plazma potasyumu sık ölçülüp düzeltilir ve aritmi açısından EKG izlenir. [[K7 s. 1177]] Blokör yanıtı değişken olduğundan nöromüsküler işlev izlenir, hipokalemik tipte nondepolarizanlara duyarlılık artabilir. [[K7 s. 1177]] <a href="#/dersler/klinik/10b">Bu tabloları ders 10b’de inceleyin.</a></p></details></section>
<section class="wrap blk ders-sec" id="kl10a-tedavi"><h2>Güçsüzlük arttığında hastalık mı, tedavi mi sorumlu?</h2>
<p class="intro">Myastenik kriz mekanik ventilasyon gerektiren alevlenmedir ve nedeni belirsiz akut solunum yetmezliğinde akla gelmelidir. [[K7 s. 1181]]</p>
${kl10aViz('kriz','Edrofonyum testi: kavşakta ne olur, güç nasıl değişir?','Kas gücü izi şematiktir; doz (≤ 10 mg IV) ve muskarinik bulgular kitaptandır. [[K7 s. 1185]]')}
<p>Antikolinesterazlar motor son plakta asetilkolinesterazı baskılayarak kavşaktaki asetilkolini artırır. [[K7 s. 1185]] En sık kullanılan piridostigmin ağızdan alındığında 2–4 saat etkilidir. [[K7 s. 1185]] Hafif hastalıkta antikolinesteraz tek başına yeterli olabilirken orta ve ağır hastalıkta bağışıklığı düzenleyen tedavi eklenir. [[K7 s. 1185]] Genellikle önce kortikosteroid denenir, sonra diğer ajanlar değerlendirilir. [[K7 s. 1185]]</p>
<h3>Güçsüzlüğü artırabilen ilaçları öyküde arayın</h3>
${kl10aListe([
['Kardiyovasküler','β-blokerler, lidokain, prokainamid, kinidin ve verapamil. [[K7 s. 1184]]'],
['Antibiyotikler','Ampisilin, azitromisin, siprofloksasin, klaritromisin, eritromisin, gentamisin, neomisin, streptomisin, sülfonamidler, tetrasiklin ve tobramisin. [[K7 s. 1184]]'],
['Santral sinir sistemi','Klorpromazin, lityum, fenitoin ve triheksifenidil. [[K7 s. 1184]]'],
['İmmünolojik ve romatolojik','Kortikosteroidler, interferon alfa, klorokin ve D-penisilamin. [[K7 s. 1184–1185]]'],
['Diğer','İyotlu radyokontrast maddeler, magnezyum ve nondepolarizan nöromüsküler blokörler. [[K7 s. 1185]]']
])}
<h3>Tedavi seçerken hangi etki ve riskler gözetilir?</h3>
${kl10aListe([
['Piridostigmin','Asetilkolinesteraz inhibisyonu semptomları azaltır, ancak otonom kolinerjik etkiler görülebilir ve aşırı etki kolinerjik krize ilerleyebilir. [[K7 s. 1185–1186]]'],
['Prednizon veya prednizolon','İmmünmodülasyon sağlar, glukokortikoid etkileri doza bağlı ve yaygındır. [[K7 s. 1186]] Gastrointestinal kanama ve Cushingoid görünüm riski vardır. [[K7 s. 1186]]'],
['Azatiyoprin','B ve T hücrelerini baskılar, bulantı, kusma, yorgunluk, enfeksiyon ve gece terlemesi görülebilir. [[K7 s. 1186]] Lökopeni ve karaciğer toksisitesi gözetilir. [[K7 s. 1186]]'],
['Mikofenolat mofetil','B ve T hücresi baskılanmasına bulantı, kusma, ishal, eklem ağrısı, enfeksiyon ve yorgunluk eşlik edebilir. [[K7 s. 1186]] Lökopeni ve progresif multifokal lökoensefalopati riski taşır, gebelikte kontrendikedir. [[K7 s. 1186]]'],
['Rituksimab','B hücrelerini baskılar, bulantı, enfeksiyon ve infüzyonla ilişkili sorunlar görülebilir. [[K7 s. 1186]] Progresif multifokal lökoensefalopati riski vardır. [[K7 s. 1186]]'],
['Metotreksat','Folat metabolizmasını baskılar, bulantı, enfeksiyon ve akciğer hastalığına yol açabilir. [[K7 s. 1186]] Lökopeni ve hepatotoksisite riski taşır, gebelikte kontrendikedir. [[K7 s. 1186]]'],
['Siklosporin','T hücrelerini ve doğal öldürücü hücreleri baskılar, bulantı, hipertansiyon, enfeksiyon ve hipertrikoz görülebilir. [[K7 s. 1186]] Böbrek toksisitesi gözetilir. [[K7 s. 1186]]'],
['Takrolimus','T hücrelerini ve doğal öldürücü hücreleri baskılar, bulantı, enfeksiyon, akciğer hastalığı, hipertansiyon ve nöropsikiyatrik sorunlar görülebilir. [[K7 s. 1186]] Hem karaciğer hem böbrek toksisitesi riski vardır. [[K7 s. 1186]]'],
['Siklofosfamid','B ve T hücrelerini baskılar, bulantı, kusma, alopesi, tırnak ve deride renk değişikliği, enfeksiyon ve lökopeni gelişebilir. [[K7 s. 1186]]'],
['İntravenöz immünoglobulin','B ve T hücrelerini baskılar ve otoantikorları nötralize eder. [[K7 s. 1186]] Bulantı, baş ağrısı, ateş, hipo- veya hipertansiyon ve yerel deri reaksiyonları görülebilir. [[K7 s. 1186]] Kitap riskler arasında IgA eksikliği ve alerjik reaksiyonları sayar. [[K7 s. 1186]]']
])}
<p>Plazmaferez disfaji veya solunum yetmezliği gelişenlerde ve timektomi dâhil cerrahiden önce kas gücünü normale getirmek için kullanılır. [[K7 s. 1185]] Tümör olmasa bile 55 yaşından genç hastaların %85’ine varan bir bölümünde timektomiden sonra klinik iyileşme görülür, ancak bu yarar birkaç yıl gecikebilir. [[K7 s. 1185]]</p></section>
<section class="wrap blk ders-sec" id="kl10a-ameliyat"><h2>Ameliyata hazırlık ve kas gevşetici seçimi</h2>
<p class="intro">Anestezi planına hastalığın yakın dönemdeki seyrini, tutulan kas gruplarını, ilaç tedavisini ve eşlik eden hastalıkları değerlendirerek başlayın. [[K7 s. 1187]]</p>
${kl10aViz('blok','Kas gevşetici yanıtı: twitch–zaman eğrisi ve TOF','Eğriler şematiktir; 2 mg/kg ve +5–10 dk kitaptandır. Zaman ekseni ölçeksizdir; TOF çubukları yalnız şemadır, kitapta TOF sönmesi anlatılmaz. [[K7 s. 1187–1188]]')}
<p>Hasta timektomiye, hastalıkla ilgisiz başka bir ameliyata veya obstetrik girişime gelebilir, işlemden önce hastalık tedavisi en iyi düzeye getirilir. [[K7 s. 1186]] Timektomi planlanan hastada güç giderek azalırken başka elektif cerrahiye gelen hastada hastalık iyi kontrol altında veya remisyonda olabilir. [[K7 s. 1187]]</p>
${kl10aListe([
['Solunum ve orofarinks','Solunum ve orofarinks kaslarında güçsüzlüğü olan hastaya ameliyattan önce intravenöz immünoglobulin veya plazmaferez uygulanmalıdır. [[K7 s. 1186]] Güç normale gelirse postoperatif solunum komplikasyonlarının sıklığının aynı girişimi geçiren myastenisi olmayan hastalardaki düzeye yaklaşması beklenir. [[K7 s. 1186–1187]]'],
['Aspirasyon ve premedikasyon','Bulbar veya solunum kası tutulumunda aspirasyon ve pnömoni riski artar. [[K7 s. 1187]] H₂ blokeri ya da proton pompası inhibitörüyle premedikasyon ve pulmoner hijyene özen gösterilmesi riski azaltabilir. [[K7 s. 1187]] Opioid ve benzodiazepinlerin solunumu baskılayıcı etkisine sıklıkla duyarlılık olduğundan premedikasyonda bu ilaçlardan kaçınılabilir veya çok dikkatli kullanılabilir. [[K7 s. 1187]]'],
['Süregelen tedavi','Antikolinesteraz, immünosüpresan ve steroid tedavilerinin perioperatif dönemde ayarlanması gerekebilir. [[K7 s. 1187]] Özellikle ileri jeneralize hastalıkta antikolinesterazın kesilmesi gücü belirgin biçimde azaltabilir. [[K7 s. 1187]]'],
['Genel anestezi','Blokörler dışında standart anestezikler kullanılabilir, ancak orta doz propofol veya opioid bile belirgin solunum depresyonu yapabilir. [[K7 s. 1187]] Volatil ajan temelli genel anestezi sık kullanılır ve birçok klinisyen nöromüsküler blokörü tümüyle dışarıda bırakır. [[K7 s. 1187]]']
])}
<p><a href="#/dersler/farmakoloji/12a">Nöromüsküler kavşak ve blok monitörizasyonu</a></p></section>
<section class="wrap blk ders-sec" id="kl10a-derlenme"><h2>Ventilasyon planı, ilaçların yeniden başlanması ve gebelik</h2>
<p class="intro">Timektomiden sonra ventilasyon gereksinimini öngörmek için ameliyat öncesi kas gücü ölçümleri kadar hastalık süresi ve ilaç dozu da önemlidir. [[K7 s. 1188]]</p>
${kl10aViz('derlenme','Timektomi eşikleri, gebelik ve yenidoğan zaman çizelgesi','Gösterge eşikleri kitaptandır (ibre −20 cmH₂O örneğini gösterir); güçsüzlük eğrisi şematiktir. [[K7 s. 1188]]')}
${kl10aViz('timus','Ön mediasten ve timus anatomisi (timektomi alanı)')}
<h3>Timektomi sonrası ventilasyon gereksinimini öngören bulgular</h3>
${kl10aListe([
['Öykü','Hastalık süresinin 6 yıldan uzun olması ve eşlik eden akciğer hastalığı ayrı ayrı öngördürücü bulgulardır. [[K7 s. 1188]]'],
['İnspiratuvar güç','Kitabın verdiği örnek −20 cmH₂O’dur, yani tepe inspiratuvar basınç −25 cmH₂O kadar negatif değildir. [[K7 s. 1188]]'],
['Vital kapasite','Kitabın timektomi için verdiği eşik 4 mL/kg’ın altıdır. [[K7 s. 1188]]'],
['İlaç yükü','Günlük piridostigmin dozunun 750 mg’ı aşması ventilasyon gereksinimiyle ilişkilidir. [[K7 s. 1188]]']
])}
<p>Oral alım yeniden başladığında antikolinesteraz gecikmeden verilir, gerektiğinde parenteral uygulamada oral dozun 1/30’u kullanılabilir. [[K7 s. 1187]] Ameliyat sonrasında doz gereksinimi değişebilir, vagal refleksler artabilir ve hiperperistaltizm bağırsak anastomozunu tehlikeye sokabilir. [[K7 s. 1187]] Plazma kolinesterazının da baskılanması teorik olarak ester tipi lokal anesteziklerin ve süksinilkolinin etkisini uzatabilir. [[K7 s. 1187]]</p>
<p class="note plain"><b>Atlas notu.</b> Kitap vital kapasite eşiğini 4 mL/kg verir; bu değer normal tidal hacmin bile altındadır. Bu öngördürücülerin dayandığı Leventhal ölçütlerinde eşik vital kapasite &lt; 2,9 L’dir.</p></section>
<section class="wrap blk ders-sec" id="kl10a-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi bağımsız değerlendirin.</p>
<div data-viz="mtf" data-q="kl10a-1"></div><div data-viz="mtf" data-q="kl10a-2"></div><div data-viz="mtf" data-q="kl10a-3"></div></section>
<section class="wrap blk ders-sec" id="kl10a-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Timektomi öncesi görüşme</h3><p>Myastenia gravis nedeniyle timektomi planlanan hastada yutma ve solunum kaslarının gücünü nasıl değerlendirirsiniz? Bulgularınız ilaç seçimini ve ekstübasyon planını nasıl değiştirir?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Hastalığın yakın dönemdeki seyrini, kas gruplarını, mevcut tedaviyi ve akciğer hastalığını sorgular, bulbar tutulum varsa aspirasyon ve pnömoni riskini belirtirim. [[K7 s. 1187]]</li>
<li>Solunum ve orofarinks kaslarında güçsüzlük varsa girişim öncesinde intravenöz immünoglobulin veya plazmaferezle güç kazanmayı hedeflerim. [[K7 s. 1186]]</li>
<li>Opioid ve benzodiazepin premedikasyonunu dikkatle değerlendirir, volatil anestezi altında blokörsüz entübasyon ve cerrahi olasılığını tartarım. [[K7 s. 1187]]</li>
<li>Gerekirse kısa etkili bir nondepolarizan blokörü küçük dozda verir ve sinir stimülatörüyle yakından izlerim. [[K7 s. 1188]]</li>
<li>Ekstübasyondan önce ventilasyonu değerlendirir, hastalık süresi, akciğer hastalığı, inspiratuvar basınç, vital kapasite ve piridostigmin dozunu birlikte ele alırım. [[K7 s. 1188]]</li>
<li>Oral alım başlar başlamaz antikolinesterazı yeniden verir, doz gereksinimindeki değişikliği ve vagal etkileri izlerim. [[K7 s. 1187]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Bir dala süksinilkolin, diğerine nondepolarizan blokör yazın. Her dalda beklenen yanıtı ve ekstübasyon öncesinde hangi işlevi kontrol edeceğinizi anlatın.</div>
<h3>Olası ek sorular</h3><ul><li>Beslenme tüpü gereksinimi ile entübasyon MGFA sınıfını nasıl değiştirir?</li><li>Güçsüzlüğe miyozis ve bradikardi eklenirse hangi krizi düşünürsünüz?</li><li>Epidural motor blok çok yükselirse ne olur ve doğumdan sonra yenidoğanı hangi açıdan izlersiniz?</li></ul></section>
<section class="wrap blk ders-sec" id="kl10a-ozet"><h2>Özet</h2><ul class="ozet">
<li>Postsinaptik reseptörlerin sayı ve işlev kaybına kompleman aracılı son plak hasarı eşlik eder. [[K7 s. 1180]]</li>
<li>Dalgalanan göz bulguları sık görülür, ses, yutma ve sekresyon temizliğindeki bozulma bulbar tutulumu düşündürür. [[K7 s. 1182]]</li>
<li>Antikolinesteraz fazlalığı kas gücünü azaltabilir ve muskarinik bulgularla kolinerjik krize yol açabilir. [[K7 s. 1185]]</li>
<li>Gevşeme için volatil anestezi yeterli olabilir, nondepolarizanların küçük dozları bile belirgin paralizi yapabilir. [[K7 s. 1187–1188]]</li>
<li>Timektomi sonrası ventilasyon planı klinik öykü, inspiratuvar güç, vital kapasite ve günlük piridostigmin dozu ile şekillenir. [[K7 s. 1188]]</li>
<li>Doğumdan sonra hem annede artan güçsüzlük hem bebekte geçici myasteni solunum desteği açısından önemlidir. [[K7 s. 1188]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="10a"></div><nav class="ders-gec"><a href="#/dersler/klinik/09c">← Psikiyatrik hastalıklar, nöroleptik malign sendrom, madde kullanımı ve EKT</a><a href="#/dersler/klinik/10b">Sonraki: Paraneoplastik nöromüsküler sendromlar, kas distrofileri, miyotoniler ve periyodik paralizi →</a></nav></section>`
};
