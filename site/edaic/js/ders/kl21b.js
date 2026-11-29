(function () {
  'use strict';
  const VIZ = window.VIZ;

  function kutuBlok(S, x, y, w, baslik, satirlar, o = {}) {
    const h = 30 + 18 * satirlar.length;
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'clin-soft', renk: o.renk || 'clin' });
    s += S.t(x + 12, y + 21, baslik, { c: 'b', renk: o.baslikRenk || (o.renk === 'line' ? 'ink' : o.renk) || 'clin' });
    satirlar.forEach((l, j) => { s += S.t(x + 12, y + 43 + 18 * j, l); });
    return { s, h };
  }

  /* ---------- 1) NORA ilkeleri, risk kategorileri ve ASA standartları ---------- */
  const ST_SEC = {
    genel: {
      ad: 'NORA ve Closed Claims',
      metin: 'NORA hastaları sıklıkla en ağır yatan hastalardır; ASA Closed Claims verilerinde NORA davalarında yaralanma ağırlığı ameliyathaneden yüksektir, yarısından fazlasında temel teknik monitörize anestezi bakımıdır ve endoskopide yetersiz oksijenasyon/ventilasyon öne çıkar. [[K7 s. 1772–1773]]'
    },
    hasta: {
      ad: 'Hastaya ait faktörler',
      metin: 'Hastaya ait risk değerlendirmesi komorbiditeleri, hava yolu değerlendirmesini, açlık durumunu ve monitörizasyonu kapsar. [[K7 s. 1773]]'
    },
    ortam: {
      ad: 'Ortam ve ASA standartları',
      metin: 'Ortamla ilgili konular anestezi ekipmanı, acil durum ekipmanı, manyetik alan ve radyasyon tehlikeleridir; ASA kılavuzuna göre NORA’daki bakım standardı ameliyathanedekiyle aynıdır. [[K7 s. 1772–1773]]'
    },
    islem: {
      ad: 'İşleme ilişkin özellikler',
      metin: 'İşleme ilişkin değerlendirmede süre, rahatsızlık düzeyi, hasta pozisyonu ve cerrahi destek ele alınır; yabancı ve dar alanlar önceden planlama gerektirir. [[K7 s. 1772–1773]]'
    }
  };
  function standartCiz(S, t, p) {
    const W = S.w, dar = S.dar, sel = p.k;
    let s = '';
    const ucler = [
      ['hasta', 'Hastaya ait faktörler', ['Komorbidite · Hava yolu', 'Açlık durumu · Monitörizasyon'], 'basic'],
      ['ortam', 'Ortamla ilgili konular', ['Anestezi ve acil ekipmanı', 'Manyetik alan · Radyasyon'], 'warn'],
      ['islem', 'İşleme ilişkin özellikler', ['Süre · Rahatsızlık düzeyi', 'Pozisyon · Cerrahi destek'], 'clin']
    ];
    if (sel === 'genel') {
      const cw = dar ? W - 20 : 196, x0 = 10;
      ucler.forEach(([id, ad, sat, col], idx) => {
        const bx = dar ? x0 : 10 + idx * 212, by = dar ? 12 + idx * 66 : 16;
        s += kutuBlok(S, bx, by, cw, ad, sat, { dolgu: col + '-soft', renk: col }).s;
      });
      const yB = dar ? 220 : 104, hB = dar ? 132 : 122;
      s += kutuBlok(S, 10, yB, W - 20, 'ASA Closed Claims & Temel Kural', [
        dar ? 'NORA davalarında yaralanma daha ağır' : 'NORA davalarında yaralanma ağırlığı ameliyathaneden yüksektir',
        dar ? 'Davaların >%50’sinde temel teknik: MAC' : 'İncelenen davaların yarısından fazlasında temel teknik MAC',
        dar ? 'Sık neden: endoskopide yetersiz O₂/ventilasyon' : 'Birçok dava endoskopide yetersiz oksijenasyon/ventilasyona bağlı',
        dar ? 'Bakım standardı ameliyathaneyle aynı' : 'ASA: Bakım standardı her yerde ameliyathanedekiyle aynıdır'
      ], { dolgu: 'crit-soft', renk: 'crit' }).s;
      if (!dar) void hB;
    } else {
      const idx = ucler.findIndex((u) => u[0] === sel);
      const [, ad, sat, col] = ucler[idx];
      s += kutuBlok(S, 10, 14, W - 20, ad, sat, { dolgu: col + '-soft', renk: col }).s;
      const maddeler = sel === 'hasta'
        ? (dar
          ? ['En ağır yatan hastalar (ASC/muayenehaneden farklı)', 'Kısıtlı erişim öncesi hava yolu ve açlık kontrolü', 'Monitörizasyon işlem ve komorbiditeye göre']
          : ['En ağır yatan hastalar sık görülür (ASC/muayenehaneden farklı)', 'Kısıtlı erişim öncesi ayrıntılı hava yolu ve açlık kontrolü', 'Gerekli monitörizasyon işlem ve komorbiditeye göre seçilir'])
        : sel === 'ortam'
          ? (dar
            ? ['Yedekli O₂ · aspirasyon · atık gaz uzaklaştırma', 'Bataryalı aydınlatma · güvenli priz · iletişim', 'Acil müdahale arabası · defibrilatör · yeterli alan']
            : ['Yedekli O₂ kaynağı · aspirasyon · atık gaz uzaklaştırma', 'Batarya yedekli aydınlatma · güvenli priz · iki yönlü iletişim', 'Acil müdahale arabası · defibrilatör · yeterli çalışma alanı'])
          : (dar
            ? ['Kısıtlı çalışma alanı ve hastaya sınırlı erişim', 'Ekibin anestezi gereğini (“biraz propofol”) bilmemesi', 'Acil durumda yardımcı personel eğitim eksikliği']
            : ['Kısıtlı çalışma alanı ve hastaya uzak/sınırlı erişim', 'İşlem ekibinin anestezi gereksinimini (“biraz propofol”) bilmemesi', 'Acil durumda yardım edecek personelin eğitim eksikliği']);
      s += kutuBlok(S, 10, 96, W - 20, 'Klinik ve güvenlik vurguları', maddeler, { dolgu: 'accent-soft', renk: 'accent' }).s;
      s += S.kutu(10, dar ? 210 : 196, W - 20, 46, { yazi: dar ? ['Uzak birimler için ön planlama +', 'ayrılmış zaman dilimi gerekir'] : 'Uzak birimler için önceden planlama + ayrılmış zaman dilimi', dolgu: 'paper', renk: 'line' });
    }
    return s;
  }
  VIZ.kl21b_standart = (el) => SEKIL.sahne(el, {
    baslik: 'NORA risk kategorileri ve ASA standartları', vb: [640, 260], vbDar: [380, 370],
    secenek: { id: 'k', ad: 'Odak', liste: Object.keys(ST_SEC).map((d) => ({ d, ad: ST_SEC[d].ad })) },
    ciz: standartCiz,
    metin: (p) => ST_SEC[p.k].metin
  });

  /* ---------- 2) Sedasyon derinliği sürekliliği ---------- */
  const SED_ADIM = [
    {
      ad: 'Minimal', col: 'ok',
      yanit: 'Sözel uyarıya normal yanıt',
      hava: 'Etkilenmez', vent: 'Etkilenmez', kv: 'Etkilenmez',
      not: ['Hava yolu, ventilasyon ve dolaşım', 'etkilenmez.'],
      metin: 'Minimal sedasyonda hasta sözel uyarıya normal yanıt verir; hava yolu, spontan ventilasyon ve kardiyovasküler işlev etkilenmez. [[K7 s. 1774]]'
    },
    {
      ad: 'Orta', col: 'basic',
      yanit: 'Sözel/dokunsal uyarıya amaçlı yanıt',
      hava: 'Müdahale gerekmez', vent: 'Yeterli', kv: 'Genellikle korunur',
      not: ['ABD’de işlemlerin ≈%40’ında sedasyon', 'anestezi dışı personelce verilir.'],
      metin: 'Orta sedasyonda sözel veya dokunsal uyarıya amaçlı yanıt alınır; hava yolu müdahalesi gerekmez, spontan ventilasyon yeterlidir ve kardiyovasküler işlev genellikle korunur. [[K7 s. 1773–1774]]'
    },
    {
      ad: 'Derin', col: 'warn',
      yanit: 'Tekrarlanan/ağrılı uyarıda amaçlı yanıt',
      hava: 'Müdahale gerekebilir', vent: 'Yetersiz olabilir', kv: 'Genellikle korunur',
      not: ['Kurtarma: benzodiazepin/opioid geri çevirme', '+ balon/maske + yardımcı hava yolu.'],
      metin: 'Derin sedasyonda amaçlı yanıt yalnız tekrarlanan veya ağrılı uyarıya verilir; hava yolu müdahalesi gerekebilir ve spontan ventilasyon yetersiz olabilir. Sedasyon uygulayıcıları hastayı derinleşme hâlinde kurtarabilmelidir. [[K7 s. 1774]]'
    },
    {
      ad: 'Genel anestezi', col: 'crit',
      yanit: 'Ağrılı uyarıyla uyandırılamaz',
      hava: 'Sıklıkla müdahale gerekir', vent: 'Sıklıkla yetersizdir', kv: 'Bozulabilir',
      not: ['Anestezi kurtarma ekibinin zamanında', 'ulaşması politika gereğidir.'],
      metin: 'Genel anestezide hasta ağrılı uyarıyla dahi uyandırılamaz; hava yoluna sıklıkla müdahale gerekir, spontan ventilasyon sıklıkla yetersizdir ve kardiyovasküler işlev bozulabilir. [[K7 s. 1774]]'
    }
  ];
  function sedOrtak(S, ak) {
    const W = S.w, dar = S.dar, n = SED_ADIM.length;
    const w = dar ? (W - 28) / 2 : (W - 50) / n;
    let s = '';
    SED_ADIM.forEach((a, k) => {
      const on = k === ak;
      const x = dar ? 10 + (k % 2) * (w + 8) : 10 + k * (w + 10);
      const y = dar ? 10 + Math.floor(k / 2) * 42 : 12;
      s += S.kutu(x, y, w, 34, { yazi: a.ad, dolgu: on ? a.col + '-soft' : 'paper', renk: on ? a.col : 'line', w: on ? 2.4 : 1.4 });
      if (!dar && k < n - 1) s += S.ok([[x + w + 1, y + 17], [x + w + 9, y + 17]], { renk: 'muted' });
    });
    return s;
  }
  function sedCiz(S, i) {
    const a = SED_ADIM[i], W = S.w, dar = S.dar, y0 = dar ? 102 : 62;
    const oz = [
      ['Yanıt verme', a.yanit],
      ['Hava yolu', a.hava],
      ['Spontan ventilasyon', a.vent],
      ['Kardiyovasküler işlev', a.kv]
    ];
    let s = '';
    const cw = dar ? W - 20 : (W - 30) / 2;
    oz.forEach(([k, v], idx) => {
      const bx = dar ? 10 : 10 + (idx % 2) * (cw + 10);
      const by = dar ? y0 + idx * 48 : y0 + Math.floor(idx / 2) * 62;
      s += S.kutu(bx, by, cw, dar ? 42 : 54, { dolgu: a.col + '-soft', renk: a.col });
      s += S.t(bx + 10, by + 18, k, { c: 'k b', renk: a.col });
      s += S.t(bx + 10, by + (dar ? 34 : 39), v, { c: dar ? 'k' : undefined });
    });
    const ny = dar ? y0 + 4 * 48 + 4 : y0 + 132;
    s += S.kutu(10, ny, W - 20, 48, { yazi: dar ? a.not : a.not.join(' '), dolgu: 'accent-soft', renk: 'accent' });
    return s;
  }
  VIZ.kl21b_sedasyon = (el) => SEKIL.adim(el, {
    baslik: 'Sedasyon derinliği sürekliliği ve kurtarma eşiği', vb: [640, 260], vbDar: [380, 355], oto: false,
    ortak: (S, i) => sedOrtak(S, i),
    adimlar: SED_ADIM.map((a, i) => ({ ad: a.ad, metin: a.metin, ciz: (S) => sedCiz(S, i) }))
  });

  /* ---------- 3) Birimlere göre NORA stratejisi ---------- */
  const BIRIM = {
    gi: {
      ad: 'GI endoskopi', col: 'warn',
      hasta: ['Rutin taramadan fulminan kolanjit, sepsis,', 'Gİ kanama veya obstrüksiyona uzanır'],
      tehlike: ['Closed Claims: endoskopide yetersiz O₂/ventilasyon', 'önemli yaralanma nedenidir'],
      plan: ['Mevcut hastalık, komorbiditeler ve işlem türü', 'sedasyon/GA ve monitörizasyonu belirler'],
      metin: 'GI endoskopide sağlıklı tarama hastaları kadar fulminan kolanjit, sepsis, kanama veya obstrüksiyonlu hastalar da bulunur; teknik ve monitörizasyonu komorbiditeler ile işlem belirler. [[K7 s. 1773]][[K7 s. 1776]]'
    },
    kat: {
      ad: 'Kateter / TAVR', col: 'basic',
      hasta: ['Kardiyologlar rutin sedasyon verir; morbid obezitede', 'yetkin anestezi uygulayıcısı gerekir'],
      tehlike: ['Aortik stentte GA gerekebilir; hibrit odalar', 'açık ve kateter temelli onarımı birleştirir'],
      plan: ['TAVR giderek daha çok lokal + sedasyonla yapılır;', 'kurumsal protokol ve hasta belirler'],
      metin: 'Kardiyak kateterizasyonda önemli komorbiditeler anestezi varlığını, aortik stentler genel anesteziyi gerektirebilir; TAVR’da lokal anestezi + sedasyon artmaktadır ve hibrit odalar açık/kateter onarımına olanak tanır. [[K7 s. 1776–1777]]'
    },
    ep: {
      ad: 'EP ve ICD testi', col: 'crit',
      hasta: ['Ablasyon hastalarında kalp yetersizliği olabilir;', 'perioperatif hemodinamik güçlük yaratabilir'],
      tehlike: ['Ani hipotansiyon, kateter perforasyonuna bağlı', 'perikardiyal tamponad habercisi olabilir'],
      plan: ['Ablasyonda ajanlar ritim indüklenebilirliğini etkiler;', 'ICD testinde (VF şoku) daha derin sedasyon gerekir'],
      metin: 'EP ablasyonunda ani hipotansiyon kateter perforasyonuna bağlı perikardiyal tamponadı düşündürür; anestezikler ritim indüklenebilirliğini etkiler. ICD testinde VF indüklenip şok verildiğinden (korkutucu ve çok rahatsız edici) daha derin sedasyon gerekir. [[K7 s. 1777]]'
    },
    kv: {
      ad: 'Kardiyoversiyon / TEE', col: 'clin',
      hasta: ['Atriyal fibrilasyonlu hastalarda genellikle', 'eşlik eden kalp hastalığı bulunur'],
      tehlike: ['İşlem öncesi sol atriyal apendikste pıhtıyı', 'dışlamak için sıklıkla TEE yapılır'],
      plan: ['Kardiyoversiyon ve önündeki TEE için', 'kısa süreli İV anestezikler/sedasyon uygulanır'],
      metin: 'Atriyal fibrilasyonda kardiyoversiyon için kısa süreli İV anestezikler verilir; genellikle öncesinde sol atriyal apendiks pıhtısını dışlamak için TEE yapılır ve sedasyon sağlanabilir. [[K7 s. 1777]]'
    },
    ekt: {
      ad: 'EKT', col: 'accent',
      hasta: ['Psikiyatri ünitesinde ayrı odada veya PACU gibi', 'monitörize bir alanda uygulanır'],
      tehlike: ['Psikotrop ilaçlarla etkileşimler ve', 'tekrarlayan anestezi uygulamaları risk taşır'],
      plan: ['Komorbiditeler ve anestezik ajanların', 'EKT kalitesi üzerindeki etkisi birlikte gözetilir'],
      metin: 'EKT anestezisinde hasta komorbiditeleri, psikotrop ilaç etkileşimleri, tekrarlayan uygulamalar ve anestezik ajanların EKT kalitesi üzerindeki etkisi dikkate alınmalıdır. [[K7 s. 1778]]'
    },
    ybu: {
      ad: 'YBÜ yatak başı', col: 'ok',
      hasta: ['Ameliyathaneye nakli tolere edemeyen kritik hasta:', 'trakeostomi, endoskopi, eksplorasyon'],
      tehlike: ['Yatak başı trakeostomide yeni tüpten ETCO₂', 'ölçülmeden ETT geri çekilmemelidir'],
      plan: ['Genellikle YBÜ ventilatörü ve monitörleri ile', 'İV ajanlar + kas gevşeticiler kullanılır'],
      metin: 'YBÜ’de yatak başı trakeostomi, acil göğüs/karın eksplorasyonu ve endoskopide genellikle YBÜ ventilatörü ile İV ajan + kas gevşetici kullanılır; yeni trakeostomi tüpünden ETCO₂ görülmeden ETT çekilmez. [[K7 s. 1778]]'
    }
  };
  function birimCiz(S, t, p) {
    const b = BIRIM[p.b], W = S.w, dar = S.dar;
    let s = '';
    const k1 = kutuBlok(S, 10, 12, W - 20, 'Hasta profili · ' + b.ad, b.hasta, { dolgu: 'paper', renk: 'line' });
    const k2 = kutuBlok(S, 10, 12 + k1.h + 10, W - 20, 'Başlıca tuzak ve dikkat noktası', b.tehlike, { dolgu: b.col + '-soft', renk: b.col });
    const k3 = kutuBlok(S, 10, 12 + k1.h + k2.h + 20, W - 20, 'Anestezi ve monitörizasyon yaklaşımı', b.plan, { dolgu: 'accent-soft', renk: 'accent' });
    s += k1.s + k2.s + k3.s;
    const ny = 12 + k1.h + k2.h + k3.h + 30;
    s += S.kutu(10, ny, W - 20, 44, { yazi: dar ? ['İşlem sonrası: güvenli nakil veya', 'anestezi sonrası bakım koordinasyonu'] : 'İşlem sonrası: güvenli nakil veya anestezi sonrası bakım koordinasyonu', dolgu: 'clin-soft', renk: 'clin' });
    return s;
  }
  VIZ.kl21b_birimler = (el) => SEKIL.sahne(el, {
    baslik: 'Özel NORA birimlerinde klinik risk ve yönetim', vb: [640, 290], vbDar: [380, 296],
    secenek: { id: 'b', ad: 'Birim', liste: Object.keys(BIRIM).map((d) => ({ d, ad: BIRIM[d].ad })) },
    ciz: birimCiz,
    metin: (p) => BIRIM[p.b].metin
  });

  /* ---------- 4) MRG ünitesi kat planı (SEKIL.cizim) ---------- */
  VIZ.kl21b_mrg = (el) => SEKIL.cizim(el, {
    baslik: 'MRG ünitesinde ardışık güvenlik alanları ve donanım yerleşimi',
    giris: 'Şematik çizim. Numaralı odalara ve donanıma dokunarak MRG ve NORA güvenlik ilkelerini inceleyin; mıknatıs ve quench fiziği için Fizik 25 dersine bakın. [[K7 s. 1772–1773]][[K7 s. 1778]]',
    gorunumler: [{
      ad: 'Kuşbakışı plan',
      resim: 'img/klinik/21b-mrg-zon.webp',
      en: 1024,
      boy: 577,
      noktalar: [
        { x: 192, y: 295, ad: 'Dış karşılama ve genel erişim alanı', metin: 'Uzak birimler genellikle anestezi hizmeti öngörülmeden tasarlandığından ön planlama, ayrılmış zaman dilimi ve iki yönlü iletişim gerektirir. [[K7 s. 1772–1773]]' },
        { x: 342, y: 240, ad: 'Tarama öncesi hasta hazırlık odası', metin: 'Çocuklar ve klostrofobi, gelişimsel engel veya düz yatamama/hareketsiz kalamama durumları olan erişkinlerde derin sedasyon ya da genel anestezi (entübasyon/supraglottik hava yolu) planlanır; implant varlığı sorgulanır. [[K7 s. 1777–1778]]' },
        { x: 501, y: 158, ad: 'Acil müdahale arabası ve defibrilatör', metin: 'ASA standartlarına göre NORA alanlarında acil müdahale arabası, defibrilatör ve acil ilaçlar hazır bulunmalı; ferromanyetik parçalar mıknatıs alanına sokulmamalıdır. [[K7 s. 1773]][[K7 s. 1778]]' },
        { x: 622, y: 263, ad: 'Kontrol ve monitörizasyon odası', metin: 'Yeterli monitörizasyon ekipmanı, güvenli elektrik prizleri, yedekli aydınlatma ve çalışma alanı sağlanmalıdır; tüm donanım manyetik alan güvenliğiyle uyumlu düzenlenir. [[K7 s. 1773]][[K7 s. 1778]]' },
        { x: 777, y: 277, ad: 'MRG tarama odası ve mıknatıs tüneli', metin: 'Tüm ferromanyetik malzemeler mıknatıs alanından uzak tutulmalı (örneğin oksijen tüplerinin tarayıcıya fırlamasını önleyen politikalar); hastada kalp pili, vasküler klips, ICD veya infüzyon pompası gibi etkileşebilecek implantlar bulunmamalıdır. [[K7 s. 1778]]' },
        { x: 939, y: 314, ad: 'Mıknatısla uyumlu anestezi ve oksijen donanımı', metin: 'Kullanılan mıknatısla uyumlu anestezi ekipmanı, aspirasyon, atık gaz uzaklaştırma ve yedeği bulunan güvenilir oksijen kaynağı gereklidir. [[K7 s. 1773]][[K7 s. 1778]]' },
        { x: 805, y: 113, ad: 'Kriyojenik tahliye ve tesis güvenliği', metin: 'Manyetik alan tehlikeleri ile geçerli tesis ve güvenlik kurallarına uyum sağlanmalıdır; süperiletken mıknatıs ve quench fiziği için Fizik 25 dersine bakın. [[K7 s. 1773]]' }
      ]
    }]
  });

  /* ---------- 5) Radyoloji ünitesinde TIPS ve olgu akışı ---------- */
  const TIPS_ADIM = [
    {
      ad: '1. Şant anatomisi',
      metin: 'TIPS’te genellikle internal juguler venden ilerletilen kateterle portal ven ile hepatik ven arasına genişleyebilir stent yerleştirilerek portal akım İVK’ya yönlendirilir ve portal hipertansiyon azaltılır. [[K7 s. 1779]]',
      ciz: (S) => {
        const W = S.w, dar = S.dar;
        let s = '';
        s += S.kutu(10, 14, W - 20, 46, { yazi: dar ? ['İnternal juguler ven → Karaciğer →', 'Portal ven ↔ Stent ↔ Hepatik ven → İVK'] : 'İnternal juguler ven → Karaciğer → Portal ven ↔ Stent ↔ Hepatik ven → İVK', dolgu: 'basic-soft', renk: 'basic' });
        const cw = dar ? W - 20 : (W - 30) / 2;
        s += kutuBlok(S, 10, 72, cw, 'Endikasyonlar (7)', ['Dirençli varis kanaması · Dirençli asit', 'Hepatik hidrotoraks · Budd–Chiari', 'Hepatorenal / hepatopulmoner · Nakle köprü'], { dolgu: 'ok-soft', renk: 'ok' }).s;
        s += kutuBlok(S, dar ? 10 : 20 + cw, dar ? 166 : 72, cw, 'Kontrendikasyonlar (7)', ['Primer varis profilaksisi · KKY · Ciddi PHT/TY', 'Ciddi KC yetersizliği · HCC · Aktif enfeksiyon', 'Şiddetli koagülopati veya trombositopeni'], { dolgu: 'crit-soft', renk: 'crit' }).s;
        return s;
      }
    },
    {
      ad: '2. Preop & İndüksiyon',
      metin: 'Uzun hareketsizlik, aspirasyon/özofagus varis kanaması riski ve komorbiditeler nedeniyle entübasyonlu genel anestezi tercih edilir; olguda etomidat, fentanil ve süksinilkolinle hızlı seri indüksiyon yapılmıştır. [[K7 s. 1778–1780]]',
      ciz: (S) => {
        const W = S.w, dar = S.dar, cw = dar ? W - 20 : (W - 30) / 2;
        let s = '';
        s += kutuBlok(S, 10, 14, cw, 'Preoperatif kaygılar', ['Aspirasyon ve Gİ kanama · Hipovolemi', 'Asite bağlı ↓ FRC · Plevral efüzyon', 'Koagülopati · Trombositopeni · Ensefalopati'], { dolgu: 'warn-soft', renk: 'warn' }).s;
        s += kutuBlok(S, dar ? 10 : 20 + cw, dar ? 112 : 14, cw, 'Olguda indüksiyon (RSI)', ['58 y, dekompanse siroz, dirençli asit', 'Etomidat + fentanil + süksinilkolin', 'Atravmatik entübasyon ile güvence'], { dolgu: 'accent-soft', renk: 'accent' }).s;
        return s;
      }
    },
    {
      ad: '3. İntraoperatif izlem',
      metin: 'İntraoperatif yönetimde genellikle arteriyel kateterle dikkatli hemodinamik monitörizasyon, sık kan gazı, elektrolit ve koagülasyon ölçümü ile karaciğer yetersizliğine bağlı değişmiş ilaç farmakokinetiği gözetilir. [[K7 s. 1780]]',
      ciz: (S) => {
        const W = S.w, dar = S.dar;
        return [
          kutuBlok(S, 10, 14, W - 20, 'İntraoperatif yönetim ilkeleri', [
            'Arteriyel kateter ile yakın hemodinamik izlem',
            dar ? 'Sık kan gazı, elektrolit ve koagülasyon ölçümü' : 'Kan gazları, elektrolitler ve koagülasyon parametrelerinin sık ölçümü',
            dar ? 'KC yetersizliğinde değişmiş ilaç farmakokinetiği' : 'Karaciğer yetersizliğine bağlı değişmiş anestezik farmakokinetiği'
          ], { dolgu: 'clin-soft', renk: 'clin' }).s,
          S.kutu(10, 122, W - 20, 48, { yazi: dar ? ['Büyük hacimli asit boşalması', 'hemodinamiyi etkiler (adım 4)'] : 'Büyük hacimli asit boşalması hemodinamiyi etkiler (adım 4)', dolgu: 'paper', renk: 'line' })
        ].join('');
      }
    },
    {
      ad: '4. Parasentez & Albümin',
      metin: 'İşlem öncesi 8 L asit boşaltılması gibi büyük hacimli parasentez renin–anjiyotensin eksenini belirgin aktive edip sirotik arteriyoler vazodilatasyonu artırarak parasentezin indüklediği dolaşım bozukluğuna (PICD) yol açabilir; albümin bu etkiyi azaltabilir. [[K7 s. 1780]]',
      ciz: (S) => {
        const W = S.w, dar = S.dar;
        let s = S.kutu(10, 14, W - 20, 38, { yazi: '8 L asit boşaltılması → Büyük hacimli parasentez', dolgu: 'warn-soft', renk: 'warn' });
        const cw = dar ? W - 20 : (W - 30) / 2;
        s += kutuBlok(S, 10, 66, cw, 'PICD mekanizması', ['Renin–anjiyotensin ekseninde belirgin aktivasyon', 'Sirotik arteriyoler vazodilatasyonun artması'], { dolgu: 'crit-soft', renk: 'crit' }).s;
        s += kutuBlok(S, dar ? 10 : 20 + cw, dar ? 148 : 66, cw, 'Hemodinamik denge', ['Albümin uygulanması büyük hacimli parasentezin', 'hemodinamik etkilerini azaltabilir'], { dolgu: 'ok-soft', renk: 'ok' }).s;
        return s;
      }
    }
  ];
  VIZ.kl21b_tips = (el) => SEKIL.adim(el, {
    baslik: 'TIPS işlemi ve 8 L parasentez olgu yönetimi', vb: [640, 260], vbDar: [380, 320], oto: false,
    adimlar: TIPS_ADIM
  });
})();
