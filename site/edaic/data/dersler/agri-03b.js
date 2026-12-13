VERI.sorular = VERI.sorular || {};
VERI.sorular['ag03b-1'] = {
  no: 1, kok: 'Epidural infüzyon ve güvenlik', kagit: 'Paper B · Ağrı', kaynak: '[[K8 C2 s. 1065–1067]]',
  onermeler: [
    { t: 'Kalıcı motor blokta değerlendirme için önce iki saat beklenir.', d: false, n: 'Çoğu blok yaklaşık iki saatte çözülse de kalıcı veya artan blok hemen araştırılır. [[K8 C2 s. 1066]]' },
    { t: 'Torakotomi için T4–8 önerilen kateter aralığıdır.', d: true, n: 'Tablo 81.5 toraks girişimlerini bu aralıkla eşleştirir. [[K8 C2 s. 1065]]' },
    { t: 'Epidural ropivakain %0,2 ve fentanil 5 µg/mL içeren genel HKEA örneğinde kilit 20 dk’dır.', d: true, n: 'Bu satırda bazal hız 5 mL/sa ve kilit süresi 20 dk’dır. [[K8 C2 s. 1067]]' },
    { t: 'Nöroaksiyel opioid kaşıntısının temel nedeni periferik histamin salınımıdır.', d: false, n: 'Merkezi mekanizmalar üzerinde durulur ve periferik histamin salınımı sorumlu tutulmaz. [[K8 C2 s. 1066]]' },
    { t: 'Nöroaksiyel opioid sonrası nalokson infüzyonu gerekebilir.', d: true, n: 'Naloksonun klinik etkisi solunum depresyonundan daha kısa sürebilir. [[K8 C2 s. 1067]]' }
  ]
};
VERI.sorular['ag03b-2'] = {
  no: 2, kok: 'Opioid toleransı ve dönüşüm', kagit: 'Paper B · Ağrı', kaynak: '[[K8 C2 s. 1071–1073]]',
  onermeler: [
    { t: 'Bir haftadır düzenli oral morfin 60 mg/gün kullanımı kitapta verilen tolerans ölçütünü karşılar.', d: true, n: 'Bu miktar oral morfin için aktarılan alt sınırdır. [[K8 C2 s. 1071]]' },
    { t: 'Fiziksel bağımlılık tek başına zorlayıcı kullanımı kanıtlar.', d: false, n: 'Ani kesmeyle yoksunluk farmakolojik bir özelliktir. [[K8 C2 s. 1071]]' },
    { t: 'Tablo 81.7’de oral 30 mg morfine parenteral 7,5 mg hidromorfon karşılık gelir.', d: false, n: 'Hidromorfon için 7,5 mg oral, 1,5 mg parenteral değerdir. [[K8 C2 s. 1072]]' },
    { t: 'Eksik çapraz tolerans yeni opioide beklenenden güçlü yanıt verebilir.', d: true, n: 'Dönüşüm yaklaşık olduğundan bireysel titrasyon gerekir. [[K8 C2 s. 1073]]' },
    { t: 'Yüksek bazal İV opioid, ilk sürekli salımlı oral dozla birlikte birden kesilir.', d: false, n: 'Yavaş etki başlangıcı hesaba katılıp infüzyon kademeli azaltılır. [[K8 C2 s. 1073]]' }
  ]
};
VERI.sorular['ag03b-3'] = {
  no: 3, kok: 'Özel gruplar ve servis kapsamı', kagit: 'Paper B · Ağrı', kaynak: '[[K8 C2 s. 1074–1076]]',
  onermeler: [
    { t: 'Oksijen desteği morbid obez hastada desatürasyonu dışlar.', d: false, n: 'OSA olmasa bile desteğe rağmen desatürasyon görülebilir. [[K8 C2 s. 1075]]' },
    { t: 'OSA’da sistemik HKA’ya bazal infüzyon eklenmesine ilişkin kanıt sınırlıdır.', d: true, n: 'Bazal infüzyondan kaçınmanın sonuçları konusunda uzman görüşleri ayrılır. [[K8 C2 s. 1075]]' },
    { t: 'Çocukta orta şiddette ağrı hem oral hem bölgesel tedavinin değerlendirilebildiği bir düzeydir.', d: true, n: 'Orta şiddet iki uygulama aralığında da yer alır. [[K8 C2 s. 1074]]' },
    { t: 'Pankreatite bağlı akut ağrı APS kapsamına girebilir.', d: true, n: 'APS ameliyat dışı akut ağrıyla da ilgilenir. [[K8 C2 s. 1075]]' },
    { t: 'Yatak başı değerlendirme çizelgesi APS belgeleri arasındadır.', d: true, n: 'Kutu 81.2 günlük notlar ve protokollü istemlerle birlikte bu çizelgeyi de içerir. [[K8 C2 s. 1076]]' }
  ]
};

