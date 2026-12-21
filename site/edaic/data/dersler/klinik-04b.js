VERI.sorular = VERI.sorular || {};
VERI.sorular['kl04b-1'] = {
  no: 1, kagit: 'Paper B · Klinik anestezi', kok: 'Kalp cerrahisinde hazırlık ve invaziv izlem', kaynak: '[[K7 s. 823–825]]',
  onermeler: [
    {t:'Hızlı derlenmeyi kolaylaştırdığı için uzun etkili lorazepam premedikasyonu tercih edilir.', d:false, n:'Lorazepam gibi uzun etkili premedikasyon ajanlarından, hastanın hızlandırılmış derlenme yolundan geçebilmesi için kaçınılır. [[K7 s. 823]]'},
    {t:'Sternal ekartörün açılmasından sonra radial arter basıncı yalancı düşük okunabilir.', d:true, n:'Subklavyen arter klavikula ile birinci kaburga arasında sıkışabilir. [[K7 s. 824]]'},
    {t:'Pulmoner arter kateterini uyanık hastada yerleştirmenin anestezi altında yerleştirmeye üstünlüğü gösterilmiştir.', d:false, n:'Çalışmalar santral venöz ya da pulmoner arter kateterini uyanık hastada yerleştirmenin yararını göstermemiştir. [[K7 s. 823]]'},
    {t:'Kardiyopulmoner baypas sırasında pulmoner arter kateteri rutin olarak 2–3 cm geri çekilir.', d:true, n:'Kateter baypasta distale kayar ve balon şişirilmeden kamalaşabilir, balonun şişirilmesi arteri yırtabilir. [[K7 s. 825]]'},
    {t:'Üst vena kavaya en kolay ilerletilen kateter sol internal juguler venden takılandır.', d:false, n:'Sağ internal juguler ven sağ atriyuma düz bir yol sunar, sol internal ve eksternal juguler yoldan kateter daha zor ilerler. [[K7 s. 825]]'}
  ]
};
VERI.sorular['kl04b-2'] = {
  no: 2, kagit: 'Paper B · Klinik anestezi', kok: 'İntraoperatif transözofageal ekokardiyografi', kaynak: '[[K7 s. 827–836]]',
  onermeler: [
    {t:'Renkli akım görüntülemede proba doğru gelen akım genellikle kırmızı gösterilir.', d:true, n:'Renkler çoğunlukla proba doğru akım kırmızı, ters yöndeki akım mavi olacak biçimde ayarlanır. [[K7 s. 831]]'},
    {t:'Aort kapaktan geçen Doppler akımı orta özofagus dört boşluk görüntüsünden ölçülmelidir.', d:false, n:'Aort kapaktaki Doppler akımı derin transgastrik görüntüden yukarı bakılarak ölçülür. [[K7 s. 831]]'},
    {t:'Miyokart iskemisine bağlı bölgesel duvar hareket bozukluğu EKG değişikliklerinden önce görülebilir.', d:true, n:'Kitap bu bozuklukların çoğu zaman EKG değişikliğinden önce ortaya çıktığını belirtir. [[K7 s. 835]]'},
    {t:'Diskinezi, duvar segmentinin hiç hareket etmemesidir.', d:false, n:'Hareketin olmaması akinezidir, diskinezi paradoks duvar hareketidir. [[K7 s. 835]]'},
    {t:'Orta papiller düzeydeki kısa eksen kesiti üç ana koroner arterin besleme alanlarını birlikte içerir.', d:true, n:'Kitap orta papiller kas düzeyindeki kısa eksen görüntüsünün üç ana koroner arterin alanını birlikte içerdiğini belirtir. [[K7 s. 836]]'}
  ]
};
VERI.sorular['kl04b-3'] = {
  no: 3, kagit: 'Paper B · Klinik anestezi', kok: 'Sıcaklık, laboratuvar ve beyin izlemi', kaynak: '[[K7 s. 826–840]]',
  onermeler: [
    {t:'Soğutma ve ısıtma sırasında özofagus sıcaklığı ortalama vücut sıcaklığını yansıtır.', d:false, n:'Bu dönemde mesane ve rektum ortalama vücut sıcaklığını, özofagus çekirdek sıcaklığı temsil eder. [[K7 s. 826]]'},
    {t:'Nazofarenks ve timpanik problar beyin sıcaklığına en yakın değeri verebilir.', d:true, n:'Kitap bu iki yeri beyin sıcaklığına en yakın tahmin olarak verir. [[K7 s. 826]]'},
    {t:'Kardiyopulmoner baypasla ilişkili inmelerin çoğu EEG değişikliğiyle haber verir.', d:false, n:'İnmelerin ve kalıcı nörodavranışsal kayıpların çoğundan önce EEG değişmez. [[K7 s. 839]]'},
    {t:'TCD ile saptanan emboli sayısının artması postoperatif nörodavranışsal bozukluk riskiyle ilişkilidir.', d:true, n:'TCD ve karotis Doppleri serebral embolileri saptar ve artmış emboli sayısı bu riskle ilişkilendirilmiştir. [[K7 s. 840]]'},
    {t:'Anemi serebral oksijen satürasyonunu düşürebilir.', d:true, n:'Düşük PaCO₂, anemi, düşük arteriyel oksijen satürasyonu ve azalmış kalp debisi oksijen sunumunu bozarak değeri düşürebilir. [[K7 s. 840]]'}
  ]
};

