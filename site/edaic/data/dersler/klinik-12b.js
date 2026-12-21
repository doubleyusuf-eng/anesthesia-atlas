VERI.sorular = VERI.sorular || {};
VERI.sorular['kl12b-1'] = {
  no: 1, kok: 'Pelvik cerrahide anestezi', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1313–1317]]',
  onermeler: [
    {t:'Robotik prostatektomide bağırsak distansiyonunu azaltmak için nitröz oksit kullanılır.', d:false, n:'Nitröz oksit bağırsak distansiyonunu artırabileceğinden kullanılmaz. [[K7 s. 1314]]'},
    {t:'Açık retropubik prostatektomide nöroaksiyal anestezi için T6 duyu düzeyi gerekir.', d:true, n:'Kitabın verdiği duyu düzeyi T6’dır. [[K7 s. 1313]]'},
    {t:'Mesane yan duvarında koter kullanımı bacakta abdüksiyonu tetikler.', d:false, n:'Obturator sinir uyarıldığında bacak adduksiyona gider. [[K7 s. 1315]]'},
    {t:'İleal konduit hiperkloremik metabolik asidozla ilişkili olabilir.', d:true, n:'Bu örüntü ileum veya kolon kullanılan konduitlerde görülebilir. [[K7 s. 1317]]'},
    {t:'Mesane tümörünün transüretral rezeksiyonunda belirgin irrigasyon sıvısı emilimi sıktır.', d:false, n:'Mesane tümörü rezeksiyonunda bu ölçüde emilim nadirdir. [[K7 s. 1316]]'}
  ]
};
VERI.sorular['kl12b-2'] = {
  no: 2, kok: 'Retroperitoneal diseksiyon ve tümör trombüsü', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1318–1323]]',
  onermeler: [
    {t:'Bleomisin almış hastada fazla intravenöz sıvı ameliyat sonrası solunum yetmezliğine katkıda bulunabilir.', d:true, n:'Aşırı sıvı yükü pulmoner yetersizliği veya akut solunum sıkıntısı sendromunu kolaylaştırabilir. [[K7 s. 1318]]'},
    {t:'Mayo III düzeyinde intrahepatik vena kava tutulur.', d:true, n:'Sınıflamada intrahepatik kava tutulumu III. düzeyi tanımlar. [[K7 s. 1321]]'},
    {t:'Sağ atriyumdaki tümör trombüsü pulmoner arter kateteriyle yerinden oynayabilir.', d:true, n:'Kateter embolizasyona yol açabilir ve transözofageal ekokardiyografinin ötesinde yararlı bilgi sağlamaz. [[K7 s. 1323]]'},
    {t:'Standart retroperitoneal lenf nodu diseksiyonunda normal ejakülasyon korunur.', d:false, n:'Sempatik liflerin kesilmesi normal ejakülasyonun kaybına ve infertiliteye yol açar. [[K7 s. 1318]]'},
    {t:'Tam kaval tıkanma kollateral kanamayı azaltır.', d:false, n:'Genişlemiş venöz kollateraller cerrahi kan kaybını artırır. [[K7 s. 1323]]'}
  ]
};
VERI.sorular['kl12b-3'] = {
  no: 3, kok: 'Greft reperfüzyonu ve derlenme odası', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1324–1329]]',
  onermeler: [
    {t:'Greft iskemisi uzadığında diürezden önce oligürik dönem görülebilir.', d:true, n:'Bu sırada intravenöz sıvı tedavisi idrar akımına göre uyarlanır. [[K7 s. 1325]]'},
    {t:'TURP sonrasında aksiller sıcaklığın 35,5 °C olması sepsisi dışlar.', d:false, n:'Anestezi ısı düzenlenmesini etkiler ve aksiller ölçüm çekirdek sıcaklığını güvenilir biçimde yansıtmaz. [[K7 s. 1328]]'},
    {t:'Nakil alıcısında ameliyat öncesi hedef serum potasyumu 5,5 mEq/L’nin altıdır.', d:true, n:'Alıcıda potasyum bu eşiğin altına getirilmeli ve mevcut koagülopati düzeltilmelidir. [[K7 s. 1324]]'},
    {t:'Greft reperfüzyonundan sonra sivrilen T dalgaları hiperkalemiyi düşündürür.', d:true, n:'Anastomoz sonrasında potasyum yakından izlenir ve EKG erken ipucu verebilir. [[K7 s. 1325]]'},
    {t:'Titreme metabolik oksijen gereksinimini %100–200 artırabilir.', d:true, n:'Titreme ile oksijen gereksinimi bu ölçüde yükselir ve karbondioksit üretimi de artar. [[K7 s. 1328]]'}
  ]
};

