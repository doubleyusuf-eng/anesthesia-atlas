(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* Ortak yardımcı: kutu içinde başlık ve satır listesi */
  function kart(S, x, y, w, h, baslik, satirlar, o = {}) {
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'paper', renk: o.renk || 'line', w: o.w || 1.6 });
    s += S.t(x + 12, y + 22, baslik, { c: 'b', renk: o.baslikRenk || o.renk || 'ink' });
    satirlar.forEach((l, j) => {
      s += S.t(x + 12, y + 44 + 19 * j, l, { c: o.satirSinif || '' });
    });
    return s;
  }

  /* ---------- 1) İntravasküler hacim değerlendirme paneli ---------- */
  const BULGU = {
    hafif: {
      ad: 'Hafif hipovolemi',
      renk: 'basic', dolgu: 'basic-soft',
      muayene: ['Mukozalar: kuru', 'Bilinç durumu: normal', 'Ortostatik KB/KH değişimi: yok', 'İdrar akım hızı: hafif azalmış', 'Nabız hızı: normal veya artmış', 'Kan basıncı: normal'],
      lab: ['İdrar özgül ağırlığı >1,010', 'İdrar Na⁺ <10 mEq/L', 'İdrar ozmolalitesi >450 mOsm/L', 'BUN/kreatinin >10:1', 'USG: kollabe vena kava olabilir'],
      rozet: 'Seri izlem · tek ölçüte güvenme',
      metin: 'Hafif (%5) sıvı kaybında mukozalar kuru, idrar akımı hafif azalmıştır; bilinç normaldir ve ortostatik değişiklik henüz yoktur. [[K7 s. 2248–2249]]'
    },
    orta: {
      ad: 'Orta hipovolemi',
      renk: 'warn', dolgu: 'warn-soft',
      muayene: ['Mukozalar: çok kuru', 'Bilinç durumu: letarjik', 'Ortostatik KH/KB değişimi: var', 'İdrar akım hızı: azalmış', 'Nabız hızı: >100/dk', 'KB: solunumsal değişkenlikle hafif ↓'],
      lab: ['Hct ve Hb yükselmeye başlar', 'Hipernatremi gelişebilir', 'İdrar Na⁺ <10 mEq/L, ozm >450 mOsm/L', 'Vazodilatör anesteziklere KB yanıtı', 'PPV / mekanik ventilasyonda KB düşüşü'],
      rozet: 'Klinik + lab birlikte değerlendir',
      metin: 'Orta (%10) sıvı kaybında mukozalar çok kuru, hasta letarjiktir; ortostatik KH/KB değişimi ve kan basıncında solunumsal değişkenlik görülür. [[K7 s. 2248–2249]]'
    },
    agir: {
      ad: 'Ağır hipovolemi',
      renk: 'crit', dolgu: 'crit-soft',
      muayene: ['Mukozalar: ileri derecede kuru', 'Bilinç: belirgin baskılanmış', 'Ortostatik: KH >15/dk ↑, KB >10 mmHg ↓', 'İdrar akım hızı: belirgin azalmış', 'Nabız hızı: >120/dk, ipliksi', 'Kan basıncı: azalmış'],
      lab: ['İlerleyici metabolik / laktik asidoz', 'Hct/Hb ↑ (dehidratasyonda)', 'İdrar özgül ağırlığı >1,010, Na⁺ <10', 'USG: kollabe IVC ve boş kalp boşlukları', 'Anestezi altında refleksler maskelenebilir'],
      rozet: 'Acil hacim resüsitasyonu gerekir',
      metin: 'Ağır (%15) kayıpta bilinç belirgin baskılanır, nabız >120/dk ve kan basıncı azalmıştır; laktik asidoz ilerler ve USG’de vena kava kollabe görünür. [[K7 s. 2248–2249]]'
    },
    akut: {
      ad: 'Akut kan kaybı',
      renk: 'crit', dolgu: 'crit-soft',
      muayene: ['Periferik nabız dolgunluğu azalır', 'İdrar akım hızı düşer', 'Vazodilatör/negatif inotrop anesteziklere KB yanıtı', 'Pozitif basınçlı ventilasyonda KB düşüşü', 'Gizli kanama: yara, viskus, örtü altı'],
      lab: ['Hb ve Hct başlangıçta DEĞİŞMEZ', 'Ekstravasküler sıvı geçişi için süre yok', 'Seri Hct yalnızca eritrosit/plazma oranıdır', 'İlerleyici laktik asidoz gelişebilir', 'USG: eksik dolmuş kalp boşlukları'],
      rozet: 'Normal Hb akut kanamayı dışlamaz',
      metin: 'Akut kanamaya ikincil hipovolemide ekstravasküler sıvı geçişine zaman olmadığından başlangıç Hb ve Hct genellikle değişmez. [[K7 s. 2249]][[K7 s. 2257]]'
    },
    hiper: {
      ad: 'Hipervolemi / KKY',
      renk: 'clin', dolgu: 'clin-soft',
      muayene: ['Gode bırakan ödem (presakral / pretibial)', 'İdrar akımında artış (normal kalp/böbrek)', 'Geç KKY: taşikardi, takipne', 'Juguler nabız basıncı yükselmesi', 'Raller, hışıltı, siyanoz, pembe köpüklü balgam'],
      lab: ['Akciğer grafisi: Kerley B çizgileri', 'Yaygın alveoler infiltratlar', 'PAOP >18 mmHg (LV yüklenmesi)', 'Doku ödemi O₂ sunumu ve iyileşmeyi bozar', 'Bağırsak dönüşü gecikir, CAE riski ↑'],
      rozet: 'Aşırı sıvıdan kaçın',
      metin: 'Yatağa bağımlı hastada presakral, yürüyende pretibial gode bırakan ödem hücre dışı su fazlalığını gösterir; geç KKY’de raller, pembe köpüklü sekresyon ve Kerley B çizgileri görülür. [[K7 s. 2248–2251]]'
    }
  };

  VIZ.kl25a_bulgular = (el) => SEKIL.sahne(el, {
    baslik: 'İntravasküler hacim durumuna göre muayene ve laboratuvar bulguları',
    vb: [640, 310], vbDar: [370, 430],
    secenek: { id: 'd', ad: 'Hacim durumu', liste: Object.keys(BULGU).map((d) => ({ d, ad: BULGU[d].ad })) },
    ciz: (S, t, p) => {
      const b = BULGU[p.d], dar = S.dar;
      if (dar) {
        let s = kart(S, 10, 10, 350, 178, 'Fizik muayene (Tablo 51–1)', b.muayene, { dolgu: b.dolgu, renk: b.renk });
        s += kart(S, 10, 198, 350, 172, 'Laboratuvar ve görüntüleme', b.lab, { dolgu: 'paper', renk: 'line', baslikRenk: b.renk });
        s += S.rozet(185, 400, b.rozet, { dolgu: b.dolgu, renk: b.renk });
        return s;
      }
      let s = kart(S, 10, 14, 304, 224, 'Fizik muayene (Tablo 51–1)', b.muayene, { dolgu: b.dolgu, renk: b.renk });
      s += kart(S, 326, 14, 304, 224, 'Laboratuvar ve görüntüleme', b.lab, { dolgu: 'paper', renk: 'line', baslikRenk: b.renk });
      s += S.rozet(320, 274, b.rozet, { dolgu: b.dolgu, renk: b.renk, w: 340 });
      return s;
    },
    metin: (p) => BULGU[p.d].metin
  });

  /* ---------- 2) Frank–Starling ve SVV grafiği ---------- */
  function svFn(x, kom) {
    return kom === 'dusuk' ? 60 * (1 - Math.exp(-0.042 * x)) : 95 * (1 - Math.exp(-0.045 * x));
  }
  VIZ.kl25a_starling = (el) => SEKIL.grafik(el, {
    baslik: 'Frank–Starling ön yük yanıt eğrisi ve atım hacmi değişkenliği',
    vb: [640, 340], vbDar: [370, 370],
    x: { min: 0, max: 100, ad: 'Ventrikül ön yükü (şematik %)', adimlar: [0, 25, 50, 75, 100] },
    y: { min: 0, max: 110, ad: 'Atım hacmi (SV, şematik)', adimlar: [0, 25, 50, 75, 100] },
    secenek: { id: 'k', ad: 'Ventrikül kompliyansı', liste: [{ d: 'norm', ad: 'Normal kompliyans' }, { d: 'dusuk', ad: 'Düşük kompliyans' }] },
    param: [{ id: 'on', ad: 'Ön yük düzeyi', min: 15, max: 90, adim: 5, deger: 30, birim: '%' }],
    bolgeler: () => [
      { x1: 0, x2: 48, renk: 'accent-soft', ad: 'Dik kol (sıvıya yanıtlı)' },
      { x1: 48, x2: 100, renk: 'clin-soft', ad: 'Plato (yanıtsız)' }
    ],
    egriler: [
      { f: (x) => svFn(x, 'norm'), ad: 'Normal kalp', adYer: 0.84, renk: 'accent', w: 3 },
      { f: (x) => svFn(x, 'dusuk'), ad: 'Düşük kompliyans', adYer: 0.84, renk: 'warn', kesik: true, w: 2.5 }
    ],
    dikey: (p) => [{ x: p.on, ad: 'Ön yük ' + p.on + '%', renk: 'muted' }],
    noktalar: (p) => [{ x: p.on, y: svFn(p.on, p.k), ad: '', renk: p.k === 'dusuk' ? 'warn' : 'accent' }],
    ek: (S, p, X, Y) => {
      const x1 = Math.max(5, p.on - 7), x2 = Math.min(98, p.on + 7);
      const y1 = svFn(x1, p.k), y2 = svFn(x2, p.k);
      const svv = ((y2 - y1) / ((y1 + y2) / 2)) * 100;
      const yanitli = svv >= 15;
      const renk = yanitli ? 'ok' : svv >= 10 ? 'warn' : 'crit';
      let s = S.cizgi([[X(x1), Y(y1)], [X(x2), Y(y1)], [X(x2), Y(y2)]], { renk, w: 2, kesik: true });
      s += S.daire(X(x1), Y(y1), 4.5, { dolgu: renk, renk: 'paper' });
      s += S.daire(X(x2), Y(y2), 4.5, { dolgu: renk, renk: 'paper' });
      const bx = S.dar ? 175 : 420, by = S.dar ? 232 : 210, bw = S.dar ? 176 : 196;
      s += S.kutu(bx, by, bw, 56, { dolgu: renk + '-soft', renk });
      s += S.t(bx + bw / 2, by + 22, 'SVV ≈ %' + S.f(svv).replace('.', ','), { a: 'middle', c: 'b', renk });
      s += S.t(bx + bw / 2, by + 42, yanitli ? 'Sıvıya yanıt olasılığı yüksek' : svv >= 10 ? 'Sınır bölge (%10–15)' : 'Plato: SVV normal aralıkta', { a: 'middle', c: 'k' });
      return s;
    },
    okuma: (p) => {
      const y1 = svFn(Math.max(5, p.on - 7), p.k), y2 = svFn(Math.min(98, p.on + 7), p.k);
      const svv = ((y2 - y1) / ((y1 + y2) / 2)) * 100;
      const paop = p.k === 'dusuk'
        ? 'Düşük kompliyansta PAOP <15 mmHg göreceli hipovolemiyle ilişkili olabilir; >18 mmHg yüklenmeyi düşündürür.'
        : 'Normal LV kompliyansında PAOP <8 mmHg hipovolemiyi, >18 mmHg sol ventrikül yüklenmesini gösterir.';
      return `<b>Şematik SVV ≈ %${(Math.round(svv * 10) / 10).toFixed(1).replace('.', ',')}.</b> Kontrollü ventilasyonda normal SVV <%10–15’tir; daha yüksek değerlerde sıvı yanıtı olasıdır. ${paop} [[K7 s. 2250]]`;
    }
  });

  /* ---------- 3) Kristalloid vs kolloid dağılım ve klorür etkisi ---------- */
  const KR_VERI = {
    dengeli: {
      ad: 'Dengeli kristalloid (LR / PlasmaLyte)',
      renk: 'ok', ivsOran: 0.25, issOran: 0.75, icsOran: 0,
      t12: '20–30 dk',
      notlar: ['Düşük [Cl⁻]: laktat, asetat veya glukonat', 'Hiperkloremik asidoz riski düşüktür', 'Perioperatif çoğu kullanımda tercih edilir'],
      metin: 'Dengeli elektrolit çözeltileri hücre dışı alana dağılır (t½ 20–30 dk); klorür yerine laktat, asetat veya glukonat içerdiğinden büyük hacimde hiperkloremik asidoz riskini azaltır. [[K7 s. 2246]][[K7 s. 2251–2252]]'
    },
    salin: {
      ad: 'Normal salin (%0,9 NaCl)',
      renk: 'warn', ivsOran: 0.25, issOran: 0.75, icsOran: 0,
      t12: '20–30 dk',
      notlar: ['Yüksek Cl⁻, HCO₃⁻ yok', 'Büyük hacimde hiperkloremik asidoz ve ABH riski', 'Tercih: hipokloremik alkaloz, PRBC seyreltme'],
      metin: 'Normal salin büyük hacimlerde hiperkloremik metabolik asidoza ve perioperatif ABH’ye katkıda bulunabilir; hipokloremik metabolik alkalozda ve eritrosit seyreltmede tercih edilir. [[K7 s. 2252]]'
    },
    d5w: {
      ad: 'Sudaki %5 dekstroz (D5W)',
      renk: 'basic', ivsOran: 0.08, issOran: 0.25, icsOran: 0.67,
      t12: 'Hızlı dağılım',
      notlar: ['Glukoz metabolize olur → saf su', 'Saf su açığı ve Na⁺ kısıtlı hastada idame', 'Hipotonikler yavaş verilmeli (hemoliz riski)'],
      metin: 'D5W saf su açıklarının yerine konmasında ve sodyum kısıtlaması olan hastalarda idame sıvısı olarak kullanılır; hipotonik çözeltiler hemolizi önlemek için yavaş verilmelidir. [[K7 s. 2252]]'
    },
    kolloid: {
      ad: 'Kolloid çözelti (karşılaştırma)',
      renk: 'clin', ivsOran: 0.85, issOran: 0.15, icsOran: 0,
      t12: '3–6 sa',
      notlar: ['Onkotik basınçla büyük ölçüde İVS’de kalır', 'Aynı etki için kristalloidin 1/3–1/4 hacmi', 'Çoğu %0,9 NaCl içinde (Cl⁻ 145–154 mEq/L)'],
      metin: 'Kolloidlerin intravasküler yarı ömrü 3–6 saattir ve intravasküler açığı düzeltmede kristalloidlere göre 3–4 kat küçük hacim gerektirir; ancak çoğu normal salin içinde hazırlanır. [[K7 s. 2246]][[K7 s. 2251]][[K7 s. 2253–2254]]'
    }
  };

  VIZ.kl25a_kristalloid = (el) => SEKIL.sahne(el, {
    baslik: 'İntravenöz sıvıların kompartıman dağılımı ve hacim etkisi',
    vb: [640, 300], vbDar: [370, 420],
    secenek: { id: 's', ad: 'Sıvı türü', liste: [['dengeli', 'Dengeli kristalloid'], ['salin', '%0,9 NaCl'], ['d5w', 'D5W'], ['kolloid', 'Kolloid']].map(([d, ad]) => ({ d, ad })) },
    param: [{ id: 'v', ad: 'İnfüze edilen hacim', min: 0.5, max: 6.0, adim: 0.5, deger: 2.0, birim: 'L' }],
    ciz: (S, t, p) => {
      const d = KR_VERI[p.s], dar = S.dar;
      const ivs = p.v * d.ivsOran, iss = p.v * d.issOran, ics = p.v * d.icsOran;
      const odem = (p.s === 'dengeli' || p.s === 'salin') && p.v > 4.0;
      const asidoz = p.s === 'salin' && p.v >= 2.0;

      const komps = [
        ['İntravasküler (İVS)', ivs, 'accent', 'accent-soft'],
        ['İnterstisyel (İSS)', iss, odem ? 'crit' : 'basic', odem ? 'crit-soft' : 'basic-soft'],
        ['İntraselüler (İCS)', ics, 'clin', 'clin-soft']
      ];

      let s = '';
      if (dar) {
        s += S.kutu(10, 10, 350, 180, { dolgu: 'paper', renk: 'line' });
        s += S.t(22, 32, 'Kompartıman dağılımı (' + S.f(p.v).replace('.', ',') + ' L) · t½: ' + d.t12, { c: 'b', renk: d.renk });
        komps.forEach(([ad, val, r, df], k) => {
          const yy = 48 + k * 44;
          const bw = Math.min(200, (val / 4.5) * 200);
          s += S.t(22, yy + 14, ad, { c: 'k' });
          s += S.kutu(140, yy, 204, 22, { r: 6, dolgu: 'chip', renk: 'line' });
          if (bw > 2) s += S.kutu(140, yy, bw, 22, { r: 6, dolgu: df, renk: r });
          s += S.t(338, yy + 15, S.f(val).replace('.', ',') + ' L', { a: 'end', c: 'b k' });
        });
        s += kart(S, 10, 202, 350, 118, d.ad, d.notlar, { dolgu: 'paper', renk: d.renk });
        const uyari = odem ? 'Hızlı >4–5 L kristalloid: doku ödemi riski!' : asidoz ? 'Yüksek Cl⁻ yükü: hiperkloremik asidoz' : 'Kolloid eşdeğeri: 1 L kolloid ≈ 3–4 L kristalloid';
        const ur = odem ? 'crit' : asidoz ? 'warn' : 'ok';
        s += S.rozet(185, 356, uyari, { dolgu: ur + '-soft', renk: ur, w: 340 });
        s += S.t(185, 396, p.s === 'kolloid' ? 'Çoğu %0,9 NaCl içinde (Cl⁻ 145–154 mEq/L)' : 'Ödem: O₂ sunumu ↓, iyileşme ↓, ileus ↑, CAE ↑', { a: 'middle', c: 'k m' });
        return s;
      }

      /* Geniş ekran */
      s += S.kutu(10, 12, 310, 210, { dolgu: 'paper', renk: 'line' });
      s += S.t(24, 34, 'Dağılım (' + S.f(p.v).replace('.', ',') + ' L) · t½: ' + d.t12, { c: 'b', renk: d.renk });
      komps.forEach(([ad, val, r, df], k) => {
        const yy = 54 + k * 54;
        const bw = Math.min(180, (val / 4.5) * 180);
        s += S.t(24, yy + 14, ad, { c: 'k' });
        s += S.kutu(24, yy + 22, 260, 20, { r: 6, dolgu: 'chip', renk: 'line' });
        if (bw > 2) s += S.kutu(24, yy + 22, bw * 1.35, 20, { r: 6, dolgu: df, renk: r });
        s += S.t(294, yy + 37, S.f(val).replace('.', ',') + ' L', { a: 'end', c: 'b k' });
      });

      s += kart(S, 334, 12, 296, 124, d.ad, d.notlar, { dolgu: d.renk + '-soft', renk: d.renk });
      const uyari = odem ? '>4–5 L kristalloid: doku ödemi!' : asidoz ? 'Yüksek Cl⁻ → hiperkloremik asidoz' : 'Kural: 1 L kolloid ≈ 3–4 L kristalloid';
      const ur = odem ? 'crit' : asidoz ? 'warn' : 'ok';
      s += S.kutu(334, 150, 296, 72, { dolgu: ur + '-soft', renk: ur, yazi: [uyari, odem ? 'O₂ sunumu, iyileşme ve bağırsak dönüşü bozulur' : 'Cerrahi ECF açığı İVS açığını aşabilir'] });
      s += S.t(320, 260, 'İlk resüsitasyon (kristalloid): hemorajik/septik şok, yanık, kafa travması, plazmaferez, karaciğer rezeksiyonu', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => KR_VERI[p.s].metin
  });

  /* ---------- 4) Kolloidler adım adım şema ---------- */
  const KOL_AD = ['Albümin & PPF', 'Dekstran 40/70', 'Hetastarch (HES)', 'Jelatin & Taşıyıcı'];
  const KOL_METIN = [
    'Albümin (%5 ve %25) ile plazma protein fraksiyonu (%5, ör. Plasmanate) viral riski azaltmak için ≥10 saat 60°C ısıtılır; PPF α/β-globülinler nedeniyle hızlı (>10 mL/dk) infüzyonda hipotansif alerjik reaksiyon yapabilir. [[K7 s. 2254]]',
    'Dekstran 40 (MA 40.000) ve 70 (MA 70.000) viskozite, vWF antijeni, trombosit adezyonu ve RBC agregasyonunu azaltarak mikrovasküler cerrahi sonrası akımı iyileştirir; >20 mL/kg/gün kan grubu tayinini ve kanama süresini bozar, ABH riski taşır, anafilaksiye karşı Dekstran 1 (Promit) hapteni verilebilir. [[K7 s. 2254]]',
    'Hetastarch (%6–10, MA 200–670, substitüsyon 0,4–0,7, C2/C6 oranı) ucuz ve etkili bir plazma genişleticidir; ancak vWF’yi azaltır, PT’yi uzatır, kanama ve nefrotoksisite nedeniyle ABH riskli (yaşlı, kritik, böbrek hastası) olgularda kontrendikedir. [[K7 s. 2254–2255]]',
    'Jelatinler (ör. Gelofusine) histamin aracılı alerjik reaksiyonlarla ilişkilidir ve ABD’de bulunmaz; çoğu kolloid normal salin (Cl⁻ 145–154 mEq/L) içinde sunulduğundan hiperkloremik asidoz yapabilir. [[K7 s. 2254]]'
  ];

  function kolUst(S, ak) {
    let s = '';
    const w = S.dar ? 168 : 146;
    KOL_AD.forEach((ad, k) => {
      const on = k === ak;
      const x = S.dar ? 10 + (k % 2) * 180 : 10 + k * 158;
      const y = S.dar ? 8 + Math.floor(k / 2) * 46 : 12;
      s += S.kutu(x, y, w, 38, { yazi: ad, dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.6 });
      if (!S.dar && k < 3) s += S.ok([[x + w + 1, y + 19], [x + w + 11, y + 19]], { renk: 'muted' });
    });
    return s;
  }

  function kolIcerik(S, i) {
    const W = S.w, y0 = S.dar ? 112 : 70, w = W - 20;
    const bloklar = [
      {
        sol: ['%5 ve %25 Albümin · %5 PPF (Plasmanate)', '60°C’de ≥10 sa ısıtma (hepatit/viral güvenlik)', 'Endikasyon: kan gelene dek ağır açık,', 'ağır hipoalbüminemi, sonraki yanık cerrahisi'],
        sag: ['PPF α- ve β-globülinler içerir', 'Hızlı infüzyonda (>10 mL/dk) hipotansiyon', 'Alerjik reaksiyon riski', 'İlk yanık resüsitasyon protokollerinde yok'],
        r1: 'clin', r2: 'warn'
      },
      {
        sol: ['Dekstran 40 (MA 40 bin) · 70 (MA 70 bin)', 'Viskozite, vWF, trombosit adezyonu ↓', 'RBC agregasyonu ↓ → mikrovasküler cerrahi', 'Anafilaksi önlemi: Dekstran 1 (Promit) hapten'],
        sag: ['>20 mL/kg/gün: kan grubu tayinini bozar', 'Kanama süresini uzatır, kanama riski', 'ABH riski: yaşlı, kritik, böbrek hastasında YASAK', 'Anafilaktoid ve anafilaktik reaksiyonlar'],
        r1: 'basic', r2: 'crit'
      },
      {
        sol: ['Konsantrasyon %6–10 · MA 200–670', 'Molar substitüsyon 0,4–0,7 · C2/C6 oranı', 'Küçük molekül böbrekten, büyük amilazla', 'Albüminden ucuz, güçlü plazma genişletici'],
        sag: ['vWF ↓ ve PT ↑ → hemorajik komplikasyon', 'Nefrotoksik: yaşlı, kritik, böbrek hastasında', 'uygulanmamalıdır', 'ABH riski olmayanlarda perioperatif kullanım tartışmalı'],
        r1: 'basic', r2: 'crit'
      },
      {
        sol: ['Jelatinler (ör. Gelofusine): ABD’de yok', 'Histamin aracılı alerjik reaksiyonlar', 'İdame: kristalloid; kan kaybı: 1:1 kolloid', 'Kan öncesi sıvı >3–4 L ise birlikte kullanım'],
        sag: ['Kolloidler %0,9 NaCl içinde (Cl⁻ 145–154 mEq/L)', '→ Hiperkloremik metabolik asidoz yapabilir', 'Artmış geçirgenlikte akciğer ödemini', 'artırdığı kaygısı temelsizdir'],
        r1: 'warn', r2: 'clin'
      }
    ][i];

    if (S.dar) {
      let s = kart(S, 10, y0, w, 138, 'Özellikler ve endikasyon', bloklar.sol, { dolgu: bloklar.r1 + '-soft', renk: bloklar.r1 });
      s += kart(S, 10, y0 + 150, w, 138, 'Sınırlar ve yan etkiler', bloklar.sag, { dolgu: bloklar.r2 + '-soft', renk: bloklar.r2 });
      return s;
    }
    const cw = (w - 14) / 2;
    let s = kart(S, 10, y0, cw, 162, 'Özellikler ve endikasyon', bloklar.sol, { dolgu: bloklar.r1 + '-soft', renk: bloklar.r1 });
    s += kart(S, 10 + cw + 14, y0, cw, 162, 'Sınırlar ve yan etkiler', bloklar.sag, { dolgu: bloklar.r2 + '-soft', renk: bloklar.r2 });
    s += S.rozet(W / 2, 266, 'Kolloid intravasküler t½: 3–6 saat (kristalloid 20–30 dk)', { dolgu: 'accent-soft', renk: 'accent', w: 420 });
    return s;
  }

  VIZ.kl25a_kolloid = (el) => SEKIL.adim(el, {
    baslik: 'Kolloid çözeltilerin özellikleri, sınırları ve güvenlik profilleri',
    vb: [640, 300], vbDar: [370, 430], oto: false,
    ortak: (S, i) => kolUst(S, i),
    adimlar: KOL_AD.map((ad, i) => ({ ad, metin: KOL_METIN[i], ciz: (S) => kolIcerik(S, i) }))
  });

  /* ---------- 5) 4-2-1 idame ve açlık açığı hesaplayıcısı ---------- */
  VIZ.kl25a_idame = (el) => SEKIL.sahne(el, {
    baslik: '4-2-1 idame hızı ve preoperatif açlık açığı hesaplayıcısı',
    vb: [640, 310], vbDar: [370, 430],
    secenek: {
      id: 'r', ad: 'Açlık rejimi',
      liste: [{ d: 'guncel', ad: 'Güncel: 2 saate kadar berrak sıvı' }, { d: 'klasik', ad: 'Klasik: gece boyu açlık' }]
    },
    param: [
      { id: 'kg', ad: 'Vücut ağırlığı', min: 5, max: 120, adim: 5, deger: 70, birim: 'kg' },
      { id: 'saat', ad: 'Açlık süresi', min: 0, max: 12, adim: 1, deger: 8, birim: 'sa' }
    ],
    ciz: (S, t, p) => {
      const k1 = Math.min(p.kg, 10);
      const k2 = Math.max(0, Math.min(p.kg - 10, 10));
      const k3 = Math.max(0, p.kg - 20);
      const r1 = 4 * k1, r2 = 2 * k2, r3 = 1 * k3;
      const idame = r1 + r2 + r3;
      const klasikAcik = idame * p.saat;
      const gercekAcik = p.r === 'guncel' ? 0 : klasikAcik;
      const dar = S.dar;

      const dilim = [
        ['İlk 10 kg (×4)', r1, 'accent', 'accent-soft'],
        ['11–20 kg (×2)', r2, 'basic', 'basic-soft'],
        ['>20 kg (×1)', r3, 'clin', 'clin-soft']
      ];

      let s = '';
      if (dar) {
        s += S.kutu(10, 10, 350, 186, { dolgu: 'paper', renk: 'line' });
        s += S.t(22, 32, `4-2-1 İdame hızı: ${idame} mL/sa`, { c: 'b', renk: 'accent' });
        dilim.forEach(([ad, val, r, df], j) => {
          const yy = 50 + j * 44;
          const bw = Math.min(180, (val / 100) * 180);
          s += S.t(22, yy + 14, ad, { c: 'k' });
          s += S.kutu(142, yy, 200, 22, { r: 6, dolgu: 'chip', renk: 'line' });
          if (bw > 2) s += S.kutu(142, yy, bw, 22, { r: 6, dolgu: df, renk: r });
          s += S.t(336, yy + 15, `${val} mL/sa`, { a: 'end', c: 'b k' });
        });
        const satir = p.r === 'guncel'
          ? ['2 saate kadar berrak sıvı / CHO yükleme', 'Esasen sıvı açığı YOK (0 mL)', 'Yatan hastada preop İV idame açık bırakmaz', 'Anormal kayıplar (kusma/NG/ishal) eklenir']
          : [`Teorik hesap: ${idame} × ${p.saat} sa = ${klasikAcik} mL`, 'Renal koruma nedeniyle gerçek açık daha az', 'Anormal kayıplar varsa ayrıca hesaplanır', 'Kayıplar benzer bileşimli sıvıyla konur'];
        s += kart(S, 10, 208, 350, 148, 'Preoperatif açlık açığı', satir, { dolgu: p.r === 'guncel' ? 'ok-soft' : 'warn-soft', renk: p.r === 'guncel' ? 'ok' : 'warn' });
        s += S.rozet(185, 392, p.r === 'guncel' ? 'Öncelik: açık yoksa idame + cerrahi kayıp' : `Hesaplanan teorik açık: ${gercekAcik} mL`, { dolgu: 'accent-soft', renk: 'accent', w: 340 });
        return s;
      }

      /* Geniş ekran */
      s += S.kutu(10, 14, 305, 224, { dolgu: 'paper', renk: 'line' });
      s += S.t(24, 38, `4-2-1 İdame: ${idame} mL/sa (${p.kg} kg)`, { c: 'b', renk: 'accent' });
      dilim.forEach(([ad, val, r, df], j) => {
        const yy = 60 + j * 56;
        const bw = Math.min(250, (val / 100) * 200);
        s += S.t(24, yy + 14, ad, { c: 'k' });
        s += S.kutu(24, yy + 22, 260, 22, { r: 6, dolgu: 'chip', renk: 'line' });
        if (bw > 2) s += S.kutu(24, yy + 22, bw, 22, { r: 6, dolgu: df, renk: r });
        s += S.t(294, yy + 38, `${val} mL/sa`, { a: 'end', c: 'b k' });
      });

      const satir = p.r === 'guncel'
        ? ['Elektif cerrahide 2 saate kadar berrak sıvı', 've karbonhidratlı yükleme uygulanabilir', 'Esasen sıvı açığı YOK (≈0 mL)', 'İV idame alan yatan hastada da açık yoktur']
        : [`Klasik formül: ${idame} mL/sa × ${p.saat} sa = ${klasikAcik} mL`, 'Renal sıvı koruma nedeniyle gerçek açık azdır', 'Kusma, NG, ishal, ateş ek açık yaratır', 'Seçilen sıvı kayıp bileşimine benzemelidir'];
      s += kart(S, 328, 14, 302, 152, 'Preoperatif açık değerlendirmesi', satir, { dolgu: p.r === 'guncel' ? 'ok-soft' : 'warn-soft', renk: p.r === 'guncel' ? 'ok' : 'warn' });
      s += S.kutu(328, 178, 302, 60, { dolgu: 'clin-soft', renk: 'clin', yazi: [p.r === 'guncel' ? 'Net açlık açığı: ≈0 mL' : `Klasik teorik açık: ${klasikAcik} mL`, 'Cerrahi kayıplar: minimal / orta / ağır travma'] });
      s += S.t(320, 276, 'Kitap örnekleri: 25 kg çocuk → 40 + 20 + 5 = 65 mL/sa · 70 kg, 8 sa klasik açlık → 110 × 8 = 880 mL', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => {
      const idame = 4 * Math.min(p.kg, 10) + 2 * Math.max(0, Math.min(p.kg - 10, 10)) + Math.max(0, p.kg - 20);
      return p.r === 'guncel'
        ? `${p.kg} kg hastada 4-2-1 kuralıyla idame ${idame} mL/sa’dır; 2 saate kadar berrak sıvı/karbonhidrat yükleme izinli güncel rejimde esasen açlık açığı oluşmaz. [[K7 s. 2255–2256]]`
        : `${p.kg} kg hastada ${p.saat} saatlik klasik açlık teorik olarak ${idame * p.saat} mL açık verir; ancak böbreklerin sıvıyı koruması nedeniyle gerçek açık daha azdır. [[K7 s. 2255–2256]]`;
    }
  });

  /* ---------- 6) İzin verilebilir kan kaybı (ABL / EBV) hesaplayıcısı ---------- */
  const EBV_GRUP = {
    kadin: ['Erişkin kadın (65 mL/kg)', 65],
    erkek: ['Erişkin erkek (75 mL/kg)', 75],
    bebek: ['Bebek (80 mL/kg)', 80],
    yenidogan: ['Miadında yenidoğan (85 mL/kg)', 85],
    premature: ['Prematüre yenidoğan (95 mL/kg)', 95]
  };

  VIZ.kl25a_abl = (el) => SEKIL.sahne(el, {
    baslik: 'Tahmini kan hacmi (EBV) ve izin verilebilir kan kaybı (ABL) hesaplayıcısı',
    vb: [640, 320], vbDar: [370, 440],
    secenek: { id: 'g', ad: 'Hasta grubu', liste: Object.keys(EBV_GRUP).map((d) => ({ d, ad: EBV_GRUP[d][0] })) },
    param: [
      { id: 'kg', ad: 'Vücut ağırlığı', min: 3, max: 120, adim: 1, deger: 85, birim: 'kg' },
      { id: 'h0', ad: 'Preop Hct', min: 28, max: 55, adim: 1, deger: 35, birim: '%' },
      { id: 'ht', ad: 'Hedef Hct', min: 20, max: 35, adim: 1, deger: 30, birim: '%' }
    ],
    ciz: (S, t, p) => {
      const [gad, mlKg] = EBV_GRUP[p.g];
      const ht = Math.min(p.ht, p.h0);
      const ebv = Math.round(p.kg * mlKg);
      const rbc0 = Math.round(ebv * p.h0 / 100);
      const rbct = Math.round(ebv * ht / 100);
      const rbcKayip = Math.max(0, rbc0 - rbct);
      const abl = rbcKayip * 3;
      const kr3 = abl * 3;
      const dar = S.dar;

      const adimlar = [
        `1. Tahmini kan hacmi: ${p.kg} × ${mlKg} = ${ebv} mL`,
        `2. RBCVpreop (%${p.h0}): ${rbc0} mL`,
        `3. RBCVhedef (%${ht}): ${rbct} mL`,
        `4. RBCVkayıp: ${rbc0} − ${rbct} = ${rbcKayip} mL`,
        `5. İzin verilebilir kan kaybı (×3): ${abl} mL`
      ];

      let s = '';
      if (dar) {
        s += kart(S, 10, 10, 350, 152, gad, adimlar, { dolgu: 'paper', renk: 'accent' });
        s += S.kutu(10, 174, 350, 96, { dolgu: 'clin-soft', renk: 'clin' });
        s += S.t(185, 200, `ABL = ${abl} mL (≈ EBV’nin %${ebv ? Math.round(abl * 100 / ebv) : 0}’i)`, { a: 'middle', c: 'b', renk: 'clin' });
        s += S.t(185, 224, `ABL’ye dek: ${kr3} mL dengeli kristalloid (3×)`, { a: 'middle', c: 'k' });
        s += S.t(185, 246, `veya ${abl} mL kolloid (1:1) · sonra PRBC (1:1)`, { a: 'middle', c: 'k' });
        s += kart(S, 10, 282, 350, 110, 'Transfüzyon eşikleri ve verimi', [
          'Normal Hct: genelde >%10–20 kayıp sonrası',
          'Giderek Hct ≤%24 (Hb <8,0 g/dL) beklenir',
          '1 Ü PRBC → Hb +1 g/dL, Hct +%2–3',
          '10 mL/kg PRBC → Hb +3 g/dL, Hct +%10'
        ], { dolgu: 'warn-soft', renk: 'warn' });
        return s;
      }

      /* Geniş ekran */
      s += kart(S, 10, 14, 326, 170, `5 adımlı ABL hesabı · ${gad}`, adimlar, { dolgu: 'paper', renk: 'accent' });
      s += S.kutu(10, 198, 326, 104, { dolgu: 'clin-soft', renk: 'clin' });
      s += S.t(173, 226, `İzin verilebilir kan kaybı: ${abl} mL`, { a: 'middle', c: 'b', renk: 'clin' });
      s += S.t(173, 250, `EBV oranı: %${ebv ? Math.round(abl * 100 / ebv) : 0} (normalde >%10–20’de transfüzyon)`, { a: 'middle', c: 'k' });
      s += S.t(173, 274, `Eşik öncesi: ${kr3} mL kristalloid (3×) veya ${abl} mL kolloid (1:1)`, { a: 'middle', c: 'k' });

      /* Sağ tarafta EBV ve kayıp çubuğu + eşik kartı */
      s += S.kutu(350, 14, 280, 114, { dolgu: 'paper', renk: 'line' });
      s += S.t(364, 36, 'Hacim dağılımı', { c: 'b' });
      const ebvW = 250, rbcW = Math.round((rbc0 / ebv) * ebvW), kayipW = Math.round((rbcKayip / ebv) * ebvW);
      s += S.kutu(364, 52, ebvW, 24, { r: 6, dolgu: 'basic-soft', renk: 'basic' });
      if (rbcW > 2) s += S.kutu(364, 52, rbcW, 24, { r: 6, dolgu: 'crit-soft', renk: 'crit' });
      if (kayipW > 2) s += S.kutu(364 + rbcW - kayipW, 52, kayipW, 24, { r: 2, dolgu: 'warn', renk: 'crit' });
      s += S.t(364, 96, `Toplam EBV ${ebv} mL · Hedef RBCV ${rbct} mL`, { c: 'k' });
      s += S.t(364, 114, `Kayıp RBCV ${rbcKayip} mL → ×3 = ${abl} mL ABL`, { c: 'k b', renk: 'crit' });

      s += kart(S, 350, 142, 280, 160, 'Klinik transfüzyon kuralları', [
        'Zorunlu tek eşik yok; hastaya göre karar',
        'Hb <7 g/dL → istirahat kalp debisi artar',
        'Giderek Hct ≤%24 (Hb <8 g/dL) beklenir',
        '1 Ü PRBC → Hb +1 g/dL, Hct +%2–3',
        '10 mL/kg PRBC → Hb +3 g/dL, Hct +%10'
      ], { dolgu: 'warn-soft', renk: 'warn' });
      return s;
    },
    metin: (p) => {
      const [, mlKg] = EBV_GRUP[p.g];
      const ht = Math.min(p.ht, p.h0);
      const ebv = Math.round(p.kg * mlKg);
      const rbc0 = Math.round(ebv * p.h0 / 100), rbct = Math.round(ebv * ht / 100);
      const abl = Math.max(0, rbc0 - rbct) * 3;
      return `${p.kg} kg hastada tahmini kan hacmi ${ebv} mL’dir; Hct %${p.h0}’ten %${ht}’a inene dek izin verilebilir kan kaybı ${abl} mL bulunur (85 kg kadın, %35→%30 kitap örneği: 828 mL, >800 mL’de transfüzyon düşünülür). [[K7 s. 2260–2261]]`;
    }
  });
})();
