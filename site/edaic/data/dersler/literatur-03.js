VERI.sorular = VERI.sorular || {};
VERI.sorular['lt03-1'] = {
  no: 1, kagit: 'Paper B · Yoğun bakım', kok: 'Sepsisi tanıma ve zamanlama', kaynak: '[[L08 s. 15–25]]',
  onermeler: [
    {t:'Hastanede tek tarama aracı seçilecekse qSOFA, NEWS2’ye tercih edilir.', d:false, n:'Hastanede akut hastalığı olan erişkinde tek araçla tarama için NEWS2 tercih edilen araçlardandır. [[L08 s. 15]]'},
    {t:'Olası septik şokta kültür sonucunu beklemeden hemen antimikrobiyal tedavi verilir.', d:true, n:'İdeal hedef şokun tanınmasından itibaren ilk saattir. [[L08 s. 22]]'},
    {t:'Şoksuz olası sepsiste üç saatlik süre kan kültürü sonucunun çıkmasıyla başlar.', d:false, n:'Süre ilk sepsis kuşkusunda başlar ve enfeksiyon kaygısı sürüyorsa tedavi bu süre içinde verilir. [[L08 s. 22]]'},
    {t:'İdeal olarak kan kültürü ilk antimikrobiyal dozdan önce alınır.', d:true, n:'Kan kültürleri olabildiğince erken, tercihen tedavi başlamadan alınır. [[L08 s. 16]]'},
    {t:'Odak kontrolü gerektiren sepsiste girişim için ideal süre tanıdan itibaren 12 saattir.', d:false, n:'Kılavuz ideal olarak tanıdan itibaren 6 saat içinde odak kontrolü önerir. [[L08 s. 25]]'}
  ]
};
VERI.sorular['lt03-2'] = {
  no: 2, kagit: 'Paper B · Yoğun bakım', kok: 'Septik şokta dolaşım hedefleri', kaynak: '[[L08 s. 18–43]]',
  onermeler: [
    {t:'Sepsise bağlı hipoperfüzyonda ilk 3 saatte en az 30 mL/kg IV kristalloid koşullu bir öneridir.', d:true, n:'Kanıt kesinliği düşüktür ve başlangıç hacmi hastanın özellikleriyle birlikte değerlendirilir. [[L08 s. 18]]'},
    {t:'Septik şokta başlangıçta 65 yaş ve üzerindeki hastalara daha yüksek OAB aralıkları yerine 60–65 mmHg önerilir.', d:true, n:'Yaşa özgü bu öneri septik şok için koşulludur. [[L08 s. 21]]'},
    {t:'Başlangıç bolusundan sonra laktat normale gelene dek ek sıvı verilmelidir.', d:false, n:'Seri laktat ölçümleri yol gösterir, ek sıvı kararı hastanın yanıtına göre verilir. [[L08 s. 39]]'},
    {t:'Norepinefrin dozu artan hastada vazopressin eklenebilir.', d:true, n:'Artan norepinefrin gereksiniminde vazopressin eklenmesi orta kesinlikte kanıtla koşullu öneridir. [[L08 s. 41]]'},
    {t:'Vazopresörle hedef basınç sağlanan hastada inotrop gerekirse vazopresör mutlaka kesilir.', d:false, n:'Hedef basıncı korumak için vazopresör gerekiyorsa inotrop buna eklenir. [[L08 s. 43]]'}
  ]
};
VERI.sorular['lt03-3'] = {
  no: 3, kagit: 'Paper B · Yoğun bakım', kok: 'Organ desteğinden taburculuğa', kaynak: '[[L08 s. 49–62]]',
  onermeler: [
    {t:'Orta-ağır ARDS’de yüzüstü ventilasyon günde en çok 12 saat sürmelidir.', d:false, n:'Önerilen günlük süre 12 saatin üzerindedir. [[L08 s. 50]]'},
    {t:'Sepsis ve ARDS’de plato basıncı için önerilen üst sınır 30 cmH₂O’dur.', d:true, n:'Daha yüksek plato basınçlarına karşı bu sınır güçlü öneridir. [[L08 s. 50]]'},
    {t:'Sepsiste kan glukozu 180 mg/dL veya üzerindeyse insülin başlanması önerilir.', d:true, n:'Glukoz ≥180 mg/dL olduğunda insüline başlanması güçlü öneridir. [[L08 s. 56]]'},
    {t:'Septik şokta pH 7,2 ve AKIN evre 2 birlikteliğinde bikarbonat koşullu olarak önerilir.', d:true, n:'Ağır metabolik asidemi için sınır pH ≤7,2 olup böbrek hasarı AKIN evre 2 veya 3 olmalıdır. [[L08 s. 56]]'},
    {t:'İnvaziv ventilasyonu 48 saati aşan sağkalanlara taburculuktan sonra fiziksel rehabilitasyon sunulması önerilir.', d:true, n:'Bu grupta rehabilitasyon düşük kesinlikte kanıta dayanan koşullu öneridir. [[L08 s. 62]]'}
  ]
};

