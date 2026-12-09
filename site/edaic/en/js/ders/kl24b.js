(function () {
  'use strict';
  const VIZ = window.VIZ;
  const Y_ = () => window.KL24B_YOLLAR || KL24B_YOLLAR;

  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, dolgu, renk, w = 2, op = 1, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(renk || 'none')};stroke-width:${w};opacity:${op};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const EL = (S, cx, cy, rx, ry, dolgu, renk, w = 1.5, op = 1) =>
    `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(renk || 'none')};stroke-width:${w};opacity:${op}"/>`;
  const G = (s, op = 1, tr = '') => `<g${tr ? ` transform="${tr}"` : ''} style="opacity:${op}">${s}</g>`;
  const egri = (a, c, b, n = 20) => Array.from({ length: n + 1 }, (_, k) => {
    const u = k / n, v = 1 - u;
    return [v * v * a[0] + 2 * u * v * c[0] + u * u * b[0], v * v * a[1] + 2 * u * v * c[1] + u * u * b[1]];
  });
  const sayi = (v, n = 1) => (+v).toFixed(n).replace(/\.0+$/, '');
  const boru = (S, pts, renk, w = 8) => S.cizgi(pts, { renk, w }) + S.cizgi(pts, { renk: renk + '-soft', w: w - 4 });

  // Enjektör: iğne ucu (x, y), aşağı bakar
  const enjektor = (S, x, y, renk = 'clin') =>
    S.cizgi([ [x, y], [x, y - 16] ], { renk: 'muted', w: 1.6 }) +
    `<rect x="${S.f(x - 6)}" y="${S.f(y - 50)}" width="12" height="34" rx="2" style="fill:${S.renk(renk + '-soft')};stroke:${S.renk(renk)};stroke-width:1.6"/>` +
    S.cizgi([ [x - 9, y - 50], [x + 9, y - 50] ], { renk, w: 2 }) + S.cizgi([ [x, y - 50], [x, y - 62] ], { renk, w: 2 }) +
    S.cizgi([ [x - 7, y - 62], [x + 7, y - 62] ], { renk, w: 3 });
  // Böbrek (göbek sağda) ve üstünde adrenal bez
  const bobrek = (S, x, y, s = 1) =>
    P(S, `M${x} ${y - 26 * s} C${x - 26 * s} ${y - 26 * s} ${x - 26 * s} ${y + 26 * s} ${x} ${y + 26 * s} C${x + 14 * s} ${y + 26 * s} ${x + 18 * s} ${y + 14 * s} ${x + 10 * s} ${y + 6 * s} C${x + 5 * s} ${y + 2 * s} ${x + 5 * s} ${y - 2 * s} ${x + 10 * s} ${y - 6 * s} C${x + 18 * s} ${y - 14 * s} ${x + 14 * s} ${y - 26 * s} ${x} ${y - 26 * s} Z`, 'crit-soft', 'crit', 1.6);
  const adrenal = (S, x, y) => P(S, `M${x - 16} ${y - 22} Q${x - 6} ${y - 46} ${x + 10} ${y - 26} Q${x + 2} ${y - 20} ${x - 16} ${y - 22} Z`, 'warn-soft', 'warn', 1.6);
  // Omurilik kesiti: beyaz cevher + kelebek biçimli gri cevher (dorsal yukarıda)
  const kelebek = (cx, cy, s = 1) => {
    const q = (dx, dy) => `${cx + dx * s} ${cy + dy * s}`;
    return `M${q(0, -6)} C${q(-6, -22)} ${q(-22, -28)} ${q(-26, -20)} C${q(-20, -12)} ${q(-14, -6)} ${q(-14, 0)} C${q(-22, 6)} ${q(-28, 18)} ${q(-18, 22)} C${q(-10, 20)} ${q(-4, 10)} ${q(0, 6)} C${q(4, 10)} ${q(10, 20)} ${q(18, 22)} C${q(28, 18)} ${q(22, 6)} ${q(14, 0)} C${q(14, -6)} ${q(20, -12)} ${q(26, -20)} C${q(22, -28)} ${q(6, -22)} ${q(0, -6)} Z`;
  };

  /* ---------- 1) Profilaksi zaman çizelgesi: kırık zaman ekseni + doku derişimi ---------- */
  VIZ.kl24b_zaman = el => {
    const Z = Y_().zaman;
    const ux = [0.03, 0.25, 0.36, 0.58, 0.86, 0.97], uE3 = 0.75, esik = 0.42;
    const yer = S => {
      const X = u => 16 + u * (S.w - 32), yA = S.h - 66, y1 = 86;
      const xd = S.lerp(X(ux[1]), X(ux[2]), 0.45), xE = X(ux[3]);
      const L = (xE - xd) / Math.log(2), xr = xd + L * Math.log(1 / esik);
      return { X, yA, y1, xd, xE, L, xr, xE3: X(uE3), Yl: l => yA - 6 - l * (yA - 6 - y1) };
    };
    const duzey = (x, x0, L) => x < x0 ? 0 : (1 - Math.exp(-(x - x0) / 5)) * Math.exp(-(x - x0) / L);
    const egriCiz = (S, K, uzun, op) => {
      const son = (uzun ? K.xE3 : K.xE) + 26, pts = [];
      for (let x = K.X(ux[1]); x <= son; x += 3) {
        let l = duzey(x, K.xd, K.L); if (uzun) l += 0.62 * duzey(x, K.xr, K.L);
        pts.push([x, K.Yl(Math.min(l, 1))]);
      }
      const alan = pts.concat([ [pts[pts.length - 1][0], K.Yl(0)], [pts[0][0], K.Yl(0)] ]);
      return G(S.cizgi(alan, { dolgu: 'clin-soft', renk: 'none' }) + S.cizgi(pts, { renk: 'clin', w: 2.6 }) +
        S.cizgi([ [K.X(ux[1]) - 4, K.Yl(esik)], [son + 4, K.Yl(esik)] ], { renk: 'muted', w: 1.3, kesik: true }) +
        S.t(son + 6, K.Yl(esik) + 5, S.dar ? 'Threshold' : 'Adequate tissue level', { c: 'k m' }), op);
    };
    // Kalın bağırsak çerçevesi (önden): çekum → çıkan → transvers → inen → sigmoid → rektum; haustralar kenarda çentik
    const kolon = (S, x, y) => {
      const yol = [ [x - 22, y + 30], [x - 26, y + 16], [x - 27, y - 4], [x - 24, y - 20], [x - 12, y - 24], [x, y - 18], [x + 12, y - 25], [x + 24, y - 20],
        [x + 28, y - 4], [x + 27, y + 14], [x + 22, y + 24], [x + 10, y + 26], [x + 4, y + 32], [x + 2, y + 42] ];
      let k = S.cizgi(yol, { renk: 'warn', w: 13 }) + S.cizgi(yol, { renk: 'warn-soft', w: 9 });
      for (let j = 1; j < yol.length - 1; j++) {
        const [a, b] = yol[j - 1], [c, d] = yol[j + 1], L = Math.hypot(c - a, d - b) || 1, nx = -(d - b) / L * 6.5, ny = (c - a) / L * 6.5, [px, py] = yol[j];
        k += S.cizgi([ [px - nx, py - ny], [px - nx * 0.45, py - ny * 0.45] ], { renk: 'warn', w: 1.2 }) + S.cizgi([ [px + nx, py + ny], [px + nx * 0.45, py + ny * 0.45] ], { renk: 'warn', w: 1.2 });
      }
      k += EL(S, x - 22, y + 32, 8, 6, 'warn-soft', 'warn', 1.6);
      return k;
    };
    const kapsul = (S, x, y) => G(`<rect x="${x - 15}" y="${y - 7}" width="30" height="14" rx="7" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.6"/>` +
      `<path d="M${x} ${y - 7}V${y + 7}" style="stroke:${S.renk('clin')};stroke-width:1.6"/>`, 1, `rotate(-30 ${x} ${y})`);
    return SEKIL.adim(el, {
      baslik: 'Prophylaxis timeline', vb: [640, 310], vbDar: [360, 340], oto: false,
      ortak(S, i) {
        const K = yer(S), xE = i === 2 ? K.xE3 : K.xE;
        let s = '';
        // kırık eksen: -24 sa ile -1 sa arası ve ameliyat sonu ile +24 sa arası ölçeksiz
        const kir = x => S.cizgi([ [x - 7, K.yA + 7], [x - 1, K.yA - 7] ], { renk: 'ink', w: 1.6 }) + S.cizgi([ [x + 1, K.yA + 7], [x + 7, K.yA - 7] ], { renk: 'ink', w: 1.6 });
        s += S.ok([ [K.X(0) - 6, K.yA], [S.w - 8, K.yA] ], { renk: 'ink', w: 1.8 });
        s += `<rect x="${S.f(K.X(0.17) - 9)}" y="${K.yA - 3}" width="18" height="6" style="fill:${S.renk('paper')}"/>` + kir(K.X(0.17));
        s += `<rect x="${S.f(K.X(0.79) - 9)}" y="${K.yA - 3}" width="18" height="6" style="fill:${S.renk('paper')}"/>` + kir(K.X(0.79));
        const etik = S.dar ? ['−24 sa', '−1 sa', '0', null, '+24', '+48'] : ['−24 sa', '−1 sa', '0', null, '+24 sa', '+48 sa'];
        ux.forEach((u, k) => {
          if (!etik[k]) return;
          const son = false;
          s += S.cizgi([ [K.X(u), K.yA - 5], [K.X(u), K.yA + 5] ], { renk: 'ink', w: 1.6 }) + S.t(K.X(u) + (son ? 10 : 0), K.yA + 24, etik[k], { a: son ? 'end' : 'middle', c: 'k' });
        });
        s += S.cizgi([ [K.X(ux[2]), 30], [K.X(ux[2]), K.yA] ], { renk: 'crit', w: 1.6, kesik: true }) + S.t(K.X(ux[2]) + 5, 22, 'Incision', { c: 'b k', renk: 'crit' });
        s += S.cizgi([ [xE, 52], [xE, K.yA] ], { renk: 'ink', w: 1.6, kesik: true }) + S.t(xE + 5, 46, 'End of surgery', { c: 'b k' });
        if (!S.dar) s += S.t(K.X(ux[4]), K.yA + 46, 'after surgery', { a: 'middle', c: 'k m' });
        return s;
      },
      adimlar: [
        { ad: Z[0].ad, metin: Z[0].metin, ciz: S => {
          const K = yer(S), x = K.X(0.1);
          return kolon(S, x, K.yA - 74) + kapsul(S, x + 4, K.yA - 136) +
            S.t(x - 30, K.yA - 200, S.dar ? ['Oral antibiotic', '+ bowel', 'preparation'] : ['Oral antibiotic +', 'mechanical bowel', 'preparation'], { c: 'b k', lh: 16 }) +
            S.cizgi([ [K.X(ux[0]), K.yA - 26], [K.X(ux[0]), K.yA] ], { renk: 'warn', w: 3 });
        } },
        { ad: Z[1].ad, metin: Z[1].metin, ciz: S => {
          const K = yer(S);
          return `<rect x="${S.f(K.X(ux[1]))}" y="${K.y1 - 10}" width="${S.f(K.X(ux[2]) - K.X(ux[1]))}" height="${S.f(K.yA - K.y1 + 10)}" style="fill:${S.renk('accent-soft')};opacity:.75"/>` +
            egriCiz(S, K, false, 1) + enjektor(S, K.xd, K.Yl(0.02) - 2, 'accent') +
            S.t((K.X(ux[1]) + K.X(ux[2])) / 2, K.yA + 46, '≤ 1 sa', { a: 'middle', c: 'b', renk: 'accent' }) +
            S.t(K.xd - 14, K.Yl(0.02) - 44, S.dar ? 'IV' : 'IV dose', { a: 'end', c: 'b k', renk: 'accent' });
        } },
        { ad: Z[2].ad, metin: Z[2].metin + ' The curve is schematic; the timing of the repeat dose is determined by the half-life and blood loss. [[K7 s. 2103]]', ciz: S => {
          const K = yer(S), d = 'M0 -12 C5 -4 8 1 8 5 A8 8 0 0 1 -8 5 C-8 1 -5 -4 0 -12 Z';
          return egriCiz(S, K, true, 1) + G(egriCiz(S, K, false, 1), 0.25) + enjektor(S, K.xr, K.Yl(esik) - 4, 'accent') +
            S.t(K.xr + 12, K.Yl(esik) - 46, S.dar ? 'Repeat' : 'Repeat dose', { c: 'b k', renk: 'accent' }) +
            G(P(S, d, 'crit', 'crit', 1), 1, `translate(${S.f(K.xr + 20)} ${S.f(K.Yl(esik) - 22)})`) +
            S.t(K.xr + 34, K.Yl(esik) - 18, S.dar ? '' : 'blood loss', { c: 'k', renk: 'crit' }) +
            S.ok([ [K.xE, K.yA + 36], [K.xE3, K.yA + 36] ], { renk: 'ink', w: 1.4 }) + S.t((K.xE + K.xE3) / 2, K.yA + 56, S.dar ? '' : 'prolonged surgery', { a: 'middle', c: 'k m' });
        } },
        { ad: Z[3].ad, metin: Z[3].metin, ciz: S => {
          const K = yer(S), x4 = K.X(ux[4]), x5 = K.X(ux[5]);
          return G(egriCiz(S, K, false, 1), 0.35) +
            `<rect x="${S.f(K.xE)}" y="${K.y1}" width="${S.f(x4 - K.xE)}" height="${S.f(K.yA - K.y1)}" style="fill:${S.renk('ok-soft')};opacity:.85"/>` +
            `<rect x="${S.f(x4)}" y="${K.y1 + 40}" width="${S.f(x5 - x4)}" height="${S.f(K.yA - K.y1 - 40)}" style="fill:${S.renk('warn-soft')};opacity:.85"/>` +
            S.cizgi([ [x4, K.y1], [x4, K.yA] ], { renk: 'ok', w: 2.4 }) + S.cizgi([ [x5, K.y1 + 40], [x5, K.yA] ], { renk: 'warn', w: 2.4, kesik: true }) +
            S.t((K.xE + x4) / 2, K.y1 + 30, S.dar ? ['Stop:', '≤ 24 sa'] : ['Stop prophylaxis', '≤ 24 sa'], { a: 'middle', c: 'b k', renk: 'ok', lh: 16 }) +
            S.t(x5 - 2, K.y1 + 28, S.dar ? 'Cardiothoracic ≤48' : 'Cardiothoracic ≤ 48 h', { a: 'end', c: 'b k', renk: 'warn' });
        } }
      ]
    });
  };

  /* ---------- 2) Stres yanıtının yolu: uyarı → omurilik → hipofiz–adrenal → glukoz ---------- */
  const stresYer = dar => dar ? {
    doku: [14, 60, 156, 92], cord: [270, 108], hip: [270, 228], hipEt: [248, 222, 'end'], bob: [82, 300],
    damar: [14, 362, 332], kc: [96, 448], kas: [262, 448], kanEt: [130, 356], h: 520
  } : {
    doku: [16, 118, 180, 110], cord: [300, 222], hip: [300, 72], hipEt: [338, 40, 'start'], bob: [452, 136],
    damar: [404, 204, 226], kc: [468, 276], kas: [586, 276], kanEt: [410, 198], h: 330
  };
  VIZ.kl24b_stres = el => {
    const Z = Y_().stres, kat = { acik: 1, lap: 0.55, blok: 0.22 }, idx = { acik: 0, lap: 1, blok: 2 };
    return SEKIL.sahne(el, {
      baslik: 'Pathway of the stress response', vb: [640, 330], vbDar: [360, 520], hareket: true,
      secenek: { id: 'y', ad: 'Procedure', liste: [{ d: 'acik', ad: 'Open surgery' }, { d: 'lap', ad: 'Laparoscopy' }, { d: 'blok', ad: 'Neuraxial block' }] },
      ciz(S, t, p) {
        const L = stresYer(S.dar), k = kat[p.y];
        const [dx, dy, dw, dh] = L.doku, ic = dx + dw / 2;
        let s = '';
        // doku kesiti: deri, yağ, kas
        s += `<rect x="${dx}" y="${dy}" width="${dw}" height="${dh}" rx="6" style="fill:${S.renk('paper')};stroke:${S.renk('line')}"/>`;
        s += `<rect x="${dx}" y="${dy}" width="${dw}" height="12" rx="4" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1.2"/>`;
        for (let k2 = 0; k2 < 7; k2++) s += EL(S, dx + 16 + k2 * (dw - 30) / 6, dy + 26 + (k2 % 2) * 10, 11, 7, 'warn-soft', 'line', 1, 0.8);
        s += `<rect x="${dx}" y="${dy + dh * 0.62}" width="${dw}" height="${S.f(dh * 0.38)}" rx="4" style="fill:${S.renk('crit-soft')};opacity:.8"/>`;
        for (let k2 = 0; k2 < 4; k2++) s += S.cizgi([ [dx + 6, dy + dh * 0.68 + k2 * 8], [dx + dw - 6, dy + dh * 0.68 + k2 * 8] ], { renk: 'crit', w: 1, soluk: true });
        if (p.y === 'lap') {
          [-0.28, 0, 0.28].forEach(o => { const x = ic + o * dw; s += P(S, `M${x - 5} ${dy} L${x} ${dy + dh * 0.45} L${x + 5} ${dy} Z`, 'paper', 'crit', 1.6);
            s += `<rect x="${S.f(x - 4)}" y="${dy - 30}" width="8" height="32" rx="2" style="fill:${S.renk('line')};stroke:${S.renk('muted')}"/>`; });
          s += S.t(ic, dy - 38, 'Port incisions', { a: 'middle', c: 'b k' });
        } else {
          s += P(S, `M${ic - dw * 0.3} ${dy} L${ic} ${dy + dh * 0.72} L${ic + dw * 0.3} ${dy} Z`, 'paper', 'crit', 2);
          s += S.t(ic, dy - 10, 'Wide incision', { a: 'middle', c: 'b k', renk: 'crit' });
        }
        // nosiseptif afferent → dorsal boynuz
        const [cx, cy] = L.cord;
        const sinir = egri([ic, dy + dh * 0.75], S.dar ? [190, 190] : [210, 300], [cx - 24, cy - 18]);
        s += boru(S, sinir, 'warn', 7);
        s += S.akis(sinir, t, { renk: 'crit', n: Math.max(1, Math.round(6 * k)), hiz: 0.45, r: 4 });
        // omurilik kesiti (dura, beyaz ve gri cevher), blokta lokal anestezik bulutu
        if (p.y === 'blok') s += EL(S, cx, cy, 66, 54, 'clin-soft', 'clin', 1.6, 0.9) + S.t(cx + (S.dar ? 0 : 70), cy + (S.dar ? -62 : 50), 'Local anaesthetic', { a: S.dar ? 'middle' : 'start', c: 'b k', renk: 'clin' });
        s += EL(S, cx, cy, 50, 40, 'basic-soft', 'basic', 1.4, 0.6) + EL(S, cx, cy, 40, 30, 'paper', 'basic', 1.6);
        s += P(S, kelebek(cx, cy, 1), 'basic-soft', 'basic', 1.4) + `<circle cx="${cx}" cy="${cy}" r="2.2" style="fill:${S.renk('basic')}"/>`;
        s += S.t(cx + (S.dar ? 22 : 0), cy + (S.dar ? -48 : 60), 'Spinal cord', { a: 'middle', c: 'b k', renk: 'basic' });
        // çıkan yol → hipotalamus–hipofiz
        const [hx, hy] = L.hip, kuv = p.y === 'blok' ? 0.18 : k;
        const cik = S.dar ? [ [cx, cy + 30], [cx, hy - 30] ] : [ [cx, cy - 30], [cx, hy + 26] ];
        s += boru(S, cik, 'basic', 6) + S.akis(cik, t, { renk: 'crit', n: Math.max(1, Math.round(4 * kuv)), hiz: 0.5, r: 3.6 });
        s += P(S, `M${hx - 30} ${hy - 22} Q${hx} ${hy - 40} ${hx + 30} ${hy - 22} Q${hx} ${hy - 28} ${hx - 30} ${hy - 22} Z`, 'accent-soft', 'accent', 1.4);
        s += S.cizgi([ [hx, hy - 26], [hx, hy - 8] ], { renk: 'accent', w: 4 }) + EL(S, hx, hy + 2, 16, 12, 'accent-soft', 'accent', 1.6);
        s += S.t(L.hipEt[0], L.hipEt[1], 'Hypothalamus–pituitary', { a: L.hipEt[2], c: 'b k' });
        // hipofiz → adrenal → dolaşım
        const [bx, by] = L.bob;
        s += bobrek(S, bx, by) + adrenal(S, bx, by);
        s += S.t(bx + (S.dar ? 34 : 68), by + (S.dar ? -8 : 8), S.dar ? ['Adrenal:', 'kortizol,', 'catecholamine'] : ['Adrenal: cortisol,', 'catecholamine'], { c: 'b k', lh: 16 });
        const hor = S.dar ? [ [hx - 18, hy + 8], [bx + 2, by - 50] ] : [ [hx + 16, hy + 6], [bx - 6, by - 46] ];
        s += S.ok(hor, { renk: 'accent', w: 2 }) + S.akis(hor, t, { renk: 'accent', n: Math.max(1, Math.round(4 * kuv)), hiz: 0.5, r: 3.4 });
        const [vx, vy] = L.damar, vh = 24;
        const kanYol = S.dar ? [ [bx - 10, by + 28], [bx - 10, vy + 2] ] : [ [bx + 26, by - 28], [bx + 60, by - 28], [bx + 60, vy + 2] ];
        s += S.cizgi(kanYol, { renk: 'accent', w: 2, kesik: true }) + S.akis(kanYol, t, { renk: 'accent', n: Math.max(1, Math.round(3 * kuv)), hiz: 0.6, r: 3.2 });
        const vxe = S.dar ? 346 : 630;
        s += `<rect x="${vx}" y="${vy}" width="${vxe - vx}" height="${vh}" rx="12" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1.6"/>`;
        s += S.akis([ [vx + 10, vy + vh / 2], [vxe - 10, vy + vh / 2] ], t, { renk: 'warn', n: Math.round(3 + 7 * kuv), hiz: 0.25, r: 4 });
        s += S.t(L.kanEt[0], L.kanEt[1], 'Blood glucose', { c: 'b k', renk: 'crit' });
        // karaciğer: glukoz üretimi; kas: periferik alım
        const [lx, ly] = L.kc, [mx, my] = L.kas;
        s += P(S, `M${lx - 52} ${ly - 10} C${lx - 40} ${ly - 30} ${lx + 20} ${ly - 32} ${lx + 50} ${ly - 20} C${lx + 58} ${ly - 14} ${lx + 42} ${ly + 2} ${lx + 22} ${ly + 12} C${lx} ${ly + 22} ${lx - 38} ${ly + 22} ${lx - 52} ${ly - 10} Z`, 'clin-soft', 'clin', 1.6);
        s += P(S, `M${mx - 52} ${my} C${mx - 30} ${my - 24} ${mx + 30} ${my - 24} ${mx + 52} ${my} C${mx + 30} ${my + 24} ${mx - 30} ${my + 24} ${mx - 52} ${my} Z`, 'crit-soft', 'crit', 1.6);
        for (let k2 = -2; k2 <= 2; k2++) s += S.cizgi(egri([mx - 44, my + k2 * 3], [mx, my + k2 * 7], [mx + 44, my + k2 * 3], 8), { renk: 'crit', w: 1, soluk: true });
        const cikis = [ [lx, ly - 24], [lx, vy + vh] ], giris = [ [mx, vy + vh], [mx, my - 20] ];
        s += S.ok(cikis, { renk: 'warn', w: 1.6 + 2.4 * kuv }) + S.akis(cikis, t, { renk: 'warn', n: Math.max(1, Math.round(4 * kuv)), hiz: 0.6, r: 3.6 });
        s += S.ok(giris, { renk: 'warn', w: 1.6 + 2.4 * (1 - kuv) }) + S.akis(giris, t, { renk: 'warn', n: Math.max(1, Math.round(4 * (1 - 0.75 * kuv))), hiz: 0.6, r: 3.6 });
        s += S.t(lx, ly + 42, [ 'Liver', `glucose production ${kuv > 0.5 ? '↑↑' : '↑'}` ], { a: 'middle', c: 'b k', lh: 16 });
        s += S.t(mx, my + 42, [ 'Muscle', `glucose uptake ${kuv > 0.5 ? '↓↓' : '↓'}` ], { a: 'middle', c: 'b k', lh: 16 });
        return s;
      },
      metin: p => `${Z[idx[p.y]].metin} Flow density is schematic, not to scale.`
    });
  };

  /* ---------- 3) İntratekal küçük doz ve periferik blok ---------- */
  VIZ.kl24b_blok = el => {
    const Z = Y_().blok, ilaclar = [
      { d: '0', ad: 'Lidocaine', a: 30, b: 40 }, { d: '1', ad: 'Bupivacaine', a: 3, b: 10 }, { d: '2', ad: 'Ropivacaine', a: 5, b: 10 }];
    function omurga(S, ox, oy, t) {
      let s = '';
      // sagital kesit: önde (solda) gövdeler ve diskler, ortada dural kese, arkada (sağda) spinöz çıkıntılar
      [0, 1, 2].forEach(k => {
        const y = oy + 14 + k * 78;
        s += P(S, `M${ox + 26} ${y + 6} Q${ox + 26} ${y} ${ox + 34} ${y} L${ox + 104} ${y} Q${ox + 112} ${y} ${ox + 112} ${y + 6} Q${ox + 106} ${y + 31} ${ox + 112} ${y + 56} Q${ox + 112} ${y + 62} ${ox + 104} ${y + 62} L${ox + 34} ${y + 62} Q${ox + 26} ${y + 62} ${ox + 26} ${y + 56} Q${ox + 32} ${y + 31} ${ox + 26} ${y + 6} Z`, 'warn-soft', 'warn', 1.5);
        if (k < 2) s += P(S, `M${ox + 28} ${y + 64} Q${ox + 70} ${y + 70} ${ox + 110} ${y + 64} L${ox + 110} ${y + 76} Q${ox + 70} ${y + 82} ${ox + 28} ${y + 76} Z`, 'basic-soft', 'basic', 1.2);
        s += P(S, `M${ox + 176} ${y + 2} L${ox + 196} ${y + 2} Q${ox + 252} ${y + 10} ${ox + 262} ${y + 26} Q${ox + 264} ${y + 40} ${ox + 250} ${y + 44} Q${ox + 210} ${y + 50} ${ox + 176} ${y + 58} Z`, 'warn-soft', 'warn', 1.5);
      });
      s += P(S, `M${ox + 124} ${oy} L${ox + 124} ${oy + 236} Q${ox + 146} ${oy + 262} ${ox + 168} ${oy + 236} L${ox + 168} ${oy} Z`, 'basic-soft', 'basic', 1.6);
      for (let k = 0; k < 4; k++) { const x = ox + 133 + k * 8; s += S.cizgi(Array.from({ length: 13 }, (_, j) => [x + Math.sin(j * 0.9 + k) * 1.6, oy + 6 + j * 19]), { renk: 'basic', w: 1.2 }); }
      s += S.cizgi(Array.from({ length: 14 }, (_, j) => [ox + 276 + Math.sin(j * 0.7) * 2, oy + j * 19]), { renk: 'warn', w: 2.2 });
      // iğne L3–4 aralığından girer, ucu BOS içinde
      const tip = [ox + 150, oy + 167], dis = [ox + 300, oy + 157], u = (t % 5) / 5;
      s += EL(S, tip[0], tip[1] + 4, 16 + 4 * u, 10 + 36 * u, 'clin', 'none', 0, 0.35);
      for (let k = 0; k < 5; k++) s += `<circle cx="${S.f(tip[0] - 8 + (k % 3) * 8)}" cy="${S.f(tip[1] - 22 * u + k * 9 * u)}" r="2.6" style="fill:${S.renk('accent')}"/>`;
      s += S.cizgi([tip, dis], { renk: 'ink', w: 2.2 }) + `<rect x="${S.f(dis[0] - 2)}" y="${S.f(dis[1] - 7)}" width="18" height="14" rx="3" style="fill:${S.renk('line')};stroke:${S.renk('muted')}"/>`;
      s += S.t(ox + 69, oy + 112, 'Vertebral body', { a: 'middle', c: 'k m' }) + S.t(ox + 146, oy - 8, 'Dura · CSF', { a: 'middle', c: 'b k', renk: 'basic' });
      s += S.t(ox + 222, oy + 87, 'Spinous process', { a: 'middle', c: 'k m' }) + S.t(ox + 292, oy + 190, 'Spinal needle', { a: 'middle', c: 'b k' });
      return s;
    }
    function sinir(S, ox, oy, t) {
      const cx = ox + 140, cy = oy + 128, u = (t % 5) / 5;
      let s = EL(S, cx, cy, 78 + 26 * u, 62 + 22 * u, 'clin', 'none', 0, 0.3);
      s += EL(S, cx, cy, 78, 62, 'warn-soft', 'warn', 2);
      [ [-36, -20, 18], [4, -30, 16], [38, -8, 17], [-22, 18, 16], [16, 24, 18], [-52, 10, 11], [50, 26, 11] ].forEach(([x, y, r]) => {
        s += `<circle cx="${cx + x}" cy="${cy + y}" r="${r}" style="fill:${S.renk('paper')};stroke:${S.renk('warn')};stroke-width:1.6"/>`;
        for (let a = 0; a < 5; a++) s += `<circle cx="${S.f(cx + x + Math.cos(a * 1.3) * r * 0.5)}" cy="${S.f(cy + y + Math.sin(a * 1.3) * r * 0.5)}" r="2" style="fill:${S.renk('muted')}"/>`;
      });
      s += S.cizgi([ [ox + 268, oy + 4], [cx + 54, cy - 62] ], { renk: 'ink', w: 2.2 }) + `<rect x="${ox + 262}" y="${oy - 6}" width="18" height="14" rx="3" transform="rotate(-38 ${ox + 271} ${oy + 1})" style="fill:${S.renk('line')};stroke:${S.renk('muted')}"/>`;
      s += S.t(cx, cy + 96, 'Nerve cross-section · fascicles', { a: 'middle', c: 'b k' }) + S.t(cx - 98, cy - 72, 'Local anaesthetic', { c: 'b k', renk: 'clin' });
      return s;
    }
    function cetvel(S, ox, oy, w, sec) {
      let s = S.t(ox, oy, 'Small intrathecal dose (mg)', { c: 'b k' });
      const X = v => ox + 98 + (v / 40) * (w - 106);
      ilaclar.forEach((m, k) => {
        const y = oy + 26 + k * 30, on = m.d === sec;
        s += S.t(ox, y + 5, m.ad, { c: on ? 'b k' : 'k m' }) + S.cizgi([ [X(0), y], [X(40), y] ], { renk: 'line', w: 6 });
        s += S.cizgi([ [X(m.a), y], [X(m.b), y] ], { renk: on ? 'clin' : 'muted', w: on ? 12 : 8 });
        s += S.t((X(m.a) + X(m.b)) / 2, y - 9, `${m.a}–${m.b}`, { c: on ? 'b k' : 'k m', renk: on ? 'clin' : 'muted', a: 'middle' });
      });
      [0, 10, 20, 30, 40].forEach(v => { s += S.t(X(v), oy + 110, String(v), { a: 'middle', c: 'k m' }); });
      const o = oy + 140, Xo = v => ox + 98 + (v / 25) * (w - 106);
      s += S.t(ox, o, 'Lipophilic opioid that may be added (µg)', { c: 'b k', renk: 'accent' });
      [ ['Fentanyl', 10, 25], ['Sufentanil', 5, 10]].forEach(([ad, a, b], k) => {
        const y = o + 26 + k * 30;
        s += S.t(ox, y + 5, ad, { c: 'k' }) + S.cizgi([ [Xo(0), y], [Xo(25), y] ], { renk: 'line', w: 6 }) + S.cizgi([ [Xo(a), y], [Xo(b), y] ], { renk: 'accent', w: 10 });
        s += S.t((Xo(a) + Xo(b)) / 2, y - 9, `${a}–${b}`, { c: 'b k', renk: 'accent', a: 'middle' });
      });
      [0, 5, 10, 15, 20, 25].forEach(v => { s += S.t(Xo(v), o + 84, String(v), { a: 'middle', c: 'k m' }); });
      return s;
    }
    function ileti(S, ox, oy, w, t) {
      let s = S.t(ox, oy, 'Afferent nociceptive transmission', { c: 'b k' });
      const y = oy + 40, x1 = ox + w * 0.55;
      s += boru(S, [ [ox, y], [ox + w, y] ], 'warn', 12);
      s += `<rect x="${S.f(x1 - 24)}" y="${y - 22}" width="48" height="44" rx="14" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};opacity:.85"/>`;
      s += S.akis([ [ox + 4, y], [x1 - 26, y] ], t, { renk: 'crit', n: 4, hiz: 0.5, r: 4 });
      s += S.t(ox, y + 40, 'Pain stimulus', { c: 'k', renk: 'crit' }) + S.t(x1, y + 40, 'Block', { a: 'middle', c: 'b k', renk: 'clin' }) + S.t(ox + w, y + 40, 'Does not reach the CNS', { a: 'end', c: 'k m' });
      const by = y + 82;
      s += S.t(ox, by, 'Systemic opioid requirement', { c: 'b k' });
      s += `<rect x="${ox}" y="${by + 12}" width="${S.f(w)}" height="14" rx="7" style="fill:${S.renk('line')}"/><rect x="${ox}" y="${by + 12}" width="${S.f(w * 0.45)}" height="14" rx="7" style="fill:${S.renk('ok')}"/>`;
      s += S.t(ox, by + 48, ['Single injection or continuous infusion;', 'avoid prolonged motor block'], { c: 'k m', lh: 16 });
      return s;
    }
    return SEKIL.sahne(el, {
      baslik: 'Intrathecal combination and peripheral block', vb: [640, 330], vbDar: [360, 600], hareket: true, sure: 5,
      secenek: { id: 'b', ad: 'Option', liste: [...ilaclar.map(m => ({ d: m.d, ad: m.ad })), { d: '3', ad: 'Peripheral block' }] },
      ciz(S, t, p) {
        const per = p.b === '3';
        const sol = per ? sinir(S, S.dar ? 40 : 10, S.dar ? 24 : 40, t) : omurga(S, S.dar ? 22 : 6, 30, t);
        const sag = per ? ileti(S, S.dar ? 20 : 330, S.dar ? 350 : 60, S.dar ? 320 : 290, t) : cetvel(S, S.dar ? 16 : 330, S.dar ? 324 : 36, S.dar ? 328 : 300, p.b);
        return sol + sag;
      },
      metin: p => Z[+p.b].metin
    });
  };

  /* ---------- 4) Sistemik adjuvanlar: lidokain infüzyonu ve adrenerjik sinaps ---------- */
  VIZ.kl24b_ilac = el => {
    const Z = Y_().ilac;
    function pompa(S, ox, oy, kg) {
      let s = `<rect x="${ox}" y="${oy + 40}" width="200" height="104" rx="10" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:1.6"/>`;
      s += `<rect x="${ox + 14}" y="${oy + 56}" width="104" height="44" rx="4" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')}"/>`;
      s += S.t(ox + 66, oy + 84, `${sayi(1.5 * kg, 0)}–${sayi(3 * kg, 0)}`, { a: 'middle', c: 'b' }) + S.t(ox + 66, oy + 118, 'mg/sa', { a: 'middle', c: 'k m' });
      [0, 1, 2].forEach(k => { s += `<circle cx="${ox + 146 + k * 0}" cy="${oy + 62 + k * 24}" r="8" style="fill:${S.renk('line')};stroke:${S.renk('muted')}"/>`; });
      s += `<rect x="${ox + 20}" y="${oy + 12}" width="128" height="24" rx="4" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.6"/>`;
      s += S.cizgi([ [ox + 148, oy + 24], [ox + 178, oy + 24] ], { renk: 'clin', w: 3 }) + S.cizgi([ [ox + 178, oy + 14], [ox + 178, oy + 34] ], { renk: 'clin', w: 3 });
      s += S.cizgi([ [ox + 20, oy + 24], [ox + 2, oy + 24], [ox - 6, oy + 60] ], { renk: 'muted', w: 2 });
      s += S.t(ox + 100, oy + 166, 'Syringe pump · IV lidocaine', { a: 'middle', c: 'b k' });
      return s;
    }
    function lidoGrafik(S, ox, oy, w, h, kg) {
      const ymax = Math.max(3 * kg, 180) * 1.25, X = u => ox + 52 + u * (w - 60), Y = v => oy + h - (v / ymax) * h;
      let s = `<path d="M${ox + 52} ${oy}V${oy + h}H${ox + w}" class="sk-eksen"/>`;
      s += S.t(ox + 52 + (w - 52) / 2, oy + h + 26, 'Time (during surgery)', { a: 'middle', c: 'k' });
      s += S.t(ox + 12, oy + h / 2, 'mg/sa', { a: 'middle', c: 'k', r: -90 });
      [0, 100, 200, 300].filter(v => v < ymax).forEach(v => { s += S.t(ox + 44, Y(v) + 5, String(v), { a: 'end', c: 'k m' }) + `<line x1="${ox + 52}" x2="${ox + w}" y1="${S.f(Y(v))}" y2="${S.f(Y(v))}" class="sk-izgara"/>`; });
      s += `<rect x="${S.f(X(0.08))}" y="${S.f(Y(3 * kg))}" width="${S.f(X(0.98) - X(0.08))}" height="${S.f(Y(1.5 * kg) - Y(3 * kg))}" style="fill:${S.renk('clin-soft')};opacity:.85"/>`;
      s += S.cizgi([ [X(0.08), Y(2.25 * kg)], [X(0.98), Y(2.25 * kg)] ], { renk: 'clin', w: 2.6 });
      s += `<rect x="${S.f(X(0.08))}" y="${S.f(Y(180))}" width="${S.f(X(0.98) - X(0.08))}" height="${S.f(Y(120) - Y(180))}" style="fill:none;stroke:${S.renk('muted')};stroke-width:1.3;stroke-dasharray:5 4"/>`;
      s += S.ok([ [X(0.04), oy + h], [X(0.04), oy + 6] ], { renk: 'accent', w: 3 });
      s += S.t(X(0.07), oy + 14, `Bolus ${sayi(1.5 * kg, 0)}–${sayi(2 * kg, 0)} mg or 100 mg`, { c: 'b k', renk: 'accent' });
      s += S.t(X(0.98), Y(3 * kg) - 8, `Infusion 1.5–3 mg/kg/h`, { a: 'end', c: 'b k', renk: 'clin' });
      s += S.t(X(0.98), Y(120) + 18, '2–3 mg/dk = 120–180 mg/sa', { a: 'end', c: 'k m' });
      return s;
    }
    function sinaps(S, cx, oy, sec, t) {
      let s = '';
      // presinaptik uç (akson aşağı iner, bouton şişer)
      const y2 = oy + 112;
      s += P(S, `M${cx - 14} ${oy} L${cx - 14} ${oy + 40} C${cx - 76} ${oy + 48} ${cx - 82} ${y2} ${cx} ${y2} C${cx + 82} ${y2} ${cx + 76} ${oy + 48} ${cx + 14} ${oy + 40} L${cx + 14} ${oy} Z`, 'basic-soft', 'basic', 1.8);
      const salinim = sec === '2' ? 0.4 : 1;
      [ [-34, 66], [-6, 58], [24, 70], [-18, 88], [14, 92]].forEach(([x, y], k) => {
        s += `<circle cx="${cx + x}" cy="${oy + y}" r="10" style="fill:${S.renk('paper')};stroke:${S.renk('basic')};stroke-width:1.4;opacity:${k < 5 * salinim + 1 ? 1 : 0.45}"/>`;
        for (let a = 0; a < 3; a++) s += `<circle cx="${S.f(cx + x + Math.cos(a * 2.1) * 4)}" cy="${S.f(oy + y + Math.sin(a * 2.1) * 4)}" r="2" style="fill:${S.renk('warn')}"/>`;
      });
      // postsinaptik miyosit zarı ve β₁ reseptörleri
      const my = oy + 170;
      s += P(S, `M${cx - 120} ${my} Q${cx - 60} ${my - 8} ${cx} ${my} Q${cx + 60} ${my + 8} ${cx + 120} ${my} L${cx + 120} ${my + 50} L${cx - 120} ${my + 50} Z`, 'crit-soft', 'crit', 1.8);
      for (let k = -1; k <= 1; k++) for (let j = 0; j < 3; j++) s += S.cizgi([ [cx - 110 + j * 4, my + 18 + k * 9 + 9], [cx + 110 - j * 4, my + 18 + k * 9 + 9] ], { renk: 'crit', w: 0.8, soluk: true });
      const rx = [-60, -20, 20, 60];
      rx.forEach(x => {
        s += P(S, `M${cx + x - 9} ${my + 4} L${cx + x - 9} ${my - 8} Q${cx + x - 9} ${my - 14} ${cx + x - 4} ${my - 12} L${cx + x - 4} ${my - 2} L${cx + x + 4} ${my - 2} L${cx + x + 4} ${my - 12} Q${cx + x + 9} ${my - 14} ${cx + x + 9} ${my - 8} L${cx + x + 9} ${my + 4}`, 'crit-soft', 'crit', 1.6);
        if (sec === '1') s += `<rect x="${cx + x - 5}" y="${my - 20}" width="10" height="10" rx="2" style="fill:${S.renk('clin')}"/>`;
      });
      // noradrenalin akışı yarıktan reseptörlere
      const nNE = sec === '2' ? 2 : 4;
      rx.forEach((x, k) => { if (k >= nNE) return; const yol = [ [cx + x * 0.4, y2 + 2], [cx + x, my - (sec === '1' ? 24 : 12)] ];
        s += S.akis(yol, t + k * 0.3, { renk: 'warn', n: 2, hiz: 0.55, r: 3.4 }); });
      if (sec === '2') {
        [ [-62, oy + 60], [62, oy + 60]].forEach(([x, y]) => {
          s += P(S, `M${cx + x} ${y - 10} Q${cx + x + (x < 0 ? -12 : 12)} ${y} ${cx + x} ${y + 10}`, 'none', 'basic', 4) + `<circle cx="${cx + x + (x < 0 ? -10 : 10)}" cy="${y}" r="5" style="fill:${S.renk('clin')}"/>`;
        });
        s += S.t(cx, oy - 8, 'Presynaptic α₂ stimulation → noradrenaline release ↓', { a: 'middle', c: 'b k', renk: 'clin' });
      } else s += S.t(cx, oy - 8, 'Beta-blocker occupies the β₁ receptor', { a: 'middle', c: 'b k', renk: 'clin' });
      s += S.t(cx - 124, oy + 30, 'Sympathetic terminal', { c: 'k m' }) + S.t(cx, my + 72, 'Myocardial cell', { a: 'middle', c: 'k m' });
      return s;
    }
    function iz(S, ox, oy, w, h, sec) {
      let s = `<path d="M${ox} ${oy}V${oy + h}H${ox + w}" class="sk-eksen"/>`;
      s += S.t(ox - 8, oy + h / 2, sec === '2' ? 'HR · BP' : 'Heart rate', { a: 'middle', c: 'k', r: -90 });
      const X = u => ox + u * w, taban = oy + h * 0.62;
      const tepe = (u, A) => Math.exp(-Math.pow((u - 0.42) / 0.07, 2)) * A;
      const pts = (A, egim) => Array.from({ length: 61 }, (_, k) => { const u = k / 60; return [X(u), taban - tepe(u, A) * h - (egim ? -egim * Math.max(0, u - 0.25) * h : 0)]; });
      if (sec === '2') {
        s += S.cizgi(pts(0, 0), { renk: 'muted', w: 1.6, kesik: true }) + S.cizgi(pts(0, 0.45), { renk: 'clin', w: 3 });
        s += S.t(X(0.98), taban + 0.3 * h, 'Bradycardia, hypotension', { a: 'end', c: 'b k', renk: 'clin' });
      } else {
        s += S.cizgi(pts(0.5, 0), { renk: 'muted', w: 1.6, kesik: true }) + S.cizgi(pts(0.14, 0), { renk: 'clin', w: 3 });
        s += S.cizgi([ [X(0.42), oy], [X(0.42), oy + h] ], { renk: 'line', w: 1.2, kesik: true }) + S.t(X(0.44), oy + 14, 'Laryngoscopy', { c: 'k' });
        s += S.t(X(0.98), taban + 0.25 * h, 'Beta-blockade attenuates the response', { a: 'end', c: 'b k', renk: 'clin' }) + S.t(X(0.58), oy + 0.2 * h, 'no block', { c: 'k m' });
      }
      s += S.t(ox + w / 2, oy + h + 22, 'Time (schematic)', { a: 'middle', c: 'k m' });
      return s;
    }
    return SEKIL.sahne(el, {
      baslik: 'Systemic adjuvants', vb: [640, 330], vbDar: [360, 580], hareket: true,
      secenek: { id: 'a', ad: 'Adjuvant', liste: Z.map((z, i) => ({ d: String(i), ad: z.ad })) },
      param: [{ id: 'kg', ad: 'Weight (lidocaine calculation)', min: 50, max: 100, adim: 5, deger: 70, birim: 'kg' }],
      ciz(S, t, p) {
        if (p.a === '0') return S.dar ? pompa(S, 80, 0, p.kg) + lidoGrafik(S, 6, 230, 346, 280, p.kg)
          : pompa(S, 24, 50, p.kg) + lidoGrafik(S, 250, 24, 380, 250, p.kg);
        return S.dar ? sinaps(S, 180, 30, p.a, t) + iz(S, 40, 330, 300, 180, p.a)
          : sinaps(S, 160, 40, p.a, t) + iz(S, 360, 60, 260, 200, p.a);
      },
      metin: p => p.a === '0'
        ? `${Z[0].metin} For ${p.kg} kg, the bolus is ${sayi(1.5 * p.kg, 0)}–${sayi(2 * p.kg, 0)} mg (or 100 mg) and the infusion is ${sayi(1.5 * p.kg, 0)}–${sayi(3 * p.kg, 0)} mg/h (or 2–3 mg/min). [[K7 s. 2109]]`
        : `${Z[+p.a].metin} The synapse and trace are schematic.`
    });
  };

  /* ---------- 5) Kısa etkili ajan seçimi: kazanç–bedel terazisi ---------- */
  VIZ.kl24b_derlenme = el => {
    const Z = Y_().derlenme;
    const sec = [
      { ad: 'Propofol TIVA', aci: -9, sol: ['Propofol TIVA', 'PONV ↓', 'Multimodal'], sag: [], metin: Z[0].metin },
      { ad: 'Remifentanil', aci: 10, sol: ['Short-acting'], sag: ['Hyperalgesia', 'Acute tolerance', 'Analgesic needs ↑'], metin: Z[1].metin },
      { ad: 'Dexmedetomidine', aci: 13, sol: ['PONV ↓', 'Opioid use ↓'], sag: ['Bradycardia', 'Hypoxia', 'Longer recovery unit stay', 'Trial stopped early'], metin: Z[2].metin },
      { ad: 'Nitrous oxide', aci: 3, sol: ['Rapid kinetics', 'Low cost', 'Requirement ↓'], sag: ['Bowel distends', 'PONV ↑'],
        metin: 'Nitrous oxide can be added because it has rapid kinetics, is inexpensive and reduces both anaesthetic and analgesic requirements. [[K7 s. 2111]] Bowel distension can impair the laparoscopic view and PONV risk may rise. [[K7 s. 2111]]' }
    ];
    return SEKIL.sahne(el, {
      baslik: 'Benefits and risks', vb: [640, 320], vbDar: [360, 380], hareket: true, sure: 5, dongu: false,
      secenek: { id: 's', ad: 'Agent', liste: sec.map((o, i) => ({ d: String(i), ad: o.ad })) },
      ciz(S, t, p) {
        const o = sec[+p.s], cx = S.w / 2, py = 56, hl = S.dar ? 98 : 190, zinc = S.dar ? 150 : 150;
        const a = (o.aci + (0 - o.aci) * Math.exp(-2.2 * t) * Math.cos(5 * t)) * Math.PI / 180;
        const uc = sgn => [cx + sgn * hl * Math.cos(a), py + sgn * hl * Math.sin(a)];
        let s = '';
        const by = S.h - 22;
        s += P(S, `M${cx - 70} ${by} L${cx + 70} ${by} L${cx + 50} ${by - 16} L${cx - 50} ${by - 16} Z`, 'line', 'muted', 1.6);
        s += `<rect x="${cx - 6}" y="${py}" width="12" height="${by - 16 - py}" rx="3" style="fill:${S.renk('line')};stroke:${S.renk('muted')};stroke-width:1.4"/>`;
        const L = uc(-1), R = uc(1);
        s += S.cizgi([L, R], { renk: 'ink', w: 7 }) + S.cizgi([L, R], { renk: 'paper', w: 2 });
        s += P(S, `M${cx - 12} ${py + 16} L${cx} ${py - 4} L${cx + 12} ${py + 16} Z`, 'ink', 'ink', 1);
        const kefe = ([x, y], liste, renk, ad) => {
          const ry = y + zinc, gw = S.dar ? 74 : 86;
          let k = S.cizgi([ [x, y], [x - gw, ry] ], { renk: 'muted', w: 1.4 }) + S.cizgi([ [x, y], [x + gw, ry] ], { renk: 'muted', w: 1.4 });
          k += `<circle cx="${S.f(x)}" cy="${S.f(y)}" r="5" style="fill:${S.renk('ink')}"/>`;
          liste.forEach((m, j) => {
            // ağırlık bloğu: tabanı geniş yamuk gövde + üstte tutamak
            const yy = ry - 4 - j * 31, yw = Math.min(S.dar ? 70 : 80, 16 + m.length * 3.6);
            k += P(S, `M${x - yw} ${yy} L${x + yw} ${yy} L${x + yw - 7} ${yy - 22} L${x - yw + 7} ${yy - 22} Z`, renk + '-soft', renk, 1.5) +
              P(S, `M${x - 7} ${yy - 22} Q${x - 7} ${yy - 30} ${x} ${yy - 30} Q${x + 7} ${yy - 30} ${x + 7} ${yy - 22}`, 'none', renk, 1.6) +
              S.t(x, yy - 7, m, { a: 'middle', c: 'b k', renk });
          });
          if (!liste.length) k += S.t(x, ry - 16, 'Not stated in the book', { a: 'middle', c: 'k m' });
          k += P(S, `M${x - gw - 6} ${ry} L${x + gw + 6} ${ry} Q${x + gw - 10} ${ry + 26} ${x} ${ry + 26} Q${x - gw + 10} ${ry + 26} ${x - gw - 6} ${ry} Z`, renk + '-soft', renk, 1.8);
          k += S.t(x, ry + 48, ad, { a: 'middle', c: 'b', renk });
          return k;
        };
        s += kefe(L, o.sol, 'ok', 'Benefit') + kefe(R, o.sag, 'crit', 'Downside / risk');
        return s;
      },
      metin: p => `${sec[+p.s].metin} The scale places the benefits and risks listed in the book side by side; the weights are not to scale.`
    });
  };

  /* ---------- 6) Isı, oksijen ve doku: arteriyol + yara dokusu ---------- */
  VIZ.kl24b_doku = el => {
    const Z = Y_().doku;
    return SEKIL.sahne(el, {
      baslik: 'Tissue oxygenation', vb: [640, 330], vbDar: [360, 400], hareket: true,
      secenek: { id: 'o', ad: 'Factor', liste: [{ d: '0', ad: 'Heat loss' }, { d: '1', ad: 'FiO₂ > 60%' }, { d: '2', ad: 'Regional anaesthesia / mobilisation' }] },
      param: [{ id: 'dT', ad: 'Fall in core temperature', min: 0, max: 1.9, adim: 0.1, deger: 0, birim: '°C' }],
      ciz(S, t, p) {
        const u = p.dT / 1.9, dar = S.dar, x0 = dar ? 78 : 104, x1 = S.w - 12, yc = dar ? 70 : 74;
        let vaso = 1 - 0.38 * u; if (p.o === '2') vaso *= 1.2;
        const r = 24 * vaso, duvar = 9 + 9 * u, o2 = Math.min(1.6, vaso * vaso * (p.o === '1' ? 1.6 : 1));
        let s = '';
        // termometre
        const tx = dar ? 34 : 46, ty1 = 34, ty2 = dar ? 300 : 270, seviye = ty1 + 26 + u * 90;
        s += `<rect x="${tx - 9}" y="${ty1}" width="18" height="${ty2 - ty1}" rx="9" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:1.6"/>`;
        s += `<rect x="${tx - 4}" y="${S.f(seviye)}" width="8" height="${S.f(ty2 - seviye)}" rx="4" style="fill:${S.renk(u > 0.5 ? 'basic' : 'crit')}"/>`;
        s += `<circle cx="${tx}" cy="${ty2 + 8}" r="16" style="fill:${S.renk(u > 0.5 ? 'basic' : 'crit')};stroke:${S.renk('ink')};stroke-width:1.6"/>`;
        s += S.cizgi([ [tx + 10, ty1 + 26], [tx + 20, ty1 + 26] ], { renk: 'ink', w: 1.4 }) + S.cizgi([ [tx + 10, ty1 + 116], [tx + 20, ty1 + 116] ], { renk: 'ink', w: 1.4 });
        if (!dar) s += S.t(tx + 22, ty1 + 31, '0', { c: 'k m' }) + S.t(tx + 22, ty1 + 121, '−1,9', { c: 'k m' });
        // doku ve yara
        const dy0 = yc + 34, dy1 = S.h - 20, wx = x0 + (x1 - x0) * 0.78;
        s += `<rect x="${x0}" y="${dy0}" width="${x1 - x0}" height="${dy1 - dy0}" rx="8" style="fill:${S.renk('clin-soft')};opacity:.55"/>`;
        const cols = dar ? 5 : 8, rows = 3, cw = (x1 - x0) / cols, ch = (dy1 - dy0 - 40) / rows;
        for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
          const cx = x0 + cw * (i + 0.5) + (j % 2) * 6, cy = dy0 + 26 + ch * (j + 0.5);
          if (Math.abs(cx - wx) < cw * 0.6 && j > 0) continue;
          s += P(S, `M${cx - cw * 0.36} ${cy} L${cx - cw * 0.18} ${cy - ch * 0.36} L${cx + cw * 0.18} ${cy - ch * 0.36} L${cx + cw * 0.36} ${cy} L${cx + cw * 0.18} ${cy + ch * 0.36} L${cx - cw * 0.18} ${cy + ch * 0.36} Z`, 'paper', 'line', 1.2) + `<circle cx="${S.f(cx)}" cy="${S.f(cy)}" r="4" style="fill:${S.renk('muted')};opacity:.6"/>`;
        }
        s += P(S, `M${wx - 26} ${dy1} L${wx - 6} ${dy0 + 54} L${wx + 6} ${dy0 + 54} L${wx + 26} ${dy1} Z`, 'paper', 'crit', 1.8);
        const bakteri = 2 + Math.round(4 * u);
        for (let k = 0; k < bakteri; k++) { const bx = wx - 8 + (k % 3) * 8, byy = dy1 - 12 - Math.floor(k / 3) * 14 - (k % 2) * 4;
          s += `<rect x="${S.f(bx - 5)}" y="${S.f(byy - 2.5)}" width="10" height="5" rx="2.5" transform="rotate(${k * 37} ${S.f(bx)} ${S.f(byy)})" style="fill:${S.renk('warn')}"/>`; }
        // nötrofil: hipotermide baskılanır
        const nx = wx - (dar ? 46 : 60), ny = dy1 - 30, akt = 1 - 0.7 * u;
        s += G(`<circle cx="${nx}" cy="${ny}" r="15" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.6"/>` +
          [ [-5, -3], [3, -5], [5, 4], [-3, 5]].map(([a, b]) => `<circle cx="${nx + a}" cy="${ny + b}" r="4" style="fill:${S.renk('basic')}"/>`).join(''), 0.3 + 0.7 * akt);
        // arteriyol: düz kas duvarı, eritrositler, O₂ difüzyonu
        s += `<rect x="${x0}" y="${S.f(yc - r - duvar)}" width="${x1 - x0}" height="${S.f(2 * (r + duvar))}" rx="${S.f(r + duvar)}" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1.4"/>`;
        for (let x = x0 + 14; x < x1 - 8; x += 14) s += S.cizgi([ [x, yc - r - duvar + 2], [x + 4, yc - r - 2] ], { renk: 'warn', w: 1, soluk: true }) + S.cizgi([ [x, yc + r + duvar - 2], [x + 4, yc + r + 2] ], { renk: 'warn', w: 1, soluk: true });
        s += `<rect x="${x0}" y="${S.f(yc - r)}" width="${x1 - x0}" height="${S.f(2 * r)}" rx="${S.f(r)}" style="fill:${S.renk('crit-soft')}"/>`;
        s += S.akis([ [x0 + 8, yc], [x1 - 8, yc] ], t, { renk: 'crit', n: dar ? 6 : 9, hiz: 0.12 + 0.12 * vaso, r: Math.min(7, r * 0.45) });
        const nO = Math.max(1, Math.round(5 * o2));
        for (let k = 0; k < nO; k++) {
          const sx = x0 + (x1 - x0) * (0.12 + 0.8 * k / Math.max(1, nO - 1 || 1));
          const yol = [ [sx, yc + r], [sx + (wx - sx) * 0.25, dy0 + 40] ];
          s += S.akis(yol, t + k * 0.37, { renk: 'accent', n: 1, hiz: 0.45, r: 3.4 });
        }
        s += S.t(x0 + 8, yc - r - duvar - 8, p.o === '1' ? 'Arteriole · inspired O₂ > 60%' : 'Arteriole', { c: 'b k' });
        s += S.t(wx, dy0 + 46, 'Wound', { a: 'middle', c: 'b k', renk: 'crit' });
        if (!dar) s += S.t(x0 + 10, dy1 - 8, 'O₂ diffuses into the tissue', { c: 'k', renk: 'accent' });
        return s;
      },
      metin: p => {
        const ek = p.dT >= 1.9 ? ' With this fall in core temperature, the incidence of surgical wound infection triples. [[K7 s. 2112]]'
          : p.dT > 0 ? ' As core temperature falls, peripheral vasoconstriction and suppressed immunity reduce wound oxygenation and defence. [[K7 s. 2112]]' : '';
        return `${Z[+p.o].metin}${ek} Vessel calibre and flow are schematic.`;
      }
    });
  };

  /* ---------- 7) RELIEF: verilen kristalloid hacmi (gerçek oranlarla) ---------- */
  VIZ.kl24b_sivi = el => SEKIL.grafik(el, {
    baslik: 'Cumulative crystalloid in the RELIEF arms', vb: [640, 340], vbDar: [380, 400],
    x: { min: 0, max: 8, ad: 'Duration of surgery (h)', adimlar: [0, 2, 4, 6, 8] },
    y: { min: 0, max: 8, ad: 'Crystalloid given (L)', adimlar: [0, 2, 4, 6, 8] },
    param: [{ id: 'kg', ad: 'Weight', min: 50, max: 120, adim: 5, deger: 70, birim: 'kg' },
      { id: 'sa', ad: 'Duration', min: 1, max: 8, adim: 0.5, deger: 4, birim: 'sa' }],
    egriler: [{ f: (x, p) => 5 * p.kg * x / 1000, renk: 'basic', ad: '≤5 mL/kg/sa', adYer: 0.92 },
      { f: (x, p) => 8 * p.kg * x / 1000, renk: 'clin', ad: '8 mL/kg/sa', adYer: 0.7 }],
    dikey: p => [{ x: p.sa }],
    noktalar: p => [{ x: p.sa, y: 5 * p.kg * p.sa / 1000, renk: 'basic' }, { x: p.sa, y: 8 * p.kg * p.sa / 1000, renk: 'clin' }],
    ek: (S, p, X, Y) => {
      let s = S.cizgi([ [X(0), Y(0)], [X(8), Y(5 * p.kg * 8 / 1000)], [X(8), Y(0)] ], { dolgu: 'basic-soft', renk: 'none' }).replace('opacity:1', 'opacity:.45');
      // ağırlık artışı göstergesi (kg)
      const gx0 = X(0.35), gx1 = X(S.dar ? 5.2 : 3.6), gy = Y(S.dar ? 7.1 : 7.2), K = v => gx0 + (v / 6) * (gx1 - gx0);
      s += `<rect x="${S.f(gx0 - 8)}" y="${S.f(gy - 26)}" width="${S.f(gx1 - gx0 + 16)}" height="74" rx="8" style="fill:${S.renk('paper')};stroke:${S.renk('line')}"/>`;
      s += S.t(gx0, gy - 8, 'Weight gain at 24 h (kg)', { c: 'b k' });
      s += S.cizgi([ [K(0), gy + 14], [K(6), gy + 14] ], { renk: 'line', w: 10 });
      s += S.cizgi([ [K(0), gy + 14], [K(2), gy + 14] ], { renk: 'ok', w: 10 }) + S.cizgi([ [K(3), gy + 14], [K(6), gy + 14] ], { renk: 'crit', w: 10 });
      s += S.t(K(1), gy + 38, '&lt;2 liberal', { a: 'middle', c: 'k', renk: 'ok' }) + S.t(K(4.5), gy + 38, '3–6 overload', { a: 'middle', c: 'k', renk: 'crit' });
      return s;
    },
    okuma: p => {
      const a = 5 * p.kg * p.sa / 1000, b = 8 * p.kg * p.sa / 1000;
      return `${p.kg} kg, ${sayi(p.sa)} h: the calculated crystalloid volume for the restrictive arm is at most <b>${sayi(a, 2)} L</b> and that for the liberal arm is <b>${sayi(b, 2)} L</b> (difference ${sayi(b - a, 2)} L). [[K7 s. 2113]] In RELIEF, acute kidney injury was more frequent in the restrictive arm; in the liberal arm, weight gain at 24 h remained below 2 kg and outcomes were not worse. [[K7 s. 2113]] Excessive fluid overload often causes a gain of 3–6 kg. [[K7 s. 2113]] The book targets a positive balance of 1–2 L at the end of surgery; the lines show the volume given, while the balance is the difference after losses are subtracted. [[K7 s. 2113]]`;
    }
  });

  /* ---------- 8) Kayıp türü ve replasman: sıvı kompartımanları ---------- */
  VIZ.kl24b_kayip = el => {
    const Z = Y_().kayip;
    const torba = (S, x, y, kolloid) => {
      const d = `M${x - 30} ${y - 50} L${x + 30} ${y - 50} Q${x + 34} ${y - 50} ${x + 34} ${y - 44} L${x + 34} ${y + 34} Q${x + 34} ${y + 46} ${x + 20} ${y + 50} L${x + 6} ${y + 54} L${x + 6} ${y + 64} L${x - 6} ${y + 64} L${x - 6} ${y + 54} L${x - 20} ${y + 50} Q${x - 34} ${y + 46} ${x - 34} ${y + 34} L${x - 34} ${y - 44} Q${x - 34} ${y - 50} ${x - 30} ${y - 50} Z`;
      return P(S, d, 'paper', 'ink', 1.6) + `<rect x="${x - 28}" y="${y - 22}" width="56" height="64" rx="6" style="fill:${S.renk(kolloid ? 'clin-soft' : 'basic-soft')}"/>` +
        `<circle cx="${x}" cy="${y - 40}" r="5" style="fill:${S.renk('bg')};stroke:${S.renk('ink')};stroke-width:1.4"/>` +
        S.t(x, y + 88, kolloid ? ['Balanced', 'iso-oncotic colloid'] : ['Isotonic balanced', 'crystalloid'], { a: 'middle', c: 'b k', lh: 16, renk: kolloid ? 'clin' : 'basic' });
    };
    const ikon = (S, x, y, i) => {
      if (i === 0) return [0, 1, 2].map(k => S.cizgi(Array.from({ length: 9 }, (_, j) => [x - 18 + k * 18 + Math.sin(j * 1.2) * 4, y + 20 - j * 6]), { renk: 'muted', w: 2 })).join('');
      if (i === 1) return bobrek(S, x - 6, y, 0.9) + P(S, `M${x + 20} ${y + 8} C${x + 25} ${y + 15} ${x + 27} ${y + 19} ${x + 27} ${y + 23} A7 7 0 0 1 ${x + 13} ${y + 23} C${x + 13} ${y + 19} ${x + 15} ${y + 15} ${x + 20} ${y + 8} Z`, 'warn-soft', 'warn', 1.4);
      if (i === 2) return P(S, `M${x} ${y - 26} C${x + 12} ${y - 8} ${x + 20} ${y + 2} ${x + 20} ${y + 10} A20 20 0 0 1 ${x - 20} ${y + 10} C${x - 20} ${y + 2} ${x - 12} ${y - 8} ${x} ${y - 26} Z`, 'crit', 'crit', 1.4);
      // ek ön yük açığı: monitörde özofageal Doppler hız–zaman zarfları
      let s = `<rect x="${x - 40}" y="${y - 28}" width="80" height="56" rx="6" style="fill:${S.renk('ink')}"/>`;
      s += S.cizgi([ [x - 34, y + 16], ...[0, 1, 2].flatMap(k => [ [x - 30 + k * 24, y + 16], [x - 24 + k * 24, y - 14], [x - 14 + k * 24, y + 16]]), [x + 34, y + 16] ], { renk: 'accent', w: 2 });
      return s;
    };
    return SEKIL.sahne(el, {
      baslik: 'From type of loss to choice of replacement', vb: [640, 340], vbDar: [360, 600], hareket: true,
      secenek: { id: 'k', ad: 'Loss', liste: Z.map((z, i) => ({ d: String(i), ad: z.ad })) },
      ciz(S, t, p) {
        const i = +p.k, kolloid = i >= 2, dar = S.dar;
        const x0 = 14, x1 = dar ? 346 : 410, vy = 46, vh = 46, iy = vy + vh, iy2 = dar ? 196 : 206, hy2 = dar ? 296 : 310;
        let s = '';
        s += `<rect x="${x0}" y="${iy}" width="${x1 - x0}" height="${iy2 - iy}" style="fill:${S.renk('basic-soft')};opacity:.45"/>`;
        for (let k = 0; k < 40; k++) s += `<circle cx="${S.f(x0 + 8 + ((k * 37) % (x1 - x0 - 16)))}" cy="${S.f(iy + 10 + ((k * 23) % (iy2 - iy - 20)))}" r="1.4" style="fill:${S.renk('basic')};opacity:.5"/>`;
        const nh = dar ? 4 : 5, hw = (x1 - x0) / nh;
        for (let k = 0; k < nh; k++) { const cx = x0 + hw * (k + 0.5), cy = (iy2 + hy2) / 2;
          s += EL(S, cx, cy, hw * 0.42, (hy2 - iy2) * 0.4, 'ok-soft', 'ok', 1.4) + EL(S, cx + 6, cy - 2, 10, 8, 'paper', 'ok', 1.2); }
        // kapiller: geçirgen endotel (kesik duvar), plazma, eritrositler
        s += `<rect x="${x0}" y="${vy}" width="${x1 - x0}" height="${vh}" style="fill:${S.renk('crit-soft')}"/>`;
        s += S.cizgi([ [x0, vy], [x1, vy] ], { renk: 'crit', w: 2.4 }) + S.cizgi([ [x0, iy], [x1, iy] ], { renk: 'crit', w: 2.4, kesik: true });
        s += S.akis([ [x0 + 10, vy + vh / 2], [x1 - 10, vy + vh / 2] ], t, { renk: 'crit', n: i === 2 ? 3 : 6, hiz: 0.12, r: 7 });
        s += S.t(x0 + 4, vy - 10, 'Plasma (intravascular)', { c: 'b k', renk: 'crit' });
        s += S.t(x0 + 6, iy2 - 10, 'Interstitium', { c: 'b k', renk: 'basic' }) + S.t(x0 + 6, hy2 + 22, 'Intracellular', { c: 'b k', renk: 'ok' });
        // replasman parçacıkları: kristalloid interstisyuma da geçer, kolloid damar içinde kalır
        for (let k = 0; k < 6; k++) {
          const u = ((t * 0.18) + k / 6) % 1, x = x0 + 10 + u * (x1 - x0 - 20);
          if (kolloid) s += `<circle cx="${S.f(x)}" cy="${vy + 12 + (k % 3) * 11}" r="5.5" style="fill:${S.renk('clin')};stroke:${S.renk('paper')};stroke-width:1.4"/>`;
          else { const asagi = k % 3 !== 0 ? Math.max(0, u - 0.3) * (iy2 - vy - 30) * 1.4 : 0;
            s += `<circle cx="${S.f(x)}" cy="${S.f(Math.min(iy2 - 16, vy + 14 + (k % 3) * 9 + asagi))}" r="3.6" style="fill:${S.renk('basic')};stroke:${S.renk('paper')};stroke-width:1"/>`; }
        }
        // kayıp yolu → ikon, sonra replasman torbası
        const kx = dar ? 92 : 530, ky = dar ? 400 : 76, tx = dar ? 262 : 530, ty = dar ? 404 : 206;
        const kaynak = i === 0 ? [x1 - 30, (iy + iy2) / 2] : [x1 - 30, vy + vh / 2];
        s += S.ok(dar ? [kaynak, [kaynak[0], 336], [kx + 40, 336], [kx + 40, ky - 34]] : [kaynak, [kx - 50, ky]], { renk: 'crit', w: 2.2 });
        s += ikon(S, kx, ky, i) + S.t(kx, ky + (dar ? 52 : 50), ['Insensible', 'Urine', 'Blood loss', 'Preload deficit'][i], { a: 'middle', c: 'b k' });
        s += torba(S, tx, ty, kolloid);
        if (!dar) s += S.ok([ [tx - 46, ty - 10], [x1 + 6, vy + 8] ], { renk: kolloid ? 'clin' : 'basic', w: 2 });
        else s += S.t(180, 404, '→', { a: 'middle', c: 'b' });
        return s;
      },
      metin: p => `${Z[+p.k].metin} The figure shows schematically the physiological basis of the choice: crystalloid replaces extracellular loss, and iso-oncotic colloid replaces significant intravascular loss. [[K7 s. 2114]]`
    });
  };

  /* ---------- 9) Torakal epidural bölge haritası (resim) ---------- */
  VIZ.kl24b_omurga = el => SEKIL.cizim(el, {
    baslik: 'Choosing the thoracic epidural level',
    giris: 'The diagram shows catheter placement with the patient seated. The dots mark the thoracic levels considered for thoracic, upper abdominal and lower abdominal surgery. [[K7 s. 2106–2108]]',
    gorunumler: [
      { ad: 'From behind · thoracic spine', resim: '../img/klinik/24b-torakal.webp', en: 1024, boy: 1536,
        noktalar: KL24B_BOLGELER.map((bolge, i) => ({ ...bolge, x: 512, y: [330, 752, 1210][i] })) },
      { ad: 'Catheter insertion with the patient seated', resim: '../img/klinik/24b-epidural.webp', en: 1024, boy: 687,
        noktalar: [
          { x: 425, y: 258, ad: '1. Inferior angle of the scapula (≈ T7)', metin: 'A general anatomical landmark for finding the mid-thoracic level; the book shows the level only in Figure 48–4. [[K7 s. 2108]]' },
          { x: 512, y: 282, ad: '2. Tuohy needle entry site', metin: 'For a thoracic epidural catheter, entry is in the midline at a mid-thoracic interspace; the level is chosen according to the surgical site. [[K7 s. 2108]]' },
          { x: 708, y: 458, ad: '3. Epidural catheter', metin: 'A mixture of local anaesthetic and low-dose opioid is given through the catheter; it gives better analgesia at rest and on movement than systemic opioid. [[K7 s. 2106]]' },
          { x: 502, y: 164, ad: '4. Vertebra prominens (C7)', metin: 'A general anatomical reference for counting the thoracic vertebrae; it is not mentioned separately in the book. [[K7 s. 2108]]' },
          { x: 502, y: 470, ad: '5. Waist level (lumbar)', metin: 'A lumbar epidural is not recommended for an abdominal incision: segmental analgesia is often inadequate, and it causes urinary retention and leg block. [[K7 s. 2105]]' }
        ] }
    ]
  });

  /* ---------- 10) Karın kesisi vs laparoskopi + Özofageal Doppler (resim) ---------- */
  VIZ.kl24b_karin = el => SEKIL.cizim(el, {
    baslik: 'Open laparotomy and laparoscopic port placement',
    giris: 'Examine the difference in surgical trauma between a midline incision and small laparoscopic port incisions. [[K7 s. 2104]]',
    gorunumler: [{ ad: 'Anterior view · incisions', resim: '../img/klinik/24b-karin.webp', en: 1024, boy: 687, noktalar: [
      { x: 256, y: 360, ad: '1. Midline laparotomy incision', metin: 'An open procedure causes markedly more surgical stress than the equivalent minimally invasive procedure. [[K7 s. 2104]]' },
      { x: 750, y: 385, ad: '2. Umbilical port', metin: 'Laparoscopy uses small incisions. Surgical complications, particularly surgical site infections, are less common than with open surgery. [[K7 s. 2104]]' },
      { x: 828, y: 442, ad: '3. Working ports', metin: 'Laparoscopy is associated with less postoperative surgical pain, better respiratory function and less morbidity in the elderly patient. [[K7 s. 2104]]' },
      { x: 748, y: 255, ad: '4. Xiphoid / costal margin', metin: 'A surface landmark marking the upper abdominal boundary; in upper abdominal surgery, the middle part of the thoracic epidural region is chosen. [[K7 s. 2108]]' }
    ] }]
  });

  VIZ.kl24b_doppler = el => SEKIL.cizim(el, {
    baslik: 'Oesophageal Doppler probe (sagittal section)',
    giris: 'Oesophageal Doppler is one of the non-invasive methods of measuring cardiac output used in goal-directed fluid therapy; the figure shows the probe and neighbouring structures. [[K7 s. 2114]]',
    gorunumler: [{ ad: 'Sagittal section', resim: '../img/klinik/24b-ozofageal-doppler.webp', en: 1024, boy: 687, noktalar: [
      { x: 536, y: 444, ad: '1. Probe tip (oesophagus)', metin: 'The probe tip lies in the oesophagus, right next to the descending aorta; the beam is directed at the aorta. [[K7 s. 2114]]' },
      { x: 564, y: 520, ad: '2. Descending thoracic aorta', metin: 'Goal-directed therapy optimises measurements such as stroke volume and stroke volume variation. [[K7 s. 2114]]' },
      { x: 495, y: 318, ad: '3. Aortic arch', metin: 'An anatomical reference point; the arch continues into the descending aorta. [[K7 s. 2114]]' },
      { x: 520, y: 565, ad: '4. Oesophagus', metin: 'It runs behind the trachea and in front of the descending aorta; the probe advances along this path. [[K7 s. 2114]]' },
      { x: 506, y: 235, ad: '5. Trachea', metin: 'The airway in front of the oesophagus; an anatomical reference. [[K7 s. 2114]]' },
      { x: 425, y: 405, ad: '6. Heart', metin: 'Goal-directed therapy aims to prevent both hypovolaemia and fluid excess. [[K7 s. 2114]]' }
    ] }]
  });
})();
