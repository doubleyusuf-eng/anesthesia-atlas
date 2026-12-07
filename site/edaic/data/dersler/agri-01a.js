VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01a-1'] = {
  no: 1, kok: 'Akut ağrının kaynağı ve seyri', kagit: 'Paper B · Ağrı', kaynak: '[[K7 s. 1971–1974]]',
  onermeler: [
    { t: 'Derin somatik ağrının yeri uyaranın süresinden bağımsızdır.', d: false, n: 'Dirsek travması uzadığında ağrı tüm kola yayılabilir. [[K7 s. 1971]]' },
    { t: 'Gerçek visseral ağrı sıklıkla orta hatta hissedilir.', d: true, n: 'Gerçek visseral ağrı genellikle künt, yaygın ve orta hattadır. [[K7 s. 1972]]' },
    { t: 'Kronik ağrıyı sınıflamak için altı ay dolmalıdır.', d: false, n: 'Ölçüt olağan iyileşme süresinin aşılmasıdır ve bu süre tipik olarak 1–6 aydır. [[K7 s. 1973]]' },
    { t: 'Pariyetal ağrı uzak bir bölgede hissedilebilir.', d: true, n: 'Pariyetal yüzeyden doğan ağrı yerel kalabilir veya yansıyabilir. [[K7 s. 1972]]' },
    { t: 'Nöropatik ağrı için periferik nosiseptör aktivasyonu tanımlayıcıdır.', d: false, n: 'Nöropatik ağrı periferik veya santral nöral yapıların hasarına ya da edinilmiş bozukluğuna bağlıdır. [[K7 s. 1971]]' },
  ],
};
VERI.sorular['ag01a-2'] = {
  no: 2, kok: 'Arka boynuzda aktarım', kagit: 'Paper B · Ağrı', kaynak: '[[K7 s. 1978–1981]]',
  onermeler: [
    { t: 'Ağrı lifleri sinapstan önce Lissauer traktusunda aşağı doğru seyredebilir.', d: true, n: 'Lifler aynı taraf arka boynuzda sinaps yapmadan önce bir ila üç segment çıkabilir veya inebilir. [[K7 s. 1978]]' },
    { t: 'Nosisepsiyona özgü lamina I nöronlarının alıcı alanları geniştir.', d: false, n: 'Bu nöronların somatik alıcı alanları sınırlıdır. [[K7 s. 1979]]' },
    { t: 'Aynı şiddette yinelenen uyaran WDR nöronunun ateşleme hızını artırabilir.', d: true, n: 'Wind-up sırasında sabit şiddetli uyarana yanıt giderek büyür. [[K7 s. 1979]]' },
    { t: 'Visseral afferentler öncelikle lamina V’te sonlanır.', d: true, n: 'Visseral afferentler başlıca lamina V’te, daha az olarak lamina I’de sonlanır. [[K7 s. 1981]]' },
    { t: 'Pregangliyonik sempatik nöron gövdeleri lamina II’de bulunur.', d: false, n: 'Bu hücre gövdeleri intermediolateral kolonda, lamina VII’dedir. [[K7 s. 1981]]' },
  ],
};
VERI.sorular['ag01a-3'] = {
  no: 3, kok: 'Yükselen yollar ve algı', kagit: 'Paper B · Ağrı', kaynak: '[[K7 s. 1982–1984]]',
  onermeler: [
    { t: 'Spinotalamik aksonların çoğu talamusa ulaştıktan sonra çapraz yapar.', d: false, n: 'Çoğu lif kaynaklandığı dermatoma yakın düzeyde ön komissürde çapraz yapar. [[K7 s. 1982]]' },
    { t: 'Lateral spinotalamik yol ağrının süresi hakkında bilgi taşır.', d: true, n: 'Bu yol süre, yer ve şiddetin ayırt edilmesine katılır. [[K7 s. 1982]]' },
    { t: 'Spinoservikal yol lateral servikal çekirdeğe kadar çaprazlaşmadan çıkar.', d: true, n: 'Bu çekirdekten sonraki aktarım karşı talamusa gider. [[K7 s. 1983]]' },
    { t: 'Arka kolondaki kimi lifler ağrıya yanıt verir.', d: true, n: 'Bu lifler aynı tarafta ve medialde yükselir. [[K7 s. 1983–1984]]' },
    { t: 'Medial talamik çekirdeklerden anterior singulat girusa projeksiyon vardır.', d: true, n: 'İntralaminar ve medial çekirdeklerin bu bağlantısı ağrının duygusal yüküne katkıda bulunabilir. [[K7 s. 1984]]' },
  ],
};

