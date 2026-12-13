(() => {
  'use strict';
  const VIZ = window.VIZ;
  const f = (n) => (+n).toFixed(1);
  const RM = window.VIZ_YARDIM && window.VIZ_YARDIM.RM;
  const B = (id) => KL02A_BASLIK[id];
  const M = (id, i) => KL02A_SECIM[id][i][1];

  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, dolgu, renk, w = 1.6, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(renk)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  function egri(pts, kapali) {
    const n = pts.length;
    const g = (i) => (kapali ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
    let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    for (let i = 0; i < (kapali ? n : n - 1); i++) {
      const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
      d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
    }
    return d + (kapali ? 'Z' : '');
  }
  const duz = (pts) => 'M' + pts.map((p) => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z';
  const T = (pts, tx, ty, s) => pts.map(([x, y]) => [tx + s * x, ty + s * y]);
  const g = (tx, ty, s, ic, ek = '') => `<g transform="translate(${f(tx)} ${f(ty)}) scale(${s})${ek}">${ic}</g>`;
  const ROZ = (S, x, y, n, renk = 'accent') =>
    `<circle cx="${f(x)}" cy="${f(y)}" r="10" style="fill:${S.renk(renk)};stroke:${S.renk('paper')};stroke-width:2"/>` + S.t(x, y + 5, String(n), { a: 'middle', c: 'b k', renk: 'paper' });

  /* Etiketler: geniş ekranda çizgili sütun, dar ekranda numara + alt lejant */
  function etiket(S, items, o) {
    let s = '';
    if (!S.dar) {
      const sira = items.map((it, i) => ({ ...it, i })).sort((a, b) => a.p[1] - b.p[1]);
      let son = -1e9;
      sira.forEach((it) => {
        const y = Math.max(it.p[1], son + (o.ara || 21)); son = y;
        const sol = o.a === 'end';
        s += S.cizgi([it.p, [o.x + (sol ? 6 : -6), y - 5]], { renk: it.renk || 'muted', w: 1 });
        s += `<circle cx="${f(it.p[0])}" cy="${f(it.p[1])}" r="2.6" style="fill:${S.renk(it.renk || 'ink')}"/>`;
        s += S.t(o.x, y, it.ad, { a: o.a, c: 'k' + (it.soluk ? ' m' : ''), renk: it.yazi });
      });
      return s;
    }
    const sut = o.sut || 2, gen = (S.w - 16) / sut;
    items.forEach((it, i) => {
      s += ROZ(S, it.p[0], it.p[1], i + 1, it.renk || 'accent');
      const x = 8 + (i % sut) * gen, y = o.ly + Math.floor(i / sut) * 24;
      s += ROZ(S, x + 10, y - 5, i + 1, it.renk || 'accent') + S.t(x + 25, y, it.ad, { c: 'k' + (it.soluk ? ' m' : '') });
    });
    return s;
  }
  // Yol boyunca nokta akışı; dur (0–1) verilirse noktalar o noktada yığılır
  function akim(S, pts, t, o = {}) {
    if (o.dur == null) return S.akis(pts, t, o);
    let s = '';
    const n = o.n || 5;
    for (let k = 0; k < n; k++) {
      const u = RM ? o.dur * (k + 1) / n : ((t * (o.hiz || 0.4) + k / n) % 1) * o.dur;
      const p = S.boyunca(pts, u);
      s += `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${o.r || 4}" style="fill:${S.renk(o.renk || 'basic')};stroke:${S.renk('paper')};stroke-width:1"/>`;
    }
    return s;
  }

  /* ---------- 1) Orta sagittal üst hava yolu kesiti (ön taraf solda; 300 × 330 birim) ---------- */
  // o: dT dil kökünün geriye kayması (0 açık … 30 arka duvara dayanır), cene 0–1 öne itiş, oral/nazal kanül
  function kesit(S, o = {}) {
    const dT = o.dT || 0, dP = o.dP ?? dT * 0.62, dE = o.dE ?? dT * 0.45;
    const jx = -11 * (o.cene || 0), jy = o.oral ? 5 : 0;
    const J = (pts) => pts.map(([x, y]) => [x + jx, y + jy]);
    const dil = o.oral ? 6 : 0;
    let s = '';
    const ten = [[104, 0], [90, 20], [78, 42], [64, 60], [48, 78], [32, 92], [33, 101], [52, 106], [47, 117], [46, 127], [53, 133],
      ...J([[46, 141], [50, 152], [58, 162], [50, 178], [56, 194], [80, 205]]), [110, 212], [127, 224], [128, 262], [132, 330]];
    s += P(S, egri(ten, false) + 'L300 330L300 0Z', 'var(--kl-doku)', 'none', 0) + P(S, egri(ten, false), 'none', 'var(--kl-ten)', 1.8);
    // kemikler: klivus, omurlar
    s += P(S, egri([[170, 60], [186, 56], [234, 88], [226, 98], [190, 72]], true), 'var(--kl-kemik)', 'var(--kl-kemik-k)', 1.2);
    s += `<ellipse cx="236" cy="104" rx="7" ry="6" style="fill:${S.renk('var(--kl-kemik)')};stroke:${S.renk('var(--kl-kemik-k)')};stroke-width:1.2"/>`;
    s += P(S, egri([[228, 98], [237, 88], [245, 96], [247, 112], [263, 118], [264, 160], [230, 163], [227, 140]], true), 'var(--kl-kemik)', 'var(--kl-kemik-k)', 1.2);
    for (let i = 0; i < 5; i++) {
      const y = 170 + i * 32;
      s += P(S, egri([[230, y], [264, y - 1], [266, y + 13], [264, y + 26], [230, y + 27], [228, y + 13]], true), 'var(--kl-kemik)', 'var(--kl-kemik-k)', 1.2);
    }
    s += P(S, egri([[78, 42], [70, 52], [62, 62]], false), 'none', 'var(--kl-kemik-k)', 3.2);
    // hava: burun boşluğu + farinks
    const hava = [[40, 99], [56, 88], [80, 76], [112, 70], [150, 70], [176, 74], [196, 76], [210, 88], [215, 112], [216, 150], [215, 190], [213, 228], [210, 254], [203, 266], [195, 258], [193, 244], [178, 236],
      [174 + dT * 0.5, 216], [182 + dT, 198], [186 + dT, 178], [184 + dT, 158], [190 + dP, 150], [190 + dP, 134], [182 + dP * 0.6, 116], [170, 106], [120, 105], [70, 105], [50, 105]];
    s += P(S, egri(hava, true), 'paper', 'var(--kl-mukoza)', 1.4);
    [[96, 80, 26, 5], [112, 90, 34, 5.5], [124, 99, 38, 4.5]].forEach(([x, y, rx, ry]) => { s += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(4 ${x} ${y})" style="fill:${S.renk('var(--kl-doku2)')};stroke:${S.renk('var(--kl-mukoza)')};stroke-width:1"/>`; });
    // larinks ve trakea lümeni
    s += P(S, duz([[172, 240], [193, 246], [190, 262], [189, 330], [161, 330], [160, 282], [164, 262], [168, 250]]), 'paper', 'var(--kl-mukoza)', 1.4);
    s += P(S, duz([[163, 261], [173, 264], [163, 268]]), 'var(--kl-doku2)', 'var(--kl-mukoza)', 1) + P(S, duz([[191, 259], [182, 263], [191, 267]]), 'var(--kl-doku2)', 'var(--kl-mukoza)', 1);
    // kıkırdaklar
    s += P(S, egri([[148, 224], [142, 236], [149, 254], [153, 272], [159, 271], [155, 250], [150, 236], [154, 224]], true), 'var(--kl-kikirdak)', 'var(--kl-kikirdak-k)', 1.2);
    s += P(S, duz([[155, 276], [162, 276], [163, 291], [156, 291]]), 'var(--kl-kikirdak)', 'var(--kl-kikirdak-k)', 1.2);
    s += P(S, egri([[190, 262], [199, 258], [200, 292], [192, 292]], true), 'var(--kl-kikirdak)', 'var(--kl-kikirdak-k)', 1.2);
    [298, 310, 322].forEach((y) => { s += P(S, duz([[155, y], [162, y], [162, y + 6], [155, y + 6]]), 'var(--kl-kikirdak)', 'var(--kl-kikirdak-k)', 1); });
    s += S.cizgi([[203, 270], [203, 330]], { renk: 'var(--kl-mukoza)', w: 2 });
    // yumuşak damak ve dil
    s += P(S, egri([[164, 103], [177, 106], [185 + dP * 0.6, 117], [191 + dP, 133], [192 + dP, 146], [187 + dP, 153], [182 + dP, 146], [177 + dP * 0.8, 130], [169 + dP * 0.3, 116], [160, 111]], true), 'var(--kl-doku2)', 'var(--kl-mukoza)', 1.2);
    const dilP = [...J([[60, 150], [62, 141], [72, 133]]), [92, 125 + dil], [118, 119 + dil], [146, 118 + dil], [168, 125 + dil], [180 + dT * 0.8, 139], [184 + dT, 158], [186 + dT, 178], [182 + dT, 198], [174 + dT * 0.5, 216], [156, 217], [142, 212], ...J([[112, 205], [84, 193], [68, 173]])];
    s += P(S, egri(dilP, true), 'var(--kl-dil)', 'var(--kl-mukoza)', 1.4);
    s += P(S, egri([[168, 244], [172, 230], [180, 214], [188 + dE, 200], [192 + dE, 197], [194 + dE, 203], [186 + dE * 0.5, 216], [178, 232], [175, 246]], true), 'var(--kl-kikirdak)', 'var(--kl-kikirdak-k)', 1.2);
    // damak, dişler, mandibula, hiyoid
    s += P(S, egri([[57, 106], [100, 104], [168, 102], [171, 108], [150, 112], [100, 114], [64, 117], [56, 121]], true), 'var(--kl-kemik)', 'var(--kl-kemik-k)', 1.2);
    s += P(S, egri([[50, 110], [57, 110], [59, 124], [55, 131], [50, 124]], true), 'paper', 'var(--kl-kemik-k)', 1.2);
    s += P(S, egri(J([[52, 134], [57, 131], [60, 139], [59, 150], [53, 150]]), true), 'paper', 'var(--kl-kemik-k)', 1.2);
    s += P(S, egri(J([[55, 151], [62, 151], [68, 163], [72, 181], [70, 195], [60, 197], [53, 187], [52, 166]]), true), 'var(--kl-kemik)', 'var(--kl-kemik-k)', 1.2);
    s += P(S, egri(J([[66, 197], [100, 199], [140, 197], [168, 190], [177, 168], [181, 140], [183, 112]]), false), 'none', 'var(--kl-kemik-k)', 3, ';opacity:.45;stroke-dasharray:7 5');
    s += P(S, egri(J([[179, 150], [162, 130], [156, 114]]), false), 'none', 'var(--kl-kemik-k)', 3, ';opacity:.45;stroke-dasharray:7 5');
    s += `<ellipse cx="${f(144 + jx * 0.5)}" cy="214" rx="8" ry="3.6" style="fill:${S.renk('var(--kl-kemik)')};stroke:${S.renk('var(--kl-kemik-k)')};stroke-width:1.2"/>`;
    if (o.oral) {
      const G = [[40, 136], [58, 134], [88, 127], [118, 122], [146, 122], [168, 131], [182, 151], [188, 172], [189, 190]];
      s += P(S, egri(G, false), 'none', 'var(--kl-cihaz-k)', 13) + P(S, egri(G, false), 'none', 'var(--kl-cihaz)', 9) + P(S, egri(G, false), 'none', 'var(--kl-cihaz-k)', 1.2, ';stroke-dasharray:3 3');
      s += P(S, duz([[30, 124], [37, 124], [37, 149], [30, 149]]), 'var(--kl-cihaz)', 'var(--kl-cihaz-k)', 1.4) + P(S, duz([[37, 129], [54, 129], [54, 142], [37, 142]]), 'clin-soft', 'clin', 1.2);
    }
    if (o.nazal) {
      const N = [[30, 99], [46, 101], [80, 100], [120, 99], [160, 97], [186, 98], [204, 108], [209, 130], [209, 160], [206, 186]];
      s += P(S, egri(N, false), 'none', 'clin', 10) + P(S, egri(N, false), 'none', 'clin-soft', 6.5);
      s += P(S, duz([[22, 90], [34, 96], [34, 103], [22, 108]]), 'clin-soft', 'clin', 1.4);
    }
    const kirp = `<defs><linearGradient id="kl02a-sgx" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="0"><stop offset=".84" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><linearGradient id="kl02a-sgy" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="330"><stop offset="0" stop-color="#000"/><stop offset=".08" stop-color="#fff"/><stop offset=".9" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="kl02a-smx" maskUnits="userSpaceOnUse" x="-120" y="-40" width="440" height="400"><rect x="-120" y="-40" width="440" height="400" fill="url(#kl02a-sgx)"/></mask><mask id="kl02a-smy" maskUnits="userSpaceOnUse" x="-120" y="-40" width="440" height="400"><rect x="-120" y="-40" width="440" height="400" fill="url(#kl02a-sgy)"/></mask></defs>`;
    return kirp + `<g mask="url(#kl02a-smx)"><g mask="url(#kl02a-smy)">${s}</g></g>`;
  }
  // Akış yolları (kesit koordinatı)
  const YOL_BURUN = [[0, 98], [42, 99], [90, 84], [140, 78], [180, 82], [204, 100], [208, 140], [204, 190], [198, 226], [184, 248], [176, 272], [175, 330]];
  const YOL_AGIZ = [[0, 136], [58, 134], [118, 122], [168, 131], [184, 152], [190, 186], [196, 220], [184, 248], [176, 272], [175, 330]];
  // Maske kesiti (kesit koordinatında; yüzün önünde)
  function maske(S, o = {}) {
    const lift = o.kacak ? 9 : 0, sig = o.sig ? 0.55 : 1;
    const x0 = 60 - 52 * sig;
    const kabuk = [[64, 44], [46, 48], [x0 + 12, 66], [x0, 96], [x0, 132], [x0 + 10, 162], [36, 186 + lift], [46, 194 + lift]];
    let s = '';
    if (o.olu) {
      const yuz = [[50, 186], [58, 162], [50, 152], [46, 141], [53, 133], [46, 127], [47, 117], [52, 106], [33, 101], [32, 92], [48, 78], [64, 60], [70, 50]];
      s += P(S, egri([...kabuk, ...yuz], true), 'accent-soft', 'none', 0, ';opacity:.85');
    }
    s += P(S, egri(kabuk, false), 'var(--kl-maske)', 'basic', 2.6, ';fill-opacity:.35');
    s += `<circle cx="66" cy="48" r="7" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.6"/>`;
    s += `<circle cx="${f(46)}" cy="${f(190 + lift)}" r="8" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.6"/>`;
    const cy = 114, xc = x0;
    s += P(S, duz([[xc - 36, cy - 15], [xc + 2, cy - 15], [xc + 2, cy + 15], [xc - 36, cy + 15]]), 'var(--kl-maske)', 'basic', 2, ';fill-opacity:.55');
    s += P(S, duz([[xc - 6, cy - 20], [xc - 2, cy - 20], [xc - 2, cy - 15], [xc - 6, cy - 15]]), 'basic', 'basic', 1) + P(S, duz([[xc - 6, cy + 15], [xc - 2, cy + 15], [xc - 2, cy + 20], [xc - 6, cy + 20]]), 'basic', 'basic', 1);
    if (o.dirsek !== false) s += P(S, `M${f(xc - 36)} ${cy - 15}L${f(xc - 52)} ${cy - 15}Q${f(xc - 66)} ${cy - 15} ${f(xc - 66)} ${cy - 30}L${f(xc - 66)} ${cy - 70}L${f(xc - 36)} ${cy - 70}L${f(xc - 36)} ${cy - 30}Q${f(xc - 36)} ${cy + 15} ${f(xc - 36)} ${cy + 15}Z`, 'var(--kl-maske)', 'muted', 1.6, ';fill-opacity:.5');
    return s;
  }

  /* ---------- kl02a_rutin: rutin dizide hangi gereç kullanılır ---------- */
  const ARAC = [
    { ad: 'O₂ source', ciz: (S) => P(S, duz([[48, 4], [62, 4], [62, 58], [48, 58]]), 'var(--kl-maske)', 'basic', 1.6, ';fill-opacity:.4') + `<circle cx="55" cy="34" r="5" style="fill:${S.renk('ok')}"/>` + P(S, duz([[44, 58], [66, 58], [66, 68], [44, 68]]), 'ok-soft', 'ok', 1.4) + S.cizgi([[66, 63], [86, 63]], { renk: 'ok', w: 4 }) },
    { ad: 'Bag + mask', ciz: (S) => P(S, egri([[44, 36], [58, 18], [86, 14], [104, 30], [100, 50], [76, 58], [54, 52]], true), 'clin-soft', 'clin', 1.6) + P(S, duz([[30, 32], [44, 32], [44, 40], [30, 40]]), 'var(--kl-maske)', 'muted', 1.4) + P(S, egri([[6, 18], [22, 22], [30, 36], [22, 50], [6, 54]], false), 'var(--kl-maske)', 'basic', 2, ';fill-opacity:.4') },
    { ad: 'Direct laryngoscope', ciz: (S) => P(S, duz([[12, 10], [28, 10], [28, 66], [12, 66]]), 'var(--kl-cihaz)', 'ink', 1.4) + [20, 30, 40, 50].map((y) => S.cizgi([[13, y], [27, y]], { renk: 'muted', w: 1 })).join('') + P(S, egri([[26, 8], [56, 8], [86, 16], [104, 32]], false), 'none', 'ink', 6) + P(S, egri([[26, 8], [56, 8], [86, 16], [104, 32]], false), 'none', 'var(--kl-cihaz)', 3) + `<circle cx="90" cy="22" r="3" style="fill:${S.renk('warn')}"/>` },
    { ad: 'Video laryngoscope', ciz: (S) => P(S, duz([[6, 2], [44, 2], [44, 26], [6, 26]]), 'var(--screen)', 'ink', 1.4) + S.cizgi([[10, 18], [20, 12], [30, 16], [40, 8]], { renk: 'clin', w: 1.5 }) + P(S, duz([[18, 26], [32, 26], [32, 66], [18, 66]]), 'var(--kl-cihaz)', 'ink', 1.4) + P(S, egri([[30, 30], [62, 30], [86, 44], [96, 66]], false), 'none', 'ink', 6) + P(S, egri([[30, 30], [62, 30], [86, 44], [96, 66]], false), 'none', 'var(--kl-cihaz)', 3) },
    { ad: 'ETT + stylet', ciz: (S) => { const t = [[6, 10], [44, 14], [80, 30], [100, 56]]; return P(S, duz([[0, 5], [10, 5], [10, 15], [0, 15]]), 'basic-soft', 'basic', 1.2) + P(S, egri(t, false), 'none', 'ink', 6) + P(S, egri(t, false), 'none', 'var(--kl-maske)', 3.6) + P(S, egri(t, false), 'none', 'warn', 1.2) + `<ellipse cx="90" cy="42" rx="8" ry="5" transform="rotate(52 90 42)" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.2"/>` + S.cizgi([[60, 20], [58, 44], [40, 56]], { renk: 'basic', w: 1 }) + `<ellipse cx="38" cy="58" rx="6" ry="4" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.2"/>`; } },
    { ad: 'Bougie', ciz: (S) => P(S, egri([[4, 58], [40, 48], [80, 32], [96, 26]], false), 'none', 'warn', 4) + S.cizgi([[96, 26], [104, 14]], { renk: 'warn', w: 4 }) },
    { ad: 'Oral / nasal airway', ciz: (S) => P(S, egri([[18, 8], [18, 30], [30, 54], [52, 60]], false), 'none', 'ink', 10) + P(S, egri([[18, 8], [18, 30], [30, 54], [52, 60]], false), 'none', 'var(--kl-cihaz)', 7) + P(S, duz([[8, 4], [28, 4], [28, 9], [8, 9]]), 'clin-soft', 'clin', 1.2) + P(S, egri([[74, 6], [76, 30], [84, 52], [96, 64]], false), 'none', 'clin', 7) + P(S, egri([[74, 6], [76, 30], [84, 52], [96, 64]], false), 'none', 'clin-soft', 4) + P(S, duz([[66, 2], [82, 2], [78, 8], [70, 8]]), 'clin-soft', 'clin', 1.2) },
    { ad: 'Supraglottic device', ciz: (S) => P(S, egri([[8, 10], [40, 14], [62, 30]], false), 'none', 'ink', 8) + P(S, egri([[8, 10], [40, 14], [62, 30]], false), 'none', 'var(--kl-maske)', 5) + `<ellipse cx="80" cy="46" rx="24" ry="14" transform="rotate(34 80 46)" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.6"/>` + `<ellipse cx="80" cy="46" rx="13" ry="6" transform="rotate(34 80 46)" style="fill:${S.renk('paper')};stroke:${S.renk('clin')};stroke-width:1"/>` },
    { ad: 'Suction', ciz: (S) => P(S, egri([[4, 60], [30, 52], [62, 36], [90, 24], [100, 26]], false), 'none', 'muted', 3) + P(S, egri([[50, 42], [78, 22], [98, 10]], false), 'none', 'ink', 7) + P(S, egri([[50, 42], [78, 22], [98, 10]], false), 'none', 'var(--kl-maske)', 4) },
    { ad: 'Monitor', ciz: (S) => P(S, duz([[4, 2], [106, 2], [106, 66], [4, 66]]), 'var(--screen)', 'ink', 1.4) + S.cizgi([[10, 16], [26, 16], [30, 6], [34, 24], [38, 16], [56, 16], [60, 6], [64, 24], [68, 16], [100, 16]], { renk: 'var(--kl-ekg)', w: 1.4 }) + S.cizgi([[10, 40], [20, 32], [28, 38], [38, 40], [48, 32], [56, 38], [66, 40], [76, 32], [84, 38], [100, 40]], { renk: 'var(--kl-spo2)', w: 1.4 }) + S.cizgi([[10, 60], [18, 60], [20, 50], [34, 48], [36, 60], [50, 60], [52, 50], [66, 48], [68, 60], [100, 60]], { renk: 'var(--kl-co2)', w: 1.6 }) },
    { ad: 'Stethoscope + tape', ciz: (S) => P(S, egri([[14, 6], [14, 30], [30, 44], [46, 30], [46, 6]], false), 'none', 'ink', 2.4) + S.cizgi([[30, 44], [30, 56]], { renk: 'ink', w: 2.4 }) + `<circle cx="30" cy="60" r="7" style="fill:${S.renk('var(--kl-cihaz)')};stroke:${S.renk('ink')};stroke-width:2"/>` + `<circle cx="84" cy="40" r="18" style="fill:${S.renk('var(--kl-cihaz)')};stroke:${S.renk('muted')};stroke-width:6"/>` + `<circle cx="84" cy="40" r="9" style="fill:${S.renk('paper')};stroke:${S.renk('muted')};stroke-width:1"/>` },
    { ad: 'IV cannula', ciz: (S) => P(S, duz([[8, 30], [40, 30], [40, 44], [8, 44]]), 'var(--kl-maske)', 'muted', 1.2) + P(S, duz([[40, 26], [52, 26], [52, 48], [40, 48]]), 'basic-soft', 'basic', 1.2) + P(S, duz([[46, 14], [56, 22], [56, 52], [46, 60]]), 'basic-soft', 'basic', 1) + S.cizgi([[52, 37], [102, 37]], { renk: 'muted', w: 3 }) },
    { ad: 'Fibreoptic bronchoscope', ciz: (S) => P(S, duz([[8, 4], [26, 4], [26, 34], [8, 34]]), 'var(--kl-cihaz)', 'ink', 1.4) + `<circle cx="17" cy="12" r="4" style="fill:${S.renk('ink')}"/>` + P(S, egri([[17, 34], [24, 56], [50, 62], [78, 48], [84, 26], [100, 18]], false), 'none', 'ink', 3), kesik: true }
  ];
  const ASAMA = [[12], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], [0, 1, 9], [0, 1, 6, 8, 9], [2, 3, 4, 5, 7, 8, 9], [9, 10]];
  VIZ.kl02a_rutin = (el) => SEKIL.sahne(el, {
    baslik: B('rutin'), vb: [640, 310], vbDar: [360, 590],
    secenek: { id: 'a', ad: 'Stage', liste: KL02A_SECIM.rutin.map((r, i) => ({ d: String(i), ad: r[0] })) },
    ciz: (S, t, p) => {
      const ak = ASAMA[+p.a], sut = S.dar ? 3 : 5, cw = S.dar ? 118 : 126, ch = S.dar ? 112 : 100;
      let s = '';
      ARAC.forEach((a, i) => {
        const x = 4 + (i % sut) * cw, y = 6 + Math.floor(i / sut) * ch, on = ak.includes(i);
        s += P(S, duz([[x, y], [x + cw - 6, y], [x + cw - 6, y + ch - 8], [x, y + ch - 8]]), on ? 'accent-soft' : 'paper', on ? 'accent' : 'line', on ? 1.8 : 1, a.kesik ? ';stroke-dasharray:5 4' : '');
        s += `<g style="opacity:${on ? 1 : 0.28}">` + g(x + (cw - 6 - 110 * 0.9) / 2, y + 6, 0.9, a.ciz(S)) + '</g>';
        const ad = a.ad.length > (S.dar ? 13 : 19) ? (() => { const w = a.ad.split(' '), k = Math.ceil(w.length / 2); return [w.slice(0, k).join(' '), w.slice(k).join(' ')]; })() : a.ad;
        s += S.t(x + (cw - 6) / 2, y + ch - (Array.isArray(ad) ? 30 : 16), ad, { a: 'middle', c: 'k' + (on ? ' b' : ' m'), lh: 15 });
      });
      return s;
    },
    metin: (p) => M('rutin', +p.a)
  });

  /* ---------- kl02a_sinir: glottisin üstten görünümü + larinks sinirleri ---------- */
  const SINIR = {
    normal: { sol: 'hareket', sag: 'hareket', gevsek: 0, yara: [] },
    tekrek: { sol: 0.07, sag: 'hareket', gevsek: 0, yara: ['rekL'] },
    ikirek: { sol: 0.05, sag: 0.05, gevsek: 0, yara: ['rekL', 'rekR'], stridor: 1 },
    ikisup: { sol: 'hareket', sag: 'hareket', gevsek: 1, yara: ['supL', 'supR'] },
    ikivag: { sol: 0.3, sag: 0.3, gevsek: 2, yara: ['vagL', 'vagR'] }
  };
  function glottis(S, cx, cy, sc, aL, aR, gev, t) {
    const X = (x) => cx + x * sc, Y = (y) => cy + y * sc;
    const Q = (pts) => pts.map(([x, y]) => [X(x), Y(y)]);
    let s = P(S, egri(Q([[-118, -20], [-96, -96], [0, -118], [96, -96], [118, -20], [100, 92], [0, 112], [-100, 92]]), true), 'var(--kl-farinks)', 'none', 0);
    // ventriküler katlar ve ariepiglottik katlar
    s += P(S, egri(Q([[-70, -58], [-82, 0], [-62, 70], [-30, 78], [-40, 10], [-16, -66]]), true), 'var(--kl-doku2)', 'var(--kl-mukoza)', 1.2);
    s += P(S, egri(Q([[70, -58], [82, 0], [62, 70], [30, 78], [40, 10], [16, -66]]), true), 'var(--kl-doku2)', 'var(--kl-mukoza)', 1.2);
    const ac = (a) => 8 + 40 * a;
    const ucL = [-ac(aL), 66], ucR = [ac(aR), 66], on = [0, -62];
    // glottik aralık (trakea halkaları görünür)
    const bowL = gev ? -6 * gev : 0, bowR = gev ? 6 * gev : 0;
    const mid = (u, v, b) => [(u[0] + v[0]) / 2 + b, (u[1] + v[1]) / 2];
    s += P(S, egri(Q([on, mid(on, ucR, bowR), ucR, [0, 70], ucL, mid(on, ucL, bowL)]), true), 'var(--screen)', 'none', 0);
    [20, 40].forEach((y) => { const w = Math.min(ac(aL), ac(aR)) * (y + 62) / 128; if (w > 4) s += P(S, `M${f(X(-w * 0.8))} ${f(Y(y))}Q${f(X(0))} ${f(Y(y - 8))} ${f(X(w * 0.8))} ${f(Y(y))}`, 'none', 'var(--screen-muted)', 1.4); });
    // ses telleri
    const tel = (uc, b, yon) => egri(Q([on, mid(on, uc, b), uc, [uc[0] + yon * 12, uc[1] - 4], [yon * 14 + mid(on, uc, 0)[0], mid(on, uc, 0)[1]], [yon * 6, -58]]), true);
    const dalga = gev && !RM ? Math.sin(t * 9) * 1.5 * gev : 0;
    s += P(S, tel(ucL, bowL + dalga, -1), 'var(--screen-ink)', 'var(--kl-mukoza)', 1.2);
    s += P(S, tel(ucR, bowR - dalga, 1), 'var(--screen-ink)', 'var(--kl-mukoza)', 1.2);
    // aritenoidler ve epiglot
    [[-1, ucL], [1, ucR]].forEach(([yn, uc]) => { s += `<ellipse cx="${f(X(uc[0] + yn * 10))}" cy="${f(Y(uc[1] + 16))}" rx="${f(15 * sc)}" ry="${f(12 * sc)}" style="fill:${S.renk('var(--kl-doku2)')};stroke:${S.renk('var(--kl-mukoza)')};stroke-width:1.2"/>`; });
    s += P(S, egri(Q([[-66, -66], [-50, -100], [0, -112], [50, -100], [66, -66], [40, -80], [0, -86], [-40, -80]]), true), 'var(--kl-epiglot)', 'var(--kl-mukoza)', 1.4);
    return { s, X, Y, ucL, ucR };
  }
  VIZ.kl02a_sinir = (el) => SEKIL.sahne(el, {
    baslik: B('sinir'), vb: [640, 330], vbDar: [360, 620], hareket: true, sure: 6,
    secenek: { id: 'h', ad: 'Injury', liste: [{ d: 'normal', ad: 'Intact' }, { d: 'tekrek', ad: 'Unilateral RLN injury' }, { d: 'ikirek', ad: 'Bilateral RLN injury (acute)' }, { d: 'ikisup', ad: 'Bilateral SLN injury' }, { d: 'ikivag', ad: 'Bilateral vagal injury' }] },
    ciz: (S, t, p) => {
      const h = SINIR[p.h], ins = 0.5 - 0.5 * Math.cos((t / 3) * Math.PI * 2);
      const a = (v) => (v === 'hareket' ? 0.45 + 0.5 * ins : v);
      const cx = S.dar ? 180 : 160, cy = S.dar ? 150 : 166, sc = S.dar ? 1.1 : 1.15;
      const G = glottis(S, cx, cy, sc, a(h.sol), a(h.sag), h.gevsek, t);
      let s = G.s;
      if (h.stridor) for (let k = 0; k < 3; k++) { const r = 10 + ((t * 30 + k * 12) % 36); s += P(S, `M${f(cx - r)} ${f(cy + 40 * sc)}Q${f(cx)} ${f(cy + 40 * sc - r * 0.6)} ${f(cx + r)} ${f(cy + 40 * sc)}`, 'none', 'crit', 2, `;opacity:${f(1 - r / 46)}`); }
      s += S.t(cx, G.Y(-128), 'Anterior (epiglottis)', { a: 'middle', c: 'k m' }) + S.t(cx, G.Y(132), 'Posterior (arytenoids)', { a: 'middle', c: 'k m' });
      s += S.t(G.X(-124), G.Y(24), 'Right', { a: 'end', c: 'k m' }) + S.t(G.X(124), G.Y(24), 'Left', { c: 'k m' });
      // sinir şeması: vagus → superior laringeal (krikotiroid) ve rekürren laringeal (diğer iç kaslar)
      const ox = S.dar ? 22 : 336, oy = S.dar ? 336 : 36, W = S.dar ? 316 : 290, yara = (k) => h.yara.includes(k);
      const kx0 = ox + W * 0.3, kx1 = ox + W * 0.7;
      s += P(S, duz([[kx0, oy + 70], [kx1, oy + 70], [kx1, oy + 118], [kx0, oy + 118]]), 'var(--kl-kikirdak)', 'var(--kl-kikirdak-k)', 1.2) + S.t(ox + W / 2, oy + 99, 'Cricothyroid', { a: 'middle', c: 'k b' });
      s += P(S, duz([[kx0, oy + 132], [kx1, oy + 132], [kx1, oy + 196], [kx0, oy + 196]]), 'var(--kl-kikirdak)', 'var(--kl-kikirdak-k)', 1.2) + S.t(ox + W / 2, oy + 158, 'Other intrinsic muscles', { a: 'middle', c: 'k b' }) + S.t(ox + W / 2, oy + 180, 'abductor · adductor', { a: 'middle', c: 'k m' });
      [[-1, 'L'], [1, 'R']].forEach(([sg, yn]) => {
        const x = ox + W / 2 + sg * W * 0.42, kx = sg < 0 ? kx0 : kx1;
        const sinir = (d, k) => P(S, d, 'none', yara(k) ? 'crit' : 'basic', 3, yara(k) ? ';stroke-dasharray:6 5' : '');
        s += sinir(`M${f(x)} ${oy}L${f(x)} ${oy + 250}`, 'vag' + yn);
        s += sinir(`M${f(x)} ${oy + 30}Q${f(x)} ${oy + 94} ${f(kx)} ${oy + 94}`, 'sup' + yn);
        s += sinir(`M${f(x)} ${oy + 250}Q${f(x + sg * 18)} ${oy + 262} ${f(x - sg * 6)} ${oy + 230}Q${f(x - sg * 20)} ${oy + 166} ${f(kx)} ${oy + 166}`, 'rek' + yn);
        const isaret = (xx, yy) => S.t(xx, yy + 6, '✕', { a: 'middle', c: 'b', renk: 'crit' });
        if (yara('vag' + yn)) s += isaret(x, oy + 14);
        if (yara('sup' + yn)) s += isaret((x + kx) / 2 + sg * 10, oy + 84);
        if (yara('rek' + yn)) s += isaret((x + kx) / 2 + sg * 6, oy + 166);
      });
      s += S.t(ox + W / 2, oy + 16, 'Vagus (X) on both sides', { a: 'middle', c: 'k m' });
      s += S.t(ox + W / 2, oy + 60, 'External branch of the superior laryngeal nerve (SLN)', { a: 'middle', c: 'k', renk: 'basic' });
      s += S.t(ox + W / 2, oy + 222, 'Recurrent laryngeal nerve (RLN)', { a: 'middle', c: 'k', renk: 'basic' });
      const ses = { normal: 'Voice normal', tekrek: 'Voice quality impaired', ikirek: 'Stridor, respiratory distress', ikisup: 'Voice hoarse, tires quickly', ikivag: 'Speech severely impaired; airway rarely a problem' }[p.h];
      s += S.rozet(ox + W / 2, oy + 278, ses, { dolgu: h.stridor ? 'crit-soft' : 'accent-soft', renk: h.stridor ? 'crit' : 'accent' });
      return s;
    },
    metin: (p) => M('sinir', ['normal', 'tekrek', 'ikirek', 'ikisup', 'ikivag'].indexOf(p.h))
  });

  /* ---------- kl02a_damak: Mallampati sınıfı + laringoskopik derece ---------- */
  function agiz(S, cx, cy, sc, sinif) {
    const X = (x) => cx + x * sc, Y = (y) => cy + y * sc, Q = (pts) => pts.map(([x, y]) => [X(x), Y(y)]);
    let s = P(S, egri(Q([[-120, -6], [-90, -96], [0, -112], [90, -96], [120, -6], [86, 92], [0, 110], [-86, 92]]), true), 'var(--kl-dudak)', 'var(--kl-ten)', 1.6);
    const ic = Q([[-100, -4], [-76, -80], [0, -94], [76, -80], [100, -4], [70, 78], [0, 92], [-70, 78]]);
    s += `<clipPath id="kl02a-agiz"><path d="${egri(ic, true)}"/></clipPath>`;
    s += P(S, egri(ic, true), 'var(--kl-farinks)', 'var(--kl-mukoza)', 1.2);
    let c = '';
    c += P(S, egri(Q([[-104, -40], [-60, -96], [0, -104], [60, -96], [104, -40], [64, -34], [0, -40], [-64, -34]]), true), 'var(--kl-damak)', 'var(--kl-mukoza)', 1.2);
    [-24, -12, 0, 12, 24].forEach((x) => { c += S.cizgi(Q([[x * 2, -84], [x * 2.4, -58]]), { renk: 'var(--kl-mukoza)', w: 1 }); });
    c += P(S, egri(Q([[-104, -38], [-64, -34], [0, -40], [64, -34], [104, -38], [100, 20], [70, -6], [40, -14], [16, -12], [0, -14], [-16, -12], [-40, -14], [-70, -6], [-100, 20]]), true), 'var(--kl-doku2)', 'var(--kl-mukoza)', 1.2);
    c += P(S, egri(Q([[-12, -16], [-11, 10], [0, 26], [11, 10], [12, -16]]), true), 'var(--kl-doku2)', 'var(--kl-mukoza)', 1.4);
    [-1, 1].forEach((yn) => {
      c += P(S, egri(Q([[yn * 40, -14], [yn * 62, 10], [yn * 72, 60], [yn * 80, 60], [yn * 74, 6], [yn * 56, -18]]), true), 'var(--kl-doku2)', 'var(--kl-mukoza)', 1.2);
      c += P(S, egri(Q([[yn * 18, -12], [yn * 32, 14], [yn * 40, 60], [yn * 48, 60], [yn * 42, 10], [yn * 28, -14]]), true), 'var(--kl-doku2)', 'var(--kl-mukoza)', 1.2);
    });
    const ust = [104, 52, 8, -40][sinif];
    c += P(S, egri(Q([[-130, 130], [-120, ust + 40], [-70, ust + 6], [0, ust - 4], [70, ust + 6], [120, ust + 40], [130, 130]]), true), 'var(--kl-dil)', 'var(--kl-mukoza)', 1.6);
    c += S.cizgi(Q([[0, ust + 14], [0, ust + 70]]), { renk: 'var(--kl-mukoza)', w: 1.2 });
    s += `<g clip-path="url(#kl02a-agiz)">${c}</g>`;
    [-1, 1].forEach((yn) => { for (let k = 0; k < 4; k++) { const x = yn * (10 + k * 20); s += P(S, egri(Q([[x - 9 * yn, -96 + k * 4], [x + 9 * yn, -96 + k * 5], [x + 8 * yn, -86 + k * 5], [x - 8 * yn, -86 + k * 4]]), true), 'var(--kl-dis)', 'var(--kl-kemik-k)', 1); } });
    return { s, X, Y, ust };
  }
  function larinks(S, cx, cy, sc, derece) {
    const X = (x) => cx + x * sc, Y = (y) => cy + y * sc, Q = (pts) => pts.map(([x, y]) => [X(x), Y(y)]);
    const kont = Q([[-110, -100], [110, -100], [110, 100], [-110, 100]]);
    let s = `<clipPath id="kl02a-lar"><path d="${egri(Q([[-110, -10], [-80, -96], [0, -108], [80, -96], [110, -10], [80, 92], [0, 104], [-80, 92]]), true)}"/></clipPath>`;
    let c = P(S, duz(kont), 'var(--kl-farinks)', 'none', 0);
    c += P(S, egri(Q([[-60, -10], [-72, 40], [-50, 86], [-24, 92], [-30, 40], [-12, -10]]), true), 'var(--kl-doku2)', 'var(--kl-mukoza)', 1.2) + P(S, egri(Q([[60, -10], [72, 40], [50, 86], [24, 92], [30, 40], [12, -10]]), true), 'var(--kl-doku2)', 'var(--kl-mukoza)', 1.2);
    c += P(S, egri(Q([[0, -6], [20, 40], [30, 76], [0, 82], [-30, 76], [-20, 40]]), true), 'var(--screen)', 'none', 0);
    c += P(S, egri(Q([[0, -6], [-20, 40], [-30, 76], [-40, 74], [-22, 30], [-4, -8]]), true), 'var(--screen-ink)', 'var(--kl-mukoza)', 1) + P(S, egri(Q([[0, -6], [20, 40], [30, 76], [40, 74], [22, 30], [4, -8]]), true), 'var(--screen-ink)', 'var(--kl-mukoza)', 1);
    [-1, 1].forEach((yn) => { c += `<ellipse cx="${f(X(yn * 38))}" cy="${f(Y(88))}" rx="${f(16 * sc)}" ry="${f(12 * sc)}" style="fill:${S.renk('var(--kl-doku2)')};stroke:${S.renk('var(--kl-mukoza)')};stroke-width:1.2"/>`; });
    // epiglot: derece büyüdükçe öne düşer ve aralığı örter; derece IV'te o da görünmez
    const eY = [-46, 8, 76, 76][derece];
    c += P(S, egri(Q([[-58, eY - 34], [-40, eY + 4], [0, eY + 16], [40, eY + 4], [58, eY - 34], [0, eY - 26]]), true), 'var(--kl-epiglot)', 'var(--kl-mukoza)', 1.4);
    // dil + bıçak örtüsü
    const alt = [-58, -50, -40, 108][derece];
    c += P(S, egri(Q([[-120, -120], [120, -120], [120, alt - 30], [60, alt - 4], [0, alt + 4], [-60, alt - 4], [-120, alt - 30]]), true), 'var(--kl-dil)', 'var(--kl-mukoza)', 1.4);
    c += P(S, duz(Q([[-26, -120], [26, -120], [22, -72], [-22, -72]])), 'var(--kl-cihaz)', 'ink', 1.4, ';opacity:.85');
    s += `<g clip-path="url(#kl02a-lar)">${c}</g>`;
    s += P(S, egri(Q([[-110, -10], [-80, -96], [0, -108], [80, -96], [110, -10], [80, 92], [0, 104], [-80, 92]]), true), 'none', 'line', 2);
    return { s, X, Y };
  }
  VIZ.kl02a_damak = (el) => SEKIL.sahne(el, {
    baslik: B('damak'), vb: [640, 320], vbDar: [360, 580],
    secenek: { id: 'm', ad: 'Mallampati class', liste: ['I', 'II', 'III', 'IV'].map((d, i) => ({ d: String(i), ad: 'Class ' + d })) },
    param: [{ id: 'd', ad: 'Laryngoscopic grade', min: 1, max: 4, adim: 1, deger: 1 }],
    ciz: (S, t, p) => {
      const m = +p.m, d = p.d - 1;
      const ax = S.dar ? 150 : 130, ay = S.dar ? 140 : 156, lx = S.dar ? 180 : 512, ly = S.dar ? 448 : 156, sc = S.dar ? 0.98 : 0.92;
      const A = agiz(S, ax, ay, sc, m), L = larinks(S, lx, ly, sc, d);
      let s = A.s + L.s;
      s += S.t(ax, S.dar ? 22 : 18, 'Seated patient · mouth open, tongue out', { a: 'middle', c: 'k b' });
      s += S.t(lx, S.dar ? 332 : 18, 'Laryngoscopy · grade ' + ['I', 'II', 'III', 'IV'][d], { a: 'middle', c: 'k b' });
      const gor = [[true, true, true, true], [true, true, true, 'upper'], [true, true, false, false], [true, false, false, false]][m];
      const it = [
        { p: [A.X(-30), A.Y(-74)], ad: 'Hard palate', soluk: !gor[0] },
        { p: [A.X(54), A.Y(-24)], ad: 'Soft palate', soluk: !gor[1] },
        { p: [A.X(0), A.Y(12)], ad: 'Uvula', soluk: !gor[2] },
        { p: [A.X(-70), A.Y(40)], ad: gor[3] === 'upper' ? 'Pillars (upper part)' : 'Pillars', soluk: !gor[3] }
      ].map((q) => ({ ...q, renk: q.soluk ? 'muted' : 'ink' }));
      s += S.dar ? etiket(S, it, { ly: 272 }) : etiket(S, it, { x: 262, a: 'start', ara: 24 });
      const eY = [-46, 8, 76, 76][d];
      if (d < 3) s += S.t(L.X(0), L.Y(eY - 14), 'Epiglottis', { a: 'middle', c: 'k b' });
      if (d < 2) s += S.t(L.X(0), L.Y(d === 0 ? 56 : 70), d === 0 ? 'Glottis' : 'Posterior part', { a: 'middle', c: 'k b', renk: 'var(--screen-ink)' });
      if (d === 3) s += S.t(L.X(0), L.Y(30), 'Soft tissue only', { a: 'middle', c: 'k b' });
      return s;
    },
    metin: (p) => M('damak', +p.m) + ' ' + KL02A_DERECE[p.d - 1]
  });

  /* ---------- kl02a_ultrason: boyunda enine trakea görüntüsü ---------- */
  const tohum = (n) => { let x = n; return () => { x = (x * 16807) % 2147483647; return x / 2147483647; }; };
  const BENEK = (() => { const r = tohum(7); return Array.from({ length: 260 }, () => [r(), r(), r()]); })();
  VIZ.kl02a_ultrason = (el) => SEKIL.sahne(el, {
    baslik: B('ultrason'), vb: [640, 320], vbDar: [360, 520], hareket: true, sure: 6,
    secenek: { id: 'u', ad: 'Image', liste: KL02A_SECIM.ultrason.map((r, i) => ({ d: String(i), ad: r[0] })) },
    ciz: (S, t, p) => {
      const u = +p.u, W = S.dar ? 344 : 380, H = 250, x0 = 8, y0 = S.dar ? 40 : 46;
      const X = (x) => x0 + x * W, Y = (y) => y0 + y * H;
      let s = `<defs><clipPath id="kl02a-us"><rect x="${x0}" y="${y0}" width="${W}" height="${H}" rx="6"/></clipPath><filter id="kl02a-gren" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0.93 0 0 0 0 0.91 0 0 0 0 0.84 1.6 0 0 0 -0.55"/></filter></defs>`;
      s += P(S, egri([[X(0.38), y0 - 30], [X(0.62), y0 - 30], [X(0.66), y0 - 6], [X(0.34), y0 - 6]], true), 'var(--kl-cihaz)', 'ink', 1.4);
      s += S.t(X(0.68), y0 - 14, 'Probe (transverse)', { c: 'k m' });
      let c = `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" style="fill:var(--screen)"/>`;
      const gri = (o) => `rgba(237,231,214,${o})`;
      c += `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" style="fill:${gri(0.16)}"/><rect x="${x0}" y="${y0}" width="${W}" height="${H * 0.07}" style="fill:${gri(0.6)}"/>`;
      c += P(S, egri([[X(0), Y(0.07)], [X(0.3), Y(0.09)], [X(0.46), Y(0.12)], [X(0.46), Y(0.26)], [X(0.2), Y(0.3)], [X(0), Y(0.28)]], true), gri(0.08), 'none', 0) + P(S, egri([[X(1), Y(0.07)], [X(0.7), Y(0.09)], [X(0.54), Y(0.12)], [X(0.54), Y(0.26)], [X(0.8), Y(0.3)], [X(1), Y(0.28)]], true), gri(0.08), 'none', 0);
      c += P(S, egri([[X(0.06), Y(0.34)], [X(0.3), Y(0.3)], [X(0.5), Y(0.29)], [X(0.7), Y(0.3)], [X(0.94), Y(0.34)], [X(0.9), Y(0.56)], [X(0.72), Y(0.62)], [X(0.62), Y(0.4)], [X(0.38), Y(0.4)], [X(0.28), Y(0.62)], [X(0.1), Y(0.56)]], true), gri(0.5), 'none', 0);
      // trakea halkası: hipoekoik kıkırdak, parlak hava–mukoza çizgisi, arkada gölge
      const tr = (a) => `M${f(X(0.5 - a))} ${f(Y(0.74))}A${f(W * a)} ${f(H * 0.32)} 0 0 1 ${f(X(0.5 + a))} ${f(Y(0.74))}`;
      c += `<path d="${tr(0.17)}L${f(X(0.66))} ${f(Y(1))}L${f(X(0.34))} ${f(Y(1))}Z" style="fill:var(--screen)"/>`;
      c += `<path d="${tr(0.15)}" style="fill:none;stroke:${gri(0.16)};stroke-width:${f(H * 0.05)}"/>`;
      c += `<path d="${tr(0.125)}" style="fill:none;stroke:${gri(0.95)};stroke-width:2.6"/>`;
      // özofagus: trakeanın arkasında ve yanında (görüntünün sağı = hastanın solu)
      const ex = X(0.72), ey = Y(0.8), er = (u === 2 ? 0.095 : 0.06) * W;
      c += `<ellipse cx="${f(ex)}" cy="${f(ey)}" rx="${f(er)}" ry="${f(er * 0.7)}" style="fill:${gri(0.2)};stroke:${gri(0.5)};stroke-width:3"/>`;
      c += `<ellipse cx="${f(ex)}" cy="${f(ey)}" rx="${f(er * 0.55)}" ry="${f(er * 0.36)}" style="fill:${gri(u === 2 ? 0.08 : 0.32)}"/>`;
      if (u === 2) {
        const k = RM ? 1 : Math.min(1, (t % 6) / 1.2);
        [-0.36, 0.36].forEach((d) => { c += `<path d="M${f(ex - er * 0.7)} ${f(ey + d * er)}Q${f(ex)} ${f(ey + d * er - 3)} ${f(ex + er * 0.7)} ${f(ey + d * er)}" style="fill:none;stroke:${gri(0.95)};stroke-width:2.6;opacity:${f(k)}"/>`; });
        c += `<path d="M${f(ex - er * 0.6)} ${f(ey + er * 0.4)}L${f(ex + er * 0.6)} ${f(ey + er * 0.4)}L${f(ex + er * 0.9)} ${f(Y(1))}L${f(ex - er * 0.9)} ${f(Y(1))}Z" style="fill:var(--screen);opacity:${f(0.8 * k)}"/>`;
      }
      if (u === 1) {
        for (let k = 0; k < 18; k++) {
          const a = BENEK[k][0], ph = RM ? 0.5 : (t * 1.6 + BENEK[k][2]) % 1;
          c += `<circle cx="${f(X(0.4 + a * 0.2))}" cy="${f(Y(0.6 + 0.08 * Math.sin(ph * 6.28 + k)))}" r="2" style="fill:${gri(0.9 * Math.sin(ph * 3.14))}"/>`;
        }
      }
      c += `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" filter="url(#kl02a-gren)" style="opacity:.55"/>`;
      s += `<g clip-path="url(#kl02a-us)">${c}</g>`;
      const it = [
        { p: [X(0.24), Y(0.18)], ad: 'Strap muscles' },
        { p: [X(0.18), Y(0.45)], ad: 'Thyroid' },
        { p: [X(0.5), Y(0.47)], ad: 'Tracheal ring' },
        { p: [X(0.5), Y(0.86)], ad: 'Acoustic shadow' },
        { p: [ex, ey], ad: u === 2 ? 'Tube in the oesophagus' : 'Oesophagus', renk: u === 2 ? 'crit' : undefined }
      ];
      if (u === 1) it.push({ p: [X(0.5), Y(0.62)], ad: 'Area of movement', renk: 'ok' });
      s += S.dar ? etiket(S, it, { ly: y0 + H + 30 }) : etiket(S, it, { x: 410, a: 'start', ara: 26 });
      s += S.t(S.dar ? x0 + W : 630, S.dar ? 510 : 312, 'Schematic drawing', { a: 'end', c: 'k m' });
      return s;
    },
    metin: (p) => M('ultrason', +p.u)
  });

  /* ---------- kl02a_kanul: tonus kaybı ve iki kanül (orta sagittal kesit) ---------- */
  VIZ.kl02a_kanul = (el) => SEKIL.sahne(el, {
    baslik: B('kanul'), vb: [640, 350], vbDar: [360, 420], hareket: true, sure: 6,
    secenek: { id: 'k', ad: 'Condition', liste: KL02A_SECIM.kanul.map((r, i) => ({ d: String(i), ad: r[0] })) },
    ciz: (S, t, p) => {
      const k = +p.k, sc = S.dar ? 0.98 : 1.0, tx = S.dar ? 30 : 20, ty = 8;
      const durum = [{ dT: 30 }, { dT: -4, cene: 1 }, { dT: -6, oral: true }, { dT: 6, nazal: true }][k];
      let ic = kesit(S, durum);
      const yol = durum.oral ? YOL_AGIZ : YOL_BURUN;
      ic += k === 0 ? akim(S, YOL_BURUN, t, { dur: 0.42, n: 5, hiz: 0.5, renk: 'crit' }) : S.akis(yol, t, { n: 7, hiz: 0.3, renk: 'basic' });
      let s = g(tx, ty, sc, ic);
      const A = (x, y) => [tx + sc * x, ty + sc * y];
      const it = [
        { p: A(120, 150), ad: 'Tongue' },
        { p: A(186, 210), ad: 'Epiglottis', renk: 'basic' },
        { p: A(214, 140), ad: 'Posterior pharyngeal wall' },
        { p: A(186 + (k === 0 ? 18 : 0), 140), ad: 'Soft palate' }
      ];
      if (k === 1) it.push({ p: A(64, 190), ad: 'Mandible forward', renk: 'accent' });
      if (k === 2) it.push({ p: A(140, 122), ad: 'Oral airway', renk: 'clin' });
      if (k === 3) it.push({ p: A(160, 97), ad: 'Nasal airway', renk: 'clin' }, { p: A(206, 186), ad: 'Tip above the epiglottis', renk: 'clin' });
      s += S.dar ? etiket(S, it, { ly: 352 }) : etiket(S, it, { x: 360, a: 'start', ara: 26 });
      if (!S.dar) s += S.rozet(490, 330, k === 0 ? 'Tongue and epiglottis on the posterior wall' : 'Air passage open', { dolgu: k === 0 ? 'crit-soft' : 'ok-soft', renk: k === 0 ? 'crit' : 'ok' });
      return s;
    },
    metin: (p) => M('kanul', +p.k)
  });

  /* ---------- kl02a_rampa: baş ve gövdenin yerleşimi ---------- */
  VIZ.kl02a_rampa = (el) => SEKIL.sahne(el, {
    baslik: B('rampa'), vb: [640, 340], vbDar: [360, 440],
    secenek: { id: 'r', ad: 'Position', liste: KL02A_SECIM.rampa.map((r, i) => ({ d: String(i), ad: r[0] })) },
    ciz: (S, t, p) => {
      const r = +p.r, W = S.w, masaY = S.dar ? 360 : 290, sc = r === 2 ? (S.dar ? 0.56 : 0.62) : (S.dar ? 0.7 : 0.78);
      let s = P(S, duz([[10, masaY], [W - 10, masaY], [W - 10, masaY + 12], [10, masaY + 12]]), 'var(--kl-cihaz)', 'muted', 1.4);
      s += S.cizgi([[40, masaY + 12], [40, masaY + 40]], { renk: 'muted', w: 5 }) + S.cizgi([[W - 40, masaY + 12], [W - 40, masaY + 40]], { renk: 'muted', w: 5 });
      // destek yüzeyi: x → yüzey y
      let yuzey = () => masaY, aci = 90;
      const x1 = W - 14, x0 = W - (S.dar ? 250 : 330), tan = Math.tan(Math.PI / 6);
      if (r === 2) {
        yuzey = (x) => masaY - Math.max(0, Math.min(x1, x) - x0) * tan;
        s += P(S, duz([[x0, masaY], [x1, masaY], [x1, masaY - (x1 - x0) * tan]]), 'basic-soft', 'basic', 1.6);
        s += P(S, `M${x0 + 70} ${masaY}A70 70 0 0 0 ${f(x0 + 70 * Math.cos(Math.PI / 6))} ${f(masaY - 70 * Math.sin(Math.PI / 6))}`, 'none', 'accent', 2.4);
        s += S.t(x0 + 80, masaY - 12, '30°', { c: 'b', renk: 'accent' });
        aci = 60;
      }
      const yx = r === 2 ? x0 + (S.dar ? 150 : 200) : W * (S.dar ? 0.5 : 0.56);
      if (r === 0) {
        const yp = [[yx + 10, masaY], [yx + 34, masaY - 26], [yx + 150, masaY - 30], [yx + 180, masaY]];
        s += P(S, egri(yp, true), 'var(--kl-yastik)', 'muted', 1.4);
        yuzey = (x) => (x > yx + 30 && x < yx + 160 ? masaY - 28 : masaY);
        aci = 84;
      }
      // kesiti döndür, arka sınırını yüzeye oturt
      const piv = [264, 200], rad = (aci * Math.PI) / 180;
      const R0 = (x, y) => { const dx = (x - piv[0]) * sc, dy = (y - piv[1]) * sc; return [dx * Math.cos(rad) - dy * Math.sin(rad), dx * Math.sin(rad) + dy * Math.cos(rad)]; };
      let px = yx, py = 0, en = 1e9;
      for (let k = 0; k <= 12; k++) { const q = R0(266, k * 27.5); en = Math.min(en, yuzey(px + q[0]) - q[1]); }
      py = en;
      const R = (x, y) => { const q = R0(x, y); return [px + q[0], py + q[1]]; };
      s += `<g transform="translate(${f(px)} ${f(py)}) rotate(${aci}) scale(${sc}) translate(${-piv[0]} ${-piv[1]})">${kesit(S, {})}</g>`;
      if (r === 1) {
        const a = R(246, 330), b = R(246, 60);
        s += S.cizgi([a, b], { renk: 'accent', w: 3, kesik: true });
        s += S.ok([[a[0] - 34, a[1]], [a[0] - 4, a[1]]], { renk: 'accent', w: 3 }) + S.ok([[b[0] + 34, b[1]], [b[0] + 4, b[1]]], { renk: 'accent', w: 3 });
        s += S.t(W / 2, 26, 'Head neutral · neck stabilised in line', { a: 'middle', c: 'k b', renk: 'accent' });
      }
      if (r === 0) {
        s += S.t(W / 2, 26, 'Sniffing: oral–pharyngeal axis alignment', { a: 'middle', c: 'k b', renk: 'accent' });
        s += S.t(yx + 96, masaY - 6, 'pillow', { a: 'middle', c: 'k m' });
      }
      if (r >= 2) {
        const lx = S.dar ? 64 : 110, ly = S.dar ? 82 : 92, k = r === 2 ? 1 : 0.55;
        s += S.t(lx, ly - 52, 'FRC', { a: 'middle', c: 'k b' });
        [-1, 1].forEach((yn) => {
          s += P(S, egri([[lx + yn * 6, ly - 36], [lx + yn * 30, ly - 26], [lx + yn * 38, ly + 18], [lx + yn * 30, ly + 36], [lx + yn * 6, ly + 30]], true), 'paper', 'basic', 1.6);
          const ust = ly + 34 - 62 * k;
          s += P(S, egri([[lx + yn * 7, ust + 4], [lx + yn * 28, ust], [lx + yn * 34, ly + 20], [lx + yn * 28, ly + 33], [lx + yn * 7, ly + 28]], true), 'basic-soft', 'none', 0);
        });
        s += S.cizgi([[lx, ly - 42], [lx, ly - 4]], { renk: 'basic', w: 3 });
        s += S.t(lx, ly + 58, r === 2 ? 'maintained on the ramp' : 'reduced supine', { a: 'middle', c: 'k', renk: r === 2 ? 'ok' : 'crit' });
      }
      return s;
    },
    metin: (p) => M('rampa', +p.r)
  });

  /* ---------- kl02a_rezerv: FRC'deki oksijen deposu ve apneik oksijenasyon ---------- */
  VIZ.kl02a_rezerv = (el) => SEKIL.sahne(el, {
    baslik: B('rezerv'), vb: [640, 330], vbDar: [360, 600], hareket: true, sure: 4,
    secenek: { id: 'o', ad: 'Pharynx', liste: [{ d: 'yok', ad: 'No O₂ flow' }, { d: 'var', ad: '100% O₂ to the open airway' }] },
    param: [{ id: 'frc', ad: 'FRC', min: 1, max: 2.5, adim: 0.1, deger: 2, birim: 'L' }, { id: 'fo', ad: 'O₂ fraction in the FRC', min: 21, max: 90, adim: 1, deger: 90, birim: '%' }, { id: 'vo', ad: 'O₂ consumption', min: 200, max: 400, adim: 10, deger: 250, birim: 'mL/min' }],
    ciz: (S, t, p) => {
      const gx = S.dar ? 58 : 62, gy = 24, gw = S.dar ? 284 : 330, gh = S.dar ? 210 : 240;
      const X = (m) => gx + (m / 12) * gw, Y = (l) => gy + gh - (l / 2.5) * gh;
      let s = P(S, duz([[X(5), gy], [X(8), gy], [X(8), gy + gh], [X(5), gy + gh]]), 'ok-soft', 'none', 0, ';opacity:.8') + S.t((X(5) + X(8)) / 2, gy + 18, '5–8 min', { a: 'middle', c: 'k b', renk: 'ok' });
      [0, 2, 4, 6, 8, 10, 12].forEach((m) => { s += S.cizgi([[X(m), gy], [X(m), gy + gh]], { renk: 'line', w: 1 }) + S.t(X(m), gy + gh + 18, String(m), { a: 'middle', c: 'k m' }); });
      [0, 0.5, 1, 1.5, 2, 2.5].forEach((l) => { s += S.cizgi([[gx, Y(l)], [gx + gw, Y(l)]], { renk: 'line', w: 1 }) + S.t(gx - 8, Y(l) + 5, String(l), { a: 'end', c: 'k m' }); });
      s += S.cizgi([[gx, gy], [gx, gy + gh], [gx + gw, gy + gh]], { renk: 'ink', w: 1.6 });
      s += S.t(gx + gw / 2, gy + gh + 40, 'Apnoea time (min)', { a: 'middle', c: 'k' }) + S.t(16, gy + gh / 2, 'O₂ in the FRC (L)', { a: 'middle', c: 'k', r: -90 });
      const dep = p.frc * p.fo / 100, v = p.vo / 1000, son = dep / v;
      const hava = p.frc * 0.21, hs = hava / v;
      s += S.cizgi([[X(0), Y(hava)], [X(Math.min(12, hs)), Y(Math.max(0, hava - v * Math.min(12, hs)))]], { renk: 'muted', w: 2, kesik: true });
      s += S.cizgi([[X(0), Y(dep)], [X(Math.min(12, son)), Y(Math.max(0, dep - v * Math.min(12, son)))]], { renk: 'basic', w: 3.2 });
      s += `<circle cx="${f(X(0))}" cy="${f(Y(dep))}" r="5" style="fill:${S.renk('basic')}"/>` + S.t(X(0) + 10, Y(dep) - 8, S2(dep, 2) + ' L', { c: 'b k', renk: 'basic' });
      if (son <= 12) s += `<circle cx="${f(X(son))}" cy="${f(Y(0))}" r="5" style="fill:${S.renk('crit')}"/>` + S.t(X(son), Y(0) - 10, '≈' + S2(son, 1) + ' min', { a: 'middle', c: 'b k', renk: 'crit' });
      s += S.t(X(Math.min(hs, 11)) + 6, Y(hava * 0.5) - 4, 'room air', { c: 'k m' });
      // alveol paneli
      const ax = S.dar ? 180 : 520, ay = S.dar ? 450 : 150;
      s += S.t(ax, ay - 112, 'Alveolus in apnoea', { a: 'middle', c: 'k b' });
      s += P(S, duz([[ax - 12, ay - 100], [ax + 12, ay - 100], [ax + 12, ay - 46], [ax - 12, ay - 46]]), 'paper', 'var(--kl-mukoza)', 1.6);
      s += P(S, egri([[ax - 12, ay - 46], [ax - 58, ay - 30], [ax - 66, ay + 14], [ax - 34, ay + 46], [ax + 34, ay + 46], [ax + 66, ay + 14], [ax + 58, ay - 30], [ax + 12, ay - 46]], true), 'basic-soft', 'basic', 1.8);
      s += P(S, egri([[ax - 90, ay + 64], [ax, ay + 54], [ax + 90, ay + 64], [ax + 90, ay + 82], [ax, ay + 72], [ax - 90, ay + 82]], true), 'crit-soft', 'crit', 1.6);
      s += S.t(ax - 96, ay + 96, 'capillary blood', { c: 'k m' });
      s += S.akis([[ax - 30, ay + 10], [ax - 30, ay + 66]], t, { n: 4, hiz: 0.8, renk: 'basic', r: 4 });
      s += S.akis([[ax - 6, ay + 10], [ax - 6, ay + 66]], t + 0.3, { n: 4, hiz: 0.8, renk: 'basic', r: 4 });
      s += S.akis([[ax + 30, ay + 66], [ax + 30, ay + 10]], t, { n: 2, hiz: 0.5, renk: 'warn', r: 4 });
      s += S.t(ax - 60, ay + 30, 'O₂', { a: 'end', c: 'b k', renk: 'basic' }) + S.t(ax + 42, ay + 30, 'CO₂', { c: 'b k', renk: 'warn' });
      if (p.o === 'var') { s += S.akis([[ax, ay - 140], [ax, ay - 40], [ax, ay]], t, { n: 5, hiz: 0.6, renk: 'ok', r: 4 }); s += S.t(ax + 18, ay - 76, '100% O₂ drawn in', { c: 'k b', renk: 'ok' }); }
      else s += S.t(ax + 18, ay - 76, 'no entry', { c: 'k m' });
      return s;
    },
    metin: (p) => {
      const dep = p.frc * p.fo / 100, son = dep / (p.vo / 1000);
      return `Store ${S2(p.frc, 1)} L × ${p.fo}% = <b>${S2(dep, 2)} L</b> O₂; a rough division by consumption of ${p.vo} mL/min gives ≈ ${S2(son, 1)} min (a schematic calculation assuming linear consumption). ` + (p.o === 'var' ? M('rezerv', 1) : M('rezerv', 0));
    }
  });
  const S2 = (n, d) => (+n).toFixed(d);

  /* ---------- kl02a_maske: maskede gazın yolu, kaçak ve ölü boşluk ---------- */
  VIZ.kl02a_maske = (el) => SEKIL.sahne(el, {
    baslik: B('maske'), vb: [640, 350], vbDar: [360, 480], hareket: true, sure: 4,
    secenek: { id: 'm', ad: 'Show', liste: KL02A_SECIM.maske.map((r, i) => ({ d: String(i), ad: r[0] })) },
    ciz: (S, t, p) => {
      const m = +p.m, sc = S.dar ? 0.9 : 0.98, tx = S.dar ? 62 : 80, ty = S.dar ? 30 : 12;
      const ins = (t % 4) < 2;
      let ic = kesit(S, { dT: -4 }) + maske(S, { kacak: m === 1, olu: m === 2 });
      const xc = 8, cy = 114;
      const giris = [[xc - 51, cy - 66], [xc - 51, cy - 20], [xc - 40, cy], [xc - 6, cy], [24, 108], [40, 99], [90, 84], [140, 78], [180, 82], [204, 100], [208, 140], [204, 190], [196, 228], [178, 262], [175, 330]];
      if (m === 1) {
        ic += S.akis(giris.slice(0, 5), t, { n: 4, hiz: 0.5, renk: 'basic' });
        ic += S.akis([[24, 150], [34, 180], [30, 214], [10, 240]], t, { n: 4, hiz: 0.7, renk: 'crit' });
      } else {
        ic += S.akis(giris, ins ? t : 0, { n: 8, hiz: 0.25, renk: 'basic', ters: !ins });
        if (!ins && m === 0) for (let k = 0; k < 14; k++) { const a = BENEK[k]; ic += `<circle cx="${f(16 + a[0] * 18)}" cy="${f(70 + a[1] * 90)}" r="${f(1.4 + a[2] * 1.6)}" style="fill:${S.renk('basic')};opacity:${f(0.25 + 0.35 * (((t % 4) - 2) / 2))}"/>`; }
      }
      let s = g(tx, ty, sc, ic);
      const A = (x, y) => [tx + sc * x, ty + sc * y];
      const it = [
        { p: A(xc - 20, cy), ad: '22 mm port', renk: 'basic' },
        { p: A(xc - 51, cy - 50), ad: 'Right-angled connector' },
        { p: A(14, 150), ad: 'Transparent body', renk: 'basic' },
        { p: A(66, 48), ad: 'Cushioned edge', renk: 'clin' },
        { p: A(xc - 4, cy - 18), ad: 'Strap hook' }
      ];
      if (m === 1) it.push({ p: A(40, 200), ad: 'Leak at the edge', renk: 'crit' });
      if (m === 2) it.push({ p: A(34, 120), ad: 'Dead space', renk: 'accent' });
      s += S.dar ? etiket(S, it, { ly: 404 }) : etiket(S, it, { x: 380, a: 'start', ara: 26 });
      if (m === 2 && !S.dar) {
        // erişkin ve pediatrik maskenin derinliği yan yana
        const bx = 520, by = 270;
        s += S.t(bx, by - 20, 'Body depth', { a: 'middle', c: 'k b' });
        s += P(S, `M${bx - 90} ${by + 40}Q${bx - 60} ${by - 4} ${bx - 30} ${by + 40}Z`, 'accent-soft', 'basic', 2) + P(S, `M${bx + 30} ${by + 40}Q${bx + 60} ${by + 24} ${bx + 90} ${by + 40}Z`, 'accent-soft', 'basic', 2);
        s += S.t(bx - 60, by + 60, 'Adult', { a: 'middle', c: 'k' }) + S.t(bx + 60, by + 60, 'Paediatric (shallow)', { a: 'middle', c: 'k' });
      }
      if (m === 0) s += S.rozet(S.dar ? 180 : 500, S.dar ? 14 : 330, ins ? 'Inspiration: gas to the face' : 'Expiration: mist in the body', { dolgu: 'basic-soft', renk: 'basic' });
      return s;
    },
    metin: (p) => M('maske', +p.m)
  });

  /* ---------- kl02a_tutus: maske ve mandibula üzerindeki kuvvetler ---------- */
  VIZ.kl02a_tutus = (el) => SEKIL.sahne(el, {
    baslik: B('tutus'), vb: [640, 360], vbDar: [360, 540], hareket: true, sure: 6,
    secenek: { id: 'e', ad: 'Technique', liste: KL02A_SECIM.tutus.map((r, i) => ({ d: String(i), ad: r[0] })) },
    ciz: (S, t, p) => {
      const e = +p.e, sc = S.dar ? 0.88 : 0.96, tx = S.dar ? 62 : 74, ty = S.dar ? 14 : 10;
      const k = RM ? 1 : Math.min(1, t / 1.6);
      const yanlis = e === 2;
      const cene = yanlis ? 0 : k, dT = yanlis ? 30 : 30 - 36 * k;
      let ic = kesit(S, { dT, cene }) + maske(S, { dirsek: true });
      const acik = !yanlis && k > 0.8;
      ic += acik ? S.akis(YOL_BURUN, t, { n: 6, hiz: 0.35, renk: 'basic' }) : akim(S, YOL_BURUN, t, { dur: 0.42, n: 4, hiz: 0.5, renk: 'crit' });
      const ok = (a, b, renk, w = 4) => S.ok([a, b], { renk, w });
      const jx = -11 * cene;
      if (e === 0 || e === 2) ic += ok([-26, 66], [10, 78], 'accent') + ok([-14, 160], [16, 160], 'accent');
      if (e === 0) ic += ok([92 + jx, 236], [92 + jx, 206], 'accent') + ok([194 + jx, 206], [164 + jx, 190], 'ok', 5);
      if (e === 1) ic += ok([-26, 62], [10, 74], 'accent') + ok([-26, 168], [10, 162], 'accent') + ok([200 + jx, 210], [164 + jx, 190], 'ok', 6) + ok([200 + jx, 186], [170 + jx, 176], 'ok', 4);
      if (yanlis) ic += ok([112, 246], [112, 214], 'crit', 5) + S.t(124, 240, '✕', { c: 'b', renk: 'crit' });
      let s = g(tx, ty, sc, ic);
      const A = (x, y) => [tx + sc * x, ty + sc * y];
      const it = e === 0 ? [
        { p: A(-8, 72), ad: 'Thumb and index finger press on the mask', renk: 'accent' },
        { p: A(92 + jx, 222), ad: 'Middle + ring: bony mandible', renk: 'accent' },
        { p: A(182 + jx, 200), ad: 'Little finger lifts the jaw forwards at its angle', renk: 'ok' },
        { p: A(200, 150), ad: 'Tongue lifts off the posterior wall' }
      ] : e === 1 ? [
        { p: A(-8, 68), ad: 'Both thumbs on the mask', renk: 'accent' },
        { p: A(186 + jx, 200), ad: 'Fingertips push the jaw forward', renk: 'ok' },
        { p: A(200, 150), ad: 'Tongue lifts off the posterior wall' }
      ] : [
        { p: A(112, 230), ad: 'Finger pressure on soft tissue', renk: 'crit' },
        { p: A(190, 160), ad: 'Tongue pushed back: obstruction', renk: 'crit' }
      ];
      s += S.dar ? etiket(S, it, { ly: 380, sut: 1 }) : etiket(S, it, { x: 360, a: 'start', ara: 28 });
      return s;
    },
    metin: (p) => M('tutus', +p.e)
  });

  /* ---------- kl02a_sorun: devre bulgusundan nedene ---------- */
  VIZ.kl02a_sorun = (el) => SEKIL.sahne(el, {
    baslik: B('sorun'), vb: [640, 330], vbDar: [360, 560], hareket: true, sure: 4,
    secenek: { id: 's', ad: 'Finding', liste: KL02A_SECIM.sorun.map((r, i) => ({ d: String(i), ad: r[0] })) },
    ciz: (S, t, p) => {
      const d = +p.s, tc = t % 4, ins = tc < 1.6, u = ins ? tc / 1.6 : 1 - (tc - 1.6) / 2.4;
      const dar = S.dar;
      const kacak = d === 1, tikali = d === 2, eksp = d === 3;
      const dongu = Math.floor(t / 4);
      const balon = kacak ? Math.max(0.35, 1 - 0.18 * (dongu + (ins ? u : 1))) : 1;
      const sik = ins ? Math.sin(u * Math.PI / 2) : (eksp ? 1 : u);
      const ak = tikali ? 0.08 : kacak ? 0.25 : (eksp ? (ins ? sik : 1 - 0.15 * (1 - u)) : sik);
      const bas = tikali ? 0.92 * sik : eksp ? (ins ? 0.55 * sik : 0.5) : kacak ? 0.12 * sik : 0.45 * sik;
      let s = '';
      // rezervuar balonu
      const bx = dar ? 60 : 70, by = dar ? 120 : 150, bw = 44 * balon * (1 - 0.25 * (ins && !tikali ? sik : 0)), bh = 66 * balon;
      s += P(S, egri([[bx, by - bh], [bx + bw, by - bh * 0.6], [bx + bw * 1.1, by], [bx + bw, by + bh * 0.6], [bx, by + bh], [bx - bw, by + bh * 0.6], [bx - bw * 1.1, by], [bx - bw, by - bh * 0.6]], true), 'clin-soft', 'clin', 2);
      s += S.t(bx, by + 92, 'Reservoir bag', { a: 'middle', c: 'k' });
      // APL + manometre
      const mx = dar ? 200 : 200, my = dar ? 86 : 70;
      s += S.cizgi([[bx, by - bh], [bx, my], [mx - 38, my]], { renk: 'muted', w: 6 });
      s += `<circle cx="${mx}" cy="${my}" r="34" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:2"/>`;
      const ang = (v) => Math.PI * (0.8 + 1.4 * v);
      for (let k = 0; k <= 8; k++) { const a = ang(k / 8); s += S.cizgi([[mx + 26 * Math.cos(a), my + 26 * Math.sin(a)], [mx + 31 * Math.cos(a), my + 31 * Math.sin(a)]], { renk: 'muted', w: 1.4 }); }
      const a20 = ang(0.5);
      s += S.cizgi([[mx + 20 * Math.cos(a20), my + 20 * Math.sin(a20)], [mx + 33 * Math.cos(a20), my + 33 * Math.sin(a20)]], { renk: 'warn', w: 3 });
      s += S.t(mx, my - 40, '20 cmH₂O', { a: 'middle', c: 'k b', renk: 'warn' });
      const an = ang(bas);
      s += S.cizgi([[mx, my], [mx + 24 * Math.cos(an), my + 24 * Math.sin(an)]], { renk: bas > 0.55 ? 'crit' : 'ink', w: 2.6 });
      s += S.t(mx, my + 54, 'Circuit pressure', { a: 'middle', c: 'k' });
      s += P(S, duz([[mx - 64, my - 12], [mx - 44, my - 12], [mx - 44, my + 12], [mx - 64, my + 12]]), 'warn-soft', 'warn', 1.4) + S.t(mx - 40, my + 28, 'APL closed', { a: 'end', c: 'k m' });
      // hortum → maske → trakea → akciğer
      const hx = dar ? 262 : 330, mkx = dar ? 262 : 360, mky = dar ? 200 : 150;
      s += P(S, egri([[mx + 34, my], [hx, my], [mkx - 10, mky - 60], [mkx, mky - 30]], false), 'none', 'muted', 12) + P(S, egri([[mx + 34, my], [hx, my], [mkx - 10, mky - 60], [mkx, mky - 30]], false), 'none', 'var(--kl-cihaz)', 8);
      if (tikali) s += S.t(hx + 6, my - 12, 'tube?', { c: 'k b', renk: 'crit', a: 'middle' });
      s += P(S, `M${mkx - 34} ${mky}Q${mkx} ${mky - 44} ${mkx + 34} ${mky}Z`, 'var(--kl-maske)', 'basic', 2.4, ';fill-opacity:.4');
      s += `<circle cx="${mkx - 34}" cy="${mky}" r="5" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.4"/><circle cx="${mkx + 34}" cy="${mky}" r="5" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.4"/>`;
      if (d === 0 && !ins) for (let k = 0; k < 8; k++) { const a = BENEK[k]; s += `<circle cx="${f(mkx - 20 + a[0] * 40)}" cy="${f(mky - 18 + a[1] * 12)}" r="1.8" style="fill:${S.renk('basic')};opacity:.6"/>`; }
      if (kacak && ins) s += S.akis([[mkx + 34, mky], [mkx + 70, mky - 10]], t, { n: 3, hiz: 0.9, renk: 'crit' }) + S.akis([[mkx - 34, mky], [mkx - 70, mky - 10]], t, { n: 3, hiz: 0.9, renk: 'crit' });
      if (eksp) s += S.ok([[mkx, mky - 70], [mkx, mky - 46]], { renk: 'crit', w: 4 });
      const lx = mkx, ly = mky + (dar ? 150 : 110);
      s += P(S, duz([[lx - 8, mky + 4], [lx + 8, mky + 4], [lx + 8, ly - 40], [lx - 8, ly - 40]]), 'paper', 'var(--kl-mukoza)', 1.6);
      if (tikali) s += P(S, duz([[lx - 8, mky + 26], [lx + 8, mky + 26], [lx + 8, mky + 40], [lx - 8, mky + 40]]), 'crit-soft', 'crit', 1.4) + S.t(lx + 16, mky + 38, 'airway?', { c: 'k b', renk: 'crit' });
      const ls = 0.72 + 0.28 * ak;
      [-1, 1].forEach((yn) => { s += P(S, egri([[lx + yn * 12, ly - 44], [lx + yn * 52 * ls, ly - 36 * ls], [lx + yn * 64 * ls, ly + 20 * ls], [lx + yn * 54 * ls, ly + 52 * ls], [lx + yn * 14, ly + 44 * ls], [lx + yn * 12, ly - 20]], true), 'basic-soft', 'basic', 1.8); });
      s += S.t(lx, ly + 76, ak > 0.6 ? 'Chest rises' : 'Very little chest movement', { a: 'middle', c: 'k b', renk: ak > 0.6 ? 'ok' : 'crit' });
      // kapnogram
      const kx = dar ? 14 : 470, ky = dar ? 300 : 40, kw = dar ? 140 : 150;
      if (d === 1 || eksp) return s;
      s += P(S, duz([[kx, ky], [kx + kw, ky], [kx + kw, ky + 70], [kx, ky + 70]]), 'var(--screen)', 'line', 1.2);
      const co2 = d === 0;
      const iz = [];
      for (let i = 0; i <= 40; i++) { const tt = (i / 40) * 8, q = tt % 4, h = co2 ? (q > 1.6 && q < 3.8 ? (eksp ? 0.35 : 0.8) * Math.min(1, (q - 1.6) / 0.3) : 0) : 0; iz.push([kx + 6 + (i / 40) * (kw - 12), ky + 58 - 44 * h]); }
      s += S.cizgi(iz, { renk: 'var(--kl-co2)', w: 2 });
      s += S.t(kx + kw / 2, ky + 90, co2 ? 'End-tidal CO₂ present' : 'No end-tidal CO₂', { a: 'middle', c: 'k' });
      return s;
    },
    metin: (p) => M('sorun', +p.s)
  });
  const gorunum = (ad, dosya, boy, noktalar) => ({
    ad, resim: dosya, en: 1024, boy,
    noktalar: noktalar.map(([x, y, ad, metin]) => ({ x, y, ad, metin }))
  });
  VIZ.kl02a_kanul_yerinde_res = (el) => SEKIL.cizim(el, {
    baslik: 'Placement of the airways in sagittal section', giris: 'Follow the points from the inlet of the airway device to its distal tip.',
    gorunumler: [
      gorunum('Oral airway', '../img/klinik/02a-oral-yerinde.webp', 768, [
        [188, 328, 'Flange', 'The flange is the wide end that stays outside the mouth when the airway is inserted orally. [[K7 s. 575]]'],
        [376, 268, 'Curved body', 'The curve of the Guedel airway follows the dorsum of the tongue. [[K7 s. 575]]'],
        [516, 361, 'Distal tip', 'The tip extends to the level of the tongue base and epiglottis; it holds both away from the posterior pharyngeal wall. [[K7 s. 575]]'],
        [459, 395, 'Base of the tongue', 'The airway pulls the tongue and epiglottis away from the posterior wall. [[K7 s. 575]]'],
        [525, 422, 'Epiglottis', 'When the tongue and epiglottis are separated from the posterior wall, the air passage stays open. [[K7 s. 575]]'],
        [576, 330, 'Posterior pharyngeal wall', 'The posterior wall forms the back of the air passage. [[K7 s. 575]]']
      ]),
      gorunum('Nasal airway', '../img/klinik/02a-nazal-yerinde.webp', 924, [
        [98, 273, 'Flared end', 'The airway enters through the nose; the wide end stays outside. [[K7 s. 575]]'],
        [341, 239, 'Floor of the nose', 'The airway advances through the nose. [[K7 s. 575]]'],
        [592, 282, 'Nasopharynx', 'The airway passes through the nose and extends into the pharynx. [[K7 s. 575]]'],
        [599, 457, 'Distal tip', 'The tip extends to just above the epiglottis. [[K7 s. 575]]'],
        [573, 508, 'Epiglottis', 'The tip of the nasal airway ends just above the epiglottis. [[K7 s. 575]]']
      ])
    ]
  });
  VIZ.kl02a_tutus_res = (el) => SEKIL.cizim(el, {
    baslik: 'Contact points of the hand holding the mask', giris: 'Compare the contact of the fingers with the mask and mandible.',
    gorunumler: [
      gorunum('One hand', '../img/klinik/02a-tek-el.webp', 683, [
        [648, 272, 'Thumb and index finger', 'Two fingers press the mask onto the face. [[K7 s. 578]]'],
        [550, 448, 'Middle and ring fingers', 'The fingers grip the bony edge of the mandible. [[K7 s. 578]]'],
        [491, 463, 'Little finger', 'From beneath the angle of the jaw, it lifts the mandible forward. [[K7 s. 578]]'],
        [605, 168, 'Right-angled connector', 'The elbow fits the 22 mm opening of the mask. [[K7 s. 575]]'],
        [174, 338, 'Reservoir bag', 'The right hand squeezes the bag to produce positive pressure. [[K7 s. 578]]']
      ]),
      gorunum('Two hands', '../img/klinik/02a-iki-el.webp', 683, [
        [423, 314, 'Thumbs', 'Both thumbs press the mask onto the face. [[K7 s. 579]]'],
        [382, 466, 'Right fingertips', 'The fingertips push the mandible forward from the angle of the jaw. [[K7 s. 579]]'],
        [621, 467, 'Left fingertips', 'The opposite hand applies the same movement at the other angle of the jaw. [[K7 s. 579]]'],
        [500, 358, 'Mask edge', 'The edge follows the contour of the face and limits gas leakage. [[K7 s. 575]]'],
        [510, 156, 'Circuit connection', 'The elbow connects the mask to the breathing circuit. [[K7 s. 575]]']
      ])
    ]
  });
  /* ---------- eski doğru resimler (kanül, maske, rampa) ---------- */
  const DOS = { kanul: '../img/klinik/02a-kanul.webp', maske: '../img/klinik/02a-maske.webp', rampa: '../img/klinik/02a-rampa.webp' };
  const resim = (el, id, boy, nok) => SEKIL.cizim(el, {
    baslik: B(id) + ' · picture', giris: KL02A_RESIM[id][0],
    gorunumler: [{ ad: B(id), resim: DOS[id], en: 1024, boy, noktalar: nok.map(([x, y, ad], i) => ({ x, y, ad, metin: KL02A_RESIM[id][i + 1] })) }]
  });
  VIZ.kl02a_kanul_res = (el) => resim(el, 'kanul', 683, [[306, 324, 'Oropharyngeal airway'], [712, 269, 'Nasopharyngeal airway'], [618, 619, 'Tip of the nasal airway']]);
  VIZ.kl02a_maske_res = (el) => resim(el, 'maske', 683, [[415, 61, 'Circuit connection'], [500, 297, 'Transparent body'], [556, 583, 'Edge in contact with the face']]);
  VIZ.kl02a_rampa_res = (el) => resim(el, 'rampa', 342, [[113, 196, 'Ramp'], [241, 71, 'Raised trunk']]);
})();
