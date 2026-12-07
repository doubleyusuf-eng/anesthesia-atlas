VERI.sorular = VERI.sorular || {};
VERI.sorular['yb01b-1'] = {
  no: 1, kok: 'Hipernatremide mekanizma ve tanı', kagit: 'Paper B · Yoğun bakım', kaynak: '[[K7 s. 2147–2151]]',
  onermeler: [
    {t:'Hiperosmolaliteye her zaman hipernatremi eşlik eder.', d:false, n:'Belirgin hiperglisemide su hücre dışına çıkar ve plazma sodyumu düşebilir. [[K7 s. 2147]]'},
    {t:'Hipernatremiyle birlikte toplam vücut sodyumu azalmış olabilir.', d:true, n:'Su ve sodyum birlikte kaybedildiğinde su kaybı oransal olarak daha büyükse plazma sodyumu yükselir. [[K7 s. 2149]]'},
    {t:'Santral diabetes insipidusta dışarıdan ADH verilince idrar osmolalitesi artar.', d:true, n:'Eksik hormon yerine konduğunda böbreğin idrarı yoğunlaştırabilmesi santral tipi doğrular. [[K7 s. 2150]]'},
    {t:'Nefrojenik diabetes insipidusta temel kusur ADH salgısının azalmasıdır.', d:false, n:'ADH salgısı normaldir ancak tübüllerin hormona yanıtı yetersizdir. [[K7 s. 2150]]'},
    {t:'Akut hipernatremide hücreye giren su serebral venlerin yırtılmasına yol açar.', d:false, n:'Su beyin hücresinden çıkar ve beyin hızla küçülürse serebral venler yırtılabilir. [[K7 s. 2151]]'}
  ]
};
VERI.sorular['yb01b-2'] = {
  no: 2, kok: 'Hiponatremide ayırıcı tanı', kagit: 'Paper B · Yoğun bakım', kaynak: '[[K7 s. 2154–2158]]',
  onermeler: [
    {t:'Mannitol sonrası plazma sodyumu düşükken osmolalite yüksek olabilir.', d:true, n:'Mannitol, hiponatreminin yüksek plazma osmolalitesiyle birlikte görülebildiği nedenlerdendir. [[K7 s. 2154]]'},
    {t:'Kusmaya bağlı hiponatremide idrar sodyumu mutlaka 10 mEq/L altındadır.', d:false, n:'Bikarbonatla sodyum atılması nedeniyle idrar sodyumu 20 mEq/L üzerine çıkabilir. [[K7 s. 2155]]'},
    {t:'SIADH’de ölçülen ADH konsantrasyonu yüksek olmayabilir.', d:true, n:'Mevcut hipoosmolaliteye göre ADH salgısının yeterince baskılanmaması önemlidir. [[K7 s. 2156]]'},
    {t:'Serebral tuz kaybında hipovolemi ayırıcı bir bulgudur.', d:true, n:'İki sendromda da idrar sodyumu yüksek olabilir ancak serebral tuz kaybında hacim azalır. [[K7 s. 2158]]'},
    {t:'Kalp yetersizliğinde hiponatremi toplam vücut sodyumunun azaldığını gösterir.', d:false, n:'Ödemli hastada toplam sodyum artarken toplam su oransal olarak daha fazla artabilir. [[K7 s. 2156]]'}
  ]
};
VERI.sorular['yb01b-3'] = {
  no: 3, kok: 'Düzeltme ve perioperatif risk', kagit: 'Paper B · Yoğun bakım', kaynak: '[[K7 s. 2151–2161]]',
  onermeler: [
    {t:'Hipovolemik hipernatremide önce hipotonik sıvıyla su açığı kapatılır.', d:false, n:'Plazma hacmi önce izotonik sıvıyla düzeltilir. [[K7 s. 2151]]'},
    {t:'Hipernatreminin aşırı hızlı düzeltilmesi beyin ödemine yol açabilir.', d:true, n:'Hızlı düşüş nöbet ve kalıcı nörolojik hasarla da sonuçlanabilir. [[K7 s. 2152]]'},
    {t:'Hiponatreminin hızlı düzeltilmesine bağlı demiyelinizasyon pons dışında da görülebilir.', d:true, n:'Osmotik demiyelinizasyonda pontin ve ekstrapontin yapılar etkilenebilir. [[K7 s. 2160]]'},
    {t:'Yüzde üç NaCl uygulaması geçici hipotansiyona yol açabilir.', d:true, n:'Hipertonik salin için bildirilen dolaşım sorunları arasında geçici hipotansiyon ve akciğer ödemi vardır. [[K7 s. 2161]]'},
    {t:'Hafif hipernatremi bile artmış perioperatif mortaliteyle ilişkilidir.', d:true, n:'Hafif yükselme de morbidite, mortalite ve yatış süresinde artışla ilişkilidir. [[K7 s. 2153]]'}
  ]
};

