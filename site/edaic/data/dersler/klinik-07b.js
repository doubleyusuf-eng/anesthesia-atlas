VERI.sorular = VERI.sorular || {};
VERI.sorular['kl07b-1'] = {
  no: 1, kok: 'İskemi ve metabolik korunma', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1095–1098]]',
  onermeler: [
    {t:'İskemide hücre içi potasyum artar.', d:false, n:'Potasyum hücre içinde azalırken sodyum birikir. [[K7 s. 1095]]'},
    {t:'Elektriksel sessizlikten sonra da soğutma metabolik gereksinimi azaltabilir.', d:true, n:'Hipotermi elektriksel etkinliğin yanı sıra bazal metabolizmayı da baskılar. [[K7 s. 1097]]'},
    {t:'Hipokapniye bağlı vazokonstriksiyon serebral iskemiyi ağırlaştırabilir.', d:true, n:'İskemide hedef normokapnidir. [[K7 s. 1098]]'},
    {t:'Propofol ile elektriksel sessizlik sağlanması bazal enerji gereksinimini ortadan kaldırır.', d:false, n:'Elektriksel etkinliğin maliyeti ortadan kalksa da bazal gereksinim sürer. [[K7 s. 1097]]'},
    {t:'Penumbradaki belirgin işlev kaybı geri dönüşsüz hasarı gösterir.', d:false, n:'Canlı kalan doku, akım hızla düzelirse tamamen toparlanabilir. [[K7 s. 1096]]'}
  ]
};
VERI.sorular['kl07b-2'] = {
  no: 2, kok: 'Anestezi altında elektrofizyolojik kayıt', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1099–1101]]',
  onermeler: [
    {t:'Nitröz oksit EEG frekansını ve genliğini birlikte artırabilir.', d:true, n:'Nitröz oksitte yüksek genlikli aktivasyon görülür. [[K7 s. 1099]]'},
    {t:'Görsel uyarılmış potansiyeller anesteziklerden en az etkilenen yanıtlardır.', d:false, n:'Görsel yanıtlar en çok, beyin sapı işitsel yanıtları en az etkilenir. [[K7 s. 1100]]'},
    {t:'Ketamin kısa latanslı uyarılmış yanıtın genliğini genellikle artırır.', d:true, n:'Kısa latanslı sinyallerde ketaminin tipik etkisi genlik artışıdır. [[K7 s. 1100]]'},
    {t:'Aort cerrahisinde ön omurilik perfüzyonunu değerlendirmede motor uyarılmış potansiyeller yeğlenir.', d:true, n:'Motor yanıt ön omuriliği değerlendirirken somatosensoriyel yanıt arka kolonları sınar. [[K7 s. 1100]]'},
    {t:'İnhalasyon ajanının konsantrasyonunu sık değiştirmek uyarılmış potansiyellerin yorumunu kolaylaştırır.', d:false, n:'Sık değişiklikler yorumu neredeyse olanaksız kılar. [[K7 s. 1100–1101]]'}
  ]
};
VERI.sorular['kl07b-3'] = {
  no: 3, kok: 'Karotis endarterektomisinde perfüzyon', kagit: 'Paper B · Klinik', kaynak: '[[K7 s. 1101–1105]]',
  onermeler: [
    {t:'Distal karotisten geri kanama kollateral akımı nicel olarak ölçer.', d:false, n:'Geri kanama öznel bir kollateral dolaşım bulgusudur. [[K7 s. 1102]]'},
    {t:'Uyanık hastada karşı elin sıkma gücü klemp sırasında izlenebilir.', d:true, n:'Karşı el 2–5 dakikada bir muayene edilir ve hasta ile sözlü temas sürdürülür. [[K7 s. 1102]]'},
    {t:'Karotis sinüsü manipülasyonu vagal bradikardiye yol açabilir.', d:true, n:'Sinüs manipülasyonuna bağlı vagal uyarı kalp hızını yavaşlatabilir. [[K7 s. 1104]]'},
    {t:'Şiddetli karotis darlığında klemp açıldıktan sonra hipotansiyon görülebilir.', d:true, n:'Klempin kaldırılmasını izleyen hipotansiyon özellikle ileri darlıkta sıktır. [[K7 s. 1104]]'},
    {t:'Hiperperfüzyon sendromunda baş ağrısı hemipareziye öncülük edebilir.', d:true, n:'Birkaç saat sonra baş ağrısı, ağır olguda hemiparezi gelişebilir. [[K7 s. 1105]]'}
  ]
};

