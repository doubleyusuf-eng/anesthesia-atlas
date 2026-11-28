(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.kl19a_havayolu = (el) => SEKIL.cizim(el, {
    baslik: 'Erişkin ve bebek üst hava yolunun sagittal anatomik karşılaştırması',
    giris: 'Sol kesitteki bebek ile sağ kesitteki erişkin üst hava yolu arasındaki anatomik farkları incelemek için numaralı noktalara dokunun [[K7 s. 1673–1674]].',
    gorunumler: [
      {
        ad: 'Bebek (sol) vs Erişkin (sağ)',
        resim: 'img/klinik/19a-havayolu.webp',
        en: 1024,
        boy: 765,
        noktalar: [
          { x: 425, y: 250, ad: 'Bebek: oransal olarak büyük baş', metin: 'Bebekte baş, erişkine göre oransal olarak daha büyüktür [[K7 s. 1673]].' },
          { x: 160, y: 325, ad: 'Bebek: dar nazal pasajlar (~5 aya zorunlu burun solunumu)', metin: 'Dar burun geçitleri nedeniyle yenidoğan ve küçük bebekler yaklaşık 5 aylık olana dek zorunlu burun solunumu yapar [[K7 s. 1670, 1673]].' },
          { x: 190, y: 405, ad: 'Bebek: oransal olarak büyük dil', metin: 'Bebekte dil, erişkine göre oransal olarak daha büyüktür [[K7 s. 1673]].' },
          { x: 245, y: 447, ad: 'Bebek: uzun epiglot', metin: 'Bebekte epiglot erişkine göre daha uzun; trakea ve boyun daha kısadır [[K7 s. 1673]].' },
          { x: 247, y: 492, ad: 'Bebek: yüksek anterior larinks (C4 düzeyi)', metin: 'Glottis bebekte C4 düzeyindeyken erişkinde C6 düzeyindedir; bu yüzden laringeal giriş daha yukarıda ve öndedir [[K7 s. 1673]].' },
          { x: 252, y: 540, ad: 'Bebek: en dar nokta = krikoid kıkırdak (<5 yaş)', metin: '5 yaşın altında hava yolunun en dar yeri subglottik krikoid halkadır; küçük çap nedeniyle 1 mm ödem bile akımı çok düşürür [[K7 s. 1673]].' },
          { x: 660, y: 395, ad: 'Erişkin: oransal olarak küçük dil', metin: 'Erişkinde dil oransal olarak daha küçük, burun geçitleri daha geniştir [[K7 s. 1673]].' },
          { x: 745, y: 500, ad: 'Erişkin: aşağı/posterior larinks (C6) ve glottis darlığı', metin: 'Erişkinde glottis C6 vertebra düzeyindedir ve hava yolunun en dar noktası ses telleri (glottis) açıklığıdır [[K7 s. 1673]].' },
          { x: 752, y: 650, ad: 'Erişkin: daha uzun trakea ve boyun', metin: 'Erişkinde trakea ve boyun daha uzun, trakea çapı daha geniştir; 1 mm mukoza ödemi kesit alanını bebektekinden daha az daraltır [[K7 s. 1673]].' }
        ]
      }
    ]
  });

  VIZ.kl19a_solunum_kardiyo = (el) => SEKIL.sahne(el, {
    baslik: 'Yenidoğan ve bebekte solunum mekaniği ile hız bağımlı kalp debisi',
    vb: [640, 250],
    vbDar: [360, 300],
    secenek: {
      id: 'sis',
      ad: 'Sistem',
      liste: [
        { d: 'sol', ad: 'Solunum & FRC' },
        { d: 'kard', ad: 'Kalp debisi & Hipovolemi' },
        { d: 'risk', ad: 'ÜSYE & Ekstübasyon' }
      ]
    },
    ciz: (S, t, p) => {
      const d = S.dar;
      if (p.sis === 'sol') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 82, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Düşük Akciğer / Yüksek Göğüs Duvarı Kompliyansı', 'Kıkırdak kaburga + tip I lif azlığı → inspiryumda çökme', 'Düşük FRC (apnede oksijen rezervi dar!)'], yc: 'b' }),
            S.kutu(14, 110, 332, 84, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Yüksek O2 Tüketimi: 6–8 mL/kg/dk (2× Erişkin)', 'Alveoller ~8 yaşta olgunlaşır (TV ve VD/kg sabit)', 'Sonuç: hızla atelektazi ve desatürasyon'], yc: 'b' }),
            S.kutu(14, 208, 332, 74, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Santral Yanıt Farkı', 'Hipoksi & hiperkapni solunumu deprese edebilir'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 286, 204, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Mekanik Dengesizlik & Düşük FRC', '• Az/küçük alveol → akciğer kompliyansı ↓', '• Kıkırdak kostalar → göğüs duvarı kompliyansı ↑', '• Tip I lif az → diyafram/interkostal çabuk yorulur', '• İnspiryumda çökme + ekspiryumda düşük FRC'], yc: 'b' }),
          S.kutu(334, 20, 286, 204, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Hızlı Hipoksemi & Uyarı Depresyonu', '• VO2: 6–8 mL/kg/dk (erişkin 3–4 mL/kg/dk)', '• Küçük FRC + yüksek VO2 = apnede hızla hipoksemi', '• Hipoksi ve hiperkapni bebekte solunumu', '  uyarmak yerine DEPRESE edebilir!'], yc: 'b' })
        ].join('');
      }
      if (p.sis === 'kard') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 82, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Sabit Atım Hacmi → Hız Bağımlı Kalp Debisi', 'Sert sol ventrikül · bazal KAH yüksek ama', 'vagal uyarı / hipoksi / aşırı doz → ani bradikardi!'], yc: 'b' }),
            S.kutu(14, 110, 332, 84, { renk: 'warn', dolgu: 'warn-soft', yazi: ['İmmatür Baroreseptör & Sempatik Yanıt', 'Eksojen katekolaminlere ve vazokonstriksiyona', 'künt yanıt; miyokard volatil/opioide duyarlı'], yc: 'b' }),
            S.kutu(14, 208, 332, 74, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Hipovoleminin Kritik İpucu', 'TAŞİKARDİ OLMADAN hipotansiyonla belirebilir!'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 286, 204, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Hız Bağımlı Kalp Debisi', '• Sert, kompliyansı düşük immatür sol ventrikül', '• Atım hacmi sabit → kalp debisi KAH’a bağımlı', '• Vagal uyarı, hipoksi veya yüksek anestezik →', '  bradikardi, hipotansiyon ve asistoli riski'], yc: 'b' }),
          S.kutu(334, 20, 286, 204, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Eksik Sempatik Kompansasyon', '• Baroreseptörler olgunlaşmamış; katekolamin yanıtı ↓', '• Volatiller ve opioid bradikardisine yüksek duyarlılık', '• Hipovolemide kompansatuvar vazokonstriksiyon ↓', '  → TAŞİKARDİSİZ hipotansiyon gelişebilir'], yc: 'b' })
        ].join('');
      }
      if (d) {
        return [
          S.kutu(14, 14, 332, 86, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Geçirilmiş Viral ÜSYE (Son 2–4 Hafta)', 'GA + ETT sonrasında hırıltı, laringospazm,', 'hipoksemi ve atelektazi riski belirgin artar'], yc: 'b' }),
          S.kutu(14, 114, 332, 86, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Güvenli Ekstübasyon Uçları', 'Ya TAM UYANIK ya da DERİN ANESTEZİ altında;', 'iki uç arasındaki yüzeyel dönem en tehlikelidir'], yc: 'b' }),
          S.kutu(14, 214, 332, 70, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Yaş–Risk İlişkisi', 'Risk yaşla ters orantılıdır (bebeklerde risk çok ↑)'], yc: 'k' })
        ].join('');
      }
      return [
        S.kutu(20, 20, 286, 204, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Son 2–4 Haftalık Viral Enfeksiyon', '• Genel anestezi + endotrakeal entübasyonda:', '  - Hırıltı (wheezing) ve laringospazm', '  - Hipoksemi ve atelektazi', '  komplikasyonları belirgin biçimde artar'], yc: 'b' }),
        S.kutu(334, 20, 286, 204, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Ekstübasyonda Laringospazm Önlemi', '• Her iki yöntemin savunucuları vardır:', '  (1) Tam UYANIK ekstübasyon', '  (2) DERİN anestezi altında ekstübasyon', '• Aradaki geçiş düzlemi en yüksek risktir!'], yc: 'b' })
      ].join('');
    },
    metin: (p) => {
      if (p.sis === 'sol') return 'Yenidoğanda düşük FRC ile <code>6–8 mL/kg/dk</code> O2 tüketimi birleştiğinden apne hızla hipoksemi oluşturur [[K7 s. 1670, 1673]].';
      if (p.sis === 'kard') return 'İmmatür ventrikül nedeniyle atım hacmi sabittir; hipovolemi taşikardi olmaksızın hipotansiyonla ortaya çıkabilir [[K7 s. 1675–1676]].';
      return 'Son 2–4 haftadaki viral enfeksiyon perioperatif hava yolu riskini artırır; laringospazmdan kaçınmak için ekstübasyon tam uyanık veya derin planda yapılır [[K7 s. 1671–1672]].';
    }
  });

  VIZ.kl19a_termo_renal = (el) => SEKIL.sahne(el, {
    baslik: 'Yenidoğan ısı kaybı, kahverengi yağ termogenezi, böbrek ve glukoz dengesi',
    vb: [640, 250],
    vbDar: [360, 300],
    secenek: {
      id: 'mod',
      ad: 'Fizyoloji',
      liste: [
        { d: 'isi', ad: 'Isı & Kahverengi yağ' },
        { d: 'bobrek', ad: 'Böbrek, sıvı & glukoz' }
      ]
    },
    ciz: (S, t, p) => {
      const d = S.dar;
      if (p.mod === 'isi') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 82, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Neden Hızla Isı Kaybederler?', 'Geniş yüzey alanı/kg + ince deri + az yağ deposu', 'Soğuk ameliyathane, soğuk sıvı, kuru gazlar, anestezi'], yc: 'b' }),
            S.kutu(14, 110, 332, 84, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Hafif Hipoterminin 5 Etkisi', 'Uyanma gecikmesi · aritmi · solunum depresyonu', 'PVR artışı ↑ · anestezik/gevşetici duyarlılığı ↑'], yc: 'b' }),
            S.kutu(14, 208, 332, 74, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Kahverengi Yağ & Sıcaklık İzlemi', 'Volatiller termogenezi bozar; MH/ateş de izlenmeli'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 286, 204, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Hipotermi Mekanizması & Termogenez', '• Yüzey alanı/kg büyük (metabolizma yüzeye bağlı)', '• İnce deri + az yağ + kuru gaz/oda sıcaklığı sıvı', '• Kahverengi yağ (titremesiz termogenez) prematüre', '  ve hasta bebekte kısıtlı; volatiller bunu inhibe eder'], yc: 'b' }),
          S.kutu(334, 20, 286, 204, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Hipotermi Sonuçları & MH Takibi', '• Gecikmiş uyanma ve solunum depresyonu', '• Kardiyak aritmiler ve PVR ARTIŞI', '• Anestezik ve kas gevşetici duyarlılığı ↑', '• Yüksek MH riski nedeniyle sürekli ısı izlemi şart'], yc: 'b' })
        ].join('');
      }
      if (d) {
        return [
          S.kutu(14, 14, 332, 88, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Renal İmmatürite (6 Ay – 2 Yaşta Olgunlaşır)', '↓ Cr klirensi · bozulmuş Na tutulumu, HCO3 geri emilimi,', 'glukoz atılımı, idrar seyreltme ve konsantrasyonu'], yc: 'b' }),
          S.kutu(14, 116, 332, 80, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Hata Marjı Dar: Sıvı Disiplini', 'Mikrodamla büret / programlı pompa + kısa ölü boşluk'], yc: 'b' }),
          S.kutu(14, 210, 332, 76, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Hipoglisemi Riski (Düşük Glikojen)', 'Prematüre · SGA · TPN alanlar · diyabetik anne bebeği'], yc: 'k' })
        ].join('');
      }
      return [
        S.kutu(20, 20, 286, 204, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Böbrek, GİS ve Sıvı Yönetimi', '• Böbrek işlevi 6 ayda yaklaşır (2 yaşa uzayabilir)', '• Prematürede Na, HCO3, glukoz ve konsantrasyon zayıf', '• GÖR olasılığı yüksek; karaciğer konjugasyonu immatür', '• Mikrodamla büret + düşük ölü boşluklu yıkama gerekir'], yc: 'b' }),
        S.kutu(334, 20, 286, 204, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Glukoz Homeostazı (Azalmış Glikojen)', 'Hipoglisemi açısından en yüksek risk grupları:', '• Prematüre yenidoğanlar', '• Gestasyon yaşına göre küçük (SGA) bebekler', '• TPN alanlar ve diyabetik anne bebekleri'], yc: 'b' })
      ].join('');
    },
    metin: (p) => {
      if (p.mod === 'isi') return 'Hafif hipotermi bile pulmoner vasküler direnci ve ilaç duyarlılığını artırır; MH riski nedeniyle sıcaklık sürekli izlenmelidir [[K7 s. 1671–1672, 1676–1677]].';
      return 'Böbrek olgunlaşması 6 ay–2 yaşta tamamlanır; küçük bebeklerde büret/pompa ve düşük ölü boşluklu hatlarla sıvı taşması önlenir [[K7 s. 1672, 1677]].';
    }
  });

  VIZ.kl19a_inh_iv = (el) => SEKIL.sahne(el, {
    baslik: 'Pediatrik farmakokinetik farklar: inhalasyon ve intravenöz ajanlar',
    vb: [640, 250],
    vbDar: [360, 300],
    secenek: {
      id: 'yol',
      ad: 'Kategori',
      liste: [
        { d: 'pk', ad: 'Kompartman & Protein' },
        { d: 'inh', ad: 'İnhalasyon & MAC' },
        { d: 'iv', ad: 'Propofol, Tiyopental, Opioid' }
      ]
    },
    ciz: (S, t, p) => {
      const d = S.dar;
      if (p.yol === 'pk') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 82, { renk: 'clin', dolgu: 'clin-soft', yazi: ['%70–%75 Toplam Vücut Suyu (Erişkin %50–60)', 'Suda çözünen ilaçlarda (NMB vb.) büyük Vd', '→ kilogram başına daha yüksek başlangıç dozu'], yc: 'b' }),
            S.kutu(14, 110, 332, 84, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Düşük Kas/Yağ + İmmatür Organlar', 'Lipofilik yeniden dağılım gecikir → süre ↑', '↓ GFH, ↓ hepatik akım (abdominal cerrahide ↓)'], yc: 'b' }),
            S.kutu(14, 208, 332, 74, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Azalmış Protein Bağlanması', 'Serbest bupivakain artışı → sistemik toksisite ↑!'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 286, 204, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Vücut Kompartmanları & Allometri', '• Toplam su: yenidoğan/bebek %70–75 (erişkin %50–60)', '• Suda çözünen ilaçlarda büyük Vd (kg başı doz ↑)', '• Küçük kas ve yağ kütlesi propofol/fentanil gibi', '  lipofilik ilaçların klinik süresini uzatır'], yc: 'b' }),
          S.kutu(334, 20, 286, 204, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Klirens ve Protein Bağlanması', '• ↓ GFH, immatür hepatik enzimler, ↓ hepatik akım', '  (karın cerrahisinde daha da azalır)', '• Lokal anestezik (bupivakain) ve antibiyotiklerin', '  proteine bağlanması ↓ → serbest toksisite riski ↑'], yc: 'b' })
        ].join('');
      }
      if (p.yol === 'inh') {
        if (d) {
          return [
            S.kutu(14, 14, 332, 82, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Hızlı FA/FI ve Hızlı İndüksiyon', 'Yüksek dakika vent./FRC + yüksek beyin kan akımı', '+ düşük kan/gaz katsayısı → aşırı doz riski ↑'], yc: 'b' }),
            S.kutu(14, 110, 332, 84, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Sevofluran Neden Tercih Edilir?', 'Yenidoğan–bebek arası MAC ARTIŞI YOK · yüksek TI', 'En az solunum depresyonu · az irritasyon · florür toks. yok'], yc: 'b' }),
            S.kutu(14, 208, 332, 74, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Uyanma Deliryumu Önlemi', 'Sevo/desfluran deliryumu → izoflurana geçilebilir'], yc: 'k' })
          ].join('');
        }
        return [
          S.kutu(20, 20, 286, 204, { renk: 'basic', dolgu: 'basic-soft', yazi: ['İnhalasyon Kinetiği & MAC Kuralları', '• Yüksek MV/FRC + beyin akımı + düşük kan/gaz →', '  hızlı FA/FI yükselmesi (aşırı doz riskine dikkat!)', '• Bebeklerde MAC > yenidoğan ve erişkin;', '  istisna: SEVOFLURAN (yenidoğan=bebek); N2O etkisi ↓'], yc: 'b' }),
          S.kutu(334, 20, 286, 204, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Sevofluran vs Halotan & Deliryum', '• Sevofluran: az aritmi/hipotansiyon/laringospazm,', '  en az solunum depresyonu → ilk tercih indüksiyon', '• Halotan katekolamine duyarlılaştırır', '• Sevo/desfluran uyanma ajitasyonunda idame izofluran'], yc: 'b' })
        ].join('');
      }
      if (d) {
        return [
          S.kutu(14, 14, 332, 86, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Propofol ve PRIS (YBÜ uzun sedasyon)', 'Çocukta geniş Vd + yüksek klirens (≤250 mcg/kg/dk)', 'YBÜ uzun sedasyonda PRIS (rabdomiyoliz, asidoz, MOF)!'], yc: 'b' }),
          S.kutu(14, 114, 332, 82, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Tiyopental Doz Farkı & Opioidler', 'Yenidoğan 3–4 mg/kg · Bebek 5–6 mg/kg', 'Morfin konjugasyonu ↓; remifentanil t1/2 benzer'], yc: 'b' }),
          S.kutu(14, 210, 332, 74, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Sedasyon Alternatifi', 'Midazolam klirensi yenidoğanda ↓; İN deksmedetomidin 1–2'], yc: 'k' })
        ].join('');
      }
      return [
        S.kutu(20, 20, 286, 204, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Propofol & Propofol İnfüzyon Sendromu', '• Bebek/çocuk: büyük Vd, kısa t1/2, yüksek klirens', '  → idamede 250 mcg/kg/dk’ya dek gerekebilir', '• YBÜ’de uzun süreli sedasyon önerilmez (PRIS):', '  rabdomiyoliz, metabolik asidoz, hepatomegali, MOF'], yc: 'b' }),
        S.kutu(334, 20, 286, 204, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Tiyopental, Opioidler & Deksmedetomidin', '• Tiyopental: yenidoğan 3–4 mg/kg vs bebek 5–6 mg/kg', '• Morfin tekrarında dikkat (konjugasyon/renal ↓);', '  CYP450 neonatal dönem sonunda olgunlaşır', '• Deksmedetomidin intranazal 1–2 mcg/kg (IV’siz çocuk)'], yc: 'b' })
      ].join('');
    },
    metin: (p) => {
      if (p.yol === 'pk') return 'Yenidoğanlarda %70–75 toplam su suda çözünen ilaçların Vd’sini büyütür; düşük protein bağlanması serbest bupivakain toksisitesini artırır [[K7 s. 1683]].';
      if (p.yol === 'inh') return 'Sevofluran yenidoğan–bebek arasında MAC artışı göstermeyen ve en az solunum depresyonu yapan ilk tercih inhalasyon ajanıdır [[K7 s. 1671, 1684–1685]].';
      return 'Propofol çocukta yüksek infüzyon hızı gerektirebilir; ancak YBÜ’de uzun süreli sedasyon PRIS ve mortaliteyle ilişkili olduğundan önerilmez [[K7 s. 1685]].';
    }
  });

  VIZ.kl19a_kasgevsetici = (el) => SEKIL.adim(el, {
    baslik: 'Pediatrik kas gevşeticiler: süksinilkolin kısıtlamaları ve rokuronyum seçimi',
    vb: [640, 230],
    vbDar: [360, 260],
    oto: false,
    adimlar: [
      {
        ad: '1. Hızlı etki & Vd farkı',
        metin: 'Kısa dolaşım süresiyle başlangıç %50’ye dek hızlıdır; bebekte büyük Vd nedeniyle IV süksinilkolin 2–3 mg/kg iken nondepolarizan dozu büyük çocuktan düşüktür [[K7 s. 1686–1687]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Başlangıç Hızı ve Süksinilkolin Dozu', 'Tüm gevşeticiler kısa dolaşımla %50’ye dek hızlı başlar', 'Bebek: 2–3 mg/kg · Büyük çocuk/erişkin: 1–1,5 mg/kg'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Yenidoğanda Nondepolarizan Dengesi', 'İmmatür NMJ (duyarlılık ↑?) vs Büyük ECF (kons. ↓)', 'Karaciğer bağımsız atrakuryum/sisatrakuryum güvenilir'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Hızlı Başlangıç ve Dağılım Hacmi', '• Tüm NMB’lerde başlangıç %50’ye kadar daha hızlı', '• Süksinilkolin: bebek 2–3 mg/kg (büyük Vd);', '  yüzey alanına göre hesaplanınca fark kaybolur', '• IM 4–6 mg/kg (+ atropin) veya intralingual 2 mg/kg'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'basic', dolgu: 'basic-soft', yazi: ['Karaciğer Etkisi (Yenidoğan)', '• Yenidoğanlarda rokuronyum, vekuronyum ve', '  pankuronyum hepatik immatüriteden dolayı uzar', '• Atrakuryum ve sisatrakuryum hepatik yıkıma', '  bağlı olmadığından kısa/orta etkiyi korur'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: '2. Süksinilkolin yasağı',
        metin: 'Aritmi, hiperkalemi, rabdomiyoliz, masseter spazmı ve MH riski yüzünden rutin çocuk entübasyonunda süksinilkolinden kaçınılır; ön atropin ≥0,1 mg verilir [[K7 s. 1671, 1687–1688]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Rutin Elektif Entübasyonda KULLANILMAZ!', 'Hiperkalemi · aritmi · rabdomiyoliz · MH · distrofide', 'kardiyak arrest gelişirse → DERHAL hiperkalemi tedavisi!'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Genel Kabul Gören İki IV Endikasyon', '1. "Dolu" mide RSI · 2. PBV’ye dirençli laringospazm', '(Öncesinde sinüs arrestini önlemek için ≥0,1 mg atropin!)'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'crit', dolgu: 'crit-soft', yazi: ['Çocuklarda Ağır Süksinilkolin Riskleri', '• Hiperkalemik arrest (derhal K+ düşürücü + KPB!)', '• Rabdomiyoliz, miyoglobinüri, masseter spazmı, MH', '• Müsküler distrofili skolyozda yüksek risk', '• Atropinsiz ilk dozda derin bradikardi/sinüs arresti'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'warn', dolgu: 'warn-soft', yazi: ['Zorunlu Önlem ve Kısıtlı Endikasyonlar', '• Öncesinde genellikle en az 0,1 mg atropin verilir', '• Rutin elektif paraliziden kaçınılır', '• Kabul gören IV endikasyonlar: dolu mide RSI', '  ve PBV’ye yanıt vermeyen laringospazm'], yc: 'b' })
          ].join('');
        }
      },
      {
        ad: '3. Rokuronyum & Dönüş',
        metin: 'Rokuronyum 0,6 mg/kg (RSI 0,9–1,2 mg/kg; IM 1,0–1,5 mg/kg) rutin tercihtir; blok PNS ile izlenir ve rokuronyum/vekuronyum için sugammadeks tercih edilir [[K7 s. 1688]].',
        ciz: (S) => {
          if (S.dar) {
            return [
              S.kutu(14, 18, 332, 108, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Rokuronyum (En Hızlı Nondepolarizan)', 'Rutin IV: 0,6 mg/kg · RSI: 0,9–1,2 mg/kg (≤90 dk)', 'IM çalışılmış tek ajan: 1,0–1,5 mg/kg (3–4 dk)'], yc: 'b' }),
              S.kutu(14, 140, 332, 100, { renk: 'clin', dolgu: 'clin-soft', yazi: ['Monitörizasyon ve Geri Döndürme', 'PNS izlemi şart · Sugammadeks (rok./vek. için tercih)', 'Neostigmin 0,03–0,07 mg/kg + antikolinerjik'], yc: 'b' })
            ].join('');
          }
          return [
            S.kutu(20, 24, 286, 182, { renk: 'ok', dolgu: 'ok-soft', yazi: ['Rokuronyum Doz Seçenekleri', '• Rutin entübasyon: 0,6 mg/kg IV (en hızlı onset)', '• Hızlı seri indüksiyon: 0,9–1,2 mg/kg IV', '  (90 dakikaya kadar süren blok sorun değilse)', '• İntramüsküler yol: 1,0–1,5 mg/kg IM (etki 3–4 dk)'], yc: 'b' }),
            S.kutu(334, 24, 286, 182, { renk: 'clin', dolgu: 'clin-soft', yazi: ['PNS İzlemi ve Antagonizma', '• Bireysel duyarlılık değişken: daima PNS kullan', '• Rokuronyum/vekuronyum için SUGAMMADEKS tercih', '• Eski: neostigmin (0,03–0,07 mg/kg) veya edrofonyum', '  (0,5–1 mg/kg) + glikopirolat 0,01 / atropin 0,01–0,02 mg/kg'], yc: 'b' })
          ].join('');
        }
      }
    ]
  });
})();
