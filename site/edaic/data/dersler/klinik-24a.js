VERI.sorular = VERI.sorular || {};
VERI.sorular['kl24a-1'] = {
  no: 1, kok: 'ERAS programlarının sonuçlarını değerlendirin.', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 2093–2099]]',
  onermeler: [
    {t:'Taburculuk tarihi hastanın işlevsel iyileşmesini doğrudan ölçer.', d:false, n:'Yatış süresini idari kararlar ve bakımın organizasyonu da belirler. [[K7 s. 2098]]'},
    {t:'Tek başına sınırlı yarar sağlayan girişimlerin etkileri birlikte güçlenebilir.', d:true, n:'Marjinal kazanımların birikimi, eşgüdümlü bakımın dayanağıdır. [[K7 s. 2096]]'},
    {t:'Perioperatif cerrahi ev modeli hasta servisten çıktığında sona erer.', d:false, n:'Model tam iyileşme sonrasında bakımın birinci basamağa devrine kadar sürer. [[K7 s. 2093]]'},
    {t:'Yeniden yatış sıklığı programın başarısını izlemekte kullanılabilir.', d:true, n:'Yeniden yatışla birlikte komplikasyonların sıklığı ve şiddeti izlenir. [[K7 s. 2098]]'},
    {t:'ERAS ile onkolojik sonuçların düzeldiği kesinleşmiştir.', d:false, n:'Veriler olası bir yarara işaret eder. [[K7 s. 2098]]'},
  ],
};
VERI.sorular['kl24a-2'] = {
  no: 2, kok: 'Ameliyat öncesi görüşmede hangi ifadeler geçerlidir?', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 2099–2102]]',
  onermeler: [
    {t:'Beta bloker kullanan hastanın tedavisi perioperatif dönemde sürdürülmelidir.', d:true, n:'Öneri hâlihazırda beta bloker alan hastalar içindir. [[K7 s. 2101]]'},
    {t:'Perioperatif dönemde statinin aniden kesilmesi önerilir.', d:false, n:'Statinler kardiyovasküler komplikasyonları azaltıyor görünür ve aniden kesilmemelidir. [[K7 s. 2101]]'},
    {t:'Sigara bırakma danışmanlığına nikotin replasmanı eklenebilir.', d:true, n:'K7, yoğun bırakma programında ilaç desteğine örnek olarak nikotin replasmanını verir. [[K7 s. 2101]]'},
    {t:'Hasta eğitimi için ailenin katılımı önemlidir.', d:true, n:'Programın etkili olması için hasta ve ailesi bakımda etkin rol almalıdır. [[K7 s. 2100]]'},
    {t:'Bazı ameliyatlardan sonra kalıcı cerrahi ağrı sıklığı %30’u aşabilir.', d:true, n:'Torakotomi ve amputasyon bu girişimler arasındadır. [[K7 s. 2099]]'},
  ],
};
VERI.sorular['kl24a-3'] = {
  no: 3, kok: 'Preoperatif sıvı ve karbonhidrat alımını değerlendirin.', kagit: 'Paper B · Klinik anestezi', kaynak: '[[K7 s. 2102–2103]]',
  onermeler: [
    {t:'Maltodekstrinin insülin direncine etkisi minimal invaziv cerrahide de gösterilmiştir.', d:false, n:'Kitapta aktarılan veriler bu grupta insülin direncinde azalma göstermemiştir. [[K7 s. 2102]]'},
    {t:'İçeceği saatlere yaymak hedeflenen insülin yanıtını zayıflatır.', d:true, n:'Saatlerce yudumlamak insülin direncini azaltacak yeterli yanıtı oluşturmaz. [[K7 s. 2102]]'},
    {t:'Berrak sıvılar için iki saat sınırı aspirasyon riski düşük hastalara aittir.', d:true, n:'Kılavuzlar indüksiyondan iki saat öncesine kadar berrak sıvıya pulmoner aspirasyon riski düşük hastalarda izin verir. [[K7 s. 2102]]'},
    {t:'Basit karbonhidratlı içecekler insülin direncini maltodekstrin kadar azaltır.', d:false, n:'Basit karbonhidratlarla aynı azalma gözlenmemiştir. [[K7 s. 2102]]'},
    {t:'Mide hacmini inceleyen gönüllü çalışmasında karşılaştırma gece boyu açlıkla yapılmıştır.', d:true, n:'İçecekten iki saat sonraki rezidüel mide hacmi gece boyu açlık sonrasındaki hacme benzer bulunmuştur. [[K7 s. 2102–2103]]'},
  ],
};

