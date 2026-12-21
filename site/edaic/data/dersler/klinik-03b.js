VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03b-1'] = {
  no: 1, kagit: 'Paper B · Klinik anestezi', kok: 'Hipertansiyonun tanımı ve patofizyolojisi', kaynak: '[[K7 s. 713–714]]',
  onermeler: [
    {t:'Esansiyel hipertansiyon olguların yaklaşık yarısını oluşturur.', d:false, n:'Esansiyel hipertansiyon olguların %80–95’idir; sekonder hipertansiyon daha az görülür. [[K7 s. 714]]'},
    {t:'2017 ACC kılavuzuna göre 125/75 mm Hg “yüksek kan basıncı” kategorisindedir.', d:true, n:'Sistolik 120–129 mm Hg ve diyastolik 80 mm Hg’nin altı yüksek kan basıncıdır. [[K7 s. 713]]'},
    {t:'Hipertansif acil durumu ivedi durumdan ayıran ölçüt, basıncın 220/130 mm Hg’yi aşmasıdır.', d:false, n:'İkisinde de basınç 180/120 mm Hg’nin üstündedir; acil durumu ayıran papilödem, ensefalopati ya da başka organ hasarıdır. [[K7 s. 713]]'},
    {t:'Esansiyel hipertansiyonun seyrinde kalp debisi giderek yükselirken sistemik vasküler direnç normale döner.', d:false, n:'Tersine, debi normale döner ya da normal kalır, sistemik vasküler direnç ise anormal yüksek olur. [[K7 s. 714]]'},
    {t:'Uzun süreli hipertansiyonda serebral otoregülasyon sınırları 110–180 mm Hg ortalama basınç aralığında olabilir.', d:true, n:'Otoregülasyon sağa kayar; normal serebral kan akımı yüksek basınçlarda korunur. [[K7 s. 714]]'}
  ]
};
VERI.sorular['kl03b-2'] = {
  no: 2, kagit: 'Paper B · Klinik anestezi', kok: 'Hipertansif hastanın preoperatif değerlendirmesi', kaynak: '[[K7 s. 712–720]]',
  onermeler: [
    {t:'Sistolik 180 mm Hg ve diyastolik 110 mm Hg’nin altındaki basınçlar artmış perioperatif riskle ilişkilendirilmemiştir.', d:true, n:'Kitap bu eşiklerin altında perioperatif risk artışı bildirilmediğini belirtir. [[K7 s. 712]]'},
    {t:'Hipertansiyon tanısı tek bir preoperatif ölçümle konabilir.', d:false, n:'Tanı, sürekli yüksek ölçüm öyküsüyle doğrulanmalıdır. [[K7 s. 713]]'},
    {t:'Diüretik alan, semptomsuz ve digoksin kullanmayan hastada 3,2 mEq/L potasyum replasman gerektirmez.', d:true, n:'3–3,5 mEq/L hipokalemi diüretikte sıktır ve sonucu kötüleştirmez; replasman semptomatik ya da digoksin alan hastada yapılır. [[K7 s. 720]]'},
    {t:'Pulmoner raller ve S3 galo konjestif kalp yetersizliğini gösteren geç bulgulardır.', d:true, n:'S4 galo SVH’de sıktır; raller ve S3 ise geç bulgudur ve kalp yetersizliğini gösterir. [[K7 s. 719]]'},
    {t:'Normal EKG sol ventrikül hipertrofisini dışlar.', d:false, n:'Normal EKG ne koroner arter hastalığını ne SVH’yi dışlar; SVH için duyarlı test ekokardiyografidir. [[K7 s. 720]]'}
  ]
};
VERI.sorular['kl03b-3'] = {
  no: 3, kagit: 'Paper B · Klinik anestezi', kok: 'İntraoperatif ve postoperatif kan basıncı yönetimi', kaynak: '[[K7 s. 721–724]]',
  onermeler: [
    {t:'Ketamin, hipertansif hastada tek başına indüksiyon için tercih edilen ajandır.', d:false, n:'Ketamin tek başına belirgin hipertansiyon yapabilir; küçük doz benzodiazepin ya da propofol sempatik etkisini köreltir. [[K7 s. 722]]'},
    {t:'Preoperatif sempatolitik alan hastada efedrine yanıt azalabilir.', d:true, n:'Bu hastada hipotansiyon için küçük doz doğrudan etkili fenilefrin (25–50 mcg) yararlı olabilir. [[K7 s. 722]]'},
    {t:'Bronkospastik hastalıkta nikardipin ya da klevidipin β-blokere tercih edilebilir.', d:true, n:'β-blokaj reaktif hava yolu hastalığında görece kontrendikedir. [[K7 s. 723]]'},
    {t:'Labetalol refleks taşikardiye yol açmaz.', d:true, n:'Birleşik α- ve β-adrenerjik blokaj refleks taşikardiyi önler; hidralazin ise refleks taşikardi yapabilir. [[K7 s. 723]]'},
    {t:'Böbrek bozukluğu olan ve 2 saatten uzun sürecek girişime alınan hipertansif hastada idrar sondasıyla diürez izlemi genellikle önerilir.', d:true, n:'Kitap önceden böbrek bozukluğu olan ve 2 saati aşacak girişimde kalıcı sondayla idrar izlemini önerir. [[K7 s. 721]]'}
  ]
};

