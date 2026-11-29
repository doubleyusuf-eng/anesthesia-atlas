(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* Uzun satırları kutu genişliğine göre böler (px taşmasını önler). */
  function sar(satirlar, maxKar) {
    const out = [];
    satirlar.forEach((metin) => {
      if (metin.length <= maxKar) { out.push(metin); return; }
      const kel = metin.split(' ');
      let cur = '';
      kel.forEach((k) => {
        if (!cur) cur = k;
        else if (cur.length + 1 + k.length <= maxKar) cur += ' ' + k;
        else { out.push(cur); cur = k; }
      });
      if (cur) out.push(cur);
    });
    return out;
  }

  /* Ortak yardımcı: başlıklı, madde satırlı kutu. Yükseklik döner. */
  function blok(S, x, y, w, baslik, satirlar, o = {}) {
    const lh = o.lh || (S.dar ? 19 : 18);
    const maxKar = Math.max(20, Math.floor((w - 24) / (S.dar ? 8.1 : 7.0)));
    const sat = sar(satirlar, maxKar);
    const h = 36 + lh * sat.length;
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'clin-soft', renk: o.renk || 'clin', w: o.w || 1.6 });
    s += S.t(x + 12, y + 22, baslik, { c: 'b', renk: o.baslikRenk });
    sat.forEach((l, j) => {
      s += S.t(x + 12, y + 44 + lh * j, l, { c: o.yc || 'k' });
    });
    return { s, h };
  }

  /* ---------- 1) Adrenal eksen ve aldosteron ayrımı ---------- */
  const ADR_SEC = [
    { d: 'korteks', ad: 'Korteks ve medulla' },
    { d: 'primer', ad: 'Primer hiperaldosteronizm' },
    { d: 'sekonder', ad: 'Sekonder hiperaldosteronizm' },
    { d: 'eksik', ad: 'Mineralokortikoid eksikliği' }
  ];
  const ADR_METIN = {
    korteks: 'Adrenal korteks aldosteron, kortizol (stres yokken ≈20 mg/gün) ve androjenler salgılar; medulla ise %80’i epinefrin olmak üzere katekolamin üretir ve sempatik kolinerjik liflerle uyarılır. [[K7 s. 1426–1427]]',
    primer: 'Tek taraflı adenom (Conn sendromu), iki taraflı hiperplazi veya nadiren karsinom renin artışından bağımsız aldosteron fazlalığı yapar; hipokalemi, hipertansiyon ve artmış aldosteron/renin oranı tipiktir. [[K7 s. 1428]]',
    sekonder: 'Konjestif kalp yetersizliği, asitli siroz, nefrotik sendrom veya renal arter stenozu renin–anjiyotensin sistemini uyarır; primerden farklı olarak plazma renin aktivitesi de yükselmiştir. [[K7 s. 1428]]',
    eksik: 'Her iki adrenal bezin atrofisi veya yıkımı mineralokortikoid ve glukokortikoidlerin birlikte eksikliğine yol açar; izole mineralokortikoid eksikliği hemen hemen hiç görülmez. [[K7 s. 1428]]'
  };
  function adrenalCiz(S, t, p) {
    const W = S.w, dar = S.dar, m = p.m;
    let s = '';
    if (m === 'korteks') {
      const cw = dar ? W - 20 : 298;
      const b1 = blok(S, 10, 10, cw, 'Adrenal korteks (dış)', [
        'Aldosteron → Na⁺/su tutar, K⁺/H⁺ atar',
        'Kortizol (20 mg/gün) → glukoz ↑, damar',
        'Androjenler → anesteziye etkisi yok'
      ], { dolgu: 'basic-soft', renk: 'basic' });
      const y2 = dar ? 10 + b1.h + 10 : 10;
      const x2 = dar ? 10 : 326;
      const b2 = blok(S, x2, y2, cw, 'Adrenal medulla (iç)', [
        '%80 epinefrin, az norepinefrin/dopamin',
        'Uyaran: sempatik kolinerjik lifler',
        'Cerrahi, kanama, hipoksemi, ağrı, hipotermi'
      ], { dolgu: 'clin-soft', renk: 'clin' });
      const y3 = (dar ? y2 + b2.h : 10 + Math.max(b1.h, b2.h)) + 14;
      s += b1.s + b2.s;
      s += S.kutu(10, y3, W - 20, dar ? 68 : 56, {
        yazi: dar
          ? ['Aldosteron uyaranları: AT-III,', 'ACTH, asidoz ve hiperkalemi']
          : 'Aldosteron uyaranları: anjiyotensin III, ACTH, metabolik asidoz ve hiperkalemi',
        dolgu: 'accent-soft', renk: 'accent', yc: 'b k'
      });
      return s;
    }

    const prim = m === 'primer', sek = m === 'sekonder', eks = m === 'eksik';
    const renRenk = sek ? 'crit' : 'ok';
    const aldRenk = eks ? 'warn' : 'crit';
    if (dar) {
      s += S.kutu(10, 10, 162, 54, {
        yazi: ['Plazma renini', sek ? '↑ YÜKSEK' : prim ? '↓ BASKILI' : '—'],
        dolgu: sek ? 'crit-soft' : 'paper', renk: sek ? 'crit' : 'line', yc: 'b k'
      });
      s += S.kutu(188, 10, 162, 54, {
        yazi: ['Aldosteron', eks ? '↓ EKSİK' : '↑ YÜKSEK'],
        dolgu: eks ? 'warn-soft' : 'crit-soft', renk: aldRenk, yc: 'b k'
      });
      s += S.ok([[91, 64], [91, 88]], { renk: sek ? 'crit' : 'muted', kesik: prim });
      s += S.kutu(10, 90, 340, 64, {
        yazi: prim
          ? ['Conn adenomu / hiperplazi', 'Aldosteron/Renin oranı ↑']
          : sek
            ? ['KKY · Siroz · Nefrotik · RAS', 'Renin kaynaklı uyarı']
            : ['İki taraflı bez yıkımı', 'Kortizolle birlikte eksik'],
        dolgu: 'accent-soft', renk: 'accent', yc: 'b k'
      });
      s += blok(S, 10, 170, 340, 'Klinik ve hazırlık', eks
        ? ['Hiperkalemi, hiponatremi, asidoz', 'Hipovolemi ve hipotansiyon', 'İzole eksiklik neredeyse görülmez']
        : ['Hipokalemi ve metabolik alkaloz', 'Hipertansiyon (sıvı tutulumu)', 'Spironolakton + ortostatizm'],
        { dolgu: eks ? 'warn-soft' : 'clin-soft', renk: eks ? 'warn' : 'clin' }).s;
    } else {
      s += S.kutu(16, 16, 176, 62, {
        yazi: ['Böbrek · Renin / AT-III', sek ? '↑ Renin aktivitesi artmış' : prim ? '↓ Renin baskılanmış' : '—'],
        dolgu: sek ? 'crit-soft' : 'paper', renk: sek ? 'crit' : 'line', yc: 'b k'
      });
      s += S.ok([[192, 47], [234, 47]], { renk: renRenk, kesik: prim, w: 2.2 });
      s += S.kutu(236, 16, 180, 62, {
        yazi: ['Adrenal korteks', eks ? '↓ Aldosteron + Kortizol' : '↑ Aşırı aldosteron'],
        dolgu: eks ? 'warn-soft' : 'accent-soft', renk: eks ? 'warn' : 'accent', yc: 'b k'
      });
      s += S.ok([[416, 47], [456, 47]], { renk: aldRenk, w: 2.2 });
      s += S.kutu(458, 16, 166, 62, {
        yazi: ['Distal nefron', eks ? 'Na⁺ kaybı · K⁺/H⁺ tutulumu' : 'Na⁺/su tutar · K⁺/H⁺ atar'],
        dolgu: 'clin-soft', renk: 'clin', yc: 'b k'
      });
      const det = blok(S, 16, 102, 608,
        prim ? 'Primer hiperaldosteronizm (ör. Conn adenomu)' : sek ? 'Sekonder hiperaldosteronizm' : 'Mineralokortikoid eksikliği',
        eks
          ? [
              'Her iki adrenal bezin atrofisi veya yıkımı → kombine eksiklik',
              'Hiponatremi, hipovolemi, hipotansiyon, hiperkalemi ve metabolik asidoz',
              'İzole mineralokortikoid eksikliği neredeyse hiç görülmez'
            ]
          : [
              prim ? 'Neden: tek taraflı adenom, iki taraflı hiperplazi veya nadir karsinom' : 'Neden: KKY, asitli siroz, nefrotik sendrom, renal arter stenozu',
              prim ? 'Laboratuvar: yüksek aldosteron, düşük renin → artmış aldosteron/renin oranı' : 'Laboratuvar: aldosteron da plazma renin aktivitesi de yüksek',
              'Anestezi hazırlığı: preoperatif spironolakton ile K⁺/HT düzelt, ortostatizmle hacmi değerlendir'
            ],
        { dolgu: eks ? 'warn-soft' : 'paper', renk: eks ? 'warn' : 'line' });
      s += det.s;
      s += S.rozet(320, 256, eks ? 'Kombine yetmezlikte değerlendir' : 'RAAS blokajı sağkalımı artırır', { dolgu: 'ok-soft', renk: 'ok' });
    }
    return s;
  }
  VIZ.kl14c_adrenal = (el) => SEKIL.sahne(el, {
    baslik: 'Adrenal eksen ve aldosteron ayrımı', vb: [640, 290], vbDar: [360, 320],
    secenek: { id: 'm', ad: 'Durum seçin', liste: ADR_SEC },
    ciz: adrenalCiz, metin: (p) => ADR_METIN[p.m]
  });

  /* ---------- 2) Kortizol dengesi ve perioperatif stres dozu ---------- */
  const ST_AD = ['Cushing sendromu', 'Primer ve sekonder', 'Addison krizi', 'Stres dozu rejimi'];
  const ST_METIN = [
    'Cushing sendromu ekzojen steroid, adrenal adenom, ektopik ACTH veya hipofiz adenomuna (Cushing hastalığı) bağlıdır; hacim yükü ve hipokalemik alkaloz düzeltilmeli, osteoporozda pozisyon kırıklarından kaçınılmalıdır. [[K7 s. 1429]]',
    'Primer adrenal yetersizlikte (Addison) hem aldosteron hem kortizol eksiktir; en sık nedeni önceki ekzojen steroid kullanımı olan sekonder yetersizlikte ise aldosteron korunduğundan sıvı-elektrolit bozukluğu beklenmez. [[K7 s. 1429–1430]]',
    'Stres dönemlerinde yetersiz steroid alan bağımlı hastalarda ve etomidat infüzyonu uygulananlarda ateş, karın ağrısı, ortostatik hipotansiyon ve resüsitasyona dirençli şokla seyreden Addison krizi tetiklenebilir. [[K7 s. 1430]]',
    'Son 12 ayda 2 haftadan uzun süre günlük ≥5 mg prednizon eşdeğeri steroid alanlara (oral, inhaler, topikal) perioperatif destek verilir; geleneksel 100 mg/8 sa rejimine karşı diyabetlilerde düşük doz (25 mg + 100 mg/24 sa) uygundur. [[K7 s. 1430]]'
  ];
  function stKutular(S, ak) {
    let s = '';
    const w = S.dar ? 165 : 145;
    ST_AD.forEach((ad, k) => {
      const on = k === ak;
      const x = S.dar ? 10 + (k % 2) * 175 : 8 + k * 158;
      const y = S.dar ? 8 + Math.floor(k / 2) * 44 : 10;
      s += S.kutu(x, y, w, 34, { yazi: ad, yc: 'b k', dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5 });
      if (!S.dar && k < 3) s += S.ok([[x + w + 1, y + 17], [x + w + 13, y + 17]], { renk: 'muted' });
    });
    return s;
  }
  function stDetay(S, i) {
    const W = S.w, dar = S.dar, y0 = dar ? 102 : 62, x = 10, w = W - 20;
    if (i === 0) {
      return blok(S, x, y0, w, dar ? 'Cushing: anestezi noktaları' : 'Glukokortikoid fazlalığı ve anestezi noktaları', [
        'Kas güçsüzlüğü, osteoporoz, santral obezite, stria, HT',
        'Mineralokortikoid etki → hacim yükü ve hipokalemik alkaloz',
        'Pozisyonda kırık riski; ekzojen olguda stres steroidi gerekir',
        'Adrenalektomi: 100 mg/8 sa İV hidrokortizon; kanama ve pnömotoraks'
      ], { dolgu: 'clin-soft', renk: 'clin' }).s;
    }
    if (i === 1) {
      const p = ['Kortizol ↓ VE Aldosteron ↓', 'Hiponatremi, hiperkalemi', 'Hipovolemi, metabolik asidoz', 'Hipoglisemi, kilo kaybı'];
      const sec = ['ACTH ↓ → Yalnız kortizol ↓', 'Aldosteron genellikle yeterli', 'Sıvı-elektrolit bozukluğu yok', 'En sık neden: ekzojen steroid'];
      if (dar) {
        const a = blok(S, x, y0, w, 'Primer (Addison)', p, { dolgu: 'crit-soft', renk: 'crit' });
        return a.s + blok(S, x, y0 + a.h + 10, w, 'Sekonder (hipofizer)', sec, { dolgu: 'basic-soft', renk: 'basic' }).s;
      }
      const cw = (w - 14) / 2;
      return blok(S, x, y0, cw, 'Primer (Addison)', p, { dolgu: 'crit-soft', renk: 'crit' }).s +
        blok(S, x + cw + 14, y0, cw, 'Sekonder (hipofizer)', sec, { dolgu: 'basic-soft', renk: 'basic' }).s;
    }
    if (i === 2) {
      const b1 = blok(S, x, y0, w, 'Tetikleyiciler', [
        'Stres (cerrahi, travma, enfeksiyon) + eksik steroid',
        'Etomidat infüzyonu verilen hastalar'
      ], { dolgu: 'warn-soft', renk: 'warn' });
      let s = b1.s;
      s += S.ok([[W / 2, y0 + b1.h + 2], [W / 2, y0 + b1.h + 20]], { renk: 'crit', w: 2.2 });
      s += blok(S, x, y0 + b1.h + 22, w, 'Acil tablo: Addison krizi', [
        'Ateş, karın ağrısı, ortostatik hipotansiyon',
        'Resüsitasyona yanıtsız dolaşım şokuna ilerler'
      ], { dolgu: 'crit-soft', renk: 'crit' }).s;
      return s;
    }
    const g = ['100 mg İV hidrokortizon / 8 saat', 'Ameliyat sabahından başlar', 'Maksimal stres >300 mg/gün temelli'];
    const d = ['İndüksiyonda 25 mg İV hidrokortizon', 'Sonraki 24 saatte 100 mg infüzyon', 'Diyabetlilerde glukoz için uygun'];
    let s = S.rozet(W / 2, y0 + 10, dar ? '≥5 mg prednizon >2 hf (son 12 ay)' : 'Ölçüt: son 12 ayda >2 hafta ≥5 mg prednizon eşdeğeri (her yol)', { dolgu: 'accent-soft', renk: 'accent' });
    if (dar) {
      const a = blok(S, x, y0 + 28, w, 'Geleneksel rejim', g, { dolgu: 'paper', renk: 'line' });
      return s + a.s + blok(S, x, y0 + 36 + a.h, w, 'Alternatif düşük doz', d, { dolgu: 'ok-soft', renk: 'ok' }).s;
    }
    const cw = (w - 14) / 2;
    return s + blok(S, x, y0 + 32, cw, 'Geleneksel rejim', g, { dolgu: 'paper', renk: 'line' }).s +
      blok(S, x + cw + 14, y0 + 32, cw, 'Alternatif düşük doz', d, { dolgu: 'ok-soft', renk: 'ok' }).s;
  }
  VIZ.kl14c_steroid = (el) => SEKIL.adim(el, {
    baslik: 'Kortizol dengesi ve perioperatif stres dozu', vb: [640, 260], vbDar: [360, 385], oto: false,
    adimlar: ST_AD.map((ad, i) => ({ ad, metin: ST_METIN[i], ciz: (S) => stDetay(S, i) })),
    ortak: (S, i) => stKutular(S, i)
  });

  /* ---------- 3) Feokromositoma yönetim zaman çizelgesi ---------- */
  const FEO_AD = ['1. α-Blokaj', '2. β-Blokaj sırası', '3. İndüksiyon & kriz', '4. Ligasyon sonrası'];
  const FEO_METIN = [
    'Fenoksibenzamin ile preoperatif α-blokaj hipertansiyonu düzeltir ve ağır kronik hipovoleminin yerine konmasını sağlar; hacim genişledikçe hematokritin düşmesi altta yatan anemiyi açığa çıkarabilir. [[K7 s. 1431]]',
    'β-bloker yalnızca α-blokaj iyice sağlandıktan sonra kalp hızını kontrol etmek için başlanır; α-blokaj olmadan β-blokaj verilmesi feokromositomalı hastada yıkıcı hipertansiyonu başlatabilir. [[K7 s. 1431]]',
    'İnvaziv arteriyel basınç izlemi şarttır ve entübasyon derin genel anestezi sağlanmadan denenmez; krizde fentolamin, nitroprussid, nikardipin veya klevidipin kullanılır, efedrin, büyük ketamin bolusu, halotan ve yüksek doz morfin ile atrakuryumdan kaçınılır. [[K7 s. 1432]]',
    'Tümör veni bağlanınca hipovolemi, süren adrenerjik blokaj ve yüksek katekolaminlerin ani kesilmesiyle hipotansiyon gelişir; hacim ekokardiyografiyle değerlendirilir ve fenilefrin veya norepinefrin infüzyonu sıklıkla gerekir. [[K7 s. 1432]]'
  ];
  function feoKutular(S, ak) {
    let s = '';
    const w = S.dar ? 165 : 145;
    FEO_AD.forEach((ad, k) => {
      const on = k === ak;
      const x = S.dar ? 10 + (k % 2) * 175 : 8 + k * 158;
      const y = S.dar ? 8 + Math.floor(k / 2) * 44 : 10;
      s += S.kutu(x, y, w, 34, { yazi: ad, yc: 'b k', dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5 });
      if (!S.dar && k < 3) s += S.ok([[x + w + 1, y + 17], [x + w + 13, y + 17]], { renk: 'muted' });
    });
    return s;
  }
  function feoDetay(S, i) {
    const W = S.w, dar = S.dar, y0 = dar ? 102 : 62, x = 10, w = W - 20;
    if (i === 0) {
      return blok(S, x, y0, w, 'Preoperatif hazırlık hedefleri', [
        'İlaç: fenoksibenzamin (nonkompetitif α-bloker)',
        'İzlem: istirahat KB, ortostatizm, ektopi, EKG iskemi',
        'Plazma hacmi ve eritrosit kitlesi ↓ → kronik hipovolemi',
        'Hacim dolunca hematokrit düşer → gizli anemi ortaya çıkar'
      ], { dolgu: 'basic-soft', renk: 'basic' }).s;
    }
    if (i === 1) {
      let s = S.kutu(x, y0, w, dar ? 56 : 50, {
        yazi: dar ? ['DOĞRU SIRA:', 'Önce α-blokaj → Sonra β-blokaj'] : 'DOĞRU SIRA: Önce α-blokaj → Sonra β-blokaj',
        dolgu: 'ok-soft', renk: 'ok', yc: 'b k'
      });
      s += S.kutu(x, y0 + (dar ? 66 : 62), w, 64, {
        yazi: dar
          ? ['TEHLİKE: α olmadan β-blokaj', '→ Yıkıcı hipertansiyon']
          : 'TEHLİKE: α-blokaj olmadan β-blokaj → karşılanmamış α etkiyle yıkıcı hipertansiyon',
        dolgu: 'crit-soft', renk: 'crit', yc: 'b k'
      });
      return s;
    }
    if (i === 2) {
      const a = ['Arter kanülü (kalp hastalığında santral hat + TEE)', 'Derin anestezi (± trakeal LA) sonrası entübasyon', 'Tedavi: fentolamin, nitroprussid, nikardipin, klevidipin'];
      const b = ['Kaçın: efedrin, hipoventilasyon, yüksek ketamin', 'Kaçın: halotan (aritmojenik duyarlılık)', 'Kaçın: yüksek doz atrakuryum / morfin (histamin)'];
      if (dar) {
        const k1 = blok(S, x, y0, w, 'İzlem ve kriz tedavisi', a, { dolgu: 'clin-soft', renk: 'clin' });
        return k1.s + blok(S, x, y0 + k1.h + 10, w, 'Kaçınılanlar', b, { dolgu: 'crit-soft', renk: 'crit' }).s;
      }
      const cw = (w - 14) / 2;
      return blok(S, x, y0, cw, 'İzlem ve kriz tedavisi', a, { dolgu: 'clin-soft', renk: 'clin' }).s +
        blok(S, x + cw + 14, y0, cw, 'Kaçınılanlar', b, { dolgu: 'crit-soft', renk: 'crit' }).s;
    }
    return blok(S, x, y0, w, dar ? 'Ven ligasyonu sonrası hipotansiyon' : 'Tümör veni bağlanınca gelişen hipotansiyon', [
      'Neden: hipovolemi + süren blokaj + katekolamin kesilmesi',
      'Hacim kılavuzu: eko veya noninvaziv debi/atım hacmi',
      'Vazopresör: fenilefrin veya norepinefrin infüzyonu',
      'Postoperatif HT nadirdir → çıkarılmamış gizli tümör'
    ], { dolgu: 'warn-soft', renk: 'warn' }).s;
  }
  VIZ.kl14c_feo = (el) => SEKIL.adim(el, {
    baslik: 'Feokromositoma yönetim zaman çizelgesi', vb: [640, 260], vbDar: [360, 415], oto: false,
    adimlar: FEO_AD.map((ad, i) => ({ ad, metin: FEO_METIN[i], ciz: (S) => feoDetay(S, i) })),
    ortak: (S, i) => feoKutular(S, i)
  });

  /* ---------- 4) Morbid obezite: VKİ, solunum, doz ve OSA ---------- */
  const OB_SEC = [
    { d: 'mekanik', ad: 'Solunum ve pozisyon' },
    { d: 'ilac', ad: 'İlaç ve nöroaksiyel doz' },
    { d: 'osa', ad: 'OSA ve postop dönem' }
  ];
  function obSinif(v) {
    if (v > 40) return ['İleri (morbid) obezite (>40)', 'crit'];
    if (v >= 30) return ['Obezite (≥30)', 'warn'];
    if (v >= 24) return ['Fazla kilolu (≥24, K7)', 'basic'];
    return ['Fazla kilo eşiğinin altı (<24)', 'ok'];
  }
  function obCiz(S, t, p) {
    const W = S.w, dar = S.dar, v = p.vki, [snf, col] = obSinif(v);
    let s = '';
    const barX = 16, barW = W - 32, barY = 34;
    const xOf = (z) => barX + ((z - 20) / 30) * barW;
    s += S.t(barX, 20, dar ? `VKİ ${v}: ${snf}` : `VKİ: ${v} kg/m² · ${snf}`, { c: 'b', renk: col });
    s += S.kutu(barX, barY, xOf(24) - barX, 16, { r: 4, dolgu: 'ok-soft', renk: 'ok' });
    s += S.kutu(xOf(24), barY, xOf(30) - xOf(24), 16, { r: 2, dolgu: 'basic-soft', renk: 'basic' });
    s += S.kutu(xOf(30), barY, xOf(40) - xOf(30), 16, { r: 2, dolgu: 'warn-soft', renk: 'warn' });
    s += S.kutu(xOf(40), barY, barX + barW - xOf(40), 16, { r: 4, dolgu: 'crit-soft', renk: 'crit' });
    const mx = xOf(v);
    s += S.daire(mx, barY + 8, 8, { dolgu: col, renk: 'paper', w: 2 });
    [24, 30, 40].forEach((e) => {
      s += S.t(xOf(e), barY + 32, String(e), { a: 'middle', c: 'k m' });
    });

    const y0 = 78, x = 10, w = W - 20;
    if (p.g === 'mekanik') {
      const a = [
        'Göğüs duvarı yağ yükü → kompliyans ↓',
        'Abdominal kitle diyaframı yukarı iter',
        'Sırtüstü / Trendelenburg: FRC < kapanma kap.',
        'Alveoler kapanma → V/Q uyumsuzluğu, hipoksemi'
      ];
      const b = [
        'Entübasyon rampası + VL / fiberoptik hazırlık',
        'Yüksek FiO₂ (litotomi, Trendelenburg, prone)',
        'Subdiyafragmatik kompres → IVC basısı, KB ↓',
        'Hiperkapni → yaklaşan komplikasyon uyarısı'
      ];
      if (dar) {
        const k1 = blok(S, x, y0, w, 'Solunum mekaniği', a, { dolgu: 'clin-soft', renk: 'clin' });
        return s + k1.s + blok(S, x, y0 + k1.h + 10, w, 'İntraoperatif önlem', b, { dolgu: 'accent-soft', renk: 'accent' }).s;
      }
      const cw = (w - 14) / 2;
      return s + blok(S, x, y0, cw, 'Solunum mekaniği', a, { dolgu: 'clin-soft', renk: 'clin' }).s +
        blok(S, x + cw + 14, y0, cw, 'İntraoperatif önlem', b, { dolgu: 'accent-soft', renk: 'accent' }).s;
    }
    if (p.g === 'ilac') {
      const a = [
        'Suda çözünenler (NMB): Vd küçük → İVA ile dozla',
        'Fentanil/sufentanil: Vd çok geniş, obezite etkisi az',
        'Volatiller: metabolizma ↑, indüksiyon/uyanma uzun'
      ];
      const b = [
        'Epidural/spinal: segment başına %20–25 az LA',
        'Neden: epidural yağ + geniş venler → BOS hacmi ↓',
        'Rejyonal + multimodal: DVT profilaksisini bozmaz'
      ];
      if (dar) {
        const k1 = blok(S, x, y0, w, 'Sistemik ilaç dağılımı', a, { dolgu: 'basic-soft', renk: 'basic' });
        return s + k1.s + blok(S, x, y0 + k1.h + 10, w, 'Nöroaksiyel ve rejyonal', b, { dolgu: 'ok-soft', renk: 'ok' }).s;
      }
      const cw = (w - 14) / 2;
      return s + blok(S, x, y0, cw, 'Sistemik ilaç dağılımı', a, { dolgu: 'basic-soft', renk: 'basic' }).s +
        blok(S, x + cw + 14, y0, cw, 'Nöroaksiyel ve rejyonal', b, { dolgu: 'ok-soft', renk: 'ok' }).s;
    }
    const a = [
      'OSA: hiperkapni, polisitemi, sağ kalp yetersizliği',
      'Sedatif / opioid premedikasyonundan kaçın',
      'Kardiyovasküler: kalp debisi ↑, LVH, pulmoner HT'
    ];
    const b = [
      'Tam uyanık + tam NMB geri dönüşü sonrası ekstübasyon',
      '45° modifiye oturur pozisyon + nakilde O₂',
      'Hipoksemi riski günlerce sürer → O₂ ve/veya CPAP'
    ];
    if (dar) {
      const k1 = blok(S, x, y0, w, 'OSA ve dolaşım yükü', a, { dolgu: 'warn-soft', renk: 'warn' });
      return s + k1.s + blok(S, x, y0 + k1.h + 10, w, 'Postoperatif koruma', b, { dolgu: 'clin-soft', renk: 'clin' }).s;
    }
    const cw = (w - 14) / 2;
    return s + blok(S, x, y0, cw, 'OSA ve dolaşım yükü', a, { dolgu: 'warn-soft', renk: 'warn' }).s +
      blok(S, x + cw + 14, y0, cw, 'Postoperatif koruma', b, { dolgu: 'clin-soft', renk: 'clin' }).s;
  }
  VIZ.kl14c_obezite = (el) => SEKIL.sahne(el, {
    baslik: 'VKİ sınıflaması, solunum mekaniği ve doz ölçekleme', vb: [640, 260], vbDar: [360, 440],
    secenek: { id: 'g', ad: 'Görünüm', liste: OB_SEC },
    param: [{ id: 'vki', ad: 'Vücut kitle indeksi (VKİ)', min: 22, max: 50, adim: 1, deger: 42, birim: 'kg/m²' }],
    ciz: obCiz,
    metin: (p) => {
      if (p.g === 'mekanik') return 'Göğüs duvarı kompliyansı azalır ve diyafram yukarı itilir; sırtüstü ile Trendelenburg pozisyonlarında FRC kapanma kapasitesinin altına inerek V/Q uyumsuzluğu ve hipoksemi oluşturur, entübasyon rampası yardımcıdır. [[K7 s. 1433]][[K7 s. 1435]]';
      if (p.g === 'ilac') return 'Nöromüsküler blokerler gibi suda çözünen ilaçlar ideal vücut ağırlığına (İVA) göre dozlanır; epidural yağ ve genişlemiş venler BOS hacmini azalttığından nöroaksiyel bloklarda segment başına %20–25 daha az lokal anestezik gerekir. [[K7 s. 1435–1436]]';
      return 'Solunum yetersizliği başlıca postoperatif sorundur; tam uyanık ve kas gevşetici etkisi geri dönmüş ekstübasyon, 45° modifiye oturur pozisyon, günlerce süren hipoksemi riski için ek O₂ ve CPAP düşünülmelidir. [[K7 s. 1434]][[K7 s. 1436]]';
    }
  });

  /* ---------- 5) Karsinoid tümör yolu ve mediyatörler ---------- */
  const KAR_SEC = [
    { d: 'portal', ad: 'Portal geçiş ve kaçış' },
    { d: 'serotonin', ad: 'Serotonin' },
    { d: 'kallikrein', ad: 'Kallikrein' },
    { d: 'histamin', ad: 'Histamin' },
    { d: 'yonetim', ad: 'Perioperatif koruma' }
  ];
  const KAR_METIN = {
    portal: 'Gastrointestinal karsinoidlerin ürünleri portal dolaşımla karaciğere gidip büyük ölçüde yıkılır; karaciğer metastazı ya da akciğer/over gibi bağırsak dışı tümörler portal dolaşımı atlayarak karsinoid sendroma ve sağ kalp plaklarına yol açar. [[K7 s. 1437]]',
    serotonin: 'Serotonin vazokonstriksiyon (koroner arter spazmı, hipertansiyon), artmış bağırsak tonusu, su-elektrolit dengesizliği (ishal) ve triptofan eksikliğine (hipoproteinemi, pellagra) neden olur. [[K7 s. 1438]]',
    kallikrein: 'Kallikrein vazodilatasyon (hipotansiyon, ciltte kızarma) ve bronkokonstriksiyona yol açar; seçili hastalarda kortikosteroidler gibi antikallikrein ilaçlar gündeme gelebilir. [[K7 s. 1438]]',
    histamin: 'Histamin vazodilatasyon (hipotansiyon, kızarma), aritmiler ve bronkokonstriksiyon yapar; bu nedenle morfin ve atrakuryum gibi histamin salan ilaçların büyük boluslarından kaçınılır. [[K7 s. 1438]]',
    yonetim: 'Rejyonal anestezi stres hormonu salımını sınırlayabilir; arteriyel izlem, kalp tutulumunda TEE, glukoz izlemi ve oktreotid (uzun etkili somatostatin analoğu) gibi ajanlar açısından endokrinoloji konsültasyonu planlanır. [[K7 s. 1438]]'
  };
  function karCiz(S, t, p) {
    const W = S.w, dar = S.dar, k = p.k;
    if (k === 'portal') {
      if (dar) {
        let s = S.kutu(10, 12, 340, 58, { yazi: ['GI tümör → Portal ven → Karaciğer', 'Yıkılır → Sendrom YOK'], dolgu: 'ok-soft', renk: 'ok', yc: 'b k' });
        s += S.kutu(10, 84, 340, 68, { yazi: ['Karaciğer metastazı veya', 'akciğer/over tümörü → Portal baypas'], dolgu: 'crit-soft', renk: 'crit', yc: 'b k' });
        s += S.ok([[180, 152], [180, 178]], { renk: 'crit', w: 2.2 });
        s += blok(S, 10, 180, 340, 'Sistemik etki ve sağ kalp', ['Kızarma, bronkospazm, ishal, SVT', 'Triküspit ve pulmoner kapakta plak'], { dolgu: 'warn-soft', renk: 'warn' }).s;
        return s;
      }
      let s = S.kutu(16, 18, 170, 60, { yazi: ['GI karsinoid', 'Portal dolaşım'], dolgu: 'ok-soft', renk: 'ok', yc: 'b k' });
      s += S.ok([[186, 48], [228, 48]], { renk: 'ok', w: 2 });
      s += S.kutu(230, 18, 180, 60, { yazi: ['Karaciğer', 'Büyük ölçüde metabolize'], dolgu: 'ok-soft', renk: 'ok', yc: 'b k' });
      s += S.ok([[410, 48], [452, 48]], { renk: 'muted', kesik: true });
      s += S.kutu(454, 18, 170, 60, { yazi: ['Sendrom yok', '(çoğu cerrahi hasta)'], dolgu: 'paper', renk: 'line', yc: 'b k' });

      s += S.kutu(16, 112, 234, 68, { yazi: ['Karaciğer metastazı /', 'akciğer–over tümörü'], dolgu: 'crit-soft', renk: 'crit', yc: 'b k' });
      s += S.ok([[250, 146], [308, 146]], { renk: 'crit', w: 2.4 });
      s += S.kutu(310, 104, 314, 84, {
        yazi: ['Portal dolaşımı atlar → Karsinoid sendrom', 'Sağ kalp plakları (triküspit / pulmoner)', 'Tanı: idrar/plazma 5-HIAA, kromogranin A'],
        dolgu: 'warn-soft', renk: 'warn', yc: 'b k'
      });
      return s;
    }
    if (k === 'yonetim') {
      return blok(S, 10, 16, W - 20, dar ? 'Karsinoidde anestezi planı' : 'Karsinoid sendromda anestezi koruma planı', [
        'Salımı tetikleyen teknik ve cerrahi manipülasyondan kaçın',
        'Kaçın: morfin ve atrakuryumun büyük bolusları (histamin)',
        'İzlem: arteriyel kateter, kalp tutulumunda TEE, glukoz',
        'İlaç: somatostatin / oktreotid, metiserjid, steroid'
      ], { dolgu: 'clin-soft', renk: 'clin' }).s;
    }
    const harita = {
      serotonin: ['Serotonin etkileri', ['Vazokonstriksiyon (koroner spazm, HT)', 'Artmış bağırsak tonusu', 'Su ve elektrolit dengesizliği (ishal)', 'Triptofan eksikliği (hipoproteinemi, pellagra)'], 'basic-soft', 'basic'],
      kallikrein: ['Kallikrein etkileri', ['Vazodilatasyon → hipotansiyon ve kızarma', 'Bronkokonstriksiyon', 'Antikallikrein seçenek: kortikosteroidler'], 'warn-soft', 'warn'],
      histamin: ['Histamin etkileri', ['Vazodilatasyon → hipotansiyon ve kızarma', 'Aritmiler (SVT) ve bronkokonstriksiyon', 'Histamin salan morfin/atrakuryum bolusundan kaçın'], 'crit-soft', 'crit']
    };
    const [bas, sat, dolgu, renk] = harita[k];
    return blok(S, 10, 18, W - 20, bas, sat, { dolgu, renk }).s;
  }
  VIZ.kl14c_karsinoid = (el) => SEKIL.sahne(el, {
    baslik: 'Karsinoid tümör yolu ve mediyatörler', vb: [640, 220], vbDar: [360, 290],
    secenek: { id: 'k', ad: 'İncele', liste: KAR_SEC },
    ciz: karCiz, metin: (p) => KAR_METIN[p.k]
  });

  /* ---------- 6) MEN sendromları ve vaka karar ağacı ---------- */
  const MEN_SEC = [
    { d: 'vaka', ad: '36 yaş kadın · kriz' },
    { d: 'men1', ad: 'MEN Tip 1' },
    { d: 'men2a', ad: 'MEN Tip 2a' },
    { d: 'men2b', ad: 'MEN Tip 2b (Tip 3)' },
    { d: 'sira', ad: 'Cerrahi ve tarama' }
  ];
  const MEN_METIN = {
    vaka: 'Tiroit nodülü, ishal, baş ağrısı, hiperkalsemi ve yüksek kalsitoninle total tiroidektomiye alınan hastada indüksiyonda 240/140 mmHg KB, 140/dk kalp hızı ve sık PVC gelişir; ameliyat iptal edilip arter kanülü konur ve İV esmolol + nikardipin verilir. [[K7 s. 1438–1439]]',
    men1: 'MEN tip 1; pankreas tümörleri (gastrinoma, insülinoma), hipofiz tümörleri ve paratiroit tümörlerinden oluşur. [[K7 s. 1439]]',
    men2a: 'MEN tip 2a medüller tiroit karsinomu, feokromositoma ve primer hiperparatiroidizm birliğidir; bu olgudaki hiperkalsemi kalsitoninden değil eşlik eden primer hiperparatiroidizmden kaynaklanır. [[K7 s. 1439]]',
    men2b: 'MEN tip 2b (tip 3 olarak da adlandırılır) medüller tiroit karsinomu, feokromositoma ve multipl mukozal nöromalar ile karakterizedir. [[K7 s. 1439]]',
    sira: 'MEN’de feokromositoma birden çok küçük tümör biçiminde olabilir; herhangi bir cerrahiden önce medikal kontrol sağlanmalı, çoklu cerrahide feokromositoma önce çıkarılmalı ve aile bireyleri taranmalıdır. [[K7 s. 1439–1440]]'
  };
  function menCiz(S, t, p) {
    const W = S.w, dar = S.dar, m = p.m;
    if (m === 'vaka') {
      return blok(S, 10, 14, W - 20, 'Klinik ipuçları → İndüksiyon krizi', [
        'Tiroit nodülü + yüksek kalsitonin → Medüller tiroit Ca',
        'Hiperkalsemi → Eşlik eden primer hiperparatiroidizm',
        'Baş ağrısı → Tanısız feokromositoma; ishal → kalsitonin/peptidler',
        'İndüksiyonda 240/140 mmHg, 140/dk, PVC → İptal + arter + esmolol/nikardipin'
      ], { dolgu: 'crit-soft', renk: 'crit' }).s;
    }
    if (m === 'sira') {
      return blok(S, 10, 14, W - 20, 'İzlem, cerrahi sırası ve aile taraması', [
        '1. Herhangi bir cerrahi öncesi feokromositomayı tıbbi kontrolle stabilize et',
        '2. Birden çok ameliyat planlandıysa feokromositoma rezeksiyonunu öne al',
        '3. Kalıtsal geçiş nedeniyle aile bireylerini feo, tiroit Ca ve HPT için tara'
      ], { dolgu: 'ok-soft', renk: 'ok' }).s;
    }
    const harita = {
      men1: ['MEN Tip 1', ['Pankreas (gastrinoma, insülinoma)', 'Hipofiz tümörleri', 'Paratiroit tümörleri'], 'basic-soft', 'basic'],
      men2a: ['MEN Tip 2a (bu olgudaki tablo)', ['Medüller tiroit karsinomu (kalsitonin ↑)', 'Feokromositoma (baş ağrısı, kriz)', 'Primer hiperparatiroidizm (hiperkalsemi)'], 'accent-soft', 'accent'],
      men2b: ['MEN Tip 2b (Tip 3)', ['Medüller tiroit karsinomu', 'Feokromositoma', 'Multipl mukozal nöromalar'], 'warn-soft', 'warn']
    };
    const [bas, sat, dolgu, renk] = harita[m];
    const b = blok(S, 10, 14, W - 20, bas, sat, { dolgu, renk });
    let s = b.s;
    if (m === 'men2a') {
      s += S.rozet(W / 2, 14 + b.h + 24, dar ? 'Kalsitonin insanda Ca²⁺’u az etkiler' : 'İnsanda kalsitonin etkisi zayıftır → hiperkalsemi PTH kaynaklıdır', { dolgu: 'clin-soft', renk: 'clin' });
    }
    return s;
  }
  VIZ.kl14c_men = (el) => SEKIL.sahne(el, {
    baslik: 'MEN sendromları ve vaka karar ağacı', vb: [640, 200], vbDar: [360, 240],
    secenek: { id: 'm', ad: 'Başlık seçin', liste: MEN_SEC },
    ciz: menCiz, metin: (p) => MEN_METIN[p.m]
  });
})();
