VERI.sorular = VERI.sorular || {};

const KL01A = {
  // Her dalın kısa etiketleri şemaya, açıklaması hem şekle hem metin görünümüne gider.
  karar_res: [
    ['Anesteziyolog', 'Anestezi planını hastaya açıklar. [[K7 s. 546]]'],
    ['Hasta', 'Önceki anestezi deneyimlerini anlatır. [[K7 s. 547]]'],
    ['Stetoskop', 'Kalp ve akciğer sesleri dinlenir. [[K7 s. 551]]'],
    ['Hasta dosyası', 'Güncel ilaçlar ve alerjiler kaydedilir. [[K7 s. 544]]'],
  ],
  karar: [
    ['Kalça artroplastisi', 'Kararsız anjina', 'Önce koroner tedavi', 'Elektif total kalça artroplastisi bekleyen 60 yaşındaki hastada sol ana koroner arter hastalığına bağlı kararsız anjina vardır. [[K7 s. 544]] Koroner baypasın ortopedik girişimden önce yapılması bu hastanın sağkalım olasılığını artırabilir. [[K7 s. 544]]'],
    ['Omurga füzyonu', 'Çoklu organ hastalığı', 'Beklenen yararı tart', 'Ağır kronik akciğer hastalığına son dönem böbrek hastalığı, karaciğer yetmezliği ve kronik kalp yetmezliği eşlik ediyor. [[K7 s. 544]] Hasta, enstrümantasyon gerektiren sekiz saatlik karmaşık, çok seviyeli omurga füzyonundan yarar görecek kadar yaşamayabilir. [[K7 s. 544]]'],
    ['Anestezi tekniği', 'Öykü veya muayene bulgusu', 'Anestezi planını değiştir', 'Olası zor trakeal entübasyon, ailede malign hipertermi öyküsü veya planlanan rejyonal girişim yerinin yakınında enfeksiyon, anestezi planını değiştirebilir. [[K7 s. 544]] Bu dalda yanıtlanacak soru, önerilen ameliyatın zamanından çok hastaya hangi anestezi tekniğinin ve hava yolu yaklaşımının uygun olduğudur. [[K7 s. 544–545]]'],
  ],
  asa: [
    ['1', 'Sağlıklı', 'ASA 1', 'Sistemik hastalığı bulunmayan, sağlıklı kişi birinci sınıftadır. [[K7 s. 546]]'],
    ['2', 'Hafif sistemik hastalık', 'ASA 2', 'Hafif sistemik hastalık vardır, ancak hasta işlevsel açıdan kısıtlanmamıştır. [[K7 s. 546]]'],
    ['3', 'Ağır sistemik hastalık', 'ASA 3', 'Ağır sistemik hastalık işlevleri bir ölçüde sınırlar. [[K7 s. 546]]'],
    ['4', 'Yaşam sürekli tehdit altında', 'ASA 4', 'Ağır sistemik hastalık yaşamı sürekli tehdit eder ve hastayı işlev göremez hale getirir. [[K7 s. 546]]'],
    ['5', 'Ameliyatsız sağkalım beklenmez', 'ASA 5', 'Ölmek üzere olan hastanın ameliyat yapılmadan hayatta kalması beklenmez. [[K7 s. 546]]'],
    ['6', 'Organ bağışı', 'ASA 6', 'Beyin ölümü gerçekleşmiş hastadan bağış amacıyla organ alınacaktır. [[K7 s. 546]]'],
    ['E', 'Acil girişim', 'Örneğin ASA 2E', 'Acil girişimde belirlenen fiziksel durum sınıfının sonuna E eklenir. [[K7 s. 547]]'],
  ],
  oyku: [
    ['Kalp', 'Ek inceleme adayı', 'Gecikmenin etkisini tart', 'Kardiyak değerlendirmenin sorusu, ek inceleme veya tedavinin planlanan girişim öncesinde hastaya yarar sağlayıp sağlamayacağıdır. [[K7 s. 547]] Diz artroplastisini ertelemenin bedeli düşük olabilirken pankreas kanseri rezeksiyonunu geciktirmek ölümcül sonuç doğurabilir. [[K7 s. 547]]'],
    ['Akciğer', 'Solunumsal risk', 'Önleme planı oluştur', 'Riskli hastada sigaranın ameliyattan birkaç hafta önce bırakılması ve ameliyattan sonra akciğer genişletici teknikler kullanılması önerilir. [[K7 s. 548]] Teşvik spirometrisi bu tekniklere bir örnektir. [[K7 s. 548]]'],
    ['Glukoz', 'Belirgin hiperglisemi', 'Elektif girişimi ertele', 'Belirgin hiperglisemide elektif cerrahi ertelenir. [[K7 s. 549]] Bunun dışında iyi yönetilen tip 1 diyabette bu erteleme, ameliyat listesinin sırasını değiştirmekten ibaret olabilir. [[K7 s. 549]] Böylece insülin infüzyonuyla kan glukozunu normale yaklaştırmak için zaman kazanılır. [[K7 s. 549]]'],
  ],
  pihti: [
    ['Yüksek tromboz riski', 'Antikoagülana ara verme', 'Köprülemeyi değerlendir', 'Bazı mekanik kalp kapakları veya atriyal fibrilasyonla birlikte geçirilmiş tromboembolik inme, kitapta yüksek risk örnekleridir. [[K7 s. 549]] Bu grupta kısa etkili bir ajanla köprüleme kararı, ilacı yazan hekim ve cerrahla görüşmeyi gerektirebilir. [[K7 s. 549]]'],
    ['Daha düşük risk', 'Antikoagülana ara verme', 'Ameliyat sonrası geri başla', 'Tromboz riski daha düşükse antikoagülan ameliyat öncesinde kesilip başarılı bir ameliyatın ardından yeniden başlanabilir. [[K7 s. 550]] Yazarlar köprüleme endikasyonlarının giderek daraldığını vurgular. [[K7 s. 550]]'],
    ['Koroner stent', 'İkili antiagregan tedavi', 'Girişim zamanını gözden geçir', 'Stentten hemen sonra aspirin ile klopidogrel veya benzeri bir ajanın aniden kesilmesi akut miyokart enfarktüsü riskini artırır. [[K7 s. 550]] İlaçlar, tedavi seçenekleri ve uzlaşı önerileri sık değiştiği için yazarlar tereddüt halinde kardiyolojiye danışır. [[K7 s. 550]] Burada risk değerlendirmesi yaparken reçetedeki iki ajanın hangi koroner girişimden sonra başlandığını ve cerrahinin zorunlu olup olmadığını birlikte ele alın. [[K7 s. 550]]'],
    ['Nöraksiyel girişim', 'Perioperatif antikoagülasyon', 'Güvenli zamanlamayı belirle', 'Halen antikoagülan alan hastanın yanı sıra ameliyat çevresinde antikoagülasyon başlanacak hastada da nöraksiyel girişimin güvenli zamanı değerlendirilir. [[K7 s. 549–550]] Amerikan Rejyonal Anestezi ve Ağrı Tıbbı Derneğinin düzenli yenilenen uzlaşı metni ve Avrupa anesteziyoloji derneğinin önerileri bu kararı ele alır. [[K7 s. 550]]'],
  ],
  mide_res: [
    ['Trakea', 'Sık reflü belirtileri hava yolunu trakeal entübasyonla koruma kararını etkileyebilir. [[K7 s. 551]]'],
    ['Özofagus', 'Gastroözofageal reflü öyküsünde belirtilerin sıklığı sorgulanır. [[K7 s. 551]]'],
    ['Alt özofagus sfinkteri', 'Ciddi gastroözofageal reflü hastalığı, aspirasyon riski artmış gruplardan biridir. [[K7 s. 550]]'],
    ['Mide', 'Yakın zamanda tam öğün alınmışsa mide henüz boşalmamış olabilir. [[K7 s. 550]]'],
  ],
  mide: [
    ['Tam öğün', 'Son 6 saatte tam öğün', 'Dolu mide kabul et', 'Yakın zamanda tam öğün yemiş ve midesi henüz boşalmamış hastada aspirasyon riski artar. [[K7 s. 550]] Son altı saat içinde tam öğün alanların ve gebelerin dolu mide kabul edilmesi konusunda görüş birliği vardır. [[K7 s. 550]]'],
    ['Elektif girişim', 'Sağlıklı hasta', 'Sıvı kısıtlamasını sorgula', 'Kitaba göre sağlıklı hastanın mide dışı elektif girişiminde, genel anestezi indüksiyonundan iki saatten daha önce sıvıyı kesmeyi destekleyen iyi veri yoktur. [[K7 s. 551]] Yazarlar bu veri eksikliğini sıvının türü ve miktarı bakımından da belirtir. [[K7 s. 551]]'],
    ['Seyrek reflü', 'Arada bir yakınma', 'Olağan yaklaşım', 'Yazarlar yalnız ara sıra reflü yakınması olan hastayı, reflü hastalığı bildirmeyen bir hasta gibi değerlendirir. [[K7 s. 551]]'],
    ['Sık reflü', 'Haftada birçok kez yakınma', 'Artmış aspirasyon riski', 'Sürekli tekrarlayan yakınmalarda yazarlar artmış riske göre ilaç ve hava yolu tekniği seçer. [[K7 s. 551]] Örnekleri partikülsüz antasit olarak sodyum sitrat ve laringeal maske yerine trakeal entübasyondur. [[K7 s. 551]]'],
  ],
  lab: [
    ['Duyarlılık', 'Hastalık var', 'DP / (DP + YN)', 'Hastalığı olanların tümünü paydaya alın. [[K7 s. 553]] Duyarlılık, bu grup içinde pozitif bulunanların payıdır ve duyarlılık yükseldikçe hastalığı gözden kaçırma oranı düşer. [[K7 s. 552–553]]'],
    ['Özgüllük', 'Hastalık yok', 'DN / (DN + YP)', 'Hastalığı olmayanların tümünü paydaya alın. [[K7 s. 553]] Özgüllük, bu kişilerin içinde negatif bulunanların payıdır ve özgüllük yükseldikçe yanlış pozitiflik oranı düşer. [[K7 s. 552–553]]'],
    ['Pozitif öngörü', 'Test pozitif', 'DP / (DP + YP)', 'Bu kez başlangıç bilgisi pozitif test sonucudur. [[K7 s. 553]] Pozitif öngörü değeri, pozitif sonuç alan hastanın gerçekten o hastalığı taşıma olasılığını verir. [[K7 s. 553]]'],
    ['Negatif öngörü', 'Test negatif', 'DN / (DN + YN)', 'Negatif öngörü değerinde payda, sonucu negatif olan herkesi içerir. [[K7 s. 553]] Bu değer, negatif sonuç alan kişinin hastalığı taşımama olasılığıdır. [[K7 s. 553]]'],
  ],
  agiz: [
    ['Üst kesici dişler', 'Belirgin üst kesici dişler doğrudan laringoskopiyle trakeal entübasyonun güç olabileceğini düşündürür. [[K7 s. 552]]'],
    ['Dil', 'Ağız içindeki dilin büyüklüğüne bakılır, büyük bir dil doğrudan laringoskopiyi güçleştirebilir. [[K7 s. 552]]'],
  ],
};

