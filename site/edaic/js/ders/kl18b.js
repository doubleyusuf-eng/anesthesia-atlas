(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak yardımcılar ---------- */
  const r1 = (v) => Math.round(v * 10) / 10;
  const sm = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'ink')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1}${o.kesik ? ';stroke-dasharray:5 4' : ''};stroke-linejoin:round;stroke-linecap:round"/>`;
  const R = (S, x, y, w, h, o = {}) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(Math.max(0, w))}" height="${r1(Math.max(0, h))}" rx="${o.r ?? 3}" style="fill:${S.renk(o.dolgu || 'paper')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.2};opacity:${o.op ?? 1}${o.kesik ? ';stroke-dasharray:4 3' : ''}"/>`;
  const C = (S, x, y, r, renk, op = 1) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" style="fill:${S.renk(renk)};opacity:${op}"/>`;
  const bez = (a, b, c, d, n = 22) => {
    const o = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, v = 1 - u;
      o.push([v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c[0] + u * u * u * d[0], v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c[1] + u * u * u * d[1]]);
    }
    return o;
  };
  const sozde = (i) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
  const zaman = (h) => (h < 2 ? `${Math.round(h * 60)} dk` : `${(Math.round(h * 10) / 10).toString().replace('.', ',')} sa`);

  /* ---------- 1) Doğum ağrısının yolları ve blok düzeyleri ---------- */
  const SEG = ['T10', 'T11', 'T12', 'L1', 'L2', 'L3', 'L4', 'L5'];
  VIZ.kl18b_sinir = (el) => SEKIL.sahne(el, {
    baslik: 'Doğum ağrısının spinal giriş düzeyleri ve blok alanı',
    vb: [640, 336], vbDar: [360, 430], hareket: true, sure: 12,
    secenek: { id: 'evre', ad: 'Evre / teknik', liste: [
      { d: 'evre1', ad: '1. evre (T10–L1)' }, { d: 'evre2', ad: '2. evre (T10–S4)' }, { d: 'kaudal', ad: 'Kaudal blok' }
    ] },
    ciz: (S, t, p) => {
      const d = S.dar, sx = d ? 84 : 250, top = d ? 58 : 30, h = d ? 26 : 24, vw = d ? 46 : 52;
      const yc = (i) => top + i * h + h / 2;
      const sTop = top + 8 * h + 4, sBot = sTop + (d ? 86 : 70);
      const kx = sx + vw / 2 + 5, kw = 12;
      const kanal = (y) => { const u = y <= sTop ? 0 : (y - sTop) / (sBot - sTop); return [S.lerp(kx, sx + 2, u), S.lerp(kx + kw, sx + 10, u)]; };
      const ys = (k) => sTop + 6 + (k - 0.5) * (sBot - sTop - 16) / 5;
      const giris = (y) => [kanal(y)[1], y];
      const ux = d ? 262 : 470, uy = d ? 138 : 92, py = d ? 334 : 262;
      let s = '';
      // spinal kanal (dural kese) ve omurlar
      s += P(S, `M${kx} ${top - 22} L${kx} ${sTop} L${sx + 2} ${sBot - 8} L${sx + 10} ${sBot - 8} L${kx + kw} ${sTop} L${kx + kw} ${top - 22}`, { dolgu: 'basic-soft', renk: 'basic', w: 1.2 });
      for (let i = 0; i < 8; i++) {
        const y0 = top + i * h + 2, y1 = top + (i + 1) * h - 2;
        s += P(S, `M${sx - vw / 2} ${y0 + 2} Q${sx} ${y0 - 1} ${sx + vw / 2} ${y0 + 2} L${sx + vw / 2} ${y1 - 2} Q${sx} ${y1 + 1} ${sx - vw / 2} ${y1 - 2} Z`, { dolgu: 'paper', renk: 'muted', w: 1.3 });
        s += S.t(sx - vw / 2 - 8, yc(i) + 5, SEG[i], { a: 'end', c: 'k' });
      }
      s += P(S, `M${sx - vw / 2} ${sTop} L${kx + kw + 4} ${sTop} Q${kx + kw} ${(sTop + sBot) / 2} ${sx + 10} ${sBot} L${sx - 2} ${sBot} Q${sx - vw / 2 + 4} ${(sTop + sBot) / 2} ${sx - vw / 2} ${sTop} Z`, { dolgu: 'paper', renk: 'muted', w: 1.3 });
      s += P(S, `M${kx} ${sTop} L${sx + 2} ${sBot - 8} L${sx + 10} ${sBot - 8} L${kx + kw} ${sTop} Z`, { dolgu: 'basic-soft', renk: 'basic', w: 1 });
      s += S.t(sx - vw / 2 - 8, ys(3) + 5, 'S2–S4', { a: 'end', c: 'k' });
      s += S.t(sx - 4, sBot + 18, 'Sakrum', { a: 'middle', c: 'k m' });

      // blok alanı
      let bT, bB;
      if (p.evre === 'evre1') { bT = top; bB = top + 4 * h; }
      else if (p.evre === 'evre2') { bT = top; bB = ys(4) + 8; }
      else { bB = sBot; bT = S.lerp(sBot, top + 6 * h, sm(0.3, 5, t)); }
      s += R(S, sx - vw / 2 - 4, bT, kx + kw + 10 - (sx - vw / 2 - 4), bB - bT, { dolgu: 'clin-soft', renk: 'clin', kesik: true, op: 0.72 });
      const bx = d ? 10 : sx - vw / 2 - 44;
      s += S.cizgi([ [bx + 6, bT], [bx, bT], [bx, bB], [bx + 6, bB] ], { renk: 'clin', w: 2 });
      const blokAd = p.evre === 'evre1' ? 'T10–L1' : p.evre === 'evre2' ? 'T10–S4' : 'sakral → yukarı';
      if (d) s += S.t(8, 22, `Blok: ${blokAd}`, { c: 'b', renk: 'clin' });
      else s += S.t(bx - 8, (bT + bB) / 2, ['Blok', blokAd], { a: 'end', c: 'b k', renk: 'clin' });

      // organlar: uterus, serviks, vajina, perine
      s += P(S, `M${ux - 14} ${uy + 50} C${ux - 50} ${uy + 30} ${ux - 54} ${uy - 46} ${ux} ${uy - 50} C${ux + 54} ${uy - 46} ${ux + 50} ${uy + 30} ${ux + 14} ${uy + 50} Z`, { dolgu: 'crit-soft', renk: 'crit', w: 1.8 });
      s += P(S, `M${ux} ${uy - 30} Q${ux - 15} ${uy + 4} ${ux} ${uy + 44} Q${ux + 15} ${uy + 4} ${ux} ${uy - 30} Z`, { dolgu: 'paper', renk: 'crit', w: 1, op: 0.75 });
      s += P(S, `M${ux - 14} ${uy + 50} L${ux - 12} ${uy + 72} Q${ux} ${uy + 79} ${ux + 12} ${uy + 72} L${ux + 14} ${uy + 50} Z`, { dolgu: 'crit-soft', renk: 'crit', w: 1.6 });
      s += P(S, `M${ux - 9} ${uy + 76} L${ux - 10} ${py - 8} M${ux + 9} ${uy + 76} L${ux + 10} ${py - 8}`, { renk: 'crit', w: 1.4, op: 0.7 });
      s += P(S, `M${ux - 62} ${py} Q${ux} ${py - 14} ${ux + 62} ${py} Q${ux} ${py + 24} ${ux - 62} ${py} Z`, { dolgu: 'warn-soft', renk: 'warn', w: 1.6 });
      if (d) {
        s += S.t(ux, uy - 58, 'Uterus', { a: 'middle', c: 'b' }) + S.t(ux + 18, uy + 68, 'Serviks', { c: 'k' })
          + S.t(ux, py + 34, 'Perine', { a: 'middle', c: 'b' }) + S.t(ux, py + 56, 'Pudendal (S2–S4)', { a: 'middle', c: 'k m' })
          + S.t(196, 44, 'Uterus–serviks lifleri', { a: 'middle', c: 'k m' });
      } else {
        s += S.t(ux + 56, uy - 26, 'Uterus', { c: 'b' }) + S.t(ux + 20, uy + 68, 'Serviks', { c: 'k' })
          + S.t(ux + 70, py + 6, 'Perine', { c: 'b' }) + S.t(396, 298, 'Pudendal sinir (S2–S4)', { a: 'middle', c: 'k m' })
          + S.t(392, 22, 'Uterus–serviks afferentleri', { a: 'middle', c: 'k m' });
      }

      // lifler ve ağrı sinyali
      const lif = (o, g, aktif, k) => {
        const yol = bez(o, [o[0] - 70, o[1]], [g[0] + 70, g[1]], g);
        const blok = g[1] >= bT - 1 && g[1] <= bB + 1;
        let z = S.cizgi(yol, { renk: aktif ? 'crit' : 'muted', w: 1.6, soluk: !aktif });
        if (aktif) z += S.akis(yol, t + k * 0.17, { renk: 'crit', n: 2, hiz: 0.33, r: 3.3 });
        if (aktif && blok) z += S.cizgi([ [g[0] + 7, g[1] - 7], [g[0] + 7, g[1] + 7] ], { renk: 'clin', w: 4 });
        return { z, kacak: aktif && !blok };
      };
      let kacak = false;
      for (let k = 0; k < 4; k++) {
        const L = lif([ux - 42 + Math.abs(k - 1.5) * 3, uy - 20 + k * 12], giris(yc(k)), true, k);
        s += L.z; kacak = kacak || L.kacak;
      }
      const perAktif = p.evre !== 'evre1';
      for (let k = 2; k <= 4; k++) s += lif([ux - 50, py + (k - 3) * 4], giris(ys(k)), perAktif, k + 4).z;
      if (kacak) {
        const yol = [ [kx + kw / 2, yc(3)], [kx + kw / 2, top - 18] ];
        s += S.akis(yol, t, { renk: 'crit', n: 3, hiz: 0.5, r: 3.2 }) + S.ok([ [kx + kw / 2, top - 4], [kx + kw / 2, top - 22] ], { renk: 'crit', w: 2 });
      }
      if (p.evre === 'kaudal') {
        const nx = kx + (d ? 34 : 30), ny = sBot + (d ? 26 : 22);
        s += S.cizgi([ [nx, ny], [sx + 12, sBot - 6] ], { renk: 'ink', w: 3 }) + R(S, nx - 2, ny - 3, 14, 8, { dolgu: 'muted', r: 2 });
        s += d ? S.t(nx - 30, ny + 26, 'Sakral hiatus', { c: 'k' }) : S.t(nx + 16, ny + 4, 'Sakral hiatus', { c: 'k' });
        if (t > 4.5 && !d) {
          const ax = sx - vw / 2 - (d ? 16 : 28);
          s += S.ok([ [ax, bT - 4], [ax, top + 4] ], { renk: 'clin', kesik: true, w: 2 });
          if (!d) s += S.t(ax - 6, (top + bT) / 2, ['büyük', 'hacim'], { a: 'end', c: 'k', renk: 'clin' });
        }
      }
      return s;
    },
    metin: (p) => {
      if (p.evre === 'evre1') return 'Birinci evre analjezisi <code>T10–L1</code> düzeyinde duyu bloğu gerektirir. PIEB ve sürekli epidural en etkili yöntemlerdir ve gerekirse vajinal doğum ya da sezaryen için de kullanılır [[K7 s. 1612]].';
      if (p.evre === 'evre2') return 'İkinci evre analjezisi <code>T10–S4</code> düzeyinde blok gerektirir; blok S2–4 dermatomlarını da içine almalıdır. Kateteri olan gebe ek dozdan önce yarı oturur ya da oturur pozisyona alınır [[K7 s. 1612]] [[K7 s. 1618–1619]].';
      return 'Kaudal enjeksiyon perineyi kolay bloke eder ama üst lomber ve alt torakal dermatomlara (T10–L1) ulaşmak için büyük hacim gerekir; kırmızı sinyal bloke olmayan uterus liflerini gösterir. Erken pelvik kas paralizisi fetal başın dönüşünü bozabilir, fetusa kazara ponksiyon riski de vardır; bu yüzden büyük ölçüde terk edilmiştir [[K7 s. 1612]].';
    }
  });

  /* ---------- 2) Spinal opioidlerin başlangıç–süre çizelgesi + antikoagülan aralığı ---------- */
  const OPI = {
    it: { eksen: 'Enjeksiyondan sonra geçen süre (karekök ölçek)', sat: [
      { ad: 'İntratekal morfin 0,1–0,3 mg', on: [0.75, 1], sur: [4, 6], renk: 'clin' },
      { ad: 'İntratekal morfin 0,1–0,25 mg + fentanil 12,5 mcg (ya da sufentanil 5 mcg)', adDar: ['İT morfin 0,1–0,25 mg + fentanil', '12,5 mcg (ya da sufentanil 5 mcg)'], on: [5 / 60, 5 / 60], sur: null, renk: 'ok' }
    ] },
    ep: { eksen: 'Enjeksiyondan sonra geçen süre (karekök ölçek)', sat: [
      { ad: 'Epidural morfin ≥7,5 mg (önerilmez)', ek: 'geç solunum depresyonu riski', on: [0.5, 1], sur: [12, 24], renk: 'crit' },
      { ad: 'Meperidin 50–100 mg', on: null, sur: [1, 3], renk: 'clin' },
      { ad: 'Fentanil 50–150 mcg / sufentanil 10–20 mcg', on: [5 / 60, 10 / 60], sur: [1, 2], renk: 'clin' },
      { ad: 'Morfin 2,5 mg + fentanil 25–50 mcg (sufentanil 7,5–10 mcg)', adDar: ['Morfin 2,5 mg + fentanil 25–50 mcg', '(ya da sufentanil 7,5–10 mcg)'], on: null, sur: [4, 5], renk: 'ok' }
    ] },
    ak: { eksen: 'Son subkütan heparin dozundan sonra geçen süre', sat: [
      { ad: 'Fraksiyone olmayan heparin (SC)', bekle: [4, 6] },
      { ad: 'Düşük molekül ağırlıklı heparin (DMAH)', bekle: [10, 12] }
    ] }
  };
  const TIK = [ [5 / 60, '5 dk'], [1, '1 sa'], [2, '2'], [4, '4'], [6, '6'], [12, '12'], [24, '24 sa'] ];
  VIZ.kl18b_opioid = (el) => SEKIL.sahne(el, {
    baslik: 'Spinal opioidlerin başlangıç ve etki süresi; heparin sonrası bekleme',
    vb: [640, 330], vbDar: [360, 386],
    secenek: { id: 'yol', ad: 'Rejim', liste: [ { d: 'it', ad: 'İntratekal' }, { d: 'ep', ad: 'Epidural' }, { d: 'ak', ad: 'Heparin sonrası blok' } ] },
    param: [ { id: 'dk', ad: 'Zaman imleci', min: 0, max: 1440, adim: 5, deger: 90, birim: 'dk' } ],
    ciz: (S, t, p) => {
      const d = S.dar, x0 = d ? 14 : 24, x1 = d ? 344 : 612, top = d ? 44 : 44, ay = d ? 318 : 266;
      const X = (h) => x0 + (x1 - x0) * Math.sqrt(Math.max(0, h) / 24);
      const veri = OPI[p.yol], n = veri.sat.length, rh = Math.min(d ? 82 : 64, (ay - top - 6) / n);
      let s = '';
      TIK.forEach(([v, l]) => {
        s += S.cizgi([ [X(v), top - 8], [X(v), ay] ], { renk: 'line', w: 1 });
        s += S.cizgi([ [X(v), ay], [X(v), ay + 5] ], { renk: 'muted', w: 1.4 });
        s += S.t(X(v), ay + 21, l, { a: 'middle', c: 'k' });
      });
      s += S.cizgi([ [x0, ay], [x1, ay] ], { renk: 'muted', w: 1.6 });
      s += S.t((x0 + x1) / 2, ay + 44, veri.eksen, { a: 'middle', c: 'k m' });
      veri.sat.forEach((r, i) => {
        const y = top + i * rh, ad = d && r.adDar ? r.adDar : [r.ad];
        s += S.t(x0, y + 12, ad, { c: 'k b', lh: 16 });
        if (r.ek) s += d ? S.t(x0, y + 12 + ad.length * 16, r.ek, { c: 'k', renk: 'crit' }) : S.t(x1, y + 12, r.ek + ' 12–24 sa', { a: 'end', c: 'k', renk: 'crit' });
        const by = y + 12 + (ad.length + (d && r.ek ? 1 : 0)) * 16 - 6, bh = d ? 18 : 16, m = by + bh / 2;
        if (r.bekle) {
          s += R(S, X(0), by, X(r.bekle[0]) - X(0), bh, { dolgu: 'crit-soft', renk: 'crit' });
          s += R(S, X(r.bekle[0]), by, X(r.bekle[1]) - X(r.bekle[0]), bh, { dolgu: 'warn-soft', renk: 'warn', kesik: true });
          s += R(S, X(r.bekle[1]), by, X(24) - X(r.bekle[1]), bh, { dolgu: 'ok-soft', renk: 'ok' });
          s += S.t((X(0) + X(r.bekle[0])) / 2, m + 5, 'bekle', { a: 'middle', c: 'k b' });
          s += S.t((X(r.bekle[1]) + X(24)) / 2, m + 5, 'blok yapılabilir', { a: 'middle', c: 'k b' });
          s += S.t((X(r.bekle[0]) + X(r.bekle[1])) / 2, by + bh + 16, `${r.bekle[0]}–${r.bekle[1]} sa`, { a: 'middle', c: 'k b', renk: 'warn' });
          return;
        }
        const bas = r.on ? r.on[1] : 0;
        if (r.on) {
          s += S.cizgi([ [X(0), m], [X(r.on[0]), m] ], { renk: 'muted', w: 1.6, kesik: true });
          if (r.on[1] > r.on[0]) s += R(S, X(r.on[0]), by + 3, X(r.on[1]) - X(r.on[0]), bh - 6, { dolgu: r.renk + '-soft', renk: r.renk, kesik: true });
        }
        if (r.sur) {
          s += R(S, X(bas), by, X(r.sur[0]) - X(bas), bh, { dolgu: r.renk, op: 0.82 });
          s += R(S, X(r.sur[0]), by, X(r.sur[1]) - X(r.sur[0]), bh, { dolgu: r.renk + '-soft', renk: r.renk, kesik: true });
        } else {
          s += S.ok([ [X(bas), m], [X(bas) + 54, m] ], { renk: r.renk, w: 4 });
          s += S.t(X(bas) + 62, m + 5, 'başlangıç 5 dk (süre verilmez)', { c: 'k m' });
        }
      });
      const h = p.dk / 60, cx = X(h);
      s += S.cizgi([ [cx, top - 10], [cx, ay] ], { renk: 'accent', w: 2.2 });
      s += P(S, S.d([ [cx - 6, ay + 1], [cx + 6, ay + 1], [cx, ay - 8] ]) + 'Z', { dolgu: 'accent', renk: 'accent', w: 1 });
      s += S.rozet(S.clamp(cx, x0 + 34, x1 - 34), top - 24, zaman(h), { dolgu: 'accent-soft', renk: 'accent' });
      return s;
    },
    metin: (p) => {
      const h = p.dk / 60, veri = OPI[p.yol];
      const dur = veri.sat.map((r) => {
        let z;
        if (r.bekle) z = h < r.bekle[0] ? 'blok yapılmaz' : h < r.bekle[1] ? 'sınır aralıkta' : 'blok yapılabilir';
        else if (r.on && h < r.on[0]) z = 'henüz etkisiz';
        else if (r.on && h < r.on[1]) z = 'başlıyor';
        else if (r.sur && h > r.sur[1]) z = 'etkisi geçti';
        else if (r.sur && h > r.sur[0]) z = 'bitmek üzere';
        else z = 'etkili';
        return `${r.ad.replace(/ \(.*\)$/, '')}: <b>${z}</b>`;
      }).join(' · ');
      if (p.yol === 'ak') return `${zaman(h)}: ${dur}. Nöroaksiyel blok SC fraksiyone olmayan heparinden sonra 4–6 saat, DMAH’dan sonra 10–12 saat içinde genellikle yapılmaz [[K7 s. 1612]].`;
      if (p.yol === 'it') return `${zaman(h)}: ${dur}. İntratekal morfin yavaş başlar (45–60 dk) ve 4–6 saat sürer; 12,5 mcg fentanil ya da 5 mcg sufentanil eklenince analjezi 5 dakikada başlar. Kateterden aralıklı meperidin 10–15 mg, fentanil 12,5–25 mcg ya da sufentanil 3–10 mcg da verilebilir [[K7 s. 1611]].`;
      return `${zaman(h)}: ${dur}. Epidural fentanil/sufentanil 5–10 dakikada başlar, 1–2 saat sürer; ≥7,5 mg morfin 30–60 dakikada başlar, 12–24 saat sürer ve geç solunum depresyonu riski aynı süre devam eder [[K7 s. 1611]].`;
    }
  });

  /* ---------- 3) epidural iğne yolu (resim) ---------- */
  VIZ.kl18b_epidural = (el) => SEKIL.cizim(el, {
    baslik: 'Lomber epidural iğne yolu ve anatomik katmanlar (sagittal kesit)',
    giris: 'Şematik çizim. Numaralı anatomik katmanlara veya epidural iğne bileşenlerine dokunarak direnç kaybı ve kateter kurallarını inceleyin [[K7 s. 1614–1616]].',
    gorunumler: [
      {
        ad: 'Sagittal kesit',
        resim: 'img/klinik/18b-epidural.webp',
        en: 1024,
        boy: 765, kirp: [145, 47, 724, 664],
        noktalar: [
          { x: 696, y: 240, ad: 'Cilt ve subkütan doku', metin: 'Orta hat L3–4 veya L4–5 girişi; gebede lomber epidural aralığın deriden ortalama derinliği 6 cm’dir [[K7 s. 1614]].' },
          { x: 660, y: 240, ad: 'Supraspinöz ligaman', metin: 'Çoğu klinisyen orta hat yaklaşımını, azınlık paramediyan yaklaşımı tercih eder [[K7 s. 1614]].' },
          { x: 600, y: 430, ad: 'İnterspinöz ligaman', metin: 'Spinoz çıkıntılar arasındaki lifli doku; iğne iki elle 2–3 mm adımlarla veya sürekli basınçla ilerletilir [[K7 s. 1614–1615]].' },
          { x: 522, y: 320, ad: 'Ligamentum flavum', metin: 'İğne ucu bu bağı geçip epidural aralığa girince direnç kaybı hissedilir [[K7 s. 1614–1615]].' },
          { x: 486, y: 468, ad: 'Epidural aralık', metin: 'Direnç kaybı için >2–3 mL hava enjeksiyonu yamalı blok ve baş ağrısı yapabilir [[K7 s. 1614]].' },
          { x: 512, y: 419, ad: 'Epidural iğne ucu', metin: 'Eğimli uç dura mater önünde durur; obstetride istem dışı ıslak ponksiyon oranı %0,25–%9’dur [[K7 s. 1613–1615]].' },
          { x: 493, y: 180, ad: 'Epidural kateter', metin: 'Çok delikli kateter 4–6 cm (tek delikli 3–5 cm) ilerletilir; <5 cm obezitede çıkabilir, aşırı uzunluk düğümlenme/ven riskini artırır [[K7 s. 1616]].' },
          { x: 465, y: 265, ad: 'Dura ve araknoid mater', metin: 'İstem dışı delinirse kateter sürekli spinal (%0,0625–%0,125 bupivakain + 2–3 mcg/mL fentanil, 1–3 mL/saat) olarak kullanılabilir veya seviye değiştirilir [[K7 s. 1615–1616]].' },
          { x: 415, y: 360, ad: 'Subaraknoid BOS ve kauda ekuina', metin: 'KSE’de uzun spinal iğne epidural iğnenin içinden bu aralığa ilerletilir [[K7 s. 1622–1623]].' },
          { x: 275, y: 350, ad: 'Vertebra korpusu ve disk', metin: 'Ultrason epidural aralığın derinliğini ve en iyi iğne açısını öngörmeye yardım eder; yararı en çok obezlerde belirgindir [[K7 s. 1614]].' }
        ]
      }
    ]
  });

  /* ---------- 4) Test dozu yanıtları + idame rejimleri ---------- */
  const TEST = {
    epi: { f: (m) => 1.5 * Math.sin(m * 3.1), renk: 'basic' },
    iv: { f: (m) => 26 * sm(0.3, 0.95, m) * (m < 1.4 ? 1 : Math.exp(-(m - 1.4) / 1.8)) + Math.sin(m * 3.1), renk: 'crit' },
    it: { f: (m) => 1.5 * Math.sin(m * 3.1 + 1), renk: 'basic' },
    kas: { f: (m) => 22 * Math.exp(-(((m - 1.7) / 0.5) ** 2)) + 1.2 * Math.sin(m * 3.1), renk: 'warn' }
  };
  VIZ.kl18b_aktivasyon = (el) => SEKIL.sahne(el, {
    baslik: 'Test dozuna kalp hızı ve blok yanıtı; idame rejimlerinin hacim–zaman eğrisi',
    vb: [640, 318], vbDar: [360, 360], hareket: true, sure: 9,
    secenek: { id: 'y', ad: 'Durum', liste: [
      { d: 'epi', ad: 'Doğru yer (epidural)' }, { d: 'iv', ad: 'Damar içi' }, { d: 'it', ad: 'İntratekal' },
      { d: 'kas', ad: 'Kasılmada verilirse' }, { d: 'idame', ad: 'İdame rejimleri' }
    ] },
    ciz: (S, t, p) => {
      const d = S.dar, x0 = d ? 46 : 64, x1 = d ? 346 : 616, u = Math.min(1, t / 7);
      let s = '';
      if (p.y === 'idame') {
        const y0 = 30, y1 = d ? 300 : 262;
        const X = (m) => x0 + (x1 - x0) * m / 120, Y = (v) => y1 - v / 50 * (y1 - y0);
        [0, 10, 20, 30, 40, 50].forEach((v) => { s += S.cizgi([ [x0, Y(v)], [x1, Y(v)] ], { renk: 'line', w: 1 }) + S.t(x0 - 6, Y(v) + 5, String(v), { a: 'end', c: 'k' }); });
        [0, 30, 60, 90, 120].forEach((m) => { s += S.t(X(m), y1 + 20, String(m), { a: 'middle', c: 'k' }); });
        s += S.t(x0, 18, 'Toplam verilen hacim (mL)', { c: 'k m' }) + S.t((x0 + x1) / 2, y1 + 42, 'Dakika', { a: 'middle', c: 'k m' });
        s += S.cizgi([ [x0, y1], [x1, y1] ], { renk: 'muted', w: 1.6 }) + S.cizgi([ [x0, y0], [x0, y1] ], { renk: 'muted', w: 1.6 });
        s += P(S, `M${X(0)} ${Y(0)} L${X(120)} ${Y(50)} L${X(120)} ${Y(30)} Z`, { dolgu: 'clin-soft', renk: 'clin', w: 1, kesik: true, op: 0.55 });
        s += P(S, `M${X(0)} ${Y(0)} L${X(120)} ${Y(30)} L${X(120)} ${Y(10)} Z`, { dolgu: 'basic-soft', renk: 'none', op: 0.6 });
        const mm = 120 * u;
        s += S.cizgi([ [X(0), Y(0)], [X(mm), Y(mm / 6)] ], { renk: 'basic', w: 3 });
        const pieb = [ [X(0), Y(0)] ];
        for (let k = 0; k <= 4; k++) {
          const m = k * 30; if (m > mm) break;
          pieb.push([X(m), Y(k * 6)], [X(m), Y((k + 1) * 6)]);
          pieb.push([X(Math.min(mm, m + 30)), Y((k + 1) * 6)]);
        }
        s += S.cizgi(pieb, { renk: 'accent', w: 3 });
        s += S.cizgi([ [X(mm), y0], [X(mm), y1] ], { renk: 'muted', w: 1, kesik: true });
        s += S.t(x1 - 4, Y(47), 'PCEA: 1 saatte en çok 15–25 mL', { a: 'end', c: 'k b', renk: 'clin' });
        s += S.t(x1 - 4, Y(3), d ? 'Sürekli 10 mL/sa (5–15)' : 'Sürekli infüzyon 10 mL/sa (5–15)', { a: 'end', c: 'k b', renk: 'basic' });
        s += S.t(X(30) + 6, Y(12) - 10, 'PIEB: 30 dk’da bir 6 mL', { c: 'k b', renk: 'accent' });
        return s;
      }
      const yA0 = 32, yA1 = d ? 196 : 170, yB0 = yA1 + 22, yB1 = d ? 300 : 262;
      const X = (m) => x0 + (x1 - x0) * m / 6, Y = (v) => yA1 - (v + 10) / 50 * (yA1 - yA0);
      const T = TEST[p.y], mm = 6 * u;
      s += S.t(x0, 18, 'Kalp hızı değişimi (atım/dk)', { c: 'k m' });
      s += R(S, x0, Y(30), x1 - x0, Y(20) - Y(30), { dolgu: 'warn-soft', op: 0.75, r: 0 });
      s += S.t(X(1.15), Y(30) - 5, '+20–30 (damar içi ölçütü)', { c: 'k', renk: 'warn' });
      [0, 10, 20, 30, 40].forEach((v) => { s += S.t(x0 - 6, Y(v) + 5, v ? '+' + v : '0', { a: 'end', c: 'k' }); });
      s += S.cizgi([ [x0, Y(0)], [x1, Y(0)] ], { renk: 'muted', w: 1, kesik: true });
      for (let m = 0; m <= 6; m++) s += S.t(X(m), yB1 + 20, m === 6 ? '6 dk' : String(m), { a: 'middle', c: 'k' });
      s += S.cizgi([ [x0, yA0], [x0, yB1], [x1, yB1] ], { renk: 'muted', w: 1.6 });
      s += S.cizgi([ [X(0.5), yA0], [X(0.5), yA1] ], { renk: 'muted', w: 1, kesik: true }) + S.cizgi([ [X(1), yA0], [X(1), yA1] ], { renk: 'muted', w: 1, kesik: true });
      s += S.t(X(0.75), yA0 + 14, '30–60 sn', { a: 'middle', c: 'k m' });
      s += S.cizgi([ [X(5), yA0], [X(5), yB1] ], { renk: 'accent', w: 1.6, kesik: true }) + S.t(X(5), yA0 + 14, '5. dk', { a: 'middle', c: 'k b', renk: 'accent' });
      const pts = []; for (let m = 0; m <= mm + 1e-6; m += 0.05) pts.push([X(m), Y(T.f(m))]);
      if (pts.length > 1) s += S.cizgi(pts, { renk: T.renk, w: 3 });
      s += S.daire(X(mm), Y(T.f(mm)), 5, { dolgu: T.renk, renk: 'paper' });
      // alt şerit
      s += R(S, X(0), yB0 + 2, X(0.25) - X(0), 12, { dolgu: 'warn', r: 2 });
      s += S.t(X(0.3) + 4, yB0 + 13, p.y === 'kas' ? '3 mL test dozu (kasılma sırasında)' : '3 mL test dozu (kasılmalar arası)', { c: 'k' });
      if (p.y === 'kas') {
        const k = []; for (let m = 0; m <= 6; m += 0.05) k.push([X(m), yB1 - 1 - 48 * Math.exp(-(((m - 1.7) / 0.55) ** 2))]);
        s += P(S, S.d(k) + `L${X(6)} ${yB1} L${X(0)} ${yB1} Z`, { dolgu: 'warn-soft', renk: 'warn', w: 1.4, op: 0.85 });
        s += S.t(X(1.7) + (d ? 30 : 36), yB1 - 30, 'Kasılma', { c: 'k b', renk: 'warn' });
      }
      if (p.y === 'it') {
        const bar = (y, a, b, ad) => R(S, X(a), y, X(b) - X(a), 12, { dolgu: 'clin-soft', renk: 'clin', kesik: true })
          + (mm > b ? R(S, X(b), y, X(Math.min(mm, 6)) - X(b), 12, { dolgu: 'clin', op: 0.85 }) : '')
          + S.t(x0 + 4, y + 11, ad, { c: 'k b' });
        if (mm > 2) s += bar(yB0 + 26, 2, 3, 'Duyu bloğu');
        if (mm > 3) s += bar(yB0 + 50, 3, 5, 'Motor blok');
      }
      if (p.y === 'iv' && mm > 0.6) s += S.t(x0 + 4, yB0 + 40, d ? ['SSS bulgusu sor: çınlama,', 'perioral uyuşma, metalik tat'] : 'SSS bulgusu sor: kulak çınlaması, baş dönmesi, perioral uyuşma, metalik tat', { c: 'k', renk: 'crit', lh: 16 });
      if (p.y === 'epi' && mm > 5) s += S.t(x0 + 4, yB0 + 40, d ? ['Bulgu yok → 5 + 5 mL yükleme,', '20–30 dk sık vital izlem'] : 'Bulgu yok → 5 + 5 mL yükleme (1–2 dk arayla), 20–30 dk sık vital izlem', { c: 'k b', renk: 'ok', lh: 16 });
      return s;
    },
    metin: (p) => ({
      epi: 'Kasılmalar arasında <code>3 mL %1,5 lidokain + 1:200 000 epinefrin</code> verilir. 5 dakikada damar içi ya da intratekal bulgu yoksa hasta sırtüstü ve sola uterus deplasmanındayken 10 mL karışım 5 mL’lik dozlarla, 1–2 dk arayla verilir (T10–L1); 20–30 dk sık vital bulgu ve pulse oksimetri izlenir [[K7 s. 1617–1618]].',
      iv: 'Damar içi yerleşimde <code>15–20 mcg</code> epinefrin, β-bloker almayan hastada 30–60 saniyede kalp hızını <code>20–30 atım/dk</code> artırır. Kateter yerleşimlerinin %5–15’i damar içidir; kalp hızı kasılmayla değiştiği için SSS bulguları da sorulur. Eğrinin dönüşü şematiktir [[K7 s. 1619]].',
      it: 'İntratekal yerleşimde (%0,5–2,5) duyu bloğu <code>2–3 dk</code>, motor blok <code>3–5 dk</code> içinde belirir. Uygun test dozları: lidokain 45–60 mg, bupivakain 7,5–10 mg, ropivakain 6–8 mg ya da kloroprokain 100 mg [[K7 s. 1619]].',
      kas: 'Ağrılı kasılma da kalp hızını artırır; doz kasılma sırasında verilirse yanıt damar içi enjeksiyonla karışır (yalancı pozitif). Bu yüzden test dozu kasılmalar arasında verilir. Eğriler şematiktir [[K7 s. 1617]] [[K7 s. 1619]].',
      idame: 'Sürekli infüzyon <code>10 mL/sa</code> ile başlar (5–15). PCEA: 5 mL bolus, 5–10 dk kilit, 0–12 mL/sa bazal, 1 saatte 15–25 mL sınır. PIEB: bazal olmadan 30 dk’da bir <code>6 mL %0,0625 bupivakain</code>; memnuniyeti artırabilir. İnfüzyonda analjezi kaybı damar içi göçü, yavaş artan motor blok dura erozyonunu düşündürür [[K7 s. 1618]].'
    })[p.y]
  });

  /* ---------- 5) Komplikasyonlar: hipotansiyon eğrisi, LAST algoritması, yüksek spinal, PDPH ---------- */
  const skb = (m) => 130 - 42 * sm(2, 9.5, m) + 34 * sm(8, 15, m);
  const SEVIYE = [ ['C3', 0], ['C5', 0.08], ['T1', 0.17], ['T4', 0.3], ['T6', 0.38], ['T10', 0.55], ['L1', 0.68], ['S1', 0.86], ['S5', 1] ];
  function yatak(S, x, y, w) {
    return R(S, x, y, w, 8, { dolgu: 'basic-soft', renk: 'basic', r: 3 })
      + S.cizgi([ [x + 6, y + 8], [x + 6, y + 26] ], { renk: 'muted', w: 2 }) + S.cizgi([ [x + w - 6, y + 8], [x + w - 6, y + 26] ], { renk: 'muted', w: 2 })
      + S.cizgi([ [x + 4, y], [x - w * 0.22, y - w * 0.22] ], { renk: 'crit', w: 3, kesik: true })
      + S.cizgi([ [x - w * 0.2 - 8, y - w * 0.2 - 8], [x - w * 0.2 + 8, y - w * 0.2 + 8] ], { renk: 'crit', w: 3 })
      + S.cizgi([ [x - w * 0.2 - 8, y - w * 0.2 + 8], [x - w * 0.2 + 8, y - w * 0.2 - 8] ], { renk: 'crit', w: 3 });
  }
  VIZ.kl18b_komplikasyon = (el) => SEKIL.sahne(el, {
    baslik: 'Nöroaksiyel doğum analjezisinde komplikasyonlar',
    vb: [640, 350], vbDar: [360, 500], hareket: true, sure: 11,
    secenek: { id: 'komp', ad: 'Komplikasyon', liste: [
      { d: 'hipo', ad: 'Hipotansiyon' }, { d: 'last', ad: 'Damar içi (LAST)' }, { d: 'yuksek', ad: 'Yüksek spinal' }, { d: 'pdph', ad: 'PDPH' }
    ] },
    ciz: (S, t, p) => {
      const d = S.dar, W = S.w;
      let s = '';
      if (p.komp === 'hipo') {
        const x0 = d ? 46 : 60, x1 = d ? 346 : 616, y0 = d ? 70 : 56, y1 = d ? 420 : 296, u = Math.min(1, t / 8);
        const X = (m) => x0 + (x1 - x0) * m / 30, Y = (v) => y1 - (v - 60) / 90 * (y1 - y0);
        s += S.t(x0, y0 - 16, 'Sistolik KB (mm Hg)', { c: 'k m' });
        [60, 80, 100, 120, 140].forEach((v) => { s += S.cizgi([ [x0, Y(v)], [x1, Y(v)] ], { renk: 'line', w: 1 }) + S.t(x0 - 6, Y(v) + 5, String(v), { a: 'end', c: 'k' }); });
        [0, 5, 10, 15, 20, 25, 30].forEach((m) => { s += S.t(X(m), y1 + 20, m === 30 ? '30 dk' : String(m), { a: 'middle', c: 'k' }); });
        s += R(S, x0, Y(104), x1 - x0, y1 - Y(104), { dolgu: 'crit-soft', op: 0.5, r: 0 });
        s += S.cizgi([ [x0, Y(104)], [x1, Y(104)] ], { renk: 'crit', w: 1.6, kesik: true }) + S.t(x1 - 4, Y(104) - 6, d ? '%80 × 130 = 104' : 'başlangıcın %80’i (130 → 104)', { a: 'end', c: 'k b', renk: 'crit' });
        s += S.cizgi([ [x0, Y(100)], [x1, Y(100)] ], { renk: 'muted', w: 1.4, kesik: true }) + S.t(x1 - 4, Y(100) + 18, '100 mm Hg', { a: 'end', c: 'k', renk: 'muted' });
        s += S.t(X(d ? 18 : 16), y1 - 12, 'Hipotansiyon bölgesi', { a: 'middle', c: 'k b', renk: 'crit' });
        s += S.cizgi([ [x0, y0], [x0, y1], [x1, y1] ], { renk: 'muted', w: 1.6 });
        s += S.ok([ [X(2), y1 - 30], [X(2), y1 - 4] ], { renk: 'clin', w: 2 }) + S.t(X(2) + 6, y1 - 34, 'Epidural doz', { c: 'k', renk: 'clin' });
        const mm = 30 * u, pts = [];
        for (let m = 0; m <= mm + 1e-6; m += 0.25) pts.push([X(m), Y(skb(m))]);
        if (pts.length > 1) s += S.cizgi(pts, { renk: 'basic', w: 3 });
        s += S.daire(X(mm), Y(skb(mm)), 5, { dolgu: 'basic', renk: 'paper' });
        if (mm > 7) {
          [7.5, 10.5].forEach((m) => { if (mm > m) s += S.ok([ [X(m), Y(skb(m)) - 34], [X(m), Y(skb(m)) - 8] ], { renk: 'ok', w: 2.4 }); });
          s += S.rozet(X(d ? 15 : 20), Y(145), 'Sola deplasman · O₂ · IV sıvı', { dolgu: 'ok-soft', renk: 'ok' });
          s += S.rozet(X(d ? 15 : 20), Y(136), 'IV fenilefrin 40–120 mcg', { dolgu: 'ok-soft', renk: 'ok' });
        }
        return s;
      }
      if (p.komp === 'last') {
        const kutu = (cx, y, w, h, sat, o = {}) => S.kutu(cx - w / 2, y, w, h, { renk: o.renk || 'line', dolgu: o.dolgu || 'paper', kesik: o.kesik, yazi: sat, yc: o.yc || 'k b', lh: 17 });
        const elmas = (cx, cy, hw, hh, sat, renk) => P(S, `M${cx} ${cy - hh} L${cx + hw} ${cy} L${cx} ${cy + hh} L${cx - hw} ${cy} Z`, { dolgu: renk + '-soft', renk, w: 1.8 }) + S.t(cx, cy + 5 - (sat.length - 1) * 8, sat, { a: 'middle', c: 'k b', lh: 16 });
        const L = d
          ? { c: 180, lx: 92, rx: 268, bw: 166, n0: [8, 66], d1: 110, b1: [148, 62], b2: [230, 62], d2: 344, am: [400, 40], on: [318, 100] }
          : { c: 320, lx: 150, rx: 490, bw: 220, n0: [8, 48], d1: 92, b1: [134, 46], b2: [200, 50], d2: 296, am: [278, 36], on: [268, 70] };
        s += kutu(L.c, L.n0[0], d ? 340 : 360, L.n0[1], d ? ['İntravasküler enjeksiyon şüphesi', 'çınlama · perioral uyuşma', 'metalik tat · baş dönmesi'] : ['İntravasküler enjeksiyon şüphesi', 'kulak çınlaması · baş dönmesi · perioral uyuşma · metalik tat'], { renk: 'crit', dolgu: 'crit-soft' });
        s += S.ok([ [L.c, L.n0[0] + L.n0[1]], [L.c, L.d1 - 26] ], { renk: 'muted' });
        s += elmas(L.c, L.d1, d ? 72 : 86, 26, ['Hangi ajan?'], 'accent');
        const hw = d ? 72 : 86;
        s += S.ok([ [L.c - hw, L.d1], [L.lx, L.d1], [L.lx, L.b1[0]] ], { renk: 'muted' }) + S.ok([ [L.c + hw, L.d1], [L.rx, L.d1], [L.rx, L.b1[0]] ], { renk: 'muted' });
        s += kutu(L.lx, L.b1[0], L.bw, L.b1[1], d ? ['Lidokain /', 'kloroprokain', '→ nöbet'] : ['Lidokain / kloroprokain', '→ genellikle nöbet'], { renk: 'basic', dolgu: 'basic-soft' });
        s += kutu(L.rx, L.b1[0], L.bw, L.b1[1], d ? ['Bupivakain', '→ nöbet + hızlı', 'KV kollaps'] : ['Bupivakain', '→ nöbet + hızlı KV kollaps'], { renk: 'crit', dolgu: 'crit-soft' });
        s += S.ok([ [L.lx, L.b1[0] + L.b1[1]], [L.lx, L.b2[0]] ], { renk: 'muted' }) + S.ok([ [L.rx, L.b1[0] + L.b1[1]], [L.rx, L.b2[0]] ], { renk: 'muted' });
        s += kutu(L.lx, L.b2[0], L.bw, L.b2[1], d ? ['Propofol 20–50 mg', 'hava yolu + O₂', '(entübasyon nadir)'] : ['Propofol 20–50 mg · hava yolu + O₂', 'süksinilkolin/entübasyon nadiren'], { renk: 'ok', dolgu: 'ok-soft' });
        s += kutu(L.rx, L.b2[0], L.bw, L.b2[1], d ? ['%20 Intralipid', '+ kademeli', 'epinefrin'] : ['Hemen %20 Intralipid', '+ kademeli epinefrin dozları'], { renk: 'ok', dolgu: 'ok-soft' });
        s += S.ok([ [L.rx, L.b2[0] + L.b2[1]], [L.rx, L.d2 - 26] ], { renk: 'muted' });
        s += elmas(L.rx, L.d2, d ? 80 : 92, 26, ['Ventriküler', 'aritmi?'], 'accent');
        if (d) {
          s += S.ok([ [L.rx, L.d2 + 26], [L.rx, L.am[0]] ], { renk: 'accent', w: 2 }) + S.t(L.rx + 8, L.d2 + 46, 'Evet', { c: 'k b', renk: 'accent' });
          s += kutu(L.rx, L.am[0], L.bw, L.am[1], ['Amiodaron'], { renk: 'accent', dolgu: 'accent-soft' });
          s += kutu(L.lx, L.on[0], L.bw, L.on[1], ['Önlem:', '≤5 mL’lik küçük', 'dozlar → erken', 'tanı'], { kesik: true, yc: 'k' });
        } else {
          s += S.ok([ [L.rx - 92, L.d2], [L.rx - 150, L.d2] ], { renk: 'accent', w: 2 }) + S.t(L.rx - 121, L.d2 - 8, 'Evet', { a: 'middle', c: 'k b', renk: 'accent' });
          s += kutu(L.rx - 210, L.am[0], 118, L.am[1], ['Amiodaron'], { renk: 'accent', dolgu: 'accent-soft' });
          s += kutu(L.lx - 30, L.on[0], 170, L.on[1], ['Önlem: ≤5 mL’lik', 'küçük, tekrarlı dozlar', '→ erken tanı'], { kesik: true, yc: 'k' });
        }
        return s;
      }
      if (p.komp === 'yuksek') {
        const lx = d ? 56 : 92, y0 = d ? 30 : 30, y1 = d ? 330 : 318, Yl = (f) => y0 + f * (y1 - y0);
        const seviye = S.lerp(0.55, 0, sm(0.5, 7, t)), ySev = Yl(seviye);
        s += R(S, lx - 10, y0 - 6, 20, y1 - y0 + 12, { dolgu: 'basic-soft', renk: 'basic', r: 10 });
        s += R(S, lx - 10, ySev, 20, y1 + 6 - ySev, { dolgu: 'clin', op: 0.55, r: 6 });
        SEVIYE.forEach(([ad, f]) => { s += S.cizgi([ [lx - 16, Yl(f)], [lx - 10, Yl(f)] ], { renk: 'muted', w: 1.4 }) + S.t(lx - 20, Yl(f) + 5, ad, { a: 'end', c: 'k' }); });
        s += S.cizgi([ [lx + 14, Yl(0)], [lx + 20, Yl(0)], [lx + 20, Yl(0.08)], [lx + 14, Yl(0.08)] ], { renk: 'crit', w: 1.6 });
        s += S.cizgi([ [lx + 14, Yl(0.17)], [lx + 20, Yl(0.17)], [lx + 20, Yl(0.64)], [lx + 14, Yl(0.64)] ], { renk: 'warn', w: 1.6 });
        if (!d) s += S.t(lx + 24, Yl(0.04) + 5, 'diyafram', { c: 'k', renk: 'crit' }) + S.t(lx + 24, Yl(0.25) + 5, 'interkostal', { c: 'k', renk: 'warn' });
        s += S.rozet(lx, ySev - 16, 'blok', { dolgu: 'clin-soft', renk: 'clin', w: 46 });
        const tx = d ? 150 : 250, olay = [
          { f: 0.55, sat: d ? ['Sırtüstü + sola deplasman', 'baş YÜKSELTİLMEZ'] : ['Sırtüstü + sola uterus deplasmanı', 'baş YÜKSELTİLMEZ (serebral kan akımı ↓)'], renk: 'clin' },
          { f: 0.3, sat: d ? ['Hipotansiyon: fenilefrin + sıvı', 'ağırsa epinefrin 10–50 mcg', 'ya da vazopressin 0,4–2,0 Ü'] : ['Hipotansiyon: fenilefrin + IV sıvı', 'ağırsa epinefrin 10–50 mcg ya da vazopressin 0,4–2,0 Ü'], renk: 'warn' },
          { f: 0.06, sat: d ? ['Diyafram + interkostal paralizi', '→ entübasyon, %100 O₂'] : ['Diyafram + interkostal paralizi', '→ entübasyon ve %100 O₂ ile ventilasyon'], renk: 'crit' }
        ];
        olay.forEach((o) => {
          const acik = seviye <= o.f + 0.001, y = Yl(o.f) + (d ? 4 : 0), ty = d ? y - 8 : y - 4;
          s += S.cizgi([ [lx + (d ? 26 : 106), Yl(o.f)], [tx - 8, ty + 1] ], { renk: o.renk, w: 1.4, kesik: true, soluk: !acik });
          s += `<g style="opacity:${acik ? 1 : 0.25}">${S.t(tx, ty + 5, o.sat, { c: 'k b', renk: o.renk, lh: 17 })}</g>`;
        });
        s += yatak(S, d ? 200 : 450, d ? 432 : 296, d ? 130 : 150);
        s += S.t(d ? 265 : 525, d ? 482 : 344, 'düz sırtüstü; baş yukarı ✗', { a: 'middle', c: 'k' });
        return s;
      }
      // PDPH: dural delikten BOS sızıntısı ve kan yaması
      const L = d ? { c0: 10, du: 150, e1: 196, f1: 218, l1: 350, top: 40, bot: 256, ny: 132 } : { c0: 20, du: 200, e1: 252, f1: 280, l1: 400, top: 40, bot: 316, ny: 168 };
      s += R(S, L.c0, L.top, L.du - L.c0, L.bot - L.top, { dolgu: 'basic-soft', r: 0 });
      for (let x = L.c0 + 16; x < L.du - 8; x += 20) s += S.cizgi([ [x, L.top + 4], [x + 3, L.bot - 4] ], { renk: 'basic', w: 1, soluk: true });
      s += R(S, L.du + 3, L.top, L.e1 - L.du - 3, L.bot - L.top, { dolgu: 'warn-soft', r: 0 });
      s += R(S, L.e1, L.top, L.f1 - L.e1, L.bot - L.top, { dolgu: 'accent-soft', renk: 'accent', r: 0, w: 1 });
      s += R(S, L.f1, L.top, L.l1 - L.f1, L.bot - L.top, { dolgu: 'paper', renk: 'line', r: 0, w: 1 });
      s += S.cizgi([ [L.du, L.top], [L.du, L.ny - 6] ], { renk: 'basic', w: 3.5 }) + S.cizgi([ [L.du, L.ny + 6], [L.du, L.bot] ], { renk: 'basic', w: 3.5 });
      s += S.t((L.c0 + L.du) / 2, L.top - 10, 'BOS', { a: 'middle', c: 'k b' }) + S.t(L.du, L.top - 26, 'Dura', { a: 'middle', c: 'k b' })
        + S.t((L.du + L.e1) / 2 + 4, L.top - 10, 'Epidural', { a: 'middle', c: 'k b' }) + S.t((L.f1 + L.l1) / 2 + 6, L.top - 10, 'Bağlar', { a: 'middle', c: 'k b' });
      const kapali = sm(6.2, 8.2, t), sizinti = t < 7.6;
      if (sizinti) {
        for (let k = 0; k < 5; k++) {
          const u = ((t * 0.45 + k / 5) % 1), yol = [ [L.du - 30, L.ny], [L.du + 6, L.ny], [(L.du + L.e1) / 2, L.ny + 20], [(L.du + L.e1) / 2 + 4, L.bot - 10] ];
          const q = S.boyunca(yol, u); s += C(S, q[0], q[1], 3.4, 'basic', 0.9);
        }
      }
      if (t > 5) {
        const ix = S.lerp(L.l1 + 20, (L.du + L.e1) / 2 + 10, sm(5, 6, t));
        s += S.cizgi([ [L.l1 + 16, L.ny - 26], [ix + 6, L.ny - 26] ], { renk: 'ink', w: 5 }) + S.cizgi([ [L.l1 + 16, L.ny - 26], [ix + 6, L.ny - 26] ], { renk: 'paper', w: 2 }) + R(S, L.l1 + 10, L.ny - 33, 14, 14, { dolgu: 'muted', r: 2 });
        if (kapali > 0) {
          const rx = 6 + ((L.e1 - L.du) / 2 - 8) * kapali, ry = 12 + 54 * kapali, cx = (L.du + L.e1) / 2 + 2;
          s += `<ellipse cx="${r1(cx)}" cy="${r1(L.ny - 8)}" rx="${r1(rx)}" ry="${r1(ry)}" style="fill:${S.renk('crit')};opacity:0.72"/>`;
          if (kapali > 0.6) s += S.rozet(d ? 250 : 330, L.ny + 84, 'Kan yaması 10–20 mL', { dolgu: 'crit-soft', renk: 'crit' });
        }
      }
      // İKB göstergesi
      const ikb = 1 - 0.7 * sm(0.3, 4.5, t) + 0.7 * sm(7.5, 10, t);
      const gx = d ? 74 : 520, gy = d ? 340 : 110, gr = d ? 46 : 58;
      s += P(S, `M${gx - gr} ${gy} A${gr} ${gr} 0 0 1 ${gx + gr} ${gy}`, { renk: 'line', w: 10 });
      s += P(S, `M${gx - gr} ${gy} A${gr} ${gr} 0 0 1 ${gx - gr * Math.cos(Math.PI * 0.3)} ${gy - gr * Math.sin(Math.PI * 0.3)}`, { renk: 'crit', w: 10, op: 0.55 });
      const a = Math.PI * (1 - ikb * 0.8 - 0.1);
      s += S.cizgi([ [gx, gy], [gx + (gr - 10) * Math.cos(a), gy - (gr - 10) * Math.sin(a)] ], { renk: 'ink', w: 3 }) + S.daire(gx, gy, 5, { dolgu: 'ink', renk: 'ink' });
      s += S.t(gx, gy + 24, 'İntrakraniyal basınç', { a: 'middle', c: 'k b' });
      const tx = d ? 136 : 452, ty = d ? 312 : 186;
      s += S.t(tx, ty, d ? ['BOS sızıntısı → İKB ↓', '→ kompansatuvar serebral', 'vazodilatasyon → baş ağrısı'] : ['BOS sızıntısı → İKB ↓', '→ kompansatuvar serebral', 'vazodilatasyon → baş ağrısı'], { c: 'k', lh: 17, renk: t < 7.6 ? 'ink' : 'muted' });
      // zaman şeridi
      const z0 = d ? 24 : 432, z1 = d ? 336 : 624, zy = d ? 440 : 300, Z = (f) => S.lerp(z0, z1, f);
      s += S.cizgi([ [z0, zy], [z1, zy] ], { renk: 'muted', w: 1.6 });
      [ [0, ['ponksiyon'], 'basic'], [0.45, ['24 sa: yama etkinliği ↑'], 'ok'], [1, ['1–6 hf:', 'subdural hematom'], 'crit'] ].forEach(([f, sat, r]) => {
        const ust = f > 0 && f < 1;
        s += S.daire(Z(f), zy, 5, { dolgu: r, renk: r }) + S.t(Z(f), ust ? zy - 12 : zy + 22, sat, { a: f === 0 ? 'start' : f === 1 ? 'end' : 'middle', c: 'k', renk: r, lh: 16 });
      });
      return s;
    },
    metin: (p, t) => {
      if (p.komp === 'hipo') return 'Hipotansiyon: başlangıç sistolik KB’de <code>&gt;%20</code> düşüş ya da <code>&lt;100 mm Hg</code> (örnek başlangıç 130 mm Hg; eğri şematik). Neden sempatik tonus kaybıdır; aortokaval bası ve dik/yarı dik pozisyon artırır. Tedavi: IV fenilefrin <code>40–120 mcg</code>, O₂, sola uterus deplasmanı, IV sıvı bolusu. Rutin ön yükleme önlemez; Trendelenburg tartışmalıdır [[K7 s. 1620]].';
      if (p.komp === 'last') return 'Küçük, tekrarlı dozlar damar içi enjeksiyonu felaketten önce yakalatır. Lidokain/kloroprokain genellikle nöbet yapar: propofol <code>20–50 mg</code>, açık hava yolu ve O₂. Bupivakain hızlı kardiyovasküler kollaps yapabilir; asidoz ve hipoksi resüsitasyonu zorlaştırır: hemen <code>%20 Intralipid</code> + kademeli epinefrin; ventriküler aritmide amiodaron [[K7 s. 1620]]. Damar içi şüphesi bulguları (kulak çınlaması, baş dönmesi, perioral uyuşma, metalik tat) [[K7 s. 1619]].';
      if (p.komp === 'yuksek') return 'İstem dışı intratekal enjeksiyonda ilacı geri aspire etmek genellikle başarısızdır. Hasta sırtüstü ve sola uterus deplasmanında yatırılır, baş kaldırılmaz. Hipotansiyon fenilefrin ve sıvıyla, ağırsa epinefrin <code>10–50 mcg</code> ya da vazopressin <code>0,4–2,0 Ü</code> ile tedavi edilir; diyafram ve interkostal paralizide entübasyon ve %100 O₂ gerekir. Gecikmiş, yamalı ya da tek taraflı çok yüksek blok subdural enjeksiyonu düşündürür ve aynı yönetilir [[K7 s. 1621]].';
      return t < 5
        ? 'Büyük epidural iğneyle dura delinince BOS sızar; İKB düşer ve kompansatuvar serebral vazodilatasyon baş ağrısı yapar. Kafein yoksunluğu ve migren başı ağrıları da az rastlanır değildir. Hafif ağrıda yatak istirahati, hidrasyon, oral analjezik ve kafein sodyum benzoat (<code>500 mg / 1000 mL</code>, 200 mL/sa) denenir [[K7 s. 1621]].'
        : 'Orta–şiddetli PDPH’de <code>10–20 mL</code> epidural kan yaması gerekir. Hastaların %25–50’si yamaya gerek duymadığından profilaktik yama önerilmez; 24 saat ertelemek etkinliği artırır. Dura ponksiyonundan 1–6 hafta sonra nadiren intrakraniyal subdural hematom gelişebilir [[K7 s. 1621]].';
    }
  });

  /* ---------- 6) KSE / DPE iğne içinden iğne ve hiperbarik eyer bloğu ---------- */
  VIZ.kl18b_kse = (el) => SEKIL.sahne(el, {
    baslik: 'İğne içinden iğne KSE, DPE ve hiperbarik eyer bloğu (sagittal şema)',
    vb: [640, 300], vbDar: [360, 420], hareket: true, sure: 12,
    secenek: { id: 'mod', ad: 'Teknik', liste: [ { d: 'kse', ad: 'KSE' }, { d: 'dpe', ad: 'DPE' }, { d: 'eyer', ad: 'Eyer bloğu' } ] },
    ciz: (S, t, p) => {
      const d = S.dar, W = S.w;
      const L = d
        ? { c0: 20, du: 170, e1: 206, f1: 226, l1: 330, s1: 344, top: 72, bot: 372, ny: 214 }
        : { c0: 40, du: 320, e1: 372, f1: 400, l1: 590, s1: 610, top: 54, bot: 262, ny: 150 };
      const em = (L.du + L.e1) / 2 + 4, g = 5;
      let s = '';
      s += R(S, 0, L.top, L.c0, L.bot - L.top, { dolgu: 'line', op: 0.6, r: 0 });
      s += R(S, L.c0, L.top, L.du - L.c0, L.bot - L.top, { dolgu: 'basic-soft', r: 0 });
      for (let x = L.c0 + 14; x < L.du - 8; x += 22) s += S.cizgi([ [x, L.top + 4], [x + 4, L.bot - 4] ], { renk: 'basic', w: 1, soluk: true });
      s += R(S, L.du + 3, L.top, L.e1 - L.du - 3, L.bot - L.top, { dolgu: 'warn-soft', r: 0 });
      s += R(S, L.e1, L.top, L.f1 - L.e1, L.bot - L.top, { dolgu: 'accent-soft', renk: 'accent', r: 0, w: 1 });
      s += R(S, L.f1, L.top, L.l1 - L.f1, L.bot - L.top, { dolgu: 'paper', renk: 'line', r: 0, w: 1 });
      for (let y = L.top + 12; y < L.bot; y += 18) s += S.cizgi([ [L.f1 + 6, y], [L.l1 - 6, y + 10] ], { renk: 'muted', w: 1, soluk: true });
      s += R(S, L.l1, L.top, L.s1 - L.l1, L.bot - L.top, { dolgu: 'crit-soft', r: 0 });
      // etiketler
      const et = d
        ? [ ['BOS', (L.c0 + L.du) / 2, 20, 'middle'], ['Epidural', em, 20, 'middle'], ['Cilt', 356, 20, 'end'], ['Dura', L.du - 2, 42, 'end'], ['Flavum', L.e1 + 2, 42, 'start'], ['İnterspinöz bağ', (L.f1 + L.l1) / 2 + 4, 64 - 2, 'middle'] ]
        : [ ['BOS', (L.c0 + L.du) / 2, 22, 'middle'], ['Epidural', em, 22, 'middle'], ['İnterspinöz bağ', (L.f1 + L.l1) / 2, 22, 'middle'], ['Dura', L.du - 2, 42, 'end'], ['Flavum', L.e1 + 2, 42, 'start'], ['Cilt', (L.l1 + L.s1) / 2, 42, 'middle'] ];
      et.forEach(([a, x, y, an]) => { s += S.t(x, y, a, { a: an, c: 'k b' }); });
      s += S.t(L.c0 + 6, L.top + 18, '↑ kraniyal', { c: 'k m' }) + S.t(L.c0 + 6, L.bot - 8, '↓ kaudal', { c: 'k m' });
      const delik = p.mod === 'eyer' ? t > 1.6 : t > 2.9;
      if (delik) s += S.cizgi([ [L.du, L.top], [L.du, L.ny - 5] ], { renk: 'basic', w: 3.5 }) + S.cizgi([ [L.du, L.ny + 5], [L.du, L.bot] ], { renk: 'basic', w: 3.5 });
      else s += S.cizgi([ [L.du, L.top], [L.du, L.bot] ], { renk: 'basic', w: 3.5 });
      const hub = L.s1 + 2;
      const sxHedef = L.du - (d ? 56 : 80);
      const pencil = (xs, renk) => P(S, S.d([ [xs, L.ny], [xs + 7, L.ny - 2.2], [xs + 7, L.ny + 2.2] ]) + 'Z', { dolgu: renk, renk, w: 1 });
      const cap = d ? 90 : 72;
      if (p.mod === 'eyer') {
        const xs = S.lerp(L.l1 - 10, sxHedef, sm(0, 2.2, t)) + S.lerp(0, L.l1 - sxHedef + 40, sm(6.5, 7.5, t));
        if (t < 7.6) s += S.cizgi([ [xs + 6, L.ny], [W, L.ny] ], { renk: 'ink', w: 2.4 }) + pencil(xs, 'ink');
        if (t > 2.4) {
          for (let k = 0; k < 18; k++) {
            const a = sozde(k), b = sozde(k + 40), cok = sm(3 + a * 0.6, 6.5 + b, t);
            const x = sxHedef + 6 + (a - 0.5) * 26 * (0.4 + cok * 1.6), y = S.lerp(L.ny + (b - 0.5) * 16, L.bot - 10 - b * 30, cok);
            s += C(S, x, y, 3.6, 'clin', 0.85);
          }
          s += S.rozet(sxHedef + (d ? 0 : 6), L.ny - 34, 'hiperbarik', { dolgu: 'clin-soft', renk: 'clin' });
        }
        if (t > 7) {
          const ilerle = sm(7, 11, t), cx = d ? 278 : 495, cy = L.ny + (d ? 70 : 54), rr = 24, cev = 2 * Math.PI * rr;
          s += `<circle cx="${cx}" cy="${cy}" r="${rr}" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:6"/>`;
          s += `<circle cx="${cx}" cy="${cy}" r="${rr}" transform="rotate(-90 ${cx} ${cy})" style="fill:none;stroke:${S.renk('accent')};stroke-width:6;stroke-dasharray:${r1(cev * ilerle)} ${r1(cev)}"/>`;
          s += S.t(cx, cy + 5, '3 dk', { a: 'middle', c: 'k b' });
          if (t > 11) s += S.rozet(cx, cy + 44, 'litotomi + sola deplasman', { dolgu: 'ok-soft', renk: 'ok' });
        }
        return s;
      }
      // KSE / DPE
      const xt = S.lerp((L.f1 + L.l1) / 2, em, sm(0, 2, t));
      const cik = sm(9.6, 11.4, t), dx = cik * (d ? 50 : 70), op = 1 - sm(10.2, 11.6, t);
      let xs = xt;
      if (t > 2) xs = S.lerp(xt, sxHedef, sm(2, 3.5, t));
      if (t > 6) xs = S.lerp(sxHedef, xt + 2, sm(6, 7.2, t));
      // kateter
      if (t > 7.4) {
        const cl = cap * sm(7.4, 9.4, t), bx = em - 2;
        let yol = `M${bx} ${L.ny - g} Q${bx - 2} ${L.ny - g - 14} ${bx - 3} ${L.ny - g - Math.min(cl, 22)}`;
        if (cl > 22) yol += ` L${bx - 4} ${L.ny - g - cl}`;
        s += P(S, yol, { renk: 'accent', w: 3.2 });
        if (cik > 0) s += S.cizgi([ [bx, L.ny - g], [bx + 4, L.ny - 1], [W, L.ny - 1] ], { renk: 'accent', w: 3.2 });
        if (cl > 40) s += S.t(bx - 12, L.ny - g - cl / 2, d ? ['4–6', 'cm'] : '4–6 cm', { a: 'end', c: 'k b', renk: 'accent' });
      }
      if (t > 2 && t < 7.3) s += S.cizgi([ [xs + 6, L.ny], [W, L.ny] ], { renk: 'basic', w: 2.2 }) + pencil(xs, 'basic');
      const X = xt + dx;
      s += `<g style="opacity:${r1(op)}">`
        + P(S, `M${X + 9} ${L.ny - g} L${hub} ${L.ny - g} L${hub} ${L.ny + g} L${X + 6} ${L.ny + g} Q${X} ${L.ny + g} ${X} ${L.ny - g - 3} Z`, { dolgu: 'paper', renk: 'ink', w: 1.5 })
        + R(S, hub, L.ny - 11, W - hub, 22, { dolgu: 'muted', r: 3, op: 0.7 }) + '</g>';
      if (t > 1.2 && t < 2.6) s += S.rozet(em + (d ? 30 : 40), L.ny + 34, 'direnç kaybı', { dolgu: 'accent-soft', renk: 'accent' });
      if (t > 3.5 && t < 6.6) {
        if (p.mod === 'kse') {
          for (let k = 0; k < 16; k++) {
            const a = sozde(k) * Math.PI * 2, rr = 6 + sozde(k + 9) * 34 * sm(3.5, 5.5, t);
            s += C(S, sxHedef + Math.cos(a) * rr, L.ny + Math.sin(a) * rr * 1.3, 3.4, 'clin', 0.85);
          }
          s += S.rozet(sxHedef, L.ny + (d ? 70 : 64), 'LA + opioid', { dolgu: 'clin-soft', renk: 'clin' });
        } else s += S.rozet(sxHedef, L.ny + (d ? 70 : 64), 'yalnız delik, ilaç yok', { dolgu: 'paper', renk: 'muted' });
      }
      if (t > 7.2 && t < 9.6) s += S.rozet(L.du - (d ? 34 : 50), L.ny + 40, d ? 'delik ≤25G' : 'dural delik (≤25G)', { dolgu: 'basic-soft', renk: 'basic' });
      return s;
    },
    metin: (p, t) => {
      if (p.mod === 'eyer') {
        if (t < 2.4) return 'Eyer bloğu doğumdan hemen önce yapılan spinal anestezidir; PDPH’yi azaltmak için <code>22G</code> ya da daha ince kalem uçlu iğne (Whitacre, Sprotte, Gertie Marx) kullanılır [[K7 s. 1623]].';
        if (t < 7) return 'Hiperbarik tetrakain <code>3–4 mg</code>, bupivakain <code>2,5–5 mg</code> ya da lidokain <code>20–40 mg</code> derin perineal anestezi verir; fentanil 12,5–25 mcg ya da sufentanil 5–7,5 mcg bloğu güçlendirir. Biraz daha yüksek dozla T10 düzeyi alınır. Şemada hasta dik kabul edilmiştir; ağır çözelti aşağı iner [[K7 s. 1623]].';
        return 'Hiperbarik enjeksiyondan <code>3 dakika</code> sonra hasta sola uterus deplasmanıyla litotomi pozisyonuna alınır [[K7 s. 1623]].';
      }
      if (t < 2) return 'Önce epidural (Tuohy) iğne direnç kaybıyla epidural aralığa yerleştirilir. Tanımada serum fizyolojik kullanılırsa BOS ile karıştırılabilir [[K7 s. 1622]].';
      if (t < 3.5) return 'Uzun, <code>24–27G</code> kalem uçlu spinal iğne epidural iğnenin içinden subaraknoid aralığa ilerletilir; ince kalem uç PDPH sıklığını azaltır. Çoğu klinisyen bu iğne içinden iğne tekniğini aynı aralıkta uygular [[K7 s. 1622–1623]].';
      if (t < 6.2) return p.mod === 'kse'
        ? 'KSE: koruyucusuz bupivakain <code>2,5 mg</code> ya da ropivakain <code>3–4 mg</code> + fentanil <code>10–12,5 mcg</code> ya da sufentanil <code>5 mcg</code> intratekal verilir; analjezi hemen başlar, eylemin erken ilerleyişini az etkiler [[K7 s. 1622]].'
        : 'DPE: dura spinal iğneyle delinir ama intratekal ilaç verilmez; daha az yan etkiyle analjezi kalitesini artırabilir [[K7 s. 1622]].';
      if (t < 7.4) return 'Spinal iğne çekilir. <code>25G</code> ya da daha ince iğnede kateterin bu dural delikten geçme riski ihmal edilebilir [[K7 s. 1623]].';
      if (t < 9.6) return 'Kateter epidural iğneden epidural aralığa ilerletilir (çok delikli kateterde 4–6 cm) [[K7 s. 1616]] [[K7 s. 1623]].';
      return 'Epidural iğne çekilir. Kateter kullanmadan önce dikkatle aspire edilir ve ilaç yavaş, küçük dozlarla titre edilir: dural delik epidural ilacın intratekal aralığa geçişini artırabilir [[K7 s. 1623]].';
    }
  });

  VIZ.kl18b_kse_set = (el) => SEKIL.cizim(el, {
    baslik: 'İğne içinden iğne KSE seti ve çok delikli yay uçlu kateter',
    giris: '17G Tuohy epidural iğnesi, içinden çıkan ince kalem uçlu 25G spinal iğne ve çok delikli kateterin parçalarını inceleyin. [[K7 s. 1616]] [[K7 s. 1622–1623]]',
    gorunumler: [{
      ad: 'KSE seti teknik görünümü', resim: 'img/klinik/18b-kse-igne.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 480, y: 290, ad: 'Tuohy gövdesi (17G)', metin: 'İğne içinden iğne tekniğinde epidural iğne önce epidural aralığa yerleştirilir; uzun spinal iğne bunun içinden geçirilir. [[K7 s. 1622–1623]]' },
        { x: 246, y: 250, ad: 'Huber eğimli uç (kraniyale açık)', metin: 'Spinal iğne Tuohy’nin ucundan çıkarak subaraknoid aralığa ilerler; sonra kateter aynı epidural iğneden geçirilir. [[K7 s. 1622–1623]]' },
        { x: 840, y: 290, ad: 'Tuohy ve koaksiyel spinal iğne göbeği', metin: 'İntratekal enjeksiyon ve spinal iğnenin çekilmesinden sonra kateter yerleştirilir, epidural iğne geri çekilir. [[K7 s. 1623]]' },
        { x: 150, y: 296, ad: 'İnce spinal iğne gövdesi (24–27G)', metin: 'KSE ve DPE’de PDPH sıklığını en aza indirmek için 24–27G kalem uçlu iğne kullanılır; ≤25G iğnede kateterin dural delikten ilerleme riski ihmal edilebilir. [[K7 s. 1622–1623]]' },
        { x: 734, y: 130, ad: 'Kalem uç ve yan delik (büyütme)', metin: 'Kalem uçlu (Whitacre, Sprotte, Gertie Marx) iğne PDPH sıklığını azaltmak için seçilir. [[K7 s. 1622]]' },
        { x: 264, y: 409, ad: 'Çok delikli kateter yan delikleri', metin: 'Çok delikli kateter tek taraflı bloğu ve yanlış negatif aspirasyonu azaltır; epidural aralıkta 4–6 cm ilerletmek yeterli duyu düzeyi için en uygunudur (tek delikli: 3–5 cm). [[K7 s. 1616]]' },
        { x: 104, y: 444, ad: 'Yay / spiral uç', metin: 'Spiral ya da yaylı uç, özellikle stile kullanılmadığında parestezi sıklığını ve şiddetini azaltır; spiral telli kateterler bükülmeye çok dirençlidir. [[K7 s. 1616]]' }
      ]
    }]
  });

  VIZ.kl18b_lor = (el) => SEKIL.cizim(el, {
    baslik: 'Direnç kaybı (LOR) tekniğinde tek elle sürekli ve iki elle aralıklı ilerletme',
    giris: 'Oturur fleksiyondaki hastada sürekli serum basıncıyla tek iğne ilerletmeyi (sol) ve Weiss kanatlı iki elle tekniği (sağ) inceleyin. [[K7 s. 1613–1615]]',
    gorunumler: [{
      ad: 'İki LOR tekniği karşılaştırması', resim: 'img/klinik/18b-lor-teknik.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 244, y: 416, ad: 'L3–4 orta hat giriş yeri', metin: 'Çoğu hekim orta hat yaklaşımını savunur, azınlık paramedian yolu seçer; kateteri L3–4 ya da L4–5 aralığına yerleştirmek T10–S5 blok için genellikle en uygundur. [[K7 s. 1614]]' },
        { x: 176, y: 316, ad: 'Sırta dayanan sol el', metin: 'Çoğu anestezist epidural iğneyi, hastanın sırtına dayalı sol elle ilerletir (Şekil 41–1A). [[K7 s. 1614–1615]]' },
        { x: 200, y: 391, ad: 'Tuohy iğne göbeği', metin: 'Epidural iğne sol elle ilerletilir; epidural aralığın ortalama derinliği obstetrik hastada cilden yaklaşık 6 cm’dir. [[K7 s. 1614]]' },
        { x: 151, y: 403, ad: 'Serum + hava kabarcıklı cam LOR enjektörü', metin: 'Steril serumla dolu cam enjektöre sıkıştırılabilir bir hava kabarcığı eklenir; piston oynatılarak serbestçe hareket ettiği, cidara yapışmadığı doğrulanır. [[K7 s. 1614–1615]]' },
        { x: 101, y: 395, ad: 'Sürekli basılan piston', metin: 'Sürekli basınç tekniğinde iğne ilerletilirken cam enjektörün pistonuna kesintisiz basınç uygulanır. [[K7 s. 1614–1615]]' },
        { x: 736, y: 384, ad: 'Weiss kanatları (sağ panel)', metin: 'İki elle aralıklı teknikte Weiss iğnesinin kanatlarından tutularak iğne her seferinde birkaç mm (2–3 mm) ilerletilir; ilerlerken dokunsal geri bildirimle direnç sürekli değerlendirilir. [[K7 s. 1614–1615]]' },
        { x: 644, y: 402, ad: 'Hava dolu LOR enjektörü', metin: 'İlerletmeler arasında hava dolu enjektörün pistonuna aralıklı basılarak uç direnci sınanır. Hava kullanılırsa miktar sınırlanır: >2–3 mL hava yamalı ya da tek taraflı analjezi ve baş ağrısıyla ilişkilidir. [[K7 s. 1614–1615]]' },
        { x: 830, y: 215, ad: 'Oturur pozisyon / fleksiyon', metin: 'Oturur pozisyon orta hattı ve omurgayı belirlemeyi çoğu kez kolaylaştırır, özellikle obezlerde; ikinci evrede sakral yayılımı artırabilir. [[K7 s. 1613]]' }
      ]
    }]
  });
})();
