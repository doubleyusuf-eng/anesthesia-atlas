VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl37c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (basliklar, satirlar) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${basliklar.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map((s) => `<tr>${s.map((h, i) => (i ? `<td>${h}</td>` : `<th scope="row">${h}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['fark', 'Erişkinden farkı'],
    ['yontem', 'Hipotermi ve seyreltme'],
    ['prime', 'Prime solüsyonu'],
    ['hct', 'Hematokrit hesabı'],
    ['gaz', 'α-stat ve pH-stat'],
    ['kanul', 'Kanülasyon'],
    ['baslatma', 'Baypasa giriş'],
    ['dhsa', 'DHSA ve serebral perfüzyon'],
    ['glukoz', 'Glukoz'],
    ['organ', 'Böbrek ve akciğer'],
    ['stres', 'Stres yanıtı ve anestezi'],
    ['ayrilma', 'Baypasın sonlandırılması'],
    ['uf', 'Ultrafiltrasyon'],
    ['muf', 'MUF'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/37c'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 37 · Ders 37c · Miller ek',
    baslik: 'Pediatrik KPB: prime/hematokrit hesabı, α-stat vs pH-stat, DHSA, organ koruma ve modifiye ultrafiltrasyon (MUF)',
    lede: `Kardiyopulmoner baypas (KPB) yenidoğanı erişkinin nadiren gördüğü uçlara taşır: 18 °C, 20–30 mm Hg perfüzyon basıncı, dolaşımdaki kan hacminin 3–5 katına kadar seyreltme, hatta tam dolaşım durması. Bu ders seyreltmenin nasıl hesaplandığını, beynin nasıl korunduğunu ve fazla suyun nasıl geri alındığını anlatır. ${K8(918)} ${K8('925–926')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl37c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl37c-fark">
  <h2>Pediatrik KPB erişkin KPB’sinin küçüğü değildir</h2>
  <p class="intro">Devre ilkesi aynıdır (<a href="#/dersler/klinik/04a">KPB devresi, 04a</a>), ama çocukta sıcaklık, seyreltme, basınç ve akım normal fizyolojiden çok uzaklaşır. ${K8(918)}</p>
  ${sekil('sinir', 'Erişkin ve çocuk baypasta hangi aralıkta çalışır?', `Tablo 78.8’deki prime/kan hacmi oranı ile metindeki toplam seyreltme farklı büyüklüklerdir. Basınç için metin düşük değerleri, tablo daha geniş aralığı verir. ${K8(918)}`)}
  ${tablo(['Parametre', 'Erişkin', 'Çocuk'], [
    ['Hipotermik sıcaklık', '25–30 °C, nadiren daha düşük', `Genellikle 15–20 °C ${K8(918)}`],
    ['Total sirkülatuar arrest', 'Nadiren', `Genellikle uygulanır ${K8(918)}`],
    ['Prime hacmi / kan hacmi', '%25–33', `%150–300; kan ve albümin eklenir ${K8(918)}`],
    ['Perfüzyon basıncı', '50–80 mm Hg', `20–50 mm Hg ${K8(918)}`],
    ['Pompa akımı', '50–65 mL/kg/dk', `0’dan (arrest) 200 mL/kg/dk’ya kadar ${K8(918)}`],
    ['α-stat / pH-stat seçiminin etkisi', 'Orta hipotermide en az', `Derin hipotermide belirgin ${K8(918)}`],
    ['Ölçülen PaCO<sub>2</sub>', '30–45 mm Hg', `20–80 mm Hg ${K8(918)}`],
    ['Hipoglisemi', 'Nadir; önemli karaciğer hasarı gerekir', `Yaygın; karaciğer glikojeni azdır ${K8(918)}`],
    ['Hiperglisemi', 'Sık; insülinle kolay kontrol edilir', `Daha seyrek; insülinden sonra rebound hipoglisemi olabilir ${K8(918)}`]
  ])}
  <p>Glukoz eklenmesi, kanülün yeri, aortopulmoner kollateraller ve hastanın yaşı da organ işlevini etkiler. Erişkinde kanüller atriyum ve aortayı daha az bozar, yerleri daha öngörülebilirdir. ${K8(918)}</p>
  <div class="card">
    <h3>Merkezi sinir sistemi hasarında değiştirilebilir etkenler</h3>
    <ul>
      <li>Hava ya da partikül embolisi ${K8(919)}</li>
      <li>Merkezi soğutmanın hızı ve derinliği; derin hipotermik sirkülatuar arrest (DHSA) ${K8(919)}</li>
      <li>Reperfüzyon hasarı ve inflamasyon ${K8(919)}</li>
      <li>Yeniden ısıtma hızı, hipertermi ${K8(919)}</li>
      <li>Hiperglisemi ve hiperoksi ${K8(919)}</li>
      <li>KPB sırasında pH ve hematokrit yönetimi ${K8(919)}</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl37c-yontem">
  <h2>Hipotermi organı korur, ama kanı koyulaştırır</h2>
  <p class="intro">Soğuyan kanın viskozitesi artar. Seyreltme bunu dengeler; bedeli oksijen taşıma kapasitesidir. ${K8(919)}</p>
  ${sekil('kapiller', 'Sıcaklığı ve hematokriti değiştirin: kapillerde ne olur?', `Akım hızı ve küme büyüklüğü şematiktir; kaynak sayı vermez. ${K8(919)}`)}
  ${tablo(['Yöntem', 'Kime?', 'Ne sağlar, ne pahasına?'], [
    ['Orta derecede hipotermi, 25–32 °C', `Büyük çocuk ve ergende başlıca yöntem; ASD ve komplike olmayan VSD gibi kolay onarımlar ${K8(919)}`, `Bikaval kanülasyon sağ atriyuma dönen kanı azaltır, kalp içi görüş artar. Yenidoğan ve bebekte teknik olarak zordur, kısa süreli hemodinamik instabilite yapabilir. ${K8(919)}`],
    ['Derin hipotermi, 18 °C', `Karmaşık onarım gereken yenidoğan ve bebek; ciddi ark hastalığı olan bazı büyük çocuklar ${K8(919)}`, `Pompa akımı 50 mL/kg/dk’ya indirilebilir; alan neredeyse kansızdır. ${K8(919)}`],
    ['DHSA', `Derin hipotermide dolaşımın tümüyle durdurulması ${K8(919)}`, `Atriyum ya da aort kanülü çıkarılabilir; kansız, kanülsüz alanda onarım daha kesindir. En riskli organ beyindir. ${K8(919)}`]
  ])}
  <p>Seçimi cerrahi koşullar, hastanın ölçüleri, ameliyatın tipi ve beklenen fizyolojik etki belirler. Bölgesel perfüzyon teknikleri derin hipotermik KPB’ye seçenek olabilir, ancak daha fazla çalışma gerekir. ${K8(919)}</p>
  <h3>Hemodilüsyonun iki yüzü</h3>
  <ul>
    <li><b>Yararı:</b> Homolog kan kullanımını ve viskoziteyi azaltır, mikrodolaşımı iyileştirir. Hipotermi ile nonpulsatil akım birleşince küçük damarlar tıkanabilir, birçok doku hipoperfüze kalabilir. ${K8(919)}</li>
    <li><b>Zararı:</b> Perfüzyon basıncını düşürür. Serebral kan akımını (SKA) artırarak beyne giden mikroemboli yükünü artırabilir. O<sub>2</sub> taşıma kapasitesini azaltır. ${K8(919)}</li>
    <li>Belirli bir hipotermi düzeyi için doğru seyreltme derecesi iyi tanımlanmamıştır. ${K8(919)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37c-prime">
  <h2>Prime hacmi bebeğin kan hacmini aşabilir</h2>
  <p class="intro">Yenidoğan ve bebekte prime, kan hacminin %200’ünü aşabilir. Küçük oksijenatör ve ince hortumlu düşük hacimli devrelerde ise küçük bir yenidoğanın kan hacmini geçmez. ${K8(918)}</p>
  ${sekil('devre', 'Düşük hacimli pediatrik devrede hacim nerede saklanır?')}
  <p>Ana bileşenler kristaloid, kolloid ve sıcaklığa uygun hematokrit için gerekirse banka kanıdır. Çok banka kanı eklenirse elektrolit, glukoz ve laktat yükselir; az eklenirse oldukça düşük kalabilir. Kalsiyum genellikle çok düşüktür ve baypas başlarken kalbin hızla yavaşlamasına katkıda bulunabilir. ${K8(919)}</p>
  ${tablo(['Bileşen', 'Neden eklenir?', 'Dikkat'], [
    ['Eritrosit', `Seyreltme sonrası hematokriti en az %20–25’te, siyanotik hastada genellikle daha yüksekte tutmak ${K8(919)}`, `Her kan ürünü prime’ın glukozunu belirgin artırır; beyin iskemisi olursa hiperglisemi hasar riskini yükseltebilir. ${K8(919)}`],
    ['Taze donmuş plazma', `Prokoagülan düzeylerini düzeltmek ${K8(919)}`, `Tam kan, eritrosit ve plazmanın yerine geçebilir. Düşük hacimli devrede perfüzyonist ile anestezist tek üniteyi paylaşır, donör sayısı azalır. ${K8(919)}`],
    ['Albümin', `Düşük plazma proteini deneysel olarak lenfatik akımı bozar, kapiller kaçağı artırır. ${K8(919)}`, `Erişkinde sonucu değiştirmemiştir; bir çalışma bebekte normal kolloid ozmotik basıncın sağkalımı iyileştirebileceğini öne sürer. ${K8(919)}`],
    ['Mannitol', `Ozmotik diürez; serbest O<sub>2</sub> radikallerini temizlemek ${K8(919)}`, '–'],
    ['Tampon', `Sodyum bikarbonat ya da THAM ${K8(919)}`, '–'],
    ['Steroid', `Membranı stabilize etmek, inflamasyonu ve düşük debiyi azaltmak, sıvı dengesini iyileştirmek (kuramsal) ${K8(919)}`, `Glukozu yükseltir, bağışıklığı baskılayabilir. Norwood geçiren yenidoğanda retrospektif veriler azalmış sağkalımla ilişki gösterir; kullanımı tartışmalıdır. ${K8(919)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="kl37c-hct">
  <h2>Karışık hematokriti ve eklenecek eritrositi hesaplayın</h2>
  <p class="intro">Kansız prime ile hastanın eritrosit hacmi değişmez, içinde dağıldığı hacim büyür. İki formül de bu tek fikirden çıkar. ${K8(920)}</p>
  ${sekil('hct', 'Hastanızın değerlerini girin', `Kaydırıcı sınırları ve girdiler örnektir. Hesapta toplam prime sabittir. Hematokriti formüle kesir olarak girin (%30 = 0,30). ${K8(920)}`)}
  <div class="cols">
    <div class="card">
      <h3>1. Kansız prime ile hematokrit</h3>
      <p><b>Hct<sub>KPB</sub> = (BV<sub>pt</sub> × Hct<sub>pt</sub>) / (BV<sub>pt</sub> + TPV)</b> ${K8(920)}</p>
      <p>BV<sub>pt</sub> hastanın kan hacmi (kg × tahmini mL/kg), TPV toplam prime hacmi, Hct<sub>pt</sub> başlangıç hematokritidir. Büyük çocuk ve ergende yararlıdır. ${K8(920)}</p>
    </div>
    <div class="card">
      <h3>2. Hedef için eklenecek eritrosit</h3>
      <p><b>Eritrosit (mL) = (BV<sub>pt</sub> + TPV) × Hct<sub>istenen</sub> − BV<sub>pt</sub> × Hct<sub>pt</sub></b> ${K8(920)}</p>
      <p>Yenidoğan ve bebekte kansız prime ile %25–30 hedefine ulaşılamıyorsa prime’a banka kanı eklenmesi gerekir. ${K8(920)}</p>
    </div>
  </div>
  <p><b>Örnek hesap.</b> Kan hacmi 320 mL, hematokriti %40 olan bebekte 320 mL kansız prime: 128 / 640 = %20. Hedef %30 ise 640 × 0,30 − 128 = 64 mL eritrosit gerekir. ${K8(920)}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitaptaki formül saf eritrosit hacmini verir. ${K8(920)} Süspansiyon hacmi için sonucu ünite hematokritine (kesir) bölün ve bu hacmi toplam prime içinde sayın.</div>
  <h3>Hedef neden %20 değil, %25–30?</h3>
  <p>Jonas ve arkadaşları 9 aylıktan küçük bebekleri %20 ve %30 hematokrite randomize etti. Düşük grupta: ${K8(920)}</p>
  <ul>
    <li><b>Erken:</b> kardiyak indeks daha düşük, KPB’den 1 saat sonra laktat daha yüksek, ilk gün toplam vücut suyu artışı daha fazlaydı. ${K8(920)}</li>
    <li><b>Bir yaşta:</b> zihinsel gelişim benzerdi, psikomotor gelişim skoru anlamlı düşüktü; ortalamanın 2 standart sapma altında skorlar görüldü. ${K8(920)}</li>
  </ul>
  <p>Hayvan modelinde hematokrit %10’un altına inince O<sub>2</sub> sunumu yetersiz kaldı; %30’un üzerinde DHSA sonrası serebral düzelme iyiydi. Derin hipotermide, özellikle arrest sonrası yeniden ısınma için %30’a yakın değer tercih edilir. Kitaba göre çoğu merkez KPB’de yaklaşık %25–30’u korur; çünkü derin hipotermide ve DHSA sonrasında serebral otoregülasyon bozulur. ${K8('919–920')}</p>
  ${tablo(['KPB’den sonra', 'Hematokrit'], [
    ['Yenidoğan, rezidüel hipoksemi, orta–ciddi miyokard disfonksiyonu', `%40 ya da üzeri yararlıdır ${K8(920)}`],
    ['Fizyolojik düzeltme ve çok iyi miyokard işlevi', `%25–30 tolere edilebilir ${K8(920)}`],
    ['Hafif–orta miyokard disfonksiyonu', `Bu iki düzey arasında temkinli karar verilir ${K8(920)}`]
  ])}
  <p>KPB sonrası en uygun değer kesin bilinmez. Karar onarım sonrası anatomi ve işleve göre verilir. Fizyolojik düzeltme yapılmış, ventrikül işlevi orta ve hemodinamisi stabil hastada transfüzyonun risklerini erken dönemde dikkatle tartın. ${K8(920)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-gaz">
  <h2>α-stat mı, pH-stat mı? Bebekte soru beynin soğumasıdır</h2>
  <p class="intro">İki yöntemin asit–baz ilkesi <a href="#/dersler/klinik/04c">04c</a>’dedir. Pediatrik tartışmanın özü, CO<sub>2</sub> eklemenin SKA’yı artırmasının yarar mı risk mi getirdiğidir. ${K8(920)}</p>
  ${sekil('gaz', 'Oksijenatöre CO₂ ekleyin, beyin damarlarını izleyin', `Damar çapı ve emboli sayısı şematiktir. Kaynak soğuma hızlarını karşılaştırmaz. ${K8(920)}`)}
  <ul>
    <li><b>pH-stat’ın gerekçesi.</b> Soğutma sırasında gaz karışımına CO<sub>2</sub> eklenir; SKA artar, serebral doku oksijenlenmesi ve sonuç iyileşebilir. ${K8(920)}</li>
    <li><b>Mikroemboli.</b> Erişkinde beyin hasarının temel riski olarak görülür. Bebekte ateroskleroz olmadığından bu riskin daha düşük olduğu düşünülür. ${K8(920)}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> Türkçe metin, mikroemboli riskinin öne çıktığı erişkinde pH-stat’ı “optimal” sayar. ${K8(920)} Orta hipotermide erişkinde genellikle α-stat tercih edilir.</div>
  <p><b>Boston Çocuk Hastanesi çalışması.</b> Derin hipotermik KPB’yle biventriküler onarım yapılan 9 aylıktan küçük bebekler iki yönteme randomize edildi. ${K8(920)}</p>
  <ul>
    <li><b>Kısa dönem:</b> pH-stat’ta postoperatif morbidite daha azdı, ilk elektroensefalografik aktivite daha erken döndü. Büyük arter transpozisyonunda entübasyon ve yoğun bakım süresi kısaldı. ${K8(920)}</li>
    <li><b>2 ve 4 yaş:</b> iki yöntem de iyileşmiş ya da bozulmuş nörogelişimsel sonuçla net ilişkili değildi. ${K8(920)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37c-kanul">
  <h2>Kanülün konumu organ perfüzyonunu etkiler</h2>
  <p class="intro">Yenidoğanda KPB sırasında arter basıncı 20–40 mm Hg’dir. Büyük, sert kanül esnek veni kolayca yaralar ya da tıkar; perfüzyon basıncı hızla düşer. ${K8(920)}</p>
  ${sekil('kanul', 'Kanül yerleri ve uyarı işaretleri')}
  ${tablo(['Sorun', 'Sonuç', 'Ne ararsınız?'], [
    ['İnferior vena kava (İVK) obstrüksiyonu', `Splanknik venöz dönüş engellenir: asit; mezenter, böbrek ve karaciğerde düşük perfüzyon ${K8(920)}`, `Nedeni açıklanamayan asit varlığında bebekte böbrek, karaciğer ve sindirim sistemi bozukluğu bekleyin. ${K8(920)}`],
    ['Süperior vena kava (SVK) obstrüksiyonu', `Serebral ödem; bölgesel ya da global SKA azalması; beynin yetersiz soğuması ${K8(920)}`, `İnternal juguler kateterden SVK basıncını ölçün, başta ödem arayın. ${K8('920–921')}`],
    ['Aort kanülünün innominat artere kayması', `Kan seçici olarak beynin sağ tarafına gider. ${K8(921)}`, `Sağ ve sol hemisfer akımı arasında büyük fark ${K8(921)}`],
    ['Aort kanülü ucunun yönü', `Kan aorttan aşağı yönelir ya da venturi etkisiyle serebral dolaşımdan çalınır. ${K8(921)}`, `Aynı hemisfer farkı ${K8(921)}`],
    ['Büyük açık duktus arteriyozus (PDA) ya da aortopulmoner kollateral', `Kan sistemikten pulmonere kaçar; SKA ve beynin soğuması azalır. ${K8(921)}`, `Duktus baypastan hemen önce ya da sonra kontrol edilir; kollateraller olanaklıysa önceden kateter laboratuvarında embolize edilir. ${K8(921)}`]
  ])}
  <p>Venöz dönüşü perfüzyonistle birlikte izleyin. Üst ve alt ekstremite ısısı arasında aşırı fark venöz kanül sorununu düşündürür. Persistan sol SVK ve azigos veniyle devam eden kesintili İVK’da risk özellikle yüksektir. ${K8(921)}</p>
  <p>Aort atrezisi ya da kesintili aort arkında yerleşim değişir. Ana pulmoner arter kanüle edilip dalları geçici olarak kapatılarak sistemik perfüzyon PDA üzerinden sağlanabilir; bazen çıkan aort ile ana pulmoner arter birlikte kanüle edilir. ${K8(921)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-baslatma">
  <h2>Yenidoğanda önce arter pompası, sonra venöz klemp</h2>
  <p class="intro">Aort akımı sağlanmadan venöz hat açılmaz. Böylece aort diseksiyonu ya da yanlış kanül yerleşiminde olası kan kaybı önlenir. ${K8(921)}</p>
  ${sekil('basla', 'Baypasa giriş sırasını uygulayın', `Doluluk düzeyleri şematiktir. ${K8(921)}`)}
  <ol>
    <li>Arteriyel pompa yavaşça başlatılır, ileri akım doğrulanır. ${K8(921)}</li>
    <li>Venöz klemp açılır; kan sağ atriyumdan oksijenatöre akar. Drenaj aort akımını geçerse intravasküler hacim aniden düşer. ${K8(921)}</li>
    <li>Kanül yeri doğrulanınca akım artırılır. 18–22 °C’lik prime miyokarda değince kalp hemen yavaşlar ve hızla durur; normotermiye yakın bebekte tam akıma çabuk geçilir. ${K8(921)}</li>
    <li>Devre bağlantıları, miyokard perfüzyonu ve kalbin dekompresyonu denetlenir. ${K8(921)}</li>
  </ol>
  <div class="cols">
    <div class="card">
      <h3>Akımı ne zaman azaltırsınız?</h3>
      <p>Venöz dönüş azalırsa, arteriyel hat basıncı ya da ortalama arter basıncı (OAB) yükselirse. Yüksek hat basıncı arter, yetersiz dönüş venöz kanülün yanlış yerini ya da bükülmesini düşündürür. ${K8(921)}</p>
      <p>Drenaj hızını hasta–oksijenatör yükseklik farkı, kanül ve hat çapı belirler; bazen drenaj vakumla desteklenir. ${K8(921)}</p>
    </div>
    <div class="card">
      <h3>Ventrikül gerilirse</h3>
      <p>Kompliyansı düşük bebek kalbi aşırı ön yükü kötü tolere eder. Pompa akımını azaltın, venöz kanülü yeniden yerleştirin; gerekirse uygun boşluğa küçük vent ya da kardiyotomi aspirasyon kateteri konur. ${K8(921)}</p>
      <p>Baypastan önce pompadan soğuk sıvı vermek, ekip hazır değilken bradikardi ve kasılma bozukluğu yapabilir. ${K8(921)}</p>
    </div>
  </div>
  <p>Koroner arter hastalığı nadir olduğundan, kanül koronerleri bozmadıkça miyokard eşit soğur. ${K8(921)} Çocuk için pompa akımı önerileri vücut kitlesine ve etkili perfüzyon bulgularına dayanır: arter kan gazı, asit–baz dengesi, tüm vücut O<sub>2</sub> tüketimi. Hipotermide metabolizma azaldığından akım da düşürülebilir. ${K8(921)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-dhsa">
  <h2>DHSA: kansız alan, sınırı bilinmeyen süre</h2>
  <p class="intro">DHSA’nın dayanağı soğuğun metabolizmayı yavaşlatmasıdır. Her 10 °C düşüş tüm vücut ve beyin O<sub>2</sub> tüketimini 2–2,5 kat azaltır; reaksiyon hızının sıcaklıkla ilişkisini Arrhenius eşitliği tanımlar. ${K8(921)}</p>
  ${sekil('cyt', 'DHSA öncesi ve sonrası beyin: CMRO₂ ve sitokrom aa₃', `CMRO₂ serebral O₂ tüketim hızıdır. Şekil 78.9’daki ortalamalar yaklaşık okunmuştur. Hata çubukları gösterilmemiştir. Ölçüm zamanları tanımlanmamıştır. ${K8(922)}`)}
  <p>Teknik, karmaşık doğumsal defektte kansız ve kanülsüz alan sağlar, genellikle toplam KPB süresini kısaltır. Derin hipotermik <em>düşük akım</em> ise üç yolla korur: metabolizma azalır, akım yaşamsal organlara yönelir, dokunun O<sub>2</sub> ekstraksiyonu artar. ${K8(921)}</p>
  <h3>Beyinde ne olur?</h3>
  <ul>
    <li>Laktat ve piruvat üretimi tüm organlarda iskemi–reperfüzyon riskini gösterir; en duyarlı organ beyindir. ${K8(922)}</li>
    <li>Elektroensefalografi, beyin sapı ve kortikal uyarılmış potansiyeller değişir. Uyarılmış potansiyel bozukluğu süreyle ilişkili görünür. ${K8(922)}</li>
    <li>Yenidoğan ve küçük bebekte reperfüzyonda SKA ve metabolizma baskılıdır. Otoregülasyon kaybolur; beyin perfüzyonu pompaya ve olasılıkla baypas sonrası hemodinamiye bağımlıdır. ${K8(922)}</li>
  </ul>
  <h3>Güvenli süre var mı?</h3>
  <p>Net bir sınır belirlenmemiştir. Çok uzun kesintisiz DHSA’nın nörolojik zararı kabul edilir. Kısa DHSA’nın olumsuz sonuçla ilişkisi ise tutarsızdır. Etki süreyle doğrusal değildir; hasta, preoperatif ve postoperatif etkenlerle değişir. ${K8(922)} DHSA ile Norwood evre 1 geçiren 549 hastada 45 dakikanın üzeri 30 günlük mortalite için risk etkeniydi. ${K8(922)}</p>
  <h3>Bölgesel serebral perfüzyon</h3>
  <p>Amaç, ark ya da kalp içi onarım sırasında beyni sürekli besleyerek DHSA’yı önlemek veya kısaltmaktır. Karşılığında KPB uzar; uzun KPB de erken ve geç sonuçları kötüleştirir. Hangisinin daha iyi olduğu tartışmalıdır. ${K8(922)}</p>
  ${tablo(['Çalışma', 'Perfüzyon', 'Sonuç'], [
    ['Wypij, randomize değil; evre 1 palyasyon, 29 bebek', '9 bebekte 30–40 mL/kg/dk', `1 yaşta zihinsel ve psikomotor gelişim farklı değil ${K8(922)}`],
    ['Randomize; tek ventrikül, 77 hasta', '20 mL/kg/dk, DHSA ile karşılaştırma', `Taburculuk (%88) ve 1 yıl (%75) sağkalımı benzer. Perfüzyon grubunda skorlar düşük olma eğiliminde, fark anlamlı değil ${K8(922)}`]
  ])}
  <p>Norwood’da üç bölge perfüzyonu koronerleri proksimal aorttan, splanknik yatağı distal torasik aorttan, beyni innominat arterden besler. ${K8(922)} Ark daha yüksek sıcaklıkta, atan kalpte distalden proksimale onarılır. Amaç koroner ve splanknik iskemiyi ve hipoterminin etkilerini azaltmaktır. ${K8(922)} Teknik <a href="#/dersler/klinik/37a">37a</a>’da çizilmiştir. Kuramsal yararını doğrulamak için daha büyük, uzun süreli çalışmalar gerekir. ${K8(922)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-glukoz">
  <h2>Glukoz: fazlası da azı da iskemik beyne zarar verebilir</h2>
  <p class="intro">O<sub>2</sub> yokken glukoz önce ATP harcatır, sonra üretir. Bu yüzden iskemide yüksek glukoz enerji açığını derinleştirebilir. ${K8(922)}</p>
  ${sekil('glukoz', 'İskemik nöronda glukoza ve laktata ne olur?', `ATP düzeyi şematiktir; “2 ATP” kaynaktandır. ${K8(922)}`)}
  <div class="cols">
    <div class="card">
      <h3>Hiperglisemi</h3>
      <ul>
        <li>İskemide ATP hızla tükenebilir, biriken laktat glikolizi engelleyerek anaerobik ATP üretimini yavaşlatır. ${K8(922)}</li>
        <li>Çocukta KPB ya da DHSA sırasında kötü nörolojik sonuçla ilişkisini gösteren kanıt çok azdır. ${K8(922)}</li>
        <li>Hipoplastik sol kalp sendromunda (HLHS) evre 1 sonrası yaygın serebral nekroz ve intraventriküler kanamayla ilişkili bulunmuştur. Hipoksi, düşük kan basıncı ve trombositopeni de ilişkilidir; glukoz neden mi, yalnız belirteç mi bilinmez. ${K8('922–923')}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Hipoglisemi</h3>
      <ul>
        <li>Yenidoğanda glikojen deposu ve glukoneogenez azdır. Kritik koarktasyon, HLHS ve kritik aort darlığında karaciğer perfüzyonu da düşer. Öglisemi için KPB öncesinde %20–30 dekstroz infüzyonu gerekebilir. ${K8(923)}</li>
        <li>Düşük debili ve yüksek doz inotrop alan büyük çocuk da (kardiyomiyopati, nakil öncesi, kritik postoperatif hasta) yüksek risklidir. ${K8(923)}</li>
        <li>Derin hipotermide hafif hipoglisemi bile otoregülasyonu değiştirip kortikal hasarı artırabilir. ${K8(923)}</li>
      </ul>
    </div>
  </div>
  <p>Köpekte insülinle oluşturulan 30 mg/dL hipoglisemi elektroensefalogramı (EEG) değiştirmedi; 10 dakika hipokapni eklenince EEG düzleşti. Bu modelde hipoglisemi tek başına EEG kaybını normalde 8 mg/dL’nin üzerinde yapmaz. ${K8(923)}</p>
  <p>Klinik karşılığı önemlidir: KPB’den çıkarken pulmoner vasküler direnci (PVD) düşürmek için yapılan hiperventilasyon hipoglisemik hasarı ağırlaştırabilir. Glukozu izleyin, öglisemiyi titizlikle koruyun. ${K8(923)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-organ">
  <h2>Böbrek ve akciğer: fazla su, sızdıran kapiller</h2>
  <p class="intro">Kardiyopleji kalbi korur, akciğeri korumaz. Hemodilüsyon onkotik basıncı düşürürken inflamasyon alveolokapiller membranı geçirgenleştirir. ${K8('923–924')}</p>
  ${sekil('akciger', 'Alveolokapiller membranda hasarı katman katman açın', `Ödem miktarı şematiktir. ${K8('923–924')}`)}
  ${tablo(['Organ', 'Neden', 'Bulgu'], [
    ['Böbrek', 'Gelişmemiş organ, önceden böbrek hastalığı, KPB sonrası düşük debi, DHSA', `Azalmış glomerüler filtrasyon hızı (GFH) ve akut tübüler nekroz ${K8(923)}`],
    ['Akciğer', 'Endotel hasarı, kapiller sızıntı, kompleman aktivasyonu, lökosit degranülasyonu', `Düşük kompliyans ve fonksiyonel rezidüel kapasite, artmış A–a gradiyenti ${K8(923)}`],
    ['DHSA sonrası merkezi sinir sistemi', 'Otoregülasyon kaybı, baskılanmış metabolizma ve SKA, hücresel asidoz, serebral vazoparezi', `Nöbet, gelişim geriliği, koreoatetoz, öğrenme güçlüğü, davranış bozukluğu ${K8(923)}`]
  ])}
  <h3>Böbrek</h3>
  <ul>
    <li><b>Mekanizma.</b> Hipotermi, nonpulsatil akım ve düşük OAB anjiyotensin, renin, katekolamin ve antidiüretik hormonu artırır; böbrek damarları daralır ve böbrek kan akımı azalır. ${K8(923)}</li>
    <li><b>Ne öngörür?</b> Kitapta en güçlü ilişki preoperatif böbrek bozukluğu ve KPB sonrası debinin büyük ölçüde düşmesiyle bildirilir. Düşük akım, düşük basınç veya nonpulsatil perfüzyonla ilişki bulunmamıştır. Preoperatif bozukluğun nedenleri primer böbrek hastalığı, düşük debi ve kontrast maddedir. ${K8(923)}</li>
    <li><b>Sıklık.</b> Akut böbrek hasarı ölçüte göre %20–60’tır; ortak sonuç oligüri ve kreatinin artışıdır. ${K8(923)}</li>
    <li><b>Kitaptaki diüretik dozları.</b> KPB sonrası diürez için furosemid 1–2 mg/kg veya 4–6 saatte bir etakrinik asit 1 mg/kg bildirilir. Uygulama yolu belirtilmez. ${K8(923)}</li>
    <li><b>DHSA sonrası.</b> 24 saatlik oligüri ya da anüri, sonraki 12–24 saatte düzelebilir. Bu durumda kitap, diüretiğin ancak kendiliğinden idrar başladıktan sonra etkili olduğunu bildirir. ${K8(923)}</li>
    <li><b>Sıvı yükü.</b> Yenidoğan ve küçük çocukta GFH, kreatinin klirensi ve medüller konsantrasyon düşüktür. Su akciğer ve kalpte birikir, ventilatörden ayırmayı güçleştirir. Isınmada ya da KPB sonrasında ultrafiltrasyon toplam vücut suyunu ve ventilasyon süresini azaltır. ${K8(923)}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> Kitap birlikte kullanımı da sayar. ${K8(923)} ABD ürün bilgisine göre ototoksisite riski nedeniyle bu iki ilaç birlikte kullanılmamalıdır ve süt çocuklarında oral etakrinik asit kontrendikedir.</div>
  <h3>Akciğer</h3>
  <ul>
    <li><b>İki yol.</b> İnflamatuar yol: lökosit ve kompleman aktivasyonu. Mekanik yol: sürfaktan kaybı, atelektazi, ventilasyon–perfüzyon uyumsuzluğu, hacim kaybı. ${K8('923–924')}</li>
    <li><b>Sonuç.</b> Statik ve dinamik kompliyans düşer. Trombosit birikimi ve mediyatörler mikrodolaşımı bozar, PVD’yi yükseltir. ${K8(924)}</li>
    <li><b>En yaygın nedenler.</b> Atelektazi ve artmış kapiller sızıntı. MUF akciğer suyunu ve pulmoner morbiditeyi azaltmada oldukça etkilidir. ${K8(924)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37c-stres">
  <h2>Stres yanıtı yeniden ısınmada doruğa çıkar</h2>
  <p class="intro">Anestezi derinliği bu yanıtı baskılar. Hedef yanıtı hafifletmektir; tümüyle yok etmek gerekmeyebilir. ${K8(924)}</p>
  ${sekil('stres', 'KPB boyunca stres hormonları ve anestezi derinliği', `Eğri şematiktir; kaynak yalnız doruğun yeniden ısınmada olduğunu ve derinliğin baskıladığını bildirir. ${K8(924)}`)}
  <div class="cols">
    <div class="card">
      <h3>Neden yükselir?</h3>
      <p><b>Salınım:</b> endotelsiz yüzeyle temas, nonpulsatil akım, düşük basınç, hemodilüsyon, hipotermi, yüzeysel anestezi. ${K8(924)}</p>
      <p><b>Temizlenememe:</b> yavaşlamış böbrek ve karaciğer klirensi, miyokard hasarı, akciğerin dolaşım dışında kalması. Bu hormonların çoğunu akciğer temizler. ${K8(924)}</p>
      <p>Katekolamin, kortizol, büyüme hormonu, prostaglandin, kompleman, glukoz, insülin ve endorfin salınır. ${K8(924)}</p>
    </div>
    <div class="card">
      <h3>Ne yapar?</h3>
      <ul>
        <li>Miyokard hasarı: katekolaminler ${K8(924)}</li>
        <li>Sistemik ve pulmoner hipertansiyon: katekolaminler, prostaglandinler ${K8(924)}</li>
        <li>Pulmoner endotel hasarı: kompleman, prostaglandinler ${K8(924)}</li>
        <li>Pulmoner vasküler reaktivite: tromboksan ${K8(924)}</li>
      </ul>
    </div>
  </div>
  <p>PDA ligasyonu yapılan prematürede fentanil, karmaşık konjenital kalp hastalığı (KKH) olan yenidoğanda sufentanil ile baskılamanın yararı gösterilmiştir. Öte yandan katekolamin salınımı doğumda yaşamsal bir uyum olabilir. Akut hasta yenidoğanın hemodinamisinin buna ne ölçüde bağlı olduğu bilinmez. ${K8(924)}</p>
  <h3>KPB sırasında anestezi</h3>
  <ul>
    <li><b>Seçenekler:</b> oksijenatöre bağlı vaporizatörden sürekli inhalasyon anesteziği, deksmedetomidin infüzyonu, titre edilen opioid ya da opioid ± benzodiazepin infüzyonu. ${K8(924)}</li>
    <li><b>Opioid ağırlıklı teknik:</b> halotana göre stres hormonunu, metabolik asidozu ve laktatı azaltır; karmaşık KKH’de tercih edilebilir. Çok yüksek doz fentanil ya da sufentanil postoperatif ventilasyon gerektirir; bugün nadirdir. ${K8(924)}</li>
    <li><b>İnhalasyon anesteziği:</b> KPB sonunda kalan halotan ya da izofluran geçici miyokard depresyonuyla ayrılmayı zorlaştırabilir. ${K8(924)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37c-ayrilma">
  <h2>Baypasın sonlandırılması: güçlük varsa nedeni gösterin</h2>
  <p class="intro">Ayrılma güçse ameliyathaneden çıkmadan tanı konur. Önemli rezidüel defektle çıkmak sağkalımı ve morbiditeyi kötüleştirir. ${K8('924–925')}</p>
  ${sekil('hava', 'Kısa eksende “karlı” septum: intramiyokardiyal hava', `Şematik kısa eksen; bulgular Şekil 78.10’dandır. ${K8(925)}`)}
  <div class="cols">
    <div class="card">
      <h3>Ayrılma ölçütleri</h3>
      <ul>
        <li>Kalp doğrudan değerlendirilir, sağ ya da sol atriyal dolum basıncı yeterlidir. ${K8(924)}</li>
        <li>Hasta tam ısınmış, asit–baz normal, hız yeterli, ritim sinüstür. ${K8(924)}</li>
        <li>Venöz drenaj durdurulur. Arter kanülü, kalan pompa kanını yavaş vermek için yerinde bırakılır. ${K8(924)}</li>
        <li>İşlev doğrudan gözlem, transtorasik atriyal veya perkütan internal juguler kateter ve ekokardiyografiyle izlenir. Pulsoksimetrede düşük satürasyon ya da kaybolan nabız, çok düşük debi ve yüksek sistemik direnci düşündürür. ${K8(924)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Ayrılamıyorsa üç tanı</h3>
      <ol>
        <li>Onarım gerektiren rezidüel defekt ${K8(924)}</li>
        <li>Pulmoner arteriyel hipertansiyon ${K8(924)}</li>
        <li>Sağ ya da sol ventrikül disfonksiyonu ${K8(924)}</li>
      </ol>
      <p>İki araç, tek başına ya da birlikte kullanılır. “İntraoperatif kateterizasyon” basınç gradiyentini kateteri geri çekerek ya da iğneyle, şantı O<sub>2</sub> satürasyonuyla gösterir. Eko-Doppler yapı ve işlevi görüntüler. Yapısal kusurda KPB’ye dönülür. ${K8(924)}</p>
    </div>
  </div>
  <p>Eko, iskemi ya da intramiyokardiyal havaya bağlı bölgesel duvar hareketi bozukluğunu ve tedavinin sonucunu da gösterir. Kaynaktaki olguda fenilefrin sistemik ve koroner perfüzyon basıncını artırdı; hava temizlendi, duvar hareketi normale döndü. ${K8(925)} Pulmoner hipertansif kriz ve ventrikül desteği <a href="#/dersler/klinik/37d">37d</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-uf">
  <h2>Ultrafiltrasyon: suyu ve küçük molekülleri geri almak</h2>
  <p class="intro">Yarı geçirgen zar plazma suyunu ve düşük molekül ağırlıklı maddeleri uzaklaştırır. Amaç organ disfonksiyonunu önlemek ve oksijenasyonu iyileştirmektir. ${K8(925)}</p>
  ${sekil('lif', 'Yöntemi seçin: filtreden ne çıkar, yerine ne konur?', `Hacimler ve derişimler şematiktir. ${K8('925–926')}`)}
  <p>Soğutmada seyreltme yararlıdır, çünkü viskoziteyi en çok sıcaklık ve hematokrit belirler. Perfüzyon modu, kardiyotomi aspirasyonu, roller pompa ve devrenin gerilme kuvvetleri de etkilidir. Viskoelastik değişiklik KPB sonrasında sürer. Sonra aynı su, inflamasyonla geçirgenleşen damardan dokuya sızar; en çok kalp, akciğer ve beyin etkilenir. ${K8(925)}</p>
  <p>Yabancı yüzey dışında iskemi, derin hipotermi, yeniden ısınma ve cerrahi travma da inflamasyonu başlatır. Kompleman toksinleri, vazoaktif aminler ve tümör nekroz faktörü-α (TNF-α) gibi sitokinler damar geçirgenliğini artırır. ${K8(925)}</p>
  <p>KPB sırasındaki üç yöntemin hedefi ortaktır: fazla sıvıyı ve mediyatörleri uzaklaştırmak, kanı yoğunlaştırmak, elektroliti güvenli düzeye getirmek. ${K8(926)}</p>
  ${tablo(['Yöntem', 'Ne zaman?', 'Nasıl, ne için?'], [
    ['Prime ultrafiltrasyonu', 'KPB’den önce, prime’a eritrosit eklendiğinde', `Kristaloidi kanlı prime ile değiştirir, pH ve elektroliti güvenli düzeye getirir, donör kanındaki mediyatörleri uzaklaştırır. ${K8(925)}`],
    ['Konvansiyonel (CUF)', 'KPB’nin her aşamasında', `Filtre venöz hatta ya da rezervuara bağlanır. Sık kullanımı, verilen kardiyopleji hacmi kadar sıvıyı çekmektir. Fazlası rezervuarı düşürür. ${K8(925)}`],
    ['Sıfır denge', 'KPB sırasında', `Alınan sıvının yerine kristaloid konur; net hacim değişmez. ${K8(925)}`],
    ['Dilüsyonel', 'KPB sırasında, potasyum gibi bir elektrolit yükseldiğinde', `Çekilen ultrafiltratın yarısı serum fizyolojikle yerine konur, elektrolit seyrelir. ${K8('925–926')}`],
    ['Modifiye (MUF)', 'KPB’den ayrıldıktan sonra', `Hastanın ve devrenin kanı birlikte yoğunlaştırılır. ${K8(926)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="kl37c-muf">
  <h2>MUF: baypastan sonra seyreltmeyi geri çevirmek</h2>
  <p class="intro">Naik ve arkadaşlarının 1991’de tanımladığı MUF’ta kan ya aort kanülünden alınıp venöz hattan (arteriyovenöz) ya da venden alınıp atriyuma (venovenöz) döndürülür. ${K8(926)}</p>
  ${sekil('muf', 'Arteriyovenöz MUF devresinde kanı izleyin', `Kan akımı ve hematokrit değişimleri şematiktir. Kitap kan akımını 10–30 mL/kg olarak verir, zaman birimini belirtmez. ${K8(926)}`)}
  <ul>
    <li><b>Yol.</b> Aort kanülünden geriye alınan kan, venöz rezervuar ve oksijenatörde kalan kanla birlikte filtreden geçer. ${K8(926)}</li>
    <li><b>Akım.</b> Roller pompa kanı filtreden geçirir. Yavaş akımda hacim değişimi daha kademelidir, büyük olasılıkla daha iyi tolere edilir. ${K8(926)}</li>
    <li><b>Hacim.</b> Atriyal basıncı sabit tutmak için gerektikçe rezervuara kristaloid eklenir. ${K8(926)}</li>
    <li><b>Emme.</b> Filtrasyon portuna emme uygulanır; kitap 100–150 mL/dk’ya varan ultrafiltrasyon hızlarından söz eder. Bu değer hastaya özgü bir hedef değildir. ${K8(926)}</li>
    <li><b>Bitiş.</b> Süre (15–20 dakika), hedef hematokrit (genellikle %40), devre hacminin kristaloidle değişmiş olması ya da hemodinaminin işlemi tolere etmemesi. ${K8(926)}</li>
  </ul>
  ${sekil('mufveri', 'MUF kan basıncını ve beyin metabolizmasını nasıl değiştirdi?', `Değerler Şekil 78.11 ve 78.12’den yaklaşık okunmuştur. Hata çubukları gösterilmemiştir. ${K8('926–927')}`)}
  ${tablo(['Organ', 'Bulgu', 'Sınırı'], [
    ['Kalp', `Küçük bebekte uzayan KPB ve klemp süresi miyokardı baskılar; MUF sonrası sistolik ve diyastolik işlev iyileşir. Duvar kalınlığı azalır, diyastol sonu uzunluk artar, diyastol sonu basınç düşer; olası neden miyokard ödeminin azalmasıdır. ${K8(926)}`, `Erken yararın 24 saat boyunca sürdüğü net değildir. ${K8(926)}`],
    ['Akciğer', `Kompliyans ve oksijenasyon artar, hava yolu direnci ve pulmoner reaktivite azalır. Düşük PVD’nin yaşamsal olduğu tek ventrikülde bu yüzden çok kabul görür. ${K8(926)}`, `6 saatten uzun sürdüğü tartışmalıdır; bazı çalışmalarda 24 saatte yarar azdır. ${K8(926)}`],
    ['Beyin', `Domuz yavrusu DHSA modelinde hematokrit, serebral O<sub>2</sub> sunumu ve tüketimi düzeldi. PCO<sub>2</sub>, OAB ve hematokritin artması sunumu iyileştirir. ${K8(926)}`, `MUF akımı çok artarsa aort kanülüne diyastolik kaçış beyinden kan çalabilir. Süreyi kısaltmak için akımı yükseltmeyin. ${K8(926)}`],
    ['Kan', `Hematokrit yükselir, kan kullanımı ve postoperatif kanama azalır. Büyük çocukta donör kanından tümüyle kaçınılabilir. ${K8(927)}`, '–']
  ])}
  <p>Ultrafiltratta C3a, C5a, interlökin 6 ve 8, TNF, miyokardiyal depresan faktör ve endotelin bulunur. Endotelin-1’in uzaklaştırılması, 4–6 aylıktan küçük ve evreli kavopulmoner rekonstrüksiyon geçiren pulmoner reaktivitesi yüksek bebekte çok önemlidir. Kapiller kaçağa katılan TNF’yi en iyi MUF uzaklaştırır. ${K8(927)}</p>
  <div class="card">
    <h3>MUF’un bedeli</h3>
    <ul>
      <li>Daha karmaşık devre, yeni bir komplikasyon noktası; arter kanülüne hava girmesi ${K8(927)}</li>
      <li>Uzayan antikoagülasyon, çekilen hacme bağlı hipovolemi ${K8(927)}</li>
      <li>Hipotermi: filtrelenen kan ısıtıcı/oksijenatörden geçmez ${K8(927)}</li>
      <li>İlaçların (ör. fentanil) plazma düzeyinin artması ${K8(927)}</li>
      <li>Tiroid hormonu azalması: akut hipotiroidide kontraktilite azalabilir, sistemik damar direnci artabilir ve kalp işlevi bozulabilir ${K8(927)}</li>
    </ul>
  </div>
  <p>Hiçbir yöntemin ötekine açık üstünlüğü gösterilmemiştir. En iyi strateji, KPB sırasındaki ultrafiltrasyonla KPB sonrası MUF’u birleştirmek gibi görünür. ${K8('926–927')} Bazı merkezler devreyi küçültüp MUF’u bırakmıştır: seyreltmeyi geri çevirmek yerine önlemeyi yeğlerler. Ancak çok küçük devre pompa akımının artırılmasını sınırlayabilir. ${K8(927)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Seyreltme hesabı, baypasa giriş, beyin koruması ve ultrafiltrasyon üzerine üç soru; her önermeyi ayrı değerlendirin.</p>
  <div data-viz="mtf" data-q="kl37c-1"></div>
  <div data-viz="mtf" data-q="kl37c-2"></div>
  <div data-viz="mtf" data-q="kl37c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl37c-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <p class="tag">Açılış sorusu · örnek hesap senaryosu</p>
    <p>Büyük arter transpozisyonlu bir yenidoğana derin hipotermik KPB ile arteriyel switch yapılacak. Tahmini kan hacmi 270 mL, hematokriti %42, devrenin toplam prime hacmi 300 mL. Prime’ı nasıl planlarsınız? Baypasa girişte ve sonrasında beyni nasıl korursunuz?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><b>Seyreltmeyi hesaplayın.</b> 270 × 0,42 = 113,4 mL eritrosit. 113,4 / 570 ≈ %19,9. Kansız prime yetmez. ${K8(920)}</li>
    <li><b>Hedefi koyun.</b> %30 için 570 × 0,30 − 113,4 = 57,6 mL saf eritrosit gerekir. Toplam prime 300 mL kalır. %20 grubunda erken laktat daha yüksek, bir yaşta psikomotor skor daha düşüktü. ${K8(920)}</li>
    <li><b>Prime’ı dengeleyin.</b> Glukoz, laktat, elektrolit ve kalsiyumu denetlerim; onkotik basınç için albümini, prokoagülanlar için plazmayı değerlendiririm. ${K8(919)}</li>
    <li><b>Baypasa giriş.</b> Önce arteriyel akım, sonra venöz klemp. Hat basıncını, venöz dönüşü, kalbin dekompresyonunu ve başta ödemi izlerim; SVK basıncını ölçerim. ${K8('920–921')}</li>
    <li><b>Kan gazı.</b> Soğutmada pH-stat SKA’yı artırır. Transpozisyonda entübasyon ve yoğun bakım süresi kısaldı; çalışmanın tamamında 2 ve 4 yaşta nörogelişim farkı net değildi. ${K8(920)}</li>
    <li><b>DHSA gerekirse.</b> Süreyi en aza indiririm; güvenli sınır bilinmez, Norwood serisinde 45 dakikanın üzeri mortalite riskiydi. Öglisemiyi korurum. Hiperventilasyon hipoglisemik hasarı artırabilir. ${K8('922–923')}</li>
    <li><b>Ayrılma ve MUF.</b> Tam ısınmayı, normal asit–baz dengesini, yeterli kalp hızını, sinüs ritmini ve dolum basınçlarını doğrularım. ${K8(924)} MUF seçilirse 15–20 dakika veya yaklaşık %40 hematokrit bitiş ölçütlerindendir. Hemodinami bozulursa erken sonlandırırım. ${K8(926)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> İki kutu çizin: hastanın kanı ve prime. Eritrositi yalnız ilk kutuda boyayın, sonra kutuları birleştirip iki formülü altına yazın. Yanına arteriyovenöz MUF yolunu ekleyin: aort kanülü → roller pompa → ultrafiltre → venöz hat → sağ atriyum. ${K8(920)} ${K8(926)}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Venöz klempi neden arter akımından sonra açarsınız? ${K8(921)} (2) SVK kanülü tıkanırsa beyinde hangi üç sorun gelişir? ${K8(920)} (3) Bölgesel serebral perfüzyon DHSA’dan üstün müdür? ${K8(922)} (4) KPB’den ayrılamayan çocukta üç tanı nedir? ${K8(924)} (5) CUF, sıfır denge ve dilüsyonel ultrafiltrasyon nasıl ayrılır? ${K8('925–926')} (6) MUF sırasında pompa akımını artırmanın sakıncası nedir? ${K8(926)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37c-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Çocukta prime kan hacminin %150–300’ü olabilir; erişkinde %25–33’tür. ${K8(918)}</li>
    <li>Kansız prime ile karışık hematokrit = hastanın eritrosit hacmi / (kan hacmi + prime). Bebekte hedef %25–30’dur. ${K8(920)}</li>
    <li>pH-stat soğutmada SKA’yı artırır ve erken sonuçları iyileştirebilir; 2 ve 4 yaşta fark net değildir. ${K8(920)}</li>
    <li>Yenidoğanda önce arteriyel pompa çalışır, sonra venöz klemp açılır. ${K8(921)}</li>
    <li>Her 10 °C düşüş O<sub>2</sub> tüketimini 2–2,5 kat azaltır. DHSA’nın güvenli süresi belirlenmemiştir. ${K8('921–922')}</li>
    <li>Yenidoğan hipoglisemiye yatkındır; hiperventilasyon hipoglisemik beyin hasarını ağırlaştırabilir. ${K8(923)}</li>
    <li>Stres yanıtı yeniden ısınmada doruğa çıkar; anestezi derinliği baskılar. ${K8(924)}</li>
    <li>MUF, KPB’den ayrıldıktan sonra yapılır; hematokriti, miyokard ve akciğer işlevini erken dönemde iyileştirir. Kalıcı üstünlüğü gösterilmemiştir. ${K8('926–927')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="37c"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/37b">← Preoperatif değerlendirme, TÖE/NIRS monitörizasyonu ve ilaç farmakokinetiği</a>
    <a href="#/dersler/klinik/37d">Sonraki: Pediatrik KPB’den ayırma (PAH krizi), hemostaz, nöromorbidite, mekanik destek ve kalp nakli →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler: onermeler.map(([t, d, n]) => ({ t, d, n })) };
  }

  VERI.sorular['kl37c-1'] = soru(1, 'Pediatrik KPB’de prime, hemodilüsyon ve hematokrit hakkında aşağıdakilerden hangileri doğrudur?', 'K8 C2 B78 · Prime ve hemodilüsyon', [
    ['Kan hacmi 300 mL ve hematokriti %40 olan bebekte 300 mL kansız prime, karışık hematokriti %30’a indirir.', false, 'Yanlış. 300 × 0,40 / 600 = %20 olur [[K8 C2 s. 920]].'],
    ['Pediatrik prime solüsyonunda kalsiyum genellikle çok düşüktür ve baypas başlarken kalbin yavaşlamasına katkıda bulunabilir.', true, 'Doğru. Elektrolit, glukoz ve laktat ise eklenen banka kanı miktarıyla değişir [[K8 C2 s. 919]].'],
    ['9 aylıktan küçük bebeklerde KPB hematokritini %30 yerine %20’de tutmak, bir yaşta daha düşük psikomotor gelişim skoruyla sonuçlanmıştır.', true, 'Doğru. Zihinsel gelişim skorları ise benzerdi [[K8 C2 s. 920]].'],
    ['Hemodilüsyon hipotermide kan viskozitesini artırır.', false, 'Yanlış. Viskoziteyi azaltarak mikrodolaşımı iyileştirir; hipotermi viskoziteyi artırır [[K8 C2 s. 919]].'],
    ['Erişkinde prime hacmi hastanın kan hacminin %25–33’ü kadardır.', true, 'Doğru. Yenidoğan ve bebekte bu oran %200’ü aşabilir [[K8 C2 s. 918]].']
  ]);

  VERI.sorular['kl37c-2'] = soru(2, 'Yenidoğanda baypasa giriş, DHSA ve beyin koruması hakkında aşağıdakilerden hangileri doğrudur?', 'K8 C2 B78 · Baypasın başlatılması ve özel teknikler', [
    ['Arteriyel akımın venöz klemp açılmadan başlatılması, aort kanülü yanlış yerleştiğinde olası kan kaybını önler.', true, 'Doğru. Aynı sıra aort diseksiyonunda da korur [[K8 C2 s. 921]].'],
    ['Süperior vena kava obstrüksiyonu, pompa akımının beyne giden payını artırarak beynin soğumasını hızlandırır.', false, 'Yanlış. Beyne ulaşan pay azalır ve soğuma yetersiz kalır; serebral ödem ve SKA azalması da gelişebilir [[K8 C2 s. 920]].'],
    ['Randomize çalışmada pH-stat yönetimi, 2 ve 4 yaşta α-stat’tan daha iyi nörogelişimle net olarak ilişkiliydi.', false, 'Yanlış. Kısa dönem yararları vardı; 2 ve 4 yıllık izlemde net bir ilişki bulunmadı [[K8 C2 s. 920]].'],
    ['DHSA ile Norwood evre 1 geçiren 549 hastada 45 dakikanın üzerindeki arrest 30 günlük mortalite için risk etkeniydi.', true, 'Doğru. Yine de net bir güvenli süre belirlenmemiştir [[K8 C2 s. 922]].'],
    ['DHSA’dan sonra yenidoğanda serebral otoregülasyon korunur.', false, 'Yanlış. Otoregülasyon kaybolur; serebral perfüzyon pompa akımına ve olasılıkla sonraki hemodinamiye bağımlı olur [[K8 C2 s. 922]].']
  ]);

  VERI.sorular['kl37c-3'] = soru(3, 'Organ etkileri, stres yanıtı ve ultrafiltrasyon hakkında aşağıdakilerden hangileri doğrudur?', 'K8 C2 B78 · Organ etkileri ve ultrafiltrasyon', [
    ['Sıfır denge ultrafiltrasyonunda alınan sıvı yerine konmaz ve net hacim azalır.', false, 'Yanlış. Alınan sıvı kristaloidle değiştirilir; net hacim uzaklaştırılmaz [[K8 C2 s. 925]].'],
    ['Stres yanıtı genellikle KPB’nin yeniden ısınma döneminde doruğa ulaşır.', true, 'Doğru. Anestezi derinliğinin artırılması yanıtı baskılayabilir [[K8 C2 s. 924]].'],
    ['Arteriyovenöz MUF’ta filtre akımının artırılması, aort kanülüne diyastolik kaçış yoluyla beyinden kan çalabilir.', true, 'Doğru. Bu nedenle akımı artırıp MUF süresini kısaltmaktan kaçınılmalıdır [[K8 C2 s. 926]].'],
    ['MUF, plazma fentanil düzeyini yükseltebilir.', true, 'Doğru. Hipotermi, hipovolemi ve arter kanülüne hava girmesi de olası sorunlardır [[K8 C2 s. 927]].'],
    ['Preoperatif böbrek bozukluğu ve KPB sonrası debinin büyük ölçüde düşmesi, postoperatif böbrek bozukluğuyla en iyi ilişkili etkenlerdir.', true, 'Doğru. Düşük akım, düşük basınç ve nonpulsatil perfüzyon ise ilişkili bulunmamıştır [[K8 C2 s. 923]].']
  ]);
})();
