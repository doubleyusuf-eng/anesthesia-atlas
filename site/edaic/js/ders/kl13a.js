(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* Ortak kutu ve madde listesi yardımcısı; yüksekliği döndürür */
  function blok(S, x, y, w, baslik, satirlar, o = {}) {
    const lh = o.lh || 19;
    const h = 34 + lh * satirlar.length;
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'clin-soft', renk: o.renk || 'clin', r: 10 });
    s += S.t(x + 12, y + 22, baslik, { c: 'b', renk: o.baslikRenk || 'ink' });
    satirlar.forEach((satir, j) => {
      s += S.t(x + 12, y + 44 + lh * j, satir, { c: 'k', renk: o.yaziRenk || 'ink' });
    });
    return { s, h };
  }

  /* ---------- 1) Karaciğer rezervi ve perioperatif dekompansasyon ---------- */
  const REZ_AD = ['Sessiz rezerv', 'Perioperatif yük', 'Dekompansasyon'];
  const REZ_METIN = [
    'Karaciğerin belirgin fonksiyonel rezervi vardır; yaygın hasar gelişene dek klinik belirtiler sıklıkla gizli kalır ve bazı otopsi serilerinde siroz insidansı %5’e kadar ulaşır. [[K7 s. 1367–1368]]',
    'Karaciğer hastalığı olan hastaların %10’u yaşamlarının son 2 yılı içinde cerrahi işlem geçirir; bu dönemdeki girişimler gizli rezerv kaybını ortaya çıkarabilir. [[K7 s. 1367–1368]]',
    'Hepatik rezervi azalmış hastalar ameliyathaneye geldiğinde anestezi ve cerrahi işlemin etkileri hepatik dekompansasyonu ve belirgin karaciğer yetmezliğini tetikleyebilir. [[K7 s. 1368]]'
  ];

  function rezOrtak(S, ak) {
    const W = S.w, dar = S.dar;
    const bw = dar ? W - 24 : 186, bh = 40;
    let s = '';
    REZ_AD.forEach((ad, k) => {
      const on = k === ak;
      const x = dar ? 12 : 12 + k * 215;
      const y = dar ? 10 + k * 52 : 14;
      s += S.kutu(x, y, bw, bh, {
        yazi: `${k + 1}. ${ad}`,
        dolgu: on ? 'accent-soft' : 'paper',
        renk: on ? 'accent' : 'line',
        w: on ? 2.4 : 1.5
      });
      if (!dar && k < 2) {
        s += S.ok([[x + bw + 3, y + bh / 2], [x + bw + 25, y + bh / 2]], { renk: 'muted' });
      }
      if (dar && k < 2) {
        s += S.ok([[W / 2, y + bh + 1], [W / 2, y + bh + 11]], { renk: 'muted' });
      }
    });
    return s;
  }

  function rezDetay(S, i) {
    const W = S.w, dar = S.dar, y0 = dar ? 174 : 74, x = 12, w = W - 24;
    if (i === 0) {
      let s = S.kutu(x, y0, w, 134, { dolgu: 'paper', renk: 'line' });
      s += S.t(x + 14, y0 + 24, 'Fonksiyonel rezerv ve geç belirti', { c: 'b' });
      s += S.kutu(x + 14, y0 + 40, w - 28, 28, { dolgu: 'paper', renk: 'line', r: 6 });
      s += S.kutu(x + 14, y0 + 40, (w - 28) * 0.85, 28, {
        dolgu: 'ok-soft', renk: 'ok', r: 6,
        yazi: dar ? 'Geniş hepatik rezerv' : 'Geniş fonksiyonel rezerv'
      });
      s += S.t(x + 14, y0 + 90, '• Belirgin bulgular yaygın hasara dek gizlidir.', { c: 'k' });
      s += S.t(x + 14, y0 + 112, '• Otopsi serilerinde siroz insidansı %5’e ulaşır.', { c: 'k' });
      return s;
    }
    if (i === 1) {
      return blok(S, x, y0, w, 'Cerrahi yük ve zamanlama', [
        '• Hastaların %10’u son 2 yılda cerrahi geçirir.',
        '• Prevalans ve 4.–5. dekat erkek mortalitesi artıyor.',
        '• Anestezi ve cerrahi stresi rezervi zorlar.'
      ], { dolgu: 'warn-soft', renk: 'warn' }).s;
    }
    const cw = dar ? w : (w - 16) / 2;
    let s = blok(S, x, y0, cw, 'Tetikleyici stresörler', [
      '• Anestezi etkileri',
      '• Cerrahi işlem yükü',
      '• Azalmış başlangıç rezervi'
    ], { dolgu: 'basic-soft', renk: 'basic' }).s;
    s += blok(S, dar ? x : x + cw + 16, dar ? y0 + 104 : y0, cw, 'Klinik sonuç', [
      '• Hepatik dekompansasyon',
      '• Belirgin karaciğer yetmezliği'
    ], { dolgu: 'crit-soft', renk: 'crit' }).s;
    return s;
  }

  VIZ.kl13a_rezerv = (el) => SEKIL.adim(el, {
    baslik: 'Karaciğer rezervi ve perioperatif dekompansasyon',
    vb: [640, 230],
    vbDar: [360, 395],
    oto: false,
    ortak: (S, i) => rezOrtak(S, i),
    adimlar: REZ_AD.map((ad, i) => ({ ad, metin: REZ_METIN[i], ciz: (S) => rezDetay(S, i) }))
  });

  /* ---------- 2) Karaciğer hastalığında koagülasyon dengesi ---------- */
  const KOAG_SEC = [
    { d: 'denge', ad: 'Dengelenmiş hemostaz' },
    { d: 'trombosit', ad: 'Trombosit ve vWF' },
    { d: 'fibrinoliz', ad: 'Hiperfibrinoliz / TEG' },
    { d: 'karar', ad: 'INR 3 paradoksu' }
  ];
  const KOAG_METIN = {
    denge: 'Kronik karaciğer hastalığında prokoagülan faktörler azalıp PT ve INR uzarken protein C, antitrombin ve doku faktörü yolu inhibitörü de azalır; bu denge endotel trombomodulini varlığında trombin üretimi ölçülerek doğrulanabilir. [[K7 s. 1368]]',
    trombosit: 'Yeterli trombin üretimi için işlevsel trombosit gerekir; trombosit >40.000/μL ise ağır sirozda bile koagülasyon normal olabilir ve artmış vWF daha düşük sayılarda bile pıhtılaşmayı destekleyebilir. [[K7 s. 1368]]',
    fibrinoliz: 'Sirozlu hastalarda tipik olarak hiperfibrinoliz bulunur, ancak tek tek laboratuvar testleri gerçeği yansıtmaz; TEG, ROTEM ve Sonoclot genel koagülasyon durumunu en iyi gösterir. [[K7 s. 1368–1369]]',
    karar: 'Bazı sirozlu hastalarda INR 3 ve trombosit 40.000/μL iken bile hiperkoagülan durum bulunabilir; koagülopati uygun değerlendirilmeden VTE profilaksisi kesilmemeli veya TDP verilmemelidir. [[K7 s. 1369]]'
  };

  function koagCiz(S, t, p) {
    const W = S.w, dar = S.dar, k = p.k;
    let s = '';
    if (k === 'denge') {
      const cw = dar ? W - 24 : 276;
      const y1 = 16, y2 = dar ? 132 : 16;
      const x1 = 12, x2 = dar ? 12 : W - cw - 12;
      s += blok(S, x1, y1, cw, 'Prokoagülan azalması', [
        '• Faktör sentezi bozulur',
        '• PT ve INR uzar',
        '• INR varfarin için tasarlanmıştır'
      ], { dolgu: 'warn-soft', renk: 'warn' }).s;
      s += blok(S, x2, y2, cw, 'Antikoagülan azalması', [
        '• Protein C ve antitrombin ↓',
        '• Doku faktörü yolu inhibitörü ↓',
        '• Uzamış PT etkisini dengeleyebilir'
      ], { dolgu: 'basic-soft', renk: 'basic' }).s;
      const by = dar ? 250 : 142;
      s += S.kutu(12, by, W - 24, 54, {
        dolgu: 'ok-soft', renk: 'ok',
        yazi: dar ? ['Denge: trombomodulin varlığında', 'trombin üretimiyle doğrulanabilir'] : 'Denge, trombomodulin varlığında trombin üretimi ölçülerek doğrulanabilir'
      });
      if (!dar) s += S.cizgi([[cw + 18, 66], [x2 - 6, 66]], { renk: 'accent', w: 3 }) + S.rozet(W / 2, 66, 'Denge', { dolgu: 'accent-soft', renk: 'accent' });
      return s;
    }
    if (k === 'trombosit') {
      const by = 16;
      s += blok(S, 12, by, W - 24, 'Trombosit eşiği ve vWF telafisi', [
        '• Trombosit >40.000/μL → koagülasyon normal olabilir',
        '• Artmış vWF trombositleri aktive eder',
        '• Daha düşük sayılarda bile pıhtılaşma sürebilir'
      ], { dolgu: 'clin-soft', renk: 'clin' }).s;
      const ky = by + 114;
      s += blok(S, 12, ky, W - 24, 'Aşırı kanamanın başlıca nedenleri', [
        '• Trombositopeni · endotel disfonksiyonu',
        '• Portal HT · böbrek yetmezliği · sepsis',
        '• Fibrinolitik sistem dengesizliği'
      ], { dolgu: 'crit-soft', renk: 'crit' }).s;
      return s;
    }
    if (k === 'fibrinoliz') {
      const cw = dar ? W - 24 : 188, y0 = 16;
      const testler = [
        ['TEG', 'Tromboelastografi', 'Küresel koagülasyon'],
        ['ROTEM', 'Tromboelastometri', 'Anlık küresel profil'],
        ['Sonoclot', 'Viskoelastik analiz', 'Hasta başı genel durum']
      ];
      testler.forEach(([ad, alt, not], j) => {
        const x = dar ? 12 : 12 + j * 214;
        const y = dar ? y0 + j * 74 : y0;
        s += S.kutu(x, y, cw, dar ? 64 : 104, { dolgu: 'accent-soft', renk: 'accent' });
        s += S.t(x + 12, y + 24, ad, { c: 'b', renk: 'accent' });
        s += S.t(x + 12, y + 44, alt, { c: 'k' });
        if (!dar) s += S.t(x + 12, y + 72, not, { c: 'k m' });
      });
      const uy = dar ? 250 : 144;
      s += S.kutu(12, uy, W - 24, 56, {
        dolgu: 'warn-soft', renk: 'warn',
        yazi: dar ? ['Sirozda hiperfibrinoliz tipiktir;', 'tekil testler gerçeği yansıtmaz'] : 'Sirozda hiperfibrinoliz tipiktir; tekil laboratuvar testleri gerçeği yansıtmaz'
      });
      return s;
    }
    s += S.rozet(W / 2, 28, 'INR = 3  ve  Trombosit = 40.000/μL', { dolgu: 'warn-soft', renk: 'warn' });
    s += S.kutu(12, 54, W - 24, 56, {
      dolgu: 'crit-soft', renk: 'crit',
      yazi: dar ? ['Bazı sirozlu hastalarda', 'hiperkoagülan durum olabilir'] : 'Bazı sirozlu hastalarda hiperkoagülan durum ile ilişkili olabilir'
    });
    const cw = dar ? W - 24 : (W - 36) / 2, cy = 128;
    s += blok(S, 12, cy, cw, 'Yapılmaması gerekenler', [
      '• VTE profilaksisini kesme',
      '• Körlemesine TDP uygulama'
    ], { dolgu: 'paper', renk: 'crit', baslikRenk: 'crit' }).s;
    s += blok(S, dar ? 12 : 24 + cw, dar ? cy + 88 : cy, cw, 'Doğru ilk adım', [
      '• TEG / ROTEM / Sonoclot ile',
      '  koagülopatiyi değerlendir'
    ], { dolgu: 'ok-soft', renk: 'ok', baslikRenk: 'ok' }).s;
    return s;
  }

  VIZ.kl13a_koag = (el) => SEKIL.sahne(el, {
    baslik: 'Karaciğer hastalığında koagülasyon dengesi ve viskoelastik değerlendirme',
    vb: [640, 240],
    vbDar: [360, 325],
    secenek: { id: 'k', ad: 'Hemostaz bileşeni', liste: KOAG_SEC },
    ciz: koagCiz,
    metin: (p) => KOAG_METIN[p.k]
  });

  /* ---------- 3) Akut viral hepatitin seyri ve kronikleşme ---------- */
  const VIR_AD = ['Prodrom', 'Sarılık / kolestaz', 'Tam iyileşme', 'Kronik / taşıyıcı'];
  const VIR_METIN = [
    'Viral hepatit genellikle 1–2 haftalık hafif prodromal dönemle başlar: yorgunluk, kırıklık, düşük dereceli ateş, bulantı ve kusma görülür; ardından sarılık gelişebilir veya gelişmeyebilir. [[K7 s. 1370]]',
    'Sarılık tipik olarak 2–12 hafta sürer; HBV ve HCV seyri daha uzun ve karmaşıktır, kolestaz belirgin olabilir ve nadiren fulminan karaciğer yetmezliği (masif nekroz) gelişebilir. [[K7 s. 1370]]',
    'Serum transaminaz ölçümleriyle doğrulanan tam iyileşme genellikle 4 ay alır; etken viral ajanı belirlemek için serolojik testler gereklidir. [[K7 s. 1370]]',
    'Kronik aktif hepatit HBV sonrası %3–10, HCV sonrası ≥%50 görülür; HBV taşıyıcılarının %30’a kadarı HBsAg pozitif kalırken, HCV’de ~%0,5–1 asemptomatik taşıyıcılık HCV RNA ile ilişkilidir. [[K7 s. 1370–1371]]'
  ];

  function virOrtak(S, ak) {
    const dar = S.dar, bw = dar ? 164 : 145;
    let s = '';
    VIR_AD.forEach((ad, k) => {
      const on = k === ak;
      const x = dar ? 10 + (k % 2) * 176 : 10 + k * 158;
      const y = dar ? 8 + Math.floor(k / 2) * 44 : 12;
      s += S.kutu(x, y, bw, 36, {
        yazi: `${k + 1}. ${ad}`,
        dolgu: on ? 'accent-soft' : 'paper',
        renk: on ? 'accent' : 'line',
        w: on ? 2.4 : 1.5,
        yc: 'b k'
      });
      if (!dar && k < 3) s += S.ok([[x + bw + 1, y + 18], [x + bw + 12, y + 18]], { renk: 'muted' });
    });
    return s;
  }

  function virDetay(S, i) {
    const W = S.w, dar = S.dar, y0 = dar ? 104 : 66, w = W - 24;
    if (i === 0) {
      return blok(S, 12, y0, w, '1–2 haftalık prodrom dönemi', [
        '• Yorgunluk, kırıklık, hafif ateş, bulantı-kusma',
        '• Sarılık gelişebilir veya gelişmeyebilir',
        '• HAV/HEV: fekal–oral · HBV/HCV: perkütan/sıvı',
        '• HDV: her iki yol; HBV varlığı şarttır'
      ], { dolgu: 'basic-soft', renk: 'basic' }).s;
    }
    if (i === 1) {
      return blok(S, 12, y0, w, 'Sarılık dönemi (tipik 2–12 hafta)', [
        '• HBV ve HCV daha karmaşık ve uzun seyreder',
        '• Kolestaz önemli bir bulgu olabilir',
        '• Nadiren masif nekroz (fulminan yetmezlik)',
        '• Diğerleri: EBV, HSV, CMV, koksaki, COVID-19'
      ], { dolgu: 'warn-soft', renk: 'warn' }).s;
    }
    if (i === 2) {
      return blok(S, 12, y0, w, 'Seroloji ve tam iyileşme (~4 ay)', [
        '• Etken virüsü saptamak için seroloji gerekir',
        '• Transaminaz düzelmesi genellikle 4 ay alır',
        '• Önlem: eldiven, maske, gözlük, iğne kapatmama'
      ], { dolgu: 'ok-soft', renk: 'ok' }).s;
    }
    const cw = dar ? w : (w - 14) / 2;
    let s = blok(S, 12, y0, cw, 'Hepatit B (HBV)', [
      '• Kronik aktif hepatit: %3–%10',
      '• Taşıyıcılarda %30’a dek HBsAg (+)',
      '• Etkili aşı ve hiperimmün globulin'
    ], { dolgu: 'clin-soft', renk: 'clin' }).s;
    s += blok(S, dar ? 12 : 26 + cw, dar ? y0 + 104 : y0, cw, 'Hepatit C (HCV)', [
      '• Kronik aktif hepatit: ≥%50',
      '• Taşıyıcılık ~%0,5–%1 (HCV RNA+)',
      '• Aşı yok; HCC sürveyansı sürer'
    ], { dolgu: 'crit-soft', renk: 'crit' }).s;
    return s;
  }

  VIZ.kl13a_viral = (el) => SEKIL.adim(el, {
    baslik: 'Akut viral hepatitin seyri ve kronikleşme',
    vb: [640, 210],
    vbDar: [360, 325],
    oto: false,
    ortak: (S, i) => virOrtak(S, i),
    adimlar: VIR_AD.map((ad, i) => ({ ad, metin: VIR_METIN[i], ciz: (S) => virDetay(S, i) }))
  });

  /* ---------- 4) İlaca ve toksine bağlı hepatit mekanizmaları ---------- */
  const ILAC_SEC = [
    { d: 'toksik', ad: 'Doğrudan toksik' },
    { d: 'idiyo', ad: 'İdiyosenkratik' },
    { d: 'karma', ad: 'Toksik + idiyosenkratik' },
    { d: 'kolestaz', ad: 'Başlıca kolestatik' }
  ];
  const ILAC_METIN = {
    toksik: 'Doğrudan doza bağımlı hepatotoksinler: alkol (en sık), asetaminofen (≥25 g genellikle ölümcül), salisilatlar, tetrasiklinler, trikloroetilen, vinil klorür, karbon tetraklorür, sarı fosfor ve Amanita/Galerina mantarları. [[K7 s. 1371–1372]]',
    idiyo: 'Öngörülemeyen idiyosenkratik reaksiyon yapan ajanlar: volatil anestezikler (halotan), fenitoin, sülfonamidler, rifampin ve indometazin; klinik tablo viral hepatiti taklit edebilir. [[K7 s. 1371–1372]]',
    karma: 'Hem doğrudan toksik hem idiyosenkratik mekanizmayla hepatit oluşturabilen ilaçlar: metildopa, izoniazid, sodyum valproat ve amiodaron. [[K7 s. 1371–1372]]',
    kolestaz: 'Başlıca kolestatik tipte reaksiyona yol açan ilaçlar: klorpromazin, siklosporin, oral kontraseptifler, anabolik steroidler, eritromisin estolat ve metimazol. [[K7 s. 1371–1372]]'
  };

  function ilacCiz(S, t, p) {
    const W = S.w, dar = S.dar, m = p.m;
    if (m === 'toksik') {
      const cw = dar ? W - 24 : (W - 36) / 2;
      let s = blok(S, 12, 14, cw, 'İlaç ve kimyasal toksinler', [
        '• Alkol · asetaminofen (≥25 g)',
        '• Salisilatlar · tetrasiklinler',
        '• Trikloroetilen · vinil klorür',
        '• Karbon tetraklorür · sarı fosfor',
        '• Mantarlar (Amanita, Galerina)'
      ], { dolgu: 'crit-soft', renk: 'crit' }).s;
      s += blok(S, dar ? 12 : 24 + cw, dar ? 156 : 14, cw, 'Alkolde yağlı infiltrasyon', [
        '• Yağ asidi oksidasyonu ↓',
        '• Alım ve esterifikasyon ↑',
        '• Lipoprotein sentezi/salınımı ↓',
        '• Sonuç: hepatomegali ve hepatit'
      ], { dolgu: 'warn-soft', renk: 'warn' }).s;
      return s;
    }
    if (m === 'idiyo') {
      return blok(S, 12, 14, W - 24, 'İdiyosenkratik hepatit etkenleri', [
        '• Volatil anestezikler (halotan)',
        '• Fenitoin · sülfonamidler',
        '• Rifampin · indometazin',
        '• Viral hepatite benzer klinik seyir'
      ], { dolgu: 'basic-soft', renk: 'basic' }).s;
    }
    if (m === 'karma') {
      return blok(S, 12, 14, W - 24, 'Toksik + idiyosenkratik etkenler', [
        '• Metildopa (kronik aktif hepatit de)',
        '• İzoniazid (kronik aktif hepatit de)',
        '• Sodyum valproat · amiodaron'
      ], { dolgu: 'accent-soft', renk: 'accent' }).s;
    }
    return blok(S, 12, 14, W - 24, 'Başlıca kolestatik ilaçlar', [
      '• Klorpromazin · siklosporin',
      '• Oral kontraseptif · anabolik steroid',
      '• Eritromisin estolat · metimazol',
      '• Bilirubin ve ALP belirgin artabilir'
    ], { dolgu: 'clin-soft', renk: 'clin' }).s;
  }

  VIZ.kl13a_ilac = (el) => SEKIL.sahne(el, {
    baslik: 'İlaca ve toksine bağlı hepatit mekanizmaları',
    vb: [640, 170],
    vbDar: [360, 285],
    secenek: { id: 'm', ad: 'Mekanizma', liste: ILAC_SEC },
    ciz: ilacCiz,
    metin: (p) => ILAC_METIN[p.m]
  });

  /* ---------- 5) Akut hepatitte perioperatif karar ve organ koruma ---------- */
  const PER_AD = ['Zamanlama', 'Laboratuvar', 'Acil hazırlık', 'İntraoperatif'];
  const PER_METIN = [
    'Artmış perioperatif risk nedeniyle akut hepatitte elektif cerrahi karaciğer testleri normale dönene dek ertelenir; akut alkol yoksunluğunda mortalite %50’ye çıkabildiğinden yalnızca acil cerrahi düşünülür. [[K7 s. 1372]]',
    'PT karaciğer sentezinin en iyi göstergesidir ve vitamin K sonrası kalıcı uzama (INR ≥1,5) ağır disfonksiyonu gösterir; alkolik hepatitte AST > ALT iken diğer nedenlerde ALT > AST’dir. [[K7 s. 1373]]',
    'Kusmaya bağlı dehidratasyon, hipokalemi ve metabolik alkaloz ile alkole bağlı hipomagnezemi düzeltilir; alkol yoksunluğunda benzodiazepin + tiamin verilir ancak ensefalopatide koma riski (flumazenil) gözetilir. [[K7 s. 1373–1374]]',
    'İzofluran ve sevofluran hepatik kan akımını ve O₂ sunumunu koruduğu için tercih edilir; hipotansiyon, aşırı sempatik aktivasyon ve yüksek ortalama hava yolu basıncından kaçınılır. [[K7 s. 1374]]'
  ];

  function perOrtak(S, ak) {
    const dar = S.dar, bw = dar ? 164 : 145;
    let s = '';
    PER_AD.forEach((ad, k) => {
      const on = k === ak;
      const x = dar ? 10 + (k % 2) * 176 : 10 + k * 158;
      const y = dar ? 8 + Math.floor(k / 2) * 44 : 12;
      s += S.kutu(x, y, bw, 36, {
        yazi: `${k + 1}. ${ad}`,
        dolgu: on ? 'accent-soft' : 'paper',
        renk: on ? 'accent' : 'line',
        w: on ? 2.4 : 1.5,
        yc: 'b k'
      });
      if (!dar && k < 3) s += S.ok([[x + bw + 1, y + 18], [x + bw + 12, y + 18]], { renk: 'muted' });
    });
    return s;
  }

  function perDetay(S, i) {
    const W = S.w, dar = S.dar, y0 = dar ? 104 : 66, w = W - 24, cw = dar ? w : (w - 14) / 2;
    if (i === 0) {
      let s = blok(S, 12, y0, cw, 'Elektif cerrahi', [
        '• Testler normale dek ertele',
        '• Risk: ensefalopati, koagülopati,',
        '  hepatorenal sendrom'
      ], { dolgu: 'warn-soft', renk: 'warn' }).s;
      s += blok(S, dar ? 12 : 26 + cw, dar ? y0 + 104 : y0, cw, 'Akut alkol yoksunluğu', [
        '• Perioperatif mortalite %50’ye dek',
        '• Yalnızca acil cerrahi düşünülür',
        '• Alkol intoksikasyonu yönetimi bozar'
      ], { dolgu: 'crit-soft', renk: 'crit' }).s;
      return s;
    }
    if (i === 1) {
      let s = blok(S, 12, y0, cw, 'Sentez ve enzim örüntüsü', [
        '• En iyi sentez göstergesi: PT',
        '• Vit K sonrası INR ≥1,5 → ağır hasar',
        '• Alkolik: AST > ALT · Diğer: ALT > AST',
        '• Transaminaz nekrozla orantısız'
      ], { dolgu: 'clin-soft', renk: 'clin' }).s;
      s += blok(S, dar ? 12 : 26 + cw, dar ? y0 + 124 : y0, cw, 'Metabolik ve elektrolit', [
        '• Kusma → hipokalemi + alkaloz',
        '• Alkol → hipomagnezemi (aritmi)',
        '• Hipoglisemi seyrek değildir',
        '• Hipoalbüminemi uzamış/kronikte'
      ], { dolgu: 'basic-soft', renk: 'basic' }).s;
      return s;
    }
    if (i === 2) {
      let s = blok(S, 12, y0, cw, 'Alkol: intoksikasyon vs yoksunluk', [
        '• İntoksikasyon: küntleşme, uygunsuz',
        '• Yoksunluk: tremor, taşikardi, HT',
        '• Yoksunlukta benzodiazepin + tiamin',
        '• Ensefalopatide koma riski (flumazenil)'
      ], { dolgu: 'warn-soft', renk: 'warn' }).s;
      s += blok(S, dar ? 12 : 26 + cw, dar ? y0 + 124 : y0, cw, 'Preoperatif düzeltme', [
        '• İlaç, İV madde, transfüzyon öyküsü',
        '• Dehidratasyon ve elektrolit düzelt',
        '• Koagülopati için TDP gerekebilir',
        '• İleri hastalıkta premedikasyon yok'
      ], { dolgu: 'ok-soft', renk: 'ok' }).s;
      return s;
    }
    let s = blok(S, 12, y0, cw, 'Ajan seçimi ve duyarlılık', [
      '• Tercih volatil: izofluran, sevofluran',
      '• Viral: artmış SSS duyarlılığı',
      '• Alkol: çapraz tolerans ve KMP',
      '• Standart İV indüksiyon dozu uygun'
    ], { dolgu: 'ok-soft', renk: 'ok' }).s;
    s += blok(S, dar ? 12 : 26 + cw, dar ? y0 + 124 : y0, cw, 'Hepatik kan akımını koru', [
      '• Hipotansiyondan kaçın',
      '• Aşırı sempatik aktivasyondan kaçın',
      '• Yüksek ort. havayolu basıncından kaçın',
      '• Koagülopati yoksa rejyonal uygun'
    ], { dolgu: 'crit-soft', renk: 'crit' }).s;
    return s;
  }

  VIZ.kl13a_periop = (el) => SEKIL.adim(el, {
    baslik: 'Akut hepatitte perioperatif karar ve organ koruma',
    vb: [640, 200],
    vbDar: [360, 355],
    oto: false,
    ortak: (S, i) => perOrtak(S, i),
    adimlar: PER_AD.map((ad, i) => ({ ad, metin: PER_METIN[i], ciz: (S) => perDetay(S, i) }))
  });

  /* ---------- 6) Kronik hepatit alt tiplerine göre anestezi yaklaşımı ---------- */
  const KRO_SEC = [
    { d: 'persistan', ad: 'Kronik persistan' },
    { d: 'lobuler', ad: 'Kronik lobüler' },
    { d: 'aktif', ad: 'Kronik aktif' },
    { d: 'otoimmun', ad: 'Otoimmün aktif' }
  ];
  const KRO_METIN = {
    persistan: 'Kronik hepatit >6 ay süren aminotransferaz yüksekliğiyle tanımlanır; kronik persistan hepatitli hastalar akut hepatitli hastalara benzer biçimde yönetilmelidir. [[K7 s. 1374–1375]]',
    lobuler: 'Kronik lobüler hepatit biyopside tanımlanan üç kronik hepatit sendromundan biridir; bu hastaların anestezi yönetimi de akut hepatitteki gibidir. [[K7 s. 1374–1375]]',
    aktif: 'Kronik aktif hepatitte normal hücresel mimari yıkılır ve biyopside piecemeal nekroz görülür; %20–50 olguda siroz mevcuttur veya gelişir, bu yüzden hastada siroz bulunduğu varsayılarak yönetilir. [[K7 s. 1374–1375]]',
    otoimmun: 'HBV/HCV dışı otoimmün kronik aktif hepatit genellikle azatioprinli/azatioprinsiz uzun süreli kortikosteroidle tedavi edilir; diyabet veya tiroidit gibi eşlik eden otoimmün sorunlar araştırılır. [[K7 s. 1375]]'
  };

  function kroCiz(S, t, p) {
    const W = S.w, dar = S.dar, tip = p.tip;
    let s = S.kutu(12, 12, W - 24, 42, {
      dolgu: 'paper', renk: 'line',
      yazi: dar ? '>6 ay aminotransferaz ↑ · zayıf korelasyon' : '>6 ay süren inflamasyon · aminotransferaz şiddetle zayıf korelasyon gösterir'
    });
    const y0 = 70;
    if (tip === 'persistan' || tip === 'lobuler') {
      const baslik = tip === 'persistan' ? 'Kronik persistan hepatit' : 'Kronik lobüler hepatit';
      s += blok(S, 12, y0, W - 24, baslik, [
        '• Biyopsi temelli 3 sendromdan biri',
        '• Yönetim: akut hepatit ilkeleriyle aynı',
        '• Hepatik kan akımını koruyan volatiller'
      ], { dolgu: 'ok-soft', renk: 'ok' }).s;
      return s;
    }
    if (tip === 'aktif') {
      const cw = dar ? W - 24 : (W - 36) / 2;
      s += blok(S, 12, y0, cw, 'Patoloji ve etiyoloji', [
        '• Mimari yıkımı + piecemeal nekroz',
        '• En sık: HBV veya HCV sekeli',
        '• Metildopa, izoniazid, nitrofurantoin',
        '• Yorgunluk, sarılık, artrit, serozit'
      ], { dolgu: 'warn-soft', renk: 'warn' }).s;
      s += blok(S, dar ? 12 : 24 + cw, dar ? y0 + 116 : y0, cw, 'Anestezi yönetimi', [
        '• %20–%50 olguda siroz vardır/gelişir',
        '• Siroz mevcutmuş gibi yönetilir',
        '• Bakınız: Ders 13b (Siroz)'
      ], { dolgu: 'crit-soft', renk: 'crit' }).s;
      return s;
    }
    s += blok(S, 12, y0, W - 24, 'Otoimmün kronik aktif hepatit', [
      '• İmmünolojik etkenler ve genetik yatkınlık',
      '• Tedavi: kortikosteroid ± azatioprin',
      '• Eşlikçiler: diyabet ve tiroidit',
      '• Siroz varmış gibi yaklaşım uygulanır'
    ], { dolgu: 'accent-soft', renk: 'accent' }).s;
    return s;
  }

  VIZ.kl13a_kronik = (el) => SEKIL.sahne(el, {
    baslik: 'Kronik hepatit alt tiplerine göre anestezi yaklaşımı',
    vb: [640, 195],
    vbDar: [360, 310],
    secenek: { id: 'tip', ad: 'Kronik hepatit alt tipi', liste: KRO_SEC },
    ciz: kroCiz,
    metin: (p) => KRO_METIN[p.tip]
  });
})();
