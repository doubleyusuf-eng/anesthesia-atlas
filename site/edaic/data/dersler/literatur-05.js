VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';
  const ref = n => '[[L11 s. ' + n + ']]';
  function oner(id, derece, sayfa, metin) {
    return `<li id="lt05-r${id.replace('.', '-')}"><strong>R${id}</strong> <span class="lt05-derece">${derece}</span> ${metin} ${ref(sayfa)}</li>`;
  }
  function sekil(ad, baslik, aciklama) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="lt05_${ad}"></div><p class="viz-cap"></p><p class="viz-foot">${aciklama}</p></div>`;
  }
  const nav = [
    ['gorusme','Görüşme'], ['kalp','Kalp ve böbrek'], ['havayolu','Solunum ve hava yolu'],
    ['pihti','Hemostaz'], ['rezerv','Kırılganlık ve bakım'], ['ilac','Diyabet ilaçları'],
    ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
  ];
  SAYFALAR['dersler/literatur/05'] = {
    grup:'dersler', eyebrow:'Güncel literatür · ESAIC · 2025',
    baslik:'ESAIC 2024: elektif kalp dışı cerrahi öncesi erişkin değerlendirmesi',
    lede:'Elektif bir girişim öncesinde hangi risk ölçülebilir, hangisi tedaviyle azaltılabilir ve kalan risk hastaya nasıl anlatılır? [[L11 s. 28]]',
    html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${nav.map(([id, ad]) => `<button type="button" data-scroll="lt05-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="lt05-gorusme"><h2>İlk görüşmeden ameliyat gününe</h2>
<aside class="card"><h3>Kılavuzun künyesi</h3>
<p>Massimo Lamperti, Carolina S. Romero, Fabio Guarracino ve arkadaşlarının Avrupa Anesteziyoloji ve Yoğun Bakım Derneği (ESAIC) adına hazırladığı 2024 güncellemesi, European Journal of Anaesthesiology dergisinin 2025 cildinde yayımlandı (42, 1–35). [[L11 s. 1]]</p>
<p>Hedef grup elektif kalp dışı cerrahiye hazırlanan erişkinlerdir. [[L11 s. 2]] Endoskopi ve girişimsel radyoloji gibi ameliyathane dışında sedasyon veya anestezi gerektiren işlemler de değerlendirmeye dahildir. [[L11 s. 3]]</p>
<p>GRADE sisteminde 1 güçlü, 2 zayıf öneriyi, A yüksek, B orta, C düşük kaliteli kanıtı gösterir. Çok düşük kaliteli kanıta dayanan klinik uygulama ifadeleri (CPS) panel uzlaşısını bildirir. [[L11 s. 4]]</p>
<p>2018 sürümü değerlendirmenin nasıl yapılacağına odaklanmıştı. [[L11 s. 5]] Güncelleme zamanlamayı ve tele-tıbbı ele alıyor, organ değerlendirmesini optimizasyon, yeni ilaçların yönetimi ve ameliyat sonrası yoğun bakım planıyla birleştiriyor. [[L11 s. 5]] [[L11 s. 28]]</p></aside>
<ul><li>İlk görüşme poliklinikte yapılır. Tele-tıp ve standart anketler erişimi kolaylaştırabilir. [[L11 s. 6–7]]</li><li>Tanı veya tedavi düzenlemesi gerektiren hastayı ilgili uzmana yönlendirin. Deneyimli anestezist değerlendirmeyi koordine eder. [[L11 s. 6]]</li></ul>
${sekil('zaman','Ameliyat öncesi 30 günlük pencere','İlk görüşme, tedavi için ayrılan süre ve son kontrol farklı amaçlar taşır. [[L11 s. 6]]')}
<h3>Poliklinik ve zamanlama</h3><ul class="lt05-oneriler">
${oner('1.1','1C',6,'Ameliyat günü iptallerini ve hastanede kalış süresini azaltmak için anestezi değerlendirmesini erken dönemde, hasta henüz yatmadan poliklinikte yapın.')}
${oner('1.2','1B',6,'Hastaların anestezi öncesi bakıma erişimini kolaylaştırmak ve memnuniyetini artırmak için tele-tıp ile standart soru formlarını değerlendirmenin bir parçası olarak kullanın.')}
${oner('1.3','CPS',6,'İlk değerlendirmeyi ameliyat gününden önce, tercihen önceki 30 gün içinde yapın. [[L11 s. 6]] Ameliyatı üstlenen anestezist, ameliyattan önceki 48 saat içinde kapsamlı değerlendirmeyi güncellemelidir.')}
${oner('1.4','CPS',6,'Yüksek riskli hastayı planlanan girişimden önceki 30 gün içinde mümkün olduğunca erken görün. [[L11 s. 6]] Böylece hastalıkların tedavisini düzenlemek ve hastanın cerrahiyi kaldırma kapasitesini artırmak için zaman kalır.')}
</ul><h3>Konsültasyondan ne bekliyoruz?</h3><ul class="lt05-oneriler">
${oner('2.1','CPS',6,'Doğru tanıyı koymak için ilgili uzmana, örneğin kardiyoloji, göğüs hastalıkları veya alerji uzmanına başvurun. [[L11 s. 6]] Altta yatan durum iyileştirilebiliyorsa tedavi planını ve gereken süreyi belirleyin. [[L11 s. 6]] Anestezist riski ancak bu süreç sonunda, hasta ulaşılabilir en iyi duruma geldiğinde tahmin edebilir.')}
${oner('2.2','CPS',6,'Preoperatif değerlendirmeyi deneyimli bir anestezist koordine etmeli ve gerektiğinde olguyu birden fazla uzmanlık alanının katıldığı ekip toplantısında tartışmaya açmalıdır.')}
</ul><p>İlk görüşmede sorulacak soru, hastanın riskinin hangi bölümünün girişimden (örneğin mortalitesi %5’in üzerindeki yüksek riskli girişimler), hangi bölümünün kendi hastalıklarından kaynaklandığıdır. [[L11 s. 5, 7]] Yüksek riskli hastada her bir olumsuz sonucun olasılığını ayrı ele almak, hastaya açıklamak ve kayda geçirmek, uygun perioperatif bakım düzeyini seçmeye yardım eder. [[L11 s. 7]]</p>
<p>Telefon veya görüntülü görüşmeyi yüz yüze değerlendirmeyle karşılaştıran çalışmalarda ameliyat iptal oranları benzer bulunmuştur. [[L11 s. 7]] Erken poliklinik değerlendirmesi üzerine çalışmalar ise daha az laboratuvar testi ve konsültasyon, daha kısa yatış ve daha az iptal bildirmiştir. [[L11 s. 7]] Bu yüzden görüşmenin zamanı ile görüşmenin hangi araçla yapıldığı ayrı sorulardır. [[L11 s. 5]]</p></section>

