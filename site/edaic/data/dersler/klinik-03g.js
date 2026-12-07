VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03g-1'] = {
  no: 1, kagit: 'Paper B · Klinik anestezi', kok: 'Konjenital kalp hastalığının sınıflaması ve kronik siyanoz', kaynak: '[[K7 s. 779–781]]',
  onermeler: [
    {t:'Konjenital kalp hastalığı canlı doğumların yaklaşık %5’inde görülür.', d:false, n:'Kitap sıklığın tüm canlı doğumlarda %1’e yaklaştığını belirtir. [[K7 s. 779]]'},
    {t:'Siyanoz tipik olarak sağdan sola şantın sonucudur.', d:true, n:'Oksijenlenmemiş kanın sistemik arteriyel dolaşıma ulaşmasına izin veren anormal intrakardiyak bağlantı siyanoz yapar. [[K7 s. 779]]'},
    {t:'Kompanse eritrositozda hematokrit genellikle %65’in altında sabit kalır.', d:true, n:'Doku oksijenlenmesi normale döner, hematokrit sabittir (genellikle %65’in altında) ve hiperviskozite belirtisi yoktur. [[K7 s. 780]]'},
    {t:'Belirtisiz ve hematokriti %60 olan siyanotik hastada flebotomi önerilir.', d:false, n:'Hiperviskozite belirtisi yoksa ve hematokrit %65’in altındaysa flebotomi genellikle önerilmez. [[K7 s. 780]]'},
    {t:'Siyanotik hastada inme riskini dehidratasyon artırır.', d:true, n:'Dekompanse eritrositozda tromboz, özellikle inme riski vardır; dehidratasyon bu riski ağırlaştırır ve en büyük risk 4 yaşından küçük çocuklardadır. [[K7 s. 780]]'}
  ]
};
VERI.sorular['kl03g-2'] = {
  no: 2, kagit: 'Paper B · Klinik anestezi', kok: 'Ağırlıklı soldan sağa (basit) şantlar', kaynak: '[[K7 s. 783–786]]',
  onermeler: [
    {t:'Qp/Qs oranının 1’den büyük olması genellikle soldan sağa şantı gösterir.', d:true, n:'Oran 1’den küçükse sağdan sola şant, 1 ise şant yokluğu ya da eşit büyüklükte iki yönlü şant düşünülür. [[K7 s. 783–784]]'},
    {t:'Restriktif olmayan şantta akım esas olarak defektin boyutuna bağlıdır.', d:false, n:'Defekte bağlı akım restriktif (küçük) şantın özelliğidir; restriktif olmayan şantta akımı PVR ile SVR arasındaki denge belirler. [[K7 s. 784]]'},
    {t:'Ostium primum ASD’li hastaların çoğunda mitral ön yaprakçıkta yarık bulunur.', d:true, n:'Primum defekt septumun alt kısmında, mitral ve triküspit kapakların üzerindedir; bazı hastalarda triküspit septal yaprakçığı da anormaldir. [[K7 s. 785]]'},
    {t:'Şant soldan sağa ise intravenöz sıvıdaki hava kabarcıkları paradoksal emboli riski taşımaz.', d:false, n:'Akımın yönü ne olursa olsun şant varlığında hava ve partiküller titizlikle uzaklaştırılır; aksi hâlde serebral ya da koroner paradoksal emboli olabilir. [[K7 s. 784]]'},
    {t:'Küçük müsküler VSD’ler çocuklukta kendiliğinden kapanmaz.', d:false, n:'Küçük VSD’ler, özellikle müsküler tipte olanlar, çocuklukta kapanabilir. [[K7 s. 785]]'}
  ]
};
VERI.sorular['kl03g-3'] = {
  no: 3, kagit: 'Paper B · Klinik anestezi', kok: 'Fallot tetralojisi ve tek ventrikül fizyolojisi', kaynak: '[[K7 s. 787–788]]',
  onermeler: [
    {t:'Fallot tetralojisinde infundibüler obstrüksiyon sempatik tonusla artabilir.', d:true, n:'Obstrüksiyon bu nedenle dinamiktir ve çok küçük hastalardaki hipersiyanotik nöbetlerden büyük olasılıkla sorumludur. [[K7 s. 787]]'},
    {t:'Fallot’lu hastada indüksiyonda SVR’yi düşüren ajanlar tercih edilir.', d:false, n:'Hedef intravasküler hacmi ve SVR’yi korumaktır; ketamin SVR’yi koruduğu ya da artırdığı için sık kullanılır. [[K7 s. 788]]'},
    {t:'Sağdan sola şant intravenöz ajanların etkisinin başlamasını hızlandırabilir.', d:true, n:'Aynı şant inhalasyon anesteziklerinin alımını ise yavaşlatır. [[K7 s. 788]]'},
    {t:'Hipersiyanotik nöbette intravenöz sıvı ve 5 mcg/kg fenilefrin kullanılabilir.', d:true, n:'Propranolol gibi β-blokerler de infundibüler spazmı çözmede etkili olabilir. [[K7 s. 788]]'},
    {t:'Fontan dolaşımının başarısı düşük PVR ve düşük sol atriyal basınca bağlıdır.', d:true, n:'Sistemik venöz kan sağ ventrikül yardımı olmadan akciğerden geçtiği için yüksek sistemik venöz basınç da gerekir. [[K7 s. 788]]'}
  ]
};

