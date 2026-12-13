VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb06a_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const satir = (...h) => `<tr>${h.map((x) => `<td>${x}</td>`).join('')}</tr>`;
  const grup = (ad, n) => `<tr><th scope="colgroup" colspan="${n}">${ad}</th></tr>`;

  const NAV = [
    ['devre', 'Devre'],
    ['yol', 'VV, VA, V-PA'],
    ['tarih', 'Tarihçe ve kayıt'],
    ['vv', 'VV ECMO'],
    ['nakil', 'Akciğer nakli'],
    ['va', 'VA ECMO'],
    ['sonuc', 'Sağkalım ve EKPR'],
    ['kopru', 'Köprü ve etik'],
    ['skor', 'RESP ve SAVE'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/yogun/06a'] = {
    grup: 'dersler',
    eyebrow: 'Yoğun bakım · Bölüm 6 · Ders 06a · Miller ek',
    baslik: 'ECMO ilkeleri, VV/VA/V-PA endikasyonları, köprü kavramları, etik ve sağkalım skorları (RESP/SAVE)',
    lede: `ECMO iyileşme veya ileri tedavi için zaman kazandırır. ${K8('1134')} Bu ders hangi devrenin hangi organı desteklediğini, kime ve nereye varmak için başlandığını anlatır. ${K8('1134')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb06a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb06a-devre">
  <h2>Kapalı bir devre, günlerce çalışmak için</h2>
  <p class="intro">Ekstrakorporeal membran oksijenasyonu (ECMO), ağır ama geri dönebilir solunum ya da kalp yetmezliğinde dolaşımı, gaz değişimini veya ikisini birden üstlenen özel bir kalp–akciğer makinesidir. ${K8('1134')}</p>
  ${sekil('devre', 'Kan devrede nereden geçer?', `ECMO’da kan, rezervuara uğramadan kanülden pompaya, oksijenatöre ve yeniden hastaya döner. ${K8('1134–1135')}`, 'Şematik; hortum boyları ve hacimler ölçekli değildir.')}
  <p>Santrifugal pompa nonpulsatil akım üretir. ${K8('1134')} Oksijenatörde kan ile “süpürücü gaz” denen oksijen–hava karışımını membran ayırır. ${K8('1135')} Böylece kana oksijen eklenir, karbondioksit uzaklaştırılır. ${K8('1134–1135')} Ekstrakorporeal yaşam desteği (ECLS) sistemi daha doğru tanımlar, yine de yaygın ad ECMO’dur. ${K8('1134')} Mekanik dolaşım desteği (MDD) de aynı alanda kullanılan bir terimdir. ${K8('1134')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>ECMO ile ameliyathanedeki KPB devresi ${K8('1135')}</caption>
    <thead><tr><th scope="col">Özellik</th><th scope="col">ECMO</th><th scope="col">Kardiyopulmoner baypas (KPB)</th></tr></thead>
    <tbody>
      ${satir('Sistem', 'Kapalı, rezervuarsız', 'Açık, rezervuarlı')}
      ${satir('Kan girişi', 'Damar içi kanül', 'Venöz kanül ve ameliyat sahası')}
      ${satir('Hortum ve devreyi doldurma hacmi', 'Dar ve kısa hortum, küçük hacim', 'Geniş ve uzun hortum, büyük hacim')}
      ${satir('Heparin kaplama', 'Yüzeyin bir kısmı ya da tamamı', 'Olabilir de olmayabilir de')}
      ${satir('Tasarlanan süre', 'Günler, haftalar', 'Saatler')}
    </tbody></table></div>
  ${sekil('yatakbasi', 'Yatak başında ECMO’nun parçaları', `Noktalara dokunarak kanı hastadan pompaya, oksijenatöre ve geri izleyin. ${K8('1134–1135')}`)}
  <p>KPB’nin ayrıntısı <a href="#/dersler/klinik/04a">Kardiyopulmoner baypas dersindedir</a>. Akciğer naklinde ameliyat sırasında ECMO, KPB’ye göre daha az sistemik inflamatuvar yanıtla ilişkili olabilir; kanıt sınırlıdır. ${K8('1135')}</p>
  <div class="card"><h3>Pompasız ekstrakorporeal akciğer desteği, pECLA (Novalung)</h3>
    <ul>
      <li>Kanı oksijenatörden hastanın kendi arter basıncı geçirir, bu yüzden yalnız solunumu destekler. ${K8('1135')}</li>
      <li>ECMO’dan daha az antikoagülasyon ister. Akımı ve membran alanı küçük olduğundan kapasitesi, özellikle oksijenlemede, sınırlıdır. ${K8('1135')}</li>
      <li>Nakil bekleyen pulmoner hipertansiyonlu hastalarda pulmoner arter–sol atriyum arasına yerleştirilerek kullanılmıştır. Kuzey Amerika’da ECMO’dan daha az yaygındır. ${K8('1135')}</li>
    </ul></div>
</section>

<section class="wrap blk ders-sec" id="yb06a-yol">
  <h2>Kanın döndüğü yer, desteklenen organı belirler</h2>
  <p class="intro">Üç yapılanmada da kan venöz sistemden alınır. Geri verildiği yer, kalbin ve akciğerin hangi bölümünün devreden çıkacağını belirler. ${K8('1134')}</p>
  ${sekil('yol', 'VV, VA ve V-PA: dönüş kanülünü değiştirin', `VV ECMO oksijenli kanı sağ kalbe verir; dolaşımı hastanın kendi kalbi sürdürür. ${K8('1134')}`, 'Şematik; kanül yerleri ve akım dağılımı ders 06b’dedir.')}
  <div class="tbl-wrap"><table class="tbl"><caption>Hangi yapılanma neyi destekler? ${K8('1134')}</caption>
    <thead><tr><th scope="col">Tür</th><th scope="col">Dönüş yeri</th><th scope="col">Destek</th><th scope="col">Desteklemediği</th></tr></thead>
    <tbody>
      ${satir('<b>VV</b> (venovenöz)', 'Kalbin sağ tarafı', 'Akciğer', 'Sağ ve sol kalp')}
      ${satir('<b>VA</b> (venoarteriyel)', 'Arteriyel sistem', 'Akciğer ve dolaşım', '—')}
      ${satir('<b>V-PA</b> (veno-pulmoner arter)', 'Pulmoner arter', 'Sağ kalp ve akciğer', 'Sol kalp')}
    </tbody></table></div>
  <p>Kalp cerrahisi dışında ECMO’yu acilen başlatmanın en hızlı yolu periferik VA kanülasyonudur. ${K8('1134')} Hasta dengelenince elektif olarak VV gibi başka bir yapılanmaya geçilebilir. ${K8('1137')}</p>
  <ul>
    <li><b>Damar yolu.</b> Kanül bölgesi, hastanın kendi kalp ve akciğer işleviyle birlikte akımı ve gaz değişimini etkiler. ${K8('1134')} Damar komplikasyonları yaygındır; arteriyel olanlar venözlerden daha sık ve ağırdır. ${K8('1134')}</li>
    <li><b>Antikoagülasyon.</b> Plan kuruma özgüdür; devrenin heparin kaplı bölümüne, akıma ve ulaşılabilen testlere göre değişir. ${K8('1134')} Düşük akım daha çok antikoagülan gerektirir. ${K8('1134')} Kanama da pıhtılaşma da yaygındır. ${K8('1134')}</li>
    <li><b>Anestezist.</b> Kanülasyon ve dekanülasyonda, yatak başı acil işlemlerde, sedasyonda, kardiyak ilaç desteğinde ve cerrahi anestezide görev alır. ${K8('1134')} Ekokardiyografiyle kanül yerini ve kalp işlevini değerlendirir. ${K8('1134')} Yoğun bakım uzmanı olan anestezist, ileri tedaviye geçişte bakımın sürekliliğini sağlar. ${K8('1134')}</li>
  </ul>
  <p>Kanülasyon, antikoagülasyon ve ayırma <a href="#/dersler/yogun/06b">ders 06b’de</a> işlenir.</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-tarih">
  <h2>Uzun süreli desteği membran oksijenatör mümkün kıldı</h2>
  <p class="intro">İlk oksijenatörlerde oksijen kan rezervuarından kabarcıklar hâlinde geçirilirdi. Membran, solunum gazını kandan ayırarak kan hasarını azalttı ve uzun süreli desteğin yolunu açtı. ${K8('1135')}</p>
  ${sekil('oksijenator', 'Kabarcıklı ve membran oksijenatör', `Kabarcıklı tipte gaz kana doğrudan değer; şekilli elemanlar zedelenir, uzun kullanım koagülopatiyle ilişkilidir. ${K8('1135')}`, 'Şematik.')}
  <ul>
    <li><b>1953.</b> Gibbon, KPB’yi insanda ilk kez başarıyla kullandı: 18 yaşındaki hastada atriyal septal defekt onarımı. Ertesi yıl Warden ve arkadaşları ekstrakorporeal dolaşımla kalp ameliyatını bildirdi. ${K8('1135')}</li>
    <li><b>1972.</b> Hill 24 yaşındaki travma hastasında, Bartlett yenidoğan kalp cerrahisinden sonra ameliyathane dışında uzun süreli desteğin ilk başarılı raporlarını verdi. ${K8('1135')}</li>
    <li><b>1985 ve 1996.</b> Bartlett yenidoğan solunum yetmezliğinde başarı bildirdi. 1996’daki İngiliz ortak çalışması bu yararı destekledi. Aynı yıl Green, daha büyük çocuklarda benzer yarar gösterdi. ${K8('1135')}</li>
    <li><b>1989 ve 1991.</b> Michigan’da Ekstrakorporeal Yaşam Destek Örgütü (ELSO), ardından Avrupa grubu kuruldu. ELSO dünyadaki ECMO kullanımını kaydeder; eğitim ve araştırmaya öncülük eder. ${K8('1135')}</li>
  </ul>
  ${sekil('kayit', 'ELSO kaydında büyüme ve değişen hasta', `Yıllık olgu 1990’da 1644, 2017’de 10.038; bildiren merkez 83’ten 379’a çıktı. ${K8('1135')}`, `Hasta dağılımı kitaptaki grafikten yaklaşık okunmuştur. ${K8('1138')}`)}
  <p>İlk on yıllarda en sık kullanım solunum yetmezliğinde VV ECMO idi. ${K8('1135')} 1990’da olguların büyük bölümü solunum desteği alan yenidoğanlardı; son yıllarda erişkin solunum ve kalp olguları öne geçti. ${K8('1138')}</p>
  <p>Erişkin kardiyak ECMO 2006’ya kadar yavaş, sonra üssel arttı; 2015’te 2000’den fazla olgu bildirildi. Olası nedenler yenidoğan ve çocuklardaki tutarlı başarı, daha iyi pompa ve oksijenatörler ile erişkin VV deneyimidir. ${K8('1137')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-vv">
  <h2>VV ECMO: kalp çalışıyor, akciğer yetmiyor</h2>
  <p class="intro">VV ECMO yalnız solunumu destekler. ${K8('1136')} Sağ ya da sol kalp yetmezliği varsa başka bir yapılanma gerekir. ${K8('1136')}</p>
  ${sekil('esik', 'Ventilatördeki hastada VV eşikleri', `Daha az invaziv bütün tedavilere karşın FiO₂ >%90, PEEP >15 cmH₂O ve yüzüstü pozisyonda süren hipoksemi VV ECMO’yu düşündürür. ${K8('1136')}`, 'Kutu 85.1’deki değerler örnektir. Kaydırıcı aralıkları şematiktir. Tek başına eşik aşımı karar verdirmez.')}
  <div class="cols">
    <div class="card"><h3>Endikasyon</h3>
      <ul>
        <li><b>Ağır akut solunum sıkıntısı sendromu (ARDS):</b> Murray skoru (kutuda karşılaştırma işareti olmadan 2,5) veya Berlin tanımı. ${K8('1136')}</li>
        <li><b>Refrakter hipoksemi:</b> en yoğun, daha az invaziv tedaviye rağmen; ör. FiO₂ >%90, PEEP >15 cmH₂O, yüzüstü ventilasyon. ${K8('1136')}</li>
        <li><b>Refrakter hiperkarbi:</b> asidozla birlikte, ör. PaCO₂ >80 mmHg. ${K8('1136')} ${K8('1140')}</li>
        <li><b>Hasar verici basınç:</b> koruyucu tidal hacme rağmen, ör. plato basıncı >30 cmH₂O. ${K8('1136')}</li>
      </ul></div>
    <div class="card"><h3>Sık klinik tablolar ${K8('1136')}</h3>
      <ul>
        <li>Ağır viral veya bakteriyel pnömoni, aspirasyon pnömonisi</li>
        <li>Herhangi bir nedene bağlı ARDS, pulmoner kontüzyon, inhalasyon hasarı</li>
        <li>Status asmatikus, ağır hava kaçağı sendromu</li>
        <li>Hava yolu tıkanıklığı, ör. mediastinal kitle</li>
        <li>Akciğer nakli öncesi ve sonrası ${K8('1136')}</li>
      </ul></div>
  </div>
  <div class="note plain"><b>Atlas notu.</b> Kitaptaki plato basıncı birimi cmH₂O olarak düzeltilmelidir ve Berlin tanımında sınır değerler dahildir (PEEP ≥5 cmH₂O, PaO₂/FiO₂ ≤100 mmHg). Kitaptan farklı olarak ELSO’nun 2021 rehberi, iyileşme beklenmiyorsa ve destekten ayrılmak için uygulanabilir bir plan yoksa bunu VV için mutlak kontrendikasyon sayar.</div>
  <p>VV ECMO’nun en sık nedeni, çoğunlukla enfeksiyona bağlı ARDS’dir; en çok H1N1 pnömonisi incelenmiştir. ${K8('1136')} Murray skoru dört ölçüte bakar: PaO₂/FiO₂, PEEP, grafide tutulan kadran sayısı ve akciğer kompliyansı. ${K8('1136')} 2012 Berlin ölçütleri, öteki koşullar sağlandığında ARDS’yi PaO₂/FiO₂ ile hafif, orta ve ağır diye ayırır. ${K8('1136')}</p>
  <p>Ağır ARDS’de ECMO’suz mortalite yaklaşık %40’tır; bu hastalar olası adaydır. ${K8('1136')} Koruyucu ventilasyonun ayrıntısı <a href="#/dersler/yogun/04a">ders 04a’dadır</a>.</p>
  <h3>Kanıt neden tartışmalı?</h3>
  ${sekil('kanit', 'Üç çalışma, üç farklı soru', `EOLIA’da 60 günlük mortalite ECMO ile %35, geleneksel tedaviyle %46 bulundu (P = 0,09). ${K8('1136')}`, 'Noktalar K8’deki yüzdeleri gösterir. CESAR’ın yayımlanan sonucu aşağıdaki notta açıklanmıştır.')}
  <ul>
    <li><b>Zapol 1979, 90 erişkin.</b> Sonuç kötüydü ve erişkin kullanımını 20 yıldan fazla geciktirdi. Çoğunlukla VA kullanılmıştı. Hasta seçimi, antikoagülasyon, kanama ve dönemin yüksek tidal hacimli, düşük PEEP’li ventilasyonu öteki kısıtlardı. ${K8('1136')}</li>
    <li><b>CESAR, 2001–2006.</b> Kitap İngiliz çalışmasında sağkalımı ECMO kolunda %63, standart kolda %43 olarak aktarır. Yöntem ve istatistik sınırlılıkları vardı. ${K8('1136')}</li>
    <li><b>ANZ ECMO.</b> Kitap, Avustralya ve Yeni Zelanda’daki H1N1 ilişkili ARDS olgu serisinde 30 günlük sağkalımı %79 olarak bildirir. ${K8('1136')}</li>
    <li><b>EOLIA, 2018.</b> Mortalite farkı anlamlı değildi. Ancak kontrol grubunun %28’i ECMO’ya geçti ve bu hastaların mortalitesi %57 oldu. Dergi editörleri bulguların ağır ARDS’de erken ECMO’yu desteklediğini savundu. ${K8('1136')}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> Kitapta 1996 İngiliz yenidoğan çalışması için 85 yazsa da çalışmaya 185 bebek alındı. CESAR’da hasta alımı H1N1 pandemisinden önce bitti ve altıncı ayda ağır engellilik olmadan sağkalım ECMO merkezine sevk kolunda %63, standart bakım kolunda %47 idi.</div>
  <p>Akut hastalıkta veya kronik hastalığın akut alevlenmesinde iyileşme bekleniyorsa VV değerlendirilebilir. ${K8('1137')} Adayın bulunduğu hastanede ECMO veya ARDS uzmanlığı yoksa uzman merkeze sevk, ECMO uygulanmasa da sonucu iyileştirebilir. Erken başlama da birçok raporda daha iyi sonuçla ilişkilidir, ama resmen sınanmamıştır. Olası neden, koruyucu ventilasyona yer açmasıdır. ${K8('1136')}</p>
  <h3>Başlamadan önce durduran sorular</h3>
  <p>Kitapta aktarılan eski ELSO rehberinde erişkin VV ECMO için kesin kontrendikasyon belirtilmez. ${K8('1137')} Aşağıdaki durumlar kötü sonuç veya teknik güçlükle ilişkilidir. ${K8('1137')}</p>
  <ul>
    <li>7 gün veya daha uzun süren hasar verici mekanik ventilasyon ${K8('1137')}</li>
    <li>Majör farmakolojik immünsüpresyon ${K8('1137')}</li>
    <li>Yeni ya da genişleyen intrakraniyal kanama ${K8('1137')}</li>
    <li>İleri yaş: kesin sınır yok, risk yaşla artar ${K8('1137')}</li>
    <li>Vücut kitle indeksi (VKİ) 40–45’in üzerindeyse kanülasyon zorlaşabilir ve akım yetersiz kalabilir. ${K8('1137')}</li>
  </ul>
  <p>VV ECMO iyileşmeye ya da akciğer nakline köprüdür. İkisi de olası değilse başlatılması önerilmez. ${K8('1137')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-nakil">
  <h2>Akciğer naklinde ECMO: önce, sırasında, sonra</h2>
  <p class="intro">Son dönem kronik akciğer hastasında yıllar içinde oksijen gereksinimi artabilir, ardından mekanik ventilasyonun da yetmediği ani kötüleşme gelişebilir. ECMO bu noktadan nakle kadar yaşamı uzatabilir. ${K8('1137')}</p>
  ${sekil('nakil', 'Nakil yolculuğunda üç ECMO penceresi', `Nakil öncesinde VV, VA veya V-PA kullanılabilir; destek bazen aylarca sürer. ${K8('1137')}`, 'Şematik örnek. Eğri tek bir olası seyri gösterir. Her hastada greft disfonksiyonu gelişmesi veya aynı zamanda destekten ayrılma beklenmez.')}
  <ul>
    <li><b>Önce.</b> 2010 dolayındaki “uzun dönem sağkalımı azaltır” kaygısı 2018’de geçerliliğini yitirmişti. Raleigh’in 10 çalışmalık karşılaştırmasında sonuçlar ECMO gerekmeyen hastalarınkine benzerdi. ${K8('1137')}</li>
    <li><b>Sırasında.</b> Genellikle VA seçilir. Cerrahi sırasında kalbe bası, tek akciğer ventilasyonu ve yüksek pulmoner damar basıncı destek gerektirebilir. ${K8('1137')}</li>
    <li><b>Sırasında, KPB ile karşılaştırma.</b> İnflamatuvar yanıt ve primer greft disfonksiyonu (PGD) daha az bulundu. Kısa ve uzun dönem sonuçlar, hiç destek kullanılmayan hastalardan bile iyiydi. ${K8('1137')}</li>
    <li><b>Sonra.</b> PGD’de yeni akciğerler, sağ kalp, sol kalp veya bunların bileşimi için destek başlatılır ya da sürdürülür. Kitap bu grupta da çok iyi sonuçlar bildirir. ${K8('1137')}</li>
  </ul>
  <p>Naklin cerrahisi ve derlenmesi için <a href="#/dersler/klinik/06d">Akciğer nakli dersine</a> bakın.</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-va">
  <h2>VA ECMO: iki ventrikül ve akciğer birlikte</h2>
  <p class="intro">2013 ELSO rehberine göre erişkinde en sık endikasyon, iki inotrop ve önemli vazopresör gereksinimine rağmen uç organ hipoperfüzyonu süren kardiyojenik şoktur. ${K8('1138–1139')}</p>
  ${sekil('karar', 'Hangi destek? Yatak başında dört soru', `Dolaşım çökmüşse ve zaman yoksa periferik VA ECMO, görüntüleme beklenmeden yatak başında kurulabilir. ${K8('1138')}`, `Yol, kitabın endikasyon metninden derlenmiştir. ${K8('1134–1139')}`)}
  <div class="cols">
    <div class="card"><h3>Endikasyon grupları</h3>
      <ul>
        <li><b>Kardiyojenik şok:</b> en yoğun ilaç tedavisine ve gerekirse balon pompaya rağmen hipotansiyon, zayıf doku perfüzyonu. ${K8('1137')}</li>
        <li><b>Birleşik yetmezlik:</b> kardiyojenik şokla birlikte pulmoner ödem ve hipoksemi. ${K8('1137')}</li>
        <li><b>Solunum yetmezliğinde acil ECMO:</b> VV’den önce geçici adım. ${K8('1137')}</li>
      </ul></div>
    <div class="card"><h3>Sık klinik tablolar ${K8('1137')}</h3>
      <ul>
        <li>Herhangi bir nedene bağlı refrakter kardiyojenik şok</li>
        <li>KPB’den ayrılamama, uzun süreli ventrikül destek cihazına (VAD) ya da nakle köprü, ameliyat sırasında akciğer nakli</li>
        <li>Hemodinamik bozukluğa yol açan aritmiler, anafilaksi, masif pulmoner emboli</li>
        <li>Spontan dolaşımın geri dönmediği kardiyak arrest ${K8('1137')}</li>
      </ul></div>
  </div>
  <p>Şokun nedeni enfarktüs olsun olmasın miyokart yetmezliği, fulminan miyokardit, peripartum kardiyomiyopati, dekompanse kronik kalp yetmezliği, sağ kalp yetmezliği, ilaç veya toksin aşırı dozu ya da kardiyotomi olabilir. ${K8('1139')} Yetersiz kalp işleviyle invaziv kardiyoloji girişimi geçiren hastada da geçici destek sağlar. ${K8('1137')}</p>
  <h3>Perkütan sol ventrikül destek cihazı (LVAD) mı, VA ECMO mu?</h3>
  ${sekil('lvad', 'Kısa süreli LVAD ile sol ventrikül desteği', `Sağ kalp ve akciğer yeterliyse Impella veya TandemHeart gibi kısa süreli perkütan LVAD uygun olabilir. ${K8('1137–1138')}`, 'Şema Impella tipini gösterir. Giriş, kapak ve çıkış yerleri için Klinik 04g’ye bakın.')}
  <div class="tbl-wrap"><table class="tbl"><caption>Kısa süreli iki destek ${K8('1138')}</caption>
    <thead><tr><th scope="col">Soru</th><th scope="col">Perkütan LVAD</th><th scope="col">Periferik (femoral) VA ECMO</th></tr></thead>
    <tbody>
      ${satir('Neyi destekler?', 'Yalnız sol ventrikül', 'Sağ kalp, sol kalp ve akciğer')}
      ${satir('Sol ventrikülü boşaltır mı?', 'Evet; önemli üstünlüğü', 'Hayır')}
      ${satir('Ne kadar hızlı?', 'Daha yavaş', 'Daha hızlı; yatak başında, görüntülemesiz')}
      ${satir('Hasta hareket eder mi?', 'Aksiller/subklavyen yolla bir ölçüde', 'Femoral kanüller engeller; günler–haftalar sürerse asıl sorun')}
    </tbody></table></div>
  <p>Kalıcı LVAD veya nakil adayı son dönem kalp hastasının her zaman sol ventrikül desteğine gereksinimi vardır. Sağ kalp ya da akciğer de yetersizse en uygunu VA ECMO’dur. Kalp cerrahları kardiyotomi sonrası VA’ya daha yatkındır: kanülasyona alışıktırlar, merkezi kanüller bazen zaten yerindedir. ${K8('1138')}</p>
  <p>İlgili dersler: <a href="#/dersler/klinik/04d">balon pompası zamanlaması</a>, <a href="#/dersler/klinik/04e">kalıcı LVAD</a> ve <a href="#/dersler/klinik/04g">ECMO ile Impella’nın birlikte kullanımı</a>.</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Kitaba göre VA ECMO kontrendikasyonları ${K8('1139')}</caption>
    <thead><tr><th scope="col">Mutlak</th><th scope="col">Göreceli (merkeze göre değişir)</th></tr></thead>
    <tbody>${satir(
      '<ul><li>Akut intrakraniyal kanama veya masif inme</li><li>Aktif kanama</li><li>Şiddetli aort yetmezliği</li></ul>',
      '<ul><li>Antikoagülasyon kontrendikasyonu, aort diseksiyonu</li><li>İleri yaş, obezite</li><li>Aktif kanser, kronik hemodiyaliz, son dönem karaciğer hastalığı</li><li>İntihar girişimi, sosyal destek eksikliği</li></ul>')}</tbody></table></div>
  <p>İyileşme, kalıcı LVAD veya nakil olasılığı yoksa VA ECMO başlatılmamalıdır. ${K8('1139')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-sonuc">
  <h2>Sağkalımı organ, yaş ve zaman belirler</h2>
  <p class="intro">Kitabın aktardığı erişkin verilerinde taburculuğa kadar sağkalım VV ECMO’da yaklaşık %60, VA ECMO’da %40, ekstrakorporeal kardiyopulmoner resüsitasyonda (EKPR) %29’dur. ${K8('1134')} ${K8('1136–1138')}</p>
  ${sekil('sagkalim', 'Devreden ayrılan herkes taburcu olmuyor', `Erişkin kardiyak grupta hastaların %55’i ECMO’dan sağ ayrıldı, %42’si taburcu ya da transfer edildi. ${K8('1136')}`, `ELSO kaydı; kümülatif sayılar. ${K8('1136')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>ELSO uluslararası kaydı ${K8('1136')}</caption>
    <thead><tr><th scope="col">Grup</th><th scope="col">Toplam</th><th scope="col">ECMO’dan sağ ayrılan</th><th scope="col">Taburcu / transfer</th></tr></thead>
    <tbody>
      ${grup('Yenidoğan', 4)}
      ${satir('Pulmoner', '30.934', '25.990 (%84)', '22.662 (%73)')}
      ${satir('Kardiyak', '7.794', '5.063 (%64)', '3.281 (%42)')}
      ${satir('EKPR', '1.718', '1.140 (%66)', '708 (%41)')}
      ${grup('Çocuk', 4)}
      ${satir('Pulmoner', '8.820', '5.953 (%67)', '5.131 (%58)')}
      ${satir('Kardiyak', '10.462', '7.177 (%68)', '5.447 (%52)')}
      ${satir('EKPR', '3.946', '2.262 (%57)', '1.675 (%42)')}
      ${grup('Erişkin', 4)}
      ${satir('Pulmoner', '16.337', '10.857 (%66)', '9.649 (%59)')}
      ${satir('Kardiyak', '15.942', '8.865 (%55)', '6.747 (%42)')}
      ${satir('EKPR', '4.952', '1.896 (%38)', '1.443 (%29)')}
      ${satir('<b>Tümü</b>', '<b>100.905</b>', '<b>69.203 (%68)</b>', '<b>56.743 (%56)</b>')}
    </tbody></table></div>
  <ul>
    <li>Kitabın aktardığı 15 yıllık dönemde erişkin solunum desteğinde sağkalım görece sabit kaldı. ${K8('1136')} Kardiyak destekte incelenen son 10 yılda hafif artış görüldü. ${K8('1137')}</li>
    <li><b>Miyokardit:</b> yaklaşık %67. Hastalar daha gençtir ve destek muhtemelen şok ya da arrestten önce kurulmuştur. ${K8('1138')}</li>
    <li><b>Kardiyotomi sonrası:</b> taburculuk yaklaşık %30. ${K8('1138')}</li>
    <li><b>Kalıcı LVAD, nakil ya da iyileşmeye köprü:</b> 2006–2016 arasında yayımlanan kısa süreli mekanik destek çalışmalarında taburculuğa kadar sağkalım %45–66 idi. Destek süresi çok değişkendi (çeviride 47 günün üzerindeki ortalamalara değinilir). ${K8('1138')} Derlemede santral ECMO ile kalıcı LVAD’ye veya nakle ulaşanların ve sağ taburcu olanların oranı periferik ECMO’ya göre daha yüksekti. ${K8('1138')}</li>
  </ul>
  <h3>EKPR’de süre, kurumu da belirler</h3>
  <p>Hastane içi arrestte sonucu etkileyen önemli etkenlerden biri, KPR’nin başlamasından ECMO’nun başlamasına kadar geçen süredir. ${K8('1138')} Bu yüzden yöntem, hızla etkinleşen hazır bir ekibi olan kurumlarla sınırlıdır. ${K8('1137–1138')}</p>
  <p>2016 ELSO verisinde EKPR, erişkin ECMO’nun yaklaşık %15’iydi; kitap benzer kullanım bildiren merkezler için %66 oranını verir ancak karşılaştırma grubu belirsizdir. Standart KPR ile karşılaştıran çalışmalar heterojendir ve kanıt kalitesi düşüktür. ${K8('1138')} Temel uygulama <a href="#/dersler/resus/02a">KPR dersindedir</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-kopru">
  <h2>Köprünün karşı kıyısı var mı?</h2>
  <p class="intro">ECMO uzun vadeli çözüm değildir; iyileşmeye ya da organın yerini alacak bir tedaviye taşır. Varış noktası en başta veya erken dönemde konuşulmalıdır. ${K8('1134')} ${K8('1139')}</p>
  ${sekil('kopru', 'Üç köprü, bir çıkmaz', `Acil başlangıçta adaylık henüz bilinmeyebilir: bu “karara köprü”dür. ${K8('1139')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>“Köprü” olarak ECMO ${K8('1139')}</caption>
    <thead><tr><th scope="col">Köprü</th><th scope="col">Ne zaman?</th></tr></thead>
    <tbody>
      ${satir('<b>Karara</b>', 'İyileşme olasılığı ya da ileri tedavi adaylığı değerlendirilmeden acil başlanır')}
      ${satir('<b>İyileşmeye</b>', 'Yetersiz organın kurtarılabileceğine inanılır')}
      ${satir('<b>Uzun süreli ileri tedaviye</b>', 'Ventrikül destek cihazı (VAD) veya nakil için uygunluk kabul edildikten sonra başlanır')}
      ${satir('<b>Hiçbir yere</b>', 'Karara köprü olarak başlandıktan sonra iyileşme ve ileri tedavi olası görünmez')}
    </tbody></table></div>
  <p>Önceden sağlıklı genç bir hastada viral kardiyomiyopatiye bağlı şok veya viral pnömoniye bağlı refrakter solunum yetmezliği, iyileşmeye köprü örneğidir. Resüsitasyon uygulanmaması (DNAR) kararı olan son dönem hasta ani kalp yetmezliğinde büyük olasılıkla aday değildir. Hastaların çoğu bu iki uç arasındadır. ${K8('1139')}</p>
  <h3>Karar tek kişiye bırakılmaz</h3>
  <ul>
    <li><b>Ekip.</b> Birçok kurumda, özellikle hastane dışı isteklerde, ECMO’yu bilen küçük bir komite (ör. 3 kişi) ortak karar verir. ${K8('1139')}</li>
    <li><b>Aday olmayanlar.</b> Antikoagülasyon verilemeyen hasta (ör. intrakraniyal kanama) genellikle aday değildir. Kaplı devrelerle az ya da hiç antikoagülasyonsuz deneyim artmaktadır. Altta yatan hastalıkla beklenen yaşam, belirlenen süreden (ör. 6 ay–1 yıl) kısaysa kabul olası değildir. ${K8('1139')}</li>
    <li><b>Aile.</b> Tedavinin köprü niteliği baştan anlatılır. Belirsizlikte görüşme, DNAR görüşmesi gibi hastanın değerleri ve hedefleri üzerinden yürür. ${K8('1139')} Çerçevesi <a href="#/dersler/klinik/41b">ileri direktifler dersindedir</a>.</li>
    <li><b>Danışmanlık.</b> Genel mortalite solunumda %40, kalpte %60’tır. Palyatif bakım ve/veya etik komiteyi başlangıçta katmak akla yatkındır. ${K8('1139')}</li>
    <li><b>Sonlandırma.</b> Desteğin kesilmesi hızlı ölüm getirebilir. Nörolojik işlevleri korunmuş hastada bu karar herkes için sarsıcı olabilir. Aileye ve personele danışmanlık, ölümden sonraki bilgilendirme dahil, değerlidir. ${K8('1139')}</li>
  </ul>
  <p>ECMO hastayı günler, haftalar, hatta aylarca yoğun bakımda tutabilir; invaziftir, emek yoğundur ve ağır komplikasyonları vardır. Maliyet ile sınırlı erişim ayrı bir etik tartışmadır. ${K8('1139')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-skor">
  <h2>RESP ve SAVE: ECMO’dan önceki tabloyu sayıya çevirin</h2>
  <p class="intro">İki skor da ELSO kaydından, ECMO başlamadan önceki verilerle geliştirildi. Yaş, solunum desteğinin süresi ve düzeyi, diğer organların işlevi ve asidozla ilişkili veriler değerlendirilir. ${K8('1139')} Yüksek puan daha iyi sağkalımla ilişkilidir. ${K8('1139–1141')} Başlamadan önce sağkalım tahminiyle birlikte nakil veya cihaz adaylığı da değerlendirilir. ${K8('1134')} Skor genel rehberdir; kararı hastanın klinik bağlamı belirler. ${K8('1139')}</p>
  ${sekil('resp', 'RESP hesaplayıcı · VV ECMO', `Yaş, ventilasyon süresi, tanı ve ECMO öncesi bulguları seçin; toplam puan risk sınıfını verir. ${K8('1140')}`, 'Eğitim amaçlıdır; tek hastada karar aracı değildir.')}
  <div class="tbl-wrap"><table class="tbl"><caption>RESP skoru (toplam −22 ile 15) ${K8('1140')}</caption>
    <thead><tr><th scope="col">ECMO öncesi değişken</th><th scope="col">Puan</th></tr></thead>
    <tbody>
      ${satir('Yaş 18–49 / 50–59 / ≥60', '0 / −2 / −3')}
      ${satir('İmmün yetmezlik ¹', '−2')}
      ${satir('Mekanik ventilasyon <48 saat / 48 saat–7 gün / >7 gün', '3 / 1 / 0')}
      ${grup('Akut solunum tanısı (yalnız biri)', 2)}
      ${satir('Astım', '11')}
      ${satir('Aspirasyon pnömonisi', '5')}
      ${satir('Viral pnömoni; bakteriyel pnömoni; travma ve yanık', 'her biri 3')}
      ${satir('Diğer akut solunum tanıları', '1')}
      ${satir('Solunum dışı ve kronik solunum tanıları', '0')}
      ${grup('Eşlik eden durum ve tedavi', 2)}
      ${satir('Merkezi sinir sistemi (MSS) disfonksiyonu ²', '−7')}
      ${satir('Akut ilişkili akciğer dışı enfeksiyon ³', '−3')}
      ${satir('Nöromüsküler bloker kullanımı', '1')}
      ${satir('Nitrik oksit kullanımı', '−1')}
      ${satir('Bikarbonat infüzyonu', '−2')}
      ${satir('Kalp durması', '−2')}
      ${satir('PaCO₂ <75 / ≥75 mmHg', '0 / −1')}
      ${satir('Tepe inspirasyon basıncı <42 / ≥42 cmH₂O', '0 / −1')}
    </tbody></table></div>
  <p>¹ Hematolojik malignite, solid tümör, solid organ nakli, HIV veya siroz. ² Nörotravma, inme, ensefalopati, serebral emboli, nöbet ve epileptik sendrom. ³ Akciğeri tutmayan bakteriyel, viral, parazitik veya fungal enfeksiyon. ${K8('1140')}</p>
  ${sekil('save', 'SAVE hesaplayıcı · VA ECMO', `Her hesaba −6 sabit değeri eklenir. Birden çok tanı ve birden çok organ yetmezliği seçilebilir. ${K8('1141')}`, 'Eğitim amaçlıdır; tek hastada karar aracı değildir.')}
  <div class="tbl-wrap"><table class="tbl"><caption>SAVE skoru (toplam −35 ile 17) ${K8('1141')}</caption>
    <thead><tr><th scope="col">ECMO öncesi değişken</th><th scope="col">Puan</th></tr></thead>
    <tbody>
      ${grup('Kardiyojenik şok tanısı (bir veya daha fazla)', 2)}
      ${satir('Miyokardit', '3')}
      ${satir('Refrakter VT/VF', '2')}
      ${satir('Kalp veya akciğer nakli sonrası', '3')}
      ${satir('Konjenital kalp hastalığı', '−3')}
      ${satir('Diğer tanılar', '0')}
      ${grup('Hasta', 2)}
      ${satir('Yaş 18–38 / 39–52 / 53–62 / ≥63', '7 / 4 / 3 / 0')}
      ${satir('Ağırlık <65 / 65–89 / ≥90 kg ¹', '1 / 2 / 0')}
      ${grup('ECMO öncesi organ yetmezliği (bir veya daha fazla)', 2)}
      ${satir('Karaciğer yetmezliği ²', '−3')}
      ${satir('MSS disfonksiyonu ³', '−3')}
      ${satir('Akut böbrek yetmezliği ⁴', '−3')}
      ${satir('Kronik böbrek yetmezliği ⁵', '−6')}
      ${grup('Solunum ve dolaşım', 2)}
      ${satir('Entübasyon süresi ≤10 / 11–29 / ≥30 saat', '0 / −2 / −4')}
      ${satir('Tepe inspirasyon basıncı ≤20 cmH₂O', '3')}
      ${satir('ECMO öncesi kardiyak arrest', '−2')}
      ${satir('Diyastolik basınç ≥40 mmHg ⁶', '3')}
      ${satir('Nabız basıncı ≤20 mmHg ⁶', '−2')}
      ${satir('HCO₃⁻ ≤15 mmol/L ⁶', '−3')}
      ${satir('<b>Sabit değer, her hastada</b>', '<b>−6</b>')}
    </tbody></table></div>
  <p>¹ 65 kg için aşağıdaki düzeltmeye bakın. ² Bilirubin ≥33 µmol/L veya ALT veya AST >70 U/L. ³ RESP’teki tanıların aynısı. ⁴ Renal replasman tedavisi alsın almasın; ör. kreatinin >1,5 mg/dL. ⁵ 3 ay boyunca böbrek hasarı veya glomerüler filtrasyon hızı <60 mL/dk/1,73 m². ⁶ Kanülasyondan önceki 6 saatin en kötü değeri. ${K8('1141')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Puandan hastane sağkalımına ${K8('1140–1141')}</caption>
    <thead><tr><th scope="col">Risk sınıfı</th><th scope="col">RESP puanı</th><th scope="col">Sağkalım</th><th scope="col">SAVE puanı</th><th scope="col">Sağkalım</th></tr></thead>
    <tbody>
      ${satir('I', '≥6', '%92', '>5', '%75')}
      ${satir('II', '3–5', '%76', '1–5', '%58')}
      ${satir('III', '−1 ile 2', '%57', '−4 ile 0', '%42')}
      ${satir('IV', '−5 ile −2', '%33', '−9 ile −5', '%30')}
      ${satir('V', '≤−6', '%18', '≤−10', '%18')}
    </tbody></table></div>
  <div class="note plain"><b>Atlas notu.</b> Kitabın ağırlık aralıkları 65 kg’da çakışır. ELSO’nun SAVE hesaplayıcısında ilk ağırlık grubu &lt;65 kg’dır ve 65 kg ikinci grupta 2 puan alır.</div>
  <p>Her iki tablo başlığında 30 gün yazsa da sınıf yüzdeleri hastane sağkalımı olarak verilmiştir. ${K8('1140–1141')} RESP’in son satırı kitapta yeniden “IV” basılmıştır; sıraya göre V’tir. ${K8('1140')}</p>
</section>

<section class="wrap blk ders-sec" id="yb06a-p1">
  <h2>Part I · Çoklu doğru–yanlış</h2>
  <p class="intro">Her önermeyi ayrı değerlendirin.</p>
  <div data-viz="mtf" data-q="yb06a-1"></div>
  <div data-viz="mtf" data-q="yb06a-2"></div>
  <div data-viz="mtf" data-q="yb06a-3"></div>
</section>

<section class="wrap blk ders-sec" id="yb06a-p2">
  <h2>Part II · SOE 4 · Yoğun bakım ve resüsitasyon</h2>
  <div class="card soe-soru"><h3>Açılış sorusu</h3>
    <p>Örnek sınav senaryosu. Önceden sağlıklı 34 yaşındaki hasta viral pnömoniye bağlı ağır ARDS nedeniyle üç gündür ventilatörde. Nöromüsküler bloker alıyor ve yüzüstü yatırıldı. FiO₂ %95, PEEP 16 cmH₂O iken PaO₂/FiO₂ 62 mmHg; PaCO₂ 82 mmHg, tepe basıncı 38 cmH₂O. Diğer RESP değişkenleri 0 puan kabul edilsin. Çevre hastane sizden ECMO istiyor. Kararınızı nasıl verirsiniz?</p></div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><b>Endikasyon.</b> Yüzüstü pozisyona ve yüksek FiO₂ ile PEEP’e rağmen hipoksemi sürüyor ve PaCO₂ >80 mmHg. Ventilasyonun gerçekten en iyi düzeyde olduğunu doğrularım; hiperkarbi ölçütü için asidozu da ararım. ${K8('1136')}</li>
    <li><b>Organ.</b> Ekokardiyografiyle kalbi değerlendiririm. ${K8('1134')} Kalp yeterliyse VV, yalnız sağ ventrikül yetmezliği eşlik ediyorsa V-PA, dolaşım çöküyorsa VA düşünürüm. ${K8('1134')} ${K8('1136')}</li>
    <li><b>Engel.</b> İntrakraniyal kanama, ağır immünsüpresyon, en az 7 gün süren hasar verici ventilasyon ve VKİ’yi sorarım. ${K8('1137')}</li>
    <li><b>Prognoz.</b> RESP: yaş 0, ventilasyon 1, viral pnömoni 3, nöromüsküler bloker 1, PaCO₂ −1, tepe basıncı 0. Toplam 4, sınıf II, beklenen hastane sağkalımı %76. ${K8('1140')}</li>
    <li><b>Varış.</b> Amaç iyileşmeye köprüdür; gerçekleşmezse nakil adaylığını konuşurum. ${K8('1137')} ${K8('1139')}</li>
    <li><b>Ekip ve aile.</b> Kararı ECMO ekibiyle ortak veririm, köprü niteliğini aileye başta anlatırım. ${K8('1139')}</li>
    <li><b>Nakil.</b> ECMO merkezine nakil, ECMO yapılmasa bile muhtemelen yararlıdır. ${K8('1136')}</li>
  </ol>
  <div class="note"><b>Çizin / Anlatın.</b> Sağ kalp, akciğer, sol kalp ve aortayı sırayla çizin. VV, VA ve V-PA için kanın alındığı ve verildiği yeri ayrı oklarla gösterin; her devrenin desteklediği organları işaretleyin. ${K8('1134')}</div>
  <h3>Ek sorular</h3>
  <ul>
    <li>Hastada iki inotropa ve yüksek doz vazopresöre rağmen hipoperfüzyon gelişti. Yapılanmayı neden değiştirirsiniz? ${K8('1136')} ${K8('1138–1139')}</li>
    <li>Sağ kalp ve akciğer yeterliyken VA yerine perkütan LVAD’nin üstünlüğü nedir? ${K8('1138')}</li>
    <li>EOLIA neden “ECMO işe yaramıyor” diye özetlenemez? ${K8('1136')}</li>
    <li>Nörolojisi korunmuş, iyileşmesi ve nakli beklenmeyen hastada görüşmeyi nasıl yürütürsünüz? ${K8('1139')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb06a-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>ECMO rezervuarsız, kapalı ve uzun süreli bir devredir; KPB açık ve kısa sürelidir. ${K8('1135')}</li>
    <li>VV akciğeri, V-PA sağ kalp ile akciğeri, VA iki ventrikül ile akciğeri destekler. ${K8('1134')} ${K8('1138')}</li>
    <li>İyileşme ve akciğer nakli beklenmiyorsa VV önerilmez. ${K8('1137')} Kitaba göre VA’da akut intrakraniyal kanama, masif inme, aktif kanama ve şiddetli aort yetmezliği mutlak kontrendikasyondur. ${K8('1139')}</li>
    <li>Kalp cerrahisi dışındaki acillerde periferik VA en hızlı yoldur, ama sol ventrikülü boşaltmaz. ${K8('1134')} ${K8('1138')}</li>
    <li>Erişkinde taburculuğa kadar sağkalım solunum desteğinde yaklaşık %60, kardiyak destekte %40, EKPR’de %29’dur. ${K8('1134')} ${K8('1136')}</li>
    <li>Başlamadan önce varış noktasını adlandırın: karar, iyileşme ya da kalıcı tedavi. ${K8('1139')}</li>
    <li>RESP VV, SAVE VA içindir; puan yükseldikçe sağkalım artar. ${K8('1140–1141')}</li>
  </ul>
  <div data-viz="tamam" data-modul="yogun" data-bolum="06a"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/yogun/05c">← Ventilatör mekaniği, başlangıç ayarları, ayırma ve pozitif hava yolu basıncı tedavisi</a>
    <a href="#/dersler/yogun/06b">Sonraki: ECMO mekaniği, gaz değişim fizyolojisi (Harlequin, resirkülasyon), kanülasyon, antikoagülasyon (HIT) ve weaning →</a>
  </nav>
</section>`.replace(/([>\s(/])<(?=\d)/g, '$1&lt;')
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Yoğun bakım', onermeler });

  VERI.sorular['yb06a-1'] = soru(1, 'ECMO devresi ve yapılanmaları için:', 'K8 C2 B85 · Devre ve yapılanmalar', [
    { t: 'ECMO devresinde venöz kan önce açık bir rezervuarda toplanır.', d: false, n: 'ECMO kapalı, rezervuarsız bir sistemdir; açık rezervuar ameliyathanedeki KPB devresinin özelliğidir. [[K8 C2 s. 1135]]' },
    { t: 'V-PA ECMO sağ kalbi ve akciğeri destekler, sol kalbi desteklemez.', d: true, n: 'Sağ kalp yetmezliği ile solunum yetmezliğinin birlikte olduğu durumda kullanılır. [[K8 C2 s. 1134]]' },
    { t: 'VV ECMO, sol ventrikül yetmezliğine bağlı kardiyojenik şokta sistemik dolaşımı destekler.', d: false, n: 'VV yalnız solunumu destekler; sağ veya sol kalp yetmezliğinde başka bir yapılanma gerekir. [[K8 C2 s. 1136]]' },
    { t: 'Pompasız ekstrakorporeal akciğer desteğinde (pECLA) kanı oksijenatörden hastanın arter basıncı geçirir.', d: true, n: 'Pompa yoktur; bu nedenle yalnız solunumu destekler. [[K8 C2 s. 1135]]' },
    { t: 'ECMO’da düşük akımlarda antikoagülan gereksinimi azalır.', d: false, n: 'Tersine, daha düşük akımlar daha fazla antikoagülan gerektirir. [[K8 C2 s. 1134]]' }
  ]);

  VERI.sorular['yb06a-2'] = soru(2, 'Miller’ın 9. baskısına göre erişkinde ECMO endikasyonları, kontrendikasyonları ve sonuçları için:', 'K8 C2 B85 · Endikasyon ve sonuç', [
    { t: 'Şiddetli aort yetmezliği VA ECMO için mutlak kontrendikasyondur.', d: true, n: 'Akut intrakraniyal kanama, masif inme ve aktif kanama da mutlak kontrendikasyonlardır. [[K8 C2 s. 1139]]' },
    { t: 'İyileşme ve akciğer nakli olasılığı yoksa VV ECMO başlatılması önerilmez.', d: true, n: 'VV ECMO, iyileşmeye veya akciğer nakline köprüdür. [[K8 C2 s. 1137]]' },
    { t: 'Periferik VA ECMO, perkütan LVAD’den farklı olarak sol ventrikülü boşaltır.', d: false, n: 'Sol ventrikül dekompresyonu perkütan LVAD’nin üstünlüğüdür; VA ECMO’da bu özellik yoktur. [[K8 C2 s. 1138]]' },
    { t: 'Miyokarditte VA ECMO ile sağkalım, diğer kardiyak endikasyonlardakinden yüksektir.', d: true, n: 'Yaklaşık %67’dir; hastaların daha genç olması ve desteğin erken kurulması olası nedenlerdir. [[K8 C2 s. 1138]]' },
    { t: 'EOLIA’da kontrol grubundan ECMO’ya geçen hasta olmamıştır.', d: false, n: 'Kontrol grubunun %28’i ECMO’ya geçti; bu hastalarda mortalite %57 idi. [[K8 C2 s. 1136]]' }
  ]);

  VERI.sorular['yb06a-3'] = soru(3, 'Köprü kavramı, etik ve sağkalım skorları için:', 'K8 C2 B85 · Köprü, RESP ve SAVE', [
    { t: 'SAVE skoru VV ECMO öncesinde solunum yetmezliği için geliştirilmiştir.', d: false, n: 'SAVE kardiyak yetmezlikte VA ECMO içindir; VV için RESP kullanılır. [[K8 C2 s. 1140–1141]]' },
    { t: 'RESP skorunda merkezi sinir sistemi disfonksiyonu toplamı 7 puan artırır.', d: false, n: 'Puan −7’dir; toplamı düşürür ve daha kötü sağkalımı gösterir. [[K8 C2 s. 1140]]' },
    { t: 'SAVE toplamının −10 veya daha düşük olması, %50’nin üzerinde hastane sağkalımı öngörür.', d: false, n: 'Bu aralık sınıf V’tir; hastane sağkalımı %18’dir. [[K8 C2 s. 1141]]' },
    { t: 'İleri tedavi adaylığı değerlendirilmeden acil başlanan ECMO “karara köprü” olarak adlandırılır.', d: true, n: 'İyileşme olasılığı veya adaylık, destek altında değerlendirilir. [[K8 C2 s. 1139]]' },
    { t: 'Kanülasyon kararını yalnız işlemi yapacak cerrahın vermesi önerilir.', d: false, n: 'Karar, ECMO’yu bilen küçük bir ekip tarafından ortak verilmelidir. [[K8 C2 s. 1139]]' }
  ]);
})();
