(function () {
  'use strict';
  const VIZ = window.VIZ;
  const RM = window.VIZ_YARDIM.RM;
  const PI = Math.PI;

  function blok(S, x, y, w, baslik, satirlar, o = {}) {
    const lh = o.lh || 18;
    const h = 34 + lh * satirlar.length;
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'clin-soft', renk: o.renk || 'clin' });
    s += S.t(x + 12, y + 22, baslik, { c: 'b', renk: o.baslikRenk || 'ink' });
    satirlar.forEach((l, j) => { s += S.t(x + 12, y + 44 + lh * j, l, { c: o.yc || 'k' }); });
    return { s, h };
  }

  /* ---------- 1) Tümör yerleşimi, mediastinal etkiler ve rezeksiyon ---------- */
  const CER_MOD = {
    santral: [
      'Santral kitleler',
      'Bronşiyal adenomlar (karsinoid, silindiroma, mukoepidermoid), skuamöz hücreli (epidermoid) ve küçük hücreli karsinomlar tipik olarak santraldir ve bronşu tıkayarak distalde tekrarlayan pnömoni yapabilir. [[K7 s. 1035–1036]]'
    ],
    periferik: [
      'Periferik ve plevral',
      'Benign tümörlerin %90’ını oluşturan hamartomlar ile adenokarsinom ve büyük hücreli karsinomlar genellikle periferiktir; malign olanlar sıklıkla plevrayı tutup plöritik ağrı ya da efüzyon yapar. [[K7 s. 1035–1036]]'
    ],
    pancoast: [
      'Apikal ve mediastinal bası',
      'Apikal tümörler C7–T2 köklerini tutarak omuz-kol ağrısına (Pancoast), mediastinal yayılım ise ses kısıklığına, Horner sendromuna, hemidiyafram yükselmesine, disfajiye ve VKS sendromuna yol açar. [[K7 s. 1036]]'
    ],
    rezeksiyon: [
      'Rezeksiyon tipleri',
      'Çoğu lezyonda lobektomi tercih edilir; sınırlı rezervideki proksimal tümörde sleeve rezeksiyon pnömonektomiden koruyabilir; pnömonektomi mortalitesi lobektominin iki katından fazladır. [[K7 s. 1037]]'
    ]
  };
  function cerCiz(S, t, p) {
    const dar = S.dar, x0 = dar ? 20 : 12, y0 = 12, m = p.m;
    let s = '';
    // Sağ ve sol akciğer şeması (izleyiciye göre solda hastanın sağı)
    s += S.t(x0 + 68, y0 + 16, 'Sağ', { a: 'middle', c: 'k m' }) + S.t(x0 + 232, y0 + 16, 'Sol', { a: 'middle', c: 'k m' });
    s += S.kutu(x0 + 18, y0 + 24, 100, 198, { r: 22, dolgu: 'paper', renk: 'line' });
    s += S.kutu(x0 + 182, y0 + 24, 100, 198, { r: 22, dolgu: 'paper', renk: 'line' });
    // Trakea ve ana bronşlar
    s += S.cizgi([[x0 + 150, y0 + 10], [x0 + 150, y0 + 74]], { renk: 'muted', w: 9 });
    s += S.cizgi([[x0 + 150, y0 + 74], [x0 + 104, y0 + 106]], { renk: 'muted', w: 6 });
    s += S.cizgi([[x0 + 150, y0 + 74], [x0 + 196, y0 + 106]], { renk: 'muted', w: 6 });
    if (m === 'santral') {
      s += S.kutu(x0 + 24, y0 + 122, 88, 86, { r: 12, dolgu: 'warn-soft', renk: 'warn', yazi: ['Distal', 'pnömoni'] });
      s += S.daire(x0 + 114, y0 + 99, 12, { dolgu: 'crit', renk: 'paper', w: 2 });
      s += S.t(x0 + 150, y0 + 244, 'Santral tıkanma → tekrarlayan enfeksiyon', { a: 'middle', c: 'b k', renk: 'crit' });
    } else if (m === 'periferik') {
      s += S.cizgi([[x0 + 286, y0 + 44], [x0 + 286, y0 + 206]], { renk: 'warn', w: 5 });
      s += S.kutu(x0 + 190, y0 + 154, 86, 56, { r: 10, dolgu: 'basic-soft', renk: 'basic', yazi: ['Plevral', 'efüzyon'] });
      s += S.daire(x0 + 266, y0 + 104, 11, { dolgu: 'crit', renk: 'paper', w: 2 });
      s += S.t(x0 + 266, y0 + 84, 'Periferik', { a: 'middle', c: 'b k', renk: 'crit' });
      s += S.t(x0 + 150, y0 + 244, 'Plevra tutulumu: plöritik göğüs ağrısı', { a: 'middle', c: 'b k', renk: 'warn' });
    } else if (m === 'pancoast') {
      s += S.daire(x0 + 68, y0 + 44, 13, { dolgu: 'crit', renk: 'paper', w: 2 });
      s += S.ok([[x0 + 55, y0 + 42], [x0 + 8, y0 + 28]], { renk: 'crit', w: 2.5 });
      s += S.t(x0 + 68, y0 + 74, 'Pancoast C7–T2', { a: 'middle', c: 'b k', renk: 'crit' });
      const yapilar = [
        [102, 'Rekürren sinir → ses kısıklığı'],
        [128, 'Sempatik → Horner sendromu'],
        [154, 'Frenik sinir → yüksek diyafram'],
        [180, 'Özofagus → disfaji · VKS sendromu']
      ];
      yapilar.forEach(([yy, ad]) => {
        s += S.daire(x0 + 150, y0 + yy - 4, 4, { dolgu: 'warn', renk: 'paper' });
        s += S.t(x0 + 150, y0 + yy + 10, ad, { a: 'middle', c: 'k', renk: 'ink' });
      });
    } else {
      s += S.kutu(x0 + 24, y0 + 30, 88, 72, { r: 12, dolgu: 'ok-soft', renk: 'ok', yazi: ['Lobektomi', '5–6. İKA / VATS'] });
      s += S.daire(x0 + 84, y0 + 165, 16, { dolgu: 'basic-soft', renk: 'basic', w: 2 });
      s += S.t(x0 + 68, y0 + 200, 'Kama / Segment', { a: 'middle', c: 'k', renk: 'basic' });
      s += S.kutu(x0 + 188, y0 + 30, 88, 184, { r: 16, dolgu: 'crit-soft', renk: 'crit', yazi: ['Pnömonektomi', '>2× mortalite'] });
      s += S.daire(x0 + 184, y0 + 98, 9, { dolgu: 'accent', renk: 'paper', w: 2 });
      s += S.t(x0 + 150, y0 + 244, 'Mor nokta: Sleeve rezeksiyon bölgesi', { a: 'middle', c: 'b k', renk: 'accent' });
    }
    const bx = dar ? 14 : 332, by = dar ? 274 : 18, bw = dar ? 352 : 294;
    const bilgi = {
      santral: ['Benign adenom: karsinoid, silindiroma', 'Malign santral: epidermoid, küçük hücreli', 'Karsinoid: ACTH ve AVP salgılayabilir', 'Paraneoplastik: SIADH, Cushing, Lambert–Eaton'],
      periferik: ['Benign %90: hamartom (periferik)', 'Malign periferik: adenokarsinom, büyük hücreli', 'Metastaz: böbrek, meme, kolon, baş-boyun', 'Uzak yayılım: beyin, kemik, karaciğer, adrenal'],
      pancoast: ['Apikal kitle: C7–T2 omuz ve kol ağrısı', 'Perikard efüzyonu / kardiyomegali → kalp tutulumu', 'SIADH: ektopik AVP ile hiponatremi', 'Lambert–Eaton: tekrarlayan çabayla güç artar'],
      rezeksiyon: ['Torakotomi sonrası pulmoner komplikasyon ≈ %30', 'VATS açık torakotomiye göre daha az disfonksiyon', 'Sağ pnömonektomi mortalitesi soldan yüksektir', 'Sleeve: sınırlı rezervide pnömonektomi alternatifi']
    };
    s += blok(S, bx, by, bw, CER_MOD[m][0], bilgi[m], { dolgu: 'clin-soft', renk: 'clin', lh: 20 }).s;
    return s;
  }
  VIZ.kl06b_cerrahi = (el) => SEKIL.sahne(el, {
    baslik: 'Tümör yerleşimi, mediastinal etkiler ve rezeksiyon kapsamı',
    vb: [640, 310], vbDar: [380, 420],
    secenek: { id: 'm', ad: 'Görünüm', liste: Object.keys(CER_MOD).map((d) => ({ d, ad: CER_MOD[d][0] })) },
    ciz: cerCiz,
    metin: (p) => CER_MOD[p.m][1]
  });

  /* ---------- 2) Etkileşimli ppoFEV1 / ppoDLCO ve ACCP risk hesaplayıcısı ---------- */
  function ppoHesap(p) {
    const seg = Math.max(1, Math.min(10, Math.round((p.kayip / 100) * 19)));
    const pay = p.cer === 'lob' ? seg / 19 : p.kayip / 100;
    const ppoFev = Math.round(p.fev * (1 - pay));
    const ppoDlco = Math.round(p.dlco * (1 - pay));
    const minPpo = Math.min(ppoFev, ppoDlco);
    let risk, renk, aciklama;
    if (minPpo > 60) {
      risk = 'Düşük risk (< %1 mortalite)';
      renk = 'ok';
      aciklama = 'Hem ppoFEV₁ hem ppoDLCO %60 üzerinde: hasta majör anatomik rezeksiyon için düşük risktedir (< %1 beklenen mortalite). [[K7 s. 1038–1040]]';
    } else if (p.vo2 > 20) {
      risk = 'Düşük risk (egzersiz yeterli)';
      renk = 'ok';
      aciklama = (minPpo < 30 ? 'En az bir değer < %30 olduğundan doğrudan CPET yapılır; ' : 'Değerlerden biri %30–60 aralığında olduğu için egzersiz testi yapılır; SCT > 22 m / SWT > 400 m ya da ') + 'V̇O₂max > 20 mL/kg/dk saptanırsa hasta düşük risktedir. [[K7 s. 1038–1040]]';
    } else if (p.vo2 >= 10) {
      risk = 'Orta risk (CPET 10–20 mL/kg/dk)';
      renk = 'warn';
      aciklama = (minPpo < 30 ? 'En az bir değer < %30 olduğundan doğrudan CPET gerekir. ' : 'Egzersiz kısıtlılığı nedeniyle CPET yapılır. ') + 'V̇O₂max 10–20 mL/kg/dk orta risktir; yarar–zarar hastayla ayrıntılı görüşülür. [[K7 s. 1038–1040]]';
    } else {
      risk = 'Yüksek risk (> %10 mortalite)';
      renk = 'crit';
      aciklama = 'V̇O₂max < 10 mL/kg/dk iken standart majör rezeksiyon mortalitesi %10’u aşabilir; minör/minimal invaziv veya cerrahi dışı seçenekler konuşulmalıdır. [[K7 s. 1039–1040]]';
    }
    return { seg, pay, ppoFev, ppoDlco, minPpo, risk, renk, aciklama };
  }
  function barCiz(S, x, y, w, val, ad) {
    const col = val > 60 ? 'ok' : val >= 30 ? 'warn' : 'crit';
    const dol = Math.min(100, Math.max(0, val)) / 100 * w;
    let s = S.t(x, y, `${ad}: %${val}`, { c: 'b', renk: col });
    s += S.kutu(x, y + 8, w, 16, { r: 6, dolgu: 'paper', renk: 'line' });
    s += S.kutu(x, y + 8, dol, 16, { r: 6, dolgu: col + '-soft', renk: col });
    s += S.cizgi([[x + w * 0.3, y + 5], [x + w * 0.3, y + 27]], { renk: 'crit', w: 1.5, kesik: true });
    s += S.cizgi([[x + w * 0.6, y + 5], [x + w * 0.6, y + 27]], { renk: 'ok', w: 1.5, kesik: true });
    s += S.t(x + w * 0.3, y + 40, '%30', { a: 'middle', c: 'k m' }) + S.t(x + w * 0.6, y + 40, '%60', { a: 'middle', c: 'k m' });
    return s;
  }
  function ppoCiz(S, t, p) {
    const dar = S.dar, r = ppoHesap(p);
    const lx = 14, lw = dar ? 352 : 292;
    let s = '';
    const modAd = p.cer === 'lob' ? `Segment sayımı (${r.seg}/19 = %${Math.round(r.pay * 100)})` : `Q taraması (perfüzyon payı %${p.kayip})`;
    s += S.kutu(lx, 12, lw, 54, { dolgu: 'basic-soft', renk: 'basic', yazi: [modAd, p.cer === 'lob' ? 'ppo = preop × (1 − y/z)' : 'ppo = preop × (1 − Q payı)'] });
    s += barCiz(S, lx, 90, lw, r.ppoFev, 'ppoFEV₁');
    s += barCiz(S, lx, 152, lw, r.ppoDlco, 'ppoDLCO');
    s += S.kutu(lx, 210, lw, 44, { dolgu: 'paper', renk: 'line', yazi: [`Seçilen V̇O₂max: ${p.vo2} mL/kg/dk`, 'Eşikler: >20 düşük · 10–20 orta · <10 yüksek'] });

    const rx = dar ? 14 : 324, ry = dar ? 272 : 12, rw = dar ? 352 : 302;
    const ad1 = true, ad2 = r.minPpo <= 60, ad3 = r.minPpo < 30 || (ad2 && p.vo2 <= 20);
    s += S.kutu(rx, ry, rw, 44, { dolgu: 'clin-soft', renk: 'clin', yazi: ['1. Kardiyak değerlendirme uygun', 'Postbronkodilatör FEV₁ ve DLCO ölç'] });
    s += S.ok([[rx + rw / 2, ry + 44], [rx + rw / 2, ry + 62]], { renk: 'muted' });
    s += S.kutu(rx, ry + 62, rw, 44, { dolgu: ad2 ? 'warn-soft' : 'ok-soft', renk: ad2 ? 'warn' : 'ok', yazi: [`2. En düşük ppo: %${r.minPpo}`, r.minPpo > 60 ? '> %60 → ek test gerekmez' : '%30–60: SCT/SWT · < %30: CPET'] });
    s += S.ok([[rx + rw / 2, ry + 106], [rx + rw / 2, ry + 124]], { renk: 'muted' });
    s += S.kutu(rx, ry + 124, rw, 44, { soluk: !ad3 && r.minPpo > 60, dolgu: ad3 ? 'accent-soft' : 'paper', renk: ad3 ? 'accent' : 'line', yazi: ['3. Egzersiz / CPET değerlendirmesi', 'SCT <22 m veya SWT <400 m → CPET'] });
    s += S.ok([[rx + rw / 2, ry + 168], [rx + rw / 2, ry + 186]], { renk: 'muted' });
    s += S.kutu(rx, ry + 186, rw, 46, { dolgu: r.renk + '-soft', renk: r.renk, w: 2.2, yazi: r.risk });
    return s;
  }
  VIZ.kl06b_ppo = (el) => SEKIL.sahne(el, {
    baslik: 'Öngörülen postoperatif akciğer fonksiyonu ve ACCP risk algoritması',
    vb: [640, 272], vbDar: [380, 520],
    secenek: { id: 'cer', ad: 'Hesaplama yöntemi', liste: [{ d: 'lob', ad: 'Lobektomi (segment sayımı)' }, { d: 'pnom', ad: 'Pnömonektomi (Q taraması)' }] },
    param: [
      { id: 'fev', ad: 'Preop FEV₁', min: 40, max: 110, adim: 2, deger: 76, birim: '%' },
      { id: 'dlco', ad: 'Preop DLCO', min: 40, max: 110, adim: 2, deger: 72, birim: '%' },
      { id: 'kayip', ad: 'Çıkarılan fonksiyonel akciğer payı', min: 15, max: 58, adim: 1, deger: 26, birim: '%' },
      { id: 'vo2', ad: 'V̇O₂max (CPET)', min: 8, max: 26, adim: 1, deger: 16, birim: 'mL/kg/dk' }
    ],
    ciz: ppoCiz,
    metin: (p) => ppoHesap(p).aciklama
  });

  /* ---------- 3) Hazırlık, damar yolu, indüksiyon ve lateral pozisyon ---------- */
  const HZ_AD = ['Ekipman & Analjezi', 'Damar Yolu & İzlem', 'İndüksiyon & Tüp', 'Lateral Pozisyon'];
  const HZ_M = [
    'Özel ekipman (tek/çift lümenli tüpler, FOB, tüp değiştirici, CPAP sistemi, bronkodilatör adaptörü) ve koagülasyon uygunsa torasik epidural ya da ERAS blok planı baştan hazırlanır. [[K7 s. 1042]]',
    'Açık toraks cerrahisinde en az bir 14–16 G yol zorunludur; büyük tümör ve sınırlı rezervide arter basıncı izlenir, subklavyen kateter konacaksa ventile edilen tarafta pnömotorakstan kaçınmak için torakotomi tarafına takılır. [[K7 s. 1042–1043]]',
    'Tam preoksijenasyon sonrası yeterli anestezi derinliği refleks bronkospazm ve pressör yanıtı önler; tanısal bronkoskopi yapılacaksa tek lümenli ETT veya LMA ardından DLT’ye geçilir. [[K7 s. 1043]]',
    'Lateral dekübitte alttaki kol fleksiyonda, üstteki kol baş önünde uzatılıp skapula uzaklaştırılır; kol/bacak arası yastık ve alttaki aksilla altına rulo konur, gözler ve alt kulak korunur. [[K7 s. 1043–1044]]'
  ];
  function hzOrtak(S, i) {
    const dar = S.dar, w = dar ? 168 : 146;
    let s = '';
    HZ_AD.forEach((ad, k) => {
      const on = k === i, x = dar ? 14 + (k % 2) * 182 : 10 + k * 158, y = dar ? 8 + Math.floor(k / 2) * 44 : 10;
      s += S.kutu(x, y, w, 34, { yazi: ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.2 : 1.5 });
      if (!dar && k < 3) s += S.ok([[x + w + 2, y + 17], [x + 156, y + 17]], { renk: 'muted' });
    });
    return s;
  }
  function hzCiz(S, i) {
    const dar = S.dar, W = S.w, y0 = dar ? 104 : 64, x = 14, w = W - 28;
    if (i === 0) {
      const ogeler = [
        ['Tek & çift', 'lümenli tüpler'], ['Fleksibl', 'bronkoskop (FOB)'],
        ['Uzun ince', 'tüp değiştirici'], ['CPAP sistemi', '& BD adaptörü'],
        ['Torasik', 'epidural'], ['Paravertebral /', 'yara kateteri']
      ];
      const n = dar ? 2 : 3, bw = (w - (n - 1) * 10) / n, bh = 58;
      let s = '';
      ogeler.forEach((a, k) => {
        const bx = x + (k % n) * (bw + 10), by = y0 + Math.floor(k / n) * (bh + 10);
        s += S.kutu(bx, by, bw, bh, { yazi: a, dolgu: k < 4 ? 'clin-soft' : 'basic-soft', renk: k < 4 ? 'clin' : 'basic' });
      });
      return s + S.t(W / 2, y0 + (dar ? 3 : 2) * (bh + 10) + 14, 'Antiagregan/antikoagülan varsa epidural yerine multimodal ERAS', { a: 'middle', c: 'b k', renk: 'warn' });
    }
    if (i === 1) {
      const b1 = blok(S, x, y0, dar ? w : 288, 'Venöz yol ve monitörizasyon', ['En az bir 14–16 G IV yol zorunlu', 'Kan ısıtıcı + hızlı infüzyon cihazı', 'Arter: büyük tümör, düşük rezerv, KVH', 'CO: biyoempedans, nabız kontur, TPTD', 'TEE: KAH/PH’de hipovolemi ve RV/LV'], { dolgu: 'clin-soft', renk: 'clin' });
      const rx = dar ? x : x + 304, ry = dar ? y0 + b1.h + 12 : y0, rw = dar ? w : w - 304;
      let s = b1.s + S.kutu(rx, ry, rw, 134, { dolgu: 'paper', renk: 'line' });
      s += S.t(rx + rw / 2, ry + 22, 'Subklavyen kateter tarafı', { a: 'middle', c: 'b' });
      s += S.kutu(rx + 14, ry + 36, (rw - 38) / 2, 54, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Torakotomi', 'tarafı ✓'] });
      s += S.kutu(rx + 24 + (rw - 38) / 2, ry + 36, (rw - 38) / 2, 54, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Ventile', 'taraf ✗'] });
      s += S.t(rx + rw / 2, ry + 114, 'Ventile akciğerde pnömotorakstan kaçın', { a: 'middle', c: 'k', renk: 'crit' });
      return s;
    }
    if (i === 2) {
      const ad = [['1. Preoksijenasyon', 'Tüm hastalarda tam'], ['2. Yeterli derinlik', 'Bronkospazm & pressör yanıtı önle'], ['3. Tanısal FOB varsa', 'Tek lümen ETT / LMA → DLT değişimi'], ['4. Kontrollü ventilasyon', 'Atelektazi ve mediastinal kaymayı önle']];
      const n = dar ? 1 : 2, bw = (w - (n - 1) * 12) / n, bh = dar ? 58 : 68;
      let s = '';
      ad.forEach((a, k) => {
        const bx = x + (k % n) * (bw + 12), by = y0 + Math.floor(k / n) * (bh + 10);
        s += S.kutu(bx, by, bw, bh, { yazi: a, dolgu: k === 1 ? 'accent-soft' : 'basic-soft', renk: k === 1 ? 'accent' : 'basic' });
      });
      const yAlt = y0 + (dar ? 4 : 2) * (bh + 10) + 12;
      return s + S.t(W / 2, yAlt, dar ? ['Volatil ajanlar OLV’de akciğeri koruyabilir', 'NIVATS’ta LMA kullanılabilir'] : 'Volatil ajanlar OLV sırasında akciğeri hasardan koruyabilir · NIVATS’ta LMA', { a: 'middle', c: 'k m' });
    }
    // Adım 3: Lateral pozisyon
    let s = S.kutu(x, y0, w, dar ? 248 : 186, { dolgu: 'paper', renk: 'line' });
    const cx = dar ? W / 2 + 12 : x + w * 0.42, cy = y0 + (dar ? 104 : 88);
    s += S.kutu(cx - 80, cy - 28, 160, 52, { r: 22, dolgu: 'clin-soft', renk: 'clin', yazi: 'Lateral gövde' });
    s += S.daire(cx - 104, cy - 2, 18, { dolgu: 'paper', renk: 'ink' });
    s += S.cizgi([[cx - 90, cy - 26], [cx - 126, cy - 40]], { renk: 'accent', w: 5 });
    s += S.t(dar ? W / 2 : cx - 116, cy - 52, 'Üst kol önde (skapula açık)', { a: 'middle', c: 'b k', renk: 'accent' });
    s += S.cizgi([[cx - 56, cy + 26], [cx - 88, cy + 52]], { renk: 'basic', w: 5 });
    s += S.t(cx - 88, cy + 70, 'Alt kol fleksiyonda', { a: 'middle', c: 'k', renk: 'basic' });
    s += S.daire(cx - 30, cy + 34, 10, { dolgu: 'warn-soft', renk: 'warn', w: 2 });
    s += S.t(dar ? cx + 46 : cx + 10, cy + 48, dar ? ['Aksiller rulo', '(omuz basısı ↓)'] : 'Aksiller rulo (omuz basısını azalt)', { a: dar ? 'middle' : 'start', c: 'b k', renk: 'warn' });
    s += S.t(dar ? W / 2 : cx + 96, dar ? y0 + 216 : cy - 32, 'Yastıklar: kollar & bacaklar arası', { a: dar ? 'middle' : 'start', c: 'k' });
    s += S.t(dar ? W / 2 : cx - 104, dar ? y0 + 236 : cy + 32, 'Göz ve alt kulak basısız', { a: 'middle', c: 'k', renk: 'crit' });
    return s;
  }
  VIZ.kl06b_hazir = (el) => SEKIL.adim(el, {
    baslik: 'Hazırlıktan lateral dekübit pozisyonuna dört kontrol',
    vb: [640, 290], vbDar: [380, 424], oto: false,
    adimlar: HZ_AD.map((ad, i) => ({ ad, metin: HZ_M[i], ciz: (S) => hzCiz(S, i) })),
    ortak: (S, i) => hzOrtak(S, i)
  });

  /* ---------- 4) Koruyucu OLV, basınçlar ve alt akciğer sendromu ---------- */
  function olvHesap(p) {
    const asiri = p.sivi === 'asiri';
    const pplat = Math.round(7 + p.peep + p.vt * 2.2);
    const ppeak = pplat + 6;
    const uyari = [];
    if (p.vt < 3) uyari.push(['Derekrutman / Atelektazi (<3 mL/kg)', 'crit']);
    if (p.vt >= 6) uyari.push(['Yüksek VT (≥6 mL/kg) → ALI riski', 'crit']);
    if (pplat >= 25) uyari.push(['Plato ≥25 cmH₂O → barotravma riski', 'crit']);
    if (ppeak >= 35) uyari.push(['Tepe ≥35 cmH₂O → sınır aşıldı', 'crit']);
    if (p.fio2 > 80) uyari.push(['FiO₂ >%80 → oksijen toksisitesi riski', 'warn']);
    if (asiri) uyari.push(['Alt akciğer sendromu → şant ↑', 'crit']);
    const iyi = uyari.length === 0;
    const metin = iyi
      ? `Koruyucu OLV hedefleri sağlanıyor: VT < 6 mL/kg (ve ≥ 3 mL/kg), FiO₂ %50–80, plato < 25 cmH₂O, tepe < 35 cmH₂O ve hedefe yönelik sıvı tedavisi. [[K7 s. 1044–1045]]`
      : `Dikkat: ${uyari.map((u) => u[0]).join('; ')}. Koruyucu strateji PCV ile < 6 mL/kg VT (≥ 3 mL/kg), %50–80 FiO₂, < 25 cmH₂O plato, < 35 cmH₂O tepe basıncı ve aşırı sıvıdan kaçınmayı hedefler. [[K7 s. 1044–1046]]`;
    return { asiri, pplat, ppeak, uyari, iyi, metin };
  }
  function olvCiz(S, t, p) {
    const dar = S.dar, r = olvHesap(p);
    const faz = RM ? 0.6 : 0.5 + 0.5 * Math.sin(t * 2 * PI / 3);
    const olcek = 0.72 + (p.vt / 9) * 0.28 * faz;
    const x0 = dar ? 20 : 14, y0 = 14, lw = dar ? 340 : 284;
    let s = S.kutu(x0, y0, lw, 226, { dolgu: 'paper', renk: 'line' });
    s += S.t(x0 + lw / 2, y0 + 20, 'Lateral dekübitte OLV (şematik)', { a: 'middle', c: 'b' });
    // Üstteki kollabe akciğer
    s += S.kutu(x0 + 34, y0 + 36, lw - 68, 50, { r: 16, dolgu: 'muted', renk: 'line', soluk: true });
    s += S.t(x0 + lw / 2, y0 + 66, 'Üstte opere akciğer (kollabe)', { a: 'middle', c: 'b k' });
    // Alttaki ventile akciğer
    const ah = 74 * olcek, ay = y0 + 138 - ah / 2;
    s += S.kutu(x0 + 24, ay, lw - 48, ah + 18, { r: 18, dolgu: r.asiri ? 'warn-soft' : 'basic-soft', renk: r.asiri ? 'warn' : 'basic', w: 2 });
    s += S.t(x0 + lw / 2, y0 + 142, `Altta ventile akciğer (VT ${String(p.vt).replace('.', ',')} mL/kg)`, { a: 'middle', c: 'b k' });
    if (r.asiri) {
      s += S.kutu(x0 + 28, y0 + 178, lw - 56, 22, { r: 6, dolgu: 'crit-soft', renk: 'crit', yazi: 'Yerçekimiyle sıvı transüdasyonu (şant ↑)' });
    } else if (p.vt < 3) {
      s += S.kutu(x0 + 28, y0 + 178, lw - 56, 22, { r: 6, dolgu: 'warn-soft', renk: 'warn', yazi: 'Tabanda derekrutman / atelektazi' });
    }

    const rx = dar ? 14 : 314, ry = dar ? 256 : 14, rw = dar ? 352 : 312;
    s += S.kutu(rx, ry, rw, 226, { dolgu: 'paper', renk: 'line' });
    const cizBar = (yy, ad, val, lim) => {
      const col = val >= lim ? 'crit' : val >= lim - 3 ? 'warn' : 'ok';
      const bw = rw - 28, dol = Math.min(1, val / 45) * bw, lx = Math.min(1, lim / 45) * bw;
      let o = S.t(rx + 14, yy, `${ad}: ${val} cmH₂O (hedef <${lim})`, { c: 'b k', renk: col });
      o += S.kutu(rx + 14, yy + 6, bw, 14, { r: 5, dolgu: 'chip', renk: 'line' });
      o += S.kutu(rx + 14, yy + 6, dol, 14, { r: 5, dolgu: col + '-soft', renk: col });
      o += S.cizgi([[rx + 14 + lx, yy + 3], [rx + 14 + lx, yy + 23]], { renk: 'crit', w: 2, kesik: true });
      return o;
    };
    s += cizBar(ry + 26, 'Plato basıncı', r.pplat, 25);
    s += cizBar(ry + 72, 'Tepe basıncı', r.ppeak, 35);
    const rozetRenk = r.iyi ? 'ok' : r.uyari[0][1];
    const rozetYazi = r.iyi ? 'Koruyucu OLV hedefinde ✓' : r.uyari[0][0];
    s += S.rozet(rx + rw / 2, ry + 132, rozetYazi, { dolgu: rozetRenk + '-soft', renk: rozetRenk, w: rw - 24 });
    s += S.t(rx + 14, ry + 166, `ALI: tüm rezeksiyon %2,5 · pnömonektomi %7,9`, { c: 'k' });
    s += S.t(rx + 14, ry + 186, `ALI mortalite / majör morbiditesi ≈ %40`, { c: 'k', renk: 'crit' });
    s += S.t(rx + 14, ry + 206, `Halojenli ajan < 1 MAC: HPV’ye minimal etki`, { c: 'k m' });
    return s;
  }
  VIZ.kl06b_olv = (el) => SEKIL.sahne(el, {
    baslik: 'Koruyucu tek akciğer ventilasyonu ve alt akciğer sendromu',
    vb: [640, 254], vbDar: [380, 496], hareket: true, sure: 3,
    secenek: { id: 'sivi', ad: 'Sıvı yönetimi', liste: [{ d: 'hedef', ad: 'Hedefe yönelik sıvı' }, { d: 'asiri', ad: 'Aşırı sıvı yükü' }] },
    param: [
      { id: 'vt', ad: 'Tidal hacim (VT)', min: 2, max: 9, adim: 0.5, deger: 5.5, birim: 'mL/kg' },
      { id: 'fio2', ad: 'FiO₂', min: 40, max: 100, adim: 5, deger: 60, birim: '%' },
      { id: 'peep', ad: 'PEEP', min: 0, max: 12, adim: 1, deger: 5, birim: 'cmH₂O' }
    ],
    ciz: olvCiz,
    metin: (p) => olvHesap(p).metin
  });

  /* ---------- 5) OLV hipoksemi 7 basamaklı algoritması ---------- */
  const HIP_AD = [
    ['1. FOB & Aspirasyon', 'Cerrahi manipülasyonla yeri kayabilen DLT/bloker konumunu trakeal lümenden tekrarlanan FOB ile doğrulayın, her iki lümeni aspire edin. [[K7 s. 1046]]'],
    ['2. FiO₂ = 1,0', 'Altta kalan ventile edilen akciğere verilen oksijen fraksiyonunu hemen 1,0’a yükseltin. [[K7 s. 1046]]'],
    ['3. Rekruitman', 'Altta kalan ventile edilen akciğere uygulanan rekruitman manevraları atelektaziyi açıp şantı düzeltebilir. [[K7 s. 1046]]'],
    ['4. Alt PEEP', 'Atelektaziyi önlemek için altta kalan opere edilmeyen akciğere yeterli, ancak aşırı olmayan PEEP uygulayın. [[K7 s. 1046]]'],
    ['5. Üst CPAP / O₂', 'Opere edilen akciğere CPAP veya blow-by oksijen verin; VATS sırasında kontrolsüz şişme cerrahi görüşü bozacağı için dikkatli uygulayın. [[K7 s. 1046]]'],
    ['6. İki Akciğer / PA', 'Şiddetli hipoksemide iki akciğer ventilasyonuna geçin; pnömonektomi sırasında şantı kesmek için mümkünse pulmoner artere klemp konabilir. [[K7 s. 1047]]'],
    ['7. KOAH Pnömotoraks', 'KOAH hastasında şiddetli hipoksemide altta kalan ventile tarafta pnömotorakstan şüphelenin: cerrahiyi durdurun, opere akciğeri açın ve karşı hemitoraksa göğüs tüpü takın. [[K7 s. 1047]]']
  ];
  function hipOrtak(S, i) {
    const dar = S.dar, x0 = dar ? 20 : 12, y0 = 10, lw = dar ? 340 : 280;
    let s = S.kutu(x0, y0, lw, 220, { dolgu: 'paper', renk: 'line' });
    s += S.cizgi([[x0 + 36, y0 + 62], [x0 + 115, y0 + 62]], { renk: 'ink', w: 6 });
    s += S.cizgi([[x0 + 115, y0 + 62], [x0 + 165, y0 + 46]], { renk: 'accent', w: 4 });
    s += S.cizgi([[x0 + 115, y0 + 62], [x0 + 165, y0 + 82]], { renk: 'basic', w: 4 });
    // Üst opere ve alt ventile akciğer
    s += S.kutu(x0 + 165, y0 + 22, lw - 180, 62, { r: 16, dolgu: i === 4 || i === 5 || i === 6 ? 'ok-soft' : 'muted', renk: i === 4 || i === 5 || i === 6 ? 'ok' : 'line', soluk: !(i === 4 || i === 5 || i === 6), yazi: 'Üst (opere) akciğer' });
    s += S.kutu(x0 + 165, y0 + 114, lw - 180, 82, { r: 16, dolgu: i === 6 ? 'crit-soft' : 'basic-soft', renk: i === 6 ? 'crit' : 'basic', w: 2, yazi: i === 6 ? ['Alt akciğer:', 'Pnömotoraks!'] : 'Alt (ventile) akciğer' });
    // Adıma özel görsel vurgu
    if (i === 0) s += S.daire(x0 + 115, y0 + 62, 10, { dolgu: 'accent', renk: 'paper', w: 2 }) + S.t(x0 + 80, y0 + 102, 'FOB kontrolü', { a: 'middle', c: 'b k', renk: 'accent' });
    if (i === 1) s += S.rozet(x0 + 78, y0 + 34, 'FiO₂ → 1,0', { dolgu: 'accent-soft', renk: 'accent' });
    if (i === 2) s += S.ok([[x0 + 185, y0 + 154], [x0 + 185, y0 + 124]], { renk: 'ok', w: 2.5 }) + S.t(x0 + 84, y0 + 158, 'Rekruitman', { a: 'middle', c: 'b k', renk: 'ok' });
    if (i === 3) s += S.rozet(x0 + 84, y0 + 158, 'Dengeli PEEP', { dolgu: 'basic-soft', renk: 'basic' });
    if (i === 4) s += S.ok([[x0 + 95, y0 + 42], [x0 + 160, y0 + 42]], { renk: 'ok', w: 2.5 }) + S.t(x0 + 84, y0 + 30, 'CPAP / O₂', { a: 'middle', c: 'b k', renk: 'ok' });
    if (i === 5) s += S.cizgi([[x0 + 148, y0 + 100], [x0 + 178, y0 + 100]], { renk: 'crit', w: 4 }) + S.t(x0 + 84, y0 + 158, '2 akciğer / PA klemp', { a: 'middle', c: 'b k', renk: 'crit' });
    if (i === 6) s += S.ok([[x0 + 110, y0 + 186], [x0 + 170, y0 + 174]], { renk: 'crit', w: 3 }) + S.t(x0 + 80, y0 + 168, 'Acil göğüs tüpü', { a: 'middle', c: 'b k', renk: 'crit' });

    const bx = dar ? 14 : 308, by = dar ? 242 : 10, bw = dar ? 352 : 320;
    const basliklar = ['1. Tüp ve sekresyon kontrolü', '2. Oksijen fraksiyonunu artır', '3. Alt akciğeri aç', '4. Alt akciğere PEEP ayarla', '5. Üst akciğere oksijen / CPAP', '6. İki akciğere dön veya PA klemp', '7. KOAH’ta karşı pnömotoraks'];
    const satirlar = [
      ['Trakeal lümenden FOB ile yer doğrula', 'Cerrahi traksiyon tüpü kaydırabilir', 'Her iki lümeni aspire et'],
      ['Ventile edilen akciğere FiO₂ 1,0 ver', 'Geçici kurtarma adımıdır'],
      ['Alttaki akciğere rekruitman uygula', 'Atelektaziyi açar, şantı azaltır'],
      ['Yeterli ama aşırı olmayan PEEP seç', 'Atelektaziyi önler; aşırısından kaçın'],
      ['Opere akciğere CPAP veya blow-by O₂', 'VATS’ta cerrahi görüşü bozabilir'],
      ['Şiddetli hipoksemide OLV’yi sonlandır', 'Pnömonektomide PA klempi şantı keser'],
      ['Cerrahiyi durdur, opere akciğeri şişir', 'Ventile edilen tarafa hemen göğüs tüpü']
    ];
    s += blok(S, bx, by, bw, basliklar[i], satirlar[i], { dolgu: i >= 5 ? 'crit-soft' : 'clin-soft', renk: i >= 5 ? 'crit' : 'clin', lh: 22 }).s;
    return s;
  }
  VIZ.kl06b_hipoksemi = (el) => SEKIL.adim(el, {
    baslik: 'Tek akciğer ventilasyonunda hipoksemi tedavi basamakları',
    vb: [640, 244], vbDar: [380, 396], oto: false,
    adimlar: HIP_AD.map(([ad, metin]) => ({ ad, metin })),
    ortak: (S, i) => hipOrtak(S, i)
  });

  /* ---------- 6) Postoperatif yaşamı tehdit eden komplikasyonlar ---------- */
  const POST_MOD = {
    kanama: [
      'Postoperatif kanama',
      'Torakotomilerin ≈ %3’ünü komplike eder ve %20’ye varan mortalite taşır; > 200 mL/saat göğüs tüpü drenajı, hipotansiyon, taşikardi ve düşen hematokrit acil eksplorasyon gerektirir. [[K7 s. 1048]][[K7 s. 1050]]',
      ['Göğüs tüpü drenajı > 200 mL/saat', 'Hipotansiyon · taşikardi · Hct düşüşü', 'İnsidans ≈ %3 · mortalite ≤ %20', 'Tedavi: acil eksploratris torakotomi']
    ],
    bpf: [
      'Bronkoplevral fistül',
      'Göğüs tüpünden ani büyük hava kaçağı, artan pnömotoraks ve parsiyel kollapsla gelir; ilk 24–72 saatte cerrahi kapama yetersizliğinden, geç dönemde iskemi/enfeksiyona bağlı nekrozdan kaynaklanır. [[K7 s. 1049–1050]]',
      ['Göğüs tüpünden ani büyük hava kaçağı', 'Artan pnömotoraks + parsiyel kollaps', '24–72 saat: yetersiz güdük kapatılması', 'Geç dönem: iskemi/enfeksiyon nekrozu']
    ],
    torsiyon: [
      'Lob / segment torsiyonu',
      'Kalan akciğer hemitoraksı doldururken dönüp pulmoner veni tıkar; hızla hemoptizi ve infarktüs gelişir, grafide büyüyen homojen dansite ve bronkoskopide kapalı lob orifisi görülür. [[K7 s. 1050]]',
      ['Pulmoner ven tıkanması → çıkış obstrüksiyonu', 'Hızla hemoptizi ve akciğer infarktüsü', 'Grafi: büyüyen homojen dansite', 'FOB: kapalı lob orifisi → acil torakotomi']
    ],
    hernisag: [
      'Sağ kardiyak herniasyon',
      'Sağ pnömonektomi sonrası perikard defektinden kalp sağa fıtıklaşır; santral venlerin torsiyonu nedeniyle yükselmiş CVP ile birlikte ani ağır hipotansiyon gelişir. [[K7 s. 1050]]',
      ['Basınç farkı → perikard defektinden fıtık', 'Santral ven torsiyonu gelişir', 'Ani ağır hipotansiyon + YÜKSEK CVP', 'Grafi: kalp gölgesi sağda → acil cerrahi']
    ],
    hernisol: [
      'Sol kardiyak herniasyon',
      'Sol pnömonektomi sonrası kalp sola fıtıklaştığında miyokard ani basıya uğrayarak hipotansiyon, iskemi ve infarktüse yol açar; grafide kalp gölgesi opere hemitoraksa kaymıştır. [[K7 s. 1050]]',
      ['Sol pnömonektomi sonrası perikard defekti', 'Miyokardın ani mekanik basısı', 'Hipotansiyon · miyokard iskemisi · infarktüs', 'Grafi: kalp gölgesi solda → acil cerrahi']
    ]
  };
  function postCiz(S, t, p) {
    const dar = S.dar, x0 = dar ? 20 : 14, y0 = 12, lw = dar ? 340 : 284, m = p.m;
    let s = S.kutu(x0, y0, lw, 212, { dolgu: 'paper', renk: 'line' });
    s += S.t(x0 + 62, y0 + 18, 'Sağ', { a: 'middle', c: 'k m' }) + S.t(x0 + lw - 62, y0 + 18, 'Sol', { a: 'middle', c: 'k m' });
    s += S.kutu(x0 + 16, y0 + 26, 94, 170, { r: 14, dolgu: 'paper', renk: 'line' });
    s += S.kutu(x0 + lw - 110, y0 + 26, 94, 170, { r: 14, dolgu: 'paper', renk: 'line' });
    const hCx = m === 'hernisag' ? x0 + 82 : m === 'hernisol' ? x0 + lw - 82 : x0 + lw / 2;
    s += S.daire(hCx, y0 + 114, 24, { dolgu: m.startsWith('herni') ? 'crit-soft' : 'clin-soft', renk: m.startsWith('herni') ? 'crit' : 'clin', w: 2 });
    s += S.t(hCx, y0 + 118, 'Kalp', { a: 'middle', c: 'b k' });
    if (m === 'kanama') {
      s += S.kutu(x0 + 24, y0 + 136, 78, 52, { r: 8, dolgu: 'crit-soft', renk: 'crit', yazi: 'Hemotoraks' });
      s += S.ok([[x0 + 24, y0 + 166], [x0 + 2, y0 + 188]], { renk: 'crit', w: 3 });
      s += S.t(x0 + 62, y0 + 206, '>200 mL/saat', { a: 'middle', c: 'b k', renk: 'crit' });
    } else if (m === 'bpf') {
      s += S.kutu(x0 + 24, y0 + 34, 78, 74, { r: 8, dolgu: 'warn-soft', renk: 'warn', yazi: ['Pnömotoraks', 'artıyor'] });
      s += S.ok([[x0 + 96, y0 + 90], [x0 + 2, y0 + 150]], { renk: 'warn', w: 2.5, kesik: true });
      s += S.t(x0 + 62, y0 + 206, 'Büyük hava kaçağı', { a: 'middle', c: 'b k', renk: 'warn' });
    } else if (m === 'torsiyon') {
      s += S.daire(x0 + 63, y0 + 96, 26, { dolgu: 'crit-soft', renk: 'crit', w: 2.5 });
      s += S.ok([[x0 + 46, y0 + 82], [x0 + 80, y0 + 110]], { renk: 'crit', w: 2.5 });
      s += S.t(x0 + 62, y0 + 148, ['Venöz tıkanma', '→ infarktüs'], { a: 'middle', c: 'b k', renk: 'crit' });
    } else if (m === 'hernisag') {
      s += S.ok([[x0 + lw / 2, y0 + 114], [x0 + 108, y0 + 114]], { renk: 'crit', w: 3 });
      s += S.t(x0 + 62, y0 + 52, 'CVP ↑↑ + Hipotansiyon', { a: 'middle', c: 'b k', renk: 'crit' });
    } else {
      s += S.ok([[x0 + lw / 2, y0 + 114], [x0 + lw - 108, y0 + 114]], { renk: 'crit', w: 3 });
      s += S.t(x0 + lw - 62, y0 + 52, 'Miyokard basısı', { a: 'middle', c: 'b k', renk: 'crit' });
    }
    const bx = dar ? 14 : 314, by = dar ? 236 : 12, bw = dar ? 352 : 312;
    s += blok(S, bx, by, bw, POST_MOD[m][0], POST_MOD[m][2], { dolgu: m === 'bpf' ? 'warn-soft' : 'crit-soft', renk: m === 'bpf' ? 'warn' : 'crit', lh: 22 }).s;
    return s;
  }
  VIZ.kl06b_postop = (el) => SEKIL.sahne(el, {
    baslik: 'Torakotomi sonrası yaşamı tehdit eden acil komplikasyonlar',
    vb: [640, 238], vbDar: [380, 404],
    secenek: { id: 'm', ad: 'Komplikasyon', liste: Object.keys(POST_MOD).map((d) => ({ d, ad: POST_MOD[d][0] })) },
    ciz: postCiz,
    metin: (p) => POST_MOD[p.m][1]
  });
})();
