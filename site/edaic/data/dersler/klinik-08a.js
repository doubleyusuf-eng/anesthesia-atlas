VERI.sorular = VERI.sorular || {};
VERI.sorular['kl08a-1'] = {
  no: 1, kok: 'İntrakraniyal basınç ve ödem', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1108–1110]]',
  onermeler: [
    {t:'Vazojenik ödemde su birikiminin temel nedeni hücrenin sodyumu dışarı atamamasıdır.',d:false,n:'Bu mekanizma sitotoksik ödemi açıklar. [[K7 s. 1109]]'},
    {t:'Obstrüktif hidrosefali interstisyel ödeme neden olabilir.',d:true,n:'BOS, ventrikülden beyin interstisyumuna geçebilir. [[K7 s. 1109]]'},
    {t:'Mannitolün erken etkileri arasında damar içi hacimde artış bulunur.',d:true,n:'Geçici hacim artışı kardiyak veya renal rezervi sınırlı hastada akciğer ödemini tetikleyebilir. [[K7 s. 1110]]'},
    {t:'Travmatik vazojenik ödem tipik olarak deksametazona yanıt verir.',d:false,n:'Steroid yanıtı özellikle tümör ödeminde görülür, travmatik ödemde tipik değildir. [[K7 s. 1109]]'},
    {t:'Cushing yanıtında arter basıncı yükselirken refleks taşikardi gelişir.',d:false,n:'Ani basınç dalgasına eşlik eden refleks yanıt kalp hızında yavaşlamadır. [[K7 s. 1108–1109]]'}
  ]
};
VERI.sorular['kl08a-2'] = {
  no: 2, kok: 'Kraniyotomide monitörizasyon ve derlenme', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1112–1116]]',
  onermeler: [
    {t:'Arter ve intrakraniyal basınç transdüserlerine aynı sıfır düzeyi seçilir.',d:true,n:'Yazarlar serebral perfüzyonu değerlendirmek için dış kulak yolu düzeyini kullanır. [[K7 s. 1112–1113]]'},
    {t:'Hemiparezide nöromüsküler monitör için paretik taraf tercih edilir.',d:false,n:'Paretik tarafta seğirme yanıtı bloğa direnç gösterebildiği için sağlam taraf izlenir. [[K7 s. 1112]]'},
    {t:'Ventrikülostomi hem basınç ölçmeye hem BOS boşaltmaya olanak verir.',d:true,n:'Ölçüm kateteri üzerinden sıvı alınması basıncı düşürebilir. [[K7 s. 1112–1113]]'},
    {t:'Mayfield çivileri takılıyken tüpe karşı ıkınma boyun yaralanmasına yol açabilir.',d:true,n:'Baş sabitken hastanın hareket etmesi kraniyal ve servikal yaralanma riski taşır. [[K7 s. 1115]]'},
    {t:'Fasiyal sinirin elektromiyografik izlemi için tam nöromüsküler blok gerekir.',d:false,n:'Kas yanıtının kaydedilebilmesi için blok kısmi olmalıdır. [[K7 s. 1116]]'}
  ]
};
VERI.sorular['kl08a-3'] = {
  no: 3, kok: 'Venöz hava embolisini tanıma', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1118–1120]]',
  onermeler: [
    {t:'Ani hipotansiyondan önce hipoksemi saptanması tanı için gereklidir.',d:false,n:'Hemodinamik bozulma oksijen satürasyonundaki düşüşten önce gelişebilir. [[K7 s. 1119]]'},
    {t:'Pulmoner ölü boşluk arttıkça soluk sonu karbondioksit basıncı düşebilir.',d:true,n:'Perfüzyonu azalan alveoller ventile edilmeyi sürdürür. [[K7 s. 1118–1120]]'},
    {t:'Transözofageal ekokardiyografi atriyumlar arası hava geçişini gösterebilir.',d:true,n:'Patent foramen ovaleden kabarcıkların geçişi ve kalp işlevi izlenebilir. [[K7 s. 1120]]'},
    {t:'Değirmen çarkı üfürümü geç bir bulgudur.',d:true,n:'Doppler sinyali ve ekspirasyon gazlarındaki değişimler bu üfürümden önce tanıya götürebilir. [[K7 s. 1120]]'},
    {t:'Sağdan sola şantı olan hastada normal transatriyal basınç farkının tersine dönmesi paradoksal emboliyi kolaylaştırır.',d:true,n:'Sağ atriyum basıncının sol atriyumu aşması sağdan sola geçişi destekler. [[K7 s. 1119]]'}
  ]
};

