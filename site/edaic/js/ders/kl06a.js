(function () {
  'use strict';
  const VIZ = window.VIZ;
  const RM = window.VIZ_YARDIM.RM;
  const PI = Math.PI;

  /* ---------- 1) Lateral dekubit V/Q ve kompliyans ---------- */
  const LAT_VERI = {
    uyanik: {
      ad: 'Uyanık spontan',
      ustP: [0.76, 0.85], altP: [0.46, 0.50],
      vUst: 2.2, vAlt: 5.5, qUst: 2.2, qAlt: 5.5,
      rozet: ['V/Q uyumu korunur', 'ok'],
      not: ['Bağımlı hemidiyafram daha etkin kasılır', 'Alt akciğer kompliyans eğrisinin dik (elverişli) bölümündedir'],
      metin: 'Uyanık spontan solunumda bağımlı hemidiyafram daha etkin kasılır ve alt akciğer kompliyans eğrisinin daha elverişli bölümünde yer alır; yerçekimiyle alt akciğerde artan perfüzyona artmış ventilasyon eşlik eder ve V/Q uyumu korunur. [[K7 s. 1019–1020]]'
    },
    ind: {
      ad: 'Anestezi indüksiyonu',
      ustP: [0.46, 0.50], altP: [0.22, 0.14],
      vUst: 5.0, vAlt: 2.5, qUst: 2.2, qAlt: 5.5,
      rozet: ['FRC ↓ → V/Q uyumsuzluğu', 'warn'],
      not: ['Üst akciğer eğrinin dik bölümüne kayar', 'Alt akciğer düşük kompliyanslı alt bölüme iner'],
      metin: 'Genel anestezi indüksiyonuyla FRC azalır; üstteki akciğer kompliyans eğrisinin daha elverişli bölümüne kayarken alttaki akciğer daha az elverişli bölüme iner. Üstteki akciğer daha çok ventile olurken alt akciğer daha çok perfüze olmayı sürdürür. [[K7 s. 1020–1021]]'
    },
    ppv: {
      ad: 'PPV + NMB + destek',
      ustP: [0.49, 0.56], altP: [0.18, 0.10],
      vUst: 5.8, vAlt: 1.8, qUst: 2.2, qAlt: 5.5,
      rozet: ['V/Q uyumsuzluğu artar', 'warn'],
      not: ['PPV daha kompliyan üst akciğere gider · NMB karnı yükseltir', 'Sert bean bag bağımlı hemitoraks hareketini kısıtlar'],
      metin: 'Kontrollü pozitif basınçlı ventilasyon daha kompliyan olan üstteki akciğeri tercih eder. Nöromüsküler blok karın içeriğinin bağımlı hemidiyaframa doğru yükselmesine izin verir, sert destek yastığı (bean bag) ise bağımlı hemitoraksı daha da kısıtlar. [[K7 s. 1021]]'
    },
    acik: {
      ad: 'Göğüs açık',
      ustP: [0.54, 0.66], altP: [0.16, 0.08],
      vUst: 6.4, vAlt: 1.4, qUst: 2.2, qAlt: 5.5,
      rozet: ['Belirgin V/Q uyumsuzluğu · hipoksemi riski', 'crit'],
      not: ['Üst tarafta göğüs duvarı kısıtlaması kalkar', 'İki akciğer arasındaki kompliyans farkı en üst düzeye çıkar'],
      metin: 'Göğsün bağımlı olmayan (üst) tarafının açılması üstteki akciğer üzerindeki hareket kısıtlamasını ortadan kaldırır; iki taraf arasındaki kompliyans farkı büyür, V/Q uyumsuzluğu ağırlaşır ve hasta hipoksemiye yatkınlaşır. [[K7 s. 1021]]'
    }
  };

  function sig(u) {
    return 1 / (1 + Math.exp(-7.5 * (u - 0.48)));
  }

  function lateralCiz(S, t, p) {
    const D = LAT_VERI[p.e], dar = S.dar;
    let s = '';
    /* Sol: Şematik kompliyans eğrisi */
    const gx = dar ? 44 : 46, gy = 30, gw = dar ? 290 : 230, gh = dar ? 160 : 210;
    s += S.kutu(gx - 28, gy - 18, gw + 42, gh + 50, { dolgu: 'paper', renk: 'line' });
    s += S.t(gx + gw / 2, gy - 2, 'Şematik basınç–hacim eğrisi', { a: 'middle', c: 'b k' });
    s += S.cizgi([[gx, gy + 12], [gx, gy + gh], [gx + gw, gy + gh]], { renk: 'muted', w: 1.5 });
    s += S.t(gx + gw / 2, gy + gh + 20, 'Basınç', { a: 'middle', c: 'k m' });
    s += S.t(gx - 12, gy + gh / 2, 'Hacim', { a: 'middle', c: 'k m', r: -90 });
    const pts = [];
    for (let k = 0; k <= 40; k++) {
      const u = k / 40, v = (sig(u) - sig(0)) / (sig(1) - sig(0));
      pts.push([gx + 8 + u * (gw - 20), gy + gh - 10 - v * (gh - 30)]);
    }
    s += S.cizgi(pts, { renk: 'accent', w: 2.5 });
    const ptNokta = (uv, lbl, col) => {
      const x = gx + 8 + uv[0] * (gw - 20), y = gy + gh - 10 - uv[1] * (gh - 30);
      return S.daire(x, y, 7, { dolgu: col, renk: 'paper', w: 2 }) + S.t(x + 11, y + 4, lbl, { c: 'b k', renk: col });
    };
    s += ptNokta(D.ustP, 'Üst', 'basic') + ptNokta(D.altP, 'Alt', 'clin');

    /* Sağ: Lateral dekübit şeması */
    const rx = dar ? 20 : 326, ry = dar ? 256 : 12, rw = dar ? 340 : 300;
    const acik = p.e === 'acik', ppv = p.e === 'ppv' || acik, uyanik = p.e === 'uyanik';
    s += S.kutu(rx, ry, rw, 236, { dolgu: 'paper', renk: 'line' });
    /* Üst ve alt hemitoraks */
    const lx = rx + 48, lw = rw - 126;
    s += S.kutu(lx, ry + 26, lw, 68, { r: 24, dolgu: 'basic-soft', renk: 'basic', kesik: acik, w: acik ? 2.2 : 1.6 });
    s += S.kutu(lx, ry + 112, lw, 68, { r: 24, dolgu: 'clin-soft', renk: 'clin', w: 1.8 });
    s += S.t(lx + lw / 2, ry + 54, 'Üst akciğer', { a: 'middle', c: 'b', renk: 'basic' });
    s += S.t(lx + lw / 2, ry + 140, 'Alt (bağımlı) akciğer', { a: 'middle', c: 'b', renk: 'clin' });
    /* V ve Q rozet/ok gösterimi */
    s += S.t(lx - 8, ry + 54, 'V', { a: 'end', c: 'b', renk: 'basic' }) + S.cizgi([[lx - 2, ry + 49], [lx + 10, ry + 49]], { renk: 'basic', w: D.vUst });
    s += S.t(lx - 8, ry + 74, 'Q', { a: 'end', c: 'b', renk: 'crit' }) + S.cizgi([[lx - 2, ry + 69], [lx + 10, ry + 69]], { renk: 'crit', w: D.qUst });
    s += S.t(lx - 8, ry + 140, 'V', { a: 'end', c: 'b', renk: 'basic' }) + S.cizgi([[lx - 2, ry + 135], [lx + 10, ry + 135]], { renk: 'basic', w: D.vAlt });
    s += S.t(lx - 8, ry + 160, 'Q', { a: 'end', c: 'b', renk: 'crit' }) + S.cizgi([[lx - 2, ry + 155], [lx + 10, ry + 155]], { renk: 'crit', w: D.qAlt });
    /* Hemidiyaframlar */
    s += S.cizgi([[lx + lw + 6, ry + 30], [lx + lw + (uyanik ? 12 : 4), ry + 92]], { renk: 'muted', w: 3 });
    s += S.cizgi([[lx + lw + 6, ry + 114], [lx + lw + (ppv ? -8 : 16), ry + 178]], { renk: ppv ? 'warn' : 'ok', w: 3.5 });
    if (ppv || uyanik) s += S.t(lx + lw + 20, ry + 150, ppv ? ['Karın', 'iter'] : ['Etkin', 'kasılma'], { c: 'k', renk: ppv ? 'warn' : 'ok', lh: 14 });
    /* Bean bag */
    if (ppv) {
      s += S.kutu(lx + 12, ry + 184, lw - 24, 16, { r: 6, dolgu: 'warn-soft', renk: 'warn', yazi: 'Sert bean bag kısıtlaması', yc: 'k b' });
    }
    if (acik) {
      s += S.t(lx + lw / 2, ry + 18, 'Plevra açık · kısıtlama yok', { a: 'middle', c: 'b k', renk: 'crit' });
    }
    s += S.rozet(rx + rw / 2, ry + 218, D.rozet[0], { dolgu: D.rozet[1] + '-soft', renk: D.rozet[1] });
    /* Alt notlar */
    const ny = dar ? 506 : 272;
    D.not.forEach((n, idx) => {
      s += S.t(dar ? 14 : 326, ny + idx * 20, '• ' + n, { c: 'k' });
    });
    return s;
  }

  VIZ.kl06a_lateral = (el) => SEKIL.sahne(el, {
    baslik: 'Lateral dekübitta V/Q ve kompliyans değişimi',
    vb: [640, 310], vbDar: [380, 550],
    secenek: { id: 'e', ad: 'Evre', liste: Object.keys(LAT_VERI).map((d) => ({ d, ad: LAT_VERI[d].ad })) },
    ciz: lateralCiz,
    metin: (p) => LAT_VERI[p.e].metin
  });

  /* ---------- 2) Açık pnömotoraks: mediastinal kayma ve pendeluft ---------- */
  const PN_AD = [
    {
      ad: 'Spontan inspirasyon',
      metin: 'Spontan inspirasyonda bağımlı tarafta plevral basınç daha negatif olurken açık pnömotoraks tarafında atmosferiktir; mediasten aşağıya (bağımlı tarafa) kayar, pnömotoraks büyür ve gaz üst akciğerden karina üzerinden bağımlı akciğere akar (pendeluft). [[K7 s. 1022–1023]]'
    },
    {
      ad: 'Spontan ekspirasyon',
      metin: 'Spontan ekspirasyonda mediasten yukarıya (açık tarafa) doğru kayar ve gaz akımı tersine dönerek bağımlı akciğerden karina üzerinden üstteki akciğere geri gider. İlerleyici hipoksemi ve hiperkapni gelişebilir. [[K7 s. 1022–1023]]'
    },
    {
      ad: 'Pozitif basınçlı ventilasyon',
      metin: 'Kontrollü pozitif basınçlı ventilasyon uygulanması mediastinal kaymayı ve paradoksal solunumu ortadan kaldırır. Entübasyonsuz toraks cerrahisinde (NIVATS) ise akciğer kollapsı oluşturmak için açık pnömotoraks bilinçli kullanılır. [[K7 s. 1022]]'
    }
  ];

  function pnCiz(S, i, t) {
    const W = S.w, dar = S.dar, cx = dar ? 210 : 380, cy = dar ? 155 : 145;
    const fz = RM ? 0.8 : (0.5 - 0.5 * Math.cos(PI * ((t % 3) / 1.5)));
    const shift = i === 0 ? 16 * fz : i === 1 ? -14 * fz : 0;
    let s = '';
    /* Trakea ve karina */
    const kx = dar ? 86 : 190, ky = cy;
    s += S.cizgi([[kx - 60, ky], [kx, ky], [kx + 38, ky - 42]], { renk: 'ink', w: 6 });
    s += S.cizgi([[kx, ky], [kx + 38, ky + 42]], { renk: 'ink', w: 6 });
    s += S.t(kx - 52, ky - 14, 'Trakea', { c: 'k m' }) + S.t(kx - 52, ky + 22, 'Karina', { c: 'k m' });

    /* Göğüs kafesi: üst açık, alt kapalı */
    const bx = kx + 42, bw = dar ? 200 : 280;
    /* Açık pnömotoraks alanı (üst hemitoraks) */
    s += S.kutu(bx, cy - 116, bw, 84, { r: 16, dolgu: i === 2 ? 'paper' : 'warn-soft', renk: 'warn', kesik: true, w: 2 });
    s += S.t(bx + bw / 2, cy - 98, 'Açık pnömotoraks (üst taraf)', { a: 'middle', c: 'b k', renk: 'warn' });
    /* Üst akciğer */
    const uH = i === 0 ? 40 - 7 * fz : i === 1 ? 40 + 7 * fz : 46;
    s += S.kutu(bx + 18, cy - 82, bw - 56, uH, { r: 16, dolgu: 'basic-soft', renk: 'basic', yazi: 'Üst akciğer', yc: 'k b' });

    /* Mediasten çizgisi */
    const my = cy - 4 + shift * 0.75;
    s += S.cizgi([[bx - 4, my], [bx + bw + 4, my]], { renk: i === 2 ? 'ok' : 'crit', w: 4 });
    s += S.t(bx + bw / 2, my - 10, i === 2 ? 'Mediasten sabit' : (i === 0 ? 'Mediasten aşağı kayar ↓' : 'Mediasten yukarı kayar ↑'), { a: 'middle', c: 'b k', renk: i === 2 ? 'ok' : 'crit' });

    /* Alt (bağımlı) akciğer */
    s += S.kutu(bx, my + 10, bw, 100 - shift * 0.4, { r: 16, dolgu: 'paper', renk: 'clin' });
    s += S.kutu(bx + 14, my + 22, bw - 36, 70 - shift * 0.35, { r: 18, dolgu: 'clin-soft', renk: 'clin', yazi: 'Bağımlı (alt) akciğer', yc: 'k b' });
    s += S.t(bx + bw / 2, cy + 124, i === 0 ? 'Bağımlı tarafta Ppl daha negatif' : (i === 1 ? 'Bağımlı akciğer ekspiryumda' : 'Pozitif basınçlı ventilasyon'), { a: 'middle', c: 'k', renk: i === 2 ? 'ok' : 'muted' });

    /* Gaz akışı (pendeluft vs PPV) */
    const ustYol = [[kx + 38, ky - 42], [kx + 6, ky - 6], [kx, ky]];
    const altYol = [[kx, ky], [kx + 6, ky + 6], [kx + 38, ky + 42]];
    const tamYol = [[kx + 56, ky - 50], [kx + 20, ky - 22], [kx, ky], [kx + 20, ky + 22], [kx + 56, ky + 50]];
    if (i === 0) {
      s += S.akis(tamYol, t, { renk: 'crit', n: 4, hiz: 0.65 });
      s += S.rozet(dar ? 90 : 120, cy + 88, 'Pendeluft: üst → alt', { dolgu: 'crit-soft', renk: 'crit' });
    } else if (i === 1) {
      s += S.akis(tamYol, t, { renk: 'warn', n: 4, hiz: 0.65, ters: true });
      s += S.rozet(dar ? 90 : 120, cy + 88, 'Pendeluft: alt → üst', { dolgu: 'warn-soft', renk: 'warn' });
    } else {
      s += S.akis([[kx - 60, ky], [kx, ky], [kx + 46, ky + 46]], t, { renk: 'ok', n: 4, hiz: 0.65 });
      s += S.rozet(dar ? 90 : 120, cy + 88, 'PPV: iki etki giderilir', { dolgu: 'ok-soft', renk: 'ok' });
    }
    return s;
  }

  VIZ.kl06a_pnomotoraks = (el) => SEKIL.adim(el, {
    baslik: 'Açık pnömotoraksta mediastinal kayma ve paradoksal solunum',
    vb: [640, 290], vbDar: [360, 340], hareket: true, oto: false,
    adimlar: PN_AD.map((a, idx) => ({ ad: a.ad, metin: a.metin, ciz: (S, t) => pnCiz(S, idx, t) }))
  });

  /* ---------- 3) OLV şant, HPV ve akciğer koruma ---------- */
  const OLV_VERI = {
    sant: {
      ad: 'Şant ve HPV',
      metin: 'Kollabe üst akciğerde perfüzyon sürdüğü için %20–30 sağdan sola intrapulmoner şant gelişir ve A–a O2 gradyanı genişler. Hipoksik pulmoner vazokonstriksiyon (HPV) üst akciğer akımını azaltır; yetersiz kalırsa cerrah pulmoner arteri klempleyebilir. [[K7 s. 1017]][[K7 s. 1023]]'
    },
    inhibe: {
      ad: 'HPV’yi inhibe edenler',
      metin: 'Pulmoner hipertansiyon, hipokapnik alkaloz, artmış kalp debisi ve PvO2, hipotermi, vazodilatörler (nitrogliserin, nitroprussid, NO), PDE inhibitörleri (milrinon, enoksimon, inamrinon), β-agonistler, kalsiyum kanal blokerleri ve inhalasyon anestezikleri HPV’yi inhibe ederek şantı artırır. [[K7 s. 1023–1024]]'
    },
    azaltan: {
      ad: 'Ventile akımı azaltanlar',
      metin: 'Ventile akciğerde yüksek PEEP, hiperventilasyon veya yüksek PIP ile artan ortalama hava yolu basıncı, düşük FiO2, normoksik damarlarda daha güçlü etki gösteren vazokonstriktörler ve intrinsik PEEP kanı kollabe akciğere iterek HPV’yi karşılar. [[K7 s. 1024]]'
    },
    koruma: {
      ad: 'Akciğer koruyucu ventilasyon',
      metin: 'Bağımlı akciğer hiperperfüzyon ve VILI, kollabe akciğer ise cerrahi travma ve iskemi–reperfüzyon hasarı riski altındadır. Tek akciğerde ≤4–5 mL/kg PBW tidal hacim ve atelektaziyi önleyecek yeterli PEEP önerilir; dakika ventilasyonu korunursa PaCO2 genellikle değişmez. [[K7 s. 1024]]'
    }
  };

  function olvCiz(S, t, p) {
    const W = S.w, dar = S.dar, sId = p.s;
    let s = '';
    if (sId === 'sant' || sId === 'inhibe' || sId === 'azaltan') {
      const lx = 14, lw = dar ? W - 28 : 300;
      /* Sol blok: iki akciğer ve şant devresi */
      s += S.kutu(lx, 14, lw, 92, { dolgu: 'warn-soft', renk: 'warn', kesik: true });
      s += S.t(lx + 14, 38, 'Üst akciğer (kollabe, ventile değil)', { c: 'b', renk: 'warn' });
      const ustAk = sId === 'sant' ? 'HPV akımı azaltır (%20–30 şant)' : (sId === 'inhibe' ? 'HPV inhibe → şant ↑↑' : 'Kan dolaylı olarak buraya itilir → şant ↑');
      s += S.t(lx + 14, 62, ustAk, { c: 'k', renk: sId === 'sant' ? 'ink' : 'crit' });
      s += S.t(lx + 14, 86, 'Oksijenlenmemiş kan →', { c: 'k m' });

      s += S.kutu(lx, 126, lw, 92, { dolgu: 'clin-soft', renk: 'clin' });
      s += S.t(lx + 14, 150, 'Alt (bağımlı) akciğer (ventile)', { c: 'b', renk: 'clin' });
      const altAk = sId === 'azaltan' ? 'Direnç ↑ → kan akımı azalır' : 'Oksijenlenmiş kan dönüşü baskın';
      s += S.t(lx + 14, 174, altAk, { c: 'k', renk: sId === 'azaltan' ? 'crit' : 'ok' });
      s += S.t(lx + 14, 198, 'Oksijenlenmiş kan →', { c: 'k m' });

      if (!dar) {
        const rx = 334, rw = W - rx - 14;
        if (sId === 'sant') {
          s += S.kutu(rx, 14, rw, 204, { dolgu: 'paper', renk: 'accent' });
          s += S.t(rx + 14, 42, 'Sistemik karışım sonucu', { c: 'b', renk: 'accent' });
          ['• Genişlemiş A–a O2 gradyanı', '• Sık hipoksemi eğilimi', '• Dakika ventilasyonu korunursa', '  CO2 eliminasyonu genellikle değişmez', '• Son çare: PA klemplemesi'].forEach((l, k) => {
            s += S.t(rx + 14, 72 + k * 24, l, { c: 'k' });
          });
        } else if (sId === 'inhibe') {
          s += S.kutu(rx, 14, rw, 204, { dolgu: 'crit-soft', renk: 'crit' });
          s += S.t(rx + 14, 38, 'HPV’yi inhibe edenler', { c: 'b', renk: 'crit' });
          ['• Pulmoner hipertansiyon · hipotermi', '• Hipokapnik alkaloz · ↑ kalp debisi / PvO2', '• Vazodilatörler: NTG, SNP, nitrik oksit', '• PDE inh.: milrinon, enoksimon, inamrinon', '• β-agonistler · KKB · inhalasyon ajanları'].forEach((l, k) => {
            s += S.t(rx + 14, 64 + k * 26, l, { c: 'k' });
          });
        } else {
          s += S.kutu(rx, 14, rw, 204, { dolgu: 'warn-soft', renk: 'warn' });
          s += S.t(rx + 14, 38, 'Ventile akciğer akımını azaltanlar', { c: 'b', renk: 'warn' });
          ['1. Yüksek ortalama hava yolu basıncı', '   (yüksek PEEP, hiperventilasyon, yüksek PIP)', '2. Düşük FiO2 (ventile akciğerde HPV)', '3. Normoksik damarda güçlü vazokonstriktör', '4. İntrinsik PEEP (yetersiz ekspirasyon)'].forEach((l, k) => {
            s += S.t(rx + 14, 64 + k * 26, l, { c: 'k' });
          });
        }
      } else {
        const y0 = 232;
        if (sId === 'sant') {
          s += S.kutu(lx, y0, lw, 130, { dolgu: 'paper', renk: 'accent', yazi: ['Geniş A–a O2 gradyanı · sık hipoksemi', 'CO2 atılımı genelde değişmez', 'Son çare: cerrahi PA klemplemesi'] });
        } else if (sId === 'inhibe') {
          s += S.kutu(lx, y0, lw, 150, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Pulmoner HT · hipokapnik alkaloz · hipotermi', '↑ Kalp debisi / PvO2 · inhalasyon ajanları', 'NTG/SNP/NO · PDE inh. · β-agonist · KKB'] });
        } else {
          s += S.kutu(lx, y0, lw, 150, { dolgu: 'warn-soft', renk: 'warn', yazi: ['1. Yüksek PEEP / PIP / hiperventilasyon', '2. Düşük FiO2 (ventile akciğerde HPV)', '3. Vazokonstriktörler · 4. İntrinsik PEEP'] });
        }
      }
    } else {
      /* koruma sekmesi */
      const bw = dar ? W - 28 : 296;
      s += S.kutu(14, 16, bw, 114, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Üst (kollabe) akciğer hasarı', 'Cerrahi travma', 'İskemi–reperfüzyon hasarı'] });
      s += S.kutu(dar ? 14 : 330, dar ? 142 : 16, bw, 114, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Alt (ventile) akciğer hasarı', 'Hiperperfüzyon', 'Büyük TV → ventilatör hasarı (VILI)'] });
      s += S.kutu(14, dar ? 270 : 148, W - 28, 86, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Akciğer koruyucu strateji (iyatrojenik hasarı önler)', 'Tidal hacim ≤ 4–5 mL/kg PBW + atelektaziyi önleyecek yeterli PEEP'] });
    }
    return s;
  }

  VIZ.kl06a_olv = (el) => SEKIL.sahne(el, {
    baslik: 'Tek akciğer ventilasyonunda şant, HPV ve akciğer koruma',
    vb: [640, 260], vbDar: [380, 400],
    secenek: { id: 's', ad: 'Odak', liste: Object.keys(OLV_VERI).map((d) => ({ d, ad: OLV_VERI[d].ad })) },
    ciz: olvCiz,
    metin: (p) => OLV_VERI[p.s].metin
  });

  /* ---------- 4) DLT ve bronşiyal bloker anatomisi (SEKIL.cizim) ---------- */
  VIZ.kl06a_dlt = (el) => SEKIL.cizim(el, {
    baslik: 'Sol DLT, sağ DLT ve bronşiyal bloker yerleşimi',
    giris: 'Şematik çizim. Numaralı anatomik yapılara veya cihaz bileşenlerine dokunarak sol DLT, sağ üst lob açıklıklı sağ DLT ve bronşiyal bloker özelliklerini inceleyin. [[K7 s. 1026–1034]]',
    gorunumler: [
      {
        ad: 'Karşılaştırmalı görünüm',
        resim: 'img/klinik/06a-dlt-bloker.webp',
        en: 1024,
        boy: 687,
        noktalar: [
          { x: 174, y: 192, ad: 'Trakeal kaf (sol DLT)', metin: 'Trakeal kaf genellikle 5–10 mL hava ile şişirilir. Bütün DLT’lerde alt trakeada sonlanan kısa endotrakeal lümen, uzun endobronşiyal lümen, önceden şekillendirilmiş kavis ve iki kaf bulunur; sık boyutlar 35F–41F’tir. [[K7 s. 1025–1026]][[K7 s. 1030]]' },
          { x: 174, y: 276, ad: 'Trakeal açıklık ve karina düzeyi', metin: 'Erişkin trakeası ortalama 11–13 cm uzunluğundadır; krikoid kıkırdakta (C6) başlar ve sternomanubriyal eklem arkasında (T5) karinada ikiye ayrılır. [[K7 s. 1026]]' },
          { x: 213, y: 368, ad: 'Sol DLT mavi bronşiyal kaf', metin: 'Doğru yerleşimde mavi bronşiyal kafın üst kenarı karinanın hemen altında görünür ama karinaya taşmaz; kaçak kaybolana kadar (1–2 mL) şişirilir, aşırı şişirme trakeobronşiyal rüptür yapabilir. [[K7 s. 1030–1031]][[K7 s. 1033]]' },
          { x: 243, y: 416, ad: 'Sol DLT endobronşiyal uç', metin: 'Sol ana bronş trakeadan daha yatay açıyla ayrılır ve tipik olarak karinadan yaklaşık 5 cm distalde üst ve alt loba bölünür; uç lob ağzını tıkamadan ana bronşta durmalıdır. [[K7 s. 1026]][[K7 s. 1031]]' },
          { x: 440, y: 342, ad: 'Sağ ana bronş ve üst lob ağzı', metin: 'Sağ ana bronş daha geniş çaplı ve daha diktir; sağ üst lob bronşu ağzı karinadan tipik olarak 1–2,5 cm uzakta erken ayrılır (bazen doğrudan trakeadan da çıkabilir). [[K7 s. 1026]]' },
          { x: 483, y: 355, ad: 'Sağ DLT yan açıklığı (portal)', metin: 'Sağ DLT’de sağ üst lobu ventile etmek için modifiye kaf ve yan açıklık bulunur. Sol ana bronş kitlesi/anevrizma basısı, sol pnömonektomi, sol tek akciğer nakli ve sol sleeve rezeksiyonda sağ DLT önerilir. [[K7 s. 1017]][[K7 s. 1026–1027]]' },
          { x: 452, y: 432, ad: 'Sağ DLT bronkus intermedius ucu', metin: 'Sağ bronş üst, orta ve alt lob dallarına ayrılır; sağ DLT yerleşimi fiberoptik bronkoskop endobronşiyal lümenden geçirilerek yan açıklık üst lob ağzıyla hizalı görülünce doğrulanır. [[K7 s. 1026]][[K7 s. 1031]]' },
          { x: 842, y: 192, ad: 'Tek lümenli endotrakeal tüp', metin: 'Bronşiyal blokerle birlikte kullanıldığında hasta postoperatif entübe kalacaksa standart tüple değişim gerektirmez; entübe kritik, zor entübasyonlu ve trakeostomili hastalarda da iyi bir seçimdir. [[K7 s. 1033–1034]]' },
          { x: 856, y: 298, ad: 'Bronşiyal bloker kateteri (7F / 9F)', metin: '1,4 mm çaplı iç lümeninden distalde tel halka biçiminde çıkan naylon kılavuz tel geçer; küçük merkezi lümen nedeniyle akciğer yavaş/bazen tam olmadan kollabe olur ve sekresyon aspirasyonu zordur. [[K7 s. 1033–1034]]' },
          { x: 883, y: 388, ad: 'Küresel bloker kafı (4–8 mL)', metin: 'Yüksek hacimli düşük basınçlı kaf küresel (sağ blokajı kolaylaştırır) veya eliptik olabilir; FOB bronş ağzı ötesine geçirilip yönlendirildikten sonra 4–8 mL hava ile şişirilir ve lateralde yeniden doğrulanır. [[K7 s. 1033–1034]]' }
        ]
      }
    ]
  });

  /* ---------- 5) DLT yerleştirme, klinik kontrol, FOB ve malpozisyon ---------- */
  const FOB_AD = [
    {
      ad: 'Yerleştirme (90°)',
      metin: 'Eğri MacIntosh bleyd (veya videolaringoskop) ile distal kavis öne bakacak biçimde ilerletilir; vokal kordları geçince hedef bronşa doğru 90° döndürülür (~29 cm ya da FOB üzerinden). Zor entübasyonda tüp değiştiriciyle takılan DLT sıklıkla sağ bronşa girer. [[K7 s. 1028–1029]]'
    },
    {
      ad: 'Klempleme protokolü',
      metin: 'Trakeal kaf (5–10 mL) şişirilip bilateral ses doğrulanır; bronşiyal kaf (1–2 mL) şişirilip sırayla trakeal ve bronşiyal lümen klemplenir. Doğru konumda klempli tarafta ses ve hemitoraks hareketi kaybolur, nem değişmez; açık tarafta nem solukta kaybolup ekspirasyonda döner. [[K7 s. 1030–1031]]'
    },
    {
      ad: 'FOB doğrulaması',
      metin: 'Çoğu DLT 3,6–4,2 mm bronkoskopu alır. Sol DLT’de trakeal lümenden karina ve karinanın hemen altındaki mavi bronşiyal kafın üst kenarı görülür; sağ DLT’de endobronşiyal lümenden yan açıklık–sağ üst lob hizası doğrulanır. Lateral pozisyonda yeniden kontrol şarttır. [[K7 s. 1031–1032]]'
    },
    {
      ad: '3 klasik malpozisyon',
      metin: 'Malpozisyonda akciğer sönmez, kompliyans düşük görünür ve ekshale tidal hacim düşer. Sol DLT ya çok distaldir (lob ağzını tıkar), ya çok proksimaldir (kaf karina üstünde trakeayı tıkar — kafı indirmek tanıya yardım eder) ya da yanlışlıkla sağ bronştadır. [[K7 s. 1032]]'
    },
    {
      ad: 'Yanlış bronştan düzeltme',
      metin: 'Tüp yanlış bronşa girmişse: (1) FOB bronşiyal lümenden tüp ucuna geçirilir; (2) tüp + FOB birlikte karinanın hemen üstüne çekilir; (3) yalnız FOB doğru bronşa ilerletilir; (4) DLT stile görevi gören FOB üzerinden nazikçe kaydırılır. [[K7 s. 1033]]'
    }
  ];

  function fobCiz(S, i) {
    const W = S.w, dar = S.dar;
    let s = '';
    if (i === 0) {
      const bw = dar ? W - 28 : 196;
      const kartlar = [
        ['1. Laringoskopi', 'MacIntosh eğri bleyd', 'veya videolaringoskop', 'basic'],
        ['2. Kord sonrası 90°', 'Konkavite öne → 90° çevir', 'Dişlerde ~29 cm veya FOB', 'accent'],
        ['3. Zor hava yolu', 'Önce tek lümen ETT +', 'tüp değiştirici (sıklıkla sağa)', 'warn']
      ];
      kartlar.forEach(([b, l1, l2, col], k) => {
        const x = dar ? 14 : 14 + k * 208, y = dar ? 14 + k * 106 : 36;
        s += S.kutu(x, y, bw, dar ? 92 : 168, { dolgu: col + '-soft', renk: col, yazi: [b, l1, l2], yc: 'b' });
        if (!dar && k < 2) s += S.ok([[x + bw + 2, y + 84], [x + bw + 12, y + 84]], { renk: 'muted' });
      });
    } else if (i === 1) {
      const bw = dar ? W - 28 : 296;
      s += S.kutu(14, 16, bw, 114, { dolgu: 'basic-soft', renk: 'basic', yazi: ['1–2. Trakeal kaf (5–10 mL)', 'Bilateral ses kontrolü', 'Tek ses → tüp çok ileri'] });
      s += S.kutu(dar ? 14 : 330, dar ? 142 : 16, bw, 114, { dolgu: 'accent-soft', renk: 'accent', yazi: ['3–5. Bronşiyal kaf (1–2 mL)', 'Trakeal lümen klempli → sol ses', 'Sağda ses → kısa / yanlış taraf'] });
      s += S.kutu(14, dar ? 268 : 148, W - 28, 108, { dolgu: 'ok-soft', renk: 'ok', yazi: ['6–7. Bronşiyal lümen klempli → sağ ses · Doğru yerleşimde:', 'Klempli taraf: ses yok · hareket yok · nem değişmez', 'Açık taraf: ses sürer · hemitoraks kalkar · nem inspirasyonda kaybolur · OLV balon kompliyansı'] });
    } else if (i === 2) {
      /* Şematik FOB görüş dairesi (Şekil 25-9 esinli, temiz şematik) */
      const cx = dar ? 180 : 200, cy = 148, r = 104;
      s += S.daire(cx, cy, r, { dolgu: 'paper', renk: 'ink', w: 2.5 });
      /* Karina dikey ayırıcı */
      s += S.cizgi([[cx + 12, cy - 52], [cx + 12, cy + 72]], { renk: 'clin', w: 4 });
      /* Sol taraf: bronşiyal lümen + mavi kaf */
      s += S.daire(cx - 42, cy + 10, 34, { dolgu: 'basic-soft', renk: 'basic', w: 2.5 });
      s += S.daire(cx - 42, cy + 10, 20, { dolgu: 'paper', renk: 'basic', w: 2 });
      /* Sağ taraf: sağ ana bronş ve sağ üst lob ağzı */
      s += S.daire(cx + 52, cy + 12, 26, { dolgu: 'clin-soft', renk: 'clin', w: 2 });
      s += S.daire(cx + 70, cy - 26, 13, { dolgu: 'clin-soft', renk: 'clin', w: 1.5 });
      s += S.t(cx - 42, cy + 62, 'Mavi kaf (üst sınır)', { a: 'middle', c: 'b k', renk: 'basic' });
      s += S.t(cx + 12, cy - 66, 'Karina', { a: 'middle', c: 'b k', renk: 'clin' });
      s += S.t(cx + 56, cy + 54, 'Sağ bronş', { a: 'middle', c: 'k', renk: 'clin' });
      const lx = dar ? 14 : 340, ly = dar ? 272 : 34, lw = dar ? W - 28 : 286;
      s += S.kutu(lx, ly, lw, 126, { dolgu: 'accent-soft', renk: 'accent', yazi: ['FOB Doğrulama (3,6–4,2 mm)', 'Sol DLT: trakeal lümenden karina + mavi kaf', 'Sağ DLT: endobronşiyal lümenden yan açıklık', 'Lateral pozisyonda mutlaka yeniden kontrol'] });
      s += S.kutu(lx, ly + 138, lw, 68, { dolgu: 'ok-soft', renk: 'ok', yazi: ['Kaf şişirme sınırı', 'Açık trakeal lümenden kaçak kaybolana kadar'] });
    } else if (i === 3) {
      const bw = dar ? W - 28 : 196;
      [
        ['1. Çok distal', 'Mavi kaf görünmez', 'Üst/alt lob ağzını tıkar', 'Kaf inince düzelir', 'warn'],
        ['2. Çok proksimal', 'Kaf karina üstünde', 'Trakeal lümeni de tıkar', 'Kaf inince düzelir', 'crit'],
        ['3. Yanlış bronş', 'Sol DLT sağ bronşta', 'Sağ DLT sol bronşta', 'FOB ile yeniden yönlendir', 'basic']
      ].forEach(([b, l1, l2, l3, col], k) => {
        const x = dar ? 14 : 14 + k * 208, y = dar ? 14 + k * 124 : 36;
        s += S.kutu(x, y, bw, dar ? 110 : 194, { dolgu: col + '-soft', renk: col, yazi: [b, l1, l2, l3], yc: 'b' });
      });
    } else {
      const bw = dar ? W - 28 : 144;
      [
        ['Adım 1', 'FOB bronşiyal lümenden', 'tüp ucuna ilerletilir', 'basic'],
        ['Adım 2', 'Tüp + FOB birlikte', 'karina üstüne çekilir', 'warn'],
        ['Adım 3', 'Yalnız FOB doğru', 'ana bronşa girer', 'accent'],
        ['Adım 4', 'DLT stile FOB üzerinden', 'nazikçe ilerletilir', 'ok']
      ].forEach(([b, l1, l2, col], k) => {
        const x = dar ? 14 : 12 + k * 156, y = dar ? 12 + k * 96 : 48;
        s += S.kutu(x, y, bw, dar ? 84 : 168, { dolgu: col + '-soft', renk: col, yazi: [b, l1, l2], yc: 'b' });
        if (!dar && k < 3) s += S.ok([[x + bw + 1, y + 84], [x + bw + 11, y + 84]], { renk: 'muted' });
      });
    }
    return s;
  }

  VIZ.kl06a_fob = (el) => SEKIL.adim(el, {
    baslik: 'DLT yerleştirme, klinik protokol ve bronkoskopik düzeltme',
    vb: [640, 280], vbDar: [360, 480], oto: false,
    adimlar: FOB_AD.map((a, idx) => ({ ad: a.ad, metin: a.metin, ciz: (S) => fobCiz(S, idx) }))
  });
})();
