VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03d-1'] = {
  no: 1, kagit: 'Paper B · Klinik anestezi', kok: 'Koroner arter hastalığında intraoperatif iskemi izlemi', kaynak: '[[K7 s. 739–744]]',
  onermeler: [
    {t:'Yukarı eğimli ST çökmesi iskemi için aşağı eğimli ST çökmesinden daha özgüldür.', d:false, n:'Aşağı eğimli ve horizontal ST çökmesi, yukarı eğimli çökmeden daha özgüldür. [[K7 s. 741]]'},
    {t:'Yalnız bir derivasyon izlenebiliyorsa en duyarlı seçenek modifiye V5 derivasyonudur.', d:true, n:'Tek derivasyonda en yüksek duyarlılığı modifiye V5 verir; ideal olarak en az iki derivasyon birlikte izlenir. [[K7 s. 742]]'},
    {t:'Hipotansiyon iskemik atağın en erken ve en sık hemodinamik bulgusudur.', d:false, n:'En sık bulgular hipertansiyon ve taşikardidir; hipotansiyon ilerleyen ventrikül işlev bozukluğunun geç ve kötü bir bulgusudur. [[K7 s. 743]]'},
    {t:'Yeni bölgesel duvar hareket bozukluğu iskemiyi EKG değişikliğinden daha erken gösterir.', d:true, n:'Koroner akımın azaltıldığı hayvan çalışmalarında duvar hareket bozukluğu EKG değişikliklerinden önce gelişir. [[K7 s. 744]]'},
    {t:'Kalp dışı cerrahide rutin intraoperatif TEE önerilir.', d:false, n:'ACC/AHA önerilerinde rutin intraoperatif TEE yarar sağlamaz; TEE hemodinamik instabilitede ve uzmanlık erişilebilir olduğunda uygundur. [[K7 s. 740]]'}
  ]
};
VERI.sorular['kl03d-2'] = {
  no: 2, kagit: 'Paper B · Klinik anestezi', kok: 'Perioperatif supraventriküler ve ventriküler aritmiler', kaynak: '[[K7 s. 744–749]]',
  onermeler: [
    {t:'Bilinen WPW sendromunda SVT prokainamid ya da ibutilidle tedavi edilebilir.', d:true, n:'Bilinen WPW’de bu iki ilaç kullanılabilir; amiodaron, adenozin, digoksin ve dihidropiridin olmayan kalsiyum kanal blokerleri ise sınıf III öneridir. [[K7 s. 745]]'},
    {t:'Süresi bilinmeyen AF’de kardiyoversiyondan önce bir haftalık antikoagülasyon yeterlidir.', d:false, n:'Süre 48 saati aşıyorsa ya da bilinmiyorsa kardiyoversiyondan 3 hafta önce ve 4 hafta sonra antikoagülasyon önerilir. [[K7 s. 746]]'},
    {t:'Süreksiz VT 30 saniyeden kısa sürer ve kendiliğinden sonlanır.', d:true, n:'Sürekli VT ise 30 saniyeden uzun sürer. [[K7 s. 748]]'},
    {t:'Duraklamaya bağlı torsades de pointes’te pacing ya da izoproterenol infüzyonu yararlı olabilir.', d:true, n:'Duraklamalarla gelişen torsades’ta pacing etkili olabilir, bazı hastalar izoproterenol infüzyonundan yarar görür. [[K7 s. 749]]'},
    {t:'Aksesuar yolu olan hastada AF gelişirse verapamil aksesuar yoldan iletimi yavaşlatır.', d:false, n:'Dijital, verapamil ve diltiazem AV düğümü yavaşlatır ama aksesuar yoldan iletimi yavaşlatmaz; hemodinamik çöküş gelişebilir. [[K7 s. 746]]'}
  ]
};
VERI.sorular['kl03d-3'] = {
  no: 3, kagit: 'Paper B · Klinik anestezi', kok: 'ICD’li hasta, kalp yetersizliği ve hipertrofik kardiyomiyopati', kaynak: '[[K7 s. 749–754]]',
  onermeler: [
    {t:'ICD üzerine mıknatıs konması cihazı asenkron pacemaker’a çevirir.', d:false, n:'Mıknatıs ICD’nin antitaşikardi işlevini kapatabilir ama asenkron pacemaker’a çevirmez. [[K7 s. 750]]'},
    {t:'Monopolar koter kullanılacaksa topraklama plağı ICD’ye olabildiğince yakın yerleştirilir.', d:false, n:'Topraklama plağı ICD’den uzağa konur; bipolar koter ve kısa vuruşlar da sorun olasılığını azaltır. [[K7 s. 750]]'},
    {t:'Elektrofizyoloji işlemi sırasında kan basıncının aniden düşmesi perikard tamponadını düşündürür.', d:true, n:'Bu durumda tamponattan şüphelenilir; acil drenaj gerekebilir. [[K7 s. 749]]'},
    {t:'Hipertrofik kardiyomiyopatide çıkış yolu obstrüksiyonunu azaltmak için vazodilatasyon ve kontraktilite artışı istenir.', d:false, n:'Amaç yeterli damar içi hacmi korumak, vazodilatasyondan kaçınmak ve β-blokerle kontraktiliteyi azaltmaktır. [[K7 s. 754]]'},
    {t:'Diüretik kullanan kalp yetersizliği hastasında ameliyattan önce elektrolitler ölçülmelidir.', d:true, n:'Diüretikler sıklıkla hipokalemiye yol açar. [[K7 s. 753]]'}
  ]
};

