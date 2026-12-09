(function () {
  'use strict';
  const VIZ = window.VIZ;
  const f1 = (v) => String(Math.round(v * 10) / 10);
  const P = (S, d, o = {}) =>
    `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const EL = (S, x, y, rx, ry, o = {}) =>
    `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.4};opacity:${o.op ?? 1}"/>`;
  const C = (S, x, y, r, o = {}) =>
    `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.5};opacity:${o.op ?? 1}"/>`;

  /* ---------- 1) Perioperatif sıcaklık eğrisi (Şekil 52–1, SEKIL.grafik) ---------- */
  const ISI_YOK = (x) => (x <= 1 ? 37 - 2 * x : x <= 4 ? 35 - (x - 1) / 3 : 34);
  const ISI_ON = (x) => (x <= 1 ? 37 - 0.9 * x : x <= 4 ? 36.1 - 0.25 * (x - 1) : 35.35);
  const ISI_AKTIF = (x) => (x <= 1 ? 37 - 1.5 * x : x <= 4 ? 35.5 + 0.12 * (x - 1) : 35.86);
  VIZ.kl26_isi = (el) => SEKIL.grafik(el, {
    baslik: 'Genel anestezide çekirdek sıcaklık seyri (Şekil 52–1) ve ısıtma etkisi',
    vb: [640, 330],
    vbDar: [380, 395],
    x: { min: 0, max: 7, ad: 'Anestezi süresi (saat)', adimlar: [0, 1, 2, 3, 4, 5, 6, 7] },
    y: { min: 33, max: 38, ad: 'Çekirdek sıcaklık (°C)', adimlar: [33, 34, 35, 36, 37, 38] },
    secenek: {
      id: 'mod',
      ad: 'Yaklaşım',
      liste: [
        { d: 'yok', ad: 'Isıtmasız (Şekil 52–1)' },
        { d: 'on', ad: '30 dk ön ısıtma (şematik)' },
        { d: 'aktif', ad: 'İntraop. aktif ısıtma (şematik)' }
      ]
    },
    param: [{ id: 'saat', ad: 'İzlem saati', min: 0, max: 7, adim: 0.5, deger: 1, birim: 'sa' }],
    bolgeler: () => [
      { x1: 0, x2: 1, renk: 'warn-soft', ad: '' },
      { x1: 1, x2: 4, renk: 'basic-soft', ad: '' },
      { x1: 4, x2: 7, renk: 'ok-soft', ad: '' }
    ],
    yatay: () => [{ y: 36, ad: '', renk: 'crit' }],
    dikey: (p) => [{ x: p.saat, ad: '', renk: 'accent' }],
    egriler: [
      { f: ISI_YOK, renk: 'crit', w: 3 },
      { f: ISI_ON, renk: 'ok', kesik: true, w: 2.4, goster: (p) => p.mod === 'on' },
      { f: ISI_AKTIF, renk: 'basic', kesik: true, w: 2.4, goster: (p) => p.mod === 'aktif' }
    ],
    noktalar: (p) => {
      const pts = [{ x: p.saat, y: ISI_YOK(p.saat), renk: 'crit' }];
      if (p.mod === 'on') pts.push({ x: p.saat, y: ISI_ON(p.saat), renk: 'ok' });
      if (p.mod === 'aktif') pts.push({ x: p.saat, y: ISI_AKTIF(p.saat), renk: 'basic' });
      return pts;
    },
    ek: (S, p, X, Y) => {
      const dar = S.dar;
      const bw = dar ? 186 : 220, bx = X(7) - bw - 4, by = Y(37.9);
      let s = S.t(X(0.5), Y(37.72), dar ? 'Faz 1' : 'Faz 1: Dağılım', { a: 'middle', c: 'k m' });
      s += S.t(X(dar ? 1.85 : 2.4), Y(37.72), dar ? 'Faz 2' : 'Faz 2: Çevreye kayıp', { a: 'middle', c: 'k m' });
      s += S.t(X(5.5), Y(33.25), 'Faz 3: Plato', { a: 'middle', c: 'k m' });
      s += S.t(X(6.9), Y(36.12), '36 °C (hipotermi sınırı)', { a: 'end', c: 'k', renk: 'crit' });
      s += S.t(X(5.5), Y(33.68), 'Isıtmasız (K7 Şekil 52–1)', { a: 'middle', c: 'b k', renk: 'crit' });
      if (p.mod === 'on') s += S.t(X(5.5), Y(35.58), 'Ön ısıtma (şematik)', { a: 'middle', c: 'b k', renk: 'ok' });
      if (p.mod === 'aktif') s += S.t(X(5.5), Y(35.65), 'Aktif ısıtma (şematik)', { a: 'middle', c: 'b k', renk: 'basic' });
      s += S.t(X(p.saat) + (p.saat >= 6 ? -6 : 6), Y(33.25), `${String(p.saat).replace('.', ',')} sa`, { a: p.saat >= 6 ? 'end' : 'start', c: 'b k', renk: 'accent' });
      s += S.kutu(bx, by, bw, 58, { dolgu: 'paper', renk: 'line', r: 8 });
      s += S.t(bx + 10, by + 17, dar ? 'Eşikler arası aralık' : 'Eşikler arası aralık mekanizması', { c: 'b k' });
      s += S.t(bx + 10, by + 35, '• Her %1 izofluran → eşik −3 °C', { c: 'k' });
      s += S.t(bx + 10, by + 51, dar ? '• Nöraksiyelde de genişler' : '• Nöraksiyel blokta da aralık genişler', { c: 'k m' });
      return s;
    },
    okuma: (p) => {
      const idx = p.saat <= 1 ? 0 : p.saat <= 4 ? 1 : 2;
      const tYok = ISI_YOK(p.saat).toFixed(1).replace('.', ',');
      if (p.mod === 'on') return `${KL26_OKUMA.isi[idx][1]} Ön ısıtma perifer–çekirdek farkını küçülterek ilk evredeki düşüşü sınırlar (ısıtmasız eğride ${String(p.saat).replace('.', ',')} sa: ${tYok} °C) [[K7 s. 2293–2295]].`;
      if (p.mod === 'aktif') return `${KL26_OKUMA.isi[idx][1]} Aktif ısıtma, sıvı ve gaz ısıtma ikinci evrede çevreye ısı kaybını hedefler (ısıtmasız eğride ${String(p.saat).replace('.', ',')} sa: ${tYok} °C) [[K7 s. 2293–2295]].`;
      return `${KL26_OKUMA.isi[idx][1]} (Kitap örneği: 0 sa 37 °C → 1 sa 35 °C → 4 sa 34 °C → 7 sa 34 °C; seçili nokta ${tYok} °C) [[K7 s. 2293–2294]].`;
    }
  });

  /* ---------- 2) Basınçlı sıcak hava sistemi (SEKIL.cizim) ---------- */
  VIZ.kl26_isitma = (el) => SEKIL.cizim(el, {
    baslik: 'Basınçlı sıcak hava sistemi',
    giris: 'Cihazın ameliyat öncesi ve sonrası kullanımını görmek için bir nokta seçin. [[K7 s. 2295–2296]]',
    gorunumler: [{
      ad: 'Isıtma sistemi',
      resim: 'img/klinik/26-isitma.webp',
      en: 1024,
      boy: 512,
      noktalar: KL26_OKUMA.isitma.map(([ad, metin], i) => ({ ad, metin, x: i ? 670 : 86, y: i ? 241 : 261 }))
    }]
  });

  /* ---------- 3) Malign hipertermi: RyR1 kanalı, sarkomer & hipermetabolizma animasyonu ---------- */
  VIZ.kl26_kas = (el) => SEKIL.sahne(el, {
    baslik: 'İskelet kasında RyR1 kalsiyum kanalı, kasılma ve hipermetabolizma',
    vb: [640, 315],
    vbDar: [360, 465],
    hareket: true,
    sure: 6,
    secenek: {
      id: 'k',
      ad: 'Hücresel durum',
      liste: [
        { d: 'normal', ad: 'Normal gevşeme' },
        { d: 'mh', ad: 'Tetikleyici → MH krizi' },
        { d: 'dant', ad: 'Dantrolen blokajı' }
      ]
    },
    ciz: (S, t, p) => {
      const dar = S.dar, mh = p.k === 'mh', dant = p.k === 'dant';
      const ax = 16, ay = 14, aw = dar ? 328 : 374, ah = dar ? 226 : 286;
      let s = S.kutu(ax, ay, aw, ah, { dolgu: 'paper', renk: 'line', r: 10 });
      s += S.t(ax + 14, ay + 22, 'Sarkoplazmik retikulum (SR), RyR1 ve aktin–miyozin', { c: 'b k' });
      /* SR kesesi (üstte) */
      const sx = ax + 24, sy = ay + 42, sw = aw - 48, sh = 74;
      s += S.kutu(sx, sy, sw, sh, { dolgu: 'basic-soft', renk: 'basic', r: 16, w: 2 });
      s += S.t(sx + 14, sy + 22, 'Sarkoplazmik retikulum (yüksek Ca²⁺ deposu)', { c: 'b k', renk: 'basic' });
      /* RyR1 kanalı (alt zarda iki protein alt birimi) */
      const rx = sx + sw * 0.5, ry = sy + sh;
      const gap = mh ? 18 : dant ? 4 : 6;
      s += S.kutu(rx - gap - 18, ry - 12, 18, 26, { dolgu: mh ? 'crit' : 'accent', renk: 'ink', r: 4 });
      s += S.kutu(rx + gap, ry - 12, 18, 26, { dolgu: mh ? 'crit' : 'accent', renk: 'ink', r: 4 });
      s += S.t(rx + gap + 22, ry + 18, 'RyR1 kanalı (kr. 19)', { c: 'b k', renk: mh ? 'crit' : 'accent' });
      if (dant) {
        s += EL(S, rx, ry + 2, 12, 7, { dolgu: 'ok', renk: 'ink', w: 1.4 });
        s += S.t(rx - gap - 24, ry + 6, 'Dantrolen', { a: 'end', c: 'b k', renk: 'ok' });
      }
      /* Ca²⁺ iyon akışı */
      const sarkY = ry + 68;
      if (mh) {
        s += S.akis([ [rx - 8, ry - 6], [rx - 18, sarkY] ], t, { renk: 'crit', n: 5, hiz: 0.55, r: 3.6 });
        s += S.akis([ [rx + 8, ry - 6], [rx + 18, sarkY] ], t + 0.3, { renk: 'crit', n: 5, hiz: 0.55, r: 3.6 });
        s += S.t(rx - gap - 24, ry + 24, 'Denetimsiz Ca²⁺ ↑↑', { a: 'end', c: 'b k', renk: 'crit' });
      } else {
        s += S.akis([ [rx, ry + 2], [rx, sarkY - 12] ], t, { renk: dant ? 'ok' : 'basic', n: 1, hiz: 0.12, r: 2.5 });
      }
      /* Sarkomer / troponin + aktin–miyozin filamentleri */
      const kasil = mh ? 0.5 + 0.5 * Math.sin(t * 5) : 0;
      const dx = mh ? 12 + kasil * 8 : 0;
      s += S.kutu(sx + 10, sarkY - 10, sw - 20, 62, { dolgu: mh ? 'crit-soft' : 'paper', renk: mh ? 'crit' : 'line', r: 8 });
      for (let row = 0; row < 2; row++) {
        const fy = sarkY + 12 + row * 24;
        s += P(S, `M${sx + 24} ${fy} H${rx - 18 + dx}`, { renk: 'basic', w: 3.5 });
        s += P(S, `M${sx + sw - 24} ${fy} H${rx + 18 - dx}`, { renk: 'basic', w: 3.5 });
        s += P(S, `M${rx - 36} ${fy - 7} H${rx + 36}`, { renk: mh ? 'crit' : 'clin', w: 4 });
      }
      s += S.t(rx, sarkY + 72, mh ? 'Troponin inhibisyonu kalkar → sürekli kasılma!' : dant ? 'Ca²⁺ salınımı baskılanır → kas gevşer' : 'Troponin inhibisyonu korunur', { a: 'middle', c: 'b k', renk: mh ? 'crit' : dant ? 'ok' : 'muted' });
      /* Sağ / alt metabolik gösterge paneli */
      const px = dar ? 16 : 404, py = dar ? 252 : 14, pw = dar ? 328 : 220, ph = dar ? 198 : 286;
      s += S.kutu(px, py, pw, ph, { dolgu: 'paper', renk: 'line', r: 10 });
      s += S.t(px + 14, py + 22, 'Hücresel metabolik yanıt (şematik)', { c: 'b k' });
      const vals = mh ? [0.95, 0.92, 0.96, 0.90] : dant ? [0.30, 0.28, 0.30, 0.25] : [0.22, 0.22, 0.22, 0.20];
      const lbls = ['ATPaz etkinliği', 'O₂ tüketimi', 'CO₂ üretimi', 'Laktat & Isı'];
      lbls.forEach((ad, idx) => {
        const by = py + 44 + idx * (dar ? 36 : 54);
        const bw = pw - 28;
        s += S.t(px + 14, by, ad, { c: 'k b' });
        s += S.kutu(px + 14, by + 6, bw, 12, { dolgu: 'paper', renk: 'line', r: 6 });
        const col = mh ? 'crit' : dant ? 'ok' : 'basic';
        s += S.kutu(px + 14, by + 6, Math.max(14, bw * vals[idx]), 12, { dolgu: col, renk: col, r: 6 });
      });
      return s;
    },
    metin: (p) => KL26_OKUMA.kas[p.k === 'normal' ? 0 : p.k === 'mh' ? 1 : 2][1]
  });

  /* ---------- 4) Monitördeki değişiklikten kas hasarına (canlı izlem + idrar/CK) ---------- */
  VIZ.kl26_bulgu = (el) => SEKIL.sahne(el, {
    baslik: 'MH atağında kapnografi, hemodinami, sıcaklık ve kas yıkımı seyri',
    vb: [640, 325],
    vbDar: [360, 475],
    hareket: true,
    sure: 6,
    secenek: {
      id: 'ev',
      ad: 'Klinik aşama',
      liste: [
        { d: 'etco2', ad: '1. Kapnografi (ETCO₂ 2–3×)' },
        { d: 'hemo', ad: '2. Sempatik & Hemodinami' },
        { d: 'kas', ad: '3. Ateş, Miyoglobin & CK' }
      ]
    },
    ciz: (S, t, p) => {
      const dar = S.dar, ev = p.ev;
      const mx = 16, my = 14, mw = dar ? 328 : 374, mh = dar ? 244 : 294;
      let s = S.kutu(mx, my, mw, mh, { dolgu: 'paper', renk: 'line', r: 10 });
      s += S.t(mx + 14, my + 22, 'Ameliyathane monitörü (şematik dalga)', { c: 'b k' });
      /* EKG izlemi */
      const ecgY = my + 62, gx = mx + 16, gw = mw - 120;
      const freq = ev === 'etco2' ? 2.4 : ev === 'hemo' ? 3.6 : 4.2;
      const ePts = [];
      for (let u = 0; u <= 70; u++) {
        const uu = u / 70, xx = gx + uu * gw;
        const ph = (uu * freq + t * 0.6) % 1;
        let dy = 0;
        if (ph > 0.18 && ph < 0.24) dy = -4;
        else if (ph >= 0.24 && ph < 0.28) dy = 4;
        else if (ph >= 0.28 && ph < 0.33) dy = -18;
        else if (ph >= 0.33 && ph < 0.37) dy = 7;
        else if (ph >= 0.45 && ph < 0.56) dy = -5;
        ePts.push([xx, ecgY + dy]);
      }
      s += S.cizgi(ePts, { renk: 'ok', w: 2 });
      s += S.t(gx + gw + 10, ecgY - 6, ev === 'etco2' ? 'KH 84' : ev === 'hemo' ? 'KH 148 ↑' : 'KH 162', { c: 'b k', renk: ev === 'etco2' ? 'ok' : 'crit' });
      s += S.t(gx + gw + 10, ecgY + 12, ev === 'hemo' ? 'HT → ↓KB' : ev === 'kas' ? 'Aritmi!' : 'Sinüs', { c: 'k', renk: ev === 'etco2' ? 'muted' : 'warn' });
      /* Kapnografi kare dalgası (sabit ventilasyonda 2–3 kat yükselme) */
      const capBase = my + 168, capH = ev === 'etco2' ? 54 : 62;
      const cPts = [];
      for (let u = 0; u <= 80; u++) {
        const uu = u / 80, xx = gx + uu * gw;
        const ph = (uu * 2.5 - t * 0.25 + 10) % 1;
        const amp = (0.35 + 0.65 * Math.min(1, uu * 1.3)) * capH;
        const h = ph < 0.55 ? amp : 0;
        cPts.push([xx, capBase - h]);
      }
      s += S.cizgi(cPts, { renk: 'warn', w: 2.2 });
      s += S.t(gx + gw + 10, capBase - 30, ev === 'etco2' ? 'ETCO₂ 2–3× ↑' : 'ETCO₂ ↑↑', { c: 'b k', renk: 'warn' });
      s += S.t(gx + gw + 10, capBase - 12, 'Vent. sabit', { c: 'k m' });
      /* Sıcaklık eğilimi */
      const ty = my + mh - 36;
      s += S.rozet(mx + mw / 2, ty, ev === 'kas' ? 'Sıcaklık: her 5 dk’da +1 °C yükselebilir!' : 'Erken bulgu: açıklanamayan hiperkarbi + taşikardi', { dolgu: ev === 'kas' ? 'crit-soft' : 'warn-soft', renk: ev === 'kas' ? 'crit' : 'warn', w: mw - 24 });
      /* Sağ / alt panel: İdrar rengi (miyoglobinüri) + CK tepe değeri */
      const px = dar ? 16 : 404, py = dar ? 270 : 14, pw = dar ? 328 : 220, ph = dar ? 190 : 294;
      s += S.kutu(px, py, pw, ph, { dolgu: 'paper', renk: 'line', r: 10 });
      s += S.t(px + 14, py + 22, 'Kas yıkımı ve kan gazı', { c: 'b k' });
      /* İdrar kabı */
      const ux = px + 24, uy = py + 42, uw = 46, uh = 78;
      s += S.kutu(ux, uy, uw, uh, { dolgu: 'paper', renk: 'muted', r: 6 });
      s += `<path d="M${ux + 2} ${uy + 24} q11 -3 21 0 t21 0 v${uh - 26} h-42 Z" style="fill:${S.renk(ev === 'kas' ? 'crit' : 'warn-soft')};stroke:none"/>`;
      s += S.daire(ux + uw / 2, uy + 14, 4, { dolgu: ev === 'kas' ? 'crit-soft' : 'ok-soft', renk: ev === 'kas' ? 'crit' : 'ok', w: 1.4 });
      s += S.t(ux + uw + 12, uy + 22, ev === 'kas' ? 'Koyu idrar' : 'İdrar izlemi', { c: 'b k', renk: ev === 'kas' ? 'crit' : 'muted' });
      s += S.t(ux + uw + 12, uy + 40, ev === 'kas' ? 'Miyoglobinüri!' : 'Renk ve debi', { c: 'k' });
      s += S.t(ux + uw + 12, uy + 62, 'CK zirvesi: 12–18 sa', { c: 'k' });
      s += S.t(ux + uw + 12, uy + 80, '>20.000 IU/L güçlü', { c: 'b k', renk: ev === 'kas' ? 'crit' : 'muted' });
      s += S.t(px + 14, py + ph - 38, '• Mikst asidoz · K⁺ ↑ · SvO₂ ↓', { c: 'k' });
      s += S.t(px + 14, py + ph - 18, '• Gecikmiş dantrolen → ABY ve DİK riski', { c: 'k', renk: 'crit' });
      return s;
    },
    metin: (p) => KL26_OKUMA.bulgu[p.ev === 'etco2' ? 0 : p.ev === 'hemo' ? 1 : 2][1]
  });

  /* ---------- 5) MH krizinde ilk müdahale ve dallanan tedavi algoritması (Tablo 52–4) ---------- */
  VIZ.kl26_kriz = (el) => SEKIL.adim(el, {
    baslik: 'MH krizinde acil müdahale ve bulguya göre karar dalları (Tablo 52–4)',
    vb: [640, 385],
    vbDar: [360, 520],
    oto: false,
    ortak: (S, i) => {
      const dar = S.dar, x = S.w / 2, hw = dar ? 76 : 92;
      const eskenar = (cx, cy, metin, on) =>
        `<path d="M${cx} ${cy - 26} l${hw} 26 -${hw} 26 -${hw} -26 Z" style="fill:${S.renk(on ? 'accent-soft' : 'paper')};stroke:${S.renk(on ? 'accent' : 'muted')};stroke-width:${on ? 2.2 : 1.4};stroke-linejoin:round"/>`
        + S.t(cx, cy - (metin.length > 1 ? 3 : -4), metin, { a: 'middle', c: 'k b', lh: 14 });
      const kutu = (cx, y, w, h, metin, col, on) =>
        S.kutu(cx - w / 2, y, w, h, { yazi: metin, yc: 'k b', lh: 14, dolgu: on ? col + '-soft' : 'paper', renk: on ? col : 'line', w: on ? 2.2 : 1.4 });
      let s = '';
      /* Üst adım kutusu: İlk müdahale (adım 0) */
      s += kutu(x, 10, dar ? 336 : 560, 54, dar ? ['1. Volatil & süksinilkolini kes · Yardım çağır', '2. %100 O₂ + Dantrolen 2,5 mg/kg IV hemen'] : ['1. Volatili & süksinilkolini kes · Cerraha bildir · Yardım çağır', '2. %100 O₂ hiperventilasyon + Dantrolen 2,5 mg/kg IV hemen'], 'crit', i === 0);
      s += S.ok([ [x, 64], [x, 90] ], { renk: i >= 1 ? 'accent' : 'muted', w: 2 });
      /* Karar 1: Süren metabolik asidoz / ağır hiperkalemi / ateş */
      const c1 = dar ? 92 : 112, c2 = dar ? 268 : 320, c3 = dar ? 180 : 528;
      if (dar) {
        s += eskenar(c1, 118, ['Süren metabolik', 'asidoz?'], i === 1);
        s += S.ok([ [c1, 144], [c1, 174] ], { renk: i === 1 ? 'warn' : 'muted', w: i === 1 ? 2.4 : 1.4 });
        s += kutu(c1, 176, 160, 50, ['IV NaHCO₃ ver', '(hiperkarbi ağırlaşır!)'], 'warn', i === 1);
        s += eskenar(c2, 118, ['Ağır K⁺ ↑', 'var mı?'], i === 2);
        s += S.ok([ [c2, 144], [c2, 174] ], { renk: i === 2 ? 'clin' : 'muted', w: i === 2 ? 2.4 : 1.4 });
        s += kutu(c2, 176, 160, 50, ['Dekstroz 25–50 g +', 'Regüler insülin 10–20 Ü'], 'clin', i === 2);
        s += eskenar(c3, 272, ['Ateş yükseliyor', 'mu?'], i === 3);
        s += S.ok([ [c3, 298], [c3, 326] ], { renk: i === 3 ? 'basic' : 'muted', w: i === 3 ? 2.4 : 1.4 });
        s += kutu(c3, 328, 320, 50, ['Yüzey soğutma + soğuk IV + buzlu salin lavaj', '(dirençli olguda hipotermik baypas düşün)'], 'basic', i === 3);
        s += eskenar(c3, 414, ['Belirtiler kontrol', 'altına alındı mı?'], i === 4);
        s += S.ok([ [c3, 440], [c3, 464] ], { renk: i === 4 ? 'ok' : 'muted', w: i === 4 ? 2.4 : 1.4 });
        s += kutu(c3, 466, 320, 44, ['İdame: Dantrolen 1 mg/kg IV / 6 sa · 24–48 sa'], 'ok', i === 4);
      } else {
        s += S.cizgi([ [c1, 80], [c3, 80] ], { renk: 'muted', w: 1.5 });
        s += S.ok([ [c1, 80], [c1, 92] ], { renk: i === 1 ? 'warn' : 'muted', w: 2 }) + S.ok([ [c2, 80], [c2, 92] ], { renk: i === 2 ? 'clin' : 'muted', w: 2 }) + S.ok([ [c3, 80], [c3, 92] ], { renk: i === 3 ? 'basic' : 'muted', w: 2 });
        s += eskenar(c1, 120, ['Süren metabolik', 'asidoz?'], i === 1);
        s += eskenar(c2, 120, ['Erişkinde ağır', 'hiperkalemi?'], i === 2);
        s += eskenar(c3, 120, ['Ateş yükseliyor', 'mu?'], i === 3);
        s += S.ok([ [c1, 146], [c1, 178] ], { renk: i === 1 ? 'warn' : 'muted', w: i === 1 ? 2.6 : 1.5 });
        s += S.ok([ [c2, 146], [c2, 178] ], { renk: i === 2 ? 'clin' : 'muted', w: i === 2 ? 2.6 : 1.5 });
        s += S.ok([ [c3, 146], [c3, 178] ], { renk: i === 3 ? 'basic' : 'muted', w: i === 3 ? 2.6 : 1.5 });
        s += kutu(c1, 180, 188, 58, ['IV sodyum bikarbonat', '(hiperkarbi ağırlaşır)', 'Asidoz çoğunlukla düzelir'], 'warn', i === 1);
        s += kutu(c2, 180, 192, 58, ['Dekstroz 25–50 g IV +', 'Regüler insülin 10–20 Ü IV', '+ Diürez (Ca²⁺ tuzu yok)'], 'clin', i === 2);
        s += kutu(c3, 180, 192, 58, ['Yüzey soğutma + soğuk IV', 'Buzlu salin lavaj', 'Dirençte hipotermik baypas'], 'basic', i === 3);
        s += S.ok([ [c2, 238], [c2, 266] ], { renk: i === 4 ? 'ok' : 'muted', w: 2 });
        s += eskenar(c2, 294, ['Belirtiler kontrol', 'altına alındı mı?'], i === 4);
        s += S.ok([ [c2 + hw, 294], [430, 294] ], { renk: i === 4 ? 'ok' : 'muted', w: i === 4 ? 2.6 : 1.5 });
        s += kutu(525, 266, 188, 58, ['Nüksü önle (≤24 sa):', 'Dantrolen 1 mg/kg IV', 'her 6 saatte · 24–48 sa'], 'ok', i === 4);
        s += kutu(112, 266, 188, 58, ['Atak sürüyorsa:', '2,5 mg/kg IV / 5 dk', 'Kalsiyum kanal blokeri YOK'], 'crit', i === 0);
      }
      return s;
    },
    adimlar: KL26_OKUMA.kriz.map(([ad, metin]) => ({ ad, metin, ciz: () => '' }))
  });

  /* ---------- 6) Biriken akut dantrolen dozu ve flakon hesaplayıcısı (Tablo 52–5, SEKIL.grafik) ---------- */
  const dozBasamak = (t) => Math.min(4, Math.floor(t / 5) + 1) * 2.5;
  VIZ.kl26_doz = (el) => SEKIL.grafik(el, {
    baslik: 'Atak sürerken biriken akut dantrolen dozu ve flakon hesabı (Tablo 52–5)',
    vb: [640, 335],
    vbDar: [380, 420],
    x: { min: 0, max: 20, ad: 'İlk dozdan geçen süre (dk)', adimlar: [0, 5, 10, 15, 20] },
    y: { min: 0, max: 11, ad: 'Toplam akut doz (mg/kg)', adimlar: [0, 2.5, 5, 7.5, 10] },
    param: [
      { id: 'doz', ad: 'Yinelenen doz sayısı (2,5 mg/kg)', min: 1, max: 4, adim: 1, deger: 2, birim: (document.documentElement.lang === 'tr' ? 'doz' : 'doses') },
      { id: 'kg', ad: 'Hasta ağırlığı', min: 20, max: 120, adim: 5, deger: 70, birim: 'kg' }
    ],
    yatay: () => [{ y: 10, ad: '', renk: 'crit' }],
    dikey: (p) => [{ x: (p.doz - 1) * 5, ad: `${(p.doz - 1) * 5}. dk`, renk: 'accent' }],
    egriler: [{ f: (x) => (x <= 15.01 ? dozBasamak(x) : 10), renk: 'accent', w: 3 }],
    noktalar: (p) => [
      { x: 0, y: 2.5, renk: 'basic' },
      { x: 5, y: 5, renk: 'basic' },
      { x: 10, y: 7.5, renk: 'basic' },
      { x: 15, y: 10, renk: 'crit' },
      { x: (p.doz - 1) * 5, y: p.doz * 2.5, renk: 'accent' }
    ],
    ek: (S, p, X, Y) => {
      const topMg = p.kg * p.doz * 2.5;
      const revFl = Math.ceil(topMg / 20), revSu = revFl * 60;
      const ryaFl = Math.ceil(topMg / 250), ryaSu = ryaFl * 5;
      const bx = S.dar ? X(5.6) : X(6.8), bw = X(19.7) - bx, by = Y(4.4);
      let s = S.t(X(19.7), Y(10.35), 'Kitaptaki üst sınır: 10 mg/kg', { a: 'end', c: 'b k', renk: 'crit' });
      s += S.t(X(12.5), Y(7.9), 'Biriken doz', { a: 'middle', c: 'b k', renk: 'accent' });
      s += S.kutu(bx, by, bw, 92, { dolgu: 'paper', renk: 'line', r: 8 });
      s += S.t(bx + 10, by + 18, `${p.kg} kg · ${p.doz} doz = ${topMg} mg toplam`, { c: 'b k', renk: 'accent' });
      s += S.t(bx + 10, by + 39, `Revonto (20/60 mL): ${revFl} flk (${revSu} mL)`, { c: 'k' });
      s += S.t(bx + 10, by + 58, `Ryanodex (250/5 mL): ${ryaFl} flk (${ryaSu} mL)`, { c: 'k', renk: 'ok' });
      s += S.t(bx + 10, by + 78, S.dar ? 't½ ≈ 6 sa · İdame 1 mg/kg / 6 sa' : 't½ ≈ 6 sa · Kontrol sonrası: 1 mg/kg / 6 sa', { c: 'k m' });
      return s;
    },
    okuma: (p) => `${KL26_OKUMA.doz[p.doz - 1][1]} (${p.kg} kg hastada ${p.doz} doz = ${p.kg * p.doz * 2.5} mg; Revonto 20 mg/60 mL su · Ryanodex 250 mg/5 mL su) [[K7 s. 2301–2302]].`
  });

  /* ---------- 7) Masseter spazmında dallanan karar ağacı (SEKIL.adim) ---------- */
  VIZ.kl26_trismus = (el) => SEKIL.adim(el, {
    baslik: 'İndüksiyonda trismus / masseter spazmı karar algoritması',
    vb: [640, 340],
    vbDar: [360, 450],
    oto: false,
    ortak: (S, i) => {
      const dar = S.dar, x = S.w / 2, hw = dar ? 74 : 104;
      const eskenar = (cx, cy, metin, on) =>
        `<path d="M${cx} ${cy - 28} l${hw} 28 -${hw} 28 -${hw} -28 Z" style="fill:${S.renk(on ? 'accent-soft' : 'paper')};stroke:${S.renk(on ? 'accent' : 'muted')};stroke-width:${on ? 2.2 : 1.4};stroke-linejoin:round"/>`
        + S.t(cx, cy - (metin.length > 1 ? 3 : -4), metin, { a: 'middle', c: 'k b', lh: 14 });
      const kutu = (cx, y, w, h, metin, col, on) =>
        S.kutu(cx - w / 2, y, w, h, { yazi: metin, yc: 'k b', lh: 14, dolgu: on ? col + '-soft' : 'paper', renk: on ? col : 'line', w: on ? 2.2 : 1.4 });
      const lx = dar ? 90 : 136, rx = dar ? 264 : 482;
      let s = '';
      s += eskenar(x, 42, ['Kas gevşetici dozu ve', 'bekleme süresi yeterli mi?'], true);
      s += S.ok([ [x - hw, 42], [lx, 42], [lx, 102] ], { renk: i === 0 ? 'basic' : 'muted', w: i === 0 ? 2.6 : 1.5 });
      s += S.ok([ [x + hw, 42], [rx, 42], [rx, 102] ], { renk: i >= 1 ? 'accent' : 'muted', w: i >= 1 ? 2.6 : 1.5 });
      s += S.t(dar ? 24 : lx, 31, 'Hayır', { a: dar ? 'start' : 'middle', c: 'k' }) + S.t(dar ? 336 : rx, 31, dar ? 'Evet (spazm)' : 'Evet (gerçek spazm)', { a: dar ? 'end' : 'middle', c: 'k b' });
      s += kutu(lx, 104, dar ? 156 : 210, 62, ['Yetersiz gevşeme:', 'Gerçek spazmdan ayır', '(miyotoniyi de düşün)'], 'basic', i === 0);
      s += eskenar(rx, 134, dar ? ['Ek hiperkarbi /', 'taşikardi var mı?'] : ['Açıklanamayan hiperkarbi', '/ taşikardi var mı?'], i >= 1);
      if (dar) {
        s += S.ok([ [rx - 30, 162], [92, 232] ], { renk: i === 1 ? 'warn' : 'muted', w: i === 1 ? 2.4 : 1.4 });
        s += S.t(58, 200, 'Hayır (izole)', { c: 'k' });
        s += kutu(92, 234, 156, 74, ['Olası MH yatkınlığı', 'Tetikleyicisiz devam', 'Sonra CK / miyopati bak'], 'warn', i === 1);
        s += S.ok([ [rx + 30, 162], [268, 232] ], { renk: i === 2 ? 'crit' : 'muted', w: i === 2 ? 2.4 : 1.4 });
        s += S.t(298, 200, 'Evet', { a: 'end', c: 'k b' });
        s += kutu(268, 234, 156, 74, ['MH olasılığı yüksek!', 'Tetikleyicileri hemen kes', '+ Dantrolen IV başlat'], 'crit', i === 2);
      } else {
        const alx = 392, arx = 562;
        s += S.ok([ [rx - hw, 134], [alx, 134], [alx, 212] ], { renk: i === 1 ? 'warn' : 'muted', w: i === 1 ? 2.6 : 1.5 });
        s += S.t(alx + 6, 178, 'Hayır', { c: 'k' });
        s += kutu(alx, 214, 154, 70, ['İzole spazm (yatkın?)', 'Tetikleyicisiz devam et', 'Postop yüksek CK → miyopati'], 'warn', i === 1);
        s += S.ok([ [rx, 162], [rx, 192], [arx, 192], [arx, 212] ], { renk: i === 2 ? 'crit' : 'muted', w: i === 2 ? 2.6 : 1.5 });
        s += S.t(arx - 4, 186, 'Evet', { a: 'end', c: 'k b' });
        s += kutu(arx, 214, 150, 70, ['MH atağı düşün!', 'Tetikleyici kes · Yardım', '+ Dantrolen 2,5 mg/kg IV'], 'crit', i === 2);
      }
      const ty = dar ? 334 : 308;
      s += S.rozet(S.w / 2, ty, 'Taburculuk sonrası: kontraktür testi (yalancı − ≈0) / genetik', { dolgu: 'paper', renk: 'line', w: S.w - 28 });
      return s;
    },
    adimlar: KL26_OKUMA.trismus.map(([ad, metin]) => ({ ad, metin, ciz: () => '' }))
  });

  /* ---------- 8) Ayırıcı tanı anatomik odak & fizyolojik ayrım animasyonu ---------- */
  VIZ.kl26_ayrim = (el) => SEKIL.sahne(el, {
    baslik: 'Hiperkarbi, ateş ve rijiditede ayırıcı tanı imzası',
    vb: [640, 320],
    vbDar: [360, 465],
    hareket: true,
    sure: 6,
    secenek: {
      id: 'tan',
      ad: 'Ayırıcı durum',
      liste: [
        { d: 'lap', ad: 'Laparoskopik CO₂' },
        { d: 'tiroid', ad: 'Tiroid fırtınası' },
        { d: 'nms', ad: 'Nöroleptik malign sendrom' }
      ]
    },
    ciz: (S, t, p) => {
      const dar = S.dar, tan = p.tan;
      const ax = 16, ay = 14, aw = dar ? 328 : 300, ah = dar ? 216 : 292;
      let s = S.kutu(ax, ay, aw, ah, { dolgu: 'paper', renk: 'line', r: 10 });
      const cx = ax + aw * 0.5, cy = ay + ah * 0.48;
      if (tan === 'lap') {
        s += S.t(ax + 14, ay + 22, 'Peritoneal boşluk (ekzojen CO₂ emilimi)', { c: 'b k' });
        const sis = 4 + 4 * Math.sin(t * 2);
        s += EL(S, cx, cy, 88 + sis, 56 + sis * 0.6, { dolgu: 'basic-soft', renk: 'basic', w: 2 });
        s += P(S, `M${cx} ${cy - 78} V${cy - 22}`, { renk: 'ink', w: 4 });
        s += S.akis([ [cx, cy - 78], [cx, cy - 10], [cx + 46, cy + 12] ], t, { renk: 'basic', n: 5, hiz: 0.4, r: 3 });
        s += S.t(cx, cy + 34, 'CO₂ insüflasyonu', { a: 'middle', c: 'b k', renk: 'basic' });
        s += S.t(cx, ay + ah - 18, 'En sık MH taklitçisi · Metabolik asidoz daha hafif', { a: 'middle', c: 'k m' });
      } else if (tan === 'tiroid') {
        s += S.t(ax + 14, ay + 22, 'Tiroid bezi (genellikle postoperatif fırtına)', { c: 'b k' });
        /* Kelebek biçimli tiroit bezi ve trakea */
        s += P(S, `M${cx - 8} ${cy - 48} V${cy + 48} M${cx + 8} ${cy - 48} V${cy + 48}`, { renk: 'muted', w: 2 });
        s += P(S, `M${cx - 10} ${cy - 12} C${cx - 56} ${cy - 54} ${cx - 64} ${cy + 36} ${cx - 10} ${cy + 20} Q${cx} ${cy + 14} ${cx + 10} ${cy + 20} C${cx + 64} ${cy + 36} ${cx + 56} ${cy - 54} ${cx + 10} ${cy - 12} Q${cx} ${cy - 4} ${cx - 10} ${cy - 12} Z`, { dolgu: 'warn-soft', renk: 'warn', w: 2.2 });
        s += S.t(cx, cy + 62, 'Taşiaritmi (AF) · Ateş sıklıkla ≥40 °C', { a: 'middle', c: 'b k', renk: 'warn' });
        s += S.t(cx, ay + ah - 18, 'Hipokalemi çok sık (MH’de hiperkalemi tipik)', { a: 'middle', c: 'k', renk: 'ok' });
      } else {
        s += S.t(ax + 14, ay + 22, 'Santral dopaminerjik sinaps vs Periferik RyR1', { c: 'b k' });
        /* Presinaptik & postsinaptik nöron ucu */
        s += P(S, `M${cx - 72} ${cy - 48} C${cx - 72} ${cy - 8} ${cx - 26} ${cy - 8} ${cx - 26} ${cy - 48}`, { dolgu: 'clin-soft', renk: 'clin', w: 2 });
        s += P(S, `M${cx - 84} ${cy + 16} Q${cx - 49} ${cy + 4} ${cx - 14} ${cy + 16}`, { renk: 'clin', w: 3.5 });
        s += S.t(cx - 49, cy + 36, 'NMS: santral DA ↓', { a: 'middle', c: 'b k', renk: 'clin' });
        s += S.kutu(cx + 18, cy - 42, 74, 60, { dolgu: 'crit-soft', renk: 'crit', r: 10, yazi: ['MH:', 'periferik', 'RyR1 Ca²⁺'], yc: 'k b' });
        s += S.t(cx, ay + ah - 18, 'Nondepolarizan NMB: NMS rijiditesini ÇÖZER', { a: 'middle', c: 'b k', renk: 'ok' });
      }
      /* Sağ / alt karşılaştırma çubukları */
      const px = dar ? 16 : 330, py = dar ? 242 : 14, pw = dar ? 328 : 294, ph = dar ? 208 : 292;
      s += S.kutu(px, py, pw, ph, { dolgu: 'paper', renk: 'line', r: 10 });
      s += S.t(px + 14, py + 22, 'MH ile karşılaştırmalı ayırt edici bulgular', { c: 'b k' });
      const rows = tan === 'lap'
        ? [['ETCO₂ & KAH', '↑ (ikisinde de)', 'warn'], ['Metabolik asidoz', 'MH’de belirgin', 'crit'], ['Venöz SvO₂ ↓', 'MH lehine', 'crit'], ['Çekirdek ateş', 'MH’de ↑↑', 'warn']]
        : tan === 'tiroid'
          ? [['Başlangıç zamanı', 'Çoğunlukla postop', 'basic'], ['Potasyum yönü', 'Tiroid ↓ · MH ↑', 'ok'], ['Ritim bozukluğu', 'Atriyal fibrilasyon', 'warn'], ['Ateş', 'Sıklıkla ≥40 °C', 'crit']]
          : [['Başlangıç hızı', 'Saatler–haftalar', 'basic'], ['Ek bulgular', 'Diskinezi · bilinç', 'clin'], ['NMB ile gevşeme', 'NMS çözülür · MH hayır', 'ok'], ['İlaç öyküsü', 'Antidopaminerjik / PD', 'warn']];
      rows.forEach(([a, b, col], idx) => {
        const ry = py + 52 + idx * (dar ? 38 : 56);
        s += S.t(px + 14, ry, a, { c: 'b k' });
        s += S.rozet(px + pw - 92, ry - 4, b, { dolgu: col + '-soft', renk: col, w: 168 });
      });
      return s;
    },
    metin: (p) => KL26_OKUMA.ayrim[p.tan === 'lap' ? 0 : p.tan === 'tiroid' ? 1 : 2][1]
  });

  /* ---------- 9) Tetikleyicisiz anestezi için cihaz hazırlığı (SEKIL.cizim) ---------- */
  VIZ.kl26_hazirlik = (el) => SEKIL.cizim(el, {
    baslik: 'Tetikleyicisiz anestezi için cihaz hazırlığı ve dantrolen stoğu',
    giris: 'Volatil ajan kalıntısını <1 ppm düzeyine indirmek için hazırlanan parçaları incelemek üzere numaralı noktalara dokunun [[K7 s. 2307]].',
    gorunumler: [{
      ad: 'Hazırlanmış anestezi cihazı',
      resim: 'img/klinik/26-hazirlik.webp',
      en: 1024,
      boy: 687,
      noktalar: [
        { x: 655, y: 310, ad: 'Boş vaporizatör yuvası (çıkarılmış)', metin: KL26_OKUMA.hazirlik[0][1] },
        { x: 510, y: 215, ad: 'Taze gaz akım ölçerleri (10 L/dk ≥5 dk)', metin: KL26_OKUMA.hazirlik[1][1] },
        { x: 830, y: 295, ad: 'Taze CO₂ absorbanı', metin: 'Cihaz hazırlığında CO₂ absorbanı değiştirilir. [[K7 s. 2307]]' },
        { x: 295, y: 450, ad: 'Yeni solunum devresi ve balon', metin: KL26_OKUMA.hazirlik[2][1] },
        { x: 865, y: 505, ad: 'Dantrolen ve steril su stoğu', metin: 'Tetikleyicisiz anestezide profilaktik dantrolen verilmez; ancak genel anestezi uygulanan her yerde yeterli dantrolen stoğu hazır olmalıdır. [[K7 s. 2307]]' }
      ]
    }]
  });
})();
