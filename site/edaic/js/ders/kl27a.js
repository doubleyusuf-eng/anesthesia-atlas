(function () {
  'use strict';
  const VIZ = window.VIZ;

  function blok(S, x, y, w, baslik, satirlar, o = {}) {
    const h = 34 + 19 * satirlar.length;
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'clin-soft', renk: o.renk || 'clin' });
    s += S.t(x + 12, y + 22, baslik, { c: 'b', renk: o.baslikRenk });
    satirlar.forEach((l, j) => { s += S.t(x + 12, y + 44 + 19 * j, l, { c: 'k' }); });
    return { s, h };
  }

  /* ---------- 1) Kaza zinciri ve temel ilkeler ---------- */
  const ZIN_AD = ['Kaza zinciri', 'İzlem eğilimi', 'Alerji ve lateks', 'Mesleki güvenlik'];
  const ZIN_METIN = [
    'Anestezi ölümlerinin birçoğu rastlantısal koşullar, hatalı değerlendirme ve teknik hataların birleştiği bir kaza zinciriyle oluşur; önlenebilir olayların çoğu cihaz arızasından çok insan hatasıdır. [[K7 s. 2320]]',
    'Kardiyovasküler hasar verici olaylara kıyasla solunumsal olaylara bağlı ölümlerdeki göreli azalma, puls oksimetri ve kapnometri kullanımının artmasına bağlanmıştır. [[K7 s. 2320]]',
    'Gerçek anafilaksi nadir, anafilaktoid reaksiyon çok daha sıktır; klinik olarak ayırt edilemez ve aynı ölçüde yaşamı tehdit eder. Spina bifida, omurilik hasarı ve doğumsal genitoüriner anomalide lateks alerjisi artar; çocukta lateks anafilaksisi yaklaşık 10.000’de 1’dir. [[K7 s. 2320–2321]]',
    'Eser gaz için net zarar kanıtı olmasa da ABD OSHA sınırları N₂O <25 ppm ve halojenli ajan 0,5 ppm (tek başına 2 ppm) sürer; içi boş iğne daha risklidir, anesteziyoloji madde kötüye kullanımında yüksek risklidir ve radyasyonda süre, bariyer ve mesafe esastır. [[K7 s. 2321]]'
  ];
  function zinKutular(S, ak) {
    let s = '';
    const w = S.dar ? 164 : 144;
    ZIN_AD.forEach((ad, k) => {
      const on = k === ak;
      const x = S.dar ? 10 + (k % 2) * 176 : 10 + k * 158;
      const y = S.dar ? 8 + Math.floor(k / 2) * 46 : 12;
      s += S.kutu(x, y, w, 36, { yazi: ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5 });
      if (!S.dar && k < 3) s += S.ok([[x + w + 2, y + 18], [x + w + 12, y + 18]], { renk: 'muted' });
    });
    return s;
  }
  function zinDetay(S, i) {
    const W = S.w, y0 = S.dar ? 112 : 70, x = 10, w = W - 20;
    if (i === 0) {
      if (S.dar) {
        const a = blok(S, x, y0, w, 'Kaza zinciri birleşimi', ['1. Rastlantısal koşullar', '2. Hatalı değerlendirme', '3. Teknik hatalar → ölümcül sonuç'], { dolgu: 'warn-soft', renk: 'warn' });
        return a.s + blok(S, x, y0 + a.h + 12, w, 'Önlenebilir olayların kaynağı', ['İnsan hatası > cihaz arızası', 'Komplikasyon riski hiçbir zaman sıfır olmaz'], { dolgu: 'clin-soft', renk: 'clin' }).s;
      }
      const cw = (w - 14) / 2;
      return blok(S, x, y0, cw, 'Kaza zinciri birleşimi', ['1. Rastlantısal koşullar', '2. Hatalı değerlendirme', '3. Teknik hatalar → ölümcül sonuç'], { dolgu: 'warn-soft', renk: 'warn' }).s
        + blok(S, x + cw + 14, y0, cw, 'Önlenebilir olayların kaynağı', ['İnsan hatası > cihaz arızası', 'Komplikasyon olasılığı asla sıfır değil'], { dolgu: 'clin-soft', renk: 'clin' }).s;
    }
    if (i === 1) {
      const b1 = S.kutu(x, y0, w, 54, { yazi: ['Puls oksimetri + Kapnometri kullanımı arttı'], dolgu: 'ok-soft', renk: 'ok' });
      const ok = S.ok([[W / 2, y0 + 56], [W / 2, y0 + 88]], { renk: 'ok', w: 2.5 });
      const b2 = S.kutu(x, y0 + 92, w, 72, { yazi: ['Solunumsal olaylara bağlı ölümlerde', 'kardiyovasküler olaylara göre göreli azalma'], dolgu: 'basic-soft', renk: 'basic' });
      return b1 + ok + b2;
    }
    if (i === 2) {
      if (S.dar) {
        const a = blok(S, x, y0, w, 'Anafilaksi vs Anafilaktoid', ['Anafilaksi nadir, anafilaktoid çok sık', 'Klinik görünüm ayırt edilemez, eşit tehdit'], { dolgu: 'crit-soft', renk: 'crit' });
        return a.s + blok(S, x, y0 + a.h + 12, w, 'Lateks alerjisi risk grubu', ['Spina bifida · omurilik hasarı · GÜ anomali', 'Çocukta lateks anafilaksisi: 1 / 10.000'], { dolgu: 'warn-soft', renk: 'warn' }).s;
      }
      const cw = (w - 14) / 2;
      return blok(S, x, y0, cw, 'Anafilaksi vs Anafilaktoid', ['Gerçek anafilaksi nadir, anafilaktoid sık', 'Klinik görünüm ayırt edilemez', 'Yaşamı eşit derecede tehdit eder'], { dolgu: 'crit-soft', renk: 'crit' }).s
        + blok(S, x + cw + 14, y0, cw, 'Lateks alerjisi', ['Spina bifida · omurilik hasarı', 'Doğumsal genitoüriner anomaliler', 'Çocukta anafilaksi: ~1 / 10.000'], { dolgu: 'warn-soft', renk: 'warn' }).s;
    }
    if (S.dar) {
      const a = blok(S, x, y0, w, 'Eser gaz ve iğne güvenliği', ['OSHA: N₂O <25 ppm · Halojenli 0,5 (tek 2) ppm', 'İçi boş iğne > dolu iğne (büyük inokülum)', 'Eldiven, iğnesiz ve korumalı sistemler'], { dolgu: 'basic-soft', renk: 'basic' });
      return a.s + blok(S, x, y0 + a.h + 12, w, 'Madde ve radyasyon korunması', ['Anesteziyoloji: madde kötüye kullanım riski', 'Radyasyon: süreyi sınırla · bariyer · mesafe'], { dolgu: 'clin-soft', renk: 'clin' }).s;
    }
    const cw = (w - 14) / 2;
    return blok(S, x, y0, cw, 'Eser gaz ve iğne yaralanması', ['OSHA: N₂O <25 ppm · Halojenli 0,5 ppm', 'Halojenli ajan tek başına ise: 2 ppm', 'İçi boş iğne > dolu cerrahi iğne'], { dolgu: 'basic-soft', renk: 'basic' }).s
      + blok(S, x + cw + 14, y0, cw, 'Madde ve radyasyon', ['Madde kötüye kullanımında yüksek risk', 'Radyasyonda: süreyi kısalt', 'Uygun bariyer ve en uzak mesafe'], { dolgu: 'clin-soft', renk: 'clin' }).s;
  }
  VIZ.kl27a_zincir = (el) => SEKIL.adim(el, {
    baslik: 'Kaza zinciri ve temel güvenlik ilkeleri', vb: [640, 270], vbDar: [360, 390], oto: false,
    adimlar: ZIN_AD.map((ad, i) => ({ ad, metin: ZIN_METIN[i], ciz: (S) => zinDetay(S, i) })),
    ortak: (S, i) => zinKutular(S, i)
  });

  /* ---------- 2) Malpraktisin dört koşulu ---------- */
  const UNSUR = [
    ['tumu', 'Dört koşul birlikte', 'Malpraktis bu dört unsurun aynı anda karşılanmasıyla oluşur; birinin bile eksik kalması hukuki malpraktis tanımını kurmaz. [[K7 s. 2320]][[K7 s. 2322–2323]]'],
    ['yukum', '1. Yükümlülük', 'Uygulayıcının hastaya bakım sağlama zorunluluğu (hekim–hasta ilişkisi) bulunduğunda yükümlülük doğar. [[K7 s. 2322–2323]]'],
    ['ihlal', '2. Yükümlülük ihlali', 'Uygulayıcının yükümlülüğünü yerine getirmemesi, yani bakım standardından sapmasıdır. [[K7 s. 2322–2323]]'],
    ['zarar', '3. Zarar', 'Hasta (davacı) fiziksel, duygusal veya mali bir zarara uğramış olmalıdır. [[K7 s. 2322–2323]]'],
    ['neden', '4. Yakın neden', 'Yükümlülük ihlali olmasaydı hasta bu zararı yaşamayacak idiyse ("olmasaydı" ölçütü) hukuken uygun nedensellik kurulmuş olur. [[K7 s. 2322–2323]]']
  ];
  const UN_DET = {
    tumu: ['Dört unsur aynı anda bulunmalıdır', '1. Hekim–hasta ilişkisi → yükümlülük', '2. Bakım standardından sapma → ihlal', '3. Fiziksel, duygusal veya mali zarar', '4. İhlal olmasaydı zarar doğmazdı'],
    yukum: ['1. Koşul: Hastaya karşı yükümlülük', 'Hekim–hasta ilişkisi kurulduğunda doğar', 'Bakım sağlama sorumluluğu başlar', 'Hazırlık: makul seçeneklerle onam'],
    ihlal: ['2. Koşul: Yükümlülüğün ihlali', 'Kabul edilen bakım standardından sapma', 'Yükümlülüğü yerine getirmeme', 'Standart: makul hekimin yeterli bulduğu bakım'],
    zarar: ['3. Koşul: Hastanın zarara uğraması', 'Zarar fiziksel, duygusal veya mali olabilir', 'Beklenmedik ölüm, felç, beyin hasarı', 'Genç, üretken bireylerde dava çekici'],
    neden: ['4. Koşul: Zararın yakın nedeni', 'Zarar standarttan sapmadan doğmalıdır', 'İhlal olmasaydı zarar doğmayacaktı', 'Haklı talepte parasal tazminat verilir']
  };
  function unsurCiz(S, t, p) {
    const W = S.w, dar = S.dar, ad = [['yukum', '1. Yükümlülük'], ['ihlal', '2. İhlal'], ['zarar', '3. Zarar'], ['neden', '4. Yakın neden']];
    let s = '';
    ad.forEach(([id, et], k) => {
      const on = p.u === 'tumu' || p.u === id;
      const w = dar ? 164 : 140;
      const x = dar ? 10 + (k % 2) * 176 : 12 + k * 158;
      const y = dar ? 10 + Math.floor(k / 2) * 46 : 14;
      s += S.kutu(x, y, w, 36, { yazi: et, dolgu: on ? (id === 'ihlal' || id === 'neden' ? 'warn-soft' : 'accent-soft') : 'paper', renk: on ? (id === 'ihlal' || id === 'neden' ? 'warn' : 'accent') : 'line', w: on ? 2.2 : 1.3 });
      if (!dar && k < 3) s += S.ok([[x + w + 2, y + 18], [x + w + 14, y + 18]], { renk: 'muted' });
    });
    const dy = dar ? 114 : 74;
    const sat = UN_DET[p.u];
    s += blok(S, 10, dy, W - 20, sat[0], sat.slice(1), { dolgu: 'clin-soft', renk: 'clin' }).s;
    s += S.rozet(W / 2, dy + 132, p.u === 'tumu' ? '4/4 koşul sağlanırsa → malpraktis' : (dar ? 'Dördü birlikte gerekir' : 'Tek başına yeterli değil: dördü birlikte gerekir'), { dolgu: 'basic-soft', renk: 'basic' });
    return s;
  }
  VIZ.kl27a_unsur = (el) => SEKIL.sahne(el, {
    baslik: 'Malpraktisin dört hukuki koşulu', vb: [640, 260], vbDar: [360, 310],
    secenek: { id: 'u', ad: 'İncelenecek koşul', liste: UNSUR.map(([d, ad]) => ({ d, ad })) },
    ciz: unsurCiz,
    metin: (p) => UNSUR.find((z) => z[0] === p.u)[2]
  });

  /* ---------- 3) Olumsuz sonuç bildirimi ve taraflar ---------- */
  const BIL_AD = ['İlk bildirim', 'Hasta ve aile', 'Davalı taraflar', 'Resmi bildirim'];
  const BIL_METIN = [
    'Olumsuz sonuç geliştiğinde hastane veya klinik risk yönetimi grubuna ve mesleki sorumluluk sigortacısına derhal haber verilir; bazı poliçeler hata kabulünü yasakladığından kurum ve sigortacı yaklaşımına uyulmalıdır. [[K7 s. 2323]]',
    'Risk yöneticilerinin çoğu olayın açık ve dürüst anlatılmasını savunur; “suç” kabul etmeden üzüntü dile getirilebilir ve görüşmeye risk yönetimi veya bölüm yöneticisinin eşlik etmesi yararlı olur. [[K7 s. 2323]]',
    'Çekişmeli sistemde azami poliçe teminatına ulaşmak ve suçu dışarıda kalanlara yıkmayı önlemek için birden çok hekim ile hastane davalı gösterilir; ayrı sigortacılar varsa taraflar kusuru birbirine yöneltebilir. [[K7 s. 2323–2324]]',
    'Uzlaşmayla biten davalar National Practitioner Data Bank’e (NPDB) bildirilir; tüm malpraktis davaları, uzlaşmalar ve hükümler hastane yetkilendirmesi ile ruhsat başvurularında bildirilmelidir. [[K7 s. 2324]]'
  ];
  function bilKutular(S, ak) {
    let s = '';
    const w = S.dar ? 164 : 144;
    BIL_AD.forEach((ad, k) => {
      const on = k === ak;
      const x = S.dar ? 10 + (k % 2) * 176 : 10 + k * 158;
      const y = S.dar ? 8 + Math.floor(k / 2) * 46 : 12;
      s += S.kutu(x, y, w, 36, { yazi: ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5 });
      if (!S.dar && k < 3) s += S.ok([[x + w + 2, y + 18], [x + w + 12, y + 18]], { renk: 'muted' });
    });
    return s;
  }
  function bilDetay(S, i) {
    const W = S.w, y0 = S.dar ? 112 : 70, x = 10, w = W - 20;
    if (i === 0) {
      return blok(S, x, y0, w, 'Olay sonrası ilk 2 bildirim', [
        '1. Hastane / klinik risk yönetimi grubu',
        '2. Sorumluluk sigortacısı (talep bildirimi)',
        'Bazı poliçeler hata kabulünü yasaklar'
      ], { dolgu: 'warn-soft', renk: 'warn' }).s;
    }
    if (i === 1) {
      return blok(S, x, y0, w, 'Açık görüşme dengesi', [
        'Risk yöneticileri açık anlatımı önerir',
        'Suçu kabul etmeden üzüntü ifade edilebilir',
        'Risk/bölüm yöneticisi eşliği yararlı olabilir'
      ], { dolgu: 'ok-soft', renk: 'ok' }).s;
    }
    if (i === 2) {
      if (S.dar) {
        const a = blok(S, x, y0, w, 'Ortak sigortacı', ['Tüm taraflara tek savunma ekibi'], { dolgu: 'basic-soft', renk: 'basic' });
        return a.s + blok(S, x, y0 + a.h + 12, w, 'Farklı sigortacılar (daha sık)', ['Ayrı avukatlar kusuru dağıtabilir'], { dolgu: 'crit-soft', renk: 'crit' }).s;
      }
      const cw = (w - 14) / 2;
      return blok(S, x, y0, cw, 'Aynı sigortacı sistemi', ['Tüm davalıları tek savunma ekibi', 'temsil eder'], { dolgu: 'basic-soft', renk: 'basic' }).s
        + blok(S, x + cw + 14, y0, cw, 'Ayrı sigortacılar (daha sık)', ['Ayrı avukatlar kusuru başka', 'davalılara yöneltebilir'], { dolgu: 'crit-soft', renk: 'crit' }).s;
    }
    return blok(S, x, y0, w, 'Zorunlu sicil ve yetkilendirme', [
      'Uzlaşmalar → NPDB veri bankasına bildirilir',
      'Dava, uzlaşma, hüküm → hastane yetkilendirme',
      'Ruhsat / görevde bildirmemek sorun doğurabilir'
    ], { dolgu: 'clin-soft', renk: 'clin' }).s;
  }
  VIZ.kl27a_bildirim = (el) => SEKIL.adim(el, {
    baslik: 'Olumsuz sonuç sonrası bildirim ve taraflar', vb: [640, 230], vbDar: [360, 320], oto: false,
    adimlar: BIL_AD.map((ad, i) => ({ ad, metin: BIL_METIN[i], ciz: (S) => bilDetay(S, i) })),
    ortak: (S, i) => bilKutular(S, i)
  });

  /* ---------- 4) Dava süreci: tebligattan temyize ---------- */
  const SUR_AD = ['1. Tebligat', '2. Delil toplama', '3. Yeminli ifade', '4. Değerleme', '5. Yargılama'];
  const SUR_METIN = [
    'Süreç mahkeme çağrı kâğıdının tebliğiyle başlar; sigortacı veya risk yönetimi hukuk danışmanı atar ve hem davacı hem savunma ücretli “bağımsız uzman danışmanlar” seçer. [[K7 s. 2324]]',
    'Delil toplamada (discovery) davacı avukatları tıbbi kayıtlara erişir ve yeminli ifade alır; gerçeğe aykırı beyan ceza davası doğurur. Dava yalnız risk yöneticisi, sigortacı veya avukatla konuşulur. [[K7 s. 2324]]',
    'Duruşma öncesi sorguda (deposition) hâkim yoktur; yalnız avukatlar, ifade veren, zabıt görevlisi ve bazen video kayıt görevlisi bulunur. Sorulara yorum eklemeden sade ve sözcüğü sözcüğüne yanıt verilir. [[K7 s. 2324–2325]]',
    'Delil toplamadan sonra zarar parasallaştırılır; malpraktis kanıtı yoksa özet hüküm (summary judgment) istenebilir. Jüri öngörülemez olduğundan neredeyse her dosyada uzlaşma görüşülür; poliçe üst sınırını aşan tazminat (yargı çevresine göre) kişisel varlıkları riske sokabilir. [[K7 s. 2325]]',
    'Yargılamada voir dire (“görmek, söylemek”) ile jüri seçilir; hekim ve hemşireler genellikle elenir. Jüri kararı aşırı yüksekse hâkim indirebilir; temyizler tıbbi içerikten çok yargılama süreci kusurlarına dayanır. [[K7 s. 2325–2326]]'
  ];
  function surKutular(S, ak) {
    let s = '';
    if (S.dar) {
      SUR_AD.forEach((ad, k) => {
        const on = k === ak;
        const col = k < 3 ? k : k - 3;
        const row = k < 3 ? 0 : 1;
        const w = k < 3 ? 108 : 164;
        const x = k < 3 ? 10 + col * 116 : 10 + col * 176;
        const y = 8 + row * 44;
        s += S.kutu(x, y, w, 34, { yazi: ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.4 });
      });
      return s;
    }
    const w = 116;
    SUR_AD.forEach((ad, k) => {
      const on = k === ak;
      const x = 10 + k * 126;
      s += S.kutu(x, 12, w, 36, { yazi: ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5 });
      if (k < 4) s += S.ok([[x + w + 1, 30], [x + w + 9, 30]], { renk: 'muted' });
    });
    return s;
  }
  function surDetay(S, i) {
    const W = S.w, y0 = S.dar ? 106 : 68, x = 10, w = W - 20;
    const kutular = [
      ['Çağrı kâğıdı ve uzman incelemesi', [
        'Tebligat → sigortacı / risk avukat atar',
        'Ücretli bağımsız uzmanlar dosyayı inceler',
        'Aynı dosyadan çok zıt görüşler çıkabilir'
      ], 'basic-soft', 'basic'],
      ['Delil toplama (discovery) ve gizlilik', [
        'Davacı kayıtları alır, yeminli tanık dinler',
        'Yalan yere yemin ceza sorumluluğu doğurur',
        'Dava yalnız avukat/sigortacı/riskle konuşulur'
      ], 'warn-soft', 'warn'],
      ['Yeminli ifade (deposition)', [
        'Hâkim yok: avukatlar, zabıt görevlisi, video',
        'Avukatınız hazırlar ve itiraz eder',
        'Sade ve sözcüğü sözcüğüne yanıt verilir'
      ], 'clin-soft', 'clin'],
      ['Değerleme, özet hüküm ve uzlaşma', [
        'Acı, eş birlikteliği ve ücret kaybı hesaplanır',
        'Kanıt yoksa özet hükümle çıkarılma istenebilir',
        'Poliçe sınırı üstünde kişisel varlık riski'
      ], 'crit-soft', 'crit'],
      ['Voir dire, jüri kararı ve temyiz', [
        'Voir dire: hekim ve hemşireler genelde elenir',
        'Standart bakımda bile aleyhte karar çıkabilir',
        'Temyizler tıbbi değil süreç kusuruna dayanır'
      ], 'accent-soft', 'accent']
    ];
    const [b, sat, d, r] = kutular[i];
    return blok(S, x, y0, w, b, sat, { dolgu: d, renk: r }).s;
  }
  VIZ.kl27a_surec = (el) => SEKIL.adim(el, {
    baslik: 'Malpraktis davasının beş aşaması', vb: [640, 220], vbDar: [360, 260], oto: false,
    adimlar: SUR_AD.map((ad, i) => ({ ad, metin: SUR_METIN[i], ciz: (S) => surDetay(S, i) })),
    ortak: (S, i) => surKutular(S, i)
  });

  /* ---------- 5) Bakım standardı vs klinik kılavuzlar ---------- */
  const STD = [
    ['karsilastir', 'Genel karşılaştırma', 'Bakım standardı eyaletlere göre belirlenen hukuki ölçüdür; klinik kılavuzlar ise kanıt düzeyine göre hazırlanmış rehberlerdir ve standartla aynı ağırlığı taşımaz. [[K7 s. 2326–2327]]'],
    ['standart', 'Bakım standardı ve ASA', 'Bakım standardı mutlaka “en iyi uygulama” değildir; benzer koşullardaki makul hekimlerin yeterli bulacağı bakımdır. ASA standartları monitörizasyon gibi rutin uygulamalar için temel çerçeveyi verir. [[K7 s. 2326]]'],
    ['kilavuz', 'Dernek kılavuzları', 'Kılavuzlar randomize çalışmalardan uzman görüşüne uzanan kanıtlara dayanır, sık güncellenir ve iki dernek aynı veriden çelişkili öneriler çıkarabilir; saygın derneklerinkiler kanıt düzeyine göre sorumluluk sınırlaması içerir. [[K7 s. 2326–2327]]'],
    ['sapma', 'Sapma durumunda kayıt', 'Davacı avukatları kılavuzları fiilî bakım standardı gibi göstermeye çalışır; bu nedenle iyi hasta bakımı için kılavuzdan sapıldığında gerekçe anestezi kaydına açıkça yazılmalıdır. [[K7 s. 2327]]']
  ];
  function stdCiz(S, t, p) {
    const W = S.w, dar = S.dar, x = 10, w = W - 20;
    if (p.s === 'karsilastir') {
      const s1 = ['Eyalet düzeyinde tanımlanır', 'Makul hekimin yeterli bulacağı bakım', 'ASA standartları: temel çerçeve'];
      const s2 = ['RKÇ’den uzman görüşüne kanıtlar', 'Sık güncellenir, bazen çelişir', 'Standartla aynı ağırlıkta değildir'];
      if (dar) {
        const a = blok(S, x, 12, w, 'Bakım standardı (Hukuki ölçüt)', s1, { dolgu: 'basic-soft', renk: 'basic' });
        return a.s + blok(S, x, 24 + a.h, w, 'Klinik kılavuzlar (Tedavi rehberi)', s2, { dolgu: 'warn-soft', renk: 'warn' }).s;
      }
      const cw = (w - 14) / 2;
      return blok(S, x, 16, cw, 'Bakım standardı (Hukuki ölçüt)', s1, { dolgu: 'basic-soft', renk: 'basic' }).s
        + blok(S, x + cw + 14, 16, cw, 'Klinik kılavuzlar (Tedavi rehberi)', s2, { dolgu: 'warn-soft', renk: 'warn' }).s
        + S.rozet(W / 2, 162, 'Davacı taraf kılavuzu fiilî standart gibi kullanmaya çalışabilir', { dolgu: 'crit-soft', renk: 'crit' });
    }
    if (p.s === 'standart') {
      return blok(S, x, 16, w, 'Bakım standardı nasıl tanımlanır?', [
        'ABD’de her eyalette ayrı tanımlanır',
        'Mutlaka “en iyi uygulama” değildir',
        'Makul hekimlerin yeterli bulacağı bakımdır',
        'ASA standartları temel çerçeveyi oluşturur'
      ], { dolgu: 'basic-soft', renk: 'basic' }).s;
    }
    if (p.s === 'kilavuz') {
      return blok(S, x, 16, w, 'Klinik kılavuzların sınırları', [
        'Dayanak: RKÇ’den uzman görüşüne değişir',
        'Sık güncellenir; izlenmesi güçleşebilir',
        'İki dernek çelişkili kılavuz çıkarabilir',
        'Kanıt düzeyine göre sorumluluk sınırlaması'
      ], { dolgu: 'warn-soft', renk: 'warn' }).s;
    }
    return blok(S, x, 16, w, 'Kılavuzdan sapma gerektiğinde', [
      '1. İyi bakım kılavuz dışı adım gerektirebilir',
      '2. Davacı kılavuzu fiilî standart sayabilir',
      '3. Gerekçe anestezi kaydına yazılmalıdır'
    ], { dolgu: 'ok-soft', renk: 'ok' }).s;
  }
  VIZ.kl27a_standart = (el) => SEKIL.sahne(el, {
    baslik: 'Bakım standardı ve klinik kılavuzlar', vb: [640, 210], vbDar: [360, 260],
    secenek: { id: 's', ad: 'Odak', liste: STD.map(([d, ad]) => ({ d, ad })) },
    ciz: stdCiz,
    metin: (p) => STD.find((z) => z[0] === p.s)[2]
  });

  /* ---------- 6) Anestezi mortalitesi çalışmaları ---------- */
  const INS = [
    ['tarih', '1948–1952 vs 1999–2005', '1948–1952’de yılda yaklaşık 5.100 ölüm (100.000 nüfusta 3,3) bildirilmişken, 1999–2005 ABD verisinde oran 1.000.000 nüfusta 1,1 veya 100.000 işlemde 1’e (%97 azalma) inmiştir. [[K7 s. 2327]]'],
    ['yirmiiki', '2002 tahmini vs 1999–2005', 'Yöntem ve tanım farkları nedeniyle literatürde tutarsızlıklar vardır; 2002 tarihli bir çalışmada tahmini oran 13.000 anestezide 1 ölüm olarak verilmiştir. [[K7 s. 2327–2328]]'],
    ['va', '2008 VA çalışması (815.077 hasta)', 'ASA 1–3 elektif hastalarda cerrahi günü mortalitesi %0,08 bulunmuş; en güçlü ilişki cerrahi türüyle görülmüş ve 88 ölümün 13’ünde daha iyi bakımdan yarar olasılığı (1/13.900 önlenebilir ölüm) saptanmıştır. [[K7 s. 2328]]']
  ];
  function insCiz(S, t, p) {
    const W = S.w, dar = S.dar, x = 10, w = W - 20;
    if (p.m === 'tarih') {
      const b1 = S.t(x, 26, '1948–1952 (nüfus paydası)', { c: 'b' })
        + S.t(W - x, 26, '3,3 / 100.000 nüfus (~5.100/yıl)', { a: 'end', c: 'b', renk: 'crit' })
        + S.kutu(x, 34, w, 16, { dolgu: 'chip', renk: 'line' })
        + S.kutu(x, 34, w * 0.9, 16, { dolgu: 'crit', renk: 'crit' });
      const b2 = S.t(x, 82, '1999–2005 (nüfus paydası)', { c: 'b' })
        + S.t(W - x, 82, '1,1 / 1.000.000 nüfus (1 / 100.000 işlem)', { a: 'end', c: 'b', renk: 'ok' })
        + S.kutu(x, 90, w, 16, { dolgu: 'chip', renk: 'line' })
        + S.kutu(x, 90, Math.max(10, w * 0.03), 16, { dolgu: 'ok', renk: 'ok' });
      const rz = S.rozet(W / 2, 138, '1940’lardan bu yana ≈ %97 azalma', { dolgu: 'ok-soft', renk: 'ok' });
      const not = S.t(W / 2, 174, dar ? ['Yaş grupları (0–4 → ≥85) ve', 'hastane içi ölüm eğilimi Şekil 54–1’dedir'] : 'Yaş grupları (0–4 yıldan ≥85 yıla) hastane içi ölüm oranları Şekil 54–1’de izlenir', { a: 'middle', c: 'k m' });
      return b1 + b2 + rz + not;
    }
    if (p.m === 'yirmiiki') {
      const cw = dar ? w : (w - 14) / 2;
      const a = blok(S, x, 14, cw, '1999–2005 ölüm nedeni dosyaları', ['1 anestezi ölümü / 100.000 işlem', '1,1 / 1.000.000 nüfus'], { dolgu: 'basic-soft', renk: 'basic' });
      const b = blok(S, dar ? x : x + cw + 14, dar ? 26 + a.h : 14, cw, '2002 çalışması tahmini', ['1 anestezi ölümü / 13.000 anestezi', 'Ölçüt ve retrospektif yöntem farkı'], { dolgu: 'warn-soft', renk: 'warn' });
      return a.s + b.s + S.t(W / 2, dar ? 232 : 136, dar ? ['Ölçüt birliği olmadığı için', 'çalışmalar arası oranlar değişir'] : 'Ölçüt birliği olmadığı için çalışmalar arası oranlar değişir', { a: 'middle', c: 'k m' });
    }
    const cw = dar ? w : (w - 14) / 2;
    const a = blok(S, x, 12, cw, '2008 VA çalışması (ASA 1–3)', [
      '815.077 elektif cerrahi hastası',
      'Cerrahi günü mortalite: %0,08',
      '88 ölümün 13’ü → ~1 / 13.900 önlenebilir',
      'En kritik zaman: ameliyatın hemen sonrası'
    ], { dolgu: 'clin-soft', renk: 'clin' });
    const b = blok(S, dar ? x : x + cw + 14, dar ? 24 + a.h : 12, cw, 'İlişkili etkenler', [
      'En güçlü ilişki: cerrahi türü',
      'Dispne · düşük albümin',
      'Artmış bilirubin · artmış kreatinin',
      'Kaçırılan fırsat: kurtarmada başarısızlık'
    ], { dolgu: 'warn-soft', renk: 'warn' });
    return a.s + b.s;
  }
  VIZ.kl27a_insidans = (el) => SEKIL.sahne(el, {
    baslik: 'Anestezi mortalitesi: payda ve bulgu karşılaştırması', vb: [640, 210], vbDar: [360, 280],
    secenek: { id: 'm', ad: 'Çalışma grubu', liste: INS.map(([d, ad]) => ({ d, ad })) },
    ciz: insCiz,
    metin: (p) => INS.find((z) => z[0] === p.m)[2]
  });

  /* ---------- 7) Kapanmış dava vs kritik olay analizi ---------- */
  const KAP = [
    ['kapali', 'ASA Kapanmış Davalar', 'Yalnız tazminat davasına dönüşmüş kapanmış dosyaları toplar; gerçek komplikasyon sayısı ve risk altındaki toplam anestezi sayısı bilinmediğinden insidans vermez. [[K7 s. 2329–2330]]'],
    ['kritik', 'Kritik olay analizi', 'Zarara yol açan olaylarla birlikte “ramak kala” durumlarını inceler; bütün kritik olaylar dava doğurmaz ve ihmalkâr bakım olmadan da dava açılabilir. [[K7 s. 2330]]'],
    ['nhs', 'İngiltere NHS (2009)', '2009 NHS analizinde anestezi davaları tüm davaların %2,5’ini ve parasal değerin %2,4’ünü oluşturmuş; bölgesel anestezi %44, obstetrik anestezi %29 pay almıştır. [[K7 s. 2330]]']
  ];
  function kapCiz(S, t, p) {
    const W = S.w, dar = S.dar, x = 10, w = W - 20;
    if (p.k === 'kapali') {
      const a = blok(S, x, 14, w, 'ASA Kapanmış Davalar ne gösterir?', [
        'Sorumluluğun “anlık görüntüsü” ve örüntüler',
        'Payda yok: riskteki toplam anestezi belirsiz',
        'Pay eksik: herkes dava açmaz → insidans yok'
      ], { dolgu: 'basic-soft', renk: 'basic' });
      return a.s + S.rozet(W / 2, 138, dar ? 'Eğitimli hekimlerce incelenir' : 'Eğitimli hekimlerce incelenen sigortacı dosyaları', { dolgu: 'clin-soft', renk: 'clin' });
    }
    if (p.k === 'kritik') {
      const cw = dar ? w : (w - 14) / 2;
      const a = blok(S, x, 14, cw, 'Kritik olay veri kümesi', ['Zarar veren olaylar + ramak kala', 'Her kritik olay dava doğurmaz'], { dolgu: 'ok-soft', renk: 'ok' });
      const b = blok(S, dar ? x : x + cw + 14, dar ? 26 + a.h : 14, cw, 'Kapanmış dava dosyası', ['Yalnız dava açılan olgular', 'İhmalsiz de dava açılabilir'], { dolgu: 'warn-soft', renk: 'warn' });
      return a.s + b.s;
    }
    const bar = (yy, ad, oran, renk) => S.t(x, yy, ad, { c: 'b' })
      + S.t(W - x, yy, '%' + String(oran).replace('.', ','), { a: 'end', c: 'b', renk })
      + S.kutu(x, yy + 8, w, 14, { dolgu: 'chip', renk: 'line' })
      + S.kutu(x, yy + 8, Math.max(8, w * oran / 100), 14, { dolgu: renk, renk });
    return bar(24, dar ? 'Tüm NHS davalarında anestezi (sayı)' : 'Tüm NHS davaları içindeki anestezi payı (sayı)', 2.5, 'basic')
      + bar(72, dar ? 'Bölgesel anestezi (anestezi içinde)' : 'Bölgesel anestezinin anestezi davalarındaki payı', 44, 'clin')
      + bar(120, dar ? 'Obstetrik anestezi (anestezi içinde)' : 'Obstetrik anestezinin anestezi davalarındaki payı', 29, 'warn')
      + S.t(x, 166, dar ? 'Tüm NHS dava değerindeki anestezi payı: %2,4' : 'Tüm NHS davalarının parasal değerindeki anestezi payı: %2,4', { c: 'k m' });
  }
  VIZ.kl27a_kapali = (el) => SEKIL.sahne(el, {
    baslik: 'Kapanmış dava analizi ile kritik olayın farkı', vb: [640, 195], vbDar: [360, 230],
    secenek: { id: 'k', ad: 'Veri türü', liste: KAP.map(([d, ad]) => ({ d, ad })) },
    ciz: kapCiz,
    metin: (p) => KAP.find((z) => z[0] === p.k)[2]
  });

  /* ---------- 8) Durumsal farkındalık ve nedenler ---------- */
  const FRK_AD = ['1. Algılama', '2. Kavrama', '3. Öngörme', 'Dava verileri'];
  const FRK_METIN = [
    'Durumsal farkındalığın ilk unsuru algılamadır: ilgili klinik bilgi ve monitör bulgularının zamanında saptanmasını ifade eder. [[K7 s. 2331]]',
    'İkinci unsur kavramadır: algılanan bilgiyi bir araya getirerek hastadaki sorunun doğru tanısına ulaşabilme yeteneğidir. [[K7 s. 2331]]',
    'Üçüncü unsur öngörmedir: hastanın klinik seyrini tahmin ederek ortaya çıkabilecek olası zararları azaltabilmektir. [[K7 s. 2331]]',
    '2002–2013 kapanmış davalarında ölüm ve beyin hasarı davalarının dörtte üçünde durumsal farkındalık hataları rol oynamıştır; 1990’larda ise en sık üç dava nedeni ölüm (%22), sinir hasarı (%18) ve beyin hasarı (%9) idi. [[K7 s. 2330–2331]]'
  ];
  function frkKutular(S, ak) {
    let s = '';
    const w = S.dar ? 164 : 144;
    FRK_AD.forEach((ad, k) => {
      const on = k === ak;
      const x = S.dar ? 10 + (k % 2) * 176 : 10 + k * 158;
      const y = S.dar ? 8 + Math.floor(k / 2) * 46 : 12;
      s += S.kutu(x, y, w, 36, { yazi: ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5 });
      if (!S.dar && k < 3) s += S.ok([[x + w + 2, y + 18], [x + w + 12, y + 18]], { renk: 'muted' });
    });
    return s;
  }
  function frkDetay(S, i) {
    const W = S.w, y0 = S.dar ? 112 : 70, x = 10, w = W - 20;
    if (i < 3) {
      const ic = [
        ['Algılama: Bilgiyi saptama', ['İlgili bilgiyi algılama veya saptama'], 'basic-soft', 'basic'],
        ['Kavrama: Tanıya ulaşma', ['Algılanan bilgiyi kullanarak tanıya ulaşma'], 'clin-soft', 'clin'],
        ['Öngörme: Seyri tahmin ve korunma', ['Olası kötüleşmeyi önceden görüp önlem alma', 'Zarar büyümeden müdahale etme'], 'ok-soft', 'ok']
      ][i];
      return blok(S, x, y0, w, ic[0], ic[1], { dolgu: ic[2], renk: ic[3] }).s;
    }
    const cw = S.dar ? w : (w - 14) / 2;
    const a = blok(S, x, y0, cw, '2002–2013 ölüm / beyin hasarı', [
      'Davaların 3/4’ünde durumsal farkındalık',
      'hatası katkısı bildirilmiştir'
    ], { dolgu: 'crit-soft', renk: 'crit' });
    const b = blok(S, S.dar ? x : x + cw + 14, S.dar ? y0 + a.h + 12 : y0, cw, '1990’lar ilk 3 dava nedeni', [
      'Ölüm %22 · Sinir hasarı %18',
      'Beyin hasarı %9'
    ], { dolgu: 'warn-soft', renk: 'warn' });
    return a.s + b.s;
  }
  VIZ.kl27a_farkindalik = (el) => SEKIL.adim(el, {
    baslik: 'Durumsal farkındalık ve dava verileri', vb: [640, 210], vbDar: [360, 290], oto: false,
    adimlar: FRK_AD.map((ad, i) => ({ ad, metin: FRK_METIN[i], ciz: (S) => frkDetay(S, i) })),
    ortak: (S, i) => frkKutular(S, i)
  });
})();