<section class="wrap blk ders-sec" id="lt05-kalp"><h2>Kardiyak riski, işlevsel kapasiteyi ve böbrek riskini ayırmak</h2>
<p class="intro">Cerrahi sonrası kardiyak olay olasılığı, hastanın efor rezervi ve günlük yaşamda beklediği bağımsızlık farklı araçlarla değerlendirilir. [[L11 s. 6]]</p>
<ul><li>Kardiyak olay için RCRI, rezerv için yüksek riskli hastada DASI ve natriüretik peptit, işlev kaybı için WHODAS 2.0 kullanılır. [[L11 s. 6, 9–10]]</li><li>Kronik böbrek hastalığında eGFR ve proteinüri birlikte değerlendirilir. [[L11 s. 6, 16]]</li></ul>
${sekil('risk','DASI puanından tahmini efor kapasitesine','RCRI olay riskini, DASI günlük etkinlik kapasitesini, WHODAS 2.0 işlev kaybını ele alır. [[L11 s. 6]]')}
<h3>Kardiyovasküler değerlendirme</h3><ul class="lt05-oneriler">
${oner('3.1','2C',6,'Preoperatif risk sınıflaması için Revize Kardiyak Risk İndeksi (RCRI) puanını kullanmayı düşünün.')}
${oner('3.2','2C',6,'Ameliyat öncesi kan tetkiki isterken, hem hasta yüksek riskliyse (RCRI >2) hem de yüksek riskli cerrahi geçirecekse biyobelirteç olarak natriüretik peptitleri kullanmayı düşünün.')}
${oner('3.3','1A',6,'Tıbbi karar verirken işlevsel kapasiteyi hastanın öznel metabolik eşdeğer (MET) tahminine dayandırmaktan kaçının. [[L11 s. 6]] Hastanın tahmini ile egzersiz stres testinde ölçülen MET arasındaki ilişki zayıftır. [[L11 s. 6]] Seçilmiş kişilerde öznel MET, ameliyat öncesi performansın dolaylı göstergesi olabilir, ancak kardiyopulmoner egzersiz testinin yerini tutmaz.')}
${oner('3.4','1C',6,'Yüksek riskli cerrahi geçirecek yüksek riskli hastada kardiyak rezervi değerlendirirken natriüretik peptit ölçümünü Duke Aktivite Durum İndeksi (DASI) anketiyle birleştirin.')}
${oner('3.5','1C',6,'Yüksek riskli hastada ameliyattan önce Dünya Sağlık Örgütü Yetiyitimi Değerlendirme Çizelgesi 2.0’ı (WHODAS 2.0) doldurun. [[L11 s. 6]] Sonuç, ameliyat sonrası işlev kaybı riskini hastayla konuşurken yararlı olabilir.')}
</ul><p><b>RCRI nasıl hesaplanır?</b> Yüksek riskli cerrahi, iskemik kalp hastalığı öyküsü, konjestif kalp yetersizliği öyküsü, serebrovasküler hastalık öyküsü, ameliyat öncesi insülin tedavisi ve serum kreatinininin 2 mg/dL üzerinde olması birer puandır. [[L11 s. 9]] Toplam 0 düşük, 1–2 orta, 3 veya daha fazla puan yüksek risktir. [[L11 s. 9]]</p>
<p><b>DASI hastaya ne sorar?</b> Hasta öz bakım, ev içinde ve dışında yürüme, merdiven çıkma, koşma, ev ve bahçe işleri, cinsel etkinlik, boş zaman etkinlikleri ve ağır spor yapabilme durumunu bildirir. [[L11 s. 10]] Yapılabilen her etkinliğin ağırlığı farklıdır, yapılamayan etkinlik sıfır puan getirir ve toplam puan 0 ile 58,2 arasında değişir. [[L11 s. 10]]</p>
<p>Puan yükseldikçe işlevsel durum daha iyidir. [[L11 s. 10]] Kılavuzda aktarılan bir çalışmada 34 veya daha düşük puan, miyokard hasarı, enfarktüs, orta veya ağır komplikasyon ve yeni işlev kaybı riskiyle ilişkiliydi. [[L11 s. 10]] Buna karşılık artan iş yüküyle bisiklet ergometresinde yapılan kardiyopulmoner egzersiz testi (CPET), cerrahi stresi tolere etme kapasitesini değerlendirmede referans yöntemdir. [[L11 s. 9]]</p>
<h3>Yatak başı ultrason hangi soruyu yanıtlar?</h3><ul class="lt05-oneriler">
${oner('4.1','2B',6,'İvedi veya acil cerrahi öncesinde kardiyovasküler ek hastalık yönünden kaygı varsa eğitimli bir anestezistin odaklanmış kalp ve akciğer ultrasonu (POCUS) yapmasını düşünün. [[L11 s. 6]] Amaç önemli kardiyak anormallikleri saptamak, kardiyoloji görüşü istemek ve daha kapsamlı kardiyovasküler izlem başlatmaktır. [[L11 s. 6]] İnceleme cerrahiyi geciktirmemelidir.')}
${oner('4.2','2B',6,'Elektif yüksek riskli cerrahi öncesinde odaklanmış kardiyak POCUS’un postoperatif morbiditeyi azalttığına ilişkin ikna edici kanıt yoktur. [[L11 s. 6]] Bu ifade, bilinen kronik kalp yetersizliği veya koroner arter hastalığı olan ve olmayan hastaları kapsar.')}
</ul><h3>Kronik böbrek hastalığında iki eksen</h3><ul class="lt05-oneriler">
${oner('7.1','1C',6,'Bilinen kronik böbrek hastalığında ameliyat öncesi tahmini glomerüler filtrasyon hızını (eGFR) ve proteinüriyi nicel olarak belirleyin. [[L11 s. 6]] İki ölçüm birlikte ameliyat sonrası akut böbrek hasarı ve mevcut kronik hastalığın kötüleşmesi açısından risk sınıflamasına hizmet eder.')}
${oner('7.2','2C',6,'Ameliyattan sonra akut böbrek hasarı gelişmesi ve kronik böbrek hastalığının ilerlemesi hakkında ek prognostik bilgi için NT-proBNP ölçümünü eGFR ile birlikte değerlendirmeyi düşünün.')}
</ul><p>eGFR aynı kreatinin değerinin farklı hastalarda ne anlama geldiğini yorumlamaya yardım eder. [[L11 s. 16]] Kılavuz tablosunda eGFR 60–89 mL/dk/1,73 m² iken işlev hafif, 45–59 iken hafif-orta, 30–44 iken orta-ileri, 15–29 iken ileri derecede azalmıştır. [[L11 s. 16]] Değer 15’in altına indiğinde böbrek yetmezliği, çok yüksek postoperatif komplikasyon ve çok yüksek 30 günlük ölüm riski tanımlanır. [[L11 s. 16]]</p>
</section>

