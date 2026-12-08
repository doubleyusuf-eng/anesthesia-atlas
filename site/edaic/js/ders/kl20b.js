(function () {
  'use strict';
  const VIZ = window.VIZ;
  const mid = {a:'middle', c:'b'};
  const midK = {a:'middle', c:'k'};
  // Dolgulu/çizgili serbest yol (renkler kit adlarıyla).
  const P = (S, d, dolgu, cizgi, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  // Düğüm noktaları arasında yumuşak (kosinüs) geçişli eğri.
  function yumusak(dugum, n = 14) {
    const out = [];
    for (let i = 0; i < dugum.length - 1; i++) {
      const [x0, y0] = dugum[i], [x1, y1] = dugum[i + 1];
      for (let k = 0; k < n; k++) { const u = k / n, e = (1 - Math.cos(Math.PI * u)) / 2; out.push([x0 + (x1 - x0) * u, y0 + (y1 - y0) * e]); }
    }
    out.push(dugum[dugum.length - 1]);
    return out;
  }
  // Üst ve alt eğri arasındaki alan.
  const alan = (S, ust, alt, dolgu, cizgi, op = 1) =>
    P(S, S.d(ust.concat(alt.slice().reverse())) + 'Z', dolgu, cizgi, 1.4, `;opacity:${op}`);

  /* ---------- 1) Biliş zaman noktaları: bildirilen oranlar + başlangıç ölçümünün önemi ---------- */
  VIZ.kl20b_zaman = el => SEKIL.sahne(el, {baslik:'Ameliyat çevresinde biliş: oranlar ve başlangıç ölçümü',
    vb:[640,340], vbDar:[360,382], hareket:true, sure:8,
    secenek:{id:'g', ad:'Görünüm', liste:[{d:'oran',ad:'Bildirilen oranlar'},{d:'normal',ad:'Başlangıcı normal hasta'},{d:'bozuk',ad:'Başlangıcı bozuk hasta'}]},
    ciz(S, t, p) {
      const d = S.dar, L = d ? 50 : 72, R = S.w - (d ? 12 : 22), T = 34, B = d ? 292 : 250;
      const xs = [0.14, 0.5, 0.86].map(u => L + (R - L) * u);
      const zad = d ? ['Önce', '1. hafta', '3. ay'] : ['Ameliyat öncesi', 'İlk hafta', 'Üç aya kadar'];
      let s = `<path d="M${L} ${T-6}V${B}H${R}" class="sk-eksen"/>`;
      xs.forEach((x, i) => { s += S.t(x, B + 22, zad[i], mid); });
      if (p.g === 'oran') {
        const Y = v => B - (B - T) * v / 40, bw = d ? 56 : 84, g = Math.min(1, t / 1.4);
        [0, 10, 20, 30, 40].forEach(v => { s += `<line x1="${L}" x2="${R}" y1="${Y(v)}" y2="${Y(v)}" class="sk-izgara"/>` + S.t(L - 8, Y(v) + 5, '%' + v, {a:'end', c:'k m'}); });
        const bar = [
          {v:20, renk:'basic', yazi:'%20', grup:d ? ['Elektif','artroplasti'] : ['Elektif total eklem','artroplastisi']},
          {v:30, renk:'accent', yazi:'≤ %30', grup:d ? ['Yaşlı','cerrahi hastası'] : ['Ameliyat geçiren','yaşlı hastalar']},
          {v:10, v2:15, renk:'clin', yazi:'%10–15', grup:d ? ['> 60 yaş,','majör cerrahi'] : ['> 60 yaş,','majör cerrahi']}
        ];
        bar.forEach((b, i) => {
          const x = xs[i] - bw / 2, h = (B - Y(b.v)) * g;
          s += S.kutu(x, B - h, bw, h, {dolgu:b.renk + '-soft', renk:b.renk, r:4, w:2});
          if (b.v2) { const h2 = (Y(b.v) - Y(b.v2)) * g; s += S.kutu(x, B - h - h2, bw, h2, {dolgu:'paper', renk:b.renk, r:4, kesik:true}); }
          s += S.t(xs[i], Y(b.v2 || b.v) - 9, b.yazi, {a:'middle', c:'b', renk:b.renk});
          s += S.t(xs[i], B + (d ? 44 : 42), b.grup, {a:'middle', c:'k m', lh:d ? 17 : 15});
        });
        s += S.t(L + 4, T - 14, d ? 'Bozukluk saptanan hasta (%)' : 'Bilişsel bozukluk saptanan hasta oranı (%)', {c:'k m'});
        return s;
      }
      // Tek hasta izi (şematik test puanı).
      const Y = v => B - (B - T) * v / 100, xc = L + (R - L) * 0.3, esik = 60;
      s += `<rect x="${L}" y="${Y(esik)}" width="${R - L}" height="${B - Y(esik)}" style="fill:${S.renk('crit-soft')};opacity:.45"/>`;
      s += S.cizgi([ [L, Y(esik)], [R, Y(esik)] ], {renk:'crit', w:1.6, kesik:true}) + S.t(R - 4, Y(esik) + 18, 'Bozukluk eşiği', {a:'end', c:'k', renk:'crit'});
      s += S.cizgi([ [xc, T - 4], [xc, B] ], {renk:'muted', w:1.4, kesik:true}) + S.t(xc + 6, T + 8, 'Cerrahi', {c:'k b', renk:'muted'});
      s += S.t(L + 4, T - 14, 'Nörodavranışsal test puanı (şematik)', {c:'k m'});
      const iz = {
        normal: yumusak([ [L, 82], [xs[0], 82], [xc, 82], [xc + 18, 50], [xs[1], 53], [xs[2], 76], [R, 78] ].map(([x, v]) => [x, Y(v)])),
        bozuk: yumusak([ [L, 55], [xs[0], 55], [xc, 55], [xc + 18, 48], [xs[1], 52], [xs[2], 53], [R, 53] ].map(([x, v]) => [x, Y(v)]))
      };
      const diger = p.g === 'normal' ? 'bozuk' : 'normal';
      s += S.cizgi(iz[diger], {renk:'muted', w:2, soluk:true});
      s += S.cizgi(iz[p.g], {renk:p.g === 'normal' ? 'basic' : 'clin', w:3.5});
      const v0 = p.g === 'normal' ? 82 : 55, v1 = p.g === 'normal' ? 53 : 52;
      s += S.daire(xs[0], Y(v0), 7, {dolgu:'paper', renk:'ink', w:2.4});
      s += S.daire(xs[1], Y(v1), 7, {dolgu:'crit', renk:'paper', w:2});
      s += S.ok([ [xs[1] + 18, Y(v0)], [xs[1] + 18, Y(v1) - 6] ], {renk:'ink', w:2});
      s += S.cizgi([ [xs[0] + 9, Y(v0)], [xs[1] + 18, Y(v0)] ], {renk:'ink', w:1, kesik:true});
      s += S.t(xs[1] + 26, (Y(v0) + Y(v1)) / 2 + 5, p.g === 'normal' ? (d ? 'Yeni kayıp' : 'Yeni kayıp: büyük düşüş') : (d ? 'Küçük fark' : 'Fark küçük: kayıp eskiden var'), {c:'k b'});
      s += S.t(xs[0], Y(v0) - 14, d ? 'Başlangıç' : 'Başlangıç ölçümü', {a:'middle', c:'k b'});
      const q = S.boyunca(iz[p.g], (t % 8) / 8);
      s += S.daire(q[0], q[1], 5.5, {dolgu:'accent', renk:'paper', w:2});
      return s;
    },
    metin:p => p.g === 'oran'
      ? 'Üç sütun üç ayrı hasta grubundandır: elektif total eklem artroplastisine gelenlerin %20’sinde başlangıçta bozukluk vardı, ameliyat geçiren yaşlıların %30’una kadarında ilk hafta testi anormaldir, majör cerrahi geçiren 60 yaş üstü hastaların %10–15’inde üç aya kadar POCD gösterilmiştir. [[K7 s. 1741]] [[K7 s. 1744]]'
      : p.g === 'normal'
        ? 'Başlangıçta eşiğin üzerinde olan hastada ilk haftadaki düşük test yeni bir kaybı gösterir. Bazı hastalarda kayıp uzun sürebilir ya da kalıcı olabilir. [[K7 s. 1741]] [[K7 s. 1744]]'
        : 'Başlangıçta zaten eşiğin altında olan hastada ilk hafta testi neredeyse aynı çıkar. Başlangıç ölçümü yoksa bu sonuç ameliyat öncesinden var olan bir bozukluğu yansıtabilir. [[K7 s. 1741]]'
  });

  /* ---------- 2) Deliryum: yatkınlık zemini + perioperatif tetikleyiciler (şematik eşik modeli) ---------- */
  VIZ.kl20b_risk = el => SEKIL.sahne(el, {baslik:'Yatkınlık zemini ve tetikleyiciler',
    vb:[640,310], vbDar:[360,346],
    param:[{id:'y', ad:'Yatkınlık etkeni sayısı', min:0, max:4, adim:1, deger:2}],
    secenek:{id:'tk', ad:'Tetikleyiciler', liste:[{d:'c',ad:'Yalnız ameliyat'},{d:'h',ad:'+ Erken hipoksemi'},{d:'e',ad:'+ Geç enfeksiyon'}]},
    ciz(S, t, p) {
      const d = S.dar, L = d ? 16 : 26, R = S.w - (d ? 12 : 20), T = 48, B = d ? 330 : 262;
      const X = u => L + (R - L) * u / 4, Y = v => B - (B - T) * v / 160, N = 96;
      const g = (x, m, sd) => Math.exp(-((x - m) ** 2) / (2 * sd * sd));
      const taban = () => p.y * 17;
      const cer = x => 58 * g(x, 1.5, 0.3) + (x < 1.5 ? 22 * g(x, 1.5, 0.3) : 22 * Math.exp(-(x - 1.5) / 1.3));
      const ek = x => p.tk === 'h' ? 44 * g(x, 2.45, 0.26) : p.tk === 'e' ? 48 * g(x, 3.4, 0.28) : 0;
      const top = x => taban() + cer(x) + ek(x), ESIK = 110;
      const ornek = f => Array.from({length:N + 1}, (_, k) => { const x = 4 * k / N; return [X(x), Y(f(x))]; });
      let s = '';
      const evre = d ? ['Önce', 'Ameliyat', 'Erken', 'Geç'] : ['Ameliyat öncesi', 'Ameliyat sırası', 'Erken postoperatif', 'Geç postoperatif'];
      for (let i = 0; i < 4; i++) {
        if (i) s += S.cizgi([ [X(i), T - 14], [X(i), B] ], {renk:'line', w:1.2});
        s += S.t(X(i + 0.5), T - 22, evre[i], {a:'middle', c:'k b'});
      }
      s += S.cizgi([ [L, B], [R, B] ], {renk:'ink', w:1.6});
      const sifir = ornek(() => 0), tb = ornek(taban), cr = ornek(x => taban() + cer(x)), tp = ornek(top);
      if (p.y) s += alan(S, tb, sifir, 'basic-soft', 'basic');
      s += alan(S, cr, tb, 'accent-soft', 'accent');
      if (p.tk !== 'c') s += alan(S, tp, cr, 'warn-soft', 'warn');
      s += alan(S, ornek(x => Math.max(ESIK, top(x))), ornek(() => ESIK), 'crit', 'crit', 0.55);
      s += S.cizgi([ [L, Y(ESIK)], [R, Y(ESIK)] ], {renk:'crit', w:1.8, kesik:true});
      s += S.t(R - 4, Y(ESIK) - 7, d ? 'Deliryum eşiği' : 'Deliryum eşiği (şematik)', {a:'end', c:'k b', renk:'crit'});
      if (p.y) s += S.t(X(0.5), Y(taban() / 2) + 5, d ? 'Yatkınlık' : 'Yatkınlık (hastanın getirdiği)', {a:'middle', c:'k b'});
      s += S.t(X(d ? 1.5 : 1.5), Y(taban() + 40) + 5, d ? ['Cerrahi +','anestezi'] : 'Cerrahi + anestezi', {a:'middle', c:'k b', lh:16});
      s += S.t(X(2.75), Y(taban() + 8) + 5, 'Ağrı', {a:'middle', c:'k'});
      if (p.tk === 'h') s += S.t(X(2.45), Y(top(2.45)) - 8, 'Hipoksemi', {a:'middle', c:'k b', renk:'warn'});
      if (p.tk === 'e') s += S.t(X(3.4), Y(top(3.4)) - 8, 'Enfeksiyon', {a:'middle', c:'k b', renk:'warn'});
      return s;
    },
    metin:p => {
      const g = (x, m, sd) => Math.exp(-((x - m) ** 2) / (2 * sd * sd));
      let tepe = 0;
      for (let k = 0; k <= 80; k++) { const x = 4 * k / 80; const v = p.y * 17 + 58 * g(x, 1.5, 0.3) + (x < 1.5 ? 22 * g(x, 1.5, 0.3) : 22 * Math.exp(-(x - 1.5) / 1.3)) + (p.tk === 'h' ? 44 * g(x, 2.45, 0.26) : p.tk === 'e' ? 48 * g(x, 3.4, 0.28) : 0); tepe = Math.max(tepe, v); }
      const asti = tepe > 110;
      return (asti ? '<b>Eşik aşıldı.</b> ' : '<b>Eşiğin altında.</b> ') +
        'Demans, hafif bilişsel bozukluk, işitme veya görme kaybı gibi yatkınlık etkenleri zemini yükseltir; kalça kırığı cerrahisi, hipotansiyon, ilaçlar, erken hipoksemi, geç enfeksiyon ve ağrı bunun üzerine eklenir. [[K7 s. 1742]] ' +
        (p.y >= 3 ? 'Zemini yüksek hastada tek başına ameliyat bile eşiği aşabilir; önceden bilişsel bozukluğu olanlarda deliryum sıktır. [[K7 s. 1741]]' : 'Yatkınlığı az olan hastada eşiği aşmak için ek tetikleyiciler gerekir.');
    }
  });

  /* ---------- 3) Dağılım hacmi + klirens: aynı doz, iki "kap" (animasyon) ---------- */
  VIZ.kl20b_dagilim = el => SEKIL.sahne(el, {baslik:'Aynı doz, farklı dağılım hacmi ve klirens',
    vb:[640,330], vbDar:[360,500], hareket:true, sure:10,
    secenek:{id:'coz', ad:'Çözünürlük', liste:[{d:'su',ad:'Suda çözünen ilaç'},{d:'yag',ad:'Yağda çözünen ilaç'}]},
    ciz(S, t, p) {
      const d = S.dar, su = p.coz === 'su', tau = t * 0.3;
      const hs = [{ad:'Genç erişkin', V:1, CL:1, renk:'basic', alt:'Başvuru'},
                  {ad:'Yaşlı', V:su ? 0.78 : 1.45, CL:0.75, renk:'clin', alt:su ? 'Vücut suyu ↓' : 'Yağ payı ↑'}];
      hs.forEach(h => { h.k = h.CL / h.V; h.c = t => Math.exp(-h.k * t) / h.V; });
      const alt = d ? 236 : 236, ust = alt - 160, cx = d ? [92, 262] : [106, 298];
      let s = '';
      hs.forEach((h, i) => {
        const w = 100 * h.V, x1 = cx[i] - w / 2, x2 = cx[i] + w / 2, lv = 92 * h.c(tau);
        // Sıvı (ilaç dağılan hacim) ve kap duvarı.
        s += S.kutu(x1 + 2, alt - Math.max(lv, 2), w - 4, Math.max(lv, 2), {dolgu:h.renk + '-soft', renk:'none', r:6, w:0});
        s += S.cizgi([ [x1 - 6, ust], [x1, ust + 4], [x1, alt - 8], [x1 + 8, alt], [x2 - 8, alt], [x2, alt - 8], [x2, ust + 4], [x2 + 6, ust] ], {renk:'ink', w:2.6});
        s += S.cizgi([ [x1 + 2, alt - lv], [x2 - 2, alt - lv] ], {renk:h.renk, w:2.5});
        // İlaç molekülleri: kalan miktar kadar nokta, hacme yayılmış.
        const n = Math.round(10 * Math.exp(-h.k * tau));
        for (let j = 0; j < n; j++) {
          const u = (j * 0.618 + 0.1) % 1, v = (j * 0.37 + 0.2) % 1;
          const px = x1 + 10 + u * (w - 20) + 3 * Math.sin(t * 2 + j), py = alt - 6 - v * Math.max(lv - 12, 0) + 2 * Math.cos(t * 1.7 + j);
          s += S.daire(px, py, 4.2, {dolgu:'clin', renk:'paper', w:1});
        }
        // Klirens: kabın altından çıkan boru.
        const boru = [ [x2 - 14, alt], [x2 - 14, alt + 22], [x2 + 18, alt + 22] ];
        s += S.cizgi(boru, {renk:'ink', w:9}) + S.cizgi(boru, {renk:'paper', w:5});
        if (lv > 3) s += S.akis(boru, t, {renk:'clin', n:3, hiz:0.5 * h.CL, r:2.6});
        s += S.t(x2 + 24, alt + 27, d ? 'CL' : 'Klirens', {c:'k m'});
        // Doz oku.
        s += S.ok([ [cx[i], ust - 30], [cx[i], ust - 4] ], {renk:'clin', w:2.5}) + S.t(cx[i], ust - 36, 'Aynı doz', {a:'middle', c:'k b', renk:'clin'});
        s += S.t(cx[i], alt + 52, h.ad, mid) + S.t(cx[i], alt + 72, h.alt, {a:'middle', c:'k m'});
        if (i) s += S.t(cx[i], alt + 90, d ? 'CL ↓' : 'Karaciğer/böbrek klirensi ↓', {a:'middle', c:'k m'});
      });
      // Konsantrasyon–zaman eğrisi.
      const g0 = d ? {l:46, r:346, t:356, b:470} : {l:432, r:626, t:56, b:236};
      const GX = v => g0.l + (g0.r - g0.l) * v / 3, GY = v => g0.b - (g0.b - g0.t) * v / 1.4;
      s += `<path d="M${g0.l} ${g0.t - 8}V${g0.b}H${g0.r}" class="sk-eksen"/>`;
      s += S.t(g0.l + 4, g0.t - 14, 'Plazma C (şematik)', {c:'k m'}) + S.t(g0.r, g0.b + 20, 'Zaman →', {a:'end', c:'k m'});
      hs.forEach((h, i) => {
        const pts = Array.from({length:61}, (_, k) => { const v = 3 * k / 60; return [GX(v), GY(h.c(v))]; });
        s += S.cizgi(pts, {renk:h.renk, w:3, kesik:h.V === 1});
        const th = Math.LN2 / h.k;
        if (th < 3) s += S.cizgi([ [GX(th), GY(h.c(th))], [GX(th), g0.b] ], {renk:h.renk, w:1.3, kesik:true}) + S.t(GX(th) + (i ? 14 : -14), g0.b + 20, 't½', {a:'middle', c:'k b', renk:h.renk});
      });
      s += S.cizgi([ [GX(Math.min(tau, 3)), g0.t], [GX(Math.min(tau, 3)), g0.b] ], {renk:'muted', w:1});
      s += S.t(GX(0) + 10, GY(hs[1].c(0)) + (su ? -6 : 16), su ? 'Yaşlı: tepe C ↑' : 'Yaşlı: tepe C ↓, t½ uzar', {c:'k b', renk:'clin'});
      return s;
    },
    metin:p => p.coz === 'su'
      ? 'Toplam vücut suyu azaldığı için suda çözünen ilaç daha dar bir kaba yayılır: aynı doz plazmada daha yüksek konsantrasyon oluşturur. Karaciğer ve böbrek işlevi gerilediğinde klirens düşer ve etki uzar. [[K7 s. 1745]]'
      : 'Yağ payı arttığı için yağda çözünen ilacın dağılım hacmi genişler: tepe konsantrasyon teorik olarak düşer, ama ilaç kaptan daha yavaş boşalır ve eliminasyon yarı ömrü uzar; benzodiazepinlerde olduğu gibi. [[K7 s. 1745]] [[K7 s. 1746]]'
  });

  /* ---------- 4) Volatil ajan: arteriyel/inspire oran yükselişi ve uyanmada düşüşü ---------- */
  const vol = (x, p, ref) => {
    const deb = ref ? 100 : p.deb, vq = ref ? 0 : p.vq, yag = ref ? 0 : p.yag;
    if (p.ev === 'ind') {
      const U = 0.45 * deb / 100, t1 = 1.2 * (1 + 0.6 * vq), t2 = 40 * (1 + 0.3 * vq);
      return (1 - U) * (1 - Math.exp(-x / t1)) + U * (1 - Math.exp(-x / t2));
    }
    const W = 0.22 * (1 + 0.7 * yag), t1 = 1.2 * (1 + 0.6 * vq), t2 = 25 * (1 + 0.6 * yag);
    return (1 - W) * Math.exp(-x / t1) + W * Math.exp(-x / t2);
  };
  VIZ.kl20b_volatil = el => SEKIL.grafik(el, {baslik:'İnhalasyon ajanı: başlangıç ve uyanma eğrisi',
    vb:[640,340], vbDar:[380,400],
    secenek:{id:'ev', ad:'Evre', liste:[{d:'ind',ad:'İndüksiyon'},{d:'uya',ad:'Uyanma'}]},
    x:{min:0, max:30, ad:'Zaman (dk, şematik)', adimlar:[0,5,10,15,20,25,30]},
    y:{min:0, max:1, ad:'Fa/FI · Fa/Fa₀ (şematik)', adimlar:[0,0.25,0.5,0.75,1]},
    param:[{id:'deb', ad:'Kalp debisi (% normal)', min:50, max:100, adim:5, deger:70, birim:'%'},
           {id:'vq', ad:'V/Q bozukluğu (0 yok – 2 belirgin)', min:0, max:2, adim:0.5, deger:0},
           {id:'yag', ad:'Yağ kitlesi artışı (0 – 2)', min:0, max:2, adim:0.5, deger:0}],
    egriler:[
      {f:(x, p) => vol(x, p, true), renk:'muted', kesik:true, w:2, ad:'Başvuru', adYer:0.9},
      {f:(x, p) => vol(x, p, false), renk:'clin', w:3.2}
    ],
    dikey:p => [{x:p.ev === 'ind' ? 5 : 10, ad:p.ev === 'ind' ? '5. dk' : '10. dk'}],
    noktalar:p => { const x = p.ev === 'ind' ? 5 : 10; return [{x, y:vol(x, p, true), renk:'muted'}, {x, y:vol(x, p, false), renk:'clin'}]; },
    okuma:p => {
      const x = p.ev === 'ind' ? 5 : 10, a = vol(x, p, false), r = vol(x, p, true), f = v => v.toFixed(2).replace('.', ',');
      if (p.ev === 'ind') return `${x}. dakikada oran <b>${f(a)}</b> (başvuru ${f(r)}). Düşük kalp debisi inhalasyonla başlangıcı hızlandırır; belirgin ventilasyon/perfüzyon uyumsuzluğu ise başlangıcı geciktirir. [[K7 s. 1746]]`;
      return `${x}. dakikada kalan oran <b>${f(a)}</b> (başvuru ${f(r)}). Artmış yağ kitlesiyle genişleyen dağılım hacmi ve azalmış pulmoner gaz değişimi düşüşü yavaşlatır, uyanma gecikir; hızla uzaklaştırılan sevofluran ve desfluran bu gecikmeyi azaltmak için seçilebilir. [[K7 s. 1746]]` + (p.deb < 100 ? ' Kalp debisi bu şemada uyanma eğrisini değiştirmez.' : '');
    }
  });

  /* ---------- 5) Kırık hattı ve vaka anatomisi (GPT Image + noktalar) ---------- */
  VIZ.kl20b_femur = el => SEKIL.cizim(el, {baslik:'Subtrokanterik femur kırığı', giris:'Numaralı noktalara dokunun. Vakadaki kırık ve anestezi planına etkisi. [[K7 s. 1747]]',
    gorunumler:[{ad:'Proksimal femur, önden', resim:'img/klinik/20b-subtrokanterik.webp', en:1024, boy:1024, noktalar:[
      {x:362, y:168, ad:'Femur başı (kalça eklemi)', metin:'Kalça cerrahisi için spinal veya epidural blokta T10 duyusal düzey hedeflenir; hasta ameliyat boyunca hareketsiz kalabilmelidir. [[K7 s. 1748]]'},
      {x:626, y:170, ad:'Büyük trokanter (lateral yüz)', metin:'Kırık tarafına yatmak ağrılıdır; hipobarik veya izobarik intratekal solüsyon hastanın kırık üzerine yatırılmasını önleyebilir. [[K7 s. 1749]]'},
      {x:420, y:385, ad:'Küçük trokanter', metin:'Subtrokanterik kırık bu düzeyin hemen altındadır; vakada açık redüksiyon ve internal fiksasyon planlanır. [[K7 s. 1747]]'},
      {x:515, y:541, ad:'Subtrokanterik kırık hattı', metin:'Uzun gecikmeler kırığın onarımını güçleştirebilir ve femur kırıklı yaşlıda ölüm olasılığını belirgin artırabilir. [[K7 s. 1748]]'},
      {x:512, y:800, ad:'Diafiz ve uyluk', metin:'Kırık çevresindeki gizli kan kaybı 1 L’yi aşabilir; propofolle indüksiyonda arter basıncı beklenenden fazla düşebilir. [[K7 s. 1749]]'}
    ]}]
  });

  /* ---------- 6) Teknik seçimi: gerçek dallanan algoritma ---------- */
  VIZ.kl20b_karar = el => SEKIL.adim(el, {baslik:'Kalça kırığında anestezi tekniği seçimi',
    vb:[600,440], vbDar:[360,560], oto:false,
    ortak(S, i) {
      const d = S.dar;
      const on = (...k) => k.includes(i);
      const elmas = (cx, y, hw, yazi, a) => P(S, `M${cx} ${y - 38}L${cx + hw} ${y}L${cx} ${y + 38}L${cx - hw} ${y}Z`, a ? 'accent-soft' : 'paper', a ? 'accent' : 'muted', 2)
        + S.t(cx, y - 3, yazi, {a:'middle', c:'k b', lh:d ? 18 : 16});
      const kenar = (pts, a) => S.ok(pts, {renk:a ? 'accent' : 'muted', w:a ? 3 : 1.5});
      const eylem = (x, y, w, h, yazi, a, renk = 'accent') => S.kutu(x, y, w, h, {yazi, yc:'k b', lh:d ? 18 : 16, renk:a ? renk : 'line', dolgu:a ? renk + '-soft' : 'paper'});
      if (!d) {
        const q = 170;
        return elmas(q, 52, 120, ['Rejyonal anesteziyi', 'kabul ediyor mu?'], true)
          + kenar([ [q + 120, 52], [398, 52] ], on(0)) + S.t(300, 44, 'Hayır', {c:'k'})
          + eylem(400, 8, 192, 112, ['Genel anestezi:', 'yatakta indüksiyon', 've entübasyon,', 'sonra masaya'], on(0, 1), 'clin')
          + kenar([ [q, 90], [q, 132] ], on(1, 2, 3)) + S.t(q + 8, 118, 'Evet', {c:'k'})
          + elmas(q, 172, 120, ['İş birliği yapıp', 'hareketsiz kalabilir mi?'], on(1, 2, 3))
          + kenar([ [q + 120, 172], [496, 172], [496, 122] ], on(1)) + S.t(300, 164, 'Hayır', {c:'k'})
          + kenar([ [q, 210], [q, 252] ], on(2, 3)) + S.t(q + 8, 238, 'Evet', {c:'k'})
          + elmas(q, 292, 120, ['Uygun pozisyon', 'verilebiliyor mu?'], on(2, 3))
          + kenar([ [q + 120, 292], [398, 292] ], on(3)) + S.t(300, 284, 'Hayır', {c:'k'})
          + eylem(400, 248, 192, 88, ['Paramedyan yaklaşım', 'hipobarik/izobarik', 'solüsyon'], on(3))
          + kenar([ [q, 330], [q, 366] ], on(2)) + S.t(q + 8, 354, 'Evet', {c:'k'})
          + kenar([ [496, 338], [496, 398], [312, 398] ], on(3))
          + eylem(28, 368, 282, 62, ['Spinal / epidural blok', 'T10 duyusal düzey'], on(2, 3), 'ok')
          + S.t(450, 426, 'Aort darlığı: ağır hipotansiyon', {a:'middle', c:'k', renk:'crit'});
      }
      const q = 112;
      return elmas(q, 50, 104, ['Rejyonali', 'kabul ediyor mu?'], true)
        + kenar([ [q + 104, 50], [234, 50] ], on(0)) + S.t(q + 108, 40, 'H', {c:'k b'})
        + eylem(236, 6, 120, 150, ['Genel', 'anestezi:', 'yatakta', 'indüksiyon,', 'sonra masa'], on(0, 1), 'clin')
        + kenar([ [q, 88], [q, 136] ], on(1, 2, 3)) + S.t(q + 8, 120, 'E', {c:'k b'})
        + elmas(q, 176, 104, ['Hareketsiz', 'kalabilir mi?'], on(1, 2, 3))
        + kenar([ [q + 104, 176], [296, 176], [296, 158] ], on(1)) + S.t(q + 108, 166, 'H', {c:'k b'})
        + kenar([ [q, 214], [q, 262] ], on(2, 3)) + S.t(q + 8, 246, 'E', {c:'k b'})
        + elmas(q, 302, 104, ['Uygun', 'pozisyon?'], on(2, 3))
        + kenar([ [q + 104, 302], [234, 302] ], on(3)) + S.t(q + 108, 292, 'H', {c:'k b'})
        + eylem(236, 250, 120, 122, ['Paramedyan', 'yaklaşım,', 'hipobarik/', 'izobarik'], on(3))
        + kenar([ [q, 340], [q, 410] ], on(2)) + S.t(q + 8, 384, 'E', {c:'k b'})
        + kenar([ [296, 374], [296, 438], [226, 438] ], on(3))
        + eylem(6, 412, 218, 64, ['Spinal / epidural', 'T10 düzey'], on(2, 3), 'ok')
        + S.t(12, 510, ['Aort darlığında sempatik blok', 'ağır hipotansiyon yapabilir'], {c:'k', renk:'crit', lh:18});
    },
    adimlar:[
      {ad:'İstemiyor', metin:'Hasta rejyonal anesteziyi istemezse genel anestezi kabul edilebilir: yatakta indüksiyon ve entübasyon, ardından masaya transfer ağrılı pozisyon değişikliğini önler. Gizli kan kaybı 1 L’yi aşabileceği için propofolle basınç fazla düşebilir. [[K7 s. 1749]]'},
      {ad:'Hareketsiz kalamıyor', metin:'Nöroaksiyel blok için hastanın iş birliği yapması ve ameliyat boyunca hareketsiz kalabilmesi gerekir; bu sağlanamıyorsa genel anestezi yolu kalır. [[K7 s. 1748]]'},
      {ad:'Pozisyon uygun', metin:'Kalça cerrahisinde T10 duyusal düzeye ulaşan spinal veya epidural blok kullanılır. Sempatik blokla basınç düşer; aort darlığında ağır hipotansiyon ve arrest gelişebilir. [[K7 s. 1748]]'},
      {ad:'Pozisyon güç', metin:'Kırık ağrısı ve dejeneratif omurga pozisyonu zorlaştırırsa paramedyan yaklaşım yardımcı olur; hipobarik veya izobarik solüsyon hastanın kırık üzerine yatırılmasını önleyebilir. [[K7 s. 1748–1749]]'}
    ]
  });

  VIZ.kl20b_pozisyon = (el) => SEKIL.cizim(el, {
    baslik: 'Kırık kalça üstteyken lateral pozisyon ve paramedyan spinal yaklaşım',
    giris: 'Kırık kalçanın üstte olduğu yan yatış, omurga ve spinal iğne girişi şematik gösterilir. [[K7 s. 1748–1749]]',
    gorunumler: [{
      ad: 'Lateral pozisyon (arka görünüm)', resim: 'img/klinik/20b-spinal-pozisyon.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 612, y: 268, ad: 'Kırık tarafı (üstte kalça)', metin: 'Hipobarik veya izobarik intratekal solüsyon, hastanın kırık üzerine yatmasını önlemek için kullanılabilir. [[K7 s. 1749]]' },
        { x: 755, y: 368, ad: 'İki diz arası yastık', metin: 'Yastık çizimin ayrıntısıdır; kitap pozisyon ayrıntısı vermez. Kırık ağrısı uygun pozisyonu güçleştirir. [[K7 s. 1749]]' },
        { x: 504, y: 344, ad: 'Paramedyan giriş yeri (lomber)', metin: 'İdeal pozisyon sağlanamadığında paramedyan yaklaşım yardımcı olabilir. [[K7 s. 1748]]' },
        { x: 534, y: 244, ad: 'İliak krista düzeyi', metin: 'Yaşlıda dejenerasyon yüzey işaretlerini belirsizleştirir; iliak krista çizimde yön bulmak için gösterilmiştir. [[K7 s. 1749]]' },
        { x: 274, y: 326, ad: 'Kifoz (yaşlı omurga)', metin: 'Omurganın dejenerasyonu işaretleri belirsizleştirir ve uygun pozisyonu güçleştirir. [[K7 s. 1749]]' },
        { x: 712, y: 290, ad: 'Şiş uyluk (gizli kan kaybı)', metin: 'Subtrokanterik kırık 1 L’yi aşan gizli kan kaybıyla birlikte olabilir; propofol indüksiyonunda arter basıncı aşırı düşebilir. [[K7 s. 1749]]' }
      ]
    }]
  });

  VIZ.kl20b_beyin = (el) => SEKIL.cizim(el, {
    baslik: 'Genç ve yaşlı beyin: koronal kesit karşılaştırması',
    giris: 'Genç ve yaşlı beynin şematik karşılaştırması; noktalara dokunun. [[K7 s. 1740]]',
    gorunumler: [{
      ad: 'Koronal karşılaştırma', resim: 'img/klinik/20b-yasli-beyin.webp', en: 1024, boy: 572,
      noktalar: [
        { x: 140, y: 145, ad: '1. Frontal korteks (genç)', metin: 'Karşılaştırma için genç erişkin korteksi. Beyin kütlesi yaşla azalır. [[K7 s. 1740]]' },
        { x: 645, y: 165, ad: '2. Frontal korteks incelmesi (yaşlı)', metin: 'Nöron kaybı en belirgin olarak kortekste, özellikle frontal loblarda görülür. [[K7 s. 1740]]' },
        { x: 908, y: 275, ad: '3. Genişlemiş sulkuslar', metin: 'Beyin kütlesinin azalması çizimde sulkusların genişlemesiyle gösterilir (şematik yorum). [[K7 s. 1740]]' },
        { x: 796, y: 255, ad: '4. Genişlemiş lateral ventrikül', metin: 'Ventrikül genişlemesi aynı kütle kaybının çizimdeki göstergesidir; kitap ventrikülü ayrıca anlatmaz. [[K7 s. 1740]]' },
        { x: 336, y: 305, ad: '5. Beyaz cevher (şematik)', metin: 'Kitap beyaz cevheri anlatmaz; nöronlarda dendrit dallanması, sinaps sayısı ve nörotransmiter sentezi azalır. [[K7 s. 1740]]' }
      ]
    }]
  });
})();
