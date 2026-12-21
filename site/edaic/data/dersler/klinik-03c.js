VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03c-1'] = {
  no: 1, kagit: 'Paper B · Klinik anestezi', kok: 'Miyokart iskemisi ve angina tipleri', kaynak: '[[K7 s. 724–726]]',
  onermeler: [
    {t:'Kararsız anginada “yeni başlangıç”, son 6 ay içinde başlamış anginayı anlatır.', d:false, n:'Ölçüt, son 2 ay içinde başlamış ve günde üçten fazla ağır veya sık atakla seyreden anginadır. [[K7 s. 725]]'},
    {t:'Kararsız anginalı hastaların %80’inden fazlasında en az bir ana koroner arterde kritik darlık vardır.', d:true, n:'Kararsız anginada bir veya daha çok ana koroner arterde kritik darlık hastaların %80’inden fazlasında bulunur. [[K7 s. 725]]'},
    {t:'Darlık %70’e ulaştığında distal yatak genellikle en geniş kompansatuvar dilatasyondadır.', d:true, n:'Bu nedenle akım istirahatte yeterli olabilir, ancak gereksinim artınca yetersiz kalır. [[K7 s. 726]]'},
    {t:'Koroner spazm en çok sabit eşikli klasik efor anginasında görülür.', d:false, n:'Spazm değişken eşikli anginada daha sık, sabit eşikli klasik efor anginasında daha seyrektir. [[K7 s. 726]]'},
    {t:'Diyabetli hastalarda sessiz iskemi daha sıktır.', d:true, n:'Diyabetli hastalarda sessiz iskemi sıklığı artmıştır. [[K7 s. 726]]'}
  ]
};
VERI.sorular['kl03c-2'] = {
  no: 2, kagit: 'Paper B · Klinik anestezi', kok: 'Antianginal ilaçlar ve anestezik etkileşimler', kaynak: '[[K7 s. 727–731]]',
  onermeler: [
    {t:'Optimal β-blokajda hedef dinlenme kalp hızı 60–70/dk’dır.', d:false, n:'Hedef dinlenme kalp hızı 50–60/dk, eforla artış 20/dk’nın altındadır. [[K7 s. 727]]'},
    {t:'Bütün kalsiyum kanal blokerleri depolarizan ve nondepolarizan nöromüsküler blokerlerin etkisini artırır.', d:true, n:'Ayrıca volatil ajanların dolaşım etkilerini de güçlendirirler. [[K7 s. 730]]'},
    {t:'Nitratların darlıktaki küçük genişlemeyle akımı artırması, akımın yarıçapın karesiyle orantılı olmasına dayanır.', d:false, n:'Akım yarıçapın dördüncü kuvvetiyle orantılıdır. [[K7 s. 730]]'},
    {t:'Ventrikül işlevi iyi hastada sürekli VT dışındaki ventriküler ektopiyi tedavi etmek sağkalımı iyileştirmez.', d:true, n:'Bu tedavi sağkalımı iyileştirmez, mortaliteyi artırabilir. [[K7 s. 731]]'},
    {t:'Kardiyoselektif β-blokerlerin seçiciliği dozdan bağımsızdır.', d:false, n:'Seçicilik doza bağımlı olma eğilimindedir; reaktif hava yolu olan hastada bu ajanlar da dikkatle kullanılır. [[K7 s. 728]]'}
  ]
};
VERI.sorular['kl03c-3'] = {
  no: 3, kagit: 'Paper B · Klinik anestezi', kok: 'İskemik kalp hastalığında preoperatif değerlendirme', kaynak: '[[K7 s. 731–738]]',
  onermeler: [
    {t:'Riskli hastada ameliyat günü β-bloker başlamak perioperatif riski azaltır.', d:false, n:'Ameliyat günü β-bloker başlanmamalıdır; kılavuz bunu zararlı sayar. [[K7 s. 733]]'},
    {t:'İlaç salınımlı stentten sonra elektif kalp dışı cerrahi ideal olarak 365 gün ertelenir.', d:true, n:'180 günden sonra cerrahi düşünülebilir, ancak ideal bekleme 365 gündür. [[K7 s. 733]]'},
    {t:'Egzersiz EKG’sinin genel duyarlılığı %90, özgüllüğü %65’tir.', d:false, n:'Genel duyarlılık %65, özgüllük %90’dır; üç damar veya sol ana koroner hastalığında duyarlılık %85’e çıkar. [[K7 s. 736]]'},
    {t:'Normal miyokart perfüzyon sintigrafisinin negatif öngörü değeri yaklaşık %99’dur.', d:true, n:'Perfüzyon çalışmalarının duyarlılığı yüksek, özgüllüğü ise orta düzeydedir. [[K7 s. 737]]'},
    {t:'Uzun QT ile birlikte olan polimorf taşiaritmiler en iyi pacing veya magnezyuma yanıt verir.', d:true, n:'Normal QT ile olan polimorf ventriküler aritmiler ise geleneksel antiaritmiklere yanıt verir. [[K7 s. 735]]'}
  ]
};

