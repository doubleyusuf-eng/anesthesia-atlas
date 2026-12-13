VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl37e_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (basliklar, satirlar) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${basliklar.map((b) => `<th>${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map((s) => s.length === 1
      ? `<tr><th colspan="${basliklar.length}">${s[0]}</th></tr>`
      : `<tr>${s.map((h, i) => (i ? `<td>${h}</td>` : `<th scope="row">${h}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['pda', 'PDA ligasyonu'],
    ['koark', 'Aort koarktasyonu'],
    ['sant', 'Blalock–Taussig şantı'],
    ['bant', 'Pulmoner bant'],
    ['lab', 'Kateter laboratuvarı'],
    ['asd', 'ASD’yi kapatmak'],
    ['vsd', 'VSD’yi kapatmak'],
    ['dal', 'Pulmoner dal darlığı'],
    ['kapak', 'Balon ve kapak protezi'],
    ['acil', 'Koil ve acil septostomi'],
    ['destek', 'Biyopsi, ECMO, hibrit'],
    ['ekkh', 'Erişkin KKH'],
    ['lezyon', 'TOF, Fontan, BAT'],
    ['ep', 'Elektrofizyoloji'],
    ['cihaz', 'Pil, AICD, CRT'],
    ['ie', 'Endokardit profilaksisi'],
    ['mrg', 'MRG ve ameliyathane dışı'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/37e'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 37 · Ders 37e · Miller ek',
    baslik: 'Kapalı kalp ameliyatları (PDA, koarktasyon, BT şant), kateterizasyon, erişkin KKH (ACHD), pediatrik EP ve MRG',
    lede: `Kapalı kalp ameliyatları kardiyopulmoner baypas (KPB) olmadan yapılır. ${K8(939)} Klemp ya da kateter hangi akımı azaltabilir? ${K8('939–941')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl37e-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl37e-pda">
  <h2>Kapalı ameliyatlar ve PDA ligasyonu</h2>
  <p class="intro">Patent duktus arteriyozus (PDA) ligasyonu ve koarktasyon onarımı düzeltici; pulmoner bant ve Blalock–Taussig (BT) şantı düzeltici olmayan kapalı ameliyatlardır. ${K8(939)} Bebeklikte erken onarım yaygınlaştıkça palyatif işlemler azaldı. ${K8(939)}</p>
  ${sekil('pda', 'Duktus diyastolde aortadan çalar', `Şematik; basınç ve akım göreli. SaA, SoA, SaV, SoV: sağ/sol atriyum ve ventrikül. ${K8(939)}`)}
  <p>Baypas güvencesi olmadığından venöz erişim ve intraarteriyel izlem önemlidir. ${K8(939)} Puls oksimetre ile serebral ve somatik yakın kızılötesi spektroskopi (NIRS) çok değerlidir. ${K8(939)}</p>
  <p>Büyük PDA ve düşük pulmoner vasküler direnç (PVR) pulmoner kan akımını (PKA) genellikle aşırı artırır ve konjestif kalp yetmezliğine (KKY) yol açabilir. ${K8(939)} Yenidoğan ve prematürede pulmoner artere diyastolik kaçış koroner perfüzyonu da bozabilir. ${K8(939)}</p>
  <div class="cols">
    <div class="card"><h3>Asemptomatik küçük çocuk</h3><p>Ameliyathanede ekstübasyonla biten çok çeşitli teknikler uygundur. ${K8(939)}</p></div>
    <div class="card"><h3>İnotropik destek alan, ventilatöre bağımlı prematüre</h3><p>Anestezi ve sıvı dikkatle kontrol edilir. ${K8(939)} Önce genellikle indometazin ve sıvı kısıtlaması denenir. ${K8(939)}</p></div>
  </div>
  <p><b>Bebeği mi, ekibi mi taşımalı?</b> Nakil sırasında kazara ekstübasyon, hipotermi ve venöz yolun kaybı tehlikelidir; birçok merkez ligasyonu yenidoğan yoğun bakımda yapar. ${K8(939)} Kalp cerrahisi ekibi olmayan hastanede ya bebek merkeze gider ya da ekip bebeğe gelir. ${K8(939)}</p>
  <p>Gould’un serisinde çocuk kalp anestezisti, anestezi hemşiresi, kalp cerrahı, yardımcısı ve ameliyathane hemşiresi yenidoğan yoğun bakımına gitti. ${K8(939)} Bu seride her iki merkezde de anesteziye bağlı komplikasyon görülmedi, perioperatif komplikasyon sıklığı benzerdi. ${K8(939)} Bakımı bebeği tanıyan ekip sürdürür, aile daha az rahatsız olur. ${K8(939)}</p>
  ${sekil('pdayer', 'Sol torakotomiden duktus: klips nereye yanlış konabilir?', `Cerrahi ilişkiler ve komplikasyonlar. ${K8(939)}`)}
  <p>Standart yol sol torakotomidir. ${K8(939)} Torakoskopik teknik giderek yaygınlaşır: kesi küçük, ağrı azdır ve aynı gün taburculuk mümkündür. ${K8(939)}</p>
  <ul>
    <li><b>Komplikasyonlar:</b> sol pulmoner arterin ya da inen aortun yanlışlıkla bağlanması, rekürren laringeal sinir hasarı, duktus yaralanmasıyla aşırı kanama. ${K8(939)}</li>
    <li><b>Basit güvenlik önlemi:</b> alt ekstremitedeki oksimetre, aort yanlışlıkla bağlanırsa uyarabilir. ${K8(939)}</li>
    <li><b>Prematürede ligasyon sonrası:</b> pulmoner kompliyans kötüleşip ventilasyon gereksinimi artabilir. ${K8(939)} Özellikle önceden sol ventrikül disfonksiyonu varsa akut artyük artışının belirtileri çıkabilir. ${K8(939)}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> Kitap prematürede ilaç tedavisinden sonra cerrahi ligasyonu anlatır ${K8(939)}. Bugün uygun prematürelerde duktus, küçük bebekler için geliştirilmiş cihazlarla transkateter yoldan da kapatılmaktadır.</div>
</section>

<section class="wrap blk ders-sec" id="kl37e-koark">
  <h2>Aort koarktasyonu: klemp süresince iki farklı basınç</h2>
  <p class="intro">Koarktasyon inen aortun duktus yakınında daralmasıdır. ${K8(939)} Tablo, distal perfüzyonu bozan ağır darlıktan yalnız hafif üst ekstremite hipertansiyonuna kadar değişir; mitral ve aort kapak anomalileri eşlik edebilir. ${K8(939)}</p>
  ${sekil('koark', 'Klempten rebound hipertansiyona', `Eğriler şematiktir; %20–25 bandı ve 10–20 mL/kg kaynaktandır. ${K8(939)}`)}
  <p><b>Ağır koarktasyonlu yenidoğan.</b> Sistemik perfüzyon duktustan sağdan sola akıma bağlıdır. Sol ventrikül disfonksiyonu çok yaygındır ve prostaglandin E<sub>1</sub> gerekir. ${K8(939)} Duktusa bağımlılık: <a href="#/dersler/klinik/37a">37a</a>.</p>
  <p><b>Cerrahi.</b> Sol torakotomide aort klemplenir; darlık uç uca anastomoz, yama aortoplasti ya da subklavyen yamayla giderilir. ${K8(939)}</p>
  <p><b>İzlem.</b> Arter kateteri ve periferik venöz yol için <b>sağ üst ekstremite</b> önerilir. ${K8(939)} Sol ventrikül disfonksiyonunda basınç izlemi ve inotrop için santral venöz kateter istenebilir. ${K8(939)}</p>
  ${sekil('onarim', 'Üç onarım tekniği', `Sol torakotomi ve aort kros klempiyle yapılır. ${K8(939)}`)}
  <ol>
    <li><b>Klemp varken:</b> proksimal basıncın başlangıca göre %20–25 yükselmesine genellikle izin verilir. ${K8(939)} Vazodilatör distal perfüzyonu bozup omurilik iskemisini artırabilir. ${K8(939)}</li>
    <li><b>Klemp kalkmadan hemen önce:</b> 10–20 mL/kg kristaloid verilir. ${K8(939)}</li>
    <li><b>Klemp kalkınca:</b> anestezik azaltılır, basınç yükselene kadar ek hacim verilir. ${K8(939)}</li>
    <li><b>Onarımdan sonra:</b> baroreseptör etkinliği artar; rebound hipertansiyon sıktır ve genellikle ilaç ister. ${K8(939)}</li>
  </ol>
  ${tablo(['İlaç', 'Yeri ve dozu'], [
    ['Esmolol (β) ya da labetalol (α/β)', `Aort duvar gerilimini en etkili azaltan seçenek ${K8(939)}`],
    ['Miller’da esmolol, &lt; 6 yaş', `250–500 µg/kg başlangıç, ardından kan basıncına göre 250–750 µg/kg/dk ${K8(939)}`],
    ['Sodyum nitroprussit ya da nikardipin', `Esmolole rağmen hastaların %25–50’si hedefin üstünde kalır; genellikle seçilen ikinci ilaçlar ${K8(939)}`],
    ['Propranolol', `Daha büyük hastada yararlı; bebek ve küçük çocukta ciddi bradikardi yapabilir ${K8(939)}`],
    ['Kaptopril ya da başka bir antihipertansif', `İyileşme döneminde hipertansiyon sürerse ${K8(940)}`]
  ])}
  <p>β-blokaj olmadan verilen nitroprussit ventrikül basıncının yükselme hızını (dP/dt) ve hesaplanan duvar gerilimini artırır. Yine de dirençli hipertansiyonda tedaviye eklenmesi gerekebilir. ${K8('939–940')}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-sant">
  <h2>Blalock–Taussig şantı: önce az, sonra fazla akım</h2>
  <p class="intro">Ameliyatın iki tehlikesi ters yöndedir. ${K8(940)} Klemp sırasında pulmoner akım azalır; büyük şant açılınca akciğer aşırı kanlanabilir. ${K8(940)}</p>
  ${sekil('bt', 'Klemp, açık şant ve bükülen şant', `Şematik. Pletismogram ve satürasyon ayrı gösterilmiştir. Akımlar ve satürasyon göreli. SaA, SoA, SaV, SoV: sağ/sol atriyum ve ventrikül. ${K8(940)}`)}
  <p>Santral şantlar genellikle medyan sternotomiyle, BT şantı torakotomi ya da sternotomiyle yapılır. ${K8(940)} Pulmoner–sistemik denge PaCO<sub>2</sub>, PaO<sub>2</sub> ve ventilasyonla ayarlanır. ${K8(940)}</p>
  <ul>
    <li><b>Distal anastomoz.</b> PKA zaten kritik düzeyde düşükse pulmoner artere kısmi klemp konması akımı ve satürasyonu daha da düşürür. ${K8(940)} Oksimetre titizlikle izlenir, klempin arteri bozmaması PKA’yı korur. ${K8(940)}</li>
    <li><b>Klempte ağır desatürasyon ve bradikardi:</b> işlem baypasla yapılır. ${K8(940)}</li>
    <li><b>Göğüs kapanırken ağır desatürasyon:</b> genellikle pulmoner arter distorsiyonu ya da şantın bükülmesi. ${K8(940)} Kanama öteki intraoperatif komplikasyondur. ${K8(940)}</li>
    <li><b>Erken postoperatif pulmoner ödem:</b> büyük şantın akut hacim yükü. ${K8(940)}</li>
  </ul>
  <p><b>Aşırı pulmoner akıma bağlı ödemde PVR’yi geçici olarak artırmak yararlı olabilir.</b> ${K8(940)} Yazarlar oksijeni oda havası düzeyine indirmeyi, PaCO<sub>2</sub> artışına izin vermeyi ve PEEP eklemeyi tarif eder. ${K8(940)} Diüretik ve digoksin KKY belirtilerini hafifletebilir. ${K8(940)} Bu koşullarda erken ekstübasyon önerilmez. ${K8(940)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-bant">
  <h2>Pulmoner bant: cerrah sıkar, anestezist ölçer</h2>
  <p class="intro">Defekti tam düzeltilemeyen bebekte ana pulmoner artere kısıtlayıcı bant konur. ${K8(940)} Bu bebeklerde aşırı PKA ve düşük sistemik perfüzyon genellikle KKY’ye yol açmıştır. ${K8(940)}</p>
  ${sekil('bant', 'Bandı sıkın: hedefe ne zaman ulaşılır?', `Şematik model; yalnız %25–50, Qp/Qs ≈ 1, %21 O₂ ve 40 mm Hg kaynaktandır. PA: pulmoner arter. SaA, SoA, SaV, SoV: sağ/sol atriyum ve ventrikül. ${K8(940)}`)}
  <p>Bandın sıkılığı için kesin yöntem yoktur; ekipler birlikte karar verir. ${K8(940)} Yazarlar postoperatif durumu taklit etmek için hastayı <b>%21 O<sub>2</sub></b> ile solutur ve <b>PCO<sub>2</sub>’yi 40 mm Hg</b>’de tutar. ${K8(940)}</p>
  <p>Hedef malformasyona göre hemodinamik (distal pulmoner basınç sistemik basıncın %25–50’si) ya da fizyolojik (Qp/Qs ≈ 1) seçilir. ${K8(940)} Kabul edilemez hipoksemide bant gevşetilir. ${K8(940)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-lab">
  <h2>Kateter laboratuvarı: veri, girişim, değerlendirme</h2>
  <p class="intro">Kateterle tedavi bazı ameliyatların yerini alır, bazılarının riskini düşürür, hastanede kalışı kısaltır. ${K8('940–941')} Hazırlık ameliyathanedekiyle aynıdır; kardiyovasküler rezerv bazen daha da sınırlıdır. ${K8(941)}</p>
  ${sekil('hava', 'Spontan solukta kılıftan hava nasıl girebilir?', `Şematik; basınçlar göreli. ${K8(941)}`)}
  <ol>
    <li><b>Veri toplama.</b> Girişimin gereği ve kapsamı hemodinamik ölçümlerle belirlenir. ${K8(941)} Mümkünse ölçümler oda havasında ve fizyolojik PaCO<sub>2</sub>’de yapılır; yüksek F<sub>i</sub>O<sub>2</sub> ya da değişen PaCO<sub>2</sub> verileri maskeleyebilir. ${K8(941)} Oda havasında yaşamı tehdit eden hipoksi gelişebileceğinden oksijen planı girişimsel kardiyologla önceden görüşülür. ${K8(941)}</li>
    <li><b>Girişim.</b> Balon şişerken kalbe akut basınç yükü binebilir. ${K8(941)} Mitral ya da triküspit kapaktan geçen büyük kateter akut yetersizlik, kapak küçükse geçici darlık yapabilir. ${K8(941)} Şanta giren kateter PKA’yı ciddi ölçüde azaltıp belirgin hipoksemiye yol açabilir. ${K8(941)} Ciddi kan kaybı ve ventrikül işlevinde değişiklik sıktır. ${K8(941)}</li>
    <li><b>Değerlendirme.</b> Kan basıncı, miks venöz satürasyon, ventrikül diyastol sonu basıncı ve varsa kalp debisine bakılır. ${K8(941)} Kalıcı ağır bozukluk yoğun bakım ve solunum veya dolaşım desteği gerektirebilir. ${K8(941)}</li>
  </ol>
  <p>Veri için ideal olan spontan solunumdur, ama her zaman mümkün olmaz. ${K8(941)} Güvenli hava yolu ve pozitif basınçlı ventilasyon anestezisti hemodinamiye odaklar, hava embolisi riskini azaltır; kardiyolog basıncı ekspiryumda ölçebilir. ${K8(941)} Kas gevşetici hareketi azaltıp cihazın yerleşmesini kolaylaştırır. ${K8(941)}</p>
  <p>Supra-sistemik sağ ventrikül basıncı olan yüksek riskli hasta genel anestezi ve kontrollü ventilasyonla izlenir. ${K8(941)} Örnek, kalp–akciğer nakli öncesi pulmoner hipertansiyon değerlendirmesidir. ${K8(941)}</p>
  ${tablo(['Girişim', 'Nerede kullanılır?'], [
    ['Cihazla kapatma', `Atriyal septal defekt (ASD), ventriküler septal defekt (VSD), PDA, patent foramen ovale ${K8(940)}`],
    ['Koil embolizasyonu', `Dekomprese venler, aortopulmoner kollateraller ve cerrahi şantlar ${K8(940)}. Koroner fistüller ve bazı arteriyovenöz malformasyonlar ${K8(943)}`],
    ['Balon valvüloplasti', `Aort darlığı, pulmoner stenoz ${K8(940)}`],
    ['Balon anjiyoplasti', `Pulmoner arter dal darlığı, aort koarktasyonu ${K8(940)}`],
    ['Hipoplastik sol kalp sendromu (HLHS), Norwood sonrası', `Pulmoner arter darlığı ve ark obstrüksiyonu: anjiyoplasti. ${K8(940)} Şant trombozu: dilatasyon/trombektomi. ${K8(940)} Restriktif ASD: balon septostomi. ${K8(940)} Kollateral: koil ${K8(940)}`],
    ['Glenn/Fontan sonrası', `Dekomprese ven ve kollateral: koil. ${K8(940)} Tünel (baffle) kaçağı: cihaz/koil. ${K8(940)} Sistemik ven stenozu/trombozu: anjiyoplasti/trombektomi. ${K8(940)} Sağ ventrikül yetmezliği: fenestrasyon açma. ${K8(940)} Egzersiz intoleransı: fenestrasyon kapatma. ${K8(940)} Obstrüktif Fontan şantı: pulmoner arter anjiyoplastisi, balon septostomi ${K8(940)}`],
    ['Büyük arterlerin transpozisyonu (BAT)', `Balon atriyal septostomi ${K8(940)}`],
    ['Fallot tetralojisi (TOF)', `Şant trombozu: trombektomi. ${K8(940)} Pulmoner arter darlığı: anjiyoplasti. ${K8(940)} Kollateral: koil ${K8(940)}`],
    ['Çeşitli', `Ağır pulmoner hipertansiyon ve ECMO’da sol kalp dekompresyonu: atriyal septostomi. ${K8(940)} Pulmoner damar stenozu: balon/stent. ${K8(940)} Sistemik ven stenozu/trombozu: anjiyoplasti/trombektomi ${K8(940)}`]
  ])}
  <p>Özellikle yarar görenler yineleyen koarktasyonlu ve cerrahi riski yüksek musküler/apikal VSD’li hastalardır. ${K8('940–941')} Pulmoner arteri hipoplastik TOF’ta balon ve stent anatomiyi ameliyata hazırlar, pulmoner arter basıncını ve sağ ventrikül diyastol sonu basıncını düşürür. ${K8(941)}</p>
  <p><b>Komplikasyonlar</b> özellikle 6 aydan küçükte sıktır: arteriyel tromboz, aritmi (özellikle kalp bloğu), hemodinamik instabilite, cihaz ya da koil embolisi, kanama, damar veya kalp perforasyonu, akciğer reperfüzyon hasarı. ${K8(941)} Elektrolit ve asit–baz düzeltmesi ile uygun heparinizasyon morbiditeyi azaltır. ${K8(941)} Arrest olan bebekte erken ECMO ve erken, uygun miktarda transfüzyon sonucu iyileştirir. ${K8(941)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-asd">
  <h2>ASD’yi cihazla kapatmak</h2>
  <p class="intro">Sekundum ASD’de tercih edilen yaklaşım cihazla kapatmadır. ${K8(941)} Hasta boyutu, septum uzunluğu ve cihaz çapı uygunsa küçük ve orta defektler kapatılabilir. ${K8(941)} Kitaptaki “&lt;8–20 mm” ifadesi net bir çap sınırı tanımlamaz. ${K8(941)}</p>
  ${sekil('asd', 'Çift şemsiyeyi adım adım açın', `Her yüz Dacron kaplı ve altı yaylı kolludur. ${K8(941)}`)}
  <p>Cihaz femoral venden, kılıf içinde kapalı gelir. ${K8(941)} Yerleşim çift düzlemli floroskopiyle ve transözofageal ekokardiyografi (TÖE) veya intrakardiyak ekoyla izlenir. ${K8(941)} Bırakmadan önce iki soru yanıtlanır: sol kollar gerçekten sol atriyumda mı, mitral kapak serbest mi? ${K8(941)}</p>
  ${tablo(['2012 derlemesi', 'Oran', 'İçerik'], [
    ['Majör komplikasyon', '%1–2,5', `Cihaz embolizasyonu ya da erozyonu, inme, endokardit, tamponad, cihaz trombüsü ${K8(941)}`],
    ['Minör komplikasyon', '%3,5–6', `Nikel alerjisine bağlı enflamatuar yanıt, aritmi, giriş yeri sorunları ${K8(941)}`]
  ])}
  <p>Bedene göre büyük cihaz, özellikle anterosuperior kenar yetersizse, erozyon ve kalp bloğu yapabilir. ${K8(941)} Cihaz trombüsü nadirdir ve ilaçla tedavi edilebilir. ${K8(941)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-vsd">
  <h2>VSD’yi kateterle kapatmak: kılıf mitral kapağı nasıl etkiler?</h2>
  <p class="intro">VSD’de tercih edilen tedavi cerrahidir. ${K8(942)} Kitapta anlatılan kateter tekniği genellikle cerrahi erişimi zor ya da sol ventrikülotomi gerektiren midmusküler ve apikal defektler içindir. ${K8(942)} Sol ventrikülotomi sık ventrikül disfonksiyonu yaptığı için en az istenen seçenektir. ${K8(942)}</p>
  ${sekil('vsd', 'Kateterin yolu ve mitral kapak', `Şematik. SaA, SoA, SaV, SoV: sağ/sol atriyum ve ventrikül. ${K8(942)}`)}
  <ol>
    <li>Bıçaklı atriyal septostomi yapılır; femoral arterden retrograd kateter sol atriyuma ilerletilir. ${K8(942)}</li>
    <li>Bu kateter septumdan sağ atriyuma çekilir ve internal juguler yoldan gelen kateteri ASD’den sol atriyuma, mitral kapaktan sol ventriküle yönlendirir. ${K8(942)}</li>
    <li>Çift şemsiyeli cihazı taşıyan büyük kılıf VSD’ye sol ventrikül yönünden yaklaşır. ${K8(942)}</li>
  </ol>
  <p>Kılıf mitral kapağı açık tutarsa <b>akut yetersizlik</b>; VSD büyük ya da anulus küçükse <b>akut ağır darlık</b> olur. ${K8(942)} Darlıkta sistemik debi düşer ve ciddi hipotansiyon kaçınılmazdır. ${K8(942)} Koroner perfüzyon için dikkatli vazokonstriktör; cihazdan sonra hacim ve inotrop gerekebilir. ${K8(942)} Hemodinamik instabilite, kalp bloğu ve kan kaybı diğer önemli komplikasyonlardır. ${K8(942)}</p>
  <p><b>Perimembranöz VSD.</b> Kitap membranöz defektte cihazı araştırma aşamasında sayar. ${K8(942)} Yukarıdaki özel çift şemsiye tekniğini ABD’de birkaç pediatri merkeziyle sınırlı gösterir. ${K8(942)} 2015 meta-analizinde kapanma başarısı ve majör komplikasyonlar (ölüm, reoperasyon, kalıcı pil) cerrahiyle benzerdi. ${K8(942)} Perkütan grupta hastalar daha ileri yaştaydı (medyan 12’ye karşı 5 yıl); transfüzyon ve yatış daha azdı. ${K8(942)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-dal">
  <h2>Pulmoner dal darlığında balon anjiyoplasti</h2>
  <p class="intro">Periferik pulmoner darlık cerrahiye uygun değildir; balon ve stentle açılır. ${K8(942)} TOF, pulmoner atrezi, tek ventrikül ve cerrahi sonrası darlıkta kabul edilebilir bir pulmoner arter anatomisi kazandırıp cerrahi gereksinimini azaltabilir. ${K8(942)} Kitaptaki pulmoner atrezi ve VSD örneğinde, kondüit sonundaki iki taraflı dal darlığı stent sonrası gerilemiştir. ${K8(942)}</p>
  ${sekil('balon', 'Balon şişerken sağ kalp neyle karşılaşır?', `Şematik; akım ve basınç göreli. SaA, SoA, SaV, SoV: sağ/sol atriyum ve ventrikül. ${K8(942)}`)}
  <p>Balonun ortası darlığa oturtulur ve “bel” kaybolana kadar şişirilir. ${K8(942)} Şişirme PKA’yı ve kalp debisini düşürür, sağ ventrikül artyükünü artırır. ${K8(942)} İntima ve media yırtılır, damar daha geniş çapla iyileşir. ${K8(942)} Akıma ve debiye etkiyi azaltmak için ideal olarak en dar lezyon önce açılır. ${K8(942)}</p>
  <div class="cols">
    <div class="card"><h3>ASD ya da VSD varsa</h3><p>Şişirme sırasında sağdan sola şant ve desatürasyon olur. ${K8(942)}</p></div>
    <div class="card"><h3>Şant yoksa</h3><p>Sağ ventrikül artyükü birden artar; sistemik hipotansiyon ve sağ ventrikül yetmezliği gelişebilir. ${K8(942)}</p></div>
  </div>
  <p>Büyük kılıf triküspit yetersizliği yapabilir; ağır sağ ventrikül hipertansiyonu bunu kötü tolere eder. ${K8(942)} Aortopulmoner şanttan geçen balon da PKA’yı belirgin azaltır. ${K8(942)}</p>
  <p><b>Sonuç.</b> Başarı yaklaşık %60’tır. ${K8(942)} Erken yayınlarda hipotansiyon %40, anevrizmal genişleme %8, tek taraflı reperfüzyon ödemi %4, pulmoner arter rüptürü %3 ve ölüm %1,5 bildirildi; geçici sağ ventrikül disfonksiyonu da görüldü. ${K8(942)} Teknik ve hasta seçimi geliştikçe ciddi komplikasyonlar belirgin azaldı. ${K8(942)}</p>
  <p><b>Anestezist</b> akım değişimini öngörür, geçici hipotansiyonu ve hava yolunu yönetir; PKA bozulmasıyla tek taraflı ödemin riskini en aza indirir. ${K8(943)}</p>
  <div class="note"><b>Williams sendromu.</b> Supravalvüler aort ve pulmoner stenoza çok sayıda ağır dal darlığı, koroner darlık ve biventriküler hipertrofi eklenebilir; sağ ventrikül basıncı sistemik düzeye ulaşabilir veya bunu aşabilir, sağ ventrikül işlevi bozulabilir. ${K8(943)} Supravalvüler aort darlığı, biventriküler çıkış darlığı ve koroner darlık perioperatif riski artırır. ${K8(943)} Tipik plan genel anestezi, pozitif basınçlı ventilasyon ve kardiyak yoğun bakımdır. ${K8(943)} Sistemik vasküler direnç, miyokard oksijenlenmesi ve kontraktilite korunur; taşikardi ve subendokardiyal iskemiden kaçınılır. ${K8(943)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37e-kapak">
  <h2>Balon valvülotomi ve transkateter kapaklar</h2>
  <p class="intro">Miller’a göre balon valvüloplasti, gradiyenti <b>50 mm Hg’nin üstünde</b> olan pulmoner ya da aort darlığında endikedir. ${K8(943)} Kitap, iyi kompanse bebek ve çocuklarda işlemin çoğu kez anestezi desteği olmadan yapılabildiğini bildirir. ${K8(943)}</p>
  ${sekil('kapak', 'Gradiyent ve balonun bedeli', `Basınç eğrileri şematiktir; 50 mm Hg eşiği kaynaktandır. ${K8(943)}`)}
  <p><b>Anestezi gerekenler:</b> kritik aort ya da pulmoner stenozlu yenidoğan ve ventrikül disfonksiyonlu, stabil olmayan hasta. ${K8(943)}</p>
  ${tablo(['', 'Genel seyir ve pulmoner kapak', 'Yenidoğanda aort kapağı'], [
    ['Etki', `Displastik kapak (ör. Noonan) dışında çoğu hastada etkili; kitap yeniden girişim oranını kapak belirtmeden %8 verir ${K8(943)}`, `Cerrahi sonuç kötü olduğundan ilk tedavi genellikle balondur; bütün tedaviler palyatiftir, yineleme sıktır ${K8(943)}`],
    ['Kalıntı', `Pulmoner kapak yetersizliği beklenir, kitap orta vadede sorun bildirmez ${K8(943)}`, `Rezidüel darlık ya da yetersizlik sıktır ${K8(943)}`],
    ['Tehlike', `Yoğun bakımda izlenir; instabilitede transfüzyon gerekebilir ${K8(943)}`, `Kapak veya subaortik septum hasarıyla akut aort yetersizliği ve koroner iskemi; hipotansiyon ve bradikardi ${K8(943)}`],
    ['Hazırlık', '—', `Önce inotrop ve prostaglandinle stabilizasyon; cerrahi, perfüzyon ekibi ve ECMO hazır ${K8(943)}`]
  ])}
  <p>Balon valvüloplastiden sonra profilaksi için aşağıdaki endokardit bölümüne bakın. ${K8(943)}</p>
  <p><b>Yineleyen koarktasyon.</b> Ameliyat sonrası darlıkta ve büyük çocuklarda genellikle balon tercih edilir. ${K8(943)} Hasta genellikle hipertansiftir; derin sedasyon ya da genel anestezi seçilir. ${K8(943)} Norwood’dan sonra distal arkus anastomozunda koarktasyon oluşabilir. ${K8(943)} Neoaortaya sağ kalpten antegrad geçen kateter triküspit ve neoaort yetersizliğiyle dolaşımı bozabilir; yakın izlem ve hızlı müdahale gerekir. ${K8(943)}</p>
  <h3>Transkateter kapak replasmanı</h3>
  <ul>
    <li><b>Pulmoner kapak:</b> balonla açılan Cheatham platin stente dikilmiş sığır juguler ven kapağı; en büyük boy 22 mm. ${K8(943)} Kitap anevrizmatik sağ ventrikül çıkış yolunda kullanımı gelecekteki teknik gelişmelere bağlar. ${K8(943)}</li>
    <li><b>Bu kapak için kitapta tanımlanan aday:</b> ≥ 5 yaş, ≥ 30 kg, 16–22 mm çapında uygun yapı. ${K8(943)} Genellikle ortalama sağ ventrikül çıkış yolu gradiyenti &gt; 35 mm Hg ve orta–ağır pulmoner yetersizlik, sıklıkla sağ ventrikül dilatasyonu ya da disfonksiyonu vardır. ${K8(943)}</li>
    <li><b>Sonuç:</b> tek merkezli çalışmada 17 yaş altında cerrahi kapaktan daha iyi işlev gördü. ${K8(943)} Sağ ventrikül çıkış darlığı ve pulmoner kapak yetersizliği birlikteyse ağır triküspit yetersizliğini bile azaltabilir. ${K8(943)} Ayrı bir prospektif çalışmada pulmoner arterler büyüdü. ${K8(943)} Hasta seçimi ve uzun vadeli sonuçlar açısından önemi belirsizdir. ${K8(943)}</li>
    <li><b>Aort kapağı (TAVR):</b> kitapta karmaşık aort darlığı nedeniyle yüksek riskli olup cerrahiye uygun görülmeyen erişkinlerde anlatılır, çocukta kullanımı sınırlıdır. ${K8(943)} Bazı yazarlar transkateter pulmoner kapağı yüksek basınçlı devrede kısa vadede iyi sonuçla kullanmıştır. ${K8('943–944')}</li>
    <li><b>Komplikasyon:</b> telle damar delinmesi, rüptür, koroner arter kompresyonu. ${K8(944)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37e-acil">
  <h2>Koil embolizasyonu ve acil balon septostomi</h2>
  <p class="intro">Koil istenmeyen damar bağlantısını kapatır, septostomi atriyumlar arasında açıklık oluşturur. Septostomi, karışıma bağımlı bebekte ameliyata kadar zaman kazandırır. ${K8('943–944')}</p>
  ${sekil('septostomi', 'Balonu septumdan geri çekin', `Şematik; oranlar göreli. ${K8(944)}`)}
  <p><b>Septostomi</b> transpozisyon fizyolojisinde ve restriktif ASD’li tek ventrikülde yapılır. ${K8(944)} Femoral ya da göbek damarından giren balon foramen ovaleden sol atriyuma geçer, kontrastla şişirilir ve yeterli açıklık oluşana kadar geri çekilir. ${K8(944)} Yatak başında ekoyla ya da laboratuvarda floroskopiyle yapılabilir. ${K8(944)}</p>
  <ul>
    <li><b>Başarı:</b> atriyum basınçları eşit, karışım yeterli; oksijenasyon ve pulmoner venöz drenaj düzelir. ${K8(944)}</li>
    <li><b>Komplikasyon:</b> atriyal perforasyon; mitral, triküspit ya da pulmoner damar yırtığı; düşük debi. ${K8(944)}</li>
    <li><b>ECMO’da:</b> sol kalbi boşaltmak için acilen yapılabilir. ${K8(944)}</li>
  </ul>
  <h3>Koil</h3>
  <p>PDA, aortopulmoner kollateral, cerrahi şant, tek ventrikülün venöz kollateralleri, koroner fistül ve Galen veni malformasyonu gibi bazı arteriyovenöz malformasyonlar kapatılır. ${K8(943)} Koil yerinden ayrılırsa yaşamsal organların perfüzyonunu tehlikeye atabilir; bu yüzden bazen genel anestezi ve derin gevşeme istenir. ${K8(943)} Sonuç anjiyografiyle doğrulanır. ${K8(943)}</p>
  <p>Lezyona göre ağır siyanoz, düşük ya da yüksek debili yetmezlik, koroner iskemi görülebilir. ${K8(943)} Koroner fistülde miyokard O<sub>2</sub> sunumu korunur, gereksinimi azaltılır. ${K8(943)} Jel (Gelfoam), alkol ve koil kullanılır; bazıları kollapsa varan alerji yapabilir. ${K8(943)} Miller bu işlemde bakteriyel endokardite karşı antibiyotik profilaksisi önerir. ${K8(943)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-destek">
  <h2>Biyopsi, ECMO altında kateter ve hibrit yaklaşım</h2>
  <p class="intro">Hibrit yaklaşımda cerrah ve kardiyolog sonraki kateter girişimini kolaylaştıracak ameliyatı birlikte planlar. ${K8(944)} Apikal ya da anterior musküler VSD’de, acil cerrahi kontrendikeyken veya riski çok yüksekken seçilir. ${K8(944)}</p>
  ${sekil('hibrit', 'HLHS’de hibrit evre 1’i kurun', `Şematik; evre 1’in üç öğesi kaynaktandır. SaA, SoA, SaV, SoV: sağ/sol atriyum ve ventrikül. ${K8(944)}`)}
  ${tablo(['Kitaptaki HLHS örneği', 'Hibrit yol'], [
    ['Evre 1', `İki pulmoner artere cerrahi dış bant ya da transkateter iç bant; duktusa stent; atriyal açıklık ${K8(944)}`],
    ['Evre 2', `Baypasla modifiye Norwood ve çift yönlü Glenn ${K8(944)}`],
    ['Evre 3 (Fontan)', `Tamamen transkateter ${K8(944)}`]
  ])}
  <p>Duktal stent çok tercih edilmese de acil cerrahinin kontrendike olduğu hastada köprü olabilir. ${K8(944)} Klasik evreler: <a href="#/dersler/klinik/37a">37a</a>.</p>
  <div class="cols">
    <div class="card"><h3>Endomiyokardiyal biyopsi</h3><p>Nakil sonrası rejeksiyon taraması; miyokardit ya da kardiyomiyopati tanısı için de yapılır. ${K8(944)} Sağ internal juguler venden uzun kılıfla sağ kalbe ilerletilen biyotomla genellikle 5–8 miyokart örneği alınır. ${K8(944)} Küçük çocukta sedasyon ya da genel anestezi gerekir, büyük çocukta yalnız lokal anestezi yeterli olabilir. ${K8(944)}</p><p><b>Akut rejeksiyonda malign aritmi riski yüksektir, resüsitasyon gerekebilir.</b> Ateş, gastrointestinal yakınma ve aritmi uyarıcıdır. ${K8(944)} Komplikasyon: perforasyon, triküspit hasarı, koroner–sağ ventrikül fistülü. ${K8(944)}</p></div>
    <div class="card"><h3>ECMO’daki çocuk</h3><p>Endikasyonlar: cerrahi onarım, sol kalp dekompresyonu, miyokardit/kardiyomiyopati, hemodinamik değerlendirme, kateter girişimi, ablasyon. ${K8(944)} Booth’un serisinde sol atriyal hipertansiyon ve sol kalp dekompresyonu bağlamında pulmoner arter balon anjiyoplastisi ve endomiyokardiyal biyopsi öne çıkar. ${K8(944)}</p><p>Taşıma öncesi lojistik, kan ve cerrahın hazır olduğu doğrulanır, nöromüsküler blok sağlanır. ${K8(944)} Anestezi devreden izofluran ya da sedatifle verilir; istirahat ventilasyonu sürer. ${K8(944)} Anestezist taşımayı perfüzyon ve hemşirelik ekipleriyle koordine eder, mekanik, kardiyorespiratuvar ve hematolojik acilleri yönetir. ${K8(944)}</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl37e-ekkh">
  <h2>Erişkin konjenital kalp hastası: altı soru</h2>
  <p class="intro">Konjenital kalp hastalığı (KKH) sıklığı 1000 canlı doğumda 3–6’dır. ${K8(944)} Bu çocukların yaklaşık %85’inin erişkinliğe ulaşması beklenir. ${K8(944)} Prevalans her iki yaş grubunda da artar ve KKH’li erişkinler (EKKH, ACHD) en büyük grubu oluşturur. ${K8(944)} Acilde karşınıza çıkmaları giderek olasıdır. ${K8(945)}</p>
  ${sekil('ekkh', 'Onarımı seçin: kalp nerede sorun çıkarır?', `Şematik; yalnız kaynakta adı geçen sekeller işaretlidir. ${K8('945–946')}`)}
  <p>2001 Bethesda konferansı hastaları tanıya göre basit, orta ve çok karmaşık diye ayırır. ${K8(944)} Çok karmaşık hasta, uzmanlaşmış üçüncü basamak merkezde düzenli izlenmelidir. ${K8(944)} Hasta çocukken ne yapıldığını tam bilmeyebilir; öyküyü, onarımı ve güncel kapasiteyi siz araştırın. ${K8(945)}</p>
  ${tablo(['Soru', 'Neden ve ne yapmalı?'], [
    ['1. Aritmi?', `En sık sekellerdendir: genişleyen atriyumdan fibrilasyon ya da flatter. ${K8(945)} TOF onarımından sonra sağ dal bloğu yaygındır ${K8(945)}`],
    ['2. Hipoksemi?', `Akciğer hastalığı yoksa obstrüksiyon ve sağdan sola şant araştırılır. ${K8(945)} Hidrasyon, ventilasyon ve pulmoner perfüzyon korunur; PVR veya O₂ tüketimi azaltılır. ${K8(945)} Preoperatif SpO₂ referanstır ${K8(945)}`],
    ['3. Pulmoner hipertansiyon?', `Kronik hacim yükü pulmoner arteriyollerde hipertrofiye neden olur; tedavi edilmeyen şant pulmoner vazookluzif hastalığa varabilir. Hipoksemi eşlik ediyorsa <a href="#/dersler/klinik/03g">Eisenmenger</a> düşünülür ${K8(945)}`],
    ['4. Ventrikül disfonksiyonu?', `Hacim veya basınç yükü dilatasyona ya da hipertrofiye yol açabilir. ${K8(945)} Her hastada disfonksiyondan kuşkulanılır. ${K8(945)} İndüksiyon ve idamede performansı koruyan ajanlar dikkatle titre edilir ${K8(945)}`],
    ['5. Şant ve tromboz?', `Hipoksik hastada kollateraller akciğeri besliyor olabilir; tıkanmaları felakettir. ${K8(945)} Değişen akım şantta veya kalp odacıklarında tromboza yol açabilir. ${K8(945)} Antikoagülasyon buna göre planlanır ${K8(945)}`],
    ['6. Endokardit profilaksisi?', `Bkz. aşağıdaki bölüm ${K8(945)}`]
  ])}
  <p>Kronik hipoksemide yeterli O<sub>2</sub> iletimi için hematokrit birçok hastada %45’in üstündedir; taşıma kapasitesi eritrosit süspansiyonuyla artırılmış da olabilir. ${K8(945)} Siyanoz ve polisitemi birlikte tromboemboli riskini yükseltir. ${K8(945)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-lezyon">
  <h2>Üç özel erişkin: TOF, Fontan ve transpozisyon</h2>
  <p class="intro">Lezyonların anatomisi <a href="#/dersler/klinik/03g">Konjenital kalp hastalıkları</a> dersindedir. Burada soru şudur: onarımdan yıllar sonra ne kalır? ${K8('945–946')}</p>
  ${sekil('fontan', 'Fontan’da akımı ne durdurur?', `Şematik; yalnız %95 satürasyon kaynaktandır. ${K8(946)}`)}
  <h3>Fallot tetralojisi</h3>
  <p>Kitaba göre çoğu bebek ilk yılda tam onarılır; erken onarıma aday olmayıp PKA artışı gerekene modifiye BT şantı konur. ${K8(945)} 1970’lere kadar birçok hastaya klasik BT ya da santral şant yapılmıştı. ${K8(945)} Nadiren pulmoner darlık akciğeri aşırı akımdan korurken yeterli PKA’ya izin verir ve onarım gerekmeyebilir. ${K8(945)}</p>
  <ul>
    <li><b>En sık geç komplikasyon pulmoner kapak yetersizliğidir.</b> Sağ ventrikül hacmi MRG ile izlenir; kapak replasmanının zamanını belirlemeye yardım eder. ${K8(945)}</li>
    <li><b>Sağ ventrikül yetmezliği</b> için uyarı: yüksek juguler basınç ve hepatomegali. ${K8(945)}</li>
    <li><b>Ritim:</b> sağ ventrikül kaynaklı aritmi ve sağ dal bloğu, özellikle ventrikülotomi varsa. <b>Siyanoz</b> yetersiz PKA’yı düşündürür. ${K8(945)}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> Çeviri TOF’taki defekti “malign tip VSD” diye yazar ${K8(945)}. Doğru terim hizalanma bozukluğu (malalignment) tipi VSD’dir.</div>
  <h3>Fontan</h3>
  <p>Fontan’da (total kavopulmoner bağlantı) sistemik venöz kan doğrudan akciğerlere gider, tek ventrikül oksijenlenmiş kanı vücuda pompalar. ${K8(946)} Pulmoner akım pasiftir: <b>PVR’yi yükselten ya da sistemik venöz hacmi azaltan her şey</b> kötü tolere edilir. ${K8(946)} Miyokard depresanlarına da aşırı duyarlılık olabilir. ${K8(946)} Kitaba göre beklenen satürasyon en az <b>%95</b>’tir; Fontan yetmezliğinde daha düşük olabilir. ${K8(946)}</p>
  <p>Ameliyat iki–üç aşamalı dizinin sonunda, 2–4 yaşta yapılır. ${K8(946)} Bazı erişkinlerde dolaşımlar tam ayrılmamıştır; siyanoz ve ventrikül disfonksiyonu değişkendir. ${K8(946)} İlk yöntemde atriyum pulmoner artere bağlanırdı; dilatasyon ve aritmi yüzünden bağlantı kalp dışına alındı. ${K8(946)}</p>
  <p>Birçok hastada ameliyattan 15 yıl sonra sağkalım azalır. ${K8(946)} Sistolik–diyastolik disfonksiyon ve artmış PVR katkıda bulunur; iki ventriküllü hastanın yetmezlik tedavisi burada etkisiz kalabilir. ${K8(946)} Ölüm nedenleri tromboembolizm, kalp yetmezliği, protein kaybettiren enteropati ve aritmidir. ${K8(946)} Tromboemboli öyküsü veya yüksek riski olanlarda kronik antikoagülasyon yaygındır. ${K8(946)} Bu hastalarda antikoagülasyon gereksinimi ameliyat öncesinde değerlendirilir. ${K8(946)}</p>
  <h3>Büyük arterlerin transpozisyonu</h3>
  ${tablo(['', 'Atriyal switch (Mustard, Senning)', 'Arteriyel switch'], [
    ['Kimde?', `1980’lerde sık kullanılan yöntem ${K8(946)}`, `Günümüzde tercih edilen ${K8(946)}`],
    ['Sistemik ventrikül', `Sağ ventrikül kanı aorta pompalar. ${K8(946)} Atriyal tüneller pulmoner venöz kanı sağ, sistemik venöz kanı sol ventriküle yönlendirir ${K8(946)}`, `Sol ventrikül aorta, sağ ventrikül pulmoner artere bağlanır. ${K8(946)} Koronerler neoaortaya taşınır ${K8(946)}`],
    ['Geç sorunlar', `Aritmi, sinüs düğümü disfonksiyonu, ani ölüm; atriyal tünel obstrüksiyonu ya da kaçağıyla atriyal genişleme; sağ ventrikül disfonksiyonu, AV kapak yetersizliği, subpulmoner stenoz, pulmoner hipertansiyon ${K8(946)}`, `Neoaortik yetersizlik, koroner ostium darlığıyla iskemi, sağ ya da sol çıkış yolu obstrüksiyonu, rezidüel şant, sol ventrikül disfonksiyonu ${K8(946)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="kl37e-ep">
  <h2>Pediatrik elektrofizyoloji: aritmiyi bastırmadan uyutmak</h2>
  <p class="intro">Atriyal veya ventriküler reentran taşiaritmide önce aritmi uyarılır, sonra anormal yol haritalanıp ablasyon uygulanır. ${K8(946)} Bu yüzden anestezi, dolaşımdaki katekolaminleri ve aritmojenezi baskılamamalıdır. ${K8('946–947')}</p>
  ${sekil('ep', 'Reentran devreyi bulun ve kesin', `Kateter yerleri ve 300–750 kHz kaynaktandır; elektrogramlar şematiktir. ${K8('946–947')}`)}
  <p><b>Tanı.</b> Göğüs ağrısı, çarpıntı, senkop ve presenkop epizodiktir. ${K8(946)} Hastanın etkinleştirdiği taşınabilir EKG monitörü telefonla veri ileterek ritmi yakalayabilir. ${K8(946)} Noninvaziv yöntem yetmezse cilt altına döngü kaydedici konur. ${K8(946)} Ritmi sürekli izler, hasta veya ebeveyn tetiklediğinde ya da hız alt veya üst sınıra ulaştığında kaydı saklar; genellikle genel anestezide takılır, ağrısı azdır. ${K8(946)}</p>
  <p><b>Kim?</b> Dirençli, rahatsız edici aritmisi ve ablasyona uygun odağı ya da yolu olan hasta. ${K8(946)} Supraventriküler taşikardi (SVT) 250–1000 çocukta birdir ve genellikle geç çocuklukta çıkar; KKH’li erişkinin %50’sinde gelişir. ${K8(946)} Sağ yollara erişim kolaydır. ${K8(946)} Transseptal ponksiyon isteyen sol yollarda kür oranı daha iyidir. ${K8(946)}</p>
  <p><b>Kateterler</b> femoral venden sağ atriyal apendikse, His bölgesine, sağ ventrikül apeksine ve koroner sinüse konur; koroner sinüs için nadiren sağ internal juguler kullanılır. ${K8(946)} Haritalamada hızlı atriyal pacing, bazen izoproterenol ile aritmi uyarılır. ${K8(946)}</p>
  <p><b>Enerji.</b> Radyofrekans 300–750 kHz’tir. ${K8(946)} Karmaşık olguda ya da yol AV düğüme yakınsa kriyoterapi seçilir: yavaş etkiler, geçici AV blok veya PR uzamasında durdurulabilir. ${K8('946–947')}</p>
  ${tablo(['Karar', 'Seçim ve gerekçe'], [
    ['Teknik', `Çocukta genel anestezi: beklenmeyen hareket kateteri kaydırıp normal iletim dokusunu yakabilir ${K8(947)}`],
    ['İdame', `Propofol TİVA ya da düşük doz volatil eşit derecede uygundur; hafif düzey için bispektral indeksle birlikte kullanılabilir ${K8(947)}`],
    ['Volatil', `İzofluran ve sevofluran SVT’li çocuklarda iletimi önemli ölçüde etkilemez. ${K8(947)} Desfluran için veriler çelişkilidir, AV iletimi engelleyebilir ${K8(947)}`],
    ['Kaçının', `Deksmedetomidin dahil, iletimi baskılayan ya da sempatik tonusu azaltan ilaçlar; işlem sonuna kadar ${K8(947)}`],
    ['Arter kateteri', `Gerekir: hızlı atriyal pacing ve izoproterenol önemli hipotansiyon yapabilir ${K8(947)}`],
    ['Bulantı–kusma', `Artar ve giriş yerini kanatabilir; iki ayrı sınıftan antiemetik verilir ${K8(947)}`]
  ])}
  <p><b>Komplikasyonlar:</b> radyasyon, tamponad, perikardit, kasık hematomu, arteriyel tromboz, AV blok, sistemik emboli, koroner diseksiyon, mitral/triküspit travması, endokardit. ${K8(947)} Ağır postablasyon kardiyomiyopatisi çok nadirdir; sık SVT, uzun hızlı pacing ve izoproterenolün O<sub>2</sub> dengesizliği suçlanır. ${K8(947)}</p>
  <h3>İntraatriyal reentran taşikardi (IART)</h3>
  <p>Kitaba göre KKH’nin en sık aritmisidir ve önemli morbidite ve mortalite riski taşır. ${K8(947)} Kesi, sütür hattı, genişleme, fibrozis ve uzun süren hemodinamik yük nedeniyle <b>Fontan ve atriyal switch</b> sonrası sıktır. ${K8(947)} Ablasyonun akut başarısı &gt; %90’dır, ama %34–54 yineler; Fontan ve ileri yaş risk etkenidir. ${K8(947)} Sağkalım uzadıkça kalıcı IART ve atriyal fibrilasyon artmaktadır. ${K8(947)} EKKH aritmileri için Pediatrik ve Konjenital Elektrofizyoloji Derneği ile Kalp Ritmi Derneği’nin ortak kılavuzu vardır. ${K8(947)}</p>
  <ul>
    <li><b>Seçenekler:</b> antiaritmik, radyofrekans, kriyoablasyon, cerrahi, pacing. ${K8(947)} Ablasyona uygun olmayan ya da yanıt vermeyende cerrahi ablasyon KKH onarımıyla birleştirilebilir. ${K8(947)}</li>
    <li><b>İntraoperatif kriyoablasyon:</b> Ameliyat öncesi ve sırasında haritalamayla IART’de sağ, atriyal fibrilasyonda sol atriyum. ${K8(947)}</li>
    <li><b>Atriyal antitaşikardi pacing:</b> Tek merkezli bir kohortta KKH’de kardiyoversiyon oranını azalttı; L-transpozisyonda etkinliği düşüktür. ${K8(947)}</li>
    <li><b>Anestezi:</b> uzun indüklenen aritmi debiyi düşürür. ${K8(947)} Özellikle tek ventrikülde düşük debi erken tedavi edilir; inotrop ve kardiyak yoğun bakım gerekebilir. ${K8(947)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37e-cihaz">
  <h2>Kalp pili, implante edilebilir kardiyoverter defibrilatör (AICD) ve resenkronizasyon</h2>
  <p class="intro">Küçük çocukta venler dar, beden küçüktür; jeneratörün ve elektrodun yeri bu yüzden değişir. ${K8(947)}</p>
  ${sekil('jenerator', 'Jeneratör nerede?', `Yerleşim beden boyuna ve venöz erişime göre seçilir. ${K8(947)}`)}
  <div class="cols">
    <div class="card"><h3>Kalp pili</h3><ul>
      <li><b>Endikasyon:</b> semptomatik bradikardi ve hemodinamik bozulmayla tam blok ya da sinüs düğümü disfonksiyonu. ${K8(947)}</li>
      <li><b>İndüksiyondan önce:</b> transtorasik pacing pedleri takılır, izoproterenol hazırlanır; anestezi bradikardiyi kötüleştirebilir. ${K8(947)}</li>
      <li><b>Köprü:</b> dıştan transtorasik, özofageal ya da acil transvenöz pacing. ${K8(947)}</li>
      <li><b>Hazır olsun:</b> yeterli periferik yol ve kan (majör kanama riski); mekanik atımı gösteren arter basıncı ya da pletismografi. ${K8(947)}</li>
    </ul></div>
    <div class="card"><h3>AICD</h3><ul>
      <li><b>Kim?</b> Uzun QT sendromu, hipertrofik kardiyomiyopati, aritmojenik sağ ventrikül displazisi. ${K8(947)} Yaşamı tehdit eden ventriküler aritmi riski olanlarda senkop, presenkop ya da resüsite edilmiş kardiyak arrest öyküsü tipiktir; birincil veya ikincil korunma içindir. ${K8(947)}</li>
      <li><b>Kitaptaki test:</b> ventriküler fibrilasyon uyarılır. ${K8(947)} Dış defibrilatör, amiodaron, magnezyum ve lidokain odada olmalıdır. ${K8(947)}</li>
      <li><b>Teknik:</b> genel anestezi, entübasyon, kontrollü ventilasyon, genellikle arter kateteri; lokal anestezik ve kısa etkili opioid. ${K8(948)}</li>
      <li><b>Kitaptaki izlem:</b> bir gece telemetri, 24 saat antibiyotik. ${K8(948)}</li>
    </ul></div>
  </div>
  <p><b>Yer.</b> Jeneratör küçük çocukta üst karına, büyük çocuk ve gençte subklaviküler bölgeye konur. ${K8(947)} Venler dar ya da kalbe transvenöz yol yoksa (ör. Fontan) epikardiyal elektrot kullanılır. ${K8(947)}</p>
  <p>Çocukta pil de genellikle entübasyonla genel anestezi ister. Epikardiyal pili cerrah takar, elektrofizyolog programlar. Transvenöz pil kateter laboratuvarında takılacaksa olası cerrahi gereksinim önceden planlanır. ${K8(947)} Cihaz kodları: <a href="#/dersler/klinik/38a">38a</a>.</p>
  <h3>Resenkronizasyon (CRT)</h3>
  <p>Biventriküler pacing, dal bloğunun bozduğu eşzamanlı kasılmayı geri getirir; mekanizması <a href="#/dersler/klinik/03d">03d</a>’dedir. Sol dal bloğunda kontraktilite, işlev, egzersiz toleransı ve yaşam kalitesi düzelir. ${K8(948)}</p>
  <ul>
    <li><b>Baypas sonrası çok bölgeli pacing:</b> atriyum ve ventriküle yerleştirilen geçici tek kutuplu epikardiyal teller erken dönemde kardiyak indeksi ve sistolik basıncı artırır. ${K8(948)} Düşük riskli biventriküler onarımda gerekmeyebilir; tek ventrikül, yineleyen ameliyat ve yüksek riskte standart hale gelmiştir. ${K8(948)}</li>
    <li><b>Sağ dal bloğu:</b> KKH cerrahisinden sonra yaygındır; sağ ventrikül büyümesi, diskinezi, basınç ya da hacim yükü eşlik edebilir. ${K8(948)} Çift odacıklı pacing QRS’i daraltıp kardiyak indeksi artırır. ${K8(948)} En yararlı yer QRS’i en çok daraltan yerdir. ${K8(948)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37e-ie">
  <h2>Endokardit profilaksisi: hangi kalp, hangi işlem?</h2>
  <p class="intro">Miller’ın aktardığı 2008 önerilerinde kalp hastalığı ve işlem birlikte değerlendirilir. ${K8(948)} Tarihsel doz tablosu ve klindamisinle ilgili güncelleme <a href="#/dersler/klinik/03f">03f</a>’dedir. Miller’daki sayısal dozlar aynıdır, ancak Tablo 78.12’nin bazı oral çocuk satırlarında uygulama yolu çelişkilidir. ${K8(945)}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitap valvüloplasti sonrası uzun süreli profilaksi önerir ${K8(943)} ve onarılmamış KKH’yi geniş tanımlar ${K8(948)}. AHA’nın diş girişimi önerisinde protez bırakılmayan balon valvüloplasti tek başına endikasyon değildir ve onarılmamış KKH ölçütü siyanotik hastalarla sınırlıdır.</div>
  ${sekil('ieyer', 'Kalbi seçin: profilaksi listesinde mi?', `2008 ACC/AHA listesi, diş işlemleri için. SaA, SoA, SaV, SoV: sağ/sol atriyum ve ventrikül. ${K8(948)}`)}
  <div class="cols">
    <div class="card"><h3>Kalp</h3><ul>
      <li>Protez kapak ${K8(948)}</li>
      <li>Geçirilmiş enfektif endokardit ${K8(948)}</li>
      <li>Onarılmamış siyanotik KKH (palyatif şant ve kondüitler dahil) ${K8(948)}</li>
      <li>Protez materyal ya da cihazla tam onarımın ilk 6 ayı ${K8(948)}</li>
      <li>Onarılmış, ama yama veya cihaz yerinde ya da bitişiğinde rezidüel defekt ${K8(948)}</li>
      <li>Valvülopati gelişen kalp nakli alıcısı ${K8(948)}</li>
    </ul></div>
    <div class="card"><h3>İşlem</h3><ul>
      <li>Diş eti ya da periapikal bölge manipülasyonu, oral mukoza perforasyonu ${K8(948)}</li>
      <li>Solunum mukozasının kesilmesi ${K8(948)}</li>
      <li>Enfekte cilt, cilt yapısı ya da kas–iskelet dokusu ${K8(948)}</li>
      <li><b>Rutin değil:</b> gastrointestinal ve genitoüriner işlem. ${K8(948)} Enterokokal üriner enfeksiyon elektif işlemden önce tedavi edilir; acilde en yüksek riskli grupta profilaksi düşünülebilir. ${K8(948)}</li>
    </ul></div>
  </div>
  <p>Tablo 78.12’nin dipnotunda vankomisin, β-laktamı tolere edemeyen ya da metisiline dirençli <i>S. aureus</i> düşünülen hastada seçenektir. ${K8(945)} Liste yol göstericidir; plan çocuğun kardiyoloğuyla kişiselleştirilir. ${K8(948)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-mrg">
  <h2>Kardiyak MRG ve ameliyathane dışında kalp hastası</h2>
  <p class="intro">MRG, asimetrik ventrikülün, özellikle sağ ventrikülün hacmini ve kütlesini ölçer. ${K8(948)} Anestezi gereksinimini çoğu kez nefes tutma belirler. ${K8(948)}</p>
  ${sekil('mrg', 'Solunum görüntüyü nasıl bozar?', `Şematik; gerçek görüntü değildir. ${K8(948)}`)}
  <ul>
    <li><b>Nefes tutma</b> bir dakikayı aşabilir, preoksijenasyon gerektirebilir. ${K8(948)} Anjiyografi ve geç kontrastlanma görüntülemesini destekler; tipik olarak entübasyonlu genel anestezi ister ve anesteziden sorumlu bir kişi odada kalır. ${K8(948)}</li>
    <li><b>Serbest solunum protokolü</b> çok sayıda görüntü alır, algoritma solunum artefaktını ayıklar; genel anestezi gereksinimi azalır. ${K8(948)}</li>
    <li><b>Sedasyon ya da genel anestezi:</b> çok küçük, işbirliği yapmayan ya da klostrofobik hasta. ${K8(948)} Çoğu işlem ayaktandır. ${K8(948)}</li>
    <li><b>Donanım:</b> resüsitasyon mıknatıs uyumlu donanımla yapılır; ASA’nın MRG’de anestezi için uygulama tavsiyesi vardır. Her implant ve ekipmanın MRG uyumluluğu önceden doğrulanır. ${K8(948)} Kitap kalp pili, defibrilatör ve anevrizma klipsini genel olarak kontrendikasyonlar arasında sayar. ${K8(948)} Koşullu cihazlar için <a href="#/dersler/klinik/21b">21b</a>. Koiller, stentler ve diğer cerrahi klipsler görüntüde artefakt yapabilir. ${K8(948)}</li>
    <li><b>Sürekli izlem:</b> kalp hızı, puls oksimetre, kapnografi, noninvaziv basınç. ${K8(949)} Bozulan hasta, resüsitasyon donanımının güvenle kullanılacağı yere <b>tarayıcıdan çıkarılır</b>. ${K8(949)}</li>
  </ul>
  <p>Uyumlu kateterler ve floroskopiyle birlikte kullanım, çok kateterizasyon gereken hastada radyasyonu azaltır, yumuşak dokuyu daha iyi gösterir. ${K8(949)}</p>
  <h3>Ameliyathane dışında</h3>
  <ul>
    <li><b>Değerlendirme:</b> önceki ameliyatlar, kateter bulguları, nörobilişsel durum, akciğer ve böbrek. ${K8(949)} Yakın tarihli eko işlevi, kapakları, intrakardiyak şantı, cerrahi şant açıklığını ve perikard sıvısını gösterir. ${K8(949)} Eko eskiyse öykü ve muayene öne çıkar; <b>nakilli hastada görece yeni eko şarttır</b>. ${K8(949)}</li>
    <li><b>Açlık:</b> tek ventrikül, cerrahi şant ve onarılmamış TOF’ta dehidratasyon zararlıdır. ${K8(949)} Miller planlı işlemden <b>2 saat öncesine kadar</b> oral hidrasyonu teşvik eder; olmazsa damar yolundan sıvı verilir. ${K8(949)}</li>
    <li><b>Plan:</b> işlemin süresi, spontan ya da kontrollü solunum, hava yolu (ekstübe, laringeal maske, tüp), gidilecek yol ve ısının korunması. ${K8(949)}</li>
    <li><b>Yolculuk:</b> yedek hava yolu ve resüsitasyon ilaçları yanınızda olsun. ${K8(949)} Her yerde anestezi makinesi bulunmayabilir; hava yolu, damar yolu ve ilaç içeren anestezi arabası bulunmalıdır. ${K8(949)} Kod arabasının yerini ve yardımın nasıl çağrılacağını önceden öğrenin. ${K8(949)}</li>
    <li><b>Yoğun bakımda acil girişim</b> (kanama ya da tamponad için göğüs eksplorasyonu, ECMO kanülasyonu): kan ürünleri kontrol edilir, ısıtıcı, acil ilaçlar, elektrolitler, infüzyonlar ve iç defibrilasyon pedli resüsitasyon arabası hazırlanır. ${K8(949)} Cerrahi, anestezi, yoğun bakım, perfüzyon ve hemşirelik ekipleri hazır bulunur. ${K8(949)} Anestezist sedasyonu, hava yolunu, pozisyonu, kan hazırlığını ve sıvı ve ilaçla resüsitasyonu yönetir. ${K8(949)}</li>
    <li><b>Başka hastanede PDA ligasyonu:</b> ekip bütün hava yolu donanımı ve ilaçlarla gider, eritrosit orada hazırlanır. ${K8(949)} Yazarların rejimi yüksek doz opioid, kas gevşetici, antibiyotik ve süren vazoaktif infüzyondur. ${K8(949)}</li>
  </ul>
  <p>Genel ilkeler: <a href="#/dersler/klinik/21b">Ameliyathane dışı anestezi</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl37e-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Her önermeyi ayrı ayrı doğru ya da yanlış olarak işaretleyin.</p>
  <div data-viz="mtf" data-q="kl37e-1"></div>
  <div data-viz="mtf" data-q="kl37e-2"></div>
  <div data-viz="mtf" data-q="kl37e-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl37e-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu · Temsili sınav senaryosu</h3>
    <p>Dört yaşında, 16 kg bir çocuk aort koarktasyonu onarımına alınacak. Sağ kol basıncı yüksek, sol ventrikül işlevi korunmuş. Cerrah sol torakotomi ve uç uca anastomoz planlıyor. Anestezi planınızı ve aort klempinden uyanmaya kadar kan basıncını nasıl yöneteceğinizi anlatın.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Değerlendirme:</strong> darlığın ağırlığı, ventrikül işlevi, eşlik eden mitral ve aort kapak anomalisi. ${K8(939)} Ağır koarktasyonlu yenidoğanda duktus açıklığı ve prostaglandin E<sub>1</sub> öne çıkardı. ${K8(939)}</li>
    <li><strong>İzlem:</strong> sağ üst ekstremitede arter kateteri ve periferik venöz yol; puls oksimetre, serebral ve somatik NIRS. Ventrikül disfonksiyonu olsaydı santral venöz kateter. ${K8(939)}</li>
    <li><strong>Klemp:</strong> proksimal basınçta başlangıca göre %20–25 artışa izin. ${K8(939)} Vazodilatörle düşürmek distal akımı ve omuriliği tehlikeye atabilir. ${K8(939)}</li>
    <li><strong>Klempi kaldırma:</strong> hemen önce 10–20 mL/kg kristaloid (bu çocukta 160–320 mL); anestezik azaltılır, basınç yükselene kadar hacim sürer. ${K8(939)}</li>
    <li><strong>Rebound hipertansiyon:</strong> Miller’da 6 yaş altı için esmolol 250–500 µg/kg (4–8 mg), ardından 250–750 µg/kg/dk (4–12 mg/dk). ${K8(939)} Yetmezse nitroprussit ya da nikardipin; nitroprussiti β-blokajsız vermek duvar gerilimini artırır. ${K8('939–940')}</li>
    <li><strong>Sonrası:</strong> süren hipertansiyonda kaptopril ya da başka bir antihipertansif. ${K8(940)} Yıllar sonra yinelerse büyük çocukta tercih balonla genişletmedir. ${K8(943)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Zamanı yatay eksene koyun; sağ kol ve bacak basıncını iki ayrı çizgiyle çizin. ${K8(939)} Klemp, hacim, klempin kalkması ve rebound hipertansiyonu işaretleyin; her noktaya bir tedavi yazın. ${K8(939)}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) BT şantından sonra göğüs kapanırken satürasyon birden düştü: ne düşünürsünüz? ${K8(940)} (2) Fontan dolaşımlı erişkinde hangi iki değişiklik debiyi olumsuz etkiler? ${K8(946)} (3) Çocukta SVT ablasyonunda deksmedetomidin verir misiniz? ${K8(947)} (4) Kateterizasyonda oksijen planını neden önceden kardiyologla görüşürsünüz? ${K8(941)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37e-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li><b>PDA:</b> oksimetreyi bacağa da takın; prematürede ligasyondan sonra artyük ve ventilasyon gereksinimi artabilir. ${K8(939)}</li>
    <li><b>Koarktasyon:</b> sağ kol arteri, klempte %20–25 yükselmeye izin, kaldırmadan önce 10–20 mL/kg, rebound hipertansiyonda β-blokaj. ${K8(939)}</li>
    <li><b>BT şantı ve bant:</b> şantta desatürasyon mekanik sorunu, pulmoner ödem fazla akımı düşündürür; bant %21 O<sub>2</sub> ve PCO<sub>2</sub> 40 mm Hg’de ayarlanır. ${K8(940)}</li>
    <li><b>Kateter:</b> önce fizyolojik koşulda veri. Balon akımı azaltabilir, kılıf kapak işlevini bozabilir, spontan soluk hava çekebilir. ${K8('941–942')}</li>
    <li><b>EKKH:</b> aritmi, hipoksemi, pulmoner hipertansiyon, ventrikül, şant–tromboz, profilaksi. ${K8(945)} Fontan’da PVR artışı ve venöz hacim kaybı kötü tolere edilir. ${K8(946)}</li>
    <li><b>EP:</b> genel anestezi, arter kateteri, iki antiemetik; deksmedetomidin işlem sonuna kadar yok. ${K8(947)}</li>
    <li><b>MRG ve dış alan:</b> bozulan hastayı tarayıcıdan çıkarın; dehidratasyon riski olanlarda işlem öncesi hidrasyonu planlayın. ${K8(949)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="37e"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/37d">← Pediatrik KPB’den ayırma (PAH krizi), hemostaz, nöromorbidite, mekanik destek ve kalp nakli</a>
    <a href="#/dersler/klinik/38a">Sonraki: İmplante edilebilir kardiyak puls jeneratörleri (CIED): NASPE kodu, CXR tanıma, EMI ve Micra/S-ICD yönetimi →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl37e-1'] = soru(1, 'Çocukta kapalı kalp ameliyatları hakkında:', 'K8 C2 B78 · PDA, koarktasyon, şant ve bant', [
    { t: 'Koarktasyon onarımında aort klempi konunca proksimal basınç vazodilatörle başlangıç değerine indirilmelidir.', d: false, n: 'Yanlış. Distal perfüzyonu ve omuriliği korumak için başlangıca göre %20–25 artışa genellikle izin verilir [[K8 C2 s. 939]].' },
    { t: 'PDA ligasyonunda alt ekstremiteye konan puls oksimetre, inen aortun yanlışlıkla bağlanması durumunda ekibi uyarabilir.', d: true, n: 'Doğru. Yanlış aort ligasyonunda alt ekstremite sinyali anestezisti ve cerrahı uyarabilir [[K8 C2 s. 939]].' },
    { t: 'Büyük bir Blalock–Taussig şantından sonra pulmoner akım aşırıysa PVR’yi düşürmek için F<sub>i</sub>O<sub>2</sub> artırılır.', d: false, n: 'Yanlış. Pulmoner akımı azaltmak için PVR yükseltilir: oda havası, yükselmesine izin verilen PaCO<sub>2</sub> ve PEEP [[K8 C2 s. 940]].' },
    { t: 'Pulmoner bant sıkılırken hasta %100 oksijenle solutulur ve PCO<sub>2</sub> 25 mm Hg’de tutulur.', d: false, n: 'Yanlış. Yazarlar postoperatif durumu taklit etmek için %21 O<sub>2</sub> verir ve PCO<sub>2</sub>’yi 40 mm Hg’de tutar [[K8 C2 s. 940]].' },
    { t: 'Altı yaşından küçük çocuklarda koarktasyon onarımından sonra esmolol infüzyonuna rağmen hastaların %25–50’sinde kan basıncı hedefin üstünde kalır.', d: true, n: 'Doğru. Bu hastalar ikinci bir ilaca gereksinim duyar; genellikle nitroprussit ya da nikardipin seçilir [[K8 C2 s. 939]].' }
  ]);

  VERI.sorular['kl37e-2'] = soru(2, 'Konjenital kalp hastalığında kateter laboratuvarı hakkında:', 'K8 C2 B78 · Tanısal ve girişimsel kateterizasyon', [
    { t: 'Veri toplama döneminde fizyolojik koşulları yansıtmak için hasta tolere ediyorsa ölçümler oda havasında ve fizyolojik PaCO<sub>2</sub>’de yapılır.', d: true, n: 'Doğru. Artmış F<sub>i</sub>O<sub>2</sub> ya da PaCO<sub>2</sub> değişiklikleri fizyolojik verileri gizleyebilir [[K8 C2 s. 941]].' },
    { t: 'Pozitif basınçlı ventilasyon, spontan solunuma göre hava embolisi riskini artırır.', d: false, n: 'Yanlış. Pozitif basınç riski azaltır; spontan solukta intratorasik basıncın belirgin düşmesi havayı damara çekebilir [[K8 C2 s. 941]].' },
    { t: 'VSD’si olan hastada pulmoner arter dalında balon şişirilmesi sağdan sola şant ve desatürasyon yapar.', d: true, n: 'Doğru. ASD ya da VSD varsa artan sağ ventrikül artyükü sağdan sola şanta yol açar [[K8 C2 s. 942]].' },
    { t: 'Miller’a göre balon valvüloplasti, kapak gradiyenti 50 mm Hg’den fazla olan pulmoner ya da aort darlığında endikedir.', d: true, n: 'Doğru. Kaynaktaki eşik 50 mm Hg’nin üstüdür [[K8 C2 s. 943]].' },
    { t: 'ECMO desteğindeki çocukta kateterizasyona giderken nöromüsküler blokaj sağlanmaz.', d: false, n: 'Yanlış. Nakilden önce kas gevşemesi sağlanır; anestezi devre üzerinden izofluranla ya da sedatifle sürdürülebilir [[K8 C2 s. 944]].' }
  ]);

  VERI.sorular['kl37e-3'] = soru(3, 'Erişkin konjenital kalp hastalığı, elektrofizyoloji ve ameliyathane dışı anestezi hakkında:', 'K8 C2 B78 · EKKH, EP, cihazlar ve MRG', [
    { t: 'Çocukta radyofrekans ablasyon sırasında deksmedetomidin, aritminin uyarılmasını kolaylaştırdığı için yeğlenir.', d: false, n: 'Yanlış. İletimi baskılayan ya da sempatik tonusu azaltan ilaçlardan, deksmedetomidin dahil, işlem sonuna kadar kaçınılır [[K8 C2 s. 947]].' },
    { t: 'Fallot tetralojisi onarımından sonra en sık uzun dönem komplikasyon pulmoner kapak yetersizliğidir.', d: true, n: 'Doğru. Sağ ventrikül hacmi MRG ile izlenerek kapak replasmanının zamanı belirlenir [[K8 C2 s. 945]].' },
    { t: 'Fontan dolaşımında sistemik venöz hacmin azalması iyi tolere edilmez.', d: true, n: 'Doğru. Pulmoner akım pasiftir; venöz hacim kaybı ve PVR artışı akımı düşürür [[K8 C2 s. 946]].' },
    { t: 'Ablasyonla tedavi edilen intraatriyal reentran taşikardide akut başarı %90’dan yüksektir, ancak yineleme sıktır.', d: true, n: 'Doğru. Yineleme %34–54 bildirilir; Fontan fizyolojisi ve ileri yaş risk etkenidir [[K8 C2 s. 947]].' },
    { t: 'MRG sırasında hemodinamisi bozulan hasta, resüsitasyon donanımının güvenle kullanılabileceği bir ortama çıkarılmalıdır.', d: true, n: 'Doğru. Hasta tarayıcıdan çıkarılır ve resüsitasyon güvenli alanda yapılır [[K8 C2 s. 949]].' }
  ]);
})();