(function () {
  const nav = [['karar','Değerlendirme'],['asa','Fiziksel durum'],['oyku','Sistem öyküsü'],['pihti','Antitrombotikler'],['mide','Aspirasyon'],['agiz','Muayene'],['lab','Laboratuvar'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];
  function sekil(id, baslik) {
    const satirlar = KL01A[id].map(s => '<p><b>'+s[0]+'</b> · '+s[s.length-1]+'</p>').join('');
    return '<div class="viz"><div class="viz-head"><h3>'+baslik+'</h3></div><div data-viz="kl01a_'+id+'">'+satirlar+'</div><p class="viz-cap" aria-live="polite"></p></div>';
  }
  SAYFALAR['dersler/klinik/01a'] = {
    grup:'dersler', eyebrow:'Klinik · Bölüm 1 · Ders 01a', baslik:'Preoperatif değerlendirme, öykü, muayene ve laboratuvar',
    lede:'Hangi bulgu ameliyatın sırasını, anestezi tekniğini veya isteyeceğiniz testi değiştirir?',
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${nav.map(([id,ad])=>'<button type="button" data-scroll="kl01a-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl01a-karar"><h2>Preoperatif görüşmede hangi karar değişebilir?</h2>
<p class="intro">Öykü ve fizik muayene, girişimden önce hangi hastanın tedaviden yararlanacağını ve hangi bulgunun anestezi planını değiştireceğini gösterir. [[K7 s. 542]] [[K7 s. 544]]</p>
${sekil('karar','Üç klinik durumda kararı izleyin')}
${sekil('karar_res','Preoperatif görüşme ve muayene')}
<h3>Görüşmenin başlangıcı</h3>
<p>Yakın geçmişte kullanılan bütün ilaçların güncel listesini, ilgili alerjileri ve önceki anestezilere verilen yanıtları kaydedin. [[K7 s. 542]] Klinik bulgu gerektiriyorsa tanısal test, görüntüleme veya başka bir hekimin görüşü değerlendirmeyi tamamlar. [[K7 s. 544]]</p>
<p>Perioperatif bakım ekibiyle ya da cerrahi sonrası hızlandırılmış iyileşme (ERAS) programıyla ilk temas için ideal zaman bu ziyarettir. [[K7 s. 544]] Ameliyata hazırlıkta sigarayı bırakmanın yanı sıra beslenme desteği, egzersiz programı veya ilaçların düzenlenmesi gerekebilir. [[K7 s. 544]] Yetersiz hazırlık önlenebilir gecikmelere, iptallere, komplikasyonlara ve ek maliyete yol açar. [[K7 s. 544]]</p>
<h3>Elektif girişimi erteleme kararı</h3>
<p>Kalça örneğinde görüşmenin belirleyici sorusu şudur: Kalça ameliyatından önce hangi tedavi verilirse hastanın sonucu daha iyi olabilir? [[K7 s. 544]] Yazarlar, değerlendirmede saptanan bir hastalığın özgül tedavisi için ameliyat tarihini değiştirmenin ancak seyrek olarak gerekli olduğunu belirtir. [[K7 s. 544]]</p>
<p>Omurga örneğinde ise karar, ağır organ hastalıklarıyla yaşayan kişinin füzyonun sağlayacağı yararı görebilmesine bağlıdır. [[K7 s. 544]] Önerilen girişim yaşam kalitesini artırmadan ölümü öne çekebilecekse bu olasılığı ameliyat öncesi değerlendirmede tanımak gerekir. [[K7 s. 544]]</p>
<h3>Anestezi planını kurun</h3>
<ul><li><b>Girişimden önce.</b> Sedatif-hipnotik premedikasyonun bu hastaya sağlayacağı yararı değerlendirin. [[K7 s. 545]] Görüşme sırasında kaydedilen, önceki anestezilere ilişkin yanıt ve reaksiyonları da planı kurarken göz önünde bulundurun. [[K7 s. 544]]</li>
<li><b>Genel anestezi.</b> Hava yolunu nasıl yöneteceğinizi, indüksiyon ve idamede kullanacağınız ilaçları, kas gevşemesinin gerekip gerekmediğini veya özellikle kaçınılması gerekip gerekmediğini belirleyin. [[K7 s. 545]]</li>
<li><b>Rejyonal anestezi veya sedasyon.</b> Rejyonal yaklaşımda teknik ve ajanları seçin. [[K7 s. 545]] Sedasyon ve monitörize anestezi bakımında ek oksijen ile kullanılacak sedatifleri planlayın. [[K7 s. 545]]</li>
<li><b>Ameliyat sırasında.</b> Standart dışı monitör, sırtüstü dışında pozisyon, özel teknik veya uygulama yerine özgü bir gereksinim var mı? [[K7 s. 545]] Sıvı yönetimini ve belirli anestezi ilaçları için göreli ya da mutlak kontrendikasyonları gözden geçirin. [[K7 s. 545]] İşlemin yapılacağı yerin özelliklerini ve hastanın hangi pozisyonda olacağını belirlemeniz, standart izleme ek olarak nelerin hazırlanması gerektiği sorusunu somutlaştırır. [[K7 s. 545]]</li>
<li><b>Ameliyat sonrasında.</b> Akut ağrı tedavisini ve yoğun bakım gereksinimini önceden düşünün. [[K7 s. 545]] Ventilasyon desteği ve hemodinamik izlem gereği bu planın parçasıdır. [[K7 s. 545]]</li></ul>
<p>Kitabın bölüm başındaki iki uyarısı bu planın nasıl uygulanacağına ilişkindir. [[K7 s. 543]] Premedikasyon belirli bir amaçla seçilir, her hastada alışkanlıkla verilmez. [[K7 s. 543]] Eksik, yanlış veya okunaksız kayıtlar, hekimin haksız bir malpraktis iddiasına karşı savunmasını gereksiz yere güçleştirir. [[K7 s. 543]] <a href="#/dersler/klinik/01b">Premedikasyon ve perioperatif kayıt dersi →</a></p>
<h3>Hastayla görüşme ve onam</h3>
<p>Anestezist anestezi riskini tahmin eder ve planı ameliyat ve sonraki bakımla ilişkilendirerek anlatır. [[K7 s. 545–546]] Görüşme, hastaya psikolojik destek vermek ve aydınlatılmış onamını almak için de fırsattır. [[K7 s. 546]]</p>
<p>Girişimin kendisinin yarar ve risklerini tartışma sorumluluğu cerraha veya işlemi yapacak hekime aittir. [[K7 s. 542]] Örneğin robot yardımlı laparoskopik prostatektomi, açık ameliyat, radyoterapi ve izlem arasında seçim, güncel literatürü ve ilgili üroloğun olanaklarını bilmeyi gerektirir. [[K7 s. 545–546]]</p></section>

<section class="wrap blk ders-sec" id="kl01a-asa"><h2>ASA fiziksel durum sınıflaması</h2>
<p class="intro">Birçok ülkede bilinçli sedasyon veya cerrahi anestezi öncesi göreli riski ifade etmek için Amerikan Anesteziyologlar Derneğinin (ASA) fiziksel durum sınıflaması kullanılır. [[K7 s. 542]] [[K7 s. 546]]</p>
${sekil('asa','Sınıfı değiştirin ve acil girişim ekini deneyin')}
<h3>Sınıfı ayıran sorular</h3>
<ul><li>Hafif sistemik hastalığı olan kişi günlük işlevlerini sürdürebiliyor mu, yoksa ağır sistemik hastalık bu işlevlerin bir bölümünü kısıtlıyor mu? [[K7 s. 546]] Yanıt, hastanın ikinci mi yoksa üçüncü sınıfta mı olduğunu belirlemeye yardım eder. [[K7 s. 546]]</li>
<li>Ağır sistemik hastalığın oluşturduğu tehdit sürekli mi ve hasta bu hastalık yüzünden işlev göremez durumda mı? [[K7 s. 546]] Dördüncü sınıfa karar verirken her iki özelliği birlikte arayın. [[K7 s. 546]]</li>
<li>Hasta ölmek üzere ve ameliyat olmadan yaşaması beklenmiyor mu, yoksa beyin ölümü gerçekleşmiş ve girişim organ alımı için mi planlanıyor? [[K7 s. 546]] Son iki sınıfı ayırırken girişimin amacını da belirtin. [[K7 s. 546]]</li></ul>
<p>Sınıflama uzun süredir kullanılmaktadır, basittir, tekrarlanabilir ve perioperatif riskle güçlü bir ilişki gösterir. [[K7 s. 546]] Özellikle kardiyovasküler riski değerlendirmede başka araçlar da vardır. [[K7 s. 546]]</p></section>

<section class="wrap blk ders-sec" id="kl01a-oyku"><h2>Odaklanmış öyküde hangi bulgu önemlidir?</h2>
<p class="intro">Elektif ameliyat öncesinde hastanın egzersiz toleransını, beslenmesini ve günlük işlevlerini sorgulayın, önceki anesteziden nasıl derlendiğini öğrenin. [[K7 s. 547]]</p>
${sekil('oyku','Bulguyu seçip müdahalenin amacını görün')} 
<p>Öykü kalp, akciğer, endokrin sistem, böbrek ve karaciğer işlevlerini, elektrolit ve metabolizma bozukluklarını kapsar. [[K7 s. 547]] Hava yolu yönetimi veya rejyonal anestezi için önemli anatomik özellikleri ayrıca sorun. [[K7 s. 547]] ASA ve diğer meslek kuruluşları genel değerlendirme önerilerini düzenli olarak yeniler. [[K7 s. 547]]</p>
<h3>Öyküyü açan sorular</h3>
<ul><li><b>İşlev.</b> “Fiziksel etkinlik kapasitenizde bir azalma var mı? Günlük işlerinizi tek başınıza yapabiliyor musunuz?” [[K7 s. 547–548]] Egzersiz toleransı ile işlevsel bağımlılığı ayrı ayrı öğrenmek, solunumsal risk taşıyan hastaları tanımaya da yardım eder. [[K7 s. 548]]</li>
<li><b>Önceki anestezi.</b> “Anestezi sırasında bir reaksiyon gelişti mi? Anesteziden sonra nasıl derlendiniz?” [[K7 s. 544]] [[K7 s. 547]] Hastanın kendi deneyimine ek olarak ailede malign hipertermi öyküsü, planı etkileyebilecek ayrı bir bilgidir. [[K7 s. 544]]</li>
<li><b>Hazırlık.</b> “Beslenme ve işlev durumunuz nasıl? Yakın zamanda hangi ilaçları aldınız?” [[K7 s. 544]] [[K7 s. 547]] Alınan yanıtlar ameliyat öncesi beslenme desteği, egzersiz veya ilaç düzenlemesi gereksinimini değerlendirmek için başlangıç oluşturur. [[K7 s. 544]]</li></ul>
<h3>Kardiyovasküler inceleme</h3>
<p>Elektif ameliyat kararı tek başına koroner arter hastalığını araştırma endikasyonunu değiştirmez. [[K7 s. 547–548]] Benzer klinik durumdaki herhangi bir hastada nasıl karar veriliyorsa burada da genel yaklaşım aynıdır. [[K7 s. 542]] Amerikan Kardiyoloji Koleji ve Amerikan Kalp Derneği ile Avrupa Kardiyoloji Derneği preoperatif kardiyak değerlendirme önerilerini düzenli olarak günceller. [[K7 s. 547]] Konsültasyon isterken beklenen katkıyı belirtin: Şimdiki bulgular daha ileri değerlendirme gerektiriyor mu, varsa bir girişimi cerrahiden önce yapmak hastanın sonucunu iyileştirir mi? [[K7 s. 547]]</p>
<h3>Solunum komplikasyonu kimde beklenir?</h3>
<ul><li><b>Hastanın özellikleri.</b> Amerikan Hekimler Kolejinin belirttiği gruplar arasında 60 yaş ve üzerindekiler, kronik obstrüktif akciğer hastalığı veya kalp yetmezliği olanlar bulunur. [[K7 s. 548]] Egzersiz toleransı belirgin azalmış veya günlük işlerinde başkasına bağımlı hastalarda da ameliyat öncesi ve sonrası önlem gerekebilir. [[K7 s. 548]]</li>
<li><b>Hasta ve girişim birlikte.</b> ASA 3 veya 4, sigara kullanımı ve dört saatten uzun ameliyatlar postoperatif solunumsal komplikasyonlarla ilişkilidir. [[K7 s. 548]] Abdominal, torasik, aort anevrizması, baş-boyun ve acil cerrahiler ile genel anestezi kullanımı da riskle ilişkilidir. [[K7 s. 548]]</li>
<li><b>Hava yolu manipülasyonu.</b> Astımlı hastada, özellikle tedavisi yetersizse, manipülasyon sırasında bronkospazm riski artar. [[K7 s. 548]]</li>
<li><b>Derlenmede solunum.</b> Obezite ve obstrüktif uyku apnesi ameliyat sonrası solunum depresyonu ve solunum yetmezliğiyle ilişkilidir. [[K7 s. 548]] Uyku apnesinde uygun analjezi ve monitörizasyon solunum depresyonunu önlemenin temel araçlarıdır. [[K7 s. 548]] Risk değerlendirmesini ameliyattan önce yaparken, hastanın ağrısının ameliyat sonrasında nasıl giderileceğini ve solunumunun nasıl izleneceğini de planlayın. [[K7 s. 545]] [[K7 s. 548]]</li></ul>
<h3>Glukozun iki zaman ölçeği</h3>
<p>Elektif cerrahiye gelen diyabetli hastada genellikle ameliyat sabahı kan glukozu ölçülür. [[K7 s. 548]] Bilinen diyabette değer hedef dışında olabilir veya yüksek ölçüm, tip 2 diyabetinin farkında olmayan bir kişide saptanabilir. [[K7 s. 549]]</p>
<p>Hemoglobin A1c (HbA1c), uzun dönem glukoz kontrolünün yeterliliğini hızla değerlendirmeye yarar. [[K7 s. 542]] Yüksek bulunduğunda hastalık eğitimi, diyet ve ilaçların düzenlenmesi için diyabet birimine yönlendirme yararlı olabilir. [[K7 s. 549]] Bu görüşmenin amacı hastanın hastalığını tanımasını ve günlük tedavisiyle metabolik kontrolünün iyileşmesini sağlamaktır. [[K7 s. 549]]</p>
<p>Ayaktan izlenen tip 1 diyabetlilerde glukozu normal aralıkta tutmaya yönelik sıkı kontrol sonuçları iyileştirmiştir. [[K7 s. 548]] Kritik hastalarda yapılan çalışmalar, bu grupta aynı sıkılıkta kontrol hedeflenmemesi gerektiğini göstermiştir. [[K7 s. 548]]</p></section>

<section class="wrap blk ders-sec" id="kl01a-pihti"><h2>Antitrombotik tedavi planı nasıl değiştirir?</h2>
<p class="intro">Öyküde oral antikoagülan kullanımını, koroner hastalık için antiagregan tedaviyi ve nöraksiyel girişimle ilişkili kanama riskini ayrı ayrı ele alın. [[K7 s. 549]]</p>
${sekil('pihti','Tedavi durumuna göre karar dalını açın')}
<h3>İlaca ne zaman ara verilmeli?</h3>
<p>Varfarin veya rivaroksaban, apiksaban ve dabigatran gibi oral antikoagülanları kaydedin. [[K7 s. 549]] Minör cerrahiden daha kapsamlı girişimlerde hastaların çoğunda aşırı kan kaybını önlemek için antikoagülanı önceden kesmek gerekir. [[K7 s. 549]] Kesilme zamanını ve arada daha kısa etkili ilaç gerekip gerekmediğini değerlendirin. [[K7 s. 549]]</p>
<p>Yüksek riskte kitap, düşük molekül ağırlıklı heparin (örneğin enoksaparin) veya intravenöz fraksiyone olmayan heparinle köprülemeyi tarif eder. [[K7 s. 549]] Yazarların bu grup için yaptığı karşılaştırmada, köprüleme sırasında aşırı kanamadan ölüm riski, köprüleme yapılmadığında inmeye bağlı ölüm veya engellilik riskinden yaklaşık bir büyüklük mertebesi düşüktür. [[K7 s. 549–550]]</p>
<div class="note plain"><b>Atlas notu · Uygulama yolu.</b> Kitap enoksaparinle köprüleme için “intramüsküler” der, doğru uygulama yolu subkutandır. [[K7 s. 543]] [[K7 s. 549]]</div>
<h3>Koroner girişim ile cerrahinin sırası</h3>
<p>Kitabın aktardığı öneride, zorunlu acil ameliyatlar dışında cerrahi, herhangi bir koroner girişimden sonra en az bir ay ertelenir. [[K7 s. 543]] Girişimden sonraki 12 ay içinde ameliyat bekleniyorsa uzun süre ikili antiagregan tedavi gerektiren ilaç salınımlı stente alternatif düşünülmesi önerilir. [[K7 s. 550]]</p>
<p>Girişimler henüz planlama aşamasındaysa önce şu soruyu sorun: Koroner tedaviyi izleyen dönemde başka bir ameliyat gerekecek mi? [[K7 s. 550]] Yazarların örneğinde stent türünün seçimi, daha sonra kesilmesi sakıncalı olabilecek ikili tedavinin süresini de etkiler. [[K7 s. 550]]</p>
<p>Koroner hastalığıyla birlikte rezeke edilebilir kolon kanseri bulunan hasta bu zamanlama sorununun örneğidir. [[K7 s. 550]]</p><p><a href="#/dersler/fizyoloji/72">İlgili fizyoloji dersi · Hemostaz</a></p></section>

<section class="wrap blk ders-sec" id="kl01a-mide"><h2>Açlık ve reflü öyküsü</h2>
<p class="intro">Mendelson’un 1946 tarihli bildirisinden beri mide içeriğinin aspirasyonu, cerrahi anestezinin ağır sonuçlar doğurabilen bir akciğer komplikasyonu olarak tanınır. [[K7 s. 550]]</p>
${sekil('mide','Öyküyü değiştirerek aspirasyon yaklaşımını karşılaştırın')}
${sekil('mide_res','Aspirasyonla ilişkili yapılar')}
<p>Özellikle ikinci ve üçüncü trimesterde gebeler, yakın öğün sonrası midesi boşalmamış kişiler ve ciddi gastroözofageal reflü hastalığı olanlar artmış risk taşır. [[K7 s. 550]] Elektif ameliyat öncesi gerekli açlık süresinin tüm ayrıntılarında aynı görüş birliği yoktur. [[K7 s. 550–551]]</p>
<p>ASA açlık önerisi temsilciler kurulunda art arda birkaç yıl reddedildikten sonra çoğunluğun onayını almıştır. [[K7 s. 551]] Bazı anestezistler daha sıkı sıvı kısıtlamasını tercih eder ve birçok merkezin uygulaması ASA önerisinden daha kısıtlayıcıdır. [[K7 s. 551]]</p>
<p>Kitabın aktardığı güçlü kanıta göre diyabeti olmayanlarda indüksiyondan iki saat öncesine kadar karbonhidrat ve protein içeren sıvı tüketenlerde, daha uzun aç kalanlara göre perioperatif bulantı ve dehidratasyon daha azdır. [[K7 s. 551]]</p>
<h3>Sıvı öyküsünü doğru grupta yorumlayın</h3>
<p>Kitaptaki iki saatlik karşılaştırmayı kullanmadan önce hastanın sağlıklı olup olmadığını ve girişimin mide dışı elektif bir işlem olup olmadığını belirleyin. [[K7 s. 551]] Sıvıyı daha erken kesmenin dayanağı soruluyorsa bu grubu, son altı saatte tam öğün tüketmiş hastadan ayrı değerlendirin. [[K7 s. 550–551]]</p>
<p>Sorulan sonuç bulantı ve dehidratasyon olduğunda karşılaştırma daha da özeldir: Yazarlar diyabeti olmayanlarda karbonhidrat ve protein içeren içeceklerle daha uzun açlığı karşılaştırır. [[K7 s. 551]]</p>
<p>Reflü bildiren hastanın yakınmalarının sıklığını sorun. [[K7 s. 551]] “Reflünüz var mı?” sorusuna verilen yanıtla yetinmeyin, seyrek yakınma ile aynı hafta içinde tekrar tekrar ortaya çıkan yakınmayı ayırt edin. [[K7 s. 551]] Hasta reklam veya internet araştırmasına dayanarak kendine tanı koymuş olabilir, hekim tarafından konan tanı da standart ölçütleri karşılamayabilir. [[K7 s. 551]]</p></section>

<section class="wrap blk ders-sec" id="kl01a-agiz"><h2>Fizik muayene ve hava yolu</h2>
<p class="intro">Öykü muayeneyi yönlendirir, muayene ise öyküde ortaya çıkmayan bir bulguyu gösterebilir. [[K7 s. 551]]</p>
${sekil('agiz','Hava yolu muayenesi · Ağız içinde iki noktayı bulun')}
<h3>Her anesteziden önce</h3>
<p>Sağlıklı, yakınmasız hastada bile kan basıncı, kalp hızı, solunum sayısı ve vücut sıcaklığını ölçün. [[K7 s. 551]] Hava yolu, kalp ve akciğerleri değerlendirmek için uygun yerde inspeksiyon, palpasyon, perküsyon ve oskültasyonu kullanın. [[K7 s. 551]] Hava yolunu her anestezi uygulamasından önce muayene edin. [[K7 s. 552]]</p>
<ul><li><b>Dişler ve maske uyumu.</b> Sallanan veya kırık dişleri, kaplamaları, köprüleri ve protezleri kayda geçirin. [[K7 s. 552]] Dişsiz hastada veya belirgin yüz anomalisi varlığında anestezi maskesi yüze iyi oturmayabilir. [[K7 s. 552]]</li>
<li><b>Çene ve boyun.</b> Mikrognatiyi düşündüren kısa çene ucu–hiyoid mesafesi, temporomandibular eklem veya servikal omurga hareket kısıtlılığı zor doğrudan laringoskopiye işaret edebilir. [[K7 s. 552]] Kısa ya da kalın boyun da bu açıdan önemlidir ve değerlendirmede sıklıkla Mallampati skoru kaydedilir. [[K7 s. 552]]</li>
<li><b>Girişim alanı.</b> Rejyonal anestezi veya invaziv monitör yerleştirilmeden önce ilgili anatomiyi inceleyin. [[K7 s. 551]] Yakındaki enfeksiyon veya anatomik anormallik, girişim için kontrendikasyon oluşturabilir. [[K7 s. 551]] Rejyonal anesteziden önce kısa, odaklanmış nörolojik muayeneyle önceden var olan defisitleri belgeleyin. [[K7 s. 551–552]]</li></ul>
<h3>Muayene bulgusunu plana aktarın</h3>
<p>Dişlerle ilgili kayıtta iki ayrı soruyu yanıtlayın: Önceden sallanan veya hasarlı bir diş var mı, üst kesicilerin belirginliği trakeal entübasyonu güçleştirebilir mi? [[K7 s. 552]] Maske uyumunu değerlendirirken ise dişsizliği ve yüzün şeklini göz önüne alın. [[K7 s. 552]]</p>
<p>Rejyonal teknik düşünüyorsanız “Girişim yerinin yakınında tekniği engelleyebilecek bir bulgu var mı?” ve “Girişimden önce hangi nörolojik defisit mevcut?” sorularını ayrı yanıtlayın. [[K7 s. 551–552]] İlki planlanan işlemin uygunluğunu, ikincisi ise başlangıçtaki nörolojik durumu belgeler. [[K7 s. 551–552]]</p>
<p><a href="#/dersler/anatomi/01a">Anatomi · Ağız, damak ve burun</a></p></section>

<section class="wrap blk ders-sec" id="kl01a-lab"><h2>Laboratuvar sonucu hangi soruyu yanıtlar?</h2>
<p class="intro">Öykü, muayene ve planlanan girişim, hangi test sonucunun perioperatif yönetimi değiştirebileceğini belirler. [[K7 s. 552–553]]</p>
<p>Duyarlılık = DP/(DP + YN); özgüllük = DN/(DN + YP); pozitif öngörü = DP/(DP + YP); negatif öngörü = DN/(DN + YN). [[K7 s. 553]]</p>
${sekil('lab','Eşiği kaydırın · Hangi ölçüt değişiyor?')}
<h3>Dört olası sonuç</h3>
<div class="tbl-wrap"><table class="tbl kl01a-tablo"><thead><tr><th>Test sonucu</th><th>Hastalık var</th><th>Hastalık yok</th></tr></thead><tbody>
<tr><th>Pozitif</th><td>Doğru pozitif (DP) [[K7 s. 553]]</td><td>Yanlış pozitif (YP) [[K7 s. 553]]</td></tr>
<tr><th>Negatif</th><td>Yanlış negatif (YN) [[K7 s. 553]]</td><td>Doğru negatif (DN) [[K7 s. 553]]</td></tr></tbody></table></div>
<p>Değerli bir test, yapılmadığında gözden kaçacak ve önlenebilecek bir risk artışını ayırt eder. [[K7 s. 543]] Anormallik saptanmayan veya saptanıp düzeltilen grupta riskin daha düşük olması beklenir. [[K7 s. 552]] Bu nedenle bir değerin referans dışı çıkması tek başına testin hasta için yarar sağladığını göstermez, önemli olan sonucun önlenebilir perioperatif riski ayırt etmesidir. [[K7 s. 552]] Hem yanlış pozitif hem yanlış negatif sonuçların az olması istenir. [[K7 s. 552]]</p>
<p>Hastalığın ya da anormal bir sonucun görülme sıklığı, testin uygulandığı topluma göre değişir. [[K7 s. 553]] Duyarlı ve özgül bir test, aranan bozukluk işlemin maliyet ve zahmetine değecek sıklıkta bulunuyorsa en verimli biçimde kullanılmış olur. [[K7 s. 553]]</p>
<h3>Yanlış sonuç nereye girer?</h3>
<p>Testi pozitif çıkan ama hastalığı olmayan kişiyi tabloda bulun. [[K7 s. 553]] Bu kişi özgüllük hesabında hastalığı olmayanlar arasına, pozitif öngörü değeri hesabında ise pozitif sonuç alanlar arasına girer. [[K7 s. 553]] Her iki hesapta da paydaya katkıda bulunur. [[K7 s. 553]]</p>
<p>Şimdi hastalığı olduğu halde testi negatif çıkan kişiyi izleyin. [[K7 s. 553]] Duyarlılık hesabında bu kişi hastalığı olanlar arasındadır, negatif öngörü değerinde ise negatif sonuç alanlar arasındadır. [[K7 s. 553]] Bu yüzden soruyu önce “Hastalık durumunu mu, test sonucunu mu biliyorum?” diye okuyun. [[K7 s. 553]]</p>
<p>Bir test istemini savunurken anormal sonuç çıktığında hangi riskin azaltılabileceğini, inceleme yapılmazsa hangi riskin bilinmeden kalacağını açıklayın. [[K7 s. 543]] Örneğin kan kaybının beklendiği bir ameliyatta başlangıç ölçümüyle anemiyi bulmak, ameliyata kadar tedaviye zaman varsa bir karar değiştirir. [[K7 s. 553]]</p>
<h3>Test istemeden önce</h3>
<ul><li><b>Yakınmasız ve sağlıklı hasta.</b> Rutin laboratuvar testi önerilmez, çünkü rutin testler yönetimi nadiren değiştirir, önemsiz bir sapma yeni incelemelere, gecikmeye ve masrafa yol açabilir. [[K7 s. 552]] Bazı hekimler hukuki sorumluluğu azaltma beklentisiyle herkese kan testi, elektrokardiyogram ve akciğer grafisi ister, ancak bunun yararını gösteren kanıt yoktur. [[K7 s. 552]]</li>
<li><b>Beklenen kan kaybı.</b> Fazla kan kaybı ve transfüzyon beklenen girişim öncesi başlangıç hemoglobinini veya hematokritini bilmek yararlıdır. [[K7 s. 553]] Ameliyata kadar anemiyi örneğin demir desteğiyle düzeltecek zaman varsa ölçüm özellikle değerlidir. [[K7 s. 553]]</li>
<li><b>Gebelik olasılığı.</b> Doğurganlık çağındaki kadınlarda rutin gebelik testi tartışmalıdır, birçok merkezde uygulanır ve hastanın iznini gerektirir. [[K7 s. 553]] Testin bu merkezde olağan uygulama olması ile hastanın bu teste izin vermiş olması farklı sorulardır. [[K7 s. 553]] Test idrar veya serumda koryonik gonadotropini saptar. [[K7 s. 553]]</li>
<li><b>Diğer taramalar.</b> Rutin HIV testi ve rutin koagülasyon incelemeleri endike değildir. [[K7 s. 553]] Sağlıklı, yakınmasız hastada idrar analizi maliyet-etkin değildir, ancak kitap ABD’de en az bir yargı bölgesinde ameliyat öncesi idrar analizinin yasal zorunluluk olduğunu bildirir. [[K7 s. 553]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl01a-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi bağımsız yanıtlayın.</p>
<div class="viz"><div data-viz="mtf" data-q="kl01a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl01a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl01a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl01a-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Vaka · Elektif kalça artroplastisi</h3><p>Total kalça artroplastisi bekleyen 60 yaşındaki hastada sol ana koroner arter hastalığına bağlı kararsız anjina saptanıyor. [[K7 s. 544]] Ameliyatların sırasını nasıl tartışır, görüşmeyi nasıl tamamlarsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Güncel ilaçları, alerjileri ve önceki anestezilere yanıtı öğrenip muayeneyi öyküye göre odaklarım. [[K7 s. 544]]</li>
<li>Ek kardiyak değerlendirmenin endikasyonunu hastanın klinik durumuna göre belirlerim. [[K7 s. 547–548]]</li>
<li>Elektif girişimi geciktirmenin bedelini tartarım, bu örnekte koroner baypasın önce yapılması sağkalımı artırabilir. [[K7 s. 544]]</li>
<li>Hava yolu, teknik, ilaçlar, izlem ve ameliyat sonrası bakım gereksinimlerini anestezi planında birleştiririm. [[K7 s. 545]]</li>
<li>Anestezi riskini ve bakım planını anlatır, hastayı destekler ve onamını alırım. [[K7 s. 545–546]] Cerrahi seçeneklerin yarar ve risklerini işlemi yapacak hekim tartışır. [[K7 s. 545]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Elektif kalça ameliyatından başlayıp kardiyak bulguyu ve girişim sırasını değiştiren kararı oklarla gösterin. [[K7 s. 544]]</div>
<div class="note plain"><b>Ek sorular.</b> Pankreas kanseri rezeksiyonunda gecikmenin bedeli nasıl değişir? [[K7 s. 547]] Beklenen kan kaybı başlangıç testi seçiminizi nasıl etkiler? [[K7 s. 553]] Hangi muayene bulguları maske uyumunu, hangileri doğrudan laringoskopiyi etkiler? [[K7 s. 552]]</div></section>
<section class="wrap blk ders-sec" id="kl01a-ozet"><h2>Özet</h2><ul class="ozet">
<li>Önce hastanın ameliyat öncesi tedaviden yarar görüp görmeyeceğini ve girişimin beklenen yararını değerlendirin. [[K7 s. 544]]</li>
<li>ASA sınıfı göreli risk hakkında bilgi verir, acil girişim sınıfa E eklenerek gösterilir. [[K7 s. 546–547]]</li>
<li>Solunum komplikasyonu riskinde ameliyat öncesi sigarayı bırakma ve ameliyat sonrası akciğer genişletme tekniklerini planlayın. [[K7 s. 548]]</li>
<li>Antikoagülanı kesme, köprüleme ve nöraksiyel girişimin zamanlaması farklı kararlar gerektirir. [[K7 s. 549–550]]</li>
<li>Aspirasyon riskini son öğün, gebelik ve reflü yakınmalarının örüntüsüyle birlikte değerlendirin. [[K7 s. 550–551]]</li>
<li>Her anesteziden önce hava yolunu inceleyin, test seçimini öyküye, muayeneye ve girişime dayandırın. [[K7 s. 552–553]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="01a"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik">← İçindekiler</a><a href="#/dersler/klinik/01b">Sonraki: Premedikasyon, perioperatif dokümantasyon ve olgu tartışması →</a></nav></section>`
  };

  function soru(no,kok,kaynak,veriler) {
    return {no,kok,kaynak,kagit:'Paper B · Klinik anestezi',onermeler:veriler.map(([t,d,n])=>({t,d,n}))};
  }
  VERI.sorular['kl01a-1'] = soru(1,'Preoperatif görüşme ve ASA sınıfı','[[K7 s. 544–547]]',[
    ['Cerrahi seçeneklerin yarar ve risklerini tartışmak anestezistin sorumluluğudur.',false,'Girişim seçeneklerini cerrah veya işlemi yapan hekim tartışır. [[K7 s. 545]]'],
    ['Yakın geçmişte kullanılan ilaçların güncel listesi değerlendirmeye dahildir.',true,'İlaç listesi, alerjiler ve önceki anesteziye yanıt birlikte kaydedilir. [[K7 s. 544]]'],
    ['ASA 3, işlevleri bir ölçüde sınırlayan ağır sistemik hastalığı tanımlar.',true,'Bir miktar işlev kaybı ile ağır sistemik hastalığın birlikteliği üçüncü sınıftır. [[K7 s. 546]]'],
    ['ASA 5, beyin ölümü gerçekleşmiş organ donörünü tanımlar.',false,'Organları bağış için alınacak beyin ölümü gerçekleşmiş hasta ASA 6’dır. [[K7 s. 546]]'],
    ['ASA sınıfındaki E eki elektif girişimi gösterir.',false,'E eki acil girişimi belirtir. [[K7 s. 547]]']
  ]);
  VERI.sorular['kl01a-2'] = soru(2,'Organ sistemleri ve perioperatif risk','[[K7 s. 547–551]]',[
    ['Elektif cerrahi kararı tek başına koroner hastalığı araştırma endikasyonunu değiştirmez.',true,'Endikasyon benzer klinik durumdaki diğer hastalarla aynıdır. [[K7 s. 547–548]]'],
    ['Dört saatten uzun cerrahi postoperatif solunum komplikasyonlarıyla ilişkilidir.',true,'Cerrahi süresinin dört saati aşması kitapta sayılan risk etkenlerindendir. [[K7 s. 548]]'],
    ['HbA1c yalnızca ameliyat sabahındaki glukozu yansıtır.',false,'HbA1c uzun dönem glukoz kontrolünün yeterliliğini değerlendirmeye yarar. [[K7 s. 549]]'],
    ['Koroner stentten hemen sonra ikili antiagregan tedaviyi aniden kesmek enfarktüs riskini artırır.',true,'Stentten hemen sonraki dönemde tedavinin birden kesilmesi akut miyokart enfarktüsü riskini yükseltir. [[K7 s. 550]]'],
    ['Yazarlar haftada birçok kez reflü yakınması olan hastayı artmış aspirasyon riskiyle ele alır.',true,'Tekrarlayan yakınmalarda yazarlar ilaç ve hava yolu tekniğini artmış riske göre seçer. [[K7 s. 551]]']
  ]);
  VERI.sorular['kl01a-3'] = soru(3,'Muayene ve test yorumu','[[K7 s. 551–553]]',[
    ['Dişsiz hastada anestezi maskesinin yüze oturması kolaylaşır.',false,'Dişsizlik maske uyumunun yetersiz olabileceğini düşündürür. [[K7 s. 552]]'],
    ['Rejyonal anestezi öncesinde odaklanmış nörolojik muayene başlangıç defisitlerini belgeler.',true,'Muayene, girişimden önce var olan defisiti kaydetmeye yarar. [[K7 s. 551–552]]'],
    ['Duyarlılık hesabında payda tüm pozitif testlerdir.',false,'Duyarlılığın paydası gerçekte hasta olanların tamamıdır. [[K7 s. 553]]'],
    ['Özgüllüğü yüksek bir testin yanlış pozitiflik oranı düşüktür.',true,'Yüksek özgüllükte hastalığı olmayanlar nadiren pozitif sonuç alır. [[K7 s. 552]]'],
    ['Preoperatif gebelik testi için hastanın izni gerekir.',true,'Birçok merkezde rutin uygulanması hastanın iznini alma gereğini kaldırmaz. [[K7 s. 553]]']
  ]);
})();
