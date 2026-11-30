VERI.sorular = VERI.sorular || {};
VERI.sorular['kl02c-1'] = {
  no: 1, kagit: 'Paper B · Klinik anestezi', kok: 'Direkt laringoskopiye hazırlık ve tüpün geçirilmesi', kaynak: '[[K7 s. 599–602]]',
  onermeler: [
    {t:'Genel anestezi alan her hastada trakeal entübasyon gerekir.', d:false, n:'Kısa ve küçük girişimlerde maske veya laringeal maske ile ventilasyon çoğu kez yeterlidir. [[K7 s. 599]]'},
    {t:'Laringoskop ampulü oynatıldığında ışığın kesilip gelmesi temas kusurunu düşündürür.', d:true, n:'Temas bozukluğu ışığı kesintiye uğratır, pil tükenirken ışık giderek zayıflar. [[K7 s. 599]]'},
    {t:'Eğri bleytin ucu genellikle vallekulaya yerleştirilir.', d:true, n:'Eğri bleytin uç noktası vallekuladır, düz bleyt epiglotu doğrudan kaldırır. [[K7 s. 602]]'},
    {t:'Kaf basıncının yeterli olduğunu pilot balonun parmakla sertliği güvenilir biçimde gösterir.', d:false, n:'Parmakla değerlendirme yetersiz veya aşırı kaf basıncını güvenilir biçimde ayırt ettirmez. [[K7 s. 602]]'},
    {t:'Koklama pozisyonunda alt servikal omurga ekstansiyondadır.', d:false, n:'Baş desteği alt servikal bölgede fleksiyon sağlar, ekstansiyon atlantooksipital eklemdedir. [[K7 s. 600]]'}
  ]
};
VERI.sorular['kl02c-2'] = {
  no: 2, kagit: 'Paper B · Klinik anestezi', kok: 'Yerleşimin doğrulanması ve güçlükle karşılaşınca seçim', kaynak:'[[K7 s. 603–611]]',
  onermeler: [
    {t:'Kalp debisi yoksa ekspiryum sonu CO₂ saptanmayabilir.', d:true, n:'Akciğere kan akımı olmadığında trakeal tüpten de ekspiryum sonu CO₂ alınamaz. [[K7 s. 603]]'},
    {t:'Sürekli kapnogram endobronşiyal entübasyonu dışlar.', d:false, n:'Bronş içine ilerlemiş tüpte de ekshale CO₂ saptanabilir. [[K7 s. 603]]'},
    {t:'Endobronşiyal entübasyonun erken bulgusu tepe inspiratuvar basıncın artması olabilir.', d:true, n:'Kitapta basınç artışı çoğu zaman ilk ipucu olarak verilir. [[K7 s. 603]]'},
    {t:'Glottis görülüyor ancak tüp yönlendirilemiyorsa video laringoskopla birlikte buji kullanılabilir.', d:true, n:'Buji, görülen larengeal açıklıktan tüpün geçirilmesine yardımcı olabilir. [[K7 s. 611]]'},
    {t:'Maske ventilasyonu da zorlaştığında aynı başarısız entübasyon girişimi sürdürülmelidir.', d:false, n:'Bu durumda alternatif hava yolu yöntemlerine hemen geçilir. [[K7 s. 606]]'}
  ]
};
VERI.sorular['kl02c-3'] = {
  no: 3, kagit: 'Paper B · Klinik anestezi', kok: 'Nazal yol ve fleksibl fiberoptik entübasyon', kaynak:'[[K7 s. 612–616]]',
  onermeler: [
    {t:'Nazotrakeal tüpün eğik açıklığı konkalara doğru çevrilir.', d:false, n:'Açıklık laterale, konkaların aksi yönüne bakar. [[K7 s. 612]]'},
    {t:'Kör nazal teknikte tüp, soluk sesinin en güçlü olduğu yönde inspirasyonda ilerletilir.', d:true, n:'Spontan soluyan hastada glottise yönelmede soluk sesleri kılavuzluk eder. [[K7 s. 613]]'},
    {t:'Kısıtlı ağız açıklığı nazal fiberoptik yol seçimini destekler.', d:true, n:'Ağız yeterince açılamadığında fleksibl bronkoskop burundan ilerletilebilir. [[K7 s. 614]]'},
    {t:'Bronkoskop gövdesini nispeten düz tutmak uç yönünün kontrolünü kolaylaştırır.', d:true, n:'Sap döndürüldüğünde distal uç da benzer miktarda ve aynı yönde döner. [[K7 s. 615]]'},
    {t:'Erişkinde bronkoskop çekilmeden önce tüp ucunun karinanın 3 cm üzerinde olduğu görülebilir.', d:true, n:'Kitap son konumun bu mesafede doğrudan görülerek doğrulanmasını tarif eder. [[K7 s. 616]]'}
  ]
};