<section class="wrap blk ders-sec" id="lt05-havayolu"><h2>Solunum öyküsünden hava yolu planına</h2>
<p class="intro">Aktif SARS-CoV-2 enfeksiyonunun taranması ve ağır enfeksiyon geçirmiş kişinin kardiyorespiratuvar rezervinin değerlendirilmesi iki ayrı klinik sorudur. [[L11 s. 12]]</p>
<ul><li>Aktif enfeksiyon taramasında antijen testi semptomlu hastaya ayrılır. Asemptomatik hastada toraks BT tarama amacıyla kullanılmaz. [[L11 s. 12]]</li><li>COVID-19 nedeniyle yoğun bakım veya ara bakım gerekmişse ekokardiyografi, toraks BT ve CPET ile kapsamlı değerlendirmeyi düşünün. [[L11 s. 12]]</li></ul>
${sekil('solunum','Hava yolu muayenesinde ağız açıklığı ve orofarenks','Hava yolu planı ameliyathane dışındaki girişimleri ve anestezi sonrası bakımı da kapsar. [[L11 s. 13]]')}
<h3>SARS-CoV-2</h3><ul class="lt05-oneriler">
${oner('5.1','1C',6,'Virüsün yüzeyindeki özgül proteinleri saptayan ameliyat öncesi antijen testini yalnız semptomu olan hastalarda yapın.')}
${oner('5.2','1C',6,'Semptomu olmayan hastalarda SARS-CoV-2 tanısı için tarama amacıyla toraks bilgisayarlı tomografisi (BT) kullanmayın.')}
${oner('5.3','CPS',6,'Daha önce klinik ve radyolojik olarak SARS-CoV-2 enfeksiyonu tanısı almış, bu nedenle yoğun bakım veya ara bakıma yatması gerekmiş hastaneye yatırılan hastada daha kapsamlı kardiyorespiratuvar değerlendirmeyi düşünün. [[L11 s. 6]] Kılavuz ekokardiyografi, toraks BT ve CPET’i sayar.')}
</ul><p>Asemptomatik hastalarda SARS-CoV-2 prevalansı düşüktür (%0,76); tarama amaçlı toraks BT’nin yanlış pozitif bulguları cerrahinin gereksiz ertelenmesine yol açabilir. [[L11 s. 12]]</p><h3>Hava yolunda asgari değerlendirme</h3><ul class="lt05-oneriler">
${oner('6.1','1C',6,'Herhangi bir girişimden önce hastanın hava yolunu değerlendirin.')}
${oner('6.2','1A',6,'İşlem öncesi hava yolu değerlendirmesinin hem pozitif hem negatif öngörü değerini iyileştirmek için birden çok testi birlikte kullanın.')}
${oner('6.3','2C',6,'Hava yolu değerlendirmesindeki asgari test kümesini hastaya göre seçin. [[L11 s. 6]] Altta yatan özgül hastalık değiştikçe gerekli testler de değişebilir.')}
${oner('6.4','1C',6,'Anestezi sonrası bakımı da içeren kapsamlı risk değerlendirmesinde asgari test kümesine anatomik muayeneye ek olarak fizyolojiyi, ortamı, cihazları, uygulayıcının ve ekibin deneyimini dahil edin.')}
${oner('6.5','CPS',6,'Hava yolu değerlendirmesinde ultrason gibi araçla yapılan testlerin gerekliliği konusunda öneride bulunmak için daha fazla kanıt gereklidir.')}
${oner('6.6','1C',6,'Zor hava yolu öngörüldüğünde veya önceden yaşandığında hastayı yeterince bilgilendirin ve uyanık entübasyon gibi özel işlemler için onam alın. [[L11 s. 6]] Gelecekte hava yolu yönetimi gerektiren girişimlerde gösterebilmesi için hastaya bir uyarı formu verin.')}
</ul><p><b>Anatomi.</b> Kesici dişler arası açıklığın 3 cm’den az olması, mandibula hipoplazisi, üst dudak ısırma testi, Mallampati görünümü, ağız içi kitle, yüz veya boyun skarı muayenenin farklı parçalarıdır. [[L11 s. 14]] Tiromental mesafe, krikotiroid membranın elle bulunabilmesi, boyun çevresi ve hareketi ile geçirilmiş boyun cerrahisi veya radyoterapi de değerlendirilir. [[L11 s. 14]]</p>
<p><b>Fizyoloji ve ortam.</b> Mevcut hipoksemi, şant, şok, kalp yetersizliği, anemi, sepsis, artmış oksijen tüketimi, obezite ve obstrüktif uyku apnesi fizyolojik değerlendirmeye girer. [[L11 s. 14]] Ekstübasyon sonrasındaki komplikasyon riski de bu aşamada ele alınır. [[L11 s. 14]] Uygulama yeri, cerrahla ortak hava yolu, erişilebilir cihazlar, ekip eğitimi ve seçilen teknikte deneyim aynı anatomik muayeneye farklı bir klinik anlam kazandırabilir. [[L11 s. 14]]</p></section>
<section class="wrap blk ders-sec" id="lt05-pihti"><h2>Antitrombotik tedavi sürerse ve kesilirse ne olur?</h2>
<p class="intro">Girişimin kanama riski ilk ayrımı belirler. [[L11 s. 18]] Tromboz riski yüksekse sonraki soru, işlemin güvenle ertelenip ertelenemeyeceğidir. [[L11 s. 20]]</p>
${sekil('antikoag','Oral antikoagülan kullanan hasta','Şemada minör kanama riski ile düşük kanama riski ayrı dallardır. [[L11 s. 18]]')}
<h3>Girişim öncesi ilaç kararı</h3><ul class="lt05-oneriler">
${oner('8.1','2C',6,'Elektif girişimlerde antitrombotik tedaviyi perioperatif dönemde sürdürme kararını verirken cerrahinin kanama riskini, hastaya özgü etkenleri ve kullanılan antitrombotik ilacın özelliklerini birlikte tartın.')}
${oner('8.2','1C',6,'Antiplatelet tedaviyi elektif perkütan koroner girişimden sonra 6 ay, acil koroner girişimden sonra 12 ay sürdürün. [[L11 s. 6]] İlaç kaplı balon anjiyoplastisinden sonra ikili antiplatelet tedavi en az 1, en çok 12 ay sürebilir. [[L11 s. 6]] Süreyi hastalığın stabil veya instabil, kronik veya akut oluşu, tıkalı damarın çapı, stent içi restenoz varlığı, darlık gelişen stentin tipi ve kanama riski belirler.')}
${oner('8.3','1A',6,'Acil veya ivedi girişim öncesinde antikoagülan yönetimini ilacın farmakokinetiğine, etkisini geri çeviren ajana erişime, hastanın böbrek işlevine ve majör kanama olasılığına göre düzenleyin.')}
${oner('8.4','2C',6,'Antikoagülan veya antiplatelet ilacı kesmenin gerekip gerekmediğine karar verirken kanama riskini tromboz riskiyle birlikte tartın.')}
${oner('8.5','2C',6,'Önceden perkütan koroner girişim geçiren hastada perioperatif antiplatelet tedaviyi planlamak için yararları ve riskleri dikkatle değerlendirin.')}
${oner('8.6','2C',7,'Kalp dışı cerrahi öncesindeki değerlendirmeye, hastanın ve bakım verenlerin antitrombotik tedaviyi perioperatif dönemde nasıl yöneteceklerini öğrenecekleri bir eğitim programı ekleyin.')}
</ul>
${sekil('ikili','İkili antiplatelet tedavide dört olasılık','Tromboz riski yüksek hastada girişimin zamana duyarlılığı, erteleme ve köprüleme dallarını ayırır. [[L11 s. 20]]')}
<p><b>İlaç aralığının anlamı.</b> Minör kanama riski taşıyan işlemde günde iki kez alınan dabigatran veya apiksabanın ameliyattan 24 saat önceki akşam dozu atlanabilir. [[L11 s. 18]] Aynı dalda günde bir kez kullanılan rivaroksaban veya edoksaban sürdürülür. [[L11 s. 18]] Düşük kanama riskinde ise bu dört ilaç için ara 24 saattir, K vitamini antagonisti düşük INR düzeyinde sürdürülebilir veya kısa süre kesilebilir. [[L11 s. 18]]</p>
<p>Kanama riski yüksek, tromboz riski düşük girişimlerde doğrudan oral antikoagülana 48 saat ara verilir. [[L11 s. 18]] Son 3 ay içinde inme, tekrarlayan venöz tromboemboli riskinin yüksekliği, sol ventrikül apeksinde trombüs veya inme riski çok yüksek atriyal fibrilasyon varsa girişimin ertelenip ertelenemeyeceği belirleyici olur; ertelenemiyorsa şema hem K vitamini antagonisti hem NOAC kullanan hastayı köprüleme tedavisine yönlendirir. [[L11 s. 18]] Mekanik kalp kapağı bulunan ve K vitamini antagonisti kullanan hastalar ise doğrudan köprüleme dalına bağlanır. [[L11 s. 18]]</p>
<p><b>Koroner girişimden geçen süre ve köprüleme (Şekil 2).</b> İkili antiplatelet tedavide yüksek kanama riskli cerrahi planlandığında trombotik risk (son 6 ayda perkütan girişim, son 12 ayda akut koroner sendrom veya yüksek stent trombozu riski) yoksa P2Y12 inhibitörü kesilip aspirin sürdürülür; yüksek risk varsa ve cerrahi zamana duyarlı değilse işlem ertelenir, zamana duyarlıysa glikoprotein IIb/IIIa inhibitörü veya kangrelor ile köprüleme yapılır. [[L11 s. 20]] Koroner stentli hastalarda kalp dışı cerrahi sonrası 90 günlük majör kardiyak ve serebrovasküler olay (MACCE) sıklığı %15, tüm nedenli ölüm %3 ve akut miyokart enfarktüsü/kardiyovasküler ölüm %2,8 (yarısı taburculuk sonrası) bildirilmiştir; yakın dönem enfarktüs (OR 6,10), kronik böbrek hastalığı (OR 2,98), insüline bağımlı diyabet (OR 2,46) ve majör kanama (OR 2,6) riski belirgin artırır. [[L11 s. 19]] Kalça kırığında preoperatif antikoagülan (NOAC veya VKA) kullanımı 30 günlük mortaliteyi artırmamış, ancak antiplatelet ilaçlar transfüzyon ve 30 günlük mortaliteyle ilişkili bulunmuştur; 293 diş işleminde %4 postoperatif kanama saptanmış ve kombine antikoagülan + antiplatelet tedavinin kanama ilişkisini (P &lt; 0,001) gösterdiği bildirilmiştir. [[L11 s. 19–20]] Aynı şekilde bariatrik cerrahide preoperatif antikoagülan kullananlarda 30 günlük komplikasyon (%8,73’e karşı %3,36) ve kanama (%3,78’e karşı %0,88) oranları daha yüksek seyreder. [[L11 s. 20]]</p>
<h3>Koagülopati ve faktör replasmanı</h3><ul class="lt05-oneriler">
${oner('8.7','2C',7,'Sirozla birlikte belirgin koagülopati bulunan hastalarda ve traneksamik asit verilen hiperkoagülabilite durumunda perioperatif pıhtılaşmayı değerlendirmek için tromboelastometri ve tromboelastografiden yararlanmayı düşünün.')}
${oner('8.8','2B',7,'Hemofilide perioperatif dönemde önceden belirlenen pıhtılaşma faktörü aralığına en iyi şekilde ulaşmak için gerçek vücut ağırlığına göre düzenlenen tedaviye kıyasla farmakokinetiğe göre yönlendirilen tedaviyi tercih edin.')}
${oner('8.9','1C',7,'Hemofili, von Willebrand hastalığı veya faktör X eksikliği olan hastaların bakımını birden fazla uzmanlık alanının katıldığı, eşgüdümlü bir ekiple yürütün.')}
</ul></section>

