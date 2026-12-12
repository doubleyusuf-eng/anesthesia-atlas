VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl30a_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['sinif', 'Sınıflama ve risk'],
    ['eslik', 'Eşlik eden hastalıklar'],
    ['metsend', 'Metabolik sendrom'],
    ['inflam', 'Yağ dokusu ve inflamasyon'],
    ['oua', 'Uyku apnesi'],
    ['tibbi', 'Cerrahi dışı tedavi'],
    ['cocuk', 'Çocuk ve ergen'],
    ['cerrahi', 'Bariatrik ameliyatlar'],
    ['cihaz', 'Balon, tüp, uyarıcı'],
    ['fayda', 'Cerrahinin yararı'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/30a'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 30 · Ders 30a · Miller ek',
    baslik: 'Obezite sınıflaması, metabolik sendrom, uyku apnesi ve bariatrik cerrahi teknikleri',
    lede: `Vücut kitle indeksi (VKİ) ağırlığı boya göre sınıflandırır. ${K8('351–353')} Bel çevresi santral yağlanmayı daha iyi yansıtır. ${K8('351–353')} Metabolik sendrom ve uyku apnesi aynı inflamatuar zeminde buluşur; bariatrik cerrahi mideyi küçültmenin yanında hormonal dengeyi de değiştirir. ${K8('353–355')}${K8('358–360')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl30a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl30a-sinif">
  <h2>Obezite: sınıflama ve risk</h2>
  <p class="intro">Obezitenin en sık nedeni, uzun süre boyunca harcanandan fazla kalori alınmasıdır. ${K8(351)} Çevresel, genetik ve endokrin kökenli bir işlev bozukluğu olduğu için hastalık olarak tanımlanır. ${K8(351)}</p>
  ${sekil('vki', 'Boy ve ağırlıktan VKİ sınıfına', `Boyu ve ağırlığı kaydırın; nokta hangi eş-VKİ eğrilerinin arasına düşerse hasta o sınıftadır. ${K8(352)}`, `Eğriler VKİ = ağırlık (kg) / boy² (m²) bağıntısıyla hesaplanır; sınıf sınırları ve risk adları Tablo 58.1’dendir ${K8(352)}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Sınıf</th><th>VKİ (kg/m²)</th><th>Sağlık sorunu riski</th></tr></thead>
    <tbody>
      <tr><td>Düşük kilolu</td><td>&lt;18,5</td><td>Artmış (yanlış ve yetersiz beslenme) ${K8(352)}</td></tr>
      <tr><td>Normal kilolu</td><td>18,5–24,9</td><td>En az ${K8(352)}</td></tr>
      <tr><td>Aşırı kilolu</td><td>25,0–29,9</td><td>Artmış ${K8(352)}</td></tr>
      <tr><td>Obez sınıf 1</td><td>30,0–34,9</td><td>Yüksek ${K8(352)}</td></tr>
      <tr><td>Obez sınıf 2</td><td>35,0–39,9</td><td>Çok yüksek ${K8(352)}</td></tr>
      <tr><td>Obez sınıf 3</td><td>40,0–49,9</td><td>Aşırı yüksek ${K8(352)}</td></tr>
      <tr><td><b>Süperobez</b></td><td>≥50</td><td>Son derece yüksek ${K8(352)}</td></tr>
    </tbody></table></div>

  <h3>Aynı VKİ’de bel çevresine göre risk (kitaptaki tablo)</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Bel çevresi</th><th>Normal kilolu</th><th>Aşırı kilolu</th><th>Obez sınıf 1</th></tr></thead>
    <tbody>
      <tr><td>Erkek &lt;102 cm, kadın &lt;88 cm</td><td>En az ${K8(353)}</td><td>Artmış ${K8(353)}</td><td>Yüksek ${K8(353)}</td></tr>
      <tr><td>Erkek ≥102 cm, kadın ≥88 cm</td><td>Yüksek* ${K8(353)}</td><td>Çok yüksek* ${K8(353)}</td><td>Artmış* ${K8(353)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas notu.</b> * Kitabın Tablo 58.2’sinde geniş bel satırı “yüksek, çok yüksek, artmış” diye basılmıştır ${K8(353)}. Son hücre riskin VKİ ile arttığını belirten metinle çelişir, bu satırdan bireysel risk çıkarılamaz. ${K8('352–353')}</div>

  <div class="cols">
    <div class="card">
      <h3>Kitabın aktardığı sıklıklar</h3>
      <ul>
        <li>Dünyada 1,9 milyardan fazla yetişkin fazla kilolu, 650 milyondan fazla insan obezdir. ${K8(351)} Obezlerin sayısı yetersiz beslenenleri geçmiştir. ${K8(351)}</li>
        <li>2016’da 5–19 yaş arası 340 milyondan fazla çocuk ve ergen aşırı kilolu ya da obezdi. ${K8(351)}</li>
        <li>ABD yetişkinlerinin üçte ikisinden fazlası fazla kilolu veya obez, üçte biri obezdir; 13 yetişkinden birinde VKİ 40’ın üzerindedir. ${K8(351)}</li>
        <li>ABD’de 2–19 yaş grubunun yaklaşık altıda biri obez, 17’de biri aşırı obezdir. ${K8(351)}</li>
        <li>ABD’de yılda 300.000’den fazla ölüm ve yaklaşık 270 milyar dolarlık sağlık harcaması obeziteye bağlanır. ${K8(351)} Önlenebilir ölüm nedenleri arasında sigaradan sonra ikincidir. ${K8(351)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Enerji dengesini ne bozar?</h3>
      <ul>
        <li>Genetik, davranışsal, kültürel ve sosyoekonomik etkenler enerji alımını ya da harcamasını değiştirir. ${K8(351)}</li>
        <li>Obeziteyle ilişkili sendromlar arasında leptin eksikliği, Prader-Willi ve Lawrence-Moon-Biedl sendromları vardır. ${K8(351)}</li>
        <li>Bağırsak, karaciğer, beyin ve yağ hücrelerinden çıkan nöral düzenleyici maddeler, hormonlar ve peptitler ile besinler de enerji kullanımını etkiler; çoğunun işleyişi iyi anlaşılmamıştır. ${K8(351)}</li>
      </ul>
    </div>
  </div>
  <p>Obezitenin solunum, dolaşım ve ilaç farmakokinetiği üzerindeki etkileri <a href="#/dersler/fizyoloji/86">Fizyoloji 86 · Obezite fizyolojisi</a> ve <a href="#/dersler/klinik/14c">Klinik 14c</a> derslerindedir.</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-eslik">
  <h2>Obeziteye eşlik eden hastalıklar</h2>
  <p class="intro">Obez hastada çoğu zaman tek değil, birden fazla hastalık vardır ve neredeyse her organ sistemi etkilenir. ${K8('352–353')} Obezite erken ölümle de ilişkilidir. ${K8('352–353')}</p>
  ${sekil('organ', 'Risk vücudun neresinde birikir?', `Bir organa dokunun; o sistemdeki hastalık ve kitabın verdiği risk büyüklüğü açılır. ${K8(353)}`, `Gövde şematiktir; sayılar Tablo 58.3’tendir ${K8(353)}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Alan</th><th>Kitabın verdiği ilişki</th></tr></thead>
    <tbody>
      <tr><td>Metabolik sendrom</td><td>Gelişmiş ülkelerde orta yaşlıların %30’unda sendromun özellikleri vardır. ${K8(353)}</td></tr>
      <tr><td>Tip 2 diyabet</td><td>Hastaların %90’ında VKİ &gt;23 kg/m². ${K8(353)}</td></tr>
      <tr><td>Hipertansiyon</td><td>Risk obezitede 5 kat. ${K8(353)} Olguların %66’sı aşırı kiloyla bağlantılı, %85’i VKİ &gt;25 kg/m² ile ilişkilidir. ${K8(353)}</td></tr>
      <tr><td>Koroner arter hastalığı (KAH)</td><td>Tablo 58.3, VKİ birimi başına “×3,6” bildirir. ${K8(353)} Karşılaştırma grubu belirtilmediğinden bu çarpanla risk hesaplanamaz. ${K8(353)}</td></tr>
      <tr><td>Kalp ve inme</td><td>VKİ 21 kg/m²’yi aştıkça küçük partiküllü LDL artar ve dislipidemi ilerler. ${K8(353)} Hipertansif obez kadınların %70’inde sol ventrikül büyümesi vardır. ${K8(353)} Obezite, hastaların %10’undan fazlasında kalp yetmezliğine katkıda bulunur. ${K8(353)} Hipertansiyonla birlikte iskemik inme riski artar. ${K8(353)}</td></tr>
      <tr><td>Solunum</td><td>Boyun çevresi erkekte &gt;43 cm, kadında &gt;40,5 cm ise obstrüktif uyku apnesi, gündüz uykululuğu ve pulmoner hipertansiyonla ilişkilidir. ${K8('352–353')} Astım, KOAH ve hipoventilasyon da sıktır. ${K8('352–353')}</td></tr>
      <tr><td>Kanser</td><td>Sigara içmeyenlerde kanser ölümlerinin %20’si, endometriyal kanserlerin %30’u obeziteyle ilişkilidir. ${K8(353)}</td></tr>
      <tr><td>Üreme</td><td>Kadında birincil kısırlığın %6’sı obeziteye bağlanabilir; erkekte iktidarsızlık ve kısırlık sıktır. ${K8(353)}</td></tr>
      <tr><td>Osteoartrit</td><td>Yaşlıda kilo ve osteoartrite bağlanan engellilik riski kalp hastalığınınkine eşittir, diğer tıbbi bozukluklarınkinden büyüktür. ${K8(353)}</td></tr>
      <tr><td>Karaciğer</td><td>Alkolik olmayan yağlı karaciğer ve steatohepatit (NASH) görülür. ${K8(353)} NASH hastalarının %40’ı obezdir, %20’sinde dislipidemi vardır. ${K8(353)}</td></tr>
      <tr><td>Safra kesesi</td><td>Kadında hastalık riski VKİ &gt;32 kg/m² ise ×3, &gt;45 kg/m² ise ×7. ${K8(353)}</td></tr>
    </tbody></table></div>
  <p>Anesteziste özel sorun çıkaran ikisi, metabolik sendrom ve obstrüktif uyku apnesi (OUA), sonraki bölümlerde ayrıca ele alınır. ${K8(353)}</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-metsend">
  <h2>Metabolik sendrom: tanı ölçütleri ve sonuçları</h2>
  <p class="intro">Metabolik sendrom, abdominal obezite çevresinde kümelenen dislipidemi, hipertansiyon ve glukoz bozukluğudur. ${K8(353)} Tanı için beş ölçütten en az üçü gerekir. ${K8(353)}</p>
  ${sekil('olcut', 'Hastanız ölçütleri karşılıyor mu?', `Cinsiyeti, ölçümleri ve tedavi öyküsünü seçin. Sayaç iki tanımın sonucunu gösterir. ${K8('353–354')}`, `Eşikler Tablo 58.4’tendir; tablo santral obeziteyi zorunlu tutup buna iki ölçüt ekler, metin ise beşten herhangi üçünü yeterli sayar ${K8('353–354')}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Ölçüt</th><th>Eşik</th><th>Tedavi görüyorsa</th></tr></thead>
    <tbody>
      <tr><td><b>Santral obezite</b></td><td>Bel çevresi erkekte &gt;102 cm, kadında &gt;88 cm ${K8(354)}</td><td>–</td></tr>
      <tr><td>Trigliserit</td><td>150 mg/dL (1,7 mmol/L) ve üzeri ${K8(354)}</td><td>Bu bozukluğa özel tedavi ölçütü karşılar ${K8(354)}</td></tr>
      <tr><td>HDL kolesterol</td><td>Erkekte &lt;40 mg/dL (1,03 mmol/L), kadında &lt;50 mg/dL (1,29 mmol/L) ${K8(354)}</td><td>Bu bozukluğa özel tedavi ölçütü karşılar ${K8(354)}</td></tr>
      <tr><td>Kan basıncı</td><td>Sistolik &gt;130 veya diyastolik &gt;85 mmHg ${K8(354)}</td><td>Önceden tanılı hipertansiyon tedavisi ölçütü karşılar ${K8(354)}</td></tr>
      <tr><td>Açlık glukozu</td><td>5,6 mmol/L ve üzeri (mg/dL karşılığı için nota bakın) ${K8(354)}</td><td>Önceden tanılı tip 2 diyabet ölçütü karşılar ${K8(354)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas notu.</b> Kitap açlık glukozu için “110 mg/dL (5,6 mmol/L)” yazar ${K8(354)}; 5,6 mmol/L yaklaşık 100 mg/dL’ye karşılık gelir. Kutu 58.1 protrombotik durumda fibrinojeni azalmış gösterir ${K8(353)}; metabolik sendromda beklenen, fibrinojenin artmasıdır.</div>

  <div class="cols">
    <div class="card">
      <h3>Tabloya eşlik eden özellikler</h3>
      <ul>
        <li><b>Aterojenik dislipidemi:</b> trigliserit, ApoB ve küçük LDL partikülleri artar, HDL azalır. ${K8(353)}</li>
        <li><b>İnsülin direnci</b> ve hiperinsülinemi görülebilir, glukoz intoleransı eşlik edebilir. ${K8(353)}</li>
        <li><b>Proinflamatuar durum:</b> hs-CRP artar. ${K8(353)} <b>Protrombotik durum:</b> PAI-1 artar. ${K8(353)}</li>
        <li><b>Diğerleri:</b> endotel disfonksiyonu, mikroalbüminüri, polikistik over sendromu, hipoandrojenizm, alkolik olmayan yağlı karaciğer, hiperürisemi. ${K8(353)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Kimde görülür?</h3>
      <ul>
        <li>ABD yetişkinlerinin yaklaşık %34’ünde vardır; bunların %83’ünden fazlası abdominal obezite ölçütünü karşılar. ${K8(353)}</li>
        <li>Yaşla artar, 60 yaşından sonra %40’ı geçer. ${K8(353)}</li>
        <li>Erkeklerde, Hispaniklerde ve Güney Asyalılarda daha sık; Afrika kökenli Amerikalı erkeklerde beyazlara göre daha seyrektir. ${K8(353)}</li>
        <li><b>İlaçlar:</b> kortikosteroid, antidepresan ve antipsikotikler yol açabilir. ${K8(353)} HIV tedavisindeki proteaz inhibitörleri insülin direnci üzerinden ikincil sendromu başlatabilir. ${K8(353)}</li>
      </ul>
    </div>
  </div>
  <h3>Neden VKİ değil de bel çevresi?</h3>
  <p>VKİ, metabolik ve kardiyovasküler riski görece duyarsız gösterir. ${K8(353)} Bel çevresi ise hem subkutan hem viseral karın yağını yansıtır; bu yüzden gövdesel yağ için daha iyi bir ölçüdür. ${K8(353)} Viseral yağlanmayla kilo alımı sendromun önemli bir öngörücüsüdür. ${K8(353)}</p>
  <h3>Sonuçları</h3>
  <ul>
    <li>Kardiyovasküler hastalık ve diğer nedenlere bağlı ölüm riski artar. ${K8(353)}</li>
    <li>Koroner kalp hastalığı eşdeğeri sayılabilecek tip 2 diyabet riski yükselir. ${K8(353)}</li>
    <li>Safra taşı, uyku bozukluğu ve cinsel iktidarsızlıkla; meme, endometriyum, pankreas, kolon ve karaciğer kanserleriyle ilişkilidir. ${K8('353–354')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl30a-inflam">
  <h2>Yağ dokusu nasıl insülin direnci yaratır?</h2>
  <p class="intro">Yağ dokusu yağ asitlerini depolayıp salar ve hem endokrin hem otokrin etkili proteinler üretir. ${K8(354)} Obezitede serumda ve yağ dokusunda TNF-α ile IL-6 artar, insülin sinyali zayıflayabilir. ${K8(354)}</p>
  ${sekil('inflam', 'Viseral yağdan hücre içine: NFκB yolu', `Yağ kütlesini artırın: serbest yağ asidi ve TNF-α hedef hücredeki inflamatuar kaskadı açar, insülin sinyali zayıflar. Hipoksi düğmesi uyku apnesinin katkısını ekler. ${K8(354)}`, `Mekanizma şematiktir; ok kalınlıkları ölçülmüş değer göstermez ${K8(354)}.`)}
  <ul>
    <li><b>Serbest yağ asidi salınımı:</b> katekolaminler, glukokortikoidler ve artan beta-reseptör agonist etkisiyle yükselir; insülinin sağladığı yağ depolaması azalınca da artar. ${K8(354)}</li>
    <li><b>TNF-α ve IL-6:</b> insülin sinyalini engelleyebilir ve yağ hücresi farklılaşmasının düzenleyicisi PPAR-γ’yı baskılayabilir. ${K8(354)} Tip 2 diyabette ya da bozulmuş glukoz toleransında dolaşımdaki IL-6 hep yüksektir. ${K8(354)}</li>
    <li><b>NFκB:</b> sitoplazmada bekler, çekirdeğe geçince inflamatuar yanıtı açar. ${K8(354)} Hipoksi de onu tetikler; OUA’da sık yükselen TNF-α ve IL-6’nın üretimi artar. ${K8(354)}</li>
    <li><b>Kısır döngü:</b> insülin direnci, insülinin antiinflamatuar etkisini azaltır. ${K8(354)} Aşırı besin alımı ve hızlanan metabolizma oksidatif stresi artırır. ${K8(354)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Adipokin</th><th>Obezite ve diyabette düzeyi</th><th>Etkisi</th></tr></thead>
    <tbody>
      <tr><td><b>Leptin</b></td><td>Yüksek düzeyi proinflamatuardır. ${K8(354)}</td><td>İştahı düzenler; T lenfositlerini apoptozdan korur, aktivasyon ve çoğalmalarını düzenler. ${K8(354)} Yüksek düzey kalp hastalığı ve diyabetin ilerlemesinde muhtemelen rol oynar. ${K8(354)} Düşük düzey iştahı artırıp metabolizmayı yavaşlatabilir, endotoksin ve TNF-α’ya duyarlılığı artırabilir. ${K8(354)}</td></tr>
      <tr><td><b>Adiponektin</b></td><td>Obezitede yükselmez, tip 2 diyabette belirgin düşüktür. ${K8(354)}</td><td>İnsülin duyarlılığıyla ilişkilidir; antiinflamatuardır. ${K8(354)} TNF-α üretimini ve etkisini azaltır, IL-6 üretimini engeller. ${K8(354)}</td></tr>
      <tr><td><b>Resistin</b></td><td>Düzeyi VKİ’den bağımsız görünür, inflamatuar belirteçlerle ilişkilidir. ${K8(354)}</td><td>Endotoksin ve sitokinlerle tetiklenir, insülin direncini başlatır; muhtemelen NFκB üzerinden sitokin üretimini artırır. ${K8(354)}</td></tr>
    </tbody></table></div>
  <p><b>Doğal bağışıklık da değişir.</b> Doğal öldürücü (NK) hücrelerin sitotoksik etkinliği ile IL-12, IL-18 ve interferon-γ düzeyleri obezitede baskılanır. ${K8(354)} Leptin direnci <a href="#/dersler/fizyoloji/86">Fizyoloji 86</a> dersinde anlatılır.</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-oua">
  <h2>Obstrüktif uyku apnesi-hipopne sendromu</h2>
  <p class="intro">OUA, uykuda üst hava yolunun yineleyen kısmi ya da tam kapanmasıdır. ${K8('354–355')} En büyük risk etkeni obezitedir; hastaların yaklaşık %70’i obezdir (erkekte %80’e, kadında %50’ye varan oranlar). ${K8('354–355')}</p>
  ${sekil('apne', 'Apne mi, hipopne mi, RERA mı?', `Olayı seçip akım, solunum çabası, SpO₂ ve uyanma izlerini inceleyin. Hipopne görünümünde CMS ve AASM ölçütlerini karşılaştırın. ${K8(355)}`, `İzler şematiktir; CMS eşikleri ve AASM’nin alternatif sonlanımları kitaptandır. RERA için sabit süre yalnız örnektir ${K8(355)}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Olay</th><th>Tanım</th></tr></thead>
    <tbody>
      <tr><td><b>Obstrüktif apne</b></td><td>Solunum çabası sürerken hava akımının ≥10 sn tamamen kesilmesi. ${K8('354–355')}</td></tr>
      <tr><td><b>Hipopne, CMS</b></td><td>En az 10 sn süren, akımda ≥%30 azalma ve SpO₂’de en az %4 düşüş. ${K8(355)}</td></tr>
      <tr><td><b>Hipopne, AASM</b></td><td>En az 10 sn süren ≥%30 kısmi akım azalmasına SpO₂’de ≥%3 düşüş veya olay sonunda kortikal uyanma eşlik eder. ${K8(355)}</td></tr>
      <tr><td><b>RERA</b></td><td>Solunum çabasıyla ilişkili uyanma. ${K8(355)} Akım sınırlamasına kortikal uyanma eşlik eder. ${K8(355)} AASM üçüncü olay tipi olarak skorlanmasını önerir. ${K8(355)}</td></tr>
    </tbody></table></div>

  <h3>Tanı ve şiddet</h3>
  <p>Tanı yalnız polisomnografi ya da evde uyku testiyle konur. ${K8(355)} Apne-hipopne indeksi (AHİ) saat başına düşen apne ve hipopne sayısıdır; RERA’lar da katılınca solunum bozukluğu indeksi (RDI) elde edilir. ${K8(355)} Normalin sınırı kesin değildir, çoğu uyku merkezi saatte 5–10 olayı kullanır. ${K8(355)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Şiddet önerisi</th><th>AHİ (olay/saat)</th></tr></thead>
    <tbody>
      <tr><td>Hafif</td><td>5–15 ${K8(355)}</td></tr>
      <tr><td>Orta</td><td>15–30 ${K8(355)}</td></tr>
      <tr><td>Şiddetli</td><td>&gt;30 ${K8(355)}</td></tr>
    </tbody></table></div>
  <p>Kitap AHİ 15’i iki aralıkta da gösterir. ${K8(355)} AHİ yükseldikçe en düşük SpO₂ belirgin biçimde iner. ${K8(355)} Şiddetli hastalık erkeklerde, menopoz öncesi kadınlardan daha sıktır. ${K8(355)} STOP-Bang soruları, 3 ve 5 puan eşikleri ile ASA’nın farklı AHİ sınırları <a href="#/dersler/klinik/21a">Klinik 21a</a> dersindedir.</p>
  <div class="note"><b>Tanısı konmamış hasta.</b> Ameliyata gelen 170 hastanın yalnız %15’inde bilinen uyku apnesi vardı; testler %76’sında sendromu gösterdi. ${K8(355)} Kitabın yazarları bariatrik cerrahi öncesi polisomnografiyi önemli bulur. ${K8(355)}</div>

  <h3>Hava yolu neden kapanır?</h3>
  ${sekil('farinks', 'Yağ birikimi orofarinksin kesitini değiştirir', `Yan duvar yağını artırın: yatay eksen kısalır, kesit uzun ekseni ön-arka yönde olan bir elipse döner. ${K8(355)}`, `Kesit şematiktir; kitap alan ölçüsü vermez ${K8(355)}.`)}
  <ul>
    <li>Yağ uvula, tonsiller, tonsil plikaları, dil, ariepiglottik kıvrımlar ve yan farinks duvarlarında birikir. ${K8(355)} Obezite arttıkça faringeal alan küçülür. ${K8(355)}</li>
    <li>Bu yapı maske ventilasyonu ve direkt laringoskopinin de zor olacağını düşündürür. ${K8(355)}</li>
    <li>Nöromüsküler blok ekstübasyondan önce tam geri döndürülmeli, düşük tidal hacimli akciğer koruyucu ventilasyon uygulanmalıdır. ${K8(355)}</li>
    <li>Opioid ve sedatifler faringeal dilatör tonusu azaltır; ekstübasyon sonrası tıkanma olabilir. ${K8(355)}</li>
  </ul>

  <h3>Tedavi ve sistemik etki</h3>
  <p>Orta ve şiddetli hastalık; sistemik ve pulmoner hipertansiyon, sol ventrikül büyümesi, aritmi, bilişsel bozukluk ve gündüz uykululuğu riski nedeniyle tedavi edilir. ${K8(355)} Bu hastalarda uykuda CPAP konusunda görüş birliği vardır. ${K8(355)} Kilo kaybı, yatmadan önce alkolden kaçınma ve yan yatma diğer önerilerdir. ${K8(355)}</p>
  <p>Ameliyat öncesi tanı ve uygun tedavi ameliyat sonrası uykuyla ilişkili riski azaltabilir, analjezik ve anesteziklere yanıtı ve kardiyovasküler durumu iyileştirebilir. ${K8(355)}</p>
  <p>Tedavisiz hastada yineleyen hipoksi ve reoksijenasyon sempatik sistemi uyarır, damar endotelinde oksidatif stres yaratır. ${K8('355–356')} IL-6, hs-CRP, leptin, TNF-α, IL-1, reaktif oksijen türleri, ICAM-1 ve VCAM-1 artar; kardiyovasküler risk büyür. ${K8('355–356')} Apne döngüsünün fizyolojisi <a href="#/dersler/fizyoloji/06">Fizyoloji 6</a> dersindedir.</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-tibbi">
  <h2>Cerrahi dışı tedavi</h2>
  <p class="intro">İlk basamak yaşam tarzı değişikliğidir: beslenme, kilo kaybı, fiziksel aktivite ve sigarayı bırakma. ${K8(356)} Kitap tek başına tıbbi tedavinin başarısını sınırlı bulur. ${K8(351)} Amaç metabolik bozuklukları birlikte tedavi etmek, tip 2 diyabeti ve kardiyovasküler olayları önlemektir. ${K8(356)}</p>
  ${sekil('tibbi', 'Kilo ilaçları nereye etki eder?', `İlacı seçin: fentermin ve lorkaserin beyinde gıda alımını azaltır, orlistat bağırsakta yağ sindirimini azaltır. Ghrelin mideden beyne açlık sinyali taşır. ${K8('356–357')}`, `Yollar şematiktir ${K8('356–357')}.`)}
  <h3>Hedef: ideal kilo değil, sağlık</h3>
  <ul>
    <li>Mevcut ağırlığın %5–10’u kadar kayıp bile total kolesterol, trigliserit, kan basıncı, insülin direnci ve kan şekerini düşürür, HDL’yi yükseltir. ${K8(356)}</li>
    <li>Kilo vermede en önemli bileşen kaloriyi azaltmak, verilen kiloyu korumada fiziksel aktivitedir. ${K8(356)} Standart öneri günde en az 30 dakika orta yoğunlukta harekettir. ${K8(356)}</li>
    <li>Başarı, eşlik eden hastalıklar için tedavi gereksiniminin azalmasıyla ölçülür. ${K8(356)}</li>
    <li>Daha yüksek kilo kaybı hedefleri, cerrahinin düşünüldüğü süperobez hastaya uygundur. ${K8(356)} Ameliyatla bile ideal kiloya neredeyse hiç ulaşılmaz; birkaç yıllık platodan sonra kilo sık geri alınır. ${K8(356)}</li>
    <li>Ağır hastalığı olanda en makul hedef yeni kilo alımını önlemek olabilir. ${K8(356)}</li>
  </ul>
  <p>Enerji dengesini değiştirmek zordur, çünkü güçlü bir beyin-sindirim ekseni açlığı ve tokluğu yönetir. ${K8(356)} Midenin üst ön bölümünden salınan ghrelin iştahı uyarır. ${K8(356)}</p>
  <p><b>Davranış tedavisi</b> cerrahi seçilse de gereklidir: kendini izleme, hedef belirleme, beslenme ve egzersiz eğitimi, uyaran kontrolü, problem çözme, bilişsel yeniden yapılandırma, nüksü önleme. ${K8(357)} Diyet, hareket ve davranışı birleştiren multidisipliner program, ilaçsız ve ameliyatsız en iyi sonucu verir. ${K8(357)} Yeme bozukluğu ya da majör psikiyatrik hastalık önceden tanınıp tedavi edilir. ${K8(357)}</p>

  <h3>Kilo ilaçları</h3>
  <p>Yaşam tarzıyla hedefe ulaşamayan hastada, VKİ ≥30 kg/m² ya da risk etkeni veya eşlik eden hastalık varsa ≥27 kg/m² ise diyet ve egzersize eklenir. ${K8(357)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>İlaç</th><th>Etki</th><th>Dikkat</th></tr></thead>
    <tbody>
      <tr><td><b>Fentermin</b></td><td>Adrenerjik geri alım inhibitörü; iştahı azaltır, istirahat metabolizmasını hızlandırır. ${K8(357)}</td><td>Taşikardi, hipertansiyon. ${K8(357)}</td></tr>
      <tr><td><b>Lorkaserin</b></td><td>Seçici 5-HT₂C agonisti; pro-opiomelanokortini etkinleştirerek gıda alımını azaltır. ${K8(357)}</td><td>SSRI ya da MAO inhibitörüyle kullanılmaz (serotonin sendromu). Eski serotonin agonistleri inme ve akut koroner sendrom riski nedeniyle ABD pazarından çekilmişti. ${K8(357)}</td></tr>
      <tr><td><b>Orlistat</b></td><td>Lipaza geri dönüşümlü bağlanır; yağ sindirimini ve emilimini azaltır. ${K8(357)}</td><td>A, D, E, K vitaminleri takviye edilir. ${K8(357)} İshal, yağlı dışkı, şişkinlik, gaz, dışkı kaçırma, yağlı akıntı. ${K8(357)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas notu.</b> Kitap lorkaserini kullanımda sayar ${K8(357)}; FDA 2020’de kanser riski nedeniyle ABD pazarından çekilmesini istedi. ASMBS/IFSO 2022, VKİ ≥35 kg/m² ise ek hastalık aramadan cerrahiyi önerir, metabolik hastalıkla birlikte VKİ 30–34,9 kg/m² ise cerrahinin değerlendirilmesini önerir.</div>
  <p><b>Gıda takviyeleri.</b> Kitosan, krom pikolinat, konjuge linoleik asit, <em>Garcinia cambogia</em> ve efedra (ma huang) kitapta incelenen takviyelerdir. ${K8(357)} Çalışmaların çoğu düşük kalitelidir. ${K8(357)} İncelemede yalnız efedrin-kafein birleşimi tutarlı kilo kaybı sağlamıştır. ${K8(357)} Efedrin iştahı baskılar ve ısı üretir; değişken doz ve gözetimsiz kullanımla ilişkili olabilecek hipertansiyon, inme, nöbet ve ölüm bildirilmiştir. ${K8(357)}</p>

  <h3>Eşlik eden bozuklukların ilaçları</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Sorun</th><th>Tedavi</th></tr></thead>
    <tbody>
      <tr><td>Dislipidemi (en sık yüksek trigliserit, düşük HDL)</td><td>
        <b>Statin:</b> LDL aşırı yüksekse tercih edilir; diyabet ve metabolik sendromda kardiyovasküler riski azaltır. ${K8(356)} <b>Ezetimib:</b> bağırsaktan kolesterol emilimini engeller, statine eklenince LDL’yi %15–20 daha düşürür. ${K8(356)} <b>Fibratlar:</b> HDL’yi artırır, trigliseriti azaltır, LDL’yi hafif düşürür; statinle miyopati riski artar. ${K8(356)} <b>Omega-3:</b> trigliseriti düşürür, insülin direncini iyileştirir. ${K8(356)} <b>Nikotinik asit:</b> HDL’yi yükseltir, küçük yoğun LDL’yi ve lipoprotein (a)’yı azaltır. ${K8(356)}</td></tr>
      <tr><td>Hipertansiyon</td><td>Önce tuz kısıtlaması ve yaşam tarzı. ${K8(356)} 2017 ACC/AHA kılavuzuna göre 130/80 mmHg üzerinde ilaç gerekebilir; özel bir ilk seçenek yoktur, sıklıkla birden çok ilaç gerekir. ${K8(356)}</td></tr>
      <tr><td>Hiperglisemi</td><td>α-glukosidaz inhibitörü, sülfonilüre, meglitinid, D-fenilalanin türevi, biguanid, tiazolidinedion. ${K8(356)} Oral ilacını alamayan hastada perioperatif insülin dikkatle kullanılır, kan şekeri izlenir ve düzeltilir. ${K8(356)}</td></tr>
      <tr><td>Birincil korunma</td><td>Kitabın aktardığı eski AHA önerisinde metabolik sendromda Framingham’a göre 10 yıllık kardiyovasküler risk ≥%10 ise düşük doz aspirin önerilirdi. ${K8(357)}</td></tr>
    </tbody></table></div>
  <div class="note"><b>Metformin kesilsin mi?</b> Laktik asidoz kaygısıyla, son 48 saatte ilacı alan hastanın ameliyatını erteleyen hekimler vardır; bazıları ise kesintisiz sürdürür. ${K8('356–357')} Kitap en uygun yaklaşımın belirsiz olduğunu belirtir. ${K8('356–357')} Aktardığı çalışmalar komplikasyon riskinin azaldığını ve ilacın perioperatif dönemde güvenle kullanılabileceğini düşündürür. ${K8('356–357')} Mekanizma: <a href="#/dersler/farmakoloji/25b">Farmakoloji 25b</a>.</div>
</section>

<section class="wrap blk ders-sec" id="kl30a-cocuk">
  <h2>Çocuk ve ergen obezitesi</h2>
  <p class="intro">Erişkin obezitesi çocuklukta başlayabilir. ${K8(358)} Büyürken VKİ doğrusal değişmediği için çocukta sabit eşik yerine yaşa ve cinsiyete özgü yüzdelikler kullanılır (CDC, 2–20 yaş). ${K8(358)}</p>
  ${sekil('cocuk', 'Yüzdelik dilim ve yaşa göre sıklık', `Yüzdeliği kaydırın, sınıf değişsin; “Sıklık” görünümünde ABD’deki üç yaş grubunu karşılaştırın. ${K8(358)}`, `Çan eğrisi şematiktir. Sınıflama kitaptaki CDC terimlerini, sıklıklar 2011–14 ABD anketini yansıtır ${K8(358)}.`)}
  <ul>
    <li><b>5. yüzdelikten 85. yüzdeliğe kadar:</b> sağlıklı kilo. ${K8(358)} <b>85–95:</b> kitapta “fazla kilolu olma riski altında”. ${K8(358)} <b>&gt;95:</b> kitapta “fazla kilolu”. ${K8(358)} <b>&gt;99:</b> aşırı pediatrik obezite. ${K8(358)}</li>
    <li>85–95 ve &gt;95. yüzdelikler için “fazla kilolu” ve “obez” adları da kullanılmıştır; terimler hâlâ karışıklık yaratır. ${K8(358)} Karşılaştığınız sınıfın yüzdeliğine bakın. ${K8(358)}</li>
    <li>ABD’de obezite 2–5 yaşta %9,4, 6–11 yaşta %17,4, 12–19 yaşta %20,6’dır. ${K8(358)} 6 yaş üstünde cinsiyet sıklığı etkilemez. ${K8(358)} 1988’den beri büyük çocuk ve ergende artış, 2–5 yaşta yakın dönemde hafif düşüş vardır. ${K8(358)} Gelişmekte olan bazı ülkelerde sıklık ABD’dekinden yüksektir. ${K8(358)}</li>
  </ul>
  <p><b>Tedavi.</b> Önce yaşam tarzı gelir: daha iyi beslenme, daha çok hareket, daha az hareketsizlik. ${K8(358)} En yüksek başarı aile katılımıyla sağlanır; hedef belirleme, kendini izleme, teşvik ve uyaran kontrolü kullanılır. ${K8(358)} Kitap orlistatı ikinci basamakta değerlendirir. ${K8(358)}</p>
  <p><b>Cerrahi.</b> Tıbbi gözetim ve ilaç desteğine rağmen kilo veya ek hastalıkları azalmayan ergenler cerrahiye başvurabilir. ${K8(358)}</p>
  <p>2000 yılında ABD’deki bariatrik hastaların %1’inden azı 20 yaş altındaydı; sayı artmaktadır. ${K8(358)} Obezite süresi ve eşlik eden hastalık daha az olduğundan ergende yatış süresi ve ölüm oranı erişkinden düşüktür. ${K8(358)} Yetişkin programları ergenin metabolik ve psikolojik gereksinimine hazır olmayabilir. ${K8(358)} Yarı elektif, görece riskli bir işlemde çocuğun ölüm riskini anlaması ve ebeveyn onamının yeterliliği ayrı bir etik sorudur. ${K8(358)}</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-cerrahi">
  <h2>Bariatrik ameliyatlar: kısıtlama ve emilim azaltma</h2>
  <p class="intro">Ameliyatlar ya yalnız mide hacmini kısıtlar ya da kısıtlamaya emilim bozukluğu ekler. ${K8(358)} Kitabın endikasyonu VKİ 40 kg/m² ya da kilo kaybıyla düzelmesi beklenen hipertansiyon, diyabet, hiperkolesterolemi gibi hastalıkla birlikte VKİ &gt;30 kg/m²’dir. ${K8(351)}</p>
  ${sekil('ameliyat', 'Dört ameliyatta besin ve safra nereden geçer?', `Ameliyatı seçin ve akışı başlatın. Besinin atladığı bölümü ve safrayla buluştuğu noktayı karşılaştırın. ${K8('358–359')}`, `Anatomi şematiktir; buji çapı ve 50 cm’lik uzaklık kitaptandır ${K8(359)}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Ameliyat</th><th>Teknik</th><th>Kilo kaybı nasıl olur, neye dikkat edilir?</th></tr></thead>
    <tbody>
      <tr><td><b>Laparoskopik gastrik bant</b> (kısıtlayıcı)</td><td>Midenin rezervuar hacmini azaltır. ${K8(358)} Eski vertikal bant gastroplastinin yerini almıştır. ${K8(358)}</td><td>Ilımlı kilo kaybı, sık bant revizyonu ve ayar gereksinimi nedeniyle payı 2011’de %35 iken 2016’da yaklaşık %3’e inmiştir. ${K8('358–359')}</td></tr>
      <tr><td><b>Sleeve gastrektomi</b> (kısıtlayıcı)</td><td>Fundus ve büyük kurvatur 32–40F buji eşliğinde çıkarılır, tübüler mide kalır. ${K8(359)}</td><td>Kısıtlamaya ek olarak ghrelin düşer. ${K8(359)} Kitap sleeve’i en sık uygulanan girişim olarak tanımlar ve yaklaşık %65 kayıp bildirir, ancak bu sayının paydasını belirtmez. ${K8(359)} Sleeve ve baypas sonrası kayıp, fazla kilonun %52–68’idir. ${K8(360)}</td></tr>
      <tr><td><b>Roux-en-Y gastrik baypas</b> (GBP; kısıtlama + malabsorpsiyon)</td><td>Stapler ya da bantla küçük bir mide kesesi ayrılır ve doğrudan jejunumun orta kısmına bağlanır. ${K8(359)} Besin, kalan mideyi ve duodenumun üst kısmını atlar. ${K8(359)}</td><td>Biliopankreatik diversiyondan güvenli sayılır ve daha sık yapılır. ${K8(359)} Perioperatif ölüm kısıtlayıcı ameliyatlardan yüksektir. ${K8(359)}</td></tr>
      <tr><td><b>Biliopankreatik diversiyon</b> (BPD; kısıtlama + malabsorpsiyon)</td><td>Peptik ülseri önlemek için antrum çıkarılır. ${K8(359)} İnce bağırsak yaklaşık ortasından bölünür, distal uç geniş mide kalıntısına bağlanır. ${K8(359)} Biliopankreatik uzuv, ileoçekal valvden yaklaşık 50 cm uzakta beslenme uzvuna ağızlaştırılır. ${K8(359)}</td><td>Gıda alımı az kısıtlanır. ${K8(359)} Baypas edilen bölüm, safra ve pankreas salgısının girdiği duodenumu içerir. ${K8(359)}</td></tr>
    </tbody></table></div>
  <p>Eski jejunoileal baypas belirgin kilo verdirirdi; ancak ağır vitamin ve protein emilim bozukluğu, osteoporoz ve karaciğer yetmezliği kabul edilemez sıklıktaydı. ${K8(359)} Roux-en-Y baypasta safra ve pankreas enzimleri aşağıda besinle buluşur; bu, vitamin ve mineral emilimini sağlayarak beslenme yetersizliği riskini azaltır. ${K8(359)}</p>
  <div class="cols">
    <div class="card">
      <h3>Baypasın uzun dönem sorunları</h3>
      <ul>
        <li>B₁₂ eksikliği ve anemi ${K8(359)}</li>
        <li>İnsizyonel herni ${K8(359)}</li>
        <li>Kolelityazis; kitap önlem amacıyla eşzamanlı kolesistektomi uygulandığını bildirir ${K8(359)}</li>
        <li>Belirgin sıklıkta stapler hattı açılması ${K8(359)}</li>
        <li>GBP ve BPD sonrası ömür boyu izlem, gerekirse uzun süreli mikrobesin desteği ${K8(359)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Yaklaşım</h3>
      <ul>
        <li>Kitabın tahminine göre ABD’de yılda 216.000’den fazla bariatrik ameliyat yapılır; cerrahi olguların %90’ı laparoskopiktir. ${K8(358)}</li>
        <li>Minimal invaziv yaklaşım (laparoskopik, robotik) komplikasyonu, morbiditeyi ve yatış süresini azalttığı için açık cerrahiye yeğlenir. ${K8(358)}</li>
        <li>Rampa pozisyonu için <a href="#/dersler/klinik/02a">Klinik 02a</a>, pnömoperitonun etkileri için <a href="#/dersler/klinik/05c">Klinik 05c</a>.</li>
      </ul>
    </div>
  </div>

  <h3>Ağızdan geçen cerrahi aletler: buji ve OrVil</h3>
  ${sekil('buji', 'OrVil örsü mideye nasıl ulaşır?', `Adımları izleyin: orogastrik kısım orofarenksten geçirilir, gastrostomiden çekilir, örs stapler ile birleşir. ${K8(359)}`, `Aletlerin boyları ve çapları şematiktir; 32F konik ve 40F konik olmayan buji kitaptaki örneklerdir ${K8(359)}.`)}
  <p>Sleeve gastrektomide buji, çıkarılacak midenin sınırını belirler. ${K8(359)} Baypasta OrVil cihazının orogastrik kısmı orofarenksten ilerletilir; örs mideye ulaşınca cerrah boruyu gastrostomiden çeker ve örsü staplere bağlayarak anastomozu yapar. ${K8(359)}</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-cihaz">
  <h2>Balon, aspirasyon gastrostomisi ve gastrik uyarıcı</h2>
  <p class="intro">Daha az girişimsel üç cihazın ikisi endoskopla yerleştirilir: biri mideyi doldurur, öteki boşaltır. ${K8(360)} Üçüncüsü mideyi kalp pili benzeri bir üreteçle uyarır. ${K8(357)}</p>
  ${sekil('cihaz', 'Üç cihaz mideyle ne yapar?', `Cihazı seçip çalıştırın: salinle dolan balon, yutulan gıdayı boşaltan tüp, küçük kurvaturu uyaran elektrot. ${K8(357)}${K8(360)}`, `Cihazlar şematiktir; süre ve kilo kaybı oranları kitaptandır ${K8(360)}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Cihaz</th><th>Nasıl çalışır, ne sağlar?</th><th>Komplikasyon</th></tr></thead>
    <tbody>
      <tr><td><b>İntragastrik balon</b></td><td>Endoskopla konur, salinle doldurulur; tokluk yaratır. ${K8(360)} En çok 6 ay kalır, ortalama %6,8 kilo kaybı sağlar. ${K8(360)}</td><td>Bulantı, kusma, ağız kokusu, reflü, karın rahatsızlığı. ${K8(360)} Ciddi komplikasyonlar: yırtılma, migrasyon, bağırsak tıkanıklığı. ${K8(360)}</td></tr>
      <tr><td><b>Perkütan gastrostomi tüpü</b></td><td>Endoskopla yerleştirilir; yutulan gıdayı boşaltır. ${K8(360)} Ön çalışmalarda toplam vücut ağırlığını yaklaşık %12 azaltmıştır. ${K8(360)}</td><td>Karın rahatsızlığı, stoma çevresinde tahriş; nadiren yatış gerektiren karın ağrısı ve peritonit. ${K8(360)}</td></tr>
      <tr><td><b>İmplante gastrik uyarıcı</b></td><td>Deri altı üreteç, mideyi küçük kurvatur boyunca uyarır. ${K8(357)} 2000’lerin başından beri denenir; bir çalışmada fazla kilonun %25’i verilmiş, glukoz yanıtı, kan basıncı ve reflü belirtileri iyileşmiş, parasempatik etkinlik artmıştır. ${K8(357)} Ghrelin rol oynayabilir. ${K8(357)}</td><td>Bir çalışmanın ilk 65 hastasında ve diğerinin 20 hastasında ciddi yan etki görülmemiştir. ${K8(357)} Çalışmaların çoğunda izlem 1 yılı aşmaz. ${K8(357)}</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl30a-fayda">
  <h2>Bariatrik cerrahi neyi düzeltir?</h2>
  <p class="intro">Başarının iki ölçütü kilo kaybı ve eşlik eden hastalıkların iyileşmesidir. ${K8(360)} Metabolik sendromun, yeterli kilo kaybı sağlayan hastaların %95’inden fazlasında düzelmesi ameliyatın metabolik bir girişim olduğunu gösterir. ${K8(354)}</p>
  ${sekil('fayda', 'Cerrahi ve tıbbi tedavinin sonuçları', `Sonucu seçin: diyabet, hipertansiyon ya da lipidler. Aynı sonuç ve izlem süresine ait çubukları karşılaştırın. ${K8(360)}`, `Farklı çalışmaların oranları birbiriyle doğrudan karşılaştırılamaz ${K8(360)}.`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Sonuç (izlem)</th><th>Cerrahi</th><th>Tıbbi tedavi</th></tr></thead>
    <tbody>
      <tr><td>Tip 2 diyabette gerileme (1 yıl)</td><td>≈%40 ${K8(360)}</td><td>%12 ${K8(360)}</td></tr>
      <tr><td>Tip 2 diyabette gerileme (2 yıl, başka çalışma)</td><td>≈%85 ${K8(360)}</td><td>%0 ${K8(360)}</td></tr>
      <tr><td>Tip 2 diyabette gerileme (6. yıl)</td><td>%62 ${K8(360)}</td><td>–</td></tr>
      <tr><td>Hipertansiyonda gerileme (6,5 yıl, ≈1900 hasta)</td><td>%32 ${K8(360)}</td><td>%12,5 ${K8(360)}</td></tr>
      <tr><td>Trigliseritte azalma (5 yıl)</td><td>≈%30–40 ${K8(360)}</td><td>%8 ${K8(360)}</td></tr>
      <tr><td>HDL’de artış (5 yıl)</td><td>%30 ${K8(360)}</td><td>%7 ${K8(360)}</td></tr>
    </tbody></table></div>
  <ul>
    <li><b>Kilo:</b> sleeve ya da baypas sonrası fazla kilonun %52–68’i kaybedilir ve bu kayıp 10 yıldan uzun korunabilir. ${K8(360)} Yaklaşık 1900 hastayı kapsayan çalışmalarda, morbid obeziteye bağlı hastalıkların çoğu bir yıl içinde iyileşmiştir. ${K8(354)}</li>
    <li><b>Sağkalım:</b> uzun dönemde cerrahi uygulananlarda tıbbi tedavi görenlerden yüksektir. ${K8(351)}</li>
    <li><b>Diyabet:</b> ameliyat öncesi hastalık süresi kısaysa ve hasta oral antidiyabetik kullanıyorsa düzelme daha olasıdır. ${K8(360)} Kitabın aktardığı cerrahi dışı kilo kaybı verilerinde diyabet 5 yıl içinde hastaların yaklaşık %100’ünde geri döner. ${K8(360)}</li>
    <li><b>Uyku apnesi:</b> hastaların %85,7’sinde iyileşir; sonuç ameliyat türünden bağımsız görünür. ${K8(360)}</li>
    <li><b>Diğer:</b> karaciğer yağlanması, reflü, solunum işlevi, astım, eklem ağrısı ve hareketlilik iyileşir; obezite kardiyomiyopatisi gerileyebilir. ${K8(360)} Yarar 5 yıllık izlemde sürer. ${K8(360)}</li>
    <li><b>İnflamasyon:</b> adiponektin kalıcı olarak artabilir, IL-6 ve hs-CRP düşer; NK hücre işlevi iyileşir, IL-12, IL-18 ve interferon-γ yükselir. ${K8(356)}</li>
  </ul>
  <p>Başarılı konservatif tedavide de eşlik eden hastalıklar ve risk etkenleri benzer biçimde iyileşir; cerrahinin üstünlüğü daha fazla kilo kaybı sağlamasıdır. ${K8(360)} Bu hastaların anestezisi sonraki ders olan <a href="#/dersler/klinik/30b">Klinik 30b</a>’dedir.</p>
</section>

<section class="wrap blk ders-sec" id="kl30a-p1">
  <h2>Part I: MTF soruları</h2>
  <p class="intro">Her önermeyi ayrı ayrı doğru ya da yanlış olarak işaretleyin. Sorular bu atlas için yazılmıştır.</p>
  <div data-viz="mtf" data-q="kl30a-1"></div>
  <div data-viz="mtf" data-q="kl30a-2"></div>
  <div data-viz="mtf" data-q="kl30a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl30a-p2">
  <h2>Part II: SOE 3 (klinik anestezi)</h2>
  <div class="card soe-soru">
    <p><b>Vaka açılışı (sınav alıştırması).</b> “46 yaşında, 170 cm boyunda, 130 kg erkek hasta sleeve gastrektomi için değerlendirmenize geliyor. Hipertansiyon ve tip 2 diyabeti var. Eşi gece horladığını ve nefesinin durduğunu söylüyor. Bu hastayı nasıl sınıflarsınız, hangi eşlik eden hastalıkları ararsınız ve planlanan ameliyatı nasıl anlatırsınız?”</p>
  </div>
  <ol class="iskelet">
    <li><b>Sınıflayın.</b> VKİ = 130 / 1,70² ≈ 45 kg/m²: obez sınıf 3. Bel çevresini de ölçün; metabolik riski VKİ’den iyi yansıtır. ${K8('352–353')}</li>
    <li><b>Metabolik sendromu arayın.</b> Tip 2 diyabet bir ölçüttür. ${K8('353–354')} Hipertansiyon tedavisini ya da sistolik basıncın 130 mmHg’yi veya diyastolik basıncın 85 mmHg’yi aştığını doğrularsanız ikinci ölçüt karşılanır. ${K8('353–354')} Bel çevresi &gt;102 cm ise üçüncü ölçüt de sağlanır. ${K8('353–354')} Trigliserit ve HDL’ye bakın. ${K8('353–354')}</li>
    <li><b>Uyku apnesini araştırın.</b> Gözlenen apne, hipertansiyon, VKİ &gt;35 kg/m² ve erkek cinsiyet STOP-Bang’de en az 4 puan eder. ${K8(355)} Kapalı kapıdan duyulan horlama varsa en az 5 puanla orta veya şiddetli OUA riski vardır. ${K8(355)} Polisomnografiyle değerlendirin, orta veya şiddetli OUA’da uykuda CPAP önerin. ${K8(355)}</li>
    <li><b>Mekanizmayı bağlayın.</b> Viseral yağdan TNF-α ve IL-6, apneden hipoksi gelir; ikisi NFκB’de buluşur, insülin direnci ve kardiyovasküler risk artar. ${K8('354–355')}</li>
    <li><b>Hava yolunu öngörün.</b> Yan duvar yağı orofarinksi daraltır; maske ventilasyonu ve laringoskopi zor olabilir. ${K8(355)} Ekstübasyondan önce nöromüsküler bloğu tamamen geri döndürün. ${K8(355)} Opioid ve sedatifler üst hava yolunun kapanmasını kolaylaştırabilir. ${K8(355)}</li>
    <li><b>Ameliyatı anlatın.</b> Fundus ve büyük kurvatur 32–40F buji eşliğinde çıkarılır; kısıtlamaya ghrelin düşüşü eklenir. ${K8(359)}</li>
    <li><b>Beklentiyi söyleyin.</b> Fazla kilonun %52–68’i kaybedilebilir. ${K8(360)} Diyabet, hipertansiyon ve uyku apnesi düzelebilir. ${K8(360)} Davranış değişikliği yine gereklidir. ${K8(357)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Sleeve gastrektomi ile Roux-en-Y baypası yan yana çizin. ${K8(359)} Baypasta mide kesesini, Roux (beslenme) uzvunu, biliopankreatik uzvu ve iki uzvun birleştiği yeri etiketleyin; besini düz, safrayı kesikli okla gösterin. ${K8(359)}</div>
  <div class="note"><b>Olası ek sorular.</b> (1) CMS ve AASM hipopneyi nasıl farklı tanımlar? ${K8(355)} (2) Baypas sonrası hangi uzun dönem sorunlar beklenir? ${K8(359)} (3) Son 48 saatte metformin alan hastada ne yaparsınız? ${K8('356–357')} (4) Biliopankreatik diversiyon baypastan nasıl ayrılır? ${K8(359)} (5) Bariatrik cerrahiden sonra diyabet düzelmesini ne belirler? ${K8(360)}</div>
</section>

<section class="wrap blk ders-sec" id="kl30a-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>VKİ 30, 35, 40 ve 50 kg/m² sırasıyla sınıf 1, 2, 3 ve süperobezitenin başlangıcıdır. ${K8('352–353')} Risk tablosunda geniş bel sınırı erkekte ≥102, kadında ≥88 cm’dir. ${K8('352–353')}</li>
    <li>Metabolik sendrom için metne göre beş ölçütten en az üçü gerekir. ${K8('353–354')} Tablo 58.4 ise bel ölçütünü zorunlu tutar. ${K8('353–354')} Bel çevresi, trigliserit, HDL, kan basıncı ve açlık glukozu değerlendirilir. ${K8('353–354')}</li>
    <li>Viseral yağ ve apneye bağlı hipoksi NFκB üzerinden insülin direncini ve inflamasyonu besler; adiponektin ters yönde çalışır. ${K8('354–355')}</li>
    <li>Kitabın önerdiği sınıflamada AHİ 5–15 hafif, 15–30 orta, &gt;30 şiddetli hastalıktır; orta ve şiddetli hastada CPAP önerilir. ${K8(355)}</li>
    <li>Yaşam tarzında %5–10 kilo kaybı metabolik yarar sağlar; kitabın kilo ilacı eşiği VKİ 30, risk etkeni varsa 27 kg/m²’dir. ${K8('356–357')}</li>
    <li>Sleeve mideyi tüpe çevirir ve ghrelini düşürür; baypas ve biliopankreatik diversiyon kısıtlamaya malabsorpsiyon ekler, ömür boyu izlem ister. ${K8(359)}</li>
    <li>Cerrahi, diyabet, hipertansiyon ve lipidlerde tıbbi tedaviden üstün sonuç vermiştir; uyku apnesi %85,7 oranında iyileşir. ${K8(360)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="30a"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/29">← Hasta güvenliği, kalite ve performans iyileştirme</a>
    <a href="#/dersler/klinik/30b">Sonraki: Obezite ve bariatrik cerrahide anestezi yönetimi, ilaç dozlaması ve komplikasyonlar →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl30a-1'] = soru(
    1,
    'Obezite sınıflaması, metabolik sendrom ve yağ dokusu için:',
    'K8 C2 B58 · Sınıflama ve metabolik sendrom',
    [
      { t: 'Tablo 58.1’e göre VKİ’si 52 kg/m² olan hasta obez sınıf 3 grubundadır.', d: false, n: 'Yanlış. Sınıf 3, 40–49,9 kg/m² aralığıdır; 50 kg/m² ve üzeri süperobezdir. [[K8 C2 s. 352]]' },
      { t: 'Bel çevresi, metabolik sendroma katkıda bulunan santral yağ kütlesini VKİ’den daha iyi yansıtır.', d: true, n: 'Doğru. Bel çevresi abdominal subkutan ve viseral yağı birlikte yansıtır; VKİ metabolik risk için görece duyarsızdır. [[K8 C2 s. 353]]' },
      { t: 'Adiponektin, yağ dokusunda TNF-α üretimini artırarak insülin direncini başlatır.', d: false, n: 'Yanlış. Adiponektin TNF-α üretimini ve etkisini azaltır, IL-6 üretimini engeller; tip 2 diyabette düzeyi düşüktür. [[K8 C2 s. 354]]' },
      { t: 'HIV tedavisinde kullanılan proteaz inhibitörleri ikincil metabolik sendroma yol açabilir.', d: true, n: 'Doğru. Mekanizma insülin direncidir; kortikosteroid, antidepresan ve antipsikotikler de sendroma yol açabilir. [[K8 C2 s. 353]]' },
      { t: 'Bel çevresi 110 cm olan erkekte başka ölçüt aranmadan metabolik sendrom tanısı konur.', d: false, n: 'Yanlış. Santral obezite tek ölçüttür; toplam en az üç ölçüt gerekir. [[K8 C2 s. 353–354]]' }
    ]
  );

  VERI.sorular['kl30a-2'] = soru(
    2,
    'Obstrüktif uyku apnesi-hipopne sendromu için:',
    'K8 C2 B58 · Uyku apnesi',
    [
      { t: 'AASM ölçütlerinde süre ve akım koşulları sağlanmışsa hipopne, SpO₂ %4 düşmese de olay kortikal uyanmayla sonlanıyorsa kabul edilebilir.', d: true, n: 'Doğru. AASM %3’lük düşüşü ya da kortikal uyanmayı kabul eder; CMS en az %4 düşüş ister. [[K8 C2 s. 355]]' },
      { t: 'AHİ’si saatte 22 olan hastada hastalık şiddetli sınıfındadır.', d: false, n: 'Yanlış. Saatte 15–30 olay orta şiddettedir; şiddetli hastalık için AHİ 30’un üzerindedir. [[K8 C2 s. 355]]' },
      { t: 'Yan farinks duvarlarındaki yağ, orofarinks kesitini uzun ekseni ön-arka yönde olan bir elipse dönüştürür.', d: true, n: 'Doğru. Yatay eksen kısalır; bu biçim tıkanmanın gelişimine ve şiddetine katkıda bulunabilir. [[K8 C2 s. 355]]' },
      { t: 'Hipoksi NFκB’yi tetikleyerek TNF-α ve IL-6 üretimini artırır.', d: true, n: 'Doğru. Bu yol obezite, metabolik sendrom ve uyku apnesini birbirine bağlar. [[K8 C2 s. 354]]' },
      { t: 'Kitabın aktardığı 170 cerrahi hastasını kapsayan çalışmada uyku apnesi olanların çoğu ameliyattan önce tanı almıştı.', d: false, n: 'Yanlış. Hastaların yalnız %15’i tanılıydı; testler %76’sında sendromu gösterdi. [[K8 C2 s. 355]]' }
    ]
  );

  VERI.sorular['kl30a-3'] = soru(
    3,
    'Obezitenin ilaç ve cerrahi tedavisi için:',
    'K8 C2 B58 · Tedavi ve bariatrik teknikler',
    [
      { t: 'Sleeve gastrektomide kilo kaybı yalnız mide hacminin kısıtlanmasına bağlıdır.', d: false, n: 'Yanlış. İştahı uyaran ghrelinin azalması da kilo kaybına katkıda bulunur. [[K8 C2 s. 359]]' },
      { t: 'Roux-en-Y gastrik baypasta perioperatif ölüm oranı kısıtlayıcı ameliyatlardan yüksektir.', d: true, n: 'Doğru. İşlem güvenli sayılsa da ölüm oranı kısıtlayıcı ameliyatlardan yüksektir. [[K8 C2 s. 359]]' },
      { t: 'Biliopankreatik diversiyonda antrum, peptik ülserasyonu önlemek için çıkarılır.', d: true, n: 'Doğru. Geniş mide kalıntısı distal bağırsağa bağlanır ve gıda alımı az kısıtlanır. [[K8 C2 s. 359]]' },
      { t: 'Bariatrik cerrahi sonrası diyabetin düzelme olasılığı, ameliyat öncesi hastalık süresi uzadıkça azalır.', d: true, n: 'Doğru. Düzelme preoperatif süreyle ters orantılıdır ve oral antidiyabetik kullananlarda daha sıktır. [[K8 C2 s. 360]]' },
      { t: 'Orlistat kullanan hastada A, D, E ve K vitaminleri takviye edilmelidir.', d: true, n: 'Doğru. Lipaz inhibisyonu yağla birlikte yağda çözünen vitaminlerin emilimini de azaltır. [[K8 C2 s. 357]]' }
    ]
  );
})();
