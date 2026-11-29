(function () {
  'use strict';
  const VIZ = window.VIZ;

  function kart(S, x, y, w, baslik, satirlar, o = {}) {
    const lh = o.lh || (S.dar ? 20 : 18);
    const h = 34 + lh * satirlar.length;
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'paper', renk: o.renk || 'line', w: o.w || 1.6 });
    s += S.t(x + 12, y + 22, baslik, { c: 'b', renk: o.baslikRenk || o.renk || 'ink' });
    satirlar.forEach((l, j) => { s += S.t(x + 12, y + 44 + lh * j, l, { c: 'k', renk: o.yaziRenk }); });
    return { s, h };
  }

  /* ---------- 1) Üst abdominal cerrahi sonrası FRC ve atelektazi ---------- */
  function frcOran(gun, rej) {
    if (gun === 0) return 100;
    const temel = gun === 1 ? 66 : gun <= 3 ? 66 + (gun - 1) * 5 : 76 + (gun - 3) * (22 / 7);
    return rej ? Math.min(98, temel + (100 - temel) * 0.35) : temel;
  }
  function frcCiz(S, t, p) {
    const dar = S.dar, rej = p.a === 'rej', g = p.g;
    const gx = dar ? 44 : 46, gy = 30, gw = dar ? 310 : 250, gh = 148;
    const X = (d) => gx + (d / 10) * gw;
    const Y = (v) => gy + gh - ((v - 50) / 55) * gh;
    let s = '';
    s += S.t(gx, 16, 'Şematik FRC seyri (%)', { c: 'b' });
    s += `<rect x="${S.f(gx)}" y="${S.f(Y(70))}" width="${S.f(gw)}" height="${S.f(Y(50) - Y(70))}" style="fill:var(--crit-soft);opacity:.65"/>`;
    s += S.t(gx + gw - 4, Y(56), '>%30 düşüş bölgesi', { a: 'end', c: 'k', renk: 'crit' });
    [100, 80, 70, 60].forEach((v) => {
      s += `<line x1="${S.f(gx)}" x2="${S.f(gx + gw)}" y1="${S.f(Y(v))}" y2="${S.f(Y(v))}" class="sk-izgara"/>`;
      s += S.t(gx - 6, Y(v) + 4, String(v), { a: 'end', c: 'k m' });
    });
    [0, 1, 4, 7, 10].forEach((d) => {
      s += S.t(X(d), gy + gh + 18, d === 0 ? 'Önce' : d + '.g', { a: 'middle', c: 'k m' });
    });
    s += `<path d="M${S.f(gx)} ${gy}V${gy + gh}H${S.f(gx + gw)}" class="sk-eksen"/>`;

    const ptsOp = [], ptsRj = [];
    for (let d = 0; d <= 10; d++) {
      ptsOp.push([X(d), Y(frcOran(d, false))]);
      ptsRj.push([X(d), Y(frcOran(d, true))]);
    }
    s += S.cizgi(ptsOp, { renk: rej ? 'muted' : 'crit', w: rej ? 2 : 3, kesik: rej, soluk: rej });
    if (rej) s += S.cizgi(ptsRj, { renk: 'accent', w: 3 });

    const cur = frcOran(g, rej), cx = X(g), cy = Y(cur);
    s += S.cizgi([[cx, gy], [cx, gy + gh]], { renk: 'accent', w: 1.5, kesik: true });
    s += S.daire(cx, cy, 6, { dolgu: rej ? 'accent' : 'crit', renk: 'paper', w: 2 });
    s += S.rozet(Math.min(gx + gw - 44, Math.max(gx + 44, cx)), cy - 18, `%${Math.round(cur)}`, { dolgu: rej ? 'accent-soft' : 'crit-soft', renk: rej ? 'accent' : 'crit' });

    const kx = dar ? 12 : 326, ky = dar ? 222 : 18, kw = dar ? 356 : 300;
    const adimlar = [
      ['Ağrı (splinting) · öksürük ↓', 'İç çekme ↓ · mukosiliyer ↓', rej ? 'warn' : 'crit'],
      ['Atelektazi ve hacim kaybı', 'Rezidüel anestezik · distansiyon', rej ? 'warn' : 'crit'],
      ['V/Q uyumsuzluğu (şant) → Hipoksemi', 'Kalıcıysa postop pnömoni', 'clin']
    ];
    adimlar.forEach(([b1, b2, col], k) => {
      const yy = ky + k * (dar ? 68 : 66);
      const aktif = g >= 1;
      s += S.kutu(kx, yy, kw, 48, { dolgu: aktif ? col + '-soft' : 'paper', renk: aktif ? col : 'line', yazi: [b1, b2], yc: 'k', lh: dar ? 18 : 16 });
      if (k < 2) s += S.ok([[kx + kw / 2, yy + 48], [kx + kw / 2, yy + (dar ? 66 : 64)]], { renk: aktif ? col : 'muted' });
    });

    const fy = dar ? 430 : 240;
    if (dar) {
      s += S.t(190, fy - 4, 'Rejyonal analjezi etkiyi azaltır, tam sıfırlamaz', { a: 'middle', c: 'k m' });
    } else {
      s += S.kutu(14, fy, 612, 54, {
        dolgu: rej ? 'ok-soft' : 'warn-soft', renk: rej ? 'ok' : 'warn',
        yazi: [
          rej ? 'Rejyonal analjezi ağrıyı giderip bozulmayı azaltır; ancak genellikle tamamen geri döndürmez' : 'Katkı: yatar pozisyon, opioid sedasyonu, abdominal distansiyon, kısıtlayıcı pansumanlar',
          'Genel anestezi vs rejyonal: üstünlük kesin kanıtlı değil; ERAS olanaklıysa rejyonal içerir'
        ],
        yc: 'k', lh: 18
      });
    }
    return s;
  }
  VIZ.kl05a_frc = (el) => SEKIL.sahne(el, {
    baslik: 'Üst abdominal cerrahi sonrası FRC ve atelektazi', vb: [640, 310], vbDar: [380, 450],
    secenek: { id: 'a', ad: 'Analjezi', liste: [{ d: 'opioid', ad: 'Sistemik opioid' }, { d: 'rej', ad: 'Rejyonal analjezi' }] },
    param: [{ id: 'g', ad: 'Postoperatif gün', min: 0, max: 10, adim: 1, deger: 1, birim: '. gün' }],
    ciz: frcCiz,
    metin: (p) => {
      if (p.g === 0) return 'Ameliyat öncesi başlangıç FRC (%100); üst abdominal ve toraks cerrahisi diyafram disfonksiyonu ve restriktif bozukluk yapar. [[K7 s. 984]]';
      if (p.a === 'rej') return 'Rejyonal analjeziyle ağrının tam giderilmesi postoperatif hacim kaybını azaltır ama genellikle tamamen geri döndürmez; ERAS protokolleri opioid gereksinimini azaltmak için rejyonal teknikleri içerir. [[K7 s. 984–985]]';
      return p.g === 1
        ? 'Üst abdominal girişimler FRC’yi belirgin (>%30) azaltır; etki postoperatif 1. günde en yüksektir ve genellikle 7–10 gün sürer. [[K7 s. 984]]'
        : 'Splinting, etkisiz öksürük, derin iç çekmelerin ve mukosiliyer temizliğin azalması atelektaziye, V/Q şantına, hipoksemiye ve kalıcı olursa pnömoniye yol açar. [[K7 s. 984–985]]';
    }
  });

  /* ---------- 2) Obstrüktif hava yolu hastalığında evrim ve hışıltı ---------- */
  const OB_AD = [
    { ad: 'Erken', r: 22, col: 'ok', fef: '< %70', fev: 'Normal', rv: 'Normal', his: 'Yok · uzamış ekspirasyon', m: 'MMEF (FEF25–75%) <%70 olması (normal: erkek >2,0 L/sn, kadın >1,6 L/sn) erken obstrüksiyonda çoğu kez tek anormalliktir; hafif obstrüksiyonda hışıltı genellikle yoktur. [[K7 s. 987]]' },
    { ad: 'İlerleyen', r: 15, col: 'warn', fef: 'Düşük', fev: '< %70', rv: 'Artmaya başlar', his: 'Yalnız ekspiratuvar hışıltı', m: 'Hastalık ilerledikçe hem FEV1 hem de FEV1/FVC oranı beklenen değerin %70’inin altına düşer; önce yalnızca ekspiratuvar hışıltı duyulur. [[K7 s. 987]]' },
    { ad: 'Belirgin', r: 9, col: 'crit', fef: 'Çok düşük', fev: 'Çok düşük', rv: 'RV ve TLC ↑', his: 'İnspiratuvar + ekspiratuvar', m: 'Ekspiratuvar akım direnci baskın olduğundan hava hapsi gelişir; rezidüel hacim (RV) ve total akciğer kapasitesi (TLC) artar, V/Q dengesizliği gaz değişimini bozar ve hışıltı hem inspiratuvar hem ekspiratuvar olur. [[K7 s. 987]]' },
    { ad: 'Kritik', r: 3.5, col: 'crit', fef: 'Kritik ↓', fev: 'Kritik ↓', rv: 'Ağır hava hapsi', his: 'Hışıltı kaybolabilir!', m: 'Çok belirgin obstrüksiyonda hava akımı neredeyse durduğunda türbülan akım sesi (hışıltı) duyulmayabilir; bu sessiz göğüs kritik tıkanma işaretidir. [[K7 s. 987]]' }
  ];
  function obKutular(S, ak) {
    let s = '';
    const n = 4, w = S.dar ? 168 : 146;
    OB_AD.forEach((a, k) => {
      const on = k === ak;
      const x = S.dar ? 8 + (k % 2) * 176 : 10 + k * 158, y = S.dar ? 8 + Math.floor(k / 2) * 44 : 10;
      s += S.kutu(x, y, w, 36, { yazi: a.ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5 });
      if (!S.dar && k < n - 1) s += S.ok([[x + w + 1, y + 18], [x + w + 12, y + 18]], { renk: 'muted' });
    });
    return s;
  }
  function obDetay(S, i) {
    const a = OB_AD[i], dar = S.dar, cx = dar ? 180 : 145, cy = dar ? 175 : 165;
    let s = '';
    s += S.daire(cx, cy, 52, { dolgu: a.col + '-soft', renk: a.col, w: 2 });
    s += S.daire(cx, cy, a.r, { dolgu: 'paper', renk: 'ink', w: 2 });
    s += S.t(cx, cy + 72, 'Bronşiyol lümeni (şematik)', { a: 'middle', c: 'k m' });
    const bx = dar ? 14 : 285, by = dar ? 266 : 72, bw = dar ? 332 : 340;
    const k = kart(S, bx, by, bw, 'Spirometri ve oskültasyon', [
      'MMEF (FEF25–75%): ' + a.fef,
      'FEV1 ve FEV1/FVC: ' + a.fev,
      'Hava hapsi (RV, TLC): ' + a.rv
    ], { dolgu: a.col + '-soft', renk: a.col, baslikRenk: 'ink' });
    s += k.s;
    s += S.rozet(bx + bw / 2, by + k.h + 26, 'Hışıltı: ' + a.his, { dolgu: i === 3 ? 'crit-soft' : 'accent-soft', renk: i === 3 ? 'crit' : 'accent', w: bw - 20 });
    return s;
  }
  VIZ.kl05a_obstr = (el) => SEKIL.adim(el, {
    baslik: 'Obstrüktif hava yolu hastalığında ilerleme', vb: [640, 290], vbDar: [360, 420], oto: false,
    ortak: (S, i) => obKutular(S, i),
    adimlar: OB_AD.map((a, i) => ({ ad: a.ad, metin: a.m, ciz: (S) => obDetay(S, i) }))
  });

  /* ---------- 3) Astım patofizyolojisi, ilaç hedefleri ve ağır atak ---------- */
  function astimCiz(S, t, p) {
    const dar = S.dar, W = S.w;
    let s = '';
    if (p.m === 'med') {
      const k1 = kart(S, 12, 12, dar ? W - 24 : 298, 'Bronkokonstriksiyon yolakları', [
        '• Antijen–IgE → mast hücresi degranülasyonu',
        '  Histamin, bradikinin, lökotrien C/D/E, PAF',
        '  PGD2 / PGE2 / PGF2α, kemotaktik faktörler',
        '• Vagal afferentler (soğuk, irritan, entübasyon)',
        '  → refleks parasempatik → cGMP ↑',
        '• Hava yolu direnci zirvesi: ~06:00 (normal ritim)'
      ], { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit', lh: dar ? 20 : 19 });
      const y2 = dar ? 12 + k1.h + 14 : 12, x2 = dar ? 12 : 326, w2 = dar ? W - 24 : 302;
      const k2 = kart(S, x2, y2, w2, 'İlaç hedefleri', [
        '• β2-agonist (albuterol): adenilat siklaz → cAMP ↑',
        '• Teofilin / aminofilin: PDE inhibisyonu (10–20 mcg/mL)',
        '• İpratropiyum: antimuskarinik (vagal blokaj)',
        '• Glukokortikoid: antiinflamatuvar (etki birkaç saat)',
        '• Kromolin / nedokromil: mast hücresi stabilizasyonu',
        '• IV MgSO4: diğer ajanlarla bronkodilatasyonu artırır'
      ], { dolgu: 'ok-soft', renk: 'ok', baslikRenk: 'ok', lh: dar ? 20 : 19 });
      s += k1.s + k2.s;
      const uy = (dar ? y2 + k2.h : Math.max(k1.h, k2.h) + 12) + 14;
      s += S.kutu(12, uy, W - 24, dar ? 62 : 52, {
        dolgu: 'basic-soft', renk: 'basic', yc: 'k', lh: dar ? 19 : 17,
        yazi: dar ? ['İnhale steroid adrenal baskılanmayı önlemeyebilir;', 'genetik temelli steroide direnç görülebilir'] : ['İnhale glukokortikoidler sistemik yan etkiyi azaltsa da adrenal baskılanmayı önlemeyebilir', 'Yüksek dozda β2 seçiciliği azalır (β1 etkisi) · genetik steroide dirençli hastalar vardır']
      });
    } else if (p.m === 'coz') {
      const k1 = kart(S, 12, 14, dar ? W - 24 : 298, 'Akut atak mekaniği', [
        '• Bronkokonstriksiyon + ödem + sekresyon',
        '• Alt hava yollarının tümünde direnç ↑',
        '• Zorlu ekspirasyonun tamamında akım ↓',
        '• RV >%400 ve FRC >%100 artabilir; TLC ↑',
        '• Düşük V/Q alanları ↑ → hipoksemi'
      ], { dolgu: 'warn-soft', renk: 'warn', baslikRenk: 'warn', lh: dar ? 21 : 20 });
      const y2 = dar ? 14 + k1.h + 16 : 14, x2 = dar ? 12 : 326, w2 = dar ? W - 24 : 302;
      const k2 = kart(S, x2, y2, w2, 'Düzelme sırası', [
        '1. Önce büyük hava yolları normale döner:',
        '   ana, lobar, segmental, subsegmental bronşlar',
        '2. Ardından periferik hava yolları açılır',
        '3. Düzelirken akım hızı yalnızca düşük',
        '   akciğer hacimlerinde azalmış kalır'
      ], { dolgu: 'accent-soft', renk: 'accent', baslikRenk: 'accent', lh: dar ? 21 : 20 });
      s += k1.s + k2.s;
    } else {
      const k1 = kart(S, 12, 14, dar ? W - 24 : 298, 'PaCO2 paradoksu (solunum yorgunluğu)', [
        '• Erken atak: takipne → PaCO2 ↓ (hipokapni)',
        '• Uzamış ağır atak: solunum kası yorgunluğu',
        '• Normal ya da yüksek PaCO2:',
        '  hasta artık solunum işini sürdüremez!',
        '  → Yaklaşan solunum yetmezliği işareti'
      ], { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit', lh: dar ? 21 : 20 });
      const y2 = dar ? 14 + k1.h + 16 : 14, x2 = dar ? 12 : 326, w2 = dar ? W - 24 : 302;
      const k2 = kart(S, x2, y2, w2, 'Ağır obstrüksiyonun diğer işaretleri', [
        '• Pulsus paradoksus',
        '• Sağ ventrikül zorlanması EKG bulguları:',
        '  – ST segment değişiklikleri',
        '  – Sağ aks deviasyonu',
        '  – Sağ dal bloğu'
      ], { dolgu: 'warn-soft', renk: 'warn', baslikRenk: 'warn', lh: dar ? 21 : 20 });
      s += k1.s + k2.s;
    }
    return s;
  }
  VIZ.kl05a_astim = (el) => SEKIL.sahne(el, {
    baslik: 'Astım patofizyolojisi, ilaçlar ve ağır atak', vb: [640, 270], vbDar: [380, 440],
    secenek: { id: 'm', ad: 'Görünüm', liste: [{ d: 'med', ad: 'Aracılar ve ilaçlar' }, { d: 'coz', ad: 'Atak ve düzelme' }, { d: 'agir', ad: 'Ağır atak uyarıları' }] },
    ciz: astimCiz,
    metin: (p) => {
      if (p.m === 'med') return 'Bronşiyal mast hücresi mediyatörleri ve refleks vagal cGMP artışı bronkokonstriksiyon yapar; β2-agonistler adenilat siklaz üzerinden cAMP artırarak, teofilin PDE inhibisyonuyla, ipratropiyum muskarinik blokajla ve glukokortikoidler antiinflamatuvar etkiyle karşı koyar. [[K7 s. 988–990]]';
      if (p.m === 'coz') return 'Akut atakta RV >%400 ve FRC >%100 artabilir; atak gerilerken direnç önce büyük hava yollarında, sonra periferik hava yollarında normale döner. [[K7 s. 988]]';
      return 'Akut astım atağında normal ya da yüksek PaCO2 hastanın solunum işini sürdüremediğini ve yaklaşan solunum yetmezliğini gösterir; pulsus paradoksus ve sağ ventrikül zorlanması EKG bulguları ağır obstrüksiyona işaret eder. [[K7 s. 981]][[K7 s. 989]]';
    }
  });

  /* ---------- 4) Preoperatif değerlendirme ve hazırlık yolu ---------- */
  const PR_AD = [
    {
      ad: 'Kontrol', col: 'accent',
      baslik: 'Klinik kontrol ve oskültasyon',
      satir: ['• Dispne, hışıltı, öksürük yok veya minimal olmalı', '• Yakın alevlenmenin tam düzeldiği oskültasyonla doğrulanır', '• İyi kontrollü astım perioperatif riski artırmaz', '• İndüksiyonda hışıltı / kontrolsüz astım riski artırır'],
      m: 'İyi kontrol edilen astım intraoperatif veya postoperatif komplikasyon için risk faktörü değildir; ancak kontrolsüz hastalık ve indüksiyonda hışıltı riski artırır. [[K7 s. 983]][[K7 s. 990]]'
    },
    {
      ad: 'Tetkik', col: 'basic',
      baslik: 'Göğüs grafisi ve SFT (PFT)',
      satir: ['• Grafi (hiperinflasyon): düzleşmiş diyafram,', '  küçük görünen kalp, hiperlüsen akciğer alanları', '• PFT: FEV1, FEV1/FVC, FEF25–75%, PEF ve', '  bronkodilatör sonrası geri dönüşlülük (öncekiyle kıyas)'],
      m: 'Göğüs radyografisi hava hapsini, ekspiratuvar PFT ölçümleri ise obstrüksiyon şiddetini ve bronkodilatör yanıtını gösterir; önceki testlerle karşılaştırma çok değerlidir. [[K7 s. 990]]'
    },
    {
      ad: 'Acil', col: 'crit',
      baslik: 'Acil cerrahi + aktif bronkospazm',
      satir: ['• Yoğun tedavi: ek O2 + aerosol β2-agonist +', '  IV glukokortikoid (birkaç saatte belirgin düzelme)', '• AKG ile şiddet ve tedavi yanıtı izlenir', '• Hafif hiperkapni bile ağır hava hapsi işaretidir'],
      m: 'Aktif bronkospazmla acil cerrahiye gelen astımlılarda ek oksijen, aerosol β2-agonistler ve IV glukokortikoidler birkaç saatte akciğer işlevini belirgin iyileştirebilir; hafif hiperkapni bile ağır hava hapsine işaret eder. [[K7 s. 981]][[K7 s. 991]]'
    },
    {
      ad: 'İlaçlar', col: 'warn',
      baslik: 'Perioperatif ilaç ve steroid kuralı',
      satir: ['• Bronkodilatörlere cerrahiye kadar devam edilir', '• >5 mg/gün prednizon (eşdeğeri): ek steroid,', '  1–2 günde başlangıç dozuna azaltılır', '• H2 blokörü zararlı olabilir (karşılanmamış H1);', '  rutin IM antikolinerjik refleksi önlemez'],
      m: 'Bronkodilatörler ameliyata dek sürdürülür; >5 mg/gün prednizon alanlara ek glukokortikoid verilip 1–2 günde azaltılır. H2 blokörleri histamin salınımında bronkokonstriksiyonu artırabilir. [[K7 s. 991]]'
    }
  ];
  function prOrtak(S, ak) {
    let s = '';
    const w = S.dar ? 168 : 146;
    PR_AD.forEach((a, k) => {
      const on = k === ak;
      const x = S.dar ? 8 + (k % 2) * 176 : 10 + k * 158, y = S.dar ? 8 + Math.floor(k / 2) * 44 : 10;
      s += S.kutu(x, y, w, 36, { yazi: a.ad, dolgu: on ? a.col + '-soft' : 'paper', renk: on ? a.col : 'line', w: on ? 2.4 : 1.5 });
      if (!S.dar && k < 3) s += S.ok([[x + w + 1, y + 18], [x + w + 12, y + 18]], { renk: 'muted' });
    });
    return s;
  }
  function prDetay(S, i) {
    const a = PR_AD[i], y0 = S.dar ? 112 : 66, w = S.w - 20;
    return kart(S, 10, y0, w, a.baslik, a.satir, { dolgu: a.col + '-soft', renk: a.col, baslikRenk: 'ink', lh: S.dar ? 22 : 21 }).s;
  }
  VIZ.kl05a_preop = (el) => SEKIL.adim(el, {
    baslik: 'Astımlı hastada preoperatif yol', vb: [640, 230], vbDar: [360, 290], oto: false,
    ortak: (S, i) => prOrtak(S, i),
    adimlar: PR_AD.map((a, i) => ({ ad: a.ad, metin: a.m, ciz: (S) => prDetay(S, i) }))
  });

  /* ---------- 5) İntraoperatif bronkospazm: kapnogram, basınç ve tedavi ---------- */
  function kapnoPts(gx, gy, gw, gh, mod) {
    const pts = [];
    const N = 80;
    for (let k = 0; k <= N; k++) {
      const u = k / N;
      let yv = 0;
      if (u < 0.14) yv = 0;
      else if (u < 0.72) {
        const s = (u - 0.14) / 0.58;
        if (mod === 'n') yv = s < 0.08 ? s / 0.08 : 0.96 + 0.04 * (s - 0.08) / 0.92;
        else if (mod === 'hafif') yv = Math.pow(s, 0.55) * 0.96;
        else yv = Math.pow(s, 0.95) * 0.88;
      } else {
        const s = (u - 0.72) / 0.28;
        const son = mod === 'n' ? 1 : mod === 'hafif' ? 0.96 : 0.88;
        yv = s < 0.14 ? son * (1 - s / 0.14) : 0;
      }
      pts.push([gx + u * gw, gy + gh - yv * gh * 0.85]);
    }
    return pts;
  }
  function kapnoCiz(S, t, p) {
    const dar = S.dar, W = S.w, m = p.a;
    let s = '';
    if (m === 'taklit') {
      const k1 = kart(S, 12, 12, dar ? W - 24 : 300, 'Mekanik tüp / hava yolu nedenleri', [
        '1. Trakeal tüp tıkanması:',
        '   – Kıvrılma (kinking)',
        '   – Sekresyonlar',
        '   – Aşırı şişirilmiş kaf / balon',
        '2. Endobronşiyal entübasyon',
        '3. Aktif ekspiratuvar çaba (ıkınma)'
      ], { dolgu: 'warn-soft', renk: 'warn', baslikRenk: 'warn', lh: dar ? 20 : 19 });
      const y2 = dar ? 12 + k1.h + 14 : 12, x2 = dar ? 12 : 328, w2 = dar ? W - 24 : 300;
      const k2 = kart(S, x2, y2, w2, 'Akut kardiyopulmoner taklitçiler', [
        '4. Pulmoner ödem',
        '5. Pulmoner emboli',
        '6. Pnömotoraks',
        '',
        'Not: Bu altı neden klinik olarak',
        'gerçek bronkospazmı taklit edebilir'
      ], { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit', lh: dar ? 20 : 19 });
      return s + k1.s + k2.s;
    }

    const gx = 36, gy = 30, gw = dar ? 316 : 310, gh = 115;
    s += S.t(gx, 18, 'Şematik kapnogram (ETCO2 zaman eğrisi)', { c: 'b' });
    s += `<path d="M${gx} ${gy}V${gy + gh}H${gx + gw}" class="sk-eksen"/>`;
    s += S.t(gx - 8, gy + 14, 'CO2', { a: 'end', c: 'k m' }) + S.t(gx + gw, gy + gh + 16, 'Zaman', { a: 'end', c: 'k m' });
    if (m !== 'n') s += S.cizgi(kapnoPts(gx, gy, gw, gh, 'n'), { renk: 'muted', w: 1.5, kesik: true, soluk: true });
    const col = m === 'n' ? 'ok' : m === 'hafif' ? 'warn' : 'crit';
    s += S.cizgi(kapnoPts(gx, gy, gw, gh, m), { renk: col, w: 3 });
    if (m !== 'n') s += S.t(gx + gw * 0.42, gy + 36, 'Gecikmiş yükseliş', { c: 'b k', renk: col });

    const bx = dar ? 16 : 380, by = dar ? 176 : 20, bw = dar ? 348 : 246;
    const pPeak = m === 'n' ? 35 : m === 'hafif' ? 68 : 100;
    const pPlat = 34;
    s += S.kutu(bx, by, bw, 126, { dolgu: 'paper', renk: 'line' });
    s += S.t(bx + 12, by + 22, 'Hava yolu basınçları (şematik)', { c: 'b' });
    s += S.t(bx + 12, by + 48, 'Tepe basıncı (Ppeak)', { c: 'k' });
    s += `<rect x="${bx + 12}" y="${by + 54}" width="${S.f((bw - 24) * pPeak / 100)}" height="14" rx="4" style="fill:var(--${col === 'ok' ? 'ok' : col})"/>`;
    s += S.t(bx + 12, by + 88, 'Plato basıncı (değişmeyebilir)', { c: 'k m' });
    s += `<rect x="${bx + 12}" y="${by + 94}" width="${S.f((bw - 24) * pPlat / 100)}" height="14" rx="4" style="fill:var(--basic)"/>`;

    const ay = dar ? 320 : 168;
    const tx = kart(S, 14, ay, W - 28, m === 'n' ? 'Koruyucu ventilasyon ve idame' : 'İntraoperatif bronkospazm yönetimi', m === 'n' ? [
      '• Isıtılmış, nemlendirilmiş gazlar + volatil bronkodilatasyon',
      '• Ağır obstrüksiyonda VT 6 mL/kg + ekspirasyon süresini uzat',
      '• Kontrendikasyon yoksa PaCO2 artışı kabul edilebilir'
    ] : [
      '1. Volatil anestezik konsantrasyonunu artır',
      '2. Aerosol bronkodilatör (β2-agonist) uygula',
      '3. Dirençliyse düşük doz epinefrin · IV hidrokortizon (steroid yanıtlıda)'
    ], { dolgu: col + '-soft', renk: col, baslikRenk: 'ink', lh: dar ? 20 : 19 });
    s += tx.s;
    return s;
  }
  VIZ.kl05a_kapno = (el) => SEKIL.sahne(el, {
    baslik: 'İntraoperatif bronkospazm kapnogramı ve yönetimi', vb: [640, 290], vbDar: [380, 445],
    secenek: { id: 'a', ad: 'Durum', liste: [{ d: 'n', ad: 'Normal' }, { d: 'hafif', ad: 'Hafif obstrüksiyon' }, { d: 'agir', ad: 'Ağır bronkospazm' }, { d: 'taklit', ad: 'Taklit eden nedenler' }] },
    ciz: kapnoCiz,
    metin: (p) => {
      if (p.a === 'n') return 'Normal kapnogramda dik yükseliş ve düz alveoler plato görülür; ventilasyonda ısıtılmış nemlendirilmiş gazlar, gerekirse 6 mL/kg tidal hacim ve uzamış ekspirasyon süresi kullanılır. [[K7 s. 992]]';
      if (p.a === 'hafif') return 'Ekspiratuvar hava akımı obstrüksiyonu kapnogramda end-tidal CO2’nin gecikmiş yükselmesiyle belirgindir; obstrüksiyon şiddeti genellikle yükselme hızıyla ters orantılıdır. [[K7 s. 992–993]]';
      if (p.a === 'agir') return 'Ağır bronkospazmda hışıltı, tepe basıncında artış (plato basıncı değişmeyebilir) ve ekshale tidal hacimde azalma görülür; volatil artışı, aerosol bronkodilatör, dirençli olgularda düşük doz epinefrin infüzyonu, özellikle steroide yanıtlı hastada IV hidrokortizon uygulanır. [[K7 s. 981]][[K7 s. 993]]';
      return 'Tüp kıvrılması, sekresyon veya aşırı şişmiş balonla tıkanma, bronşiyal entübasyon, aktif ekspiratuvar ıkınma, pulmoner ödem, pulmoner emboli ve pnömotoraks bronkospazmı taklit edebilir. [[K7 s. 981]][[K7 s. 993]]';
    }
  });
})();