// Her seçim için klinik gerekçe hem bileşenin açıklamasında hem de ilk HTML'de bulunur.
const KL24A_DALLAR = {
  program: [
    ['Yatış süresi','Taburculuk tarihi','Klinik ve idari etkenler','Yatış süresi kolay izlenen bir sonuçtur, ancak birçok sistemde taburculuk tarihini idari işler ve hastanenin çalışma düzeni klinik iyileşmeden daha fazla etkiler. [[K7 s. 2098]]'],
    ['Komplikasyon','Sıklık ve şiddet','Programın klinik sonucu','Komplikasyonların kaç hastada görüldüğünü ve ne kadar ağır seyrettiğini izlemek, programın bakım sonuçlarına etkisini değerlendirmeye yardım eder. [[K7 s. 2098]]'],
    ['Yeniden yatış','Hastaneye geri dönüş','Taburculuk sonrası sonuç','Program uygulandıktan sonra hastaneye yeniden yatış sıklığının azalması da başarı göstergelerinden biridir. [[K7 s. 2098]]'],
    ['Onkolojik sonuç','Umut verici bulgular','Olası yarar','Cerrahi sonrası onkolojik sonuçların iyileşebileceğini düşündüren veriler vardır, ancak kitap bunu olası bir yarar olarak sunar. [[K7 s. 2098]]'],
  ],
  ekip: [
    ['Karar','Cerrahi kararı','Hasta ve aileyle hazırlık','Perioperatif cerrahi ev (PSH) modelinde bakım, cerrahi tanı ve ameliyat kararıyla başlar ve girişime hazırlığı kapsar. [[K7 s. 2093]] [[K7 s. 2099]]'],
    ['Girişim','Bakım birimleri arasında','Eşgüdüm','Anestezist hastanın tıbbi tedavisini, anestezi yönetimini ve cerrahi bakımını bir araya getirerek ekipler arasında sıklıkla koordinasyonu üstlenir. [[K7 s. 2099]]'],
    ['Devir','Tam iyileşme','Birinci basamağa dönüş','Hastanın iyileşmesi tamamlandığında bakım, kendisini izleyen birinci basamak hekimine devredilir ve PSH süreci burada sona erer. [[K7 s. 2093]]'],
  ],
  stres: [
    ['Nöraksiyel blok','Nosiseptif iletim azalır','Stres yanıtı hafifler','Spinal veya epidural lokal anestezikle nosiseptif iletimin engellenmesi cerrahinin metabolik, inflamatuvar ve nöroendokrin yanıtlarını hafifletir. [[K7 s. 2094]]'],
    ['Periferik blok','Aferent yol bloke olur','Opioid gereksinimi azalır','Tek enjeksiyon veya sürekli infüzyonla verilen lokal anestezik, periferik sinirde aferent nosiseptif iletimi keserek sistemik opioid gereksinimini ve buna bağlı yan etkileri azaltır. [[K7 s. 2094]]'],
    ['Sıvı yönetimi','Fazlalık veya aşırı kısıtlama','İleus riski ve şiddeti artar','Büyük sıvı kaymalarının beklendiği majör cerrahide veya gastrointestinal komplikasyon riski yüksek hastada hedefe yönelik sıvı tedavisi yararlı olabilir. [[K7 s. 2095]]'],
  ],
  risk: [
    ['Hastayı değerlendir','Komorbidite ve ameliyat','Biyokimyasal veriler','Girişime özgü puanlama sistemleri eşlik eden hastalıkları, cerrahinin türünü ve biyokimyasal verileri birleştirerek ameliyat sonrası morbidite ve mortaliteyi öngörmek için kullanılır. [[K7 s. 2101]]'],
    ['Kurumları karşılaştır','Risk düzeltmesi','Merkezler arası sonuçlar','American College of Surgeons NSQIP ve Society of Thoracic Surgeons ulusal veri tabanı gibi sistemler, merkezlerin sonuçlarını hastaların riskini hesaba katarak karşılaştırmaya olanak verir. [[K7 s. 2101]]'],
    ['Tedaviyi gözden geçir','Süregelen tedavi','Beta bloker ve statin','Beta bloker almakta olan hastada tedavi perioperatif dönemde sürdürülmelidir. [[K7 s. 2101]] Statinler postoperatif kardiyovasküler komplikasyonları azaltıyor görünür ve perioperatif dönemde aniden kesilmemelidir. [[K7 s. 2101]]'],
  ],
  aliskanlik: [
    ['Sigara','Danışmanlık ve ilaç desteği','3–4 haftalık yoğun program','Nikotin replasmanı gibi farmakolojik destek ile hasta danışmanlığını birleştiren 3–4 haftalık yoğun programlar, ameliyat öncesindeki kısa ve tek seferlik girişimlerden daha iyi sonuç verir. [[K7 s. 2101–2102]]'],
    ['Alkol','Psikolojik ve ilaçla destek','Yoksunluk riskini azaltma','Aşırı alkol tüketen hastanın kullanımı bırakmasına ve alkol yoksunluğu riskinin azalmasına yardımcı olmak için psikolojik ve farmakolojik yöntemlerden yararlanılabilir. [[K7 s. 2102]]'],
  ],
  icecek: [
    ['Açık cerrahi','Güçlü cerrahi stres','Direnç azalabilir','Maltodekstrinle olumlu sonuçlar ağırlıklı olarak açık abdominal girişimler gibi güçlü stres yanıtı doğuran ameliyatlarda elde edilmiştir. [[K7 s. 2102]]'],
    ['Minimal invaziv','Maltodekstrin','Dirençte azalma görülmemiş','Minimal invaziv cerrahi geçirenlerde ameliyat öncesi maltodekstrin verilmesi, kitapta aktarılan çalışmalarda insülin direncini hafifletmemiştir. [[K7 s. 2102]]'],
    ['Basit şeker','Basit karbonhidrat','Aynı etki görülmemiş','İçeceğin bileşimi önemlidir; basit karbonhidratlı içeceklerle maltodekstrinde gözlenen ölçüde insülin direnci azalması elde edilmez. [[K7 s. 2102]]'],
    ['Saatlere yayma','Yavaş yudumlama','Yetersiz insülin yanıtı','Hasta karbonhidrat içeceğini kısa sürede tüketmek üzere eğitilmelidir; saatler boyunca yudumladığında insülin direncini azaltmaya yetecek insülin yanıtı oluşmaz. [[K7 s. 2102]]'],
  ],
  zaman: [
    ['Maltodekstrin örneği','2–3 saat önce','50 g maltodekstrin','Kitaptaki örnekte 50 g maltodekstrin, anestezi indüksiyonundan 2–3 saat önce verilir. [[K7 s. 2102]] Bu aralık, karbonhidratın metabolik etkilerini inceleyen çalışmalardaki uygulamayı gösterir. [[K7 s. 2102]]'],
    ['Berrak sıvı sınırı','2 saat önce','Düşük aspirasyon riski','K7’nin aktardığı açlık önerisinde iki saat, aspirasyon riski düşük bir hastanın berrak sıvı alımı ile indüksiyon arasında bırakılan süredir. [[K7 s. 2102]] Bu öneriyi yorumlarken hastanın pulmoner aspirasyon riskini belirtmek gerekir. [[K7 s. 2102]]'],
  ],
  mide: [
    ['Gece boyu açlık','Gece boyu açlık','Karşılaştırma hacmi','Sağlıklı gönüllülerde manyetik rezonans görüntüleme ile gece boyu açlıktan sonraki rezidüel mide hacmi değerlendirilmiş ve ortalama 21 mL bulunmuştur. [[K7 s. 2102–2103]]'],
    ['Karbonhidrat içeceği','400 mL · %12,5 maltodekstrin','2 saat sonra benzer hacim','Ağızdan 400 mL %12,5 maltodekstrin alındıktan iki saat sonra midede kalan hacim, gece boyu açlıktan sonra ölçülen hacme benzemiştir. [[K7 s. 2102–2103]]'],
  ],
};

