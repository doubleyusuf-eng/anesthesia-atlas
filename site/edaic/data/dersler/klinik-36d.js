VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl36d_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (baslik, bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><caption>${baslik}</caption><thead><tr>${bas.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((h, i) => (i ? `<td>${h}</td>` : `<th scope="row">${h}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['plevra', 'Plevra boyunda'],
    ['secim', 'Kolda yaklaşım seçimi'],
    ['boyun', 'İnterskalen ve paraskalen'],
    ['supra', 'Supraklaviküler'],
    ['infra', 'İnfraklaviküler'],
    ['aksiller', 'Aksiller'],
    ['distal', 'Dirsek, önkol, bilek'],
    ['doz', 'Doz ve hacim'],
    ['psoas', 'Psoas kompartmanı'],
    ['fasya', 'Femoral ve fasya iliaka'],
    ['uyluk', 'Safen, lateral kutanöz, obturator'],
    ['siyatik', 'Proksimal siyatik'],
    ['popliteal', 'Popliteal siyatik'],
    ['parmak', 'El ve ayak parmağı'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/36d'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 36 · Ders 36d · Miller ek',
    baslik: 'Pediatrik üst ekstremite (brakiyal pleksus, terminal) ve alt ekstremite periferik sinir blokları',
    lede: `Çocukta blok seçimini cerrahi alan belirler. ${K8(830)} Bebekte klavikula çevresinde çalışırken boyna uzanan plevrayı ve iğne ucunu ultrasonla izlemek özellikle önemlidir. ${K8(830)}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl36d-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl36d-plevra">
  <h2>Bebekte akciğer tepesi iğnenin yoluna girebilir</h2>
  <p class="intro">Bebekle erişkin arasındaki en önemli fark şudur: akciğerin üst kısmı ve apikal plevra, klavikula ile birinci kostanın oluşturduğu düzlemin üzerinden boyna girer. ${K8(830)}</p>
  ${sekil('plevra', 'Klavikula çevresinde iğne plevraya ne kadar yakın?', `Şematik; uzaklıklar ölçeksizdir. ${K8(830)}`)}
  <p>Subklavyen damarlar ve pleksusun alt kısmı apikal plevraya komşudur. ${K8(830)} Bu yüzden damar çevresindeki her periklaviküler girişte plevra delinebilir. ${K8(830)} Ultrason parietal plevrayı, subklavyen ve aksiller damarları gösterir; güvenlik, iğne ucunun <b>işlem boyunca</b> görülmesine bağlıdır. ${K8(830)}</p>
  <p>Pleksus C5–T1 ventral ramuslarından doğar, anterior ve orta skalen kas arasından çıkar. ${K8('830–831')} Üç trunkus (üst, orta, alt) klavikula ile birinci kosta arasında ön ve arka bölümlere ayrılır; bunlar aksiller arter çevresinde lateral, medial ve posterior kord olur. ${K8('830–831')} Ayrıntılı anatomi: <a href="#/dersler/anatomi/04b">anatomi 04b</a> ve <a href="#/dersler/anatomi/04c">04c</a>.</p>
  <ul>
    <li><b>Kılıf tartışması:</b> Perinörovasküler kılıfın embriyolojik ve anatomik kanıtı güçlüdür, yine de kavram sorgulanır. ${K8(830)} Radyolojik bir çalışma erişkinde aksiller tünelin hacmini 5,1–9,5 mL ölçmüştür. ${K8(830)}</li>
    <li><b>Stimülatör + ultrason:</b> Birlikte kullanım sinirin yerini doğrular ve intranöral enjeksiyonu önlemeye yardım eder. ${K8(830)} Akım eşikleri <a href="#/dersler/klinik/36b">36b’dedir</a>.</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36d-secim">
  <h2>Lezyon nerede, pleksusa nereden?</h2>
  <p class="intro">Lifler her düzeyde yeniden dağıldığı için aynı ilaç farklı yerden verildiğinde farklı alan uyuşur. ${K8(830)} Düzeyi ameliyat yeri belirler. ${K8(830)}</p>
  ${sekil('duzey', 'Enjeksiyon düzeyini değiştirin: hangi sinir eksik kalabilir?', `Şematik pleksus. ${K8('831–835')} Hareketli noktalar örnek sinir yollarını, yanıp sönen dallar eksik kalabilecek bloğu gösterir. ${K8('831–835')}`)}
  ${tablo(`Üst ekstremitede yaklaşımlar ${K8('830–833')}`, ['Yaklaşım', 'En uygun yer', 'Çocukta değeri'], [
    ['İnterskalen', 'Omuz', `Seyrek: izole omuz cerrahisi az, yan etkisi ciddidir ${K8(832)}`],
    ['Paraskalen', 'İnterskalen alan', `Başarısı çok yüksek, morbiditesi sıfıra yakın; ulnar blok eksik kalabilir ${K8('832–833')}`],
    ['Supraklaviküler', 'Omuz ve dirsek dahil proksimal kol', `Ultrasonla çocukta en yaygın üst ekstremite bloğu gibi görünür; bebekte çok dikkat ${K8('830–831')}`],
    ['İnfraklaviküler parakorakoid', 'Üst ekstremitenin tamamı', `Aksiller yola göre kateteri yerleştirmek, sabitlemek ve kazara çıkmasını önlemek daha kolaydır ${K8(831)}`],
    ['Aksiller', 'Dirsek, önkol, el', `Kolay, başarısı yüksek, komplikasyonu az; tarihsel olarak en sık blok ${K8(830)} ${K8(835)}`],
    ['Distal', 'Yalnız el ya da bir parmak', `Yetersiz proksimal bloğu tamamlar ${K8(832)}`]
  ])}
  <p>Ultrason öncesinde paraskalen ve modifiye interskalen yaklaşımlar güvenli seçenekler sayılırdı. ${K8(832)} Endikasyon, uyanık ya da anestezi altındaki çocukta kolun acil ve elektif cerrahisidir. ${K8(830)} Günübirlik cerrahide yararlıdır, memnuniyet yüksektir. ${K8(830)} Roberts basit bloklarla başlamayı önerir: ultrasonla aksiller ve önkol blokları yeni başlayana uygundur. ${K8(830)} İnterskalen ve periklaviküler yaklaşım eğitimli ele bırakılır. ${K8(830)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-boyun">
  <h2>Boyunda iki giriş: interskalen ve paraskalen</h2>
  <p class="intro">Servikal yaklaşımlar pnömotoraks, vertebral artere ve intratekal enjeksiyon riski nedeniyle çocukta yaygın değildir. ${K8(832)} Erişkin tekniği <a href="#/dersler/klinik/23b">23b’dedir</a>.</p>
  ${sekil('boyun', 'Nirengi noktaları: boyun ve klavikula altı', `Giriş yerleri şematik izdüşümlerdir. ${K8('832–834')}`)}
  <div class="cols">
    <div class="card">
      <h3>İnterskalen</h3>
      <ul>
        <li><b>Pozisyon:</b> sırtüstü, kollar gövde yanında, baş hafifçe karşı tarafa. ${K8(832)}</li>
        <li><b>Nirengi:</b> krikoid kıkırdak, C6 transvers çıkıntısı (Chassaignac tüberkülü), interskalen oluk. ${K8(832)}</li>
        <li><b>Giriş:</b> sternokleidomastoidin lateral kenarının hemen arkası, tüberkülün deri izdüşümü. ${K8(832)}</li>
        <li><b>Klasik (Winnie) yön:</b> cilde 80° (dik değil), klavikula ortasına doğru, dorsale ve hafif kaudale. ${K8(832)}</li>
        <li><b>Modifiye (Borgeat):</b> aynı giriş, iğne klavikula ortasına doğru <b>laterale</b>. ${K8(832)}</li>
        <li><b>Hedef:</b> kök değil, trunkus. ${K8(832)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Paraskalen (Dalens)</h3>
      <ul>
        <li><b>Amaç:</b> interskalen alana apikal plevradan ve büyük boyun damarlarından uzakta girmek. ${K8(832)}</li>
        <li><b>Çizgi:</b> klavikulanın üst kenarının ortasını C6 çıkıntısının deri izdüşümüne birleştirin. ${K8(832)} C6, krikoid düzeyinde sternokleidomastoidin hemen arkasında palpe edilir. ${K8(832)}</li>
        <li><b>Giriş:</b> bu çizginin alt üçte biri ile üst üçte ikisinin birleştiği nokta. ${K8(832)}</li>
        <li><b>Eksik kalabilen:</b> ulnar sinir ya da median sinirin medial kökü. ${K8(833)}</li>
      </ul>
    </div>
  </div>
  ${sekil('segirme', 'Hangi kas seğiriyor? İğne nerede?', `Şematik boyun kesiti. ${K8(832)}`)}
  <p><b>Ultrason:</b> Prob krikoid düzeyinde transvers oblik tutulur. ${K8(832)} C5–C7 kökleri ve trunkuslar, sternokleidomastoidin derininde, anterior ile orta skalen arasında yuvarlak–oval hipoekoik yapılardır. ${K8(832)} İnternal juguler ven ve karotis medialdedir. ${K8(832)} Ultrason ve sinir stimülasyonu birlikte kullanıldığında iğne görüntü düzleminde lateralden (posterior) mediale (anterior) ilerler; hassas yerleşim dozu azaltabilir. ${K8(832)}</p>
  <p><b>Neden sevilmez?</b> Aynı taraf frenik sinir bloğu, vertebral arter ve ven hasarı, kazara servikal epidural ya da intratekal giriş. ${K8(832)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-supra">
  <h2>Supraklaviküler: trunkusların en sıkı olduğu yer</h2>
  <p class="intro">Trunkuslar interskalen boşluğun altında subklavyen arterin çevresinde toplanır. ${K8(833)} Pleksusun en kompakt yeridir, ama pnömotoraks riski diğer brakiyal pleksus bloklarından yüksektir. ${K8(833)}</p>
  ${sekil('supra', 'İğneyi ilerletin: köşe mi, plevra mı?', `Şematik ultrason kesiti, lateral solda. ${K8('833–834')} İlerleme ölçeği gerçek derinliği göstermez. ${K8('833–834')}`)}
  <ol>
    <li>Yüksek frekanslı lineer probu klavikulaya paralel, koronal oblik koyun; büyük damarları lateralden tarayın. ${K8('833–834')}</li>
    <li>Subklavyen arteri (hipoekoik, pulsatil) ve birinci kostayı (hiperekoik, eğri) bulun. ${K8(833)}</li>
    <li>Pleksus arterin lateral, posterior ve üstünde, kostanın hemen üzerinde “üzüm salkımı” gibi hipoekoik nodüllerdir. ${K8('833–834')}</li>
    <li>Renkli Doppler ile supraskapular ve dorsal skapular arteri arayın. ${K8(833)}</li>
    <li>İğne ucunu görüntü düzleminde izleyerek lateralden mediale, pleksusun altına, kosta–arter köşesine ilerleyin. ${K8('833–834')} İlacın köşeye ulaştığını görün. ${K8('833–834')}</li>
    <li><b>0,2 mL/kg</b> yeterli analjezi sağlar. ${K8(834)} Plevra yakın olduğundan iğneyi köşenin medialine ilerletmeyin. ${K8(834)}</li>
  </ol>
  <h3>Bloktan önce üç el işareti</h3>
  ${sekil('el', 'Başparmak yukarı, “O”, makas', `Kaynak: ${K8(833)}`)}
  <p>Bu kısa sınama, önceden sinir hasarı olan ve bloğa uygun olmayabilecek çocuğu belirlemeye yardımcı olur. ${K8(833)} Çocukta supraklaviküler ultrason yayını erişkindekinden azdır; deneyimli elde yine de pleksusun en güvenilir ve etkili bloklarındandır. ${K8('833–834')}</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-infra">
  <h2>İnfraklaviküler: iğnenin açısı güvenliği belirler</h2>
  <p class="intro">Klavikulaya yakın girişte bölümler, korakoide yakın girişte kordlar hedeflenir. ${K8(834)} Her iki yol da sırtüstü yapılır; kateter kolay yerleşir ve güvenle tespit edilir. ${K8(834)}</p>
  ${sekil('infra', 'Proksimal ve parakorakoid kesit: kordlar nerede?', `Şematik ultrason kesiti, lateral solda. ${K8('834–835')}`)}
  ${tablo(`Dört yüzey yaklaşımı ${K8(834)}`, ['Yaklaşım', 'Giriş ve yön', 'Karar'], [
    ['Vertikal midklaviküler', 'Klavikula alt kenarı ortasının hemen altı, cilde dik', '<b>Çocukta kontrendike:</b> yol apikal plevra ve akciğeri tehdit eder; belirgin komplikasyonsuz seri bildirilmiş olsa da'],
    ['Anterolateral midklaviküler', 'Klavikula ortasının 1 cm altı; 30–45° dorsale, 30° laterale, aksillaya ve deltopektoral oluk hizasında. Kılıfa korakoidin 1,0–1,5 cm medialinde girilir; kol yanda', 'Güvenle kullanılabilir'],
    ['Medial parakorakoid', 'Deltopektoral oluğun kaudal ucu, korakoidin yaşa göre 1–2 cm kaudal ve mediali; iğne cilde dik', 'En popüler; stimülatörle en düşük morbidite'],
    ['Lateral parakorakoid', 'Kol yanda ya da 110° abdüksiyonda, dirsek 90° fleksiyonda', 'Teknik olarak olur; ultrason yoksa güvenli değildir (plevra)']
  ])}
  <p>Stimülatörde hepsinde kolda, önkolda ya da elde seğirme aranır. ${K8(834)} Medial parakorakoidde kolu 90° abdüksiyona almak pleksusu cilde yaklaştırır, çevresel yayılımı kolaylaştırır. ${K8(834)} Lateral yaklaşımdaki pozisyon da kılıfı parietal plevradan uzaklaştırıp gevşetir. ${K8(834)}</p>
  <div class="cols">
    <div class="card">
      <h3>Proksimal ultrason</h3>
      <p>Prob klavikulanın hemen altında ve ona paraleldir. ${K8('834–835')} Üstte yalnız pektoralis majör görülür. ${K8('834–835')} Medialden laterale: ven, arter, pleksus. ${K8('834–835')}</p>
    </div>
    <div class="card">
      <h3>Parakorakoid ultrason</h3>
      <p>Prob korakoidin hemen medial ve altında, parasagittaldir. ${K8(835)} Lateral kord en kolay görülür. ${K8(835)} Medial kord genellikle arterle ven arasında, zor seçilen posterior kord arterin derinindedir. ${K8(835)} İğne görüntü düzleminde, lateralden (süperior) mediale (inferior) ilerler; ilaç arterin <b>arkasına</b> yayılmalıdır. ${K8(835)} Kordların yeri kişiden kişiye çok değişir. ${K8(835)}</p>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl36d-aksiller">
  <h2>Aksiller: dört sinir, birden çok enjeksiyon</h2>
  <p class="intro">Dirsek, önkol ve el cerrahisinin kolay ve güvenli bloğudur. ${K8('835–836')} Ultrasonla her sinir ayrı çevrelenir. ${K8('835–836')}</p>
  ${sekil('aksiller', 'Sinirleri sırayla çevreleyin', `Şematik kısa eksen kesiti, lateral solda; yerleşim kişiden kişiye çok değişir. ${K8(836)}`)}
  <div class="cols">
    <div class="card">
      <h3>Ultrasonla</h3>
      <ul>
        <li>Hokey sopası ya da küçük ayak izli lineer prob, aksillanın en proksimaline, kolun uzun eksenine dik konur. ${K8('835–836')}</li>
        <li>İğne görüntü düzleminde, süperiordan inferiora. ${K8(835)} Yapılar yüzeyeldir; damarı Doppler gösterir. ${K8(835)}</li>
        <li>Siniri tanımak için probu kolun distalinden aksillaya kaydırın. ${K8(836)}</li>
        <li>Üç ana siniri çevreleyin; çıkarken korakobrakiyalis ile bisepsin kısa başı arasındaki muskulokutanöz sinire uğrayın. ${K8(836)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Stimülatörle: transkorakobrakiyalis</h3>
      <ul>
        <li>Sırtüstü, kol supinasyonda ve 90° abdüksiyonda. ${K8(835)}</li>
        <li>Giriş: korakobrakiyalisin pektoralis majör alt kenarıyla kesiştiği yer. ${K8(835)} İğne kasın içinden posteriora, humerusun medial kenarına gider. ${K8(835)}</li>
        <li>Önce muskulokutanöz sinir yanıt verir. ${K8('835–836')} Kılıf geçilince el ve önkol seğirir; genellikle ilk bulunan mediandır. ${K8('835–836')}</li>
        <li>İğneyi geri çekerken muskulokutanöz sinirin yakınına 0,1 mL/kg, en çok 5 mL. ${K8(836)}</li>
      </ul>
    </div>
  </div>
  <ul>
    <li><b>Tek enjeksiyon</b> önkol ve elin diğer sinirlerini tutabilir. ${K8(835)} Ancak muskulokutanöz sinir olguların %50’sinde açıkta kalır. ${K8(835)} Transkorakobrakiyalis yolu bunun içindir. ${K8(835)} Diğer varyantların klinik sonucu farklı değildir. ${K8(835)}</li>
    <li><b>Arteri delerek yaklaşım çocukta yapılmaz:</b> vazospazm ve olası iskemi erişkinden sıktır. ${K8(835)}</li>
    <li><b>Turnike ağrısı</b> (interkostobrakiyal sinir) için aksillaya cilt altı enjeksiyon eklenir. ${K8(836)}</li>
    <li><b>Kateter</b> konabilir ama tespiti zordur; sürekli analjezide periklaviküler ya da interskalen yol yeğlenir. ${K8(836)}</li>
  </ul>
  <h3>En sık sorun arter ponksiyonu, en korkulan sinir içi enjeksiyon</h3>
  <p>Kazara arter ponksiyonu bazen geçici damar yetmezliğine ya da bası yapan hematoma yol açar. ${K8(836)} Sinir içi enjeksiyon kalıcı hasarın başlıca nedeni sayılır ve anestezi altında çoğunlukla fark edilmez. ${K8(836)}</p>
  <p>Bigeleisen ve arkadaşlarının çalışmasında gönüllülere aksillada ultrason eşliğinde intranöral enjeksiyon yapıldı. ${K8(836)} Hemen sonra ve 6. ayda motor ya da duyusal kayıp görülmedi. ${K8(836)} Çalışma tartışmalıdır. ${K8(836)} İntrafasiküler enjeksiyon (güçlü direnç, dayanılmaz ağrı) ayrı tutulur. ${K8(836)} İğne ucunun sinir içinde görünmesi ve enjeksiyonla sinir çapının artması yanıltıcı olabilir. ${K8(836)} Yine de <b>sinir içi enjeksiyondan kaçınılır</b>. ${K8(836)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-distal">
  <h2>Dirsek, önkol ve bilek: az ilaçla tek sinir</h2>
  <p class="intro">Stimülatörle zor, kör cilt altı enjeksiyonunda başarısızlık oranı yüksek olan bu bloklar uzun süre yalnız eksik pleksus bloğunu tamamladı. Ultrason yüzeyel sinirleri kolayca gösterir; kitapta <b>0,05 mL/kg</b> veya toplam <b>1–2 mL</b> gibi küçük hacimlerle tam blok sağlanabildiği belirtilir. ${K8('836–837')}</p>
  ${sekil('onkol', 'Siniri ve düzeyi seçin', `Şematik enine kesitler. ${K8('837–838')}`)}
  <ul>
    <li><b>Median:</b> antekübital fossada brakiyal arterin hemen medialinde. ${K8(837)} Önkol ortasında radyal arterin ve radiusun medialinde, yüzeyel. ${K8(837)} Bilekte palmaris longus ile fleksör karpi radialis tendonları arasında. ${K8(837)}</li>
    <li><b>Ulnar:</b> dirseğin birkaç santimetre üstünde ya da altında bloke edilir, <b>asla kübital tünelde değil</b>: olekranon ile medial epikondil arasında sinir basıya uğrayabilir. ${K8(837)} Bilekte ulnar arterin medialine bitişik küçük hiperekoik üçgendir; arterden ayrıldığı yere kadar proksimale izleyin. ${K8(837)}</li>
    <li><b>Radyal:</b> humerusun arkasından dirseğin lateraline gelir, yüzeyel ve derin dala ayrılır. ${K8(837)} Dirseğin hemen üstünde, humerusun posterolateralinde, kemiğe yakın ve brakiyalisin altında görülür. ${K8(837)}</li>
    <li><b>Bilek tuzağı:</b> tendon sinire benzer. ${K8(837)} Median ve ulnar sinir bilekten aksillaya kadar her yerde bloke edilebileceğinden ayırt edilemeyen yerde ısrar gerekmez. ${K8(837)}</li>
  </ul>
  <p>Erişkin ayrıntısı <a href="#/dersler/klinik/23c">23c’dedir</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-doz">
  <h2>Hacim kiloya ve düzeye göre</h2>
  <p class="intro">Stimülatör ilacın siniri çevreleyip çevrelemediğini göstermez; önerilen hacimler tam blok olasılığına göre seçilmiştir. ${K8(836)} Ultrasonda sinirin çevresindeki tam halka (“donut”) görülür ve hacim belirgin azalır. ${K8(836)}</p>
  ${sekil('doz', 'Çocuğun kilosunu seçin: kaç mL?', `Kilo × mL/kg hesabıdır; mg üst sınırını ayrıca denetleyin. ${K8(836)} ${K8(840)}`)}
  ${tablo(`Olağan hacimler ${K8('834–842')}`, ['Yer', 'Bolus', 'Sürekli'], [
    ['Klavikula üstü ve altı brakiyal pleksus', `0,3–0,5 mL/kg ${K8(836)}`, `0,1–0,2 mL/kg/saat ${K8(836)}`],
    ['Supraklaviküler, ultrasonla', `0,2 mL/kg yeterli ${K8(834)}`, '–'],
    ['Dirsekte tek sinir', `0,1–0,2 mL/kg ${K8(836)}`, '–'],
    ['Bilekte tek sinir', `0,05–0,1 mL/kg ${K8(836)}`, '–'],
    ['Femoral ve fasya iliaka', `0,2–0,5 mL/kg ${K8(840)}`, `0,1–0,2 mL/kg/saat ${K8(840)}`],
    ['Safen + vastus medialis', `0,1–0,2 mL/kg ${K8(841)}`, '–'],
    ['Obturator', `Dal başına 0,1 mL/kg’a kadar, toplam en çok 5 mL ${K8(842)}`, '–']
  ])}
  <p><b>Üst ekstremite çözeltisi:</b> ropivakain %0,1 (yenidoğan) – %0,2 ya da levobupivakain %0,125 (yenidoğan) – %0,25. ${K8(836)} Miligram üst sınırları <a href="#/dersler/klinik/36b">36b’dedir</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-psoas">
  <h2>Psoas kompartman bloğu ve kalça cerrahisi</h2>
  <p class="intro">Kalça ve femur cerrahisinde psoas kompartman bloğuyla femoral, lateral femoral kutanöz ve obturator sinirler hedeflenir. ${K8(839)}</p>
  ${sekil('psoas', 'Üç giriş noktasını karşılaştırın', `Şematik; yan yatan çocuğun beli arkadan. ${K8(838)}`)}
  <p>Pleksus L1–L4 ön dallarından, T12 ve L5’in değişken katkısıyla oluşur. ${K8(837)} Önde psoas majör, arkada kuadratus lumborum vardır. ${K8(837)} Buradan femoral, lateral kutanöz, genitofemoral ve obturator sinir çıkar. ${K8(837)} Anatomi: <a href="#/dersler/anatomi/04d">04d</a>; erişkin: <a href="#/dersler/klinik/23d">23d</a>.</p>
  <ol>
    <li><b>Pozisyon:</b> yan, ameliyat tarafı üstte. <b>Nirengi:</b> iliak krestler, aynı taraf spina iliaka posterior süperior (SİPS), L5 spinöz çıkıntısı. ${K8(838)}</li>
    <li><b>Modifiye Chayen:</b> SİPS–L5 çizgisinin ortası. ${K8(838)}</li>
    <li><b>Tuffier çizgisi üzerinde (Dadure):</b> L4 spinöz çıkıntısı ile SİPS’ten omurgaya paralel geçen çizgi arasındaki mesafenin dörtte üçü. ${K8(838)}</li>
    <li><b>L4–SİPS çizgisi üzerinde (Schuepfer):</b> medial üçte iki ile lateral üçte birin birleşimi. ${K8(838)}</li>
    <li>İğne her noktada cilde dik girer; aynı taraf kuadriseps seğirene kadar ilerler. ${K8(838)}</li>
  </ol>
  <div class="cols">
    <div class="card">
      <h3>Yarar</h3>
      <ul>
        <li>Kalça ve femur cismi cerrahisi, osteotomiler; ilk 48 saatte çok iyi analjezi. ${K8(839)}</li>
        <li>Sürekli psoas bloğu sürekli epiduralle eşit analjezi verdi; yan etkisi belirgin az, ropivakain dozu düşüktü. ${K8(839)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Bedel</h3>
      <ul>
        <li>Damar içi enjeksiyonla kardiyak arrest, psoas hematomu, epidural anestezi; iğne fazla derine giderse retroperitoneal enjeksiyon. ${K8(838)}</li>
        <li>Yalnız eğitimli uzman yapar ve derinliği önceden kestirir. ${K8('838–839')} Ultrasonda derinlik yaştan çok <b>ağırlıkla</b> ilişkilidir. ${K8(839)}</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl36d-fasya">
  <h2>Femoral sinire mi, fasyanın altına mı?</h2>
  <p class="intro">Fasya iliaka, psoas ve iliakus kaslarını örter. ${K8('838–839')} Femoral blok bir siniri, fasya iliaka bloğu ise bu fasyanın altını hedefler. ${K8('838–839')} İlacın fasya boyunca yayılımı hacme bağlıdır. ${K8('838–839')} Pleksusun başka dalları da tutulabilir. ${K8('838–839')}</p>
  ${sekil('fasya', 'Aynı hacim, iki hedef: hangi sinirler tutulur?', `Şematik kasık kesiti. ${K8('839–840')} Renkler olası tutulum alanlarını gösterir, belirli bir hacimde blok başarısını öngörmez. ${K8('839–840')}`)}
  <div class="cols">
    <div class="card">
      <h3>Femoral</h3>
      <ul>
        <li>Sırtüstü, bacak hafif abdüksiyonda. ${K8(839)}</li>
        <li>Giriş: inguinal <b>ligamentin</b> (kıvrımın değil) altı, femoral arterin 0,5–1,0 cm laterali. ${K8(839)}</li>
        <li>Stimülatörle iğne dik girer. ${K8(839)} Kateter için iğne göbeğe doğru 45° açıyla yöneltilir. ${K8(839)} Kuadriseps seğirmesi aranır. ${K8(839)}</li>
        <li>Prob inguinal ligamentin biraz üstünde ve ona paraleldir. ${K8('839–840')} İğne görüntü düzleminde lateralden femoral sinirin yakınına ilerler. ${K8('839–840')}</li>
        <li>Endikasyon: femur cismi ve diz cerrahisi. ${K8(839)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Fasya iliaka</h3>
      <ul>
        <li>Sırtüstü; stimülatör ya da uzvu oynatma gerekmez. ${K8('839–840')} Damar delme riski azdır, bu yüzden femur kırığında daha kolaydır. ${K8('839–840')}</li>
        <li>Femoral ve lateral kutanöz sinir neredeyse her zaman tutulur. ${K8(839)}</li>
        <li>İlaç genellikle obturatorun kalçaya dal veren üst dalına ulaşır. ${K8(839)}</li>
        <li>Genitofemoral gibi üst dalların alanı işlemlerin %70’inden fazlasında uyuşur. ${K8(839)}</li>
      </ul>
    </div>
  </div>
  <p>Kitap, çocuklarda iki yolun etkinliğini doğrudan karşılaştıran çalışma bildirmiyor. ${K8('839–840')} Kitap yine de lateral kutanöz, obturator ve genitofemoral bloğun kalitesinde fasya iliakayı üstün, perivasküler yolu damar delme açısından riskli bulur. ${K8(840)}</p>
  <ul>
    <li><b>Ultrasonun kazancı:</b> daha yüksek başarı, derlenmede daha iyi ağrı skoru, daha az hacim. ${K8(840)} Oberndorfer’in siyatik ve femoral blok çalışmasında ortalama analjezi süresi ultrason olmadan 335, ultrasonla 508 dakikaydı. ${K8(840)}</li>
    <li><b>Hasta kontrollü:</b> 0,1 mL/kg bolus, en çok 5 mL, saatte en çok 3 kez. ${K8(840)}</li>
    <li><b>Katkı:</b> kitap, lokal anesteziğin plazma düzeyini düşürmek için mümkünse epinefrin eklenmesini önerir. ${K8(840)} Klonidin 1–2 µg/kg analjeziyi uzatır. ${K8(840)}</li>
    <li><b>Kateter:</b> ultrasonla femoralde de fasya iliakada da kolay yerleşir. ${K8(840)} Pelvik osteotomide sürekli fasya iliaka, İV morfinden az sedasyon yaptı, iştah daha iyi döndü. ${K8(840)}</li>
    <li><b>Güvenlik:</b> Paut ve arkadaşları majör femur veya diz cerrahisi ya da femur kırığı geçiren çocukları inceledi. ${K8(840)} Epinefrinli %0,25 bupivakain bolusunu 48 saatlik %0,1 bupivakain infüzyonu izledi. ${K8(840)} Araştırmacılara göre ortalama plazma düzeyi 24. saatte 0,71 ± 0,4, 48. saatte 0,84 ± 0,4 µg/mL ile güvenli sınırdaydı. ${K8(840)}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> Kitap bu iki düzeyi “g/mL” olarak basmıştır; doğru birim µg/mL’dir. ${K8(840)}</div>
  <p>Erişkin yüzey işaretleri ve teknik: <a href="#/dersler/klinik/23d">23d</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-uyluk">
  <h2>Tamamlayıcı üç sinir: safen, lateral kutanöz, obturator</h2>
  <p class="intro">Bu sinirler çoğunlukla başka bir bloğun eksiğini kapatır: safen siyatiği, lateral femoral kutanöz ise femoral bloğu tamamlar. ${K8(841)}</p>
  ${sekil('uyluk', 'Probu taşıyın: hangi iki kasın arasında?', `Şematik enine kesitler. ${K8('840–842')}`)}
  <h3>Safen sinir (adduktor kanal)</h3>
  <ul>
    <li>Yalnız duyusaldır; stimülatörle bulunamaz. ${K8(841)} Motor bloktan kaçınılacak işlemlerde çok kullanılır. ${K8(841)}</li>
    <li><b>Ultrason:</b> prob uyluğun alt üçte birinin medialinde, bacak hafif dış rotasyonda. ${K8('840–841')} Sinir sartorius ile vastus medialis arasındaki fasyal düzlemde, yüzeyel femoral arterin üzerindedir. ${K8('840–841')} Yüksek frekanslı lineer probla sartorius altını tarayın. ${K8('840–841')} İğneyi görüntü düzleminde ilerletin, sık aspire edin ve çözeltinin siniri çevrelediğini izleyin. ${K8('840–841')}</li>
    <li><b>Klasik (diz):</b> sırtüstü. ${K8(841)} Tüberositas tibiadan gastroknemiusun medial başının ön kenarına 45° açıyla çizilen hat boyunca cilt altı enjeksiyon. ${K8(841)} Komplikasyonu yok denecek kadar az, başarısızlığı yüksektir. ${K8(841)}</li>
    <li><b>Vastus medialis ile birlikte:</b> uyluğun üstünde iki sinir yan yanadır. ${K8(841)} Vastus medialisin siniri mikst olduğundan uyarılabilir. ${K8(841)} İnguinal ligamenti belirleyin. ${K8(841)} Sartorius üst kenarının hemen yukarısında, femoral arterin 0,5 cm lateralinden kısa eğimli, yalıtımlı iğneyle dik girin. ${K8(841)} Vastus medialis seğirince 0,1–0,2 mL/kg verin. ${K8(841)} Bacağın ve ayağın medial yüzü uyuşur. ${K8(841)}</li>
    <li>İki siniri ultrasonla ararken sartorius altını tarayın. ${K8(841)} Vastus medialis kasını ve sartoriusla arasındaki düzlemi belirleyin. ${K8(841)} Safen siniri yüzeyel femoral arter komşuluğunda izleyin. ${K8(841)}</li>
    <li>Kitapta aktarılan eski yöntemlerde başarısızlık <b>%30 ya da üzerindeydi</b>; ultrason işi belirgin kolaylaştırdı. ${K8(841)}</li>
  </ul>
  <h3>Lateral femoral kutanöz sinir</h3>
  <ul>
    <li>Tek başına nadiren ve yalnız analjezi için yapılır: fasya lata grefti, femur tespiti, kas biyopsisi. ${K8(841)}</li>
    <li>Spina iliaka anterior süperiorun (SİAS) hemen altında, sartorius ile tensör fasya lata arasındaki oluğu palpe edip yüksek frekanslı lineer probu yerleştirin. ${K8('841–842')} Sartorius üçgen görünür. ${K8('841–842')} Sinir bu oluktaki fasya iliaka kompartmanındadır; aspirasyondan sonra boşluk doldurulur. ${K8('841–842')}</li>
    <li>Komplikasyonu neredeyse yoktur. ${K8(841)} Büyük hacim femoral sinire yayılıp <b>motor blok</b> yapabilir. ${K8(842)} Direnç kaybı ve “pop” hissine dayanan eski yöntem bırakılmıştır. ${K8(842)}</li>
  </ul>
  <h3>Obturator sinir</h3>
  <ul>
    <li>Sırtüstü; olabiliyorsa uyluk hafif abdüksiyon ve dış rotasyonda. ${K8(842)} Nirengi, adduktor longus tendonu ile pektineusun medial kenarı arasındaki oluktur; giriş büyük trokanter düzeyindedir. ${K8(842)}</li>
    <li><b>Stimülatör:</b> iğne önden arkaya gider. ${K8(842)} Uzun ve kısa adduktorların seğirmesi anterior dalı gösterir. ${K8(842)} Daha derinde adduktor magnus seğirmesi posterior dalı gösterir. ${K8(842)} Çözeltinin yarısı burada, öteki yarısı anterior yanıt yeniden alınınca verilir. ${K8(842)}</li>
    <li><b>Ultrason:</b> prob pubik tüberkülün altında, inguinal ligamente paralel. ${K8(842)} Sartorius aponevrozunu ve adduktor kasları bulun. ${K8(842)} Anterior dal longus ile brevis, posterior dal brevis ile magnus arasındadır. ${K8(842)}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> Kitap sartoriusu tensör fasya latanın “lateralinde” gösterir ve obturatorun anterior dalına dönerken iğnenin “ilerletildiğini” yazar. ${K8(842)} Doğrusu: sartorius medialdedir; anterior dal daha yüzeyel olduğundan iğne geri çekilir. ${K8(842)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36d-siyatik">
  <h2>Proksimal siyatik: pozisyonu çocuk belirler</h2>
  <p class="intro">Ayak ve bacak cerrahisinin ana bloğudur; bacağın medial derisi için genellikle safen blok eklenir. ${K8(842)}</p>
  ${sekil('siyatik', 'Subgluteal girişin kemik işaretleri', `Kaynak: ${K8('842–843')}`)}
  ${sekil('pozisyon', 'Küçük çocukta sırtüstü yerleşim', `Yandan şematik görünüm. ${K8('842–843')}`)}
  <p>Sakral pleksus L4–L5 ile ilk üç sakral sinirin ön dallarından, S4’ün değişken katkısıyla, sakrumun yüzeyinde ve piriformisin önünde oluşur. ${K8(842)} Kitap, siyatik sinir ile uyluğun posterior kutanöz sinirinin büyük siyatik foramenden çıkışta ortak bir kılıfta seyrettiğini belirtir. ${K8(842)} Siyatik, uyluğun arka orta hattında popliteal apekse iner. ${K8(842)} Anatomi: <a href="#/dersler/anatomi/04e">04e</a>.</p>
  <div class="cols">
    <div class="card">
      <h3>Subgluteal</h3>
      <ul>
        <li><b>Küçük çocuk:</b> sırtüstü, kalça 90° ve diz 90° fleksiyonda. <b>Büyük çocuk:</b> yan ya da yüzüstü. ${K8(842)}</li>
        <li>Giriş: iskiyal tüberosite ile büyük trokanteri birleştiren çizginin ortası. ${K8(842)} İğne cilde dik, femura doğru; ayak seğirene kadar. ${K8(842)}</li>
        <li>Sinir yüzeyel, elle hissedilen bir oluktadır. ${K8(842)}</li>
        <li>Ultrasonla iğne görüntü düzleminde izlenebilir. ${K8(843)} Sinir stimülatörü kullanılsa da kullanılmasa da ultrason bloğu kolaylaştırır. ${K8(843)} Kateter kolay konur; majör ayak ve ayak bileği cerrahisinde iyi analjezi verir. ${K8(843)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Lateral</h3>
      <ul>
        <li>Sırtüstü, bacak hafifçe mediale dönük. ${K8(843)}</li>
        <li>İğne yatay, femurun alt kenarına doğru. Kemiğe değerse geri çekip biraz daha <b>posteriora</b> yöneltin; bacak ve ayak seğirmesi arayın. ${K8(843)}</li>
        <li>Sinirin derinliği yaşla ilişkilendirilebilir. ${K8(843)}</li>
        <li>Majör ayak cerrahisinde tarif edilmiştir. ${K8(843)} Yüksek ilaç dozuna ve hasta hareket ederken kateterin kaymasına dikkat; şeffaf örtü, uzun kullanımda tünel daha sağlam tutar. ${K8(843)}</li>
      </ul>
    </div>
  </div>
  <p><b>Teknik seçerken beş soru:</b> morbidite, hasta pozisyonu, siniri bulma yöntemi, kateter gereği, sizin deneyiminiz. ${K8(842)} Başarılı tekniklerin anestezi alanı aynıdır. ${K8(842)}</p>
  <p><b>Kontrendikasyon:</b> Kitap siyatik bloğa özgü bir kontrendikasyon belirtmez. ${K8(842)} Kompartman sendromu riski varsa çocuğu yakından izleyin, motor bloktan kaçınmak için seyreltik çözelti kullanın. ${K8(842)} Ayrıntı: <a href="#/dersler/klinik/36b">36b</a>; erişkin yaklaşımları: <a href="#/dersler/klinik/23f">23f</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-popliteal">
  <h2>Popliteal: siniri ayrılmadan önce yakalayın</h2>
  <p class="intro">Az ilaçla etkili, basit ve güvenlidir; kitabın yazarları majör ayak ve ayak bileği cerrahisinde ilk bunu seçer. ${K8(844)}</p>
  ${sekil('popliteal', 'Probu sefale kaydırın: iki dal nerede birleşir?', `Şematik kesit, lateral solda; birleşme düzeyi kişiye göre değişir. ${K8(842)} ${K8(844)}`)}
  <ol>
    <li>Lineer probu diz kıvrımına koyun, popliteal arteri bulun. ${K8(844)} Ven arterin üzerindedir. ${K8(844)}</li>
    <li>Tibial sinir artere çok yakındır; ortak peroneal sinir tibialin lateralindedir. ${K8(844)}</li>
    <li>Probu iki dalın birleştiği yere kadar sefale kaydırın; sinir damarlardan uzaklaşır. ${K8(844)} Siyatik genellikle artere göre lateral ve yüzeyeldir. ${K8(844)}</li>
    <li>Ayrılma yerinin proksimalinde görüntü düzleminde veya düzlem dışında girin. ${K8(844)} İlacın siniri çevrelediğini görün. ${K8(844)} Yerleşim sinir stimülasyonuyla da doğrulanabilir. ${K8(844)}</li>
  </ol>
  <div class="cols">
    <div class="card">
      <h3>Lateral giriş</h3>
      <p>Çocuk sırtüstü kalabilir. ${K8(844)} Patellanın üst kenarı düzeyinde, vastus lateralis ile biseps femorisin uzun başının tendonu arasındaki oluktan girilir. ${K8(844)}</p>
    </div>
    <div class="card">
      <h3>Posterior giriş (Singelyn)</h3>
      <p>Yüzüstü, tercihen sağlam taraf üzerinde yarı yüzüstü. ${K8(844)} Kitabın tarifinde 0,6 mA uyarıyla tibial ya da ortak peroneal motor yanıt doğru yeri gösterir; ortak peroneal yanıt ayağın eversiyonudur. ${K8(844)}</p>
    </div>
  </div>
  <div class="note plain"><b>Atlas notu.</b> Kitap tibial yanıtı “dorsifleksiyon” sayar ve tibial siniri ayak bileğinde “lateral malleol” düzeyine koyar. ${K8(842)} ${K8(844)} Doğrusu: tibial uyarı plantar fleksiyon yapar, sinir medial malleolün arkasından geçer. ${K8(842)} ${K8(844)}</div>
  <p>Ortak peroneal sinir fibula başı ve boynunu dolanıp yüzeyel ve derin peroneal dala, tibial sinir medial ve lateral plantar dala ayrılır. ${K8(842)} Anatomi: <a href="#/dersler/anatomi/04f">04f</a>.</p>
  <p><b>Sürekli blok:</b> Kitap majör ayak ve ayak bileği cerrahisinde sürekli siyatik blok önerir. ${K8(844)} Popliteal kateter epiduralle eşit, mükemmel analjezi verdi; idrar retansiyonu, infüzyonun kesilmesi, bulantı ve kusma daha azdı. ${K8(844)} Evde tedavinin en sık kateter yeridir. ${K8(844)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-parmak">
  <h2>Parmak: halka yerine tek palmar iğne, ayakta metatarsal blok</h2>
  <p class="intro">Anestezistler çocukta klasik dijital halka bloğu neredeyse hiç kullanmaz; metakarpal blok ve cilt altı infiltrasyon daha güvenlidir. ${K8(837)}</p>
  ${sekil('parmak', 'İlaç nereye gider, nerede duyu korunabilir?', `Şematik. ${K8(837)} ${K8(844)}`)}
  <div class="cols">
    <div class="card">
      <h3>El: tek cilt altı palmar blok</h3>
      <ul>
        <li>Metakarp başını palpe edin. ${K8(838)} 25 G iğneyle parmak tabanında avuç derisine tek enjeksiyon. ${K8(837)}</li>
        <li>Amaç, fleksör tendon kılıfına sıvı vermemek ve kuramsal enfeksiyon riskinden kaçınmaktır. ${K8(837)}</li>
        <li><b>Sınır:</b> palmar teknikler yalnız son iki falanksı ve proksimal falanksın ventral yüzünü uyuşturabilir; proksimal dorsumda duyu korunabilir. ${K8(837)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Ayak: metatarsal (midtarsal) blok</h3>
      <ul>
        <li>Sırtüstü; metatars başını tabandan palpe edin. ${K8(844)}</li>
        <li>Standart intramüsküler iğneyi dorsalden, metatarsın medial kenarına yaslayarak, ucu taban derisini itene kadar ilerletin. ${K8(844)}</li>
        <li>Yavaşça geri çekerken 1–3 mL verin. ${K8(844)}</li>
        <li>Parmağın tam anestezisi için aynısını lateral kenarda yineleyin. ${K8(844)}</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl36d-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Üç soru, her birinde beş önerme. Her önermeyi ayrı değerlendirin.</p>
  <div data-viz="mtf" data-q="kl36d-1"></div>
  <div data-viz="mtf" data-q="kl36d-2"></div>
  <div data-viz="mtf" data-q="kl36d-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl36d-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Dirsek cerrahisi geçirecek bir çocukta blok seçimini tartışın. Hesap örneği için 20 kg kabul edin. Postoperatif analjezi için brakiyal pleksus bloğu planlıyorsunuz. Hangi yaklaşımı, nasıl ve ne kadar ilaçla uygularsınız; neden?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Önce sinir muayenesi:</strong> başparmak yukarı (radyal), “O” (median), makas (ulnar). ${K8(833)} Var olan hasarı blok öncesinde saptayın. ${K8(833)}</li>
    <li><strong>Seçim:</strong> Dirsek için supraklaviküler uygundur ${K8(831)}; aksiller de dirseği kapsar, daha basittir ama muskulokutanöz sinir ayrıca bloke edilmelidir. ${K8('835–836')} İnterskalen blok ciddi komplikasyonlara yol açabilir. ${K8(832)}</li>
    <li><strong>Çocuğa özgü risk:</strong> Bebekte apikal plevra klavikula–birinci kosta düzleminin üstüne çıkar ${K8(830)}; ucu sürekli görün, köşeyi mediale doğru geçmeyin. ${K8(830)} ${K8(834)}</li>
    <li><strong>Teknik:</strong> Koronal oblik prob, arter ve birinci kosta, Doppler, görüntü düzleminde lateralden mediale, ilaç kosta–arter köşesine. ${K8(833)}</li>
    <li><strong>Doz:</strong> Ultrason eşliğinde supraklaviküler analjezi için kitapta verilen 0,2 mL/kg, 20 kg’da 4 mL eder. ${K8(834)} %0,2 ropivakainle bu hacim 8 mg (0,4 mg/kg) eder. ${K8('834–836')} Tablo 76.10’daki genel pleksus hacmi 6–10 mL, sürekli infüzyon hızı 2–4 mL/saattir. ${K8(836)}</li>
    <li><strong>Sonrası:</strong> Kompartman sendromu riski varsa seyreltik çözelti kullanın, uzvu yakından izleyin. ${K8(842)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Supraklaviküler kesiti çizin: lateral ve mediali yazın; birinci kosta, altında plevra ve akciğer, üstünde subklavyen arter, arterin lateralinde pleksus. ${K8(833)} İğneyi lateralden kosta–arter köşesine getirin. ${K8(833)}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Vertikal midklaviküler yaklaşım çocukta neden kontrendikedir? ${K8(834)} (2) Femur kırığında neden fasya iliaka? ${K8('839–840')} (3) Psoas kompartman bloğunun komplikasyonları nelerdir? ${K8(838)} (4) Ayak cerrahisinde popliteal kateterin epidurale üstünlüğü nedir? ${K8(844)} (5) Siyatik bloktan sonra bacağın medialinde ağrı varsa hangi sinir eksiktir? ${K8(842)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36d-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Bebekte apikal plevra boyna uzanır; periklaviküler blokta iğne ucu hep görünmelidir. ${K8(830)}</li>
    <li>Supraklaviküler hedef birinci kosta–subklavyen arter köşesidir; ultrasonla 0,2 mL/kg yeter. ${K8('833–834')}</li>
    <li>Vertikal midklaviküler giriş çocukta kontrendike, aksillada arteri delerek yaklaşım terk edilmiştir. ${K8('834–835')}</li>
    <li>Aksillada muskulokutanöz sinir ayrı, turnike için interkostobrakiyal sinir cilt altından bloke edilir. ${K8('835–836')}</li>
    <li>Pleksus bolusu 0,3–0,5, dirsek 0,1–0,2, bilek 0,05–0,1 mL/kg; pleksus infüzyonu 0,1–0,2 mL/kg/saat. ${K8(836)}</li>
    <li>Psoas bloğu kalça cerrahisinde analjezi sağlar. ${K8('838–840')} Kardiyak arrest ve hematom bildirilmiştir. ${K8('838–840')} Femur kırığında fasya iliaka daha kolaydır. ${K8('838–840')}</li>
    <li>Siyatik blok bacağın medialini genellikle açık bırakır; safen eklenir. ${K8(842)}</li>
    <li>Popliteal blokta prob dalların birleştiği yere kaydırılır; evde analjezi için kateter en sık popliteal bölgeye yerleştirilir. ${K8(844)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="36d"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/36c">← Pediatrik nöroaksiyel bloklar: kaudal, lomber/torasik epidural ve yenidoğan spinal anestezisi</a>
    <a href="#/dersler/klinik/36e">Sonraki: Pediatrik gövde (rektus, ilioinguinal, TAP, penil, PVB/ESP), baş–boyun blokları ve IVRA →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl36d-1'] = soru(
    1,
    'Çocukta klavikula üstü ve altı brakiyal pleksus blokları hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B76 · Servikal, supraklaviküler ve infraklaviküler yaklaşımlar',
    [
      { t: 'Bebekte apikal plevra, klavikula ile birinci kostanın oluşturduğu düzlemin altında kalır.', d: false, n: 'Yanlış. Akciğerin üst kısmı ve apikal plevra bu düzlemin üzerinden boyna girer; erişkinden en önemli farktır. [[K8 C2 s. 830]]' },
      { t: 'İnterskalen blokta stimülatörle diyafram kasılması, iğne ucunun fazla önde olduğunu gösterir.', d: true, n: 'Doğru. Frenik sinir uyarılmıştır; trapezius kasılması ise ucun fazla arkada olduğunu gösterir. [[K8 C2 s. 832]]' },
      { t: 'Supraklaviküler blokta ilaç, birinci kosta ile subklavyen arter arasındaki köşeye ulaşmalıdır.', d: true, n: 'Doğru. Tekniğin amacı yayılımın bu açıya ulaştığını görmektir. [[K8 C2 s. 833]]' },
      { t: 'Vertikal midklaviküler yaklaşım, çocukta infraklaviküler bloğun tercih edilen yoludur.', d: false, n: 'Yanlış. İğnenin yolu apikal plevra ve akciğeri tehdit ettiğinden çocukta kontrendikedir; en popüler yol medial parakorakoiddir. [[K8 C2 s. 834]]' },
      { t: 'Paraskalen blokta ulnar sinirin bloğu eksik kalabilir.', d: true, n: 'Doğru. Başarı yüksektir ama ulnar sinir ya da median sinirin medial kökü bazen tam tutulmaz. [[K8 C2 s. 833]]' }
    ]
  );

  VERI.sorular['kl36d-2'] = soru(
    2,
    'Çocukta aksiller ve distal üst ekstremite blokları hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B76 · Aksiller yaklaşım, distal bloklar ve Tablo 76.10',
    [
      { t: 'Aksiller blokta tek enjeksiyonla muskulokutanöz sinir olguların yaklaşık yarısında bloke olmaz.', d: true, n: 'Doğru. Olguların %50’sinde tutulmaz; transkorakobrakiyalis yaklaşımı bu sorunu çözmek için kullanılır. [[K8 C2 s. 835]]' },
      { t: 'Çocukta aksiller blok için arteri delerek yaklaşım önerilir.', d: false, n: 'Yanlış. Vazospazm sıklığı ve olası iskemi nedeniyle çocukta kullanılmaz. [[K8 C2 s. 835]]' },
      { t: 'Ulnar sinir için dirsekte önerilen yer, olekranon ile medial epikondil arasındaki oluktur.', d: false, n: 'Yanlış. Kübital tünelde sinir basıya uğrayabilir; dirseğin birkaç santimetre üstünde ya da altında bloke edilir. [[K8 C2 s. 837]]' },
      { t: 'Bilekte tek bir sinir gövdesi için olağan bolus 0,05–0,1 mL/kg’dır.', d: true, n: 'Doğru. Dirsekte 0,1–0,2, pleksusta 0,3–0,5 mL/kg kullanılır. [[K8 C2 s. 836]]' },
      { t: 'Tek cilt altı palmar dijital blok, proksimal falanksın dorsal yüzünde güvenilir anestezi sağlar.', d: false, n: 'Yanlış. Palmar teknikler yalnız son iki falanksı ve proksimal falanksın ventral yüzünü uyuşturabilir. [[K8 C2 s. 837]]' }
    ]
  );

  VERI.sorular['kl36d-3'] = soru(
    3,
    'Çocukta alt ekstremite blokları hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B76 · Lomber pleksus ve siyatik sinir blokları',
    [
      { t: 'Femoral sinir bloğunda iğne, femoral arterin 0,5–1,0 cm lateralinden girer.', d: true, n: 'Doğru. Giriş inguinal kıvrımın değil, inguinal ligamentin altındadır. [[K8 C2 s. 839]]' },
      { t: 'Fasya iliaka kompartman bloğu sinir stimülatörü gerektirmez.', d: true, n: 'Doğru. Uzvu oynatmak da gerekmez; bu yüzden femur kırığında daha kolaydır. [[K8 C2 s. 839]]' },
      { t: 'Safen sinir, stimülatörde kuadriseps seğirmesi aranarak bulunur.', d: false, n: 'Yanlış. Safen sinir yalnız duyusaldır, stimülatörle tanımlanamaz. Uyluğun üstünde komşu vastus medialis siniri uyarılabilir. [[K8 C2 s. 841]]' },
      { t: 'Lomber pleksusun ultrasonla ölçülen derinliği, çocukta yaştan çok ağırlıkla ilişkilidir.', d: true, n: 'Doğru. Psoas kompartman bloğunda derinlik önceden kestirilmelidir. [[K8 C2 s. 839]]' },
      { t: 'Kitapta aktarılan majör ayak cerrahisi çalışmasında sürekli popliteal blok grubunda idrar retansiyonu sürekli epidural grubuna göre daha az görülmüştür.', d: true, n: 'Doğru. Analjezi iki grupta da mükemmeldi; popliteal grupta idrar retansiyonu, infüzyon kesilmesi, bulantı ve kusma daha azdı. [[K8 C2 s. 844]]' }
    ]
  );
})();
