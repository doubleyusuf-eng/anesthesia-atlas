VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb07b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${bas.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['sak', 'SAK ve yeniden kanama'],
    ['hidro', 'Akut hidrosefali'],
    ['kalp', 'Nörojenik kalp ve akciğer'],
    ['gsi', 'Gecikmiş serebral iskemi'],
    ['na', 'Hiponatremi'],
    ['inme', 'İskemik inme'],
    ['isk', 'İntraserebral kanama'],
    ['status', 'Status epileptikus'],
    ['gbs', 'Guillain–Barré'],
    ['mg', 'Myastenik kriz'],
    ['ssse', 'Menenjit ve ensefalit'],
    ['postop', 'Kraniyotomi sonrası'],
    ['bo', 'Beyin ölümü'],
    ['etik', 'Etik ve bağış yolu'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/yogun/07b'] = {
    grup: 'dersler',
    eyebrow: 'Yoğun bakım · Bölüm 7 · Ders 07b · Miller ek',
    baslik: 'SAK/vazospazm, İSH, status epileptikus, GBS/MG krizi, SSS enfeksiyonları ve beyin ölümü tanı/etik ilkeleri',
    lede: `Nörolojik acillerin ortak sorusu şudur: Hangi komplikasyon ne zaman gelir ve hangi eşikte müdahale edilir? Ders, subaraknoid kanamadan beyin ölümüne bu sırayı izler. ${K8('1123–1131')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb07b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb07b-sak">
  <h2>Subaraknoid kanama: önce yeniden kanamayı önle</h2>
  <p class="intro">Subaraknoid kanama (SAK) her gün başka bir tehlike getirir. İlk 24 saatin tehlikesi yeniden kanamadır; mortaliteyi %70’e varan oranda artırır. ${K8(1123)}</p>
  ${sekil('zaman', 'SAK takvimi: hangi gün neyi bekleriz?', `Risk yükseklikleri nitelseldir; gün ve yüzdeler kitaptandır. ${K8('1123–1124')}`)}
  <p>İnmelerin %80–90’ı iskemik, %10–20’si hemorajiktir. Hemorajik inmede yoğun bakım yatışı en uzun, morbidite ve mortalite en yüksektir. SAK bütün inmelerin %5’inden azıdır ve çoğu anevrizmaldır. ${K8(1123)}</p>
  ${tablo(['Anevrizmal SAK', 'Bilgi'], [
    ['Yıllık insidans (100.000 kişide)', `Çin 2; Orta ve Güney Amerika 4,2; ABD 8–15; Finlandiya ve Japonya 19–23 ${K8(1123)}`],
    ['Kimde?', `Kadınlarda 1,24 kat fazla; siyahlarda ve Hispaniklerde beyazlardan yüksek. Çoğu 40–60 yaş, ortalama 55 ${K8(1123)}`],
    ['Risk etkenleri', `Sigara, hipertansiyon, ağır alkol, sempatomimetik ajanlar, ailede SAK, önceden SAK ${K8(1123)}`],
    ['Ölüm', `Hastaneye varmadan %10–15; ilk 48 saatte %25. Başlıca neden ilk kanama, sonra yeniden kanama. Vaka ölüm oranı %50’den %33’e inmektedir ${K8(1123)}`]
  ])}
  <p>Sonucu en güçlü belirleyen iki şey nörolojik tablo ve kanın miktarıdır. Yüksek Hunt–Hess ve Dünya Nöroşirürji Dernekleri Federasyonu (WFNS) evresi kötü sonuçla ilişkilidir; skalalar ve Fisher tabloları <a href="#/dersler/yogun/07a">Ders 07a</a>’dadır. ${K8(1123)}</p>
  <p><strong>Erken beyin hasarı</strong> ilk 72 saatte gelişir: geçici global iskemi, yüksek intrakraniyal basınç (İKB) ve kanın toksisitesi. Serebral kan akımı ve mikrodolaşımdaki değişiklikler, ödem ve sempatik yanıt nörolojik ve sistemik komplikasyonlara yol açabilir. Kan basıncı ve oksijenasyon bu dönemde kritiktir; hasta olabildiğince çok sayıda SAK hastası izleyen merkezde, nöroyoğun bakımda izlenir. ${K8(1123)}</p>
  <h3>Anevrizmayı güvenceye almak</h3>
  ${sekil('anevrizma', 'Klips ve koil anevrizmayı nasıl kapatır?', K8(1123))}
  <ul>
    <li><strong>Yeniden kanama riski:</strong> ilk 24 saatte %4–15; sonraki 2–4 hafta günde %1–2; ilk 6 aydan sonra yılda %2–4. ${K8(1123)}</li>
    <li><strong>Zaman:</strong> rüptüre anevrizma en kısa sürede, ideal olarak ilk 24 saatte kapatılır. Hangi yöntem seçilirse seçilsin gecikme olmamalıdır. ${K8(1123)}</li>
    <li><strong>Yöntem:</strong> yer, boyut ve morfoloji uygunsa ilk seçenek endovasküler koillemedir. Bazı anevrizmalar klipslemeye daha uygundur. ${K8(1123)}</li>
    <li><strong>Gecikme kaçınılmazsa:</strong> K8, aminokaproik asit ya da traneksamik asitle 72 saatten kısa tedavi önerir. ${K8(1123)}</li>
    <li><strong>Kapatılana kadar:</strong> Kutu 84.3 sistolik basıncın 140 mmHg’nin altında tutulmasını önerir; nöbet profilaksisi düşünülebilir. ${K8('1123–1124')}</li>
  </ul>
  <div class="note plain"><b>Atlas notu.</b> Kitap, gecikmede kısa süreli antifibrinolitik önerir; 2023 AHA/ASA kılavuzu ise fonksiyonel sonucu iyileştirmediği için rutin kullanımı önermez. ${K8(1123)}</div>
  <p>Anestezi yönetimi: <a href="#/dersler/klinik/08b">intrakraniyal anevrizma</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb07b-hidro">
  <h2>Akut hidrosefali: BOS yolu tıkanır ya da emilim bozulur</h2>
  <p class="intro">SAK’tan sonra hastaların %25–30’unda akut hidrosefali gelişir. Acil ventrikülostomi hayat kurtarabilir. ${K8(1123)}</p>
  ${sekil('hidro', 'Kan BOS’u nerede durdurur?', `Şematik. ${K8(1123)}`)}
  <ul>
    <li><strong>Klinik:</strong> stupor ve komaya ilerleyen kötüleşme; daha sinsi olarak bakış felci, pupil bozukluğu ve bilişsel yavaşlama. ${K8(1123)}</li>
    <li><strong>Tanı:</strong> BT’de genişlemiş ventriküller erken drenajın yolunu açar. ${K8(1123)}</li>
    <li><strong>Dren ne zaman çıkar?</strong> Dışarı drenaj gereksinimi bitip İKB stabil olunca. ${K8(1123)}</li>
    <li><strong>Geç dönem:</strong> bazı hastalarda hidrosefali 3–21 gün sonra ortaya çıkar. Hastaların %20’sine kronik hidrosefali için ventriküloperitoneal şant gerekir. ${K8(1123)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-kalp">
  <h2>Sempatik fırtına: sersemlemiş miyokard ve akciğer ödemi</h2>
  <p class="intro">SAK’ta kalp ve akciğer, koroner hastalık olmadan da bozulur. Sorumlu tutulan, artan katekolamin ve sempatik tonustur. ${K8(1123)}</p>
  ${sekil('kalp', 'SAK’ta EKG: hangi iz, hangi sonraki adım?', `Dalga biçimleri şematiktir. ${K8('1123–1124')}`)}
  <ul>
    <li><strong>EKG:</strong> sinüs taşikardisi, sivri ya da negatif T, QT uzaması, ST çökmesi ya da yükselmesi. Sıktır ve geçicidir, ama sonucu öngörmez gibi görünmektedir. ${K8(1123)}</li>
    <li><strong>Troponin:</strong> hastaların yaklaşık %30’unda yükselir. Daha fazla kanama, hemodinamik dalgalanma ve kötü sonuçla ilişkilidir; aterosklerotik hastada gerçek iskemiyi gösterebilir. ${K8(1124)}</li>
    <li><strong>Nörojenik sersemlemiş miyokard:</strong> anormal ekokardiyografi hastaların %8 kadarında bildirilir. Kötü evreli hastada ani hipoksemi ve kardiyojenik şok yapabilir, pulmoner ödem eşlik edebilir. Kontraktilite belirgin azalabilir, ancak tablo geri dönüşümlüdür. ${K8(1123)}</li>
    <li><strong>Görünüm:</strong> <a href="#/dersler/klinik/35b">takotsubo</a>ya benzer. Bazı adrenoreseptör genotiplerinde katekolamin duyarlılığı artar. Kardiyak hasar ve işlev bozukluğu riski 3–4,8 kat yüksektir. ${K8('1123–1124')}</li>
    <li><strong>Akciğer:</strong> yaklaşık %17’sinde ARDS dahil ciddi disfonksiyon gelişir; kötü nörolojik sonuçla ilişkilidir. Nörojenik pulmoner ödemde damar geçirgenliği artar; ventilatöre bağlı hastada enfeksiyon da sıktır. ${K8(1124)}</li>
  </ul>
  <h3>Kardiyovasküler strateji</h3>
  <p>Kalp yetersizliği hem gecikmiş iskeminin hem de yüksek İKB’nin tedavisini kısıtlar. Kitabın Kutu 84.3 listesi: ${K8(1124)}</p>
  ${tablo(['Durum', 'Yapılacak'], [
    ['Her hasta', `Anevrizma açıkken sistolik &lt;140 mmHg; övolemi (profilaktik hipervoleminin yeri yok); nimodipin ${K8(1124)}`],
    ['Anevrizma kapatıldı', `Kan basıncı ve kalp debisi hedeflerini yeniden belirleyin ${K8(1124)}`],
    ['QTc uzun ya da ST değişmiş', `Troponin bakın; yüksekse ekokardiyografi ${K8(1124)}`],
    ['Hemodinamik bozukluk ya da kalp yetersizliği kuşkusu', `Ekokardiyografi; kalp debisi izlemi; vazopresörü debi ve basınca göre seçin ${K8(1124)}`],
    ['Dengesiz hastada anevrizma', `En pratik yöntemle kapatmayı düşünün ${K8(1124)}`],
    ['İzole duvar hareket bozukluğu + yükselen troponin', `Koroner kateterizasyon yalnız burada; mümkünse önce anevrizmayı koilleyin ${K8(1124)}`],
    ['Gecikmiş serebral iskemi', `Kutu 84.3’te övolemi veya hafif hipervolemi, ana metinde övolemi, vazopresör, debi izlemi; perfüzyon hedefine göre titrasyon ${K8(1124)}`],
    ['Transfüzyon', `Kutu 84.3’te hematokrit hedefi &gt;%25’tir ${K8(1124)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="yb07b-gsi">
  <h2>Gecikmiş serebral iskemi: vazospazmdan fazlası</h2>
  <p class="intro">Gecikmiş serebral iskemi (GSİ) SAK’ın en ağır komplikasyonlarındandır. Vazospazm bir nedenidir, ama tek nedeni değildir. ${K8(1124)}</p>
  <p>Hastaların yaklaşık üçte birinde belirtiler 3–5. günlerde başlar. Sıklık 5–7. günlerde doruk yapar, 2–4 haftada azalır. Anjiyografik vazospazm %70’inde görülürken semptomlu olan yalnız %30–40’tır. Bazı GSİ hastalarında ise hiç vazospazm yoktur. ${K8(1124)}</p>
  <p>Araştırılan öteki mekanizmalar: mikrodolaşım bozukluğu, mikrotromboz, kortikal yayılan depolarizasyon ve nöroinflamasyon. ${K8(1124)}</p>
  ${sekil('damar', 'Dirençli vazospazm: balon mu, ilaç mı?', `Damar çapları şematiktir. ${K8(1124)}`)}
  <p><strong>Öngörü ve izlem.</strong> Kan ne kadar çoksa risk o kadar yüksektir. Klinikte en sık modifiye Fisher kullanılır. Diğer radyolojik ölçekler Hijdra toplam skoru ve Fisher skorudur; vazospazm en çok evre 4’te görülür. İzlem seri muayene, transkraniyal Doppler, perfüzyon BT ve anjiyografiyledir. ${K8(1124)}</p>
  <ul>
    <li><strong>Nimodipin herkese:</strong> tanıdan sonra en kısa sürede, 21 gün. Anjiyografik vazospazmı belirgin değiştirmez, iskemik defisiti orta düzeyde azaltır. K8’e göre SAK’ta randomize çalışmalardan gelen tek düzey I kanıt nimodipine aittir. Farmakolojisi: <a href="#/dersler/farmakoloji/16b">16b</a>. ${K8(1124)}</li>
    <li><strong>GSİ gelişince:</strong> övolemi zemininde vazopresörle arter basıncını yükseltin. ${K8(1124)}</li>
    <li><strong>Üç-H bırakıldı:</strong> hipertansiyon, hipervolemi ve hemodilüsyon birlikte artık önerilmez. Yararına kanıt azdır, zarar verebilir. ${K8(1124)}</li>
    <li><strong>Transfüzyon:</strong> oksijen sunumunu artırma amacıyla kullanımı tartışmalıdır; zararlarıyla tartılır. ${K8(1124)}</li>
    <li><strong>Endotelin antagonistleri ve statinler:</strong> çalışmalarda vazospazm azalmış, klinik sonuç değişmemiştir. ${K8(1124)}</li>
    <li><strong>İlaca dirençliyse endovasküler tedavi:</strong> balon anjiyoplasti büyük arterlerde etkilidir. İntraarteriyel nikardipin ya da verapamil küçük damarlara ulaşabilir, ama etkisi 24 saatten kısa sürer. ${K8(1124)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-na">
  <h2>Hiponatremide önce hacmi değerlendir</h2>
  <p class="intro">SAK hastalarının %30–40’ında hiponatremi görülür. Serebral tuz kaybettirici sendromda (STKS) hacim genellikle azalır. Normal hacimde uygunsuz antidiüretik hormon salınımı sendromu (UADHS) ile kompanze STKS ayırt edilmelidir. ${K8('1124–1125')}</p>
  ${sekil('na', 'Hacme bak, sonra idrara', `Şekil 84.7’nin karar yolu; idrar sodyumu ve osmolalitesi için kitap birim vermez. ${K8(1125)}`)}
  ${tablo(['', 'STKS', 'UADHS'], [
    ['Mekanizma', 'Sodyum yüksek derişimde atılır; hipovolemiye ve hiponatremiye rağmen diürez sürer', `ADH salınımı uygunsuzdur ${K8('1124–1125')}`],
    ['Tedavi', 'İzotonik ya da hipertonik salinle sodyum ve hacim; diürez dengeyi bozuyorsa fludrokortizon düşünülür', `K8’de sıvı kısıtlamasından söz edilir. SAK’ta hedef övolemidir ${K8('1124–1125')}`]
  ])}
  <div class="note plain"><b>Atlas notu.</b> Kitabın çevirisi sıvı kısıtlaması cümlesinde hastayı “STKS’li ve hipervolemik” diye yazar; doğrusu UADHS’dir. SAK’ta otomatik sıvı kısıtlamasından kaçının, hipovolemi GSİ riskini artırabilir. ${K8(1125)}</div>
  <p>Özellikle GSİ’den önce çıkan hiponatremi sonucu kötüleştirebilir. ${K8(1124)} Genel yaklaşım ve düzeltme hızı: <a href="#/dersler/yogun/01b">hiponatremi</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb07b-inme">
  <h2>Akut iskemik inme: damarı aç, penumbrayı koru</h2>
  <p class="intro">Penumbra, kollateral ve kalan akımla bir süre daha yaşayabilen dokudur. Amaç infarkt gelişmeden damarı açmak ve risk altındaki dokuyu korumaktır. ${K8(1125)}</p>
  ${sekil('penumbra', 'Saatler geçtikçe penumbra', `Doku alanları şematiktir. Grafiğin sonu tedavi için üst sınır değildir. ${K8(1125)}`)}
  <p>K8’in aktardığı verilerde inme dünyada ikinci, ABD’de beşinci ölüm nedenidir; dünyadaki ölümlerin yaklaşık %12’sidir. Yük düşük gelirli ülkelerde daha ağırdır. ${K8(1125)}</p>
  <ul>
    <li><strong>İntravenöz tromboliz:</strong> uygun hastada ilk 4,5 saat. ${K8(1125)}</li>
    <li><strong>Trombektomi:</strong> büyük damar tıkanmasında ilk 6 saat. Perfüzyon görüntülemeyle seçilen hastada daha geç saatlerde de etkilidir; vertebrobaziler tıkanmada pencere daha uzun olabilir. ${K8(1125)}</li>
  </ul>
  <h3>Kan basıncı</h3>
  ${sekil('kb', 'Aynı basınç, farklı karar', `Dalga ve doku değişimleri şematiktir. ${K8(1125)}`)}
  <ul>
    <li><strong>Yüksek basınç</strong> akut dönemde agresif düşürülmez; penumbranın perfüzyonu azalır. ${K8(1125)}</li>
    <li><strong>220/120 mmHg üstü:</strong> belirli klinik durumlarda %15 dikkatle düşürülür. Hipertansif ensefalopati, aort diseksiyonu ve akut organ yetersizliği acil tedavi gerektirebilir. ${K8(1125)}</li>
    <li><strong>Tromboliz:</strong> öncesinde ≤185/110 mmHg, sonrasında en az 24 saat &lt;180/105 mmHg. İntraarteriyel tromboliz ve embolektomi sonrası hedefler benzerdir. ${K8(1125)}</li>
    <li><strong>Hipotansiyon</strong> nadirdir, agresif tedavi edilir. 100/70 mmHg altı bazal basınç kötüleşme ve mortalite artışıyla birliktedir. Hipovolemi, kanama, düşük debi, miyokard infarktüsü ve aritmi arayın. ${K8(1125)}</li>
  </ul>
  <h3>Kalp, hava yolu, komplikasyonlar</h3>
  <p>Sağ insula hasarı EKG değişikliğine ve ölümcül aritmiye yatkınlık yapabilir. En sık aritmi atriyal fibrilasyondur. İlk 24 saat kardiyak monitör önerilir; kalp yetersizliği bulgusu varsa ek kardiyak izlem yapılır. ${K8(1125)}</p>
  <p>Stupor ya da komada hava yolunu değerlendirip entübasyonu düşünün. Beyin sapı tutulumunda aspirasyon riski daha yüksektir. Entübasyon kötü sonuçla ilişkili olsa da hipoksi ve aspirasyon pnömonisinden korumak önemlidir. Ateş ve anormal glukoz düzeltilir. Ödem, hemorajik dönüşüm ve reperfüzyon hasarı erken tedavi edilir. ${K8('1125–1126')}</p>
  <p>Muayene değişirse acil kontrastsız BT çekin: ${K8(1126)}</p>
  ${tablo(['Komplikasyon', 'Nasıl gelir?', 'Ne yapılır?'], [
    ['Tromboliz kanaması', 'Muayenede yeni bozulma', `Acil kriyopresipitat ${K8(1126)}`],
    ['Alteplaz alerjisi', 'Anafilaksi, anjiyoödem (nadir)', `Uygulama sonrası bu reaksiyonları erken tanımak için izleyin ${K8(1126)}`],
    ['Retroperitoneal kanama', 'Embolektomi sonrası alt karın ağrısı', `Sistemik kanama belirtilerini arayın ${K8(1126)}`],
    ['Serebral hiperperfüzyon', 'Revaskülarizasyondan sonra akım ani artar: baş ağrısı, nöbet, konfüzyon; ağırsa ölümcül ödem ve kanama. Nadir', `Basıncı izleyin ve düşürün ${K8(1126)}`],
    ['Serebral ödem', '3–5. günde çıkar, 2 haftada azalır. Ciddi ödem riski genelde düşük, distal karotis ya da orta serebral arterin tüm alanını tutan infarktta yüksektir. Malign biçim 24 saat içinde herniasyona yol açabilir, mortalitesi en yüksektir', `Mannitol, hipertonik salin, geçici hiperventilasyon ${K8(1126)}`],
    ['Serebellar infarkt', 'Akut hidrosefali ve beyin sapı basısı: hızlı koma, ani solunum yetersizliği', `Eksternal ventriküler drenaj; erken suboksipital kraniyektomi hayat kurtarabilir ${K8(1126)}`]
  ])}
  <p>Ön dolaşım inmesinde hemikraniyektomi tartışmalıdır. Avrupa randomize çalışmalarının birleşik sonuçlarında erken uygulama mortaliteyi azaltmış, sağ kalanların sonucunu iyileştirmiştir. Sertifikalı inme merkezleri glukoz kontrolü, tromboz profilaksisi, beslenme ve erken rehabilitasyonu da protokole bağlayarak sonucu iyileştirir. ${K8(1126)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07b-isk">
  <h2>İntraserebral kanama: hematom büyümeden dur</h2>
  <p class="intro">İntraserebral kanamada (İSK, kaynakta ayrıca İSH) ilk iş hava yolu ve dolaşımdır. ${K8('1126–1127')} Ardından kan basıncı kontrol edilir ve koagülopati hızla düzeltilir; amaç hematomun büyümesini ve yeniden kanamayı önlemektir. Hipoksemi, hiperkarbi ve ödem de sekonder hasar yapar. ${K8(1126)}</p>
  ${sekil('hematom', 'Kanamanın yeri kararı değiştirir', `Kesit şematiktir. ${K8('1126–1127')}`)}
  <p>Genel insidans 100.000’de 24,6’dır; vaka ölüm oranı özellikle düşük gelirli ülkelerde yüksektir. Primer (spontan) kanamada hipertansiyon, sigara, alkol ve madde, antitrombotik ilaç, koagülopati ve özellikle lobar kanamada amiloid anjiyopati aranır. Sekonder nedenler anevrizma, vasküler malformasyon, iskemik inmenin dönüşümü ve tümördür. BT anjiyografi ayırıcı tanıyı hızla daraltır; anevrizma, arteriyovenöz malformasyon ya da dural fistül için anjiyografi gerekebilir. ${K8(1126)}</p>
  <ul>
    <li><strong>Kan basıncı:</strong> K8’in aktardığı çalışmalarda sistolik basıncı 120–140 mmHg’ye indirmek, 140–160 mmHg’ye göre sonucu iyileştirmedi. Bu karşılaştırma genel bir tedavi hedefi değildir. Anevrizma ya da malformasyon kuşkusunda yeniden kanamaya karşı basınç sınırlanır. İKB izlemi serebral perfüzyon basıncı hedefi koymayı sağlar. ${K8(1126)}</li>
    <li><strong>Posterior fossa ya da orta beyin:</strong> erken dekompresyon ve ventrikülostomi düşünülür. Hava yolu ve solunum sorunu sık olduğundan erken entübasyon gerekebilir. ${K8(1126)}</li>
    <li><strong>İzlem:</strong> NIH İnme Ölçeği ve GKS ile saatlik muayene; bozulmada yeniden görüntüleme. Hiperosmolar tedavi alan hastada hacim ve sodyum kritiktir. ${K8(1126)}</li>
    <li><strong>Prognoz:</strong> mortalite için İSK skoru, fonksiyonel bağımsızlık için FUNC skoru. ${K8(1126)}</li>
  </ul>
  <h3>Koagülopatiyi geri çevirmek</h3>
  <p>K8’in aktardığı seçenekler arasında yeni oral antikoagülanlara (NOAK) özgü geri döndürücüler de vardır. ${K8('1126–1127')}</p>
  ${tablo(['Hastanın ilacı', 'Seçenek', 'Not'], [
    ['Vitamin K antagonisti', 'Protrombin kompleks konsantresi (PCC)', `Taze donmuş plazmaya göre INR’yi daha hızlı düzeltti, çalışmada hematom büyümesi ve ölüm oranı daha düşüktü. Trombotik komplikasyon farkı saptanmadı. Plazmaya bağlı hacim yükü ve transfüzyon reaksiyonu riski azalır. Trombotik öyküde dikkat ${K8(1126)}`],
    ['Dabigatran', 'İdarusizumab', `Dabigatranı bağlayan antikor temelli antidottur. Yaşamı tehdit eden kanamada etkisini hızla tersine çevirebilir ${K8(1127)}`],
    ['Faktör Xa inhibitörü', 'Andeksanet alfa', `K8’in yayımlandığı dönemde ABD’de onaylanmıştı. Bu bilgi güncel ruhsat durumunu göstermez ${K8(1127)}`],
    ['Antiplatelet', 'Trombosit transfüzyonu çok tartışmalı', `Cerrahi planlanmayanlarda 6 saat içinde transfüzyon yararsızdı; mortalite ve maluliyet arttı. Cerrahi öncesi kullanım iyi incelenmemiştir ${K8(1127)}`]
  ])}
  <p>Antidotların farmakolojisi: <a href="#/dersler/farmakoloji/24c">24c</a>.</p>
  <h3>Etkisi gösterilmeyenler ve cerrahi</h3>
  <ul>
    <li>Nimodipinin İSK’de gösterilmiş rolü, kortikosteroidin endikasyonu yoktur. ${K8(1127)}</li>
    <li>Statin kullanan hastada sürdürmek yararlı olabilir; akut dönemde başlamanın yararı kanıtlanmamıştır. Uzun dönem kullanım ve yeniden kanama riski tartışmalıdır. Deferoksamin araştırma aşamasındadır. ${K8(1127)}</li>
    <li>K8’deki büyük çalışmalarda rutin hematom boşaltılmasının yararı gösterilmemiştir. İstisna <strong>serebellar kanamadır</strong>: beyin sapı basısı, akut bozulma ya da obstrüktif hidrosefali varsa boşaltma endike olabilir. ${K8(1127)}</li>
    <li>İntraventriküler trombolitik mortaliteyi azaltmış, fonksiyonel sonucu değiştirmemiştir. ${K8(1127)}</li>
    <li>Hematom boşaltmadan dekompresyon, minimal invaziv ve endoskopik cerrahi, trombolizle kateter aspirasyonu incelenmektedir. ${K8(1127)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-status">
  <h2>Status epileptikus: saat işliyor</h2>
  <p class="intro">Beş dakikayı geçen nöbetin kendiliğinden durması pek olası değildir. Stabilizasyonla birlikte nöbeti hızla sonlandırın, nedeni belirleyip tedavi edin ve tekrarı önleyin. ${K8(1127)}</p>
  ${sekil('status', 'Dakika ilerledikçe EEG ve tedavi', `EEG ve süre ölçeği şematiktir. İkinci basamağı nöbetin sürmesi belirler. ${K8(1127)}`)}
  <p>Kitabın tanımı: aralarda düzelme olmadan süren ya da hızla yinelenen nöbet; daha kesin olarak en az 30 dakikalık sürekli nöbet. Tahmini yıllık insidans 100.000’de 12,6’dır; çocukları ve erişkinleri etkiler. ${K8(1127)}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitap tanım olarak 30 dakikayı verir; güncel operasyonel tanımda jeneralize tonik-klonik nöbet için sınır 5 dakikadır. Tedavi için 30 dakika beklenmez. ${K8(1127)}</div>
  ${tablo(['Süre', 'Hedef', 'Tedavi'], [
    ['İlk 5 dk', 'Stabilizasyon', `Hızlı nörolojik değerlendirme; hava yolu, solunum, dolaşım ${K8(1127)}`],
    ['5–10 dk', 'Acil tedavi', `Midazolam, lorazepam ya da diazepam ${K8(1127)}`],
    ['Sürerse', 'İkinci faz: yükleme dozu', `Fosfenitoin, valproik asit, levetirasetam; bunlar yoksa fenobarbital ${K8(1127)}`],
    ['&gt;40 dk', 'Üçüncü faz', `İkinci basamağı yineleyin ya da anestezik doza geçin: tiyopental, midazolam, pentobarbital, propofol. Genellikle entübasyon ve mekanik ventilasyon gerekir ${K8(1127)}`],
    ['Dirençli', 'Alternatif', `İnhalasyon anesteziği, elektrokonvülsif tedavi; rutin kullanım için kanıt eksik ${K8(1127)}`]
  ])}
  <ul>
    <li><strong>Sınıflama:</strong> konvülsif (tipik olarak jeneralize tonik-klonik) ve konvülsif olmayan. Psikojenik nöbet taklit edebilir. ${K8(1127)}</li>
    <li><strong>Açıklanamayan koma:</strong> EEG çekin; nöbet sessiz olabilir. Statusta sürekli EEG şiddetle önerilir. ${K8(1127)}</li>
    <li><strong>Neden:</strong> vasküler, enfeksiyöz, mekanik, metabolik ya da toksik kortikal hasar. Alkol yoksunluğu gibi eşiği düşüren durumda hafif uyaran yeter. ${K8(1127)}</li>
    <li><strong>Paralizi tuzağı:</strong> uzun süreli kas gevşetici süren nöbeti gizler; kaçının. ${K8(1127)}</li>
    <li><strong>Komplikasyonlar:</strong> Hipoksik solunum yetersizliği ve asit–baz bozukluğunu erken tedavi edin. Nöbet tekrarını önlemek için glukoz bozukluğunu düzeltin, enfeksiyonu erken tanıyıp tedavi edin. Uzamış konvülsiyonda travma, rabdomiyoliz ve böbrek işlev bozukluğunu izleyin. ${K8(1127)}</li>
    <li><strong>Tedavinin bedeli:</strong> miyokard depresyonu ek kardiyak izlem ve vazopresör gerektirebilir. Antiepileptikler ileusa, hipomotiliteye ve olası bağırsak iskemisine yol açabilir. ${K8(1127)}</li>
  </ul>
  <p>İlaçlar: <a href="#/dersler/farmakoloji/18a">benzodiazepinler</a>, <a href="#/dersler/farmakoloji/18c">antikonvülzanlar</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb07b-gbs">
  <h2>Guillain–Barré sendromu: vital kapasiteyi izle, PaCO₂’yi bekleme</h2>
  <p class="intro">Guillain–Barré sendromu (GBS) hastasını yoğun bakıma getiren çoğunlukla solunum kaslarında güçsüzlüktür. Hiperkarbi geç bir belirtidir; ona güvenilmez. ${K8(1128)}</p>
  ${sekil('vk', 'Zorlu vital kapasite (ZVK) ve entübasyon', `Solunum hareketleri ve eğriler şematiktir. Eşikler ${K8('1128–1129')}`)}
  <ul>
    <li><strong>Zorlu vital kapasite &lt;20 mL/kg:</strong> yakın gözlem. ${K8(1128)}</li>
    <li><strong>&lt;15 mL/kg</strong> ile birlikte maksimal inspiratuar basıncın mutlak değerinin 30 cmH₂O’nun altında kalması, yorgunluk ve hava yolu kontrolünün kaybı: olası entübasyonun duyarlı göstergeleri. ${K8(1128)}</li>
    <li><strong>Erasmus GBS Solunum Yetersizliği Skoru (EGRIS):</strong> zayıflığın şiddeti, belirtilerin zamanlaması ve bulbar bulgularla erken yoğun bakımdan yararlanacak hastayı öngörür. ${K8(1128)}</li>
    <li><strong>Ayırma:</strong> genç, hafif belirtili ve hızla düzelen hastada başarı beklenir. Uzun süreceği belli olan yetersizlikte erken trakeostomi uygundur. ${K8(1128)}</li>
  </ul>
  <h3>Kim, neden, ne kadar sürede?</h3>
  <p>Yıllık insidans 100.000’de 1–2’dir; yaşla ve erkeklerde artar. K8’de bildirilen mortalite genel olarak %6,9, ventilatör gerekenlerde %14,3’tür. Bu hastalarda yoğun bakıma kabul öncesi kardiyorespiratuvar arrest daha sık, yoğun bakım yatışı daha uzun ve hastalık şiddet skorları daha yüksektir. ${K8(1127)}</p>
  <p>Hastaların yarısından fazlasında yakın zamanda enfeksiyon öyküsü vardır. Sık etkenler arasında <em>Campylobacter jejuni</em>, sitomegalovirüs, Epstein–Barr virüsü ve herpes simpleks virüsü bulunur. GBS, Zika ve chikungunya salgınlarıyla da ilişkilidir. Otoimmün yanıt periferik sinirlere ve spinal köklere yönelir. Duyusal ve otonom tutulum alt tipe göre değişir. ${K8(1128)}</p>
  <p>Belirtiler maruziyetten 1–2 hafta sonra başlar, 2–4 haftada doruğa ulaşır, sonra plato çizer. Kısa süre sonra iyileşme başlar. Yaklaşık %5’inde en ağır kayıp ilk 72 saattedir. ${K8(1128)}</p>
  ${sekil('gbs', 'GBS’nin haftalar içindeki seyri', `Başlangıç ve doruk aralıkları K8’dendir. Eğri, plato ve iyileşme süresi şematiktir. ${K8(1128)}`)}
  ${tablo(['Varyant', 'Özellik'], [
    ['AIDP (akut inflamatuar demiyelinizan polinöropati)', `Klasik ve en sık. Simetrik, yükselen güçsüzlük, gevşek paralizi; %20–30’unda solunum yetersizliği ${K8(1128)}`],
    ['AMAN (akut motor aksonal nöropati)', `Genellikle <em>C. jejuni</em>; ağır ekstremite güçsüzlüğü; GM1 ve GD1a antikorları ${K8(1128)}`],
    ['AMSAN', `Akut motor-sensöriyel aksonal nöropati ${K8('1127–1128')}`],
    ['Miller–Fisher', `Anti-GQ1b; oftalmopleji, ataksi ve arefleksi ${K8(1128)}`]
  ])}
  <p><strong>İnceleme:</strong> EKG, BOS (hücre artışı olmadan protein artışı), elektrofizyoloji, antikor ve patojen taraması. Aksonal dejenerasyon ve GM1 antikoru kötü iyileşmeyle ilişkilidir. ${K8(1128)}</p>
  <h3>Disotonomi, tedavi, ağrı</h3>
  <ul>
    <li><strong>Disotonomi</strong> %20 kadarında: aritmi, oynak kan basıncı, terleme, sıcaklık bozukluğu, ileus ve mesane disfonksiyonu. Yoğun bakım izlemi gerektirir. ${K8(1128)}</li>
    <li><strong>Plazmaferez ya da intravenöz immünoglobulin (IVIG):</strong> belirtileri sınırlar, iyileşmeye katkı sağlar. K8’de tekli veya kombine tedavilerin birbirine üstünlüğü gösterilmemiştir. ${K8(1128)}</li>
    <li><strong>Kortikosteroid ve interferon</strong> sonucu iyileştirmez. Yeni immünomodülatörler araştırılıyor. ${K8(1128)}</li>
    <li>İmmünoterapi bittiğinde ayak fleksiyonu hâlâ yoksa uzamış mekanik ventilasyon olasılığı artar. ${K8(1128)}</li>
    <li><strong>Ağrı</strong> deafferentasyona bağlıdır, gövdede yerleşir, şiddetli olabilir. Antikonvülzana opioidden iyi yanıt verebilir. Bilişi yerinde hastada hareketsizlik ve iletişimsizlik ağrıyı, ağrı depresyonu artırır. ${K8(1128)}</li>
    <li><strong>Destek:</strong> derin ven trombozu profilaksisi, erken mobilizasyon ve rehabilitasyon, beslenme, psikososyal destek. ${K8(1128)}</li>
  </ul>
  <p>Anestezide süksinilkolin riski: <a href="#/dersler/klinik/09b">09b</a>; perioperatif yönetim: <a href="#/dersler/klinik/10b">10b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb07b-mg">
  <h2>Myastenik kriz: tetikleyiciyi bul, kavşağı geri kazan</h2>
  <p class="intro">Myastenia gravis (MG) nadirdir, ama kas gücünü hızla bozup solunum yetersizliğiyle krize girebilir. Solunum veya farinks kaslarında akut güçsüzlükle başlayan krizde solunum yetersizliğini yakından izleyin. Zorlu vital kapasitenin 15 mL/kg’ye inmesi entübasyonu düşündürür. ${K8('1128–1129')}</p>
  ${sekil('mg', 'Üç antikor, üç tedavi noktası', `Kavşak, kasılma gücü ve tedavi yanıtının zamanlaması şematiktir. ${K8('1128–1129')}`)}
  <p>Çoğu hastada antikor kas nikotinik asetilkolin reseptörüne (AChR), bazılarında kasa özgü tirozin kinaza (MuSK) ya da LRP4’e karşıdır. İnsidans yılda milyonda 4–12, prevalans milyonda 40–180’dir. Ortalama 30 yaşındaki kadınlarda ve 50 yaş üstü erkeklerde iki tepe yapar. Tiroid hastalığı, pernisiyöz anemi ve romatoid artrit eşlik edebilir; bazı HLA tipleriyle ilişkilidir. Mortalite genelde %2,2–4,5, yoğun bakımda %5,3’tür. ${K8(1128)}</p>
  <div class="cols">
    <div class="card"><h3>Krizi tetikleyebilen etkenler</h3><ul>
      <li>Enfeksiyon, yakın zamanda cerrahi, immünsupresanın kesilmesi ya da hastalığın ilerlemesi. ${K8(1128)}</li>
      <li>İlaçlar: aminoglikozit, florokinolon, antikonvülzan (fenitoin dahil), steroid, β-bloker, kalsiyum kanal antagonisti, ketamin, lidokain, nöromüsküler bloker, antikolinerjik. ${K8(1128)}</li>
    </ul></div>
    <div class="card"><h3>Tanı</h3><ul>
      <li>Solunum, göz ve bulbar kaslarda değişken güçsüzlük. ${K8(1128)}</li>
      <li>Dışlanacaklar: GBS, beyin sapı inmesi, organofosfat zehirlenmesi, botulizm. ${K8(1128)}</li>
      <li>Elektrofizyoloji (seronegatifte yardımcı), ayırıcı tanıda BOS proteini, AChR/MuSK/LRP4 antikorları; edrofonyum artık daha az kullanılır. Antikor tipi tedaviyi de yönlendirir. ${K8('1128–1129')}</li>
    </ul></div>
  </div>
  <ul>
    <li><strong>Asetilkolinesteraz inhibitörü:</strong> semptomu giderir, yanıtı tanıyı destekler. Kolinerjik yan etkiyle dengelenir; kolinerjik kriz ayrımı: <a href="#/dersler/klinik/10a">10a</a>. ${K8(1129)}</li>
    <li><strong>IVIG ya da plazmaferez:</strong> ağır jeneralize belirtide ilerlemeyi ve krizi önlemek için hızla başlanır; etkisi sınırlı sürer. ${K8(1129)}</li>
    <li><strong>Kortikosteroid:</strong> uzun süreli kontrol sağlar, ama tek başına güçsüzlüğü önce artırabilir. Bu yüzden IVIG ya da plazmaferezle birlikte veya hemen ardından verilir. ${K8(1129)}</li>
    <li><strong>Kronik tedavi:</strong> prednizon düşük doza indirilir; gerekirse azatiyoprin, mikofenolat mofetil, siklosporin ya da takrolimus eklenir. Kompleman inhibitörleri yeni seçenektir. ${K8(1129)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-ssse">
  <h2>Menenjit ve ensefalit: antibiyotik beklemez</h2>
  <p class="intro">Bakteriyel menenjit ve herpes ensefalitinde sonucu zaman belirler. Antibiyotik yalnız acil Gram boyama ve kültür örneği alınacak kadar geciktirilir. ${K8(1129)}</p>
  ${sekil('lp', 'Önce ponksiyon mu, önce BT mi?', K8(1129))}
  <h3>Menenjit</h3>
  <p>Leptomeninkslerin inflamasyonudur. Dünyada yılda yaklaşık 3 milyon bakteriyel menenjit görülür; insidans düşük gelirli ülkelerde 100.000’de 85, yüksek gelirlilerde 6’dır. Aşılama sonrası yüksek gelirli ülkelerde nadirleşmiştir; en yüksek insidans 1 yaş altındadır. ${K8(1129)}</p>
  ${tablo(['Bağlam', 'Etken'], [
    ['Toplum kökenli', `<em>Streptococcus pneumoniae</em>, <em>Neisseria meningitidis</em>, <em>Haemophilus influenzae</em>, <em>Listeria monocytogenes</em>, grup B streptokok. Erişkinde en sık ilk ikisi; meningokok özellikle gençlerde. ABD’de <em>H. influenzae</em> esas olarak erişkini etkiler ${K8(1129)}`],
    ['Nozokomiyal (beyin cerrahisi, ventriküler cihaz)', `Gram-negatif basiller, stafilokoklar ${K8(1129)}`],
    ['İmmünsuprese', `Mantarı da düşünün ${K8(1129)}`],
    ['Viral', `Başlangıç tipik olarak daha subakut ${K8(1129)}`]
  ])}
  <ul>
    <li><strong>Bulgular:</strong> ense sertliği ve bilinç değişikliği klasik bulgulardır; daha seyrek fotofobi, papilödem, yeni nöbet. Döküntü meningokoku düşündürür. ${K8(1129)}</li>
    <li><strong>İlk iş:</strong> resüsitasyon, düşük GKS’de hava yolu, sepsis değerlendirmesi. ${K8(1129)}</li>
    <li><strong>BOS:</strong> hücre, protein, glukoz, Gram boyama, kültür; mümkünse her zaman açılış basıncı. PCR çok az DNA’yı yakalar, ama K8’e göre önceden verilen antibiyotik test duyarlılığını azaltabilir. Gerekirse viral PCR, immünoglobulin, mantar antijeni ve kültürü. ${K8(1129)}</li>
    <li><strong>Ponksiyondan önce BT:</strong> bilinen kitle, inme ya da fokal enfeksiyon öyküsü, yakın zamanda nöbet, immünsupresyon, papilödem, bilinç azalması ya da fokal defisit varsa. Amaç herniasyondan kaçınmaktır. BT beklerken antibiyotiği geciktirmeyin. ${K8(1129)}</li>
    <li><strong>Ampirik tedavi:</strong> Gram boyama etkeni göstermiyorsa, tanımlama ve duyarlılık çıkana kadar vankomisin + üçüncü kuşak sefalosporin (seftriakson ya da sefotaksim). Hastaya ve olası etkene göre uyarlanır; nozokomiyal ve travma ilişkili olguda spektrum genişletilir. ${K8(1129)}</li>
    <li><strong>Steroid:</strong> bakteriyel menenjitte komplikasyonu azaltır, genel mortaliteyi azaltmaz. ${K8(1129)}</li>
    <li><strong>Ani bilinç bozulması:</strong> serebral ödem olabilir; İKB izlemi gerekebilir. ${K8(1129)}</li>
  </ul>
  <h3>Ensefalit</h3>
  <p>Ateş, baş ağrısı ve bilinç değişikliğiyle gelir; deliryum, fokal defisit ve sıklıkla nöbet eklenir. Ense sertliği meningoensefaliti düşündürür, izole ensefalitte beklenmez. ${K8(1129)}</p>
  ${tablo(['İpucu', 'Düşündürdüğü'], [
    ['Veziküler döküntü', `Herpes zoster (yokluğu dışlamaz) ${K8(1129)}`],
    ['Bilateral paralizi', `Batı Nil hastalığı ${K8(1129)}`],
    ['Parotit', `Kabakulak ${K8(1129)}`],
    ['Hiperaktivite, hidrofobi, faringeal spazm', `Kuduz ${K8(1129)}`]
  ])}
  <ul>
    <li><strong>Taklitçiler:</strong> otoimmün ensefalit, vaskülit, sistemik lupus, inme, riketsiya ve parazit enfeksiyonu, ilaca bağlı menenjit. ${K8(1129)}</li>
    <li><strong>İnceleme:</strong> BOS’ta biyokimya, kültür, hücre ve viral DNA PCR. Kontrastlı MRG, BT’nin kaçırabildiği ödem ve demiyelinizasyonu gösterir. Epstein–Barr, kızamık ve Batı Nil için serum serolojisi; PCR sonuçsuzsa karşılaştırma için çift örnek alınır. ${K8('1129–1130')}</li>
    <li><strong>Beyin biyopsisi</strong> altın standart sayılır, ama PCR, kültür ve seroloji negatifse başvurulan son seçenektir. ${K8(1130)}</li>
    <li><strong>İntravenöz asiklovir:</strong> herpes dışlanana kadar ampirik verilir; tedavisiz herpes simpleks tip 1 ensefalitinin gidişi çok kötüdür. Öteki virüslerde solunum ve nöbet desteği esastır. İlaç: <a href="#/dersler/farmakoloji/23d">23d</a>. ${K8(1130)}</li>
    <li><strong>Gidiş:</strong> etken çoğu kez bulunamaz. İnatçı nöbet ve serebral ödem kötü, kendini sınırlayan nöbet iyi işarettir. Yüksek verimli DNA dizileme açıklanamayan olguda etken bulma şansını artırır. Batı Nil ve Zika gibi sivrisinek kaynaklı enfeksiyonlar dünyada artmaktadır. ${K8(1130)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-postop">
  <h2>Kraniyotomi sonrası: en iyi monitör uyanık hasta</h2>
  <p class="intro">Kanama, ödem ve nöbeti saptamanın en iyi yolu uyanık hastanın ayrıntılı nörolojik muayenesidir. Mümkünse hasta ameliyattan hemen sonra ekstübe edilir. ${K8(1130)}</p>
  ${sekil('postop', 'Saatlerden haftalara postoperatif riskler', `Dorukların yüksekliği nitelseldir. ${K8(1130)}`)}
  <ul>
    <li><strong>Kanama:</strong> insidans %0,5; çoğu ilk 24 saatte. Ameliyatta ve sonrasında sistolik &gt;160 ya da ortalama arter basıncı (OAB) &gt;110 mmHg ile ilişkilidir. ${K8(1130)}</li>
    <li><strong>Ekstübasyonu erteleyin:</strong> aşırı uzun ameliyat, düşük preoperatif GKS, posterior fossada ya da beyin sapına yakın majör cerrahi, yüksek ödem riski. İntraventriküler tümörde komplikasyon sıktır. ${K8(1130)}</li>
    <li><strong>BT:</strong> yakın izlemle erken ekstübasyon rutin BT’yi gereksiz kılar. Planlı ekstübasyon ilk 1 saatte yapılamazsa hemen BT çekin. ${K8(1130)}</li>
    <li><strong>Ağrı</strong> hafife alınır; hipoventilasyonun İKB’yi artıracağı korkusuyla opioidden kaçınılır. Vizüel analog skalayla ölçün; NSAİİ ve opioidle tedavi edin. Skalp bloğu ağrıyı azaltır. ${K8(1130)}</li>
    <li><strong>Bulantı–kusma:</strong> risk yüksektir, öğürme yeniden kanama riskini artırır. Ondansetron ya da granisetron + düşük doz kortikosteroidle önleyin. ${K8(1130)}</li>
    <li><strong>Venöz tromboembolizm:</strong> 30 günde %3, doruk 3. gün. Profilaktik heparin çoğu hastada ameliyattan 1 gün sonra başlanabilir. ${K8(1130)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-bo">
  <h2>Beyin ölümü: önce karıştırıcı, sonra muayene, sonra apne</h2>
  <p class="intro">Tanı klinik muayeneyle konur. Muayeneye geçmeden önce nedenin ve geri dönüşsüzlüğün açık, karıştırıcıların düzeltilmiş olması gerekir. ${K8(1130)}</p>
  ${sekil('bo', 'Beyin ölümü kararı: hangi kapıda durulur?', `Kitap bu bölümde apne testi için sayısal PaCO₂ hedefi vermez; kurumunuzun protokolüne bakın. ${K8(1130)}`)}
  <ol>
    <li><strong>Neden:</strong> nörolojik kaybın geri dönüşsüz mekanizması bilinmelidir. ${K8(1130)}</li>
    <li><strong>Koşul:</strong> sistemik oksijenasyon ve perfüzyon yeterli olmalıdır. ${K8(1130)}</li>
    <li><strong>Karıştırıcılar:</strong> hipotermi, metabolik ya da endokrin bozukluk, sedatiflerin ve nöromüsküler blokerlerin süren etkileri dışlanır. ${K8(1130)}</li>
    <li><strong>Muayene:</strong> beyin ve kraniyal sinirlerin yanıtları tek tek sınanır: hiperkarbi, ağrı, ışık, başın pozisyon değişikliği ve kulakta sıcaklık değişikliği; göz kırpma, öksürük ve öğürme refleksleri. ${K8(1130)}</li>
    <li><strong>Apne testi:</strong> sorumlu hekimin huzurunda yapılır. Yeterli PaCO₂ artışına rağmen solunum yanıtının olmadığı doğrulanır. ${K8(1130)}</li>
    <li><strong>Ek test:</strong> herhangi bir test güvenle ya da sorumlu hekimi tatmin edecek biçimde tamamlanamazsa, standart politikaya göre yapılır. ${K8(1130)}</li>
  </ol>
  ${sekil('refleks', 'Muayenede sınanan yanıtlar', K8(1130))}
  <p>Beyanı ilk kez 1968 Harvard ölçütleri sistemleştirdi. Sonraki değişiklikler beyin ölümünü, spinal kordu da içeren tüm sinir sisteminin ölümünden ayırdı. ${K8(1130)}</p>
  <p>Hastanenin beyan ve yardımcı testler için onaylı protokolü, düzenli gözden geçirme ve kalite iyileştirme düzeni olmalıdır. Kurallar hastane, bölge ve ülkeye göre değişir. Muayene ve muayeneyi yapacak hekimin niteliği erişkin ve çocukta farklı tanımlanabilir. Aileyle iletişim, tanının kendisinden daha önemli olabilir. ${K8(1130)}</p>
  <p>Ölüm tanımının etik temeli: <a href="#/dersler/klinik/41b">41b</a>. Donör bakımı: <a href="#/dersler/yogun/08">Ders 08</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb07b-etik">
  <h2>Etik kararlar ve organ bağışının kritik yolu</h2>
  <p class="intro">Hasta, yaşamını kökten değiştirecek bir sakatlığı kabul etmeyebilir. Özerkliği korumak; zarar vermeme, yarar ve adaletle birlikte etik zorunluluktur. ${K8(1130)}</p>
  <h3>Çatışmayı azaltan düzen</h3>
  <ul>
    <li><strong>Prognoz</strong> en iyi kanıta dayanır; aile görüşmesinden önce ekip içinde tartışılır. İstense bile kişisel anekdot anlatılmaz. ${K8(1131)}</li>
    <li><strong>Ekip</strong> açık ve eşitlikçi tartışır; aile tutarlı tek bir mesaj duyar. ${K8(1131)}</li>
    <li><strong>Önceden verilmiş talimat</strong> çok yararlıdır. Kabul sırasında karar verebilen hastaya isteklerini sorun. ${K8(1131)}</li>
    <li><strong>Hasta ve aileyle düzenli görüşme</strong> prognozu aktarır, yanlış anlamayı düzeltir, beklenen sorunlara hazırlar. ${K8(1131)}</li>
    <li><strong>Kurumsal yol:</strong> endişeler için iç inceleme mekanizması ve etik komite bulunur. ${K8(1131)}</li>
    <li><strong>Kayıt:</strong> tüm kararları eksiksiz yazın. Tedaviyi sınırlama ya da geri çekme talimatını açıkça kaydedin ve mümkünse kurum politikasını izleyin. ${K8(1131)}</li>
  </ul>
  <p>Kitap üç konuyu ayrıca öğrenmenizi ister: beyin ölümü veya dolaşımsal ölüm sonrası bağış, ailesi olmayan ve karar veremeyen hastada tedavinin çekilmesi, nörolojik veya kardiyovasküler ölçütlerle ölümün belgelenmesine ilişkin hastane ve yasa kuralları. ${K8(1131)}</p>
  <h3>Dünya Sağlık Örgütü bağış yolu</h3>
  <p>Yol, yıkıcı beyin hasarı ya da dolaşım yetersizliği olan ve tıbben uygun görünen <strong>olası donörle</strong> başlar. Tedavi eden hekimin görevi potansiyel donörü tanımak ve bildirmektir. ${K8(1131)}</p>
  ${sekil('yolak', 'Olası donörden kullanılan donöre iki yol', K8(1131))}
  ${tablo(['Basamak', 'Dolaşımsal ölüm sonrası (DCD)', 'Beyin ölümü sonrası (DBD)'], [
    ['Potansiyel', 'Dolaşım ve solunumu durmuş, resüsitasyon denenmeyecek ya da sürdürülmeyecek kişi; veya bunların organı kurtarmaya elverişli sürede durması beklenen kişi', `Beyin ölümü ölçütlerini karşıladığından kuşkulanılan kişi ${K8(1131)}`],
    ['Uygun', 'Organı kurtarmaya elverişli sürede, dolaşım ve solunumun geri dönüşsüz yokluğuna göre yasal olarak ölü ilan edilen, tıbben uygun kişi', `Nörolojik ölçütlere göre yasal olarak ölü ilan edilen, tıbben uygun kişi ${K8(1131)}`],
    ['Gerçek', 'Onaylı uygun donörde nakil amacıyla kesi yapılmış ya da en az bir organ çıkarılmış', `Aynı ${K8(1131)}`],
    ['Kullanılan', 'En az bir organı nakledilmiş gerçek donör', `Aynı ${K8(1131)}`]
  ])}
  <p><strong>Ölü donör kuralı:</strong> bu iki yolda organlar ancak ölümden sonra alınır; organın alınması ölüme neden olamaz. ${K8(1131)}</p>
  <p>Potansiyel donör neden kaybedilir? ${K8(1131)}</p>
  <ul>
    <li><strong>Sistem:</strong> tanımama ya da bildirmeme; doğrulanmamış veya kaynak eksikliğiyle tamamlanmamış beyin ölümü tanısı; zamanında ilan edilmeyen dolaşımsal ölüm; ekip yokluğu gibi lojistik sorun; uygun alıcı olmaması. ${K8(1131)}</li>
    <li><strong>Donör/organ:</strong> seroloji pozitifliği ya da neoplazi; hemodinamik bozukluk veya beklenmedik arrest; organın anatomik, histolojik ya da işlevsel anormalliği; çıkarırken hasar; yetersiz perfüzyon ya da tromboz. ${K8(1131)}</li>
    <li><strong>İzin:</strong> kişinin donör olmama isteği; yakınların izin vermemesi; adli makamın reddi. ${K8(1131)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Her önermeyi ayrı değerlendirin; doğru sayısı sorudan soruya değişir.</p>
  <div data-viz="mtf" data-q="yb07b-1"></div>
  <div data-viz="mtf" data-q="yb07b-2"></div>
  <div data-viz="mtf" data-q="yb07b-3"></div>
</section>

<section class="wrap blk ders-sec" id="yb07b-p2">
  <h2>Part II · SOE · Yoğun bakım</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>Anevrizmal SAK sonrası anevrizması koillenmiş bir hastada 5–7. günlerde nörolojik kötüleşme, hiponatremi ve artmış diürez gelişirse nasıl değerlendirir ve tedavi edersiniz? ${K8('1123–1125')}</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Önce stabilize et:</strong> hava yolu, oksijenasyon ve dolaşım; erken dönemde basınç ve oksijenasyon kritiktir. ${K8(1123)}</li>
    <li><strong>Ayırıcı tanı:</strong> GSİ (5–7. gün doruk), geç hidrosefali (3–21. gün), yeniden kanama, hiponatremi ve nöbet. ${K8('1123–1124')}</li>
    <li><strong>Görüntüle:</strong> BT ile kanama ve ventriküller; BT perfüzyonla doku perfüzyonu, transkraniyal Doppler ya da anjiyografiyle vazospazm. ${K8('1123–1124')}</li>
    <li><strong>GSİ tedavisi:</strong> nimodipin 21 güne tamamlanır; övolemide vazopresörle basınç yükseltilir, debi ve perfüzyon izlenir. Üç-H uygulanmaz. ${K8(1124)}</li>
    <li><strong>Kalbi sorgula:</strong> EKG’de QTc uzaması veya ST değişikliği varsa troponin, yüksekse ekokardiyografi. Vazopresörü debi ve basınca göre seçin. ${K8('1123–1124')}</li>
    <li><strong>Hiponatremi:</strong> hacim düşük ve idrar sodyumu &gt;20 ise STKS ve adrenal yetersizliği düşünün. STKS’de izotonik ya da hipertonik salin, gerekirse fludrokortizon. Sıvı kısıtlanmaz. ${K8('1124–1125')}</li>
    <li><strong>Yanıt yoksa:</strong> büyük arterde balon anjiyoplasti, küçük damarda intraarteriyel nikardipin ya da verapamil. ${K8(1124)}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> Yatay eksene günleri yazın. İlk 24 saate yeniden kanamayı, ilk 72 saate erken beyin hasarını, 3–5. güne GSİ başlangıcını, 5–7. güne doruğu, 21 güne nimodipini yerleştirin. ${K8('1123–1124')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> Trombolizden önce ve sonra kan basıncı sınırınız nedir? ${K8(1125)} Varfarin kullanan hastada serebral kanamayı nasıl yönetirsiniz? ${K8(1126)} Kırk dakikadan uzun süredir süren nöbette sıradaki adım nedir? ${K8(1127)} GBS’de hangi ölçümle entübasyona karar verirsiniz? ${K8(1128)} Beyin ölümü muayenesinden önce neleri düzeltirsiniz, apne testi tamamlanamazsa ne yaparsınız? ${K8(1130)}</div>
</section>

<section class="wrap blk ders-sec" id="yb07b-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>SAK: anevrizma ideal olarak ilk 24 saatte kapatılır, K8’de kapatma öncesi sistolik hedef &lt;140 mmHg’dir; nimodipin herkese 21 gün. ${K8('1123–1124')}</li>
    <li>GSİ 5–7. günde doruk yapar. Övolemi ve vazopresör verilir; üç-H bırakılmıştır. ${K8(1124)}</li>
    <li>STKS’de sodyum ve hacim verilir, normal hacimde UADHS ile kompanze STKS ayırt edilir. ${K8('1124–1125')}</li>
    <li>İskemik inme: K8’de standart pencereler İV tromboliz için 4,5 saat, büyük damarda trombektomi için 6 saattir. Seçilmiş hastada geç trombektomi mümkündür. Basınç trombolizden önce ≤185/110, sonra en az 24 saat &lt;180/105 mmHg. ${K8(1125)}</li>
    <li>İSK: basıncı kontrol edin, koagülopatiyi hızla düzeltin. Varfarinde PCC, dabigatranda idarusizumab. Antiplatelet alanda trombosit transfüzyonu zarar verebilir. ${K8('1126–1127')}</li>
    <li>Status: 5–10. dakikada benzodiazepin, sonra yükleme, nöbet 40 dakikayı aşarsa ikinci basamağı yineleme veya anestezik doz. Sürekli EEG ile izleyin. ${K8(1127)}</li>
    <li>GBS’de 20 mL/kg altı gözlem, 15 mL/kg altı entübasyon uyarısıdır. MG’de 15 mL/kg entübasyonu düşündürür. IVIG ve plazmaferez ikisinde de kullanılır; steroid GBS’de yararsızdır. ${K8('1128–1129')}</li>
    <li>Menenjitte antibiyotik, herpes kuşkusunda asiklovir geciktirilmez. ${K8('1129–1130')}</li>
    <li>Beyin ölümü için geri dönüşsüz neden bilinmeli, karıştırıcılar dışlanmalı ve beyin sapı refleksleri ile solunum yanıtı bulunmamalıdır. Tamamlanamayan testte kurum protokolüne göre ek test gerekir. ${K8(1130)}</li>
  </ul>
  <div data-viz="tamam" data-modul="yogun" data-bolum="07b"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/yogun/07a">← Nöroyoğun bakım: İKB/SPB, ağır travmatik beyin hasarı ve ileri nöromonitörizasyon</a>
    <a href="#/dersler/yogun/08">Sonraki: Beyin ölümü donör patofizyolojisi, donör yönetim hedefleri, DCD, alım cerrahisi ve canlı verici →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Yoğun bakım', onermeler });

  VERI.sorular['yb07b-1'] = soru(1, 'Anevrizmal subaraknoid kanamanın yoğun bakım yönetimi için hangileri doğrudur?', 'K8 C2 B84 · Subaraknoid kanama', [
    { t: 'Nimodipin, anjiyografik vazospazmı belirgin biçimde azalttığı için yalnız vazospazm gösterilen hastaya verilir.', d: false, n: 'Yanlış. Tüm hastalara 21 gün verilir; anjiyografik vazospazma belirgin etkisi olmadan iskemik defisiti azaltır [[K8 C2 s. 1124]].' },
    { t: 'Yeniden kanama riski ilk 24 saatte en yüksektir.', d: true, n: 'Doğru. İlk 24 saatte %4–15, sonraki 2–4 haftada günde %1–2’dir [[K8 C2 s. 1123]].' },
    { t: 'Gecikmiş serebral iskemide hipertansiyon, hipervolemi ve hemodilüsyonun birlikte uygulanması önerilir.', d: false, n: 'Yanlış. Üç-H tedavisi artık önerilmez; övolemide vazopresörle basınç yükseltilir [[K8 C2 s. 1124]].' },
    { t: 'Nörojenik sersemlemiş miyokard geri dönüşümlüdür.', d: true, n: 'Doğru. Kontraktilite ciddi azalabilir, ancak tablo geri dönüşümlüdür ve iyi iyileşir [[K8 C2 s. 1123]].' },
    { t: 'Serebral tuz kaybettirici sendromun tedavisi sıvı kısıtlamasıdır.', d: false, n: 'Yanlış. Azalan hacim ve sodyum izotonik ya da hipertonik salinle yerine konur; diürez sıvı dengesini bozarsa fludrokortizon düşünülür [[K8 C2 s. 1124–1125]].' }
  ]);

  VERI.sorular['yb07b-2'] = soru(2, 'İnme, intraserebral kanama ve status epileptikus için hangileri doğrudur?', 'K8 C2 B84 · İnme, İSK ve status epileptikus', [
    { t: 'K8’e göre intravenöz tromboliz öncesinde kan basıncı en fazla 185/110 mmHg olmalıdır.', d: true, n: 'Doğru. Sonrasında en az 24 saat 180/105 mmHg’nin altında tutulur [[K8 C2 s. 1125]].' },
    { t: 'Antiplatelet alan ve cerrahi planlanmayan intraserebral kanama hastasında 6 saat içinde trombosit transfüzyonu mortaliteyi azaltır.', d: false, n: 'Yanlış. Randomize çalışmada yarar görülmedi; mortalite ve maluliyet arttı [[K8 C2 s. 1127]].' },
    { t: 'Vitamin K antagonistine bağlı intraserebral kanamada protrombin kompleks konsantresi, INR’yi taze donmuş plazmadan daha hızlı düzeltir.', d: true, n: 'Doğru. K8’in aktardığı randomize çalışmada INR, konsantre verilen grupta daha hızlı düzeldi [[K8 C2 s. 1126]].' },
    { t: 'Status epileptikusta uzun süreli nöromüsküler bloker, devam eden nöbeti maskeleyebilir.', d: true, n: 'Doğru. Bu nedenle uzun süreli paralitik kullanımından kaçınılır; sürekli EEG önerilir [[K8 C2 s. 1127]].' },
    { t: 'Beyin sapı basısı yapan serebellar kanamada cerrahi boşaltma endike olabilir.', d: true, n: 'Doğru. Büyük çalışmalar genel olarak boşaltmada yarar göstermese de bu grup istisnadır [[K8 C2 s. 1127]].' }
  ]);

  VERI.sorular['yb07b-3'] = soru(3, 'Nöromüsküler solunum yetersizliği, SSS enfeksiyonu ve beyin ölümü için hangileri doğrudur?', 'K8 C2 B84 · GBS, MG, SSS enfeksiyonu ve beyin ölümü', [
    { t: 'Guillain–Barré sendromunda hiperkarbi, solunum yetersizliğinin erken ve güvenilir belirtisidir.', d: false, n: 'Yanlış. Nispeten geç belirtidir; zorlu vital kapasite, inspiratuar basınç ve klinik bulgular izlenir [[K8 C2 s. 1128]].' },
    { t: 'Guillain–Barré sendromunda kortikosteroidlerin hasta sonucunu iyileştirdiği gösterilmemiştir.', d: true, n: 'Doğru. Ne tek başına ne de immünoterapiyle birlikte yarar gösterilmiştir [[K8 C2 s. 1128]].' },
    { t: 'Myastenia graviste tek başına başlanan kortikosteroid, iyileşmeden önce güçsüzlüğü geçici olarak artırabilir.', d: true, n: 'Doğru. Bu yüzden plazmaferez ya da IVIG ile birlikte veya hemen sonrasında kullanılır [[K8 C2 s. 1129]].' },
    { t: 'Bakteriyel menenjit kuşkusunda antibiyotik, kültür sonucu çıkana kadar ertelenir.', d: false, n: 'Yanlış. Yalnız acil Gram boyama ve kültür örneği alınacak kadar gecikilebilir; ampirik tedavi hemen başlar [[K8 C2 s. 1129]].' },
    { t: 'Beyin ölümü muayenesinde bir test güvenle tamamlanamazsa standart politikaya göre ek test yapılır.', d: true, n: 'Doğru. Testin sorumlu hekimi tatmin edecek biçimde tamamlanamaması da ek test gerektirir [[K8 C2 s. 1130]].' }
  ]);
})();
