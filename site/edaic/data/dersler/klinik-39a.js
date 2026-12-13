VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl39a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['aday', 'Aday ve eşleştirme'],
    ['sdbh', 'SDBH’nin yükü'],
    ['kah', 'KAH taraması'],
    ['gun', 'Ameliyat günü ve indüksiyon'],
    ['greft', 'Klempten reperfüzyona'],
    ['dgf', 'Greft idrar yapmıyor'],
    ['nakildisi', 'Nakil dışı cerrahi'],
    ['turler', 'SPK, PAK, PTA'],
    ['phazirlik', 'Pankreas adayı'],
    ['drenaj', 'Pankreas cerrahisi'],
    ['glukoz', 'Glukoz ve klemp'],
    ['kayip', 'Pankreas: sonrası'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/39a'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 39 · Ders 39a · Miller ek',
    baslik: 'Böbrek nakli derinleştirmesi (DGF, nakil dışı cerrahi) ve pankreas / eşzamanlı böbrek–pankreas (SPK) transplantasyonu',
    lede: `Böbrek naklinde iki iş belirleyicidir: sessiz koroner hastalığı önceden bulmak ve klemp açıldığında greftin perfüzyon basıncını korumak. ${K8('400, 404')} Pankreas nakli buna üçüncüsünü ekler: greft dakikalar içinde insülin salabilir ve glukozu yeniden yönetmeniz gerekir. ${K8('411–412')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl39a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl39a-aday">
  <h2>Aday kim, organ nereden geliyor?</h2>
  <p class="intro">Böbrek en sık nakledilen organdır. ${K8(400)} Nedeni ne olursa olsun son dönem böbrek hastalığı (SDBH) nakil endikasyonudur. ${K8(403)} Kitabın ele aldığı dönemde alıcılar geçmişe göre daha yaşlıdır ve daha fazla kronik hastalık taşır. ${K8(400)}</p>
  ${sekil('neden', 'Bekleme listesinde diyabetin payı büyüyor', `ABD, yetişkin bekleme listesi. ${K8(403)} Noktalar eğriden okunmuş yaklaşık değerlerdir. ${K8(403)}`)}
  <p>Genç hastada glomerüler, konjenital ve polikistik hastalıklar öne çıkar. ${K8(403)} ABD’de en yaygın nedenler hipertansiyona ve diyabete bağlı nefropatilerdir. ${K8(403)} Greft yetmezliği de büyüyen bir endikasyondur: 2015’te listedeki adayların %16’sı yeniden nakil bekliyordu. ${K8(403)}</p>

  <h3>Arz talebin gerisinde</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Ölçüt</th><th>Kitaptaki değer</th></tr></thead>
    <tbody>
      <tr><td>Organ nakli, dünya 2015 / ABD 2016</td><td>126.670 / 33.610 ${K8(400)}</td></tr>
      <tr><td>Böbreğin payı, dünya 2015 / ABD 2016</td><td>%67 / %56,7 ${K8(401)}</td></tr>
      <tr><td>Böbrek–pankreas / tek pankreas, ABD 2016</td><td>%2,4 / %0,6 ${K8(401)}</td></tr>
      <tr><td>SDBH, ABD 2015 sonu</td><td>703.243 hasta (önceki yıla göre %3,4 artış); %30’unda çalışan greft var ${K8(402)}</td></tr>
      <tr><td>Böbrek nakli, ABD 2016</td><td>19.060; artış kadavra donörden, canlı donör yılda yaklaşık 5000 ${K8('402–403')}</td></tr>
      <tr><td>Böbrek bekleme listesi, ABD 2016</td><td>30.869 hasta eklendi, 33.291 hasta çıkarıldı ${K8(402)}</td></tr>
      <tr><td>1 yıllık kadavra böbrek grefti sağkalımı</td><td>ABD, Avrupa, Kanada ve Avustralya/Yeni Zelanda’da &gt;%90 ${K8(403)}</td></tr>
    </tbody>
  </table></div>
  <p>Donör kaynağı ülkeye göre değişir: Afrika ve Asya’da birçok ülke yalnız canlı bağışa, bazı Avrupa ülkeleri başlıca kadavraya dayanır. ${K8(402)} Kadavradan alınan böbreğin beş yıllık greft sağkalımı Avrupa, Kanada ve Avustralya/Yeni Zelanda’da ABD’den biraz iyidir; nedeni tam bilinmez. ${K8(403)} Açığı kapatma yolları şunlardır:</p>
  <ul>
    <li><strong>Canlı donör:</strong> greft sağkalımı kadavradan iyidir. ${K8(403)} <strong>Çapraz bağışta</strong> iki uyumsuz donör–alıcı çifti böbreklerini değiştirerek iki uyumlu çift oluşturur. ${K8(403)}</li>
    <li><strong>Genişletilmiş ölçütlü donör:</strong> beyin ölümünden sonra alınan marjinal greftler ve kalp ölümünden sonra bağış. ${K8(400)} Greft perfüzyon teknikleri marjinal organlarda sonucu iyileştirir. ${K8(400)}</li>
    <li><strong>Paylaşım kuralı:</strong> ABD’nin 2014 sistemi azınlıklara, B kan grubuna, yüksek duyarlılığı olanlara ve uzun süre diyaliz görenlere erişimi artırdı. ${K8(403)} İlk 18 ayda nakil sayısı %7 arttı. ${K8(403)} Yüksek duyarlılığı olanlarda nakil oranı bir yılda dört katına çıktı; duyarlı grubun 6 aylık greft sağkalımı önceki 11 yılla aynı kaldı. ${K8('403, 409')}</li>
  </ul>

  <h3>Listeye alma kararı</h3>
  <p>Komitede nefrolog, nakil cerrahı, psikiyatrist, diyetisyen ve sosyal hizmet uzmanı bulunur. ${K8(401)} Üç soru sorulur: Nakil endikasyonu var mı? Eşlik eden hastalık nakle engel mi? Hasta ruhsal ve sosyal açıdan yüksek riskli ameliyatı, rehabilitasyonu ve uzun süreli immünosüpresyonu kaldırabilir mi? ${K8(401)} Anestezi uzmanına şu adaylar danışılır: ${K8(401)}</p>
  <ul>
    <li>önemli kardiyovasküler ya da solunumsal hastalık veya çoklu organ yetmezliği ${K8(401)}</li>
    <li>yetersiz beslenme ve fonksiyonel durum ${K8(401)}</li>
    <li>damar yolu sorunu ya da bilinen anestezik risk ${K8(401)}</li>
  </ul>
  <p>Abdominal organ naklinde bazı merkezlerin kontrendikasyon saydığı durumlar: ciddi koroner arter hastalığı (KAH), orta–ağır pulmoner hipertansiyon, metastatik hastalık, kontrolsüz intrakraniyal hipertansiyon ve tedavi edilmemiş sepsis. ${K8('401–402')} Alkol ya da madde kullanımı ve tedaviye uyumu bozacak sosyal destek eksikliği psikososyal engeldir. ${K8(402)} Yaş tek başına genellikle engel değildir; yaşla birlikte biriken hastalıklar engel olur. ${K8(402)} Nakil sonrasında yaşam desteği, vazopresör ya da diyaliz gerektiren kritik hastada sağkalım düşüktür. ${K8(401)}</p>

  <h3>Eşleştirme üç adımdır</h3>
  <ol>
    <li><strong>ABO</strong> kan grubu uyumu belirlenir. ${K8(408)}</li>
    <li>İnsan lökosit antijeni (<strong>HLA</strong>) profilleri karşılaştırılır. ${K8('408–409')} Reddi, uyumsuz HLA’yı tanıyan alıcı bağışıklık sistemi başlatır; uyumsuz böbrekte greft kaybı modern immünosüpresyona rağmen hâlâ daha yüksektir. ${K8('408–409')}</li>
    <li><strong>Çapraz eşleştirme:</strong> ameliyattan önce alıcı kanı donör hücreleriyle karıştırılır ve donör antijenlerine karşı antikor aranır. ${K8(408)}</li>
  </ol>
  <p>Kadavra donörde adayların HLA profilleri karşılaştırılarak en uygun eşleşme aranır. ${K8(409)} Canlı donörde HLA eşleştirmesi ameliyattan çok önce biter. ${K8(409)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39a-sdbh">
  <h2>SDBH ameliyat riskini nasıl etkiler?</h2>
  <p class="intro">Üreminin organ etkileri ve diyaliz <a href="#/dersler/klinik/11b">11b’de</a> anlatıldı. İlk sırada kalp gelir: hemodiyaliz hastalarındaki ölümlerin %35–40’ı kardiyovaskülerdir. ${K8('403–404')}</p>
  ${sekil('pht', 'Fistül akımı ve üremi pulmoner basıncı nasıl yükseltir?', `Akımlar şematiktir; kaynak bu ilişki için sayı vermez. ${K8(405)}`)}
  <p>Diyaliz hastalarında gizli pulmoner hipertansiyon bir seride %40’a varmıştır. ${K8(405)} Azalmış sağkalımla ilişkilidir, bu yüzden aranmalıdır; nakilden sonra gerileyebilir. ${K8(405)}</p>
  <div class="cols">
    <div class="card">
      <h3>Kalp ve damar</h3>
      <ul>
        <li>Ateroskleroz hızlanır; koroner, serebral ve periferik damarlar tutulur. ${K8(404)} Glomerüler filtrasyon hızı (GFH) düştükçe kardiyak ölüm riski artar. ${K8(404)}</li>
        <li>En sık iki eko bulgusu konsantrik sol ventrikül hipertrofisi ve diyastolik disfonksiyondur. ${K8(404)} Hacim yükü diyastolik yetmezliği açığa çıkarır. ${K8(404)}</li>
        <li>Dilate kardiyomiyopati, perikardit ve efüzyon da görülebilir. ${K8(404)}</li>
        <li>Hipertansiyon %30 hastada SDBH’nin nedeni olabilir; hiperreninemi, hipervolemi ve renal damar değişiklikleriyle sonucu da olabilir. ${K8(404)}</li>
        <li><strong>Kardiyorenal sendrom:</strong> bir organın yetmezliği ötekini bozar. ${K8(404)} Nakil sistolik disfonksiyonu, ventrikül genişlemesini ve hipertrofiyi geriletebilir. ${K8(404)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Ritim ve inme</h3>
      <ul>
        <li>Atriyal fibrilasyon hemodiyaliz hastalarının yaklaşık %27’sindedir; inme, kalp yetmezliği ve hemodinamik bozulmayla ilişkilidir. ${K8(404)}</li>
        <li>SDBH’de inme riski genel popülasyondan yaklaşık %50 yüksektir. ${K8(404)} Bu hastada antikoagülasyon kararı zordur. ${K8(404)}</li>
        <li>En ciddi elektrolit bozukluğu hiperkalemidir. ${K8(403)} Asidoz, organik asit birikimine bağlı anyon açıklıdır. ${K8(403)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Kanama ve pıhtı birlikte</h3>
      <ul>
        <li>Trombosit aktivitesi, adezyonu ve agregasyonu azalır. ${K8(404)}</li>
        <li>Aynı hastada fibrinojen yüksek, antitrombin düşüktür; edinilmiş trombofili ve endotel değişikliği eklenir. ${K8(404)} Derin ven trombozu, pulmoner emboli, fistül ve kateter trombozu görülür. ${K8(404)}</li>
        <li>Bu değişikliklerin çoğu nakilden sonra düzelir. ${K8(404)}</li>
        <li>Eritropoetin eksikliğine bağlı anemi normokrom normositerdir; demir eksikliği, inflamasyon ve kemik iliği fibrozisi ağırlaştırır. ${K8(404)} Kitap, eritropoezi uyaran ilaçlar ve demirle hemoglobinin 11–12 g/dL’ye ulaşabildiğini bildirir. ${K8(404)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Mide ve sinir</h3>
      <ul>
        <li>Son öğün ne zaman olursa olsun mide dolu olabilir. ${K8(404)} Dispepsi hemodiyaliz hastalarının %50–70’indedir; diyabet ve obezite boşalmayı daha da geciktirir. ${K8(404)}</li>
        <li>Diyaliz hastalarında periferik nöropati %90, otonom disfonksiyon yaklaşık %50 sıklıktadır: ortostatik hipotansiyon, aritmi, mide dismotilitesi. ${K8(404)}</li>
        <li>Asteriksis, nöbet ve mental bozukluk düzenli diyalizde nadirdir. ${K8(404)} Nörolojik bulguların en etkili tedavisi nakildir. ${K8(404)}</li>
      </ul>
    </div>
  </div>
  <div class="note"><b>Atlas notu.</b> Kitap üremide von Willebrand faktörü ve faktör VIII üretiminin azaldığını yazar. ${K8(404)} Üremide trombosit işlevi bozulabilirken von Willebrand faktörü ve faktör VIII düzeyleri yüksek olabilir.</div>
</section>

<section class="wrap blk ders-sec" id="kl39a-kah">
  <h2>Sessiz koroner hastalık nasıl aranır?</h2>
  <p class="intro">Kardiyak değerlendirmenin asıl hedefi gizli iskemik kalp hastalığıdır. ${K8(404)} Genel algoritma fonksiyonel kapasiteye, nakil bildirisi ise risk etkeni sayısına bakar. ${K8(405)} Aynı hasta iki yoldan farklı sonuca gidebilir. ${K8(405)}</p>
  ${sekil('tarama', 'Aynı aday, iki kılavuz: test yapılır mı?', K8(405))}
  <div class="cols">
    <div class="card">
      <h3>2014 ACC/AHA: kalp dışı cerrahi</h3>
      <p>KAH veya risk etkenleri, klinik ve cerrahi risk ile fonksiyonel kapasite basamak basamak değerlendirilir. ${K8(405)} Kitabın aktardığı algoritmada kapasite 4–10 MET ya da &gt;10 MET ise başka test önerilmez. ${K8(405)} &lt;4 MET ya da bilinmiyorsa iskemi testi düşünülebilir. ${K8(405)} Ayrıntı: <a href="#/dersler/klinik/03a">03a</a>.</p>
    </div>
    <div class="card">
      <h3>2012 AHA/ACC: nakil adayı</h3>
      <p>Fonksiyonel durumdan bağımsız olarak şu sekiz etkenden <strong>üç ya da daha fazlası</strong> varsa noninvaziv test düşünülür: ${K8(405)}</p>
      <ul>
        <li>bilinen kardiyovasküler hastalık, diyabet, hipertansiyon, dislipidemi ${K8(405)}</li>
        <li>diyaliz &gt;1 yıl, yaş &gt;60, tütün, sol ventrikül hipertrofisi ${K8(405)}</li>
      </ul>
    </div>
  </div>
  <h3>Metabolik eşdeğer (MET) neden yanıltabilir?</h3>
  <p>SDBH hastalarının çoğu kondisyon kaybı nedeniyle zaten egzersiz yapamaz. ${K8(405)} Düşük MET kalbi özgül biçimde göstermez. ${K8(405)} Böbrek yetmezliğinin kendisi ise bir KAH risk etkenidir. ${K8(405)} Belirti de güvenilmezdir: akut miyokart enfarktüsünde göğüs ağrısı diyaliz hastalarının %44’ünde, diyaliz almayanların %68’inde vardı. ${K8(405)} Noninvaziv testte iskemisi gösterilen asemptomatik adayların yalnız küçük bölümü 2014 kılavuzuyla yakalanabilmiştir. ${K8(405)}</p>
  <h3>İskemi testlerinin sınırlılıkları</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Test</th><th>SDBH’de sorunu</th></tr></thead>
    <tbody>
      <tr><td>Miyokart perfüzyon görüntüleme</td><td>Diyabetlide koroner vazodilatöre yanıt azalır; yanlış negatif ${K8(405)}</td></tr>
      <tr><td>Dobutamin stres ekokardiyografi</td><td>Kronotropik yetersizlikle hedef kalp hızına ulaşılamaz ${K8(405)}</td></tr>
      <tr><td>Stres ekokardiyografi</td><td>Sol ventrikül hipertrofisi ters duvar hareketini gizler ${K8(405)}</td></tr>
    </tbody>
  </table></div>
  <p>Kitap, birden fazla KAH risk etkeni olan asemptomatik adaylarda da noninvaziv testin düşünülebileceğini belirtir. ${K8(405)} Pozitif test prognostik bilgi verir. ${K8(405)} İndüklenebilir iskemi ya da miyokart hasarı, kardiyak ölüm riskini belirgin artırır. ${K8(405)} Doğrulanmış tek bir standart yaklaşım yoktur; öykü, kalp hastalığı bulguları, fonksiyonel durum ve risk etkenleri basamaklı değerlendirilir. ${K8(405)}</p>
  <ul>
    <li><strong>EKG:</strong> çoğu adayda, özellikle &gt;40 yaşta uygun başlangıç testidir. ${K8(405)} Bilinen KAH, periferik damar hastalığı ya da kardiyak semptom varsa çekilmelidir. ${K8(405)}</li>
    <li><strong>Transtorasik eko:</strong> adayların çoğunda uygundur; yapıyı, iki ventrikülün işlevini ve pulmoner basıncı gösterir. ${K8(405)} Ciddi pulmoner hipertansiyonda sağ kalp kateterizasyonu gerekebilir. ${K8(405)}</li>
    <li><strong>Listede beklerken:</strong> asemptomatik hastada rutin periyodik test önerilmez. ${K8(406)} Bilinen kalp hastalığında düzenli değerlendirme yapılır, ancak sıklığı tanımlanmamıştır. ${K8(406)}</li>
  </ul>
  <div class="note"><b>Atlas notu.</b> Kitabın aktardığı 2014 ACC/AHA kılavuzunun ${K8(405)} yerini 2024 AHA/ACC kılavuzu aldı. Stres testi, kapasitesi düşük veya bilinmeyen, perioperatif riski yüksek seçilmiş hastalarda sonucu yönetimi değiştirecekse düşünülebilir.</div>
</section>

<section class="wrap blk ders-sec" id="kl39a-gun">
  <h2>Ameliyat günü: potasyum, kuru ağırlık, dolu mide</h2>
  <p class="intro">Kadavra böbreği yaklaşık 24 saatlik soğuk iskemiye dayanır. ${K8(404)} Bu yüzden nakil acil sayılır; canlı donörde ise ayrıntılı değerlendirmeye zaman vardır. ${K8(404)} K7’nin verdiği süre ve nakil temelleri: <a href="#/dersler/klinik/12b">12b</a>.</p>
  ${sekil('potasyum', 'Süksinilkolin sonrası potasyum nasıl değişir?', `Artış ve süresi K8’den alınmıştır. ${K8(406)} Eğri şematiktir ve 5,5 mEq/L çizgisi başlangıç değerini değerlendirmek içindir. ${K8(406)}`)}

  <h3>Kontrol listesi</h3>
  <ul>
    <li><strong>Diyaliz:</strong> programı sürer, mümkünse ameliyattan hemen önce yapılır. ${K8(406)}</li>
    <li><strong>Laboratuvar:</strong> elektrolitler, tam kan sayımı, trombosit. ${K8(406)} Potasyum yüksekse, özellikle EKG değişikliği varsa ameliyatı ertelemeyi veya acil diyalizi düşün. ${K8(406)}</li>
    <li><strong>Hacim:</strong> bugünkü ağırlığı kuru ağırlıkla karşılaştır. ${K8(406)} Fazlaysa yüklenme ve konjestif yetmezlik riski vardır; yüklenme bulgusunda acil diyaliz gerekir. ${K8(406)} Ortostatik değişiklik, istirahatte hipotansiyon ve taşikardi ciddi hipovolemiyi gösterebilir. ${K8(406)}</li>
    <li><strong>Glukoz:</strong> o gün ölçülür, oral antidiyabetikler kesilir, ciddi hiperglisemide seri ölçümle insülin başlanır. ${K8(406)} K8’in aktardığı hedef 110–160 mg/dL, insülin başlama eşiği ise &gt;180 mg/dL’dir. ${K8(406)} Sıkı kontrolün nakilde yararı gösterilmemiştir; hipoglisemi riski vardır. ${K8(406)}</li>
    <li><strong>Kan:</strong> çapraz eşleşmesi yapılmış eritrosit hazır olur. ${K8(406)} Büyük kanama sık değildir ama büyük damarlar açıldığından ani ve felaket boyutunda olabilir. ${K8(406)}</li>
    <li><strong>Kalp:</strong> bilinen kalp hastalığında ya da semptom değişiminde yatak başı ultrasonla ventrikül, kapak ve perikardı gör. ${K8(406)}</li>
    <li><strong>İlaçlar:</strong> β-bloker, statin, α<sub>2</sub>-agonist, kalsiyum kanal blokeri ve ACE inhibitörü için nakle özgü veri azdır; genel ACC/AHA önerileri izlenir. ${K8(406)} Hangi ilacı alacağı hastaya söylenir. ${K8(406)} Kadavradan nakilde aciliyet, ameliyat öncesi antihipertansif tedaviyi planlamak için kalan süreyi kısıtlar. ${K8(406)}</li>
  </ul>

  <h3>İndüksiyon</h3>
  <p>Tercih edilen yöntem endotrakeal genel anestezidir; aspirasyon riski nedeniyle hızlı seri indüksiyon yapılır. ${K8(406)} Öncesinde partikülsüz oral antasit ve intravenöz H<sub>2</sub> blokeri düşünülebilir. ${K8(406)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Seçenek</th><th>Ne zaman, nasıl?</th></tr></thead>
    <tbody>
      <tr><td>Süksinilkolin</td><td>Potasyum normal sınırdaysa (genellikle &lt;5,5 mEq/L) standart dozda kullanılabilir. ${K8(406)} Artış 0,5–1,0 mEq/L, süresi 10–15 dk; böbreği normal hastadakiyle aynı. ${K8(406)}</td></tr>
      <tr><td>Roküronyum 0,8–1,2 mg/kg IV</td><td>Hiperkalemi ya da başka kontrendikasyonda modifiye hızlı seri indüksiyon. ${K8(406)} Etkisi uzar. ${K8(406)}</td></tr>
    </tbody>
  </table></div>
  <p>Propofolle indüksiyonda ikisinin entübasyon koşulları benzerdir (26 çalışmalık meta-analiz). ${K8(406)} Kronik hipertansif hastada laringoskopi yanıtı abartılı olabilir; kısa etkili ajan ya da opioid titre edilir. ${K8(406)} Entübasyondan kesiye kadar ise tersine hipotansiyon gelişebilir, özellikle diyaliz sonrası hipovolemik olan ya da renin–anjiyotensin blokeri alan hastada. ${K8(406)}</p>

  <h3>İzlem ve damar yolu</h3>
  <ul>
    <li>Genç, sağlıklı alıcıda standart noninvaziv izlem yetebilir. ${K8(407)} Kontrolsüz hipertansiyon, KAH ya da kalp yetmezliğinde arter kateteri yararlıdır. ${K8(407)}</li>
    <li>Radial kateter fistülün <strong>karşı</strong> tarafına konur. ${K8(407)} Yine de gelecekteki fistül yerini tehlikeye atabileceği tartılır. ${K8(407)}</li>
    <li><strong>Greftle aynı taraftaki femoral arter kontrendikedir:</strong> hematom ya da tromboz grefti bozar. ${K8(407)}</li>
    <li>Santral venöz basınç sıvı yanıtını güvenilir göstermez. ${K8(407)} Santral yol sıvı, immünosüpresan, vazoaktif ilaç, örnek alma ve fistülü veya diyaliz kateteri olmayan hastada uygun kateterle acil diyaliz için işe yarar; birçok merkez rutin takmaz. ${K8(407)}</li>
    <li>İleri KAH, ventrikül disfonksiyonu ya da pulmoner hipertansiyonda pulmoner arter kateteri veya transözofageal eko düşünülebilir. ${K8(407)}</li>
    <li>Geniş venöz yol şarttır. ${K8(407)} Fistüller ve santral ven trombozu girişimi zorlaştırabilir. ${K8(407)}</li>
  </ul>

  <h3>İdame</h3>
  <p>Bozulmuş böbrek işlevinde ilaç seçimi <a href="#/dersler/klinik/11a">11a</a> ve <a href="#/dersler/klinik/11c">11c’de</a>. Nakil için özet:</p>
  <ul>
    <li><strong>Volatil:</strong> desfluran ve izofluran nefrotoksik değildir. ${K8(407)} Sevofluranın florür ve bileşik A kaygısına karşın böbrek yetmezliğinde zararı gösterilmemiştir; makul seçenektir. ${K8(407)}</li>
    <li><strong>Opioid:</strong> fentanil, sufentanil, alfentanil, remifentanil uygundur. ${K8(407)} Morfin, oksikodon ve meperidinin aktif metabolitleri birikir. ${K8(407)}</li>
    <li><strong>Kas gevşetici:</strong> sisatrakuryum tercih edilir. ${K8(407)} Veküronyum ve roküronyum uzar, pankuronyumdan kaçınılır. ${K8(407)} Derlenme her ilaçta değişkendir; blok yakından izlenir. ${K8(407)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-greft">
  <h2>Klempten reperfüzyona: grefti basınç yaşatır</h2>
  <p class="intro">Klemp açılınca greftin kanlanması alıcının arter basıncına kalır. ${K8('407–408')} Hipotansiyon grefti az perfüze eder, iskemik hasarı hızlandırır ve damar trombozuna katkıda bulunur. ${K8('407–408')}</p>
  ${sekil('greft', 'Ven, arter, klemp açılması, üreter: hangi adımda ne akar?', `Basınç, akım, idrar miktarı ve ilaç yanıtları şematiktir. ${K8('407–408')}`)}
  <ol>
    <li><strong>Kesi:</strong> simfizis pubisten spina iliaka anterior superiorun üstüne 20–25 cm, eğrisel. ${K8(407)} Greft sağ veya sol iliak fossaya ekstraperitoneal yerleştirilir. ${K8(407)} Genellikle sağ taraf seçilir. ${K8(407)} Kesi ve diseksiyonda abartılı hemodinamik yanıt olabilir; analjezi, derinlik ve gevşeme titre edilir. ${K8(407)}</li>
    <li><strong>Klemp öncesi</strong> heparin verilebilir. ${K8(407)}</li>
    <li><strong>Önce ven:</strong> eksternal iliak ven klemplenir, renal ven uç–yan anastomoz edilir. ${K8(407)} <strong>Sonra arter:</strong> eksternal iliak artere uç–yan. ${K8(407)}</li>
    <li><strong>Anastomoz sırasında</strong> dengeli kristaloidle hacim doldurulur. ${K8(407)} Kitap, diürezi uyarmak için reperfüzyon öncesinde furosemid ve mannitol kullanımını tarif eder. ${K8(407)} Mannitol, yeterli hacimle birlikte akut tübüler nekroz olasılığını azaltır. ${K8(407)}</li>
    <li><strong>Klemp açılır:</strong> ek hacim gerekebilir. ${K8('407–408')} Nadiren akut kanama olur ve transfüzyon gerekir. ${K8('407–408')}</li>
    <li><strong>Üreter</strong> mesaneye dikilir. ${K8(408)} Mesane, üç yollu Foley’den antibiyotikli salinle doldurulur; geçici stent konabilir. ${K8(408)}</li>
  </ol>
  <h3>Reperfüzyonda hipotansiyon</h3>
  <p>Kitaba göre volatil anestezik dozu azaltılıp intravasküler hacim artırıldığında çoğu hastada perfüzyon düzelir. ${K8(408)} K8, renal vazokonstriksiyon kaygısıyla adrenerjik vazopresörlerden genellikle kaçınıldığını bildirir. ${K8(408)} Sıvıya yanıt yoksa özellikle yüksek riskli hastada kalp debisini artırmak gerekebilir. ${K8(408)} İnvaziv izlem değerlidir. ${K8(408)} İnotrop gerekebilir, ancak hangisinin tercih edileceği konusunda uzlaşı yoktur. ${K8(408)}</p>
  <h3>Uyandırma</h3>
  <ul>
    <li>Fasya kapanana kadar bloğu sürdür; ıkınma ve öksürük grefti ve anastomozları bozabilir. ${K8(408)}</li>
    <li>Bloğu izle ve tam döndür. ${K8(408)} Sugammadeks SDBH’de etkilidir; kompleksi böbrekten atılır, klirensi azalır ve diyalizle uzaklaştırılabilir. ${K8(408)} Kitap bu grupta güvenliliğinin henüz gösterilmediğini belirtir. ${K8(408)}</li>
    <li>Mide hâlâ dolu kabul edilir: hava yolunu koruyacak kadar uyanınca ekstübe et. ${K8(408)} Uyanma gecikebilir; opioid ve sedatiflere yanıt abartılı olabilir. ${K8(408)} Hipertansif yanıtı kısa etkili ilaçla titre et. ${K8(408)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-dgf">
  <h2>Greft idrar yapmıyor: gecikmiş işlev mi, düzeltilebilir neden mi?</h2>
  <p class="intro">Erken dönemde greftin monitörü idrardır. ${K8(408)} Ani azalmada neden hızla aranır. ${K8(408)}</p>
  ${sekil('idrar', 'Akım nerede kesildi?', `İdrar hızı ve damar akımı niteldir. ${K8('407–408')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Sorunun yeri</th><th>Neden</th><th>İlk hareket</th></tr></thead>
    <tbody>
      <tr><td>Prerenal</td><td>Hipovolemi, düşük perfüzyon ${K8(408)}</td><td>Agresif hacim resüsitasyonu; gerekirse invaziv izlem ${K8(408)}</td></tr>
      <tr><td>Greftin kendisi</td><td>İskemik hasar, akut tübüler nekroz ${K8('407–408')}</td><td>Perfüzyon basıncını koru ${K8(408)}</td></tr>
      <tr><td>Damar</td><td>Vasküler tromboz ${K8(408)}</td><td>Hızlı değerlendirme; cerrahi komplikasyondur ${K8(408)}</td></tr>
      <tr><td>Postrenal</td><td>Üreter anastomozunda teknik sorun ${K8(408)}</td><td>Erken cerrahi eksplorasyon gerekebilir ${K8(408)}</td></tr>
    </tbody>
  </table></div>
  <div class="note"><b>Atlas notu.</b> Bu bölümde kitap, gecikmiş greft işlevini pankreas için reperfüzyon sonrası hiperglisemiyle ilişkilendirir. ${K8(412)} Böbrekte yaygın tanım, nakilden sonraki ilk hafta içinde diyaliz gerekmesidir (delayed graft function, DGF).</div>
  <h3>Postoperatif tablo</h3>
  <ul>
    <li>Cerrahi komplikasyonlar vasküler tromboz, yara hematomu ve enfeksiyondur. ${K8(408)} Kardiyovasküler, pulmoner ve gastrointestinal sorunlar da gelişir; bir merkezde 90 günlük ciddi komplikasyon oranı %15’tir. ${K8(408)}</li>
    <li>Ekstübasyondan sonra derlenme ünitesinde yakın izlem gerekir. ${K8(408)} İleri kalp veya akciğer hastalığında yoğun bakım gerekebilir. ${K8(408)} Yoğun bakıma yatış %6’dır (tek merkez), karaciğer ve böbrek–pankreas nakline göre çok azdır. ${K8(408)} Yatanların ölüm oranı ise diğer yoğun bakım hastalarından yüksektir. ${K8(408)}</li>
    <li>Kronik ağrı ve opioid bağımlılığı analjeziyi güçleştirebilir. ${K8(408)} Ağrı çok değişkendir; diyaliz hastalarının %40–60’ında zaten kronik ağrı vardır. ${K8(408)} Aktif metaboliti olmayan sentetik opioidle hasta kontrollü analjezi genellikle derlenme ünitesinde başlar ve 24–48 saat sürer. ${K8(408)} Çoğu opioidde doz azaltımı gerekir. ${K8(408)}</li>
    <li>Epidural etkili bulunmuştur, ama üremik koagülopati ve hipotansiyon kaygısı kullanımını sınırlar. ${K8(408)} Transversus abdominis plan bloğunda randomize çalışmalar tutarsızdır. ${K8(408)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-nakildisi">
  <h2>Böbrek nakilli hasta başka bir ameliyata geliyor</h2>
  <p class="intro">Kreatinin normale yakın görünse de GFH genellikle düşüktür ve böbrekten atılan ilaçların etkisi uzar. ${K8(409)}</p>
  ${sekil('gfr', 'Greftin GFH’si yıllar içinde nereye iner?', `Doğrusal düşüş varsayımıdır; hız aralığı kaynaktandır, başlangıç GFH’sini siz seçersiniz. ${K8(409)}`)}
  <p>Başarılı nakilden sonra GFH’si 30 mL/dk’nın üzerinde olan hastaların çoğu evre 2–3 kronik böbrek hastasıdır. ${K8(409)} Kayıp yılda 1,4–2,4 mL/dk’dır; greft bozuldukça ölüm oranı artar. ${K8(409)}</p>
  <h3>Ameliyattan önce beş soru</h3>
  <ol>
    <li><strong>Greft çalışıyor mu?</strong> Nefroloji kayıtlarına ve böbrek testlerine bak. ${K8(409)}</li>
    <li><strong>Rejeksiyon var mı?</strong> Organ işlevinde kötüleşmeyle tanınır ve cerrahi morbiditeyi artırabilir. ${K8(409)} Nakil dışı cerrahiden önce <strong>mutlaka dışla</strong>. ${K8(409)}</li>
    <li><strong>Kalp nasıl?</strong> Nakil riski azaltır ama kardiyovasküler hastalık hâlâ en sık ölüm nedenidir. ${K8(409)} Nakillilere özgü öneri yoktur; testlere ACC/AHA yol gösterir. ${K8(409)}</li>
    <li><strong>Enfeksiyon var mı?</strong> Fırsatçı ve toplum kökenli enfeksiyon riski süreklidir; kitap en sık sitomegalovirüs (CMV) enfeksiyonunu bildirir. ${K8(409)}</li>
    <li><strong>Başka ne değişti?</strong> Malignite, anemi ve osteodistrofi riski yüksektir. ${K8(409)}</li>
  </ol>
  <p>İmmünosüpresyon yeni hiperlipidemi, hipertansiyon ve diyabete katkıda bulunur; önceki KAH ilerleyebilir. ${K8(409)} Nakillilerde hipertansiyon %92, hiperlipidemi %66, diyabet %41, obezite %38’dir. ${K8(409)} On merkezli veride kronik böbrek hastalığı olanların %20’sinde KAH belgelenmiştir. ${K8(409)}</p>
  <h3>Anestezi planı</h3>
  <ul>
    <li>Genel, bölgesel ya da sedasyonla lokal anestezi güvenle uygulanabilir. ${K8(409)}</li>
    <li>Karaciğer ve böbrek işlevi yeterliyse anesteziklerin çoğu güvenlidir. ${K8(409)} Nefrotoksik ilaç verme. ${K8(409)}</li>
    <li>K8, CMV negatif alıcıda CMV negatif kan önerir; bulaş nadirdir ama önlenebilir. ${K8(409)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-turler">
  <h2>Pankreas nakli: kime, hangi sırayla?</h2>
  <p class="intro">Başarılı pankreas nakli insüline bağımlı diyabette kalıcı bir endojen insülin kaynağı ve normoglisemi sağlayabilir. ${K8('400, 410')} Türü belirleyen soru, hastanın böbreğe de ihtiyacı olup olmadığıdır. ${K8(410)}</p>
  ${sekil('turler', 'Dört seçenekte alıcıya ne yerleştirilir?', K8('409–412'))}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Tür</th><th>Kime?</th><th>90 günlük greft sağkalımı (ABD 2016)</th></tr></thead>
    <tbody>
      <tr><td><strong>SPK</strong> eşzamanlı böbrek–pankreas</td><td>Diyabet + SDBH, böbrek nakline uygun aday ${K8(410)}</td><td>%92 ${K8(409)}</td></tr>
      <tr><td><strong>PAK</strong> böbrekten sonra pankreas</td><td>Diyabetli, böbrek nakli daha önce yapılmış ${K8(410)}</td><td>%92 ${K8(409)}</td></tr>
      <tr><td><strong>PTA</strong> tek başına pankreas</td><td>Böbrek endikasyonu yok; farkına varılmayan hipoglisemi dahil ciddi metabolik komplikasyon ya da insülini sürdürme sorunu ve ciddi diyabet komplikasyonları var ${K8(410)}</td><td>%91 ${K8(409)}</td></tr>
      <tr><td><strong>Adacık nakli</strong></td><td>Cerrahi değil: β hücreleri sedasyonla, görüntüleme altında portal vene verilir. ${K8(409)} Glisemik kontrolü daha zayıftır. ${K8(409)}</td><td>—</td></tr>
    </tbody>
  </table></div>
  <p>Genellikle kadavradan bütün pankreas, daha seyrek olarak canlı donörden distal pankreas nakledilir. ${K8(409)} Eşleştirme böbrekteki gibidir: kan grubu, HLA, ameliyat sırasında çapraz eşleştirme. ${K8(412)}</p>
  <ul>
    <li><strong>Alıcıların çoğu tip 1 diyabetlidir.</strong> Nadir endikasyonlar: seçilmiş tip 2 diyabet, endokrin eksikliği gelişen kronik pankreatit ya da kistik fibroz, total pankreatektomi. ${K8(410)}</li>
    <li><strong>Yaş sınırı esniyor.</strong> Eskiden &lt;40 yaş seçilirdi ve SPK’de &lt;50 yaşın sağkalımı daha iyiydi. ${K8('410, 412–413')} Yeni tek merkezli çalışmalarda &gt;50 yaşta sonuç benzerdir; bu grupta nakil sayısı 2016’da tip 2 diyabetli alıcıların artışıyla 185’ten 240’a çıktı. ${K8('410, 412–413')}</li>
    <li><strong>Sağkalım yararı:</strong> SPK uzun dönemde KAH komplikasyonlarını azaltır. ${K8(410)} Böbreği normal PTA alıcısında uzun dönem sağkalım insülin tedavisiyle aynıdır. ${K8(410)}</li>
    <li><strong>Göz:</strong> PTA alıcılarının önemli bölümünde retinopati yavaşlar ya da geriler. ${K8(410)}</li>
  </ul>
  <p>İlk başarılı pankreas nakli 1966’dadır. ${K8(409)} ABD’de 2000’lerin başında zirveye ulaşan sayı sonra düştü. ${K8(409)} 2016’da çoğu SPK olan 1013 nakille (%7 artış) on yılı aşkın süredir ilk kez yükseldi. ${K8(409)} Neden olasılıkla 2014’te ayrı SPK listesi açılması ve böbreğin aynı donörden verilebilmesidir. ${K8(409)} Pankreas adayları, nakil türünden bağımsız olarak pankreas için aynı önceliğe sahiptir. ${K8(409)} ABD’de listeye 2016’da 957 aday eklendi. ${K8(409)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39a-phazirlik">
  <h2>Pankreas adayı: kalp, otonom sinir, potasyum</h2>
  <p class="intro">Preoperatif değerlendirmede diyabetin akut ve kronik komplikasyonları araştırılır. ${K8(410)} Diyabeti olmayanlara göre KAH daha erken başlar, belirtiler daha sık atipiktir ve enfarktüs sonrası mortalite daha yüksektir. ${K8(410)}</p>
  ${sekil('otonom', 'Otonom nöropatide indüksiyon monitörde nasıl görünür?', `İzler ve refleks yayı şematiktir. ${K8('406, 410–411')} Kaynak dalgalanma için sayı vermez. ${K8('406, 410–411')}`)}
  <p>Diyabet, SDBH, kalp hastalığı ve otonom nöropati birlikteliğinde indüksiyon ve entübasyon sırasında kalp hızı ve basınç belirgin dalgalanabilir. ${K8(411)} Bu dakikalarda birincil hedef hemodinamik stabilitedir. ${K8(411)} Diyabetin genel perioperatif yönetimi: <a href="#/dersler/klinik/14a">14a</a>.</p>
  <div class="cols">
    <div class="card">
      <h3>Diyabetin komplikasyonları</h3>
      <ul>
        <li>böbrek yetmezliği %22, miyokart enfarktüsü %21 ${K8(410)}</li>
        <li>körlük %16, alt ekstremite amputasyonu %12, inme %10 ${K8(410)}</li>
        <li>nöropati: gastroparezi, parestezi, ülser, ortostatik hipotansiyon, labil nabız ve basınç ${K8(410)}</li>
        <li>akut: ketoasidoz, hiperozmolar nonketotik koma, insüline bağlı hipoglisemi ${K8(410)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Ameliyattan önce</h3>
      <ul>
        <li>Her adayda KAH’ın varlığı ve ciddiyeti araştırılır; seçilmiş hastada iskemi testi, ventrikül işlevi ve koroner anjiyografi. ${K8(410)} Uygunsa β-bloker ve lipid düşürücü sürer. ${K8(410)}</li>
        <li>Soğuk iskemi en çok 24 saat; işlem acildir. ${K8(410)} Ketoasidoz ve hipoglisemi gibi yeni değişikliklere odaklan. ${K8(410)}</li>
        <li>Glukozu ve <strong>son insülin dozunu</strong> kaydet. ${K8(410)} Açlıkta çoğu hastaya değişken hızlı insülin infüzyonu gerekir. ${K8(410)}</li>
        <li>Kardiyopulmoner muayene, kreatinin, potasyum ve diğer elektrolitler, hacim durumu, basınç ve nabız eğilimi değerlendirilir. ${K8(411)}</li>
        <li>Hava yolu: uzun süreli diyabetin zor entübasyonu artırdığı görüşünü kitabın aktardığı veriler desteklemez. ${K8(411)} Servikal artrit ve belirgin obezitede yine de dikkatli bak. ${K8(411)}</li>
      </ul>
    </div>
  </div>
  <h3>Anestezi kurulumu</h3>
  <ul>
    <li>Adacık nakli dışında hepsi endotrakeal genel anesteziyle yapılır. ${K8(411)} Gastropati nedeniyle partikülsüz antasit düşün, hızlı seri indüksiyon yap. ${K8(411)}</li>
    <li>İnvaziv izlem standarttır. ${K8(411)} Arter kateteri basınç, kan gazı ve glukoz örneği verir; ciddi hipertansiyon ya da KAH’ta indüksiyondan <strong>önce</strong> takmayı düşün. ${K8(411)}</li>
    <li>Geniş venöz yol zorunludur. ${K8(411)} Vazoaktif ilaç ve immünosüpresan için santral yol açılabilir; diyaliz kateteri yoksa geçici olanı hem sıvıya hem postoperatif diyalize yarar. ${K8(411)} Santral venöz basınç sıvı yanıtını güvenle göstermez. ${K8(411)}</li>
    <li>Volatil + opioid + kas gevşetici dengeli tekniktir; böbrekten atılmayan ilaçları seç. ${K8(411)} SPK’de böbrek naklinin bütün kuralları geçerlidir. ${K8(411)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-drenaj">
  <h2>Greftin üç bağlantısı: arter, ven, ekzokrin kanal</h2>
  <p class="intro">Pankreas donör duodenum segmentiyle birlikte gelir. ${K8('411–412')} Asıl cerrahi tercih, ekzokrin salgının mesaneye mi bağırsağa mı akıtılacağıdır. ${K8('411–412')}</p>
  ${sekil('drenaj', 'SPK’de mesane ve enterik drenaj', `Yerleşim: ${K8(412)} Karşılaştırma: ${K8(411)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th></th><th>Mesane drenajı</th><th>Enterik drenaj</th></tr></thead>
    <tbody>
      <tr><td>Bağlantı</td><td>Duodenum segmenti mesaneye (duodenosistostomi) ${K8(412)}</td><td>Bağırsağa; fizyolojik yol ${K8(411)}</td></tr>
      <tr><td>Üstünlüğü</td><td><strong>İdrar amilazı</strong> ölçülür; erken rejeksiyon, glukoz bozulmadan tanınabilir ${K8(411)}</td><td>Salgı normal yoluna döner ${K8(411)}</td></tr>
      <tr><td>Bedeli</td><td>Ürolojik komplikasyon ve <strong>metabolik asidoz</strong> ${K8(411)}</td><td>Greft disfonksiyonu, tromboz ve erken rejeksiyonla sonuçlanabilen cerrahi komplikasyon ${K8(411)}</td></tr>
      <tr><td>Bugün</td><td>Greft ve hasta sağkalımında fark gösterilmemiş ${K8(411)}</td><td>Çoğunlukla tercih edilen ${K8(411)}</td></tr>
    </tbody>
  </table></div>
  <p>Pankreas kanal hücreleri bikarbonat salgılar (<a href="#/dersler/fizyoloji/64">fizyoloji 64</a>, [[K1 s. 293]]). Mesane drenajında bu salgıyla idrardan bikarbonat kaybı, metabolik asidozu açıklar. ${K8(411)} [[K1 s. 293]]</p>
  <ul>
    <li><strong>Kesi:</strong> orta hat. ${K8(411)} Geniş ekartasyon tam kas gevşemesi ister. ${K8(411)} Uzun süre açık kalan karından büyük üçüncü boşluk kaybı olur; kristaloid ya da kolloidle karşılanır. ${K8(411)}</li>
    <li><strong>Arter:</strong> greft iliak fossada, iliak artere bağlanır. ${K8(411)}</li>
    <li><strong>Ven:</strong> genellikle iliak vene; tromboz oranı düşüktür. ${K8(411)} Portal drenaj daha fizyolojiktir ama belirgin üstünlüğü gösterilmemiştir. ${K8(411)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-glukoz">
  <h2>Klemp açılınca glukoz yön değiştirir</h2>
  <p class="intro">Greft reperfüzyondan birkaç dakika sonra insülin salabilir. ${K8('411–412')} İnsülin gereksinimi hızla düşer; bu kez tehlike hipoglisemidir. ${K8('411–412')}</p>
  ${sekil('glukoz', 'Çalışan ve geciken greftte glukoz', `Eğriler, infüzyon yanıtları ve buzdan çıkarma zamanı örnektir. ${K8('411–412')} Kaynak 200 mg/dL sınırını ve ölçüm aralıklarını verir. ${K8('411–412')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Dönem</th><th>Ölçüm</th><th>Yapılacak</th></tr></thead>
    <tbody>
      <tr><td>Anastomozlar bitene kadar</td><td>En az saatte bir ${K8(411)}</td><td>İnsülin ve dekstroz infüzyonuyla &lt;200 mg/dL. ${K8(411)} Dekstroz erken dönemde ketoasidozu önler. ${K8(411)}</td></tr>
      <tr><td>Pankreas buzdan çıkınca</td><td>—</td><td>Bazı merkezler insülini durdurur; reperfüzyondan sonra hiperglisemi olursa yeniden başlar. ${K8(411)}</td></tr>
      <tr><td>Reperfüzyondan ameliyat sonuna</td><td>Yaklaşık 30 dakikada bir ${K8(411)}</td><td>Düşüş: hipoglisemiyi önle. ${K8(412)} <strong>Süren hiperglisemi</strong> gecikmiş greft işlevini düşündürür; insülini &lt;200 mg/dL için titre et. ${K8(412)}</td></tr>
    </tbody>
  </table></div>
  <h3>Klemp açılırken dolaşım</h3>
  <ul>
    <li><strong>Ön yükü değerlendir:</strong> klemp açılmadan yeterli ön yük ve normal arter basıncı sağlanır. ${K8(411)}</li>
    <li><strong>Kanamaya hazırlıklı ol:</strong> greft soğukta hazırlanırken gözden kaçan retroperitoneal ve mezokolonik kollateraller şiddetli kanayabilir. ${K8(411)}</li>
    <li><strong>Hipotansiyonu hızla düzelt:</strong> greft perfüzyon basıncı kritiktir. ${K8(411)} Kan, kolloid ve vazoaktif ilaç gerekebilir. ${K8(411)}</li>
    <li><strong>Miyokart mı?</strong> Kuşkuda intrakardiyak basınç izlemi ya da transözofageal eko yol gösterir. ${K8(411)}</li>
    <li><strong>Sık ölç:</strong> kan gazı, elektrolit, hemoglobin. ${K8(411)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-kayip">
  <h2>Pankreas greftini ne kaybettirir?</h2>
  <p class="intro">İlk yılda en sık neden teknik komplikasyondur; bu yönüyle böbrekten ayrılır. ${K8(412)} Bir yıldan sonra uzun dönem kaybın en sık nedeni rejeksiyondur. ${K8(412)}</p>
  ${sekil('kayip', 'Erken tromboz, geç sızıntı ve rejeksiyon', `Olayların zaman çubuğundaki yerleri şematiktir. ${K8(412)}`)}
  <ul>
    <li><strong>Cerrahi komplikasyon</strong> nakillerin %7–9’unda olur ve genellikle yeniden ameliyat gerektirir. ${K8(412)}</li>
    <li><strong>Greft trombozu</strong> en önemli erken komplikasyondur: acil eksplorasyon. ${K8(412)} Tedavideki antikoagülasyon karın içi kanamaya yol açabilir. ${K8(412)}</li>
    <li><strong>Geç dönem:</strong> mesane ya da enterik sızıntı, karın içi sepsis, rejeksiyon. ${K8(412)} Rejeksiyon alıcıların %15–21’inde ilk yıl içinde görülür. ${K8(412)}</li>
  </ul>
  <h3>İlk saatler</h3>
  <ul>
    <li>Ekstübasyon ölçütleri: tam geri dönmüş blok, stabil hemodinami, normotermi, korunan hava yolu. ${K8(412)}</li>
    <li>Derlenme ünitesi ve yoğun bakımda yakın izlem. ${K8(412)} Glukoz ölçümü sürer; elektrolit, kan sayımı ve arter kan gazı hemen alınır. ${K8(412)} Normovolemi korunur. ${K8(412)}</li>
    <li>İskemi sessiz kalabilir: yaşa ve KAH riskine göre seri troponin ve EKG. ${K8(412)}</li>
    <li>SPK’de idrar çıkışı ayrıca izlenir. ${K8(412)}</li>
    <li>Ağrı şiddetli olabilir: opioid, sonra hasta kontrollü analjezi. ${K8(412)} Epidural uygun olabilir; ağır mikrovasküler hastalıkta hipotansiyon, dilüsyonel koagülopati ve omurilik hipoperfüzyonu riski belirlenmemiştir. ${K8(412)}</li>
  </ul>
  <h3>Pankreas nakilli hasta nakil dışı cerrahide</h3>
  <p>Uzun süreli normoglisemi beklenir. ${K8(413)} Yine de ameliyat günü glukoz ölçülür, önceki cerrahi komplikasyon ve rejeksiyon atakları sorulur. ${K8(413)} KAH, böbrek ve damar hastalığı normoglisemiye rağmen ilerleyebilir; kayıtlar ayrıntılı incelenir ve kardiyak değerlendirme ACC/AHA kılavuzunu izler. ${K8(413)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39a-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Böbrek nakli, nakil sonrası cerrahi ve pankreas nakli üzerine üç adet beşli doğru–yanlış sorusu.</p>
  <div data-viz="mtf" data-q="kl39a-1"></div>
  <div data-viz="mtf" data-q="kl39a-2"></div>
  <div data-viz="mtf" data-q="kl39a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl39a-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Tip 1 diyabet ve SDBH bulunan, hemodiyaliz tedavisi alan bir aday kadavradan SPK nakline çağrılıyor. ${K8('405, 410–411')} Otonom nöropati ve sessiz iskemi olasılığını dikkate alın. ${K8('405, 410–411')} Hastayı nasıl değerlendirir, anesteziyi ve reperfüzyonu nasıl yönetirsiniz?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Aciliyet ve endikasyon:</strong> diyabet + SDBH olduğu için SPK. ${K8('404, 410')} Soğuk iskemi sınırı yaklaşık 24 saat; yeni gelişen değişikliklere odaklanırım. ${K8('404, 410')}</li>
    <li><strong>Kalp:</strong> göğüs ağrısının yokluğu KAH’ı dışlamaz, düşük kapasite de özgül değildir. ${K8('405, 410')} Listeleme sırasında 2012 bildirisindeki sekiz etkenden en az üçü varsa noninvaziv test düşünülebilir. ${K8('405, 410')} Kayıtlarda EKG, eko, önceki test ve pulmoner basıncı ararım. ${K8('405, 410')}</li>
    <li><strong>O gün:</strong> potasyum, EKG, kuru ağırlık, son diyaliz, glukoz, son insülin dozu, çapraz eşleşmiş kan. ${K8('406, 410–411')} Hiperkalemide özellikle EKG değişikliği varsa erteleme veya acil diyaliz düşünürüm. ${K8('406, 410–411')} Hacim yüklenmesi bulgularında acil diyaliz gerekir. ${K8('406, 410–411')}</li>
    <li><strong>İzlem:</strong> fistül varsa karşı kolda radial arter kateteri, KAH veya ciddi hipertansiyonda indüksiyondan önce; greft tarafındaki femoral arterden kaçınma; geniş venöz yol, gerekirse santral yol. ${K8('407, 411')}</li>
    <li><strong>İndüksiyon:</strong> partikülsüz antasit, hızlı seri indüksiyon. ${K8('406, 411')} Potasyum normalse (genellikle &lt;5,5 mEq/L) ve kontrendikasyon yoksa süksinilkolin düşünülebilir. ${K8('406, 411')} Alternatif olarak roküronyum 0,8–1,2 mg/kg IV kullanılabilir. ${K8('406, 411')} Otonom nöropatide dalgalanmaya hazır olurum. ${K8('406, 411')}</li>
    <li><strong>Klemp öncesi ve sonrası:</strong> yeterli ön yük, normal basınç. ${K8('408, 411')} Hipotansiyonda volatili azaltır, hacim verir, kanama ve miyokart disfonksiyonunu ararım. ${K8('408, 411')}</li>
    <li><strong>Glukoz:</strong> önce en az saatte bir, reperfüzyondan sonra yaklaşık 30 dakikada bir; hedef &lt;200 mg/dL. ${K8('411–412')} Hızlı düşüş greftin çalıştığını, süren hiperglisemi gecikmiş işlevi düşündürür. ${K8('411–412')}</li>
    <li><strong>Sonrası:</strong> yoğun bakım, idrar ve glukoz izlemi, yaş ve KAH riskine göre seri troponin/EKG, greft trombozuna karşı uyanıklık. ${K8(412)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Zaman eksenine glukoz eğrisini çizin; klemp açılmasını, ölçüm aralıklarını ve 200 mg/dL çizgisini işaretleyin. ${K8('411–412')} Çalışan ve geciken grefti iki ayrı eğriyle gösterin. ${K8('411–412')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Nakilden hemen sonra idrar kesildi; sırayla neye bakarsınız? ${K8(408)} (2) Mesane drenajının enterik drenaja göre yararı ve bedeli nedir? ${K8(411)} (3) Böbrek nakilli hasta nakil dışı cerrahiye geldi; preoperatif hangi iki soruyu yanıtlamadan başlamazsınız? ${K8(409)} (4) Böbrek reperfüzyonunda vazopresör yerine önce ne yaparsınız, neden? ${K8(408)}</div>
</section>

<section class="wrap blk ders-sec" id="kl39a-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Böbrek adayında KAH sessiz olabilir ve MET yanıltabilir. ${K8(405)} 2012 bildirisine göre sekiz risk etkeninden en az üçü varsa fonksiyonel durumdan bağımsız olarak noninvaziv test düşünülür. ${K8(405)}</li>
    <li>Ameliyat günü potasyum, kuru ağırlık ve aspirasyon riskini değerlendir. ${K8(406)} Süksinilkolin potasyum normalse (genellikle &lt;5,5 mEq/L) ve kontrendikasyon yoksa verilebilir; artış 0,5–1,0 mEq/L’dir. ${K8(406)}</li>
    <li>Böbrek reperfüzyonunda hipotansiyon gelişirse K8’in ilk yaklaşımı volatil anesteziyi azaltmak ve hacmi artırmaktır. ${K8(408)}</li>
    <li>İdrar azalırsa prerenal ve postrenal nedenlerin yanı sıra greft hasarını ve damar trombozunu hızla değerlendir. ${K8(408)}</li>
    <li>Böbrek nakilli hastada nakil dışı cerrahiden önce greft işlevini değerlendir ve rejeksiyonu dışla; kreatinin normale yakın olsa da GFH genellikle düşüktür. ${K8(409)}</li>
    <li>Mesane drenajı idrar amilazıyla rejeksiyonu erken gösterebilir ama metabolik asidoza ve ürolojik sorunlara yol açabilir; bugün çoğunlukla enterik drenaj yapılır. ${K8(411)}</li>
    <li>Pankreas reperfüzyonundan sonra glukozu yaklaşık 30 dakikada bir ölç; düşerse hipoglisemiyi, yüksek kalırsa gecikmiş greft işlevini düşün. ${K8('411–412')}</li>
    <li>Pankreas greftinde ilk yılda teknik sorun, sonra rejeksiyon öne çıkar. ${K8(412)} Tromboz acil eksplorasyon ister. ${K8(412)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="39a"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/38b">← Elektrofizyoloji laboratuvarında anestezi: cihaz implantasyonu, lazer lead ekstraksiyonu ve kateter ablasyonu (HFJV/ICE)</a>
    <a href="#/dersler/klinik/39b">Sonraki: Karaciğer nakli: HPS vs PPHT, piggyback vs VVB ve TEG/ROTEM rehberliğinde hemostaz →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl39a-1'] = soru(
    1,
    'Böbrek nakli adayının değerlendirilmesi ve anestezi indüksiyonu hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B60 · Preoperatif değerlendirme ve indüksiyon',
    [
      { t: 'Akut miyokart enfarktüsünde göğüs ağrısı, diyaliz gören hastalarda diyaliz görmeyenlere göre daha sıktır.', d: false, n: 'Yanlış. Göğüs ağrısı diyaliz hastalarının %44’ünde, diyaliz almayanların %68’inde bildirilmiştir; sessiz iskemi daha sıktır [[K8 C2 s. 405]].' },
      { t: '2012 AHA/ACC bildirisine göre üç ya da daha fazla risk etkeni olan adayda, fonksiyonel durumdan bağımsız olarak noninvaziv iskemi testi düşünülür.', d: true, n: 'Doğru. Etkenler arasında diyabet, bir yıldan uzun diyaliz, 60 yaş üstü ve sol ventrikül hipertrofisi bulunur [[K8 C2 s. 405]].' },
      { t: 'Süksinilkolin, son dönem böbrek hastalığında potasyumu böbreği sağlam hastadakinden belirgin daha fazla yükseltir.', d: false, n: 'Yanlış. Her iki grupta artış 0,5–1,0 mEq/L’dir ve 10–15 dakika sürer [[K8 C2 s. 406]].' },
      { t: 'Arteriyovenöz fistüle bağlı artmış kalp debisi, diyaliz hastasında pulmoner hipertansiyona katkıda bulunur.', d: true, n: 'Doğru. Fistül akımına üremik pulmoner vazokonstriksiyon eklenir; gizli pulmoner hipertansiyon bir seride %40’a varmıştır [[K8 C2 s. 405]].' },
      { t: 'Greftin yerleştirildiği taraftaki femoral artere kateter takılması kontrendikedir.', d: true, n: 'Doğru. Hematom ya da tromboz implante edilen grefti bozabilir [[K8 C2 s. 407]].' }
    ]
  );

  VERI.sorular['kl39a-2'] = soru(
    2,
    'Böbrek greftinin reperfüzyonu, erken postoperatif dönem ve nakil sonrası cerrahi hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B60 · İntraoperatif, postoperatif ve nakil dışı cerrahi',
    [
      { t: 'K8’e göre böbrek reperfüzyonundan sonra gelişen hipotansiyonda ilk seçenek adrenerjik vazopresördür.', d: false, n: 'Yanlış. Önce volatil derinliği azaltılır ve hacim verilir; adrenerjik vazopresörlerden renal vazokonstriksiyon nedeniyle genellikle kaçınılır [[K8 C2 s. 408]].' },
      { t: 'Üreter anastomozundaki teknik soruna bağlı idrar azalmasının tedavisi agresif hacim resüsitasyonudur.', d: false, n: 'Yanlış. Bu postrenal bir nedendir ve erken cerrahi eksplorasyon gerektirebilir; hacim prerenal nedenin tedavisidir [[K8 C2 s. 408]].' },
      { t: 'Nakil dışı cerrahiden önce rejeksiyon dışlanmalıdır.', d: true, n: 'Doğru. Rejeksiyon epizodu cerrahi morbiditeyi artırabilir [[K8 C2 s. 409]].' },
      { t: 'Kreatinini normale yakın olan nakilli hastada böbrekten atılan ilaçların etki süresinin değişmesi beklenmez.', d: false, n: 'Yanlış. Kreatinin normale yakınken bile GFH genellikle azalmıştır ve bu ilaçların etkisi uzar [[K8 C2 s. 409]].' },
      { t: 'K8, CMV negatif böbrek nakli alıcısında transfüzyon gerekirse CMV negatif kan önerir.', d: true, n: 'Doğru. Kitap transfüzyonla CMV bulaşını nadir olarak bildirir [[K8 C2 s. 409]].' }
    ]
  );

  VERI.sorular['kl39a-3'] = soru(
    3,
    'Pankreas ve eşzamanlı böbrek–pankreas (SPK) nakli hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B60 · Pankreas nakli',
    [
      { t: 'Farkına varılmayan hipoglisemi, böbrek nakli endikasyonu olmayan diyabetlide tek başına pankreas nakli için endikasyon olabilir.', d: true, n: 'Doğru. PTA, böbrek endikasyonu olmayan ama ciddi metabolik komplikasyon yaşayan hastada uygulanır [[K8 C2 s. 410]].' },
      { t: 'Ekzokrin salgının mesaneye drenajı, rejeksiyonun idrar amilazı ile erken izlenmesine olanak verir.', d: true, n: 'Doğru. İdrar amilazı, glukoz etkilenmeden erken rejeksiyonu gösterebilir [[K8 C2 s. 411]].' },
      { t: 'Enterik drenaj metabolik asidoza yol açtığı için günümüzde çoğunlukla mesane drenajı tercih edilir.', d: false, n: 'Yanlış. Metabolik asidoz ve ürolojik komplikasyon mesane drenajına aittir; günümüzde çoğunlukla enterik drenaj kullanılır [[K8 C2 s. 411]].' },
      { t: 'Greft reperfüzyonundan sonra glukoz, ameliyatın sonuna kadar yaklaşık 30 dakikada bir ölçülmelidir.', d: true, n: 'Doğru. Pankreas dakikalar içinde insülin salabilir; gereksinim hızla düşer ve hipoglisemi riski doğar [[K8 C2 s. 411–412]].' },
      { t: 'Ameliyattan sonraki ilk yılda pankreas grefti kaybının en sık nedeni teknik komplikasyonlardır.', d: true, n: 'Doğru. Bu yönüyle böbrek naklinden ayrılır; bir yıldan sonra en sık neden rejeksiyondur [[K8 C2 s. 412]].' }
    ]
  );
})();
