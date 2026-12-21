(() => {
  'use strict';
  const VIZ = window.VIZ;
  /* Ortak küçük çizim yardımcıları (yalnız bu ders) */
  const P = (S, d, fill, stroke, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(fill)};stroke:${S.renk(stroke)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const EL = (S, cx, cy, rx, ry, fill, stroke, w = 1.6, ek = '') =>
    `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(fill)};stroke:${S.renk(stroke)};stroke-width:${w}${ek}"/>`;
  const yz = (v) => '%' + String(v).replace('.', ',');
  const cip = (S, x, y, s, dolgu = 'accent-soft', renk = 'accent') =>
    S.rozet(x, y, s, { dolgu, renk, w: s.replace(/<[^>]+>/g, '').length * (S.dar ? 8.9 : 7.7) + 18 });
  // Halka dilimi: a0–a1 tepeden saat yönünde tur kesri.
  const dilim = (cx, cy, r0, r1, a0, a1) => {
    const pt = (r, a) => [cx + r * Math.sin(2 * Math.PI * a), cy - r * Math.cos(2 * Math.PI * a)].map((v) => v.toFixed(1)).join(' ');
    const L = a1 - a0 > 0.5 ? 1 : 0;
    return `M${pt(r1, a0)}A${r1} ${r1} 0 ${L} 1 ${pt(r1, a1)}L${pt(r0, a1)}A${r0} ${r0} 0 ${L} 0 ${pt(r0, a0)}Z`;
  };
  const etiket = (S, x1, y1, x2, y2, s, o = {}) =>
    S.cizgi([ [x1, y1], [x2, y2] ], { renk: o.renk || 'muted', w: 1.2 }) + S.daire(x1, y1, 2.6, { dolgu: o.renk || 'ink', renk: 'paper', w: 1 })
    + S.t(x2 + (o.a === 'end' ? -4 : o.a === 'middle' ? 0 : 4), y2 + (o.dy ?? 5), s, { a: o.a, c: o.c || 'k b', renk: o.yrenk });

  /* 1) Ölüm ve beyin hasarı: Şekil 54–3B görünümü, mekanizma ve standart altı bakım */
  VIZ.kl27b_mortalite = (el) => {
    function trend(S) {
      const l = S.dar ? 56 : 64, r = 18, tp = 30, b = S.dar ? 74 : 56, W = S.w - l - r, H = S.h - tp - b;
      const X = (y) => l + ((y - 1975) / (2003 - 1975)) * W, Y = (v) => tp + H - (v / 60) * H;
      let s = '';
      for (const v of [0, 20, 40, 60]) s += S.cizgi([ [l, Y(v)], [l + W, Y(v)] ], { renk: 'line', w: 1 }) + S.t(l - 8, Y(v) + 5, yz(v), { a: 'end', c: 'k m' });
      for (const y of (S.dar ? [1975, 1985, 1995] : [1975, 1980, 1985, 1990, 1995, 2000])) s += S.t(X(y), Y(0) + 22, String(y), { a: 'middle', c: 'k m' });
      s += S.t(l + W / 2, Y(0) + (S.dar ? 50 : 46), 'Hasarın oluştuğu yıl', { a: 'middle', c: 'k b' });
      s += S.t(16, tp + H / 2, 'Ölüm/beyin hasarı payı', { a: 'middle', c: 'k b', r: -90 });
      s += S.cizgi([ [X(1985), Y(60)], [X(1985), Y(0)] ], { renk: 'muted', w: 1.4, kesik: true })
        + S.t(X(1985) + 6, Y(56) + 4, S.dar ? ['Geriye dönük', 'veri: 1985→'] : ['Geriye dönük veri', 'toplama 1985’te başlar'], { c: 'k m', lh: 15 });
      s += P(S, `M${X(1975)} ${Y(56)} L${X(2000)} ${Y(27)} L${X(2000)} ${Y(0)} L${X(1975)} ${Y(0)} Z`, 'clin-soft', 'none', 0, ';opacity:.55')
        + S.cizgi([ [X(1975), Y(56)], [X(2000), Y(27)] ], { renk: 'clin', w: 3, kesik: true });
      s += S.daire(X(1975), Y(56), 7, { dolgu: 'clin', renk: 'paper', w: 2 }) + S.daire(X(2000), Y(27), 7, { dolgu: 'clin', renk: 'paper', w: 2 });
      s += S.t(X(1975) + 12, Y(56) - 8, '1975 · %56', { c: 'b', renk: 'clin' }) + S.t(X(2000) - (S.dar ? 4 : 0), Y(27) + (S.dar ? 30 : -14), '2000 · %27', { a: S.dar ? 'end' : 'middle', c: 'b', renk: 'clin' });
      s += cip(S, l + W - (S.dar ? 74 : 128), Y(S.dar ? 8 : 7), S.dar ? '2.613 / 6.750' : '6.750 dava · 2.613 ağır sonuç', 'paper', 'line');
      if (!S.dar) s += S.t(X(1993), Y(28), 'ara yıllar: yalnız eğilim', { a: 'middle', c: 'k m' });
      return s;
    }
    function mek(S) {
      const base = S.h - (S.dar ? 78 : 62), sc = (S.h - (S.dar ? 190 : 150)) / 52, bw = S.dar ? 46 : 60;
      let s = S.cizgi([ [16, base], [S.w - 16, base] ], { renk: 'ink', w: 1.5 });
      s += S.daire(24, 24, 7, { dolgu: 'basic', renk: 'basic' }) + S.t(38, 29, 'Solunumsal', { c: 'k b' })
        + S.daire(S.dar ? 170 : 160, 24, 7, { dolgu: 'clin', renk: 'clin' }) + S.t(S.dar ? 184 : 174, 29, 'Kardiyovasküler', { c: 'k b' });
      const gr = [
        { x: S.w * 0.29, ad: S.dar ? ['Çalışmanın', 'başı'] : ['Çalışmanın başı'], v: [50, 27], et: ['>%50', '%27'] },
        { x: S.w * 0.73, ad: S.dar ? ['1980’lerin', 'sonu'] : ['1980’lerin sonu'], v: [38, 38], et: ['eşit', 'eşit'], kesik: true },
      ];
      gr.forEach((g) => {
        g.v.forEach((v, i) => {
          const x = i ? g.x + 5 : g.x - bw - 5, h = v * sc, renk = i ? 'clin' : 'basic';
          s += P(S, `M${x} ${base} V${base - h + 6} Q${x} ${base - h} ${x + 6} ${base - h} H${x + bw - 6} Q${x + bw} ${base - h} ${x + bw} ${base - h + 6} V${base} Z`,
            renk + '-soft', renk, 2, g.kesik ? ';stroke-dasharray:6 5' : '');
          s += S.t(x + bw / 2, base - h - (i === 0 && !g.kesik ? 30 : 9), g.et[i], { a: 'middle', c: 'b', renk });
          if (i === 0 && !g.kesik) s += S.ok([ [x + bw / 2, base - h + 2], [x + bw / 2, base - h - 22] ], { renk: 'basic', w: 2 });
        });
        s += S.t(g.x, base + 22, g.ad, { a: 'middle', c: 'k b', lh: 17 });
      });
      s += S.t(S.w * 0.73, base + (S.dar ? 60 : 42), 'değer verilmedi', { a: 'middle', c: 'k m' });
      return s;
    }
    function bakim(S) {
      const c = S.dar ? 13.5 : 16, top = S.dar ? 62 : 52;
      const kume = (x0, n, renk, ad) => {
        let s = S.t(x0 + 5 * c, top - 14, ad, { a: 'middle', c: 'b', renk });
        for (let i = 0; i < 100; i++) {
          const r = Math.floor(i / 10), k = i % 10;
          s += S.daire(x0 + k * c + c / 2, top + r * c + c / 2, c * 0.36, { dolgu: i < n ? renk : 'paper', renk: i < n ? renk : 'line', w: 1 });
        }
        return s + S.t(x0 + 5 * c, top + 10 * c + 30, yz(n), { a: 'middle', c: 'b', renk }) + S.t(x0 + 5 * c, top + 10 * c + 50, 'standart altı', { a: 'middle', c: 'k m' });
      };
      const gap = S.dar ? 30 : 110, x0 = (S.w - (20 * c + gap)) / 2;
      return kume(x0, 64, 'basic', 'Solunumsal') + kume(x0 + 10 * c + gap, 28, 'clin', S.dar ? 'Kardiyovask.' : 'Kardiyovasküler')
        + S.t(S.w / 2, S.h - 10, 'her nokta = grubun 100 davasından biri', { a: 'middle', c: 'k m' });
    }
    const M = {
      trend: '1975’te her 100 kapanmış davanın 56’sı ölüm veya beyin hasarıyla ilgiliyken 2000’de bu pay 27’ye inmişti. [[K7 s. 2331]] Çizgi iki uç değeri birleştirir; ara yıllar yalnız eğilimdir. Geriye dönük veri toplama 1985’te başladı. [[K7 s. 2333]]',
      mek: 'İlk yıllarda ölüm veya beyin hasarı davalarının yarıdan fazlasında solunumsal olay vardı. [[K7 s. 2331]] Aynı ağır sonuçlara yol açan olaylar içinde kardiyovasküler nedenlerin payı %27 idi. [[K7 s. 2331–2332]] 1980’lerin sonunda solunumsal azalmış, iki grup ağır beyin hasarı veya ölüme eşit katkı yapar olmuştu (kitap değer vermez; çubuklar eşitliği gösterir). [[K7 s. 2332]]',
      bakim: 'İncelemeciler, ağır hasara solunumsal komplikasyonun katkıda bulunduğu davaların %64’ünde ve başlıca mekanizmanın kardiyovasküler olduğu davaların %28’inde bakımı standart altı buldu. [[K7 s. 2332]]',
    };
    return SEKIL.sahne(el, {
      baslik: 'Kapanmış davalarda ölüm ve beyin hasarı', vb: [600, 310], vbDar: [360, 400],
      secenek: { id: 'g', ad: 'Görünüm', liste: [{ d: 'trend', ad: 'Yıllara göre pay' }, { d: 'mek', ad: 'Mekanizma' }, { d: 'bakim', ad: 'Standart altı bakım' }] },
      ciz: (S, t, p) => (p.g === 'trend' ? trend(S) : p.g === 'mek' ? mek(S) : bakim(S)),
      metin: (p) => M[p.g],
    });
  };

  /* 2) Juguler ven–karotis kesiti (GPT Image) */
  VIZ.kl27b_juguler = (el) => SEKIL.cizim(el, {
    baslik: 'Juguler ven ve karotis kesiti',
    giris: 'Numaraya ya da ada dokunun: hedef ven ile hemen yanındaki arteri ayırın. [[K7 s. 2333]]',
    gorunumler: [{ ad: 'Boyun kesiti', resim: 'img/klinik/27b-juguler.webp', en: 1024, boy: 683, noktalar: [
      { x: 263, y: 393, ad: 'İnternal juguler ven', metin: 'Santral venöz girişimde hedefin internal juguler ven olduğunu doğrulamak için ultrason dahil birden fazla yöntem kullanılmalıdır. [[K7 s. 2333]]' },
      { x: 484, y: 387, ad: 'Ven içindeki kateter', metin: 'Küçük halka, juguler ven içindeki kateterin kesitidir. [[K7 s. 2333]]' },
      { x: 766, y: 427, ad: 'Karotis arteri', metin: 'Santral venöz erişim dosyalarında karotis ponksiyonu yaralanma nedenleri arasındadır. [[K7 s. 2333]] Karotise yanlışlıkla kanül yerleştirilmesiyle ilgili dosyalarda inme ve beyin hasarı bildirilmiştir. [[K7 s. 2333]]' },
    ] }],
  });

  /* 2b) İntravenöz kateter dosyalarında sonuçlar (Şekil 54–4) */
  VIZ.kl27b_iv = (el) => {
    const V = [
      ['Deri kaybı / nekroz', 28, 'crit'], ['Şişlik, inflamasyon, enfeksiyon', 17, 'warn'], ['Sinir hasarı', 17, 'basic'],
      ['Fasyotomi skarı', 16, 'crit'], ['Hava embolisi', 8, 'clin'], ['Diğer', 6, 'muted'], ['Temelsiz talep', 6, 'muted'], ['İnfiltrasyon tedavisine bağlı yanık', 3, 'warn'],
    ];
    return SEKIL.sahne(el, {
      baslik: 'İntravenöz kateterle ilişkili 127 dosya', vb: [600, 300], vbDar: [360, 470],
      secenek: { id: 'v', ad: 'Vurgu', liste: [{ d: 'hep', ad: 'Tüm sonuçlar' }, { d: 'doku', ad: 'Doku hasarı' }] },
      ciz(S, t, p) {
        const doku = (r) => ['crit', 'warn'].includes(r[2]);
        const l = S.dar ? 20 : 250, top = S.dar ? 34 : 28, sat = S.dar ? 53 : 32, W = S.w - l - (S.dar ? 50 : 60);
        let s = '';
        for (const g of [0, 10, 20, 30]) {
          const x = l + (g / 30) * W;
          s += S.cizgi([ [x, top - 6], [x, top + V.length * sat - 8] ], { renk: 'line', w: 1 }) + S.t(x, top + V.length * sat + 12, yz(g), { a: 'middle', c: 'k m' });
        }
        V.forEach((r, i) => {
          const y = top + i * sat + (S.dar ? 22 : 0), w = (r[1] / 30) * W, sol = p.v === 'doku' && !doku(r);
          s += S.t(S.dar ? l : l - 10, S.dar ? y - 7 : y + 15, r[0], { a: S.dar ? undefined : 'end', c: 'k b', renk: sol ? 'muted' : undefined });
          const dolgu = sol || r[2] === 'muted' ? 'line' : r[2] + '-soft', cizgi = sol ? 'line' : r[2] === 'muted' ? 'muted' : r[2];
          s += `<path d="M${l} ${y} H${l + w - 5} Q${l + w} ${y} ${l + w} ${y + 5} V${y + 15} Q${l + w} ${y + 20} ${l + w - 5} ${y + 20} H${l} Z" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:1.6"/>`;
          s += S.t(l + w + 8, y + 15, yz(r[1]), { c: 'b', renk: sol ? 'muted' : undefined });
        });
        return s;
      },
      metin: (p) => (p.v === 'doku'
        ? 'Doku hasarı vurgusunda deri kaybı veya nekroz (%28), şişlik/inflamasyon/enfeksiyon (%17), fasyotomi skarı (%16) ve infiltrasyon tedavisine bağlı yanık (%3) öne çıkar; bu gruplama şekle özgüdür. [[K7 s. 2334]] Periferik IV kateter dosyalarının %91’i ekstravazasyona bağlı ekstremite yaralanmasıydı. [[K7 s. 2333]]'
        : 'Çubuklar 127 intravenöz kateter dosyasındaki sonuçların payıdır; en büyük grup deri kaybı veya nekrozdur. [[K7 s. 2334]]'),
    });
  };

  /* 3) Obstetri: üç veri kaynağı, üç ayrı ölçüm */
  VIZ.kl27b_obstetri = (el) => {
    function surv(S) {
      const bx = S.dar ? 40 : 60, base = S.dar ? 206 : S.h - 58, sc = (S.dar ? 140 : 180) / 3.5, bw = S.dar ? 70 : 76;
      let s = S.t(bx - 20, 24, S.dar ? 'Anne ölümü / milyon canlı doğum' : 'Anesteziye bağlı anne ölümü / milyon canlı doğum', { c: 'k b' });
      s += S.cizgi([ [bx - 20, base], [bx + 2 * bw + 80, base] ], { renk: 'ink', w: 1.5 });
      [['1979–1990', 2.9, 'warn'], ['1991–2002', 1.2, 'ok']].forEach(([ad, v, r], i) => {
        const x = bx + i * (bw + 40), h = v * sc;
        s += P(S, `M${x} ${base} V${base - h + 6} Q${x} ${base - h} ${x + 6} ${base - h} H${x + bw - 6} Q${x + bw} ${base - h} ${x + bw} ${base - h + 6} V${base} Z`, r + '-soft', r, 2);
        s += S.t(x + bw / 2, base - h - 9, String(v).replace('.', ','), { a: 'middle', c: 'b', renk: r }) + S.t(x + bw / 2, base + 20, ad, { a: 'middle', c: 'k b' });
      });
      s += S.ok([ [bx + bw - 4, base - 2.9 * sc - 4], [bx + bw + 46, base - 1.2 * sc - 22] ], { renk: 'muted', w: 1.6 });
      const cx = S.dar ? 180 : 460, cy = S.dar ? 340 : 160, r1 = S.dar ? 74 : 92, r0 = S.dar ? 46 : 58, a = 86 / 5946;
      s += P(S, dilim(cx, cy, r0, r1, a, 1), 'basic-soft', 'basic', 1.5) + P(S, dilim(cx, cy, r0, r1 + 12, 0, a), 'crit', 'crit', 1.5);
      s += S.t(cx, cy - 2, '5.946', { a: 'middle', c: 'b' }) + S.t(cx, cy + 17, S.dar ? 'ölüm' : 'gebelik ölümü', { a: 'middle', c: 'k m' });
      s += etiket(S, cx + 3, cy - r1 - 10, cx + (S.dar ? 40 : 46), cy - r1 - (S.dar ? 28 : 34), S.dar ? '86 · %1,6' : '86 anesteziyle ilişkili · %1,6', { renk: 'crit', yrenk: 'crit' });
      return s;
    }
    function dogum(S) {
      const x0 = 20, x1 = S.w - 20, W = x1 - x0, y = S.dar ? 60 : 64;
      let s = S.t(x0, y - 14, S.dar ? '957.471 doğum (NY, 2002–2005)' : '957.471 doğum · New York, 2002–2005', { c: 'k b' });
      s += P(S, `M${x0} ${y} H${x1} V${y + 30} H${x0} Z`, 'basic-soft', 'basic', 1.5);
      const sw = Math.max(4, W * 0.0046);
      s += P(S, `M${x1 - sw} ${y} H${x1} V${y + 30} H${x1 - sw} Z`, 'crit', 'crit', 1);
      const bx0 = S.dar ? 110 : 330, by = S.dar ? 132 : 128;
      s += P(S, `M${x1 - sw} ${y + 30} L${bx0} ${by} H${x1} L${x1} ${y + 30} Z`, 'crit-soft', 'none', 0, ';opacity:.6');
      s += P(S, `M${bx0} ${by} H${x1} V${by + 40} H${bx0} Z`, 'crit-soft', 'crit', 1.6) + S.t((bx0 + x1) / 2, by + 26, '4.438 komplikasyon · %0,5', { a: 'middle', c: 'b', renk: 'crit' });
      const ly = by + (S.dar ? 74 : 70), lx = S.dar ? 20 : 330, lh = S.dar ? 46 : 28;
      [['1', S.dar ? ['Nöroaksiyel', '(ör. dural ponksiyon baş ağrısı)'] : 'Nöroaksiyel (ör. dural ponksiyon baş ağrısı)'], ['2', S.dar ? ['Sistemik', '(aspirasyon, kardiyak olay)'] : 'Sistemik (aspirasyon, kardiyak olay)'], ['+', S.dar ? ['Doz hatası,', 'istemsiz doz aşımı'] : 'Doz hatası, istemsiz doz aşımı']]
        .forEach(([n, ad], i) => { s += S.daire(lx + 10, ly + i * lh - 5, 10, { dolgu: 'crit-soft', renk: 'crit' }) + S.t(lx + 10, ly + i * lh, n, { a: 'middle', c: 'k b' }) + S.t(lx + 28, ly + i * lh, ad, { c: 'k', lh: 17 }); });
      const cy = S.dar ? S.h - 30 : by + 8;
      s += S.t(S.dar ? 20 : 30, S.dar ? cy - 30 : cy, 'Daha sık:', { c: 'k b' });
      (S.dar ? [['Sezaryen', 68], ['Kırsal', 172], ['Ek hastalık', 280]] : [['Sezaryen', 90], ['Kırsal bölge', 120], ['Ek hastalık', 120]])
        .forEach(([ad, x], i) => { s += S.dar ? cip(S, x, cy, ad, 'warn-soft', 'warn') : cip(S, 30 + 60, cy + 32 + i * 34, ad, 'warn-soft', 'warn'); });
      return s;
    }
    function dava(S) {
      const bx = S.dar ? 70 : 80, base = S.dar ? 250 : S.h - 52, sc = (S.dar ? 180 : 190) / 450, bw = S.dar ? 76 : 86;
      let s = S.t(bx - 50, 24, 'ASA kapanmış obstetrik davalar', { c: 'k b' });
      for (const v of [0, 200, 400]) s += S.cizgi([ [bx - 14, base - v * sc], [bx + 2 * bw + 70, base - v * sc] ], { renk: 'line', w: 1 }) + S.t(bx - 20, base - v * sc + 5, String(v), { a: 'end', c: 'k m' });
      [['1990 öncesi', 190, 'muted'], ['1990–2003', 426, 'basic']].forEach(([ad, v, r], i) => {
        const x = bx + i * (bw + 50), h = v * sc;
        s += P(S, `M${x} ${base} V${base - h + 6} Q${x} ${base - h} ${x + 6} ${base - h} H${x + bw - 6} Q${x + bw} ${base - h} ${x + bw} ${base - h + 6} V${base} Z`, r === 'muted' ? 'line' : r + '-soft', r, 2);
        s += S.t(x + bw / 2, base - h - 9, String(v), { a: 'middle', c: 'b' }) + S.t(x + bw / 2, base + 20, ad, { a: 'middle', c: 'k b' });
      });
      const cx = S.dar ? 180 : 470;
      s += cip(S, cx, S.dar ? 310 : 110, 'Anne/fetüs ölümü payı ↓', 'ok-soft', 'ok') + cip(S, cx, S.dar ? 350 : 160, 'Maternal sinir hasarı ↑', 'warn-soft', 'warn');
      if (!S.dar) s += S.ok([ [bx + 2 * bw + 60, 150], [cx - 92, 135] ], { renk: 'muted', w: 1.4 });
      return s;
    }
    const M = {
      surv: '1991–2002 arasında ABD’de gebelikle nedensel ilişkisi bildirilen 5.946 ölümün 86’sının anesteziyle ilişkili olduğu düşünüldü. [[K7 s. 2334]] Kitap bu payı yaklaşık %1,6 olarak verir. [[K7 s. 2334]] Çubuklar milyon canlı doğumdaki anestezi ilişkili anne ölümüdür. [[K7 s. 2334–2335]]',
      dogum: 'New York eyaletinde 2002–2005 arasındaki 957.471 doğumun 4.438’inde anesteziye bağlı komplikasyon bildirildi (%0,5). [[K7 s. 2335]] Komplikasyon sezaryen, kırsal yaşam ve eşlik eden hastalıkta daha sıktı; nöroaksiyel komplikasyonlar en yaygın, ardından sistemik olanlar gelirdi. [[K7 s. 2335]]',
      dava: '2009’da bildirilen ASA analizinde 1990–2003 arasındaki 426 dava, 1990 öncesine ait 190 davayla karşılaştırıldı. [[K7 s. 2335]] Daha sonraki dönemde anne veya fetüs ölümüyle ilgili davaların payı azaldı, maternal sinir hasarı davalarının sayısı arttı. [[K7 s. 2335]]',
    };
    return SEKIL.sahne(el, {
      baslik: 'Obstetrik anestezide üç veri kaynağı', vb: [600, 300], vbDar: [360, 440],
      secenek: { id: 'k', ad: 'Kaynak', liste: [{ d: 'surv', ad: 'Ölüm sürveyansı' }, { d: 'dogum', ad: 'Doğum kayıtları' }, { d: 'dava', ad: 'Kapanmış davalar' }] },
      ciz: (S, t, p) => (p.k === 'surv' ? surv(S) : p.k === 'dogum' ? dogum(S) : dava(S)),
      metin: (p) => M[p.k],
    });
  };

  /* 4) Periferik blok davaları: sonuca göre halka grafik */
  VIZ.kl27b_bolgesel = (el) => {
    const D = [['gec', 'Geçici hasar', 56, 'basic'], ['kal', 'Kalıcı hasar', 36, 'warn'], ['olum', 'Ölüm', 8, 'crit']];
    const M = {
      gec: 'İncelenen 6.894 davanın 159’u periferik sinir bloğuyla ilgiliydi. [[K7 s. 2336]] Bu alt grubun %56’sında yaralanma geçiciydi. [[K7 s. 2336]]',
      kal: 'Periferik sinir bloğu davalarının %36’sında kalıcı hasar vardı ve sinir hasarı en sık brakiyal pleksusta görülmüştü. [[K7 s. 2336]]',
      olum: 'Periferik blokla ilgili davaların %8’i ölümle sonuçlanan olaylara ilişkindi. [[K7 s. 2336]] Retrobulber blok sonrası göz yaralanmasının yanı sıra kardiyak arrest de davaya konu oldu. [[K7 s. 2336]]',
    };
    return SEKIL.sahne(el, {
      baslik: 'Periferik blok davalarında sonuç', vb: [600, 290], vbDar: [360, 420],
      secenek: { id: 's', ad: 'Sonuç', liste: D.map((d) => ({ d: d[0], ad: d[1] })) },
      ciz(S, t, p) {
        const cx = S.dar ? 180 : 165, cy = S.dar ? 128 : 145, r1 = S.dar ? 100 : 110, r0 = S.dar ? 60 : 66;
        let s = '', a = 0;
        D.forEach(([id, ad, v, r]) => {
          const a1 = a + v / 100, sec = p.s === id, am = (a + a1) / 2, dx = sec ? 10 * Math.sin(2 * Math.PI * am) : 0, dy = sec ? -10 * Math.cos(2 * Math.PI * am) : 0;
          s += P(S, dilim(cx + dx, cy + dy, r0, r1, a + 0.003, a1 - 0.003), sec ? r : r + '-soft', r, sec ? 2.5 : 1.5);
          const lx = cx + dx + (r0 + r1) / 2 * Math.sin(2 * Math.PI * am), ly = cy + dy - (r0 + r1) / 2 * Math.cos(2 * Math.PI * am);
          s += S.t(lx, ly + 5, yz(v), { a: 'middle', c: 'b', renk: sec ? 'paper' : r });
          a = a1;
        });
        s += S.t(cx, cy, '159', { a: 'middle', c: 'b' }) + S.t(cx, cy + 19, 'blok davası', { a: 'middle', c: 'k m' });
        const lx = S.dar ? 30 : 330, ly = S.dar ? 262 : 70;
        D.forEach(([id, ad, v, r], i) => {
          const y = ly + i * (S.dar ? 30 : 38), sec = p.s === id;
          s += S.daire(lx + 8, y - 5, 8, { dolgu: sec ? r : r + '-soft', renk: r }) + S.t(lx + 24, y, `${yz(v)} ${ad.toLowerCase()}`, { c: sec ? 'b' : '', renk: sec ? r : undefined });
        });
        const ny = ly + (S.dar ? 104 : 140);
        s += S.cizgi([ [lx, ny - 22], [S.w - 20, ny - 22] ], { renk: 'line', w: 1 });
        s += S.t(lx, ny, S.dar ? '6.894 davanın 159’u' : '6.894 kapanmış davanın 159’u', { c: 'k' }) + S.t(lx, ny + 22, S.dar ? 'En sık: brakiyal pleksus' : 'En sık sinir hasarı: brakiyal pleksus', { c: 'k b' });
        return s;
      },
      metin: (p) => M[p.s],
    });
  };

  /* 5) Pediatri: Şekil 54–5 eğilim görünümü + arrest kaydı */
  VIZ.kl27b_cocuk = (el) => {
    const L = [
      { id: 'sol', ad: 'Solunumsal olay', a: ['1970’ler', 51], b: ['1990–2000', 23], r: 'basic' },
      { id: 'izl', ad: 'İzlemle önlenebilir', a: ['1970’ler', 63], b: ['1990’lar', 16], r: 'accent' },
      { id: 'ilac', ad: 'İlaçla ilişkili arrest', a: ['1994–1997', 37], b: ['1998–2004', 18], r: 'clin' },
    ];
    const M = {
      sol: 'Solunumsal olayların pediatrik davalardaki payı 1970’lerde %51 iken 1990–2000 döneminde %23’e indi. [[K7 s. 2337]]',
      izl: 'İncelemecilerin daha iyi monitörizasyonla önlenebileceğini düşündüğü olayların payı, 1970’lerdeki %63’ten 1990’larda %16’ya düştü. [[K7 s. 2337]]',
      ilac: 'Perioperatif arrest kayıtlarında ilaçla ilişkili kabul edilen olayların payı, 1994–1997 döneminde %37 iken 1998–2004 döneminde %18 oldu. [[K7 s. 2338]] Burada payda bildirilen arrestlerdir. [[K7 s. 2338]]',
      arrest: 'Kayda 1998–2004 arasında bildirilen 193 arrestin %41’i kardiyovasküler (çoğu ameliyat sırasında), %27’si solunumsaldı (daha çok ameliyattan sonra). [[K7 s. 2338]]',
    };
    function egim(S, p) {
      const xL = S.dar ? 96 : 170, xR = S.dar ? 266 : 400, tp = S.dar ? 64 : 40, base = S.h - (S.dar ? 70 : 60), Y = (v) => base - (v / 70) * (base - tp);
      let s = '';
      for (const v of [0, 20, 40, 60]) s += S.cizgi([ [xL - 40, Y(v)], [xR + 30, Y(v)] ], { renk: 'line', w: 1 }) + S.t(xL - 48, Y(v) + 5, yz(v), { a: 'end', c: 'k m' });
      s += S.cizgi([ [xL, tp - 10], [xL, base] ], { renk: 'muted', w: 1.4 }) + S.cizgi([ [xR, tp - 10], [xR, base] ], { renk: 'muted', w: 1.4 });
      const sira = L.filter((l) => l.id !== p.g).concat(L.filter((l) => l.id === p.g));
      sira.forEach((l) => {
        const sec = l.id === p.g;
        s += S.cizgi([ [xL, Y(l.a[1])], [xR, Y(l.b[1])] ], { renk: l.r, w: sec ? 4 : 2, soluk: !sec })
          + S.daire(xL, Y(l.a[1]), sec ? 7 : 4, { dolgu: l.r, renk: 'paper', w: 2, soluk: !sec }) + S.daire(xR, Y(l.b[1]), sec ? 7 : 4, { dolgu: l.r, renk: 'paper', w: 2, soluk: !sec });
        if (sec) {
          s += S.t(xL - 12, Y(l.a[1]) + 5, yz(l.a[1]), { a: 'end', c: 'b', renk: l.r }) + S.t(xR + 12, Y(l.b[1]) + 5, yz(l.b[1]), { c: 'b', renk: l.r });
          s += S.t(xL, base + 22, l.a[0], { a: 'middle', c: 'k b' }) + S.t(xR, base + 22, l.b[0], { a: 'middle', c: 'k b' });
          s += S.dar ? S.t(S.w / 2, 26, l.ad, { a: 'middle', c: 'b', renk: l.r }) : S.t(xR + 60, Y(l.b[1]) + 5, l.ad, { c: 'b', renk: l.r });
        }
      });
      return s + S.t((xL + xR) / 2, base + (S.dar ? 50 : 46), 'erken dönem → geç dönem', { a: 'middle', c: 'k m' });
    }
    function arrest(S) {
      const bx = S.dar ? 140 : 190, sc = S.dar ? 4 : 5;
      let s = S.t(20, 26, '193 arrest · 1998–2004', { c: 'b' });
      [['Kardiyovasküler', 41, 'clin', S.dar ? 'hipovolemi, hiperkalemi' : 'en sık: hipovolemi, hiperkalemi'], ['Solunumsal', 27, 'basic', S.dar ? 'laringospazm' : 'en sık: laringospazm']].forEach(([ad, v, r, alt], i) => {
        const y = 60 + i * (S.dar ? 76 : 66);
        s += S.t(bx - 10, y + 19, S.dar && i === 0 ? 'Kardiyovask.' : ad, { a: 'end', c: 'b' })
          + P(S, `M${bx} ${y} H${bx + v * sc - 6} Q${bx + v * sc} ${y} ${bx + v * sc} ${y + 6} V${y + 22} Q${bx + v * sc} ${y + 28} ${bx + v * sc - 6} ${y + 28} H${bx} Z`, r + '-soft', r, 2)
          + S.t(bx + v * sc + 8, y + 19, yz(v), { c: 'b', renk: r }) + S.t(S.dar ? 20 : bx, y + 48, alt, { c: 'k m' });
      });
      const ty = S.dar ? 290 : 232, x0 = 20, x1 = S.w - 20, xm = (x0 + x1) / 2;
      s += P(S, `M${x0} ${ty} H${xm} V${ty + 26} H${x0} Z`, 'clin-soft', 'clin', 1.4) + P(S, `M${xm} ${ty} H${x1} V${ty + 26} H${xm} Z`, 'basic-soft', 'basic', 1.4);
      s += S.t((x0 + xm) / 2, ty + 18, 'Ameliyat sırasında', { a: 'middle', c: 'k b' }) + S.t((xm + x1) / 2, ty + 18, 'Ameliyattan sonra', { a: 'middle', c: 'k b' });
      s += S.ok([ [(x0 + xm) / 2, ty - 26], [(x0 + xm) / 2, ty - 3] ], { renk: 'clin', w: 2.5 }) + S.ok([ [(xm + x1) / 2, ty - 26], [(xm + x1) / 2, ty - 3] ], { renk: 'basic', w: 2.5 });
      if (S.dar) s += S.t((x0 + xm) / 2, ty + 52, 'KV arrest', { a: 'middle', c: 'k', renk: 'clin' }) + S.t((xm + x1) / 2, ty + 52, 'solunumsal', { a: 'middle', c: 'k', renk: 'basic' });
      return s;
    }
    return SEKIL.sahne(el, {
      baslik: 'Pediatrik davalarda ve arrest kaydında eğilim', vb: [600, 300], vbDar: [360, 380],
      secenek: { id: 'g', ad: 'Ölçüt', liste: L.map((l) => ({ d: l.id, ad: l.ad })).concat([{ d: 'arrest', ad: 'Arrest nedeni' }]) },
      ciz: (S, t, p) => (p.g === 'arrest' ? arrest(S) : egim(S, p)),
      metin: (p) => M[p.g],
    });
  };

  /* 6) Ameliyathane dışı ve MAC: uzak yer, sedasyon ve yangın üçgeni */
  VIZ.kl27b_bakim = (el) => {
    function yer(S) {
      const bx = S.dar ? 60 : 80, base = S.dar ? 230 : S.h - 52, sc = (S.dar ? 170 : 190) / 60, bw = S.dar ? 90 : 96;
      let s = S.t(20, 24, 'Ölümle ilgili dava payı', { c: 'k b' }) + S.cizgi([ [bx - 20, base], [bx + 2 * bw + 70, base] ], { renk: 'ink', w: 1.5 });
      [['Uzak yer', 54, 'crit'], ['Ameliyathane', 29, 'basic']].forEach(([ad, v, r], i) => {
        const x = bx + i * (bw + 40), h = v * sc;
        s += P(S, `M${x} ${base} V${base - h + 6} Q${x} ${base - h} ${x + 6} ${base - h} H${x + bw - 6} Q${x + bw} ${base - h} ${x + bw} ${base - h + 6} V${base} Z`, r + '-soft', r, 2)
          + S.t(x + bw / 2, base - h - 9, yz(v), { a: 'middle', c: 'b', renk: r }) + S.t(x + bw / 2, base + 20, ad, { a: 'middle', c: 'k b' });
      });
      const cx = S.dar ? 180 : 470, y0 = S.dar ? 290 : 90, dy = S.dar ? 36 : 44;
      s += cip(S, cx, y0, 'Endoskopi ünitesi', 'paper', 'line') + cip(S, cx, y0 + dy, 'Kardiyak kateter lab.', 'paper', 'line')
        + cip(S, cx, y0 + 2 * dy, 'Teknik: en sık MAC', 'accent-soft', 'accent');
      return s;
    }
    function sed(S, t, asiri) {
      const fx = 20, fy = 40, fw = S.dar ? 320 : 360, fh = S.dar ? 150 : 170, per = asiri ? 5 : 3.6;
      const A = (tau) => (asiri ? Math.max(0, 1 - Math.max(0, tau) / 4.5) * 0.75 : 1);
      const v = (tau) => { const ph = (((tau % per) + per) % per) / per; return A(tau) * (1 - Math.cos(2 * Math.PI * ph)) / 2; };
      let s = P(S, `M${fx} ${fy} H${fx + fw} V${fy + fh} H${fx} Z`, 'paper', 'line', 1.6);
      for (let k = 1; k < 4; k++) s += S.cizgi([ [fx, fy + (fh * k) / 4], [fx + fw, fy + (fh * k) / 4] ], { renk: 'line', w: 0.8 });
      const pts = [];
      for (let i = 0; i <= 120; i++) { const x = fx + (i / 120) * fw, tau = t - 7 * (1 - i / 120); pts.push([x, fy + fh - 18 - v(tau) * (fh - 40)]); }
      s += S.cizgi(pts, { renk: asiri ? 'crit' : 'ok', w: 2.6 }) + S.daire(pts[120][0], pts[120][1], 4, { dolgu: asiri ? 'crit' : 'ok', renk: 'paper', w: 1.5 });
      s += S.t(fx + 8, fy - 10, 'Solunum izi (şematik)', { c: 'k b' });
      const durum = !asiri ? ['Yeterli ventilasyon', 'ok'] : t < 2.5 ? ['Hipoventilasyon', 'warn'] : ['Apne · solunum arresti', 'crit'];
      // Akciğerler: her solukta hacim değişir
      const lx = S.dar ? 180 : 490, ly = S.dar ? 300 : 140, k = 1 + 0.13 * v(t);
      const lob = (yon) => `M${lx + yon * 8} ${ly - 46} C${lx + yon * 14} ${ly - 60} ${lx + yon * 52} ${ly - 46} ${lx + yon * 58} ${ly + 6} C${lx + yon * 60} ${ly + 40} ${lx + yon * 44} ${ly + 52} ${lx + yon * 22} ${ly + 44} C${lx + yon * 12} ${ly + 40} ${lx + yon * 8} ${ly + 20} ${lx + yon * 8} ${ly - 46} Z`;
      s += `<g transform="translate(${lx} ${ly}) scale(${k.toFixed(3)}) translate(${-lx} ${-ly})">` + P(S, lob(-1), asiri && t > 2.5 ? 'line' : 'basic-soft', 'basic', 2) + P(S, lob(1), asiri && t > 2.5 ? 'line' : 'basic-soft', 'basic', 2) + '</g>';
      s += P(S, `M${lx} ${ly - 86} V${ly - 52} M${lx} ${ly - 52} Q${lx - 4} ${ly - 46} ${lx - 10} ${ly - 42} M${lx} ${ly - 52} Q${lx + 4} ${ly - 46} ${lx + 10} ${ly - 42}`, 'none', 'basic', 5);
      s += cip(S, lx, ly + (S.dar ? 76 : 84), durum[0], durum[1] + '-soft', durum[1]);
      return s;
    }
    function yangin(S, t) {
      const A = S.dar ? [180, 70] : [300, 58], B = S.dar ? [70, 290] : [160, 230], C = S.dar ? [262, 290] : [440, 230];
      const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3 + 8];
      let s = P(S, `M${A[0]} ${A[1]} L${B[0]} ${B[1]} L${C[0]} ${C[1]} Z`, 'warn-soft', 'warn', 2, ';stroke-dasharray:7 6;fill-opacity:.35');
      // Oksijen: örtü altına akan ek O2
      const o2 = [ [A[0] + 70, A[1] - 34], [A[0] + 30, A[1] - 30], [A[0] + 6, A[1] - 10], [A[0], A[1] + 8] ];
      s += S.cizgi(o2, { renk: 'basic', w: 7 }) + S.cizgi(o2, { renk: 'basic-soft', w: 3 }) + S.akis(o2, t, { renk: 'basic', n: 4, hiz: 0.5 });
      s += S.t(A[0] + (S.dar ? -14 : 80), A[1] - (S.dar ? 44 : 30), 'Ek oksijen', { a: S.dar ? 'end' : undefined, c: 'b', renk: 'basic' });
      // Yakıt: örtü kıvrımı ve biriken antiseptik
      s += P(S, `M${B[0] - 44} ${B[1] - 2} Q${B[0] - 30} ${B[1] - 30} ${B[0] - 14} ${B[1] - 6} Q${B[0]} ${B[1] - 34} ${B[0] + 16} ${B[1] - 6} Q${B[0] + 30} ${B[1] - 30} ${B[0] + 44} ${B[1] - 2} Z`, 'accent-soft', 'accent', 2)
        + EL(S, B[0], B[1] + 6, 40, 8, 'warn-soft', 'warn', 1.6);
      s += S.t(B[0], B[1] + 36, S.dar ? ['Örtü,', 'antiseptik'] : 'Örtü + biriken antiseptik', { a: 'middle', c: 'b', renk: 'accent', lh: 17 });
      // Tutuşturucu: koter kalemi ve kıvılcım
      s += P(S, `M${C[0] + 46} ${C[1] - 40} L${C[0] + 6} ${C[1] - 6} L${C[0]} ${C[1] - 2} L${C[0] + 4} ${C[1] - 8} L${C[0] + 40} ${C[1] - 46} Z`, 'paper', 'ink', 2)
        + S.cizgi([ [C[0] + 43, C[1] - 43], [C[0] + 70, C[1] - 60] ], { renk: 'muted', w: 3 });
      const kv = 0.6 + 0.4 * Math.abs(Math.sin(t * 9));
      s += `<g style="opacity:${kv.toFixed(2)}">` + S.cizgi([ [C[0], C[1] - 2], [C[0] - 8, C[1] + 4], [C[0] - 4, C[1] + 8], [C[0] - 14, C[1] + 14] ], { renk: 'crit', w: 2.4 }) + '</g>';
      s += S.t(C[0], C[1] + 36, 'Koter', { a: 'middle', c: 'b', renk: 'crit' });
      // Alev
      const f = 1 + 0.07 * Math.sin(t * 7);
      s += `<g transform="translate(${G[0]} ${G[1]}) scale(${f.toFixed(3)} ${(2 - f).toFixed(3)})">`
        + P(S, 'M0 22 C-22 22 -26 0 -12 -14 C-8 -4 -4 -2 -2 -8 C0 -22 6 -30 4 -42 C18 -28 26 -10 22 4 C20 16 12 22 0 22 Z', 'warn', 'crit', 2)
        + P(S, 'M0 18 C-10 18 -12 6 -4 -2 C-2 4 2 4 4 0 C10 6 10 18 0 18 Z', 'paper', 'none', 0) + '</g>';
      return s + S.t(G[0], G[1] + 44, 'Cerrahi yangın', { a: 'middle', c: 'k b', renk: 'crit' });
    }
    const M = {
      yer: 'Uzak yerlerde verilen anestezi davaları ölümle ameliyathanedekilerden daha sık ilişkiliydi (%54’e karşı %29). [[K7 s. 2339]]',
      sed1: 'Düzenli soluk izi karşılaştırma içindir; kitap uygun sedasyon için bir solunum örüntüsü vermez (şematik). Ameliyathane dışı uygulamalarda risk hipoventilasyon ve aşırı sedasyondur. [[K7 s. 2339]]',
      sed2: 'Monitörize anestezi bakımı (MAC) davaları ayrıca incelendiğinde aşırı sedasyon ve solunum arresti sık nedenlerdi. [[K7 s. 2339]] Çizimde soluklar sığlaşıp durur; bu seyir şematiktir.',
      yangin: 'Ek oksijen, ameliyat örtüleri, birikmiş yanıcı antiseptik solüsyon ve koter bir araya geldiğinde cerrahi yangın çıkabilir. [[K7 s. 2339]] ASA veri tabanında ameliyathane yangınlarında oluşan yanık davaları da bulunur. [[K7 s. 2339]]',
    };
    return SEKIL.sahne(el, {
      baslik: 'Ameliyathane dışı anestezi ve monitörize bakım', vb: [600, 290], vbDar: [360, 420], hareket: true, sure: 7,
      secenek: { id: 'm', ad: 'Risk', liste: [{ d: 'yer', ad: 'Uzak yer' }, { d: 'sed1', ad: 'Uygun sedasyon' }, { d: 'sed2', ad: 'Aşırı sedasyon' }, { d: 'yangin', ad: 'Yangın' }] },
      ciz: (S, t, p) => (p.m === 'yer' ? yer(S) : p.m === 'yangin' ? yangin(S, t) : sed(S, t, p.m === 'sed2')),
      metin: (p) => M[p.m],
    });
  };

  /* 7) Kaza zinciri ve savunma katmanları */
  VIZ.kl27b_ekipman = (el) => {
    const K = [
      { id: 'kontrol', ad: ['İş istasyonu', 'kontrolü'], m: 'Zorunlu preoperatif anestezi iş istasyonu kontrolünde fark edilen arızaların çoğunda hastaya verilecek zarar azaltılabilir ya da önlenebilir. [[K7 s. 2340]]' },
      { id: 'ilac', ad: ['İlaç seçimi', 've etiket'], m: 'Çalışma alanında yalnız o hastaya gereken ampul ve enjektörleri bulundurun. [[K7 s. 2341]] Her ilacı her kullanımda aynı yöntemle aynı konsantrasyona seyreltin, açıkça etiketleyin. [[K7 s. 2341]]' },
      { id: 'tarama', ad: ['Düzenli', 'tarama'], m: 'Anestezi boyunca hastayı, monitörleri ve cerrahi alanı düzenli bir sırayla yeniden değerlendirin. [[K7 s. 2341]] Bası veya gerilmeyi fark etmek için pozisyonu da sık kontrol edin. [[K7 s. 2341]]' },
      { id: 'devir', ad: ['Standart', 'devir'], m: '2018 tarihli retrospektif kohortta ameliyat sırasında bakımın devredildiği olgularda postoperatif istenmeyen olaylar daha sıktı. [[K7 s. 2341]] Devirlerin sayısını azaltmak ve gereken devirleri standartlaştırmak önerilir. [[K7 s. 2341]]' },
    ];
    return SEKIL.sahne(el, {
      baslik: 'Kaza zinciri hangi katmanda durur?', vb: [600, 290], vbDar: [360, 450], hareket: true, sure: 5,
      secenek: { id: 'k', ad: 'Etkin savunma', liste: [{ d: 'yok', ad: 'Savunma yok' }].concat(K.map((k) => ({ d: k.id, ad: k.ad.join(' ') }))) },
      ciz(S, t, p) {
        const ki = K.findIndex((k) => k.id === p.k), u = Math.min(t / 3.2, 1), dar = S.dar;
        let s = '';
        const yol0 = dar ? [160, 50] : [40, 140], yol1 = dar ? [160, 395] : [520, 140];
        s += S.cizgi([yol0, yol1], { renk: 'muted', w: 1.4, kesik: true }) + S.t(dar ? 160 : 40, dar ? 34 : 112, 'Tehlike', { a: dar ? 'middle' : undefined, c: 'k b', renk: 'crit' });
        const poz = K.map((_, i) => (dar ? 110 + i * 72 : 160 + i * 100));
        poz.forEach((q, i) => {
          const aktif = i === ki, d = aktif ? 'ok' : 'basic';
          if (dar) {
            s += P(S, `M70 ${q - 9} L252 ${q - 9} L242 ${q + 9} L60 ${q + 9} Z`, d + '-soft', d, aktif ? 3 : 1.6);
            if (!aktif) s += EL(S, 160, q, 13, 5, 'paper', 'basic', 1.2);
            s += EL(S, [96, 214, 112, 200][i], q, 9, 4, 'paper', 'basic', 1) + S.t(262, q - 2, K[i].ad, { c: 'k b', renk: aktif ? 'ok' : undefined, lh: 16 });
          } else {
            s += P(S, `M${q - 14} 60 L${q + 14} 46 L${q + 14} 214 L${q - 14} 228 Z`, d + '-soft', d, aktif ? 3 : 1.6);
            if (!aktif) s += EL(S, q, 140, 6, 13, 'paper', 'basic', 1.2);
            s += EL(S, q, [82, 192, 96, 180][i], 5, 10, 'paper', 'basic', 1) + S.t(q, 252, K[i].ad, { a: 'middle', c: 'k b', renk: aktif ? 'ok' : undefined, lh: 16 });
          }
        });
        const durX = ki >= 0 ? poz[ki] - 22 : null;
        let x, y;
        if (dar) { x = 160; y = S.lerp(yol0[1], ki >= 0 ? durX + 4 : yol1[1] - 18, u); } else { y = 140; x = S.lerp(yol0[0], ki >= 0 ? durX : yol1[0] - 30, u); }
        s += S.daire(x, y, 8, { dolgu: 'crit', renk: 'paper', w: 2 });
        if (u >= 1 && ki >= 0) for (let a = 0; a < 8; a++) { const c = Math.cos(a * Math.PI / 4), z = Math.sin(a * Math.PI / 4); s += S.cizgi([ [x + 12 * c, y + 12 * z], [x + 19 * c, y + 19 * z] ], { renk: 'ok', w: 2.4 }); }
        const zarar = u >= 1 && ki < 0;
        s += cip(S, dar ? 160 : 548, dar ? 418 : 140, 'Hasta zararı', zarar ? 'crit' : 'crit-soft', 'crit');
        return s;
      },
      metin: (p) => (p.k === 'yok'
        ? 'Rastlantısal koşullar, yanlış kararlar ve teknik hatalar art arda geldiğinde kaza zinciri hastaya ulaşır. [[K7 s. 2340]] Bir savunma katmanı seçin.'
        : K.find((k) => k.id === p.k).m),
    });
  };

  /* 8) Hava yolu araçları (GPT Image) */
  VIZ.kl27b_cihaz = (el) => SEKIL.cizim(el, {
    baslik: 'Hava yolu araçları',
    giris: 'Numaraya ya da ada dokunun: yaralanmanın olası mekanizmasını görün. [[K7 s. 2342]]',
    gorunumler: [{ ad: 'Tüp ve laringeal maske', resim: 'img/klinik/27b-cihaz.webp', en: 1024, boy: 512, noktalar: [
      { x: 478, y: 227, ad: 'Endotrakeal tüp', metin: 'Trakeaya yerleştirilen tüpün aşırı hareketi trakea yaralanmasının olası mekanizmalarındandır. [[K7 s. 2342]] Girişimin kolay görünmesi hasarı dışlamaz. [[K7 s. 2342]]' },
      { x: 844, y: 151, ad: 'Trakeal tüp kafı', metin: 'Kafın gereğinden fazla şişirilmesi basınç nekrozu üzerinden trakeaya zarar verebilir. [[K7 s. 2342]]' },
      { x: 948, y: 110, ad: 'Tüp ucu', metin: 'Özellikle stile ile yerleştirilen endotrakeal tüpler hava yolu yaralanması riski taşır. [[K7 s. 2342]]' },
      { x: 819, y: 405, ad: 'Laringeal maske', metin: 'Laringeal maske yerleştirilmesi de hava yolunu yaralayabilen günlük girişimler arasındadır. [[K7 s. 2342]] Girişim sonrası yutma güçlüğü hem kendini sınırlayan hem de daha ciddi bir yaralanmanın belirtisi olabilir. [[K7 s. 2342]]' },
    ] }],
  });

  /* 9) Faringoözofageal perforasyon: aksiyel kesitte seyir */
  VIZ.kl27b_perforasyon = (el) => {
    const E = [
      { id: 'g', ad: 'Girişim', cip: [['Tekrarlanan girişim', 'crit'], ['Zor entübasyon', 'warn'], ['60 yaş üstü', 'warn'], ['Kadın', 'warn']],
        m: 'Birden çok başarısız hava yolu girişiminin ardından mediastinit olasılığını akılda tutmak gerekir. [[K7 s. 2333]] Hasarı sınırlamak için en elverişli zaman, erken müdahale edilebilen dönemdir. [[K7 s. 2333]] Faringoözofageal perforasyon zor entübasyon, 60 yaş üstü ve kadın cinsiyetle ilişkilidir. [[K7 s. 2342]]' },
      { id: 'i', ad: 'İlk yakınma', cip: [['Boğaz ağrısı', 'warn'], ['Boyun ağrısı', 'warn'], ['Öksürük', 'warn']],
        m: 'Perforasyonun ilk yakınmaları boğaz ağrısı, boyun ağrısı veya öksürük olabilir. [[K7 s. 2342]] Girişim bitiminde belirgin bir bulgunun olmaması, daha sonra belirtilerin ortaya çıkmasını dışlamaz. [[K7 s. 2342]]' },
      { id: 'k', ad: 'Gecikmiş', cip: [['Ateş', 'crit'], ['Disfaji', 'crit'], ['Dispne', 'crit'], ['Subkutan amfizem', 'crit'], ['Pnömotoraks', 'crit'], ['Mediastinit · apse · pnömoni', 'crit']],
        m: 'Başlangıç yakınmalarına ateş, yutma güçlüğü ve nefes darlığının eklenmesi mediastinit, apse veya pnömoni gelişimine eşlik edebilir. [[K7 s. 2342]] Subkutan amfizem ve pnömotoraks da gecikmeli ortaya çıkabilir. [[K7 s. 2342]]' },
    ];
    return SEKIL.sahne(el, {
      baslik: 'Trakea–özofagus kesitinde perforasyonun seyri', vb: [600, 320], vbDar: [360, 470], hareket: true, sure: 6,
      secenek: { id: 'e', ad: 'Evre', liste: E.map((e) => ({ d: e.id, ad: e.ad })) },
      ciz(S, t, p) {
        const ei = E.findIndex((e) => e.id === p.e), cx = S.dar ? 170 : 170, cy = S.dar ? 140 : 158;
        let s = EL(S, cx, cy + 6, 118, 112, 'clin-soft', 'line', 1.4, ';fill-opacity:.35');
        if (ei === 2) s += EL(S, cx - 12, cy + 26, 62 + 4 * Math.sin(t * 2), 46 + 3 * Math.sin(t * 2), 'crit-soft', 'crit', 1.4, ';stroke-dasharray:5 4;fill-opacity:.8');
        // Trakea: önde C biçimli kıkırdak, arkada membranöz duvar
        const ty = cy - 45;
        s += S.daire(cx, ty, 40, { dolgu: 'paper', renk: 'paper', w: 0 }) + P(S, dilim(cx, ty, 33, 42, 0.6, 1.4), 'basic-soft', 'basic', 2)
          + P(S, `M${cx - 22} ${ty + 30} Q${cx} ${ty + 24} ${cx + 22} ${ty + 30}`, 'none', 'muted', 3);
        // Özofagus: kas duvarı ve katlanmış mukoza
        const oy = cy + 18;
        s += EL(S, cx, oy, 38, 21, 'clin-soft', 'clin', 2.5) + EL(S, cx, oy, 24, 10, 'paper', 'clin', 1)
          + P(S, `M${cx - 20} ${oy} Q${cx - 10} ${oy - 6} ${cx - 2} ${oy} Q${cx + 8} ${oy + 6} ${cx + 18} ${oy}`, 'none', 'clin', 2);
        // Omurga gövdesi
        s += P(S, `M${cx - 38} ${cy + 60} Q${cx} ${cy + 50} ${cx + 38} ${cy + 60} Q${cx + 46} ${cy + 82} ${cx + 30} ${cy + 98} Q${cx} ${cy + 104} ${cx - 30} ${cy + 98} Q${cx - 46} ${cy + 82} ${cx - 38} ${cy + 60} Z`, 'chip', 'ink', 2.4);
        // Yırtık ve sızan hava
        const yx = cx - 30, yy = oy + 12;
        s += P(S, `M${yx + 6} ${yy - 6} L${yx} ${yy - 1} L${yx + 4} ${yy + 2} L${yx - 4} ${yy + 8}`, 'none', 'crit', 3);
        if (ei >= 1) {
          for (let k = 0; k < (ei === 2 ? 9 : 5); k++) {
            const a = (150 + k * 22) * Math.PI / 180, d = 10 + ((t * 14 + k * 11) % (ei === 2 ? 80 : 44));
            s += S.daire(yx + d * Math.cos(a), yy - d * Math.sin(a) * 0.8, 3.4, { dolgu: 'paper', renk: 'basic', w: 1.3 });
          }
        }
        s += etiket(S, cx + 30, ty - 20, cx + 66, ty - 44, 'Trakea') + etiket(S, cx + 34, oy, cx + 66, oy - 2, 'Özofagus')
          + etiket(S, cx + 30, cy + 88, cx + 62, cy + 104, 'Omurga') + etiket(S, yx - 2, yy + 6, yx - 34, yy + 40, 'Yırtık', { a: 'end', renk: 'crit', yrenk: 'crit' });
        if (ei === 2) s += S.t(cx - 80, cy - 40, 'Mediastinit', { a: 'end', c: 'k b', renk: 'crit' });
        s += S.t(cx, cy - 112, 'ön', { a: 'middle', c: 'k m' }) + S.t(cx, cy + 136, 'arka', { a: 'middle', c: 'k m' });
        // Zaman çizgisi ve bulgular
        const x0 = S.dar ? 40 : 350, x1 = S.dar ? 320 : 570, ly = S.dar ? 300 : 40;
        s += S.cizgi([ [x0, ly], [x1, ly] ], { renk: 'line', w: 3 });
        E.forEach((e, i) => {
          const x = S.lerp(x0, x1, i / 2), on = i <= ei;
          s += S.daire(x, ly, i === ei ? 9 : 6, { dolgu: on ? (i === 2 ? 'crit' : 'warn') : 'paper', renk: i === 2 ? 'crit' : 'warn', w: 2 })
            + S.t(x, ly + 24, e.ad, { a: 'middle', c: i === ei ? 'k b' : 'k m' });
        });
        E[ei].cip.forEach(([ad, r], i) => {
          if (S.dar) s += cip(S, i % 2 ? 268 : 92, 352 + Math.floor(i / 2) * 34, ad.replace('Mediastinit · apse · pnömoni', 'Mediastinit, apse'), r + '-soft', r);
          else s += cip(S, 460, 102 + i * 32, ad, r + '-soft', r);
        });
        return s;
      },
      metin: (p) => E.find((e) => e.id === p.e).m,
    });
  };

  /* 10) Ulnar sinir: pronasyon ve supinasyonda dirsek kesiti (Şekil 54–6) */
  VIZ.kl27b_noropati = (el) => SEKIL.sahne(el, {
    baslik: 'Kübital tünelde ulnar sinir: pronasyon ve supinasyon', vb: [600, 300], vbDar: [360, 420], hareket: true, sure: 6,
    secenek: { id: 'q', ad: 'Önkol', liste: [{ d: 'pron', ad: 'Pronasyon' }, { d: 'sup', ad: 'Supinasyon' }] },
    ciz(S, t, p) {
      const pron = p.q === 'pron', cx = S.dar ? 180 : 210, cy = S.dar ? 150 : 140;
      const aci = pron ? -45 : 135, rad = aci * Math.PI / 180, pu = 0.5 + 0.5 * Math.sin(t * 3);
      const rot = ([x, y]) => [cx + x * Math.cos(rad) - y * Math.sin(rad), cy + x * Math.sin(rad) + y * Math.cos(rad)];
      const tahtaY = cy + 80;
      let s = `<g transform="translate(${cx} ${cy}) rotate(${aci.toFixed(1)})">`
        + EL(S, 0, 0, 90, 80, 'clin-soft', 'clin', 2)
        + P(S, 'M-60 -40 C-30 -70 30 -70 62 -36 M-70 30 C-40 70 40 72 72 34', 'none', 'clin', 1, ';opacity:.45')
        + P(S, 'M-52 -18 C-52 -44 38 -50 50 -24 C58 -4 40 14 10 12 C-10 10 -20 18 -38 15 C-52 12 -52 -4 -52 -18 Z', 'chip', 'ink', 2.6)
        + P(S, 'M-48 -4 C-74 -10 -86 12 -70 24 C-62 30 -52 24 -44 12 Z', 'chip', 'ink', 2.6)
        + P(S, 'M-8 24 C-14 50 20 62 36 46 C46 32 30 18 12 20 C2 21 -4 21 -8 24 Z', 'chip', 'ink', 2.6)
        + P(S, 'M-36 -14 C-30 -34 24 -36 34 -20 C38 -8 24 2 6 2 C-14 2 -36 4 -36 -14 Z', 'paper', 'muted', 1, ';stroke-dasharray:2 3')
        + P(S, 'M-70 25 Q-58 62 -12 48', 'none', 'muted', 2.6) + '</g>';
      const [nx, ny] = rot([-36, 38]);
      const bas2 = pron;
      s += EL(S, nx, ny, bas2 ? 12 + 1.5 * pu : 9.5, bas2 ? 7 - 1.5 * pu : 9.5, 'warn', bas2 ? 'crit' : 'warn', 2) + S.daire(nx, ny, 2.2, { dolgu: 'paper', renk: 'paper', w: 0 });
      // Kol tahtası ve ped
      s += P(S, `M${cx - 150} ${tahtaY} H${cx + 150} V${tahtaY + 18} H${cx - 150} Z`, 'line', 'muted', 1.6)
        + P(S, `M${cx - 150} ${tahtaY - 4} H${cx + 150}`, 'none', 'accent', 4);
      s += S.t(cx + (S.dar ? 0 : 150), tahtaY + (S.dar ? 38 : 40), 'Kol tahtası ve ped', { a: S.dar ? 'middle' : 'end', c: 'k m' });
      if (bas2) for (const dx of [-16, 0, 16]) s += S.ok([ [nx + dx, tahtaY + 2], [nx + dx * 0.4, ny + 12 + 3 * pu] ], { renk: 'crit', w: 2.2 });
      // Etiketler: geniş ekranda poza göre sabit yerler, dar ekranda numara + lejant
      const Y = [
        { pt: [0, -26], ad: 'Humerus', pr: [-110, -72, 'end'], su: [110, 56] },
        { pt: [-64, 8], ad: 'Medial epikondil', pr: [-118, 34, 'end'], su: [112, -84] },
        { pt: [14, 38], ad: 'Olekranon', pr: [118, 4], su: [-118, -14, 'end'] },
        { pt: [-36, 38], ad: 'Ulnar sinir', pr: [118, 56], su: [-60, -112, 'end'], renk: pron ? 'crit' : 'ok' },
      ];
      Y.forEach((e, i) => {
        const [x, y] = rot(e.pt);
        if (S.dar) {
          const [lx, ly] = rot(e.pt.map((v) => v * 1.0));
          s += S.daire(lx, ly, 10, { dolgu: 'paper', renk: e.renk || 'ink', w: 1.6 }) + S.t(lx, ly + 5, String(i + 1), { a: 'middle', c: 'k b', renk: e.renk });
          s += S.t(i % 2 ? 196 : 24, 372 + Math.floor(i / 2) * 26, `${i + 1} ${e.ad}`, { c: 'k b', renk: e.renk });
        } else {
          const q = pron ? e.pr : e.su;
          s += etiket(S, x, y, cx + q[0], cy + q[1], e.ad, { a: q[2], yrenk: e.renk });
        }
      });
      const kx = S.dar ? 180 : 490, ky = S.dar ? 300 : 70;
      s += cip(S, kx, ky, pron ? 'Tünel tahtaya bakar' : 'Olekranon tahtada', pron ? 'crit-soft' : 'ok-soft', pron ? 'crit' : 'ok')
        + cip(S, kx, ky + 34, pron ? 'Sinir dış basıda' : 'Sinir basıdan uzak', pron ? 'crit-soft' : 'ok-soft', pron ? 'crit' : 'ok');
      return s;
    },
    metin: (p) => (p.q === 'pron'
      ? 'Önkol pronasyondayken kübital tünel kol tahtasına bakar ve ulnar sinir dış basıya uğrayabilir. [[K7 s. 2343]] Dirseğe ek ped konduğu belgelenen çok sayıda hastada da ulnar nöropati bildirilmiştir. [[K7 s. 2343]]'
      : 'Önkol supinasyonda tutulduğunda bu sorun ortaya çıkmaz. [[K7 s. 2343]] Çizimde kesit döner ve tünel tahtadan uzaklaşır (şematik).'),
  });

  /* 11) Basıya açık yapılar: fibula başı, kompartman, göz küresi */
  VIZ.kl27b_temas = (el) => {
    // Bacak aksiyel kesiti (ön yukarıda, dış sağda): tibia, fibula, dört kompartman ve septumlar
    function bacak(S, cx, cy, o = {}) {
      const T = (x, y) => `${S.f(cx + x)} ${S.f(cy + y)}`;
      const sis = o.sis || 0;
      let s = EL(S, cx, cy, 94, 80, 'warn-soft', 'clin', 2, ';fill-opacity:.55');
      const on = `M${T(-20, -64)} L${T(-2, -24)} L${T(36, 0)} L${T(46, -4)} L${T(72, -46)} Q${T(36, -84)} ${T(-18, -76)} Z`;
      const dis = `M${T(50, -4)} L${T(72, -46)} Q${T(102, -2)} ${T(78, 40)} L${T(54, 16)} Q${T(58, 6)} ${T(50, -4)} Z`;
      const derin = `M${T(-46, -22)} L${T(-2, -22)} L${T(36, 4)} L${T(40, 16)} Q${T(-20, 36)} ${T(-46, -22)} Z`;
      const yuz = `M${T(-50, -20)} Q${T(-20, 40)} ${T(40, 18)} L${T(54, 18)} L${T(78, 42)} Q${T(10, 102)} ${T(-62, 50)} Q${T(-92, 10)} ${T(-56, -36)} Z`;
      const kr = sis > 0.55 ? 'crit' : 'clin';
      s += P(S, dis, 'clin-soft', 'clin', 1.6) + P(S, derin, 'clin-soft', 'clin', 1.6) + P(S, yuz, 'clin-soft', 'clin', 1.6);
      const k = 1 + 0.13 * sis;
      s += `<g transform="translate(${S.f(cx + 30)} ${S.f(cy - 40)}) scale(${k.toFixed(3)}) translate(${S.f(-cx - 30)} ${S.f(-cy + 40)})">`
        + P(S, on, o.on ? kr + '-soft' : 'clin-soft', o.on ? kr : 'clin', o.on ? 2.2 : 1.6)
        + S.daire(cx + 14, cy - 16, Math.max(1.5, 5 - 3.2 * sis), { dolgu: 'crit', renk: 'crit', w: 1 }) + '</g>';
      // Kemikler: kortikal kenar + ilik
      s += P(S, `M${T(-22, -68)} Q${T(-12, -60)} ${T(0, -26)} Q${T(-22, -14)} ${T(-50, -24)} Q${T(-38, -52)} ${T(-22, -68)} Z`, 'chip', 'ink', 2.6)
        + P(S, `M${T(-22, -54)} Q${T(-14, -44)} ${T(-10, -30)} Q${T(-24, -24)} ${T(-38, -28)} Q${T(-32, -44)} ${T(-22, -54)} Z`, 'paper', 'muted', 1, ';stroke-dasharray:2 3')
        + S.daire(cx + 46, cy + 6, 11, { dolgu: 'chip', renk: 'ink', w: 2.4 }) + S.daire(cx + 46, cy + 6, 5, { dolgu: 'paper', renk: 'muted', w: 0.8 });
      s += S.cizgi([ [cx - 2, cy - 24], [cx + 36, cy + 1] ], { renk: 'ink', w: 1.4 });
      return s;
    }
    function fibula(S, t) {
      const cx = S.dar ? 165 : 200, cy = S.dar ? 150 : 148, pu = 0.5 + 0.5 * Math.sin(t * 3);
      let s = bacak(S, cx, cy);
      // Ortak peroneal sinir fibula boynunu dıştan, deri altında sarar
      s += P(S, `M${cx + 40} ${cy + 40} Q${cx + 70} ${cy + 34} ${cx + 74} ${cy + 8} Q${cx + 74} ${cy - 14} ${cx + 62} ${cy - 22}`, 'none', 'warn', 6)
        + P(S, `M${cx + 40} ${cy + 40} Q${cx + 70} ${cy + 34} ${cx + 74} ${cy + 8} Q${cx + 74} ${cy - 14} ${cx + 62} ${cy - 22}`, 'none', 'crit', 1.2, ';stroke-dasharray:3 3');
      const bx = cx + 92 - 3 * pu;
      s += P(S, `M${bx} ${cy - 34} h30 v84 h-30 Z`, 'line', 'muted', 1.6);
      for (const dy of [-16, 8, 32]) s += S.ok([ [bx + 4, cy + dy], [cx + 80, cy + dy * 0.7] ], { renk: 'crit', w: 2.2 });
      s += etiket(S, cx - 26, cy - 50, cx - 70, cy - 98, 'Tibia', { a: 'end' }) + etiket(S, cx + 46, cy + 6, cx - 4, cy + 112, 'Fibula başı', { a: 'end' })
        + etiket(S, cx + 72, cy + 24, S.dar ? cx + 52 : cx + 150, cy + 106, ['Ortak peroneal', 'sinir'], { a: S.dar ? 'middle' : undefined, renk: 'crit', yrenk: 'crit', dy: S.dar ? 22 : 5 })
        + S.t(bx + 38, cy + 10, S.dar ? '' : 'Bacak tutucu', { c: 'k b' });
      s += S.t(cx, cy - 92, 'ön', { a: 'middle', c: 'k m' }) + S.t(cx + 100, cy - 92, 'dış →', { a: 'middle', c: 'k m' });
      return s;
    }
    function komp(S, t) {
      const cx = S.dar ? 160 : 180, cy = S.dar ? 126 : 150, u = (Math.sin(t * 0.9 - 1.6) + 1) / 2;
      let s = bacak(S, cx, cy, { on: true, sis: u });
      s += etiket(S, cx + 34, cy - 44, cx + 70, cy - 98, 'Ön', { yrenk: u > 0.55 ? 'crit' : undefined })
        + etiket(S, cx + 74, cy, cx + 112, cy - 30, 'Dış') + etiket(S, cx + 4, cy + 6, cx - 70, cy + 104, 'Derin arka', { a: 'end' })
        + etiket(S, cx + 30, cy + 56, cx + 76, cy + 104, 'Yüzeyel arka') + etiket(S, cx - 26, cy - 50, cx - 76, cy - 96, 'Tibia', { a: 'end' });
      // Basınç göstergesi (şematik)
      const gx = S.dar ? 110 : 390, gy = S.dar ? 270 : 56, gh = S.dar ? 76 : 150, gw = 26;
      const bar = (x, v, r, ad) => P(S, `M${x} ${gy} h${gw} v${gh} h${-gw} Z`, 'paper', 'line', 1.4) + P(S, `M${x} ${gy + gh * (1 - v)} h${gw} V${gy + gh} h${-gw} Z`, r + '-soft', r, 1.6)
        + S.t(x + gw / 2, gy + gh + 22, ad, { a: 'middle', c: 'k b', lh: 16 });
      s += bar(gx, 0.25 + 0.6 * u, 'crit', ['Kompartman', 'basıncı']) + bar(gx + 110, 0.8 - 0.6 * u, 'ok', ['Perfüzyon', 'basıncı']);
      s += S.t(gx + 68, gy - 14, 'şematik', { a: 'middle', c: 'k m' });
      return s;
    }
    function goz(S, t) {
      const cx = S.dar ? 200 : 250, cy = S.dar ? 150 : 145, pu = (Math.sin(t * 1.4) + 1) / 2, sk = 1 - 0.07 * pu;
      let s = `<g transform="translate(${cx} ${cy}) scale(${sk.toFixed(3)} 1)">`
        + S.daire(0, 0, 72, { dolgu: 'paper', renk: 'ink', w: 2.6 })
        + P(S, dilim(0, 0, 64, 69, 0.08, 0.42), pu > 0.5 ? 'line' : 'crit-soft', pu > 0.5 ? 'muted' : 'crit', 1.4)
        + P(S, 'M-62 -34 Q-92 0 -62 34', 'basic-soft', 'basic', 2)
        + EL(S, -44, 0, 12, 24, 'basic-soft', 'basic', 1.6)
        + P(S, 'M-56 -30 L-52 -12 M-56 30 L-52 12', 'none', 'ink', 3) + '</g>';
      s += P(S, `M${cx + 66} ${cy - 10} L${cx + 140} ${cy - 16} L${cx + 140} ${cy + 16} L${cx + 66} ${cy + 10} Z`, 'warn-soft', 'warn', 1.6);
      const px = cx - 72 * sk - 28;
      s += P(S, `M${px - 30} ${cy - 70} Q${px + 6} ${cy - 66} ${px + 4} ${cy} Q${px + 6} ${cy + 66} ${px - 30} ${cy + 70} Z`, 'accent-soft', 'accent', 1.8);
      for (const dy of [-34, 0, 34]) s += S.ok([ [px - 18, cy + dy], [px + 8 + 6 * pu, cy + dy * 0.9] ], { renk: 'crit', w: 2.2 });
      s += etiket(S, cx + 40, cy - 52, cx + 96, cy - 92, 'Retina', { renk: 'crit', yrenk: 'crit' }) + etiket(S, cx + 110, cy, cx + (S.dar ? 120 : 150), cy + 46, ['Optik', 'sinir'], { a: S.dar ? 'middle' : undefined, dy: S.dar ? 20 : 5 })
        + etiket(S, cx - 44, cy + 10, cx - 6, cy + 100, 'Lens') + etiket(S, cx - 80, cy - 26, cx - 70, cy - 98, 'Kornea')
        + S.t(px - 14, cy + 96, S.dar ? 'Bası' : 'Baş desteği', { a: 'middle', c: 'k b', renk: 'accent' });
      return s;
    }
    const M = {
      fib: 'Litotomide fibulanın üst dış yüzüne sürekli bası ortak peroneal siniri tehlikeye sokar. [[K7 s. 2346]] Lateral dekübitusta da bacakta fibula çevresindeki yüzeyel siniri sürekli basıdan koruyun. [[K7 s. 2346]]',
      komp: 'Litotomide ekstremite kompartman sendromunu önlemek için hem dış basıyı hem de perfüzyon basıncını değerlendirin. [[K7 s. 2346]] Kompartman basıncı yükselirken perfüzyon düşer; gösterge şematiktir.',
      goz: 'Pron hastada göz kapaklarının bantlanması veya gözün kayganlaştırılması kornea abrazyonuna karşı önlemdir. [[K7 s. 2346]] Pron ve oturur pozisyonda göz küresine dış bası retina iskemisine yol açabilir; basıyı kontrol edin. [[K7 s. 2346]]',
    };
    return SEKIL.sahne(el, {
      baslik: 'Basıya açık üç yapı', vb: [600, 290], vbDar: [360, 400], hareket: true, sure: 7,
      secenek: { id: 'y', ad: 'Yapı', liste: [{ d: 'fib', ad: 'Fibula başı' }, { d: 'komp', ad: 'Kompartman' }, { d: 'goz', ad: 'Göz küresi' }] },
      ciz: (S, t, p) => (p.y === 'fib' ? fibula(S, t) : p.y === 'komp' ? komp(S, t) : goz(S, t)),
      metin: (p) => M[p.y],
    });
  };

  /* 12) Lateral dekübitusta göğüs rulosu (GPT Image) */
  VIZ.kl27b_pozisyon = (el) => SEKIL.cizim(el, {
    baslik: 'Lateral dekübitusta göğüs desteği',
    giris: 'Numaraya ya da ada dokunun: rulonun yeri ve korunan bölgeler. [[K7 s. 2344]]',
    gorunumler: [{ ad: 'Arkadan görünüm', resim: 'img/klinik/27b-pozisyon.webp', en: 1024, boy: 525, noktalar: [
      { x: 515, y: 407, ad: 'Göğüs rulosu', metin: 'Rulo aksillanın kaudalinde, göğüs kafesinin altında durmalıdır. [[K7 s. 2344]] Doğrudan aksillaya yerleştirmek brakiyal pleksusa bası yapabilir. [[K7 s. 2344]]' },
      { x: 313, y: 370, ad: 'Altta kalan omuz', metin: 'Destek, yatağın alttaki omuza yaptığı basıyı giderecek büyüklükte seçilir. [[K7 s. 2344]] Örtüler yerleştirilmeden önce son pozisyon kontrol edilir. [[K7 s. 2344]]' },
      { x: 235, y: 233, ad: 'Baş ve boyun', metin: 'Çoğu hastada baş ve boyun nötr konumda tutulmalıdır. [[K7 s. 2344]] Boyun, omuz veya aksillada gerilme ve doğrudan bası brakiyal pleksus açısından önemlidir. [[K7 s. 2346]]' },
    ] }],
  });

  /* 13–14) Resimler: Dirsek pronasyon/supinasyon & Litotomi (Gemini) */
  VIZ.kl27b_dirsek = (el) => SEKIL.cizim(el, {
    baslik: 'Kol tahtasında önkol pronasyonu ve supinasyonunda ulnar sinir',
    giris: 'Önkol pronasyonunda kübital tünel pedle doğrudan temas eder; supinasyonda ise dirsek olekranon üzerine dayanır ve sinir basıdan uzaklaşır. [[K7 s. 2343]]',
    gorunumler: [
      {
        ad: 'Pronasyon · bası altında', resim: 'img/klinik/27b-dirsek-pron.webp', en: 1024, boy: 683,
        noktalar: [
          { x: 332, y: 345, ad: '1. Medial epikondil', metin: 'Ulnar sinir kübital tünelde, medial epikondilin arkasından geçer; kitap şekli sinirin bu tünelde dıştan bası aldığını gösterir. [[K7 s. 2343]]' },
          { x: 318, y: 396, ad: '2. Ulnar sinir (kübital tünel)', metin: 'Önkol pronasyonundayken tünel kol tahtasına doğru döner ve sinir dış basıya açık kalır. [[K7 s. 2343]]' },
          { x: 272, y: 362, ad: '3. Olekranon', metin: 'Olekranon medial epikondil ile birlikte kübital tüneli sınırlar; pronasyonda tünel kol tahtasına bakar. [[K7 s. 2343]]' },
          { x: 560, y: 445, ad: '4. Kol tahtası pedi', metin: 'Yastıklama tek başına yeterli değildir; dirseğe ek ped konduğu belgelenen hastalarda da ulnar nöropati görülmüştür. [[K7 s. 2343]]' },
          { x: 775, y: 385, ad: '5. Avuç içi yönü (pronasyon)', metin: 'Avuç içi aşağı bakarken (pronasyon) kübital tünel kol tahtasına bakar ve ulnar sinir dış basıya açıktır. [[K7 s. 2343]]' }
        ]
      },
      {
        ad: 'Supinasyon · basıdan uzak', resim: 'img/klinik/27b-dirsek-sup.webp', en: 1024, boy: 683, kirp: [144, 180, 748, 358],
        noktalar: [
          { x: 282, y: 372, ad: '1. Medial epikondil', metin: 'Supinasyonda kübital tünel kol tahtasından uzaklaşır; kitap bu pozisyonun sorunu önlediğini bildirir. [[K7 s. 2343]]' },
          { x: 323, y: 343, ad: '2. Ulnar sinir (kübital tünel)', metin: 'Supinasyon pozisyonu kübital tüneldeki ulnar sinire doğrudan dış basıyı önlemeye yardım eder. [[K7 s. 2343]]' },
          { x: 235, y: 361, ad: '3. Olekranon', metin: 'Supinasyonda dirsek olekranon üzerine oturur ve ulnar sinir dış basıdan uzak kalır (şematik). [[K7 s. 2343]]' },
          { x: 560, y: 438, ad: '4. Kol tahtası pedi', metin: 'Kol tahtası abduksiyonu 90°’yi geçmemeli ve önkol supinasyonda rahatça desteklenmelidir. [[K7 s. 2343–2344]]' },
          { x: 732, y: 345, ad: '5. Avuç içi yönü (supinasyon)', metin: 'Avuç içinin yukarı bakması kol tahtası pozisyonunda ulnar nöropatiye karşı koruyucudur. [[K7 s. 2343]]' }
        ]
      }
    ]
  });

  VIZ.kl27b_litotomi = (el) => SEKIL.cizim(el, {
    baslik: 'Yüksek litotomide fibula başı ve ortak peroneal sinir',
    giris: 'Bacak tutucu direğine veya sert kenara uzun süreli temas ortak peroneal siniri fibula boynunda sıkıştırabilir. [[K7 s. 2344]][[K7 s. 2346]]',
    gorunumler: [{
      ad: 'Yan görünüm · litotomi', resim: 'img/klinik/27b-litotomi.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 374, y: 348, ad: '1. Fibula başı', metin: 'Dizin proksimal dış yüzündeki fibula başı ve boynu dış basıya karşı yastıklanmalıdır. [[K7 s. 2344]][[K7 s. 2346]]' },
        { x: 422, y: 326, ad: '2. Ortak peroneal sinir', metin: 'Fibula boynunu yüzeyel saran sinir kemik ile bacak tutucu direği arasında kolayca sıkışır; >2 saat litotomide risk artar. [[K7 s. 2344]]' },
        { x: 405, y: 535, ad: '3. Bacak tutucu direği', metin: 'Son pozisyon örtülmeden önce değerlendirilir; diz, ayak bileği ve topukta sürekli dış bası olmamalıdır. [[K7 s. 2344]]' },
        { x: 278, y: 282, ad: '4. Diz (sürekli bası olmamalı)', metin: 'Diz, ayak bileği ve topukta sürekli dış basınçtan kaçınılmalıdır. [[K7 s. 2344]]' },
        { x: 738, y: 372, ad: '5. Topuk / ayak bileği', metin: 'Ayak bileği ve topukta sürekli dış basınçtan kaçınılmalı, bu bölgeler gerekirse ek pedle korunmalıdır. [[K7 s. 2344]]' },
        { x: 568, y: 386, ad: '6. Baldır kompartmanı', metin: 'Kompartman sendromunda perfüzyon basıncının korunması ve dış basının giderilmesi gerekir; kitap özellikle litotomiyi anar. [[K7 s. 2346]]' }
      ]
    }]
  });
})();
