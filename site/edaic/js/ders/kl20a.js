(function () {
  'use strict';
  const VIZ = window.VIZ;

  function blok(S, x, y, w, baslik, satirlar, o = {}) {
    const h = 32 + 19 * satirlar.length;
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'clin-soft', renk: o.renk || 'clin' });
    s += S.t(x + 12, y + 22, baslik, { c: 'b', renk: o.baslikRenk || o.renk });
    satirlar.forEach((l, j) => { s += S.t(x + 12, y + 45 + 19 * j, l); });
    return { s, h };
  }

  /* ---------- 1) Perioperatif ilac karari ---------- */
  const ILAC = {
    bb: {
      ad: 'β-blokerler', renk: 'ok', dolgu: 'ok-soft', rozet: 'Perioperatif devam et',
      baslik: 'Kronik β-bloker tedavisi',
      satir: ['Kesilmesi hipertansiyon, taşikardi ve', 'miyokard hasarına yol açabilir.', 'Perioperatif dönemde sürdürülür.'],
      satirDar: ['Kesilmesi hipertansiyon, taşikardi', 've miyokard hasarı yapabilir.', 'Perioperatif dönemde sürdürülür.'],
      cizgi: [0, 3],
      metin: 'Kronik olarak kullanılan β-blokerlere, kesilmeye bağlı hipertansiyon, taşikardi ve miyokard hasarını önlemek için perioperatif dönemde devam edilmelidir. [[K7 s. 1728]]'
    },
    sglt3: {
      ad: 'SGLT-2 (3 gün)', renk: 'warn', dolgu: 'warn-soft', rozet: 'En az 3 gün önce kes',
      baslik: 'Kanagliflozin · Dapagliflozin · Empagliflozin',
      satir: ['Öglisemik diyabetik ketoasidoz riskini', 'azaltmak için ameliyattan ≥3 gün önce kesilir.', 'Oral alım normale dönünce yeniden başlanır.'],
      satirDar: ['Kanagliflozin, dapagliflozin,', 'empagliflozin ≥3 gün önce kesilir.', 'Oral alım dönünce yeniden başlanır.'],
      cizgi: [1, 2],
      metin: 'Kanagliflozin, dapagliflozin veya empagliflozin kullanan tip 2 diyabetli hastalara, postoperatif öglisemik diyabetik ketoasidoz riskini en aza indirmek için ilacı planlanan ameliyattan en az 3 gün önce kesmeleri söylenir. [[K7 s. 1728]]'
    },
    sglt4: {
      ad: 'Ertugliflozin (4 gün)', renk: 'warn', dolgu: 'warn-soft', rozet: 'En az 4 gün önce kes',
      baslik: 'Ertugliflozin (SGLT-2 inhibitörü)',
      satir: ['Planlanan ameliyattan ≥4 gün önce kesilir.', 'Normal oral alım başlayana dek', 'kan glukozu yakından izlenir ve yönetilir.'],
      satirDar: ['Planlanan ameliyattan ≥4 gün önce', 'kesilir; normal oral alım dönene dek', 'kan glukozu izlenir ve yönetilir.'],
      cizgi: [0, 2],
      metin: 'Ertugliflozin planlanan cerrahiden en az 4 gün önce kesilmelidir; normal oral alım yeniden başlayana kadar kan glukozu uygun biçimde izlenip yönetilir ve ardından ilaca yeniden başlanabilir. [[K7 s. 1728]]'
    },
    stent: {
      ad: 'Stent / antiplatelet', renk: 'crit', dolgu: 'crit-soft', rozet: 'Tek başına kesme!',
      baslik: 'Kardiyak stent ve antiplatelet / antikoagülan',
      satir: ['Cerrah, kardiyolog ve anesteziyolog arasında', 'yakın koordinasyon ve kılavuz uyumu gerekir.', 'Birincil hekimlere danışmadan asla kesilmez.'],
      satirDar: ['Cerrah, kardiyolog ve anesteziyolog', 'koordinasyonu gerekir. Birincil hekime', 'danışmadan asla kesilmez.'],
      cizgi: [0, 3],
      metin: 'Antiplatelet tedavi gerektiren kardiyak stenti olan hastaların yönetimi cerrah, kardiyolog ve anesteziyolog arasında yakın koordinasyonla yürütülmeli; birincil hekimlerle görüşülmeden antiplatelet veya antikoagülan tedavi hiçbir zaman kesilmemelidir. [[K7 s. 1728]]'
    }
  };
  function ilacCiz(S, t, p) {
    const W = S.w, dar = S.dar, d = ILAC[p.ilac];
    const xN = dar ? [46, 134, 240, 332] : [76, 210, 396, 560];
    const yL = dar ? 50 : 58;
    const etiket = ['-4 gün', '-3 gün', 'Ameliyat', 'Oral alım'];
    let s = S.cizgi([[xN[0], yL], [xN[3], yL]], { renk: 'line', w: 4 });
    const [a, b] = d.cizgi;
    s += S.cizgi([[xN[a], yL], [xN[b], yL]], { renk: d.renk, w: 6, kesik: p.ilac === 'sglt3' || p.ilac === 'sglt4' });
    xN.forEach((x, idx) => {
      const ak = idx >= a && idx <= b;
      s += S.daire(x, yL, ak ? 8 : 6, { dolgu: ak ? d.renk : 'paper', renk: ak ? d.renk : 'muted', w: 2 });
      s += S.t(x, yL - 16, etiket[idx], { a: 'middle', c: idx === 2 ? 'b k' : 'k m', renk: idx === 2 ? 'accent' : undefined });
    });
    if (p.ilac === 'sglt3' || p.ilac === 'sglt4') {
      s += S.cizgi([[xN[2], yL], [xN[3], yL]], { renk: 'clin', w: 3, kesik: true });
      s += S.t((xN[2] + xN[3]) / 2, yL + 20, 'glukoz izlemi', { a: 'middle', c: 'k', renk: 'clin' });
    }
    const ky = dar ? 96 : 102, kh = dar ? 196 : 146;
    s += S.kutu(14, ky, W - 28, kh, { dolgu: d.dolgu, renk: d.renk });
    s += S.t(28, ky + 26, d.baslik, { c: 'b', renk: d.renk });
    (dar ? d.satirDar : d.satir).forEach((l, j) => { s += S.t(28, ky + 54 + 21 * j, l); });
    s += S.rozet(W / 2, ky + kh - 24, d.rozet, { dolgu: 'paper', renk: d.renk, yazi: d.renk });
    return s;
  }
  VIZ.kl20a_ilac = (el) => SEKIL.sahne(el, {
    baslik: 'Geriatrik hastada perioperatif ilaç yönetimi', vb: [640, 266], vbDar: [380, 310],
    secenek: { id: 'ilac', ad: 'İlaç grubu', liste: Object.keys(ILAC).map((d) => ({ d, ad: ILAC[d].ad })) },
    ciz: ilacCiz,
    metin: (p) => ILAC[p.ilac].metin
  });

  /* ---------- 2) NSQIP / AGS Preoperatif Degerlendirme ---------- */
  const DEG_AD = ['Hedef / Destek', 'Biliş / Ruh Hali', 'Kırılganlık', 'Test / Beslenme'];
  const DEG_METIN = [
    'NSQIP/AGS kılavuzları bakım ekibinin hastanın tedavi tercihleri, beklentileri ve ileriye yönelik sağlık bakım talimatları ile aile ve sosyal destek sistemini doğrulayıp belgelemesini gerektirir. [[K7 s. 1729]]',
    'Demans veya bilişsel bozukluk öyküsü olmayan hastalarda Mini-Cog (3 sözcük kaydı, 3 dakikalık saat çizimi ve 3 sözcük hatırlama; toplam 0–5 puan, demans için kesim < 3) önerilir; ayrıca depresyon, deliryum riski ve alkol/madde kullanımı taranır. [[K7 s. 1729–1732]]',
    'Kırılganlık fonksiyonel rezerv kaybını yansıtır; Makary ölçütleri küçülme, güçsüzlük, tükenmişlik, düşük fiziksel aktivite ve yavaşlıktan oluşur; her ölçüt 1 puandır ve 0–1 kırılgan değil, 2–3 kırılganlık öncesi, 4–5 kırılgan olarak sınıflanır. [[K7 s. 1730]][[K7 s. 1732–1733]]',
    'Yaş tek başına rutin 12 derivasyonlu EKG gibi bir test dizisini zorunlu kılmaz; ancak NSQIP/AGS tüm geriatrik cerrahi hastalarda hemoglobin, böbrek işlev testleri ve serum albümini belirlenmesini önerir. [[K7 s. 1734–1736]]'
  ];
  function degKutular(S, ak) {
    let s = '';
    const w = S.dar ? 164 : 144;
    DEG_AD.forEach((ad, k) => {
      const on = k === ak;
      const x = S.dar ? 10 + (k % 2) * 176 : 10 + k * 158, y = S.dar ? 8 + Math.floor(k / 2) * 46 : 12;
      s += S.kutu(x, y, w, 36, { yazi: ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.6 });
      if (!S.dar && k < 3) s += S.ok([[x + w + 1, y + 18], [x + 13 + w, y + 18]], { renk: 'muted' });
    });
    return s;
  }
  function degDetay(S, i) {
    const W = S.w, dar = S.dar, y0 = dar ? 112 : 68, x = 12, w = W - 24;
    if (i === 0) {
      const a = blok(S, x, y0, dar ? w : (w - 14) / 2, 'Tedavi tercihleri ve hedefler', ['İleriye yönelik bakım talimatları', 'Olası sonuçlar bağlamında beklentiler', 'Karar verme kapasitesi değerlendirmesi'], { dolgu: 'clin-soft', renk: 'clin' });
      const b = blok(S, dar ? x : x + (w - 14) / 2 + 14, dar ? y0 + a.h + 12 : y0, dar ? w : (w - 14) / 2, 'Sosyal destek ve işlev', ['Aile ve sosyal destek sistemi', 'Fonksiyonel durum ve düşme öyküsü', 'Kardiyak (ACC/AHA) ve pulmoner risk'], { dolgu: 'basic-soft', renk: 'basic' });
      return a.s + b.s;
    }
    if (i === 1) {
      const a = blok(S, x, y0, dar ? w : (w - 14) / 2, 'Mini-Cog (3 basamak)', ['1. Üç sözcüğün kaydedilmesi', '2. Saat çizimi (3 dakika sınırı)', '3. Üç sözcüğün kendiliğinden hatırlanması', 'Toplam 0–5; kesim < 3 (duyarlılık: < 4)'], { dolgu: 'accent-soft', renk: 'accent' });
      const b = blok(S, dar ? x : x + (w - 14) / 2 + 14, dar ? y0 + a.h + 12 : y0, dar ? w : (w - 14) / 2, 'Eşlik eden taramalar', ['Depresyon taraması', 'Postoperatif deliryum risk etkenleri', 'Alkol / madde kullanımı ve polifarmasi'], { dolgu: 'warn-soft', renk: 'warn' });
      return a.s + b.s;
    }
    if (i === 2) {
      const olc = [
        ['1. Küçülme', 'Son 1 yılda ≥10 istemsiz kilo kaybı'],
        ['2. Güçsüzlük', 'Kavrama gücünün azalması'],
        ['3. Tükenmişlik', 'Düşük enerji ve dayanıklılık'],
        ['4. Düşük aktivite', 'Haftalık enerji harcaması düşük'],
        ['5. Yavaşlık', 'Yavaş yürüme']
      ];
      let s = blok(S, x, y0, w, 'Makary kırılganlık ölçütleri (her biri 1 puan)', olc.map(([k, v]) => `${k}: ${v}`), { dolgu: 'warn-soft', renk: 'warn' }).s;
      const ry = y0 + 138;
      s += S.rozet(W / 2, ry + 16, '0–1 değil · 2–3 öncesi · 4–5 kırılgan', { dolgu: 'paper', renk: 'warn', yazi: 'ink', w: dar ? 330 : 380 });
      return s;
    }
    const a = blok(S, x, y0, dar ? w : (w - 14) / 2, 'Tüm hastalar için NSQIP/AGS', ['Hemoglobin (kan kaybı / anemi)', 'Böbrek işlevleri (BUN, kreatinin)', 'Serum albümini (malnütrisyon / majör)'], { dolgu: 'basic-soft', renk: 'basic' });
    const b = blok(S, dar ? x : x + (w - 14) / 2 + 14, dar ? y0 + a.h + 12 : y0, dar ? w : (w - 14) / 2, 'Seçici yaklaşım ve beslenme', ['Yaş tek başına rutin EKG zorunlu kılmaz', 'Ciddi beslenme riskinde erken girişim', 'Ayrıntılı ilaç öyküsü ve polifarmasi'], { dolgu: 'ok-soft', renk: 'ok' });
    return a.s + b.s;
  }
  VIZ.kl20a_deger = (el) => SEKIL.adim(el, {
    baslik: 'NSQIP ve AGS geriatrik preoperatif değerlendirme basamakları', vb: [640, 290], vbDar: [360, 420], oto: false,
    adimlar: DEG_AD.map((ad, i) => ({ ad, metin: DEG_METIN[i], ciz: (S) => degDetay(S, i) })),
    ortak: (S, i) => degKutular(S, i)
  });

  /* ---------- 3) Diyastolik disfonksiyon ve E/E' ---------- */
  function diyCiz(S, t, p) {
    const W = S.w, dar = S.dar;
    const ornek = p.kip === 'ornek';
    const E = ornek ? 90.9 : p.e;
    const Ep = ornek ? 6.95 : p.ep;
    const oran = E / Ep;
    const dur = oran > 15
      ? { ad: 'Yükselmiş LVEDP · Diyastolik disfonksiyon', renk: 'crit', dolgu: 'crit-soft', yorum: 'Sıvı yükü pulmoner konjesyon yapabilir.' }
      : oran < 8
        ? { ad: 'Normal diyastolik işlev (< 8)', renk: 'ok', dolgu: 'ok-soft', yorum: 'Normal diyastolik işlevle uyumlu.' }
        : { ad: 'Ara bölge (8–15)', renk: 'warn', dolgu: 'warn-soft', yorum: 'Kitap bu aralık için eşik vermez.' };

    const lx = 14, lw = dar ? W - 28 : 292;
    let s = '';
    // Ust kutu: PW Doppler E dalgasi (yukari) + A dalgasi
    const pwY = 14, pwH = 114, pwBase = pwY + 94;
    const eH = Math.min(68, (E / 130) * 68);
    s += S.kutu(lx, pwY, lw, pwH, { dolgu: 'paper', renk: 'line' });
    s += S.t(lx + 10, pwY + 18, `PW Doppler · E = ${S.f(E).replace('.', ',')} cm/s`, { c: 'b k', renk: 'basic' });
    s += S.cizgi([[lx + 16, pwBase], [lx + lw - 16, pwBase]], { renk: 'muted', w: 1.4 });
    const eX = lx + lw * 0.35, aX = lx + lw * 0.72;
    s += S.cizgi([[eX - 28, pwBase], [eX, pwBase - eH], [eX + 28, pwBase]], { renk: 'basic', dolgu: 'basic-soft', w: 2.4 });
    s += S.cizgi([[aX - 22, pwBase], [aX, pwBase - 34], [aX + 22, pwBase]], { renk: 'muted', dolgu: 'chip', w: 2 });
    s += S.t(eX, pwBase - eH - 6, 'E', { a: 'middle', c: 'b k', renk: 'basic' });
    s += S.t(aX, pwBase - 40, 'A', { a: 'middle', c: 'k m' });

    // Alt kutu: Doku Doppler E' dalgasi (asagi) + A' dalgasi
    const tdY = 138, tdH = 114, tdBase = tdY + 34;
    const epH = Math.min(62, (Ep / 16) * 62);
    s += S.kutu(lx, tdY, lw, tdH, { dolgu: 'paper', renk: 'line' });
    s += S.t(lx + 10, tdY + 18, `Doku Doppler · E′ = ${S.f(Ep).replace('.', ',')} cm/s`, { c: 'b k', renk: 'accent' });
    s += S.cizgi([[lx + 16, tdBase], [lx + lw - 16, tdBase]], { renk: 'muted', w: 1.4 });
    s += S.cizgi([[eX - 26, tdBase], [eX, tdBase + epH], [eX + 26, tdBase]], { renk: 'accent', dolgu: 'accent-soft', w: 2.4 });
    s += S.cizgi([[aX - 20, tdBase], [aX, tdBase + 28], [aX + 20, tdBase]], { renk: 'muted', dolgu: 'chip', w: 2 });
    s += S.t(eX, tdBase + epH + 14, 'E′', { a: 'middle', c: 'b k', renk: 'accent' });
    s += S.t(aX, tdBase + 42, 'A′', { a: 'middle', c: 'k m' });

    // Sag / alt sonuc paneli
    const rx = dar ? 14 : 322, ry = dar ? 264 : 14, rw = dar ? W - 28 : 304;
    s += S.kutu(rx, ry, rw, 94, { dolgu: dur.dolgu, renk: dur.renk });
    s += S.t(rx + rw / 2, ry + 26, `E / E′ oranı = ${oran.toFixed(1).replace('.', ',')}`, { a: 'middle', c: 'b', renk: dur.renk });
    s += S.rozet(rx + rw / 2, ry + 54, dur.ad, { dolgu: 'paper', renk: dur.renk, yazi: dur.renk, w: rw - 24 });
    s += S.t(rx + rw / 2, ry + 82, dur.yorum, { a: 'middle', c: 'k' });

    const hy = ry + 106;
    const hNot = dar
      ? ['• Küçük hacim artışında büyük LVEDP sıçraması', '• Atriyal katkı kritik (AF/flutter riski ↑)', '• İndüksiyonda abartılı hipotansiyon riski']
      : ['• Küçük hacim artışında büyük LVEDP artışı', '• Ventrikül dolumunda atriyum katkısı kritik', '• Atriyal genişleme → AF / flutter yatkınlığı', '• Perioperatif sıvı yüküne kötü tolerans'];
    s += blok(S, rx, hy, rw, 'Yaşlıda diyastolik sertlik kliniği', hNot, { dolgu: 'clin-soft', renk: 'clin' }).s;
    return s;
  }
  VIZ.kl20a_diyastol = (el) => SEKIL.sahne(el, {
    baslik: 'Ekokardiyografide E/E′ oranı ve diyastolik disfonksiyon', vb: [640, 276], vbDar: [380, 476],
    secenek: { id: 'kip', ad: 'Ölçüm kipi', liste: [{ d: 'ornek', ad: 'Kitap örneği (90,9 / 6,95)' }, { d: 'ozel', ad: 'Kaydırıcılarla dene' }] },
    param: [
      { id: 'e', ad: 'Transmitral E tepe hızı', min: 40, max: 130, adim: 1, deger: 91, birim: 'cm/s' },
      { id: 'ep', ad: 'Mitral anülüs doku Doppler E′ hızı', min: 4, max: 16, adim: 0.5, deger: 7, birim: 'cm/s' }
    ],
    ciz: diyCiz,
    metin: (p) => {
      if (p.kip === 'ornek') return 'Kitabın Şekil 43-2 örneğinde E = 90,9 cm/s ve E′ = 6,95 cm/s (E/E′ ≈ 13,1) verilmiştir; E/E′ > 15 yükselmiş LVEDP ve diyastolik disfonksiyonla, < 8 ise normal diyastolik işlevle uyumludur. [[K7 s. 1736–1737]]';
      const r = p.e / p.ep;
      return r > 15
        ? `E/E′ = ${r.toFixed(1).replace('.', ',')} (> 15): yükselmiş sol ventrikül diyastol sonu basıncı ve diyastolik disfonksiyonla ilişkilidir; perioperatif sıvı yükü pulmoner konjesyona yol açabilir. [[K7 s. 1736–1737]]`
        : r < 8
          ? `E/E′ = ${r.toFixed(1).replace('.', ',')} (< 8): normal diyastolik işlevle uyumludur. [[K7 s. 1736]]`
          : `E/E′ = ${r.toFixed(1).replace('.', ',')} (8–15 ara bölge): eşik değerler olan < 8 (normal) ve > 15 (yükselmiş LVEDP) arasında yer alır. [[K7 s. 1736]]`;
    }
  });

  /* ---------- 4) Kapanma kapasitesi (CC) vs FRC ---------- */
  function solCiz(S, t, p) {
    const W = S.w, dar = S.dar;
    const supin = p.poz === 'supin';
    const esik = supin ? 45 : 65;
    const kapali = p.yas >= esik;
    // Sol panel: Hacim karsilastirmasi (sematik)
    const xL = 14, wL = dar ? W - 28 : 280, yT = 14, hL = 226;
    let s = S.kutu(xL, yT, wL, hL, { dolgu: 'paper', renk: 'line' });
    s += S.t(xL + 12, yT + 22, supin ? 'Supin · FRC daha düşük' : 'Oturur · FRC daha yüksek', { c: 'b', renk: 'basic' });
    const barX = xL + 36, barW = 72, barBot = yT + hL - 22;
    const frcH = supin ? 100 : 132;
    const ccH = frcH + (p.yas - esik) * 1.45;
    const clampedCcH = Math.max(36, Math.min(168, ccH));
    // FRC sutunu
    s += S.kutu(barX, barBot - frcH, barW, frcH, { dolgu: 'basic-soft', renk: 'basic' });
    s += S.t(barX + barW / 2, barBot - frcH / 2 + 5, 'FRC', { a: 'middle', c: 'b', renk: 'basic' });
    // CC sutunu
    const ccX = barX + barW + 28;
    s += S.kutu(ccX, barBot - clampedCcH, barW, clampedCcH, { dolgu: kapali ? 'crit-soft' : 'ok-soft', renk: kapali ? 'crit' : 'ok' });
    s += S.t(ccX + barW / 2, barBot - clampedCcH / 2 + 5, 'CC', { a: 'middle', c: 'b', renk: kapali ? 'crit' : 'ok' });
    // Esik cizgisi
    s += S.cizgi([[barX - 10, barBot - frcH], [ccX + barW + 16, barBot - frcH]], { renk: 'basic', w: 1.8, kesik: true });
    s += S.t(ccX + barW + 20, barBot - frcH + 4, 'FRC sınırı', { c: 'k', renk: 'basic' });

    // Sag / alt panel: Kucuk hava yolu durumu
    const xR = dar ? 14 : 310, yR = dar ? 252 : 14, wR = dar ? W - 28 : 316, hR = dar ? 168 : 226;
    s += S.kutu(xR, yR, wR, hR, { dolgu: kapali ? 'crit-soft' : 'ok-soft', renk: kapali ? 'crit' : 'ok' });
    s += S.t(xR + 14, yR + 24, `${p.yas} yaş · ${supin ? 'Supin' : 'Oturur'} (eşik ${esik} yaş)`, { c: 'b', renk: kapali ? 'crit' : 'ok' });
    // Kucuk hava yolu ve alveol semasi
    const ax = xR + 48, ay = yR + 80;
    const daral = kapali ? 3 : 10;
    s += S.cizgi([[ax, ay - 26], [ax, ay - 6]], { renk: 'ink', w: 3 });
    s += S.cizgi([[ax - daral, ay - 6], [ax - daral, ay + 12]], { renk: kapali ? 'crit' : 'ok', w: 4 });
    s += S.cizgi([[ax + daral, ay - 6], [ax + daral, ay + 12]], { renk: kapali ? 'crit' : 'ok', w: 4 });
    s += S.daire(ax, ay + 28, 18, { dolgu: 'paper', renk: kapali ? 'crit' : 'ok', w: 2 });
    const tx = ax + 38;
    if (kapali) {
      s += S.t(tx, yR + 62, 'CC > FRC: küçük hava yolu kapanır', { c: 'b', renk: 'crit' });
      s += S.t(tx, yR + 86, '• Tidal solunumda erken kapanma', {});
      s += S.t(tx, yR + 108, '• V/Q uyumsuzluğu gelişir', {});
      s += S.t(tx, yR + 130, '• PaO₂ değişen derecede düşer', {});
    } else {
      s += S.t(tx, yR + 66, 'CC ≤ FRC: hava yolları açık kalır', { c: 'b', renk: 'ok' });
      s += S.t(tx, yR + 92, '• Tidal solunumda kapanma yok', {});
      s += S.t(tx, yR + 114, `• Bu pozisyonda eşik ${esik} yaştır`, {});
    }
    s += S.rozet(xR + wR / 2, yR + hR - 22, kapali ? 'Daha uzun preoksijenasyon · ↑FiO₂ · PEEP' : 'Yaşla elastikiyet azalır, RV ve FRC artar', { dolgu: 'paper', renk: kapali ? 'crit' : 'ok', yazi: 'ink', w: wR - 24 });
    return s;
  }
  VIZ.kl20a_solunum = (el) => SEKIL.sahne(el, {
    baslik: 'Yaş ve pozisyona göre kapanma kapasitesi ve FRC ilişkisi', vb: [640, 260], vbDar: [380, 434],
    secenek: { id: 'poz', ad: 'Pozisyon', liste: [{ d: 'supin', ad: 'Supin (45 yaş)' }, { d: 'oturur', ad: 'Oturur (65 yaş)' }] },
    param: [{ id: 'yas', ad: 'Hasta yaşı', min: 20, max: 90, adim: 5, deger: 65, birim: 'yaş' }],
    ciz: solCiz,
    metin: (p) => {
      const esik = p.poz === 'supin' ? 45 : 65;
      return p.yas >= esik
        ? `Normal bireylerde bile kapanma kapasitesi supinde 45, otururda 65 yaşında FRC'yi aşar; tidal solunum sırasında bazı hava yolları kapanır ve V/Q uyumsuzluğuyla PaO₂ azalır. [[K7 s. 1738]]`
        : `${p.yas} yaşta ${p.poz === 'supin' ? 'supin' : 'oturur'} pozisyonda kapanma kapasitesi henüz ${esik} yaş eşiğini aşmamıştır; yaşlanmayla akciğer elastikiyeti azalırken RV, FRC ve CC artar. [[K7 s. 1738]]`;
    }
  });

  /* ---------- 5) Metabolik ve endokrin degisimler ---------- */
  const MET_AD = ['Isı ve enerji', 'Diyabet ve glukoz', 'Stres ve β-yanıt'];
  const MET_METIN = [
    'Bazal ve maksimal oksijen tüketimi yaşla azalır, 60 yaşından sonra çoğu kişide kilo düşer; ısı üretimi azalır, ısı kaybı artar ve hipotalamik sıcaklık düzenleyici merkezler daha düşük bir düzeye ayarlanabilir. [[K7 s. 1739]]',
    'Diyabet 70 yaş üstü hastaların yaklaşık %15’ini etkiler; nöropati, otonom disfonksiyon ve insülin direnci yönetimi güçleştirir, ancak kan glukozunu kesin normal aralıkta tutmaya çalışmak hipoglisemiye yol açabilir. [[K7 s. 1739]]',
    'Sağlıklı yaşlı erişkinlerde strese karşı nöroendokrin yanıt büyük ölçüde korunur veya en fazla hafifçe azalır; buna karşın yaşlanma β-adrenerjik ajanlara yanıtın azalmasıyla ilişkilidir. [[K7 s. 1727]][[K7 s. 1739]]'
  ];
  function metKutular(S, ak) {
    let s = '';
    const w = S.dar ? 106 : 194, gap = S.dar ? 8 : 16, x0 = S.dar ? 12 : 13;
    MET_AD.forEach((ad, k) => {
      const on = k === ak;
      const x = x0 + k * (w + gap), y = 12;
      s += S.kutu(x, y, w, 36, { yazi: S.dar ? ['Isı', 'Diyabet', 'Stres / β'][k] : ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.6 });
      if (!S.dar && k < 2) s += S.ok([[x + w + 1, y + 18], [x + w + gap - 1, y + 18]], { renk: 'muted' });
    });
    return s;
  }
  function metDetay(S, i) {
    const W = S.w, dar = S.dar, y0 = 68, x = 12, w = W - 24;
    if (i === 0) {
      const a = blok(S, x, y0, dar ? w : (w - 14) / 2, 'Enerji ve vücut ağırlığı', ['Bazal ve maksimal VO₂ ↓', 'Yaklaşık 60 yaşında tepe ağırlık', 'Ardından çoğu bireyde kilo ↓'], { dolgu: 'basic-soft', renk: 'basic' });
      const b = blok(S, dar ? x : x + (w - 14) / 2 + 14, dar ? y0 + a.h + 12 : y0, dar ? w : (w - 14) / 2, 'Termoregülasyon', ['Isı üretimi ↓ · ısı kaybı ↑', 'Hipotalamik merkez daha düşük ayarda', 'Hipotermiye duyarlılık artar'], { dolgu: 'warn-soft', renk: 'warn' });
      return a.s + b.s;
    }
    if (i === 1) {
      const a = blok(S, x, y0, dar ? w : (w - 14) / 2, 'Diyabet yükü (>70 yaş ~%15)', ['Çoklu organ etkisi yönetimi zorlaştırır', 'Diyabetik nöropati özel sorun', 'Otonom disfonksiyon eşlik edebilir'], { dolgu: 'clin-soft', renk: 'clin' });
      const b = blok(S, dar ? x : x + (w - 14) / 2 + 14, dar ? y0 + a.h + 12 : y0, dar ? w : (w - 14) / 2, 'Glisemik denge', ['İnsülin direnci ile hiperglisemi riski ↑', 'Kesin normal glukoz hedefi → hipoglisemi', 'Kurum protokolü ve güncel uzlaşı izlenir'], { dolgu: 'crit-soft', renk: 'crit' });
      return a.s + b.s;
    }
    const a = blok(S, x, y0, dar ? w : (w - 14) / 2, 'Nöroendokrin stres yanıtı', ['Sağlıklı yaşlıda büyük ölçüde korunur', 'En fazla yalnızca hafifçe azalır'], { dolgu: 'ok-soft', renk: 'ok' });
    const b = blok(S, dar ? x : x + (w - 14) / 2 + 14, dar ? y0 + a.h + 12 : y0, dar ? w : (w - 14) / 2, 'β-adrenerjik yanıt', ['β-adrenerjik ajanlara yanıt azalır', 'Adrenerjik duyarlılık ↓ → kalp hızı ↓'], { dolgu: 'warn-soft', renk: 'warn' });
    return a.s + b.s;
  }
  VIZ.kl20a_metabolik = (el) => SEKIL.adim(el, {
    baslik: 'Yaşlıda metabolik, termoregülatuvar ve endokrin değişimler', vb: [640, 210], vbDar: [360, 320], oto: false,
    adimlar: MET_AD.map((ad, i) => ({ ad, metin: MET_METIN[i], ciz: (S) => metDetay(S, i) })),
    ortak: (S, i) => metKutular(S, i)
  });

  /* ---------- 6) Bobrek, karaciger ve beslenme ---------- */
  const RG_METIN = {
    cr: 'Böbrek kütlesi ve akımıyla birlikte GFR ve kreatinin klirensi düşer; ancak kas kütlesi ve kreatinin üretimi de azaldığından serum kreatinini değişmezken kan üre azotu yaşla giderek artar. [[K7 s. 1739]]',
    sivi: 'Sodyumu düzenleme, idrarı konsantre ve dilüe etme yetisi ile ADH ve aldosterona yanıt azaldığından yaşlılar hem dehidratasyona hem sıvı yüklenmesine, ayrıca hipokalemi ve hiperkalemiye yatkındır. [[K7 s. 1739–1740]]',
    gi: 'Karaciğer kütlesi ve kan akımı azaldıkça biyotransformasyon ve albümin üretimi düşer, yaşlı erkeklerde plazma kolinesteraz azalır; NSQIP/AGS malnütrisyon riskini VKİ < 18,5 kg/m², albümin < 3 g/dL veya 6 ayda >%10 kilo kaybıyla tanımlar. [[K7 s. 1740]]'
  };
  function rgCiz(S, t, p) {
    const W = S.w, dar = S.dar, x = 12, w = W - 24;
    if (p.alan === 'cr') {
      const bw = dar ? w : (w - 14) / 2;
      const a = blok(S, x, 14, bw, 'Böbrek kütlesi & akımı ↓', ['Glomerül sayısı ve tübül uzunluğu ↓', 'GFR ve kreatinin klirensi ↓', 'İlaç atılımı ↓ · ABY riski ↑'], { dolgu: 'clin-soft', renk: 'clin' });
      const b = blok(S, dar ? x : x + bw + 14, dar ? 14 + a.h + 12 : 14, bw, 'Kas kütlesi ↓', ['Endojen kreatinin üretimi ↓', 'Serum kreatinini DEĞİŞMEZ', 'Kan üre azotu (BUN) giderek ↑'], { dolgu: 'warn-soft', renk: 'warn' });
      const ry = dar ? 28 + a.h + b.h : 126;
      return a.s + b.s + S.kutu(x, ry, w, 62, {
        yazi: dar ? ['Normal kreatinin gizli GFR düşüşünü', 'maskeler → nefrotoksiklerden kaçın'] : 'Normal serum kreatinini düşmüş GFR’yi maskeler → nefrotoksik ilaç/teknikten kaçın',
        dolgu: 'crit-soft', renk: 'crit'
      });
    }
    if (p.alan === 'sivi') {
      const bw = dar ? w : (w - 14) / 2;
      const uSat = dar
        ? ['Na⁺, konsantre etme ve dilüsyon ↓', 'ADH, aldosteron ve glukoz emilimi ↓']
        : ['Na⁺ işleme · konsantre etme · dilüsyon kapasitesi ↓', 'ADH ve aldosteron yanıtı ↓ · glukoz geri emilimi ↓'];
      const u = blok(S, x, 14, w, 'Tübüler işlev ve hormon yanıtı ↓', uSat, { dolgu: 'basic-soft', renk: 'basic' });
      const y2 = 14 + u.h + 14;
      const a = blok(S, x, y2, bw, 'Sıvı iki ucu', ['Dehidratasyona yatkınlık', 'Sıvı yüklenmesine yatkınlık'], { dolgu: 'warn-soft', renk: 'warn' });
      const b = blok(S, dar ? x : x + bw + 14, dar ? y2 + a.h + 12 : y2, bw, 'Potasyum ve diüretikler', ['Hipokalemiye yatkınlık', 'Hiperkalemiye yatkınlık'], { dolgu: 'crit-soft', renk: 'crit' });
      return u.s + a.s + b.s;
    }
    const bw = dar ? w : (w - 14) / 2;
    const a = blok(S, x, 14, bw, 'Karaciğer değişimleri', ['Karaciğer kütlesi ve kan akımı ↓', 'Biyotransformasyon ve albümin ↓', 'Yaşlı erkeklerde plazma kolinesteraz ↓'], { dolgu: 'clin-soft', renk: 'clin' });
    const b = blok(S, dar ? x : x + bw + 14, dar ? 14 + a.h + 12 : 14, bw, 'NSQIP/AGS ciddi beslenme riski', ['1. VKİ < 18,5 kg/m²', '2. Serum albümini < 3 g/dL', '3. 6 ayda > %10 istem dışı kilo kaybı'], { dolgu: 'crit-soft', renk: 'crit' });
    return a.s + b.s;
  }
  VIZ.kl20a_renal_gi = (el) => SEKIL.sahne(el, {
    baslik: 'Böbrek, karaciğer ve beslenme riski', vb: [640, 210], vbDar: [380, 340],
    secenek: { id: 'alan', ad: 'Sistem', liste: [{ d: 'cr', ad: 'Kreatinin paradoksu' }, { d: 'sivi', ad: 'Sıvı ve elektrolit' }, { d: 'gi', ad: 'Karaciğer ve beslenme' }] },
    ciz: rgCiz,
    metin: (p) => RG_METIN[p.alan]
  });
})();