const KL03D_NAV = [
  ['denge','Arz–talep'], ['izlem','İzlem ve öneriler'], ['ekg','EKG'], ['stent','Stent'], ['tee','Hemodinami ve TEE'],
  ['svt','SVT ve WPW'], ['af','AF'], ['vt','Ventriküler aritmiler'], ['crt','ICD ve CRT'], ['icd','Ameliyatta ICD'],
  ['ky','Kalp yetersizliği'], ['diyastol','Diyastolik işlev'], ['hkm','HKM'], ['p1','Part I'], ['p2','Part II'], ['ozet','Özet']
];
function KL03D_SEKIL(id, baslik, cap, foot, ic) {
  return `<div class="viz kl03d-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl03d_${id}">${ic || ''}</div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/03d'] = {
  grup: 'dersler', eyebrow: 'Klinik · Bölüm 3 · Ders 03d', baslik: 'İskemik kalp hastalığında intraoperatif yönetim, aritmiler, kalp pilleri ve kalp yetersizliği',
  lede: 'Koroner hastada ameliyat sırasında iskemiyi ne başlatır, ilk olarak nerede görürsünüz? Aritmi, ICD, kalp yetersizliği ya da hipertrofik kardiyomiyopati planı nasıl değiştirir?',
  html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${KL03D_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl03d-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03d-denge"><h2>İntraoperatif hedef: arz–talep dengesi</h2>
<p class="intro">İskemik kalp hastalığında tartışmasız öncelik, miyokardın oksijen arz–talep dengesini olumlu tutmaktır. [[K7 s. 739]]</p>
${KL03D_SEKIL('denge', 'Bir bozulma seçin: terazi hangi yöne kayar?', 'Seçilen olayın talebi mi, arzı mı yoksa ikisini birden mi bozduğunu ve kitabın önerdiği karşı önlemi gösterir. [[K7 s. 739]]', 'Şematik gösterim · Terazide yalnız yön vardır, büyüklük ölçeği yoktur. [[K7 s. 739]]')}
<p>Ameliyat dönemi bu dengeyi bozan etken ve olaylarla doludur; başlıca rolü sempatik aktivasyon oynar. [[K7 s. 738–739]] Hipertansiyon ve artmış kontraktilite talebi yükseltir, taşikardi ise hem talebi artırır hem arzı azaltır. [[K7 s. 739]] İskemi çoğu zaman taşikardiyle birlikte görülür, ama belirgin bir hemodinamik bozukluk olmadan da gelişebilir. [[K7 s. 739]]</p>
<ul>
<li><b>Kalp hızı ve kan basıncı.</b> Otonom kaynaklı artışlar daha derin genel anestezi, adrenerjik blokaj, vazodilatörler ya da bunların birlikteliğiyle denetlenir. [[K7 s. 739]]</li>
<li><b>Arz.</b> Koroner perfüzyon basıncında ve arteriyel oksijen içeriğinde aşırı düşüşten kaçınılır. [[K7 s. 739]] Yüksek dereceli koroner darlıkta daha yüksek diyastolik basınç yeğlenebilir. [[K7 s. 739]]</li>
<li><b>LVEDP.</b> Sıvı yüklenmesi gibi nedenlerle aşırı artışı önlenir; artış duvar gerimini (ardyük) yükseltir ve subendokardiyal perfüzyonu azaltabilir. [[K7 s. 739]] <a href="#/dersler/fizyoloji/30">Starling yasası ve kardiyak işlev bozukluğu →</a></li>
<li><b>Hemoglobin.</b> Transfüzyonun kendi riskleri olduğundan KAH’ta belirlenmiş bir transfüzyon eşiği yoktur; yine de çoğu klinisyen hemoglobinin 7 g/dL altına düşmesini istemez. [[K7 s. 739]] Anemi taşikardiye yol açarak dengeyi daha da bozabilir. [[K7 s. 739]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl03d-izlem"><h2>İzlem seçimi ve ACC/AHA intraoperatif önerileri</h2>
<p class="intro">Girişimsel izlemin kapsamı koroner hastalığın ağırlığına ve girişimin büyüklüğüne göre genişler. [[K7 s. 740]]</p>
${KL03D_SEKIL('izlem', 'Hastayı ve girişimi seçin: monitöre hangi kanal eklenir?', 'Hasta riski ve girişimin büyüklüğü seçildikçe monitöre arter basıncı, santral venöz basınç ve TEE kanalları eklenir. [[K7 s. 740]]', 'Şematik monitör · Dalgalar biçimseldir, sayı içermez; II ve V5 kitabın önerdiği derivasyonlardır. [[K7 s. 740–742]]')}
${KL03D_SEKIL('izlem_res', 'Hasta üzerinde monitör ve kateter yerleşimi', 'Radial arter hattı, sağ IJV kateteri, TEE probu, V5 ve II EKG elektrotları. [[K7 s. 740–742]] [[K7 s. 751]]', '')}
<p>Ağır KAH’ı ve majör ya da çok sayıda kardiyak risk etkeni olan hastada, en küçük girişimler dışında intraarteriyel basınç izlemi uygundur. [[K7 s. 740]] Büyük sıvı değişimi ya da kan kaybı olan uzun veya karmaşık girişimlerde santral venöz, nadiren de pulmoner arter basıncı izlenebilir. [[K7 s. 740]] Kitap invaziv olmayan kalp debisi ve hacim değerlendirme yöntemlerini önerir. [[K7 s. 740]] TEE ve TTE kontraktilite ile ventrikül boyutu (önyük) hakkında nitel ve nicel bilgi verir. [[K7 s. 740]]</p>
<table class="tbl"><caption>ACC/AHA (2014): anestezi ve intraoperatif yönetim önerileri [[K7 s. 739–740]]</caption>
<thead><tr><th>Konu</th><th>Öneri</th></tr></thead><tbody>
<tr><td>Volatil ajan ya da TİVA</td><td>Kalp dışı cerrahide ikisi de uygundur. [[K7 s. 740]]</td></tr>
<tr><td>Perioperatif ağrı</td><td>Abdominal aort cerrahisinde postoperatif analjezi için nöroaksiyel anestezi Mİ’yi azaltmada etkili olabilir. Kalça kırığında preoperatif kardiyak olayları azaltmak için preoperatif epidural analjezi düşünülebilir. [[K7 s. 740]]</td></tr>
<tr><td>Profilaktik nitrogliserin</td><td><b>Yarar yok:</b> profilaktik intravenöz nitrogliserin miyokard iskemisini azaltmaz. [[K7 s. 740]]</td></tr>
<tr><td>TEE</td><td>Uzmanlık kolayca erişilebiliyorsa hemodinamik instabilitede acil perioperatif TEE uygundur. <b>Yarar yok:</b> rutin intraoperatif TEE. [[K7 s. 740]]</td></tr>
<tr><td>Vücut sıcaklığı</td><td>Perioperatif kardiyak olayları azaltmak için normoterminin korunması uygun olabilir. [[K7 s. 740]]</td></tr>
<tr><td>Hemodinamik destek cihazı</td><td>Akut ağır kardiyak işlev bozukluğunda ivedi ya da acil kalp dışı cerrahi gerekiyorsa düşünülebilir. [[K7 s. 740]]</td></tr>
<tr><td>Pulmoner arter kateteri</td><td>Hemodinamiği belirgin etkileyen ve ameliyattan önce düzeltilemeyen durumlarda düşünülebilir. <b>Yarar yok:</b> rutin kateterizasyon. [[K7 s. 740]]</td></tr>
</tbody></table>
<p>Daha önce uzun süreli nitrat kullanmayan ve süren iskemi kanıtı olmayan hastada profilaktik nitrat yararsızdır; bu konu ve premedikasyon önceki derstedir. [[K7 s. 738]] <a href="#/dersler/klinik/03c">İskemik kalp hastalığı: tedavi ve preoperatif hazırlık →</a></p></section>

<section class="wrap blk ders-sec" id="kl03d-ekg"><h2>EKG’de iskemi: dalga biçimi ve derivasyon</h2>
<p class="intro">İskeminin ilk EKG bulguları silik T dalgası değişiklikleridir; iskemi belirginleştikçe ilerleyici ST çökmesi görülür. [[K7 s. 741]]</p>
${KL03D_SEKIL('ekg', 'Bir dalga biçimi seçin', 'Normal kompleksten T değişikliklerine, üç tip ST çökmesine ve ST yükselmesine geçilir; her biçimin iskemi açısından anlamı yazar. [[K7 s. 741]]', 'Şematik gösterim · Milimetre değerleri kitapta yoktur; dalgaların biçimi karşılaştırma içindir. [[K7 s. 741]]')}
<p>T dalgası değişikliği ters dönme, sivrileşme ya da ikisi birden olabilir. [[K7 s. 741]] Aşağı eğimli ve horizontal ST çökmesi iskemi için yukarı eğimli çökmeden daha özgüldür. [[K7 s. 741]] Kalp dışı cerrahide yeni ST yükselmesi nadirdir; ağır iskemi, vazospazm ya da infarktüsü gösterir. [[K7 s. 741]] Gençlerde V3–V4’te tek başına hafif ST yükselmesi normal varyant olabilir. [[K7 s. 741]] İskemi açıklanamayan atriyal ya da ventriküler aritmi veya yeni bir iletim bozukluğu olarak da ortaya çıkabilir. [[K7 s. 741]]</p>
<div class="cols"><div class="card"><h3>Derivasyon duyarlılığı</h3><p>Duyarlılık izlenen derivasyon sayısıyla artar. Azalan duyarlılık sırası V5, V4, II, V2, V3’tür; ideal olarak en az iki derivasyon aynı anda izlenir. [[K7 s. 742]]</p></div>
<div class="card"><h3>Olağan düzen</h3><p>II inferior duvar iskemisi ve aritmi için, V5 anterior duvar iskemisi için izlenir. Tek derivasyon izlenebiliyorsa en duyarlısı modifiye V5’tir. [[K7 s. 742]] <a href="#/dersler/fizyoloji/58">Elektrokardiyogram →</a></p></div></div></section>

<section class="wrap blk ders-sec" id="kl03d-stent"><h2>Koroner stentli hastada antiplatelet tedavi ve cerrahi zamanı</h2>
<p class="intro">İlaç salınımlı stentli (DES) hastada antiplatelet tedavinin kesilmesi stent trombozu ve perioperatif Mİ riskini çok artırır. [[K7 s. 742]]</p>
${KL03D_SEKIL('stent', 'Stent türünü ve takıldığından beri geçen süreyi seçin', 'Kaydırıcı ilerledikçe algoritmada izlenen yol yanar ve elektif cerrahi için öneri sınıfı değişir. [[K7 s. 743]]', 'ACC/AHA 2016 algoritmasından kurulmuştur · Eşikler 30 gün, 3 ay ve 6 ay; zaman şeridi ölçeksizdir. [[K7 s. 742–743]]')}
<p>DES’li hasta sayısı arttıkça, acil spinal cerrahide olduğu gibi antiplatelet tedavinin kesilmesi gereken durumlar sorun olur. [[K7 s. 742]] Anestezi uygulayıcısı, örneğin spinal anestezi yapabilmek gibi cerrahi dışı bir nedenle antiplatelet ya da antitrombotik ilacı asla kendi başına kestirmez. [[K7 s. 742]] Önce kesmenin risk ve yararlarını hastayla ve kardiyoloğuyla konuşur. [[K7 s. 742]] ACC/AHA 2016 odaklı güncellemesi, PCI sonrası cerrahiye alma yaklaşımını ve sonradan cerrahi beklenen hastada seçilecek girişim türünü ele alır. [[K7 s. 742]]</p>
<ul>
<li><b>BMS, &lt;30 gün:</b> sınıf III, zarar; cerrahi ertelenir. [[K7 s. 743]]</li>
<li><b>BMS, ≥30 gün:</b> sınıf I; cerrahi yapılır. [[K7 s. 743]]</li>
<li><b>DES, &lt;3 ay:</b> sınıf III, zarar; cerrahi ertelenir. [[K7 s. 743]]</li>
<li><b>DES, 3–6 ay:</b> DAPT kesilecekse ve cerrahiyi geciktirmenin riski stent trombozu riskinden büyükse sınıf IIb; cerrahi düşünülebilir. [[K7 s. 743]]</li>
<li><b>DES, ≥6 ay:</b> DAPT kesilecek olsa da sınıf I; cerrahi yapılır. [[K7 s. 743]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl03d-tee"><h2>Hemodinamik ipuçları ve TEE ile erken tanı</h2>
<p class="intro">İskemik atakta en sık hemodinamik bozukluklar hipertansiyon ve taşikardidir; bunlar hemen her zaman iskeminin sonucu değil, nedenidir. [[K7 s. 743]]</p>
${KL03D_SEKIL('tee', 'Koroner akım azalırken bulgular hangi sırayla çıkar?', 'Transgastrik kısa eksende iskemik segmentin sistolde kalınlaşmadığı; EKG, arter basıncı ve PCWP izleriyle birlikte aşama aşama gösterilir. [[K7 s. 743–744]]', 'Şematik gösterim · Duvar hareketinin EKG’den önce bozulması hayvan çalışmalarına dayanır; izlerde sayı yoktur; PCWP artışı ve geç hipotansiyonun sırası şematiktir. [[K7 s. 743–744]]')}
<p>Hipotansiyon ilerleyen ventrikül işlev bozukluğunun geç ve kötü bir bulgusudur. [[K7 s. 743]] İskemiye sıklıkla, ama her zaman değil, pulmoner kapiller kama basıncında ani artış eşlik eder; genel anestezide bu basıncın ölçülmesi artık nadirdir. [[K7 s. 743–744]]</p>
<p>TEE global ve bölgesel işlev bozukluğunu ve kapak işlevini gösterir. [[K7 s. 744]] Yeni bölgesel duvar hareket bozukluğu, iskeminin EKG’den daha duyarlı ve daha erken göstergesidir. [[K7 s. 744]]</p>
<div class="card"><h3>Yorum tuzakları</h3><ul>
<li>Yeni intraoperatif bozukluklar bazı çalışmalarda postoperatif Mİ ile ilişkilidir, ama hepsi iskemik değildir. [[K7 s. 744]]</li>
<li>Kalp hızı, iletim, önyük ve ardyük değişiklikleri ya da ilaçla değişen kontraktilite de bölgesel ve global bozukluk yapabilir. [[K7 s. 744]]</li>
<li>Sistolik duvar kalınlaşmasındaki azalma, yalnız endokardiyal duvar hareketinden daha güvenilir bir iskemi göstergesi olabilir. [[K7 s. 744]]</li>
</ul></div></section>

<section class="wrap blk ders-sec" id="kl03d-svt"><h2>Aritmiler ve supraventriküler taşikardiler</h2>
<p class="intro">Anestezi uygulayıcısı hem kronik hem de yeni başlayan ritim bozukluklarını tedavi etmeye hazır olmalıdır. [[K7 s. 744]]</p>
${KL03D_SEKIL('svt', 'SVT’de karar yolu: dalları seçin', 'EKG şeridi ve AV düğümdeki reentri halkası seçilen dala göre değişir; karar noktaları çöküş, QRS genişliği ve WPW’dir. [[K7 s. 744–745]]', 'Karar ağacı kitaptaki önerilerden kurulmuştur. [[K7 s. 744–745]]')}
<p>Elektrolit bozuklukları, yapısal kalp kusurları, inflamasyon, miyokard iskemisi, kardiyomiyopatiler ve iletim bozuklukları perioperatif aritmi ve kalp bloğuna katkıda bulunabilir. [[K7 s. 744]] SVT, AV senkronunun kaybı ve diyastolik dolum süresinin kısalmasıyla hemodinamiyi bozabilir. [[K7 s. 744]] EKG’de P dalgasının kaybolması ve hızlı ventrikül yanıtı SVT ile uyumludur. [[K7 s. 744]]</p>
<p>SVT’lerin çoğu reentri mekanizmasıyla oluşur. [[K7 s. 744]] İletim dokuları farklı hızlarda depolarize ya da repolarize olunca iletim yollarında, AV düğümde ya da ikisinde kendini sürdüren bir halka kurulur. [[K7 s. 744]]</p>
<div class="card"><h3>Tedavi seçenekleri</h3><ul>
<li><b>Hemodinamik çöküş:</b> senkronize kardiyoversiyon. [[K7 s. 744]]</li>
<li><b>Adenozin:</b> AV düğüm iletimini yavaşlatır ve reentri halkasını kırabilir. [[K7 s. 744]]</li>
<li><b>Aksesuar yol yoksa:</b> β-blokerler ve kalsiyum kanal blokerleri. [[K7 s. 744–745]]</li>
<li><b>Bilinen WPW:</b> prokainamid ya da ibutilid. [[K7 s. 745]]</li>
<li><b>WPW’de sınıf III (zararlı):</b> intravenöz amiodaron, adenozin, digoksin ve dihidropiridin olmayan kalsiyum kanal blokerleri; preeksitasyonda ventrikül yanıtını tehlikeli biçimde artırabilirler. [[K7 s. 745]]</li>
<li><b>Geniş QRS’li SVT:</b> VT’ye benzeyebilir; aksi kanıtlanana kadar VT gibi tedavi edilir. [[K7 s. 745]]</li>
</ul></div></section>

<section class="wrap blk ders-sec" id="kl03d-af"><h2>Atriyal fibrilasyon</h2>
<p class="intro">AF perioperatif dönemi karmaşıklaştırabilir; kalp cerrahisi hastalarının %35’e varan kısmında postoperatif AF gelişir. [[K7 s. 745]]</p>
${KL03D_SEKIL('af', 'AF nasıl başlar ve sürer? Bir mekanizma seçin', 'Arkadan bakılan atriyumlarda odaksal tetikleyici, çoklu dalgacık reentrisi ve aksesuar yol üzerinden hızlı ventrikül yanıtı ayrı ayrı oynatılır. [[K7 s. 745–746]]', 'Şematik gösterim · Dalgacıkların yolları her döngüde değişir. [[K7 s. 745]]')}
<p>AF en sık atriyal kas kaybı ve fibrozisle ilişkilidir. [[K7 s. 746]] Fibrozis depolarizasyon ve repolarizasyonu homojen olmaktan çıkararak reentriye katkıda bulunabilir. [[K7 s. 746]] AF sıklıkla pulmoner venlerdeki odaksal bir kaynaktan da başlayabilir. [[K7 s. 746]]</p>
<p>Aksesuar demeti olan hastada AF çok hızlı ventrikül yanıtı ve hemodinamik çöküş yapabilir. [[K7 s. 746]] Dijital, verapamil ve diltiazem gibi AV düğümü yavaşlatan ilaçlar aksesuar yoldan iletimi yavaşlatmaz ve çöküşe yol açabilir. [[K7 s. 746]] ACC/AHA preeksitasyonda β-blokerlerle de dikkatli olunmasını önerir. [[K7 s. 746]]</p>
<div class="cols"><div class="card"><h3>Ameliyata gelirken</h3><ul>
<li>Uzun süreli AF’de tromboembolik inmeyi önlemek için antikoagülan önerilir; hastaların çoğu varfarin, direkt trombin ya da faktör Xa inhibitörüyle gelir. [[K7 s. 745]]</li>
<li>İnvaziv girişimden önce oral antikoagülan kesilebilir. [[K7 s. 745]] Mekanik kalp kapağı gibi yüksek tromboemboli riskinde sıklıkla heparinle köprüleme yapılır. [[K7 s. 745]]</li>
</ul></div>
<div class="card"><h3>Perioperatif gelişirse</h3><ul>
<li>Hız kontrolü çoğu kez β-blokerle yapılır; kimyasal kardiyoversiyon amiodaron ya da prokainamidle denenebilir. [[K7 s. 746]]</li>
<li>Süre 48 saati aşıyor ya da bilinmiyorsa elektriksel ya da kimyasal kardiyoversiyondan 3 hafta önce ve 4 hafta sonra antikoagülasyon önerilir. [[K7 s. 746]] TEE ile sol atriyum ve sol atriyal apendiks trombüsü de dışlanabilir. [[K7 s. 746]]</li>
<li>Postoperatif AF’de ventrikül hızı, kontrendikasyon yoksa AV düğüm blokerleriyle denetlenir. [[K7 s. 746]] Hemodinamik instabilitede senkronize kardiyoversiyon denenir. [[K7 s. 746]]</li>
<li>Kalp cerrahisi sonrası AF riski yüksek hastaya profilaktik amiodaron verilebilir. [[K7 s. 746]] Birçok merkez koroner cerrahide her hastaya β-bloker ya da amiodaron verir. [[K7 s. 746]]</li>
</ul></div></div></section>

<section class="wrap blk ders-sec" id="kl03d-vt"><h2>Ventriküler aritmiler: sınıflama ve tedavi</h2>
<p class="intro">Ani kardiyak ölüm yılda 1000 kişide 1–2 olarak tahmin edilir; bu yüzden her anestezi uygulayıcısı süreksiz ve sürekli VT ile VF’yi tedaviye hazır olmalıdır. [[K7 s. 748]]</p>
<table class="tbl"><caption>EKG’ye göre sınıflama [[K7 s. 747–748]]</caption>
<thead><tr><th>Ritim</th><th>EKG ölçütü</th></tr></thead><tbody>
<tr><td>Süreksiz VT</td><td>VT, ventriküllerden kaynaklanan, hızı &gt;100/dk (siklus &lt;600 ms) en az üç ardışık komplekstir. Süreksiz VT en az üç atım sürer ve 30 saniyeden önce kendiliğinden sonlanır; tek QRS biçimliyse monomorfik, siklusu 600–180 ms ve QRS biçimi değişkense polimorfiktir. [[K7 s. 747–748]]</td></tr>
<tr><td>Sürekli VT</td><td>30 saniyeden uzun süren ya da hemodinamik bozulma nedeniyle 30 saniyeden önce sonlandırılması gereken VT; monomorfik ya da polimorfik olabilir. [[K7 s. 747–748]]</td></tr>
<tr><td>Dal reentran taşikardisi</td><td>His–Purkinje sistemini içeren reentriye bağlı, genellikle LBBB biçimli VT; çoğunlukla kardiyomiyopatide görülür. [[K7 s. 747]]</td></tr>
<tr><td>Çift yönlü VT</td><td>Frontal QRS ekseni atımdan atıma yön değiştirir; sıklıkla dijital toksisitesiyle ilişkilidir. [[K7 s. 747]]</td></tr>
<tr><td>Torsades de pointes</td><td>Uzun QT ya da QTc ile ilişkili VT; QRS tepeleri izoelektrik çizgi çevresinde dönüyormuş gibi görünür, sinüs dalgasına benzer. Tipik biçim kısa–uzun–kısa eşleşme aralıklarından, kısa eşleşmeli biçim normal–kısa eşleşmeden sonra başlar. [[K7 s. 747–748]]</td></tr>
<tr><td>Ventriküler flutter</td><td>Yaklaşık 300/dk (siklus 200 ms), düzenli (değişkenlik ≤30 ms), monomorfik görünümlü; QRS’ler arasında izoelektrik aralık yoktur. [[K7 s. 747]]</td></tr>
<tr><td>Ventriküler fibrilasyon</td><td>Genellikle 300/dk’dan hızlı (siklus ≤180 ms), siklus, biçim ve genliği belirgin değişken, son derece düzensiz ritim. [[K7 s. 748]]</td></tr>
</tbody></table>
${KL03D_SEKIL('vt', 'EKG’ye göre sınıflama: bir ritim seçin', 'Seçilen ritim EKG kâğıdında çizilir; pergel siklus uzunluğunu ya da QT’yi, alttaki ölçek hız sınırlarını gösterir. [[K7 s. 747–749]]', 'Şematik şeritler · Hız ve siklus uzunluğu sınırları kitap tablosundandır. [[K7 s. 747–748]]')}
<table class="tbl"><caption>Klinik başvuruya göre sınıflama [[K7 s. 747]]</caption>
<thead><tr><th>Durum</th><th>Tanım</th></tr></thead><tbody>
<tr><td>Stabil · asemptomatik</td><td>Aritmiye bağlanabilecek semptom yoktur. [[K7 s. 747]]</td></tr>
<tr><td>Stabil · minimal semptom (ör. çarpıntı)</td><td>Göğüste, boğazda ya da boyunda güçlü ya da hızlı vurma, atımların rahatsız edici farkındalığı, atlanan atım ya da duraklama hissi. [[K7 s. 747]]</td></tr>
<tr><td>İnstabil · presenkop</td><td>Baş dönmesi, sersemlik, bayılacak gibi olma, göz kararması. [[K7 s. 747]]</td></tr>
<tr><td>İnstabil · senkop</td><td>Anesteziyle ilişkisiz, postüral tonus kaybıyla ani bilinç kaybı; kendiliğinden düzelir, sırtüstü yatarken de olabilir. [[K7 s. 747]]</td></tr>
<tr><td>Ani kardiyak ölüm</td><td>Genellikle semptomların başlamasından sonraki 1 saat içinde, aritmiye bağlı beklenmedik dolaşım durmasıyla ölüm. [[K7 s. 747]]</td></tr>
<tr><td>Ani kardiyak arrest</td><td>Aynı tablo, ancak defibrilasyon gibi bir tıbbi girişim olayı geri çevirir. [[K7 s. 747]]</td></tr>
</tbody></table>
<p>Hastalık tablosuna göre sınıflama kronik koroner kalp hastalığı, kalp yetersizliği, doğuştan kalp hastalığı, nörolojik bozukluklar, yapısal olarak normal kalp, ani bebek ölümü sendromu ve kardiyomiyopatileri (dilate, hipertrofik, aritmojenik sağ ventrikül) ayırır. [[K7 s. 748]]</p>
<p>Ventriküler erken atımlar (VPC) elektrolit bozuklukları (hipokalemi, hipomagnezemi, hipokalsemi), asidoz, iskemi, embolik olaylar, santral kateterin mekanik uyarısı, kalp manipülasyonu ve ilaçlarla çıkabilir. [[K7 s. 746]] Çeşitli kardiyomiyopatiler de VPC yapar; her aritmide altta yatan neden düzeltilir. [[K7 s. 746]]</p>
<p>Ventriküler ektopisi ve süreksiz VT atakları olan hasta ameliyattan önce rutin olarak araştırılır, ama perioperatif ölümcül olmayan Mİ ya da kardiyak ölüm riski artmamış olabilir. [[K7 s. 748]] Supraventriküler ve ventriküler aritmiler, elektif kalp dışı cerrahiden önce değerlendirme ve tedavi gerektiren aktif kardiyak durumlardır. [[K7 s. 748]] Elektrofizyolojik çalışma VT’nin kateter ablasyonuyla tedavi olanağını belirler. [[K7 s. 748]]</p>
<div class="card"><h3>Perioperatif tedavi</h3><ul>
<li><b>VT:</b> hemodinamik bozulmada kardiyoversiyon; bozulma yoksa amiodaron ya da prokainamid denenir. [[K7 s. 748–749]] Her zaman aritminin nedeni aranır. [[K7 s. 749]]</li>
<li><b>β-blokerler:</b> özellikle iskemi kuşkusunda VT’de yararlıdır; Mİ sonrası kullanımları Mİ sonrası VF sıklığını azaltmıştır. [[K7 s. 749]]</li>
<li><b>Torsades:</b> QT’yi uzatan durumlarla ilişkilidir. Duraklamalarla gelişiyorsa pacing etkili olabilir, duraklamaya bağlı biçimde izoproterenol infüzyonu yararlı olabilir. Uzun QT sendromu ve torsades ataklarında magnezyum sülfat yararlı olabilir. [[K7 s. 749]]</li>
<li><b>VF:</b> hemen resüsitasyon, defibrilasyon ve resüsitasyon algoritmaları; başarılı defibrilasyondan sonra ritmi amiodaron stabilize edebilir. [[K7 s. 748–749]]</li>
</ul></div></section>

<section class="wrap blk ders-sec" id="kl03d-crt"><h2>ICD, kardiyak resenkronizasyon ve elektrofizyoloji laboratuvarı</h2>
<p class="intro">ICD ani kardiyak ölümü önlemek için seçilmiş hastalara takılır; geniş QRS’li kalp yetersizliğinde resenkronizasyon sol ventrikül kasılmasını düzeltir. [[K7 s. 749]]</p>
${KL03D_SEKIL('crt', 'Geniş QRS ile CRT’yi karşılaştırın', 'Geç kasılan lateral duvar ile septumun uyumsuzluğu ve biventriküler pacing ile eşzamanlı kasılma yan yana oynatılır. [[K7 s. 749]]', 'Şematik gösterim · QRS eşiği 120 ms kitaptandır, duvar hareketinin büyüklüğü şematiktir. [[K7 s. 749]]')}
<div class="cols"><div class="card"><h3>ICD endikasyonları</h3><ul>
<li>Ani kardiyak ölümden kurtulmuş olmak. [[K7 s. 749]]</li>
<li>Mİ sonrası azalmış ventrikül işlevi. [[K7 s. 749]]</li>
<li>Sol ventrikül EF’si %35’in altında. [[K7 s. 749]]</li>
<li>Dilate, hipertrofik, aritmojenik sağ ventrikül ve genetik kardiyomiyopatiler. [[K7 s. 749]]</li>
</ul></div>
<div class="card"><h3>Resenkronizasyon</h3><p>KY hastalarında QRS sıklıkla 120 ms’den geniştir; iletim gecikmesi nedeniyle lateral ve septal duvarlar etkin kasılmaz, sistol verimsizleşir. [[K7 s. 749]] ICD’lerin çoğunda kasılmayı etkinleştiren biventriküler pacing işlevi vardır; CRT’nin işlevsel durumu iyileştirdiği gösterilmiştir. [[K7 s. 749]]</p></div></div>
<p class="note plain"><b>Atlas notu.</b> Kitap ICD’lerin çoğunda biventriküler pacing olduğunu söyler; doğrusu, biventriküler pacing yalnız CRT-D cihazlarında bulunur, tek ya da çift odacıklı ICD’lerde yoktur.</p>
<p>ICD takılması ve kateter ablasyonu gibi elektrofizyolojik işlemlerde anestezi planı altta yatan duruma göre yapılır. [[K7 s. 749]] Birçok hastada sistolik ve diyastolik KY vardır ve kan basıncı sempatik tonusa bağlıdır. [[K7 s. 749]] Bazı hastalar ICD takılmasını genel anestezi yerine derin sedasyonla tolere eder. [[K7 s. 749]]</p>
<p>Kateterle yapılan elektrofizyoloji çalışmaları uzun sürebilir; atelektazi ve hava yolu tıkanıklığı gelişebileceğinden laboratuvarda sıklıkla genel anestezi uygulanır. [[K7 s. 749]] İşlem sırasında kan basıncı aniden düşerse perikard tamponadı düşünülür; acil drenaj gerekebilir. [[K7 s. 749]] <a href="#/dersler/fizik/21b">Biyolojik potansiyeller: EKG, EMG, EEG ve kalp pilleri →</a></p></section>

<section class="wrap blk ders-sec" id="kl03d-icd"><h2>ICD’li hasta ameliyathanede: üç adımlı yönetim</h2>
<p class="intro">ASA kılavuzu ICD’li hastanın yönetimini ameliyat öncesi, sırası ve sonrası olmak üzere üç adımda ele alır. [[K7 s. 750]]</p>
<ol>
<li><b>Ameliyat öncesi.</b> Cihazın türü ve antibradikardi işlevi için kullanılıp kullanılmadığı belirlenir; işlevi ve kullanım öyküsü kardiyoloğa danışılır. [[K7 s. 750]] Çoğu hasta model ve üreticiyi gösteren bir kart taşır; üreticiyi aramak cihaz performansı ve yeniden programlama ya da mıknatıs seçimi hakkında bilgi verir. [[K7 s. 750]]</li>
<li><b>Ameliyat sırası.</b> Olası elektromanyetik girişim belirlenir, mümkünse bipolar koter önerilir; geçici pacing ve defibrilasyon donanımı hazırlanır, gerekirse pedler yapıştırılır. [[K7 s. 750]] Pacemaker bağımlı hasta asenkron moda programlanabilir. [[K7 s. 750]] Mıknatıs çoğu ICD’de antitaşikardi işlevini askıya alır, ama asenkron pacemaker’a çevirmez; cihazın sorgulanması genellikle gerekir. [[K7 s. 750]]</li>
<li><b>Kaçak akım riski yüksekse.</b> Defibrilatör işlevi ameliyattan hemen önce kapatılır, hemen sonra açılır; dış defibrilasyon pedleri yapışık ve defibrilatöre bağlı kalır. [[K7 s. 751]] Koter artefaktı sırasında pacemaker’ın baskılanmadığı ve perfüzyonun sürdüğü nabız oksimetresi ya da arteriyel dalgayla izlenir. [[K7 s. 751]]</li>
<li><b>Ameliyat sonrası.</b> Cihaz sorgulanarak tedavi işlevlerinin geri geldiği doğrulanır; antitaşikardi işlevi geri gelip doğrulanana kadar hasta sürekli izlenir. [[K7 s. 750]]</li></ol>
${KL03D_SEKIL('icd', 'Koter ICD’yi nasıl etkiler? Koter türünü ve defibrilatör işlevini seçin', 'Koter akımının yolu, cihazın gördüğü artefakt ve nabız dalgası birlikte oynatılır; artefakt pacing’i baskılarsa nabız dalgası kaybolur. [[K7 s. 750–751]]', 'Şematik gösterim · Akım yolu, artefaktın büyüklüğü ve plak uzaklığına göre etkiler şematiktir. [[K7 s. 750–751]]')}
${KL03D_SEKIL('icd_res', 'ICD, koter, topraklama plağı ve dış ped yerleşimi', 'Plak ICD’den uzağa yerleştirilir; dış defibrilasyon pedleri bağlı tutulur. [[K7 s. 749–751]]', '')}
<div class="cols"><div class="card"><h3>Koter ICD’yi nasıl şaşırtır?</h3><ol>
<li>Koteri VF olarak yorumlayabilir. [[K7 s. 750]]</li>
<li>Koter artefaktı nedeniyle pacemaker işlevini baskılayabilir. [[K7 s. 750]]</li>
<li>Hıza duyarlı sensör etkinleşerek pacing hızını artırabilir. [[K7 s. 750]]</li>
<li>Geçici ya da kalıcı olarak yedek ya da sıfırlama moduna dönebilir. [[K7 s. 750]]</li></ol></div>
<div class="card"><h3>Riski azaltanlar</h3><p>Bipolar koter, topraklama plağının ICD’den uzağa konması ve koterin kısa vuruşlarla sınırlanması sorun olasılığını azaltır, ama ortadan kaldırmaz. [[K7 s. 750]] <a href="#/dersler/fizik/21a">Kapasitans ve defibrilatörler →</a></p></div></div></section>

<section class="wrap blk ders-sec" id="kl03d-ky"><h2>Kalp yetersizliği: evreler ve ameliyat öncesi ilaçlar</h2>
<p class="intro">Sistolik ya da diyastolik kalp yetersizliğiyle ameliyata gelen hasta sayısı artmaktadır ve her türlü KY perioperatif morbidite riskini artırır. [[K7 s. 751]] [[K7 s. 753]]</p>
<table class="tbl"><caption>ACCF/AHA 2013 kalp yetersizliği evreleri [[K7 s. 752]]</caption>
<thead><tr><th>Evre</th><th>Tanım, hedef ve tedavi</th></tr></thead><tbody>
<tr><td>Evre A · risk var, yapısal hastalık yok</td><td>Yapısal kalp hastalığı ya da KY semptomu olmadan yüksek risk: hipertansiyon, aterosklerotik hastalık, diyabet, obezite, metabolik sendrom; kardiyotoksin kullanımı ya da ailede kardiyomiyopati. Hedef sağlıklı yaşam tarzı, vasküler ve koroner hastalığı ve sol ventrikül yapı bozukluğunu önlemektir; uygun hastada vasküler hastalık ya da diyabet için ACEI veya ARB ve statin verilir. [[K7 s. 752]]</td></tr>
<tr><td>Evre B · yapısal hastalık, semptom yok</td><td>Geçirilmiş Mİ, sol ventrikül hipertrofisi ve düşük EF dahil yeniden şekillenme ya da asemptomatik kapak hastalığı. Hedef semptomları ve yeniden şekillenmenin ilerlemesini önlemektir; uygun olduğunda ACEI veya ARB ve β-bloker, seçilmiş hastada ICD, revaskülarizasyon ya da kapak cerrahisi uygulanır. KY semptomlarının başlaması evre C’ye geçiştir. [[K7 s. 752]]</td></tr>
<tr><td>Evre C · yapısal hastalık ve semptom</td><td>Önceden ya da halen KY belirti ve semptomu olan yapısal hastalık. HFpEF’de hedef semptom kontrolü, yaşam kalitesi, yatış ve ölümün önlenmesidir; eşlik eden hastalıklar belirlenir, konjesyona diüretik verilir, hipertansiyon, AF, KAH ve diyabette kılavuz izlenir. HFrEF’de hasta eğitimi de eklenir; rutin ilaçlar diüretik, ACEI veya ARB, β-bloker ve aldosteron antagonistidir. Seçilmiş hastada hidralazin/izosorbid dinitrat, dijital, CRT, ICD, revaskülarizasyon ya da kapak cerrahisi uygulanır. [[K7 s. 752]]</td></tr>
<tr><td>Evre D · dirençli KY</td><td>Kılavuz önerili tedaviye karşın istirahatte belirgin semptom ya da tekrarlayan yatış. Hedef semptom kontrolü, yaşam kalitesi, yeniden yatışların azaltılması ve yaşam sonu hedeflerinin belirlenmesidir. Seçenekler ileri bakım önlemleri, kalp nakli, kronik inotrop, geçici ya da kalıcı mekanik dolaşım desteği, deneysel cerrahi ya da ilaçlar, palyatif bakım ve hospis ile ICD’nin devre dışı bırakılmasıdır. [[K7 s. 752]]</td></tr>
</tbody></table>
${KL03D_SEKIL('evre', 'KY evreleri: bir evreye dokunun', 'Her evrede sol ventrikülün yeniden şekillenmesi, semptom düzeyi ve önerilen tedaviler matris olarak gösterilir; seçilen evrenin ayrıntısı altta yazar. [[K7 s. 751–752]]', 'ACCF/AHA 2013 evrelemesi · Ventrikül biçimleri şematiktir. [[K7 s. 751–752]]')}
<p>KY iskemi, kapak hastalığı, enfeksiyöz etkenler ya da çeşitli kardiyomiyopatilere bağlı olabilir; EF korunmuş ya da azalmış olabilir. [[K7 s. 751]] Hastaların çoğu dispne ve yorgunlukla başvurur, semptomlar zamanla kötüleşir. [[K7 s. 751]] Ekokardiyografi yapısal kusurları, yeniden şekillenmeyi, LVEF’yi ve diyastolik işlevi gösterir. [[K7 s. 751]] Kalpten salınan BNP, KY’yi öteki dispne nedenlerinden ayırmak için ölçülür; yüksekliği ventrikül işlev bozukluğuyla ilişkilidir. [[K7 s. 751]]</p>
<p>Sol ventrikül sistolik yetersizliğinde vücut sempatik sistemi ve renin–anjiyotensin–aldosteron sistemini etkinleştirir; tuz tutulumu, hacim genişlemesi, sempatik uyarı ve vazokonstriksiyon gelişir. [[K7 s. 752]] Kalp azalmış kontraktiliteye karşın atım hacmini korumak için genişler. [[K7 s. 752]] Zamanla kompansasyon tükenir ve dispne, bağımlı ödem, taşikardi ve doku perfüzyonunda azalmaya katkıda bulunur. [[K7 s. 752–753]]</p>
<div class="card"><h3>Ameliyata gelen sistolik KY hastası</h3><ul>
<li>Genellikle diüretik, β-bloker, ACE inhibitörü ya da ARB ve olasılıkla aldosteron antagonisti kullanır. [[K7 s. 753]]</li>
<li>Diüretikler sıklıkla hipokalemi yaptığından elektrolitler ölçülür. [[K7 s. 753]]</li>
<li>ARB ya da ACE inhibitörü cerrahi hastada hipotansiyona katkıda bulunabilir. [[K7 s. 753]]</li>
<li>ACE inhibitörleri nadiren acil hava yolu yönetimi gerektiren anjiyoödemle ilişkilidir. [[K7 s. 753]]</li>
</ul></div></section>

<section class="wrap blk ders-sec" id="kl03d-diyastol"><h2>Diyastolik işlev bozukluğu: gevşeme aktif bir süreçtir</h2>
<p class="intro">Miyokard gevşemesi pasif değil, dinamik bir süreçtir. [[K7 s. 753]]</p>
${KL03D_SEKIL('diyastol', 'Diyastolik dolumu artırın: LVEDP nasıl değişir?', 'Aynı dolum hacminde, kötü gevşeyen ventrikülde basınç çok daha fazla yükselir ve sol atriyuma ve akciğerlere iletilir. [[K7 s. 753]]', 'Şematik eğri · Eksen değerleri kitapta yoktur, yalnız eğrilerin biçimi karşılaştırılır. [[K7 s. 753]]')}
<p>Diyastolik işlevi korunmuş kalp, diyastolde gelen hacmi LVEDP’yi çok az artırarak kabul eder. [[K7 s. 753]] Diyastolik işlev bozukluğunda ventrikül kötü gevşer ve LVEDP yükselir. [[K7 s. 753]] Yüksek LVEDP sol atriyuma ve pulmoner damarlara iletilir; konjesyon belirtileri ortaya çıkar. [[K7 s. 753]]</p></section>

<section class="wrap blk ders-sec" id="kl03d-hkm"><h2>Hipertrofik kardiyomiyopati ve mitralin sistolik öne hareketi</h2>
<p class="intro">HKM’de perioperatif yönetimin amacı sol ventrikül çıkış yolu (LVOT) obstrüksiyonunu en aza indirmektir. [[K7 s. 754]]</p>
${KL03D_SEKIL('hkm', 'Hacim, damar tonusu ve kontraktiliteyi değiştirin', 'Orta özofageal uzun eksen şemasında seçimlere göre mitral ön yaprakçığın septuma yaklaşması ve çıkış yolunun daralması gösterilir. [[K7 s. 753–754]]', 'Şematik gösterim · Septum kalınlığı 20–30 mm kitaptandır, daralma derecesi şematiktir. [[K7 s. 753–754]]')}
${KL03D_SEKIL('hkm_res', 'Hipertrofik kardiyomiyopatide anatomik kesit', 'Hipertrofik septum ve sistolik öne hareket (SAM) nedeniyle daralan LVOT. [[K7 s. 753–754]]', '')}
<ul>
<li><b>Tanım ve sıklık.</b> HKM otozomal dominant geçer ve 500 erişkinde 1 kişiyi etkiler; çok sayıda genetik varyant sorumlu bulunmuştur. [[K7 s. 753]]</li>
<li><b>Başvuru.</b> Birçok hasta durumunun farkında değildir; bazılarında ilk bulgu ani kardiyak ölümdür. [[K7 s. 753]] Semptomlar dispne, egzersiz intoleransı, çarpıntı ve göğüs ağrısıdır. [[K7 s. 753]]</li>
<li><b>Muayene ve yapı.</b> Klinikte geç sistolde dinamik LVOT obstrüksiyonunun üfürümüyle tanınır; semptomatik hastalarda septum sıklıkla 20–30 mm kalınlıktadır. [[K7 s. 753]] Septum miyokardı anormaldir; belirgin dinamik gradiyent olmadan da diyastolik işlev bozukluğu gelişebilir. [[K7 s. 753]]</li>
<li><b>SAM.</b> Hipertrofik septum akımı değiştirir ve mitral ön yaprakçık sistolde çıkış yoluna çekilip septuma dayanır; obstrüksiyon ve geç sistolik üfürüm oluşur. [[K7 s. 753–754]]</li>
<li><b>Anestezi hedefleri.</b> Yeterli damar içi hacim korunur, vazodilatasyondan kaçınılır ve kontraktilite β-blokerlerle azaltılır. [[K7 s. 754]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl03d-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03d-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03d-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03d-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03d-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Açılış sorusu</h3><p>Ağır koroner arter hastalığı olan ve ICD taşıyan bir hasta majör abdominal cerrahiye alınacak. İndüksiyondan sonra kalp hızı yükseliyor ve V5’te horizontal ST çökmesi beliriyor. Bulguyu nasıl yorumlar, ne yaparsınız?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Taşikardi ve hipertansiyonu iskeminin nedeni sayarım; anesteziyi derinleştirir, adrenerjik blokaj ya da vazodilatör kullanır, perfüzyon basıncını ve oksijen içeriğini korurum. [[K7 s. 739]] [[K7 s. 743]]</li>
<li>Horizontal çökme yukarı eğimliden daha özgüldür; II ve V5’i birlikte izler, instabilite gelişirse ve uzmanlık varsa acil TEE ile yeni duvar hareket bozukluğu ve sistolik kalınlaşma kaybı ararım. [[K7 s. 740–744]]</li>
<li>Hipotansiyon gelişirse bunu ilerleyen ventrikül işlev bozukluğunun geç ve kötü bulgusu olarak değerlendiririm. [[K7 s. 743]]</li>
<li>ICD için ameliyattan önce cihazı sorgulatır, antitaşikardi işlevini kapatır, dış pedleri bağlı tutar; bipolar koter, uzak topraklama plağı ve arteriyel dalga izlemi kullanırım. [[K7 s. 750–751]]</li>
<li>VT gelişip hemodinami bozulursa kardiyoversiyon, bozulmazsa amiodaron ya da prokainamid uygular, iskemi kuşkusunda β-bloker eklerim; ameliyattan sonra cihazı yeniden sorgulatırım. [[K7 s. 748–750]]</li></ol>
<div class="note"><b>Çizin / Anlatın.</b> Miyokard oksijen arzını ve talebini belirleyen etkenleri iki kefeli bir terazide çizin; ardından ICD’li hastada ameliyat öncesi, sırası ve sonrası adımlarını anlatın. [[K7 s. 739]] [[K7 s. 750]]</div>
<h3>Ek sorular</h3><ul><li>Hasta dört ay önce DES takılmış olsaydı elektif cerrahiyi nasıl planlardınız?</li><li>Süresi bilinmeyen perioperatif AF’de kardiyoversiyondan önce ne yaparsınız?</li><li>Bilinen WPW’de SVT için hangi ilaçlardan kaçınırsınız?</li><li>Koter ICD’nin işlevini hangi dört yolla bozabilir?</li><li>HKM’li hastada çıkış yolu obstrüksiyonunu hangi hedeflerle azaltırsınız?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03d-ozet"><h2>Özet</h2><ul class="ozet">
<li>Taşikardi talebi artırıp arzı azaltır; hız ve basınç artışları anestezi derinliği, adrenerjik blokaj ve vazodilatörle denetlenir, hemoglobin genellikle 7 g/dL üzerinde tutulur. [[K7 s. 739]]</li>
<li>Aşağı eğimli ve horizontal ST çökmesi özgüldür; en duyarlı tek derivasyon modifiye V5’tir, TEE’de yeni duvar hareket bozukluğu EKG’den önce görülür. [[K7 s. 741–744]]</li>
<li>Antiplatelet ilaç cerrahi dışı bir nedenle kardiyoloğa danışılmadan kesilmez; DES’ten sonra 6 ay (3–6 ay sınıf IIb), BMS’den sonra 30 gün elektif cerrahi için sınırdır. [[K7 s. 742–743]]</li>
<li>WPW’de amiodaron, adenozin, digoksin ve dihidropiridin olmayan kalsiyum kanal blokerlerinden kaçınılır; 48 saati aşan ya da süresi bilinmeyen AF’de kardiyoversiyon çevresinde 3 hafta önce ve 4 hafta sonra antikoagülasyon gerekir. [[K7 s. 745–746]]</li>
<li>ICD’de mıknatıs antitaşikardi işlevini kapatır ama asenkron pacing yapmaz; cihaz ameliyattan sonra sorgulanana dek hasta sürekli izlenir. [[K7 s. 750]]</li>
<li>HKM’de hacim korunur, vazodilatasyondan kaçınılır ve kontraktilite β-blokerle azaltılır. [[K7 s. 754]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03d"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/03c">← İskemik kalp hastalığı: tedavi ve preoperatif hazırlık</a><a href="#/dersler/klinik/03e">Sonraki: Kapak hastalıkları: mitral darlık, mitral yetersizlik ve mitral kapak prolapsusu →</a></nav></section>`
};
