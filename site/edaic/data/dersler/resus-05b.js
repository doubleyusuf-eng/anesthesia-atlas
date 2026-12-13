VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs05b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const ilac = (ad, ne, doz, dikkat, s) => `<tr><th scope="row">${ad}</th><td data-ad="Yeri">${ne}</td><td data-ad="IV doz">${doz}</td><td data-ad="Dikkat">${dikkat} ${K8(s)}</td></tr>`;

  const NAV = [
    ['opioid', 'Opioid doz aşımı'],
    ['inme', 'Akut inme'],
    ['bradi', 'Bradikardi ve AV blok'],
    ['tasi', 'Taşikardi ve adenozin'],
    ['ilac', 'Antiaritmik dozları'],
    ['koroner', 'EKG ve koroner yolak'],
    ['sicaklik', 'Sıcaklık yönetimi'],
    ['hedef', 'O₂, CO₂ ve glukoz'],
    ['neden', 'Arrestin nedeni'],
    ['prognoz', 'Nöroprognoz'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/resus/05b'] = {
    grup: 'dersler',
    eyebrow: 'Resüsitasyon · Bölüm 5 · Ders 05b · Miller ek',
    baslik: 'Özel arrestler (opioid, akut inme), STEMI/aritmi yolakları ve 72. saat çoklu arrest sonrası nöroprognoz',
    lede: `Opioid doz aşımında solunumu hemen destekleyin. İnmede belirti başlangıcını saptayın. Arrest sonrası komada ise nörolojik prognoz için bekleyin. ${K8('1164–1165, 1172')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="rs05b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="rs05b-opioid">
  <h2>Nabız var, solunum yok: opioid doz aşımı</h2>
  <p class="intro">Hava yolunu açın ve ventilasyonu destekleyin. Amaç, şiddetli yoksunluğu tetiklemeden solunumu geri getirmek ve kardiyak arresti önlemektir. ${K8(1164)}</p>
  ${sekil('nalokson', 'Nalokson dozu: solunum ile yoksunluk arasında', `Reseptör doluluğu ve solunum izi şematiktir; yalnız dozlar kitaptandır. ${K8(1164)}`)}
  <ul>
    <li><strong>Kime:</strong> Opioid bağımlılığı bilinen ya da kuşkulanılan, yanıtsız, nabzı olan ama solumayan hastaya. 2015 AHA kılavuzuna göre eğitimli halktan kurtarıcı ve temel yaşam desteği uygulayıcısı, standart bakıma ek olarak intramüsküler veya intranazal nalokson verebilir. ${K8(1164)}</li>
    <li><strong>Başlangıç dozu:</strong> İdeal doz bilinmez. K8’in aktardığı AHA 2010 ampirik başlangıç dozu 0,04–0,4 mg IV/IM’dir; amaç yoksunluk riskini azaltmak ve doz aralarında yanıtı değerlendirmektir. ${K8(1164)}</li>
    <li><strong>Yanıt yetersizse:</strong> Dozu tekrarlayın ya da IV/IM 2 mg’a çıkın. ${K8(1164)}</li>
  </ul>
  <p>ABD’de 2013’te 16 235 kişi reçeteli opioid toksisitesinden, 8257 kişi aşırı doz eroinden öldü; ölümlerin çoğu reçeteli ilaçla ilişkiliydi. 2012’de opioid doz aşımı, 25–60 yaşta kasıtsız yaralanmaya bağlı ölümlerin önde gelen nedeniydi ve motorlu araç kazalarını geçmişti. ${K8(1164)} Naloksonun farmakolojisi <a href="#/dersler/farmakoloji/10b">Farmakoloji 10b</a>’de, opioid toksidromu <a href="#/dersler/resus/03">Ders 03</a>’tedir.</p>
</section>

<section class="wrap blk ders-sec" id="rs05b-inme">
  <h2>İnme şüphesi: belirti başlangıcı ve acile varış</h2>
  <p class="intro">Fibrinolitik tedavi belirtilerin başlangıcından sonraki birkaç saate sığmak zorundadır. ${K8(1164)} Hastane içi süreler ise acile varıştan itibaren hesaplanır. ${K8(1165)}</p>
  <p><strong>Uyarıcı bulgular</strong> ani başlar: özellikle tek yanlı yüz, kol veya bacak güçsüzlüğü ya da uyuşması; kafa karışıklığı, konuşma veya anlama güçlüğü; bir ya da iki gözde görme kaybı; yürüme güçlüğü, baş dönmesi, denge veya koordinasyon kaybı; nedeni bilinmeyen şiddetli baş ağrısı. ${K8(1164)}</p>
  ${sekil('inme', 'Acile gelişten sonraki 60 dakika', `AHA şüpheli inme algoritması ve NINDS zaman hedefleri ${K8(1165)}`)}
  <div class="cols">
    <div class="card"><h3>Sahada</h3><p>ABC’yi destekleyin, gerekirse oksijen verin, hastane öncesi inme değerlendirmesi yapın. Hastanın <strong>normal olduğu bilinen son zamanı</strong> saptayın. Tanık, aile üyesi ya da bakıcıyı birlikte getirmeyi ve uygunsa inme ünitesi olan merkeze triyajı düşünün. Hastaneyi uyarın, mümkünse glukozu ölçün. ${K8(1165)}</p></div>
    <div class="card"><h3>İlk 10 dakika</h3><p>ABC ve vital bulgular, hipoksemide oksijen, IV yol ve kan örneği, glukoz ölçümü ve gerekirse tedavisi, nörolojik tarama. İnme ekibini etkinleştirin, acil beyin BT’si isteyin, 12 derivasyonlu EKG çekin. ${K8(1165)}</p></div>
    <div class="card"><h3>25. dakikaya kadar</h3><p>İnme ekibi öyküyü gözden geçirir, başlangıç saatini kesinleştirir ve NIH İnme Skalası ya da Kanada Nörolojik Ölçeği ile muayene eder. ${K8(1165)}</p></div>
  </div>
  <ul>
    <li><strong>BT’de kanama var:</strong> Nörolog veya beyin cerrahına danışın; olanak yoksa transferi düşünün. Ardından inme yolağı başlar. ${K8(1165)}</li>
    <li><strong>Kanama yok:</strong> Olası akut iskemik inmedir. Fibrinolitik dışlama ölçütlerine bakın ve muayeneyi yineleyin: defisit hızla düzeliyor mu? ${K8(1165)}</li>
    <li><strong>Hâlâ aday:</strong> Yarar ve zararı hasta ve aileyle konuşun. Kabul edilirse tPA verin, sonraki 24 saat antikoagülan ve antiplatelet vermeyin. ${K8(1165)}</li>
    <li><strong>Aday değil:</strong> Aspirin verin. ${K8(1165)}</li>
    <li><strong>İnme yolağı:</strong> Mümkünse inme ünitesine yatış, kan basıncı ve glukoz izlemi, endikasyon varsa tedavisi, destek tedavisi ve komorbiditelerin tedavisi. ${K8(1165)} Kan basıncı yaklaşımı ve trombektomi anestezisi <a href="#/dersler/klinik/08b">Klinik 08b</a>’dedir.</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> Kitaptaki algoritma 2005 tarihlidir ve tedaviyi ilk 3 saate sınırlar. ${K8(1165)} Güncel Avrupa inme kılavuzları IV trombolizi seçilmiş hastada 4,5 saate kadar, uygun büyük damar tıkanıklığında ayrıca mekanik trombektomiyi önerir.</div>
  <p><strong>İnmede yaşam zinciri</strong> belirtilerin tanınıp hızla tepki verilmesi, hızlı acil yardım gönderimi, ön bildirimli sevk ile hastanede hızlı tanı ve tedaviden oluşur. Toplum ve sağlık çalışanlarının eğitimi bu yüzden tedavinin parçasıdır. Kitabın aktardığı verilere göre dünyada yılda yaklaşık 6,5 milyon kişi inmeden, 15 Avrupa Birliği ülkesinde 1 milyon kişi serebrovasküler hastalıktan ölür. İnme, 2013 verisinde yeti yitimine ayarlanmış yaşam yılı kaybında iskemik kalp hastalığından sonra ikincidir (113 milyon yıl). İşlev kaybının başlıca, demansın ise Alzheimer’dan sonra en sık ikinci nedenidir. ${K8(1164)}</p>
</section>

<section class="wrap blk ders-sec" id="rs05b-bradi">
  <h2>Bradikardi: bloğun yeri atropinin işe yarayıp yaramayacağını söyler</h2>
  <p class="intro">Ritmi değil hastayı tedavi edersiniz. Ağır hipoksemik hastada bradikardi sonuçtur; hipoksemi düzelmeden hızı yükseltmek pek yarar sağlamaz. ${K8(1164)}</p>
  <div class="cols">
    <div class="card"><h3>Stabil olmayan aritmi</h3><p>Yetersiz kasılma ve debi yaşamsal organ işlevini akut bozmuştur; arrest gerçekleşmiş ya da yakındır. Hemen girişim gerekir. ${K8(1164)}</p></div>
    <div class="card"><h3>Semptomatik aritmi</h3><p>Çarpıntı, baş dönmesi veya nefes darlığı vardır, ama hasta stabildir. Doğru girişimi seçmek için zaman vardır. ${K8(1164)}</p></div>
  </div>
  <p>Bradikardi 60/dk’nın altındaki hızdır; belirti veren bradikardi genellikle 50/dk’nın altındadır. Sınır görecelidir: kimi hastada yavaş hız normaldir, kimisinde 50’nin üstü bile yetmez. Köken supraventriküler (sinüs, kavşak, AV blok) ya da ventrikülerdir (tam blokta çok yavaş idioventriküler kaçış). ${K8(1164)}</p>
  ${sekil('blok', 'Blok nerede? Atropin oraya ulaşır mı?', `İletim yolu ve EKG şeritleri şematiktir. ${K8('1164–1166')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Blok</th><th scope="col">Yer ve özellik</th><th scope="col">Gidiş</th></tr></thead>
    <tbody>
      <tr><th scope="row">Birinci derece</th><td>PR &gt;0,20 sn ${K8(1164)}</td><td>Genellikle iyi huylu ${K8(1165)}</td></tr>
      <tr><th scope="row">Mobitz I</th><td>AV düğüm. Sinüs ve kavşak bradikardisinde olduğu gibi sıklıkla vagal tonus artmıştır ${K8('1164–1165')}</td><td>Sıklıkla geçici ve asemptomatik ${K8(1165)}</td></tr>
      <tr><th scope="row">Mobitz II</th><td>Çoğunlukla AV düğüm altında, His–Purkinje ${K8(1165)}</td><td>Genellikle semptomatik, tam bloğa ilerleyebilir ${K8(1165)}</td></tr>
      <tr><th scope="row">Üçüncü derece</th><td>AV düğüm, His demeti veya dalları; atriyum ve ventrikül tamamen ayrı ${K8(1165)}</td><td>Nedene göre geçici ya da kalıcı ${K8(1165)}</td></tr>
    </tbody>
  </table></div>
  <p>EKG’de ayırım <a href="#/dersler/klinik/03h">Klinik 03h</a>’dedir.</p>
  <ol>
    <li><strong>Önce solunum.</strong> Hava yolunu açın ve gerektiğinde solunumu destekleyin. ${K8(1167)} Hipoksemi sık bir nedendir. Taşipneye, interkostal ve suprasternal çekilmeye, paradoksal karın solunumuna ve SpO₂’ye bakın; gerekirse oksijen verin. Basıncı, EKG’yi ve SpO₂’yi izleyin, IV yol açın, tedaviyi geciktirmeden mümkünse 12 derivasyonlu EKG çekin. ${K8('1165, 1167')}</li>
    <li><strong>Belirti bradikardiden mi?</strong> Akut bilinç değişikliği, iskemik göğüs ağrısı, akut kalp yetersizliği, hipotansiyon ya da şok bradikardiye bağlıysa hemen tedavi edin; bağlı değilse asıl nedeni arayın. ${K8('1165–1166')} Belirtisiz ya da çok az belirtili hasta genellikle izlenir. ${K8(1167)} İstisna, ilerleme olasılığı olan ritimdir: örneğin akut enfarktüste Mobitz II. ${K8(1166)}</li>
    <li><strong>Atropin (AHA 2015):</strong> Akut semptomatik bradikardide ilk seçenek 0,5 mg IV bolustur. Gerektiğinde 3–5 dakikada bir tekrarlanır. Toplam doz en çok 3 mg’dır. 0,5 mg’ın altı paradoksal bradikardi yapabilir. Nakledilen kalpte vagal innervasyon olmadığından etkisizdir. Mobitz II’de ve özellikle yeni geniş QRS’li tam blokta yanıta güvenilmez. ${K8('1166–1167')}</li>
    <li><strong>Atropin etkisiz ya da uygun değilse:</strong> Transkütan pacing veya β-adrenerjik infüzyon, aynı anda transvenöz pacing hazırlığı. ${K8('1166–1167')}</li>
  </ol>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">İnfüzyon (IV, yanıta göre titre edilir) ${K8('1166–1167')}</th><th scope="col">Hız</th><th scope="col">Özellik</th></tr></thead>
    <tbody>
      <tr><th scope="row">Dopamin</th><td>2–20 µg/kg/dk ${K8(1167)}</td><td>α ve β etkili. Düşük dozda hız ve inotropi, &gt;10 µg/kg/dk’da ayrıca vazokonstriksiyon ${K8(1166)}</td></tr>
      <tr><th scope="row">Adrenalin</th><td>2–10 µg/dk ${K8(1167)}</td><td>α ve β etki ${K8(1166)}</td></tr>
      <tr><th scope="row">İzoproterenol</th><td>2–10 µg/dk ${K8(1166)}</td><td>β₁ ve β₂: hız artar, damar genişler ${K8(1166)}</td></tr>
    </tbody>
  </table></div>
  <p><strong>Pacing.</strong> Transkütan pacing ağrılıdır ve transvenöz pile geçiş için köprüdür; uyanık hastada sedasyon düşünün, erken uzman çağırın. Transözofageal atriyal pacing intraoperatif sinüs veya kavşak bradikardisinde işe yarayabilir, ama yalnız atriyumu uyardığından tam blokta etkisizdir. Elektriksel uyarı kalbi yakalamıyorsa asidemiyi ve ağır hiperkalemi gibi elektrolit bozukluklarını düzeltin. ${K8(1166)} Pedlerin yeri ve mekanik yakalama <a href="#/dersler/resus/02b">Ders 02b</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="rs05b-tasi">
  <h2>Taşikardi: adenozin hem tedavi hem test</h2>
  <p class="intro">Taşikardi 100/dk’nın üstüdür, ama belirtiyi açıklama olasılığı 150/dk ve üzerinde artar. İlk soru yine aynıdır: belirtinin nedeni taşikardi mi, yoksa ikisi de başka bir sorunun sonucu mu? Hipoksemi burada da sıktır. ${K8(1166)} Hava yolunu açın, gerekirse solunumu destekleyin, hipoksemide oksijen verin. Ritmi, kan basıncını ve SpO₂’yi izleyin. ${K8(1168)}</p>
  ${sekil('adenozin', 'Adenozin AV düğümü kısa süre kapatınca ne görünür?', `EKG şeritleri şematiktir. ${K8('1166–1167, 1169')}`)}
  <div class="cols">
    <div class="card"><h3>Dar QRS &lt;0,12 sn</h3><p>Sinüs taşikardisi, atriyal fibrilasyon (AF) ve flutter, AV nodal reentri, aksesuar yollu taşikardi, atriyal taşikardi (otomatik ve reentran), multifokal atriyal ve kavşak taşikardisi. ${K8(1166)}</p></div>
    <div class="card"><h3>Geniş QRS ≥0,12 sn</h3><p>Ventriküler taşikardi (VT) ve fibrilasyon (VF), aberran iletili supraventriküler taşikardi (SVT), preeksitasyonlu taşikardi (Wolff–Parkinson–White, WPW) ve ventriküler pace ritmi. ${K8(1166)}</p></div>
  </div>
  <h3>Nabızlı, stabil olmayan taşikardide şok (AHA 2015)</h3>
  <p>Oksijenasyon ve ventilasyon desteğine karşın taşikardiye bağlı bilinç değişikliği, iskemik ağrı, akut kalp yetersizliği, hipotansiyon ya da şok sürüyorsa senkronize kardiyoversiyon uygulayın. Polimorfik VT’de senkronizasyon yapılmaz. EKG çekmek şoku geciktirmemelidir. ${K8(1166)} Sedasyonu, düzenli dar kompleksli ritimde adenozini de düşünün. ${K8(1168)} Cihazın kullanımı <a href="#/dersler/resus/02c">Ders 02c</a>’dedir.</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Ritim</th><th scope="col">İlk enerji</th></tr></thead>
    <tbody>
      <tr><th scope="row">Dar, düzenli (flutter, diğer SVT)</th><td>50–100 J; 50 J yetmezse basamakla artırın ${K8('1166, 1168')}</td></tr>
      <tr><th scope="row">Dar, düzensiz (AF)</th><td>120–200 J bifazik ${K8('1166, 1168')} veya 200 J monofazik ${K8(1168)}</td></tr>
      <tr><th scope="row">Geniş, düzenli (monomorfik VT)</th><td>100 J, monofazik ya da bifazik ${K8('1166, 1168')}</td></tr>
      <tr><th scope="row">Geniş, düzensiz (polimorfik VT)</th><td>VF gibi: defibrilasyon dozu, <strong>senkronize değil</strong> ${K8('1166, 1168')}</td></tr>
    </tbody>
  </table></div>
  <h3>Stabilse: QRS’nin genişliği, düzeni ve biçimi</h3>
  <ul>
    <li><strong>Düzenli dar SVT:</strong> IV yol açın, mümkünse 12 derivasyonlu EKG çekin ve uzman görüşünü düşünün. ${K8(1168)} Önce vagal manevralar, başarısızsa adenozin düşünülür. K8, Valsalva ve karotis masajını örnek verir. ${K8(1166)} Vazodilatör bir endojen pürin nükleozidi olan adenozin sinoatriyal ve AV düğüm iletimini yavaşlatıp refrakter dönemi uzatır. En sık nedeni AV nodal reentri olan paroksismal SVT’yi (PSVT) sonlandırmada çok etkilidir. Geçici AV blok, tanısı belirsiz ritimde AF veya flutterı görünür kılabilir. ${K8('1166–1167, 1169')}</li>
    <li><strong>Başarısızlık, yineleme ya da altta AF/flutter çıkması:</strong> Preeksitasyon yoksa ve kontrendikasyon bulunmuyorsa verapamil, diltiazem veya β-bloker düşünülebilir. ${K8('1167, 1169')}</li>
    <li><strong>Geniş QRS:</strong> IV yol açın, mümkünse 12 derivasyonlu EKG çekin. Uzman görüşü ve antiaritmik infüzyon düşünün. Adenozin yalnız ritim hem düzenli hem monomorfikse düşünülür. ${K8(1168)}</li>
    <li><strong>VT’de düzeltilebilir neden</strong> tedaviden önce ve tedavi sırasında aranır: hipoksemi, hiperkapni, hipokalemi, hipomagnezemi, dijital toksisitesi, asit-baz bozukluğu. ${K8(1167)}</li>
    <li><strong>Tek ilaç kuralı:</strong> Stabil monomorfik VT’de antiaritmik gerekiyorsa prokainamid, amiodaron veya sotalolden <em>birini</em> seçin; uzman görüşü olmadan ikincisini eklemeyin. Üçü de sık hipotansiyon yapar. ${K8('1167, 1170')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs05b-ilac">
  <h2>Antiaritmik dozları: nerede duracağınızı bilin</h2>
  <p class="intro">Yüklemeyi yalnız aritminin düzelmesi bitirmez. Prokainamidde hipotansiyon, QRS’nin %50 uzaması ya da toplam 17 mg/kg da infüzyonu durdurur. ${K8('1168–1170')}</p>
  ${sekil('prokainamid', 'Prokainamid yüklemesi tavana kaç dakikada ulaşır?', `Çizgi, kitaptaki hız (20–50 mg/dk) ve tavandan (17 mg/kg) hesaplanır; kan düzeyini göstermez. ${K8('1169–1170')}`)}
  <p>Etki mekanizmaları <a href="#/dersler/farmakoloji/15a">Farmakoloji 15a</a> ve <a href="#/dersler/farmakoloji/15b">15b</a>’dedir. Tablolar K8’deki erişkin dozlarını ve dönemin algoritmalarını özetler. ${K8('1168–1170')}</p>
  <div class="note plain"><b>Atlas notu.</b> K8 preeksitasyonlu atriyal aritmilerde amiodaronu listeler. ${K8(1169)} Güncel AF kılavuzuna göre preeksitasyonlu AF’de IV amiodaron, adenozin, digoksin, verapamil, diltiazem ve β-blokerler ventriküler fibrilasyon riski nedeniyle kontrendikedir.</div>
  <h3>Supraventriküler taşikardi</h3>
  <p>Verapamil ve diltiazem AV iletimi yavaşlatır, refrakter dönemi uzatır, damarları genişletir ve kasılmayı azaltır. β-blokerler kalp hızını, AV iletimi, kan basıncını ve kasılmayı azaltır. ${K8(1169)} Digoksin ise pozitif inotroptur ve parasempatik tonusu artırarak AV iletimi yavaşlatır. ${K8(1170)}</p>
  <div class="tbl-wrap"><table class="tbl rs05b-ilac">
    <thead><tr><th scope="col">İlaç</th><th scope="col">Yeri</th><th scope="col">IV doz</th><th scope="col">Dikkat</th></tr></thead>
    <tbody>
      ${ilac('Adenozin', 'Stabil düzenli dar taşikardi; stabil olmayan düzenli dar taşikardide kardiyoversiyon hazırlanırken; stabil, düzenli, monomorfik geniş taşikardide tanı ve tedavi', '6 mg hızlı, ardından 20 mL salin; gerekirse 12 mg', 'Hipotansiyon, bronkospazm, göğüs ağrısı. Astımda kontrendike. AF’yi tetikleyebilir, WPW’de ritmi çok hızlandırabilir: defibrilatör hazır olsun. Santral venden verilirken, kalp nakli sonrası, dipiridamol veya karbamazepin alanda dozu azaltın', 1169)}
      ${ilac('Diltiazem', 'Adenozin veya vagal manevrayla dönmeyen, denetlenemeyen ya da yineleyen stabil dar taşikardi; AF/flutter’da hız kontrolü', '15–20 mg (0,25 mg/kg) 2 dakikada; gerekirse 15 dakika içinde 20–25 mg (0,35 mg/kg); idame 5–15 mg/saat, AF’de kalp hızına göre titre edilir', 'Hipotansiyon, bradikardi, kalp yetersizliğini tetikleme. Yalnız dar komplekste; kalp yetersizliği, preeksitasyonlu AF/flutter veya VT olabilecek ritimde kullanmayın', 1169)}
      ${ilac('Verapamil', 'Diltiazemle aynı', '2,5–5 mg 2 dakikada; 15–30 dakikada bir 5–10 mg, toplam 20–30 mg', 'Diltiazemle aynı', 1169)}
      ${ilac('Atenolol (β₁)', 'β-blokerler: dönmeyen, yineleyen veya kontrol edilemeyen stabil dar taşikardi; AF/flutter’da hız kontrolü; polimorfik VT’nin bazı biçimleri (akut iskemi, ailesel uzun QT, katekolaminerjik)', '5 mg 5 dakikada; sürerse ya da yinelerse 5 mg daha 10 dakikada uygulanır', 'β-blokerler: hipotansiyon, bradikardi, kalp yetersizliğini tetikleme. Astım, obstrüktif hava yolu hastalığı, dekompanse kalp yetersizliği ve preeksitasyonlu AF/flutter’da kullanmayın', 1169)}
      ${ilac('Esmolol (β₁)', 'Yarı ömrü 2–9 dakika', '500 µg/kg 1 dakikada, sonra 50 µg/kg/dk. Yetersizse 1 dakikada ikinci 0,5 mg/kg yükleme ve 100 µg/kg/dk; en çok 300 µg/kg/dk', 'β-bloker uyarıları', 1169)}
      ${ilac('Metoprolol (β₁)', 'β-bloker', '5 mg 1–2 dakikada; 5 dakikada bir, en çok 15 mg', 'β-bloker uyarıları', 1169)}
      ${ilac('Propranolol', 'Seçici olmayan β-bloker', '0,5–1 mg 1 dakikada; toplam 0,1 mg/kg’a kadar', 'β-bloker uyarıları', 1169)}
      ${ilac('Prokainamid', 'Preeksitasyonlu AF', '20–50 mg/dk ya da 5 dakikada bir 100 mg; en çok 17 mg/kg', 'Bradikardi, hipotansiyon, torsades de pointes. Uzun QT ve konjestif kalp yetersizliğinde kullanmayın', 1169)}
      ${ilac('Amiodaron', 'Stabil dar taşikardi (düzenli ritim veya preeksitasyonsuz AF)', '150 mg 10 dakikada, gerekirse tekrar; 6 saat 1 mg/dk, sonra 0,5 mg/dk; 24 saatte en çok 2,2 g', 'Bradikardi, hipotansiyon, flebit', 1169)}
      ${ilac('Digoksin', 'Vagal manevra veya adenozinle dönmeyen, kontrol edilemeyen ya da yineleyen stabil düzenli dar taşikardi. AF/flutter’da hız kontrolü', 'Toplam yükleme 8–12 µg/kg: yarısı 5 dakikada, kalanı %25’lik dozlarla 4–8 saatte bir', 'Bradikardi. Yavaş başlar, gücü düşüktür; akut aritmide daha az kullanışlıdır', 1170)}
    </tbody>
  </table></div>
  <h3>Ventriküler taşikardi</h3>
  <p>Prokainamid sodyum ve potasyum kanallarını, amiodaron ayrıca kalsiyum kanalları ile α ve β reseptörlerini bloke eder. Sotalol potasyum kanallarını ve β reseptörlerini, lidokain sodyum kanallarını bloke eder. Magnezyum, sodyum ve potasyum taşınmasında kofaktördür. ${K8(1170)}</p>
  <div class="tbl-wrap"><table class="tbl rs05b-ilac">
    <thead><tr><th scope="col">İlaç</th><th scope="col">Yeri</th><th scope="col">IV doz</th><th scope="col">Dikkat</th></tr></thead>
    <tbody>
      ${ilac('Prokainamid', 'Stabil monomorfik VT', '20–50 mg/dk veya 5 dakikada bir 100 mg, en çok 17 mg/kg. İdame 1–4 mg/dk [[K8 C2 s. 1168]]', 'Bradikardi, hipotansiyon, torsades de pointes. Uzun QT ve konjestif kalp yetersizliğinde kullanmayın', 1170)}
      ${ilac('Amiodaron', 'Stabil monomorfik VT; QT normalse polimorfik VT', '150 mg 10 dakikada, gerekirse tekrar. Ardından 6 saat 1 mg/dk, sonra 0,5 mg/dk. En çok 2,2 g/24 saat', 'Bradikardi, hipotansiyon, flebit', 1170)}
      ${ilac('Sotalol', 'Stabil monomorfik VT', '100 mg (1,5 mg/kg) 5 dakikada [[K8 C2 s. 1168]]; K8’in aktardığı ABD etiketi dozun 5 saatte yavaş verilmesini ister', 'Bradikardi, hipotansiyon, torsades. Uzun QT ve konjestif kalp yetersizliğinde kullanmayın', 1170)}
      ${ilac('Lidokain', 'Stabil monomorfik VT', '1–1,5 mg/kg; gerekirse 5–10 dakikada bir 0,5–0,75 mg/kg; toplam 3 mg/kg; idame 1–4 mg/dk (30–50 µg/kg/dk)', 'Konuşma bozukluğu, bilinç değişikliği, nöbet, bradikardi', 1170)}
      ${ilac('Magnezyum', 'Uzun QT’li polimorfik VT (torsades de pointes)', '1–2 g 15 dakikada', 'Hipotansiyon, santral sinir sistemi toksisitesi, solunum depresyonu. Sık ya da uzun kullanımda, özellikle böbrek bozukluğunda düzey izleyin', 1170)}
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="rs05b-koroner">
  <h2>Dolaşım döndü: EKG kimi anjiyografiye gönderir?</h2>
  <p class="intro">Belirgin kalp dışı neden yoksa hastane dışı arrestte akut koroner sendrom sık bir nedendir; bazı hastane içi arrestleri de tetikler. ${K8('1167–1168')}</p>
  ${sekil('aks', 'EKG dalı ve saat: hangi koroner yolak?', `EKG ve damar kesiti şematiktir. 2015 AHA akut koroner sendrom algoritması ${K8(1171)}`)}
  <p>Kardiyak neden düşünülen bir arrest serisinde, acil tedaviye uygun koroner lezyon ST yükselmesi olanların %96’sında, olmayanların da %58’inde bulundu. ${K8(1168)} ST yükselmemesi koroner nedeni dışlamaz. Amaç sorumlu damarı hızla açmak, sağkalımı ve nörolojik sonucu iyileştirmek, yeni arresti önlemektir. ${K8(1168)}</p>
  <ul>
    <li><strong>ST yükselmesi var, kardiyak neden kuşkusu var:</strong> Hastane dışı arrestten sonra anjiyografi acil yapılır; yatışın ilerisine bırakılmaz. ${K8(1168)}</li>
    <li><strong>ST yükselmesi yok, hasta komada:</strong> Hastane dışı arrestte kardiyak neden düşünülüyorsa ve hasta elektriksel veya hemodinamik olarak stabil değilse acil anjiyografi düşünülür. ${K8(1168)}</li>
    <li><strong>Bilinç durumu engel değildir:</strong> Endikasyon varsa komadaki hastaya da yapılır. ${K8(1168)}</li>
  </ul>
  <p>K8’deki kanıt gözlemseldir. Çalışmalarda acil anjiyografi için farklı süreler kullanılmıştır (ilk 24 saat içinde). ST yükselmeli 3800’den fazla hastada acil anjiyografi taburculuğa kadar daha yüksek sağkalımla ilişkiliydi; çalışmaların yarısından fazlasında nörolojik sonuç da iyileşti. ST yükselmesiz hastada yalnız iki çalışma benzer yarar bildirdi. Karar yaş, KPR süresi, hemodinami, ritim, gelişteki nörolojik durum ve kardiyak etiyoloji kuşkusundan etkilenmişti. ${K8(1168)} Sonraki randomize çalışmaların ST yükselmesiz hastada değiştirdiği öneri <a href="#/dersler/literatur/02">ERC–ESICM 2025</a> sayfasındadır.</p>
  <h3>İskemi şüphesinde ilk dakikalar (AHA 2015)</h3>
  <ul>
    <li><strong>Sahada:</strong> Hastayı izleyin, ABC’yi destekleyin; KPR ve defibrilasyona hazır olun. Aspirin verin; oksijen, nitrogliserin ve gerekirse morfini düşünün. 12 derivasyonlu EKG çekin. ST yükselmesi varsa hastaneye bildirin, belirti başlangıcını ve ilk tıbbi teması not edin; hastane kaynaklarını hazırlar. Fibrinoliz düşünülüyorsa kontrol listesi doldurun. ${K8(1171)}</li>
    <li><strong>Acilde, 10 dakikadan kısa sürede:</strong> Vital bulgular ve SpO₂, IV yol, hedefe yönelik öykü ve muayene, fibrinolitik kontrendikasyonları, kardiyak belirteç, elektrolit ve koagülasyon. Portatif akciğer grafisi 30 dakikadan önce çekilir. ${K8(1171)}</li>
    <li><strong>Hemen verilenler:</strong> SpO₂ &lt;%90 ise 4 L/dk oksijen (titre edin), sahada verilmediyse aspirin 160–325 mg, dil altı veya sprey nitrogliserin, ağrı geçmezse IV morfin. ${K8(1171)}</li>
    <li><strong>ST yükselmeli enfarktüs (STEMI) veya yeni/olası yeni sol dal bloğu:</strong> Gerektiğinde destek tedavisine başlayın. Reperfüzyonu geciktirmeyin. Belirti ≤12 saatse hedef, <strong>kapı–balon (perkütan koroner girişim, PKG) 90 dakika</strong> ya da <strong>kapı–iğne (fibrinoliz) 30 dakika</strong>. ${K8(1171)}</li>
    <li><strong>ST çökmesi veya dinamik T negatifliği (NSTE-AKS) ya da &gt;12 saatlik STEMI:</strong> Troponin yüksek veya risk yüksekse erken invaziv strateji düşünülür. Yönlendiren bulgular: dirençli iskemik ağrı, yineleyen/kalıcı ST değişikliği, VT, hemodinamik instabilite, kalp yetersizliği. Gerekirse nitrogliserin, heparin gibi destek tedavileri. ${K8(1171)}</li>
    <li><strong>Normal veya tanısal olmayan EKG:</strong> Düşük/orta risk; göğüs ağrısı ünitesi ya da izlemli yatak düşünün. ${K8(1171)}</li>
  </ul>
  <p>Sahada PKG ile fibrinoliz arasında seçim <a href="#/dersler/resus/03">Ders 03</a>’tedir.</p>
</section>

<section class="wrap blk ders-sec" id="rs05b-sicaklik">
  <h2>Sıcaklık yönetimi: beynin yakıt gereksinimini düşürmek</h2>
  <p class="intro">Beyin 1 °C soğuduğunda serebral metabolizma hızı %6 azalır. ${K8(1170)} Hedefli sıcaklık yönetimi (TTM) yalnız soğutma değildir: terapötik hipotermiyi, kontrollü normotermiyi ve ateş tedavisini kapsar. ${K8(1172)}</p>
  ${sekil('ttm', 'Beyin sıcaklığı düşünce metabolizma ne kadar azalır?', `Doğru, 37 °C = %100 kabul edilip her derece için 6 puan düşülerek çizilmiştir (model). ${K8(1170)}`)}
  <p><strong>Nasıl korur?</strong> Oksijen ve glukoz tüketimi azalır, iyon kanalları korunur, apoptozu başlatabilen hücre içi kalsiyum akışı düşer. Hayvan modellerinde eksitotoksisite, apoptoz, inflamasyon ve serbest radikal üretimi hafifler, kan-beyin bariyeri korunur. ${K8(1172)} Steroid, barbitürat ve nimodipin denemeleri tatmin edici sonuç vermemişti. ${K8(1170)}</p>
  <p><strong>Kanıt.</strong> Erken çalışmalar, hastane dışı arrestten sonra 2 saat içinde 33 °C’ye soğutup 12 veya 24 saat sürdürmenin sonucu iyileştirdiğini gösterdi. ${K8('1170, 1172')} HACA, belirli bir hasta grubunda klinik yarar gösteren ilk çalışmaydı. ${K8(1172)} TTM çalışması hastane dışı arrest geçiren 939 hastada 33 °C ile 36 °C arasında nörolojik fark bulmadı; ama iki grupta da sıcaklık etkin olarak yönetiliyordu. ${K8(1172)}</p>
  <ul>
    <li><strong>K8’in aktardığı AHA 2015 önerisi:</strong> Spontan dolaşımın geri dönmesinden (SDGD) sonra komadaki, yani sözlü komuta anlamlı yanıt vermeyen her erişkine TTM önerilir. İlk ritmin şoklanabilir olup olmadığına bakılmaz. ${K8(1172)}</li>
    <li><strong>Hedef:</strong> 32–36 °C, en az 24 saat. Sonrasında da sıcaklık izlenir, ateş tedavi edilir. ${K8(1172)}</li>
    <li><strong>Ne zaman:</strong> Deneylerde yarar ilk saatlerde, olasılıkla 6 saat içinde en yüksektir. İnsanda kritik aralık kesinleşmemiştir. ${K8(1172)}</li>
    <li><strong>Sahada soğuk IV sıvı önerilmez.</strong> RINSE çalışmasında sonucu iyileştirmedi, SDGD sonrası ilk 24 saatte akciğer ödemini artırdı. ${K8(1172)}</li>
  </ul>
  <p>Güncel ateş önleme hedefi için <a href="#/dersler/literatur/02">ERC–ESICM 2025</a> ve aşağıdaki nöroprognoz notuna bakın.</p>
  ${sekil('sogutma', 'Hastayı hedef sıcaklığa getiren araçlar')}
  <p>Geri beslemeli cihazlar hedefe hava battaniyesi, buz paketi ve fandan daha hızlı ulaşır, hedefin altına da daha az iner. İntravasküler ısı değişim kateteri en etkili yöntemdir ve yüzey soğutmayla birleştirilebilir. Bedeli damar yaralanması, kanama ve trombozdur; invaziv cihazların sağkalım üstünlüğü gösterilmemiştir. ${K8(1172)}</p>
</section>

<section class="wrap blk ders-sec" id="rs05b-hedef">
  <h2>Oksijen, karbondioksit ve glukoz: azı da çoğu da zararlı</h2>
  <p class="intro">SDGD sonrasında iskemi-reperfüzyon hasarı organdan organa değişir. Bakım bu yüzden hem hasarı azaltmayı hem arresti başlatan nedeni bulmayı hedefler. ${K8(1167)}</p>
  ${sekil('paco2', 'PaCO₂ beyin damarını nasıl değiştirir?', `Damar çapı şematiktir; işaretli bant kitaptaki hedeftir. ${K8(1172)}`)}
  <ul>
    <li><strong>Oksijen:</strong> Hiperoksi oksidatif stres, serbest radikal ve organ işlev kaybıyla, klinikte hastane içi ölümle ilişkilidir. Oksijenasyon ve ventilasyon güvenilir biçimde izlenince hiperoksiyi önlemek için FiO₂’yi azaltın. Erken dönemde yoğun vazokonstriksiyon pulse oksimetreyi yanıltabilir; arteriyel kan gazına bakın. ${K8(1172)}</li>
    <li><strong>Karbondioksit:</strong> Aşırı hiperventilasyon, zaten iyi kanlanmayan beyin bölgelerinde damarları daraltır. En az sekiz çalışmanın derlemesinde hem hipokarbi hem hiperkarbi kötü nörolojik sonuçla ilişkiliydi. Hedef: PaCO₂ 35–45 mmHg veya ETCO₂ 30–40 mmHg, sıcaklık düzeltmesi dikkate alınarak. ${K8(1172)}</li>
    <li><strong>ARDS riski artar:</strong> aspirasyon pnömonisi, agresif KPR’ye bağlı akciğer kontüzyonu, ventilatörle ilişkili hasar ve arrest sonrası sendrom. En iyi ventilasyon stratejisi tanımlı değildir; ARDS’de ARDSNet düşük tidal hacim stratejisini uygulayın. ${K8(1172)}</li>
    <li><strong>Glukoz:</strong> Hiperglisemi SDGD sonrası sıktır; karşıt düzenleyici hormonlar nedenlerden biridir. Hücre içi asidozu, serbest radikali ve hücre dışı glutamatı artırıp kan-beyin bariyerini bozabilir. Düşük hedefli sıkı kontrol ise hipoglisemi ve kötü sonuçla ilişkilidir. Kitap sayısal hedef vermez: izleyin, aşırı yükseklikten kaçının. ${K8(1172)}</li>
  </ul>
  <p>SpO₂ ve kan basıncının sayısal hedefleri <a href="#/dersler/resus/02c">Ders 02c</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="rs05b-neden">
  <h2>Arresti ne başlattı? Prob, EKG ve laboratuvar</h2>
  <p class="intro">Yatak başı ekokardiyografi ve ultrason, tedavi edilebilir nedenleri hastayı taşımadan gösterir. ${K8(1173)}</p>
  ${sekil('usg', 'Beş nedenin ultrasondaki izi', `Kalp ve plevra kesitleri şematiktir. ${K8(1173)}`)}
  <ul>
    <li><strong>Tamponad:</strong> Efüzyonun boyutu tanı koydurmaz; belirleyici olan birikme hızıdır. Sağ atriyum kollapsı tamponadı destekler. ${K8(1173)}</li>
    <li><strong>Akut iskemi:</strong> Yeni bölgesel duvar hareket bozukluğu. ${K8(1173)}</li>
    <li><strong>Pulmoner emboli:</strong> Hasta BT’ye taşınamayacak kadar kritikse eko özellikle yararlıdır. McConnell belirtisi (sağ ventrikül serbest duvarının ortası hareketsiz, apeks normal), parasternal uzun eksende sağ ventrikül çapı &gt;30 mm, apikal dört boşlukta sol ventriküle göre artmış sağ ventrikül alanı aranır. Septumun düzleşmesiyle sol ventrikülün D biçimini alması akut masif emboliyi düşündürür. ${K8(1173)}</li>
    <li><strong>Tansiyon pnömotoraks:</strong> Ultrason pnömotoraksı saptamada klinik muayeneden daha duyarlıdır. Deniz kıyısı işareti, B çizgileri, kuyruklu yıldız ve akciğer nabzı iki plevranın bitişik olduğunu gösterir ve incelenen bölgede pnömotoraksı dışlar. ${K8(1173)}</li>
    <li><strong>Ağır hipovolemi:</strong> Dolaşan hacmin azalması, kalp dışı arrest nedenlerindendir. Ultrason volüm durumunu ve sıvı yanıtını hızla değerlendirir; statik ölçütlerin yanıltabileceğini unutmayın. ${K8(1173)}</li>
  </ul>
  <p>Görüntülerin ayrıntısı <a href="#/dersler/klinik/35b">Klinik 35b</a> ve <a href="#/dersler/yogun/09">Yoğun Bakım 09</a>’dadır.</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">İnceleme</th><th scope="col">Ne arar?</th></tr></thead>
    <tbody>
      <tr><th scope="row">Laboratuvar</th><td>Tam kan sayımı, elektrolit, laktat, arteriyel kan gazı, kardiyak enzimler: hem neden hem uç organ hasarı. Seçilmiş hastada kokain ve metamfetamin için toksikoloji. Antidepresan, sedatif ve opioid aşırı dozu derin hipoksemiyle arresti başlatabilir. ${K8(1173)}</td></tr>
      <tr><th scope="row">Yinelenen EKG</th><td>İskemi ve tekrar arrest riski taşıyan aritmi. Koroner iskemi yanında kardiyomiyopati ve ileti bozukluğu da ana nedenlerdendir. Primer ritim bozukluklarını (Brugada, konjenital uzun QT) araştırın. QTc uzamasının edinsel nedenleri arasında ilaç, hipotermi, elektrolit bozukluğu ve bradikardi vardır. ${K8(1173)}</td></tr>
      <tr><th scope="row">Akciğer grafisi</th><td>Tanısal değeri azalmıştır, ama pnömotoraksı, endotrakeal tüp ve santral kateter yerini hızla gösterir. Parankim ve mediasten için BT düşünün. ${K8(1173)}</td></tr>
      <tr><th scope="row">BT</th><td>Toraks: pulmoner emboli, aspirasyon, ödem. Beyin: kanama, geniş iskemi, ödem. ${K8(1173)}</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="rs05b-prognoz">
  <h2>Nöroprognoz: erken karar vermeyin, tek teste dayanmayın</h2>
  <p class="intro">K8, yaşam desteğini sonlandırma kararı öncesinde muayene, elektrofizyoloji ve görüntülemeyi birlikte ele alır. ${K8(1173)} TTM sırasında sedatif ve kas gevşeticilerin metabolizması yavaşlayabilir. Hasarlı beyin ilaçların baskılayıcı etkilerine daha duyarlı olabilir. Erken muayene bu yüzden hastayı olduğundan kötü gösterebilir. ${K8(1173)}</p>
  ${sekil('prognoz', 'Hangi test, hangi saatte konuşur?', `Yanlış pozitiflik oranı (YPO), iyileşecek hastaya yanlışlıkla “kötü sonuç” deme oranıdır. Oranlar K8’de aktarılan çalışma tahminleridir. %0, yanılma olasılığını dışlamaz. Örnekte arrest ile SDGD aynı başlangıç noktasında gösterilir. Soğutma ve yeniden ısıtma süreleri şematiktir. ${K8('1172–1174')}`)}
  <ul>
    <li><strong>TTM uygulanmadıysa:</strong> SDGD’den sonra en az 72 saat bekleyin. ${K8('1172–1173')}</li>
    <li><strong>TTM uygulandıysa:</strong> K8 nihai değerlendirme için TTM bitiminden sonra en az 72 saat beklemeyi önerir. ${K8(1172)}</li>
    <li><strong>Uygulamada</strong> çoğu klinisyen son değerlendirmeyi arrestten 5–7 gün sonra tamamlar. ${K8(1173)}</li>
  </ul>
  ${sekil('yatak', 'Komadaki hastanın başında dört bilgi kaynağı')}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Kötü sonuç göstergesi</th><th scope="col">Zaman ve koşul</th><th scope="col">YPO</th></tr></thead>
    <tbody>
      <tr><th scope="row">Pupilla ışık refleksi yok</th><td>Arrestten ≥72 saat sonra, TTM olsun olmasın. Klinik muayenede en düşük YPO bu bulgudadır</td><td>%0–1 ${K8(1174)}</td></tr>
      <tr><th scope="row">Status miyoklonus</th><td>İlk 72 saat; 30 dakikadan uzun, sürekli, yineleyen sıçramalar</td><td>%0 ${K8(1174)}</td></tr>
      <tr><th scope="row">EEG, TTM uygulanan</th><td>Arrestten 72 saat sonra dış uyarana reaktivitenin sürekli yokluğu; yeniden ısınmadan sonra süren burst-supresyon</td><td>%0 ${K8(1174)}</td></tr>
      <tr><th scope="row">EEG, TTM’siz</th><td>Arrestten ≥72 saat sonra burst-supresyon, diğer bulgularla birlikte</td><td>%0 ${K8(1174)}</td></tr>
      <tr><th scope="row">Status epileptikus</th><td>&gt;72 saat süren, dirençli ve EEG reaktivitesi yok</td><td>Oran verilmez ${K8(1174)}</td></tr>
      <tr><th scope="row">SSEP: iki yanlı N20 yok</th><td>TTM yoksa arrestten, soğutma uygulandıysa yeniden ısıtmadan 24–72 saat sonra</td><td>%1 ${K8(1174)}</td></tr>
      <tr><th scope="row">Beyin BT</th><td>TTM’siz, ilk 2 saat: gri-beyaz oranında belirgin azalma</td><td rowspan="2">Klinik muayeneden yüksek, güven aralığı geniş; yalnız başka yöntemlerle birlikte ${K8(1174)}</td></tr>
      <tr><th scope="row">Beyin MRG</th><td>TTM’siz, arrestten sonraki 2–6. günlerde difüzyon kısıtlanması ${K8(1174)}</td></tr>
    </tbody>
  </table></div>
  <ul>
    <li><strong>Miyoklonus ile status miyoklonusu karıştırmayın.</strong> Tek başına miyoklonus kötü sonucun güvenilir göstergesi değildir. ${K8(1174)}</li>
    <li><strong>Kornea refleksi yokluğu ve ekstansör postür</strong> de kötü prognoza işaret eder. ${K8(1174)}</li>
    <li><strong>Arrestin öyküsü sonuçla ilişkilidir:</strong> komorbidite, ilk ritim, akımsız (arrest) ve düşük akımlı (KPR) süreler, ETCO₂’nin yansıttığı kompresyon kalitesi. ${K8('1173–1174')}</li>
    <li><strong>EEG’nin zayıf yanı</strong> terminolojinin standart olmamasıdır; yine de prognoz ve nöbet tanısında yaygın kullanılır. ${K8(1174)}</li>
    <li><strong>Laboratuvar belirteçleri:</strong> Kitap kan ve beyin omurilik sıvısı belirteçlerini tartışır, ancak prognoz için önermez. ${K8('1173–1174')}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> <a href="#/dersler/literatur/02">ERC–ESICM 2025</a>, komada 36–72 saat boyunca ≤37,5 °C hedefiyle ateşin önlenmesini önerir. Karıştırıcılar dışlandıktan sonra ≥72 saatte kötü prognoz için en az iki uyumlu bulgu aranır (örneğin 48 veya 72. saatte NSE &gt;60 µg/L ve ≥24 saatte iki yanlı N20 yokluğu), iyi sonuç göstergeleri de değerlendirilir.</div>
</section>

<section class="wrap blk ders-sec" id="rs05b-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Her önermeyi ayrı değerlendirin; bir soruda birden çok doğru olabilir.</p>
  <div data-viz="mtf" data-q="rs05b-1"></div>
  <div data-viz="mtf" data-q="rs05b-2"></div>
  <div data-viz="mtf" data-q="rs05b-3"></div>
</section>

<section class="wrap blk ders-sec" id="rs05b-p2">
  <h2>Part II · SOE · Arrest sonrası koma</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>58 yaşında erkek evde tanıklı arrest geçirdi; ilk ritim VF idi. Spontan dolaşımı geri döndü, entübe olarak acile getirildi. Sözlü komuta yanıt vermiyor. 12 derivasyonlu EKG’de ST yükselmesi var. İlk saatte ne yaparsınız? Üçüncü günde aile “uyanacak mı?” diye sorduğunda ne yanıt verirsiniz?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Neden:</strong> Kardiyak etiyoloji olasıdır. EKG’yi yineler, kan gazı, elektrolit, laktat ve kardiyak enzim alır, yatak başı ekoyla tamponad, emboli ve duvar hareketine bakarım. ${K8('1167, 1173')}</li>
    <li><strong>Reperfüzyon:</strong> ST yükselmesi olduğu için koroner anjiyografiyi acil isterim; koma engel değildir. ${K8(1168)}</li>
    <li><strong>Ventilasyon:</strong> Güvenilir ölçümle FiO₂’yi hiperoksiden kaçınacak şekilde ayarlarım; PaCO₂ 35–45 mmHg. ARDS gelişirse düşük tidal hacim uygularım. ${K8(1172)}</li>
    <li><strong>Sıcaklık:</strong> Kitaba göre 32–36 °C, en az 24 saat, ardından ateşi önlerim. ${K8(1172)} Güncel ateş önleme hedefini <a href="#/dersler/literatur/02">ERC–ESICM 2025</a> ile karşılaştırırım.</li>
    <li><strong>Glukoz ve ritim:</strong> Glukozu izler, aşırı yükseklikten ve hipoglisemiden kaçınırım. ${K8(1172)} Yineleyen aritmiyi nedeniyle birlikte tedavi ederim. ${K8(1173)}</li>
    <li><strong>Üçüncü gün:</strong> Tek bulguyla kesin konuşmam. TTM uygulandıysa prognoz, TTM bitiminden en az 72 saat sonra ve sedasyon etkisi dışlanınca değerlendirilir. ${K8('1172–1173')}</li>
    <li><strong>Çoklu değerlendirme:</strong> Pupilla refleksi, status miyoklonus, EEG, SSEP N20 ve görüntülemeyi birlikte yorumlarım. ${K8(1174)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Yatay bir zaman çizgisine SDGD’yi, 24. ve 72. saatleri ve 5–7. günü koyun. Altına her testin geçerli olduğu aralığı çizin; TTM uygulanan hastada 72 saatin TTM bitiminden sayıldığını ikinci çizgiyle gösterin. ${K8('1172–1174')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> ST yükselmesi olmasaydı anjiyografiyi ne zaman isterdiniz? ${K8(1168)} Sahada soğuk salin neden verilmez? ${K8(1172)} Miyoklonus ile status miyoklonusu nasıl ayırırsınız? ${K8(1174)} Kalp nakilli hastada bradikardiye atropin neden işlemez? ${K8(1166)} Opioid doz aşımında naloksona hangi dozla başlarsınız? ${K8(1164)}</div>
</section>

<section class="wrap blk ders-sec" id="rs05b-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Nabzı olan, solumayan opioid hastasında nalokson 0,04–0,4 mg ile başlar; ölçüt solunumdur, tam uyanıklık değil. ${K8(1164)}</li>
    <li>İnmede hedefler 10 dakikada stabilizasyon, 25’te nörolojik muayene, 45’te BT yorumu, 60’ta fibrinolitik kararıdır. ${K8(1165)}</li>
    <li>Mobitz II, tam blok ve nakledilmiş kalpte atropine güvenmeyin; pacing veya β-agonistle köprü kurun. ${K8(1166)}</li>
    <li>Polimorfik VT senkronize edilmez. VT’de tek antiaritmik seçilir. ${K8('1166–1167')}</li>
    <li>Kardiyak neden düşünülen hastane dışı arrestte ST yükselmesi acil anjiyografi gerektirir; ST yükselmemesi koroner lezyonu dışlamaz. ${K8(1168)}</li>
    <li>Hiperoksi, hipokarbi, hiperkarbi, hiperglisemi ve hipoglisemi beyin için ayrı ayrı risktir. ${K8(1172)}</li>
    <li>Prognoz en erken 72. saatte, TTM’den sonra ise TTM bitimini izleyen 72 saatin ardından, birden çok testle verilir. ${K8('1172–1174')}</li>
  </ul>
  <div data-viz="tamam" data-modul="resus" data-bolum="05b"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/resus/05a">← Yüksek kaliteli KPR fizyolojik izlemi (ETCO₂, CPP), LVAD hastasında arrest yönetimi ve EKPR (ECMO-KPR)</a>
    <a href="#/dersler/resus/05c">Sonraki: Pediatrik resüsitasyon (TYD/İYD), yabancı cisim, suda boğulma ve ERC ALS/PLS kılavuz farkları →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Resüsitasyon', onermeler });

  VERI.sorular['rs05b-1'] = soru(1, 'K8’in aktardığı opioid doz aşımı ve akut inme algoritmaları hakkında hangileri doğrudur?', '[[K8 C2 s. 1164–1165]]', [
    { t: 'Opioid bağımlılığı olan hastada önerilen ampirik nalokson başlangıç dozu 2 mg IV’dir.', d: false, n: 'Yanlış. Başlangıç 0,04–0,4 mg IV/IM’dir; 2 mg’a yalnız ilk yanıt yetersizse çıkılır [[K8 C2 s. 1164]].' },
    { t: 'AHA inme algoritmasında hedef, acil genel değerlendirme ve stabilizasyonun acile gelişten sonraki 10 dakika içinde yapılmasıdır.', d: true, n: 'Doğru. Nörolojik değerlendirme hedefi 25, BT yorumu 45, fibrinolitik kararı 60 dakikadır [[K8 C2 s. 1165]].' },
    { t: 'tPA verilen hastada tromboz yinelemesin diye ilk 24 saatte antiplatelet tedavi başlanır.', d: false, n: 'Yanlış. tPA sonrası 24 saat antikoagülan ve antiplatelet verilmez [[K8 C2 s. 1165]].' },
    { t: 'BT’de kanama görülmeyen ama fibrinolitik tedaviye uygun bulunmayan hastaya algoritma aspirin önerir.', d: true, n: 'Doğru. Aday olmayan hastada aspirin verilir ve inme yolağı başlatılır [[K8 C2 s. 1165]].' },
    { t: 'Eğitimli halktan kurtarıcı, opioid bağımlılığından kuşkulanılan, yanıtsız, nabzı olan ama solumayan hastaya intranazal nalokson verebilir.', d: true, n: 'Doğru. 2015 AHA kılavuzu standart bakıma ek olarak IM veya intranazal naloksonu önerir [[K8 C2 s. 1164]].' }
  ]);

  VERI.sorular['rs05b-2'] = soru(2, 'Nabzı olan erişkinde aritmi tedavisi hakkında hangileri doğrudur?', '[[K8 C2 s. 1165–1166, 1169]]', [
    { t: 'Kalp nakli yapılmış hastada atropinin bradikardide etkisiz olması, nakledilen kalpte vagal innervasyon bulunmamasına bağlıdır.', d: true, n: 'Doğru. Atropin vagal etkiyi kaldırarak çalışır; denerve kalpte kaldıracak etki yoktur [[K8 C2 s. 1166]].' },
    { t: 'Mobitz tip I blok çoğunlukla His–Purkinje sistemindedir ve tam bloğa ilerleme riski taşır.', d: false, n: 'Yanlış. Bu tanım Mobitz tip II’ye uyar; tip I’de blok AV düğümdedir ve sıklıkla geçicidir [[K8 C2 s. 1165]].' },
    { t: 'Nabızlı polimorfik ventriküler taşikardide 100 J senkronize şok uygulanır.', d: false, n: 'Yanlış. Polimorfik VT, VF gibi yüksek enerjili ve senkronize edilmemiş şokla tedavi edilir [[K8 C2 s. 1166]].' },
    { t: 'Preeksitasyonlu atriyal fibrilasyonda hız kontrolü için diltiazem uygun bir seçimdir.', d: false, n: 'Yanlış. Diltiazem ve verapamil preeksitasyonlu AF’de kullanılmaz; tabloda bu ritim için prokainamid yer alır [[K8 C2 s. 1169]].' },
    { t: 'Transözofageal atriyal pacing tam kalp bloğunda etkisizdir.', d: true, n: 'Doğru. Yalnız atriyumları uyarır; AV ileti olmadığında uyarı ventriküle geçmez [[K8 C2 s. 1166]].' }
  ]);

  VERI.sorular['rs05b-3'] = soru(3, 'K8’e göre spontan dolaşım döndükten sonraki bakım ve nörolojik prognoz hakkında hangileri doğrudur?', '[[K8 C2 s. 1168, 1170, 1172, 1174]]', [
    { t: 'Arrestten 72 saat veya daha sonra pupilla ışık refleksinin yokluğu, kötü sonucu %0–1 yanlış pozitiflikle öngörür.', d: true, n: 'Doğru. Klinik muayene bulguları içinde en düşük yanlış pozitiflik oranı budur [[K8 C2 s. 1174]].' },
    { t: 'Beyin sıcaklığındaki her 1 °C düşüş serebral metabolizma hızını %6 azaltır.', d: true, n: 'Doğru. Hipoterminin koruyucu etkisinin bir bölümü bu azalmaya bağlanır [[K8 C2 s. 1170]].' },
    { t: 'Arrestten sonraki ilk 72 saatte görülen herhangi bir miyoklonus, kötü nörolojik sonucun güvenilir göstergesidir.', d: false, n: 'Yanlış. Bu anlamı yalnız 30 dakikadan uzun, sürekli status miyoklonus taşır [[K8 C2 s. 1174]].' },
    { t: 'RINSE çalışmasında hastane öncesi soğuk IV sıvı, SDGD sonrası ilk 24 saatte pulmoner ödem sıklığını artırmıştır.', d: true, n: 'Doğru. Sonucu da iyileştirmediği için hastane öncesi soğuk salin önerilmez [[K8 C2 s. 1172]].' },
    { t: 'Kardiyak neden düşünülen hastane dışı arrestte ST yükselmesi varsa, hasta komada olsa bile acil koroner anjiyografi önerilir.', d: true, n: 'Doğru. Karar bilinç durumuna bakılmaksızın verilir [[K8 C2 s. 1168]].' }
  ]);
})();