// Her dalda seçim, ara bulgu, sonuç ve kaynaklı şekil açıklaması bulunur.
const KL12B_DALLAR = {
  prostat: [
    ['Açık cerrahi','Pelvik ven diseksiyonu','Kanama ve emboli izlemi','Açık girişimde kan kaybı çoğunlukla 500 mL’nin altında kalsa da cerrahın deneyimi, prostat büyüklüğü ve operasyon süresi kaybı değiştirir. [[K7 s. 1313]] Pelvik venler çevresindeki diseksiyon sırasında venöz hava embolisi, sonrasında ise tromboemboli gelişebilir. [[K7 s. 1313]]'],
    ['Robotik cerrahi','Dik Trendelenburg','Hava yolu ve göz','Pelvik görüş için baş ucunun 30°’den fazla indirilmesi baş-boyun ödemi ve göz içi basınç artışıyla ilişkili olabilir. [[K7 s. 1314]] Cerraha bu pozisyonda geçen süreyi bildirirken ekstübasyon sonrası solunum sıkıntısını da hesaba katın. [[K7 s. 1314]]'],
    ['Bilateral orşiektomi','Androjen baskılama','Kısa skrotal girişim','Metastatik hastalıkta amaç androjen etkisini azaltmaktır ve iki testise tek orta hat skrotal kesiden ulaşılır. [[K7 s. 1315]] Bu kısa girişimde lokal veya rejyonal anestezi uygulanabilse de laringeal maske ile genel anestezi ya da spinal anestezi sıklıkla tercih edilir. [[K7 s. 1315]]']
  ],
  mesane: [
    ['Yan duvar TURBT','Obturator sinir uyarısı','Bacak adduksiyonu','Rezektoskop koteri yan duvar komşuluğundaki siniri uyarabilir ve hastanın dizi cerraha doğru hareket edebilir. [[K7 s. 1315]] Bu refleks spinal anestezi sırasında da görülebildiğinden TURBT’de genel anesteziye nöromüsküler blok eklenmesi sık kullanılan bir yaklaşımdır. [[K7 s. 1315]]'],
    ['Açık sistektomi','Kanama ve perfüzyon','Arter basıncı izlemi','Kan kaybını sınırlamak için basıncın düşürülmesi düşünülürken böbrek ve beyin perfüzyonu hesaba katılır. [[K7 s. 1316]] Ortalama basıncın 55–65 mmHg’nin altında sürmesi akut böbrek hasarı ve inme riskinde artışla ilişkili olabilir. [[K7 s. 1316]]'],
    ['Robotik sistektomi','Açık cerrahiyle karşılaştırma','Daha az kan kaybı','Robotik yaklaşımda açık sistektomiye kıyasla kan kaybı ve transfüzyon daha az, hastanede yatış daha kısadır. [[K7 s. 1316]] Radikal sistektomi yine de özellikle ileri yaşta perioperatif morbidite ve mortalite bakımından önemli risk taşır. [[K7 s. 1316]]']
  ],
  diversiyon: [
    ['Jejunum','Yavaş idrar akımı','Na ve Cl düşebilir, K artabilir','İdrar yavaş ilerlerken jejunal mukozayla temas süresi uzar. [[K7 s. 1317]] Metabolik asidoza düşük serum sodyumu ve klorür ile yüksek potasyum eşlik edebilir, bu yüzden erken dönemde idrar akımını sürdürmek önemlidir. [[K7 s. 1317]]'],
    ['İleum veya kolon','Uzamış mukoza teması','Hiperkloremik asidoz','İleum ve kolon konduitlerinde metabolik asidozun klorür yüksekliğiyle birlikteliği dikkati çeker. [[K7 s. 1317]] Geçici stent kullanımı ve bol idrar akımı erken ameliyat sonrası dönemde idrarın bağırsak mukozasıyla uzun süre temasına bağlı sorunu hafifletebilir. [[K7 s. 1317]]']
  ],
  testis: [
    ['Düşük evre nonseminom','İnguinal orşiektomi sonrası','Diseksiyon veya izlem','Nonseminomatöz germ hücreli tümörde retroperitoneal nodların durumu evrelemeyi ve tedaviyi ilgilendirir. [[K7 s. 1317]] Düşük evreli hastalıkta retroperitoneal lenf nodu diseksiyonu yapılabilir, bazı hastalar ise orşiektomi sonrasında izlemle yönetilebilir. [[K7 s. 1317]]'],
    ['Yüksek evre nonseminom','Sistemik kemoterapi','Ardından diseksiyon','Diseksiyondan önce uygulanan kemoterapi, genç hastanın ameliyata hangi organ rezerviyle geldiğini etkiler. [[K7 s. 1317–1318]] Örneğin bleomisin almış bir hastada satürasyonu koruyacak en düşük oksijen konsantrasyonu seçilir ve sıvı yüklenmesinden kaçınılır. [[K7 s. 1318]]'],
    ['Seminom','Radyasyona duyarlılık','Retroperitoneal radyoterapi','Orşiektomiden sonra seminomun radyasyona duyarlılığı tedavi seçimini yönlendirir. [[K7 s. 1317]] Işın tedavisi sonrası nüks kemoterapiyle tedavi edilir, hacimli hastalıkta veya alfa-fetoprotein yüksekliğinde kemoterapi ilk seçenek olabilir. [[K7 s. 1318]]']
  ],
  bobrek: [
    ['Perkütan ablasyon','Görüntüleme eşliğinde prob','Hareketi önleme','Küçük ve metastazsız kitleye ultrasonografi veya BT eşliğinde ulaşılırken hasta hareketinin en aza indirilmesi istenir. [[K7 s. 1321–1322]] Bu nedenle genellikle kas gevşemesi sağlanarak endotrakeal genel anestezi uygulanır ve rutin ASA monitörleri kullanılır. [[K7 s. 1321–1322]]'],
    ['Radikal nefrektomi','Büyük, damardan zengin kitle','Kan kaybına hazırlık','İki geniş venöz yol ve arter kateteri, büyük ve damardan zengin kitlenin çıkarılması sırasındaki kan kaybına göre planlanır. [[K7 s. 1322]] Kombine genel ve epidural anestezide epidural lokal anestezik genellikle önemli kanama riski geride kalınca verilir. [[K7 s. 1322]]']
  ],
  mayo: [
    ['I','Renal ven girişi','Birleşimde veya < 2 cm','Referans noktası renal venin vena kava inferiorla birleştiği yerdir. [[K7 s. 1321]] Trombüs bu girişte bulunuyorsa veya kavaya geçmiş fakat birleşim yerinden uzaklığı 2 cm’nin altında kalmışsa düzey I olarak tanımlanır. [[K7 s. 1321]]'],
    ['II','Hepatik venlerin altı','Birleşimden > 2 cm','Trombüs ucunun birleşim yerinden uzaklığı 2 cm’yi aşmıştır, ancak üst uç hâlâ hepatik venlerin altındadır. [[K7 s. 1321]] Bu düzeyden itibaren büyük trombüsün çıkarılması sırasında masif transfüzyona bağlı sorunlar hesaba katılır. [[K7 s. 1323]]'],
    ['III','Karaciğer içi segment','İntrahepatik kava','Bu düzeyi tanıtan özellik intrahepatik kavanın tutulmasıdır. [[K7 s. 1321]] Kava içindeki görünüm ince bir uzantıdan lümeni doldurarak damarı genişleten tümöre kadar değişebilir, dolayısıyla yalnız trombüsün kalınlığına bakarak düzey belirlenmez. [[K7 s. 1321]]'],
    ['IV','Diyaframın üstü','Sağ atriyuma uzanabilir','Trombüs diyaframın üstüne geçtiğinde sağ atriyumun tutulması şart olmadan düzey IV ölçütü karşılanır. [[K7 s. 1321]] TÖE sağ atriyuma ve hatta triküspit kapak ötesine uzanımı göstererek cerrahi planı yönlendirebilir. [[K7 s. 1323]]']
  ],
  nakil: [
    ['Hazırlık','Alıcıda potasyum ve pıhtılaşma','K < 5,5 mEq/L','Kadavra böbreği için koruma süresi alıcının ameliyattan önce diyalize alınmasına zaman tanır. [[K7 s. 1324]] Canlı akraba verici ile alıcı eş zamanlı ameliyata girerken de alıcının potasyum hedefi ve varsa koagülopatinin düzeltilmesi geçerlidir. [[K7 s. 1324]]'],
    ['Anastomoz öncesi','Geçici iliak klemp','Klemp öncesinde heparin','Alıcının iliak damarları geçici olarak klemplenmeden önce heparin verilir. [[K7 s. 1324]] Damar anastomozundan hemen önce greftin soğuk Ringer laktat ile yıkanması koruma sıvısındaki potasyumun reperfüzyonda dolaşıma geçmesini azaltmaya yardım edebilir. [[K7 s. 1325]]'],
    ['Reperfüzyon','Arter klempi açılır','İdrar akımı ve serum K','Hızla bol idrar gelmesi iyi greft işlevini desteklerken uzamış iskemi başlangıçta oligüriye yol açabilir. [[K7 s. 1325]] Aynı sırada, özellikle küçük alıcıda, EKG’de sivrilen T dalgası potasyum yüksekliğinin ipucu olabilir. [[K7 s. 1325]]']
  ],
  vaka: [
    ['Yüklenme yok','Tanısal sıvı denemesi','Basınç, nabız veya debi yanıtı','Volüm yüklenmesi saptanmadığında 300–500 mL kristalloid veya 250 mL kolloid verildikten sonra basınçtaki artışla birlikte kalp hızının düşmesi hipovolemiyi destekler. [[K7 s. 1327]] Hızlı yanıt alınmazsa aynı bolusu yinelemeden önce başka nedenler değerlendirilir. [[K7 s. 1327]]'],
    ['Konjesyon var','Raller, juguler dolgunluk, S3','Kalp işlevini değerlendir','Bu muayene bulguları TURP sendromuyla uyumlu olabileceği gibi iskeminin veya enfarktüsün yol açtığı kalp yetersizliğinde de görülebilir. [[K7 s. 1326]] Kitap volüm yüklenmesi bulunan hastada inotropa ek olarak intravenöz furosemid verilmesini tarif eder. [[K7 s. 1327]]'],
    ['Sıcak perifer','Hipotansiyona karşın dolgun nabız','Olası sepsis','Sıcak ekstremiteler ve dolgun nabız, karın muayenesinin sakin ve irrigasyon dönüşünün hafif pembe olmasıyla birlikte bu hastada sepsis olasılığını öne çıkardı. [[K7 s. 1329]] Kan kültürleri alındı ve gram-negatif etkenleri ve enterokokları kapsayan antibiyotik tedavisi başlatıldı. [[K7 s. 1329]]']
  ]
};