function kl24aSekil(ad, baslik, dip) {
  const dallar = KL24A_DALLAR[ad].map(([etiket, , , metin]) => '<p><b>' + etiket + '</b> · ' + metin + '</p>').join('');
  return '<div class="viz kl24a-sekil"><div class="viz-head"><h3>' + baslik + '</h3></div><div data-viz="kl24a_' + ad + '">' + dallar + '</div><p class="viz-cap" aria-live="polite"></p>' + (dip ? '<p class="viz-foot">' + dip + '</p>' : '') + '</div>';
}

SAYFALAR['dersler/klinik/24a'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 24 · Ders 24a', baslik:"ERAS'ın gelişimi ve preoperatif optimizasyon",
  lede:'Bir hastanın ameliyata hazırlığını nasıl planlarsınız? Taburcu olduktan sonra da iyileşmenin sürdüğünü hangi sonuçlarla değerlendirirsiniz?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">
<button data-scroll="kl24a-program">ERAS ve sonuçları</button><button data-scroll="kl24a-ekip">Bakımın sürekliliği</button><button data-scroll="kl24a-stres">Ağrı ve ileus</button><button data-scroll="kl24a-risk">Risk ve tedaviler</button><button data-scroll="kl24a-aliskanlik">Sigara ve alkol</button><button data-scroll="kl24a-icecek">Karbonhidrat</button><button data-scroll="kl24a-mide">Berrak sıvılar</button><button data-scroll="kl24a-p1">Part I</button><button data-scroll="kl24a-p2">Part II</button><button data-scroll="kl24a-ozet">Özet</button></nav>
<section class="wrap blk ders-sec" id="kl24a-program"><h2>ERAS’ın başarısı nasıl ölçülür?</h2>
<p class="intro">Cerrahi sonrası hızlandırılmış iyileşme (ERAS), tek tek küçük yararlar sağlayabilen girişimleri ortak bir bakım planında birleştirir. [[K7 s. 2096]]</p>
${kl24aSekil('program','ERAS çarkı: üç dönemin bileşenleri ve sonuç ölçütleri','K7 Şekil 48–1’deki bileşenler kendi çizimimizle; akan noktalar bileşenlerin birikimini simgeler. [[K7 s. 2096–2098]]')}
<p>Cerrahi ve anestezideki ilerlemeler, hasta riski hesaba katıldığında perioperatif mortalite ve morbiditeyi zamanla azaltmıştır. [[K7 s. 2095–2096]] Daha az komplikasyon ve daha hızlı iyileşme için farklı disiplinlerin perioperatif bakım boyunca birlikte çalışması gerekir. [[K7 s. 2096]]</p>
<ul><li><b>Marjinal kazanımların birikimi.</b> Analjezi, beslenme desteği ve fizik tedavinin tek başına yararı sınırlı olabilir; eşgüdümlü uygulandıklarında etkileri birbirine eklenebilir veya birbirini güçlendirebilir. [[K7 s. 2096]]</li>
<li><b>Ortak yol.</b> Hızlandırılmış iyileşme programı (ERP), hızlı cerrahi bakım (fast-track) ve ERAS bu çok disiplinli yaklaşımın adlarıdır. [[K7 s. 2096]] Kanıta dayalı uygulamalar bakımın sürekliliğini sağlar, uygulama farklılıklarını, organ işlev bozukluğunu ve postoperatif komplikasyonları azaltarak iyileşmeyi hızlandırır. [[K7 s. 2093]] [[K7 s. 2096]]</li>
<li><b>Programa uyum.</b> Bakım yoluna yüksek uyum daha iyi postoperatif sonuçlar, daha hızlı toparlanma ve daha düşük maliyetle ilişkilidir. [[K7 s. 2096]] İlk programlar kolorektal cerrahi ve kalp cerrahisi için geliştirilmiş, ardından çoğu majör cerrahi alanına yayılmıştır. [[K7 s. 2099]] Cerrahi uzmanlık dernekleri girişime özgü kılavuz ve uzlaşı belgeleri yayımlamıştır. [[K7 s. 2099]]</li></ul>
<div class="tbl-wrap"><table class="tbl"><caption>ERAS bileşenleri (K7 Şekil 48–1) [[K7 s. 2097]]</caption><tr><th>Dönem</th><th>Bileşenler</th></tr>
<tr><td>Ameliyat öncesi</td><td>Hasta eğitimi ve tıbbi optimizasyon; rutin bağırsak hazırlığından kaçınma; karbonhidrat yükleme, açlığı kısaltma; sigarayı bırakma</td></tr>
<tr><td>Ameliyat sırası</td><td>Premedikasyon yok ya da kısa etkili; hızlı etkili anestezikler; normotermi; rejyonal anestezi; minimal invaziv cerrahi; PONV profilaksisi; sıvı ve kan yönetimi</td></tr>
<tr><td>Ameliyat sonrası</td><td>DVT profilaksisi; erken beslenme ve mobilizasyon; opioid koruyucu multimodal analjezi; kateter ve drenleri sorgulama; ileusu önleme, prokinetikler; uyum ve sonuç denetimi; taburculuk ölçütleri ve sonrası plan</td></tr></table></div>
<p>Belirli bir cerrahi hastalıkta iyileşmenin hangi noktada tamamlandığını tanımlayan araştırma azdır ve uygun sonuç ölçütleri konusunda uzlaşı sınırlıdır. [[K7 s. 2098]]</p>
<details class="kl24a-yorum"><summary>Bir servis daha erken taburcu etmeye başladı. Hangi verileri birlikte okursunuz?</summary><p>Taburculuk gününü yorumlarken hastanenin işleyişini, cerrahi ve tıbbi iyileşme basamaklarından ayırın. [[K7 s. 2098]] Aynı dönemde komplikasyonların sıklığı ve şiddetiyle yeniden yatışları değerlendirin. [[K7 s. 2098]] Hastaların bakım yoluna ne ölçüde uyduğunu da sorun; iyi sonuçlarla ilişkilendirilen özelliklerden biri, planlanan müdahalelerin birlikte uygulanmasıdır. [[K7 s. 2096]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-ekip"><h2>Cerrahi kararından birinci basamağa</h2>
<p class="intro">Perioperatif cerrahi ev, ERP’lerin bir evrimi sayılan ve ERAS’ın bazı bileşenlerini yerel bakım koşullarına uyarlayan, hastayı merkezine alan bir ekip modelidir. [[K7 s. 2093]] [[K7 s. 2099]]</p>
${kl24aSekil('ekip','Perioperatif cerrahi evde hastanın yolu','Şematik. Anestezist bakım birimleri arasında eşgüdümü üstlenir. [[K7 s. 2093]] [[K7 s. 2099]]')}
<div class="viz kl24a-sekil"><div class="viz-head"><h3>Preoperatif eğitim ve görüşme</h3></div><div data-viz="kl24a_gorusme"></div><p class="viz-cap">Hasta ve aile katılımı, materyaller ve ekip eşgüdümü. [[K7 s. 2099–2101]]</p></div>
<p>Anestezistin görevi, ameliyat öncesi tıbbi durumu düzeltmek ve gereksiz açlığı önlemekle başlar. [[K7 s. 2099]] Ameliyatta nöroendokrin stres yanıtını hafifletmek, sonrasında ağrı ve diğer belirtileri birden çok yöntemle tedavi etmek aynı planın parçalarıdır. [[K7 s. 2099]] Ağrının azalması, hastanın erken hareket edebilmesi ve ağızdan beslenmeye dönebilmesi toparlanmayı hızlandırır. [[K7 s. 2099]]</p>
<p>Bakım birimlerini birbirine bağlayan bu görev, anesteziyoloji uzmanlık ve üst uzmanlık eğitiminin perioperatif bakımın bütününü kapsamasını gerektirir. [[K7 s. 2099]]</p>
<h3>Hasta ve aile görüşmeye nasıl katılır?</h3>
<ul><li>Programın etkili olması için hasta ve ailesi ekiple iş birliği yapmalı ve bakımda etkin rol almalıdır. [[K7 s. 2100]]</li><li>Eğitimi hastanın ana dilinde, tıbbi jargondan kaçınarak verin; iyi hazırlanmış basılı materyal, video ve çevrim içi içerik programı tanıtmayı kolaylaştırır. [[K7 s. 2100]]</li><li>Kitabın önerdiği kısa mesajlar ve hasta yönlendirme uygulamaları hem bakımı düzenlemeye hem de bakım kalitesiyle ekibin performansını değerlendirmeye yardımcı olur. [[K7 s. 2100–2101]]</li></ul>
<details class="kl24a-yorum"><summary>Hasta erken taburcu oldu. Bakımın koordinasyonu kime kadar uzanır?</summary><p>Hastayı ameliyata hazırlayan ekipten girişimi yürüten ekibe, oradan iyileşmeyi izleyen birime kadar aynı bakım planını takip edin. [[K7 s. 2093]] Birinci basamağa devrin zamanı hastanın tam iyileşmesidir. [[K7 s. 2093]] Hasta ve ailesine ulaşan yönlendirmeler de bu sürekliliğin parçasıdır; ana dilde hazırlanan materyaller yüz yüze verilen eğitimi destekler. [[K7 s. 2100–2101]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-stres"><h2>Analjezi, hareket ve bağırsak işlevi</h2>
<p class="intro">Cerrahi stres yanıtının büyüklüğü uyaranın şiddetine, hipotermiye ve psikolojik strese bağlıdır; nöral blok ve daha az invaziv cerrahi bu yanıtı hafifletebilir. [[K7 s. 2094]]</p>
${kl24aSekil('stres','Nosiseptif iletim, blok yeri ve stres yanıtı','Çubuklar ve ileus eğrisi şematiktir, ölçülmüş değer değildir; stres yanıtını hafifleten girişimler K7 Şekil 48–2’dedir. [[K7 s. 2094–2095]] [[K7 s. 2098]]')}
<div class="viz kl24a-sekil"><div class="viz-head"><h3>Erken mobilizasyon ve torasik epidural</h3></div><div data-viz="kl24a_mobilizasyon"></div><p class="viz-cap">Nazogastrik tüpsüz, torasik epidural pompa ile erken yürüyüş. [[K7 s. 2094–2095]]</p></div>
<ul><li><b>Stres yanıtı ve hafifletme yolları (Şekil 48–2).</b> Cerrahi stres ağrı, katabolizma, bağışıklık bozukluğu, bulantı-kusma, ileus, akciğer işlevinde bozulma, kardiyak gereksinim artışı, pıhtılaşma-fibrinoliz bozukluğu, serebral işlev bozukluğu, sıvı dengesinde değişim, uyku bozukluğu ve yorgunluk doğurur. [[K7 s. 2098]] Hafifletenler: minimal invaziv cerrahi; aferent nöral blok (lokal infiltrasyon, periferik sinir blokları, epidural/spinal); farmakolojik girişimler (nonopioid multimodal analjezi, antiemetikler, glukokortikoidler, statinler, β-blokaj, α<sub>2</sub> agonistler, insülin ve anabolik ajanlar, beslenme, sistemik lokal anestezikler); hipoterminin önlenmesi, pre- ve intraoperatif sıvı optimizasyonu, preoperatif karbonhidrat. [[K7 s. 2098]]</li>
<li><b>Torasik epidural.</b> Majör açık abdominal ve torasik girişimlerde lokal anestezikle torasik epidural blok güçlü analjezi sağlar, mobilizasyonu kolaylaştırır, ileusun sıklığını ve şiddetini azaltır. [[K7 s. 2094]]</li>
<li><b>İstirahatte ve harekette ağrı.</b> Epidural lokal anesteziğe düşük doz opioid eklenmesi, her iki durumda da sistemik opioidden daha iyi analjezi sağlar. [[K7 s. 2094]] Sistemik opioid tüketimi ve yan etkileri azalınca hasta daha erken hareket eder ve ağızdan beslenebilir; egzersize dönüş hızlanır, vücut kütlesi kaybı hafifler. [[K7 s. 2094]]</li>
<li><b>Ortopedik cerrahi.</b> Hızlı iyileşme hedeflenen günübirlik ve yatarak yapılan girişimlerde tek enjeksiyon veya sürekli periferik blok sık kullanılır; iyileşmeyi hızlandırabilir, analjeziyi ve hasta memnuniyetini artırabilir. [[K7 s. 2095]]</li>
<li><b>Multimodal analjezi.</b> Farklı mekanizmaları olan ilaç sınıflarını birlikte kullanmanın amacı, eklenen veya sinerjik etkilerle ağrıyı ve sonuçlarını azaltmaktır. [[K7 s. 2094]]</li>
<li><b>İntravenöz lidokain.</b> Kitap analjezik, antihiperaljezik ve antiinflamatuvar etkiler için 100 mg veya 1,5–2 mg/kg IV bolusu, ardından 1,5–3 mg/kg/saat veya 2–3 mg/dk sürekli IV infüzyonu aktarır. [[K7 s. 2094]] <a href="#/dersler/farmakoloji/11b">Lokal anesteziklerin farmakolojisi</a></li>
<li><b>NSAİİ eklenmesi.</b> Sistemik opioide nonsteroid antiinflamatuvar ilaç eklemek ağrıyı ve opioid gereksinimini azaltır; bulantı-kusma, sedasyon ve idrar retansiyonu daha az görülür. [[K7 s. 2094–2095]] Buna karşılık gastrointestinal kanama ve yara kanaması riski artabilir, böbrek işlevi ve yara iyileşmesi bozulabilir. [[K7 s. 2095]] <a href="#/dersler/farmakoloji/10c">NSAİİ farmakolojisi</a></li>
<li><b>Opioidi kimin verdiği.</b> Hasta kontrollü analjezi, hemşirenin istem üzerine verdiği parenteral opioidle karşılaştırıldığında daha iyi ağrı kontrolü, daha yüksek memnuniyet ve daha az opioid yan etkisi sağlar. [[K7 s. 2095]]</li></ul>
<h3>İyileşmeyi geciktiren iki sorun</h3>
<p><b>İleus.</b> Postoperatif ileus enteral beslenmeye dönüşü geciktirir, hastaya belirgin rahatsızlık verir ve uzamış yatışın, önlenebilir hastane giderlerinin en sık nedenlerindendir. [[K7 s. 2095]] Gastrointestinal cerrahide bile mümkünse nazogastrik tüpten kaçınılmalı, gerekiyorsa kullanım süresi çok kısa tutulmalıdır. [[K7 s. 2095]] Multimodal analjezinin opioid gereksinimini azaltması ileusu kısaltabilir, hatta tümüyle önleyebilir. [[K7 s. 2095]]</p>
<p><b>Kalıcı cerrahi sonrası ağrı.</b> Ağrı, olağan 1–2 aylık iyileşme süresini veya olağan postoperatif izlemi belirgin biçimde aştığında kronik bir sorun hâline gelir. [[K7 s. 2093]] [[K7 s. 2099]] Amputasyon, torakotomi, mastektomi ve inguinal herni onarımından sonra sıklığı %30’u aşabilir. [[K7 s. 2099]] Nedeni kesin bilinmese de risk etkenleri tanımlanmıştır; perioperatif multimodal ağrı kontrolü koruyucu yaklaşım olarak sık önerilir. [[K7 s. 2099–2100]]</p>
<div class="tbl-wrap"><table class="tbl"><caption>Kalıcı cerrahi sonrası ağrının risk etkenleri (K7 Şekil 48–3) [[K7 s. 2100]]</caption><tr><th>Dönem</th><th>Risk etkenleri</th></tr>
<tr><td>Ameliyat öncesi</td><td>Anksiyete, felaketleştirme, depresyon, genetik, ağrı modülasyonunda bozulma, yaşam travması, başka ağrı durumları, uyku yoksunluğu, stres</td></tr>
<tr><td>Ameliyat ve iyileşme dönemi</td><td>Sinir hasarı, doku iskemisi, cerrahi teknik, anestezi tekniği, ağrının kolaylaşması veya büyümesi, proinflamatuvar durum</td></tr>
<tr><td>Geç postoperatif dönem</td><td>Postoperatif ağrı/hiperaljezi, kemoterapi veya radyoterapi, yeniden cerrahi, psikososyal etkenler</td></tr></table></div>
<details class="kl24a-yorum"><summary>Karın cerrahisinden sonra ağrı azalınca hangi işlevleri ayrıca izlersiniz?</summary><p>İstirahatte rahatlık kadar hareket sırasında ağrı kontrolünü de değerlendirin; epidural lokal anestezik ve düşük doz opioid birlikteliğinin yararı her ikisi için bildirilmiştir. [[K7 s. 2094]] Hastanın ayağa kalkabilmesi ve ağızdan beslenmeye geçebilmesi, sistemik opioid yükünün azalmasının işlevsel karşılıklarıdır. [[K7 s. 2094]] Beslenme gecikiyorsa ileusu ve hem aşırı hem de çok kısıtlı sıvı tedavisinin etkisini düşünün. [[K7 s. 2095]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-risk"><h2>Hastanın riski ve süregelen tedavileri</h2>
<p class="intro">Komplikasyon olasılığını azaltmak cerrahi iyileşmeyi destekler; bu amaçla ameliyat öncesi değerlendirmede hastanın işlevsel ve fizyolojik durumu da ele alınır. [[K7 s. 2101]]</p>
${kl24aSekil('risk','Değerlendirmenin amacını seçin','Şematik; merkez örneği risk düzeltmesi kavramını gösterir, kitap verisi değildir. [[K7 s. 2101]]')}
<p>Kardiyovasküler, solunumsal ve metabolik komplikasyon riskini değerlendiren uluslararası kılavuzlar ayrıntılı biçimde incelenmiştir. [[K7 s. 2101]] Hastanın ameliyat öncesi işlevsel ve fizyolojik durumunun nasıl ölçüleceği ve iyileştirileceği ise görece daha az ele alınmıştır. [[K7 s. 2101]]</p>
<details class="kl24a-yorum"><summary>İki merkezin komplikasyon oranı farklı. Bunu nasıl yorumlarsınız?</summary><p>Tek bir hastanın ameliyat sonrası riskini tahmin etmek için kullandığınız girişime özgü puan ile merkezlerin sonuçlarını karşılaştırırken yanıtladığınız soru farklıdır. [[K7 s. 2101]] İlkinde hastanın komorbiditeleri, planlanan ameliyat ve biyokimyasal veriler öne çıkar; ikincisinde karşılaştırmayı hastaların riskine göre düzelten bir sistem gerekir. [[K7 s. 2101]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-aliskanlik"><h2>Sigara ve alkol için görüşmeyi planlamak</h2>
<p class="intro">Sigara, madde kötüye kullanımı ve aşırı alkol tüketimi postoperatif komplikasyonlar için risk etkenleridir. [[K7 s. 2101]]</p>
${kl24aSekil('aliskanlik','Bırakma programının zamanlaması ve kazanımı','%41 azalma göreli olarak 100 → 59 çizilmiştir; alkol eğrisi şematiktir. [[K7 s. 2101–2102]]')}
<p>Cerrahi risk ve eşlik eden hastalıklar değerlendirilirken, hastanın kısa ve uzun vadede sağlığını ve yaşam kalitesini etkileyen alışkanlıkları değiştirmek için fırsat doğar. [[K7 s. 2101]] Perioperatif girişimler komplikasyon riskini ve maliyeti azaltabilir, iyileşmeyi hızlandırabilir. [[K7 s. 2101]]</p>
<p><b>%41 neyi ifade eder?</b> Kitabın aktardığı meta-analizde, cerrahi türünden bağımsız olarak ameliyat öncesi sigarayı bırakma ile postoperatif komplikasyonlarda %41 azalma bulunmuştur. [[K7 s. 2101]] Bu kazanım özellikle yara iyileşmesiyle ilgili sorunlarda ve akciğer komplikasyonlarında görülmüştür. [[K7 s. 2101]]</p>
<details class="kl24a-yorum"><summary>Hasta “Kısa bir öneri yeter mi?” diye sorarsa ne söylersiniz?</summary><p>Görüşmede sigarayı bırakmanın beklenen yararını yara ve akciğer komplikasyonları üzerinden somutlaştırın. [[K7 s. 2101]] Ardından hastaya danışmanlıkla ilaç desteğinin haftalar boyunca birlikte verildiği programı açıklayın. [[K7 s. 2101–2102]] Aşırı alkol tüketimi de varsa görüşmenin ayrı bir hedefi, bırakma sürecindeki yoksunluk riskini azaltmaktır. [[K7 s. 2102]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-icecek"><h2>Karbonhidrat içeceğinden ne beklenebilir?</h2>
<p class="intro">Preoperatif açlık ve cerrahi stres insülin direncine yol açar; yeterli sıvı ve enerji sağlanması postoperatif insülin direncini hafifletebilir. [[K7 s. 2102]]</p>
${kl24aSekil('icecek','Cerrahi türünü, içeceği veya içme biçimini değiştirin','İnsülin eğrisi ve direnç çubukları şematiktir; yönler K7’den. [[K7 s. 2102]]')}
<div class="viz kl24a-sekil"><div class="viz-head"><h3>Preoperatif karbonhidrat içeceği</h3></div><div data-viz="kl24a_karbonhidrat"></div><p class="viz-cap">İndüksiyondan 2 saat öncesine kadar berrak karbonhidrat. [[K7 s. 2102]]</p></div>
<p>Ön bulgularda, örneğin indüksiyondan 2–3 saat önce verilen 50 g maltodekstrinle, ameliyat öncesi karbonhidrat alımı güvenli bulunmuştur. [[K7 s. 2102]] Bu çalışmalarda insülin direnci, açlık hissi, yorgunluk ve postoperatif bulantı-kusma azalmıştır. [[K7 s. 2102]] Karbonhidrat içeceklerinin bağırsak ve bağışıklık işlevlerinin toparlanmasına da olumlu etkisi bildirilmiştir. [[K7 s. 2102]]</p>
${kl24aSekil('zaman','İndüksiyon saatine göre susuz kalınan süre','Süreler kitaptaki 2 saat ve 2–3 saat aralığından hesaplanır. [[K7 s. 2102–2103]]')}
<details class="kl24a-yorum"><summary>“Karbonhidrat içeren herhangi bir içecek aynı işi görür mü?”</summary><p>Önce çalışılan içeceği ve cerrahinin oluşturduğu stresin büyüklüğünü belirtin. [[K7 s. 2102]] Daha sonra hastaya içeceği nasıl tüketeceğini anlatın; aynı içeceği saatlerce yudumlamak insülin direncini azaltacak yanıtı oluşturmaz. [[K7 s. 2102]] Açlık hissi veya yorgunluktaki azalma ile insülin direncindeki değişim, çalışmalarda incelenen ayrı sonuçlardır. [[K7 s. 2102]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-mide"><h2>Aspirasyon riski ile uzamış açlığın bedeli</h2>
<p class="intro">İndüksiyonda pulmoner aspirasyonu azaltmak için önerilen açlığın olası yararı, uzun süre sıvı alamamanın zararlarıyla birlikte değerlendirilmelidir. [[K7 s. 2102]]</p>
${kl24aSekil('mide','MR çalışmasında rezidüel mide hacmi','Boşalma hızı şematiktir; uç değerler (400 mL, %12,5, 2 saat, ort. 21 mL) K7’den. [[K7 s. 2102–2103]]')}
<ul><li><b>Gece boyu açlık.</b> Gece açlığından sonra sıvı verilmemesi, özellikle mekanik bağırsak hazırlığı yapılanlarda dehidratasyona yol açar; hasta rahatsızlık, uyku hâli ve ayağa kalkınca sersemlik yaşayabilir. [[K7 s. 2102]]</li>
<li><b>İndüksiyona kalan süre.</b> K7’nin aktardığı ABD ve diğer ülke kılavuzları, pulmoner aspirasyon riski düşük hastalarda anestezi indüksiyonundan iki saat öncesine kadar berrak sıvılara izin verir. [[K7 s. 2102]] Sağlıklı gönüllülerde manyetik rezonans çalışmaları berrak sıvıların, karbonhidrat içeceklerinin veya her ikisinin bu zamanda verilmesinin güvenliğini desteklemiştir. [[K7 s. 2102–2103]]</li>
<li><b>Çalışılan diyabet grubu.</b> Bu uygulama komplikasyonsuz tip 2 diabetes mellituslu hastalarda da denenmiş ve aspirasyon riskinde artışa işaret eden bulgu saptanmamıştır. [[K7 s. 2103]]</li>
<li><b>Uygulamadaki güçlük.</b> Uzamış açlığın iyileşmeyi bozduğunu gösteren klinik çalışmalara rağmen gece yarısından sonra ağızdan hiçbir şey verilmemesi (NPO) istemi sürmekte, kanıta dayalı açlık önerilerine uyum düşük kalmaktadır. [[K7 s. 2103]]</li></ul>
<details class="kl24a-yorum"><summary>İki saat sonra midede hiç sıvı kalmaması mı beklenir?</summary><p>MR çalışmasında ölçülen sonuç midede kalan sıvının hacmidir; karşılaştırma noktası, gönüllülerin gece boyu açlık sonrasındaki mide hacmidir. [[K7 s. 2102–2103]] İçecek alımından iki saat sonra bulunan hacmin bu değere benzemesi güvenlik değerlendirmesine katkı sağlar. [[K7 s. 2102–2103]] Hastaya süreyi açıklarken başlangıç noktası olarak gece yarısını almak yerine planlanan anestezi indüksiyonundan geriye sayın. [[K7 s. 2102–2103]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<div class="viz"><div data-viz="mtf" data-q="kl24a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl24a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl24a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl24a-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Açık kolorektal cerrahi öncesi görüşmedesiniz. Hasta “Gece yarısından sonra su bile içemez miyim?” diye soruyor. Aspirasyon riskini, beslenme planını ve diğer hazırlıkları hasta ve ailesine nasıl anlatırsınız? [[K7 s. 2099–2103]]</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Aspirasyon riskini değerlendirin; risk düşükse berrak sıvıya indüksiyondan iki saat öncesine kadar izin verildiğini açıklayın. [[K7 s. 2102]]</li>
<li>Bağırsak hazırlığı yapılacaksa susuz kalma ve ayağa kalkınca sersemlik olasılığını anlatın. [[K7 s. 2102]]</li>
<li>Maltodekstrin planlanıyorsa miktarı, indüksiyona göre zamanı ve kısa sürede içilmesinin gerekçesini belirtin. [[K7 s. 2102]]</li>
<li>İşlevsel durumu, süregelen beta bloker veya statin tedavisini ve sigara ya da alkolü bırakma desteğini gözden geçirin. [[K7 s. 2101–2102]]</li>
<li>Hasta ve ailesiyle kendi dillerinde erken hareket, ağrı kontrolü ve ağızdan beslenmeye dönüş hedeflerini konuşun. [[K7 s. 2099–2100]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> İndüksiyonu zaman çizgisinin sonuna yerleştirin; düşük aspirasyon riskinde berrak sıvı sınırını ve kitaptaki maltodekstrin örneğini ayrı ayrı işaretleyin. [[K7 s. 2102]]</div>
<div class="note plain"><b>Ek sorular.</b> Aynı metabolik yararı minimal invaziv cerrahide bekler misiniz? [[K7 s. 2102]] Taburculuk tarihi dışında hangi iki klinik sonucu izlersiniz? [[K7 s. 2098]]</div></section>
<section class="wrap blk ders-sec" id="kl24a-ozet"><h2>Özet</h2><ul class="ozet">
<li>ERAS’ın dayanağı, bakımın farklı aşamalarındaki küçük kazanımların birikmesidir. [[K7 s. 2096]]</li>
<li>Komplikasyonların şiddeti ve yeniden yatış, taburculuk tarihinin tek başına veremediği bilgiyi sağlar. [[K7 s. 2098]]</li>
<li>Ameliyat öncesi görüşmede hastayı ve ailesini plana katın, işlevsel durumu, tedavileri ve alışkanlıkları değerlendirin. [[K7 s. 2100–2102]]</li>
<li>Berrak sıvı sınırını aspirasyon riskine göre, karbonhidrat içeceğinden beklenen metabolik yararı cerrahi türüne göre değerlendirin. [[K7 s. 2102]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="24a"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/23h">← Karın duvarı blokları (TAP, rektus kılıfı ve kuadratus lumborum)</a><a href="#/dersler/klinik/24b">Sonraki: İntraoperatif ERAS stratejileri: stres yanıtı, rejyonal ve hedefe yönelik sıvı →</a></nav></section>`,
};
