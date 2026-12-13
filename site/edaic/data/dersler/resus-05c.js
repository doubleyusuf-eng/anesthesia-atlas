VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs05c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const satir = (ad, ...h) => `<tr><th scope="row">${ad}</th>${h.map((x) => `<td>${x}</td>`).join('')}</tr>`;

  const NAV = [
    ['neden', 'Çocuk neden farklı?'],
    ['tyd', 'İlk iki dakika'],
    ['basi', 'Göğüs basısı'],
    ['soluk', 'Soluk ve damar yolu'],
    ['arrest', 'Nabızsız arrest'],
    ['erc', 'ERC farkı'],
    ['bradi', 'Bradikardi'],
    ['taki', 'Taşikardi'],
    ['sonra', 'Dolaşım dönünce'],
    ['yabanci', 'Yabancı cisim'],
    ['suda', 'Suda boğulma'],
    ['olum', 'Açıklanamayan ölüm'],
    ['son', 'Ne zaman durmalı?'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/resus/05c'] = {
    grup: 'dersler',
    eyebrow: 'Resüsitasyon · Bölüm 5 · Ders 05c · Miller ek',
    baslik: 'Pediatrik resüsitasyon (TYD/İYD), yabancı cisim, suda boğulma ve ERC ALS/PLS kılavuz farkları',
    lede: `Bebek ve çocukta arrestin en sık nedeni asfiksidir. ${K8('1174')} Bu ders Miller’ın aktardığı AHA 2015 algoritmalarını izler. ${K8('1174–1179')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="rs05c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="rs05c-neden">
  <h2>Çocuk arresti neden farklı?</h2>
  <p class="intro">Çocukta arresti değerlendirirken önce asfiksiyi araştırın ve ventilasyona önem verin. ${K8('1174')}</p>
  ${sekil('sagkalim', 'Çocukların kaçı taburcu oluyor?', `Hastane dışı veriler ABD ve Kanada’daki 11 acil sistemden, 2005–2007. İki grafiğin yüzde ölçekleri farklıdır. Kesikli çizgi yalnız iki ölçümü bağlar. Cihazlar şematiktir. ${K8('1174')}`)}
  <p>Hastane dışı kardiyak arrestte (HDKA) sonuç erişkindeki kadar kötüdür; daha yeni veride bütün yaşlarda taburculuk %8,3’tür. ${K8('1174')} Hastane içi arrestte (HİKA) ise belirgin iyileşme vardır. ${K8('1174')} Bunda yüksek kaliteli KPR’nin ve arrest sonrası bakımın payı olabilir. ${K8('1174')}</p>
  <p>Uzun KPR her zaman boşuna değildir. ${K8('1174')} 35 dakikadan uzun KPR gören çocukların %12’si taburcu olmuş, yaşayanların %60’ında nörolojik sonuç iyi bulunmuştur. ${K8('1174')}</p>
  <p>Hayvan ve çocuk çalışmalarında asfiksi arrestinde solukla basıyı birleştirmek daha iyi sonuç vermiştir. ${K8('1174')} Eski A-B-C sırası (hava yolu, solunum, dolaşım) buna dayanıyordu. ${K8('1174')} AHA 2015, 2010’daki C-A-B sırasını (dolaşım, hava yolu, solunum) korur çünkü bası daha erken başlar, akımsız süre kısalır, her yaş için tek ve öğrenmesi kolay bir sıra olur. ${K8('1174')} Çocukta hangi sıranın sağkalımı artırdığını gösterecek veri yetersizdir. ${K8('1174')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-tyd">
  <h2>Temel yaşam desteği: yalnızsanız ilk iki dakika</h2>
  <p class="intro">İki soru yolu belirler: Kaç kurtarıcı var? Çocuk gözünüzün önünde mi aniden yığıldı? ${K8('1174–1176')}</p>
  ${sekil('tyd', 'Yardımı önce mi çağırırsınız, iki dakika sonra mı?', `AHA 2015 pediatrik temel yaşam desteği akışları. Organ ve OED çizimleri şematiktir. ${K8('1175–1176')}`)}
  <ul>
    <li><strong>Başlangıç:</strong> Olay yerini güvenli kılın, yanıtsızlığı saptayın, çevreden yardım isteyin. ${K8('1175–1176')} Solunuma ve nabza aynı anda, en çok 10 saniye bakın; yalnız iç çekme (gasping) solunum sayılmaz. ${K8('1175–1176')}</li>
    <li><strong>Solunum normal, nabız var:</strong> Yardım çağrılmadıysa çağırın, ekip gelene kadar çocuğu izleyin. ${K8('1175–1176')}</li>
    <li><strong>Nabız var, normal solunum yok:</strong> 3–5 saniyede bir soluk (12–20/dk) verin. ${K8('1175–1176')} TYD şemalarında bası ölçütü nabız ≤60/dk ve zayıf perfüzyondur. ${K8('1175–1176')} Yardım hâlâ çağrılmadıysa 2 dakika sonra çağırın. ${K8('1175–1176')} Nabza 2 dk arayla bakın ve nabız kaybolursa KPR’ye geçin. ${K8('1175–1176')}</li>
    <li><strong>Nabız yok, kollaps tanıksız, yalnızsınız:</strong> Önce 2 dakika KPR, sonra yardım. ${K8('1175')}</li>
    <li><strong>Nabız yok, ani ve tanıklı kollaps, yalnızsınız:</strong> Neden büyük olasılıkla kalptir, çoğu kez ventriküler fibrilasyon (VF). ${K8('1174–1176')} Önce yardım çağırın ve otomatik eksternal defibrilatörü (OED) bulun, sonra KPR’ye başlayın. ${K8('1174–1176')}</li>
    <li><strong>İki ya da daha çok kurtarıcı:</strong> Biri çocukla kalıp KPR’ye başlar; diğeri yardım çağırır, OED’yi ve ekipmanı getirir. ${K8('1176')}</li>
  </ul>
  <p>Hoparlöre alınmış cep telefonu tek kurtarıcının ikilemini azaltır: KPR’ye başlarken yardım da çağrılabilir. ${K8('1174')}</p>
  <p>OED gelir gelmez takın. ${K8('1175–1176')} Şok önerirse bir şok verip hemen 2 dakika KPR yapın; önermezse yine 2 dakika KPR yapın. ${K8('1175–1176')} Cihaz yeniden uyarana kadar sürdürün. ${K8('1175–1176')} İleri ekip devralınca ya da çocuk hareket edince durun. ${K8('1175–1176')}</p>
  <p><strong>Yalnız bası yeterli mi?</strong> Geniş bir gözlemsel çalışmada bası ile soluk birlikte verildiğinde taburculuk, yalnız basıdan ve hiç KPR yapılmamasından daha yüksekti. ${K8('1176')} Kurtarıcı soluk veremiyor ya da vermek istemiyorsa yalnız bası önerilir; primer kalp olayında etkilidir. ${K8('1176')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-basi">
  <h2>Göğüs basısında yer ve derinlik</h2>
  <p class="intro">Doğumdan ergenliğin başına kadar hedef derinlik, göğsün ön-arka çapının en az üçte biridir. ${K8('1175')}</p>
  ${sekil('el', 'Bebekte parmak, çocukta el', `Manken üzerinde bası yerini inceleyin. ${K8('1175')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Yaşa göre bası ${K8('1175')}</caption>
    <thead><tr><th scope="col">Yaş</th><th scope="col">Yer ve el</th><th scope="col">Derinlik</th></tr></thead>
    <tbody>
      ${satir('Bebek', 'Sternumda, meme çizgisinin hemen altında iki parmak', 'Ön-arka çapın en az 1/3’ü, yaklaşık 4 cm (1,5 inç)')}
      ${satir('Çocuk', 'Sternumun alt yarısında bir ya da iki el; ksifoide basmayın', 'Ön-arka çapın en az 1/3’ü, yaklaşık 5 cm (2 inç)')}
      ${satir('Erişkin boyutunda ergen', 'Erişkindeki gibi', 'En az 5 cm, en çok 6 cm')}
    </tbody></table></div>
  <p>Önerilen bası hızı her yaşta 100–120/dk’dır. ${K8('1175')} Kaliteyi beş şey belirler: yeterli hız, yeterli derinlik, göğsün tam geri kalkması, kesintinin en aza inmesi ve aşırı ventilasyondan kaçınmak. ${K8('1174')} Basıyı yapan kişi 2 dk arayla, yorulursa daha erken değişir. ${K8('1179')} Bebekte iki kurtarıcı tekniği ve iki parmak tekniğinin güncel seçenekleri <a href="#/dersler/resus/05a">Ders 05a</a>’dadır.</p>
  <p>Geri bildirim cihazları hız ve derinliği düzeltmeye yardım eder. ${K8('1175')} ETCO₂ bası kalitesini gösterebilir, ama çocukta tedaviyi yönlendirecek bir eşik belirlenmemiştir. ${K8('1175–1176')} İnvaziv arter izlemi zaten varsa KPR’yi kan basıncına göre ayarlamak makuldür. ${K8('1175–1176')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-soluk">
  <h2>İleri yaşam desteği: soluk ver, basıyı durdurma</h2>
  <p class="intro">Arresti sıklıkla asfiksi başlattığı için oksijenasyon ve ventilasyon çok önemlidir. ${K8('1177')} Yine de hava yolu işlemi basıyı uzun süre kesmemelidir. ${K8('1177')}</p>
  ${sekil('ritim', 'Tüp takılınca soluk ritmi nasıl değişir?', `Oranlar ve aralıklar kitaptandır. Göğüs hareketi, akciğer genişlemesi ve soluk için verilen ara şematiktir. ${K8('1175–1179')}`)}
  <ul>
    <li><strong>İleri hava yolu yokken:</strong> Tek kurtarıcı 30:2, iki kurtarıcı 15:2. ${K8('1175–1176')}</li>
    <li><strong>İleri hava yolu varken:</strong> Entübasyondan sonra metin, kesintisiz bası sırasında 6–8 sn’de bir soluk (8–10/dk) tarif eder. ${K8('1177')} Şekil 86.13’te ise 6 sn’de bir soluk (10/dk) gösterilir. ${K8('1179')}</li>
    <li><strong>Seçenek:</strong> Endotrakeal tüp ya da supraglottik araç. ${K8('1179')} Yerini CO₂ ve iki yanlı solunum sesiyle doğrulayın. ${K8('1177')} Tüpü dalga biçimli kapnografi ya da kapnometriyle izlemeyi sürdürün. ${K8('1179')}</li>
    <li><strong>Acil entübasyon öncesi:</strong> Atropin 0,02 mg/kg düşünülebilir. ${K8('1180')}</li>
  </ul>
  <p>Ağır hasta çocukta damar bulmak zordur. ${K8('1177')} İntraosseöz (IO) ve intravenöz (IV) yolda dolaşımdaki ilaç düzeyi eşdeğerdir; bütün resüsitasyon ilaçları ve kan ürünleri IO verilebilir. ${K8('1177')} Kemik iliği akıma direnç gösterdiği için sıvıyı basınçla verin. ${K8('1177')} İğnenin yeri ve doğrulanması <a href="#/dersler/resus/02b">Ders 02b</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-arrest">
  <h2>Nabızsız arrest: yol erişkindeki gibi, doz kiloya göre</h2>
  <p class="intro">Ritme göre ayrılan iki yol erişkindekine benzer; fark, şokun ve ilacın kiloya göre hesaplanmasıdır. ${K8('1177')} Başlangıç ilaç dozlarında çocuğun gerçek ağırlığını kullanın. ${K8('1177')}</p>
  ${sekil('arrest', 'Her iki dakikada bir aynı soru', `AHA 2015 pediatrik arrest algoritması. Monitör izleri şematiktir. Saat iki dakikalık KPR döngüsünü simgeler. ${K8('1179')}`)}
  <ul>
    <li><strong>İlk adım</strong> KPR’ye başlayın, oksijen verin, monitörü ve defibrilatörü bağlayın. ${K8('1179')}</li>
    <li><strong>VF/nabızsız ventriküler taşikardi (VT):</strong> Şok → 2 dk KPR, IO/IV yol → şok → 2 dk KPR, adrenalin, ileri hava yolunu düşünün → şok → 2 dk KPR, amiodaron ya da lidokain. ${K8('1179')}</li>
    <li><strong>Asistoli/nabızsız elektriksel aktivite (NEA):</strong> 2 dk KPR, IO/IV yol, adrenalin; ileri hava yolunu düşünün. ${K8('1179')} Sonraki döngüde nedeni tedavi edin. ${K8('1179')} Ritim şoklanabilir hale gelirse Şekil 86.13’ün 5 veya 7. basamağına geçin. ${K8('1179')}</li>
    <li><strong>Organize ritim:</strong> Nabza bakın. ${K8('1179')} Nabız ve kan basıncının dönmesi ya da arter hattında kendiliğinden basınç dalgası, spontan dolaşımın geri dönüşünü (SDGD) gösterir. ${K8('1179')}</li>
  </ul>
  ${sekil('doz', 'Bu çocuk kaç kilo?', `Kilogram başına doz ağırlıkla çarpılır. Cihazlar şematiktir. Enjektörün doluluğu IV/IO adrenalin hacmiyle orantılıdır. ${K8('1176')} ${K8('1179')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Arrestte şok ve ilaç ${K8('1179')}</caption>
    <thead><tr><th scope="col">Tedavi</th><th scope="col">Doz</th><th scope="col">Yineleme ve sınır</th></tr></thead>
    <tbody>
      ${satir('Defibrilasyon', 'İlk şok 2 J/kg, ikinci 4 J/kg', 'Sonrakiler ≥4 J/kg; 10 J/kg’yi ya da erişkin dozunu aşmayın')}
      ${satir('Adrenalin, IO/IV', '0,01 mg/kg = 0,1 mL/kg (1:10.000)', '3–5 dakikada bir')}
      ${satir('Adrenalin, trakeal', '0,1 mg/kg = 0,1 mL/kg (1:1000)', 'IO/IV yol yoksa ve tüp yerindeyse')}
      ${satir('Amiodaron, IO/IV', '5 mg/kg bolus', 'Dirençli VF/nabızsız VT’de iki kez yinelenebilir')}
      ${satir('Lidokain, IO/IV', '1 mg/kg yükleme; 20–50 µg/kg/dk infüzyon', 'İnfüzyon ilk bolustan 15 dakikadan geç başladıysa bolusu yineleyin')}
    </tbody></table></div>
  <div class="note warn"><b>Aynı hacim, on kat doz.</b> IV ve trakeal adrenalinin ikisi de 0,1 mL/kg’dir. ${K8('1177')} Doz farkını yalnız ampulün derişimi yaratır: 1:10.000 ya da 1:1000. ${K8('1177')} ${K8('1179')}</div>
  <p><strong>Rutin verilmeyenler:</strong> Sodyum bikarbonat ve kalsiyum. ${K8('1178')} ${K8('1180')} Kalsiyumun yeri bilinen hipokalsemi, kalsiyum kanal blokeri doz aşımı, hipermagnezemi ya da hiperkalemidir. ${K8('1178')}</p>
  <p><strong>Hangi defibrilatör?</strong> Bebekte eğitimli kişi manuel cihazı yeğler. ${K8('1176')} Sekiz yaşın altında pediatrik pedli ve doz azaltıcılı OED tercih edilir. ${K8('1176')} İkisi de yoksa erişkin OED’sini duraksamadan takın. ${K8('1176')} Pediatrik pedler ön-arka yerleştirilir. ${K8('1176')}</p>
  <p><strong>Geri döndürülebilir nedenler:</strong> hipovolemi, hipoksi, asidoz, hipoglisemi, hipo- ve hiperkalemi, hipotermi; tansiyon pnömotoraks, tamponad, toksin, pulmoner ve koroner tromboz. ${K8('1179')}</p>
  <p><strong>EKPR</strong> (ekstrakorporeal membran oksijenasyonu, yani ECMO ile KPR), ECMO protokolü, deneyimi ve ekipmanı olan merkezde, hastane içinde arrest olan kalp hastası çocukta düşünülebilir. ${K8('1180')} Gözlemsel kayıtlarda cerrahi kalp hastalarında sağkalım artmıştır; sonuç kalp hastası olmayanlardan iyidir. ${K8('1180')} Altta yatan kalp hastalığı olan çocukta, yoğun bakımda 50 dakikadan uzun KPR’den sonra başlatılan EKPR ile bile uzun dönem sağkalım bildirilmiştir. ${K8('1180')} Yöntem <a href="#/dersler/resus/05a">Ders 05a</a>’dadır.</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-erc">
  <h2>Avrupa’da neyi farklı yaparsınız?</h2>
  <p class="intro">Kitap AHA 2015’i anlatır: KPR basıyla başlar, ilk şok 2 J/kg’dir, adrenalin ikinci şoktan sonraki döngüde verilir. ${K8('1174')} ${K8('1179')} </p>
  ${sekil('erc', 'Şok ve ilaç sırası nasıl değişiyor?', `AHA 2015 için olay sırası gösterilmiştir. EKG ve cihazlar şematiktir, süreler ölçekli değildir. ${K8('1174–1179')} ERC bilgileri aşağıdaki kılavuz notundan alınmıştır.`)}
  <div class="note plain"><b>Atlas notu · ERC pediatrik ileri yaşam desteği (PLS).</b> Kitap basıyla başlar ve şoku 2 J/kg’den 4 J/kg’ye çıkarır, Avrupa Resüsitasyon Konseyi (ERC) ise pediatrik yaşam desteği eğitimi almış kurtarıcıya 5 başlangıç soluğu, 15:2 ve ilk şoktan itibaren 4 J/kg önerir. Şoklanabilir ritimde ERC adrenalin 10 µg/kg ile amiodaron 5 mg/kg’yi üçüncü şoktan sonra, şoklanamaz ritimde adrenalini olabildiğince erken verir.</div>
  <div class="note plain"><b>Atlas notu · Erişkin ileri yaşam desteği (ALS).</b> Kitaptaki pediatrik algoritmada adrenalin ikinci şoku izlerken <a href="#/dersler/literatur/01">ERC 2025 erişkin ALS algoritmasında</a> şoklanabilir ritimde adrenalin ve amiodaron üçüncü şoku izler.</div>
</section>

<section class="wrap blk ders-sec" id="rs05c-bradi">
  <h2>Bradikardi: önce oksijen, sonra ilaç</h2>
  <p class="intro">Nabızlı bradikardi şemasında oksijen ve ventilasyona rağmen kalp hızı 60/dk’nın altında ve perfüzyon kötüyse, nabız olsa bile KPR’ye başlayın. ${K8('1177')}</p>
  ${sekil('bradi', 'Nabız var ama yetmiyor', `AHA 2015 nabızlı bradikardi algoritması. EKG, kalp hareketi ve damar akımı şematiktir. Nabız kaybı seçeneği organize elektriksel aktivite örneğini gösterir. ${K8('1177')}`)}
  <p>Önce nedeni arayın, hava yolunu açın, gerekirse solutun ve oksijen verin. ${K8('1177')} Ritim, kan basıncı ve oksimetreyi izleyin, IO/IV yol açın. ${K8('1177')} 12 derivasyonlu EKG tedaviyi geciktirmemelidir. ${K8('1177')} Arrest öncesi ritme hızlı girişim, hipoksik arresti önleyebilir. ${K8('1177')}</p>
  <ul>
    <li><strong>Kötüleşme ölçütleri:</strong> hipotansiyon, akut bilinç değişikliği, şok bulguları. ${K8('1177')} Yoksa destekleyin, oksijen verin, izleyin, uzman görüşü düşünün. ${K8('1177')}</li>
    <li><strong>Adrenalin:</strong> Bradikardi sürüyorsa arrestteki dozla, 3–5 dk arayla verin. ${K8('1177')} Nabız kaybolursa arrest algoritmasına geçin. ${K8('1177')}</li>
    <li><strong>Atropin:</strong> Yalnız artmış vagal tonus ya da primer AV blokta. ${K8('1177')} 0,02 mg/kg IO/IV; en az 0,1 mg, tek dozda en çok 0,5 mg; bir kez yinelenebilir. ${K8('1177')}</li>
    <li><strong>Pacing:</strong> Transtorasik ya da transvenöz düşünün. ${K8('1177')} Tam kalp bloğu veya sinüs düğümü hastalığı önlemlere ve ilaca yanıt vermiyorsa, özellikle doğumsal ya da edinsel kalp hastalığında, acil transkutan pacing hayat kurtarabilir. ${K8('1177–1178')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs05c-taki">
  <h2>Taşikardi: sinüs mü, SVT mi, VT mi?</h2>
  <p class="intro">Çocukta QRS sınırı 0,09 saniyedir. ${K8('1178')} Dar QRS’de hızın kendisi, P dalgası ve R-R değişkenliği sinüs taşikardisini supraventriküler taşikardiden (SVT) ayırır. ${K8('1178')}</p>
  ${sekil('taki', 'Hızı, yaşı ve QRS’yi değiştirin', `EKG biçimi, büyütülmüş kompleks ve kalp hareketi şematiktir. Hız ve QRS sınırları kitaptandır. ${K8('1178')}`)}
  <p>Önce nedeni arayın, hava yolunu açın, oksijen verin ve gerekirse solunumu destekleyin. ${K8('1178')} Ritmi, kan basıncını ve oksimetreyi izleyip IO/IV erişim sağlayın. ${K8('1178')} Tedaviyi geciktirmeden mümkünse 12 derivasyonlu EKG çekin, aksi halde monitörden ritmi değerlendirin. ${K8('1178')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Dar QRS (≤0,09 sn) ${K8('1178')}</caption>
    <thead><tr><th scope="col">Bulgu</th><th scope="col">Sinüs taşikardisi</th><th scope="col">SVT</th></tr></thead>
    <tbody>
      ${satir('Öykü', 'Bilinen bir nedenle uyumlu', 'Belirsiz, özgül değil; ani hız değişiklikleri')}
      ${satir('P dalgası', 'Var, normal', 'Yok ya da anormal')}
      ${satir('Değişkenlik', 'R-R değişir, PR sabit', 'Hız değişmez')}
      ${satir('Bebekte hız', 'Genellikle &lt;220/dk', 'Genellikle ≥220/dk')}
      ${satir('Çocukta hız', 'Genellikle &lt;180/dk', 'Genellikle ≥180/dk')}
      ${satir('İlk iş', 'Nedeni bulup tedavi edin', 'Vagal manevra, sonra adenozin')}
    </tbody></table></div>
  <h3>SVT</h3>
  <ol>
    <li><strong>Vagal manevra:</strong> İlk denenir; hasta stabil değilse ya da kardiyoversiyonu geciktirecekse atlanır. ${K8('1178')}</li>
    <li><strong>Adenozin, hızlı IO/IV bolus:</strong> 0,1 mg/kg (en çok 6 mg), etkisizse 0,2 mg/kg (en çok 12 mg). ${K8('1178')}</li>
    <li><strong>Senkronize kardiyoversiyon:</strong> Hasta stabil değilse, damar yolu yoksa ya da adenozin etkisizse. ${K8('1178')} 0,5–1 J/kg, yetmezse 2 J/kg. ${K8('1178')} Gerekirse sedasyon verin, ama şoku bekletmeyin. ${K8('1178')}</li>
    <li><strong>Vagal manevra, adenozin veya kardiyoversiyona yanıtsız SVT:</strong> IO/IV amiodaron 5 mg/kg (20–60 dakikada) ya da IO/IV prokainamid 15 mg/kg (30–60 dakikada) düşünülebilir. ${K8('1178')} Hasta stabilse önce uzmana danışın; ikisini rutin olarak birlikte vermeyin. ${K8('1178')}</li>
  </ol>
  <div class="note warn"><b>Verapamil.</b> Büyük çocukta 0,1–0,3 mg/kg SVT’yi sonlandırabilir. ${K8('1178')} Bebekte uzman görüşü olmadan vermeyin: miyokart depresyonu, hipotansiyon ve arrest yapabilir. ${K8('1178')}</div>
  <h3>Geniş QRS (&gt;0,09 sn): olası VT</h3>
  <p>Hipotansiyon, bilinç değişikliği ya da şok varsa aynı enerjilerle senkronize kardiyoversiyon uygulayın. ${K8('1178')} Hasta stabil, ritim düzenli ve QRS monomorfikse adenozin düşünün; ardından uzman görüşüyle amiodaron ya da prokainamid. ${K8('1178')} Elektriksel kardiyoversiyon seçilirse önce sedasyon verin. ${K8('1178')} Erişkindeki yaklaşım <a href="#/dersler/resus/05b">Ders 05b</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-sonra">
  <h2>Dolaşım dönünce: ateşe ve hipotansiyona izin vermeyin</h2>
  <p class="intro">HDKA’dan sonra komada kalan çocuk için iki sıcaklık planı vardır; ikisi de 5 gün sürer. ${K8('1180')}</p>
  ${sekil('isi', 'Beş günün iki planı', `Bantlar hedef aralıkları gösterir. Geçiş, cihaz ve termometre şematiktir. Nokta seçilen günün hedef bandını işaretler. ${K8('1180')}`)}
  <ul>
    <li><strong>Sürekli normotermi:</strong> 5 gün 36–37,5 °C. ${K8('1180')}</li>
    <li><strong>Hipotermi, sonra normotermi:</strong> 2 gün 32–34 °C, ardından 3 gün normotermi. ${K8('1180')}</li>
    <li><strong>Ateş (≥38 °C):</strong> Antipiretik ve soğutma cihazıyla agresif tedavi edin. ${K8('1180')}</li>
    <li><strong>Kan basıncı:</strong> Arrest sonrası miyokart disfonksiyonu ve vasküler instabilite yaygındır. ${K8('1180')} IV sıvı ve/veya inotrop ve vazoaktif ilaçlarla sistolik basıncı yaşa göre 5. persentilin üzerinde tutun; olanak varsa arter basıncını sürekli izleyin. ${K8('1180')}</li>
  </ul>
  <h3>Arrest sonrası sendrom · genel yaklaşım</h3>
  <p>İlk kez 1970’lerde Negovski’nin ekibi tanımladı. ${K8('1182')} Üç parçası vardır: miyokart disfonksiyonu, nörolojik hasar ve reperfüzyonun sistemik etkileri. ${K8('1182')} Özel merkezde erken bakımın amacı dolaşım ve solunumu düzeltmek, reperfüzyon yanıtını sınırlamak, beyin hasarını ve sistemik komplikasyonları önlemektir. ${K8('1182')} Erişkinde acil anjiyografi, komada en az 24 sa boyunca 32–36 °C hedefi, ardından ateş kontrolü ve SDGD veya sıcaklık tedavisinin bitiminden 72 sa sonra prognoz değerlendirmesi için <a href="#/dersler/resus/05b">Ders 05b</a>’ye bakın. ${K8('1182')}</p>
  <ul>
    <li><strong>Get With The Guidelines–Resuscitation kayıtlarından türetilen GO-FAR skoru</strong> hastaların %28,3’ünü iyi sonuç olasılığı düşük veya çok düşük (&lt;%2) grupta tanımlamıştır. ${K8('1182')}</li>
    <li><strong>Nöbeti kontrol edin,</strong> ama nöroprotektif diye tiyopental, magnezyum ya da kalsiyum kanal blokerini rutin vermeyin; yararları kanıtlanmamıştır. ${K8('1182')}</li>
    <li><strong>Araştırma aşamasında:</strong> EKPR sırasında adenozin A₂A reseptör agonistleri iskemi ve reperfüzyon hasarını sınırlayabilir. ${K8('1182')} Lenfosit, makrofaj, monosit, trombosit ve nötrofillerin baskılanması inflamatuvar mediyatörleri, endotelde adezyon molekülü ifadesini ve hücrelerin dokuya geçişini azaltabilir. ${K8('1182')}</li>
    <li><strong>İnhale nitrik oksit</strong> lipopolisakkaritle hipotansiyon oluşturulan domuz arrest modelinde pulmoner vazodilatasyonla hemodinamiyi ve kısa dönem sağkalımı düzeltti. ${K8('1182')} Rutin kullanım için kanıt yetersizdir. ${K8('1182')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs05c-yabanci">
  <h2>Yabancı cisim: ses varsa bekle, ses yoksa davran</h2>
  <p class="intro">Çocuk öksürebiliyor ya da ses çıkarabiliyorsa yakından izleyin, müdahale etmeyin. ${K8('1180')}</p>
  ${sekil('yabanci', 'Cisim nerede, çocuk ne yapıyor?', `Hava yolu, laringoskopi görünümü, cismin hareketi ve hava akımı şematiktir. Bronş seçimi temsilidir. ${K8('1180')}`)}
  <p>Yabancı cisim aspirasyonu her yaşta görülür; çoğunluk 4 yaşın altındadır, sıklık birinci ve ikinci yaşlarda doruğa çıkar. ${K8('1180')} Bebekte en sık etken sıvı, çocukta balon ve yiyecek gibi küçük nesnelerdir. ${K8('1180')} Bulgular cismin yerine ve tıkanmanın derecesine bağlıdır; cisim yer değiştirirse tablo da değişir. ${K8('1180')}</p>
  <ol>
    <li><strong>Boğulan ama yanıt veren çocuk:</strong> Tıkanıklık açılana kadar karından itme (Heimlich) ya da sırta vuru. ${K8('1180')}</li>
    <li><strong>Yanıtsızlaşırsa:</strong> 30 bası ile KPR’ye başlayın, hava yoluna bakın, iki soluk deneyin. ${K8('1180')} Açılmadıysa döngüyü yineleyin. ${K8('1180')}</li>
    <li><strong>Laringoskopide cisim ses tellerinin üstündeyse:</strong> Magill forsepsle çıkarmayı deneyin. ${K8('1180')}</li>
    <li><strong>Ses tellerinin altındaysa:</strong> Daha distale itmeyi denemek makuldür. ${K8('1180')} Siz ileri hava yolunu hazırlarken oksijenasyon ve ventilasyona olanak verebilir. ${K8('1180')}</li>
  </ol>
  <div class="note plain"><b>Atlas notu.</b> Kitap karından itme ile sırta vuruyu yaş ayırmadan sayar; ERC etkisiz öksürükte 5 sırt vuruşu ile 5 itmeyi dönüşümlü uygular. Bir yaşın altında karın organları yaralanabileceği için itme karından değil göğüsten yapılır.</div>
  <p>Manevranın tekniği ve komplikasyonları <a href="#/dersler/resus/02a">Ders 02a</a>’da, bronkoskopi için anestezi <a href="#/dersler/klinik/19d">Klinik 19d</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-suda">
  <h2>Suda boğulma: eksik olan oksijendir</h2>
  <p class="intro">Suda boğulmada ilk olay genellikle solunum durmasıdır; oksijen ve ventilasyonu olabilecek en erken anda sağlayın. ${K8('1180')}</p>
  ${sekil('suda', 'Su kenarında ilk dakikalar', `Sahne temsilidir. ${K8('1180')}`)}
  <ul>
    <li><strong>Tek kurtarıcı:</strong> Yardım çağırmadan önce 2 dakika 30:2 KPR. ${K8('1180')} <strong>İki ya da daha çok kurtarıcı:</strong> Yardım hemen çağrılır. ${K8('1180')}</li>
    <li><strong>Heimlich yapmayın:</strong> Yararı yoktur; entübasyonu geciktirebilir, mide aspirasyonunu artırabilir. ${K8('1180')}</li>
    <li><strong>Kaflı tüpü tercih edin:</strong> Su altında kalmaya bağlı akciğer hasarı kompliyansı düşürür. ${K8('1180')}</li>
    <li><strong>Daha iyi prognozla ilişkili:</strong> kısa su altı süresi, tatlı su yerine tuzlu su ve sudan çıkarılma ile KPR başlangıcı arasındaki sürenin kısalığı. ${K8('1180')}</li>
  </ul>
  <p>Suda boğulma ABD’de yılda yaklaşık 1100 çocuğun ölümüne yol açar; dünyada da çocuk ve ergen ölümlerinin önde gelen nedenlerindendir. ${K8('1180')} Suda boğulmaya bağlı arrestten sağ çıkanlarda sonuçlar diğer solunumsal nedenlere göre genellikle daha iyidir. ${K8('1180')}</p>
  <p>Gençlerde iyileşme öngörülemez; ilk değerlendirmeyle prognoz biçmeyin. ${K8('1180')} SDGD’ye ya da acil servise varana kadar agresif resüsitasyonu sürdürün. ${K8('1180')} Acil serviste ECMO gibi seçenekler düşünülebilir. ${K8('1180')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-olum">
  <h2>Açıklanamayan ani ölümde aileyi araştırın</h2>
  <p class="intro">Açıklanamayan ani ölümün kardiyak nedeni genellikle iyon kanalı bozukluğuna bağlı aritmidir. ${K8('1180')} Bu genetik bozukluk geleneksel otopside görülmez. ${K8('1180')}</p>
  ${sekil('soy', 'Kime genetik analiz?', `Soyağacı ve iyon kanalı şematiktir. Renkli simgeler incelemeye alınan akrabaları gösterir. Oranlar otopsi verileridir. ${K8('1180–1181')}`)}
  <p>Kanalopati, ani kalp ölümünden sonra yapılan otopsilerde bebek ve çocukların %2–10’unda, genç erişkinlerin %14–20’sinde bulunur. ${K8('1180')} Beklenmedik biçimde ölen küçük çocuğun birinci ve ikinci derece akrabalarına, tanı konmamış kanalopati için genetik analiz yapılmalıdır. ${K8('1180–1181')}</p>
  <p><strong>Kalp dışı nedenler:</strong> epilepsi, solunum arrestine götüren üst solunum yolu tıkanıklığı (enfeksiyöz ya da değil), febril nöbet, enfeksiyon, metabolik bozukluk ve hipokampal patoloji. ${K8('1181')} Kardiyak sendrom örnekleri için <a href="#/dersler/klinik/37a">Klinik 37a</a>’ya bakın.</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-son">
  <h2>Ne zaman durmalı? Tek bir ölçüt yok</h2>
  <p class="intro">Hiçbir bulgu KPR’yi bitirme ya da sürdürme kararını tek başına verdirecek kadar güvenilir değildir; AHA 2015 birden çok değişkeni birlikte değerlendirmeyi önerir. ${K8('1181')}</p>
  ${sekil('eeg', 'İlk 7 günde EEG ne söyler?', `Elektrotların konumu, izler ve uyaran yanıtı şematiktir. ${K8('1181')}`)}
  <ul>
    <li><strong>Sonuçla ilişkili, ama tek başına yetersiz:</strong> SDGD sonrası hipotansiyon, serum nörolojik belirteçleri, serum laktatı. ${K8('1181')}</li>
    <li><strong>EEG:</strong> İki küçük çalışmaya dayanır; ilk 7 günde düşünülebilir, asla tek ölçüt olamaz. ${K8('1181')}</li>
    <li><strong>Uzatmayı düşünün:</strong> Yineleyen ya da dirençli VF/VT’de, özellikle neden geri döndürülebilir görünüyor ve ECMO desteği varsa. ${K8('1181')}</li>
  </ul>
  <h3>Bölümün sonunda hangi yöntemler araştırılıyor?</h3>
  <p>Kitabın bu kısmı genel resüsitasyon araştırmalarına döner. ${K8('1181–1182')} Bası başlamadan geçen akımsız süre ve KPR sırasındaki düşük akım döneminde bası kalitesi, sağkalımı ve nörolojik sonucu etkiler. ${K8('1181')}</p>
  <p>VF’nin amplitüd spektral alanı (AMSA), bası artefaktını süzen yazılım, ivmeölçerli geri bildirim, EKPR’de hasta seçimi, kontrollü otomatik reperfüzyon (CARL) ve gecikmiş resüsitasyon için acil koruma (EPR) <a href="#/dersler/resus/05a">Ders 05a</a>’da ele alınır. ${K8('1181–1182')}</p>
  <ul>
    <li><strong>Şok zamanlaması.</strong> Ritim analizi için durmak sonraki basıların etkinliğini azaltır. ${K8('1181')} Domuzlarda KPR sırasında AMSA ile ETCO₂ arasında orta derecede pozitif ilişki bildirilmiştir. ${K8('1181')}</li>
    <li><strong>Geri bildirim.</strong> Kanıt kesin olmasa da olanak varsa dalga biçimli kantitatif kapnografi, arter basıncı ve santral venöz oksijen satürasyonu bası kalitesine ve vazopresör tedavisine yön verebilir. ${K8('1181')} KPR geri bildirim kartıyla da bası kalitesinde artış bildirilmiştir. ${K8('1181')}</li>
    <li><strong>Göğüs kompresyonuyla senkronize ventilasyon (GKSV).</strong> Yeniden programlanan basınç desteği, basıyı algılayıp anlık inspiratuvar basınç oluşturur (&gt;60 mbar). ${K8('1181')} Simülasyonda solunum parametreleri iyileşmiş, akciğeri zedeleyebilecek aşırı inspiratuvar basınçlar azalmıştır. ${K8('1181')} Domuz verisi Ders 05a’dadır.</li>
    <li><strong>EPR.</strong> Travmatik arrestte ilk çok merkezli klinik çalışmanın geliştirildiği bildirilmiştir. ${K8('1182')} Başarılı olursa ameliyatta durdurulamayan kanamaya bağlı arrestte de bir seçenek olabilir. ${K8('1182')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs05c-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Her önermeyi ayrı değerlendirin. Sorular Miller’ın aktardığı AHA 2015 algoritmalarını ve özel durumları kapsar. ${K8('1174–1181')}</p>
  <div data-viz="mtf" data-q="rs05c-1"></div>
  <div data-viz="mtf" data-q="rs05c-2"></div>
  <div data-viz="mtf" data-q="rs05c-3"></div>
</section>

<section class="wrap blk ders-sec" id="rs05c-p2">
  <h2>Part II · SOE 4 · Resüsitasyon ve acil tıp</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu · Havuzdan çıkarılan çocuk</h3>
    <p>Suda boğulmaya bağlı arrestte, ritim asistoliyse acil ekip olarak nasıl ilerlersiniz? ${K8('1179–1180')} Damar yolu ve ileri hava yolu henüz yoksa adımları açıklayın ve doz hesabını şeklin 15 kg örneğiyle gösterin. ${K8('1177–1179')}</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Nedeni söyleyin:</strong> Bu büyük olasılıkla asfiksi arrestidir. ${K8('1180')} Yalnız bası yetmez; oksijen ve ventilasyon önceliklidir. ${K8('1180')}</li>
    <li><strong>KPR:</strong> 100–120/dk, göğsün en az üçte biri (yaklaşık 5 cm). ${K8('1175')} İki kurtarıcıyla 15:2; aşırı ventilasyondan kaçınırım. ${K8('1179')}</li>
    <li><strong>Hava yolu:</strong> Basıyı uzun kesmeden kaflı tüp takar, kapnografiyle doğrularım. ${K8('1179–1180')} Sonra kesintisiz bası ve 6 saniyede bir soluk veririm. ${K8('1179')} Heimlich uygulamam. ${K8('1180')}</li>
    <li><strong>Erişim ve adrenalin:</strong> Asistolide şok vermem. ${K8('1179')} IV gecikirse IO açarım. ${K8('1177')} 15 kg için adrenalin dozu 0,01 mg/kg × 15 kg = 0,15 mg = 1,5 mL (1:10.000) olup 3–5 dk arayla yinelenir. ${K8('1179')}</li>
    <li><strong>Ritim 2 dakikada bir:</strong> VF çıkarsa ilk şok 2 J/kg = 30 J, ikinci 4 J/kg = 60 J. ${K8('1179')}</li>
    <li><strong>Geri döndürülebilir nedenler:</strong> Hipoksi ve hipotermiden başlayarak listeyi tararım. ${K8('1179')}</li>
    <li><strong>Dolaşım dönerse:</strong> Sistolik basıncı 5. persentilin üzerinde tutar, ateşi önlerim; komada kalırsa iki sıcaklık planından birini uygularım. ${K8('1180')}</li>
    <li><strong>Prognoz:</strong> İlk başvuruda karar vermem; ECMO’yu düşünürüm. ${K8('1180')} Durma kararını tek bulguya dayandırmam. ${K8('1181')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> “Şok verilebilir mi?” sorusundan iki kol çıkarın. ${K8('1179')} İki kola 2 dk’lık KPR döngülerini ve adrenalin zamanını, dirençli VF/nabızsız VT koluna antiaritmiği ekleyin. ${K8('1179')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> Bu çocuk sahada yalnız bir kurtarıcıyla olsaydı yardım ne zaman çağrılırdı? ${K8('1180')} Çocuk önünüzde aniden yığılsaydı ne değişirdi? ${K8('1174–1175')} Bebekte SVT’ye neden verapamil vermezsiniz? ${K8('1178')} Ses tellerinin altındaki yabancı cisimde ne yaparsınız? ${K8('1180')} Oksijen ve ventilasyona rağmen nabzı 50/dk olan, perfüzyonu kötü bebekte bası yapar mısınız? ${K8('1177')} Arrestte kalsiyumu ne zaman verirsiniz? ${K8('1178')}</div>
</section>

<section class="wrap blk ders-sec" id="rs05c-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Çocuk arresti çoğunlukla asfiksidir: soluk ile bası birlikte verilir. ${K8('1174')} ${K8('1176')}</li>
    <li>Yalnız kurtarıcı, tanıksız kollapsta yardımı 2 dakika KPR’den sonra, ani tanıklı kollapsta hemen çağırır. ${K8('1175')}</li>
    <li>Bası 100–120/dk, derinlik ön-arka çapın en az üçte biri. ${K8('1175')} Tek kurtarıcı 30:2, iki kurtarıcı 15:2. ${K8('1175–1176')}</li>
    <li>Şok 2, sonra 4 J/kg; 10 J/kg ya da erişkin dozu aşılmaz. ${K8('1179')} Adrenalin 0,01 mg/kg, amiodaron 5 mg/kg, lidokain 1 mg/kg. ${K8('1179')}</li>
    <li>Oksijenasyon ve ventilasyona rağmen hız &lt;60/dk ve perfüzyon kötüyse nabız olsa da KPR. ${K8('1177')}</li>
    <li>SVT’yi düşündüren hız bebekte ≥220, çocukta ≥180/dk; adenozin 0,1, sonra 0,2 mg/kg. ${K8('1178')}</li>
    <li>Yabancı cisim ses tellerinin üstündeyse Magill, altındaysa distale itmeyi denemek düşünülebilir. ${K8('1180')} Suda boğulmada Heimlich yok. ${K8('1180')}</li>
    <li>Kanalopati için birinci ve ikinci derece akrabalar araştırılır; KPR’yi sonlandırma kararı tek ölçüte dayanmaz. ${K8('1180–1181')}</li>
  </ul>
  <div data-viz="tamam" data-modul="resus" data-bolum="05c"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/resus/05b">← Özel arrestler (opioid, akut inme), STEMI/aritmi yolakları ve 72. saat çoklu arrest sonrası nöroprognoz</a>
    <a href="#/dersler/resus/06a">Sonraki: Yanık patofizyolojisi, inhalasyon/bronkoskopi, Lund–Browder/sıvı hedefleri ve özel yanıklar (elektrik, HF asit, SJS/TEN) →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Resüsitasyon', onermeler });

  VERI.sorular['rs05c-1'] = soru(1, 'AHA 2015 pediatrik temel yaşam desteği hakkında:', 'K8 C2 B86 · Pediatrik TYD', [
    { t: 'Bebek ve çocukta kardiyak arrestin önde gelen nedeni primer kalp olayıdır.', d: false, n: 'Yanlış. Asfiksi, primer kardiyak olaydan çok daha yaygındır [[K8 C2 s. 1174]].' },
    { t: 'Tanıksız yığılmış, nabızsız çocukta telefonu olmayan tek kurtarıcı, yardım çağırmak için ayrılmadan önce 2 dakika KPR yapar.', d: true, n: 'Doğru. Ani tanıklı kollapsta ise önce yardım çağrılır ve OED aranır [[K8 C2 s. 1175]].' },
    { t: 'İleri hava yolu yokken iki kurtarıcı 30:2 oranını kullanır.', d: false, n: 'Yanlış. İkinci kurtarıcı gelince oran 15:2 olur; 30:2 tek kurtarıcı içindir [[K8 C2 s. 1175–1176]].' },
    { t: 'Bebekte önerilen bası derinliği yaklaşık 2 cm’dir.', d: false, n: 'Yanlış. Ön-arka çapın en az üçte biri, bebekte yaklaşık 4 cm’dir [[K8 C2 s. 1175]].' },
    { t: 'Nabzı olan ama normal solumayan çocuğa 3–5 saniyede bir soluk verilir.', d: true, n: 'Doğru. Bu, dakikada 12–20 soluktur; nabız 2 dakikada bir denetlenir [[K8 C2 s. 1175–1176]].' }
  ]);

  VERI.sorular['rs05c-2'] = soru(2, 'AHA 2015 pediatrik ileri yaşam desteğinde dozlar ve aritmiler hakkında:', 'K8 C2 B86 · Pediatrik İYD', [
    { t: 'VF’de ilk şok 2 J/kg, ikinci şok 4 J/kg’dir.', d: true, n: 'Doğru. Sonraki şoklar en az 4 J/kg’dir; 10 J/kg ya da erişkin dozu aşılmaz [[K8 C2 s. 1179]].' },
    { t: 'Trakeal adrenalin dozu 0,1 mg/kg’dir; intravenöz dozun on katıdır.', d: true, n: 'Doğru. IO/IV doz 0,01 mg/kg’dir; trakeal yol yalnız IO/IV erişim yoksa kullanılır [[K8 C2 s. 1179]].' },
    { t: 'Dar QRS’li taşikardisi olan bebekte sabit 220/dk hız ve P dalgasının yokluğu SVT’yi düşündürür.', d: true, n: 'Doğru. Bebekte SVT hızı genellikle 220/dk ya da üzerindedir; hız değişmez, P dalgası yok ya da anormaldir [[K8 C2 s. 1178]].' },
    { t: 'Bebekte SVT için verapamil, uzman görüşü gerekmeden ilk seçenek olarak verilir.', d: false, n: 'Yanlış. Miyokart depresyonu, hipotansiyon ve arrest yapabileceği için uzman görüşü olmadan bebekte kullanılmaz [[K8 C2 s. 1178]].' },
    { t: 'Oksijenasyon ve ventilasyona rağmen kalp hızı 50/dk olan ve perfüzyonu kötü çocukta, nabız alınsa da KPR’ye başlanır.', d: true, n: 'Doğru. Eşik, kötü perfüzyonla birlikte 60/dk’nın altıdır [[K8 C2 s. 1177]].' }
  ]);

  VERI.sorular['rs05c-3'] = soru(3, 'Yabancı cisim, suda boğulma ve çocukta arrest sonrası dönem hakkında:', 'K8 C2 B86 · Özel durumlar', [
    { t: 'Öksürebilen ve ses çıkarabilen çocukta yabancı cisim için hemen karından itme yapılır.', d: false, n: 'Yanlış. Bu çocuk yakından izlenir, müdahale edilmez [[K8 C2 s. 1180]].' },
    { t: 'Laringoskopide ses tellerinin üstünde görülen cismi distale itmek ilk seçenektir.', d: false, n: 'Yanlış. Tellerin üstündeki cisim Magill forsepsiyle çıkarılmaya çalışılır [[K8 C2 s. 1180]].' },
    { t: 'Suda boğulan çocukta KPR’den önce akciğerdeki suyu çıkarmak için Heimlich manevrası önerilir.', d: false, n: 'Yanlış. Yararı yoktur; entübasyonu geciktirebilir ve mide aspirasyonu olasılığını artırabilir [[K8 C2 s. 1180]].' },
    { t: 'HDKA’dan sonra komada kalan çocukta 5 gün sürekli normotermi (36–37,5 °C) kabul edilen bir seçenektir.', d: true, n: 'Doğru. Diğer seçenek 2 gün 32–34 °C, ardından 3 gün normotermidir [[K8 C2 s. 1180]].' },
    { t: 'Arrestten sonraki ilk 7 günde izoelektrik EEG, tek başına tedaviyi sonlandırmak için yeterlidir.', d: false, n: 'Yanlış. Kötü nörolojik sonuçla ilişkilidir, ama EEG hiçbir zaman tek ölçüt olamaz [[K8 C2 s. 1181]].' }
  ]);
})();
