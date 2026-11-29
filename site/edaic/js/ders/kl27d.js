(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* Ortak küçük bilgi kutusu yardımcısı */
  function kart(S, x, y, w, h, baslik, satirlar, o = {}) {
    let s = S.kutu(x, y, w, h, {
      dolgu: o.dolgu || 'paper',
      renk: o.renk || 'line',
      w: o.w || 1.6,
      kesik: o.kesik
    });
    s += S.t(x + 12, y + 21, baslik, { c: 'b', renk: o.baslikRenk || 'ink' });
    satirlar.forEach((sat, k) => {
      s += S.t(x + 12, y + 43 + k * 18, sat, { c: 'k', renk: o.metinRenk || 'ink' });
    });
    return s;
  }

  /* ---------- 1) PDSA ve Değer Döngüsü ---------- */
  const PDSA_AD = ['Planla', 'Uygula', 'İncele', 'Önlem al'];
  const PDSA_METIN = [
    'Planla basamağında hedef belirlenir, bakım sürecindeki aksaklıklar ve bunları ölçecek kalite göstergeleri tanımlanır; meslektaş değerlendirme komiteleri olası sorunları önceden saptar. [[K7 s. 2362–2363]]',
    'Uygula basamağında standartlaştırılmış iyileştirme adımı klinik işleyişte denenir; cihazların uygun çalışması, güncel politikalar ve klinik yetki standartları izlenir. [[K7 s. 2362–2363]]',
    'İncele basamağında kalite iyileştirme sistemi komplikasyonları, standartlara uyumu ve göstergeleri tarafsız biçimde sürekli değerlendirir. [[K7 s. 2362–2363]]',
    'Önlem al basamağında yalın yönetim ilkeleriyle değişkenlik ve israf azaltılır; en az giderle en yüksek sağlık hizmeti değeri hedeflenir ve yeni çevrime geçilir. [[K7 s. 2362–2363]]'
  ];
  const PDSA_DETAY = [
    { b: '1. Planla (Plan)', s: ['Hedef ve ölçütü tanımla', 'Risk ve sistem sorununu saptama', 'Bölüm politikalarını gözden geçir'], r: 'Temel: izlem standartları ve eğitim' },
    { b: '2. Uygula (Do)', s: ['Değişikliği süreçte uygula', 'Çalışan ekipmanı ve kılavuzları kullan', 'Klinik yetki standartlarını koru'], r: 'Bakım değişkenliğini azalt' },
    { b: '3. İncele (Study)', s: ['Komplikasyonları tarafsız incele', 'Standartlara uyumu ölç', 'Kalite göstergelerini karşılaştır'], r: 'Sürekli kalite izlemi' },
    { b: '4. Önlem al (Act)', s: ['Yalın yönetimle israfı azalt', 'Sonucu standartlaştır ve kalıcı kıl', 'Bir sonraki PDSA turuna başla'], r: 'En yüksek değer = Kalite / Maliyet' }
  ];

  function pdsaCiz(S, i) {
    let s = '';
    const d = S.dar;
    const bx = d ? [16, 196, 196, 16] : [18, 178, 178, 18];
    const by = d ? [14, 14, 134, 134] : [20, 20, 196, 196];
    const bw = d ? 148 : 126;
    const bh = d ? 46 : 52;

    PDSA_AD.forEach((ad, k) => {
      const on = k === i;
      s += S.kutu(bx[k], by[k], bw, bh, {
        yazi: `${k + 1}. ${ad}`,
        dolgu: on ? 'accent-soft' : 'paper',
        renk: on ? 'accent' : 'line',
        w: on ? 2.4 : 1.5
      });
    });

    /* Saat yönü okları */
    const okRenk = (k) => (k === i ? 'accent' : 'muted');
    s += S.ok([[bx[0] + bw + 2, by[0] + bh / 2], [bx[1] - 2, by[1] + bh / 2]], { renk: okRenk(0) });
    s += S.ok([[bx[1] + bw / 2, by[1] + bh + 2], [bx[2] + bw / 2, by[2] - 2]], { renk: okRenk(1) });
    s += S.ok([[bx[2] - 2, by[2] + bh / 2], [bx[3] + bw + 2, by[3] + bh / 2]], { renk: okRenk(2) });
    s += S.ok([[bx[3] + bw / 2, by[3] - 2], [bx[0] + bw / 2, by[0] + bh + 2]], { renk: okRenk(3) });

    /* Merkez değer formülü */
    const mx = d ? 96 : 86;
    const my = d ? 74 : 108;
    const mw = d ? 168 : 150;
    const mh = d ? 46 : 54;
    s += S.kutu(mx, my, mw, mh, { dolgu: 'clin-soft', renk: 'clin', w: 1.6 });
    s += S.t(mx + mw / 2, my + 20, 'Değer', { a: 'middle', c: 'b k', renk: 'clin' });
    s += S.t(mx + mw / 2, my + 38, 'Kalite / Maliyet', { a: 'middle', c: 'k', renk: 'ink' });

    /* Sağ veya alt ayrıntı kartı */
    const det = PDSA_DETAY[i];
    const dx = d ? 14 : 332;
    const dy = d ? 198 : 20;
    const dw = d ? 332 : 292;
    const dh = d ? 182 : 228;
    s += kart(S, dx, dy, dw, dh, det.b, det.s, { dolgu: 'accent-soft', renk: 'accent', w: 1.8 });
    s += S.rozet(dx + dw / 2, dy + dh - 26, det.r, { dolgu: 'paper', renk: 'accent' });
    return s;
  }

  VIZ.kl27d_pdsa = (el) => SEKIL.adim(el, {
    baslik: 'PDSA iyileştirme döngüsü ve sağlık hizmeti değeri',
    vb: [640, 276],
    vbDar: [360, 396],
    oto: false,
    adimlar: PDSA_AD.map((ad, i) => ({ ad, metin: PDSA_METIN[i], ciz: (S) => pdsaCiz(S, i) }))
  });

  /* ---------- 2) Anestezik Gaz Maruziyeti (OSHA & Scavenging) ---------- */
  function gazBar(S, x, y, wMax, val, maxLog, renk, etiket) {
    const oran = Math.log10(val + 1) / maxLog;
    const bw = Math.max(8, oran * wMax);
    let s = S.kutu(x, y, wMax, 24, { dolgu: 'paper', renk: 'line', w: 1.2, r: 6 });
    s += S.kutu(x, y, bw, 24, { dolgu: `${renk}-soft`, renk, w: 1.8, r: 6 });
    const textX = bw > wMax * 0.30 ? x + bw - 8 : x + bw + 8;
    const anchor = bw > wMax * 0.30 ? 'end' : 'start';
    s += S.t(textX, y + 16, etiket, { a: anchor, c: 'b k', renk });
    return s;
  }

  VIZ.kl27d_gaz = (el) => SEKIL.sahne(el, {
    baslik: 'Ameliyathane eser anestezik gaz sınırları ve atık gaz sistemi',
    vb: [640, 290],
    vbDar: [360, 370],
    secenek: {
      id: 'mod',
      ad: 'Atık gaz uzaklaştırma durumu',
      liste: [
        { d: 'acik', ad: 'Scavenging çalışıyor (OSHA)' },
        { d: 'kapali', ad: 'Scavenging yok' }
      ]
    },
    ciz: (S, _t, p) => {
      const d = S.dar;
      const acik = p.mod === 'acik';
      const maxLog = Math.log10(3001);
      const x0 = d ? 16 : 184;
      const wMax = d ? 328 : 436;
      const xKoku = x0 + (Math.log10(31) / maxLog) * wMax;

      let s = S.kutu(12, 10, S.w - 24, 38, {
        dolgu: acik ? 'ok-soft' : 'crit-soft',
        renk: acik ? 'ok' : 'crit',
        w: 1.6
      });
      s += S.t(S.w / 2, 34, acik ? 'Etkili scavenging + havalandırma: OSHA sınırları içinde' : 'Scavenging yok: ortam konsantrasyonu katlanarak yükselir', {
        a: 'middle',
        c: 'b k',
        renk: acik ? 'ok' : 'crit'
      });

      /* Koku eşiği çizgisi (30 ppm) */
      const yTop = d ? 62 : 64;
      const yBot = d ? 290 : 254;
      s += S.cizgi([[xKoku, yTop], [xKoku, yBot]], { renk: 'warn', w: 2, kesik: true });
      s += S.rozet(xKoku, yBot + 16, 'Koku eşiği 30 ppm', { dolgu: 'warn-soft', renk: 'warn' });

      if (acik) {
        const y1 = d ? 74 : 84;
        const y2 = d ? 142 : 140;
        const y3 = d ? 210 : 196;
        s += S.t(d ? 16 : 16, d ? y1 : y1 + 16, 'Azot protoksit (OSHA)', { c: 'b k' });
        s += gazBar(S, x0, d ? y1 + 8 : y1, wMax, 25, maxLog, 'ok', '< 25 ppm');

        s += S.t(16, d ? y2 : y2 + 16, 'Halojenli (tek başına)', { c: 'b k' });
        s += gazBar(S, x0, d ? y2 + 8 : y2, wMax, 2, maxLog, 'accent', '2 ppm');

        s += S.t(16, d ? y3 : y3 + 16, 'Halojenli (N₂O ile)', { c: 'b k' });
        s += gazBar(S, x0, d ? y3 + 8 : y3, wMax, 0.5, maxLog, 'clin', '0,5 ppm');
      } else {
        const y1 = d ? 84 : 96;
        const y2 = d ? 174 : 174;
        s += S.t(16, d ? y1 : y1 + 16, 'Azot protoksit (sızıntı)', { c: 'b k', renk: 'crit' });
        s += gazBar(S, x0, d ? y1 + 8 : y1, wMax, 3000, maxLog, 'crit', '3000 ppm');

        s += S.t(16, d ? y2 : y2 + 16, 'Volatil ajan (sızıntı)', { c: 'b k', renk: 'crit' });
        s += gazBar(S, x0, d ? y2 + 8 : y2, wMax, 50, maxLog, 'warn', '50 ppm');
      }
      return s;
    },
    metin: (p) => (p.mod === 'acik'
      ? 'OSHA üst sınırları azot protoksit için 25 ppm altı, halojenli ajanlar için 0,5 ppm (tek başına kullanılıyorsa 2 ppm) düzeyindedir; çalışanların çoğu volatil kokusunu 30 ppm altında algılayamaz. [[K7 s. 2364]]'
      : 'Atık gaz uzaklaştırma sistemi çalışmadığında ameliyathanede azot protoksit 3000 ppm, volatil ajanlar ise 50 ppm düzeyine çıkabilir; koku eşiğinin altında dahi birikim fark edilmeyebilir. [[K7 s. 2364]]')
  });

  /* ---------- 3) Enfeksiyon Hastalıkları ve İğne Batması ---------- */
  const ENF_AD = ['İğne riski', 'İlk müdahale', 'HBV · HCV · HIV', 'Temas ve aerosol'];
  const ENF_METIN = [
    'Kan yoluyla bulaş riski hasta prevalansına, maruziyet sıklığına ve serokonversiyon oranına (%0,3–30) bağlıdır; içi boş hipodermik iğneler daha büyük inokülum nedeniyle dolu cerrahi iğnelerden risklidir. [[K7 s. 2364–2365]]',
    'İğne batmasında ilk adım yarayı temizlemek ve kurum yetkilisini bilgilendirmektir; çalışan hemen acil servis veya çalışan sağlığı birimine başvurarak maruziyet sonrası profilaksi danışmanlığı almalıdır. [[K7 s. 2365]]',
    'HBV tanısı HBsAg ile konur ve 3 dozluk aşı sonrası anti-HBs gelişimi koruyucudur; HCV çoğu kez sessiz kronikleşse de antivirallerle kür sağlanabilir, HIV mesleki riski düşüktür. [[K7 s. 2365]]',
    'Herpetik dolama travmatize deriye oral salgı temasıyla gelişir; lazer dumanı viral DNA taşıyabilir ve SARS-CoV-2 entübasyon gibi aerosol işlemlerinde KKE ile el hijyenini zorunlu kılar. [[K7 s. 2364–2366]]'
  ];

  function enfCiz(S, i) {
    const d = S.dar;
    let s = '';
    if (i === 0) {
      const cw = d ? 336 : 298;
      s += kart(S, 14, 14, cw, 114, 'İçi boş (hipodermik) iğne', [
        'Daha büyük kan inokülumu taşır',
        'Tek batmada serokonversiyon %0,3–30',
        'Korumalı / iğnesiz sistemler riski azaltır'
      ], { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit' });
      s += kart(S, d ? 14 : 328, d ? 140 : 14, cw, 114, 'Dolu (cerrahi) iğne', [
        'İnokülum hacmi daha küçüktür',
        'Eldiven bazı yaralanmaları azaltabilir',
        'Tüm yaralanmaları sıfırlamaz'
      ], { dolgu: 'basic-soft', renk: 'basic', baslikRenk: 'basic' });
      const by = d ? 268 : 144;
      s += kart(S, 14, by, S.w - 28, 92, 'Bulaş riskini belirleyen 3 etken + serokonversiyon', [
        '1) Popülasyon prevalansı · 2) Maruziyet sıklığı · 3) Serokonversiyon oranı',
        'Serokonversiyon: organizma enfektivitesi, viremi evresi, inokülum, bağışıklık'
      ], { dolgu: 'accent-soft', renk: 'accent' });
    } else if (i === 1) {
      const adim = [
        ['1. Yarayı temizle', ['İğne batmasında ilk adım', 'Yaranın temizlenmesidir'], 'ok'],
        ['2. Yetkiliye bildir', ['Kurumdaki yetkiliyi bilgilendir', 'Çalışan sağlığı bildirim yolunu izle'], 'warn'],
        ['3. PEP danışmanlığı', ['Acil veya çalışan sağlığına başvur', 'PEP seçenekleri için danışmanlık'], 'crit']
      ];
      const cw = d ? 336 : 194;
      const ch = d ? 88 : 158;
      adim.forEach(([b, sat, rk], k) => {
        const ax = d ? 12 : 14 + k * 208;
        const ay = d ? 16 + k * 106 : 24;
        s += kart(S, ax, ay, cw, ch, b, sat, { dolgu: `${rk}-soft`, renk: rk, baslikRenk: rk });
        if (k < 2) {
          s += d
            ? S.ok([[180, ay + ch + 2], [180, ay + ch + 16]], { renk: 'ink' })
            : S.ok([[ax + cw + 2, ay + ch / 2], [ax + cw + 12, ay + ch / 2]], { renk: 'ink' });
        }
      });
      s += S.rozet(S.w / 2, d ? 360 : 216, 'Tüm ameliyathane ekibi bildirim yolunu bilmelidir', { dolgu: 'clin-soft', renk: 'clin' });
    } else if (i === 2) {
      const cw = d ? 336 : 198;
      const ch = d ? 108 : 216;
      const veriler = [
        ['Hepatit B (HBV)', ['Fulminan (%1): %60 mortalite', 'Kronik aktif (<%5): siroz/HCC', 'Tanı: HBsAg · İyileşme: anti-HBs', '3 doz aşı güçlü biçimde önerilir'], 'crit'],
        ['Hepatit C (HCV)', ['Birçoğu kronikleşir', 'Genelde belirtisiz seyreder', 'Karaciğer yetmezliği riski', 'Antiviral rejimlerle kür mümkün'], 'warn'],
        ['HIV', ['Anestezi personelinde', 'mesleki bulaş riski düşüktür', 'Evrensel temas önlemleri', 'rutin olarak uygulanmalıdır'], 'ok']
      ];
      veriler.forEach(([b, sat, rk], k) => {
        const ax = d ? 12 : 14 + k * 207;
        const ay = d ? 14 + k * 118 : 16;
        s += kart(S, ax, ay, cw, ch, b, sat, { dolgu: `${rk}-soft`, renk: rk, baslikRenk: rk });
      });
    } else {
      const cw = d ? 336 : 198;
      const ch = d ? 108 : 210;
      const veriler = [
        ['Herpetik dolama', ['HSV tip 1 veya 2 parmak', 'enfeksiyonudur', 'Travmatize deri + oral salgı', 'Önlem: her temasta eldiven'], 'warn'],
        ['Lazer dumanı', ['Kondilom lazer dumanında', 'viral DNA saptanmıştır', 'Duman tahliye cihazı + eldiven', 'Uygun OSHA onaylı maske'], 'accent'],
        ['COVID-19 · Toplum', ['Aerosol: entübasyon, öksürük', 'Varyantlara karşı KKE', 'El yıkama ve dezenfektan', 'Rubella, TB ve viral enf.'], 'clin']
      ];
      veriler.forEach(([b, sat, rk], k) => {
        const ax = d ? 12 : 14 + k * 207;
        const ay = d ? 14 + k * 118 : 18;
        s += kart(S, ax, ay, cw, ch, b, sat, { dolgu: `${rk}-soft`, renk: rk, baslikRenk: rk });
      });
    }
    return s;
  }

  VIZ.kl27d_enf = (el) => SEKIL.adim(el, {
    baslik: 'Mesleki enfeksiyon riskleri ve iğne batması yönetimi',
    vb: [640, 264],
    vbDar: [360, 390],
    oto: false,
    adimlar: ENF_AD.map((ad, i) => ({ ad, metin: ENF_METIN[i], ciz: (S) => enfCiz(S, i) }))
  });

  /* ---------- 4) Madde Kötüye Kullanımı ---------- */
  const MAD_AD = ['Risk ve inkâr', 'Belirti ve test', 'Rehabilitasyon', 'Dönüş ve alkol'];
  const MAD_METIN = [
    'Anesteziyolojide iş stresi ve opioidlere kolay erişim riski artırır; inkâr belirgin olduğu için etkilenen kişiyi saptamak zordur ve tedavi edilmezse aşırı doz ölüme yol açar. [[K7 s. 2363]][[K7 s. 2366]]',
    'Dış belirtiler geç ve belirsizdir; işyerinde rutin veya gerekçeli test için sertifikalı tıbbi inceleme görevlisine (MRO) ve deneyimsizse bağımlılık uzmanına danışılır. [[K7 s. 2366]]',
    'Resmi rehabilitasyonda bazı yönlendirme programları ≈%70 başarı, çoğu program ≥%25 nüks bildirir; uzun süreli uyum destek grupları, rastgele idrar testi ve oral naltrekson içerir. [[K7 s. 2366]]',
    'Enjeksiyonluk ilaç kullanan asistanlarda “ilk olayda çıkarma” tartışılırken uzmanların dönüşü kurul kurallarına bağlıdır ve yıllar sonra bile nüks görülebileceğinden uzun izlem gerekir. [[K7 s. 2367]]'
  ];

  function maddeCiz(S, i) {
    const d = S.dar;
    const cw = d ? 336 : 298;
    const ch = d ? 136 : 168;
    const cift = [
      [
        ['Neden yüksek riskli?', ['Anestezi uygulamasının stresi', 'Bağımlılık yapan ilaçlara kolay erişim', 'Eşlik eden kişisel sorunlar', 'İlaç ölümlerinde >2 kat risk'], 'warn'],
        ['Tanıdaki en büyük engel', ['Madde kullanımı bir hastalıktır', 'İnkâr tutarlı ve baskın özelliktir', 'İlaç kısıtlama/eğitim tek başına', 'kararlı kişiyi caydırmayabilir'], 'crit'],
        'Tedavi edilmezse kasıtlı ya da kasıtsız aşırı doz ölümüne yol açar'
      ],
      [
        ['Geç ve belirsiz dış belirtiler', ['Sosyal etkinliklerden çekilme', 'Görünümde hafif değişiklikler', 'Aşırı duygudurum dalgalanmaları', 'Çalışma alışkanlığında değişim'], 'warn'],
        ['Planlı müdahale ve test', ['Sertifikalı MRO ile rutin/gerekçeli test', 'Bağımlılık uzmanı veya çalışan sağlığı', 'Yerel tabip kuruluşu / ruhsat makamı', 'Amaç: resmi rehabilitasyona almak'], 'accent'],
        'Tıp ruhsatını kaybetme olasılığı güçlü bir motivasyon sağlar'
      ],
      [
        ['Başarı ve nüks verileri', ['Bazı yönlendirme programları: ≈%70 başarı', 'Çoğu rehabilitasyon: ≥%25 nüks oranı', 'Erişim kontrolü tek başına yetersiz', 'Uzun dönem nüks olasılığı sürer'], 'clin'],
        ['Uzun süreli uyum bileşenleri', ['Adsız Narkotikler gibi destek grupları', 'Rastgele idrar toksikoloji testleri', 'Oral naltrekson (opioid antagonisti)', 'Sürekli kurumsal takip'], 'ok'],
        'Resmi rehabilitasyon ve çok bileşenli uzun izlem esastır'
      ],
      [
        ['Mesleğe dönüş politikaları', ['Asistanlar: “tek olayda çıkarma” savunusu', 'Uzman hekim: kurum ve kurul kararı', 'Algılanan nüks riski belirleyici', 'Yıllar sonra nüks için uzun izlem'], 'accent'],
        ['Alkol kötüye kullanımı', ['Hekim ve hemşirelerde yaygın sorun', 'Anestezi personeli istisna değildir', 'Enjeksiyonluk ilaç gibi planlı müdahale', 'Uzman ve ruhsat kurumu rehberliği'], 'warn'],
        'Başarılı görünen rehabilitasyondan yıllar sonra bile nüks gelişebilir'
      ]
    ][i];

    let s = kart(S, 14, 16, cw, ch, cift[0][0], cift[0][1], { dolgu: `${cift[0][2]}-soft`, renk: cift[0][2], baslikRenk: cift[0][2] });
    s += kart(S, d ? 14 : 328, d ? 166 : 16, cw, ch, cift[1][0], cift[1][1], { dolgu: `${cift[1][2]}-soft`, renk: cift[1][2], baslikRenk: cift[1][2] });
    s += S.rozet(S.w / 2, d ? 336 : 216, cift[2], { dolgu: 'paper', renk: 'ink' });
    return s;
  }

  VIZ.kl27d_madde = (el) => SEKIL.adim(el, {
    baslik: 'Anesteziyolojide madde kötüye kullanımı: belirtiden rehabilitasyona',
    vb: [640, 250],
    vbDar: [360, 366],
    oto: false,
    adimlar: MAD_AD.map((ad, i) => ({ ad, metin: MAD_METIN[i], ciz: (S) => maddeCiz(S, i) }))
  });

  /* ---------- 5) İyonizan Radyasyon ve Ters Kare Yasası ---------- */
  VIZ.kl27d_rad = (el) => SEKIL.grafik(el, {
    baslik: 'İyonizan radyasyonda ters kare yasası',
    vb: [640, 320],
    vbDar: [380, 350],
    x: { min: 1, max: 4, ad: 'Radyasyon kaynağından uzaklık (m)', adimlar: [1, 2, 3, 4] },
    y: { min: 0, max: 110, ad: '1 m’ye göre göreli doz (%)', adimlar: [0, 25, 50, 75, 100] },
    param: [{ id: 'd', ad: 'Uzaklık', min: 1, max: 4, adim: 0.5, deger: 2, birim: 'm' }],
    egriler: [{ f: (x) => 100 / (x * x), ad: 'Doz ∝ 1 / d²', renk: 'crit', adYer: 0.34 }],
    dikey: (p) => [{ x: p.d, renk: 'accent' }],
    yatay: (p) => [{ y: 100 / (p.d * p.d), renk: 'accent' }],
    noktalar: (p) => {
      const y = 100 / (p.d * p.d);
      const pts = [{ x: p.d, y, ad: `%${y.toFixed(1).replace('.', ',')}`, renk: 'accent' }];
      if (p.d < 3.9) pts.push({ x: 4, y: 6.25, ad: '4 m: 1/16 (%6,25)', renk: 'ok' });
      return pts;
    },
    ek: (S, _p, X, Y) => S.rozet(X(2.9), Y(88), 'Üst sınır: 5 rem/yıl · Dozimetre', { dolgu: 'clin-soft', renk: 'clin' }),
    okuma: (p) => {
      const y = 100 / (p.d * p.d);
      const dStr = p.d.toFixed(1).replace('.', ',');
      const yStr = y.toFixed(2).replace('.', ',');
      return `Kaynaktan ${dStr} m uzaklıkta göreli radyasyon dozu 1 m’dekinin %${yStr}’i kadardır; ters kare yasasına göre 4 m’de maruziyet 1 m’dekinin on altıda birine (%6,25) düşer. Süreyi kısaltma, uzaklaşma ve tiroid koruyuculu kurşun önlük/bariyer ile yıllık 5 rem sınırının altında kalınır. [[K7 s. 2367–2368]]`;
    }
  });

  /* ---------- 6) Olgu Tartışması Zaman Çizelgesi ---------- */
  const OL_AD = ['Acil başvuru', 'Monitörizasyon', 'Yanlış etiket', 'Paradoks & VT', 'Kök neden'];
  const OL_METIN = [
    '73 yaşındaki hastada 1 ay önce KKY ile komplike Mİ öyküsü ve sigmoid volvulus vardır; strangülasyon venöz obstrüksiyondan arteriyel oklüzyon, iskemi, perforasyon, sepsis ve çoklu organ yetmezliğine ilerleyebilir. [[K7 s. 2368]]',
    'Yakın Mİ ve KKY nedeniyle arter kateteri yararlıdır, TEE ve nabız konturu kullanılabilir, büyük sıvı kaymaları beklenir; PA kateteri komplikasyon riski taşır ve sonucu iyileştirmez, sunum ve gereksinim sürekli izlenir. [[K7 s. 2368]]',
    'Laparotomide ST yükselmesi üzerine “nitrogliserin” başlanınca KH 130, KB 220/140 mmHg olur; sonra setin “nitrogliserin”, torbanın ise “epinefrin” etiketli olduğu anlaşılır; feokromositoma, malign hipertermi ve tiroit fırtınası da ayırıcı tanıdadır. [[K7 s. 2368–2369]]',
    'IV metoprolol β₁ reseptörünü bloke ederek nabzı 115 atım/dk’ya düşürür ama α vazokonstriksiyonunu kesemediği için KB 220/140 kalır; aşırı epinefrin (veya RV içi SVK ucu) VT ve VF’ye yol açar. [[K7 s. 2369]]',
    'Anestezi kazalarında yanlış etiket, eksik hazırlık, teknik aksaklık, bilgi eksiği ve yorgunluk/dikkat dağınıklığı birleşir; politikalar, kontrol listeleri, kimlik doğrulama ve güvenlik molaları önlemeye yardım eder. [[K7 s. 2369–2370]]'
  ];

  function olguCiz(S, i) {
    const d = S.dar;
    let s = '';
    const x0 = 12;
    const bw = d ? 108 : 114;
    const gap = d ? 6 : 11;

    /* Üst 5'li mini süreç şeridi */
    if (!d) {
      OL_AD.forEach((ad, k) => {
        const on = k === i;
        const bx = x0 + k * (bw + gap);
        s += S.kutu(bx, 12, bw, 36, {
          yazi: `${k + 1}. ${ad}`,
          yc: 'k b',
          dolgu: on ? 'accent-soft' : 'paper',
          renk: on ? 'accent' : 'line',
          w: on ? 2.2 : 1.3
        });
        if (k < 4) s += S.ok([[bx + bw + 1, 30], [bx + bw + gap - 1, 30]], { renk: k < i ? 'accent' : 'muted' });
      });
    } else {
      OL_AD.forEach((ad, k) => {
        const on = k === i;
        const row = k < 3 ? 0 : 1;
        const col = k < 3 ? k : k - 3;
        const bx = 12 + col * 114;
        const by = 10 + row * 40;
        s += S.kutu(bx, by, 106, 32, {
          yazi: `${k + 1}. ${ad}`,
          yc: 'k b',
          dolgu: on ? 'accent-soft' : 'paper',
          renk: on ? 'accent' : 'line',
          w: on ? 2.2 : 1.3
        });
      });
    }

    const y1 = d ? 96 : 64;
    const cw = d ? 336 : 298;
    if (i === 0) {
      s += kart(S, 14, y1, cw, 134, '73 yaş · Sigmoid volvulus', [
        '1 ay önce KKY ile komplike Mİ',
        'KB 160/90 mmHg · Nabız 110/dk',
        'SS 22/dk · Sıcaklık 38,8 °C'
      ], { dolgu: 'warn-soft', renk: 'warn', baslikRenk: 'warn' });
      s += kart(S, d ? 14 : 328, d ? y1 + 146 : y1, cw, 134, 'Strangülasyon neden acildir?', [
        'Venöz tıkanma → Arteriyel oklüzyon',
        'İskemi → Enfarktüs → Perforasyon',
        'Akut peritonit: dehidratasyon, sepsis, şok'
      ], { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit' });
    } else if (i === 1) {
      s += kart(S, 14, y1, cw, 140, 'Uygun izlem ve sıvı yönetimi', [
        'Arter kateteri yararlıdır',
        'TEE ve nabız konturu debisi',
        'PA kateteri: komplikasyonlu, sonuç farkı yok',
        'Büyük sıvı yer değiştirmesi beklenir'
      ], { dolgu: 'clin-soft', renk: 'clin', baslikRenk: 'clin' });
      s += kart(S, d ? 14 : 328, d ? y1 + 152 : y1, cw, 140, 'Miyokard O₂ dengesi', [
        'Sunum: Diyastolik kan basıncı',
        'Gereksinim: Sistolik kan basıncı,',
        'LV duvar stresi ve kalp hızı',
        'Şiddetli taşikardi ve uç KB’den kaçın'
      ], { dolgu: 'accent-soft', renk: 'accent', baslikRenk: 'accent' });
    } else if (i === 2) {
      s += kart(S, 14, y1, cw, 140, 'Klinikte tablo', [
        'KH 130/dk · KB 220/140 mmHg',
        'EKG’de ST segment yükselmeleri',
        '“Nitrogliserin” başlanır, volatil artırılır',
        'Ayırıcı: feokromositoma, MH, tiroit fırtınası'
      ], { dolgu: 'warn-soft', renk: 'warn', baslikRenk: 'warn' });
      s += kart(S, d ? 14 : 328, d ? y1 + 152 : y1, cw, 140, 'Etiketleme uyumsuzluğu', [
        'İnfüzyon seti etiketi: “Nitrogliserin”',
        'İnfüzyon torbası etiketi: “Epinefrin”',
        'Hasta vazodilatör yerine',
        'epinefrin infüzyonu almaktadır'
      ], { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit' });
    } else if (i === 3) {
      s += kart(S, 14, y1, cw, 146, 'Metoprolol (IV 1 mg artım)', [
        'β₁ bloker → kalp hızını 115/dk’ya düşürür',
        'α aracılı vazokonstriksiyonu kesmez',
        'Sonuç: taşikardi azalır, KB yüksek kalır',
        '(KB 220/140 mmHg değişmeden sürer)'
      ], { dolgu: 'accent-soft', renk: 'accent', baslikRenk: 'accent' });
      s += kart(S, d ? 14 : 328, d ? y1 + 158 : y1, cw, 146, 'Aritmi ve çöküş (VT → VF)', [
        'Aşırı epinefrin → ventriküler taşikardi',
        'KB hızla düşer; amiodaron + defibrilatör',
        'Ritim ventriküler fibrilasyona döner',
        'Ek olasılık: sağ ventrikülde SVK ucu'
      ], { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit' });
    } else {
      s += kart(S, 14, y1, cw, 140, 'Birleşen hata etkenleri', [
        'Yanlış ilaç etiketleri',
        'Yetersiz hazırlık ve teknik aksaklıklar',
        'Bilgi eksiklikleri',
        'Uygulayıcı yorgunluğu / dikkat dağınıklığı'
      ], { dolgu: 'warn-soft', renk: 'warn', baslikRenk: 'warn' });
      s += kart(S, d ? 14 : 328, d ? y1 + 152 : y1, cw, 140, 'İyatrojenik riski önleme', [
        'Hastane politikalarına uyum',
        'Kontrol listeleri ve doğrulamalar',
        'Hasta kimliği doğrulama işlemleri',
        'Cerrahi ve bölgesel blok güvenlik molaları'
      ], { dolgu: 'ok-soft', renk: 'ok', baslikRenk: 'ok' });
    }
    return s;
  }

  VIZ.kl27d_olgu = (el) => SEKIL.adim(el, {
    baslik: 'İntraoperatif taşikardi ve hipertansiyon olgusu: mekanizma ve kök neden',
    vb: [640, 260],
    vbDar: [360, 420],
    oto: false,
    adimlar: OL_AD.map((ad, i) => ({ ad, metin: OL_METIN[i], ciz: (S) => olguCiz(S, i) }))
  });
})();
