VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl39b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['aday', 'Kime, ne zaman?'],
    ['dolasim', 'Hiperdinamik dolaşım'],
    ['hps', 'HPS ve PPHT'],
    ['bobrek', 'Böbrek: HRS'],
    ['portal', 'Portal basınç, asit, HE'],
    ['hemostaz', 'Dengeli hemostaz'],
    ['hazirlik', 'Hazırlık ve izlem'],
    ['ilac', 'Anestezik ilaçlar'],
    ['teknik', 'Piggyback ve VVB'],
    ['metabolik', 'Na, K, Ca, glukoz'],
    ['reper', 'Reperfüzyon'],
    ['kanama', 'Kanama ve TEG'],
    ['sonra', 'Ameliyat sonrası'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Özet']
  ];

  SAYFALAR['dersler/klinik/39b'] = {
    grup: 'dersler',
    eyebrow: 'Klinik · Bölüm 39 · Ders 39b · Miller ek',
    baslik: 'Karaciğer nakli: HPS vs PPHT, piggyback vs VVB ve TEG/ROTEM rehberliğinde hemostaz',
    lede: `Aynı portal hipertansiyon akciğer damarlarını bir hastada genişletir, ötekinde daraltır; ilkinde hipoksemi çoğunlukla nakille düzelir, ikincisi naklin önünde engel olabilir. ${K8('415–416')} Ameliyathanede ise üç soru vardır: venöz dönüş nasıl korunacak, reperfüzyona nasıl hazırlanılacak, kanama neyle düzeltilecek? ${K8('420–423')}`,
    html: `
<nav class="wrap ders-nav" aria-label="Bu derste">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl39b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl39b-aday">
  <h2>Kime nakil yapılır, ne kazandırır?</h2>
  <p class="intro">Ensefalopati, asit, gastrointestinal kanama ya da üremi geliştiğinde nakil, tıbbi tedaviye göre sağkalımı belirgin artırır; siroz komplikasyonu görülen hasta nakil için yönlendirilmelidir. ${K8(413)}</p>
  ${sekil('trend', 'ABD’de nakil nedenleri nasıl yer değiştirdi? (2005–2016)', `Noktalar K8 Şekil 60.8’den yaklaşık okunmuştur. ${K8(414)}`)}
  <p>Nakil endikasyonları arasında hepatit C virüsü (HCV) veya alkole bağlı dekompanse siroz, rezeke edilemeyen primer karaciğer maligniteleri ve akut karaciğer yetmezliği vardır. ${K8(413)} Kitap metabolik nedenler arasında nonalkolik yağlı karaciğer hastalığını (NAYKH) da sayar. ${K8(413)} Antiviral tedavi HCV nedenli nakilleri azalttı; kitabın aktardığı dönemde obeziteye bağlı yağlı karaciğer hastalığı ilk sıraya geçti. ${K8(413)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Siroz komplikasyonundan sonra beklenen sağkalım; nakilden sonra 1 yıllık sağkalım %90 ${K8('413–414')}</caption><thead><tr><th>Olay</th><th>Sağkalım</th></tr></thead><tbody>
    <tr><td>Varis kanaması</td><td>1 yılda %65–70</td></tr>
    <tr><td>Asit</td><td>1 yılda %48–60</td></tr>
    <tr><td>Hepatorenal sendrom</td><td>3 ayda %50</td></tr>
    <tr><td>Ensefalopati (derece 2/3)</td><td>1 yılda %40–50</td></tr>
  </tbody></table></div>
  <details class="card"><summary>Sayılarla nakil: bekleme listesi ve donörler</summary>
    <ul>
      <li><b>2016’da erişkin endikasyonları.</b> NAYKH’yi de içeren “diğer” %31, alkolik karaciğer hastalığı %24, HCV %18, hepatoselüler karsinom %14, kolestatik hastalık %9, akut karaciğer yetmezliği %3. ${K8(413)}</li>
      <li><b>Hastalık yükü.</b> ABD’de kronik karaciğer hastalığı 45–64 yaşta dördüncü ölüm nedenidir (ölümlerin %4,2’si). ${K8(413)} 2015’te bütün yaşlarda 29.000’den fazla ölümle 12. sıradadır. ${K8(413)}</li>
      <li><b>Nakil sayısı.</b> ABD’de 2016’da 7800’ü aşan erişkin nakli: bir yılda %10 artış, 1998’in iki katı. ${K8(413)} Avrupa’da 2013’te yaklaşık 7000. Artışın kaynağı kadavra donörlerdir. ${K8(413)}</li>
      <li><b>Sonuç.</b> 2016’da 1 yıllık greft başarısızlığı %10’dur. ${K8(413)} Beş yıllık hasta sağkalımı 2016’da %86, 2015’te %74 olarak bildirilir. ${K8(413)} Çalışan greftle yaşayanlar 2001’de 30.000’den 2015’te yaklaşık 80.000’e çıktı. ${K8(414)}</li>
      <li><b>Bekleme.</b> ABD’de 2015 sonunda ortalama süre 11,3 ay; listede 13.000’den fazla aday; listede ölüm %10–12. 2015’te alıcıların %20’den fazlası 65 yaş ve üstündedir. ${K8(414)}</li>
      <li><b>Donör havuzu.</b> Kardiyak ölüm sonrası donörden nakil %2’den (2001) %6’ya (2011) çıktı, 2015’te aynı düzeydeydi. ${K8(414)} Erişkin alıcıya canlı donör grefti 400’ün üzerinden (2001) 300’ün altına (2015) indi; neden, özellikle sağ lob vericisinde komplikasyon kaygısıdır. ${K8(414)} 2010’da iki canlı verici öldü. ${K8(414)}</li>
      <li><b>Çocuklar.</b> ABD’de 2002–2015’te yılda 500–600 nakil; canlı verici payı %20–25’ten %10–15’e düştü. ${K8(414)} Endikasyonlar: kolestatik hastalık %43, metabolik hastalık %15, akut yetmezlik %4, hepatoblastom %2. Avrupa’da çocuklar alıcıların yaklaşık %10’udur. ${K8(414)}</li>
    </ul>
  </details>
  <p>Nakil adayını ameliyat öncesinde çok disiplinli bir ekip değerlendirir. ${K8(419)} Adaylık listesi ve MELD hesabı için: <a href="#/dersler/klinik/13c">Karaciğer rezeksiyonu ve nakli (13c)</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-dolasim">
  <h2>Düşük basınç, yüksek debi: dolaşım neden genişler?</h2>
  <p class="intro">Son dönem karaciğer hastalığında hiperdinamik dolaşım tipiktir. ${K8(414)} Kalp debisi yüksek, arter basıncı ve sistemik vasküler direnç (SVD) düşüktür. ${K8(414)} Sistolik basınç 100 mmHg’nin altındayken bile hasta iyi perfüze olabilir. ${K8('414–415')}</p>
  ${sekil('hiperdinamik', 'Kan nerede göllenir?', `Akım ve çaplar şematiktir. ${K8('414–415')}`)}
  <p>Fibrozis portal akıma direnç oluşturur, portal ve sistemik damarlar arasında şantlar açılır. ${K8(414)} Portal hipertansiyon nitrik oksit başta olmak üzere natriüretik peptit, vazoaktif intestinal peptit, endotoksin ve glukagonu artırır. ${K8(415)} Toplam damar içi hacim yüksektir ama splanknik yatakta göllenir; etkili dolaşım hacmi azalır. ${K8(415)} Sempatik uyarıya yanıt zayıfladığı için vazopresör dozu yükselir. ${K8(415)}</p>
  <div class="cols">
    <div class="card"><h3>Sirotik kardiyomiyopati</h3><ul>
      <li><b>Sistolik:</b> istirahatte gizlidir; egzersizde ya da ilaçla streste debi ve diyastol sonu hacim artsa da ejeksiyon fraksiyonu artamaz. ${K8(415)}</li>
      <li><b>Diyastolik:</b> E/A oranı azalır veya tersine döner, E dalgası yavaşlama süresi uzar. ${K8(415)} Kalp dolum değişikliğine duyarlı, yetmezliğe yatkındır. ${K8(415)}</li>
      <li><b>Elektrik ve otonom:</b> β-adrenerjik uyarıya direnç, yetersiz kronotropik yanıt, uzun QTc. ${K8(415)} QT uzatan ilaçlarda dikkat. ${K8(415)}</li>
      <li>Disfonksiyonun ağırlığı karaciğer hastalığının ağırlığıyla ilişkili görünür. ${K8(415)}</li>
    </ul></div>
    <div class="card"><h3>Koroner hastalık (KAH)</h3><ul>
      <li>Risk etkenleri herkesinkiyle aynıdır: hipertansiyon, dislipidemi, yaş, cinsiyet, obezite. ${K8(415)} Nonalkolik steatohepatitli (NASH) aday obezite, diyabet ve kronik inflamasyon yükünü de taşır. ${K8(415)}</li>
      <li>Çoğu hasta egzersiz yapamadığından en sık farmakolojik stres testi kullanılır. ${K8(415)} İnvaziv olmayan fonksiyonel testlerin duyarlılığı düşük, negatif öngörü değeri değişkendir (%75–89). ${K8(415)}</li>
      <li>Nakil adayında KAH olasılığı yüksekse koroner anjiyografi düşünülür. ${K8(415)} Daha basit ameliyatlarda tercih edilmeyebilir. ${K8(415)} Tedavi edilmiş KAH’ta nakil sonrası sağkalımın, anjiyografide KAH saptanmayanlara benzer olduğunu gösteren kanıt vardır. ${K8(415)}</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl39b-hps">
  <h2>HPS ve PPHT: biri geniş damar, öteki yüksek direnç</h2>
  <p class="intro">Kronik karaciğer hastalarının %50–70’i nefes darlığı tarif eder; portal hipertansiyona bağlı iki damar hastalığını ayırmak gerekir, çünkü nakil kararına etkileri farklıdır. ${K8(415)}</p>
  <p>Önce sık nedenleri düşünün: obstrüktif hava yolu hastalığı, sıvı retansiyonu, plevral efüzyon ve büyük asitin küçülttüğü akciğer. α<sub>1</sub>-antitripsin eksikliği ve kistik fibroz hem akciğeri hem karaciğeri tutar. ${K8(415)}</p>
  ${sekil('hps', 'Hepatopulmoner sendrom: oksijen kanın ortasına neden ulaşamaz?', `Kapiller çapları kaynaktandır; alveol ve akım şematiktir. ${K8(415)}`)}
  <p>Normal kapiller 8–15 µm, intrapulmoner vasküler dilatasyonda (IPVD) 50–500 µm çaptadır. ${K8(415)} Geniş damarda hızlı akan kanın tümü oksijenlenemez ve işlevsel bir şant oluşur; bu nedenle hipoksemi genellikle oksijenle düzeltilebilir. ${K8(415)} IPVD akciğer tabanında yoğundur: ayağa kalkınca hipoksemi artar (<strong>ortodeoksi</strong>). ${K8(415)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>HPS ve PPHT yan yana ${K8('415–416')}</caption><thead><tr><th></th><th>Hepatopulmoner sendrom (HPS)</th><th>Portopulmoner hipertansiyon (PPHT)</th></tr></thead><tbody>
    <tr><td><b>Nakil adayında sıklık</b></td><td>%20’ye kadar ${K8(415)}</td><td>%4–6. Portal hipertansiyonda %2, genel popülasyonda %0,13 ${K8(416)}</td></tr>
    <tr><td><b>K8’deki tarihsel ölçütler</b></td><td>Portal hipertansiyon + oda havasında PaO<sub>2</sub> &lt;70 mmHg (veya alveolar–arteriyel gradiyent &gt;15 mmHg) + IPVD ${K8(415)}</td><td>Portal hipertansiyon (karaciğer hastalığıyla veya onsuz) + ortalama pulmoner arter basıncı (PAB) eşiği (istirahatte 25 veya egzersizde 30 mmHg) + (oklüzyon basıncı &lt;15 mmHg veya transpulmoner gradiyent &gt;12 mmHg) + pulmoner vasküler direnç (PVR) &gt;240 dyn·s·cm<sup>−5</sup> (3 Wood birimi). ${K8('415–416')} Başka predispozan etken yoktur. ${K8('415–416')}</td></tr>
    <tr><td><b>Gösteren test</b></td><td>Kontrastlı ekokardiyografi: kabarcıklar sol atriyuma üç kalp döngüsünden sonra ulaşır. ${K8(415)} Alternatif: <sup>99m</sup>Tc işaretli albümin makroagregatlarının akciğer dışı tutulumu &gt;%5 ${K8(415)}</td><td>Tarama transtorasik ekokardiyografi (triküspit kaçak hızı): orta–şiddetli PPHT’de duyarlılık %97, özgüllük %77. Doğrulama sağ kalp kateteri ${K8(416)}</td></tr>
    <tr><td><b>Belirti ve seyir</b></td><td>Genellikle ilerleyici hipoksemi ${K8(415)}</td><td>Özgül değildir: dispne, halsizlik, egzersiz intoleransı. ${K8(416)} Karaciğer hastalığının ağırlığıyla ilişkili değildir ${K8(416)}</td></tr>
    <tr><td><b>Naklin etkisi</b></td><td>%85’ten fazlasında hipoksemi düzelir, 1 yıl sürebilir ${K8(415)}</td><td>Öngörülemez: iyileşebilir, ilaç gerektirmeyi sürdürebilir ya da kötüleşebilir ${K8(416)}</td></tr>
  </tbody></table></div>
  <p>HPS’de nakil, yapılmamasına göre sağkalımı çok artırır. ${K8(415)} Eskiden PaO<sub>2</sub> ≤50 mmHg, nakil yapılsın yapılmasın yüksek mortalite göstergesi sayılırdı. ${K8(415)} En büyük tek merkezli seride ise 5 yıllık sağkalım %76 ile HPS’siz alıcılarınkine benzerdir. ${K8(415)} Oda havasında PaO<sub>2</sub> &lt;60 mmHg olanlar için listelemede istisna tanımlanmıştır. ${K8(415)}</p>

  <h3>Yüksek basınç her zaman yüksek direnç değildir</h3>
  ${sekil('pvr', 'Dört hastanın ortalama PAB’ı aynı: 35 mmHg. Hangisinde PVR yüksek?', `Dört hazır hasta K8 Tablo 60.2’dendir; kaydırıcı aynı bağıntıyı uygular: PVR = 80 × (ortalama PAB − kama basıncı) / kalp debisi. ${K8(416)}`)}
  <p>Sirozda pulmoner basınç yalnız yüksek debi nedeniyle de yükselir. ${K8(416)} Bu yüzden PVR <strong>hesaplanmadan</strong> PPHT tanısı konmaz. ${K8(416)} Pulmoner kapak darlığı yoksa sağ ventrikül sistolik basıncı, pulmoner arter sistolik basıncını iyi yansıtır; yüksek değer sağ kalp kateteriyle doğrulanır. ${K8(416)}</p>

  <h3>PPHT’de nakil kararı</h3>
  <div class="note plain"><b>Atlas notu.</b> Kitabın tanı ve nakil eşikleri tarihseldir. Güncel PPHT tanısında portal hipertansiyon ve diğer nedenlerin dışlanması yanında istirahatte ortalama PAB &gt;20 mmHg, kama basıncı ≤15 mmHg ve PVR &gt;2 Wood birimi aranır.</div>
  ${sekil('ppht', 'Ekodan nakil listesine (K8 ölçütleri)', `Basınç dalgaları ve tedavi yanıtı şematiktir. ${K8('415–416')}`)}
  <ul>
    <li><b>Sınıf (ortalama PAB):</b> hafif &lt;35, orta 35–50, şiddetli &gt;50 mmHg. ${K8(416)} K7’deki farklı sınıflama ve güncel tanı eşikleri için <a href="#/dersler/klinik/13b">13b</a>.</li>
    <li><b>Risk:</b> nakil yapılan 36 PPHT hastasının üçte birinden fazlası ilk 3 haftada hastanede öldü. ${K8(416)} Ölen 13 hastanın 12’sinde ortalama PAB &gt;35 mmHg idi. ${K8(416)}</li>
    <li><b>Önce tedavi:</b> orta ve şiddetli PPHT’de prostanoid (epoprostenol), fosfodiesteraz inhibitörü (sildenafil), endotelin antagonisti (bosentan). ${K8(416)}</li>
    <li><b>Verilmez:</b> kalsiyum kanal blokerleri mezenterik vazodilatasyonla portal hipertansiyonu kötüleştirdiğinden sirozda kontrendikedir. ${K8(416)}</li>
    <li><b>K8’e göre nakle uygunluk:</b> tedaviyle ortalama PAB &lt;35 mmHg <em>ve</em> PVR &lt;400 dyn·s·cm<sup>−5</sup>. ${K8(416)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39b-bobrek">
  <h2>Hepatorenal sendrom: renal perfüzyon neden düşer?</h2>
  <p class="intro">Hepatorenal sendrom (HRS), ilerlemiş sirozun dolaşım bozukluğundan doğan prerenal ve fonksiyonel bir tablodur; splanknik vazodilatasyon temel rol oynar. ${K8(416)}</p>
  ${sekil('hrs', 'Splanknik yatak genişler, böbrek daralır', `Damar çapları ve filtrasyon göstergesi şematiktir. ${K8('416–417')}`)}
  <p>Nitrik oksitle genişleyen splanknik yatak etkin kan hacmini azaltır; sempatik sistem, renin–anjiyotensin–aldosteron sistemi (RAAS) ve vazopressin devreye girer. ${K8(416)} Sonuçta renal perfüzyon ve filtrasyon ciddi biçimde düşer. ${K8(416)} K8’de HRS bir dışlama tanısıdır. ${K8(416)} Öncelikle parankimal hastalık, sepsis, nefrotoksisite ve hipovolemi ekarte edilir. ${K8(416)}</p>
  <div class="cols">
    <div class="card"><h3>Sıklık ve tipler</h3><ul>
      <li>Hastanede yatan sirotiklerde akut böbrek hasarının yaklaşık dörtte biri; asitli sirozda 5 yılda yaklaşık %40. ${K8(416)}</li>
      <li><b>Tip I:</b> spontan bakteriyel peritonit, sepsis, gastrointestinal kanama veya cerrahi stres sonrası kreatinin 2 hafta içinde ikiye katlanır. ${K8(416)} Tedavisiz ortalama sağkalım 2–4 hafta. ${K8(416)}</li>
      <li><b>Tip II:</b> ortalama sağkalım yaklaşık 6 ay. ${K8(416)}</li>
    </ul></div>
    <div class="card"><h3>Tedavi basamakları</h3><ul>
      <li><b>Vazokonstriktör + hacim:</b> arginin vazopressin, somatostatin, norepinefrin, midodrin. ${K8(417)} ABD faz 3 çalışmalarında en çok terlipressin incelendi. ${K8(417)}</li>
      <li><b>Yararı gösterilemeyen:</b> böbrek akımını doğrudan artırmaya çalışan prostaglandin, dopamin agonisti, endotelin antagonisti. ${K8(416)}</li>
      <li><b>Transjuguler intrahepatik portosistemik şant (TIPS):</b> seçilmiş hastalarla yapılan pilot çalışmalarda her iki tipi de geri çevirebildi; ensefalopatiyi kötüleştirebildiğinden herkese uygun değildir. ${K8(417)}</li>
      <li><b>Kesin tedavi nakildir;</b> renal replasman köprüdür. ${K8(417)}</li>
    </ul></div>
  </div>
  <p>Nakil öncesi HRS’si olanların %35’i, olmayanların %5’i postoperatif renal replasman gerektirir. ${K8(417)} Altı haftadan uzun süredir haftada en az iki kez diyaliz alan adayda kombine karaciğer–böbrek nakli düşünülür. ${K8(417)} Böbrek işlevi mortaliteyle ilişkilidir ve klasik MELD’in üç değişkeninden biridir. ${K8(416)}</p>
  <div class="note plain"><b>Atlas notu.</b> Kitap HRS’yi Tip I ve Tip II diye ayırır; güncel sınıflama Tip I’in karşılığını HRS-AKI olarak adlandırır ve kreatininin 2 haftada ikiye katlanmasını beklemez. Kitap MELD’i üç değişkenli verir; ABD’de 2016’dan beri sodyum eklenmiş sürümler, 2023’ten beri MELD 3.0 kullanılır.</div>
</section>

<section class="wrap blk ders-sec" id="kl39b-portal">
  <h2>Portal basınç: varis, asit ve ensefalopati</h2>
  <p class="intro">Portal ve hepatik ven arasındaki fark 10–12 mmHg’yi aşınca portal hipertansiyon şiddetlidir; asit, varis kanaması, ensefalopati ve HRS bu düzeyde görülebilir. ${K8(414)}</p>
  ${sekil('hvpg', 'Hepatik venöz basınç gradiyenti (HVPG): kama basıncından serbest basıncı çıkarın', `Kateter ve sinüzoid şematiktir; eşikler kaynaktandır. ${K8(417)}`)}
  <p>Hepatik ven kama basıncı portal basıncı dolaylı ama iyi yansıtır. ${K8(417)} Serbest hepatik ven (veya inferior vena kava) basıncını çıkarmak, asitin karın içi basınca katkısını ayıklar. ${K8(417)} Gradiyent normalde 3–5, varisli hastada ≥10–12 mmHg’dir. ${K8(417)}</p>
  <div class="cols">
    <div class="card"><h3>Varis: önleme</h3><ul>
      <li>Tanıda altın standart özofagogastroduodenoskopidir. ${K8(417)} Kanama riskini varisin boyutu, üzerindeki kırmızı işaretler ve hepatik venöz basınç gradiyenti etkiler. ${K8(417)}</li>
      <li>Selektif olmayan β-bloker portal basıncı iki yoldan düşürür: debiyi azaltır (β<sub>1</sub>), splanknik vazokonstriksiyon yapar (β<sub>2</sub>). ${K8(417)}</li>
      <li>β-bloker verilemiyorsa endoskopik ligasyon. ${K8('417–418')} TIPS yedek yöntemdir; seçilmiş hastada erken uygulama savunulur. ${K8('417–418')} Ensefalopatiyi artırsa da seçilmiş hastada mortaliteyi azaltabilir. ${K8('417–418')}</li>
    </ul></div>
    <div class="card"><h3>Varis: akut kanama</h3><ul>
      <li>Hava yolunu korumak için sıklıkla elektif entübasyon, hacim resüsitasyonu, ağır koagülopatinin düzeltilmesi. ${K8(418)}</li>
      <li><strong>Aşırı hacim vermeyin:</strong> kanama basınca bağlıdır; agresif replasman dirençli ya da yineleyen kanama yapabilir. ${K8(418)}</li>
      <li>Tercih: ilaç (vazopressin, somatostatin) + erken endoskopik ligasyon. ${K8(418)} Akut dönemde β-bloker, sistemik basıncı düşürdüğünden tercih edilmez. ${K8(418)}</li>
      <li>Dirençli kanamada balon tamponad; özofagus rüptürü ve aspirasyon riski vardır. ${K8(418)} Cerrahi şant, TIPS veya nakle köprüdür. ${K8(418)}</li>
    </ul></div>
  </div>
  <div class="cols">
    <div class="card"><h3>Asit</h3><ul>
      <li>Sirozda hastaneye yatışın en sık nedeni; kontrendikasyon yoksa nakil değerlendirmesi gerektirir. ${K8(417)}</li>
      <li>%15’i karaciğer dışıdır: malignite, kalp yetmezliği, böbrek hastalığı, pankreatit, tüberküloz. ${K8(417)} Serum–asit albümin gradiyenti &gt;1,1 g/dL olduğunda K8’e göre %97 doğrulukla portal hipertansiyonu gösterir. ${K8(417)}</li>
      <li>Dirençli asitte seçenekler: seri parasentez, TIPS, peritoneovenöz şant, nakil. ${K8(417)}</li>
      <li><b>Spontan bakteriyel peritonit</b> riski: geçirilmiş atak, gastrointestinal kanama, K8’de asit albümini &lt;1,5 g/dL. ${K8(417)} Ataktan sonra uzun süreli norfloksasin veya trimetoprim–sülfametoksazol önerilir. ${K8(417)}</li>
    </ul></div>
    <div class="card"><h3>Hepatik ensefalopati (HE)</h3><ul>
      <li>Subklinik bulgudan açık davranış bozukluğuna uzanır, geri dönüşlüdür. ${K8(417)} Ağırlığı amonyak düzeyiyle her zaman örtüşmez. ${K8(417)}</li>
      <li>Katkıda bulunanlar: bağırsak nörotoksinleri, GABA ve endojen agonistler, oksidatif stres, inflamasyon, hiponatremi, serotonin ve histamin bozukluğu. ${K8(417)}</li>
      <li><b>Sıra:</b> (1) başka nedeni dışlayın: üremi, sepsis, glukoz–elektrolit, endokrin, yapısal/vasküler lezyon, MSS enfeksiyonu, <strong>sedatif ilaç</strong>; (2) tetikleyiciyi arayın: peritonit, sepsis, gastrointestinal kanama. ${K8(417)}</li>
      <li>Laktuloz veya antibiyotik (neomisin, metronidazol, rifaksimin) benzer etkilidir; antibiyotiğin uzun kullanımını toksisite kaygısı sınırlar. ${K8(417)}</li>
    </ul></div>
  </div>
  <div class="note plain"><b>Atlas notu.</b> Kitap serum–asit albümin gradiyenti eşiğini 1,1 mg/dL basar; güncel eşik ≥1,1 g/dL’dir. Peritonit riskinde kitap asit albüminini belirtir, güncel değerlendirmede asit sıvısının toplam proteini kullanılır.</div>
  <p>Asit, diürez ve ensefalopatide perioperatif yaklaşım: <a href="#/dersler/klinik/13b">Siroz ve perioperatif yönetim (13b)</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-hemostaz">
  <h2>Uzun PT kanama demek değildir</h2>
  <p class="intro">Karaciğer hastalığı hem pıhtı yapan hem pıhtıyı önleyen tarafı azaltır; yeni denge kırılgandır ve iki yöne de devrilebilir. ${K8(418)}</p>
  ${sekil('pihti', 'Sirozlu damarda üç sahne: tıkaç, trombin, lizis', `Damar kesiti şematiktir. ${K8(418)}`)}
  <p>Karaciğer; doku tromboplastini (III), kalsiyum (IV) ve von Willebrand faktörü dışında bütün prokoagülan ve antikoagülan faktörleri üretir, aktif faktörleri temizler. ${K8(418)} PT ve PTT yalnız prokoagülanların bir kısmını ölçer. ${K8(418)} Bu yüzden biyopsi gibi girişimlerden sonraki kanamayı iyi öngörmez. ${K8(418)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Dengeyi iki yana çekenler ${K8(418)}</caption><thead><tr><th>Basamak</th><th>Kanamaya</th><th>Pıhtıya / telafi</th></tr></thead><tbody>
    <tr><td>Primer hemostaz</td><td>Trombositopeni; ana neden dalakta sekestrasyon</td><td>Yüksek von Willebrand faktörü trombosit–endotel etkileşimini artırır</td></tr>
    <tr><td>Trombin oluşumu</td><td>Prokoagülan faktörler azalır</td><td>Protein C, S ve antitrombin III azalır. Azalma orantısızsa ve FVIII artarsa hiperkoagülasyon; venöz tromboemboli bildirilmiştir</td></tr>
    <tr><td>Fibrinoliz</td><td>Karaciğerde yıkılan doku plazminojen aktivatörünün (tPA) düzeyi artar.</td><td>Karaciğer plazminojen aktivatör inhibitörü-1 (PAI-1) ve trombinle aktive olan fibrinoliz inhibitörünü sentezler. Lizis, öglobulin pıhtı lizis süresi veya tromboelastografi (TEG) ile değerlendirilir</td></tr>
  </tbody></table></div>
  <p><b>Dissemine intravasküler koagülasyon (DİK) mi, siroz mu?</b> Standart testler tüketimle azalmış sentezi ayıramaz; protrombin fragmanı F1+2, fibrinopeptit A ve trombin–antitrombin kompleksi trombin üretimini gösterir. ${K8(418)} Bu testlere göre DİK kronik karaciğer hastalığının özelliği değildir; düşük dereceli bir tüketim (hızlanmış intravasküler pıhtılaşma ve fibrinoliz) tanımlanmıştır. ${K8(418)} Bu hastalarda sepsis veya peritonit gibi bir neden eklenirse DİK riski yüksektir. ${K8(418)} Trombosit eşiği, INR’nin sınırı ve TEG/ROTEM: <a href="#/dersler/klinik/13a">13a</a>; normal basamaklar: <a href="#/dersler/fizyoloji/72">Hemostaz</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-hazirlik">
  <h2>Organ çıktı: hazırlık, damar yolu ve izlem</h2>
  <p class="intro">ABD’de 2015’te ortalama bekleme süresi 11 aydı; organ bulunduğunda hastayı yeniden değerlendirin. ${K8('418–419')}</p>
  ${sekil('salon', 'Nakil salonunda hastanın çevresi', `Eğitim mankeninde örnek yerleşim. ${K8('419–421')} Cihaz bağlantıları ve torba sayıları temsilidir. ${K8('419–421')}`)}
  <h3>Yeniden değerlendirmede neye bakılır?</h3>
  <ul>
    <li><b>Aradaki yatışlar:</b> yeni ensefalopati, varis kanaması, asit, hemodinamik bozulmayla enfeksiyon. <b>Kalp–akciğer:</b> KAH, kalp yetmezliği, pulmoner hipertansiyon, aritmi. <b>Böbrek:</b> akut hasar. ${K8(419)} Akut yetmezlikte farklı olarak kafa içi basınç öne çıkar. ${K8(419)}</li>
    <li><b>Beslenme:</b> dekompanse sirozluların %50’sinden fazlasında protein–kalori malnütrisyonu vardır. ${K8(418)} Öznel Küresel Değerlendirme ve Royal Free Hospital ölçeği kullanılır; triseps deri kıvrımı 5. persentilin altındaysa yetersiz beslenme ağırdır. ${K8(418)} BT’de sarkopeni nakil öncesi mortaliteyle ilişkilidir. ${K8(418)}</li>
    <li><b>Yağlı karaciğer:</b> NAYKH, bilinen bir yağ depolanma nedeni olmadan hepatik yağlanmadır. ${K8(418)} İkiye ayrılır: yalnız yağlanma (NAYK) ve steatohepatit (NASH); NASH’i alkolik yağlanmaya benzer inflamasyon ayırt eder. ${K8(418)} İlerleme vücut kitle indeksi (VKİ), diyabet ve ileri yaşla ilişkilidir. ${K8(418)} Kitap, NASH’in yaygınlaşmasıyla alıcıların VKİ’sinin arttığını bildirir. ${K8(418)}</li>
    <li><b>Kan bankası:</b> yazılı protokolle eritrosit ve plazma hazırlanır; antikor gibi gecikme nedeni hemen bildirilir. ${K8(419)} Antikorlu hastada kaynak kurumun yaklaşımı, naklin başlaması ve tamamlanması için uyumlu eritrosit ayırmak, masif gereksinimde uyumu bilinmeyen kanı kullanmaktır. ${K8(419)}</li>
    <li><b>Renal replasman:</b> diyalize bağımlı hasta ameliyat öncesi diyalizden, oligürik, hiperkalemik veya asidemik hasta intraoperatif tedaviden yararlanabilir. ${K8(419)} Bir seride filtre devresi %40 pıhtılaştı; yazarlara göre devredeki pıhtı, kardiyak tromboemboliyle ilişkili hiperkoagülasyonu yansıtır. ${K8(419)}</li>
  </ul>
  <div class="note"><b>Faydasızlık (futility).</b> MELD greftleri en hasta olana yöneltir, ama yüksek MELD’de sonuç genel olarak daha kötüdür. ${K8(419)} 90 günlük mortalite veya 5 yılda %50’nin altında sağkalım gibi tanımlar; yaş, eşlik eden hastalık ve kırılganlık MELD’de bulunmadığından öznel kalır. ${K8(419)} Yeniden nakil, ventilatör, vazopresör veya renal replasman gerektirenler bir yıldan kısa sağkalım beklenen yüksek risk grubundadır. ${K8(419)}</div>
  <h3>Ekip, damar yolu ve monitörler</h3>
  <ul>
    <li><b>Ekip:</b> çoğu merkez iki anestezist (sıklıkla deneyimli uzman ve kıdemli asistan) ve özel nakil ekibi kullanır. ${K8(419)} Bir seride altıdan az nakil anestezisi vermiş anestezistte postoperatif mortalite daha yüksekti. ${K8(419)}</li>
    <li><b>İndüksiyon:</b> acil ameliyat, ağızdan ilaçlar ve asit nedeniyle aspirasyon riski yüksektir; genel olarak hızlı seri indüksiyon yapılır. ${K8(419)}</li>
    <li><b>Arter kateteri:</b> stabiliteye göre indüksiyondan önce veya hemen sonra. ${K8(419)} Ağır vazodilatasyonda veya yüksek doz vazopresörde radyal arterin santral basıncı düşük göstereceği kaygısıyla bazı merkezler rutin femoral kateter yerleştirir; bunu kesin öneren veri yoktur. ${K8(419)}</li>
    <li><b>Venöz yol:</b> tek ya da çift lümenli geniş introdüser; yeniden nakil veya geçirilmiş karın cerrahisinde iki introdüser gerekebilir. ${K8(419)} Mümkünse venovenöz baypas (VVB) için ayrılan yerleri kullanmayın. ${K8(419)}</li>
    <li><b>Pulmoner arter kateteri:</b> rutin kullanım merkeze göre değişir. ${K8('419–420')} PPHT öyküsü veya ekoda yüksek basınç varsa insizyondan <em>önce</em> PVR’nin hesaplanmasını sağlar ve nakil kararını değiştirebilir; yüksek PAB veya sınırda PVR’de tedaviyi yönlendirebilir. ${K8('419–420')}</li>
    <li><b>Transözofageal ekokardiyografi:</b> ventrikül yetmezliği, iskemi, enfarktüs, tamponad ve intrakardiyak trombozu hızla gösterir; varis varlığında bile kanama olasılığı düşük görünür. ${K8(420)} Bazı merkezler bunu kullanınca pulmoner arter kateteri takmaz. ${K8(420)}</li>
    <li><b>Rutin önerilmeyen:</b> arter dalga formu analizi ve üç boyutlu eko; termodilüsyonla korele bulunmamıştır. ${K8(420)}</li>
    <li><b>Hızlı infüzyon sistemi:</b> &gt;500 mL/dk. ${K8(420)} Rezervuar, pompa, filtre ve ısıtıcı içerir; hava/pıhtı embolisi, hipotermi ve hat tıkanıklığına karşı güvenlik özellikleri vardır. ${K8(420)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39b-ilac">
  <h2>Anestezik ilaçlar: greft kan akımını koruyun</h2>
  <p class="intro">Anestezi tekniğinin hasta sonucuna etkisi bilinmiyor; birçok merkez 0,5–1,0 MAK uçucu ajanla sentetik opioidi (genellikle fentanil) birleştirir. ${K8(420)} Opioid hem uyarana sempatik yanıtı azaltır hem ameliyat sonrası analjezi sağlar. ${K8(420)}</p>
  ${sekil('blok', 'Kas gevşeticinin süresi greft hakkında ne söyler?', `Yalnız 150 dakika sınırı kaynaktandır; eğriler şematiktir. ${K8(420)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Ajanlara göre karaciğer açısından bilinenler ${K8(420)}</caption><thead><tr><th>İlaç</th><th>Ne biliniyor?</th></tr></thead><tbody>
    <tr><td>İzofluran</td><td>Splanknik akımı eski uçucu ajanlardan iyi koruduğu için geleneksel seçim. Sağlıklı insanda hepatik damarları genişletir; yeni reperfüze greftte yararlı olabilir.</td></tr>
    <tr><td>Desfluran</td><td>Sonuçlar çelişkili. Hayvanda 1,0 MAK’a kadar doza bağlı hepatik akım azalması; karaciğer hastalığı olmayan insanda izoflurandan biraz fazla, istatistiksel olarak anlamsız azalma.</td></tr>
    <tr><td>Sevofluran</td><td>Metabolizması desfluranın 100 katı, ama metabolitlerin karaciğere zarar vermesi olası görünmez. Bileşik A hayvanda nefrotoksiktir; insanda düşük akımda bile renal toksisite gösterilememiştir.</td></tr>
    <tr><td>Sevofluran ve desfluran, yaşlıda</td><td>İkisi de gastrik mukoza pH’ını düşürür, sitozolik karaciğer enzimlerini artırır; hepatosit işlevi yine de iyi korunur.</td></tr>
    <tr><td>Midazolam</td><td>Hipotansiyonda uçucu ajan geçici azaltıldığında amnezi sağlar; hemodinamik etkisi azdır.</td></tr>
    <tr><td>Sisatrakuryum</td><td>Organdan bağımsız eliminasyon, az histamin. Dağılım hacmi de klirensi de arttığından eliminasyon yarı ömrü ve etki süresi sağlıklılara benzer.</td></tr>
    <tr><td>Roküronyum</td><td>Blok süresi greft işlevini öngörebilir: derlenmesi 150 dakikadan uzun süren hastalarda primer greft disfonksiyonu görülmüştür.</td></tr>
  </tbody></table></div>
  <p>Fulminan yetmezlik ve serebral ödemde uçucu ajandan kaçınılır ya da kafa içi basınç izlenerek düşük konsantrasyon dikkatle verilir. ${K8(420)} Gevşeticilerin farmakolojisi: <a href="#/dersler/farmakoloji/12c">Nondepolarizan kas gevşeticiler</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-teknik">
  <h2>Üç evre, iki teknik: klasik kava ve piggyback</h2>
  <p class="intro">Anestezistin sorusu nettir: anhepatik evrede vena kava kapanacak mı? Tam kros-klemp venöz dönüşü %50 kadar azaltır. ${K8(422)}</p>
  ${sekil('teknik', 'Klasik kaval interpozisyon ve piggyback', `Resimler kendi çizimimizdir; dikiş ve klemp yerleri K8 Şekil 60.9–60.10’daki tariflere göredir. ${K8('420–421')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Ameliyatın evreleri ${K8('419–422')}</caption><thead><tr><th>Evre</th><th>Başlangıç → bitiş</th><th>Öne çıkan sorun</th></tr></thead><tbody>
    <tr><td><b>Preanhepatik</b> (diseksiyon)</td><td>İnsizyon → damarların ayrılması, hepatektomi</td><td>Asit drenajıyla hipovolemi, kanama</td></tr>
    <tr><td><b>Anhepatik</b></td><td>Karaciğer damar akımının kapanması → greft reperfüzyonu</td><td>Venöz dönüş kaybı, faktör üretimi yok, fibrinoliz başlayabilir; klempler kanamayı sınırlar</td></tr>
    <tr><td><b>Neohepatik</b></td><td>Reperfüzyon (genellikle portal venden) → hepatik arter ve safra anastomozu, hemostaz, kapanış</td><td>Hiperkalemi, hipotansiyon, fibrinoliz</td></tr>
  </tbody></table></div>
  <div class="cols">
    <div class="card"><h3>Klasik kaval interpozisyon</h3><p>Portal ven, hepatik arter, suprahepatik ve infrahepatik vena kava klemplenir. ${K8('420–421')} Greft suprahepatik ve infrahepatik kavaya, portal vene, hepatik artere ve safra kanalına anastomoze edilir. ${K8('420–421')}</p></div>
    <div class="card"><h3>Piggyback</h3><p>Alıcının retrohepatik vena kavası yerinde kalır; klemp kavanın yalnız bir kısmını kapatır. ${K8('420–422')} Greft hepatik ven ağzına bağlanır. ${K8('420–422')} VVB gereksinimi azalır. ${K8('420–422')}</p></div>
  </div>
  <h3>Venovenöz baypas (VVB) ne kazandırır?</h3>
  ${sekil('vvb', 'Kava kapanınca kan kalbe nasıl döner?', `Akım kalınlıkları şematiktir; yalnız “%50 kadar” kaynaktandır. ${K8(422)}`)}
  <p>VVB, inferior vena kava ve portal ven kanını aksiller venden superior vena kavaya taşır. ${K8(422)} Ön yük kaybını azaltır, renal perfüzyon basıncını iyileştirir, splanknik konjesyonu hafifletir, metabolik asidozu geciktirebilir. ${K8(422)} Isıtılmış VVB sıcaklığın korunmasına da yardım eder. ${K8(421)}</p>
  <p>Bedeli vardır: hava embolisi, tromboemboli ve hatalı dekanülasyon ölümcül olabilir. ${K8(422)} Üç çalışmanın meta-analizinde randomize hastalarda böbrek yetmezliği ve transfüzyon gereksinimi değişmemiştir; kullanım merkeze göre farklıdır. ${K8(422)}</p>
  <h3>Preanhepatik evrede</h3>
  <p>Asit boşalınca ön yük düşer; kaynak kolloid içeren sıvıyla önlem önerir. ${K8(420)} Kanamayı önceki koagülopati, portal hipertansiyon, geçirilmiş karın cerrahisi, yapışıklıklar ve cerrahinin süresi artırır. ${K8(420)} Vazoaktif ilaç sık gerekir, özellikle sirotik kardiyomiyopatide. ${K8(420)} Zor anatomi veya ağır instabilite çıkarsa ameliyatı <strong>bu evrede durdurma</strong> kararı cerrahla konuşulur. ${K8(420)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-metabolik">
  <h2>Reperfüzyondan önce: sodyum, potasyum, kalsiyum, glukoz</h2>
  <p class="intro">Reperfüzyonda beklenen potasyum artışını, hipokalemiyi düzeltirken hesaba katın. ${K8('421–422')}</p>
  ${sekil('sodyum', 'Perioperatif sodyum artışı ve miyelinoliz riski', `Aralıklar tek bir çalışmadandır; 16 ≤ artış &lt; 21 mEq/L için kaynak değer vermez. ${K8(421)}`)}
  <ul>
    <li><b>Sodyum:</b> hiponatremiyi hızlı düzeltmeyin. ${K8(417)} Bir çalışmada perioperatif 21–32 mEq/L artış santral pontin miyelinolizle ilişkiliydi; 16 mEq/L’den az artışta bu ilişki saptanmadı. ${K8(421)} Bu gözlem güvenli bir düzeltme hızı tanımlamaz. ${K8(421)} Bağlantı: <a href="#/dersler/yogun/01b">Hiponatremi</a>.</li>
    <li><b>Potasyum:</b> hipokalemiyi agresif <strong>tedavi etmeyin</strong>. ${K8(421)} Hiperkalemiyi glukozla birlikte diüretik ve insülinle, yetmezse intraoperatif diyalizle önleyin. ${K8(421)}</li>
    <li><b>Kalsiyum:</b> karaciğer çalışmazken sitratlı kan ürünü iyonize hipokalsemi yapar; kalsiyum klorürle önlenir. ${K8(421)}</li>
    <li><b>Magnezyum:</b> sitrat iyonize magnezyumu da düşürür; reperfüzyondan sonra yavaşça normale döner. ${K8(421)} Önemi tartışmalıdır, kardiyovasküler işlevi etkileyebilir. ${K8(421)}</li>
    <li><b>Glukoz:</b> insülin verilmiyorsa ek glukoz genellikle gerekmez; çocuklar ve fulminan yetmezlik istisnadır. ${K8(421)} 180 mg/dL üzerindeki değerler cerrahi alan enfeksiyonu artışıyla ilişkilidir. ${K8(421)}</li>
    <li><b>İzlem:</b> kan gazı, elektrolit, glukoz, iyonize kalsiyum ve hemoglobin düzenli; büyük kanama veya önceden bozukluk varsa saatlik. ${K8(421)}</li>
    <li><b>Böbrek ve ısı:</b> idrar çıkışını koruyun; düşük doz dopaminin yararı kanıtlanmamıştır. ${K8(421)} VVB olsun olmasın hastanın altına ve gövdenin alt–üst kısmına basınçlı sıcak hava battaniyesi yerleştirin. ${K8(421)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39b-reper">
  <h2>Portal klemp açılıyor: ilk beş dakika</h2>
  <p class="intro">Postreperfüzyon sendromu (PRS), reperfüzyondan sonraki ilk 5 dakikada sistemik hipotansiyonla pulmoner hipertansiyonun birlikte ortaya çıkmasıdır; her üç hastadan yaklaşık birinde derin hipotansiyon görülür. ${K8(422)}</p>
  ${sekil('prs', 'Reperfüzyonda dört iz', `Eğriler şematiktir; 5 dakika, 60 mmHg ve 6 saat kaynaktandır. ${K8(422)}`)}
  <p>Greftten gelen kan potasyum ve hidrojen iyonunu aniden yükseltir, ön yükü artırır; sistemik direnç ve basınç düşer. ${K8(422)} Santral kateterde ölçülen ısı düşüşü, greft kanının dolaşıma katıldığını gösterir. ${K8(422)}</p>
  <div class="cols">
    <div class="card"><h3>Kimde beklenir?</h3><ul>
      <li>Erken hiperkalemi: yüksek preanhepatik potasyum, kardiyak ölüm sonrası donör. ${K8(422)}</li>
      <li>PRS: belirgin steatozlu greft ve uzun soğuk iskemi. ${K8(422)} Bir çalışmada ortalama arter basıncı (OAB) &lt;60 mmHg olarak tanımlanan bütün olgularda greft suboptimal, soğuk iskemi 6 saatten uzundu. ${K8(422)} Reperfüzyon sonrası potasyum daha yüksek, sıcaklık daha düşüktü. ${K8(422)}</li>
      <li>Nedeni kesin değildir: hiperkalemi, asidoz, hipotermi, hava veya pıhtı embolisi, vazoaktif maddeler. ${K8(422)}</li>
    </ul></div>
    <div class="card"><h3>Hiperkalemiye bağlı EKG değişikliğinde K8 ne öneriyor?</h3><ol>
      <li>Hemen <strong>kalsiyum klorür</strong> ve <strong>sodyum bikarbonat</strong>. ${K8(422)}</li>
      <li>Zaman varsa albuterol (salbutamol) ve insülin. ${K8(422)}</li>
      <li>Oligürik ve potasyumu yüksek hastada diyalizi bu ana bırakmayın, erken düşünün. ${K8(422)}</li>
    </ol></div>
  </div>
  <p>Aritmi ve intrakardiyak tromboemboli her evrede olabilir, reperfüzyondan sonra daha olasıdır. ${K8(422)} Hepatik arter ve safra yolu genellikle sonra bağlanır; çocukta arter reperfüzyondan önce bitirilebilir. ${K8(422)} <b>Greft çalışıyor mu?</b> Kalsiyum gereksinimi azalır, asidoz düzelir, idrar ve vücut sıcaklığı artar, safra akar. ${K8(422)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-kanama">
  <h2>Testi değil, kanamayı tedavi edin</h2>
  <p class="intro">Nakilde kan ürünü ve faktör konsantresi yalnız klinik olarak anlamlı kanamada verilir; profilaktik uygulama önerilmez. ${K8(423)}</p>
  ${sekil('teg', 'Ameliyat ilerledikçe viskoelastik iz', `İz biçimleri şematiktir; kaynak bu bölümde sayısal TEG/ROTEM eşiği vermez. ${K8('422–423')}`)}
  <p>Var olan koagülopatiye masif transfüzyon, dilüsyon, faktör üretiminin durması, reperfüzyon sonrası heparin benzeri etki ve fibrinoliz eklenir. ${K8(422)} Anhepatik evrede PAI-1 üretilmediğinden tPA denetimsiz kalır. ${K8('422–423')} Fibrinoliz en ağır hâline reperfüzyondan sonra, greft endotelinden tPA boşalınca ulaşır. ${K8('422–423')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Ne eksikse onu verin ${K8('422–423')}</caption><thead><tr><th>Seçenek</th><th>Ne zaman?</th><th>Sınırı</th></tr></thead><tbody>
    <tr><td>Taze donmuş plazma (TDP)</td><td>Koagülopatide insizyondan hemen sonra gerekebilir</td><td>Bazı yazarlar gereğini sorgular. Transfüzyona bağlı akut akciğer hasarı, dolaşım yüklenmesi</td></tr>
    <tr><td>Protrombin kompleks konsantresi (PCC): II, VII, IX, X ve değişen miktarda protein C, S</td><td>Plazma yerine düşünülebilir</td><td>Tromboemboli; risk hastaya, doza ve ürüne göre değişir. Nakil dışı hastalarda varfarin etkisini geri çevirmede tromboz %1,4; kitabın yayımlandığı tarihte nakilde güvenliğini inceleyen yayımlanmış randomize çalışma yoktu</td></tr>
    <tr><td>Fibrinojen: kriyopresipitat (Kuzey Amerika, Birleşik Krallık) veya konsantre (Avrupa)</td><td>Kanıtlanmış hipofibrinojenemi + kanama</td><td>Fibrinojen kanama, dilüsyon ve tüketimle düşer</td></tr>
    <tr><td>Trombosit</td><td>Yalnız klinik anlamlı kanama</td><td>Profilaksi testleri sınırlı düzeltir. İntraoperatif kullanım akut akciğer hasarı, 1 yıllık greft yetmezliği ve mortalite artışıyla ilişkili</td></tr>
    <tr><td>Lizin analoğu: ε-aminokaproik asit, traneksamik asit</td><td>Şüpheli veya gösterilmiş hiperfibrinoliz + önemli kanama. Kriyopresipitat da gerekebilir</td><td>Nakilde uygun doz belirlenmemiş. Üç çalışmada profilaksi transfüzyonu azalttı; bir çalışmada antifibrinolitik, daha yüksek derin ven trombozu riskiyle ilişkiliydi</td></tr>
    <tr><td>Rekombinant faktör VIIa</td><td>—</td><td>Testleri düzeltir, transfüzyonu azaltmaz. Arteriyel tromboemboliyi artırır, venözü artırmaz</td></tr>
  </tbody></table></div>
  <h3>TEG rehberliği transfüzyon gereksinimini azaltır mı?</h3>
  <p>K8 bu bölümde TEG’yi ele alır. ${K8(423)} Rotasyonel tromboelastometri (ROTEM) ve TEG’nin temel ilkeleri için <a href="#/dersler/klinik/13a">13a</a>. Koagülopati tedavisini TEG ya da PT, fibrinojen ve trombosit sayısı yönlendirir. Viskoelastik yöntem kalp cerrahisinde transfüzyonu azaltmıştır; nakilde kanıt zayıftır. ${K8(423)} Tek merkezli bir protokolde (PCC ve fibrinojen konsantresiyle) ortalama eritrosit süspansiyonu gereksinimi iki ünite olarak bildirildi; hastaların %29’u trombosit, %15’i plazma aldı. ${K8(423)} Başka bir tek merkezli karşılaştırmada ise standart protokole göre azalma olmadı. ${K8(423)}</p>
  <p>Transfüzyon gereksinimi donöre, alıcıya ve cerrahi yönteme bağlıdır; merkezler arasında ve MELD’e göre belirgin değişir. ${K8(423)} İntraoperatif transfüzyon nakil sonrası sağkalımın belirtecidir. ${K8(423)} Aprotinin 2008’de piyasadan çekildi. ${K8(423)} Antifibrinolitiğin hiperkoagülasyon yarattığına dair net kanıt yoktur, ama nakilde majör trombozlar iyi bilinir. ${K8(423)} Bileşen seçimi ve masif kanama: <a href="#/dersler/klinik/34a">34a</a>, <a href="#/dersler/klinik/34b">34b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-sonra">
  <h2>Yoğun bakımda tek soru: greft çalışıyor mu?</h2>
  <p class="intro">Ameliyattan hemen sonra üç hedef vardır: anesteziden yumuşak çıkış, greft işlevinin izlenmesi ve komplikasyonların erken yakalanması. ${K8(423)}</p>
  ${sekil('enzim', 'Transaminazlar düşmüyorsa', `Eğriler şematiktir; “ilk 2–3 gün” kaynaktandır. ${K8(423)}`)}
  <ul>
    <li><b>Geçiş:</b> hemodinamik stabilite, metabolik denge, yeterli analjezi. ${K8(423)} Steroid hiperglisemisi insülin infüzyonu gerektirebilir. ${K8(423)}</li>
    <li><b>Greft izlemi:</b> transaminazlar, PT, bilirubin, safra ve idrar çıkışı, asit–baz. ${K8(423)} Çalışan greft saatler içinde nörolojik iyileşme, dolaşım stabilitesi ve böbrek işlevinde düzelme sağlar. ${K8(423)}</li>
    <li><b>Komplikasyonlar:</b> kanama, safra sızıntısı, vasküler tromboz, primer işlevsizlik. ${K8(423)}</li>
    <li><b>Primer işlevsizlik:</b> safra yok + hemodinami bozuk. ${K8(423)} Acil yeniden nakil gerekebilir. ${K8(423)}</li>
    <li><b>Hepatik arter trombozu:</b> ilk 2–3 günde transaminaz yüksekliği organ temini, koruma ve reperfüzyona bağlı greft hasarından da kaynaklanabilir. ${K8(423)} Sonrasında enzim ve bilirubin düşmüyorsa hemen Doppler ultrasonografi. ${K8(423)} Greft nekrozu yeniden nakil gerektirebilir. ${K8(423)}</li>
    <li><b>Ağrı:</b> opioid, hasta kontrollü analjezi dahil. ${K8(423)} Gereksinim öteki majör karın ameliyatlarından az olabilir. ${K8(423)} Epidural, koagülopati nedeniyle genellikle kontrendikedir. ${K8(423)}</li>
    <li><b>Ekstübasyon:</b> zamanı net değildir. ${K8(423)} Seçilmiş hastada ameliyathanede bile mümkündür; hasta zaten yoğun bakıma gidecekse yararı kaynak tasarrufuyla sınırlı görünür. ${K8(423)} Birçok merkez önce greft işlevini görmek ister. ${K8(423)}</li>
  </ul>
  <p>Akut karaciğer yetmezliği, canlı verici, çocuklar ve nakil sonrası komplikasyonlar: <a href="#/dersler/klinik/39c">39c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl39b-p1">
  <h2>Part I · MTF (Multiple True–False) pratiği</h2>
  <p class="intro">Pulmoner damar komplikasyonları, cerrahi evreler ve hemostaz üzerine beşer önermeli üç soru. Her önermeyi bağımsız değerlendirin.</p>
  <div data-viz="mtf" data-q="kl39b-1"></div>
  <div data-viz="mtf" data-q="kl39b-2"></div>
  <div data-viz="mtf" data-q="kl39b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl39b-p2">
  <h2>Part II · SOE 3 · Klinik anestezi</h2>
  <div class="card soe-soru">
    <h3>Açılış sorusu</h3>
    <p>K8 Tablo 60.2’deki ilk hastanın sağ kalp kateteri verilerini yorumlayın. Ortalama PAB 35 mmHg, kama basıncı 15 mmHg, kalp debisi 5 L/dk. ${K8(416)} PPHT tanısı için başka ne bilmelisiniz? PPHT doğrulanırsa nakle devam eder misiniz? Uygun bir adayda anhepatik evreyi, reperfüzyonu ve kanamayı nasıl yönetirsiniz?</p>
  </div>
  <h3>Cevap iskeleti</h3>
  <ol class="iskelet">
    <li><strong>Hesapla.</strong> Transpulmoner gradiyent 35 − 15 = 20 mmHg. ${K8('415–416')} PVR = 20 / 5 = 4 Wood birimi = 320 dyn·s·cm⁻⁵. ${K8('415–416')} Kama basıncı 15 mmHg’nin altında olmasa da gradiyent 12 mmHg’yi aşar. ${K8('415–416')} PPHT için portal hipertansiyonu doğrular, diğer nedenleri dışlarım. ${K8('415–416')}</li>
    <li><strong>Karar:</strong> PPHT doğrulanırsa 35 mmHg, K8’e göre orta derecenin alt sınırıdır. ${K8(416)} PVR 400 dyn·s·cm⁻⁵’in altında olsa da basınç 35’in altında değil; iki koşul birlikte sağlanmıyor. ${K8(416)} İnsizyondan önce cerrahla konuşup nakli ertelemeyi ve vazodilatör tedaviyi savunurum. ${K8(416)} ${K8(420)} Kalsiyum kanal blokeri vermem. ${K8(416)}</li>
    <li><strong>HPS’den ayır:</strong> HPS’de sorun hipoksemi ve IPVD’dir; nakille hastaların %85’inden fazlasında hipoksemi düzelir. ${K8('415–416')} PPHT’de naklin etkisi öngörülemez. ${K8('415–416')}</li>
    <li><strong>Hazırlık (uygun hastada):</strong> hızlı seri indüksiyon, arter kateteri, geniş santral introdüser, hızlı infüzyon sistemi, transözofageal eko, ısıtma, kan bankası bilgilendirmesi. ${K8('419–421')}</li>
    <li><strong>Anhepatik evre:</strong> tam kava klempi venöz dönüşü %50 kadar azaltır. ${K8('421–422')} Seçenekler piggyback (kava korunur) veya VVB (ön yük kaybı azalır, emboli ve dekanülasyon riski, kanıtlanmış böbrek yararı yok). ${K8('421–422')} Sitrata karşı kalsiyum klorür; agresif potasyum replasmanından kaçınma. ${K8('421–422')}</li>
    <li><strong>Reperfüzyon:</strong> ilk 5 dakikada PRS. ${K8('421–422')} Hiperkalemiyi önle. ${K8('421–422')} Hiperkalemiye bağlı EKG değişikliğinde kalsiyum klorür ve sodyum bikarbonat, zaman varsa insülin ve albuterol. ${K8('421–422')}</li>
    <li><strong>Kanama:</strong> klinik anlamlı kanama yoksa ürün verme. ${K8('422–423')} Varsa TEG veya standart testle eksikliği bul: fibrinojen, plazma ya da PCC, trombosit; hiperfibrinolizde lizin analoğu. ${K8('422–423')}</li>
  </ol>
  <div class="note"><b>Çizin/Anlatın.</b> (1) Ortalama PAB, kama basıncı ve debiyi yazıp dört hastanın PVR’sini hesaplayın: 320, 160, 160, 80 dyn·s·cm⁻⁵. ${K8(416)} (2) Kalp, alt ve üst vena kava, portal ven ve karaciğeri çizin; klasik klempi, piggyback’in kısmi klempini ve alt vena kava + portal ven → aksiller ven VVB yolunu ayrı renkle gösterin. ${K8('420–422')}</div>
  <div class="note plain"><b>Olası ek sorular.</b> (1) Ortodeoksi neden olur? ${K8(415)} (2) HRS’de neden böbrek vazodilatörü değil vazokonstriktör verilir? ${K8('416–417')} (3) INR’si yüksek sirozlu hastada venöz tromboz nasıl gelişir? ${K8(418)} (4) Fibrinoliz neden reperfüzyondan sonra ağırlaşır? ${K8(423)} (5) Ameliyat bitti, safra yok ve hasta hipotansif; ne düşünürsünüz? ${K8(423)}</div>
</section>

<section class="wrap blk ders-sec" id="kl39b-ozet">
  <h2>Özet</h2>
  <ul class="ozet">
    <li>HPS’de hipoksemi çoğunlukla nakille düzelir. ${K8('415–416')} PPHT’de K8’in tedavi sonrası adaylık ölçütleri ortalama PAB &lt;35 mmHg ve PVR &lt;400 dyn·s·cm⁻⁵’tir. ${K8('415–416')}</li>
    <li>Sirozda yüksek PAB’ın nedeni yalnız yüksek debi olabilir: PVR’yi hesaplayın. ${K8(416)}</li>
    <li>HRS’nin kökü splanknik vazodilatasyondur; vazokonstriktör ve hacim köprüdür, nakil kesin tedavidir. ${K8('416–417')}</li>
    <li>PT tek başına kanamayı iyi öngörmez; sirozlu hasta kanayabilir de pıhtı da yapabilir. ${K8(418)}</li>
    <li>Tam kava klempi venöz dönüşü %50 kadar azaltır. ${K8(422)} Piggyback kavayı korur; VVB venöz dönüşü destekler ama böbrek ve transfüzyon yararı gösterilememiştir. ${K8(422)}</li>
    <li>Preanhepatik evrede potasyumu agresif yerine koymayın, sodyumu hızlı düzeltmeyin. ${K8('421–422')} PRS ilk 5 dakikadadır; kalsiyum klorür ve bikarbonat hazır olsun. ${K8('421–422')}</li>
    <li>Profilaktik kan ürünü vermeyin. ${K8(423)} Fibrinoliz reperfüzyondan sonra en ağırdır; antifibrinolitik, önemli kanama eşlik ediyorsa verilir. ${K8(423)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="39b"></div>
  <nav class="ders-gec" aria-label="Dersler arasında">
    <a href="#/dersler/klinik/39a">← Böbrek nakli derinleştirmesi (DGF, nakil dışı cerrahi) ve pankreas / eşzamanlı böbrek–pankreas (SPK) transplantasyonu</a>
    <a href="#/dersler/klinik/39c">Sonraki: Akut karaciğer yetmezliği, canlı/pediatrik KC nakli, bağırsak/multiviseral nakil ve post-tx komplikasyonlar (TSLB) →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Klinik anestezi', onermeler };
  }

  VERI.sorular['kl39b-1'] = soru(
    1,
    'Karaciğer nakli adayında K8’e göre hepatopulmoner sendrom (HPS) ve portopulmoner hipertansiyon (PPHT) hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B60 · Pulmoner komplikasyonlar',
    [
      { t: 'PPHT gelişmesi, altta yatan karaciğer hastalığının ciddiyetiyle doğrudan ilişkilidir.', d: false,
        n: 'Yanlış. PPHT varlığı karaciğer hastalığının ciddiyetiyle ilişkili değildir [[K8 C2 s. 416]].' },
      { t: 'Ortalama pulmoner arter basıncı 35 mmHg, kama basıncı 15 mmHg ve kalp debisi 10 L/dk olan sirozlu hastada pulmoner vasküler direnç PPHT ölçütünü karşılamaz.', d: true,
        n: 'Doğru. PVR = 80 × (35 − 15) / 10 = 160 dyn·s·cm⁻⁵; ölçüt 240’ın üzeridir. Basıncı yükselten hiperdinamik dolaşımdır [[K8 C2 s. 416]].' },
      { t: 'HPS’de vasküler dilatasyon akciğer tabanlarında daha belirgin olduğundan ayakta durmak hipoksemiyi kötüleştirir.', d: true,
        n: 'Doğru. Bu bulguya ortodeoksi denir [[K8 C2 s. 415]].' },
      { t: 'Sirozlu PPHT hastasında nakil öncesi basıncı düşürmek için kalsiyum kanal blokerleri uygundur.', d: false,
        n: 'Yanlış. Mezenterik vazodilatasyonla portal hipertansiyonu kötüleştirdikleri için sirozda kontrendikedirler; prostanoid, fosfodiesteraz inhibitörü veya endotelin antagonisti kullanılır [[K8 C2 s. 416]].' },
      { t: 'Transtorasik ekokardiyografide yüksek saptanan basıncın doğrulanması ve pulmoner vasküler direncin ölçülmesi için sağ kalp kateterizasyonu gerekir.', d: true,
        n: 'Doğru. Ekokardiyografi tarama testidir (orta–şiddetli PPHT’de duyarlılık %97, özgüllük %77); PVR kateter verilerinden hesaplanır [[K8 C2 s. 416]].' }
    ]
  );

  VERI.sorular['kl39b-2'] = soru(
    2,
    'Karaciğer naklinde cerrahi teknik, venovenöz baypas (VVB) ve reperfüzyon hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B60 · Cerrahi evreler',
    [
      { t: 'Piggyback tekniğinde alıcının retrohepatik vena kavası karaciğerle birlikte çıkarılır.', d: false,
        n: 'Yanlış. Piggyback tekniğinde alıcının retrohepatik vena kavası korunur [[K8 C2 s. 420]].' },
      { t: 'Randomize çalışmaların meta-analizinde VVB kullanımı böbrek yetmezliği insidansını anlamlı olarak azaltmıştır.', d: false,
        n: 'Yanlış. Üç çalışmanın meta-analizinde böbrek yetmezliği ve kan transfüzyonu gereksinimi açısından fark bulunmamıştır [[K8 C2 s. 422]].' },
      { t: 'Postreperfüzyon sendromunun ayırt edici bulgusu, reperfüzyondan saatler sonra gelişen sistemik hipertansiyondur.', d: false,
        n: 'Yanlış. Ayırt edici özellik, ilk 5 dakikada ortaya çıkan sistemik hipotansiyon ve pulmoner hipertansiyondur [[K8 C2 s. 422]].' },
      { t: 'Suprahepatik ve infrahepatik vena kavaya kros-klemp konması venöz dönüşü %50 kadar azaltabilir.', d: true,
        n: 'Doğru. VVB bu ön yük kaybını azaltmak için kullanılır [[K8 C2 s. 422]].' },
      { t: 'Reperfüzyonda beklenen potasyum artışına hazırlık döneminde hipokaleminin agresif tedavisinden kaçınılmalıdır.', d: true,
        n: 'Doğru. Reperfüzyon potasyumu aniden yükseltir; önceden agresif replasman hiperkalemi riskini artırır [[K8 C2 s. 421–422]].' }
    ]
  );

  VERI.sorular['kl39b-3'] = soru(
    3,
    'Karaciğer naklinde hemostaz ve transfüzyon hakkında aşağıdakilerden hangileri doğrudur?',
    'K8 C2 B60 · Hemostaz ve transfüzyon',
    [
      { t: 'Anhepatik evrede plazminojen aktivatör inhibitörünün üretilememesi fibrinolizin başlamasına yol açabilir.', d: true,
        n: 'Doğru. İnhibitör yokken doku plazminojen aktivatörü denetimsiz kalır [[K8 C2 s. 422]].' },
      { t: 'Sirozda protein C azalması, azalan prokoagülanları dengeleyerek trombin oluşumunun korunmasına katkıda bulunabilir.', d: true,
        n: 'Doğru. Bu denge nedeniyle PT ve PTT kanamayı iyi öngörmez [[K8 C2 s. 418]].' },
      { t: 'Trombositopenik alıcıda kanama olmasa da profilaktik trombosit transfüzyonu önerilir.', d: false,
        n: 'Yanlış. Profilaksi önerilmez; intraoperatif trombosit transfüzyonu akut akciğer hasarı, 1 yıllık greft yetmezliği ve mortalite artışıyla ilişkilidir [[K8 C2 s. 423]].' },
      { t: 'Fibrinoliz en ağır biçimde greft reperfüzyonundan sonra görülür.', d: true,
        n: 'Doğru. Greft endotel hücrelerinden doku plazminojen aktivatörü salınır ve düzeyi ani yükselir [[K8 C2 s. 423]].' },
      { t: 'Rekombinant aktive faktör VII pıhtılaşma testlerini iyileştirir, ancak karaciğer naklinde transfüzyon gereksinimini azalttığı gösterilmemiştir.', d: true,
        n: 'Doğru. Ayrıca arteriyel tromboembolik olay riskini artırır [[K8 C2 s. 422]].' }
    ]
  );
})();