const KL02C_SEKILLER = {
  oral_res: [
    ['Bleyt ucu ve vallekula','Eğri bleytin ucu dil köküyle epiglot arasındaki vallekulaya oturur. [[K7 s. 602]]'],
    ['Epiglot','Eğri bleytin ucu epiglotun önündeki vallekulaya yerleştirilir, düz bleyt ucu ise epiglotu örter. [[K7 s. 602]]'],
    ['Ses telleri','Tüp açık ses tellerinin arasından geçer. [[K7 s. 602]]'],
    ['Dil','Bleytin kenarı dili sola alarak görüş alanını açar. [[K7 s. 602]]'],
    ['Üst kesiciler','Bleyt ile üst kesiciler arasında boşluk bırakılır. [[K7 s. 602]]'],
    ['Sap','Sap çene kemiğine dik bir düzlemde yukarı ve hastadan uzağa kaldırılır. [[K7 s. 602]]'],
    ['Özofagus girişi','Farenks krikoid düzeyinde özofagusa açılır. [[K7 s. 564]]']
  ],
  membran_res: [
    ['Tiroid kıkırdak','Krikotiroid membranın üst sınırını oluşturur. [[K7 s. 568–569]]'],
    ['Krikotiroid membran','Tiroid ve krikoid kıkırdaklar arasında uzanır. [[K7 s. 568–569]]'],
    ['Krikoid kıkırdak','Trakea bu kıkırdağın hemen altında başlar. [[K7 s. 569]]'],
    ['Trakea halkaları','Kıkırdak halkalar trakeayı önden destekler. [[K7 s. 569]]'],
    ['Tiroid bezi istmusu','Çizimde iki lob arasındaki doku yarı saydamdır. Arkasında trakeanın kıkırdak halkaları görülür. [[K7 s. 569]]'],
    ['Hyoid kemik','Hava yolu muayenesinde çene ucu ile hyoid arasındaki mesafe değerlendirilir. [[K7 s. 628]]'],
    ['Suprasternal çentik','Tüpün kafı bu çentik düzeyinde palpasyonla değerlendirilebilir. [[K7 s. 603–604]]']
  ],
  stile: [
    ['Konnektör','Solunum devresinden ayrılma olasılığını azaltmak için konnektörü tüpe sıkıca oturtun. [[K7 s. 599]]'],
    ['Stile','Stileyi tüpün içine yerleştirdikten sonra uca hokey sopası biçimi verin. [[K7 s. 599–600]]'],
    ['Distal kıvrım','Önde yerleşimli larenkste bu kıvrım tüp ucunu glottise yönlendirmeyi kolaylaştırır. [[K7 s. 599]]'],
    ['Kaf','Şırıngayla kafı şişirin ve şırıngayı ayırın. [[K7 s. 599]] Basıncın korunması kafın ve valfin çalıştığını gösterir. [[K7 s. 599]]'],
    ['Pilot balon','Pilot balonu sıkarak trakea mukozasına uygulanan basıncın güvenli olduğuna karar verilemez. [[K7 s. 602]]']
  ],
  pozisyon: [
    ['Baş desteği','Oksiputun altına yastık veya yumuşak bir destek koyarak başı ameliyat masasından 5–10 cm yükseltin. [[K7 s. 600]]'],
    ['Alt servikal bölge','Destek alt servikal omurgayı fleksiyona getirir. [[K7 s. 600]]'],
    ['Başın ekstansiyonu','Alt boyundaki fleksiyona atlantooksipital eklemde ekstansiyon eklendiğinde koklama pozisyonu elde edilir. [[K7 s. 600]]']
  ],
  oral: [
    ['Ağız','Ağzı açın, laringoskopu sol elle tutarak bleyti dişlere değdirmeden orofarenksin sağından ilerletin. [[K7 s. 602]] Bleytin kenarıyla dili sola ve yukarı süpürerek tüp için görüş alanı açın. [[K7 s. 602]]'],
    ['Epiglot','Eğri bleytin ucunu genellikle vallekulaya yerleştirin, düz bleytle epiglotu doğrudan kaldırın. [[K7 s. 602]] Her iki bleytte sapı mandibulaya dik bir düzlemde yukarı ve hastadan uzağa kaldırarak ses tellerini görün. [[K7 s. 602]]'],
    ['Glottis','Önde kalan glottisi görüş hattına almak için uygulayıcı veya yardımcısı larenkse dışarıdan arkaya, yukarı ve sağa bası uygulayabilir (BURP). [[K7 s. 602]] Sağ elle tuttuğunuz tüpün ucunu açık ses telleri arasından geçirin. [[K7 s. 602]]'],
    ['Kaf','Kafı larenksin ötesinde, üst trakeada bırakın ve bleyti dişleri koruyarak çıkarın. [[K7 s. 602]] Pozitif basınçlı ventilasyonda kaçağı önleyen en az hava ile kafı şişirin. [[K7 s. 602]]']
  ],
  kontrol: [
    ['CO₂ sürüyor','Ekshale CO₂’nin soluktan soluğa sürmesi trakeal yerleşim için en güçlü doğrulamadır, ancak tüpün bir bronşa ilerlemiş olmasını dışlamaz. [[K7 s. 603]]'],
    ['CO₂ yok','Kalp debisi yoksa ekspiryum sonunda CO₂ de saptanmaz. [[K7 s. 603]] Tüpün özofagusta mı trakeada mı olduğu belirsizse laringoskopiyi yineleyip yerini görün. [[K7 s. 603]]'],
    ['Tepe basıncı arttı','Endobronşiyal entübasyonda ilk dikkati çeken değişiklik çoğu kez tepe inspiratuvar basıncın yükselmesidir. [[K7 s. 603]]'],
    ['Kaf yüksek','Krikoid kıkırdağın üstünde palpe edilen kaf fazla yukarıdadır. [[K7 s. 604]] Kafın uzun süre larenkste kalması ameliyat sonrası ses kısıklığına neden olabilir ve kazara ekstübasyon riskini artırır. [[K7 s. 604]]']
  ],
  asa: [
    ['Uyanık girişim','Uyanık hastada noninvaziv entübasyon veya invaziv erişim planlanabilir. [[K7 s. 607]] Noninvaziv girişim başarısızsa işlemi iptal etme, diğer anestezi seçenekleri ve invaziv erişimin uygulanabilirliği değerlendirilir. [[K7 s. 607–608]]'],
    ['Maske yeterli','İndüksiyondan sonra entübasyon başarısızsa yardım çağırmayı, spontan solunuma dönmeyi ve hastayı uyandırmayı düşünün. [[K7 s. 607]] Maskeyle yeterli ventilasyon sürdükçe acil olmayan yolda farklı bir entübasyon yaklaşımı denenebilir. [[K7 s. 607–608]] Bu yolda maske ve SGA ile ventilasyon da yetersizleşirse acil yola geçilir. [[K7 s. 607]]'],
    ['Maske yetersiz','Entübasyon başarısız ve maske ventilasyonu yetersizse supraglottik hava yolu aracı (SGA) deneyin. [[K7 s. 607]] SGA ile yeterli ventilasyon sağlanırsa alternatif entübasyon yaklaşımlarını değerlendirecek zaman kazanılır. [[K7 s. 607–608]]'],
    ['SGA da yetersiz','SGA uygulanamıyor veya ventilasyon yetersiz kalıyorsa yardım çağırın ve acil hava yolu yönetimine geçin. [[K7 s. 607]] Acil noninvaziv ventilasyon için SGA kullanılır, bununla da ventilasyon sağlanamazsa acil invaziv erişim gerekir. [[K7 s. 607–608]]']
  ],
  das: [
    ['Plan A','Maske ile ventile edin, baş ve boyun pozisyonunu düzeltin, preoksijenasyon ve yeterli nöromüsküler blok sağlayın. [[K7 s. 609]] Güçlükte yardım çağırın, direkt veya video laringoskopide 3 + 1 girişim sınırını gözetin. [[K7 s. 609]] Dış larengeal manipülasyonu, bujiyi ve uygulanıyorsa krikoid basının kaldırılmasını değerlendirin. [[K7 s. 609]] Oksijenasyonu ve anesteziyi sürdürün, başarıyı kapnografiyle doğrulayın. [[K7 s. 609]]'],
    ['Plan B','Entübasyonun başarısızlığını ekibe bildirin ve oksijenasyonu ikinci kuşak bir SGA ile sağlamaya çalışın. [[K7 s. 609]] Cihazı veya boyutunu değiştirerek toplam en çok üç girişimde bulunun. [[K7 s. 609]] Ventilasyon sağlanırsa durup riskleri tartın. [[K7 s. 609]] Seçenekler uyandırma, araç içinden entübasyon, entübasyonsuz devam etme veya trakeostomi ya da krikotiroidotomidir. [[K7 s. 609–610]]'],
    ['Plan C','SGA ile ventilasyonun başarısızlığını bildirin ve yardımcı araçlarla iki kişilik maske ventilasyonunu son kez deneyin. [[K7 s. 609]] Maskeyle ventilasyon olanaksızsa nöromüsküler bloğu sağlayın. [[K7 s. 609]] Ventilasyon başarılırsa hastayı uyandırın. [[K7 s. 609–610]]'],
    ['Plan D','Entübe edilemiyor, oksijenlendirilemiyor (CICO) durumunu ilan edin ve yardım çağırın. [[K7 s. 609–610]] Üst hava yolundan %100 oksijen vermeyi sürdürürken nöromüsküler bloğu sağlayın, boynu ekstansiyona getirin ve bistüriyle krikotiroidotomiye geçin. [[K7 s. 610–611]]']
  ],
  membran: [
    ['Hazırlık','Anestezi altında ve paralize hastada entübasyon ve oksijenasyon başarısızsa acil boyun ön yüzü erişimi için yardım çağırın. [[K7 s. 610]] Kitaptaki DAS planında gerekli araçlar 10 numara bistüri, buji ve iç çapı 6 mm olan kaflı tüptür. [[K7 s. 610–611]] Larenksi elle kavrayarak krikotiroid membranın yerini belirleyin. [[K7 s. 611]]'],
    ['Palpe edilemiyor','Kaudalden sefalade 8–10 cm uzunluğunda dikey cilt insizyonu yapın. [[K7 s. 611]] İki elin parmaklarıyla dokuları künt olarak ayırın, larenksi tanıyıp sabitleyin ve palpe edilebilen membran için tarif edilen basamağa geçin. [[K7 s. 611]]'],
    ['Palpe ediliyor','Krikotiroid membrandan enine insizyon yapın, bistüriyi keskin kenarı kaudale bakacak şekilde 90° döndürün. [[K7 s. 611]] Bujinin kıvrık ucunu bıçak boyunca kaydırarak trakeaya yerleştirin. [[K7 s. 611]]'],
    ['Tüp ve kontrol','Kayganlaştırılmış 6 mm kaflı tüpü buji üzerinden trakeaya ilerletin. [[K7 s. 611]] Ventile edin, kafı şişirin, tüpün yerini kapnografiyle doğrulayın ve tüpü sabitleyin. [[K7 s. 611]]']
  ],
  nazal: [
    ['Burun tabanı','Suda çözünen jelle kayganlaştırılan tüpü yüze dik doğrultuda burun tabanı boyunca ilerletin. [[K7 s. 612]] Proksimal ucun baş yönüne çekilmesi distal ucun tabanı izlemesine yardım eder. [[K7 s. 612]]'],
    ['Alt konka','Tüp alt konkanın altından geçer ve eğik açıklığı laterale, konkalardan uzağa bakar. [[K7 s. 612]]'],
    ['Orofarenkste uç','Tüp ucu orofarenkste görülene kadar yavaşça ilerleyin, ardından laringoskopiyle açık ses tellerini bulun. [[K7 s. 612]] Uç çoğu kez doğrudan ilerler, gerekirse kafı zedelemeden Magill forsepsiyle kordlar arasına yönlendirilir. [[K7 s. 612]]']
  ],
  secim: [
    ['Maske güçlüğü','Maskeyle ventile edememe öngörülüyorsa ya da üst hava yolu tıkalıysa uyanık fiberoptik entübasyon seçilir. [[K7 s. 614]]'],
    ['Maske kolay','Entübasyonun güç olması beklenirken maske ventilasyonu kolay görünüyorsa anestezi altında fiberoptik girişim düşünülebilir. [[K7 s. 614]] Başarısız entübasyondan sonra da bu yaklaşım kullanılabilir. [[K7 s. 614]]'],
    ['Boyun hareketi','Travmada ve romatoid artritte servikal hareketi en aza indirmek fiberoptik yöntemin seçilme nedenlerindendir. [[K7 s. 614]] Uyanık işlemi kabul etmeyen bir hastada aynı amaçla anestezi altında fiberoptik entübasyon düşünülebilir. [[K7 s. 614]]'],
    ['Yüz veya kafatası','Yüz deformitesi ve yüz travması fiberoptik yöntem için uygun durumlardır. [[K7 s. 614]] Yüz veya kafatası yaralanmasında giriş yolu olarak ağız seçilir. [[K7 s. 614]]'],
    ['Dar ağız açıklığı','Ağız açıklığı az olduğunda fiberoptik entübasyon için burun yolu tercih edilebilir. [[K7 s. 614]]']
  ],
  fob: [
    ['Oksijenasyon','Bronkoskopun aspirasyon portundan kanala oksijen verilebilir. [[K7 s. 614]] Bu akım oksijenasyonu desteklerken sekresyonları optik uçtan uzaklaştırabilir. [[K7 s. 614]]'],
    ['Kordları geç','Bronkoskopun kayganlaştırılmış gövdesini endotrakeal tüp lümenine yerleştirin ve gövdeyi olabildiğince düz tutun. [[K7 s. 615]] Böylece sapı döndürünce distal uç benzer ölçüde aynı yöne döner. [[K7 s. 615]] Uç tüpten çıkarken görülen epiglot veya glottisi izleyerek bronkoskopu açık kordların arasından geçirin. [[K7 s. 615]]'],
    ['Karinayı bul','Bronkoskopu karina görüş alanına girene kadar ilerletin. [[K7 s. 616]] Trakea halkaları ve karinanın birlikte görülmesi bronkoskopun trakeada olduğunu kanıtlar. [[K7 s. 616]]'],
    ['Tüpü ilerlet','Bronkoskopu kılavuz olarak tutup tüpü üzerinden ilerletin. [[K7 s. 616]] Aritenoidler ve epiglot çevresindeki dar açı geçişi engelleyebilir. [[K7 s. 616]] Yana daha esnek ve distal açısı daha geniş olan spiralli tüp bu güçlüğü çoğu kez azaltır. [[K7 s. 616]]'],
    ['Son konum','Bronkoskopu çekmeden önce tüp ucunu karina ile aynı görüşte değerlendirin. [[K7 s. 616]] Erişkinde tüp ucunun karinanın 3 cm üzerinde olduğunu doğrulayın. [[K7 s. 616]]']
  ]
};