const KL03B_NAV = [
  ['tanim','Tanım'], ['pato','Patofizyoloji'], ['ilac','Uzun dönem tedavi'], ['preop','Preoperatif'],
  ['induksiyon','İndüksiyon'], ['hiper','İntraoperatif HT'], ['postop','Postoperatif'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];

SAYFALAR['dersler/klinik/03b'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 3 · Ders 03b', baslik: 'Hipertansiyon: patofizyoloji ve perioperatif yönetim',
  lede: 'Ameliyat sabahı 185/115 mm Hg ölçülen hastayı ertelemek mi, ameliyata almak mı daha güvenli? İndüksiyonda basınç neden önce düşer, sonra fırlar? [[K7 s. 712]][[K7 s. 721]]',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${KL03B_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl03b-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03b-tanim"><h2>Ne kadar yaygın, nasıl sınıflanır?</h2>
<p class="intro">Hipertansiyon, cerrahi hastalarda en sık görülen preoperatif tıbbi anormalliktir; genel prevalansı %20–25’tir. [[K7 s. 712]]</p>
<div class="viz"><div class="viz-head"><h3>Basıncı girin, kategoriyi görün</h3></div><div data-viz="kl03b_evre"></div><p class="viz-cap">Sistolik ve diyastolik değeri değiştirin; nokta 2017 ACC kategorisine düşer, kesik çizgiler perioperatif risk eşiğini (180/110 mm Hg) gösterir. [[K7 s. 712–713]]</p><p class="viz-foot">Kategori sınırları kitaptan; kategori, sistolik ve diyastolik değerden ağır olanına göre verilir (aşağıdaki nota bakın).</p></div>
<p>Batı toplumlarının çoğunda başlıca ölüm ve sakatlık nedenlerindendir; elektif cerrahiye gelenlerin bir kısmı iyi tedavi edilmiş, birçoğu edilmemiştir. [[K7 s. 712]] Uzun süreli kontrolsüz hipertansiyon aterosklerozu ve organ hasarını hızlandırır; kalp, beyin, böbrek ve damar hastalıklarının başlıca risk etkenidir. [[K7 s. 712]]</p>
<ul><li><b>Komplikasyonlar.</b> Miyokard infarktüsü (MI), konjestif kalp yetersizliği, inme, böbrek yetersizliği, periferik tıkayıcı hastalık ve aort diseksiyonu. [[K7 s. 712]] Konsantrik sol ventrikül hipertrofisi (SVH) kardiyak mortalitenin önemli bir öngördürücüsü olabilir. [[K7 s. 712]]</li>
<li><b>Ölçüm.</b> Kan basıncını postür, günün saati, duygu durumu, yakın zamandaki etkinlik, ilaçlar, cihaz ve teknik etkiler. [[K7 s. 713]] Tanı tek preoperatif ölçümle konmaz, sürekli yüksek ölçüm öyküsüyle doğrulanır. [[K7 s. 713]]</li>
<li><b>Kaygı ve ağrı.</b> Normal kişide de basıncı biraz yükseltebilir; hipertansiyon öyküsü olanda preoperatif yükselme genellikle daha fazladır. [[K7 s. 713]]</li></ul>
<p>Diyastolik ve sistolik basınç ile mortalite arasında doğrudan ve sürekli bir ilişki vardır; bu yüzden tanım keyfîdir ve kılavuza göre değişir. [[K7 s. 713]] Kitap 2017 ACC kılavuzunu kullanır:</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Kategori</th><th>Sistolik (mm Hg)</th><th>Diyastolik (mm Hg)</th></tr></thead><tbody>
<tr><td>Normal</td><td>&lt; 120</td><td>&lt; 80</td></tr>
<tr><td>Yüksek kan basıncı</td><td>120–129</td><td>&lt; 80</td></tr>
<tr><td>Evre 1 hipertansiyon</td><td>130–139</td><td>80–89</td></tr>
<tr><td>Evre 2 hipertansiyon</td><td>&gt; 140</td><td>&gt; 90</td></tr>
<tr><td>Hipertansif ivedi durum</td><td colspan="2">&gt; 180/120; organ hasarı bulgusu yok (ör. hipertansif ensefalopati, kalp yetersizliği) [[K7 s. 713]]</td></tr>
<tr><td>Hipertansif acil durum</td><td colspan="2">&gt; 180/120; sıklıkla papilödem, ensefalopati ya da başka organ hasarı [[K7 s. 713]]</td></tr>
</tbody></table></div>
<div class="note plain"><b>Atlas notu.</b> Kitap evreleri “ve” ile, evre 2’yi &gt; 140/&gt; 90 mm Hg diye verir. 2017 ACC/AHA kılavuzunda sistolik ya da diyastolik ölçütten biri yeterlidir ve evre 2 ≥ 140 ya da ≥ 90 mm Hg’dir.</div></section>

<section class="wrap blk ders-sec" id="kl03b-pato"><h2>Patofizyoloji: direnç, hipertrofi, kaymış otoregülasyon</h2>
<p class="intro">Olguların %80–95’i esansiyel (idiyopatik) hipertansiyondur; kalanı başka bir hastalığa sekonderdir. [[K7 s. 713–714]]</p>
<div class="viz"><div class="viz-head"><h3>Serebral otoregülasyon eğrisi sağa kayar</h3></div><div data-viz="kl03b_otoreg"></div><p class="viz-cap">Ortalama arter basıncını kaydırın: uzun süreli hipertansif hastada platonun 110–180 mm Hg’ye kaydığını, basınç alt sınırın altına inince akımın düştüğünü görün. [[K7 s. 714]][[K7 s. 718]]</p><p class="viz-foot">Eğrilerin biçimi ve normotansif eğrinin yeri şematiktir; normal sınırlar için Fizyoloji 48.</p></div>
<p>Hipertansif hastada normal serebral kan akımı yüksek basınçlarda korunur, yani beyin yüksek basınca alışmıştır. [[K7 s. 714]] Bu yüzden basıncı hızla “normale” indirmek serebral perfüzyonu bozabilir. [[K7 s. 718]] Etkili tedavi bu kaymayı geciktirebilir, bazen geri döndürebilir; kontrollü hastada eğri yeniden sola yaklaşır. [[K7 s. 714]] Otoregülasyonun fizyolojisi: <a href="#/dersler/fizyoloji/48">Serebral kan akımı →</a></p>
<ul><li><b>Sekonder nedenler.</b> Böbrek hastalığı, renal arter darlığı, primer hiperaldosteronizm, Cushing hastalığı, akromegali, feokromositoma, gebelik ve östrojen tedavisi. [[K7 s. 713–714]]</li>
<li><b>Hemodinami.</b> Başlangıçta kalp debisi, sistemik vasküler direnç (SVR) ya da ikisi anormal yüksek olabilir. [[K7 s. 714]] Seyir içinde debi normale döner ya da normal kalır, SVR ise anormal yükselir. [[K7 s. 714]]</li>
<li><b>Kalp.</b> Kronik ard yük artışı konsantrik SVH’ye ve diyastolik işlevin bozulmasına yol açar. [[K7 s. 714]]</li>
<li><b>Hücresel mekanizmalar.</b> Vasküler hipertrofi, hiperinsülinemi, hücre içi kalsiyumda anormal artış ve damar düz kası ile renal tübül hücrelerinde hücre içi sodyum artışı. [[K7 s. 714]]</li>
<li><b>Nörohumoral.</b> Bazı hastalarda sempatik aşırı etkinlik ve sempatik agonistlere artmış yanıt vardır; vazopresör ve vazodilatörlere abartılı yanıt görülebilir. [[K7 s. 714]] Renin–anjiyotensin–aldosteron sisteminin aşırı etkinliği akselere hipertansiyonda önemli görünür. [[K7 s. 714]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03b-ilac"><h2>Uzun dönem tedavi ve anesteziyi ilgilendiren yan etkiler</h2>
<p class="intro">Etkili ilaç tedavisi hipertansiyonun ilerlemesini ve inme, konjestif kalp yetersizliği, koroner arter hastalığı (KAH) ve böbrek hasarı sıklığını azaltır. [[K7 s. 714]]</p>
<div class="viz"><div class="viz-head"><h3>İlaçlar nerede etki eder, hangisi hangi yan etkiyi yapar?</h3></div><div data-viz="kl03b_ilac"></div><p class="viz-cap">Preoperatif muayenede bulduğunuz bir sorunu seçin; nefron, sempatik uç–arteriyol, kalp ve renin–anjiyotensin sisteminde onu yapabilen sınıfın etki yeri yanar. [[K7 s. 716–720]]</p><p class="viz-foot">Etki yerleri kitabın ilaç özeti tablosundan, eşleştirmeler uzun dönem yan etki tablosundandır [[K7 s. 716–719]]; çizim şematiktir.</p></div>
<p>Etkili tedavi SVH ve değişmiş serebral otoregülasyon gibi eşlik eden değişiklikleri geciktirebilir, bazen geri döndürebilir. [[K7 s. 714]]</p>
<ol><li><b>İlaç dışı önlemler.</b> Diyet ve kilo verme gibi girişimler önce denenir. [[K7 s. 713]]</li>
<li><b>Birincil ajan.</b> Tiyazid, ACE inhibitörü (ACEİ), anjiyotensin reseptör blokeri (ARB) ya da kalsiyum kanal blokeri (KKB). [[K7 s. 713]] Evre 1’de bazen tek ilaç yeter; kılavuzlar ve sonuç çalışmaları ilk üçünü destekler, eşlik eden hastalık seçimi yönlendirir. [[K7 s. 714]]</li>
<li><b>Ek ajan.</b> Gerekirse β-bloker gibi ikincil ajanlar eklenir. [[K7 s. 713]] Orta–ağır hipertansiyonda çoğu zaman iki ya da üç ilaç gerekir; tek ilaç yetmezse diüretik + β-bloker + ACEİ sıklıkla etkilidir. [[K7 s. 714]]</li></ol>
<p>ACEİ (ya da ARB) kalp yetersizliği, sol ventrikül disfonksiyonu ya da geçirilmiş MI olan hastada sağkalımı uzatır. [[K7 s. 714–715]] Anestezi uygulayıcısı yaygın ilaçların adını, etki mekanizmasını ve yan etkilerini bilmelidir. [[K7 s. 715]] Ayrıntılı farmakoloji: <a href="#/dersler/farmakoloji/17">Antihipertansifler →</a></p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Sınıf (örnek)</th><th>Etki</th><th>Toksisite ve uzun dönem yan etkiler</th></tr></thead><tbody>
<tr><td>Tiyazid (hidroklorotiyazid, klortalidon)</td><td>Distal kıvrımlı tübülde Na/Cl taşıyıcısını bloke eder; kan hacmi azalır, damar etkileri tam anlaşılamamıştır; hipertansiyon ve hafif kalp yetersizliğinde kullanılır. [[K7 s. 716]]</td><td>Hipokalemi, hiponatremi, hiperglisemi, hiperürisemi, hipomagnezemi, hiperlipidemi, hiperkalsemi. [[K7 s. 719]]</td></tr>
<tr><td>Kıvrım diüretiği (furosemid)</td><td>Henle kulpunda Na/K/Cl taşıyıcısını bloke eder; tiyazide benzer ama daha etkilidir, ağır hipertansiyon ve kalp yetersizliğinde. [[K7 s. 716]]</td><td>Hipokalemi, hiperglisemi, hipokalsemi, hipomagnezemi, metabolik alkaloz. [[K7 s. 719]]</td></tr>
<tr><td>Potasyum tutucu (spironolakton, eplerenon)</td><td>Toplayıcı tübülde aldosteron reseptörünü bloke eder; Na atılımı artar, K atılımı azalır; kalp yetersizliği mortalitesini azaltır. [[K7 s. 716]]</td><td>Hiperkalemi. [[K7 s. 719]]</td></tr>
<tr><td>Santral α₂-agonist (klonidin, metildopa)</td><td>Santral sempatik çıkışı ve norepinefrin salınımını azaltır; klonidin yama olarak da var, madde yoksunluğunda da kullanılır. [[K7 s. 716]]</td><td>Postüral hipotansiyon, sedasyon, ağız kuruluğu, depresyon, azalmış anestezik gereksinimi, bradikardi, rebound hipertansiyon; metildopa ile pozitif Coombs, hemolitik anemi ve hepatit. [[K7 s. 716]][[K7 s. 719]]</td></tr>
<tr><td>Sinir ucu blokerleri (rezerpin, guanetidin)</td><td>Rezerpin nörotransmiter depolarını tüketir, etkisi günler sürer, nadiren kullanılır; guanetidin amin salınımını engeller. [[K7 s. 716]]</td><td>Psikiyatrik depresyon, gastrointestinal bozukluk (rezerpin); ağır ortostatik hipotansiyon, cinsel işlev bozukluğu (guanetidin). [[K7 s. 716]] Bu grupta postüral hipotansiyon, ishal, sıvı tutulumu. [[K7 s. 719]]</td></tr>
<tr><td>α₁-bloker (prazosin, terazosin, doksazosin)</td><td>Sempatik vazokonstriksiyonu önler, prostat tonusunu azaltır; benign prostat hiperplazisinde de kullanılır. [[K7 s. 716]]</td><td>Postüral hipotansiyon, taşikardi, sıvı tutulumu. [[K7 s. 716]][[K7 s. 719]]</td></tr>
<tr><td>β-bloker (β₁-seçici metoprolol, atenolol; seçici olmayan propranolol; karvedilol α da bloke eder; nebivolol NO salar)</td><td>Sempatik kardiyak uyarıyı ve renin salgısını azaltır; hipertansiyon, kalp yetersizliği, koroner hastalık. [[K7 s. 716]]</td><td>Bradikardi, ileti bloğu, miyokard depresyonu, artmış bronş tonusu, sedasyon, yorgunluk, depresyon. [[K7 s. 719]]</td></tr>
<tr><td>KKB (verapamil, diltiazem; nifedipin, amlodipin)</td><td>Verapamil ve diltiazem kalp hızını ve debiyi de azaltır; dihidropiridinler damar kanallarını kalptekinden çok bloke eder. [[K7 s. 717]]</td><td>Kardiyak depresyon, bradikardi, ileti bloğu (verapamil, diltiazem); periferik ödem, taşikardi (nifedipin); nondepolarizan blokta artış. [[K7 s. 719]]</td></tr>
<tr><td>Doğrudan vazodilatör (hidralazin, minoksidil)</td><td>Hidralazin NO salınımı, minoksidil K kanalı açılması yoluyla; arteriyolleri venlerden çok genişletir. [[K7 s. 717]]</td><td>Refleks taşikardi, angina, sıvı tutulumu, baş ağrısı; lupus benzeri sendrom (hidralazin); plevral ya da perikardiyal efüzyon, hipertrikoz (minoksidil). [[K7 s. 717]][[K7 s. 719]]</td></tr>
<tr><td>ACEİ (kaptopril vb.)</td><td>Anjiyotensin II’yi, vazokonstriksiyonu ve aldosteronu azaltır, bradikinini artırır; hipertansiyon, kalp yetersizliği, diyabet. [[K7 s. 717]]</td><td>Öksürük, anjiyoödem, refleks taşikardi, sıvı tutulumu, böbrek işlev bozukluğu, hiperkalemi, kemik iliği depresyonu (kaptopril); teratojenik. [[K7 s. 717]][[K7 s. 719]]</td></tr>
<tr><td>Renin inhibitörü (aliskiren)</td><td>Renin enzimini inhibe eder; anjiyotensin I, II ve aldosteronu azaltır. [[K7 s. 717]]</td><td>Hiperkalemi, böbrek işlev bozukluğu; olası teratojen. [[K7 s. 717]]</td></tr>
<tr><td>ARB (losartan vb.)</td><td>AT₁ reseptörünü bloke eder; bradikinin artmaz. [[K7 s. 717]]</td><td>Hipotansiyon, bilateral renal arter darlığında böbrek yetersizliği, hiperkalemi; öksürük ACEİ’den azdır. [[K7 s. 717]][[K7 s. 719]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl03b-preop"><h2>Ameliyattan önce: ertelemek mi, sürdürmek mi?</h2>
<p class="intro">Sistolik 180 mm Hg ve diyastolik 110 mm Hg’nin altındaki basınçlar artmış perioperatif riskle ilişkilendirilmemiştir. [[K7 s. 712]]</p>
<div class="viz"><div class="viz-head"><h3>Ameliyat sabahı yüksek basınç: karar algoritması</h3></div><div data-viz="kl03b_karar"></div><p class="viz-cap">Hastanın durumunu seçin; algoritmada izlenecek dal yanar. [[K7 s. 712–713]][[K7 s. 718]]</p><p class="viz-foot">Kitap kesin bir erteleme eşiği vermez; dallar kitabın tarttığı ölçütleri gösterir.</p></div>
<p>Optimal kontrollü olanlar dışında çoğu hasta ameliyathaneye bir miktar hipertansiyonla gelir. [[K7 s. 717]] Orta preoperatif yükselme (diyastolik &gt; 90–110 mm Hg) postoperatif komplikasyonla açıkça ilişkili değildir. [[K7 s. 717]] Ancak tedavisiz ya da kötü kontrollü hastada intraoperatif iskemi, aritmi ve hemodinamik dengesizlik daha olasıdır; anestezi derinliğini dikkatle ayarlamak ve vazoaktif ilaç kullanmak kötü preoperatif kontrole bağlı postoperatif komplikasyonları azaltmalıdır. [[K7 s. 718]]</p>
<p>Basınç 180/110 mm Hg’yi aşarsa ikilem doğar: oral tedaviyi düzeltmek için ertelemek gecikme riskini ekler, ameliyata almak hızlı etkili intravenöz ajanlarla kontrol gerektirir. [[K7 s. 712]] Tedavi edilip ameliyat edilenlerde kardiyak olay sıklığı, ertelenenlerdekine benzer olabilir. [[K7 s. 712–713]] Preoperatif hipertansiyonu olan hastada intraoperatif hipotansiyon da daha olasıdır. [[K7 s. 713]]</p>
<ul><li><b>Hızlı normotansiyon hedeflenmez.</b> Değişmiş otoregülasyon nedeniyle aşırı düşüş serebral perfüzyonu bozabilir; kısa sürede normale indirmek her zaman mümkün ya da istenir değildir. [[K7 s. 718]]</li>
<li><b>Erteleme.</b> Sürekli diyastolik basıncı 110 mm Hg’nin üstünde olan hastada, beklenen yarar riski aştığında ertelenir; karara yön veren çalışma azdır. [[K7 s. 718]]</li>
<li><b>İlaçlar.</b> Nadir istisnalar dışında antihipertansifler ameliyata dek sürdürülür. [[K7 s. 718]] Bazı klinisyenler intraoperatif hipotansiyon nedeniyle ACEİ ve ARB’yi ameliyat sabahı keser; bu, belirgin perioperatif hipertansiyon ve parenteral ilaç gereksinimini artırır, ameliyat sonrası ilacın yeniden başlatılmasının hatırlanmasını gerektirir. [[K7 s. 718]]</li></ul>
<div class="note plain"><b>Atlas notu.</b> Kitap ACEİ ve ARB’nin sürdürülmesinden yanadır. 2022 ESC kılavuzu kalp yetersizliği olmayan hipertansif hastada bu ilaçların ameliyat günü kesilmesinin düşünülebileceğini söyler.</div>
<h3>Öykü, muayene ve tetkik</h3>
<div class="cols">
<div class="card"><h4>Öykü</h4><p>Hipertansiyonun şiddeti ve süresi, ilaçlar, ilaç uyumu ve komplikasyonlar sorulur. [[K7 s. 718]] Göğüs ağrısı, egzersiz toleransı, özellikle gece nefes darlığı, bağımlı ödem, postüral baş dönmesi, senkop, epizodik görme ya da nörolojik belirti ve kladikasyon araştırılır; ilaç yan etkileri belirlenir. [[K7 s. 718–719]]</p></div>
<div class="card"><h4>Muayene</h4><p>Oftalmoskopide retina damar değişiklikleri genellikle arterioskleroz ve diğer organ hasarıyla paralel gider. [[K7 s. 719]] S4 galo SVH’de sıktır; raller ve S3 galo geç bulgudur, kalp yetersizliğini gösterir. [[K7 s. 719]] Basınç yatarak ve ayakta ölçülebilir; ortostatik değişiklik hacim azalmasına, aşırı vazodilatasyona ya da sempatolitik ilaca bağlı olabilir. [[K7 s. 719]]</p></div>
<div class="card"><h4>Karotis üfürümü</h4><p>Asemptomatik üfürüm genellikle hemodinamik açıdan önemsizdir, ama koronerleri de etkileyen aterosklerozu yansıtabilir. [[K7 s. 719–720]] İleri inceleme, ameliyatın aciliyetine ve sonucun tedaviyi değiştirme olasılığına göre yapılır; yaygınlığı karotis Doppler gösterir. [[K7 s. 720]]</p></div>
<div class="card"><h4>EKG ve görüntüleme</h4><p>EKG sıklıkla normaldir; uzun öyküde iskemi, ileti anormalliği, eski infarktüs, SVH ya da strain görülebilir. [[K7 s. 720]] Normal EKG KAH’yi ya da SVH’yi, grafide normal kalp boyutu hipertrofiyi dışlamaz. [[K7 s. 720]] Ekokardiyografi SVH için duyarlıdır, kalp yetersizliği belirtisi olanda sistolik ve diyastolik işlevi değerlendirir; akciğer grafisi asemptomatik hastada nadiren yararlıdır, kardiyomegali ya da pulmoner vasküler konjesyon gösterebilir. [[K7 s. 720]]</p></div>
<div class="card"><h4>Laboratuvar</h4><p>Böbrek işlevi serum kreatininiyle, potasyum diüretik ya da digoksin alanda ve böbrek bozukluğunda ölçülür. [[K7 s. 720]] Diüretikte 3–3,5 mEq/L hipokalemi sıktır, sonucu kötüleştirmez; replasman yalnız semptomatik ya da digoksin alan hastada yapılır. [[K7 s. 720]] Hipomagnezemi sıktır ve perioperatif aritmi nedeni olabilir; hiperkalemi potasyum tutucu diüretik ya da ACEİ alanda, özellikle böbrek bozukluğunda görülür. [[K7 s. 720]]</p></div>
<div class="card"><h4>Hazırlık ve premedikasyon</h4><p>Ameliyattan önceki gece ve sabah verilen karbonhidratlı içecek indüksiyon sonrası hemodinamik dengeyi destekleyebilir. [[K7 s. 719]] Hafif–orta “beyaz önlük” hipertansiyonu midazolam gibi bir anksiyolitikle çoğu zaman geçer. [[K7 s. 720]]</p></div>
</div><div class="viz"><div class="viz-head"><h3>Kan basıncı ölçümü ve muayene</h3></div><div data-viz="kl03b_karar_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl03b-induksiyon"><h2>Ameliyat sırasında hedef ve indüksiyon</h2>
<p class="intro">Arteriyel basınç genellikle preoperatif düzeyin %20’si içinde tutulmalıdır. [[K7 s. 721]]</p>
<div class="viz"><div class="viz-head"><h3>İndüksiyondan entübasyona arter basıncı dalgası</h3></div><div data-viz="kl03b_induksiyon"></div><p class="viz-cap">Adımları izleyin: indüksiyonda abartılı düşüş, laringoskopide abartılı yükselme ve önleyici ilaçlarla dalganın %20 bandında kalması. [[K7 s. 721–722]]</p><p class="viz-foot">Dalga ve zaman ekseni şematiktir; dozlar kitaptandır.</p></div>
<p>Sınırda hipertansiyonu olan hasta normotansif gibi yönetilebilir. [[K7 s. 720–721]] Uzun süreli ya da kötü kontrollü hastada otoregülasyon değiştiği için yeterli serebral akım normalden yüksek ortalama basınç gerektirebilir. [[K7 s. 721]] Hipertansiyon, özellikle taşikardiyle birlikte, miyokard iskemisi ya da ventrikül disfonksiyonu başlatabilir veya ağırlaştırabilir. [[K7 s. 721]]</p>
<ul><li><b>Monitörizasyon.</b> Çoğu hastada özel monitör gerekmez. [[K7 s. 721]] İntraarteriyel basınç geniş basınç dalgalanması olan ve ön ya da ard yükte hızlı, belirgin değişiklik beklenen büyük cerrahideki hastaya ayrılır; EKG iskemi bulgusuna odaklanır. [[K7 s. 721]]</li>
<li><b>İdrar ve sıvı.</b> Önceden böbrek bozukluğu olan ve 2 saatten uzun girişime alınan hastada idrar kalıcı sondayla izlenir. [[K7 s. 721]] Hipertrofik ventrikülün kompliyansı azdır; aşırı intravenöz sıvı pulmoner arter basıncını yükseltip konjesyon yapabilir. [[K7 s. 721]]</li></ul>
<p>Preoperatif kontrol ne olursa olsun birçok hasta indüksiyona abartılı hipotansiyonla, entübasyona abartılı hipertansiyonla yanıt verir. [[K7 s. 721]] Düşüşün nedenleri: antihipertansiflerin ve genel anesteziklerin çoğu vazodilatör, kardiyak depresan ya da ikisidir; birçok hasta hacmi azalmış gelir; sempatolitikler koruyucu refleksleri zayıflatır ve vagal etkinlik karşılıksız kalır. [[K7 s. 721]]</p>
<p>Hava yolu manipülasyonu sırasında ağır hipertansiyon gelişebilir; bunu azaltmak için entübasyondan önce aşağıdaki tekniklerden biri kullanılabilir. [[K7 s. 721–722]] Bu basamak şekildeki üçüncü adımdır: yükselmeyi önlemek, ortaya çıktıktan sonra tedavi etmekten kolaydır.</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Entübasyon yanıtını azaltma (biri seçilir)</th><th>Doz</th></tr></thead><tbody>
<tr><td>Güçlü volatil ajanla anesteziyi derinleştirmek</td><td>—</td></tr>
<tr><td>Opioid bolusu</td><td>Fentanil 2,5–5 mcg/kg; alfentanil 15–25 mcg/kg; sufentanil 0,5–1,0 mcg/kg; remifentanil 0,5–1 mcg/kg</td></tr>
<tr><td>Lidokain (intravenöz, intratrakeal ya da hava yoluna topikal)</td><td>1,5 mg/kg</td></tr>
<tr><td>β-adrenerjik blokaj</td><td>Esmolol 0,3–1,5 mg/kg; metoprolol 1–5 mg; labetalol 5–20 mg</td></tr>
</tbody></table></div>
<p class="viz-foot">Tablo: [[K7 s. 721–722]]</p>
<ul><li><b>İndüksiyon ajanı.</b> Hiçbir ajanın üstünlüğü gösterilmemiştir; propofol, barbitüratlar, benzodiazepinler ve etomidat çoğu hastada eşit güvenlidir. [[K7 s. 722]] Ketamin tek başına belirgin hipertansiyon yapabilir, ama neredeyse hiç tek başına kullanılmaz; küçük doz benzodiazepin ya da propofol sempatik etkisini köreltir ya da kaldırır. [[K7 s. 722]]</li>
<li><b>İdame.</b> Volatil ya da intravenöz ajanla güvenle sürdürülür; volatil ajan ya da intravenöz vazodilatör eklemek basınç kontrolünü kolaylaştırır. [[K7 s. 722]]</li>
<li><b>Vazopresör.</b> Hipotansiyonda küçük doz doğrudan etkili fenilefrin (25–50 mcg) yararlı olabilir; sempatolitik alanda efedrine yanıt azalabilir. [[K7 s. 722]] Vazopressin bolus ya da infüzyonu veya norepinefrin infüzyonu damar tonusunu geri getirir. [[K7 s. 722]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03b-hiper"><h2>İntraoperatif hipertansiyon: önce neden, sonra ajan</h2>
<p class="intro">Anesteziyi (özellikle volatil ajanla) derinleştirmeye yanıt vermeyen hipertansiyon parenteral ajanlarla tedavi edilir; önce kolay geri döndürülebilir nedenler dışlanır. [[K7 s. 723]]</p>
<div class="viz"><div class="viz-head"><h3>Hangi hastaya hangi ajan, ne kadar hızlı, ne kadar süre?</h3></div><div data-viz="kl03b_ajan"></div><p class="viz-cap">Önce yetersiz derinlik, hipoksemi ve hiperkapniyi dışlayın; sonra hasta profilini seçin: önerilen ajanların çubukları yeşil, kaçınılanlar kesik kırmızı yanar. [[K7 s. 723]]</p><p class="viz-foot">Başlangıç ve süreler aşağıdaki tablodan (Tablo 21–5), zaman ekseni logaritmiktir [[K7 s. 723]]. Kalp hızına göre seçim derlenmede de geçerlidir [[K7 s. 724]].</p></div>
<p>Şekildeki ilk kapı en sık atlanan adımdır: yetersiz anestezi derinliği, hipoksemi ya da hiperkapni varken antihipertansif başlamak nedeni gizler. [[K7 s. 723]] Seçimi hipertansiyonun şiddeti, akutluğu ve nedeni; bazal ventrikül işlevi; kalp hızı ve bronkospastik akciğer hastalığı belirler. [[K7 s. 723]]</p>
<ul><li><b>β-blokaj (metoprolol, esmolol, labetalol).</b> Tek başına ya da ek olarak, ventrikül işlevi iyi ve kalp hızı yüksek hastada iyi seçimdir; reaktif hava yolu hastalığında görece kontrendikedir. [[K7 s. 723]]</li>
<li><b>Nikardipin, klevidipin.</b> Bronkospastik hastada β-blokere tercih edilebilir. [[K7 s. 723]]</li>
<li><b>Nitroprussid.</b> Orta–ağır hipertansiyonda en hızlı ve etkili ajandır, ama büyük ölçüde yerini başka ajanlara bırakmıştır. [[K7 s. 723]]</li>
<li><b>Nitrogliserin.</b> Daha az etkili olabilir; miyokard iskemisini tedavi etmede ve önlemede yararlıdır. [[K7 s. 723]]</li>
<li><b>Fenoldopam.</b> Dopaminerjik (D₁) agonisttir ve böbrek kan akımını artırır. [[K7 s. 717]][[K7 s. 723]]</li>
<li><b>Hidralazin.</b> Sürekli kontrol sağlar, ama etkisi gecikir ve refleks taşikardi yapabilir; labetalol birleşik α- ve β-blokaj nedeniyle refleks taşikardi yapmaz. [[K7 s. 723]]</li></ul>
<p>Parenteral grup (nitroprussid NO salar, fenoldopam D₁ reseptörünü uyarır, diazoksid K kanalını açar, labetalol α ve β reseptörü bloke eder) güçlü vazodilatasyonla hipertansif acil durumda kullanılır; etkisi kısadır, toksisitesi aşırı hipotansiyon ve şoktur. [[K7 s. 717]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Ajan</th><th>Doz aralığı</th><th>Başlangıç</th><th>Süre</th></tr></thead><tbody>
<tr><td>Nitroprussid</td><td>0,5–10 mcg/kg/dk</td><td>30–60 sn</td><td>1–5 dk</td></tr>
<tr><td>Nitrogliserin</td><td>0,5–10 mcg/kg/dk</td><td>1 dk</td><td>3–5 dk</td></tr>
<tr><td>Esmolol</td><td>1 dk’da 0,5 mg/kg; 50–300 mcg/kg/dk</td><td>1 dk</td><td>12–20 dk</td></tr>
<tr><td>Labetalol</td><td>5–20 mg</td><td>1–2 dk</td><td>4–8 saat</td></tr>
<tr><td>Metoprolol</td><td>2,5–5 mg</td><td>1–5 dk</td><td>5–8 saat</td></tr>
<tr><td>Hidralazin</td><td>5–20 mg</td><td>5–20 dk</td><td>4–8 saat</td></tr>
<tr><td>Klevidipin</td><td>1–32 mg/saat</td><td>1–3 dk</td><td>5–15 dk</td></tr>
<tr><td>Nikardipin</td><td>5–15 mg/saat</td><td>1–5 dk</td><td>3–4 saat</td></tr>
<tr><td>Enalaprilat</td><td>0,625–1,25 mg</td><td>6–15 dk</td><td>4–6 saat</td></tr>
<tr><td>Fenoldopam</td><td>0,1–1,6 mcg/kg/dk*</td><td>5 dk</td><td>5 dk</td></tr>
</tbody></table></div>
<p class="viz-foot">Akut tedavide parenteral ajanlar [[K7 s. 723]]. *Atlas notu: kitap tablosunda fenoldopam birimi mg/kg/dk basılmıştır; ürün bilgisindeki birim mcg/kg/dk’dır (1000 kat fark).</p></section>

<section class="wrap blk ders-sec" id="kl03b-postop"><h2>Derlenme ünitesi ve sonrası</h2>
<p class="intro">Postoperatif hipertansiyon sıktır ve bazal kontrolü kötü hastada beklenmelidir. [[K7 s. 724]]</p>
<div class="viz"><div class="viz-head"><h3>Derlenmede yükselen basınç</h3></div><div data-viz="kl03b_postop"></div><p class="viz-cap">Kalp hızını seçin, basamak kaydırıcısıyla nedenleri tek tek düzeltin ve beşinci basamakta parenteral ajanı ekleyin; arter basıncı izi ve sütür hattındaki hematom buna göre değişir. [[K7 s. 724]]</p><p class="viz-foot">Basınç ve kalp hızı değerleri ile hematom büyüklüğü şematiktir; nedenler, riskler ve ilaç seçimi kitaptandır [[K7 s. 724]].</p></div>
<p>Basınç derlenme ünitesinde ve erken postoperatif dönemde yakından izlenir. [[K7 s. 724]] Belirgin ve süren yükselme yara hematomuna ve vasküler sütür hattının bozulmasına katkıda bulunabilir. [[K7 s. 724]]</p>
<ul><li><b>Nedenler.</b> Çoğu zaman çok etkenlidir: solunum anormallikleri, kaygı ve ağrı, hacim yüklenmesi, mesane distansiyonu ya da bunların birleşimi. [[K7 s. 724]]</li>
<li><b>Tedavi.</b> Katkıda bulunan nedenler düzeltilir, gerekirse parenteral antihipertansif verilir. [[K7 s. 724]] İntravenöz labetalol hipertansiyon ve taşikardide, vazodilatörler yavaş kalp hızında yararlıdır. [[K7 s. 724]]</li>
<li><b>Oral ilaçlar.</b> Hasta ağızdan almaya başlayınca preoperatif antihipertansifler yeniden başlanır. [[K7 s. 724]]</li></ul><div class="viz"><div class="viz-head"><h3>Derlenmede kan basıncı yükselirse</h3></div><div data-viz="kl03b_postop_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl03b-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03b-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03b-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>ACE inhibitörü ve tiyazid kullanan, uzun süredir hipertansif bir hasta elektif bir girişim için geliyor; ameliyat sabahı basıncı 185/115 mm Hg. [[K7 s. 712]] Ameliyata alır mısınız? Alırsanız indüksiyonu ve basınç hedefinizi nasıl planlarsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Tek ölçümle yetinmem; ölçümü yinelerim, kaygı ve ağrıyı dışlarım, öyküden sürekli yüksekliği doğrularım. [[K7 s. 713]]</li>
<li>180/110 mm Hg üstünde ikilemi tartarım: ertelemenin gecikme riski ile intravenöz ajanlarla kontrol; sonuçlar benzer olabilir. [[K7 s. 712–713]]</li>
<li>Kararı şiddete; iskemi, ventrikül disfonksiyonu, serebrovasküler ya da renal tutulum olasılığına; girişimin doğasına ve aciliyetine göre bireyselleştiririm. [[K7 s. 718]]</li>
<li>Öykü, oftalmoskopi, S3–S4, ortostatik ölçüm, EKG, kreatinin ve potasyumla organ hasarını ararım; hiperkalemiye ve hipomagnezemiye dikkat ederim. [[K7 s. 718–720]]</li>
<li>Hızlı normotansiyon hedeflemem; basıncı preoperatif düzeyin %20’si içinde tutarım. [[K7 s. 718]][[K7 s. 721]]</li>
<li>İndüksiyonda hipotansiyona fenilefrinle, entübasyon yanıtına opioid, lidokain, β-bloker ya da volatil ajanla hazırlanırım. [[K7 s. 721–722]]</li>
<li>Derlenmede ağrı, hipoksi, hacim ve mesaneyi düzeltir, gerekirse labetalol veririm; oral ilaçları yeniden başlatırım. [[K7 s. 724]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Serebral otoregülasyon eğrisinin hipertansif hastada sağa kaymasını ve indüksiyon–entübasyon sırasında basıncın %20 bandının önce altına, sonra üstüne çıkışını çizin. [[K7 s. 714]][[K7 s. 721]]</div>
<h3>Ek sorular</h3><ul><li>ACE inhibitörünü ameliyat sabahı keser misiniz? Gerekçesi nedir?</li><li>Bronkospastik hastada intraoperatif hipertansiyonu hangi ajanla tedavi edersiniz?</li><li>Diüretik alan hastada potasyum 3,2 mEq/L ise ne yaparsınız?</li><li>Hangi hastaya arter kateteri ve idrar sondası takarsınız?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03b-ozet"><h2>Özet</h2><ul class="ozet">
<li>Hipertansiyon en sık preoperatif tıbbi sorundur; tanı yinelenen yüksek ölçümlerle konur. [[K7 s. 712–713]]</li>
<li>Uzun süreli hastalıkta SVR yüksek, ventrikül hipertrofik ve otoregülasyon sağa kaymıştır. [[K7 s. 714]]</li>
<li>180/110 mm Hg altı artmış perioperatif riskle ilişkilendirilmemiştir; üstünde erteleme kararı bireyseldir. [[K7 s. 712]][[K7 s. 718]]</li>
<li>Antihipertansifler genellikle ameliyata dek sürdürülür; ACEİ ve ARB’yi kesmek de, sürdürmek de bir bedel taşır. [[K7 s. 718]]</li>
<li>Basınç preoperatif düzeyin %20’si içinde tutulur; indüksiyonda düşüş, entübasyonda yükselme beklenir. [[K7 s. 721]]</li>
<li>İntraoperatif ve derlenmedeki hipertansiyonda önce neden düzeltilir, ajan kalp hızına, ventrikül işlevine ve bronkospazma göre seçilir. [[K7 s. 723–724]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03b"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/03a">← Kalp dışı cerrahide preoperatif kardiyak risk değerlendirmesi</a><a href="#/dersler/klinik/03c">Sonraki: İskemik kalp hastalığı: tedavi ve preoperatif hazırlık →</a></nav></section>`
};