const AG01A_DALLAR = {
  basvuru: [
    { ad: 'Konservatif bakım', dugum: ["Neden belirlenir","Konservatif tedavi","Yanıt izlenir"], metin: 'Hekime başvurunun en sık nedeni ağrıdır. [[K7 s. 1967]] Neden görece iyi huylu bir durum, akut travma, miyokart iskemisi, dejenerasyon veya malignite olabilir. [[K7 s. 1967]] Hastaların çoğunda tanıyı izleyen konservatif tedavi yeterlidir. [[K7 s. 1967]]' },
    { ad: 'Uzman görüşü', dugum: ["İlk inceleme","Ağrı uzmanı","Ortak tedavi planı"], metin: 'Bazı hastalarda ağrı uzmanına yönlendirme sonuçları iyileştirir ve sağlık kaynaklarının daha verimli kullanılmasını sağlar. [[K7 s. 1967]] Bazılarında ise cerrahi gerekir. [[K7 s. 1967]]' },
    { ad: 'Süren ağrı', dugum: ["Ciddi nedenler araştırılır","Gerekirse cerrahi","Ağrı yeniden değerlendirilir"], metin: 'İlk incelemeler yaşamı tehdit eden nedenleri dışladıktan sonra da ağrının kaynağı belirsiz kalabilir. [[K7 s. 1967]] Endikasyonla yapılan cerrahi ağrıyı gidermeyebilir veya yeni bir ağrı sendromuna yol açabilir. [[K7 s. 1967]]' },
  ],
  sinif: [
    { ad: 'Mekanizma', dugum: ["Hangi yapı etkilenmiş?","Nosiseptör etkinleşmesi","Nosiseptif ağrı"], metin: 'Periferik nosiseptörün uyarılması veya duyarlılaşması nosiseptif ağrıya yol açar. [[K7 s. 1971]] Periferik ya da santral sinir yapısındaki hasar veya sonradan gelişen bozukluk ise nöropatik ağrıya neden olur. [[K7 s. 1971]]' },
    { ad: 'Neden', dugum: ["Hangi hastalığa bağlı?","Artrit veya kanser","Etiyolojik sınıflama"], metin: 'Artrit ağrısı ve kanser ağrısı, ağrıyı altta yatan hastalıkla adlandıran örneklerdir. [[K7 s. 1971]]' },
    { ad: 'Bölge', dugum: ["Nerede hissediliyor?","Baş veya bel","Bölgesel sınıflama"], metin: 'Baş ağrısı ve bel ağrısı duyumun yerini belirtir. [[K7 s. 1971]] Mekanizma, neden ve yer bilgisi tedavi yöntemlerinin ve ilaçların seçimine yardım eder. [[K7 s. 1971]]' },
  ],
  kaynak: [
    { ad: 'Deri', dugum: ["Deri veya mukoza","Keskin, batıcı ağrı","Yeri iyi gösterilir"], metin: 'Deri, deri altı ya da mukozadan gelen yüzeyel somatik ağrı batıcı, keskin, zonklayıcı veya yanıcı olabilir. [[K7 s. 1971]]' },
    { ad: 'Derin doku', dugum: ["Kas, tendon, kemik, eklem","Künt sızı","Sınırlar daha belirsiz"], metin: 'Derin somatik ağrıda uyaranın hem şiddeti hem süresi, ağrının ne kadar iyi yerelleştirilebildiğini etkiler. [[K7 s. 1971]]' },
    { ad: 'İç organ', dugum: ["Gerçek visseral ağrı","Künt ve yaygın","Genellikle orta hatta"], metin: 'İç organ kaynaklı ağrıya bulantı, kusma, terleme ve kan basıncı ya da kalp hızı değişiklikleri eşlik edebilir. [[K7 s. 1972]]' },
    { ad: 'Pariyetal yüzey', dugum: ["Organı örten zar","Keskin, saplanıcı","Yerel veya yansıyan"], metin: 'Pariyetal plevra, perikard veya peritonu tutan hastalık ya da organın işlev bozukluğu akut visseral ağrıya yol açabilir. [[K7 s. 1972]] Pariyetal ağrı organ çevresinde veya uzakta hissedilebilir. [[K7 s. 1972]]' },
  ],
  kronik: [
    { ad: 'Nosiseptif', dugum: ["Romatoid artrit","Kas-iskelet kaynağı","Ağırlıkla nosiseptif"], metin: 'Osteoartrit ve romatoid artrit gibi kas-iskelet hastalıklarında ağrı büyük ölçüde nosiseptiftir. [[K7 s. 1974]]' },
    { ad: 'Nöropatik', dugum: ["Sinir veya kök lezyonu","Ataklar ve yanma","Nöropatik bileşen"], metin: 'Nöropatik ağrı klasik olarak ataklar halinde gelir, saplanıcı veya yanıcıdır ve hiperpati eşlik edebilir. [[K7 s. 1973–1974]]' },
    { ad: 'Karma', dugum: ["Kanser veya bel ağrısı","Birden çok mekanizma","Karma ağrı"], metin: 'Kanserde ve özellikle cerrahi sonrası süren kronik bel ağrısında nosiseptif ve nöropatik bileşenler sıklıkla birlikte bulunur. [[K7 s. 1974]]' },
  ],
  yol: [
    { ad: 'Birinci nöron', dugum: ["Periferik doku","Arka kök gangliyonu","Aynı taraf arka boynuz"], metin: 'Vertebral foramendeki gangliyonda bulunan hücrenin tek aksonu ikiye ayrılır. [[K7 s. 1974]] Bir dal periferik dokuyu innerve ederken öteki omuriliğin arka boynuzuna girer. [[K7 s. 1974]]' },
    { ad: 'İkinci nöron', dugum: ["Arka boynuz","Ön komissürde çapraz","Karşı taraf talamusu"], metin: 'İkinci sıra nöronun aksonu çoğunlukla giriş dermatomuna yakın düzeyde orta hattı geçer ve karşı anterolateral beyaz cevherde yükselir. [[K7 s. 1982]]' },
    { ad: 'Üçüncü nöron', dugum: ["Talamik çekirdek","İç kapsül ve korona radiata","Somatosensoriyel korteks"], metin: 'Talamusta aktarılan sinyal, iç kapsül ve korona radiata üzerinden postsantral girusa ulaşır. [[K7 s. 1974]] Kortekste ağrı algılanır ve yeri ayırt edilir. [[K7 s. 1984]]' },
  ],
  hedef: [
    { ad: 'Lateral yol', dugum: ["Lateral spinotalamik yol","Ventral posterolateral çekirdek","Yer, şiddet, süre"], metin: 'Neospinotalamik yol başlıca talamusun ventral posterolateral çekirdeğine uzanır ve ağrının ayırt edici özelliklerini iletir. [[K7 s. 1982]]' },
    { ad: 'Medial yol', dugum: ["Medial spinotalamik yol","Medial talamus","Otonom ve duygusal yanıt"], metin: 'Paleospinotalamik yol ağrının hoşnutsuzluk veren duygusal ve otonom bileşenlerinin iletimine katılır. [[K7 s. 1982]]' },
    { ad: 'İnen sistem', dugum: ["Çıkan liflerin bir bölümü","Periakuaduktal gri","İnen modülasyon"], metin: 'Periakuaduktal griye uzanan lifler çıkan ileti ile inen ağrı yolları arasında önemli bir bağlantı oluşturabilir. [[K7 s. 1982]]' },
    { ad: 'Uyanıklık', dugum: ["Spinotalamik kollateraller","Retiküler sistem ve hipotalamus","Uyanıklık yanıtı"], metin: 'Retiküler aktive edici sistem ve hipotalamusa giden yan dallar muhtemelen ağrıyla ortaya çıkan uyanıklık yanıtına katkıda bulunur. [[K7 s. 1982]]' },
  ],
  ipuclari: [
    { ad: 'Öykü', dugum: ["Nerede ve ne zaman?","Nitelik ve seyir","Önceki tedaviler"], metin: 'Öyküde yer, başlangıç, nitelik, artıran ve azaltan etkenler, önceki tedaviler ve belirtilerin zamanla değişimi sorgulanır. [[K7 s. 1965]]' },
    { ad: 'Psikososyal', dugum: ["Neden açıklanamıyor","Şiddet orantısız olabilir","Psikososyal değerlendirme"], metin: 'Tıbbi inceleme nedeni açıklamadığında, şiddet hastalık veya yaralanmayla orantısız olduğunda ya da psikolojik veya sosyal sorunlar belirginse psikososyal değerlendirme yararlıdır. [[K7 s. 1965]]' },
    { ad: 'Tedavi seçimi', dugum: ["Şiddetli, dirençli kanser ağrısı","Tedavi yetersiz veya yan etki kabul edilemez","Nörolitik blok"], metin: 'Şiddetli ve dirençli kanser ağrısında alışılmış tedaviler yetersiz kalırsa veya kabul edilemez yan etkiler yaparsa nörolitik blok endikasyonu doğar. [[K7 s. 1966]]' },
  ],
  lif: [
    { ad: 'C lifi', dugum: ["Nosiseptif C lifi","Başlıca I ve II","Daha az V"], metin: 'C liflerinin çoğu I ve II’de ikinci sıra nöronlara dal verir veya burada sonlanır, daha küçük bir bölümü V’e ulaşır. [[K7 s. 1981]]' },
    { ad: 'Aδ lifi', dugum: ["Nosiseptif Aδ lifi","Başlıca I ve V","Daha az X"], metin: 'Aδ lifleri esas olarak I ve V’te, daha az olarak X’te sinaps yapar. [[K7 s. 1981]]' },
    { ad: 'Visseral girdi', dugum: ["İç organdan gelen girdi","Başlıca V","Daha az I"], metin: 'Visseral afferentlerin baskın hedefi V, ikinci hedefi I’dir ve her iki katmanda da somatik girdiyle birleşme görülür. [[K7 s. 1981]]' },
  ],
};
SAYFALAR['dersler/agri/01a'] = {
  grup: 'dersler', eyebrow: 'Ağrı · Bölüm 1 · Ders 01a', baslik: 'Ağrının tanımı, sınıflaması ve ağrı yolları',
  lede: 'Hasta ağrıyı omzunda gösteriyorsa kaynak da omuz mudur? Ağrının niteliğini, süresini ve izlediği sinir yolunu birlikte değerlendirin.',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste"><button type="button" data-scroll="ag01a-bakim">Başvuru</button><button type="button" data-scroll="ag01a-tanim">Ağrı deneyimi</button><button type="button" data-scroll="ag01a-akut">Akut ağrı</button><button type="button" data-scroll="ag01a-sure">Kronik ağrı</button><button type="button" data-scroll="ag01a-iletim">İletim</button><button type="button" data-scroll="ag01a-boynuz">Arka boynuz</button><button type="button" data-scroll="ag01a-cikis">Çıkan yollar</button><button type="button" data-scroll="ag01a-korteks">Korteks</button><button type="button" data-scroll="ag01a-klinik">Klinik örüntüler</button><button type="button" data-scroll="ag01a-p1">Part I</button><button type="button" data-scroll="ag01a-p2">Part II</button><button type="button" data-scroll="ag01a-ozet">Özet</button></nav>
<section class="wrap blk ders-sec" id="ag01a-bakim"><h2>Ağrı nedeniyle başvuran hastada ilk ayrım</h2>
<p class="intro">Ağrıyı tanımlamadan önce şu soruyu sorun: Altta yatan neden saptanıp tedavi edildiğinde ağrı da geriliyor mu?</p>
<ul>${AG01A_DALLAR.basvuru.map(d => '<li><b>' + d.ad + '.</b> ' + d.metin + '</li>').join('')}</ul>
<div class="viz"><div class="viz-head"><h3>Konservatif tedaviye yanıt var mı?</h3></div><div data-viz="ag01a_basvuru"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Ağrı tıbbı, perioperatif dönemin tamamında ve cerrahi dışı hastalıklarda, yatan ya da ayaktan izlenen hastaların bakımını kapsar. [[K7 s. 1967]] Akut ağrı hizmeti daha çok ameliyat sonrası veya akut tıbbi hastalığı olan kişilere hastanede ve günübirlik cerrahi merkezlerinde verilir. [[K7 s. 1967]] Kronik ağrı hastaları ise neredeyse her zaman poliklinikte görülür. [[K7 s. 1967–1968]]</p>
<p>Kanser hastası hem kısa hem uzun süreli tedaviye, kimi zaman yatışa, kimi zaman ayaktan izleme ihtiyaç duyabilir. [[K7 s. 1968]] Bu örnek, akut ve kronik ağrı hizmetleri arasındaki sınırın uygulamada neden kesin olmadığını gösterir. [[K7 s. 1968]]</p>
<h3>Bakımı kim planlar?</h3><p>En etkili yaklaşımlar çok disiplinlidir. [[K7 s. 1968]] Bir veya birkaç hekim ilk muayeneyi yapar, tanıyı koyar ve diğer sağlık çalışanlarıyla uygulanacak tedaviyi planlar. [[K7 s. 1968]] Fiziksel tıp ve rehabilitasyon, cerrahi, iç hastalıkları, onkoloji, psikiyatri ve nöroloji uzmanları bu değerlendirmeye katılabilir. [[K7 s. 1968]]</p>
<p>Hemşire, psikolog, fizyoterapist, akupunktur ve hipnoz uygulayıcıları ekibe katkı sağlayabilir. [[K7 s. 1968]] Ağrı eğitimi almış anestezistin cerrahi, obstetrik, pediatrik ve dahili hasta deneyimi, klinik farmakoloji ve periferik veya santral blok bilgisi koordinasyonda avantaj sağlar. [[K7 s. 1968]]</p></section>

<section class="wrap blk ders-sec" id="ag01a-tanim"><h2>Ağrı deneyimi ile nosisepsiyon nasıl ayrılır?</h2>
<p class="intro">Ağrı, gerçekleşmiş ya da olası doku hasarıyla ilişkili olan veya böyle bir deneyime benzeyen, hoş olmayan duyusal ve duygusal bir yaşantıdır. [[K7 s. 1968–1969]]</p>
<ul>${AG01A_DALLAR.sinif.map(d => '<li><b>' + d.ad + '.</b> ' + d.metin + '</li>').join('')}</ul>
<div class="viz"><div class="viz-head"><h3>Ağrıyı taşıyan iki lif</h3></div><div data-viz="ag01a_sinif"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>IASP tanımı, fizyolojik duyu bileşeniyle kişinin duygusal ve psikolojik deneyimini birlikte ele alır. [[K7 s. 1969]] Aynı uyaran karşısında insanlar farklı tepki verebilir ve aynı kişinin yanıtı da zaman içinde değişebilir. [[K7 s. 1969]] Yaş ve cinsiyet, algı, deneyim ve baş etme biçimleriyle ilişkilidir. [[K7 s. 1969]] Beyin aktivasyonu ve görüntüleme örüntülerinde cinsiyetle ilişkili bazı farklar yaşla azalır ve 40 yaşından sonra kaybolur. [[K7 s. 1969]]</p>
<p><b>Nosisepsiyon</b> sözcüğündeki Latince <i>noci</i> zarar veya yaralanmayı anlatır ve terim travmatik ya da zararlı uyarana sinir sisteminin yanıtını belirtir. [[K7 s. 1969]] Ağrı, süren bir zararlı uyaran olmadan da hissedilebilir. [[K7 s. 1969]] Akut ağrıda nosisepsiyon ön plandayken kronik ağrı nosiseptif girdiye bağlı olabilir veya olmayabilir ve psikolojik ya da davranışsal etkenler önem kazanabilir. [[K7 s. 1969]]</p>
<aside class="note plain"><b>Atlas notu.</b> Kitap her nosisepsiyonun ağrı oluşturduğunu söyler. [[K7 s. 1969]] Doğrusu, nosiseptif etkinlik bilinçli ağrı deneyimi olmadan da (ör. genel anestezide) ortaya çıkabilir; ağrı ve nosisepsiyon ayrı olgulardır.</aside>
<p>Normal iletimde özelleşmiş reseptör nöronlar uyaranı algılar, sinirsel sinyale dönüştürür ve merkezi sinir sistemine taşır. [[K7 s. 1968]] Epikritik duyularda hafif dokunma, basınç, propriosepsiyon ve sıcaklık ayrımı düşük eşikli reseptörler ve çoğunlukla kalın miyelinli liflerle iletilir. [[K7 s. 1968]] Protopatik ağrı duyusunda yüksek eşikli nosiseptörlerden gelen sinyal, daha ince miyelinli Aδ ve miyelinsiz C lifleriyle taşınır. [[K7 s. 1968]]</p>
<h3>Muayenede hangi terim kullanılır?</h3><table class="ag01a-tablo"><thead><tr><th scope="col">Uyaran veya bulgu</th><th scope="col">Klinik terim ve anlamı</th></tr></thead><tbody>
<tr><th scope="row">Ağrısız uyaran ağrılı</th><td>Allodinide olağan koşullarda ağrı uyandırmayan bir uyaran ağrı olarak algılanır. [[K7 s. 1970]]</td></tr>
<tr><th scope="row">Ağrılı uyaranın şiddeti değişmiş</th><td>Hiperaljezide zararlı uyarana yanıt artar, hipaljezide (hipoaljezi) örneğin iğne batmasına yanıt azalır. [[K7 s. 1970]]</td></tr>
<tr><th scope="row">Hafif uyaranın şiddeti değişmiş</th><td>Hiperestezide hafif uyarana yanıt artar, hipestezide (hipoestezi) dokunma, basınç veya sıcaklık gibi deri duyuları azalır. [[K7 s. 1970]]</td></tr>
<tr><th scope="row">Uyaran kalktıktan sonra da sürüyor</th><td>Hiperpatide hiperestezi, allodini ve hiperaljezi bir arada bulunur ve genellikle aşırı tepki ile uyaran sonrasında süren duyum eşlik eder. [[K7 s. 1970]]</td></tr>
<tr><th scope="row">Algı kaybı</th><td>Analjezi ağrı algısının, anestezi bütün duyuların kaybıdır. [[K7 s. 1970]]</td></tr>
<tr><th scope="row">Duyusuz alanda ağrı</th><td>Anestezi dolorosada duyu kaybı olan alan yine de ağrılıdır. [[K7 s. 1970]]</td></tr>
<tr><th scope="row">Olağandışı duyum</th><td>Parestezi görünür bir uyaran olmadan algılanır, dizestezi ise uyaranla ya da kendiliğinden beliren hoş olmayan veya anormal duyumdur. [[K7 s. 1970]]</td></tr>
<tr><th scope="row">Sinir ve kök</th><td>Nevralji bir sinirin ya da sinir grubunun dağılımındaki ağrıdır, radikülopati bir ya da daha çok sinir kökünün işlev bozukluğudur. [[K7 s. 1970]]</td></tr>
</tbody></table></section>

<section class="wrap blk ders-sec" id="ag01a-akut"><h2>Akut ağrıda kaynak ve yerelleştirme</h2>
<p class="intro">Akut ağrı yaralanma, hastalık veya kas ya da iç organ işlevindeki bozuklukla gelişir ve hemen her zaman nosiseptiftir. [[K7 s. 1971]]</p>
<div class="viz"><div class="viz-head"><h3>Dokuyu seçin, ağrının niteliğini ve yerini karşılaştırın</h3></div><div data-viz="ag01a_kaynak">${AG01A_DALLAR.kaynak.map(d => '<p><b>' + d.ad + '.</b> ' + d.metin + '</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<p>Nosiseptif ağrı doku hasarını fark etmeye, yerini belirlemeye ve sınırlamaya hizmet eder. [[K7 s. 1971]] Sıra, uyaranın sinyale dönüşmesi (transdüksiyon), iletilmesi (transmisyon), düzenlenmesi (modülasyon) ve algılanmasıdır. [[K7 s. 1971]] Modülasyon periferik nosiseptörde, omurilikte veya supraspinal yapılarda iletimi baskılayabilir ya da güçlendirebilir. [[K7 s. 1964]] <a href="#/dersler/fizyoloji/60">Ağrı fizyolojisinde bu basamakları izleyin.</a></p>
<p>Akut ağrıya tipik olarak şiddetiyle orantılı sistemik nöroendokrin stres yanıtı eşlik eder. [[K7 s. 1971]] Orta veya şiddetli akut ağrı, yeri ne olursa olsun hemen her organın işlevini etkileyebilir ve perioperatif iyileşmeyi ve sonuçları olumsuz etkileyebilir. [[K7 s. 1965]] Sık nedenler travma, ameliyat, doğum, miyokart enfarktüsü, pankreatit ve böbrek taşıdır. [[K7 s. 1971]] Çoğu akut ağrı günler veya haftalar içinde kendiliğinden ya da tedaviyle düzelir. [[K7 s. 1971]] İyileşme bozuksa veya tedavi yetersizse ağrı kronikleşebilir. [[K7 s. 1971]]</p>
<div class="card"><h3>Vaka kartı · Dirseği gösteren hasta</h3><p>Hafif ve kısa süreli eklem travmasında hasta ağrıyı dirseğinde gösterir. [[K7 s. 1971]] Daha şiddetli ya da uzun süreli travmada aynı eklemden kaynaklanan ağrı bütün kolda hissedilebilir. [[K7 s. 1971]] Bu değişim, derin somatik ağrının yerelleştirilmesinde uyaranın özelliklerinin rolünü gösterir. [[K7 s. 1971]]</p></div>
<h3>Organ mı, organı örten yüzey mi?</h3><p>Visseral ağrıyı tanımlarken hem kaynağı hem hissedilen yeri belirtin. [[K7 s. 1972]] Dört olasılık yerel gerçek visseral ağrı, yerel pariyetal ağrı, yansıyan visseral ağrı ve yansıyan pariyetal ağrıdır. [[K7 s. 1972]]</p>
<p>Embriyonik gelişim ve dokuların göçü ile visseral ve somatik afferentlerin merkezde aynı nöronlara ulaşması, deriye yansıyan ağrı örüntülerini açıklar. [[K7 s. 1972]] Diyafram merkezini örten plevra veya peritonun ağrısı sıklıkla boyna ve omuza, periferdeki pariyetal yüzeylerin ağrısı göğüs veya üst karın duvarına yansır. [[K7 s. 1972]]</p>
<div class="viz"><div class="viz-head"><h3>Diyaframın hangi yüzeyi ağrıyor?</h3></div><div data-viz="ag01a_yansima"><p>Diyaframın merkezini örten periton veya plevra uyarıldığında hasta boyun ve omuz bölgesini gösterebilir. [[K7 s. 1972]] Bu örüntüde deri karşılığı C4’tür. [[K7 s. 1973]]</p><p>Kaynak diyaframın çevresindeki pariyetal yüzey olduğunda ağrı göğüs duvarına veya üst karın duvarına yansıyabilir. [[K7 s. 1972]]</p></div><p class="viz-cap" aria-live="polite"></p></div>
<details><summary>Organlara göre yansıyan ağrı dermatomları</summary><table class="ag01a-tablo"><thead><tr><th scope="col">Kaynak</th><th scope="col">Yansımanın kutanöz dermatomu</th></tr></thead><tbody>
<tr><th scope="row">Diyaframın merkezi</th><td>C4 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Akciğer</th><td>T2–T6 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Aort</th><td>T1–L2 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Kalp</th><td>T1–T4 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Özofagus</th><td>T3–T8 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Pankreas ve dalak</th><td>T5–T10 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Mide, karaciğer ve safra kesesi</th><td>T6–T9 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Adrenal bezler</th><td>T8–L1 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">İnce bağırsak</th><td>T9–T11 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Kolon</th><td>T10–L1 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Böbrek, over ve testis</th><td>T10–L1 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Üreter</th><td>T10–T12 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Uterus</th><td>T11–L2 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Mesane ve prostat</th><td>S2–S4 [[K7 s. 1973]]</td></tr>
<tr><th scope="row">Üretra ve rektum</th><td>S2–S4 [[K7 s. 1973]]</td></tr>
</tbody></table></details></section>

<section class="wrap blk ders-sec" id="ag01a-sure"><h2>Kronik ağrıda süre ve mekanizma</h2>
<p class="intro">Akut hastalığın olağan seyri veya beklenen doku iyileşme süresi aşıldığında ağrı kronik kabul edilir ve bu süre tipik olarak 1–6 aydır. [[K7 s. 1973]]</p>
<ul>${AG01A_DALLAR.kronik.map(d => '<li><b>' + d.ad + '.</b> ' + d.metin + '</li>').join('')}</ul>
<div class="viz"><div class="viz-head"><h3>Ağrı sinyali nereden başlıyor?</h3></div><div data-viz="ag01a_kronik"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Periferik, santral ve psikolojik mekanizmalar bir arada etkili olabilir. [[K7 s. 1965]] Psikolojik etkenler ve çevre sıklıkla önemli rol oynar. [[K7 s. 1973]] Ağrıya eşlik eden nöroendokrin stres yanıtı hafifleyebilir veya kaybolabilirken uyku ve duygudurum bozukluğu belirginleşebilir. [[K7 s. 1973]]</p>
<ul><li><b>Periferik sinir, kök ve arka kök gangliyonu.</b> Diyabetik nöropati, kozalji, fantom ekstremite ağrısı ve postherpetik nevralji periferik nöral kökenli örneklerdir. [[K7 s. 1974]]</li>
<li><b>Merkezi sinir sistemi.</b> İnme, omurilik yaralanması ve multipl skleroz ağrıya neden olabilir ve nöral hastalıklarda ağrı ağırlıkla nöropatiktir. [[K7 s. 1974]]</li>
<li><b>Diğer sık kaynaklar.</b> Kas-iskelet hastalıkları, kronik visseral hastalıklar ve kanser de kronik ağrıya yol açar. [[K7 s. 1974]]</li>
<li><b>Deafferentasyon.</b> Örneğin amputasyonda merkezi sinir sistemine duyu girdisinin kaybıyla birlikte ağrı ortaya çıkabilir. [[K7 s. 1974]]</li>
<li><b>Sempatik olarak sürdürülen ağrı.</b> Bu adlandırma, ağrının sürmesinde sempatik sistemin önemli rol oynadığını belirtir. [[K7 s. 1974]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01a-iletim"><h2>Periferden kortekse hangi nöronlar ulaşır?</h2>
<p class="intro">Gövdeden gelen ağrı sinyali klasik yolda arka boynuzda ve talamusta aktarılır. [[K7 s. 1974]]</p>
<div class="viz"><div class="viz-head"><h3>Birinci nörondan üçüncü nörona aktarımı izleyin</h3></div><div data-viz="ag01a_yol">${AG01A_DALLAR.yol.map(d => '<p><b>' + d.ad + '.</b> ' + d.metin + '</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<p>Servikal, torakal, lomber ve sakral düzeylerde birinci sıra nöronların çoğu arka duyu kökünden girer. [[K7 s. 1978]] Bazı miyelinsiz C liflerinin ön motor kökten girmesi, arka kök kesildikten sonra ağrının sürebilmesini ve ön kök uyarıldığında ağrı duyulmasını açıklar. [[K7 s. 1978]]</p>
<p>Arka boynuza giren primer afferent, ikinci sıra nöron dışında internöronlarla, sempatik nöronlarla ve ön boynuz motor nöronlarıyla da sinaps yapabilir. [[K7 s. 1978]] Omuriliğe girişte kalın miyelinli lifler medial, ince miyelinsiz lifler lateral yerleşir. [[K7 s. 1978]] Ağrı lifleri Lissauer traktusunda bir ila üç segment çıkabilir veya inebilir, ardından aynı taraf arka boynuz gri cevherinde bağlantı kurar. [[K7 s. 1978]] İkinci sıra nörona aktarım sıklıkla bir internöron üzerinden gerçekleşir. [[K7 s. 1978]]</p>
<details><summary>Arka kökten girdikten sonra hangi bağlantıyı izliyorum?</summary><p>Periferden omuriliğe ulaşan ilk lifin hücre gövdesi spinal gangliyondadır ve bu lifin santral uzantısı arka boynuzda sonlanabilir. [[K7 s. 1974–1975]] Aynı kesitte ön kök, kasa giden motor bağlantı ve sempatik gangliyon üzerinden visseraya ulaşan bağlantılar da görülebilir. [[K7 s. 1975]]</p><p>Arka kolon ve spinotalamik traktus, omurilik kesitinde ayrı konumlardadır. [[K7 s. 1975–1976]] Spinotalamik yolu izlerken orta hattı geçen lifin arka kök gangliyonundaki hücreye değil, arka boynuzda sinyali alan ikinci sıra nörona ait olduğuna dikkat edin. [[K7 s. 1974–1975]]</p></details>
<h3>Baş bölgesinde ilk hücre gövdesi nerede?</h3><p>Başın ağrı liflerini V, VII, IX ve X. kraniyal sinirler taşır ve bu sinirlerdeki proksimal uzantılar beyin sapı çekirdeklerinde ikinci sıra nöronla sinaps yapar. [[K7 s. 1978]]</p>
<ul><li><b>V · Trigeminal.</b> Oftalmik, maksiller ve mandibular dalların duyu hücresi gövdeleri Gasser gangliyonundadır. [[K7 s. 1978]] <a href="#/dersler/anatomi/06b">Trigeminal gangliyon ve dalları</a></li>
<li><b>VII · Fasiyal.</b> Primer duyu nöronları genikulat gangliyondadır. [[K7 s. 1978]]</li>
<li><b>IX · Glossofaringeal.</b> Hücre gövdeleri superior ve petrozal gangliyonlardadır. [[K7 s. 1978]]</li>
<li><b>X · Vagus.</b> Somatik liflerin gövdeleri juguler, visseral liflerinki nodoz gangliyondadır. [[K7 s. 1978]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01a-boynuz"><h2>Arka boynuzda hangi girdiler birleşir?</h2>
<p class="intro">Rexed’in on laminasından ilk altısı arka boynuzu oluşturur ve afferent etkinliği alan bu bölge çıkan ve inen yollarla ağrı modülasyonunun başlıca yeridir. [[K7 s. 1978–1979]]</p>
<div class="viz"><div class="viz-head"><h3>Lif tipini değiştirerek baskın sonlanma katmanını bulun</h3></div><div data-viz="ag01a_lif">${AG01A_DALLAR.lif.map(d => '<p><b>' + d.ad + '.</b> ' + d.metin + '</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<p><b>Nosisepsiyona özgü nöronlar</b> lamina I’de vücut bölgelerine göre düzenlenir ve küçük, sınırlı somatik alıcı alanlara sahiptir. [[K7 s. 1979]] Olağanda sessizdirler, yalnız yüksek eşikli zararlı uyarana yanıt verirler ve uyaran şiddetini ayırt etme güçleri düşüktür. [[K7 s. 1979]]</p>
<p><b>Geniş dinamik aralıklı (WDR) nöronlar</b> arka boynuzun en yaygın hücre tipidir ve özellikle lamina V’te yoğundur. [[K7 s. 1979]] Alıcı alanları geniştir ve Aβ, Aδ ile C liflerinden hem zararlı hem zararsız uyarılar alırlar. [[K7 s. 1979]] Aynı şiddette uyaran tekrarlandığında bu nöronların ateşleme hızı kademeli olarak üstel artabilir (<i>wind-up</i>). [[K7 s. 1979]]</p>
<p>Omurilikte santral duyarlılaşmaya en az üç süreç katkıda bulunur: WDR nöronlarında wind-up ve duyarlılaşma, arka boynuzda alıcı alanların genişlemesi ve fleksiyon reflekslerinin aşırı uyarılabilirliği. [[K7 s. 1964]]</p>
<table class="ag01a-tablo"><thead><tr><th scope="col">Rexed laminası</th><th scope="col">Başlıca işlev ve gelen lifler</th></tr></thead><tbody>
<tr><th scope="row">I · Marjinal tabaka</th><td>Aδ ve C lifleriyle somatik nosisepsiyon ve sıcaklık duyusu. [[K7 s. 1981]]</td></tr>
<tr><th scope="row">II · Substantia gelatinosa</th><td>C ve Aδ lifleriyle somatik nosisepsiyon ve sıcaklık duyusu. [[K7 s. 1981]]</td></tr>
<tr><th scope="row">III ve IV · Nucleus proprius</th><td>III’te somatik mekanoresepsiyon, IV’te mekanoresepsiyon baskındır ve her ikisi de Aβ ile Aδ girdisi alır. [[K7 s. 1981]]</td></tr>
<tr><th scope="row">V · Nucleus proprius</th><td>WDR nöronları visseral ve somatik nosiseptif ve mekanik girdiyi birleştirir, Aβ ve Aδ yanında daha az C girdisi alır. [[K7 s. 1981]]</td></tr>
<tr><th scope="row">VI · Nucleus proprius</th><td>Mekanoresepsiyonla ilişkili bu katmana Aβ lifleri gelir. [[K7 s. 1981]]</td></tr>
<tr><th scope="row">VII · İntermediolateral kolon</th><td>Baskın işlevi sempatiktir; pregangliyonik sempatik nöronların hücre gövdelerini içerir. [[K7 s. 1981]]</td></tr>
<tr><th scope="row">VIII ve IX · Motor boynuz</th><td>İki katmana da Aβ girdisi gelir ve IX için baskın işlev motor olarak belirtilir. [[K7 s. 1981]]</td></tr>
<tr><th scope="row">X · Santral kanal çevresi</th><td>Aβ lifleri ile daha az sayıda Aδ lifi bu düzeye ulaşır. [[K7 s. 1981]]</td></tr>
</tbody></table>
<details><summary>Bir lifin tipi taşıdığı duyuyu tek başına belirler mi?</summary><p>Rexed şemasında Aβ lifleri mekanoreseptörlerle ilişkilidir. [[K7 s. 1980]] Aδ lifleri arasında mekanik uyaran, zararlı uyaran ve soğuk algılayan reseptörlerden gelenler vardır. [[K7 s. 1980]] C grubu da nosiseptör, termoreseptör ve mekanoreseptör girdilerini içerir. [[K7 s. 1980]] Bu yüzden tablodaki lif tipi ile baskın işlevi birlikte okuyun. [[K7 s. 1980–1981]]</p></details>
<p>Lamina I özellikle deriden ve derin somatik dokulardan gelen zararlı uyarana yanıt verir. [[K7 s. 1981]] Lamina II’deki çok sayıda internöron deri nosiseptörlerinden gelen sinyali işler ve düzenler. [[K7 s. 1981]] Burası <a href="#/dersler/farmakoloji/10a">opioidlerin</a> önemli etki yerlerinden biridir. [[K7 s. 1981]] Lamina III ve IV ağırlıkla nosiseptif olmayan duyusal girdi alır. [[K7 s. 1981]]</p>
<p>Bir arka boynuz hücresinin yanıtını değerlendirirken iki soru sorun: Hafif bir uyaran da hücreyi ateşliyor mu ve aynı şiddet tekrarlandığında yanıt nasıl değişiyor? [[K7 s. 1979]] Geniş bir alandan hem düşük hem yüksek eşikli girdi alan ve tekrarlarla daha sık ateşleyen hücre, WDR örüntüsüne uyar. [[K7 s. 1979]]</p>
<p>Somatik liflere göre visseral nosiseptif liflerin sayısı daha az, dağılımı daha yaygındır ve vücut bölgelerine göre düzenlenmezler. [[K7 s. 1981]] Oransal olarak daha çok spinal nöronu etkinleştirirler. [[K7 s. 1981]] Özellikle lamina V’te, daha az olarak I’de, hem organlardan hem somatik dokulardan sinyal alınması klinikte yansıyan ağrı olarak karşımıza çıkar. [[K7 s. 1981]]</p></section>

<section class="wrap blk ders-sec" id="ag01a-cikis"><h2>Çıkan yollar hangi bilgileri taşır?</h2>
<p class="intro">Başlıca ağrı yolu olan spinotalamik traktus omuriliğin anterolateral beyaz cevherinde yükselir. [[K7 s. 1982]]</p>
<ul>${AG01A_DALLAR.hedef.map(d => '<li><b>' + d.ad + '.</b> ' + d.metin + '</li>').join('')}</ul>
<div class="viz"><div class="viz-head"><h3>Aynı spinal düzey iki çıkan yolda nerede temsil edilir?</h3></div><div data-viz="ag01a_hedef"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>İkinci sıra nöronların uzantıları talamus yanında retiküler formasyona, nükleus rafe magnusa ve periakuaduktal gri cevhere ulaşır. [[K7 s. 1982]] Kesitte spinotalamik sistemde sakral lifler daha dışta, lomber, torakal ve servikal lifler giderek daha içte yer alır. [[K7 s. 1983]] Arka kolonda sakral ve lomber lifler medialde grasil, torakal ve servikal lifler daha lateralde kuneat fasikülde gösterilir. [[K7 s. 1983]] <a href="#/dersler/fizyoloji/50">Omurilikte çıkan yolları karşılaştırın.</a></p>
<h3>Karşı spinotalamik yol kesilse bile ağrı neden sürebilir?</h3><p>Ağrı lifleri aynı tarafta ve karşı tarafta çeşitli yollardan yükselir, dolayısıyla bazı hastalar karşı spinotalamik yolun ablasyonundan sonra da ağrıyı algılar. [[K7 s. 1983]]</p>
<ul><li><b>Spinoretiküler yol.</b> Ağrıya uyanıklık ve otonom yanıtların oluşmasında rol oynadığı düşünülür. [[K7 s. 1983]]</li>
<li><b>Spinomezensefalik yol.</b> Periakuaduktal griye uzantıları aracılığıyla inen antinosiseptif yolların etkinleşmesine katkı sağlayabilir. [[K7 s. 1983]]</li>
<li><b>Spinohipotalamik ve spinotelensefalik yollar.</b> Hipotalamusu etkinleştirerek duygusal davranış oluştururlar. [[K7 s. 1983]]</li>
<li><b>Spinoservikal yol.</b> Çaprazlaşmadan lateral servikal çekirdeğe yükselir, buradan karşı talamusa aktarılır ve muhtemelen önemli bir alternatif iletim yoludur. [[K7 s. 1983]]</li>
<li><b>Arka kolon.</b> Ağırlıkla hafif dokunma ve propriosepsiyon iletir ancak ağrıya yanıt veren bazı lifleri de medialde, aynı tarafta yükselir. [[K7 s. 1983–1984]]</li></ul>
<h3>Ağrıya hareket ve sempatik yanıt</h3><p>Somatik ve visseral afferentler omurilikte, beyin sapında ve üst merkezlerde iskelet motor sistemiyle ve sempatik sistemle bütünleşir. [[K7 s. 1984]] Arka boynuzdan ön boynuz motor nöronlarına doğrudan ve dolaylı bağlantılar, ağrıyla ilişkili normal ya da anormal refleks kas etkinliğini açıklar. [[K7 s. 1984]]</p>
<p>İntermediolateral kolondaki sempatik nöronlarla sinapslar refleks vazokonstriksiyona, düz kas spazmına, hem yerel olarak hem adrenal medulladan katekolamin salınmasına yol açar. [[K7 s. 1984]]</p></section>

<section class="wrap blk ders-sec" id="ag01a-korteks"><h2>Ağrının yerini göstermek ve duygusal yükünü yaşamak</h2>
<p class="intro">Üçüncü sıra nöronların gövdeleri talamustadır ve kortikal hedefleri ağrı deneyiminin farklı bileşenleriyle ilişkilidir. [[K7 s. 1984]]</p>
<div class="viz"><div class="viz-head"><h3>Somatosensoriyel korteksin yerini bulun</h3></div><div data-viz="ag01a_korteks"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Lateral talamik çekirdeklerdeki nöronların çoğu primer somatosensoriyel kortekse uzanır. [[K7 s. 1984]] Somatosensoriyel alan I pariyetal lobun postsantral girusunda, alan II ise Sylvius fissürünün üst duvarındadır. [[K7 s. 1984]] Ağrının algılanması ve yerinin hassas biçimde belirlenmesi bu alanlarda gerçekleşir. [[K7 s. 1984]] Primer duyu korteksinde vücut bölümlerinin temsili duyusal homunkulusla gösterilir. [[K7 s. 1978]]</p>
<h3>Duyusal homunkulusu okuyun</h3><p>Santral sulkusun önündeki presantral girusta primer motor, arkasındaki postsantral girusta primer duyusal temsil bulunur. [[K7 s. 1977]] Dış yüzde yüzün duyusal temsili lateral fissüre daha yakındır, kolun temsili daha yukarıda, bacağınki hemisferin üst ve medial bölümüne doğrudur. [[K7 s. 1977]]</p>
<p>Koronal görünümde el ve ağız çevresinin kortekste kapladığı alan, vücuttaki boyutlarıyla orantılı değildir. [[K7 s. 1977–1978]] Resimdeki numaraları seçerken kıvrımın üzerindeki duyusal temsili, iki kıvrımın arasındaki oluktan ayırın. [[K7 s. 1977]]</p>
<p>İntralaminar ve medial talamik çekirdeklerden anterior singulat girusa uzanan lifler ise muhtemelen ağrının duygusal bileşeni ve kişinin çektiği sıkıntıyla ilişkilidir. [[K7 s. 1984]]</p></section>

<section class="wrap blk ders-sec" id="ag01a-klinik"><h2>Ağrı öyküsünden tedavi seçimine</h2>
<p class="intro">Ağrının yeri, niteliği ve zaman içindeki değişimi, altta yatan mekanizmayı ve önceki tedavilere yanıtı birlikte değerlendirmeye yardım eder. [[K7 s. 1965–1967]]</p>
<ul>${AG01A_DALLAR.ipuclari.map(d => '<li><b>' + d.ad + '.</b> ' + d.metin + '</li>').join('')}</ul>
<div class="viz"><div class="viz-head"><h3>Kompleks bölgesel ağrı sendromunda alt tip ayrımı</h3></div><div data-viz="ag01a_ipuclari"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Muayenede tanınan örüntüler</h3><ul>
<li><b>Miyofasiyal ağrı.</b> Sık görülen bu sendromlarda kaslarda sızı, spazm, sertlik ve güçsüzlüğe bazen otonom işlev bozukluğu eşlik eder. [[K7 s. 1965]]</li>
<li><b>Disk hernisi.</b> Olguların %90’ı L4–L5 veya L5–S1 düzeyindedir. [[K7 s. 1965]] Belirtiler genellikle fleksiyon yaralanması veya ağır kaldırmayı izler ve diskte bombeleşme, protrüzyon ya da ekstrüzyon eşlik edebilir. [[K7 s. 1965]]</li>
<li><b>Spinal stenoz.</b> Kalçaya, uyluğa ve bacağa yayılan ağrı egzersizle artar, dinlenmekle ve özellikle öne eğilerek oturmakla hafifler. [[K7 s. 1965]] Bu örüntü nörojenik kladikasyon veya psödokladikasyon adını alır. [[K7 s. 1965]]</li>
<li><b>Diyabetik nöropati.</b> Nöropatik ağrının en sık biçimine neden olur. [[K7 s. 1965]]</li>
<li><b>Kompleks bölgesel ağrı sendromu.</b> Belirgin otonom bulguları olan bu nöropatik bozuklukta tip 1’de belgelenmiş sinir hasarı yoktur, tip 2’de vardır. [[K7 s. 1965–1966]] Önceki adları sırasıyla refleks sempatik distrofi ve kozaljidir. [[K7 s. 1965–1966]]</li>
<li><b>Trigeminal nevralji.</b> Klasik olarak tek taraflıdır ve genellikle V2 veya V3 alanında elektrik çarpması gibi hissedilir. [[K7 s. 1966]] Saniyelerden dakikalara uzanan atakları belirli bir tetik noktaya temas başlatabilir. [[K7 s. 1966]]</li></ul>
<h3>İlaç ve girişimin hangi özelliği seçimi etkiler?</h3><ul>
<li><b>Nöropatik ağrı.</b> Antidepresanların en yararlı olduğu grup nöropatik ağrısı olanlardır ve analjezi için gereken doz antidepresan etki dozundan düşüktür. [[K7 s. 1966]] Antikonvülzanlar özellikle trigeminal nevralji ve diyabetik nöropatide yararlıdır. [[K7 s. 1966]]</li>
<li><b>Opioide yanıt.</b> Toleransta aynı analjezi için doz artışı gerekir, fiziksel bağımlılıkta ilacın birden kesilmesi veya dozun aniden belirgin azaltılması yoksunluk oluşturur. [[K7 s. 1966]] İlacı aramaya odaklanan davranış değişikliğiyle seyreden psikolojik bağımlılık kanser hastalarında seyrektir. [[K7 s. 1966]]</li>
<li><b>Stellat gangliyon bloğu.</b> Damar içine veya subaraknoid enjeksiyon, hematom, pnömotoraks, epidural anestezi, brakiyal pleksus bloğu ve rekürren laringeal sinir bloğuna bağlı ses kısıklığı gelişebilir. [[K7 s. 1966]] Osteomiyelit ve mediastinit nadir komplikasyonlardır. [[K7 s. 1966]]</li>
<li><b>Gangliyon impar bloğu.</b> Perinedeki visseral veya sempatik olarak sürdürülen ağrıda etkilidir. [[K7 s. 1966]]</li>
<li><b>Omurilik stimülasyonu.</b> En etkili olduğu grup nöropatik ağrı hastaları olabilir. [[K7 s. 1966]] Kabul edilen endikasyonlar sempatik aracılı ağrı, lokalize segmental ağrılı omurilik lezyonu, fantom ağrısı ve periferik damar hastalığına bağlı iskemik alt ekstremite ağrısını içerir. [[K7 s. 1966–1967]] Adeziv araknoidit, periferik nöropatiler, torakotomi sonrası ağrı, interkostal ve postherpetik nevralji, anjina, visseral abdominal veya pelvik ağrı da bu gruptadır. [[K7 s. 1967]]</li>
<li><b>Vertebra güçlendirme.</b> Patolojik veya osteoporotik kompresyon kırığında polimetilmetakrilat çimento ile güçlendirme yararlı olabilir. [[K7 s. 1967]] Vertebroplastide çimento trokardan verilir, kifoplastide perkütan trokarla yerleştirilen balon şişirildikten sonra çimento enjekte edilir. [[K7 s. 1967]]</li>
<li><b>Akupunktur.</b> Özellikle kronik kas-iskelet ağrısında ve baş ağrılarında yardımcı tedavi olarak yararlı olabilir. [[K7 s. 1967]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01a-p1"><h2>Part I · Çoklu doğru/yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="ag01a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01a-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01a-p2"><h2>Part II · SOE 3–4</h2>
<div class="card"><h3>Açılış · Omuzda hissedilen ağrı</h3><p>Merkezi diyaframı örten pariyetal yüzeyin ağrısı boyun ve omuzda hissedilebilir. [[K7 s. 1972]] Hastanın gösterdiği yer ile ağrının kaynağı arasındaki farkı nasıl açıklarsınız?</p></div>
<details><summary>Cevap iskeleti</summary><ol><li><b>Kaynağı adlandırın.</b> Pariyetal plevra veya peritondan gelen ağrı keskin olabilir ve organ çevresinden uzağa yansıyabilir. [[K7 s. 1972]]</li>
<li><b>Yansımayı açıklayın.</b> Diyafram merkezinin kutanöz karşılığı C4’tür. [[K7 s. 1973]] Embriyonik gelişim ve visseral-somatik afferentlerin ortak nöronlarda birleşmesi hissedilen yeri açıklar. [[K7 s. 1972]]</li>
<li><b>Birleşme yerini gösterin.</b> Visseral girdinin somatik girdiyle birleştiği başlıca yer lamina V, daha az ölçüde lamina I’dir. [[K7 s. 1981]]</li>
<li><b>Algıya kadar izleyin.</b> İkinci nöronun aksonu ön komissürden geçerek karşı tarafta yükselir, talamustan kortekse uzanan üçüncü nöron ağrının yerini ayırt etmeye katkı verir. [[K7 s. 1982]] [[K7 s. 1984]]</li></ol></details>
<h3>Çizin / Anlatın</h3><p>Bir arka boynuza biri organdan diğeri somatik dokudan gelen iki ok çizin. [[K7 s. 1981]] Birleşme noktasını V ile işaretleyin, ikinci nöronun çaprazını ve karşı talamusa yükselişini gösterin. [[K7 s. 1981–1982]]</p>
<details><summary>Ek soru · Diyaframın periferinde beklentiniz nasıl değişir?</summary><p>Periferik pariyetal yüzeylerin ağrısı göğüs veya üst karın duvarına yansıyabilir. [[K7 s. 1972]]</p></details>
<details><summary>Ek soru · Ağrının yerini göstermekle ondan sıkıntı duymak hangi bağlantılarla ilişkilidir?</summary><p>Lateral talamustan primer somatosensoriyel kortekse iletim yer ayrımına katılırken medial ve intralaminar çekirdeklerden anterior singulata giden lifler muhtemelen duygusal sıkıntıya katkıda bulunur. [[K7 s. 1984]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01a-ozet"><h2>Özet</h2><ul>
<li>Akut ağrı çoğunlukla nosiseptiftir, kronik ağrıda iyileşme süresi aşılır ve mekanizma nosiseptif, nöropatik veya karma olabilir. [[K7 s. 1971]] [[K7 s. 1973]]</li>
<li>Visseral ve somatik girdinin arka boynuzda aynı nörona ulaşması yansıyan ağrıyı açıklar. [[K7 s. 1981]]</li>
<li>Lateral spinotalamik yol yer, şiddet ve süre bilgisini, medial yol ağrının otonom ve duygusal bileşenlerini taşır. [[K7 s. 1982]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="01a"></div>
<nav class="ders-gecis"><a href="#/dersler/agri">← İçindekiler</a><a href="#/dersler/agri/01b">Sonraki: Nosisepsiyon fizyolojisi, kronik ağrı patofizyolojisi ve ağrının değerlendirilmesi →</a></nav></section>`
};
