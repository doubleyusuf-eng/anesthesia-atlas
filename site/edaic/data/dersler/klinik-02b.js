VERI.sorular = VERI.sorular || {};
VERI.sorular['kl02b-1'] = {
  no: 1, kagit: 'Paper B · Klinik anestezi', kok: 'Supraglottik araçların yerleşimi ve işlevi', kaynak: '[[K7 s. 580–587]]',
  onermeler: [
    {t:'Klasik LMA, gastrik regürjitasyonda kaflı trakeal tüple eşdeğer koruma sağlar.', d:false, n:'LMA farinks sekresyonlarına karşı kısmi koruma sağlar, ancak regürjite mide içeriği larinkse ulaşabilir. [[K7 s. 580–581]]'},
    {t:'Klasik LMA yerleştirilmeden önce yalnız kafın arka yüzü kayganlaştırılır.', d:true, n:'Kafın ön kenarı düzleştirilir ve kayganlaştırıcı arka yüzle sınırlanır. [[K7 s. 583]]'},
    {t:'ProSeal içinden mide sondası geçirilebilir.', d:true, n:'ProSeal, mideyi dekomprese etmek için bir mide sondasının geçirilmesine izin verir. [[K7 s. 585]]'},
    {t:'Özofagusa yerleşen Combitube ile ventilasyon kısa saydam lümenden yapılır.', d:false, n:'Bu konumda uzun mavi lümenin yan delikleri gazı larinkse yönlendirir. [[K7 s. 586]]'},
    {t:'King tüpünde balonları şişirmek için iki ayrı hat bulunur.', d:false, n:'Aynı şişirme hattı hem hipofaringeal hem özofageal balona açılır. [[K7 s. 587]]'}
  ]
};
VERI.sorular['kl02b-2'] = {
  no: 2, kagit: 'Paper B · Klinik anestezi', kok: 'Endotrakeal tüp ve kaf', kaynak: '[[K7 s. 588–590]]',
  onermeler: [
    {t:'French değeri, milimetre cinsinden dış çapın üç katıdır.', d:true, n:'French ölçeğinde dış çap kullanılır, tüpün olağan milimetrik numarası ise iç çapıdır. [[K7 s. 588]]'},
    {t:'Murphy gözü, tüpün ana açıklığı trakea duvarına dayandığında alternatif gaz yolu sağlar.', d:true, n:'Uçtaki ek delik, ana açıklığın duvara veya karinaya dayanmasıyla tam tıkanma olasılığını azaltır. [[K7 s. 588]]'},
    {t:'Düşük hacimli yüksek basınçlı kaf uzun entübasyonlarda mukozal iskemi açısından avantajlıdır.', d:false, n:'Yüksek basınçlı kafla iskemik mukoza hasarı daha sık görülür. [[K7 s. 589]]'},
    {t:'Nitröz oksit difüzyonu anestezi sırasında kaf basıncını artırabilir.', d:true, n:'Nitröz oksit trakea mukozasından kafın içine geçebilir. [[K7 s. 589]]'},
    {t:'Isırılarak ezilen spiralli bir tüpün lümeni kalıcı olarak kapanabilir.', d:true, n:'Aşırı kuvvetle deforme olan spiralli tüp açık konumuna dönemeyebilir ve değiştirilmesi gerekir. [[K7 s. 589–590]]'}
  ]
};
VERI.sorular['kl02b-3'] = {
  no: 3, kagit: 'Paper B · Klinik anestezi', kok: 'Glottisin dolaylı görüntülenmesi', kaynak: '[[K7 s. 592–598]]',
  onermeler: [
    {t:'Kitapta tanımlanan 60° GlideScope bleydi direkt laringoskopiye uygundur.', d:false, n:'Bu açılanma direkt görüşü engeller ve bleyd eğrisine uygun bir stile gerektirir. [[K7 s. 595]]'},
    {t:'Airtraq üzerinde tüpü glottise yönlendiren bir kanal vardır.', d:true, n:'Tüp optik görüntü eşliğinde cihazın kılavuz kanalında ilerler. [[K7 s. 596]]'},
    {t:'Video laringoskopide glottisin net görülmesi tüpün trakeaya kolayca geçmesini garanti eder.', d:false, n:'Tüp ucunu glottise yöneltmek, açıklık bütünüyle görülse bile zor olabilir. [[K7 s. 593]]'},
    {t:'Fleksibl fiberoptik bronkoskopun ucuna açı vermek için teller kullanılır.', d:true, n:'Açılandırma telleri giriş tüpünün yönünü değiştirir. [[K7 s. 598]]'},
    {t:'Storz DCI sisteminin uygun bleydleriyle hem direkt hem dolaylı görüş elde edilebilir.', d:true, n:'Geleneksel biçimlerini koruyan video bleydleri iki görüş yöntemine de izin verir. [[K7 s. 593]]'}
  ]
};

