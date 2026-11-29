(function () {
  'use strict';
  const VIZ = window.VIZ;
  const RM = window.VIZ_YARDIM.RM;
  const PI = Math.PI;

  function blok(S, x, y, w, baslik, satirlar, o = {}) {
    const lh = o.lh || 17;
    const h = 30 + lh * satirlar.length;
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'clin-soft', renk: o.renk || 'clin', w: o.w || 1.6 });
    s += S.t(x + 12, y + 20, baslik, { c: 'b', renk: o.baslikRenk || 'ink' });
    satirlar.forEach((l, j) => { s += S.t(x + 12, y + 41 + lh * j, l, { c: o.satirC || 'k', lh }); });
    return { s, h };
  }

  /* ---------- 1) Akım-hacim halkası: Normal vs KOAH vs Restriktif ---------- */
  const HALKA_VERI = {
    norm: [
      { tlc: 6.0, rv: 1.2, pef: 7.6, pif: 5.0, scoop: 0.05 },
      { tlc: 6.0, rv: 1.2, pef: 7.6, pif: 5.0, scoop: 0.05 },
      { tlc: 6.0, rv: 1.2, pef: 7.6, pif: 5.0, scoop: 0.05 }
    ],
    koah: [
      { tlc: 6.5, rv: 2.0, pef: 5.6, pif: 4.5, scoop: 0.45 },
      { tlc: 7.2, rv: 2.8, pef: 4.1, pif: 4.0, scoop: 0.75 },
      { tlc: 7.8, rv: 3.6, pef: 2.8, pif: 3.5, scoop: 1.05 }
    ],
    rest: [
      { tlc: 4.7, rv: 1.0, pef: 6.4, pif: 4.2, scoop: -0.12 },
      { tlc: 3.8, rv: 0.8, pef: 5.3, pif: 3.6, scoop: -0.16 },
      { tlc: 3.0, rv: 0.6, pef: 4.2, pif: 2.9, scoop: -0.20 }
    ]
  };
  function halkaNoktalariSaf(d, X, Y) {
    const pts = [], vc = d.tlc - d.rv, vPeak = d.tlc - 0.14 * vc;
    pts.push([X(d.tlc), Y(0)]);
    for (let k = 1; k <= 6; k++) {
      const u = k / 6;
      pts.push([X(d.tlc - 0.14 * vc * u), Y(d.pef * Math.sin((PI / 2) * u))]);
    }
    for (let k = 1; k <= 24; k++) {
      const u = k / 24;
      const v = vPeak - (vPeak - d.rv) * u;
      const q = d.pef * Math.pow(Math.max(0, 1 - u), Math.max(0.55, 1 + d.scoop * 2.1));
      pts.push([X(v), Y(q)]);
    }
    for (let k = 1; k <= 20; k++) {
      const u = k / 20;
      const v = d.rv + vc * u;
      const q = -d.pif * Math.sin(PI * u);
      pts.push([X(v), Y(q)]);
    }
    return pts;
  }
  function halkaCiz(S, t, p) {
    const dar = S.dar;
    const xL = dar ? 48 : 54, xR = dar ? 356 : 374, yT = dar ? 22 : 24, yB = dar ? 244 : 264;
    const X = (v) => xR - (v / 8) * (xR - xL);
    const Y = (q) => yT + ((8 - q) / 14) * (yB - yT);
    const y0 = Y(0);
    let s = '';
    [0, 2, 4, 6, 8].forEach((v) => {
      s += S.cizgi([[X(v), yT], [X(v), yB]], { renk: 'line', w: 1, soluk: true });
      s += S.t(X(v), yB + 16, String(v), { a: 'middle', c: 'k m' });
    });
    [8, 4, 0, -4].forEach((q) => {
      s += S.cizgi([[xL, Y(q)], [xR, Y(q)]], { renk: q === 0 ? 'muted' : 'line', w: q === 0 ? 1.4 : 1, soluk: q !== 0 });
      s += S.t(xL - 7, Y(q) + 5, (q > 0 ? '+' : '') + q, { a: 'end', c: 'k m' });
    });
    s += S.cizgi([[xL, yT], [xL, yB], [xR, yB]], { renk: 'ink', w: 1.8 });
    s += S.t((xL + xR) / 2, yB + 34, 'Hacim (L) · solda TLC, sağda RV', { a: 'middle', c: 'k' });
    s += S.t(14, (yT + yB) / 2, 'Akım (L/sn)', { a: 'middle', c: 'k', r: -90 });
    s += S.t(xR - 6, yT + 14, 'Ekspirasyon (+)', { a: 'end', c: 'k m' });
    s += S.t(xR - 6, yB - 8, 'İnspirasyon (−)', { a: 'end', c: 'k m' });

    const norm = HALKA_VERI.norm[0];
    if (p.tip !== 'norm') {
      s += S.cizgi(halkaNoktalariSaf(norm, X, Y), { renk: 'muted', w: 2, kesik: true });
    }
    const cur = HALKA_VERI[p.tip][p.sid - 1];
    const col = p.tip === 'norm' ? 'ok' : p.tip === 'koah' ? 'crit' : 'basic';
    const dolgu = col + '-soft';
    s += S.cizgi(halkaNoktalariSaf(cur, X, Y), { renk: col, dolgu, w: 2.8 });
    s += S.daire(X(cur.tlc), y0, 4.5, { dolgu: col, renk: 'paper', w: 1.5 });
    s += S.daire(X(cur.rv), y0, 4.5, { dolgu: col, renk: 'paper', w: 1.5 });
    s += S.t(X(cur.tlc), y0 - 10, 'TLC', { a: 'middle', c: 'b k', renk: col });
    s += S.t(X(cur.rv), y0 + 16, 'RV', { a: 'middle', c: 'b k', renk: col });

    if (p.tip === 'koah') {
      s += S.ok([[X(6.1), y0 - 26], [X(cur.tlc), y0 - 26]], { renk: 'warn', w: 2 });
      s += S.t((X(6.1) + X(cur.tlc)) / 2, y0 - 34, 'hiperinflasyon', { a: 'middle', c: 'k', renk: 'warn' });
    } else if (p.tip === 'rest') {
      s += S.ok([[X(5.9), y0 - 26], [X(cur.tlc), y0 - 26]], { renk: 'basic', w: 2 });
      s += S.t((X(5.9) + X(cur.tlc)) / 2, y0 - 34, 'hacim ↓', { a: 'middle', c: 'k', renk: 'basic' });
    }

    const bx = dar ? 16 : 396, by = dar ? 294 : 24, bw = dar ? 348 : 230;
    const ozet = p.tip === 'norm'
      ? ['FEV₁: normal', 'FVC: normal', 'FEV₁/FVC: normal', 'RV ve TLC: normal', 'Elastik geri çekilme: korunmuş']
      : p.tip === 'koah'
        ? ['FEV₁: belirgin ↓', 'FVC: normal / ↓', 'FEV₁/FVC: ↓ (obstrüksiyon)', 'RV: ↑ · TLC: amfizemde ↑', '(kronik bronşitte TLC normal)', 'Ekspiryum içbükey (erken kollaps)']
        : ['FEV₁: ↓', 'FVC: ↓', 'FEV₁/FVC: normal (akım korunur)', 'Akciğer hacimleri ve TLC: ↓', 'Kompliyans: ↓ · hızlı yüzeyel solunum'];
    s += blok(S, bx, by, bw, p.tip === 'norm' ? 'Normal spirometri' : p.tip === 'koah' ? 'KOAH örüntüsü' : 'Restriktif örüntü', ozet, {
      dolgu: dolgu, renk: col, baslikRenk: col, lh: 19
    }).s;
    if (!dar) {
      s += S.t(bx + 6, by + 174, p.tip === 'koah' ? 'Kesik eğri: normal referans' : p.tip === 'rest' ? 'Kesik eğri: normal referans' : 'Sert içbükeylik veya daralma yok', { c: 'k m' });
    }
    return s;
  }
  VIZ.kl05b_halka = (el) => SEKIL.sahne(el, {
    baslik: 'Akım–hacim halkası: normal, KOAH ve restriktif',
    vb: [640, 320], vbDar: [380, 456],
    secenek: { id: 'tip', ad: 'Örüntü', liste: [{ d: 'norm', ad: 'Normal' }, { d: 'koah', ad: 'KOAH (Obstrüktif)' }, { d: 'rest', ad: 'Restriktif' }] },
    param: [{ id: 'sid', ad: 'Bozukluk şiddeti (1 hafif, 3 ağır)', min: 1, max: 3, adim: 1, deger: 2 }],
    ciz: halkaCiz,
    metin: (p) => p.tip === 'norm'
      ? 'Normal akım–hacim halkasında ekspiratuvar ve inspiratuvar akımlar ile akciğer hacimleri (RV, TLC) ve FEV₁/FVC oranı korunmuştur. [[K7 s. 994, 1000]]'
      : p.tip === 'koah'
        ? 'KOAH’ta ekspiratuvar hava akımı kısıtlanması ekspiryum eğrisini içbükeyleştirir; özellikle amfizemde elastik geri çekilme ve radyal traksiyon kaybıyla küçük hava yolları erken kapanır, RV, FRC, TLC ve RV/TLC artar (kronik bronşitte RV artar, TLC çoğu zaman normaldir). [[K7 s. 994, 996]]'
        : 'Restriktif akciğer hastalıklarında kompliyans ve akciğer hacimleri azalır, ancak normal ekspiratuvar akım hızları korunur; bu nedenle hem FEV₁ hem FVC düşer fakat FEV₁/FVC oranı normal kalır. [[K7 s. 1000]]'
  });

  /* ---------- 2) Preoperatif hazırlık ve rejyonal anestezi sınırları ---------- */
  const PR_AD = ['SFT ve risk', 'Sigara bırakma', 'İlaç / fizyoterapi', 'Rejyonal sınırlar'];
  const PR_M = [
    'FEV₁ < %50 (1,2–1,5 L) efor dispnesi ve yüksek postoperatif komplikasyon riskiyle, FEV₁ < %25 (< 1 L erkeklerde) minimal aktiviteyle dispne, CO₂ retansiyonu ve pulmoner hipertansiyonla ilişkilidir; büller ve kalp hastalığı da değerlendirilir. [[K7 s. 997–998]]',
    'Yalnızca 24 saat sigarayı bırakmak bile CO (karboksihemoglobin) ve NO/NO₂ (methemoglobin) yükünü azaltarak kuramsal oksijen taşıma yararı sağlar; ancak mukus üretimini azaltıp komplikasyonları düşürmek için en az 6–8 hafta bırakılmalıdır. [[K7 s. 998]]',
    'Astımdan farklı olarak kısa süreli yoğun hazırlık KOAH’ta solunum işlevini sınırlı düzeltir; yine de uzun etkili bronkodilatör ve mukolitikler cerrahi günü sürdürülür, alevlenmeler tedavi edilir ve akciğer genişletme fizyoterapisi uygulanır. [[K7 s. 998]]',
    'Rejyonal anestezi sık tercih edilse de yüksek spinal/epidural akciğer hacimlerini ve öksürüğü bozar; göğüs propriyosepsiyon kaybı ile litotomi veya lateral dekübit uyanık hastada dispneyi artırabilir, interskalen blok hemidiyafragma paralizisi yapabilir. [[K7 s. 998–999]]'
  ];
  function adimUstKutular(S, ak, adlar) {
    let s = '';
    const w = S.dar ? 164 : 145;
    adlar.forEach((ad, k) => {
      const on = k === ak;
      const x = S.dar ? 10 + (k % 2) * 176 : 8 + k * 158, y = S.dar ? 8 + Math.floor(k / 2) * 46 : 12;
      s += S.kutu(x, y, w, 36, { yazi: ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5, yc: on ? 'b' : 'k' });
      if (!S.dar && k < adlar.length - 1) s += S.ok([[x + w + 1, y + 18], [x + 14 + w, y + 18]], { renk: 'muted' });
    });
    return s;
  }
  function prDetay(S, i) {
    const W = S.w, dar = S.dar, y0 = dar ? 108 : 72, x = 12, w = W - 24;
    let s = '';
    if (i === 0) {
      const cw = dar ? w : (w - 14) / 2;
      const a = blok(S, x, y0, cw, 'FEV₁ < %50 (1,2–1,5 L)', ['Efor dispnesi', 'Postoperatif komplikasyon riski ↑', 'Postop ventilasyon / YBÜ konuşulur'], { dolgu: 'warn-soft', renk: 'warn', baslikRenk: 'warn' });
      const y2 = dar ? y0 + a.h + 10 : y0, x2 = dar ? x : x + cw + 14;
      const b = blok(S, x2, y2, cw, 'FEV₁ < %25 (< 1 L erkek)', ['Minimal aktivitede dispne', 'Kronik bronşitte CO₂ retansiyonu ↑', 'Pulmoner hipertansiyon sıklığı ↑'], { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit' });
      const yy = dar ? y2 + b.h + 16 : y0 + Math.max(a.h, b.h) + 20;
      s += a.s + b.s + S.rozet(W / 2, yy + 10, 'Akciğer grafisinde bül + kardiyak değerlendirme', { dolgu: 'clin-soft', renk: 'clin' });
    } else if (i === 1) {
      const cw = dar ? w : (w - 14) / 2;
      const a = blok(S, x, y0, cw, '≥ 24 saat bırakma', ['CO → karboksihemoglobin ↓', 'NO ve NO₂ → methemoglobin ↓', 'Kuramsal O₂ taşıma kapasitesi yararı'], { dolgu: 'basic-soft', renk: 'basic', baslikRenk: 'basic' });
      const y2 = dar ? y0 + a.h + 10 : y0, x2 = dar ? x : x + cw + 14;
      const b = blok(S, x2, y2, cw, '≥ 6–8 hafta bırakma', ['Mukus üretimi ↓, klirens ↑', 'Glutatyon / C vit. tüketimi ve oksidatif hasar ↓', 'Postoperatif pulmoner komplikasyonlar ↓'], { dolgu: 'ok-soft', renk: 'ok', baslikRenk: 'ok' });
      s += a.s + b.s;
    } else if (i === 2) {
      const cw = dar ? w : (w - 14) / 2;
      const a = blok(S, x, y0, cw, 'İlaç ve alevlenme yönetimi', ['Kısa hazırlıkta sınırlı SFT düzelmesi (vs astım)', 'Uzun etkili bronkodilatör ve mukolitikler sürer', 'Alevlenmeler ve enfeksiyonlar tedavi edilir'], { dolgu: 'clin-soft', renk: 'clin', baslikRenk: 'clin' });
      const y2 = dar ? y0 + a.h + 10 : y0, x2 = dar ? x : x + cw + 14;
      const b = blok(S, x2, y2, cw, 'Göğüs fizyoterapisi', ['Teşvik spirometrisi · derin solunum', 'Öksürme · göğüs perküsyonu', 'Postüral drenaj ile sekresyon mobilizasyonu'], { dolgu: 'ok-soft', renk: 'ok', baslikRenk: 'ok' });
      s += a.s + b.s;
    } else {
      const rows = [
        ['Yüksek spinal / epidural', dar ? ['Akciğer hacimleri ↓, yardımcı kaslar kısıtlanır', 'Etkisiz öksürük ve sekresyon retansiyonu'] : ['Akciğer hacimleri ↓ · yardımcı kaslar kısıtlanır · etkisiz öksürük'], 'warn'],
        ['Göğüs propriyosepsiyon kaybı', dar ? ['Litotomi veya lateral dekübit pozisyonu', 'Uyanık hastada dispneyi belirginleştirir'] : ['Litotomi / lateral dekübit pozisyonuyla uyanıkta dispne artar'], 'warn'],
        ['İnterskalen blok', dar ? ['Hemidiyafragmatik paralizi kaygısı nedeniyle', 'akciğer hastalığında daha az caziptir'] : ['Hemidiyafragmatik paralizi kaygısı nedeniyle daha az caziptir'], 'crit']
      ];
      rows.forEach(([bas, satirlar, col], idx) => {
        const yy = y0 + idx * (dar ? 78 : 66);
        s += blok(S, x, yy, w, bas, satirlar, { dolgu: col + '-soft', renk: col, baslikRenk: col, lh: 16 }).s;
      });
    }
    return s;
  }
  VIZ.kl05b_preop = (el) => SEKIL.adim(el, {
    baslik: 'KOAH’ta preoperatif hazırlık ve anestezi seçimi',
    vb: [640, 290], vbDar: [360, 410], oto: false,
    ortak: (S, i) => adimUstKutular(S, i, PR_AD),
    adimlar: PR_AD.map((ad, i) => ({ ad, metin: PR_M[i], ciz: (S) => prDetay(S, i) }))
  });

  /* ---------- 3) Dinamik hiperinflasyon ve oto-PEEP (iPEEP) ---------- */
  const OT_AD = ['Erken kollaps', 'Hava hapsi / iPEEP', 'Klinik tehlikeler', '4 düzeltme'];
  const OT_M = [
    'Pozitif basınçlı ventilasyonda inspiryum hava yolunu açar; ancak amfizemde radyal traksiyon ve elastik geri çekilme kaybı ekspiryumda küçük hava yollarının erken kollabe olmasına yol açar. [[K7 s. 996, 999]]',
    'Ekspiratuvar akım kısıtlanması nedeniyle akciğer boşalmadan sonraki mekanik soluk gelir; hava hapsi, dinamik hiperinflasyon ve artmış intrinsik PEEP (iPEEP) oluşur. [[K7 s. 999]]',
    'Dinamik hiperinflasyon akciğer hasarına, hemodinamik instabiliteye, hiperkapniye ve asidoza yol açabilir; hipotansiyonda pnömotoraks ve hiperkapni/asidoza bağlı sağ kalp yetersizliği de düşünülür. [[K7 s. 999]]',
    'Hava hapsini azaltmak için solunum sayısı ve I:E oranı düşürülür, permisif hiperkapni uygulanır, düşük düzeyde ekstrinsik PEEP verilir ve bronkospazm agresif tedavi edilir. [[K7 s. 999]]'
  ];
  function otopeepDetay(S, i, t) {
    const dar = S.dar, W = S.w;
    if (i === 3) {
      const y0 = dar ? 112 : 74, x = 14, w = W - 28;
      const cw = dar ? w : (w - 14) / 2;
      const kartlar = [
        ['1. Solunum sayısı ↓ ve I:E ↓', 'Ekshalasyona daha fazla süre tanınır', 'ok'],
        ['2. Permisif hiperkapni', 'PaCO₂ ≤ 70 mmHg kısa vadede tolere', 'basic'],
        ['3. Düşük ekstrinsik PEEP', 'Düşük düzey PEEP hava hapsini azaltır', 'clin'],
        ['4. Agresif bronkodilatasyon', 'Geri dönüşlü obstrüksiyon tedavi edilir', 'accent']
      ];
      let s = '';
      kartlar.forEach(([b, a, c], k) => {
        const col = dar ? 0 : k % 2, row = dar ? k : Math.floor(k / 2);
        const kx = x + col * (cw + 14), ky = y0 + row * (dar ? 68 : 96);
        s += blok(S, kx, ky, cw, b, [a], { dolgu: c + '-soft', renk: c, baslikRenk: c }).s;
      });
      return s;
    }

    const u = RM ? 0.72 : (t % 3.2) / 3.2;
    const insp = u < 0.4;
    const daral = insp ? 16 : (i === 0 ? 7 : 4.5);
    const alvR = i === 0 ? (insp ? 34 + 10 * (u / 0.4) : 44 - 10 * ((u - 0.4) / 0.6))
      : i === 1 ? (insp ? 40 + 10 * (u / 0.4) : 50 - 3 * ((u - 0.4) / 0.6))
        : 52 + (insp ? 4 * (u / 0.4) : -1);

    const cx = dar ? 180 : 170, cy = dar ? 196 : 186;
    let s = '';
    const tuy = daral;
    s += S.kutu(cx - 120, cy - 22, 95, 44, { dolgu: 'paper', renk: 'line', r: 6 });
    s += S.cizgi([[cx - 120, cy - tuy], [cx - 25, cy - tuy]], { renk: i === 0 && !insp ? 'warn' : 'ink', w: 3 });
    s += S.cizgi([[cx - 120, cy + tuy], [cx - 25, cy + tuy]], { renk: i === 0 && !insp ? 'warn' : 'ink', w: 3 });
    s += S.daire(cx + 34, cy, alvR, { dolgu: i === 2 ? 'crit-soft' : i === 1 ? 'warn-soft' : 'basic-soft', renk: i === 2 ? 'crit' : i === 1 ? 'warn' : 'basic', w: 2.4 });
    s += S.t(cx - 74, cy - 30, insp ? 'İnspiryum (+)' : 'Ekspiryum (erken kollaps)', { a: 'middle', c: 'k b', renk: insp ? 'basic' : 'warn' });
    s += S.t(cx + 34, cy + 4, i === 0 ? 'Alveol' : i === 1 ? 'iPEEP ↑' : 'Hiperinflasyon', { a: 'middle', c: 'b k', renk: i === 2 ? 'crit' : i === 1 ? 'warn' : 'basic' });
    s += S.akis([[cx - 115, cy], [cx + 15, cy]], t, { renk: insp ? 'basic' : 'warn', n: insp ? 4 : 2, hiz: insp ? 0.55 : 0.18, ters: !insp });

    const bx = dar ? 14 : 334, by = dar ? 276 : 74, bw = dar ? 332 : 292;
    if (i === 0) {
      s += blok(S, bx, by, bw, 'Mekanizma', [
        'Pozitif basınç inspiryumda yolu açar',
        'Radyal traksiyon kaybı: ekspiryumda erken kollaps',
        'Derin anestezide bile obstrüksiyon sürebilir'
      ], { dolgu: 'basic-soft', renk: 'basic', baslikRenk: 'basic', lh: 19 }).s;
    } else if (i === 1) {
      s += blok(S, bx, by, bw, 'Hava hapsi → iPEEP', [
        'Alveol boşalmadan sonraki soluk gelir',
        'İntrinsik PEEP (iPEEP) yükselir',
        'Bül / PH varsa N₂O’dan kaçınılır'
      ], { dolgu: 'warn-soft', renk: 'warn', baslikRenk: 'warn', lh: 19 }).s;
    } else {
      s += blok(S, bx, by, bw, 'Sonuçlar ve acil uyarı', [
        'Akciğer hasarı · hiperkapni · asidoz',
        'Hipotansiyon: hiperkapni/asidoz → sağ kalp y.',
        'Pnömotoraks: ↑tepe basıncı, ↓VT, hipoksemi,',
        'sıvı ve vazopresöre dirençsiz ani kollaps'
      ], { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit', lh: 18 }).s;
    }
    return s;
  }
  VIZ.kl05b_otopeep = (el) => SEKIL.adim(el, {
    baslik: 'Dinamik hiperinflasyon ve oto-PEEP (iPEEP)',
    vb: [640, 310], vbDar: [360, 430], hareket: true, oto: false,
    ortak: (S, i) => adimUstKutular(S, i, OT_AD),
    adimlar: OT_AD.map((ad, i) => ({ ad, metin: OT_M[i], ciz: (S, t) => otopeepDetay(S, i, t) }))
  });

  /* ---------- 4) Akut restriktif hastalıkta akciğer koruyucu ventilasyon ---------- */
  function basincHesapla(vt, p) {
    const cEff = p.c === 'akut' ? 0.28 : 0.85;
    return p.peep + vt / cEff;
  }
  VIZ.kl05b_koruyucu = (el) => SEKIL.grafik(el, {
    baslik: 'Akut restriktif hastalıkta tidal hacim ve hava yolu basıncı',
    vb: [640, 320], vbDar: [380, 360],
    x: { min: 3, max: 11, ad: 'Tidal hacim (mL/kg)', adimlar: [3, 4, 6, 8, 10] },
    y: { min: 0, max: 50, ad: 'Hava yolu basıncı (cmH₂O)', adimlar: [0, 10, 20, 30, 40, 50] },
    secenek: { id: 'c', ad: 'Akciğer kompliyansı', liste: [{ d: 'akut', ad: 'Akut restriktif (ARDS / Ödem)' }, { d: 'norm', ad: 'Normal kompliyans' }] },
    param: [
      { id: 'vt', ad: 'Tidal hacim', min: 4, max: 10, adim: 0.5, deger: 5, birim: 'mL/kg' },
      { id: 'peep', ad: 'PEEP', min: 5, max: 14, adim: 1, deger: 8, birim: 'cmH₂O' }
    ],
    bolgeler: () => [{ x1: 4, x2: 6, renk: 'ok-soft', ad: 'Hedef: 4–6 mL/kg' }],
    yatay: () => [{ y: 30, renk: 'crit', ad: 'Güvenlik sınırı: 30 cmH₂O' }],
    egriler: [
      { f: (x, p) => p.peep + x / 0.85, renk: 'muted', kesik: true, w: 2, ad: 'Normal', adYer: 0.9 },
      { f: (x, p) => p.peep + x / 0.28, renk: 'crit', w: 3, goster: (p) => p.c === 'akut' }
    ],
    noktalar: (p) => {
      const y = basincHesapla(p.vt, p);
      return [{ x: p.vt, y, renk: y > 30 ? 'crit' : 'ok' }];
    },
    ek: (S, p, X, Y) => {
      const y = basincHesapla(p.vt, p), col = y > 30 ? 'crit' : 'ok';
      const dy = y > 21 && y <= 30 ? 20 : -12;
      let s = S.t(X(p.vt) + 10, Y(y) + dy, `${String(Math.round(y * 10) / 10).replace('.', ',')} cmH₂O`, { c: 'b k', renk: col });
      if (p.c === 'akut') s += S.t(X(8.4), Y(44.5), 'Azalmış kompliyans', { a: 'end', c: 'b k', renk: 'crit' });
      return s;
    },
    okuma: (p) => {
      const y = basincHesapla(p.vt, p);
      const fazla = y > 30;
      const vtUyar = p.vt > 6 ? 'Tidal hacim 4–6 mL/kg aralığının üzerinde; barotravma ve volutravma riski artar.' : 'Tidal hacim akciğer koruyucu 4–6 mL/kg aralığındadır; dakika ventilasyonu için hız 14–18 soluk/dk düzeyine çıkarılır.';
      const pUyar = fazla ? ' Hava yolu basıncı 30 cmH₂O sınırını aşıyor!' : ' Hava yolu basıncı 30 cmH₂O sınırının altında.';
      return `${vtUyar}${pUyar} Permisif hiperkapni pulmoner vasküler direnci artırarak sağ ventrikül işlevini bozabilir. [[K7 s. 1001]]`;
    }
  });

  /* ---------- 5) Kronik interstisyel ve ekstrinsik restriktif hastalıklar ---------- */
  const REST_KONU = {
    ild: ['İnterstisyel fibrozis', 'Kronik intrinsik (interstisyel) akciğer hastalıklarında alveol duvarı inflamasyonu ve fibrozis gelişir; vital kapasitenin < 15 mL/kg olması ağır disfonksiyonu gösterir (normal > 70 mL/kg). [[K7 s. 1002]]'],
    bleo: ['Bleomisin ve O₂ sınırı', 'Kronik intrinsik hastalar ve özellikle bleomisin almış olanlar oksijen toksisitesine duyarlıdır; FiO₂ kabul edilebilir oksijenasyonla (SpO₂ > %90) uyumlu en düşük düzeyde tutulur. [[K7 s. 1002–1003]]'],
    rv: ['PVR ve nitrik oksit', 'İleri fibrozis, kronik hipoksemi ve permisif hiperkapni pulmoner vasküler direnci (PVR) artırıp sağ ventrikül yükünü ve kor pulmonale riskini yükseltir; nitrik oksit PVR’yi azaltabilir. [[K7 s. 1001–1003]]'],
    ecmo: ['ECMO (VV / VA)', 'Akut solunum yetmezliğinde antikoagülasyon sonrası kan venöz kanüllerle membran oksijenatöre alınır; kalp işlevi korunmuşsa venöz sisteme (VV), kalp ve akciğer desteği gerekirse arteriyel dolaşıma (VA) döndürülür. [[K7 s. 1003]]'],
    ekst: ['Ekstrinsik kısıtlanma', 'Plevral efüzyon, pnömotoraks, mediastinal kitle, kifoskolyoz, pektus ekskavatum, nöromüsküler hastalıklar, asit/gebelik/kanamaya bağlı karın içi basınç artışı ve belirgin obezite akciğer genişlemesini kısıtlar. [[K7 s. 1003]]']
  };
  function restCiz(S, t, p) {
    const dar = S.dar, W = S.w, x = 14, w = W - 28;
    let s = '';
    if (p.k === 'ild') {
      const evre = ['Buzlu cam', 'Retikülonodüler', 'Bal peteği'];
      const bw = dar ? (w - 16) / 3 : 186, gap = dar ? 8 : 26;
      evre.forEach((ad, k) => {
        const bx = x + k * (bw + gap);
        s += S.kutu(bx, 18, bw, 50, { yazi: dar ? ad : ['Grafi ' + (k + 1) + '.', ad], dolgu: k === 2 ? 'crit-soft' : k === 1 ? 'warn-soft' : 'basic-soft', renk: k === 2 ? 'crit' : k === 1 ? 'warn' : 'basic', yc: dar ? 'k b' : 'b' });
        if (k < 2) s += S.ok([[bx + bw + 1, 43], [bx + bw + gap - 1, 43]], { renk: 'muted' });
      });
      const y1 = 92, cw = dar ? w : (w - 14) / 2;
      const a = blok(S, x, y1, cw, 'Fizik muayene ve AKG', ['Efor dispnesi · balgamsız öksürük', 'Bazallerde ince (kuru) raller', 'AKG: hafif hipoksemi + normokarbi'], { dolgu: 'clin-soft', renk: 'clin', baslikRenk: 'clin' });
      const b = blok(S, dar ? x : x + cw + 14, dar ? y1 + a.h + 12 : y1, cw, 'SFT ve indüksiyon uyarısı', ['VC < 15 mL/kg = ağır (normal > 70 mL/kg)', 'DLCO azalmıştır', 'FRC ↓ → indüksiyonda hızlı hipoksemi'], { dolgu: 'warn-soft', renk: 'warn', baslikRenk: 'warn' });
      s += a.s + b.s;
    } else if (p.k === 'bleo') {
      const cw = dar ? w : (w - 14) / 2;
      const a = blok(S, x, 24, cw, 'Yüksek duyarlılık nedenleri', ['İlaç toksisitesi: bleomisin, nitrofurantoin', 'Kronik interstisyel akciğer hastalığı', 'O₂ toksisitesi kronik fibroz yapabilir'], { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit', lh: 19 });
      const y2 = dar ? 156 : 24, x2 = dar ? x : x + cw + 14;
      const b = blok(S, x2, y2, cw, 'İntraoperatif O₂ kuralı', ['Hedef: SpO₂ > %90', 'Bu hedefi sağlayan en düşük FiO₂', 'Koruyucu ventilasyon YBÜ gibi sürer'], { dolgu: 'ok-soft', renk: 'ok', baslikRenk: 'ok', lh: 19 });
      s += a.s + b.s;
      s += S.rozet(W / 2, dar ? 316 : 210, 'Bleomisin öyküsünde gereksiz %100 O₂’den kaçının', { dolgu: 'warn-soft', renk: 'warn' });
    } else if (p.k === 'rv') {
      const boxes = [
        ['İleri fibrozis / Hipoksemi / Hiperkapni', 'Kronik hipoksemi · permisif hiperkapni', 'warn'],
        ['Pulmoner vasküler direnç (PVR) ↑', 'Sağ ventrikül yükü artar → geç dönemde kor pulmonale', 'crit'],
        ['Nitrik oksit (iNO)', 'PVR’yi düşürür, sağ ventrikül işini azaltır', 'ok']
      ];
      boxes.forEach(([b, a, c], k) => {
        const yy = 20 + k * (dar ? 104 : 84);
        s += blok(S, x, yy, w, b, [a], { dolgu: c + '-soft', renk: c, baslikRenk: c }).s;
        if (k < 2) s += S.ok([[W / 2, yy + 54], [W / 2, yy + (dar ? 100 : 80)]], { renk: 'muted' });
      });
    } else if (p.k === 'ecmo') {
      if (dar) {
        s += S.kutu(20, 22, 340, 44, { yazi: '1. Antikoagülasyon + Venöz drenaj', dolgu: 'basic-soft', renk: 'basic' });
        s += S.ok([[190, 68], [190, 96]], { renk: 'muted' });
        s += S.kutu(20, 98, 340, 48, { yazi: '2. Membran oksijenatör (O₂ ↑, CO₂ ↓)', dolgu: 'accent-soft', renk: 'accent' });
        s += S.ok([[140, 148], [95, 186]], { renk: 'ok' }) + S.ok([[240, 148], [285, 186]], { renk: 'crit' });
        s += blok(S, 14, 188, 168, 'VV ECMO', ['Kalp sağlamsa', 'Venöz sisteme dönüş', 'Akciğer desteği'], { dolgu: 'ok-soft', renk: 'ok', baslikRenk: 'ok' }).s;
        s += blok(S, 198, 188, 168, 'VA ECMO', ['Kalp + akciğer', 'Arteriyel dolaşıma', 'Kalp-akciğer baypas'], { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit' }).s;
      } else {
        s += S.kutu(20, 56, 155, 76, { yazi: ['Antikoagülasyon', 'Venöz kanül'], dolgu: 'basic-soft', renk: 'basic' });
        s += S.ok([[177, 94], [218, 94]], { renk: 'muted' });
        s += S.kutu(220, 56, 160, 76, { yazi: ['Membran', 'oksijenatör'], dolgu: 'accent-soft', renk: 'accent' });
        s += S.ok([[382, 80], [426, 56]], { renk: 'ok' }) + S.ok([[382, 108], [426, 148]], { renk: 'crit' });
        s += blok(S, 428, 16, 196, 'VV: Venöz dönüş', ['Kalp işlevi korunmuşsa', 'Yalnız solunum desteği'], { dolgu: 'ok-soft', renk: 'ok', baslikRenk: 'ok' }).s;
        s += blok(S, 428, 118, 196, 'VA: Arteriyel pompa', ['Kalp ve akciğer baypası', 'Kalp + akciğer yetmezliği'], { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit' }).s;
        s += S.t(320, 240, 'ECMO akut solunum ve dolaşım yetmezliğinde geçici destek sağlar', { a: 'middle', c: 'm' });
      }
    } else {
      const cw = dar ? w : (w - 14) / 2;
      const a = blok(S, x, 24, cw, 'Göğüs duvarı, plevra ve sinir-kas', ['Plevral efüzyon · pnömotoraks', 'Mediastinal kitle', 'Kifoskolyoz · pektus ekskavatum', 'Nöromüsküler hastalıklar'], { dolgu: 'clin-soft', renk: 'clin', baslikRenk: 'clin', lh: 19 });
      const y2 = dar ? 154 : 24, x2 = dar ? x : x + cw + 14;
      const b = blok(S, x2, y2, cw, 'Karın içi basınç ve obezite', ['Asit · gebelik · karın içi kanama', 'Belirgin obezite', 'Yönetim ilkeleri intrinsikle benzer', 'Büyük efüzyon/asit acilde drene edilir'], { dolgu: 'basic-soft', renk: 'basic', baslikRenk: 'basic', lh: 19 });
      s += a.s + b.s;
    }
    return s;
  }
  VIZ.kl05b_restriktif = (el) => SEKIL.sahne(el, {
    baslik: 'Kronik interstisyel ve ekstrinsik restriktif yönetim',
    vb: [640, 280], vbDar: [380, 360],
    secenek: { id: 'k', ad: 'Klinik durum', liste: Object.keys(REST_KONU).map((d) => ({ d, ad: REST_KONU[d][0] })) },
    ciz: restCiz,
    metin: (p) => REST_KONU[p.k][1]
  });
})();