<section class="wrap blk ders-sec" id="lt05-rezerv"><h2>Kırılganlık, prehabilitasyon ve ameliyat sonrası bakım yeri</h2>
<p class="intro">Düşük riskli bir işlem planlansa bile hastanın kırılganlığı ameliyat sonrası sonuçlar, özellikle deliryum açısından bilgi verir. [[L11 s. 7]]</p>
<ul><li>Fiziksel kırılganlık saptandığında biliş, beslenme ve eşlik eden hastalıklar geriatriyle birlikte değerlendirilir. [[L11 s. 7, 22–23]]</li><li>Stabil kalp hastasında elektif majör cerrahi sonrası yoğun bakım yatışı seçicidir. Servisin izlem olanakları, ara bakım ve 24 saatlik derlenme ünitesi kararda rol oynar. [[L11 s. 7, 25]]</li></ul>
${sekil('bakim','Hastanın yürüyüşünde ne gözlenir?','Kırılganlık taraması, düzeltilebilir sorunların tedavisi ve ameliyat sonrası izlem yeri ayrı kararlardır. [[L11 s. 7]]')}
<h3>Kırılganlık saptandığında</h3><ul class="lt05-oneriler">
${oner('9.1','1C',7,'Postoperatif sonuçları öngörmede, özellikle deliryum riskini değerlendirirken, etkili bir araç olarak kırılganlık testi kullanın.')}
${oner('9.2','1C',7,'Anestezi öncesi fizik muayenede kırılganlık fenotipi görülüyorsa Klinik Kırılganlık Ölçeği’ni (CFS) kullanın. [[L11 s. 7]] Bilişsel durumun, beslenmenin ve eşlik eden hastalıkların iyileştirilmesi için geriatri değerlendirmesi isteyin ve mümkün olduğunda zamana duyarlı veya elektif girişimi bu amaçla erteleyin.')}
${oner('9.3','1C',7,'Uygulanabilirliği ve öngörü değeri yüksek olduğu için Klinik Kırılganlık Ölçeği’ni kullanın.')}
</ul><p>CFS, kişinin genel sağlığını ve günlük işlerini yapabilmesini hareketlilik, işlev, eşlik eden hastalıklar ve bilişsel durumla birlikte değerlendirir. [[L11 s. 23]] Klinik değerlendirmeye dayanması uygulamayı kolaylaştırır, ancak gözlemcilerin aynı kişiyi farklı değerlendirmesine de yol açabilir. [[L11 s. 23]]</p>
<p>Fried fenotipi güçsüzlük, yavaşlık, fiziksel etkinliğin azlığı, tükenmişlik ve istemsiz kilo kaybı üzerinden fiziksel kırılganlığı tanımlar. [[L11 s. 23]] Her bulgu bir puandır ve toplam 0–5 arasında değişir. [[L11 s. 23]] Edmonton ölçeği ise bilişten sosyal desteğe, ilaç kullanımından kontinansa kadar dokuz alanı tarar, ancak daha basit araçlara göre daha çok zaman ve kaynak gerektirir. [[L11 s. 23]]</p>
<h3>Ameliyat öncesi hazırlık ve izlem kararı</h3><ul class="lt05-oneriler">
${oner('10.1','2B',7,'Kalp dışı cerrahi geçirecek hastalarda prehabilitasyonun rolü belirlenmelidir.')}
${oner('10.2','2C',7,'Kalp dışı cerrahiye hazırlanan hastalarda ameliyattan önce beslenme desteğini değerlendirin.')}
${oner('11.1','1C',7,'Stabil kalp hastalığı olan ve elektif majör cerrahi geçiren hastaları rutin olarak yoğun bakıma yatırmayın. [[L11 s. 7]] Bu grupta yarar ve risklerin multidisipliner değerlendirilmesinden sonra yoğun bakıma seçici yatış daha uygun olabilir.')}
</ul><p>Prehabilitasyon çalışmalarının sonuçları cerrahi gruplarına göre değişir. [[L11 s. 24]] Pankreatikoduodenektomi öncesinde prehabilitasyonla standart bakımın karşılaştırıldığı çalışmada toplam komplikasyon veya ciddi komplikasyon sayısı farklı bulunmamıştır. [[L11 s. 24]] Pankreas cerrahisinden önce yedi günlük oral immünbeslenme desteği verilen başka bir çalışmada da komplikasyonlar ve hastanede kalış süresi açısından fark gösterilememiştir. [[L11 s. 24]]</p>
<p>İnflamatuvar bağırsak hastalığı nedeniyle cerrahiye hazırlanan hastalarda kişiye özel beslenme danışmanlığı ve gerektiğinde oral destek, ameliyat öncesi vücut kompozisyonunu iyileştirmiştir. [[L11 s. 24]] Bunun daha az postoperatif komplikasyona dönüşüp dönüşmediği belirsizdir. [[L11 s. 24]] Bu ayrım, R10.2’de belirli bir ürün veya değişmez bir tedavi süresi verilmemesini anlamaya yardım eder. [[L11 s. 7]]</p>
<p>Bakım yerini seçerken servisteki personel ve monitörizasyon olanakları, kötüleşen hastada desteği artırma imkânı ve erken uyarı sistemlerine erişim hesaba katılır. [[L11 s. 25]] Ara bakım veya anestezi ekibinin yönettiği 24 saatlik derlenme ünitesi uygun hastalarda seçenek olabilir. [[L11 s. 25]] Kardiyovasküler olaylar ve enfeksiyonlar daha geç de ortaya çıkabildiği için izlem ilk 24–48 saatin ötesine uzatılabilir. [[L11 s. 25]]</p></section>

