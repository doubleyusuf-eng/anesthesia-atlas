(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ortak yardımcı: başlıklı satır kutusu */
  function blok(S, x, y, w, baslik, satirlar, o = {}) {
    const h = 34 + 18 * satirlar.length;
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'paper', renk: o.renk || 'line', w: o.w || 1.6 });
    s += S.t(x + 12, y + 21, baslik, { c: 'b', renk: o.baslikRenk || 'ink' });
    satirlar.forEach((l, j) => { s += S.t(x + 12, y + 43 + 18 * j, l, { c: 'k' }); });
    return { s, h };
  }

  /* ---------- 1) PACU varış, izlem ve devir basamakları ---------- */
  const IZ_AD = ['Varış', 'Periyodik izlem', 'Devir (5 öğe)', 'O₂ ve rejyonal'];
  const IZ_METIN = [
    'PACU’ya varır varmaz hava yolu açıklığı, yaşamsal bulgular, oksijenasyon ve bilinç düzeyi değerlendirilir; en az bir sıcaklık ölçümü, ağrı, bulantı/kusma, hidrasyon ve çıkış (idrar, drenaj, kanama) kontrol edilir. [[K7 s. 2428]]',
    'Kan basıncı, kalp hızı ve solunum sayısı ilk 15 dk veya stabil olana dek en az 5 dk’da bir, sonra 15 dk’da bir ölçülür; SpO₂ ve EKG tüm hastalarda sürekli izlenir, uyanıkta baş kaldırma ve kavrama gücü kontrol edilir. [[K7 s. 2428]]',
    'İlk yaşamsal bulgulardan sonra anestezi uygulayıcısı hemşireye 5 başlıklı devir raporu verir: preoperatif öykü ve iletişim sorunları, intraoperatif olaylar, beklenen sorunlar, PACU ilaç ihtiyacı ve postoperatif istemler. [[K7 s. 2428–2429]]',
    'Genel anesteziden uyanırken tüm hastalara ek O₂ ve SpO₂ sağlanır; yanıt vermeden baş kaldırılırsa obstrüksiyon gelişebileceğinden airway yerinde bırakılır. Rejyonalde duyu/motor gerileme kaydedilir; brakiyal blokta kol korunur, nöroaksiyelde KB ve mesane izlenir. [[K7 s. 2429]]'
  ];

  function izOrtak(S, ak) {
    let s = '';
    const w = S.dar ? 165 : 145;
    IZ_AD.forEach((ad, k) => {
      const on = k === ak;
      const x = S.dar ? 10 + (k % 2) * 175 : 8 + k * 158;
      const y = S.dar ? 8 + Math.floor(k / 2) * 46 : 10;
      s += S.kutu(x, y, w, 36, { yazi: (k + 1) + '. ' + ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5 });
      if (!S.dar && k < 3) s += S.ok([[x + w + 2, y + 18], [x + w + 14, y + 18]], { renk: 'muted' });
    });
    return s;
  }

  function izDetay(S, i) {
    const W = S.w, y0 = S.dar ? 108 : 64, x = 10, w = W - 20;
    let s = '';
    if (i === 0) {
      const a = ['Hava yolu açıklığı', 'Yaşamsal bulgular', 'Oksijenasyon (SpO₂)', 'Bilinç düzeyi'];
      const b = ['En az 1 sıcaklık ölçümü', 'Ağrı, bulantı ve kusma', 'Hidrasyon ve idrar akışı', 'Cerrahi drenaj ve kanama'];
      if (S.dar) {
        const b1 = blok(S, x, y0, w, 'Hemen değerlendir', a, { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit' });
        s += b1.s + blok(S, x, y0 + b1.h + 12, w, 'Kapsamlı kontrol', b, { dolgu: 'clin-soft', renk: 'clin', baslikRenk: 'clin' }).s;
      } else {
        const cw = (w - 14) / 2;
        s += blok(S, x, y0, cw, 'Hemen değerlendir', a, { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit' }).s;
        s += blok(S, x + cw + 14, y0, cw, 'Kapsamlı kontrol', b, { dolgu: 'clin-soft', renk: 'clin', baslikRenk: 'clin' }).s;
      }
      const yt = y0 + (S.dar ? 236 : 126);
      s += S.rozet(W / 2, yt, 'İlk bulgular → hemen devir raporu', { dolgu: 'accent-soft', renk: 'accent' });
    } else if (i === 1) {
      const a = ['KB, KH, SS: en az 5 dk’da bir', 'İlk 15 dk ya da stabil olana dek'];
      const b = ['KB, KH, SS: 15 dk’da bir', 'SpO₂ ve EKG: sürekli izlem'];
      const c = ['Uyanıkta: baş kaldırma ve kavrama gücü (klinik nöromüsküler kontrol)'];
      if (S.dar) {
        const b1 = blok(S, x, y0, w, '0–15 dk (veya stabil olana dek)', a, { dolgu: 'warn-soft', renk: 'warn', baslikRenk: 'warn' });
        const b2 = blok(S, x, y0 + b1.h + 10, w, '15 dk sonrası ve sürekli', b, { dolgu: 'basic-soft', renk: 'basic', baslikRenk: 'basic' });
        s += b1.s + b2.s + blok(S, x, y0 + b1.h + b2.h + 20, w, 'Nöromüsküler kontrol', ['Baş kaldırma · Kavrama gücü'], { dolgu: 'ok-soft', renk: 'ok', baslikRenk: 'ok' }).s;
      } else {
        const cw = (w - 14) / 2;
        const b1 = blok(S, x, y0, cw, '0–15 dk (veya stabil olana dek)', a, { dolgu: 'warn-soft', renk: 'warn', baslikRenk: 'warn' });
        const b2 = blok(S, x + cw + 14, y0, cw, '15 dk sonrası ve sürekli', b, { dolgu: 'basic-soft', renk: 'basic', baslikRenk: 'basic' });
        s += b1.s + b2.s + blok(S, x, y0 + b1.h + 14, w, 'Uyanık hastada klinik değerlendirme', c, { dolgu: 'ok-soft', renk: 'ok', baslikRenk: 'ok' }).s;
      }
    } else if (i === 2) {
      const maddeler = S.dar ? [
        '1. Preop öykü (mental durum, iletişim engeli)',
        '2. İntraop olaylar (anestezi, cerrahi, kan/sıvı, ilaç)',
        '3. Beklenen postoperatif sorunlar',
        '4. PACU’da öngörülen ilaçlar (antibiyotik vb.)',
        '5. İstemler (analjezi, PONV, kateter, sıvı, grafi)'
      ] : [
        '1. Preoperatif öykü (mental durum, dil/işitme/görme/zihinsel iletişim sorunları)',
        '2. İntraoperatif olaylar (anestezi, cerrahi, kan kaybı, sıvı, ilaçlar, komplikasyon)',
        '3. Beklenen postoperatif sorunlar',
        '4. PACU’da ilaç gereksinimi (antibiyotik vb.)',
        '5. Postop istemler: analjezi, PONV, kateter/akut ağrı servisi, sıvı/kan, ventilasyon, SVK grafisi'
      ];
      s += blok(S, x, y0, w, 'PACU hemşiresine 5 maddelik devir raporu', maddeler, { dolgu: 'clin-soft', renk: 'clin', baslikRenk: 'clin' }).s;
    } else {
      const ga = S.dar
        ? ['Uyanmada tüm hastalara ek O₂ + SpO₂', 'CO₂ retansiyonunda dikkatli O₂', 'Baş kalkarken yanıt yoksa airway bırak', 'Aralıklı derin soluma ve öksürme']
        : ['Tüm hastalara ek O₂ + SpO₂', 'CO₂ retansiyonunda O₂ dikkatli verilir', 'Yanıtsızken baş kalkarsa airway bırak', 'Derin soluma / öksürme teşvik edilir'];
      const ra = S.dar
        ? ['Duyu ve motor gerilemeyi kaydet', 'Brakiyal blok: kol yastıklama/uyarı', 'Spinal/epidural: yakın KB + mesane', 'Derin sedasyon/unstabilse ek O₂']
        : ['Duyu ve motor gerileme kaydedilir', 'Brakiyal blok: yastıklama ve uyarı', 'Spinal/epidural: yakın KB, mesane sondası', 'Derin sedasyon/unstabilde ek O₂'];
      if (S.dar) {
        const b1 = blok(S, x, y0, w, 'Genel anestezi sonrası', ga, { dolgu: 'basic-soft', renk: 'basic', baslikRenk: 'basic' });
        s += b1.s + blok(S, x, y0 + b1.h + 12, w, 'Rejyonal anestezi sonrası', ra, { dolgu: 'ok-soft', renk: 'ok', baslikRenk: 'ok' }).s;
      } else {
        const cw = (w - 14) / 2;
        s += blok(S, x, y0, cw, 'Genel anestezi sonrası', ga, { dolgu: 'basic-soft', renk: 'basic', baslikRenk: 'basic' }).s;
        s += blok(S, x + cw + 14, y0, cw, 'Rejyonal anestezi sonrası', ra, { dolgu: 'ok-soft', renk: 'ok', baslikRenk: 'ok' }).s;
      }
    }
    return s;
  }

  VIZ.kl28b_izlem = (el) => SEKIL.adim(el, {
    baslik: 'PACU varış, rutin izlem ve devir basamakları',
    vb: [640, 290], vbDar: [360, 410], oto: false,
    ortak: (S, i) => izOrtak(S, i),
    adimlar: IZ_AD.map((ad, i) => ({ ad, metin: IZ_METIN[i], ciz: (S) => izDetay(S, i) }))
  });

  /* ---------- 2) Opioid yolları: pik analjezi vs solunum depresyonu ---------- */
  const AN_YOL = {
    iv: {
      ad: 'IV Morfin / Hidromorfon',
      olcek: '0–60 dakika izlem',
      etiketler: ['0 dk', '15 dk', '30 dk', '45 dk', '60 dk'],
      anAralik: [0.03, 0.14],
      anEtiket: 'Analjezi piki: dakikalar içinde',
      depAralik: [0.33, 0.50],
      depEtiket: 'Maks. solunum depresyonu: 20–30 dk',
      doz: ['Hidromorfon: 0,25–0,5 mg IV (çocuk 0,015–0,02 mg/kg)', 'Morfin: 2–4 mg IV (çocuk 0,025–0,05 mg/kg)'],
      uyari: ['Küçük dozlarla titre et; aşırı sedasyonla dengele', 'Son parenteral opioid sonrası ≥20–30 dk gözle'],
      metin: 'İntravenöz opioidlerin analjezik etkisi dakikalar içinde pik yapar; ancak morfin ve hidromorfonda maksimum solunum depresyonu 20–30 dk sonraya kadar ortaya çıkmayabilir. Taburculuk öncesi en az 20–30 dk gözlem gerekir. [[K7 s. 2430–2431]][[K7 s. 2435]]'
    },
    im: {
      ad: 'İM Opioid',
      olcek: '0–60 dakika izlem',
      etiketler: ['0 dk', '15 dk', '30 dk', '45 dk', '60 dk'],
      anAralik: [0.17, 0.40],
      anEtiket: 'Gecikmiş/değişken başlangıç: ≥10–20 dk',
      depAralik: [0.55, 1.0],
      depEtiket: 'Gecikmiş solunum depresyonu: 1 saate dek',
      doz: ['İntramüsküler opioid uygulaması dezavantajlıdır', 'Yatan hastalar tam uyandığında PCA başlatılabilir'],
      uyari: ['Başlangıç gecikmeli ve değişken (10–20 dk veya daha uzun)', 'IV titrasyon ve multimodal yaklaşımlar tercih edilir'],
      metin: 'Opioidlerin intramüsküler uygulanması gecikmiş ve değişken etki başlangıcı (10–20 dk veya daha uzun) ile 1 saate kadar gecikmiş solunum depresyonu riski nedeniyle dezavantajlıdır. [[K7 s. 2431]]'
    },
    epf: {
      ad: 'Epidural Fentanil / Sufentanil',
      olcek: 'Epidural kateter bolusu',
      etiketler: ['0', '3', '6', '12', '24 sa'],
      anAralik: [0.02, 0.20],
      anEtiket: 'Erişkinde mükemmel ağrı giderimi',
      depAralik: [0.03, 0.12],
      depEtiket: 'Kitap süre vermez (24 sa izlem morfin için)',
      doz: ['Fentanil 50–100 mcg veya Sufentanil 10–20 mcg', '+ 5–10 mL %0,1 bupivakain epidural bolus'],
      uyari: ['Exparel infiltrasyonu varsa ek LA önlenmeli (LAST)', 'Kateter bakımı için akut ağrı servisiyle koordinasyon'],
      metin: 'Epidural kateter üzerinden 5–10 mL %0,1 bupivakain ile birlikte fentanil (50–100 mcg) veya sufentanil (10–20 mcg) bolusu erişkinlerde mükemmel ağrı giderimi sağlayabilir. [[K7 s. 2431]]'
    },
    epm: {
      ad: 'Epidural Morfin',
      olcek: '0–24 saat yakın izlem',
      etiketler: ['0', '6 sa', '12 sa', '18 sa', '24 sa'],
      anAralik: [0.05, 0.70],
      anEtiket: 'Epidural morfin analjezisi (3–5 mg)',
      depAralik: [0.25, 1.0],
      depEtiket: 'Gecikmiş solunum depresyonu: 24 sa yakın izlem',
      doz: ['Epidural morfin: 3–5 mg', 'Ayrıntı: epidural opioidler dersi (Bölüm 48)'],
      uyari: ['Uygulamadan sonra 24 saat yakın solunum izlemi zorunludur', 'Kronik opioid kullananlarda ağrı uzmanı konsültasyonu yararlıdır'],
      metin: 'Epidural morfin (3–5 mg) etkili analjezi sağlar; ancak gecikmiş solunum depresyonu riski nedeniyle uygulama sonrasında 24 saat yakın izlem gerektirir. [[K7 s. 2431]]'
    }
  };

  function analjeziCiz(S, t, p) {
    const d = AN_YOL[p.y], W = S.w, dar = S.dar;
    const lx = 18, rx = W - 18, tw = rx - lx;
    const axY = 48, anY = 72, depY = 126;
    let s = S.t(lx, 26, d.ad + ' · ' + d.olcek, { c: 'b', renk: 'accent' });
    s += S.cizgi([[lx, axY], [rx, axY]], { renk: 'line', w: 2 });
    d.etiketler.forEach((et, k) => {
      const xx = lx + (tw * k) / (d.etiketler.length - 1);
      s += S.cizgi([[xx, axY - 4], [xx, axY + 4]], { renk: 'muted', w: 1.5 });
      s += S.t(xx, axY - 9, et, { a: k === 0 ? 'start' : k === d.etiketler.length - 1 ? 'end' : 'middle', c: 'k m' });
    });

    const [a1, a2] = d.anAralik;
    const ax1 = lx + a1 * tw, aw = Math.max(24, (a2 - a1) * tw);
    s += S.kutu(ax1, anY, aw, 24, { dolgu: 'ok-soft', renk: 'ok', r: 6, w: 2 });
    s += S.t(dar ? lx : Math.min(rx - 4, ax1), anY - 7, d.anEtiket, { a: 'start', c: 'b k', renk: 'ok' });

    const [d1, d2] = d.depAralik;
    const dx1 = lx + d1 * tw, dw = Math.max(24, (d2 - d1) * tw);
    s += S.kutu(dx1, depY, dw, 24, { dolgu: 'crit-soft', renk: 'crit', r: 6, w: 2 });
    s += S.t(dar ? lx : dx1 + dw > rx - 160 ? rx : dx1, depY - 7, d.depEtiket, { a: !dar && dx1 + dw > rx - 160 ? 'end' : 'start', c: 'b k', renk: 'crit' });

    const yKutu = 172;
    if (dar) {
      const b1 = blok(S, 14, yKutu, W - 28, 'Doz ve uygulama', d.doz, { dolgu: 'clin-soft', renk: 'clin', baslikRenk: 'clin' });
      s += b1.s + blok(S, 14, yKutu + b1.h + 10, W - 28, 'Güvenlik notu', d.uyari, { dolgu: 'warn-soft', renk: 'warn', baslikRenk: 'warn' }).s;
    } else {
      const cw = (W - 42) / 2;
      s += blok(S, 14, yKutu, cw, 'Doz ve uygulama', d.doz, { dolgu: 'clin-soft', renk: 'clin', baslikRenk: 'clin' }).s;
      s += blok(S, 28 + cw, yKutu, cw, 'Güvenlik notu', d.uyari, { dolgu: 'warn-soft', renk: 'warn', baslikRenk: 'warn' }).s;
    }
    return s;
  }

  VIZ.kl28b_analjezi = (el) => SEKIL.sahne(el, {
    baslik: 'Opioid uygulama yoluna göre analjezi ve solunum depresyonu penceresi',
    vb: [640, 270], vbDar: [380, 360],
    secenek: { id: 'y', ad: 'Uygulama yolu', liste: Object.keys(AN_YOL).map((d) => ({ d, ad: AN_YOL[d].ad })) },
    ciz: analjeziCiz,
    metin: (p) => AN_YOL[p.y].metin
  });

  /* ---------- 3) Ajitasyon, hipotermi ve titreme yönetimi ---------- */
  const AJ_AD = ['Ajitasyon: tehlikeler', 'Özgül tedavi', 'Hipotermi ve yük', 'Titreme tedavisi'];
  const AJ_METIN = [
    'Tam uyanmadan önce ağrı huzursuzluk ya da ajitasyon yapabilir; ancak önce hipoksemi, solunumsal/metabolik asidoz, hipotansiyon, mesane distansiyonu ve gizli intraabdominal kanama gibi cerrahi komplikasyonlar dışlanmalıdır. [[K7 s. 2431]]',
    'Atropin/skopolamin santral antikolinerjik deliryumunda IV fizostigmin 1–2 mg (çocuk 0,05 mg/kg) en etkilidir. Sistemik nedenler ve ağrı dışlandıysa süren ajitasyonda aralıklı IV midazolam 0,5–1 mg (çocuk 0,05 mg/kg) verilir; çocukta ebeveyn teması sakinleştirir. [[K7 s. 2431–2432]]',
    'Hipoterminin başlıca nedeni çekirdekten perifere ısı yeniden dağılımıdır; anestezikler vazokonstriksiyonu azaltır. Şiddetli titreme O₂ tüketimi, CO₂ üretimi ve kalp debisini artırır; hipertermi (38–39 °C) ve metabolik asidoz yapabilir; sepsis, alerji ve transfüzyon reaksiyonu dışlanır. [[K7 s. 2434–2435]]',
    'Hipotermi basınçlı sıcak hava cihazıyla tedavi edilir (lamba/battaniye daha az etkilidir). Küçük doz IV meperidin (10–25 mg) titremeyi azaltır veya durdurur; entübe/sedatize hastada normotermi sağlanana dek küçük doz kas gevşetici kullanılabilir. [[K7 s. 2435]]'
  ];

  function ajOrtak(S, ak) {
    let s = '';
    const w = S.dar ? 165 : 145;
    AJ_AD.forEach((ad, k) => {
      const on = k === ak;
      const x = S.dar ? 10 + (k % 2) * 175 : 8 + k * 158;
      const y = S.dar ? 8 + Math.floor(k / 2) * 46 : 10;
      s += S.kutu(x, y, w, 36, { yazi: (k + 1) + '. ' + ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5 });
      if (!S.dar && k < 3) s += S.ok([[x + w + 2, y + 18], [x + w + 14, y + 18]], { renk: 'muted' });
    });
    return s;
  }

  function ajDetay(S, i) {
    const W = S.w, y0 = S.dar ? 108 : 64, x = 10, w = W - 20;
    let s = '';
    if (i === 0) {
      const a = ['Hipoksemi', 'Solunumsal / metabolik asidoz', 'Hipotansiyon'];
      const b = ['Ağrı (tam uyanmadan önce)', 'Mesane distansiyonu', 'Gizli kanama / cerrahi sorun'];
      if (S.dar) {
        const b1 = blok(S, x, y0, w, 'Önce yaşamı tehdit edenler', a, { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit' });
        s += b1.s + blok(S, x, y0 + b1.h + 12, w, 'Diğer acil nedenler', b, { dolgu: 'warn-soft', renk: 'warn', baslikRenk: 'warn' }).s;
      } else {
        const cw = (w - 14) / 2;
        s += blok(S, x, y0, cw, 'Önce yaşamı tehdit edenler', a, { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit' }).s;
        s += blok(S, x + cw + 14, y0, cw, 'Diğer acil nedenler', b, { dolgu: 'warn-soft', renk: 'warn', baslikRenk: 'warn' }).s;
      }
      s += S.rozet(W / 2, y0 + (S.dar ? 200 : 112), 'Katkı: kaygı, antikolinerjik, fenotiyazin, ketamin', { dolgu: 'basic-soft', renk: 'basic' });
    } else if (i === 1) {
      const a = ['Atropin / skopolamin deliryumu:', 'IV fizostigmin 1–2 mg', '(çocukta 0,05 mg/kg)'];
      const b = ['Diğer nedenler dışlandıysa:', 'IV midazolam 0,5–1 mg', '(çocuk 0,05 mg/kg) + ebeveyn teması'];
      if (S.dar) {
        const b1 = blok(S, x, y0, w, 'Santral antikolinerjik etki', a, { dolgu: 'accent-soft', renk: 'accent', baslikRenk: 'accent' });
        s += b1.s + blok(S, x, y0 + b1.h + 12, w, 'Süren ajitasyon ve koruma', b, { dolgu: 'ok-soft', renk: 'ok', baslikRenk: 'ok' }).s;
      } else {
        const cw = (w - 14) / 2;
        s += blok(S, x, y0, cw, 'Santral antikolinerjik etki', a, { dolgu: 'accent-soft', renk: 'accent', baslikRenk: 'accent' }).s;
        s += blok(S, x + cw + 14, y0, cw, 'Süren ajitasyon ve koruma', b, { dolgu: 'ok-soft', renk: 'ok', baslikRenk: 'ok' }).s;
      }
      s += S.rozet(W / 2, y0 + (S.dar ? 200 : 112), 'Kendini yaralamayı önlemek için ekstremite koruması', { dolgu: 'warn-soft', renk: 'warn' });
    } else if (i === 2) {
      const a = ['Çekirdek → perifer ısı dağılımı (başlıca)', 'Soğuk oda, geniş yara, soğuk sıvı/gaz', 'Anestezikler vazokonstriksiyonu azaltır'];
      const b = ['↑ O₂ tüketimi, ↑ CO₂ üretimi, ↑ kalp debisi', '38–39 °C hipertermi ve metabolik asidoz', 'Miyokard iskemisi, aritmi, koagülopati'];
      if (S.dar) {
        const b1 = blok(S, x, y0, w, 'Hipotermi mekanizması', a, { dolgu: 'basic-soft', renk: 'basic', baslikRenk: 'basic' });
        s += b1.s + blok(S, x, y0 + b1.h + 12, w, 'Fizyolojik yük ve zararlar', b, { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit' }).s;
      } else {
        const cw = (w - 14) / 2;
        s += blok(S, x, y0, cw, 'Hipotermi mekanizması', a, { dolgu: 'basic-soft', renk: 'basic', baslikRenk: 'basic' }).s;
        s += blok(S, x + cw + 14, y0, cw, 'Fizyolojik yük ve zararlar', b, { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit' }).s;
      }
      s += S.rozet(W / 2, y0 + (S.dar ? 200 : 112), 'Dışla: bakteriyemi/sepsis · ilaç alerjisi · transfüzyon reaksiyonu', { dolgu: 'warn-soft', renk: 'warn' });
    } else {
      const a = ['Basınçlı sıcak hava cihazı (en etkili)', 'Isıtıcı lamba / battaniye daha zayıf', 'Amaç: vücut ısısını normale getirmek'];
      const b = ['IV meperidin: 10–25 mg (titremeyi durdurur)', 'Entübe/sedatize hasta: normotermiye dek', 'küçük doz kas gevşetici verilebilir'];
      if (S.dar) {
        const b1 = blok(S, x, y0, w, 'Aktif yeniden ısıtma', a, { dolgu: 'warn-soft', renk: 'warn', baslikRenk: 'warn' });
        s += b1.s + blok(S, x, y0 + b1.h + 12, w, 'Farmakolojik kontrol', b, { dolgu: 'ok-soft', renk: 'ok', baslikRenk: 'ok' }).s;
      } else {
        const cw = (w - 14) / 2;
        s += blok(S, x, y0, cw, 'Aktif yeniden ısıtma', a, { dolgu: 'warn-soft', renk: 'warn', baslikRenk: 'warn' }).s;
        s += blok(S, x + cw + 14, y0, cw, 'Farmakolojik kontrol', b, { dolgu: 'ok-soft', renk: 'ok', baslikRenk: 'ok' }).s;
      }
    }
    return s;
  }

  VIZ.kl28b_ajit_titreme = (el) => SEKIL.adim(el, {
    baslik: 'Postoperatif ajitasyon, hipotermi ve titreme yönetimi',
    vb: [640, 270], vbDar: [360, 410], oto: false,
    ortak: (S, i) => ajOrtak(S, i),
    adimlar: AJ_AD.map((ad, i) => ({ ad, metin: AJ_METIN[i], ciz: (S) => ajDetay(S, i) }))
  });

  /* ---------- 4) Apfel PONV skoru eğrisi (SEKIL.grafik) ---------- */
  const APFEL = [10, 21, 39, 61, 79];
  const apfelY = (x) => {
    const i = Math.min(3, Math.max(0, Math.floor(x)));
    const f = x - i;
    return APFEL[i] + (APFEL[i + 1] - APFEL[i]) * f;
  };
  const APFEL_ONERI = [
    ['0 etken · Düşük risk (%10)', 'Herkese rutin profilaksi tartışmalıdır; günübirlik hastalar gibi gruplarda maliyet etkin görünür.'],
    ['1 etken · Düşük–orta risk (%21)', 'Profilaksi kararı hasta grubuna göre verilir; günübirlik hastalarda herkese profilaksi maliyet etkin görünür.'],
    ['2 etken · Orta–yüksek risk (%39)', 'Birden fazla risk etkeni: profilaksi verilmelidir; farklı reseptörlere etki eden 2–3 ajan tek ajandan etkilidir.'],
    ['3 etken · Yüksek risk (%61)', 'Çoklu ajan profilaksisi (ör. 5-HT₃ antagonisti + deksametazon); propofol anestezisi PONV insidansını azaltır.'],
    ['4 etken · Çok yüksek risk (%79)', 'Farklı reseptörlere etki eden 2–3 ajan; opioidler riski artırır, propofol azaltır.']
  ];

  VIZ.kl28b_apfel = (el) => SEKIL.grafik(el, {
    baslik: 'Apfel risk etkeni sayısına göre PONV olasılığı ve profilaksi',
    vb: [640, 340], vbDar: [380, 390],
    x: { min: 0, max: 4, ad: 'Apfel risk etkeni sayısı', adimlar: [0, 1, 2, 3, 4] },
    y: { min: 0, max: 100, ad: 'Tahmini PONV olasılığı (%)', adimlar: [0, 20, 40, 60, 80, 100] },
    param: [{ id: 'r', ad: 'Apfel risk etkeni sayısı', min: 0, max: 4, adim: 1, deger: 2, birim: 'etken' }],
    bolgeler: () => [
      { x1: 0, x2: 1, renk: 'ok-soft', ad: 'Düşük' },
      { x1: 1, x2: 2, renk: 'warn-soft', ad: 'Orta' },
      { x1: 2, x2: 4, renk: 'crit-soft', ad: 'Yüksek risk' }
    ],
    egriler: [{ f: apfelY, renk: 'accent', w: 3, ad: 'Apfel eğrisi', adYer: 0.87 }],
    dikey: (p) => [{ x: p.r, renk: p.r >= 3 ? 'crit' : p.r >= 2 ? 'warn' : 'ok' }],
    noktalar: (p) => [{ x: p.r, y: APFEL[p.r], ad: '%' + APFEL[p.r], renk: p.r >= 3 ? 'crit' : p.r >= 2 ? 'warn' : 'ok' }],
    ek: (S, p, X, Y) => {
      const bx = X(0.08), by = Y(88), bw = S.dar ? X(2.25) - bx : X(2.05) - bx, bh = S.dar ? 94 : 80;
      const col = p.r >= 3 ? 'crit' : p.r >= 2 ? 'warn' : 'ok';
      let s = S.kutu(bx, by, bw, bh, { dolgu: 'paper', renk: col, w: 1.8 });
      s += S.t(bx + 10, by + 20, '4 Apfel etkeni:', { c: 'b k', renk: col });
      const etkenler = S.dar
        ? ['• Kadın cinsiyet', '• Sigara içmeme', '• PONV/taşıt tutması', '• Postop opioid']
        : ['• Kadın cinsiyet  • Sigara içmeme', '• PONV veya taşıt tutması öyküsü', '• Postoperatif opioid kullanımı'];
      etkenler.forEach((l, k) => { s += S.t(bx + 10, by + 39 + k * 17, l, { c: 'k' }); });
      return s;
    },
    okuma: (p) => `<b>${APFEL_ONERI[p.r][0]}.</b> ${APFEL_ONERI[p.r][1]} Birden fazla risk etkeni olan hastalarda farklı reseptörlere etki eden iki ya da üç ajanın birlikte kullanımı tek ajandan daha etkilidir. [[K7 s. 2432–2434]]`
  });

  /* ---------- 5) Etkileşimli Modifiye Aldrete Skorlayıcısı ---------- */
  const ALD = [
    {
      id: 'oks', adMod: 'Oksijenasyon', adOzg: 'Renk',
      mod: ['Oksijenle SpO₂ <%90', 'Oksijenle SpO₂ >%90', 'Oda havasında SpO₂ >%92'],
      ozg: ['Siyanotik', 'Soluk veya koyu renkli', 'Pembe']
    },
    {
      id: 'sol', adMod: 'Solunum', adOzg: 'Solunum',
      mod: ['Apne', 'Dispneik, yüzeyel veya kısıtlı', 'Derin solur ve rahatça öksürür'],
      ozg: ['Apne veya obstrüksiyon', 'Yüzeyel ama yeterli gaz değişimi', 'Derin soluyabilir ve öksürebilir']
    },
    {
      id: 'dol', adMod: 'Dolaşım', adOzg: 'Dolaşım',
      mod: ['KB normalden ±>50 mmHg sapar', 'KB normalden ±20–50 mmHg sapar', 'KB normalin ±20 mmHg içinde'],
      ozg: ['KB normalden >%50 sapar', 'KB normalden %20–50 sapar', 'KB normalden ≤%20 sapar']
    },
    {
      id: 'bil', adMod: 'Bilinç', adOzg: 'Bilinç',
      mod: ['Yanıt vermiyor', 'Seslenildiğinde uyandırılabilir', 'Tamamen uyanık'],
      ozg: ['Yanıt yok', 'Uyandırılabilir, kolayca uykuya dalar', 'Uyanık, uyanıklığı yerinde, oryante']
    },
    {
      id: 'akt', adMod: 'Aktivite', adOzg: 'Aktivite',
      mod: ['Hareket yok', 'İki ekstremitesini hareket ettirir', 'Tüm ekstremitelerini hareket ettirir'],
      ozg: ['Hareket yok', 'İki ekstremitesini hareket ettirir', 'Tüm ekstremitelerini hareket ettirir']
    }
  ];

  function aldreteCiz(S, t, p) {
    const W = S.w, dar = S.dar, mod = p.tip === 'mod';
    let top = 0;
    let s = '';
    const rh = dar ? 58 : 42, gap = 8, y0 = 10;
    ALD.forEach((o, k) => {
      const v = p[o.id];
      top += v;
      const col = v === 2 ? 'ok' : v === 1 ? 'warn' : 'crit';
      const y = y0 + k * (rh + gap);
      const bas = mod ? o.adMod : o.adOzg;
      const acik = (mod ? o.mod : o.ozg)[v];
      s += S.kutu(10, y, W - 20, rh, { dolgu: col + '-soft', renk: col, w: 1.6 });
      if (dar) {
        s += S.t(22, y + 21, bas, { c: 'b', renk: col });
        s += S.t(22, y + 43, acik, { c: 'k' });
        s += S.rozet(W - 44, y + 20, v + ' p', { dolgu: 'paper', renk: col, yazi: col });
      } else {
        s += S.t(24, y + 26, bas, { c: 'b', renk: col });
        s += S.t(152, y + 26, acik);
        s += S.rozet(W - 50, y + 21, v + ' puan', { dolgu: 'paper', renk: col, yazi: col });
      }
    });

    const yb = y0 + ALD.length * (rh + gap) + 6;
    const gecti = top >= 9;
    const bCol = top === 10 ? 'ok' : gecti ? 'accent' : 'crit';
    const durum = top === 10
      ? '10/10 · İdeal PACU taburculuk puanı'
      : gecti
        ? '9/10 · Asgari taburculuk eşiği sağlandı'
        : `${top}/10 · Taburculuk eşiği (<9) sağlanmadı`;
    s += S.kutu(10, yb, W - 20, dar ? 72 : 58, { dolgu: bCol + '-soft', renk: bCol, w: 2.2 });
    if (dar) {
      s += S.t(W / 2, yb + 24, durum, { a: 'middle', c: 'b', renk: bCol });
      s += S.t(W / 2, yb + 48, 'Son parenteral opioid sonrası ≥20–30 dk gözle', { a: 'middle', c: 'k m' });
    } else {
      s += S.t(24, yb + 26, durum, { c: 'b', renk: bCol });
      s += S.t(24, yb + 46, 'İdeal 10, en az 9 puan gerekir; son parenteral opioid sonrası ≥20–30 dk gözle.', { c: 'k m' });
    }
    return s;
  }

  VIZ.kl28b_aldrete = (el) => {
    const viz = el.closest('.viz');
    if (viz) viz.classList.add('kl28b-ald');
    return SEKIL.sahne(el, {
      baslik: 'Etkileşimli Modifiye Aldrete derlenme skorlayıcısı',
      vb: [640, 330], vbDar: [380, 420],
      secenek: { id: 'tip', ad: 'Aldrete ölçüt sistemi', liste: [{ d: 'mod', ad: 'Değiştirilmiş (SpO₂)' }, { d: 'ozg', ad: 'Özgün (Renk)' }] },
      param: ALD.map((o) => ({ id: o.id, ad: o.adMod, min: 0, max: 2, adim: 1, deger: 2, birim: 'puan' })),
      ciz: aldreteCiz,
      metin: (p) => {
        const top = ALD.reduce((a, o) => a + p[o.id], 0);
        return `<b>Toplam Aldrete puanı: ${top}/10.</b> İdeal olarak 10 puan hedeflenir; PACU taburculuğu için en az 9 puan gereklidir. Yoğun bakıma nakledilecek hastaların tüm ölçütleri karşılaması şart değildir. [[K7 s. 2436]]`;
      }
    });
  };
})();