const KL12B_NAV = [
  ['pozisyon','Pelvik pozisyon'], ['prostat','Prostat'], ['mesane','Mesane'], ['diversiyon','Diversiyon'],
  ['testis','Testis'], ['bobrek','Böbrek'], ['trombus','Kaval trombüs'], ['nakil','Nakil'],
  ['vaka','Derlenme vakası'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
SAYFALAR['dersler/klinik/12b'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 12 · Ders 12b',
  baslik:'Ürolojik malignite cerrahisi (robotik prostatektomi, nefrektomi) ve böbrek nakli',
  lede:'Robotik cerrahide baş aşağı kalınan süreyi neden izleriz? Böbrek tümöründe trombüsün ucu, nakilde ise klempin açılması anestezi planını nasıl değiştirir?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL12B_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl12b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl12b-pozisyon"><h2>Pelvisi açığa çıkaran pozisyon</h2>
<p class="intro">Pelvik lenf nodu diseksiyonu, retropubik prostatektomi ve sistektomide sırtüstü hastaya verilen hiperekstansiyon pelvisin görülmesini kolaylaştırır. [[K7 s. 1311]]</p>
<div class="viz kl12b-sema"><div data-viz="kl12b_pozisyon"></div><p class="viz-cap"></p><p class="viz-foot">Resimdeki masa kırığı iliak krestin altındadır ve gövde pelvis üzerinden hafifçe ekstansiyona gelir. [[K7 s. 1311]]</p></div>
<p>İliak kresti masanın kırıldığı yere getirin ve masayı açarak kosta kenarı ile iliak krest arasındaki mesafeyi artırın. [[K7 s. 1311]] Açıklığı artırırken hastanın beline aşırı yük bindirmekten kaçının. [[K7 s. 1311]] Cerrahi alanı yatay konuma getirmek için masanın baş ucunu da aşağı eğin. [[K7 s. 1311–1312]]</p>
<p>Kurbağa bacağı varyantında gövde aynı konumda kalır, ancak dizler fleksiyona alınır ve kalçalara abdüksiyon ile dış rotasyon verilir. [[K7 s. 1312]]</p>
<h3>Cerrahi yaklaşım neden değişti?</h3>
<p>Radikal rezeksiyon sonrası sağkalımın iyileşmesiyle prostat, mesane, testis ve böbrek kanseri için yapılan girişimlerin sayısı arttı. [[K7 s. 1311]] Daha küçük ve daha az ağrılı kesilerle iyileşmeyi hızlandırma, komplikasyonları azaltma isteği laparoskopik pelvik ve abdominal girişimlerin gelişmesini sağladı. [[K7 s. 1311]]</p>
<p>Bu yaklaşım radikal prostatektomi, sistektomi, pelvik lenf nodu diseksiyonu, nefrektomi ve adrenalektomide kullanılabilir ve bu girişimlerde robot yardımı giderek yaygınlaşmaktadır. [[K7 s. 1311]]</p></section>

<section class="wrap blk ders-sec" id="kl12b-prostat"><h2>Prostatektomi için hangi hazırlık değişir?</h2>
<p class="intro">Açık retropubik girişimde kanama ve transfüzyon hazırlığı öne çıkar, robotik girişimde ise dik Trendelenburg pozisyonunun süresi özellikle önemlidir. [[K7 s. 1313–1314]]</p>
<div class="viz kl12b-sema"><div data-viz="kl12b_prostat">${KL12B_DALLAR.prostat.map(([ad,,,metin]) => `<p><b>${ad}.</b> ${metin}</p>`).join('')}</div><p class="viz-cap"></p><p class="viz-foot">Sagittal kesit şematiktir: açık girişimde pelvik ven pleksusu, robotik girişimde CO₂ ve baş aşağı eğim, orşiektomide skrotal kesi öne çıkar. [[K7 s. 1313–1315]]</p></div>
<h3>Hastayı ve girişimi tanıyın</h3>
<p>Prostat adenokarsinomu erkeklerde deri kanserleri dışında en sık kanserdir ve 55 yaşın üzerindeki erkeklerde kansere bağlı ölüm nedenleri arasında akciğer kanserinden sonra gelir. [[K7 s. 1312]] Yaklaşık her altı erkekten biri yaşamı boyunca bu tanıyı alır. [[K7 s. 1312]]</p>
<p>İzlemden radikal cerrahiye uzanan tedavi kararında tümörün derecesi ve evresi, yaş, serum prostat spesifik antijeni (PSA) ve eşlik eden hastalıklar birlikte değerlendirilir. [[K7 s. 1312]] Transrektal biyopsiye ultrasonografi kılavuzluk eder ve önceki manyetik rezonans (MR) görüntüleri hedef seçimine yardımcı olabilir. [[K7 s. 1312]]</p>
<p>Klinik evreleme biyopsinin Gleason skorunu, bölgesel lenf nodlarına yayılım için MR bulgularını ve kemik sintigrafisini bir araya getirir. [[K7 s. 1312]] Ameliyat listesinde lenf nodu diseksiyonuyla açık ya da robotik radikal prostatektomi, radyoterapi başarısızlığından sonra kurtarma prostatektomisi, kriyoablasyon veya androjen baskılama için bilateral orşiektomi görülebilir. [[K7 s. 1312]]</p>
<h3>Açık retropubik girişim</h3>
<p>Alt orta hat kesisiyle yapılan ameliyat lokalize hastalıkta kür sağlayabilir, bazen radyoterapi sonrasında kurtarma amacı taşır. [[K7 s. 1313]] Prostat, seminal veziküller, ejakülatuvar kanallar ve mesane boynunun bir bölümü tek parça çıkarılır. [[K7 s. 1313]] Küçük, iyi sınırlı lezyonda cinsel işlevi korumak amacıyla sinir koruyucu teknik seçilebilir. [[K7 s. 1313]]</p>
<p>Kalan mesane boynu, yerinde bırakılan idrar kateteri üzerinden doğrudan üretraya dikilir. [[K7 s. 1313]] Üreterleri görünür kılmak için cerrah intravenöz indigo karmin isterse hem hipertansiyon hem de hipotansiyon gelişebileceğini hesaba katın. [[K7 s. 1313]]</p>
<ul><li><b>Kan kaybı.</b> Tipik kayıp 500 mL’nin altındadır, ancak transfüzyon gerekebilir. [[K7 s. 1313]] Prostat büyüklüğü ve ameliyat süresi kadar cerrahın deneyim ve becerisi de kaybı etkiler. [[K7 s. 1313]]</li>
<li><b>İzlem.</b> Çoğu merkez arter basıncını doğrudan ölçer, bazıları santral venöz basıncı da izler. [[K7 s. 1313]] Bazı merkezler kalp debisini LiDCOrapid veya FloTrac/Vigileo ile izlemeyi tercih eder. [[K7 s. 1313]] <a href="#/dersler/fizik/06b">Arter basıncının ölçümüne dönün.</a></li>
<li><b>Anestezi.</b> Genel ve rejyonal anestezide kan kaybı, cerrahi morbidite ve mortalite benzerdir. [[K7 s. 1313]] Nöroaksiyal blok T6’ya ulaşmalıdır ve hiperekstansiyon azaltılmadığında hastalar bu pozisyonu derin sedasyon olmadan genellikle tolere edemez. [[K7 s. 1313]]</li>
<li><b>Sıvı ve ısı.</b> Uzun Trendelenburg ile yüksek hacimde intravenöz sıvı bir araya geldiğinde nadiren üst hava yolu ödemi gelişebilir. [[K7 s. 1313]] Sıcak hava üflemeli örtü ve intravenöz sıvı ısıtıcısı hipotermi riskini azaltır. [[K7 s. 1313]]</li></ul>
<h3>Diseksiyon bittikten sonra</h3>
<ul><li>Pelvik venler çevresindeki geniş diseksiyon ameliyatta venöz hava embolisi, sonrasında ise tromboemboli riskini artırır. [[K7 s. 1313]] Derin ven trombozu (DVT) pulmoner emboliyle sonuçlanabilir. [[K7 s. 1313]]</li>
<li>Kanama, obturator sinir, üreter veya rektum yaralanması, idrar inkontinansı ve erektil işlev kaybı olası komplikasyonlardır. [[K7 s. 1313]]</li>
<li>Hızlandırılmış iyileşme yaklaşımı standart bakım olmalıdır. [[K7 s. 1313]] Epidural anestezi açık girişimden sonra DVT’yi azaltabilir, ancak ameliyat sonrası rutin farmakolojik tromboprofilaksi bu yararı sınırlayabilir ve hızlandırılmış iyileşme programlarında epidural daha az uygulanır. [[K7 s. 1313–1314]]</li>
<li>Analjeziye ketorolak ve parasetamol eklenmesiyle daha iyi ağrı kontrolü, daha düşük opioid gereksinimi ve bağırsak işlevlerinin daha erken dönmesi bildirilmiştir. [[K7 s. 1314]]</li></ul>
<h3>Robotik laparoskopik girişim</h3>
<div class="viz kl12b-sema"><div data-viz="kl12b_trend"></div><p class="viz-cap"></p><p class="viz-foot">Düz masa baş ucuna doğru bütünüyle eğilir ve pelvik cerrahide kullanılan dik Trendelenburg’da eğim sıklıkla 30°’yi aşar. [[K7 s. 1314]]</p></div>
<p>Radikal prostatektomilerin çoğu laparoskopiktir ve ABD’de laparoskopik girişimlerin hemen hepsinde robot kullanılır. [[K7 s. 1314]] Pelvik nod diseksiyonu için sıklıkla 30°’yi aşan Trendelenburg gerekir. [[K7 s. 1314]] Pozisyon, süre, karın distansiyonu ve dakika ventilasyonunu artırma gereği nedeniyle endotrakeal genel anestezi uygulanır. [[K7 s. 1314]] Bağırsak distansiyonunu önlemek için nitröz oksitten kaçınılır. [[K7 s. 1314]]</p>
<ul><li><b>Açık girişimle karşılaştırma.</b> Robotik ameliyat daha uzun sürer, ancak kan kaybı, transfüzyon, ağrı skorları, opioid ihtiyacı ve ameliyat sonrası bulantı-kusma daha az, hastanede kalış daha kısadır. [[K7 s. 1314]]</li>
<li><b>Baş ve boyun.</b> Dik Trendelenburg baş-boyun dokularında ödem ve göz içi basıncında artış oluşturabilir. [[K7 s. 1314]] Üst hava yolu ödemiyle ekstübasyon sonrası solunum sıkıntısı, iskemik optik nöropati veya retina dekolmanıyla görme kaybı ve brakiyal pleksus hasarı bildirilmiştir. [[K7 s. 1314]]</li>
<li><b>Süre.</b> Bu eğimde geçen süreyi cerraha düzenli olarak bildirin. [[K7 s. 1314]] Bazı merkezler dik Trendelenburg’un rutin kullanımını tümüyle bırakmıştır. [[K7 s. 1314]]</li>
<li><b>Damar yolu ve analjezi.</b> Çoğu klinisyen tek geniş lümenli venöz yol kullanır, hastayı ve sıvıları ısıtır. [[K7 s. 1314]] Ketorolak, parasetamol veya ikisi birlikte verilebilir ve gerekirse opioid eklenir. [[K7 s. 1314]] Ağrı skorlarının düşük olması ve hastanın 24 saat sonra taburcu olabilmesi nedeniyle ameliyat sonrası epidural analjezi gerekmez. [[K7 s. 1314]]</li></ul>
<p><b>Bilateral orşiektomi.</b> Metastatik prostat kanserinde androjen baskılama amacıyla skrotal orta hattan tek kesiyle yapılır ve 20–45 dakika sürer. [[K7 s. 1315]] Lokal veya rejyonal anestezi mümkündür, ancak hastaların çoğu ve birçok klinisyen laringeal maskeyle genel anesteziyi ya da spinal anesteziyi tercih eder. [[K7 s. 1315]]</p></section>

<section class="wrap blk ders-sec" id="kl12b-mesane"><h2>Mesane tümöründe rezeksiyonun kapsamı</h2>
<p class="intro">Yan duvardaki yüzeyel tümörde obturator sinirin uyarılması, radikal sistektomide ise uzun cerrahi ve kan kaybı anestezi hazırlığını belirler. [[K7 s. 1315–1316]]</p>
<div class="viz kl12b-sema"><div data-viz="kl12b_mesane">${KL12B_DALLAR.mesane.map(([ad,,,metin]) => `<p><b>${ad}.</b> ${metin}</p>`).join('')}</div><p class="viz-cap"></p><p class="viz-foot">Koronal kesit şematiktir ve kas yanıtı izi niteldir; obturator sinir yan duvardaki tümöre komşu olabilir. [[K7 s. 1315]]</p></div>
<p>Mesane kanserinde ortalama yaş 65, erkek/kadın oranı 3/1’dir. [[K7 s. 1315]] Transizyonel hücreli mesane karsinomu erkek genitoüriner sistem kanserleri arasında prostat adenokarsinomundan sonra ikinci sıradadır. [[K7 s. 1315]] Sigara öyküsüyle ilişkili koroner arter hastalığı ve kronik obstrüktif akciğer hastalığı (KOAH) sıktır, yaş veya idrar yolu tıkanıklığı böbrek hastalığına katkıda bulunabilir. [[K7 s. 1315]]</p>
<p>Evrelemede sistoskopi ve görüntüleme kullanılır. [[K7 s. 1315]] Yüzeyel tümörde intravezikal kemoterapi, düşük dereceli ve invaziv olmayan tümörde sistoskopiyle transüretral mesane tümörü rezeksiyonu (TURBT) uygulanır. [[K7 s. 1315]] Bazı hastalarda radikal sistektomiden önce tümörü küçültmek için radyoterapi verilir ve mesane çıkarılır çıkarılmaz genellikle üriner diversiyon yapılır. [[K7 s. 1315]]</p>
<h3>Rezektoskopla yan duvara yaklaşıldığında</h3>
<p>Obturator sinir mesane yan duvarına yakın seyrettiğinden spinal anestezide veya kas gevşetici kullanılmayan genel anestezide koter bacakta ani adduksiyona yol açabilir. [[K7 s. 1315]] Bu nedenle TURBT’de transüretral prostat rezeksiyonuna (TURP) göre genel anestezi ve nöromüsküler blok daha sık tercih edilir. [[K7 s. 1315]] TURBT’de önemli miktarda irrigasyon sıvısı emilmesi nadirdir. [[K7 s. 1316]] <a href="#/dersler/klinik/12a">TURP ve irrigasyon sıvısını gözden geçirin.</a></p>
<h3>Radikal sistektomi</h3>
<p>Erkekte mesane, prostat ve seminal veziküller dahil ön pelvik organlar çıkarılır. [[K7 s. 1316]] Kadında mesaneyle birlikte uterus, serviks, overler ve ön vajinal kubbenin bir kısmı çıkarılabilir. [[K7 s. 1316]] Her iki durumda da pelvik nod diseksiyonu ve üriner diversiyon yapılır. [[K7 s. 1316]]</p>
<p>Büyük ürolojik girişimler içinde özellikle ileri yaşta en yüksek perioperatif morbidite ve mortalite riski radikal sistektomiye aittir. [[K7 s. 1316]] Neoadjuvan kemoterapi ve hızlandırılmış iyileşme programları geliştikçe bu riskler azalmış, bir ve beş yıllık sağkalım yükselmiştir. [[K7 s. 1316]] Robot yardımı açık girişime göre daha az perioperatif komplikasyon, kan kaybı ve transfüzyonla, ayrıca daha kısa yatışla ilişkilidir. [[K7 s. 1316]]</p>
<ul><li><b>Başlangıç.</b> Ameliyat tipik olarak 4–6 saat sürer ve sıklıkla transfüzyon gerekir. [[K7 s. 1316]] Kas gevşemesiyle birlikte endotrakeal genel anestezi uygun cerrahi koşulları sağlar, çoğu klinisyen arter kateteri ve iki geniş lümenli venöz yol yerleştirir. [[K7 s. 1316]]</li>
<li><b>Arter basıncı.</b> Açık sistektomide kontrollü hipotansiyon kan kaybını ve transfüzyonu azaltabilir, bazı cerrahlar görüşün de iyileştiğini düşünür. [[K7 s. 1316]] Ortalama arter basıncını 55–65 mmHg’nin altında sürdürmek akut böbrek hasarı ve inme riskinde artışla ilişkili olabilir. [[K7 s. 1316]]</li>
<li><b>İdame.</b> Noninvaziv kalp debisi izlemiyle sıvı verilmesini ayarlamak transfüzyon ihtiyacını, ameliyat sonrası komplikasyonları ve yatışı azaltabilir. [[K7 s. 1316]] İdrarın toplama sistemine ulaşması ameliyatın erken evresinde kesildiği için ölçülen çıkışı cerrahinin evresine göre yorumlayın. [[K7 s. 1316]]</li>
<li><b>Analjezi ve ısı.</b> Sürekli epidural anestezi kontrollü hipotansiyonu kolaylaştırabilir, genel anestezik gereksinimini azaltabilir ve sonrasında analjezi sağlayabilir. [[K7 s. 1316]] Ameliyat sonrası sürekli epidural infüzyon veya transversus abdominis plan (TAP) bloğu sık kullanılır. [[K7 s. 1316]] Uzayan girişimde sıcak hava üflemeli örtü ve intravenöz sıvı ısıtmasıyla ısı kaybını sınırlayın. [[K7 s. 1316]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl12b-diversiyon"><h2>Üriner diversiyonda hangi bağırsak segmenti kullanıldı?</h2>
<p class="intro">Üreterlerin bağırsağa ağızlaştırılmasından sonra idrar akımının yavaşlaması mukoza ile temas süresini uzatır ve kullanılan segmente özgü metabolik bozukluklara yol açabilir. [[K7 s. 1317]]</p>
<div class="viz kl12b-sema"><div data-viz="kl12b_diversiyon">${KL12B_DALLAR.diversiyon.map(([ad,,,metin]) => `<p><b>${ad}.</b> ${metin}</p>`).join('')}</div><p class="viz-cap"></p><p class="viz-foot">Ok uzunlukları niteldir: kitap elektrolit değişikliklerinin yönünü ve yavaş akımla uzayan teması verir. [[K7 s. 1317]]</p></div>
<p>Üreterosigmoidostomide bağırsak segmenti yerinde kalır. [[K7 s. 1317]] Diğer bir seçenekte segment mezenterik kanlanması korunarak ayrılır ve derideki stomaya veya üretraya bağlanır. [[K7 s. 1317]] Ayrılmış bağırsak idrarı taşıyan bir konduit olarak kullanılabilir ya da idrar tutabilen bir rezervuar, yani yeni mesane oluşturacak şekilde biçimlendirilebilir. [[K7 s. 1317]]</p>
<ul><li><b>Jejunum.</b> Jejunal konduitte hiponatremi, hipokloremi, hiperkalemi ve metabolik asidoz gelişebilir. [[K7 s. 1317]]</li>
<li><b>İleum veya kolon.</b> Bu segmentlerle oluşturulan konduitlerde hiperkloremik metabolik asidoz görülebilir. [[K7 s. 1317]]</li>
<li><b>Akımı koruma.</b> Hedef yeterli hidrasyon ve üreterler açıldıktan sonra bol idrar akımıdır. [[K7 s. 1317]] Geçici üreter stentleri ve yüksek idrar akımının sürdürülmesi erken dönemde metabolik sorunları hafifletmeye yardım eder. [[K7 s. 1317]]</li></ul>
<p>Nöroaksiyal sempatik blokla parasempatik etkinlik baskın kalabilir ve kasılmış, hiperaktif bağırsaktan kontinan ileal rezervuar oluşturmak güçleşir. [[K7 s. 1317]] Papaverin (100–150 mg, 2–3 saatte yavaş intravenöz infüzyon), glikopirolat (1 mg) veya glukagon (1 mg) bu güçlüğü hafifletebilir. [[K7 s. 1317]]</p></section>

<section class="wrap blk ders-sec" id="kl12b-testis"><h2>Testis tümöründe histolojiden diseksiyona</h2>
<p class="intro">İlk girişim tüm testis tümörlerinde radikal inguinal orşiektomidir, sonraki tedaviyi seminomatöz ya da nonseminomatöz histoloji belirler. [[K7 s. 1317]]</p>
<div class="viz kl12b-sema"><div data-viz="kl12b_testis">${KL12B_DALLAR.testis.map(([ad,,,metin]) => `<p><b>${ad}.</b> ${metin}</p>`).join('')}</div><p class="viz-cap"></p><p class="viz-foot">Karar yolu kitabın metnindeki sıralamadan çizilmiştir; orşiektomi her yolun ortak başlangıcıdır. [[K7 s. 1317–1318]]</p></div>
<ul><li><b>Nonseminomatöz germ hücreli tümör.</b> Retroperitoneal lenf nodu diseksiyonunun (RPLND) hem evrelemede hem tedavide önemli yeri vardır. [[K7 s. 1317]] Düşük evrede diseksiyon veya seçilmiş hastada izlem, yüksek evrede çoğunlukla kemoterapiden sonra diseksiyon uygulanır. [[K7 s. 1317]]</li>
<li><b>Seminom.</b> Radyasyona çok duyarlı olduğundan temel yaklaşım retroperitoneal radyoterapidir. [[K7 s. 1317]] Işın tedavisi sonrası nükste kemoterapi kullanılır. [[K7 s. 1318]] Hacimli seminomda veya genellikle nonseminomla ilişkili alfa-fetoprotein yüksekliğinde ilk tercih kemoterapidir. [[K7 s. 1318]] Kemoterapi sonrası rezidüel tümörde genellikle RPLND yapılır. [[K7 s. 1318]]</li></ul>
<p>Sık kullanılan ajanlar sisplatin, vinkristin, vinblastin, siklofosfamid, daktinomisin, bleomisin ve etoposiddir. [[K7 s. 1318]] Diseksiyona gelen hastalar çoğunlukla 15–35 yaşındadır, ancak önceki radyoterapi ve kemoterapinin kalıcı etkileri morbidite riskini artırır. [[K7 s. 1318]]</p>
<h3>Önceki tedaviyi anestezi planına çevirin</h3>
<ul><li>Kemik iliği baskılanmasının yanında sisplatinden sonra böbrek işlev kaybını, vinkristinden sonra nöropatiyi, bleomisinden sonra pulmoner fibrozu araştırın. [[K7 s. 1318]]</li>
<li>Bleomisin kullanmış hastada oksijen toksisitesine ve sıvı yüklenmesine duyarlılık artabilir. [[K7 s. 1318]] Oksijen satürasyonunu %90’ın üzerinde tutan en düşük inspiratuvar oksijen konsantrasyonunu seçin. [[K7 s. 1318]] Ekspirasyon sonu pozitif basınç (PEEP) 5–10 cmH₂O düzeyinde oksijenasyonu iyileştirmeye yardımcı olabilir. [[K7 s. 1319]] <a href="#/dersler/fizyoloji/24">Oksijen toksisitesinin fizyolojisine dönün.</a></li>
<li>Açık diseksiyonda geniş kesi ve cerrahi alan nedeniyle buharlaşma ve yeniden dağılımla sıvı kaybı belirgin olabilir. [[K7 s. 1319]] Buna karşılık aşırı intravenöz sıvı özellikle bleomisin sonrası pulmoner yetersizliği veya akut solunum sıkıntısı sendromunu kolaylaştırabilir. [[K7 s. 1318]]</li></ul>
<h3>Diseksiyon sınırları ve ameliyat sonrası bulgular</h3>
<p>İnguinal orşiektomi genel veya rejyonal anesteziyle yapılabilir ve spermatik kordun çekilmesi refleks bradikardiye yol açabilir. [[K7 s. 1318]] RPLND’de çoğunlukla orta hat kesisiyle girilir ve iki üreter arasında, renal damarlardan iliak bifurkasyona kadar uzanan lenfatik doku çıkarılır. [[K7 s. 1318]] Vena kava inferiorun ekartasyonu sırasında geçici arteriyel hipotansiyon sık görülür. [[K7 s. 1319]]</p>
<p>Standart diseksiyon sempatik lifleri keserek normal ejakülasyonu ortadan kaldırır ve infertiliteye neden olur. [[K7 s. 1318]] Fertiliteyi korumaya yardımcı olabilecek modifiye teknikte inferior mezenterik arterin altında yalnızca testis tümörüyle aynı taraftaki lenfatik doku çıkarılır. [[K7 s. 1318]] Tek taraflı sempatektomi nedeniyle o taraftaki bacak genellikle diğerinden sıcaktır. [[K7 s. 1319]]</p>
<p>Açık diseksiyonun kesi ağrısı şiddetlidir ve sürekli epidural analjezi, intratekal morfin veya hidromorfon ya da TAP bloğu düşünülebilir. [[K7 s. 1319]] Derlenme ünitesinde ayrıca şiddetli mesane spazmı ağrısı sık bildirilir. [[K7 s. 1319]]</p>
<p>Sol diseksiyonda interkostal arterlerin bağlanması nadiren paraplejiye yol açtığından epidural analjeziye başlamadan önce motor işlevin normal olduğunu kaydetmek yerinde olabilir. [[K7 s. 1319]] Omuriliğin alt yarısına giden arteriyel kanın çoğunu sağlayan büyük radiküler arter (Adamkiewicz arteri) interkostal arterlerden beslenir ve çoğu kişide soldan çıkar. [[K7 s. 1319]]</p></section>

<section class="wrap blk ders-sec" id="kl12b-bobrek"><h2>Böbrek tümöründe ablasyon ve nefrektomi</h2>
<p class="intro">Girişim seçimini tümörün büyüklüğü ve yayılımıyla birlikte okuyun, çünkü küçük bir kitlenin perkütan ablasyonu ile büyük, damardan zengin bir tümörün çıkarılması farklı hazırlık gerektirir. [[K7 s. 1319–1322]]</p>
<div class="viz kl12b-sema"><div data-viz="kl12b_bobrek">${KL12B_DALLAR.bobrek.map(([ad,,,metin]) => `<p><b>${ad}.</b> ${metin}</p>`).join('')}</div><p class="viz-cap"></p><p class="viz-foot">Önden bakış şematiktir; radikal nefrektomide böbrek, adrenal bez ve perinefrik yağ Gerota fasyasıyla tek parça çıkarılır. [[K7 s. 1322]]</p></div>
<p>Renal hücreli karsinom erişkin kanserlerinin yaklaşık %3’ünü, böbrek kanserlerinin %95’ini oluşturur. [[K7 s. 1319]] En sık beşinci ile altıncı dekatlar arasında görülür ve erkek/kadın oranı 2/1’dir. [[K7 s. 1319]] Sıklıkla bel ağrısı için çekilen MR gibi başka bir incelemede tesadüfen saptanır. [[K7 s. 1319]]</p>
<p>Hematüri, yan ağrısı ve ele gelen kitleden oluşan klasik üçlü yalnızca %10’unda görülür, belirtiler çoğu kez ancak kitle belirgin büyüdüğünde ortaya çıkar. [[K7 s. 1319]] Eritrositoz, hiperkalsemi, hipertansiyon ve karaciğer metastazı olmadan gelişen hepatik işlev bozukluğu paraneoplastik bulgular arasındadır. [[K7 s. 1319]] Eritrositoz dikkat çekse de hastaların çoğu anemiktir. [[K7 s. 1321]]</p>
<h3>Ameliyat öncesi dört soru</h3>
<ul><li><b>Hastalık nerede?</b> Evrelemede bilgisayarlı tomografi (BT) veya MR ve arteriyografi kullanılır. [[K7 s. 1320]] Hastaların yaklaşık %5–10’unda tümör renal vene ve vena kava inferiora trombüs şeklinde uzanır, bazılarında sağ atriyuma yaklaşır ya da girer. [[K7 s. 1319–1320]]</li>
<li><b>Böbrek işlevi nasıl?</b> Etkilenen böbrekteki tümörün boyutu ile hipertansiyon, diyabet ve koroner arter hastalığı gibi eşlik eden durumlar mevcut işlev kaybını etkiler. [[K7 s. 1321]]</li>
<li><b>Hangi hastalıklar eşlik ediyor?</b> Sigara renal hücreli karsinom için bilinen bir risk etkenidir ve bu grupta koroner arter hastalığı ile KOAH sıktır. [[K7 s. 1321]]</li>
<li><b>Rezeksiyonun kapsamı ne?</b> Böbreğe sınırlı tümörde açık veya laparoskopik parsiyel ya da total nefrektomi, perkütan kriyoablasyon veya radyofrekans ablasyonu yapılabilir. [[K7 s. 1319]] Palyasyon için daha geniş tümör küçültme cerrahisi gerekebilir, ameliyat öncesi arter embolizasyonu kitleyi ve cerrahi kan kaybını azaltabilir. [[K7 s. 1319–1320]]</li></ul>
<h3>Perkütan ablasyon</h3>
<p>Girişimsel radyolog küçük, metastazsız tümöre ultrasonografi veya BT eşliğinde kriyoprob ya da radyofrekans probuyla ulaşabilir. [[K7 s. 1321]] Hasta günübirlik izlenebilir veya 23 saat yatırılabilir. [[K7 s. 1321]] Rutin ASA monitörleri kullanılır, hareket riskini en aza indirmek için çoğunlukla kas gevşemesiyle endotrakeal genel anestezi uygulanır. [[K7 s. 1321–1322]]</p>
<p>Hasta genellikle lateral dekübit veya yüzüstü yatar, işlemin yaklaşık 2–3 saati aşması bekleniyorsa idrar kateteri takılır. [[K7 s. 1322]] Radyofrekans ablasyonunda kalp pili veya implante kardiyoverter-defibrilatör için önlem alınmalıdır. [[K7 s. 1322]] İşlem sonrasında kısa sürmesine rağmen intravenöz analjezi gerektirecek kadar şiddetli ağrı olabilir. [[K7 s. 1322]]</p>
<h3>Radikal nefrektomi</h3>
<p>Anterior subkostal, flank veya nadiren orta hat kesisi kullanılabilir, küçük kitlelerde parsiyel ya da total nefrektomi sıklıkla el yardımlı laparoskopiyle yapılır. [[K7 s. 1322]] Büyük kitlede, özellikle tümör trombüsü varsa, birçok merkez torakoabdominal yaklaşımı seçer. [[K7 s. 1322]] Böbrek, adrenal bez ve perinefrik yağ çevrelerindeki Gerota fasyasıyla tek parça çıkarılır. [[K7 s. 1322]]</p>
<ul><li><b>Kanama hazırlığı.</b> Bu tümörler çok damarlı ve çoğu kez büyüktür, bu nedenle ciddi kan kaybına hazırlık için genellikle iki geniş lümenli venöz yol ve periferik arter kateteri kullanılır. [[K7 s. 1322]]</li>
<li><b>Dolaşımı izleme.</b> Transözofageal ekokardiyografi (TÖE), özofageal Doppler veya periferik nabız dalgası analizi (LiDCO, Vigileo) kullanılabilir. [[K7 s. 1322]] Kitabın yazarları vena kava trombüsü bulunan tüm hastalarında TÖE kullanır. [[K7 s. 1322]]</li>
<li><b>Kalan böbrek.</b> Kavanın ekartasyonu geçici arteriyel hipotansiyona yol açabilir. [[K7 s. 1322]] Kanamayı azaltmak için kontrollü hipotansiyon uygulanacaksa karşı böbrekte akut hasar riski nedeniyle kısa tutulmalıdır. [[K7 s. 1322]] Sağlam böbrekte refleks vazokonstriksiyon da akut hasara neden olabilir. [[K7 s. 1322]]</li>
<li><b>Analjezi ve ısı.</b> Endotrakeal genel anestezi sıklıkla epidural teknikle birleştirilir, ancak epidural lokal anestezik genellikle ciddi kanama riski geçince verilir. [[K7 s. 1322]] Çekirdek sıcaklığını izleyin, sıcak hava üflemeli örtü kullanın ve intravenöz sıvıları ısıtın. [[K7 s. 1322]] Açık kesiler çok ağrılıdır ve epidural analjezi ağrıyı azaltıp toparlanmayı hızlandırabilir. [[K7 s. 1322–1323]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl12b-trombus"><h2>Kaval trombüsün üst ucu nerede?</h2>
<p class="intro">Tümör trombüsünün üst sınırını bilmek hem damar yolu seçimini hem de kardiyopulmoner baypas hazırlığını etkiler. [[K7 s. 1323]]</p>
<div class="viz kl12b-sema"><div data-viz="kl12b_mayo">${KL12B_DALLAR.mayo.map(([ad,,,metin]) => `<p><b>${ad}.</b> ${metin}</p>`).join('')}</div><p class="viz-cap"></p><p class="viz-foot">Önden bakış; kesik çizgiler Mayo sınıflamasının referanslarıdır: renal ven girişi, girişin 2 cm üstü, hepatik venler ve diyafram. [[K7 s. 1321]]</p></div>
<h3>Mayo sınıflaması</h3>
<ol><li><b>Düzey I.</b> Trombüs renal venin kavaya girişindedir veya vena kava inferior içinde birleşim yerinden 2 cm’den daha az uzanmıştır. [[K7 s. 1321]]</li>
<li><b>Düzey II.</b> Birleşimin 2 cm’den fazla üzerine çıkar ancak hepatik venlerin altında kalır. [[K7 s. 1321]]</li>
<li><b>Düzey III.</b> İntrahepatik kava tutulur, kavaya uzanan ince bir kuyruktan lümeni doldurup genişleten kitleye kadar değişen görünümler olabilir. [[K7 s. 1321]]</li>
<li><b>Düzey IV.</b> Trombüs diyaframı aşar veya sağ atriyuma girer. [[K7 s. 1321]]</li></ol>
<p>Primer tümörün çıkarılması yaşam süresini uzatabilir, yaşam kalitesini iyileştirebilir ve bazı hastalarda metastazlar gerileyebilir. [[K7 s. 1323]] Buna karşılık trombüslü nefrektomi ciddi fizyolojik değişikliklere ve büyük kan kaybına yol açabilir, torakoabdominal yaklaşım gerekirse baypas kullanımına olanak verir. [[K7 s. 1323]]</p>
<ul><li><b>Ameliyattan önce.</b> Ventilasyon-perfüzyon sintigrafisi önceden gerçekleşmiş pulmoner tümör embolizasyonunu gösterebilir. [[K7 s. 1323]] Özellikle düzey II, III veya IV gibi büyük trombüslerde masif transfüzyona bağlı sorunlara hazırlanın. [[K7 s. 1323]]</li>
<li><b>Başlangıçta TÖE.</b> Trombüsün diyaframa ulaşıp ulaşmadığını, diyaframı aşıp sağ atriyuma ya da triküspit kapağın ötesine geçip geçmediğini değerlendirin. [[K7 s. 1323]]</li>
<li><b>Kateter yerleştirirken.</b> Yüksek santral venöz basınç önemli kaval tıkanmanın derecesini yansıtabilir. [[K7 s. 1323]] Sağ atriyuma uzanan tümörün yerinden ayrılıp embolize olmaması için santral ven kateterizasyonunu dikkatle yapın. [[K7 s. 1323]] Pulmoner arter kateteri trombüsü oynatabilir ve bu durumda TÖE ile elde edilemeyen yararlı ek bilgi sağlamaz. [[K7 s. 1323]]</li>
<li><b>Ani kötüleşmede.</b> Kavanın tamamen tıkanması genişlemiş venöz kollateraller nedeniyle kan kaybını belirgin artırır. [[K7 s. 1323]] Yeni supraventriküler aritmi, arteriyel desatürasyon ve derin sistemik hipotansiyon, yaşamı tehdit eden pulmoner tümör embolizasyonunun ilk işaretleri olabilir ve bu anda TÖE kritik önem taşır. [[K7 s. 1323]]</li>
<li><b>Baypas ve son kontrol.</b> Trombüs atriyumdan kavaya geri çekilemiyorsa kardiyopulmoner baypas kullanılabilir ve yaygın trombüste ekip çoğunlukla hemen devreye girecek şekilde hazır tutulur. [[K7 s. 1323]] Heparinizasyon ve hipotermi cerrahi kan kaybını büyük ölçüde artırır. [[K7 s. 1323]] Rezeksiyondan sonra TÖE ile kava, sağ atriyum ve sağ ventrikülde tümör kalmadığını kontrol edin. [[K7 s. 1323]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl12b-nakil"><h2>Böbrek naklinde klemp açılmadan önce ve sonra</h2>
<p class="intro">Alıcıyı ameliyata hazırlarken serum potasyumunu, greftin dolaşımı açıldığında ise hem potasyumu hem de yeni başlayan idrar akımını değerlendirin. [[K7 s. 1324–1325]]</p>
<div class="viz kl12b-sema"><div data-viz="kl12b_nakil_res"><p><b>Greft yerleşimi.</b> Donör böbrek iliak fossaya retroperitoneal yerleştirilir; renal damarlar iliak damarlara, üreter mesaneye anastomoze edilir. [[K7 s. 1324–1325]]</p></div><p class="viz-cap"></p><p class="viz-foot">Yakın planda greftin iliak damarlarla bağlantılarını ve mesaneye uzanan üreteri izleyin. [[K7 s. 1324]]</p></div>
<div class="viz kl12b-sema"><div data-viz="kl12b_nakil">${KL12B_DALLAR.nakil.map(([ad,,,metin]) => `<p><b>${ad}.</b> ${metin}</p>`).join('')}</div><p class="viz-cap"></p><p class="viz-foot">Greft iliak fossaya retroperitoneal yerleşir; K⁺ oku ve EKG izi niteldir. [[K7 s. 1324–1325]]</p></div>
<p>İmmünosüpresyondaki gelişmeler nakil başarısını artırarak son dönem böbrek hastalarının yaşam kalitesini yükseltmiştir. [[K7 s. 1324]] Kadavra greftlerinde üç yıllık greft sağkalımı %80–90’a ulaşarak akraba canlı verici greftlerininkine neredeyse eşitlenmiştir. [[K7 s. 1324]]</p>
<h3>Alıcı hazırlanırken</h3>
<ul><li><b>Zamanlama.</b> Kadavra böbreğini koruma teknikleri alıcıya nakilden önce diyaliz yapılabilmesi için 24–48 saat sağlar. [[K7 s. 1324]] Akraba canlı vericide nakil elektiftir ve alıcıyla vericinin ameliyatları eş zamanlı yürütülür. [[K7 s. 1324]]</li>
<li><b>Ameliyat öncesi hedefler.</b> Alıcının serum potasyumu 5,5 mEq/L’nin altında olmalı ve mevcut koagülopati düzeltilmelidir. [[K7 s. 1324]] Rutin monitörizasyona ek olarak ameliyat öncesinde idrar kateteri yerleştirilir. [[K7 s. 1325]]</li>
<li><b>Anestezik seçim.</b> Çoğu nakil genel anesteziyle yapılır, spinal ve epidural teknikler de kullanılmıştır. [[K7 s. 1324]] Kullanılan genel anesteziklerin greft işlevine belirgin zararı gösterilmemiştir. [[K7 s. 1324–1325]] Eliminasyonu böbreğe bağımlı olmayan sisatrakuryum tercih edilebilir, diğer kas gevşeticiler de nöromüsküler blok dikkatle izlenerek güvenle kullanılabilir. [[K7 s. 1325]]</li></ul>
<p>Greft retroperitoneal olarak iliak fossaya yerleştirilir ve renal damarlar iliak damarlara, üreter mesaneye anastomoze edilir. [[K7 s. 1324]] İliak damarların geçici klemplenmesinden önce heparin verilir. [[K7 s. 1324]] Alıcıya intravenöz mannitol verilmesi reperfüzyondan sonra ozmotik diürezi başlatmaya yardım eder. [[K7 s. 1324]]</p>
<h3>Ameliyat günü immünosüpresyon</h3>
<p>İmmünosüpresif kombinasyon ameliyat günü başlatılır ve perioperatif verilecek ilaçların zamanlaması ile dozları cerrahi ekiple önceden kararlaştırılır. [[K7 s. 1324]] Kitabın sıraladığı seçenekler aşağıdadır. [[K7 s. 1324]]</p>
<ul><li>Kortikosteroidler, siklosporin veya takrolimus ve azatioprin veya mikofenolat mofetil kombinasyona girebilir. [[K7 s. 1324]]</li>
<li>Antitimosit globulin, belirli T lenfosit alt gruplarına yönelik monoklonal antikor (OKT3) ve interlökin-2 reseptör antikorları (daklizumab veya basiliksimab) diğer seçeneklerdir. [[K7 s. 1324]]</li></ul>
<p>İşlevini yitirmiş bir greftte kontrol edilemeyen hipertansiyon veya kronik enfeksiyon nedeniyle alıcıya greft nefrektomisi yapılabilir. [[K7 s. 1324]]</p>
<h3>Reperfüzyon nasıl okunur?</h3>
<ul><li><b>Bol idrar.</b> Arter anastomozunu izleyen bol idrar akımı genellikle iyi greft işlevini gösterir. [[K7 s. 1325]]</li>
<li><b>Başlangıçta az idrar.</b> Greft iskemi süresi uzamışsa diüretik evreden önce oligüri görülebilir ve intravenöz sıvı tedavisi buna göre ayarlanmalıdır. [[K7 s. 1325]] Furosemid veya ek mannitol gerekebilir. [[K7 s. 1325]]</li>
<li><b>Klemp açıldığında.</b> Özellikle çocuklarda ve vücut boyutu küçük diğer alıcılarda hiperkalemi bildirilmiştir, olası kaynak koruma solüsyonundan dolaşıma geçen potasyumdur. [[K7 s. 1325]] Damar anastomozunun hemen öncesinde grefti buz gibi soğuk Ringer laktatla yıkayarak koruma sıvısını uzaklaştırmak yardımcı olabilir. [[K7 s. 1325]]</li>
<li><b>İzlem.</b> Anastomoz tamamlandığında serum elektrolitlerini, özellikle potasyumu yakından izleyin ve EKG’de sivrileşen T dalgasında hiperkalemiyi düşünün. [[K7 s. 1325]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl12b-vaka"><h2>Derlenme odasında hipotansiyon</h2>
<p class="intro">TURP sonrasında hipotansiyon ve titreme aynı anda başlayabilir ve ilk bulgularla kesin tanı koymak mümkün olmayabilir. [[K7 s. 1325–1326]]</p>
<div class="viz kl12b-sema"><div data-viz="kl12b_vaka">${KL12B_DALLAR.vaka.map(([ad,,,metin]) => `<p><b>${ad}.</b> ${metin}</p>`).join('')}</div><p class="viz-cap"></p><p class="viz-foot">İlk basınç 80/35 mm Hg, kalp hızı 140/dk idi. [[K7 s. 1325]] Olgunun son görünümünde iki ölçüm karşılaştırılır. [[K7 s. 1325–1329]] Tetkik ve destek eş zamanlı yürür. [[K7 s. 1326–1327]]</p></div>
<div class="card"><h3>Kitabın vakası</h3><p>İnferior miyokart enfarktüsü öykülü 79 yaşındaki erkek, genel anestezi altında sorunsuz geçtiği bildirilen 90 dakikalık TURP sonrası ekstübe, henüz yanıtsız, vital bulguları stabil olarak derlenmeye gelir. [[K7 s. 1325]] Yirmi dakika sonra uyanık ama huzursuzdur, şiddetle titrer ve arter basıncı 80/35 mmHg’ye iner. [[K7 s. 1325]] Solunum 40/dk, sinüs ritminde kalp hızı 140/dk ve oksijen satürasyonu %92’dir. [[K7 s. 1325]]</p></div>
<h3>İlk ayrım hastanın başında yapılır</h3>
<p>Kanama, TURP sendromu, mesane perforasyonu, miyokart enfarktüsü veya iskemi, septisemi ve dissemine intravasküler koagülasyonu (DİK) birlikte düşünün. [[K7 s. 1326]] Uygun girişime yanıt yoksa daha seyrek nedenleri de araştırın. [[K7 s. 1326]] Koroner hastada hipotansiyon perfüzyonu azaltırken titreme miyokardın oksijen gereksinimini artırır, bu nedenle tedavi tanının kesinleşmesini beklememelidir. [[K7 s. 1326]]</p>
<ul><li><b>İrrigasyon dönüşü.</b> Az kan bile idrarı pembe veya kırmızıya boyar, hızlı kanamada dönüş belirgin kanlıdır. [[K7 s. 1326]] Drenajın azlığı pıhtıyla tıkanmış kateterden kaynaklanabilir ve bu durumda kateteri yıkamak gerekir. [[K7 s. 1326]]</li>
<li><b>Periferik perfüzyon.</b> Zayıf nabız, soğuk ve bazen siyanotik ekstremiteler hipovolemiyi destekler. [[K7 s. 1326]] Bozuk perfüzyon kanama, perforasyon, DİK ve ağır miyokart iskemisi veya enfarktüsüyle uyumludur. [[K7 s. 1326]] Sıcak ekstremite ve dolgun, sıçrayıcı nabız septisemiyi düşündürür ama her hastada bulunmaz. [[K7 s. 1326]]</li>
<li><b>Volüm yükü.</b> Juguler venöz dolgunluk, akciğerde raller ve S3 galosu arayın. [[K7 s. 1326]] Bu bulgular TURP sendromunu destekler ve iskemi veya enfarktüse bağlı konjestif kalp yetersizliğinde de görülebilir. [[K7 s. 1326]]</li>
<li><b>Karın.</b> Rijit, hassas veya distandü karın perforasyon kuşkusuyla derhal cerrahi değerlendirme gerektirir. [[K7 s. 1326–1327]] Yumuşak, hassasiyetsiz karın perforasyonu büyük ölçüde dışlar ve abdominal ultrasonografi ekstravazasyonu gösterebilir. [[K7 s. 1327]]</li></ul>
<h3>Tetkiklerle eş zamanlı destek</h3>
<p>Hemen arter kan gazı, hematokrit, hemoglobin, elektrolitler, glukoz, trombosit sayısı, protrombin zamanı ve parsiyel tromboplastin zamanı için kan alın. [[K7 s. 1327]] Yaygın sızıntı DİK düşündürüyorsa fibrinojen ve fibrin yıkım ürünleri tanıyı doğrulamaya yardım eder. [[K7 s. 1327]]</p>
<p>On iki derivasyonlu EKG’de iskemi veya gelişen enfarktüsü, akciğer grafisinde konjesyon, aspirasyon, pnömotoraks ve kardiyomegaliyi arayın. [[K7 s. 1327]] Transtorasik ekokardiyografi diyastol sonu hacmi, sistolik işlevi, bölgesel duvar hareketini ve kapakları değerlendirmeye yardım eder, eski incelemelerle karşılaştırma değerlidir. [[K7 s. 1327]]</p>
<ul><li><b>Hipoksemi ve hipoperfüzyon.</b> Ek oksijen verin, belirgin hipoventilasyon veya solunum sıkıntısı varsa entübe edin ve basıncı sık ölçün. [[K7 s. 1327]] Bu tabloda doğrudan arter basıncı ölçümü değerlidir. [[K7 s. 1327]]</li>
<li><b>Yüklenme bulgusu yoksa.</b> Tanısal olarak 300–500 mL kristalloid veya 250 mL kolloid verilebilir. [[K7 s. 1327]] Basınç yükselip kalp hızı düşerse veya noninvaziv izlemde kalp debisi artarsa yanıt hipovolemiyi destekler ve ek bolus gerekebilir. [[K7 s. 1327]]</li>
<li><b>Yanıt hızlı değilse.</b> Nedeni yeniden değerlendirin ve ekokardiyografide ventrikül işlev bozukluğu görülürse inotrop kullanın. [[K7 s. 1327]] Açık kanamaya anemi ve hipotansiyon eşlik ediyorsa transfüzyon gerekir. [[K7 s. 1327]] Sıvı yüklenmesi bulguları varsa kitap inotropa ek olarak intravenöz furosemid belirtir. [[K7 s. 1327]]</li></ul>
<h3>Aksiller sıcaklık 35,5 °C iken sepsis olabilir mi?</h3>
<p>Anestezi sıcaklık düzenlenmesini değiştirir ve aksiller sıcaklık çekirdek sıcaklığını güvenilir biçimde yansıtmaz, dolayısıyla ateş görülmemesi sepsisi dışlamaz. [[K7 s. 1328]] Ameliyat sonrası lökositoz sık olduğundan tek başına güvenilir bir sepsis göstergesi sayılamaz. [[K7 s. 1328]]</p>
<p>Derlenmede titremenin mekanizması tam açıklanamamıştır ve hipotermi sonrası sık görülse de sıcaklıkla ilişkisi tutarlı değildir. [[K7 s. 1328]] Anestezikler muhtemelen hipotalamik termoregülasyonu değiştirir, enfeksiyon, dolaşan toksinler veya immün reaksiyonda ise sitokinler hipotalamusta prostaglandin E₂ sentezini uyarır. [[K7 s. 1328]] Bu sinyal ısı üretiminden sorumlu nöronları etkinleştirerek şiddetli titremeye yol açar. [[K7 s. 1328]]</p>
<p>Titreme metabolik oksijen ihtiyacını %100–200 artırır ve karbondioksit üretimini yükseltir, dolayısıyla hem kalp debisinin hem dakika ventilasyonunun artması gerekir. [[K7 s. 1328]] Kalp veya akciğer rezervi kısıtlı hasta bunu tolere etmekte zorlanabilir. [[K7 s. 1328]]</p>
<ul><li>Temel hedef nedeni düzeltmektir, ek oksijen hipoksemiyi giderir ve 12,5–25 mg intravenöz meperidin nedenden bağımsız olarak titremeyi sıklıkla sonlandırır. [[K7 s. 1328]]</li>
<li>Enfeksiyon veya immün reaksiyona bağlı titremede prostaglandin sentez inhibitörleri (aspirin, parasetamol, nonsteroid antiinflamatuvarlar) etkili olabilir. [[K7 s. 1328]] Kanama dışlanana kadar bunlar arasında trombosit işlevini etkilemeyen parasetamol uygun seçenek olabilir. [[K7 s. 1328]]</li></ul>
<div class="card"><h3>Vakanın sonucu</h3><p>Hipotansiyona karşın ekstremiteler sıcak, nabız dolgun, karın yumuşak ve hassasiyetsiz, irrigasyon dönüşü hafif pembedir. [[K7 s. 1329]] Olası sepsis düşünülerek kan kültürleri alınır ve en sık etkenler olan gram-negatif bakteriler ile enterokokları kapsayan antibiyotik başlanır. [[K7 s. 1329]]</p>
<p>Bu vakada 12,5 mg intravenöz meperidinle titreme durur, 1000 mL sıvı bolusu ve 5 µg/kg/dk dopamin infüzyonuyla basınç 110/60 mmHg’ye yükselir, nabız 90/dk’ya iner. [[K7 s. 1329]] Vazodilatasyona bağlı dağılımsal şokta vazopressin gibi ek vazokonstriktörler gerekebilir. [[K7 s. 1329]] Serum sodyumu 130 mEq/L bulunur, dört saat sonra dopamin kesilir ve hasta sorunsuz iyileşir. [[K7 s. 1329]]</p></div></section>

<section class="wrap blk ders-sec" id="kl12b-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı yanıtlayın.</p>
<div class="viz"><div data-viz="mtf" data-q="kl12b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl12b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl12b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl12b-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>İnferior enfarktüs geçirmiş 79 yaşındaki hasta TURP sonrası derlenirken titriyor, basıncı 80/35 mmHg ve satürasyonu %92. [[K7 s. 1325]] İlk dakikalarda hangi bulguları arar, sonuçlar gelene kadar dolaşımı nasıl desteklersiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Oksijen verip ventilasyonu değerlendirin, belirgin hipoventilasyon veya solunum sıkıntısında entübasyon planlayın ve basıncı sık ölçün. [[K7 s. 1327]]</li>
<li>İrrigasyon dönüşünü, kateter açıklığını, karnı, periferik perfüzyonu ve konjesyon bulgularını değerlendirin. [[K7 s. 1326–1327]]</li>
<li>Kanama, perforasyon, TURP sendromu, miyokart iskemisi veya enfarktüsü, septisemi ve DİK’i gerekçeleriyle tartışın. [[K7 s. 1326]]</li>
<li>Kan gazı, hemogram, elektrolitler, glukoz, koagülasyon, EKG, akciğer grafisi ve gerekirse ekokardiyografiyle tanıyı daraltın. [[K7 s. 1327]]</li>
<li>Yüklenme yoksa sıvı denemesine basınç, nabız veya kalp debisi yanıtını izleyin, yanıtsızlıkta ventrikül işlevini değerlendirin. [[K7 s. 1327]]</li>
<li>Titremenin oksijen maliyetini azaltırken nedeni araştırın ve bu vakadaki sıcak perifer ile dolgun nabzın sepsis olasılığına katkısını açıklayın. [[K7 s. 1326–1329]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Hipotansiyondan başlayarak volüm yükü bulunan ve bulunmayan iki dal çizin, sıvı denemesini, yanıt ölçütlerini ve ekokardiyografinin yerini gösterin. [[K7 s. 1327]]</div>
<div class="note plain"><b>Ek sorular.</b> Hafif pembe drenajı nasıl yorumlarsınız? [[K7 s. 1326]] Aksiller sıcaklık sepsis olasılığını neden ortadan kaldırmaz? [[K7 s. 1328]] Olguda dopamin hangi gelişmelerden sonra kesildi? [[K7 s. 1329]]</div></section>
<section class="wrap blk ders-sec" id="kl12b-ozet"><h2>Özet</h2><ul class="ozet">
<li>Robotik prostatektomide dik Trendelenburg süresini cerraha bildirin ve ekstübasyonda hava yolu ödemini hesaba katın. [[K7 s. 1314]]</li>
<li>Yan duvar TURBT’sinde obturator uyarı bacak adduksiyonuna neden olabilir, radikal sistektomide ise kan kaybı ve cerrahi evre sıvı izlemini belirler. [[K7 s. 1315–1316]]</li>
<li>Üriner diversiyonda jejunum ile ileum veya kolonun elektrolit örüntülerini ayırın. [[K7 s. 1317]]</li>
<li>Bleomisin öyküsünde oksijen konsantrasyonu ve sıvı yükünü birlikte değerlendirin. [[K7 s. 1318–1319]]</li>
<li>Kaval trombüste TÖE ile önce üst sınırı, rezeksiyon sonrasında ise kavayı ve sağ kalbi kontrol edin. [[K7 s. 1323]]</li>
<li>Nakilde reperfüzyonla birlikte greftin idrar akımını ve alıcının potasyumunu izleyin. [[K7 s. 1325]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="12b"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/12a">← Sistoskopi, litotomi pozisyonu, TURP sendromu ve litotripsi</a><a href="#/dersler/klinik/13a">Sonraki: Karaciğer hastalığında koagülasyon ve akut/kronik hepatit →</a></nav></section>`
};
