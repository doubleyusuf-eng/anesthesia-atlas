(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* Ortak küçük kutu yardımcı işlevi */
  function kart(S, x, y, w, h, baslik, satirlar, o = {}) {
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'paper', renk: o.renk || 'line', w: o.w || 1.6 });
    s += S.t(x + 12, y + 22, baslik, { c: 'b', renk: o.baslikRenk || 'ink' });
    satirlar.forEach((l, j) => {
      s += S.t(x + 12, y + 44 + j * 18, l, { c: 'k', renk: o.yaziRenk || 'ink' });
    });
    return s;
  }

  /* ---------- 1) Tablo 22-2: KPB'den ayırma hemodinamik alt grupları ---------- */
  const GRUP = {
    g1: {
      ad: 'Grup I · Güçlü',
      renk: 'ok',
      dolgu: 'ok-soft',
      rv: 'Normal',
      lv: 'Normal',
      tee: 'Normal (Tablo 22–2)',
      satir: [
        ['Kan basıncı', 'Normal', 'ok'],
        ['CVP', 'Normal', 'ok'],
        ['Kama (PCWP)', 'Normal', 'ok'],
        ['Kalp debisi', 'Normal', 'ok'],
        ['SVR', 'Normal', 'ok']
      ],
      tedavi: 'Tedavi: Yok — KPB’den hemen ayrılır',
      metin: 'Ventrikül işlevi iyi olan Grup I hastalarında kısa sürede iyi kan basıncı ve kalp debisi oluşur; Tablo 22–2’de tüm değerler normal, tedavi “Yok” olarak geçer ve hasta KPB’den hemen ayrılabilir. [[K7 s. 857–858]]'
    },
    g2: {
      ad: 'Grup II · Hipovolemik',
      renk: 'warn',
      dolgu: 'warn-soft',
      rv: 'Az dolmuş RV',
      lv: 'Az dolmuş LV',
      tee: 'Az dolmuş RV / LV (Tablo 22–2)',
      satir: [
        ['Kan basıncı', 'Düşük', 'warn'],
        ['CVP', 'Düşük', 'warn'],
        ['Kama (PCWP)', 'Düşük', 'warn'],
        ['Kalp debisi', 'Düşük', 'warn'],
        ['SVR', 'Düşük, normal veya yüksek', 'muted']
      ],
      tedavi: 'Tedavi: Hacim (aort kanülü bolusu)',
      metin: 'Miyokart işlevi korunmuş hipovolemik hastalar aort kanülünden kan bolusuna hızla yanıt verir ve çoğunda LV doluş basıncı <10–15 mmHg iken iyi KB ve debi sürer; hacimle KB/debi artmadan doluş basıncı yükseliyorsa ventrikül bozukluğundan kuşkulanılır (TEE tanıyı kolaylaştırır). [[K7 s. 858]]'
    },
    g3a: {
      ad: 'Grup IIIA · LV pompa yetersizliği',
      renk: 'crit',
      dolgu: 'crit-soft',
      rv: 'Değişken',
      lv: 'Zayıf / dilate LV',
      tee: 'Azalmış LV performansı (Tablo 22–2)',
      satir: [
        ['Kan basıncı', 'Düşük', 'crit'],
        ['CVP', 'Normal veya yüksek', 'warn'],
        ['Kama (PCWP)', 'Yüksek', 'crit'],
        ['Kalp debisi', 'Düşük', 'crit'],
        ['SVR', 'Düşük, normal veya yüksek', 'muted']
      ],
      tedavi: 'Tedavi: İnotrop; IABP, LVAD',
      metin: 'Kalp ağır ve giderek genişleyerek çıkarsa KPB yeniden başlatılıp inotrop (epinefrin, dopamin, dobutamin; yanıtsızsa veya baştan kötü EF’de milrinon) verilir; yüksek SVR’de nitroprussid, klevidipin veya milrinonla ard yük azaltılır, ilaç yetersizse IABP veya LVAD düşünülür. [[K7 s. 858–859]]'
    },
    g3b: {
      ad: 'Grup IIIB · RV yetersizliği',
      renk: 'crit',
      dolgu: 'crit-soft',
      rv: 'Dilate RV',
      lv: 'Değişken',
      tee: 'Dilate RV (Tablo 22–2)',
      satir: [
        ['Kan basıncı', 'Düşük', 'crit'],
        ['CVP', 'Yüksek', 'crit'],
        ['Kama (PCWP)', 'Normal veya yüksek', 'warn'],
        ['Kalp debisi', 'Düşük', 'crit'],
        ['SVR', 'Normal veya yüksek', 'warn']
      ],
      tedavi: 'Tedavi: İnotrop, pulmoner vazodilatör; RVAD',
      metin: 'Grup IIIB sağ ventrikül yetersizliğinde CVP yüksek ve TEE’de RV dilate görülür; tedavi inotroplar, pulmoner vazodilatörler (inhale NO, PGE1 veya inhale milrinon) ve dirençli olgularda RVAD’dır; düşük debide iskemi, kapak bozukluğu ve şant mutlaka aranmalıdır. [[K7 s. 858–859]][[K7 s. 861]]'
    },
    g4: {
      ad: 'Grup IV · Vazodilate (hiperdinamik)',
      renk: 'basic',
      dolgu: 'basic-soft',
      rv: 'Normal / az dolmuş',
      lv: 'İyi kasılma',
      tee: 'Normal veya az dolmuş RV / LV (Tablo 22–2)',
      satir: [
        ['Kan basıncı', 'Düşük', 'warn'],
        ['CVP', 'Normal veya düşük', 'muted'],
        ['Kama (PCWP)', 'Normal veya düşük', 'muted'],
        ['Kalp debisi', 'Yüksek', 'ok'],
        ['SVR', 'Düşük', 'crit']
      ],
      tedavi: 'Tedavi: Vazokonstriktör, hacim (+ diürez / ES)',
      metin: 'Hiperdinamik hastalar KPB’den hızla ayrılır ancak çok düşük SVR, iyi kontraktilite ve sıklıkla düşük hematokrit (<%22) ile hipotansiftir; KPB dışında diürez, eritrosit transfüzyonları ve vazokonstriktörlerle arter basıncı yükseltilir. [[K7 s. 858]]'
    }
  };

  function grupCiz(S, t, p) {
    const g = GRUP[p.g];
    const dar = S.dar;
    let s = '';

    // Ventrikül şeması
    if (dar) {
      s += S.kutu(10, 10, 360, 124, { dolgu: 'paper', renk: 'line' });
      s += S.t(22, 30, 'TEE / görsel kalp durumu', { c: 'b k', renk: 'muted' });
      const rvD = p.g === 'g3b', lvD = p.g === 'g3a', kucuk = p.g === 'g2';
      s += S.kutu(22, 42, rvD ? 166 : kucuk ? 132 : 154, 54, { r: 14, dolgu: rvD ? 'crit-soft' : kucuk ? 'warn-soft' : g.dolgu, renk: rvD ? 'crit' : kucuk ? 'warn' : g.renk, yazi: ['Sağ ventrikül', g.rv], yc: 'b k' });
      s += S.kutu(196, 42, lvD ? 166 : kucuk ? 132 : 154, 54, { r: 14, dolgu: lvD ? 'crit-soft' : kucuk ? 'warn-soft' : g.dolgu, renk: lvD ? 'crit' : kucuk ? 'warn' : g.renk, yazi: ['Sol ventrikül', g.lv], yc: 'b k' });
      s += S.t(190, 120, g.tee.replace(/\s*\[\[.*?\]\]/g, ''), { a: 'middle', c: 'b k', renk: g.renk });

      g.satir.forEach(([ad, val, col], k) => {
        const yy = 146 + k * 40;
        s += S.kutu(10, yy, 360, 34, { dolgu: 'paper', renk: 'line' });
        s += S.t(22, yy + 22, ad, { c: 'b k' });
        s += S.t(356, yy + 22, val, { a: 'end', c: 'b k', renk: col === 'muted' ? 'muted' : col });
      });
      s += S.kutu(10, 354, 360, 78, { dolgu: g.dolgu, renk: g.renk, w: 2, yazi: [g.ad, g.tedavi], yc: 'b k' });
    } else {
      s += S.kutu(10, 12, 232, 294, { dolgu: 'paper', renk: 'line' });
      s += S.t(126, 36, 'TEE / görsel değerlendirme', { a: 'middle', c: 'b k', renk: 'muted' });
      const rvD = p.g === 'g3b', lvD = p.g === 'g3a', kucuk = p.g === 'g2';
      const rw = rvD ? 98 : kucuk ? 72 : 86, rh = rvD ? 132 : kucuk ? 98 : 114;
      const lw = lvD ? 98 : kucuk ? 72 : 86, lh = lvD ? 132 : kucuk ? 98 : 114;
      s += S.kutu(72 - rw / 2, 122 - rh / 2, rw, rh, { r: 18, dolgu: rvD ? 'crit-soft' : kucuk ? 'warn-soft' : g.dolgu, renk: rvD ? 'crit' : kucuk ? 'warn' : g.renk, w: 2.2, yazi: ['RV', g.rv], yc: 'b k' });
      s += S.kutu(178 - lw / 2, 122 - lh / 2, lw, lh, { r: 18, dolgu: lvD ? 'crit-soft' : kucuk ? 'warn-soft' : g.dolgu, renk: lvD ? 'crit' : kucuk ? 'warn' : g.renk, w: 2.2, yazi: ['LV', g.lv], yc: 'b k' });
      s += S.kutu(22, 212, 208, 76, { dolgu: g.dolgu, renk: g.renk, yazi: ['TEE bulgusu', g.tee.replace(/\s*\[\[.*?\]\]/g, '')], yc: 'b k' });

      g.satir.forEach(([ad, val, col], k) => {
        const yy = 12 + k * 42;
        s += S.kutu(256, yy, 374, 36, { dolgu: 'paper', renk: 'line' });
        s += S.t(270, yy + 23, ad, { c: 'b' });
        s += S.t(616, yy + 23, val, { a: 'end', c: 'b k', renk: col === 'muted' ? 'muted' : col });
      });
      s += S.kutu(256, 228, 374, 78, { dolgu: g.dolgu, renk: g.renk, w: 2.2, yazi: [g.ad, g.tedavi], yc: 'b' });
    }
    return s;
  }

  VIZ.kl04d_gruplar = (el) => SEKIL.sahne(el, {
    baslik: 'KPB sonrası hemodinamik alt gruplar (Tablo 22-2)',
    vb: [640, 320],
    vbDar: [380, 446],
    secenek: {
      id: 'g',
      ad: 'Hemodinamik alt grup',
      liste: [
        { d: 'g1', ad: 'I · Güçlü' },
        { d: 'g2', ad: 'II · Hipovolemik' },
        { d: 'g3a', ad: 'IIIA · LV yetm.' },
        { d: 'g3b', ad: 'IIIB · RV yetm.' },
        { d: 'g4', ad: 'IV · Vazodilate' }
      ]
    },
    ciz: grupCiz,
    metin: (p) => GRUP[p.g].metin
  });

  /* ---------- 2) Şekil 22-15: 1:2 IABP kontrpulsasyonu ve zamanlama ---------- */
  const IABP = {
    ideal: {
      ad: 'İdeal zamanlama (1:2)',
      renk: 'ok',
      dolgu: 'ok-soft',
      etiket: 'Diyastolik akım ↑ · Ard yük ↓',
      uyari: 'Dikrotik çentikte (1) şişer, ejeksiyondan hemen önce (2) söner',
      metin: 'İdeal 1:2 kontrpulsasyonda inen aortadaki balon (sol subklavyen arterin hemen distali) dikrotik çentikte (1) şişip diyastolik basıncı ve koroner akımı artırır; LV ejeksiyonundan hemen önce (2) tamamen sönerek diyastol sonu basıncı ve izleyen atımın (A) sistolik basıncını hafifçe düşürür. [[K7 s. 859–860]]'
    },
    erken_sis: {
      ad: 'Çok erken şişme',
      renk: 'crit',
      dolgu: 'crit-soft',
      etiket: 'Ard yük ↑ · Aort yetersizliği ↑',
      uyari: 'Aort kapağı kapanmadan önce şişme → ejeksiyona karşı direnç',
      metin: 'Balonun dikrotik çentikten (aort kapağı kapanmadan) önce şişirilmesi sol ventrikül ard yükünü artırır ve aort regürjitasyonunu ağırlaştırır. [[K7 s. 859]]'
    },
    gec_sis: {
      ad: 'Gecikmiş şişme',
      renk: 'warn',
      dolgu: 'warn-soft',
      etiket: 'Diyastolik güçlendirme ↓',
      uyari: 'Dikrotik çentikten geç şişme → dar ve yetersiz diyastolik tepe',
      metin: 'Şişmenin dikrotik çentikten sonra gecikmesi diyastolik kan basıncı güçlendirmesini ve koroner perfüzyon katkısını azaltır. [[K7 s. 859]]'
    },
    erken_son: {
      ad: 'Erken sönme',
      renk: 'warn',
      dolgu: 'warn-soft',
      etiket: 'Diyastolik güçlendirme ve ard yük ↓ etkisiz',
      uyari: 'Ejeksiyondan çok önce sönme → diyastol sonu basınç yeniden yükselir',
      metin: 'Balonun sol ventrikül ejeksiyonundan gereğinden erken sönmesi hem diyastolik güçlendirmeyi hem de ard yük azaltılmasını daha az etkili kılar. [[K7 s. 859]]'
    },
    gec_son: {
      ad: 'Gecikmiş sönme',
      renk: 'crit',
      dolgu: 'crit-soft',
      etiket: 'Ard yük ↑ · LV ejeksiyonuna engel',
      uyari: 'Ejeksiyon başlarken balon hâlâ şişik → yüksek diyastol sonu basınç',
      metin: 'Balon sol ventrikül ejeksiyonundan hemen önce tamamen sönmüş olmalıdır; sönmenin gecikmesi ard yükü artırarak izleyen ventriküler ejeksiyonu zorlaştırır. [[K7 s. 859–860]]'
    }
  };

  function iabpCiz(S, t, p) {
    const z = p.z, info = IABP[z], dar = S.dar;
    const ox = dar ? 22 : 24, ow = dar ? 336 : 396, oy = 32, oh = dar ? 168 : 196;
    const X = (u) => ox + u * ow;
    const Y = (v) => oy + (1 - v) * oh; // v in 0..1

    // Referans güçlendirilmemiş iz (kesik)
    const ref = [
      [0.02, 0.28], [0.10, 0.80], [0.18, 0.85], [0.25, 0.52], [0.29, 0.57], [0.42, 0.34], [0.54, 0.25],
      [0.62, 0.80], [0.70, 0.85], [0.77, 0.52], [0.81, 0.57], [0.95, 0.30]
    ].map(([u, v]) => [X(u), Y(v)]);

    // Aktif balon eğrisi
    let pts;
    let p1x = 0.25, p2x = 0.54;
    if (z === 'ideal') {
      pts = [
        [0.02, 0.28], [0.10, 0.80], [0.18, 0.85], [0.25, 0.52], [0.31, 0.94], [0.39, 0.86],
        [0.48, 0.42], [0.54, 0.14], [0.62, 0.72], [0.70, 0.76], [0.77, 0.48], [0.81, 0.54], [0.95, 0.28]
      ];
      p1x = 0.25; p2x = 0.54;
    } else if (z === 'erken_sis') {
      pts = [
        [0.02, 0.28], [0.10, 0.80], [0.16, 0.84], [0.21, 0.98], [0.33, 0.90], [0.46, 0.46],
        [0.54, 0.18], [0.62, 0.76], [0.70, 0.80], [0.77, 0.50], [0.81, 0.55], [0.95, 0.28]
      ];
      p1x = 0.17; p2x = 0.54;
    } else if (z === 'gec_sis') {
      pts = [
        [0.02, 0.28], [0.10, 0.80], [0.18, 0.85], [0.25, 0.52], [0.29, 0.57], [0.36, 0.43],
        [0.42, 0.72], [0.49, 0.42], [0.54, 0.20], [0.62, 0.78], [0.70, 0.82], [0.77, 0.50], [0.81, 0.55], [0.95, 0.28]
      ];
      p1x = 0.36; p2x = 0.54;
    } else if (z === 'erken_son') {
      pts = [
        [0.02, 0.28], [0.10, 0.80], [0.18, 0.85], [0.25, 0.52], [0.31, 0.90], [0.37, 0.68],
        [0.43, 0.20], [0.54, 0.27], [0.62, 0.80], [0.70, 0.84], [0.77, 0.52], [0.81, 0.57], [0.95, 0.30]
      ];
      p1x = 0.25; p2x = 0.43;
    } else {
      pts = [
        [0.02, 0.28], [0.10, 0.80], [0.18, 0.85], [0.25, 0.52], [0.31, 0.94], [0.44, 0.86],
        [0.54, 0.55], [0.60, 0.34], [0.66, 0.66], [0.73, 0.72], [0.79, 0.48], [0.83, 0.53], [0.95, 0.28]
      ];
      p1x = 0.25; p2x = 0.60;
    }
    const act = pts.map(([u, v]) => [X(u), Y(v)]);

    let s = S.kutu(ox - 10, oy - 18, ow + 20, oh + 40, { dolgu: 'paper', renk: 'line' });
    // Şişme penceresi vurgusu
    s += `<rect x="${S.f(X(p1x))}" y="${oy}" width="${S.f(X(p2x) - X(p1x))}" height="${oh}" style="fill:var(--${info.renk === 'ok' ? 'ok' : info.renk === 'warn' ? 'warn' : 'crit'}-soft);opacity:.65"/>`;
    s += S.cizgi(ref, { renk: 'muted', w: 1.8, kesik: true });
    s += S.cizgi(act, { renk: info.renk, w: 3 });

    // Etiketler: N, B, A, (1), (2)
    s += S.t(X(0.14), oy + 14, 'N (güçlendirilmemiş)', { a: 'middle', c: 'k m' });
    s += S.t(X(0.36), oy + 14, 'B (balon)', { a: 'middle', c: 'b k', renk: info.renk });
    s += S.t(X(0.72), oy + 14, 'A (destekli atım)', { a: 'middle', c: 'k m' });
    s += S.daire(X(p1x), Y(pts.find((q) => Math.abs(q[0] - p1x) < 0.04)?.[1] || 0.52), 5.5, { dolgu: info.renk, renk: 'paper', w: 2 });
    s += S.t(X(p1x), oy + oh + 16, '(1) Şişme', { a: 'middle', c: 'b k', renk: info.renk });
    s += S.daire(X(p2x), Y(pts.find((q) => Math.abs(q[0] - p2x) < 0.04)?.[1] || 0.2), 5.5, { dolgu: 'accent', renk: 'paper', w: 2 });
    s += S.t(X(p2x) + 4, oy + oh + 16, '(2) Sönme', { a: 'middle', c: 'b k', renk: 'accent' });

    if (dar) {
      s += S.kutu(12, 232, 356, 94, { dolgu: 'clin-soft', renk: 'clin' });
      s += S.t(24, 254, 'Balon konumu (inen aorta)', { c: 'b k' });
      s += S.t(24, 276, 'Sol subklavyen arterin hemen distali', { c: 'k' });
      s += S.rozet(190, 304, info.etiket, { dolgu: info.dolgu, renk: info.renk });
      s += S.kutu(12, 338, 356, 76, { dolgu: info.dolgu, renk: info.renk, w: 2, yazi: [info.ad, info.uyari], yc: 'b k' });
    } else {
      // Sağda aorta + balon şeması
      s += S.kutu(444, 14, 184, 214, { dolgu: 'clin-soft', renk: 'clin' });
      s += S.t(536, 36, 'Kateter konumu', { a: 'middle', c: 'b k' });
      s += S.cizgi([[505, 86], [505, 60], [536, 50], [552, 68], [552, 198]], { renk: 'crit', w: 14, soluk: true });
      s += S.cizgi([[532, 50], [532, 38]], { renk: 'crit', w: 4 });
      s += S.t(542, 46, 'Sol subklavyen a.', { c: 'k m' });
      const bW = z === 'gec_sis' ? 9 : 13;
      s += S.kutu(552 - bW / 2, 86, bW, 72, { r: 6, dolgu: info.dolgu, renk: info.renk, w: 2 });
      s += S.t(536, 182, 'İnen aorta (hemen distal)', { a: 'middle', c: 'k' });
      s += S.t(536, 206, 'Kesik çizgi: balonsuz iz', { a: 'middle', c: 'k m' });
      s += S.kutu(14, 242, 614, 64, { dolgu: info.dolgu, renk: info.renk, w: 2, yazi: [info.ad + ' — ' + info.etiket, info.uyari], yc: 'b k' });
    }
    return s;
  }

  VIZ.kl04d_iabp = (el) => SEKIL.sahne(el, {
    baslik: '1:2 IABP kontrpulsasyonu ve balon zamanlaması',
    vb: [640, 320],
    vbDar: [380, 430],
    secenek: {
      id: 'z',
      ad: 'Balon zamanlaması',
      liste: Object.keys(IABP).map((d) => ({ d, ad: IABP[d].ad }))
    },
    ciz: iabpCiz,
    metin: (p) => IABP[p.z].metin
  });

  /* ---------- 3) Tablo 22-3 / 22-4 ve KPB sonrası ilaç profilleri ---------- */
  const ILAC = {
    epi: {
      ad: 'Epinefrin · En güçlü inotrop',
      sinif: 'Tablo 22–3 · Katekolamin (düşük doz ağırlıklı β-agonist)',
      renk: 'crit', dolgu: 'crit-soft',
      k1: ['Kalp debisi ve KB', 'Diğer ajanlar başarısızken', 'hem CO hem sistemik KB’yi', 'artırmada sıklıkla etkili'],
      k2: ['Kalp hızı ve SV', 'Aynı SV artışı için KH artışı', 'dobutamine eşit veya', 'daha az olabilir'],
      k3: ['Oksijen gereksinimi', 'Pozitif inotroplar miyokard', 'O₂ gereksinimini artırır;', 'rutin verilmez'],
      k4: ['Kombine kullanım', 'Düşük doz β-etki önde;', 'milrinon ile aditif /', 'sinerjistik inotropi'],
      metin: 'Epinefrin en güçlü inotroptur; diğer ajanlar başarısız olduğunda hem kalp debisini hem sistemik kan basıncını artırır, düşük dozlarda ağırlıklı β-agonist etki gösterir ve aynı atım hacmi artışı için dobutamine eşit veya daha az taşikardi yapabilir. [[K7 s. 860]]'
    },
    dob: {
      ad: 'Dobutamin · β-agonist inotrop',
      sinif: 'Tablo 22–3 · Sentetik katekolamin',
      renk: 'basic', dolgu: 'basic-soft',
      k1: ['Kalp debisi', 'Kalp debisi sıklıkla artar;', 'kan basıncı anlamlı', 'değişmeyebilir'],
      k2: ['Doluş basınçları', 'Dopaminin aksine', 'doluş basınçlarını', 'artırmaz'],
      k3: ['Kalp hızı', 'Dopamine göre daha az', 'taşikardiyle ilişkili', 'olabilir'],
      k4: ['Rutin kullanım notu', 'Bazı merkezler KPB sonunda', 'her hastada Ca²⁺ veya', 'dobutamin kullanır'],
      metin: 'Dobutamin, dopaminin aksine doluş basınçlarını artırmaz ve daha az taşikardiyle ilişkili olabilir; ancak kalp debisi artarken kan basıncı sıklıkla anlamlı değişmez. [[K7 s. 860]]'
    },
    dop: {
      ad: 'Dopamin · İnfüzyon katekolamini',
      sinif: 'Tablo 22–3 · Endojen katekolamin',
      renk: 'warn', dolgu: 'warn-soft',
      k1: ['Kan basıncı vs CO', 'Bazen kalp debisini', 'artırmaktan çok kan', 'basıncını artırır'],
      k2: ['Doluş ve KH farkı', 'Dobutaminden farklı olarak', 'doluş basınçlarını ve', 'KH’yi daha çok artırabilir'],
      k3: ['KPB ayırma yeri', 'Grup III pompa yetmezliğinde', 'epinefrin/dobutamin ile', 'ilk basamak seçeneklerden'],
      k4: ['Yanıtsızlık', 'Makul doza yanıt yoksa', 'milrinon eklenir veya', 'mekanik destek düşünülür'],
      metin: 'Dopamin kalp yetersizliğinde kullanılan üç temel ajandan biridir; bazen kalp debisini artırmaktan çok kan basıncını artırmada etkilidir ve dobutamine göre doluş basınçlarını ve kalp hızını daha fazla yükseltebilir. [[K7 s. 858]][[K7 s. 860]]'
    },
    pde: {
      ad: 'Milrinon / İnamrinon · İnodilatör (PDEi)',
      sinif: 'Tablo 22–3 · Seçici fosfodiesteraz inhibitörleri',
      renk: 'accent', dolgu: 'accent-soft',
      k1: ['Çift etki', 'İnotrop + arteriyel ve venöz', 'dilatör (ard yükü azaltır);', 'enoksimon/olprinon da bu grup'],
      k2: ['Miyokard O₂ tüketimi', 'Kronik KKY çalışmalarında', 'diğer inotropların aksine', 'MVO₂’yi belirgin artırmadı'],
      k3: ['İlk seçenek & ekleme', 'Preop kötü EF’de ilk seçenek', 'veya katekolamin yanıtsız', 'olguda ek tedavi'],
      k4: ['Kombinasyon', 'β-agonistle aditif/sinerjik;', 'aşırı hipotansiyonda', 'norepinefrinle birlikte'],
      metin: 'Milrinon ve inamrinon seçici PDE inhibitörleridir (Kuzey Amerika’da bu ikisi vardır, milrinon çok daha yaygındır); miyokard O₂ tüketimini belirgin artırmazlar, kötü preop ventrikülde ilk seçenek olabilir ve aşırı hipotansiyonu önlemek için norepinefrinle birleştirilebilirler. [[K7 s. 859–861]]'
    },
    ne_vp: {
      ad: 'Norepinefrin / Vazopressin · Vazokonstriktör',
      sinif: 'Tablo 22–3 · Vazopresörler (Grup IV & PDEi desteği)',
      renk: 'clin', dolgu: 'clin-soft',
      k1: ['Norepinefrin', 'SVR’yi artırmada yararlı;', 'PDE inhibitörüyle birlikte', 'KB düşüşünü önler'],
      k2: ['Yüksek doz uyarısı', 'Artmış dozlarda', 'splanknik ve renal kan', 'akımını bozabilir'],
      k3: ['Arjinin vazopressin', 'Ünite/sa infüzyon; dirençli', 'düşük SVR ve NE direncinde', 'kullanılır'],
      k4: ['Kurtarıcı deneysel', 'NE + vazopressine dirençte', 'metilen mavisi veya C vit', 'deneysel raporları var'],
      metin: 'Norepinefrin SVR’yi artırır (yüksek dozda splanknik/renal akımı bozabilir); arjinin vazopressin norepinefrine dirençli düşük SVR’de kullanılır, ikisine de dirençte metilen mavisi veya C vitamini bildirilmiştir. T3 ve GİK infüzyonlarının yararlılığı doğrulanmamıştır. [[K7 s. 861]]'
    },
    pht: {
      ad: 'Pulmoner ve sistemik vazodilatörler',
      sinif: 'Tablo 22–4 · Klevidipin, nikardipin, NO, NTG, nitroprussid',
      renk: 'ok', dolgu: 'ok-soft',
      k1: ['Dirençli PHT / RV yetm.', 'İnhale NO, PGE1 veya', 'inhale milrinon sağ kalp', 'ard yükünü düşürür'],
      k2: ['İnhale NO üstünlüğü', 'Sistemik arter basıncını', 'düşürmeme şeklinde', 'ek avantaja sahiptir'],
      k3: ['Sistemik ard yük / HT', 'Klevidipin, nikardipin,', 'nitroprussid ve NTG', 'Tablo 22–4’te yer alır'],
      k4: ['KPB sonrası böbrek', 'Dirençli HT’de fenoldopam', 'renal kan akımını artırarak', 'yarar sağlayabilir'],
      metin: 'Dirençli pulmoner hipertansiyon ve RV yetmezliğinde inhale NO (sistemik basıncı düşürmez), PGE1 veya inhale milrinon; sistemik ard yük/hipertansiyonda klevidipin, nikardipin, nitrogliserin, nitroprussid veya fenoldopam kullanılır. [[K7 s. 859]][[K7 s. 861–862]][[K7 s. 865]]'
    }
  };

  function ilacCiz(S, t, p) {
    const m = ILAC[p.d], dar = S.dar;
    let s = '';
    if (dar) {
      s += S.kutu(10, 10, 360, 52, { dolgu: m.dolgu, renk: m.renk, w: 2, yazi: [m.ad, m.sinif], yc: 'b k' });
      [m.k1, m.k2, m.k3, m.k4].forEach((k, idx) => {
        s += kart(S, 10, 74 + idx * 90, 360, 82, k[0], k.slice(1), { dolgu: 'paper', renk: idx === 0 ? m.renk : 'line', baslikRenk: idx === 0 ? m.renk : 'ink' });
      });
    } else {
      s += S.kutu(12, 10, 616, 48, { dolgu: m.dolgu, renk: m.renk, w: 2, yazi: [m.ad, m.sinif], yc: 'b k' });
      const pos = [[12, 70], [326, 70], [12, 186], [326, 186]];
      [m.k1, m.k2, m.k3, m.k4].forEach((k, idx) => {
        const [x, y] = pos[idx];
        s += kart(S, x, y, 302, 104, k[0], k.slice(1), { dolgu: 'paper', renk: idx === 0 ? m.renk : 'line', baslikRenk: idx === 0 ? m.renk : 'ink' });
      });
    }
    return s;
  }

  VIZ.kl04d_ilac = (el) => SEKIL.sahne(el, {
    baslik: 'KPB sonrası vazoaktif ve inotrop ajan seçimi',
    vb: [640, 304],
    vbDar: [380, 440],
    secenek: {
      id: 'd',
      ad: 'İlaç grubu',
      liste: [
        { d: 'epi', ad: 'Epinefrin' },
        { d: 'dob', ad: 'Dobutamin' },
        { d: 'dop', ad: 'Dopamin' },
        { d: 'pde', ad: 'Milrinon / PDEi' },
        { d: 'ne_vp', ad: 'NE / Vazopressin' },
        { d: 'pht', ad: 'Vazodilatörler' }
      ]
    },
    ciz: ilacCiz,
    metin: (p) => ILAC[p.d].metin
  });

  /* ---------- 4) Protamin nötralizasyonu ve süregelen kanama algoritması ---------- */
  const KOAG_ADIM = [
    {
      ad: 'Kanül ve hedef',
      metin: 'Baypastan sonra kanamayı azaltmak için sistolik basınç <140 mmHg tutulur; önce atriyal kanüller sonra aort kanülü çıkarılır, son hematokrit ≥%25 hedeflenir. [[K7 s. 862]]',
      ciz: (S) => {
        const dar = S.dar;
        if (dar) {
          return kart(S, 10, 114, 360, 102, '1. Cerrahi hemostaz ve kanüller', ['• SKB <140 mmHg tutulur; kalp kaldırılırken', '  ani hipotansiyon cerraha bildirilir', '• Önce atriyal kanül, sonra aort kanülü çıkar', '• Hedef son hematokrit ≥%25'], { dolgu: 'clin-soft', renk: 'clin' })
            + kart(S, 10, 228, 360, 104, '2. Hacim ve ritim yönetimi', ['• KPB rezervuar kanı: aort kanülünden ya da', '  cell-saver ile yıkanıp İV verilir', '• Sık ventriküler ektopi: K⁺ ve Mg²⁺ düzelt,', '  amiodaron uygula (VT/VF’ye ilerleyebilir)'], { dolgu: 'warn-soft', renk: 'warn' });
        }
        return kart(S, 12, 80, 300, 198, 'Kanül çıkarma sırası ve KB hedefi', ['• SKB genellikle <140 mmHg', '• Arka yüzey kontrolü için kalp', '  kaldırılınca ani hipotansiyon gelişir', '• Önce atriyal, sonra aort kanülü', '  (hızlı hacim gereksinimi için)', '• TEE + doluş basıncıyla sıvı/kan', '• Final Hct ≥%25 arzulanır'], { dolgu: 'clin-soft', renk: 'clin' })
          + kart(S, 328, 80, 300, 198, 'Rezervuar kanı ve aritmiler', ['• Kalan pompa kanı aort kanülünden', '  veya cell-saver’da yıkanarak İV', '• Yıkanmamış kan heparin içerir →', '  ek protamin (50–100 mg) düşün', '• Sık ventriküler ektopi: iskemi', '  veya hipokalemi/hipomagnezemi', '• Tedavi: amiodaron + elektrolit'], { dolgu: 'warn-soft', renk: 'warn' });
      }
    },
    {
      ad: 'Protamin dozu',
      metin: 'Protamin (+) heparini (−) bağlar; dört dozlama tekniği vardır ve her yöntemde infüzyon bitiminden 3–5 dk sonra ACT kontrol edilmelidir. [[K7 s. 863]]',
      ciz: (S) => {
        const dar = S.dar;
        const sat = ['1) İlk heparin dozuna göre: 1–1,3 mg / 100 Ü', '2) Sabit erişkin dozu: 3–4 mg/kg', '3) Heparin doz–yanıt eğrisi (Şekil 22–14)', '4) Otomatik heparin–protamin titrasyonu'];
        if (dar) {
          return kart(S, 10, 114, 360, 116, 'Dört protamin dozlama yöntemi', sat, { dolgu: 'accent-soft', renk: 'accent' })
            + kart(S, 10, 242, 360, 96, 'Zorunlu doğrulama ve ek doz', ['• İnfüzyon bitiminden 3–5 dk sonra ACT', '• Titrasyon kuyucuğu: en iyi eşleşen ilk pıhtılaşır', '• Yıkanmamış rezervuar kanında +50–100 mg'], { dolgu: 'ok-soft', renk: 'ok' });
        }
        return kart(S, 12, 80, 320, 198, 'Dört dozlama yaklaşımı', sat.concat(['• (+) protamin + (−) heparin kompleksi', '  retiküloendotelyal sistemle temizlenir']), { dolgu: 'accent-soft', renk: 'accent' })
          + kart(S, 346, 80, 282, 198, 'ACT kontrolü ve titrasyon mantığı', ['• Her teknikte 3–5 dk sonra ACT', '• Titrasyonda fazla/az protamin pıhtıyı', '  uzatır; ilk pıhtılaşan tüp × kan hacmi', '• Fazla protaminin insanda antikoagülan', '  etkisi gösterilmemiş; kanda kısa kalır', '• Yıkanmamış pompa kanı: +50–100 mg'], { dolgu: 'ok-soft', renk: 'ok' });
      }
    },
    {
      ad: 'Reaksiyonlar',
      metin: 'Yavaş protamin (5–10 dk) iyi tolere edilir; hızlı infüzyon vazodilatasyon yapar, nadir katastrofik reaksiyon miyokard depresyonu ve belirgin pulmoner hipertansiyonla gider. [[K7 s. 863–864]]',
      ciz: (S) => {
        const dar = S.dar;
        if (dar) {
          return kart(S, 10, 114, 360, 68, 'Yavaş uygulama (5–10 dk)', ['Genellikle minimal hemodinamik etki'], { dolgu: 'ok-soft', renk: 'ok' })
            + kart(S, 10, 192, 360, 74, 'Hızlı uygulama → Vazodilatasyon', ['Pompa-oksijenatör kanı + küçük vazokonstriktör'], { dolgu: 'warn-soft', renk: 'warn' })
            + kart(S, 10, 276, 360, 82, 'Katastrofik / NPH insülin riski', ['Miyokard depresyonu + belirgin PHT;', 'NPH insülinli diyabetikte risk artabilir'], { dolgu: 'crit-soft', renk: 'crit' });
        }
        return kart(S, 12, 80, 194, 198, 'Yavaş (5–10 dk)', ['• Genellikle minimal etki', '• Hemostaz kabul edilebilir', '  ve hasta stabilken başlanır'], { dolgu: 'ok-soft', renk: 'ok' })
          + kart(S, 222, 80, 196, 198, 'Hızlı infüzyon', ['• Tutarlı vazodilatasyon', '• Pompadan kan + küçük', '  vazokonstriktör dozlarıyla', '  kolayca tedavi edilir'], { dolgu: 'warn-soft', renk: 'warn' })
          + kart(S, 434, 80, 194, 198, 'Katastrofik (nadir)', ['• İmmünolojik kökenli', '• Miyokard depresyonu +', '  belirgin pulmoner HT', '• NPH insülin öykülü', '  diyabette risk artar'], { dolgu: 'crit-soft', renk: 'crit' });
      }
    },
    {
      ad: 'Rebound / Heparinaz',
      metin: 'Süregelen kanama çoğu zaman >2 sa KPB sonrası çok etkenlidir; hipotermi (<35°C) düzeltilmeli ve konvansiyonel ACT heparinazlı ACT ile karşılaştırılmalıdır. [[K7 s. 864]]',
      ciz: (S) => {
        const dar = S.dar;
        if (dar) {
          return kart(S, 10, 114, 360, 106, 'Heparin reboundu ve sıcaklık', ['• Yetersiz cerrahi kontrol + koagülopati', '• Hipotermi (<35°C) hemostazı bozar → ısıt', '• Periferden heparin dağılımı + kısa protamin', '• Gerekirse ek 25–50 mg protamin'], { dolgu: 'warn-soft', renk: 'warn' })
            + kart(S, 10, 232, 360, 106, 'Konvansiyonel ACT vs Heparinaz-ACT', ['• İki test AYNI ise rezidüel heparin YOK', '• Yaygın sızıntı + normal ACT →', '  trombositopeni / trombosit disfonksiyonu'], { dolgu: 'basic-soft', renk: 'basic' });
        }
        return kart(S, 12, 80, 300, 198, 'Çok etkenli kanama ve rebound', ['• Sıklıkla >2 sa KPB sonrasında', '• Cerrahi alan + hipotermi (<35°C)', '• Protamin sonrası ACT normale dönmeli;', '  gerekirse ek 25–50 mg protamin', '• Heparin reboundu: periferik heparin', '  redistribüsyonu + kısa protamin ömrü'], { dolgu: 'warn-soft', renk: 'warn' })
          + kart(S, 328, 80, 300, 198, 'Heparinaz-ACT testi kararı', ['• Heparinaz heparini parçalayan enzim', '• Konvansiyonel ACT = Heparinaz-ACT →', '  ek protamin gerektiren heparin yok', '• Testler kanamasız da bozuk olabilir;', '  masif kanamada ampirik tedavi gerekir'], { dolgu: 'basic-soft', renk: 'basic' });
      }
    },
    {
      ad: 'Bileşen ve lizis',
      metin: 'Normal ACT’de yaygın sızıntı trombosit bozukluğunu düşündürür; faktör V/VIII eksikliğinde TDP, hipofibrinojenemide kriyopresipitat ve TEG’de liziste EACA/TXA verilir. [[K7 s. 864–865]]',
      ciz: (S) => {
        const dar = S.dar;
        const l1 = ['• Trombosit: normal ACT + yaygın sızıntı', '• TDP: PT ve aPTT uzun (FV, FVIII)', '• Kriyopresipitat: fibrinojen <100 mg/dL'];
        const l2 = ['• DDAVP: 0,3 mcg/kg 20 dk İV (rutin değil)', '• EACA / TXA: TEG’de lizis / hızlanmış fibrinoliz', '• Son çare: Faktör VII konsantresi veya PCC'];
        if (dar) {
          return kart(S, 10, 114, 360, 106, 'Trombosit, plazma ve fibrinojen', l1, { dolgu: 'clin-soft', renk: 'clin' })
            + kart(S, 10, 232, 360, 106, 'DDAVP, antifibrinolitik ve son çare', l2, { dolgu: 'crit-soft', renk: 'crit' });
        }
        return kart(S, 12, 80, 300, 198, 'Pıhtılaşma bileşeni seçimi', l1.concat(['  (veya heparinsiz uzamış trombin zamanı)', '• Cerrahi alanda pıhtı kaybı / yokluğu']), { dolgu: 'clin-soft', renk: 'clin' })
          + kart(S, 328, 80, 300, 198, 'Özel ajanlar ve son çare', l2.concat(['• DDAVP: endotelden FVIII, FXII, vWF salar', '• TEG pıhtı lizisi / FYÜ tanısı doğrular']), { dolgu: 'crit-soft', renk: 'crit' });
      }
    }
  ];

  function koagOrtak(S, ak) {
    let s = '';
    const dar = S.dar;
    KOAG_ADIM.forEach((a, k) => {
      const on = k === ak;
      if (dar) {
        const row = k < 3 ? 0 : 1;
        const col = row === 0 ? k : k - 3;
        const w = row === 0 ? 114 : 174;
        const x = 10 + col * (w + 9);
        const y = 8 + row * 46;
        s += S.kutu(x, y, w, 38, { yazi: `${k + 1}. ${a.ad}`, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.4, yc: 'b k' });
      } else {
        const w = 114, x = 10 + k * 126;
        s += S.kutu(x, 12, w, 42, { yazi: `${k + 1}. ${a.ad}`, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.4, yc: 'b k' });
        if (k < 4) s += S.ok([[x + w + 1, 33], [x + w + 11, 33]], { renk: 'muted' });
      }
    });
    return s;
  }

  VIZ.kl04d_koagulasyon = (el) => SEKIL.adim(el, {
    baslik: 'Protamin nötralizasyonu ve süregelen kanama algoritması',
    vb: [640, 300],
    vbDar: [380, 376],
    oto: false,
    ortak: koagOrtak,
    adimlar: KOAG_ADIM
  });

  /* ---------- 5) Baypas sonrası anestezi, YBÜ nakli ve drenaj eşikleri ---------- */
  const YBU_ADIM = [
    {
      ad: 'Kapanış anestezisi',
      metin: 'Sürekli İV infüzyon yoksa izofluran veya propofol eklenir; dirençli hipertansiyonda vazodilatör (veya renal akımı artıran fenoldopam) ve nakil için opioid + propofol/deksmedetomidin verilir. [[K7 s. 865]]',
      ciz: (S) => {
        const dar = S.dar;
        if (dar) {
          return kart(S, 10, 106, 360, 106, 'Baypas sonrası anestezi', ['• Orta doz izofluran veya propofol infüzyonu', '• Yeterli anesteziye dirençli HT → vazodilatör', '• Fenoldopam: renal kan akımını artırır'], { dolgu: 'basic-soft', renk: 'basic' })
            + kart(S, 10, 224, 360, 96, 'Nakil analjezisi ve sedasyonu', ['• Morfin 10 mg veya hidromorfon 2 mg', '• + propofol veya deksmedetomidin (YBÜ’de', '  uyanma sırasında kesilmek üzere)'], { dolgu: 'clin-soft', renk: 'clin' });
        }
        return kart(S, 12, 76, 300, 198, 'Anestezi idamesi ve HT kontrolü', ['• Sürekli İV infüzyon yoksa ek ajan', '• Çoğu hasta orta doz izofluran veya', '  propofol infüzyonunu tolere eder', '• Opioid + volatil/propofole yanıt', '  vermeyen HT → vazodilatör (Tablo 22–4)', '• Fenoldopam erken böbrek işlevini', '  iyileştirebilir (renal akım ↑)'], { dolgu: 'basic-soft', renk: 'basic' })
          + kart(S, 328, 76, 300, 198, 'YBÜ nakline geçiş rejimi', ['• Opioid: morfin 10 mg veya', '  hidromorfon 2 mg', '• Eşlik eden sedasyon: propofol veya', '  deksmedetomidin infüzyonu', '• Amaç: nakil boyunca analjezi ve', '  YBÜ’de uyanmada kolay kesilme'], { dolgu: 'clin-soft', renk: 'clin' });
      }
    },
    {
      ad: 'Nakil güvenliği',
      metin: 'YBÜ’ye nakilde monitör arızası, infüzyon kesilmesi veya instabilite riski vardır; minimum EKG, arter basıncı ve nabız oksimetresi ile tam acil donanım eşlik eder. [[K7 s. 865–866]]',
      ciz: (S) => {
        const dar = S.dar;
        if (dar) {
          return kart(S, 10, 106, 360, 100, 'Minimum nakil monitörizasyonu', ['• EKG + arter kan basıncı + SpO₂', '• Taşınabilir monitör ve infüzyon pompaları', '• Dolu O₂ tüpü + kendiliğinden şişen balon'], { dolgu: 'accent-soft', renk: 'accent' })
            + kart(S, 10, 218, 360, 100, 'Zorunlu acil eşlik çantası', ['• Yedek endotrakeal tüp + laringoskop', '• Süksinilkolin + acil resüsitasyon ilaçları', '• Tehlike: ilaç aşırı dozu / kesilmesi'], { dolgu: 'crit-soft', renk: 'crit' });
        }
        return kart(S, 12, 76, 300, 198, 'Nakil öncesi hazırlık ve monitörler', ['• Riskler: monitör arızası, istem dışı', '  ilaç aşırı dozu / kesilmesi, instabilite', '• Minimum monitör: EKG, arter kan', '  basıncı, nabız oksimetresi', '• Dolu O₂ tüpü + ambu', '• Taşınabilir infüzyon pompaları'], { dolgu: 'accent-soft', renk: 'accent' })
          + kart(S, 328, 76, 300, 198, 'Hava yolu ve resüsitasyon seti', ['• Yedek endotrakeal tüp', '• Laringoskop', '• Süksinilkolin', '• Acil resüsitasyon ilaçları', '• Tümü ameliyat bitmeden hazırlanır'], { dolgu: 'crit-soft', renk: 'crit' });
      }
    },
    {
      ad: 'YBÜ devri ve takip',
      metin: 'YBÜ’de tüp ventilatöre bağlanır, solunum sesleri dinlenir ve standart protokolle devir yapılır; 1–12 sa ventilasyon, göreceli hipovolemi, HT ve K⁺/Mg²⁺ açıkları yönetilir. [[K7 s. 866–867]]',
      ciz: (S) => {
        const dar = S.dar;
        if (dar) {
          return kart(S, 10, 106, 360, 100, 'Varış ve standart devir', ['• ETT → ventilatör, solunum seslerini kontrol et', '• Özet: girişim, sorunlar, ilaçlar, güçlükler', '• Standart devir protokolü güçlü önerilir'], { dolgu: 'ok-soft', renk: 'ok' })
            + kart(S, 10, 218, 360, 108, 'İlk saatler · Hemodinami ve elektrolit', ['• 1–12 sa ventilasyon (propofol/deksmedetomidin)', '• Göreceli hipovolemi; HT’de vazodilatör/esmolol', '• Hipokalemi (diüretik) ve hipomagnezemi replasmanı'], { dolgu: 'warn-soft', renk: 'warn' });
        }
        return kart(S, 12, 76, 300, 198, 'YBÜ varış sırası ve devir', ['• Önce ETT ventilatöre bağlanır ve', '  solunum sesleri kontrol edilir', '• Monitör ve infüzyonlar düzenli aktarılır', '• Devir özeti: işlem, intraoperatif', '  sorunlar, güncel ilaçlar, beklenen', '  güçlükler (standart protokol önerilir)'], { dolgu: 'ok-soft', renk: 'ok' })
          + kart(S, 328, 76, 300, 198, 'Erken YBÜ yönetimi', ['• 1–12 sa mekanik ventilasyon', '• İlk birkaç saat göreceli hipovolemi', '• Analjeziye dirençli HT → vazodilatör', '  veya esmolol infüzyonu', '• Hipokalemi (diüretikler) ve intraoperatif', '  verilmediyse hipomagnezemi düzeltilir'], { dolgu: 'warn-soft', renk: 'warn' });
      }
    },
    {
      ad: 'Drenaj ve ekstübasyon',
      metin: 'Hemostaz normalken ilk 2 saatte >250–300 mL/sa (10 mL/kg/sa) veya sonrasında >100 mL/sa drenaj kaygı vericidir; yetersiz drenaj tamponad yapar, ekstübasyonda FRC ve diyafram dikkate alınır. [[K7 s. 866–867]]',
      ciz: (S) => {
        const dar = S.dar;
        if (dar) {
          return kart(S, 10, 106, 360, 108, 'Göğüs tüpü drenajı ve tamponad', ['• İlk 2 sa >250–300 mL/sa (10 mL/kg/sa) → cerrahi', '• Sonraki dönem >100 mL/sa → kaygı verici', '• Drene olamayan kanama → tamponad (acil aç)', '• (Koagülopati dışlandığında geçerlidir)'], { dolgu: 'crit-soft', renk: 'crit' })
            + kart(S, 10, 226, 360, 98, 'Ekstübasyon ve solunum', ['• Kas paralizisi geçmiş/döndürülmüş + stabil', '• Obez, yaşlı ve akciğer hastasında dikkat', '• Belirgin FRC ↓ + diyafram disfonksiyonu'], { dolgu: 'clin-soft', renk: 'clin' });
        }
        return kart(S, 12, 76, 300, 198, 'Postoperatif kanama eşikleri', ['• Hemostaz bozukluğu yokluğunda:', '  İlk 2 saat >250–300 mL/sa (10 mL/kg/sa)', '  → yeniden eksplorasyon gerekebilir', '• Sonrasında >100 mL/sa kaygı verici', '• Yetersiz drenaj → kardiyak tamponad', '  (göğsün hemen açılmasını gerektirir)'], { dolgu: 'crit-soft', renk: 'crit' })
          + kart(S, 328, 76, 300, 198, 'Ekstübasyon koşulları', ['• Kas paralizisi tamamen geçmiş veya', '  antagonize edilmiş olmalı', '• Hemodinamik stabilite sağlanmalı', '• Obez, ileri yaş ve akciğer hastasında', '  özel dikkat gerekir', '• Kardiyotorasik cerrahide belirgin', '  FRC ↓ ve diyafram işlev bozukluğu'], { dolgu: 'clin-soft', renk: 'clin' });
      }
    }
  ];

  function ybuOrtak(S, ak) {
    let s = '';
    const dar = S.dar;
    YBU_ADIM.forEach((a, k) => {
      const on = k === ak;
      if (dar) {
        const x = 10 + (k % 2) * 184, y = 8 + Math.floor(k / 2) * 44;
        s += S.kutu(x, y, 174, 36, { yazi: `${k + 1}. ${a.ad}`, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.4, yc: 'b k' });
      } else {
        const w = 144, x = 12 + k * 158;
        s += S.kutu(x, 12, w, 42, { yazi: `${k + 1}. ${a.ad}`, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.4, yc: 'b k' });
        if (k < 3) s += S.ok([[x + w + 2, 33], [x + w + 12, 33]], { renk: 'muted' });
      }
    });
    return s;
  }

  VIZ.kl04d_ybunakil = (el) => SEKIL.adim(el, {
    baslik: 'Baypas sonrası anestezi, YBÜ nakli ve erken izlem',
    vb: [640, 294],
    vbDar: [380, 356],
    oto: false,
    ortak: ybuOrtak,
    adimlar: YBU_ADIM
  });

  /* ---------- 6) OPCAB ve perkütan kapak girişimleri ---------- */
  const GIRISIM = {
    opcab_d: {
      ad: 'OPCAB · Distal anastomoz',
      renk: 'basic', dolgu: 'basic-soft',
      etiket: 'Octopus emici stabilizatör',
      hedef: ['• Tam (KPB) doz heparin + KPB hazır', '• Octopus anastomoz yerini aspirasyonla', '  kaldırır (bastırmaz) → stabilite ↑', '• İntraluminal şant koroner akımı korur'],
      anestezi: ['• İV sıvı yüklemesi + aralıklı veya', '  sürekli vazopresör infüzyonu', '• Volatil ajan ve morfin uzun iskemide', '  miyokard koruması sağlar'],
      metin: 'OPCAB distal anastomozunda Octopus retraktörü dokuyu aşağı bastırmak yerine aspirasyonla kaldırıp sabitler, gerekirse intraluminal şant konur; tam KPB dozunda heparin verilir, KPB makinesi hazır tutulur ve sıvı yüklemesiyle vazopresör gerekebilir. [[K7 s. 867–868]]'
    },
    opcab_p: {
      ad: 'OPCAB · Proksimal anastomoz',
      renk: 'warn', dolgu: 'warn-soft',
      etiket: 'Parsiyel aort klempi · SKB 90–100',
      hedef: ['• Aortaya parsiyel yan klemp konurken', '  SKB 90–100 mmHg’ye düşürülür', '• Hasta seçimi: daha hasta/yaşlı olanlar', '  KPB’den kaçınmadan en çok yarar görebilir'],
      anestezi: ['• Vazodilatör (sıklıkla İV nitrogliserin,', '  iskemiyi hafiflettiği için) kullanılır', '• KPB’ye göre nörolojik olay ve transfüzyon ↓', '• Yaygın KAH / kötü hedef damar: uygun olmayabilir'],
      metin: 'Proksimal anastomozda aortaya parsiyel klemp konurken SKB’yi 90–100 mmHg’ye indirmek için vazodilatör (sıklıkla miyokard iskemisini hafifleten İV nitrogliserin) kullanılır; OPCAB nörolojik komplikasyon ve transfüzyon gereksinimini azaltabilir. [[K7 s. 868]]'
    },
    tavr: {
      ad: 'Perkütan aort kapağı (TAVR)',
      renk: 'crit', dolgu: 'crit-soft',
      etiket: 'Hibrit oda · Hızlı pacing',
      hedef: ['• Hibrit ameliyathanede anjiyografi', '  rehberliğinde kateterle kapak yerleştirme', '• Açılma sırasında ejeksiyonu engellemek', '  için hızlı ventriküler pacing başlatılır'],
      anestezi: ['• Genel anestezi veya sedasyon seçilir', '• GA altında TEE: protez kapak bütünlüğü,', '  paravalvüler kaçak dışlanması ve komşu', '  mitral kapak hasarının olmaması'],
      metin: 'Perkütan aort kapak replasmanında hasta hibrit ameliyathaneye alınır; anjiyografik rehberlikle yerleştirme sırasında hızlı ventriküler pacing uygulanır ve genel anestezi altında TEE ile paravalvüler kaçak ile komşu mitral kapak kontrol edilir. [[K7 s. 868]]'
    },
    mitra: {
      ad: 'Perkütan mitral kapak onarımı',
      renk: 'accent', dolgu: 'accent-soft',
      etiket: 'Transseptal klip · Çift orifis',
      hedef: ['• Transseptal ponksiyonla sol atriyuma', '  klipsler ilerletilir', '• Ön ve arka mitral yaprakçıklar birbirine', '  klipslenip çift orifisli kapak oluşturulur'],
      anestezi: ['• İleri EKO becerili kardiyak anestezist', '• TEE: mitral regürjitasyon azalmasının', '  değerlendirilmesi ve iyatrojenik mitral', '  stenoz gelişmediğinin doğrulanması'],
      metin: 'Kateter temelli mitral kapak onarımında transseptal ponksiyonla yerleştirilen klipler ön ve arka yaprakçıkları birleştirerek çift orifisli kapak oluşturur; TEE hem regürjitasyon azalmasını hem iyatrojenik mitral stenoz oluşmadığını doğrular. [[K7 s. 869]]'
    }
  };

  function opcabCiz(S, t, p) {
    const g = GIRISIM[p.m], dar = S.dar;
    let s = '';
    const gx = dar ? 10 : 12, gw = dar ? 360 : 254, gh = dar ? 156 : 280;
    s += S.kutu(gx, 12, gw, gh, { dolgu: 'clin-soft', renk: 'clin' });
    const cx = gx + gw / 2, cy = dar ? 84 : 138;

    if (p.m === 'opcab_d' || p.m === 'opcab_p') {
      // Kalp + koroner + Octopus veya parsiyel aort klempi
      s += S.kutu(cx - 54, cy - 30, 108, 72, { r: 28, dolgu: 'crit-soft', renk: 'crit', yazi: 'Atan kalp', yc: 'b k' });
      s += S.cizgi([[cx - 10, cy - 30], [cx - 10, cy - 58], [cx + 28, cy - 58]], { renk: 'crit', w: 10, soluk: true });
      if (p.m === 'opcab_d') {
        s += S.cizgi([[cx - 26, cy - 4], [cx + 26, cy + 20]], { renk: 'basic', w: 3.5 });
        s += S.kutu(cx - 34, cy - 22, 68, 18, { r: 6, dolgu: 'basic-soft', renk: 'basic', yazi: 'Octopus', yc: 'b k' });
        s += S.ok([[cx, cy - 24], [cx, cy - 44]], { renk: 'basic', w: 2.5 });
      } else {
        s += S.kutu(cx - 20, cy - 66, 22, 16, { r: 3, dolgu: 'warn-soft', renk: 'warn', w: 2 });
        s += S.t(cx + 10, cy - 66, 'Parsiyel klemp', { c: 'b k', renk: 'warn' });
      }
    } else if (p.m === 'tavr') {
      s += S.kutu(cx - 48, cy - 28, 96, 68, { r: 24, dolgu: 'paper', renk: 'crit', yazi: 'LV / Aort kökü', yc: 'b k' });
      s += S.cizgi([[cx, cy + 40], [cx, cy - 54]], { renk: 'crit', w: 3 });
      s += S.kutu(cx - 14, cy - 42, 28, 20, { r: 4, dolgu: 'crit-soft', renk: 'crit', w: 2.2, yazi: 'TAVR', yc: 'b k' });
      s += S.rozet(cx, cy + 56, 'Hızlı ventriküler pacing', { dolgu: 'crit-soft', renk: 'crit' });
    } else {
      s += S.kutu(cx - 72, cy - 40, 66, 76, { r: 18, dolgu: 'paper', renk: 'line', yazi: 'RA', yc: 'b k' });
      s += S.kutu(cx + 6, cy - 40, 66, 76, { r: 18, dolgu: 'accent-soft', renk: 'accent', yazi: 'LA', yc: 'b k' });
      s += S.ok([[cx - 30, cy - 8], [cx + 38, cy + 8]], { renk: 'accent', w: 3 });
      s += S.t(cx, cy - 50, 'Transseptal ponksiyon', { a: 'middle', c: 'b k', renk: 'accent' });
      s += S.rozet(cx, cy + 54, 'Çift orifisli mitral + TEE', { dolgu: 'accent-soft', renk: 'accent' });
    }
    if (!dar) s += S.rozet(cx, 268, g.etiket, { dolgu: g.dolgu, renk: g.renk });

    if (dar) {
      s += kart(S, 10, 178, 360, 118, g.ad + ' — Mekanik ve hedef', g.hedef, { dolgu: g.dolgu, renk: g.renk, baslikRenk: g.renk });
      s += kart(S, 10, 308, 360, 118, 'Anestezi ve TEE rolü', g.anestezi, { dolgu: 'paper', renk: 'line' });
    } else {
      s += kart(S, 280, 12, 348, 134, g.ad + ' — Mekanik ve hedef', g.hedef, { dolgu: g.dolgu, renk: g.renk, baslikRenk: g.renk });
      s += kart(S, 280, 158, 348, 134, 'Anestezi ve TEE rolü', g.anestezi, { dolgu: 'paper', renk: 'line' });
    }
    return s;
  }

  VIZ.kl04d_opcab_tavr = (el) => SEKIL.sahne(el, {
    baslik: 'OPCAB ve perkütan kapak girişimleri',
    vb: [640, 304],
    vbDar: [380, 440],
    secenek: {
      id: 'm',
      ad: 'Girişim',
      liste: [
        { d: 'opcab_d', ad: 'OPCAB · Distal' },
        { d: 'opcab_p', ad: 'OPCAB · Proksimal' },
        { d: 'tavr', ad: 'TAVR (Aort)' },
        { d: 'mitra', ad: 'Mitral klip' }
      ]
    },
    ciz: opcabCiz,
    metin: (p) => GIRISIM[p.m].metin
  });
})();