// Her dalın metni şema yüklenmeden de okunabilir.
const YB01B_DALLAR = {
  hiper: [
    {ad:'Hipovolemi', yol:['Su ve Na⁺ kaybı','Su kaybı baskın','İdrar Na⁺ ile kaynağı araştır'], metin:'Sodyum da su da eksilmiştir ancak nispi su kaybı daha büyüktür ve hastada genellikle hipovolemi bulguları vardır. [[K7 s. 2149]] Böbrekten hipotonik kayıpta idrar Na⁺ genellikle >20 mEq/L, böbrek dışından kayıpta ise &lt;10 mEq/L bulunur. [[K7 s. 2149]]'},
    {ad:'Övolemi', yol:['Saf suya yakın kayıp','Toplam Na⁺ genellikle normal','İdrarı yoğunlaştırabiliyor mu?'], metin:'Deri, solunum yolu ya da böbrekten hemen hemen saf su kaybedilebilir. [[K7 s. 2149]] Kayıp çok büyük olmadıkça belirgin hipovolemi görülmeyebilir. [[K7 s. 2149]] Bilinci açık, toplam sodyumu normal bir hastada hipernatreminin en sık nedeni diabetes insipidustur. [[K7 s. 2149]]'},
    {ad:'Hipervolemi', yol:['Sodyum yükü','Toplam Na⁺ artışı','Verilen sıvıları sorgula'], metin:'En sık neden, büyük miktarlarda hipertonik sodyum çözeltisi verilmesidir. [[K7 s. 2150]] Özellikle %3 NaCl ve %7,5 sodyum bikarbonat yükünü sorgulayın. [[K7 s. 2150]] Primer hiperaldosteronizmde ve Cushing sendromunda sodyum tutulumu bulgularına serum sodyumunda yükselme eşlik edebilir. [[K7 s. 2150]]'}
  ],
  di: [
    {ad:'Santral', yol:['ADH salgısı az','Dışarıdan ADH verilir','İdrar osmolalitesi artar'], metin:'Hipotalamus ve hipofiz sapı çevresindeki lezyonlar ADH salgısını bozabilir. [[K7 s. 2149]] Dışarıdan verilen hormonun ardından idrarın yoğunlaşması, böbreğin ADH’ye yanıt verebildiğini göstererek santral diabetes insipidus tanısını doğrular. [[K7 s. 2150]]'},
    {ad:'Nefrojenik', yol:['ADH salgısı normal','Dışarıdan ADH verilir','Hipertonik idrar oluşmaz'], metin:'Nefrojenik tipte dolaşımda ADH bulunduğu halde böbrek tübülleri hormona normal yanıt veremez. [[K7 s. 2150]] Eksojen ADH sonrasında böbreğin hipertonik idrar oluşturamaması tanıyı doğrular. [[K7 s. 2150]]'}
  ],
  su: [
    {ad:'Su ve tuz kaybı', yol:['Plazma hacmi az','Önce izotonik sıvı','Ardından hipotonik sıvı'], metin:'Hipernatremiye toplam sodyum kaybı eşlik ediyorsa önce dolaşan plazma hacmini izotonik sıvıyla normale getirin. [[K7 s. 2151]] Daha sonra hipotonik sıvıyla kalan su açığını karşılayın. [[K7 s. 2151–2152]]'},
    {ad:'Yalnız su kaybı', yol:['Toplam Na⁺ normal','Serbest su açığı','Uygunsa enteral su'], metin:'Mümkün olduğunda serbest suyu enteral yoldan verin. [[K7 s. 2151]] Bu yol kullanılamıyorsa suda %5 dekstroz gibi hipotonik bir intravenöz çözelti seçilebilir. [[K7 s. 2151]]'},
    {ad:'Sodyum fazlası', yol:['Toplam Na⁺ fazla','Kıvrım diüretiği','Damar içi %5 dekstroz'], metin:'Toplam sodyumu artmış hastada kitap, kıvrım diüretiğiyle birlikte intravenöz suda %5 dekstroz verilmesini önerir. [[K7 s. 2151]] Tedavide hücre dışı hacim bozukluğu ile su açığını birlikte değerlendirin. [[K7 s. 2151–2152]]'}
  ],
  osmol: [
    {ad:'Normal', yol:['Düşük plazma Na⁺','Osmolalite normal','Lipit, protein veya glisin'], metin:'Belirgin hiperlipidemi ve hiperproteinemi normal plazma osmolalitesiyle birlikte asemptomatik hiponatremi görünümü verebilir. [[K7 s. 2153]] Transüretral cerrahide belirgin glisin emilimi ise aynı osmolalite grubunda semptomlarla seyredebilir. [[K7 s. 2153–2154]]'},
    {ad:'Yüksek', yol:['Düşük plazma Na⁺','Osmolalite yüksek','Hiperglisemi veya mannitol'], metin:'Hiperglisemi ya da mannitol verilmesi, plazma sodyumu düşük ölçülürken osmolalitenin yüksek bulunabileceği durumlardır. [[K7 s. 2154]] Hücre dışına su geçişi bu kompartmandaki sodyum konsantrasyonunu düşürebilir. [[K7 s. 2147]]'},
    {ad:'Düşük', yol:['Düşük plazma Na⁺','Osmolalite düşük','İdrarın seyrekliğini değerlendir'], metin:'Su, vücuttaki sodyuma göre fazladır. [[K7 s. 2154]] Toplam vücut suyu mutlak olarak artmış olabilir veya hem su hem tuz kaybedilmiş ancak sodyum kaybı daha büyük olabilir. [[K7 s. 2154]] Hipotonik hiponatremiyi toplam vücut sodyumuna göre sınıflandırın. [[K7 s. 2154]]'}
  ],
  hacim: [
    {ad:'Azalmış', yol:['Su ve tuz kaybı','Dolaşım hacmi azalır','Osmotik olmayan ADH uyarısı'], metin:'Damar içi hacim açığı %5–10 düzeyine yaklaştığında hacim kaybı ADH salınmasını uyarır. [[K7 s. 2155]] Kayıp ilerledikçe bu uyarı düşük osmolalitenin baskılayıcı etkisini aşar ve organizma dolaşım hacmini plazma osmolalitesi pahasına korur. [[K7 s. 2155]]'},
    {ad:'Normal', yol:['Belirgin ödem veya kayıp yok','Endokrin nedenler ve ilaçlar','Diğer nedenler dışlanırsa SIADH'], metin:'Ödem ve hipovolemi yoksa primer polidipsi, glukokortikoid yetersizliği, hipotiroidi, ilaçlar ve uygunsuz ADH salgısı düşünülür. [[K7 s. 2155–2156]] Adrenal hipofonksiyonda ADH’nin kortikotropin salgılatıcı faktörle birlikte salgılanması hiponatremiye katkıda bulunabilir. [[K7 s. 2156]]'},
    {ad:'Artmış', yol:['Ödem ve artmış toplam Na⁺','Toplam su daha da fazla artar','Serbest su atılımı bozulur'], metin:'Konjestif kalp yetersizliği, siroz, böbrek yetersizliği ve nefrotik sendromda hem su hem sodyum birikir. [[K7 s. 2156]] Su birikimi oransal olarak daha büyükse hiponatremi gelişir ve derecesi genellikle altta yatan hastalığın şiddetiyle paraleldir. [[K7 s. 2156]]'}
  ],
  noral: [
    {ad:'SIADH', yol:['Düşük serum osmolalitesi','Genellikle övolemik','Serbest suyu kısıtla'], metin:'Uygunsuz antidiürez sendromunda (SIAD, SIADH) hasta çoğunlukla övolemiktir veya hacim hafifçe artmıştır. [[K7 s. 2156–2158]] Plazma hipotonikken yoğun idrar çıkarmayı sürdürür ve serbest su kısıtlamasından yarar görür. [[K7 s. 2156–2158]]'},
    {ad:'Serebral tuz kaybı', yol:['Düşük serum osmolalitesi','Poliüri ve hipovolemi','Sodyum ve hacmi yerine koy'], metin:'Serebral tuz kaybında böbrek uygunsuz miktarda sodyum atar ve poliüriye hipovolemi eşlik eder. [[K7 s. 2158]] Tedavi, normal veya hipertonik salinle hem hacmi hem de sodyumu yerine koymaktır. [[K7 s. 2158]]'}
  ],
  tedavi: [
    {ad:'Hacim eksikliği', yol:['Renal veya ekstrarenal kayıp','İzotonik salin','Spontan su diürezi'], metin:'Toplam sodyumu azalmış hastada ilk seçenek genellikle izotonik salindir ve algoritma izotonik ile sodyum açığını birlikte yerine koyar. [[K7 s. 2158–2159]] Hücre dışı hacim açığı kapandığında spontan su diürezi başlar ve plazma sodyumu normale döner. [[K7 s. 2159]]'},
    {ad:'Normal hacim', yol:['Nedeni belirle','SIADH’de su kısıtlaması','Hormon eksikliğinde replasman'], metin:'Toplam sodyumu normal hastada temel yaklaşım suyu kısıtlamaktır. [[K7 s. 2159]] Adrenal veya tiroid hipofonksiyonu varsa kortizol ya da tiroid hormonu yerine konabilir. [[K7 s. 2159]] Algoritmada bu dalda idrar Na⁺ >20 mEq/L’dir. [[K7 s. 2159]]'},
    {ad:'Hacim fazlası', yol:['Ödemli hastalık','Suyu kısıtla','Altta yatan hastalığı tedavi et'], metin:'Toplam sodyumu artmış hastada da su kısıtlanır. [[K7 s. 2159]] Kitabın algoritmasında kalp yetersizliği, siroz ve nefrotik sendrom dalında kıvrım diüretiği de yer alırken böbrek yetersizliği dalında su kısıtlaması gösterilir. [[K7 s. 2159]] İdrar Na⁺ ilk grupta &lt;20, böbrek yetersizliğinde >20 mEq/L’dir. [[K7 s. 2159]]'}
  ],
  beyin: [
    {ad:'Akut yükseliş', yol:['Hücre dışı osmolalite artar','Su beyin hücresinden çıkar','Beyin hacmi azalır'], metin:'Akut hipernatremide belirtileri yorumlarken Na⁺ değerinin yanında değişimin hızını da hesaba katın. [[K7 s. 2151]] Beyinden su hızla çekildiğinde hacim azalmasına bağlı kanama riski vardır. [[K7 s. 2151]]'},
    {ad:'Uyum', yol:['Hipernatremi sürer','Hücrede çözünenler artar','Hücre suyu geri kazanılır'], metin:'Yirmi dört ila kırk sekiz saatten sonra beyin hücrelerinde çözünen maddelerin derişimi ve hücre içi osmolalite yükselmeye başlar. [[K7 s. 2151]] Bu uyum sayesinde hipernatremi sürerken bile hücre içindeki su miktarı yavaş yavaş normale döner. [[K7 s. 2151]]'},
    {ad:'Hızlı düzeltme', yol:['Plazma Na⁺ hızla düşer','Beyin ödemi riski','Nöbet ve nörolojik hasar'], metin:'Tedavi sırasında su açığının veya plazma Na⁺ yüksekliğinin aşırı hızlı düzeltilmesi de beyne zarar verebilir. [[K7 s. 2151–2152]] Bu nedenle replasmanın gidişi seri ölçümlerle izlenir. [[K7 s. 2152]]'}
  ],
  idrar: [
    {ad:'Tiyazid', yol:['Renal sodyum kaybı','Hipovolemi','İdrar Na⁺ >20 mEq/L'], metin:'Tiyazid kullanan ve hacmi azalmış hiponatremik hastada idrardaki yüksek sodyum, kaybın böbrekten olmasıyla uyumludur. [[K7 s. 2155]] Düşük plazma Na⁺ tek başına kaybın hangi yoldan olduğunu açıklamaz. [[K7 s. 2154–2155]]'},
    {ad:'İshal', yol:['Bağırsaktan kayıp','Hipovolemi','İdrar Na⁺ &lt;10 mEq/L'], metin:'İshalde sodyum ve su sindirim sisteminden kaybedilir. [[K7 s. 2155]] Hipovolemik hastada düşük idrar Na⁺ bu böbrek dışı kayıp örüntüsünü destekler. [[K7 s. 2155]]'},
    {ad:'Kusma', yol:['Bikarbonatla Na⁺ atılır','İdrar Na⁺ yüksek olabilir','İdrar Cl⁻ genellikle &lt;10 mEq/L'], metin:'Kusan hastanın idrar Na⁺ değerini tek başına yorumlamak kaynağın böbrek olduğu izlenimini verebilir. [[K7 s. 2155]] Bu durumda idrar klorürünün düşük kalması gastrointestinal kayıpla uyumludur. [[K7 s. 2155]]'}
  ],
  hiz: [
    {ad:'Hafif', yol:['Hafif belirtiler','Önerilen üst hız','0,5 mEq/L/saat'], metin:'Kitap hafif semptomlar için plazma sodyumundaki artış hızının saatte 0,5 mEq/L veya altında tutulmasının önerildiğini aktarır. [[K7 s. 2160]]'},
    {ad:'Orta', yol:['Orta şiddette belirtiler','Önerilen üst hız','1 mEq/L/saat'], metin:'Orta şiddette semptomlar için kitapta aktarılan öneri saatte en çok 1 mEq/L artıştır. [[K7 s. 2160]]'},
    {ad:'Ağır', yol:['Ağır belirtiler','Önerilen üst hız','1,5 mEq/L/saat'], metin:'Kitap ağır semptomlarda saatte 1,5 mEq/L veya altında bir hız önerildiğini bildirir. [[K7 s. 2160]] Aşırı hızlı düzeltme geçici veya kalıcı nörolojik sekellerle ilişkilidir. [[K7 s. 2160]]'}
  ]
};
const yb01bSekil = (id, baslik, okuma = '') => `<figure class="viz yb01b-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb01b_${id}">${(['hiper','di','osmol'].includes(id) ? [] : YB01B_DALLAR[id] || []).map(d => '<p><b>'+d.ad+'</b> · '+d.yol.join(' → ')+' '+[...new Set(d.metin.match(/\[\[K7 s\. [^\]]+\]\]/g))].join(' ')+'</p><p>'+d.metin+'</p>').join('') || okuma}</div><figcaption class="viz-cap" aria-live="polite"></figcaption></figure>`;
const YB01B_NAV = [
  ['hiper','Hipernatremi'], ['di','Diabetes insipidus'], ['su','Su açığı'], ['osmol','Düşük sodyum'],
  ['hacim','Hacim ve idrar'], ['noral','SIADH ve tuz kaybı'], ['tedavi','Nedene göre tedavi'],
  ['hiz','Düzeltme hızı'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
SAYFALAR['dersler/yogun/01b'] = {
  grup:'dersler', eyebrow:'Yoğun bakım · Bölüm 1 · Ders 01b',
  baslik:'Hiperosmolalite/hipernatremi ve hipoosmolalite/hiponatremi',
  lede:'Plazma sodyumu su dengesini, hücre dışı sıvı hacmi ise toplam sodyum içeriğini daha iyi yansıtır. [[K7 s. 2161]] Aynı sodyum sonucuyla gelen iki hastada sıvı seçimi neden değişir?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${YB01B_NAV.map(([id,ad]) => '<button type="button" data-scroll="yb01b-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="yb01b-hiper">
<h2>Hipernatremide su mu eksik, sodyum mu fazla?</h2>
<p class="intro">Plazma Na⁺ >145 mEq/L ise hipernatremi vardır ve neredeyse her zaman su kaybı sodyum kaybından fazladır ya da büyük miktarda sodyum tutulmuştur. [[K7 s. 2147]]</p>
<table class="tbl"><caption>Hipernatremide hacim bulguları</caption><tbody>${YB01B_DALLAR.hiper.map(d => '<tr><th scope="row">'+d.ad+'</th><td><i>'+d.yol.join(' → ')+'</i><br>'+d.metin+'</td></tr>').join('')}</tbody></table>
${yb01bSekil('hiper','Sodyumun dokulardaki depoları')}
<p>Hiperosmolalite, toplam çözünen madde miktarının toplam vücut suyuna oranla artmasıdır ve çoğu kez hipernatremiyle birliktedir. [[K7 s. 2147]] Belirgin hiperglisemi veya plazmada başka ozmotik etkin maddelerin birikimi suyu hücreden dışarı çekerek Na⁺ konsantrasyonunu düşürebilir. [[K7 s. 2147]] Glukozdaki her 100 mg/dL artış için Na⁺ yaklaşık 1,6 mEq/L azalır. [[K7 s. 2147]]</p>
<details class="card"><summary>Glukoz yükselirken sodyum nasıl düşebilir?</summary><p>Önce suyun yönünü belirleyin. Plazmada glukoz arttığında su hücre içinden hücre dışı sıvıya geçer. [[K7 s. 2147]] Plazmada çözünen madde yükü artmış olmasına karşın, gelen su bu bölmedeki sodyumu seyreltir. [[K7 s. 2147]] Dolayısıyla bu iki ölçümün aynı yönde değişmesi gerekmez. [[K7 s. 2147]]</p></details>
<p>Plazma Na⁺, sodyum ve potasyum miktarının toplam vücut suyuna oranına bağlıdır. [[K7 s. 2148]] Bu oranı su, sodyum ve potasyumun net alım ve kayıpları kadar, serbest sodyumla doku depoları arasındaki alışveriş de etkiler. [[K7 s. 2148–2149]] Deri, kemik ve kıkırdakta polianyonik proteoglikanlara bağlı sodyum bir depo oluşturur. [[K7 s. 2147–2149]]</p>
<p>İdrarı yoğunlaştırma yeteneği azalsa bile susayıp su içebilen kişi genellikle hipernatremiden korunur. [[K7 s. 2147]] Su içemeyecek kadar düşkün hastalar, çok yaşlılar, çok küçük çocuklar ve bilinci bozulmuş kişiler özellikle risk altındadır. [[K7 s. 2147]]</p>
<h3>Hacim bulgusuna göre öyküde ne aranır?</h3>
<ul>
<li><b>Hacim azalmışsa</b> yanık, terleme, sıcak hasarı, kusma, ishal ve fistül kayıplarını araştırın. [[K7 s. 2147]] Diüretikler, obstrüksiyon giderildikten sonraki diürez ve ozmotik diürez de neden olabilir. [[K7 s. 2147]] Ozmotik diürez için örnekler hiperozmolar nonketotik koma ve enteral beslenmedir. [[K7 s. 2147]]</li>
<li><b>Hacim korunmuşsa</b> santral veya nefrojenik diabetes insipidus, azalmış susama, ateş, hiperventilasyon ve mekanik ventilasyonu sorgulayın. [[K7 s. 2148]] Amfoterisin, aminoglikozidler, lityum ve fenitoin kullanımı, orak hücre hastalığı, suprasellar veya infrasellar tümörler de ayırıcı tanıya girer. [[K7 s. 2148]]</li>
<li><b>Hacim artmışsa</b> Cushing sendromu ve hiperaldosteronizmin yanı sıra hemodiyaliz, tuz tableti veya tuzlu su alımı, salin infüzyonu veya lavmanı, intravenöz bikarbonat ve enteral beslenmeyi sorgulayın. [[K7 s. 2148]]</li>
</ul>
<p>Egzersiz, nöbet veya rabdomiyoliz sonrasında suyun hücre içine geçişi geçici hipernatremiye neden olabilir. [[K7 s. 2149]] Nadir bir başka durum, merkezi sinir sistemi hastalığında osmoreseptörlerin daha yüksek bir başlangıç osmolalitesine ayarlanmış göründüğü esansiyel hipernatremidir. [[K7 s. 2149]]</p></section>

<section class="wrap blk ders-sec" id="yb01b-di"><h2>Poliüride ADH yanıtını okuyun</h2>
<p class="intro">Diabetes insipidusta (DI) böbreğin idrarı yoğunlaştırma yeteneği belirgin biçimde bozulur. [[K7 s. 2149]]</p>
<table class="tbl"><caption>Dışarıdan ADH verildiğinde</caption><tbody>${YB01B_DALLAR.di.map(d => '<tr><th scope="row">'+d.ad+'</th><td><i>'+d.yol.join(' → ')+'</i><br>'+d.metin+'</td></tr>').join('')}</tbody></table>
${yb01bSekil('di','ADH yanıtının yeri · toplayıcı kanal')}
<p>Polidipsi, sıklıkla 6 L/günü aşan poliüri ve hiperglisemi bulunmaması DI düşündürür. [[K7 s. 2149]] Perioperatif dönemde glikozürisiz belirgin poliüriye, idrar osmolalitesinin plazmanın altında olması eşlik eder. [[K7 s. 2149–2150]] Bilinci kapalı hasta susayarak kaybı karşılayamaz ve hızla hipovolemiye girebilir. [[K7 s. 2150]] Temel mekanizma için <a href="#/dersler/fizyoloji/69">Su ve elektrolit dengesinin böbrekte düzenlenmesi</a> dersine bakın.</p>
<div class="cols"><div class="card"><h3>Santral DI</h3>
<p>Beyin ölümünde DI sık gelişir ve nöroşirürji ya da kafa travması sonrasında geçici DI sık görülür. [[K7 s. 2149]]</p>
<ul><li>Kitap akut santral DI için sulu vazopressini tercih eder ve 4–6 saatte bir 5–10 ünite subkütan veya intramüsküler uygulamayı tarif eder. [[K7 s. 2150]]</li>
<li>Yağ içinde vazopressin her gün 0,3 mL intramüsküler verildiğinde daha uzun etkilidir ancak su intoksikasyonu olasılığı daha yüksektir. [[K7 s. 2150]]</li>
<li>Sentetik ADH analoğu desmopressin (DDAVP) 12–24 saat etkilidir. [[K7 s. 2150]] Ayaktan veya perioperatif kullanımda intranazal günlük 10–40 mikrogram tek seferde ya da iki doza bölünerek verilebilir. [[K7 s. 2150]]</li></ul></div>
<div class="card"><h3>Nefrojenik DI</h3>
<p>Doğumsal olabilir ancak kronik böbrek hastalığı, hipokalemi, hiperkalsemi, orak hücre hastalığı veya hiperproteinemiye ikincil gelişmesi daha sıktır. [[K7 s. 2150]] Amfoterisin B, lityum, demeklosiklin, ifosfamid ve mannitol ilaç nedenlerindendir. [[K7 s. 2150]]</p>
<p>Altta yatan hastalığı tedavi edin ve yeterli sıvı alımını sağlayın. [[K7 s. 2150]] Tiyazidle hacmi azaltmak toplayıcı tübüle ulaşan suyu azaltarak paradoksal biçimde idrar çıkışını düşürebilir. [[K7 s. 2150]] Sodyum ve protein kısıtlaması da idrar hacmini azaltabilir. [[K7 s. 2150]]</p></div></div></section>

<section class="wrap blk ders-sec" id="yb01b-su"><h2>Hipernatremide hacmi düzeltin ve su açığını hesaplayın</h2>
<p class="intro">Tedavinin amacı altta yatan nedeni düzeltmek ve plazma osmolalitesini normale getirmektir. [[K7 s. 2151]]</p>
${yb01bSekil('su','Hangi sıvı, hangi sırayla?')}
${yb01bSekil('su_res','Yatak başında sıvı seçimi','Hipernatremide enteral su ve intravenöz sıvı seçenekleri. [[K7 s. 2151–2153]]')}
${yb01bSekil('beyin','Suyun yönü ve zaman · akut yükselişten düzeltmeye')}
<ul><li><b>Akut yükseliş.</b> Bulgular mutlak Na⁺ değerinden çok, suyun beyin hücrelerini ne hızla terk ettiğine bağlıdır. [[K7 s. 2151]] Huzursuzluk, letarji ve hiperrefleksi nöbet, koma ve ölüme ilerleyebilir. [[K7 s. 2151]] Beyin hızla küçülürse serebral venler yırtılabilir ve fokal intraserebral ya da subaraknoid kanama gelişebilir. [[K7 s. 2151]] Akut hipernatremide Na⁺ >158 mEq/L olduğunda, özellikle çocuklarda nöbet ve ağır nörolojik hasar sıktır. [[K7 s. 2151]]</li>
<li><b>Kronik uyum.</b> Hücre içinde inositol ve amino asitler 24–48 saat sonra artmaya başlar. [[K7 s. 2151]] Hücre içi osmolalite yükselirken beynin hücre içi suyu yavaşça normale yaklaşır ve kronik hipernatremi genellikle daha iyi tolere edilir. [[K7 s. 2151]]</li>
<li><b>Düzeltme.</b> Su açığı genellikle 48 saatte kapatılır ve seri Na⁺ ve osmolalite ölçümleriyle izlenir. [[K7 s. 2151–2152]] Plazma Na⁺ düşüşü genel olarak saatte 0,5 mEq/L’yi aşmamalıdır. [[K7 s. 2152]] Hızlı veya aşırı düzeltme beyin ödemi, nöbet, kalıcı nörolojik hasar ve ölümle sonuçlanabilir. [[K7 s. 2151–2152]]</li></ul>
<div class="card"><h3>Hesap vakası · 70 kg erkek</h3><p>Plazma Na⁺ 160 mEq/L ölçülüyor. [[K7 s. 2152]] Su açığını bulmak için hangi miktarı sabit kabul edersiniz?</p>
${yb01bSekil('acik','Ölçülen Na⁺ değiştiğinde su açığı','Yalnız su kaybı varsayımıyla normal toplam su × normal Na⁺ = mevcut toplam su × ölçülen Na⁺. [[K7 s. 2152]]')}
<p>Kitabın örneğinde kayıp yalnız sudur ve toplam ozmol sayısı değişmemiştir. [[K7 s. 2152]] Normal toplam vücut suyu ağırlığın %60’ı alınır ve 70 × 0,6 = 42 L bulunur. [[K7 s. 2152]] Normal Na⁺ 140 mEq/L kabul edilirse mevcut su yaklaşık 36,7 L, aradaki fark yaklaşık 5,3 L’dir. [[K7 s. 2152]]</p>
<details class="card"><summary>Hesaplanan 36,7 L hangi hacimdir?</summary><p>Denklemin bilinmeyeni, hipernatremi geliştiği sırada vücutta kalan sudur. [[K7 s. 2152]] Verilecek miktarı bulmak için bu hacmi normal toplam sudan çıkarın. [[K7 s. 2152]] Çubuklar denklem sonucunu gösterir, kitabın örneği ise kalan hacmi 36,7 L alıp farkı 5,3 L olarak verir. [[K7 s. 2152]]</p></details>
<p>Bu açık 48 saate yayılan küçük enteral su porsiyonlarıyla veya 5300 mL suda %5 dekstrozun yaklaşık 110 mL/saat intravenöz verilmesiyle karşılanabilir. [[K7 s. 2153]] Hesap eşlik eden izotonik açığı içermez ve böyle bir açık ayrıca izotonik sıvıyla karşılanmalıdır. [[K7 s. 2153]]</p></div>
<h3>Anestezi kararını ne değiştirir?</h3>
<p>Hipernatremi hayvan çalışmalarında inhalasyon anesteziklerinin minimum alveoler konsantrasyonunu (MAK) artırmıştır ancak klinikte eşlik eden sıvı açığı daha önemlidir. [[K7 s. 2153]] Hipovolemi anesteziye bağlı vazodilatasyon ve kardiyak depresyonu ağırlaştırarak hipotansiyona ve doku hipoperfüzyonuna yatkınlık yaratır. [[K7 s. 2153]]</p>
<p>Dağılım hacmi küçüldüğünden çoğu intravenöz ajanın dozunu azaltmak gerekir ve kitap, düşük kalp debisinin inhalasyon anesteziklerinin alımını artırdığını belirtir. [[K7 s. 2153]] Hafif hipernatremi bile artmış perioperatif morbidite, mortalite ve uzun yatışla ilişkilidir. [[K7 s. 2153]] Na⁺ >150 mEq/L ise nedeni belirlenip toplam sodyum, su veya her ikisi düzeltilene kadar elektif anestezi ertelenmelidir. [[K7 s. 2153]]</p></section>
<section class="wrap blk ders-sec" id="yb01b-osmol"><h2>Düşük sodyum sonucuyla birlikte osmolaliteyi okuyun</h2>
<p class="intro">Hiponatremi plazma Na⁺ konsantrasyonunun 135 mEq/L’nin altında olmasıdır ve hipoosmolaliteye hemen her zaman eşlik eder. [[K7 s. 2153]]</p>
<table class="tbl"><caption>Düşük sodyumda plazma osmolalitesi</caption><tbody>${YB01B_DALLAR.osmol.map(d => '<tr><th scope="row">'+d.ad+'</th><td><i>'+d.yol.join(' → ')+'</i><br>'+d.metin+'</td></tr>').join('')}</tbody></table>
${yb01bSekil('osmol','Hiperglisemide su kayması ve ölçülen sodyum')}
<p>Kitap, düşük sodyumun hipoosmolaliteyi yansıtmadığı durumları psödohiponatremi başlığı altında toplar. [[K7 s. 2153–2154]] Hiponatremik hastada rutin plazma osmolalitesi ölçümü psödohiponatremiyi hızla dışlar. [[K7 s. 2153]]</p>
<h3>Böbrek fazla suyu atabiliyor mu?</h3>
<ul><li><b>Normal seyreltme kapasitesi.</b> Böbrek gerektiğinde osmolalitesi 40 mOsm/kg ve özgül ağırlığı 1,001 kadar düşük idrar oluşturabilir ve günde 10 L’den fazla serbest su atabilir. [[K7 s. 2154]]</li>
<li><b>Beklenenden yoğun idrar.</b> Bu büyük rezerve rağmen hiponatremi gelişmişse çoğu kez böbreğin serbest su atma yeteneği sınırlıdır. [[K7 s. 2154]] İdrar osmolalitesinin >100 mOsm/kg veya özgül ağırlığının >1,003 olması seyreltme kusuruna işaret eder. [[K7 s. 2154]]</li>
<li><b>Seyreltme korunmuşsa.</b> İdrar osmolalitesi &lt;100 mOsm/kg iken görülen nadir hiponatremi olgularında primer polidipsi veya osmoreseptör eşiğinin yeniden ayarlanması düşünülür. [[K7 s. 2154]] Bu iki durum su kısıtlamasına yanıtla ayırt edilebilir. [[K7 s. 2154]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb01b-hacim"><h2>Hipotonik hiponatremide hacim ve idrar elektrolitleri</h2>
<p class="intro">Hücre dışı hacim toplam vücut sodyumuyla doğru orantılıdır ve pozitif sodyum dengesiyle artarken negatif dengeyle azalır. [[K7 s. 2161]]</p>
${yb01bSekil('hacim','Toplam sodyumu seçerek suyun neden tutulduğunu izleyin')}
${yb01bSekil('idrar','Hacim kaybının kaynağı · idrar sodyumu ne zaman yanıltır?')}
<div class="cols"><div class="card"><h4>Böbrekten kayıp</h4>
<p>İdrar Na⁺ genellikle >20 mEq/L’dir ve böbrekten kaybın en sık nedeni tiyazid diüretikleridir. [[K7 s. 2155]] Diğer olasılıklar mineralokortikoid eksikliği, tuz kaybettiren nefropatiler, glukoz veya mannitole bağlı ozmotik diürez ve renal tübüler asidozdur. [[K7 s. 2154]]</p></div>
<div class="card"><h4>Böbrek dışından kayıp</h4>
<p>Özellikle gastrointestinal kayıplarda idrar Na⁺ genellikle &lt;10 mEq/L’dir. [[K7 s. 2155]] Kusma ve ishalin yanı sıra terleme ve yanıkla deriden kaybı da sorgulayın. [[K7 s. 2154–2155]]</p></div></div>
<p><b>Kusmada istisna.</b> Metabolik alkaloza böbreğin yanıtı bikarbonatüridir ve idrarın elektriksel nötrlüğünü korumak için bikarbonatla birlikte Na⁺ atılır. [[K7 s. 2155]] Böylece kayıp gastrointestinal olduğu halde idrar Na⁺ >20 mEq/L olabilirken idrar klorürü genellikle &lt;10 mEq/L kalır. [[K7 s. 2155]]</p>
<p><b>Ödemli hastada mekanizma.</b> Ozmotik olmayan ADH salınımına, nefronun idrarı seyrelten distal segmentlerine daha az sıvı ulaşması eşlik eder. [[K7 s. 2156]] Hastalık ilerledikçe böbreğin serbest suyu uzaklaştırması giderek güçleşir. [[K7 s. 2156]]</p></section>

<section class="wrap blk ders-sec" id="yb01b-noral"><h2>SIADH ile serebral tuz kaybını ayırın</h2>
<p class="intro">Her ikisinde serum osmolalitesi düşük, idrar osmolalitesi ve idrar sodyumu yüksektir ancak hacim muayenesi iki farklı tedaviye götürür. [[K7 s. 2158]]</p>
${yb01bSekil('noral','İntrakraniyal hastalıkta hangi bulgu tedaviyi değiştirir?')}
<p>SIADH tanısı için diğer hiponatremi nedenleri dışlanmalı ve hastada hipovolemi, ödem, adrenal hastalık, böbrek hastalığı veya tiroid hastalığı bulunmamalıdır. [[K7 s. 2156]] ADH çoğu kez yüksek ölçülmez ancak plazmanın hipoosmolalitesine göre yeterince baskılanmamıştır. [[K7 s. 2156]] İdrar osmolalitesi genellikle >100 mOsm/kg, idrar Na⁺ ise >40 mEq/L’dir. [[K7 s. 2156]]</p>
<h3>SIADH için hangi nedenler aranır?</h3>
<ul><li><b>Akciğer hastalıkları.</b> Pnömoni, tüberküloz, apse ve astım tabloya eşlik edebilir. [[K7 s. 2156]]</li>
<li><b>Malignite ve merkezi sinir sistemi hastalığı.</b> Akciğer, gastrointestinal sistem ve genitoüriner sistem maligniteleriyle ilişki bildirilmiştir. [[K7 s. 2156–2157]] Merkezi sinir sisteminde kanama, hematom, enfeksiyon ve tümörler de nedenler arasındadır. [[K7 s. 2157]]</li>
<li><b>Arjinin vazopressin (AVP) salgısını uyaranlar.</b> Klorpropamid, klofibrat, karbamazepin, vinkristin, seçici serotonin geri alım inhibitörleri, MDMA, ifosfamid, antipsikotikler ve opioidler bu gruptadır. [[K7 s. 2157]]</li>
<li><b>AVP etkisini güçlendirenler.</b> Klorpropamid, nonsteroid antiinflamatuvar ilaçlar ve siklofosfamid AVP’nin etkisini güçlendirebilir. [[K7 s. 2157]]</li>
<li><b>AVP analogları.</b> Kitap desmopressin, oksitosin ve vazopressini bu başlıkta sıralar. [[K7 s. 2157]]</li></ul>
<p>Serebral tuz kaybı beyin tümörü, subaraknoid kanama, subdural hematom, menenjit veya kafa travmasıyla birlikte görülebilir. [[K7 s. 2158]] Natriüretik peptitlerin aşırı salgılanması ve böbreğe giden sempatik uyarının değişmesi öne sürülen mekanizmalardır. [[K7 s. 2158]]</p></section>

<section class="wrap blk ders-sec" id="yb01b-tedavi"><h2>Hiponatremide nedeni ve beyin bulgularını birlikte değerlendirin</h2>
<p class="intro">Tedavi hem plazma Na⁺ değerine hem de hiponatremiyi sürdüren nedene yönelir. [[K7 s. 2158–2159]]</p>
${yb01bSekil('tedavi','Hacim durumundan nedene yönelik tedaviye')}
<p>Kalp yetersizliğinde kalp debisini iyileştiren önlemler gerekebilir. [[K7 s. 2159]] SIADH’de su kısıtlaması tek başına yetersizse kitap, tübüllerde ADH etkisini engelleyen bir tetrasiklin olan demeklosiklini yardımcı tedavi olarak tanımlar. [[K7 s. 2159]]</p>
<h3>Semptomlar ne zaman ağırlaşır?</h3>
<ul><li><b>Erken dönem.</b> Hücre içine su girişi nörolojik bulgulara neden olur ve bulguların ağırlığı genellikle hücre dışındaki osmolalitenin düşme hızına bağlıdır. [[K7 s. 2158]] Hafif ve orta derecede hiponatremide Na⁺ >125 mEq/L ise hasta sıklıkla asemptomatiktir. [[K7 s. 2158]] İştahsızlık, bulantı ve güçsüzlük erken, özgül olmayan yakınmalardır. [[K7 s. 2158]]</li>
<li><b>İlerleyen ödem.</b> Beyin ödemi arttıkça letarji, konfüzyon, nöbet, koma ve sonunda ölüm görülebilir. [[K7 s. 2158]] Ağır bulgular genellikle plazma Na⁺ &lt;120 mEq/L olduğunda görülür. [[K7 s. 2158]]</li>
<li><b>Kronik uyum.</b> Yavaş gelişen hiponatremide hücre Na⁺, K⁺ ve organik ozmolitlerini giderek kaybeder ve hacmi normale yaklaşır. [[K7 s. 2158]] Muhtemelen bu nedenle belirtiler daha hafiftir. [[K7 s. 2158]] Kronik olguların nörolojik bulguları, hacim değişikliğinden çok düşük hücre dışı Na⁺ nedeniyle değişen membran potansiyeliyle ilişkili olabilir. [[K7 s. 2158]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb01b-hiz"><h2>Semptomatik hiponatremide açık, hız ve güvenlik</h2>
<p class="intro">Akut semptomatik hiponatremi gecikmeden tedavi gerektirir ve plazma Na⁺ değerini 125 mEq/L’nin üzerine çıkarmak genellikle bulguları hafifletmeye yeter. [[K7 s. 2160]]</p>
${yb01bSekil('hiz','Kitapta aktarılan saatlik üst hızları karşılaştırın')}
<p>Aşırı hızlı düzeltme ponsta demiyelinizasyona (santral pontin miyelinoliz) yol açabilir. [[K7 s. 2160]] Osmotik demiyelinizasyon sendromunda pons dışındaki yapılar da tutulabilir ve nörolojik kayıp geçici ya da kalıcı olabilir. [[K7 s. 2160]]</p>
<div class="card"><h3>Hesap vakası · 80 kg kadın</h3><p>Letarjik hastanın plazma Na⁺ değeri 118 mEq/L ve örnekte seçilen hedef 130 mEq/L’dir. [[K7 s. 2160]] İstenen artış kaç mEq sodyuma karşılık gelir?</p>
${yb01bSekil('sodyum','Hedefi değiştirerek tahmini sodyum açığını bulun','Na⁺ açığı (mEq) = toplam vücut suyu (L) × (hedef Na⁺ − mevcut Na⁺). [[K7 s. 2160]]')}
<p>Bu örnekte toplam su kadın için ağırlığın yaklaşık %50’si alınarak 40 L hesaplanır. [[K7 s. 2160]] Hedef ile ölçüm arasındaki fark 12 mEq/L olduğundan tahmini açık 40 × 12 = 480 mEq’dir. [[K7 s. 2160]]</p>
<p>İzotonik salin 154 mEq/L Na⁺ içerdiğinden örnekte 480 ÷ 154 ≈ 3,12 L gerekir. [[K7 s. 2160]] Seçilen artış hızı saatte 0,5 mEq/L ise bu miktar 24 saatte, yaklaşık 130 mL/saat hızla verilir. [[K7 s. 2160]] Eşlik eden izotonik hacim açığı hesaba dahil değildir ve ayrıca karşılanır. [[K7 s. 2160]]</p></div>
<details class="card"><summary>Hedef sodyum, verilecek hacim ve süreyi nasıl ayırırsınız?</summary><p>İki sodyum konsantrasyonu arasındaki farkı toplam vücut suyuyla çarpınca birim mEq olur. [[K7 s. 2160]] Bu miktarı çözeltinin litre başına içerdiği sodyuma bölmek infüzyon hacmini verir. [[K7 s. 2160]] Hedeflenen konsantrasyon artışını seçilen saatlik artışa bölmek ise örnekteki infüzyon süresini verir. [[K7 s. 2160]]</p></details>
<h3>Daha hızlı düzeltme seçenekleri ve komplikasyonlar</h3>
<p>Kıvrım diüretiğiyle su diürezi oluşturup idrarla kaybedilen sodyumu izotonik salinle yerine koymak düzeltmeyi hızlandırabilir. [[K7 s. 2160]] İntravenöz %3 NaCl daha hızlı düzeltme sağlayabilir ve kitap bunu Na⁺ &lt;110 mEq/L olan belirgin semptomatik hastalarda olası bir endikasyon olarak tanımlar. [[K7 s. 2160–2161]]</p>
<ul><li>%3 NaCl akciğer ödemi, hipokalemi, hiperkloremik metabolik asidoz ve geçici hipotansiyon oluşturabileceğinden dikkatle uygulanmalıdır. [[K7 s. 2161]]</li>
<li>Protrombin zamanı ve aktive parsiyel tromboplastin zamanında uzamayla ilişkili kanama bildirilmiştir. [[K7 s. 2161]]</li></ul>
<h3>Perioperatif değerlendirme</h3>
<p>Hiponatremi en sık elektrolit bozukluğudur ve en sık nedeni SIADH’dir. [[K7 s. 2161]] Altta yatan bozukluklarla birlikte perioperatif morbidite ve mortaliteyi artırır, hastanede kalışı uzatır ve maliyeti yükseltir. [[K7 s. 2161]]</p>
<p>Genel anestezi için Na⁺ >130 mEq/L çoğunlukla güvenli kabul edilir ve çoğu elektif girişimde nörolojik belirti olmasa da kitap bu düzeyin üzerine düzeltme önerir. [[K7 s. 2161]] Daha düşük değerlerde ciddi beyin ödemi ameliyat sırasında MAK azalması, ameliyat sonrasında ajitasyon, konfüzyon veya uykuya eğilimle kendini gösterebilir. [[K7 s. 2161]]</p>
<p>Transüretral prostat rezeksiyonunda irrigasyon sıvısından dakikada 20 mL’ye kadar su emilebilir ve hızla ağır akut su intoksikasyonu gelişebilir. [[K7 s. 2161]] Girişime özgü bulgular için <a href="#/dersler/klinik/12a">TURP sendromu</a> dersine bakın.</p></section>

<section class="wrap blk ders-sec" id="yb01b-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="yb01b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb01b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb01b-3"></div></div></section>
<section class="wrap blk ders-sec" id="yb01b-p2"><h2>Part II · SOE 4 · Yoğun bakım ve resüsitasyon</h2>
<div class="card soe-soru"><h3>Vaka açılışı</h3><p>80 kg ağırlığında, letarjik bir kadının plazma Na⁺ değeri 118 mEq/L ölçülüyor. [[K7 s. 2160]] Bilinç değişikliğini nasıl açıklarsınız? Sıvıyı hangi bulguya göre seçer, hedefe ulaşırken hangi nörolojik komplikasyonu gözetirsiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Ölçülen plazma osmolalitesini değerlendirin ve akut hipoosmolalitede suyun beyin hücrelerine girişini letarjiyle ilişkilendirin. [[K7 s. 2153–2154]] [[K7 s. 2158]]</li>
<li>Hacim eksikliği, ödem veya övolemi arayın ve idrar Na⁺ ile osmolalitesini bu bulgularla yorumlayın. [[K7 s. 2154–2156]]</li>
<li>Hacmi azalmış hastada izotonik salin, toplam sodyumu normal veya fazla hastada su kısıtlaması ile nedene yönelik tedaviyi değerlendirin. [[K7 s. 2159]]</li>
<li>Kitaptaki 130 mEq/L hedefine göre açığı 480 mEq hesaplayın ve verilen 0,5 mEq/L/saat örneğiyle süreyi 24 saat bulun. [[K7 s. 2160]]</li>
<li>Akut semptomları gecikmeden ele alın ve hızlı düzeltmenin pontin ve ekstrapontin demiyelinizasyon riskiyle ilişkisini açıklayın. [[K7 s. 2160]]</li></ol>
<div class="note"><h3>Çizin/Anlatın</h3><p>Hipotonik hiponatremiden başlayarak azalmış, normal ve artmış hücre dışı hacim dallarını çizin. Her dalda ilk tedaviyi söyleyin ve serebral tuz kaybını SIADH’den ayıran muayene bulgusunu gösterin.</p></div>
<h3>Ek sorular</h3><ul><li>Kusmada idrar Na⁺ yüksek çıkarsa hangi idrar elektroliti ayırıcı tanıya yardımcı olur?</li><li>%3 NaCl hangi hastada düşünülebilir ve hangi komplikasyonları izlersiniz?</li><li>Yavaş gelişen hiponatremide beyin hücreleri hacimlerini nasıl koruyabilir?</li></ul></section>
<section class="wrap blk ders-sec" id="yb01b-ozet"><h2>Özet</h2><ul class="ozet">
<li>Hipernatremide hipovolemi varsa önce izotonik sıvıyla plazma hacmini düzeltin, ardından su açığını karşılayın. [[K7 s. 2151]]</li>
<li>Poliüride ADH’ye yanıt santral ve nefrojenik DI ayrımını sağlar. [[K7 s. 2150]]</li>
<li>Hiponatremide plazma osmolalitesini, hacim durumunu ve idrar bulgularını birlikte okuyun. [[K7 s. 2153–2156]]</li>
<li>İntrakraniyal hastalıkta SIADH su kısıtlaması gerektirirken hipovolemik serebral tuz kaybında hacim ve sodyum yerine konur. [[K7 s. 2158]]</li>
<li>Hızlı düzeltmede hipernatreminin tehlikesi beyin ödemi, hiponatremininki osmotik demiyelinizasyondur. [[K7 s. 2152]] [[K7 s. 2160]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="01b"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/yogun/01a">← Sıvı kompartmanları, osmolalite ve su dengesi</a><a href="#/dersler/yogun/01c">Sonraki: Sodyum dengesi, hipokalemi ve hiperkalemi →</a></nav></section>`
};
