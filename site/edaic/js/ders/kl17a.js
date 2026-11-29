(function () {
  'use strict';
  const VIZ = window.VIZ;
  const RM = window.VIZ_YARDIM.RM;

  function blok(S, x, y, w, baslik, satirlar, o = {}) {
    const lh = o.lh || 18;
    const h = 32 + lh * satirlar.length;
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'clin-soft', renk: o.renk || 'clin', r: o.r || 8 });
    const br = o.baslikRenk || (o.renk && o.renk !== 'line' ? o.renk : 'ink');
    s += S.t(x + 12, y + 21, baslik, { c: 'b', renk: br });
    satirlar.forEach((l, j) => { s += S.t(x + 12, y + 43 + lh * j, l, { c: o.yc || 'k' }); });
    return { s, h };
  }

  function adimCubugu(S, adlar, ak) {
    let s = '';
    if (S.dar) {
      const w = 164;
      adlar.forEach((ad, k) => {
        const on = k === ak;
        const x = 10 + (k % 2) * 176, y = 8 + Math.floor(k / 2) * 44;
        s += S.kutu(x, y, w, 36, { yazi: ad, yc: 'b k', dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5 });
      });
    } else {
      const w = 142;
      adlar.forEach((ad, k) => {
        const on = k === ak;
        const x = 12 + k * 158, y = 10;
        s += S.kutu(x, y, w, 36, { yazi: ad, yc: 'b k', dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.5 });
        if (k < adlar.length - 1) s += S.ok([[x + w + 2, y + 18], [x + 156, y + 18]], { renk: 'muted' });
      });
    }
    return s;
  }

  /* ---------- 1) Kemik çimentosu implantasyon sendromu (BCIS) ---------- */
  const BCIS_AD = ['1. Polimerizasyon', '2. Emboli ve monomer', '3. Klinik tablo', '4. Önleme / tedavi'];
  const BCIS_METIN = [
    'Polimerize metilmetakrilat tozu sıvı monomerle karışınca ekzotermik çapraz bağlanma başlar; sertleşip genleşen çimento süngerimsi kemiğe kenetlenir ve intramedüller basıncı 500 mmHg üzerine çıkarabilir. [[K7 s. 1500]]',
    'Yüksek intramedüller basınç yağ, kemik iliği, çimento ve havayı venöz kanallara iter; artık monomer vazodilatasyonla SVR’yi düşürürken doku tromboplastini mikrotrombüs ve vazoaktif mediyatör salınımını tetikler. [[K7 s. 1500]]',
    'BCIS; PVR artışıyla pulmoner hipertansiyon, pulmoner şant artışıyla hipoksi, azalmış kalp debisi, hipotansiyon ve kalp bloğu ya da sinüs arrestini içeren aritmilerle seyreder. [[K7 s. 1497]][[K7 s. 1500]]',
    'Çimentolama öncesi FiO2 artırılır, övolemi ve kan basıncı izlenir; distal femur tahliye deliği, yüksek basınçlı femoral lavaj ya da çimentosuz femoral bileşen seçimi riski azaltır. [[K7 s. 1500–1501]]'
  ];

  function bcisCiz(S, i, t) {
    const dar = S.dar, W = S.w, y0 = dar ? 104 : 62;
    let s = '';
    if (i === 0) {
      const kutular = [
        ['Toz + Sıvı monomer', ['Polimerize MMA tozu', '+ sıvı MMA monomeri', 'karıştırılır'], 'basic-soft', 'basic'],
        ['Ekzotermik tepkime', ['Polimer zincirleri', 'çapraz bağlanır,', 'sertleşir ve genleşir'], 'warn-soft', 'warn'],
        ['>500 mmHg basınç', ['Süngerimsi kemiğe', 'kenetlenme sırasında', 'intramedüller basınç ↑'], 'crit-soft', 'crit']
      ];
      if (dar) {
        kutular.forEach(([b, sat, dg, rk], k) => {
          const yy = y0 + k * 90;
          s += blok(S, 12, yy, W - 24, b, sat, { dolgu: dg, renk: rk, lh: 16 }).s;
          if (k < 2) s += S.ok([[W / 2, yy + 79], [W / 2, yy + 90]], { renk: 'muted' });
        });
        s += S.kutu(12, y0 + 276, W - 24, 58, { yazi: ['Çoğu hastada olumsuz yanıt olmaz;', 'emboli en sık femoral protezde görülür'], yc: 'k', dolgu: 'paper', renk: 'line' });
      } else {
        kutular.forEach(([b, sat, dg, rk], k) => {
          const xx = 16 + k * 210;
          s += blok(S, xx, y0 + 6, 188, b, sat, { dolgu: dg, renk: rk, lh: 19 }).s;
          if (k < 2) s += S.ok([[xx + 190, y0 + 54], [xx + 208, y0 + 54]], { renk: 'muted' });
        });
        s += S.kutu(16, y0 + 146, W - 32, 78, { yazi: ['Çoğu hastada kemik çimentosuna olumsuz yanıt gelişmez;', 'emboliler en sık kalça artroplastisinde femoral protez yerleştirilirken oluşur.'], yc: 'k', dolgu: 'paper', renk: 'line' });
      }
    } else if (i === 1) {
      if (dar) {
        s += S.kutu(12, y0, W - 24, 54, { yazi: ['Medüller kanal (>500 mmHg)', 'Venöz kanallara itilim'], yc: 'b k', dolgu: 'crit-soft', renk: 'crit' });
        const yol = [[W / 2, y0 + 54], [W / 2, y0 + 82]];
        s += S.ok(yol, { renk: 'crit', w: 3 }) + S.akis(yol, t, { renk: 'warn', n: 3, hiz: 0.7, r: 4 });
        s += blok(S, 12, y0 + 84, W - 24, 'Mekanik embolizasyon', ['Yağ · kemik iliği · çimento · hava'], { dolgu: 'warn-soft', renk: 'warn', lh: 17 }).s;
        s += blok(S, 12, y0 + 150, W - 24, 'Artık MMA monomer emilimi', ['Sistemik vazodilatasyon ve SVR ↓'], { dolgu: 'basic-soft', renk: 'basic', lh: 17 }).s;
        s += blok(S, 12, y0 + 216, W - 24, 'Doku tromboplastini salınımı', ['Trombosit agregasyonu · mikrotrombüs', 'Vazoaktif maddelerle instabilite'], { dolgu: 'crit-soft', renk: 'crit', lh: 17 }).s;
      } else {
        s += S.kutu(16, y0 + 28, 174, 150, { yazi: ['Medüller kanal', '>500 mmHg', 'venöz kanallar'], yc: 'b', dolgu: 'crit-soft', renk: 'crit' });
        const yol = [[190, y0 + 103], [286, y0 + 103]];
        s += S.ok(yol, { renk: 'crit', w: 3.5 }) + S.akis(yol, t, { renk: 'warn', n: 4, hiz: 0.65, r: 4.5 });
        s += blok(S, 290, y0, 334, 'Mekanik embolizasyon', ['Yağ, kemik iliği, çimento ve hava venöz kanallara geçer'], { dolgu: 'warn-soft', renk: 'warn', lh: 17 }).s;
        s += blok(S, 290, y0 + 70, 334, 'Artık monomer emilimi', ['Sistemik vazodilatasyon ve SVR’de azalma'], { dolgu: 'basic-soft', renk: 'basic', lh: 17 }).s;
        s += blok(S, 290, y0 + 140, 334, 'Doku tromboplastini salınımı', ['Trombosit agregasyonu, embolic mikrotrombüs,', 'vazoaktif maddeler ve kardiyovasküler instabilite'], { dolgu: 'crit-soft', renk: 'crit', lh: 17 }).s;
      }
    } else if (i === 2) {
      const bulgular = [
        ['Pulmoner HTN', 'PVR artışı', 'crit'],
        ['Hipoksi', 'Pulmoner şant artışı', 'crit'],
        ['Kalp debisi ↓', 'Azalmış kalp debisi', 'warn'],
        ['Hipotansiyon', 'SVR ↓ + CO ↓', 'crit'],
        ['Aritmiler', 'Kalp bloğu, sinüs arresti', 'crit']
      ];
      if (dar) {
        bulgular.forEach(([b, alt, rk], k) => {
          s += S.kutu(12, y0 + k * 60, W - 24, 52, { yazi: [b, alt], yc: 'b k', dolgu: rk + '-soft', renk: rk, lh: 16 });
        });
        s += S.rozet(W / 2, y0 + 320, 'PVR ve pulmoner şant artar', { dolgu: 'warn-soft', renk: 'warn' });
      } else {
        for (let k = 0; k < 3; k++) {
          const [b, alt, rk] = bulgular[k];
          s += S.kutu(16 + k * 208, y0 + 6, 192, 86, { yazi: [b, alt], yc: 'b k', dolgu: rk + '-soft', renk: rk, lh: 19 });
        }
        for (let k = 3; k < 5; k++) {
          const [b, alt, rk] = bulgular[k];
          s += S.kutu(16 + (k - 3) * 310, y0 + 108, 298, 86, { yazi: [b, alt], yc: 'b k', dolgu: rk + '-soft', renk: rk, lh: 19 });
        }
        s += S.rozet(W / 2, y0 + 226, 'Emboli en sık femoral protez yerleştirilirken oluşur', { dolgu: 'warn-soft', renk: 'warn' });
      }
    } else {
      const an = ['Çimentolama öncesi FiO₂ artırılır', 'Övolemi ve yeterli KB için izlem'];
      const cr = ['Distal femurda tahliye deliği açılması', 'Femoral şafta yüksek basınçlı lavaj', 'Çimentosuz protez (genç, iyi kemik kalitesi)', 'Çimentolu protez (>80 yaş, osteoporoz)'];
      if (dar) {
        const a = blok(S, 12, y0, W - 24, 'Anestezi önlemleri', an, { dolgu: 'ok-soft', renk: 'ok', lh: 17 });
        s += a.s + blok(S, 12, y0 + a.h + 12, W - 24, 'Cerrahi ve implant seçimi', cr, { dolgu: 'clin-soft', renk: 'clin', lh: 17 }).s;
      } else {
        s += blok(S, 16, y0 + 6, 298, 'Anestezi önlemleri', an, { dolgu: 'ok-soft', renk: 'ok', lh: 21 }).s;
        s += blok(S, 326, y0 + 6, 298, 'Cerrahi ve implant seçimi', cr, { dolgu: 'clin-soft', renk: 'clin', lh: 21 }).s;
        s += S.kutu(16, y0 + 162, 608, 66, { yazi: ['Çimentosuz implant: gözenekli kaplamaya kemik büyümesi gerekir (aseptik gevşeme olasılığı sürer).', 'Çimentolu implant: >80 yaş, ince kortikal kemik ve osteoporozda tercih edilir.'], yc: 'k', dolgu: 'paper', renk: 'line' });
      }
    }
    return s;
  }

  VIZ.kl17a_bcis = (el) => SEKIL.adim(el, {
    baslik: 'Kemik çimentosu implantasyon sendromu basamakları',
    vb: [640, 320], vbDar: [360, 450], hareket: true, oto: false,
    ortak: (S, i) => adimCubugu(S, BCIS_AD, i),
    adimlar: BCIS_AD.map((ad, i) => ({ ad, metin: BCIS_METIN[i], ciz: (S, t) => bcisCiz(S, i, t) }))
  });

  /* ---------- 2) Pnömatik turnike fizyolojisi ---------- */
  const TUR_METIN = {
    sis: 'Kansızlaştırma ve şişirme (SKB + ~100 mmHg) kan hacmini hızla santral dolaşıma kaydırır; bilateral alt ekstremite kansızlaştırması düşük ventrikül kompliyansı ve diyastolik disfonksiyonda iyi tolere edilmeyebilen CVP ve KB artışına yol açar. Pediatrik alt ekstremite cerrahisinde vücut sıcaklığı artabilir. [[K7 s. 1501]]',
    uzun: 'Uyanıkta dakikalar içinde ağrı başlar; rejyonalda insizyonu örten blokta bile ek IV analjezi ya da GA gerekebilir. GA altında şişirmeden ~1 saat sonra OAB kademeli artar (hipertansiyon, taşikardi, terleme); >2 saat şişirme kas iskemisi, rabdomiyoliz ve nöropati riskini doğurur. [[K7 s. 1501–1502]]',
    ind: 'Manşonun indirilmesi turnike ağrısını ve hipertansiyonu hemen giderir; ancak CVP ve KB’de ani düşüş, kalp hızı artışı ve çekirdek sıcaklıkta azalma görülebilir. İskemik ekstremiteden yıkanan atıklar PaCO2, ETCO2, laktat ve K+ düzeylerini yükseltir; DVT, TEE’de miliyer PE ve nadiren masif PE gelişebilir. [[K7 s. 1502]]',
    orak: 'Orak hücre hastalığı olan hastalarda turnikeler güvenle kullanılmıştır; ancak oksijenasyonun, normokarbi veya hipokarbinin, hidrasyonun ve normoterminin korunmasına özellikle dikkat edilmelidir. [[K7 s. 1502]]'
  };

  function turCiz(S, t, p) {
    const dar = S.dar, W = S.w, dk = p.dk, f = p.d;
    let s = '';
    // Sol/üst şematik ekstremite + manşon + süre çubuğu
    const bx = 14, by = 12, bw = dar ? W - 28 : 246, bh = dar ? 156 : 292;
    s += S.kutu(bx, by, bw, bh, { dolgu: 'paper', renk: 'line' });
    const cx = bx + bw / 2, cy = by + 50;
    s += S.kutu(bx + 24, cy - 18, bw - 48, 36, { r: 16, dolgu: f === 'ind' ? 'ok-soft' : 'clin-soft', renk: f === 'ind' ? 'ok' : 'clin' });
    s += S.kutu(cx - 38, cy - 23, 76, 46, { r: 6, dolgu: f === 'ind' ? 'paper' : 'accent-soft', renk: f === 'ind' ? 'muted' : 'accent', w: 2.2 });
    s += S.t(cx, cy + 5, f === 'ind' ? 'İndirildi' : 'Manşon', { a: 'middle', c: 'b k', renk: f === 'ind' ? 'muted' : 'accent' });
    s += S.t(cx, by + 20, 'Şişirme ≈ SKB + 100 mmHg', { a: 'middle', c: 'b k' });

    // Süre çubuğu (0–150 dk)
    const sx = bx + 20, sw = bw - 40, sy = by + (dar ? 106 : 154);
    s += S.t(sx, sy - 10, 'Şişirme süresi: ' + dk + ' dk', { c: 'b k' });
    s += S.kutu(sx, sy, sw, 14, { r: 7, dolgu: 'chip', renk: 'line' });
    const x60 = sx + (60 / 150) * sw, x120 = sx + (120 / 150) * sw, xd = sx + (dk / 150) * sw;
    const barCol = dk > 120 ? 'crit' : dk >= 60 ? 'warn' : 'ok';
    if (dk > 0) s += S.kutu(sx, sy, Math.max(8, xd - sx), 14, { r: 7, dolgu: barCol, renk: barCol });
    s += S.cizgi([[x60, sy - 4], [x60, sy + 18]], { renk: 'warn', w: 2 }) + S.t(x60, sy + 32, '60 dk', { a: 'middle', c: 'k', renk: 'warn' });
    s += S.cizgi([[x120, sy - 4], [x120, sy + 18]], { renk: 'crit', w: 2 }) + S.t(x120, sy + 32, '120 dk', { a: 'middle', c: 'k', renk: 'crit' });
    if (!dar) {
      s += S.rozet(cx, by + 236, dk > 120 ? 'İskemi riski (>2 sa)' : dk >= 60 ? 'Sempatik artış (~1 sa)' : 'Süre < 1 saat', { dolgu: barCol + '-soft', renk: barCol });
      s += S.t(cx, by + 270, dk > 120 ? ['Kas iskemisi, rabdomiyoliz,', 'perioperatif nöropati'] : dk >= 60 ? ['Ağrı ve OAB artışı', 'belirginleşir'] : ['Uyanıkta dakikalar içinde', 'ağrı gelişebilir'], { a: 'middle', c: 'k m', lh: 15 });
    }

    // Sağ/alt faz paneli
    const px = dar ? 14 : 274, py = dar ? 180 : 12, pw = dar ? W - 28 : 352;
    if (f === 'sis') {
      const b1 = blok(S, px, py, pw, 'Kansızlaştırma ve şişirme etkileri', [
        '• Tek ekstremite: santral dolaşıma hızlı kan kayması',
        '• Bilateral alt ekstremite: CVP ↑ ve arteriyel KB ↑',
        '• Düşük kompliyanslı ventrikül / diyastolik',
        '  disfonksiyonda iyi tolere edilmeyebilir',
        '• Pediatrik alt ekstremite: vücut sıcaklığı ↑'
      ], { dolgu: 'basic-soft', renk: 'basic', lh: 20 });
      s += b1.s + S.rozet(px + pw / 2, py + b1.h + 26, 'Santral volüm yükü artışı', { dolgu: 'warn-soft', renk: 'warn' });
    } else if (f === 'uzun') {
      const b1 = blok(S, px, py, pw, 'Turnike ağrısı ve sempatik yanıt', [
        '• Uyanık: >SKB+100 mmHg birkaç dakikada ağrı',
        '• Rejyonal: insizyon bloğu tam olsa da IV ek analjezi',
        '  veya genel anestezi gerekebilir',
        '• GA: ~1 saatte OAB ↑, HTN, taşikardi, terleme',
        '• Etkileyenler: süre, teknik, dermatom/sinir yayılımı,',
        '  LA seçimi/dozu (yoğunluk), IV/LA adjuvanlar',
        '• >2 saat: kas iskemisi, rabdomiyoliz, nöropati'
      ], { dolgu: dk > 120 ? 'crit-soft' : 'warn-soft', renk: dk > 120 ? 'crit' : 'warn', lh: 20 });
      s += b1.s;
    } else if (f === 'ind') {
      const b1 = blok(S, px, py, pw, 'Manşon indirme sonrası değişimler', [
        '• Turnike ağrısı ve HTN anında düzelir',
        '• CVP ve arteriyel KB ani düşer; kalp hızı ↑, ısı ↓',
        '• Yıkama (washout): PaCO₂ ↑, ETCO₂ ↑, laktat ↑, K⁺ ↑',
        '• Spontan solunumda dakika ventilasyonu ↑',
        '• Nadiren aritmiler görülebilir',
        '• Staz → DVT; TEE’de miliyer PE; nadiren masif PE',
        '• Arteriyel tromboemboli riski akılda tutulur'
      ], { dolgu: 'crit-soft', renk: 'crit', lh: 20 });
      s += b1.s;
    } else {
      const b1 = blok(S, px, py, pw, 'Orak hücre hastalığında dört koşul', [
        '1. Yeterli oksijenasyonun korunması',
        '2. Normokarbi veya hipokarbinin sağlanması',
        '3. Yeterli hidrasyonun sürdürülmesi',
        '4. Normoterminin korunması'
      ], { dolgu: 'ok-soft', renk: 'ok', lh: 22 });
      s += b1.s + S.kutu(px, py + b1.h + 14, pw, 62, { yazi: ['Bu dört önleme özen gösterildiğinde', 'turnike orak hücre hastalığında güvenle kullanılmıştır.'], yc: 'k', dolgu: 'paper', renk: 'line' });
    }
    return s;
  }

  VIZ.kl17a_turnike = (el) => SEKIL.sahne(el, {
    baslik: 'Pnömatik turnikenin dönemlere göre etkileri',
    vb: [640, 320], vbDar: [380, 440],
    secenek: {
      id: 'd', ad: 'Turnike dönemi',
      liste: [
        { d: 'sis', ad: 'Kansızlaştırma' },
        { d: 'uzun', ad: 'Uzamış şişirme' },
        { d: 'ind', ad: 'İndirme sonrası' },
        { d: 'orak', ad: 'Orak hücre' }
      ]
    },
    param: [{ id: 'dk', ad: 'Şişirme süresi', min: 0, max: 150, adim: 15, deger: 60, birim: 'dk' }],
    ciz: turCiz,
    metin: (p) => TUR_METIN[p.d]
  });

  /* ---------- 3) Yağ embolisi sendromu (FES) ---------- */
  const FES_AD = ['1. Patogenez', '2. Klasik triad', '3. Tanı ve GA', '4. Yönetim'];
  const FES_METIN = [
    'Uzun kemik/pelvis kırıklarının yanı sıra KPR, lipid infüzyonlu parenteral beslenme ve liposuction sonrası da görülebilir; mekanik ve biyokimyasal teorilerin ortak sonucu olan yüksek serbest yağ asitleri kapiller-alveoler toksisiteye yol açar. [[K7 s. 1502–1503]]',
    'Potansiyel olarak ölümcül (%10–20 mortalite) olan FES klasik olarak kırığı izleyen 72 saat (1–3 gün) içinde dispne, konfüzyon ve peteşi üçlüsüyle ortaya çıkar; nörolojik bulgular serebral kapiller hasar ve ödemden kaynaklanır ve hipoksiyle ağırlaşır. [[K7 s. 1502–1503]]',
    'Retina, idrar veya balgamda yağ globülleri, trombositopeni, uzamış pıhtılaşma ve şiddeti öngörmeyen serum lipaz artışı saptanabilir. Genel anestezide ETCO2 ve SaO2 düşer, pulmoner arter basınçları yükselir, EKG’de sağ yüklenme ve ST değişiklikleri görülür. [[K7 s. 1503]]',
    'Kırığın erken stabilizasyonu FES ve pulmoner komplikasyon riskini azaltır. Tedavi hipoksiyi önlemek için O2 ve CPAP, gelişirse ARDS ventilasyonu, hipotansiyonda vazopresör ve pulmoner hipertansiyonda selektif pulmoner vazodilatör desteğidir; kortikosteroidler tartışmalıdır. [[K7 s. 1503]]'
  ];

  function fesCiz(S, i, t) {
    const dar = S.dar, W = S.w, y0 = dar ? 104 : 62;
    let s = '';
    if (i === 0) {
      if (dar) {
        s += blok(S, 12, y0, W - 24, 'Mekanik teori', ['Kırık kemikte yağ hücresi yıkımı', '→ medüller damar yırtıklarından dolaşıma'], { dolgu: 'basic-soft', renk: 'basic', lh: 17 }).s;
        s += blok(S, 12, y0 + 78, W - 24, 'Biyokimyasal teori', ['Yağ asidi metabolizma değişimi', '→ serbest yağ asitleri şilomikron oluşturur'], { dolgu: 'clin-soft', renk: 'clin', lh: 17 }).s;
        const yol = [[W / 2, y0 + 150], [W / 2, y0 + 186]];
        s += S.ok(yol, { renk: 'crit', w: 2.5 }) + S.akis(yol, t, { renk: 'warn', n: 3, hiz: 0.7, r: 4 });
        s += blok(S, 12, y0 + 188, W - 24, 'Organ hasarı', ['• Kapiller-alveoler toksisite →', '  vazoaktif amin + PG → ARDS', '• Serebral kapiller hasar + ödem'], { dolgu: 'crit-soft', renk: 'crit', lh: 16 }).s;
        s += S.rozet(W / 2, y0 + 298, 'Diğer: KPR · lipid infüzyonu · liposuction', { dolgu: 'paper', renk: 'muted' });
      } else {
        s += blok(S, 16, y0 + 4, 260, 'Mekanik teori', ['Kırık kemikte yağ hücresi yıkımı', 'Medüller damar yırtığından geçiş'], { dolgu: 'basic-soft', renk: 'basic', lh: 18 }).s;
        s += blok(S, 16, y0 + 92, 260, 'Biyokimyasal teori', ['Serbest yağ asitlerinin agregasyonu', 'Dolaşımda şilomikron oluşumu'], { dolgu: 'clin-soft', renk: 'clin', lh: 18 }).s;
        const y1 = [[276, y0 + 42], [344, y0 + 92]], y2 = [[276, y0 + 130], [344, y0 + 92]];
        s += S.ok(y1, { renk: 'warn', w: 2.5 }) + S.ok(y2, { renk: 'warn', w: 2.5 }) + S.akis(y1, t, { renk: 'warn', n: 3, hiz: 0.6 });
        s += blok(S, 348, y0 + 20, 276, 'Kapiller hasar ve ARDS', ['Serbest yağ asitleri toksik etki yapar', 'Vazoaktif aminler ve prostaglandinler ↑', 'Akut solunum sıkıntısı sendromu (ARDS)', 'Serebral ödem (hipoksi ile ağırlaşır)'], { dolgu: 'crit-soft', renk: 'crit', lh: 19 }).s;
        s += S.rozet(W / 2, y0 + 216, 'Diğer nedenler: KPR · lipidli parenteral beslenme · liposuction', { dolgu: 'paper', renk: 'muted' });
      }
    } else if (i === 1) {
      const triad = [
        ['1. Dispne', ['Hafif hipoksi →', 'solunum yetmezliği / ARDS'], 'crit'],
        ['2. Konfüzyon', ['Ajitasyon, konfüzyon,', 'stupor veya koma'], 'warn'],
        ['3. Peteşi', ['Göğüs, üst ekstremite,', 'aksilla, konjonktiva'], 'accent']
      ];
      if (dar) {
        triad.forEach(([b, sat, rk], k) => {
          s += blok(S, 12, y0 + k * 78, W - 24, b, sat, { dolgu: rk + '-soft', renk: rk, lh: 17 }).s;
        });
        s += S.rozet(W / 2, y0 + 258, 'Başlangıç: ≤72 saat (1–3 gün)', { dolgu: 'clin-soft', renk: 'clin' });
        s += S.rozet(W / 2, y0 + 294, 'Mortalite: %10–20', { dolgu: 'crit-soft', renk: 'crit' });
      } else {
        triad.forEach(([b, sat, rk], k) => {
          s += blok(S, 16 + k * 208, y0 + 18, 192, b, sat, { dolgu: rk + '-soft', renk: rk, lh: 19 }).s;
        });
        s += S.rozet(210, y0 + 160, 'Klasik ortaya çıkış: ilk 72 saat (1–3 gün)', { dolgu: 'clin-soft', renk: 'clin' });
        s += S.rozet(490, y0 + 160, 'Mortalite: %10–20', { dolgu: 'crit-soft', renk: 'crit' });
        s += S.kutu(16, y0 + 190, 608, 48, { yazi: 'Tüm uzun kemik kırıklarında bir miktar yağ embolisi olur; sendrom daha seyrek ama ölümcül olabilir.', yc: 'k', dolgu: 'paper', renk: 'line' });
      }
    } else if (i === 2) {
      const lab = ['• Retina, idrar ve balgamda yağ globülü', '• Trombositopeni · uzamış pıhtılaşma', '• Serum lipaz ↑ (şiddeti öngörmez)', '• Akciğer grafisi: normal → yaygın opasite'];
      const ga = ['• ETCO₂ ve arteriyel O₂ satürasyonu ↓', '• Pulmoner arter basınçları ↑', '• EKG: iskemik ST değişiklikleri', '• EKG: sağ kalpte zorlanma paterni'];
      if (dar) {
        const a = blok(S, 12, y0, W - 24, 'Klinik ve laboratuvar bulguları', lab, { dolgu: 'basic-soft', renk: 'basic', lh: 17 });
        s += a.s + blok(S, 12, y0 + a.h + 12, W - 24, 'Genel anestezi sırasında izlem', ga, { dolgu: 'crit-soft', renk: 'crit', lh: 17 }).s;
      } else {
        s += blok(S, 16, y0 + 8, 304, 'Klinik ve laboratuvar bulguları', lab, { dolgu: 'basic-soft', renk: 'basic', lh: 20 }).s;
        s += blok(S, 330, y0 + 8, 294, 'Genel anestezi sırasında izlem', ga, { dolgu: 'crit-soft', renk: 'crit', lh: 20 }).s;
        s += S.kutu(16, y0 + 160, 608, 66, { yazi: ['Solunumsal seyir: hafif hipoksi ve normal akciğer grafisinden', 'yaygın pulmoner opasitelerin eşlik ettiği ağır solunum yetmezliğine ilerleyebilir.'], yc: 'k', dolgu: 'paper', renk: 'line' });
      }
    } else {
      const kor = ['Kırığın erken stabilizasyonu:', 'FES ve akciğer komplikasyonu riskini azaltır'];
      const des = ['• O₂ + CPAP ile hipoksiyi önleme', '• ARDS gelişirse özel ventilatör stratejisi', '• Sistemik hipotansiyonda vazopresör', '• PHT’de selektif pulmoner vazodilatör'];
      if (dar) {
        const a = blok(S, 12, y0, W - 24, 'Birincil önleme', kor, { dolgu: 'ok-soft', renk: 'ok', lh: 17 });
        const b = blok(S, 12, y0 + a.h + 12, W - 24, 'Acil kardiyopulmoner destek', des, { dolgu: 'clin-soft', renk: 'clin', lh: 17 });
        s += a.s + b.s + S.rozet(W / 2, y0 + a.h + b.h + 36, 'Kortikosteroid tedavisi tartışmalıdır', { dolgu: 'warn-soft', renk: 'warn' });
      } else {
        s += blok(S, 16, y0 + 6, 260, 'Önleme ve planlama', kor, { dolgu: 'ok-soft', renk: 'ok', lh: 20 }).s;
        s += blok(S, 288, y0 + 6, 336, 'Acil kardiyopulmoner destek', des, { dolgu: 'clin-soft', renk: 'clin', lh: 20 }).s;
        s += S.rozet(W / 2, y0 + 178, 'Kortikosteroidlerin önleme ve tedavideki yeri tartışmalıdır', { dolgu: 'warn-soft', renk: 'warn' });
      }
    }
    return s;
  }

  VIZ.kl17a_fes = (el) => SEKIL.adim(el, {
    baslik: 'Yağ embolisi sendromunun gelişimi, tanısı ve yönetimi',
    vb: [640, 320], vbDar: [360, 460], hareket: true, oto: false,
    ortak: (S, i) => adimCubugu(S, FES_AD, i),
    adimlar: FES_AD.map((ad, i) => ({ ad, metin: FES_METIN[i], ciz: (S, t) => fesCiz(S, i, t) }))
  });

  /* ---------- 4) Antikoagülasyon ve nöroaksiyel / derin blok zamanlaması ---------- */
  const ASRA = {
    lufh: {
      ad: 'LUFH · 5000 Ü SC (2×1 veya 3×1)', rk: 'ok',
      bekle: '4–6 sa', sonra: '1 sa', kat: 'Kateter çekimi de önceki dozdan 4–6 sa sonra',
      metin: 'Tromboprofilakside günde 2 veya 3 kez 5000 Ü LUFH alanlarda nöroaksiyel blok ya da kateter çekimi önceki dozdan 4–6 saat sonra yapılır; sonraki doz kateter çekildikten 1 saat sonra verilebilir. [[K7 s. 1505]]',
      satirlar: ['• Önceki dozdan 4–6 sa sonra blok / çekim', '• Sonraki doz kateter çekiminden 1 sa sonra', '• Derin periferik bloklarda da aynı kural']
    },
    lmwh1: {
      ad: 'LMWH profilaktik · Günde 1 kez (1×1)', rk: 'basic',
      bekle: '≥12 sa', sonra: '4 sa', kat: 'Postop nöroaksiyel kateter yerinde bırakılabilir',
      metin: 'Preoperatif profilaktik LMWH dozundan sonra en az 12 saat beklenir. Postoperatif günde 1 kez profilaktik dozda kateter yerinde kalabilir; önceki dozdan en az 12 saat sonra çekilir ve sonraki doz 4 saat sonra verilir. [[K7 s. 1498]][[K7 s. 1505]]',
      satirlar: ['• Preop: profilaktik dozdan sonra ≥12 sa bekle', '• Postop 1×1 rejimde kateter kalabilir', '• Çekim önceki dozdan ≥12 sa; sonraki doz +4 sa']
    },
    lmwh2: {
      ad: 'LMWH profilaktik · Günde 2 kez (2×1)', rk: 'warn',
      bekle: '≥12 sa preop', sonra: 'İlk dozdan ≥4 sa önce çek', kat: 'Postop nöroaksiyel kateter yerinde BIRAKILMAZ',
      metin: 'Postoperatif günde 2 kez profilaktik LMWH alacak hastalarda nöroaksiyel kateter yerinde bırakılmamalı, ilk LMWH dozundan 4 saat veya daha uzun süre önce çıkarılmalıdır. [[K7 s. 1498]][[K7 s. 1505]]',
      satirlar: ['• Preop blok öncesi ≥12 sa bekle', '• Postop 2×1 rejimde kateter bırakılmamalı', '• Kateter ilk LMWH dozundan ≥4 sa önce çekilir']
    },
    lmwht: {
      ad: 'LMWH terapötik doz', rk: 'crit',
      bekle: '24 sa', sonra: 'Önerilmez (halen alıyorsa)', kat: 'Halen terapötik LMWH alıyorsa nöroaksiyel blok yapılmaz',
      metin: 'Terapötik dozda LMWH alanlarda herhangi bir nöroaksiyel teknikten önce önceki dozdan sonra 24 saatlik bekleme önerilir; halen terapötik LMWH almakta olan hastalarda nöroaksiyel anestezi önerilmez. [[K7 s. 1498]][[K7 s. 1505]]',
      satirlar: ['• Önceki terapötik dozdan sonra 24 sa bekleme', '• Aktif terapötik rejimde hematom riski yüksek', '• Derin periferik sinir/pleksus blokları dahil']
    },
    varf: {
      ad: 'Varfarin', rk: 'warn',
      bekle: 'INR normal', sonra: 'INR ≤ 1,5 (çekim)', kat: 'Blok için INR normal; kateter çekimi için INR ≤ 1,5',
      metin: 'Varfarin tedavisi alan hastalarda INR normal olmadıkça nöroaksiyel blok uygulanmamalı ve kateterler INR 1,5 veya daha düşük olduğunda çıkarılmalıdır. [[K7 s. 1505]]',
      satirlar: ['• Blok öncesi koşul: INR normal olmalı', '• Kateter çekim koşulu: INR ≤ 1,5', '• Derin periferik sinir/pleksus kateterleri dahil']
    },
    yasak: {
      ad: 'Önerilmeyen ajanlar (ASRA 4. baskı)', rk: 'crit',
      bekle: 'Uygulanmaz', sonra: 'Hematoma karşı kaçın', kat: 'Spinal veya epidural hematom riski kabul edilemez düzeydedir',
      metin: 'K7’deki ASRA 4. baskı özetine göre aktif antitrombosit ajanlar, trombolitikler, fondaparinuks, doğrudan trombin inhibitörleri veya terapötik LMWH alanlarda nöroaksiyel anestezi önerilmez; yeni DOAK’lar (Xa/trombin inhibitörleri) hızlı başlangıçlı ve renal atılımlı olduğundan özel dikkat ister. [[K7 s. 1504–1505]]',
      satirlar: ['• Antitrombositler, trombolitikler, fondaparinuks', '• Doğrudan trombin inhibitörleri, terapötik LMWH', '• DOAK’lar (Xa/trombin): hızlı başlangıç, renal atılım']
    }
  };

  function asraCiz(S, t, p) {
    const dar = S.dar, W = S.w, d = ASRA[p.r];
    let s = S.kutu(12, 10, W - 24, 44, { yazi: d.ad, dolgu: d.rk + '-soft', renk: d.rk });
    if (dar) {
      s += S.kutu(12, 66, W - 24, 54, { yazi: ['Blok / çekim öncesi bekleme:', d.bekle], yc: 'b k', dolgu: 'paper', renk: 'accent' });
      s += S.kutu(12, 130, W - 24, 54, { yazi: ['Sonraki doz / eşik:', d.sonra], yc: 'b k', dolgu: 'paper', renk: d.rk });
      s += S.kutu(12, 194, W - 24, 44, { yazi: d.kat, yc: 'b k', dolgu: d.rk + '-soft', renk: d.rk });
      s += blok(S, 12, 250, W - 24, 'Klinik kurallar', d.satirlar, { dolgu: 'paper', renk: 'line', lh: 20 }).s;
      s += S.t(W / 2, 398, 'ASRA Coags uygulamasıyla güncel kılavuz doğrulanmalıdır', { a: 'middle', c: 'k m' });
    } else {
      // Zaman çizgisi / eşik şeması
      s += S.kutu(12, 68, 194, 72, { yazi: ['Blok / çekim öncesi', d.bekle], yc: 'b', dolgu: 'paper', renk: 'accent', lh: 20 });
      s += S.ok([[206, 104], [232, 104]], { renk: 'muted' });
      s += S.kutu(234, 68, 174, 72, { yazi: ['Sonraki doz / eşik', d.sonra], yc: 'b', dolgu: 'paper', renk: d.rk, lh: 20 });
      s += S.ok([[408, 104], [434, 104]], { renk: 'muted' });
      s += S.kutu(436, 68, 192, 72, { yazi: ['Kateter durumu', p.r === 'lmwh1' ? '1×1: yerinde kalabilir' : p.r === 'lmwh2' ? '2×1: yerinde bırakılmaz' : p.r === 'varf' ? 'INR ≤ 1,5 iken çek' : p.r === 'lufh' ? '4–6 sa bekle, +1 sa doz' : 'Nöroaksiyel önerilmez'], yc: 'b k', dolgu: d.rk + '-soft', renk: d.rk, lh: 18 });
      s += blok(S, 12, 154, W - 24, d.kat, d.satirlar, { dolgu: 'paper', renk: 'line', lh: 21 }).s;
      s += S.t(W / 2, 282, 'Derin periferik sinir ve pleksus blokları da kapsanır; güncel aralıklar için ASRA Coags önerilir.', { a: 'middle', c: 'k m' });
    }
    return s;
  }

  VIZ.kl17a_asra = (el) => SEKIL.sahne(el, {
    baslik: 'Antikoagülan rejimine göre nöroaksiyel ve derin blok zamanlaması',
    vb: [640, 300], vbDar: [380, 420],
    secenek: {
      id: 'r', ad: 'Antikoagülan rejimi',
      liste: [
        { d: 'lufh', ad: 'LUFH 5000 Ü' },
        { d: 'lmwh1', ad: 'LMWH 1×1' },
        { d: 'lmwh2', ad: 'LMWH 2×1' },
        { d: 'lmwht', ad: 'LMWH terapötik' },
        { d: 'varf', ad: 'Varfarin' },
        { d: 'yasak', ad: 'Önerilmeyenler' }
      ]
    },
    ciz: asraCiz,
    metin: (p) => ASRA[p.r].metin
  });

  /* ---------- 5) Proksimal femur kırığı yerleşimi ve kan kaybı ---------- */
  const FEM = {
    subkap: {
      ad: 'Subkapital (intrakapsüler)', kapsul: ['Eklem kapsülü içinde: turnike etkisiyle', 'daha az gizli kan kaybı'],
      kan: 1, rk: 'ok', cizgi: [[126, 62], [150, 96]],
      cerrahi: ['Deplase değil: supin pinleme / kanüllü vida', 'Deplase: internal tespit, hemiartroplasti, THA'],
      metin: 'Subkapital kırık intrakapsülerdir; eklem kapsülü turnike gibi davranarak gizli kan kaybını sınırlar. Deplase değilse supin perkütan pinleme/kanüllü vida, deplase ise internal tespit, hemiartroplasti veya THA uygulanır. [[K7 s. 1506–1508]]'
    },
    trans: {
      ad: 'Transservikal (intrakapsüler)', kapsul: ['Eklem kapsülü içinde: ekstrakapsülerden', 'daha az gizli kan kaybı'],
      kan: 1, rk: 'ok', cizgi: [[142, 74], [166, 110]],
      cerrahi: ['Deplase değil: supin pinleme / kanüllü vida', 'Deplase: internal tespit, hemiartroplasti, THA'],
      metin: 'Transservikal kırık kapsül içinde kaldığından ekstrakapsüler kırıklara kıyasla daha az gizli kan kaybı yapar. Hemiartroplasti ve THA lateral dekübikte daha uzun sürer ve hızlı transfüzyon erişimi ister. [[K7 s. 1506–1509]]'
    },
    taban: {
      ad: 'Femur boynu tabanı (ekstrakapsüler)', kapsul: ['Kapsül dışında: intrakapsülerden fazla,', 'trokanterik kırıklardan az kayıp'],
      kan: 2, rk: 'warn', cizgi: [[158, 90], [182, 134]],
      cerrahi: ['Ekstramedüller implant (kayan vida ve plak)', 'veya intramedüller çivi'],
      metin: 'Femur boynu tabanı kırıkları ekstrakapsüler gruba girer; kan kaybı transservikal/subkapitalden fazla, intertrokanterik/subtrokanterikten azdır. [[K7 s. 1506–1508]]'
    },
    inter: {
      ad: 'İntertrokanterik (ekstrakapsüler)', kapsul: ['Kapsül dışında: yüksek gizli kan kaybı', '(en yüksek grupta)'],
      kan: 3, rk: 'crit', cizgi: [[148, 108], [198, 166]],
      cerrahi: ['En sık: kalça kompresyon vidası ve yan plak', 'Diğer seçenek: intramedüller çivi'],
      metin: 'İntertrokanterik kırık kapsül dışında yer alır ve yüksek gizli kan kaybına yol açar; normal hematokrit hemokonsantrasyonla kaybı maskeleyebilir. En sık kalça kompresyon vidası ve yan plak kullanılır. [[K7 s. 1506–1508]]'
    },
    subtrok: {
      ad: 'Subtrokanterik (ekstrakapsüler)', kapsul: ['Kapsül dışında: en yüksek gizli', 'kan kaybı grubunda'],
      kan: 3, rk: 'crit', cizgi: [[138, 178], [196, 192]],
      cerrahi: ['Ekstramedüller implant (kayan vida ve plak)', 'veya intramedüller çivi'],
      metin: 'Subtrokanterik kırık kapsül turnike etkisinden yararlanamadığından intertrokanterik kırıkla birlikte en çok gizli kan kaybına neden olur; bu hastalar sıklıkla hipovolemiktir. [[K7 s. 1506–1508]]'
    }
  };

  function femurCiz(S, t, p) {
    const dar = S.dar, W = S.w, d = FEM[p.k];
    const ox = dar ? 54 : 6, oy = dar ? -20 : 12;
    let s = `<g transform="translate(${ox},${oy})">`;
    // Şematik proksimal femur silueti
    s += S.cizgi([
      [112, 82], [126, 62], [150, 74], [166, 98], [192, 92], [202, 128],
      [196, 180], [194, 224], [142, 224], [140, 176], [126, 152], [142, 130], [134, 106], [112, 82]
    ], { dolgu: 'clin-soft', renk: 'clin', w: 2 });
    // Femur başı dairesel vurgu
    s += S.daire(120, 74, 24, { dolgu: 'clin-soft', renk: 'clin', w: 2 });
    // Eklem kapsülü sınırı (kesik oval)
    s += S.cizgi([[96, 48], [148, 44], [174, 88], [158, 134], [112, 122], [88, 86], [96, 48]], { renk: 'accent', w: 2, kesik: true });
    s += S.t(44, 52, ['Eklem', 'kapsülü'], { c: 'b k', renk: 'accent', lh: 15 });
    s += S.t(208, 110, ['Büyük', 'trok.'], { c: 'k m', lh: 14 });
    s += S.t(118, 166, 'Küçük trok.', { a: 'end', c: 'k m' });
    // Seçilen kırık çizgisi
    s += S.cizgi(d.cizgi, { renk: d.rk, w: 4.5 });
    s += '</g>';

    const rx = dar ? 12 : 272, ry = dar ? 216 : 12, rw = dar ? W - 24 : 354;
    const b1 = blok(S, rx, ry, rw, d.ad, d.kapsul, { dolgu: d.rk + '-soft', renk: d.rk, lh: 17 });
    s += b1.s;
    // Göreceli kan kaybı çubuğu
    const my = ry + b1.h + 12;
    s += S.kutu(rx, my, rw, 58, { dolgu: 'paper', renk: 'line' });
    s += S.t(rx + 12, my + 20, 'Göreceli gizli kan kaybı (K7 Şekil 38-1)', { c: 'b k' });
    const barW = rw - 24, dol = d.kan === 1 ? 0.34 : d.kan === 2 ? 0.66 : 0.96;
    s += S.kutu(rx + 12, my + 30, barW, 14, { r: 7, dolgu: 'chip', renk: 'line' });
    s += S.kutu(rx + 12, my + 30, barW * dol, 14, { r: 7, dolgu: d.rk, renk: d.rk });

    const cy = my + 70;
    s += blok(S, rx, cy, rw, 'Cerrahi tespit ve anestezi notu', [
      ...d.cerrahi,
      'Hemokonsantrasyon Htk’i yanıltıcı gösterebilir'
    ], { dolgu: 'paper', renk: 'line', lh: 17 }).s;
    return s;
  }

  VIZ.kl17a_femur = (el) => SEKIL.sahne(el, {
    baslik: 'Proksimal femur kırığı yerleşimi, gizli kan kaybı ve cerrahi seçenekler',
    vb: [640, 320], vbDar: [380, 464],
    secenek: {
      id: 'k', ad: 'Kırık yeri',
      liste: [
        { d: 'subkap', ad: 'Subkapital' },
        { d: 'trans', ad: 'Transservikal' },
        { d: 'taban', ad: 'Boyun tabanı' },
        { d: 'inter', ad: 'İntertrokanterik' },
        { d: 'subtrok', ad: 'Subtrokanterik' }
      ]
    },
    ciz: femurCiz,
    metin: (p) => FEM[p.k].metin
  });
})();