const KL02B_OKUMA = {
  lma: [
    'Geniş hava yolu tüpünün proksimal ucundaki standart 15 mm bağlantı, maskeyi solunum devresine bağlar. [[K7 s. 581]]',
    'Resimde maskenin açıklığını çevreleyen halka distal uçtaki eliptik kaftır. [[K7 s. 581]] Kaf, hipofarinkste şişirildiğinde larinks girişinin çevresinde düşük basınçlı bir sızdırmazlık oluşturur. [[K7 s. 581]]',
    'Kafa hava ayrı bir pilot hat üzerinden verilir. [[K7 s. 581]]',
    'Gaz, geniş lümenli tüpten maske açıklığına, oradan glottise ve trakea yoluyla akciğerlere ulaşır. [[K7 s. 580–581]]'
  ],
  yerlestir: [
    'Hasta için boyu seçin, kaçağı sınayın ve kafı sıkıca söndürün. [[K7 s. 582–583]] Ön kenarı açıklıktan uzağa baksın, uçta katlantı kalmasın ve yalnız arka yüze kayganlaştırıcı sürülsün. [[K7 s. 582–583]]',
    'Yeterli anestezi sağlayın ve koklama pozisyonunu verin: boyun fleksiyonda, baş ekstansiyondadır. [[K7 s. 582–583]] Diğer el oksiputu sabitlerken orta parmak alt çeneyi aşağı itebilir. [[K7 s. 582]]',
    'Ucu görerek sert damağa bastırın, işaret parmağıyla damağı izleyerek hipofarinkse ilerletin. [[K7 s. 582–583]] Öne doğru bası ucu yassı tutar ve dile takılmasını önler. [[K7 s. 582]] Maske ağızdayken çeneyi açık tutmayın, boyuna siyah çizgiyi üst dudağa dönük tutun. [[K7 s. 582–583]]',
    'Diğer parmakları çekip önkolu hafif pronasyona getirerek maskeyi tek hareketle ilerletin. [[K7 s. 582]] Tüpü öbür elle kavrayın, işaret parmağını çekin ve direnç hissedinceye kadar yavaşça aşağı bastırın. [[K7 s. 582–583]]',
    'Kafı seçilen boya uygun hacimle şişirin ve tüpü yüz derisine bantla sabitleyin. [[K7 s. 581–583]] Hastaya pozisyon verirken anestezi derinliğini koruyun. [[K7 s. 583]]',
    'Hava yolu reflekslerinin dönüşünü öksürük ve komutla ağzını açma gösterebilir. [[K7 s. 581]] Hasta uyanıncaya kadar farinks aspirasyonunu, kafı söndürmeyi ve maskeyi çıkarmayı erteleyin. [[K7 s. 583]]'
  ],
  combi: [
    'Distal uç yaklaşık %95 olasılıkla özofagustadır. [[K7 s. 586]] Uzun mavi tüpten verilen gaz yan deliklerden larinkse çıkar, kısa saydam tüp mideyi boşaltmak için kullanılabilir. [[K7 s. 586]]',
    'Distal uç trakeaya girmişse kısa saydam tüpün açık ucu akciğerlere giden yolu oluşturur. [[K7 s. 586]] Bu yerleşimde ventilasyon için saydam lümeni kullanın. [[K7 s. 586]]',
    'King tüpünde küçük balon özofagusa, büyük balon hipofarinkse yerleşir ve ikisi tek hattan şişirilir. [[K7 s. 587]] Akciğerlere giden gaz iki balonun arasından çıkar, özofagus balonunun distalindeki aspirasyon portu mideyi boşaltmaya izin verir. [[K7 s. 587]]',
    'Balonlar şişirildikten sonra ventilasyon güçse tüp büyük olasılıkla fazla derine ilerlemiştir. [[K7 s. 587]] Cihazı kompliyans düzelinceye kadar yavaşça geri çekin. [[K7 s. 587]]'
  ],
  ett: [
    'Valf kaf şişirildikten sonra havanın kaçmasını engeller. [[K7 s. 589]]',
    'Pilot balona bakarak kafın şişkinliği hakkında ancak kaba bir değerlendirme yapılabilir. [[K7 s. 589]]',
    'İnce hat tüp duvarının içinde ilerleyerek valf ile kafı birleştirir. [[K7 s. 589]]',
    'Kafın trakeayla teması pozitif basınçla verilen gazın kaçışını sınırlar ve aspirasyon olasılığını azaltır. [[K7 s. 589]]',
    'Ana açıklık karinaya veya trakeaya dayansa bile Murphy gözü gazın geçebileceği ikinci bir açıklık sağlar. [[K7 s. 588]]',
    'Distal ucun eğimli kesilmesi vokal kordları görmeye ve tüpü kordların arasından ilerletmeye yardımcı olur. [[K7 s. 588]]'
  ],
  secim: [
    'Önce elde edilmek istenen sonucu belirleyin: balon-maske ventilasyonu ve trakeal entübasyon başarısız olduğunda amaç akciğerlere yeniden gaz ulaştırmaktır. [[K7 s. 580]] [[K7 s. 584]] LMA yerleşince glottis çevresindeki kaf bunu sağlayabilir ve tüpün içi sonraki entübasyon girişimi için geçiş yolu olarak kullanılabilir. [[K7 s. 581]] [[K7 s. 584]]',
    'Sorun yüz maskesinin yüze oturmamasıysa LMA ile sızdırmazlık yüz yerine larinks girişinde sağlanır. [[K7 s. 580–581]] Sakal gibi nedenlerle maske ventilasyonu güçleşen hastada bu ayrım önem taşır. [[K7 s. 580]]',
    'Sorun mide içeriğinin geri gelme olasılığıysa iki soruyu ayırın: mideyi boşaltmak mümkün mü ve trakea aspirasyondan hangi ölçüde korunuyor? [[K7 s. 580–581]] Bir mide sondası ProSeal içinden geçirilebilir, ancak bu kanal kaflı bir trakeal tüpün sağladığı aspirasyon korumasını sağlamaz. [[K7 s. 580]] [[K7 s. 585]]',
    'Sorun akciğerlere gaz vermek için gereken basınçsa düşük kompliyansın etkisini düşünün. [[K7 s. 584]] K7, tepe inspirasyon basıncının 30 cmH₂O üzerinde olmasını gerektiren düşük kompliyansı göreceli kontrendikasyonlar arasında sayar. [[K7 s. 584]] Bu değer, LMA kafına verilecek hava miktarından farklı bir büyüklüktür. [[K7 s. 584]]'
  ],
  olcu: [
    'Miadında bebek için tabloda önerilen oral tüpün iç çapı 3,5 mm ve kesim uzunluğu 12 cm’dir. [[K7 s. 589]] Erişkin ve bebek satırlarında değerler doğrudan okunurken çocuk satırında her iki ölçü yaşla birlikte hesaplanır. [[K7 s. 589]]',
    'Çocuk satırında iç çap için yaşın dörtte birini 4’e, kesim uzunluğu için yaşın yarısını 12’ye ekleyin. [[K7 s. 589]] Örneğin beş yaş kullanılırsa denklemler sırasıyla 4 + 5/4 = 5,25 mm ve 12 + 5/2 = 14,5 cm verir. [[K7 s. 589]] Bunlar tablodaki bağıntıların matematiksel sonuçlarıdır. [[K7 s. 589]]',
    'Erişkin kadın için öneri tek bir iç çap yerine 7,0–7,5 mm aralığıdır ve kesim uzunluğu 24 cm olarak verilir. [[K7 s. 589]] Çap aralığı içindeki seçimde gaz akımına sağlanan avantaj ile hava yoluna travma olasılığı birlikte düşünülür. [[K7 s. 588–589]]',
    'Erişkin erkek satırında iç çap aralığı 7,5–9,0 mm’ye çıkar, ancak önerilen kesim uzunluğu erişkin kadınla aynıdır. [[K7 s. 589]] İki erişkin satırındaki 24 cm, kitabın oral tüp için verdiği kesim uzunluğudur. [[K7 s. 589]]'
  ],
  kaf: [
    'Küçük hacimde yüksek basınç oluşturan kaf, trakea mukozasında daha fazla iskemik hasarla ilişkilidir. [[K7 s. 589]] Bu özellik uzun süreli entübasyonda kullanımını sınırlar. [[K7 s. 589]]',
    'Yüksek hacimli düşük basınçlı kafla mukoza hasarı daha seyrektir ve en sık bu tip kullanılır. [[K7 s. 589]] Kafın daha geniş bir mukoza alanına temas etmesi boğaz ağrısını artırabilir, gevşek yapısı ise tüpü yerleştirmeyi güçleştirebilir. [[K7 s. 589]] Aspirasyon ve kendiliğinden ekstübasyon olasılığı da artabilir. [[K7 s. 589]]',
    'Kaf basıncı verilen hava hacmine, kaf çapının trakea çapına oranına, trakea ve kafın kompliyansına ve intratorasik basınca bağlıdır. [[K7 s. 589]] Öksürükle kaf basıncı yükselir. [[K7 s. 589]]',
    'Genel anestezi sırasında nitröz oksit trakea mukozasından kafa geçebilir ve kaf basıncı artabilir. [[K7 s. 589]] Kafa ek hava verilmese de basınç anestezi süresince yükselebilir. [[K7 s. 589]]'
  ],
  bleyd: [
    'Macintosh, Kuzey Amerika’da en yaygın eğri bleyd tasarımıdır. [[K7 s. 590]]',
    'Miller, Kuzey Amerika’da en yaygın düz bleyd tasarımıdır. [[K7 s. 590]]'
  ],
  video: [
    'Storz DCI sisteminde çocuk ve erişkin boylarında Macintosh ve Miller video bleydleri ile isteğe bağlı optik entübasyon stilesi bulunur. [[K7 s. 593–594]] Geleneksel bleyd biçimi direkt görüşe de izin verir. [[K7 s. 593]]',
    'Taşınabilir McGrath modelinde bleyd uzunluğu beş yaşındaki çocuktan erişkine kadar ayarlanabilir. [[K7 s. 594]] Baş ile üst göğüs arasındaki mesafe morbid obezitede kısaldığında bleydi saptan ayırmak yerleştirmeyi kolaylaştırabilir. [[K7 s. 594]] Orta hattan girilir ve larinks yapıları biraz uzaktan izlenir. [[K7 s. 594]]',
    'GlideScope’un tek kullanımlık çocuk ve erişkin bleydleri orta hattan glottis görülene kadar ilerletilir. [[K7 s. 595]] Kitaptaki modelin 60° açısı direkt görüşü engeller. [[K7 s. 595]] Ekranda glottis tanındıktan sonra tüpün de eğri bir yol izlemesi gerektiği için bleyd biçimine uygun bir stile kullanılır. [[K7 s. 595]]',
    'Airtraq çocuk ve erişkin boyları bulunan tek kullanımlık optik bir cihazdır. [[K7 s. 596]] Orta hattan ilerletilen bleydin kanalı tüpü glottise yönlendirir, ucun glottise fazla yaklaştırılmaması başarı şansını artırır. [[K7 s. 596]]',
    'Video entübasyon stilesi kendi ışığı ve görüntüleme sistemiyle ilerletilir, ardından glottis tanınır. [[K7 s. 597]] Diğer tekniklere göre servikal omurgada daha az hareket oluşturabilir. [[K7 s. 597]]'
  ],
  bronkoskop: [
    'İnkoherent lif demeti, dış kaynaktan veya saptaki kaynaktan gelen ışığı distale taşır. [[K7 s. 597–598]]',
    'Işık kaynağı distal alanı aydınlattıktan sonra o alandaki görüntüyü uygulayıcıya taşıyan yol koherent demettir. [[K7 s. 597–598]] Bu demet yüksek çözünürlüklü görüntü sağlar. [[K7 s. 598]] Giriş tüpündeki iki demetin her birinde 10.000–15.000 lif bulunur. [[K7 s. 597]]',
    'Ayrı kanal sekresyon aspirasyonu, oksijen verilmesi ve lokal anestezik uygulanması için kullanılır. [[K7 s. 598]] Temizliği güçtür ve yetersiz temizlik ya da sterilizasyon enfeksiyona zemin hazırlayabilir. [[K7 s. 598]]'
  ]
};
const kl02bSekil = (id, ad, not) => `<div class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="kl02b_${id}">${KL02B_OKUMA[id].map(m=>'<p>'+m+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${not ? `<p class="viz-foot">${not}</p>` : ''}</div>`;
const KL02B_NAV = [['lma','Laringeal maske'],['yer','Yerleştirme ve seçim'],['combi','Combitube ve King'],['ett','Trakeal tüpler'],['bleyd','Direkt görüş'],['video','Video laringoskopi'],['fob','Fiberoptik bronkoskop'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];
SAYFALAR['dersler/klinik/02b'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 2 · Ders 02b',
  baslik:'Supraglottik hava yolu araçları, laringoskoplar ve video laringoskopi',
  lede:'Havayı hangi lümenden vereceksiniz? Glottisi ekranda gördüğünüz halde tüp neden ilerlemeyebilir?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL02B_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl02b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl02b-lma">
<h2>Laringeal maske nerede sızdırmazlık sağlar?</h2>
<p class="intro">Supraglottik hava yolu aracı, solunum devresini veya balonu hipofarinkste sonlanan bir tüpe bağlar ve gazı glottise yönlendirir. [[K7 s. 580]]</p>
${kl02bSekil('lma','Devreden larinks girişine')}
<p>Bu araçlar anestezi sırasında hem kendiliğinden soluyan hem de ventile edilen hastalarda kullanılabilir. [[K7 s. 580]] Balon-maske ventilasyonu ve entübasyon başarısız olduğunda bazıları endotrakeal tüp (ETT) için geçiş yolu da sağlayabilir. [[K7 s. 580]]</p>
<p>Ağızdan gaz kaçağını sınırlayan düzenekler modele göre değişir. [[K7 s. 580]] Özofagusu farklı derecelerde kapatmaları midenin gazla şişmesini azaltır, bazı modellerde mide içeriği ayrı bir porttan aspire edilebilir. [[K7 s. 580]] Hiçbiri aspirasyon pnömonitine karşı doğru yerleştirilmiş kaflı ETT kadar koruma sağlamaz. [[K7 s. 580]]</p>
<h3>Kafın üç komşusu</h3>
<p>İdeal konumda laringeal maskenin (LMA) üst sınırında dil kökü, iki yanında piriform sinüsler, alt sınırında üst özofagus sfinkteri bulunur. [[K7 s. 581]] Özofagus açıklığı kaf halkasının içinde kalırsa mide şişebilir ve regürjitasyon gelişebilir. [[K7 s. 581]] Maske, farinks sekresyonlarının larinkse ulaşmasını kısmen önler. [[K7 s. 581]]</p>
<h3>Modele göre ne değişir?</h3>
<ul><li><b>ProSeal</b> içinden mide sondası geçirilerek mide dekompresyonu sağlanabilir. [[K7 s. 585]]</li>
<li><b>i-gel</b> sızdırmazlığı şişirilen bir kaf yerine jel yapıyla sağlar. [[K7 s. 585]]</li>
<li><b>Fastrach</b> maske içinden endotrakeal tüp geçişini kolaylaştırmak üzere tasarlanmıştır. [[K7 s. 585]]</li>
<li><b>CTrach</b> tüpün geçişini kolaylaştırmak için kamera içerir. [[K7 s. 585]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl02b-yer">
<h2>LMA seçimi, yerleştirme ve çıkarma</h2>
<p class="intro">LMA hipofarinkse kör ilerletilir, ancak ucu ağız girişinde sert damağa yerleştirirken doğrudan görmek mümkündür. [[K7 s. 581–582]] Oral hava yolu yerleştirmeye kıyasla biraz daha derin anestezi ve kas gevşemesi gerekir. [[K7 s. 581]]</p>
${kl02bSekil('yerlestir','Hazırlıktan hava yolu reflekslerinin dönüşüne','Orta hat sagital kesit, önü solda. Adımlar Tablo 19–2 ve Şekil 19–14’teki sırayı izler. [[K7 s. 582–583]]')}
<div class="viz"><div class="viz-head"><h3>LMA ucunun sert damağa yönlendirilmesi</h3></div><div data-viz="kl02b_yerlestir_res"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Hasta büyüklüğü ve kaf hacmi</h3>
<table class="tbl kl02b-tablo"><thead><tr><th>Hasta ve ağırlık</th><th>LMA boyu</th><th>Kafa verilen hava</th></tr></thead><tbody>
${[['Bebek, &lt;6,5 kg','1','2–4 mL'],['Çocuk, 6,5–20 kg','2','En çok 10 mL'],['Çocuk, 20–30 kg','2,5','En çok 15 mL'],['Küçük erişkin, &gt;30 kg','3','En çok 20 mL'],['Orta yapılı erişkin, &lt;70 kg','4','En çok 30 mL'],['İri erişkin, &gt;70 kg','5','En çok 30 mL']].map(([a,b,c])=>`<tr><th scope="row">${a}</th><td>${b}</td><td>${c} [[K7 s. 584]]</td></tr>`).join('')}
</tbody></table>
<p>Önce hastanın vücut yapısını ve ağırlığını birlikte okuyun, ardından seçtiğiniz boyun kaf hacmine bakın. [[K7 s. 584]] Örneğin küçük erişkin için 3 numaranın üst hacmi 20 mL iken, 4 ve 5 numaraların ikisinde de üst hacim 30 mL’dir. [[K7 s. 584]]</p>
<p>Yerleştirmeden sonra tıkanmanın sık nedenleri epiglotun aşağı katlanması ve geçici laringospazmdır. [[K7 s. 583]] Anatomik farklılıklar maskenin oturmasını engelleyebilir. [[K7 s. 581]] Konumu düzeltme girişimleri sonuçsuz kaldığında çoğu uygulayıcı bir büyük ya da bir küçük boyu dener. [[K7 s. 581]]</p>
<h3>Yüz maskesi ve trakeal tüple karşılaştırma</h3>
<div class="cols"><div class="card"><h4>Yüz maskesinden LMA’ya geçildiğinde</h4>
<ul><li>Eller serbest kalır, hava yolunu açık tutmak çoğu kez kolaylaşır, sakallı hastada daha iyi sızdırmazlık sağlanır. [[K7 s. 585]]</li>
<li>Kulak burun boğaz cerrahisinde çalışma alanını daha az engeller, yüz siniri ve göz travması ile ameliyathane gaz kirliliği azalır. [[K7 s. 585]]</li>
<li>Sekresyonlara karşı koruma kazanılır, ancak girişim daha invazivdir ve hava yolu travması olasılığı artar. [[K7 s. 585]]</li>
<li>Uygulama ayrı beceri, daha derin anestezi ve temporomandibüler eklemde bir miktar hareket gerektirir. [[K7 s. 585]] Nitröz oksit kafa geçebilir ve hasta seçiminde kontrendikasyonlar gözetilir. [[K7 s. 585]]</li></ul></div>
<div class="card"><h4>Trakeal entübasyonla karşılaştırıldığında</h4>
<ul><li>LMA daha az invazivdir, boyun hareketi ve kas gevşetici gerektirmez, zor entübasyonda yararlı olabilir. [[K7 s. 584–585]]</li>
<li>Diş ve larinks travması ile laringospazm ve bronkospazm daha seyrek olabilir. [[K7 s. 584–585]] Özofageal veya endobronşiyal entübasyon riski ortadan kalkar. [[K7 s. 585]]</li>
<li>Hava yolu daha az güvencelidir, yüzüstü ve çakı pozisyonlarında güvenlik azalır, uygulanabilecek pozitif ventilasyon basıncı sınırlanır. [[K7 s. 585]]</li>
<li>Gaz kaçağı ve ortam kirliliği artabilir, mide şişebilir ve gastrointestinal içeriğin aspirasyon riski yükselir. [[K7 s. 585]]</li></ul></div></div>
<h3>Göreceli kontrendikasyonlar</h3>
<ul><li>Farinkste apse gibi bir patoloji veya faringeal obstrüksiyon. [[K7 s. 584]]</li>
<li>Gebelik ve hiatal herni gibi mide içeriğinin aspirasyon riskini artıran durumlar. [[K7 s. 584]]</li>
<li>Restriktif hastalıkta olduğu gibi akciğer kompliyansının düşük olması ve tepe inspirasyon basıncının 30 cmH₂O’yu aşmasının gerekmesi. [[K7 s. 584]]</li></ul>

${kl02bSekil('secim','Hangi klinik sorun cihaz seçimini değiştirir?','Basınç göstergesindeki tek kitap değeri 30 cmH₂O eşiğidir, iğnenin salınımı şematiktir. [[K7 s. 584]]')}
<h3>Kurtarma ve komplikasyonlar</h3>
<p>Maskeyle ventile edilemeyen veya entübe edilemeyen hastada, kolay yerleştirilmesi ve bildirilen %95–99 başarı oranı LMA’yı yaşam kurtarıcı geçici bir seçenek kılar. [[K7 s. 584]] Yerleştirme ile akciğerlere gaz ulaştırıldıktan sonra maskeyi bir entübasyon aracı olarak kullanmak ayrı bir adımdır. [[K7 s. 580]] [[K7 s. 584]]</p>
<p>LMA içinden elastik buji, jet ventilasyon stilesi, fleksibl fiberoptik bronkoskop veya küçük çaplı bir ETT (6,0 mm) geçirilebilir. [[K7 s. 584]] Bazı modeller daha büyük bir tüpün bronkoskopla veya bronkoskopsuz geçirilmesine uygundur. [[K7 s. 584]] Hava yolunun uyanıkken güvenceye alınması gerekiyorsa topikal anestezi ve iki taraflı superior laringeal sinir bloğuyla LMA yerleştirilebilir. [[K7 s. 584]]</p>
<ul><li><b>Sık yakınma</b> supraglottik araç kullanımı sonrasında boğaz ağrısıdır. [[K7 s. 585]]</li>
<li><b>Bildirilen sinir hasarları</b> lingual, hipoglossal ve rekürren laringeal sinirleri kapsar. [[K7 s. 585]]</li>
<li><b>Riski azaltabilecek önlemler</b> uygun boy seçmek, kafı aşırı şişirmemek, yeterince kayganlaştırmak ve yerleştirirken çeneyi nazikçe hareket ettirmektir. [[K7 s. 585]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl02b-combi">
<h2>Combitube ve King tüpünde gazın yolu</h2>
<p class="intro">Combitube’da ventilasyon için seçilecek lümen, distal ucun özofagusa mı yoksa trakeaya mı girdiğine bağlıdır. [[K7 s. 586]]</p>
${kl02bSekil('combi','Combitube ve King tüpü: gaz hangi delikten çıkar?','Şekil 19–15 ve 19–16’daki cihazlar sagital kesite yerleştirilmiştir. [[K7 s. 585–587]]')}
<div class="viz"><div class="viz-head"><h3>Combitube ve King tüpünün kafları ve gaz çıkışları</h3></div><div data-viz="kl02b_combi_res"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Combitube birbirine bitişik iki tüpten oluşur ve her birinin proksimalinde ayrı bir 15 mm bağlantı vardır. [[K7 s. 585]] Uzun mavi tüpün ucu kapalıdır, dolayısıyla gaz yan deliklerinden çıkar. [[K7 s. 585]] Kısa saydam tüpün ucu açıktır ve yan deliği yoktur. [[K7 s. 585]]</p>
<p>Cihaz genellikle ağızdan kör ilerletilir ve gövdesindeki iki siyah halka üst ve alt dişler arasında kalınca durulur. [[K7 s. 585–586]] Yerleştirildikten sonra iki kaf da tam şişirilir, proksimal kafın hacmi 100 mL, distal kafın hacmi 15 mL’dir. [[K7 s. 586]]</p>
<h3>King laringeal tüpünde iki balon, tek şişirme hattı</h3>
<p>Küçük balon özofagusta, büyük balon hipofarinkste yer alır ve ikisi aynı hattan şişirilir. [[K7 s. 587]] Akciğerlere giden gaz iki balon arasından çıkar, mideyi boşaltmakta kullanılan aspirasyon portu ise özofagus balonunun distalindedir. [[K7 s. 587]]</p>
<p class="note">Balonlar şişirildikten sonra ventilasyon güçse King tüpü fazla derine ilerlemiş olabilir. [[K7 s. 587]] Kompliyans düzelinceye kadar tüpü yavaşça geri çekin. [[K7 s. 587]]</p>
<details class="card"><summary>Aynı soruya iki cihazda neden farklı yanıt verilir?</summary><p>Combitube’da soru “Distal uç nerede?” olmalıdır, çünkü bir lümen yan deliklerle, diğeri uçtaki açıklıkla bağlantılıdır. [[K7 s. 585–586]] King tüpünde ise akciğerlere gaz veren çıkış iki balon arasındadır. [[K7 s. 587]] Yerleştirildikten sonra ventilasyon zorlaştığında bu cihaz için kitapta tarif edilen düzeltme, tüpü yavaşça geri çekerek kompliyanstaki değişimi izlemektir. [[K7 s. 587]]</p></details>
</section>
<section class="wrap blk ders-sec" id="kl02b-ett">
<h2>Endotrakeal tüpün çapı, kafı ve kullanım amacı</h2>
<p class="intro">Endotrakeal entübasyon hem genel anestezide hem kritik hastanın mekanik ventilasyonunda kullanılır. [[K7 s. 587]] Trakea ile tüp arasını kapatan kaf, pozitif basınçlı ventilasyona izin verir ve aspirasyon olasılığını azaltır. [[K7 s. 589]]</p>
${kl02bSekil('ett','Murphy tüpünde hava yolu ve kafın şişirme hattı')}
<p>ETT üretimi standartlara bağlıdır, kitap ABD için ANSI Z–79’u belirtir. [[K7 s. 588]] En sık kullanılan malzeme polivinil klorürdür ve lümene stile konması tüpün biçimiyle sertliğini değiştirir. [[K7 s. 588]]</p>
<p>Hasta tarafındaki eğimli kesim, vokal kordları görmeyi ve tüpü kordların arasından geçirmeyi kolaylaştırır. [[K7 s. 588]] Murphy tüpündeki ek yan açıklık, ana uç karinaya ya da trakea duvarına dayandığında tam tıkanma olasılığını azaltır. [[K7 s. 588]]</p>
<h3>İç çap ile kesim uzunluğunu ayrı okuyun</h3>
<p>Akım direncini en çok çap belirler, tüpün uzunluğu ve eğriliği de etkilidir. [[K7 s. 588]] Daha geniş tüp akıma avantaj sağlarken daha küçük çap hava yolu travmasını sınırlayabilir. [[K7 s. 588]] Numara genellikle milimetreyle iç çapı belirtir, daha seyrek kullanılan French değeri ise milimetreyle dış çapın üç katıdır. [[K7 s. 588]]</p>
<table class="tbl kl02b-tablo"><thead><tr><th>Oral ETT</th><th>İç çap (mm)</th><th>Kesim uzunluğu (cm)</th></tr></thead><tbody>
${[['Miadında bebek','3,5','12'],['Çocuk (yaş, yıl)','4 + yaş/4','12 + yaş/2'],['Erişkin kadın','7,0–7,5','24'],['Erişkin erkek','7,5–9,0','24']].map(([a,b,c])=>`<tr><th scope="row">${a}</th><td>${b}</td><td>${c} [[K7 s. 589]]</td></tr>`).join('')}
</tbody></table>
${kl02bSekil('olcu','Yaşa göre oral tüp tablosunu okuyun','Tablo 19–5. Kitap çocuk denklemi için yaş sınırı vermez, çizgi 1–12 yaş arası için çizilmiştir. [[K7 s. 589]]')}
<h3>Kafın şişirme sistemi</h3>
${kl02bSekil('kaf','Kaf tasarımı mukoza ile teması nasıl değiştirir?','Basınç ve temas göreli gösterilir, kitap sayısal kaf basıncı vermez. [[K7 s. 589]]')}
<p>Erişkin tüplerinin çoğunda valf havanın geri kaçmasını önler, pilot balon ise kafın şiştiği hakkında kabaca fikir verir. [[K7 s. 589]] Tüp duvarına gömülü ince hat valfi kafa bağlar. [[K7 s. 589]] Bebek ve küçük çocuklarda kafsız tüp kullanımı yaygındır, ancak kaflı pediatrik tüpler giderek daha çok tercih edilmektedir. [[K7 s. 589]]</p>
<p>Kaf basıncı verilen hava hacmine, kaf çapının trakea çapına oranına, iki yapının kompliyansına ve intratorasik basınca bağlıdır. [[K7 s. 589]] Öksürük basıncı artırır, anestezi sırasında nitröz oksidin trakea mukozasından kafa geçmesi de basınç artışına yol açabilir. [[K7 s. 589]]</p>
<h3>Özel amaçlı tüpler</h3>
<ul><li><b>Baş-boyun cerrahisi ve yüzüstü pozisyon.</b> Esnek, spiral telle güçlendirilmiş tüp kıvrılmaya direnç gösterir. [[K7 s. 589]] Uyanan hastanın ısırması gibi aşırı bir bası lümeni kalıcı olarak kapatabilir, bu durumda tüp değiştirilir. [[K7 s. 589–590]]</li>
<li><b>Cerrahi erişim.</b> Mikrolaringeal tüpler ile baş-boyun cerrahisi için önceden biçimlendirilmiş oral ve nazal tüpler bulunur. [[K7 s. 590]]</li>
<li><b>Akciğer izolasyonu.</b> Çift lümenli tüp veya bronşiyal blokerli ETT tek akciğer ventilasyonuna olanak verir. [[K7 s. 590]] Entegre kamera, VivaSight-DL’de çift lümenli tüpün, VivaSight-SL’de ise endobronşiyal blokerin yerleştirilmesine yardımcı olur. [[K7 s. 590]]</li>
<li><b>Lazer cerrahisi.</b> Hava yolunda lazer kullanılırken yangın tehlikesini azaltmak için metal tüpler tasarlanmıştır. [[K7 s. 590]]</li>
<li><b>Tiroid cerrahisi.</b> Sinir bütünlüğü monitörlü (NIM) tüpler rekürren laringeal sinirin işlevini izlemeye olanak verir. [[K7 s. 590]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl02b-bleyd">
<h2>Direkt laringoskopta görüş hattı</h2>
<p class="intro">Direkt laringoskopla glottisi görebilmek için ağız, farinks ve larinks yapılarının uygun biçimde hizalanması gerekir. [[K7 s. 592]]</p>
${kl02bSekil('bleyd','Macintosh ve Miller bleydlerini profilden tanıyın')}
<p>Laringoskop larinksi incelemek ve trakeal entübasyonu kolaylaştırmak için kullanılır. [[K7 s. 590]] Genellikle saptaki piller bleyd ucundaki ampulü besler veya ışığı uca taşıyan fiberoptik demeti bir ampul aydınlatır. [[K7 s. 590]] Bleydinde fiberoptik ışık demeti bulunan laringoskoplar manyetik rezonans görüntülemeyle uyumlu üretilebilir. [[K7 s. 590]]</p>
<p>Bleyd seçimini hastanın anatomisi ve uygulayıcının tercihi belirler, bu nedenle farklı tasarımlarla deneyim gerekir. [[K7 s. 590]] Koklama pozisyonu ve direkt laringoskopi sırasında krikoide bası ile larinksin dışarıdan hareket ettirilmesi, kitapta görüşü iyileştirmek için verilen manevra örnekleridir. [[K7 s. 592]]</p>
</section>
<section class="wrap blk ders-sec" id="kl02b-video">
<h2>Video laringoskopide görüş ile tüpün izlediği yol</h2>
<p class="intro">Zor hava yolunda dolaylı laringoskopi genellikle larinks görünümünü iyileştirir, ancak glottis net görünse bile tüpü trakeaya yöneltmek güç olabilir. [[K7 s. 593]]</p>
${kl02bSekil('video','Cihaza göre görüntü ve tüp yönlendirme','Şekil 19–20 – 19–23’teki cihazların profil şeması, oranlar yaklaşıktır. [[K7 s. 593–597]]')}
<div class="viz"><div class="viz-head"><h3>Dört dolaylı laringoskopta görüntü ve tüp yolu</h3></div><div data-viz="kl02b_video_res"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>DCI, GlideScope, McGrath ve Airway gibi cihazlar bleyd ucundaki video çipiyle, Airtraq ise lens ve ayna sistemiyle görüntüyü uygulayıcıya iletir. [[K7 s. 592]] Cihaz seçiminde bleydin açılanması, tüpü yönlendiren bir kanalın varlığı ve cihazın tek ya da çok kullanımlı oluşu önem taşır. [[K7 s. 592]]</p>
<div class="cols"><div class="card"><h3>Görüntüyü paylaşmak</h3>
<p>Yazarların görüşüne göre normal hava yolunu entübe eden deneyimli uygulayıcı için dolaylı görüşün ek yararı sınırlıdır. [[K7 s. 592–593]] Eğitimde ise eğitici öğrencinin gördüğünü izler, asistan aynı görüntüye göre manevrasını değiştirebilir. [[K7 s. 592–593]]</p>
<p>Kolay hava yollarında kullanım, direkt görüş sağlanamayan durumlar için cihaza aşinalık kazandırır. [[K7 s. 593]] Acil entübasyon gereken her hastaya deneyimli bir uygulayıcı ulaşamayabilir. [[K7 s. 593]]</p></div>
<div class="card"><h3>Tüpü yönlendirmek</h3>
<p>Video laringoskopide ETT stilesi önerilir, bazı cihazların kendilerine özgü stileleri vardır. [[K7 s. 593]] Tüp ve stileye bleydin eğrisine benzer biçim vermek tüpün glottisten geçişini sıklıkla kolaylaştırır. [[K7 s. 593]]</p>
<p>Dolaylı laringoskopi servikal omurgayı daha az hareket ettirebilir. [[K7 s. 593]] Olası servikal kırıkta hava yolu manipülasyonuna ilişkin bütün önlemler sürdürülür. [[K7 s. 593]] Her koşulda başarı sağlayan tek bir cihaz bulunmadığından birden fazla seçeneğe hâkim olmak gerekir. [[K7 s. 597]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="kl02b-fob">
<h2>Fleksibl fiberoptik bronkoskopta üç ayrı yol</h2>
<p class="intro">Servikal instabilite, temporomandibüler eklemde hareket kısıtlılığı veya doğumsal ya da edinilmiş üst hava yolu anomalileri direkt ve dolaylı laringoskopiyi sakıncalı veya olanaksız kılabilir. [[K7 s. 597]]</p>
${kl02bSekil('bronkoskop','Işık, görüntü ve çalışma kanalını izleyin','Kesit Şekil 19–24A’daki yapıları gösterir, tel sayısı şematiktir. [[K7 s. 597–598]] İnkoherent demette desenin karışması kitapta yazmaz, iki demetin işlevini ayırmak için şematik çizilmiştir. [[K7 s. 598]]')}
<div class="viz"><div class="viz-head"><h3>Fleksibl bronkoskopun kumandaları ve tüp kesiti</h3></div><div data-viz="kl02b_bronkoskop_res"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Fleksibl fiberoptik bronkoskop bu durumlarda veya uyanık entübasyon planlandığında larinksi dolaylı görmeyi sağlar. [[K7 s. 597]] Kaplı cam lifte ışık iç yansımayla ilerler ve karşı uçtan çıkar. [[K7 s. 597]] Bu ilkenin optik temeli için <a href="#/dersler/fizik/15a">Kırılma, optik lifler ve fiberoptik endoskoplar</a> dersine bakın.</p>
<p>Uygulayıcı giriş tüpünün distal yönünü açılandırma telleriyle değiştirir. [[K7 s. 598]] Entübasyonun uygulama basamakları <a href="#/dersler/klinik/02c">bir sonraki derste</a> ele alınır.</p>
</section>
<section class="wrap blk ders-sec" id="kl02b-p1"><h2>Part I · Çoklu doğru / yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div data-viz="mtf" data-q="kl02b-1"></div><div data-viz="mtf" data-q="kl02b-2"></div><div data-viz="mtf" data-q="kl02b-3"></div></section>
<section class="wrap blk ders-sec" id="kl02b-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Maskeyle ventilasyon ve entübasyon başarısız</h3><p>Bu durumda LMA’nın geçici rolünü nasıl açıklarsınız? [[K7 s. 584]] Hava yolu açıklığını sağladıktan sonra tüp geçişi için hangi seçenekleri düşünürsünüz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Önceliği ventilasyona verin ve LMA’nın glottis çevresinde oluşturduğu sızdırmazlıkla geçici bir hava yolu sağlayabileceğini açıklayın. [[K7 s. 580–581]] [[K7 s. 584]]</li>
<li>Aspirasyon riskini ve yüksek inspirasyon basıncı gereksinimini tartın. [[K7 s. 584]]</li>
<li>Uygun boyu seçin, kafı sınayıp söndürün, arka yüzünü kayganlaştırın ve yeterli anestezi altında sert damağı izleyerek ilerletin. [[K7 s. 582–583]]</li>
<li>Ventilasyon yetersizse epiglot katlanmasını, laringospazmı ve maskenin uyumunu değerlendirin. [[K7 s. 581–583]]</li>
<li>Entübasyon için maskenin içinden buji, fiberoptik bronkoskop veya küçük çaplı (6,0 mm) bir ETT geçirilebileceğini açıklayın. [[K7 s. 584]]</li></ol>
<p class="note"><b>Çizin / Anlatın.</b> LMA kafının çevresinde dil kökünü, piriform sinüsleri ve üst özofagus sfinkterini gösterin. [[K7 s. 581]] Özofagus açıklığı halkanın içinde kalırsa gazın nereye gidebileceğini anlatın. [[K7 s. 581]]</p>
<h3>Olası ek sorular</h3><ul><li>King tüpünü yerleştirip balonları şişirdiniz, ancak ventilasyon güç. Hangi konum hatasını düşünürsünüz? [[K7 s. 587]]</li><li>Glottisi GlideScope ile net görmenize rağmen tüp ilerlemiyor. Stile biçimi seçiminizi nasıl etkiler? [[K7 s. 595]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl02b-ozet"><h2>Özet</h2><ul class="ozet">
<li>LMA larinks girişini çevreler, gastrik içeriğe karşı koruması kaflı trakeal tüpten düşüktür. [[K7 s. 580–581]]</li>
<li>Combitube’un ucu özofagustaysa mavi, trakeadaysa saydam lümenden ventile edilir. [[K7 s. 586]]</li>
<li>ETT çapı akım ve doku travması arasında denge kurularak seçilir. [[K7 s. 588]]</li>
<li>Video laringoskopide glottisi görmek ve tüpün ucunu glottise ulaştırmak ayrı becerilerdir. [[K7 s. 593]]</li>
<li>Fleksibl bronkoskopta ışık ve görüntü farklı demetlerle taşınır, çalışma kanalı aspirasyon, oksijen ve lokal anestezik uygulamasına ayrılır. [[K7 s. 597–598]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="02b"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/02a">← Hava yolu anatomisi, değerlendirme, preoksijenasyon ve maske ventilasyonu</a><a href="#/dersler/klinik/02c">Sonraki: Direkt, nazotrakeal ve fleksibl fiberoptik entübasyon →</a></nav></section>`
};
