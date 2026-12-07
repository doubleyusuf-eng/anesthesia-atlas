VERI.sorular = VERI.sorular || {};
(() => {
  const soru = (no, kok, kaynak, onermeler) => ({
    no, kok, kaynak, kagit: 'Paper B · Resüsitasyon', onermeler: onermeler.map(([t,d,n]) => ({t,d,n}))
  });
  VERI.sorular['rs02b-1'] = soru(1,'Elektriksel tedavi','[[K7 s. 2393–2397]]',[
    ['Polimorfik VT’de şok QRS ile senkronize edilir.',false,'Polimorfik VT, VF gibi senkronize edilmeden şoklanır. [[K7 s. 2397]]'],
    ['Atriyal flutter için 50–100 J başlangıçta yeterli olabilir.',true,'Kitap bu aralığı flutter ve paroksismal supraventriküler taşikardi için verir. [[K7 s. 2394]]'],
    ['İlk şoktan hemen sonra ikinci şok rutin olarak verilir.',false,'Tek şoktan hemen sonra kompresyona dönülür. [[K7 s. 2394]]'],
    ['Bifazik şok sırasında akım yön değiştirir.',true,'Enerji iki yönde iletilir ve daha düşük enerjiyle benzer başarı sağlanabilir. [[K7 s. 2393–2394]]'],
    ['Başarılı defibrilasyon için gereken enerji vücut boyutundan kesin olarak hesaplanabilir.',false,'Enerji gereksinimi ile vücut boyutu arasında kesin ilişki gösterilmemiştir. [[K7 s. 2393]]']
  ]);
  VERI.sorular['rs02b-2'] = soru(2,'İlaçların dolaşıma ulaştırılması','[[K7 s. 2398–2399]]',[
    ['Periferik yoldan verilen ilacın kalbe ulaşması KPR sırasında 1–2 dakika gecikebilir.',true,'Azalan periferik kan akımı ilacın taşınmasını yavaşlatır. [[K7 s. 2398]]'],
    ['Proksimal tibiada iğne epifiz plağına doğru yönlendirilir.',false,'İğne büyüme plağından uzağa yöneltilir. [[K7 s. 2398–2399]]'],
    ['İntraosseöz yoldan kan verilebilir.',true,'Medüller sinüzoidler sistemik venöz dolaşıma açılır ve kan infüzyonuna olanak verir. [[K7 s. 2398]]'],
    ['Erişkinde periferik ilaçtan sonra 20 mL sıvı bolusu uygulanabilir.',true,'Bolus, ekstremitenin yükseltilmesiyle birlikte veya tek başına kullanılabilir. [[K7 s. 2398]]'],
    ['Sodyum bikarbonat endotrakeal tüpten verilebilen ilaçlar arasındadır.',false,'Kitap bikarbonatı endotrakeal uygulama dışında tutar. [[K7 s. 2399]]']
  ]);
  VERI.sorular['rs02b-3'] = soru(3,'Pacing ve özel durumlar','[[K7 s. 2403–2405]]',[
    ['Pacing uyarısını izleyen geniş QRS mekanik yakalamayı tek başına kanıtlar.',false,'Mekanik yanıt nabız veya kan basıncında düzelmeyle doğrulanır. [[K7 s. 2404]]'],
    ['Bikarbonat sonrası oluşan karbondioksit kan-beyin bariyerini kolay geçer.',true,'Karbondioksitin hücreye geçişi hiperkapnide hücre içi asidozu açıklayabilir. [[K7 s. 2403]]'],
    ['Gebede KPR sırasında fetal monitörizasyon ertelenir.',true,'Kitaba göre KPR sırasında fetal monitörizasyon denenmez, öncelik KPR ve aortokaval basının giderilmesidir. [[K7 s. 2405]]'],
    ['Perikardiyal efüzyon transkütan yakalamayı güçleştirebilir.',true,'Efüzyon transtorasik empedansı artırabilir. [[K7 s. 2404]]'],
    ['Prekordiyal yumruk kalbe yaklaşık 5–10 J mekanik enerji aktarır.',true,'Bu düşük enerjili girişimle spontan dolaşım nadiren geri döner. [[K7 s. 2405]]']
  ]);

  const nav = [
    ['erken','Erken şok'],['ritim','Ritim ve enerji'],['arrest','Arrest döngüsü'],['yol','İlaç yolu'],
    ['ilac','İlaçlar'],['destek','Elektrolit ve sıvı'],['pac','Geçici pacing'],['gebe','Gebelik'],
    ['p1','Part I'],['p2','Part II'],['ozet','Özet']
  ];
  const sekil = (id, baslik) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs02b_${id}"></div><p class="viz-cap" aria-live="polite"></p></div>`;
  const kart = (ad, ...satirlar) => `<article class="card rs02b-kart"><h3>${ad}</h3>${satirlar.map(s=>'<p>'+s+'</p>').join('')}</article>`;
  const ilaclar = [
    kart('Adenozin',
      'AV düğümde iletimi yavaşlatır ve dar kompleksli taşikardi, stabil SVT veya supraventriküler kökenli geniş kompleksli taşikardide tanıya ya da tedaviye yardımcı olur. [[K7 s. 2395]]',
      'Erişkinde 6 mg IV bolusu 1–3 saniyede verin, gerekirse 12 mg tekrarlayın. [[K7 s. 2395]] Çocukta başlangıç 0,1–0,2 mg/kg olup sonraki dozlar iki katına çıkarılır, tek doz en çok 12 mg’dır. [[K7 s. 2395]]',
      'Vazodilatasyonla basınç düşebilir, anjina, bronkospazm ve proaritmi teorik risklerdir. [[K7 s. 2395]] Teofilin ve dipiridamolle etkileşir. [[K7 s. 2395]]'),
    kart('Atropin',
      'Parasempatik blokaj sinüs düğümünün hızını ve otomatisitesini, AV düğümün iletimini artırır. [[K7 s. 2395]] Semptomatik bradikardi ve AV blokta düşünülebilir, infranodal Mobitz II blokta kullanılmaz. [[K7 s. 2395]]',
      'Tabloda erişkin dozu 0,5–1 mg, tekrar aralığı 3–5 dakika, toplam üst sınır 3 mg’dır. [[K7 s. 2395]] Çocukta 0,02 mg/kg (en az 0,1 mg) verilir, beşer dakika arayla toplam çocukta 0,5 mg’a, adolesanda 1 mg’a kadar tekrarlanabilir. [[K7 s. 2395]]'),
    kart('Adrenalin (epinefrin)',
      'Alfa etkisi miyokard ve beyin kan akımını artırır, beta etkisi miyokard işini artırabilir ve subendokardiyal perfüzyon ile serebral akımı azaltabilir. [[K7 s. 2395]] VF/VT, elektromekanik ayrışma, ventriküler asistoli, atropin veya pacing’e yanıtsız ağır bradikardi ve ağır hipotansiyon tabloda yer alır. [[K7 s. 2395]]',
      'Arrestte erişkin 1 mg, çocuk 0,01 mg/kg IV alır ve aynı doz gerekirse 3–5 dakikada bir tekrarlanır. [[K7 s. 2395]] Ağır hipotansiyon satırında erişkin infüzyonu 0,03 µg/kg/dk’dan yanıta göre artırılır, pediatrik başlangıç 1 µg/kg olarak verilir. [[K7 s. 2395]]',
      'İnfüzyon için 250 mL %5 dekstroz veya serum fizyolojikte 1 mg, 4 µg/mL sağlar, erişkinde 1–4 µg/dk, çocukta 0,1–1 µg/kg/dk yanıta göre ayarlanır. [[K7 s. 2395]] Tabloda trakeal doz erişkinde 2–2,5 mg, çocukta 0,1 mg/kg, erişkinde yüksek doz (0,1 mg/kg) yalnız standart tedavi başarısızlığından sonra tanımlanır. [[K7 s. 2395]]'),
    kart('Lidokain',
      'Faz 4 depolarizasyonunu yavaşlatarak otomatisiteyi azaltır, reentri yollarında iletimi baskılar ve VF eşiğini yükseltir. [[K7 s. 2395]] Aksiyon potansiyelini ve etkin refrakter süreyi kısaltır, normal ve iskemik doku arasındaki aksiyon potansiyeli süresi farkını azaltır. [[K7 s. 2395]]',
      'Tablo, şoka yanıt veren VT ve ventriküler erken atımlarda ROSC sonrası kullanımı tarif eder ve hastane dışı VF/nabızsız VT’de amiodarondan daha düşük etkinlik bildirir. [[K7 s. 2395]] Aynı kitabın arrest şeması ise dirençli VF/nabızsız VT’de lidokaini amiodarona alternatif gösterir. [[K7 s. 2401–2402]]',
      'Tabloda başlangıç erişkinde 1–1,5 mg/kg, çocukta 1 mg/kg, tekrar 5–10 dakikada bir 0,5–1,5 mg/kg, toplam sınır 3 mg/kg’dır. [[K7 s. 2395]] Enfarktüs veya başarılı resüsitasyon sonrası infüzyon 20–50 µg/kg/dk (çoğu erişkinde 2–4 mg/dk), örnek çözelti 500 mL %5 dekstrozda 1 g (2 mg/mL), terapötik kan düzeyi 1,5–6 µg/mL’dir. [[K7 s. 2395]]'),
    kart('Vazopressin',
      'V₁ reseptörünü doğrudan uyararak adrenerjik sistemden bağımsız periferik vazokonstriksiyon sağlar, yarı ömrü 10–20 dakikadır. [[K7 s. 2396]] Kanayan özofagus varisleri, erişkinde şoka dirençli VF ve vazodilatör septik şokta dolaşım desteği tabloda yer alır. [[K7 s. 2396]]',
      'Erişkinde yalnız bir kez 40 ünite IV verilir, çocukta önerilmez. [[K7 s. 2396]] Tek başına veya adrenalinle düşünülebilse de arrestte adrenalinin yerine geçmesinin üstünlüğü gösterilmemiştir. [[K7 s. 2396]]'),
    kart('Prokainamid',
      'Atriyal ve ventriküler aritmileri baskılar, AF/flutter, hızlı ventrikül yanıtlı preeksitasyonlu atriyal aritmi ve SVT–VT ayrımı yapılamayan geniş kompleksli taşikardide kullanılabilir. [[K7 s. 2396]]',
      'Erişkinde 20 mg/dk ile başlayın, aritmi baskılandığında, hipotansiyon geliştiğinde, QRS %50’den fazla genişlediğinde veya toplam 17 mg/kg’a ulaşıldığında yüklemeyi kesin. [[K7 s. 2396]] Acilde 50 mg/dk ile aynı üst sınıra çıkılabilir, idame 1–4 mg/dk’dır. [[K7 s. 2396]] Çocukta 15 mg/kg yükleme 30–60 dakikaya yayılır. [[K7 s. 2396]]',
      'Bolus toksisite yapabilir, trisiklik antidepresan veya başka antiaritmik doz aşımında, önceden uzamış QT’de ve torsades de pointes’ta kullanılmaz. [[K7 s. 2396]] Çocukta QT uzatan ilaçlarla rutin kombinasyondan kaçının, böbrek işlev bozukluğunda veya 3 mg/dk üzerindeki infüzyon 24 saati aşarsa kan düzeyini izleyin. [[K7 s. 2396]]'),
    kart('Amiodaron',
      'Sodyum, potasyum ve kalsiyum kanalları ile alfa ve beta reseptörleri üzerinden etkilidir. [[K7 s. 2396]] Aksesuar yollu SVT, instabil VT/VF, stabil veya polimorfik VT ve kökeni belirsiz geniş kompleksli taşikardide kullanılabilir. [[K7 s. 2396]] Kalp yetersizliği veya preeksitasyonla birlikte AF/flutter’da ve dirençli PSVT, atriyal taşikardi veya AF’de kardiyoversiyona yardımcı olarak yer alır. [[K7 s. 2396]]',
      'Nabızsız VT/VF’de erişkin başlangıcı 20–30 mL salin veya dekstrozlu suda seyreltilmiş 300 mg hızlı infüzyondur. [[K7 s. 2396]] Perfüzyonlu taşikardide erişkine 10 dakikada 150 mg, ardından 6 saat 1 mg/dk, sonra 0,5 mg/dk verilir, gerekirse 150 mg ek infüzyonlarla toplam 2 g’a çıkılır. [[K7 s. 2396]]',
      'Çocukta nabızsız VT/VF dozu 5 mg/kg, perfüzyonlu taşikardide yükleme 5 mg/kg IV/IO, günlük üst sınır 15 mg/kg’dır. [[K7 s. 2396]] Özellikle kalp işlevi bozulduğunda, EF <%40 veya konjestif yetersizlikte tercih edilir, QT uzatan ilaçlarla rutin kombinasyonu önerilmez, en sık hipotansiyon ve bradikardi görülür. [[K7 s. 2396]]'),
    kart('Verapamil ve diltiazem',
      'Kalsiyum kanal blokajı AV iletimi yavaşlatıp refrakterliği artırır, AV düğüme bağımlı reentriyi sonlandırabilir ve AF/flutter veya multifokal atriyal taşikardide ventrikül hızını denetler. [[K7 s. 2396]]',
      'Verapamil dar kompleksli PSVT veya supraventriküler aritmide erişkine 2 dakikada 2,5–5 mg IV verilir, yanıt yoksa 15–30 dakikada bir 5–10 mg tekrarlanır, toplam en çok 20 mg’dır. [[K7 s. 2396]] Ventrikül işlev bozukluğu veya konjestif yetersizlikte kullanılmaz. [[K7 s. 2396]]',
      'Diltiazem 0,25 mg/kg, gerekirse ikinci doz 0,35 mg/kg, AF/flutter idamesi 5–15 mg/saattir. [[K7 s. 2396]] Kontraktiliteyi verapamilden daha az azaltabilir, ancak ağır sol ventrikül işlev bozukluğunda kalp yetersizliğini kötüleştirebilir. [[K7 s. 2396]]'),
    kart('Dobutamin',
      'Ağır sistolik kalp yetersizliğinde kullanılan bu sentetik katekolamin, baskın beta etkisiyle doza bağlı inotropi sağlar ve sol ventrikül doluş basınçlarını düşürür. [[K7 s. 2396]] Erişkinde 5–20 µg/kg/dk hemodinamik yanıta göre ayarlanır, ileri yaşta yanıt azalır ve hız artışı iskemiyi başlatabilir veya ağırlaştırabilir. [[K7 s. 2396]]'),
    kart('Flekainid ve propafenon',
      'İkisi de iletimi belirgin yavaşlatır, flekainid güçlü bir sodyum kanal blokeridir, propafenon ayrıca negatif inotropi ve seçici olmayan beta blokajı yapar. [[K7 s. 2396–2397]] Kullanım alanları AF/flutter, yapısal kalp hastalığı olmadan gelişen ventriküler veya supraventriküler aritmiler, atriyal ektopi, AV düğüm reentrisi ve aksesuar yollu SVT’dir. [[K7 s. 2396–2397]] Flekainid için preeksitasyonlu AF ayrıca belirtilir. [[K7 s. 2396]]',
      'Her ikisinin erişkin dozu 10 mg/dk hızla 2 mg/kg’dır, kitap ABD’de IV kullanımın onaylı olmadığını belirtir. [[K7 s. 2396–2397]] Sol ventrikül işlev bozukluğunda veya koroner arter hastalığı şüphesinde kaçının. [[K7 s. 2396–2397]]'),
    kart('İbutilid',
      'Aksiyon potansiyeli ve refrakter süreyi uzatan kısa etkili ilaç, yeni başlamış AF/flutter’ı çevirmek veya elektriksel kardiyoversiyona yardımcı olmak için kullanılabilir. [[K7 s. 2397]] Erişkinde >60 kg ise 10 dakikada 1 mg (10 mL), gerekirse 10 dakika sonra bir kez daha aynı doz, <60 kg ise başlangıç 0,01 mg/kg’dır. [[K7 s. 2397]] Aritmi izlemi 4–6 saat sürer, karaciğer işlev bozukluğunda uzatılır. [[K7 s. 2397]]'),
    kart('Magnezyum',
      'Eksikliği aritmi, kalp yetersizliği ve ani ölümle ilişkilidir, dirençli VF’yi tetikleyebilir ve potasyum replasmanını güçleştirebilir. [[K7 s. 2397]] Uzun QT ile torsades de pointes’ta serum magnezyumu normal olsa bile kullanılabilir. [[K7 s. 2397]]',
      'Erişkinde 50–100 mL %5 dekstroz içinde 1–2 g, 15 dakikada verilir, çocukta 500 mg/mL preparattan 25–50 mg/kg IV/IO, tek doz en çok 2 g’dır. [[K7 s. 2397]] Hızlı IV infüzyon torsades veya hipomagnezemi şüphesine özgüdür, ilişkili aritmi düşünülmedikçe arrestte önerilmez. [[K7 s. 2397]]'),
    kart('Sotalol',
      'Aksiyon potansiyelini ve kardiyak refrakterliği uzatır, seçici olmayan beta blokajı yapar. [[K7 s. 2397]] Preeksitasyonlu AF/flutter ile ventriküler ve supraventriküler aritmilerde erişkin dozu 10 mg/dk hızla 1–1,5 mg/kg’dır. [[K7 s. 2397]] Yavaş infüzyon gereksinimi kullanımını sınırlar, uzun QT sendromunda kaçınılır. [[K7 s. 2397]]')
  ];
  SAYFALAR['dersler/resus/02b'] = {
    grup:'dersler', eyebrow:'Resüsitasyon · Bölüm 2 · Ders 02b', baslik:'Defibrilasyon ve resüsitasyon ilaçları',
    lede:'Monitördeki ritim hangi şoku gerektirir? Şoktan sonraki kompresyonlar sırasında hangi ilacı, hangi yoldan verirsiniz?',
    html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${nav.map(([id,ad])=>`<button type="button" data-scroll="rs02b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="rs02b-erken"><h2>İlk şoka kadar geçen süre</h2>
<p class="intro">Travma dışı erişkin arrestinde en sık ventriküler fibrilasyon (VF) görülür ve sağkalımı en çok kollaps ile defibrilasyon arasındaki süre belirler. [[K7 s. 2392]]</p>
${sekil('ped','Defibrilasyon pedlerini yerleştirin')}
${sekil('zaman','İlk şok gecikirse ne değişir?')}
<p>Defibrilasyonsuz geçen her dakikada sağkalım olasılığı %7–10 azalır, bu nedenle hastane ve ayaktan bakım personeli VF’de erkenden şok verebilmelidir. [[K7 s. 2392–2393]] Kompresyonu yapan kişi ellerini çektiği anda şoku vererek 2020 kılavuzlarının vurguladığı şok öncesi duraklamayı kısaltın. [[K7 s. 2393–2394]]</p>
<p>Otomatik eksternal defibrilatörün (OED) mikroişlemcisi şoklanabilir ve şoklanamaz ritimleri yüksek duyarlılık ve özgüllükle ayırır. [[K7 s. 2393]] Bu cihazları kurumların yanı sıra polis, itfaiye, güvenlik ve spor görevlileri, kayak devriyeleri ve uçuş ekipleri kullanır, günde en az 20.000 kişinin geçtiği alanlara sıklıkla yerleştirilir. [[K7 s. 2393]]</p>
<p>Gerekli enerji ile vücut boyutu arasında kesin ilişki yoktur, yetersiz enerji ritmi sonlandıramazken aşırı enerji miyokardı zedeleyebilir. [[K7 s. 2393]] Kardiyoversiyonda bifazik dalga önerilir, yeni defibrilatörler ve OED’ler bifaziktir, akımın yön değiştirmesi aynı başarıyı daha düşük enerjiyle ve olasılıkla daha az hasarla sağlar. [[K7 s. 2393–2394]]</p>
<p>Empedansı dengeleyen kesik üstel (BTE) veya doğrusal (RBW) bifazik şoklar 120–200 J ile, 200–360 J monofazik sönümlü sinüs şokları kadar veya daha fazla etkili bulunmuştur. [[K7 s. 2394]] <a href="#/dersler/fizik/21a">Defibrilatörde enerji depolanması</a></p></section>
<section class="wrap blk ders-sec" id="rs02b-ritim"><h2>Ritme göre şok modu ve enerji</h2>
<p class="intro">Kardiyoversiyon gerektiren stabil geniş kompleksli taşikardi, PSVT, atriyal fibrilasyon (AF) ve flutter’da şoku QRS ile senkronize edin. [[K7 s. 2397]]</p>
${sekil('enerji','Ritmi seçin: senkronizasyon ve ilk enerji')}
<p>İlk enerji için üreticinin cihaza özgü önerisini izleyin, başarısız şoktan sonra enerjiyi basamaklı artırabilirsiniz. [[K7 s. 2394]] Bazı OED’ler sabit 150 J ile VF’yi yüksek başarıyla sonlandırır. [[K7 s. 2394]] Kitabın kardiyoversiyon metninde monofazik başlangıç 200 J, erişkin arrest şemasında monofazik defibrilasyon 360 J’dür. [[K7 s. 2394]] [[K7 s. 2402]]</p>
<p>İlk şokun etkinliği genellikle %90’dır, arada kompresyon olmadan peş peşe iki veya daha fazla şokun sonucu iyileştirdiği gösterilmemiştir. [[K7 s. 2394]] Ardışık şok sonraki kompresyonu geciktirir, kitap tek şokun hemen ardından kompresyona dönüşü önerir. [[K7 s. 2394]]</p>
<p><b>Prekordiyal yumruk.</b> Yalnız tanıklı, monitörize nabızsız VT’de defibrilatöre hemen erişilemiyorsa düşünülebilir. [[K7 s. 2405]] Kalbe 5–10 J mekanik enerji iletir, spontan dolaşımın geri dönüşü (ROSC) seyrektir, çoğunlukla ritim değişmez veya VF/asistoliye kötüleşir. [[K7 s. 2405]] Yapısal travma olmadan künt göğüs darbesinin ventriküler aritmi veya asistoliye yol açması <i>commotio cordis</i> ile açıklanabilir. [[K7 s. 2405]]</p></section>
<section class="wrap blk ders-sec" id="rs02b-arrest"><h2>Ritmi yeniden değerlendirirken</h2>
<p class="intro">Hareket, derivasyon seçimi ve cihaz farkları ritim şeridini bozabilir, elektriksel ve farmakolojik tedavi için altta yatan aritmiyi tanımak gerekir. [[K7 s. 2400]]</p>
${sekil('dongu','Erişkin arrestinde ritim dalları')}
<p>Kitabın şeması monitörsüz erişkin arrestinde başlangıçta VF/nabızsız VT olasılığını varsayar, tedavinin devamı her kontrolde saptanan ritme bağlıdır. [[K7 s. 2401–2403]] Bifazik defibrilasyonda üretici önerisi bilinmiyorsa cihazın en yüksek enerjisini seçin, sonraki şoklar aynı veya daha yüksek enerjide olabilir. [[K7 s. 2402]]</p>
<ul><li><b>Kompresyon.</b> Şema en az 5 cm (2 inç) derinlik, dakikada en az 100 bası, tam göğüs geri dönüşü, en az kesinti ve iki dakikada bir uygulayıcı değişimini gösterir. [[K7 s. 2402]]</li>
<li><b>Ventilasyon.</b> Aşırı ventilasyondan kaçının, ileri hava yolu öncesinde 30:2 uygulayın, supraglottik araç veya entübasyon sonrası sürekli bası sırasında şemada dakikada 8–10 soluk yer alır. [[K7 s. 2402]] Tüpün yerini dalga biçimli kapnografiyle doğrulayın ve izleyin. [[K7 s. 2402]] <a href="#/dersler/resus/02a">KPR tekniği ve izlem</a></li>
<li><b>Perfüzyon.</b> Diyastolik arter basıncı &lt;20 mmHg ise bası kalitesini iyileştirin, 20 dakika sonra soluk sonu CO₂ &lt;10 mmHg ise sonlandırma değerlendirmesinde diğer klinik etkenleri birlikte tartın. [[K7 s. 2402]] Nabız ve basıncın geri gelmesi, spontan arter dalgaları ve soluk sonu CO₂’de ani, kalıcı yükselme (tipik olarak ≥40 mmHg) ROSC göstergeleridir. [[K7 s. 2402]]</li>
<li><b>Düzeltilebilir nedenler.</b> Hipovolemi, hipoksi, asidoz, hipo/hiperkalemi ve hipotermiyi, ayrıca tansiyon pnömotoraks, tamponad, toksinler ve pulmoner veya koroner trombozu araştırın. [[K7 s. 2402]]</li></ul>
<p><b>Kapalı masaj etkisizse.</b> Torakotomi ve açık kalp masajının komplikasyonları sıktır, rutin KPR’de kullanılmaz. [[K7 s. 2397]] Penetran veya künt göğüs travması, penetran karın travması, ağır toraks deformitesi, tamponad ya da pulmoner embolide kapalı masaj etkisizse düşünülebilir. [[K7 s. 2397]] Lokal anestezik sistemik toksisitesi gibi geri döndürülebilir nedenlerde ekstrakorporeal membran oksijenasyonu giderek daha sık kullanılmaktadır. [[K7 s. 2397]]</p></section>
<section class="wrap blk ders-sec" id="rs02b-yol"><h2>İlacı kalbe ulaştırmak</h2>
<p class="intro">Güvenilir damar yolu önceliklidir, ancak ilk kompresyonları, hava yolu yönetimini ve defibrilasyonu geciktirmemelidir. [[K7 s. 2398]]</p>
${sekil('tibia','Proksimal tibiada intraosseöz erişim')}
<ul><li><b>İntravenöz (IV).</b> Mevcut internal juguler veya subklavyen kateter idealdir, yoksa antekübital ya da eksternal juguler ven denenir. [[K7 s. 2398]] KPR’de düşük periferik akım ilacın kalbe varışını 1–2 dakika geciktirir, ardından erişkinde 20 mL bolus, ekstremiteyi 10–20 saniye yükseltme veya ikisi birlikte uygulanabilir. [[K7 s. 2398]] Yanıt yetersizse santral yol düşünülebilir, ancak girişim kompresyonu kesintiye uğratabilir. [[K7 s. 2398]]</li>
<li><b>İntraosseöz (IO).</b> IV erişim güçse çocuk ve erişkinde distal femur veya proksimal tibiaya mandrenli rijit 18 G spinal iğne ya da küçük kemik iliği trepan iğnesiyle girilebilir. [[K7 s. 2398]] Korteksi geçen iğne desteksiz durur, ilik aspirasyonu ve sıvının rahat akışı konumu doğrular. [[K7 s. 2398]]</li>
<li><b>Akım.</b> Medüller venöz sinüzoidler besleyici veya emisser venlerle sistemik dolaşıma açılır, ilaç, kristalloid, kolloid ve kan verilebilir. [[K7 s. 2398]] Yer çekimiyle akış 100 mL/saati aşabilir, örneğin 300 mmHg basınçlı torbayla çok daha yüksek akım sağlanabilir. [[K7 s. 2398]] Etki IV veya trakeal yola göre biraz gecikebilir, kitap bazı ilaçlarda (örneğin adrenalin) daha yüksek doz gerekebileceğini belirtir. [[K7 s. 2398]]</li>
<li><b>Kullanım sınırları.</b> IO yolla genel anestezi indüksiyonu ve idamesi, antibiyotik, nöbet kontrolü ve inotrop desteği bildirilmiştir, çalışmalar çoğunlukla dolaşımı korunmuş veya hipovolemik hastalardadır. [[K7 s. 2398–2399]] Osteomiyelit ve kompartman sendromu riski nedeniyle en kısa sürede IV yola geçin. [[K7 s. 2399]] Sağdan sola şant, pulmoner hipertansiyon veya ağır akciğer yetersizliğinde teorik ilik/yağ embolisi riski nedeniyle mümkünse IO yoldan kaçının. [[K7 s. 2399]]</li>
<li><b>Endotrakeal.</b> Kitabın aktardığı öneride yalnız IV ve IO uygulama yapılamıyorsa tüp ucunu geçen kateterden lidokain, adrenalin, atropin, nalokson veya vazopressin verilebilir, bikarbonat verilmez. [[K7 s. 2399]] Erişkinde IV dozun 2–2,5 katı 5–10 mL serum fizyolojik veya distile suyla seyreltilir, tüpe geri kaçan sıvı soluk sonu CO₂ ölçümünü yanıltabilir. [[K7 s. 2399]]</li></ul></section>
<section class="wrap blk ders-sec" id="rs02b-ilac"><h2>Ritim ve dolaşım hedefine göre ilaçlar</h2>
<p class="intro">Nabızsız VT/VF ile perfüzyonu koruyan taşikardide amiodaronun başlangıç dozu ve veriliş hızı farklıdır. [[K7 s. 2396]]</p>
<table class="tbl"><thead><tr><th scope="col">Ritim</th><th scope="col">Erişkin</th><th scope="col">Çocuk</th></tr></thead><tbody>
<tr><th scope="row">Şoka dirençli VF / nabızsız VT</th><td>300 mg hızlı IV/IO, 20–30 mL serum fizyolojik veya dekstrozlu suda seyreltilmiş. İkinci doz 150 mg, enfarktüs şüphesinde ek dozdan kaçınılır. [[K7 s. 2396]] [[K7 s. 2402]]</td><td>5 mg/kg. [[K7 s. 2396]]</td></tr>
<tr><th scope="row">Perfüzyonlu taşikardi</th><td>10 dakikada 150 mg, ardından 6 saat 1 mg/dk, sonra 0,5 mg/dk. Gerektiğinde ek 150 mg infüzyonlarla toplam 2 g’a kadar çıkılabilir. [[K7 s. 2396]]</td><td>5 mg/kg IV/IO yükleme, en çok 15 mg/kg/gün. [[K7 s. 2396]]</td></tr></tbody></table>
${sekil('amiodaron','Perfüzyonlu taşikardide erişkin yükleme dozu')}
<p>Doz kartları K7 Tablo 55–3’ün erişkin ve çocuk uygulamalarını gösterir. [[K7 s. 2394–2397]] <a href="#/dersler/farmakoloji/15a">Supraventriküler taşiaritmi ilaçları</a> · <a href="#/dersler/farmakoloji/15b">Ventriküler antiaritmikler</a> · <a href="#/dersler/farmakoloji/13a">Katekolaminler</a></p>
<div class="rs02b-kartlar">${ilaclar.join('')}</div></section>
<section class="wrap blk ders-sec" id="rs02b-destek"><h2>Elektrolit, asit-baz ve hacim tedavisi</h2>
<p class="intro">Kalsiyum klorür, sodyum bikarbonat ve bretilyum rutin resüsitasyon ilaçları tablosunda yer almaz. [[K7 s. 2403]]</p>
<ul><li><b>Kalsiyum.</b> Belgelenmiş hipokalsemi, hiperkalemi, hipermagnezemi veya kalsiyum kanal blokeri doz aşımında %10 kalsiyum klorür 2–4 mg/kg, 10 dakikada bir verilebilir. [[K7 s. 2403]]</li>
<li><b>Bikarbonat.</b> Kılavuzlarda rutin önerilmez; yalnız önceden metabolik asidoz, hiperkalemi, trisiklik antidepresan veya barbitürat doz aşımında 0,5–1 mEq/kg düşünülür. [[K7 s. 2403]]</li>
<li><b>Hacim.</b> Akut kan kaybı, diyabetik ketoasidoz veya yanıkta intravasküler hacim azalmışsa kolloid veya dengeli tuz çözeltisi kullanılır. [[K7 s. 2404]]</li></ul>
${sekil('destek','Plazmadan hücreye hangi molekül geçer?')}
<p>Bikarbonat H⁺ ile birleşerek karbonik asit oluşturur, bu da CO₂ ve suya ayrılır ve plazma pH’sı yükselir. [[K7 s. 2403]] CO₂ hücre zarını ve kan-beyin bariyerini kolayca geçerken bikarbonat geçemez, arteriyel hiperkapni hücre içi asidoza yol açar. [[K7 s. 2403]]</p>
<p>Şok başarısı arteriyel pH ile ilişkili değildir, ancak miyokard içinde CO₂ artışı resüsitasyon başarısını azaltabilir. [[K7 s. 2403]] Bikarbonat ozmolaliteyi ve oksihemoglobin ayrışma eğrisini olumsuz etkileyebilir, kitap eşlik eden respiratuvar ve metabolik asidoz için etkili alveoler hiperventilasyon ve yeterli doku perfüzyonunu vurgular. [[K7 s. 2403]]</p>
<p>Dekstrozlu sıvılar nörolojik sonucu kötüleştirebilir ve hiperozmolar diüreze yol açabilir, hipoglisemi şüphesi dışında kaçınılır. [[K7 s. 2404]] Serbest su sağlayan %5 dekstroz serebral ödeme yol açabilir. [[K7 s. 2404]]</p></section>
<section class="wrap blk ders-sec" id="rs02b-pac"><h2>Geçici pacing: elektriksel ve mekanik yanıt</h2>
<p class="intro">İnstabil, belirgin bradikardide ilaç yanıtını beklerken transkütan pacing’e hemen başlanır. [[K7 s. 2404]]</p>
${sekil('pacing','Transkütan pacing elektrotlarının ön–arka yerleşimi')}
<p>Semptomatik bradikardide atropin makul bir seçenektir, etkisizse pacing’e alternatif olarak dopamin, adrenalin veya izoproterenol infüzyonu düşünülebilir. [[K7 s. 2403]] Yüksek dereceli blokta atropin kullanımı kaygı yaratıyorsa transkütan pacing uygundur. [[K7 s. 2404]]</p>
<p>Transkütan pacing iletim bozukluğu veya anormal uyarı oluşumuna bağlı aritmileri hızla tedavi edebilir, arrestte rutin önerilmez. [[K7 s. 2404]] Kitap asistoli, bloğa bağlı bradikardi veya reentran taşikardide değerlendirilebileceğini belirtir. [[K7 s. 2404]] Bazı defibrilatörlerde pacemaker yerleşiktir, tek kullanımlık ön–arka elektrotlar defibrilasyon kaşıklarının yerleşimine engel olmaz. [[K7 s. 2404]]</p>
<ol><li>Akımı yavaşça artırın, pacing dikenini izleyen geniş QRS elektriksel yakalamayı gösterir. [[K7 s. 2404]]</li>
<li>Nabız veya kan basıncında düzelmeyi arayarak mekanik yakalamayı doğrulayın. [[K7 s. 2404]]</li>
<li>Yakalama yoksa elektrot konumunu, cilt temasını ve fıçı göğüs ya da perikardiyal efüzyona bağlı yüksek transtorasik empedansı değerlendirin. [[K7 s. 2404]]</li></ol>
<p>İskelet kası kasılmaları bilinçli hastada sedasyon gerektirebilir. [[K7 s. 2404]] Çoğu akut bakım çalışanı transkütan pacing’i yatak başında hızla başlatabilir, böylece santral girişimin süre ve riskini üstlenmeden transvenöz pacing’e veya kesin tedaviye zaman kazanılır. [[K7 s. 2404]]</p></section>
<section class="wrap blk ders-sec" id="rs02b-gebe"><h2>Gebede arrest</h2>
<p class="intro">Öncelik yüksek kaliteli KPR ve aortokaval basının giderilmesidir. [[K7 s. 2405]]</p>
${sekil('gebelik','Maternal resüsitasyon ve doğum kararı')}
<p>Oksijen tüketimi normale göre %30 artmıştır ve hipoksiye yatkınlık nedeniyle hava yolu yönetimi diğer erişkinlere göre daha önceliklidir. [[K7 s. 2405]] KPR sırasında fetal monitörizasyon denenmez. [[K7 s. 2405]]</p></section>
<section class="wrap blk ders-sec" id="rs02b-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div data-viz="mtf" data-q="rs02b-1"></div><div data-viz="mtf" data-q="rs02b-2"></div><div data-viz="mtf" data-q="rs02b-3"></div></section>
<section class="wrap blk ders-sec" id="rs02b-p2"><h2>Part II · SOE 4 · Resüsitasyon ve acil tıp</h2>
<div class="card soe-soru"><h3>Monitörde geniş kompleksli taşikardi</h3><p>Tanıklı erişkin arrestinde monitörde VT görülüyor, nabız alınmıyor. [[K7 s. 2401–2402]] Defibrilatör hazırken ilk şoktan sonraki ritim kontrollerine kadar ekibinizi nasıl yönlendirirsiniz?</p></div>
<ol class="iskelet"><li>KPR’ye başlayın, oksijen verin ve monitör/defibrilatörü bağlayın. [[K7 s. 2401]]</li>
<li>Nabızsız VT’yi VF gibi tedavi edin, defibrilasyon enerjisini üreticiye göre seçin ve son basıdan şoka geçişi kısaltın. [[K7 s. 2394]] [[K7 s. 2401–2402]]</li>
<li>Tek şok verip hemen iki dakika kompresyona dönün ve IV/IO yol sağlayın. [[K7 s. 2394]] [[K7 s. 2401]]</li>
<li>Ritim şoklanabilir kalırsa ikinci şoku izleyen KPR sırasında 1 mg IV/IO adrenalini 3–5 dakikada bir uygulayın, ileri hava yolu ve kapnografiyi değerlendirin. [[K7 s. 2401–2402]]</li>
<li>Üçüncü şoktan sonraki KPR’de amiodaron veya lidokain kullanın ve düzeltilebilir nedenleri tedavi edin. [[K7 s. 2401–2402]]</li>
<li>Ritim şoklanamaz hale gelirse dolaşımı değerlendirin, ROSC varsa arrest sonrası bakıma, yoksa şoklanamaz ritim dalına geçin. [[K7 s. 2401]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Şoklanabilir ve şoklanamaz ritim dallarını çizip iki dakikalık döngülerde ilaçların yerini gösterin. [[K7 s. 2401–2402]]</div>
<h3>Ek sorular</h3><ul><li>Periferik ilaç uygulamasından sonra kalbe ulaşımı nasıl desteklersiniz?</li><li>Hangi bulgular dolaşımın geri döndüğünü düşündürür?</li><li>Bradikardide pacing sonrası geniş QRS gördüğünüzde hangi klinik yanıtı ararsınız?</li></ul></section>
<section class="wrap blk ders-sec" id="rs02b-ozet"><h2>Özet</h2><ul class="ozet">
<li>VF’de son kompresyon ile şok arasını kısaltın, tek şoktan hemen sonra kompresyona dönün. [[K7 s. 2393–2394]]</li>
<li>Polimorfik VT senkronize edilmeden şoklanır. [[K7 s. 2397]]</li>
<li>Damar yolu ilk şoku geciktirmemelidir, IV erişim güçse IO yol kullanılabilir. [[K7 s. 2398]]</li>
<li>Arrest döngüsünde ilaç sırasını şoklanabilir ritmin sürmesi veya şoklanamaz ritim saptanması belirler. [[K7 s. 2401–2402]]</li>
<li>Transkütan pacing’de elektriksel yakalamanın ardından nabız veya basınç yanıtını doğrulayın. [[K7 s. 2404]]</li>
<li>Gebede aortokaval basıyı giderin ve uygun koşullarda arrestten itibaren beş dakika içinde resüsitatif doğumu hedefleyin. [[K7 s. 2405]]</li></ul>
<div data-viz="tamam" data-modul="resus" data-bolum="02b"></div>
<nav class="ders-gec"><a href="#/dersler/resus/02a">← KPR: hava yolu, solunum ve dolaşım</a><a href="#/dersler/resus/02c">Sonraki: Resüsitasyon algoritmaları ve kardiyak arrest sonrası bakım →</a></nav></section>`
  };
})();
