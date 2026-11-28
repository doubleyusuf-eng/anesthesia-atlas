(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.kl18d_distosi = (el) => SEKIL.sahne(el, {
    baslik: 'Kord prolapsusu, disfonksiyonel eylem, makat ve omuz distosisi yönetimi',
    vb: [640, 250],
    vbDar: [360, 300],
    secenek: {
      id: 'olgu',
      ad: 'Olgu',
      liste: [
        { d: 'kord', ad: 'Kord prolapsusu' },
        { d: 'makat', ad: 'Makat & versiyon' },
        { d: 'omuz', ad: 'Omuz & çoğul gebelik' }
      ]
    },
    ciz: (S, t, p) => {
      const d = S.dar;
      if (p.olgu === 'kord') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 82, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Umbilikal Kord Prolapsusu (%0,2–0,6)', 'Ani fetal bradikardi / derin deselerasyon', 'Fetal asfiksi riski çok yüksektir'], yc: 'b' }),
            S.kutu(14, 110, 332, 86, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Yatkınlık ve Acil Manevra', 'Uzun kord · makat · düşük tartı · çoğul · AR', 'Dik Trendelenburg / diz-göğüs + elle itme'], yc: 'b' }),
            S.kutu(14, 210, 332, 74, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Doğum Kararı', 'Canlı fetüs → genel anestezi ile acil sezaryen'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 600, 60, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Umbilikal Kord Prolapsusu (%0,2–0,6): Tanı Fizik Muayeneyle Doğrulanır', 'Riskler: aşırı uzun kord, malprezentasyon (makat 10×), grand parite (>5), çoğul gebelik, amniyotomi'], yc: 'b' }),
          S.kutu(20, 100, 286, 124, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Doğuma Kadar Acil Dekompresyon', '• Hemen dik Trendelenburg veya diz-göğüs', '• Gelen fetal kısmın elle pelvise', '  yukarı itilerek kord basısının kesilmesi'], yc: 'b' }),
          S.kutu(334, 100, 286, 124, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Kesin Yönetim', '• Fetüs yaşayabilirse genel anestezi', '  altında acil sezaryen', '• Fetüs canlı değilse vajinal doğum'], yc: 'b' })
        ].join('');
      }
      if (p.olgu === 'makat') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 86, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Makat Gelişi (%3–4) ve ECV', '≥34 hf eksternal sefalik versiyon (%75 başarı)', '%2 lidokain+fentanil epidurali başarıyı artırır'], yc: 'b' }),
            S.kutu(14, 114, 332, 80, { renk: 'crit', dolgu: 'crit-soft', yazi: ['ECV Riski ve Baş Sıkışması', 'Dekolman / kord basısı → acil sezaryen!', 'Sezaryende baş sıkışırsa acil uterus gevşet'], yc: 'b' }),
            S.kutu(14, 208, 332, 76, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Acil Uterus Gevşemesi', 'Hızlı GA + volatil VEYA IV nitrogliserin 50–100 mcg'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 286, 204, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Makat (%3–4) ve Anormal Verteks', '• ECV (≥34 hf): epidural başarıyı artırır;', '  dekolman/kord basısı riski taşır', '• Yerleşmiş eylemde epidural ekstraksiyonu artırmaz', '• Yüz gelişi → sezaryen; OP → pelvik gevşeme'], yc: 'b' }),
          S.kutu(334, 20, 286, 204, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Uterus İçinde Fetal Baş Sıkışması', 'Rejyonal sezaryen sırasında bile baş sıkışabilir:', '• Hızlı endotrakeal GA + volatil ajan', '  VEYA', '• İntravenöz 50–100 mcg nitrogliserin'], yc: 'b' })
        ].join('');
      }
      if (d) {
        return [
          S.kutu(14, 14, 332, 86, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Omuz Distosisi (%0,2–2)', 'En güçlü risk: fetal makrozomi', 'Gecikme fetal asfiksi → gerekirse acil GA'], yc: 'b' }),
          S.kutu(14, 114, 332, 86, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Çoğul Gebelikler (~1/150 Doğum)', 'İkinci ikiz daha sık deprese ve asfiksi altında', 'Epidural 2. ikizin asit-baz durumunu iyileştirebilir'], yc: 'b' }),
          S.kutu(14, 214, 332, 70, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Hemodinamik Uyarı', 'Aortokaval bası hipotansiyonuna daha yatkın'], yc: 'k' })
        ].join('');
      }
      return [
        S.kutu(20, 20, 286, 204, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Omuz Distosisi (%0,2–2)', '• Simfizis pubis takılması, öngörülmesi güç', '• Başlıca risk faktörü fetal makrozomi', '• Manevralar yetmezse / kateter yoksa', '  asfiksi öncesi acil genel anestezi'], yc: 'b' }),
        S.kutu(334, 20, 286, 204, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Çoğul Gebelikler (1:150 Doğum)', '• Prematürite ve makat sık; 2. ikiz daha deprese', '• Epidural ikizler arası süreyi kısaltıp', '  2. ikizin asit-baz dengesini düzeltebilir', '• Aortokaval bası hipotansiyonu belirgin artar'], yc: 'b' })
      ].join('');
    },
    metin: (p) => {
      if (p.olgu === 'kord') return 'Kord prolapsusunda genel anesteziyle acil sezaryen yapılana dek dik Trendelenburg/diz-göğüs ve gelen kısmı elle itme uygulanır [[K7 s. 1635–1636]].';
      if (p.olgu === 'makat') return 'Rejyonal sezaryende fetal baş hapsolursa hızlı GA + volatil ajan veya <code>50–100 mcg IV nitrogliserin</code> verilir [[K7 s. 1637]].';
      return 'Çoğul gebeliklerde ikinci bebek daha yüksek asfiksi riskindedir ve gebe aortokaval hipotansiyona daha duyarlıdır [[K7 s. 1638]].';
    }
  });

  VIZ.kl18d_kanama = (el) => SEKIL.sahne(el, {
    baslik: 'Antepartum kanama üçlüsü: plasenta previa, abrupsiyo ve uterus rüptürü',
    vb: [640, 250],
    vbDar: [360, 300],
    secenek: {
      id: 'neden',
      ad: 'Tablo',
      liste: [
        { d: 'previa', ad: 'Plasenta previa' },
        { d: 'abrupsiyo', ad: 'Abrupsiyo plasenta' },
        { d: 'ruptur', ad: 'Uterus rüptürü' }
      ]
    },
    ciz: (S, t, p) => {
      const d = S.dar;
      if (p.neden === 'previa') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 82, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Plasenta Previa (~%0,5 Gebelik)', 'Klasik başvuru: AĞRISIZ vajinal kanama', 'Risk: önceki sezaryen/miyomektomi, multiparite'], yc: 'b' }),
            S.kutu(14, 110, 332, 84, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Aktif Kanama veya İnstabilite', '2 geniş damar yolu + hazır kan + acil GA sezaryen', 'Alt segment zayıf kasılır → doğum sonrası kanama'], yc: 'b' }),
            S.kutu(14, 208, 332, 74, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Stabil <37 Hafta', 'Hafif-orta kanamada yatak istirahati; >37 hf sezaryen'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 286, 204, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Klinik ve Risk Profili (%0,5)', '• Gelen kısmın önünde implantasyon', '• AĞRISIZ vajinal kanama (kendiliğinden durabilir)', '• Önceki sezaryen/miyomektomi riski artırır', '• Ön duvar yerleşimi sezaryende kanamayı artırır'], yc: 'b' }),
          S.kutu(334, 20, 286, 204, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Anestezik Hazırlık ve Yönetim', '• Aktif kanama/instabilite → acil GA sezaryen', '• En az 2 geniş IV kateter + crossmatch’li kan', '• Stabil <37 hf izlem; >37 hf elektif sezaryen', '• Alt segment zayıf kasıldığından PPH sürer'], yc: 'b' })
        ].join('');
      }
      if (p.neden === 'abrupsiyo') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 82, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Abrupsiyo Plasenta (%1–2 · %25 Ağır)', 'AĞRILI vajinal kanama + uterus hassasiyeti', 'Risk: HT, travma, kokain/alkol, kısa kord, EMR'], yc: 'b' }),
            S.kutu(14, 110, 332, 84, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Gizli Kanama ve DİK Riski', 'Fibrinojen: orta 150–250; fetal kayıpta <150 mg/dL', 'Plazminojen aktivasyonu + tromboplastin → DİK'], yc: 'b' }),
            S.kutu(14, 208, 332, 74, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Anestezi ve Transfüzyon', 'Aciliyet/stabilite/koagülopati belirler; masif kan hazırla'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 286, 204, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Abrupsiyo Klinik ve Koagülopati (%1–2)', '• AĞRILI kanama + palpasyonda uterus hassasiyeti', '• Gizli intrauterin kanama kaybı maskeleyebilir', '• Fibrinojen: orta 150–250; fetal ölümde <150 mg/dL', '• Trombosit, F V, F VIII ↓; fibrin yıkım ürünleri ↑'], yc: 'b' }),
          S.kutu(334, 20, 286, 204, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Anestezi Seçimi ve Resüsitasyon', '• Karar: aciliyet, stabilite, koagülopati varlığı', '• Ağır dekolman → acil sezaryen', '• Pıhtılaşma faktörü ve trombosit dâhil masif', '  transfüzyona önceden hazır olunmalıdır'], yc: 'b' })
        ].join('');
      }
      if (d) {
        return [
          S.kutu(14, 14, 332, 82, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Uterus Rüptürü (1:1000–3000)', 'Klasik VBAC skarı ayrışması · iyatrojenik · spontan', 'Oksitosin hipertonisi ve uzamış eylem'], yc: 'b' }),
          S.kutu(14, 110, 332, 84, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Klinik Uyarı (Epidural Altında Bile!)', 'Ani sürekli karın ağrısı + hipotansiyon + fetal distres', 'Uterus tonusu kaybı + karın içi gizli kanama'], yc: 'b' }),
          S.kutu(14, 208, 332, 74, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Acil Tedavi', 'Volüm resüsitasyonu + GA acil laparotomi / ligasyon'], yc: 'k' })
        ].join('');
      }
      return [
        S.kutu(20, 20, 286, 204, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Nedenler ve Tanı (1:1000–3000)', '• Önceki klasik skar (VBAC) / geniş miyomektomi', '• İyatrojenik (forseps) veya spontan uzamış eylem', '• Epidural varken bile ANİ sürekli karın ağrısı', '  ve hipotansiyon rüptürü haber verebilir'], yc: 'b' }),
        S.kutu(334, 20, 286, 204, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Acil Cerrahi ve Anestezi Yönetimi', '• Açık/gizli hemoraji + tonus kaybı + fetal distres', '• Agresif sıvı/kan resüsitasyonu', '• Genellikle genel anestezi altında acil laparotomi', '• İnternal iliyak ligasyon ± histerektomi'], yc: 'b' })
      ].join('');
    },
    metin: (p) => {
      if (p.neden === 'previa') return 'Plasenta previa ağrısız kanamayla gelir; alt segment zayıf kasıldığından doğum sonrasında da hemoraji sürebilir [[K7 s. 1638–1639]].';
      if (p.neden === 'abrupsiyo') return 'Abrupsiyoda gizli kanama kaybı hafife aldırabilir; özellikle fetal ölümde fibrinojen <code>&lt;150 mg/dL</code> düşerek DİK gelişir [[K7 s. 1639–1640]].';
      return 'Uterus rüptürü epidural analjeziye rağmen ani sürekli karın ağrısı ve hipotansiyonla ortaya çıkabilir [[K7 s. 1640]].';
    }
  });

  VIZ.kl18d_preterm = (el) => SEKIL.adim(el, {
    baslik: 'PROM, koryoamniyonit ve preterm doğum anestezik yönetimi',
    vb: [640, 230],
    vbDar: [360, 260],
    oto: false,
    adimlar: [
      {
        ad: '1. PROM yaklaşımı',
        metin: 'Nitrazin kâğıdı alkali amniyotik sıvıda (pH >7,1) turuncudan maviye döner; >34 haftada doğum, <34 haftada antibiyotik + tokolitik + 2 doz steroid verilir [[K7 s. 1640–1641]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'clin', dolgu: 'clin-soft', yazi: ['PROM (%10 Tüm / %35 Preterm Doğum)', 'Nitrazin testi: pH >7,1 → turuncu → mavi', '%90 olguda 24 saat içinde spontan eylem başlar'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Gebelik Haftasına Göre Karar', '>34 hf: genellikle doğum endikedir', '<34 hf: antibiyotik + tokolitik + 2 doz steroid'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'clin', dolgu: 'clin-soft', yazi: ['PROM Tanı ve Sıklık (%10)', '• Nitrazin pH >7,1 (normal vajinal pH <6)', '• %90 hastada 24 saatte spontan eylem', '• Uzamış PROM koryoamniyonit, dekolman', '  ve postpartum endometriti artırır'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Enfeksiyon vs Prematürite Dengesi', '• >34. hafta: genellikle doğum endikasyonu', '• <34. hafta: bekle-gör yönetimi:', '  profilaktik antibiyotik + tokolitikler', '  + akciğer olgunlaşması için 2 doz steroid'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: '2. Koryoamniyonit',
        metin: 'Ateş (>38°C), taşikardi, uterus hassasiyeti ve CRP >2 mg/dL ile tanınır; açık septisemi, koagülopati yoksa antibiyotik sonrası rejyonal blok güvenle sunulabilir [[K7 s. 1641]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Koryoamniyonit (%1–2 Gebelik)', 'Ateş >38°C · maternal/fetal taşikardi · hassasiyet', 'CRP >2 mg/dL (lökosit eylemde zaten ~15 000/μL)'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Rejyonal Anestezi Kararı', 'Açık sepsis, trombositopeni/koagülopati yoksa', 'antibiyotik almış hastaya rejyonal sunulabilir'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Klinik ve Laboratuvar (%1–2)', '• Ateş >38°C, uterus hassasiyeti, pürülan sıvı', '• Normal doğumda WBC ~15 000/μL yükselir', '• CRP >2 mg/dL ve amniyosentez Gram boyama', '• Maternal PPH/sepsis, fetal asidoz riski'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Nöroaksiyel Güvenlik (Menenjit Riski?)', '• Menenjit/epidural apse riski çok düşüktür', '• Açık septisemi, trombositopeni veya', '  koagülopati yoksa antibiyotik tedavisi sonrası', '  çoğu klinisyen rejyonal anestezi uygular'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: '3. Preterm ve tokoliz',
        metin: '<35 haftada betametazon için doğumu 48 saat ertelemede %75 başarılı olan terbutalin veya MgSO4 kullanılır; >32 hf indometazin fetal duktal konstriksiyon yapar [[K7 s. 1642–1643]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Preterm Doğum (20–37 Hf · %8 ABD)', 'Sürfaktan >35 hf · <30 hf/<1500 g risk çok yüksek', 'FLM olgunluğu tek başına doğum gerekçesi değildir'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Tokolitik Ajanlar (%75 48 Sa Geciktirir)', 'Terbutalin (β2/β1) · MgSO4 (6 g + 2–4 g/sa)', 'Nifedipin · İndometazin (>32 hf duktus daralması)'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Preterm Yenidoğan Riskleri', '• <35 hf RDS (sürfaktan yetersizliği)', '• Güncel rehber: olgun FLM tek başına doğum', '  gerekçesi değildir; zayıf kranyum = İKK riski', '• Doğum öncesi neonatal resüsitasyon hazır olmalı'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Tokolitik Yan Etkiler ve Anestezi', '• Terbutalin: taşikardi, K+ düşüşü, pulmoner ödem', '• MgSO4: vazodilatasyon + gevşetici potansiyalizasyonu', '• Ketamin, efedrin ve izofluran dikkatli kullanılır', '• Kalıntı tokoliz doğum sonrası atoni yapabilir'], yc: 'b' })
          ].join('');
        }
      }
    ]
  });

  VIZ.kl18d_mgso4 = (el) => SEKIL.sahne(el, {
    baslik: 'Preeklampsi/HELLP kriterleri, magnezyum toksisitesi ve anestezi yönetimi',
    vb: [640, 255],
    vbDar: [360, 305],
    secenek: {
      id: 'konu',
      ad: 'Başlık',
      liste: [
        { d: 'agir', ad: 'Ağır kriter & HELLP' },
        { d: 'mg', ad: 'MgSO4 & Kalsiyum' },
        { d: 'anestezi', ad: 'Anestezi seçimi' }
      ]
    },
    ciz: (S, t, p) => {
      const d = S.dar;
      if (p.konu === 'agir') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 84, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Patofizyoloji: Plasental Vasküler Disfonksiyon', 'TXA2 ↑, endotelin-1 ↑ · PGI2 ↓, NO ↓', 'Endotel hasarı, vazokonstriksiyon, ↓ plasental perfüzyon'], yc: 'b' }),
            S.kutu(14, 112, 332, 92, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Ağır Preeklampsi Kriterleri (>160/110)', 'Trombosit <100 000 · Proteinüri >5 g/gün · Oligüri', 'KCFT ↑ · Cr >1,1 mg/dL · Pulmoner ödem · Baş ağrısı'], yc: 'b' }),
            S.kutu(14, 218, 332, 72, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Maternal Ölüm Nedenleri', 'İnme · Pulmoner ödem · Karaciğer nekrozu/rüptürü'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 286, 210, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Tanı ve Patofizyoloji (%7–10 Gebelik)', '• >20. hf ≥4 sa arayla >140/90 mm Hg', '• Proteinüri (>300 mg/gün) %75’te var, şart değil', '• Plasental prostaglandin dengesizliği:', '  TXA2 + Endotelin-1 ↑ ; PGI2 + NO ↓'], yc: 'b' }),
          S.kutu(334, 20, 286, 210, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Ağır Preeklampsi ve HELLP', '• KB >160/110 · Trombosit <100 000/μL', '• Proteinüri >5 g/gün · KCFT ↑ · Cr >1,1 mg/dL', '• Oligüri · Pulmoner ödem · Görme/baş ağrısı', '• Nöbet = Eklampsi; HELLP’de KC rüptürü riski'], yc: 'b' })
        ].join('');
      }
      if (p.konu === 'mg') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 82, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Standart MgSO4 Profilaksi Şeması', '4 g IV yükleme ardından 1–3 g/saat IV infüzyon', 'Terapötik serum düzeyi: 4–6 mEq/L'], yc: 'b' }),
            S.kutu(14, 110, 332, 88, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Magnezyum Toksisitesi Bulguları', 'Hiporefleksi · Aşırı sedasyon · Bulanık görme', 'Solunum bozukluğu · Kardiyak depresyon'], yc: 'b' }),
            S.kutu(14, 212, 332, 76, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Antidot ve Kas Gevşetici', 'IV Kalsiyum glukonat (10 dk’da 1 g) + NMB ↓'], yc: 'b' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 286, 210, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Tedavi ve Magnezyum Şeması', '• Antihipertansif: labetalol 5–10 mg / hidralazin 5 mg IV', '• MgSO4: 4 g yükleme + 1–3 g/saat IV', '• Terapötik hedef düzey: 4–6 mEq/L', '• ≤33 hf kortikosteroid; kesin tedavi DOĞUMDUR'], yc: 'b' }),
          S.kutu(334, 20, 286, 210, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Magnezyum Toksisitesi & Antidot', '• Hiporefleksi, sedasyon, bulanık görme', '• Solunum depresyonu ve kardiyak depresyon', '• Tedavi: IV Kalsiyum glukonat (10 dk’da 1 g)', '• NMB dozu azaltılır ve PNS ile titre edilir'], yc: 'b' })
        ].join('');
      }
      if (d) {
        return [
          S.kutu(14, 14, 332, 88, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Doğumda İlk Tercih: Sürekli Epidural', 'Katekolamin ↓ → uteroplasental perfüzyon %75 ↑', 'Üst hava yolu ödeminde başarısız entübasyondan korur'], yc: 'b' }),
          S.kutu(14, 116, 332, 86, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Trombosit Eşiği ve Sezaryende Spinal', 'Genel eşik ≥100 000 (stabil + normal TEG’de ≥50 000)', 'Vazopresöre aşırı duyarlılık! Spinal uygun seçenektir'], yc: 'b' }),
          S.kutu(14, 216, 332, 72, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Genel Anestezide Hipertansif Yanıt', 'İntraarteriyel izlem · labetalol 5–10 mg / nikardipin'], yc: 'k' })
        ].join('');
      }
      return [
        S.kutu(20, 20, 286, 210, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Nöroaksiyel Anestezi ve Plt Eşiği', '• Doğumda ilk tercih sürekli epidural (ödemli', '  hava yolunda GA riskini önler; perfüzyon %75 ↑)', '• Trombosit <100 000 kaçın (stabil + normal TEG 50 000)', '• Spinal daha ağır hipotansiyon yapmaz: uygundur'], yc: 'b' }),
        S.kutu(334, 20, 286, 210, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Hemodinamik ve GA Yönetimi', '• Epinefrin test dozu tartışmalı; vazopresör dozu ↓', '• Ağır HT/pulmoner ödem/oligüride A-line & CVP', '• GA entübasyon yanıtı: labetalol 5–10 mg IV,', '  kısa süreli nikardipin veya klevidipin'], yc: 'b' })
      ].join('');
    },
    metin: (p) => {
      if (p.konu === 'agir') return 'Ağır preeklampsi maternal ölümlerin %7’sine neden olur ya da katkıda bulunur; ölümler genellikle inme, pulmoner ödem ve karaciğer nekrozu/rüptüründendir [[K7 s. 1644]].';
      if (p.konu === 'mg') return 'Magnezyum sülfatın terapötik düzeyi <code>4–6 mEq/L</code>’dir; toksisite gelişirse <code>10 dakikada 1 g IV kalsiyum glukonat</code> uygulanır [[K7 s. 1646–1647]].';
      return 'Preeklamptik gebeler vazopresörlere çok duyarlı olduğundan küçük dozlar kullanılmalıdır; spinal anestezi de sezaryende makul bir seçenektir [[K7 s. 1646–1647]].';
    }
  });

  VIZ.kl18d_kalp_afe = (el) => SEKIL.sahne(el, {
    baslik: 'Gebelikte kalp hastalığı grupları ve amniyotik sıvı embolisi (AFE)',
    vb: [640, 250],
    vbDar: [360, 300],
    secenek: {
      id: 'tablo',
      ad: 'Durum',
      liste: [
        { d: 'kalp', ad: 'Kalp hastalığı (%2 gebe)' },
        { d: 'afe_tani', ad: 'AFE triadı ve tanı' },
        { d: 'afe_res', ad: 'AFE resüsitasyonu' }
      ]
    },
    ciz: (S, t, p) => {
      const d = S.dar;
      if (p.tablo === 'kalp') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 128, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Grup 1: SVR Azalmasından Yarar Görenler', 'Mitral/aort yetersizliği · KKY · L→R şantlar', 'Nöroaksiyel sempatektomi önyük/artyükü düşürür', 'Aşırı sıvı yüklemesinden kaçınılır'], yc: 'b' }),
            S.kutu(14, 158, 332, 126, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Grup 2: SVR Düşüşünü Tolere Edemeyenler', 'Aort darlığı · R→L/çift yönlü şant · Primer PHT', 'Önyük/artyük düşüşü kötü tolere edilir → intraspinal', 'opioid, sistemik ajan, pudendal veya GA'], yc: 'b' })
          ].join('');
        }
        return [
          S.kutu(20, 24, 286, 200, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Grup 1: Nöroaksiyel Sempatektomi Yararlı', '• Mitral yetersizlik ve aort yetersizliği', '• Kronik kalp yetersizliği ve L→R şantlar', '• Spinal/epidural önyük ile artyükü azaltır,', '  akciğer konjesyonunu giderir; aşırı sıvı verilmez'], yc: 'b' }),
          S.kutu(334, 24, 286, 200, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Grup 2: ↓ SVR ve Önyükten Zarar Görenler', '• Aort stenozu ve primer pulmoner hipertansiyon', '• Sağdan sola veya iki yönlü şantlı lezyonlar', '• Yönetim: saf intraspinal opioidler, sistemik', '  analjezi, pudendal blok veya gerekirse GA'], yc: 'b' })
        ].join('');
      }
      if (p.tablo === 'afe_tani') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 82, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Amniyotik Sıvı Embolisi (1:20 000 Doğum)', 'Mortalite %86’ya çıkabilir (>%50 ilk 1 saatte)', 'Diğer adı: Gebeliğin anafilaktoid sendromu'], yc: 'b' }),
            S.kutu(14, 110, 332, 86, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Üç Temel Patofizyolojik Bileşen', '1. Akut pulmoner emboli (mekanik + mediyatör)', '2. DİK (yaygın kanama) · 3. Uterus atonisi'], yc: 'b' }),
            S.kutu(14, 210, 332, 74, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Klinik ve Ayırıcı Tanı', 'Ani takipne, siyanoz, şok, nöbet, sol ventrikül yetm.'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 600, 60, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Amniyotik Sıvı Embolisi (1:20 000 · İlk Saatte >%50 Mortalite)', 'Fetal artıklar + prostaglandin/lökotrienler uteroplasental yırtıklardan dolaşıma geçer'], yc: 'b' }),
          S.kutu(20, 100, 286, 126, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Üçlü Patofizyolojik Triad', '1. Akut pulmoner emboli & kardiyojenik/', '   nonkardiyojenik pulmoner ödem (LV ↓)', '2. Dissemine intravasküler koagülasyon (DİK)', '3. Uterus atonisi'], yc: 'b' }),
          S.kutu(334, 100, 286, 126, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Tanısal Ayırım ve İpuçları', '• Ani solunum sıkıntısı + dolaşım kollapsı = AFE!', '• Kesin tanı: otopside/CVK aspiratında fetal eleman', '• PTE, hava embolisi, sepsis ve toksemi', '  hemorajisini taklit edebilir'], yc: 'b' })
        ].join('');
      }
      if (d) {
        return [
          S.kutu(14, 14, 332, 82, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Doğum Öncesi Arrestte Kritik Müdahale', 'Kapalı göğüs basısı gebe uterusta yetersiz kalır', 'Derhal acil sezaryenle bebek doğurtulmalıdır'], yc: 'b' }),
          S.kutu(14, 110, 332, 86, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Resüsitasyon Sonrası Destek', 'Mekanik ventilasyon · sıvı · inotroplar', 'İnvaziv hemodinamik izlem kılavuzluğunda'], yc: 'b' }),
          S.kutu(14, 210, 332, 74, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Kanama ve Atoni Tedavisi', 'Oksitosin, metilergonovin, PGF2α + DİK replasmanı'], yc: 'k' })
        ].join('');
      }
      return [
        S.kutu(20, 20, 286, 204, { renk: 'crit', dolgu: 'crit-soft', yazi: ['KPR ve Acil Doğum Zamanlaması', '• Supinde aortokaval bası KPR’yi bozar;', '  yan yatışta bası etkinliği azalır', '• Bu nedenle arrestte hızlı doğurtma', '  maternal/fetal sonucu iyileştirir → acil sezaryen'], yc: 'b' }),
        S.kutu(334, 20, 286, 204, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Çok Yönlü Yoğun Bakım Desteği', '• Mekanik ventilasyon, sıvı ve inotroplar', '  (invaziv monitörizasyon eşliğinde)', '• Atoni: oksitosin, metilergonovin, PGF2α', '• DİK: lab rehberliğinde trombosit ve faktörler'], yc: 'b' })
      ].join('');
    },
    metin: (p) => {
      if (p.tablo === 'kalp') return 'Kapak yetersizlikleri ve L→R şantlar nöroaksiyel SVR düşüşünden yararlanırken aort darlığı ve PHT’de önyük ya da artyük düşüşü kötü tolere edilir [[K7 s. 1648]].';
      if (p.tablo === 'afe_tani') return 'AFE’de ani takipne, siyanoz, şok ve kanamayla akut PE, DİK ve uterus atonisi birlikte gelişir [[K7 s. 1648–1649]].';
      return 'Fetus doğurtulmadan oluşan AFE arrestinde göğüs kompresyonu aortokaval bası yüzünden sınırlıdır; derhal acil sezaryen uygulanmalıdır [[K7 s. 1649]].';
    }
  });

  VIZ.kl18d_pph = (el) => SEKIL.adim(el, {
    baslik: 'Postpartum kanama (>500 mL): etiyoloji, anestezi seçimi ve uterotonikler',
    vb: [640, 230],
    vbDar: [360, 260],
    oto: false,
    adimlar: [
      {
        ad: '1. Tanı ve nedenler',
        metin: '>500 mL kan kaybı gebelerin %4’üne kadarında görülür; başlıca nedenler uterus atonisi (aşırı gerilme/tokolitik), retansiyone plasenta, laserasyon ve inversiyondur [[K7 s. 1649]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Postpartum Kanama (>500 mL · %4 Sıklık)', 'Risk: uzamış 3. evre, preeklampsi, çoğul, forseps', 'En sık neden: uterus atonisi (aşırı gerilme)'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Diğer Başlıca PPH Nedenleri', '• Retansiyone plasenta · Obstetrik laserasyonlar', '• Uterus inversiyonu · Koagülopati · Önceki tokoliz'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Tanı Eşiği ve Risk Faktörleri', '• Kan kaybı >500 mL (gelişmekte olan ülkelerde', '  maternal ölümlerin önde gelen nedeni)', '• Uzamış 3. evre, preeklampsi, çoğul gebelik,', '  forseps doğumu riski belirgin artırır'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Etiyoloji Spektrumu', '• Uterus atonisi (aşırı gerilme, önceki tokoliz)', '• Retansiyone plasenta ve uterus inversiyonu', '• Servikal/vajinal/perineal laserasyonlar', '• Daha seyrek: pıhtılaşma bozukluğu'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: '2. Anestezi & erişim',
        metin: 'Belirgin hipovolemide yeni spinal/epidural indüksiyonundan kaçınılır; retansiyone plasenta, inversiyon veya büyük laserasyon onarımı genellikle genel anestezi gerektirir [[K7 s. 1650]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Hafif Muayene ve Onarım', 'Perineal yırtık: lokal infiltrasyon / pudendal blok', 'Mevcut kateter + opioid / N2O desteği'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Ciddi Kanamada Kesin Kural', 'Belirgin hipovolemide SPİNAL/EPİDURAL BAŞLATMA', 'Retansiyone plasenta/inversiyon/büyük yırtık → GA'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Damar Yolu ve Muayene Analjezisi', '• Geniş IV erişim ve sıvı/kan resüsitasyonu', '• Önceki epidural/spinal kalıntısı muayeneye yarar', '  (opioid ve/veya N2O ile desteklenebilir)', '• Perine yırtığı: lokal veya pudendal blok'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Ne Zaman Genel Anestezi?', '• Belirgin hipovolemide YENİ nöroaksiyel YASAK', '• Retansiyone plasentanın elle çıkarılması', '• İnverte uterusun yerine yerleştirilmesi', '• Büyük vajinal/servikal laserasyon onarımı'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: '3. Uterotonik & cerrahi',
        metin: 'Oksitosin (0,3–1 IU + 5–10 IU/sa), metilergonovin ve 0,25 mg IM PGF2α uygulanır; erken internal iliak arter ligasyonu veya embolizasyonu histerektomiden koruyabilir [[K7 s. 1650]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Uterus Atonisi İlaç Basamakları', '1. Oksitosin: 0,3–1 IU (1 dk) + 5–10 IU/sa IV', '2. Metilergonovin 0,2 mg · 3. PGF2α 0,25 mg IM'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Dirençli Hemorajide Girişim', 'Acil laparotomi + erken internal iliak (hipogastrik)', 'arter ligasyonu/embolizasyonu veya histerektomi'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Uterotonik Rejimi', '• Oksitosin: 1 dk’da 0,3–1 IU IV + 5–10 IU/sa', '• Metilergonovin: 100 mL SF’de 0,2 mg (10 dk IV)*', '• 15-metil PGF2α (karboprost): 0,25 mg IM', '*IV yol için Atlas notuna bakın'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Cerrahi ve Radyolojik Kontrol', '• Nadir refrakter olgularda acil laparotomi', '• İnternal iliak (hipogastrik) arterlerin erken', '  ligasyonu veya embolizasyonu histerektomiyi', '  önleyip kan kaybını azaltabilir'], yc: 'b' })
          ].join('');
        }
      }
    ]
  });
})();
