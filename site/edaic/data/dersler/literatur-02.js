VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const L02 = (s) => `[[L02 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="lt02_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const oneri = (n, ad, duzey, icerik) =>
    `<div class="card lt02-oneri" id="lt02-oneri-${n}"><h3>Öneri grubu ${n} · ${ad}</h3><small>${duzey}</small>${icerik}</div>`;

  const NAV = [
    ['kunye', 'Künye ve farklar'],
    ['tani', 'ROSC anı ve tanı'],
    ['hemodinami', 'KAG, OAB ve steroid'],
    ['sicaklik', 'Sıcaklık, nöbet, YBÜ'],
    ['prognoz', 'Multimodal prognoz'],
    ['uzun', 'Rehab, genetik, bağış'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/literatur/02'] = {
    grup: 'dersler',
    eyebrow: 'Güncel literatür · ERC–ESICM · 2025',
    baslik: 'ERC–ESICM 2025: kardiyak arrest sonrası bakım',
    lede: `ERC ve ESICM’nin ortak 2025 Kardiyak Arrest Sonrası Bakım kılavuzu; STE-dışı olgularda erken tüm vücut BT ve gecikmiş anjiyografi yaklaşımını, >60–65 mmHg OAB ve 36–72 saat ≤37,5 °C ateş önlemeyi, olumlu belirteçli GKS-M <6 multimodal nöro-prognostikasyonu ve 3 aylık rehabilitasyon takibini tanımlar. ${L02('1–9')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="lt02-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="lt02-kunye">
  <h2>Kılavuz künyesi, yöntem ve 2021’den farkları</h2>
  <div class="card lt02-kunye">
    <h3>Kaynak künyesi ve kanıt değerlendirme yöntemi</h3>
    <p>Bu kılavuz Jerry P. Nolan, Claudio Sandroni ve Avrupa Resüsitasyon Konseyi (ERC) ile Avrupa Yoğun Bakım Tıbbı Derneği’nin (ESICM) 14 üyeli ortak Post-Resüsitasyon Bakım Yazım Grubu tarafından <em>Resuscitation</em> 215 (Suppl 1): 110809 ve <em>Intensive Care Medicine</em> dergilerinde eşzamanlı yayımlanmıştır; kalıcı ROSC sağlanan tüm erişkin hastaları kapsar (çocuklar ERC Pediatrik Yaşam Desteği kılavuzunda yer alır). ${L02('1–3')}</p>
    <p>Yöntem olarak yalnız GRADE metodolojisi kullanılan ILCOR 2025 CoSTR sistematik derlemeleri yeni/değiştirilmiş tedavi önerilerine dönüşmüş, öneri gücü (<strong>güçlü</strong> / <strong>zayıf</strong>) ve kanıt kesinliği (<strong>yüksek</strong> / <strong>orta</strong> / <strong>düşük</strong> / <strong>çok düşük</strong>) belirtilmiştir; ILCOR önerisi olmayan başlıklarda ise yazım grubunun oybirliği uzlaşısı ve <em>iyi uygulama beyanları</em> (good practice statements) esas alınmıştır. ${L02('2–4')}</p>
    <p><strong>2021’e göre ana değişiklikler (Tablo 1):</strong> (1) STE dışındaki olgularda tüm vücut BT önceliği ve yüksek oklüzyon şüphesi yoksa KAG’ın ertelenmesi; (2) koyu tenlerde SpO₂ yanılma ve hipotermide hipokapni uyarıları; (3) OAB hedefinin <strong>&gt;60–65 mmHg</strong> olarak belirlenmesi; (4) post-ROSC aritmi bölümü eklenmesi; (5) benign EEG’li miyoklonusta uyanma denemesi; (6) "hedefli sıcaklık" yerine <strong>sıcaklık kontrolü (≤37,5 °C ateş önleme)</strong> ve rutin NMB’den kaçınma; (7) nöro-prognostikasyona <strong>olumlu sonuç belirteçleri</strong>, BT/SSEP zamanlaması ve <strong>GKS-M &lt;6</strong> giriş eşiği; (8) yapılandırılmış YBÜ/3 aylık rehabilitasyon, ortak hayatta kalan desteği, açıklanamayan arrest tetkiki ve organ bağışı kayıtlaması. ${L02('3, 30')}</p>
  </div>

  <div class="card lt02-fark">
    <h3>Kitaptan farkı (Resüsitasyon 02c · K7/AHA 2020 vs ERC–ESICM 2025)</h3>
    <p>Arrest sonrası bakımın kitap temeli <a href="#/dersler/resus/02c">Resüsitasyon 02c</a> dersinde işlenmiştir; 2025 ERC–ESICM kılavuzunun kitaptan ayrıldığı beş temel nokta aşağıdadır:</p>
    <ul>
      <li><strong>32–36 °C aktif hipotermi yerine ≤37,5 °C ateş önleme:</strong> <a href="#/dersler/resus/02c">Resüsitasyon 02c</a> 2020 şemasına dayanarak ≥24 saat 32–36 °C aktif soğutma hedeflerken, 2025 kılavuzu (TTM2 sonrası) rutin hipotermi yerine <strong>36–72 saat boyunca ≤37,5 °C aktif ateş önleme</strong> önerir (kendiliğinden 32–36 °C’de olan hasta ısıtılmaz; hastane öncesi soğuk IV sıvının rutin kullanımına karşı güçlü öneri). ${L02('3, 7, 18')}</li>
      <li><strong>SpO₂, OAB ve koroner anjiyografi zamanlaması:</strong> Kitap SpO₂ %92–98 ve OAB &gt;65 mmHg verir; 2025 kılavuzu (BOX ve COACT/TOMAHAWK sonrası) <strong>SpO₂ %94–98</strong> (koyu ten uyarısı), <strong>OAB &gt;60–65 mmHg</strong>, STE yoksa acil değil <strong>geciktirilmiş KAG</strong> ve öncelikli <strong>tüm vücut BT</strong> önerir. ${L02('3–4, 6, 10–14')}</li>
      <li><strong>Prognostikasyon girişi (GKS-M &lt;6) ve 4 olumlu belirteç:</strong> Kitap yalnız beyin BT ve EEG izlemini genel olarak anar; ERC–ESICM 2025 2021’deki GKS-M ≤3 giriş eşiğini <strong>GKS-M &lt;6</strong>’ya genişletir ve ≥2 olumsuz belirtecin yanında ilk kez <strong>4 olumlu iyileşme belirtecini</strong> (GKS-M 4–5, sürekli normal EEG, NSE ≤17 µg/L, 2–7. gün MRG difüzyon yok) algoritmaya (Şek. 5) katar. ${L02('3, 8–9, 29–30')}</li>
      <li><strong>Rutin antibiyotik, steroid, nöbet profilaksisi ve NMB reddi:</strong> Kılavuz rutin profilaktik antibiyotik, rutin steroid, rutin nöbet profilaksisi, rutin post-ROSC antiaritmik ve sistematik NMB kullanımını önermez; benign EEG’li miyoklonusta uyanma denemesi tanımlar. ${L02('6–7, 15, 19')}</li>
      <li><strong>Rehabilitasyon, açıklanamayan arrest ve organ bağışı:</strong> Kitapta yer almayan YBÜ günlüğü/erken mobilizasyon, 3 ay içinde ortak hayatta kalanları da içeren takip, açıklanamayan arrestte genetik/KMR/Na⁺-kanal testi ve DBD/DCD organ bağışı zorunlu başlıklar olarak yer alır. ${L02('3, 8–9')}</li>
    </ul>
  </div>

  <ul>
    <li><strong>Dolaşım.</strong> Kalıcı ST yükselmesi veya yüksek oklüzyon şüphesinde acil KAG önceliklidir. OAB hedefi >60–65 mmHg’dır. ${L02('3–6')}</li>
    <li><strong>Yoğun bakım ve takip.</strong> Komada ateşi 36–72 saat önleyin. Prognozda olumlu ve olumsuz belirteçleri değerlendirin. Hasta ve yakınını taburculuktan sonraki üç ay içinde kontrole davet edin. ${L02('3, 7–9')}</li>
  </ul>
  ${sekil('yenilik', 'Parmak probunda güvenilir SpO₂ ölçümü', `Oksijeni titre etmeden önce ölçümün güvenilirliğini değerlendirin. ${L02('3–4')}`)}
</section>

<section class="wrap blk ders-sec" id="lt02-tani">
  <h2>ROSC sonrası acil değerlendirme, tanı stratejisi ve oksijen–ventilasyon</h2>
  <p class="intro">Post-kardiyak arrest sendromunda (PCAS) hipoksik–iskemik beyin hasarı (HIBI) ve sistemik iskemi–reperfüzyon yanıtı dört fazda gelişir; ROSC sağlanır sağlanmaz hava yolu, kontrollü oksijenasyon/normokapni ve altta yatan kardiyak vs non-kardiyak nedenin hızla saptanması ikincil beyin hasarını önler. ${L02('4–5, 10–11')}</p>

  <p>PCAS patofizyolojisinde akımsızlık (<em>no-flow</em>) evresinde serebral kan akımının durmasıyla ATP hızla tükenir, Na⁺/K⁺ pompaları çöker ve hücre içi kalsiyum birikir; ROSC sonrası reperfüzyonda ise glutamat salınımı, proteaz/fosfolipaz aktivasyonu, inflamatuvar sitokin fırtınası ve koagülasyon kaskadının tetiklenmesiyle ikincil nöronal ve çoklu organ hasarı gelişir. ${L02('10')} ILCOR bu süreci iskemik depolarizasyon, reperfüzyon repolarizasyonu, düzensizlik (disregülasyon) ve iyileşme/onarım olmak üzere dört örtüşen evreye ayırır; no-flow ve low-flow süresi uzadıkça PCAS şiddeti artar, hastane içi ölümlerin en sık nedeni HIBI olup geç ölümlerin çoğu multimodal kötü prognoz sonrası tedavi çekmeye (WLST) bağlıdır. ${L02('10')}</p>

  <ul>
    <li><strong>ROSC anında.</strong> Hava yolu ve ventilasyonu destekleyin. Entübasyonu dalga kapnografisiyle doğrulayın. EKG, damar yolu ve arter basıncı izlemiyle dolaşımı değerlendirin. ${L02('4–5')}</li>
    <li><strong>YBÜ’de.</strong> Ateşi ve hipotansiyonu önleyin. Ekokardiyografi, EEG ve klinik muayene ile tedaviyi yönlendirin. ${L02('5–7')}</li>
  </ul>
  ${sekil('tani', 'Arrest nedenini araştırırken KAG ve BT sırası', `Kalıcı ST yükselmesi veya yüksek akut koroner oklüzyon şüphesi acil KAG endikasyonudur. Seçtiğiniz olgunun izlediği dalı takip edin. ${L02('4–5, 10')}`)}

  ${oneri(1, 'Arrest nedeninin tanısı ve komplikasyonların taranması', 'ERC–ESICM Uzlaşısı · Hastaneye Varışta İlk 6 Saat BT Verisi', `<ul>
    <li><strong>ST yükselmesi veya yüksek koroner oklüzyon şüphesi:</strong> EKG’de belirgin ST yükselmesi veya başka yüksek koroner oklüzyon şüphesi (örn. hemodinamik ve/veya elektriksel instabilite) varsa acil koroner anjiyografiye öncelik verin; anjiyografi sorumlu lezyon göstermezse baş–pelvis BT (BT pulmoner anjiyografi [BTPA] dahil) çekin. ${L02('3–4, 10')}</li>
    <li><strong>Non-kardiyak bulgular veya STE yokluğu:</strong> Arrest öncesi non-kardiyak neden düşündüren bulgular (baş ağrısı, nöbet/nörolojik defisit, solunum hastalığında dispne/hipoksemi, karın ağrısı) varsa ya da komadaki hastada STE ve açık kardiyak belirti yoksa — hem PE/kanama/diseksiyon gibi ekstrakardiyak nedenleri (erişkin OHCA’ların ~1/3’ü) hem de CPR’a bağlı kaburga/pnömotoraks/organ yaralanmalarını (%5–22) saptamak için — çift fazlı <strong>tüm vücut BT (baş, boyun, göğüs, karın, pelvis + BTPA)</strong> çekin (sistematik erken BT tanıyı %75’ten %92’ye çıkarıp süreyi 14 saatten 3 saate kısaltmıştır). ${L02('3–4, 10')}</li>
    <li><strong>Kardiyak arrest merkezleri (CAC):</strong> Travmatik olmayan OHCA geçiren erişkin hastaların yerel protokollere ve bölgesel arrest ağlarına göre bakım için bir kardiyak arrest merkezine taşınması düşünülmelidir; sağlık ağları bir kardiyak arrest ağı kurup sürdürmek için yerel protokoller oluşturmalıdır. ${L02('9')}</li>
  </ul>`)}

  ${oneri(2, 'ROSC sonrası hava yolu, oksijenasyon ve ventilasyon hedefleri', 'ILCOR Güçlü / Zayıf Önerileri & İyi Uygulama Beyanları', `<ul>
    <li><strong>Hava yolu ve entübasyon:</strong> ROSC sonrası komada kalan veya sedasyon/MV gereken hastalar, KPR sırasında yapılmadıysa, yüksek başarılı deneyimli operatörlerce trakeal entübe edilmeli ve tüp yeri sürekli <strong>dalga kapnografisiyle</strong> doğrulanmalıdır (deneyimli kişi yoksa gelene dek SGA/temel teknik sürdürülür). ${L02('4, 10')} İlaçla entübasyonda kritik hava yolu ilkeleri (derin hipotansiyondan kaçınan düşük doz sedatif + analjezik + hızlı etkili NMB) uygulanır; kısa arrest sonrası hemen uyanıp normal soluyanlarda ise yalnızca SpO₂ &lt;%94 ise maske O₂ verilir. ${L02('4, 10')}</li>
    <li><strong>Oksijenasyon hedefleri:</strong> ROSC hemen sonrasında güvenilir SpO₂ veya PaO₂ ölçülene dek <strong>%100 (maksimum) FiO₂</strong> verin; ölçülür ölçülmez FiO₂’yi titre ederek <strong>SpO₂ %94–98</strong> veya <strong>PaO₂ 10–13 kPa (75–100 mmHg)</strong> hedefleyin (%100 O₂: <em>hastane öncesi güçlü/orta, hastane içi güçlü/düşük</em>; hedef aralık: <em>iyi uygulama beyanı</em>; hipoksemi [PaO₂ &lt;8 kPa / 60 mmHg] önleme: <em>güçlü/çok düşük</em>; hiperoksemi önleme: <em>zayıf/düşük</em>; koyu tenlilerde nabız oksimetrisinin SpO₂’yi yüksek gösterebileceğine dikkat: <em>iyi uygulama beyanı</em>; düşük akım sinyal kalitesini bozar). ${L02('3–4, 11')}</li>
    <li><strong>Ventilasyon hedefleri:</strong> Mekanik ventilasyonda arter kan gazı ve ETCO₂ izleyin; <strong>normokapni (PaCO₂ 4,7–6,0 kPa / ~35–45 mmHg)</strong> hedefleyin. ${L02('3–4, 11')} Terapötik veya kazara hipotermide <strong>hipokapni</strong> sık geliştiğinden PaCO₂’yi sık kontrol edin ve sıcaklık-düzeltmeli veya düzeltmesiz kan gazı yöntemini tutarlı kullanın; akciğer koruyucu ventilasyonda tidal hacmi <strong>6–8 mL/kg ideal vücut ağırlığı</strong> hedefleyin. ${L02('3–4, 11')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt02-hemodinami">
  <h2>Koroner reperfüzyon, hemodinami (Şek. 3), MCS ve post-ROSC aritmiler</h2>
  <p class="intro">COACT ve TOMAHAWK çalışmalarının ardından STE olmayan OHCA hastalarında acil KAG ertelenmekte; BOX çalışması ise rutin yüksek OAB yerine &gt;60–65 mmHg hedefini, noradrenalin önceliğini ve rutin steroid reddini desteklemektedir. ${L02('3, 6, 12–15')}</p>

  <ul>
    <li><strong>Gaz değişimi.</strong> SpO₂ %94–98, PaO₂ 10–13 kPa ve PaCO₂ 4,7–6,0 kPa hedeflenir. ${L02('4, 6')}</li>
    <li><strong>Perfüzyon.</strong> OAB >60–65 mmHg, idrar çıkışı >0,5 mL/kg/saat ve laktatın seyri birlikte izlenir. Aritmide iskemi ve elektrolit bozukluklarını araştırın. ${L02('6, 14–15')}</li>
  </ul>
  ${sekil('hemodinami', 'İdeal vücut ağırlığına göre tidal hacim', `İki çizgi 6 ve 8 mL/kg sınırlarını gösterir. Örnek hastanın ideal ağırlığını değiştirerek hacim aralığını okuyun. ${L02('4, 6')}`)}

  ${oneri(3, 'Koroner reperfüzyon stratejisi', 'ILCOR Zayıf Öneri (Düşük Kanıt) & ERC–ESICM Uzlaşısı', `<ul>
    <li><strong>ST yükselmeli ROSC:</strong> Kardiyak köken düşünülen ve EKG’de kalıcı ST yükselmesi olan erişkin ROSC hastalarında acil kardiyak kateterizasyon laboratuvarı değerlendirmesi (ve gerekirse primer PKİ) yapılmalıdır. ${L02('4')}</li>
    <li><strong>ST yükselmesi olmayan OHCA:</strong> EKG’de ST yükselmesi yoksa, klinik tablo (örn. tekrarlayan/refrakter iskemi veya şok) akut koroner oklüzyon olasılığının yüksekliğini açıkça göstermedikçe kateterizasyon değerlendirmesi ertelenmelidir (COACT ve TOMAHAWK RKÇ’leri erken rutin KAG’ın gecikmiş stratejiye üstün olmadığını göstermiştir; ILCOR: STE yoksa erken ya da gecikmiş KAG makul, <em>zayıf öneri, düşük kanıt</em>). ${L02('3–4, 12')}</li>
  </ul>`)}

  ${oneri(4, 'Hemodinamik monitörizasyon, vazopressör, steroid, potasyum, MCS ve aritmiler', 'ERC–ESICM Önerileri · ILCOR Zayıf Öneri & İyi Uygulama Beyanları', `<ul>
    <li><strong>Monitörizasyon ve OAB hedefi:</strong> Tüm hastalara sürekli kan basıncı izlemi için <strong>arter kateteri</strong> takılmalı, hemodinamik olarak instabil olanlarda kalp debisi izlemi düşünülmelidir ve altta yatan patoloji ile miyokard disfonksiyonunu saptamak için mümkün olan en kısa sürede <strong>ekokardiyografi</strong> yapılmalıdır. ${L02('6, 14')} Hipotansiyondan kaçınarak <strong>OAB &gt;60–65 mmHg</strong> hedefleyin (BOX çalışması yüksek vs düşük OAB’de sağkalım farkı bulmamıştır; Şek. 3: azalan laktat ve &gt;0,5 mL/kg/sa idrar çıkışı). ${L02('3, 6, 14')}</li>
    <li><strong>Sıvı, vazopressör ve inotrop:</strong> Hipovolemi varsa kontrollü kristalloidlerle normovolemiyi sağlayın (ABY %34–52 sıklıkta olup BOX alt çalışmasında 77/759 [%10,1] hastada CRRT gerekmiş, OAB &lt;70 mmHg yüksek ABY ile ilişkilenmiştir); birinci basamak vazopressör olarak <strong>noradrenalin</strong> (santral yol yoksa dilüe 8–40 µg/mL periferik İV’den güvenle verilebilir; kardiyojenik şok alt grubunda dopamin 28. gün mortaliteyi artırdığından tercih edilmez) ve miyokard disfonksiyonunda OAB düzeldikten sonra gerektiğinde <strong>dobutamin</strong> kullanın (NEUROPROTECT çalışmasında yüksek OAB + dobutamin miyokard hasarını artırmamış, ancak nörolojik hasarı da azaltmamıştır; BOX çalışması da farklı OAB hedeflerinde ek aritmi farkı bulmamıştır). ${L02('6, 14–15')}</li>
    <li><strong>Steroid ve elektrolit:</strong> Kardiyak arrest sonrası rutin olarak <strong>steroid vermeyin</strong> (ilk iki küçük İHCA çalışmasındaki iyileşmeye karşın yalnız ROSC sonrası steroid veren üçüncü çalışma, 869 hastalık bireysel hasta verisi meta-analizi ve 184 hastalık CORTICA çalışması 30–90 gün sağkalım, EQ-5D-5L yaşam kalitesi veya hemodinamide fark bulamamış ve <em>vasopressin+steroid rutin kullanımına karşı zayıf öneri, düşük–orta kanıt</em> verilmiştir). ${L02('6, 15')} Ventriküler aritmiyi önlemek için hipokalemi ve hiperkalemiden kaçının; serum potasyumunu <strong>4,0–4,5 mmol/L</strong> arasında tutun (gözlemsel veriye dayalı en iyi uygulama; akut hiperkalemi arrestinde İV insülin+glukoz: <em>zayıf/çok düşük</em>). ${L02('6, 15')}</li>
    <li><strong>Mekanik dolaşım desteği (MCS):</strong> Rutin erken MCS önerilmez (14 RKÇ + 9 İMM meta-analizinde mortalite farkı yok, majör kanama ↑); yalnızca sıvı, inotrop ve vazoaktiflere dirençli sol ventrikül yetmezliği şoku olan seçilmiş hastalarda (ör. gelişte <strong>GKS ≥8, STEMI ve &lt;10 dk arrest süresi</strong>) veya optimal tedaviye rağmen tekrarlayan VT/VF’li AKS hastalarında İABP, LVAD veya VA-EKMO düşünülebilir (rutin kullanıma karşı: <em>zayıf/düşük</em>; seçilmiş hastada düşünülebilir: <em>zayıf/düşük</em>; komplikasyonların yakın izlemi: <em>iyi uygulama beyanı</em>). ${L02('6, 15')}</li>
    <li><strong>Post-ROSC aritmiler:</strong> ROSC hemen sonrasında aritmi gelişirse ERC 2025 Erişkin ALS peri-arrest algoritmasını (<a href="#/dersler/literatur/01">Ders 01</a>) izleyin ve koroner oklüzyon ya da elektrolit bozukluğu gibi nedenleri düzeltin; ROSC sonrası aritmisi <strong>olmayan</strong> hastalarda rutin antiaritmik profilaksi vermeyin. ${L02('6')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt02-sicaklik">
  <h2>Nöbet kontrolü, sıcaklık kontrolü (≤37,5 °C) ve genel yoğun bakım</h2>
  <p class="intro">TTM2 çalışmasının ardından 2025 kılavuzu "hedefli sıcaklık yönetimi" yerine <strong>sıcaklık kontrolü</strong> terimini seçerek komatöz hastalarda 36–72 saat boyunca ≤37,5 °C aktif ateş önlemeyi önerir; miyoklonusta ise benign EEG zemini varsa erken karar yerine uyanma denemesi ister. ${L02('3, 7, 18–19')}</p>

  <ul>
    <li><strong>Ateşin önlenmesi.</strong> Komadaki hastada hedef ≤37,5 °C, önerilen süre 36–72 saattir. ROSC sonrası kendiliğinden 32–36 °C olan hastayı normotermiye ulaşmak için aktif ısıtmayın. ${L02('7')}</li>
    <li><strong>Nöbet ve miyoklonus.</strong> Nöbetleri EEG ile izleyin. Sedatife ek ilk seçenek levetirasetam veya sodyum valproattır. Benign EEG zeminli miyoklonusta günler sonra uyanma denemesi yapın. ${L02('6–7')}</li>
  </ul>
  ${sekil('sicaklik', 'Yüzeyden sıcaklık kontrolü ve geri besleme', `Cihaz çekirdek sıcaklığı sürekli izleyerek yüzeyden ısı alışverişini ayarlar. ${L02('7, 18–19')}`)}

  ${oneri(5, 'Nöbet ve miyoklonus kontrolü', 'ILCOR Güncellemesi & ERC–ESICM Uzlaşısı', `<ul>
    <li><strong>EEG ve birinci basamak tedavi:</strong> Klinik konvülsiyonu olan hastalarda elektrografik nöbetleri tanımak ve tedavi yanıtını izlemek için <strong>EEG</strong> kullanın. ${L02('6')} Arrest sonrası nöbetlerin tedavisinde sedatif ilaçlara ek olarak birinci basamak antiepileptik ilaç şeklinde <strong>levetirasetam</strong> veya <strong>sodyum valproat</strong> kullanın. ${L02('7')} Klinik ve EEG nöbetlerini tedavi edin (<em>iyi uygulama beyanı</em>); iktal–interiktal süreklilikteki ritmik/periyodik EEG örüntülerini de tedavi edin (<em>zayıf/düşük</em>). ${L02('16')}</li>
    <li><strong>Profilaksi yasağı ve uyanma denemesi:</strong> Post-kardiyak arrest hastalarında rutin <strong>nöbet profilaksisi uygulamayın</strong> (<em>zayıf öneri, çok düşük kanıt</em>). ${L02('7')} Miyoklonusu olan ancak <strong>benign EEG zemini</strong> (sürekli/reaktif normal voltaj) saptanan hastalarda arrestten günler sonra <strong>uyanma denemesi</strong> (wake-up trial) yapın. ${L02('3, 7')}</li>
  </ul>`)}

  ${oneri(6, 'Sıcaklık kontrolü ve nöroprotektif ilaçlar', 'ILCOR Zayıf/Güçlü Öneriler & İyi Uygulama Beyanları', `<ul>
    <li><strong>Aktif ateş önleme (≤37,5 °C):</strong> ROSC sonrası komada kalan hastalarda <strong>≤37,5 °C</strong> hedeflenerek ateşin aktif olarak önlenmesi önerilir (<em>zayıf öneri, düşük kanıt</em>); ateş önleme <strong>36–72 saat</strong> sürdürülmelidir (<em>iyi uygulama beyanı</em>; STEPCARE çalışması sürmektedir). ${L02('7, 18')}</li>
    <li><strong>Hafif hipotermi, soğuk sıvı ve cihazlar:</strong> ROSC sonrası hafif hipotermisi (32–36 °C) olan komatöz hastalar normotermi sağlamak için <strong>aktif olarak ısıtılmamalıdır</strong> (<em>iyi uygulama beyanı</em>). Hastane öncesi ROSC hemen sonrası büyük hacimli <strong>soğuk İV sıvı</strong> infüzyonunun rutin kullanımı önerilmez (<em>güçlü öneri, orta kanıt</em>). Sıcaklık kontrolünde yüzey veya endovasküler yöntemler (<em>zayıf/düşük</em>) ve sürekli sıcaklık izlemli <strong>geri beslemeli (feedback)</strong> bir cihaz (<em>iyi uygulama beyanı</em>) kullanılması önerilir. ${L02('7, 18')}</li>
    <li><strong>Nöroprotektif ilaçlar:</strong> Komatöz arrest sağkalanlarında (tiyopental, xenon, eritropoietin, magnezyum vb. 44 RKÇ, n=5640) belirli bir nöroprotektif ilaç önermek için yeterli kanıt yoktur (<em>zayıf öneri, düşük–çok düşük kanıt</em>). ${L02('7, 19')}</li>
  </ul>`)}

  ${oneri(7, 'Genel yoğun bakım yönetimi', 'ILCOR Zayıf Öneriler & ERC–ESICM Standartları', `<ul>
    <li><strong>Antibiyotik, sedasyon ve NMB:</strong> ROSC sonrası rutin <strong>profilaktik antibiyotik</strong> kullanmayın (<em>zayıf öneri, düşük kanıt</em>); ancak pnömoni şüphesi varsa antibiyotik başlama eşiğini düşük tutun. ${L02('7, 19')} Mekanik ventilasyondaki hastalarda nörolojik değerlendirmeyi karıştırmamak için <strong>kısa etkili sedatifler</strong> (RASS izlemiyle) ve <strong>günlük sedasyon kesme</strong> uygulayın. Komatöz hastada <strong>sistematik NMB kullanımı önerilmez</strong>; yalnızca kritik hipoksemi/ARDS veya SSEP kaydında artefaktı azaltmak için düşünülebilir. ${L02('3, 7, 19')}</li>
    <li><strong>Beslenme, ülser, koagülasyon ve glukoz:</strong> Hastaları <strong>30° baş yukarı</strong> yatırın; düşük hızda gastrik (trofik) beslenmeye başlayıp tolere edildikçe artırın; yüksek üst GİS ülseri ve antikoagülan/antiplatelet kullanımı nedeniyle özellikle koagülopatililere <strong>stres ülseri profilaksisi</strong> verin; antikoagülasyonu bireyselleştirip standart YBÜ <strong>glukoz yönetimi</strong> protokolünü değiştirmeden uygulayın (<em>zayıf öneri, orta kanıt</em>). ${L02('7, 20')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt02-prognoz">
  <h2>Multimodal nörolojik prognostikasyon algoritması (Şek. 4–5)</h2>
  <p class="intro">Tek başına hiçbir test %100 kesin değildir; 2025 algoritması (Şek. 5) ≥72 saat sonra GKS motor skoru &lt;6 (M ≤5) olan komatöz hastada önce sedasyon ve metabolik karıştırıcıları dışlar, ardından hem ≥2 olumsuz belirteci hem de 4 olumlu iyileşme belirtecini birlikte tartar. ${L02('7–9, 29–30')}</p>

  <ul>
    <li><strong>Olumsuz belirteçler.</strong> ≥72 saatte bilateral pupilla ve kornea reflekslerinin yokluğu, ≥24 saatte bilateral N20 yokluğu, &gt;24 saatte EEG supresyonu veya burst-supresyon, 48 veya 72 saatte NSE >60 µg/L, ilk 72 saatte status miyoklonus ya da görüntülemede yaygın anoksik hasar değerlendirilir. ${L02('9')}</li>
    <li><strong>Olumlu belirteçler.</strong> GKS-M 4–5, ilk 72 saatte sürekli normal voltajlı EEG veya NSE ≤17 µg/L, 2–7. gün MRG’de difüzyon değişikliği olmaması iyi sonucu destekler. ${L02('9')}</li>
  </ul>
  ${sekil('prognoz', 'Komada nörolojik sonuç nasıl öngörülür?', `Karar ağacına ROSC sonrası ≥72 saatte, karıştırıcılar dışlanmış ve GKS motor skoru ≤5 olan hastayla girilir. ${L02('8–9, 29–30')}`)}

  ${oneri(8, 'Multimodal muayene, nörofizyoloji, biyobelirteç ve görüntüleme', 'ILCOR Güçlü / Zayıf Önerileri & ERC–ESICM Şekil 5 Ölçütleri', `<ul>
    <li><strong>Klinik muayene ve karıştırıcıların dışlanması:</strong> Her gün nörolojik muayene yapın; değerlendirmeden önce sedatif, opioid ve NMB etkilerini dışlayın (en uzun yarı ömürlü ilacın <strong>≥5 eliminasyon yarı ömrü</strong> kadar bekleyin; propofolde bile çoğu olguda ≥24 saat, organ yetmezliğinde daha uzun; gerekirse flumazenilde nöbet riskine dikkat ederek antidot düşünün; ayrıca hipotermi, şok, hipoglisemi ve sepsis dışlanmalıdır). ${L02('7, 9, 30')} Tek test yanlış pozitifi dışlayacak özgüllükte olmadığından prognoz her zaman multimodal yapılır (<em>güçlü/çok düşük</em>). ${L02('7, 22')} ≥72 saatte uyanık olmayan hastada (<strong>GKS-M &lt;6</strong>) bilateral <strong>ışık refleksi (PLR)</strong> yokluğu (mümkünse pupillometre ile), bilateral <strong>kornea refleksi</strong> yokluğu ve ≤96 sa miyoklonus / özellikle ≤72 sa <strong>status miyoklonus</strong> (≥30 dk sürekli–jeneralize) kaydedilir; PLR, kornea refleksi, miyoklonus ve miyoklonusta EEG kaydı için düzey <em>zayıf/çok düşük</em>tür. ${L02('7–9, 22')}</li>
    <li><strong>Nörofizyoloji (EEG ve SSEP):</strong> ROSC’tan 1. günden itibaren EEG (rutin veya sürekli) çekin (nöbet ve prognostikasyon için). <strong>&gt;24 saatte</strong> ACNS terminolojisine göre <strong>yüksek malign EEG</strong> (suprese zemin ± periyodik deşarj veya burst-supresyon; TTM2’de 845 hastada yüksek özgüllük) ve <strong>≥24 saatte bilateral N20 SSEP dalgası yokluğu</strong> (Şek. 7: medyan sinir uyarımında Erb/EP, servikal N13, servikomedüller P14/N18 korunurken karşı kortikal N20/P25 yanıtının bilateral silinmesi; kas artefaktını giderip okunabilirliği artırmak için NMB düşünün) kötü prognoz belirtecidir; ‘status epileptikus’ terimi yerine ACNS sınıflaması kullanın. Sedasyonsuz hastada supresyon/burst-supresyon ve 24. saatte N20 yokluğu için düzey <em>zayıf/çok düşük</em>tür; EEG reaktivite yokluğu tek başına kullanılmaz (<em>zayıf/çok düşük</em>). ${L02('7–9, 23, 25–26, 30')}</li>
    <li><strong>Biyobelirteçler (NSE vs önerilmeyenler):</strong> Kötü prognozu öngörmede <strong>24, 48 ve 72. saatlerde seri NSE</strong> ölçün: 48 ve/veya 72. saatte <strong>NSE &gt;60 µg/L</strong> olması (ve 24→48/72 saatte artan eğilim) kötü prognozu %94–100 özgüllükle gösterir (ILCOR: 72 saat içinde NSE, diğer testlerle birlikte, <em>zayıf/çok düşük</em>) (TTM alt çalışmasında %2 yanlış pozitiflikle 48 sa 48 µg/L, 72 sa 38 µg/L eşikleri saptanmış; 660 hastalık doğrulama çalışmasında ise M≤3 hastalarda NSE &gt;60 µg/L %100 özgüllük vermiştir). ${L02('8–9, 25–27')} Eritrositler NSE içerdiğinden ve serbest hemoglobinin yarı ömrü (~2–4 saat) NSE’nin 30 saatlik yarı ömründen çok kısa olduğundan serbest hemoglobin/hemoliz mutlaka ölçülmeli ve hemolizli örnekler dışlanmalıdır; ayrıca analiz yöntemi farkları nedeniyle eşikler yerel laboratuvarla birlikte belirlenmelidir. ${L02('9, 26–27')} Buna karşın tutarlı klinik eşikler bulunmadığı ve araştırmaya dayalı kitler kullanıldığı için <strong>S100B</strong> (<em>zayıf/düşük</em>), <strong>GFAP, serum tau proteini ve nörofilament hafif zincir (NfL) önerilmez</strong> (<em>zayıf/çok düşük</em>). ${L02('8, 25')}</li>
    <li><strong>Beyin görüntüleme:</strong> Deneyimli bir uzman (yoksa tele-tıp) tarafından değerlendirilen beyin BT’de yaygın beyin ödemi / gri–ak madde oranı (GWR) azalması (herhangi bir zamanda) veya MRG’de <strong>2. günden sonra yaygın difüzyon kısıtlaması</strong> kötü prognoz gösterir (ILCOR: 72 saat içinde BT’de GM/WM oranı azalması ya da 2–7. gün MRG’de yaygın difüzyon kısıtlaması, diğer belirteçlerle birlikte, <em>zayıf/çok düşük</em>); ≥72–96 sa komada kalıp ilk BT’si normalse <strong>beyin BT’yi tekrarlayın</strong>. ${L02('8–9, 28')}</li>
    <li><strong>Multimodal karar kuralı (Şek. 5):</strong> Karıştırıcılar dışlandıktan sonra ≥72 sa GKS-M ≤5 hastada <strong>6 olumsuz belirteçten ≥2’si</strong> varsa (≥72 sa PLR+kornea yok, ≥24 sa N20 SSEP yok, &gt;24 sa malign EEG, 48/72 sa NSE &gt;60 µg/L, ≤72 sa status miyoklonus, BT veya &gt;2 g MRG’de yaygın anoksi) kötü nörolojik sonuç çok olasıdır; erken kaydedilseler bile karar ≥72 saatte verilir. ${L02('8–9')} Olumsuz kriter sağlanmazsa <strong>4 olumlu belirteçten biri</strong> (ilk 4 günde <strong>GKS-M 4–5</strong>, ≤72 sa <strong>sürekli normal voltaj EEG</strong>, ≤72 sa <strong>NSE ≤17 µg/L</strong> veya 2–7. gün <strong>MRG’de difüzyon değişikliği olmaması</strong>) iyi prognozu destekler; hiçbiri yoksa <strong>belirsiz sonuç</strong> kabul edilip gözlenerek yeniden değerlendirilir (olumlu + olumsuz bulgu çelişirse iyileşme oranı %11–32’dir). ${L02('9, 29')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt02-uzun">
  <h2>WLST, uzun dönem rehabilitasyon, açıklanamayan arrest ve organ bağışı</h2>
  <p class="intro">Nörolojik prognoz değerlendirmesi yaşamı sürdürme tedavisinin çekilmesi (WLST) tartışmasından ayrı tutulur; taburcu olan hastalar ve yakınları ise 3 ay içinde fiziksel, bilişsel ve psikososyal açıdan taranmalıdır. ${L02('8–9')}</p>

  <ul>
    <li><strong>İyileşme ve takip.</strong> Taburculuk öncesi işlevleri değerlendirin. Hasta ve yakınını üç ay içinde fiziksel, bilişsel ve duygusal sorunlar açısından tarayın. ${L02('8–9, 37')}</li>
    <li><strong>Açıklanamayan arrest.</strong> Toksikoloji, genetik inceleme, cihaz kayıtları, EKG, kardiyak MRG ve provokasyon testlerinden yararlanın. Aritmi tekrarı açısından uzun dönem takip önerilir. ${L02('9')}</li>
  </ul>
  ${sekil('uzun', 'Organ bağışı hangi aşamada değerlendirilir?', `ROSC sonrası komada karıştırıcılar dışlanır. Yaşam desteğini çekme (WLST) kararı ve bağış değerlendirmesi ayrı kararlardır. ${L02('8–9, 34')}`)}

  ${oneri(9, 'WLST, rehabilitasyon, açıklanamayan arrest ve organ bağışı', 'ERC–ESICM Önerileri', `<ul>
    <li><strong>Yaşamı sürdürme tedavisinin çekilmesi (WLST):</strong> WLST kararlarını nörolojik prognoz değerlendirmesinden <strong>ayrı tartışın</strong>; bu kararlarda beyin hasarı dışında yaş, komorbiditeler, genel organ işlevleri ve hastanın tercihlerini de dikkate alın. Tedavi düzeyi için aile ve ekiple iletişimde yeterli zaman ayırın; WLST kararı verilince küratif bakımdan yaşam sonu palyatif bakıma geçmek için yapılandırılmış bir yaklaşım izleyin ve organ bağışını değerlendirin. ${L02('8')}</li>
    <li><strong>Hastane içi ve 3 aylık rehabilitasyon/takip:</strong> Hastanede <strong>erken mobilizasyon, deliryum yönetimi ve YBÜ günlükleri</strong> uygulayın (sağkalanlarda deliryum %92’ye varan sıklıktadır; TTM2’de sağkalanların üçte biri düşük fiziksel aktivite bildirmiştir; HADS ve FSS gibi ölçeklerle tarama desteklenir); hastaya ve birlikte hayatta kalanlara (co-survivors/bakıcılar) yazılı bilgi verin; taburculuk öncesi fiziksel ve fiziksel dışı işlevleri tarayıp rehabilitasyon ile endike kardiyak rehabilitasyona yönlendirin. ${L02('3, 8, 35, 38')} Taburculuktan <strong>3 ay içinde</strong> bilişsel, fiziksel, duygusal sorunlar (anksiyete/depresyon), yorgunluk ve yaşam rollerine etkiler için <strong>hem hastayı hem ortak hayatta kalan yakınını</strong> içeren yapılandırılmış takip düzenleyin ve gerekirse uzmana sevk edin. ${L02('3, 9')}</li>
    <li><strong>Açıklanamayan kardiyak arrest incelemesi (2025 Yeni):</strong> Nedeni belirsiz arrest hastalarında toksikoloji ve <strong>genetik testler</strong> için kan örneği, implante/giyilebilir cihaz verisi, tekrarlanan 12-EKG ve sürekli izlem, <strong>kardiyak MRG</strong>, <strong>sodyum kanal blokeri provokasyon testi</strong> ve <strong>egzersiz testi</strong> yapılmalıdır; kalıtsal tanı konursa aileye hedefli genetik tarama yapılır ve yüksek aritmi nüksü nedeniyle uzun süreli takip önerilir. ${L02('3, 9')}</li>
    <li><strong>Organ bağışı:</strong> KPR sonrası dolaşımı dönüp ardından ölüme ilerleyen <strong>tüm hastaların</strong> organ bağışı açısından değerlendirilmesini öneririz; komadan uyanma tipik olarak ROSC’tan sonraki ilk 3–4 gün içinde gerçekleşirken, konvansiyonel KPR sonrası hastanede ölenlerin %5–10’unda ve ECPR sonrası ölenlerin yaklaşık %25’inde çoğunlukla ilk 3–4 günde beyin ölümü gelişir. ${L02('9, 29')} Beyin hasarından iyileşme beklenmeyen ventilatör destekli hastalarda nörolojik ölüm ölçütleri karşılanmıyorsa yaşam sonu bakım/WLST kararı sonrası dolaşım durması sonrası (<strong>DCD</strong>) organ bağışı düşünülmelidir; nakledilen böbrek, karaciğer, kalp ve akciğer sağkalımı diğer nedenli bağışçılara benzerdir, süreç yerel yasa ve etik kurallara uymalı ve arrest kayıt sistemleri bağışı raporlamalıdır. ${L02('3, 9, 34')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt02-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">ERC–ESICM 2025 Kardiyak Arrest Sonrası Bakım kılavuzunun erken tanı/KAG, hemodinami/sıcaklık, nörolojik prognostikasyon (Şek. 5) ve uzun dönem takip/organ bağışı önerileri üzerine 3 adet beşli doğru–yanlış sorusu.</p>
  <div data-viz="mtf" data-q="lt02-1"></div>
  <div data-viz="mtf" data-q="lt02-2"></div>
  <div data-viz="mtf" data-q="lt02-3"></div>
</section>

<section class="wrap blk ders-sec" id="lt02-p2">
  <h2>Part II · SOE 3 · ROSC sonrası komatöz hastada YBÜ ve 72. saat prognozu</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Hastane dışında tanıklı kardiyak arrest geçiren ve 22 dakikalık KPR sonrası ROSC sağlanan 59 yaşındaki komatöz bir hastanın EKG’sinde ST yükselmesi yoktur ve hemodinamisi orta düzey noradrenalinle stabilize edilmektedir. Hasta yoğun bakıma alındıktan 48 saat sonra vücut sıcaklığı 37,9 °C’ye yükselmekte, aralıklı miyoklonik sıçramalar gelişmekte; 72. saatte ise GKS motor yanıtı M3 olup tüm sedatifler 30 saat önce kesilmiştir. ERC–ESICM 2025 kılavuzuna göre ilk tanı görüntülemesi, OAB/sıcaklık/nöbet hedefleri ve 72. saatteki multimodal nöro-prognostikasyon yaklaşımınızı anlatın.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Acil tanı ve KAG zamanlaması:</strong> İlk aşamada 12-EKG, arter kateteri ve EKO sağlanır; EKG’de ST yükselmesi ve akut koroner oklüzyonu düşündüren yüksek şüphe yoksa (COACT/TOMAHAWK verisi) acil KAG ertelenerek pulmoner emboli, intrakraniyal kanama veya CPR travmasını saptamak için acil çift fazlı <strong>tüm vücut BT (+BTPA)</strong> çekilir. ${L02('3–4, 10, 12')}</li>
    <li><strong>Oksijenasyon, ventilasyon ve hemodinami hedefleri:</strong> SpO₂ <strong>%94–98</strong> (PaO₂ 10–13 kPa), PaCO₂ <strong>4,7–6,0 kPa</strong> ve koruyucu tidal hacim <strong>6–8 mL/kg</strong> İVA hedeflenir; arter kanülü ve birinci basamak <strong>noradrenalin</strong> ile <strong>OAB &gt;60–65 mmHg</strong> korunur, potasyum 4,0–4,5 mmol/L tutulur ve rutin steroid verilmez. ${L02('4, 6, 14–15')}</li>
    <li><strong>Sıcaklık kontrolü ve miyoklonus yönetimi:</strong> 37,9 °C ateş saptandığından ilk 36–72 saat boyunca geri beslemeli yüzey/endovasküler soğutmayla <strong>≤37,5 °C</strong> ateş önleme sürdürülür; miyoklonusta epileptiform aktivite ve zemin ritmi açısından <strong>EEG</strong> çekilir (nöbette levetirasetam/valproat + sedatif eklenir; benign sürekli/reaktif EEG varsa erken kötü karar verilmeden günler sonra uyanma denemesi yapılır). ${L02('3, 6–7, 18')}</li>
    <li><strong>72. saat multimodal prognostikasyon (Şek. 5):</strong> Sedasyon (≥5 yarı ömür) ve metabolik karıştırıcılar dışlanınca GKS-M &lt;6 ölçütüyle şu 6 belirteç değerlendirilir: ≥72 sa bilateral PLR/kornea yokluğu, ≥24 sa bilateral N20 SSEP yokluğu (NMB altında), &gt;24 sa yüksek malign EEG, 48/72 sa NSE &gt;60 µg/L (hemoliz dışlı, seri artış), ≤72 sa status miyoklonus veya BT/MRG (&gt;2 g) anoksisinden <strong>≥2’si</strong> kötü sonucu gösterir; sağlanmazsa <strong>4 olumlu belirteç</strong> (GKS-M 4–5, sürekli normal EEG, NSE ≤17 µg/L, 2–7 g MRG’de difüzyon yokluğu) aranır, çelişki veya yoklukta gözlenip yeniden değerlendirilir. ${L02('8–9, 29–30')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Şekil 5’teki ≥72 saat GKS-M &lt;6 girişli 2025 prognostikasyon karar ağacını (≥2 olumsuz belirteç ↔ 4 olumlu belirteç ↔ belirsiz sonuç) çizin. ${L02('9')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> Sınav yöneticisi şu soruları sorabilir: (1) Neden NfL, GFAP, S100B veya serum tau gibi yeni biyobelirteçler yerine seri NSE ölçümü önerilir? ${L02('8, 25–27')} (2) Tedavi çekme (WLST) kararı kesinleşirse DBD veya DCD organ bağışı süreci ne zaman ve nasıl başlatılır? ${L02('8–9')} (3) Sağ kalan genç bir hastada anjiyografi normal çıkarsa hangi ileri tanı testleri istenir? ${L02('9')}</div>
</section>

<section class="wrap blk ders-sec" id="lt02-ozet">
  <h2>Özet · Akılda kalacak öneriler</h2>
  <ul class="ozet">
    <li><strong>STE yoksa tüm vücut BT ve gecikmiş KAG:</strong> STE+ veya instabilitede acil KAG; STE olmayan komatöz OHCA’da acil KAG ertelenip önce baş–pelvis BT + BTPA çekilir. ${L02('3–4, 10, 12')}</li>
    <li><strong>Gaz ve hemodinami (Şek. 3):</strong> SpO₂ <strong>%94–98</strong> (koyu tende abartı uyarısı), normokapni 4,7–6,0 kPa (hipotermide hipokapni uyarısı), TV 6–8 mL/kg İVA ve noradrenalinle <strong>OAB &gt;60–65 mmHg</strong>; rutin steroid ve rutin MCS önerilmez. ${L02('4, 6, 14–15')}</li>
    <li><strong>Sıcaklık ve nöbet:</strong> Komadaki hastalarda 36–72 saat <strong>≤37,5 °C</strong> ateş önlenir, hafif hipotermi aktif ısıtılmaz, hastane öncesi rutin soğuk IV sıvı önerilmez; nöbette levetirasetam/valproat kullanılır, benign EEG’li miyoklonusta uyanma denemesi yapılır. ${L02('3, 7, 18')}</li>
    <li><strong>Prognostikasyon (Şek. 5):</strong> Karıştırıcılar (≥5 yarı ömür) dışlandıktan sonra ≥72 saatte <strong>GKS-M &lt;6</strong> hastalarda ≥2 olumsuz belirteç kötü sonucu, 4 olumlu belirteçten biri iyi sonucu destekler; NfL/GFAP/S100B önerilmez ve NSE’de hemoliz dışlanır. ${L02('8–9, 25–30')}</li>
    <li><strong>Takip, açıklanamayan arrest ve bağış:</strong> Taburculuktan ≤3 ay içinde hem hastayı hem ortak hayatta kalan yakınını kapsayan tarama, açıklanamayan arrestte genetik/KMR/Na⁺-kanal testi ve ROSC sonrası ölen her hastada organ bağışı (DBD/DCD) değerlendirmesi önerilir. ${L02('8–9')}</li>
  </ul>
  <div data-viz="tamam" data-modul="literatur" data-bolum="02"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/literatur/01">← ERC 2025: erişkin ileri yaşam desteği</a>
    <a href="#/dersler/literatur/03">Sonraki: Surviving Sepsis Campaign: sepsis ve septik şok →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Güncel literatür', onermeler };
  }

  VERI.sorular['lt02-1'] = soru(
    1,
    'ERC–ESICM 2025 Kardiyak Arrest Sonrası Bakım kılavuzunun erken tanı, hemodinami ve sıcaklık kontrolü önerileri hakkında aşağıdakilerden hangileri doğrudur?',
    'L02 · ERC–ESICM 2025 · Tanı, OAB ve sıcaklık',
    [
      {
        t: 'EKG’de ST yükselmesi ve yüksek akut koroner oklüzyon şüphesi bulunmayan komatöz OHCA hastalarında acil koroner anjiyografi ertelenmeli ve öncesinde tüm vücut BT (BTPA dahil) düşünülmelidir.',
        d: true,
        n: 'Doğru. COACT/TOMAHAWK çalışmaları sonrası STE olmayan ve net oklüzyon şüphesi taşımayan hastalarda anjiyografi ertelenir, ekstrakardiyak nedenler için tüm vücut BT önceliklidir [[L02 s. 3–4, 10, 12]].'
      },
      {
        t: 'ROSC sonrasında hastane öncesi ortamda nörolojik sonucu iyileştirmek için hızlı yüksek hacimli soğuk intravenöz sıvı infüzyonu rutin olarak uygulanmalıdır.',
        d: false,
        n: 'Yanlış. ERC–ESICM 2025 ve ILCOR, hastane öncesi ROSC hemen sonrası büyük hacimli soğuk İV sıvıyla rutin soğutmaya karşı güçlü öneri (orta kanıt) vermiştir [[L02 s. 7, 18]].'
      },
      {
        t: 'Kardiyak arrest sonrası komada kalan hastalarda 36–72 saat boyunca vücut sıcaklığını ≤37,5 °C tutacak şekilde aktif ateş önleme uygulanmalıdır.',
        d: true,
        n: 'Doğru. 2025 kılavuzunda ≤37,5 °C aktif ateş önleme (36–72 saat) önerilir ve kendiliğinden hafif hipotermik hastalar aktif ısıtılmaz [[L02 s. 3, 7, 18]].'
      },
      {
        t: 'Kardiyak arrest sonrası şok gelişen her hastada rutin yüksek doz steroid ve erken geçici mekanik dolaşım desteği (MCS) mortaliteyi belirgin biçimde düşürür.',
        d: false,
        n: 'Yanlış. Rutin steroidler (CORTICA sonrası) ve rutin erken MCS önerilmez; MCS yalnız gelişte GKS ≥8, STEMI ve <10 dk arrest gibi seçilmiş dirençli şokta düşünülür [[L02 s. 6, 15]].'
      },
      {
        t: 'Post-ROSC hemodinamik yönetimde arter kateteriyle sürekli izlem altında ortalama arter basıncının (OAB) >60–65 mmHg hedeflenmesi önerilir.',
        d: true,
        n: 'Doğru. 2025 kılavuzu Şekil 3 ve Tablo 1’de OAB hedefini >60–65 mmHg olarak belirtir [[L02 s. 3, 6, 14]].'
      }
    ]
  );

  VERI.sorular['lt02-2'] = soru(
    2,
    'ERC–ESICM 2025 kılavuzunun nöbet yönetimi, yoğun bakım ve multimodal nöro-prognostikasyon önerileri hakkında aşağıdakilerden hangileri doğrudur?',
    'L02 · ERC–ESICM 2025 · Nöbet, YBÜ ve prognoz',
    [
      {
        t: '2025 prognostikasyon algoritmasına (Şek. 5) giriş eşiği, 2021’deki GKS-M ≤3 yerine ROSC’tan ≥72 saat sonra uyanık olmayıp komut almama (GKS-M <6) olarak belirlenmiştir.',
        d: true,
        n: 'Doğru. GKS-M <6 eşiği hem kötü hem iyi sonuç belirteçlerinin değerlendirilmesini sağlamak için 2025’te güncellenmiştir [[L02 s. 7–9, 30]].'
      },
      {
        t: 'Günümüzde serum NfL, GFAP, S100B ve tau düzeyleri klinik olarak doğrulanmış kesin eşiklere sahip olduğu için NSE yerine rutin nöro-prognostikasyonda kullanılmalıdır.',
        d: false,
        n: 'Yanlış. Kılavuz S100B, GFAP, tau ve NfL’yi tutarlı eşik eksikliği ve araştırma kitleri nedeniyle önermez; yalnızca seri NSE ölçümünü (48/72 sa >60 µg/L kötü, ≤17 µg/L iyi) önerir [[L02 s. 8–9, 25–27]].'
      },
      {
        t: 'Miyoklonusu bulunan ancak EEG zemini sürekli ve reaktif (benign) özellikte olan hastalarda, erken kötü prognoz kararı vermeden arrestten günler sonra uyanma denemesi yapılmalıdır.',
        d: true,
        n: 'Doğru. Tablo 1 ve metinde benign EEG zeminli miyoklonus hastalarında günler sonra uyanma denemesi yapılması açıkça vurgulanmıştır [[L02 s. 3, 7]].'
      },
      {
        t: 'GKS motor skoru 4 veya 5 olması, ≤72 saatte sürekli normal voltajlı EEG zemini, ≤72 saatte NSE ≤17 µg/L ve 2–7. gün MRG’de difüzyon kısıtlaması olmaması iyi nörolojik iyileşme belirteçlerindendir.',
        d: true,
        n: 'Doğru. Şekil 5’te bu dört olumlu belirteçten herhangi birinin varlığı iyi nörolojik sonuç olasılığını destekler [[L02 s. 9, 29]].'
      },
      {
        t: 'Komatöz post-kardiyak arrest hastalarında ventilatörle ilişkili pnömoniyi önlemek için en az 7 gün rutin profilaktik antibiyotik ve rutin nöromüsküler bloker infüzyonu uygulanmalıdır.',
        d: false,
        n: 'Yanlış. Hem rutin profilaktik antibiyotik (zayıf/düşük) hem de sistematik NMB kullanımı önerilmez; NMB yalnızca ağır ARDS veya SSEP kaydında düşünülür [[L02 s. 3, 7, 19]].'
      }
    ]
  );

  VERI.sorular['lt02-3'] = soru(
    3,
    'ERC–ESICM 2025 kılavuzunun WLST, rehabilitasyon, açıklanamayan arrest ve organ bağışı önerileri hakkında aşağıdakilerden hangileri doğrudur?',
    'L02 · ERC–ESICM 2025 · WLST, takip ve bağış',
    [
      {
        t: 'Yaşamı sürdürme tedavisinin çekilmesi (WLST) kararı yalnızca nörolojik prognoz skoruna dayandırılmalı ve aileyle prognostik değerlendirme aynı anda karara bağlanmalıdır.',
        d: false,
        n: 'Yanlış. Kılavuz WLST tartışmalarının nörolojik prognoz değerlendirmesinden ayrı tutulmasını ve yaş, komorbidite, organ işlevi ile hasta tercihlerinin de dikkate alınmasını önerir [[L02 s. 8]].'
      },
      {
        t: 'Taburculuk sonrası 3 ay içinde yapılacak yapılandırılmış takipte yalnız hastanın değil, ortak hayatta kalan yakınların (co-survivors) da duygusal sorunları ve yaşam rolleri sorgulanmalıdır.',
        d: true,
        n: 'Doğru. 2025 kılavuzu ≤3 aylık takibe ortak hayatta kalanların davet edilmesini ve duygusal/rol etkilerinin sorulmasını önerir; ortak hayatta kalanlara vurgu 2021’e göre güçlenmiştir [[L02 s. 3, 9]].'
      },
      {
        t: 'Nedeni açıklanamayan kardiyak arrest hastalarında toksikoloji ve genetik kan örneği, kardiyak MRG, sodyum kanal blokeri testi ve egzersiz testi içeren kapsamlı inceleme ve uzun süreli takip önerilir.',
        d: true,
        n: 'Doğru. 2025 sürümüne yeni eklenen bu öneri, yüksek aritmi nüksü riski ve kalıtsal aile taraması açısından önerilir [[L02 s. 3, 9]].'
      },
      {
        t: 'KPR sonrası dolaşımı dönüp ardından ölüm sürecine ilerleyen tüm hastalar, beyin ölümü gerçekleşmese bile WLST sonrası dolaşım ölümü (DCD) dahil organ bağışı açısından değerlendirilmelidir.',
        d: true,
        n: 'Doğru. Hem beyin ölümü (DBD) hem de WLST kararı verilen olgularda DCD açısından tüm hastaların değerlendirilmesi ve kayıt altına alınması önerilir [[L02 s. 9]].'
      },
      {
        t: 'Komadaki bir hastada ROSC sonrası 24. saatte çekilen ilk beyin BT normal ise, hasta ≥72–96 saatte hâlâ komada olsa dahi yeni BT veya MRG çekilmesine gerek yoktur.',
        d: false,
        n: 'Yanlış. Hasta 72–96. saatte hâlâ bilinçsizse ve ilk beyin BT’de HIBI bulgusu yoksa beyin BT’nin tekrarlanması açıkça önerilmektedir [[L02 s. 8]].'
      }
    ]
  );
})();
