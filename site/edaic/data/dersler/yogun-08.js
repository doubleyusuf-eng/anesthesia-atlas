VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb08_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['havuz', 'Donör havuzu ve risk'],
    ['faz', 'İki fazlı dolaşım'],
    ['organ', 'Akciğer, hipofiz, ısı'],
    ['yonetim', 'Donör tedavisi'],
    ['dyh', 'Yönetim hedefleri'],
    ['dcd', 'Kardiyak ölüm sonrası'],
    ['alim', 'Alım ameliyatı'],
    ['bobrek', 'Canlı böbrek vericisi'],
    ['karaciger', 'Canlı karaciğer vericisi'],
    ['akciger', 'Canlı akciğer vericisi'],
    ['koruma', 'İskemi ve koruma'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/yogun/08'] = {
    grup: 'dersler',
    eyebrow: 'Yoğun bakım · Bölüm 8 · Ders 08 · Miller ek',
    baslik: 'Beyin ölümü donör patofizyolojisi, donör yönetim hedefleri (DYH), DCD (Wisconsin), alım cerrahisi ve canlı verici',
    lede: `Beyin ölümünde dolaşım önce katekolamin fırtınasına, ardından derin ve uzun süren vazoplejiye girebilir. ${K8(435)} Hedefe yönelik donör bakımı, aynı donörden nakledilebilen organ sayısını artırabilir. ${K8('433, 438–439')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb08-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb08-havuz">
  <h2>Donör havuzu: üç kaynak ve bir risk ölçeği</h2>
  <p class="intro">Organ azlığı naklin önündeki en büyük engeldir; bu yüzden havuz, kardiyak ölüm sonrası bağış ve genişletilmiş kriterlerle büyütülür. ${K8('433, 435, 437')}</p>
  ${sekil('havuz', 'ABD’de bekleyenler, nakiller ve donörler', `Etiketli uç değerler kitaptandır; aradaki noktalar kitabın grafiklerinden yaklaşık okunmuştur. ${K8('434, 436')}`)}
  <p>2015’te ABD’de 119.000’den fazla aday listedeydi, 33.000’i nakil oldu; çoğu böbrek bekliyordu. ${K8(433)} Şekil 61.1’de açık 2013’ten 2015’e daralır. ${K8('433–434')} 2016’da her 100 uygun ölüm için bağış oranı 72,3’tü (bölgelere göre 52,9–93,3). ${K8(433)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Kaynak</th><th>Payı</th><th>Greftin karşılaştığı sorun</th></tr></thead>
    <tbody>
      <tr><td><b>Beyin ölümü donörü (BÖD, DBD)</b></td><td>ABD’de çoğunluk ${K8('433–434')}</td><td>Nörolojik ölümün fizyolojik bozuklukları ve hemodinamik instabilite ${K8(433)}</td></tr>
      <tr><td><b>Kardiyak ölüm donörü (KÖD, DCD)</b></td><td>2016’da kadavra donörlerinin &gt;%17’si ${K8(435)}</td><td>Arrest öncesi zorunlu hipotansiyon, sıcak iskemi; karaciğer nakli sonrası biliyer disfonksiyon riski ${K8('433, 436')}</td></tr>
      <tr><td><b>Canlı verici</b></td><td>İncelenen dönemde sayı 7000’lerden 6600’e indi; greftlerin &gt;%95’i böbrek ${K8(435)}</td><td>Greft donör ölümünün fizyolojisine maruz kalmaz; riski sağlıklı verici taşır ${K8(440)}</td></tr>
    </tbody>
  </table></div>
  <p>Beyin ölümüne ahlaki ya da yasal itirazı olan ülkelerde canlı vericiler yaygındır; ${K8(434)} Japonya ve Kore’de canlı vericili nakil standarttır. ${K8(440)} Sevk edilmeyen donörler ile alınıp kullanılmayan organlar da havuzun büyüyebileceği alanlardır. ${K8(434)}</p>
  <p>Beyin ölümü donöründen organ alımı ancak ölüm bildiriminden sonra başlar. ${K8(434)} Kavram 1950’lerde doğdu, ölçütleri 1968’de Harvard Ad Hoc komitesi koydu. ${K8(434)} Ölümün Tekdüzen Belirlenmesi Yasası için kitap ABD’de 1981 onayını bildirir. ${K8(434)} Kitabın yazıldığı dönemde Çin’de beyin ölümünün yasal statüsü yoktu. ${K8(434)} Ölümün saptanmasında ulusal yönergeler ve kurum protokolleri izlenir. ${K8(433)} Tanı ve apne testi: <a href="#/dersler/yogun/07b">yoğun bakım 07b</a>. Donör etiği: <a href="#/dersler/klinik/41b">klinik 41b</a>.</p>

  <h3>Genişletilmiş kriter donörü (GKD) ve risk indeksleri</h3>
  <p>GKD’nin sınırı hâlâ gelişmektedir: genellikle ileri yaş, uzamış soğuk iskemi, düşük organ işlevi ve komorbidite. ${K8(437)} Risk iki kutu değil bir süreklilik olduğundan <b>donör risk indeksi (DRI)</b> geliştirilmiştir. ${K8(437)}</p>
  <div class="cols">
    <div class="card">
      <h3>Böbrek: K8’deki tarihsel modelin 10 özelliği</h3>
      <p>Yaş, boy, kilo, etnik köken, hipertansiyon, diyabet, ölüm nedeni, serum kreatinini, hepatit C durumu, kardiyak ölüm sonrası bağış. ${K8(437)}</p>
      <p>Sonuç <b>böbrek donör profil indeksine</b> (%1–100) çevrilir; yüksek değer daha çok greft başarısızlığı demektir. ${K8(437)}</p>
    </div>
    <div class="card">
      <h3>Karaciğer: 8 özellik</h3>
      <p>Yaş (&gt;40, &gt;50, &gt;60, &gt;70), ölüm nedeni (serebrovasküler olay ya da diğer), ırk (Afrikalı Amerikalı ya da diğer), kardiyak ölüm sonrası bağış, parsiyel/split greft, boy (170 cm’nin altına indikçe risk artar), bölgesel/ulusal paylaşım, soğuk iskemi süresi. ${K8(437)}</p>
    </div>
  </div>
  <p>Yüksek DRI’li karaciğer grefti alan orta–yüksek aciliyetli aday, listede bekleyene göre yine de sağkalım avantajı kazanır. ${K8(437)} Karaciğer indeksi kabul kararına yardım eder ama soğuk iskemi süresini önceden tahmin etmeyi gerektirir. ${K8(437)} KÖD ve GKD’de donör başına nakledilen organ sayıları benzerdir. ${K8('433–434')} Bu benzerlik böbreğin iskemiye dayanabilmesiyle açıklanabilir. ${K8('433–434')}</p>
  <div class="note"><b>Alıcının anestezisti için.</b> Erişkin karaciğer naklinde KÖD grefti, uzun iskemi ve donörün alımdan önce uzun hastane yatışı intraoperatif hiperkalemiyle ilişkilidir. ${K8(437)} GKD grefti ayrıca postreperfüzyon sendromu, kanama ve reoperasyonla ilişkilidir. ${K8(437)} Alıcı yönetimi: <a href="#/dersler/klinik/39b">klinik 39b</a>.</div>
</section>

<section class="wrap blk ders-sec" id="yb08-faz">
  <h2>Beyin ölümünde dolaşım: önce fırtına, sonra çöküş</h2>
  <p class="intro">Birinci faz beyin bölgelerinin iskemisi ve kafa içi basınç artışıyla başlar, kısadır. ${K8(435)} İkinci faz herniasyon ve omurilik iskemisinden doğar, derin ve süreklidir. ${K8(435)}</p>
  ${sekil('faz', 'Katekolamin fırtınasından vazoplejiye', `Eğriler nitelikseldir; eksenlerde sayı yoktur. ${K8('434–435')}`)}
  <div class="cols">
    <div class="card">
      <h3>1. Faz · hipertansif</h3>
      <ul>
        <li>Sempatik deşarj: yoğun vazokonstriksiyon, taşikardi, viseral iskemi, kanın yeniden dağılımı. ${K8('434–435')}</li>
        <li>Koroner hastalığı olmayan donörde bile akut miyokard hasarı. ${K8(435)}</li>
        <li>Bazen parasempatik aktivasyonla bradikardi. ${K8(435)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>2. Faz · hipotansif</h3>
      <ul>
        <li>Sempatik tonus kaybı, debi düşüşü, şiddetli periferik vazodilatasyon (<b>vazopleji</b>), bozulmuş hemostatik yanıt. ${K8(435)}</li>
        <li>Hacim açığı: kan kaybı, kapiller sızıntı, kafa içi basıncı için verilen osmotik tedavi, diabetes insipidus. ${K8(435)}</li>
      </ul>
    </div>
  </div>
  <p>Kalp bağışı için düşünülen donörlerin %40’ında ekokardiyografide miyokard disfonksiyonu görülür. ${K8(435)} Fırtına sırasında dolaşım yanıtının kontrolü bu hasarı önleyebilir ya da hafifletebilir, kalp nakli sayısını artırabilir. ${K8('437–438')} Düzeltilmeyen bozukluk, organ perfüzyonunu ve greftin canlılığını tehdit eder. ${K8(435)}</p>
</section>

<section class="wrap blk ders-sec" id="yb08-organ">
  <h2>Akciğer, hipofiz, pıhtılaşma ve ısı</h2>
  <p class="intro">Akciğerde ödem gelişebilir, hipofiz işlevi ve hipotalamik ısı kontrolü bozulabilir. ${K8(435)}</p>
  ${sekil('harita', 'Beyin ölümünün donör organlarındaki izleri')}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Bulgu</th><th>Mekanizma</th><th>Sıklık (%)</th></tr></thead>
    <tbody>
      <tr><td>Hipertansiyon</td><td>Katekolamin fırtınası</td><td>80–90</td></tr>
      <tr><td>Hipotansiyon</td><td>Vazopleji, hipovolemi, azalmış koroner akım, miyokard disfonksiyonu</td><td>80–90</td></tr>
      <tr><td>Bradikardi ve diğer aritmiler</td><td>Katekolamin fırtınası, miyokard hasarı, azalmış koroner akım</td><td>25–30</td></tr>
      <tr><td>Pulmoner ödem</td><td>Akut kan hacmi değişimi, kapiller hasar</td><td>10–20</td></tr>
      <tr><td>Diabetes insipidus (Dİ)</td><td>Arka hipofiz hasarı</td><td>45–80</td></tr>
      <tr><td>Dissemine intravasküler koagülasyon (DİK)</td><td>Doku faktörü salınımı, koagülopati</td><td>30–55</td></tr>
      <tr><td>Hipotermi</td><td>Hipotalamus hasarı, azalmış metabolik hız, vazodilatasyon, ısı kaybı</td><td>Değişken</td></tr>
      <tr><td>Hiperglisemi</td><td>İnsülin düzeyi düşer, insülin direnci artar</td><td>Sık</td></tr>
    </tbody>
  </table></div>
  <p class="viz-foot">Tablo: ${K8(434)}</p>
  <ul>
    <li><b>Akciğer.</b> Sistemik direnç artınca kan pulmoner dolaşıma kayar; hidrostatik basınç yükselir, kapiller sızıntı ve ödem gelişir. ${K8(435)} Steril sistemik enflamasyon nötrofil infiltrasyonunu ve geçirgenliği artırır. ${K8(435)} Alveoldeki sitokinler, nakilden sonra erken greft yetmezliği ve mortaliteyle ilişkilidir. ${K8(435)}</li>
    <li><b>Enflamasyon</b> ayrıca kalp işlevinin bozulması ve anaerobik metabolizmaya geçişle ilişkilidir; hormon dengesizliği alveol sıvı klirensini azaltabilir. ${K8(435)} Ventilasyon desteklenmezse solunum aritmisi apneye ve arreste ilerler. ${K8(435)}</li>
    <li><b>Arka hipofiz.</b> Antidiüretik hormon (ADH) eksikliği ciddi sıvı ve elektrolit bozukluklarına yol açabilir. ${K8(435)} Santral Dİ donörlerin %90 kadarında görülebilir. ${K8(435)} Ayırıcı tanı: <a href="#/dersler/yogun/01b">yoğun bakım 01b</a>.</li>
    <li><b>Ön hipofiz.</b> ACTH, TSH ve büyüme hormonu azalabilir. ${K8(435)} T3 ve T4 düşebilir, tablo ötiroid hasta sendromuna benzeyebilir. ${K8(435)} Kortizol ve insülin de bozulur. ${K8(435)}</li>
    <li><b>Isı.</b> Önce hiperpireksi olabilir, ardından hipotermi gelir. ${K8(435)}</li>
    <li><b>Pıhtılaşma.</b> DİK, izole kafa travmalı hastaların üçte birine kadarında vardır; beyinden salınan doku tromboplastinine bağlanır. ${K8(435)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb08-yonetim">
  <h2>Alım öncesi donör tedavisi</h2>
  <p class="intro">Amaç, övolemiyi koruyup arter basıncını ve debiyi olabildiğince az vazoaktif destekle sürdürmektir. ${K8(438)} Yetersiz hacim böbrek perfüzyonunu, aşırı sıvı akciğer işlevini bozabilir. ${K8(438)}</p>
  ${sekil('sivi', 'Sıvı dengesi: böbrek ile akciğer arasında', `Hacim ve ibre hareketi şematiktir. İlaçlar arasında etkinlik karşılaştırması yapılmaz. ${K8('437–438')}`)}

  <h3>Dolaşım</h3>
  <ul>
    <li><b>Hacim önce gelir.</b> Vazopleji için muhtemelen en etkili tedavi yeterli damar içi hacimdir. ${K8(437)} Ortalama arter basıncı (OAB) 60–100 mmHg olacak resüsitasyon sitokinleri düşürebilir, uygun organ sayısını artırabilir. ${K8(437)}</li>
    <li><b>Sıvı seçimi.</b> Kristaloidlerin birbirine üstünlüğü gösterilmemiştir. ${K8(437)} İzotonik kristaloidler (laktatlı Ringer, %0,9 salin) yeğlenir; salin hiperkloremik asidoz yapabilir. ${K8('437–438')} Kolloid hızlı genişletir, ama hidroksietil nişasta (HES) rutin önerilmez: böbrek hasarı, koagülopati ve gecikmiş greft fonksiyonu (DGF). ${K8('437–438')}</li>
    <li><b>Dopamin</b> kitabın aktardığı uygulamada sıvı yetmediğinde en sık kullanılan ajandır; yüksek doz gerekiyorsa ikinci ajan eklenebilir. ${K8(437)} Katekolaminlerin antienflamatuar ve immünomodülatör yararı vardır. ${K8(437)}</li>
    <li><b>Vazopressin</b> katekolamin gereksinimini azaltır, Dİ’yi tedavi eder; K8’in aktardığı Amerikan Kardiyoloji Koleji önerisinde potansiyel kalp donörü için ilk seçenektir. ${K8(437)}</li>
    <li><b>Yüksek doz norepinefrin</b> kalp grefti disfonksiyonu ve alıcı mortalitesinde artışla ilişkilidir. ${K8(438)}</li>
    <li><b>İzlem.</b> Sıvıyı yönlendirmek için invaziv monitörizasyon kullanılabilir. ${K8(438)} Kalp donöründe erken ekokardiyografi yapılır: işlevsel bozukluk düzeltilebilir, yapısal bozukluk nakli engelleyebilir. ${K8(437)} Koroner anjiyografi, şüpheli ya da bilinen koroner hastalığı olan yaşlı donörde yararlıdır. ${K8(437)}</li>
  </ul>

  <h3>Akciğer</h3>
  <p>Korunması en zor organlardandır; bağışlanan akciğerlerin yalnız %15–25’i kullanılır. ${K8(438)} Koruyucu ventilasyon ARDS çalışmalarından gelir (<a href="#/dersler/yogun/04a">yoğun bakım 04a</a>).</p>
  <ul>
    <li>Tidal hacim 6–8 mL/kg, düşük FiO₂, görece yüksek PEEP. İnspiratuvar basınç sınırlanır, alveoller açık tutulur. ${K8(438)}</li>
    <li>Rekrüitman: basınç kontrollü ventilasyon ve PEEP 15 cmH₂O, ardından daha düşük PEEP ile hacim kontrollüye dönüş. ${K8(438)}</li>
    <li>Aerosol terbutalin β-adrenerjik yolla alveol sıvı klirensini artırır. ${K8(438)} Bronkoskopi mukus tıkaçlarını temizler. ${K8(438)}</li>
    <li>Aşırı sıvıdan ve yüksek doz vazopresörden kaçının; sıvı kısıtlaması uygun akciğer sayısını artırır. ${K8(438)}</li>
    <li>Başlangıçta PaO₂/FiO₂ &lt;300 mmHg tek başına dışlama nedeni değildir: sekresyon, ödem ve atelektazi geri dönebilir. ${K8(438)}</li>
  </ul>

  <h3>Isı, hormon, elektrolit ve glukoz</h3>
  <ul>
    <li><b>Isı.</b> Geleneksel yaklaşım alım öncesinde ve sırasında aktif ısıtmayla normotermidir. ${K8(438)} Randomize çalışmada hafif hipotermi (34–35 °C), normotermiye (36,5–37,5 °C) göre böbrek naklinde DGF’yi belirgin azalttı. ${K8(438)} Retrospektif veri DGF azalmasını doğruladı; greft sağkalımında azalma saptanmadı. ${K8(438)}</li>
    <li>Çoğu retrospektif çalışmada <b>ADH</b> replasmanı böbrek, karaciğer ve kalp greftlerinde daha iyi işlevle ilişkilidir. ${K8(438)} <b>Tiroid hormonu (T3/T4)</b> desteğiyle donör başına daha fazla organ nakli ve kalp alıcısında daha iyi sağkalım bildirilmiştir. ${K8(438)}</li>
    <li><b>Metilprednizolon</b> enflamasyonu ve akciğer ödemini azaltabilir, oksijenasyonu ve alınan akciğer sayısını artırabilir. ${K8(438)} Karaciğer, kalp ve böbrekteki enflamasyonu da azaltabilir. ${K8(438)}</li>
    <li><b>Sodyum.</b> Önce hipovolemi düzeltilir, sonra hipotonik sıvıyla hipernatremi tedavi edilir. &gt;155 mmol/L kötü karaciğer nakli sonucuyla, &lt;130 ya da &gt;170 mmol/L kalp alıcısında ölüm artışıyla ilişkilidir. ${K8(438)}</li>
    <li><b>Glukoz.</b> Steroid hiperglisemiyi artırabilir, kötü kontrol donör böbreğini bozar. ${K8(438)} İnsülinle glukoz hedefi 120–180 mg/dL; dekstrozlu sıvı rutin verilmez. ${K8(438)}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> Kitap tiroid hormonunun yararını ağırlıkla retrospektif verilere dayandırır. ${K8(438)} 2023’te yayımlanan büyük randomize çalışmada hemodinamisi bozuk potansiyel kalp donörlerine verilen levotiroksin, salin ile karşılaştırıldığında nakledilen kalp sayısını artırmadı.</div>
</section>

<section class="wrap blk ders-sec" id="yb08-dyh">
  <h2>Donör yönetim hedefleri (DYH)</h2>
  <p class="intro">DYH, kardiyovasküler, pulmoner, renal ve endokrin dengeyi ölçülebilir sayılara çevirir. ${K8('438–439')} Hedeflere uyum, daha çok organın alınması ve nakledilmesiyle ilişkilidir. ${K8('438–439')}</p>
  ${sekil('hedef', 'Donörün monitörü hedeflerin içinde mi?', `Monitör, aşağıdaki tablonun seçili hedeflerini gösterir. Dalga ve örnek değerler şematiktir. ${K8(439)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Hedef</th><th>Altı DYH</th><th>Sekiz DYH</th><th>On DYH</th></tr></thead>
    <tbody>
      <tr><td>OAB (mmHg)</td><td>≥60</td><td>60–120</td><td>60–100</td></tr>
      <tr><td>Santral venöz basınç (SVB, mmHg)</td><td>≤10 (ya da serum osmolalitesi 285–295 mOsm/kg)</td><td>4–12</td><td>4–10</td></tr>
      <tr><td>Son sodyum (mmol/L)</td><td>≤155</td><td>≤155</td><td>135–160</td></tr>
      <tr><td>Vazopresör</td><td>≤1 (Dİ için ek vazopressin kabul edilir)</td><td>≤1 ya da düşük doz</td><td>≤1 ve düşük doz</td></tr>
      <tr><td>Oksijenasyon</td><td>%100 O₂ ile PaO₂ ≥300 mmHg (ya da PaO₂/FiO₂ &gt;3, FiO₂ yüzde olarak)</td><td>Son PaO₂ &gt;100 mmHg</td><td>PEEP 5 cmH₂O iken PaO₂/FiO₂ &gt;300</td></tr>
      <tr><td>Arter pH’si</td><td>7,25–7,50</td><td>7,30–7,50</td><td>7,30–7,45</td></tr>
      <tr><td>Glukoz (mg/dL)</td><td>–</td><td>≤150</td><td>&lt;150</td></tr>
      <tr><td>Alımdan önceki 4 saatte idrar (mL/kg/saat)</td><td>–</td><td>0,5–3,0</td><td>1–3</td></tr>
      <tr><td>Sol ventrikül ejeksiyon fraksiyonu</td><td>–</td><td>–</td><td>&gt;%50</td></tr>
      <tr><td>Hemoglobin (g/dL)</td><td>–</td><td>–</td><td>&gt;10</td></tr>
    </tbody>
  </table></div>
  <p class="viz-foot">Tablo: ${K8(439)}</p>
  <p>Zamanlama önemlidir: dört ya da daha çok organı nakledilen donörlerde onam anında tutturulmuş hedef sayısı belirgin fazladır. ${K8(439)} Bir çalışmada onam sırasında hedeflere ulaşma oranı %15’ti. ${K8(439)} Alımdan hemen önce bu oran çok daha yüksekti. ${K8(439)} Bu nedenle ağır nörolojik hasarda bağış niyeti netleşene dek tedavi geciktirilmez. ${K8(439)}</p>
  <div class="note plain"><b>Atlas notu.</b> Tablo 61.3’te hemoglobin için mg/dL, osmolalite için mmol/L ve oksijenasyon için PaCO₂/FiO₂ basılmıştır. ${K8(439)} Doğruları sırasıyla g/dL, mOsm/kg ve PaO₂/FiO₂’dir (FiO₂ yüzdeyse &gt;3, kesirse &gt;300).</div>
</section>

<section class="wrap blk ders-sec" id="yb08-dcd">
  <h2>Kardiyak ölüm sonrası bağış (KÖD, DCD)</h2>
  <p class="intro">Beyin ölümü gelişmemiş KÖD’de organ, nörolojik ölümün etkilerinden korunur ancak sıcak iskemiye ve hipoksemiye maruz kalır; iskemi–reperfüzyon riski BÖD’den yüksektir. ${K8(436)}</p>
  ${sekil('dcd', 'Yaşam desteğinin kesilmesinden soğuk yıkamaya', `Kategori 3 ve 2 örnekleri şematiktir. Süreler ölçekli değildir. ${K8('436, 439')}`)}

  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Kategori</th><th>Durum</th><th>Tür</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>Hastaneye geldiğinde ölmüş</td><td>Kontrolsüz</td></tr>
      <tr><td>2</td><td>Başarısız resüsitasyon</td><td>Kontrolsüz</td></tr>
      <tr><td><b>3</b></td><td>Kardiyak arreste yakın; nakil için ideal kaynak, çoğu yoğun bakım hastası</td><td><b>Kontrollü</b></td></tr>
      <tr><td><b>4</b></td><td>Beyin ölümü donöründe kardiyak arrest</td><td><b>Kontrollü</b></td></tr>
      <tr><td>5</td><td>Yoğun bakımda beklenmeyen arrest</td><td>Kontrolsüz</td></tr>
    </tbody>
  </table></div>
  <p class="viz-foot">Tablo: ${K8('435–436, 439')}</p>
  <p>Kontrollü bağışta (tipik olarak kategori 3) desteğin çekilmesi planlanır ve ekip hazır bekler; kontrolsüzde sıcak iskemi belirgin daha uzundur. ${K8(435)} Kitaptaki serilerde çoğu kontrollüdür; kontrolsüz gruptan da başarılı greftler bildirilmiştir. ${K8(435)}</p>
  <p>Beyin ölümü kabul edilmeden önce kadavra organları KÖD’den alınırdı, organ azlığı bu kaynağa ilgiyi geri getirdi. ${K8(435)} Amerikan Anestezistler Derneği kurum protokolleri için örnek politika yayımlamıştır. ${K8(435)}</p>

  <h3>Süreç: iki ekip, iki ayrı karar</h3>
  <ol>
    <li><b>Aday.</b> Genellikle geri dönüşsüz beyin ya da omurilik hasarı vardır, beyin ölümü ölçütleri karşılanmaz; anlamlı yaşam kalitesi beklenmez. ${K8(435)}</li>
    <li><b>Desteği sonlandırma kararı</b> klinik yarar sağlanamamasına dayanır, hasta ve ailenin isteğine uyar, nakil tartışmasından bağımsızdır. ${K8('435–436')} Nakil ekibi katılamaz. ${K8('435–436')}</li>
    <li><b>Yer.</b> Destek genellikle sıcak iskemiyi kısaltmak için ameliyathanede çekilir. ${K8(439)} Aile hastanın yanında kalmak isterse yakın bir alan seçilebilir. ${K8(439)}</li>
    <li><b>Konfor.</b> Trakeal tüp çıkarılır, destek durdurulur. ${K8(436)} Opioid ve benzodiazepin sürdürülür, sempatik yanıta göre titre edilebilir. ${K8(439)}</li>
    <li><b>Ölüm bildirimi.</b> Nakille ilgisi olmayan hekim, nabızsızlığı ya da arter dalgasının yokluğunu muayeneyle doğrular. ${K8(436)} Dolaşımın durması ile bildirim arasında genellikle <b>2–5 dakika</b> beklenir. ${K8(436)}</li>
    <li><b>Alım</b> yalnız ölüm ilanından sonra başlar. ${K8(436)} Alım ekibi geri dönüşsüz ölüm saptanana kadar hasta yönetimine girmez. ${K8(439)}</li>
  </ol>
  <div class="note"><b>Ölümden önce tartışmalı girişimler.</b> Hastaya yararı olmayan greft koruyucu tedaviler, özellikle ölümü hızlandırabilecek ilaçlar tartışmalıdır; bazı protokoller hastaya etkisi en az olanlara izin verir. ${K8('436, 439')} Heparin alımı kolaylaştırır, kanama riski nedeniyle bazı kurumlarda verilmez. ${K8(439)} Destek kesilmeden hemen önce femoral arter ve ven kanülasyonu, ölümden sonra hızlı soğuk yıkama ya da ECMO sağlar; ölümden sonra ECMO şiddetli etik tartışma konusudur. ${K8(439)} Çoğu protokol ölüm öncesi tedavi için özel onam ister. ${K8(439)}</div>
  <p>Bu süre kitabın aktardığı uygulamaya aittir. ${K8('433, 436')} Ölüm bildirimi ulusal yönergelere ve kurumun benimsediği prosedüre göre yapılır. ${K8('433, 436')}</p>

  <h3>Wisconsin Üniversitesi puanı: arrest ne kadar yakın?</h3>
  <p>Ekstübasyondan arreste kadar geçen süre uzarsa organlar, özellikle komorbiditesi olan donörde uygunluğunu yitirebilir. ${K8(436)} Altı başlık altında hesaplanan puan bu süreyi öngörmeye yardım eder. ${K8(436)} Solunum ve oksijenasyon ölçütleri 10. dakikadaki değerlerdir. ${K8(436)}</p>
  ${sekil('wisconsin', 'Puanı hesaplayın', `Tablo 61.2 tam 12/dk, 200 mL ve 20 cmH₂O değerlerine puan atamaz. Hesaplayıcı yalnız tabloda tanımlanan aralıkları kullanır. ${K8(436)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Değişken</th><th>1 puan</th><th>2 puan</th><th>3 puan</th></tr></thead>
    <tbody>
      <tr><td>10. dk solunum sayısı (/dk)</td><td>&gt;12</td><td>–</td><td>&lt;12</td></tr>
      <tr><td>10. dk tidal hacim (mL)</td><td>&gt;200</td><td>–</td><td>&lt;200</td></tr>
      <tr><td>10. dk negatif inspiratuvar kuvvetin büyüklüğü (cmH₂O)</td><td>&gt;20</td><td>–</td><td>&lt;20</td></tr>
      <tr><td><b>Spontan solunum hiç yok</b></td><td colspan="3">Yukarıdaki üç satırın yerine <b>9 puan</b></td></tr>
      <tr><td>Vücut kitle indeksi (VKİ, kg/m²)</td><td>&lt;25</td><td>25–29</td><td>≥30</td></tr>
      <tr><td>Vazopresör</td><td>Yok</td><td>1</td><td>≥2</td></tr>
      <tr><td>Yaş (yıl)</td><td>0–30</td><td>31–50</td><td>&gt;50</td></tr>
      <tr><td>Hava yolu</td><td>Trakeostomi</td><td>–</td><td>Endotrakeal tüp</td></tr>
      <tr><td>10. dk O₂ satürasyonu</td><td>&gt;%90</td><td>%80–90</td><td>&lt;%80</td></tr>
    </tbody>
  </table></div>
  <p><b>8–12:</b> solumaya devam etme olasılığı yüksek. <b>13–18:</b> orta. <b>19–24:</b> düşük; apne ve kalp durmasının yakın olması beklenir. ${K8(436)}</p>

  <h3>Hangi organ ne kadar dayanır?</h3>
  <ul>
    <li><b>Böbrek</b> sık kullanılır: DGF daha sık, ama kısa ve uzun dönem greft sağkalımı iyidir. ${K8('436–437')}</li>
    <li><b>Karaciğerde</b> intrahepatik darlıklı iskemik kolanjiyopati, primer işlevsizlik ve DGF riski yüksektir. ${K8(437)} Yaşlı, kilolu donör ve uzun iskemi kolanjiyopatiyi sıklaştırır. ${K8(437)}</li>
    <li><b>Kalp ve akciğer</b> iskemiye duyarlıdır; kitap yalnız birkaç başarılı olgudan söz eder. ${K8(437)}</li>
  </ul>
  <p>Ölümün tek bir tanımında birleşme eğilimi vardır: bilinç kapasitesi ile solunum kapasitesinin birlikte, geri dönüşsüz kaybı. ${K8(436)}</p>
</section>

<section class="wrap blk ders-sec" id="yb08-alim">
  <h2>Organ alım ameliyatında anestezi</h2>
  <p class="intro">Ölüm sonrası alımda anestezi bakımı yalnız beyin ölümü donöründe gerekir ve organlar soğuk solüsyonla perfüze edilince biter. ${K8('439–440')} Alımların çoğu üçüncü basamakta değil, toplum hastanelerinde yapılır. ${K8(439)}</p>
  ${sekil('alim', 'Cerrahi alan ve aort kanülü')}
  <p>Çoğu donör entübe ve İV vazoaktif destekle gelir. ${K8(440)} Cerrahi ekiple anestezi ekibinin iletişimi organ kalitesini korumada önemlidir. ${K8(440)} Cerrahi alan, sternotomiyle uzatılan orta hat laparotomisiyle açılır. ${K8(439)} Aortaya yıkama kanülü konur, alana buz uygulanır. ${K8(439)} Organlar iskemiye duyarlılık sırasıyla, <b>önce kalp, en son böbrek</b> olmak üzere damarlarıyla çıkarılır. ${K8(439)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Durum</th><th>Ne yapılır?</th></tr></thead>
    <tbody>
      <tr><td>Hareket</td><td>Spinal reflekslerden kaynaklanır; nöromüsküler bloker verilir ${K8(440)}</td></tr>
      <tr><td>Hipertansiyon</td><td>Spinal refleks ya da cerrahi uyarı katekolamin salar. Volatil ajan yeğlenir; vazodilatör ve opioid de kullanılabilir. Volatil ajan iskemik ön koşullama yararı da sağlayabilir ${K8(440)}</td></tr>
      <tr><td>Hipotansiyon, kan kaybı</td><td>Sıvı ve vazoaktif ilaç; stabil dolaşım organa zarar vermeden diseksiyon sağlar ${K8(440)}</td></tr>
      <tr><td><b>Anlamlı bradikardi</b></td><td><b>Atropine yanıt vermez.</b> Doğrudan etkili kronotrop, ör. <b>izoproterenol</b> el altında olmalıdır ${K8(440)}</td></tr>
      <tr><td>Kros klemp öncesi</td><td>Genellikle heparin verilir. Kalp ya da akciğer alınacaksa pulmoner arter ve/veya santral venöz kateter geri çekilir. Akciğer alınacaksa iyi havalandırılır ${K8(440)}</td></tr>
      <tr><td>Kros klemp sırası</td><td>Sistemik direnci düşürüp solüsyonun eşit dağılmasını sağlamak için fentolamin ya da akciğer alımında alprostadil kullanılabilir ${K8(440)}</td></tr>
      <tr><td>Soğuk perfüzyon başlayınca</td><td>Mekanik ventilasyon ve anestezi bakımı durdurulabilir ${K8(440)}</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="yb08-bobrek">
  <h2>Canlı verici ilkeleri ve böbrek vericisi</h2>
  <p class="intro">Canlı bağış elektif planlanır, soğuk iskemiyi kısaltır ve alıcıyı en iyi durumunda ameliyata getirir. ${K8(440)} Bedeli, sağlıklı kişiyi riske sokmasıdır. ${K8(440)}</p>
  ${sekil('bobrek', 'Neden genellikle sol böbrek?')}

  <h3>Verici değerlendirmesi</h3>
  <ul>
    <li>Tıbbi, psikolojik ve sosyal değerlendirme kontrendikasyonu ve <b>zorlamayı</b> dışlar. ${K8(440)} Birçok kurumda onamı, hastayla ilişkisi olmayan bir hasta savunucusu kolaylaştırır. ${K8(440)} Yaşam kalitesinde azalma ve mali kayıp da konuşulur. ${K8(440)}</li>
    <li>ABD’de akraba dışı vericiler artık büyük payı oluşturur; çapraz ya da zincir bağış uyumsuz çiftlere uyumlu greft sağlar. ${K8(440)} Yaşlı ve obez vericiler de kabul edilmeye başlanmıştır. ${K8(440)} Tek vericiden çoklu organ bağışı nadirdir; iyi seçim, açık risk anlatımı ve yakın takip ister. ${K8(440)}</li>
    <li>K8’e göre birçok merkez glomerüler filtrasyon hızı (GFH) sınırı olarak <b>80 mL/dk/1,73 m²</b> kullanır. ${K8(440)} GFH idrar kreatinin klirensiyle tahmin edilir; sınırdaysa işaretleyici maddelerle (radyoaktif olan ya da olmayan) ölçülür. ${K8(440)} Bazı merkezler daha düşüğünü kabul eder. ${K8(440)}</li>
  </ul>
  <p>İlk başarılı böbrek nakli 1954’te tek yumurta ikizleri arasında yapıldı. ${K8(440)} Canlı vericiler ABD’de böbrek nakillerinin yaklaşık %29’unu sağlar; greft daha iyi çalışır, daha uzun dayanır, nakil öncesi diyalizi önleyebilir. ${K8(440)} Alıcı tarafı: <a href="#/dersler/klinik/12b">klinik 12b</a>, <a href="#/dersler/klinik/39a">39a</a>.</p>

  <h3>Donör nefrektomi</h3>
  <p>Laparoskopi, subkostal lateral açık kesinin yerini almıştır: daha az ağrı, daha hızlı iyileşme, daha kısa yatış. ${K8(440)} Hasta yan yatar, masa böbrek yatağı yükselecek biçimde fleksiyona getirilir. ${K8(440)} Böbrek serbestlenir; üreter, renal ven ve arter diseke edilir, adrenal ven ayrılır. ${K8(440)} Klemplemeden sonra böbrek küçük kesiden, el yardımıyla ya da yardımsız çıkarılır. ${K8(440)}</p>
  <p>Sağ nefrektomide duodenumun mobilizasyonu ve böbreğin karaciğerden ayrılması eklenir. ${K8(440)} Retroperitoneal yaklaşım karın organlarını daha az oynatır; tek insizyonlu ve robotik teknikler de bildirilmiştir. ${K8('440–441')}</p>
  <div class="cols">
    <div class="card">
      <h3>Anestezi</h3>
      <ul>
        <li>Laparoskopide genel anestezi; açık nefrektomide genellikle genel + epidural. ${K8(441)} Noninvaziv izlem ve 1–2 geniş periferik damar yolu çoğunlukla yeter. ${K8(441)}</li>
        <li>Transfüzyon nadirdir; bazı merkezler büyük damar yaralanmasına karşı tarama ya da 1–2 ünite çapraz karşılaştırma yapar. ${K8(441)}</li>
        <li><b>Azot protoksitten kaçının:</b> bağırsağı genişletir, görüşü bozar. ${K8(441)}</li>
        <li>Düşük insüflasyon basıncı renal ven ve parankime basıyı önleyebilir; yüksek basınç venöz dönüşü azaltır ve ameliyat sonrası böbrek işlev bozukluğuyla ilişkili olabilir. ${K8(441)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Böbreği koruma</h3>
      <ul>
        <li>Sıvı: bazıları liberal (10–20 mL/kg/saat) verir, bazıları idrarı izler; <b>&gt;2 mL/kg/saat</b> idrar gereksinimin üstünde sıvı verildiğini gösterir. ${K8(441)} Çoğu merkez izotonik kristaloid seçer. ${K8(441)}</li>
        <li>Cerrah furosemid ya da mannitol isteyebilir. ${K8(441)}</li>
        <li>Renal damarlar klemplenmeden hemen önce <b>heparin 3000–5000 İÜ</b> İV; protokol merkeze göre değişir. ${K8(441)}</li>
        <li>Sıvıya rağmen hipotansiyonda greft vazokonstriksiyonundan kaçınmak için <b>efedrin ya da dopamin</b>, doğrudan etkili vazopresöre yeğlenir. ${K8(441)}</li>
      </ul>
    </div>
  </div>
  <p><b>Sonrası.</b> Böbrek çıkınca kapanış hızlıdır; nöromüsküler blok geri döndürülmüş olmalıdır. ${K8(441)} Laparoskopide ağrı hafif–ortadır; port yerinden, karın kesisinden, pelvik organların oynatılmasından, diyafram irritasyonundan ya da üreter kolikinden doğar. ${K8(441)} Önce İV, sonra oral opioid ve asetaminofen. ${K8(441)} Prostaglandine bağlı böbrek etkisi nedeniyle NSAİİ’ler çok dikkatle kullanılır. ${K8(441)} Açık cerrahide ağrı günlerce sürer, atelektazi ve enfeksiyona yol açabilir; epidural düşünülür. ${K8(441)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Böbrek vericisinde risk</th><th>Sıklık</th></tr></thead>
    <tbody>
      <tr><td>İlk 6 hafta: yeniden yatış · girişimsel işlem · reoperasyon · transfüzyon</td><td>%2,1 · %0,9 · %0,5 · %0,4</td></tr>
      <tr><td>90 günlük mortalite (80.000’den fazla verici; çalışmanın 15 yıllık döneminde değişmedi)</td><td>10.000’de 3,1</td></tr>
      <tr><td>Pulmoner emboli, ölümün ana nedeni</td><td>%0,1</td></tr>
      <tr><td>GFH kaybı</td><td>Yaklaşık %30; çoğunda 3 ay içinde &gt;60 mL/dk</td></tr>
    </tbody>
  </table></div>
  <p class="viz-foot">Tablo: ${K8(441)}</p>
  <p>Tromboemboli riski orta olduğundan mobilizasyona kadar aralıklı pnömatik kompresyon ve profilaktik heparin önerilir. ${K8(441)} K8’de uzun dönem mortalite artışı bildirilmez. ${K8(441)} Afrikalı Amerikalı ve obez vericilerde kronik böbrek yetmezliği, hipertansiyon ve diyabet görece sıktır. ${K8(441)} Ancak nefrektominin buna katkısı bilinmemektedir; veriler retrospektiftir. ${K8(441)}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitap son dönem böbrek yetmezliği riskinin artmadığını düşündüren veriler aktarır. ${K8(441)} Benzer sağlık durumundaki bağış yapmamış kişilerle karşılaştırıldığında vericilerde risk daha yüksek bulunmuştur, ancak mutlak risk düşüktür.</div>
</section>

<section class="wrap blk ders-sec" id="yb08-karaciger">
  <h2>Canlı karaciğer vericisi</h2>
  <p class="intro">Karaciğerin üçte ikisi alınsa bile K8’e göre kalan doku 2–3 haftada eski boyutuna ulaşabilir; çocuğa verilen parça da alıcıyla büyür. ${K8(441)} Ancak verici böbreğe göre daha çok risk alır. ${K8(441)}</p>
  ${sekil('karaciger', 'Hangi alıcıya hangi segmentler?', `Segment numaraları ve sınırlar şematiktir. ${K8('441–442')}`)}
  <p>İlk kez 1988’de çocuk alıcılarda tanımlandı; bazı Asya ülkelerinde yaygındır, ABD’de karaciğer nakillerinin %5’inden azdır. ${K8(441)} Çoğu kronik karaciğer hastalığında elektif yapılır, akut yetmezlikte nadirdir, çok ileri evrede tartışmalıdır. ${K8(441)}</p>
  <p><b>Hacim hesabı</b> bu nakle özgüdür: formüller ağırlık, boy, yaş ve cinsiyeti; görüntüleme doğrudan ölçümü kullanır. ${K8(441)} Amaç alıcıda boyuta göre küçük grefti önlemek, vericiye yeterli karaciğer bırakmaktır. ${K8(441)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Rezeksiyon</th><th>Segment</th><th>Kullanım ve özellik</th></tr></thead>
    <tbody>
      <tr><td>Sol lateral</td><td>II, III</td><td>Çocuk alıcı ${K8(441)}</td></tr>
      <tr><td>Sol hepatektomi</td><td>II, III, IV</td><td>Çocuk ya da küçük alıcı. Daha kolay, daha kısa; giderek laparoskopik ${K8('441–442')}</td></tr>
      <tr><td><b>Sağ hepatektomi</b></td><td>V, VI, VII, VIII</td><td>Erişkinden erişkine. Daha zor, daha riskli; greft 500–1000 g, vericide yaklaşık üçte bir kalır ${K8(442)}</td></tr>
    </tbody>
  </table></div>
  <p>Tek verici yetmezse iki vericiden bir alıcıya greft bildirilmiştir. ${K8(442)}</p>

  <h3>Anestezi yönetimi</h3>
  <ul>
    <li>Verici ve aileyle riskler konuşulur; çoğu program cerrahiden bir gün önce başlayan ayrıntılı eğitim ve destek verir. ${K8(442)}</li>
    <li>Kas gevşeticili genel anestezi, supin ve ters Trendelenburg, iki geniş İV yol, arter kateteri, nazogastrik tüp. ${K8(442)} Kesi L biçiminde ya da bilateral subkostaldir. ${K8(442)}</li>
    <li><b>Ani hipotansiyon</b> karaciğer çevrilirken venöz dönüş azalınca olur. ${K8(442)} Karaciğeri yerine koymak düzeltir; kısa etkili vazoaktif ilaç ya da sıvı bolusu da genellikle yeterlidir. ${K8(442)}</li>
    <li>Kanın çoğu <b>parankim transeksiyonunda</b> kaybedilir. ${K8(442)} Damarlar klemplenip ayrılır, greft çıkarılır, damarlar ve safra yolu dikilir. ${K8(442)} Hemostazdan sonra karın kapatılır. ${K8(442)}</li>
  </ul>
  <div class="cols">
    <div class="card">
      <h3>Düşük SVB (&lt;5 cmH₂O) tartışması</h3>
      <p><b>Yanında:</b> sinüzoid drenajını artırır, geri akımı azaltır; greft ödemini çözer, işlevini iyileştirebilir. ${K8(443)} Bunun için sıvı kısıtlanır, bazen diüretik veya vazodilatör eklenir. ${K8(443)}</p>
      <p><b>Karşısında:</b> kanamayla ilişkisi her çalışmada gösterilememiştir; steatoz, ağırlık ve cinsiyet daha önemli olabilir. ${K8(443)} Kateter risk taşır, masif kanamada toparlanma güçleşir. ${K8(443)} Yazarın kurumunda SVB için nadiren kateter takılır; periferik venöz basınç seçenektir. ${K8(443)}</p>
    </div>
    <div class="card">
      <h3>Kan koruma ve uyanma</h3>
      <p>Hücre kurtarma (cell saver), ameliyat öncesi hazırlanan 1–2 ünite otolog kan ya da 1–2 ünitelik izovolemik hemodilüsyon; çoğu hastada biri ya da birkaçı yeter. ${K8(443)}</p>
      <p>Greft çıktıktan sonra aşırı sıvı, kalan karaciğeri konjesyone eder. ${K8(443)} Çoğu verici ameliyathanede ekstübe edilir; göğüs içi basıncı düşünce konjesyon azalır. ${K8(443)} Yoğun bakım genellikle gerekmez. ${K8(443)}</p>
    </div>
  </div>
  <p>İlk saatlerde İV opioid ve analjezik dikkatle verilir: kalan karaciğer bir ölçüde yetersiz sayılır. ${K8(443)} Debiyi koruyun; hipovolemi, anemi ve hipoterminin tetiklediği koagülopatiyi önleyin. ${K8(443)}</p>
  <p><b>Epidural tartışmalıdır.</b> Epidural kullanılmazsa hasta kontrollü analjezi seçilebilir. ${K8(443)} Epidural, İV hasta kontrollü analjeziye göre daha iyi ağrı kontrolü ve daha az sedasyon sağlar, solunum enfeksiyonunu azaltır. ${K8(443)} Ancak PT ve aPTT uzar, trombosit düşer; değişiklik <b>2–3. günde</b> doruktadır. ${K8(443)} Kateter genellikle 3–5 gün, koagülasyon düzelene dek çekilmez. ${K8(443)} 755 vericilik seride kateter komplikasyonu olmadı, 242 vericilik çalışma da güvenli buldu; tromboelastogram çoğunlukla hiperkoagülabilite gösterir. ${K8(443)} Seriler nadir hematomu yakalayacak güçte değildir. ${K8(443)}</p>

  <h3>Komplikasyonlar</h3>
  <p>Erişkinden erişkine 760 vericilik, 12 yıl izlemli çalışmada yaklaşık %40 komplikasyon (296 verici, 557 olay), %19’unda birden fazla; 20 işlem iptal edildi. ${K8('443–444')} Ameliyat öncesi kreatinin yüksekliği, intraoperatif hipotansiyon ve transfüzyon riskle ilişkiliydi, merkez deneyiminin artması daha az komplikasyonla ilişkili değildi. ${K8(443)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Grup</th><th>760 işlemde sıklık (%)</th></tr></thead>
    <tbody>
      <tr><td>Enfeksiyon ve safra</td><td>Enfeksiyon 13,2 · safra kaçağı/biloma 8,1 · karın içi apse 1,2 · biliyer darlık 0,7</td></tr>
      <tr><td>Toraks</td><td>Plevral efüzyon 11,0 · pulmoner ödem 2,1 · pnömotoraks 0,8</td></tr>
      <tr><td>Karın</td><td>İnsizyonel herni 6,6 · asit 2,8 · plansız reeksplorasyon 2,7 · bağırsak obstrüksiyonu 1,6</td></tr>
      <tr><td>Tromboz</td><td>Pulmoner emboli 1,0 · derin ven trombozu 0,8 · portal ven 0,5 · inferior vena kava 0,4</td></tr>
      <tr><td>Sinir ve ruhsal</td><td>Psikolojik zorluk 5,6 · nöropraksi 3,4</td></tr>
    </tbody>
  </table></div>
  <p class="viz-foot">Tablo: ${K8(444)}</p>
  <p>Çoğu kalıcı sakatlık bırakmaz, ama ölüm bildirilmiştir; safra kaçağı ve darlığı güç iyileşir, uzun yatış ve yeni cerrahi gerektirebilir. ${K8(443)} Başka bir çalışmada 5202 vericinin %12’sinde en az bir komplikasyon gelişti. ${K8(443)} Majör olaylar için %3,8 bildirildi (çeviride payda belirsiz). ${K8(443)} Sağ hepatektomide majör olay sıklığı iki katına çıktı. ${K8(443)} Alıcı tarafı: <a href="#/dersler/klinik/13c">klinik 13c</a>, <a href="#/dersler/klinik/39c">39c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb08-akciger">
  <h2>Canlı akciğer vericisi</h2>
  <p class="intro">Tek vericili olgular bildirilse de genellikle iki verici gerekir. ${K8(443)} Birinin sağ, ötekinin sol alt lobu alıcının iki akciğerinin yerine geçer. ${K8(443)} Üç anestezi indüksiyonunun zamanı eşgüdüm ister. ${K8(443)}</p>
  ${sekil('akciger', 'İki verici, iki alt lob, bir alıcı')}
  <ol>
    <li><b>Önce tek lümenli tüp:</b> indüksiyondan sonra, kesiden önce fiberoptik bronkoskopiyle değerlendirme. ${K8('443–444')}</li>
    <li>Devam kararı verilince <b>sol çift lümenli tüpe</b> geçilir. ${K8(444)} Standart izlem, arter kateteri ve kapnografi yeterli olabilir. ${K8(444)}</li>
    <li>Kitabın sol yan yatış örneğinde pozisyon verildikten sonra tüpün yeri fiberoptikle yeniden doğrulanır, torakotomi yapılır. ${K8(444)}</li>
    <li><b>Prostaglandin E1</b> infüzyonu pulmoner damarları genişletir; hipotansiyondan kaçınarak titre edilir. ${K8(444)}</li>
    <li>Mobilizasyon bitince akciğer <b>5–10 dakika</b> yeniden havalandırılır, <b>heparin ve steroid</b> verilir, akciğer söndürülüp lob çıkarılır. ${K8(444)}</li>
  </ol>
  <p>Başarılı anastomoz için yeterli bronş, arter ve ven güdüğü gerekir. ${K8(443)} Bronşiyal hava kaçağı tüp drenajını ve yatışı uzatır. ${K8(443)} Torasik epidural yararlıdır; heparin verileceği için tartışmalı olsa da analjezi, atelektazi ve enfeksiyondan korunma kullanımını haklı çıkarır. ${K8(444)} Kateter cerrahiden saatler önce takılabilir. ${K8(444)}</p>
</section>

<section class="wrap blk ders-sec" id="yb08-koruma">
  <h2>İskemi–reperfüzyon hasarı ve organ koruma</h2>
  <p class="intro">Greftin kan akımı kesildiği için iskemi–reperfüzyon hasarı kaçınılmazdır; soğuk saklama ve makine perfüzyonu hasarı azaltmaya çalışır. ${K8('444–445')}</p>
  ${sekil('hucre', 'Hücre neden şişer, kan dönünce neden ölür?', `Şematik model. ${K8(444)}`)}
  <p>İskemide oksijensiz kalan hücrenin ATP ve glikojeni tükenir. ${K8(444)} Na⁺/K⁺ pompası durur, sodyum içeri girer ve hücre şişer. ${K8(444)} Hücre içi siklik AMP ve adenilat siklaz etkinliği azalır, damar geçirgenliği artar. ${K8(444)} Reperfüzyonda nekroz, apoptoz ve otofajiye bağlı ölüm görülebilir. ${K8(444)} Doğal antikorlar neoantijenleri tanır, kompleman ve bağışıklık yanıtları etkinleşir, hücreler hasarlı alana göç eder. ${K8(444)}</p>

  <h3>Statik soğuk saklama (4 °C)</h3>
  ${sekil('koruma', 'Saklama süresi ve perfüzyon yolları', `Süreler kitabın genel kabul edilen sınırlarıdır. ${K8('444–445')}`)}
  <p>Genel kabul gören soğuk iskemi sınırı <b>böbrekte 24, karaciğerde 12, kalpte 6, akciğerde 4 saattir</b>. Soğuk, metabolizmayı yavaşlatır ama durdurmaz; biriken metabolitler ve hücre içi kalsiyum süreyi sınırlar. ${K8(444)} İskemi kısa tutulur; ama uzun saklanabilen organ uzaktaki daha uygun alıcıya ulaşabilir. ${K8(444)}</p>
  <ul>
    <li><b>UW solüsyonu</b> en çok kullanılanlardandır; yüksek potasyum ve ATP için adenozin içerir. ${K8(444)} HTK’ye göre, özellikle karaciğerde, hiperkalemi riski daha yüksektir. ${K8(444)}</li>
    <li><b>HTK (histidin–triptofan–ketoglutarat)</b> kardiyopleji olarak geliştirildi, Avrupa’da yaygınlaşıyor; karın organlarında kötü greft işleviyle ilişkili olabilir. ${K8(444)}</li>
    <li>Solüsyon ne olursa olsun, reperfüzyondan önce kolloidle yıkamak ağır hiperkalemi olasılığını düşürür. ${K8(444)}</li>
    <li>Organa özel: akciğer için Perfadex, kalp için Celsior. ${K8(444)}</li>
  </ul>

  <h3>Makine perfüzyonu</h3>
  <p>Saklamayı uzatabilir, organın canlılığını ölçtürebilir ve tedaviye olanak verebilir. ${K8(444)} Hipotermik (4–10 °C), subnormotermik (12–30 °C) ya da normotermik (35–37 °C) yapılır; normotermide oksijen eklenmelidir. ${K8('444–445')} Alımda bölgesel perfüzyon, nakilde kontrollü ısınma ile birleştirilebilir. ${K8(445)} Makine perfüzyonu kısa dönemde DGF’yi ve primer işlevsizliği azaltabilir; yarar yüksek riskli donörde daha belirgindir. ${K8(445)} Perfüzat biyobelirteçleri hasarı yansıtabilir ve sonucu öngörebilir; metabolomik, proteomik ve genomik testler gelecekte katkı verebilir. ${K8(445)}</p>
  <p>Volatil ajanla ön koşullama hayvanda dokuyu korur; insanda miyokard enfarktüsünde bazı yararlar gösterilmiş, kesinleşmemiştir. ${K8(445)} Rekombinant ajanlar preklinik aşamadadır. ${K8(445)}</p>
</section>

<section class="wrap blk ders-sec" id="yb08-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Donör patofizyolojisi ve hedefler, kardiyak ölüm sonrası bağış ve canlı verici üzerine üç soru. Her önermeyi bağımsız değerlendirin.</p>
  <div data-viz="mtf" data-q="yb08-1"></div>
  <div data-viz="mtf" data-q="yb08-2"></div>
  <div data-viz="mtf" data-q="yb08-3"></div>
</section>

<section class="wrap blk ders-sec" id="yb08-p2">
  <h2>Part II · SOE · Yoğun bakım</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Beyin ölümü bildirilen bir donörde hipotansiyon, santral Dİ, hipernatremi ve hipotermi var. ${K8('435, 438–439')} Başlangıç PaO₂/FiO₂ oranı 300 mmHg’nin altında. ${K8(438)} Bu tabloyu nasıl açıklar, alıma kadar ve alım ameliyatında donörü nasıl yönetirsiniz?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Önce ölüm bildirimi.</strong> Alım ancak ölüm bildiriminden sonra başlar. ${K8(434)}</li>
    <li><strong>Tabloyu iki fazla açıklayın.</strong> Katekolamin fırtınasını vazopleji izler; Dİ, osmotik tedavi ve kapiller sızıntı hacmi azaltır. ${K8(435)}</li>
    <li><strong>Dolaşım.</strong> İzotonik kristaloidle övolemi, OAB 60–100 mmHg; yetmezse vazoaktif ilaç. ${K8('437–438')} Vazopressin burada hem basıncı hem Dİ’yi tedavi eder. ${K8('437–438')} Ekokardiyografi isteyin. ${K8('437–438')}</li>
    <li><strong>Sodyum ve glukoz.</strong> Hipovolemi düzeldikten sonra hipotonik sıvı verilir. ${K8(438)} Sodyum hedefi altılı ve sekizli sette ≤155, onlu sette 135–160 mmol/L. ${K8(439)} İnsülinle glukoz hedefi metinde 120–180 mg/dL, sekizli sette ≤150, onlu sette &lt;150 mg/dL. ${K8('438–439')}</li>
    <li><strong>Akciğer.</strong> 6–8 mL/kg, düşük FiO₂, yeterli PEEP, rekrüitman, bronkoskopi; aşırı sıvıdan kaçının. ${K8(438)} Başlangıçtaki düşük oran tek başına dışlama nedeni değildir. ${K8(438)}</li>
    <li><strong>Hormon ve ısı.</strong> Metilprednizolon, ADH ve tiroid replasmanını kanıtın sınırıyla anlatın. 34–35 °C böbrekte DGF’yi azaltmıştır. ${K8(438)}</li>
    <li><strong>Alım ameliyatı.</strong> Nöromüsküler bloker, volatil ajan, izoproterenol hazır; klemp öncesi genellikle heparin. ${K8(440)} Kalp veya akciğer alımında pulmoner arter ve/veya santral venöz kateteri geri çekin. ${K8(440)} Soğuk perfüzyonla bakım biter. ${K8(440)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Zaman eksenine sistemik damar direnci ve arter basıncını çizin: dik ve kısa tepe, ardından süren çöküş. ${K8('434–435')} Üstüne nedenleri (iskemi, herniasyon), altına organ etkilerini yazın. ${K8('434–435')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Bu donörde bradikardi gelişirse atropin etkili midir, hangi ilacı hazır tutarsınız? ${K8(440)} (2) KÖD’de ölümü kim, ne kadar bekledikten sonra bildirir? ${K8(436)} (3) Wisconsin puanı 21 olan hastada ne beklersiniz? ${K8(436)} (4) Organların soğuk iskemi sınırları nedir? ${K8(444)} (5) Canlı karaciğer vericisinde epidural takar mısınız? ${K8(443)}</div>
</section>

<section class="wrap blk ders-sec" id="yb08-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Fırtına geçici, vazopleji uzun sürer; önce hacim, sonra vazopresör. ${K8('435, 437')} Kalp donöründe ve Dİ’de vazopressin öne çıkar. ${K8('435, 437')}</li>
    <li>Hedef setlerinin özü: OAB en az 60 mmHg, sodyum ≤155 mmol/L (onlu sette 135–160 mmol/L). ${K8(439)} Vazopresör sayısı ve doz sınırı sete göre değişir. ${K8(439)} Erken hedef uyumu daha çok organ nakliyle ilişkilidir. ${K8(439)}</li>
    <li>Kategori 3 ve 4 kontrollü KÖD kapsamındadır. ${K8('435–436')} Destek kesme kararı ve ölüm bildirimi nakil ekibinden bağımsızdır; K8’de bildirim öncesi tipik bekleme 2–5 dakikadır. ${K8('435–436')}</li>
    <li>Wisconsin 8–12 puanda solumanın sürmesi, 19–24 puanda yakın arrest olasıdır. ${K8(436)}</li>
    <li>BÖD’de anlamlı bradikardi atropine yanıt vermez, izoproterenol hazır olur; kalp ilk, böbrek son çıkar. ${K8('439–440')}</li>
    <li>Canlı böbrek vericisinde K8’e göre birçok merkezde GFH sınırı 80 mL/dk/1,73 m²; klemp öncesi heparin, sıvıya rağmen hipotansiyonda K8’e göre efedrin ya da dopamin. ${K8('440–441')}</li>
    <li>Sağ hepatektomi vericiye yaklaşık üçte bir karaciğer bırakır; koagülopati 2–3. günde doruktadır. ${K8('442–443')}</li>
    <li>Soğuk iskemi sınırı: böbrek 24, karaciğer 12, kalp 6, akciğer 4 saat. ${K8(444)}</li>
  </ul>
  <div data-viz="tamam" data-modul="yogun" data-bolum="08"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/yogun/07b">← SAK/vazospazm, İSH, status epileptikus, GBS/MG krizi, SSS enfeksiyonları ve beyin ölümü tanı/etik ilkeleri</a>
    <a href="#/dersler/yogun/09">Sonraki: Akciğer ultrasonu (BLUE protokolü, pnömotoraks, B-çizgileri, efüzyon) ve YBÜ POCUS →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Yoğun bakım', onermeler });

  VERI.sorular['yb08-1'] = soru(
    1,
    'Beyin ölümü donörünün patofizyolojisi ve alım öncesi yönetimi için aşağıdakileri değerlendirin:',
    'K8 C2 B61 · Donör patofizyolojisi ve DYH',
    [
      { t: 'Hipertansif faz derin ve süreklidir, hipotansif faz ise geçicidir.', d: false, n: 'Yanlış. Hipertansif faz geçicidir; herniasyon ve omurilik iskemisinden doğan hipotansif faz derin ve süreklidir [[K8 C2 s. 435]].' },
      { t: 'Potansiyel kalp donöründe vazopressin hem katekolamin gereksinimini azaltır hem de diabetes insipidusu tedavi eder.', d: true, n: 'Doğru. Vazopressin katekolamin ihtiyacını azaltırken antidiüretik etki de sağlar [[K8 C2 s. 437]].' },
      { t: 'Donör değerlendirmesinin başında PaO₂/FiO₂ oranının 300 mmHg’nin altında olması akciğer bağışını kesin olarak dışlar.', d: false, n: 'Yanlış. Sekresyon, ödem ve atelektazi geri dönebilir; başlangıç değeri dışlama gerekçesi yapılmamalıdır [[K8 C2 s. 438]].' },
      { t: 'Randomize bir çalışmada donörde 34–35 °C hedefi, normotermiye göre böbrek alıcısında daha az gecikmiş greft fonksiyonuyla ilişkiliydi.', d: true, n: 'Doğru. Karşılaştırma grubu 36,5–37,5 °C idi; retrospektif çalışmada da gecikmiş greft fonksiyonu azalmıştır [[K8 C2 s. 438]].' },
      { t: 'Donörde serum sodyumunun 155 mmol/L’nin üzerinde olması karaciğer nakli sonrası kötü sonuçlarla ilişkilidir.', d: true, n: 'Doğru. Ağır hipernatreminin alımdan önce düzeltilmesi nakil sonrası karaciğer disfonksiyonunu hafifletiyor gibi görünmektedir [[K8 C2 s. 438]].' }
    ]
  );

  VERI.sorular['yb08-2'] = soru(
    2,
    'Kardiyak ölüm sonrası bağış (KÖD, DCD) ve organ alımı için aşağıdakileri değerlendirin:',
    'K8 C2 B61 · KÖD, Wisconsin puanı ve alım cerrahisi',
    [
      { t: 'Başarısız resüsitasyon sonrası bağış (kategori 2) kontrollü kardiyak ölüm donörü sayılır.', d: false, n: 'Yanlış. Yalnız kategori 3 ve 4 kontrollüdür; kategori 1, 2 ve 5 kontrolsüzdür [[K8 C2 s. 435]].' },
      { t: 'Wisconsin puanının 22 olması, yaşam desteği kesildikten sonra hastanın uzun süre solumasının beklendiğini gösterir.', d: false, n: 'Yanlış. 19–24 puan apne ve kalp durmasının yakın olduğunu gösterir; uzun süre soluma 8–12 puanda beklenir [[K8 C2 s. 436]].' },
      { t: 'Kardiyak ölüm donöründen alınan karaciğerde iskemik kolanjiyopati olasılığı beyin ölümü donörüne göre daha yüksektir.', d: true, n: 'Doğru. Donörün yaşlı ya da kilolu olması ve uzun iskemi riski artırır [[K8 C2 s. 437]].' },
      { t: 'Kardiyak ölüm bildirimini, alım için hazır bekleyen nakil ekibinin hekimi yapar.', d: false, n: 'Yanlış. Ölümü organ nakliyle ilgisi olmayan bir hekim bildirir [[K8 C2 s. 436]].' },
      { t: 'Alım ameliyatında beyin ölümü donöründe gelişen anlamlı bradikardi atropine yanıt vermez.', d: true, n: 'Doğru. Bu nedenle izoproterenol gibi doğrudan etkili bir kronotrop hazır bulundurulur [[K8 C2 s. 440]].' }
    ]
  );

  VERI.sorular['yb08-3'] = soru(
    3,
    'Canlı organ vericisi ve organ koruma için aşağıdakileri değerlendirin:',
    'K8 C2 B61 · Canlı verici ve organ koruma',
    [
      { t: 'Canlı böbrek bağışında sol böbrek, damarlarının daha uzun olması ve cerrahi ulaşım kolaylığı nedeniyle genellikle yeğlenir.', d: true, n: 'Doğru. Sağ renal ven kısadır ve sağ renal arter inferior vena kavanın arkasından geçer [[K8 C2 s. 440]].' },
      { t: 'K8’de tarif edilen laparoskopik donör nefrektomisinde renal damarlar klemplenmeden hemen önce intravenöz heparin verilir.', d: true, n: 'Doğru. Kitaptaki doz 3000–5000 İÜ’dür; protokol kuruma göre değişir [[K8 C2 s. 441]].' },
      { t: 'Donör hepatektomi sonrası koagülasyon testlerindeki bozulma ilk ameliyat gecesi doruğa çıkar ve ertesi gün düzelir.', d: false, n: 'Yanlış. PT ve aPTT uzaması ile trombosit düşüşü 2–3. günlerde doruktadır, sonra normale döner [[K8 C2 s. 443]].' },
      { t: 'Canlı akciğer naklinde tipik olarak bir alıcıya iki ayrı vericinin alt lobları takılır.', d: true, n: 'Doğru. Sağ alt lob bir vericiden, sol alt lob ötekinden alınır [[K8 C2 s. 443]].' },
      { t: 'Statik soğuk saklamada kabul edilen süre akciğer için yaklaşık 4 saat, böbrek için yaklaşık 24 saattir.', d: true, n: 'Doğru. Karaciğer için 12, kalp için 6 saat kabul edilir [[K8 C2 s. 444]].' }
    ]
  );
})();