SAYFALAR['dersler/agri/03b'] = {
  grup: 'dersler',
  eyebrow: 'Ağrı · Bölüm 3 · Ders 03b · Miller ek',
  baslik: 'Devamlı epidural/HKEA rejimleri, opioid toleransında eşanaljezik dönüşüm, OSA güvenliği ve Akut Ağrı Servisi (APS)',
  lede: 'Hareket ağrısını nasıl azaltır, bazal opioid gereksinimini nasıl karşılarsınız? Solunum riski ve taburculuk planı bu kararları nasıl değiştirir?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">
<button type="button" data-scroll="ag03b-vas"><span>01</span>Epidural analjezi</button>
<button type="button" data-scroll="ag03b-seviye"><span>02</span>Kesi ve kateter</button>
<button type="button" data-scroll="ag03b-akciger"><span>03</span>Organ işlevleri</button>
<button type="button" data-scroll="ag03b-yan"><span>04</span>Yan etkiler</button>
<button type="button" data-scroll="ag03b-solunum"><span>05</span>Solunum izlemi</button>
<button type="button" data-scroll="ag03b-pompa"><span>06</span>HKEA cihazı</button>
<button type="button" data-scroll="ag03b-rejim"><span>07</span>HKEA rejimleri</button>
<button type="button" data-scroll="ag03b-kateter"><span>08</span>Kateter güvenliği</button>
<button type="button" data-scroll="ag03b-alternatif"><span>09</span>Diğer yöntemler</button>
<button type="button" data-scroll="ag03b-tolerans"><span>10</span>Toleransı tanıma</button>
<button type="button" data-scroll="ag03b-donusum"><span>11</span>Eşanaljezi</button>
<button type="button" data-scroll="ag03b-gecis"><span>12</span>Oral geçiş</button>
<button type="button" data-scroll="ag03b-cocuk"><span>13</span>Çocukta analjezi</button>
<button type="button" data-scroll="ag03b-osa"><span>14</span>OSA ve uyku</button>
<button type="button" data-scroll="ag03b-aps"><span>15</span>Akut Ağrı Servisi</button>
<button type="button" data-scroll="ag03b-p1"><span>16</span>Part I</button>
<button type="button" data-scroll="ag03b-p2"><span>17</span>Part II</button>
<button type="button" data-scroll="ag03b-ozet"><span>18</span>Özet</button>
</nav>
<section class="wrap blk ders-sec" id="ag03b-vas">
<h2>Ağrı skoru günler içinde nasıl değişir?</h2>
<p class="intro">Devamlı epidural analjezinin sonucu ilaca, doza, kateter düzeyine, uygulamanın ne zaman başladığına ve ne kadar sürdüğüne bağlıdır. [[K8 C2 s. 1064]]</p>
<div class="viz"><div class="viz-head"><h3>Ameliyat gününden dördüncü güne ağrı ve gözlem sayısı</h3></div><div data-viz="ag03b_vas"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">VAS ortalamaları Şekil 81.2’den yaklaşık okundu. Sütunlar aynı ölçekte günlük gözlem sayılarını gösterir. Uygulama yolları şematiktir. [[K8 C2 s. 1064]]</p></div>
<p>Epidural kateter akut postoperatif ağrıyı güvenli ve etkili biçimde giderebilir. [[K8 C2 s. 1064]] Genel anesteziye ameliyat sırasında epidural eklenen hastalar, yalnız genel anestezi sonrası sistemik opioid alanlara göre daha az ağrı duyabilir ve daha hızlı iyileşebilir. [[K8 C2 s. 1064]]</p>
<p>Grafikte her gün için görsel analog skala (VAS) ortalaması ile o ortalamaya katkıda bulunan gözlem sayısını birlikte okuyun. [[K8 C2 s. 1064]] Açık noktalar parenteral opioidi, dolu noktalar epidurali gösterir. [[K8 C2 s. 1064]] Grupların ortalamaları arasındaki fark ilk günlerde daha belirgindir. [[K8 C2 s. 1064]]</p>
<h3>Devamlı epidural infüzyonda ilaç seçimi</h3>
<ul>
<li><b>Yalnız lokal anestezik.</b> Etki spinal sinir köklerinde, dorsal kök gangliyonunda veya omurilikte olabilir. [[K8 C2 s. 1064]] Opioid yan etkilerinden kaçınmayı sağlar ama duyu bloğu gerileyebilir ve analjezi yetersiz kalabilir. [[K8 C2 s. 1064]] Motor blok ve hipotansiyon da tek başına kullanımını sınırlar. [[K8 C2 s. 1065]]</li>
<li><b>Yalnız opioid.</b> Genellikle motor bloğa veya sempatik blok kaynaklı hipotansiyona yol açmaz. [[K8 C2 s. 1065]] Lipofilik fentanil ve sufentanilin devamlı infüzyonda ne ölçüde spinal, ne ölçüde sistemik etki ettiği belirsizdir. [[K8 C2 s. 1065]] Bazı veriler İV yola göre yarar düşündürse de tek başlarına epidural üstünlükleri kesinleşmemiştir. [[K8 C2 s. 1065]]</li>
<li><b>Hidrofilik opioid.</b> Morfin ve hidromorfonun devamlı epidural etkisi ağırlıklı olarak spinaldir. [[K8 C2 s. 1065]] Kateter kesiyle uyumsuzsa veya lokal anestezik hipotansiyon ya da motor blok yapıyorsa yararlı olabilirler. [[K8 C2 s. 1065]] Sürekli morfin, aralıklı epidural boluslara göre daha az yan etkiyle daha iyi analjezi sağlayabilir. [[K8 C2 s. 1065]] Sürekli hidrofilik opioid, gerektiğinde verilen sistemik opioidden de etkili olabilir. [[K8 C2 s. 1065]]</li>
<li><b>Kombinasyon.</b> Lokal anesteziğe opioid eklenince tek ajanlara göre hareket ağrısı daha iyi kontrol edilir ve duyusal blok daha az geriler. [[K8 C2 s. 1065]] Lokal anestezik gereksinimi azalabilir ancak etkileşimin niteliği ve yan etki sıklığına katkısı kesin değildir. [[K8 C2 s. 1065]] Bu infüzyon İV hasta kontrollü opioid analjezisinden de üstün olabilir. [[K8 C2 s. 1065]]</li>
</ul>
<p>Bupivakain ve ropivakain, motor işlevi büyük ölçüde koruyarak duyusal blok sağladıkları için tercih edilir. [[K8 C2 s. 1065]] Ameliyat sonrasında, cerrahi anestezidekinden düşük konsantrasyonlar kullanılır. [[K8 C2 s. 1065]] Hızlı titrasyon için lipofilik opioidler sık seçilir ancak hidrofiliklerle de etkili kombinasyon kurulabilir. [[K8 C2 s. 1065]] Cerrahiye ve kateter düzeyine göre en iyi doz ve hasta kontrollü uygulamayla karşılaştırmalı etkinlik henüz belirlenmemiştir. [[K8 C2 s. 1065]]</p>
<h3>Adjuvanın kazancı ve bedeli</h3>
<p>Klonidin ve epinefrin en çok araştırılan ek ilaçlardandır ancak hiçbir adjuvan yaygın kabul görmemiştir. [[K8 C2 s. 1065]] Epidural klonidin genellikle <b>5–20 µg/sa</b> kullanılır. [[K8 C2 s. 1065]] Dorsal boynuzda primer afferent ve internöronların α₂ reseptörleri ile inen noradrenerjik yol üzerinden etki gösterir. [[K8 C2 s. 1065]] Sedasyon, doza bağlı hipotansiyon ve bradikardi kullanımını sınırlar. [[K8 C2 s. 1065]]</p>
<p>Ketamin gibi NMDA antagonistleri teorik olarak santral duyarlılaşmayı azaltıp epidural opioid etkisini artırabilir. [[K8 C2 s. 1065]] Epidural uygulamanın etkinliği ve güvenliği için daha fazla veri gerekir. [[K8 C2 s. 1065]] <a href="#/dersler/agri/03a">Nöroaksiyel opioidlerin beyin omurilik sıvısında yayılımı ve İV HKA</a></p>
</section>

<section class="wrap blk ders-sec" id="ag03b-seviye">
<h2>Kateter hangi dermatomları hedeflemeli?</h2>
<p class="intro">Kesiyle uyumlu kateter daha az ilaçla daha iyi analjezi sağlayabilir ve ekstremite motor bloğu ile idrar retansiyonunu azaltabilir. [[K8 C2 s. 1065]] [[K8 C2 s. 1066]]</p>
<div class="viz"><div class="viz-head"><h3>Cerrahi alanı seçin ve önerilen düzeyi bulun</h3></div><div data-viz="ag03b_seviye"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Omurga ve kateter şematiktir. Vurgulu aralık önerilen düzeyleri gösterir. [[K8 C2 s. 1065]]</p></div>
<table class="tbl"><thead><tr><th>Kesi ve düzey</th><th>Örnek işlemler</th></tr></thead><tbody>
<tr><th scope="row">Toraks · T4–8</th><td>Akciğer rezeksiyonu, radikal mastektomi, torakotomi ve timektomi. [[K8 C2 s. 1065]]</td></tr>
<tr><th scope="row">Üst batın · T6–8</th><td>Kolesistektomi, özofajektomi, gastrektomi, karaciğer rezeksiyonu ve Whipple ameliyatı. [[K8 C2 s. 1065]]</td></tr>
<tr><th scope="row">Orta batın · T7–11</th><td>Sistoprostatektomi ve nefrektomi. [[K8 C2 s. 1065]]</td></tr>
<tr><th scope="row">Alt batın · T8–11</th><td>Abdominal aort anevrizması onarımı, kolektomi, radikal prostatektomi ve total abdominal histerektomi. [[K8 C2 s. 1065]]</td></tr>
<tr><th scope="row">Alt ekstremite · L1–4</th><td>Femoropopliteal baypas, total kalça veya diz protezi. [[K8 C2 s. 1065]]</td></tr>
</tbody></table>
<p>Torakotomi için alt lomber kateter seçilirse ağrı sürebilir ve kateter erken çıkarılabilir. [[K8 C2 s. 1065]] Lomber yerleşimde bacak motor bloğu daha sıktır. [[K8 C2 s. 1066]] Yüksek torakal epidural alt ekstremite sempatik aktivitesini korur, idrar retansiyonunu ve rutin mesane kateteri ihtiyacını azaltabilir. [[K8 C2 s. 1066]] Torakal yerleşimde lomberden daha fazla nörolojik komplikasyon belgelenmemiştir. [[K8 C2 s. 1066]]</p>
<p>Göğüs ve batın cerrahisinde morbidite yararı kesiyle uyumlu torakal yerleşimle ilişkilidir. [[K8 C2 s. 1066]] Uyumlu kateterle kaşıntı, bulantı, kusma ve hipotansiyon azalabilir, bağırsak işlevi daha erken dönebilir ve miyokart enfarktüsü daha seyrek görülebilir. [[K8 C2 s. 1068]]</p>
</section>

<section class="wrap blk ders-sec" id="ag03b-akciger">
<h2>Torakal epidural hangi sonuçları değiştirebilir?</h2>
<p class="intro">Göğüs ve batın cerrahisinde lokal anestezik temelli epidural analjezi pulmoner komplikasyonları azaltabilir. [[K8 C2 s. 1068]]</p>
<div class="viz"><div class="viz-head"><h3>Kesi ağrısı, diyafram ve derin soluma</h3></div><div data-viz="ag03b_akciger"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Soluk derinliği, bronş akımı ve diyafram hareketi şematiktir. [[K8 C2 s. 1068]]</p></div>
<p>Derin nefes alırken ağrısı artan hasta soluk derinliğini sınırlayabilir. [[K8 C2 s. 1068]] Ağrı kontrolüyle derin nefes almak ve öksürmek kolaylaşırken diyaframın hareketini kısıtlayan spinal refleks de hafifleyebilir. [[K8 C2 s. 1068]] Bu iki mekanizma, torakal epiduralin akciğer işlevini nasıl koruyabileceğini açıklar. [[K8 C2 s. 1068]]</p>
<h3>Teknik ile sonucu eşleştirmek</h3>
<p>Cerrahiye verilen fizyolojik yanıt en çok lokal anestezik temelli epidurallerle baskılanır. [[K8 C2 s. 1068]] Toplam 9.559 kişiyi içeren 141 randomize çalışmanın analizinde perioperatif nöroaksiyel anestezi ve analjeziyle genel mortalite yaklaşık %30 daha düşük bulunmuştur. [[K8 C2 s. 1068]] Karşılaştırma genel anestezi ve sistemik opioidlerle yapılmış, fark ağırlıkla ortopedi hastalarında görülmüştür. [[K8 C2 s. 1068]]</p>
<ul>
<li><b>Bağırsak.</b> Torakal epidural sempatik çıkışı, opioid tüketimini ve motiliteyi baskılayan spinal refleksleri azaltabilir. [[K8 C2 s. 1068]] Anastomoz kaçağını artırmadan motiliteyi hızlandırabilir. [[K8 C2 s. 1068]] Batın cerrahisinde epidural lokal anestezikle bağırsak işlevi epidural opioide göre daha erken döner ve taburculuk ölçütlerine daha erken ulaşılabilir. [[K8 C2 s. 1068]]</li>
<li><b>Akciğer.</b> Toplam 48 randomize çalışmanın analizi ve büyük bir çalışma torakal lokal anestezikle enfeksiyon ve pulmoner komplikasyonlarda azalma bildirir. [[K8 C2 s. 1068]] Epidural opioid, interkostal blok, yara infiltrasyonu veya intraplevral analjezi alanlarda pulmoner komplikasyonlar anlamlı düzeyde azalmamıştır. [[K8 C2 s. 1068]] Daha sonraki bir meta-analiz de torakal epiduralin pulmoner yararını desteklemiştir. [[K8 C2 s. 1068]]</li>
<li><b>Kalp.</b> Segmental torakal blok stres yanıtını ve hiperkoagülabiliteyi azaltıp koroner akımı yeniden dağıtarak enfarktüsü azaltabilir. [[K8 C2 s. 1068]] Deneylerde sempatik vazokonstriksiyon azalmış, riskli bölge perfüzyonu iyileşmiş, iskemi şiddeti veya enfarkt alanı küçülmüştür. [[K8 C2 s. 1068]] Kalp cerrahisinde supraventriküler aritmi ve solunum komplikasyonları daha az bildirilmiştir. [[K8 C2 s. 1068]]</li>
<li><b>Kanıt sınırı.</b> İntraoperatif rejyonal anesteziyle azalan derin ven trombozu, pulmoner emboli ve damar grefti yetmezliği için postoperatif epiduralin bağımsız yararı açık değildir. [[K8 C2 s. 1068]] Biliş ve bağışıklık üzerindeki etkiler de belirsizdir. [[K8 C2 s. 1068]] Analjezi üstünlüğü daha tutarlıdır, memnuniyet ve sağlıkla ilişkili yaşam kalitesi düzelebilir ancak ölçümleri güçtür. [[K8 C2 s. 1068]]</li>
</ul>
<p>Rejyonal tekniklerle daha az immün baskılanma, inhalasyon ajanı ve opioid kullanımı, sempatektomiyle daha iyi doku oksijenlenmesi ve lokal anesteziklerin tümör hücresine etkisi olası açıklamalardır. [[K8 C2 s. 1068]] Çok sayıda değişken nedeniyle kanser nüksüne etki belirsizdir. [[K8 C2 s. 1069]] Kalça veya diz protezinde nöroaksiyel yöntem genel anesteziye göre cerrahi alan enfeksiyonunu azaltabilir. [[K8 C2 s. 1069]]</p>
</section>

<section class="wrap blk ders-sec" id="ag03b-yan">
<h2>Hipotansiyon, motor blok ve kaşıntıda ilk ayrım</h2>
<p class="intro">Hipotansiyonda hacim kaybı, kanama ve düşük kalp debisi, solunum bozulduğunda serebrovasküler olay, akciğer ödemi ve sepsis de araştırılır. [[K8 C2 s. 1066]]</p>
<div class="viz"><div class="viz-head"><h3>Derlemedeki sıklık ve %95 güven aralığı</h3></div><div data-viz="ag03b_yan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Nokta ortalamayı, uçlar %95 güven aralığını gösterir. Cihaz ve kesitler şematiktir. [[K8 C2 s. 1066]]</p></div>
<p>Analjezi rejimi, nörolojik izlem, yan etkilerin tedavisi ve hangi kritik bulgularda hekime haber verileceği yazılı istem ve hemşirelik protokollerinde yer almalıdır. [[K8 C2 s. 1066]]</p>
<ul>
<li><b>Hipotansiyon.</b> Lokal anestezik sempatik lifleri bloke eder. [[K8 C2 s. 1066]] Derlemede ortalama sıklık %5,6’dır (%95 güven aralığı %3,0–10,2). [[K8 C2 s. 1066]] Kritik olmayan olgularda neden tedavi edilir, infüzyon hızı veya konsantrasyon azaltılabilir. [[K8 C2 s. 1066]] Nöroaksiyel opioidin tansiyona katkısı düşük olduğundan yalnız opioid infüzyonu düşünülebilir. [[K8 C2 s. 1066]]</li>
<li><b>Motor blok.</b> Bacaklarda yaklaşık %2–3 oranında görülür ve topuk bası yarasına yol açabilir. [[K8 C2 s. 1066]] Hasta kontrollü epidural analjezi (HKEA) meta-analizinde ortalama %3,2 bulunmuştur. [[K8 C2 s. 1066]] Düşük konsantrasyon ve kesiyle uyumlu yerleşim riski azaltabilir. [[K8 C2 s. 1066]] İnfüzyon durunca çoğu blok yaklaşık 2 saatte çözülür. [[K8 C2 s. 1066]] <b>Kalıcı veya artan blok hemen değerlendirilir.</b> [[K8 C2 s. 1066]] Spinal hematom, apse ve kateterin intratekal alana göçü düşünülür. [[K8 C2 s. 1066]]</li>
</ul>
<h3>Bulantı ve kusma</h3>
<p>Tek doz nöroaksiyel opioidle sıklık %50’ye, sürekli infüzyonda kümülatif sıklık %80’e ulaşabilir. [[K8 C2 s. 1066]] Genel olarak kusma epidural ve sistemik opioid gruplarında benzerdir ve kadınlarda yöntemden bağımsız olarak daha sıktır. [[K8 C2 s. 1066]] Doz etkisi olasıdır ancak bir meta-analizde intratekal morfin &gt;0,3 mg ile &lt;0,3 mg karşılaştırıldığında risk artmamıştır. [[K8 C2 s. 1066]]</p>
<p>Opioidin beyin omurilik sıvısıyla medulladaki area postremaya ulaşması rol oynayabilir. [[K8 C2 s. 1066]] Epidural fentanille, tek başına veya lokal anestezikle birlikte, morfine göre daha az bulantı ve kusma bildirilmiştir. [[K8 C2 s. 1066]] Tedavide nalokson, droperidol, metoklopramid, deksametazon, ondansetron ve transdermal skopolamin kullanılmıştır. [[K8 C2 s. 1066]]</p>
<h3>Kaşıntı ve mesane</h3>
<p>Epidural veya intratekal opioidle kaşıntı yaklaşık %60, epidural lokal anestezik veya sistemik opioidle %15–18’dir. [[K8 C2 s. 1066]] Farklı rejimleri birlikte değerlendiren derlemede epidural analjezi için %16,1 (%12,8–20), İV opioid HKA için %13,8 (%10,7–17,5) bulunmuştur. [[K8 C2 s. 1066]]</p>
<p>Periferik histamin salınımı kaşıntıyı açıklamaz. [[K8 C2 s. 1066]] Kraniyal yayılımla medulladaki bir merkez, trigeminal çekirdek veya sinir köklerindeki opioid reseptörleri uyarılabilir. [[K8 C2 s. 1066]] Doz ilişkisi açık değildir. [[K8 C2 s. 1066]] İV nalokson, naltrekson, nalbufin ve droperidol etkili görünür, serotonin reseptör antagonistleri önlemede yararlı olabilir. [[K8 C2 s. 1066]] Epidural morfin doğum sonrasında dudak herpesinin yeniden etkinleşmesiyle ilişkilidir. [[K8 C2 s. 1066]]</p>
<p>Spinal opioid reseptörleri üzerinden detrüsör kasılması zayıflar. [[K8 C2 s. 1067]] Retansiyon sistemik yola göre daha sıktır ve opioid dozuna bağlı görünmez. [[K8 C2 s. 1067]] Özellikle epidural alanlarda %23 bildirilse de büyük cerrahide rutin mesane kateteri gerçek sıklığı gizleyebilir. [[K8 C2 s. 1067]] Düşük doz nalokson retansiyonu giderebilir ancak analjeziyi de geri çevirebilir. [[K8 C2 s. 1067]]</p>
</section>

<section class="wrap blk ders-sec" id="ag03b-solunum">
<h2>Solunum sayısı neden yetmez?</h2>
<p class="intro">Nöroaksiyel opioidden sonra solunum sayısı tek başına hastanın durumunu veya yaklaşan depresyonu güvenilir biçimde göstermez. [[K8 C2 s. 1067]]</p>
<div class="viz"><div class="viz-head"><h3>Erken etki ve gecikmiş risk penceresi</h3></div><div data-viz="ag03b_solunum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Yayılım ve solunum izleri şematiktir. Yatay eksen geçen süreyi ölçekli göstermez. [[K8 C2 s. 1067]]</p></div>
<p>Uygun dozda nöroaksiyel opioidle solunum depresyonu sistemik yola göre daha sık değildir. [[K8 C2 s. 1066]] Dozla değişen tipik sıklık %0,1–0,9’dur. [[K8 C2 s. 1066]] Yalnız yavaş solunumla tanımlandığında %1’in altında beklenir. [[K8 C2 s. 1067]] Çalışmalarda oksijen satürasyonu, parsiyel karbondioksit basıncı ve solunumu uyarmak veya geri döndürmek için ilaç gereksinimi de ölçüt olarak kullanılır. [[K8 C2 s. 1067]]</p>
<ul>
<li><b>Erken.</b> Lipofilik opioidler erken dönemde ciddi depresyon yapabilir ancak gecikmiş etki hidrofiliklere göre daha azdır. [[K8 C2 s. 1067]]</li>
<li><b>Gecikmiş.</b> Hidrofilik opioidin kraniyale yayılımıyla ilişkilidir ve çoğunlukla morfin enjeksiyonunu izleyen 12 saatte görülür. [[K8 C2 s. 1067]]</li>
<li><b>Riski artıranlar.</b> Yüksek doz, ileri yaş, eşzamanlı sistemik opioid veya sedatif, uzun ya da kapsamlı cerrahi ve obstrüktif uyku apnesi (OSA) gibi eşlik eden hastalıklar önemlidir. [[K8 C2 s. 1067]]</li>
<li><b>Müdahale.</b> Kitap gerektiğinde hava yolu yönetimiyle birlikte naloksonu 0,1–0,4 mg’lık artışlarla tarif eder. [[K8 C2 s. 1067]] Etkisi nöroaksiyel opioidinkinden kısa olduğundan 0,5–5 µg/kg/sa sürekli infüzyon gerekebilir. [[K8 C2 s. 1067]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-pompa">
<h2>Bazal akışa hasta talebi nasıl eklenir?</h2>
<p class="intro">HKEA, sabit hızlı devamlı epidural infüzyona göre gereksinimi kişiye uyarlayabilir, ilaç tüketimini azaltabilir ve memnuniyeti artırabilir. [[K8 C2 s. 1067]]</p>
<div class="viz"><div class="viz-head"><h3>Pompa, solüsyon ve hasta kumandası</h3></div><div data-viz="ag03b_pompa"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>HKEA ile İV hasta kontrollü analjeziden (HKA) daha iyi ağrı kontrolü sağlanabilir. [[K8 C2 s. 1067]] HKEA’da bazal infüzyon, İV HKA’ya göre daha sık kullanılır ve tek başına talep dozundan daha iyi analjezi sağlayabilir. [[K8 C2 s. 1067]]</p>
<p>Rutin cerrahi servislerinde her biri 1.000’den fazla hastayı içeren iki gözlemsel seride hastaların %90’ından fazlasında analjezi yeterliydi. [[K8 C2 s. 1067]] On üzerinden medyan ağrı istirahatte 1, aktivitede 4 idi. [[K8 C2 s. 1067]] Aşağıdaki oranlar devamlı epidural infüzyonla bildirilenlere benzerdi. [[K8 C2 s. 1067]]</p>
<table class="tbl"><thead><tr><th>HKEA sırasında</th><th>İki seride bildirilen sıklık</th></tr></thead><tbody>
<tr><th scope="row">Kaşıntı</th><td>%1,8–16,7 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Bulantı</th><td>%3,8–14,8 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Sedasyon</th><td>%13,2 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Hipotansiyon</th><td>%4,3–6,8 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Motor blok</th><td>%0,1–2 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Solunum depresyonu</th><td>%0,2–0,3 [[K8 C2 s. 1067]]</td></tr>
</tbody></table>
</section>

<section class="wrap blk ders-sec" id="ag03b-rejim">
<h2>Solüsyon, bazal hız, talep ve kilit</h2>
<p class="intro">En uygun HKEA ayarları kesinleşmemiştir. [[K8 C2 s. 1067]]</p>
<div class="viz"><div class="viz-head"><h3>Aynı karışım farklı cerrahilerde nasıl uygulanmış?</h3></div><div data-viz="ag03b_rejim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Pompa ve akış şematiktir. Tarama, tabloda birden fazla kilit süresinin mümkün olduğu aralığı gösterir. [[K8 C2 s. 1067]]</p></div>
<p>Motor blok ve solunum depresyonunu sınırlamak için düşük konsantrasyonlu lokal anestezik ile opioid birlikte kullanılır. [[K8 C2 s. 1067]] Hızlı başlayan, daha kısa etkili lipofilik opioidler sık seçilir. [[K8 C2 s. 1068]] Seyreltik bupivakain veya ropivakain belirgin motor blok oluşturmadan güçlü analjezi sağlayabilir. [[K8 C2 s. 1068]]</p>
<p>Tabloda <b>B</b> bupivakain, <b>R</b> ropivakain, <b>F</b> fentanil ve <b>S</b> sufentanildir. [[K8 C2 s. 1067]] Opioid konsantrasyonları µg/mL, bazal hız mL/sa ve kilit süresi dk olarak okunur. [[K8 C2 s. 1067]] Basılı tabloda ihtiyaç dozu sütununda birim belirtilmemiştir. [[K8 C2 s. 1067]]</p>
<table class="tbl"><thead><tr><th>Alan ve solüsyon</th><th>Bazal / talep / kilit</th></tr></thead><tbody>
<tr><th scope="row">Genel · B %0,05 + F 4</th><td>4 / 2 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Genel · B %0,0625 + F 5 †</th><td>4–6 / 3–4 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Genel · B %0,1 + F 5</th><td>6 / 2 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Genel · R %0,2 + F 5</th><td>5 / 2 / 20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Toraks · B %0,0625 + F 5 †</th><td>3–4 / 2–3 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Batın · B %0,0625 + F 5 †</th><td>4–6 / 3–4 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Batın · B %0,125 + S 0,5</th><td>3–5 / 2–3 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Batın · R %0,1–0,2 + F 2</th><td>3–5 / 2–3 / 10–20 [[K8 C2 s. 1067]]</td></tr>
<tr><th scope="row">Alt ekstremite · B %0,0625–0,125 + F 5 †</th><td>4–6 / 3–4 / 10–20 [[K8 C2 s. 1067]]</td></tr>
</tbody></table>
<div class="note plain"><b>Atlas notu.</b> Çeviri tablosunda ihtiyaç dozunun birimi düşmüştür; HKEA’da talep dozu karışımın hacmi olarak, mL ile programlanır.</div>
<h3>Aynı solüsyonla iki farklı program</h3>
<p>%0,0625 bupivakain ve 5 µg/mL fentanil içeren toraks ve batın örneklerini karşılaştırın. [[K8 C2 s. 1067]] Toraksta bazal hız 3–4 mL/sa, batında 4–6 mL/sa olarak verilmiştir. [[K8 C2 s. 1067]] İhtiyaç dozu sırasıyla 2–3 ve 3–4 iken iki satırda da kilit aralığı 10–20 dk’dır. [[K8 C2 s. 1067]]</p>
<p>Genel rejimlerde %0,2 ropivakain ve 5 µg/mL fentanil satırında kilit tek bir değerle, 20 dk olarak gösterilir. [[K8 C2 s. 1067]] Şekilde geçen süreyi 10 dk’ya getirdiğinizde bu satırdaki kilit sürerken, diğer örneklerde yanıt seçilen kilit süresine bağlıdır. [[K8 C2 s. 1067]]</p>
<p>† İşaretli örnekler Johns Hopkins Hastanesinde sık kullanılan rejimlerdir. [[K8 C2 s. 1067]]</p>
</section>

<section class="wrap blk ders-sec" id="ag03b-kateter">
<h2>Kateter çalışmıyorsa veya blok değişiyorsa</h2>
<p class="intro">İşlevsiz kateter, erken sonlandırma ve kateterin başka bir alana göçü farklı sorunlardır. [[K8 C2 s. 1069]]</p>
<div class="viz"><div class="viz-head"><h3>Kateter yüzeyi, kolonizasyon ve enfeksiyon</h3></div><div data-viz="ag03b_kateter"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Kesitler ve büyütmeler şematiktir. Yüzdeler dört günden kısa infüzyonlara aittir. [[K8 C2 s. 1069]]</p></div>
<p>Bir derlemede nörolojik komplikasyon santral nöroaksiyel bloktan sonra 10.000’de 4’ün (%0,04), nöropati periferik bloktan sonra 100’de 3’ün (%3) altındadır. [[K8 C2 s. 1069]] Her iki yöntemde de kalıcı nörolojik hasar nadirdir. [[K8 C2 s. 1069]]</p>
<h3>Antikoagülasyon ve hematom</h3>
<p>Kuzey Amerika’da düşük molekül ağırlıklı heparinin 1993’te kullanıma girmesinin ardından spinal hematom bildirimleri artmıştır. [[K8 C2 s. 1069]] Gözlemsel ve geriye dönük çalışmalar mutlak güvenliği göstermez. [[K8 C2 s. 1069]] Hematom seyrek olduğu için kanıt sınırlıdır ve obstetrik risk cerrahi hastalarından farklı olabilir. [[K8 C2 s. 1069]]</p>
<ul>
<li>ASRA önerilerinde iğne veya kateter yerleştirme ve kateter çıkarma zamanı her ilacın farmakokinetiğine göre belirlenir. [[K8 C2 s. 1069]] İlaçlara göre ayrıntı için <a href="#/dersler/klinik/22b">nöroaksiyel blok ve antikoagülan kılavuzları</a>.</li>
<li>Birden çok antikoagülan kanama riskini artırabilir. [[K8 C2 s. 1069]] Analjezi rejimi sık nörolojik muayeneyi mümkün kılmalıdır. [[K8 C2 s. 1069]] Bazı durumlarda izlem kateter çıkarıldıktan sonra 24 saat sürer. [[K8 C2 s. 1069]]</li>
<li>Kılavuz sınırları dışında kateter çıkarılmış gözlem serileri de vardır ancak bunlar güvenli bir zaman aralığı tanımlamaz. [[K8 C2 s. 1069]]</li>
</ul>
<h3>Kateter kültürü nasıl yorumlanır?</h3>
<p>Enfeksiyon iç veya dış kaynaklı olabilir. [[K8 C2 s. 1069]] Epiduralle ilişkili enfeksiyon yaklaşık 1.000’de 1, menenjit ve spinal apse gibi ciddi enfeksiyonlar 10.000’de 1’den azdır. [[K8 C2 s. 1069]] Daha yüksek apse oranı bildiren serilerde uzun kateterizasyon, immün baskılanma, malignite veya travma öne çıkar. [[K8 C2 s. 1069]] Genel cerrahide yaklaşık 2–4 günlük kullanım genellikle apseyle ilişkili değildir. [[K8 C2 s. 1069]]</p>
<p>Dört günden kısa infüzyonlarda yüzeysel inflamasyon veya selülit %4–14, kateter kolonizasyonu %20–35 olabilir. [[K8 C2 s. 1069]] Süre uzadıkça kültür pozitifliği artar ancak kolonizasyon epidural alan enfeksiyonunu iyi öngörmez. [[K8 C2 s. 1069]] Amerikan Anesteziyologlar Derneği (ASA) nöroaksiyel enfeksiyonun önlenmesi, tanısı ve yönetimi için öneriler yayımlamıştır. [[K8 C2 s. 1069]]</p>
<h3>Başarının ölçütü</h3>
<p>Çalışmayan kateter veya herhangi bir nedenle erken sonlandırma birlikte sayıldığında başarısızlık yaklaşık %6–25, birçok merkezde %10–20’dir. [[K8 C2 s. 1069]] Yalnız erken sonlandırmanın ortalaması %5,7’dir (%95 güven aralığı %4,0–7,4). [[K8 C2 s. 1069]] Başarı için kateter kaldığı sürece yeterli analjezi, mobilizasyon ve rehabilitasyon da aranırsa gerçek oranı merkez kendi denetimiyle belirleyebilir. [[K8 C2 s. 1069]]</p>
<ul>
<li>Kateter intratekal, intravasküler veya subkutan alana kayarak etkinliğini yitirebilir. [[K8 C2 s. 1069]] İlk iki göç biçimi toplam başarısızlıktan daha seyrektir. [[K8 C2 s. 1069]]</li>
<li>Bolustan önce aspirasyon, epinefrinli test dozu ve lokal anesteziği bölünmüş dozlarda verme yüksek veya total spinal blok, nöbet ve nörotoksisiteyi önlemeye yardımcı olabilir. [[K8 C2 s. 1069]]</li>
<li>Lokal anestezikli epiduralin alt ekstremite kompartman sendromunu uzun süre gizleyip gizlemediği belirsizdir. [[K8 C2 s. 1069]] Sistemik opioidlerle de tanı gecikmesi bildirilmiştir. [[K8 C2 s. 1069]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-alternatif">
<h2>Epidural dışındaki seçeneklerden ne beklenir?</h2>
<p class="intro">Tek enjeksiyon veya sürekli periferik analjezi sistemik opioidden daha iyi bölgesel ağrı kontrolü sağlayabilir. [[K8 C2 s. 1069]]</p>
<div class="viz"><div class="viz-head"><h3>Çalışmalarda bildirilen etki sürelerini karşılaştırın</h3></div><div data-viz="ag03b_alternatif"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Kesitler şematiktir. Süreler farklı çalışmalara ve sonlanımlara aittir. [[K8 C2 s. 1070–1071]]</p></div>
<p><a href="#/dersler/klinik/23a">Periferik kateter ve ultrason teknikleri</a> yara infiltrasyonu, brakiyal veya lomber pleksus, femoral, siyatik-popliteal ve skalp bloklarıyla birlikte ameliyat sonrası seçenekler arasındadır. [[K8 C2 s. 1069]] [[K8 C2 s. 1070]] Sistemik opioide göre opioid yan etkileri, nöroaksiyel yönteme göre hemodinamik dalgalanma ve spinal hematom riski azalabilir. [[K8 C2 s. 1070]]</p>
<ul>
<li><b>Tek enjeksiyon.</b> Ameliyat sırasında anesteziye veya sonrasında analjeziye katkı sağlar. [[K8 C2 s. 1070]] Plaseboya göre ağrı, opioid kullanımı ve yan etkiler azalır, memnuniyet artar. [[K8 C2 s. 1070]] Analjezi 24 saate uzayabilir ve deksametazon, klonidin veya deksmedetomidin süreyi ya da blok kalitesini artırabilir. [[K8 C2 s. 1070]]</li>
<li><b>Kateter.</b> Sinir stimülasyonu veya ultrasonla yerleştirilebilir. [[K8 C2 s. 1070]] Devamlı ya da hasta kontrollü uygulama sistemik opioide göre analjezi ve memnuniyeti artırıp yan etkileri azaltır. [[K8 C2 s. 1070]] Pasif eklem hareketi daha erken kazanılabilir, taburculuğa hazırlık ve hastaneden veya rehabilitasyondan çıkış hızlanabilir. [[K8 C2 s. 1070]] Taşınabilir pompayla evde infüzyon mümkündür. [[K8 C2 s. 1070]] İlaç, konsantrasyon, opioid ve adjuvan seçimi ile sürekli, aralıklı veya hasta kontrollü uygulamanın en iyi bileşimi belirsizdir. [[K8 C2 s. 1070]]</li>
</ul>
<h3>Toraks ve batın</h3>
<table class="tbl"><thead><tr><th>Yöntem</th><th>Postoperatif sonuç</th></tr></thead><tbody>
<tr><th scope="row"><a href="#/dersler/klinik/23g">Torakal paravertebral</a></th><td>Göğüs, özellikle meme, üst batın ve kot kırığı ağrısında somatik, sempatik veya epidural etki olasıdır. [[K8 C2 s. 1070]] Tek enjeksiyon veya infüzyonla torakal epidurale eşit ya da daha iyi analjezi, daha az hipotansiyon ve pulmoner komplikasyon bildirilmiştir. [[K8 C2 s. 1070]] Kateterde sürekli uygulamanın ağrı skorları aralıklı bolustan düşüktür. [[K8 C2 s. 1070]]</td></tr>
<tr><th scope="row"><a href="#/dersler/klinik/23h">Transversus abdominis planı (TAP)</a></th><td>Genellikle ultrasonla karın duvarı afferentleri hedeflenir. [[K8 C2 s. 1070]] Çalışmalar çoğunlukla erişkinlerde, bazıları çocuklardadır. [[K8 C2 s. 1070]] Morfin tüketimi, bulantı ve kusma, muhtemelen ağrı da azalır. [[K8 C2 s. 1070]] Yarar ilk 24 saatte daha belirgindir ancak işlem, doz, teknik ve zamanlama netleşmemiştir. [[K8 C2 s. 1070]]</td></tr>
<tr><th scope="row">Diğer gövde yöntemleri</th><td>Kuadratus lumborum, erektör spina planı ve kriyoanaljezi seçenekler arasındadır. [[K8 C2 s. 1070]] Yeni gövde bloklarının yerleşik yöntemlerle doğrudan karşılaştırmaları eksiktir. [[K8 C2 s. 1070]]</td></tr>
<tr><th scope="row">İnterplevral</th><td>Duyusal veya sempatik blok yapabilir. [[K8 C2 s. 1070]] Torakotomide ağrı kontrolü, akciğer işlevini koruma ve pulmoner komplikasyonları azaltmada epidural ve paravertebral yöntemlerden geri kalır. [[K8 C2 s. 1070]]</td></tr>
<tr><th scope="row">İnterkostal</th><td>Kısa etkilidir ve tekrarlanabilir ancak pnömotoraks riski tekrarla artar, sinir başına %1,4 ve hasta başına %8,7 bildirilmiştir. [[K8 C2 s. 1070]] İnterplevral yöntemde olduğu gibi epidurale kıyasla pulmoner komplikasyonları azaltmaz. [[K8 C2 s. 1070]]</td></tr>
</tbody></table>
<h3>Eklem ve yara</h3>
<p>İnflamasyonda primer afferent uçlarda opioid reseptörlerinin artması, lokal opioidle 24 saate kadar analjezi ve daha az kronik ağrı beklentisini doğurmuştur. [[K8 C2 s. 1070]] Ancak sistematik derleme diz artroskopisi sonrası eklem içi morfinin etkinliğini doğrulamamıştır ve sistemik etki dışlanamaz. [[K8 C2 s. 1070]] Eklem içi nonsteroid antiinflamatuvar ilaçlar (NSAİİ) anlamlı periferik analjezi sağlayabilir. [[K8 C2 s. 1070]] Lokal anesteziklerin etkisi sınırlı süreli, klinik yararı belirsizdir. [[K8 C2 s. 1070]]</p>
<p>Yara infiltrasyonunu destekleyen çalışmalar olsa da yara kateterlerinden verilen lokal anestezik ağrı şiddetini azaltmayabilir. [[K8 C2 s. 1070]] Yüksek hacimli infiltrasyon basitliği ve sonrasında ek yönetim gerektirmemesi nedeniyle özellikle diz protezinde kullanılır. [[K8 C2 s. 1071]] Kalça ve diz protezinde 27 randomize çalışmanın derlemesinde diz için 72 saate kadar daha düşük ağrı ve opioid gereksinimi bildirilmiştir. [[K8 C2 s. 1071]] Lokal anestezik infüzyonuyla glenohumeral kondroliz olguları da bildirilmiştir. [[K8 C2 s. 1071]]</p>
<h3>İlaç dışı katkı</h3>
<ul>
<li>Transkütan elektriksel sinir stimülasyonunda (TENS) spinal nosiseptif iletinin değişmesi veya endojen enkefalin salınımı rol oynayabilir. [[K8 C2 s. 1071]] TENS ve akupunktur ağrıyı, opioid gereksinimini, yan etkileri ve sempatoadrenal aktivasyonu azaltabilir. [[K8 C2 s. 1071]] İnvazif olmayan bu yöntemler görece güvenlidir ancak çalışmaların yöntem sorunları kesin yorumu güçleştirir. [[K8 C2 s. 1071]]</li>
<li>Erken hareket ortopedik cerrahide işlevi iyileştirir. [[K8 C2 s. 1071]] Cerrahi nöropatik ağrı modellerinde ağrı davranışının azalması hayvan verisidir. [[K8 C2 s. 1071]] Egzersiz ve aktivite ucuz ve erişilebilir seçeneklerdir. [[K8 C2 s. 1071]]</li>
<li>Ağrının duyusal ve duygusal yönleri vardır. [[K8 C2 s. 1071]] Kişilik, cinsiyet, yaş, kültür, korku, depresyon, öfke ve baş etme biçimi kesi ağrısına yanıtı değiştirebilir. [[K8 C2 s. 1071]] Bilişsel ve davranışsal yaklaşımlar sıkıntıyı ve ağrıyı azaltıp ilaç yanıtını artırabilir. [[K8 C2 s. 1071]] Plasebo yanıtında endojen opioidlerin etkinleşmesi rol oynayabilir. [[K8 C2 s. 1071]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-tolerans">
<h2>Tolerans, fiziksel bağımlılık ve kullanım bozukluğu</h2>
<p class="intro">Kronik ağrı için opioid alanlar, madde kullanım bozukluğu nedeniyle kullananlar ve iki durumun birlikte olduğu hastalar tolerans geliştirebilir. [[K8 C2 s. 1071]]</p>
<div class="viz"><div class="viz-head"><h3>Düzenli kullanım ölçütü ve eşanaljezi arasındaki fark</h3></div><div data-viz="ag03b_tolerans"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Takvim ve ambalajlar şematiktir. Kapsül sayısı bir doz göstermez. [[K8 C2 s. 1071–1072]]</p></div>
<p>Toleransın başladığı tek bir süre veya doz yoktur. [[K8 C2 s. 1071]] Kitabın aktardığı FDA tanımında <b>en az bir hafta</b> düzenli kullanım ve aşağıdaki seçeneklerden birine en az eşdeğer maruziyet aranır. [[K8 C2 s. 1071]]</p>
<table class="tbl"><thead><tr><th>İlaç ve yol</th><th>Tanımda kullanılan alt sınır</th></tr></thead><tbody>
<tr><th scope="row">Oral morfin</th><td>60 mg/gün [[K8 C2 s. 1071]]</td></tr>
<tr><th scope="row">Transdermal fentanil</th><td>25 µg/sa [[K8 C2 s. 1071]]</td></tr>
<tr><th scope="row">Oral oksikodon</th><td>30 mg/gün [[K8 C2 s. 1071]]</td></tr>
<tr><th scope="row">Oral hidromorfon</th><td>8 mg/gün [[K8 C2 s. 1071]]</td></tr>
<tr><th scope="row">Oral oksimorfon</th><td>25 mg/gün [[K8 C2 s. 1071]]</td></tr>
<tr><th scope="row">Başka opioid</th><td>Eşanaljezik doz [[K8 C2 s. 1071]]</td></tr>
</tbody></table>
<ul>
<li><b>Tolerans</b> aynı analjeziyi sürdürebilmek için daha yüksek miktara ihtiyaç duyulmasıdır. [[K8 C2 s. 1071]]</li>
<li><b>Fiziksel bağımlılık</b> ani kesme veya antagonist uygulamasından sonra yoksunluk gelişmesidir. [[K8 C2 s. 1071]]</li>
<li><b>Bağımlılık bozukluğu</b> fiziksel, ruhsal veya sosyal zarara karşın zorlayıcı kullanımın sürdüğü kronik durumdur. [[K8 C2 s. 1071]] İlk iki farmakolojik özellik tek başına bu tanıyı koydurmaz. [[K8 C2 s. 1071]]</li>
</ul>
<h3>Vizitte iki ayrı ağrı gereksinimi</h3>
<p>Opioid kullanmamış hastalarda kullanılan başlangıç ve yanıt ölçümleri burada daha az güvenilir olabilir. [[K8 C2 s. 1071]] Yüksek ağrı bildirimi beklenir ve bağımlılık ya da yan etki kaygısıyla yetersiz tedavi riski vardır. [[K8 C2 s. 1071]] Hastanın puanına derin nefes alma, öksürme ve hareket edebilme düzeyini ekleyin. [[K8 C2 s. 1071]] [[K8 C2 s. 1072]]</p>
<p>Kronik ağrısı olan herkes opioid toleranslı değildir. [[K8 C2 s. 1072]] Hastanede hedef <a href="#/dersler/agri/01a">kronik ağrı</a> için ayaktan tedaviyi kararlı ve gerektiğinde daha uygun hale getirmektir. [[K8 C2 s. 1072]] Kısa yatışta dirençli kronik ağrının çözülmesi beklenmez ve detoksifikasyon genellikle uygun bir perioperatif hedef sayılmaz. [[K8 C2 s. 1072]]</p>
<ul>
<li>Hasta, aile ve cerrahın beklentilerini öğrenin, planı erken dönemde hasta, cerrahi ekip ve hemşirelerle paylaşın. [[K8 C2 s. 1072]] Nosiseptif olmayan sıkıntı kaynaklarını da araştırın. [[K8 C2 s. 1072]]</li>
<li>Bazal gereksinimi karşılayıp kesi ağrısını ayrıca ele alın. [[K8 C2 s. 1072]] Artmış analjezik ihtiyacını öngörün, ek ilaçları ve bölgesel teknikleri değerlendirin, oral geçişi planlayın. [[K8 C2 s. 1072]]</li>
<li>Yatışta başlanan ek ilaçların kronik ağrıya etkisi sınırlı olabilir. [[K8 C2 s. 1072]] Düzenli NSAİİ kullanımı akut analjeziyi güçlendirebilir ve opioid tüketimini azaltabilir. [[K8 C2 s. 1072]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-donusum">
<h2>Yol veya opioid değişince doz nasıl karşılaştırılır?</h2>
<p class="intro">Tablo 81.7 yaklaşık başlangıç eşdeğerlerini verir ve doz hastanın yanıtına göre titre edilir. [[K8 C2 s. 1072]]</p>
<div class="viz"><div class="viz-head"><h3>Oral morfinden parenteral karşılığa, ardından bazal paya</h3></div><div data-viz="ag03b_donusum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik piston yalnızca seçilen bazal payı gösterir. Hesap bir tablo alıştırmasıdır. [[K8 C2 s. 1072]]</p></div>
<p>Opioid toleranslı hastada yalnız gerektiğinde ilaç verilen rejim önerilmez, çünkü bazal gereksinimi açıkta bırakır. [[K8 C2 s. 1072]] Bazal gereksinimi karşılamak analjeziyi iyileştirebilir ve yoksunluğu önleyebilir. [[K8 C2 s. 1072]] Oral alım başlayana kadar bu gereksinim genellikle İV yoldan karşılanabilir. [[K8 C2 s. 1072]] Kitabın İV HKA örneğinde başlangıç gereksiniminin <b>%50–100’ü</b> bazal olarak karşılanır ve kesi ağrısı için ayrıca talep dozu tanımlanır. [[K8 C2 s. 1072]] Daha yüksek talep dozu gerekebilir ve bazal akış ve talep dozu sık aralıklarla yeniden değerlendirilebilir. [[K8 C2 s. 1072]]</p>
<h3>Önce yolu, sonra ilacı okuyun</h3>
<p>Yalnız uygulama yolu değişiyorsa aynı satırda ilerleyin. [[K8 C2 s. 1072]] Örneğin morfinin oral ve parenteral karşılıkları arasındaki oran 30/10 iken hidromorfonunki 7,5/1,5’tir. [[K8 C2 s. 1072]] İlaç da değişiyorsa eski ilacın kullanılan yoldaki değerini ve yeni ilacın hedef yoldaki değerini seçin. [[K8 C2 s. 1072]]</p>
<p>Tabloda 20 mg oral oksikodon, 30 mg oral morfin ve 1,5 mg parenteral hidromorfon yaklaşık eşanaljeziktir. [[K8 C2 s. 1072]] Hastanın tedaviye yanıtı bu yaklaşık ilişkiden farklı olabilir. [[K8 C2 s. 1072]]</p>
<h3>Yaklaşık karşılıklar</h3>
<p>Her satır oral 30 mg veya parenteral 10 mg morfinle karşılaştırılır. [[K8 C2 s. 1072]] İlk değer oral, ikincisi parenteral dozu mg cinsinden gösterir. [[K8 C2 s. 1072]] Çizgi o yol için değer verilmediği anlamına gelir. [[K8 C2 s. 1072]] Transdermal hızlar ayrıca belirtilmiştir. [[K8 C2 s. 1072]]</p>
<table class="tbl"><thead><tr><th>Opioid</th><th>Oral / parenteral</th></tr></thead><tbody>
<tr><th scope="row">Morfin</th><td>30 / 10 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Buprenorfin</th><td>— / 0,4 · transdermal 7,5 µg/sa [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Butorfanol</th><td>— / 2 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Kodein</th><td>200 / 125 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Fentanil</th><td>— / 0,1 · transdermal 16,5 µg/sa [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Hidrokodon</th><td>30 / — [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Hidromorfon</th><td>7,5 / 1,5 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Levorfanol</th><td>4 / — [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Metadon</th><td>10 / 5 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Nalbufin</th><td>— / 10 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Oksikodon</th><td>20 / — [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Oksimorfon</th><td>10 / 1 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Pentazosin</th><td>150 / 60 [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Tapentadol</th><td>100 / — [[K8 C2 s. 1072]]</td></tr>
<tr><th scope="row">Tramadol</th><td>300 / — [[K8 C2 s. 1072]]</td></tr>
</tbody></table>
<p>Kitap morfine göre buprenorfin ve fentanili çok daha güçlü, butorfanol, hidromorfon, levorfanol, metadon, nalbufin, oksikodon ve oksimorfonu daha güçlü grupta gösterir. [[K8 C2 s. 1072]] Hidrokodon yaklaşık eşdeğer veya biraz daha zayıf, kodein, pentazosin ve tapentadol daha zayıf, tramadol belirgin derecede zayıf olarak sınıflanır. [[K8 C2 s. 1072]]</p>
<div class="note plain"><b>Atlas notu.</b> Tablo metadon için tek sabit oran verir; doğrusu, önceki opioid dozu yükseldikçe metadonun göreli gücü artar ve bu oranla doğrudan dönüşüm doz aşımına yol açabilir. Butorfanol, nalbufin ve pentazosin ise opioid toleranslı hastada yoksunluğu tetikleyebilir, tablo değeri bu ilaçlara geçişi güvenli kılmaz.</div>
<h3>Örnek hesap</h3>
<p>Oral morfin 60 mg/gün için 60 × 10 / 30 işlemi yaklaşık 20 mg/gün parenteral morfin karşılığı verir. [[K8 C2 s. 1071]] [[K8 C2 s. 1072]] Bunun %50–100’ü 10–20 mg/gün bazal karşılıktır. [[K8 C2 s. 1072]] Kesi ağrısının talep dozu bu hesaba dahil değildir. [[K8 C2 s. 1072]]</p>
<div class="card"><h3>İki fentanil değerini ayırın</h3>
<p>Tolerans tanımında en az bir haftalık düzenli kullanımı değerlendirirken transdermal fentanil için 25 µg/sa okunur. [[K8 C2 s. 1071]] Eşanaljezi tablosunda ise oral 30 mg morfin karşısında fentanil için parenteral 0,1 mg ve transdermal 16,5 µg/sa yer alır. [[K8 C2 s. 1072]]</p></div>
<p>Bir opioidi tolere edemeyen hastada yan etkileri farklı olabilecek başka bir ajan düşünülebilir. [[K8 C2 s. 1072]] Seçilen ilacın adından çok yaklaşık eşanaljezik karşılığın ve bireysel yanıtın değerlendirilmesi önemlidir. [[K8 C2 s. 1072]] Nöroaksiyel opioidler teorik olarak analjeziyle birlikte yoksunluğu da önleyebilir. [[K8 C2 s. 1072]] [[K8 C2 s. 1073]] Yine de perioperatif yoksunluğu tanıyıp tedavi etmeye hazır olunmalıdır. [[K8 C2 s. 1072]] [[K8 C2 s. 1073]]</p>
</section>

<section class="wrap blk ders-sec" id="ag03b-gecis">
<h2>İV tedaviden taburculuk düzenine geçiş</h2>
<p class="intro">Oral alım başlayınca düzenli kontrollü salımlı opioid ve gerektiğinde hızlı salımlı kısa etkili opioid birlikte düşünülebilir. [[K8 C2 s. 1073]]</p>
<div class="viz"><div class="viz-head"><h3>Ağrısı büyük ölçüde kontrol edilen hastada eşdeğerin paylaşımı</h3></div><div data-viz="ag03b_gecis"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Eğriler şematiktir. Halka, ağrı büyük ölçüde kontrol altına alındığında düşünülebilecek paylaşımı gösterir. [[K8 C2 s. 1073]]</p></div>
<p>Geçiş 24 saatte tamamlanabilir ancak zor olgularda uzayabilir. [[K8 C2 s. 1073]] Yüksek bazal İV infüzyon aniden kesilmez, sürekli salımlı preparatın geç başlayan etkisi gözetilerek kademeli azaltılır. [[K8 C2 s. 1073]]</p>
<ul>
<li>Yanıt hem hastalar arasında hem aynı hastada zamanla değişir. [[K8 C2 s. 1073]] Eksik çapraz tolerans nedeniyle yeni opioid beklenenden güçlü etki gösterebilir ve erken postoperatif ağrı hızla azalabilir. [[K8 C2 s. 1073]]</li>
<li>Ağrı büyük ölçüde kontrol altındaysa kitap yaklaşık eşdeğerin %50–75’ini sürekli salımlı opioide veya transdermal fentanile, kalanını gerektiğinde kısa etkili opioide ayırmayı olası bir başlangıç olarak anlatır. [[K8 C2 s. 1073]] Ek titrasyon gerekebilir. [[K8 C2 s. 1073]]</li>
<li>Düşük doz ketamin için varsa yatan hasta ağrı servisine danışılabilir. [[K8 C2 s. 1073]] Kitap bazal infüzyon, ketaminle HKA, opioid ile kombine HKA, subkutan ve oral uygulamalardan söz eder. [[K8 C2 s. 1073]] Sürekli opioide kıyasla analjezi daha iyi, solunum depresyonu daha seyrek ve gastrointestinal etki daha sınırlı olabilir. [[K8 C2 s. 1073]]</li>
</ul>
<h3>Buprenorfin kullanan hasta</h3>
<p>Kısmi µ agonisti buprenorfin tam agonistlerin etkisini sınırlayabilir. [[K8 C2 s. 1073]] Reseptörden ayrılma süresi değiştiği için morfin, oksikodon veya hidromorfonun tam etkisinin ne zaman ortaya çıkacağını kestirmek güçtür. [[K8 C2 s. 1073]] Önceden uygun görünen doz sonradan solunum depresyonu ve başka doza bağlı sorunlara yol açabilir. [[K8 C2 s. 1073]] <a href="#/dersler/farmakoloji/10b">Opioid ve antagonist farmakolojisi</a></p>
<ul>
<li><b>Kesme kararının riski.</b> Bu baskı ameliyattan 3 gün önce kesme seçeneğini tartışır ancak ilk anestezi görüşmesi ameliyata çok yakın olabilir. [[K8 C2 s. 1073]] Opioid kullanım bozukluğunda kesme yoksunluğu, tam agonistle ikame ise nüksü tetikleyebilir. [[K8 C2 s. 1073]]</li>
<li><b>Devam edilen tedavi.</b> Başlangıç dozu dilaltı veya transdermal yolla sürdürülebilir, acil perioperatif dönemde gerekirse İV eşdeğer değerlendirilebilir. [[K8 C2 s. 1073]] Sabit buprenorfine ek tam agonist titre edilebilir veya klonidin, ketamin, lidokain ve deksmedetomidin gibi ek ilaçlar seçilebilir. [[K8 C2 s. 1073]]</li>
<li><b>Büyük ve ağrılı cerrahi.</b> Bazı yazarlar yoksunluğu önlemek için önceden kısa etkili opioide ya da uzun yarı ömürlü tam agonist metadona geçişi tartışmıştır. [[K8 C2 s. 1073]] Metadon ilaç destekli tedavinin sürdürülmesine katkı sağlayabilir. [[K8 C2 s. 1073]]</li>
<li><b>Devamlılık.</b> Akut ağrı ekibi, cerrah ve buprenorfini reçeteleyen hekim hastanın reçeteli dozuna dönüşünü birlikte planlar. [[K8 C2 s. 1073]] Geçişin güçlüğü nedeniyle birçok anestezist buprenorfini sürdürüp multimodal tedaviyi güçlendirmeyi tercih eder. [[K8 C2 s. 1073]] Mümkünse rejyonal anestezi ve lokal infiltrasyon eklenir. [[K8 C2 s. 1073]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-cocuk">
<h2>Çocuk ağrıyı bildiremiyorsa nasıl değerlendirilir?</h2>
<p class="intro">Bebeğin ağrıyı duymadığı, hatırlamadığı veya ağrının zararsız olduğu varsayımı tedaviyi aksatır. [[K8 C2 s. 1073]]</p>
<div class="viz"><div class="viz-head"><h3>Ağrı şiddetine göre uygulama yolu</h3></div><div data-viz="ag03b_cocuk"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Şematik aralıklar orta şiddette örtüşür. Uygulama araçları örnektir. [[K8 C2 s. 1074]]</p></div>
<p>Çocuklarda akut ağrı sıklıkla yetersiz tedavi edilir ve kötü kontrol morbiditeyi veya mortaliteyi artırabilir. [[K8 C2 s. 1073]] Anatomik, fizyolojik ve farmakolojik farklara gelişim, biliş ve duygusal durumun etkileri eklenir. [[K8 C2 s. 1073]] Küçük çocuklarda öz bildirimi kolaylaştıran özel ölçekler, konuşamayanlarda davranış ve fizyolojik bulgular kullanılır. [[K8 C2 s. 1074]] Zihinsel yetersizlik değerlendirmeyi zorlaştırabilir ve düzenli tekrar değerlendirmesi önemlidir. [[K8 C2 s. 1074]]</p>
<p>Planı ameliyattan önce çocuk ve aileyle konuşmak, ağrı ve ilaçla ilgili kaygıları ele almak, yan etkileri yönetmek uyumu kolaylaştırır. [[K8 C2 s. 1074]] Hafif ve orta ağrıda oral yol, orta ve şiddetli ağrıda İV veya rejyonal analjezi uygundur. [[K8 C2 s. 1074]] Kas içi enjeksiyon önerilmez. [[K8 C2 s. 1074]] Ağrılıdır, emilimi değişkendir ve iğne korkusu çocuğun ağrısını gizlemesine yol açabilir. [[K8 C2 s. 1074]]</p>
<h3>Çocuk HKA kullanabilir mi?</h3>
<ul>
<li>Fiziksel ve bilişsel yeterliliği olan çocuklar 4 yaşında bile İV HKA kullanabilir. [[K8 C2 s. 1074]] Çocuk gereksinimine göre analjeziyi yönetebilir. [[K8 C2 s. 1074]] Kullanamıyorsa sürekli infüzyon veya aralıklı İV opioid etkili olabilir. [[K8 C2 s. 1074]]</li>
<li>Morfin karşılaştırma standardıdır ancak eşanaljezik dozda hidromorfona belirgin üstünlüğü yoktur. [[K8 C2 s. 1074]] Kitap toksik metaboliti ve daha iyi seçenekler nedeniyle çocuk ve erişkinde meperidinden kaçınılmasını önerir. [[K8 C2 s. 1074]]</li>
<li>Bir meta-analizde İV HKA’ya bazal infüzyon eklendiğinde solunumsal olay artışı erişkinlerde görülmüş, çocuklarda gösterilmemiştir. [[K8 C2 s. 1074]] Seçilmiş durumlarda ebeveyn veya hemşire kontrollü uygulama etkili olabilir. [[K8 C2 s. 1074]] Bazı veriler fazladan yan etki göstermese de yaklaşık %1,7 önemli solunum depresyonu bildirildiğinden yakın izlem gerekebilir. [[K8 C2 s. 1074]]</li>
<li>Her yolla opioid solunum depresyonu yapabilir ancak klinik olarak önemli depresyon çocukta görece seyrektir. [[K8 C2 s. 1074]] Nöroaksiyel, İV veya kas içi uygulama sonrası erişkinlerde görülen tekrarlayıcı belirgin desatürasyon örüntüsü çocuklarda aynı biçimde bildirilmemiştir. [[K8 C2 s. 1074]]</li>
</ul>
<h3>Opioid gereksinimini azaltmak</h3>
<p>NSAİİ veya parasetamol analjeziyi artırıp opioid tüketimini, bulantı ve kusmayı azaltabilir. [[K8 C2 s. 1074]] Bu baskıda rektal parasetamol için 40 mg/kg ardından 6 saat arayla üç kez 20 mg/kg ile daha uygun serum düzeylerine ulaşılabileceği aktarılır. [[K8 C2 s. 1074]] Kitap seçilmiş durumlarda ketamin ve tramadolü de tartışır. [[K8 C2 s. 1074]]</p>
<div class="note plain"><b>Atlas notu.</b> Kitap tramadol için yaş sınırı vermez; FDA 2017’den beri 12 yaş altında ve 18 yaş altında tonsillektomi veya adenoidektomi sonrasında kullanımını kontrendike sayar.</div>
<ul>
<li><a href="#/dersler/klinik/36a">Çocuklarda rejyonal anestezi</a> için ultrason eşliğinde periferik veya nöroaksiyel yöntemler, tek doz ya da sürekli epidural kullanılabilir. [[K8 C2 s. 1074]] Torakal, lomber veya kaudal yerleşim genellikle genel anestezi altında yapılır. [[K8 C2 s. 1074]] Kaudal yoldan kateter hedef dermatoma doğru kraniyale ilerletilebildiğinden bu yaklaşım sık kullanılır. [[K8 C2 s. 1074]]</li>
<li>İğne veya kateterden lokal anestezik, opioid ya da ikisi birlikte verilebilir ve klonidin analjeziyi güçlendirebilir. [[K8 C2 s. 1074]] Yenidoğanda düşük α₁-asit glikoprotein ve karaciğerin amidleri metabolize etme kapasitesinin sınırlılığı nedeniyle maksimum infüzyon dozu daha düşük olabilir. [[K8 C2 s. 1074]]</li>
<li>Devamlı kaudal epiduralde kolonizasyon görece sık, enfeksiyon çok seyrektir. [[K8 C2 s. 1074]] Sürekli periferik kateterler ve topikal lokal anestezikler de kullanılabilir. [[K8 C2 s. 1074]] Fıtık onarımı, orşiopeksi, torakotomi ve ortopedik girişimler rejyonal yöntemlerden yarar görebilir. [[K8 C2 s. 1074]]</li>
<li>Sistemik opioidlerle karşılaştırma verisi sınırlı olsa da epiduralle erken ekstübasyon, bağırsak işlevinin erken dönüşü ve daha kısa yatış olasıdır. [[K8 C2 s. 1074]] Akupunkturun katkısını göstermek için daha büyük randomize çalışmalar gerekir. [[K8 C2 s. 1074]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-osa">
<h2>Oksijen desteği alan hasta neden hâlâ riskte?</h2>
<p class="intro">Morbid obezitede OSA olsun veya olmasın, oksijen desteğine rağmen sık desatürasyon olabilir. [[K8 C2 s. 1075]]</p>
<div class="viz"><div class="viz-head"><h3>Obstrüksiyon sırasında hava akımı ve dolaşım</h3></div><div data-viz="ag03b_osa"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Farinks kesiti ve izler şematiktir. Dolaşım değişiklikleri olası bir yanıtı gösterir. [[K8 C2 s. 1075]]</p></div>
<p>Obezite ve OSA ayrı durumlardır, OSA obezlerde daha sık görülür ve her ikisi de postoperatif komplikasyon riskini artırabilir. [[K8 C2 s. 1074]] [[K8 C2 s. 1075]] Erken postoperatif uyku bozulması morbiditeyi ve hastanın bildirdiği sonuçları etkileyebilir. [[K8 C2 s. 1075]] En iyi analjezi ve izlem düzeni kesinleşmemiştir. [[K8 C2 s. 1075]]</p>
<p>Kitap <a href="#/dersler/klinik/30a">obezite, morbid ve süpermorbid obezite</a> için sırasıyla VKİ &gt;30, &gt;40 ve &gt;60 kg/m² tanımlarını kullanır. [[K8 C2 s. 1075]] Çocuk ve ergenler dahil farklı etnik, eğitim ve gelir gruplarında yaygın artış bildirir. [[K8 C2 s. 1075]] OSA ile pulmoner ve sistemik hipertansiyon, kardiyomiyopati ve olasılıkla miyokart enfarktüsü riski artar. [[K8 C2 s. 1075]]</p>
<h3>Uykudan arrest riskine</h3>
<p>Özellikle hızlı göz hareketi uykusunda damak, dil veya epiglot arkasındaki farinks kollabe olabilir. [[K8 C2 s. 1075]] Atakta hipoksi, bradiaritmi veya taşiaritmi, miyokart iskemisi, sol ventrikül atım hacmi ve kalp debisinde ani azalma, pulmoner ve sistemik basınçta artış görülebilir. [[K8 C2 s. 1075]]</p>
<p>OSA solunum arresti riskini artırabilir. [[K8 C2 s. 1075]] Morbid obezitede OSA’nın ek postoperatif hipoksemi riski ne kadar artırdığı açık değildir. [[K8 C2 s. 1075]] Sedatif opioid dozları ve benzodiazepinler sık hipoksemi ve apneye yol açabilir. [[K8 C2 s. 1075]]</p>
<ul>
<li><b>Opioid tüketimini sınırlayın.</b> Kitap benzodiazepinlerden kaçınmayı, NSAİİ, klonidin, ketamin ve deksmedetomidin gibi ek seçenekleri değerlendirmeyi anlatır. [[K8 C2 s. 1075]] Tramadol de metinde tartışılan ajanlardandır. [[K8 C2 s. 1075]]</li>
<li><b>Bölgesel seçenekleri değerlendirin.</b> Lokal anestezik temelli epidural, periferik blok ve lokal infiltrasyon solunum depresyonu ve arrest riskini azaltabilir. [[K8 C2 s. 1075]]</li>
<li><b>Öneriyle kanıtı ayırın.</b> Kitabın aktardığı ASA uzmanları perioperatif riski artmış hastada sistemik opioid yerine rejyonal teknikleri, nöroaksiyel analjezide opioidi dışlamayı ve opioid tasarrufu için NSAİİ kullanımını destekler. [[K8 C2 s. 1075]]</li>
<li><b>Bazal infüzyon tartışmalıdır.</b> Solunum depresyonu bakımından epidural opioidlerin kas içi veya İV opioide üstünlüğü kesinleşmemiştir. [[K8 C2 s. 1075]] Sistemik HKA’da bazal opioidden kaçınmanın olumsuz sonuçları azaltıp azaltmadığı konusunda uzmanlar uzlaşamamıştır. [[K8 C2 s. 1075]] Güçlü öneriler için randomize çalışma verileri yetersizdir. [[K8 C2 s. 1075]]</li>
</ul>
</section>

<section class="wrap blk ders-sec" id="ag03b-aps">
<h2>Yatan hastanın ağrısını hangi ekip üstlenir?</h2>
<p class="intro">Akut Ağrı Servisi (APS, kitapta AAS) ameliyat dışı akut ağrıyı ve kronik ağrının akut alevlenmesini de kapsar. [[K8 C2 s. 1075]]</p>
<div class="viz"><div class="viz-head"><h3>Hasta grubuna göre hizmet kapsamını izleyin</h3></div><div data-viz="ag03b_aps"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Olgu ve belgeler şematiktir. Halkalar hizmetlerin kapsamını gösterir. Alanlar hasta sayısıyla orantılı değildir. [[K8 C2 s. 1075–1076]]</p></div>
<table class="tbl"><thead><tr><th>Hizmet</th><th>Kimleri izler?</th></tr></thead><tbody>
<tr><th scope="row">Rejyonal anesteziyoloji ağrı servisi (RAAS)</th><td>Anestezi uzmanının postoperatif ağrı için kateter yerleştirdiği hastaları izler. [[K8 C2 s. 1075]]</td></tr>
<tr><th scope="row">Perioperatif ağrı servisi (PAS)</th><td>İlaç veya kateterle yalnız perioperatif ağrıya bakar. [[K8 C2 s. 1075]]</td></tr>
<tr><th scope="row">APS / Akut Ağrı Tıbbı (AAT)</th><td>Tüm yatan hastaların akut ağrısıyla ilgilenir. [[K8 C2 s. 1075]] Orak hücre hastalığı, pankreatit veya inflamatuvar bağırsak hastalığının ağrılı alevlenmeleri de buna girer. [[K8 C2 s. 1075]]</td></tr>
</tbody></table>
<p>Hastanenin modeli yerel uzmanlığa, bütçeye ve hasta profiline bağlıdır. [[K8 C2 s. 1075]] Dar kapsamlı servislerde kalan ihtiyacı kronik ağrı ekipleri karşılayabilir. [[K8 C2 s. 1075]] Rejyonal anestezi ekipleri tüm yatan hastalara açıldıkça ayaktan kronik ağrı hekiminin hastane içindeki yükü azalabilir. [[K8 C2 s. 1075]]</p>
<h3>Kutu 81.2 ile servis kurma</h3>
<ul>
<li><b>Eğitim.</b> Anestezistler, varsa asistan ve yan dal öğrencileri, cerrahlar, hemşireler, eczacılar, hastalar ve aileleri için eğitim planlanır. [[K8 C2 s. 1076]] Sigorta kuruluşları ve hastane yöneticileri de eğitimin muhatabıdır. [[K8 C2 s. 1076]]</li>
<li><b>Yönetim.</b> Ekonomi, ekipman değerlendirmesi, klinik personel ve sekreterya desteği, kurumsal görevler, kalite güvencesi ve iyileştirme ile varsa araştırma planlanır. [[K8 C2 s. 1076]]</li>
<li><b>Hemşirelik.</b> Sürekli ve hizmet içi eğitim, hasta bakım rolleri, politika ve işlemler tanımlanır. [[K8 C2 s. 1076]] Varsa ağrı servisi hemşiresi ile kalite güvencesi ve iyileştirme çalışmaları bu yapıya katılır. [[K8 C2 s. 1076]]</li>
<li><b>Kayıt.</b> Kurum politika ve işlemleri, yatak başı ağrı değerlendirme çizelgesi, günlük konsültasyon notları, eğitim paketleri ve protokole bağlı istem setleri hazırlanır. [[K8 C2 s. 1076]]</li>
</ul>
<h3>Maliyet ve sonuçlar</h3>
<p>Kuruluş ve devamlılık için ulusal, kurumsal ve bölüm düzeyinde destek ve finansman gerekir. [[K8 C2 s. 1075]] ABD’de daha kapsamlı hizmet beklentisi ile azalan geri ödemeler çelişir. [[K8 C2 s. 1075]] Büyük hastanelerin teknolojik yöntemlere ve rejyonal analjeziye erişimi, eğitim hastanelerinin protokollü resmi servis kurma olasılığı daha yüksektir. [[K8 C2 s. 1075]]</p>
<p>İki sistematik derleme ağrı skorlarının düşebileceğini düşündürür ancak bulantı, kusma, memnuniyet ve toplam maliyete etki belirsizdir. [[K8 C2 s. 1075]] Personel, ekipman ve ilaç giderlerini kapsayan yeterli farmakoekonomik kanıt yoktur. [[K8 C2 s. 1075]] [[K8 C2 s. 1076]] Epidural analjezi yoğun bakım süresi ve komplikasyonları azaltarak giderleri düşürebilir. [[K8 C2 s. 1076]]</p>
<p>Bir randomize çalışmada anestezist liderliğinde hemşire temelli APS ve HKA, sistemik bolus opioidlerle karşılaştırılmıştır. [[K8 C2 s. 1076]] Seçilmiş büyük cerrahilere genişletilen hizmet maliyet etkin olabilir ancak evrensel bir finansman modeli yoktur. [[K8 C2 s. 1076]] Akut ve kronik bakım rollerini bütünleştirmek gereksiz maliyeti azaltıp sürekliliği artırabilir. [[K8 C2 s. 1076]]</p>
<p>Rejyonal anestezi eğitimine kronik ağrının yatış sırasında yönetimi, uzun süreli tedavinin korunması ve akut tedaviyle etkileşimi de girer. [[K8 C2 s. 1076]] Blok becerileri, nosisepsiyon ve ilaç bilgisi ile akut ve kronik ağrı deneyimi anestezistin APS liderliğini destekler. [[K8 C2 s. 1076]] Preoperatif değerlendirme ve yoğun bakımla birlikte bu görev ameliyathane dışındaki danışmanlık rolünü genişletir. [[K8 C2 s. 1076]]</p>
</section>
<section class="wrap blk ders-sec" id="ag03b-p1"><h2>Part I · Çoklu doğru / yanlış</h2>
<p>Her önermeyi bağımsız değerlendirin.</p>
<div data-viz="mtf" data-q="ag03b-1"></div>
<div data-viz="mtf" data-q="ag03b-2"></div>
<div data-viz="mtf" data-q="ag03b-3"></div></section>

<section class="wrap blk ders-sec" id="ag03b-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><h3>Vizitte oral tedaviye ara verilmiş</h3>
<p>Kitaptaki tolerans ölçütünü örnek alın. [[K8 C2 s. 1071]] En az bir haftadır düzenli oral morfin 60 mg/gün kullanan hasta ameliyat sonrası henüz oral alamıyor. [[K8 C2 s. 1071]] [[K8 C2 s. 1072]] Bazal gereksinimle kesi ağrısını nasıl ayırır, hastayı oral tedaviye nasıl döndürürsünüz?</p></div>
<h3>Cevap iskeleti</h3>
<ol class="iskelet">
<li>İlacın yolunu, düzenli kullanım süresini ve dozunu doğrularım. [[K8 C2 s. 1071]] Toleransı kullanım bozukluğuyla bir tutmam. [[K8 C2 s. 1071]]</li>
<li>Hastanın ağrı puanıyla birlikte öksürme, derin soluma ve hareketini değerlendiririm. [[K8 C2 s. 1071]] [[K8 C2 s. 1072]]</li>
<li>30 mg oral morfin yaklaşık 10 mg parenteral morfine karşılık gelir, dolayısıyla 60 mg/gün için yaklaşık karşılık 20 mg/gündür. [[K8 C2 s. 1072]]</li>
<li>Kitaptaki %50–100 bazal pay örneğini anlatır, kesi ağrısına ayrı talep dozu ayırırım. [[K8 C2 s. 1072]] İhtiyacı ve yan etkileri yeniden değerlendiririm. [[K8 C2 s. 1072]]</li>
<li>Rejyonal yöntem ve düzenli ek analjezik seçeneklerini ekiple görüşürüm. [[K8 C2 s. 1072]] Yoksunluğu izlerim. [[K8 C2 s. 1073]]</li>
<li>Oral alım dönünce sürekli salımlı tedavinin geç başlangıcını gözetir, yüksek İV bazal infüzyonu kademeli azaltırım. [[K8 C2 s. 1073]] Ağrıdaki değişime göre titre ederim. [[K8 C2 s. 1073]]</li></ol>
<p class="note"><b>Çizin/Anlatın.</b> Oral dozdan parenteral karşılığa giden oranı yazın ve bazal ile talep bileşenlerini ayrı çizin. [[K8 C2 s. 1072]] Oral geçişteki %50–75 payının hangi koşulda düşünüldüğünü açıklayın. [[K8 C2 s. 1073]]</p>
<h3>Ek sorular</h3><ul><li>OSA eşlik ediyorsa opioid gereksinimini nasıl sınırlarsınız?</li><li>Buprenorfin kullanan hastada tam agonistin etkisi neden zamanla değişebilir?</li><li>Yatış sırasında kronik ağrı alevlenirse hangi servis devreye girebilir?</li></ul></section>

<section class="wrap blk ders-sec" id="ag03b-ozet"><h2>Özet</h2>
<ul class="ozet">
<li>Kesiyle uyumlu epidural daha az ilaçla ağrıyı kontrol etmeye yardımcı olabilir. [[K8 C2 s. 1065]] [[K8 C2 s. 1066]]</li>
<li>Kalıcı veya artan motor blok hemen değerlendirilir. [[K8 C2 s. 1066]]</li>
<li>HKEA’da solüsyon, bazal hız, ihtiyaç dozu ve kilit birlikte okunur. [[K8 C2 s. 1067]]</li>
<li>Eşanaljezi yaklaşık bir başlangıç verir ve bazal gereksinim ile kesi ağrısı ayrı ele alınır. [[K8 C2 s. 1072]]</li>
<li>Yüksek bazal İV opioid oral geçişte kademeli azaltılır. [[K8 C2 s. 1073]]</li>
<li>OSA’da opioid tasarrufu önemlidir ve oksijen desteği desatürasyonu dışlamaz. [[K8 C2 s. 1075]]</li>
<li>APS tıbbi ve cerrahi akut ağrıyı kapsar, hemşirelik ve kayıt düzeni hizmetin parçasıdır. [[K8 C2 s. 1075]] [[K8 C2 s. 1076]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="03b"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/agri/03a">← Akut–kronik ağrı dönüşümü, preventif analjezi, NNT grafiği, İV HKA ve nöroaksiyel opioid BOS farmakokinetiği</a><a href="#/dersler/agri">İçindekiler →</a></nav></section>`
};
