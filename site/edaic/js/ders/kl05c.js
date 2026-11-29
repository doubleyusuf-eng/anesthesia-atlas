(function () {
  'use strict';
  const VIZ = window.VIZ;
  const RM = window.VIZ_YARDIM.RM;
  const PI = Math.PI;

  /* Ortak yardımcı: başlıklı bilgi kutusu */
  function blok(S, x, y, w, baslik, satirlar, o = {}) {
    const lh = o.lh || (S.dar ? 19 : 17);
    const h = 34 + lh * satirlar.length;
    let s = S.kutu(x, y, w, h, { dolgu: o.dolgu || 'clin-soft', renk: o.renk || 'clin' });
    s += S.t(x + 10, y + 21, baslik, { c: 'b k', renk: o.baslikRenk });
    satirlar.forEach((l, j) => {
      s += S.t(x + 10, y + 43 + lh * j, l, { c: 'k' });
    });
    return { s, h };
  }

  /* ---------- 1) Pulmoner emboli: patofizyoloji, tanı, tedavi, intraop ---------- */
  const PE_AD = ['Patofizyoloji', 'Tanı bulguları', 'Önleme ve tedavi', 'İntraoperatif PE'];
  const PE_M = [
    'Emboliler ölü boşluğu artırır, kesit alanını daraltıp refleks ve humoral vazokonstriksiyonla PVR’yi yükseltir; refleks bronkokonstriksiyon düşük V̇/Q̇ alanları yaratarak hipoksemiye yol açar. Sürfaktan saatler içinde kaybolur, 24–48 saatte atelektazi gelişebilir; sağlıklı kişide kalıcı PH için >%50 tıkanma gerekir; ard yükün kalıcı artışı akut RV yetersizliğine yol açabilir. [[K7 s. 1004–1005]]',
    'Belirtiler masif emboli olmadıkça hafif ya da özgül olmayabilir; kuşkuda acil BT anjiyografi yapılır, stabil olmayan perioperatif hastada ekokardiyografi RV aşırı yüklenmesini, triküspit yetersizliğini ve göreceli az dolan sol ventrikülü gösterir. [[K7 s. 1005–1006]]',
    'En iyi tedavi önlemedir; akut PE sonrası DMAH veya fondaparinuksla başlanan parenteral antikoagülasyon varfarinle en az 5 gün örtüştürülür ve INR >2,0 en az 24 saat sağlandıktan sonra kesilir. Masif PE ve hipotansiyonda tromboliz, kontrendikasyonda IVC filtresi veya embolektomi düşünülür. [[K7 s. 1006]]',
    'Anestezi sırasında tanı yüksek kuşku gerektirir: ani kollaps, hipoksemi, bronkospazm, ETCO₂ düşüşü, CVP artışı ve TEE’de sağ kalp dilatasyonu uyarıcıdır. Sağ atriyumda hava saptanırsa acil santral venöz aspirasyon hayat kurtarıcıdır; diğer embolilerde sıvı ve inotrop verilir. [[K7 s. 1007–1008]]'
  ];

  function peCiz(S, i, t) {
    const W = S.w, dar = S.dar;
    let s = '';
    if (i === 0) {
      const ax = 12, ay = 12, aw = dar ? W - 24 : 296, ah = dar ? 154 : 284;
      s += S.kutu(ax, ay, aw, ah, { dolgu: 'paper', renk: 'line' });
      const rx = ax + 36, ry = ay + ah * 0.52;
      s += S.kutu(rx - 24, ry - 24, 48, 48, { r: 12, dolgu: 'clin-soft', renk: 'clin', yazi: 'RV' });
      const px = ax + (dar ? 102 : 116), py = ry;
      const uy = ay + (dar ? 42 : 76), dy = ay + (dar ? 112 : 206);
      const ex = ax + (dar ? aw - 52 : 244);
      s += S.cizgi([[rx + 24, ry], [px, py], [ex - 34, uy], [ex, uy]], { renk: 'basic', w: 6 });
      s += S.cizgi([[px, py], [ex - 34, dy], [ex, dy]], { renk: 'basic', w: 6 });
      s += S.t(px - 6, py - 14, 'PA', { a: 'end', c: 'b k' });
      const tx = (px + ex - 34) / 2, ty = (py + uy) / 2;
      s += S.daire(tx, ty, 10, { dolgu: 'crit', renk: 'paper', w: 2 });
      s += S.t(tx, ty - 14, 'Embolus', { a: 'middle', c: 'b k', renk: 'crit' });
      s += S.daire(ex, uy, 15, { dolgu: 'warn-soft', renk: 'warn', kesik: true });
      s += S.t(ex, uy + 4, 'Ölü boşluk', { a: 'middle', c: 'k', renk: 'warn' });
      s += S.daire(ex, dy, 15, { dolgu: 'basic-soft', renk: 'basic' });
      s += S.t(ex, dy + 4, 'Düşük V̇/Q̇', { a: 'middle', c: 'k', renk: 'basic' });
      s += S.akis([[rx + 24, ry], [px, py], [ex - 34, dy], [ex - 15, dy]], t, { renk: 'accent', n: 4, hiz: 0.35 });

      const bx = dar ? 12 : 322, by = dar ? 176 : 12, bw = dar ? W - 24 : 306;
      const b1 = blok(S, bx, by, bw, 'Patofizyolojik sonuçlar', [
        '• PVR ↑ (kesit ↓ + vazokonstriksiyon)',
        '• Bronkokonstriksiyon → V̇/Q̇ ↓,',
        '  net etki hipoksemi',
        '• Sürfaktan ↓ → 24–48 sa atelektazi',
        '• >%50 tıkanma → kalıcı PH + RV yetm.',
        '• İnfarktüs <%10 (kollateral yetmezse)'
      ], { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit' });
      s += b1.s;
      s += S.rozet(bx + bw / 2, by + b1.h + 24, 'Tam çözülmezse → kronik TEPH', { dolgu: 'warn-soft', renk: 'warn' });
    } else if (i === 1) {
      const bw = dar ? W - 24 : 300, x1 = 12, x2 = dar ? 12 : 328;
      const b1 = blok(S, x1, 12, bw, 'Klinik ve arter kan gazı', [
        '• Ani takipne, dispne, göğüs ağrısı',
        '• Hemoptizi → akciğer infarktüsü',
        '• Hışıltı; hafif hipoksemi',
        '  ve solunumsal alkaloz'
      ], { dolgu: 'basic-soft', renk: 'basic' });
      const b2 = blok(S, x2, dar ? 20 + b1.h : 12, bw, 'Kalp bulguları ve EKG', [
        '• Taşikardi, geniş sabit S2 çiftleşmesi',
        '• Hipotansiyon + CVP ↑ → RV yetmezliği',
        '• EKG: yeni sağ aks, RBBB,',
        '  yüksek sivri T dalgaları'
      ], { dolgu: 'crit-soft', renk: 'crit' });
      const y2 = dar ? 28 + b1.h + b2.h : 20 + Math.max(b1.h, b2.h);
      const b3 = blok(S, x1, y2, bw, 'Akciğer grafisi', [
        '• Akut evrede çoğu zaman normal',
        '• Oligemi, kama dansitesi, atelektazi',
        '• Asimetrik geniş proksimal PA'
      ], { dolgu: 'paper', renk: 'line' });
      const b4 = blok(S, x2, dar ? y2 + b3.h + 8 : y2, bw, 'BTA, EKO ve bacak USG', [
        '• Kuşkuda acil BT anjiyografi',
        '• EKO: RV yüklenmesi, TY, LV az dolum',
        '• Alt ekstremite USG: DVT gösterimi'
      ], { dolgu: 'accent-soft', renk: 'accent' });
      s += b1.s + b2.s + b3.s + b4.s;
    } else if (i === 2) {
      const bw = W - 24, x = 12;
      const b1 = blok(S, x, 10, bw, '1 · Profilaksi (en iyi tedavi önlemedir)', dar ? [
        '• Erken mobilizasyon + UFH 5000 Ü SC',
        '  12 sa, enoksaparin, fondaparinuks',
        '• Faktör Xa inh., dabigatran; IPC bacak'
      ] : [
        '• Erken mobilizasyon + UFH 5000 Ü SC / 12 sa, enoksaparin, fondaparinuks',
        '• Faktör Xa inh. (rivaroksaban, apiksaban) ve dabigatran; IPC yalnız bacakta'
      ], { dolgu: 'ok-soft', renk: 'ok' });
      const y2 = 18 + b1.h;
      const b2 = blok(S, x, y2, bw, dar ? '2 · Akut PE antikoagülasyonu' : '2 · Akut PE başlangıç ve idame antikoagülasyonu', dar ? [
        '• DMAH / fondaparinuks (IV UFH yerine)',
        '• Eşzamanlı varfarin: ≥5 gün örtüşme,',
        '  ≥24 sa INR >2,0 → 3–12 ay sürdür'
      ] : [
        '• DMAH veya fondaparinuks (çoğu hastada IV UFH’ye tercih edilir)',
        '• Eşzamanlı varfarin: ≥5 gün örtüşme, ≥24 sa INR >2,0 → 3–12 ay sürdür'
      ], { dolgu: 'basic-soft', renk: 'basic' });
      const y3 = y2 + b2.h + 8;
      const b3 = blok(S, x, y3, bw, dar ? '3 · Masif PE ve kontrendikasyonlar' : '3 · Masif PE / antikoagülasyon kontrendikasyonu', dar ? [
        '• Masif PE + hipotansiyon → tromboliz',
        '• Yakın cerrahi / kanama → IVC filtresi',
        '• Tromboliz KE/etkisiz → embolektomi'
      ] : [
        '• Masif PE + hipotansiyon → trombolitik tedavi',
        '• Yakın cerrahi / aktif kanama → IVC filtresi; instabil, tromboliz KE/etkisiz → embolektomi'
      ], { dolgu: 'crit-soft', renk: 'crit' });
      s += b1.s + b2.s + b3.s;
    } else {
      const bw = W - 24, x = 12;
      const b1 = blok(S, x, 10, bw, 'İntraoperatif kaynaklar ve belirtiler', dar ? [
        '• Hava, yağ/kemik (ortopedi), amniyon,',
        '  uzun cerrahide pıhtı & tümör (RCC)',
        '• Ani kollaps, hipoksemi, bronkospazm,',
        '  ETCO₂ ↓, CVP ↑, TEE’de RV dilatasyonu'
      ] : [
        '• Hava (yaygın), yağ/kemik (ortopedi), amniyon (gebelik), pıhtı & tümör (RCC)',
        '• Ani kollaps, hipoksemi, bronkospazm, ETCO₂ ↓, CVP ↑, TEE’de RV dilatasyonu'
      ], { dolgu: 'warn-soft', renk: 'warn' });
      const y2 = 20 + b1.h;
      if (dar) {
        const b2 = blok(S, x, y2, bw, 'Hava embolisi (sağ atriyum)', [
          '• Acil santral ven kanülasyonu ve',
          '  havanın aspirasyonu (hayat kurtarıcı)'
        ], { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit' });
        const b3 = blok(S, x, y2 + b2.h + 10, bw, 'Diğer tüm emboliler', [
          '• IV sıvı + inotropik destek',
          '• Postoperatif IVC filtresi düşünülür'
        ], { dolgu: 'clin-soft', renk: 'clin' });
        s += b1.s + b2.s + b3.s;
      } else {
        const cw = (bw - 14) / 2;
        const b2 = blok(S, x, y2, cw, 'Hava embolisi (sağ atriyum)', [
          '• Acil santral ven kanülasyonu',
          '• Sağ atriyumdan hava aspirasyonu',
          '• Hayat kurtarıcı girişim'
        ], { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit' });
        const b3 = blok(S, x + cw + 14, y2, cw, 'Diğer tüm emboliler', [
          '• Destekleyici IV sıvı tedavisi',
          '• İnotropik destek',
          '• Postop IVC filtresi düşünülür'
        ], { dolgu: 'clin-soft', renk: 'clin' });
        s += b1.s + b2.s + b3.s;
      }
    }
    return s;
  }

  VIZ.kl05c_pe = (el) => SEKIL.adim(el, {
    baslik: 'Pulmoner embolide patofizyoloji, tanı ve tedavi',
    vb: [640, 315], vbDar: [360, 495], hareket: true, oto: false,
    adimlar: PE_AD.map((ad, i) => ({ ad, metin: PE_M[i], ciz: (S, t) => peCiz(S, i, t) }))
  });

  /* ---------- 2) Pulmoner hipertansiyon nedenleri ve RV yetmezliği döngüsü ---------- */
  const PH_NED = {
    lv: ['Sol ventrikül yetersizliği', 'Sol ventrikül yetersizliği ikincil pulmoner hipertansiyona yol açabilir; sağ ventrikül dilatasyonu ve hipertrofisi geliştikçe sol ventrikül dolumu daha da bozulur. [[K7 s. 1008]]'],
    ms: ['Mitral stenoz', 'Mitral stenoz pulmoner hipertansiyona neden olabilir; ardından gelişen RV hipertrofisi ve septum düzleşmesi sol ventrikül dolumunu kısıtlar. [[K7 s. 1008]]'],
    kte: ['Kronik tromboemboli', 'Akut pulmoner embolinin tam olarak çözülmemesi kronik tromboembolik pulmoner hipertansiyona yol açabilir ve sağ ventrikülde kronik basınç yükü oluşturur. [[K7 s. 1005]][[K7 s. 1008]]'],
    akc: ['Akciğer hastalığı', 'Altta yatan pulmoner hastalık pulmoner hipertansiyona zemin hazırlar; ayrıca önceden kalp veya akciğer hastalığı olanlarda daha küçük embolik tıkanmalarla bile akut PH gelişebilir. [[K7 s. 1005]][[K7 s. 1008]]'],
    akut: ['Akut masif PE (>%50)', 'Önceden sağlıklı kişilerde pulmoner dolaşımın %50’den fazlasının tıkanması kalıcı pulmoner hipertansiyona ve akut sağ ventrikül ard yük artışıyla hemodinamik kollapsa yol açar. [[K7 s. 1005]]']
  };
  const PH_EV = [
    'Evre 0: Bazal / hafif ard yük artışı — sağ ventrikül henüz dilate değildir, interventriküler septum normal kavisini korur.',
    'Evre 1: Sağ ventrikül dilatasyonu ve hipertrofisi gelişir ve triküspit yetersizliğine yol açar. [[K7 s. 1008]]',
    'Evre 2: Basınçlı ve genişlemiş sağ ventrikül septumu düzleştirir; sağ ventrikül geometrisindeki bu değişim sol ventrikül dolumunu bozar ve debi düşer. [[K7 s. 1008]]'
  ];

  function phCiz(S, t, p) {
    const W = S.w, dar = S.dar, ev = p.ev;
    const cx = dar ? 190 : 165, cy = dar ? 115 : 155;
    const pulse = RM ? 0 : Math.sin(t * PI) * 3;
    let s = '';
    const rvExpand = ev * 20;
    const sepShift = ev * 18;
    const lvR = 52 - ev * 9 + pulse * 0.4;
    const lvCx = cx + 38 + ev * 6;
    s += S.daire(lvCx, cy, lvR, { dolgu: 'basic-soft', renk: 'basic', w: 2.5 });
    const rvOuterX = cx - 44 - rvExpand - pulse * 0.5;
    const rvPts = [
      [cx + 6, cy - 52],
      [rvOuterX + 18, cy - 42],
      [rvOuterX, cy],
      [rvOuterX + 18, cy + 42],
      [cx + 6, cy + 52],
      [cx + 6 + sepShift, cy + 28],
      [cx + 6 + sepShift * 1.15, cy],
      [cx + 6 + sepShift, cy - 28],
      [cx + 6, cy - 52]
    ];
    s += S.cizgi(rvPts, { dolgu: ev === 2 ? 'crit-soft' : 'clin-soft', renk: ev === 2 ? 'crit' : 'clin', w: 2 + ev * 1.2 });
    const sepPts = [[cx + 6, cy - 48], [cx + 6 + sepShift, cy - 24], [cx + 6 + sepShift * 1.15, cy], [cx + 6 + sepShift, cy + 24], [cx + 6, cy + 48]];
    s += S.cizgi(sepPts, { renk: ev === 2 ? 'crit' : 'accent', w: ev === 2 ? 4.5 : 3 });
    s += S.t(rvOuterX + 34, cy + 5, 'RV', { a: 'middle', c: 'b' });
    s += S.t(lvCx + 10, cy + 5, 'LV', { a: 'middle', c: 'b' });
    s += S.t(cx, cy + 72, ev === 2 ? 'Septum düzleşmesi → LV dolumu ↓' : ev === 1 ? 'RV dilatasyon + hipertrofi + TY' : 'Normal RV–LV geometrisi', { a: 'middle', c: 'b k', renk: ev === 2 ? 'crit' : 'ink' });
    if (ev >= 1) s += S.ok([[rvOuterX + 34, cy - 16], [rvOuterX + 14, cy - 38]], { renk: 'warn', w: 2.5 }) + S.t(rvOuterX + 12, cy - 48, 'TY', { a: 'middle', c: 'b k', renk: 'warn' });

    const dx = dar ? 14 : 326, dy = dar ? 212 : 24, dw = dar ? W - 28 : 300;
    const adimlar = [
      ['1. Etken: ' + PH_NED[p.n][0], 'Pulmoner basınç ve RV ard yükü artar', ev >= 0],
      ['2. RV dilatasyonu ve hipertrofisi', '→ triküspit yetersizliği', ev >= 1],
      ['3. Septum düzleşmesi', 'Geometri değişir → LV dolumu bozulur', ev >= 2],
      ['4. Kalp debisi ↓ ve kollaps', 'Hipotansiyon + yüksek CVP', ev >= 2]
    ];
    adimlar.forEach(([b, alt, ak], k) => {
      const y = dy + k * 54;
      s += S.kutu(dx, y, dw, 42, {
        dolgu: ak ? (k >= 2 && ev === 2 ? 'crit-soft' : 'accent-soft') : 'paper',
        renk: ak ? (k >= 2 && ev === 2 ? 'crit' : 'accent') : 'line',
        soluk: !ak
      });
      s += S.t(dx + 10, y + 17, b, { c: 'b k' });
      s += S.t(dx + 10, y + 34, alt, { c: 'k m' });
      if (k < 3) s += S.ok([[dx + dw / 2, y + 42], [dx + dw / 2, y + 54]], { renk: ak ? 'accent' : 'muted', w: 1.8 });
    });
    return s;
  }

  VIZ.kl05c_ph = (el) => SEKIL.sahne(el, {
    baslik: 'Pulmoner hipertansiyon ve sağ ventrikül yetmezliği döngüsü',
    vb: [640, 320], vbDar: [380, 445], hareket: true, sure: 4,
    secenek: { id: 'n', ad: 'PH nedeni', liste: Object.keys(PH_NED).map((d) => ({ d, ad: PH_NED[d][0] })) },
    param: [{ id: 'ev', ad: 'RV yetmezliği döngü evresi (0 bazal, 2 septum düzleşmesi)', min: 0, max: 2, adim: 1, deger: 2 }],
    ciz: phCiz,
    metin: (p) => PH_NED[p.n][1] + ' ' + PH_EV[p.ev]
  });

  /* ---------- 3) PVR belirleyicileri ve perioperatif vazodilatörler ---------- */
  const PVR_SEC = {
    art: {
      ad: 'PVR artıranlar',
      baslik: 'PVR ve PA basıncını artıranlar',
      renk: 'crit',
      dar: true,
      satir: [
        '• Embolik tıkanma: kesit alanı ↓',
        '  (sağlıklı kişide >%50 tıkanma)',
        '• Refleks ve humoral vazokonstriksiyon',
        '• Yüksek Vt/SS → ortalama',
        '  intratorasik ve PA basıncı ↑',
        '• Venöz CO₂ embolisi → pulmoner HT'
      ],
      metin: 'Pulmoner embolide kesit alanının daralması ile refleks ve humoral vazokonstriksiyon PVR’yi akut olarak artırır; laparoskopide hiperkarbiyi düzeltmek için tidal hacim veya solunum hızını artırmak ortalama intratorasik ve PA basınçlarını yükseltir, acil embolektomi hastaları ise pozitif basınçlı ventilasyonu kötü tolere eder. [[K7 s. 1004]][[K7 s. 1007]][[K7 s. 1011]][[K7 s. 1013]]'
    },
    no: {
      ad: 'İnhale NO',
      baslik: 'İnhale nitrik oksit (NO)',
      renk: 'ok',
      dar: false,
      satir: [
        '• Pulmoner basınçları düşürür',
        '• Sağ ventrikül ard yükünü azaltır',
        '• Perioperatif ventrikül işlevini',
        '  iyileştirir'
      ],
      metin: 'Pulmoner hipertansiyonlu hastalar perioperatif dönemde pulmoner basınçları düşürmek ve ventrikül işlevini iyileştirmek için inhale nitrik oksit ile tedavi edilebilir. [[K7 s. 1008]]'
    },
    pg: {
      ad: 'Prostasiklin',
      baslik: 'Prostasiklin',
      renk: 'ok',
      dar: false,
      satir: [
        '• Pulmoner yatakta vazodilatasyon',
        '• Pulmoner arter basıncını düşürür',
        '• Perioperatif ventrikül işlevini',
        '  iyileştirir'
      ],
      metin: 'Prostasiklin, pulmoner hipertansiyonlu hastalarda perioperatif dönemde pulmoner basınçları düşürmek ve ventrikül işlevini iyileştirmek için kullanılan ajanlardandır. [[K7 s. 1008]]'
    },
    mil: {
      ad: 'Milrinon',
      baslik: 'Milrinon',
      renk: 'accent',
      dar: false,
      satir: [
        '• Pulmoner basınçları düşürür',
        '• Ventrikül işlevini iyileştirir',
        '• PH’lı hastada perioperatif',
        '  tedavi seçeneği'
      ],
      metin: 'Milrinon, pulmoner hipertansiyonlu hastalarda perioperatif dönemde pulmoner basınçları düşürmek ve ventrikül işlevini iyileştirmek için kullanılabilir. [[K7 s. 1008]]'
    },
    des: {
      ad: 'Sıvı / inotrop / KPB',
      baslik: 'İnotrop, sıvı ve KPB desteği',
      renk: 'warn',
      dar: false,
      satir: [
        '• Hava dışı PE: IV sıvı + inotrop',
        '• Acil embolektomi: KPB’ye kadar',
        '  ve ayırmada inotrop desteği',
        '• PPV kötü tolere edilir'
      ],
      metin: 'Hava dışındaki intraoperatif embolilerde tedavi IV sıvı ve inotroplarla destekleyicidir; acil pulmoner embolektomiye alınan kritik hastalarda pıhtı çıkarılması için kardiyopulmoner baypasa alınana dek ve baypastan ayrılırken inotropik destek genellikle gereklidir. [[K7 s. 1007–1008]]'
    }
  };

  function pvrCiz(S, t, p) {
    const W = S.w, dar = S.dar, o = PVR_SEC[p.m];
    const r = o.dar ? 12 : 24, x0 = 20, x1 = dar ? W - 20 : 300, cy = dar ? 62 : 135;
    let s = '';
    s += S.kutu(x0, cy - r - 10, x1 - x0, (r + 10) * 2, { r: 10, dolgu: 'paper', renk: 'line' });
    s += S.cizgi([[x0 + 8, cy - r], [x1 - 8, cy - r]], { renk: o.renk, w: 4 });
    s += S.cizgi([[x0 + 8, cy + r], [x1 - 8, cy + r]], { renk: o.renk, w: 4 });
    s += S.akis([[x0 + 16, cy], [x1 - 16, cy]], t, { renk: o.renk, n: o.dar ? 3 : 6, hiz: o.dar ? 0.18 : 0.45, r: o.dar ? 4 : 5.5 });
    s += S.t((x0 + x1) / 2, cy - r - 18, o.dar ? 'Yüksek PVR / dar lümen' : p.m === 'des' ? 'Destekleyici tedavi' : 'Azalmış PVR / iyileşmiş RV akımı', { a: 'middle', c: 'b k', renk: o.renk });
    s += S.rozet((x0 + x1) / 2, cy + r + 28, o.dar ? 'RV ard yükü ↑↑' : p.m === 'des' ? 'Dolaşım desteği' : 'PA basıncı ↓ · RV işlevi ↑', { dolgu: o.renk + '-soft', renk: o.renk });

    const bx = dar ? 14 : 316, by = dar ? 136 : 24, bw = dar ? W - 28 : 308;
    s += blok(S, bx, by, bw, o.baslik, o.satir, { dolgu: o.renk + '-soft', renk: o.renk }).s;
    return s;
  }

  VIZ.kl05c_pvr = (el) => SEKIL.sahne(el, {
    baslik: 'PVR düzenleyen etkenler ve perioperatif vazodilatörler',
    vb: [640, 270], vbDar: [380, 340], hareket: true, sure: 4,
    secenek: { id: 'm', ad: 'Etken veya ajan', liste: Object.keys(PVR_SEC).map((d) => ({ d, ad: PVR_SEC[d].ad })) },
    ciz: pvrCiz,
    metin: (p) => PVR_SEC[p.m].metin
  });

  /* ---------- 4) Laparoskopide pnömoperitonyum ve hasta pozisyonu ---------- */
  function lapMetin(p) {
    const yuksek = p.iap > 25;
    let m = '';
    if (p.iap === 0) m += 'İnsuflasyon basıncı 0 iken pnömoperitonyum yoktur; yalnız pozisyon etkileri izlenir. [[K7 s. 1010–1011]] ';
    else if (!yuksek) m += `Orta düzey insuflasyon basıncı (${p.iap} cmH₂O) diyaframı yukarı iter, akciğer kompliyansını ve FRC’yi azaltır, tepe inspiratuvar basıncı artırır; kan karından göğse itildiği için kalp hızı, CVP ve kalp debisi genellikle değişmez veya hafifçe artar. [[K7 s. 1010–1011]] `;
    else m += `Yüksek insuflasyon basıncı (${p.iap} cmH₂O > 25 cmH₂O / 18 mmHg) inferior vena kavayı kollabe ederek venöz dönüşü engeller, bazı hastalarda ön yükü ve kalp debisini düşürür; ayrıca intraabdominal kompartman sendromu ve böbrek perfüzyon bozukluğuna yol açabilir. [[K7 s. 1011]] `;

    if (p.pos === 'trend') m += 'Trendelenburg (baş aşağı) pozisyon karın organları ve diyaframı yukarı iterek FRC, toplam akciğer hacmi ve kompliyansı daha da düşürür; trakeayı yukarı kaydırıp tüpün sağ ana bronşa girmesine yol açabilir; ön yükü artırsa da baroreseptör reflekslerle OAB ve debi değişmez veya düşer. [[K7 s. 1010–1011]]';
    else if (p.pos === 'ters') m += 'Ters Trendelenburg (baş yukarı) solunum etkilerini tersine çevirir (diyafram ve organlar aşağı iner), ancak ön yükü, kalp debisini ve ortalama arter basıncını azaltır. [[K7 s. 1010–1011]]';
    else if (p.iap > 0) m += 'Yüksek çözünürlüğü nedeniyle peritondan emilen CO₂ ve düşük kompliyansa bağlı küçük tidal hacimler PaCO₂’yi yükseltip arter pH’sını düşürür. [[K7 s. 1010]]';
    return m;
  }

  function lapCiz(S, t, p) {
    const W = S.w, dar = S.dar, yuksek = p.iap > 25, iapOn = p.iap > 0;
    const aci = p.pos === 'trend' ? -14 : p.pos === 'ters' ? 14 : 0;
    const gx = dar ? 190 : 168, gy = dar ? 108 : 164;
    let s = `<g transform="rotate(${aci} ${gx} ${gy})">`;
    s += S.kutu(gx - 140, gy - 26, 48, 52, { r: 22, dolgu: 'paper', renk: 'muted', yazi: 'Baş', yc: 'k m' });
    s += S.kutu(gx - 88, gy - 44, 108, 88, { r: 12, dolgu: 'basic-soft', renk: 'basic' });
    const diaShift = (iapOn ? -12 : 0) + (p.pos === 'trend' ? -10 : p.pos === 'ters' ? 10 : 0);
    const diaX = gx + 18 + diaShift;
    s += S.kutu(gx + 18, gy - 44, 118, 88, { r: 14, dolgu: iapOn ? (yuksek ? 'crit-soft' : 'warn-soft') : 'paper', renk: iapOn ? (yuksek ? 'crit' : 'warn') : 'muted' });
    s += S.cizgi([[diaX, gy - 42], [diaX - 8, gy], [diaX, gy + 42]], { renk: 'accent', w: 3.5 });
    s += S.t(diaX - 10, gy - 48, 'Diyafram', { a: 'middle', c: 'k', renk: 'accent' });
    const carinaX = gx - 42 + (p.pos === 'trend' ? -8 : 0) + (iapOn ? -4 : 0);
    s += S.cizgi([[gx - 115, gy - 8], [carinaX, gy - 8]], { renk: 'ink', w: 5 });
    const etpX = carinaX - 10 + (p.pos === 'trend' && iapOn ? 14 : 0);
    s += S.cizgi([[gx - 122, gy - 8], [etpX, gy - 8]], { renk: 'crit', w: 3 });
    if (p.pos === 'trend' && iapOn) s += S.t(gx - 62, gy - 24, 'Sağ bronş riski!', { a: 'middle', c: 'b k', renk: 'crit' });
    s += S.cizgi([[gx + 125, gy + 26], [gx + 10, gy + 26]], { renk: yuksek ? 'crit' : 'basic', w: yuksek ? 2 : 6, kesik: yuksek });
    s += S.t(gx + 75, gy + 20, yuksek ? 'IVC kollapsı' : 'IVC', { a: 'middle', c: 'b k', renk: yuksek ? 'crit' : 'basic' });
    s += S.t(gx + 78, gy - 4, iapOn ? `${p.iap} cmH₂O` : 'Gaz yok', { a: 'middle', c: 'b k' });
    s += '</g>';

    const bx = dar ? 12 : 332, by = dar ? 214 : 18, bw = dar ? W - 24 : 294;
    const sol = p.pos === 'ters'
      ? ['• Diyafram aşağı → baş aşağının tersi', '• CO₂ emilimi sürer → PaCO₂ ↑, pH ↓']
      : !iapOn && p.pos === 'duz' ? ['• Pnömoperitonyum yok'] : ['• Kompliyans ↓, FRC ↓, V̇/Q̇ uyumsuz', '• Tepe inspiratuvar basınç ↑', '• Peritoneal emilim → PaCO₂ ↑, pH ↓'];
    const dol = yuksek
      ? ['• IVC kollapsı (>25 cmH₂O / 18 mmHg)', '• Venöz dönüş ↓, ön yük ↓, debi ↓', '• Kompartman send., böbrek perf. ↓']
      : p.pos === 'ters'
        ? ['• Ters Trendelenburg: ön yük ↓,', '  kalp debisi ↓ ve OAB ↓', '• Orta basınçta IVC kollabe değil']
        : p.pos === 'trend'
          ? ['• Ön yük ↑, barorefleksle OAB/debi ↔/↓', '• Trakea yukarı kayar → sağ ana bronş']
          : ['• Orta basınç: kan göğse itilir', '  → KH, CVP ve debi ↔ / hafif ↑', '• >25 cmH₂O (18 mmHg) üstü riskli'];
    const b1 = blok(S, bx, by, bw, 'Solunum etkileri', sol, { dolgu: 'basic-soft', renk: 'basic' });
    const b2 = blok(S, bx, by + b1.h + 12, bw, 'Dolaşım ve konum etkileri', dol, { dolgu: yuksek ? 'crit-soft' : 'clin-soft', renk: yuksek ? 'crit' : 'clin' });
    return s + b1.s + b2.s;
  }

  VIZ.kl05c_lap = (el) => SEKIL.sahne(el, {
    baslik: 'Laparoskopide pnömoperitonyum ve hasta pozisyonu',
    vb: [640, 320], vbDar: [380, 475], hareket: false,
    secenek: { id: 'pos', ad: 'Hasta pozisyonu', liste: [{ d: 'duz', ad: 'Düz (insuflasyon)' }, { d: 'trend', ad: 'Trendelenburg' }, { d: 'ters', ad: 'Ters Trendelenburg' }] },
    param: [{ id: 'iap', ad: 'İnsuflasyon basıncı (kollaps eşiği >25 cmH₂O / 18 mmHg)', min: 0, max: 28, adim: 2, deger: 14, birim: 'cmH₂O' }],
    ciz: lapCiz,
    metin: lapMetin
  });

  /* ---------- 5) Case Discussion karar adımları ---------- */
  const OL_AD = ['Olgu ve avantaj', 'Anestezi ve tüp', 'Ventilasyon / ETCO₂', 'Gaz ve emboli', 'Vagal ve postop'];
  const OL_M = [
    '45 yaşında morbid obez ve sigara öykülü kadın laparoskopik kolesistektomiye geliyor; küçük kesiyle daha az postoperatif ağrı, daha az solunum bozukluğu (%25 vs %50 FEV₁/FVC/FEF kaybı), kısa ileus, kısa yatış ve erken mobilizasyon sağlanır. [[K7 s. 1009–1010]][[K7 s. 1013]]',
    'Pnömoperitonyum ve 20° Trendelenburg altında T2 düzeyinde nöraksiyel blok dispneye, yetersiz spontan ventilasyona ve yansıyan omuz ağrısına yol açabileceğinden genel anestezi, trakeal entübasyon, kas gevşemesi ve NG ile mide dekompresyonu tercih edilir; düşük riskli seçilmiş olgularda 2. kuşak SGA kullanılabilir. [[K7 s. 1011–1012]]',
    'Düşük kompliyans ve cerrahi alan hareketi nedeniyle büyük tidal hacimlerden kaçınılır; ETCO₂ normalde normokarbi için kılavuzdur, ancak yüksek şişirme basıncı, ters Trendelenburg veya gaz embolisi kalp debisini düşürürse alveoler ölü boşluk ve PaCO₂–ETCO₂ gradyanı artar. [[K7 s. 1012]]',
    'CO₂ ekstravazasyonu (subkutan amfizem, pnömomediastinum, pnömotoraks) kuşkulanılırsa N₂O kesilip basınç düşürülür; venöz CO₂ embolisinde (ETCO₂ geçici yükselebilir) pnömoperitonyum derhâl boşaltılır, N₂O kesilir, santral kateterle aspirasyon yapılır ve hasta baş aşağı sol lateral dekübit pozisyona alınır. [[K7 s. 1013]]',
    'Trokar, insuflasyon veya organ manipülasyonu vagal bradikardi ve sinüs arresti yapabilir (uyaranı kaldır + atropin sülfat); venöz dönüş azalmasına bağlı hipotansiyonda OAB ≥65 mmHg desteklenir ve postoperatif solunum bozukluğu en az 24 saat sürebilir. [[K7 s. 1013]]'
  ];

  function olguCiz(S, i) {
    const W = S.w, dar = S.dar;
    let s = '';
    const bw = dar ? 168 : 114, gap = dar ? 10 : 12;
    OL_AD.forEach((ad, k) => {
      const on = k === i;
      const x = dar ? 8 + (k % 2) * (bw + gap) : 12 + k * (bw + gap);
      const y = dar ? 8 + Math.floor(k / 2) * 40 : 10;
      s += S.kutu(x, y, bw, 32, { yazi: `${k + 1}. ${ad}`, yc: 'k' + (on ? ' b' : ''), dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.4 : 1.4 });
    });
    const y0 = dar ? 136 : 56, x = 12, w = W - 24;
    if (i === 0) {
      const b1 = blok(S, x, y0, w, 'Hasta profili (Kolesistektomi)', dar ? [
        '• 45 yaş kadın · morbid obezite + sigara',
        '• İnsuflasyon + pozisyonla hipoksemi ↑'
      ] : [
        '• 45 yaş kadın · morbid obezite + sigara öyküsü',
        '• Pnömoperitonyum + pozisyonda hipoksemi riski yüksek'
      ], { dolgu: 'warn-soft', renk: 'warn' });
      s += b1.s + blok(S, x, y0 + b1.h + 10, w, 'Laparoskopinin açık cerrahiye üstünlükleri', dar ? [
        '• Küçük insizyon ve skar · daha az ağrı',
        '• Kısa ileus/yatış, erken mobilizasyon',
        '• FEV₁/FVC/FEF kaybı: ~%25 (açıkta %50)'
      ] : [
        '• Küçük insizyon ve skar · daha az ağrı',
        '• Kısa ileus, kısa yatış, erken mobilizasyon',
        '• FEV₁/FVC/FEF kaybı: ~%25 (açıkta %50)'
      ], { dolgu: 'ok-soft', renk: 'ok' }).s;
    } else if (i === 1) {
      const b1 = blok(S, x, y0, w, 'Neden trakeal entübasyonla genel anestezi?', dar ? [
        '• Regürjitasyon / aspirasyon koruması',
        '• Hiperkapniyi önleyen kontrollü PPV',
        '• Yüksek tepe basınç + kas gevşemesi',
        '• NG dekompresyon (perforasyon ↓)'
      ] : [
        '• Artmış karın içi basınca bağlı regürjitasyon/aspirasyon koruması',
        '• Hiperkapniyi önleyen kontrollü PPV ve yüksek tepe basınç toleransı',
        '• Kas gevşemesi (düşük basınç, iyi görüş, hareket önleme) + NG tüp'
      ], { dolgu: 'accent-soft', renk: 'accent' });
      s += b1.s + blok(S, x, y0 + b1.h + 10, w, 'Alternatifler', dar ? [
        '• Nöraksiyel (T2 + 20° Trendelenburg):',
        '  dispne, yetersiz ventil., omuz ağrısı',
        '• Düşük riskte 2. kuşak SGA artıyor'
      ] : [
        '• Nöraksiyel (T2 + 20° Trendelenburg): dispne, yetersiz ventilasyon, omuz ağrısı',
        '• Düşük riskli hastalarda 2. kuşak supraglottik hava yolu (SGA) artmaktadır'
      ], { dolgu: 'paper', renk: 'line' }).s;
    } else if (i === 2) {
      const b1 = blok(S, x, y0, w, 'Ventilasyon ve ETCO₂–PaCO₂ gradyanı', dar ? [
        '• Büyük Vt’den kaçın (yüksek tepe basınç',
        '  ve cerrahi alanda hareket artışı)',
        '• Perfüzyon ↓ → ölü boşluk ve gradyan ↑:',
        '  1) Yüksek basınç 2) Ters Trendelenburg',
        '  3) Gaz embolisi'
      ] : [
        '• Büyük tidal hacimden kaçın (yüksek tepe basınç + cerrahi alan hareketi)',
        '• Perfüzyon düşerse alveoler ölü boşluk ve PaCO₂–ETCO₂ gradyanı artar:',
        '  1) Yüksek şişirme basıncı  2) Ters Trendelenburg  3) Gaz embolisi'
      ], { dolgu: 'basic-soft', renk: 'basic' });
      s += b1.s + S.rozet(W / 2, y0 + b1.h + 26, 'Kalp debisi ↓ → ETCO₂ PaCO₂’yi eksik yansıtır', { dolgu: 'warn-soft', renk: 'warn' });
    } else if (i === 3) {
      const b1 = blok(S, x, y0, w, dar ? 'CO₂ ekstravazasyonu' : 'CO₂ ekstravazasyonu (amfizem / pnömomediastinum / pnömotoraks)', dar ? [
        '• Amfizem, pnömomediastinum, pnömotoraks',
        '• N₂O kes, basıncı düşür, postop MV düşün'
      ] : [
        '• N₂O’yu kes, insuflasyon basıncını olabildiğince düşür; gerekirse postop MV sürdür'
      ], { dolgu: 'warn-soft', renk: 'warn' });
      const b2 = blok(S, x, y0 + b1.h + 10, w, dar ? 'Venöz CO₂ embolisi (ETCO₂ geçici ↑)' : 'Venöz CO₂ embolisi (ETCO₂ geçici ↑, hipoksemi, PH, kollaps)', dar ? [
        '1. Pnömoperitonyumu boşalt, N₂O kes',
        '2. Santral kateterle gaz aspirasyonu',
        '3. Baş aşağı sol lateral dekübit'
      ] : [
        '1. Pnömoperitonyumu derhâl boşalt, N₂O’yu kes',
        '2. Santral venöz kateterle gaz aspirasyonu + baş aşağı sol lateral dekübit'
      ], { dolgu: 'crit-soft', renk: 'crit', baslikRenk: 'crit' });
      s += b1.s + b2.s;
    } else {
      const b1 = blok(S, x, y0, w, 'Vagal uyarı ve intraoperatif hipotansiyon', dar ? [
        '• Trokar/insuflasyon → vagal bradikardi,',
        '  sinüs arresti → periton boşalt + atropin',
        '• Venöz dönüş ↓ → hipotansiyon',
        '  → OAB ≥65 mmHg desteği'
      ] : [
        '• Trokar/insuflasyon/organ manipülasyonu → vagal bradikardi, sinüs arresti',
        '  → Uyaranı kaldır (peritonu boşalt) ve gerekirse atropin sülfat',
        '• Venöz dönüş azalmasına bağlı hipotansiyon → OAB ≥65 mmHg için destek'
      ], { dolgu: 'clin-soft', renk: 'clin' });
      s += b1.s + S.rozet(W / 2, y0 + b1.h + 26, 'Postop solunum bozukluğu ≥24 sa sürer', { dolgu: 'basic-soft', renk: 'basic' });
    }
    return s;
  }

  VIZ.kl05c_olgu = (el) => SEKIL.adim(el, {
    baslik: 'Olgu tartışması: laparoskopik kolesistektomi yönetimi',
    vb: [640, 305], vbDar: [360, 445], oto: false,
    adimlar: OL_AD.map((ad, i) => ({ ad, metin: OL_M[i], ciz: (S) => olguCiz(S, i) }))
  });
})();