SAYFALAR['dersler/literatur/03'] = {
  grup: 'dersler', eyebrow: 'Güncel literatür · SSC (SCCM–ESICM) · 2026',
  baslik: 'Surviving Sepsis Campaign: sepsis ve septik şok',
  lede: 'Şoku tanıdığınız anda hangi tedavi bekleyemez? İlk sıvıdan sonra hangi bulgu kararınızı değiştirir?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste"><button type="button" data-scroll="lt03-tarama">Tanıma ve ilk resüsitasyon</button> <button type="button" data-scroll="lt03-enfeksiyon">Antimikrobiyal tedavi ve odak kontrolü</button> <button type="button" data-scroll="lt03-dolasim">Sıvı, perfüzyon ve vazoaktif destek</button> <button type="button" data-scroll="lt03-solunum">Oksijenasyon ve ventilasyon</button> <button type="button" data-scroll="lt03-destek">Ek tedaviler ve organ desteği</button> <button type="button" data-scroll="lt03-iyilesme">Bakım hedefleri, devir ve iyileşme</button> <button type="button" data-scroll="lt03-p1">Part I</button> <button type="button" data-scroll="lt03-p2">Part II</button> <button type="button" data-scroll="lt03-ozet">Özet</button></nav>
<aside class="wrap note"><h2>Kılavuz künyesi</h2>
<p>Prescott HC, Antonelli M, Alhazzani W ve arkadaşları, Surviving Sepsis Campaign adına erişkin sepsis ve septik şok bakımını hastaneye nakilden taburculuk sonrası erken döneme kadar ele alır (Critical Care Medicine, 2026, 54(4), 725–812). [[L08 s. 1]] Çalışmayı SCCM ve ESICM finanse etmiş, hasta ve aile danışma paneli kararlara katılmıştır. [[L08 s. 1]]</p>
<p>GRADE yaklaşımı kanıtın kesinliğini yüksek, orta, düşük veya çok düşük olarak sınıflandırır; önerinin güçlü ya da koşullu oluşu yarar ve zararların yanı sıra hasta tercihlerini, maliyeti ve uygulanabilirliği de yansıtır. [[L08 s. 2]][[L08 s. 10]] İyi uygulama bildiriminde ayrı bir kanıt derecesi verilmez; kanıtın öneri için yetersiz olması ise uygulamaya karşı öneriden farklıdır. [[L08 s. 11]]</p>
<p><b>2021’den sonra.</b> Yeni ifadeler arasında nakilde standart tarama, belirli koşullarda hastane öncesi antimikrobiyal uygulama ve 65 yaşından itibaren daha düşük başlangıç OAB aralığı vardır. [[L08 s. 14]][[L08 s. 21]][[L08 s. 24]] Panelin kendi pratiğini bildirdiği açıklamalar, belirsizlik olan alanlarda uygulama örneğidir; öneri gücü taşımaz. [[L08 s. 12]]</p></aside>
<section class="wrap blk ders-sec" id="lt03-tarama"><h2>Tanıma ve ilk resüsitasyon</h2><p class="intro">Pozitif tarama tanı koydurmaz; hastanın öyküsü, muayenesi ve test sonuçları birlikte değerlendirilir. [[L08 s. 12]]</p>
<ul>
<li>Yüksek riskli hastayı hastanede ve nakilde standart araçla tara. Pozitif taramada yatak başı ekibini çağır. Tek araç seçilecekse NEWS, NEWS2, MEWS veya SIRS tercih edilir. [[L08 s. 13–15]]</li>
<li>Tanıyı klinikle değerlendir, kültürleri ideal olarak antimikrobiyalden önce al ve laktatı ölç. [[L08 s. 15–17]]</li>
<li>Resüsitasyona hemen başla. Kararsız şokta sıvı ve vazopresör birlikte gerekebilir. Santral yolu bekleme. Başlangıç OAB hedefi genel olarak 65 mmHg, ≥65 yaşta 60–65 mmHg’dır. YBÜ gerekiyorsa 6 saat içinde yatış önerilir. [[L08 s. 17–21]]</li>
</ul>
<figure class="viz"><div class="viz-head"><h3>İlk 3 saatte kristalloid hacmi</h3></div><div data-viz="lt03_tarama"></div><figcaption class="viz-cap">Sepsise bağlı hipoperfüzyonda veya septik şokta ilk 3 saatteki en az 30 mL/kg kristalloidin ağırlığa göre karşılığı; hacim hastaya göre belirlenir ve sık yeniden değerlendirilir. [[L08 s. 18]]</figcaption></figure>
<h3>Kurum ve tarama</h3><ol class="lt03-oneriler" start="1">
<li id="lt03-o1"><b class="lt03-duzey">Güçlü öneri · tarama ve kalite iyileştirme için orta, standart işleyiş için çok düşük kanıt</b><p>Hastaneler ve sağlık sistemleri, akut hastalığı olan yüksek riskli kişileri tarayan, tedavide standart işleyişi tanımlayan ve sepsis bakımının kalitesini iyileştiren bir program yürütmelidir. [[L08 s. 13]] Programın nasıl uygulanacağı yerel koşullara ve kurumun olanaklarına bağlıdır. [[L08 s. 13]]</p></li>
<li id="lt03-o2"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Pozitif taramadan sonra tanı ve tedaviyi hızlandırmak için farklı disiplinlerden ekibi yatak başında buluşturan bir sepsis çağrı protokolü kullanılmalıdır. [[L08 s. 14]]</p></li>
<li id="lt03-o3"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Akut hastalığı olan erişkinlerin ambulansla veya hava yoluyla hastaneye naklinde standart bir sepsis tarama aracı kullanılmalıdır. [[L08 s. 14]]</p></li>
<li id="lt03-o4"><b class="lt03-duzey">Güçlü öneri · orta kanıt</b><p>Hastanede akut hastalığı olan erişkinde tek bir araçla sepsis taranacaksa qSOFA yerine NEWS, NEWS2, MEWS veya SIRS kullanılmalıdır. [[L08 s. 15]]</p></li>
</ol>
<h3>Tanıyı araştırırken</h3><ol class="lt03-oneriler" start="5">
<li id="lt03-o5"><b class="lt03-duzey">İyi uygulama bildirimi</b><p>Sepsis tanısı kliniktir. [[L08 s. 16]] Tek başına bir biyobelirteç ya da tanı testiyle sepsis tanısı konmamalı veya dışlanmamalıdır. [[L08 s. 16]]</p></li>
<li id="lt03-o6"><b class="lt03-duzey">Kanıt yetersiz · öneri yok</b><p>Konağın enfeksiyona yanıtını ölçen yeni hızlı tanı testlerinin kullanımı konusunda öneri oluşturmak için kanıt yetersizdir. [[L08 s. 16]]</p></li>
<li id="lt03-o7"><b class="lt03-duzey">Güçlü öneri · düşük kanıt</b><p>Olası, kuvvetle muhtemel veya kesin sepsis ya da septik şokta kan kültürleri mümkün olan en kısa sürede, ideal olarak antimikrobiyal tedaviden önce alınmalıdır. [[L08 s. 16]]</p></li>
<li id="lt03-o8"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Olası, kuvvetle muhtemel veya kesin sepsis ya da septik şokta kan laktatı ölçülmelidir. [[L08 s. 17]]</p></li>
</ol>
<h3>İlk saatlerde dolaşım</h3><ol class="lt03-oneriler" start="9">
<li id="lt03-o9"><b class="lt03-duzey">İyi uygulama bildirimi</b><p>Sepsis ve septik şok acildir. [[L08 s. 17]] Tedaviye ve resüsitasyona hemen başlanmalıdır. [[L08 s. 17]]</p></li>
<li id="lt03-o10"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Sepsise bağlı hipoperfüzyonda veya septik şokta ilk 3 saatte en az 30 mL/kg intravenöz (IV) kristalloid verilmesi önerilir. [[L08 s. 18]] Başlangıç hacmi hastaya göre belirlenir, az ya da fazla sıvının zararını önlemek için hasta sık aralıklarla yeniden değerlendirilir. [[L08 s. 18]] Hesapta gerçek ağırlık kullanılır, beden kitle indeksi &gt;30 kg/m² ise düzeltilmiş veya ideal ağırlık da kullanılabilir. [[L08 s. 18]]</p></li>
<li id="lt03-o11"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Sepsise bağlı hipotansiyonda önce IV kristalloid bolusu verilir, hipotansiyon sürerse vazopresör başlanır. [[L08 s. 19]] İleri hipotansiyon, benekli veya kül rengi deri, siyanoz ya da satürasyon düşüşü, taşikardi ve bilinç değişikliği kararsız şoku düşündürür. [[L08 s. 19]] Böyle bir hastada sıvı ve vazopresöre aynı anda başlamak gerekebilir. [[L08 s. 19]]</p></li>
<li id="lt03-o12"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Septik şokta ortalama arter basıncını (OAB) düzeltmek için santral venöz erişimi beklemek yerine periferik yoldan vazopresör başlanması önerilir. [[L08 s. 20]] Süre, doz, kanül çapı ve anatomik yer için yeterli veri yoktur, orta hat kateterleri değerlendirilmemiştir. [[L08 s. 20]]</p></li>
<li id="lt03-o13"><b class="lt03-duzey">Güçlü öneri · orta kanıt</b><p>Septik şokta başlangıç OAB hedefi olarak daha yüksek değerler yerine 65 mmHg seçilmelidir. [[L08 s. 21]] Vazopresör, hedef çevresindeki makul bir aralığa göre titre edilir; panel örnek olarak hedefin 5 mmHg çevresini verir. [[L08 s. 21]]</p></li>
<li id="lt03-o14"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Septik şoklu hasta 65 yaşında veya daha yaşlıysa başlangıçta daha yüksek basınç aralıkları yerine 60–65 mmHg OAB hedeflenmesi önerilir. [[L08 s. 21]]</p></li>
<li id="lt03-o15"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Yoğun bakım yatışı gerektiren sepsis veya septik şok hastası 6 saat içinde yoğun bakıma alınmalıdır. [[L08 s. 21]]</p></li>
</ol></section>
<section class="wrap blk ders-sec" id="lt03-enfeksiyon"><h2>Antimikrobiyal tedavi ve odak kontrolü</h2><p class="intro">Başlangıç zamanını şokun varlığı ve enfeksiyon olasılığı birlikte belirler. [[L08 s. 23]]</p>
<ul>
<li>Hastane öncesinde hipotansiyon, sepsis olasılığı ve nakil süresini birlikte değerlendir. Başlama kararına prokalsitonini rutin olarak ekleme. [[L08 s. 23–24]]</li>
<li>Acil anatomik odak kontrolünü ideal olarak 6 saat içinde sağla. Direnç ve anaerob riskine göre kapsam seç. Rutin ampirik antifungal önerilmez. Beta-laktam yüklemesinden sonra idameyi uzatılmış infüzyonla ver. [[L08 s. 25–29]]</li>
<li>Tedaviyi klinik gidiş ve kültürle yeniden değerlendir. Yeterli odak kontrolünde kısa süreyi seç. Kesme zamanı belirsizse prokalsitonini klinikle birlikte kullan. Düşük dirençli birimde mekanik ventilasyon alan hastada selektif sindirim sistemi dekontaminasyonu düşünülebilir. [[L08 s. 31–34]]</li>
</ul>
<figure class="viz"><div class="viz-head"><h3>Antimikrobiyal tedavinin zamanını ne belirler?</h3></div><div data-viz="lt03_enfeksiyon"></div><figcaption class="viz-cap">Başlangıç zamanını şokun varlığı ve enfeksiyon olasılığı birlikte belirler. [[L08 s. 23]]</figcaption></figure>
<h3>İlk dozun zamanı</h3><ol class="lt03-oneriler" start="16">
<li id="lt03-o16"><b class="lt03-duzey">Güçlü öneri · çok düşük kanıt</b><p>Olası, kuvvetle muhtemel veya kesin septik şokta antimikrobiyal tedavi hemen, ideal olarak şokun tanınmasından itibaren 1 saat içinde verilmelidir. [[L08 s. 22]]</p></li>
<li id="lt03-o17"><b class="lt03-duzey">Güçlü öneri · çok düşük kanıt</b><p>Şok bulunmasa da sepsis kuvvetle muhtemel veya kesin ise antimikrobiyal tedaviye hemen, ideal olarak tablonun tanınmasından itibaren 1 saat içinde başlanmalıdır. [[L08 s. 22]]</p></li>
<li id="lt03-o18"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Şoksuz hastada sepsis yalnızca olasıysa zamanla sınırlı hızlı bir araştırma yapılması, enfeksiyon kuşkusu sürüyorsa ilk sepsis kuşkusundan itibaren 3 saat içinde antimikrobiyal verilmesi önerilir. [[L08 s. 22]]</p></li>
<li id="lt03-o19"><b class="lt03-duzey">İyi uygulama bildirimi</b><p>Şoksuz ve olası sepsisi olan erişkinin akut hastalığını açıklayabilecek enfeksiyöz ve enfeksiyon dışı nedenlerin olasılığı hızla değerlendirilmelidir. [[L08 s. 22]]</p></li>
<li id="lt03-o20"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Şok yoksa ve enfeksiyon olasılığı düşükse hasta yakından izlenerek antimikrobiyal tedavi ertelenebilir. [[L08 s. 22]]</p></li>
<li id="lt03-o21"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Kesin veya kuvvetle muhtemel sepsisle birlikte hipotansiyon varsa ve hastanede tıbbi değerlendirmeye kadar beklenen süre 60 dakikayı aşıyorsa ambulansta veya hava naklinde antimikrobiyal verilmesi önerilir. [[L08 s. 24]] Bu uygulama ancak nakilde sepsis taraması için yapılandırılmış süreç kurulduktan sonra başlatılmalıdır. [[L08 s. 24]]</p></li>
<li id="lt03-o22"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Olası veya kuvvetle muhtemel sepsis ya da septik şokta antimikrobiyale başlayıp başlamamaya karar verirken klinik değerlendirmeye prokalsitonin eklemek yerine yalnız klinik değerlendirme önerilir. [[L08 s. 24]]</p></li>
</ol>
<h3>Odağı bulma ve ampirik kapsam</h3><ol class="lt03-oneriler" start="23">
<li id="lt03-o23"><b class="lt03-duzey">İyi uygulama bildirimi</b><p>Sepsis veya septik şokta acil odak kontrolü gerektiren anatomik bir sorun ya da enfeksiyon kaynağı hızla araştırılmalıdır. [[L08 s. 25]]</p></li>
<li id="lt03-o24"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Böyle bir odak saptandığında kontrolün geç döneme bırakılmadan, ideal olarak odak kontrolü gerektiren sepsis veya septik şok tanısından itibaren 6 saat içinde sağlanması önerilir. [[L08 s. 25]]</p></li>
<li id="lt03-o25"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Belirli bir çok ilaca dirençli etkenle enfeksiyon riski yüksekse ampirik tedavi o etkeni kapsamalıdır. [[L08 s. 25]] Risk değerlendirmesinde aynı etkenle kolonizasyon veya önceki enfeksiyon, uzun süre geniş spektrumlu antibiyotik kullanımı ve etkenin sık olduğu bir birimde uzun yatış dikkate alınır. [[L08 s. 25]]</p></li>
<li id="lt03-o26"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Belirli bir çok ilaca dirençli etkenle enfeksiyon riski düşükse ampirik tedaviye bu etken için kapsama eklenmemesi önerilir. [[L08 s. 25]]</p></li>
<li id="lt03-o27"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Sepsis veya septik şokta ampirik antifungal tedavi önerilmez. [[L08 s. 26]] İmmün baskılanma, uzun antibiyotik kullanımı, uzamış yatış veya karın içi odak gibi riskleri olan seçilmiş hastalarda karar bireyselleştirilir. [[L08 s. 26]]</p></li>
<li id="lt03-o28"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Anaerob enfeksiyon için risk etkeni yoksa anaerob kapsamı olmayan ampirik rejim tercih edilir. [[L08 s. 27]] Dirençli etken için gereken kapsamı alternatifler sağlayamıyorsa anaeroblara da etkili piperasilin–tazobaktam veya bir karbapenem uygun olabilir. [[L08 s. 27]]</p></li>
<li id="lt03-o29"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Anaerob enfeksiyon için özgül risk varsa ampirik rejim anaerobları kapsamalıdır. [[L08 s. 27]] Karın içi, derin jinekolojik veya obstetrik odak, nekrotizan yumuşak doku enfeksiyonu, baş-boyun enfeksiyonu, santral sinir sistemi apsesi ya da ampiyem bu gruptadır. [[L08 s. 27]]</p></li>
</ol>
<h3>Mikrobiyolojik araçlar ve uygulama</h3><ol class="lt03-oneriler" start="30">
<li id="lt03-o30"><b class="lt03-duzey">Kanıt yetersiz · öneri yok</b><p>Ampirik antimikrobiyal seçimini yönlendirmek için tüm yoğun bakım biriminde üst solunum yolu sürveyans örneklerinin kullanımı hakkında kanıt yetersizdir. [[L08 s. 28]]</p></li>
<li id="lt03-o31"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Etkene özgü hızlı tanı testleri seçilmiş hastalarda klinik bulgular, yerel etken ve direnç dağılımı, mevsim, teste erişim ve akılcı antibiyotik kullanımı konusunda danışmanlık olanağına göre kullanılabilir. [[L08 s. 28]]</p></li>
<li id="lt03-o32"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Ampirik antifungal başlama kararını Candida biyobelirteçlerine dayandırmak önerilmez. [[L08 s. 29]] İmmün baskılanma, uzun antibiyotik kullanımı, uzamış yatış veya karın içi odak nedeniyle Candida riski yüksek seçilmiş hastalar ayrı değerlendirilebilir. [[L08 s. 29]]</p></li>
<li id="lt03-o33"><b class="lt03-duzey">Güçlü öneri · orta kanıt</b><p>Beta-laktam antibiyotiklerde ilk yükleme dozundan sonra idame dozları bolus yerine uzatılmış infüzyonla verilmelidir. [[L08 s. 30]]</p></li>
<li id="lt03-o34"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Antimikrobiyal ilaç düzeyi izlemi seçilmiş hastalarda klinik özelliklere, yerel etken ve direnç dağılımına, ilaç sınıfına ve ölçüm olanağına göre kullanılabilir. [[L08 s. 30]]</p></li>
</ol>
<h3>Yeniden değerlendirme ve tedaviyi sonlandırma</h3><ol class="lt03-oneriler" start="35">
<li id="lt03-o35"><b class="lt03-duzey">İyi uygulama bildirimi</b><p>Sepsis veya septik şoktan kuşkulanıldığı halde enfeksiyon doğrulanmadıysa hasta sürekli yeniden değerlendirilmeli, alternatif tanılar aranmalı ve başka bir neden gösterilir ya da kuvvetle düşünülürse ampirik antimikrobiyaller kesilmelidir. [[L08 s. 31]]</p></li>
<li id="lt03-o36"><b class="lt03-duzey">Güçlü öneri · çok düşük kanıt</b><p>Mikrobiyolojik tanı ve duyarlılık profili kesinleştiğinde tedavi daraltılmalıdır. [[L08 s. 31]] Gereksiz ilaçlar kesilir veya uygun olduğunda daha dar spektrumlu bir ajana geçilir. [[L08 s. 31]]</p></li>
<li id="lt03-o37"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Son kültür sonuçlarında hiçbir etken saptanmaması halinde de tedaviyi olduğu gibi sürdürmek yerine antimikrobiyal kapsamı daraltmak önerilir. [[L08 s. 31]]</p></li>
<li id="lt03-o38"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Ampirik antifungali kesme kararını Candida biyobelirteçlerine dayandırmak önerilmez. [[L08 s. 32]] İmmün baskılanma, uzun antibiyotik kullanımı, uzamış yatış veya karın içi odak nedeniyle riski yüksek olup klinik düzelme gösteren seçilmiş hastalar ayrı değerlendirilebilir. [[L08 s. 32]]</p></li>
<li id="lt03-o39"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Başlangıç tanısı sepsis veya septik şok olan ve yeterli odak kontrolü sağlanan hastada uzun antimikrobiyal tedavi yerine daha kısa tedavi önerilir. [[L08 s. 32]]</p></li>
<li id="lt03-o40"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Yeterli odak kontrolünden sonra en uygun tedavi süresi belirsizse antimikrobiyalin ne zaman kesileceğine karar verirken yalnız klinik değerlendirme yerine klinik değerlendirme ile prokalsitoninin birlikte kullanılması önerilir. [[L08 s. 33]]</p></li>
<li id="lt03-o41"><b class="lt03-duzey">Koşullu öneri · orta kanıt</b><p>Antimikrobiyal direnç prevalansının düşük olduğu birimlerde, mekanik ventilasyondaki sepsis veya septik şok hastasına selektif sindirim sistemi dekontaminasyonu uygulanması önerilir. [[L08 s. 33]]</p></li>
</ol></section>
<section class="wrap blk ders-sec" id="lt03-dolasim"><h2>Sıvı, perfüzyon ve vazoaktif destek</h2><p class="intro">Sepsise hipotansiyon veya laktat yüksekliği eşlik ettiğinde izlem, sıvı ve gerekirse vazopresör tedavisi birlikte planlanır. [[L08 s. 34]]</p>
<ul>
<li>İlk sıvı kristalloiddir. Dengeli çözelti tercih edilir, travmatik beyin hasarında %0,9 NaCl önerilir. Nişasta ve jelatinden kaçın. Yüksek kristalloid hacminde veya sirozda albümin düşünülebilir. [[L08 s. 35–37]]</li>
<li>Ek sıvıyı dinamik yanıta göre değerlendir. Seri laktat ve kapiller dolumu izle. [[L08 s. 38–40]]</li>
<li>Kalp işlev bozukluğu ve süren hipoperfüzyonda inotrop gereksinimini değerlendir. [[L08 s. 42–44]]</li>
</ul>
<figure class="viz"><div class="viz-head"><h3>Septik şokta hangi vazopresör eklenir?</h3></div><div data-viz="lt03_dolasim"></div><figcaption class="viz-cap">Sepsise hipotansiyon veya laktat yüksekliği eşlik ettiğinde izlem, sıvı ve gerekirse vazopresör tedavisi birlikte planlanır. [[L08 s. 34]]</figcaption></figure>
<h3>Basınç izlemi ve sıvı türü</h3><ol class="lt03-oneriler" start="42">
<li id="lt03-o42"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Septik şokta kan basıncı invaziv veya noninvaziv izlenebilir. [[L08 s. 35]] Orta-yüksek doz, giderek artan doz veya birden çok vazopresör gerekiyorsa, sık arter kanı örneği alınıyorsa ya da tekrarlanan noninvaziv ölçümler tutarsızsa invaziv izlem tercih edilir. [[L08 s. 35]]</p></li>
<li id="lt03-o43"><b class="lt03-duzey">Güçlü öneri · orta kanıt</b><p>Sepsis veya septik şok resüsitasyonunda ilk seçilecek sıvı kristalloiddir. [[L08 s. 36]]</p></li>
<li id="lt03-o44"><b class="lt03-duzey">Koşullu öneri · orta kanıt</b><p>İlk resüsitasyonda %0,9 sodyum klorür yerine dengeli kristalloid önerilir. [[L08 s. 36]] Travmatik beyin hasarının eşlik ettiği sepsiste tercih %0,9 sodyum klorürdür. [[L08 s. 36]]</p></li>
<li id="lt03-o45"><b class="lt03-duzey">Koşullu öneri · orta kanıt</b><p>Resüsitasyonda kristalloide albümin eklemek yerine tek başına kristalloid önerilir. [[L08 s. 36]] Önceden çok miktarda kristalloid alanlarda veya sirozda albümin eklenmesi uygun olabilir, travmatik beyin hasarında ek albüminden kaçınılmalıdır. [[L08 s. 36]]</p></li>
<li id="lt03-o46"><b class="lt03-duzey">Güçlü öneri · yüksek kanıt</b><p>Sepsis veya septik şok resüsitasyonunda nişasta kullanılmamalıdır. [[L08 s. 36]]</p></li>
<li id="lt03-o47"><b class="lt03-duzey">Koşullu öneri · orta kanıt</b><p>Sepsis veya septik şok resüsitasyonunda jelatin kullanılması önerilmez. [[L08 s. 36]]</p></li>
</ol>
<h3>İlk bolustan sonra</h3><ol class="lt03-oneriler" start="48">
<li id="lt03-o48"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>İlk 30 mL/kg sıvıdan sonra hipoperfüzyon sürüyorsa hasta ve sağlık sisteminin özelliklerine göre liberal veya kısıtlayıcı sıvı stratejisi seçilebilir. [[L08 s. 37]] Güncel klinik durum, kalp yetersizliği gibi kronik hastalıklar ve vazopresör gerekirse monitörlü yatak bulunabilirliği bu kararı etkiler. [[L08 s. 37]]</p></li>
<li id="lt03-o49"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Sıvı tedavisi yalnız muayene veya statik ölçümler yerine dinamik ölçümlerle yönlendirilmelidir. [[L08 s. 38]] Pasif bacak kaldırma veya sıvı bolusuna yanıt, atım hacmi, atım hacmi değişkenliği, nabız basıncı ya da nabız basıncı değişkenliğiyle değerlendirilebilir. [[L08 s. 38]]</p></li>
<li id="lt03-o50"><b class="lt03-duzey">Kanıt yetersiz · öneri yok</b><p>Septik şokta olağan bakıma minimal invaziv veya noninvaziv kalp debisi izlemi eklemek için kanıt yetersizdir. [[L08 s. 39]] Burada minimal invaziv yöntem arter kateteri, noninvaziv yöntem biyoreaktans kullanır; olağan bakımda pulmoner arter kateteri yoktur ve yoğun bakım ultrasonu bu karşılaştırmada incelenmemiştir. [[L08 s. 39]]</p></li>
<li id="lt03-o51"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Laktatı yüksek sepsis hastasında veya septik şokta resüsitasyonun seri laktat ölçümleriyle yönlendirilmesi önerilir. [[L08 s. 39]] İlk bolustan sonra laktatın düşüşü izlenir ve ek sıvı hastaya göre belirlenir; laktat normale gelene kadar sıvı vermek hedef değildir. [[L08 s. 39]]</p></li>
<li id="lt03-o52"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Kapiller dolum süresinin diğer perfüzyon ölçümlerine ek olarak resüsitasyona yön vermek için kullanılması önerilir. [[L08 s. 40]]</p></li>
</ol>
<h3>Vazopresör seçimi</h3><ol class="lt03-oneriler" start="53">
<li id="lt03-o53"><b class="lt03-duzey">Güçlü öneri · dopamine karşı yüksek, epinefrin ve selepressine karşı düşük kanıt</b><p>Septik şokta ilk vazopresör olarak dopamin, epinefrin veya selepressin yerine norepinefrin kullanılmalıdır. [[L08 s. 41]]</p></li>
<li id="lt03-o54"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Septik şok tedavisinde terlipressin kullanılması önerilmez. [[L08 s. 41]]</p></li>
<li id="lt03-o55"><b class="lt03-duzey">Koşullu öneri · vazopressine karşı düşük, anjiyotensin II’ye karşı çok düşük kanıt</b><p>Septik şokta ilk vazopresör olarak vazopressin veya anjiyotensin II yerine norepinefrin tercih edilmesi önerilir. [[L08 s. 41]]</p></li>
<li id="lt03-o56"><b class="lt03-duzey">Koşullu öneri · orta kanıt</b><p>Septik şokta giderek daha yüksek dozda norepinefrin gerekiyorsa tedaviye vazopressin eklenmesi önerilir. [[L08 s. 41]]</p></li>
<li id="lt03-o57"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Norepinefrin ve vazopressine rağmen OAB yetersizse epinefrin eklenmesi önerilir. [[L08 s. 41]] Vazopressin bulunmayan yerlerde epinefrin doğrudan norepinefrine eklenebilir. [[L08 s. 41]]</p></li>
<li id="lt03-o58"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Kalp işlev bozukluğunun eşlik ettiği septik şokta ilk vazopresör norepinefrin veya epinefrin olabilir. [[L08 s. 41]] Taşiaritmi veya belirgin sinüs taşikardisinde norepinefrin, bradiaritmi veya belirgin sinüs bradikardisinde epinefrin tercih edilebilir. [[L08 s. 41]]</p></li>
</ol>
<h3>Dirençli şok ve kalp işlev bozukluğu</h3><ol class="lt03-oneriler" start="59">
<li id="lt03-o59"><b class="lt03-duzey">Kanıt yetersiz · öneri yok</b><p>Vazopresör gereksinimi artan dirençli septik şokta IV metilen mavisi için kanıt yetersizdir. [[L08 s. 43]] Basınç yükselebilse de kurtarma tedavisinin sağkalımı artırıp artırmadığı belirsizdir. [[L08 s. 43]]</p></li>
<li id="lt03-o60"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Septik şok ve kalp işlev bozukluğunda yeterli hacim ve arter basıncına rağmen hipoperfüzyon sürüyorsa inotrop verilmesi önerilir. [[L08 s. 43]] OAB hedefi için vazopresör gereken hastada inotrop bunun yerine geçmez, vazopresöre eklenir. [[L08 s. 43]]</p></li>
<li id="lt03-o61"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Yeterli sıvı resüsitasyonu ve arter basıncına rağmen hipoperfüzyonla birlikte kalp işlev bozukluğu sürüyorsa norepinefrine dobutamin eklenmesi veya tek başına epinefrin kullanılması önerilir. [[L08 s. 43]] Dobutamin ile milrinon arasında seçim için veri yetersizdir. [[L08 s. 43]]</p></li>
<li id="lt03-o62"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Yeterli hacme ve arter basıncına rağmen hipoperfüzyonu süren, kalp işlev bozukluğunun eşlik ettiği septik şokta levosimendan önerilmez. [[L08 s. 44]]</p></li>
<li id="lt03-o63"><b class="lt03-duzey">Kanıt yetersiz · öneri yok</b><p>Vazopresör gereksinimi süren septik şok hastasında oral midodrin kullanımı hakkında öneri oluşturmak için kanıt yetersizdir. [[L08 s. 44]]</p></li>
<li id="lt03-o64"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Septik şokun kendisini tedavi etmek amacıyla beta bloker verilmesi önerilmez. [[L08 s. 45]] Kanıt, bu amaçla kullanılan kısa etkili IV esmolol ve landiolole aittir. [[L08 s. 45]]</p></li>
</ol></section>
<section class="wrap blk ders-sec" id="lt03-solunum"><h2>Oksijenasyon ve ventilasyon</h2><p class="intro">Solunum desteği seçilirken hipokseminin derecesi, entübasyon durumu ve ARDS varlığı değerlendirilir. [[L08 s. 47–50]]</p>
<ul>
<li>Akut hipoksemide oksijenlenmeyi değerlendir. Uyanık yüzüstü pozisyonu toleransa göre dene, toleransı sağlamak için sedasyon verme. [[L08 s. 46–49]]</li>
<li>ARDS’de tidal hacim 6 mL/kg, plato basıncı üst sınırı 30 cmH₂O’dur. ARDS dışı hipoksemide tidal hacim 6–8 mL/kg ideal ağırlıktır. [[L08 s. 49–50]]</li>
<li>Orta-ağır ARDS’de daha yüksek PEEP ve günde 12 saatten uzun yüzüstü ventilasyon önerilir. Basamaklı PEEP titrasyonundan kaçın. Nöromüsküler blok gerekiyorsa aralıklı bolusu tercih et. Dirençli ağır ARDS’de deneyimli merkezde VV-ECMO düşünülebilir. [[L08 s. 50]]</li>
</ul>
<figure class="viz"><div class="viz-head"><h3>Yüksek akımlı nazal kanül hastaya nasıl bağlanır?</h3></div><div data-viz="lt03_solunum"></div><figcaption class="viz-cap">Solunum desteği seçilirken hipokseminin derecesi, entübasyon durumu ve ARDS varlığı değerlendirilir. [[L08 s. 47–50]]</figcaption></figure>
<h3>Oksijeni ölçme ve invaziv olmayan destek</h3><ol class="lt03-oneriler" start="65">
<li id="lt03-o65"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Sepsiste oksijenasyonun muayene ve klinik değerlendirmeyle birlikte nabız oksimetresiyle (SpO₂) veya arter kan gazıyla (SaO₂) ölçülmesi önerilir. [[L08 s. 46]] Arter kan gazı referans yöntemdir; pH, PaCO₂, laktat ve bikarbonat hakkında da bilgi verir. [[L08 s. 46]] SpO₂/FiO₂, PaO₂/FiO₂ yerine kullanılabilir ancak şokta, koyu cilt tonunda ya da satürasyon &lt;%90 veya &gt;%97 olduğunda doğruluğu azalır. [[L08 s. 46]]</p></li>
<li id="lt03-o66"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Sepsise bağlı akut hipoksemik solunum yetersizliğinde FiO₂, hasta özelliklerine ve kaynaklara göre daha yüksek veya daha düşük oksijenasyon hedeflerine titre edilebilir. [[L08 s. 47]] Çalışmaların çoğunda düşük SpO₂ hedefi yaklaşık %90–93, yüksek hedef ise ≥%96’dır. [[L08 s. 47]]</p></li>
<li id="lt03-o67"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Sepsise bağlı akut hipoksemik solunum yetersizliğinde PaO₂/FiO₂ &lt;200 veya SpO₂/FiO₂ &lt;235 ise konvansiyonel oksijen yerine yüksek akımlı nazal kanül (HFNC) önerilir. [[L08 s. 47]]</p></li>
<li id="lt03-o68"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Sepsise bağlı akut hipoksemik solunum yetersizliğinde başlangıç tedavisi olarak noninvaziv pozitif basınçlı ventilasyon yerine HFNC önerilir. [[L08 s. 48]]</p></li>
<li id="lt03-o69"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Aynı hasta grubunda yüksek akımı noninvaziv pozitif basınçlı ventilasyonla dönüşümlü uygulamak yerine tek başına HFNC önerilir. [[L08 s. 48]]</p></li>
<li id="lt03-o70"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Entübe edilmemiş, sepsise bağlı akut hipoksemik solunum yetersizliği olan hastada uyanık yüzüstü pozisyon denenebilir. [[L08 s. 49]] Süre ve sıklık hastanın toleransına göre belirlenir; pozisyonu tolere ettirmek için sedasyon verilmemelidir. [[L08 s. 49]]</p></li>
</ol>
<h3>Mekanik ventilasyon</h3><ol class="lt03-oneriler" start="71">
<li id="lt03-o71"><b class="lt03-duzey">Güçlü öneri · yüksek kanıt</b><p>Sepsis ve akut solunum sıkıntısı sendromunda (ARDS) yüksek tidal hacim (&gt;10 mL/kg) yerine düşük tidal hacimli ventilasyon (6 mL/kg) uygulanmalıdır. [[L08 s. 49]]</p></li>
<li id="lt03-o72"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>ARDS bulunmayan sepsise bağlı hipoksemik solunum yetersizliğinde ideal vücut ağırlığına göre 4 ila &lt;6 mL/kg yerine 6–8 mL/kg tidal hacim önerilir. [[L08 s. 49]] ARDS tanısı atlanabildiği veya gecikebildiği için hasta gelişen ARDS açısından düzenli değerlendirilmelidir. [[L08 s. 49]]</p></li>
<li id="lt03-o73"><b class="lt03-duzey">Güçlü öneri · yüksek kanıt</b><p>Sepsis ve ARDS’de daha yüksek plato basınçları yerine plato basıncının üst sınırı 30 cmH₂O olarak belirlenmelidir. [[L08 s. 50]]</p></li>
<li id="lt03-o74"><b class="lt03-duzey">Koşullu öneri · orta kanıt</b><p>Orta-ağır ARDS’nin eşlik ettiği sepsiste daha düşük yerine daha yüksek ekspirasyon sonu pozitif basınç (PEEP) önerilir. [[L08 s. 50]]</p></li>
<li id="lt03-o75"><b class="lt03-duzey">Güçlü öneri · orta kanıt</b><p>Orta-ağır ARDS’nin eşlik ettiği sepsiste PEEP’in basamak basamak artırıldığı titrasyon stratejisi uygulanmamalıdır. [[L08 s. 50]]</p></li>
<li id="lt03-o76"><b class="lt03-duzey">Koşullu öneri · orta kanıt</b><p>Orta-ağır ARDS’nin eşlik ettiği sepsiste günde 12 saatten uzun süre yüzüstü ventilasyon önerilir. [[L08 s. 50]]</p></li>
<li id="lt03-o77"><b class="lt03-duzey">Koşullu öneri · orta kanıt</b><p>Orta-ağır ARDS’nin eşlik ettiği sepsiste nöromüsküler blokerin sürekli infüzyonu yerine aralıklı boluslarla verilmesi önerilir. [[L08 s. 50]]</p></li>
<li id="lt03-o78"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Sepsise bağlı ağır ARDS’de konvansiyonel mekanik ventilasyon başarısız olduğunda, gerekli altyapıya sahip deneyimli merkezlerde venovenöz ekstrakorporeal membran oksijenasyonu (VV-ECMO) önerilir. [[L08 s. 50]]</p></li>
</ol></section>
<section class="wrap blk ders-sec" id="lt03-destek"><h2>Ek tedaviler ve organ desteği</h2><p class="intro">Resüsitasyon sırasında hacim desteğine ihtiyaç duyan hasta ile akut evreyi tamamlayan hastanın sıvı hedefleri farklıdır. [[L08 s. 55]]</p>
<ul>
<li>Septik şokta IV kortikosteroid, gastrointestinal kanama riskinde proton pompası inhibitörü düşünülebilir. C vitamini, IV immünoglobulin ve kan saflaştırma önerilmez. [[L08 s. 51–55]]</li>
<li>Akut resüsitasyon sonrasında sıvı uzaklaştırma gereksinimini değerlendir. Kısıtlayıcı transfüzyon, ilk 72 saatte enteral beslenme ve glukoz ≥180 mg/dL olduğunda insülin önerilir. [[L08 s. 55–56]]</li>
<li>Septik şokta pH ≤7,2 ile AKIN evre 2–3 birlikteyse bikarbonat önerilir. Kontrendikasyon yoksa tromboz profilaksisinde düşük molekül ağırlıklı heparin tercih edilir. [[L08 s. 56–57]]</li>
</ul>
<figure class="viz"><div class="viz-head"><h3>Akut böbrek hasarında renal replasman kararı</h3></div><div data-viz="lt03_destek"></div><figcaption class="viz-cap">Akut böbrek hasarında kesin endikasyon yoksa renal replasman önerilmez; gerekiyorsa sürekli veya aralıklı yöntem seçilebilir. [[L08 s. 56]]</figcaption></figure>
<h3>Kortikosteroidler ve yardımcı tedaviler</h3><ol class="lt03-oneriler" start="79">
<li id="lt03-o79"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Septik şokta intravenöz kortikosteroid kullanılması önerilir. [[L08 s. 51]]</p></li>
<li id="lt03-o80"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Ateşli sepsis veya septik şok hastasında klinik sonuçları iyileştirmek amacıyla ateş düşürücü ilaç veya yüzeyden soğutma önerilmez. [[L08 s. 51]] Ağrının ve diğer belirtilerin giderilmesi, nöroyoğun bakım veya kardiyak arrest sonrası sıcaklık kontrolü gibi ayrı endikasyonlar bu önerinin dışındadır. [[L08 s. 51]]</p></li>
<li id="lt03-o81"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Sepsis veya septik şok tedavisi için intravenöz C vitamini önerilmez. [[L08 s. 52]]</p></li>
<li id="lt03-o82"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Sepsis veya septik şok tedavisinde intravenöz immünoglobulin kullanılması önerilmez. [[L08 s. 52]]</p></li>
<li id="lt03-o83"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Sepsis veya septik şokta hemoperfüzyon, yüksek doz hemofiltrasyon ve plazma değişimi dahil kan saflaştırma teknikleri önerilmez. [[L08 s. 52]]</p></li>
<li id="lt03-o84"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Sepsis veya septik şokta polimiksin B hemoperfüzyonu uygulanması önerilmez. [[L08 s. 52]]</p></li>
<li id="lt03-o85"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Sepsisi tedavi etmek amacıyla D vitamini verilmesi önerilmez. [[L08 s. 53]] Başka bir endikasyonla düşük doz destek alanlar ve standart beslenmenin parçası olarak D vitamini verilenler bu önerinin dışındadır. [[L08 s. 53]]</p></li>
<li id="lt03-o86"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Sepsis veya septik şokta XueBiJing enjeksiyonunun ruhsatlı olduğu yetki alanlarının dışında kullanılması önerilmez. [[L08 s. 54]]</p></li>
<li id="lt03-o87"><b class="lt03-duzey">Koşullu öneri · orta kanıt</b><p>Gastrointestinal kanama risk etkenleri bulunan sepsis veya septik şok hastasında profilaksi verilmemesi yerine proton pompası inhibitörüyle stres ülseri profilaksisi önerilir. [[L08 s. 54]]</p></li>
<li id="lt03-o88"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Sepsis veya septik şokta probiyotik kullanılması önerilmez. [[L08 s. 55]]</p></li>
</ol>
<h3>Sıvı uzaklaştırma, beslenme ve metabolizma</h3><ol class="lt03-oneriler" start="89">
<li id="lt03-o89"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Septik şokun akut resüsitasyon evresinden sonra aktif sıvı uzaklaştırılması önerilir. [[L08 s. 55]] Artan ya da süregelen yüksek doz vazopresör gereksinimi veya devam eden hacim genişletme ihtiyacı akut evreyi gösterir. [[L08 s. 55]] Kararda kalp ve akciğer işlevleri, vazopresör dozu, klinik seyir, periferik ödem, ağırlık ve sıvı dengesi birlikte değerlendirilir. [[L08 s. 55]] Önce diüretik, yetersizse ultrafiltrasyon veya ekstrakorporeal sıvı uzaklaştırma kullanılabilir. [[L08 s. 55]]</p></li>
<li id="lt03-o90"><b class="lt03-duzey">Güçlü öneri · orta kanıt</b><p>Sepsis veya septik şok hastasında liberal yaklaşım yerine kısıtlayıcı kan transfüzyonu stratejisi uygulanmalıdır. [[L08 s. 56]]</p></li>
<li id="lt03-o91"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Sepsis veya septik şokta enteral beslenmeye erken, ilk 72 saat içinde başlanması önerilir. [[L08 s. 56]]</p></li>
<li id="lt03-o92"><b class="lt03-duzey">Güçlü öneri · orta kanıt</b><p>Sepsis veya septik şokta kan glukozu ≥180 mg/dL (10 mmol/L) olduğunda insülin tedavisine başlanmalıdır. [[L08 s. 56]]</p></li>
</ol>
<h3>Böbrek desteği ve tromboz profilaksisi</h3><ol class="lt03-oneriler" start="93">
<li id="lt03-o93"><b class="lt03-duzey">Koşullu öneri · orta kanıt</b><p>Sepsis veya septik şoka akut böbrek hasarı eşlik ediyorsa ve kesin bir renal replasman endikasyonu yoksa renal replasman tedavisi önerilmez. [[L08 s. 56]]</p></li>
<li id="lt03-o94"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Akut böbrek hasarı nedeniyle renal replasman gerektiren sepsis veya septik şok hastasında sürekli veya aralıklı renal replasman yöntemlerinden biri kullanılabilir. [[L08 s. 56]]</p></li>
<li id="lt03-o95"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Septik şok ve hipoperfüzyona bağlı laktik asidemide hemodinamiyi iyileştirmek veya vazopresör gereksinimini azaltmak amacıyla sodyum bikarbonat verilmesi önerilmez. [[L08 s. 56]]</p></li>
<li id="lt03-o96"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Septik şokta ağır metabolik asidemi (pH ≤7,2) ile akut böbrek hasarı (AKIN evre 2 veya 3) birlikteyse sodyum bikarbonat verilmesi önerilir. [[L08 s. 56]]</p></li>
<li id="lt03-o97"><b class="lt03-duzey">Güçlü öneri · orta kanıt</b><p>Sepsis veya septik şokta kontrendikasyon olmadıkça venöz tromboemboliyi önlemek için farmakolojik profilaksi uygulanmalıdır. [[L08 s. 57]]</p></li>
<li id="lt03-o98"><b class="lt03-duzey">Güçlü öneri · orta kanıt</b><p>Venöz tromboemboli profilaksisinde fraksiyone olmayan heparin yerine düşük molekül ağırlıklı heparin kullanılmalıdır. [[L08 s. 57]]</p></li>
<li id="lt03-o99"><b class="lt03-duzey">Koşullu öneri · orta kanıt</b><p>Sepsis veya septik şokta farmakolojik ve mekanik venöz tromboemboli profilaksisini birleştirmek yerine tek başına farmakolojik profilaksi önerilir. [[L08 s. 57]]</p></li>
</ol></section>
<section class="wrap blk ders-sec" id="lt03-iyilesme"><h2>Bakım hedefleri, devir ve iyileşme</h2><p class="intro">Bakım hedeflerinin görüşülmesi hastanede başlar, fiziksel ve ruhsal sorunların izlemi taburculuktan sonra sürer. [[L08 s. 57]][[L08 s. 61–62]]</p>
<ul>
<li>Bakım hedeflerini ve prognozu hasta ve ailesiyle erken, ilk 72 saatte görüş. Gereksinime göre palyatif bakım ilkelerini uygula. [[L08 s. 57–59]]</li>
<li>YBÜ çıkışında yapılandırılmış devir, ilaç uzlaştırması ve sosyal gereksinim taraması yap. Hasta ve ailesiyle taburculuğu planla, sözlü ve yazılı özet ver. [[L08 s. 59–61]]</li>
<li>Taburculuktan sonra fiziksel, bilişsel ve duygusal sorunları değerlendir. Gereksinime göre rehabilitasyon ve ruh sağlığı desteğine yönlendir. [[L08 s. 61–63]]</li>
</ul>
<figure class="viz"><div class="viz-head"><h3>Taburculuk sonrası fiziksel rehabilitasyon</h3></div><div data-viz="lt03_iyilesme"></div><figcaption class="viz-cap">Bakım hedeflerinin görüşülmesi hastanede başlar, fiziksel ve ruhsal sorunların izlemi taburculuktan sonra sürer. [[L08 s. 57]][[L08 s. 61–62]]</figcaption></figure>
<h3>Hasta ve aileyle karar</h3><ol class="lt03-oneriler" start="100">
<li id="lt03-o100"><b class="lt03-duzey">İyi uygulama bildirimi</b><p>Sepsis veya septik şokta klinisyenler bakım hedeflerini ve prognozu hasta ve/veya ailesiyle görüşmelidir. [[L08 s. 57]]</p></li>
<li id="lt03-o101"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Bakım hedeflerinin 72 saat veya daha sonrasına bırakılması yerine erken dönemde, ilk 72 saat içinde görüşülmesi önerilir. [[L08 s. 57]]</p></li>
<li id="lt03-o102"><b class="lt03-duzey">Kanıt yetersiz · öneri yok</b><p>Bakım hedeflerinin görüşüleceği hastaları belirlemek için özgül bir standart ölçütün kullanılması hakkında kanıt yetersizdir. [[L08 s. 57]]</p></li>
<li id="lt03-o103"><b class="lt03-duzey">İyi uygulama bildirimi</b><p>Sağlık sistemleri, sepsis veya septik şok sonrası hastaneden ayrılan hastalara gelecekteki tıbbi bakım tercihlerini önceden belgeleme fırsatı sağlamalıdır. [[L08 s. 57]]</p></li>
<li id="lt03-o104"><b class="lt03-duzey">Kanıt yetersiz · öneri yok</b><p>Hastaneden taburculuk öncesinde bu ileriye dönük bakım talimatlarının sistematik olarak oluşturulmasını önermek için kanıt yetersizdir. [[L08 s. 57]]</p></li>
<li id="lt03-o105"><b class="lt03-duzey">Kanıt yetersiz · öneri yok</b><p>Sepsis veya septik şokta süre sınırı önceden belirlenmiş resmî yoğun bakım denemeleri için kanıt yetersizdir. [[L08 s. 58]] Bu ortak planda yaşam destek tedavisi belirlenen süre boyunca uygulanır, alınan yanıta göre iyileştirici tedaviyi sürdürme, artırma veya başka bakım hedeflerine yönelme kararı verilir. [[L08 s. 58]]</p></li>
<li id="lt03-o106"><b class="lt03-duzey">İyi uygulama bildirimi</b><p>Hasta ve ailesinin belirtilerini ve sıkıntısını gidermek için uygun olduğunda palyatif bakım ilkeleri tedavi planına katılmalıdır. [[L08 s. 59]] Klinisyenin değerlendirmesine göre palyatif bakım konsültasyonu bu planın parçası olabilir. [[L08 s. 59]]</p></li>
<li id="lt03-o107"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Sepsis veya septik şoklu her hasta için rutin resmî palyatif bakım konsültasyonu yerine konsültasyon gereksiniminin klinik değerlendirmeyle belirlenmesi önerilir. [[L08 s. 59]]</p></li>
</ol>
<h3>Yoğun bakımdan servise</h3><ol class="lt03-oneriler" start="108">
<li id="lt03-o108"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Yoğun bakımdan servise geçen hastada olağan bakım yerine yoğun bakımdan geçişi destekleyen bir program kullanılması önerilir. [[L08 s. 59]]</p></li>
<li id="lt03-o109"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Bakım sorumluluğu el değiştirirken kritik bilgilerin aktarılması için belirli bir devir süreci kullanılması önerilir. [[L08 s. 59]]</p></li>
<li id="lt03-o110"><b class="lt03-duzey">İyi uygulama bildirimi</b><p>Hastane ve sağlık sistemleri barınma, beslenme, mali ve manevi destek dahil sosyal ve ekonomik ihtiyaçları taramalı, hizmet varsa hastayı uygun kaynağa yönlendirmelidir. [[L08 s. 59]]</p></li>
<li id="lt03-o111"><b class="lt03-duzey">İyi uygulama bildirimi</b><p>Yoğun bakımdan çıkış ve hastaneden taburculuk dahil bakım geçişlerinde kapsamlı ilaç uzlaştırması yapılmalıdır. [[L08 s. 59]]</p></li>
<li id="lt03-o112"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Bakım geçişlerinde bu kapsamlı ilaç uzlaştırmasının eczacının görev aldığı bir yaklaşımla yapılması önerilir. [[L08 s. 59]]</p></li>
</ol>
<h3>Taburculuk planı ve eğitim</h3><ol class="lt03-oneriler" start="113">
<li id="lt03-o113"><b class="lt03-duzey">İyi uygulama bildirimi</b><p>Ekip, yoğun bakım sonrası geçişi ve hastaneden çıkışı planlarken hasta ile ailesine ortak karara katılma olanağı vermeli, planın kabul edilebilir ve uygulanabilir olmasını sağlamalıdır. [[L08 s. 60]]</p></li>
<li id="lt03-o114"><b class="lt03-duzey">İyi uygulama bildirimi</b><p>Sepsis veya septik şoku atlatan hastaya ve ailesine yatış süreci, sepsis ve ilişkili tanılar, uygulanan tedaviler ve sık görülen sepsis sonrası işlev kayıpları yazılı ve sözlü taburculuk özetinde anlatılmalıdır. [[L08 s. 60]]</p></li>
<li id="lt03-o115"><b class="lt03-duzey">İyi uygulama bildirimi</b><p>Yeni işlev kaybı gelişen hastanın taburculuk planı, yeni ve uzun dönem sekellerin yönetimini üstlenebilecek klinisyenlerle izlemi içermelidir. [[L08 s. 60]]</p></li>
<li id="lt03-o116"><b class="lt03-duzey">İyi uygulama bildirimi</b><p>Sağlık sistemleri hastaya, ailesine ve birinci basamak ekibine hastaneden sonraki geçişi yönetmeye yetecek bilgiyi ulaştıracak düzenlemeler yapmalıdır. [[L08 s. 60]]</p></li>
<li id="lt03-o117"><b class="lt03-duzey">Kanıt yetersiz · öneri yok</b><p>Sepsis veya septik şok yatışından sağ çıkan erişkinlerde belirli bir yapılandırılmış, çok bileşenli taburculuk planlama sürecinin seçilmesi için kanıt yetersizdir. [[L08 s. 60]]</p></li>
<li id="lt03-o118"><b class="lt03-duzey">İyi uygulama bildirimi</b><p>Taburculuk eğitiminde hastaya ve ailesine hastane yatışı, sepsis ve ilişkili tanılar, tedaviler ve sepsis sonrası sık işlev kayıpları hakkında hem sözlü hem yazılı özet verilmelidir. [[L08 s. 60]]</p></li>
<li id="lt03-o119"><b class="lt03-duzey">Koşullu öneri · çok düşük kanıt</b><p>Hasta ve ailesine taburculuktan önce ve sonraki izlemde tanı, tedavi ve yoğun bakım/sepsis sonrası sendrom hakkında yazılı ve sözlü eğitim verilmesi önerilir. [[L08 s. 60]]</p></li>
<li id="lt03-o120"><b class="lt03-duzey">İyi uygulama bildirimi</b><p>Sağlık sistemleri, klinisyenlerin taburculuk sonrası iyileşme sürecinde sepsisi atlatan hastayı ve ailesini destekleyecek bilgi ve yetkinliğe sahip olmasını sağlamalıdır. [[L08 s. 60]]</p></li>
<li id="lt03-o121"><b class="lt03-duzey">Kanıt yetersiz · öneri yok</b><p>Birinci basamak klinisyenlerine sepsise özel eğitim materyali verilmesinin olağan bakıma tercih edilmesini önermek için kanıt yetersizdir. [[L08 s. 61]]</p></li>
</ol>
<h3>Hastaneden sonraki izlem</h3><ol class="lt03-oneriler" start="122">
<li id="lt03-o122"><b class="lt03-duzey">İyi uygulama bildirimi</b><p>Sağlık sistemleri hastaneden sonraki iyileşme döneminde sepsisi atlatan hastalar ve aileleri için destek sağlayacak düzenlemeleri uygulamalıdır. [[L08 s. 61]]</p></li>
<li id="lt03-o123"><b class="lt03-duzey">Kanıt yetersiz · öneri yok</b><p>Erken taburculuk sonrası izlemin rutin zamanlamadaki izleme tercih edilmesi konusunda öneri oluşturmak için kanıt yetersizdir. [[L08 s. 61]]</p></li>
<li id="lt03-o124"><b class="lt03-duzey">İyi uygulama bildirimi</b><p>Sağlık sistemleri, sepsis veya septik şok yatışından sonra fiziksel, bilişsel ve duygusal sorunların değerlendirilmesini ve izlenmesini kolaylaştırmalıdır. [[L08 s. 61]]</p></li>
<li id="lt03-o125"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Sepsis veya septik şok yatışından sağ çıkan erişkinlere kritik hastalık sonrası izlem hizmetleri sunulması önerilir. [[L08 s. 61]] Hizmetin biçimi, yoğunluğu ve süresi hastanın ihtiyacına ve yerel kaynaklara göre değişebilir. [[L08 s. 61]]</p></li>
<li id="lt03-o126"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>İnvaziv mekanik ventilasyonu 48 saatten uzun süren sepsis veya septik şok sağkalanlarına taburculuktan sonra fiziksel rehabilitasyon sunulması önerilir. [[L08 s. 62]] Rehabilitasyonun biçimi, yoğunluğu ve süresi yerel olanaklara ve hastanın ihtiyacına göre belirlenir. [[L08 s. 62]]</p></li>
<li id="lt03-o127"><b class="lt03-duzey">Koşullu öneri · düşük kanıt</b><p>Sepsis veya septik şok sonrası taburculukta ruh sağlığını destekleyen hizmetler sunulması önerilir. [[L08 s. 62]] Hizmetin biçimi, yoğunluğu ve süresi yerel olanaklara ve hastanın ihtiyaçlarına göre değişebilir. [[L08 s. 62]]</p></li>
<li id="lt03-o128"><b class="lt03-duzey">İyi uygulama bildirimi</b><p>Sepsis veya septik şok yatışı sonrası ruhsal bozukluk düşündüren klinik belirtiler gösteren erişkinler değerlendirme ve tedavi için uygun sağlık uzmanlarına yönlendirilmelidir. [[L08 s. 62]]</p></li>
<li id="lt03-o129"><b class="lt03-duzey">Kanıt yetersiz · öneri yok</b><p>Sepsis veya septik şok sonrası bilişsel işlevi hedefleyen tedavilerin olağan bakıma tercih edilmesi konusunda kanıt yetersizdir. [[L08 s. 63]] Bu tedaviler zaten uygulanıyorsa kabul edilebilir ve uygulanabilir oldukları için sürdürülmeleri makul olabilir. [[L08 s. 63]]</p></li>
</ol></section>
<aside class="wrap note"><h2>Kitaptan farkı</h2><p><a href="#/dersler/yogun/04c">Yoğun bakım 04c · Sepsis ve septik şok</a></p>
<ul><li>Kitaptaki qSOFA ile kötü sonuç riskini değerlendirme sorusundan farklı olarak SSC, hastanede tarama için tek araç seçimini ele alır ve NEWS, NEWS2, MEWS veya SIRS’ı qSOFA’ya tercih eder. [[L08 s. 15]]</li>
<li>Kitaptaki zamanında ampirik tedavi ilkesine SSC iki ayrı saat ekler: şokta veya kuvvetle muhtemel/kesin sepsiste ideal olarak 1 saat, şoksuz olası sepsiste kuşku sürerse ilk kuşkudan itibaren 3 saat. [[L08 s. 22]]</li>
<li>Kitapta norepinefrin sonrasında epinefrin, ardından vazopressin örneği verilirken SSC, norepinefrin dozu artarken vazopressin eklenmesini ve bu ikisine rağmen basınç yetersizse epinefrin eklenmesini önerir. [[L08 s. 41]]</li>
<li>Kitap selektif bağırsak dekontaminasyonunun klinik sonucu değiştirmediğini söylerken SSC, antimikrobiyal direncin düşük olduğu birimlerde mekanik ventilasyondaki hastaya selektif sindirim sistemi dekontaminasyonunu önerir (koşullu, orta kanıt). [[L08 s. 33]]</li></ul></aside>
<section class="wrap blk ders-sec" id="lt03-p1"><h2>Part I · Çoklu doğru/yanlış</h2><p>Her önermeyi bağımsız değerlendirin.</p>
<div data-viz="mtf" data-q="lt03-1"></div><div data-viz="mtf" data-q="lt03-2"></div><div data-viz="mtf" data-q="lt03-3"></div></section>
<section class="wrap blk ders-sec" id="lt03-p2"><h2>Part II · Sözlü sınav</h2>
<div class="card soe-soru"><h3>Vaka açılışı</h3><p>Karın içi odak düşünülen, 65 yaş üzeri bir erişkinde hipotansiyon, benekli deri ve bilinç değişikliği var. İlk saatten başlayarak hangi kararları paralel yürütürsünüz? [[L08 s. 19]][[L08 s. 21–22]][[L08 s. 25]]</p></div>
<ol class="iskelet"><li>Olası septik şoku acil kabul ederim; kan kültürlerini mümkünse antimikrobiyalden önce alır, laktatı ölçerim. [[L08 s. 16–17]]</li>
<li>Şokta antimikrobiyali hemen, ideal olarak tanımadan itibaren 1 saat içinde veririm; karın içi odak için anaerob kapsamı sağlarım. [[L08 s. 22]][[L08 s. 27]]</li>
<li>İlk 3 saatte en az 30 mL/kg IV kristalloid önerisini hastanın durumuna göre uygularım; kararsız şokta norepinefrine sıvıyla eşzamanlı, gerekirse periferik yoldan başlarım. [[L08 s. 18–20]][[L08 s. 41]]</li>
<li>Bu yaş grubunda başlangıç OAB aralığını 60–65 mmHg seçer, perfüzyonu seri laktat ve kapiller dolumla izler, ek sıvı için dinamik yanıtı değerlendiririm. [[L08 s. 21]][[L08 s. 38–40]]</li>
<li>Anatomik odağı hızla araştırır, girişim gerekiyorsa ideal olarak tanıdan itibaren 6 saat içinde kontrol edilmesini planlarım. [[L08 s. 25]]</li>
<li>Norepinefrin gereksinimi artarsa vazopressin, ikisine rağmen basınç yetersizse epinefrin eklerim; kültür ve duyarlılık belli olduğunda antimikrobiyali daraltırım. [[L08 s. 41]][[L08 s. 31]]</li></ol>
<div class="note"><b>Çizin/Anlatın</b><p>Şok varlığına ve sepsis olasılığına göre antimikrobiyal zamanlamasını dallandırın; yanına izlem, sıvı ve vazopresör için üç paralel sütun çizin. [[L08 s. 23]][[L08 s. 34]]</p></div>
<h3>Olası ek sorular</h3><ul><li>Hangi durumda santral kateteri beklemeden vazopresör başlarsınız?</li><li>Basınç hedefteyken hipoperfüzyon ve kalp işlev bozukluğu sürüyorsa ne eklersiniz?</li><li>Prokalsitonin ilk doz ve tedaviyi kesme kararlarında nasıl farklı kullanılır?</li></ul></section>
<section class="wrap blk ders-sec" id="lt03-ozet"><h2>Akılda kalacak öneriler</h2>
<ul class="ozet"><li>Şokta antimikrobiyal için hedef hemen, ideal olarak ilk saattir. [[L08 s. 22]]</li><li>İlk 3 saatteki 30 mL/kg alt sınırı koşullu bir öneridir; sonraki sıvıya dinamik yanıt yön verir. [[L08 s. 18]][[L08 s. 38]]</li>
<li>Odak kontrolü gereken hastada hedef, tanıdan itibaren ideal olarak 6 saattir. [[L08 s. 25]]</li><li>Norepinefrinle başlayın, doz ihtiyacı artarsa vazopressin ekleyin. [[L08 s. 41]]</li><li>Sepsis ve ARDS’de tidal hacim 6 mL/kg, plato basıncının üst sınırı 30 cmH₂O’dur. [[L08 s. 49–50]]</li><li>Taburculukta hasta ve ailesine yazılı ve sözlü bilgi verin, gelişen işlev kayıplarının izlenmesini planlayın. [[L08 s. 60–61]]</li></ul>
<div data-viz="tamam" data-modul="literatur" data-bolum="03"></div>
<nav class="ders-gec"><a href="#/dersler/literatur/02">← ERC–ESICM 2025: kardiyak arrest sonrası bakım</a><a href="#/dersler/literatur/04">Sonraki: ESICM 2023: ARDS tanımı, fenotipleme ve solunum desteği →</a></nav></section>

`
};
