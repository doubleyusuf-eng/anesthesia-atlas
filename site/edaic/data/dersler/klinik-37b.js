VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl37b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (basliklar, satirlar) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${basliklar.map((b) => `<th>${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map((s) =>
      `<tr>${s.map((h, i) => (i ? `<td>${h}</td>` : `<th scope="row">${h}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['oyku', 'Öykü ve muayene'],
    ['ilac', 'İlaçlar ve QT'],
    ['tetkik', 'Tetkik ve görüntüleme'],
    ['hazirlik', 'Salon hazırlığı'],
    ['monitor', 'Monitörizasyon'],
    ['fontan', 'SVB, SAB ve gradyent'],
    ['eko', 'TÖE ve epikardiyal eko'],
    ['beyin', 'EEG ve Doppler'],
    ['nirs', 'NIRS ve beyin kan akımı'],
    ['induksiyon', 'İndüksiyon ve tüp'],
    ['volatil', 'Volatil ajanlar'],
    ['opioid', 'Opioidler'],
    ['klirens', 'Sufentanil kinetiği'],
    ['deks', 'Metadon ve deksmedetomidin'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/37b'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 37 · Ders 37b · Miller ek',
    baslik: 'Pediatrik kardiyak anestezide preoperatif değerlendirme, TÖE/NIRS monitörizasyonu ve ilaç farmakokinetiği',
    lede: `Asemptomatik atriyal septal defektli (ASD) çocukla hipoplastik sol kalp sendromlu yenidoğanın destek gereksinimleri farklıdır. ${K8(909)} Planı çocuğun rezervi, önceki girişimleri ve ilaca verdiği yanıt belirler; ilacın adı daha sonra gelir. ${K8('909, 911, 916')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl37b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl37b-oyku">
  <h2>Öykü: rezervi ve eski ameliyatları öğrenin</h2>
  <p class="intro">Çocuğun genel sağlığı ve günlük etkinliği kardiyopulmoner rezervini yansıtır. ${K8(909)} Eski girişimler ise nereden basınç ölçülebileceğini ve nereden damara girilebileceğini belirler. ${K8(909)}</p>
  ${sekil('eskiameliyat', 'Önceki girişimi seçin: hangi ölçüm yanıltır?', `Blalock–Taussig (BT) şantı ve subklavyen flep tarafındaki kol yanıltabilir. ${K8('909, 912')} Dalga yükseklikleri şematiktir. ${K8('909, 912')}`)}
  <div class="cols">
    <div class="card">
      <h3>Ebeveyne sorun</h3>
      <ul>
        <li>Egzersiz toleransı azaldı mı? Kilo alıyor mu, yoksa kardiyak kaşeksiye bağlı gelişme geriliği mi var? ${K8(909)}</li>
        <li>Kalp yetersizliği bulguları: terleme, taşipne, beslenme güçlüğü, yineleyen solunum yolu enfeksiyonu. ${K8(909)}</li>
        <li>Artan siyanoz ya da yeni başlayan siyanotik ataklar. ${K8(909)}</li>
        <li>Yakın zamanda üst solunum yolu enfeksiyonu ya da pnömoni. ${K8(909)}</li>
        <li>Önceki cerrahi ve kateter girişimleri, güncel ilaçlar, önceki anestezi sorunları, ailede anestezi güçlüğü. ${K8(909)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Yanıt planı değiştirir</h3>
      <ul>
        <li><b>Alt solunum yolu enfeksiyonu</b> hava yolu reaktivitesini ve pulmoner damar direncini (PVD) artırır; ameliyat ertelenebilir. ${K8(909)}</li>
        <li>Pulmoner kan akımı artmış çocukta <b>yineleyen pnömoniye</b> aşırı pulmoner kanlanma ve kompliyans kaybı eşlik edebilir. ${K8(909)}</li>
        <li><b>Solunum sıkıntılı, kötü görünen, kaşektik çocuğun</b> rezervi sınırlıdır. ${K8(909)} Aşırı premedikasyon ya da uzun inhalasyon indüksiyonu önemli hemodinamik dengesizlik yaratabilir. ${K8(909)}</li>
      </ul>
    </div>
  </div>
  <p>Ekokardiyografi ve kateterizasyon çağında muayene anatomiye nadiren bilgi ekler; değeri genel klinik durumu göstermesindedir. ${K8(909)} Çocuğun ve ailenin psikolojik hazırlığına zaman ayırın: ihmal edilirse hem sonuç hem memnuniyet bozulabilir. ${K8(909)} Preoperatif ziyaret aileyi cerrah ve anestezistle tanıştırır; ekip yaklaşımı hata ve ihmallere karşı korur. ${K8(909)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37b-ilac">
  <h2>Kullandığı ilaçlar ve uzayan QT</h2>
  <p class="intro">Kalp ilaçları hem birbirleriyle hem anesteziklerle etkileşir. ${K8('909–910')} Her sınıf için iki soru vardır: indüksiyonda ne olur, sabah dozu verilir mi? ${K8('909–910')}</p>
  ${tablo(['Sınıf', 'Beklenen etkileşim', 'Perioperatif karar'], [
    ['Anjiyotensin dönüştürücü enzim (ADE) inhibitörü', `İndüksiyonda hipotansiyon ${K8(910)}`, `Hipotansif hastada sabah dozunu kesin ya da azaltın. ${K8(910)} Belirgin vagomimetik etkili ilaçlarla sabit doz indüksiyondan kaçının ${K8(910)}`],
    ['β-bloker', `Ani kesilirse taşikardi ve aritmi; volatille hipotansiyon artabilir, inotropa yanıt azalabilir ${K8(910)}`, `Sürdürün ${K8(910)}`],
    ['Kalsiyum kanal blokeri', `Volatilin negatif inotrop ve kronotrop etkisi artabilir ${K8(910)}`, `Sürdürün ${K8(910)}`],
    ['Diüretik', `Hipovolemi, hipokalemi; nöromüsküler blok derinleşebilir ${K8(910)}`, `Tablo 78.5’teki çelişki nedeniyle sürdürme veya kesme kararı belirsiz ${K8(910)}`],
    ['Antiaritmik', `İnotropla, elektrolit bozukluğunda ve yüksek katekolaminerjik durumda proaritmi; başka antiaritmikle etkileşim ve bradikardi ${K8(910)}`, `Elektrolit dengesizliğinden ve proaritmik ilaçtan kaçının, yakından izleyin ${K8(910)}`],
    ['α<sub>2</sub>-agonist', `Titreme, iskemi, anestezik ve analjezik gereksinimi azalır ${K8(910)}`, `Uygun izlemle sürdürün ${K8(910)}`]
  ])}
  ${sekil('qt', 'QT uzaması ve torsade de pointes riski', `EKG şematiktir. ${K8(910)} Şemadaki risk sayısı klinik bir eşik değildir. ${K8(910)}`)}
  <div class="cols">
    <div class="card">
      <h3>Torsade de pointes riski</h3>
      <ul>
        <li>Kadın cinsiyet, hipokalemi, hipomagnezemi. ${K8(910)}</li>
        <li>Konjenital uzun QT sendromunun genetik iyon kanalı varyantları, subklinik uzun QT sendromu, başlangıçta uzun QT. ${K8(910)}</li>
        <li>QT uzatan ilacın yüksek konsantrasyonu ya da hızlı intravenöz verilmesi. ${K8(910)}</li>
        <li>Repolarizasyon rezervini azaltan durumlar: konjestif kalp yetersizliği, digoksin toksisitesi. ${K8(910)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Konjenital uzun QT’de riskli ilaçlar</h3>
      <ul>
        <li><b>Antiaritmik:</b> amiodaron, prokainamid, disopiramid, ibutilid, kinidin, sotalol. ${K8(910)}</li>
        <li><b>Antipsikotik:</b> klorpromazin, haloperidol, tiyoridazin, mezoridazin. ${K8(910)}</li>
        <li><b>Antimikrobiyal:</b> eritromisin, klaritromisin. ${K8(910)}</li>
        <li><b>Diğer:</b> sisaprid, arsenik, metadon, droperidol, domperidon, dolasetron, ondansetron, glikopirolat. ${K8(910)}</li>
      </ul>
    </div>
  </div>
  <p>Anestezikler de torsade’ı tetikleyebilir. ${K8(910)} Ritmin tanısı ve tedavisi: <a href="#/dersler/klinik/03d">aritmiler dersi →</a></p>
  <h3>Kardiyotoksik kemoterapi almış çocuk</h3>
  <p>Kardiyovasküler risk kalp dışı girişimlerde de artabilir. ${K8(909)}</p>
  <ul>
    <li><b>Ajanlar:</b> 5-florourasil (antimetabolit), doksorubisin ve daunorubisin (antrasiklin), siklofosfamid (alkilleyici). ${K8(909)}</li>
    <li><b>Akut:</b> ST–T değişikliği, ciddi ritim bozukluğu, perikardiyal efüzyonla birlikte konjestif kalp yetersizliği. ${K8(909)}</li>
    <li><b>Kronik:</b> kalp yetersizliği kümülatif ve doza bağımlıdır, digoksine yanıt vermez. ${K8(909)} Ağır kardiyomiyopati doz, radyasyon ve antrasiklinle ilişkilidir; ölüm %50’yi geçebilir. ${K8('909–910')}</li>
    <li><b>Hazırlık:</b> tam kan sayımı, böbrek ve karaciğer işlevleri, pıhtılaşma, ekokardiyogram. ${K8(910)}</li>
    <li><b>Anestezi:</b> izofluran/N<sub>2</sub>O temelli teknik opioid temelli tekniğe göre daha stabil hemodinami sağlayabilir. ${K8(910)}</li>
  </ul>
  <p>Diğer organ toksisiteleri: <a href="#/dersler/klinik/33b">onkolojik tedavi toksisiteleri →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-tetkik">
  <h2>Laboratuvar ve görüntüleme: hangi soruya hangi test?</h2>
  <p class="intro">Ekokardiyografi kalbin içini, manyetik rezonans görüntüleme (MRG) kalbin çevresindeki damarları iyi gösterir. ${K8('910–911')} Odacık içi basıncı ve oksijen satürasyonunu doğrudan ölçmek için kateterizasyon gerekir. ${K8('910–911')}</p>
  ${sekil('goruntu', 'Yöntemi seçin: kalbin neresi aydınlanır?', `Şemada SaA ve SoA sağ ve sol atriyumu, SaV ve SoV sağ ve sol ventrikülü gösterir. ${K8('910–911')}`)}
  ${tablo(['Yöntem', 'Güçlü yanı', 'Sınırı'], [
    ['Eko-Doppler', `İntrakardiyak anatomi, akım yolu, fizyolojik tahmin. ${K8(910)} İyi bir inceleme çoğu defektte invaziv teste gerek bırakmaz ${K8(910)}`, `Pulmoner arter ya da ven darlığı gibi ekstrakardiyak sorunlar zor görülür; BT ya da kateter gerekebilir ${K8(910)}`],
    ['MRG', `Torasik aort ve koarktasyon, pulmoner arterler, pulmoner ve sistemik venler, persistan sol superior vena kava, kalp içi yönlendirme tünelleri, kondüit ve şantlar; konotrunkal anomaliler; ventrikül işlevi, duvar hareketi, kapak darlığı ve yetersizliğinin derecesi, akım hızının haritalanması ${K8(911)}`, `Oksijen satürasyonu vermez. ${K8(911)} Uzun sürer, tam hareketsizlik ister, hastaya erişim ve monitör kısıtlıdır ${K8(911)}`],
    ['Kateterizasyon', `Anatomi ve fizyolojide altın standart; karmaşık anatomik ya da fizyolojik soru ${K8(911)}`, `İnvazivdir; pek çok anatomik soru artık noninvaziv yanıtlanır ${K8(911)}`]
  ])}
  <p>MRG, akustik penceresi zayıf ya da göğüs duvarı deformiteli hastada ve erişkin konjenital hastanın postoperatif izleminde de yararlıdır. ${K8(911)} Koroner anomaliyi, perfüzyon kusurunu ve skarı (ör. aritmojenik sağ ventrikül displazisi) gösterebilir; seçilmiş hastada kateterin yerini alabilir. ${K8(911)} Adenozin stres MRG iskemiyi ortaya çıkarır; görüntüden 3B kalp modeli basılabilir. ${K8(911)} MRG güvenliğini ve ventilasyonun nasıl kontrol edileceğini önceden değerlendirin. ${K8(911)} Solunum tetiklemesi ve serbest solunum protokolleriyle çekim, entübasyonsuz, intravenöz sedasyonla yapılabilir. ${K8(911)}</p>
  <div class="cols">
    <div class="card">
      <h3>Kateter raporunda arayın</h3>
      <ol>
        <li>Sedatiflere verilen yanıt ${K8(911)}</li>
        <li>Bütün odacık ve büyük damarlarda basınç ile O<sub>2</sub> satürasyonu ${K8(911)}</li>
        <li>İntra- ve ekstrakardiyak şantın yeri, büyüklüğü (Q̇p/Q̇s) ${K8(911)}</li>
        <li>PVD ve sistemik damar direnci (SVD) ${K8(911)}</li>
        <li>Boşlukların boyutu ve işlevi ${K8(911)}</li>
        <li>Kapakların anatomisi ve işlevi ${K8(911)}</li>
        <li>Önceki cerrahiden sonra sistemik ve pulmoner arterler ${K8(911)}</li>
        <li>Koroner anatomi ${K8(911)}</li>
        <li>Eski şantların anatomisi, konumu, işlevi ${K8(911)}</li>
        <li>Damar yolunu ya da cerrahiyi etkileyecek varyasyonlar ${K8(911)}</li>
      </ol>
    </div>
    <div class="card">
      <h3>Kan testi ve açlık</h3>
      <ul>
        <li>Evden gelen çocukta rutin hemoglobin, elektrolit ve kan grubu/antikor taraması planı nadiren değiştirir; pahalıdır, ağrı ve endişe yaratır. ${K8(910)} Testi hastaya göre seçin. ${K8(910)}</li>
        <li>Trizomi 21, siyanotik kalp hastalığı ve antiplatelet tedavide ek test gerekebilir. ${K8(910)}</li>
        <li>Normovolemik çocukta yüksek hematokrit, hipokseminin derinliğini ve süresini gösterir. <b>%60’ın üstünde</b> kapiller tıkanma ve inme dahil uç organ hasarı olabilir. ${K8(910)}</li>
        <li>Miller’da berrak sıvıya indüksiyondan 2 saat öncesine kadar izin verilmesi, intravenöz hidrasyon için erken yatış gereksinimini büyük ölçüde azaltır. ${K8(910)}</li>
      </ul>
      <div class="note plain"><b>Atlas notu.</b> Miller’da süre 2 saattir ${K8(910)}. ESAIC 2022’nin 1 saatlik berrak sıvı önerisi elektif girişim geçirecek sağlıklı çocuklar içindir ve karmaşık kalp hastalığına doğrudan genellenemez.</div>
      <p><a href="#/dersler/klinik/03g">Eritrositoz ve viskozite →</a></p>
    </div>
  </div>
  <p>Her sorun ameliyattan önce düzeltilemez. ${K8(911)} Kalanları cerrah, kardiyolog ve anestezist salona gelmeden konuşur. ${K8(911)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37b-hazirlik">
  <h2>Salon hazırlığı: gaz, hat ve ilaç</h2>
  <p class="intro">Sağ–sol şant olasılığı olan çocukta venöz hattaki küçük bir kabarcık sistemik dolaşıma geçebilir. ${K8(911)} Hatlarda hava bırakmayın, bütün infüzyon hatlarına hava filtresi takın. ${K8(911)}</p>
  ${sekil('hava', 'Kabarcığı izleyin: venöz hattan beyne', `Şematik; kabarcık büyütülmüştür. ${K8(911)} Septal geçiş yolu örnektir. ${K8(911)}`)}
  ${tablo(['Hazır olacak', 'Neden, nasıl?'], [
    ['Hava, O<sub>2</sub>, N<sub>2</sub>O', `Pulmoner ve sistemik akımı dengelemek için. ${K8(911)} Bazı makinelere CO<sub>2</sub> de eklenebilir ${K8(911)}`],
    ['Nitrik oksit (NO)', `PVD’yi düşürür. ${K8(911)} Genellikle ayrı cihazla inspiratuar kola verilir; nakilde de kesintisiz sürer ${K8(911)}`],
    ['Resüsitasyon ilaçları', `Süksinilkolin, kalsiyum glukonat ya da klorür, sodyum bikarbonat, atropin, lidokain, fenilefrin, epinefrin: etiketli ve indüksiyondan hemen önce hazır ${K8(911)}`],
    ['İnotrop infüzyonu', `Yüksek riskte epinefrin ya da dopamin önceden hazır; gerekirse milrinon, vazopressin ${K8(911)}`],
    ['Anestezikler', `Etomidat, propofol, ketamin. ${K8(911)} Her olgu için geçerli tek bir ajan yoktur; ilacın nasıl kullanıldığı hangisi olduğundan önemlidir ${K8(911)}`],
    ['Isı düzeni', `Hızlı soğutma ve ısıtma gerekir. ${K8(912)} Derin hipotermik kardiyopulmoner baypasta (KPB) hedef 18 °C: su geçirmez ısıtma–soğutma yatağı ve buz torbası, hızlı ayarlanabilen oda ısısı ${K8(912)}`]
  ])}
  <p>İlaçlar indüksiyondan önce hazır olmalıdır, çünkü birçok çocuk sınırlı rezervini yüksek endojen katekolaminle sürdürür. ${K8(911)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37b-monitor">
  <h2>Monitörizasyon: yer seçimi ölçümün yarısıdır</h2>
  <p class="intro">İzlemin kapsamını çocuğun durumu ve ameliyatın büyüklüğü belirler. ${K8(912)} Noninvaziv monitörleri indüksiyondan önce takmak idealdir; ağlayan çocukta hemen sonraya bırakılabilir. ${K8(912)}</p>
  ${sekil('monitor', 'Bebek mankeninde izlem noktaları', `Temsili yerleşim; bütün hatlar her hastada birlikte kullanılmaz. ${K8(912)}`)}
  ${tablo(['İzlem', 'Seçim', 'Tuzak'], [
    ['Standart', `EKG (beş derivasyon, ST analizi), puls oksimetre, kapnografi, uygun boy manşonla osilometrik ya da Doppler ölçümü; ek olarak arter kateteri ve ısı probları ${K8(912)}`, `Derin hipotermi ve arrestte vazokonstriksiyon parmak probunun güvenilirliğini azaltır; yenidoğanda dil sensörü savunulmuştur ${K8(912)}`],
    ['Arter kateteri', `Sürekli arter basıncı için küçük çocukta radyal 22 veya 24 G, büyük çocuk ve ergende 20 G. Seçenek: ulnar, femoral, aksiller; yenidoğanda umbilikal ${K8(912)}`, `Posterior tibial ve dorsalis pedis karmaşık cerrahide genellikle yetmez. ${K8(912)} KPB sonrası ekstremite soğuk kaldıkça distal hat santral aort basıncını yansıtmaz ${K8(912)}`],
    ['Santral venöz kateter', `Çoğu merkezde rutin; perkütan ya da cerrahın koyduğu transtorasik hat. ${K8(912)} KPB’den ayrılma ve postoperatif destek ${K8(912)}`, `Tıkalı femoral ven KPB için kullanılamaz ${K8(909)}`],
    ['Isı', `Rektal: santral. ${K8(912)} Nazofarengeal: beyin. ${K8(912)} Özofagus: kalp ve toraks. ${K8(912)} Timpanik: beyin ${K8(912)}`, `Timpanik prob membranı delebilir ${K8(912)}`],
    ['Foley', `KPB, renal iskemi olasılığı ya da idrar retansiyonu yapabilecek bölgesel teknik ${K8(912)}`, '–'],
    ['Pulmoner arter kateteri', `&gt; 7 kg: internal juguler. ${K8(912)} 7–25 kg: 5 Fr; &gt; 25 kg: 7 Fr. &lt; 7 kg: femoral venden perkütan ${K8(912)}`, `Femoral yol nadiren floroskopi ister. ${K8('912–913')} Transtorasik hat ve eko çoğu kez gereksiz kılar ${K8('912–913')}`]
  ])}
  <p>Arter yerini dört ekstremitede noninvaziv basınç, nabız muayenesi ve ultrasonla seçin; önceki radyal arter kesisini ve planlanan cerrahiyi hesaba katın. ${K8(912)} Şant ve pulmoner bant ameliyatlarında puls oksimetre ile kapnografi, pulmoner/sistemik akım oranını (Q̇p/Q̇s) ayarlamaya kılavuzluk eder. ${K8(912)}</p>
  <p>Listenin kalanı: özofageal stetoskop ve özofageal EKG, ventilatör parametreleri, sol ya da sağ atriyum ve pulmoner arterde transtorasik basınç hattı, periferik sinir stimülatörü, işlenmiş EEG, juguler venöz bulb satürasyonu. ${K8(912)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37b-fontan">
  <h2>Fontan’da iki basınç üç soruyu yanıtlar</h2>
  <p class="intro">Fontan’dan sonra kanı akciğere iten bir ventrikül yoktur. ${K8(912)} Ön yük, PVD ya da pulmoner venöz basınçtaki küçük değişiklik pulmoner akımı ve kalp debisini etkiler. ${K8(912)}</p>
  ${sekil('fontan', 'Hacim, PVD ve kompliyansı değiştirin', `Model: basınçlar ve akım görelidir. ${K8(912)} Kaynak sayı vermez. ${K8(912)}`)}
  <p>Bu yüzden Fontan greftine ve pulmoner venöz atriyuma konan kateterler yararlıdır. ${K8(912)} Santral venöz basınç (SVB) ile sol atriyal basınç (SAB) arasındaki fark <b>transpulmoner gradyenttir</b>. ${K8(912)}</p>
  ${tablo(['Okunan', 'Yansıttığı', 'Tedavi yönü'], [
    ['SVB', `İntravasküler hacim ${K8(912)}`, `Hacim ${K8(912)}`],
    ['SVB − SAB', `PVD ${K8(912)}`, `Pulmoner damar yatağı ${K8(912)}`],
    ['SAB', `Ventrikül kompliyansı ${K8(912)}`, `Ventrikül ${K8(912)}`]
  ])}
  <p><a href="#/dersler/klinik/04e">Pediatrik kalp cerrahisine genel bakış →</a> · Evreli palyasyonun yolu: <a href="#/dersler/klinik/37a">Norwood–Glenn–Fontan →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-eko">
  <h2>İntraoperatif eko: onarımı göğüs kapanmadan sınayın</h2>
  <p class="intro">Eko-Doppler neredeyse bütün pediatrik kalp ameliyatlarında standarttır. ${K8(913)} İki boyutlu görüntüye atımlı Doppler ve renkli akım haritalaması eklenir. ${K8(913)} Baypastan önce planı netleştirir, sonrasında onarımı denetler. ${K8(913)}</p>
  ${sekil('doppler', 'Ventriküler septal defekt (VSD) ve yama onarımı', `Şematik uzun eksen kesitinde SaV sağ ventrikülü, SoV sol ventrikülü, SoA sol atriyumu, Ao aortu gösterir. ${K8(913)}`)}
  <div class="cols">
    <div class="card">
      <h3>Baypastan önce</h3>
      <p>Anestezi altındaki çocukta sık sık yeni bulgu çıkar, plan değişir. ${K8(913)} Örnek: yalnız palyasyona uygun sanılan bir çocukta epikardiyal görüntü triküspit papiller kasının septumdaki yerini gösterdi; cerrah VSD’nin kapatılabileceğine karar verdi. ${K8(913)}</p>
    </div>
    <div class="card">
      <h3>Baypastan sonra</h3>
      <ul>
        <li>Önemli rezidüel defekt aynı seansta onarılabilir. ${K8(913)} Böylece yeniden ameliyat gereksinimi önlenebilir. ${K8(913)}</li>
        <li>Duvar hareketi ve sistolik kalınlaşma, sağ ya da sol ventrikül işlev bozukluğunu gösterir ve ilaç tedavisini yönlendirir. ${K8(913)}</li>
        <li>Ventrikül işlev bozukluğu ve rezidüel kusur, daha çok reoperasyon, morbidite ve mortaliteyle ilişkilidir. ${K8(913)}</li>
      </ul>
    </div>
  </div>
  ${sekil('prob', 'TÖE probu bebekte neye komşu?')}
  ${tablo(['', 'Transözofageal ekokardiyografi (TÖE)', 'Epikardiyal'], [
    ['Uygulama', `İndüksiyon ve entübasyondan sonra özofagusa ${K8(913)}`, `Steril kılıf içinde, kısa odaklı 5 ya da 7 MHz prob, kalbin yüzeyine ${K8(914)}`],
    ['Üstünlük', `Cerrahiyi durdurmadan sürekli izlem. ${K8(913)} Pulmoner venöz dönüş; mitral valvüloplasti, tam AV kanal ve karmaşık onarım sonrası sol AV kapak ${K8(913)}`, `Her boydaki hastada bütün görüntüler ${K8(914)}`],
    ['Sınır', `İki planlı problar 2,5–3 kg’lık yenidoğana kadar kullanılabilir ${K8(913)}`, `Beceri ister, cerrahiyi durdurur, miyokarda mekanik etkisi zararlı olabilir; bugün nadiren kullanılır ${K8(914)}`],
    ['Tehlike', `Prob boyutu ya da fleksiyonuyla inen aort ve hava yolu basısı; probun ısısıyla özofagus hasarı ${K8(913)}`, `Doğrudan miyokard manipülasyonu ${K8(914)}`]
  ])}
  <div class="note"><b>KPB’de ısı hasarı riski.</b> Hipotermide, düşük ya da sıfır akımda prob enerjisi özofagusu zedeleyebilir. ${K8('913–914')} Çoğu merkez görüntülemeyi durdurur, probu makineden ayırır, hatta çıkarır. ${K8('913–914')}</div>
  <p>Anatomik çeşitlilik ve değişen koşullar yorumu deneyimli uzman için bile zorlaştırır. ${K8(911)} Anestezist de beceri kazanmalı ve sınırını bilmelidir. ${K8(911)} Prob yerleştirme ve ölçümler: <a href="#/dersler/klinik/35a">perioperatif TÖE →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-beyin">
  <h2>Beyni izlemek: elektrik ve akım</h2>
  <p class="intro">Baypasta pompa akımı, perfüzyon basıncı, sıcaklık, hematokrit ve PaCO<sub>2</sub> ekibin elindedir; hepsi beyin perfüzyonunu etkiler. ${K8(914)} Elektroensefalografi (EEG) kortikal aktiviteyi, transkraniyal Doppler (TKD) akım hızını, yakın kızılötesi spektroskopi (NIRS) doku oksijenlenmesini izler. ${K8(914)}</p>
  ${sekil('eeg', 'Soğutun: dolaşımı durdurmadan önce EEG ne demeli?', `EEG izleri şematik; kaynak sessizliğin geldiği sıcaklığı vermez. ${K8('912, 914')} 18 °C derin hipotermi hedefidir. ${K8('912, 914')}`)}
  <div class="cols">
    <div class="card">
      <h3>EEG</h3>
      <ul>
        <li>Derin hipotermik sirkülatuar arrestten (DHSA) önce iskemiyi ve metabolizmanın yeterince baskılandığını gösterir. ${K8(914)}</li>
        <li>İzoelektrik sessizlikten sonra beliren aktivite daha fazla soğutma gerektirebilir; arrestteki aktivite süren metabolizma demektir. ${K8(914)}</li>
        <li>Anestezi derinliğine de yardım eder. ${K8(914)}</li>
        <li>Postoperatif subklinik nöbet daha kötü nöropsikolojik sonuçla ilişkilendirilmiştir. ${K8(914)} KPB sonrası intraoperatif EEG’nin değeri kesinleşmemiştir. ${K8(914)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>TKD</h3>
      <ul>
        <li>Orta serebral arterden yansıyan sinyalin frekans değişiminden akım hızını hesaplar. ${K8(914)} Büyük arterin çapı oldukça sabit olduğundan hız, kan akımının yaklaşık göstergesidir. ${K8(914)}</li>
        <li><b>Üstünlük:</b> noninvaziv, ışınsız, sürekli; sıcaklığa bağlı hızlı akım değişimini ve gaz embolisini yakalar. ${K8(914)}</li>
        <li><b>Sınır:</b> küçük baş hareketi sinyali bozar, düşük akımda ölçüm yinelenir. ${K8(914)} Hipotermik KPB’de doğrulanmamıştır; nonpulsatil laminer akım doğruluğu azaltabilir. ${K8(914)}</li>
        <li>Bebeklerde esas olarak araştırma aracıdır; venöz ve arteriyel akım bozukluklarını ve mikroembolileri saptamaya yardım eder. ${K8(914)} Gaz embolisi hakkında nitel bilgi verir. ${K8(914)}</li>
      </ul>
    </div>
  </div>
  <p>Yöntemler tek başına ya da birlikte kullanılır. ${K8(914)} Çoklu izlem, yenidoğan ark onarımında KPB, DHSA ve bölgesel düşük akımlı serebral perfüzyona kılavuzluk eder. ${K8(914)} <a href="#/dersler/klinik/37a">Ark onarımında perfüzyon →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-nirs">
  <h2>NIRS: kesin eşik yok, erken uyarı var</h2>
  <p class="intro">Serebral NIRS, dokudaki venöz ağırlıklı hemoglobin satürasyonunu izler; oksijen sunumu ile tüketimi arasındaki dengeyi gösterir ve juguler bulb satürasyonuyla ilişkilidir. ${K8(914)}</p>
  ${sekil('nirs', 'Serebral ve renal NIRS izlerini okuyun', `İz şematiktir. ${K8('914–915')} %50 ve “20 dakika boyunca &gt; %20 düşüş” çalışmalardan gelen ilişkilerdir, tedavi eşiği değildir. ${K8('914–915')}`)}
  <ul>
    <li><b>Serebral, %50–60’ın altı:</b> hipoplastik sol kalp sendromunda evre 1 Norwood yapılan bebeklerde kötü nörogelişimle ilişkili; ilişki doğrusal değil. ${K8(914)}</li>
    <li><b>Serebral, &lt; %50’de geçen süre:</b> morbiditeyi öngörmeye yardım eder; hipoksi, kanama ya da düşük debinin erken işareti olabilir. ${K8(914)}</li>
    <li><b>Renal, başlangıca göre &gt; %20 düşüş, 20 dakika:</b> daha uzun ventilasyon ve yoğun bakım süresiyle ilişkili. ${K8(914)}</li>
    <li><b>Serebral ve somatik birlikte:</b> hipoplastik sol kalp sendromunda evre 1 palyasyondan sonra erken dönemde genel morbidite ve mortaliteyi öngörmede daha önemlidir. ${K8(914)}</li>
  </ul>
  <p><b>Kanıtın sınırı.</b> 2016 derlemesindeki çalışmaların çoğu gözlemseldir ve sonuçları tutarsızdır. ${K8(915)} Morbidite artışı için net eşik bulunmamış, uzun dönem kardiyak, renal ya da nörogelişimsel fark gösterilememiştir. ${K8(915)} NIRS’i öteki monitörlerle birlikte yorumlayın. ${K8(915)} <a href="#/dersler/fizik/15b">NIRS’in fiziği →</a></p>
  <h3>Arrestten sonra akım geri gelir mi?</h3>
  <p>Ksenon klirens çalışmaları derin hipotermide basınç–akım otoregülasyonunun kaybolduğunu, total sirkülatuar arrestten sonra da serebral reperfüzyonun bozulduğunu gösterdi. ${K8(915)}</p>
  ${sekil('ska', 'Üç baypas stratejisinde beyin kan akımı', `67 bebek ve çocuk. ${K8(915)} Sütunlar ortalamayı, üst çizgiler ortalama + 1 standart sapmayı gösterir. ${K8(915)} Değerler basılı grafikten okunmuştur (yaklaşık). ${K8(915)}`)}
</section>

<section class="wrap blk ders-sec" id="kl37b-induksiyon">
  <h2>İndüksiyon: teknikten önce titrasyon</h2>
  <p class="intro">Yeterli rezervi olan çocukta dozu titre etmek, hangi tekniğin seçildiğinden daha önemlidir. ${K8(915)} Seçimi kalp işlevi, defekt, sedasyon derecesi ve damar yolunun varlığı belirler. ${K8(915)}</p>
  ${sekil('tof', 'Fallot tetralojisinde (TOF) iki indüksiyon', `Her grupta n = 7; değerler basılı grafikten okunmuştur (yaklaşık). ${K8(915)} <b>Atlas notu.</b> Şekil 78.7’de maske ajanı halotandır ve basılı renk anahtarı altyazıyla çelişir. Altyazıya dayanarak basılı yeşil eğriyi halotan grubunun ortalama arter basıncı (OAB), sarı eğriyi ketamin grubunun satürasyonu olarak yorumladık. ${K8(915)}`)}
  <div class="cols">
    <div class="card">
      <h3>Ketamin</h3>
      <p>SVD’yi ve kalp debisini artırır, sağdan sola şantı azaltır; siyanotik çocukta bu yüzden sık seçilir. ${K8(915)} İntravenöz veya kas içi verilebilir. ${K8(915)} Kas içi enjeksiyonun ağrısı ajitasyon ve desatürasyon yapabilir. ${K8(915)}</p>
    </div>
    <div class="card">
      <h3>Maskeyle sevofluran</h3>
      <p>TOF gibi siyanotik hastada bile güvenle yapılabilir. ${K8(915)} Arter basıncı düşse de hava yolu açık ve ventilasyon iyiyse oksijenasyon korunur. ${K8(915)}</p>
    </div>
  </div>
  <p>İzofluran, N<sub>2</sub>O, propofol, fentanil ve midazolam da güvenle kullanılmıştır. ${K8(915)} İndüksiyondan sonra intravenöz erişim sağlanır veya mevcut damar yolları artırılır. ${K8(915)} Genellikle nondepolarizan gevşetici verilir; idame intravenöz opioid, volatil ya da ikisidir. ${K8(915)}</p>
  <h3>Oksijen ve tüp</h3>
  <ul>
    <li><b>%100 O<sub>2</sub> iki uçludur.</b> PVD’yi düşürüp pulmoner akımı artırır, sistemik perfüzyonu azaltabilir. ${K8('915–916')} Yine de entübasyonda desatürasyonu geciktirdiği için bir dereceye kadar önerilir. ${K8('915–916')}</li>
    <li><b>Nazal tüp</b> yenidoğanda ve entübe kalacak çocukta daha stabil ve konforlu olabilir. ${K8(916)} Erken ekstübasyon eğilimi ve 6 aydan büyüklerde enfeksiyon ilişkisi nedeniyle kullanımı azaldı. ${K8(916)}</li>
    <li><b>Tüple gelen çocuk:</b> derinliği ve tüpün durumunu değerlendirin. ${K8(916)} Dar tüpte biriken sekresyon gaz akımını önemli ölçüde engelleyebilir, nemlendirmenin kesildiği baypasta bu kötüleşir. ${K8(916)} Baştan yeni tüp takmak riski azaltır. ${K8(916)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37b-volatil">
  <h2>Volatil ajanlar: hava yolu ve miyokard birlikte karar verir</h2>
  <p class="intro">İskemi–reperfüzyon hasarına karşı doğrudan koruma sağladıkları için volatiller KPB dahil hemen her olguda dengeli tekniğin parçasıdır. ${K8(916)} Sınırlı rezervde tek başına birincil ajan olmamalıdır. ${K8(916)}</p>
  ${sekil('volatil', 'Ajanı seçin: glottis ve ventrikül nasıl yanıt verir?', `Nitel karşılaştırma; hareket genliği ölçüm değildir. ${K8(916)}`)}
  ${tablo(['Ajan', 'Yararı', 'Sınırı'], [
    ['Sevofluran', `Maskeyle tolere edilir, kan/gaz çözünürlüğü düşüktür. ${K8(916)} Halotandan az miyokard depresyonu; bebekte kasılma ve kardiyak indeks normal kalır, hız ve basınç halotana göre daha az düşer. ${K8(916)} Miller bu karşılaştırmada trizomi 21’li çocuklara ayrıca değinir ${K8(916)}`, `Büyük çocukta bir miktar taşikardi ${K8(916)}`],
    ['İzofluran', `Miyokardı korur; basıncı vazodilatasyonla düşürür, halotanın aksine kontraktiliteyi iyileştirebilir ${K8(916)}`, `İndüksiyonda laringospazm, öksürük, desatürasyon ${K8(916)}`],
    ['Desfluran', `Kan ve doku çözünürlüğü düşük: hızlı denge, hızlı atılım, kolay titrasyon ${K8(916)}`, `Keskin koku, hava yolu reaktivitesi, laringospazm; normal bebek ve çocukta 1 MAK (minimum alveoler konsantrasyon) için %8–10. Negatif inotroptur (halotandan az); ağır işlev bozukluğunda tek ajan olmaz ${K8(916)}`]
  ])}
  <p><b>Plan örnekleri.</b> Basit ASD ya da VSD’de volatil, titre edilmiş opioid ve deksmedetomidin salonda ekstübasyona ve kısa yoğun bakım izlemine izin verir. ${K8(916)} Preoperatif inotrop ve ventilatör desteği alan karmaşık hastada genellikle güçlü opioidle kontrollü indüksiyon ve idame yeğlenir. ${K8(916)} Planı yaş, cerrahi, KPB süresi ve postoperatif ventilasyon gereksinimi biçimlendirir; ilaca yanıtı ve komplikasyonu erken görmek teknik seçiminden önemlidir. ${K8(916)}</p>
  <p><a href="#/dersler/farmakoloji/09e">Ajanların ayrıntılı farmakolojisi →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-opioid">
  <h2>Opioid dozu ve ekstübasyon zamanı</h2>
  <p class="intro">Fentanil, özellikle KPB sonrası rezervi sınırlı çocukta indüksiyon ve idame için çok uygundur. ${K8(916)} Düşük–orta doz fentanil volatille birleşirse ventilasyon gereksinimi azalır ya da kalkar. ${K8(916)}</p>
  ${sekil('fentanil', 'Fentanil dozunu kaydırın', `Akciğer hareketi ve basınç izi şematiktir. ${K8('916–917')} Ekstübasyon için solunum çabası ve hemodinami de değerlendirilir. ${K8('916–917')}`)}
  ${tablo(['İlaç ve doz', 'Kaynağın bildirdiği'], [
    ['Fentanil 5–10 µg/kg ya da sufentanil 1–2 µg/kg', `Yenidoğanda doz yanıta göre titre edilir. ${K8(917)} Sürekli infüzyon da bir seçenektir. ${K8(917)} Soldaki değerler infüzyon hızı değildir ${K8(917)}`],
    ['Fentanil 8–12 µg/kg', `Yeterli analjezi. ${K8(917)} Salonda ekstübasyon için solunum çabasına göre ayarlanır ${K8(917)}`],
    ['Fentanil &gt; 20 µg/kg', `Postoperatif mekanik ventilasyon gerekir ${K8(916)}`],
    ['Fentanil 25 µg/kg + pankuronyum', `Postoperatif bebekte SAB, pulmoner arter basıncı, PVD ve kardiyak indeks değişmez; SVD ve OAB hafif düşer ${K8(916)}`],
    ['Fentanil 50–75 µg/kg', `Roküronyum ya da veküronyumla basınç ve hız, pankuronyuma göre biraz daha çok düşer ${K8(916)}`],
    ['Fentanil 1–2 µg/kg/saat', `Kalp hızı ve basınçta daha az değişiklik; ciddi oynamayı kaldıramayan bebekte yeğlenebilir ${K8(917)}`],
    ['Sufentanil 5–20 µg/kg, tek doz', `Entübasyona kadar stabil dönem. ${K8(917)} Entübasyon ve sternotomide klinik olarak anlamlı değişiklik yok, ancak eşdeğer fentanilden fazla ${K8(917)}`]
  ])}
  <ul>
    <li><b>Güvenlik sınırı geniştir, sınırsız değildir.</b> Dolaşımı endojen katekolaminle ayakta duran bebekte aşırı kardiyovasküler değişiklik olabilir. ${K8(916)}</li>
    <li><b>Pulmoner yatağı sakinleştirir.</b> Fentanil uyaranla gelen pulmoner vazokonstriksiyonu bloke eder; konjenital diyafram hernisi onarımı sonrası, reaktif yataklı yenidoğanda, KPB’den ayrılırken ve şant ayarında yararlı olabilir. ${K8('916–917')}</li>
    <li><b>Kas gevşetici:</b> Miller, kardiyovasküler etkileri nedeniyle ideal sayılan pankuronyumun yerini büyük ölçüde veküronyum ve roküronyumun aldığını bildirir. ${K8(916)}</li>
    <li><b>Stres yanıtı:</b> kritik yenidoğanda sufentanil anestezisi ve postoperatif infüzyonu, halotan ve rutin morfine göre morbiditeyi azalttı. ${K8(917)} Fark stres yanıtının baskılanmasıyla ilişkili olabilir. ${K8(917)} Çalışmada daha düşük opioid dozu grubu yoktu; yüksek dozun en iyisi olduğu kanıtlanmadı. ${K8(917)}</li>
    <li><b>Remifentanil:</b> esterazlarla yıkılır, birikme riski sınırlıdır; yanıtın yalnız ameliyat sırasında baskılanması istenen hastaya uyar. ${K8(917)} Bradikardi eğilimi değişkendir, basınç hafif düşebilir. ${K8(917)}</li>
    <li><b>Alfentanille karşılaştırma:</b> ayaktan çocuk cerrahisinde eşdeğer remifentanil ve alfentanil dozlarını karşılaştıran çalışmada yalnız alfentanil grubunda nalokson gerekti. ${K8(917)}</li>
  </ul>
  <p><a href="#/dersler/farmakoloji/10b">Opioidler ve antagonistleri →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-klirens">
  <h2>Sufentanil: aynı bebek, üç hafta sonra başka klirens</h2>
  <p class="intro">Yenidoğanda sufentanil klirensi düşüktür ve ilk ay içinde hızla yükselir. ${K8(917)} Bu yüzden doz yaşa göre hesaplanıp bırakılmaz, yanıta göre titre edilir. ${K8(917)}</p>
  ${sekil('klirens', 'Üç yenidoğanda ardışık sufentanil klirensi', `Noktalar basılı grafikten okunmuştur (yaklaşık); yatay çizgi 12–18 yaş tablo ortalamasıdır. ${K8(917)} Ara günler ve duktus kapanma zamanı şematiktir. ${K8(917)}`)}
  ${tablo(['Yaş', 't<sub>½</sub>α (dk)', 't<sub>½</sub>β (dk)', 'Klirens (mL/kg/dk)', 'Vdss (L/kg)'], [
    ['1–30 gün', '23 ± 17', '737 ± 346', '6,7 ± 6,1', '4,2 ± 1,0'],
    ['1–24 ay', '16 ± 5', '214 ± 41', '18,1 ± 2,7', '3,1 ± 1,0'],
    ['2–12 yaş', '20 ± 6', '140 ± 30', '16,9 ± 2,2', '2,7 ± 0,5'],
    ['12–18 yaş', '20 ± 6', '209 ± 23', '13,1 ± 0,4', '2,7 ± 0,5']
  ])}
  <p>Ortalama ± standart sapma; t<sub>½</sub>α yavaş dağılım, t<sub>½</sub>β eliminasyon yarı ömrü, Vdss kararlı durum dağılım hacmi. ${K8(917)} 1 ay–12 yaşta klirens ergen ve erişkinden yüksektir. ${K8(917)} Aynı yaş grubunda fentanil benzer davranır. ${K8(917)}</p>
  <ul>
    <li><b>Neden yükselir?</b> İlk haftadan üçüncü veya dördüncü haftaya kadar klirens ve eliminasyon artar. ${K8(917)} Klirens erişkin değerini aşabilir. ${K8(917)} Olasılıkla karaciğerin mikrozomal enzimleri olgunlaşır; duktus venozus kapanınca karaciğer kan akımı artar. ${K8(917)}</li>
    <li><b>Neyi öngöremeyiz?</b> KPB, kurum uygulaması ve bireysel fark, kinetiği ve etkiyi öngörülemeyen biçimde değiştirir. ${K8(917)} TOF ve karın içi basınç artışı da kinetiği etkiler. ${K8(917)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37b-deks">
  <h2>Opioidi azaltmak: metadon ve deksmedetomidin</h2>
  <p class="intro">Bir α₂-agonist olan deksmedetomidin sinüs düğümünü ve atriyoventriküler (AV) düğümü doğrudan baskılar, locus coeruleus üzerinden sempatik tonusu düşürür. ${K8(918)} Aynı etki hem yararı hem riski açıklar. ${K8(918)}</p>
  ${sekil('jet', 'Deksmedetomidin iletiyi nerede yavaşlatır?', `Ritim ve zamanlama şematiktir. ${K8(918)} Kaynak, KPB sonrası JET sıklığındaki azalmayı bildirir. ${K8(918)}`)}
  <div class="cols">
    <div class="card">
      <h3>Yararı</h3>
      <ul>
        <li>KPB sonrası kavşak ektopik taşikardi (JET) insidansını belirgin azaltır. ${K8(918)}</li>
        <li>Sedasyon, anksiyoliz, analjezi; analjezik ve hipnotik gereksinimini azaltır, deliryumu önlemede kullanılır. ${K8(918)}</li>
        <li>Antiinflamatuardır, nöroendokrin yanıtı azaltır; kaynak nörotoksik etkisi olmadığını belirtir. ${K8(918)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Riski</h3>
      <ul>
        <li>İnfüzyon genellikle iyi tolere edilir; hız ve basınç başta hafifçe düşer. ${K8(918)}</li>
        <li><b>Hızlı bolus:</b> önce hipertansiyon ve yavaşlayan kalp, yaklaşık 2–5 dakika sonra basınç düşüşü. ${K8(918)}</li>
        <li>Anlamlı bradikardi, hipotansiyon, hatta asistoli bildirilmiştir (çoğu erişkin verisi). ${K8(918)}</li>
        <li><b>Özellikle dikkat:</b> bradikardi, sinüs ya da AV düğüm işlev bozukluğu riski, kalp nakli. ${K8(918)}</li>
      </ul>
    </div>
  </div>
  ${tablo(['Dönem', 'Kaynak kurumun infüzyonu'], [
    ['Yenidoğan, indüksiyon sonrası', `0,2 µg/kg/saat ${K8(918)}`],
    ['Diğer bütün olgular', `0,5 µg/kg/saat; ameliyat boyunca ve sonrasında ${K8(918)}`],
    ['Salonda ekstübasyon sonrası, yoğun bakıma nakil', `Hız 1–2 µg/kg/saat düzeyine çıkarılabilir ${K8(918)}`]
  ])}
  <div class="note plain"><b>Atlas notu.</b> Miller erişkin sedasyonu onayını aktarır ${K8(918)}. FDA’nın 2022’de eklediği endikasyon, entübe edilmemiş 1 aylıktan 18 yaşına kadar (18 hariç) çocuklarda noninvaziv işlem öncesi ve sırasındaki sedasyonla sınırlıdır ve kalp cerrahisini kapsamaz.</div>
  <h3>Opioid toleransı</h3>
  <ul>
    <li><b>Metadon,</b> fentanil infüzyonundan sonraki akut toleransa karşı bir seçenektir. ${K8(917)} KPB’li erişkinde diğer opioid gereksinimini ve ağrı skorunu azaltır; hasta ağrı tedavisini daha iyi değerlendirir. ${K8(917)}</li>
    <li><b>Doz:</b> KPB’siz olguda 0,2 mg/kg; yazarlar KPB’de toplam 0,3–0,4 mg/kg ile salonda ekstübasyon bildirir. ${K8(917)}</li>
    <li><b>Kinetik:</b> Miller, KPB uygulanan çocukta farmakokinetik veri bulunmadığını bildirir. ${K8(917)} Eldeki veriler çocuk ve yenidoğanda erişkine benzer değerler ve yaşla değişmeyen klirens gösterir. ${K8(917)}</li>
    <li><b>Diğer yollar:</b> opioid değiştirmek, opioidsiz dönem, gerekirse benzodiazepin, deksmedetomidin infüzyonu. ${K8(917)}</li>
  </ul>
  <p>Metadon uzun QT listesindedir; riskli çocukta seçmeden önce QT’yi gözden geçirin. ${K8(910)} <a href="#/dersler/farmakoloji/18a">Deksmedetomidinin farmakolojisi →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Üç soruda preoperatif değerlendirme, izlem ve ilaçlar. Her önermeyi ayrı değerlendirin.</p>
  <div data-viz="mtf" data-q="kl37b-1"></div>
  <div data-viz="mtf" data-q="kl37b-2"></div>
  <div data-viz="mtf" data-q="kl37b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl37b-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu · sınav senaryosu</h3>
    <p>Fallot tetralojili bir bebek tam onarım için geliyor. Yenidoğanken sağ Blalock–Taussig şantı yapılmış. Annesi son haftalarda morarmanın arttığını söylüyor. Bu bebeği nasıl değerlendirir, izler ve uyutursunuz?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><b>Rezerv.</b> Beslenme, kilo alımı, terleme, siyanotik atak ve yakın enfeksiyonu sorarım. ${K8(909)} Alt solunum yolu enfeksiyonu PVD’yi ve hava yolu reaktivitesini artırır; erteleme konuşulur. ${K8(909)}</li>
    <li><b>Tetkik.</b> Siyanoz nedeniyle hedefli kan testi isterim; hematokrit &gt; %60 uç organ riski demektir. ${K8('910–911')} Berrak sıvı için Miller’daki 2 saatlik süreyi ve çocuğun durumunu değerlendiririm. ${K8('910–911')} Eko, gerekirse kateterde koroner anatomi, pulmoner arterler ve şantı ararım. ${K8('910–911')}</li>
    <li><b>Hazırlık.</b> Havasız ve filtreli hatlar, fenilefrin ve epinefrin dahil resüsitasyon ilaçları, inotrop, NO. ${K8(911)}</li>
    <li><b>İzlem.</b> Basıncı ve SpO<sub>2</sub>’yi şant tarafındaki sağ koldan ölçmem. ${K8(909)} Dört ekstremiteyi karşılaştırır, ultrasonla 22 veya 24 G arter yolu seçerim. ${K8(912)} Santral hat, nazofarengeal ve rektal ısı, NIRS ve TÖE eklerim. ${K8('912–914')}</li>
    <li><b>İndüksiyon.</b> Titre ederim: ketamin SVD’yi ve kalp debisini artırarak sağ–sol şantı azaltır. ${K8(915)} Maskeyle sevofluran da hava yolu ve ventilasyon iyi yönetilirse uygundur. ${K8(915)}</li>
    <li><b>İdame.</b> Volatil ve düşük–orta doz fentanil; 20 µg/kg’nin üstünde postoperatif ventilasyon planlarım. ${K8(916)} Yenidoğan dönemi geçmişse Miller yazarlarının kullandığı 0,5 µg/kg/saat deksmedetomidin infüzyonunu değerlendiririm; JET riskini azaltır ama bradikardi yapabilir. ${K8(918)}</li>
    <li><b>KPB ve sonrası.</b> Baypasta TÖE probunu kapatır ya da ayırırım. ${K8('913–914')} Çıkışta rezidüel VSD ve ventrikül işlevini ararım; önemli defekt varsa yeniden baypas konuşulur. ${K8('913–914')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Bebeğin gövdesini çizip arter, santral ven, nazofarengeal ve rektal ısı probları, NIRS ve TÖE yerlerini işaretleyin; sağ kolun üstünü çizin. ${K8('909, 912–914')} Ayrı bir Fontan şemasında SVB → akciğer → SAB hattını çizin. ${K8(912)} Transpulmoner gradyent SVB − SAB farkıdır ve PVD’nin katkısını değerlendirmeye yardım eder. ${K8(912)}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Serebral NIRS %50’nin altına inerse hangi nedenleri ararsınız? ${K8(914)} (2) Epikardiyal ekonun avantajı ve sınırlamaları nelerdir? ${K8(914)} (3) On günlük bebekte sufentanil dozunu neden öngöremezsiniz? ${K8(917)} (4) Konjenital uzun QT’li çocukta hangi antiemetik ve antikolinerjik torsade riskini artırabilir? ${K8(910)} (5) %100 O<sub>2</sub> hangi bebekte sistemik perfüzyonu bozabilir? ${K8('915–916')}</div>
</section>

<section class="wrap blk ders-sec" id="kl37b-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>BT şantı ya da subklavyen flep tarafındaki koldan basınç ve SpO<sub>2</sub> izlemi yanıltır. ${K8(909)}</li>
    <li>β-bloker, kalsiyum kanal blokeri ve α<sub>2</sub>-agonist uygun izlemle sürdürülür; hipotansif hastada ADE inhibitörü kesilir ya da azaltılır. ${K8(910)}</li>
    <li>MRG damarları iyi gösterir, satürasyon ölçmez; basınç ve satürasyonun altın standardı kateterdir. ${K8(911)}</li>
    <li>Fontan’da SVB hacmi, SVB − SAB PVD’yi, SAB ventrikül kompliyansını yansıtır. ${K8(912)}</li>
    <li>Eko rezidüel defekti salonda gösterebilir; çoğu merkez KPB’de ısı hasarını önlemek için TÖE görüntülemesini durdurur. ${K8('913–914')}</li>
    <li>Serebral NIRS’in %50’nin altına inmesi uyarıdır; kanıtlanmış kesin eşik yoktur. ${K8('914–915')}</li>
    <li>Fentanil &gt; 20 µg/kg postoperatif ventilasyon demektir. ${K8('916–917')} Sufentanilin eliminasyon yarı ömrü yenidoğanda 737, 2–12 yaşta 140 dakikadır. ${K8('916–917')}</li>
    <li>Deksmedetomidin JET’i azaltır, sinüs ve AV düğümlerini baskılar. ${K8(918)} Yazarların kurumunda infüzyon hızı yenidoğanda 0,2, diğerlerinde 0,5 µg/kg/saat. ${K8(918)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="37b"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/37a">← Pediatrik kalp fizyolojisi, konjenital kalp hastalıkları ve evreli palyasyon</a>
    <a href="#/dersler/klinik/37c">Sonraki: Pediatrik KPB: prime/hematokrit hesabı, α-stat ve pH-stat, DHSA, organ koruma ve MUF →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler: onermeler.map(([t, d, n]) => ({ t, d, n })) };
  }

  VERI.sorular['kl37b-1'] = soru(1, 'Konjenital kalp hastalıklı çocuğun preoperatif değerlendirilmesi hakkında:', 'K8 C2 B78 · Preoperatif değerlendirme', [
    ['Sağ Blalock–Taussig şantı bulunan çocukta sistemik basınç en güvenilir biçimde sağ radyal arterden ölçülür.', false, 'Yanlış. Şant tarafındaki kolda arter basıncı ve puls oksimetre doğru sonuç vermez [[K8 C2 s. 909]].'],
    ['Normovolemik siyanotik çocukta %60’ın üzerindeki hematokrit inmeye yol açabilir.', true, 'Doğru. Kapiller tıkanma, inme dahil uç organ hasarı yapabilir [[K8 C2 s. 910]].'],
    ['Kardiyak MRG, kalp odacıklarındaki oksijen satürasyonlarını doğrudan verir.', false, 'Yanlış. O₂ satürasyonu gibi fizyolojik veriler MRG ile elde edilemez; kateterizasyon gerekir [[K8 C2 s. 911]].'],
    ['Antrasikline bağlı kronik kalp yetersizliği kümülatif doza bağımlıdır ve digoksine yanıt vermez.', true, 'Doğru. Akut form ise ST–T değişikliği, ciddi ritim bozukluğu ve perikardiyal efüzyonla seyreder [[K8 C2 s. 909]].'],
    ['Perioperatif dönemde β-bloker tedavisi sürdürülür.', true, 'Doğru. Ani kesilme taşikardi ve aritmiyi tetikleyebilir [[K8 C2 s. 910]].']
  ]);

  VERI.sorular['kl37b-2'] = soru(2, 'Pediatrik kalp cerrahisinde monitörizasyon hakkında:', 'K8 C2 B78 · Monitörizasyon', [
    ['Baypas sonrası ekoda saptanan önemli rezidüel VSD, aynı seansta yeniden baypas ve onarım gerektirebilir.', true, 'Doğru. Hastanın yeniden ameliyat gerektirecek kusurla salondan çıkması böylece önlenir [[K8 C2 s. 913]].'],
    ['TÖE probu, hipotermik düşük akımlı baypas boyunca aralıksız görüntü alacak biçimde açık bırakılmalıdır.', false, 'Yanlış. Probun ısısı özofagusu zedeleyebilir; çoğu merkez görüntülemeyi durdurur, probu ayırır ya da çıkarır [[K8 C2 s. 913–914]].'],
    ['Epikardiyal ekokardiyografi yalnız 25 kg’nin üzerindeki çocuklarda tam görüntü sağlar.', false, 'Yanlış. Üstünlüğü her boydaki hastada bütün görüntülerin alınabilmesidir [[K8 C2 s. 914]].'],
    ['Serebral NIRS ağırlıklı olarak arteriyel kompartmanın oksijen satürasyonunu yansıtır.', false, 'Yanlış. Venöz kompartmanı yansıtır ve juguler bulb satürasyonuyla ilişkilidir [[K8 C2 s. 914]].'],
    ['Fontan’dan sonra SVB ile SAB arasındaki fark PVD’nin göreli önemini değerlendirmeye yarar.', true, 'Doğru. SVB hacmi, SAB ise ventrikül kompliyansını yansıtır [[K8 C2 s. 912]].']
  ]);

  VERI.sorular['kl37b-3'] = soru(3, 'Pediatrik kardiyak anestezide kullanılan ilaçlar hakkında:', 'K8 C2 B78 · İndüksiyon, idame ve farmakokinetik', [
    ['Sufentanilin ortalama eliminasyon yarı ömrü, yaşamın ilk 30 gününde 2–12 yaş grubundakinden kısadır.', false, 'Yanlış. Yenidoğanda 737 ± 346, 2–12 yaşta 140 ± 30 dakikadır [[K8 C2 s. 917]].'],
    ['Kas içi ketamin enjeksiyonunun ağrısı ajitasyona ve arteriyel desatürasyona yol açabilir.', true, 'Doğru. Yine de SVD ve debiyi artırıp sağ–sol şantı azalttığı için siyanotik çocukta sık kullanılır [[K8 C2 s. 915]].'],
    ['Fentanil 20 µg/kg’nin üzerinde kullanıldığında postoperatif mekanik ventilasyon planlanmalıdır.', true, 'Doğru. Düşük–orta doz fentanil volatille birleştirilirse bu gereksinim azalır ya da kalkar [[K8 C2 s. 916]].'],
    ['Hızlı deksmedetomidin bolusunda ilk etki hipertansiyon ve kalp hızının yavaşlamasıdır.', true, 'Doğru. Basınç düşüşü yaklaşık 2–5 dakika sonra gelir [[K8 C2 s. 918]].'],
    ['Deksmedetomidin, kardiyopulmoner baypas sonrası kavşak ektopik taşikardi insidansını azaltır.', true, 'Doğru. Etki sinüs ve AV düğümün doğrudan baskılanması ile sempatik tonusun azalmasına bağlanır [[K8 C2 s. 918]].']
  ]);
})();
