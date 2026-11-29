(function () {
  'use strict';
  const VIZ = window.VIZ;

  function kutuBlok(S, x, y, w, baslik, satirlar, o = {}) {
    const lh = o.lh || 18;
    const sat = [];
    const maxCh = S.dar ? 38 : 66;
    satirlar.forEach((l) => {
      if (l.length <= maxCh) { sat.push(l); return; }
      const words = l.split(' ');
      let cur = '';
      words.forEach((wd) => {
        if ((cur + ' ' + wd).trim().length > maxCh && cur) { sat.push(cur); cur = wd; }
        else cur = cur ? cur + ' ' + wd : wd;
      });
      if (cur) sat.push(cur);
    });
    const h = 34 + lh * sat.length;
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'clin-soft', renk: o.renk || 'clin', w: o.w || 1.6 });
    s += S.t(x + 12, y + 21, baslik, { c: 'b', renk: o.baslikRenk || 'ink' });
    sat.forEach((l, j) => { s += S.t(x + 12, y + 42 + lh * j, l, { c: o.sc || '' }); });
    return { s, h };
  }

  /* ---------- 1) Sagittal oküler ve orbita anatomisi (SEKIL.cizim) ---------- */
  VIZ.kl15a_anatomi = (el) => SEKIL.cizim(el, {
    baslik: 'Göz küresi ve orbita sagittal anatomisi',
    giris: 'Şematik çizim. Bir numaraya ya da yapı adına dokunarak göz içi basıncı, ilaç emilimi ve gaz kabarcığıyla ilişkisini görün. [[K7 s. 1445–1450]]',
    gorunumler: [{
      ad: 'Sagittal kesit',
      resim: 'img/klinik/15a-okuler-anatomi.webp',
      en: 1024,
      boy: 765,
      noktalar: [
        { x: 238, y: 375, ad: 'Kornea ve ön kamara', metin: 'Kornea perforasyonu veya açık göz cerrahisinde göz içi basıncı atmosfer basıncına yaklaşır ve basınç artışı aköz sıvının yara yerinden boşalmasına yol açabilir. Epinefrinin doğrudan ön kamaraya verilmesi kardiyovasküler toksisiteyle ilişkilendirilmemiştir. [[K7 s. 1446]][[K7 s. 1451]]' },
        { x: 274, y: 245, ad: 'Ön kamara açısı (aköz dışa akımı)', metin: 'Aköz hümör dışa akımının engellenmesi glokoma ve göz içi basıncının normal 12–20 mm Hg aralığının üzerine çıkmasına yol açar. Topikal antikolinerjiklerin oluşturduğu midriyazis açı kapanması glokomunu tetikleyebilir veya ağırlaştırabilir. [[K7 s. 1445]][[K7 s. 1447]]' },
        { x: 272, y: 310, ad: 'İris ve pupilla', metin: 'İnhalasyon anesteziklerinin sağladığı pupilla konstriksiyonu aköz sıvının dışa akımını kolaylaştırarak göz içi basıncının düşmesine katkıda bulunur. [[K7 s. 1446]]' },
        { x: 318, y: 222, ad: 'Siliyer cisim', metin: 'Topikal selektif olmayan β-adrenerjik antagonist timolol, aköz hümör üretimini azaltarak göz içi basıncını düşürür. [[K7 s. 1451]]' },
        { x: 320, y: 375, ad: 'Lens', metin: 'Katarakt ekstraksiyonu ve sekonder göz içi lens implantasyonu göz küresinin açıldığı cerrahi işlemler arasındadır. [[K7 s. 1446]]' },
        { x: 230, y: 542, ad: 'Konjonktival kese ve kapak kenarı', metin: 'Topikal göz damlaları konjonktival kese ve nazolakrimal kanal mukozasındaki damarlardan intravenöz ile subkutan enjeksiyon arası bir hızla sistemik emilir. Göz kırpma basıncı 5 mm Hg, kapakların zorlu sıkılması ise 50 mm Hg’dan fazla artırabilir. [[K7 s. 1443]][[K7 s. 1446]][[K7 s. 1450]]' },
        { x: 525, y: 405, ad: 'Vitreus boşluğu', metin: 'Açık göz küresi varlığında göz içi basıncındaki artış vitreusun yara yerinden dışarı çıkmasına (ekstrüzyon) neden olarak görmeye kalıcı zarar verebilir. [[K7 s. 1443]][[K7 s. 1446]]' },
        { x: 577, y: 136, ad: 'İntravitreal gaz kabarcığı', metin: 'Vitreus cerrahisinde ayrılmış retinanın düzleşmesi için enjekte edilen hava veya sülfür hekzaflorür kabarcığı, nitröz oksit solunurken kanda 35 kat fazla çözünen N₂O’nun içeri difüzyonuyla genişleyip göz içi basıncını yükseltebilir. [[K7 s. 1449]]' },
        { x: 780, y: 255, ad: 'Koroid tabaka', metin: 'Venöz basınç yükseldiğinde aköz drenajı azalır ve koroidal kan hacmi artarak göz içi basıncını yükseltir; inhalasyon anestezikleri ise kan basıncını düşürerek koroidal hacmi azaltır. [[K7 s. 1445–1446]]' },
        { x: 794, y: 382, ad: 'Retina', metin: 'Oftalmik arter basıncı düşük hastalarda kısa süreli basınç artışları bile retinal iskemiye yol açabilir; N₂O kesilince N₂O–SF₆ kabarcığının hızla emilmesi yeni bir retina dekolmanını tetikleyebilir. [[K7 s. 1446]][[K7 s. 1449]]' },
        { x: 720, y: 72, ad: 'Ekstraoküler kas (rektus)', metin: 'Ekstraoküler kas miyositleri birden fazla nöromüsküler kavşak içerir; süksinilkolin uzun süreli kontraktürle göz içi basıncını 5–10 mm Hg artırır. Bu kaslara traksiyon uygulanması okülokardiyak refleksi tetikler. [[K7 s. 1447–1448]]' },
        { x: 845, y: 472, ad: 'Optik sinir ve kılıfı', metin: 'Retrobulber blok sonrası apne sendromu, büyük olasılıkla lokal anesteziğin optik sinir kılıfına enjekte edilip beyin omurilik sıvısına yayılmasından kaynaklanır. [[K7 s. 1444]]' }
      ]
    }]
  });

  /* ---------- 2) İlaçlar ve mekanik etkenlerin GİB'e etkisi (SEKIL.sahne) ---------- */
  const GIB_DATA = {
    inh: {
      rozet: ['GİB ↓ (derinlikle orantılı)', 'ok-soft', 'ok'],
      sol: ['Üç eşzamanlı mekanizma', ['Kan basıncı ↓ → koroidal kan hacmi ↓', 'Ekstraoküler kas gevşemesi → duvar gerilimi ↓', 'Pupilla konstriksiyonu → aköz dışa akımı ↑']],
      sag: ['Tablo 36-3', ['Volatil ajanlar: GİB ↓↓', 'Nitröz oksit: GİB ↓', 'Düşüş anestezi derinliğiyle orantılı']],
      metin: 'İnhalasyon anestezikleri anestezi derinliğiyle orantılı olarak göz içi basıncını düşürür: kan basıncını ve koroidal hacmi azaltır, ekstraoküler kasları gevşetir ve pupilla konstriksiyonuyla aköz dışa akımını kolaylaştırır. [[K7 s. 1446]]'
    },
    iv: {
      rozet: ['Çoğu GİB ↓ · Ketamin istisna', 'warn-soft', 'warn'],
      sol: ['Propofol, benzodiazepin, opioid', ['Propofol ve benzodiazepinler: GİB ↓↓', 'Opioidler: GİB ↓', '(Tablo 36-3)']],
      sag: ['Ketamin istisnası', ['Genellikle arteriyel kan basıncını yükseltir', 'Ekstraoküler kasları gevşetmez', 'Tablo 36-3: ? (çelişkili raporlar)']],
      metin: 'İntravenöz anesteziklerin çoğu göz içi basıncını azaltır; istisnası genellikle arteriyel kan basıncını yükselten ve ekstraoküler kasları gevşetmeyen ketamindir. [[K7 s. 1446–1447]]'
    },
    anti: {
      rozet: ['Topikal risk ↑ · Sistemik nötr', 'basic-soft', 'basic'],
      sol: ['Topikal antikolinerjik damlalar', ['Pupilla dilatasyonu (midriyazis) yapar', 'Açı kapanması glokomunu tetikleyebilir', 'veya mevcut tabloyu ağırlaştırabilir']],
      sag: ['Sistemik atropin / glikopirolat', ['Premedikasyonda IV/sistemik kullanım', 'Glokomlu hastalarda bile GİB artışıyla', 'ilişkili bulunmamıştır']],
      metin: 'Topikal antikolinerjikler midriyazis yaparak açı kapanması glokomunu tetikleyebilir; buna karşın premedikasyon için sistemik verilen atropin veya glikopirolat glokom hastalarında bile göz içi hipertansiyonu yapmaz. [[K7 s. 1447]]'
    },
    sux: {
      rozet: ['Süksinilkolin: +5–10 mm Hg (5–10 dk)', 'crit-soft', 'crit'],
      sol: ['Fizyoloji ve iki ölçüm tuzağı', ['Çoklu NMK’lı ekstraoküler kas kontraktürü', 'Glokom EUA’da GİB yanlış yüksek ölçülür', 'Şaşılıkta zorlu düksiyon testi bozulabilir']],
      sag: ['Açık göz ve nondepolarizanlar', ['Yüzlerce hastada içerik çıkışı görülmemiş', 'Kontrendike değil, RSI için saklanması önerilir', 'Nondepolarizanlar: 0/↓, artırmaz']],
      metin: 'Süksinilkolin 5–10 dakika boyunca GİB’i 5–10 mm Hg artırır ve glokom muayenesi ile zorlu düksiyon testini bozabilir; açık gözde kontrendike değildir ancak hızlı seri indüksiyon için saklanması önerilir. Nondepolarizanlar GİB’i artırmaz. [[K7 s. 1443]][[K7 s. 1447–1448]]'
    },
    fiz: {
      rozet: ['Dış bası ve venöz artış: GİB ↑↑', 'crit-soft', 'crit'],
      sol: ['Hemodinami ve ventilasyon', ['Venöz basınç ↑ → aköz drenaj ↓ + koroid hacmi ↑', 'Öksürme, laringoskopi, entübasyon, Trendelenburg', 'Göz kırpma +5 mm Hg; sıkma >50 mm Hg']],
      sag: ['Dıştan küre basısı ve iskemi', ['Yanlış maske, yüzüstü pozisyon, retrobulber kanama', 'Oftalmik arter basıncı düşükse (hipotansiyon/', 'ateroskleroz) kısa artış bile retinal iskemi yapar']],
      metin: 'Normal GİB 12–20 mm Hg’dır; venöz basınç artışı, hava yolu tıkanıklığı, öksürük, yanlış maske/yüzüstü basısı ve sıkı göz kapama (>50 mm Hg) GİB’i belirgin artırarak düşük oftalmik arter basıncında retinal iskemiye yol açabilir. [[K7 s. 1445–1446]]'
    }
  };
  VIZ.kl15a_gib_ilac = (el) => SEKIL.sahne(el, {
    baslik: 'Göz içi basıncını etkileyen ilaçlar ve mekanik etkenler',
    vb: [640, 260], vbDar: [380, 380],
    secenek: {
      id: 'g', ad: 'Etken grubu',
      liste: [
        { d: 'inh', ad: 'İnhalasyon ajanları' },
        { d: 'iv', ad: 'İV ajanlar & Ketamin' },
        { d: 'anti', ad: 'Antikolinerjikler' },
        { d: 'sux', ad: 'Süksinilkolin & NMB' },
        { d: 'fiz', ad: 'Basınç & Mekanik' }
      ]
    },
    ciz: (S, t, p) => {
      const d = GIB_DATA[p.g];
      const W = S.w, dar = S.dar;
      let s = S.rozet(W / 2, 22, d.rozet[0], { dolgu: d.rozet[1], renk: d.rozet[2] });
      if (dar) {
        const b1 = kutuBlok(S, 12, 48, W - 24, d.sol[0], d.sol[1], { dolgu: 'basic-soft', renk: 'basic' });
        const b2 = kutuBlok(S, 12, 48 + b1.h + 14, W - 24, d.sag[0], d.sag[1], { dolgu: d.rozet[1], renk: d.rozet[2] });
        return s + b1.s + b2.s;
      }
      const cw = (W - 44) / 2;
      s += kutuBlok(S, 16, 52, cw, d.sol[0], d.sol[1], { dolgu: 'basic-soft', renk: 'basic' }).s;
      s += S.ok([[16 + cw + 2, 108], [16 + cw + 10, 108]], { renk: 'muted' });
      s += kutuBlok(S, 28 + cw, 52, cw, d.sag[0], d.sag[1], { dolgu: d.rozet[1], renk: d.rozet[2] }).s;
      return s;
    },
    metin: (p) => GIB_DATA[p.g].metin
  });

  /* ---------- 3) Okülokardiyak refleks (SEKIL.adim) ---------- */
  const OCR_ADIM = [
    {
      ad: '1. Uyarını durdur',
      metin: 'Cerrah derhâl bilgilendirilir ve kalp hızı düzelene kadar cerrahi uyarı (traksiyon, bası) durdurulur. [[K7 s. 1448]]',
      kutu: ['1. Adım: Cerrahi Uyarının Durdurulması', 'Cerrahı hemen uyar → EOK traksiyonunu / küre basısını kes', 'Kalp hızı normale dönene kadar bekle · Çocuk şaşılıkta en sık'],
      renk: 'crit'
    },
    {
      ad: '2. Solunum & derinlik',
      metin: 'Yeterli ventilasyon, oksijenasyon ve anestezi derinliği doğrulanır. [[K7 s. 1448–1449]]',
      kutu: ['2. Adım: Ventilasyon, Oksijenasyon ve Derinlik', 'Oksijenasyon ve ventilasyonun yeterli olduğunu doğrula', 'Anestezi derinliğini gözden geçir (derin inhalasyon baskılayabilir)'],
      renk: 'warn'
    },
    {
      ad: '3. IV atropin',
      metin: 'Bradikardi sürerse intravenöz atropin (10 mcg/kg) uygulanır; koroner arter hastalığı olasılığı varsa taşikardiye bağlı iskemi riski gözetilir. [[K7 s. 1448–1449]]',
      kutu: ['3. Adım: İnatçı Bradikardide IV Atropin', 'Doz: 10 mcg/kg IV (traksiyon öncesi IV koruma IM’den etkili)', 'Uyarı: KAH’ta miyokard iskemisi · VT ve VF bildirilmiştir'],
      renk: 'accent'
    },
    {
      ad: '4. Rektus infiltrasyonu',
      metin: 'Dirençli (rekalstiran) ataklarda rektus kaslarına lokal anestezik infiltrasyonu uygulanır; retrobulber blok da refleksi önleyebilir ama kendisi de tetikleyebilir. [[K7 s. 1448–1449]]',
      kutu: ['4. Adım: Dirençli Atakta Kas İnfiltrasyonu', 'Rektus kaslarına lokal anestezik infiltrasyonu yapılır', 'Sinüs arresti veya ventriküler fibrilasyon olasılığı izlenir'],
      renk: 'clin'
    }
  ];
  VIZ.kl15a_ocr_adim = (el) => SEKIL.adim(el, {
    baslik: 'Okülokardiyak refleks arkı ve 4 adımlı yönetim',
    vb: [640, 275], vbDar: [380, 380], oto: false,
    ortak: (S) => {
      if (S.dar) {
        return [
          S.kutu(12, 10, 356, 44, { yazi: ['Uyaran: EOK traksiyonu · bası · blok · travma'], yc: 'k b', dolgu: 'warn-soft', renk: 'warn' }),
          S.ok([[190, 56], [190, 72]], { renk: 'muted' }),
          S.kutu(12, 74, 168, 44, { yazi: ['Afferent: V1', '(Trigeminal)'], yc: 'k b', dolgu: 'basic-soft', renk: 'basic' }),
          S.ok([[182, 96], [198, 96]], { renk: 'muted' }),
          S.kutu(200, 74, 168, 44, { yazi: ['Efferent: Vagus', '→ Bradikardi / Arrest'], yc: 'k b', dolgu: 'crit-soft', renk: 'crit' }),
          S.ok([[190, 120], [190, 144]], { renk: 'muted' })
        ].join('');
      }
      return [
        S.kutu(16, 16, 186, 54, { yazi: ['Tetikleyici Uyaran', 'EOK traksiyonu · bası · blok'], yc: 'k b', dolgu: 'warn-soft', renk: 'warn' }),
        S.ok([[204, 43], [224, 43]], { renk: 'muted' }),
        S.kutu(226, 16, 178, 54, { yazi: ['Afferent Yolak', 'Trigeminal sinir (V1)'], yc: 'k b', dolgu: 'basic-soft', renk: 'basic' }),
        S.ok([[406, 43], [426, 43]], { renk: 'muted' }),
        S.kutu(428, 16, 196, 54, { yazi: ['Vagal Efferent Yanıt', 'Bradikardi · Ektopi · Arrest · VF'], yc: 'k b', dolgu: 'crit-soft', renk: 'crit' }),
        S.ok([[320, 72], [320, 96]], { renk: 'muted' })
      ].join('');
    },
    adimlar: OCR_ADIM.map((a) => ({
      ad: a.ad,
      metin: a.metin,
      ciz: (S) => {
        const y = S.dar ? 148 : 100;
        const w = S.w - 24;
        return kutuBlok(S, 12, y, w, a.kutu[0], a.kutu.slice(1), { dolgu: a.renk + '-soft', renk: a.renk }).s;
      }
    }))
  });

  /* ---------- 4) Göz içi gaz genişlemesi (SEKIL.grafik) ---------- */
  function sf6Hacim(x, mod) {
    if (mod === 'n2o') {
      if (x <= 30) return 1 + 1.95 * (1 - Math.exp(-x / 10));
      return 1 + 1.95 * (1 - Math.exp(-3)) - 2.1 * (1 - Math.exp(-(x - 30) / 10));
    }
    return 1 + 0.04 * (x / 60);
  }
  VIZ.kl15a_gaz_grafik = (el) => SEKIL.grafik(el, {
    baslik: 'İntravitreal SF₆ kabarcığı (1 mL): N₂O etkisi (şematik)',
    vb: [640, 320], vbDar: [380, 350],
    x: { min: 0, max: 60, ad: 'Süre (dakika)', adimlar: [0, 15, 30, 45, 60] },
    y: { min: 0, max: 3.5, ad: 'Kabarcık hacmi (mL)', adimlar: [0, 1, 2, 3] },
    secenek: {
      id: 'mod', ad: 'N₂O durumu',
      liste: [
        { d: 'n2o', ad: '%70 N₂O açık (0–30 dk) → 30. dk kesildi' },
        { d: 'yok', ad: 'N₂O tamamen kapalı' },
        { d: 'kes', ad: 'Enjeksiyondan ≥15 dk önce N₂O kesildi' }
      ]
    },
    bolgeler: (p) => p.mod === 'n2o' ? [{ x1: 0, x2: 30, renk: 'crit-soft', ad: 'N₂O açık (GİB ↑)' }, { x1: 30, x2: 60, renk: 'warn-soft', ad: 'N₂O kesildi (çöküş)' }] : [],
    egriler: [
      { f: (x) => sf6Hacim(x, 'yok'), renk: 'ok', ad: 'N₂O yok (~24 sa 2×)', kesik: true, adYer: 0.72 },
      { f: (x, p) => sf6Hacim(x, p.mod), renk: 'crit', ad: 'Etkin hacim', goster: (p) => p.mod === 'n2o', adYer: 0.42 },
      { f: (x, p) => sf6Hacim(x, p.mod), renk: 'basic', ad: '≥15 dk önce kesildi', goster: (p) => p.mod === 'kes', adYer: 0.6 }
    ],
    dikey: (p) => p.mod === 'n2o' ? [{ x: 30, ad: '30 dk', renk: 'warn' }] : [],
    yatay: () => [{ y: 1, ad: '1 mL', renk: 'muted' }],
    noktalar: (p) => p.mod === 'n2o'
      ? [{ x: 30, y: sf6Hacim(30, 'n2o'), ad: '~3× (GİB 2×)', renk: 'crit' }, { x: 46, y: sf6Hacim(46, 'n2o'), ad: 'Hızlı emilim', renk: 'warn' }]
      : [{ x: 42, y: sf6Hacim(42, p.mod), ad: 'Genişleme yok', renk: 'ok' }],
    okuma: (p) => {
      if (p.mod === 'n2o') return '%70 inspire N₂O, 1 mL SF₆ kabarcığının hacmini 30 dakikada neredeyse üç katına ve kapalı gözde basıncı iki katına çıkarabilir; N₂O sonradan kesilince N₂O–SF₆ karışımı geri emilir ve basınç düşüşü yeni retina dekolmanını tetikleyebilir. [[K7 s. 1449]]';
      if (p.mod === 'kes') return 'Hava veya sülfür hekzaflorür enjeksiyonundan en az 15 dakika önce nitröz oksidin kesilmesi göz içi gaz genişlemesi komplikasyonlarını önleyebilir. [[K7 s. 1443]][[K7 s. 1449]]';
      return 'N₂O kullanılmazsa SF₆ kabarcığı solunan havadaki azotun yavaş difüzyonuyla 24 saatte iki katına çıkar ve büyük hacimli saf SF₆ verilmedikçe genellikle GİB artışı yapmaz; N₂O’dan hava için 5 gün, SF₆ için 10 gün boyunca kaçınılması önerilir. [[K7 s. 1449]]';
    }
  });

  /* ---------- 5) Topikal oftalmik ilaçların sistemik emilimi (SEKIL.sahne) ---------- */
  const DAMLA = {
    fen: {
      rozet: ['%10’luk 1 damla ≈ 5 mg (IV dozun 50–100 katı)', 'crit-soft', 'crit'],
      sol: ['Mukoza emilimi ve doz kıyası', ['1 damla (~1/20 mL) %10 fenilefrin ≈ 5 mg', 'Erişkin hipotansiyonda IV doz: 0,05–0,1 mg', 'Emilim hızı: IV ile subkutan enjeksiyon arası']],
      sag: ['Yaş grupları ve güvenlik sınırı', ['Pediatrik ve geriatrik hastalarda toksisite riski yüksek', 'Bu gruplarda en fazla %2,5 çözelti kullanılmalı', 'Hipertansiyon, taşikardi ve disritmi yapabilir']],
      metin: 'Bir damla (%10) fenilefrin yaklaşık 5 mg ilaç içerir; bu miktar erişkinde akut hipotansiyonda verilen 0,05–0,1 mg İV dozu kat kat aşar. Pediatrik ve geriatrik hastalarda en fazla %2,5’lik çözelti kullanılmalıdır. [[K7 s. 1443]][[K7 s. 1450]]'
    },
    eko: {
      rozet: ['Plazma kolinesteraz inhibisyonu: 3–7 hafta', 'warn-soft', 'warn'],
      sol: ['Nöromüsküler etki', ['Geri dönüşümsüz kolinesteraz inhibitörü', 'Süksinilkolin ve mivakuryum paralizisi uzar', 'Genellikle 20–30 dk’yı aşmaz; apne olası değil']],
      sag: ['Muskarinik etki ve süre', ['Kesildikten sonra inhibisyon 3–7 hafta sürer', 'İndüksiyonda bradikardi ve bronkospazm yapabilir', 'Muskarinik etkiler IV atropin/glikopirolatla önlenir']],
      metin: 'Ekotiyofat sistemik emilimle plazma kolinesterazını 3–7 hafta boyunca inhibe ederek süksinilkolin ve mivakuryum etkisini uzatır (genellikle 20–30 dakikayı aşmaz); bradikardi gibi muskarinik etkiler İV antikolinerjiklerle önlenebilir. [[K7 s. 1444]][[K7 s. 1450–1451]]'
    },
    tim: {
      rozet: ['Atropine dirençli bradikardi & bronkospazm', 'crit-soft', 'crit'],
      sol: ['Etki mekanizması ve kullanım', ['Selektif olmayan β-adrenerjik antagonist', 'Aköz hümör üretimini azaltarak GİB’i düşürür', 'Glokom tedavisinde yaygın topikal damla']],
      sag: ['Genel anestezi altındaki riskler', ['Sıklıkla kalp hızını azaltır', 'Nadiren atropine dirençli bradikardi, hipotansiyon, bronkospazm', 'Tablo 36-4: astım, konjestif kalp yetmezliği']],
      metin: 'Selektif olmayan β-bloker timolol aköz üretimini azaltır ve sıklıkla kalp hızını düşürür; genel anestezi sırasında nadiren atropine dirençli bradikardi, hipotansiyon ve bronkospazmla ilişkilendirilmiştir; Tablo 36-4 astım ve konjestif kalp yetmezliğini de sayar. [[K7 s. 1450–1451]]'
    },
    epi: {
      rozet: ['Topikal HT/aritmi · Ön kamara güvenli', 'warn-soft', 'warn'],
      sol: ['Topikal damla uygulaması', ['Sempatik agonist (midriyazis, GİB ↓)', 'Hipertansiyon, taşikardi, bradikardi, baş ağrısı', 'Ventriküler aritmiler halotan ile güçlenir']],
      sag: ['Doğrudan ön kamara instilasyonu', ['Epinefrinin doğrudan gözün ön kamarasına', 'damlatılması kardiyovasküler toksisiteyle', 'ilişkilendirilmemiştir']],
      metin: 'Epinefrin göz damlaları hipertansiyon, taşikardi ve halotanın güçlendirdiği ventriküler aritmilere yol açabilir; epinefrinin doğrudan ön kamaraya damlatılması ise kardiyovasküler toksisiteyle ilişkilendirilmemiştir. [[K7 s. 1450–1451]]'
    },
    ant: {
      rozet: ['Santral antikolinerjik sendrom & asidoz', 'basic-soft', 'basic'],
      sol: ['Atropin, skopolamin, siklopentolat', ['Atropin / skopolamin: santral antikolinerjik sendrom', 'Siklopentolat: dezoryantasyon, psikoz, konvülsiyon', 'Asetilkolin (miyozis): bronkospazm, bradikardi, HT↓']],
      sag: ['Asetazolamid (karbonik anhidraz inh.)', ['Aköz üretimini ve GİB’i azaltır', 'Sistemik yan etki: diürez', 've hipokalemik metabolik asidoz']],
      metin: 'Tablo 36-4’te atropin ve skopolamin santral antikolinerjik sendromla, siklopentolat dezoryantasyon/psikoz/konvülsiyonla, asetilkolin bronkospazm/bradikardi/hipotansiyonla, asetazolamid ise diürez ve hipokalemik metabolik asidozla ilişkilendirilir. [[K7 s. 1450]]'
    }
  };
  VIZ.kl15a_damla_emilim = (el) => SEKIL.sahne(el, {
    baslik: 'Topikal oftalmik ilaçların sistemik emilimi ve toksisitesi',
    vb: [640, 260], vbDar: [380, 380],
    secenek: {
      id: 'ilac', ad: 'Oftalmik ilaç',
      liste: [
        { d: 'fen', ad: 'Fenilefrin' },
        { d: 'eko', ad: 'Ekotiyofat' },
        { d: 'tim', ad: 'Timolol' },
        { d: 'epi', ad: 'Epinefrin' },
        { d: 'ant', ad: 'Antikolinerjik & Asetazolamid' }
      ]
    },
    ciz: (S, t, p) => {
      const d = DAMLA[p.ilac], W = S.w, dar = S.dar;
      let s = S.rozet(W / 2, 22, d.rozet[0], { dolgu: d.rozet[1], renk: d.rozet[2] });
      if (dar) {
        const b1 = kutuBlok(S, 12, 48, W - 24, d.sol[0], d.sol[1], { dolgu: 'clin-soft', renk: 'clin' });
        const b2 = kutuBlok(S, 12, 48 + b1.h + 14, W - 24, d.sag[0], d.sag[1], { dolgu: d.rozet[1], renk: d.rozet[2] });
        return s + b1.s + b2.s;
      }
      const cw = (W - 44) / 2;
      s += kutuBlok(S, 16, 52, cw, d.sol[0], d.sol[1], { dolgu: 'clin-soft', renk: 'clin' }).s;
      s += kutuBlok(S, 28 + cw, 52, cw, d.sag[0], d.sag[1], { dolgu: d.rozet[1], renk: d.rozet[2] }).s;
      return s;
    },
    metin: (p) => DAMLA[p.ilac].metin
  });

  /* ---------- 6) Genel anestezi akışı & Oral RAE tüpü (SEKIL.adim) ---------- */
  function raeCiz(S) {
    const ox = S.dar ? 12 : 24, oy = S.dar ? 10 : 12;
    let s = '';
    if (S.dar) {
      s += S.kutu(ox, oy, 356, 130, { dolgu: 'paper', renk: 'line' });
      s += S.cizgi([[52, 72], [118, 72], [142, 92], [142, 128]], { renk: 'clin', w: 10 });
      s += S.cizgi([[52, 72], [118, 72], [142, 92], [142, 128]], { renk: 'paper', w: 4 });
      s += S.daire(122, 74, 5, { dolgu: 'warn-soft', renk: 'warn' });
      s += S.t(44, 42, 'Cerrahi alan (göz)', { c: 'k b', renk: 'accent' });
      s += S.t(122, 56, 'Diş düzeyi (90°)', { a: 'middle', c: 'k', renk: 'warn' });
      s += S.t(160, 114, 'Oral RAE çıkışı (çeneye)', { c: 'k b', renk: 'clin' });
      s += kutuBlok(S, 12, 154, 356, 'Hava Yolu Güvenliği ve Oral RAE Tüpü', ['Kıvrılma, devre ayrılması ve istem dışı ekstübasyon riski', 'Preformed oral RAE tüpü kıvrılmayı en aza indirir', 'Yakın pulse oksimetri, kapnografi ve EKG zorunludur']).s;
      return s;
    }
    s += S.kutu(16, 16, 260, 178, { dolgu: 'paper', renk: 'line' });
    s += S.t(146, 36, 'Oral RAE Tüpü (Şematik)', { a: 'middle', c: 'b' });
    s += S.daire(95, 76, 14, { dolgu: 'accent-soft', renk: 'accent' }) + S.t(120, 80, 'Göz / cerrahi alan', { c: 'k b', renk: 'accent' });
    s += S.cizgi([[68, 116], [136, 116], [164, 136], [164, 180]], { renk: 'clin', w: 12 });
    s += S.cizgi([[68, 116], [136, 116], [164, 136], [164, 180]], { renk: 'paper', w: 5 });
    s += S.daire(142, 118, 6, { dolgu: 'warn-soft', renk: 'warn' });
    s += S.t(148, 102, 'Diş hizasında dik açılı kıvrım', { c: 'k', renk: 'warn' });
    s += S.t(178, 168, 'Çeneye çıkış', { c: 'k b', renk: 'clin' });
    s += kutuBlok(S, 290, 16, 334, 'Hava Yolundan Uzak Konumlanma', ['Cerrah hava yoluna yakın çalışır: tüp kıvrılması,', 'devre ayrılması ve istem dışı ekstübasyon artar', 'Oral RAE (Ring-Adair-Elwyn) tüpü kıvrılmayı azaltır', 'Yakın SpO₂, kapnografi ve EKG izlemi şarttır']).s;
    return s;
  }
  const GA_ADIM = [
    {
      ad: '1. Seçim & premedikasyon',
      metin: 'Genel–lokal seçimi hasta, anesteziyolog ve cerrahça birlikte yapılır; çocuklarda ve uyumsuz hastalarda genel anestezi endikedir. Yaşlıda HT, DM ve KAH, çocukta konjenital bozukluklar gözetilerek premedikasyon dikkatle verilir. [[K7 s. 1444, 1451–1452]]',
      ciz: (S) => kutuBlok(S, 14, 18, S.w - 28, 'Karar, Premedikasyon ve Temel Hazırlık', [
        'Lokal reddi: uyanık kalma/blok korkusu, önceki kötü deneyim',
        'Mikrocerrahide küçük baş hareketi bile yıkıcıdır → çocukta/uyumsuzda GA',
        'Premedikasyon: yaşlıda HT, DM, KAH; çocukta konjenital bozukluklar',
        'Teknikten bağımsız: ASA temel monitörizasyon + hava yolu/resüsitasyon hazır'
      ], { dolgu: 'basic-soft', renk: 'basic' }).s
    },
    {
      ad: '2. Açık göz indüksiyonu',
      metin: 'Açık göz yaralanmasında amaç derin anestezi ve tam paraliziyle öksürük/öğürmesiz sorunsuz indüksiyondur. Laringoskopi yanıtını azaltmak için önceden İV lidokain (1,5 mg/kg), remifentanil (0,5–1 mcg/kg), alfentanil (20 mcg/kg) veya esmolol (0,5–1,5 mg/kg) verilebilir. [[K7 s. 1444, 1452]]',
      ciz: (S) => kutuBlok(S, 14, 18, S.w - 28, 'Rüptüre Göz Küresi İndüksiyonu', [
        'İndüksiyon genelde gözden çok komorbiditelere göre seçilir; açık göz istisnadır',
        'Entübasyon öncesi derin anestezi + tam paralizi sağlanır',
        'Yanıtı baskılama: lidokain 1,5 mg/kg · remifentanil 0,5–1 mcg/kg',
        'veya alfentanil 20 mcg/kg · esmolol 0,5–1,5 mg/kg',
        'Dolu midede RSI gerekir; süksinilkolin vitreus kaybını artırmaz'
      ], { dolgu: 'crit-soft', renk: 'crit' }).s
    },
    {
      ad: '3. Hava yolu & Oral RAE',
      metin: 'Oral RAE (Ring-Adair-Elwyn) endotrakeal tüpün diş düzeyindeki hazır dik açılı kıvrımı tüpün cerrahi alandan uzağa çıkmasını sağlar ve kıvrılma ile tıkanma riskini en aza indirir. [[K7 s. 1452–1453]]',
      ciz: raeCiz
    },
    {
      ad: '4. İdame, ısı & PONV',
      metin: 'Az cerrahi uyarıya karşın hareketi önleyecek anestezi derinliği yaşlılarda hipotansiyon yapabilir (hidrasyon, vazokonstriktör, NMB ile derinlik azaltma). Bebekte baş-ayak örtü altında iyatrojenik hipertermi gelişebilir; EtCO₂ bunu malign hipertermiden ayırır. [[K7 s. 1452–1453]]',
      ciz: (S) => kutuBlok(S, 14, 18, S.w - 28, 'İdame, Termoregülasyon ve PONV', [
        'Yaşlıda hipotansiyon: İV hidrasyon + yeterli derinlik + İV vazokonstriktör',
        'Nondepolarizan NMB derinliği azaltmaya izin verir; blokaj sıkı izlenir',
        'Bebekte tam örtünmeyle ateş yükselebilir → EtCO₂ ile MH ayrımı',
        'Vagal kusma (öz. şaşılıkta) Valsalva/CVP artışı yapar → profilaktik antiemetik'
      ], { dolgu: 'warn-soft', renk: 'warn' }).s
    },
    {
      ad: '5. Ekstübasyon & ağrı',
      metin: 'Orta derecede derin ekstübasyon ve 1–2 dakika önce verilen İV lidokain (1,5 mg/kg) öksürüğü azaltır; %100 O₂ altında spontan solunumda ekstübe edilir. Uyanmada şiddetli ağrı göz içi hipertansiyonu veya kornea abrazyonunu gösterebileceğinden cerrah uyarılmalıdır. [[K7 s. 1454]]',
      ciz: (S) => kutuBlok(S, 14, 18, S.w - 28, 'Sorunsuz Uyanma ve Ağrı Alarmı', [
        'Yara ayrışmasını önlemek için orta derecede derin ekstübasyon',
        '1–2 dk önce İV lidokain 1,5 mg/kg → %100 O₂ spontan ventilasyonda ekstübasyon',
        'Öksürük ve yutma refleksleri dönene dek hava yolu korunur',
        'En ağrılılar: skleral çökertme, enükleasyon, rüptür (mütevazı İV opioid)',
        'Beklenmedik şiddetli ağrı → GİB ↑ / kornea abrazyonu → cerrahı uyar'
      ], { dolgu: 'ok-soft', renk: 'ok' }).s
    }
  ];
  VIZ.kl15a_ga_akis = (el) => SEKIL.adim(el, {
    baslik: 'Oftalmik cerrahide genel anestezi: indüksiyondan ekstübasyona',
    vb: [640, 235], vbDar: [380, 355], oto: false,
    adimlar: GA_ADIM
  });
})();