const KL07B_OKUMA = {
  hucre: [
    'Serebral kan akımı 10 mL/100 g/dk altına indiğinde hücre işlevi bozulur ve iyon pompaları hücreyi canlı tutamaz. [[K7 s. 1095]] Burada kan akımının düşmesi nöronu iki yönden zorlar, enerji üretimi için gerekli maddeler daha az gelirken metabolizma ürünleri dokudan daha yavaş uzaklaşır. [[K7 s. 1095]]',
    'ATP azalınca kalsiyumu hücre dışına ve hücre içi depolara taşıyan pompalar yetersiz kalır. [[K7 s. 1095–1096]] Hücre içi sodyum artışı ve glutamat salımı da sitoplazmada kalsiyum birikmesine katkı verir. [[K7 s. 1095–1096]]',
    'Glutamat NMDA reseptörünü uyararak hücreye daha fazla kalsiyum girmesine yol açar. [[K7 s. 1096]] NMDA blokerlerinin olası koruyucu yararı buradan gelir. [[K7 s. 1096]] Kalsiyum yüksekliği sürerse lipazlar ve proteazlar etkinleşir, nöronun yapısal hasarı ilerler. [[K7 s. 1096]]',
    'Kan akımı geri geldiğinde oksijen kaynaklı serbest radikaller ek hasar oluşturabilir. [[K7 s. 1096]] İnflamasyon ve ödem hasarı ağırlaştırıp hücreyi apoptoza götürebilir. [[K7 s. 1096]]'
  ],
  koruma: [
    'Fokal iskemide ağır hasarlı odağın çevresindeki dokunun işlevi belirgin bozulsa da doku canlı kalabilir. [[K7 s. 1096]] Bu penumbrada akımın 15 mL/100 g/dk altında olduğu düşünülür. [[K7 s. 1096]] Bu değer odağın çevresindeki dokunun ne kadar sınırlı kanlandığını anlatır, o bölgede işlevin kalıcı olarak kaybedildiği anlamına gelmez. [[K7 s. 1096]]',
    'Global iskemi tüm dolaşım durduğunda veya beyin yaygın hipoksiye maruz kaldığında gelişebilir. [[K7 s. 1096]] Etkili dolaşımın ve arteriyel oksijenlenmenin yeniden sağlanması, neden düzeltilebildiğinde öncelikli hedeftir. [[K7 s. 1096]]'
  ],
  koruma_res: [
    'Aksiyel kesitte ağır hasarlı infarkt odağı, çevresindeki kurtarılabilir penumbra ve Sylvian fissürdeki trombüslü MCA izlenir. [[K7 s. 1096]]'
  ],
  enerji: [
    'Hipotermi beynin tamamında hem bazal işlevlerin hem de elektriksel etkinliğin enerji gereksinimini azaltır. [[K7 s. 1097]] EEG tamamen sessizleştiğinde bile soğutmayla metabolik gereksinim azalmayı sürdürür. [[K7 s. 1097]]',
    'Elektriksel sessizlik oluşturabilen anestezikler elektriksel etkinliğe harcanan enerjiyi ortadan kaldırabilir. [[K7 s. 1097]] Bu ajanlarla baskılanmış bir EEG, bazal hücresel süreçlerin enerji gereksiniminin azaldığını göstermez. [[K7 s. 1097]]'
  ],
  eeg: [
    'Hafif anestezide veya cerrahi uyarıyla aktivasyon görülebilir. [[K7 s. 1099]] Kayıtta yüksek frekanslı, düşük voltajlı dalgalar baskın hale gelir. [[K7 s. 1099]] Şemada aynı süreye daha çok dalga sığdığına ve dalgaların tepeleriyle dipleri arasındaki uzaklığın küçük olduğuna dikkat edin. [[K7 s. 1099]]',
    'Derin anestezi veya serebral işlev bozukluğu EEG depresyonuna yol açabilir. [[K7 s. 1099]] Dalgalar yavaşlar ve yüksek voltajlı etkinlik baskın hale gelir. [[K7 s. 1099]] İz yavaşladığında dalgaların büyümesi tek başına aktivasyon göstergesi değildir, genliği frekansla birlikte okuyun. [[K7 s. 1099]]',
    'Yüksek konsantrasyonda izofluran, desfluran ve sevofluran EEG’de patlama-baskılanma örüntüsü oluşturabilir. [[K7 s. 1099]] Şemada etkinlik kümelerinin arasına giren baskılanma dönemlerini bulun, ardından elektriksel sessizlik seçeneğinde aynı zaman penceresini inceleyin. [[K7 s. 1097–1099]]',
    'Yüksek doz barbitürat, etomidat veya propofol ile EEG elektriksel sessizliğe kadar baskılanabilir. [[K7 s. 1100]]'
  ],
  yol: [
    'Somatosensoriyel uyarılmış potansiyeller arka kolonlar ile duyu korteksinin işlevsel bütünlüğünü sınar. [[K7 s. 1100]] Spinal tümör rezeksiyonu, omurga enstrümantasyonu, karotis ve aort cerrahisinde kullanılabilir. [[K7 s. 1100]]',
    'Aort cerrahisinde omurilik perfüzyonu için motor uyarılmış potansiyeller daha iyi bir değerlendirme sağlar. [[K7 s. 1100]] Bu kayıt, özellikle omuriliğin ön bölümünün işlevini yansıtır. [[K7 s. 1100]] Aynı aort ameliyatında somatosensoriyel yanıt da izlenebilse bile, yanıtın hangi omurilik bölgesinden bilgi verdiği değişir. [[K7 s. 1100]]',
    'Arka çukur cerrahisinde beyin sapı işitsel uyarılmış potansiyelleri kullanılabilir. [[K7 s. 1100]] Sekizinci kraniyal sinirin ve ponsun üzerindeki işitme yollarının bütünlüğü değerlendirilir. [[K7 s. 1100]] Bu seçenekte izlenen işitsel yanıt, anestezik etkisine duyarlılık bakımından görsel yanıtın karşı ucunda yer alır. [[K7 s. 1100]]',
    'Büyük hipofiz tümörleri çıkarılırken görsel uyarılmış potansiyeller kullanılabilir. [[K7 s. 1100]] İzlenen yapılar optik sinir ve oksipital kortekstir. [[K7 s. 1100]]'
  ],
  klemp: [
    'Rejyonal anestezide sedasyon en düşük düzeyde tutulduğunda hem global hem de fokal nörolojik işlev sürekli izlenebilir. [[K7 s. 1102]] Bilinç için konuşmayı sürdürürken karşı elin sıkma gücünü 2–5 dakikada bir kontrol edin. [[K7 s. 1102]]',
    'Genel anestezi altında EEG’yi hem inhalasyon hem de intravenöz ajanlar değiştirebilir. [[K7 s. 1104]] Yine de klemp konmasıyla ortaya çıkan belirgin EEG değişiklikleri kolayca seçilebilir. [[K7 s. 1104]] Klemp konduğu anda belirginleşen iskemik değişiklik cerrah açısından bir müdahale fırsatıdır, şant kanın onarım süresince aynı hemisfere ulaşmasını sağlayabilir. [[K7 s. 1104]]',
    'Serebral satürasyon izlemi kullanılıyorsa klemp sonrasındaki değeri hastanın kendi başlangıç değeriyle karşılaştırın. [[K7 s. 1104]] Başlangıca göre %10–20 azalma şant yerleştirilmesini düşündürür. [[K7 s. 1104]] Burada dikkate alınan, hastanın klemp öncesindeki satürasyonundan ne kadar uzaklaşıldığıdır. [[K7 s. 1104]]'
  ],
  klemp_res: [
    'Uyanık sağ karotis endarterektomisinde yüzeyel servikal pleksus bloğu sahası, hasta uyanık ve yüzü açık, alında serebral satürasyon pedleri, karşı sol elde sıkma topu ve invaziv arter basıncı izlenir. [[K7 s. 1102–1105]]'
  ],
  zaman: [
    'Sol taraftaki güçsüzlüğün derlenmede fark edilmesi tek başına bunun ameliyatta başladığını göstermez. [[K7 s. 1101]] Önceden sol tarafta kuvvet kaybı varsa şimdi gözlenen hemiparezi eski bir bulgu olabilir. [[K7 s. 1101]] Yeni olduğu anlaşılan güç kaybında en olası mekanizma arterden artere embolidir ve değerlendirme hemen başlamalıdır. [[K7 s. 1101–1105]]',
    'Darlık çok ileriyken etkilenen hemisfere akımın yeniden sağlanması, farklı bir klinik tabloya yol açabilir. [[K7 s. 1105]] Bu tabloda uyarıcı yakınma genellikle birkaç saat sonra başlayan baş ağrısıdır ve hemiparezi ağır olgularda görülür. [[K7 s. 1105]]'
  ],
  karotis: [
    'İleri darlığı olan hastada aynı hemisferin kan akımı yeniden sağlandığında hiperperfüzyon sendromu gelişebilir. [[K7 s. 1105]]',
    'Hiperperfüzyon sendromu gelişen hastalarda karotis darlığı genellikle %95’in üzerindedir. [[K7 s. 1105]]',
    'Etkilenen karotis arterinde kalan kanal tipik olarak 1 mm’den dardır. [[K7 s. 1105]]'
  ]
};
function kl07bSekil(id, ad) {
  return `<div class="viz"><div class="viz-head"><b>${ad}</b></div><div data-viz="kl07b_${id}"><ul>${KL07B_OKUMA[id].map(t=>`<li>${t}</li>`).join('')}</ul></div><p class="viz-cap" aria-live="polite"></p></div>`;
}
const KL07B_NAV = [['hucre','Hücresel hasar'],['koruma','Penumbrayı korumak'],['enerji','Metabolik koruma'],['eeg','EEG'],['yol','Uyarılmış potansiyeller'],['klemp','Karotis klempi'],['vaka','Derlenme vakası'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];
SAYFALAR['dersler/klinik/07b'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 7 · Ders 07b',
  baslik:'Serebral iskemi, beyin koruma stratejileri ve elektrofizyolojik monitörizasyon',
  lede:'Karotis klempi konduğunda EEG yavaşlarsa bunu nasıl yorumlarsınız? Derlenmede karşı elini sıkamayan hastada ilk olarak neyi öğrenmek istersiniz?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL07B_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl07b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl07b-hucre"><h2>Kan akımı kesilince nöronda ne olur?</h2>
<p class="intro">Beyin çok oksijen tüketir ve enerji üretimi için neredeyse bütünüyle glukozun aerobik metabolizmasına bağımlıdır. [[K7 s. 1095]]</p>
${kl07bSekil('hucre','Akım düştükçe nöronda ATP, iyon ve Ca²⁺ dengesi')}
<p>Perfüzyonun veya glukoz sunumunun kesilmesi ya da ağır hipoksemi beyin işlevini hızla bozar. [[K7 s. 1095]] Düşük akımın ikinci bir sonucu da potansiyel olarak toksik metabolitlerin dokudan yeterince uzaklaştırılamamasıdır. [[K7 s. 1095]] Oksijen basıncı, kan akımı ve glukoz sunumu hızla düzelmezse çoğu durumda ATP depoları tükenir ve geri dönüşsüz nöronal hasar başlar. [[K7 s. 1095]]</p>
<ul><li><b>Anaerobik metabolizma.</b> Laktatın pirüvata oranı yükselir, hücre içindeki potasyum azalırken sodyum artar. [[K7 s. 1095]]</li>
<li><b>Membran hasarı.</b> Serbest yağ asitlerinin artması ve siklooksijenaz ile lipoksijenaz etkinliğinin yükselmesi prostaglandin ve lökotrien oluşumuna yol açar. [[K7 s. 1096]] Bunların bir kısmı hücre hasarının güçlü aracılarıdır. [[K7 s. 1096]]</li>
<li><b>Onarım.</b> Biriken toksik metabolitler hem hücrenin sürmekte olan işlevlerini hem de hasarı onaran mekanizmaları bozar. [[K7 s. 1096]] Kanın dokuya geri dönmesiyle başlayan serbest radikal hasarı, akımın kesildiği sırada gelişen bu hasara eklenebilir. [[K7 s. 1096]]</li></ul>
<p><a href="#/dersler/fizyoloji/48">Fizyoloji · Serebral kan akımı</a></p></section>
<section class="wrap blk ders-sec" id="kl07b-koruma"><h2>Hangi doku kurtarılabilir?</h2>
<p class="intro">İskemi fokal (kısmi) ya da global (tam) olabilir, ancak her ikisinde de en etkili yaklaşım hasarı önlemektir. [[K7 s. 1096–1097]]</p>
${kl07bSekil('koruma','Fokal ve global iskemi: odak, penumbra ve akım eşikleri')}
${kl07bSekil('koruma_res','Fokal serebral iskemide infarkt odağı ve penumbra')}
<div class="kl07b-kartlar"><div class="card"><h3>Fokal iskemi</h3><p>Embolik, hemorajik ve aterosklerotik inmeler ile künt, penetran veya cerrahi travmalar bu gruptadır. [[K7 s. 1096]] Tıkalı bir damar bazen yeniden açılıp stentlenebilir. [[K7 s. 1096]] Akım hızla normale döner ve ek hasar sınırlanırsa penumbra işlevini bütünüyle geri kazanabilir. [[K7 s. 1096]]</p></div>
<div class="card"><h3>Global iskemi</h3><p>Kalp durması veya planlı dolaşım arresti tüm beynin perfüzyonunu kesebilir. [[K7 s. 1096]] Ağır solunum yetmezliği, suda boğulma ve anestezi kazalarını da içeren asfiksi tüm beyni hipoksik bırakabilir. [[K7 s. 1096]]</p></div></div>
<p>Dolaşım, arteriyel oksijenlenme veya kanın oksijen taşıma kapasitesi düzeltilebiliyorsa bu fırsat kullanılmalıdır. [[K7 s. 1096]] Damarı açma ya da oksijen sunumunu geri kazandırma olanağı bulunmadığında, tedavinin odağı hâlâ canlı olan nöronları ek hasardan korumaya kayar. [[K7 s. 1096]] Fokal ve global iskemide ortak hedefler serebral perfüzyon basıncını (CPP) iyileştirmek, bazal ve elektriksel gereksinimi azaltmak ve mümkünse hasar aracılarını engellemektir. [[K7 s. 1096–1097]]</p>
<h3>Yatak başında neyi koruruz?</h3>
<ul><li><b>Perfüzyon.</b> Yeterli CPP için arteriyel hipotansiyondan, venöz basıncın yükselmesinden ve kafa içi basınç artışından kaçının. [[K7 s. 1098]]</li>
<li><b>Oksijen sunumu.</b> Kanın oksijen taşıma kapasitesini koruyun ve arteriyel oksijen basıncını normal düzeyde tutun. [[K7 s. 1098]]</li>
<li><b>Glukoz.</b> Hiperglisemi hem fokal hem global iskemiden sonraki nörolojik hasarı artırdığı için kan glukozunu 180 mg/dL altında tutun. [[K7 s. 1098]]</li>
<li><b>Ventilasyon.</b> Normokapniyi koruyun. [[K7 s. 1098]] Hipokapniye bağlı serebral vazokonstriksiyon iskemiyi ağırlaştırabilir. [[K7 s. 1098]] Hiperkapni ise fokal iskemide kanın iskemik alandan başka bölgelere yönelmesine (çalma fenomeni) veya hücre içi asidozun kötüleşmesine yol açabilir. [[K7 s. 1098]]</li></ul>
<p>Kitaba göre nöroanestezide hasta sonucunu iyileştirme olasılığı en yüksek müdahaleler bu genel bakım önlemleridir. [[K7 s. 1098]]</p></section>
<section class="wrap blk ders-sec" id="kl07b-enerji"><h2>Hipotermi ile anestezik baskılanma nasıl ayrılır?</h2>
<p class="intro">EEG sessizleştiğinde hangi enerji giderinin sürdüğü, soğutma ile anesteziklerin etkisi arasındaki temel farktır. [[K7 s. 1097]]</p>
${kl07bSekil('enerji','Elektriksel ve bazal enerji gereksinimi')}
<ul><li><b>Soğutma.</b> Hipotermi hem fokal hem global iskemi için önerilmiş bir koruma yöntemidir. [[K7 s. 1097]] Derin hipotermi, bir saate kadar süren tam dolaşım arrestinde sıklıkla kullanılır. [[K7 s. 1097]] Soğutma ayrıca serbest radikalleri ve diğer iskemik hasar aracılarını azaltır. [[K7 s. 1097]]</li>
<li><b>Elektriksel baskılanma.</b> Barbitüratlar, etomidat, propofol, izofluran, desfluran ve sevofluran patlama-baskılanma oluşturabilir. [[K7 s. 1097]] Kitap bu grupta tam sessizlik oluşturabilen ajanları sayarken desfluran ve sevofluranı dışarıda bırakır. [[K7 s. 1097]] Barbitüratlar dışında bu ilaçların etkisi beynin bölgeleri arasında değişir. [[K7 s. 1097]]</li>
<li><b>Olası koruyucular.</b> Ketaminin glutamatın NMDA reseptöründeki etkisini engellemesi koruyucu olabilir, ksenon da bu amaçla önerilmiştir. [[K7 s. 1096–1097]] Genel anesteziye bağlı nörotoksisite riski taşıyan çocuklarda deksmedetomidinin koruyucu olabileceği bildirilmiştir. [[K7 s. 1097]] Özellikle süt çocuklarında olası anestezik nörotoksisitesine işaret eden çalışmalar, volatil ajanların koruyucu rolünü tartışmalı kılar. [[K7 s. 1097]]</li>
<li><b>Özgül tedavi.</b> Nimodipin subaraknoid kanamayla ilişkili vazospazmın tedavisinde kullanılır. [[K7 s. 1097]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl07b-eeg"><h2>EEG değişikliğini anestezi derinliğiyle birlikte okuyun</h2>
<p class="intro">Karotis endarterektomisinde (KEA) serebral perfüzyonun yeterliliği EEG ile izlenebilir, anestezi derinliğini değerlendirmede ise çoğunlukla işlenmiş EEG kullanılır. [[K7 s. 1099]]</p>
${kl07bSekil('eeg','Ajan ve doza göre EEG örüntüsü')}
<p class="viz-foot">İzler şematiktir. Aktivasyon ve depresyonu dalgaların sıklığı ve genliği üzerinden, uyanık izle karşılaştırın; alttaki doz cetveli ajanın hangi dozda hangi örüntüyü verdiğini gösterir. [[K7 s. 1099–1100]]</p>
<p>Çoğu anestezik subanestezik dozda önce aktivasyon, doz arttığında ise giderek daha belirgin depresyon oluşturur. [[K7 s. 1099]] Bu nedenle monitörde bir değişiklik görüldüğünde cerrahi uyarıyı, anestezi düzeyini ve serebral perfüzyonu birlikte değerlendirmek gerekir. [[K7 s. 1098–1099]]</p>
<table class="kl07b-tablo"><caption>Anestezik ajana göre EEG bulgusu</caption><thead><tr><th scope="col">Ajan</th><th scope="col">Kayıtta ne değişir?</th></tr></thead><tbody>
<tr><th scope="row">İzofluran, desfluran, sevofluran</th><td>Yüksek dozda (&gt;1,2–1,5 MAC) patlama-baskılanma görülebilir. [[K7 s. 1099]]</td></tr>
<tr><th scope="row">Nitröz oksit</th><td>Hem frekans hem genlik artar ve yüksek genlikli bir aktivasyon ortaya çıkar. [[K7 s. 1099]]</td></tr>
<tr><th scope="row">Benzodiazepinler</th><td>EEG’de hem aktivasyon hem depresyon oluşturabilirler. [[K7 s. 1100]]</td></tr>
<tr><th scope="row">Barbitüratlar, etomidat, propofol</th><td>Benzer bir seyir gösterirler ve sık kullanılan intravenöz ajanlar arasında yüksek dozda patlama-baskılanma ile elektriksel sessizlik oluşturabilenler bunlardır. [[K7 s. 1100]]</td></tr>
<tr><th scope="row">Opioidler</th><td>Tipik etki doz arttıkça derinleşen EEG depresyonudur. [[K7 s. 1100]]</td></tr>
<tr><th scope="row">Ketamin</th><td>Önce ritmik, yüksek genlikli teta etkinliği görülür, ardından çok yüksek genlikli gama ile düşük genlikli beta etkinliği ortaya çıkar. [[K7 s. 1100]]</td></tr></tbody></table>
<table class="kl07b-tablo kl07b-iki"><caption>EEG’yi aktive eden ve deprese eden etkenler [[K7 s. 1099]]</caption><thead><tr><th scope="col">Aktivasyon</th><th scope="col">Depresyon</th></tr></thead><tbody>
<tr><td>İnhalasyon ajanları (subanestezik)</td><td>İnhalasyon ajanları (1–2 MAC)</td></tr>
<tr><td>Barbitüratlar (küçük doz)</td><td>Barbitüratlar</td></tr>
<tr><td>Benzodiazepinler (küçük doz)</td><td>Opioidler</td></tr>
<tr><td>Etomidat (küçük doz)</td><td>Propofol, etomidat</td></tr>
<tr><td>Nitröz oksit, ketamin</td><td>Hipokapni, belirgin hiperkapni</td></tr>
<tr><td>Hafif hiperkapni</td><td>Hipotermi</td></tr>
<tr><td>Duyusal uyarı, erken hipoksi</td><td>Geç hipoksi, iskemi</td></tr></tbody></table>
<p><a href="#/dersler/fizyoloji/ek45">Fizyoloji · EEG, uyarılmış potansiyeller ve uyku</a></p></section>
<section class="wrap blk ders-sec" id="kl07b-yol"><h2>Hangi uyarılmış yanıt hangi yolu izler?</h2>
<p class="intro">Bu kayıtlar merkezi sinir sisteminin işlevsel bütünlüğünü değerlendirir, nörocerrahide uyarılmış potansiyeller EEG’den daha sık kullanılır. [[K7 s. 1098]]</p>
${kl07bSekil('yol','Uyarılmış yanıtın yolu ve volatil anesteziğin kayda etkisi')}
<p>Uyarılmış potansiyellerin yorumu EEG’den daha karmaşıktır. [[K7 s. 1100]] Uyarandan yanıtın ortaya çıkmasına kadar geçen süre, yani latans, yanıtın kaynağı ve anesteziklere duyarlılığı hakkında ipucu verir. [[K7 s. 1100]]</p>
<ul><li><b>Kısa latans.</b> Yanıt uyarılan sinirden veya beyin sapından doğar ve genellikle anesteziklerden en az etkilenen yanıttır. [[K7 s. 1100]] Ketamin kısa latanslı sinyalin genliğini genellikle artırır. [[K7 s. 1100]]</li>
<li><b>Orta ve uzun latans.</b> Yanıtların kökeni ağırlıklı olarak kortekstir. [[K7 s. 1100]] Çoğu ajan uzun latanslı yanıtları subanestezik düzeylerde bile değiştirir. [[K7 s. 1100]]</li>
<li><b>Modalite.</b> Anesteziye en duyarlı kayıt görsel, en az duyarlı kayıt beyin sapı işitsel uyarılmış yanıtıdır. [[K7 s. 1100]]</li></ul>
<p>Klinik dozlarda intravenöz ajanlar uyarılmış yanıtları genellikle volatil ajanlardan daha az değiştirir, ancak yüksek dozda onlar da genliği azaltıp latansı uzatabilir. [[K7 s. 1100]] İnhalasyon konsantrasyonunun sık değiştirilmesi kaydı yorumlamayı neredeyse olanaksız kılar. [[K7 s. 1100–1101]] Yazarlar bu izlem sırasında volatil ajan kullanacaklarsa konsantrasyonu ≤0,5 MAC düzeyinde ve sabit tutmayı tercih eder. [[K7 s. 1101]]</p></section>
<section class="wrap blk ders-sec" id="kl07b-klemp"><h2>Karotis klempi sırasında aynı hemisfer yeterince kanlanıyor mu?</h2>
<p class="intro">Klemp konduğunda ameliyat tarafındaki hemisferin yetersiz kanlandığını erken fark etmek, bozukluğu cerrahi sürerken düzeltme fırsatı verir. [[K7 s. 1102]]</p>
${kl07bSekil('klemp','Klempte Willis poligonu üzerinden kollateral akım ve izlem')}
${kl07bSekil('klemp_res','Uyanık karotis endarterektomisi: rejyonal blok ve nörolojik izlem')}
<p class="viz-foot">Serebral dolaşım şemasına dayanır. Göstergeler şematiktir; kitap güdük basıncı ile EEG ya da satürasyon arasında sayısal bir ilişki vermez. [[K7 s. 1102–1104]]</p>
<h3>Ameliyat öncesinde karşılaştırma noktası oluşturun</h3>
<p>Ateroskleroz sistemik bir hastalıktır ve karotis darlığına sıklıkla koroner veya periferik arter hastalığı eşlik eder. [[K7 s. 1101]] Kitap, kardiyak değerlendirmede Amerikan Kardiyoloji Koleji ve Amerikan Kalp Derneğinin hasta risk etkenlerine dayanan algoritmalarını temel alır. [[K7 s. 1101]] Ayrıntılı nörolojik muayenede özellikle motor işlevi kaydedin ki derlenmede fark edilen güçsüzlüğün yeni olup olmadığı anlaşılabilsin. [[K7 s. 1101]]</p>
<div class="kl07b-kartlar"><div class="card"><h3>Genel anestezi</h3><p>ABD’de hastaların çoğunda bu teknik kullanılmıştır. [[K7 s. 1101]] Birçok cerrah, iskemi gelişmesi durumunda hava yolunun kontrol altında ve hastanın tam anestezi altında olmasını tercih etmiştir. [[K7 s. 1101]]</p></div>
<div class="card"><h3>Rejyonal anestezi</h3><p>Genellikle yüzeyel servikal pleksus bloğu uygulanır. [[K7 s. 1102]] Bazı merkezler, monitörize anestezi bakımıyla hasta konforu, uygun cerrahi saha ve hemodinamik kararlılık sağlanabilmesini üstünlük sayar. [[K7 s. 1102]] Uyanık hastada afazi, yüzde düşme veya hemiparezi doğrudan gözlenebilir ve bu muayene klemp sırasında perfüzyonun en iyi klinik göstergesidir. [[K7 s. 1102]]</p></div></div>
<h3>Dolaylı bulgular ve şant kararı</h3>
<ul><li><b>Kollateral dolaşım.</b> Klemp ve arter insizyonundan sonra distal uçtan geri kanama, klempin ilerisinde kollateral akım bulunduğunu düşündürür ancak nicel bir ölçüm sağlamaz. [[K7 s. 1102]] Güdük basıncı bu perfüzyonu sayısallaştırmaya çalışır. [[K7 s. 1102]]</li>
<li><b>Tartışmalı sınırlar.</b> Bazı cerrahlar geçirilmiş inmede basınçtan bağımsız olarak, diğer hastalarda ise güdük basıncı 25 mmHg’nin altındaysa şant kullanır. [[K7 s. 1102]] Birçok cerrah 50 mmHg sınırını benimser ve seçici şant gereksinimini öngörmede güdük basıncının güvenilirliği tartışmalıdır. [[K7 s. 1102]] Tüm hastalara şant, hiç şant kullanmama ve seçici şant yaklaşımlarından hangisinin üstün olduğunu sonuç verileri göstermemiştir. [[K7 s. 1102–1103]]</li>
<li><b>Diğer kayıtlar.</b> Juguler venöz oksijen satürasyonu ve transkraniyal Doppler de genel anestezide kullanılan dolaylı yöntemlerdir. [[K7 s. 1102]] EEG’nin ince ayrıntılarını çözümlemek yoğun emek ve teknoloji gerektirir, buna nadiren ihtiyaç duyulur. [[K7 s. 1104]] Uyarılmış potansiyeller de kullanılabilir ve nörofizyolojik iskemi bulgusunda cerrah onarım boyunca aynı hemisferin perfüzyonunu sürdürmek üzere şant yerleştirebilir. [[K7 s. 1104]]</li></ul>
<h3>Klempte ve derlenmede hemodinami</h3>
<p>Klemp sırasında ve derlenmenin ilk döneminde hemodinami sıklıkla değişkendir. [[K7 s. 1104]]</p>
<ul><li><b>Kalp hızı.</b> Karotis sinüsünün cerrahi manipülasyonu vagal uyarıyla bradikardi oluşturabilir. [[K7 s. 1104]] Taşikardi ise stres, ağrı veya sinüs manipülasyonuna bağlı katekolamin salımıyla gelişebilir. [[K7 s. 1104]]</li>
<li><b>Hipotansiyon.</b> Anesteziklerin vazodilatör ve negatif inotrop etkileri kan basıncını düşürebilir. [[K7 s. 1104]] Klemp açılınca hipotansiyon özellikle ileri darlıkta sık görülür. [[K7 s. 1104]] Kitap olası bir açıklama olarak reperfüzyona karşı koruyucu otoregülasyon sırasında renin, vazopressin ve noradrenalin üretiminin azalmasını tartışır. [[K7 s. 1104]]</li>
<li><b>Hipertansiyon.</b> Önceden var olan hipertansiyon cerrahi stres ve karotis cisimciğinin manipülasyonuyla ağırlaşabilir, katekolamin salımı ve sempatik uyarı buna katkıda bulunur. [[K7 s. 1104–1105]]</li></ul>
<p>Karotis cerrahisinde invaziv arter basıncı izlemi ve vazoaktif ilaç infüzyonuna uygun venöz erişim gerekir. [[K7 s. 1105]]</p></section>
<section class="wrap blk ders-sec" id="kl07b-vaka"><h2>Vaka · Sağ karotis ameliyatından sonra sol tarafta güçsüzlük</h2>
<div class="card"><p class="intro">Sağ karotis endarterektomisi geçiren 62 yaşındaki erkekte derlenme odasına gelir gelmez karşı tarafta güçsüzlük fark ediliyor. [[K7 s. 1101]]</p></div>
${kl07bSekil('karotis','Geç hiperperfüzyonun görülebildiği ileri karotis darlığı')}
<p><b>Zamanlamayı ayırın.</b> Yeni ve hemen ortaya çıkan güçsüzlükte en olası neden arterden artere emboliye bağlı inmedir, kitap benzer hastaların %95’inden fazlasını bu grupta değerlendirir. [[K7 s. 1105]] Hiperperfüzyon sendromu ise tipik olarak derlenme odasındaki ilk dakikalarda değil, birkaç saat sonra baş ağrısıyla belirir ve ağır olguda hemiparezi gelişir. [[K7 s. 1105]]</p>
${kl07bSekil('zaman','Emboli mi hiperperfüzyon mu? Mekanizma ve başlangıç zamanı')}
<ol><li>Ameliyat öncesi motor muayeneyle karşılaştırın ve yeni bulguyu acil kabul edin. [[K7 s. 1101]] Hemen ayrıntılı nörolojik muayene yaparak kraniyal sinir tutulumunu ve karşı taraftaki güç kaybının derecesini kaydedin. [[K7 s. 1105]]</li>
<li>Hemodinamik değişiklikleri gecikmeden tedavi edin ve hemoglobin ile oksijenlenmenin yeterli olduğundan emin olun. [[K7 s. 1105]]</li>
<li>Cerrahı hemen haberdar edin. [[K7 s. 1105]] İntimal sütür hattında sorun olup olmadığını değerlendirmek için sıklıkla karotis ultrasonografisi gerekir ve arteri eksplorasyon için yeniden ameliyata almak gerekebilir. [[K7 s. 1105]]</li></ol></section>
<section class="wrap blk ders-sec" id="kl07b-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl07b-1"></div></div><div class="viz"><div data-viz="mtf" data-q="kl07b-2"></div></div><div class="viz"><div data-viz="mtf" data-q="kl07b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl07b-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Sağ karotis endarterektomisi geçiren 62 yaşındaki hasta derlenmede sol eliyle elinizi sıkmakta güçlük çekiyor. [[K7 s. 1101]] İlk değerlendirmeniz ve cerraha ileteceğiniz bulgular nelerdir?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Önceki motor muayeneyi öğrenin. [[K7 s. 1101]] Şimdiki kuvvet kaybını ve kraniyal sinir bulgularını derecelendirin. [[K7 s. 1105]]</li>
<li>Erken başlangıçta arterden artere emboliyi ön planda tutun, saatler sonra baş ağrısı eklenirse hiperperfüzyon olasılığını düşünün. [[K7 s. 1105]]</li>
<li>Hemodinami, hemoglobin ve oksijenlenmeyi değerlendirirken cerrahı gecikmeden bilgilendirin. [[K7 s. 1105]]</li>
<li>Karotis ultrasonografisinde intimal sütür hattını değerlendirin ve yeniden eksplorasyon olasılığını görüşün. [[K7 s. 1105]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Karotis klempini başlangıç noktası alıp uyanık hasta ve genel anestezi için iki dal çizin. [[K7 s. 1102]] Birinde konuşma ve karşı el muayenesini, diğerinde EEG değişikliğinden şant değerlendirmesine giden yolu anlatın. [[K7 s. 1102–1104]]</div>
<div class="note plain"><b>Ek sorular.</b> Güdük basıncı tek başına neden karar verdirmez? [[K7 s. 1102–1103]] Serebral satürasyonu hangi referansla karşılaştırırsınız? [[K7 s. 1104]] Klemp açıldığında kan basıncı nasıl değişebilir? [[K7 s. 1104]]</div></section>
<section class="wrap blk ders-sec" id="kl07b-ozet"><h2>Özet</h2><ul class="ozet">
<li>Penumbrada işlev kaybı belirgin olsa bile akım zamanında düzelirse doku toparlanabilir. [[K7 s. 1096]]</li>
<li>Hipotermi bazal ve elektriksel gereksinimi birlikte azaltır, anestezikle sağlanan elektriksel sessizlikte bazal enerji gideri sürer. [[K7 s. 1097]]</li>
<li>Uyarılmış potansiyeldeki değişikliği yorumlarken izlenen yolu, latansı ve anestezik konsantrasyonunun değişip değişmediğini dikkate alın. [[K7 s. 1100–1101]]</li>
<li>Karotis ameliyatından hemen sonra yeni güçsüzlükte nörolojik muayene, dolaşım ve oksijen sunumunun güvenceye alınması ve cerrahın bilgilendirilmesi gecikmemelidir. [[K7 s. 1105]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="07b"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/07a">← İnhalasyon ve intravenöz anesteziklerin serebral fizyoloji üzerine etkileri</a><a href="#/dersler/klinik/08a">Sonraki: İntrakraniyal hipertansiyon, supratentoryal kitleler ve arka çukur cerrahisi →</a></nav></section>`
};
