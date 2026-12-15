(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ================= ortak çizim yardımcıları ================= */
  const f = (v) => Math.round(v * 10) / 10;
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const EL = (S, x, y, rx, ry, o = {}) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 1.4};opacity:${o.op ?? 1}${o.kesik ? ';stroke-dasharray:4 3' : ''}"/>`;
  /* yerel tuval: şekil parçaları ölçeklenir, yazılar ölçeklenmeden aynı noktaya konur */
  const KV = (S, ox, oy, k) => ({ k, g: (s) => `<g transform="translate(${f(ox)} ${f(oy)}) scale(${k})">${s}</g>`, L: (x, y, s, o) => S.t(ox + x * k, oy + y * k, s, o), X: (x) => ox + x * k, Y: (y) => oy + y * k });
  const fr = (t, per) => (((t % per) + per) % per) / per;
  const hs = (i) => { const x = Math.sin(i * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
  const yay = (cx, cy, r, a0, a1) => { const p = (a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${f(x0)} ${f(y0)} A${f(r)} ${f(r)} 0 ${Math.abs(a1 - a0) > Math.PI ? 1 : 0} 1 ${f(x1)} ${f(y1)}`; };

  /* eritrosit (bikonkav: ortası soluk) */
  const rbc = (S, x, y, r, o = {}) => EL(S, x, y, r, r * 0.9, { dolgu: o.dolgu || 'crit-soft', renk: o.renk || 'crit', w: 1.3, op: o.op }) + EL(S, x, y, r * 0.42, r * 0.36, { dolgu: 'paper', op: 0.6 * (o.op ?? 1) });
  /* orak hücre (hilal) */
  const orakH = (S, x, y, r, a = 0, o = {}) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})">${P(S, `M${f(-1.2 * r)} ${f(0.25 * r)} C${f(-0.7 * r)} ${f(-1.1 * r)} ${f(0.7 * r)} ${f(-1.1 * r)} ${f(1.2 * r)} ${f(0.25 * r)} C${f(0.5 * r)} ${f(-0.35 * r)} ${f(-0.5 * r)} ${f(-0.35 * r)} ${f(-1.2 * r)} ${f(0.25 * r)} Z`, { dolgu: o.dolgu || 'crit', renk: 'crit', w: 1.2, op: o.op })}</g>`;
  /* lökosit (loblu çekirdek) */
  const lokosit = (S, x, y, r, o = {}) => EL(S, x, y, r, r, { dolgu: o.dolgu || 'basic-soft', renk: o.renk || 'basic', w: 1.6, op: o.op })
    + EL(S, x - r * 0.35, y - r * 0.15, r * 0.3, r * 0.26, { dolgu: o.cek || 'basic', op: 0.75 * (o.op ?? 1) })
    + EL(S, x + r * 0.05, y + r * 0.25, r * 0.3, r * 0.26, { dolgu: o.cek || 'basic', op: 0.75 * (o.op ?? 1) })
    + EL(S, x + r * 0.4, y - r * 0.2, r * 0.28, r * 0.24, { dolgu: o.cek || 'basic', op: 0.75 * (o.op ?? 1) });
  /* lenfosit (büyük yuvarlak çekirdek) */
  const lenfosit = (S, x, y, r, o = {}) => EL(S, x, y, r, r, { dolgu: o.dolgu || 'clin-soft', renk: o.renk || 'clin', w: 1.6, op: o.op }) + EL(S, x + r * 0.08, y, r * 0.72, r * 0.68, { dolgu: o.renk || 'clin', op: 0.7 * (o.op ?? 1) });
  const trombosit = (S, x, y, r = 4, o = {}) => EL(S, x, y, r * 1.4, r * 0.8, { dolgu: 'warn-soft', renk: 'warn', w: 1.2, op: o.op });
  /* antikor (Y): kollar (x,y) noktasına değer, sap a yönünde dışa bakar */
  const Yab = (S, x, y, a, col = 'basic', L = 9) => {
    const c = Math.cos(a), s = Math.sin(a), fx = x + c * L * 0.4, fy = y + s * L * 0.4, bx = x + c * L, by = y + s * L;
    const px = -s * L * 0.35, py = c * L * 0.35;
    return P(S, `M${f(bx)} ${f(by)}L${f(fx)} ${f(fy)}M${f(fx)} ${f(fy)}L${f(x + px)} ${f(y + py)}M${f(fx)} ${f(fy)}L${f(x - px)} ${f(y - py)}`, { renk: col, w: 2 });
  };
  /* kan torbası: askı deliği, port, içerik düzeyi, etiket alanı */
  const torba = (S, x, y, w, h, o = {}) => {
    const r = Math.min(12, w / 5), sev = o.seviye ?? 0.8, yi = y + h * (1 - sev);
    let s = P(S, `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`, { dolgu: 'paper', renk: o.vurgu ? 'accent' : 'muted', w: o.vurgu ? 2.6 : 1.6 });
    s += P(S, `M${x + 3} ${f(yi)}H${x + w - 3}V${y + h - r}Q${x + w - 3} ${y + h - 3} ${x + w - r} ${y + h - 3}H${x + r}Q${x + 3} ${y + h - 3} ${x + 3} ${y + h - r}Z`, { dolgu: o.dolgu || 'crit', op: o.op ?? 0.85 });
    s += EL(S, x + w / 2, y + 7, w * 0.16, 3.2, { dolgu: 'bg', renk: 'muted', w: 1.2 });
    s += S.kutu(x + w / 2 - 4, y + h, 8, 9, { r: 2, dolgu: 'line', renk: 'muted', w: 1 });
    if (o.etiket) s += S.kutu(x + w * 0.14, y + h * 0.3, w * 0.72, h * 0.3, { r: 3, dolgu: 'paper', renk: o.vurgu ? 'accent' : 'line', w: o.vurgu ? 2 : 1 });
    return s;
  };
  /* infüzyon hortumu (dış saydam boru + içerik) */
  const hortum = (S, pts, ic = 'crit', w = 6) => S.cizgi(pts, { renk: 'line', w }) + S.cizgi(pts, { renk: ic, w: w - 3 });
  /* yatay damar kesiti: iki duvarlı boru */
  const damar = (S, x0, x1, y, hh, o = {}) => `<rect x="${f(x0)}" y="${f(y - hh)}" width="${f(x1 - x0)}" height="${f(2 * hh)}" style="fill:${S.renk(o.dolgu || 'crit-soft')};opacity:${o.op ?? 0.45}"/>`
    + S.cizgi([ [x0, y - hh], [x1, y - hh] ], { renk: o.renk || 'crit', w: o.w || 3, kesik: o.kesikUst })
    + S.cizgi([ [x0, y + hh], [x1, y + hh] ], { renk: o.renk || 'crit', w: o.w || 3 });
  /* kadranlı gösterge (yarım daire) */
  const kadran = (S, cx, cy, r, u, o = {}) => {
    let s = P(S, yay(cx, cy, r, Math.PI, 2 * Math.PI), { renk: 'line', w: 7 });
    if (o.bant) s += P(S, yay(cx, cy, r, Math.PI + o.bant[0] * Math.PI, Math.PI + o.bant[1] * Math.PI), { renk: o.bantRenk || 'ok', w: 7 });
    const a = Math.PI + S.clamp(u, 0, 1) * Math.PI;
    s += S.cizgi([ [cx, cy], [cx + (r - 6) * Math.cos(a), cy + (r - 6) * Math.sin(a)] ], { renk: o.renk || 'ink', w: 2.6 }) + S.daire(cx, cy, 3.5, { dolgu: o.renk || 'ink', renk: o.renk || 'ink' });
    return s;
  };

  /* ================= 1) Akut hemolitik reaksiyon: mekanizma + 5 adım ================= */
  const HEM_AD = ['Detener y avisar', 'Identidad', 'Muestra de sangre', 'Orina', 'Diuresis forzada'];
  const HEM_METIN = [
    'Cuando una unidad ABO incompatible (grupo A) se administra a un receptor del grupo O, los anticuerpos anti-A del receptor recubren los hematíes del donante y los destruyen dentro del vaso; la hemoglobina libre llega al riñón. Incluso 10–15 mL de sangre incompatible pueden desencadenar una hemólisis grave: se detiene la transfusión de inmediato y se avisa al banco de sangre. [[K7 s. 2269]]',
    'Se vuelven a comparar la etiqueta de la unidad de sangre, el formulario de transfusión y la pulsera de identificación del paciente; la causa más frecuente es la identificación errónea del paciente, de la muestra o de la unidad, y este riesgo persiste también en la transfusión autóloga. [[K7 s. 2269]]',
    'Se extrae una muestra de sangre del paciente para medir la hemoglobina plasmática, repetir la prueba de compatibilidad, realizar estudios de coagulación y recuento de plaquetas. [[K7 s. 2269]]',
    'Se coloca una sonda vesical y se busca hemoglobina en la orina; en el paciente anestesiado, la hemoglobinuria es uno de los signos visibles de la reacción. [[K7 s. 2269]]',
    'Para proteger el riñón se inicia una diuresis forzada con líquidos intravenosos, manitol y, si es necesario, un diurético de asa; aumenta el flujo de orina y esta se aclara. [[K7 s. 2269]]'
  ];
  const hemL = (S) => S.dar
    ? { bag: { x: 14, y: 12, w: 58, h: 84 }, lx: 43, klY: 148, vy: 205, hh: 17, vx0: 62, vx1: 246, kid: { cx: 302, cy: 200, s: 0.78 }, bl: { x: 302, y: 290 }, ub: { x: 214, y: 326, w: 46, h: 64 }, IA: { x: 92, y: 10, w: 260, h: 150 } }
    : { bag: { x: 24, y: 16, w: 68, h: 94 }, lx: 58, klY: 158, vy: 192, hh: 20, vx0: 108, vx1: 420, kid: { cx: 494, cy: 182, s: 1 }, bl: { x: 494, y: 266 }, ub: { x: 548, y: 296, w: 50, h: 58 }, IA: { x: 140, y: 14, w: 330, h: 128 } };
  const bobrek = (S, cx, cy, s, o = {}) => {
    const k = (dx, dy) => `${f(cx + dx * s)} ${f(cy + dy * s)}`;
    return P(S, `M${k(4, -50)} C${k(42, -50)} ${k(44, 50)} ${k(4, 50)} C${k(-22, 50)} ${k(-30, 26)} ${k(-20, 10)} C${k(-14, 4)} ${k(-14, -4)} ${k(-20, -10)} C${k(-30, -26)} ${k(-22, -50)} ${k(4, -50)} Z`, { dolgu: o.dolgu || 'clin-soft', renk: o.renk || 'clin', w: 2 })
      + P(S, `M${k(-14, -14)} C${k(2, -24)} ${k(10, -8)} ${k(6, 0)} C${k(10, 8)} ${k(2, 24)} ${k(-14, 14)}`, { renk: o.renk || 'clin', w: 1.4, op: 0.7 });
  };
  const mesane = (S, x, y, ic) => P(S, `M${x - 22} ${y - 4}Q${x - 22} ${y - 18} ${x} ${y - 18}Q${x + 22} ${y - 18} ${x + 22} ${y - 4}Q${x + 20} ${y + 14} ${x} ${y + 17}Q${x - 20} ${y + 14} ${x - 22} ${y - 4}Z`, { dolgu: ic, renk: 'clin', w: 2, op: 0.95 });
  const klemp = (S, x, y, kapali, vurgu) => S.kutu(x - 10, y - 14, 20, 28, { r: 5, dolgu: 'paper', renk: vurgu ? (kapali ? 'crit' : 'accent') : 'ink', w: vurgu ? 2.4 : 1.6 }) + S.daire(x + 3, y + (kapali ? 7 : -7), 5.5, { dolgu: kapali ? 'crit' : 'muted', renk: kapali ? 'crit' : 'muted' });

  function hemCiz(S, i, t) {
    const L = hemL(S), b = L.bag, dar = S.dar, W = S.w;
    const tc = i === 0 ? t % 9 : 99, acik = i === 0 && tc < 3;
    const idrarRenk = i === 4 ? 'warn' : 'crit';
    const { cx, cy, s: ks } = L.kid, hx = cx - 17 * ks;
    let s = '';
    /* infüzyon hattı */
    const yb = b.y + b.h + 9;
    const hat = [ [L.lx, yb + 26], [L.lx, L.vy], [L.vx0, L.vy] ];
    s += hortum(S, hat, 'crit');
    if (i === 4) {
      const b2 = { x: L.IA.x + 6, y: L.IA.y + 4, w: dar ? 52 : 58, h: dar ? 74 : 82 };
      const h2 = [ [b2.x + b2.w / 2, b2.y + b2.h + 9], [b2.x + b2.w / 2, L.klY + 34], [L.lx, L.klY + 34] ];
      s += torba(S, b2.x, b2.y, b2.w, b2.h, { dolgu: 'basic-soft', seviye: 0.7, op: 1 }) + hortum(S, h2, 'basic-soft') + S.akis(h2, t, { n: 4, r: 3, renk: 'basic', hiz: 0.45 });
      s += S.t(b2.x + b2.w + 8, b2.y + 26, ['Líquido IV', '+ manitol'], { c: 'b k' }) + S.t(b2.x + b2.w + 8, b2.y + 66, '± diurético de asa', { c: 'k m' });
    }
    s += torba(S, b.x, b.y, b.w, b.h, { dolgu: 'crit', seviye: 0.72, etiket: true, vurgu: i === 1 });
    s += S.t(b.x + b.w / 2, b.y + b.h * 0.3 + b.h * 0.15 + 5, 'A Rh+', { a: 'middle', c: 'b k' });
    s += S.kutu(L.lx - 7, yb, 14, 26, { r: 4, dolgu: 'paper', renk: 'muted', w: 1.2 }) + `<rect x="${L.lx - 5}" y="${yb + 15}" width="10" height="9" style="fill:${S.renk('crit')};opacity:.8"/>`;
    if (acik) s += S.akis(hat, t, { n: 4, r: 2.8, renk: 'crit', hiz: 0.5 });
    s += klemp(S, L.lx, L.klY, !acik, i === 0);
    if (i === 0 && !acik) s += S.t(L.lx + 16, L.klY + 5, 'kapat', { c: 'b k', renk: 'crit' });
    /* alıcı damarı ve böbrek */
    s += damar(S, L.vx0, L.vx1, L.vy, L.hh);
    const ren = [ [L.vx1, L.vy], [L.vx1 + 10, L.vy], [hx, cy] ];
    s += S.cizgi(ren, { renk: 'crit', w: L.hh * 0.7 + 3 }) + S.cizgi(ren, { renk: 'crit-soft', w: L.hh * 0.7 - 1 });
    s += bobrek(S, cx, cy, ks, { dolgu: i >= 3 ? 'crit-soft' : 'clin-soft' });
    const ure = [ [hx + 2, cy + 10 * ks], [cx - 30 * ks, cy + 40 * ks], [L.bl.x - 6, L.bl.y - 17] ];
    s += S.cizgi(ure, { renk: 'clin', w: 4 }) + S.akis(ure, t, { n: 3, r: 2.4, renk: idrarRenk, hiz: i === 4 ? 0.9 : 0.3 });
    s += mesane(S, L.bl.x, L.bl.y, idrarRenk + '-soft');
    if (i >= 3) {
      const u = L.ub, kat = [ [L.bl.x, L.bl.y + 17], [L.bl.x, u.y - 12], [u.x + u.w / 2, u.y - 12], [u.x + u.w / 2, u.y] ];
      s += S.cizgi(kat, { renk: i === 3 ? 'accent' : 'line', w: 5 }) + S.cizgi(kat, { renk: idrarRenk, w: 2 }) + S.akis(kat, t, { n: 3, r: 2.6, renk: idrarRenk, hiz: i === 4 ? 1 : 0.35 });
      s += torba(S, u.x, u.y, u.w, u.h, { dolgu: i === 4 ? 'warn-soft' : idrarRenk, seviye: i === 4 ? 0.35 + 0.3 * fr(t, 6) : 0.55, vurgu: i === 3 });
    }
    /* hücreler */
    for (let k = 0; k < 8; k++) {
      const u = (t * 0.07 + k / 8) % 1, x = S.lerp(L.vx0 + 12, L.vx1 - 10, u), y = L.vy + ((k % 3) - 1) * L.hh * 0.45;
      s += rbc(S, x, y, L.hh * 0.36);
    }
    const xL = L.vx0 + (L.vx1 - L.vx0) * 0.5, rr = L.hh * 0.42;
    if (i === 0) {
      for (let j = 0; j < 6; j++) {
        const age = tc - (0.3 + j * 0.45); if (age < 0) continue;
        const x = L.vx0 + 8 + age * 52, y = L.vy + (j % 2 ? -1 : 1) * L.hh * 0.3;
        if (x > L.vx1 + 10) continue;
        if (x < xL) {
          s += rbc(S, x, y, rr);
          for (let q = 0; q < 6; q++) { const a = q * Math.PI / 3; s += S.daire(x + Math.cos(a) * (rr + 1.5), y + Math.sin(a) * (rr + 1.5), 1.8, { dolgu: 'clin', renk: 'clin', w: 0.5 }); }
          const nab = Math.max(0, Math.min(5, Math.floor((x - (xL - 80)) / 16)));
          for (let q = 0; q < nab; q++) { const a = q * 2 * Math.PI / 5 + 0.3; s += Yab(S, x + Math.cos(a) * (rr + 1), y + Math.sin(a) * (rr + 1), a, 'basic', 9); }
        } else {
          const g = Math.min(1, (x - xL) / 50);
          s += P(S, yay(x, y, rr * (1 + g * 0.3), 0.3, 2.6), { renk: 'crit', w: 1.3, op: 1 - g * 0.8 }) + P(S, yay(x, y, rr * (1 + g * 0.3), 3.5, 5.9), { renk: 'crit', w: 1.3, op: 1 - g * 0.8 });
          for (let q = 0; q < 5; q++) { const a = q * 1.25; s += S.daire(x + Math.cos(a) * (3 + g * 12), y + Math.sin(a) * (3 + g * 9), 2, { dolgu: 'crit', renk: 'crit', w: 0.4 }); }
        }
      }
    }
    if (i > 0 || tc > 2) s += S.akis([ [xL, L.vy - 4], [L.vx1, L.vy - 4], ...ren.slice(1) ], t, { n: 7, r: 2.2, renk: 'crit', hiz: 0.25 });
    /* etiketler */
    const ly = L.vy + L.hh + 20;
    if (i === 0) s += S.t(L.vx0, ly, dar ? ['Donante A + anti-A del receptor', '→ hemólisis intravascular'] : 'Hematíe A del donante + anti-A del receptor → hemólisis intravascular', { c: 'k' });
    else s += S.t(L.vx0, ly, 'Hb libre → riñón', { c: 'k m' });
    s += S.t(cx, cy - 50 * ks - 8, 'Riñón', { a: 'middle', c: 'k' });
    /* adıma özgü alan */
    const A = L.IA;
    if (i === 0) {
      const x0 = A.x + 10, x1 = A.x + A.w - 14, y = A.y + 46, X = (v) => S.lerp(x0, x1, v / 50);
      const v = Math.min(tc, 3) / 3 * 15;
      s += S.t(x0, A.y + 20, 'Vol. incompatible infundido (mL)', { c: 'b k' });
      s += S.kutu(x0, y, x1 - x0, 16, { r: 8, dolgu: 'paper', renk: 'line' }) + `<rect x="${f(X(10))}" y="${y}" width="${f(X(15) - X(10))}" height="16" style="fill:${S.renk('crit-soft')}"/>`;
      s += S.kutu(x0, y, Math.max(4, X(v) - x0), 16, { r: 8, dolgu: 'crit', renk: 'crit' });
      [0, 10, 20, 30, 40, 50].forEach((n) => { s += S.t(X(n), y + 34, String(n), { a: 'middle', c: 'k m' }); });
      s += S.t(X(12.5), y - 6, '10–15', { a: 'middle', c: 'b k', renk: 'crit' });
      s += S.t(x0, y + 60, acik ? 'Infusión en curso…' : 'Pinza cerrada · avisar al banco de sangre', { c: 'b k', renk: acik ? 'muted' : 'crit' });
      if (!dar) s += S.t(x0, y + 80, 'Frecuencia ~1:38.000 · mortal ~1:100.000', { c: 'k m' });
    } else if (i === 1) {
      const y = A.y + 22, w1 = dar ? 104 : 126;
      s += S.kutu(A.x + 6, y, w1, 44, { r: 4, dolgu: 'paper', renk: 'accent', w: 2 }) + S.t(A.x + 6 + w1 / 2, y + 18, 'Etiqueta unidad', { a: 'middle', c: 'k m' }) + S.t(A.x + 6 + w1 / 2, y + 37, 'A Rh+', { a: 'middle', c: 'b' });
      const bx = A.x + w1 + (dar ? 40 : 60);
      s += P(S, `M${bx} ${y + 6}H${bx + w1}Q${bx + w1 + 10} ${y + 6} ${bx + w1 + 10} ${y + 22}Q${bx + w1 + 10} ${y + 38} ${bx + w1} ${y + 38}H${bx}Q${bx - 10} ${y + 38} ${bx - 10} ${y + 22}Q${bx - 10} ${y + 6} ${bx} ${y + 6}Z`, { dolgu: 'basic-soft', renk: 'basic', w: 2 });
      if (!dar) for (let q = 0; q < 4; q++) s += S.daire(bx + w1 - 6 - q * 8, y + 22, 2, { dolgu: 'bg', renk: 'basic', w: 1 });
      s += S.t(bx + (w1 - 34) / 2, y + 27, 'Paciente: O Rh+', { a: 'middle', c: 'b k' });
      s += S.t(A.x + w1 + (dar ? 22 : 31), y + 32, '≠', { a: 'middle', c: 'b', renk: 'crit' });
      s += S.t(A.x + 6, y + 76, 'Comparar formulario · etiqueta · pulsera', { c: 'k' });
      s += S.t(A.x + 6, y + 98, 'Causa más frecuente: identificación errónea', { c: 'b k', renk: 'crit' });
      s += S.cizgi([ [b.x + b.w, b.y + b.h * 0.45], [A.x + 6, y + 22] ], { renk: 'accent', kesik: true, w: 1.4 });
    } else if (i === 2) {
      const ty = A.y + 18, aralik = dar ? 84 : 104;
      const tup = (x, kap, ust, alt, ad) => {
        let q = S.kutu(x - 3, ty, 28, 12, { r: 3, dolgu: kap, renk: kap, w: 1 });
        q += P(S, `M${x} ${ty + 12}V${ty + 70}Q${x} ${ty + 80} ${x + 11} ${ty + 80}Q${x + 22} ${ty + 80} ${x + 22} ${ty + 70}V${ty + 12}`, { dolgu: 'paper', renk: 'muted', w: 1.4 });
        q += `<rect x="${x + 1.5}" y="${ty + 30}" width="19" height="24" style="fill:${S.renk(ust)};opacity:.85"/>` + P(S, `M${x + 1.5} ${ty + 54}V${ty + 70}Q${x + 1.5} ${ty + 78} ${x + 11} ${ty + 78}Q${x + 20.5} ${ty + 78} ${x + 20.5} ${ty + 70}V${ty + 54}Z`, { dolgu: alt, op: 0.9 });
        return q + S.t(x + 11, ty + 102, ad, { a: 'middle', c: 'k' });
      };
      const x0 = A.x + (dar ? 28 : 40);
      s += tup(x0, 'crit', 'crit-soft', 'crit', 'Hb en plasma') + tup(x0 + aralik, 'basic', 'crit', 'crit', 'P. de compatibilidad') + tup(x0 + 2 * aralik, 'accent', 'warn-soft', 'crit', 'TP·TTPa·Plq');
      s += S.t(x0 + 26, ty + 46, '← rosa', { c: 'k', renk: 'crit' });
      const nx = L.vx0 + (L.vx1 - L.vx0) * 0.55;
      s += S.cizgi([ [nx, L.vy - L.hh], [nx, ty + 128], [x0 + 11, ty + 128], [x0 + 11, ty + 108] ], { renk: 'muted', kesik: true, w: 1.4 });
    } else if (i === 3) {
      const x0 = A.x + 10, y = A.y + 40, sw = dar ? 50 : 62;
      s += S.t(x0, A.y + 22, 'Color urinario', { c: 'b k' });
      ['warn-soft', 'crit-soft', 'crit'].forEach((c, q) => { s += S.kutu(x0 + q * (sw + 6), y, sw, 26, { r: 6, dolgu: c, renk: q === 2 ? 'ink' : 'line', w: q === 2 ? 2.4 : 1 }); });
      s += S.t(x0, y + 46, 'normal', { c: 'k m' }) + S.t(x0 + 3 * (sw + 6) - 6, y + 46, 'hemoglobinuria', { a: 'end', c: 'b k', renk: 'crit' });
      s += S.t(L.ub.x - 8, L.ub.y + 22, ['Sonda', 'vesical'], { a: 'end', c: 'b k', renk: 'accent' });
    } else {
      s += S.t(cx + 36 * ks + 8, cy + 5, 'Diuresis ↑', { c: 'b k', renk: 'ok' });
    }
    if (!dar || i !== 1) s += '';
    return s;
  }
  VIZ.kl25c_hemoliz = (el) => SEKIL.adim(el, {
    baslik: 'Reacción hemolítica aguda: mecanismo y cinco pasos', vb: [640, 362], vbDar: [360, 400], oto: false, hareket: true,
    adimlar: HEM_AD.map((ad, i) => ({ ad, metin: HEM_METIN[i], ciz: (S, t) => hemCiz(S, i, t) }))
  });

  /* ================= 2) Hemolitik olmayan reaksiyonlar: mekanizma + log sıklık ================= */
  const IMM = {
    febril: { ad: 'Febril', metin: 'La sensibilización del receptor a los leucocitos o las plaquetas del donante produce una reacción febril (1–3%): la temperatura corporal aumenta sin hemólisis; si hay antecedentes de repetición, se administran solo productos leucorreducidos. [[K7 s. 2270–2271]]' },
    urtiker: { ad: 'Urticaria', metin: 'La reacción urticarial (1%) se debe a la sensibilización a las proteínas plasmáticas transfundidas; cursa con eritema, urticaria y prurito sin fiebre, y se trata con antihistamínicos (H1, quizá H2) y esteroides. [[K7 s. 2271]]' },
    anafilaksi: { ad: 'Anafilaxia', metin: 'La anafilaxia (~1:150.000) puede comenzar con solo unos pocos mL de sangre; típicamente, un paciente con déficit de IgA (1:600–1:800) que porta anticuerpos anti-IgA recibe sangre que contiene IgA. Se administran adrenalina, líquidos, corticoide y bloqueantes H1 y H2; después se usan CH lavados, CH congelados sin glicerol o unidades sin IgA. [[K7 s. 2271]]' },
    trali: { ad: 'TRALI', metin: 'La TRALI se desarrolla en las 6 h siguientes a la transfusión con hipoxia aguda y edema pulmonar no cardiogénico (hasta 1:5000 unidades), sobre todo con plaquetas y PFC; el principal factor de riesgo son los anticuerpos anti-HLA del plasma del donante. El tratamiento es similar al del SDRA, pero la TRALI puede resolverse en unos días; elegir donantes varones o mujeres anti-HLA negativas reduce el riesgo. [[K7 s. 2271–2272]]' },
    taco: { ad: 'TACO', metin: 'La TACO se produce por administrar los componentes sanguíneos a una velocidad excesiva, sobre todo en la reanimación por hemorragia masiva y cuando se prosigue la infusión sin advertir que se ha controlado el origen del sangrado; en los traumatizados ha sustituido a la TRALI como principal riesgo transfusional. El libro la incluye en este apartado, pero su mecanismo es la sobrecarga hidrostática. [[K7 s. 2272]]' },
    gvhd: { ad: 'EICH', metin: 'En el receptor inmunodeprimido, los linfocitos del donante presentes en los productos celulares generan una respuesta contra el receptor. El filtro leucocitario especial por sí solo no es fiable; la irradiación de los CH, granulocitos y plaquetas inactiva los linfocitos sin alterar la eficacia de la transfusión. [[K7 s. 2272]]' },
    ptp: { ad: 'Púrpura', metin: 'La púrpura postransfusional es una trombocitopenia rara pero potencialmente mortal: los aloanticuerpos antiplaquetarios que se desarrollan destruyen las plaquetas del propio paciente y el recuento cae bruscamente, típicamente en los días 5–10; el tratamiento puede incluir IgIV y plasmaféresis. [[K7 s. 2272]]' }
  };
  const FREK = [
    { d: 'febril', lo: 1 / 100, hi: 3 / 100, ad: 'Febril 1–3%' },
    { d: 'urtiker', v: 1 / 100, ad: 'Urticaria 1%' },
    { d: 'trali', v: 1 / 5000, ad: 'TRALI ≤1:5000' },
    { d: 'gec', v: 1 / 12000, ad: 'Hemolítica tardía', soluk: true },
    { d: 'akut', v: 1 / 38000, ad: 'Hemolítica aguda', soluk: true },
    { d: 'anafilaksi', v: 1 / 150000, ad: 'Anafilaxia' }
  ];
  const lp = (v) => (-Math.log10(v) - 1) / 5;
  function frekCiz(S, sec) {
    let s = '';
    if (!S.dar) {
      const ax = 528, y0 = 46, y1 = 268, Y = (v) => S.lerp(y0, y1, lp(v));
      s += S.t(ax, 22, 'Frecuencia (log)', { a: 'middle', c: 'b k' });
      s += S.cizgi([ [ax, y0], [ax, y1] ], { renk: 'muted', w: 2 });
      ['1:10', '1:100', '1:10³', '1:10⁴', '1:10⁵', '1:10⁶'].forEach((l, q) => { const y = S.lerp(y0, y1, q / 5); s += S.cizgi([ [ax - 5, y], [ax, y] ], { renk: 'muted' }) + S.t(ax - 9, y + 5, l, { a: 'end', c: 'k m' }); });
      let son = -99;
      FREK.forEach((z) => {
        const on = z.d === sec, renk = on ? 'crit' : z.soluk ? 'muted' : 'basic';
        let y;
        if (z.lo) { const ya = Y(z.hi), yb = Y(z.lo); s += S.cizgi([ [ax, ya], [ax, yb] ], { renk, w: 7 }); y = (ya + yb) / 2 - 8; }
        else { y = Y(z.v); s += S.daire(ax, y, on ? 7 : 5, { dolgu: renk, renk: 'paper', w: 1.5 }); }
        const ly = Math.max(y + 5, son + 17); son = ly;
        s += S.t(ax + 12, ly, z.ad, { c: on ? 'b k' : 'k', renk: on ? 'crit' : z.soluk ? 'muted' : 'ink' });
      });
      if (!FREK.some((z) => z.d === sec)) s += S.t(ax - 50, 286, 'Selección: frecuencia sin indicar', { c: 'k m' });
    } else {
      const ay = 262, x0 = 24, x1 = 336, X = (v) => S.lerp(x0, x1, lp(v));
      s += S.t(x0, 238, 'Frecuencia (log)', { c: 'b k' });
      s += S.cizgi([ [x0, ay], [x1, ay] ], { renk: 'muted', w: 2 });
      ['1:10', '', '10³', '', '10⁵', '10⁶'].forEach((l, q) => { const x = S.lerp(x0, x1, q / 5); s += S.cizgi([ [x, ay], [x, ay + 5] ], { renk: 'muted' }) + (l ? S.t(x, ay + 22, l, { a: 'middle', c: 'k m' }) : ''); });
      FREK.forEach((z) => {
        const on = z.d === sec, renk = on ? 'crit' : z.soluk ? 'muted' : 'basic';
        if (z.lo) s += S.cizgi([ [X(z.hi), ay], [X(z.lo), ay] ], { renk, w: 7 });
        else s += S.daire(X(z.v), ay, on ? 7 : 4.5, { dolgu: renk, renk: 'paper', w: 1.2 });
      });
      const z = FREK.find((q) => q.d === sec);
      s += S.t(x1, 238, z ? z.ad : 'frecuencia sin indicar', { a: 'end', c: 'b k', renk: z ? 'crit' : 'muted' });
    }
    return s;
  }
  /* mekanizma tuvalleri: 420 × 250 yerel */
  function mFebril(S, C, ph) {
    let g = damar(S, 10, 300, 85, 34, { renk: 'crit', op: 0.35 });
    for (let k = 0; k < 6; k++) g += rbc(S, 20 + ((ph * 0.7 + k / 6) % 1) * 270, 85 + (k % 2 ? 18 : -18), 9);
    for (let k = 0; k < 4; k++) g += trombosit(S, 30 + ((ph * 0.7 + k / 4 + 0.12) % 1) * 260, 85 + (k % 2 ? 24 : -24), 4);
    for (let k = 0; k < 3; k++) {
      const x = 25 + ((ph + k / 3) % 1) * 265, y = 85;
      g += lokosit(S, x, y, 14, { renk: 'clin' });
      const n = Math.max(0, Math.min(4, Math.floor((x - 90) / 30)));
      for (let q = 0; q < n; q++) { const a = -Math.PI / 2 + (q - 1.5) * 0.7; g += Yab(S, x + Math.cos(a) * 15, y + Math.sin(a) * 15, a, 'basic', 10); }
      if (x > 170) for (let q = 0; q < 4; q++) { const u = Math.min(1, (x - 170) / 110 + q * 0.06); g += S.daire(S.lerp(x, 352, u) + q * 4, S.lerp(y - 18, 150 - q * 8, u), 3, { dolgu: 'warn', renk: 'warn', w: 0.5 }); }
    }
    const h = 50 + 100 * ph;
    g += S.kutu(352, 20, 16, 186, { r: 8, dolgu: 'paper', renk: 'muted' }) + S.daire(360, 214, 17, { dolgu: 'crit', renk: 'muted' }) + `<rect x="356" y="${f(204 - h)}" width="8" height="${f(h + 6)}" style="fill:${S.renk('crit')}"/>`;
    for (let q = 0; q < 6; q++) g += S.cizgi([ [368, 40 + q * 28], [376, 40 + q * 28] ], { renk: 'muted', w: 1.2 });
    let s = C.g(g);
    s += C.L(20, 30, 'Leucocito + plaqueta del donante', { c: 'b k' });
    s += C.L(20, 148, 'Los anticuerpos del receptor se unen → pirógeno', { c: 'k' });
    s += C.L(20, 178, 'Sin hemólisis, solo fiebre', { c: 'b k', renk: 'crit' });
    s += C.L(20, 226, 'Prevención: producto leucorreducido', { c: 'b k', renk: 'ok' });
    s += C.L(330, 246, 'Fiebre', { a: 'end', c: 'b k', renk: 'crit' });
    return s;
  }
  function mMast(S, C, ph, anaf) {
    let g = damar(S, 10, 410, 40, 24, { renk: 'crit', op: 0.3 });
    for (let k = 0; k < 7; k++) {
      const x = 20 + ((ph * 0.8 + k / 7) % 1) * 380;
      if (anaf) g += Yab(S, x - 4, 40, Math.PI / 2, 'clin', 9) + Yab(S, x + 4, 40, -Math.PI / 2, 'clin', 9);
      else g += P(S, `M${f(x - 6)} 38 l4 -5 l6 2 l2 6 l-5 5 l-6 -2z`, { dolgu: 'warn', renk: 'warn', w: 1 });
    }
    const mx = 140, my = 168, r = 36, deg = Math.max(0, (ph - 0.25) / 0.75);
    for (let q = 0; q < 3; q++) { const u = (ph * 1.2 + q / 3) % 1; g += anaf ? Yab(S, 120 + q * 22, S.lerp(70, my - r - 10, u), Math.PI / 2, 'clin', 8) : P(S, `M${116 + q * 22} ${f(S.lerp(70, my - r - 12, u))} l4 -5 l6 2 l2 6 l-5 5 l-6 -2z`, { dolgu: 'warn', renk: 'warn', w: 1 }); }
    g += EL(S, mx, my, r, r * 0.92, { dolgu: 'clin-soft', renk: 'clin', w: 2 }) + EL(S, mx - 6, my + 4, 12, 10, { dolgu: 'clin', op: 0.55 });
    for (let q = 0; q < 7; q++) { const a = -Math.PI * 0.95 + q * 0.3; g += Yab(S, mx + Math.cos(a) * (r + 1), my + Math.sin(a) * (r + 1), a, 'basic', 10); }
    for (let q = 0; q < 14; q++) {
      const a = q * 0.45, d0 = 12 + (q % 3) * 7, d = q < 8 ? d0 + deg * (anaf ? 70 : 50) : d0;
      g += S.daire(mx + Math.cos(a) * d, my + Math.sin(a) * d * 0.9, 2.6, { dolgu: 'clin', renk: 'clin', w: 0.4 });
    }
    if (!anaf) {
      const hb = 4 + 20 * ph;
      g += EL(S, 330, 128, 46 + 10 * ph, 14, { dolgu: 'crit-soft', op: 0.6 });
      g += P(S, `M240 132 C280 132 300 ${f(132 - hb)} 330 ${f(132 - hb)} C360 ${f(132 - hb)} 380 132 412 132 V160 H240 Z`, { dolgu: 'warn-soft', renk: 'warn', w: 2 });
      g += P(S, 'M240 160 H412 V206 H240 Z', { dolgu: 'warn-soft', op: 0.45 });
    } else {
      const rv = 16 + 16 * ph;
      g += S.daire(320, 174, rv + 4, { dolgu: 'crit-soft', renk: 'crit', w: 4 }) + rbc(S, 320, 174, 7);
      g += kadran(S, 330, 112, 34, 0.75 - 0.6 * ph, { bant: [0.45, 0.8], renk: ph > 0.5 ? 'crit' : 'ink' });
    }
    let s = C.g(g);
    s += C.L(20, 2, anaf ? 'IgA del donante · solo unos pocos mL' : 'Proteínas plasmáticas del donante', { c: 'b k' });
    s += C.L(80, 228, anaf ? 'Anti-IgA del receptor (déficit de IgA)' : 'Mastocito del receptor', { c: 'k' });
    s += C.L(412, anaf ? 228 : 228, anaf ? 'Vasodilatación · PA ↓' : 'Urticaria · sin fiebre', { a: 'end', c: 'b k', renk: 'crit' });
    s += C.L(412, 249, anaf ? 'Después: producto lavado / sin IgA' : 'H1 (± H2) + esteroide', { a: 'end', c: 'b k', renk: 'ok' });
    return s;
  }
  function mAlveol(S, C, ph, trali) {
    const cx = 150, cy = 92, rx = 112, ry = 64;
    const pts = []; for (let q = 0; q <= 48; q++) { const a = q / 48 * 2 * Math.PI, k = 1 + 0.035 * Math.sin(6 * a); pts.push([cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)]); }
    let g = P(S, S.d(pts) + 'Z', { dolgu: 'paper', renk: 'basic', w: 2.4 });
    const yw = cy + ry - 8 - 42 * ph, alt = pts.filter((p) => p[1] >= yw);
    if (alt.length > 2) g += P(S, S.d(alt.sort((a, b) => a[0] - b[0])) + 'Z', { dolgu: 'basic-soft', op: 0.95 });
    g += damar(S, 10, 410, 186, 16, { renk: 'crit', op: 0.35, kesikUst: trali });
    const n = trali ? 7 : 12;
    for (let k = 0; k < n; k++) g += rbc(S, 20 + ((ph * (trali ? 0.6 : 1.3) + k / n) % 1) * 380, 186 + (k % 2 ? 6 : -6), 7);
    if (trali) {
      [80, 150, 220].forEach((x, q) => {
        g += lokosit(S, x, 176, 11);
        g += Yab(S, x - 8, 166, -2.2, 'clin', 9) + Yab(S, x + 8, 166, -0.9, 'clin', 9);
        for (let z = 0; z < 2; z++) { const u = (ph * 1.5 + z / 2 + q * 0.2) % 1; g += S.daire(x + (z ? 10 : -10), S.lerp(168, yw + 8, u), 2.6, { dolgu: 'basic', renk: 'basic', w: 0.4 }); }
      });
    } else {
      for (let z = 0; z < 7; z++) { const u = (ph * 1.4 + z / 7) % 1, x = 60 + z * 30; g += S.daire(x, S.lerp(168, yw + 8, u), 2.6, { dolgu: 'basic', renk: 'basic', w: 0.4 }); }
      for (let z = 0; z < 3; z++) g += S.ok([ [90 + z * 60, 175], [90 + z * 60, 160] ], { renk: 'crit', w: 1.6 });
    }
    g += kadran(S, 352, 92, 38, trali ? 0.35 : 0.85, { bant: [0.2, 0.55], renk: trali ? 'ok' : 'crit' });
    let s = C.g(g);
    s += C.L(150, 50, 'Alvéolo', { a: 'middle', c: 'k m' });
    s += C.L(150, 140, 'líquido de edema', { a: 'middle', c: 'k', renk: 'basic' });
    s += C.L(352, 124, 'Presión capilar', { a: 'middle', c: 'k' });
    s += C.L(352, 146, trali ? 'normal' : '↑', { a: 'middle', c: 'b k', renk: trali ? 'ok' : 'crit' });
    s += C.L(12, 228, trali ? 'Anti-HLA del donante → neutrófilo → fuga' : 'Infusión demasiado rápida → edema hidrostático', { c: 'b k', renk: trali ? 'clin' : 'crit' });
    s += C.L(12, 249, trali ? '≤6 h · edema no cardiogénico' : 'Si continúa tras cesar la hemorragia', { c: 'k' });
    return s;
  }
  function mGvhd(S, C, ph) {
    let g = damar(S, 10, 410, 45, 22, { renk: 'crit', op: 0.3 }) + S.cizgi([ [210, 8], [210, 236] ], { renk: 'line', kesik: true, w: 1.4 });
    for (let k = 0; k < 12; k++) {
      const x = 22 + k * 32.5, sol = x < 210, hasar = sol && ph > 0.8;
      g += P(S, `M${x} 176 Q${x} 168 ${x + 8} 168 H${x + 22} Q${x + 30} 168 ${x + 30} 176 V218 Q${x + 30} 226 ${x + 22} 226 H${x + 8} Q${x} 226 ${x} 218 Z`, { dolgu: hasar ? 'crit-soft' : 'ok-soft', renk: hasar ? 'crit' : 'ok', w: 1.4, kesik: hasar });
      g += EL(S, x + 15, 200, 6, 5, { dolgu: hasar ? 'crit' : 'ok', op: 0.6 });
    }
    [60, 120, 175].forEach((x, q) => { const y = S.lerp(45, 154, Math.min(1, ph * 1.2 - q * 0.05)); g += lenfosit(S, x, Math.max(45, y), 11); });
    [260, 320, 380].forEach((x) => { g += lenfosit(S, x, 45, 11, { op: 0.35 }) + P(S, `M${x - 8} 37 l16 16 M${x + 8} 37 l-16 16`, { renk: 'crit', w: 2 }); });
    const tx = 320, ty = 112;
    g += S.daire(tx, ty, 5, { dolgu: 'warn', renk: 'warn' });
    for (let q = 0; q < 3; q++) { const a0 = -Math.PI / 2 + q * 2 * Math.PI / 3 - 0.5, a1 = a0 + 1; g += P(S, `M${f(tx + 8 * Math.cos(a0))} ${f(ty + 8 * Math.sin(a0))} L${f(tx + 22 * Math.cos(a0))} ${f(ty + 22 * Math.sin(a0))} A22 22 0 0 1 ${f(tx + 22 * Math.cos(a1))} ${f(ty + 22 * Math.sin(a1))} L${f(tx + 8 * Math.cos(a1))} ${f(ty + 8 * Math.sin(a1))} A8 8 0 0 0 ${f(tx + 8 * Math.cos(a0))} ${f(ty + 8 * Math.sin(a0))}Z`, { dolgu: 'warn', renk: 'warn', w: 1 }); }
    let s = C.g(g);
    s += C.L(110, 100, 'Sin irradiar', { a: 'middle', c: 'b k' });
    s += C.L(310, 160, 'Irradiado', { a: 'middle', c: 'b k', renk: 'ok' });
    s += C.L(12, 249, 'Linfocito del donante → daño tisular', { c: 'b k', renk: 'crit' });
    s += C.L(412, 249, 'ineficaz', { a: 'end', c: 'b k', renk: 'ok' });
    return s;
  }
  function mPtp(S, C, ph) {
    const x0 = 50, x1 = 400, y0 = 200, y1 = 34, X = (d) => S.lerp(x0, x1, d / 14), Y = (v) => S.lerp(y0, y1, v);
    const v = (d) => d < 5 ? 1 : d < 8 ? 1 - 0.92 * (0.5 - 0.5 * Math.cos(Math.PI * (d - 5) / 3)) : 0.08;
    let g = `<rect x="${f(X(5))}" y="${y1 - 10}" width="${f(X(10) - X(5))}" height="${y0 - y1 + 10}" style="fill:${S.renk('warn-soft')};opacity:.7"/>`;
    g += S.cizgi([ [x0, y1 - 14], [x0, y0], [x1, y0] ], { renk: 'muted', w: 1.6 });
    const pts = []; for (let d = 0; d <= 10; d += 0.25) pts.push([X(d), Y(v(d))]);
    g += S.cizgi(pts, { renk: 'crit', w: 3 });
    const dc = ph * 12;
    if (dc <= 10) g += S.daire(X(dc), Y(v(dc)), 6, { dolgu: 'crit', renk: 'paper', w: 1.5 });
    [0, 1, 2].forEach((q) => { const px = 300 + q * 30, py = 80; g += trombosit(S, px, py, 6, { op: dc > 5 ? 0.4 : 1 }); if (dc > 5) g += Yab(S, px, py - 6, -Math.PI / 2, 'clin', 10); });
    let s = C.g(g);
    [0, 5, 10, 14].forEach((d) => { s += C.L(X(d), y0 + 20, String(d), { a: 'middle', c: 'k m' }); });
    s += C.L(x1, y0 + 44, 'Día', { a: 'end', c: 'k m' });
    s += C.L(x0 + 4, y1 - 18, 'Plaquetas (esquemático)', { c: 'k m' });
    s += C.L(X(7.5), y0 - 8 - 150, 'Días 5–10', { a: 'middle', c: 'b k', renk: 'warn' });
    s += C.L(x0 + 8, 120, ['Aloanticuerpos destruyen', 'plaquetas propias'], { c: 'k' });
    s += C.L(300, 118, 'IgIV · plasmaféresis', { c: 'b k', renk: 'ok' });
    return s;
  }
  function immCiz(S, t, p) {
    const C = S.dar ? KV(S, 10, 8, 0.81) : KV(S, 10, 26, 1), ph = fr(t, 6);
    const m = { febril: () => mFebril(S, C, ph), urtiker: () => mMast(S, C, ph, false), anafilaksi: () => mMast(S, C, ph, true), trali: () => mAlveol(S, C, ph, true), taco: () => mAlveol(S, C, ph, false), gvhd: () => mGvhd(S, C, ph), ptp: () => mPtp(S, C, ph) };
    return m[p.r]() + frekCiz(S, p.r);
  }
  VIZ.kl25c_immun = (el) => SEKIL.sahne(el, {
    baslik: 'Reacciones no hemolíticas y TACO', vb: [640, 300], vbDar: [360, 296], hareket: true, sure: 6,
    secenek: { id: 'r', ad: 'Tipo de reacción', liste: Object.keys(IMM).map((d) => ({ d, ad: IMM[d].ad })) },
    ciz: immCiz,
    metin: (p) => IMM[p.r].metin
  });

  /* ================= 3) Enfeksiyöz riskler: log ölçek, 4 saat, lökosit filtresi ================= */
  const ENF = [
    ['Cultivo de plaquetas (+)', 'Cultivo Plq (+)', 1 / 2000, '1:2000', 'crit'],
    ['Cultivo CH (+)', 'Cultivo CH (+)', 1 / 7000, '1:7000', 'crit'],
    ['Sepsis (plaquetas)', 'Sepsis (Plq)', 1 / 25000, '1:25.000', 'crit'],
    ['Hepatitis B', 'VHB', 1 / 200000, '1:200.000', 'basic'],
    ['Sepsis (CH)', 'Sepsis (CH)', 1 / 250000, '1:250.000', 'crit'],
    ['Hepatitis C', 'VHC', 1 / 1900000, '1:1.900.000', 'basic'],
    ['VIH', 'VIH', 1 / 1900000, '1:1.900.000', 'basic']
  ];
  const ENF_METIN = {
    risk: 'En escala logarítmica, la positividad de los cultivos bacterianos (plaquetas 1:2000, hematíes 1:7000) se observa con una frecuencia 100–1000 veces mayor que la de la transmisión viral; la positividad del cultivo es de 1:2000 en plaquetas y 1:7000 en hematíes; la sepsis, de 1:25.000 en plaquetas y 1:250.000 en hematíes. El riesgo de hepatitis B es de ~1:200.000, y la hepatitis C y el VIH (con cribado obligatorio) de ~1:1.900.000. La contaminación bacteriana es la segunda causa más frecuente de muerte relacionada con la transfusión. [[K7 s. 2273–2274]]',
    bakteri: 'Las bacterias entran en la unidad por una bacteriemia del donante o por una antisepsia cutánea insuficiente en la flebotomía; pueden ser grampositivas (Staphylococcus) o gramnegativas (Yersinia, Citrobacter). Para limitar su crecimiento, los componentes sanguíneos se administran en menos de 4 horas. La sífilis, la brucelosis, la salmonelosis, la yersiniosis y las rickettsiosis se transmiten rara vez. [[K7 s. 2274]]',
    virus: 'El CMV y el VEB se transmiten por los leucocitos de la unidad: el riesgo de transmisión de CMV de un producto leucorreducido equivale al de una unidad CMV negativa. El cribado obligatorio anti-VIH-1/2 ha reducido el riesgo de VIH a ~1:1.900.000. Entre los portadores del VHC, el 20% desarrolla cirrosis y hasta el 5%, carcinoma hepatocelular; el HTLV, el parvovirus, el virus del Nilo Occidental y los parásitos (paludismo, toxoplasmosis, Chagas) se transmiten de forma infrecuente. [[K7 s. 2273–2274]]'
  };
  function enfRisk(S) {
    const dar = S.dar, x0 = dar ? 120 : 190, x1 = dar ? 336 : 610, X = (v) => S.lerp(x0, x1, (-Math.log10(v) - 3) / 4), rh = dar ? 32 : 32, yt = 22;
    let s = '';
    [3, 4, 5, 6, 7].forEach((e, q) => { const x = S.lerp(x0, x1, q / 4); s += S.cizgi([ [x, yt - 6], [x, yt + 7 * rh] ], { renk: 'line', w: 1, kesik: q > 0 }) + S.t(x, yt + 7 * rh + 20, e === 3 ? '1:1000' : `1:10${['', '', '', '', '⁴', '⁵', '⁶', '⁷'][e]}`, { a: 'middle', c: 'k m' }); });
    ENF.forEach(([ad, kisa, v, et, r], k) => {
      const y = yt + 10 + k * rh;
      s += S.cizgi([ [x0, y], [X(v), y] ], { renk: r + '-soft', w: 6 });
      s += S.t(x0 - 8, y + 5, dar ? kisa : ad, { a: 'end', c: dar ? 'k' : '' });
      s += S.daire(X(v), y, 7, { dolgu: r, renk: 'paper', w: 1.5 });
      const sag = X(v) > x1 - 80;
      s += S.t(X(v) + (sag ? -12 : 12), y + 5, et, { a: sag ? 'end' : 'start', c: 'b k', renk: r });
    });
    const ya = yt + 7 * rh + 44;
    s += S.t(x0, ya, '← más común', { c: 'k m' }) + S.t(x1, ya, 'menos frecuente →', { a: 'end', c: 'k m' });
    s += S.t(dar ? 12 : x0 + (x1 - x0) / 2, ya + (dar ? 22 : 0), dar ? '' : '● bacteria   ● virus', { a: 'middle', c: 'k m' });
    return s;
  }
  function bakteri(S, x, y, k, o = {}) {
    if (k % 2) return S.daire(x - 2.5, y, 2.4, { dolgu: 'warn', renk: 'warn', w: 0.4, soluk: o.soluk }) + S.daire(x + 2.5, y, 2.4, { dolgu: 'warn', renk: 'warn', w: 0.4 }) + S.daire(x, y - 4, 2.4, { dolgu: 'warn', renk: 'warn', w: 0.4 });
    return S.cizgi([ [x - 4, y], [x + 4, y + 1.5] ], { renk: 'ok', w: 4 });
  }
  function enfBakteri(S, t) {
    const C = S.dar ? KV(S, 10, 8, 0.567) : KV(S, 20, 14, 1), h = fr(t, 9) * 6;
    let g = '';
    /* deri kesiti: epidermis, dermis, ven */
    g += P(S, 'M10 150 C60 144 110 156 160 150 C190 147 210 152 230 150 V272 H10 Z', { dolgu: 'warn-soft', renk: 'warn', w: 2, op: 0.7 });
    g += P(S, 'M10 150 C60 144 110 156 160 150 C190 147 210 152 230 150 V164 C210 166 190 161 160 164 C110 170 60 158 10 164 Z', { dolgu: 'clin-soft', renk: 'clin', w: 1.2 });
    g += damar(S, 10, 230, 228, 16, { renk: 'crit', op: 0.5 });
    for (let k = 0; k < 4; k++) g += rbc(S, 20 + ((t * 0.05 + k / 4) % 1) * 200, 228, 7);
    for (let k = 0; k < 3; k++) g += bakteri(S, 40 + k * 60 + ((t * 10) % 50), 230 + (k % 2 ? 6 : -6), k);
    for (let k = 0; k < 5; k++) g += bakteri(S, 30 + k * 38, 143 + (k % 2) * 3, k + 1);
    /* iğne ve hortum */
    g += P(S, 'M150 222 L196 118 L203 121 L157 225 Z', { dolgu: 'line', renk: 'muted', w: 1.2 });
    g += S.kutu(192, 96, 22, 26, { r: 4, dolgu: 'paper', renk: 'muted' });
    const hh = [ [203, 96], [203, 70], [270, 70], [270, 40], [300, 40] ];
    g += hortum(S, hh, 'crit') + S.akis(hh, t, { n: 3, r: 2.6, renk: 'crit', hiz: 0.4 });
    /* torba: zamanla üreyen bakteri */
    const bx = 300, by = 20, bw = 100, bh = 150;
    g += torba(S, bx, by, bw, bh, { dolgu: 'crit', seviye: 0.8, op: 0.55 });
    const n = Math.min(40, Math.round(2 * Math.pow(2, h / 1.1)));
    for (let k = 0; k < n; k++) g += bakteri(S, bx + 14 + hs(k) * (bw - 28), by + 46 + hs(k + 50) * (bh - 62), k);
    /* saat: 0–6 sa, 4 sa sınırı */
    const ox = 500, oy = 98, r = 64, a = (hr) => -Math.PI / 2 + hr / 6 * 2 * Math.PI;
    g += S.daire(ox, oy, r, { dolgu: 'paper', renk: 'muted', w: 2 });
    g += P(S, `M${ox} ${oy} L${f(ox + r * Math.cos(a(0)))} ${f(oy + r * Math.sin(a(0)))} ${yay(ox, oy, r, a(0), a(4)).replace(/^M[^A]+/, '')} Z`, { dolgu: 'ok-soft', op: 0.9 });
    g += P(S, `M${ox} ${oy} L${f(ox + r * Math.cos(a(4)))} ${f(oy + r * Math.sin(a(4)))} ${yay(ox, oy, r, a(4), a(6) - 0.001).replace(/^M[^A]+/, '')} Z`, { dolgu: 'crit-soft', op: 0.9 });
    g += S.cizgi([ [ox, oy], [ox + (r - 10) * Math.cos(a(h)), oy + (r - 10) * Math.sin(a(h))] ], { renk: h > 4 ? 'crit' : 'ink', w: 3 }) + S.daire(ox, oy, 4, { dolgu: 'ink', renk: 'ink' });
    let s = C.g(g);
    for (let q = 0; q <= 6; q += 2) s += C.L(ox + (r + 14) * Math.cos(a(q)), oy + (r + 14) * Math.sin(a(q)) + 5, q === 6 ? '' : `${q} sa`, { a: 'middle', c: 'k m' });
    s += C.L(ox, oy + r + 34, h > 4 ? '> 4 h: riesgo de crecimiento' : 'Terminar en < 4 h', { a: 'middle', c: 'b k', renk: h > 4 ? 'crit' : 'ok' });
    if (!S.dar) {
      s += C.L(12, 134, 'Flora cutánea (antisepsia insuficiente)', { c: 'k' });
      s += C.L(12, 272, 'Bacteriemia del donante', { c: 'k' });
      s += C.L(bx + bw / 2, by + bh + 28, 'Unidad', { a: 'middle', c: 'k m' });
    } else {
      s += S.t(12, 190, '● Cocos: Staphylococcus (gram +)', { c: 'k', renk: 'warn' });
      s += S.t(12, 212, '▬ Bacilos: Yersinia, Citrobacter (gram −)', { c: 'k', renk: 'ok' });
      s += S.t(12, 240, 'Origen: flora cutánea · bacteriemia del donante', { c: 'k' });
    }
    if (!S.dar) s += S.t(20, 30, '● Staphylococcus (gram +)', { c: 'k', renk: 'warn' }) + S.t(20, 52, '▬ Yersinia, Citrobacter (gram −)', { c: 'k', renk: 'ok' });
    return s;
  }
  function enfVirus(S, t) {
    const C = S.dar ? KV(S, 10, 8, 0.567) : KV(S, 20, 20, 1);
    let g = torba(S, 10, 20, 90, 140, { dolgu: 'crit', seviye: 0.8, op: 0.6 });
    const h1 = [ [55, 169], [55, 200], [200, 200], [200, 180] ], h2 = [ [280, 180], [280, 200], [580, 200] ];
    g += hortum(S, h1, 'crit') + hortum(S, h2, 'crit');
    /* filtre gövdesi ve ağ */
    g += P(S, 'M196 40 Q196 26 212 26 H268 Q284 26 284 40 V170 Q284 184 268 184 H212 Q196 184 196 170 Z', { dolgu: 'paper', renk: 'basic', w: 2.4 });
    for (let q = 0; q < 9; q++) g += S.cizgi([ [240 - 8 + (q % 2) * 16, 34 + q * 17], [240 + 8 - (q % 2) * 16, 42 + q * 17] ], { renk: 'basic', w: 1.6 });
    g += S.cizgi([ [240, 30], [240, 180] ], { renk: 'basic', w: 1, kesik: true });
    for (let k = 0; k < 5; k++) { const y = 50 + k * 26; g += lokosit(S, 224, y, 10) + S.daire(232, y - 8, 2.8, { dolgu: 'clin', renk: 'clin' }) + S.daire(216, y + 7, 2.8, { dolgu: 'clin', renk: 'clin' }); }
    for (let k = 0; k < 2; k++) { const u = (t * 0.2 + k / 2) % 1; g += lokosit(S, S.lerp(70, 214, u), S.lerp(200, 160, u * u), 10) + S.daire(S.lerp(78, 222, u), S.lerp(192, 152, u * u), 2.8, { dolgu: 'clin', renk: 'clin' }); }
    for (let k = 0; k < 7; k++) { const u = (t * 0.12 + k / 7) % 1; g += rbc(S, S.lerp(120, 580, u), 200, 5.5); }
    for (let k = 0; k < 6; k++) { const u = (t * 0.1 + k / 6 + 0.05) % 1; g += EL(S, S.lerp(110, 580, u), 200 + (k % 2 ? 2 : -2), 2.2, 2.2, { dolgu: 'warn', renk: 'warn', w: 0.6 }); }
    g += S.ok([ [540, 200], [585, 200] ], { renk: 'ink', w: 2 });
    let s = C.g(g);
    s += C.L(240, 16, 'Filtro leucocitario', { a: 'middle', c: 'b k', renk: 'basic' });
    if (!S.dar) {
      s += C.L(300, 70, ['Leucocito + CMV/VEB', '→ retenido en filtro'], { c: 'b k', renk: 'clin' });
      s += C.L(300, 140, ['VHB, VHC, VIH', '→ riesgo: ~1:200.000–1:1.900.000'], { c: 'k', renk: 'warn' });
      s += C.L(585, 230, 'Al paciente', { a: 'end', c: 'k m' });
      s += S.t(20, 290, 'Producto leucorreducido ≈ unidad CMV negativa (riesgo de transmisión equivalente)', { c: 'b k', renk: 'ok' });
    } else {
      s += S.t(12, 170, '● Leucocito + CMV/VEB: queda retenido en el filtro', { c: 'k', renk: 'clin' });
      s += S.t(12, 194, '● VHB, VHC, VIH: vía no leucocitaria', { c: 'k', renk: 'warn' });
      s += S.t(12, 216, '   → riesgo ~1:200.000–1:1.900.000', { c: 'k' });
      s += S.t(12, 246, 'Leucorreducción ≈ unidad CMV negativa', { c: 'b k', renk: 'ok' });
    }
    return s;
  }
  VIZ.kl25c_enfeksiyon = (el) => SEKIL.sahne(el, {
    baslik: 'Riesgos infecciosos de la transfusión', vb: [640, 306], vbDar: [360, 300], hareket: true, sure: 18,
    secenek: { id: 'e', ad: 'Vista', liste: [{ d: 'risk', ad: 'Tasas de transmisión' }, { d: 'bakteri', ad: 'Bacterias y 4 horas' }, { d: 'virus', ad: 'Filtro leucocitario' }] },
    ciz: (S, t, p) => p.e === 'risk' ? enfRisk(S) : p.e === 'bakteri' ? enfBakteri(S, t) : enfVirus(S, t),
    metin: (p) => ENF_METIN[p.e]
  });

  /* ================= 4) Masif transfüzyon: sitrat–Ca, K⁺, ısı ================= */
  const MAS_KLIR = { norm: 1, kc: 0.5, soguk: 0.75 };
  function masifDurum(p) {
    const C = MAS_KLIR[p.kc], r = p.u5 / C;
    return { r, ca: r <= 1 ? 1 : Math.max(0.2, 1 - (r - 1) * 0.55), caRisk: r > 1, kRisk: p.ml > 100, k: p.ml <= 100 ? 0.3 + p.ml / 100 * 0.25 : Math.min(1, 0.6 + (p.ml - 100) / 50 * 0.35), soguk: p.kc === 'soguk', bozuk: p.kc !== 'norm' };
  }
  function karaciger(S, x, y, s, o = {}) {
    const k = (dx, dy) => `${f(x + dx * s)} ${f(y + dy * s)}`;
    return P(S, `M${k(0, 20)} C${k(-6, -30)} ${k(60, -60)} ${k(150, -44)} C${k(184, -38)} ${k(190, -10)} ${k(170, 12)} C${k(140, 44)} ${k(90, 70)} ${k(50, 64)} C${k(24, 60)} ${k(4, 46)} ${k(0, 20)} Z`, { dolgu: o.dolgu || 'clin-soft', renk: o.renk || 'clin', w: 2 })
      + P(S, `M${k(96, -48)} C${k(92, -10)} ${k(88, 20)} ${k(70, 62)}`, { renk: o.renk || 'clin', w: 1.2, op: 0.6 });
  }
  function masifCiz(S, t, p) {
    const d = masifDurum(p), dar = S.dar, C = dar ? KV(S, 8, 6, 0.567) : KV(S, 10, 8, 1);
    let g = '';
    /* torba → ısıtıcı → ven → karaciğer (yerel 600 × 200) */
    g += torba(S, 20, 6, 64, 92, { dolgu: 'crit', seviye: 0.75 });
    const hat = [ [52, 107], [52, 128], [40, 128] ];
    const warm = !d.soguk;
    g += P(S, 'M22 126 Q22 118 30 118 H120 Q128 118 128 126 V182 Q128 190 120 190 H30 Q22 190 22 182 Z', { dolgu: warm ? 'warn-soft' : 'paper', renk: warm ? 'warn' : 'muted', w: 2 });
    const bob = []; for (let q = 0; q <= 40; q++) { const u = q / 40; bob.push([40 + u * 70, 154 + 18 * Math.sin(u * Math.PI * 6)]); }
    g += hortum(S, [ [52, 107], [52, 130], [40, 136], ...bob, [128, 154], [150, 154] ], warm ? 'crit' : 'basic');
    const ven = [ [150, 154], [440, 154] ];
    g += damar(S, 150, 440, 154, 22, { renk: 'crit', op: 0.35 });
    g += karaciger(S, 430, 120, 0.85, { dolgu: d.bozuk ? 'warn-soft' : 'clin-soft', renk: d.bozuk ? 'warn' : 'clin' });
    /* sitrat (♦) Ca²⁺ (●) bağlanma; hız u5 ile artar */
    const nCit = Math.round(2 + p.u5 * 3), bagli = Math.min(8, Math.round(8 * Math.min(1, 0.22 * d.r + (d.caRisk ? 0.35 : 0))));
    for (let k = 0; k < 8; k++) {
      const u = (t * 0.08 + k / 8) % 1, x = S.lerp(160, 430, u), y = 154 + ((k % 3) - 1) * 11;
      g += S.daire(x, y, 3.6, { dolgu: 'accent', renk: 'accent', w: 0.5 });
      if (k < bagli) g += P(S, `M${f(x + 4)} ${f(y - 4)} l4 4 l-4 4 l-4 -4z`, { dolgu: 'warn', renk: 'warn', w: 0.6 });
    }
    for (let k = 0; k < nCit; k++) { const u = (t * 0.1 + k / nCit) % 1; const q = S.boyunca([ [52, 107], [52, 130], [150, 154], [430, 150] ], u); g += P(S, `M${f(q[0])} ${f(q[1] - 4)} l4 4 l-4 4 l-4 -4z`, { dolgu: 'warn', renk: 'warn', w: 0.6 }); }
    /* karaciğer: sitrat → HCO₃⁻ */
    const cikis = d.bozuk ? 2 : 5;
    for (let k = 0; k < cikis; k++) { const u = (t * 0.25 + k / cikis) % 1; g += S.daire(S.lerp(500, 590, u), S.lerp(130, 60, u), 3.2, { dolgu: 'ok', renk: 'ok', w: 0.4 }); }
    if (d.bozuk) for (let k = 0; k < 5; k++) g += P(S, `M${430 + (k % 3) * 9} ${138 + Math.floor(k / 3) * 12} l4 4 l-4 4 l-4 -4z`, { dolgu: 'warn', renk: 'crit', w: 1 });
    /* K⁺ sızıntısı */
    const nK = Math.round(p.ml / 25);
    for (let k = 0; k < nK; k++) { const u = (t * 0.12 + k / nK + 0.05) % 1; g += S.daire(S.lerp(160, 430, u), 154 + (k % 2 ? 16 : -16), 2.4, { dolgu: 'clin', renk: 'clin', w: 0.3 }); }
    let s = C.g(g);
    s += C.L(75, 212, warm ? 'Calentador encendido' : 'Sin calentador', { a: 'middle', c: 'b k', renk: warm ? 'warn' : 'basic' });
    s += C.L(300, 196, dar ? '♦ citrato ● Ca²⁺' : '♦ el citrato se une a ● Ca²⁺ ionizado   · K⁺', { a: 'middle', c: 'k' });
    s += C.L(520, 40, 'HCO₃⁻', { a: 'middle', c: 'b k', renk: 'ok' });
    s += C.L(510, 200, d.bozuk ? 'Aclaramiento ↓' : 'Hígado', { a: 'middle', c: 'b k', renk: d.bozuk ? 'crit' : 'clin' });
    /* göstergeler */
    const gy = dar ? 162 : 252, gx = dar ? [14, 132, 250] : [20, 150, 280], gw = dar ? 96 : 112, gh = 24;
    const bar = (x, ad, u, risk, not) => {
      let q = S.t(x, gy, ad, { c: 'b k' });
      q += S.kutu(x, gy + 8, gw, gh, { r: 6, dolgu: 'paper', renk: 'line' }) + S.kutu(x, gy + 8, Math.max(6, gw * u), gh, { r: 6, dolgu: risk ? 'crit' : 'ok', renk: risk ? 'crit' : 'ok' });
      return q + S.t(x, gy + gh + 28, not, { c: 'k', renk: risk ? 'crit' : 'muted' });
    };
    s += bar(gx[0], 'Ca²⁺ ionizado', d.ca, d.caRisk, d.caRisk ? 'hipocalcemia' : 'adecuado');
    s += bar(gx[1], 'K⁺ sérico', d.k, d.kRisk, d.kRisk ? '>100 mL/min: ↑' : '<4 mEq/unidad');
    s += bar(gx[2], 'Tª corporal', d.soguk ? 0.3 : 0.9, d.soguk, d.soguk ? '≈30 °C' : 'normotermia');
    /* EKG: sinüs ya da VF */
    const ex0 = dar ? 14 : 420, ex1 = dar ? 346 : 626, ey = dar ? 278 : 290, kay = t * 60;
    const ekg = []; for (let x = ex0; x <= ex1; x += 2) {
      const z = x - ex0 + kay; let y;
      if (d.soguk) y = 12 * Math.sin(z * 0.11) * (0.6 + 0.4 * Math.sin(z * 0.023)) + 5 * Math.sin(z * 0.31);
      else { const m = z % 90; y = m > 40 && m < 44 ? -30 + (m - 40) * 0 : m >= 44 && m < 48 ? 10 : m > 60 && m < 74 ? -6 * Math.sin((m - 60) / 14 * Math.PI) : m > 22 && m < 32 ? -4 * Math.sin((m - 22) / 10 * Math.PI) : 0; }
      ekg.push([x, ey + y]);
    }
    s += S.t(ex0, ey - 34, d.soguk ? 'ECG: riesgo de FV (≈30 °C)' : 'ECG: sinusal', { c: 'b k', renk: d.soguk ? 'crit' : 'muted' });
    s += S.cizgi(ekg, { renk: d.soguk ? 'crit' : 'ok', w: 2 });
    return s;
  }
  VIZ.kl25c_masif = (el) => SEKIL.sahne(el, {
    baslik: 'Citrato, potasio y temperatura en la transfusión masiva', vb: [640, 330], vbDar: [360, 310], hareket: true, sure: 60,
    secenek: { id: 'kc', ad: 'Estado del paciente', liste: [{ d: 'norm', ad: 'Hígado normal + calentador' }, { d: 'kc', ad: 'Disfunción hepática' }, { d: 'soguk', ad: 'Sin calentador (hipotermia)' }] },
    param: [
      { id: 'u5', ad: 'Vel. (U/5 min)', min: 0.5, max: 2.5, adim: 0.5, deger: 0.5, birim: 'unidades' },
      { id: 'ml', ad: 'Vel. (mL/min)', min: 25, max: 150, adim: 25, deger: 50, birim: 'mL/min' }
    ],
    ciz: masifCiz,
    metin: (p) => {
      const d = masifDurum(p), u = [];
      if (d.caRisk) u.push(p.kc === 'norm' ? 'como la velocidad supera 1 unidad cada 5 minutos, el citrato se une al calcio ionizado y puede aparecer una hipocalcemia que deprime el corazón' : 'en la hepatopatía o la hipotermia el citrato se elimina con lentitud, por lo que la hipocalcemia puede aparecer incluso a una velocidad menor');
      if (d.kRisk) u.push('a velocidades superiores a 100 mL/min puede aparecer hiperpotasemia, independientemente de el tiempo de almacenamiento de la sangre');
      if (d.soguk) u.push('la sangre sin calentar provoca arritmias ventriculares que evolucionan a fibrilación a temperaturas cercanas a 30 °C, dificulta la reanimación y probablemente enlentece el metabolismo del citrato');
      const tem = 'El hígado normal convierte el citrato y el lactato en bicarbonato (con frecuencia, alcalosis metabólica al restablecerse la perfusión); el K⁺ extracelular por unidad suele ser inferior a 4 mEq. No se administra Ca²⁺ de forma rutinaria sin medirlo; para la trombocitopenia dilucional se recomiendan las pruebas viscoelásticas. [[K7 s. 2275–2276]]';
      return u.length ? `<b>Atención:</b> ${u.join('; ')}. ${tem}` : `A estas velocidades no se superan los umbrales de citrato (>1 unidad/5 min) ni de potasio (>100 mL/min). ${tem}`;
    }
  });

  /* ================= 5) Kan koruma: zaman çizelgesi + mekanizma ================= */
  const KOR_AD = ['Donación autóloga', 'Dirigida', 'HNA', 'Recuperación celular'];
  const KOR_METIN = [
    'La predonación autóloga comienza 4–5 semanas antes de la cirugía; con Hto ≥34% o Hb ≥11 g/dL y un intervalo mínimo de 72 horas entre donaciones para recuperar el volumen plasmático, pueden recogerse al menos 3–4 unidades con hierro y eritropoyetina. Persisten los riesgos de error de registro, contaminación bacteriana, almacenamiento inadecuado y alergia al óxido de etileno. [[K7 s. 2277]]',
    'La donación dirigida (de familiares o amigos con grupo ABO compatible) se realiza al menos 7 días antes de la cirugía para el procesamiento y la prueba de compatibilidad. La mayoría de los bancos de sangre no la recomiendan: en los estudios, las unidades de donantes al azar resultaron igual de seguras o más. [[K7 s. 2278]]',
    'En la hemodilución normovolémica aguda se extraen 1–2 unidades de sangre justo antes de la cirugía y se reponen con cristaloide/coloide, de modo que el Hto desciende a 21–25%; la hemorragia hace perder sangre más diluida. La sangre se conserva hasta 6 horas a temperatura ambiente en una bolsa con CPD (se preserva la función plaquetaria) y después se reinfunde; hoy se emplea poco. [[K7 s. 2277–2278]]',
    'En la recuperación celular, la sangre derramada se aspira con heparina, se recoge en un reservorio, se concentra y se lava en la cubeta de centrifugación y se devuelve como concentrado con Hto de 50–60%. Para que sea eficaz, la pérdida debe superar 1000–1500 mL; la contaminación séptica de la herida y, posiblemente, la neoplasia maligna son contraindicaciones. [[K7 s. 2277]]'
  ];
  function korOrtak(S, ak) {
    const dar = S.dar, x0 = dar ? 22 : 50, wk = dar ? 52 : 82, X = (w) => x0 + (5 - w) * wk, x0p = X(0), xe = dar ? 344 : 620, y = 34;
    let s = S.cizgi([ [x0 - 10, y], [x0p, y] ], { renk: 'muted', w: 3 }) + `<rect x="${f(x0p + 6)}" y="${y - 8}" width="${f(xe - x0p - 6)}" height="16" rx="8" style="fill:${S.renk(ak === 3 ? 'accent-soft' : 'chip')};stroke:${S.renk(ak === 3 ? 'accent' : 'line')}"/>`;
    [5, 4, 3, 2, 1, 0].forEach((w) => { s += S.cizgi([ [X(w), y - 5], [X(w), y + 5] ], { renk: 'muted', w: 1.6 }) + S.t(X(w), y + 24, w ? `−${w}` : '0', { a: 'middle', c: 'k m' }); });
    s += S.t(x0 - 12, y + 24, dar ? '' : 'sem', { a: 'end', c: 'k m' }) + S.t((x0p + xe) / 2 + 3, y + 5, dar ? 'Cx' : 'Cirugía', { a: 'middle', c: 'b k' });
    const im = [ [X(5), X(4)], [X(1), X(1)], [x0p - 8, x0p - 8], [(x0p + xe) / 2, (x0p + xe) / 2] ];
    im.forEach(([a, b], k) => {
      const on = k === ak, c = on ? 'accent' : 'muted';
      if (a !== b) s += S.cizgi([ [a, y - 14], [b, y - 14] ], { renk: c, w: on ? 5 : 3 });
      else s += S.daire(a, y - 14, on ? 6 : 4, { dolgu: c, renk: c });
    });
    s += S.t(X(4.5), y - 22, '4–5 sem', { a: 'middle', c: 'k', renk: ak === 0 ? 'accent' : 'muted' });
    s += S.t(X(1), y - 22, '≥7 días', { a: 'middle', c: 'k', renk: ak === 1 ? 'accent' : 'muted' });
    return s;
  }
  function korOtolog(S, t) {
    const dar = S.dar, x0 = dar ? 22 : 50, wk = dar ? 52 : 82, X = (w) => x0 + (5 - w) * wk, yT = dar ? 90 : 84, yB = dar ? 230 : 236, Y = (h) => S.lerp(yB, yT, (h - 30) / 14);
    const seg = [ [5, 42], [5, 39], [4, 40.5], [4, 37.5], [3, 39], [3, 36], [2, 37.5], [2, 34.6], [0, 37] ];
    const ilerle = fr(t, 8) * 5.4;
    let s = S.cizgi([ [x0, yT - 8], [x0, yB], [X(0), yB] ], { renk: 'muted', w: 1.4 });
    [34, 40].forEach((h) => { s += dar ? S.t(x0 + 4, Y(h) - 5, `${h}%`, { c: 'k m' }) : S.t(x0 - 6, Y(h) + 5, `${h}%`, { a: 'end', c: 'k m' }); });
    s += S.cizgi([ [x0, Y(34)], [X(0), Y(34)] ], { renk: 'crit', kesik: true, w: 1.6 }) + S.t(X(0), Y(34) + 18, dar ? 'Hto ≥34%' : 'Hto ≥34% (o Hb ≥11 g/dL)', { a: 'end', c: 'b k', renk: 'crit' });
    const pts = seg.map(([w, h]) => [X(w), Y(h)]).filter((p) => p[0] <= x0 + ilerle * wk + 0.1);
    s += S.cizgi(pts, { renk: 'basic', w: 3 });
    [5, 4, 3, 2].forEach((w, k) => {
      if (X(w) > x0 + ilerle * wk) return;
      const bx = X(w) - 12, by = yB + 12;
      s += torba(S, bx + (dar ? 4 : 0), by, dar ? 18 : 24, dar ? 28 : 34, { dolgu: 'crit', seviye: 0.8 });
      if (k < 3) s += S.t((X(w) + X(w - 1)) / 2, Y(41.6), '≥72 h', { a: 'middle', c: 'k m' });
    });
    s += S.t(x0 + 4, yT - 14, 'Hto (esquemático)', { c: 'k m' });
    if (!dar) {
      s += S.t(X(0) + 30, yT + 20, ['Hierro + EPO', '→ ≥3–4 unidades'], { c: 'b k', renk: 'ok' });
      s += S.t(X(0) + 30, yT + 80, ['Persisten: mal etiquetado,', 'bacterias, conservación,', 'alergia al óxido de etileno'], { c: 'k', renk: 'warn' });
    } else s += S.t(14, yB + 66, 'Hierro + EPO → ≥3–4 unidades', { c: 'b k', renk: 'ok' });
    return s;
  }
  function korYon(S, t) {
    const dar = S.dar, C = dar ? KV(S, 8, 86, 0.567) : KV(S, 20, 74, 1), u = fr(t, 6);
    let g = '';
    const tx = S.lerp(60, 330, Math.min(1, u * 1.4));
    g += torba(S, tx - 22, 10, 44, 64, { dolgu: 'crit', seviye: 0.8 });
    g += S.ok([ [60, 100], [330, 100] ], { renk: 'muted', w: 1.6, kesik: true });
    [0, 1].forEach((q) => { const x = 200 + q * 30; g += P(S, `M${x} 120 V170 Q${x} 178 ${x + 8} 178 Q${x + 16} 178 ${x + 16} 170 V120`, { dolgu: 'paper', renk: 'muted', w: 1.4 }) + `<rect x="${x + 1.5}" y="148" width="13" height="26" style="fill:${S.renk('crit')};opacity:.8"/>`; });
    /* terazi */
    const fx = 470, fy = 70, tilt = 0.06;
    g += P(S, `M${fx} ${fy} L${fx - 18} ${fy + 120} H${fx + 18} Z`, { dolgu: 'line', renk: 'muted', w: 1.4 });
    const ax = (d) => [fx + d * Math.cos(tilt), fy + d * Math.sin(tilt)];
    const [lx, ly] = ax(-90), [rx, ry] = ax(90);
    g += S.cizgi([ [lx, ly], [rx, ry] ], { renk: 'ink', w: 3 });
    [[lx, ly], [rx, ry]].forEach(([x, y], q) => { g += S.cizgi([ [x, y], [x - 20, y + 40] ], { renk: 'muted', w: 1 }) + S.cizgi([ [x, y], [x + 20, y + 40] ], { renk: 'muted', w: 1 }) + P(S, `M${x - 26} ${y + 40} Q${x} ${y + 54} ${x + 26} ${y + 40} Z`, { dolgu: 'chip', renk: 'muted', w: 1.4 }) + torba(S, x - 11, y + 6, 22, 32, { dolgu: q ? 'ok' : 'warn', seviye: 0.8 }); });
    let s = C.g(g);
    s += C.L(60, 130, ['Compatible ABO', 'familiar/amigo'], { c: 'k' });
    s += C.L(208, 210, 'Procesado + p. de compatibilidad', { a: 'middle', c: 'k' });
    if (!dar) {
      s += C.L(380, 205, 'Dirigida', { a: 'middle', c: 'b k', renk: 'warn' }) + C.L(560, 205, 'Al azar', { a: 'middle', c: 'b k', renk: 'ok' });
      s += C.L(470, 236, 'seguridad: sin diferencia o mejor al azar', { a: 'middle', c: 'k' }) + S.t(20, 330, 'La mayoría de los bancos la desaconsejan.', { c: 'b k', renk: 'crit' });
    } else {
      s += S.t(14, 228, '● Dirigida', { c: 'b k', renk: 'warn' }) + S.t(180, 228, '● Al azar', { c: 'b k', renk: 'ok' });
      s += S.t(14, 252, 'Seguridad: sin diferencia o mejor al azar', { c: 'k' }) + S.t(14, 278, 'La mayoría de los bancos la desaconsejan.', { c: 'b k', renk: 'crit' });
    }
    return s;
  }
  function korAnh(S, t) {
    const dar = S.dar, C = dar ? KV(S, 8, 84, 0.567) : KV(S, 20, 72, 1), tc = fr(t, 12) * 12;
    const fA = Math.min(1, tc / 4), fC = tc > 8 ? Math.min(1, (tc - 8) / 3) : 0, hct = 1 - 0.45 * fA + 0.3 * fC;
    let g = damar(S, 30, 360, 120, 34, { renk: 'crit', op: 0.25 });
    const n = Math.round(14 * hct);
    for (let k = 0; k < n; k++) { const u = (t * 0.06 + hs(k)) % 1; g += rbc(S, S.lerp(40, 350, u), 120 + (hs(k + 9) - 0.5) * 48, 7.5); }
    if (fA < 1) for (let k = 0; k < 4; k++) { const u = (t * 0.25 + k / 4) % 1; g += S.daire(S.lerp(30, 120, u), S.lerp(30, 104, u), 3, { dolgu: 'basic', renk: 'basic', w: 0.4 }); }
    g += torba(S, 0, 0, 40, 56, { dolgu: 'basic-soft', seviye: 0.9 - 0.5 * fA });
    [0, 1].forEach((q) => {
      const bx = 410 + q * 64, sev = tc < 8 ? 0.1 + 0.75 * fA : 0.85 * (1 - fC);
      g += torba(S, bx, 10, 46, 70, { dolgu: 'crit', seviye: sev });
      const h = [ [bx + 23, 89], [bx + 23, 120], [360, 120] ];
      g += hortum(S, h, 'crit');
      if (tc < 4 || tc > 8) g += S.akis(tc < 4 ? h.slice().reverse() : h, t, { n: 3, r: 2.6, renk: 'crit', hiz: 0.5 });
    });
    if (tc > 4 && tc < 8) for (let k = 0; k < 4; k++) { const u = ((t * 0.6) + k / 4) % 1; g += P(S, `M${f(200 + k * 20)} ${f(158 + u * 60)} q5 8 0 11 q-5 -3 0 -11z`, { dolgu: 'crit-soft', renk: 'crit', w: 1 }); }
    g += kadran(S, 540, 210, 46, 0.25 + 0.5 * hct, { bant: [0.3, 0.42], bantRenk: 'ok', renk: 'accent' });
    let s = C.g(g);
    s += C.L(0, 80, 'Cristaloide/coloide', { c: 'k', renk: 'basic' });
    s += C.L(474, 146, '1–2 unidades · CPD · temperatura ambiente · ≤6 h', { a: 'middle', c: 'k' });
    s += C.L(540, 238, 'Hto 21–25%', { a: 'middle', c: 'b k', renk: 'ok' });
    s += C.L(200, 250, tc < 4 ? '1) Extraer sangre + reponer volumen' : tc < 8 ? '2) Hemorragia: pérdida de sangre diluida' : '3) Después, reinfundir (se preserva la función plaquetaria)', { a: 'middle', c: 'b k', renk: 'accent' });
    return s;
  }
  function korKurtar(S, t) {
    const dar = S.dar, C = dar ? KV(S, 8, 82, 0.567) : KV(S, 20, 66, 0.9);
    let g = '';
    /* cerrahi alan (kan göleti) */
    g += P(S, 'M10 230 Q30 206 70 212 Q104 200 120 222 Q128 242 92 248 Q50 256 22 248 Q4 242 10 230 Z', { dolgu: 'crit-soft', renk: 'crit', w: 1.6 });
    const asp = [ [70, 222], [70, 120], [150, 120], [150, 100] ];
    g += S.cizgi([ [70, 222], [76, 200] ], { renk: 'muted', w: 6 }) + hortum(S, asp, 'crit') + S.akis(asp, t, { n: 4, r: 2.6, renk: 'crit', hiz: 0.4 });
    /* heparin torbası */
    g += torba(S, 20, 10, 34, 50, { dolgu: 'basic-soft', seviye: 0.8 });
    const hep = [ [37, 69], [37, 150], [70, 150] ];
    g += hortum(S, hep, 'basic-soft') + S.akis(hep, t, { n: 2, r: 2.4, renk: 'basic', hiz: 0.4 });
    /* rezervuar */
    g += P(S, 'M126 30 H176 V140 Q176 156 151 156 Q126 156 126 140 Z', { dolgu: 'paper', renk: 'muted', w: 2 }) + `<rect x="128" y="96" width="46" height="44" style="fill:${S.renk('crit')};opacity:.55"/>`;
    for (let q = 0; q < 4; q++) g += S.cizgi([ [132, 50 + q * 10], [170, 50 + q * 10] ], { renk: 'muted', w: 1, kesik: true });
    /* pompa ve santrifüj kabı */
    const p1 = [ [151, 156], [151, 190], [220, 190] ];
    g += hortum(S, p1, 'crit') + S.akis(p1, t, { n: 3, r: 2.4, renk: 'crit', hiz: 0.5 });
    g += S.daire(236, 190, 16, { dolgu: 'chip', renk: 'muted', w: 2 }) + S.cizgi([ [236 + 12 * Math.cos(t * 4), 190 + 12 * Math.sin(t * 4)], [236 - 12 * Math.cos(t * 4), 190 - 12 * Math.sin(t * 4)] ], { renk: 'ink', w: 2 });
    const kx = 330, ky = 170;
    g += hortum(S, [ [252, 190], [kx - 30, 190] ], 'crit');
    g += P(S, `M${kx - 34} ${ky - 50} Q${kx - 40} ${ky + 30} ${kx} ${ky + 46} Q${kx + 40} ${ky + 30} ${kx + 34} ${ky - 50} Z`, { dolgu: 'paper', renk: 'basic', w: 2.4 });
    g += P(S, `M${kx - 32} ${ky - 10} Q${kx - 30} ${ky + 30} ${kx} ${ky + 42} Q${kx + 30} ${ky + 30} ${kx + 32} ${ky - 10} Z`, { dolgu: 'crit', op: 0.85 });
    g += EL(S, kx, ky - 50, 34, 7, { dolgu: 'chip', renk: 'basic', w: 2 });
    for (let q = 0; q < 3; q++) { const a = t * 5 + q * 2.1; g += EL(S, kx + 22 * Math.cos(a), ky - 50 + 5 * Math.sin(a), 3, 2, { dolgu: 'ink' }); }
    /* yıkama sıvısı, atık, geri verme torbası */
    g += torba(S, 300, 0, 40, 52, { dolgu: 'basic-soft', seviye: 0.7 });
    const yk = [ [320, 61], [320, 114] ];
    g += hortum(S, yk, 'basic-soft') + S.akis(yk, t, { n: 2, r: 2.4, renk: 'basic', hiz: 0.5 });
    const at = [ [kx + 34, ky - 40], [420, ky - 40], [420, 150] ];
    g += hortum(S, at, 'warn') + S.akis(at, t, { n: 3, r: 2.4, renk: 'warn', hiz: 0.4 });
    g += torba(S, 398, 150, 44, 56, { dolgu: 'warn', seviye: 0.5, op: 0.6 });
    const gv = [ [kx + 10, ky + 44], [kx + 10, 252], [500, 252], [500, 130] ];
    g += hortum(S, gv, 'crit') + S.akis(gv, t, { n: 3, r: 2.6, renk: 'crit', hiz: 0.35 });
    g += torba(S, 474, 40, 52, 82, { dolgu: 'crit', seviye: 0.75, op: 1 });
    g += S.ok([ [530, 70], [585, 70] ], { renk: 'crit', w: 2.4 });
    let s = C.g(g);
    s += C.L(10, 274, 'Campo quirúrgico', { c: 'k m' });
    if (!dar) s += C.L(58, 30, 'Heparina', { c: 'k', renk: 'basic' });
    s += C.L(151, 22, 'Reservorio', { a: 'middle', c: 'k' });
    s += C.L(kx - 16, 238, 'Centrífuga', { a: 'end', c: 'k' });
    s += C.L(346, 26, 'Lavado', { c: 'k', renk: 'basic' });
    s += C.L(420, 236, 'Desecho', { a: 'middle', c: 'k', renk: 'warn' });
    s += C.L(500, 30, 'Hto 50–60%', { a: 'middle', c: 'b k', renk: 'crit' });
    if (!dar) {
      s += S.t(620, 214, 'Eficaz: pérdida', { a: 'end', c: 'b k', renk: 'ok' }) + S.t(620, 234, '>1000–1500 mL', { a: 'end', c: 'b k', renk: 'ok' });
      s += S.t(620, 300, 'Contraindicada: contaminación séptica', { a: 'end', c: 'b k', renk: 'crit' });
      s += S.t(620, 322, '(posiblemente, cáncer)', { a: 'end', c: 'k', renk: 'crit' });
    } else {
      s += S.t(14, 262, 'Eficaz: pérdida >1000–1500 mL', { c: 'b k', renk: 'ok' });
      s += S.t(14, 286, 'Contraindicada: herida séptica, ± neoplasia maligna', { c: 'b k', renk: 'crit' });
    }
    return s;
  }
  VIZ.kl25c_koruma = (el) => SEKIL.adim(el, {
    baslik: 'Métodos quirúrgicos de ahorro de sangre', vb: [640, 340], vbDar: [360, 300], oto: false, hareket: true,
    ortak: korOrtak,
    adimlar: KOR_AD.map((ad, i) => ({ ad, metin: KOR_METIN[i], ciz: (S, t) => [korOtolog, korYon, korAnh, korKurtar][i](S, t) }))
  });

  /* ================= 6) Orak hücre, krizler, perioperatif değişim, G6PD ================= */
  const hill = (po2) => Math.pow(po2, 2.7) / (Math.pow(po2, 2.7) + Math.pow(31, 2.7));
  const orakOran = (po2) => { const dx = 1 - hill(po2); return { ss: S0(dx, 0.08, 0.55), as: S0(dx, 0.72, 0.2) * 0.6 }; };
  const S0 = (v, a, w) => Math.max(0, Math.min(1, (v - a) / w));
  function kapiller(S, x0, x1, y, hh, t, oran, tohum) {
    const tikali = oran > 0.6, n = 10;
    let s = P(S, `M${x0} ${y - hh} H${x1 - 40} Q${x1 - 10} ${y - hh} ${x1} ${y - hh * 0.45} M${x0} ${y + hh} H${x1 - 40} Q${x1 - 10} ${y + hh} ${x1} ${y + hh * 0.45}`, { renk: 'crit', w: 3 });
    s += `<rect x="${x0}" y="${y - hh}" width="${x1 - 40 - x0}" height="${2 * hh}" style="fill:${S.renk('crit-soft')};opacity:.35"/>`;
    if (tikali) s += P(S, `M${x1 + 4} ${y - hh * 1.6} h60 v${hh * 3.2} h-60 z`, { dolgu: 'crit-soft', op: 0.25 + 0.4 * oran });
    for (let k = 0; k < n; k++) {
      const orak = hs(k + tohum) < oran;
      let x;
      if (tikali) x = orak ? x1 - 14 - k * 9 : x0 + 20 + k * 26;
      else x = S.lerp(x0 + 10, x1 - 12, (t * 0.08 * (1 - 0.6 * oran) + k / n) % 1);
      const yy = y + (tikali && orak ? (k % 3 - 1) * hh * 0.4 : (k % 2 ? 1 : -1) * hh * 0.3);
      s += orak ? orakH(S, x, yy, hh * 0.42, (hs(k) - 0.5) * 70) : rbc(S, x, yy, hh * 0.38);
    }
    return s;
  }
  function orakDongu(el) {
    return SEKIL.sahne(el, {
      baslik: 'Polimerización de la HbS y oclusión capilar', vb: [640, 300], vbDar: [360, 470], hareket: true, sure: 60,
      param: [{ id: 'po2', ad: 'PO₂ capilar', min: 15, max: 100, adim: 5, deger: 90, birim: 'mmHg' }],
      ciz: (S, t, p) => {
        const dar = S.dar, o = orakOran(p.po2), x0 = dar ? 70 : 100, x1 = dar ? 290 : 400;
        let s = '';
        [[o.ss, 'HbSS', dar ? 46 : 60, 3], [o.as, 'HbAS', dar ? 130 : 160, 21]].forEach(([r, ad, y, tohum]) => {
          s += kapiller(S, x0, x1, y, dar ? 22 : 24, t, r, tohum);
          s += S.t(x0 - 10, y + 5, ad, { a: 'end', c: 'b k' });
          s += S.t(x0, y + (dar ? 40 : 44), r > 0.6 ? 'oclusión → estasis → hipoxia → más falciformación' : r > 0.05 ? `células falciformes ≈ ${Math.round(r * 100)}%` : 'flujo normal', { c: 'k', renk: r > 0.6 ? 'crit' : r > 0.05 ? 'warn' : 'ok' });
        });
        /* HbS oksijen ayrışma eğrisi (P50 = 31 mmHg) */
        const gx0 = dar ? 70 : 470, gx1 = dar ? 330 : 620, gy0 = dar ? 360 : 200, gy1 = dar ? 230 : 50, X = (v) => S.lerp(gx0, gx1, v / 100), Y = (v) => S.lerp(gy0, gy1, v);
        s += S.cizgi([ [gx0, gy1], [gx0, gy0], [gx1, gy0] ], { renk: 'muted', w: 1.4 });
        const pts = []; for (let v = 1; v <= 100; v += 1) pts.push([X(v), Y(hill(v))]);
        s += S.cizgi(pts, { renk: 'crit', w: 2.6 });
        s += S.cizgi([ [X(31), gy0], [X(31), Y(0.5)], [gx0, Y(0.5)] ], { renk: 'muted', kesik: true, w: 1.2 }) + S.t(X(31) + 5, gy0 - 8, 'P50 = 31', { c: 'k' });
        s += S.daire(X(p.po2), Y(hill(p.po2)), 6, { dolgu: 'accent', renk: 'paper', w: 1.5 });
        s += S.t(gx0, gy1 - 10, 'Saturación de HbS', { c: 'k m' }) + S.t(gx1, gy0 + 42, 'PO₂ (mmHg)', { a: 'end', c: 'k m' });
        [0, 50, 100].forEach((v) => { s += S.t(X(v), gy0 + 22, v ? String(v) : '', { a: 'middle', c: 'k m' }); });
        const ty = dar ? 428 : 270;
        s += S.t(dar ? 12 : 20, ty, dar ? ['Desencadenantes: hipoxemia · acidosis · deshidratación', '↑2,3-DPG · ↑temperatura · hipotermia'] : 'Desencadenantes: hipoxemia · acidosis · deshidratación · hipertonicidad intracelular · ↑2,3-DPG · ↑temperatura · hipotermia', { c: 'k' });
        return s;
      },
      metin: (p) => {
        const o = orakOran(p.po2);
        return `A una PO₂ de ${p.po2} mmHg, la saturación de HbS es de ~${Math.round(hill(p.po2) * 100)}%. La HbS que pierde su oxígeno (β6 ácido glutámico → valina; P50 = 31 mmHg) polimeriza, el hematíe se vuelve rígido y adherente; la viscosidad aumenta, y la estasis y la hipoxia provocan más falciformación. ${o.as > 0 ? 'En el portador (HbAS: 55–60% de HbA, 35–40% de HbS), la falciformación solo comienza con una hipoxemia tan grave y un flujo bajo, sobre todo en la médula renal.' : 'El portador (HbAS) no presenta falciformación a este nivel; solo se ve afectado por una hipoxemia extrema o un flujo bajo (sobre todo en la médula renal).'} La curva y los porcentajes de falciformación son esquemáticos. [[K7 s. 2278–2279]]`;
      }
    });
  }
  function orakKriz(el) {
    const KM = {
      vo: 'Crisis vasooclusiva: microinfarto o macroinfarto según el vaso afectado; la mayoría de las crisis dolorosas se deben a microinfartos (dolor abdominal agudo, torácico, dorsal, articular). La trombosis de un vaso grande causa infarto de bazo, cerebro, pulmón, hígado, riñón y, rara vez, de miocardio. [[K7 s. 2280]]',
      ap: 'Crisis aplásica: la producción de hematíes en la médula ósea se agota o se suprime y rápidamente aparece una anemia grave (Hb 2–3 g/dL); la infección y el déficit de folato son importantes, y en algunos pacientes se acompaña de leucopenia. [[K7 s. 2280]]',
      sp: 'Crisis de secuestro esplénico: en lactantes y niños pequeños, la obstrucción parcial o total del drenaje venoso del bazo hace que la sangre se acumule bruscamente en él; aparece una hipotensión con riesgo vital. En la adolescencia, los infartos repetidos producen atrofia del bazo y asplenia funcional. [[K7 s. 2280]]'
    };
    return SEKIL.sahne(el, {
      baslik: 'Tres crisis agudas en la drepanocitosis', vb: [640, 290], vbDar: [360, 300], hareket: true, sure: 8,
      secenek: { id: 'k', ad: 'Crisis', liste: [{ d: 'vo', ad: 'Vasooclusiva' }, { d: 'ap', ad: 'Aplásica' }, { d: 'sp', ad: 'Secuestro esplénico' }] },
      ciz: (S, t, p) => {
        const dar = S.dar, C = dar ? KV(S, 10, 8, 0.567) : KV(S, 20, 10, 1), ph = Math.min(1, t / 6);
        let g = '', s = '';
        if (p.k === 'vo') {
          const dallar = [ [ [20, 120], [200, 120] ], [ [200, 120], [320, 50], [420, 40] ], [ [200, 120], [330, 120], [420, 120] ], [ [200, 120], [320, 190], [420, 200] ] ];
          g += P(S, 'M430 10 H590 V230 H430 Z', { dolgu: 'ok-soft', op: 0.5 });
          g += P(S, 'M430 82 L590 70 V170 L430 160 Z', { dolgu: 'crit-soft', op: 0.2 + 0.7 * ph });
          dallar.forEach((d, q) => { const w = q === 0 ? 26 : 16; g += S.cizgi(d, { renk: 'crit', w: w + 4 }) + S.cizgi(d, { renk: 'crit-soft', w }); if (q !== 2 || ph < 0.3) g += S.akis(d, t, { n: 4, r: 4, renk: 'crit', hiz: 0.4 }); });
          for (let k = 0; k < 6; k++) g += orakH(S, 340 - k * 10 * ph, 120 + (k % 3 - 1) * 4, 6, k * 25);
          s += C.g(g) + C.L(510, 125, 'infarto', { a: 'middle', c: 'b k', renk: 'crit' }) + C.L(300, 178, 'tapón falciforme', { a: 'middle', c: 'k' });
          s += S.t(dar ? 12 : 20, dar ? 176 : 270, dar ? ['Dolor: abdomen, tórax, espalda, articulaciones', 'Vaso grande: ictus, pulmón, riñón…'] : 'Dolor: abdomen, tórax, espalda, articulaciones · trombosis de vaso grande: bazo, cerebro, pulmón, hígado, riñón', { c: 'k' });
        } else if (p.k === 'ap') {
          g += P(S, 'M30 60 Q20 30 50 30 Q70 30 80 48 H300 Q310 30 330 30 Q360 30 350 60 V160 Q360 190 330 190 Q310 190 300 172 H80 Q70 190 50 190 Q20 190 30 160 Z', { dolgu: 'warn-soft', renk: 'warn', w: 2.4 });
          g += P(S, 'M70 74 Q190 66 310 74 V146 Q190 154 70 146 Z', { dolgu: ph > 0.4 ? 'chip' : 'crit-soft', renk: 'warn', w: 1.2 });
          for (let q = 0; q < 16; q++) { const ex = q < 8 ? 34 + hs(q) * 30 : 316 + hs(q) * 30; g += S.daire(ex, 70 + hs(q + 3) * 80, 4, { dolgu: 'none', renk: 'warn', w: 1.2 }); }
          const ven = [ [190, 150], [190, 214], [420, 214], [420, 120] ];
          g += S.cizgi(ven, { renk: 'basic', w: 14 }) + S.cizgi(ven, { renk: 'basic-soft', w: 10 });
          const n = Math.round(8 * (1 - ph));
          for (let k = 0; k < n; k++) g += rbc(S, ...S.boyunca(ven, (t * 0.25 + k / 8) % 1), 5);
          const hb = S.lerp(0.75, 0.2, ph);
          g += S.kutu(470, 20, 40, 200, { r: 8, dolgu: 'paper', renk: 'line' }) + `<rect x="472" y="${f(218 - 196 * hb)}" width="36" height="${f(196 * hb)}" rx="6" style="fill:${S.renk(hb < 0.3 ? 'crit' : 'warn')}"/>`;
          g += `<rect x="466" y="${f(218 - 196 * 0.25)}" width="48" height="${f(196 * 0.08)}" style="fill:none;stroke:${S.renk('crit')};stroke-width:2;stroke-dasharray:4 3"/>`;
          s += C.g(g) + C.L(190, 115, ph > 0.4 ? 'cesa la producción medular' : 'médula ósea', { a: 'middle', c: 'b k', renk: ph > 0.4 ? 'crit' : 'ink' }) + C.L(525, 172, 'Hb 2–3 g/dL', { c: 'b k', renk: 'crit' }) + C.L(490, 246, 'Hb', { a: 'middle', c: 'k m' });
          s += S.t(dar ? 12 : 20, dar ? 176 : 270, dar ? ['Desencadenante: infección, déficit de folato', 'A veces con leucopenia'] : 'Desencadenante: infección, déficit de folato · a veces se acompaña de leucopenia', { c: 'k' });
        } else {
          const sc = 1 + 0.45 * ph, cx = 200, cy = 120;
          const k = (dx, dy) => `${f(cx + dx * sc)} ${f(cy + dy * sc)}`;
          g += P(S, `M${k(-60, -50)} C${k(-20, -90)} ${k(80, -70)} ${k(90, -10)} C${k(96, 40)} ${k(40, 80)} ${k(-30, 70)} C${k(-10, 40)} ${k(-10, 10)} ${k(-40, -10)} C${k(-60, -20)} ${k(-80, -30)} ${k(-60, -50)} Z`, { dolgu: 'crit-soft', renk: 'crit', w: 2.4 });
          for (let q = 0; q < Math.round(6 + 18 * ph); q++) g += rbc(S, cx + (hs(q) - 0.4) * 110 * sc, cy + (hs(q + 7) - 0.5) * 90 * sc, 5);
          const hv = [ [cx - 30, cy + 10], [cx - 120, cy + 60], [20, cy + 60] ];
          g += S.cizgi(hv, { renk: 'basic', w: 14 }) + S.cizgi(hv, { renk: 'basic-soft', w: 10 });
          for (let q = 0; q < 4; q++) g += orakH(S, cx - 60 - q * 8, cy + 30 + q * 4, 5, 30);
          g += kadran(S, 500, 130, 60, 0.7 - 0.55 * ph, { bant: [0.45, 0.85], renk: ph > 0.5 ? 'crit' : 'ink' });
          s += C.g(g) + C.L(200, 18, 'crece el bazo, se acumula sangre', { a: 'middle', c: 'b k', renk: 'crit' }) + C.L(70, 210, 'drenaje venoso obstruido', { c: 'k', renk: 'basic' }) + C.L(500, 160, 'KB', { a: 'middle', c: 'b k' });
          s += S.t(dar ? 12 : 20, dar ? 176 : 270, dar ? ['Lactante y niño pequeño', '→ hipotensión con riesgo vital'] : 'En lactantes y niños pequeños, acumulación brusca → hipotensión con riesgo vital', { c: 'k' });
        }
        return s;
      },
      metin: (p) => KM[p.k]
    });
  }
  function orakPeriop(el) {
    return SEKIL.sahne(el, {
      baslik: 'Intercambio parcial de sangre antes de una cirugía mayor', vb: [640, 280], vbDar: [360, 330],
      param: [{ id: 'ex', ad: 'Recambio (fracción HbA)', min: 0, max: 60, adim: 5, deger: 0, birim: '%' }],
      ciz: (S, t, p) => {
        const dar = S.dar, x0 = dar ? 14 : 150, x1 = dar ? 346 : 610, X = (v) => S.lerp(x0, x1, v / 100);
        let s = '';
        const y1 = dar ? 40 : 30, a = p.ex, fF = (100 - a) * 0.1, sS = 100 - a - fF;
        s += S.t(dar ? x0 : 20, dar ? y1 - 10 : y1 + 22, 'Composición Hb', { c: 'b k' });
        const yb = dar ? y1 : y1;
        s += S.kutu(X(0), yb, X(a) - X(0) || 0.1, 34, { r: 0, dolgu: 'ok', renk: 'ok' }) + S.kutu(X(a), yb, X(a + sS) - X(a), 34, { r: 0, dolgu: 'crit', renk: 'crit' }) + S.kutu(X(a + sS), yb, X(100) - X(a + sS), 34, { r: 0, dolgu: 'basic', renk: 'basic' });
        s += `<rect x="${f(X(40))}" y="${yb - 8}" width="${f(X(50) - X(40))}" height="50" style="fill:none;stroke:${S.renk('ink')};stroke-width:2;stroke-dasharray:4 3"/>`;
        s += S.t(X(45), yb + 60, 'meta 40–50% de HbA', { a: 'middle', c: 'b k' });
        if (a > 8) s += S.t(X(a / 2), yb + 23, 'HbA', { a: 'middle', c: 'b k', renk: 'paper' });
        s += S.t(X(a + sS / 2), yb + 23, 'HbS', { a: 'middle', c: 'b k', renk: 'paper' });
        s += S.t(X(100) - 4, yb - 6, 'HbF', { a: 'end', c: 'k', renk: 'basic' });
        /* Hct ölçeği */
        const y2 = dar ? 150 : 130, H = (v) => S.lerp(x0, x1, v / 50), hct = 24 + a * 0.25;
        s += S.t(dar ? x0 : 20, dar ? y2 - 10 : y2 + 18, 'Hematocrito', { c: 'b k' });
        s += S.kutu(H(0), y2, H(50) - H(0), 22, { r: 11, dolgu: 'paper', renk: 'line' });
        s += `<rect x="${f(H(18))}" y="${y2}" width="${f(H(30) - H(18))}" height="22" style="fill:${S.renk('warn-soft')}"/><rect x="${f(H(35))}" y="${y2}" width="${f(H(40) - H(35))}" height="22" style="fill:${S.renk('ok-soft')};stroke:${S.renk('ok')}"/>`;
        s += S.daire(H(hct), y2 + 11, 8, { dolgu: 'accent', renk: 'paper', w: 2 });
        s += S.t(H(24), y2 + 44, 'HbSS 18–30%', { a: 'middle', c: 'k', renk: 'warn' }) + S.t(H(37.5), y2 + 44, '35–40%', { a: 'middle', c: 'b k', renk: 'ok' });
        [0, 25, 50].forEach((v) => { s += S.t(H(v), y2 - 6, `${v}%`, { a: 'middle', c: 'k m' }); });
        /* perioperatif şerit */
        const y3 = dar ? 248 : 222, w3 = (x1 - x0) / 3;
        ['Preop.', 'Intraop.', 'Postop.'].forEach((ad, q) => {
          s += S.kutu(x0 + q * w3 + 2, y3, w3 - 4, 26, { r: 13, dolgu: q === 2 ? 'crit-soft' : 'chip', renk: q === 2 ? 'crit' : 'line', yazi: ad, yc: 'b k' });
        });
        s += S.t(x0 + 2.5 * w3, y3 + 50, dar ? 'aquí, la mayoría de muertes' : 'la mayoría de las muertes perioperatorias', { a: 'middle', c: 'b k', renk: 'crit' });
        s += S.t(x0 + 1.5 * w3, y3 + 50, dar ? 'FiO₂ >50%' : 'FiO₂ >50% · líquidos · temperatura', { a: 'middle', c: 'k' });
        if (!dar) s += S.t(x0 + 0.5 * w3, y3 + 50, 'hidratación · infección', { a: 'middle', c: 'k' });
        return s;
      },
      metin: (p) => `Fracción de HbA: ${p.ex}%${p.ex >= 40 && p.ex <= 50 ? ' (hedefte)' : ''}. El intercambio parcial antes de una cirugía mayor reduce la viscosidad de la sangre y aumenta el transporte de O₂: por lo general se persigue un Hto de 35–40% y 40–50% de HbA. Durante la cirugía se evitan la hipotermia, la hipertermia, la acidosis y la hipoxemia leve, la hipotensión o la hipovolemia; se administran FiO₂ >50% y una hidratación relativamente abundante. La mayoría de las muertes son postoperatorias: O₂ adicional, control del dolor, fisioterapia y movilización precoz. La barra y el indicador de Hto son esquemáticos. [[K7 s. 2282–2283]]`
    });
  }
  function orakG6pd(el) {
    return SEKIL.sahne(el, {
      baslik: 'G6PD: protección de la Hb mediante NADPH y glutatión', vb: [640, 300], vbDar: [360, 470], hareket: true, sure: 60,
      param: [
        { id: 'akt', ad: 'Actividad de G6PD', min: 5, max: 100, adim: 5, deger: 100, birim: '%' },
        { id: 'oks', ad: 'Carga oxidante (infección, fármaco, habas)', min: 0, max: 100, adim: 10, deger: 30, birim: '%' }
      ],
      ciz: (S, t, p) => {
        const dar = S.dar, acik = Math.max(0, Math.min(1, (p.oks - p.akt * 0.9) / 50)), hiz = 0.15 + 0.85 * p.akt / 100;
        const C = dar ? [ [120, 70], [120, 175], [120, 280] ] : [ [100, 120], [250, 120], [400, 120] ], r = dar ? 38 : 46;
        let s = '';
        const ADL = [ ['Glucosa-6-P', '6-fosfogluconato'], ['NADP⁺', 'NADPH'], ['GSSG', '2 GSH'] ];
        C.forEach(([x, y], q) => {
          const rk = q === 0 && p.akt < 50 ? 'crit' : 'basic', ters = q % 2 === 1;
          s += S.daire(x, y, r, { dolgu: 'none', renk: rk + '-soft', w: 8 });
          for (let z = 0; z < 3; z++) { const a = (ters ? -1 : 1) * t * hiz * 1.6 + z * 2.1; s += S.daire(x + r * Math.cos(a), y + r * Math.sin(a), 4, { dolgu: rk, renk: 'paper', w: 1 }); }
          if (dar) { s += S.t(x + r + 12, y - 8, ADL[q][0], { c: 'k' }) + S.t(x + r + 12, y + 14, '→ ' + ADL[q][1], { c: 'k' }); }
          else { s += S.t(x, y - r - 12, ADL[q][0], { a: 'middle', c: 'k' }) + S.t(x, y + r + 24, ADL[q][1], { a: 'middle', c: 'k' }); }
        });
        s += S.t(C[0][0], C[0][1] + 5, 'G6PD', { a: 'middle', c: 'b', renk: p.akt < 50 ? 'crit' : 'ink' });
        s += S.t(C[2][0], C[2][1] + 5, 'GSH', { a: 'middle', c: 'b k' });
        /* eritrosit */
        const ex = dar ? 120 : 548, ey = dar ? 402 : 120, er = dar ? 46 : 58;
        const ok = dar ? [ [C[2][0], C[2][1] + r + 6], [ex, ey - er - 6] ] : [ [C[2][0] + r + 6, C[2][1]], [ex - er - 6, ey] ];
        s += S.ok(ok, { renk: 'ok', w: 2.4 });
        s += S.t(dar ? 200 : (C[2][0] + ex) / 2 + 6, dar ? 338 : ey - 14, 'El GSH neutraliza el oxidante', { a: dar ? 'start' : 'middle', c: 'k' });
        if (acik > 0.75) {
          s += P(S, yay(ex, ey, er, 0.4, 2.7), { renk: 'crit', w: 2, kesik: true }) + P(S, yay(ex, ey, er, 3.4, 5.9), { renk: 'crit', w: 2, kesik: true });
          for (let q = 0; q < 8; q++) { const a = q * 0.8 + t; s += S.daire(ex + Math.cos(a) * er * 1.2, ey + Math.sin(a) * er * 1.1, 3, { dolgu: 'crit', renk: 'crit' }); }
        } else s += rbc(S, ex, ey, er);
        const nh = Math.round(acik * 7);
        for (let q = 0; q < nh; q++) { const a = q * 0.9 + 0.3; s += S.daire(ex + Math.cos(a) * er * 0.72, ey + Math.sin(a) * er * 0.66, 5, { dolgu: 'ink', renk: 'ink' }); }
        s += S.t(ex + (dar ? er + 12 : 0), ey + (dar ? 5 : er + 26), acik > 0.75 ? 'Hemólisis' : nh ? 'Cuerpos de Heinz' : '–SH de Hb protegidos', dar ? { c: 'b k', renk: acik > 0.3 ? 'crit' : 'ok' } : { a: 'middle', c: 'b k', renk: acik > 0.3 ? 'crit' : 'ok' });
        return s;
      },
      metin: (p) => `En la vía de las hexosas monofosfato, la G6PD convierte el NADP⁺ en NADPH; el NADPH mantiene reducido el glutatión y el GSH protege los grupos sulfhidrilo de la hemoglobina frente a los oxidantes. En el déficit (ligado al X, >400 variantes; la variante A⁻ afecta hasta al 15% de los varones afroamericanos), cuando aumenta la carga oxidante la Hb se oxida y precipita en forma de cuerpos de Heinz, y se destruyen los hematíes más viejos; los desencadenantes son la infección, la CAD, las habas en la variante mediterránea y los fármacos de la Tabla 51–8. Los deslizadores son esquemáticos. [[K7 s. 2285–2286]]`
    });
  }
  VIZ.kl25c_orak = (el) => {
    const KON = [ ['Falciformación', orakDongu], ['Crisis', orakKriz], ['Perioperatorio', orakPeriop], ['G6PD', orakG6pd] ];
    el.innerHTML = `<div class="seg kl25c-ust" role="group" aria-label="Tema">${KON.map(([ad], k) => `<button type="button" data-k25="${k}" aria-pressed="${k === 0}">${ad}</button>`).join('')}</div><div class="kl25c-alt"></div>`;
    const alt = el.querySelector('.kl25c-alt');
    let temiz = null;
    const ac = (k) => {
      if (typeof temiz === 'function') temiz();
      alt.innerHTML = '';
      const d = document.createElement('div'); alt.appendChild(d);
      temiz = KON[k][1](d);
      el.querySelectorAll('[data-k25]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.k25 === k)));
    };
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-k25]'); if (b) ac(+b.dataset.k25); });
    ac(0);
    return () => { if (typeof temiz === 'function') temiz(); };
  };

  /* ---------- 7–9) Resimler ---------- */
  VIZ.kl25c_hemoliz_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Equipo de transfusión a pie de cama y control de la reacción hemolítica',
    giris: 'Ante la sospecha de una reacción, cierre de inmediato la pinza de rodillo; vuelva a comprobar que los datos de la bolsa coincidan con los de la pulsera del paciente y vigile el color de la orina (hemoglobinuria). [[K7 s. 2269]]',
    gorunumler: [{ ad: 'Equipo a pie de cama', resim: '../img/klinik/25c-transfuzyon-yatak.webp', en: 1024, boy: 683, noktalar: [
      { x: 240, y: 178, ad: '1. Unidad de sangre (bolsillo de la etiqueta)', metin: 'La unidad se vuelve a comparar con la hoja de transfusión y la pulsera de identificación del paciente; ante la duda, se avisa al banco de sangre. [[K7 s. 2269]]' },
      { x: 240, y: 385, ad: '2. Cámara de goteo', metin: 'Permite ver el flujo; ante la sospecha de reacción hemolítica se detiene el flujo y se avisa al banco de sangre. [[K7 s. 2269]]' },
      { x: 253, y: 478, ad: '3. Pinza de rodillo', metin: 'En cuanto surge la sospecha de reacción hemolítica, se cierra de inmediato la pinza y se detiene la transfusión. [[K7 s. 2269]]' },
      { x: 615, y: 330, ad: '4. Cánula intravenosa', metin: 'La diuresis forzada se inicia con manitol y líquidos intravenosos y, si es necesario, un diurético de asa. [[K7 s. 2269]]' },
      { x: 755, y: 325, ad: '5. Pulsera de identidad', metin: 'La causa más frecuente de la hemólisis ABO aguda es un error de identificación del paciente, de la muestra o de la bolsa; el control es imprescindible incluso con sangre autóloga. [[K7 s. 2269]]' },
      { x: 692, y: 588, ad: '6. Bolsa de orina (hemoglobinuria)', metin: 'Se coloca una sonda vesical y se analiza la hemoglobina en la orina; la hemoglobinuria es uno de los signos de hemólisis. [[K7 s. 2269]]' }
    ] }]
  });

  VIZ.kl25c_koruma_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Dispositivo de recuperación celular intraoperatoria y componentes del circuito',
    giris: 'La sangre derramada se aspira al reservorio y se mezcla con heparina; los hematíes se concentran, se lavan y se reinfunden como concentrado con Hto de 50–60%. [[K7 s. 2277]]',
    gorunumler: [{ ad: 'Equipo y flujo', resim: '../img/klinik/25c-hucre-kurtarma.webp', en: 1024, boy: 683, noktalar: [
      { x: 310, y: 290, ad: '1. Punta y tubuladura de aspiración', metin: 'Durante la cirugía, la sangre derramada se aspira al reservorio; el método es eficaz con pérdidas superiores a 1000–1500 mL. [[K7 s. 2277]]' },
      { x: 498, y: 422, ad: '2. Fuente de heparina (bolsa de suero)', metin: 'La sangre aspirada se mezcla con heparina. [[K7 s. 2277]]' },
      { x: 548, y: 428, ad: '3. Reservorio de recogida', metin: 'La sangre aspirada se recoge aquí; cuando se acumula un volumen suficiente, se concentran los hematíes. La contaminación séptica de la herida es una contraindicación. [[K7 s. 2277]]' },
      { x: 612, y: 326, ad: '4. Bomba de rodillos', metin: 'La bomba lleva la sangre a la cubeta de centrifugación dentro del dispositivo; el detalle del aparato es esquemático, y el libro solo describe la secuencia concentrar–lavar–reinfundir. [[K7 s. 2277]]' },
      { x: 695, y: 342, ad: '5. Cubeta de centrífuga', metin: 'Aquí se concentran los hematíes (los sistemas nuevos y sencillos pueden prescindir de la centrifugación). [[K7 s. 2277]]' },
      { x: 650, y: 95, ad: '6. Solución de lavado', metin: 'Los hematíes concentrados se lavan para eliminar los restos y el anticoagulante. [[K7 s. 2277]]' },
      { x: 692, y: 540, ad: '7. Bolsa de desechos', metin: 'Los restos y el anticoagulante separados con el lavado van a la bolsa de desechos. [[K7 s. 2277]]' },
      { x: 782, y: 228, ad: '8. Bolsa de reinfusión', metin: 'Los hematíes lavados se reinfunden al paciente, típicamente con un hematocrito de 50–60%. [[K7 s. 2277]]' }
    ] }]
  });

  VIZ.kl25c_orak_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Tapón de células falciformes a nivel capilar (vasooclusión)',
    giris: 'Con hipoxia, acidosis o deshidratación, la HbS polimeriza; las células falciformes, rígidas y adherentes, se agrupan, obstruyen los capilares y provocan isquemia tisular. [[K7 s. 2278–2279]]',
    gorunumler: [{ ad: 'Corte microscópico', resim: '../img/klinik/25c-orak-kapiller.webp', en: 1024, boy: 683, noktalar: [
      { x: 212, y: 342, ad: '1. Hematíe normal bicóncavo', metin: 'En estado oxigenado, la célula flexible en forma de disco atraviesa con facilidad los capilares en fila india. [[K7 s. 2278]]' },
      { x: 545, y: 378, ad: '2. Célula falciforme', metin: 'Cuando la desoxi-HbS polimeriza, el hematíe se vuelve rígido y adopta una forma alargada de hoz (P50 = 31 mmHg). [[K7 s. 2278–2279]]' },
      { x: 700, y: 425, ad: '3. Tapón capilar', metin: 'Los agregados de células falciformes obstruyen la microcirculación en los capilares; la estasis causa hipoxia local, que a su vez provoca más falciformación y crea un círculo vicioso. [[K7 s. 2278–2279]]' },
      { x: 420, y: 286, ad: '4. Pared endotelial', metin: 'La polimerización de la HbS vuelve las células rígidas y «adherentes»; la viscosidad de la sangre aumenta. [[K7 s. 2278]]' },
      { x: 835, y: 365, ad: '5. Tejido isquémico', metin: 'El tejido más allá de la obstrucción permanece isquémico; esta es la base de la crisis vasooclusiva dolorosa. [[K7 s. 2279–2280]]' }
    ] }]
  });
})();