// Her durumdaki kısa yol SVG'de, ayrıntılı gerekçesi alt yazıda gösterilir.
const KL02C_YOLLAR = {
  oral: [
    ['Bleyt sağdan girer','Dil sola süpürülür'], ['Bleyt ucu yerleşir','Sap yukarı kaldırılır'],
    ['Ses telleri açık','Tüp kordları geçer'], ['Kaf üst trakeada','Kaçak durana dek şişir']
  ],
  kontrol: [
    ['CO₂ her solukta var','Derinliği ayrıca kontrol et'], ['CO₂ saptanmıyor','Debi ve tüp yerini sorgula'],
    ['Tepe basıncı yükseldi','Bronşa ilerlemeyi düşün'], ['Kaf krikoidin üstünde','Larenks içi yerleşim']
  ],
  asa: [
    ['Uyanık entübasyon','Başarısızsa planı değiştir'], ['Maske yeterli','Farklı entübasyon yöntemi'],
    ['Maske yetersiz','SGA ile ventile et'], ['SGA ile oksijenasyon yok','Acil invaziv erişim']
  ],
  das: [
    ['Maske ve laringoskopi','Başarı → kapnografi','Başarısızlık → B'],
    ['Supraglottik araç','Başarı → dur ve düşün','Başarısızlık → C'],
    ['Son maske girişimi','Başarı → uyandır','CICO → D'],
    ['Acil boyun ön yüzü erişimi','Bistüriyle krikotiroidotomi','Kapnografi ve izlem']
  ],
  membran: [
    ['CICO ilanı ve yardım','Membranı palpe et'], ['Membran belirsiz','Larenksi bul ve sabitle'],
    ['Membran belirgin','Bistüri ve buji'], ['Tüp buji üzerinden','Ventilasyon ve kapnografi']
  ],
  secim: [
    ['Beklenen maske güçlüğü','Uyanık fiberoptik girişim'], ['Zor entübasyon, maske kolay','Anestezi altında girişim'],
    ['Servikal hareketi azalt','Uyanığı reddederse anestezi altında'], ['Yüz veya kafatası travması','Oral fiberoptik yol'],
    ['Ağız açıklığı kısıtlı','Nazal fiberoptik yol']
  ],
  fob: [
    ['Oksijen kaynağı','Bronkoskop aspirasyon kanalı'], ['Epiglot veya glottis görünür','Bronkoskop kordları geçer'],
    ['Trakea halkaları ve karina','Bronkoskop trakeada'], ['Bronkoskop kılavuzluğunda','Tüp trakeaya ilerler'],
    ['Tüp ucu görünür','Erişkinde karinanın 3 cm üstü']
  ]
};