const KL04B_NAV = [
  ['hazir','Değerlendirme ve hazırlık'], ['yol','Damar yolu ve arter'], ['pak','CVP ve PA kateteri'],
  ['isi','İdrar, ısı, laboratuvar'], ['tee','TEE kesitleri'], ['kapak','Kapaklar'],
  ['ventrikul','Ventrikül işlevi'], ['aort','Aort ve hava'], ['beyin','Beyin izlemi'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
function kl04bSekil(ad, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl04b_${ad}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/04b'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 4 · Ders 04b', baslik: 'Erişkin kalp cerrahisinde hazırlık, monitörizasyon ve perioperatif TEE',
  lede: 'Kalp cerrahisi hastası odaya girmeden önce ne hazır olmalı? Radial arter basıncı neden yanıltır, baypasta PA kateterine ne olur ve TEE hangi kesitte neyi gösterir?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${KL04B_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl04b-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl04b-hazir"><h2>Değerlendirme, premedikasyon ve hazırlık</h2>
<p class="intro">Kalp cerrahisine gelen hasta tanımı gereği ileri kalp hastasıdır, bu yüzden plan basit tutulur ama her olasılığa hazırlıklı olunur. [[K7 s. 822–823]]</p>
${kl04bSekil('hazirlik', 'Odaya girişten önce dört adım', 'Değerlendirmeden ilk kesiye kadar her adımda neyin hazır olması gerektiğini izleyin. [[K7 s. 822–823]]', 'Kalp, cihazlar ve sternum şematik çizilmiştir.')}
<p>Yaygın kardiyovasküler hastalıklarda preoperatif değerlendirme ve anestezi ilkeleri kalp dışı cerrahideki gibidir. [[K7 s. 822]] <a href="#/dersler/klinik/03a">Kalp dışı cerrahide kardiyovasküler hasta →</a> Fark, kalp cerrahisinin amacının kalp işlevini düzeltmek olması ve hastaların çoğunda bunu başarmasıdır. [[K7 s. 822]] Hastalar genellikle ameliyattan önce ayrıntılı incelenmiştir. [[K7 s. 822]]</p>
<div class="cols"><div class="card"><h4>Kalp işlevinin yeterliliği</h4><ul>
<li>Egzersiz kapasitesi ve sol ventrikül ejeksiyon fraksiyonu [[K7 s. 822]]</li>
<li>Koroner darlıkların yeri ve ağırlığı, ventrikül duvar hareket bozuklukları [[K7 s. 822]]</li>
<li>Diyastol sonu basınçlar ve kalp debisi [[K7 s. 822]]</li>
<li>Kapak işlevi, kapak alanları ve gradiyentler [[K7 s. 822]]</li></ul></div>
<div class="card"><h4>Öteki organlar</h4><p>Akciğer, nörolojik ve böbrek işlevi de değerlendirilir. [[K7 s. 822]] Bu sistemlerdeki preoperatif bozukluk çok sayıda postoperatif komplikasyona zemin hazırlar. [[K7 s. 822]]</p></div></div>
<h3>Premedikasyon: eskiden ve bugün</h3>
<ul><li><b>Geçmişte.</b> Kalp ameliyatı korkutucu olduğundan görece ağır premedikasyon yazılırdı: oral diazepam 5–10 mg, tek başına ya da intramüsküler morfin 5–10 mg veya hidromorfon 1–2 mg ile. [[K7 s. 823]]</li>
<li><b>Bugün.</b> Hastaların çoğu cerrahi üniteye gelene dek premedikasyon almaz, orada çoğuna küçük dozlarda intravenöz midazolam verilir. [[K7 s. 823]]</li>
<li><b>Kaçınılan.</b> Lorazepam gibi uzun etkili ajanlar, hastanın hızlandırılmış derlenme (fast-track) yolundan geçebilmesi için verilmez. [[K7 s. 823]]</li></ul>
<p>Değişikliğin mantığı, ameliyat sonrası güçlendirilmiş derlenme programını uzun süren bir sedasyonla geciktirmemektir. [[K7 s. 823]]</p>
<h3>Hazırlık</h3>
<p>Acil durumda yardımcının ilaç ve malzeme aramasını bekleyecek zaman yoktur. [[K7 s. 823]] Hazırlık, düzen ve ayrıntıya dikkat beklenmeyen sorunların daha etkin çözülmesini sağlar. [[K7 s. 823]] Anestezi cihazı, monitörler, infüzyon pompaları ve kan ısıtıcı hasta gelmeden kontrol edilir, anestezik ve vazoaktif ilaçlar el altında olur. [[K7 s. 823]] Yazarlar işlem başlamadan önce bir vazokonstriktör ve bir vazodilatör infüzyonunun hazır olmasını şart koşar. [[K7 s. 823]]</p></section>

<section class="wrap blk ders-sec" id="kl04b-yol"><h2>Damar yolu, EKG ve arter basıncı</h2>
<p class="intro">Kalp cerrahisinde hızlı ve büyük kan kaybı ile çok sayıda ilaç infüzyonu gerekebileceğinden geniş venöz yol ve her hastada arter kanülü gerekir. [[K7 s. 823–824]]</p>
${kl04bSekil('yol', 'Kateter yeri seçin', 'Bir yer seçin: venöz yolun nereden geçtiğini ve radial arterin hangi durumda yanılttığını görün. [[K7 s. 824–825]]', 'Şematik önden görünüm; basınç izlerinin genliği kitaptan değildir.')}
<p>Şekilde boyun venlerinden üst vena kavaya ve sağ atriyuma uzanan yolu, kolda ise radial arterin yanıltabildiği durumları izleyin. [[K7 s. 824–825]] Sağdaki düz yol ile soldaki kıvrımlı yol arasındaki fark, sağ internal juguler venin neden tercih edildiğini açıklar. [[K7 s. 825]]</p>
<h3>Venöz yol</h3>
<ul><li><b>Sayı ve çap.</b> En az iki adet 16 G ya da daha geniş intravenöz kateter tercih edilir, biri büyük bir santral vende olur: genellikle internal ya da eksternal juguler veya subklavyen ven. [[K7 s. 823]]</li>
<li><b>Zamanlama.</b> Santral venöz ya da pulmoner arter kateterini uyanık hastada yerleştirmenin anestezi altındakine göre yararı gösterilmemiştir. [[K7 s. 823]]</li>
<li><b>İnfüzyon yolu.</b> İlaç infüzyonları ölü boşluğu azaltmak için santral katetere, mümkünse doğrudan ya da katetere en yakın enjeksiyon girişine verilir. [[K7 s. 823]] Çok lümenli santral kateterler ve çok lümenli introdüser kılıflar, infüzyonla eşzamanlı basınç ölçümüne izin verir. [[K7 s. 824]]</li>
<li><b>Sağ internal juguler ven.</b> Venden sağ atriyuma düz bir yol sunduğu için intraoperatif santral kanülasyonda tercih edilir. [[K7 s. 825]] Sol internal ve eksternal juguler venlerden takılan kateterler üst vena kavaya daha zor ilerler. [[K7 s. 825]]</li>
<li><b>Ayrı girişler.</b> Bir giriş yalnız infüzyonlara ayrılır, ilaç ve sıvı bolusları başka yerden verilir. [[K7 s. 824]]</li>
<li><b>Yeniden operasyon (redo).</b> Önceki sternotomide sağ ventrikül ya da koroner greftler sternuma yapışmış olabilir ve yeni sternotomide kesilebilir ya da yırtılabilir, bu yüzden kan hemen transfüze edilebilecek durumda olmalıdır. [[K7 s. 824]]</li></ul>
<h3>EKG</h3>
<p>EKG iki derivasyonla, genellikle II ve V5 ile sürekli izlenir ve ileride karşılaştırmak için tüm derivasyonların bazal kaydı alınabilir. [[K7 s. 824]] Bilgisayarlı ST segment analizi ve TEE iskemi ataklarının saptanmasını belirgin biçimde iyileştirmiştir. [[K7 s. 824]]</p>
<h3>Arter basıncı</h3>
<p>Tüm temel izlemlere ek olarak arter kanülasyonu her hastada indüksiyondan önce ya da hemen sonra yapılır. [[K7 s. 824]] Radial arter dört durumda dikkat ister. [[K7 s. 824]]</p>
<ol><li><b>Sternal ekartasyon.</b> Subklavyen arter klavikula ile birinci kaburga arasında sıkışabilir ve radial değer yalancı düşük okunur. [[K7 s. 824]]</li>
<li><b>Baypastan hemen sonra.</b> Isınma sırasında eldeki arteriyovenöz şantlar açılır ve değer yine yalancı düşük olabilir. [[K7 s. 824]]</li>
<li><b>Eski brakiyal kesi.</b> Daha önce brakiyal arter kesisi yapılmış taraftaki radial arterde tromboz ve dalga bozulması daha sık olduğundan bu taraftan kaçınılır. [[K7 s. 824]]</li>
<li><b>Radial greft.</b> Koroner baypas için çıkarılacak radial arter basınç izlemi için kullanılamaz. [[K7 s. 824]]</li></ol>
<p>Brakiyal, femoral ve aksiller arter de kullanılabilir, yedek olarak elle ya da otomatik çalışan bir tansiyon manşonu bulunur. [[K7 s. 824]]</p></section>

<section class="wrap blk ders-sec" id="kl04b-pak"><h2>CVP ve pulmoner arter kateteri</h2>
<p class="intro">CVP neredeyse her kalp hastasında izlenir ama tek ölçümü hipovolemi tanısında pek yararlı değildir, yazarlar onu eğilim göstergesi olarak kullanır. [[K7 s. 824]]</p>
${kl04bSekil('pak', 'Baypasta kayan PA kateteri', 'Kesik çizgideki enine kesiti izleyin. Balon boşken lümen nasıl kapanıyor? [[K7 s. 825]]', 'Kesitler şematiktir. Enine kesitte damar çapı ekrana sığacak şekilde ölçeklenir. [[K7 s. 825]]')}
<p>Kaydırıcı, balonun kaç mL havayla kamalaştığını gösterir: hacim küçüldükçe kateter ucu daha küçük ve daha distaldeki bir dala ilerlemiştir. [[K7 s. 825]] 1,5 mL’nin altına inildiğinde şekil kateterin daha da geri çekilmesi gerektiğini yazar. [[K7 s. 825]]</p>
<p>Sol ventrikül dolum basıncını pulmoner arter tıkama (kama, wedge) basıncı daha iyi yansıtır. [[K7 s. 824–825]] Kama basıncı ölçülemediğinde cerrahın baypas sırasında yerleştirdiği sol atriyum basınç kateteri ameliyat sırasında ve sonrasında kullanılabilir. [[K7 s. 825]]</p>
<ul><li><b>Kullanım azaldı.</b> Hasta sonucuna olumlu etkisine dair kanıt çok az olduğundan PA kateteri kullanımı hemen her durumda hızla düştü. [[K7 s. 825]]</li>
<li><b>Karar kimde?</b> Kuramsal olarak hasta ve işleme göre verilmelidir, ama çoğu merkezde anestezi, cerrahi ve yoğun bakım ekiplerinin tercihi belirleyicidir. [[K7 s. 825]] Birçok merkezde ya her hastaya ya da neredeyse hiçbirine takılır. [[K7 s. 825]]</li>
<li><b>Sık kullanıldığı hastalar.</b> Azalmış ventrikül işlevi, pulmoner hipertansiyon, kalp nakli ve öteki karmaşık işlemler. [[K7 s. 825]]</li>
<li><b>En yararlı veriler.</b> Pulmoner arter basınçları, kama basıncı ve termodilüsyonla kalp debisi. [[K7 s. 825]] <a href="#/dersler/fizik/16">Termodilüsyon →</a></li>
<li><b>Özel kateterler.</b> Ek infüzyon girişleri, karışık venöz oksijen satürasyonu ve kalp debisinin sürekli ölçümü, sağ ventrikül ya da atriyoventriküler ardışık pacing olanağı sunar. [[K7 s. 825]] Her PA kateterinin riski olduğundan bazı klinisyenler yalnız bu gelişmiş cihazları takmayı mantıklı bulur. [[K7 s. 825]]</li></ul>
<div class="note"><b>Güvenlik.</b> Baypas sırasında kateter distale kayar ve balon şişirilmeden kendiliğinden kamalaşabilir, bu durumda balonu şişirmek pulmoner arteri yırtıp öldürücü kanamaya yol açabilir. [[K7 s. 825]] Bu yüzden kateter baypasta rutin olarak 2–3 cm geri çekilir, balon daha sonra yavaş şişirilir, 1,5 mL’den az havayla kamalaşırsa daha da geri çekilir. [[K7 s. 825]]</div></section>

<section class="wrap blk ders-sec" id="kl04b-isi"><h2>İdrar, sıcaklık, laboratuvar ve cerrahi alan</h2>
<p class="intro">Hasta uyutulduktan sonra idrar sondası ve birden çok sıcaklık probu yerleştirilir, her ölçüm yeri farklı bir sıcaklığı temsil eder. [[K7 s. 825–826]]</p>
${kl04bSekil('isi', 'Sıcaklık nereden ölçülüyor?', 'Bir ölçüm bölgesi seçin. [[K7 s. 826]]', 'Soğutma ve yeniden ısıtma sırasında özofagus çekirdek sıcaklığını, mesane ve rektum ortalama vücut sıcaklığını yansıtır. [[K7 s. 826]]')}
<p>Mesane, rektum, özofagus ve pulmoner arter sıcaklıkları çoğu zaman birlikte izlenir. [[K7 s. 826]] Soğutma ve ısıtma sırasında bu değerler birbirinden ayrılır, bu yüzden hangi probun neyi gösterdiğini bilmek gerekir. [[K7 s. 826]]</p>
<table class="tbl"><thead><tr><th>Ölçüm yeri</th><th>Neyi temsil eder?</th></tr></thead><tbody>
<tr><td>Mesane ya da rektum</td><td>Soğutma ve ısıtmada ortalama vücut sıcaklığı [[K7 s. 826]]</td></tr>
<tr><td>Özofagus</td><td>Çekirdek sıcaklık [[K7 s. 826]]</td></tr>
<tr><td>Pulmoner arter</td><td>Kan sıcaklığı, aktif soğutma ya da ısıtma yokken çekirdek sıcaklığa eşit [[K7 s. 826]]</td></tr>
<tr><td>Nazofarenks, timpan zarı</td><td>Beyin sıcaklığına en yakın tahmin [[K7 s. 826]]</td></tr>
<tr><td>Miyokard</td><td>Kardiyopleji verilirken çoğu zaman doğrudan ölçülür [[K7 s. 826]]</td></tr></tbody></table>
<p>Mesane sıcaklığı çekirdek sıcaklık için kullanılsa da idrar akımı azaldığında onu iyi izlemeyebilir. [[K7 s. 825–826]] <a href="#/dersler/fizik/04b">Sıcaklık ölçümünün fiziği →</a></p>
<ul><li><b>İdrar.</b> Birden kırmızımsı idrar görülmesi baypasa bağlı aşırı eritrosit hemolizini ya da transfüzyon reaksiyonunu gösterebilir. [[K7 s. 826]]</li>
<li><b>Laboratuvar.</b> Kalp cerrahisinde laboratuvar testi zorunludur: kan gazları, hemoglobin, potasyum, iyonize kalsiyum ve glukoz hemen ölçülebilmelidir. [[K7 s. 826]] Aktive pıhtılaşma zamanı (ACT), Lee–White pıhtılaşma zamanına yaklaşır ve heparin antikoagülasyonu ile protaminle geri çevrilmesini izler. [[K7 s. 826]] Bazı merkezler baypas sonrası kanamanın nedenini bulmak için rutin tromboelastografi (TEG) kullanır. [[K7 s. 826]]</li>
<li><b>Cerrahi alan.</b> Alanı sürekli izlemek en önemli intraoperatif izlem biçimlerindendir. [[K7 s. 826]] Sternum açılınca akciğerin genişlemesi plevradan görülür, perikard açılınca görünen kalp (esas olarak sağ ventrikül) ritim, volüm ve kasılma gücü hakkında çoğu zaman gözle fikir verir. [[K7 s. 826]] Kan kaybı ve cerrahi manevralar yakından izlenip hemodinami ve ritimdeki değişikliklerle ilişkilendirilir. [[K7 s. 826]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04b-tee"><h2>TEE: prob, düzeyler ve kesitler</h2>
<p class="intro">Çok düzlemli iki boyutlu TEE ameliyat sırasında kalbin anatomisi ve işlevi hakkında değerli bilgi verir. [[K7 s. 826]]</p>
${kl04bSekil('prob', 'TEE probunun konumu ve ucu', 'Probun hangi parçasıyla görüntüyü değiştirdiğinizi görmek için bir numaraya dokunun. [[K7 s. 830]]')}
<p>Prob ucu öne (antefleksiyon) ya da geriye (retrofleksiyon) bükülerek ve demet açısı 0° ile 180° arasında değiştirilerek her konumdan farklı görüntüler alınır. [[K7 s. 830]] Yapıları en iyi göstermek için prob ayrıca saat yönünde ya da tersine döndürülür. [[K7 s. 830]] Transvers görüntüde ekran hastanın sağını ve solunu, ön ve arkasını, sagittal görüntüde baş ve ayak yönünü ön ve arkayla birlikte gösterir. [[K7 s. 828]]</p>
<p>TEE bölgesel ve global ventrikül bozukluklarını, boşluk boyutlarını, kapak anatomisini ve kalp içi havayı saptar. [[K7 s. 826–827]] Kardiyopleji için koroner sinüs kanülasyonunu doğrulamaya da yardım eder. [[K7 s. 827]] Üç boyutlu ekokardiyografi, başta kapaklar olmak üzere karmaşık anatomiyi daha iyi gösterir. [[K7 s. 827]] <a href="#/dersler/fizik/05b">Doppler etkisi →</a></p>
${kl04bSekil('kesit', 'Düzey ve açıya göre kesit', 'Bir düzey seçin ve demet açısını değiştirin: kitabın bu düzey ve açı için verdiği kesit yazılır. [[K7 s. 827–839]]', 'Yandan kesit ve eko görüntüleri şematiktir. Açı aralıkları ve Doppler sayıları kitabın verdiği değerlerdir.')}
<p>Görüntüler üst özofagus, orta özofagus ve transgastrik konumlardan transvers, sagittal ve aradaki düzlemlerde alınır. [[K7 s. 827]] Kalp cerrahisinde izlem için en sık kullanılan iki görüntü orta özofagus dört boşluk ve papiller kas düzeyindeki transgastrik kısa eksen görüntüsüdür. [[K7 s. 827]][[K7 s. 831]] Dört boşluk görüntüsünde iki atriyum ve iki ventrikül birlikte görülür. [[K7 s. 830]] Kısa eksen görüntüsünde prob alt özofagus ya da transgastrik düzeyden sol ventriküle yukarı doğru, papiller kaslar hizasında bakar. [[K7 s. 831]] Bilgisayarlı ST analiziyle birlikte TEE, iskemi ataklarının saptanmasını belirgin biçimde iyileştirmiştir. [[K7 s. 824]]</p>
<p>Kesit şeklinde prob ucunu önce bir düzeye götürün, sonra demet açısını çevirin: aynı düzeyde yalnız açı değiştirilerek kapağın kısa ekseninden uzun eksenine geçilebilir. [[K7 s. 830–832]]</p>
<table class="tbl"><thead><tr><th>Düzey</th><th>Kitaptaki kesitler</th></tr></thead><tbody>
<tr><td>Orta özofagusun üst kısmı</td><td>Ana pulmoner arter, aort kapağı kısa ve uzun ekseni, çıkan aortun uzun ekseni, bikaval görüntü [[K7 s. 828]]</td></tr>
<tr><td>Orta özofagusun alt kısmı</td><td>Dört boşluk, iki boşluk, mitral komissüral, sol ventrikül uzun ekseni, koroner sinüs ve sağ ventrikül giriş akımı [[K7 s. 829]]</td></tr>
<tr><td>Transgastrik</td><td>Papiller kas kısa ekseni, iki boşluk uzun eksen, derin transgastrik görüntü [[K7 s. 829]]</td></tr></tbody></table></section>

<section class="wrap blk ders-sec" id="kl04b-kapak"><h2>Kapak işlevinin değerlendirilmesi</h2>
<p class="intro">Kapak morfolojisi çok düzlemli ve üç boyutlu TEE ile, basınç gradiyenti, darlığın alanı ve ağırlığı ile yetersizliğin derecesi Doppler ve renkli akımla değerlendirilir. [[K7 s. 831]]</p>
${kl04bSekil('mitral', 'Mitral kapak bölgeleri ve kesit düzlemi', 'Demet açısını değiştirin: kesit düzlemi kapağın hangi bölgelerini kesiyor? [[K7 s. 831]][[K7 s. 834]]', 'Kapağın yukarıdan şematik görünümü; kesit düzleminin açıyla dönüşü yaklaşıktır.')}
<p>Arka yaprakçığın P1, P2 ve P3 adlı üç segmenti vardır. [[K7 s. 834]] Ön yaprakçık genellikle A1 ve A2 diye ikiye, bazı sınıflamalarda karşısındaki arka bölgelere uyan A1, A2 ve A3 diye üçe bölünür. [[K7 s. 834]] Mitral kapak aort kapağı ve sol sirkumfleks arterle komşudur. [[K7 s. 834]]</p>
<ul><li><b>Renk kodu.</b> Proba doğru akım genellikle kırmızı, ters yöndeki akım mavidir. [[K7 s. 831]] Nabız dalgalı Doppler mitral giriş akımında erken dolum (E) ve atriyal dolum (A) dalgalarını, renkli akım sistolde geri kaçan mitral yetersizlik jetini gösterir. [[K7 s. 832]]</li>
<li><b>Protez kapak.</b> TEE tıkanma, yetersizlik, paravalvüler kaçak ve endokardit vejetasyonu biçimindeki protez işlev bozukluğunu saptayabilir. [[K7 s. 831]]</li>
<li><b>Aort kapak.</b> Orta özofagusun üst kısmında 40–60° görüntüde genellikle üç yaprakçık birden, 110–130° görüntüde sol ventrikül çıkış yolu, kapak ve çıkan aort görülür. [[K7 s. 831–832]] Kapak halkasının çapı doğru tahmin edilebilir. [[K7 s. 831]] Kapaktan geçen Doppler akımı derin transgastrik görüntüden yukarı bakılarak ölçülmelidir. [[K7 s. 831]]</li>
<li><b>Mitral kapak.</b> Orta özofagustan kapak aygıtı 0–180° arasında renkli ve renksiz incelenir, kitabın örnek kesitleri 0°, 71° ve 142°’dir. [[K7 s. 831]][[K7 s. 835]] Yaklaşık 60°’deki komissüral görüntü birçok segmenti kestiği için özellikle yararlıdır. [[K7 s. 831]] TEE mitral tamirini yönlendirmede ve tamirin yeterliğini değerlendirmede çok değerlidir. [[K7 s. 831]]</li></ul>
<div class="card"><h4>Kitaptaki örnek ölçüm</h4><p>Derin transgastrik görüntüden aort kapağına yönlendirilen sürekli dalga Doppler ağır aort darlığında 409 cm/s tepe hız kaydeder, bu 66,9 mmHg gradiyente karşılık gelir. [[K7 s. 833]]</p></div></section>

<section class="wrap blk ders-sec" id="kl04b-ventrikul"><h2>Ventrikül işlevi ve koroner besleme alanları</h2>
<p class="intro">Bölgesel duvar hareket bozukluğu miyokart iskemisinde çoğu zaman EKG değişikliklerinden önce görülür ve yeri hangi koroner arterin akımının azaldığını gösterebilir. [[K7 s. 835–836]]</p>
${kl04bSekil('duvar', 'Duvar hareketi ve koroner alanlar', 'Bir hareket tipini seçin, sonra koroner alanları açın: kısa eksende sistolde duvarın ne yaptığını izleyin. [[K7 s. 835–836]]', 'Kısa eksen kesiti şematiktir. Koroner alanlar yaklaşık dağılımdır, kişiden kişiye değişir.')}
<h3>Ventrikül işlevinin üç yönü</h3>
<ul><li><b>Global sistolik.</b> Ejeksiyon fraksiyonu (çoğu zaman Simpson disk yöntemiyle) ve sol ventrikül diyastol sonu hacmi. [[K7 s. 835]]</li>
<li><b>Diyastolik.</b> Mitral akım hızına ya da doku Doppleriyle mitral halka hareketlerine bakılarak anormal gevşeme ve restriktif dolum örüntüleri aranır. [[K7 s. 835]]</li>
<li><b>Bölgesel sistolik.</b> Duvar hareketi ve kalınlaşma bozuklukları değerlendirilir. [[K7 s. 835]]</li></ul>
<table class="tbl"><thead><tr><th>Ağırlık</th><th>Duvar ne yapar?</th></tr></thead><tbody>
<tr><td>Hipokinezi</td><td>Hareket azalmıştır [[K7 s. 835]]</td></tr>
<tr><td>Akinezi</td><td>Hareket yoktur [[K7 s. 835]]</td></tr>
<tr><td>Diskinezi</td><td>Paradoks hareket eder [[K7 s. 835]]</td></tr></tbody></table>
<p>Şekilde önce bir segmentin hareket tipini seçin, sonra koroner alanları açarak o segmentin hangi artere ait olabileceğini okuyun. [[K7 s. 835–836]] Bölgesel bozukluğun yeri, akımı azalan arteri tahmin ettirir. [[K7 s. 835–836]]</p>
<p>Sınıflama, segmentin diyastol sonundaki konumu ile sistol sonundaki konumu karşılaştırılarak yapılır. [[K7 s. 836]] Normal segment sistolde içe doğru hareket edip kalınlaşır, ağırlık arttıkça bu içe hareket azalır, kaybolur ve sonunda ters yöne döner. [[K7 s. 835–836]]</p>
<p>Sol ventrikül miyokardını sol ön inen arter, sol sirkumfleks arter ve sağ koroner arter besler. [[K7 s. 836]] Sol ana koroner arter kısa sürede sol ön inen ve sirkumfleks dallara ayrılır. [[K7 s. 838]] Klasik olarak sirkumfleks alanı sayılan bölgeler sağ koroner ya da sol ön inen arterden de beslenebilir. [[K7 s. 836]] Orta papiller kas düzeyindeki kısa eksen görüntüsü üç arterin alanını birlikte içerir. [[K7 s. 836]] Kitap bu dağılımı kısa eksen, dört boşluk ve üç boşluk görüntülerinde gösterir. [[K7 s. 838]]</p>
<div class="cols"><div class="card"><h4>Sol koroner dalları</h4><p>Septal dallarıyla sol ön inen arter, ramus medianus, diyagonal arter, birinci septal dal, sol sirkumfleks, sol atriyal sirkumfleks ve obtus marjinal arter. [[K7 s. 838]]</p></div>
<div class="card"><h4>Sağ koroner dalları</h4><p>Konus arteri, sinoatriyal düğüm arteri, akut marjinal arter, septal dallarıyla arka inen arter, atriyoventriküler düğüm arteri ve posterior sol ventrikül arteri. [[K7 s. 838]]</p></div></div></section>

<section class="wrap blk ders-sec" id="kl04b-aort"><h2>Öteki yapılar, aort ve kalan hava</h2>
<p class="intro">TEE ameliyat sırasında beklenmeyen yapısal sorunları, aort hastalığını ve kalp içinde kalan havayı da gösterir. [[K7 s. 838–839]]</p>
${kl04bSekil('aort', 'TEE ile aort ve kalan hava', 'Adımları izleyin: aortun hangi kısmı görülür, nerede kör nokta vardır ve kalan hava nerede toplanır. [[K7 s. 838–839]]', 'Yandan kesit (önü solda) ve TEE görüntüleri şematiktir.')}
<ul><li><b>Önceden bilinmeyen bulgular.</b> Elektif kalp cerrahisindeki erişkinlerde atriyal ya da ventriküler septal defekt gibi saptanmamış doğumsal kusurlar, perikard efüzyonu, konstriktif perikardit ve kalp tümörleri TEE ile tanınabilir. [[K7 s. 838]] Renkli Doppler kalp içi akımları ve şantları ortaya koyar. [[K7 s. 838]]</li>
<li><b>Hipertrofik kardiyomiyopati.</b> İdiyopatik hipertrofik subaortik stenozda miyektominin genişliği değerlendirilebilir. [[K7 s. 838]]</li>
<li><b>Aort hastalığı.</b> Üst, orta ve alt özofagus görüntüleri diseksiyon, anevrizma ve ateroma tanısında değerlidir, diseksiyonun çıkan ve inen aorttaki uzanımı doğru belirlenir. [[K7 s. 838]] Hava yolu yapıları arkusun tamamının görülmesini engeller. [[K7 s. 838]] Arkus ve inen aort üst özofagustan uzun ve kısa eksende izlenir. [[K7 s. 839]] Çıkan aort orta özofagusun üst kısmında, aort kapağı düzeyinde antefleksiyonla 110–130° görüntüde görülür. [[K7 s. 839]]</li>
<li><b>Ateroma.</b> Çıkan aortta lümene çıkıntı yapan ateroma postoperatif inme riskini artırır. [[K7 s. 838]] Bu durumda ateromsuz kanülasyon yeri bulmak için epiaortik tarama yapılabilir ya da kanülasyon yeri değiştirilebilir. [[K7 s. 838–839]]</li>
<li><b>Kalan hava.</b> Kapak cerrahisi gibi tüm açık kalp işlemlerinde kalp boşluklarına hava girer ve en iyi hava çıkarma manevralarından sonra bile sol ventrikül apeksinde kalabilir. [[K7 s. 839]] TEE bu havanın miktarını göstererek beyin ya da koroner emboliden korunmak için ek cerrahi manevra gerekip gerekmediğine karar verdirir. [[K7 s. 839]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04b-beyin"><h2>Beyin izlemi: EEG, TCD ve NIRS</h2>
<p class="intro">Beyin izlemi anestezi derinliğini ve dolaşım durması öncesi elektriksel sessizliği gösterir, ama baypasa bağlı inmelerin çoğunu önceden haber vermez. [[K7 s. 839]]</p>
${kl04bSekil('eeg', 'Soğuma, derinleşme ve pompa artefaktı', 'Kaydırıcıyı ilerletin: hipotermi ya da anestezi derinleştikçe EEG’nin aldığı biçimi izleyin, pompayı açıp kapatın. [[K7 s. 839–840]]', 'İzler şematiktir. Üst iz beyin aktivitesini, alt iz ham kaydı gösterir. Bilgisayarlı işleme pompa artefaktını genellikle tanır. [[K7 s. 840]]')}
<p>Şekildeki kaydırıcı soğumayı ya da anestezinin derinleşmesini temsil eder, her basamakta iz biraz daha yavaşlar ve düzleşir. [[K7 s. 839–840]] Ham kayıtta pompa artefaktı açıldığında düzenli sivri dalgalar eklenir, işlenmiş kayıt bunları ayıklar. [[K7 s. 840]]</p>
<ul><li><b>İşlenmiş EEG.</b> Bilgisayarla işlenmiş kayıt anestezi derinliğini değerlendirmek için kullanılabilir. [[K7 s. 839]] İşlenmiş ya da ham EEG, beyin korunması umuduyla dolaşım durmasından önce ilaçla sağlanan tam elektriksel sessizliği doğrulamaya yarar. [[K7 s. 839]]</li>
<li><b>Soğuma ve derinleşme.</b> Hipotermi ilerledikçe ya da anestezi derinleştikçe EEG önce yavaşlar, sonra baskılanma–boşalma (burst suppression) örüntüsüne geçer ve en sonunda izoelektrik olur. [[K7 s. 839–840]]</li>
<li><b>Sınırı.</b> Alışılmış bir ya da iki kanallı kayıt baypas sırasında nörolojik hasarı saptamada genellikle yararlı değildir. [[K7 s. 839]] Baypasla ilişkili inmelerin ve kalıcı nörodavranışsal kayıpların çoğundan önce EEG değişmez. [[K7 s. 839]]</li>
<li><b>Artefakt.</b> Silindirli pompa, hortumun sıkışmasından doğan piezoelektrik etkiyle ham EEG’de artefakt yapabilir, bilgisayarlı işleme bunu genellikle ayırt eder. [[K7 s. 840]] <a href="#/dersler/fizik/21b">EEG’nin fiziği →</a></li>
<li><b>Transkraniyal Doppler (TCD).</b> Temporal kemik üzerinden orta serebral arterdeki kan akım hızını noninvaziv ölçer. [[K7 s. 840]] TCD ve karotis Doppleri serebral embolileri saptar, artmış emboli sayısı postoperatif nörodavranışsal bozukluk riskinin artmasıyla ilişkilendirilmiştir. [[K7 s. 840]]</li></ul>
<div class="card"><h4>Serebral oksimetri (NIRS)</h4><p>Yakın kızılötesi serebral oksimetri kalp cerrahisinde giderek daha çok kullanılır, her hastada bazal değer preoksijenasyondan önce alınır. [[K7 s. 840]] Oksijen sunumunu bozan dört durum serebral oksijen satürasyonunu düşürebilir: [[K7 s. 840]]</p><ul>
<li>düşük PaCO₂ [[K7 s. 840]]</li><li>anemi [[K7 s. 840]]</li><li>düşük arteriyel oksijen satürasyonu [[K7 s. 840]]</li><li>azalmış kalp debisi [[K7 s. 840]]</li></ul>
<p><a href="#/dersler/fizik/15b">NIRS’in fiziği →</a></p></div></section>

<section class="wrap blk ders-sec" id="kl04b-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl04b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04b-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl04b-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Daha önce koroner baypas geçirmiş, ventrikül işlevi azalmış bir hastaya mitral kapak tamiri planlanıyor. [[K7 s. 824–825]][[K7 s. 831]] Hasta odaya gelmeden ne hazırlarsınız ve ameliyat boyunca hangi izlemleri kullanırsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Egzersiz kapasitesi, ejeksiyon fraksiyonu, koroner anatomi, duvar hareketi, dolum basınçları ve kapak verileriyle kalbi, ayrıca akciğer, nörolojik ve böbrek işlevini değerlendiririm. [[K7 s. 822]]</li>
<li>Cihazı, monitörleri, pompaları ve kan ısıtıcıyı kontrol eder, bir vazokonstriktör ve bir vazodilatör infüzyonunu hazır tutarım, uzun etkili premedikasyon vermem. [[K7 s. 823]]</li>
<li>En az iki geniş (≥16 G) yol, biri santral (tercihen sağ internal juguler) açarım, yeniden sternotomi nedeniyle kanı hazır bulundururum. [[K7 s. 823–825]]</li>
<li>Arter kanülünü indüksiyondan önce ya da hemen sonra takar, sternal ekartasyon ve ısınma döneminde radial değerin yalancı düşük olabileceğini bilirim. [[K7 s. 824]] Azalmış ventrikül işlevi PA kateteri için bir gerekçedir, baypasta kateteri 2–3 cm geri çekerim. [[K7 s. 825]]</li>
<li>TEE ile tamiri yönlendirir ve yeterliğini değerlendirir, kapanıştan önce sol ventrikül apeksindeki havayı ararım. [[K7 s. 831]][[K7 s. 839]] Sıcaklığı birden çok yerden, ACT, kan gazı, potasyum, iyonize kalsiyum ve glukozu düzenli izlerim. [[K7 s. 826]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Mitral kapağı yukarıdan çizip A1–A2(–A3) ve P1–P3 bölgelerini, aort kapağı ve sirkumfleks arterle komşuluğunu gösterin, ardından transgastrik kısa eksende üç koroner arterin besleme alanlarını işaretleyin. [[K7 s. 834–838]]</div>
<h3>Ek sorular</h3><ul><li>Radial arter neden kullanılamaz ya da yanıltıcı olabilir, alternatifiniz nedir?</li><li>Baypas sırasında PA kateteri 1 mL havayla kamalaşıyorsa ne yaparsınız?</li><li>Baypas sırasında birden kırmızı idrar görürseniz ne düşünürsünüz?</li><li>Serebral oksimetri değeri bazalden düşerse hangi nedenleri ararsınız?</li></ul></section>

<section class="wrap blk ders-sec" id="kl04b-ozet"><h2>Özet</h2><ul class="ozet">
<li>Kalp cerrahisi hastasında plan basit, hazırlık eksiksizdir: bir vazokonstriktör ve bir vazodilatör infüzyonu baştan hazırdır, uzun etkili premedikasyon verilmez. [[K7 s. 823]]</li>
<li>Biri santral olmak üzere en az iki geniş yol ve her hastada arter kanülü kullanılır, radial basınç ekartasyonda ve ısınmada yalancı düşük olabilir. [[K7 s. 823–824]]</li>
<li>PA kateteri baypasta distale kayar, 2–3 cm geri çekilir ve 1,5 mL’den az havayla kamalaşırsa daha da geri çekilir. [[K7 s. 825]]</li>
<li>TEE’de en çok kullanılan izlem görüntüleri orta özofagus dört boşluk ve transgastrik kısa eksendir, duvar hareket bozukluğu iskemiyi EKG’den önce gösterebilir. [[K7 s. 827]][[K7 s. 835]]</li>
<li>EEG baypasta inmeyi çoğu zaman haber vermez, TCD emboliyi gösterir, NIRS düşüşü oksijen sunumundaki bozulmayı düşündürür. [[K7 s. 839–840]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="04b"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/04a">← Kardiyopulmoner baypas: devre, hipotermi, kardiyopleji ve fizyolojik etkiler</a><a href="#/dersler/klinik/04c">Sonraki: Kalp cerrahisinde indüksiyon, antikoagülasyon ve KPB dönemi yönetimi →</a></nav></section>`
};
