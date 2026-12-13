(function () {
  'use strict';
  const VIZ = window.VIZ;
  const C1 = (s) => `[[K8 C1 s. ${s}]]`;
  const C2 = (s) => `[[K8 C2 s. ${s}]]`;
  const PI2 = Math.PI * 2;
  const sin = Math.sin, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;
  const soluk = (t) => 0.5 - 0.5 * Math.cos((PI2 * t) / 4); // 0 ekspirasyon sonu, 1 inspirasyon sonu; 4 s döngü

  /* ================= tuval katmanı: dokular tuvalde, yazılar üstteki SVG'de ================= */
  function tuval(el, S) {
    let cv = el.querySelector('canvas.yb09-cv');
    if (!cv) {
      const w = el.querySelector('.sk-svgw'), k = document.createElement('div');
      k.className = 'yb09-kat'; w.parentNode.insertBefore(k, w);
      cv = document.createElement('canvas'); cv.className = 'yb09-cv'; cv.setAttribute('aria-hidden', 'true');
      k.append(cv, w);
    }
    const W = S.w * 2, H = S.h * 2;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const g = cv.getContext('2d');
    g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, S.w, S.h); g.lineJoin = g.lineCap = 'round';
    return g;
  }
  const sahne = (el, cfg) => SEKIL.sahne(el, { ...cfg, ciz: (S, t, p) => cfg.ciz(S, t, p, tuval(el, S)) });

  /* ================= tohumlu dokular ================= */
  const rast = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const TANIM = { // en, boy, yatay bulanıklık, dikey bulanıklık, ortalama, kazanç, tohum
    doku: [512, 400, 3, 1, 96, 46, 3], ince: [512, 400, 1, 0, 100, 44, 9], kaba: [512, 400, 8, 3, 88, 50, 5],
    kum: [512, 400, 1, 1, 116, 62, 7], satir: [32, 400, 99, 0, 84, 46, 11]
  };
  const DES = {};
  function desen(g, ad) {
    if (DES[ad]) return DES[ad];
    const c = document.createElement('canvas');
    if (ad === 'alveol') {
      c.width = c.height = 120; const q = c.getContext('2d'), r = rast(21);
      q.fillStyle = '#c98382'; q.fillRect(0, 0, 120, 120);
      for (let j = 0; j < 12; j++) for (let i = 0; i < 10; i++) {
        const x = i * 12 + (j % 2) * 6 + (r() - 0.5) * 4, y = j * 10 + (r() - 0.5) * 3, k = 4 + r() * 2;
        for (const dx of [0, 120]) for (const dy of [0, 120]) { q.beginPath(); q.ellipse(x - (dx && x > 60 ? 120 : 0), y - (dy && y > 60 ? 120 : 0), k, k * 0.86, r(), 0, PI2); q.fillStyle = '#f3cfc9'; q.fill(); }
      }
    } else {
      const [w, h, bx, by, ort, kaz, toh] = TANIM[ad], r = rast(toh);
      let a = new Float32Array(w * h);
      if (ad === 'satir') for (let y = 0; y < h; y++) { const v = r() + r() + r() - 1.5; for (let x = 0; x < w; x++) a[y * w + x] = v; }
      else {
        for (let i = 0; i < a.length; i++) a[i] = r() + r() + r() - 1.5;
        const bul = (kay, n, adim, m, boy) => { const b = new Float32Array(a.length); for (let s = 0; s < m; s++) for (let i = 0; i < boy; i++) { let t = 0; for (let k = -n; k <= n; k++) t += kay[(adim === 1 ? s * w : s) + ((i + k + boy) % boy) * adim]; b[(adim === 1 ? s * w : s) + i * adim] = t; } return b; };
        for (let tur = 0; tur < 2; tur++) { if (bx) a = bul(a, bx, 1, h, w); if (by) a = bul(a, by, w, w, h); }
      }
      let ss = 0; for (const v of a) ss += v * v; const sd = Math.sqrt(ss / a.length);
      c.width = w; c.height = h; const q = c.getContext('2d'), im = q.createImageData(w, h);
      for (let i = 0; i < a.length; i++) { const v = clamp(ort + (kaz * a[i]) / sd, 4, 250); im.data[i * 4] = v * 0.97; im.data[i * 4 + 1] = v; im.data[i * 4 + 2] = v * 1.03; im.data[i * 4 + 3] = 255; }
      q.putImageData(im, 0, 0);
    }
    return (DES[ad] = g.createPattern(c, 'repeat'));
  }
  const yol = (g, y) => { g.beginPath(); if (Array.isArray(y)) g.rect(...y); else y(g); };
  function doku(g, y, ad, o = {}) {
    g.save(); yol(g, y); g.clip(); g.globalAlpha = o.a ?? 1; if (o.mod) g.globalCompositeOperation = o.mod;
    const k = o.o || 0.6; g.translate((o.dx || 0) % ((TANIM[ad]?.[0] || 120) * k), o.dy || 0); g.scale(k, k); g.fillStyle = desen(g, ad); g.fillRect(-2500, -2500, 5000, 5000); g.restore();
  }
  const dol = (g, y, r) => { yol(g, y); g.fillStyle = r; g.fill(); };
  const ciz = (g, y, r, w = 2, a = 1) => { g.save(); g.globalAlpha = a; yol(g, y); g.strokeStyle = r; g.lineWidth = w; g.stroke(); g.restore(); };
  const parla = (g, y, w, a = 1, r = '#f4f7fa') => { ciz(g, y, r, w * 3.4, a * 0.13); ciz(g, y, r, w * 1.9, a * 0.3); ciz(g, y, r, w, a); };
  const dik = (g, y1, y2, ...d) => { const q = g.createLinearGradient(0, y1, 0, y2); d.forEach((c, i) => q.addColorStop(i / (d.length - 1), c)); return q; };
  const yat = (g, x1, x2, ...d) => { const q = g.createLinearGradient(x1, 0, x2, 0); d.forEach((c, i) => q.addColorStop(i / (d.length - 1), c)); return q; };

  /* ================= SVG etiketi (koyu zeminli; iki temada da aynı) ================= */
  const R = { ak: '#FFFFFF', sari: '#F2C964', mavi: '#A9C6FF', kirm: '#FF9AA5', yesil: '#7FE0D2' };
  function et(S, x, y, s, o = {}) {
    const n = s.replace(/<[^>]+>/g, '').length, w = n * (S.dar ? 8.3 : 7.3) + 12, h = S.dar ? 22 : 20;
    const bx = clamp(o.a === 'middle' ? x - w / 2 : o.a === 'end' ? x - w : x, 1, S.w - w - 1), c = R[o.r] || R.ak;
    let q = '';
    if (o.ok) {
      const [ex, ey] = o.ok, sx = clamp(ex, bx + 6, bx + w - 6), sy = ey > y ? y + h / 2 : y - h / 2;
      q = `<path d="M${S.f(sx)} ${S.f(sy)}L${S.f(ex)} ${S.f(ey)}" style="stroke:rgba(8,12,16,.75);stroke-width:4"/><path d="M${S.f(sx)} ${S.f(sy)}L${S.f(ex)} ${S.f(ey)}" style="stroke:${c};stroke-width:1.6"/><circle cx="${S.f(ex)}" cy="${S.f(ey)}" r="3.2" style="fill:${c};stroke:rgba(8,12,16,.8);stroke-width:1"/>`;
    }
    return q + `<rect x="${S.f(bx)}" y="${S.f(y - h / 2)}" width="${S.f(w)}" height="${h}" rx="5" style="fill:rgba(10,14,19,.84)"/>` + S.t(bx + w / 2, y + 5, s, { a: 'middle', c: 'b k', renk: c });
  }
  const bas = (S, x, y, s, a) => S.t(x, y, s, { c: 'b k', a });

  /* ================= ultrason ekranı ================= */
  function ekranAc(g, x, y, w, h) {
    g.save(); g.beginPath(); g.roundRect(x, y, w, h, 9); g.clip(); g.fillStyle = '#07090c'; g.fillRect(x, y, w, h);
  }
  function ekranKapat(g, x, y, w, h) {
    g.restore(); g.beginPath(); g.roundRect(x, y, w, h, 9); g.strokeStyle = '#4a545f'; g.lineWidth = 1.6; g.stroke();
  }
  const damarSerit = (g, x, y, w, boy, faz) => { // yumuşak doku fasya çizgileri
    [0.3, 0.52, 0.74].forEach((k, i) => ciz(g, (q) => { for (let u = 0; u <= 1.001; u += 0.1) { const px = x + u * w, py = y + boy * k + sin(u * 5 + i * 2 + (faz || 0)) * 1.8; u ? q.lineTo(px, py) : q.moveTo(px, py); } }, '#dfe6ec', 1.3, 0.38 - i * 0.07));
  };
  /* B-mod: o {faz, a, b:[{u,w,g}], pl, kab:[u..], kr, ad, kal, kons, kayma, derin} */
  function ekranB(g, x, y, w, h, o = {}) {
    const pl = o.pl ?? 0.22, P = y + h * pl, faz = o.faz || 0, ad = o.ad || 'doku', kab = o.kab || [0.13, 0.87], kr = o.kr ?? 0.115, kal = o.kal || 2.6;
    const X1 = x + w * (kab[0] ?? 0), X2 = x + w * (kab[1] ?? 1);
    const py = (px, n = 1) => y + h * pl * n - 3.4 * sin(Math.PI * clamp((px - X1) / (X2 - X1), 0, 1));
    const egri = (n) => (q) => { for (let i = 0; i <= 16; i++) { const px = lerp(x, x + w, i / 16); i ? q.lineTo(px, py(px, n)) : q.moveTo(px, py(px, n)); } };
    ekranAc(g, x, y, w, h);
    doku(g, [x, y, w, P - y + 2], ad, { a: 0.85 });
    damarSerit(g, x, y, w, P - y);
    dol(g, [x, y, w, 3], '#dfe6ec');
    const alt = [x, P, w, y + h - P];
    if (o.kons) { // doku benzeri akciğer, hava bronkogramı, damar
      doku(g, alt, 'doku', { a: 1, dx: faz * 0.5, dy: 31 }); dol(g, alt, 'rgba(150,160,170,.16)');
      const bx = x + w * 0.52 + faz * 0.5, by = P, bh = y + h - P;
      const dal = (p, kl) => parla(g, (q) => { q.moveTo(bx + p[0] * w, by + p[1] * bh); q.quadraticCurveTo(bx + p[2] * w, by + p[3] * bh, bx + p[4] * w, by + p[5] * bh); }, kl, 0.95);
      dal([0.03, 0.95, -0.02, 0.75, -0.02, 0.56], 4.6); dal([-0.02, 0.56, -0.05, 0.42, -0.15, 0.33], 3.4); dal([-0.02, 0.56, 0.04, 0.42, 0.1, 0.3], 3.4);
      dal([-0.15, 0.33, -0.19, 0.27, -0.2, 0.17], 2.2); dal([-0.11, 0.37, -0.08, 0.27, -0.07, 0.18], 2.2); dal([0.1, 0.3, 0.13, 0.22, 0.12, 0.13], 2.2); dal([0.08, 0.34, 0.16, 0.3, 0.21, 0.22], 2.2);
      const dm = (q) => { q.moveTo(bx + 0.13 * w, by + 1.02 * bh); q.quadraticCurveTo(bx + 0.2 * w, by + 0.74 * bh, bx + 0.12 * w, by + 0.5 * bh); };
      ciz(g, dm, '#dfe6ec', 9, 0.55); ciz(g, dm, '#0a0d11', 5.5, 1);
    } else {
      doku(g, alt, ad, { a: 0.34, dx: faz, dy: 57 });
      dol(g, alt, dik(g, P, y + h, 'rgba(7,9,12,0)', 'rgba(7,9,12,.72)'));
      const a = o.a ?? 1;
      [2, 3, 4].forEach((n, i) => { if (pl * n < 0.98 && a > 0.02) { parla(g, egri(n), 2.2 - i * 0.35, a * [0.72, 0.5, 0.32][i]); } });
    }
    // plevral çizgi + benek parıltısı
    parla(g, egri(1), kal, 0.95);
    g.save(); g.setLineDash([3, 4, 7, 5, 2, 6]); g.lineDashOffset = -faz * 1.6; ciz(g, egri(1), '#8b96a1', kal * 0.8, 0.75); g.restore();
    (o.b || []).forEach((b) => {
      const bx = x + b.u * w + faz, gw = (b.w || 0.018) * w, gg = b.g ?? 1, p0 = py(bx);
      const yl = (k) => (q) => { q.moveTo(bx - gw * 0.4 * k, p0); q.lineTo(bx + gw * 0.4 * k, p0); q.lineTo(bx + gw * k, y + h); q.lineTo(bx - gw * k, y + h); q.closePath(); };
      dol(g, yl(2.2), `rgba(10,13,16,${0.6 * gg})`); // A çizgilerini siler
      [[1.7, 0.16], [1.15, 0.36], [0.55, 0.6]].forEach(([k, al]) => dol(g, yl(k), `rgba(240,245,250,${al * gg})`));
      doku(g, yl(1.3), 'ince', { a: 0.3 * gg, mod: 'multiply' });
    });
    kab.forEach((u) => { // kaburga: parlak yüzey + akustik gölge
      const rx = x + u * w, r = w * kr, ry = y + h * pl * 0.62;
      const gy = (q) => { q.moveTo(rx - r, ry + 6); q.lineTo(rx + r, ry + 6); q.lineTo(rx + r * 1.22, y + h); q.lineTo(rx - r * 1.22, y + h); q.closePath(); };
      dol(g, gy, 'rgba(5,7,9,.94)'); ciz(g, gy, '#05070a', 5, 0.55);
      dol(g, (q) => q.ellipse(rx, ry + 8, r, 13, 0, 0, PI2), '#06080a');
      parla(g, (q) => q.ellipse(rx, ry + 8, r, 13, 0, Math.PI * 1.06, Math.PI * 1.94), 3.2, 1);
    });
    if (o.derin) dol(g, [x, y, w, h], dik(g, y + h * (o.derin - 0.12), y + h * Math.min(1, o.derin + 0.12), 'rgba(7,9,12,0)', 'rgba(7,9,12,.96)'));
    ekranKapat(g, x, y, w, h);
    return { P, py, X1, X2 };
  }
  /* M-mod: kum = granüler zaman aralıkları (0-1), kay = akan kayıt ötelemesi */
  function ekranM(g, x, y, w, h, o = {}) {
    const pl = o.pl ?? 0.22, P = y + h * pl, kay = o.kay || 0;
    ekranAc(g, x, y, w, h);
    doku(g, [x, y, w, P - y], 'satir', { a: 0.9, dy: y, o: 0.9 }); dol(g, [x, y, w, 3], '#dfe6ec');
    doku(g, [x, P, w, y + h - P], 'satir', { a: 0.85, dy: y + 133, o: 0.9 });
    [2, 3, 4].forEach((n) => { if (pl * n < 0.97) parla(g, (q) => { q.moveTo(x, y + h * pl * n); q.lineTo(x + w, y + h * pl * n); }, 1.8, 0.5); });
    (o.kum || []).forEach(([a, b]) => { const r = [x + a * w, P, (b - a) * w, y + h - P]; dol(g, r, '#07090c'); doku(g, r, 'kum', { dx: -kay, dy: y, o: 0.62 }); });
    dol(g, [x, P, w, y + h - P], dik(g, P, y + h, 'rgba(7,9,12,0)', 'rgba(7,9,12,.35)'));
    parla(g, (q) => { q.moveTo(x, P); q.lineTo(x + w, P); }, 3, 1);
    ekranKapat(g, x, y, w, h);
    return P;
  }

  /* ================= doku kesiti ve prob ================= */
  function duvar(g, x, w, y0, y1, y2, y3) { // cilt, yağ, kas
    dol(g, [x, y0, w, y1 - y0], dik(g, y0, y1, '#f3cdb2', '#d79a7d'));
    dol(g, [x, y1, w, y2 - y1], dik(g, y1, y2, '#f4de9f', '#e5c272')); doku(g, [x, y1, w, y2 - y1], 'alveol', { a: 0.28, mod: 'soft-light', o: 0.7 });
    dol(g, [x, y2, w, y3 - y2], dik(g, y2, y3, '#bf5f55', '#9c4039'));
    g.save(); yol(g, [x, y2, w, y3 - y2]); g.clip();
    for (let i = -2; i < w / 13 + 3; i++) ciz(g, (q) => { q.moveTo(x + i * 13, y3); q.quadraticCurveTo(x + i * 13 + 12, (y2 + y3) / 2, x + i * 13 + 30, y2); }, i % 2 ? '#e09a8e' : '#742c27', 1.3, 0.4);
    g.restore();
    ciz(g, (q) => { q.moveTo(x, y0); q.lineTo(x + w, y0); }, '#8d5a44', 1.6);
  }
  const akcigerDol = (g, y, y1, y2, o = {}) => { dol(g, y, dik(g, y1, y2, '#efb6af', '#c27a7c')); doku(g, y, 'alveol', { a: 0.75, o: o.o || 0.55, dx: o.dx || 0 }); dol(g, y, dik(g, y1, y2, 'rgba(160,60,70,.05)', 'rgba(110,35,50,.4)')); };
  function kemik(g, x, y, rx, ry) {
    const q = g.createRadialGradient(x - rx * 0.3, y - ry * 0.4, 2, x, y, rx * 1.1); q.addColorStop(0, '#fffaf0'); q.addColorStop(0.7, '#ecdcb8'); q.addColorStop(1, '#b89f70');
    dol(g, (p) => p.ellipse(x, y, rx, ry, 0, 0, PI2), q); ciz(g, (p) => p.ellipse(x, y, rx, ry, 0, 0, PI2), '#8a7447', 1.6);
    dol(g, (p) => p.ellipse(x, y, rx * 0.58, ry * 0.52, 0, 0, PI2), '#d08d72'); doku(g, (p) => p.ellipse(x, y, rx * 0.58, ry * 0.52, 0, 0, PI2), 'alveol', { a: 0.5, o: 0.3 });
  }
  const PROB = {
    lineer: { g: (q) => { q.moveTo(-72, -5); q.lineTo(-72, -20); q.quadraticCurveTo(-70, -36, -42, -42); q.quadraticCurveTo(-24, -46, -22, -60); q.lineTo(-20, -90); q.quadraticCurveTo(0, -97, 20, -90); q.lineTo(22, -60); q.quadraticCurveTo(24, -46, 42, -42); q.quadraticCurveTo(70, -36, 72, -20); q.lineTo(72, -5); q.closePath(); }, l: (q) => q.roundRect(-69, -7, 138, 7, 3), y: 72, u: 92 },
    konveks: { g: (q) => { q.moveTo(-56, -15); q.quadraticCurveTo(-62, -34, -40, -44); q.quadraticCurveTo(-22, -50, -21, -64); q.lineTo(-19, -90); q.quadraticCurveTo(0, -97, 19, -90); q.lineTo(21, -64); q.quadraticCurveTo(22, -50, 40, -44); q.quadraticCurveTo(62, -34, 56, -15); q.quadraticCurveTo(0, 10, -56, -15); q.closePath(); }, l: (q) => { q.moveTo(-55, -17); q.quadraticCurveTo(0, 12, 55, -17); q.quadraticCurveTo(0, 1, -55, -17); q.closePath(); }, y: 58, u: 92 },
    mikro: { g: (q) => { q.moveTo(-20, -7); q.quadraticCurveTo(-24, -20, -17, -34); q.lineTo(-15, -86); q.quadraticCurveTo(0, -94, 15, -86); q.lineTo(17, -34); q.quadraticCurveTo(24, -20, 20, -7); q.quadraticCurveTo(0, 6, -20, -7); q.closePath(); }, l: (q) => { q.moveTo(-20, -9); q.quadraticCurveTo(0, 8, 20, -9); q.quadraticCurveTo(0, -2, -20, -9); q.closePath(); }, y: 22, u: 88 },
    yan: { g: (q) => { q.moveTo(-11, -4); q.lineTo(-13, -40); q.quadraticCurveTo(-17, -50, -15, -84); q.quadraticCurveTo(0, -92, 15, -84); q.quadraticCurveTo(17, -50, 13, -40); q.lineTo(11, -4); q.closePath(); }, l: (q) => q.roundRect(-10, -6, 20, 6, 3), y: 16, u: 86 }
  };
  function prob(g, x, y, tip, o = {}) {
    const P = PROB[tip], k = o.k || 1;
    g.save(); g.globalAlpha = o.a ?? 1; g.translate(x, y); g.scale(k, k);
    dol(g, (q) => q.ellipse(0, 0, P.y * 1.04, 5, 0, 0, PI2), 'rgba(140,190,230,.6)'); // jel
    ciz(g, (q) => { q.moveTo(0, -P.u + 4); q.bezierCurveTo(2, -P.u - 14, 22, -P.u - 16, 40, -P.u - 34); }, '#5d6873', 8, o.a ?? 1);
    dol(g, P.g, yat(g, -P.y, P.y, '#aab3bd', '#f7f9fb', '#dfe4e9', '#8e98a3')); ciz(g, P.g, '#59636e', 1.8, o.a ?? 1);
    dol(g, P.l, '#323a43'); dol(g, (q) => q.roundRect(-5, -P.u + 16, 10, 4, 2), '#3c78c8');
    g.restore();
  }
  const b01 = (t) => soluk(t);

  /* ================= 1 · prob ve frekans ================= */
  VIZ.yb09_prob = (el) => {
    const tipi = (f) => (f < 5 ? 'konveks' : f <= 7 ? 'mikro' : f < 10 ? (f < 8.6 ? 'mikro' : 'lineer') : 'lineer');
    return sahne(el, {
      baslik: 'Probe frequency, beam depth and image in a chest-wall section', vb: [640, 330], vbDar: [360, 474],
      param: [{ id: 'f', ad: 'Frequency', min: 1, max: 12, adim: 0.5, deger: 6, birim: 'MHz' }],
      ciz: (S, t, p, g) => {
        const f = p.f, bos = f > 7 && f < 10, tip = tipi(f), k = S.dar ? 360 / 430 : 1, D = lerp(215, 88, (f - 1) / 11), PX = 175;
        g.save(); g.scale(k, k);
        g.save(); g.beginPath(); g.roundRect(2, 98, 426, 222, 10); g.clip();
        duvar(g, 0, 430, 98, 108, 122, 174);
        const ac = (q) => { q.moveTo(0, 176); q.lineTo(392, 176); q.bezierCurveTo(338, 190, 284, 232, 268, 322); q.lineTo(0, 322); q.closePath(); };
        dol(g, [0, 174, 430, 150], '#7fb2da'); // plevral boşluk
        akcigerDol(g, ac, 176, 320);
        const kc = (q) => { q.moveTo(424, 174); q.bezierCurveTo(350, 190, 296, 240, 280, 322); q.lineTo(430, 322); q.lineTo(430, 174); q.closePath(); };
        dol(g, kc, dik(g, 174, 320, '#a14a3f', '#6f2a25')); doku(g, kc, 'kaba', { a: 0.35, mod: 'soft-light' });
        ciz(g, (q) => { q.moveTo(424, 174); q.bezierCurveTo(350, 190, 296, 240, 280, 322); }, '#e2a08f', 6); ciz(g, (q) => { q.moveTo(424, 174); q.bezierCurveTo(350, 190, 296, 240, 280, 322); }, '#8a3a30', 1.4);
        ciz(g, (q) => { q.moveTo(0, 175); q.lineTo(424, 175); }, '#fdf3e4', 3.2);
        // ışın
        const ac2 = { konveks: [50, 0.56], mikro: [19, 0.62], lineer: [68, 0] }[tip], yr = ac2[0], aci = ac2[1], sy = 99;
        const ap = aci ? sy - yr / Math.tan(aci) : -1e5, r0 = aci ? yr / Math.sin(aci) : 0;
        const isin = (q) => { if (aci) { q.arc(PX, ap, r0 + D, Math.PI / 2 - aci, Math.PI / 2 + aci); q.lineTo(PX - yr, sy); q.lineTo(PX + yr, sy); q.closePath(); } else q.rect(PX - yr, sy, yr * 2, D); };
        g.save(); g.globalAlpha = bos ? 0.35 : 1;
        dol(g, isin, dik(g, sy, sy + D, 'rgba(150,205,255,.62)', 'rgba(130,190,250,.1)'));
        g.save(); yol(g, isin); g.clip();
        const ar = 44 / f + 1.2;
        for (let d = ar; d < D; d += ar) ciz(g, (q) => { if (aci) q.arc(PX, ap, r0 + d, Math.PI / 2 - aci, Math.PI / 2 + aci); else { q.moveTo(PX - yr, sy + d); q.lineTo(PX + yr, sy + d); } }, '#ffffff', clamp(ar * 0.28, 0.8, 4), 0.85 * (1 - d / D) + 0.08);
        [105, 245].forEach((rx) => { const yon = (x) => (aci ? (x - PX) / (148 - ap) : 0); dol(g, (q) => { q.moveTo(rx - 24, 148); q.lineTo(rx + 24, 148); q.lineTo(rx + 24 + yon(rx + 24) * 200, 348); q.lineTo(rx - 24 + yon(rx - 24) * 200, 348); q.closePath(); }, 'rgba(25,14,22,.68)'); });
        g.restore(); g.restore();
        [105, 245, 385].forEach((x) => kemik(g, x, 146, 24, 17));
        g.restore(); ciz(g, (q) => q.roundRect(2, 98, 426, 222, 10), '#7a6a60', 1.4);
        prob(g, PX, 98, tip, { a: bos ? 0.4 : 1 });
        g.restore();
        // görüntü
        const sx = S.dar ? 2 : 448, ey = S.dar ? 300 : 24, sw = S.dar ? 172 : 190, sh = S.dar ? 168 : 190, pl = clamp(77 / (D * 1.18), 0.2, 0.75);
        ekranB(g, sx, ey, sw, sh, { pl, ad: f < 4 ? 'kaba' : f < 8.6 ? 'doku' : 'ince', kal: lerp(6, 1.8, (f - 1) / 11), kab: tip === 'konveks' ? [0.2, 0.8] : tip === 'mikro' ? [0.06, 0.94] : [0.1, 0.9], kr: tip === 'konveks' ? 0.09 : 0.11, derin: 0.86 });
        if (bos) dol(g, (q) => q.roundRect(sx, ey, sw, sh, 9), 'rgba(7,9,12,.62)');
        const L = (x, y) => [x * k, y * k];
        let s = bas(S, sx, ey - 8, 'Image on screen');
        s += et(S, ...L(S.dar ? 4 : 12, 206), 'Rib', { ok: L(98, 150) }) + et(S, ...L(S.dar ? 300 : 318, 137), 'Pleura', { a: 'middle', ok: L(322, 174) });
        s += et(S, ...L(14, 296), 'Lung') + et(S, ...L(420, 296), 'Liver', { a: 'end' }) + et(S, ...L(420, 244), 'Diaphragm', { a: 'end', ok: L(330.25, 223.25) });
        s += et(S, ...L(S.dar ? 428 : 422, 60), 'Pleural space', { a: 'end', ok: L(385, 180), r: 'mavi' });
        // çubuklar
        const cx = S.dar ? 190 : 448, cw = S.dar ? 164 : 190, cy = S.dar ? 336 : 250, u = (f - 1) / 11;
        [['Detail', lerp(0.14, 1, u), 'basic'], ['Depth', lerp(1, 0.2, u), 'accent']].forEach(([ad, v, r], i) => {
          const y = cy + i * (S.dar ? 58 : 42);
          s += bas(S, cx, y, ad) + `<rect x="${cx}" y="${y + 7}" width="${cw}" height="10" rx="5" style="fill:var(--line)"/><rect x="${cx}" y="${y + 7}" width="${S.f(cw * v)}" height="10" rx="5" style="fill:${S.renk(r)}"/>`;
        });
        return s;
      },
      metin: ({ f }) => (f < 5 ? `<b>1–5 MHz, low frequency.</b> Penetration increases: supradiaphragmatic structures such as the pleural space and lung are seen; pleural detail decreases. ${C1(1370)}`
        : f <= 7 ? `<b>5–7 MHz, examination with a single probe.</b> The small, curved tip allows imaging between two ribs; a 5 MHz microconvex probe is often used. ${C1(1370)}`
        : f < 10 ? `<b>Intermediate zone.</b> The book does not treat this range separately; in the drawing the nearest probe is shown faded. ${C1(1370)}`
        : `<b>10–12 MHz, linear probe.</b> Provides the most detailed view of the pleura and superficial signs of pneumothorax; the ribs cover a wide area, making it difficult to assess deep structures. ${C1(1370)}`)
    });
  };

  /* ================= 2 · altı bölge (resim) ================= */
  VIZ.yb09_bolge = (el) => SEKIL.cizim(el, {
    baslik: 'The six ultrasound zones of the right hemithorax in a supine patient',
    giris: `Tap a number: two anterior, two lateral, two posterior; the same six zones are examined on the other hemithorax too. ${C1(1370)}`,
    gorunumler: [{ ad: 'Right hemithorax', resim: '../img/yogun/09-bolge.webp', en: 1024, boy: 683, noktalar: [
      { x: 387, y: 208, ad: 'Upper anterior', metin: `The part of the anterior zone above the third intercostal space. ${C1(1370)}` },
      { x: 634, y: 215, ad: 'Lower anterior', metin: `The third intercostal space separates the two anterior zones. ${C1(1370)}` },
      { x: 385, y: 356, ad: 'Upper lateral', metin: `One of the two zones of the lateral chest wall. ${C1(1370)}` },
      { x: 643, y: 363, ad: 'Lower lateral', metin: `Sliding movement increases closer to the diaphragm. ${C1(1371)}` },
      { x: 378, y: 505, ad: 'Upper posterior', metin: `The posterior lung is also assessed on both sides. ${C1(1370)}` },
      { x: 650, y: 503, ad: 'Lower posterior', metin: `Effusion is best seen around the posterior axillary line. ${C2(1107)}` }
    ] }]
  });

  /* ================= 3 · normal akciğer ================= */
  VIZ.yb09_normal = (el) => sahne(el, {
    baslik: 'B-mode and M-mode in normal lung', vb: [640, 330], vbDar: [360, 486], hareket: true,
    secenek: { id: 's', ad: 'Sliding', liste: [{ d: 'var', ad: 'Sliding present' }, { d: 'yok', ad: 'No sliding' }] },
    param: [{ id: 'b', ad: 'Number of B-lines', min: 0, max: 2, adim: 1, deger: 0 }],
    ciz: (S, t, p, g) => {
      const var_ = p.s === 'var', faz = var_ ? 13 * sin((PI2 * t) / 4) : 0;
      const B = S.dar ? [1, 24, 358, 244] : [1, 26, 330, 300], M = S.dar ? [1, 300, 358, 182] : [350, 26, 289, 300];
      const e = ekranB(g, ...B, { faz, pl: 0.22, b: [{ u: 0.44 }, { u: 0.62 }].slice(0, p.b) });
      const P = ekranM(g, ...M, { pl: 0.22, kum: var_ ? [[0, 1]] : [], kay: t * 42 });
      const [x, y, w, h] = B, X = (u) => x + u * w, Y = (u) => y + u * h;
      let s = bas(S, x + 2, y - 9, 'B-mode') + bas(S, M[0] + 2, M[1] - 9, 'M-mode');
      s += et(S, X(0.03), Y(0.055), 'Rib', { ok: [X(0.13), Y(0.135)] });
      s += et(S, X(0.02), Y(0.93), S.dar ? 'Shadow' : 'Acoustic shadow');
      s += et(S, X(0.62), Y(0.07), 'Pleural line', { a: 'middle', ok: [X(0.52), e.py(X(0.52)) - 2], r: 'sari' });
      s += et(S, X(0.76), Y(0.555), 'A-line', { a: 'middle', ok: [X(0.7), Y(0.437)] });
      if (p.b) s += et(S, X(0.53), Y(0.82), 'B-line', { a: 'middle', ok: [X(0.44) + faz, Y(0.72)], r: 'yesil' });
      s += et(S, M[0] + M[2] / 2, (M[1] + P) / 2 + 3, 'Sky', { a: 'middle' });
      s += et(S, M[0] + M[2] / 2, P + (M[1] + M[3] - P) * 0.55, var_ ? 'Seashore' : 'Horizontal lines', { a: 'middle', r: var_ ? 'sari' : 'kirm' });
      return s;
    },
    metin: (p) => (p.s === 'var' ? `<b>Sliding present.</b> The pleural line shimmers; in M-mode a fixed “sky” forms above and a granular “seashore” below. ${C2(1106)}` : `<b>Sliding stopped.</b> When sliding stops, the seashore pattern also disappears; the area below the pleura also fills with horizontal lines. ${C2(1106)}`)
      + (p.b ? ` A B-line descends from the pleura to the bottom of the screen and erases the A-lines where it passes. It moves with the pleura during lung sliding. ${C1(1371)} 1–2 B-lines in an intercostal space may be normal. ${C2(1106)}` : ` A-lines repeat at even intervals beneath the pleura. ${C1(1371)} ${C2(1106)}`)
  });

  /* ================= 4 · akciğer noktası ================= */
  VIZ.yb09_nokta = (el) => {
    const kenar = (t) => lerp(390, 250, b01(t));
    return sahne(el, {
      baslik: 'Lung point and M-mode recording in pneumothorax', vb: [640, 400], vbDar: [360, 440], hareket: true,
      param: [{ id: 'k', ad: 'Probe position (pneumothorax → healthy lung)', min: 0, max: 100, adim: 1, deger: 50 }],
      ciz: (S, t, p, g) => {
        const W = S.w, kx = W / 640, yb = S.dar ? 212 : 216, px = lerp(70, 570, p.k / 100), E = kenar(t), ex = E * kx, b = b01(t);
        g.save(); g.beginPath(); g.roundRect(1, 92, W - 2, yb - 92, 10); g.clip();
        duvar(g, 0, W, 92, 100, 110, 136);
        dol(g, [0, 136, W, yb], dik(g, 136, yb, '#e6f1f8', '#b9d3e4')); // hava
        const ust = (q) => { q.moveTo(0, 192 - 8 * b); q.bezierCurveTo(ex * 0.45, 186 - 10 * b, ex * 0.78, 160, ex, 138); q.lineTo(W, 138); };
        const ak = (q) => { ust(q); q.lineTo(W, yb + 2); q.lineTo(0, yb + 2); q.closePath(); };
        akcigerDol(g, ak, 138, yb, { dx: -18 * b });
        ciz(g, ust, '#fff3ea', 3.4); ciz(g, ust, '#b2545a', 1.1, 0.9);
        ciz(g, (q) => { q.moveTo(0, 136); q.lineTo(W, 136); }, '#fffaf0', 3); ciz(g, (q) => { q.moveTo(0, 134.5); q.lineTo(W, 134.5); }, '#7c3b35', 1);
        const ix = px * kx; dol(g, [ix - 3, 93, 6, yb], dik(g, 93, yb, 'rgba(255,214,90,.95)', 'rgba(255,214,90,.25)'));
        g.restore(); ciz(g, (q) => q.roundRect(1, 92, W - 2, yb - 92, 10), '#7a6a60', 1.3);
        prob(g, ix, 92, 'mikro', { k: 0.8 });
        // M-mod: son 8 saniye; granüler bölge = akciğer kenarı prob çizgisini geçtiği anlar
        const my = yb + 34, mh = S.h - my - 4, N = 240, kum = []; let on = null;
        for (let i = 0; i <= N; i++) { const var_ = px >= 390 || kenar(t - 8 + (8 * i) / N) < px; if (var_ && on == null) on = i / N; if ((!var_ || i === N) && on != null) { kum.push([on, i / N]); on = null; } }
        const P = ekranM(g, 1, my, W - 2, mh, { pl: 0.26, kum, kay: t * (W / 8) });
        let s = bas(S, 3, my - 10, 'M-mode recording along the probe line');
        const sol = px > 320;
        s += et(S, S.dar ? 8 : 26, 156, S.dar ? 'Hava' : 'Pneumothorax (air)', { r: 'mavi' }) + et(S, W - 10, 196, S.dar ? 'Lung' : 'Lung in contact', { a: 'end' });
        s += et(S, sol ? 10 : W - 10, 72, 'Lung edge', { a: sol ? 'start' : 'end', ok: [ex, 140], r: 'sari' });
        const tam = kum.length === 1 && kum[0][0] === 0 && kum[0][1] === 1, ym = P + (my + mh - P) * 0.55;
        if (!kum.length) s += et(S, W / 2, ym, 'Barcode', { a: 'middle', r: 'kirm' });
        else if (tam) s += et(S, W / 2, ym, 'Seashore', { a: 'middle', r: 'sari' });
        else {
          kum.forEach(([a, c]) => { const x0 = a * W; if (a > 0.005) s += S.cizgi([[x0, P - 4], [x0, my + mh - 2]], { renk: '#F2C964', w: 1.8, kesik: true }); if ((c - a) * W > 92) s += et(S, ((a + c) / 2) * W, ym, 'Seashore', { a: 'middle', r: 'sari' }); if (a > 0.01 && x0 < W - 96) s += et(S, x0 + 3, P - 16, 'Inspiration'); });
          let o = 0; kum.concat([[1, 1]]).forEach(([a, c]) => { if ((a - o) * W > 84) s += et(S, ((a + o) / 2) * W, ym + 26, 'Barcode', { a: 'middle', r: 'kirm' }); o = c; });
        }
        return s;
      },
      metin: ({ k }) => (k <= 36 ? `<b>Over the pneumothorax: barcode.</b> There is no contact throughout respiration; no sliding, B-lines or lung pulse are seen. ${C1(1371)} In M-mode the whole field fills with horizontal lines. ${C2(1106)}`
        : k < 64 ? `<b>Lung point.</b> On inspiration the lung edge reaches the probe line and the barcode suddenly changes to a granular pattern; on expiration it reverts. ${C1('1370–1371')} Some studies using CT as the reference standard reported 100% specificity for the lung point. ${C2(1106)}`
        : `<b>Area in contact: seashore.</b> The two pleural layers touch throughout respiration; sliding continues. ${C2(1106)}`)
    });
  };

  /* ================= 5 · plevral efüzyon ================= */
  VIZ.yb09_efuzyon = (el) => sahne(el, {
    baslik: 'Fluid depth and sinusoid sign in pleural effusion', vb: [640, 350], vbDar: [360, 520], hareket: true,
    secenek: { id: 's', ad: 'Fluid', liste: [{ d: 'an', ad: 'Anechoic fluid' }, { d: 'ek', ad: 'With echogenic particles' }] },
    param: [{ id: 'd', ad: 'Greatest pleura–lung distance (schematic)', min: 0.5, max: 8, adim: 0.5, deger: 3, birim: 'cm' }],
    ciz: (S, t, p, g) => {
      const x = 1, y = 26, w = S.dar ? 358 : 420, h = S.dar ? 300 : 320, cm = S.dar ? 24 : 26, Py = y + 46, b = b01(t);
      const oyn = Math.min(p.d * cm * 0.35, 14), V = (tt) => Py + p.d * cm - oyn * b01(tt), v = V(t), k = clamp((p.d - 2.5) / 3.5, 0, 1), di = 10 * b;
      ekranAc(g, x, y, w, h);
      doku(g, [x, y, w, 48], 'doku', { a: 0.9 }); damarSerit(g, x, y, w, 46); dol(g, [x, y, w, 3], '#dfe6ec');
      const sivi = (xx, ww) => { dol(g, [xx, Py, ww, h], '#05070a'); if (p.s === 'ek') { const r = rast(17); for (let i = 0; i < ww * 0.75; i++) { const a = r() * PI2, x0 = xx + ((r() * ww + 5 * sin(t * 0.7 + a)) % ww), y0 = Py + 6 + r() * (h - 52) + 4 * sin(t * 0.9 + a * 2); dol(g, (q) => q.ellipse(x0, y0, 1 + r() * 1.5, 0.8 + r(), 0, 0, PI2), `rgba(225,232,238,${0.22 + r() * 0.45})`); } } };
      sivi(x, w);
      // akciğer dili
      const tx = x + w * lerp(0.74, 0.52, k), hb = lerp(h + 30, 92, k);
      const ust = (q) => { q.moveTo(x - 4, v); q.lineTo(tx - 60, v); q.bezierCurveTo(tx - 22, v, tx, v + 16, tx + 4, v + Math.min(hb * 0.5, 46)); };
      const dil = (q) => { ust(q); q.bezierCurveTo(tx + 2, v + hb * 0.75, tx - 50, v + hb, x + w * 0.2, v + hb); q.lineTo(x - 4, v + hb); q.closePath(); };
      dol(g, dil, '#0a0d10'); doku(g, dil, 'doku', { a: lerp(0.4, 1, k), dx: -6 * b, dy: v });
      if (k < 0.98) { g.save(); yol(g, dil); g.clip(); dol(g, [x, v, w, h], dik(g, v, v + 190, `rgba(235,240,246,${0.3 * (1 - k)})`, 'rgba(7,9,12,0)')); [0.2, 0.45].forEach((u) => { const bx = x + u * w + 6 * b; dol(g, (q) => { q.moveTo(bx - 2, v); q.lineTo(bx + 2, v); q.lineTo(bx + 8, y + h); q.lineTo(bx - 8, y + h); q.closePath(); }, `rgba(240,245,250,${0.6 * (1 - k)})`); }); g.restore(); }
      if (k > 0.4) { g.save(); g.globalAlpha = k; [[0.06, 0.4, 0.34, 0.45], [0.2, 0.42, 0.3, 0.24], [0.16, 0.42, 0.26, 0.68]].forEach(([a, c, d, e]) => parla(g, (q) => { q.moveTo(x + a * w, v + c * hb); q.quadraticCurveTo(x + (a + d) / 2 * w, v + ((c + e) / 2 + 0.03) * hb, x + d * w, v + e * hb); }, 2, 0.75)); g.restore(); }
      parla(g, ust, 2.8, 0.95);
      // diyafram + karaciğer
      const dy = (q) => { q.moveTo(x + w * 0.6 + di * 0.4, y + h + 4); q.bezierCurveTo(x + w * 0.68 + di, y + h * 0.62 + di, x + w * 0.82 + di, Py + 58 + di, x + w + 4, Py + 14); };
      const kc = (q) => { dy(q); q.lineTo(x + w + 4, y + h + 4); q.closePath(); };
      dol(g, kc, '#0a0d10'); doku(g, kc, 'doku', { a: 0.92, dx: di, dy: 70 + di });
      g.save(); yol(g, kc); g.clip(); [[0.84, 0.72, 13, 8], [0.93, 0.56, 9, 6], [0.78, 0.9, 10, 6]].forEach(([u, vv, a, c]) => { dol(g, (q) => q.ellipse(x + u * w + di, y + vv * h + di, a, c, -0.5, 0, PI2), '#0b0e12'); ciz(g, (q) => q.ellipse(x + u * w + di, y + vv * h + di, a, c, -0.5, 0, PI2), '#cfd7de', 1, 0.4); }); g.restore();
      parla(g, dy, 3.6, 1);
      parla(g, (q) => { q.moveTo(x, Py); q.lineTo(x + w, Py); }, 2.8, 1);
      ekranKapat(g, x, y, w, h);
      // M-mod: aynı derinlik ölçeği
      const mk = S.dar ? 0.5 : 1, mx = S.dar ? 1 : 436, my = S.dar ? 362 : 26, mw = S.dar ? 358 : 203, mh = S.dar ? 154 : 320, MP = my + 46 * mk;
      ekranAc(g, mx, my, mw, mh);
      doku(g, [mx, my, mw, 48 * mk], 'satir', { a: 0.9, dy: my, o: 0.9 }); dol(g, [mx, my, mw, 3], '#dfe6ec');
      dol(g, [mx, MP, mw, mh], '#05070a'); if (p.s === 'ek') doku(g, [mx, MP, mw, mh], 'satir', { a: 0.28, dy: 40, o: 1.1 });
      const dalga = (q) => { for (let i = 0; i <= 80; i++) { const xx = mx + (mw * i) / 80, yy = MP + (V(t - 8 + (8 * i) / 80) - Py) * mk; i ? q.lineTo(xx, yy) : q.moveTo(xx, yy); } };
      doku(g, (q) => { dalga(q); q.lineTo(mx + mw, my + mh); q.lineTo(mx, my + mh); q.closePath(); }, 'kum', { a: 0.85, dx: -t * (mw / 8) });
      parla(g, dalga, 2.8, 1); parla(g, (q) => { q.moveTo(mx, MP); q.lineTo(mx + mw, MP); }, 2.8, 1);
      ekranKapat(g, mx, my, mw, mh);
      let s = bas(S, x + 2, y - 9, 'B-mode, posterolateral') + bas(S, mx + 2, my - 9, 'M-mode');
      const ox = x + w * 0.3, e5 = Py + 5 * cm;
      s += S.cizgi([[x + 4, e5], [x + w - 4, e5]], { renk: '#F2C964', w: 1.6, kesik: true }) + et(S, x + w * 0.5, e5 + (p.d >= 4 && p.d <= 5 ? 15 : -15), '5 cm', { a: 'middle', r: 'sari' });
      if (v - Py > 22) s += S.ok([[ox, Py + 3], [ox, v - 3]], { renk: '#A9C6FF', w: 2, cift: true }); // solunumla değişen uç
      s += et(S, ox - 6, v - Py > 40 ? (Py + v) / 2 : Py - 16, ((v - Py) / cm).toFixed(2) + ' cm', { a: 'end', r: 'mavi' });
      s += et(S, x + w - 6, y + 22, 'Parietal pleura', { a: 'end', ok: [x + w * 0.66, Py] });
      if (p.d > 1.5) s += et(S, x + w * 0.6, Math.min(Py + 24, v - 12), 'Fluid', { a: 'middle', r: 'mavi' });
      s += et(S, x + 10, Math.min(v + 46, y + h - 48), 'Lung') + et(S, x + 8, y + h - 16, 'Visceral pleura', { ok: [x + w * 0.24, v] });
      s += et(S, x + w - 6, y + h - 16, 'Liver', { a: 'end' }) + et(S, x + w - 6, y + h * 0.72, 'Diaphragm', { a: 'end', ok: [x + w * 0.7625 + 0.8 * di + 0.5, y + h * 0.3575 + 47 + 0.75 * di] });
      s += et(S, mx + mw / 2, my + mh - 16, 'Sinusoid sign', { a: 'middle', r: 'sari' });
      return s;
    },
    metin: (p) => (p.d > 5 ? `<b>Greatest distance above 5 cm.</b> In the book, the measurement associated with a volume greater than 500 mL was taken from the anterior pleural line. The posterolateral section here shows movement. ${C2(1107)} The atelectatic lung may float in the fluid. ${C2(1107)} ` : `<b>5 cm and below.</b> The book gives no volume for these distances. ${C2(1107)} `)
      + (p.s === 'an' ? `Most transudates are anechoic, but some exudates can also be anechoic. ${C1(1371)} ` : `Echogenic material suggests an exudate or bleeding. ${C1(1371)} `) + `The respiratory movement of the lung within the fluid is the sinusoid sign in M-mode. ${C1(1371)}`
  });

  /* ================= 6 · B çizgisinden konsolidasyona ================= */
  VIZ.yb09_bcizgi = (el) => {
    const B = [[], [{ u: 0.36 }, { u: 0.63 }], [0.27, 0.42, 0.57, 0.72].map((u) => ({ u, w: 0.02 })), [0.27, 0.34, 0.41, 0.48, 0.55, 0.62, 0.69, 0.75].map((u, i) => ({ u, w: 0.05 + (i % 3) * 0.008, g: 0.72 })), []];
    const alveoller = []; { const r = rast(31); for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) alveoller.push([i * 41 - 10 + (j % 2) * 20 + (r() - 0.5) * 7, 64 + j * 35 + (r() - 0.5) * 6, 19 + r() * 3.5, r()]); }
    return sahne(el, {
      baslik: 'Loss of aeration and the ultrasound image', vb: [640, 342], vbDar: [360, 570],
      param: [{ id: 'n', ad: 'Loss of aeration, step', min: 1, max: 5, adim: 1, deger: 3, birim: '/ 5' }],
      ciz: (S, t, p, g) => {
        const n = p.n, x = 1, y = 26, w = S.dar ? 358 : 306, h = S.dar ? 250 : 312;
        g.save(); g.beginPath(); g.roundRect(x, y, w, h, 10); g.clip(); g.translate(x, y); const z = w / 306; g.scale(z, z);
        const oz = n >= 4 ? '#b3626a' : n === 3 ? '#c9868a' : '#d79a98';
        dol(g, [0, 0, 310, 330], oz); doku(g, [0, 0, 310, 330], 'kaba', { a: 0.3, mod: 'soft-light' });
        const sx = 152, sk = [7, 9, 24, 26, 26][n - 1];
        const dolum = [0, 0, 0, 0.55, 1][n - 1];
        alveoller.forEach(([ax, ay, r, q]) => {
          let cx = ax + (ax < sx ? -1 : 1) * (sk / 2 + 3); if (Math.abs(cx - sx) < r + sk / 2) return;
          const d = dolum && clamp(dolum + (dolum < 1 ? (q - 0.5) * 0.7 : 0), 0, 1);
          const yl = (k) => { k.moveTo(cx + r, ay); for (let i = 1; i <= 14; i++) { const a = (i / 14) * PI2, rr = r * (1 + 0.07 * sin(a * 3 + q * 9)); k.lineTo(cx + rr * Math.cos(a), ay + rr * 0.9 * sin(a)); } k.closePath(); };
          const hv = g.createRadialGradient(cx - 5, ay - 6, 2, cx, ay, r * 1.1); hv.addColorStop(0, '#ffffff'); hv.addColorStop(1, '#d6e6f1'); dol(g, yl, hv);
          if (d) { g.save(); yol(g, yl); g.clip(); const su = ay + r * 0.95 - d * 2 * r * 0.98; dol(g, (k) => { k.moveTo(cx - r * 1.2, su - 3); k.quadraticCurveTo(cx, su + 4, cx + r * 1.2, su - 3); k.lineTo(cx + r * 1.2, ay + r * 1.2); k.lineTo(cx - r * 1.2, ay + r * 1.2); k.closePath(); }, dik(g, ay - r, ay + r, '#9cc0e4', '#4d80b8')); g.restore(); }
          ciz(g, yl, '#9b4a50', 2.2); ciz(g, yl, '#f6cfc9', 0.9, 0.9);
        });
        // bronşiyol (her basamakta havalı)
        const br = [[(k) => { k.moveTo(236, 340); k.quadraticCurveTo(228, 250, 240, 190); }, 22], [(k) => { k.moveTo(240, 196); k.quadraticCurveTo(250, 150, 278, 122); }, 14], [(k) => { k.moveTo(239, 200); k.quadraticCurveTo(222, 160, 206, 132); }, 14]];
        br.forEach(([q, a]) => ciz(g, q, '#8f4147', a + 6)); br.forEach(([q, a]) => ciz(g, q, '#e9b3aa', a + 2.5)); br.forEach(([q, a]) => ciz(g, q, '#f2f8fc', a - 3));
        // interlobüler septum: ven + lenfatik, ödem
        const sp = (k) => { k.moveTo(sx - sk / 2 - 7, 34); k.quadraticCurveTo(sx - sk / 2, 46, sx - sk / 2, 70); k.lineTo(sx - sk / 2 - 1, 340); k.lineTo(sx + sk / 2 + 1, 340); k.lineTo(sx + sk / 2, 70); k.quadraticCurveTo(sx + sk / 2, 46, sx + sk / 2 + 7, 34); k.closePath(); };
        dol(g, sp, n >= 3 ? yat(g, sx - sk / 2, sx + sk / 2, '#e2bcc0', '#8fb9e2', '#e2bcc0') : '#efc4bb'); ciz(g, sp, '#94454c', 1.6);
        ciz(g, (k) => { k.moveTo(sx, 60); k.bezierCurveTo(sx + 3, 140, sx - 3, 230, sx, 340); }, '#3f66b4', n >= 3 ? 7 : 4); ciz(g, (k) => { k.moveTo(sx - 1, 60); k.bezierCurveTo(sx + 2, 140, sx - 4, 230, sx - 1, 340); }, '#9db8ea', 1.2, 0.8);
        // plevra
        dol(g, [0, 0, 310, 24], dik(g, 0, 24, '#a9493f', '#c8685c')); dol(g, [0, 24, 310, 10], dik(g, 24, 34, '#fff6ea', '#e6b9a8')); ciz(g, (k) => { k.moveTo(0, 29); k.lineTo(310, 29); }, '#a35a50', 1);
        g.restore(); ciz(g, (q) => q.roundRect(x, y, w, h, 10), '#7a6a60', 1.3);
        const ex = S.dar ? 1 : 326, ey = S.dar ? 306 : 26, ew = S.dar ? 358 : 313, eh = S.dar ? 260 : 312, pl = 0.2;
        const e = ekranB(g, ex, ey, ew, eh, { pl, a: n === 1 ? 1 : n === 2 ? 0.8 : 0.12, b: B[n - 1], kons: n === 5 });
        const X = (u) => ex + u * ew, Y = (u) => ey + u * eh, q = (a, b) => [x + a * z, y + b * z];
        let s = bas(S, x + 2, y - 9, 'Lung beneath the pleura') + bas(S, ex + 2, ey - 9, 'B-mode, between two ribs');
        s += et(S, ...q(8, 13), 'Pleura', { ok: q(72, 29) });
        s += et(S, ...q(8, S.dar ? 196 : 292), 'Interlobular septum', { ok: q(sx, S.dar ? 160 : 240), r: n === 3 ? 'sari' : 'ak' });
        s += et(S, ...q(6, 62), n >= 4 ? 'Alveolar fluid' : 'Aerated alveolus', { ok: q(alveoller[10][0] - sk / 2 - 3, alveoller[10][1] + (n >= 4 ? 13 : 0)), r: n >= 4 ? 'mavi' : 'ak' });
        s += et(S, ...q(300, S.dar ? 196 : 292), 'Airway', { a: 'end', ok: q(S.dar ? 232 : 235, S.dar ? 182 : 250) });
        if (n <= 2) s += et(S, X(0.74), Y(0.5), 'A-line', { a: 'middle', ok: [X(0.72), Y(0.4)] });
        if (n === 2 || n === 3) s += et(S, X(0.5), Y(0.9), 'B-line', { a: 'middle', ok: [X(n === 2 ? 0.36 : 0.42), Y(0.78)], r: 'yesil' });
        if (n === 3) s += S.ok([[X(0.42), Y(0.6)], [X(0.57), Y(0.6)]], { renk: '#F2C964', w: 2, cift: true }) + et(S, X(0.495), Y(0.51), '≤ 7 mm', { a: 'middle', r: 'sari' });
        if (n === 4) s += et(S, X(0.5), Y(0.9), 'Confluent B-lines', { a: 'middle', r: 'yesil' });
        if (n === 5) s += et(S, X(0.04), Y(0.9), 'Air bronchogram', { ok: [X(0.5), Y(0.68)], r: 'sari' }) + et(S, X(0.97), Y(0.4), 'Vessel', { a: 'end', ok: [X(0.681), Y(0.81)] });
        return s;
      },
      metin: ({ n }) => [`<b>Normal aeration.</b> In this example there are A-lines beneath the pleura. ${C1(1371)} ${C2(1106)}`,
        `<b>1–2 B-lines.</b> May be normal in one intercostal space, especially in dependent areas. ${C2(1106)}`,
        `<b>According to C1, at least three B-lines indicate a positive zone.</b> ${C1(1371)} The interlobular septum is thickened by oedema. ${C2(1107)} In the example in the book the spacing is 7 mm or less. ${C1(1370)}`,
        `<b>Confluent B-lines: alveolar syndrome.</b> Fluid spills into the alveoli; severe pulmonary oedema or diffuse alveolar haemorrhage is considered. ${C2(1107)}`,
        `<b>Consolidation.</b> When the alveoli lose aeration, sound passes through the tissue. ${C2(1107)} Air bronchograms and vessels can be made out, and the lung may resemble the liver (hepatisation). ${C2(1107)}`][n - 1]
    });
  };

  /* ================= 7 · BLUE karar ağacı ================= */
  VIZ.yb09_blue = (el) => {
    const A = { // ad, soru, düğüm yeri (geniş), seçenekler
      kok: { soru: ['Anterior finding?'], uz: 'If an A/B or C profile is present anteriorly, choose the middle branch; otherwise choose the right or left branch according to sliding.', x: 400, y: 36, s: [['Sliding present', 'on', 'kumsal'], ['A/B or C', 'y4', 'cp'], ['No sliding', 'kayip', 'barkod']] },
      on: { soru: ['Anterior profile?'], uz: 'Sliding is present. Which profile is seen in the anterior zones?', x: 134, y: 136, s: [['B profile', 'y0', 'bp'], ['A profile', 'ven', 'ap']] },
      ven: { soru: ['Vein?'], uz: 'A profile. What is found on the venous examination?', x: 220, y: 222, s: [['Thrombosed', 'y1', 'pihti'], ['Patent', 'plaps', 'acik']] },
      plaps: { soru: ['PLAPS?'], uz: 'The vein is patent. Is there posterolateral alveolar and/or pleural syndrome (PLAPS)?', x: 290, y: 308, s: [['Present', 'y2', 'plaps'], ['Absent', 'y3', 'ap']] },
      kayip: { soru: ['Anterior profile?'], uz: 'Sliding has disappeared. What is seen in the anterior zones?', x: 594, y: 136, s: [['Multiple B-lines', 'y5', 'bp'], ['A-lines', 'nok', 'ap']] },
      nok: { soru: ['Lung', 'point?'], uz: 'A-lines. Is there a lung point?', x: 664, y: 242, s: [['Present', 'y6', 'nokta'], ['Absent', 'y7', 'barkod']] }
    };
    const Y = [['Pulmonary', 'oedema'], ['Pulmonary', 'emboli'], ['Pneumonia'], ['COPD or', 'asthma'], ['Pneumonia'], ['Pneumonia'], ['Pneumo-', 'thorax'], ['Other diagnostic', 'methods']];
    const YX = [48, 148, 244, 336, 430, 524, 618, 712], SON = ['Pulmonary oedema', 'Pulmonary embolism', 'Pneumonia', 'COPD or asthma', 'Pneumonia', 'Pneumonia', 'Pneumothorax', 'Other diagnostic methods'];
    let yolu = ['kok'], sec = [];
    el.classList.add('sk');
    el.innerHTML = '<div class="sk-svgw"></div><div class="yb09-alan"></div><div class="btn-row"><button type="button" class="btn ghost" data-e="geri">← Back</button><button type="button" class="btn ghost" data-e="bas">↺ Restart</button></div>';
    const svgw = el.querySelector('.sk-svgw'), alan = el.querySelector('.yb09-alan'), viz = el.closest('.viz'), cap = viz && viz.querySelector('.viz-cap');
    const mini = (cv, tur) => {
      const W = 170, H = 108; cv.width = W * 2; cv.height = H * 2; const g = cv.getContext('2d'); g.scale(2, 2); g.lineJoin = g.lineCap = 'round';
      const B = (o) => ekranB(g, 1, 1, W - 2, H - 2, { pl: 0.26, kal: 2, ...o });
      if (tur === 'kumsal') ekranM(g, 1, 1, W - 2, H - 2, { pl: 0.28, kum: [[0, 1]] });
      else if (tur === 'barkod') ekranM(g, 1, 1, W - 2, H - 2, { pl: 0.28 });
      else if (tur === 'nokta') ekranM(g, 1, 1, W - 2, H - 2, { pl: 0.28, kum: [[0.12, 0.42], [0.66, 0.94]] });
      else if (tur === 'bp') B({ a: 0.1, b: [0.3, 0.43, 0.57, 0.7].map((u) => ({ u, w: 0.024 })) });
      else if (tur === 'cp') B({ kons: true });
      else if (tur === 'plaps') {
        ekranAc(g, 1, 1, W - 2, H - 2); doku(g, [0, 0, W, 24], 'doku', { a: 0.9 }); parla(g, (q) => { q.moveTo(0, 24); q.lineTo(W, 24); }, 2);
        const dl = (q) => { q.moveTo(-4, 52); q.lineTo(56, 50); q.bezierCurveTo(92, 52, 96, 76, 70, 84); q.lineTo(-4, 92); q.closePath(); }; doku(g, dl, 'doku', { a: 1 }); parla(g, dl, 1.6, 0.8);
        const kc = (q) => { q.moveTo(100, 112); q.bezierCurveTo(112, 70, 140, 48, 174, 34); q.lineTo(174, 112); q.closePath(); }; doku(g, kc, 'doku', { a: 0.9, dy: 40 }); parla(g, (q) => { q.moveTo(100, 112); q.bezierCurveTo(112, 70, 140, 48, 174, 34); }, 2.6);
        ekranKapat(g, 1, 1, W - 2, H - 2);
      } else if (tur === 'pihti' || tur === 'acik') {
        ekranAc(g, 1, 1, W - 2, H - 2); doku(g, [0, 0, W, H], 'doku', { a: 0.75 }); damarSerit(g, 0, 0, W, 34);
        venKesit(g, 108, 66, 33, 25, tur === 'pihti'); arterKesit(g, 46, 62, 17);
        ekranKapat(g, 1, 1, W - 2, H - 2);
      } else B({});
    };
    const elmas = (S, x, y, soru, durum) => { const a = S.dar ? 78 : soru.length > 1 ? 66 : 55, b = S.dar ? 34 : soru.length > 1 ? 34 : 30; return `<path d="M${x} ${y - b}L${x + a} ${y}L${x} ${y + b}L${x - a} ${y}Z" style="fill:${S.renk(durum === 'simdi' ? 'accent-soft' : 'paper')};stroke:${S.renk(durum ? 'accent' : 'muted')};stroke-width:${durum ? 2.6 : 1.2}"/>` + S.t(x, y + 5 - (soru.length - 1) * 8, soru, { a: 'middle', c: durum ? 'b k' : 'k m', lh: 16 }); };
    const yaprak = (S, x, y, ad, on, w = 88) => S.kutu(x - w / 2, y, w, 46, { renk: on ? 'clin' : 'muted', dolgu: on ? 'clin-soft' : 'paper', w: on ? 2.8 : 1.4 }) + S.t(x, y + (ad.length > 1 ? 20 : 28), ad, { a: 'middle', c: on ? 'b k' : 'k m', lh: 16 });
    const draw = () => {
      const dar = el.clientWidth > 0 && el.clientWidth < 620, S = SEKIL.yardim(dar), son = yolu[yolu.length - 1], bitti = son[0] === 'y' && son.length === 2;
      let s = '', W = 760, H = 448;
      if (!dar) {
        const dallar = (onlar) => { for (const id in A) { const n = A[id]; n.s.forEach(([ad, hd], i) => {
          const gecti = yolu.includes(id) && sec[yolu.indexOf(id)] === i; if (gecti === onlar) cizDal(n, ad, hd, gecti); }); } };
        const cizDal = (n, ad, hd, on) => {
          const yp = hd[0] === 'y' && hd.length === 2, hx = yp ? YX[+hd[1]] : A[hd].x, hy = yp ? 392 : A[hd].y - 30, dx = hx - n.x, kx = n.x + Math.sign(dx) * Math.min(55, Math.abs(dx));
          const pts = Math.abs(dx) < 2 ? [[n.x, n.y + 30], [hx, hy]] : Math.abs(dx) < 56 ? [[n.x, n.y + 30], [n.x, n.y + 38], [hx, n.y + 38], [hx, hy]] : [[kx, n.y], [hx, n.y], [hx, hy]];
          s += S.ok(pts, { renk: on ? 'accent' : 'muted', w: on ? 3.4 : 1.3, soluk: false });
          const ly = Math.abs(dx) < 56 ? n.y + (Math.abs(dx) < 2 ? 56 : 58) : n.y + (n === A.kok ? 44 : 32), lw = ad.length * 7.1 + 10;
          s += `<rect x="${hx - lw / 2}" y="${ly - 10}" width="${lw}" height="20" rx="6" style="fill:${S.renk(on ? 'accent-soft' : 'paper')};stroke:${S.renk(on ? 'accent' : 'muted')};stroke-width:1"/>` + S.t(hx, ly + 5, ad, { a: 'middle', c: on ? 'b k' : 'k m' });
        };
        dallar(false); dallar(true);
        for (const id in A) s += elmas(S, A[id].x, A[id].y, A[id].soru, id === son ? 'simdi' : yolu.includes(id) ? 'gecti' : '');
        Y.forEach((ad, i) => { s += yaprak(S, YX[i], 392, ad, son === 'y' + i); });
        s += S.t(6, 22, '90.5% accuracy', { c: 'b k' }) + S.t(6, 40, 'Not a definitive diagnosis', { c: 'k m' });
      } else {
        W = 360; let y = 40;
        yolu.forEach((id, i) => {
          if (id[0] === 'y' && id.length === 2) { s += yaprak(S, 180, y - 34, [SON[+id[1]]], true, 230); y += 24; }
          else {
            s += elmas(S, 180, y, A[id].soru, id === son ? 'simdi' : 'gecti');
            if (i < yolu.length - 1) { const ad = A[id].s[sec[i]][0], lw = ad.length * 8.4 + 14; s += S.ok([[180, y + 34], [180, y + 70]], { renk: 'accent', w: 3 }) + `<rect x="196" y="${y + 39}" width="${lw}" height="24" rx="7" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:1.2"/>` + S.t(196 + lw / 2, y + 56, ad, { a: 'middle', c: 'b k' }); y += 106; }
            else y += 40;
          }
        });
        s += S.t(4, 16, ['90.5%', 'accuracy'], { c: 'b k' }); H = y + 4;
      }
      svgw.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="sk-svg" role="img" aria-label="BLUE protocol decision tree">${s}</svg>`;
      if (bitti) alan.innerHTML = `<div class="yb09-sonuc">${SON[+son[1]]}</div>`;
      else {
        alan.innerHTML = `<p class="yb09-sor" style="text-align:center">${A[son].uz}</p><div class="yb09-secim${A[son].s.length === 3 ? ' uc' : ''}">${A[son].s.map(([ad], i) => `<button type="button" data-i="${i}"><canvas aria-hidden="true"></canvas><span>${ad}</span></button>`).join('')}</div>`;
        alan.querySelectorAll('canvas').forEach((c, i) => mini(c, A[son].s[i][2]));
      }
      el.querySelector('[data-e="geri"]').disabled = el.querySelector('[data-e="bas"]').disabled = yolu.length === 1;
      let m;
      if (bitti) m = `<b>${SON[+son[1]]}.</b> Path taken: ${sec.map((k, i) => A[yolu[i]].s[k][0]).join(' → ')}. The algorithm does not give a definitive diagnosis. ${C1(1371)}`;
      else if (son === 'kok') m = `Choose a finding. The images are examples of the seashore, anterior consolidation (C profile) and barcode respectively. For the middle branch see the Atlas note. ${C1(1371)}`;
      else if (son === 'plaps') m = `<b>PLAPS</b> = posterolateral alveolar and/or pleural syndrome; in the book’s figure this step is “Stage 3”. ${C1(1371)}`;
      else if (son === 'ven') m = `<b>Venous assessment.</b> A thrombosed vein suggests pulmonary embolism. If the vein is patent, check for PLAPS. ${C1(1371)}`;
      else if (son === 'nok') m = `A <b>lung point</b> suggests pneumothorax. If absent, use other diagnostic methods. ${C1(1371)}`;
      else m = son === 'on' ? `<b>Sliding present.</b> A B profile suggests pulmonary oedema. An A profile calls for venous assessment. ${C1(1371)}` : `<b>Sliding lost.</b> Multiple B-lines suggest pneumonia. If A-lines are present, look for a lung point. ${C1(1371)}`;
      if (cap) cap.innerHTML = window.REF ? window.REF(m) : m;
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.e === 'bas') { yolu = ['kok']; sec = []; } else if (b.dataset.e === 'geri') { if (yolu.length > 1) { yolu.pop(); sec.pop(); } }
      else if (b.dataset.i) { const n = A[yolu[yolu.length - 1]], i = +b.dataset.i; sec.push(i); yolu.push(n.s[i][1]); } else return;
      draw();
    });
    let sonD = null; const ro = window.ResizeObserver ? new ResizeObserver(() => { const d = el.clientWidth < 620; if (d !== sonD) { sonD = d; draw(); } }) : null;
    draw(); sonD = el.clientWidth < 620; if (ro) ro.observe(el);
    return () => { if (ro) ro.disconnect(); };
  };

  /* ================= damar kesitleri (8, 9, BLUE) ================= */
  function arterKesit(g, x, y, r) {
    dol(g, (q) => q.ellipse(x, y, r, r, 0, 0, PI2), '#06080b');
    parla(g, (q) => q.ellipse(x, y, r, r, 0, 0, PI2), 3.6, 0.75); ciz(g, (q) => q.ellipse(x, y, r - 3, r - 3, 0, 0, PI2), '#0b0e12', 1.4); ciz(g, (q) => q.ellipse(x, y, r - 4.6, r - 4.6, 0, 0, PI2), '#e8edf2', 1, 0.8);
  }
  function venKesit(g, x, y, rx, ry, pihti) {
    if (ry <= 0) { parla(g, (q) => { q.moveTo(x - rx, y); q.quadraticCurveTo(x, y + 4, x + rx, y); }, 2.4, 1); return; }
    const v = (q) => q.ellipse(x, y, rx, ry, 0, 0, PI2);
    dol(g, v, '#06080b');
    if (pihti) { const c = (q) => q.ellipse(x - rx * 0.04, y + ry * 0.04, rx * 0.88, ry * 0.86, 0, 0, PI2); doku(g, c, 'kaba', { a: 0.95, dx: x, dy: y, o: 0.45 }); ciz(g, c, '#cfd6dd', 1, 0.45); }
    parla(g, v, 1.7, 0.75);
  }

  /* ================= 8 · damar yolu ================= */
  VIZ.yb09_damar = (el) => sahne(el, {
    baslik: 'Short-axis and long-axis views in ultrasound-guided vascular access', vb: [640, 344], vbDar: [360, 590],
    secenek: { id: 'e', ad: 'Axis', liste: [{ d: 'k', ad: 'Short axis · out-of-plane' }, { d: 'u', ad: 'Long axis · in-plane' }] },
    param: [{ id: 's', ad: 'Needle depth (skin → posterior wall)', min: 0, max: 100, adim: 1, deger: 60 }],
    ciz: (S, t, p, g) => {
      const kisa = p.e === 'k', k = S.dar ? 360 / 310 : 1, cx = 130, sk = 112, yV1 = sk + 76, yV2 = yV1 + 54; // damar üst/alt
      const yK = yV1 + 18, eg = (yK - sk) / 115, ny = (x) => sk + (245 - x) * eg, uy = lerp(sk - 6, yV2 + 9, p.s / 100), ux = 245 - (uy - sk) / eg, arka = uy >= yV2, lum = uy > yV1 && !arka;
      g.save(); g.scale(k, k);
      g.save(); g.beginPath(); g.roundRect(1, sk, 308, 206, 10); g.clip();
      duvar(g, 0, 310, sk, sk + 11, sk + 42, sk + 210);
      dol(g, [0, yV2 + 8, 310, 100], 'rgba(70,20,20,.22)');
      // ven borusu (uzunlamasına)
      dol(g, [0, yV1 - 5, 310, yV2 - yV1 + 10], dik(g, yV1 - 5, yV2 + 5, '#7b96cf', '#c3d0ee', '#5e7bbd')); dol(g, [0, yV1, 310, yV2 - yV1], dik(g, yV1, yV2, '#3a4f97', '#5570bd', '#2c3c7c'));
      const r = rast(8); for (let i = 0; i < 34; i++) { const hx = r() * 310, hy = yV1 + 7 + r() * (yV2 - yV1 - 14); dol(g, (q) => q.ellipse(hx, hy, 4.2, 2.6, r() * 3, 0, PI2), '#9d3344'); dol(g, (q) => q.ellipse(hx, hy, 1.8, 1, 0, 0, PI2), '#6f1f30'); }
      if (arka) { ciz(g, (q) => { q.moveTo(ux - 34, yV2 + 2); q.lineTo(ux + 34, yV2 + 2); }, '#ff5566', 8, 0.9); }
      // ultrason düzlemi
      if (kisa) { dol(g, [cx - 5, sk, 10, 210], dik(g, sk, sk + 206, 'rgba(255,220,110,.85)', 'rgba(255,220,110,.35)')); }
      else dol(g, [cx - 58, sk, 116, 210], dik(g, sk, sk + 206, 'rgba(255,220,110,.5)', 'rgba(255,220,110,.12)'));
      g.restore(); ciz(g, (q) => q.roundRect(1, sk, 308, 206, 10), '#7a6a60', 1.3);
      prob(g, cx, sk, kisa ? 'yan' : 'lineer', { k: kisa ? 0.95 : 0.8 });
      // iğne
      const bxU = ux + 184, byU = uy - 184 * eg, n = Math.hypot(1, eg), nx = eg / n, nyy = 1 / n;
      g.save(); yol(g, [0, 0, 310, 330]); g.clip();
      ciz(g, (q) => { q.moveTo(ux + 4, uy - 4 * eg); q.lineTo(bxU, byU); }, '#4e5862', 5.4); ciz(g, (q) => { q.moveTo(ux + 4, uy - 4 * eg); q.lineTo(bxU, byU); }, '#e9eef3', 3); dol(g, (q) => { q.moveTo(ux, uy); q.lineTo(ux + 9 + nx * 2.4, uy - 9 * eg + nyy * 2.4); q.lineTo(ux + 9 - nx * 2.4, uy - 9 * eg - nyy * 2.4); q.closePath(); }, '#e9eef3');
      const hb = (a, c, gn) => (q) => { q.moveTo(bxU + a + nx * gn, byU - a * eg + nyy * gn); q.lineTo(bxU + c + nx * gn, byU - c * eg + nyy * gn); q.lineTo(bxU + c - nx * gn, byU - c * eg - nyy * gn); q.lineTo(bxU + a - nx * gn, byU - a * eg - nyy * gn); q.closePath(); };
      dol(g, hb(0, 13, 6), '#3f86cf'); ciz(g, hb(0, 13, 6), '#235a94', 1.2); dol(g, hb(13, 70, 9), 'rgba(226,236,244,.95)'); ciz(g, hb(13, 70, 9), '#5c6a77', 1.4);
      g.restore(); g.restore();
      // ekran
      const sx = S.dar ? 1 : 330, sy = S.dar ? 396 : 26, sw = S.dar ? 358 : 309, sh = S.dar ? 190 : 292, z = sh / 180, Yd = (yy) => sy + (yy - sk) * z, mx = sx + sw * (kisa ? 0.6 : 0.5), ht = (yV2 - yV1) / 2 * z, my = Yd((yV1 + yV2) / 2);
      ekranAc(g, sx, sy, sw, sh); doku(g, [sx, sy, sw, sh], 'ince', { a: 0.78 }); damarSerit(g, sx, sy, sw, (yV1 - sk) * z); dol(g, [sx, sy, sw, 3], '#dfe6ec');
      dol(g, [sx, Yd(yV2), sw, sh], dik(g, Yd(yV2), sy + sh, 'rgba(230,238,245,.12)', 'rgba(7,9,12,.5)'));
      const X = (xx) => sx + ((xx - (cx - 58)) / 116) * sw, gor = kisa && uy >= yK, adim = {};
      if (kisa) {
        venKesit(g, mx, my, ht * 1.35, ht, false); arterKesit(g, sx + sw * 0.22, my + ht * 0.3, ht * 0.72);
        if (gor) { const dy = Yd(yK); dol(g, (q) => { q.moveTo(mx - 3, dy); q.lineTo(mx + 3, dy); q.lineTo(mx + 7, sy + sh); q.lineTo(mx - 7, sy + sh); q.closePath(); }, 'rgba(4,6,8,.55)'); [0, 1, 2].forEach((i) => parla(g, (q) => { q.moveTo(mx - 5 + i, dy + i * 7); q.lineTo(mx + 5 - i, dy + i * 7); }, 4 - i, 1 - i * 0.33)); adim.n = [mx, dy]; }
        if (arka) ciz(g, (q) => q.ellipse(mx, my, ht * 1.35, ht, 0, 0.9, 2.24), '#ff5566', 3.5);
      } else {
        dol(g, [sx, Yd(yV1), sw, (yV2 - yV1) * z], '#06080b');
        [yV1, yV2].forEach((yy) => parla(g, (q) => { q.moveTo(sx, Yd(yy)); q.lineTo(sx + sw, Yd(yy)); }, 2.4, 0.95));
        if (arka) ciz(g, (q) => { q.moveTo(X(ux) - 46, Yd(yV2)); q.lineTo(X(ux) + 46, Yd(yV2)); }, '#ff5566', 5);
        if (ux < cx + 58) { const a = [sx + sw + 4, Yd(ny(cx + 58)) - 2], b = [X(ux), Yd(uy)]; [1, 2].forEach((i) => ciz(g, (q) => { q.moveTo(a[0], a[1] + i * 9); q.lineTo(b[0] + 4, b[1] + i * 9); }, '#e8eef4', 1.4, 0.4 / i)); parla(g, (q) => { q.moveTo(...a); q.lineTo(...b); }, 3.4, 1); parla(g, (q) => q.arc(b[0], b[1], 1.6, 0, PI2), 3.4, 1); adim.u = b; }
      }
      ekranKapat(g, sx, sy, sw, sh);
      const L = (a, b) => [a * k, b * k];
      let s = bas(S, sx + 2, sy - 9, 'Image on screen');
      s += et(S, ...L(5, sk + 190), 'Vein', { ok: L(30, yV1 + 34) }) + et(S, ...L(305, sk + 190), 'Posterior wall', { a: 'end', ok: L(252, yV2 + 2), r: arka ? 'kirm' : 'ak' });
      s += et(S, ...L(cx, sk + 190), S.dar ? 'Beam plane' : 'Ultrasound plane', { a: 'middle', r: 'sari' }) + et(S, ...L(5, sk + 62), 'Needle tip', { ok: L(ux, uy), r: arka ? 'kirm' : 'ak' });
      if (kisa) { s += et(S, mx, sy + 24, 'Vein', { a: 'middle', ok: [mx + (gor ? ht * 0.8 : 0), my - ht * (gor ? 0.45 : 0.4)] }) + et(S, sx + sw * 0.22, sy + 24, 'Artery', { a: 'middle', ok: [sx + sw * 0.22, my] }); s += gor ? et(S, sx + sw - 6, sy + sh - 16, 'Needle section: dot only', { a: 'end', ok: adim.n, r: 'sari' }) : et(S, sx + sw - 6, sy + sh - 16, 'Needle not yet in the plane', { a: 'end' }); }
      else { s += et(S, sx + sw - 6, Yd(yV2) - 15, 'Vein lumen', { a: 'end' }) + et(S, sx + 8, sy + sh - 16, 'Posterior wall', { ok: [sx + 60, Yd(yV2)], r: arka ? 'kirm' : 'ak' }); s += adim.u ? et(S, sx + sw * 0.32, sy + 24, 'Needle tip', { a: 'middle', ok: adim.u, r: arka ? 'kirm' : 'sari' }) : et(S, sx + sw * 0.5, sy + 24, 'Needle not yet in the field of view', { a: 'middle' }); }
      return s;
    },
    metin: (p) => {
      const uy = lerp(106, 251, p.s / 100), yer = uy > 247 ? 'Tip <b>has passed through the posterior wall</b>.' : uy >= 242 ? 'Tip <b>at the posterior wall</b>.' : uy > 188 ? 'Tip <b>in the vein lumen</b>.' : uy < 112 ? 'Tip <b>above the skin</b>.' : 'Tip <b>in the tissue in front of the vein</b>.';
      return p.e === 'k' ? `${yer} In this model the dot in the short axis shows where the needle crosses the plane. Surrounding structures (the artery) are visible and less training is needed; in some studies the success rate is higher. ${C2('1105–1106')}`
        : `${yer} In the long axis the shaft and tip of the needle entering the field of view can be followed together. ${C2("1105–1106")} Posterior wall puncture may be reduced. ${C2('1105–1106')}`;
    }
  });

  /* ================= 9 · sıkıştırma testi ================= */
  VIZ.yb09_dvt = (el) => sahne(el, {
    baslik: 'Compression test with the probe', vb: [640, 380], vbDar: [360, 392], hareket: true,
    secenek: { id: 'v', ad: 'Vein', liste: [{ d: 'a', ad: 'Patent vein' }, { d: 'p', ad: 'Thrombosed vein' }] },
    param: [{ id: 'b', ad: 'Probe pressure', min: 0, max: 100, adim: 1, deger: 35 }],
    ciz: (S, t, p, g) => {
      const pih = p.v === 'p', c = clamp(p.b / 70, 0, 1), W = S.dar ? 244 : 412, x = 1, yt = 92, iner = p.b * 0.3, y = yt + iner, alt = S.h - 4, h = alt - yt;
      ekranAc(g, x, yt, W, h); dol(g, [x, yt, W, h], '#07090c');
      const cm = S.dar ? 0.78 : 1, vy = y + (pih ? lerp(118, 102, c) : lerp(118, 96, c)), kk = 1 - p.b * 0.0022;
      doku(g, [x, y, W, h], 'doku', { a: 0.8, dy: y * 0.6 });
      g.save(); g.translate(x, y); g.scale(1, kk);
      [[16, 0.6], [30, 0.35], [56, 0.45], [70, 0.28], [196, 0.34], [214, 0.26]].forEach(([dy, al], i) => ciz(g, (q) => { for (let u = 0; u <= 1.01; u += 0.08) { const px = u * W, py = dy + 4 * sin(u * 4.4 + i * 1.7); u ? q.lineTo(px, py) : q.moveTo(px, py); } }, '#e6ebf0', i < 1 ? 2.2 : 1.5, al)); g.restore();
      dol(g, [x, y, W, 3], '#dfe6ec');
      const nb = 1 + 0.05 * Math.max(0, sin(PI2 * t * 1.2)), ax = x + W * 0.3, ay = vy + 6, ar = 27 * cm * nb, vx = x + W * 0.64;
      const ry = pih ? lerp(34, 30, c) * cm : 34 * cm * Math.max(0, 1 - Math.pow(c, 1.15)), rx = pih ? lerp(42, 45, c) * cm : lerp(42, 52, c) * cm;
      if (ry > 0) dol(g, (q) => { q.moveTo(vx - rx * 0.8, vy); q.lineTo(vx + rx * 0.8, vy); q.lineTo(vx + rx * 0.85, alt); q.lineTo(vx - rx * 0.85, alt); q.closePath(); }, pih ? 'rgba(220,230,240,.03)' : `rgba(220,230,240,${0.11 * (1 - c)})`);
      venKesit(g, vx, vy, rx, ry, pih); arterKesit(g, ax, ay, ar);
      ekranKapat(g, x, yt, W, h);
      prob(g, x + W / 2, y + 2, 'lineer', { k: S.dar ? 0.9 : 0.96 });
      // bacak kemikleri ve derin ven
      const bx = S.dar ? 306 : 552, by = S.dar ? 20 : 20, z = (S.h - 34) / 350, Z = (a, b) => [bx + a * z * (S.dar ? 0.82 : 1.1), by + b * z], yl = (pp) => (q) => pp.forEach((v, i) => (i === 0 ? q.moveTo(...Z(v[0], v[1])) : q.bezierCurveTo(...Z(v[0], v[1]), ...Z(v[2], v[3]), ...Z(v[4], v[5]))));
      const kmk = (f2, y1, y2) => { dol(g, f2, yat(g, bx - 22, bx + 24, '#f8efd9', '#e3d0a5', '#b79d6c')); ciz(g, f2, '#8a7447', 1.4); };
      kmk(yl([[-26, 0], [-34, 2, -36, 14, -26, 18], [-14, 24, -10, 30, -10, 48], [-8, 90, -8, 120, -10, 146], [-12, 160, -24, 166, -22, 178], [-20, 188, -4, 186, 0, 181], [4, 186, 20, 188, 22, 178], [24, 166, 12, 160, 10, 146], [8, 120, 8, 80, 10, 40], [14, 30, 18, 22, 14, 14], [8, 10, 0, 12, -8, 14], [-12, 2, -18, -1, -26, 0]]));
      kmk(yl([[24, 204], [30, 206, 30, 214, 26, 220], [24, 260, 24, 310, 27, 340], [26, 348, 18, 346, 18, 338], [17, 300, 17, 250, 19, 218], [16, 210, 18, 204, 24, 204]]));
      kmk(yl([[-22, 194], [-10, 190, 10, 190, 19, 194], [20, 206, 10, 212, 8, 226], [6, 260, 6, 300, 8, 332], [10, 344, 2, 348, -6, 346], [-12, 344, -10, 336, -9, 328], [-8, 290, -8, 250, -10, 226], [-14, 212, -24, 206, -22, 194]]));
      const dv = yl([[-16, -6], [-20, 30, -24, 60, -20, 100], [-16, 130, -6, 144, 0, 160], [4, 180, 4, 200, 2, 222]]), kr = yl([[2, 222], [0, 260, -4, 300, -2, 336]]);
      ciz(g, kr, '#6f86b8', 4, 0.5); ciz(g, dv, '#1f3f86', 11); ciz(g, dv, '#5b86dc', 7.5); ciz(g, dv, '#bcd0f7', 2, 0.9);
      if (pih) { const pt = yl([[-21, 70], [-22, 84, -21, 96, -19, 108]]); ciz(g, pt, '#7a1f2c', 8); }
      let s = et(S, vx, Math.min(alt - 16, vy + 74 * cm), pih ? 'Thrombus' : ry > 0 ? 'Vein' : 'Vein collapsed', { a: 'middle', ok: [vx, vy + (ry > 0 ? ry * 0.4 : 2)], r: pih ? 'kirm' : 'mavi' }) + et(S, ax, Math.min(alt - 16, vy + 74 * cm), 'Artery', { a: 'middle', ok: [ax, ay + ar * 0.4] });
      if (p.b > 4) [0.2, 0.8].forEach((u) => { s += S.ok([[x + W * u, y - 30], [x + W * u, y - 6]], { renk: 'accent', w: 3.4 }); });
      const E = (a, b, yz, o) => et(S, a, b, yz, o);
      s += E(S.dar ? 358 : 475, by + (S.dar ? 60 : 64) * z, S.dar ? 'Femoral' : 'Femoral vein', { a: S.dar ? 'end' : 'middle', ok: Z(-21, S.dar ? 92 : 80), r: 'mavi' });
      s += E(S.dar ? 358 : 475, by + (S.dar ? 246 : 214) * z, S.dar ? 'Popliteal' : 'Popliteal vein', { a: S.dar ? 'end' : 'middle', ok: Z(3, S.dar ? 206 : 200), r: 'mavi' });
      return s;
    },
    metin: (p) => (p.v === 'a' ? (p.b >= 70 ? `<b>The vein has collapsed completely.</b> The two walls have come together and the artery has stayed round: in this section, a compressible, patent vein. ` : `<b>A patent vein flattens under pressure.</b> Increase the pressure and watch the walls come together. `) : p.b >= 70 ? `<b>The vein does not collapse.</b> The thrombus in the lumen prevents the walls from coming together. ` : `<b>Thrombosed vein.</b> Its shape changes very little as you press. `)
      + `The femoral and popliteal veins are tested along their length. ${C2(1106)} In a study that included inexperienced operators, sensitivity was 86% and specificity 96%. ${C2(1106)}`
  });

  /* ================= 10 · şok matrisi ================= */
  const SOK = { // lv, rv: kasılma genliği; e: ok; per, vki (s şişkin, k kollabe, ? verilmemiş), kay, b (0,1,0.5), rv sistolik, debi, vurgu
    dis: { ad: 'Distributive', lv: '↑', rv: '↑', per: 0, vki: '?', kay: 1, b: 0, sp: '−', debi: 1, v: ['debi'], m: `CO/VTI is high only here in the table; no IVC finding is given.` },
    hip: { ad: 'Hypovolaemic', lv: '↑', rv: '↑', per: 0, vki: 'k', kay: 1, b: 0, sp: '−', debi: 0, v: ['vki'], m: `The ventricles contract strongly, the IVC is collapsed and cardiac output is low.` },
    lv: { ad: 'LV failure', lv: '↓', rv: '↑/↓', per: 0, vki: 's', kay: 1, b: 1, sp: '↑', debi: 0, v: ['kalp', 'akc'], m: `The LV contracts poorly; the IVC is plethoric, B-lines are present and RVSP is high.` },
    rv: { ad: 'RV failure', lv: '↑', rv: '↓', per: 0, vki: 's', kay: 1, b: 0, sp: '↑/↓', debi: 0, v: ['kalp'], m: `The RV contracts poorly and the LV strongly; the IVC is plethoric and there are no B-lines.` },
    aks: { ad: 'Acute coronary syndrome', lv: 'x', rv: '↑/↓', per: 0, vki: 's', kay: 1, b: 1, sp: '↑', debi: 0, v: ['kalp', 'akc'], m: `Wall motion abnormality in the LV: in this example one segment does not take part in contraction. ${C2(1108)} The IVC is plethoric and B-lines are present.` },
    kap: { ad: 'Valvular disease', lv: '↑/↓', rv: '↑/↓', per: 0, vki: 's', kay: 1, b: 0.5, sp: '↑', debi: 0, v: ['kalp'], m: `The function of both ventricles is variable; B-lines may or may not be present and RVSP is high.` },
    tam: { ad: 'Tamponade', lv: '↑', rv: '↑', per: 1, vki: 's', kay: 1, b: 0, sp: '−', debi: 0, v: ['kalp'], m: `The distinguishing finding is pericardial effusion; the IVC is plethoric and lung sliding is preserved.` },
    pno: { ad: 'Pneumothorax', lv: '↑', rv: '↑', per: 0, vki: 's', kay: 0, b: 0, sp: '−', debi: 0, v: ['akc'], m: `The distinguishing finding is loss of sliding; the IVC is plethoric and there is no pericardial fluid.` }
  };
  const GEN = { '↑': 0.34, '↓': 0.07, '↑/↓': 0.19, x: 0.28 };
  function kalpCiz(g, cx, cy, k, d, t) {
    const f = (t * 1.2) % 1, sis = f < 0.42 ? sin((Math.PI * f) / 0.42) : 0, L = GEN[d.lv] * sis, RR = GEN[d.rv] * sis;
    g.save(); g.translate(cx, cy); g.scale(k, k);
    const dis = (q, o = 1) => { q.moveTo(-84 * o, -30); q.bezierCurveTo(-96 * o, 22, -50 * o, 82 * o, 20, 102 * o); q.bezierCurveTo(70 * o, 100 * o, 98 * o, 30, 84 * o, -30); q.bezierCurveTo(86 * o, -78 * o, 46 * o, -100 * o, 4, -82 * o); q.bezierCurveTo(-40 * o, -104 * o, -90 * o, -80 * o, -84 * o, -30); q.closePath(); };
    const po = d.per ? 1.26 : 1.07;
    dol(g, (q) => dis(q, po), d.per ? '#6fa5dc' : '#e9d3a8'); ciz(g, (q) => dis(q, po), '#fff3da', 5); ciz(g, (q) => dis(q, po), '#9d7b4c', 1.8);
    // büyük damarlar
    const m = 1 - 0.05 * sis;
    const kas = g.createRadialGradient(10, 0, 20, 10, 10, 120); kas.addColorStop(0, '#c4645a'); kas.addColorStop(1, '#8a2f2c');
    dol(g, (q) => dis(q, m), kas); doku(g, (q) => dis(q, m), 'kaba', { a: 0.4, mod: 'soft-light', o: 0.5 }); ciz(g, (q) => dis(q, m), '#5d1a1b', 2);
    const odacik = (pts, mx, my, s, r, sabit) => { // bezier noktaları merkeze doğru küçülür
      const T = (x, y) => { const q = sabit && x > 44 ? 1 : 1 - s; return [mx + (x - mx) * q, my + (y - my) * (1 - (1 - q) * 0.45)]; };
      const yl = (q) => { pts.forEach((v, i) => (i === 0 ? q.moveTo(...T(v[0], v[1])) : q.bezierCurveTo(...T(v[0], v[1]), ...T(v[2], v[3]), ...T(v[4], v[5])))); q.closePath(); };
      const gr = g.createRadialGradient(mx, my, 5, mx, my, 62); gr.addColorStop(0, r[0]); gr.addColorStop(1, r[1]); dol(g, yl, gr); ciz(g, yl, '#f1b9a9', 2.2, 0.8);
    };
    odacik([[15, -24], [12, 20, 22, 62, 34, 78], [52, 66, 64, 20, 60, -24], [46, -29, 30, -29, 15, -24]], 37, 18, L, ['#e0515a', '#a3212e'], d.lv === 'x');
    odacik([[-70, -24], [-74, 14, -44, 52, 2, 78], [-3, 42, -5, 8, -6, -24], [-26, -29, -50, -29, -70, -24]], -34, 8, RR, ['#6d8fdc', '#2f4b9b']);
    const at = 0.08 * sis;
    odacik([[16, -38], [12, -66, 28, -80, 46, -76], [66, -72, 72, -50, 62, -38], [46, -33, 30, -33, 16, -38]], 40, -56, -at, ['#e0515a', '#a3212e']);
    odacik([[-72, -38], [-80, -66, -62, -82, -38, -78], [-12, -74, -4, -52, -8, -38], [-26, -33, -50, -33, -72, -38]], -40, -56, -at, ['#6d8fdc', '#2f4b9b']);
    const ac = sis > 0.05 ? 0 : 1; // AV kapaklar
    [[16, 60, 1], [-70, -7, 1]].forEach(([a, b]) => { const o = (a + b) / 2; ciz(g, (q) => { q.moveTo(a, -31); q.quadraticCurveTo(a + 8, -26 + 8 * ac, lerp(o - 2, a + 12, ac), lerp(-25, -8, ac)); q.moveTo(b, -31); q.quadraticCurveTo(b - 8, -26 + 8 * ac, lerp(o + 2, b - 12, ac), lerp(-25, -8, ac)); }, '#fff0dd', 3.2); });
    if (d.lv === 'x') ciz(g, (q) => { q.moveTo(70, -20); q.bezierCurveTo(74, 20, 64, 58, 46, 80); }, '#ff5566', 7, 0.95);
    g.restore();
  }
  VIZ.yb09_sok = (el) => sahne(el, {
    baslik: 'Heart, vena cava and lung findings by type of shock', vb: [640, 430], vbDar: [360, 640], hareket: true,
    secenek: { id: 't', ad: 'Type of shock', liste: Object.keys(SOK).map((d) => ({ d, ad: SOK[d].ad })) },
    ciz: (S, t, p, g) => {
      const d = SOK[p.t], D = S.dar, K = D ? [1, 24, 358, 248] : [1, 24, 306, 330], V = D ? [1, 302, 358, 112] : [323, 24, 316, 134], Ak = D ? [1, 444, 358, 108] : [323, 190, 316, 164], F = D ? [1, 586, 358, 50] : [1, 386, 400, 40];
      const pan = (q) => (z) => z.roundRect(...q, 10);
      // kalp
      dol(g, pan(K), dik(g, K[1], K[1] + K[3], '#2a323b', '#171c22')); g.save(); yol(g, pan(K)); g.clip(); kalpCiz(g, K[0] + K[2] / 2 - (D ? 4 : 0), K[1] + K[3] / 2 - 2, D ? 0.95 : 1.14, d, t); g.restore();
      // VKİ: karaciğer arkasında uzunlamasına damar
      const kl = d.vki === 'k', yok = d.vki === '?', vy = V[1] + V[3] * 0.56, sal = kl ? 1.5 * sin(PI2 * t / 4) : sin(PI2 * t / 4) * 0.8, r = (kl ? 6 : yok ? 18 : 31) * (D ? 0.86 : 1) + sal;
      g.save(); yol(g, pan(V)); g.clip(); dol(g, V, dik(g, V[1], V[1] + V[3], '#a14f43', '#6d2a25')); doku(g, V, 'kaba', { a: 0.4, mod: 'soft-light' });
      const boru = (q) => { const a = V[0] - 4, b = V[0] + V[2]; q.moveTo(a, vy - r); q.bezierCurveTo(a + V[2] * 0.4, vy - r - 2, b - 80, vy - r, b - 46, vy - r); q.quadraticCurveTo(b - 20, vy - r - 4, b + 6, V[1] - 4); q.lineTo(b + 6, V[1] + V[3] + 4); q.quadraticCurveTo(b - 20, vy + r + 4, b - 46, vy + r); q.bezierCurveTo(b - 80, vy + r, a + V[2] * 0.4, vy + r + 2, a, vy + r); q.closePath(); };
      g.save(); g.globalAlpha = yok ? 0.4 : 1; dol(g, boru, dik(g, vy - r, vy + r, '#2f4b9b', '#7f9ce4', '#2a4189')); g.restore(); ciz(g, boru, '#dfe8ff', 3.4, yok ? 0.4 : 1); ciz(g, boru, '#24376f', 1.2, yok ? 0.4 : 1);
      if (!yok) { const rr = rast(12); for (let i = 0; i < 26; i++) { const ux = (rr() + t * 0.07) % 1, uy = (rr() - 0.5) * 2 * Math.max(0, r - 6); dol(g, (q) => q.ellipse(V[0] + ux * (V[2] - 26), vy + uy, 3.6, Math.min(2.4, r * 0.5), 0, 0, PI2), 'rgba(160,50,70,.85)'); } }
      g.restore(); ciz(g, pan(V), '#5c6570', 1.3);
      // akciğer: B + M
      const w2 = Ak[2] / 2 - 4, faz = d.kay ? 7 * sin((PI2 * t) / 4) : 0;
      ekranB(g, Ak[0], Ak[1], w2, Ak[3], { pl: 0.24, kal: 2, faz, a: d.b === 1 ? 0.12 : d.b ? 0.6 : 1, b: d.b === 1 ? [0.29, 0.43, 0.57, 0.71].map((u) => ({ u, w: 0.022 })) : d.b ? [0.34, 0.5, 0.66].map((u) => ({ u, w: 0.02, g: 0.5 + 0.5 * sin(t * 1.4) })) : [] });
      const MP = ekranM(g, Ak[0] + w2 + 8, Ak[1], w2, Ak[3], { pl: 0.24, kum: d.kay ? [[0, 1]] : [], kay: t * 30 });
      // debi: aort kökünde akım
      const fy = F[1] + F[3] / 2, fr = D ? 15 : 14, fb = F[2] - (D ? 120 : 130), fx = F[0] + (D ? 112 : 122);
      dol(g, (q) => q.roundRect(fx, fy - fr, fb, fr * 2, 10), dik(g, fy - fr, fy + fr, '#d98c86', '#f4c7bd', '#b8605c')); dol(g, [fx, fy - fr + 4, fb, fr * 2 - 8], dik(g, fy - fr, fy + fr, '#8f1f2a', '#c73b45', '#861a26'));
      { const n = d.debi ? 34 : 9, hz = d.debi ? 0.5 : 0.11, rr = rast(5); for (let i = 0; i < n; i++) { const u = (rr() + t * hz) % 1, q = (rr() - 0.5) * (fr * 2 - 14); dol(g, (z) => z.ellipse(fx + 5 + u * (fb - 10), fy + q, 4, 2.7, 0, 0, PI2), '#ff9a96'); dol(g, (z) => z.ellipse(fx + 5 + u * (fb - 10), fy + q, 1.6, 1, 0, 0, PI2), '#a52a36'); } }
      // etiketler
      const cerc = (q, on) => (on ? `<rect x="${q[0] + 1}" y="${q[1] + 1}" width="${q[2] - 2}" height="${q[3] - 2}" rx="9" style="fill:none;stroke:#F2C964;stroke-width:4"/>` : '');
      let s = cerc(K, d.v.includes('kalp')) + cerc(V, d.v.includes('vki')) + cerc(Ak, d.v.includes('akc')) + (d.v.includes('debi') ? cerc([fx - 5, fy - fr - 5, fb + 9, fr * 2 + 10], true) : '');
      s += bas(S, K[0] + 2, K[1] - 8, 'Heart and pericardium') + bas(S, V[0] + 2, V[1] - 8, 'Inferior vena cava (IVC)') + bas(S, Ak[0] + 2, Ak[1] - 8, 'Lung: B-mode and M-mode');
      const sag = K[0] + K[2] - 7, alt = K[1] + K[3] - 17;
      s += et(S, K[0] + 7, K[1] + 18, 'RV ' + d.rv, { r: p.t === 'rv' ? 'sari' : 'mavi' }) + et(S, sag, K[1] + 18, d.lv === 'x' ? (D ? 'LV: motion abnormality' : 'LV: wall motion abnormal') : 'LV ' + d.lv, { a: 'end', r: d.lv === 'x' ? 'kirm' : p.t === 'lv' ? 'sari' : 'ak' });
      s += et(S, K[0] + 7, alt, 'RVSP ' + d.sp) + et(S, sag, alt, d.per ? 'Pericardial fluid +' : 'Pericardial fluid −', { a: 'end', r: d.per ? 'sari' : 'ak' });
      s += et(S, V[0] + 10, V[1] + 18, kl ? 'Collapsed' : yok ? '? Not given in the book' : 'Plethoric', { r: kl ? 'sari' : 'ak' });
      if (!yok && !kl) s += S.cizgi([[V[0] + V[2] * 0.62, vy - r], [V[0] + V[2] * 0.62, vy + r]], { renk: '#FFFFFF', w: 1.6, kesik: true });
      s += et(S, Ak[0] + w2 / 2, Ak[1] + Ak[3] - 16, 'B-line ' + (d.b === 1 ? '+' : d.b ? '+/−' : '−'), { a: 'middle', r: d.b === 1 ? 'yesil' : 'ak' }) + et(S, Ak[0] + w2 * 1.5 + 8, Ak[1] + Ak[3] - 16, 'Sliding ' + (d.kay ? '+' : '−'), { a: 'middle', r: d.kay ? 'ak' : 'sari' });
      s += bas(S, F[0] + 2, fy - 3, 'CO/VTI') + S.t(F[0] + 2, fy + 14, d.debi ? 'High' : 'Low', { c: 'b k', renk: d.debi ? 'accent-ink' : 'basic' });
      return s;
    },
    metin: (p) => `<b>${SOK[p.t].ad}.</b> ${SOK[p.t].m} ${C2(1108)} In mixed shock these signs are neither sensitive nor specific. ${C2(1108)}`
  });

  /* ================= 11 · elektrik empedans tomografisi ================= */
  const IZ = (() => { // Şekil 41.29'dan yaklaşık okuma, 0,25 s örnek
    const r = rast(44), tp = Array.from({ length: 400 }, r), a = [];
    const dis = (t, T, g = 1.4) => Math.pow(0.5 - 0.5 * Math.cos((PI2 * t) / T), g);
    for (let i = 0; i <= 1440; i++) {
      const t = i / 4; let v;
      if (t < 52) v = 0.004 + dis(t, 2.5, 1) * (0.045 + 0.012 * tp[Math.floor(t / 2.5)]) * (t > 40 ? 1 - (t - 40) / 16 : 1);
      else if (t < 69) v = lerp(0.002, -0.02, clamp((t - 52) / 5, 0, 1)) + 0.003 * sin(t * 3);
      else if (t < 182) { const n = Math.floor((t - 70) / 4), tb = lerp(0.05, 0.01, clamp((t - 70) / 60, 0, 1)), ts = t < 110 ? 0.22 + 0.05 * tp[n + 60] : t < 175 ? 0.17 + 0.05 * tp[n + 60] : 0.22; v = t < 70 ? lerp(-0.02, 0.05, (t - 69)) : tb + (ts - tb) * dis(t - 70, 4, 1.7); }
      else if (t < 235) v = (t < 188 ? lerp(0.01, -0.02, (t - 182) / 6) : t < 204 ? -0.025 : t < 211 ? -0.002 : t < 218 ? lerp(-0.03, -0.06, (t - 211) / 7) : -0.045) + 0.003 * sin(t * 4);
      else if (t < 290) { const n = Math.floor((t - 238) / 3.4), ts = t < 242 ? 0.25 : t < 262 ? 0.14 + 0.04 * tp[n + 120] : t < 273 ? 0 : 0.1 + 0.1 * tp[n + 120]; v = t < 238 ? lerp(-0.045, 0.02, (t - 235) / 3) : t >= 262 && t < 273 ? 0.02 + 0.23 * dis(t - 262, 5.5, 1) : 0.015 + (ts - 0.015) * dis(t - 238, 3.4, 1.4); }
      else if (t < 293) v = -0.005;
      else v = 0.08 + 0.1 * dis(t - 293, 2.2, 1) - 0.02 * Math.max(0, 1 - (t - 293) / 12);
      a.push(v);
    }
    return a;
  })();
  const EVRE = [
    { a: 0, b: 52, k: 'SB', ad: 'Spontaneous breathing', m: 'Until muscle relaxation takes effect there is a small impedance signal; the “a” mark shows muscle relaxation.' },
    { a: 52, b: 69, k: 'a', ad: 'Muscle relaxation (a)', m: 'Spontaneous breathing stops and the signal falls to a flat baseline.' },
    { a: 69, b: 182, k: 'HB', ad: 'Manual ventilation', m: 'Effective manual ventilation produces a high-intensity signal.' },
    { a: 182, b: 235, k: 'INT', ad: 'Tracheal intubation', m: 'The large oscillations of manual ventilation disappear and the trace approaches zero.' },
    { a: 235, b: 293, k: 'ETT', ad: 'Manual ventilation via the tube', m: 'Manual ventilation through the endotracheal tube; the peaks are irregular.' },
    { a: 293, b: 361, k: 'CMV', ad: 'Mechanical ventilation', m: 'In conventional mechanical ventilation the peaks are regular.' }
  ];
  const isi = (u) => { const D = [[52, 44, 120], [40, 110, 190], [90, 205, 205], [245, 215, 90], [230, 110, 45], [165, 25, 35]], x = clamp(u, 0, 0.999) * 5, i = Math.floor(x), f = x - i; return D[i].map((c, j) => Math.round(lerp(c, D[i + 1][j], f))); };
  VIZ.yb09_eit = (el) => sahne(el, {
    baslik: 'Relative impedance during anaesthetic induction in a child', vb: [640, 440], vbDar: [360, 520],
    param: [{ id: 't', ad: 'Time', min: 0, max: 360, adim: 1, deger: 100, birim: 's' }],
    ciz: (S, _t, p, g) => {
      const l = S.dar ? 46 : 58, rr = 8, ust = 34, gh = S.dar ? 180 : 190, gw = S.w - l - rr, X = (t) => l + (t / 360) * gw, Y = (v) => ust + gh - ((v + 0.1) / 0.5) * gh, e = EVRE.find((q) => p.t >= q.a && p.t < q.b);
      let s = `<rect x="${S.f(X(e.a))}" y="${ust}" width="${S.f(X(Math.min(360, e.b)) - X(e.a))}" height="${gh}" style="fill:var(--accent-soft)"/>`;
      (S.dar ? [0, 90, 180, 270, 360] : [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330, 360]).forEach((v) => { s += `<line x1="${S.f(X(v))}" x2="${S.f(X(v))}" y1="${ust + gh}" y2="${ust + gh + 5}" style="stroke:var(--ink);stroke-width:1.4"/>` + S.t(X(v), ust + gh + 20, '' + v, { a: v === 360 ? 'end' : 'middle', c: 'k m' }); });
      [-0.1, 0, 0.1, 0.2, 0.3, 0.4].forEach((v) => { s += `<line x1="${l}" x2="${l + gw}" y1="${S.f(Y(v))}" y2="${S.f(Y(v))}" class="sk-izgara"${v === 0 ? ' style="stroke:var(--muted);stroke-dasharray:4 4"' : ''}/>` + S.t(l - 6, Y(v) + 5, v.toFixed(1).replace('-', '−'), { a: 'end', c: 'k m' }); });
      s += `<path d="M${l} ${ust}V${ust + gh}H${l + gw}" class="sk-eksen"/>` + S.t(l + gw / 2, ust + gh + 40, 'Time (s)', { a: 'middle', c: 'k' }) + S.t(S.dar ? 11 : 13, ust + gh / 2, 'Relative impedance (ΔZ)', { a: 'middle', c: 'k', r: -90 });
      s += S.cizgi(IZ.map((v, i) => [X(i / 4), Y(v)]), { renk: 'basic', w: S.dar ? 0.9 : 1.2 });
      [[52, 'a'], [207, 'INT']].forEach(([t]) => { s += S.cizgi([[X(t), ust], [X(t), Y(0)]], { renk: 'ink', w: 1.6 }); });
      EVRE.forEach((q) => { const x = q.k === 'a' ? X(q.a) + (S.dar ? 5 : 4) : q.k === 'INT' ? X(207) : (X(q.a) + X(Math.min(360, q.b))) / 2; s += S.t(x, ust - 9, q.k, { a: 'middle', c: q === e ? 'k a' : 'k m' }); if (q.k !== 'a' && q.k !== 'INT') s += S.cizgi([[X(q.a) + 4, ust - 3], [X(Math.min(360, q.b)) - 4, ust - 3]], { renk: q === e ? 'accent' : 'muted', w: q === e ? 3 : 1.4 }); });
      const v0 = IZ[Math.round(p.t * 4)]; s += S.cizgi([[X(p.t), ust], [X(p.t), ust + gh]], { renk: 'crit', w: 2 }) + S.daire(X(p.t), Y(v0), 5, { dolgu: 'crit', renk: 'paper' });
      // toraks enine kesiti (aşağıdan bakış: hastanın sağı solda, ön yüz yukarıda)
      const cy = ust + gh + (S.dar ? 168 : 124), cx = S.dar ? 126 : 190, k = S.dar ? 0.86 : 0.94, K = (a, b) => [cx + a * k, cy + b * k];
      g.save(); g.translate(cx, cy); g.scale(k, k);
      const gov = (m) => (q) => { q.moveTo(0, -70 * m); q.bezierCurveTo(54 * m, -78 * m, 118 * m, -54 * m, 122 * m, 4); q.bezierCurveTo(122 * m, 56 * m, 66 * m, 78 * m, 22 * m, 74 * m); q.quadraticCurveTo(0, 68 * m, -22 * m, 74 * m); q.bezierCurveTo(-66 * m, 78 * m, -122 * m, 56 * m, -122 * m, 4); q.bezierCurveTo(-118 * m, -54 * m, -54 * m, -78 * m, 0, -70 * m); q.closePath(); };
      dol(g, gov(1), '#e0a98c'); ciz(g, gov(1), '#8d5a44', 1.8); dol(g, gov(0.95), '#efd08d'); dol(g, gov(0.89), '#a94f47'); doku(g, gov(0.89), 'kaba', { a: 0.35, mod: 'soft-light' }); dol(g, gov(0.78), '#5f2a2c');
      const ac = (m) => (q) => { q.moveTo(-14 * m, -44); q.bezierCurveTo(-50 * m, -62, -92 * m, -40, -92 * m, 4); q.bezierCurveTo(-92 * m, 44, -58 * m, 60, -28 * m, 52); q.bezierCurveTo(-14 * m, 40, -20 * m, 18, -24 * m, 2); q.bezierCurveTo(-26 * m, -16, -8 * m, -28, -14 * m, -44); q.closePath(); };
      const sid = clamp((v0 + 0.1) / 0.5, 0, 1);
      [1, -1].forEach((m) => { akcigerDol(g, ac(m), -60, 60, { o: 0.4 }); const q = g.createRadialGradient(-56 * m, 6, 4, -56 * m, 4, 62), c0 = isi(sid), c1 = isi(sid * 0.72), c2 = isi(sid * 0.25); q.addColorStop(0, `rgba(${c0},.93)`); q.addColorStop(0.55, `rgba(${c1},.88)`); q.addColorStop(1, `rgba(${c2},.82)`); dol(g, ac(m), q); ciz(g, ac(m), '#f7ddd3', 1.8, 0.9); });
      dol(g, (q) => q.ellipse(9, -18, 25, 23, 0.5, 0, PI2), '#b23a40'); dol(g, (q) => q.ellipse(14, -16, 11, 12, 0.5, 0, PI2), '#7d1c26'); dol(g, (q) => q.ellipse(-5, -24, 6, 9, 0.4, 0, PI2), '#44599f');
      dol(g, (q) => q.arc(9, 26, 6.5, 0, PI2), '#c73b45'); ciz(g, (q) => q.arc(9, 26, 6.5, 0, PI2), '#f1b9a9', 1.5);
      kemik(g, 0, 44, 14, 11); dol(g, (q) => { q.moveTo(-12, 54); q.lineTo(-24, 62); q.lineTo(-4, 60); q.lineTo(0, 69); q.lineTo(4, 60); q.lineTo(24, 62); q.lineTo(12, 54); q.closePath(); }, '#e6d6ae'); dol(g, (q) => q.roundRect(-17, -65, 34, 7, 3), '#f0e3c2'); ciz(g, (q) => q.roundRect(-17, -65, 34, 7, 3), '#8a7447', 1);
      for (let i = 0; i < 16; i++) { const a = ((i + 0.5) / 16) * PI2, ex = 123 * Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), 0.86), ey = 1 + 74 * Math.sign(sin(a)) * Math.pow(Math.abs(sin(a)), 0.8); g.save(); g.translate(ex, ey); g.rotate(Math.atan2(ey * 2.2, ex)); dol(g, (q) => q.roundRect(-3, -8, 9, 16, 3), '#d9dee4'); ciz(g, (q) => q.roundRect(-3, -8, 9, 16, 3), '#39424c', 1.3); dol(g, (q) => q.arc(6, 0, 3, 0, PI2), '#3f86cf'); g.restore(); }
      g.restore();
      const bx = S.dar ? 268 : 356, by = S.dar ? cy - 62 : cy - 40, bw = S.dar ? 16 : 230, bh = S.dar ? 118 : 14;
      if (S.dar) { for (let i = 0; i < 40; i++) dol(g, [bx, by + bh - ((i + 1) * bh) / 40, bw, bh / 40 + 0.6], `rgb(${isi(i / 40)})`); s += S.cizgi([[bx - 5, by + bh * (1 - sid)], [bx + bw + 5, by + bh * (1 - sid)]], { renk: 'ink', w: 3 }) + S.t(bx + 24, by + 10, ['High', 'ΔZ'], { c: 'k' }) + S.t(bx + 24, by + bh, 'Low', { c: 'k' }); s += S.t(cx, cy + 92, '16 electrodes, 5th intercostal space', { a: 'middle', c: 'k m' }) + S.t(4, cy - 92, e.ad, { c: 'b', renk: 'accent-ink' }); }
      else { for (let i = 0; i < 60; i++) dol(g, [bx + (i * bw) / 60, by, bw / 60 + 0.6, bh], `rgb(${isi(i / 60)})`); s += S.cizgi([[bx + bw * sid, by - 5], [bx + bw * sid, by + bh + 5]], { renk: 'ink', w: 3 }) + S.t(bx, by + 34, 'Low ΔZ', { c: 'k m' }) + S.t(bx + bw, by + 34, 'High ΔZ', { a: 'end', c: 'k m' }) + S.t(bx, by - 18, e.ad, { c: 'b', renk: 'accent-ink' }) + S.t(bx, by + 68, '16 electrodes (typically 16–32)', { c: 'k' }) + S.t(bx, by + 87, 'Level of the 5th intercostal space', { c: 'k' }); }
      return s;
    },
    metin: (p) => { const e = EVRE.find((q) => p.t >= q.a && p.t < q.b); return `<b>${e.ad}.</b> ${e.m} ${C1(1372)} The thoracic section and colours are schematic.`; }
  });

  /* ================= 12 · diğer alanlar (resim) ================= */
  VIZ.yb09_diger = (el) => SEKIL.cizim(el, {
    baslik: 'Areas of bedside ultrasound under investigation',
    giris: `Tap a number: the book lists these areas as applications under investigation. ${C2(1108)}`,
    gorunumler: [{ ad: 'Front', resim: '../img/yogun/09-diger.webp', en: 1024, boy: 1536, noktalar: [
      { x: 539, y: 172, ad: 'Optic nerve', metin: `Being investigated for assessing raised intracranial pressure. ${C2(1108)}` },
      { x: 512, y: 453, ad: 'Airway', metin: `One of the applications under investigation. ${C2(1108)}` },
      { x: 395, y: 693, ad: 'Lung', metin: `Being investigated with the aim of guiding fluid resuscitation. ${C2(1108)}` },
      { x: 411, y: 845, ad: 'Diaphragm', metin: `Being investigated for weaning from the ventilator. ${C2(1108)}` },
      { x: 605, y: 977, ad: 'Stomach', metin: `One of the applications under investigation; the book gives no measurement or threshold. ${C2(1108)}` },
      { x: 511, y: 1160, ad: 'Abdomen', metin: `One of the applications under investigation. ${C2(1108)}` }
    ] }]
  });

  // Planın istediği Atlas notu. Dereceler K8'de yer almıyor.
  VIZ.yb09_perlas = (el) => SEKIL.sahne(el, {
    baslik: 'Gastric antrum in two positions by Perlas grade', vb: [520, 176], vbDar: [360, 160],
    secenek: { id: 'd', ad: 'Perlas grade', liste: ['0', '1', '2'].map(d => ({ d, ad: 'Grade ' + d })) },
    ciz: (S, t, p) => ['Supine', 'Right lateral'].map((ad, i) => {
      const sivi = +p.d + i >= 2, x = S.w * (i ? 0.75 : 0.25), y = S.h / 2;
      const rx = sivi ? 57 : 34, ry = sivi ? 38 : 16;
      const halka = (a, b, renk) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${renk}"/>`;
      return bas(S, x, 20, ad, 'middle') + halka(rx + 8, ry + 8, '#4a4143')
        + halka(rx + 5, ry + 5, '#bf8881') + halka(rx, ry, '#f3cfab')
        + halka(rx - 4, ry - 5, '#945653') + halka(rx - 8, ry - 9, sivi ? '#172a3a' : '#f9e5cc')
        + bas(S, x, S.h - 9, sivi ? 'Clear fluid' : 'Empty', 'middle');
    }).join(''),
    metin: p => ['The antrum is empty in both positions.', 'Clear fluid is seen only in the right lateral position.', 'Clear fluid is seen in both positions.'][+p.d]
  });
})();