function kl02cSekil(id, baslik, foot) {
  const icerik = KL02C_SEKILLER[id].map(([ad, metin], i) => {
    const yol = KL02C_YOLLAR[id]?.[i];
    return '<p><b>' + (yol ? yol.join(' → ') : ad) + '</b> · ' + metin + '</p>';
  }).join('');
  return '<div class="viz kl02c-sekil"><div class="viz-head"><h3>' + baslik + '</h3></div><div data-viz="kl02c_' + id + '">' + icerik + '</div><p class="viz-cap" aria-live="polite"></p>' + (foot ? '<p class="viz-foot">' + foot + '</p>' : '') + '</div>';
}

const KL02C_NAV = [
  ['hazirlik','Karar ve hazırlık'], ['pozisyon','Pozisyon'], ['oral','Orotrakeal yol'],
  ['kontrol','Tüpün yeri'], ['asa','Başarısız girişim'], ['das','DAS planları'],
  ['nazal','Nazotrakeal yol'], ['secim','Fiberoptik yol seçimi'], ['fob','Bronkoskopla ilerleme'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
SAYFALAR['dersler/klinik/02c'] = {
  grup:'dersler', eyebrow:'Klinik · Bölüm 2 · Ders 02c',
  baslik:'Direkt, nazotrakeal ve fleksibl fiberoptik entübasyon',
  lede:'Glottisi gördüğünüz hâlde tüp geçmiyorsa neyi değiştirirsiniz? Tüp geçtikten sonra trakeada olduğunu ve ucunun doğru derinlikte kaldığını nasıl gösterirsiniz?',
  html:`
<nav class="wrap ders-nav" aria-label="Bu derste">${KL02C_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl02c-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl02c-hazirlik"><h2>Hangi hastada entübasyon gerekir?</h2>
<p class="intro">Trakeal entübasyon genel anestezide sık uygulanır ancak girişimin riski vardır ve her hasta için gerekli değildir. [[K7 s. 598–599]]</p>
${kl02cSekil('stile','Stileli tüpü kullanıma hazırlayın')}
<div class="cols"><div class="card"><h3>Hava yolunu koruma ve erişim</h3><p>Aspirasyon riski, vücut boşluklarını ilgilendiren cerrahi ve baş-boyun ameliyatları entübasyon endikasyonları arasındadır. [[K7 s. 599]] Yüzüstü pozisyonda veya hastanın başı anestezi çalışma istasyonundan uzağa çevrildiğinde hava yoluna erişim kısıtlanacağı için entübasyon endikedir. [[K7 s. 599]]</p></div>
<div class="card"><h3>Kısa ve küçük girişimler</h3><p>Sistoskopi, anestezi altında muayene, inguinal herni onarımı veya ekstremite cerrahisinde yüz maskesi ya da laringeal maske (LMA) çoğu kez yeterlidir. [[K7 s. 599]] Kitap, anestezide supraglottik araçların kullanım alanının genişlediğini belirtir. [[K7 s. 599]]</p></div></div>
<h3>İndüksiyondan önce masada</h3><ul>
<li><b>Endotrakeal tüp (ETT).</b> Tüpü inceleyin, kaf ve valf kontrolünü tamamlayın. [[K7 s. 599]] Bazı anestezistler ölü boşluğu, bronşa ilerleme olasılığını veya kıvrılarak tıkanma riskini azaltmak için tüpü önceden belirlenen uzunluğa kısaltır. [[K7 s. 599]]</li>
<li><b>Laringoskop.</b> Seçtiğiniz bleyti sapa kilitleyin ve ampulü hafifçe oynatarak ışığın sabit kaldığını kontrol edin. [[K7 s. 599]] Yanıp sönme elektrik temasında soruna, ışığın giderek zayıflaması pilin tükenmesine işaret eder. [[K7 s. 599]]</li>
<li><b>Yedekler ve aspirasyon.</b> Yedek sap, bleyt, öngörülen tüpten bir boy küçük ETT, stile ve entübasyon bujisi hemen erişilebilir olmalıdır. [[K7 s. 599]] Beklenmedik sekresyonu, kanı ya da kusmuğu temizleyebilmek için aspiratörün çalıştığını doğrulayın. [[K7 s. 599]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl02c-pozisyon"><h2>Ağızdan glottise görüş hattı</h2>
<p class="intro">Direkt laringoskopide farenksin yumuşak dokuları yer değiştirir ve ağızdan glottise doğrudan bir görüş hattı açılır. [[K7 s. 600]]</p>
${kl02cSekil('pozisyon','Koklama pozisyonunda baş ve boyun')}
<p>Glottisi yeterince görebilmek çoğu zaman başlangıç pozisyonuna bağlıdır. [[K7 s. 600]] Operatörün belini gereksiz yere zorlamaması için hastanın başı, anestezistin beliyle aynı düzeyde veya daha yukarıda olmalıdır. [[K7 s. 600]]</p>
<ul><li><b>Apneye hazırlık.</b> İndüksiyondan önce rutin preoksijenasyon yapılır. [[K7 s. 601]] Maskeyi kabul etmeyen hastada bu basamak atlanabilir, ancak apne sonrasında hızlı desatürasyon riski artar. [[K7 s. 601]] Bu durumda genel anestezi indüksiyonundan sonra, entübasyondan önce balon-maske ventilasyonuyla preoksijenasyon yapılabilir. [[K7 s. 601]] <a href="#/dersler/klinik/02a">Preoksijenasyon ve maske ventilasyonu</a></li>
<li><b>Gözleri koruma.</b> Genel anestezi koruyucu kornea refleksini ortadan kaldırır. [[K7 s. 602]] Hava yolu manipülasyonu sırasında korneanın sıyrılmasını önlemek için göz kapakları olabildiğince erken, sıklıkla göz merhemi uygulandıktan sonra, bantla kapatılır. [[K7 s. 602]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl02c-oral"><h2>Orotrakeal entübasyon</h2>
<p class="intro">Dil sola alındığında operatör hem glottisi hem de sağ elle ilerlettiği tüpün ses tellerinden geçişini görebilir. [[K7 s. 602]]</p>
${kl02cSekil('oral','Bleytin girişinden kafın şişirilmesine','Sol: operatörün eğri bleytle gördüğü glottis, sağ: bleyt, BURP ve kafın konumu. [[K7 s. 602–603]]')}
${kl02cSekil('oral_res','Eğri bleytin vallekuladaki konumu')}
<p>Bleytin dişlere doğrudan değmesine ve dudağın bleyt ile dişler arasında sıkışmasına izin vermeyin. [[K7 s. 602]] Fazla şişirilen kafın trakea mukozasına ilettiği basınç kapiller kan akımını engelleyip doku hasarına yol açabilir. [[K7 s. 602]]</p>
<div class="note"><b>Hasta uyanıksa</b><p>Bu sıra bilinci kapalı hasta için tarif edilir, uyanık ve genel durumu iyi hastalar oral entübasyonu çoğunlukla güç tolere eder. [[K7 s. 605]] İntravenöz sedasyon, orofarenkse lokal anestezik sprey, bölgesel sinir bloğu ve işlem boyunca hastaya güven veren iletişim girişimi kolaylaştırır. [[K7 s. 605]]</p></div></section>

<section class="wrap blk ders-sec" id="kl02c-kontrol"><h2>Tüp trakeada mı, derinliği uygun mu?</h2>
<p class="intro">Entübasyonun hemen ardından elle ventilasyon sırasında her iki akciğer apeksini ve epigastriyumu dinleyin, aynı anda kapnografi trasesini izleyin. [[K7 s. 603–605]]</p>
${kl02cSekil('kontrol','Bulguyu seçin ve hangi soruyu yanıtladığını görün','Önden larenks, trakea ve özofagus. Kapnogram ve tepe basıncı çubuğu sayısal değer değil, eğilim gösterir. [[K7 s. 603–604]]')}
<p>Bronkoskopla ETT içinden bakıldığında trakea halkalarının ve karinanın görülmesi de yerleşimi doğrular. [[K7 s. 603]] Tüp doğru yerdeyse bantla veya bağla sabitlenir. [[K7 s. 603]] <a href="#/dersler/fizik/11a">Kapnografinin ölçüm ilkesi</a></p>
<p>Bir elle pilot balonu sıkarken diğer elle suprasternal çentikte kafı palpe etmek, tüpün düzeyini yeniden kontrol etmeye yardım eder. [[K7 s. 603–604]] Tüpün yeri akciğer grafisi ya da yatak başı ultrasonografiyle de belgelenebilir. [[K7 s. 604]]</p></section>

<section class="wrap blk ders-sec" id="kl02c-asa"><h2>Girişim başarısızsa hangi koşul değişti?</h2>
<p class="intro">Başarısız girişimi aynı koşullarda tekrarlamak yerine hastanın ventile edilip edilemediğini değerlendirip sonraki girişimin yöntemini değiştirin. [[K7 s. 606–608]]</p>
${kl02cSekil('asa','ASA yaklaşımında ventilasyona göre yol seçimi','ASA zor hava yolu algoritmasının uyanık ve indüksiyon sonrası dalları, sadeleştirilmiş. [[K7 s. 607–608]]')}
<p>Kitapta aktarılan Amerikan Anestezistler Derneği (ASA) şeması önce iş birliği ve onam güçlüğünü, maske ventilasyonunu, SGA yerleştirmeyi, laringoskopiyi, entübasyonu ve cerrahi erişimi değerlendirir. [[K7 s. 607]] Her bir güçlüğün olasılığı ve klinik sonucu ilk stratejiyle yedeğini belirlerken dikkate alınır. [[K7 s. 607]]</p>
<p>Uyanık veya indüksiyon sonrası girişimi, invaziv veya noninvaziv başlangıcı, ilk yöntem olarak video laringoskopiyi ve spontan ventilasyonu sürdürmenin yararını tartın. [[K7 s. 607]] Tüm süreçte ek oksijen verme fırsatlarını kullanın ve ventilasyonu, SGA yerleşimini ya da entübasyonu ekshale CO₂ ile doğrulayın. [[K7 s. 607]]</p>
<ul><li><b>Görüş veya tüp geçişi yetersiz.</b> Pozisyonu düzeltme, daha küçük tüp, stile, farklı bleyt, indirekt laringoskop, nazal yol ve başka bir anestezistten yardım ilk değişiklik seçenekleridir. [[K7 s. 606]] Glottis iyi görüldüğü hâlde tüp yönlendirilemiyorsa video laringoskopla birlikte buji kullanımı sıklıkla geçişi kolaylaştırır. [[K7 s. 611–612]]</li>
<li><b>Alternatif entübasyon.</b> Video laringoskopi, farklı laringoskop bleytleri, fiberoptik entübasyon, standart veya entübasyona uygun LMA içinden fiberoptik kılavuzlu ya da kılavuzsuz geçiş, tüp değiştirici, entübasyon stilesi, ışıklı stile ve kör oral ya da nazal entübasyon şemadaki seçeneklerdir. [[K7 s. 608]]</li>
<li><b>Ventilasyon korunuyor ama entübasyon başarısız.</b> Alternatifler de sonuç vermezse invaziv erişim, uyandırıp uyanık entübasyona yeniden hazırlama veya cerrahiyi iptal etme değerlendirilir. [[K7 s. 607–608]] Cerrahiye maske, LMA, entübasyon LMA’sı veya larengeal tüple devam etmek, lokal infiltrasyon veya bölgesel blok diğer seçeneklerdir. [[K7 s. 607–608]] Bunlar genellikle maske ventilasyonunun sorun yaratmayacağını varsayar ve acil yolda yararları sınırlı olabilir. [[K7 s. 608]]</li>
<li><b>Ventilasyon da güç.</b> İkinci kuşak SGA, perkütan trakeal kateterden jet ventilasyon, krikotiroidotomi veya trakeostomi gibi alternatiflere hemen yönelin. [[K7 s. 606]] Acil noninvaziv girişimle ventilasyon geri kazanılırsa hastayı uyandırma, diğer seçeneklerin uygulanabilirliği veya invaziv erişim yeniden değerlendirilir. [[K7 s. 607–608]] ASA şeması invaziv yollar arasında cerrahi ve perkütan erişim, jet ventilasyon ve retrograd entübasyonu sayar. [[K7 s. 608]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl02c-das"><h2>Beklenmeyen zor entübasyonda DAS planları</h2>
<p class="intro">Kitaptaki 2015 Difficult Airway Society (DAS) şeması, erişkinde başarısız olan yöntemi yinelemek yerine oksijenasyonu koruyarak A planından D planına ilerler. [[K7 s. 608–611]]</p>
${kl02cSekil('das','Her planda hedefi ve çıkış yolunu izleyin','DAS 2015 genel akışı: soldaki şerit oksijenasyonun her planda sürdüğünü gösterir. [[K7 s. 609–611]]')}
${kl02cSekil('membran','Plan D’de membran palpasyonuna göre ilerleme','Sol: larenks iskeleti önden, sağ: orta hat sagital kesit. [[K7 s. 610–611]]')}
${kl02cSekil('membran_res','Boyun ön yüzünde krikotiroid membran')}
<p><b>Girişimden sonra.</b> Krikotiroidotomi sonrası acil yaşam tehdidi yoksa cerrahi ertelenir ve girişim yeri acilen cerrahi açıdan değerlendirilir. [[K7 s. 611]] Hava yolu için izleyen dönemin planını yapın, komplikasyonları izleyin ve hava yolu uyarı formunu doldurun. [[K7 s. 609]] Hastaya yüz yüze ve yazılı açıklama yapın, birinci basamak hekimine ve yerel kayıt sistemine yazılı bildirim gönderin. [[K7 s. 609]]</p></section>

<section class="wrap blk ders-sec" id="kl02c-nazal"><h2>Nazotrakeal entübasyon</h2>
<p class="intro">Nazal yolda laringoskopiden önce ETT burundan nazofarenkse, oradan orofarenkse ilerletilir. [[K7 s. 612]]</p>
${kl02cSekil('nazal','Burun tabanından orofarenkse iç güzergâh')}
<ul><li><b>Hazırlık.</b> Hastanın daha rahat soluduğu burun deliğini seçip hazırlayın. [[K7 s. 612]] %0,5 veya %0,25 fenilefrin ya da tolazolin burun damlası vazokonstriksiyonla mukozanın hacmini azaltır. [[K7 s. 612]] Uyanık hastada lokal anestezik merhem sürülmüş nazofarengeal hava yolu aracıyla burun deliğine merhem uygulanabilir, orofarengeal sprey ve sinir blokları eklenebilir. [[K7 s. 612]]</li>
<li><b>Orta yüz travması.</b> Ağır orta yüz travmasında burundan tüp, hava yolu aracı veya nazogastrik kateter geçirilmesi intrakraniyal yerleşim riski taşır. [[K7 s. 612]] Kafa tabanı kırığındaki radyografik örneği aşağıdaki kartta inceleyin. [[K7 s. 613]]</li>
<li><b>Kör nazal teknik.</b> Daha seyrek kullanılan bu yöntemde hasta spontan solur. [[K7 s. 613]] Burun deliği ve farenkse topikal anestezi uygulandıktan sonra tüp nazofarenksten geçirilir ve soluk sesleri izlenerek glottise yönlendirilir. [[K7 s. 613]] Sesin en güçlü duyulduğu yerde tüp inspirasyon sırasında trakeaya ilerletilmeye çalışılır. [[K7 s. 613]]</li></ul><aside class="card"><h3>Grafi olgusu · Kafa tabanı kırığı</h3><p>K7’deki grafide 7,0 mm’lik endotrakeal tüp, kafa tabanı kırığı olan bir hastada kribriform plağı geçerek kraniyuma uzanır. [[K7 s. 613]] Bu örnekte yol seçimini değiştiren bulgu yüz veya kafatası yaralanmasıdır, fiberoptik entübasyon planlanıyorsa oral yol seçilir. [[K7 s. 613–614]]</p></aside></section>

<section class="wrap blk ders-sec" id="kl02c-secim"><h2>Fiberoptik entübasyon için hasta ve yol seçimi</h2>
<p class="intro">Fleksibl fiberoptik entübasyon güç hava yolunda uyanık veya sedasyon altındaki hastada uygulanabilir, seçilmiş durumlarda genel anestezi altında da yapılabilir. [[K7 s. 613–614]]</p>
<table class="tbl"><thead><tr><th>Durum</th><th>Fiberoptik yaklaşım</th></tr></thead><tbody>
<tr><td>Maskeyle ventilasyon güçlüğü öngörülüyor, üst hava yolu tıkalı</td><td>Uyanık [[K7 s. 614]]</td></tr>
<tr><td>Başarısız entübasyon veya güç entübasyon beklenirken maske ventilasyonu kolay</td><td>Anestezi altında [[K7 s. 614]]</td></tr>
<tr><td>Boyun hareketini en aza indirme (travma, romatoid artrit)</td><td>Fiberoptik yöntem uygun; uyanık işlemi reddeden hastada anestezi altında [[K7 s. 614]]</td></tr>
<tr><td>Yüz deformitesi veya yüz travması</td><td>Fiberoptik yöntem uygun [[K7 s. 614]]</td></tr>
<tr><td>Yüz veya kafatası yaralanması</td><td>Oral yol [[K7 s. 614]]</td></tr>
<tr><td>Kısıtlı ağız açıklığı</td><td>Nazal yol [[K7 s. 614]]</td></tr></tbody></table>
${kl02cSekil('secim','Klinik durumu seçerek yaklaşımı belirleyin','Hava yolu lümenleri yandan: burun ve ağız yolu farenkste birleşir, arkada servikal omurlar. [[K7 s. 614]]')}
<p>Anjiyoödem veya tümör kitlesine bağlı üst hava yolu obstrüksiyonu bu yöntemin özellikle uygun olduğu örneklerdendir. [[K7 s. 614]] Uyanık entübasyona neden ihtiyaç duyulduğunu aydınlatılmış onam görüşmesinde hastaya açıklayın. [[K7 s. 614]] Hazırlığı önceden planlamak, ameliyat öncesi anestezi süresinin gereksiz yere uzamasını önler. [[K7 s. 614]]</p>
<p>Hava yolunu lokal anestezik spreyle uyuşturun ve hastanın tolere ettiği ölçüde sedasyon uygulayın. [[K7 s. 614]] Deksmedetomidinin avantajı sedasyon sağlarken solunumu korumasıdır. [[K7 s. 614]]</p></section>

<section class="wrap blk ders-sec" id="kl02c-fob"><h2>Bronkoskopun ve tüpün ilerletilmesi</h2>
<p class="intro">Fleksibl fiberoptik bronkoskopla (FOB) önce trakea içinde olduğunuzu görün, ardından üzerinden ilerlettiğiniz tüpün karina ile ilişkisini kontrol edin. [[K7 s. 615–616]]</p>
${kl02cSekil('fob','Optik uçtan tüp ucuna doğrulama sırası','Sol: önden trakea, bronkoskop ve üzerindeki ETT, sağ: bronkoskop kesiti ve görüntüsü. [[K7 s. 598, 615–616]]')}
<div class="cols"><div class="card"><h3>Nazal girişte oksijen</h3><p>Her iki burun deliğini vazokonstriktör spreyle hazırlayın ve hastanın daha kolay soluduğu tarafı belirleyin. [[K7 s. 614]] Bronkoskop kanalından oksijene alternatif olarak diğer burun deliğine geniş bir nazofarengeal hava yolu aracı, örneğin 36 Fr, yerleştirilebilir. [[K7 s. 614]]</p>
<p>Solunum devresi bu araca doğrudan bağlanarak laringoskopi sırasında %100 oksijen verilebilir. [[K7 s. 614]] Bilinci kapalı ve spontan solumayan hastada ağız kapatılarak tek nazal araçtan ventilasyon denenebilir. [[K7 s. 614]] Ventilasyonun ve oksijenasyonun yeterliliği kapnografi ve nabız oksimetresiyle doğrulanmalıdır. [[K7 s. 615]]</p></div>
<div class="card"><h3>Görüntü kapanırsa</h3><p>Yardımcının çeneyi öne itmesi veya krikoid bası uygulaması güç olgularda görüntüyü iyileştirebilir. [[K7 s. 616]] Dilin gazlı bezle kavranıp öne çekilmesi de görüşü açmaya yardımcıdır. [[K7 s. 616]] Oral fiberoptik girişim benzer sırayı izler, oral hava yolu araçları bronkoskopu glottise yönlendirir ve dilin görüşü kapatmasını azaltır. [[K7 s. 616]]</p></div></div></section>

<section class="wrap blk ders-sec" id="kl02c-p1"><h2>Part I · Çoklu doğru–yanlış</h2><p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl02c-1"></div></div><div class="viz"><div data-viz="mtf" data-q="kl02c-2"></div></div><div class="viz"><div data-viz="mtf" data-q="kl02c-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl02c-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Üst hava yolunda tümör kitlesi bulunan bir hastada maske ventilasyonunun güç olacağını öngörüyorsunuz. [[K7 s. 614]] Entübasyonu nasıl planlar, görüşü nasıl korur ve tüpün son konumunu nasıl doğrularsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet"><li>Üst hava yolu obstrüksiyonu ve beklenen ventilasyon güçlüğü nedeniyle uyanık fiberoptik seçimi gerekçelendirin, onam görüşmesini açıklayın. [[K7 s. 614]]</li>
<li>Giriş yolunu ağız açıklığı ve yüz veya kafatası yaralanmasını dikkate alarak seçin. [[K7 s. 614]]</li>
<li>Topikal anesteziyi, tolere edilen sedasyonu ve solunumu korumanın önemini anlatın. [[K7 s. 614]]</li>
<li>Oksijenin bronkoskop kanalından nasıl verilebileceğini, nazal girişte karşı tarafın alternatif kullanımını ve izlemi tarif edin. [[K7 s. 614–615]]</li>
<li>Bronkoskop gövdesini nispeten düz tutup kordlardan geçin, trakea halkalarını ve karinayı bulun. [[K7 s. 615–616]]</li>
<li>Tüpü bronkoskop üzerinden ilerlettikten sonra erişkinde ucun karinanın 3 cm üzerinde olduğunu görüp bronkoskopu çekin. [[K7 s. 616]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Bronkoskop ve tüp uçlarını ayrı ayrı işaretleyin, karinanın hangi iki aşamada referans alındığını anlatın. [[K7 s. 616]]</div>
<div class="note plain"><b>Ek sorular.</b> Görüşü dil kapatıyorsa yardımcınızdan ne istersiniz? [[K7 s. 616]] Tüp aritenoide takılırsa spiralli tüpün hangi özelliği yardımcı olur? [[K7 s. 616]] Sürekli kapnogram varken tüpün derinliğini neden ayrıca kontrol edersiniz? [[K7 s. 603]]</div></section>
<section class="wrap blk ders-sec" id="kl02c-ozet"><h2>Özet</h2><ul class="ozet">
<li>Entübasyon kararı aspirasyon riskini, cerrahinin yerini ve işlem sırasında hava yoluna erişimi birlikte gözetir. [[K7 s. 599]]</li>
<li>Koklama pozisyonu baş desteğiyle alt boyun fleksiyonunu, üstte atlantooksipital ekstansiyonla birleştirir. [[K7 s. 600]]</li>
<li>Sürekli kapnogram trakeal yerleşimi desteklerken bronşa ilerlemiş tüpte de görülebilir. [[K7 s. 603]]</li>
<li>Başarısız girişimden sonra ventilasyon ve oksijenasyon, hangi alternatif için zaman olduğunu belirler. [[K7 s. 606–611]]</li>
<li>Nazal tüpün güzergâhı alt konkanın altında, burun tabanı boyuncadır. [[K7 s. 612]]</li>
<li>Fiberoptik yöntemde karina önce bronkoskopun yerini, sonra ETT ucunun derinliğini doğrulamak için kullanılır. [[K7 s. 616]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="02c"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/02b">← Supraglottik hava yolu araçları, laringoskoplar ve video laringoskopi</a><a href="#/dersler/klinik/02d">Sonraki: Cerrahi hava yolu, ekstübasyon, komplikasyonlar ve zor hava yolu yönetimi →</a></nav></section>`
};
