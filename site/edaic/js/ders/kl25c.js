(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* Yardımcı: başlıklı, çok satırlı kutu */
  function blok(S, x, y, w, baslik, satirlar, o = {}) {
    const lh = o.lh || 17;
    const h = 34 + lh * satirlar.length;
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'clin-soft', renk: o.renk || 'clin', r: o.r ?? 8 });
    s += S.t(x + 12, y + 22, baslik, { c: 'b', renk: o.baslikRenk || o.renk || 'ink' });
    satirlar.forEach((l, j) => { s += S.t(x + 12, y + 44 + lh * j, l, { c: o.sc || '' }); });
    return { s, h };
  }

  /* ---------- 1) Akut hemolitik reaksiyon 5 yönetim adımı ---------- */
  const HEM_AD = ['Durdur / Bildir', 'Kimlik Kontrolü', 'Kan Testleri', 'İdrar Kontrolü', 'Zorlu Diürez'];
  const HEM_METIN = [
    'Hemolitik reaksiyondan şüphelenildiği anda transfüzyon hemen durdurulmalı ve kan bankasına haber verilmelidir; 10–15 mL ABO uyumsuz kan bile ağır intravasküler hemoliz başlatabilir. [[K7 s. 2269]]',
    'Kan torbası üzerindeki bilgiler transfüzyon formu ve hastanın kimlik bilekliğiyle yeniden karşılaştırılmalıdır; en sık neden hasta, örnek ya da ünitenin yanlış tanımlanmasıdır. [[K7 s. 2269]]',
    'Plazma hemoglobini saptamak, uygunluk testini tekrarlamak ve koagülasyon testleri ile trombosit sayımını çalışmak için hastadan kan örneği alınmalıdır. [[K7 s. 2269]]',
    'Mesane sondası takılmalı ve idrarda hemoglobin varlığı araştırılmalıdır; anestezi altındaki hastada hemoglobinüri reaksiyonun bulgularından biridir. [[K7 s. 2269]]',
    'Böbrek yetmezliği riskine karşı mannitol, intravenöz sıvılar ve gerekirse kıvrım diüretiği ile zorlu diürez başlatılmalıdır. [[K7 s. 2269]]'
  ];
  const HEM_EYLEM = [
    ['İnfüzyonu hemen durdur', 'Kan bankasına haber ver', '10–15 mL bile ağır tablo yapabilir'],
    ['Ünite etiketini yeniden oku', 'Kan formu ile karşılaştır', 'Hasta kimlik bilekliğini doğrula'],
    ['Plazma serbest hemoglobini', 'Tekrar çapraz karşılaştırma', 'Koagülasyon paneli + trombosit'],
    ['Mesane sondası yerleştir', 'İdrarda hemoglobin araştır', 'Hemoglobinüri anestezide bir bulgudur'],
    ['İntravenöz sıvı yüklemesi', 'Mannitol uygulaması', 'Gerekirse kıvrım diüretiği']
  ];
  const HEM_BULGU = [
    ['Uyanıkta: titreme, ateş, bulantı,', 'göğüs ve yan ağrısı'],
    ['Anestezide: ateş yükselmesi,', 'açıklanamayan taşikardi, hipotansiyon'],
    ['Cerrahi alanda yaygın sızıntı,', 'hızla gelişen DİK tablosu'],
    ['Hemoglobinüri ve şok gelişimi,', 'akut böbrek yetmezliği riski'],
    ['Şiddet çoğunlukla verilen uyumsuz', 'kanın hacmine bağlıdır']
  ];

  function hemOrtak(S, ak) {
    let s = '';
    const dar = S.dar;
    if (dar) {
      HEM_AD.forEach((ad, k) => {
        const on = k === ak, gec = k < ak;
        const row = Math.floor(k / 3), col = k % 3;
        const w = row === 0 ? 108 : 165, x = row === 0 ? 8 + col * 116 : 8 + col * 175, y = 8 + row * 44;
        s += S.kutu(x, y, w, 36, {
          yazi: `${k + 1}. ${ad}`, yc: 'b k',
          dolgu: on ? 'crit-soft' : gec ? 'ok-soft' : 'paper',
          renk: on ? 'crit' : gec ? 'ok' : 'line', w: on ? 2.4 : 1.5
        });
      });
    } else {
      const w = 114;
      HEM_AD.forEach((ad, k) => {
        const on = k === ak, gec = k < ak;
        const x = 10 + k * 126, y = 12;
        s += S.kutu(x, y, w, 42, {
          yazi: [`${k + 1}. ${ad}`], yc: 'b k',
          dolgu: on ? 'crit-soft' : gec ? 'ok-soft' : 'paper',
          renk: on ? 'crit' : gec ? 'ok' : 'line', w: on ? 2.4 : 1.5
        });
        if (k < 4) s += S.ok([[x + w + 1, y + 21], [x + w + 11, y + 21]], { renk: 'muted' });
      });
    }
    return s;
  }

  function hemCiz(S, i) {
    const W = S.w, dar = S.dar, y0 = dar ? 108 : 74;
    let s = '';
    if (dar) {
      const b1 = blok(S, 10, y0, W - 20, `Adım ${i + 1}: Yapılacak işlem`, HEM_EYLEM[i], { dolgu: 'crit-soft', renk: 'crit' });
      const b2 = blok(S, 10, y0 + b1.h + 12, W - 20, 'Klinik uyarı ve izlem', HEM_BULGU[i], { dolgu: 'clin-soft', renk: 'clin' });
      s += b1.s + b2.s;
      s += S.rozet(W / 2, y0 + b1.h + b2.h + 36, 'Sıklık ~1:38.000 · Ölümcül ~1:100.000', { dolgu: 'warn-soft', renk: 'warn' });
    } else {
      const cw = (W - 34) / 2;
      const b1 = blok(S, 10, y0, cw, `Adım ${i + 1}: Yapılacak işlem`, HEM_EYLEM[i], { dolgu: 'crit-soft', renk: 'crit' });
      const b2 = blok(S, 24 + cw, y0, cw, 'Klinik uyarı ve izlem', HEM_BULGU[i], { dolgu: 'clin-soft', renk: 'clin' });
      s += b1.s + b2.s;
      const yb = y0 + Math.max(b1.h, b2.h) + 34;
      s += S.kutu(10, yb - 16, W - 20, 44, {
        yazi: 'Akut sıklık ~1:38.000 (ölümcül ~1:100.000) · Otolog transfüzyon kimlik hatası riskini sıfırlamaz',
        yc: 'k', dolgu: 'warn-soft', renk: 'warn'
      });
    }
    return s;
  }

  VIZ.kl25c_hemoliz = (el) => SEKIL.adim(el, {
    baslik: 'Akut hemolitik reaksiyon yönetimi', vb: [640, 270], vbDar: [360, 340], oto: false,
    ortak: hemOrtak,
    adimlar: HEM_AD.map((ad, i) => ({ ad, metin: HEM_METIN[i], ciz: (S) => hemCiz(S, i) }))
  });

  /* ---------- 2) Hemolitik olmayan immün reaksiyonlar ve TACO ---------- */
  const IMM = {
    febril: {
      ad: 'Febril', zaman: 'İnfüzyon sırası / sonrası', hedef: 'Lökosit / trombosit', renk: 'warn', siklik: '%1–3',
      mek: ['Alıcının donör lökosit', 'veya trombositlerine', 'duyarlanması'],
      kl: ['Hemoliz bulgusu olmadan', 'ateş yükselmesi', 'Sıklık: olayların %1–3’ü'],
      ted: ['Tekrarlayan öyküde', 'yalnız lökoredüksiyonlu', 'kan ürünleri verilir'],
      metin: 'Febril reaksiyonlar lökosit ya da trombosit duyarlanmasından doğar (%1–3); hemoliz olmaksızın ateşle seyreder ve tekrarlayan öyküde yalnız lökoredüksiyonlu ürünlerle önlenir. [[K7 s. 2270–2271]]'
    },
    urtiker: {
      ad: 'Ürtikeryal', zaman: 'İnfüzyon sırası', hedef: 'Plazma proteinleri', renk: 'warn', siklik: '%1',
      mek: ['Transfüze edilen', 'plazma proteinlerine', 'duyarlanma'],
      kl: ['Ateş olmaksızın eritem,', 'ürtiker ve kaşıntı', 'Sıklık: ~%1'],
      ted: ['Antihistaminikler', '(H1 ve belki H2 bloker)', 've steroidler'],
      metin: 'Ürtikeryal reaksiyonlar (%1) plazma proteinlerine duyarlanmayla oluşur; ateş olmadan eritem, ürtiker ve kaşıntı görülür, H1 (ve belki H2) blokerler ile steroidlerle tedavi edilir. [[K7 s. 2271]]'
    },
    anafilaksi: {
      ad: 'Anafilaktik', zaman: 'İlk birkaç mL sonrası', hedef: 'Anti-IgA / IgA eksikliği', renk: 'crit', siklik: '~1:150.000',
      mek: ['Anti-IgA antikoru taşıyan', 'IgA eksikliği hastaya', '(prevalans 1:600–1:800) IgA verilmesi'],
      kl: ['Birkaç mL kanla ağır', 'anafilaktik şok tablosu', 'Sıklık: ~1:150.000'],
      ted: ['Epinefrin, sıvı, steroid, H1+H2', 'Önlem: iyice yıkanmış ES,', 'gliserolsüz dondurulmuş / IgA-free'],
      metin: 'Anafilaksi (~1:150.000) birkaç mL kanla ortaya çıkar ve genellikle anti-IgA antikorlu IgA eksikliği hastalarında görülür; epinefrin, sıvı, steroid ve H1/H2 blokerlerle tedavi edilir. [[K7 s. 2271]]'
    },
    trali: {
      ad: 'TRALI', zaman: '≤ 6 saat içinde', hedef: 'Akciğer', renk: 'crit', siklik: '≤ 1:5000 ünite',
      mek: ['Donör plazmasındaki', 'anti-HLA antikorları', '(en sık trombosit ve TDP)'],
      kl: ['Akut hipoksi ve kardiyak', 'olmayan pulmoner ödem', '(≤ 6 saat içinde)'],
      ted: ['ARDS benzeri destek tedavisi;', 'birkaç günde düzelebilir', 'Erkek / anti-HLA(-) donörle önlenir'],
      metin: 'TRALI transfüzyondan sonraki 6 saat içinde akut hipoksi ve kardiyak olmayan pulmoner ödemle gelişir (≤1:5000); özellikle trombosit ve TDP ile görülür, anti-HLA negatif donör seçimi insidansı azaltmıştır. [[K7 s. 2271–2272]]'
    },
    taco: {
      ad: 'TACO', zaman: 'Hızlı masif infüzyon', hedef: 'Dolaşım / akciğer', renk: 'basic', siklik: 'Travmada önde',
      mek: ['Aşırı hızda kan ürünü', 'verilmesi (hidrostatik yüklenme;', 'kanama durunca devam etme)'],
      kl: ['Dolaşım yüklenmesi;', 'travmada TRALI’nin yerini', 'alarak başlıca risk oldu'],
      ted: ['Resüsitasyon ve cerrahi', 'ekipleri arasında sürekli', 'iletişim kritik önemdedir'],
      metin: 'TACO kan ürünlerinin aşırı hızda verilmesiyle, özellikle kanama kontrol edildikten sonra devam edildiğinde gelişir; travmada başlıca transfüzyon riski olarak TRALI’nin yerini almıştır. [[K7 s. 2272]]'
    },
    gvhd: {
      ad: 'GVHD', zaman: 'Transfüzyon sonrası', hedef: 'Bağışıklığı baskılı alıcı', renk: 'crit', siklik: 'Yüksek riskli konak',
      mek: ['Hücresel ürünlerdeki donör', 'lenfositlerinin alıcıya', 'karşı immün yanıtı'],
      kl: ['Bağışıklığı baskılanmış', 'hastalarda ağır graft-versus-', 'host reaksiyonu'],
      ted: ['Lökosit filtresi YETMEZ;', 'ES, granülosit ve trombosit', 'ürünleri ışınlanmalıdır'],
      metin: 'Greft-versus-host hastalığı bağışıklığı baskılanmış alıcılarda donör lenfositlerinden kaynaklanır; özel lökosit filtreleri tek başına güvenilir değildir, hücresel ürünlerin ışınlanması lenfositleri etkisizleştirir. [[K7 s. 2272]]'
    },
    ptp: {
      ad: 'PTP (5–10 gün)', zaman: '5–10 gün sonra', hedef: 'Alıcının trombositleri', renk: 'warn', siklik: 'Nadir · ölümcül',
      mek: ['Hastanın kendi trombositlerini', 'yıkan trombosit', 'alloantikorlarının gelişmesi'],
      kl: ['5–10 gün sonra trombosit', 'sayısında ani ve ağır düşüş', 'Potansiyel ölümcül seyir'],
      ted: ['İntravenöz IgG', 've plazmaferez', 'uygulanabilir'],
      metin: 'Transfüzyon sonrası purpura nadir ama potansiyel ölümcül trombositopenidir; transfüzyondan 5–10 gün sonra hastanın kendi trombositleri hızla yıkılır, IVIg ve plazmaferezle tedavi edilir. [[K7 s. 2272]]'
    }
  };

  function immCiz(S, t, p) {
    const D = IMM[p.r], W = S.w, dar = S.dar;
    let s = '';
    // Üst şema bandı: zaman, hedef, sıklık
    if (dar) {
      s += S.kutu(10, 10, W - 20, 46, { yazi: [`Zaman: ${D.zaman}`, `Sıklık: ${D.siklik}`], yc: 'k', dolgu: D.renk + '-soft', renk: D.renk });
      s += S.kutu(10, 64, W - 20, 34, { yazi: `Hedef / Tetik: ${D.hedef}`, yc: 'b k', dolgu: 'paper', renk: 'line' });
      const b1 = blok(S, 10, 108, W - 20, 'Mekanizma', D.mek, { dolgu: 'basic-soft', renk: 'basic' });
      const b2 = blok(S, 10, 108 + b1.h + 10, W - 20, 'Klinik tablo', D.kl, { dolgu: D.renk + '-soft', renk: D.renk });
      const b3 = blok(S, 10, 108 + b1.h + b2.h + 20, W - 20, 'Tedavi ve korunma', D.ted, { dolgu: 'ok-soft', renk: 'ok' });
      s += b1.s + b2.s + b3.s;
    } else {
      s += S.kutu(10, 12, 196, 52, { yazi: ['Zamanlama', D.zaman], yc: 'k', dolgu: D.renk + '-soft', renk: D.renk });
      s += S.ok([[208, 38], [224, 38]], { renk: 'muted' });
      s += S.kutu(226, 12, 204, 52, { yazi: ['Hedef / Tetik', D.hedef], yc: 'k', dolgu: 'paper', renk: 'line' });
      s += S.ok([[432, 38], [448, 38]], { renk: 'muted' });
      s += S.kutu(450, 12, 180, 52, { yazi: ['Sıklık / Risk', D.siklik], yc: 'k', dolgu: D.renk + '-soft', renk: D.renk });
      const cw = (W - 40) / 3, y0 = 84;
      const b1 = blok(S, 10, y0, cw, 'Mekanizma', D.mek, { dolgu: 'basic-soft', renk: 'basic' });
      const b2 = blok(S, 20 + cw, y0, cw, 'Klinik tablo', D.kl, { dolgu: D.renk + '-soft', renk: D.renk });
      const b3 = blok(S, 30 + cw * 2, y0, cw, 'Tedavi ve korunma', D.ted, { dolgu: 'ok-soft', renk: 'ok' });
      s += b1.s + b2.s + b3.s;
      const ym = y0 + Math.max(b1.h, b2.h, b3.h) + 28;
      s += S.rozet(W / 2, ym, 'Allojenik transfüzyon → immün baskılanma ve inflamasyon (TRIM)', { dolgu: 'accent-soft', renk: 'accent' });
    }
    return s;
  }

  VIZ.kl25c_immun = (el) => SEKIL.sahne(el, {
    baslik: 'Hemolitik olmayan reaksiyonlar ve TACO', vb: [640, 260], vbDar: [360, 420],
    secenek: { id: 'r', ad: 'Reaksiyon tipi', liste: Object.keys(IMM).map((d) => ({ d, ad: IMM[d].ad })) },
    ciz: immCiz,
    metin: (p) => IMM[p.r].metin
  });

  /* ---------- 3) Enfeksiyöz komplikasyonlar ---------- */
  const ENF_BAR = [
    ['Trombosit kültür (+)', '1:2000', 1.0, 'crit'],
    ['ES kültür (+)', '1:7000', 0.82, 'crit'],
    ['Trombosit sepsisi', '1:25.000', 0.65, 'warn'],
    ['Hepatit B', '1:200.000', 0.42, 'basic'],
    ['ES sepsisi', '1:250.000', 0.39, 'basic'],
    ['Hepatit C', '1:1.900.000', 0.16, 'ok'],
    ['HIV (AIDS)', '1:1.900.000', 0.16, 'ok']
  ];
  const ENF_METIN = {
    risk: 'Bakteriyel kontaminasyon transfüzyona bağlı ölümün ikinci en sık nedenidir; kültür pozitifliği trombositlerde 1:2000, eritrositlerde 1:7000 iken, HIV (FDA zorunlu taramasıyla) ve Hepatit C riski ~1:1.900.000 düzeyindedir. [[K7 s. 2273–2274]]',
    bakteri: 'Bakteriyel kontaminasyon donör bakteriyemisinden ya da flebotomi antisepsisi eksikliğinden kaynaklanır; üreme riskini sınırlamak için kan ürünleri 4 saatten kısa sürede uygulanmalıdır. [[K7 s. 2274]]',
    virus: 'Lökositlerle bulaşan CMV için lökoredüksiyonlu ürünlerin riski CMV-negatif ünitelerle eşdeğerdir; Hepatit C kronik taşıyıcılarının %20’sinde siroz ve %5’ine kadarında hepatoselüler karsinom gelişir. [[K7 s. 2273–2274]]'
  };

  function enfCiz(S, t, p) {
    const W = S.w, dar = S.dar;
    let s = '';
    if (p.e === 'risk') {
      const lx = dar ? 132 : 184, bwMax = W - lx - (dar ? 86 : 98);
      ENF_BAR.forEach(([ad, oran, u, r], k) => {
        const y = 16 + k * (dar ? 34 : 36);
        s += S.t(lx - 8, y + 16, ad, { a: 'end', c: dar ? 'k' : '' });
        s += S.kutu(lx, y, bwMax, 22, { r: 6, dolgu: 'paper', renk: 'line' });
        s += S.kutu(lx, y, Math.max(18, bwMax * u), 22, { r: 6, dolgu: r + '-soft', renk: r });
        s += S.t(lx + bwMax + 6, y + 16, oran, { c: 'b k', renk: r });
      });
      s += S.t(W / 2, dar ? 270 : 284, 'Şematik sıralı ölçek; sıklıklar kitaptandır', { a: 'middle', c: 'k m' });
    } else if (p.e === 'bakteri') {
      const y0 = 16, w = W - 20;
      const w4 = Math.round(w * 0.56);
      s += S.kutu(10, y0, w4, 52, { yazi: ['0 – &lt;4 saat: güvenli infüzyon', 'Kan ürünleri &lt;4 sa içinde bitirilir'], yc: 'b k', dolgu: 'ok-soft', renk: 'ok' });
      s += S.kutu(10 + w4 + 6, y0, w - w4 - 6, 52, { yazi: ['≥4 saat: üreme riski', 'Kontaminasyon artar'], yc: 'b k', dolgu: 'crit-soft', renk: 'crit' });
      if (dar) {
        const b1 = blok(S, 10, 84, w, 'Etken bakteriler', ['Gram (+): Staphylococcus', 'Gram (-): Yersinia, Citrobacter', 'Nadir: sifiliz, bruselloz, salmonelloz,', 'yersinioz, riketsiyozlar'], { dolgu: 'warn-soft', renk: 'warn' });
        const b2 = blok(S, 10, 84 + b1.h + 12, w, 'Kaynak ve sepsis sıklığı', ['Donör bakteriyemisi / flebotomi antisepsisi', 'Sepsis: trombosit 1:25.000 · ES 1:250.000', 'Transfüzyon mortalitesinde 2. neden'], { dolgu: 'clin-soft', renk: 'clin' });
        s += b1.s + b2.s;
      } else {
        const cw = (w - 14) / 2;
        const b1 = blok(S, 10, 88, cw, 'Etken bakteriler', ['Gram (+): Staphylococcus', 'Gram (-): Yersinia, Citrobacter', 'Nadir: sifiliz, bruselloz, salmonelloz', 'yersinioz ve çeşitli riketsiyozlar'], { dolgu: 'warn-soft', renk: 'warn' });
        const b2 = blok(S, 24 + cw, 88, cw, 'Kaynak ve sepsis sıklığı', ['Donör bakteriyemisi veya antisepsi eksiği', 'Sepsis: trombosit 1:25.000 · ES 1:250.000', 'Transfüzyona bağlı ölümlerde 2. sık neden'], { dolgu: 'clin-soft', renk: 'clin' });
        s += b1.s + b2.s;
      }
    } else {
      const w = W - 20;
      if (dar) {
        const b1 = blok(S, 10, 12, w, 'Hepatit C ve HIV', ['Anti-HIV-1/2 FDA taraması: ~1:1.900.000', 'HCV: çoğu kronik, %20 siroz, %5 HCC'], { dolgu: 'basic-soft', renk: 'basic' });
        const b2 = blok(S, 10, 12 + b1.h + 8, w, 'Lökosit ilişkili: CMV ve EBV', ['Prematüre, organ nakli, kanserde ağır CMV', 'Lökoredüksiyon ≡ CMV-negatif ünite riski'], { dolgu: 'ok-soft', renk: 'ok' });
        const b3 = blok(S, 10, 12 + b1.h + b2.h + 16, w, 'Diğer viral ve paraziter etkenler', ['HTLV-1 (lösemi/miyelopati) · HTLV-2 (lenfoma)', 'Parvovirüs (aplastik kriz) · Batı Nil (%10 ölüm)', 'COVID-19: risk çok düşük / kesin değil', 'Parazit: sıtma, toksoplazmoz, Chagas (nadir)'], { dolgu: 'clin-soft', renk: 'clin' });
        s += b1.s + b2.s + b3.s;
      } else {
        const cw = (w - 14) / 2;
        const b1 = blok(S, 10, 16, cw, 'Hepatit B, C ve HIV', ['HBV ~1:200.000 · HCV ~1:1.900.000 (çoğu anikterik)', 'HCV: %20 siroz · %5’e kadar HCC', 'HIV: anti-HIV-1/2 taramasıyla ~1:1.900.000'], { dolgu: 'basic-soft', renk: 'basic' });
        const b2 = blok(S, 24 + cw, 16, cw, 'CMV, EBV ve HTLV', ['Lökositlerle bulaşır; ağır CMV riski immün yetersizde', 'Lökoredüksiyon ≈ CMV-negatif ünite eşdeğerliği', 'HTLV-1 (lösemi/miyelopati) · HTLV-2 (lenfoma)'], { dolgu: 'ok-soft', renk: 'ok' });
        const b3 = blok(S, 10, 16 + Math.max(b1.h, b2.h) + 14, w, 'Diğer virüsler ve parazitler', ['Parvovirüs: koagülasyon konsantreleriyle bulaşır, immün yetersizde geçici aplastik kriz', 'Batı Nil virüsü: %10’a varan ölümcül ensefalit · COVID-19: risk çok düşük ama kesin değil', 'Parazitler (gelişmiş ülkelerde çok nadir): sıtma, toksoplazmoz, Chagas hastalığı'], { dolgu: 'clin-soft', renk: 'clin' });
        s += b1.s + b2.s + b3.s;
      }
    }
    return s;
  }

  VIZ.kl25c_enfeksiyon = (el) => SEKIL.sahne(el, {
    baslik: 'Enfeksiyöz transfüzyon riskleri', vb: [640, 295], vbDar: [360, 320],
    secenek: { id: 'e', ad: 'Görünüm', liste: [{ d: 'risk', ad: 'Bulaş sıklıkları' }, { d: 'bakteri', ad: 'Bakteri ve 4 saat' }, { d: 'virus', ad: 'Virüs ve parazitler' }] },
    ciz: enfCiz,
    metin: (p) => ENF_METIN[p.e]
  });

  /* ---------- 4) Masif transfüzyon fizyolojik risk paneli ---------- */
  function masifDurum(p) {
    const bozuk = p.kc === 'bozuk';
    const sitratRisk = p.u5 > 1 || bozuk;
    const kRisk = p.ml > 100;
    const isiRisk = bozuk;
    return { bozuk, sitratRisk, kRisk, isiRisk };
  }
  function masifCiz(S, t, p) {
    const W = S.w, dar = S.dar, d = masifDurum(p);
    const kartlar = [
      ['Koagülopati', 'warn', ['En sık neden: dilüsyonel', 'trombositopeni (+ faktör dilüsyonu)', 'TEG / ROTEM / Sonoclot önerilir']],
      ['Sitrat / Kalsiyum', d.sitratRisk ? 'crit' : 'ok', [d.sitratRisk ? 'Hipokalsemi riski!' : 'Eşik altı (≤1 ünite/5 dk)', d.bozuk ? 'KC / hipotermi: klirens bozuk' : 'Normal KC >1 ünite/5 dk’da aşılır', 'Ölçülmeden rutin Ca verilmez']],
      ['Hipotermi (30°C)', d.isiRisk ? 'crit' : 'ok', [d.isiRisk ? '30°C civarı VF / aritmi!' : 'Isıtıcı açık: normotermi', 'Tüm kan ve IV sıvılar ısıtılmalı', 'Hipotermi resüsitasyonu bozar']],
      ['Asit–Baz Dengesi', d.bozuk ? 'warn' : 'ok', [d.bozuk ? 'Sitrat/laktat klirensi yavaş' : 'Normal KC → bikarbonat üretir', 'Perfüzyon düzelince', 'sıklıkla metabolik alkaloz']],
      ['Serum Potasyum', d.kRisk ? 'crit' : 'ok', [d.kRisk ? 'Hiperkalemi riski (&gt;100 mL/dk)!' : 'Eşik altı (≤100 mL/dk)', 'Ünitede &lt;4 mEq K⁺; hız belirler', 'Postop metabolik alkalozda ↓K⁺']]
    ];
    let s = '';
    if (dar) {
      let y = 10;
      kartlar.forEach(([ad, renk, sat]) => {
        const b = blok(S, 10, y, W - 20, ad, sat, { dolgu: renk + '-soft', renk, lh: 16 });
        s += b.s; y += b.h + 8;
      });
    } else {
      const cw2 = (W - 30) / 2, cw3 = (W - 40) / 3;
      const b0 = blok(S, 10, 12, cw2, kartlar[0][0], kartlar[0][2], { dolgu: kartlar[0][1] + '-soft', renk: kartlar[0][1] });
      const b1 = blok(S, 20 + cw2, 12, cw2, kartlar[1][0], kartlar[1][2], { dolgu: kartlar[1][1] + '-soft', renk: kartlar[1][1] });
      const y2 = 12 + Math.max(b0.h, b1.h) + 12;
      const b2 = blok(S, 10, y2, cw3, kartlar[2][0], kartlar[2][2], { dolgu: kartlar[2][1] + '-soft', renk: kartlar[2][1] });
      const b3 = blok(S, 20 + cw3, y2, cw3, kartlar[3][0], kartlar[3][2], { dolgu: kartlar[3][1] + '-soft', renk: kartlar[3][1] });
      const b4 = blok(S, 30 + cw3 * 2, y2, cw3, kartlar[4][0], kartlar[4][2], { dolgu: kartlar[4][1] + '-soft', renk: kartlar[4][1] });
      s += b0.s + b1.s + b2.s + b3.s + b4.s;
      s += S.rozet(W / 2, y2 + Math.max(b2.h, b3.h, b4.h) + 26, 'Tanım: &lt;24 sa toplam kan hacmi (10–20 ünite) veya 1 sa yarısı', { dolgu: 'accent-soft', renk: 'accent' });
    }
    return s;
  }

  VIZ.kl25c_masif = (el) => SEKIL.sahne(el, {
    baslik: 'Masif transfüzyonda fizyolojik eşikler', vb: [640, 260], vbDar: [360, 505],
    secenek: { id: 'kc', ad: 'Hasta durumu', liste: [{ d: 'norm', ad: 'Normal karaciğer + ısıtıcı' }, { d: 'bozuk', ad: 'KC disfonksiyonu / hipotermik' }] },
    param: [
      { id: 'u5', ad: 'Sitrat yükü hızı', min: 0.5, max: 2.5, adim: 0.5, deger: 0.5, birim: 'ünite/5 dk' },
      { id: 'ml', ad: 'İnfüzyon hızı', min: 25, max: 150, adim: 25, deger: 50, birim: 'mL/dk' }
    ],
    ciz: masifCiz,
    metin: (p) => {
      const d = masifDurum(p);
      const uyarilar = [];
      if (d.sitratRisk) uyarilar.push('sitrat bağlanmasına bağlı klinik hipokalsemi riski vardır (normalde >1 ünite/5 dk aşılınca veya karaciğer hastalığı/hipotermide)');
      if (d.kRisk) uyarilar.push('>100 mL/dk hızında kanın yaşına bakılmaksızın hiperkalemi gelişebilir');
      if (d.isiRisk) uyarilar.push('hipotermi 30°C yakınında fibrilasyona ilerleyen ventriküler aritmilere yol açabilir ve olasılıkla sitrat metabolizmasını yavaşlatır');
      return uyarilar.length
        ? `Dikkat: ${uyarilar.join('; ')}. Masif transfüzyonda tüm sıvılar ısıtılmalı ve viskoelastik testlerle koagülopati izlenmelidir. [[K7 s. 2275–2276]]`
        : 'Mevcut hızlar normal karaciğerli ve ısıtıcılı hastada sitrat (>1 ünite/5 dk) ve hiperkalemi (>100 mL/dk) eşiklerinin altındadır; ancak dilüsyonel trombositopeni ve koagülopati açısından viskoelastik izlem gereklidir. [[K7 s. 2275–2276]]';
    }
  });

  /* ---------- 5) Kan koruma stratejileri zaman çizelgesi ---------- */
  const KOR_AD = ['Otolog Bağış', 'Yönlendirilmiş', 'ANH', 'Hücre Kurtarma'];
  const KOR_ZAMAN = ['4–5 hf önce', '≥7 gün önce', 'Ameliyat öncesi', 'İntraoperatif'];
  const KOR_METIN = [
    'Otolog ön bağış ameliyattan 4–5 hafta önce başlar; Hct ≥%34 veya Hb ≥11 g/dL iken bağışlar arasında en az 72 saat bırakılarak demir ve eritropoietinle 3–4 ünite toplanabilir. Kayıt hataları, bakteri bulaşı ve etilen oksit alerjisi riskleri sürer. [[K7 s. 2277]]',
    'Yönlendirilmiş donör transfüzyonunda aile ya da arkadaş bağışı uyum doğrulaması için ameliyattan en az 7 gün önce istenir; ancak çoğu kan bankası önermez ve rastgele donör üniteleriyle eşit ya da daha az güvenli bulunmuştur. [[K7 s. 2278]]',
    'Akut normovolemik hemodilüsyonda ameliyattan hemen önce 1–2 ünite kan alınıp kristalloid/kolloidle Hct %21–25’e düşürülür; CPD torbasında oda sıcaklığında 6 saate kadar saklanan kan trombosit işlevini korur, günümüzde nadiren uygulanır. [[K7 s. 2277–2278]]',
    'Hücre kurtarmada dökülen kan heparinle aspire edilip yıkanarak Hct %50–60 konsantre elde edilir; etkin kullanım için >1000–1500 mL kan kaybı gerekir, septik yara kontaminasyonu ve olasılıkla malignite kontrendikedir. [[K7 s. 2277]]'
  ];
  const KOR_DETAY = [
    [
      ['Zaman: ameliyattan 4–5 hafta önce', 'Eşik: Hct ≥%34 veya Hb ≥11 g/dL', 'Aralık: ≥72 saat (plazma hacmi için)', 'Demir + EPO ile ≥3–4 ünite; kanser sağkalımı muhtemelen bozulmaz'],
      ['Kayıt / etiketleme hatası riski sürer', 'Bakteriyel kontaminasyon ve yanlış saklama', 'Ekipmandan etilen oksit alerjisi gelişebilir']
    ],
    [
      ['ABO uyumlu aile veya arkadaş bağışı', 'İşlem ve test için ≥7 gün önce bağış', 'Çoğu kan bankası bu uygulamayı önermez'],
      ['Çalışmalar: rastgele üniteden güvenli değil', 'Hatta rastgele banka üniteleri daha güvenli', 'Ek güvenlik avantajı gösterilmemiştir']
    ],
    [
      ['Ameliyattan hemen önce 1–2 ünite alınır', 'Kristalloid/kolloid ile Hct %21–25 hedefi', 'Normovolemi sayesinde kalp debisi korunur'],
      ['CPD torbada oda ısısında ≤6 saat saklanır', 'Trombosit işlevi korunur; kanama sonrası geri verilir', 'Artan transfüzyon güvenliği nedeniyle artık nadir']
    ],
    [
      ['Kardiyak, büyük vasküler, ortopedik cerrahi', 'Heparinli rezervuar + yıkama → Hct %50–60', 'Etkinlik için kan kaybı &gt;1000–1500 mL olmalı'],
      ['Kontrendike: septik yara kontaminasyonu', 'Olasılıkla malignite kontrendikedir', 'Yeni basit sistemler santrifüjsüz infüzyon sağlar']
    ]
  ];

  function korOrtak(S, ak) {
    let s = '';
    const dar = S.dar;
    if (dar) {
      KOR_AD.forEach((ad, k) => {
        const on = k === ak;
        const x = 8 + (k % 2) * 175, y = 8 + Math.floor(k / 2) * 46;
        s += S.kutu(x, y, 168, 38, { yazi: [`${k + 1}. ${ad}`, KOR_ZAMAN[k]], yc: 'k', dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5 });
      });
    } else {
      const w = 144;
      KOR_AD.forEach((ad, k) => {
        const on = k === ak;
        const x = 10 + k * 158, y = 12;
        s += S.kutu(x, y, w, 46, { yazi: [`${k + 1}. ${ad}`, KOR_ZAMAN[k]], yc: 'k', dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5 });
        if (k < 3) s += S.ok([[x + w + 1, y + 23], [x + w + 13, y + 23]], { renk: 'muted' });
      });
    }
    return s;
  }

  function korCiz(S, i) {
    const W = S.w, dar = S.dar, y0 = dar ? 108 : 76;
    const [k1, k2] = KOR_DETAY[i];
    if (dar) {
      const b1 = blok(S, 10, y0, W - 20, 'Uygulama ve hedefler', k1, { dolgu: 'ok-soft', renk: 'ok' });
      const b2 = blok(S, 10, y0 + b1.h + 12, W - 20, 'Sınırlılıklar ve riskler', k2, { dolgu: 'warn-soft', renk: 'warn' });
      return b1.s + b2.s;
    }
    const cw = (W - 34) / 2;
    const b1 = blok(S, 10, y0, cw, 'Uygulama ve hedefler', k1, { dolgu: 'ok-soft', renk: 'ok' });
    const b2 = blok(S, 24 + cw, y0, cw, 'Sınırlılıklar ve riskler', k2, { dolgu: 'warn-soft', renk: 'warn' });
    return b1.s + b2.s;
  }

  VIZ.kl25c_koruma = (el) => SEKIL.adim(el, {
    baslik: 'Cerrahi kan koruma stratejileri', vb: [640, 235], vbDar: [360, 350], oto: false,
    ortak: korOrtak,
    adimlar: KOR_AD.map((ad, i) => ({ ad, metin: KOR_METIN[i], ciz: (S) => korCiz(S, i) }))
  });

  /* ---------- 6) Orak hücre hastalığı, hemoglobinopatiler ve G6PD ---------- */
  const ORAK_METIN = {
    dongu: 'Deoksijenasyonla HbS polimerleşip eritrositi sert ve yapışkan kılar; artan viskozite kapiller staza, lokal hipoksiye ve daha fazla oraklaşmaya yol açan bir kısır döngü kurar. [[K7 s. 2278–2279]]',
    kriz: 'Orak hücre hastalığında üç akut kriz tanımlanır: mikro/makroinfarktlarla seyreden vazooklüzif kriz, kemik iliği baskılanmasıyla gelişen aplastik kriz (Hb 2–3 g/dL) ve bebek/küçük çocuklarda dalakta ani kan göllenmesine yol açan splenik sekestrasyon krizi. [[K7 s. 2280]]',
    periop: 'Büyük cerrahi öncesi parsiyel kan değişimiyle Hct %35–40 ve %40–50 HbA hedeflenir; intraoperatif >%50 inspiryum oksijeni, bol hidrasyon, normotermi ve kalp debisi korunur, ancak çoğu ölüm postoperatif dönemde gerçekleşir. [[K7 s. 2282–2283]]',
    g6pd: 'G6PD eksikliğinde heksoz monofosfat şantından NADPH ve indirgenmiş glutatyon üretilemediğinden hemoglobin oksitlenip Heinz cisimcikleri hâlinde çöker ve yaşlı eritrositler yıkılır; talasemi ve HbC/SC/E diğer başlıca hemoglobinopatilerdir. [[K7 s. 2283–2285]]'
  };

  function orakCiz(S, t, p) {
    const W = S.w, dar = S.dar;
    let s = '';
    if (p.o === 'dongu') {
      if (dar) {
        const b1 = blok(S, 10, 10, W - 20, 'Kısır döngü (HbS β6 Glu→Val)', ['1. Deoksijenasyon (P50 = 31 mmHg)', '2. HbS polimerleşir, eritrosit sertleşir', '3. Yapışkan hücre + ↑ kan viskozitesi', '4. Kapiller tıkanma, staz → lokal hipoksi'], { dolgu: 'crit-soft', renk: 'crit' });
        const b2 = blok(S, 10, 10 + b1.h + 10, W - 20, 'Tetikleyiciler', ['Hipoksemi · asidoz · ↑2,3-DPG', 'Hücre içi hipertonisite / dehidratasyon', 'Ateş ve hipotermi (vazokonstriksiyon)'], { dolgu: 'warn-soft', renk: 'warn' });
        const b3 = blok(S, 10, 10 + b1.h + b2.h + 20, W - 20, 'HbSS vs HbAS (Taşıyıcı)', ['HbSS: Hct %18–30, ömür 10–15 gün, HbF %2–20', 'HbAS: HbA %55–60, HbS %35–40 (renal medulla)'], { dolgu: 'basic-soft', renk: 'basic' });
        s += b1.s + b2.s + b3.s;
      } else {
        s += S.kutu(14, 14, 180, 44, { yazi: ['Deoksi-HbS artışı', 'P50 = 31 mmHg'], yc: 'b k', dolgu: 'warn-soft', renk: 'warn' });
        s += S.ok([[196, 36], [234, 36]], { renk: 'crit' });
        s += S.kutu(236, 14, 190, 44, { yazi: ['Polimerleşme ve', 'sert, yapışkan eritrosit'], yc: 'b k', dolgu: 'crit-soft', renk: 'crit' });
        s += S.ok([[331, 60], [331, 88]], { renk: 'crit' });
        s += S.kutu(236, 90, 190, 44, { yazi: ['Kapiller tıkanma, staz', 've artmış viskozite'], yc: 'b k', dolgu: 'crit-soft', renk: 'crit' });
        s += S.ok([[234, 112], [196, 112]], { renk: 'crit' });
        s += S.kutu(14, 90, 180, 44, { yazi: ['Lokal doku hipoksisi', '→ daha çok oraklaşma'], yc: 'b k', dolgu: 'warn-soft', renk: 'warn' });
        s += S.ok([[104, 88], [104, 60]], { renk: 'crit' });
        s += blok(S, 442, 14, 188, 'Tetikleyiciler', ['Hipoksemi ve asidoz', 'Hücre içi hipertonisite', 'Dehidratasyon · ↑2,3-DPG', 'Ateş ve hipotermi'], { dolgu: 'clin-soft', renk: 'clin', lh: 16 }).s;
        s += S.kutu(14, 158, 616, 56, {
          yazi: ['HbSS (homozigot): Hct %18–30 · eritrosit ömrü 10–15 gün · HbF (%2–20) kısmen korur', 'HbAS (taşıyıcı): HbA %55–60, HbS %35–40 · yalnızca aşırı hipoksemi/stazda oraklaşır (renal medulla)'],
          yc: 'k', dolgu: 'basic-soft', renk: 'basic'
        });
      }
    } else if (p.o === 'kriz') {
      const k1 = ['Mikro / makroinfarktlar', 'Akut karın, göğüs, sırt, eklem', 'Pigment safra taşı / kolesistit', 'Büyük damar trombozları'];
      const k2 = ['İlik üretimi tükenir / baskılanır', 'Hızlı ağır anemi: Hb 2–3 g/dL', 'Enfeksiyon ve folat eksikliği', 'Bazen lökopeni eşlik eder'];
      const k3 = ['Bebek ve küçük çocuklarda', 'Dalak venöz drenaj tıkanması', 'Ani kan göllenmesi → şok', 'Yaşamı tehdit eden hipotansiyon'];
      if (dar) {
        const b1 = blok(S, 10, 10, W - 20, '1. Vazooklüzif kriz', k1, { dolgu: 'crit-soft', renk: 'crit' });
        const b2 = blok(S, 10, 10 + b1.h + 10, W - 20, '2. Aplastik kriz', k2, { dolgu: 'warn-soft', renk: 'warn' });
        const b3 = blok(S, 10, 10 + b1.h + b2.h + 20, W - 20, '3. Splenik sekestrasyon', k3, { dolgu: 'basic-soft', renk: 'basic' });
        s += b1.s + b2.s + b3.s;
      } else {
        const cw = (W - 40) / 3;
        const b1 = blok(S, 10, 16, cw, '1. Vazooklüzif kriz', k1, { dolgu: 'crit-soft', renk: 'crit' });
        const b2 = blok(S, 20 + cw, 16, cw, '2. Aplastik kriz', k2, { dolgu: 'warn-soft', renk: 'warn' });
        const b3 = blok(S, 30 + cw * 2, 16, cw, '3. Splenik sekestrasyon', k3, { dolgu: 'basic-soft', renk: 'basic' });
        s += b1.s + b2.s + b3.s;
        s += S.kutu(10, 16 + Math.max(b1.h, b2.h, b3.h) + 20, W - 20, 48, {
          yazi: ['Tanı: metabisülfit / çözünürlük tarama testi → kesin doğrulama hemoglobin elektroforezi', 'Ergenlikte yineleyen infarktlarla dalak atrofisi ve fonksiyonel aspleni gelişir'],
          yc: 'k', dolgu: 'clin-soft', renk: 'clin'
        });
      }
    } else if (p.o === 'periop') {
      const p1 = ['İyi hidrasyon + enfeksiyon kontrolü', 'Parsiyel değişim (büyük cerrahi):', 'Hedef Hct %35–40 ve %40–50 HbA', 'Kronik tedavide hidroksiüre'];
      const p2 = ['Hipotermi, hipertermi, asidozdan kaçın', 'Hafif hipoksemi/hipovolemiden sakın', '&gt;%50 O₂ · bol hidrasyon · GDFT', 'KD koru · kısa dışında turnikesiz'];
      const p3 = ['Ölümlerin ÇOĞU postoperatiftir', 'Ana risk: hipoksemi ve akciğer', 'Ek O₂ · sıvı · ağrı yönetimi', 'Fizyoterapi + erken mobilizasyon'];
      if (dar) {
        const b1 = blok(S, 10, 10, W - 20, 'Preoperatif hazırlık', p1, { dolgu: 'basic-soft', renk: 'basic' });
        const b2 = blok(S, 10, 10 + b1.h + 10, W - 20, 'İntraoperatif koruma', p2, { dolgu: 'ok-soft', renk: 'ok' });
        const b3 = blok(S, 10, 10 + b1.h + b2.h + 20, W - 20, 'Postoperatif izlem', p3, { dolgu: 'crit-soft', renk: 'crit' });
        s += b1.s + b2.s + b3.s;
      } else {
        const cw = (W - 40) / 3;
        const b1 = blok(S, 10, 16, cw, 'Preoperatif', p1, { dolgu: 'basic-soft', renk: 'basic' });
        const b2 = blok(S, 20 + cw, 16, cw, 'İntraoperatif', p2, { dolgu: 'ok-soft', renk: 'ok' });
        const b3 = blok(S, 30 + cw * 2, 16, cw, 'Postoperatif', p3, { dolgu: 'crit-soft', renk: 'crit' });
        s += b1.s + b2.s + b3.s;
        s += S.kutu(10, 16 + Math.max(b1.h, b2.h, b3.h) + 18, W - 20, 44, {
          yazi: 'Hafif alkaloz oraklaşmayı azaltabilir ama orta solunumsal alkaloz bile serebral kan akımını bozabilir',
          yc: 'k', dolgu: 'warn-soft', renk: 'warn'
        });
      }
    } else {
      if (dar) {
        const b1 = blok(S, 10, 10, W - 20, 'G6PD Eksikliği (X’e bağlı)', ['HMP şantı → NADPH → indirgenmiş glutatyon', 'Eksiklikte Hb çöker (Heinz cisimcikleri)', 'Enfeksiyon, DKA, ilaçlar, bakla tetikler'], { dolgu: 'warn-soft', renk: 'warn' });
        const b2 = blok(S, 10, 10 + b1.h + 10, W - 20, 'Talasemi ve HbC / HbSC / HbE', ['Talasemi: α/β azalır · maksiller hipertrofi', '(trakeal entübasyonu güçleştirebilir)', 'HbC: hedef hücre · HbSC: göz + 3. trim. riski', 'HbE: 2. sık varyant, mikrositoz/hedef hücre'], { dolgu: 'clin-soft', renk: 'clin' });
        s += b1.s + b2.s;
      } else {
        s += S.kutu(10, 14, 130, 46, { yazi: ['Glukoz', '(HMP şantı)'], yc: 'b k', dolgu: 'paper', renk: 'line' });
        s += S.ok([[142, 37], [164, 37]], { renk: 'accent' });
        s += S.kutu(166, 14, 132, 46, { yazi: ['G6PD → NADPH', '(&gt;400 varyant, X-bağlı)'], yc: 'b k', dolgu: 'accent-soft', renk: 'accent' });
        s += S.ok([[300, 37], [322, 37]], { renk: 'accent' });
        s += S.kutu(324, 14, 138, 46, { yazi: ['İndirgenmiş', 'glutatyon (GSH)'], yc: 'b k', dolgu: 'ok-soft', renk: 'ok' });
        s += S.ok([[464, 37], [486, 37]], { renk: 'ok' });
        s += S.kutu(488, 14, 142, 46, { yazi: ['Hb -SH grubunu', 'oksidasyondan korur'], yc: 'b k', dolgu: 'ok-soft', renk: 'ok' });
        s += S.kutu(166, 76, 464, 36, { yazi: 'Eksiklikte: Hb çöker (Heinz cisimcikleri) → yaşlı eritrositlerde hemoliz (kendini sınırlar)', yc: 'k', dolgu: 'crit-soft', renk: 'crit' });
        const b1 = blok(S, 10, 126, 304, 'Talasemi (α / β alt birim eksikliği)', ['Hemoliz + etkisiz hematopoez', 'Kemik iliği hipertrofisi, iskelet değişimi', 'Maksiller hipertrofi → zor entübasyon'], { dolgu: 'clin-soft', renk: 'clin' });
        const b2 = blok(S, 326, 126, 304, 'HbC, HbSC ve HbE', ['HbC: β6 Glu→Liz · kristalleşme, hedef hücre', 'HbSC: göz bulguları + gebelik 3. trim. riski', 'HbE: dünyada 2. sık; β üretimi bozuk, anemi nadir'], { dolgu: 'basic-soft', renk: 'basic' });
        s += b1.s + b2.s;
      }
    }
    return s;
  }

  VIZ.kl25c_orak = (el) => SEKIL.sahne(el, {
    baslik: 'Orak hücre hastalığı, hemoglobinopatiler ve G6PD', vb: [640, 236], vbDar: [360, 385],
    secenek: { id: 'o', ad: 'Konu', liste: [{ d: 'dongu', ad: 'Oraklaşma döngüsü' }, { d: 'kriz', ad: 'Kriz tipleri' }, { d: 'periop', ad: 'Perioperatif' }, { d: 'g6pd', ad: 'Talasemi ve G6PD' }] },
    ciz: orakCiz,
    metin: (p) => ORAK_METIN[p.o]
  });
})();