<section class="wrap blk ders-sec" id="lt05-ilac"><h2>GLP-1 agonistleri ve SGLT2 inhibitörleri</h2>
<p class="intro">Bu güncellemede GLP-1 reseptör agonistleri için karar mide içeriği ve aspirasyon, SGLT2 inhibitörleri içinse sıvı kaybı ve öglisemik ketoasidoz ekseninde verilir. [[L11 s. 25]]</p>
${sekil('mide','GLP-1 agonisti kullanan hastada son doz ve işlem günü','Haftalık enjeksiyonda ilacın hangi amaçla verildiği, günlük tedavide ise işlem günü dozunun atlanması önemlidir. [[L11 s. 25]]')}
<h3>GLP-1 agonistleri · 2024 panelinin uzlaşı ifadeleri</h3><ul class="lt05-oneriler">
${oner('12.1','CPS',7,'Haftalık enjeksiyon şeklindeki GLP-1 agonistine, uzun yarı ömrü nedeniyle, sedasyon veya anestezi gerektiren planlı girişimden en az 1 hafta önce ara verin. [[L11 s. 7]] İlaç obezite tedavisi için veriliyorsa önerilen ara 2 haftadır (üç yarı ömür).')}
${oner('12.2','CPS',7,'Günlük oral veya subkutan GLP-1 agonistine işlem günü ara verin.')}
${oner('12.3','CPS',7,'Cerrahi için olağan açlık sürelerine uyulsa bile, ilacı girişimden bir hafta önce bırakmanın gecikmiş mide boşalması riskini ortadan kaldırdığına ilişkin kanıt yoktur.')}
${oner('12.4','CPS',7,'GLP-1 agonisti alan hastada herhangi bir girişimden önceki 24 saat boyunca berrak sıvılardan oluşan bir diyet düşünün.')}
${oner('12.5','CPS',7,'Gastrointestinal yakınması olmasa bile GLP-1 agonisti alan her hastayı dolu mide açısından riskli kabul edin.')}
${oner('12.6','CPS',7,'Mümkün olduğunda mide ultrasonu yapın. [[L11 s. 7]] İçerik saptanır ve aspirasyon açısından yüksek riskli bulunursa sedasyon veya genel anesteziyle devam etmeye karar vermeden önce hastayı bu risk hakkında bilgilendirin.')}
${oner('12.7','CPS',7,'İşlem ertelenmesi istenmeyecek kadar acilse hızlı seri indüksiyon ve endotrakeal entübasyon önerilir.')}
</ul><p>İlacın mide boşalmasını yavaşlatması daha erken tokluğa ve besin alımının azalmasına katkıda bulunur. [[L11 s. 26]] Aynı etki, uzamış açlığa rağmen midede katı içerik kalabilmesinin nedenidir. [[L11 s. 26]] Olgu bildirimlerinde 18 saatlik açlıktan sonra bile gecikmiş mide boşalması tarif edilmiştir. [[L11 s. 26]]</p>
<p>Son doz ile ilk atlanan dozun tarihi karıştırılmamalıdır; günlük oral veya subkutan GLP-1 agonistinde son doz işlemden bir gün önce alınır ve işlem günü doz atlanır, haftalık enjeksiyonda ise diyabet için en az bir hafta, obezite yönetimi için en az iki hafta (üç yarı ömür) önce son doz verilir. [[L11 s. 26–27]] Şekil 4 haftalık enjeksiyonda glisemik kontrol ve obezite endikasyonlarını ayrı gösterir. [[L11 s. 27]] İlaç kesintisinin planlanmış olması, mide içeriğini ve aspirasyon riskini işlem günü değerlendirme gereğini ortadan kaldırmaz. [[L11 s. 25]]</p>
<h3>SGLT2 inhibitörleri · 2024 panelinin uzlaşı ifadeleri</h3>
<ul><li>Elektif işlemden 3–4 gün önce SGLT2 inhibitörüne ara verilir. Bağırsak hazırlığında sıvı kaybı ve azalan kalori alımı ketoasidoz riskine katkıda bulunur. [[L11 s. 7, 27]]</li><li>İlaç zamanında kesilmediyse işlem günü biyokimyada anyon açığına bakılır. Değer >12 ise işlem ertelenip kan β-hidroksibütiratı ölçülür. Doğrulanmış DKA’da değer genellikle >2 mmol/L’dir. [[L11 s. 28]]</li><li>Anyon açığı &lt;12 ise karar işlem, anestezi gereksinimi, açlık süresi, komorbiditeler ve diyabet yönetimine göre verilir. [[L11 s. 28]]</li></ul>
${sekil('keton','SGLT2 inhibisyonu geri emilimi nasıl değiştirir?','Anyon açığı asidoz taramasında, kan β-hidroksibütiratı ketozun doğrulanmasında kullanılır. [[L11 s. 28]]')}
<ul class="lt05-oneriler">
${oner('12.8','CPS',7,'Öglisemik diyabetik ketoasidoz riskini azaltmak için sodyum-glukoz kotransporter 2 (SGLT2) inhibitörünü elektif girişimden 3–4 gün önce kesin.')}
${oner('12.9','CPS',7,'SGLT2 inhibitörü alan hasta olağan hidrasyonunu korumak için girişimden yaklaşık 2 saat önce berrak sıvı tüketmelidir.')}
${oner('12.10','CPS',7,'Bu ilaçları kullanan hastalarda öglisemik diyabetik ketoasidozdan şüphelenin. [[L11 s. 7]] Kanda β-hidroksibütirat ölçümü tanıyı doğrulamada kullanılabilir.')}
${oner('12.11','CPS',7,'SGLT2 inhibitörü zamanında kesilmediyse endoskopi için bağırsak hazırlığı sırasında gelişen dehidratasyon keton düzeylerini yükseltebilir. [[L11 s. 7]] Hastaneden ayrılmadan önce hastanın yeterli sıvı almasını sağlayın.')}
</ul><p>SGLT2 inhibitörleri proksimal tübülde sodyum ve glukoz geri emilimini engeller. [[L11 s. 27]] Kan glukozu normale yakın kalırken keton üretimi ve asidoz gelişebildiğinden yalnız glukoza bakmak bu komplikasyonu gözden kaçırabilir. [[L11 s. 27]] Kolonoskopi hazırlığında azalan kalori alımı, bağırsak temizliğine bağlı sıvı kaybı ve azaltılan insülin dozları girişimin stresinden önce bile riski artırabilir. [[L11 s. 27]]</p>
<p>Makalenin tartıştığı bir protokolde ilaç zamanında kesilmemişse işlem günü temel biyokimya panelinden (BMP) anyon açığı hesaplanır. [[L11 s. 28]] Kanıtlanmış diyabetik ketoasidozda kan β-hidroksibütirat (BOHB) düzeyi tipik olarak 2 mmol/L’nin üzerindedir; anyon açığı 12’nin üzerindeyse işlem ertelenir, BOHB ile ketoasidoz araştırılır ve doğrulanırsa acil tıbbi tedavi gerekir. [[L11 s. 28]] Anyon açığı 12’nin altındaysa işlemin türü, gereken anestezi, açlık süresi, ek hastalıklar ve diyabet yönetimi birlikte değerlendirilerek işlemin ertelenmeden sürdürülüp sürdürülemeyeceğine karar verilir. [[L11 s. 28]] Ayrıca 45 yaş üstü yatan hastalarda perioperatif ölümlerin önemli bir bölümünün hasta ameliyathaneden ayrıldıktan sonra ortaya çıkması, organ değerlendirmesiyle birlikte postoperatif izlem planlamasının da değerini gösterir. [[L11 s. 28]]</p>
<aside class="note"><h3>Kitaptan farkı</h3><ul>
<li><a href="#/dersler/klinik/01a">Klinik 01a · Görüşme ve muayene</a> dersindeki ilk değerlendirmeye ESAIC iki zaman noktası ekler. İlk görüşme tercihen önceki 30 gündedir, sorumlu anestezist son 48 saatte kapsamlı güncelleme yapar. [[L11 s. 6]]</li>
<li><a href="#/dersler/klinik/01a">Klinik 01a · Hava yolu</a> bölümündeki anatomik muayeneyi bu kılavuzda fizyolojik rezerv, ortam, cihaz ve ekip deneyimiyle tamamlayın. [[L11 s. 6]]</li>
<li><a href="#/dersler/klinik/20a">Klinik 20a · Geriatrik değerlendirme</a> Makary ölçütlerini işlerken ESAIC klinikte kırılganlık fenotipi görüldüğünde özellikle CFS’yi seçer ve düzeltilebilir sorunlar için geriatri değerlendirmesi ister. [[L11 s. 7]]</li>
<li><a href="#/dersler/klinik/24a">Klinik 24a · ERAS ve açlık</a> dersindeki açlık planına bu güncelleme GLP-1 agonistine özgü bir karar ekler. Belirtisiz hastada da dolu mide olasılığını hesaba katın ve mümkünse mide ultrasonu yapın. [[L11 s. 7]]</li>
</ul></aside></section>
<section class="wrap blk ders-sec" id="lt05-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ESAIC 2024 güncellemesine göre bağımsız yanıtlayın.</p>
<div data-viz="mtf" data-q="lt05-1"></div><div data-viz="mtf" data-q="lt05-2"></div><div data-viz="mtf" data-q="lt05-3"></div></section>
<section class="wrap blk ders-sec" id="lt05-p2"><h2>Part II · SOE 3</h2>
<div class="card soe-soru"><h3>Vaka açılışı</h3><p>Elektif majör abdominal cerrahi planlanan hastanızın stabil kalp hastalığı ve kronik böbrek hastalığı var. Günlük etkinlikleri kısıtlı, obezite için haftalık GLP-1 agonisti kullanıyor. İlk görüşmeden ameliyat sonrası bakım yerine kadar planınızı anlatın.</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>İlk görüşmeyi 30 günlük pencerenin başına alın, gerekli tedavi ve konsültasyonlara süre bırakın, sorumlu anestezistin son 48 saatteki kontrolünü planlayın. [[L11 s. 6]]</li>
<li>RCRI’yi hesaplayın ve işlemin riskini belirleyin. [[L11 s. 6]] İkisi de yüksekse kardiyak rezerv için natriüretik peptit ve DASI’yi birleştirin. [[L11 s. 6]]</li>
<li>Akut böbrek hasarı ve kronik hastalığın ilerlemesi açısından eGFR ile proteinüriyi ölçün. [[L11 s. 6]]</li>
<li>Kırılganlık fenotipi arayın. [[L11 s. 7]] Varsa CFS uygulayın, geriatri değerlendirmesiyle iyileştirilebilecek bilişsel, beslenmeyle ilgili ve tıbbi sorunları belirleyin. [[L11 s. 7]]</li>
<li>Haftalık obezite tedavisine iki hafta ara verilmesini, önceki 24 saatte berrak sıvı diyetini ve işlem günü mümkünse mide ultrasonunu konuşun. [[L11 s. 7]]</li>
<li>Stabil kalp hastalığı nedeniyle otomatik yoğun bakım yatışı planlamayın, ekipçe risk ve yararı tartışarak ameliyat sonrası bakım yerini seçin. [[L11 s. 7]]</li>
</ol><div class="note"><b>Çizin/Anlatın.</b> Günlük ve haftalık GLP-1 tedavilerini dallandırın. Haftalık dalda endikasyona göre son dozu işaretleyin ve iki dalı işlem günü mide değerlendirmesinde birleştirin. [[L11 s. 25]]</div>
<h3>Olası ek sorular</h3><ul><li>WHODAS 2.0 ile hasta görüşmesine hangi sonucu taşırsınız? [[L11 s. 6]]</li><li>Ultrasonda aspirasyon açısından yüksek riskli içerik görürseniz ne konuşursunuz? [[L11 s. 7]]</li><li>Hasta ayrıca SGLT2 inhibitörü alıyorsa hangi komplikasyonu hangi kan testiyle araştırırsınız? [[L11 s. 7]]</li></ul></section>
<section class="wrap blk ders-sec" id="lt05-ozet"><h2>Aklında kalacak öneriler</h2><ul class="ozet">
<li>İlk görüşmeyi tedaviye zaman bırakacak şekilde planlayın, kalan riski optimizasyon sonrasında hastayla konuşun. [[L11 s. 6]]</li>
<li>Hem hasta hem cerrahi yüksek riskliyse kardiyak rezervi değerlendirmek için DASI ile natriüretik peptitleri birlikte kullanın. [[L11 s. 6]]</li>
<li>Hava yolu hazırlığında anatomik bulgulara hastanın fizyolojisini, ekibin deneyimini ve ortamın olanaklarını ekleyin. [[L11 s. 6]]</li>
<li>Antitrombotik tedavide kesintinin yol açacağı trombozla tedavinin sürmesi halinde beklenen kanamayı birlikte tartın. [[L11 s. 6]]</li>
<li>Kırılganlığı deliryum riski için değerlendirin ve stabil kalp hastasında yoğun bakım kararını ekipçe bireyselleştirin. [[L11 s. 7]]</li>
<li>2024 uzlaşısında GLP-1 agonisti dolu mide, SGLT2 inhibitörü öglisemik ketoasidoz açısından özel hazırlık gerektirir. [[L11 s. 7]]</li></ul>
<div data-viz="tamam" data-modul="literatur" data-bolum="05"></div>
<nav class="ders-gec"><a href="#/dersler/literatur/04">← ESICM 2023: ARDS tanımı, fenotipleme ve solunum desteği</a><a href="#/dersler/literatur/06">Sonraki: ESAIC 2023: ağır perioperatif kanamanın yönetimi →</a></nav></section>`
  };
  function soru(no, kok, sayfa, satirlar) {
    return {no, kok, kagit:'Paper B · Klinik anestezi', kaynak:ref(sayfa),
      onermeler:satirlar.map(([t,d,n,s]) => ({t,d,n:n + ' ' + ref(s)}))};
  }
  VERI.sorular['lt05-1'] = soru(1,'İlk görüşme ve kardiyovasküler değerlendirme',6,[
    ['Sorumlu anestezistin kapsamlı güncellemesi ameliyattan bir hafta önce tamamlanmalıdır.',false,'Panel güncellemeyi ameliyat öncesindeki 48 saate yerleştirir.',6],
    ['Tele-tıp ve standart soru formları erişimi ve memnuniyeti artırmak için önerilir.',true,'R1.2 bu iki aracı değerlendirmenin parçası olarak 1B düzeyinde önerir.',6],
    ['RCRI puanı 2, yüksek risk için verilen >2 eşiğini karşılar.',false,'Yüksek risk üç veya daha fazla puanla başlar.',9],
    ['Öznel MET tahmini CPET yerine kullanılabilir.',false,'Öznel tahmin ile ölçülen kapasite zayıf ilişkilidir ve öznel MET, CPET’in yerini tutmaz.',6],
    ['Yüksek riskli hastada WHODAS 2.0 ameliyat sonrası işlev kaybını konuşmaya yardım eder.',true,'R3.5 değerlendirmeyi ameliyattan önce yapmayı önerir.',6]
  ]);
  VERI.sorular['lt05-2'] = soru(2,'Organ değerlendirmesi ve hemostaz','6–7',[
    ['Asemptomatik hastada toraks BT ile rutin SARS-CoV-2 taraması önerilmez.',true,'R5.2 asemptomatik taramada BT kullanımına karşıdır.',6],
    ['Birden çok hava yolu testi kullanılması 1A düzeyinde önerilir.',true,'Amaç hem pozitif hem negatif öngörü değerini iyileştirmektir.',6],
    ['Kronik böbrek hastalığında proteinüriyi ölçmek gereksizdir.',false,'R7.1 preoperatif eGFR ile proteinürinin birlikte belirlenmesini ister.',6],
    ['Elektif perkütan koroner girişimden sonra antiplatelet tedavi için önerilen süre 6 aydır.',true,'R8.2 elektif girişim için 6 ay, acil girişim için 12 ay bildirir.',6],
    ['Hemofilide faktör düzeyi hedeflenirken gerçek vücut ağırlığına dayalı tedavi farmakokinetik yönlendirmeye tercih edilir.',false,'R8.8 hedef aralığa ulaşmak için farmakokinetik yönlendirmeyi tercih eder.',7]
  ]);
  VERI.sorular['lt05-3'] = soru(3,'İlaçlar ve ameliyat sonrası izlem',7,[
    ['Günlük oral GLP-1 agonistine işlem günü ara verilir.',true,'R12.2 günlük oral ve subkutan uygulamada aynı zamanlamayı verir.',7],
    ['GLP-1 agonisti alan hastada gastrointestinal belirti yokluğu dolu mide riskini dışlar.',false,'R12.5 belirti olmasa da dolu mide riski kabul edilmesini ister.',7],
    ['SGLT2 inhibitörü elektif işlemden 3–4 gün önce kesilir.',true,'R12.8 bu arayı öglisemik ketoasidoz riskini azaltmak için verir.',7],
    ['Öglisemik ketoasidoz şüphesinde kanda β-hidroksibütirat ölçülebilir.',true,'R12.10 bu ölçümü doğrulayıcı test olarak belirtir.',7],
    ['Stabil kalp hastalığında elektif majör cerrahi sonrası yoğun bakım yatışı seçici olmalıdır.',true,'R11.1 rutin yatışa karşıdır ve ekipçe risk–yarar değerlendirmesini önerir.',7]
  ]);
})();
