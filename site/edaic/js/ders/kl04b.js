(function () {
  'use strict';
  const VIZ = window.VIZ;
  const RM = window.VIZ_YARDIM.RM;
  const PI = Math.PI;

  /* ortak yardımcı: başlıklı, madde satırlı kutu. Yükseklik döner. */
  function blok(S, x, y, w, baslik, satirlar, o = {}) {
    const h = 30 + 18 * satirlar.length;
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'clin-soft', renk: o.renk || 'clin', soluk: false });
    s += S.t(x + 12, y + 21, baslik, { c: 'b', renk: o.baslikRenk });
    satirlar.forEach((l, j) => { s += S.t(x + 12, y + 44 + 18 * j, l); });
    return { s, h };
  }

  /* ---------- 1) hazırlık ---------- */
  const HZ_AD = ['Değerlendirme', 'Premedikasyon', 'Hazırlık', 'İlk kesi öncesi'];
  const HZ_METIN = [
    'Kalp cerrahisi hastası tanımı gereği ileri hastadır; kalp işlevinin yeterliliği egzersiz kapasitesi, ejeksiyon fraksiyonu, koroner darlıklar, duvar hareketi, diyastol sonu basınçlar, kalp debisi ve kapak verileriyle değerlendirilir, akciğer, nörolojik ve böbrek işlevi de gözden geçirilir. [[K7 s. 822]]',
    'Geçmişte oral diazepam 5–10 mg tek başına ya da IM morfin 5–10 mg veya hidromorfon 1–2 mg ile verilirdi; bugün çoğu hasta ünitede küçük doz IV midazolam alır, uzun etkili ajanlar hızlandırılmış derlenme için verilmez. [[K7 s. 823]]',
    'Anestezi cihazı, monitörler, infüzyon pompaları ve kan ısıtıcı hasta gelmeden kontrol edilir; anestezik ve vazoaktif ilaçlar el altında tutulur. [[K7 s. 823]]',
    'İşlem başlamadan bir vazokonstriktör ve bir vazodilatör infüzyonu hazır olmalıdır; önceki sternotomi varsa sağ ventrikül ya da greftler sternuma yapışık olabileceğinden kan hemen transfüze edilebilecek durumda tutulur. [[K7 s. 823–824]]'
  ];
  function hzKutular(S, ak) {
    let s = '';
    const w = S.dar ? 165 : 145;
    HZ_AD.forEach((ad, k) => {
      const on = k === ak;
      const x = S.dar ? 10 + (k % 2) * 175 : 8 + k * 158, y = S.dar ? 8 + Math.floor(k / 2) * 48 : 12;
      s += S.kutu(x, y, w, 38, { yazi: ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.6 });
      if (!S.dar && k < 3) s += S.ok([[x + w + 1, y + 19], [x + 14 + w, y + 19]], { renk: 'muted' });
    });
    return s;
  }
  function hzDetay(S, i) {
    const W = S.w, y0 = S.dar ? 112 : 72, x = 10, w = W - 20;
    let s = '';
    if (i === 0) {
      s += blok(S, x, y0, w, 'Kalp işlevi ve öteki organlar', ['Egzersiz kapasitesi · EF', 'Koroner darlık yeri ve ağırlığı', 'Duvar hareketi · diyastol sonu basınçlar', 'Kalp debisi', 'Kapak işlevi · alan · gradiyent', 'Akciğer · nörolojik · böbrek işlevi']).s;
    } else if (i === 1) {
      const e = ['Oral diazepam 5–10 mg', '± IM morfin 5–10 mg', 'ya da IM hidromorfon 1–2 mg'];
      const b = ['Ünitede küçük doz IV midazolam', 'Uzun etkili ajan (lorazepam gibi)', 'verilmez: hızlandırılmış derlenme'];
      if (S.dar) {
        const a = blok(S, x, y0, w, 'Eskiden', e, { dolgu: 'paper', renk: 'line', baslikRenk: 'muted' });
        s += a.s + blok(S, x, y0 + a.h + 12, w, 'Bugün', b, { dolgu: 'accent-soft', renk: 'accent' }).s;
      } else {
        const cw = (w - 14) / 2;
        s += blok(S, x, y0, cw, 'Eskiden', e, { dolgu: 'paper', renk: 'line', baslikRenk: 'muted' }).s;
        s += blok(S, x + cw + 14, y0, cw, 'Bugün', b, { dolgu: 'accent-soft', renk: 'accent' }).s;
      }
    } else if (i === 2) {
      const ad = [['Anestezi', 'cihazı'], ['Monitörler'], ['İnfüzyon', 'pompaları'], ['Kan', 'ısıtıcı']];
      const n = S.dar ? 2 : 4, bw = (w - (n - 1) * 10) / n, bh = 56;
      ad.forEach((a, k) => {
        const bx = x + (k % n) * (bw + 10), by = y0 + Math.floor(k / n) * (bh + 10);
        s += S.kutu(bx, by, bw, bh, { yazi: a, dolgu: 'clin-soft', renk: 'clin' });
        s += S.t(bx + bw - 16, by + 20, '✓', { c: 'b', renk: 'ok', a: 'middle' });
      });
      const yy = y0 + (S.dar ? 2 : 1) * (bh + 10) + 14;
      s += S.t(W / 2, yy, 'Anestezik ve vazoaktif ilaçlar el altında', { a: 'middle', c: 'm' });
    } else {
      const bw = S.dar ? w : (w - 14) / 2, bh = 52;
      const k1 = S.kutu(x, y0, bw, bh, { yazi: 'Vazokonstriktör infüzyonu', dolgu: 'crit-soft', renk: 'crit' });
      const k2 = S.kutu(S.dar ? x : x + bw + 14, S.dar ? y0 + bh + 12 : y0, bw, bh, { yazi: 'Vazodilatör infüzyonu', dolgu: 'basic-soft', renk: 'basic' });
      const yr = y0 + (S.dar ? 2 * bh + 12 : bh) + 34;
      s += k1 + k2 + S.rozet(W / 2, yr, 'Redo: kan hazır', { dolgu: 'warn-soft', renk: 'warn' });
      s += S.t(W / 2, yr + 30, 'Sağ ventrikül ya da greftler sternuma yapışık olabilir', { a: 'middle', c: 'm' });
    }
    return s;
  }
  VIZ.kl04b_hazirlik = (el) => SEKIL.adim(el, {
    baslik: 'Odaya girişten önce dört adım', vb: [640, 300], vbDar: [360, 440], oto: false,
    adimlar: HZ_AD.map((ad, i) => ({ ad, metin: HZ_METIN[i], ciz: (S) => hzDetay(S, i) })),
    ortak: (S, i) => hzKutular(S, i)
  });

  /* ---------- 2) kateter yeri ---------- */
  const YOL = {
    rij: ['Sağ IJV', 'Sağ internal juguler ven sağ atriyuma düz bir yol sunduğu için intraoperatif santral kanülasyonda tercih edilir; en az iki adet ≥16 G yoldan biri büyük bir santral vende olur. [[K7 s. 823]][[K7 s. 825]]'],
    lij: ['Sol IJV / EJV', 'Sol internal ve eksternal juguler venlerden takılan kateterler üst vena kavaya sağ internal jugulerdekilerden daha zor ilerler. [[K7 s. 825]]'],
    ster: ['Sternal ekartasyon', 'Sternal ekartasyondan sonra subklavyen arter klavikula ile birinci kaburga arasında sıkışabilir ve radial basınç yalancı düşük okunur. [[K7 s. 824]]'],
    isin: ['Baypas sonrası ısınma', 'Baypastan hemen sonra ısınma sırasında eldeki arteriyovenöz şantların açılması radial değeri yalancı düşük gösterebilir. [[K7 s. 824]]'],
    brak: ['Eski brakiyal kesi', 'Daha önce brakiyal arter kesisi yapılmış taraftaki radial arter tromboz ve dalga bozulmasıyla daha sık ilişkili olduğundan kullanılmaz. [[K7 s. 824]]'],
    greft: ['Radial greft', 'Koroner baypas kanalı olarak çıkarılacak radial arter basınç izlemi için kullanılamaz. [[K7 s. 824]]'],
    alt: ['Diğer arterler', 'Brakiyal, femoral ve aksiller arter de kullanılabilir; yedek olarak elle ya da otomatik bir tansiyon manşonu bulunur. Arter kanülü her hastada indüksiyondan önce ya da hemen sonra takılır. [[K7 s. 824]]']
  };
  function yolCiz(S, y) {
    const R = [[158, 10], [163, 40], [165, 82], [165, 160]];
    const L = [[224, 10], [220, 44], [208, 64], [190, 76], [167, 94], [165, 130], [165, 160]];
    const A = [[196, 152], [208, 112], [232, 92], [256, 84], [274, 92], [284, 125], [290, 175], [296, 232], [302, 282]];
    let s = `<g transform="translate(${S.dar ? 0 : 130},0)">`;
    s += S.cizgi([[60, 68], [270, 68]], { renk: 'muted', w: 6 }) + S.t(64, 58, 'Klavikula', { c: 'k m' });
    s += S.cizgi([[218, 108], [246, 100], [268, 106], [280, 114]], { renk: 'muted', w: 4 }) + S.t(214, 136, '1. kaburga', { c: 'k m' });
    s += S.kutu(130, 150, 130, 85, { dolgu: 'clin-soft', renk: 'clin' }) + S.t(195, 200, 'Sağ atriyum', { a: 'middle', c: 'b' });
    s += S.t(155, 122, 'Üst vena kava', { a: 'end', c: 'k' });
    s += S.cizgi(R, { renk: 'basic', w: 4 }) + S.cizgi(L, { renk: 'basic', w: 3 });
    s += S.t(148, 18, 'Sağ IJV', { a: 'end', c: 'k' }) + S.t(232, 14, 'Sol IJV / EJV', { c: 'k' });
    s += S.cizgi(A, { renk: 'crit', w: 3 }) + S.t(290, 58, 'Subklavyen a.', { a: 'middle', c: 'k', renk: 'crit' });
    s += S.cizgi([[150, 235], [142, 300]], { renk: 'crit', w: 3 });
    const alt = y === 'alt', dai = (cx, cy) => S.daire(cx, cy, 7, alt ? { dolgu: 'ok-soft', renk: 'ok', w: 3 } : { dolgu: 'paper', renk: 'muted' });
    const et = (xx, yy, a) => S.t(xx, yy, a, alt ? { c: 'b', renk: 'ok' } : { c: 'k m' });
    s += dai(284, 125) + et(296, 129, 'Aksiller');
    if (y !== 'brak') s += dai(290, 175) + et(302, 179, 'Brakiyal');
    s += dai(142, 300) + et(154, 304, 'Femoral');
    s += S.daire(302, 282, 6, { dolgu: 'paper', renk: 'crit', w: 2.4 }) + S.t(314, 286, 'Radial', { c: 'k' });
    if (y === 'rij') { s += S.ok(R, { renk: 'accent', w: 6 }) + S.t(178, 40, 'düz yol', { c: 'b k', renk: 'accent' }); }
    if (y === 'lij') { s += S.ok(L, { renk: 'warn', w: 6 }) + S.t(228, 72, 'zor geçiş', { c: 'b k', renk: 'warn' }); }
    if (y === 'ster') {
      s += S.daire(252, 85, 11, { dolgu: 'crit-soft', renk: 'crit', w: 3 }) + S.t(222, 40, ['arter sıkışır'], { c: 'b k', renk: 'crit' });
      s += S.rozet(290, 322, '↓ yalancı düşük', { dolgu: 'crit-soft', renk: 'crit' });
    }
    if (y === 'isin') {
      s += S.cizgi([[298, 286], [306, 292], [298, 298], [306, 304], [298, 310]], { renk: 'warn', w: 2.5 }) + S.t(290, 300, 'AV şant', { a: 'end', c: 'b k', renk: 'warn' });
      s += S.rozet(290, 328, '↓ yalancı düşük', { dolgu: 'warn-soft', renk: 'warn' });
    }
    if (y === 'brak') {
      s += S.cizgi([[278, 208], [306, 192]], { renk: 'crit', w: 3, kesik: true }) + S.t(310, 204, 'eski kesi', { c: 'b k', renk: 'crit' });
      s += S.cizgi([[294, 274], [310, 290]], { renk: 'crit', w: 3 }) + S.cizgi([[310, 274], [294, 290]], { renk: 'crit', w: 3 });
    }
    if (y === 'greft') {
      s += S.cizgi([[296, 232], [302, 282]], { renk: 'warn', w: 5, kesik: true }) + S.t(284, 252, ['greft için', 'çıkarılacak'], { a: 'end', c: 'b k', renk: 'warn' });
    }
    if (y === 'alt') s += S.kutu(8, 262, 118, 30, { yazi: 'Yedek manşon', dolgu: 'ok-soft', renk: 'ok' });
    return s + '</g>';
  }
  VIZ.kl04b_yol = (el) => SEKIL.sahne(el, {
    baslik: 'Kateter yeri seçin', vb: [640, 340], vbDar: [380, 345],
    secenek: { id: 'y', ad: 'Kateter yeri', liste: Object.keys(YOL).map((d) => ({ d, ad: YOL[d][0] })) },
    ciz: (S, t, p) => yolCiz(S, p.y),
    metin: (p) => YOL[p.y][1]
  });

  /* ---------- 3) kayan PA kateteri ---------- */
  function pakCiz(S, t, p) {
    const W = S.w, dar = S.dar, X = (x) => (dar ? 14 + (x - 20) * 0.6 : x), kw = dar ? 0.8 : 1, kpb = p.d === 'kpb';
    const u = (1.5 - p.v) / 1.25, tip = Math.min(X(595), X(430 + u * 140 + (kpb ? 20 : 0)));
    let s = '';
    [[150, 250, 16], [250, 350, 12], [350, 450, 9], [450, 550, 6], [550, 610, 4]].forEach(([a, b, w]) => { s += S.cizgi([[X(a), 100], [X(b), 100]], { renk: 'basic', w: w * kw, soluk: true }); });
    [[350, 420, 60, 8], [350, 420, 140, 8], [450, 520, 75, 5], [450, 520, 125, 5], [550, 600, 85, 3], [550, 600, 115, 3]].forEach(([a, b, yy, w]) => { s += S.cizgi([[X(a), 100], [X(b), yy]], { renk: 'basic', w: w * kw, soluk: true }); });
    s += S.daire(X(48), 100, dar ? 18 : 26, { dolgu: 'clin-soft', renk: 'clin' });
    s += S.kutu(X(100), dar ? 82 : 76, dar ? 44 : 70, dar ? 36 : 48, { r: 18, dolgu: 'clin-soft', renk: 'clin' });
    s += dar ? S.t(X(48), 138, 'RA', { a: 'middle', c: 'k' }) + S.t(X(122), 138, 'RV', { a: 'middle', c: 'k' }) + S.t(X(250), 78, 'PA', { a: 'middle', c: 'k' })
      : S.t(48, 142, ['Sağ', 'atriyum'], { a: 'middle', c: 'k', lh: 15 }) + S.t(135, 142, ['Sağ', 'ventrikül'], { a: 'middle', c: 'k', lh: 15 }) + S.t(250, 76, 'Pulmoner arter', { a: 'middle', c: 'k' });
    s += S.cizgi([[X(48), 100], [X(135), 100], [X(250), 100], [tip, 100]], { renk: 'accent', w: 3 });
    s += S.daire(tip, 100, 3 + 3.5 * p.v, { dolgu: 'accent-soft', renk: 'accent', w: 2 });
    s += S.t(tip, 80, 'balon', { a: 'middle', c: 'k m' }) + S.t(X(250), 128, 'PA kateteri', { a: 'middle', c: 'k', renk: 'accent' });
    if (kpb) {
      s += S.ok([[tip, 172], [tip - (dar ? 60 : 70), 172]], { renk: 'warn', w: 2.5 }) + S.t(tip - (dar ? 30 : 35), 192, '2–3 cm', { a: 'middle', c: 'b', renk: 'warn' });
      s += S.rozet(W / 2, 22, dar ? 'Distale kayar → kendiliğinden kama' : 'Kateter distale kayar → kendiliğinden kama', { dolgu: 'warn-soft', renk: 'warn' });
    }
    let yazi, dolgu, renk;
    if (p.v < 1.5) { yazi = 'Daha geri çek'; dolgu = 'crit-soft'; renk = 'crit'; }
    else if (!kpb) { yazi = 'Kabul edilebilir konum'; dolgu = 'ok-soft'; renk = 'ok'; }
    else { yazi = '2–3 cm geri çek, balonu yavaş şişir'; dolgu = 'warn-soft'; renk = 'warn'; }
    return s + S.kutu(14, 226, W - 28, 52, { yazi, dolgu, renk });
  }
  VIZ.kl04b_pak = (el) => SEKIL.sahne(el, {
    baslik: 'Baypasta kayan PA kateteri', vb: [640, 300], vbDar: [380, 300],
    secenek: { id: 'd', ad: 'Zaman', liste: [{ d: 'once', ad: 'Baypas öncesi' }, { d: 'kpb', ad: 'Baypas sırasında' }] },
    param: [{ id: 'v', ad: 'Kamalaşmanın olduğu balon hacmi', min: 0.25, max: 1.5, adim: 0.25, deger: 1.5, birim: 'mL' }],
    ciz: pakCiz,
    metin: (p) => p.v < 1.5
      ? 'Kateter 1,5 mL’den az havayla kamalaşıyorsa daha da geri çekilmelidir; distal dalda balonu şişirmek pulmoner arteri yırtıp öldürücü kanamaya yol açabilir. [[K7 s. 825]]'
      : p.d === 'once'
        ? 'Balon 1,5 mL havayla kamalaşıyor; kama basıncı sol ventrikül dolum basıncını yansıtır. [[K7 s. 824–825]]'
        : 'Baypas sırasında kateter distale kayar ve balon şişirilmeden kamalaşabilir; rutin olarak 2–3 cm geri çekilir ve balon sonra yavaş şişirilir. [[K7 s. 825]]'
  });

  /* ---------- 4) sıcaklık ölçüm yeri ---------- */
  const ISI = [
    ['naz', 'Nazofarenks / timpan', 'basic', 0, 40, 'Nazofarenks ve timpanik problar beyin sıcaklığına en yakın değeri verebilir. [[K7 s. 826]]'],
    ['oes', 'Özofagus', 'clin', 0, 92, 'Özofagus sıcaklığı çekirdek sıcaklığı temsil eder. [[K7 s. 826]]'],
    ['pa', 'Pulmoner arter', 'clin', 12, 118, 'Pulmoner arter sıcaklığı kan sıcaklığını doğru tahmin eder; aktif soğutma ya da ısıtma yokken çekirdek sıcaklıkla aynı olmalıdır. [[K7 s. 826]]'],
    ['mio', 'Miyokard', 'ok', -14, 144, 'Kardiyopleji verilirken miyokard sıcaklığı çoğu zaman doğrudan ölçülür. [[K7 s. 826]]'],
    ['mes', 'Mesane / rektum', 'warn', 0, 228, 'Soğutma ve ısıtma sırasında mesane ve rektum değerleri ortalama vücut sıcaklığını temsil eder; mesane sıcaklığı idrar akımı azaldığında çekirdek sıcaklığı iyi izlemeyebilir. [[K7 s. 825–826]]']
  ];
  function isiCiz(S, t, p) {
    const cx = S.dar ? 64 : 190, lx = cx + 82;
    let s = S.daire(cx, 40, 28, { dolgu: 'paper', renk: 'muted' }) + S.kutu(cx - 58, 72, 116, 140, { r: 34, dolgu: 'paper', renk: 'muted' }) + S.kutu(cx - 46, 200, 92, 56, { r: 24, dolgu: 'paper', renk: 'muted' });
    s += S.daire(cx - 6, 136, 24, { dolgu: 'clin-soft', renk: 'line' });
    ISI.forEach(([id, ad, col, dx, y]) => {
      const on = p.s === id;
      s += S.cizgi([[cx + dx + 10, y], [lx - 6, y]], { renk: 'line', w: 1, kesik: true });
      s += S.daire(cx + dx, y, on ? 11 : 8, { dolgu: col, renk: on ? 'accent' : 'paper', w: on ? 3.5 : 2 });
      s += S.t(lx, y + 5, ad, on ? { c: 'b', renk: 'accent' } : {});
    });
    const lx0 = S.dar ? 14 : 450, ly = S.dar ? 292 : 78;
    s += S.t(lx0, ly, 'Neyi temsil eder', { c: 'b' });
    [['basic', 'Beyin'], ['clin', 'Çekirdek / kan'], ['ok', 'Miyokard'], ['warn', 'Ortalama vücut']].forEach(([c, ad], k) => {
      s += S.daire(lx0 + 6, ly + 24 + k * 24, 6, { dolgu: c, renk: 'paper' }) + S.t(lx0 + 20, ly + 29 + k * 24, ad);
    });
    return s;
  }
  VIZ.kl04b_isi = (el) => SEKIL.sahne(el, {
    baslik: 'Sıcaklık ölçüm yeri seçin', vb: [640, 320], vbDar: [380, 400],
    secenek: { id: 's', ad: 'Ölçüm yeri', liste: ISI.map(([d, ad]) => ({ d, ad })) },
    ciz: isiCiz,
    metin: (p) => ISI.find((z) => z[0] === p.s)[5]
  });

  /* ---------- 5) TEE probu ---------- */
  VIZ.kl04b_prob = (el) => SEKIL.cizim(el, {
    baslik: 'TEE probunun distal ucu', giris: 'Bir numaraya ya da ada dokunun. [[K7 s. 830]]',
    gorunumler: [{ ad: 'Yandan', resim: 'img/klinik/04b-tee.webp', en: 1024, boy: 342, noktalar: [
      { x: 300, y: 250, ad: 'Gövde (döndürme)', metin: 'Prob gövdesi saat yönünde ya da tersine döndürülerek yapıların görünümü en iyi hâle getirilir. [[K7 s. 830]]' },
      { x: 790, y: 172, ad: 'Bükülebilen kısım', metin: 'Uç öne/yukarı (antefleksiyon) ya da geriye (retrofleksiyon) eğildiğinde aynı konumdan farklı görüntüler alınır. [[K7 s. 830]]' },
      { x: 935, y: 90, ad: 'Transdüser yüzü (çok düzlemli)', metin: 'Demet açısı 0° ile 180° arasında değiştirilir; kitabın şeklinde açı her görüntünün sol üst köşesinde gösterilir. [[K7 s. 830]]' },
      { x: 120, y: 252, ad: 'Özofagustaki konum', metin: 'Prob üst özofagus, orta özofagus ve transgastrik konumlara ilerletilip transvers, sagittal ve aradaki düzlemlerde görüntü alınır. [[K7 s. 827]]' }
    ] }]
  });

  /* ---------- 6) düzey ve açıya göre kesit ---------- */
  const KES_D = { ue: ['Üst özofagus', 50], ume: ['Orta özofagus (üst)', 110], lme: ['Orta özofagus (alt)', 138], tg: ['Transgastrik', 250], dtg: ['Derin transgastrik', 276] };
  const AYRI = ['Kitap bu açı için ayrı', 'kesit vermez'];
  function kesitBul(d, a) {
    if (d === 'ue') return { ad: ['Arkus ve inen aort'], m: 'Üst özofagustan arkus ve inen aort uzun ve kısa eksende görülür; hava yolu yapıları arkusun tamamının görülmesini engeller. [[K7 s. 838–839]]' };
    if (d === 'dtg') return { ad: ['Aort kapağına Doppler'], m: 'Aort kapağından geçen Doppler akımı derin transgastrik görüntüden yukarı bakılarak ölçülmelidir; kitaptaki örnekte ağır aort darlığında tepe hız 409 cm/s, gradiyent 66,9 mmHg’dir. [[K7 s. 831]][[K7 s. 833]]' };
    if (d === 'tg') {
      const m = 'Alt özofagus/transgastrik düzeyden sol ventriküle papiller kaslar hizasında yukarı bakılır; bu kısa eksen görüntüsü üç koroner arterin alanını birlikte içerir. [[K7 s. 831]][[K7 s. 836]]';
      return a <= 20 ? { ad: ['Papiller kas kısa ekseni'], m } : { ad: ['İki boşluk uzun eksen'], m: 'Transgastrik düzeyden papiller kas kısa ekseninin yanı sıra iki boşluk uzun eksen ve derin transgastrik görüntü alınır. [[K7 s. 829]]' };
    }
    if (d === 'ume') {
      if (a >= 40 && a <= 60) return { ad: ['Aort kapağı kısa ekseni'], m: 'Bu aralıkta aort kapağının üç yaprakçığı genellikle birlikte görülür. [[K7 s. 831–832]]' };
      if (a >= 110 && a <= 130) return { ad: ['Aort kapağı uzun ekseni', '/ çıkan aort'], m: 'Sol ventrikül çıkış yolu, aort kapağı ve çıkan aort açıkça görülür; çıkan aort aort kapağı düzeyinde antefleksiyonla izlenir. [[K7 s. 832]][[K7 s. 839]]' };
      return { ad: AYRI, m: 'Bu düzeyden aort kapağının kısa ve uzun ekseni, çıkan aortun uzun ekseni ve bikaval görüntü alınır; kitap açı aralığını aort kapağı için 40–60° ve 110–130° olarak verir. [[K7 s. 828]][[K7 s. 831]]' };
    }
    if (a === 0) return { ad: ['Dört boşluk'], m: 'Sağ ve sol atriyum ile ventriküller birlikte görülür; izlem için en sık kullanılan iki görüntüden biridir. Mitral kapağın 0° kesiti de buradan alınır. [[K7 s. 827]][[K7 s. 830]][[K7 s. 835]]' };
    if (a >= 55 && a <= 65) return { ad: ['Mitral komissüral'], m: 'Yaklaşık 60°’deki komissüral görüntü mitral kapağın birçok segmentini kestiği için özellikle yararlıdır. [[K7 s. 831]]' };
    const mit = 'Mitral kapak aygıtı orta özofagustan 0–180° arasında renkli ve renksiz incelenir; kitabın örnek kesitleri 0°, 71° ve 142°’dir. [[K7 s. 831]][[K7 s. 835]]';
    if (a >= 70 && a <= 75) return { ad: ['Mitral kapak', '(örnek kesit 71°)'], m: mit };
    if (a >= 140 && a <= 145) return { ad: ['Mitral kapak', '(örnek kesit 142°)'], m: mit };
    return { ad: AYRI, m: 'Bu düzeyden dört boşluk, iki boşluk, mitral komissüral, sol ventrikül uzun ekseni ve koroner sinüs görüntüleri alınır; mitral kapak 0–180° boyunca taranır. [[K7 s. 829]][[K7 s. 831]]' };
  }
  function kesitCiz(S, t, p) {
    const [dad, ty] = KES_D[p.d], k = kesitBul(p.d, p.a), dar = S.dar;
    let s = `<g transform="translate(20,0)">`;
    s += S.cizgi([[175, 95], [175, 48], [215, 32], [250, 45]], { renk: 'basic', w: 10, soluk: true }) + S.t(214, 22, 'Çıkan aort', { a: 'middle', c: 'k' });
    s += S.kutu(52, 16, 16, 236, { r: 8, dolgu: 'paper', renk: 'muted' }) + S.t(44, 190, 'Özofagus', { a: 'end', c: 'k m' });
    s += S.kutu(95, 95, 150, 55, { dolgu: 'basic-soft', renk: 'basic', yazi: 'Atriyumlar' });
    s += S.kutu(95, 155, 150, 78, { dolgu: 'clin-soft', renk: 'clin', yazi: 'Ventriküller' });
    s += S.kutu(30, 244, 110, 46, { r: 18, dolgu: 'paper', renk: 'muted' }) + S.t(96, 272, 'Mide', { c: 'k m' });
    s += `<path d="M68 ${ty}L270 ${ty - 38}L270 ${ty + 38}Z" style="fill:var(--accent);opacity:.16;stroke:var(--accent);stroke-width:1.5"/>`;
    s += S.daire(60, ty, 8, { dolgu: 'accent', renk: 'paper', w: 2 });
    s += '</g>';
    const gx = dar ? 190 : 508, gy = dar ? 392 : 230, r = dar ? 54 : 62;
    const pts = []; for (let i = 0; i <= 36; i++) { const an = PI * i / 36; pts.push([gx - r * Math.cos(an), gy - r * Math.sin(an)]); }
    s += S.cizgi(pts, { renk: 'muted', w: 2 });
    const an = p.a * PI / 180;
    s += S.cizgi([[gx, gy], [gx - (r - 4) * Math.cos(an), gy - (r - 4) * Math.sin(an)]], { renk: 'accent', w: 4 }) + S.daire(gx, gy, 5, { dolgu: 'accent', renk: 'paper' });
    s += S.t(gx - r, gy + 20, '0°', { a: 'middle', c: 'k m' }) + S.t(gx + r, gy + 20, '180°', { a: 'middle', c: 'k m' }) + S.t(gx, gy - r - 8, '90°', { a: 'middle', c: 'k m' });
    const satir = ['Düzey: ' + dad, 'Açı: ' + p.a + '°', 'Kesit:'].concat(k.ad.map((z) => '  ' + z));
    const bw = dar ? 360 : 236, bx = dar ? 10 : 390, by = dar ? 424 : 14, bh = 18 * satir.length + 18;
    s += S.kutu(bx, by, bw, bh, { dolgu: 'paper', renk: 'line' });
    satir.forEach((l, i) => { s += S.t(bx + 12, by + 25 + 18 * i, l, i === 1 || i > 2 ? { c: 'b', renk: i > 2 ? 'accent' : undefined } : {}); });
    return s;
  }
  VIZ.kl04b_kesit = (el) => SEKIL.sahne(el, {
    baslik: 'Düzey ve açıya göre kesit', vb: [640, 340], vbDar: [380, 520],
    secenek: { id: 'd', ad: 'Prob düzeyi', liste: [['ue', 'Üst özofagus'], ['ume', 'Orta özofagus (üst)'], ['lme', 'Orta özofagus (alt)'], ['tg', 'Transgastrik'], ['dtg', 'Derin transgastrik']].map(([d, ad]) => ({ d, ad })) },
    param: [{ id: 'a', ad: 'Demet açısı', min: 0, max: 180, adim: 5, deger: 0, birim: '°' }],
    ciz: kesitCiz,
    metin: (p) => kesitBul(p.d, p.a).m
  });

  /* ---------- 7) mitral kapak ---------- */
  const MIT = {
    iki: 'Arka yaprakçığın P1, P2 ve P3 adlı üç segmenti vardır. [[K7 s. 834]] Ön yaprakçık genellikle A1 ve A2 bölgelerine ayrılır. [[K7 s. 834]] Mitral kapak aort kapağı ve sol sirkumfleks koroner arterle anatomik komşuluk içindedir. [[K7 s. 834]]',
    uc: 'Arka yaprakçığın P1, P2 ve P3 adlı üç segmenti vardır. [[K7 s. 834]] Bazı sınıflamalarda ön yaprakçık, karşısındaki arka bölgelere uyan A1, A2 ve A3 alanlarına ayrılır. [[K7 s. 834]] Mitral kapak aort kapağı ve sol sirkumfleks koroner arterle anatomik komşuluk içindedir. [[K7 s. 834]]',
    kom: 'Yaklaşık 60°’deki komissüral görüntü mitral kapağın birçok segmentini kestiği için özellikle yararlıdır; TEE mitral tamirini yönlendirir ve tamamlanıp tamamlanmadığını değerlendirir. [[K7 s. 831]]'
  };
  function mitCiz(S, t, p) {
    const dar = S.dar, cx = S.w / 2, cy = dar ? 190 : 162, rx = dar ? 125 : 175, ry = dar ? 62 : 88, kom = p.s === 'kom';
    const yE = (x, sg) => cy + sg * ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2));
    const band = (x1, x2, sg, o) => { const q = [[x1, cy]]; for (let k = 0; k <= 8; k++) { const x = x1 + (x2 - x1) * k / 8; q.push([x, yE(x, sg)]); } q.push([x2, cy]); return S.cizgi(q, o); };
    const xp = [cx - rx, cx - rx / 3, cx + rx / 3, cx + rx], xa = p.s === 'iki' ? [cx - rx, cx, cx + rx] : xp;
    let s = '';
    for (let i = 0; i < 3; i++) {
      s += band(xp[i], xp[i + 1], 1, { dolgu: kom ? 'accent-soft' : 'clin-soft', renk: 'clin', w: 2 });
      s += S.t((xp[i] + xp[i + 1]) / 2, cy + ry * 0.5, 'P' + (i + 1), { a: 'middle', c: 'b' });
    }
    for (let i = 0; i < xa.length - 1; i++) {
      s += band(xa[i], xa[i + 1], -1, { dolgu: kom ? 'accent-soft' : 'basic-soft', renk: 'basic', w: 2 });
      s += S.t((xa[i] + xa[i + 1]) / 2, cy - ry * 0.45, 'A' + (i + 1), { a: 'middle', c: 'b' });
    }
    s += S.cizgi([[cx - rx, cy], [cx + rx, cy]], { renk: 'ink', w: 2.5 });
    if (!dar) s += S.t(cx, cy - 10, 'ön yaprakçık', { a: 'middle', c: 'k m' }) + S.t(cx, cy + 22, 'arka yaprakçık', { a: 'middle', c: 'k m' }) + S.t(cx + rx + 8, cy + 4, 'kapanma hattı', { c: 'k m' });
    const ay = cy - ry - 16;
    s += S.daire(cx, ay, 13, { dolgu: 'paper', renk: 'ink' }) + S.cizgi([[cx, ay], [cx, ay - 12]], { w: 1.5 }) + S.cizgi([[cx, ay], [cx - 10, ay + 6]], { w: 1.5 }) + S.cizgi([[cx, ay], [cx + 10, ay + 6]], { w: 1.5 });
    s += S.t(cx, ay - 22, 'Aort kapağı', { a: 'middle', c: 'b' });
    const sc = []; for (let k = 0; k <= 10; k++) { const f = -0.35 + 1.55 * k / 10; sc.push([cx - 1.1 * rx * Math.cos(f), cy + 1.12 * ry * Math.sin(f)]); }
    s += S.cizgi(sc, { renk: 'crit', w: 3 });
    s += dar ? S.t(8, cy + ry + 40, 'Sol sirkumfleks arter', { c: 'b k', renk: 'crit' }) : S.t(sc[5][0] - 12, sc[5][1] + 6, 'Sol sirkumfleks arter', { a: 'end', c: 'b k', renk: 'crit' });
    if (kom) s += S.cizgi([[cx - rx - 8, cy + ry * 0.12], [cx + rx + 8, cy - ry * 0.12]], { renk: 'accent', w: 3, kesik: true }) + S.t(cx, cy + ry + 26, '~60° kesit düzlemi (şematik)', { a: 'middle', c: 'b', renk: 'accent' });
    return s;
  }
  VIZ.kl04b_mitral = (el) => SEKIL.sahne(el, {
    baslik: 'Mitral kapak bölgeleri', vb: [640, 320], vbDar: [380, 310],
    secenek: { id: 's', ad: 'Sınıflama', liste: [{ d: 'iki', ad: 'Ön yaprakçık: A1–A2' }, { d: 'uc', ad: 'Ön yaprakçık: A1–A2–A3' }, { d: 'kom', ad: '~60° komissüral kesit' }] },
    ciz: mitCiz, metin: (p) => MIT[p.s]
  });

  /* ---------- 8) duvar hareketi ---------- */
  const DW_AD = ['Ön', 'Ön-lateral', 'Alt-lateral', 'Alt', 'Alt-septal', 'Ön-septal'];
  const DW_KOR = ['basic', 'warn', 'warn', 'ok', 'ok', 'basic'];
  const DW_EK = ' Bölgesel bozukluk iskemide çoğu zaman EKG değişikliğinden önce görülür. [[K7 s. 835]]';
  const DW_M = {
    n: 'Normal segment sistolde içe doğru hareket edip kalınlaşır; sınıflama diyastol sonu ile sistol sonu konum karşılaştırılarak yapılır. [[K7 s. 835–836]]',
    hipo: 'Hipokinezide duvar hareketi azalmıştır. [[K7 s. 835]]' + DW_EK,
    aki: 'Akinezide duvar hareketi yoktur. [[K7 s. 835]]' + DW_EK,
    dis: 'Diskinezide duvar paradoks hareket eder. [[K7 s. 835]]' + DW_EK,
    kor: 'Sol ventrikülü sol ön inen, sol sirkumfleks ve sağ koroner arter besler; orta papiller kas düzeyindeki kısa eksen üçünün alanını birlikte içerir. Klasik sirkumfleks alanı sağ koroner ya da sol ön inen arterden de beslenebilir. [[K7 s. 836]]'
  };
  function sektor(S, cx, cy, ri, ro, a0, a1, o) {
    const q = [];
    for (let k = 0; k <= 6; k++) { const a = a0 + (a1 - a0) * k / 6; q.push([cx + ro * Math.cos(a), cy + ro * Math.sin(a)]); }
    for (let k = 6; k >= 0; k--) { const a = a0 + (a1 - a0) * k / 6; q.push([cx + ri * Math.cos(a), cy + ri * Math.sin(a)]); }
    q.push(q[0]);
    return S.cizgi(q, o);
  }
  function duvarCiz(S, t, p) {
    const dar = S.dar, cx = dar ? 190 : 215, cy = dar ? 100 : 160, Ri = dar ? 46 : 58, Ro = dar ? 78 : 96, kor = p.h === 'kor';
    const u = RM ? 0.4 : (t % 2) / 2, sm = (x) => (1 - Math.cos(PI * x)) / 2;
    const c = kor ? 0 : (u < 0.4 ? sm(u / 0.4) : 1 - sm((u - 0.4) / 0.6));
    let s = '';
    for (let k = 0; k < 6; k++) {
      const ac = (-90 + 60 * k) * PI / 180, a0 = ac - 27 * PI / 180, a1 = ac + 27 * PI / 180;
      const m = k === 0 ? { n: 1, hipo: 0.5, aki: 0, dis: -1, kor: 1 }[p.h] : 1;
      const ri = Ri * (1 - 0.2 * c * m), ro = Ro * (1 - 0.07 * c * m);
      const o = kor ? { dolgu: DW_KOR[k] + '-soft', renk: DW_KOR[k], w: 2 } : { dolgu: 'clin-soft', renk: k === 0 ? 'crit' : 'clin', w: k === 0 ? 3.5 : 2 };
      s += sektor(S, cx, cy, ri, ro, a0, a1, o);
      if (!dar) {
        const R = Ro + 12, lx = cx + R * Math.cos(ac), ly = cy + R * Math.sin(ac), co = Math.cos(ac);
        s += S.t(lx, ly + (Math.sin(ac) < -0.5 ? -4 : Math.sin(ac) > 0.5 ? 14 : 5), DW_AD[k], { a: co > 0.1 ? 'start' : co < -0.1 ? 'end' : 'middle', c: 'k' });
      }
    }
    const kont = []; for (let k = 0; k <= 48; k++) kont.push([cx + Ri * Math.cos(2 * PI * k / 48), cy + Ri * Math.sin(2 * PI * k / 48)]);
    if (!kor) s += S.cizgi(kont, { renk: 'muted', w: 2, kesik: true });
    const lx = dar ? 20 : 450, ly = dar ? 212 : 100, sat = 24;
    const satirlar = kor ? [['basic', 'Sol ön inen (ön, ön-septal)'], ['warn', 'Sirkumfleks (ön-lat., alt-lat.)'], ['ok', 'Sağ koroner (alt, alt-septal)']]
      : [[null, 'Kesik çizgi: diyastol sonu'], ['clin', 'Dolu kontur: anlık konum'], ['crit', 'Kırmızı kenar: etkilenen segment']];
    satirlar.forEach(([cc, ad], k) => {
      const yy = ly + k * sat;
      s += cc === null ? S.cizgi([[lx, yy], [lx + 22, yy]], { renk: 'muted', w: 2, kesik: true }) : S.kutu(lx, yy - 8, 22, 16, { r: 3, dolgu: kor ? cc + '-soft' : 'clin-soft', renk: cc, w: cc === 'crit' ? 3 : 1.6 });
      s += S.t(lx + 30, yy + 5, ad);
    });
    return s;
  }
  VIZ.kl04b_duvar = (el) => SEKIL.sahne(el, {
    baslik: 'Duvar hareketi ve koroner alanlar', vb: [640, 320], vbDar: [380, 300], hareket: true, sure: 2,
    secenek: { id: 'h', ad: 'Hareket tipi', liste: [['n', 'Normal'], ['hipo', 'Hipokinezi'], ['aki', 'Akinezi'], ['dis', 'Diskinezi'], ['kor', 'Koroner alanlar']].map(([d, ad]) => ({ d, ad })) },
    ciz: duvarCiz, metin: (p) => DW_M[p.h]
  });

  /* ---------- 9) aort ve kalan hava ---------- */
  const AO = [
    ['Çıkan aort', 'Çıkan aort orta özofagusun üst kısmında, aort kapağı düzeyinde antefleksiyonla 110–130° görüntüde görülür; diseksiyonun çıkan aorttaki uzanımı doğru belirlenir. [[K7 s. 838–839]]'],
    ['Arkus: kör nokta', 'Hava yolu yapıları arkusun tamamının TEE ile görülmesini engeller. [[K7 s. 838]]'],
    ['İnen aort', 'Arkus ve inen aort üst özofagustan uzun ve kısa eksende izlenir; üst, orta ve alt özofagus görüntüleri diseksiyon, anevrizma ve ateroma tanısında değerlidir. [[K7 s. 838–839]]'],
    ['Ateroma → epiaortik tarama', 'Çıkan aortta lümene çıkıntı yapan ateroma postoperatif inme riskini artırır; ateromsuz kanülasyon yeri için epiaortik tarama yapılabilir ya da kanülasyon yeri değiştirilebilir. [[K7 s. 838–839]]'],
    ['Kalan hava', 'Tüm açık kalp işlemlerinde kalbe hava girer ve en iyi hava çıkarma manevralarından sonra bile sol ventrikül apeksinde kalabilir; TEE kalan miktarı göstererek ek cerrahi manevra kararına yardım eder. [[K7 s. 839]]']
  ];
  const ASC = [[90, 232], [90, 120], [100, 70], [130, 48]], ARC = [[130, 48], [150, 40], [210, 45], [245, 80]], DSC = [[245, 80], [250, 140], [250, 290]];
  function aortOrtak(S, i) {
    let s = `<g transform="translate(${S.dar ? 14 : 130},0)">`;
    s += S.cizgi([[190, 10], [190, 300]], { renk: 'muted', w: 1.5, kesik: true }) + S.t(196, 20, 'Özofagus', { c: 'k m' });
    s += S.kutu(40, 230, 100, 60, { r: 30, dolgu: 'clin-soft', renk: 'clin' }) + S.t(90, 258, 'Sol ventrikül', { a: 'middle', c: 'k' });
    const vessel = (pts, on, col) => S.cizgi(pts, { renk: on ? col : 'basic', w: 16, soluk: !on });
    s += vessel(ASC, i === 0, 'accent') + vessel(ARC, false) + vessel(DSC, i === 2, 'accent');
    if (i === 1) s += S.cizgi([[150, 40], [210, 45], [245, 80]], { renk: 'warn', w: 16, kesik: true });
    s += S.kutu(110, 58, 130, 28, { yazi: 'Trakea / ana bronş', dolgu: 'chip', renk: 'muted', yc: 'b m' });
    if (i === 0) s += S.t(76, 150, 'Çıkan aort', { a: 'end', c: 'b', renk: 'accent' });
    if (i === 1) s += S.t(175, 108, 'hava yolu gölgesi', { a: 'middle', c: 'b', renk: 'warn' });
    if (i === 2) s += S.t(262, 200, 'İnen aort', { c: 'b', renk: 'accent' });
    if (i === 3) {
      s += S.cizgi([[98, 132], [98, 160], [89, 146]], { renk: 'crit', dolgu: 'crit', w: 1.5 }) + S.t(76, 150, 'Ateroma', { a: 'end', c: 'b', renk: 'crit' });
      s += S.kutu(112, 140, 118, 46, { yazi: ['Epiaortik', 'tarama'], dolgu: 'clin-soft', renk: 'clin' }) + S.ok([[112, 160], [102, 150]], { renk: 'clin' });
      s += S.ok([[135, 28], [205, 28]], { renk: 'accent', w: 3 }) + S.t(170, 14, 'kanül yeri değişir', { a: 'middle', c: 'b', renk: 'accent' });
    }
    if (i === 4) {
      [[70, 276], [92, 270], [112, 278], [84, 282]].forEach(([x, y]) => { s += S.daire(x, y, 4.5, { dolgu: 'paper', renk: 'muted' }); });
      s += S.ok([[90, 226], [90, 152]], { renk: 'crit', w: 2.5 }) + S.t(112, 190, ['beyin /', 'koroner emboli'], { c: 'b', renk: 'crit' }) + S.t(90, 308, 'apeks', { a: 'middle', c: 'k m' });
    }
    return s + '</g>';
  }
  VIZ.kl04b_aort = (el) => SEKIL.adim(el, {
    baslik: 'TEE ile aort ve kalan hava', vb: [640, 320], vbDar: [380, 320], oto: false,
    adimlar: AO.map(([ad, metin]) => ({ ad, metin })),
    ortak: (S, i) => aortOrtak(S, i)
  });

  /* ---------- 10) EEG ---------- */
  const EEG_AD = ['Başlangıç', 'Yavaşlama', 'Baskılanma–boşalma', 'İzoelektrik'];
  const EEG_M = [
    'Bilgisayarla işlenmiş EEG kalp cerrahisinde anestezi derinliğini değerlendirmek için kullanılabilir. [[K7 s. 839]]',
    'Hipotermi ilerledikçe ya da anestezi derinleştikçe EEG önce yavaşlar. [[K7 s. 839–840]]',
    'Ardından baskılanma–boşalma (burst suppression) örüntüsü görülür. [[K7 s. 840]]',
    'En sonunda kayıt izoelektrik olur; dolaşım durmasından önce ilaçla sağlanan tam elektriksel sessizlik, beyin korunması umuduyla bu biçimde doğrulanır. [[K7 s. 839–840]]'
  ];
  const EEG_EK = ' Silindirli pompa, hortumun sıkışmasındaki piezoelektrik etkiyle ham EEG’de artefakt yapabilir; bilgisayarlı işleme bunu genellikle ayırt eder. [[K7 s. 840]]';
  function eegY(k, s) {
    if (k === 0) return 9 * (Math.sin(s * 0.9) + 0.6 * Math.sin(s * 1.9 + 1));
    if (k === 1) return 22 * (Math.sin(s * 0.22) + 0.5 * Math.sin(s * 0.51 + 2));
    if (k === 2) { const ph = (((s % 170) + 170) % 170) / 170, env = ph < 0.38 ? Math.sin(PI * ph / 0.38) : 0; return 30 * env * (Math.sin(s * 0.8) + 0.5 * Math.sin(s * 1.7)) + 0.6 * Math.sin(s * 0.5); }
    return 0.4 * Math.sin(s * 0.3);
  }
  function eegCiz(S, t, p) {
    const W = S.w, dar = S.dar, cy = dar ? 130 : 112, off = RM ? 0 : t * 50, k = p.k;
    let s = S.t(16, 22, 'Düzey: ' + EEG_AD[k], { c: 'b' });
    s += S.cizgi([[16, cy], [W - 16, cy]], { renk: 'line', w: 1, kesik: true });
    const q = []; for (let x = 16; x <= W - 16; x += 2) q.push([x, cy - eegY(k, x + off)]);
    s += S.cizgi(q, { renk: 'accent', w: 2.2 });
    if (p.p !== 'yok') {
      for (let m = Math.ceil((16 + off) / 90); m * 90 - off <= W - 16; m++) {
        const x = m * 90 - off, yb = cy - eegY(k, m * 90);
        s += S.cizgi([[x - 3, yb], [x, yb - 44], [x + 3, yb + 16]], { renk: 'warn', w: 2.5, soluk: p.p === 'isl' });
      }
      s += p.p === 'ham' ? S.t(dar ? 16 : W - 16, dar ? 42 : 22, 'silindirli pompa artefaktı', { a: dar ? 'start' : 'end', c: 'k', renk: 'warn' })
        : S.rozet(W - 64, dar ? 46 : 22, 'ayıklandı', { dolgu: 'ok-soft', renk: 'ok' });
    }
    return s + S.t(16, dar ? 296 : 222, dar ? ['Baypasa bağlı inmelerin çoğu', 'EEG değişikliğiyle haber vermez'] : 'Baypasa bağlı inmelerin çoğu EEG değişikliğiyle haber vermez', { c: 'b', renk: 'crit' });
  }
  VIZ.kl04b_eeg = (el) => SEKIL.sahne(el, {
    baslik: 'Soğuma ve derinleşme ile EEG', vb: [640, 260], vbDar: [380, 330], hareket: true,
    secenek: { id: 'p', ad: 'Pompa artefaktı', liste: [{ d: 'yok', ad: 'Pompa artefaktı kapalı' }, { d: 'ham', ad: 'Ham EEG + pompa' }, { d: 'isl', ad: 'İşlenmiş EEG + pompa' }] },
    param: [{ id: 'k', ad: 'Soğuma / anestezi derinliği (0 başlangıç, 3 izoelektrik)', min: 0, max: 3, adim: 1, deger: 0 }],
    ciz: eegCiz,
    metin: (p) => EEG_M[p.k] + (p.p === 'yok' ? '' : EEG_EK) + ' Baypasa bağlı inmelerin çoğu EEG değişikliğiyle haber vermez. [[K7 s. 839]]'
  });
})();