const KL08A_NAV = [
  ['basinc','Basınç ve ödem'],['tedavi','Basınç tedavisi'],['kitle','Kitleyi değerlendirme'],['induksiyon','İndüksiyon'],
  ['idame','İdame ve uyanma'],['arka','Arka çukur'],['hava','Venöz hava'],['kateter','Kateter ve tanı'],
  ['mudahale','Embolide müdahale'],['stereo','Stereotaksi'],['p1','Part I'],['p2','Part II'],['ozet','Özet']
];
// Şema açıklamaları, etkileşim kurulmadan önce de okunabilir.
const KL08A_SEMALAR = {
  basinc: [
    ['Basınç','İKB >30 mmHg','Kan akımında azalma','İntrakraniyal basınç 30 mmHg’yi geçince beyne ulaşan kan giderek azalır ve doku iskemisi gelişir. [[K7 s. 1108]]'],
    ['Doku yanıtı','İskemik doku','Hücrede su birikimi','İskemik hücre sodyumu dışarı atma yetisini kaybettiğinde su hücrede birikir, şişen dokunun hacmi artar. [[K7 s. 1109]]'],
    ['Geri besleme','Ödem artışı','İKB yeniden yükselir','Artan ödem intrakraniyal basıncı daha da yükseltir, kan akımındaki azalma ve iskemi derinleşir. [[K7 s. 1108]]'],
    ['Sonuç','Süren iskemi ve asidoz','Vazomotor paralizi','İlk dönemdeki otoregülatuvar yanıt ağır iskemi ve asidoz sürdükçe kaybolur, damar yatağı akımı düzenleme yetisini yitirir. [[K7 s. 1109]]']
  ],
  tedavi: [
    ['Tümör ödemi','Bariyer hasarı','Deksametazon','Plazma benzeri sıvının dokuya geçtiği tümör ödeminde steroid yararlı olabilir, kan glukozundaki artış tedavi sırasında izlenir. [[K7 s. 1109]]'],
    ['Herniasyon yakın','PaCO₂ 30–33 mmHg','Serebral kan hacmi ↓','Diğer tedaviler hazırlanırken ventilasyonu artırmak basıncı hızla düşürebilir, ancak serebral vazokonstriksiyonun bedeli daha az kan akımı olabilir. [[K7 s. 1109–1110]]'],
    ['Ozmotik tedavi','Mannitol','Normal dokudan su çıkışı','Basınçtaki hızlı düşüşü sağlayan suyun başlıca kaynağı normal beyin dokusudur, damar içi hacimde erken artış beklenebilir. [[K7 s. 1109–1110]]'],
    ['BOS tıkanıklığı','Dördüncü ventriküle bası','Ventrikülostomi','Akımı kesen arka çukur kitlesinde basıncı azaltmak için genel anestezi verilmeden önce lokal anestezi altında BOS boşaltılabilir. [[K7 s. 1116]]']
  ],
  kitle: [
    ['Hemisfer','Supratentoryal kitle','Nöbet · hemipleji · afazi','Bir nöbet, tek taraflı motor kayıp veya afazi ile başvuru kitlenin tentoryum üzerinde yer alabileceğini düşündürür. [[K7 s. 1111]]'],
    ['Serebellum','Serebellar işlev kaybı','Ataksi · nistagmus · dizartri','İnfratentoryal bir kitlenin oluşturduğu ataksiye nistagmus veya konuşmanın artikülasyonunda bozulma eşlik edebilir. [[K7 s. 1111]]'],
    ['Beyin sapı','Beyin sapına bası','Kraniyal sinir felci','Kraniyal sinir felcine bilinç veya solunum düzenindeki değişikliklerin eşlik etmesi arka çukur kitlesinin beyin sapına basısını düşündürür. [[K7 s. 1111]]']
  ],
  induksiyon: [
    ['Hipertansiyon','Serebral kan hacmi ↑','İKB ↑ ve ödem ↑','Entübasyonla yükselen arter basıncı serebral kan hacmini artırabilir, hipertansiyon sürerse İKB artışı perfüzyon basıncını düşürebilir. [[K7 s. 1113]]'],
    ['Hipotansiyon','Arter basıncı ↓','Perfüzyon basıncı ↓','İndüksiyon sonrası arter basıncının aşırı düşmesi de beyin perfüzyonunu bozabilir, vazopresör gereksinimi küçük dozlarla karşılanır. [[K7 s. 1113–1114]]'],
    ['Öksürme','Tüpe karşı ıkınma','Ani İKB artışı','Ventilasyonu kolaylaştıran nöromüsküler bloker ıkınma ve öksürmeye bağlı ani basınç artışlarının önlenmesine de yardım eder. [[K7 s. 1113]]']
  ],
  uyanma: [
    ['Cilt kapanışı','Baş hâlâ sabit','Hareketi önle','Cilt kapanırken spontan solunum başlayabilir, ancak çivilerle sabitlenmiş başın tüpe karşı hareketle zorlanması servikal veya kraniyal yaralanmaya neden olabilir. [[K7 s. 1115]]'],
    ['Tam erişim','Pansuman ve masanın dönüşü','Anesteziyi sonlandır','Pansuman yapılıp masa geri döndüğünde hastaya yeniden tam erişim sağlanır, anestezikler kesilir ve kas bloğu geri döndürülür. [[K7 s. 1115]]'],
    ['Beklenen yanıt','Hızlı uyanma','Nörolojik muayene','Elektif girişimlerin çoğunda ameliyathanede ekstübasyon mümkündür, entübe bırakılan hastada ise ajitasyon sedasyonla önlenir. [[K7 s. 1115]]'],
    ['Geciken yanıt','İlaç · metabolizma · hasar','Gerekirse acil görüntüleme','Ajanların etkisi veya metabolik bozukluk yanında yeni nörolojik hasar değerlendirilir, bazı hastalarda gecikmeden yeniden cerrahi girişim gerekir. [[K7 s. 1115]]']
  ],
  hava: [
    ['Küçük giriş','Venöz hava','Akciğerde tutulma ve emilim','Venöz sisteme giren sınırlı miktardaki hava çoğu hastada akciğer dolaşımında tutulur ve zaman içinde emilir. [[K7 s. 1118]]'],
    ['Hızlı giriş','Pulmoner arter basıncı ↑','Sağ ventrikül art yükü ↑','Giren hava pulmoner temizlenmeyi aştığında sağ ventrikül artan yüke karşı çalışır ve sonunda kalp debisi düşer. [[K7 s. 1118]]'],
    ['Çıkış tıkanması','Sağ kalpte büyük hava yükü','Ani dolaşım durması','Kalp içindeki büyük hava hacmi kapak işlevlerini bozup sağ ventrikülün çıkış yolunu tıkayarak ani arreste yol açabilir. [[K7 s. 1119]]'],
    ['Sağdan sola şant','Sağ atriyum → PFO','Arteriyel dolaşım','Basınç farkı sağdan sola geçişi destekliyorsa hava akciğer filtresini aşarak koroner veya serebral dolaşıma ulaşabilir. [[K7 s. 1118–1119]]']
  ],
  mudahale: [
    ['Alan','Cerrahı hemen uyar','Giriş yerini kapat','Cerrahın alanı salinle doldurması veya ıslak gazla tamponlaması, kemik kenarlarını mumla kapatması yeni hava girişini sınırlar. [[K7 s. 1120]]'],
    ['Oksijen','N₂O varsa kes','%100 oksijenle ventile et','Kabarcık hacmini artırabilen N₂O kesilir ve hasta yalnız oksijenle ventile edilir. [[K7 s. 1118]] [[K7 s. 1120]]'],
    ['Aspirasyon','Santral kateter varsa','Havayı aspire et','Önceden uygun konuma yerleştirilmiş kateterden hava geri alınmaya çalışılır, bu manevranın sonuca etkisine ilişkin kanıt sınırlıdır. [[K7 s. 1119–1120]]'],
    ['Hacim','İntravenöz sıvı','Santral venöz basınç ↑','Damar içi hacmin artırılmasıyla açık venlere hava girişini kolaylaştıran düşük venöz basıncın yükseltilmesi amaçlanır. [[K7 s. 1118]] [[K7 s. 1120]]'],
    ['Basınç','Hipotansiyon','Vazopresör','Sıvı tedavisi venöz dolumu artırmayı hedeflerken hipotansiyon için vazopresörle arter basıncı desteklenir. [[K7 s. 1120]]'],
    ['Juguler bası','İki taraflı juguler bası','Giriş yerinden geri kanama','İntrakraniyal venöz basınçtaki artış hava girişini yavaşlatabilir, açıklıktan geriye gelen kan cerrahın kaynağı görmesine yardımcı olabilir. [[K7 s. 1120]]'],
    ['PEEP','Venöz basınç artışı','PFO varsa şant riski','PEEP ile serebral venöz basıncı yükseltmek önerilmiş olsa da atriyumlar arası farkın tersine dönmesi paradoksal emboliye yol açabilir. [[K7 s. 1120]]'],
    ['Yanıt yok','Önlemler yetersiz','Baş aşağı ve hızlı kapanış','Hava girişi ve dolaşım sorunu önceki önlemlerle kontrol edilemiyorsa baş aşağı pozisyon verilir, cerrahi yara hızla kapatılır. [[K7 s. 1121]]'],
    ['Arrest','Dolaşım durması sürüyor','Sırtüstü ileri yaşam desteği','Dolaşım durması devam ediyorsa resüsitasyon için hastayı sırtüstü çevirip ileri kardiyak yaşam desteği algoritmalarını uygulamak gerekir. [[K7 s. 1121]]']
  ],
  stereo: [
    ['Açılış','Ağrılı cerrahi evre','Hasta uykuda','Uyut–uyandır–uyut yaklaşımında açılış anestezi altında yapılabilir, saçlı deriye lokal anestezik uygulanması uyanık evrenin yürütülmesini kolaylaştırır. [[K7 s. 1121]]'],
    ['Haritalama','Hasta uyanık','Konuşma işlevini sına','Kritik konuşma alanlarını ayırt etmek için cerrahın kortikal haritalaması sırasında hastanın uyanık olması ve teste katılması gerekir. [[K7 s. 1121]]'],
    ['Kapanış','Ağrılı kapanış evresi','Hasta yeniden uykuda','Kapanış için hasta tekrar uyutulur, uykudaki dönemlerde hava yolu yönetimini kolaylaştırmak üzere laringeal maske kullanılabilir. [[K7 s. 1121]]']
  ]
};
const KL08A_RESIMLER = {
  oturus: [
    [185,77,'Baş tutucu','Baş üç noktalı tutucuya sabitlenir, boyna aşırı fleksiyon verilmesi venöz tıkanma yoluyla üst hava yolunda şişmeye neden olabilir. [[K7 s. 1117]]'],
    [220,310,'Sırt desteği','Sırt desteği yatayla 60° açı yapacak biçimde yükseltildiğinde hasta yarı oturur konumdadır. [[K7 s. 1117]]'],
    [435,251,'Eller','Kollar gövdenin yanında tutulur ve eller kucağa yerleştirilir, dirseklerdeki bası noktaları korunur. [[K7 s. 1117]]'],
    [622,168,'Diz','Alt ekstremiteler yükseltilir ve dizler fleksiyonda tutulur, topuklar basıdan korunacak biçimde desteklenir. [[K7 s. 1117]]']
  ],
  kateter: [
    [537,140,'Superior vena kava','Aspirasyon için çok delikli kateter önceden yerleştirilir, hedef bölge superior vena kavanın sağ atriyuma açıldığı yerdir. [[K7 s. 1107]]'],
    [508,219,'Kateter delikleri','Bileşkede bulunan çok delikli kateter, venöz dolaşıma giren havanın geri alınması için en uygun konumu sağlar. [[K7 s. 1119]]'],
    [509,288,'Kavoatriyal bileşke','Salin dolu kateter V derivasyonu olarak kullanıldığında bileşkede P dalgasının bifazik görünümü en belirgindir. [[K7 s. 1119]]'],
    [614,466,'Sağ atriyum','Kateter kalp içine daha fazla ilerletilirse P dalgası bifazik görünümünü kaybedip tek yönlü hale gelir. [[K7 s. 1119]]']
  ],
  kateter_res: [
    [375,260,'Superior vena kava','Santral kateter superior vena kavadan ilerletilir; hedef bölge damarın sağ atriyuma açıldığı bileşkedir. [[K7 s. 1107]]'],
    [357,690,'Çok delikli kateter ucu','Çok delikli uç kavoatriyal bileşkeye yerleştirildiğinde venöz havanın aspirasyonu için en iyi konumu verir. [[K7 s. 1107]] [[K7 s. 1119]]'],
    [330,610,'Kavoatriyal bileşke','Salin dolu kateter EKG’de V derivasyonu olarak kullanıldığında bileşkede en belirgin bifazik P dalgası izlenir. [[K7 s. 1119]]'],
    [290,860,'Sağ atriyum','Kateter sağ atriyum içine fazla ilerlerse P dalgası bifazik biçimini yitirip tek yönlü hale gelir. [[K7 s. 1119]]'],
    [525,1185,'Triküspit kapak ve sağ ventrikül','Uç çok ileri giderse basınç trasesi sağ ventrikül veya pulmoner arter dalgası verir, ancak bileşkeyi göstermez. [[K7 s. 1119]]']
  ],
  doppler: [
    [514,348,'Sternum','Önden bakarken probun yerini hastanın sternumuna göre belirleyin, tipik dinleme noktası sternumun sağındadır. [[K7 s. 1120]]'],
    [421,507,'Doppler probu','Sağ atriyum üzerinde, genellikle üçüncü ile altıncı kaburga arasından alınan düzenli akım sesini aralıklı uğultunun kesmesi hava girişini düşündürür. [[K7 s. 1120]]']
  ]
};
const KL08A_DIP = {
  basinc:'Kesit ve SKA eğrisi şematiktir; eşikler 15 ve 30 mmHg. [[K7 s. 1108]]',
  tedavi:'Hacim çubuğu ve basınç göstergesi şematiktir; doz ve hedefler kitaptandır. [[K7 s. 1109–1110]]',
  kitle:'Orta hat sagital kesit, şematik. [[K7 s. 1111]]',
  induksiyon:'Basınç değerleri şematiktir; SPB = OAB − İKB. [[K7 s. 1113–1114]]',
  uyanma:'Uçucu ajan eğrisi şematiktir; eşik 0,2 MAK. [[K7 s. 1115]]',
  hava:'Dolaşım şeması; kabarcık boyutları şematiktir. [[K7 s. 1118–1120]]',
  kateter:'Kateter ucunu kaydırın; P dalgası biçimleri şematiktir. [[K7 s. 1119]]',
  mudahale:'Kitaptaki dokuz adımlık tedavi sırası karar noktalarıyla gösterilmiştir. [[K7 s. 1120–1121]]',
  stereo:'Zaman ekseni şematiktir. [[K7 s. 1121–1122]]'
};
function kl08aSekil(ad, baslik) {
  return '<div class="viz"><div class="viz-head"><h3>'+baslik+'</h3></div><div data-viz="kl08a_'+ad+'">'+(KL08A_SEMALAR[ad] || KL08A_RESIMLER[ad]).map(row=>'<p><b>'+(KL08A_SEMALAR[ad] ? row[0] : row[2])+'.</b> '+row[3]+'</p>').join('')+'</div><p class="viz-cap" aria-live="polite"></p>'+(KL08A_DIP[ad] ? '<p class="viz-foot">'+KL08A_DIP[ad]+'</p>' : '')+'</div>';
}
SAYFALAR['dersler/klinik/08a'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 8 · Ders 08a',
  baslik:'İntrakraniyal hipertansiyon, supratentoryal kitleler ve arka çukur cerrahisi',
  lede:'Bir kitle beyin perfüzyonunu nasıl tehdit eder? Oturur kraniyotomide soluk sonu karbondioksit aniden düşerse hangi bulguyu arar, cerrahtan ne istersiniz?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL08A_NAV.map(([id,ad])=>'<button type="button" data-scroll="kl08a-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl08a-basinc"><h2>Basınç ne zaman iskemiye dönüşür?</h2>
<p class="intro">İntrakraniyal basıncın (İKB) sürekli 15 mmHg üzerinde kalması intrakraniyal hipertansiyon olarak tanımlanır. [[K7 s. 1108]]</p>
${kl08aSekil('basinc','İskemi döngüsünü izleyin')}
<p>Kafatasında büyüyen doku veya sıvı kitlesi, venöz sinüse basan çökme kırığı, beyin omurilik sıvısının (BOS) yetersiz emilimi ya da serebral kan hacminin artması basıncı yükseltebilir. [[K7 s. 1108]] Sistemik bir bozukluk da beyin ödemi üzerinden aynı sonucu doğurabilir. [[K7 s. 1108]]</p>
<p>Tek bir lezyon birkaç mekanizmayı birleştirebilir. [[K7 s. 1108]] Arka çukur tümörü yer kaplar, çevresinde ödem gelişir ve dördüncü ventriküle basarak BOS çıkışını engellerse obstrüktif hidrosefali de eklenir. [[K7 s. 1108]] <a href="#/dersler/fizyoloji/46">BOS dolaşımını gözden geçirin →</a></p>
<p>Başlangıçta yakınma olmayabilir. [[K7 s. 1108]] Zamanla baş ağrısı, bulantı, kusma, papilödem, fokal nörolojik kayıp ve bilinç değişikliği ortaya çıkabilir. [[K7 s. 1108]] İKB 30 mmHg’yi aştığında serebral kan akımı giderek azalır, iskemi ödemi, ödem de basınç artışını besler. [[K7 s. 1108]] Döngü kırılamazsa ilerleyici nörolojik hasar veya herniasyon ölümle sonuçlanabilir. [[K7 s. 1108]]</p>
<p><b>Plato dalgasını tanıyın.</b> İKB’nin 1–15 dakika süren ani yükselmelerine arter basıncında dönemsel artış ve refleks bradikardi eşlik edebilir (Cushing yanıtı). [[K7 s. 1108–1109]] İskemiye karşı otoregülasyon dönemsel olarak serebral damar direncini düşürür ve arter basıncını yükseltir. [[K7 s. 1109]] Ağır iskemi ve asidoz sonunda otoregülasyonu ortadan kaldırır (vazomotor paralizi). [[K7 s. 1109]]</p>
<h3>Beyinde su nerede birikiyor?</h3>
<ul><li><b>Vazojenik.</b> En sık mekanizma kan–beyin bariyerinin bozulmasıdır, plazmaya benzer sıvı beyin dokusuna geçer. [[K7 s. 1109]] Arter basıncındaki artış bu geçişi artırır. [[K7 s. 1109]] Mekanik travma, yüksek irtifa, inflamatuvar lezyon, tümör, hipertansiyon ve enfarkt nedenler arasındadır. [[K7 s. 1109]]</li>
<li><b>Sitotoksik.</b> Hipoksemi veya iskemi gibi metabolik hasarlarda hücre sodyumu aktif olarak dışarı atamaz ve giderek şişer. [[K7 s. 1109]]</li>
<li><b>İnterstisyel.</b> Obstrüktif hidrosefalide BOS beyin interstisyumuna geçer. [[K7 s. 1109]]</li>
<li><b>Ozmotik.</b> Serum ozmolalitesinin akut düşüşü suyu hücre içine çeker, su intoksikasyonunda ödem bu yolla gelişebilir. [[K7 s. 1109]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08a-tedavi"><h2>Basıncı düşürürken nedeni tedavi etmek</h2>
<p class="intro">Ödem ve basınç artışında öncelik metabolik bozukluğu düzeltmek ve endikasyon varsa cerrahi girişimi yapmaktır. [[K7 s. 1109]]</p>
${kl08aSekil('tedavi','Klinik duruma göre geçici girişimi seçin')}
<ul><li><b>Tümör çevresinde ödem.</b> Özellikle tümöre bağlı vazojenik ödem sıklıkla deksametazona yanıt verirken travmatik vazojenik ödemde bu yanıt genellikle görülmez. [[K7 s. 1109]] Kortikosteroid alan hastada glukoz sık ölçülür, gerekirse insülin infüzyonuyla kontrol edilir. [[K7 s. 1109]]</li>
<li><b>Yakın herniasyon tehlikesi.</b> Diğer girişimler başlatılırken orta derecede hiperventilasyon, PaCO₂’yi 30–33 mmHg düzeyine indirerek serebral kan akımını, kan hacmini ve İKB’yi akut olarak azaltır. [[K7 s. 1109–1110]] Vazokonstriksiyon iskemiyi ağırlaştırabileceğinden bu yaklaşım akut tehlike dönemine ayrılır. [[K7 s. 1109–1110]]</li>
<li><b>Ozmotik diürez.</b> Kesin tedaviye kadar kazanılan basınç düşüşü geçicidir ve başlıca normal beyin dokusundaki hücrelerden su çekilmesine bağlıdır. [[K7 s. 1109]] Mannitolün 0,25–1 g/kg dozu intrakraniyal sıvı hacmini ve basıncı hızla düşürebilir. [[K7 s. 1110]] Etkiyi büyük ölçüde serum ozmolalitesi belirler, genellikle istenen aralık 300–315 mOsm/L’dir. [[K7 s. 1110]]</li>
<li><b>Hipertonik salin.</b> Ödem ve İKB’yi azaltmak için bazen %3 NaCl kullanılır. [[K7 s. 1110]] Hiponatremide ozmotik demiyelinizasyon (santral pontin miyelinoliz) riski nedeniyle uygulamada dikkat gerekir, serum sodyumu ve ozmolalitesi sık izlenir. [[K7 s. 1110]]</li></ul>
<h3>Mannitol kararını değiştiren bulgular</h3>
<ul><li>Hafif vazodilatasyon geçici hipotansiyon yapabilir. [[K7 s. 1110]] Başlıca sakınca damar içi hacmin önce artmasıdır, kalp veya böbrek işlevi sınırda olan hastada akciğer ödemi gelişebilir. [[K7 s. 1110]]</li>
<li>Anevrizma, arteriyovenöz malformasyon (AVM) veya intrakraniyal kanamada kraniyum açılıncaya kadar genellikle mannitolden kaçınılır. [[K7 s. 1110]] Çevredeki normal doku küçüldüğünde hematom genişleyebilir. [[K7 s. 1110]]</li>
<li>Yaşlı hastada hızlı ozmotik diürez, sagittal sinüse açılan kırılgan köprü venlerini yırtarak bazen subdural hematoma yol açar. [[K7 s. 1110]] Ozmotik ajanların ardından beyin ödemi yeniden artabilir. [[K7 s. 1110]]</li></ul>
<p>Travmatik beyin hasarında başın yükseltilmesi, ventrikülostomiden BOS drenajı ve barbitüratla metabolik baskılama diğer seçeneklerdir. [[K7 s. 1110]] Travma sonrası İKB sürekli 25 mmHg üzerinde kaldığında dekompresif kraniyektominin mortaliteyi azalttığı gösterilmiştir. [[K7 s. 1110]]</p>
<aside class="note plain"><b>Nöroşirürjide iki dolaşım uyarısı</b><p>Kafa travmasında sistolik arter basıncının 80 mmHg altında olması kötü sonuçla ilişkilidir, hipotansiyonun düzeltilmesi ve kanamanın kontrolü görüntüleme ve kesin cerrahiden önce gelir. [[K7 s. 1108]] Torakal veya lomber omurga girişiminde komşu büyük damar hasarı ani, masif kan kaybına yol açabilir. [[K7 s. 1108]]</p><a href="#/dersler/klinik/08b">Kafa travmasında anestezi</a> · <a href="#/dersler/klinik/08c">Omurga cerrahisi</a></aside></section>

<section class="wrap blk ders-sec" id="kl08a-kitle"><h2>Kitleyi görüntü, muayene ve ilaç öyküsüyle değerlendirin</h2>
<p class="intro">Aynı büyüklükte iki kitlenin farklı bulgular vermesini büyüme hızı, yerleşim ve intrakraniyal basınç açıklayabilir. [[K7 s. 1107]]</p>
${kl08aSekil('kitle','Yerleşime göre hangi işlev etkilenir?')}
<p>Yavaş büyüyen kitle büyük boyuta ulaştığı halde uzun süre sessiz kalabilirken hızlı büyüyen kitle henüz küçükken belirti verebilir. [[K7 s. 1111]] Baş ağrısı, nöbet, genel bilişsel gerileme, belirli bir nörolojik işlevin bozulması veya fokal kayıp ilk bulgu olabilir. [[K7 s. 1111]]</p>
<ul><li><b>Köken.</b> Kitle doğumsal, neoplastik (benign veya malign), enfeksiyöz (apse veya kist) ya da vasküler (hematom veya AVM) olabilir. [[K7 s. 1110]]</li>
<li><b>Primer tümör.</b> Glial kökenlilere astrositom, oligodendrogliom ve glioblastom, ependim hücrelerinden gelişenlere ependimom örnektir. [[K7 s. 1110]] Destek dokularından menenjiyom, schwannom ve koroid pleksus papillomu gelişebilir. [[K7 s. 1110–1111]] Çocukluk çağı örnekleri medulloblastom, nöroblastom ve astrositomdur. [[K7 s. 1111]]</li>
<li><b>Yerleşim.</b> Supratentoryal kitle nöbet, hemipleji veya afaziyle belirti verebilir. [[K7 s. 1111]] İnfratentoryal yerleşimde ataksi, nistagmus ve dizartri serebellar işlev bozukluğunu, kraniyal sinir felci, bilinç değişikliği ve anormal solunum beyin sapı basısını düşündürür. [[K7 s. 1111]]</li></ul>
<h3>Ameliyathaneye hangi bilgiyi taşırsınız?</h3>
<ul><li><b>Görüntünün zamanı.</b> BT veya MR’da beyin ödemi, 0,5 cm’den fazla orta hat kayması, ventriküllerde yer değiştirme ya da bası aranır. [[K7 s. 1107]] Görüntü çoğu kez deksametazon başlamadan önce alınmıştır, tedavi gören hastada ameliyathaneye geldiğinde kitle etkisi hafiflemiş olabilir. [[K7 s. 1111]]</li>
<li><b>Başlangıç muayenesi.</b> Bilinç ve bilişsel durumu, mevcut duyu kayıplarını ve motor defisitleri kaydedin. [[K7 s. 1111]]</li>
<li><b>İlaçlar ve laboratuvar.</b> Kortikosteroid, diüretik ve antikonvülzan kullanımını sorgulayın. [[K7 s. 1111]] Steroide bağlı hiperglisemi, diüretiğe bağlı elektrolit bozukluğu ve uygunsuz antidiüretik hormon salgısı yönünden değerlendirin. [[K7 s. 1111]] Özellikle nöbet kontrolü yetersizse antikonvülzanın kan düzeyi ölçülebilir. [[K7 s. 1111]]</li>
<li><b>Premedikasyon.</b> Kortikosteroid ve antikonvülzanları cerrahiye kadar sürdürün. [[K7 s. 1112]] Özellikle İKB artışından şüpheleniliyorsa sedatif veya opioid premedikasyondan kaçının, solunum depresyonuna bağlı hiperkapni basıncı yükseltir. [[K7 s. 1112]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl08a-induksiyon"><h2>İndüksiyon ve entübasyonda perfüzyonu korumak</h2>
<p class="intro">Basınç–hacim ilişkisi bozulmuş hastada hedef, İKB’yi yükseltmeden ve serebral kan akımını azaltmadan anestezi ve trakeal entübasyon sağlamaktır. [[K7 s. 1113]]</p>
${kl08aSekil('induksiyon','Arter basıncı değişince hangi risk öne çıkar?')}
<h3>Monitörü ne için kuruyorsunuz?</h3>
<ul><li><b>Arter hattı.</b> Standart monitörlere çoğu hastada invaziv arter basıncı izlemi ve mesane kateteri eklenir. [[K7 s. 1112]] Sürekli basınç ölçümü indüksiyon, pozisyon verme ve cerrahi manipülasyon sırasındaki hızlı değişimlere müdahaleyi yönlendirir. [[K7 s. 1112]] Yazarlar serebral perfüzyon basıncını değerlendirmek için transdüseri Willis poligonuna yakın olan dış kulak yolu hizasında sıfırlar ve seçilen düzeyi kaydeder. [[K7 s. 1112]]</li>
<li><b>Ventilasyon.</b> PaCO₂’nin hassas kontrolü için arter kan gazı alınır ve arteriyel ölçümle soluk sonu CO₂ arasındaki fark belirlenir. [[K7 s. 1112]] Yalnız kapnografiye dayanmak bu farkı gözden kaçırır. [[K7 s. 1112]]</li>
<li><b>Hacim ve sıcaklık.</b> Vazoaktif ilaç gereken hastada santral venöz erişim ve basınç izlemi düşünülebilir. [[K7 s. 1112]] Uzun girişim ve diüretik kullanımı sırasında mesane kateteri idrar çıkışıyla sıvı tedavisini yönlendirir, ayrıca çekirdek sıcaklığın ölçülmesine olanak verir. [[K7 s. 1112]]</li>
<li><b>Sinir ve kas.</b> Hemiparezide paretik tarafta seğirme yanıtı bloğa alışılmadık ölçüde dirençli olabilir, nöromüsküler işlev sağlam taraftan izlenir. [[K7 s. 1112]] Büyük hipofiz tümörlerinin rezeksiyonunda görsel uyarılmış potansiyeller optik sinir hasarını önlemeye yardımcı olabilir. [[K7 s. 1112]]</li>
<li><b>İntrakraniyal basınç.</b> Nöroşirürji ekibinin yerleştirdiği ventriküler, intraparenkimal veya subdural sensör perioperatif tedaviyi yönlendirebilir. [[K7 s. 1112]] İKB ve arter transdüserleri aynı düzeyde sıfırlanır, bu düzey genellikle dış kulak yoludur. [[K7 s. 1112–1113]] Ventrikülostomi ayrıca BOS boşaltarak basıncı azaltır. [[K7 s. 1113]]</li></ul>
<h3>İndüksiyondan dura açılıncaya kadar</h3>
<p>Ozmotik diürez veya ventrikülostomiden küçük hacimlerde BOS alınması, indüksiyondan önce intrakraniyal basınç–hacim ilişkisini iyileştirebilir. [[K7 s. 1113]] Hipertansiyon serebral kan hacmini ve ödemi artırır, sürerse İKB belirgin yükselir, perfüzyon basıncı düşer ve herniasyon riski doğar. [[K7 s. 1113]] Arter basıncının aşırı düşmesi de perfüzyonu tehlikeye atar. [[K7 s. 1113]]</p>
<ul><li>Sık kullanılan indüksiyon ajanları propofol ve etomidattır, ajan verildikten sonra kontrollü ventilasyona geçilir. [[K7 s. 1113]] Nöromüsküler bloker ventilasyonu kolaylaştırır ve İKB’yi hızla yükseltebilen ıkınma ile öksürmeyi önler. [[K7 s. 1113]]</li>
<li>Propofolle birlikte intravenöz opioid özellikle genç hastada sempatik yanıtı azaltır. [[K7 s. 1113]] Yüzeyel anestezide entübasyona bağlı taşikardiyi önlemek için K7 esmolol dozunu 0,5–1,0 mcg/kg olarak verir. [[K7 s. 1113]]</li>
<li>Seçimi hastanın yanıtı ve eşlik eden hastalıklar belirler. [[K7 s. 1113]] Özellikle yeterli anestezi derinliğine ulaşmadan entübasyona girişilirse süksinilkolin teorik olarak İKB’yi artırabilir. [[K7 s. 1113]] Kitap hızlı seri indüksiyonda veya zor hava yolu kaygısı varsa süksinilkolini tercih eder, çünkü hipoksemi ve hiperkapninin zararı daha büyüktür. [[K7 s. 1113]]</li>
<li>Hipertansiyonda β₁-bloker verilebilir ya da ek propofolle anestezi derinleştirilebilir. [[K7 s. 1113]] Düşük konsantrasyonda uçucu ajan da kullanılabilir, serebral otoregülasyonu en iyi koruyan ve sınırlı vazodilatasyon yapan sevofluran yüksek İKB’de tercih edilebilir. [[K7 s. 1113]]</li>
<li>Nikardipin, nitroprussid, nitrogliserin ve hidralazin serebral kan hacmini ve İKB’yi olumsuz etkileyebildiğinden dura açılıncaya dek bu vazodilatörlerden kaçınılır. [[K7 s. 1113–1114]] Hipotansiyonda genellikle fenilefrin gibi bir vazopresör küçük, art arda dozlarla verilir. [[K7 s. 1114]]</li></ul>
<aside class="note plain"><b>Atlas notu.</b><p>Kitap esmolol dozunu 0,5–1,0 mcg/kg yazar; bu birim baskı hatasıdır, entübasyon yanıtı için kullanılan intravenöz bolus 0,5–1,0 mg/kg’dır.</p></aside></section>

<section class="wrap blk ders-sec" id="kl08a-idame"><h2>Baş sabitken idame ve güvenli uyanma</h2>
<p class="intro">Cerrahi örtüler serildikten sonra hava yoluna erişim zorlaşır, ameliyat sonunda ise sabitlenmiş başı oynatmadan nörolojik değerlendirmeye geçmek gerekir. [[K7 s. 1114–1115]]</p>
${kl08aSekil('uyanma','Kapanıştan nörolojik muayeneye')}
<p>Frontal, temporal ve pariyetooksipital kraniyotomi sırtüstü yapılır. [[K7 s. 1114]] Başın 15–30° yükseltilmesi venöz ve BOS drenajını kolaylaştırır, cerrahi görüş için baş yana çevrilebilir. [[K7 s. 1114]] Pozisyondan önce ve sonra tüp yerini oskültasyonla doğrulayın ve solunum devresinin bütün bağlantılarını kontrol edin. [[K7 s. 1114]] Masa sıklıkla anestezistten 90° veya 180° uzağa döndürülür, örtüler altında ayrılan bir bağlantı fark edilmeyebilir. [[K7 s. 1114]]</p>
<ul><li><b>Anestezi derinliği.</b> İnhalasyon anestezisi, total intravenöz anestezi (TİVA) veya opioid ve intravenöz hipnotikle (çoğunlukla propofol) düşük doz inhalasyon ajanı kullanılabilir. [[K7 s. 1114]] Uyarı aralıklıdır, ancak laringoskopi ve entübasyon, Mayfield çivilerinin takılması, cilt insizyonu, dura açılması, periostun manipülasyonu ve kapanışta gereksinim artar. [[K7 s. 1114]] Nörofizyolojik izlem engel oluşturmuyorsa hareketi, tüpe karşı koymayı ve ıkınmayı önlemek için nöromüsküler blok önerilir. [[K7 s. 1114]]</li>
<li><b>Erken muayene.</b> Remifentanil ve propofolle TİVA hızlı uyanmayı ve hemen nörolojik değerlendirmeyi kolaylaştırır. [[K7 s. 1114]] α₂-agonist deksmedetomidinden uyanık kraniyotomide ve genel anestezi altında benzer amaçla yararlanılabilir. [[K7 s. 1114]]</li>
<li><b>Ventilasyon.</b> İdamede normokarbi korunur, daha düşük PaCO₂’nin yararı azdır ve serebral iskemiyle, hemoglobinden oksijen ayrılmasının güçleşmesiyle ilişkili olabilir. [[K7 s. 1114]] Düşük solunum sayısı ve büyük tidal hacim ortalama hava yolu basıncını yükseltir, santral venöz basınç üzerinden İKB’yi olumsuz etkileyebilir ve akciğeri zedeleyebilir. [[K7 s. 1114]] Kitap akciğeri korumak için tidal hacmi ≤6 mL/kg önerir. [[K7 s. 1114]] Hipoksemide PEEP ve daha yüksek ortalama hava yolu basıncı gerekebilir, PEEP’in İKB üzerindeki etkisi değişkendir. [[K7 s. 1114]]</li>
<li><b>Sıvı ve dolaşım.</b> İntravenöz sıvı replasmanı için glukoz içermeyen izotonik kristalloid kullanılır. [[K7 s. 1115]] Hiperglisemi sıktır, iskemik beyin hasarını artırabileceği düşünüldüğünden ameliyattan önce düzeltilir. [[K7 s. 1115]] Örtülerin altında veya yerde önemli miktarda kan kaybı gizlenebilir. [[K7 s. 1115]] Hem düşük hem yüksek arter basıncını hızla düzeltin, ozmotik diürez altında güçleşse de övolemiyi koruyun. [[K7 s. 1115]]</li></ul>
<h3>Ekstübasyon kararı ve gecikmiş uyanma</h3>
<p>Elektif kraniyotomiden sonra çoğu hasta ameliyat sonunda ekstübe edilebilir, entübe kalacak hastaya ajitasyonu önlemek için sedasyon verilir. [[K7 s. 1115]] Cilt kapanırken spontan solunum başlayabilir, ancak tüple mücadele intrakraniyal kanamayı tetikleyebilir veya ödemi ağırlaştırabilir. [[K7 s. 1115]] Özellikle baş Mayfield çivileriyle sabitken hareket boyun veya kafatası yaralanmasına neden olabilir. [[K7 s. 1115]]</p>
<p>Pansuman tamamlanıp masa ilk konumuna döndüğünde ve hastaya tam erişim sağlandığında anestezikleri kesin, nöromüsküler bloğu geri döndürün. [[K7 s. 1115]] Hızlı uyanma beklenir ve erken muayeneyi mümkün kılar. [[K7 s. 1115]] Gecikmede opioid veya sedatif fazlalığı, soluk sonu uçucu ajan düzeyinin 0,2 minimum alveoler konsantrasyonun (MAK) üzerinde kalması, metabolik bozukluk ve perioperatif nörolojik hasar düşünülür. [[K7 s. 1115]]</p>
<p>Beklenen yanıt alınmıyorsa hasta ameliyathaneden doğrudan görüntülemeye gidebilir, acil yeniden eksplorasyon gerekebilir. [[K7 s. 1115]] Çoğu hasta yakın izlem için yoğun bakıma alınır. [[K7 s. 1115]]</p></section>

<section class="wrap blk ders-sec" id="kl08a-arka"><h2>Arka çukurda pozisyon, beyin sapı ve BOS kaybı</h2>
<p class="intro">Arka çukur cerrahisinde obstrüktif hidrosefali, beyin sapı hasarı ve pnömosefaliye, oturur pozisyonda postüral hipotansiyon ve artmış venöz hava embolisi riski eklenir. [[K7 s. 1116]]</p>
${kl08aSekil('oturus','Yarı oturur hastada destekleri bulun')}
<p>Çoğu arka çukur eksplorasyonu modifiye lateral veya yüzüstü pozisyonda yapılabilir, bazı cerrahlar oturur pozisyonu tercih eder. [[K7 s. 1116–1117]] Standart oturuşta sırt yataya göre 60° yükseltilir, dizler fleksiyonda ve bacaklar yukarıdadır. [[K7 s. 1117]] Boyun fleksiyondayken baş üç noktalı tutucuyla sabitlenir, kollar yanda ve eller kucaktadır. [[K7 s. 1117]]</p>
<ul><li><b>Bası ve boyun.</b> Dirsek, iskial çıkıntı, topuk ve alın gibi bası noktalarını destekleyin. [[K7 s. 1117]] Aşırı boyun fleksiyonu venöz akımı engelleyerek üst hava yolu ödemine, nadiren servikal kord basısıyla kuadriplejiye yol açabilir. [[K7 s. 1117]] Önceden bulunan servikal kanal darlığı muhtemelen kord hasarına yatkınlığı artırır. [[K7 s. 1117]]</li>
<li><b>Hidrosefali.</b> Dördüncü ventrikül veya Sylvius akuaduktu düzeyinde küçük bir kitle bile BOS akımını tıkayarak İKB’yi belirgin yükseltebilir. [[K7 s. 1116]] Böyle bir durumda genel anestezi indüksiyonundan önce sıklıkla lokal anestezi altında ventrikülostomiyle basınç düşürülür. [[K7 s. 1116]]</li>
<li><b>Beyin sapı.</b> Doğrudan travma, retraksiyon veya başka bir nedenle kanlanmanın kesilmesi dolaşım ve solunum merkezlerine, kraniyal sinirlere ya da çekirdeklerine zarar verebilir. [[K7 s. 1116]] Solunum merkezi hasarına hemen her zaman dolaşım değişikliği eşlik ettiği bildirilir, ani basınç, kalp hızı veya ritim değişikliğini cerraha iletin. [[K7 s. 1116]] Dördüncü ventrikül tabanında nadiren dolaşımsal ön belirti olmadan izole solunum merkezi hasarı gelişebilir. [[K7 s. 1116]]</li>
<li><b>Sinir izlemi.</b> Akustik nörinom rezeksiyonunda beyin sapı işitsel uyarılmış potansiyelleri sekizinci siniri korumaya yardımcı olabilir. [[K7 s. 1116]] Fasiyal siniri korumak için kullanılan elektromiyografide nöromüsküler blok kısmi olmalıdır. [[K7 s. 1116]] Ameliyat sonunda anormal solunum veya ekstübasyondan sonra hava yolunu açık tutamama beyin sapı hasarının belirtisi olabilir. [[K7 s. 1116]]</li>
<li><b>Pnömosefali.</b> Oturuşta BOS kaybedildikçe subaraknoid aralığa hava girer, serebral atrofide belirgin BOS drenajıyla beyin yüzeyinde ve lateral ventriküllerde sıvının yerini hava alabilir. [[K7 s. 1117]] Dura kapatıldıktan sonra bu havanın genişlemesi beyni sıkıştırabilir. [[K7 s. 1118]] Gecikmiş uyanma ve süren nörolojik işlev bozukluğu görülebilir, bu riskler nedeniyle oturur kraniyotomide azot protoksit (N₂O) nadiren kullanılır. [[K7 s. 1118]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl08a-hava"><h2>Venöz hava ne zaman dolaşımı bozar?</h2>
<p class="intro">Açık venin içindeki basınç atmosfer basıncından düşükse hava içeri girebilir, cerrahi yara kalpten yukarıdayken bu koşul herhangi bir işlem veya pozisyonda oluşabilir. [[K7 s. 1107]]</p>
${kl08aSekil('hava','Havanın dolaşımda izlediği yolu seçin')}
<p>Oturur kraniyotomide venöz hava embolisi sıklığı %20–40 ile diğer kraniyotomi pozisyonlarından yüksektir. [[K7 s. 1118]] Büyük serebral venöz sinüslere girilmesi riski artırır. [[K7 s. 1118]] Sonucu giren havanın hacmi, giriş hızı ve kalp içinde sağdan sola şant bulunması belirler. [[K7 s. 1118]]</p>
<ul><li><b>Pulmoner temizlenme yeterliyse.</b> Az miktardaki kabarcıklar çoğunlukla pulmoner dolaşımda tutulur ve zamanla emilir, çoğu hasta küçük miktarları tolere eder. [[K7 s. 1118]]</li>
<li><b>Giriş temizlenmeyi aşarsa.</b> Pulmoner arter basıncı giderek artar, sağ ventrikülün art yükü yükselir ve kalp debisi düşer. [[K7 s. 1118]] Kalp veya akciğer hastalığı varsa daha küçük hava miktarlarıyla belirgin hemodinamik bozulma gelişebilir. [[K7 s. 1118]] Büyük miktarda intrakardiyak hava triküspit ve pulmoner kapak işlevlerini bozabilir, sağ ventrikül çıkışını tıkayarak ani dolaşım durmasına yol açabilir. [[K7 s. 1119]]</li>
<li><b>Arteriyel tarafa geçerse.</b> Patent foramen ovale (PFO, sıklık %10–25) sağdan sola şant üzerinden paradoksal emboliye yol açabilir. [[K7 s. 1118]] Normalde sol atriyum basıncı daha yüksektir, farkın sürekli tersine dönmesi havanın arteriyel dolaşıma geçişini kolaylaştırır. [[K7 s. 1119]] Sonuç inme veya koroner tıkanma olabilir ve ancak ameliyattan sonra fark edilebilir. [[K7 s. 1119]]</li>
<li><b>N₂O varsa.</b> N₂O kabarcığa difüze olup hacmini büyüttüğünden az miktarda havanın bile etkisi belirginleşebilir. [[K7 s. 1118]] Deney hayvanlarında N₂O anestezisi sırasında öldürücü venöz hava hacmi, N₂O almayan kontrollerdekinin üçte biri ile yarısı arasına düşmüştür. [[K7 s. 1118]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08a-kateter"><h2>Havayı erken saptamak ve kateterin yerini doğrulamak</h2>
<p class="intro">Küçük hava girişinin saptanması, daha fazla hava girmeden cerrahın kaynağı kapatmasına fırsat verir. [[K7 s. 1119]]</p>
${kl08aSekil('kateter','Kateter ucunu bileşkeye getirin')}
${kl08aSekil('kateter_res','Kavoatriyal bileşkede çok delikli kateter')}
<p>Önceden yerleştirilen çok delikli kateterin superior vena kava ile sağ atriyum bileşkesinde bulunması en iyi hava aspirasyonunu sağlar. [[K7 s. 1107]] Aspirasyonun klinik sonucu iyileştirdiğine ilişkin kanıt sınırlıdır, oturur kraniyotomide sağ atriyal kateteri zorunlu görenler azınlıktadır. [[K7 s. 1119]]</p>
<p>Konum radyografi, intravasküler elektrokardiyografi (EKG) veya transözofageal ekokardiyografiyle (TEE) doğrulanabilir, yazarlar en kolay yöntemin TEE olduğunu belirtir. [[K7 s. 1119]] Salin dolu kateter EKG’de V derivasyonu olarak kullanıldığında en belirgin bifazik P dalgası kavoatriyal bileşkeyi gösterir. [[K7 s. 1119]] Kateter kalp içine ilerlerse P dalgası tek yönlü olur. [[K7 s. 1119]] Basınç transdüseri çok ileride sağ ventrikül veya pulmoner arter dalgasını gösterebilir, ancak basınç trasesi bileşkenin yerini belirleyemez. [[K7 s. 1119]]</p>
<h3>Monitör neyi, ne zaman gösterir?</h3>
${kl08aSekil('doppler','Prekordiyal Doppler probu nereye yerleştirilir?')}
<ul><li><b>TEE ve prekordiyal Doppler.</b> Eldeki en duyarlı monitörler seçilir, bu iki yöntem 0,25 mL kadar küçük hava kabarcıklarını algılayabilir. [[K7 s. 1119–1120]] TEE ayrıca kabarcıkların hacmini, PFO’dan geçişi ve kalp işlevine etkisini değerlendirmeye olanak verir. [[K7 s. 1120]]</li>
<li><b>Doppler probu.</b> Prob sağ atriyum üzerine, genellikle sternumun sağına üçüncü ve altıncı kaburgalar arasına yerleştirilir. [[K7 s. 1120]] Düzenli akım sesini aralıklı, gürültülü bir uğultunun kesmesi hava girişine işaret eder. [[K7 s. 1120]]</li>
<li><b>Ekspirasyon gazları.</b> Daha az duyarlı olsalar da belirgin klinik bulgulardan önce uyarabilirler. [[K7 s. 1120]] Perfüzyonu azalan fakat ventilasyonu süren alanlarla ölü boşluk büyür, soluk sonu CO₂ (EtCO₂) bu artışla orantılı olarak aniden düşer. [[K7 s. 1118–1120]] Emboli dışında bir nedenle kalp debisinin düşmesi de EtCO₂’yi azaltabilir. [[K7 s. 1120]] Ekspire edilen gazda azot yeniden belirebilir veya artabilir. [[K7 s. 1120]]</li>
<li><b>Kan gazı ve dolaşım.</b> Artan ölü boşluğa rağmen PaCO₂ yalnız hafifçe yükselebilir. [[K7 s. 1118–1119]] EtCO₂ veya arteriyel oksijen satürasyonu hemodinamik değişikliklerden önce düşebilir, bazen de hipoksemi fark edilmeden önce ani hipotansiyon gelişir. [[K7 s. 1118–1119]] Ekokardiyografi yoksa belirgin tanı bulguları ancak çok miktarda hava girdikten sonra ortaya çıkabilir. [[K7 s. 1118]] Basınç değişiklikleri ve değirmen çarkı üfürümü geç bulgulardır. [[K7 s. 1120]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08a-mudahale"><h2>Venöz hava embolisinde cerrahla eşzamanlı müdahale</h2>
<p class="intro">İlk iş cerraha hemen haber vererek açık damara hava girişini durdurmak ve hastayı %100 oksijenle ventile etmektir. [[K7 s. 1120]]</p>
${kl08aSekil('mudahale','Giriş yerinden dirençli arreste kadar müdahale sırası')}
<ol><li><b>Alanı kapatın.</b> Cerrah giriş yeri bulunup kapatılana kadar alanı salinle doldurur veya ıslak gazla tamponlar ve kafatası kenarlarına kemik mumu uygular. [[K7 s. 1120]]</li>
<li><b>Gazı değiştirin.</b> Kullanılıyorsa N₂O’yu kesin ve %100 oksijenle ventilasyona geçin. [[K7 s. 1120]]</li>
<li><b>Havayı geri almaya çalışın.</b> Santral venöz kateter varsa içinden aspirasyon yapın. [[K7 s. 1120]]</li>
<li><b>Dolumu artırın.</b> Santral venöz basıncı yükseltmek için intravenöz sıvı verin. [[K7 s. 1120]]</li>
<li><b>Arter basıncını destekleyin.</b> Hipotansiyon varsa vazopresör verin. [[K7 s. 1120]]</li>
<li><b>Giriş noktasını bulun.</b> İki taraflı juguler bası intrakraniyal venöz basıncı yükselterek hava girişini yavaşlatabilir, geriye kanama cerrahın açıklığı bulmasına yardımcı olabilir. [[K7 s. 1120]]</li>
<li><b>PEEP kararında şantı düşünün.</b> Bazı klinisyenler serebral venöz basıncı artırmak için PEEP önerir, ancak transatriyal basınç farkının tersine dönmesi kapanmamış foramen ovalede paradoksal emboliyi kolaylaştırabilir. [[K7 s. 1120]]</li>
<li><b>Önlemler yetersizse.</b> Hastaya baş aşağı pozisyon verilir ve yara hızla kapatılır. [[K7 s. 1121]]</li>
<li><b>Dolaşım durması sürüyorsa.</b> Hasta sırtüstü çevrilir ve ileri kardiyak yaşam desteği algoritmaları uygulanır. [[K7 s. 1121]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl08a-stereo"><h2>Stereotaksi ve uyanık işlev testleri</h2>
<p class="intro">Stereotaktik girişimde anestezi planı hem uyanık hastanın muayenesine hem de baş çerçevesi takılıyken acil hava yolu kontrolüne olanak vermelidir. [[K7 s. 1121]]</p>
${kl08aSekil('stereo','Hangi aşamada hasta katılımı gerekir?')}
<p>İstemsiz hareket bozukluğu, dirençli ağrı ve epilepsi tedavisinde veya derin yerleşimli beyin tümörlerinin tanı ve tedavisinde stereotaksi kullanılabilir. [[K7 s. 1121]] Hastayı değerlendirebilmek için işlemler sıklıkla lokal anesteziyle yapılır, sedasyon ve amnezi için propofol veya deksmedetomidin infüzyonu kullanılabilir. [[K7 s. 1121]] İKB zaten yüksekse sedasyondan kaçınılır. [[K7 s. 1121]]</p>
<p>Acil kraniyotomi gerektiğinde hızla kontrollü ventilasyon ve genel anestezi sağlayabilmek gerekir, ancak başa bağlı platform ve lokalizasyon çerçevesi erişimi güçleştirir. [[K7 s. 1121]] Acilde maske, laringeal maske veya orotrakeal entübasyon mümkün olabilir. [[K7 s. 1121]] Baş çerçevede ve entübasyon gerekliyse pozisyon ve cerrahi öncesinde fiberoptik bronkoskop veya videolaringoskopla uyanık entübasyon en güvenli yaklaşım olabilir. [[K7 s. 1121]]</p>
<ul><li><b>Kortikal haritalama.</b> Konuşma merkezi gibi kritik alanlara komşu lezyonlarda işlevsel cerrahi giderek daha sık uygulanır. [[K7 s. 1121]] Uyut–uyandır–uyut tekniğinde hasta ağrılı açılış ve kapanışta uyur, Broca alanı gibi konuşma merkezlerini belirlemek için haritalamaya uyanıkken katılır. [[K7 s. 1121]] Teknik hava yolu aracıyla veya araçsız uygulanabilir, uykudaki evrelerde sıklıkla laringeal maskeden yararlanılır. [[K7 s. 1121]] Saçlı deriye lokal anestezik infiltrasyonu uyanık kraniyotomiyi kolaylaştırır. [[K7 s. 1121]]</li>
<li><b>Derin beyin stimülasyonu.</b> Hareket bozuklukları ve başka hastalıkların kontrolü için elektrot, radyolojik olarak belirlenen koordinatlara göre kafatasında açılan delikten ilerletilir. [[K7 s. 1121]] Hedef yapıda doğru yeri mikroelektrot kaydı (MER) ile belirlerken stimülasyonun hasta üzerindeki etkisi de gözlenir. [[K7 s. 1121–1122]] Sedatifler potansiyelleri değiştirip doğru derinliği bulmayı güçleştirebilir. [[K7 s. 1122]] Deksmedetomidin kullanılabilse de MER ve stimülasyon testinde infüzyonlar kesilir, böylece hasta elektrodun yerini doğrulamaya katılabilir. [[K7 s. 1122]]</li></ul>
<h3>Bilinçli sedasyonda ilaç seçimi</h3>
<div class="kl08a-ilaclar">
<article><h4>Benzodiazepinler</h4><p>GABA reseptörleri üzerinden anksiyoliz sağlarlar. [[K7 s. 1122]] Yüksek doz MER’yi ortadan kaldırabilir, stimülasyon eşiği değişebilir ve diskinezi gelişebilir. [[K7 s. 1122]]</p></article>
<article><h4>Propofol</h4><p>GABA üzerinden etkili, yaygın kullanılan, kısa etkili bir ajandır ve uyanma profili öngörülebilir. [[K7 s. 1122]] Tremoru ortadan kaldırabilir, MER’yi zayıflatabilir, diskinezi ve hapşırmaya neden olabilir. [[K7 s. 1122]] Parkinson hastasında gereken doz öngörülemeyebilir. [[K7 s. 1122]]</p></article>
<article><h4>Fentanil ve remifentanil</h4><p>Fentanilin MER’ye etkisi az olabilir, ancak rijidite görülebilir. [[K7 s. 1122]] Remifentanilin etkisi kısadır, tremoru baskılayabilir. [[K7 s. 1122]]</p></article>
<article><h4>Deksmedetomidin</h4><p>GABA dışı α₂ etkisiyle anksiyoliz ve analjezi sağlar, hasta kolay uyandırılabilir. [[K7 s. 1122]] MER’yi daha az etkiler, parkinsonizm bulgularını maskelemez, solunumu ve hemodinamik kararlılığı koruyabilir. [[K7 s. 1122]] Yüksek doz MER’yi ortadan kaldırabilir, hipotansiyon ve bradikardi görülebilir. [[K7 s. 1122]]</p></article>
</div></section>

<section class="wrap blk ders-sec" id="kl08a-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı yanıtlayın.</p>
<div class="viz"><div data-viz="mtf" data-q="kl08a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl08a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl08a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl08a-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><b>Vaka açılışı</b><p>Arka çukur kitlesi için oturur pozisyonda kraniyotomi yapılıyor. Dopplerin düzenli akım sesini aralıklı bir uğultu kesiyor ve EtCO₂ düşüyor. [[K7 s. 1118–1120]] Hangi tanıyı düşünür, cerraha ne söyler, dolaşımı nasıl desteklersiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Kalbin üzerindeki açık vene hava girişini düşünün, Doppler bulgusunu ve artan pulmoner ölü boşlukla EtCO₂ düşüşünü ilişkilendirin. [[K7 s. 1118–1120]]</li>
<li>Cerrahı hemen uyarın, alanın salin veya ıslak gazla kapatılmasını ve kemik kenarlarına mum uygulanmasını isteyin. [[K7 s. 1120]]</li>
<li>N₂O’yu kesin, %100 oksijenle ventile edin, mevcut santral kateterden havayı aspire etmeyi deneyin. [[K7 s. 1120]]</li>
<li>Sıvıyla venöz dolumu destekleyin, hipotansiyonda vazopresör verin. [[K7 s. 1120]] Juguler basının giriş yerini belirlemedeki rolünü ve PEEP’in PFO’da paradoksal geçiş riskini açıklayın. [[K7 s. 1120]]</li>
<li>Yanıt yoksa baş aşağı pozisyon ve yaranın hızla kapatılmasını, süren arrestte sırtüstü pozisyonda ileri yaşam desteğini anlatın. [[K7 s. 1121]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Açık venden sağ kalbe ve akciğere uzanan hava yolunu çizin. [[K7 s. 1118–1119]] Şemaya kavoatriyal kateter ucunu ve PFO üzerinden arteriyel dolaşıma geçişi ekleyin. [[K7 s. 1119–1120]]</div>
<div class="note plain"><b>Ek sorular</b><ul><li>Sağ atriyum üzerine konulan Doppler ile TEE hangi bilgileri ayırt eder? [[K7 s. 1119–1120]]</li><li>Dördüncü ventrikül tabanında çalışılırken dolaşım değişmezse hangi hasar gözden kaçabilir? [[K7 s. 1116]]</li><li>Hasta beklenen zamanda uyanmazsa anestezik etkilere ek olarak hangi intrakraniyal nedenleri araştırırsınız? [[K7 s. 1115–1118]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="kl08a-ozet"><h2>Özet</h2><ul class="ozet">
<li>Kitle değerlendirmesinde büyüme hızı ve yerleşimi görüntüdeki ödem, orta hat kayması ve ventrikül basısıyla birlikte okuyun. [[K7 s. 1111]]</li>
<li>Herniasyon tehlikesinde kısa süreli hiperventilasyon zaman kazandırabilir, kraniyotomi idamesinde normokarbi tercih edilir. [[K7 s. 1109–1110]] [[K7 s. 1114]]</li>
<li>Baş düzeyindeki arter ve İKB ölçümü perfüzyon değerlendirmesini yönlendirir. [[K7 s. 1112–1113]]</li>
<li>Arka çukurda ani dolaşım değişikliği beyin sapı hasarını, Doppler uğultusu ve EtCO₂ düşüşü hava embolisini düşündürür. [[K7 s. 1116]] [[K7 s. 1120]]</li>
<li>Hava girişini kaynağında durdururken oksijenasyonu ve dolaşımı destekleyin. [[K7 s. 1120–1121]]</li>
<li>Derin beyin stimülasyonunda elektrot yerini değerlendirirken hastanın katılımı ve MER için sedatif infüzyonu kesin. [[K7 s. 1122]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="08a"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/07b">← Serebral iskemi, beyin koruma stratejileri ve elektrofizyolojik monitörizasyon</a><a href="#/dersler/klinik/08b">Sonraki: Kafa travması, intrakraniyal anevrizma, AVM ve akut iskemik inme →</a></nav></section>`
};
