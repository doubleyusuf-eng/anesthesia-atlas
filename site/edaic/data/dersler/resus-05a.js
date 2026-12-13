VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs05a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const satir = (ad, ...h) => `<tr><th scope="row">${ad}</th>${h.map((x) => `<td>${x}</td>`).join('')}</tr>`;

  const NAV = [
    ['akim', 'Akım neden durur?'],
    ['basi', 'Bası sayısı'],
    ['sok', 'Tek şok, ardışık şok'],
    ['izlem', 'Fizyolojik izlem'],
    ['havayolu', 'Ventilasyon ve kapnografi'],
    ['ilac', 'NEA, asistoli, ilaçlar'],
    ['eko', 'Arrestte eko'],
    ['mekanik', 'Mekanik bası'],
    ['lvad', 'LVAD’li hasta'],
    ['tyk', 'Total yapay kalp'],
    ['ekpr', 'EKPR ve sonrası'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/resus/05a'] = {
    grup: 'dersler',
    eyebrow: 'Resüsitasyon · Bölüm 5 · Ders 05a · Miller ek',
    baslik: 'Yüksek kaliteli KPR fizyolojik izlemi (ETCO₂, CPP), LVAD hastasında arrest yönetimi ve EKPR (ECMO-KPR)',
    lede: `Hipoksik olmayan arrestin ilk dakikalarında dokuya oksijen sunumunu öncelikle kan akımı sınırlar. ${K8('1154')} Bu ders akımı hasta başında nasıl değerlendireceğinizi ve göğüs basısının işe yaramadığı ya da yetmediği hastada ne yapacağınızı anlatır.`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="rs05a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="rs05a-akim">
  <h2>Kalp durunca kan ne zaman durur?</h2>
  <p class="intro">Kalp durduğu anda kan akımı kesilmez; aort ile sağ kalp arasındaki basınç farkı bitene kadar sürer. ${K8('1154')}</p>
  ${sekil('akim', 'Basınç farkı eriyor, basılar onu geri getiriyor', `Eğriler şematiktir; eşitlenme süresi ve KPR debisi kitaptandır. ${K8('1154')}`)}
  <p>Pulmoner arter ile sol atriyum arasında da aynı süreç işler. Fark azaldıkça sol kalbin dolumu azalır, sağ kalbin dolumu artar ve venöz kapasitans damarları genişler. Yaklaşık 5 dakika sonra basınçlar eşitlenir; koroner ve serebral akım durur. ${K8('1154')}</p>
  <ul>
    <li><strong>Basıda:</strong> Transözofageal eko (TÖE), triküspit ve mitral kapakların kapandığını, iki ventrikülün küçüldüğünü ve kanın arterlere atıldığını gösterir. ${K8('1154')} Kardiyak ve torasik pompa kuramları <a href="#/dersler/resus/02a">Ders 02a</a>’dadır; torasik pompada geriye akımı torasik girişteki venöz kapaklar önler. ${K8('1154')}</li>
    <li><strong>Gevşemede:</strong> Sistemik venlerle göğüs boşluğu arasındaki basınç farkı kalbi doldurur. ${K8('1154')}</li>
    <li><strong>Aşırı ventilasyonda:</strong> Göğüs içi basınçtaki küçük bir artış bile venöz dönüşü, koroner ve serebral perfüzyonu ve spontan dolaşımın geri dönüş (SDGD, İngilizce ROSC) şansını azaltır. ${K8('1154')}</li>
  </ul>
  <p>Kesintisiz ve etkili basıyla bile debi, normalin en iyi %25–30’udur. Neden hipoksi değilse akciğerdeki oksijen ilk birkaç dakika yeterlidir; bu yüzden bası soluktan önce gelir. ${K8('1154')} Kitap, asfiksi ve suda boğulmada önce ventilasyon önerir. ${K8('1158')}</p>

  <div class="tbl-wrap"><table class="tbl"><caption>Kitapta bildirilen arrest sonuçları ${K8('1154')}</caption>
    <thead><tr><th scope="col">Grup</th><th scope="col">Sağkalım (ABD’de taburculuğa kadar)</th></tr></thead>
    <tbody>
      ${satir('ABD, hastane dışı (travma dışı, resüsite edilen erişkin)', '%10,4')}
      ${satir('ABD, hastane içi erişkin', '%22,3–25,5')}
      ${satir('Avrupa, hastane dışı', '%2,6–10,7 (genel sağkalım)')}
    </tbody></table></div>
  <p>ABD’de kardiyak arrest yılda 500.000’den fazla ölüme yol açar. Hastane dışı arrestlerin %70’i evde olur, yaklaşık %50’sinin tanığı yoktur. ${K8('1154')} Ani arrest sonrası ölümlerin çoğu ilk 24 saattedir. ${K8('1154')}</p>
  <p>Modern KPR’nin parçaları 1950’lerden başlayarak birleşti: Elam ve Safar ağızdan ağza ventilasyonu, Kouwenhoven göğüs basısını, Beck ve Zoll defibrilasyonu getirdi. İlk uzlaşı standartları 1966’da yayımlandı. ${K8('1154')} Kitabın önerileri Amerikan Kalp Derneği (AHA) 2015 kılavuzuna ve 2017 güncellemesine dayanır; kılavuz artık beş yılda bir değil, sürekli kanıt değerlendirmesiyle yenilenir. ${K8('1154–1155')} Güncel Avrupa önerileri <a href="#/dersler/literatur/01">ERC 2025 dersindedir</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-basi">
  <h2>Hız ve kesintiler bası sayısını nasıl etkiler?</h2>
  <p class="intro">Toplam bası sayısı, SDGD’nin önemli bir belirleyicisidir ve iyi nörolojik işlevle sağ kalma olasılığıyla ilişkilidir. Onu iki şey belirler: bası hızı ve bası fraksiyonu, yani KPR süresinin bası yapılan bölümü. ${K8('1157')}</p>
  ${sekil('sayac', 'İki dakikada kaç bası verdiniz?', `Sayı = hız × fraksiyon × 2 dk (atlasın hesabı). Derinlik çizimi şematiktir. ${K8('1157')}`)}
  <ul>
    <li><strong>Hız 100–120/dk.</strong> Üst sınır sonradan eklendi; çünkü büyük bir kayıt çalışmasında 140/dk’nın üzerindeki hız yetersiz derinlikle birlikteydi. ${K8('1157')}</li>
    <li><strong>Derinlik en az 5 cm, en çok 6 cm.</strong> Geri bildirim cihazları, basıların derin değil çoğu kez fazla sığ olduğunu gösterir. Cihaz yoksa derinliği kestirmek zordur. ${K8('1157')}</li>
    <li><strong>Tam geri esneme.</strong> Aşırı hızlı ve hevesli bası göğsün esnemesini ve venöz dönüşü bozar. ${K8('1157')}</li>
    <li><strong>Kesinti 10 saniyenin altında.</strong> ${K8('1156')} Hava yolu, soluk ve otomatik eksternal defibrilatör (OED) analizi için verilen araları azaltmak fraksiyonu yükseltir. ${K8('1157')}</li>
    <li><strong>Basıyı yapan 2 dakikada bir,</strong> yorulduysa daha erken değişir. ${K8('1160')}</li>
  </ul>

  <div class="tbl-wrap"><table class="tbl"><caption>Yaşa göre yüksek kaliteli KPR (AHA 2015) ${K8('1156')}</caption>
    <thead><tr><th scope="col">Bileşen</th><th scope="col">Erişkin ve adolesan</th><th scope="col">Çocuk (1 yaş–puberte)</th><th scope="col">Bebek (&lt;1 yaş, yenidoğan hariç)</th></tr></thead>
    <tbody>
      ${satir('İleri hava yolu yokken bası/soluk', '30:2 (1 ya da 2 kurtarıcı)', '1 kurtarıcı 30:2; 2 veya daha fazla 15:2', '1 kurtarıcı 30:2; 2 veya daha fazla 15:2')}
      ${satir('Derinlik', 'En az 5 cm, en çok 6 cm', 'Ön-arka çapın en az 1/3’ü, yaklaşık 5 cm', 'Ön-arka çapın en az 1/3’ü, yaklaşık 4 cm')}
      ${satir('El', 'İki el, sternumun alt yarısı', 'Sternumun alt yarısına iki el, çok küçük çocukta bir el olabilir', 'Tek kurtarıcı: iki parmak. En az iki kurtarıcı: göğsü saran ellerle iki başparmak. Her ikisinde göğüs ortası, meme başları çizgisinin hemen altı')}
      ${satir('Yalnızsanız yardım çağırma', 'Telefon yoksa önce yardım çağırıp OED alın, sonra KPR; yanınızda biri varsa onu gönderin', 'Tanıklı kollaps: erişkin gibi. Tanıksız: önce 2 dk KPR, sonra yardım ve OED', 'Tanıklı kollaps: erişkin gibi. Tanıksız: önce 2 dk KPR, sonra yardım ve OED')}
    </tbody></table></div>
  <p>AHA 2015 tablosunda ileri hava yolu varken tüm yaşlarda 100–120/dk sürekli bası ve 6 saniyede bir soluk (10/dk) verilir. ${K8('1156')}</p>

  <div class="note plain"><b>Atlas notu.</b> AHA 2025, bebeklerde iki parmak tekniğinin yerine tek elin topuğunu veya göğsü kavrayan iki başparmak tekniğini önerir. İleri hava yoluyla KPR sırasında bebek ve çocuklarda güncel AHA önerisi dakikada 20–30 soluktur.</div>
  <p>Tek kurtarıcı, asfiksi düşünülmeyen erişkinde dolaşım, hava yolu ve solunum sırasını (C-A-B) izler. Hastanede ise bası, hava yolu, soluk, ritim ve şok, eğitimli bir ekipte eşzamanlı ve önceden paylaşılmış görevlerle yürür. Doğru ritim analizi için basıya ara vermek hâlâ gerekebilir; analizden hemen sonra basıya dönün. ${K8('1156')}</p>

  <h3>Tanıma ve tanık kurtarıcı</h3>
  <p>Önce ortam güvenliğini ve yanıtı kontrol edin. Yanıtsızsa yardım isteyin, acil sistemi etkinleştirin ve OED getirtin. Normal solunum ve nabız varsa ekip gelene kadar izleyin. ${K8('1155')} Profesyoneller de zayıf nabzı bulmakta zorlanır. Nabız ve solunuma aynı anda, en çok 10 saniye bakın; normal solunum ve kesin nabız yoksa KPR’ye başlayın. Nöbet benzeri hareket ya da agonal solunum yanıltmasın: yanıtsız ve solunumu anormalse arrest varsayılır. ${K8('1156')} AHA 2015 erişkin algoritmasında nabız var, normal solunum yoksa 5–6 saniyede bir soluk (10–12/dk) verin, nabza 2 dakikada bir bakın. Nabız kaybolursa KPR’ye başlayın. ${K8('1155')} Opioid şüphesi <a href="#/dersler/resus/05b">Ders 05b</a>’dedir.</p>
  <p>Hastane dışında sağkalımı tanık KPR’si ve şoklanabilir ritimde defibrilasyon belirler. Hastane içinde buna, arrestten önce kötüleşen hastayı fark etmek eklenir. ${K8('1157')} Kardiyak nedenli erişkin arrestinde yalnız bası ile bası + soluk benzer sağkalım verir; telefonda tarif etmesi de kolaydır. Boğulmada, uzamış KPR’de ve çocukta eğitimli kişi soluk da verir. ${K8('1157')} Tanık en azından göğüs basısı yapar ve OED hazır olana, ekip devralana ya da hasta hareket edene kadar sürdürür. ${K8('1157')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-sok">
  <h2>Neden tek şok, hemen ardından bası?</h2>
  <p class="intro">Şok ventriküler fibrilasyonu (VF) sonlandırsa bile etkili dolaşım hemen başlamayabilir. Tipik olarak kısa bir asistoli ya da nabızsız elektriksel aktivite (NEA) dönemi gelir, bu sırada basılar organ perfüzyonunu ve ilaçların dolaşımını sağlar. ${K8('1158')}</p>
  ${sekil('sok', 'Şoktan sonraki ilk saniyeler', `EKG, basınç izleri ve zaman ölçeği şematiktir. Üçlü dizide VF son şoka kadar sürer. ${K8('1158')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Şok stratejisinde kanıt</caption>
    <thead><tr><th scope="col">Soru</th><th scope="col">Yanıt</th></tr></thead>
    <tbody>
      ${satir('Önce bası mı, şok mu?', `Eski öneri, tanıksız arrestte ya da KPR 4 dakikadan çok gecikmişse önce basıydı. İki randomize çalışma yarar göstermedi. Tanıklı arrestte defibrilatörü gelir gelmez kullanın; gelene ve hazırlanana kadar basın. ${K8('1157')}`)}
      ${satir('Tek şok mu, üç ardışık şok mu?', `Tek şok + 2 dk KPR ile aralarda 1 dk KPR yapılan üçlü şok dizileri arasında 1 yıllık sağkalım ve VF nüksü farksızdı. Öneri tek şoktur. ${K8('1158')}`)}
      ${satir('Ardışık şokun yeri', `Yalnız kalp cerrahisinde ya da invazif izlemli ve pedleri takılı hastada kateter laboratuvarında düşünülür. ${K8('1158')} Bir çalışmada, hastanede monitörlü VF/VT arrestinde ardışık şok daha yüksek SDGD ve sağkalımla birlikteydi. ${K8('1158')}`)}
      ${satir('Enerji', `Monofazik tek 360 J. ${K8('1157')} Bifazikte 150–200 J genellikle yeter ${K8('1157')}; algoritmada öncelik üretici önerisidir (örnek ilk doz 120–200 J). ${K8('1160')} Cihazı tanımıyorsanız en yüksek enerjiyi seçin. ${K8('1158')}`)}
      ${satir('Sonraki şok', `Sabit ya da artan enerji üreticiye göre seçilir. ${K8('1158')} Artan enerji stratejisinde VF sonlanana kadar enerji artırılır; ritim nüks ederse daha önce işe yarayan enerji kullanılır. ${K8('1159')}`)}
    </tbody></table></div>
  <p>Manuel defibrilatörle de OED sırası geçerlidir: pedler takılırken bas, şoktan hemen sonra bas, ritme 2 dakika sonra bak, yalnız VF ve nabızsız hızlı ventriküler taşikardiyi (VT) şokla. ${K8('1158')} İlk şokla dolaşım dönmezse ileri hava yolu olmayan hastada 2 dakika, 5 döngü 30:2 demektir. ${K8('1159–1160')} SDGD’nin belirgin kanıtı varsa bu süre beklenmez. ${K8('1159')} Bu aralıkta, basıyı kesmeden periferik damar yolu açılır; supraglottik araç ya da entübasyon düşünülebilir. ${K8('1160')}</p>
  <p>VF ve nabızsız VT, erişkinin tanıklı arrestinde en sık ${K8('1157')} ve en tedavi edilebilir ritimlerdir. Sağkalımı artıran ilaç değil, erken şoktur; halka açık yerlere OED konmasının nedeni budur. ${K8('1159')} OED 1979’da tanıtıldı; ritmi kendisi çözümler, eğitimli tanık pedleri takıp istenince düğmeye basar. ${K8('1157')}</p>
  <p>KPR, VF’yi çoğu kez düzeltmez; miyokarda oksijen ve enerji taşıyıp VF süresini uzatır ve şoka zaman kazandırır. ${K8('1157')} Bifazik dalga biçimlerinin birbirine üstünlüğü gösterilmemiştir. ${K8('1158')} Cihazlar, sahadaki gecikme ve ritme göre enerji <a href="#/dersler/resus/02b">Ders 02b</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-izlem">
  <h2>Bası akım üretiyor mu? Monitörden okuyun</h2>
  <p class="intro">Dakika ventilasyonu ve CO₂ üretimi sabitken soluk sonu CO₂ (PETCO₂, ETCO₂) değişiklikleri akciğer kan akımını, dolayısıyla kalp debisini izler. ${K8('1158')}</p>
  ${sekil('izlem', 'Zayıf bası, iyi bası, dolaşımın dönüşü', `Dalgalar ve monitör değerleri örnektir. Eşikler kitaptandır. ${K8('1158')} ${K8('1160')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Hangi sayı ne söyler?</caption>
    <thead><tr><th scope="col">Ölçüm</th><th scope="col">Eşik ve anlamı</th></tr></thead>
    <tbody>
      ${satir('PETCO₂', `&lt;10 mmHg: bası kalitesini düzeltin. ${K8('1160')} Entübasyon sonrası 5.–10. dakikalar arasındaki her değerlendirmede o ana kadarki en yüksek PETCO₂’nin 20 mmHg’yi aşması, matematiksel modellerde SDGD’nin en iyi öngörücüsüydü. ${K8('1158')}`)}
      ${satir('Arter hattı, gevşeme (diyastol) basıncı', `&lt;20 mmHg: bası kalitesini düzeltin. ${K8('1160')}`)}
      ${satir('SDGD', `Nabız ve kan basıncı; PETCO₂’de ani ve kalıcı artış (tipik olarak ≥40 mmHg); arter hattında spontan dalga. ${K8('1160')}`)}
      ${satir('Koroner perfüzyon basıncı (CPP), santral venöz satürasyon', `Yardımcıdır, ama daha karmaşık kateter ya da cihaz ister. ${K8('1158')} CPP = aort diyastolik basıncı − sağ atriyum diyastolik basıncı. Periferik diyastolik basınç CPP’yi dolaylı yansıtır. [[K7 s. 2392]] Santral venöz oksijen satürasyonu (ScvO₂) için %30 eşiği <a href="#/dersler/resus/02a">Ders 02a</a>’dadır.`)}
    </tbody></table></div>
  <p>PETCO₂ ve arter basıncının üstünlüğü, basıya ara vermeden sürekli okunmalarıdır. Her iki ölçümde de ani artış SDGD’yi düşündürür. PETCO₂’yi kontrollü ventilasyonla yorumlayın. ${K8('1158')} Kitap, erişkinde endotrakeal tüp ya da supraglottik araç varken bu izlemi AHA 2015’in sınıf I önerisi olarak aktarır. ${K8('1158')} Kitabın yayımlandığı tarihte KPR’yi bu hedeflere göre ayarlamanın sağkalımı ya da nörolojik sonucu iyileştirdiğini sınayan klinik çalışma bildirilmemişti. ${K8('1158')}</p>
  <p><strong>Bireyselleştirilmiş KPR</strong> aynı düşünceyi sürdürür. VF dalgasından hesaplanan amplitüd spektral alanındaki (AMSA) değişim 285 hastada şok sonrası SDGD’yi öngördü. Bası artefaktını EKG’den süzen yazılım, basıyı kesmeden ritim analizini hedefler ama özgüllüğü düşüktür. İvmeölçerli geri bildirim kılavuza uyumu artırabilir. Basıyla eşzamanlı ventilasyon domuzda, basıncı düşürmeden PaO₂’yi yükseltmiştir. ${K8('1181')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-havayolu">
  <h2>Kapnograf düz çiziyorsa tüp nerede?</h2>
  <p class="intro">Tüpün yerini doğrulamanın en güvenilir yolu sürekli dalga biçimli kapnografidir; yine de KPR’de iki yönde de yanılabilir. ${K8('1159')}</p>
  ${sekil('tup', 'Doğru yer, yanlış dalga: kapnografiyi yanıltan durumlar', `Dalga biçimleri şematiktir. ${K8('1159')}`)}
  <ul>
    <li><strong>Yanlış pozitif:</strong> Balon-maske mideye CO₂ içeren gaz üflemişse özofagustaki tüp ilk birkaç solukta CO₂ gösterebilir. ${K8('1159')}</li>
    <li><strong>Yanlış negatif:</strong> Tüp trakeadadır ama pulmoner emboli, düşük debi ya da ağır obstrüktif akciğer hastalığı yüzünden CO₂ gelmez. ${K8('1159')}</li>
    <li><strong>Dalga biçimli kapnograf yoksa:</strong> dalgasız CO₂ dedektörü, fiberoptik skop, özofagus dedektörü ya da deneyimli kişinin ultrasonu. Göğüs hareketi ile akciğer ve mide oskültasyonu her durumda eklenir. ${K8('1159')}</li>
  </ul>
  <p>Vücut yapısı, düşük akım ve eşzamanlı görevlerin dağıttığı dikkat, klinik doğrulamayı arrestte güçleştirir. ${K8('1159')}</p>
  <p><strong>Araç seçimi.</strong> İlk yaklaşım çoğu kez baş geri–çene yukarı veya çeneyi öne itme manevrasıyla balon-maske ventilasyonudur. Balon-maske ile ileri hava yolu arasında sağkalım ya da nörolojik sonuç farkını gösterecek yeterli kanıt yoktur. Entübasyonun supraglottik araca üstünlüğü de gösterilmemiştir. Seçimi uygulayıcının becerisi ve basıya en az ara verme koşulu belirler. ${K8('1158')}</p>
  <p><strong>Ventilasyon.</strong> Düşük debide akciğerden az oksijen alınır ve ventilasyon gereksinimi azalır. ${K8('1158')} Balon-maskeyle 30 basıya yaklaşık 1’er saniyelik 2 soluk, ileri hava yoluyla 6 saniyede 1 soluk verin. ${K8('1159')}</p>
  <p><strong>Oksijen.</strong> KPR sürerken olabilecek en yüksek oksijen konsantrasyonunu verin. Arrest sonrası hiperoksiye ilişkin zarar verileri doğrudan KPR’ye genellenemez, çünkü düşük akımda sunumun talebi aşması beklenmez. ${K8('1158–1159')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-ilac">
  <h2>Şoklanamayan ritim: nedeni bul, adrenalini erken ver</h2>
  <p class="intro">Adrenalinin arrestteki yararı başlıca α etkisinden gelir: koroner ve serebral perfüzyon basıncını yükseltir. β etkisi tartışmalıdır; miyokardın işini artırıp subendokardiyal perfüzyonu azaltabilir. ${K8('1160')}</p>
  ${sekil('adrenalin', 'Adrenalin basının ürettiği akımı nereye yönlendirir?', `Damar çapları ve basınç çubukları şematiktir. ${K8('1160')}`)}
  <p><strong>Zaman ritme göre değişir.</strong> Asistoli ve NEA’da erken adrenalin daha çok SDGD, taburculuk ve nörolojik sağkalımla ilişkilidir; arrestin başında verin. ${K8('1160–1161')} VF/nabızsız VT’de en uygun zaman için yeterli kanıt yoktur. ${K8('1161')} AHA 2015 algoritmasında doz her iki dalda 3–5 dakikada bir 1 mg IV/IO’dur. Şoklanabilir ritimde ilk şoktan sonra damar veya kemik içi yol açılır, ritim sürerse ikinci şoktan sonra adrenalin, üçüncüden sonra amiodaron verilir. Her şoku 2 dakika KPR izler. ${K8('1160')}</p>
  <p><strong>Yüksek doz</strong> rutin verilmez. İstisnalar: β bloker ya da kalsiyum kanal blokeri doz aşımı ve dozun gerçek zamanlı fizyolojik ölçüme göre ayarlandığı hasta. ${K8('1160')}</p>

  <h3>NEA: 5H ve 5T’yi hastaya göre sıralayın</h3>
  <p>NEA, nabız alınamazken EKG’de organize elektriksel aktivite olmasıdır. ${K8('1159')} Listenin tamamı <a href="#/dersler/resus/02c">Ders 02c</a>’dedir. Burada önemli olan, ortamın ilk şüpheyi belirlemesidir.</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Ortama göre ilk düşünülecekler ${K8('1159')}</caption>
    <thead><tr><th scope="col">Ortam</th><th scope="col">Olası neden</th></tr></thead>
    <tbody>
      ${satir('Solunum yetmezliği', 'Ağır hipoksi')}
      ${satir('Travma', 'Hipovolemi, kardiyak tamponad, tansiyon pnömotoraks')}
      ${satir('Ameliyat sırası ve sonrası, beklenmedik arrest', 'Akut masif pulmoner tromboemboli, hava embolisi')}
      ${satir('İdiyoventriküler ritim', 'Ağır hiperkalemi, metabolik asidoz, doz aşımı (dijital, β bloker, kalsiyum kanal blokeri, trisiklik antidepresan)')}
    </tbody></table></div>
  <p>Kesin tedaviye kadar basılara hemen başlayıp 1 mg adrenalin verin; düzeltilmeyen NEA asistoliye ya da VF’ye dönebilir. ${K8('1159')} <strong>Asistoli,</strong> elektriksel aktivitenin tam ve sürekli yokluğudur; aynı yolu izler ve prognozu çok kötüdür. Agonal bradikardi ve ince VF’den ayırın. Özellikle tanıklı arrestte bası, oksijen ve IV adrenalinle resüsitasyona başlayın. Atropin artık önerilmez. ${K8('1159')}</p>

  <div class="tbl-wrap"><table class="tbl"><caption>Öteki ilaçlar: ne bekleyebilirsiniz?</caption>
    <thead><tr><th scope="col">İlaç</th><th scope="col">Yeri</th></tr></thead>
    <tbody>
      ${satir('Amiodaron', `Bası, şok ve vazopresöre yanıtsız VF/nabızsız VT’de düşünülebilir. ${K8('1161')} IV/IO 300 mg, ikinci doz 150 mg. ${K8('1160')}`)}
      ${satir('Lidokain', `Amiodaronun seçeneğidir. ${K8('1161')}`)}
      ${satir('Antiaritmiklerin amacı', `Ritmi kendileri çevirmez; şokla birlikte perfüzyon ritminin dönmesini ve sürmesini kolaylaştırırlar. Bazıları SDGD ve hastaneye yatışı artırır, hiçbirinin iyi nörolojik sonuçlu ya da uzun dönem sağkalımı artırdığı kanıtlanmamıştır. ${K8('1161')}`)}
      ${satir('Vazopressin', `Hastane dışı arrestte 40 ünite IV, tek başına ya da adrenalinle ek yarar göstermedi; algoritmadan çıkarıldı. ${K8('1161')}`)}
      ${satir('Magnezyum, bikarbonat', `VF/nabızsız VT’de magnezyum, genel arrest tedavisinde bikarbonat rutin verilmez. ${K8('1161')}`)}
      ${satir('Steroid', `Hastane içi arrestte vazopresörlerle birlikte SDGD’yi iyileştirdi, ama rutin öneri için yeni çalışma gerekir. Hastane dışında tek başına yararı tutarsızdır, rutin önerilmez. ${K8('1161')}`)}
    </tbody></table></div>
  <p>Kitabın anahtar noktalarında steroid–vazopresör yararı hastane dışı arreste bağlanır. ${K8('1153')} Tabloda, çalışmayı hastane içi arrest kapsamında anlatan bölüm metni esas alındı. ${K8('1161')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-eko">
  <h2>Ekokardiyografi nedeni ve kalbin hareketini gösterir</h2>
  <p class="intro">Yatak başı eko; volüm durumunu, ventrikül ve kapak işlevini, tamponadı, pulmoner emboliyi ve tansiyon pnömotoraksı değerlendirmeye yardım eder. Gerçek bir arrestte uygulaması ve yorumu çok daha zordur. ${K8('1163')}</p>
  ${sekil('tee', 'TÖE probu neden basıların yolunda değildir?', `Atlas için üretilmiş anatomik resim. ${K8('1163')}`)}
  <p><strong>TÖE’nin üstünlüğü,</strong> bası sürerken kalbi kesintisiz görmesidir. Kontraktilite ve bası kalitesi hakkında bilgi verir; vücut pozisyonu, cilt altı hava ve göğüs hareketinden daha az etkilenir. Arrest nedenini tanımada duyarlılığı ve özgüllüğü orta düzeydedir, prognoza etkisi belirsizdir. ${K8('1163')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Ekoda spontan kalp hareketi neyi öngörür? (meta-analiz) ${K8('1164')}</caption>
    <thead><tr><th scope="col">Sonuç</th><th scope="col">Duyarlılık</th><th scope="col">Özgüllük</th></tr></thead>
    <tbody>
      ${satir('SDGD', '%95', '%80')}
      ${satir('Hastaneye yatışa kadar sağkalım', '%90', '%78')}
    </tbody></table></div>
  <p>Spontan hareket yoksa iyi sonuç olasılığı düşüktür; bu bulgu sonlandırma kararında yalnızca yardımcıdır. Yorum kullanıcıya bağlıdır: ağır bradikardide iki kasılma arası, duran kalp sanılabilir. ${K8('1164')} Ultrasonu yetkin kişi yapar ve standart arrest tedavisini aksatmaz. ${K8('1163')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-mekanik">
  <h2>Mekanik bası cihazı: kazancı kurulumda kaybedebilirsiniz</h2>
  <p class="intro">Elle bası yorgunluktan, beceri farkından, şok ve kurtarıcı değişimi aralarından etkilenir; nakilde daha da zordur. ${K8('1161')} Cihazın vaadi, aynı hız ve derinlikte kesintisiz basıdır. ${K8('1162')}</p>
  ${sekil('mekanik', 'Kurulum sırasında kaybedilen basılar', `Çalışmada ortalama kurulum süresi 36 saniyeydi. ${K8('1162')} Şeritler şematiktir. Kayıp hesabında kurulum boyunca basıya ara verildiği varsayılır.`)}
  <p>İlk deneysel çalışmalar daha iyi organ perfüzyon basıncı, daha çok serebral akım ve daha yüksek PETCO₂ gösterdi. Cihaz, bası sürerken şok vermeye de izin verir. Buna karşın büyük randomize çalışmada 6 aya kadar sağkalım ve nörolojik sonuç elle basıyla aynıydı. Olası açıklama, cihaz takılırken verilen uzun aradır. ${K8('1162')}</p>
  <p><strong>Standart hâlâ elle basıdır.</strong> Eğitimli ekip, elle basının zor ya da tehlikeli olduğu şu durumlarda cihazı seçebilir: ${K8('1162')}</p>
  <ul>
    <li>kurtarıcı sayısı az,</li>
    <li>KPR uzuyor,</li>
    <li>hipotermik arrest,</li>
    <li>ekstrakorporeal KPR hazırlığı. ${K8('1162')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs05a-lvad">
  <h2>LVAD’li hastada nabız yoksa arrest mi?</h2>
  <p class="intro">Sürekli akımlı sol ventrikül destek cihazı (LVAD) nabız dalgası üretmeyebilir. Hasta hemodinamik olarak stabilken EKG’de ritim olup nabzın alınamamasına <strong>psödo-NEA</strong> denir. ${K8('1161')} Bu yüzden nabız yokluğu, arresti düşük akımdan ayırmaz. ${K8('1161')}</p>
  ${sekil('lvadresim', 'Önce cihazı tanıyın', `Atlas için üretilmiş genel görünüm; marka ve modele göre değişir.`)}
  <p>Manşonla kan basıncını ve oksijen satürasyonunu ölçmek de zor olabilir. ${K8('1161')} Kararı en çok doku perfüzyonu yönlendirir: cilt rengi ve kapiller dolum makul göstergelerdir. ${K8('1161')} Mekanik destekle eve çıkan hastaların çoğunda dayanıklı LVAD vardır; cihazlar sağ ventrikülü ya da iki ventrikülü de destekleyebilir. ${K8('1161')} Pompanın çalışması <a href="#/dersler/klinik/04e">Klinik 04e</a> ve <a href="#/dersler/klinik/03h">03h</a> derslerindedir.</p>
  <div class="note plain"><b>Atlas notu.</b> Kitaptaki 2017 algoritması pompayı yeniden çalıştırmayı basıdan önce gösterir. AHA 2025, kalıcı LVAD taşıyan yanıtsız ve perfüzyonu yetersiz hastada göğüs basısı önerir, basıya hemen başlayıp cihazla ilgili düzeltilebilir nedenleri eşzamanlı araştırmayı makul bulur.</div>
  ${sekil('lvad', 'Yanıtsız LVAD hastası (AHA 2017): bası kararı', `AHA 2017 uzman görüşü algoritması, atlas çizimi. ${K8('1162')}`)}
  <p><strong>Kitaptaki algoritmayı okurken</strong></p>
  <ul>
    <li>PETCO₂ &gt;20 mmHg eşiği yalnız endotrakeal tüp ya da trakeostomiyle ventile edilen hastada geçerlidir. Supraglottik araçta değer yanlış yüksek çıkabilir. ${K8('1162')}</li>
    <li>Cihazın çalışması basıyı dışlamaz. Pompa çalışırken perfüzyon kötü, ortalama arter basıncı (OAB) ≤50 mmHg ve PETCO₂ ≤20 mmHg ise bası yapılır. ${K8('1162')}</li>
    <li>Kitap, yaşam belirtisi olmayan LVAD hastasında tanık KPR’sinin göğüs basısını da içermesini önerir. ${K8('1161')}</li>
  </ul>
  <p><strong>Aritmi.</strong> Birçok taşiaritmi sağ ventrikül dolumunu bozsa da iyi tolere edilir. VT ya da VF’de kardiyoversiyon/defibrilasyon kararını, LVAD’siz hastadaki gibi, bilinç ve perfüzyon belirler. ${K8('1161')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-tyk">
  <h2>Total yapay kalpte bildiğiniz algoritma zarar verir</h2>
  <p class="intro">Total yapay kalpte (TYK) doğal ventriküller çıkarılmıştır. EKG’de ritim yoktur, sert mekanik ventriküller basıyla sıkışmaz. Tek gerçek tedavi cihazı yeniden çalıştırmaktır. ${K8('1161')}</p>
  ${sekil('tyk', 'TYK’li hasta: nabız varsa, nabız yoksa', `AHA 2017 uzman görüşü algoritması, atlas çizimi. ${K8('1163')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>TYK’de kullanmayın</caption>
    <thead><tr><th scope="col">Girişim</th><th scope="col">Neden?</th></tr></thead>
    <tbody>
      ${satir('Elle ya da mekanik göğüs basısı', `Ventriküller serttir, sıkıştırılamaz. ${K8('1161')} ${K8('1163')}`)}
      ${satir('EKG/telemetri, OED, defibrilasyon, kalp pili', `Uyarılacak miyokard ve elektriksel depolarizasyon yoktur. ${K8('1161')} ${K8('1163')}`)}
      ${satir('Antiaritmikler (lidokain, amiodaron)', `Aynı nedenle yararsızdır. ${K8('1161')} ${K8('1163')}`)}
      ${satir('Adrenalin, vazopressin', `<b>Kontrendike.</b> Art yükü artırır, cihaz işlevini bozar; pulmoner ödemle tam kollapsa yol açar. ${K8('1161')}`)}
    </tbody></table></div>
  <p>Olası hipovolemi için IV serum fizyolojik verin; üst sınır 1 L’dir. ${K8('1161')} ${K8('1163')} Gerekiyorsa ventilasyonu destekleyin ve hastayı bir an önce hastaneye ulaştırın. ${K8('1161')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-ekpr">
  <h2>EKPR: düşük akım süresini kısaltmak</h2>
  <p class="intro">Ekstrakorporeal KPR (EKPR), konvansiyonel KPR’ye yanıtsız arrestte dolaşımı ekstrakorporeal membran oksijenasyonu (ECMO) ile sağlamaktır. ${K8('1181')} Geçici destektir: seçilmiş hastada bir girişime ya da iyileşmeye köprü olur. ${K8('1182')}</p>
  ${sekil('ekprresim', 'Bası sürerken femoral kanülasyon', `Atlas için üretilmiş genel görünüm; kanül yerleri <a href="#/dersler/yogun/06b">Yoğun bakım 06b</a>’de ayrıntılıdır.`)}
  <p>Kitapta bildirilen arrest sonuçları iki döneme bağlıdır. <strong>Akımsız süre,</strong> dolaşımın durup basının henüz başlamadığı dönemdir. <strong>Düşük akımlı süre,</strong> KPR ile geçen dönemdir. Bu dönemde bası kalitesi sonucu etkiler. ${K8('1181')}</p>
  ${sekil('sure', 'Akımsız süre, düşük akım, ECMO akımı', `Debi düzeyi KPR için kitaptandır ${K8('1154')}; ECMO düzeyi ve süreler şematiktir.`)}
  <div class="cols">
    <div class="card"><h3>Daha iyi sonuçla ilişkili</h3>
      <ul>
        <li>Kısa düşük akım süresi ${K8('1181')}</li>
        <li>Şoklanabilir ritim ${K8('1181')}</li>
        <li>Daha yüksek arteriyel pH ${K8('1181')}</li>
        <li>Daha düşük serum laktatı ${K8('1181–1182')}</li>
      </ul>
      <p>Bulgular, hastane dışı arrest sonrası EKPR uygulananlardandır. ${K8('1182')}</p>
    </div>
    <div class="card"><h3>Kanıt ne diyor?</h3>
      <ul>
        <li>10 yayınlık meta-analizde EKPR, 3–6 ayda daha iyi sağkalım ve nörolojik sonuca doğru bir <em>eğilim</em> gösterdi. ${K8('1181')}</li>
        <li>ECMO öncesi laktatı ölümü öngören düzeyde olanların bile üçte birinde iyi sağkalım ve nörolojik sonuç bildirildi; bu gözlem tek başına bir dışlama eşiği tanımlamaz. ${K8('1182')}</li>
      </ul>
    </div>
  </div>
  <p>EKPR hazırlığında mekanik bası cihazı makul bir seçenektir. ${K8('1162')} Hastane içi sonuçlar, ekip koşulu ve “köprünün ucu” tartışması <a href="#/dersler/yogun/06a">Yoğun bakım 06a</a>’dadır.</p>
  <div class="note plain"><b>Atlas notu.</b> Kitaptan sonra üç randomize çalışma yayımlandı: ARREST (2020) dirençli VF’de taburculuğa kadar sağkalım yararı gösterdi, Prague OHCA (2022) ve INCEPTION (2023) birincil sonlanımda anlamlı fark bulmadı. ERC 2025, EKPR’yi uygulanabildiği yerde seçilmiş hastada kurtarma tedavisi olarak düşünür (<a href="#/dersler/literatur/01">ayrıntı</a>).</div>

  <h3>Henüz deneysel iki yaklaşım</h3>
  <ul>
    <li><strong>CARL (tüm vücudun kontrollü otomatik reperfüzyonu):</strong> Ekstrakorporeal cihaz; basıncı, akımı, sıcaklığı, asit-baz dengesini, oksijen içeriğini, ozmolariteyi ve elektrolitleri hastaya göre sürekli ayarlar. Amaç iskemi-reperfüzyon hasarını azaltmaktır. 120 dakika normotermik KPR’den sonra uygulanan bir hasta yaşadı; tek nörolojik kaybı omurilik yaralanmasına bağlı bacak güçsüzlüğüydü. ${K8('1182')}</li>
    <li><strong>EPR (gecikmiş resüsitasyon için acil koruma):</strong> Kanamadan arrest olan hastada dakikalar içinde 10 °C’ye kadar derin hipotermi, cerrahi hemostaza zaman kazandırmayı amaçlar; dolaşım sonra kardiyopulmoner baypas (KPB) ya da ekstrakorporeal dolaşımla geri verilir. Büyük hayvanlarda 2 saate kadar akımsız arrestten tam iyileşme bildirilmiştir. ${K8('1182')}</li>
  </ul>
  <p>Arrest sonrası sıcaklık yönetimi ve 72. saat prognozu <a href="#/dersler/resus/05b">Ders 05b</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-p1">
  <h2>Part I · Çoklu doğru–yanlış</h2>
  <p class="intro">Her önermeyi ayrı değerlendirin.</p>
  <div data-viz="mtf" data-q="rs05a-1"></div>
  <div data-viz="mtf" data-q="rs05a-2"></div>
  <div data-viz="mtf" data-q="rs05a-3"></div>
</section>

<section class="wrap blk ders-sec" id="rs05a-p2">
  <h2>Part II · SOE 4 · Resüsitasyon ve acil tıp</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Sürekli akımlı LVAD taşıyan bir hasta yanıtsız. Nabız alınamıyor ve manşonla kan basıncı ölçülemiyor. ${K8('1161–1162')} Nasıl değerlendirirsiniz, göğüs basısına nasıl karar verirsiniz?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Yardım ve yorum:</strong> Ekibi çağırırım. Sürekli akımda nabız yokluğu tek başına arrest demek değildir. ${K8('1161')}</li>
    <li><strong>Solunum ve perfüzyon:</strong> Gerekirse ventilasyonu desteklerim; cilt rengi, sıcaklığı ve kapiller doluma bakarım. ${K8('1162')}</li>
    <li><strong>Perfüzyon yeterliyse:</strong> LVAD dışı nedenleri ararım: hipoksi, kan şekeri, doz aşımı, inme. ${K8('1162')}</li>
    <li><strong>Perfüzyon yetersizse:</strong> LVAD Atlas notuna göre basıya başlarken eşzamanlı olarak cihazı değerlendiririm. Alarmlara bakar, pompa sesini dinlerim. ${K8('1162')}</li>
    <li><strong>Kitabın 2017 şemasında pompa çalışıyorsa:</strong> Ortalama arter basıncı &gt;50 mmHg ve/veya PETCO₂ &gt;20 mmHg ise bası yapmam, değilse yaparım. PETCO₂’ye yalnız trakeal tüp ya da trakeostomide güvenirim. ${K8('1162')}</li>
    <li><strong>2017 şemasında pompa çalışmıyorsa:</strong> Hatları ve güç kaynağını kontrol eder, kontrolörü değiştirmeyi düşünürüm. Çalışmazsa basıya başlarım. ${K8('1162')}</li>
    <li><strong>Sonrası:</strong> İleri yaşam desteği protokolünü izler, ventrikül destek cihazı (VAD) merkezini arar ve nakli düzenlerim. ${K8('1162')} VT/VF’de şok kararını bilinç ve perfüzyona göre veririm. ${K8('1161')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> 2017 şemasında dört karar noktası çizin: “Perfüzyon yeterli mi?”, “LVAD çalışıyor mu?”, “OAB &gt;50 mmHg ve/veya PETCO₂ &gt;20 mmHg mi?”, “Pompa yeniden çalıştı mı?”. Basıya giden iki yolu kalın işaretleyin. ${K8('1162')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> Aynı hastada total yapay kalp olsaydı neyi yapmazdınız? ${K8('1161')} KPR sırasında PETCO₂ 8 mmHg ise ne yaparsınız? ${K8('1160')} Trakeadaki tüpte CO₂ neden görülmeyebilir? ${K8('1159')} Şoktan sonra neden ritme hemen bakmazsınız? ${K8('1158')} EKPR için hangi hasta daha uygundur? ${K8('1181–1182')} Mekanik bası cihazı sağkalımı neden artırmamış olabilir? ${K8('1162')}</div>
</section>

<section class="wrap blk ders-sec" id="rs05a-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Arrestten yaklaşık 5 dakika sonra basınçlar eşitlenir ve koroner akım durur. En iyi bası debinin %25–30’unu sağlar. ${K8('1154')}</li>
    <li>Toplam bası sayısı ≈ hız (/dk) × bası fraksiyonu × süre (dk). 140/dk’nın üzerindeki hız sığ basıyla birliktedir. ${K8('1157')}</li>
    <li>PETCO₂ &lt;10 ya da diyastolik basınç &lt;20 mmHg: basıyı düzelt. PETCO₂’nin aniden yükselip yüksek kalması (tipik olarak ≥40 mmHg) SDGD’yi düşündürür. ${K8('1160')}</li>
    <li>Şoklanamayan ritimde adrenalin erken verilir, geri döndürülebilir neden aranır. ${K8('1159')} ${K8('1161')}</li>
    <li>Mekanik bası sağkalımı artırmadı; elle basının zor ya da tehlikeli olduğu yerde seçenektir. ${K8('1162')}</li>
    <li>LVAD’de nabza değil perfüzyona bakın. Pompa çalışsa bile bası gerekebilir. Güncel zamanlama için LVAD Atlas notuna bakın. ${K8('1161–1162')}</li>
    <li>Total yapay kalpte bası, şok ve antiaritmik yararsız, vazopresör kontrendikedir. ${K8('1161')}</li>
    <li>EKPR’de kısa düşük akım süresi, şoklanabilir ritim, yüksek pH ve düşük laktat iyi sonuçla ilişkilidir. ${K8('1181–1182')}</li>
  </ul>
  <div data-viz="tamam" data-modul="resus" data-bolum="05a"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/resus/04b">← KBRN tehditleri (sinir gazları, vezikan, radyolojik/biyolojik), dekontaminasyon, KKE ve yüksek bulaşıcılıklı pandemiler</a>
    <a href="#/dersler/resus/05b">Sonraki: Özel arrestler (opioid, akut inme), STEMI/aritmi yolakları ve 72. saat çoklu arrest sonrası nöroprognoz →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Resüsitasyon', onermeler });

  VERI.sorular['rs05a-1'] = soru(1, 'KPR fizyolojisi ve KPR etkinliğinin izlemi hakkında hangileri doğrudur?', 'K8 C2 B86 · Akım ve izlem', [
    { t: 'Etkili ve kesintisiz göğüs basısı, normal kalp debisinin yaklaşık %60’ını sağlar.', d: false, n: 'Yanlış. En iyi koşulda normal debinin %25–30’u elde edilir [[K8 C2 s. 1154]].' },
    { t: 'Dakika ventilasyonu ve CO₂ üretimi sabitken soluk sonu CO₂ değişiklikleri pulmoner kan akımını yansıtır.', d: true, n: 'Doğru. Bu koşullarda PETCO₂ akciğer kan akımı ve kalp debisinin güvenilir belirtecidir [[K8 C2 s. 1158]].' },
    { t: 'AHA 2015 algoritmasında gevşeme fazı arter basıncının 20 mmHg’nin altında olması, bası kalitesini düzeltmeyi gerektirir.', d: true, n: 'Doğru. Aynı kutuda PETCO₂ için sınır 10 mmHg’dir [[K8 C2 s. 1160]].' },
    { t: 'Miller 9. baskıda KPR’yi fizyolojik hedeflere göre yönlendirmenin sağkalımı artırdığını gösteren randomize klinik çalışmalar bildirilmiştir.', d: false, n: 'Yanlış. Kitap, bunun sağkalımı ya da nörolojik sonucu iyileştirip iyileştirmediğini araştıran klinik çalışma olmadığını belirtir [[K8 C2 s. 1158]].' },
    { t: 'Trakeaya doğru yerleşmiş tüpte, masif pulmoner emboli nedeniyle ekspirasyonda CO₂ saptanmayabilir.', d: true, n: 'Doğru. Pulmoner emboli, düşük debi ve ağır obstrüktif hastalık yanlış negatif sonuca yol açabilir [[K8 C2 s. 1159]].' }
  ]);

  VERI.sorular['rs05a-2'] = soru(2, 'Kitaptaki 2017 algoritmalarına göre mekanik dolaşım desteği olan hastada resüsitasyon hakkında hangileri doğrudur?', 'K8 C2 B86 · LVAD ve total yapay kalp', [
    { t: 'Total yapay kalpli nabızsız hastada adrenalin ve vazopressin kontrendikedir.', d: true, n: 'Doğru. Art yükü artırıp cihaz işlevini bozar, pulmoner ödem ve tam kollapsa yol açarlar [[K8 C2 s. 1161]].' },
    { t: 'Sürekli akımlı LVAD’si olan hastada nabız alınamaması kardiyak arrest tanısı koydurur.', d: false, n: 'Yanlış. Nabız yokluğu bu hastalarda yaygındır ve arresti düşük akımdan ayırmaz [[K8 C2 s. 1161]].' },
    { t: 'Yanıtsız LVAD hastasında PETCO₂ için 20 mmHg eşiği supraglottik araçla ölçüldüğünde de güvenle kullanılır.', d: false, n: 'Yanlış. Eşik yalnız endotrakeal tüp ya da trakeostomide kullanılır; supraglottik araç yanlış yüksek değer verebilir [[K8 C2 s. 1162]].' },
    { t: 'Perfüzyonu yetersiz hastada çalışmayan LVAD yeniden başlatılamıyorsa dıştan göğüs basısı uygulanır.', d: true, n: 'Doğru. Hatlar, güç kaynağı ve kontrolör denetlenir; cihaz çalışmazsa basıya başlanır [[K8 C2 s. 1162]].' },
    { t: 'Total yapay kalpli hastada VF’yi tanımak için EKG izlemi ilk basamaktır.', d: false, n: 'Yanlış. Doğal ventriküller çıkarıldığı için saptanabilir EKG yoktur; algoritma EKG ve telemetri kullanılmamasını söyler [[K8 C2 s. 1161]] [[K8 C2 s. 1163]].' }
  ]);

  VERI.sorular['rs05a-3'] = soru(3, 'Arrestte ilaç, ekokardiyografi, mekanik bası ve EKPR hakkında hangileri doğrudur?', 'K8 C2 B86 · İleri yöntemler', [
    { t: 'Şoklanamayan ritimde adrenalinin erken verilmesi daha iyi nörolojik sağkalımla ilişkilidir.', d: true, n: 'Doğru. Asistoli ve NEA’da erken uygulama SDGD, taburculuk ve nörolojik sağkalımda artışla ilişkilidir [[K8 C2 s. 1160–1161]].' },
    { t: 'Ekokardiyografide spontan kalp hareketinin SDGD’yi öngörmedeki duyarlılığı bir meta-analizde %95 bulunmuştur.', d: true, n: 'Doğru. Özgüllük %80’dir [[K8 C2 s. 1164]].' },
    { t: 'Büyük randomize çalışmada mekanik bası, elle basıya göre 6 aylık sağkalımı artırmıştır.', d: false, n: 'Yanlış. Altı aya kadar sağkalım ve nörolojik sonuçta fark görülmemiştir [[K8 C2 s. 1162]].' },
    { t: 'EKPR uygulanan hastane dışı arrest hastalarında kısa düşük akım süresi daha iyi sonuçla ilişkilidir.', d: true, n: 'Doğru. Şoklanabilir ritim, yüksek pH ve düşük laktat da iyi sonuçla ilişkilidir [[K8 C2 s. 1181–1182]].' },
    { t: 'EKPR için hazırlık yapılırken mekanik göğüs bası cihazı, eğitimli ekibin elinde makul bir seçenektir.', d: true, n: 'Doğru. Uzamış KPR, hipotermik arrest ve az kurtarıcı da aynı gruptadır [[K8 C2 s. 1162]].' }
  ]);
})();