const KL03G_NAV = [
  ['giris','Sınıflama'], ['hipoksemi','Kronik hipoksemi'], ['risk','Risk ve gruplar'], ['ps','Pulmoner stenoz'],
  ['basit','Basit şantlar'], ['eisenmenger','Eisenmenger'], ['asd','ASD'], ['vsd','VSD'], ['diger','AVSD, PDA, PAPVR'],
  ['karmasik','Karmaşık şantlar'], ['fallot','Fallot'], ['fontan','Triküspit atrezisi'], ['tga','TGA ve trunkus'],
  ['hlhs','HLHS'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
function kl03gSekil(id, baslik, cap, foot) {
  return `<div class="viz kl03g-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl03g_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/03g'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 3 · Ders 03g', baslik: 'Konjenital kalp hastalıkları',
  lede: 'Şant hangi yöne akıyor ve onu ne değiştirir? Fallot’lu, Fontan dolaşımlı ya da Eisenmenger fizyolojili hastada kalp dışı cerrahi planı nasıl kurulur?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${KL03G_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl03g-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03g-giris"><h2>Erişkine ulaşan konjenital kalp hastası</h2>
<p class="intro">Konjenital kalp hastalığı canlı doğumların yaklaşık %1’inde görülür ve düzeltilmiş ya da palyatif cerrahi geçirmiş erişkinlerin sayısı giderek artmaktadır. [[K7 s. 779]]</p>
${kl03gSekil('siniflama','Grup seçin: kalpte mekanizma ve akım','Her grup gerçek biçimli kalp kesitinde canlandırılır: obstrüksiyonda daralan çıkış yolları, soldan sağa şantta sağ kalbe dönen oksijenli kan, sağdan sola şantta aorta karışan oksijensiz kan; çubuklar pulmoner ve sistemik akımı karşılaştırır. [[K7 s. 779–781]]','Şematik; akım çubukları göreli. Erişkine ulaşanlar görünümü tedavisiz erişkinliğe ulaşabilen altı defektin yerini gösterir. [[K7 s. 779]]')}
<p>Bu hastalar kalp dışı cerrahide ve doğumda karşınıza çıkabilir; anesteziden önce orijinal defektin anatomisini ve yapılmış onarımları bilmek şarttır. [[K7 s. 779]] Kitap, karmaşık ve değişken patofizyoloji nedeniyle sınıflamanın güç olduğunu vurgular. [[K7 s. 779]] Tedavisiz erişkinliğe ulaşabilen yaygın defektler: biküspit aort kapağı, aort koarktasyonu, pulmoner kapak stenozu, ostium sekundum ASD, VSD ve PDA. [[K7 s. 779]]</p>
<table class="tbl"><thead><tr><th>Grup</th><th>Lezyonlar</th></tr></thead><tbody>
<tr><td>Çıkış obstrüksiyonu</td><td>Sol ventrikül: aort koarktasyonu, aort stenozu; sağ ventrikül: pulmoner kapak stenozu [[K7 s. 780]]</td></tr>
<tr><td>Soldan sağa şant</td><td>VSD, PDA, ASD, endokardiyal yastık defekti, parsiyel anormal pulmoner venöz dönüş [[K7 s. 780]]</td></tr>
<tr><td>Sağdan sola şant, pulmoner akım azalmış</td><td>Fallot tetralojisi, pulmoner atrezi, triküspit atrezisi [[K7 s. 781]]</td></tr>
<tr><td>Sağdan sola şant, pulmoner akım artmış</td><td>Büyük damar transpozisyonu, trunkus arteriyozus, tek ventrikül, çift çıkışlı sağ ventrikül, total anormal pulmoner venöz dönüş, hipoplastik sol kalp [[K7 s. 781]]</td></tr>
</tbody></table>
<ul><li><b>Siyanoz.</b> Oksijenlenmemiş kanın sistemik arteriyel dolaşıma ulaşmasına izin veren anormal intrakardiyak bağlantının, yani sağdan sola şantın sonucudur. [[K7 s. 779]]</li>
<li><b>Konjestif kalp yetersizliği.</b> Sol ventrikül çıkışını tıkayan ya da pulmoner akımı belirgin artıran defektlerde öne çıkar; ikincisi genellikle oksijenli kanı sağ kalbe döndüren soldan sağa şanttır. [[K7 s. 779]]</li>
<li><b>Belirtisiz anomali.</b> Hastaların bir bölümü yalnız saptanmış bir bulguyla gelir. [[K7 s. 779]]</li></ul>
<p>Sağdan sola şantlar genellikle pulmoner akımı azaltır, ancak bazı karmaşık lezyonlar sağdan sola şanta karşın akımı artırır. [[K7 s. 779–780]] Birçok olguda birden fazla lezyon vardır: transpozisyon, total anormal venöz dönüş ve pulmoner atrezide düzeltmeden önce yaşam PDA, PFO ya da VSD gibi ikinci bir şanta bağlıdır. [[K7 s. 780]] Ameliyat öncesi ekokardiyografi anatomiyi, eşlik eden lezyon ve komplikasyonları, bunların fizyolojik önemini ve yapılmış girişimlerin etkisini ortaya koymada çok değerlidir. [[K7 s. 781]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-hipoksemi"><h2>Kronik hipoksemi: eritrositoz, pıhtılaşma ve böbrek</h2>
<p class="intro">Siyanotik hastada kronik hipoksemi böbrekten eritropoetin salgısını artırır; artan eritrosit kitlesi doku oksijenini normale getirir, ama kan viskozitesi oksijen sunumunu bozacak kadar yükselebilir. [[K7 s. 780]]</p>
${kl03gSekil('eritrositoz','Hematokrit ve belirtilere göre eritrositoz','Hematokriti ve belirtileri değiştirin: şekil tablonun kompanse mi dekompanse mi olduğunu ve flebotomi kararını gösterir. [[K7 s. 780]]','%65 eşiği kitaptandır; viskozite eğrisi şematiktir.')}
<div class="grid2"><div class="card"><h3>Kompanse eritrositoz</h3><p>Doku oksijenlenmesi normale döner, hematokrit sabittir (genellikle %65’in altında) ve hiperviskozite belirtisi yoktur. [[K7 s. 780]]</p></div>
<div class="card"><h3>Dekompanse eritrositoz</h3><p>Denge kurulamaz; hiperviskozite belirtileri vardır ve trombotik komplikasyon, özellikle inme riski taşır. [[K7 s. 780]]</p></div></div>
<ul><li><b>İnme.</b> Dehidratasyon riski ağırlaştırır; en büyük risk 4 yaşından küçük çocuklarda görünür. [[K7 s. 780]] Açlık ve sıvı planında bunu gözetin.</li>
<li><b>Flebotomi.</b> Hiperviskozite belirtisi yoksa ve hematokrit %65’in altındaysa genellikle önerilmez. [[K7 s. 780]]</li>
<li><b>Pıhtılaşma.</b> Trombosit sayısı düşük–normal olma eğilimindedir; pek çok hastada koagülasyon kaskadında kusur bulunur. [[K7 s. 781]]</li>
<li><b>Hiperürisemi.</b> Böbrek hipoperfüzyonuna ikincil artmış ürat geri emiliminden kaynaklanır ve böbrek işlevini giderek bozabilir. [[K7 s. 781]]</li></ul>
<p>Şekli okurken iki ucu ayırın: eritrosit artışı oksijen taşınmasını iyileştirir, ama aşırı artış viskozite yoluyla oksijen sunumunu yeniden bozar. [[K7 s. 780]] Kararı tek başına sayı vermez; belirti varlığı ve hematokritin sabit kalıp kalmadığı birlikte değerlendirilir. [[K7 s. 780]] Siyanotik hastada pıhtılaşma kusurları ile tromboz eğilimi bir arada bulunabilir, bu yüzden ameliyat öncesi değerlendirmede kanama ve tromboz riski birlikte düşünülür. [[K7 s. 780–781]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-risk"><h2>Dört hasta grubu ve perioperatif risk</h2>
<p class="intro">Planı önce hastanın cerrahi öyküsü belirler: tam düzeltilmiş hasta çoğu zaman normal hasta gibidir, ötekilerde defektin patofizyolojisini bilmek gerekir. [[K7 s. 781]]</p>
${kl03gSekil('risk','Sağ kalanlarda altı sorunun yeri','Bir sorun seçin: kalpteki yeri numarayla vurgulanır ve mekanizması canlandırılır; risk tablosunda karşılığı varsa rozetle belirtilir. [[K7 s. 781–782]]','Şematik; aritmi ve endokardit için gösterilen yerler örnektir. Risk tablosu ACC/AHA 2008 kılavuzundan alınmıştır. [[K7 s. 782]]')}
<ol><li>Düzeltici kalp cerrahisi geçirmiş ve başka ameliyat gerekmeyenler: profilaktik antibiyotik dışında yönetim normal hastadaki gibi olabilir. [[K7 s. 781]] <a href="#/dersler/klinik/03f">Endokardit profilaksisi →</a></li>
<li>Yalnız palyatif cerrahi geçirmiş olanlar. [[K7 s. 781]]</li>
<li>Henüz hiç kalp cerrahisi geçirmemiş olanlar. [[K7 s. 781]]</li>
<li>Ameliyat edilemeyen ve kalp nakli bekleyebilenler. [[K7 s. 781]]</li></ol>
<p><b>Cerrahiden sağ kalanlarda sık sorunlar:</b> aritmiler, hipoksemi, pulmoner hipertansiyon, süren şantlar, paradoksal emboli ve bakteriyel endokardit. [[K7 s. 781–782]]</p>
<table class="tbl"><thead><tr><th>Kalp dışı cerrahi riski</th><th>Durumlar</th></tr></thead><tbody>
<tr><td>Yüksek</td><td>Primer ya da sekonder pulmoner hipertansiyon; siyanotik hastalık; NYHA sınıf III–IV; ağır sistemik ventrikül disfonksiyonu (ejeksiyon fraksiyonu %35’in altında); ağır sol kalp obstrüktif lezyonları [[K7 s. 782]]</td></tr>
<tr><td>Orta</td><td>Protez kapak ya da kondüit; intrakardiyak şant; orta sol kalp obstrüksiyonu; orta sistemik ventrikül disfonksiyonu [[K7 s. 782]]</td></tr></tbody></table>
<p>Anestezi açısından defektler obstrüktif lezyonlar, ağırlıklı soldan sağa şantlar ve ağırlıklı sağdan sola şantlar olarak ayrılır. [[K7 s. 782]] Şantlar iki yönlü de olabilir ve belirli koşullarda yön değiştirebilir. [[K7 s. 782]]</p>
<p>Sorun listesi aynı zamanda bir ameliyat öncesi kontrol listesidir: ritim, oksijen satürasyonu, pulmoner basınç, kalan şant ve endokardit profilaksisi gereksinimi tek tek sorgulanır. [[K7 s. 782]] Sağ kalan bir şant varsa paradoksal emboli riski, damar yolu ve sıvı hazırlığını doğrudan etkiler. [[K7 s. 782]] [[K7 s. 784]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-ps"><h2>Obstrüktif lezyon: pulmoner stenoz</h2>
<p class="intro">Pulmoner kapak stenozu sağ ventrikül çıkışını tıkar ve konsantrik sağ ventrikül hipertrofisine yol açar. [[K7 s. 783]]</p>
${kl03gSekil('ps','Pulmoner stenozda anatomi ve anestezi hedefleri','Anatomi görünümünde kubbeleşen kapak, hipertrofik sağ ventrikül, poststenotik genişleme ve sağ ventrikül–pulmoner arter basınç farkı; hedef görünümünde kalp hızı, ön yük ve PVR göstergeleri. [[K7 s. 783]]','Şematik; basınç çubukları göreli, yalnız 60–80 mm Hg eşiği kitaptandır.')}
<ul><li><b>Seyir.</b> Ağır obstrüksiyon yenidoğan döneminde ortaya çıkar, hafif dereceler erişkinliğe kadar fark edilmeyebilir. [[K7 s. 783]]</li>
<li><b>Kapak.</b> Genellikle deformedir, biküspit ya da trikuspittir; yaprakçıklar kısmen yapışıktır ve ekokardiyografide sistolik kubbeleşme gösterir. [[K7 s. 783]] Pulmoner arterde sıklıkla poststenotik genişleme vardır. [[K7 s. 783]]</li>
<li><b>Belirti.</b> Sağ kalp yetersizliği tablosudur: sınırlı pulmoner akım ve dokulardaki artmış oksijen ekstraksiyonu nedeniyle eforla yorgunluk, dispne ve periferik siyanoz gelişir. [[K7 s. 783]]</li>
<li><b>Ağır stenoz.</b> Kapak gradyanı yaşa göre 60–80 mm Hg’yi aşar; PFO ya da ASD varsa sağdan sola şant da oluşabilir. [[K7 s. 783]]</li>
<li><b>Tedavi.</b> Belirtili hastaların çoğunda ilk seçenek perkütan balon valvüloplastidir. [[K7 s. 783]]</li></ul>
<p>Kalp debisi yüksek kalp hızına çok bağımlıdır, ama aşırı taşikardi ventrikül dolumunu bozar. [[K7 s. 783]] Bu yüzden kalp hızı normal ya da hafif yüksek tutulur, ön yük artırılır, hipoksemi ve hiperkarbi gibi PVR’yi yükselten etkenlerden kaçınılır. [[K7 s. 783]] Sol çıkış obstrüksiyonlarından aort stenozu kapak dersinde işlenir. <a href="#/dersler/klinik/03f">Aort stenozu →</a></p></section>

<section class="wrap blk ders-sec" id="kl03g-basit"><h2>Basit şantlar: Qp/Qs ve SVR–PVR dengesi</h2>
<p class="intro">Basit şant sağ ve sol kalp arasındaki izole anormal bağlantıdır; sol taraftaki basınç normalde yüksek olduğundan kan soldan sağa akar ve sağ kalp ile akciğerden geçen akım artar. [[K7 s. 783]]</p>
${kl03gSekil('denge','Defekt büyüklüğü ve SVR/PVR oranı','Defekt küçükken akım yalnız açıklığa bağlıdır ve terazi devre dışıdır; büyük defektte SVR/PVR oranı kaydırıldıkça VSD’deki okun yönü, pulmoner akım ve Qp/Qs değişir. [[K7 s. 783–784]]','Qp/Qs değerleri şematiktir; kitap yalnız 1’e göre yönü tanımlar.')}
<p>Bağlantının büyüklüğüne ve yerine göre sağ ventrikül de sol taraf basınçlarına maruz kalır ve hem basınç hem hacim yükü oluşur. [[K7 s. 783]] Sağ ventrikül ardyükü normalde sol ventrikülün %5’i kadar olduğundan küçük bir soldan sağa basınç farkı bile pulmoner akımı çok artırır. [[K7 s. 783]]</p>
<table class="tbl"><thead><tr><th>Qp/Qs</th><th>Anlamı</th></tr></thead><tbody>
<tr><td>&gt; 1</td><td>Genellikle soldan sağa şant [[K7 s. 783]]</td></tr><tr><td>&lt; 1</td><td>Sağdan sola şant [[K7 s. 783]]</td></tr>
<tr><td>= 1</td><td>Şant yok ya da zıt yönde eşit büyüklükte iki yönlü şant [[K7 s. 783–784]]</td></tr></tbody></table>
<ul><li><b>Restriktif şant.</b> Bağlantı küçükse akım esas olarak açıklığın büyüklüğüne bağlıdır. [[K7 s. 784]]</li>
<li><b>Restriktif olmayan şant.</b> Bağlantı büyükse akımı PVR ile SVR arasındaki denge belirler: SVR’nin PVR’ye göre artması soldan sağa, PVR’nin SVR’ye göre artması sağdan sola şantı kolaylaştırır. [[K7 s. 784]]</li>
<li><b>Ortak odacık.</b> Tek atriyum, tek ventrikül ve trunkus arteriyozus en uç restriktif olmayan şanttır; akım iki yönlüdür ve tümüyle ventrikül ardyüklerinin göreli değişimine bağlıdır. [[K7 s. 784]]</li></ul>
<p>Şekilde önce defekti küçültün: ok yönü ve büyüklüğü SVR/PVR oranından bağımsızlaşır, çünkü akımı açıklık sınırlar. [[K7 s. 784]] Defekti büyütüp SVR’yi artırdığınızda soldan sağa ok kalınlaşır ve Qp/Qs 1’in üstüne çıkar; PVR’yi artırdığınızda ok incelir, sonunda tersine döner ve oran 1’in altına iner. [[K7 s. 783–784]] Anestezide SVR ve PVR’yi değiştiren her girişim bu nedenle şantı da değiştirir. [[K7 s. 784]]</p>
<p class="note"><b>Güvenlik.</b> Akımın yönü ne olursa olsun şant varsa intravenöz sıvılardan hava kabarcıkları ve partiküller titizlikle uzaklaştırılır; aksi hâlde serebral ya da koroner dolaşıma paradoksal emboli olabilir. [[K7 s. 784]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-eisenmenger"><h2>Artan pulmoner akımın sonuçları ve Eisenmenger</h2>
<p class="intro">Büyük soldan sağa şant önce akciğeri ıslatır, yıllar içinde de PVR’yi geri dönüşsüz yükselterek şantı tersine çevirebilir. [[K7 s. 784]]</p>
${kl03gSekil('eisenmenger','Yıllar içinde şantın tersine dönüşü','Adımları ilerletin: VSD’den artan akım akciğerde konjesyon ve bronş basısı yapar, arteriyol duvarı kalınlaşıp PVR yükselir, sağ basınç sol basıncı geçince ok tersine döner. [[K7 s. 784]]','Zaman ekseni ve basınç çubukları şematiktir; kitap “birkaç yıl” der.')}
<ul><li><b>Akciğer suyu.</b> Pulmoner damar konjesyonu ve ekstravasküler akciğer suyu artışı gaz alışverişini bozar, kompliyansı azaltır ve solunum işini artırır. [[K7 s. 784]]</li>
<li><b>Bronş basısı.</b> Genişleyen sol atriyum sol ana bronşa, gerilen pulmoner damarlar daha küçük bronşlara bası yapar. [[K7 s. 784]]</li>
<li><b>Eisenmenger sendromu.</b> Kronik artmış akım PVR’yi geri dönüşsüz yükseltir, sağ ventrikül hipertrofiye olur ve sağ basınçlar giderek artar. [[K7 s. 784]] İleri hastalıkta sağ kalp basıncı sol kalbi aşar ve şant sağdan sola döner. [[K7 s. 784]]</li></ul>
<p>Bu dönüşüm kitapta birkaç lezyon için ayrıca vurgulanır: büyük VSD bu nedenle Eisenmenger gelişmeden kapatılır, AV septal defektte ve tedavisiz trunkusta da pulmoner hipertansiyon arttıkça siyanozla Eisenmenger fizyolojisi ortaya çıkar. [[K7 s. 785–786]] [[K7 s. 789]] Pulmoner hipertansiyon kalp dışı cerrahide yüksek risk ölçütüdür. [[K7 s. 782]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-asd"><h2>Atriyal septal defektler</h2>
<p class="intro">Ostium sekundum ASD en sık tiptir ve genellikle fossa ovalis bölgesinde izole bir lezyondur. [[K7 s. 784]]</p>
${kl03gSekil('asd','ASD tipini seçin','Açılmış sağ atriyumda septum yüzü: seçilen defekt yerinde vurgulanır, soldan sağa akım canlandırılır; yan panel eşlik eden anomaliyi çizer. [[K7 s. 784–785]]','Sağ atriyumdan bakış, şematik.')}
<ul><li><b>Sekundum.</b> Bazen parsiyel anormal pulmoner venöz dönüş eşlik eder, en sık sağ üst pulmoner ven; tek ya da çok sayıda (fenestre) açıklık olabilir. [[K7 s. 784]]</li>
<li><b>Sinüs venozus.</b> Daha seyrek görülür ve genellikle başka anomalilerle birliktedir; septumun üst kısmında, superior vena kavaya yakındır ve sağ pulmoner venlerden biri ya da birkaçı sıklıkla superior vena kavaya açılır. [[K7 s. 784–785]]</li>
<li><b>Primum.</b> Septumun alt kısmında, mitral ve triküspit kapakların üzerindedir; çoğu hastada mitral ön yaprakçıkta yarık, bazılarında anormal triküspit septal yaprakçığı vardır. [[K7 s. 785]] Şant sıklıkla büyüktür ve belirgin mitral yetersizliği gelişebilir. [[K7 s. 785]]</li></ul>
<p>ASD’li çocukların çoğu az belirtilidir, bazılarında tekrarlayan akciğer enfeksiyonları olur; konjestif kalp yetersizliği ve pulmoner hipertansiyon erişkinlerde daha sıktır. [[K7 s. 785]] Kalp yetersizliği yoksa inhalasyon ve intravenöz ajanlara yanıt belirgin değişmez. [[K7 s. 785]] SVR’de büyük artıştan kaçınılır, çünkü soldan sağa şantı artırabilir. [[K7 s. 785]]</p>
<p>Şekildeki üç yerin klinik farkı eşlik eden anomalidir: sekundumda pulmoner venin sağ atriyuma dönüşü, sinüs venozusta sağ pulmoner venlerin superior vena kavaya açılması, primumda AV kapak yetersizliği akla gelir. [[K7 s. 784–785]] Bu yüzden ekokardiyografi raporunda yalnız defektin tipine değil, venlerin ve kapakların durumuna da bakın. [[K7 s. 781]] [[K7 s. 785]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-vsd"><h2>Ventriküler septal defektler</h2>
<p class="intro">VSD sık bir defekttir ve konjenital kalp hastalıklarının %25–35’ine kadarını oluşturur. [[K7 s. 785]]</p>
${kl03gSekil('vsd','VSD yerini ve büyüklüğünü seçin','Serbest duvarı kaldırılmış sağ ventrikülde septum yüzü: seçilen defekt yerinde vurgulanır, soldan sağa jet büyüklükle değişir; panel izlem ya da cerrahi kararını gösterir. [[K7 s. 785–786]]','Sağ ventrikülden bakış, şematik.')}
${kl03gSekil('vsd_res','Sağ ventrikülden VSD yerleşim bölgeleri','Triküspit kapağa ve kristaya göre dört VSD bölgesi. [[K7 s. 785]]','')}
<ul><li><b>Membranöz (infrakristal).</b> En sık tiptir; arka konumda, triküspit septal yaprakçığının önündedir. [[K7 s. 785]]</li>
<li><b>Müsküler.</b> İkinci sıklıktadır; septumun orta ya da apikal kısmında tek ya da İsviçre peyniri gibi çok sayıda açıklık olabilir. [[K7 s. 785]]</li>
<li><b>Subpulmoner (suprakristal).</b> Sağ koroner kapakçık defekte prolabe olabildiğinden sıklıkla aort yetersizliği eşlik eder. [[K7 s. 785]]</li>
<li><b>İnlet.</b> Gelişim ve yer bakımından genellikle AV septal defektlere benzer. [[K7 s. 785]]</li></ul>
<p>İşlevsel bozukluğu defektin büyüklüğü, PVR ve eşlik eden anomaliler belirler. [[K7 s. 785]] Küçük VSD’ler, özellikle müsküler olanlar, çocuklukta kapanabilir; restriktif defektlerde şant küçüktür. [[K7 s. 785]] Küçük VSD medikal tedavi edilir ve sağ ventrikül hipertrofisi için EKG ile, ayrıca ekokardiyografiyle izlenir. [[K7 s. 785]] Büyük VSD pulmoner damar hastalığı ve Eisenmenger fizyolojisi gelişmeden cerrahi olarak kapatılır. [[K7 s. 785–786]]</p>
<p>Kalp yetersizliği yoksa anestezik yanıtlar belirgin değişmez ve SVR artışı soldan sağa şantı artırır. [[K7 s. 786]] Sağdan sola şant varsa PVR’de ani artış ya da SVR’de ani düşüş iyi tolere edilmez. [[K7 s. 786]]</p>
<p>Şekilde suprakristal yeri seçtiğinizde aort kapağının hemen altında olduğunu görürsünüz; sağ koroner kapakçığın bu açıklığa sarkması aort yetersizliğini açıklar. [[K7 s. 785]] İnlet defekt ise AV kapaklara komşudur ve sonraki bölümdeki AV septal defektle aynı gelişim kökenini paylaşır. [[K7 s. 785–786]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-diger"><h2>AV septal defekt, PDA ve kısmi anormal venöz dönüş</h2>
<p class="intro">Bu üç lezyon da ağırlıklı soldan sağa şant yapar; farkları bağlantının yeri ve seyridir. [[K7 s. 786]]</p>
${kl03gSekil('diger','Lezyonu seçin','Seçilen lezyonun bağlantı yeri kalp kesitinde vurgulanır ve şant akımı canlandırılır. [[K7 s. 786]]','Şematik.')}
<table class="tbl"><thead><tr><th>Lezyon</th><th>Anatomi</th><th>Seyir ve anestezi</th></tr></thead><tbody>
<tr><td>AV septal (endokardiyal yastık, AV kanal) defekt</td><td>Bitişik atriyal ve ventriküler septal defekt, sıklıkla çok anormal AV kapaklar; Down sendromunda sıktır [[K7 s. 786]]</td><td>İki düzeyde büyük şant; mitral ve triküspit yetersizliği ventrikül hacim yükünü artırır; şant önce soldan sağadır, pulmoner hipertansiyon arttıkça belirgin siyanozla Eisenmenger gelişir [[K7 s. 786]]</td></tr>
<tr><td>Patent duktus arteriyozus</td><td>Ana pulmoner arter ile aort arasındaki bağlantının sürmesi; restriktif ya da restriktif olmayan şant [[K7 s. 786]]</td><td>Prematürelerde kardiyopulmoner kötüleşmenin sık nedenidir; bazen ileri yaşta ortaya çıkar ve torakoskopik düzeltilebilir; hedefler ASD ve VSD’deki gibidir [[K7 s. 786]]</td></tr>
<tr><td>Parsiyel anormal venöz dönüş</td><td>Bir ya da daha çok pulmoner ven, genellikle sağ akciğerden, sağ atriyuma, superior ya da inferior vena kavaya veya koroner sinüse açılır [[K7 s. 786]]</td><td>Değişken soldan sağa şant; seyir ve prognoz genellikle mükemmeldir, sekundum ASD’ye benzer [[K7 s. 786]]</td></tr></tbody></table>
<p class="note"><b>Acil durum.</b> Obstrüktif total anormal pulmoner venöz dönüş doğumdan hemen sonra acil cerrahiyle düzeltilir. [[K7 s. 786]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-karmasik"><h2>Karmaşık şantlar: obstrüksiyon şantı sabitler</h2>
<p class="intro">Bu gruptaki lezyonlar (bazılarına karışım lezyonu denir) çoğu kez hem ventrikül çıkış obstrüksiyonu hem şant yapar; obstrüksiyon akımı tıkanmamış tarafa yöneltir. [[K7 s. 787]]</p>
${kl03gSekil('karmasik','Obstrüksiyonun derecesini artırın','Sol kalp kesitinde VSD’den aorta geçen oksijensiz akım, sağdaki eğride şantın SVR/PVR oranına göre değişimi görülür: obstrüksiyon arttıkça sabit kısım (sarı alan) büyür, eğri yataylaşır; atrezide şant tümüyle sabitlenir ve PDA gerekir. [[K7 s. 787]]','Şematik; eğrinin sayısal değeri yoktur.')}
<ul><li><b>Hafif obstrüksiyon.</b> Şantın miktarını SVR/PVR oranı etkiler. [[K7 s. 787]]</li>
<li><b>Artan obstrüksiyon.</b> Şantın yönünü ve büyüklüğünü giderek sabitler. [[K7 s. 787]]</li>
<li><b>Atrezi.</b> Herhangi bir kapağın atrezisi obstrüksiyonun en uç biçimidir; şant atrezik kapağın proksimalinde oluşur ve tümüyle sabittir. [[K7 s. 787]] Yaşam, kanın ters yönde aktığı distal bir şanta (genellikle PDA, PFO, ASD ya da VSD) bağlıdır. [[K7 s. 787]]</li></ul>
<p>Bu defektler pulmoner akımı artıranlar ve azaltanlar olarak da ayrılır; listesi sınıflama tablosundadır. [[K7 s. 787]] Fallot’ta şantın hem sabit hem değişken kısmı olması, triküspit atrezisi ve hipoplastik sol kalpte yaşamın foramen ovale ya da duktusa bağlı olması bu ilkenin örnekleridir. [[K7 s. 787–788]] [[K7 s. 790]]</p>
<table class="tbl"><caption>Kitapta anestezi hedefi verilen lezyonlar</caption><thead><tr><th>Lezyon</th><th>Hedef</th></tr></thead><tbody>
<tr><td>Pulmoner stenoz</td><td>Kalp hızı normal ya da hafif yüksek, ön yük artırılmış, PVR artışı (hipoksemi, hiperkarbi) yok [[K7 s. 783]]</td></tr>
<tr><td>ASD, VSD, PDA</td><td>Kalp yetersizliği yoksa ajanlara yanıt değişmez; SVR’de büyük artıştan kaçınılır [[K7 s. 785–786]]</td></tr>
<tr><td>Sağdan sola şantlı VSD</td><td>PVR’de ani artış ve SVR’de ani düşüşten kaçınılır [[K7 s. 786]]</td></tr>
<tr><td>Fallot tetralojisi</td><td>Hacim ve SVR korunur, PVR artışından kaçınılır [[K7 s. 788]]</td></tr>
<tr><td>Fontan ya da Glenn</td><td>Yüksek sistemik venöz basınç, düşük PVR, düşük sol atriyal basınç [[K7 s. 788]]</td></tr></tbody></table></section>

<section class="wrap blk ders-sec" id="kl03g-fallot"><h2>Fallot tetralojisi</h2>
<p class="intro">Klasik tabloda sağ ventrikül çıkış obstrüksiyonu, sağ ventrikül hipertrofisi ve ata biner aortla birlikte VSD bulunur. [[K7 s. 787]]</p>
${kl03gSekil('fallot','Fallot’ta anatomiden nöbet tedavisine','Adımlar ata binen aortlu kalp kesitinde anatomiyi, sabit ve değişken şantı, dinamik infundibüler daralmayı, iki cerrahi yolu, anestezi hedeflerini ve hipersiyanotik nöbet tedavisini canlandırır. [[K7 s. 787–788]]','Şematik kalp; ilaç dozu kitaptandır.')}
${kl03gSekil('fallot_res','Fallot tetralojisinde dört anatomik bileşen','Daralan infundibulum, VSD, ata binen aort ve hipertrofik sağ ventrikül. [[K7 s. 787]]','')}
<ul><li><b>Obstrüksiyon.</b> Çoğu hastada subpulmonik kasın (krista ventrikülaris) hipertrofisine bağlı infundibüler stenozdur; en az %20–25’inde pulmoner stenoz, küçük bir kısmında supravalvüler obstrüksiyon da vardır. [[K7 s. 787]] Pulmoner kapak sıklıkla biküspit, daha seyrek atreziktir. [[K7 s. 787]]</li>
<li><b>Dinamik bileşen.</b> İnfundibüler obstrüksiyon sempatik tonusla artabilir ve çok küçük hastalardaki hipersiyanotik nöbetlerden büyük olasılıkla sorumludur. [[K7 s. 787]]</li>
<li><b>Şant.</b> Aorta hem oksijensiz sağ ventrikül kanı hem oksijenli sol ventrikül kanı atılır. [[K7 s. 787]] Sabit kısmı obstrüksiyonun ağırlığı, değişken kısmı SVR ve PVR belirler. [[K7 s. 787]]</li></ul>
<p>Cerrahide ya palyatif sistemik–pulmoner şant ya da tam düzeltme yapılır. [[K7 s. 787]] Palyasyonda pulmoner akımı artırmak için en sık modifiye Blalock–Thomas–Taussig (BTT) şantı kullanılır: sentetik greft bir subklavyen arterle aynı taraftaki pulmoner arter arasına bağlanır. [[K7 s. 787–788]] Tam düzeltmede VSD kapatılır, obstrükte infundibüler kas çıkarılır, gerekiyorsa pulmoner valvülotomi ya da valvüloplasti yapılır. [[K7 s. 788]]</p>
<div class="grid2"><div class="card"><h3>Anestezi hedefleri</h3><ul><li>İntravasküler hacmi ve SVR’yi koruyun. [[K7 s. 788]]</li><li>Asidoz ya da aşırı hava yolu basıncı gibi PVR’yi artıran etkenlerden kaçının. [[K7 s. 788]]</li><li>Histamin salgılatan kas gevşeticilerden kaçının. [[K7 s. 788]]</li></ul></div>
<div class="card"><h3>İndüksiyon</h3><ul><li>Ketamin (intramüsküler ya da intravenöz) SVR’yi koruduğu ya da artırdığı, şantı ağırlaştırmadığı için sık kullanılır. [[K7 s. 788]]</li><li>Daha hafif şantlı hastalar inhalasyon indüksiyonunu genellikle tolere eder. [[K7 s. 788]]</li><li>Sağdan sola şant inhalasyon ajanlarının alımını yavaşlatır, intravenöz ajanların etkisini hızlandırabilir; indüksiyondan sonra oksijenlenme sıklıkla düzelir. [[K7 s. 788]]</li></ul></div></div>
<p>Gerekçe basit şantlardaki dengedir: SVR’nin PVR’ye göre artması akımı soldan sağa iter, bu yüzden SVR’yi koruyan ketamin şantı ağırlaştırmaz; asidoz ya da yüksek hava yolu basıncıyla PVR artarsa oksijensiz kan aorta daha çok kaçar. [[K7 s. 784]] [[K7 s. 788]]</p>
<p class="note"><b>Hipersiyanotik nöbet.</b> İntravenöz sıvı ve fenilefrin (5 mcg/kg) ile tedavi edilir; propranolol gibi β-blokerler de infundibüler spazmı çözmede etkili olabilir. [[K7 s. 788]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-fontan"><h2>Triküspit atrezisi ve Fontan dolaşımı</h2>
<p class="intro">Triküspit atrezisinde kan sağ atriyumdan yalnız PFO ya da ASD yoluyla çıkabilir; sol ventrikülden akciğere ulaşması için de PDA ya da VSD gerekir. [[K7 s. 788]]</p>
${kl03gSekil('fontan','Doğumdan Fontan’a tedavi basamakları','Basamaklar ilerledikçe pulmoner akımın kaynağı duktustan şanta, sonra doğrudan sistemik venlere geçer; son adımda pasif akımı sağlayan basınç farkı çizilir. [[K7 s. 788]]','Şematik; basınç sütunları göreli, aşamaların yaşları kitapta verilmez.')}
${kl03gSekil('fontan_res','Modifiye ekstrakardiyak Fontan bağlantıları','Sağ ventrikül pompası olmadan SVK ve İVK akımının doğrudan pulmoner arterlere yönlendirilmesi. [[K7 s. 788]]','')}
<ol><li><b>Doğum.</b> Siyanoz genellikle doğumda belirgindir ve ağırlığı sağlanan pulmoner akıma bağlıdır. [[K7 s. 788]] Erken yaşam duktusu açık tutan prostaglandin E1 infüzyonuna bağlıdır; perkütan balon atriyal septostomi eklenebilir. [[K7 s. 788]]</li>
<li><b>Ağır siyanoz.</b> Erken dönemde modifiye BTT şantı gerekir. [[K7 s. 788]]</li>
<li><b>Glenn.</b> Bazı merkezlerde Fontan’dan önce ya da onun yerine superior vena kavadan ana pulmoner artere iki yönlü Glenn şantı yapılır. [[K7 s. 788]]</li>
<li><b>Fontan.</b> Tercih edilen cerrahi modifiye Fontan’dır: sistemik venöz dönüş pulmoner dolaşıma yöneltilir. [[K7 s. 788]]</li></ol>
<p>Her iki girişimde sistemik venöz kan sağ ventrikül yardımı olmadan akciğerden sol atriyuma akar. [[K7 s. 788]] Başarı yüksek sistemik venöz basınca, düşük PVR’ye ve düşük sol atriyal basınca bağlıdır. [[K7 s. 788]] Başarısız Fontan’da kalp nakli gerekebilir. [[K7 s. 788]]</p>
<p>Akımı iten bir ventrikül olmadığı için kan yalnız sistemik venlerle sol atriyum arasındaki basınç farkıyla akciğerden geçer; PVR’yi artıran ya da sol atriyal basıncı yükselten her etken bu farkı daraltır. [[K7 s. 788]] Hipoksemi, hiperkarbi ve asidoz PVR’yi artıran etkenlerdir. [[K7 s. 783]] [[K7 s. 788]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-tga"><h2>Büyük arter transpozisyonu ve trunkus arteriyozus</h2>
<p class="intro">Transpozisyonda venöz dönüş olağan atriyumlara gelir, ama aort sağ ventrikülden, pulmoner arter sol ventrikülden çıkar: oksijensiz kan sistemik dolaşıma, oksijenli kan akciğere geri döner. [[K7 s. 789]]</p>
${kl03gSekil('tga','Dolaşımı ve onarımı seçin','Her seçenekte oksijenli ve oksijensiz kanın yolu iki renkle akar; onarımlarda bağlantının nasıl değiştiği, trunkusta PVR’nin zamanla seyri gösterilir. [[K7 s. 789]]','Şematik; PVR eğrisi sayısal değildir.')}
<ul><li><b>Karışım.</b> Yaşam yalnız foramen ovale ve PDA üzerinden karışımla mümkündür; VSD karışımı artırır ve hipoksemiyi azaltır. [[K7 s. 789]] Genellikle prostaglandin E1 infüzyonu gerekir. [[K7 s. 789]]</li>
<li><b>Arteriyel switch.</b> Aort kesilip sol ventriküle, pulmoner arter kesilip sağ ventriküle bağlanır; koroner arterler eski pulmoner arter köküne yeniden yerleştirilir, varsa VSD kapatılır. [[K7 s. 789]]</li>
<li><b>Atriyal switch (Senning).</b> Arteriyel switch mümkün değilse daha seyrek yapılır: atriyum duvarından atriyum içi bir baffle oluşturulur, pulmoner venöz kan bir ASD üzerinden sağ ventriküle geçer ve sistemik dolaşıma atılır. [[K7 s. 789]]</li>
<li><b>TGA + VSD + pulmoner stenoz.</b> Fallot’u taklit eder, ama obstrüksiyon sol ventrikül çıkışındadır. [[K7 s. 789]] Rastelli girişiminde VSD yamayla kapatılarak sol ventrikül çıkışı aorta yöneltilir, proksimal pulmoner arter bağlanır ve sağ ventrikül pulmoner artere kapaklı kondüitle bağlanır. [[K7 s. 789]]</li></ul>
<p>İki dolaşım paralel çalıştığı için karışım noktası kapanırsa oksijenli kan sistemik dolaşıma geçemez; prostaglandin E1 bu yüzden duktusu açık tutmak için verilir. [[K7 s. 788–789]] Arteriyel switch anatomik düzeltmedir, Senning ise kanı atriyum düzeyinde yeniden yönlendirir ve sağ ventrikülü sistemik ventrikül olarak bırakır. [[K7 s. 789]]</p>
<p><b>Trunkus arteriyozus.</b> Tek bir arteriyel gövde hem pulmoner hem sistemik dolaşımı besler; gövde her zaman bir VSD’nin üzerine bindiği için iki ventrikül de ona atar. [[K7 s. 789]] Doğumdan sonra PVR düştükçe pulmoner akım çok artar ve kalp yetersizliği gelişir; tedavi edilmezse PVR yükselir, siyanoz yeniden ortaya çıkar ve Eisenmenger fizyolojisi gelişir. [[K7 s. 789]] Düzeltmede VSD kapatılır, pulmoner arter gövdeden ayrılır ve sağ ventrikül pulmoner artere kondüitle bağlanır (Rastelli onarımı). [[K7 s. 789]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-hlhs"><h2>Hipoplastik sol kalp sendromu</h2>
<p class="intro">Bu sendromda aort kapağı atreziktir ve sol ventrikül belirgin gelişmemiştir; sağ ventrikül hem sistemik hem pulmoner dolaşımın ana pompasıdır. [[K7 s. 790]]</p>
${kl03gSekil('hlhs','Anatomi, Norwood ve hibrit yaklaşım','Seçenekler doğal anatomiyi, Norwood onarımını ve hibrit palyasyonu karşılaştırır; aorta giden akımın kaynağı her görünümde canlandırılır. [[K7 s. 790]]','Şematik.')}
<p>Sağ ventrikül pulmoner artere normal atar; aorta giren akımın tamamı ya da tamamına yakını genellikle PDA’dan gelir. [[K7 s. 790]] Cerrahi seçenekler Norwood onarımı ve hibrit palyasyondur. [[K7 s. 790]]</p>
<div class="grid2"><div class="card"><h3>Norwood</h3><p>Hipoplastik aort ile ana pulmoner arterden yeni bir aort oluşturulur, pulmoner akım BTT şantıyla sağlanır ve sağ ventrikül sistemik pompa olur. [[K7 s. 790]]</p></div>
<div class="card"><h3>Hibrit</h3><p>Pulmoner akımı azaltmak için pulmoner arterlere bant uygulanır, sistemik akımı sağlamak için PDA’ya stent yerleştirilir. [[K7 s. 790]]</p></div></div>
<p>İki yaklaşımda da sağ ventrikül sistemik pompa olarak kalır. [[K7 s. 790]] Norwood’da sistemik akım yeni aortla, pulmoner akım şantla sağlanır; hibritte sistemik akım stentli duktusa bağlı kalır, aşırı pulmoner akım ise bantla sınırlanır. [[K7 s. 790]]</p></section>

<section class="wrap blk ders-sec" id="kl03g-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03g-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03g-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03g-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03g-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Yalnız palyatif cerrahi geçirmiş Fallot tetralojili küçük bir çocuk kalp dışı acil cerrahi için geliyor. [[K7 s. 781]] İndüksiyondan sonra satürasyon hızla düşüyor. [[K7 s. 787–788]] Hangi fizyolojiyi düşünürsünüz, indüksiyonu nasıl planlardınız ve nöbeti nasıl tedavi edersiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Hastayı palyatif cerrahi grubunda değerlendirir, siyanotik hastalığı yüksek risk sayar; orijinal anatomiyi, onarımı ve ekokardiyografiyi gözden geçiririm. [[K7 s. 779]] [[K7 s. 781–782]]</li>
<li>Hematokriti, hiperviskozite belirtilerini, trombositleri ve pıhtılaşmayı değerlendirir, dehidratasyonu önlerim. [[K7 s. 780–781]] Hatlardan havayı ve partikülleri titizlikle uzaklaştırırım. [[K7 s. 784]]</li>
<li>Şantın sabit kısmını obstrüksiyonun, değişken kısmını SVR ve PVR’nin belirlediğini anlatırım; hedefim hacmi ve SVR’yi korumak, asidoz ve aşırı hava yolu basıncından kaçınmaktır. [[K7 s. 787–788]]</li>
<li>İndüksiyonda intramüsküler ya da intravenöz ketamin seçer, histamin salgılatan gevşeticiden kaçınırım; inhalasyon ajanının alımının yavaşlayacağını, intravenöz ajanların hızlı etkileyebileceğini bilirim. [[K7 s. 788]]</li>
<li>Hipersiyanotik nöbette intravenöz sıvı ve 5 mcg/kg fenilefrin veririm; infundibüler spazm için propranolol gibi bir β-bloker düşünürüm. [[K7 s. 788]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Fallot anatomisini çizip sağdan sola şantın sabit ve değişken kısımlarını gösterin; ardından SVR/PVR oranının restriktif olmayan şantta akım yönünü nasıl değiştirdiğini anlatın. [[K7 s. 784]] [[K7 s. 787]]</div>
<h3>Ek sorular</h3><ul><li>Qp/Qs oranı neyi gösterir, 1’e eşit olması ne anlama gelir?</li><li>Eisenmenger sendromu nasıl gelişir?</li><li>Fontan dolaşımlı hastada hangi üç koşulu korursunuz?</li><li>Transpozisyonda yenidoğanın yaşamını ne sağlar, arteriyel switch neleri içerir?</li><li>Hipoplastik sol kalpte Norwood ile hibrit yaklaşım nasıl ayrılır?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03g-ozet"><h2>Özet</h2><ul class="ozet">
<li>Sıklık canlı doğumlarda yaklaşık %1’dir; siyanoz sağdan sola şantı, kalp yetersizliği sol çıkış obstrüksiyonunu ya da büyük soldan sağa şantı düşündürür. [[K7 s. 779]]</li>
<li>Kompanse eritrositozda hematokrit genellikle %65’in altındadır; belirti yoksa ve hematokrit %65’in altındaysa flebotomi genellikle önerilmez; dehidratasyon inme riskini artırır. [[K7 s. 780]]</li>
<li>Pulmoner hipertansiyon, siyanoz, NYHA III–IV, EF %35’in altı ve ağır sol obstrüksiyon yüksek risktir. [[K7 s. 782]]</li>
<li>Restriktif olmayan şantta SVR artışı soldan sağa, PVR artışı sağdan sola akımı artırır; her şantta hava embolisi önlenir. [[K7 s. 784]]</li>
<li>Fallot’ta SVR ve hacim korunur, ketamin sık seçilir; nöbette sıvı ve 5 mcg/kg fenilefrin verilir. [[K7 s. 788]]</li>
<li>Fontan dolaşımı yüksek sistemik venöz basınç, düşük PVR ve düşük sol atriyal basınç ister. [[K7 s. 788]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03g"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/03f">← Aort ve triküspit kapak hastalıkları, endokardit profilaksisi ve antikoagülasyon</a><a href="#/dersler/klinik/03h">Sonraki: Kalp nakilli hastada anestezi ve perioperatif senkop değerlendirmesi →</a></nav></section>`
};
