VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl37a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (basliklar, satirlar) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${basliklar.map((b) => `<th>${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map((s) => s.length === 1
      ? `<tr><th colspan="${basliklar.length}">${s[0]}</th></tr>`
      : `<tr>${s.map((h, i) => (i ? `<td>${h}</td>` : `<th scope="row">${h}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['benzersiz', 'Neden ayrı bir alan?'],
    ['gecis', 'Geçiş dolaşımı'],
    ['miyokard', 'Yenidoğan miyokardı'],
    ['prematur', 'Prematüre bebek'],
    ['sinif', 'Fizyolojik sınıflama'],
    ['sant', 'Şantlar'],
    ['karisim', 'Karışım lezyonları'],
    ['obstruktif', 'Obstrüksiyon ve yetersizlik'],
    ['kronik', 'Kronik sonuçlar'],
    ['sendrom', 'Sendromlar'],
    ['cerrahi', 'Cerrahi ve zamanlama'],
    ['evre', 'Norwood–Glenn–Fontan'],
    ['perfuzyon', 'Ark onarımında perfüzyon'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/37a'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 37 · Ders 37a · Miller ek',
    baslik: 'Pediatrik kalp fizyolojisi, konjenital kalp hastalıkları, sendromlar ve evreli tek ventrikül palyasyonu (Norwood–Glenn–Fontan)',
    lede: `Konjenital kalp kusurları dört fizyolojik grupta incelenir. ${K8(899)} Grubu tanıyan anestezist ilacın, ventilasyonun ve sıvının dolaşımı hangi yöne iteceğini öngörür. ${K8(903)}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl37a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl37a-benzersiz">
  <h2>Pediatrik kardiyak anestezi neden ayrı bir alandır?</h2>
  <p class="intro">Çocuk kalp cerrahisi erişkininkinden dört yönden ayrılır: olgunlaşmakta olan organlar, farklı patofizyoloji, çok çeşitli onarımlar ve özel kardiyopulmoner baypas (KPB) teknikleri. ${K8(900)}</p>
  ${sekil('devre', 'Aynı devre, küçük hasta', `Şematik; kaynak devre hacmi için sayı vermez. ${K8(902)}`)}
  <p>Pompa hazırlık (prime) hacminin kan hacmine oranı küçük çocukta çok daha yüksektir; hemodilüsyon da bu yüzden daha derindir. ${K8(902)} Kan elemanları vücut yüzeyine göre daha geniş, endotelsiz bir devre yüzeyine değer ve enflamatuar yanıt artar. ${K8(902)}</p>
  <ul>
    <li><b>Fizyolojik uçlar.</b> Karmaşık onarımlarda 18 °C’ye soğutma, hücre dışı sıvı hacminin %50’sini aşan hacimle akut hemodilüsyon ve 1 saate kadar total dolaşım arresti gerekebilir. ${K8(900)} Düşük perfüzyon basıncı ve geniş aralıkta değişen pompa akımı bunlara eklenir. ${K8(899)} Özel teknikler arasında serebral bölgesel ve üç bölge perfüzyonu da vardır. ${K8(900)}</li>
    <li><b>Olgunlaşma.</b> Doğumda dolaşım, miyokard kompliyansı, damar yatakları ve β-reseptörler değişir. ${K8(900)} Solunum katsayısı, kapanma kapasitesi ve göğüs kafesi kompliyansı; beyin büyümesi, serebral kan akımı ve otonom düzenleme; glomerüler filtrasyon ve kreatinin klirensi; karaciğer kan akımı ve mikrozomal enzimler de gelişmektedir. ${K8(900)}</li>
    <li><b>Hastalık ve büyüme.</b> Gelişen organlar daha iyi kompanse eder ve iyileşir. ${K8(902)} Buna karşın konjenital kalp hastalığı (KKH) beden, beyin, miyokard ve akciğer gelişiminde bazen kalıcı zarar bırakır. ${K8(902)} Bebek immünolojik olarak da olgunlaşmamıştır. ${K8(900)}</li>
    <li><b>Küçük boyut.</b> Hava yolları, venler ve arterler küçüktür. ${K8(902)} Ultrason en küçük hastada bile arter kateterini kolaylaştırır ve cut-down gereksinimini azaltır. ${K8(902)}</li>
    <li><b>Basınç izlemi.</b> Pulmoner arter kateteri nadiren kullanılır: yerleştirmek zordur ve defekt varken pulmoner akım sistemik atımı yansıtmayabilir. ${K8(902)} Basınç ve vazoaktif ilaç için transtorasik kateter cerrahi alandan konabilir. ${K8(902)}</li>
    <li><b>Onarımın denetimi.</b> Onarım ve kalp işlevi pediatrik problu transözofageal ekokardiyografide renkli Dopplerle değerlendirilir. ${K8(902)}</li>
    <li><b>Cerrahi.</b> İşlemler çeşitlidir; kalp içi ve sağ ventrikül girişimleri sıktır. ${K8(900)} Erken bebeklikte onarım, derin hipotermi ve dolaşım arresti yaygındır. ${K8(900)}</li>
  </ul>
  <p>Sonucun ana belirleyicileri onarımın kalitesi, KPB ve postoperatif bakımdır; anestezist, cerrah, kardiyolog, yoğun bakım uzmanı, hemşire ve perfüzyonist birlikte çalışır. ${K8(900)} Preoperatif değerlendirme, KPB ve KPB’den ayırma sonraki derslerdedir: <a href="#/dersler/klinik/37b">37b</a>, <a href="#/dersler/klinik/37c">37c</a>, <a href="#/dersler/klinik/37d">37d</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-gecis">
  <h2>Geçiş dolaşımı: tehlike ya da yaşam hattı</h2>
  <p class="intro">Doğumda foramen ovale ve duktus arteriyozus işlevsel olarak kapanır. ${K8(900)} Sağdan sola şantın sürmesi ağır hipoksemiye yol açabilir. ${K8(900)} Bazı kalp kusurlarında ise duktusun açık kalması yaşamsaldır. ${K8(900)} Şant yönünü pulmoner damar direnci (PVD) ve sistemik damar direnci (SVD) etkiler. ${K8(902)}</p>
  ${sekil('gecis', 'Pulmoner ve sistemik damar dirençlerini değiştirin: iki kapı ne zaman sağdan sola döner?', `Şematik; göstergeler görelidir. SaA ve SoA sağ ve sol atriyumu, SaV ve SoV sağ ve sol ventrikülü gösterir. Foramen ovale için sağdan sola akım, sağ ventrikül kompliyansının azaldığı varsayımına dayanır. Atrezi örneğinde atriyal geçiş şematiktir. ${K8(902)}`)}
  <p>Normal fetal dolaşım ve doğumda şantların kapanması fizyoloji dersindedir: <a href="#/dersler/fizyoloji/83">Fetal fizyoloji</a>. Plasentadan gelen kanın bir bölümü umbilikal ven ve duktus venozus üzerinden inferior vena kavaya ulaşır. ${K8(901)} Fetüste sağ atriyuma dönen kan, sıvı dolu akciğeri iki yoldan atlar: foramen ovaleden sol atriyuma, sağ ventrikülden duktusla sistemik dolaşıma. ${K8(900)} İki umbilikal arter kanı plasentaya geri taşır. ${K8(901)}</p>
  <div class="cols">
    <div class="card">
      <h3>PVD iki aşamada düşer</h3>
      <ul>
        <li><b>İlk büyük düşüş:</b> akciğerin genişlemesi ve uterustakinden yüksek PaO<sub>2</sub>’nin vazodilatör etkisi. ${K8(902)}</li>
        <li><b>Sonraki 2 ay:</b> pulmoner arteriyollerdeki düz kas tabakasının gerilemesi. ${K8(902)} Pulmoner arter basıncı da birlikte düşer. ${K8(902)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Geri dönüş nasıl başlar?</h3>
      <ul>
        <li>Hipoksemi ve asidoz gibi akut stresler pulmoner arter basıncını ve PVD’yi yükseltir. ${K8(902)}</li>
        <li>Sağ ventrikül hipertansiyonu ventrikülün kompliyansını düşürürse <b>foramen ovalede</b> sağdan sola şant oluşabilir. ${K8(902)}</li>
        <li>PVD, SVD’yi aşarsa <b>duktusta</b> sağdan sola şant gelişir. ${K8(902)} İkisi de hipoksemiyi ağırlaştırır, doku oksijen sunumunu kısıtlar. ${K8(902)}</li>
      </ul>
    </div>
  </div>
  <p>Süren geçiş dolaşımı ciddi hipoksemi, asidoz ve hemodinamik instabilite yapabilir. ${K8(900)} Pulmoner atrezide ise tablo terstir: kollateral yoksa pulmoner akımın ana kaynağı duktustur ve kapanması hipoksemi ve ölüm demektir. ${K8(900)} <b>Prostaglandin E1</b> duktusu açık tutar. ${K8(900)} İlaçlar ve ventilasyon stratejisi bu dolaşımı yönlendirip stabiliteyi artırabilir. ${K8(900)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-miyokard">
  <h2>Yenidoğan miyokardı: dar rezerv, hıza ve kalsiyuma bağımlılık</h2>
  <p class="intro">Yenidoğanın istirahat miyokard performansı erişkin ve büyük çocuktan yüksek olabilir. ${K8(901)} Ventrikül yüksek tonusla çalışır; stres karşısında kullanacağı rezerv azdır. ${K8(901)}</p>
  ${sekil('dolum', 'Dolum basıncını artırın: atım hacmi nerede durur?', `Eğrilerin biçimi ve erişkin eğrisi şematiktir; 1–7 ve 7–10 mm Hg sınırları kaynaktandır. ${K8(901)}`)}
  <ul>
    <li><b>Ön yük.</b> Artırmak 1–7 mm Hg dolum basıncında işe yarar. ${K8(901)} Sol dolum basıncı 7–10 mm Hg’yi geçince atım hacmi çok az artar. ${K8(901)}</li>
    <li><b>Kalp hızı.</b> Bu basınçlardan sonra debi öncelikle kalp hızına, daha az ölçüde ön yüke bağlıdır. ${K8(901)} Klinik yansıması: <a href="#/dersler/klinik/19a">Pediatrik gelişim</a>.</li>
    <li><b>Reseptör ve katekolamin.</b> Kitap istirahatte yüksek katekolamin düzeyi ve azalmış adrenerjik reseptör sayısı bildirir. ${K8(901)} Kutu 78.1’de gelişimle ilgili olarak β, ana metinde sayı azalmasıyla ilgili olarak α reseptörleri anılır. ${K8('900–901')} Beta blokaja duyarlılık fazladır; dobutamin ve izoproterenol performansı yalnız hafif artırır. ${K8(901)}</li>
    <li><b>Mekanik.</b> Etkin kasılma kütlesi, ventrikül kompliyansı ve atım işi sınırlıdır. ${K8(901)}</li>
    <li><b>Kalsiyum.</b> Taşıma sistemi olgunlaşmamıştır; kalp hücre dışı kalsiyuma erişkinden daha bağımlıdır. ${K8(901)} Atım hacmi için normal, hatta yüksek iyonize kalsiyum gerekebilir. ${K8(901)} Erişkin kalp cerrahisinde ise iskemi ve reperfüzyon hasarı kaygısıyla kalsiyumdan uzak durulur. ${K8(901)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37a-prematur">
  <h2>KKH’li prematüre bebek</h2>
  <p class="intro">Prematürede kalp hastalığı, rezervi en dar organlara eklenir. ${K8('902–903')} Kardiyovasküler malformasyon term bebeğe göre iki kat sıktır; patent duktus arteriyozus (PDA) ve atriyal septal defekt (ASD) dışında KKH’li altı bebekten biri erken doğar. ${K8('902–903')}</p>
  ${sekil('prematur', 'Prematürede hangi organ nerede zorlanır?', `Eğitim mankeninde organların izdüşümleri gösterilmiştir. ${K8('902–903')}`)}
  ${tablo(['K8’deki örnek gruplar', 'Gebelik haftası', 'Ağırlık'], [
    ['Düşük doğum ağırlığı', '31–34', `1–1,5 kg ${K8(902)}`],
    ['Çok düşük doğum ağırlığı', '26–30', `600 g–1 kg ${K8(902)}`],
    ['Aşırı düşük doğum ağırlığı', '&lt; 26', `400–600 g ${K8(902)}`]
  ])}
  <p>Tablodaki aralıkları tanı sınırı olarak kullanmayın. ${K8('902–903')} Kitap bir sonraki sayfada “çok düşük doğum ağırlığı” için &lt; 1,5 kg sınırını kullanır. ${K8(903)}</p>
  <ul>
    <li><b>Akciğer.</b> Küçük hava yolları tıkanır, direnç ve solunum işi artar, bebek çabuk yorulur. ${K8(902)} Surfaktan eksikliği kompliyansı düşürür; intrapulmoner şant ve ventilasyon–perfüzyon uyumsuzluğu oluşur. ${K8(902)} Mekanik ventilasyon hava yolunu açık tutar, alveol kollapsını önler ve akciğer hacmini korur. ${K8(902)} Barotravma ve oksidatif hasara karşı düşük tepe inspiratuar basınç ve yeterli oksijenasyonu sağlayan en düşük oksijen oranı seçilir. ${K8(902)}</li>
    <li><b>Apne.</b> Santral ya da obstrüktiftir; anestezikler, ani oksijenasyon veya akciğer mekaniği değişikliği, beyin kanaması ve hipotermi tetikler. ${K8(902)} Postoperatif 48 saate kadar sürebilir. ${K8(902)} Risk gebelik yaşı, anemi ve cerrahi türüyle ilişkilidir. ${K8(902)} Kitabın sıraladığı seçenekler arasında aneminin düzeltilmesi (hematokrit &gt; %30), sürekli apne ve satürasyon izlemi ve intravenöz kafein bulunur. ${K8(902)} Yaş eşikleri: <a href="#/dersler/klinik/19d">Yenidoğan cerrahi acilleri</a>.</li>
    <li><b>Kalp.</b> Kasılma yetersiz, diyastolik işlev zayıftır; hücre içi kalsiyum değişikliğine duyarlıdır. ${K8(902)} Debi esas olarak hıza bağlıdır. ${K8(902)}</li>
    <li><b>Hacim.</b> Kan hacmi azdır, otoregülasyon zayıftır. ${K8(902)} Kan kaybı, öteki hipovolemi belirtilerinden önce serebral ve koroner perfüzyonu bozar; aşırı sıvı da iyi tolere edilmez. ${K8(902)}</li>
    <li><b>PDA.</b> Soldan sağa şant ve kalp yetmezliği pulmoner yüklenme yapar. ${K8(902)} Düzeltilmezse intimal hipertrofiyle pulmoner hipertansiyon gelişir. ${K8(902)}</li>
    <li><b>Isı.</b> Kahverengi yağ azdır, titremesiz ısı üretimi zayıftır. ${K8(902)} Salonu ve bütün intravenöz sıvıları ısıtın, gazları ısıtıp nemlendirin, transportta kuvöz kullanın. ${K8(902)}</li>
    <li><b>Glukoz.</b> Hem hipoglisemi hem de hiperglisemi gelişebilir. ${K8(902)} Sık ölçün; parenteral glukozu perioperatif dönemde sürdürün. ${K8(902)}</li>
    <li><b>Göz ve beyin.</b> Yüksek oksijen retinopatiye katkıda bulunur; intraventriküler kanama riski vardır. ${K8('902–903')} Hemodinami ve satürasyonu dalgalandırmayın. ${K8('902–903')}</li>
    <li><b>İlaç.</b> Olgunlaşmamış organlar etkiyi ve süreyi artırır; dikkatle titre edin. ${K8(903)}</li>
  </ul>
  <p>Fallot tetralojisi (TOF), pulmoner stenoz, ventriküler septal defektli (VSD) pulmoner atrezi, tam atriyoventriküler (AV) septal defekt, büyük VSD (koarktasyonlu ya da değil) ve aort darlığı prematürede daha sıktır. ${K8(903)} TOF, tam AV septal defekt, hipoplastik sol kalp, pulmoner stenoz ve büyük VSD’de bebek gebelik yaşına göre de daha sık küçüktür. ${K8(903)}</p>
  <p>1,5 kg’ın altında kateterizasyon, girişim ve tam onarım başarıyla yapılabilir; ama morbidite ve mortalite artar. ${K8(903)} Kompleks tek ventrikülde palyatif cerrahi geçiren düşük ağırlıklı yenidoğanda mortalite riski yüksektir. ${K8(903)} Girişimsel kateterizasyonun ek riski damar yolu, aritmi ve solunum yetmezliğinden gelir. ${K8(903)}</p>
  <p><b>Hedefler:</b> öglisemi, normotermi, sıvı–elektrolit dengesi; oksijen sunumu için yaşa uygun kan basıncı, yeterli damar içi hacim ve hematokrit. ${K8(903)} Her asidozun nedenini arayın ve agresif düzeltin. ${K8(903)} İzlem yeri olabildiğince pediatrik kardiyak yoğun bakımdır. ${K8(903)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-sinif">
  <h2>Dört lezyon grubu, üç yük</h2>
  <p class="intro">Anestezi planını lezyonun fizyolojisi ve önceki onarımların etkileri belirler. ${K8('899, 903')} Kalıntı darlık, ventrikül yetmezliği, aritmi ve pulmoner hipertansiyon özellikle aranır. ${K8(899)} Her lezyon grubu hacim yükü, basınç yükü ya da hipoksemiden en az birini oluşturur; miyokard yetmezliği veya pulmoner damar hastalığı gelişebilir. ${K8(903)}</p>
  ${sekil('lezyon', 'Grubu seçin: ventrikül hangi yükü taşır?', `Şematik; yük göstergeleri nitelikseldir. ${K8('903–905')}`)}
  ${tablo(['Grup', 'Örnekler', 'Pulmoner kan akımı', 'Sonuç'], [
    ['Soldan sağa şant', 'VSD, ASD, PDA, AV kanal', `Artar ${K8('903–904')}`, `Hacim yüklü ventrikül; konjestif kalp yetmezliği (KKY) ${K8(903)}`],
    ['Sağdan sola şant', 'TOF, pulmoner atrezi/VSD, Eisenmenger', `Azalır ${K8(904)}`, `Basınç yüklü ventrikül; siyanoz, hipoksemi ${K8(903)}`],
    ['Karışım', 'Transpozisyon/VSD, triküspit atrezi, venöz dönüş anomalisi, tek ventrikül', `Değişken; dirençlere ve çıkım obstrüksiyonuna bağlı ${K8(904)}`, `Hacim ya da basınç yükü değişir; genellikle siyanotik ${K8(903)}`],
    ['Obstrüktif', 'Kesintili aortik ark, kritik aort ve pulmoner stenoz, hipoplastik sol kalp sendromu (HLHS), aort koarktasyonu, mitral stenoz', `Kaynak tabloda boş ${K8(903)}`, `Ventrikül disfonksiyonu, basınç yüklü ventrikül, duktusa bağımlılık ${K8(903)}`],
    ['Regürjitan', 'Ebstein anomalisi; ikincil nedenler', `Kaynak tabloda boş ${K8(903)}`, `Hacim yüklü ventrikül; KKY ${K8(903)}`]
  ])}
  <p>Beş defekt, yani komplike olmayan VSD, ASD, PDA ile pulmoner stenoz ve koarktasyon, bütün KKH’nin %60’ıdır. ${K8(905)} Kalan %40’ın çoğunu karışım lezyonları, komplike obstrüksiyonlar ve sağdan sola şantlar oluşturur; bunlarda morbidite ve mortalite belirgin yüksektir. ${K8(905)}</p>
  <p>İzole bir kalp kusurunda bile çoğunlukla tüm kardiyopulmoner sistem etkilenir. ${K8(903)} Miyokard değişiklikleri ventrikülü intraoperatif iskemi ve yetmezliğe açık bırakır. ${K8(903)} Lezyonların anatomisi ve anestezi hedefleri: <a href="#/dersler/klinik/03g">Konjenital kalp hastalıkları</a>.</p>
  <div class="note plain"><b>Atlas notu.</b> Kitabın Tablo 78.1’i sağdan sola şantta pulmoner akımı “↑”, karışım lezyonlarında “genellikle ↓” gösterir; oklar metinle çelişiyor. ${K8('903–904')} Aynı bölümün metni sağdan sola şantta akımın azaldığını, çıkım yolu açık karışım lezyonunda tipik olarak aşırı arttığını söyler. ${K8('903–904')}</div>
</section>

<section class="wrap blk ders-sec" id="kl37a-sant">
  <h2>Şantlar: yön, büyüklük ve kapatılınca olanlar</h2>
  <p class="intro">ASD ve VSD kalp içi, PDA kalp dışı şantlardır. ${K8(904)} Şantın yönünü iki taraftaki dirençler ve açıklığın boyutu belirler; atriyumda ventrikül kompliyansı ve AV kapak işlevi de rol oynar. ${K8(904)} Restriktif olmayan VSD ve PDA’da asıl belirleyici PVD–SVD farkıdır. ${K8(904)}</p>
  ${sekil('popoff', 'VSD kapatılınca sol ventrikülün yükü', `Şematik. Sütunlar göreli atım hacmini ve duvar gerilimini gösterir. Erken yetmezlik nadirdir. ${K8(904)}`)}
  <div class="cols">
    <div class="card">
      <h3>Soldan sağa: PVD &lt; SVD</h3>
      <p>Büyük şant ve düşük PVD üç sorun doğurur: ${K8(904)}</p>
      <ol>
        <li>Pulmoner konjesyon. ${K8(904)}</li>
        <li>Hacim yükü nedeniyle artan sol ventrikül işi. ${K8(904)}</li>
        <li>Aşırı akımla giderek yükselen PVD. ${K8(904)}</li>
      </ol>
      <p>Ventrikül genişler, diyastolik kompliyans düşer, venöz yatak dolar ve erken KKY belirir. ${K8(904)} Bebek debisini sınırlı artırabildiği için geniş şant sistemik perfüzyonu da bozabilir. ${K8(904)}</p>
    </div>
    <div class="card">
      <h3>Sağdan sola: pulmoner damar veya sağ ventrikül çıkım direnci &gt; SVD</h3>
      <p>Engel pulmoner damarlarda ya da sağ ventrikül çıkımındadır. ${K8(904)} İki sorun vardır: ${K8(904)}</p>
      <ol>
        <li>Azalan pulmoner akım: hipoksemi ve siyanoz. ${K8(904)}</li>
        <li>Sağ ventrikül ejeksiyonuna artan empedans: sonunda disfonksiyon ve yetmezlik. ${K8(904)}</li>
      </ol>
      <p>Saf PVD yüksekliği yenidoğanın persistan pulmoner hipertansiyonunda ve Eisenmenger’de görülür. ${K8(904)} Daha sık olanı düşük PVD ile proksimal çıkım obstrüksiyonudur; klasik örnek TOF’tur. ${K8(904)}</p>
    </div>
  </div>
  <p>Sağdan sola şantta sistemik perfüzyon, hipoksemi doku oksijen sunumunu bozacak kadar ağırlaşmadıkça genellikle normaldir. ${K8(904)} İzole basınç yükü, hacim yükünün tersine, ventrikülü genellikle ancak yıllar içinde yetmezliğe götürür. ${K8(904)}</p>
  <p><b>VSD kapatıldıktan sonra.</b> Hemodinamik açıdan önemli VSD’de sol ventrikülün atım hacmi gereksinimi genellikle hemen azalır. ${K8(904)} Nadiren, akciğere giden düşük dirençli kaçış (“pop-off”) ortadan kalkınca genişlemiş ventrikül yalnız SVD’ye karşı çalışır; duvar gerilimi birden artar ve yetmezlik erken postoperatif dönemde kötüleşebilir. ${K8(904)}</p>
  <p><b>Onarılmazsa.</b> PVD giderek yükselir; arteriyol değişiklikleri geri dönüşsüz pulmoner vasküler obstrüktif hastalığa varabilir. ${K8(904)} Erken dönemde medial kasın gerilemesi gecikir, intimal değişiklikler başlar. ${K8(902)} Şantın tersine dönmesi: <a href="#/dersler/klinik/03g">Eisenmenger</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-karisim">
  <h2>Karışım lezyonları: paralel dolaşım</h2>
  <p class="intro">Siyanotik KKH’nin en büyük grubudur. ${K8(904)} Karışım o kadar fazladır ki sistemik ve pulmoner arter satürasyonları birbirine yaklaşır; dolaşımlar seri değil paralel çalışır. ${K8(904)}</p>
  ${sekil('paralel', 'Tek ventrikülde akım paylaşımı', `Şematik model; kaynak Q̇p/Q̇s ya da satürasyon için hedef sayı vermez. ${K8(904)}`)}
  <p>Pulmoner akımın sistemik akıma oranı (Q̇p/Q̇s) şantın boyutuna değil, tümüyle damar dirençlerine ya da çıkım obstrüksiyonuna bağlıdır. ${K8(904)}</p>
  ${tablo(['Durum', 'Akım nereye gider?', 'Sonuç'], [
    ['Çıkım açık, SVD &gt; PVD (tipik)', 'Akciğere', `Aşırı pulmoner akım, ventrikül hacim yükü, zamanla artan PVD ${K8(904)}`],
    ['Çıkım açık, PVD &gt; SVD', 'Sistemik dolaşıma', `Pulmoner akım belirgin azalır, hipoksemi; HLHS gibi duktal lezyonlarda epizodik olabilir ${K8(904)}`],
    ['Sol ventrikül çıkım obstrüksiyonu', 'Akciğere', `Sistemik perfüzyon bozulabilir ${K8(904)}`],
    ['Sağ ventrikül çıkım obstrüksiyonu', 'Obstrüksiyona göre', `Dengeli akımdan çok azalmış pulmoner akıma kadar değişir ${K8(904)}`]
  ])}
  <p>Tipik örnekler: trunkus arteriyozus, tek ventrikül, total pulmoner venöz dönüş anomalisi, büyük VSD’li pulmoner atrezi ve tek atriyum. ${K8(904)} Çift çıkışlı sağ ventrikül de çıkımı açıksa aynı kurala uyar. ${K8(904)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-obstruktif">
  <h2>Obstrüktif ve regürjitan lezyonlar; duktusa bağımlılık</h2>
  <p class="intro">Kritik obstrüksiyonda duktus, kapalı tarafın yerine geçer. ${K8('904–905')} Sol obstrüksiyonda vücudu, sağ obstrüksiyonda akciğeri besler. ${K8('904–905')}</p>
  ${sekil('duktus', 'Duktus hangi yatağı besliyor?', `Şema aort atrezili HLHS ve intakt septumlu pulmoner atrezi örneklerini gösterir. EKG temsili olup ektopi sıklığını göstermez. ${K8(905)}`)}
  ${tablo(['', 'Kritik sol kalp obstrüksiyonu', 'Kritik sağ kalp obstrüksiyonu'], [
    ['Duktusa bağımlı lezyonlar', `Aort koarktasyonu, kesintili aortik ark, HLHS, kritik aort stenozu ${K8(904)}`, `Pulmoner atrezi, kritik pulmoner stenoz, ağır subpulmonik stenoz + VSD, triküspit atrezi + pulmoner stenoz ${K8(904)}`],
    ['Duktustan akım', `Sağ ventrikülden aorta, desatüre kan ${K8(905)}`, `Aortadan pulmoner artere ${K8(905)}`],
    ['Ventrikül', `İleri sol ventrikül yetmezliği ${K8(905)}`, `Sağ ventrikül disfonksiyonu ${K8(905)}`],
    ['Perfüzyon', `Sistemik hipotansiyon; aort atrezisinde koronerler inen aortadan retrograd dolar, perfüzyonları bozulur, ventriküler ektopi artar ${K8(905)}`, `Pulmoner akım azalır ${K8(905)}`],
    ['Ortak bulgu', `Sistemik hipoksemi ${K8(905)}`, `Sistemik hipoksemi ${K8(905)}`]
  ])}
  <p>Ağır lezyonda obstrüksiyonun gerisindeki ventrikül basınç yükü altında, küçük ya da ileri derecede işlevsizdir. ${K8(905)} Uç örnekler aort atrezisi (HLHS) ve intakt septumlu pulmoner atrezidir: hipoplastik ventrikül dolaşıma katılmaz. ${K8(905)} Bunları karışım fizyolojisi baskın tek ventrikül olarak yönetmek daha anlamlıdır. ${K8(905)}</p>
  <p>Hafif–orta aort stenozu, pulmoner stenoz ve koarktasyonda kompansasyon gelişir; çocuk sıklıkla yıllarca asemptomatik kalır. ${K8(905)}</p>
  <p><b>Regürjitan kapaklar</b> primer defekt olarak nadirdir. ${K8(905)} Yenidoğanda ortaya çıkan tek saf örnek triküspit kapağın Ebstein malformasyonudur. ${K8(905)} Yetersizlik daha çok inkomplet veya parsiyel AV kanal, trunkus arteriyozus ve pulmoner kapaksız TOF’a eşlik eder. ${K8(905)} Hacim yükü ventrikülü dilatasyona ve yetmezliğe götürür. ${K8(905)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-kronik">
  <h2>Kronik sonuçlar: ventrikül yükün biçimini alır</h2>
  <p class="intro">Tam düzeltme nadirdir. ${K8(905)} Onarımların çoğu palyatiftir. ${K8(905)} Kalıntıların çoğu klinik açıdan önemsizdir. ${K8(905)} Kalıntı ve sekeller yaşam boyu ventrikülü, iletim sistemini, merkezi sinir sistemini ve pulmoner akımı etkileyebilir; her yeni anestezide aranıp plana yansıtılmalıdır. ${K8(905)}</p>
  ${sekil('remodel', 'Basınç yükü kalınlaştırır, hacim yükü genişletir', `30 adolesan ve erişkinin kateterizasyon ve ekokardiyografi verisi (ortalama ± kaynaktaki yayılım; * P = 0,01). ${K8(906)}`)}
  ${tablo(['Sol ventrikül', 'Normal', 'Basınç yükü', 'Hacim yükü'], [
    ['Basınç, sistolik', '117 ± 7', '220* ± 6', `139 ± 7 ${K8(906)}`],
    ['Basınç, diyastol sonu', '10 ± 1', '23* ± 3', `24* ± 2 ${K8(906)}`],
    ['Duvar kalınlığı (h)', '0,8 ± 0,1', '1,5* ± 0,1', `1,1* ± 0,1 ${K8(906)}`],
    ['Yarıçap (r)', '2,4 ± 0,1', '2,8 ± 0,2', `3,3* ± 0,1 ${K8(906)}`],
    ['h/r', '0,34 ± 0,02', '0,58* ± 0,05', `0,34 ± 0,02 ${K8(906)}`],
    ['Pik sistolik duvar gerilimi', '151 ± 14', '161 ± 24', `175 ± 7 ${K8(906)}`],
    ['Diyastol sonu duvar gerilimi', '17 ± 2', '23 ± 3', `41* ± 3 ${K8(906)}`]
  ])}
  <div class="note plain"><b>Atlas notu.</b> Kitabın şekil altyazısı duvar kalınlığını “mm” verir. ${K8(906)} Sayılar cm ile daha uyumlu görünse de birim doğrulanamadığından h ve r basılı değerleriyle, dönüşüm yapılmadan gösterilmiştir. ${K8(906)}</div>
  <p>Yeniden biçimlenme uterusta başlar. ${K8(905)} Duvar stresi miyosit hiperplazisi ve hipertrofisi yapar, kütle artar; değişen geometri sistolü ve diyastolü bozar. ${K8(905)} TOF’ta sağ ventrikül hipertrofisi ile çok küçük bir sol ventrikül, aort stenozunda ağır sol ventrikül hipertrofisi ile sağa kaymış septum görülür. ${K8(905)}</p>
  <ul>
    <li><b>Hangisi daha zararlı?</b> Basınç yükündeki kompansasyon, özellikle diyastolde, hacim yükündekinden daha az bozukluk yapar. ${K8(906)} Yenidoğanda tedavi gerektirmeyen izole obstrüksiyonlarda KKY bu yüzden geç gelir. ${K8(906)}</li>
    <li><b>Opere TOF.</b> Pulmoner yetersizliğin hacim yükü, kalıntı stenozun basınç yükünden daha sık kronik sağ ventrikül yetmezliğiyle ilişkilidir. ${K8(906)} En kötü birleşim, dilate ve hacim yüklü ventriküle basınç yükünün eklenmesidir: örneğin pulmoner yetersizlik ve pulmoner arter dal stenozu. ${K8(906)}</li>
    <li><b>Basınç yükü de masum değildir.</b> Kronik ya da ağırsa hipertrofik miyokard yetersiz beslenir; iskemi ve fibroblast çoğalması yapı ve işlevi kalıcı bozar. ${K8(906)}</li>
    <li><b>Kaynaklar.</b> İstirahat ve egzersizdeki ventrikül bozukluğu kronik yüklenmeden, yineleyen iskemiden ve cerrahi kalıntılardan (ventrikülotomi, değişmiş koroner kaynağı, yetersiz miyokard koruması) doğar. ${K8(906)}</li>
    <li><b>Kronik hipoksemi.</b> Kan akımı kalp, beyin ve böbreğe yönelir; splanknik yatak, cilt, kas ve kemik daha az alır. ${K8(906)} Solunum işi artar. ${K8(906)} Eritrositoz ve pıhtılaşma: <a href="#/dersler/klinik/03g">Kronik hipoksemi</a>.</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37a-sendrom">
  <h2>Sendromlar: hava yolu, ritim ve kalp birlikte sorgulanır</h2>
  <p class="intro">Sendrom adı üç soruyu başlatır: hava yolu zor mu, aritmi riski var mı, hangi kalp lezyonu beklenir? ${K8(907)} Eşlik eden sendrom uzun dönem sonucu da etkiler. ${K8(906)}</p>
  ${sekil('havayolu', 'Üç anatomik özellik hava yolunu nasıl zorlaştırır?', `Resimler özelliği gösterir; tek bir sendromun portresi değildir. ${K8(907)}`)}
  ${tablo(['Hava yolu sorunu olan sendrom', 'Kalp lezyonu', 'Hava yolu'], [
    ['CHARGE', 'VSD, ASD, PDA, TOF', `Mikrognati; zor hava yolu olasılığı ${K8(907)}`],
    ['Edwards (trizomi 18)', 'VSD, ASD, PDA', `Mikrognati, küçük ağız; zor entübasyon ${K8(907)}`],
    ['DiGeorge (22q11.2 mikrodelesyonu)', 'Aortik ark, konotrunkal', `Kısa trakea; endobronşiyal entübasyona eğilim ${K8(907)}`],
    ['Goldenhar', 'VSD, PDA, TOF, koarktasyon', `Maksilla ve mandibula hipoplazisi, servikal vertebra anomalileri; zor entübasyon ${K8(907)}`],
    ['Hurler (mukopolisakkaridoz tip 1)', 'Çoklu kapak hastalığı, koroner arter hastalığı, kardiyomiyopati', `Makroglossi, kısa boyun; aşırı zor entübasyon ${K8(907)}`],
    ['Noonan', 'Pulmoner stenoz (PS), ASD, kardiyomiyopati', `Kısa perdeli boyun, mikrognati görülebilir (aşağıdaki düzeltmeye bakın); zor entübasyon ${K8(907)}`],
    ['Turner (monozomi X)', 'Sol ventrikül çıkım obstrüksiyonu, aort stenozu, HLHS, koarktasyon', `Mikrognati, perdeli boyun; zor entübasyon ${K8(907)}`],
    ['VATER birlikteliği', 'VSD, TOF, ASD, PDA', `Potansiyel zor entübasyon ${K8(907)}`]
  ])}
  ${tablo(['Aritmi riski olan durum', 'Beklenen ritim sorunu'], [
    ['Uzun QT sendromu', `Torsades de pointes, ani kardiyak ölüm ${K8(907)}`],
    ['Brugada sendromu', `Ventriküler taşikardi/fibrilasyon, ani kardiyak ölüm ${K8(907)}`],
    ['Aritmojenik sağ ventrikül displazisi', `Ventriküler taşikardi, ani kardiyak ölüm ${K8(907)}`],
    ['Katekolaminerjik polimorfik ventriküler taşikardi', `Polimorfik ventriküler taşikardi, ani kardiyak ölüm ${K8(907)}`],
    ['Wolff–Parkinson–White sendromu', `Supraventriküler taşikardi ${K8(907)}`],
    ['Maternal lupus', `Yenidoğanda konjenital komplet kalp bloğu ${K8(907)}`]
  ])}
  ${tablo(['Kromozom hastalığı', 'Değişiklik', 'Kalp lezyonu'], [
    ['Down', 'Trizomi 21', `VSD, ASD, komplet AV kanal ${K8(907)}`],
    ['Edwards', 'Trizomi 18', `VSD, ASD, PDA ${K8(907)}`],
    ['Patau', 'Trizomi 13', `VSD, PDA, ASD ${K8(907)}`],
    ['Turner', 'Monozomi X', `Sol ventrikül çıkım obstrüksiyonu, aort stenozu, HLHS, koarktasyon ${K8(907)}`],
    ['3p ve 8p', 'Delesyon 3p, 8p', `Komplet AV kanal ${K8(907)}`],
    ['Cri du chat', '5p delesyonu (aşağıdaki düzeltmeye bakın)', `Değişken ${K8(907)}`],
    ['9p', 'Delesyon 9p', `VSD, PDA, PS ${K8(907)}`],
    ['Williams', '7q11 mikrodelesyonu', `Supravalvüler aort ve pulmoner stenoz, pulmoner dal stenozu ${K8(907)}`],
    ['Miller–Dieker', '17p13.3 mikrodelesyonu', `TOF, VSD, PS ${K8(907)}`],
    ['Smith–Magenis', 'Kitapta belirtilmemiş', `Kitapta belirtilmemiş ${K8(907)}`]
  ])}
  <p><b>CHARGE</b>: kolobom, kalp, koanal atrezi, büyüme geriliği, genital ve kulak anomalileri. <b>VATER</b>: vertebra defektleri, imperfore anüs, trakeoözofageal fistül, radyal ve renal displazi. ${K8(907)}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitabın tablosu cri du chat için 4p delesyonu, Noonan için makrognati yazar. ${K8(907)} Cri du chat’te 5p delesyonu vardır, Noonan’da ise mikrognati görülebilir. ${K8(907)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37a-cerrahi">
  <h2>Cerrahi: düzelt ya da yönlendir, ama doğru zamanda</h2>
  <p class="intro">Anatomik eksiklikler tam onarımı sınırlayabilir. ${K8(906)} Bu durumda genellikle palyasyon seçilir. ${K8(906)} Zamanı tıbbi gereklilik, yaş, anatomi ve ekibin deneyimi belirler. ${K8(906)}</p>
  ${sekil('zamanlama', 'PVD düşerken cerrahi penceresi', `PVD eğrisi ve pencerelerin genişliği şematiktir; “ilk birkaç hafta” ve “birkaç hafta veya ay” kaynaktandır. ${K8('902, 906')}`)}
  <ul>
    <li><b>Yenidoğan döneminde:</b> duktusa bağımlı defektler (pulmoner atrezi, HLHS, kesintili aortik ark, kritik aort ve pulmoner stenoz). ${K8(906)}</li>
    <li><b>İlk birkaç haftada:</b> büyük arterlerin transpozisyonunda arteriyel switch. ${K8(906)} Yüksek PVD sol ventrikül sistolik basıncını yüksek tutar; ventrikül işlevi daha iyi korunabilir. ${K8(906)}</li>
    <li><b>PVD düştükten sonra:</b> TOF ve AV kanal defekti birkaç hafta veya ay beklenirse postoperatif fizyoloji daha stabil olabilir. ${K8(906)}</li>
    <li><b>Gecikmiş onarımın düşünülebileceği durumlar:</b> anormal koroner dallanmalı ya da çoklu VSD’li TOF; VSD ve ağır sol ventrikül çıkım obstrüksiyonu olan transpozisyon. ${K8(907)}</li>
  </ul>
  <div class="cols">
    <div class="card">
      <h3>Beş cerrahi hedef</h3>
      <ol>
        <li>Sistemik ve pulmoner dolaşımı fizyolojik olarak ayırmak. ${K8(906)}</li>
        <li>Çıkım obstrüksiyonunu gidermek. ${K8(906)}</li>
        <li>Ventrikül kütlesini ve işlevini korumak ya da geri kazandırmak. ${K8(906)}</li>
        <li>Yaşam beklentisini normalleştirmek. ${K8(906)}</li>
        <li>Yaşam kalitesini korumak. ${K8(906)}</li>
      </ol>
    </div>
    <div class="card">
      <h3>Palyasyonun üç yolu</h3>
      <ul>
        <li><b>Pulmoner akımı artır:</b> Blalock–Taussig, santral ve Glenn şantları; pulmoner çıkım rekonstrüksiyonu; VSD’nin genişletilmesi. ${K8(906)}</li>
        <li><b>Pulmoner akımı azalt:</b> pulmoner arter bantlaması, PDA ligasyonu. ${K8(906)}</li>
        <li><b>Karışımı artır:</b> atriyal septostomi (balon, cerrahi, Blalock–Hanlon). ${K8(906)}</li>
      </ul>
    </div>
  </div>
  <p>Kitabın palyasyon örneklerinde eksik veya hipoplastik olabilen yapılar şunlardır: pulmoner atrezide sağ ventrikül ve pulmoner arter, triküspit atrezisinde sağ ventrikül ve triküspit kapak, HLHS’de aort atrezisiyle hipoplastik sol ventrikül, mitral atrezide sol ventrikül, tek ventrikülde iki ventrikülden biri. ${K8(906)}</p>
  ${tablo(['Defekt', 'K8’de palyatif', 'K8’de tam onarım'], [
    ['TOF', '—', `VSD kapatma ve sağ ventrikül çıkım yolu yaması ${K8(908)}`],
    ['TOF ve pulmoner atrezi veya sağ koroner arter anomalisi', `Şant ve Rastelli tabloda birlikte listelenir. ${K8(908)} Satır eşleşmesi belirsizdir. ${K8(908)}`, '—'],
    ['HLHS', `Norwood I / nakil ${K8(908)}`, '—'],
    ['Büyük arter transpozisyonu', `Koroner anatomi sorunluysa atriyal switch (Senning) ${K8(908)}`, `Arteriyel switch ${K8(908)}`],
    ['Triküspit atrezi; pulmoner atrezi (VSD’li ya da intakt septumlu)', `Şant, ardından Fontan ${K8(908)}`, '—'],
    ['Tek ventrikül', `Pulmoner arterler normalse bant, küçükse şant; ardından Fontan ${K8(908)}`, '—'],
    ['Kritik aort stenozu', '—', `Aortik valvotomi ${K8(908)}`],
    ['Kesintili aortik ark', '—', `Uç uca anastomoz, ters subklavyan flep ya da tüp greft ${K8(908)}`],
    ['Total pulmoner venöz dönüş anomalisi', '—', `Pulmoner venlerin sol atriyuma bağlanması ${K8(908)}`],
    ['Trunkus arteriyozus', '—', `Sağ ventrikül–pulmoner arter (SaV–PA) kondüiti ve VSD kapatma ${K8(908)}`],
    ['AV kanal', '—', `Kapak kleftlerinin onarımı, ASD’nin yamayla kapatılması, kapakların yamaya asılması ${K8(908)}`]
  ])}
  <p>Kitap bebeklikte onarım eğilimini vurgular. ${K8(907)} Amaç uzun medikal tedavinin ve yinelenen palyasyonların yükünü azaltmaktır. ${K8(907)} Erken düzeltme ventrikül yüklenmesini, siyanozu ve pulmoner damar hastalığını azaltmalıdır; bebek organının plastisitesi de koruma sağlayabilir. ${K8(908)}</p>
  <p><b>Uzun dönem dersleri.</b> Transpozisyonda Mustard’dan sonra sağ ventrikül yetmezliği görülmesi arteriyel switch’i geliştirdi. ${K8(908)} TOF’ta kalıcı pulmoner yetersizliği önlemek için transatriyal–transpulmoner yaklaşımla kapak korunabilir. ${K8(908)} Yetersizlik gelişirse erken pulmoner homogreft bir seçenektir. ${K8(908)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-evre">
  <h2>Norwood–Glenn–Fontan: paralelden seriye</h2>
  <p class="intro">HLHS’de sağ ventrikül başlangıçta hem vücudu hem akciğeri paralel olarak besler. ${K8('904–905')} Evreli palyasyon ventrikülü vücuda bırakır, venöz dönüşü adım adım doğrudan akciğere bağlar. ${K8('908–909')}</p>
  ${sekil('evre', 'Üç evrede kanın yolu', `Şema akım yönlerini gösterir. V, tek işlevsel ventriküldür. Kaynak evreler için yaş, basınç ya da satürasyon vermez. ${K8('908–909')}`)}
  <p>Evrelerin anatomisi ile Glenn ve Fontan’daki basınç koşulları <a href="#/dersler/klinik/03g">Konjenital kalp hastalıkları</a> dersindedir. Miller’ın eklediği, sonucu değiştiren ayrıntılardır:</p>
  ${tablo(['Evre', 'Pulmoner akımın kaynağı', 'Sonucu etkileyen nokta'], [
    ['1. Norwood', 'Modifiye Blalock–Taussig şantı (mBTS) ya da SaV–PA kondüiti', `Ark rekonstrüksiyonu ve koroner perfüzyon ${K8(908)}`],
    ['2. Superior kavopulmoner anastomoz (Glenn)', 'Superior vena kava', `Fontan’ı evreleyen ara basamak ${K8(909)}`],
    ['3. Fontan’ın tamamlanması', 'Sistemik venöz dönüş', `Sağ ve sol atriyum arasında fenestrasyon; en azından ilk yıllarda modifiye ultrafiltrasyon (MUF) ${K8(909)}`]
  ])}
  <h3>Evre 1: şant mı, kondüit mi?</h3>
  ${sekil('stage1', 'mBTS ve SaV–PA kondüiti', `Norwood sonrası anatomi; görünümler şant kaynağını karşılaştırır. ${K8(908)}`)}
  <ul>
    <li><b>mBTS</b> sistemik arterden pulmoner artere uzanır. ${K8(908)} Kan diyastolde de akciğere kaçar. ${K8(908)}</li>
    <li><b>SaV–PA kondüiti</b> bu diyastolik kaçışı kaldırır. ${K8(908)} Diyastolik basınç yükselir, miyokardın işi azalır, miyokard perfüzyonu iyileşebilir. ${K8(908)}</li>
    <li><b>Sonuç.</b> Pediatric Heart Network’ün 2008’de tamamlanan randomize çalışmasında kondüit grubunda erken dönemde sağkalım daha iyiydi. ${K8(908)} Uzun dönemde bu fark gösterilemedi. ${K8(908)}</li>
    <li><b>Bedeli.</b> Tek ventriküllü kalpte sağ ventrikülotominin uzun dönem etkisi bilinmez. ${K8(908)}</li>
  </ul>
  <h3>Fontan’ın sınırı ve geleceği</h3>
  <p>Triküspit atrezisi için tasarlanan Fontan bugün HLHS dahil çeşitli tek ventriküllü kalplerde kullanılır. ${K8(909)} İnoperabl sayılan kompleks defektlere yayılması başlangıçta morbidite ve mortaliteyi artırdı. ${K8(909)} Evreleme, fenestrasyon ve MUF bu eğilimi tersine çevirdi. ${K8(909)}</p>
  <p>İlerleyen yaşta <b>dirençli aritmi, tek ventrikül yetmezliği, protein kaybettiren enteropati ve plastik bronşit</b> görülebilir. ${K8(909)} Bu erişkinlerin çoğu pediatrik–erişkin ortak programda izlenir ve yoğun multidisipliner takip gerektirir. ${K8(909)} Daha küçük miyokard kesileri ve hassas dikişlerle ventrikül disfonksiyonu, aritmi ve rezidüel obstrüksiyonun azalması beklenir. ${K8(909)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-perfuzyon">
  <h2>Ark onarımında beyin ve organ perfüzyonu</h2>
  <p class="intro">Üç bölge perfüzyonu beyni, kalbi ve alt gövdeyi ayrı ayrı besler. ${K8(908)}</p>
  ${sekil('ucbolge', 'Üç bölge perfüzyonu: kanüller ve beslenen alan', `Akım hızları ve satürasyon izi şematiktir. Müdahaleler için zorunlu bir sıra gösterilmez. ${K8(908)}`)}
  <ul>
    <li><b>Üç yol.</b> Beyin innominat arter kanülünden sürekli, koronerler ve distal torasik aort doğrudan beslenir. ${K8(908)}</li>
    <li><b>Teknik.</b> Ark distalden proksimale, normotermide onarılır. ${K8(908)} Kuramsal olarak koroner ve splenik iskemi süreleri kısalır; kardiyak disfonksiyon, abdominal organ hasarı ve hipoterminin hematolojik etkisi azalır. ${K8(908)}</li>
    <li><b>Neden beyin?</b> KKH’li hastada serebral kan akımı ameliyattan önce de azalabilir; düşük değer periventriküler lökomalaziyle ilişkilidir. ${K8(908)}</li>
    <li><b>İzlem.</b> Bazı merkezler bölgesel düşük akımlı serebral perfüzyon sırasında bölgesel serebral oksijen satürasyon indeksini ve transkraniyal Dopplerle akım hızını rutin ölçer. ${K8(908)}</li>
  </ul>
  <div class="card">
    <h3>Serebral satürasyon veya kan akımı azalırsa</h3>
    <p>Kitap %20’den fazla düşüşten söz eder. ${K8(908)} Çevirideki “alt sınır” ifadesi referans değeri netleştirmediği için bu oran tek başına tedavi eşiği olarak kullanılamaz. ${K8(908)} Kitapta anlatılan girişimler şunlardır: ${K8(908)}</p>
    <ul>
      <li>Ortalama perfüzyon basıncını artırmak. ${K8(908)}</li>
      <li>Eritrosit transfüzyonu yapmak. ${K8(908)}</li>
      <li>PaCO<sub>2</sub>’yi üst sınırda tutarak serebral vazodilatasyon sağlamak. ${K8(908)}</li>
    </ul>
  </div>
  <p>Küçük hastada karmaşık onarım yine de genellikle 18 °C’de derin hipotermik KPB ve total dolaşım arresti gerektirir; organlara etkileri <a href="#/dersler/klinik/37c">37c</a>’de anlatılır. ${K8(909)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Yenidoğan fizyolojisi, lezyon grupları ve evreli palyasyon üzerine üç soru; her önermeyi ayrı değerlendirin.</p>
  <div data-viz="mtf" data-q="kl37a-1"></div>
  <div data-viz="mtf" data-q="kl37a-2"></div>
  <div data-viz="mtf" data-q="kl37a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl37a-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Aort atrezili hipoplastik sol kalp sendromu olan bir yenidoğan evre 1 (Norwood) ameliyatına hazırlanıyor. ${K8('905, 908')} Bu bebeğin dolaşımını, neyin onu bozabileceğini ve ameliyatın bu dolaşımı nasıl değiştireceğini anlatın.</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><b>Sınıflama.</b> Duktusa bağımlı, sol kalpte obstrüksiyon yapan lezyon; pratikte karışım fizyolojili tek ventrikül. ${K8(905)} Sol ventrikül dolaşıma katkı vermez. ${K8(905)}</li>
    <li><b>Akım yolu.</b> Sağ ventrikül duktustan aorta desatüre kan gönderir; koronerler retrograd dolar. ${K8(905)} Duktusu açık tutmak için prostaglandin E1 kullanılabilir. ${K8(900)}</li>
    <li><b>Denge.</b> İki dolaşım paraleldir. ${K8(904)} PVD düşerse akciğer akımı artar, hacim yükü gelişir ve sistemik perfüzyon bozulabilir; PVD yükselirse hipoksemi derinleşir. ${K8(904)} İlaç ve ventilasyonu bu dengeye göre seçerim. ${K8(900)}</li>
    <li><b>Yenidoğan kalbi.</b> Debi kalp hızına bağlıdır; 7–10 mm Hg’nin üzerinde hacim az yarar sağlar. ${K8(901)} İyonize kalsiyumu izlerim. ${K8(901)} Etkin atım hacmi için normal, bazen yüksek düzey gerekebilir. ${K8(901)}</li>
    <li><b>Evre 1.</b> Ark yeniden kurulur; pulmoner akım mBTS ya da SaV–PA kondüitinden gelir. ${K8(908)} Kondüit diyastolik kaçışı önler ve koroner perfüzyonu korur; ventrikülotominin uzun dönem etkisi bilinmez. ${K8(908)}</li>
    <li><b>Beyin.</b> Bölgesel ya da üç bölge perfüzyonu planlanabilir. ${K8(908)} Serebral satürasyon veya akım belirgin azalırsa ortalama perfüzyon basıncını artırmayı, eritrosit transfüzyonunu ve PaCO<sub>2</sub>’yi üst sınırda tutmayı değerlendiririm. ${K8(908)}</li>
    <li><b>Yol haritası.</b> Sonraki evreler superior kavopulmoner anastomoz ve Fontan’dır. ${K8(909)} Fenestrasyon bir seçenektir. ${K8(909)} Aileyle aritmi, ventrikül yetmezliği, protein kaybettiren enteropati ve plastik bronşit riskini konuşurum. ${K8(909)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Önce tek ventrikülden çıkan iki paralel halka çizin: akciğer ve vücut. ${K8('904, 909')} Kollara PVD ve SVD yazıp okları kalınlaştırarak iki bozulma yönünü gösterin. ${K8('904, 909')} Yanına seri Fontan halkasını çizin: ventrikül → vücut → venler → akciğer → atriyum. ${K8('904, 909')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Foramen ovalede ve duktusta sağdan sola şantı başlatan olaylar nasıl ayrılır? ${K8(902)} (2) VSD kapatıldıktan sonra ventrikül neden kötüleşebilir? ${K8(904)} (3) Transpozisyonda arteriyel switch neden ilk haftalarda yapılır? ${K8(906)} (4) Opere TOF’ta hangi yük birleşimi en tehlikelidir? ${K8(906)} (5) DiGeorge’lu bebekte tüpün yeri neden ayrı özen ister? ${K8(907)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37a-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>Hipoksemi ve asidoz PVD’yi yükseltir; foramen ovale ve duktus sağdan sola dönebilir. ${K8(902)} Prostaglandin E1 duktusu açık tutabilir. ${K8(900)}</li>
    <li>Yenidoğanda dolum basıncı 7–10 mm Hg’yi aşınca debi öncelikle kalp hızına bağlıdır; kalp hücre dışı kalsiyuma bağımlıdır. ${K8(901)}</li>
    <li>Dört grup (şant, karışım, obstrüksiyon, yetersizlik) üç yük üretir: hacim, basınç, hipoksemi. ${K8(903)}</li>
    <li>Karışım lezyonunda Q̇p/Q̇s’yi şant boyutu değil direnç ya da çıkım obstrüksiyonu belirler. ${K8(904)}</li>
    <li>Basınç yükünde h/r 0,34’ten 0,58’e çıkar; hacim yükünde h/r değişmez, diyastol sonu duvar gerilimi 17’den 41’e yükselir. ${K8(906)}</li>
    <li>Hurler’de entübasyon aşırı zordur; DiGeorge’da kısa trakea endobronşiyal entübasyona yol açabilir. ${K8(907)}</li>
    <li>SaV–PA kondüiti diyastolik kaçışı önler; çalışmada mBTS’ye göre erken sağkalım avantajı uzun dönemde gösterilemedi. ${K8(908)}</li>
    <li>Evreleme, atriyal fenestrasyon ve MUF Fontan sonuçlarını iyileştirdi; geç sorunlar aritmi, ventrikül yetmezliği, protein kaybettiren enteropati ve plastik bronşittir. ${K8(909)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="37a"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/36e">← Pediatrik gövde, baş–boyun blokları ve IVRA</a>
    <a href="#/dersler/klinik/37b">Sonraki: Preoperatif değerlendirme, TÖE/NIRS monitörizasyonu ve ilaç farmakokinetiği →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler: onermeler.map(([t, d, n]) => ({ t, d, n })) };
  }

  VERI.sorular['kl37a-1'] = soru(1, 'Yenidoğan ve prematürede kalp–dolaşım fizyolojisi hakkında aşağıdakilerden hangileri doğrudur?', 'K8 C2 B78 · Gelişimsel fizyoloji', [
    ['Yenidoğanda sol dolum basıncını 10 mm Hg’nin üzerine çıkarmak atım hacmini belirgin artırır.', false, 'Yanlış. Ön yük artışı 1–7 mm Hg aralığında etkilidir; 7–10 mm Hg aşılınca atım hacmi çok az artar [[K8 C2 s. 901]].'],
    ['Yenidoğan miyokardı hücre dışı kalsiyuma erişkin miyokardından daha bağımlıdır.', true, 'Doğru. Kalsiyum taşıma sistemi az gelişmiştir; normal, hatta yüksek iyonize kalsiyum gerekebilir [[K8 C2 s. 901]].'],
    ['Doğumu izleyen 2 ayda PVD’nin daha da düşmesi pulmoner arteriyollerdeki düz kasın gerilemesine bağlıdır.', true, 'Doğru. İlk büyük düşüş ise akciğerin genişlemesi ve artan PaO₂’dendir [[K8 C2 s. 902]].'],
    ['Yenidoğanda dobutamin kalp performansında belirgin artış sağlar.', false, 'Yanlış. İstirahat tonusu yüksek, rezerv azdır; dobutamin ve izoproterenol yalnız hafif artış yapar [[K8 C2 s. 901]].'],
    ['Prematürede anesteziden sonra apne atakları 48 saate kadar sürebilir.', true, 'Doğru. Aneminin düzeltilmesi, sürekli izlem ve intravenöz kafein seçeneklerdir [[K8 C2 s. 902]].']
  ]);

  VERI.sorular['kl37a-2'] = soru(2, 'Konjenital kalp lezyonlarının fizyolojisi hakkında aşağıdakilerden hangileri doğrudur?', 'K8 C2 B78 · Fizyolojik sınıflama', [
    ['Aort atrezili hipoplastik sol kalpte duktus, sağ ventrikülden gelen desatüre kanla sistemik dolaşımı besler.', true, 'Doğru. Aort atrezisinde koronerler inen aortadan retrograd akımla dolar [[K8 C2 s. 905]].'],
    ['Karışım lezyonlarında Q̇p/Q̇s başlıca şantın boyutuna bağlıdır.', false, 'Yanlış. Şant boyutundan bağımsızdır; damar direnci ya da çıkım yolu obstrüksiyonu belirler [[K8 C2 s. 904]].'],
    ['Kritik pulmoner stenozda duktusun kapanması sistemik akımı keser, pulmoner akımı etkilemez.', false, 'Yanlış. Bu lezyonda duktus pulmoner akımı sağlar [[K8 C2 s. 904–905]].'],
    ['Basınç yükünde sol ventrikül duvar kalınlığının yarıçapa oranı (h/r) normale göre artar.', true, 'Doğru. Oran 0,34’ten 0,58’e çıkar ve pik sistolik duvar gerilimi normal sınırda kalır [[K8 C2 s. 906]].'],
    ['Regürjitan kapak hastalıkları primer konjenital kalp defektlerinin en sık grubudur.', false, 'Yanlış. Primer defekt olarak nadirdir; yenidoğanda ortaya çıkan tek saf örnek Ebstein malformasyonudur [[K8 C2 s. 905]].']
  ]);

  VERI.sorular['kl37a-3'] = soru(3, 'Sendromlar, cerrahi zamanlama ve evreli palyasyon hakkında aşağıdakilerden hangileri doğrudur?', 'K8 C2 B78 · Sendromlar ve cerrahi', [
    ['DiGeorge sekansında kısa trakea endobronşiyal entübasyona yatkınlık yaratır.', true, 'Doğru. Kalp lezyonları aortik ark ve konotrunkal bölgededir [[K8 C2 s. 907]].'],
    ['Transpozisyonda arteriyel switch yaşamın ilk birkaç haftasında yapılırsa sol ventrikül işlevi daha iyi korunabilir.', true, 'Doğru. Bu dönemde yüksek PVD sol ventrikül sistolik basıncını yüksek tutar [[K8 C2 s. 906]].'],
    ['Evre 1 Norwood’da SaV–PA kondüiti, mBTS’ye göre diyastolde akciğere daha çok kan kaçırır.', false, 'Yanlış. Kondüit diyastolik kaçışı kaldırır; diyastolik basınç yükselir ve miyokard perfüzyonu iyileşir [[K8 C2 s. 908]].'],
    ['Protein kaybettiren enteropati ve plastik bronşit Fontan sonrası geç komplikasyonlardandır.', true, 'Doğru. Dirençli aritmi ve tek ventrikül yetmezliği de görülür [[K8 C2 s. 909]].'],
    ['Pulmoner arter bantlaması, pulmoner kan akımını azaltan palyatif bir girişimdir.', true, 'Doğru. PDA ligasyonu da aynı gruptadır; Blalock–Taussig ve Glenn şantları ise akımı artırır [[K8 C2 s. 906]].']
  ]);
})();