const KL03C_NAV = [
  ['neden','İskemi nedenleri'], ['angina','Angina tipleri'], ['darlik','Darlık ve akım'], ['tedavi','Tedavi ilkeleri'],
  ['bbloker','β-blokerler'], ['kkb','Kalsiyum kanal blokerleri'], ['nitrat','Nitrat ve diğerleri'], ['risk','Risk ve kılavuz'],
  ['oyku','Öykü, muayene, EKG'], ['test','Özel testler'], ['premed','Premedikasyon'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
// Şekil öğelerinin metinleri: şekil kurulmadan da okunur, tasarımcı adım/nokta metni olarak kullanır.
const KL03C_OKUMA = {
  denge: [
    ['Sunum azalır','Koroner aterosklerozu, tromboz veya vazospazm ile ağır hipotansiyon, hipoksemi ya da anemi miyokardın oksijen sunumunu kısıtlar. [[K7 s. 724]]'],
    ['Gereksinim artar','Ağır hipertansiyon veya taşikardi, özellikle ventrikül hipertrofisi varsa, iskemi başlatabilir. [[K7 s. 724]]'],
    ['Kapak hastalığı','Ağır aort darlığı veya aort yetersizliği de sık nedenler arasındadır. [[K7 s. 724]]']
  ],
  angina: [
    ['Kararsız','Atakların şiddetinde, sıklığında (günde üçten fazla) ya da süresinde ani artış (kreşendo angina); istirahat anginası; ya da son 2 ayda başlamış, ağır veya sık (günde üçten fazla) ataklı angina. [[K7 s. 725]]'],
    ['Kronik stabil','Ağrı çoğunlukla substernaldir, eforla gelir, boyna veya kola yayılır, istirahat ya da nitrogliserinle geçer. [[K7 s. 725]] Epigastrik, sırt, boyun ağrısı ya da ventrikül disfonksiyonuna bağlı geçici nefes darlığı (angina eşdeğeri) olabilir. [[K7 s. 725–726]]'],
    ['Vazospastik','Prinzmetal anginasında epizotların çoğu epikardiyal damardaki mevcut darlıkta olur; duygusal sıkıntı ve hiperventilasyon tetikler. [[K7 s. 726]] Spazm değişken eşikli anginada sık, sabit eşikli efor anginasında seyrektir. [[K7 s. 726]]'],
    ['Sessiz','Efor dışı ve sessiz iskemi özellikle ameliyattan sonra oldukça sıktır, diyabetli hastada daha sık görülür. [[K7 s. 726]]']
  ],
  darlik: [
    ['%50–75','Belirtiler genellikle lezyonlar koroner dolaşımda %50–75 tıkanma yapana dek ortaya çıkmaz. [[K7 s. 726]]'],
    ['%70','Darlık %70’e ulaşınca distal yatak genellikle en geniş kompansatuvar dilatasyondadır: akım istirahatte yeterli, artan gereksinimde yetersizdir. [[K7 s. 726]]'],
    ['Kollateral','Geniş kollateral dolaşım bazı hastaları ağır hastalığa karşın görece belirtisiz tutar. [[K7 s. 726]]']
  ],
  ilac: [
    ['β-bloker','Kalp hızını, kontraktiliteyi ve bazen antihipertansif etkiyle ard yükü azaltarak gereksinimi düşürür. [[K7 s. 727]]'],
    ['Verapamil, diltiazem','Ard yükü azaltır, koroner vazodilatasyonla sunumu artırır ve kalp hızını yavaşlatır. [[K7 s. 729]]'],
    ['Nifedipin','Güçlü sistemik etkisi hipotansiyon, refleks taşikardi ya da ikisini birden başlatabilir; ard yük azalması negatif inotropik etkiyi genellikle dengeler. [[K7 s. 729]]'],
    ['Nitrat','Venöz ve arteriyoler tonusu azaltır, damar kapasitansını artırır, ventrikül duvar gerimini düşürür ve koronerleri genişletir. [[K7 s. 730]]']
  ],
  bhedef: [
    ['Hedef','Optimal blokajda dinlenme kalp hızı 50–60/dk’dır, eforla artış 20/dk’nın altında kalır. [[K7 s. 727]]']
  ],
  kkb: [
    ['Verapamil, diltiazem','Volatil anesteziklerin kontraktilite ve AV düğüm iletisi üzerindeki baskılayıcı etkisini artırabilir. [[K7 s. 730]]'],
    ['Nifedipin ve benzerleri','Volatil ve intravenöz ajanların sistemik vazodilatasyonunu artırabilir. [[K7 s. 730]]'],
    ['Nikardipin, klevidipin','Nifedipine benzer, ama daha kısa etkilidir; klevidipin vazodilatör infüzyon olarak özellikle yararlıdır. [[K7 s. 729]]'],
    ['Nimodipin','Esas olarak subaraknoid kanama sonrası serebral vazospazmı önlemede kullanılır. [[K7 s. 729]]']
  ],
  nitrat: [
    ['Dördüncü kuvvet','Akım yarıçapın dördüncü kuvvetiyle orantılı olduğundan darlıktaki küçük bir genişleme bile akımı artırabilir. [[K7 s. 730]]'],
    ['Subendokard','Nitratla koroner genişleme iskemik bölgede subendokardiyal akımı tercihen artırır; bu yeniden dağılım kollaterallere bağlı olabilir. [[K7 s. 730]]']
  ],
  pci: [
    ['Balon anjiyoplasti','Elektif cerrahi 14 gün ertelenir; aspirin kesilecekse ilk 14 günde elektif cerrahi zararlıdır. [[K7 s. 733]]'],
    ['Çıplak metal stent','Elektif cerrahi 30 gün ertelenir; ikili antitrombosit tedavi (DAPT) kesilecekse ilk 30 günde yapılmaz. [[K7 s. 733]]'],
    ['İlaç salınımlı stent','İdeal bekleme 365 gündür, 180 günden sonra düşünülebilir; DAPT kesilecekse ilk 12 ayda yapılmaz. [[K7 s. 733]]']
  ],
  ekg: [
    ['Normal','KAH olup MI geçirmemiş hastaların %25–50’sinde bazal EKG normaldir; iskemi çoğu kez yalnız angina sırasında belirir. [[K7 s. 735]]'],
    ['ST–T','En sık bazal anormallik nonspesifik ST segmenti ve T dalgası değişiklikleridir. [[K7 s. 735]]'],
    ['Q dalgası','Eski infarkt, infarkta en yakın derivasyonlarda Q dalgası ya da R kaybıyla belli olabilir. [[K7 s. 735]]'],
    ['İleti','Birinci derece AV blok, dal bloğu veya hemiblok bulunabilir. [[K7 s. 735]]'],
    ['Süren ST yüksekliği','MI sonrası süren ST yüksekliği sol ventrikül anevrizmasını düşündürebilir. [[K7 s. 735]]'],
    ['Uzun QTc','QTc >0,44 s polimorf VT (torsades de pointes) ve ventrikül fibrilasyonu riski taşır. [[K7 s. 735]]']
  ],
  test: [
    ['Holter','Aritmileri, antiaritmik tedaviyi, iskemi epizotlarının sıklığını ve ağırlığını değerlendirir; iskemi saptanmaması mükemmel negatif öngörü değeri taşır. [[K7 s. 736]]'],
    ['Egzersiz EKG','Duyarlılık %65, özgüllük %90; üç damar ya da sol ana hastalığında duyarlılık %85. [[K7 s. 736]]'],
    ['Perfüzyon sintigrafisi','Egzersiz yapamayan ya da EKG’si yorumlanamayan hastada; normal sonucun negatif öngörü değeri yaklaşık %99. [[K7 s. 737]]'],
    ['Dobutamin stres eko','Egzersiz yapamayan hastada olumsuz kardiyak olayların güvenilir öngördürücüsü; sol dal bloğunda güvenilir olmayabilir. [[K7 s. 737]]'],
    ['Koroner anjiyografi','KAH’ı değerlendirmenin kesin yolu; komplikasyon oranı %1’in altında. [[K7 s. 737]]']
  ],
  devam: [
    ['β-bloker','Sürdürülür; ani kesilme iskemi epizotlarında ani rebound artışa yol açabilir. [[K7 s. 738]]'],
    ['Statin','Sürdürülür; akut perioperatif kesilme kötü sonuçlarla ilişkilidir. [[K7 s. 732]]'],
    ['Profilaktik nitrat','Uzun süreli nitrat kullanmayan ve süren iskemi kanıtı olmayan hastaya yarar sağlamaz. [[K7 s. 738]]'],
    ['Midazolam','Çoğu klinisyen premedikasyonu girişimden ya da ameliyathaneye taşımadan hemen önce az dozda intravenöz midazolamla sınırlar. [[K7 s. 738]]']
  ]
};
function kl03cSekil(id, baslik, cap, foot) {
  return `<div class="viz kl03c-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl03c_${id}"><dl>${KL03C_OKUMA[id].map(([ad, bilgi]) => `<dt>${ad}</dt><dd>${bilgi}</dd>`).join('')}</dl></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/03c'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 3 · Ders 03c', baslik: 'İskemik kalp hastalığı: tedavi ve preoperatif hazırlık',
  lede: 'Koroner hastalığı olan hastanın hangi ilacı ameliyat sabahına kadar sürmeli, hangi stentten sonra ne kadar beklenmeli ve hangi test kime istenmeli?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${KL03C_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl03c-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03c-neden"><h2>Miyokart iskemisi: gereksinim sunumu aşınca</h2>
<p class="intro">Miyokart iskemisi, metabolik oksijen gereksinimi oksijen sunumunu aştığında ortaya çıkar; gereksinim artışı, sunum azalması ya da ikisi birden neden olabilir. [[K7 s. 724]]</p>
${kl03cSekil('denge','Sunum mu azalıyor, gereksinim mi artıyor?','Bir neden seçin: koroner akım, kanın oksijeni ya da kalbin işi değişir; çubuklar dengeyi, kırmızı bant subendokard iskemisini gösterir. [[K7 s. 724]]','Çubuk uzunlukları şematiktir; nedenler kitaptandır.')}
<p>En sık neden, açık ara koroner arter aterosklerozudur. [[K7 s. 724]] Koroner arter hastalığı (KAH) Batı toplumlarında ölümlerin yaklaşık %25’inden sorumludur ve perioperatif morbidite ile mortalitenin başlıca nedenlerindendir. [[K7 s. 724]] Cerrahi hastalarda KAH sıklığı %5–10 olarak tahmin edilir. [[K7 s. 724]]</p>
<ul><li><b>Başlıca risk etkenleri:</b> hiperlipidemi, hipertansiyon, diyabet, sigara, ileri yaş, erkek cinsiyet ve aile öyküsü. [[K7 s. 724]]</li>
<li><b>Diğerleri:</b> obezite, serebrovasküler ya da periferik damar hastalığı öyküsü, menopoz, sigara içen kadında yüksek östrojenli oral kontraseptif ve hareketsiz yaşam. [[K7 s. 724–725]]</li></ul>
<p>KAH üç biçimde kendini gösterebilir. [[K7 s. 725]] Birincisi MI’nin belirti, EKG ya da eko bulgusu veya biyokimyasal kanıtıdır. [[K7 s. 725]] İkincisi iskeminin belirtisi (genellikle angina) ya da EKG veya eko bulgusudur. [[K7 s. 725]] Üçüncüsü aritmi (ani ölüm dahil) ya da ventrikül disfonksiyonunu düşündüren belirti (ortopne, efor dispnesi), bulgu (raller, bağımlı ödem, şok) veya eko değişikliğidir. [[K7 s. 725]] Risk etkeni ve yeni belirtisi olan ayaktan hastada tanı genellikle bir stres testiyle doğrulanır. [[K7 s. 725]]</p></section>

<section class="wrap blk ders-sec" id="kl03c-angina"><h2>Angina tipleri: kararsız, stabil, vazospastik, sessiz</h2>
<p class="intro">Kararsız angina, istirahat anginası ya da hızla ağırlaşan ve yeni başlayan ataklarla tanımlanır ve çoğu kez ağır koroner hastalığı yansıtır. [[K7 s. 725]]</p>
${kl03cSekil('angina','Bir angina tipine dokunun','Üstte damar lezyonu, altta gereksinim eğrisi ve sunum eşiği; eşiğin aşıldığı her yer bir atak. Tipin tanımı açılır. [[K7 s. 725–726]]','Eğriler şematiktir; tanım ölçütleri kitaptandır.')}
<p>Kararsız angina MI’den sonra ortaya çıkabilir ya da büyük cerrahi veya kalp dışı bir durumla tetiklenebilir. [[K7 s. 725]] Daha önce stabil olan hastada ağır anemi, ateş, enfeksiyon, tirotoksikoz, hipoksemi ve duygusal sıkıntı tetikleyiciler arasındadır. [[K7 s. 725]] İstirahatte belirgin ST değişikliği varsa ardından MI gelebilir. [[K7 s. 725]] Patolojide sık olarak trombosit kümeli ya da trombüslü plak yırtılması ve vazospazm bulunur. [[K7 s. 725]] Kritik darlık hastaların %80’inden fazlasındadır, bu nedenle değerlendirme ve tedavi gerekir, buna koroner girişim de girebilir. [[K7 s. 725]]</p><div class="viz"><div class="viz-head"><h3>Anginada ağrı ve yayılımı</h3></div><div data-viz="kl03c_angina_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl03c-darlik"><h2>Darlık derecesi, kollateral ve prognoz</h2>
<p class="intro">Koroner darlık istirahat akımını uzun süre bozmaz; açığı artan gereksinim ortaya çıkarır. [[K7 s. 726]]</p>
${kl03cSekil('darlik','Darlık yüzdesini kaydırın','İstirahat ve efor eğrileri %70 civarında ayrılır; kollateral açıldığında efor eğrisi yükselir. [[K7 s. 726]]','Eğrilerin biçimi şematiktir; yalnız %50, %70 ve %75 eşikleri kitaptandır.')}
<p>Vazospazm da bazı hastalarda geçici transmural iskemiye yol açar. [[K7 s. 726]] KAH’ın genel prognozu tıkanmaların sayısı ve ağırlığı ile ventrikül disfonksiyonunun derecesine bağlıdır. [[K7 s. 726]] Koroner akımın fizyolojisi için <a href="#/dersler/fizik/08a">Akım: laminer ve türbülanslı akım →</a></p></section>

<section class="wrap blk ders-sec" id="kl03c-tedavi"><h2>Tedavinin bileşenleri ve ilaç sınıfları</h2>
<p class="intro">Tedavi risk etkenlerinden koroner lezyona kadar birkaç düzeyde yürür; ilaçlar oksijen sunumu–gereksinimi dengesini düzeltir. [[K7 s. 726–727]]</p>
<ol><li>Hastalığın ilerlemesini yavaşlatmak için risk etkenlerini düzeltmek. [[K7 s. 726]]</li>
<li>Stresi azaltıp egzersiz toleransını artıracak yaşam biçimi değişikliği. [[K7 s. 726]]</li>
<li>İskemiyi ağırlaştıran durumları düzeltmek: hipertansiyon, anemi, hipoksemi, hipertiroidi, ateş, enfeksiyon, ilaç yan etkileri. [[K7 s. 726]]</li>
<li>Oksijen sunumu–gereksinimi ilişkisini ilaçla düzenlemek. [[K7 s. 726]]</li>
<li>Antikoagülasyon. [[K7 s. 726]]</li>
<li>Koroner lezyonu perkütan koroner girişimle (stentli ya da stentsiz anjiyoplasti, aterektomi) veya koroner arter baypas cerrahisiyle düzeltmek. [[K7 s. 727]]</li></ol>
${kl03cSekil('ilac','Bir ilaç sınıfı seçin','Kalp hızı, kasılma, ön yük (ven), ard yük (arteriyol) ve koroner çap modelde değişir; çubuklar sunum ve gereksinimin ilaçsız duruma göre yönünü gösterir. [[K7 s. 727–730]]','Ok sayıları kitabın karşılaştırma tablosundandır (Tablo 21–6); çubuk uzunlukları şematiktir, AV ileti satırı gösterilmez.')}
<p>Stabil iskemik kalp hastalığında en sık kullanılan ilaçlar nitratlar, β-blokerler, kalsiyum kanal blokerleri ve trombosit inhibitörleridir. [[K7 s. 727]] Kitap dolaşım etkisi olan ilaçları ön yük, ard yük, kontraktilite, SA düğüm otomatisitesi, AV ileti ile koroner ve sistemik vazodilatasyon açısından karşılaştırır. [[K7 s. 727]]</p></section>

<section class="wrap blk ders-sec" id="kl03c-bbloker"><h2>β-blokerler: ilk seçenek</h2>
<p class="intro">β-blokerler stabil iskemik kalp hastalığında ilk seçenek ilaçlardır ve diğer sınıflardan farklı olarak sağkalımı uzatırlar. [[K7 s. 727]]</p>
${kl03cSekil('bhedef','Kalp hızını ayarlayın','Dinlenme hızı yeşil bantta (50–60/dk) kalır ve efor tepesi kesik +20/dk çizgisinin altında kalırsa blokaj optimaldir. [[K7 s. 727]]','Eğrinin zaman biçimi şematiktir; hedefler kitaptandır.')}
<ul><li><b>Kanıtlı yarar:</b> sol ventrikül işlevi bozuk hastada ve MI sonrasında sağkalımı artırır, yeni infarkt olasılığını azaltır. [[K7 s. 727]] Bisoprolol, karvedilol ve uzatılmış etkili metoprolol kronik kalp yetersizliğinde sağkalımı iyileştirir. [[K7 s. 727–728]]</li>
<li><b>Ajanlar arası fark:</b> reseptör seçiciliği, intrinsik sempatomimetik (kısmi agonist) etkinlik ve membran stabilizasyonu. [[K7 s. 727]] Membran stabilizasyonu antiaritmik etki sağlar. [[K7 s. 727]] İntrinsik sempatomimetik etkili ajanları hafif–orta ventrikül disfonksiyonlu hasta daha iyi tolere eder. [[K7 s. 727]]</li>
<li><b>β2 blokajının bedeli:</b> diyabetlide hipoglisemi belirtilerini maskeler, hipoglisemiden metabolik düzelmeyi geciktirir ve büyük potasyum yükünün işlenmesini bozar. [[K7 s. 728]]</li>
<li><b>Reaktif hava yolu:</b> kardiyoselektif (β1) ajanlar seçici olmayanlardan daha iyi tolere edilse de dikkatle kullanılır, seçicilik doza bağlıdır. [[K7 s. 728]]</li>
<li><b>Perioperatif kural:</b> uzun süredir kullanılan β-bloker sürdürülür; akut kesilme kardiyak morbidite ve mortalite riskini belirgin artırır. [[K7 s. 728]]</li></ul>
<p>Kitap 17 ajanı (asebutolol, atenolol, betaksolol, esmolol, metoprolol, bisoprolol, oksprenolol, alprenolol, pindolol, penbutolol, karteolol, labetalol, propranolol, timolol, sotalol, nadolol, karvedilol) β1 seçiciliği, yarı ömür, sempatomimetik etki, α-blokaj ve membran stabilizasyonu yönünden karşılaştırır; esmololün yarı ömrü dakikalarla, diğerlerininki saatlerle ölçülür, sotalolün kendine özgü antiaritmik özellikleri de vardır. [[K7 s. 728]] Farmakolojisi için <a href="#/dersler/farmakoloji/14b">β-adrenoseptör antagonistleri →</a></p></section>

<section class="wrap blk ders-sec" id="kl03c-kkb"><h2>Kalsiyum kanal blokerleri ve anestezik etkileşim</h2>
<p class="intro">Kalsiyum kanal blokerleri, β-bloker kullanılamadığında ya da yetmediğinde seçilir. [[K7 s. 729]]</p>
${kl03cSekil('kkb','Bir ajan seçin','Solda ileti sistemi (AV düğümde bekleme), ortada arteriyol lümeni, sağda anestezide güçlenen etkiler. [[K7 s. 729–730]]','Lümen çapları ve ileti süreleri şematiktir.')}
<p>Ard yükü azaltarak gereksinimi düşürür, koroner vazodilatasyonla sunumu artırırlar. [[K7 s. 729]] Nifedipinin sistemik basınç üzerindeki güçlü etkisi nedeniyle uzun etkili verapamil, diltiazem, amlodipin veya felodipin tercih edilir. [[K7 s. 729]] Kitabın karşılaştırma tablosu verapamil, nifedipin, diltiazem, nikardipin, nimodipin, bepridil, isradipin, felodipin ve amlodipini yol, doz, yarı ömür ve angina, hipertansiyon, serebral vazospazm ya da supraventriküler taşikardide kullanım yönünden sıralar (ör. IV verapamil 5–15 mg, IV diltiazem 0,25–0,35 mg/kg, IV nikardipin 5 mg/sa, oral nimodipin 240 mg); tablodaki dozlar aksi belirtilmedikçe üçe bölünen toplam günlük oral dozdur ve bepridilin antiaritmik özelliği de vardır. [[K7 s. 729]]</p>
<div class="note"><b>Anestezide dikkat.</b> Bütün kalsiyum kanal blokerleri depolarizan ve nondepolarizan nöromüsküler blokerleri ve volatil ajanların dolaşım etkilerini güçlendirir. [[K7 s. 730]] <a href="#/dersler/farmakoloji/16b">Kalsiyum kanal antagonistleri →</a></div></section>

<section class="wrap blk ders-sec" id="kl03c-nitrat"><h2>Nitratlar, antitrombositler, diğer tedaviler ve kombinasyon</h2>
<p class="intro">Nitratlar duvar gerimini azaltarak gereksinimi düşürür, darlıktaki küçük genişlemeyle de akımı artırır. [[K7 s. 730]]</p>
${kl03cSekil('nitrat','Darlıktaki yarıçapı artırın','Yarıçaptaki her artış akımda dördüncü kuvvetle büyür; sol üstte darlık boğazı açılır, yanında kan iskemik subendokarda yönelir. [[K7 s. 730]]','Akım ekseni görelidir; yalnız dördüncü kuvvet ilişkisi kitaptandır.')}
<p>Belirgin venodilatasyon, konjestif kalp yetersizliği eşlik ettiğinde nitratları mükemmel ilaç yapar. [[K7 s. 730]] Nitratlar hem akut iskemi tedavisinde hem sık angina ataklarının profilaksisinde kullanılır. [[K7 s. 730]]</p>
<ul><li><b>Aspirin:</b> KAH’ta koroner olayları azaltır, risk altındaki hastada koroner ve iskemik serebral olayları önler. [[K7 s. 730]] Perkütan koroner stent sonrası genellikle başka trombosit antagonistleri de eklenir. [[K7 s. 730]] Antikoagülan ve antitrombosit ilaçları gözden geçirmek, özellikle nöraksiyel anestezi düşünülüyorsa, zorunludur. [[K7 s. 730]] <a href="#/dersler/klinik/22b">Nöraksiyel blok ve antikoagülan kılavuzları →</a></li>
<li><b>ACE inhibitörleri:</b> konjestif kalp yetersizliği ya da sol ventrikül disfonksiyonunda sağkalımı uzatır. [[K7 s. 730]]</li>
<li><b>Ventriküler ektopi:</b> belirgin KAH ve sol ventrikül disfonksiyonu olan hastada karmaşık ektopinin tedavisini elektrofizyolojik çalışma yönlendirir. [[K7 s. 730]] Uyarılabilir sürekli VT ya da VF varsa implante kardiyoverter-defibrilatör (ICD) adayıdır. [[K7 s. 730–731]] Ventrikül işlevi iyiyse sürekli VT dışındaki ektopiyi tedavi etmek sağkalımı iyileştirmez, mortaliteyi artırabilir. [[K7 s. 731]]</li>
<li><b>ICD:</b> ejeksiyon fraksiyonu <%30 olan ileri kardiyomiyopatide aritmi gösterilmese de sağkalımı iyileştirir. [[K7 s. 731]]</li>
<li><b>Kombinasyon:</b> orta–ağır angina sıklıkla iki ya da daha çok sınıf gerektirir. [[K7 s. 731]] Ventrikül disfonksiyonunda β-bloker ile kalsiyum kanal blokerinin birleşik negatif inotropisi tolere edilmeyebilir; ACE inhibitörü ya da ARB daha iyi tolere edilir ve sağkalımı iyileştiriyor görünür. [[K7 s. 731]] İkisinin AV düğümdeki toplam etkisi yatkın hastada kalp bloğu başlatabilir. [[K7 s. 731]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03c-risk"><h2>Preoperatif risk ve kılavuz önerileri</h2>
<p class="intro">Perioperatif sonuç hastalığın ağırlığına, ventrikül işlevine ve cerrahinin türüne bağlıdır. [[K7 s. 731]] Revaskülarizasyon yalnız ameliyat gereksiniminden bağımsız olarak endike olduğunda önerilir. [[K7 s. 731]]</p>
${kl03cSekil('pci','Girişimi ve geçen günü seçin','Üstte girişimin damar içindeki görünümü; altta elektif kalp dışı cerrahinin bu günde ertelenmesi mi, düşünülmesi mi gerektiği renkle okunur. [[K7 s. 733]]')}
<p>En yüksek risk yaygın (üç damar ya da sol ana) KAH, yakın zamanda MI ve ventrikül disfonksiyonu olan hastadadır. [[K7 s. 731]] MI öyküsünün risk etkeni olarak önemi bölümün başında işlenir. [[K7 s. 731]] <a href="#/dersler/klinik/03a">Kardiyak risk değerlendirmesi →</a> Kronik stabil (hafif–orta) angina ile tek başına eski baypas ya da anjiyoplasti öyküsü riski belirgin artırmaz. [[K7 s. 731]]</p>
<p>Bazı çalışmalarda sürdürülen β-bloker perioperatif mortaliteyi ve kardiyovasküler komplikasyonları azaltmış, ancak riskli hastada ameliyat öncesi yeni başlanması inme ve ölümü artırmıştır. [[K7 s. 731]] Bu nedenle riskli hastada akut β-bloker başlamak artık önerilmez. [[K7 s. 731–732]] Statin de kullanan hastada sürdürülür. [[K7 s. 732]]</p>
<table class="tablo"><caption>ACC/AHA 2014 perioperatif tedavi önerileri [[K7 s. 732–733]]</caption>
<thead><tr><th>Konu</th><th>Öneri</th></tr></thead><tbody>
<tr><td>Revaskülarizasyon</td><td>Güncel kılavuzlarda endikeyse önerilir; yalnız perioperatif olayları azaltmak için önerilmez (yarar yok). [[K7 s. 733]]</td></tr>
<tr><td>PCI sonrası zamanlama</td><td>Kalp dışı cerrahi ertelenir; antitrombosit tedavinin kesilmesi ya da sürdürülmesi ekipçe uzlaşıyla kararlaştırılabilir. [[K7 s. 733]]</td></tr>
<tr><td>β-bloker</td><td>Kronik kullanımda sürdürülür, ameliyat sonrası yönetim klinik duruma göre yapılır. [[K7 s. 733]] Preoperatif testte orta–yüksek risk ya da ≥3 RCRI etkeni varsa başlanabilir; yalnız uzun dönem endikasyonu olup başka RCRI etkeni olmayanda yararı belirsizdir. [[K7 s. 733]] Başlanacaksa güvenlik ve tolerans değerlendirilecek kadar önce, tercihen >1 gün önce başlanır; ameliyat günü başlanmaz (zarar). [[K7 s. 733]]</td></tr>
<tr><td>Statin</td><td>Kullananda sürdürülür; vasküler cerrahide başlanması uygundur, klinik risk etkeni olup yüksek riskli girişim geçirecekte düşünülebilir. [[K7 s. 733]]</td></tr>
<tr><td>α2-agonist</td><td>Kardiyak olayları önlemek için önerilmez (yarar yok). [[K7 s. 733]]</td></tr></tbody></table>
<div class="note"><b>Atlas notu.</b> Kitap ACC/AHA 2014 önerilerini aktarır. Güncel ESC 2022 kılavuzu elektif PCI sonrası elektif cerrahiyi en az 6 ay, akut koroner sendrom sonrası ise ideal olarak 12 ay ertelemeyi önerir.</div><div class="viz"><div class="viz-head"><h3>Balon ve koroner stentler</h3></div><div data-viz="kl03c_pci_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl03c-oyku"><h2>Öykü, muayene, laboratuvar ve EKG</h2>
<p class="intro">Öyküde en önemli belirtiler göğüs ağrısı, dispne, kötü egzersiz toleransı, senkop ya da senkop öncesi durumdur; belirtiler günlük işlerle ölçülen aktivite düzeyiyle ilişkilendirilir. [[K7 s. 734]]</p>
${kl03cSekil('ekg','Bir EKG bulgusu seçin','Seçilen bulgunun 25 mm/sn kâğıttaki izi, ölçümü ve neyi düşündürdüğü açılır. [[K7 s. 735]]','İzler şematiktir; QTc eşiği kitaptandır. Kalp hızı 60/dk (RR 1 s) olduğunda QTc, QT’ye eşittir.')}
<ul><li><b>Aktivite:</b> yürüme ya da merdiven çıkma gibi günlük işlerle tanımlanır; hareketsiz yaşayan hasta ağır KAH’a karşın görece belirtisiz olabilir, diyabetli hasta sessiz iskemiye özellikle yatkındır. [[K7 s. 734]] Kolay yorulma ya da nefes darlığı ventrikül işlevinin bozulduğunu düşündürür. [[K7 s. 734]]</li>
<li><b>Eski MI ya da kararsız angina:</b> zamanı ve aritmi, ileti bozukluğu ya da kalp yetersizliğiyle seyredip seyretmediği sorulur. [[K7 s. 734–735]] Aritmi ve ileti bozukluğu eski infarktlı ve ventrikül işlevi kötü hastada daha sıktır, ikinci grupta çoğu kez ICD bulunur. [[K7 s. 735]]</li>
<li><b>Muayene ve laboratuvar:</b> değerlendirme hipertansif hastadakine benzer. [[K7 s. 735]] Yakın zamanda kararsız angina öyküsüyle acil girişime alınan hastada kardiyak enzimler bakılır; normal troponin, CK-MB ve LDH-1 MI’yi dışlamada yararlıdır. [[K7 s. 735]] BNP ya da prohormonu ventrikül disfonksiyonunu belirlemede ve perioperatif risk taramasında işe yarar. [[K7 s. 735]]</li>
<li><b>Uzun QT:</b> iskemi, ilaç toksisitesi (genellikle sınıf Ia antiaritmik, antidepresan, fenotiyazin), hipokalemi ya da hipomagnezemi, otonom disfonksiyon, mitral kapak prolapsusu ya da daha seyrek doğuştan anomali olabilir. [[K7 s. 735]] Repolarizasyonun eşit olmayan uzaması reentry’ye zemin hazırlar; uzun QT’li polimorf taşiaritmi en iyi pacing ya da magnezyuma yanıt verir, normal QT’li olan ise geleneksel antiaritmiklere. [[K7 s. 735]]</li>
<li><b>Akciğer grafisi:</b> ventrikül disfonksiyonuna bağlı kardiyomegaliyi ya da pulmoner vasküler konjesyonu dışlar. [[K7 s. 735]]</li></ul>
<div class="note"><b>Atlas notu.</b> Kitap MI’yi dışlamada CK-MB ve LDH izoenzimini de sayar. Günümüzde miyokart hasarının standart belirteci yüksek duyarlıklı troponindir.</div>
<p>EKG’nin temeli için <a href="#/dersler/fizyoloji/58">Elektrokardiyogram →</a></p></section>

<section class="wrap blk ders-sec" id="kl03c-test"><h2>Özel testler: kime hangisi?</h2>
<p class="intro">Test seçimi hastanın egzersiz yapıp yapamamasına ve bazal EKG’nin yorumlanabilmesine göre dallanır. [[K7 s. 736–737]]</p>
${kl03cSekil('test','Kime hangi test, test ne gösterir?','Bir yol seçin: solda karar akışının dalı yanar, sağda testin gösterdiği bulgu ve sayıları çizilir. [[K7 s. 736–738]]','Görüntüler şematiktir; sayılar kitaptandır.')}
<ul><li><b>Holter:</b> sessiz iskemi KAH’ta sık bulunur; preoperatif Holter’da sık iskemi intraoperatif ve postoperatif iskemiyle iyi ilişkilidir. [[K7 s. 736]]</li>
<li><b>Egzersiz EKG:</b> bazal ST anormalliği varsa ya da yorgunluk, dispne veya ilaç nedeniyle kalp hızı öngörülen maksimumun %85’ini aşamıyorsa görüntülemesiz değeri sınırlıdır. [[K7 s. 736]] Sirkumfleks hastalığı standart EKG’de kaçabilir; normal test KAH’ı dışlamaz ama ağır hastalığı olası kılmaz. [[K7 s. 736]] ST çökmesinin derecesi, biçimi, başlama ve düzelme zamanı önemlidir; düşük eforda iskemi perioperatif ve uzun dönem olay riskini belirgin artırır. [[K7 s. 736]] Kan basıncı değişikliği ve aritmi de anlamlıdır; eforla gelen ventriküler ektopi sıklıkla ventrikül disfonksiyonlu ağır KAH’ı gösterir. [[K7 s. 736]] Risk iskemiye açık miyokardın genişliğiyle ilişkili göründüğünden test sıklıkla perfüzyon ya da eko ile birleştirilir, ama ayaktan hastada tek başına egzersiz EKG’si fonksiyonel kapasiteyi ve iskemiyi gösterdiği için yararlıdır. [[K7 s. 736]]</li>
<li><b>Perfüzyon sintigrafisi:</b> talyum-201 ya da teknesyum-99m ile yapılır; örnekler periferik damar hastalığı ve sol dal bloğudur. [[K7 s. 737]] Egzersiz yapamayana dipiridamol ya da adenozin verilerek egzersize benzer hiperemi oluşturulur. [[K7 s. 737]] İki ya da üç damar hastalığını en iyi gösterir; iskemi ile skarı yerleştirir, ölçer ve ayırır: yeniden dağılım evresinde dolan defekt eski infarkt değil iskemidir. [[K7 s. 737]] MR, PET ve BT koroner anatomiyi ve miyokart canlılığını belirlemede giderek daha çok kullanılır. [[K7 s. 737]]</li>
<li><b>Ekokardiyografi:</b> istirahatte, egzersizden sonra ya da dobutaminle bölgesel ve global işlevi gösterir; duvar hareket bozuklukları ve ejeksiyon fraksiyonu anjiyografiyle iyi uyuşur. [[K7 s. 737]] Dobutaminden sonra yeni ya da kötüleşen duvar hareket bozukluğu anlamlı iskemidir; EF <%50 olan hastada hastalık daha ağır, perioperatif morbidite daha yüksektir. [[K7 s. 737]] Sol dal bloğunda septum hareketi sol ön inen hastalığı olmadan da bozuk olabileceğinden güvenilmeyebilir. [[K7 s. 737]]</li>
<li><b>Anjiyografi:</b> darlığın yeri ve ağırlığı ile vazospazm görülür; sabit darlıkta %50–75’in üzeri genellikle anlamlıdır ve ağırlık tutulan damar sayısıyla (bir, iki, üç damar) anlatılır. [[K7 s. 737–738]] Sol ana darlığı neredeyse tüm sol ventrikülü tehdit ettiği için büyük kaygı nedenidir. [[K7 s. 738]] Ventrikülografi, EF ve kalp içi basınçlar da önemli bilgi verir. [[K7 s. 738]]</li></ul>
<div class="card"><h3>Anlamlı ventrikül disfonksiyonunun göstergeleri</h3><ul><li>Ejeksiyon fraksiyonu <%50 [[K7 s. 738]]</li><li>Sol ventrikül diyastol sonu basıncı >18 mm Hg [[K7 s. 738]]</li><li>Kardiyak indeks <2,2 L/dk/m² [[K7 s. 738]]</li><li>Belirgin ya da çok sayıda duvar hareket bozukluğu [[K7 s. 738]]</li></ul></div><div class="viz"><div class="viz-head"><h3>Efor EKG’sinde izlem</h3></div><div data-viz="kl03c_test_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl03c-premed"><h2>Premedikasyon ve ilaçların sürdürülmesi</h2>
<p class="intro">Premedikasyon korku, kaygı ve ağrıyı giderip sempatik aktivasyonu azaltmalı, ama solunumu ve kan basıncını baskılamamalıdır. [[K7 s. 738]]</p>
${kl03cSekil('devam','Bir ilaç ya da durum seçin','İlaç etkisi ve iskemi/sempatik yük önceki günden ameliyat sonrasına izlenir. [[K7 s. 738]]','Eğriler şematiktir.')}
<p>Sempatik aktivasyon miyokardın oksijen sunumu–gereksinimi dengesini bozar. [[K7 s. 738]] Aşırı premedikasyon da hipoksemi, respiratuvar asidoz ya da hipotansiyona yol açabileceği için aynı derecede zararlıdır. [[K7 s. 738]] Preoperatif ilaçlar genellikle ameliyat saatine kadar sürdürülür; antianginal ilaçların, özellikle β-blokerlerin, ani kesilmesi iskemi epizotlarında ani rebound artış başlatabilir. [[K7 s. 738]] Perioperatif dönemde transdermal nitrogliserin emilimi düzensiz olabilir. [[K7 s. 738]]</p></section>

<section class="wrap blk ders-sec" id="kl03c-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03c-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03c-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Kronik stabil anginası olan, β-bloker ve statin kullanan bir hastaya 4 ay önce ilaç salınımlı stent takılmış ve ikili antitrombosit tedavi alıyor. [[K7 s. 731–733]] Elektif kalp dışı cerrahi planlanıyor. Ameliyat zamanlaması, ilaçlar ve ek testler hakkında ne önerirsiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Kronik stabil anginanın ve önceki revaskülarizasyonun tek başına riski belirgin artırmadığını, riski hastalık ağırlığı, ventrikül işlevi ve cerrahi türünün belirlediğini söylerim. [[K7 s. 731]]</li>
<li>DES’ten sonra 180 gün dolmadığı ve DAPT’nin kesilmesi gerekecekse 12 ay içinde elektif cerrahinin yapılmaması gerektiği için ameliyatı ertelerim; ideal bekleme 365 gündür. [[K7 s. 733]] Antitrombosit tedavinin kesilme ya da sürdürülme riskini ekipçe uzlaşıyla tartarım. [[K7 s. 733]]</li>
<li>β-blokeri ve statini ameliyat sabahına kadar sürdürürüm; ani kesilme rebound iskemi ve kötü sonuçla ilişkilidir. [[K7 s. 728]][[K7 s. 732]][[K7 s. 738]] Nitrat kullanmıyor ve süren iskemi yoksa profilaktik nitrat başlamam. [[K7 s. 738]]</li>
<li>Öyküde belirtilerin aktiviteyle ilişkisini, MI öyküsünü ve ventrikül disfonksiyonu belirtilerini sorgular, EKG’ye ve gerekirse BNP’ye bakarım. [[K7 s. 734–735]] Egzersiz yapabiliyorsa egzersiz EKG’si, yapamıyorsa farmakolojik perfüzyon ya da dobutamin stres eko düşünürüm. [[K7 s. 736–737]]</li>
<li>Premedikasyonu girişimden hemen önce az dozda intravenöz midazolamla sınırlarım. [[K7 s. 738]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Miyokart oksijen sunumu–gereksinimi terazisini ve her ilaç sınıfının hangi kefeye etki ettiğini çizin; balon, çıplak metal stent ve ilaç salınımlı stent için bekleme sürelerini zaman çizelgesinde gösterin. [[K7 s. 724–733]]</div>
<h3>Ek sorular</h3><ul><li>Kararsız angina tanımını sayın; hangi tetikleyiciler stabil hastada tabloyu bozabilir?</li><li>Kalsiyum kanal blokeri kullanan hastada volatil ajan ve kas gevşetici yanıtı nasıl değişir?</li><li>Uzun QTc’li hastada polimorf VT gelişirse ne yaparsınız?</li><li>Sol dal bloğu olan hastada hangi stres testini seçersiniz, neden?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03c-ozet"><h2>Özet</h2><ul class="ozet">
<li>İskemi gereksinimin sunumu aşmasıdır; en sık neden koroner aterosklerozudur. [[K7 s. 724]]</li>
<li>Kararsız angina çoğu kez kritik darlık ve plak yırtılmasını yansıtır, değerlendirme ve tedavi gerektirir. [[K7 s. 725]]</li>
<li>β-blokerler ilk seçenektir: hedef dinlenme hızı 50–60/dk, uzun süreli kullanım kesilmez, ameliyat günü başlanmaz. [[K7 s. 727–728]][[K7 s. 733]]</li>
<li>Kalsiyum kanal blokerleri kas gevşeticileri ve volatil ajanların dolaşım etkilerini güçlendirir. [[K7 s. 730]]</li>
<li>Elektif cerrahi balondan sonra 14 gün, çıplak metal stentten sonra 30 gün, ilaç salınımlı stentten sonra ideal olarak 365 gün ertelenir. [[K7 s. 733]]</li>
<li>EF <%50, LVEDP >18 mm Hg ve kardiyak indeks <2,2 L/dk/m² anlamlı ventrikül disfonksiyonunu gösterir. [[K7 s. 738]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03c"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/03b">← Hipertansiyon: patofizyoloji ve perioperatif yönetim</a><a href="#/dersler/klinik/03d">Sonraki: İskemik kalp hastalığında intraoperatif yönetim, aritmiler, kalp pilleri ve kalp yetmezliği →</a></nav></section>`
};
