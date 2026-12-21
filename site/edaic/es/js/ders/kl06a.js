(function () {
  'use strict';
  const VIZ = window.VIZ;
  const RM = window.VIZ_YARDIM.RM;
  const PI = Math.PI;
  const r1 = (v) => Math.round(v * 10) / 10;
  const lerp = (a, b, u) => a + (b - a) * u;
  const ease = (u) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
  const nefes = (t, T) => 0.5 - 0.5 * Math.cos(2 * PI * ((t % T) / T));

  /* serbest yol: o {dolgu, renk, w, op, kesik} */
  function P(S, d, o) {
    o = o || {};
    return `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w || 1.6};opacity:${o.op == null ? 1 : o.op};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  }
  const D = (pts) => 'M' + pts.map((p) => r1(p[0]) + ' ' + r1(p[1])).join('L');
  function elips(S, cx, cy, rx, ry, o) {
    o = o || {};
    return `<ellipse cx="${r1(cx)}" cy="${r1(cy)}" rx="${r1(rx)}" ry="${r1(ry)}"${o.don ? ` transform="rotate(${o.don} ${r1(cx)} ${r1(cy)})"` : ''} style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w || 1.4};opacity:${o.op == null ? 1 : o.op}"/>`;
  }
  /* iki kenarlı boru (hava yolu, damar, tüp) */
  const boru = (S, pts, dis, ic, wd, wi) => P(S, D(pts), { renk: dis, w: wd }) + P(S, D(pts), { renk: ic, w: wi });
  const rnd = (i, s) => { const v = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); };

  /* çok noktalı yolu yay uzunluğuna göre kes */
  function uzunluk(pts) { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }
  function kes(pts, a, b) {
    const out = []; let acc = 0;
    for (let i = 1; i < pts.length; i++) {
      const p0 = pts[i - 1], p1 = pts[i], d = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
      if (!d) continue;
      const s0 = acc, s1 = acc + d;
      if (s1 >= a && s0 <= b) {
        const u0 = Math.max(0, (a - s0) / d), u1 = Math.min(1, (b - s0) / d);
        if (!out.length) out.push([lerp(p0[0], p1[0], u0), lerp(p0[1], p1[1], u0)]);
        out.push([lerp(p0[0], p1[0], u1), lerp(p0[1], p1[1], u1)]);
      }
      acc = s1;
    }
    return out;
  }

  /* akciğer kesiti: x0 apeks, x1 taban (diyafram), b mediastinal kenar, dir -1 yukarı / +1 aşağı */
  function akcD(x0, xb, b, h, dir, dd) {
    const w = xb - x0, Y = (k) => r1(b + dir * h * k), X = (k) => r1(x0 + w * k), A = (v) => r1(v);
    return `M${X(0.12)} ${Y(0.03)} C${X(-0.03)} ${Y(0.1)} ${X(-0.03)} ${Y(0.74)} ${X(0.12)} ${Y(0.92)} C${X(0.3)} ${Y(1.05)} ${A(xb - 0.22 * w)} ${Y(1.04)} ${A(xb - 12)} ${Y(0.9)} Q${A(xb - dd - 8)} ${Y(0.5)} ${A(xb - 16)} ${Y(0.12)} Q${A(xb - 20)} ${Y(0.02)} ${A(xb - 34)} ${Y(0.05)} C${A(xb - 0.3 * w)} ${Y(0.26)} ${X(0.46)} ${Y(0.26)} ${X(0.3)} ${Y(0.08)} Q${X(0.21)} ${Y(0)} ${X(0.12)} ${Y(0.03)} Z`;
  }
  function dallar(S, cx, cy, rx, ry, n, tohum, renk) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const a = rnd(i, tohum) * 2 * PI, r = Math.sqrt(rnd(i + 31, tohum));
      const x = cx + Math.cos(a) * rx * r, y = cy + Math.sin(a) * ry * r;
      s += P(S, `M${r1(x - 7)} ${r1(y)}L${r1(x)} ${r1(y)}L${r1(x + 6)} ${r1(y - 4)}M${r1(x)} ${r1(y)}L${r1(x + 6)} ${r1(y + 4)}`, { renk, w: 1.6, op: 0.75 });
    }
    return s;
  }

  /* Lateral dekübitta toraks koronal kesiti (baş solda, bağımlı taraf altta).
     o: x,y,w,h, ustH/altH (0..1 akciğer yüksekliği), kay (mediasten kayması), acik, yatak, karin, diyAlt,
        ustDolgu/ustCizgi, ustKesik, qU/qL (perfüzyon dalı sayısı), diyRenk */
  function toraks(S, o) {
    const x = o.x, y = o.y, w = o.w, h = o.h;
    const X0 = x + 40, X1 = x + w - 66, W = X1 - X0;
    const yT = y + 12, yB = y + h - (o.yatak ? 30 : 12);
    const M = (yT + yB) / 2 + (o.kay || 0);
    const m = (yB - yT) * 0.06;
    const bu = M - m, bl = M + m;
    const Hu = bu - yT - 8, Hl = yB - 8 - bl;
    /* kapalı göğüste akciğer duvara yaslanır, hacim diyafram (taban) konumuyla görünür; açık göğüste üst akciğer duvardan ayrılır */
    const serbest = !!(o.acik || o.ustBoy);
    const hu = serbest ? Hu * o.ustH : Hu * 0.98, hl = Hl * 0.98;
    const dA = o.diyAlt || 0;
    const Xr = x + w - 4, Xl = X0 - 16, yTw = yT - 7, yBw = yB + 7, rr = 30;
    const xbU = o.ustBoy ? X0 + 4 + W * o.ustBoy : X1 + 4 - (1 - o.ustH) * (serbest ? 0.3 : 0.45) * W;
    const xbL = X1 + 4 - (1 - o.altH) * 0.45 * W;
    const dU = serbest ? X1 + 4 - 0.1 * W : xbU;
    const diyU = `M${r1(dU + 6)} ${r1(yTw)} Q${r1(dU - 50)} ${r1((yT + bu) / 2)} ${r1(dU - 6)} ${r1(M)}`;
    const diyL = `M${r1(xbL - 6)} ${r1(M)} Q${r1(xbL - 50 - dA)} ${r1((M + yB) / 2)} ${r1(xbL + 6)} ${r1(yBw)}`;
    const gap = o.acik ? [X0 + 0.36 * W, X0 + 0.62 * W] : null;
    let s = '';
    /* karın (diyaframların altı) */
    s += P(S, `${diyU} L${r1(xbL - 6)} ${r1(M)} ${diyL.replace(/^M[^Q]+/, '')} L${r1(Xr)} ${r1(yBw)} L${r1(Xr)} ${r1(yTw)} Z`, { dolgu: 'warn-soft', op: 0.55 });
    /* gövde duvarı (üstte açık göğüs aralığı olabilir) */
    const duvar = `M${r1(gap ? gap[1] : Xl + rr)} ${r1(yTw)} L${r1(Xr)} ${r1(yTw)} M${r1(Xr)} ${r1(yBw)} L${r1(Xl + rr)} ${r1(yBw)} Q${r1(Xl)} ${r1(yBw)} ${r1(Xl)} ${r1(yBw - rr)} L${r1(Xl)} ${r1(M + 16)} L${r1(x + 2)} ${r1(M + 16)} M${r1(x + 2)} ${r1(M - 16)} L${r1(Xl)} ${r1(M - 16)} L${r1(Xl)} ${r1(yTw + rr)} Q${r1(Xl)} ${r1(yTw)} ${r1(Xl + rr)} ${r1(yTw)} L${r1(gap ? gap[0] : Xl + rr)} ${r1(yTw)}`;
    s += P(S, duvar, { renk: 'muted', w: 8, op: 0.25 }) + P(S, duvar, { renk: 'muted', w: 1.3, op: 0.8 });
    for (let xi = Xl + 30; xi < X1 + 30; xi += 30) {
      const ust = !(gap && xi > gap[0] - 8 && xi < gap[1] + 8);
      if (ust) s += elips(S, xi, yTw, 6, 4, { dolgu: 'paper', renk: 'muted', w: 1.2 });
      s += elips(S, xi, yBw, 6, 4, { dolgu: 'paper', renk: 'muted', w: 1.2 });
    }
    if (gap) {
      s += P(S, `M${r1(gap[0])} ${r1(yTw)} l-6 -12 M${r1(gap[1])} ${r1(yTw)} l6 -12`, { renk: 'warn', w: 2.4 });
    }
    /* akciğerler */
    s += P(S, akcD(X0 + 4, xbU, bu, hu, -1, 44), { dolgu: o.ustDolgu || 'basic-soft', renk: o.ustCizgi || 'basic', w: 1.8, kesik: o.ustKesik });
    s += P(S, akcD(X0 + 4, xbL, bl, hl, 1, 44 + dA), { dolgu: 'clin-soft', renk: 'clin', w: 1.8 });
    if (o.qU) s += dallar(S, X0 + 0.48 * W, bu - hu * 0.55, 0.26 * W, hu * 0.26, o.qU, 3, 'crit');
    if (o.qL) s += dallar(S, X0 + 0.48 * W, bl + hl * 0.55, 0.28 * W, hl * 0.28, o.qL, 7, 'crit');
    /* diyaframlar */
    s += P(S, diyU, { renk: 'muted', w: 4.5, op: 0.85 });
    s += P(S, diyL, { renk: o.diyRenk || 'muted', w: 4.5, op: 0.9 });
    /* kalp (mediasten) */
    const hx = X0 + 0.56 * W;
    s += P(S, `M${r1(hx - 0.15 * W)} ${r1(M)} C${r1(hx - 0.14 * W)} ${r1(M - m * 2.2)} ${r1(hx + 0.08 * W)} ${r1(M - m * 2.1)} ${r1(hx + 0.16 * W)} ${r1(M - m * 0.4)} C${r1(hx + 0.18 * W)} ${r1(M + m * 1.6)} ${r1(hx - 0.1 * W)} ${r1(M + m * 2.4)} ${r1(hx - 0.15 * W)} ${r1(M)} Z`, { dolgu: 'crit-soft', renk: 'crit', w: 1.6, op: 0.95 });
    /* hava yolları */
    const cx = X0 + 0.2 * W;
    const eU = [cx + 0.15 * W, bu - hu * 0.45], eL = [cx + 0.15 * W, bl + hl * 0.45];
    const yolU = [ [cx, M], [cx + 0.07 * W, bu - hu * 0.22], eU ], yolL = [ [cx, M], [cx + 0.07 * W, bl + hl * 0.22], eL ];
    const dalU = [ [eU, [eU[0] + 0.2 * W, eU[1] + hu * 0.02]], [eU, [eU[0] + 0.13 * W, eU[1] + hu * 0.16]], [eU, [eU[0] + 0.1 * W, eU[1] - hu * 0.14]] ];
    const dalL = [ [eL, [eL[0] + 0.2 * W, eL[1] - hl * 0.02]], [eL, [eL[0] + 0.13 * W, eL[1] - hl * 0.16]], [eL, [eL[0] + 0.1 * W, eL[1] + hl * 0.14]] ];
    (o.ustBoy ? dalL : dalU.concat(dalL)).forEach((d, i) => {
      const a = d[0], e = d[1], dx = e[0] - a[0], dy = e[1] - a[1], sg = i % 3 === 1 ? 1 : -1;
      s += P(S, D(d), { renk: 'muted', w: 4, op: 0.6 });
      s += P(S, D([e, [e[0] + dx * 0.35, e[1] + dy * 0.35 - sg * 6]]), { renk: 'muted', w: 2.2, op: 0.55 }) + P(S, D([e, [e[0] + dx * 0.4, e[1] + dy * 0.4 + sg * 5]]), { renk: 'muted', w: 2.2, op: 0.55 });
    });
    s += boru(S, [ [x + 2, M], [cx, M] ], 'muted', 'paper', 11, 6) + boru(S, yolU, 'muted', 'paper', 9, 4.5) + boru(S, yolL, 'muted', 'paper', 9, 4.5);
    /* bean bag ve masa */
    if (o.yatak) {
      s += P(S, `M${r1(X0)} ${r1(yBw + 2)} Q${r1(X0 - 12)} ${r1(yBw + 22)} ${r1(X0 + 22)} ${r1(yBw + 22)} L${r1(X1 - 12)} ${r1(yBw + 22)} Q${r1(X1 + 12)} ${r1(yBw + 22)} ${r1(X1)} ${r1(yBw + 2)} Z`, { dolgu: 'warn-soft', renk: 'warn', w: 1.4 });
      s += S.t(X0 + 0.5 * W, yBw + 17, 'cojín rígido', { a: 'middle', c: 'k', renk: 'warn' });
    }
    if (o.karin) s += S.ok([ [Xr - 4, (M + yB) / 2 + 6], [xbL - 26 - dA / 2, (M + yB) / 2 + 6] ], { renk: 'warn', w: 2.4 });
    s += S.t(X1 + 34, o.karin ? (M + yB) / 2 - 8 : M + 5, 'Abdomen', { a: 'middle', c: 'k', renk: 'warn' });
    return { s, X0, X1, W, M, m, bu, bl, hu, hl, hx, cx, eU, eL, yolU, yolL, yT, yB, yTw, yBw, gap, x };
  }

  /* ---------- 1) Lateral dekübit: kompliyans eğrisi ve V/Q (Şekil 25–1, 25–2) ---------- */
  const LAT_VERI = {
    uyanik: {
      ad: 'Vigilia, resp. espont.', uU: 0.76, uA: 0.46, vUst: 2.2, vAlt: 5.5, qUst: 2.2, qAlt: 5.5,
      rozet: ['V/Q conservada', 'ok'],
      metin: 'En el paciente despierto que respira espontáneamente, el hemidiafragma declive se contrae con más eficacia y el pulmón inferior se sitúa en la zona más favorable de la curva de distensibilidad; la mayor perfusión del pulmón inferior por la gravedad se acompaña de mayor ventilación y se conserva la relación V/Q. [[K7 s. 1019–1020]]'
    },
    ind: {
      ad: 'Inducción de la anestesia', uU: 0.46, uA: 0.22, vUst: 5.0, vAlt: 2.5, qUst: 2.2, qAlt: 5.5,
      rozet: ['CRF ↓ → desajuste V/Q', 'warn'],
      metin: 'Con la inducción de la anestesia general la CRF disminuye; el pulmón superior se desplaza a un tramo más favorable de la curva de distensibilidad y el inferior desciende a uno menos favorable. El pulmón superior se ventila más, mientras que el inferior sigue más perfundido. [[K7 s. 1020–1021]]'
    },
    ppv: {
      ad: 'VPP + BNM + soporte', uU: 0.49, uA: 0.18, vUst: 5.8, vAlt: 1.8, qUst: 2.2, qAlt: 5.5,
      rozet: ['El desajuste V/Q aumenta', 'warn'],
      metin: 'La ventilación controlada con presión positiva favorece el pulmón superior, más distensible. El bloqueo neuromuscular permite que el contenido abdominal ascienda hacia el hemidiafragma declive, y el cojín rígido de posicionamiento (de microesferas) restringe aún más el hemitórax declive. [[K7 s. 1021]]'
    },
    acik: {
      ad: 'Tórax abierto', uU: 0.54, uA: 0.16, vUst: 6.4, vAlt: 1.4, qUst: 2.2, qAlt: 5.5,
      rozet: ['Desajuste V/Q marcado', 'crit'],
      metin: 'Al abrir el lado no declive (superior) del tórax desaparece la restricción de movimiento del pulmón superior; la diferencia de distensibilidad entre ambos lados aumenta, el desajuste V/Q se agrava y el paciente se vuelve propenso a la hipoxemia. [[K7 s. 1021]]'
    }
  };
  const sig = (u) => 1 / (1 + Math.exp(-7.5 * (u - 0.48)));
  const vn = (u) => (sig(u) - sig(0)) / (sig(1) - sig(0));
  const egim = (u) => { const g = sig(u); return 4 * g * (1 - g); };

  function lateralCiz(S, t, p) {
    const Dv = LAT_VERI[p.e], dar = S.dar, b = nefes(t, 4);
    let s = '';
    /* sol: basınç–hacim (kompliyans) eğrisi */
    const g = dar ? { x: 52, y: 34, w: 300, h: 126 } : { x: 50, y: 40, w: 186, h: 184 };
    const nk = (u) => [g.x + 8 + u * (g.w - 16), g.y + g.h - 8 - vn(u) * (g.h - 26)];
    s += S.t(g.x + g.w / 2, g.y - 16, 'Curva de distensibilidad (presión–volumen)', { a: 'middle', c: 'b k' });
    s += P(S, `M${r1(nk(0.3)[0])} ${g.y} L${r1(nk(0.66)[0])} ${g.y} L${r1(nk(0.66)[0])} ${g.y + g.h} L${r1(nk(0.3)[0])} ${g.y + g.h} Z`, { dolgu: 'accent-soft', op: 0.6 });
    s += S.t((nk(0.3)[0] + nk(0.66)[0]) / 2, g.y + 14, 'tramo empinado', { a: 'middle', c: 'k m' });
    s += S.cizgi([ [g.x, g.y + 4], [g.x, g.y + g.h], [g.x + g.w, g.y + g.h] ], { renk: 'muted', w: 1.5 });
    s += S.t(g.x + g.w / 2, g.y + g.h + 20, 'Presión', { a: 'middle', c: 'k m' });
    s += S.t(g.x - 14, g.y + g.h / 2, 'Volumen', { a: 'middle', c: 'k m', r: -90 });
    const egri = []; for (let k = 0; k <= 48; k++) egri.push(nk(k / 48));
    s += S.cizgi(egri, { renk: 'ink', w: 2.2 });
    /* her akciğerin tidal salınımı: aynı basınç değişimi eğrinin dik bölümünde daha büyük hacim verir */
    const salin = (u, col) => { const pts = []; for (let k = 0; k <= 8; k++) pts.push(nk(u + 0.08 * k / 8)); return S.cizgi(pts, { renk: col, w: 7 }) ; };
    if (p.e !== 'uyanik') {
      const U = LAT_VERI.uyanik;
      s += S.daire(nk(U.uU)[0], nk(U.uU)[1], 6, { dolgu: 'paper', renk: 'basic', w: 1.4, soluk: true });
      s += S.daire(nk(U.uA)[0], nk(U.uA)[1], 6, { dolgu: 'paper', renk: 'clin', w: 1.4, soluk: true });
      s += S.ok([ [nk(U.uU)[0] - 4, nk(U.uU)[1] + 7], [nk(Dv.uU)[0] + 8, nk(Dv.uU)[1] - 6] ], { renk: 'basic', w: 1.4, kesik: true });
      s += S.ok([ [nk(U.uA)[0] - 4, nk(U.uA)[1] + 7], [nk(Dv.uA)[0] + 8, nk(Dv.uA)[1] - 6] ], { renk: 'clin', w: 1.4, kesik: true });
    }
    s += salin(Dv.uU, 'basic') + salin(Dv.uA, 'clin');
    const pU = nk(Dv.uU), pA = nk(Dv.uA);
    s += S.daire(pU[0], pU[1], 7, { dolgu: 'basic', renk: 'paper', w: 2 }) + S.t(pU[0] - 10, pU[1] - 10, 'Sup.', { a: 'end', c: 'b k', renk: 'basic' });
    s += S.daire(pA[0], pA[1], 7, { dolgu: 'clin', renk: 'paper', w: 2 }) + S.t(pA[0] + 11, pA[1] + 16, 'Alt', { c: 'b k', renk: 'clin' });
    s += S.rozet(g.x + g.w / 2, dar ? 200 : 280, Dv.rozet[0], { dolgu: Dv.rozet[1] + '-soft', renk: Dv.rozet[1] });

    /* sağ: toraks kesiti */
    const ac = p.e === 'acik', pp = p.e === 'ppv' || ac, uy = p.e === 'uyanik';
    const hU = 0.56 + 0.3 * vn(Dv.uU) + 0.12 * egim(Dv.uU) * b, hA = 0.56 + 0.3 * vn(Dv.uA) + 0.12 * egim(Dv.uA) * b;
    const T = toraks(S, Object.assign(dar ? { x: 4, y: 216, w: 372, h: 232 } : { x: 258, y: 6, w: 378, h: 236 }, {
      ustH: hU, altH: hA, acik: ac, yatak: pp, karin: pp, diyAlt: pp ? 14 : 0, diyRenk: uy ? 'ok' : (pp ? 'warn' : 'muted'),
      qU: Math.round(Dv.qUst * 2), qL: Math.round(Dv.qAlt * 2)
    }));
    s += T.s;
    s += S.t(T.X0 + 0.52 * T.W, T.bu - T.hu * 0.8 + 4, 'Pulmón superior', { a: 'middle', c: 'b k', renk: 'basic' });
    s += S.t(T.X0 + 0.52 * T.W, T.bl + T.hl * 0.8 + 4, 'Pulmón declive', { a: 'middle', c: 'b k', renk: 'clin' });
    if (ac) s += S.t((T.gap[0] + T.gap[1]) / 2, T.yT + 12, 'abierto', { a: 'middle', c: 'b k', renk: 'warn' });
    /* ventilasyon dağılımı: noktalar ventilasyon payına göre */
    const nU = Math.max(1, Math.round(Dv.vUst / 1.4)), nA = Math.max(1, Math.round(Dv.vAlt / 1.4));
    s += S.akis([ [T.x + 4, T.M] ].concat(T.yolU), t, { renk: 'basic', n: nU, hiz: 0.35, r: 3.4 });
    s += S.akis([ [T.x + 4, T.M] ].concat(T.yolL), t + 0.6, { renk: 'clin', n: nA, hiz: 0.35, r: 3.4 });
    /* V ve Q çubukları */
    const bx = dar ? 64 : 314, by = dar ? 466 : 258, bw = dar ? 250 : 248, sk = bw / 7;
    [ ['Sup.', Dv.vUst, Dv.qUst, 'basic'], ['Alt', Dv.vAlt, Dv.qAlt, 'clin'] ].forEach(([ad, v, q, col], k) => {
      const yy = by + k * 30;
      s += S.t(bx - 10, yy + 12, ad, { a: 'end', c: 'b k', renk: col });
      s += S.kutu(bx, yy, v * sk, 9, { dolgu: 'basic', renk: 'basic', r: 3, w: 1 });
      s += S.kutu(bx, yy + 12, q * sk, 9, { dolgu: 'crit', renk: 'crit', r: 3, w: 1 });
    });
    s += S.kutu(bx + bw - 4, by - 12, 10, 8, { dolgu: 'basic', renk: 'basic', r: 2, w: 1 }) + S.t(bx + bw + 10, by - 5, 'V', { c: 'k b', renk: 'basic' });
    s += S.kutu(bx + bw + 28, by - 12, 10, 8, { dolgu: 'crit', renk: 'crit', r: 2, w: 1 }) + S.t(bx + bw + 42, by - 5, 'Q', { c: 'k b', renk: 'crit' });
    return s;
  }

  VIZ.kl06a_lateral = (el) => SEKIL.sahne(el, {
    baslik: 'Curva de distensibilidad y distribución V/Q en decúbito lateral',
    vb: [640, 316], vbDar: [380, 540], hareket: true, sure: 8,
    secenek: { id: 'e', ad: 'Fase', liste: Object.keys(LAT_VERI).map((d) => ({ d, ad: LAT_VERI[d].ad })) },
    ciz: lateralCiz,
    metin: (p) => LAT_VERI[p.e].metin
  });

  /* ---------- 2) Açık pnömotoraks: mediastinal kayma ve pendeluft (Şekil 25–3, 25–4) ---------- */
  const PN = {
    sp: {
      ad: 'Respiración espontánea',
      metin: 'En la inspiración espontánea la presión pleural del lado declive se hace más negativa, mientras que en el lado del neumotórax abierto es atmosférica; el mediastino se desplaza hacia abajo (lado declive), el neumotórax aumenta y el gas fluye del pulmón superior al pulmón declive a través de la carina (pendeluft). En la espiración el mediastino se desplaza hacia arriba y el flujo de gas se invierte; la contribución del pulmón declive al volumen corriente disminuye y pueden aparecer hipoxemia e hipercapnia progresivas. [[K7 s. 1022–1023]]'
    },
    ppv: {
      ad: 'Ventilación con presión positiva',
      metin: 'La ventilación controlada con presión positiva elimina el desplazamiento mediastínico y la respiración paradójica. En cambio, en la cirugía torácica sin intubación (NIVATS) el neumotórax abierto se usa deliberadamente para colapsar el pulmón. [[K7 s. 1022]]'
    }
  };

  function pnCiz(S, t, p) {
    const dar = S.dar, T4 = 4, ph = (t % T4) / T4, b = nefes(t, T4), ins = ph < 0.5, sp = p.m === 'sp';
    const kayF = (bb) => (sp ? 13 * (2 * bb - 1) : 0);
    let s = '';
    const T = toraks(S, Object.assign(dar ? { x: 4, y: 30, w: 372, h: 270 } : { x: 6, y: 34, w: 474, h: 260 }, {
      ustH: sp ? 0.66 - 0.26 * b : 0.5 + 0.4 * b, altH: sp ? 0.55 + 0.33 * b : 0.62 + 0.2 * b,
      kay: kayF(b), acik: true, qU: 3, qL: 7
    }));
    s += T.s;
    const gm = (T.gap[0] + T.gap[1]) / 2;
    s += S.t(gm, T.yTw - 16, 'Tórax abierto (atmosférico)', { a: 'middle', c: 'b k', renk: 'warn' });
    s += S.t(T.X0 + 0.2 * T.W, T.bu - T.hu - 6, 'Pulmón superior', { a: 'middle', c: 'b k', renk: 'basic' });
    s += S.t(T.X0 + 0.52 * T.W, T.bl + T.hl * 0.8 + 4, 'Pulmón declive', { a: 'middle', c: 'b k', renk: 'clin' });
    if (sp) {
      /* pendeluft: inspirasyonda üst → alt, ekspirasyonda alt → üst */
      const yol = [T.eU, T.yolU[1], [T.cx, T.M], T.yolL[1], T.eL];
      s += S.akis(yol, t, { renk: ins ? 'crit' : 'warn', n: 4, hiz: 0.5, ters: !ins, r: 4 });
      s += S.akis([ [gm, T.yTw - 2], [gm, T.yT + 26] ], t, { renk: 'muted', n: 3, hiz: 0.6, ters: !ins, r: 3.5 });
      const ax = T.hx + 0.2 * T.W;
      s += S.ok(ins ? [ [ax, T.M - 14], [ax, T.M + 14] ] : [ [ax, T.M + 14], [ax, T.M - 14] ], { renk: 'crit', w: 3 });
    } else {
      const giris = [ [T.x + 4, T.M], [T.cx, T.M] ];
      s += S.akis(giris.concat(T.yolU.slice(1)), t, { renk: 'ok', n: 3, hiz: 0.45, ters: !ins, r: 4 });
      s += S.akis(giris.concat(T.yolL.slice(1)), t + 0.7, { renk: 'ok', n: 3, hiz: 0.45, ters: !ins, r: 4 });
    }
    /* sağ panel: faz + mediasten konumu izi */
    const px = dar ? 20 : 494, pw = dar ? 340 : 140, py = dar ? 318 : 40;
    const faz = (ad, on, xx, yy) => S.rozet(xx, yy, ad, { dolgu: on ? (ad[0] === 'I' ? 'crit-soft' : 'warn-soft') : 'paper', renk: on ? (ad[0] === 'I' ? 'crit' : 'warn') : 'line', yazi: on ? 'ink' : 'muted' });
    if (dar) s += faz('Inspiración', ins, 104, py) + faz('Espiración', !ins, 276, py);
    else s += faz('Inspiración', ins, px + pw / 2, py) + faz('Espiración', !ins, px + pw / 2, py + 30);
    const gy = dar ? py + 44 : py + 96, gh = dar ? 56 : 80;
    s += S.t(px + pw / 2, gy - 10, 'Pos. del mediastino', { a: 'middle', c: 'b k' });
    s += S.kutu(px, gy, pw, gh, { dolgu: 'paper', renk: 'line', r: 6 });
    s += S.cizgi([ [px, gy + gh / 2], [px + pw, gy + gh / 2] ], { renk: 'line', w: 1, kesik: true });
    s += S.t(px + 4, gy + 13, '↑ sup.', { c: 'k m' }) + S.t(px + 4, gy + gh - 5, '↓ inferior', { c: 'k m' });
    const iz = []; for (let k = 0; k <= 40; k++) iz.push([px + 40 + (pw - 48) * k / 40, gy + gh / 2 + kayF(nefes(T4 * k / 40, T4)) * (gh / 32)]);
    s += S.cizgi(iz, { renk: 'crit', w: 2 });
    const ip = [px + 40 + (pw - 48) * ph, gy + gh / 2 + kayF(b) * (gh / 32)];
    s += S.daire(ip[0], ip[1], 5, { dolgu: 'crit', renk: 'paper', w: 1.5 });
    const ry = dar ? gy + gh + 22 : gy + gh + 34;
    const rz = sp ? (ins ? ['Gas: pulmón sup. → inf.', 'crit'] : ['Gas: pulmón inf. → sup.', 'warn']) : ['Sin desvío ni pendeluft', 'ok'];
    s += S.rozet(px + pw / 2, ry, rz[0], { dolgu: rz[1] + '-soft', renk: rz[1], w: dar ? undefined : pw });
    return s;
  }

  VIZ.kl06a_pnomotoraks = (el) => SEKIL.sahne(el, {
    baslik: 'Desplazamiento mediastínico y respiración paradójica en el neumotórax abierto',
    vb: [640, 300], vbDar: [380, 450], hareket: true, sure: 8,
    secenek: { id: 'm', ad: 'Respiración', liste: Object.keys(PN).map((d) => ({ d, ad: PN[d].ad })) },
    ciz: pnCiz,
    metin: (p) => PN[p.m].metin
  });

  /* ---------- 3) OLV: şant, HPV ve akciğer koruma ---------- */
  const OLV_VERI = {
    sant: {
      ad: 'Shunt y VPH', qU: 0.25, rz: ['Shunt ≈ 20–30%', 'warn'],
      metin: 'Como la perfusión persiste en el pulmón superior colapsado, se genera un cortocircuito (shunt) intrapulmonar derecha-izquierda del 20–30% y se amplía el gradiente A–a de O2. La vasoconstricción pulmonar hipóxica (VPH) reduce el flujo del pulmón superior; si es insuficiente, el cirujano puede pinzar la arteria pulmonar. [[K7 s. 1017]][[K7 s. 1023]]'
    },
    inhibe: {
      ad: 'Inhibidores de la VPH', qU: 0.42, rz: ['Shunt ↑ · hipoxemia', 'crit'],
      metin: 'La hipertensión pulmonar, la alcalosis hipocápnica, el gasto cardiaco y la PvO2 elevados, la hipotermia, los vasodilatadores (nitroglicerina, nitroprusiato, NO), los inhibidores de la PDE (milrinona, enoximona, inamrinona), los β-agonistas, los antagonistas del calcio y los anestésicos inhalatorios inhiben la VPH y aumentan el cortocircuito. [[K7 s. 1023–1024]]'
    },
    azaltan: {
      ad: '↓ perfusión del pulmón ventilado', qU: 0.42, rz: ['Shunt ↑ · hipoxemia', 'crit'],
      metin: 'El aumento de la presión media en la vía aérea del pulmón ventilado (por PEEP elevada, hiperventilación o presión pico inspiratoria elevada), la FiO2 baja, los vasoconstrictores (con efecto más fuerte en vasos normóxicos) y la PEEP intrínseca empujan la sangre hacia el pulmón colapsado y contrarrestan la VPH. [[K7 s. 1024]]'
    },
    klemp: {
      ad: 'Pinzar AP', qU: 0.04, rz: ['Shunt ↓', 'ok'],
      metin: 'Cuando fallan las demás medidas, el cirujano puede pinzar la arteria pulmonar del pulmón colapsado; la perfusión se dirige hacia el pulmón ventilado y disminuye la mezcla de sangre no oxigenada. [[K7 s. 1023]]'
    },
    koruma: {
      ad: 'Ventilación de protección pulmonar', qU: 0.25, rz: ['VT ≤ 4–5 mL/kg de peso pred.', 'ok'],
      metin: 'El pulmón declive está expuesto a hiperperfusión y a lesión inducida por el ventilador (VILI), y el pulmón colapsado a traumatismo quirúrgico y a lesión de isquemia–reperfusión. En un solo pulmón se recomienda un volumen corriente de ≤4–5 mL/kg de peso predicho y una PEEP suficiente para evitar la atelectasia; si se mantiene la ventilación minuto, la PaCO2 por lo general no cambia. [[K7 s. 1024]]'
    }
  };

  function olvCiz(S, t, p) {
    const dar = S.dar, V = OLV_VERI[p.s], b = nefes(t, 4), qU = V.qU, kor = p.s === 'koruma';
    let s = '';
    const T = toraks(S, Object.assign(dar ? { x: 4, y: 8, w: 372, h: 300 } : { x: 6, y: 10, w: 430, h: 282 }, {
      ustH: 0.42, ustBoy: 0.6, altH: 0.74 + (kor ? 0.05 : 0.12) * b, ustDolgu: 'warn-soft', ustCizgi: 'warn', ustKesik: true
    }));
    s += T.s;
    /* pulmoner dolaşım: PA (oksijenlenmemiş) → kapiller → ven */
    const hx = T.hx, W = T.W, M = T.M, m = T.m;
    const cU = [hx - 0.18 * W, T.bu - T.hu * 0.5], cL = [hx - 0.18 * W, T.bl + T.hl * 0.5];
    const aU = [ [hx - 0.06 * W, M - m * 0.5], [hx - 0.1 * W, T.bu - 4], cU ];
    const vU = [ cU, [hx - 0.02 * W, T.bu - T.hu * 0.62], [hx + 0.08 * W, T.bu - 2], [hx + 0.09 * W, M - m * 0.4] ];
    const aL = [ [hx - 0.06 * W, M + m * 0.5], [hx - 0.1 * W, T.bl + 4], cL ];
    const vL = [ cL, [hx - 0.02 * W, T.bl + T.hl * 0.62], [hx + 0.08 * W, T.bl + 2], [hx + 0.09 * W, M + m * 0.4] ];
    const wU = 2.5 + 10 * qU, wL = 2.5 + 10 * (1 - qU);
    s += P(S, D(aU), { renk: 'basic', w: wU, op: 0.45 }) + P(S, D(vU), { renk: 'basic', w: wU, op: 0.45 });
    s += P(S, D(aL), { renk: 'basic', w: wL, op: 0.45 }) + P(S, D(vL), { renk: 'crit', w: wL, op: 0.45 });
    [cU, cL].forEach((c, k) => { for (let j = 0; j < 5; j++) s += S.daire(c[0] + Math.cos(j * 1.26) * 7, c[1] + Math.sin(j * 1.26) * 5, 3, { dolgu: k ? 'crit-soft' : 'basic-soft', renk: k ? 'crit' : 'basic', w: 1 }); });
    const nU = Math.max(1, Math.round(qU * 12)), nL = Math.max(1, Math.round((1 - qU) * 12));
    if (qU > 0.06) s += S.akis(aU, t, { renk: 'basic', n: Math.max(1, Math.round(nU / 2)), hiz: 0.4, r: 3.2 }) + S.akis(vU, t, { renk: 'basic', n: nU, hiz: 0.3, r: 3.2 });
    s += S.akis(aL, t, { renk: 'basic', n: Math.round(nL / 2), hiz: 0.4, r: 3.2 }) + S.akis(vL, t, { renk: 'crit', n: nL, hiz: 0.3, r: 3.2 });
    /* ventilasyon yalnız alt akciğere */
    s += S.akis([ [T.x + 4, M], [T.cx, M] ].concat(T.yolL.slice(1)), t, { renk: 'accent', n: 3, hiz: 0.45, r: 3.6 });
    s += S.t(T.X0 + 0.3 * W, T.yT + 18, 'Pulmón superior colapsado', { a: 'middle', c: 'b k', renk: 'warn' });
    s += S.t(T.X0 + 0.5 * W, T.bl + T.hl * 0.86 + 4, 'Pulmón declive ventilado', { a: 'middle', c: 'b k', renk: 'clin' });
    /* duruma özel işaretler */
    const mU = S.boyunca(aU, 0.62), mL = S.boyunca(aL, 0.62);
    if (p.s === 'sant' || kor) {
      s += P(S, `M${r1(mU[0] - 9)} ${r1(mU[1] - 8)} q9 6 18 0 M${r1(mU[0] - 9)} ${r1(mU[1] + 8)} q9 -6 18 0`, { renk: 'warn', w: 2.4 });
      s += S.t(mU[0], mU[1] - 13, 'VPH', { a: 'middle', c: 'b k', renk: 'warn' });
    } else if (p.s === 'inhibe') {
      s += S.rozet(T.X0 + 0.78 * W, T.yT + 18, 'VPH inhibida', { dolgu: 'crit-soft', renk: 'crit' });
    } else if (p.s === 'azaltan') {
      s += S.ok([ [mL[0] - 22, mL[1] - 4], [mL[0] - 8, mL[1]] ], { renk: 'warn', w: 2.2 }) + S.ok([ [mL[0] + 22, mL[1] + 4], [mL[0] + 8, mL[1]] ], { renk: 'warn', w: 2.2 });
      s += S.rozet(T.X0 + 0.74 * W, T.bl + T.hl * 0.5, 'Resist. vascular ↑', { dolgu: 'warn-soft', renk: 'warn' });
    } else if (p.s === 'klemp') {
      const a = S.boyunca(aU, 0.42);
      s += P(S, `M${r1(a[0] - 11)} ${r1(a[1] - 7)} L${r1(a[0] + 9)} ${r1(a[1] - 3)} M${r1(a[0] - 9)} ${r1(a[1] + 3)} L${r1(a[0] + 11)} ${r1(a[1] + 7)}`, { renk: 'ink', w: 3.6 });
      s += S.t(a[0] - 16, a[1] - 8, 'Pinzar AP', { a: 'end', c: 'b k' });
    }
    if (kor) {
      s += S.rozet(T.X0 + 0.5 * W, T.yT + 44, 'Traumatismo quirúrgico · lesión I/R', { dolgu: 'warn-soft', renk: 'warn' });
      s += S.rozet(T.X0 + 0.74 * W, T.bl + T.hl * 0.5, 'Hiperperfusión · VILI', { dolgu: 'crit-soft', renk: 'crit' });
    }
    /* arteriyel karışım */
    if (dar) {
      const bx = 24, bw = 332, by = 336;
      s += S.t(190, by - 10, 'Mezcla de sangre que retorna al corazón izquierdo', { a: 'middle', c: 'b k' });
      s += S.kutu(bx, by, bw * qU, 24, { dolgu: 'basic', renk: 'basic', r: 4, w: 1 }) + S.kutu(bx + bw * qU, by, bw * (1 - qU), 24, { dolgu: 'crit', renk: 'crit', r: 4, w: 1 });
      s += S.t(bx, by + 44, 'Colapsado (shunt)', { c: 'k b', renk: 'basic' }) + S.t(bx + bw, by + 44, 'Pulmón ventilado', { a: 'end', c: 'k b', renk: 'crit' });
      s += S.rozet(190, by + 82, V.rz[0], { dolgu: V.rz[1] + '-soft', renk: V.rz[1] });
      if (kor) s += S.t(190, by + 118, 'Volumen corriente reducido + PEEP suficiente', { a: 'middle', c: 'k' });
    } else {
      const bx = 456, by = 52, bh = 196;
      s += S.t(538, 24, ['Mezcla de sangre', 'que retorna al corazón izq.'], { a: 'middle', c: 'b k', lh: 15 });
      s += S.kutu(bx, by, 30, bh * qU + 0.5, { dolgu: 'basic', renk: 'basic', r: 3, w: 1 }) + S.kutu(bx, by + bh * qU, 30, bh * (1 - qU), { dolgu: 'crit', renk: 'crit', r: 3, w: 1 });
      s += S.t(bx + 40, by + Math.max(12, bh * qU / 2 + 5), 'Colapsado (shunt)', { c: 'k b', renk: 'basic' });
      s += S.t(bx + 40, by + bh * (1 + qU) / 2 + 5, 'Pulmón ventilado', { c: 'k b', renk: 'crit' });
      s += S.rozet(540, 272, V.rz[0], { dolgu: V.rz[1] + '-soft', renk: V.rz[1], w: 168 });
      if (kor) s += S.t(bx + 40, by + bh * (1 + qU) / 2 + 26, ['+ PEEP suficiente'], { c: 'k' });
    }
    return s;
  }

  VIZ.kl06a_olv = (el) => SEKIL.sahne(el, {
    baslik: 'Cortocircuito, VPH y protección pulmonar en la ventilación unipulmonar',
    vb: [640, 300], vbDar: [380, 470], hareket: true, sure: 8,
    secenek: { id: 's', ad: 'Enfoque', liste: Object.keys(OLV_VERI).map((d) => ({ d, ad: OLV_VERI[d].ad })) },
    ciz: olvCiz,
    metin: (p) => OLV_VERI[p.s].metin
  });

  /* ---------- 4) DLT ve bronşiyal bloker anatomisi (SEKIL.cizim) ---------- */
  VIZ.kl06a_dlt = (el) => SEKIL.cizim(el, {
    baslik: 'Colocación del TDL izquierdo, del TDL derecho y del bloqueador bronquial',
    giris: 'Esquema. Toque las estructuras anatómicas numeradas o los componentes del dispositivo para examinar las características del TDL izquierdo, del TDL derecho con apertura para el lóbulo superior derecho y del bloqueador bronquial. [[K7 s. 1026–1034]]',
    gorunumler: [
      {
        ad: 'Vista comparativa',
        resim: '../img/klinik/06a-dlt-bloker.webp',
        en: 1024,
        boy: 687,
        noktalar: [
          { x: 174, y: 192, ad: 'Manguito traqueal (TDL izq.)', metin: 'El manguito traqueal suele inflarse con 5–10 mL de aire. Todos los TDL tienen una luz endotraqueal corta que termina en la tráquea inferior, una luz endobronquial larga, una curvatura preformada y dos manguitos; los tamaños habituales son 35F–41F. [[K7 s. 1025–1026]][[K7 s. 1030]]' },
          { x: 174, y: 276, ad: 'Apertura traqueal y nivel de la carina', metin: 'La tráquea del adulto mide en promedio 11–13 cm; comienza en el cartílago cricoides (C6) y se bifurca en la carina, detrás de la articulación esternomanubrial (T5). [[K7 s. 1026]]' },
          { x: 213, y: 368, ad: 'Manguito bronquial azul del TDL izquierdo', metin: 'Con una colocación correcta, el borde superior del manguito bronquial azul se ve justo por debajo de la carina, sin sobrepasarla; se infla (1–2 mL) hasta que desaparece la fuga, y el inflado excesivo puede causar rotura traqueobronquial. [[K7 s. 1030–1031]][[K7 s. 1033]]' },
          { x: 243, y: 416, ad: 'Punta endobronquial (TDL izq.)', metin: 'El bronquio principal izquierdo se separa de la tráquea con un ángulo más horizontal y suele dividirse en bronquios lobares superior e inferior unos 5 cm más allá de la carina; la punta debe quedar en el bronquio principal sin obstruir el orificio lobar. [[K7 s. 1026]][[K7 s. 1031]]' },
          { x: 433, y: 341, ad: 'Bronquio principal derecho y orificio del lóbulo superior', metin: 'El bronquio principal derecho es más ancho y más vertical; el bronquio del lóbulo superior derecho nace pronto, típicamente a 1–2,5 cm de la carina (a veces incluso directamente de la tráquea). [[K7 s. 1026]]' },
          { x: 483, y: 355, ad: 'Apertura lateral (portal) del TDL derecho', metin: 'El TDL derecho tiene un manguito modificado y una apertura lateral para ventilar el lóbulo superior derecho. Se recomienda el TDL derecho si una masa distorsiona el bronquio principal izquierdo o un aneurisma lo comprime, así como en la neumonectomía izquierda, el trasplante pulmonar unilateral izquierdo y la resección en manguito izquierda. [[K7 s. 1017]][[K7 s. 1026–1027]]' },
          { x: 452, y: 432, ad: 'Punta del TDL derecho en el bronquio intermediario', metin: 'El bronquio derecho se divide en ramas para los lóbulos superior, medio e inferior; la colocación del TDL derecho se confirma pasando el fibrobroncoscopio por la luz endobronquial hasta ver la apertura lateral alineada con el orificio del lóbulo superior. [[K7 s. 1026]][[K7 s. 1031]]' },
          { x: 842, y: 192, ad: 'Tubo endotraqueal de luz única', metin: 'Usado junto con un bloqueador bronquial, no requiere cambio por un tubo estándar si el paciente va a seguir intubado en el postoperatorio; también es una buena opción en pacientes críticos intubados, con intubación difícil o con traqueostomía. [[K7 s. 1033–1034]]' },
          { x: 856, y: 298, ad: 'Catéter bloqueador bronquial (7F / 9F)', metin: 'Por su luz interna de 1,4 mm de diámetro pasa una guía de nailon que sale distalmente en forma de lazo de alambre; por la pequeña luz central el pulmón se colapsa lentamente o a veces de forma incompleta, y la aspiración de secreciones es difícil. [[K7 s. 1033–1034]]' },
          { x: 883, y: 388, ad: 'Manguito bloqueador esférico (4–8 mL)', metin: 'El manguito de alto volumen y baja presión puede ser esférico (facilita el bloqueo derecho) o elíptico; tras avanzar el FBC más allá del orificio bronquial y guiar el bloqueador hasta su posición, se infla el manguito con 4–8 mL de aire y se vuelve a comprobar la posición en decúbito lateral. [[K7 s. 1033–1034]]' }
        ]
      }
    ]
  });

  /* ---------- 5) DLT yerleştirme, klempleme, FOB ve malpozisyon (Şekil 25–5…25–9) ---------- */
  /* Trakeobronşiyal ağaç, önden görünüm (hastanın sağı solda). Birim ≈ 1 mm; karina (0,0).
     Sağ ana bronş daha geniş ve dik, üst lob ağzı karinadan ≈ 2 cm; sol ana bronş daha yatay, ≈ 5 cm sonra ikiye ayrılır (K7 s. 1026). */
  const AG = {
    rmb: { p: [ [0, 0], [-12, 18] ], w: [16, 12] },
    bi: { p: [ [-12, 18], [-22, 46], [-24, 58] ], w: [12, 8.5], ust: 'rmb' },
    rml: { p: [ [-24, 58], [-10, 84] ], w: [8, 5], ust: 'rmb' },
    rll: { p: [ [-24, 58], [-34, 90], [-36, 106] ], w: [9, 6], ust: 'rmb' },
    rll2: { p: [ [-33, 86], [-52, 104] ], w: [6, 3.5], ust: 'rmb' },
    rul: { p: [ [-12, 18], [-30, 8] ], w: [10, 7], ust: 'rmb' },
    rul1: { p: [ [-30, 8], [-38, -12] ], w: [6, 3.5], ust: 'rul' },
    rul2: { p: [ [-30, 8], [-56, -2] ], w: [6, 3.5], ust: 'rul' },
    rul3: { p: [ [-30, 8], [-52, 22] ], w: [6, 3.5], ust: 'rul' },
    lmb: { p: [ [0, 0], [36, 34] ], w: [14, 10] },
    lul: { p: [ [36, 34], [54, 20] ], w: [10, 7], ust: 'lmb' },
    lul1: { p: [ [54, 20], [58, -4] ], w: [6, 3.5], ust: 'lul' },
    lul2: { p: [ [54, 20], [78, 14] ], w: [6, 3.5], ust: 'lul' },
    lul3: { p: [ [54, 20], [72, 42] ], w: [6, 3.5], ust: 'lul' },
    lll: { p: [ [36, 34], [46, 66], [48, 104] ], w: [9, 6], ust: 'lmb' },
    lll2: { p: [ [46, 68], [66, 100] ], w: [6, 3.5], ust: 'lmb' }
  };
  const blokMu = (ad, blok) => { let a = ad; while (a) { if (blok.indexOf(a) >= 0) return true; a = AG[a] && AG[a].ust; } return false; };

  function agac(S, ox, oy, k, T, o) {
    o = o || {};
    const blok = o.blok || [];
    const tr = (pts) => pts.map((q) => [ox + q[0] * k, oy + q[1] * k]);
    const trak = tr([ [0, -T], [0, 0] ]);
    let dis = P(S, D(trak), { renk: 'crit', w: 20 * k });
    let ic = P(S, D(trak), { renk: 'crit-soft', w: 15 * k });
    Object.keys(AG).forEach((ad) => {
      const g = AG[ad], pts = tr(g.p);
      dis += P(S, D(pts), { renk: 'crit', w: g.w[0] * k });
      ic += P(S, D(pts), { renk: 'crit-soft', w: g.w[1] * k });
      if (blokMu(ad, blok)) ic += P(S, D(pts), { renk: 'ink', w: g.w[1] * k, op: 0.28 });
    });
    let halka = '';
    for (let yy = -T + 8; yy < -6; yy += 9) halka += P(S, `M${r1(ox - 8.5 * k)} ${r1(oy + yy * k)} q${r1(8.5 * k)} ${r1(3 * k)} ${r1(17 * k)} 0`, { renk: 'crit', w: 1.2, op: 0.45 });
    return `<g style="opacity:.82">${dis}</g>${ic}${halka}`;
  }
  /* akciğer siluetleri (önden), s = şişme oranı */
  function akcOn(S, ox, oy, k, sR, sL, o) {
    o = o || {};
    const sc = (pts, hx, sca) => pts.map((q) => [ox + (hx + (q[0] * 1.18 - hx) * sca) * k, oy + (30 + (q[1] * 1.12 - 30) * sca) * k]);
    const yolu = (pp) => `M${r1(pp[0][0])} ${r1(pp[0][1])} C${pp.slice(1, 4).map((q) => r1(q[0]) + ' ' + r1(q[1])).join(' ')} C${pp.slice(4, 7).map((q) => r1(q[0]) + ' ' + r1(q[1])).join(' ')} C${pp.slice(7, 10).map((q) => r1(q[0]) + ' ' + r1(q[1])).join(' ')} C${pp.slice(10, 13).map((q) => r1(q[0]) + ' ' + r1(q[1])).join(' ')} Z`;
    const R = [ [-10, -40], [-34, -54], [-74, -30], [-86, 22], [-98, 66], [-96, 108], [-84, 120], [-66, 128], [-38, 114], [-18, 118], [-8, 100], [-4, 40], [-10, -40] ];
    const L = [ [10, -40], [32, -54], [70, -30], [82, 22], [94, 66], [92, 108], [82, 120], [64, 128], [46, 116], [28, 120], [20, 96], [8, 50], [10, -40] ];
    return P(S, yolu(sc(R, -20, sR)), { dolgu: o.rD || 'basic-soft', renk: o.rC || 'basic', w: 1.4, op: 0.75, kesik: o.rK })
      + P(S, yolu(sc(L, 20, sL)), { dolgu: o.lD || 'basic-soft', renk: o.lC || 'basic', w: 1.4, op: 0.75, kesik: o.lK });
  }
  const LB = 44; /* bronşiyal kol uzunluğu (trakeal açıklık → uç) */
  function dltCiz(S, rota, s, k, ox, oy, o) {
    o = o || {};
    const tr = (pts) => pts.map((q) => [ox + q[0] * k, oy + q[1] * k]);
    let out = '';
    const govde = kes(rota, 0, Math.max(0, s - LB)), kol = kes(rota, Math.max(0, s - LB), s);
    if (s - LB - 38 > 0) out += P(S, D(tr(kes(rota, Math.max(0, s - LB - 56), s - LB - 38))), { renk: 'muted', w: 21 * k, op: 0.45 });
    if (govde.length > 1) out += boru(S, tr(govde), 'muted', 'paper', 13 * k, 9.5 * k) + P(S, D(tr(govde)), { renk: 'muted', w: 1, op: 0.7 });
    if (kol.length > 1) out += boru(S, tr(kol), 'muted', 'paper', 8.5 * k, 5.5 * k);
    if (s > 22) out += P(S, D(tr(kes(rota, s - 21, s - 9))), { renk: 'basic', w: 12 * k, op: 0.92 });
    return out;
  }
  function liste(S, x, y, w, dy, items, aktif) {
    let s = '';
    items.forEach((it, k) => {
      const on = k === aktif, yy = y + k * dy;
      if (on) s += S.kutu(x - 8, yy - 17, w, 25, { dolgu: 'accent-soft', renk: 'accent', r: 6, w: 1.2 });
      s += S.t(x, yy, it, { c: on ? 'b k' : 'k m' });
    });
    return s;
  }

  const FOB_AD = [
    {
      ad: 'Colocación (90°)',
      metin: 'Con una pala MacIntosh curva (o un videolaringoscopio) se avanza con la curvatura distal mirando hacia delante; tras pasar las cuerdas vocales se gira 90° hacia el bronquio objetivo (~29 cm o guiado por FBC). En la intubación difícil, el TDL colocado con un intercambiador de tubo suele entrar en el bronquio derecho. [[K7 s. 1028–1029]]'
    },
    {
      ad: 'Protocolo de pinzamiento',
      metin: 'Se infla el manguito traqueal (5–10 mL) y se comprueba que hay ruidos respiratorios en ambos lados; se infla el manguito bronquial (1–2 mL) y se pinzan sucesivamente la luz traqueal y la bronquial. Con la posición correcta, al pinzar la luz traqueal solo se oyen ruidos respiratorios en el lado izquierdo y, al pinzar la luz bronquial, solo en el derecho. [[K7 s. 1030–1031]]'
    },
    {
      ad: 'Confirmación con FBC',
      metin: 'La mayoría de los TDL admiten un broncoscopio de 3,6–4,2 mm. En el TDL izquierdo se ven, por la luz traqueal, la carina y el borde superior del manguito bronquial azul justo por debajo de ella; en el TDL derecho se confirma, por la luz endobronquial, la alineación de la apertura lateral con el orificio del bronquio del lóbulo superior derecho. Es imprescindible repetir la comprobación en decúbito lateral. [[K7 s. 1031–1032]]'
    },
    {
      ad: '3 malposiciones clásicas',
      metin: 'En la malposición el pulmón no se colapsa, la distensibilidad parece baja y el volumen corriente espirado disminuye. El TDL izquierdo puede estar demasiado distal (obstruye el orificio lobar), demasiado proximal (el manguito queda sobre la carina y obstruye la tráquea; desinflar el manguito ayuda al diagnóstico) o por error en el bronquio derecho. [[K7 s. 1032]]'
    },
    {
      ad: 'Recolocación del TDL mal dirigido',
      metin: 'Si el tubo ha entrado en el bronquio equivocado: (1) se pasa el FBC por la luz bronquial hasta la punta del tubo; (2) tubo y FBC se retiran juntos hasta justo por encima de la carina; (3) solo el FBC se avanza al bronquio correcto; (4) el TDL se desliza con suavidad sobre el FBC, que actúa como estilete. [[K7 s. 1033]]'
    }
  ];

  /* 1) Yerleştirme: glottiste konkavite önde → 90° sola → sol bronşa (Şekil 25–7) */
  function fob1(S, t) {
    const dar = S.dar, T = 100, k = dar ? 1.2 : 1.35, ox = dar ? 150 : 220, oy = dar ? 152 : 162;
    const rota = [ [0, -T - 14], [0, -14], [4, -2], [16, 14], [28, 26] ], L = uzunluk(rota), sK = 28;
    const tc = RM ? 9.5 : t % 10;
    let sD, rot, faz;
    if (tc < 3) { sD = lerp(3, sK, ease(tc / 3)); rot = 0; faz = 0; }
    else if (tc < 5) { sD = sK; rot = 90 * ease((tc - 3) / 2); faz = 1; }
    else { sD = lerp(sK, L, ease((tc - 5) / 4)); rot = 90; faz = 2; }
    let s = agac(S, ox, oy, k, T);
    /* glottis: vokal kordlar */
    const gy = oy - T * k;
    s += P(S, `M${r1(ox - 10 * k)} ${r1(gy - 5)} L${r1(ox - 2 * k)} ${r1(gy)} L${r1(ox - 10 * k)} ${r1(gy + 5)} Z M${r1(ox + 10 * k)} ${r1(gy - 5)} L${r1(ox + 2 * k)} ${r1(gy)} L${r1(ox + 10 * k)} ${r1(gy + 5)} Z`, { dolgu: 'crit', renk: 'crit', w: 1, op: 0.8 });
    s += S.t(ox - 18 * k, gy + 5, 'Cuerdas vocales', { a: 'end', c: 'k m' });
    s += S.ok([ [ox - 52 * k, oy - 34 * k], [ox - 4, oy - 3] ], { renk: 'muted', w: 1.3 }) + S.t(ox - 54 * k, oy - 38 * k, 'Carina', { a: 'end', c: 'k m' });
    s += dltCiz(S, rota, sD, k, ox, oy);
    if (faz < 2) {
      const uc = kes(rota, sD, sD)[0], ux = ox + uc[0] * k, uy = oy + uc[1] * k, kanca = 9 * k * Math.sin(rot * PI / 180);
      s += P(S, `M${r1(ux)} ${r1(uy)} l${r1(kanca)} ${r1(5 * k)}`, { renk: 'muted', w: 7 * k }) + P(S, `M${r1(ux)} ${r1(uy)} l${r1(kanca)} ${r1(5 * k)}`, { renk: 'paper', w: 4.5 * k });
      if (rot < 30) s += elips(S, ux, uy + 3, 5 * k, 2.6 * k, { dolgu: 'basic-soft', renk: 'muted', w: 1.2 });
    }
    /* uç yönü: kesit (hastanın ayak ucundan bakış, ön yukarıda) */
    const ix = dar ? 316 : 500, iy = dar ? 56 : 86, ir = dar ? 36 : 46;
    s += S.daire(ix, iy, ir, { dolgu: 'paper', renk: 'line', w: 1.4 }) + S.daire(ix, iy, ir * 0.42, { dolgu: 'basic-soft', renk: 'muted', w: 1.2 });
    const a = (-90 + rot) * PI / 180;
    s += S.ok([ [ix, iy], [ix + Math.cos(a) * ir * 0.82, iy + Math.sin(a) * ir * 0.82] ], { renk: 'accent', w: 3 });
    s += S.t(ix, iy - ir - 6, 'Ant.', { a: 'middle', c: 'k b' }) + S.t(ix + ir + 5, iy + 5, 'Izq.', { c: 'k b' });
    s += S.t(ix, iy + ir + 18, 'Sentido de la curva distal', { a: 'middle', c: 'k m' });
    if (faz === 1 || faz === 2) s += S.t(ix - ir - 6, iy + 5, Math.round(rot) + '°', { a: 'end', c: 'b', renk: 'accent' });
    const it = ['A · Concavidad anterior, hacia la glotis', 'B · Girar 90° hacia el bronquio objetivo', 'C · Avanzar hasta la resistencia'];
    s += dar ? liste(S, 28, 340, 324, 28, it, faz) : liste(S, 420, 200, 214, 30, it, faz);
    if (faz === 2 && (tc > 8.6)) s += S.rozet(dar ? 190 : 526, dar ? 440 : 302, '≈ 29 cm (dientes)', { dolgu: 'ok-soft', renk: 'ok' });
    return s;
  }

  /* 2) Bronşiyal lümen klempli: sol akciğer söner, sağ ventile (Şekil 25–8) */
  function fob2(S, t) {
    const dar = S.dar, T = 96, k = dar ? 1.0 : 1.15, ox = dar ? 190 : 320, oy = dar ? 200 : 182, b = nefes(t, 4);
    const tr = (q) => [ox + q[0] * k, oy + q[1] * k];
    const rota = [ [0, -T - 24], [0, -14], [4, -2], [16, 14], [28, 26] ], L = uzunluk(rota);
    let s = akcOn(S, ox, oy, k, 0.94 + 0.07 * b, 0.66, { lD: 'warn-soft', lC: 'warn', lK: true });
    s += agac(S, ox, oy, k, T) + dltCiz(S, rota, L, k, ox, oy);
    /* Y bağlantı: trakeal kol (sol üst), bronşiyal kol (sağ üst) */
    const j = [0, -T - 24], kT = [ [-34, -T - 62], [-10, -T - 40], j ], kB = [ [34, -T - 62], [10, -T - 40], j ];
    s += boru(S, kT.map(tr), 'muted', 'paper', 9 * k, 6 * k) + boru(S, kB.map(tr), 'muted', 'paper', 9 * k, 6 * k);
    const km = tr([22, -T - 51]);
    s += P(S, `M${r1(km[0] - 12)} ${r1(km[1] - 10)} L${r1(km[0] + 4)} ${r1(km[1] + 8)} M${r1(km[0] - 5)} ${r1(km[1] - 15)} L${r1(km[0] + 11)} ${r1(km[1] + 3)}`, { renk: 'ink', w: 3.6 });
    const t1 = tr([-34, -T - 62]), t2 = tr([34, -T - 62]);
    s += S.t(t1[0] - 8, t1[1] + 6, 'Rama traqueal', { a: 'end', c: 'k b' }) + S.t(t2[0] + 8, t2[1] + 6, 'Rama bronquial · pinzada', { c: 'k b', renk: 'crit' });
    /* gaz: trakeal kol → trakeal açıklık → sağ akciğer */
    const ac = kes(rota, L - LB, L - LB)[0];
    const yol = [ [-34, -T - 62], [-10, -T - 40], j, [ac[0] - 3, ac[1]], [-12, 18], [-24, 58], [-34, 90] ].map(tr);
    s += S.akis(yol, t, { renk: 'accent', n: 5, hiz: 0.35, r: 3.6, ters: (t % 4) >= 2 });
    const sol = ['Lado abierto (dcho.)', 'Hay ruidos'], sag = ['Lado pinzado (izq.)', 'Sin ruidos'];
    if (dar) {
      s += S.t(14, 372, sol, { c: 'k', lh: 19 }) + S.t(200, 372, sag, { c: 'k', lh: 19, renk: 'warn' });
    } else {
      s += S.t(18, 150, sol, { c: 'k', lh: 20 }) + S.t(468, 150, sag, { c: 'k', lh: 20, renk: 'warn' });
    }
    return s;
  }

  /* 3) Bronkoskopik görünümler (Şekil 25–9) */
  function gorus1(S, cx, cy, R) {
    const id = 'kl06a-g1';
    let s = `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs><g clip-path="url(#${id})">`;
    s += S.daire(cx, cy, R, { dolgu: 'var(--kl06a-mukoza)', renk: 'none' });
    for (let i = 0; i < 4; i++) {
      const rx = R * (1.05 - i * 0.17), ry = R * (0.82 - i * 0.13), yy = cy - R * 0.05 + i * R * 0.04;
      s += P(S, `M${r1(cx - rx)} ${r1(yy)} A${r1(rx)} ${r1(ry)} 0 0 1 ${r1(cx + rx)} ${r1(yy)}`, { renk: 'var(--kl06a-halka)', w: R * 0.06, op: 0.7 });
    }
    for (let i = -3; i <= 3; i++) s += P(S, `M${r1(cx + i * R * 0.16)} ${r1(cy + R)} L${r1(cx + i * R * 0.07)} ${r1(cy + R * 0.62)}`, { renk: 'var(--kl06a-halka)', w: 1.5, op: 0.6 });
    /* hastanın sağı görüntünün sağında (baş ucundan bakış, ön yukarıda) */
    s += elips(S, cx + R * 0.36, cy + R * 0.14, R * 0.27, R * 0.33, { dolgu: 'var(--kl06a-delik)', don: 8 });
    s += elips(S, cx - R * 0.36, cy + R * 0.16, R * 0.27, R * 0.31, { dolgu: 'var(--kl06a-delik)', don: -14 });
    s += elips(S, cx - R * 0.37, cy + R * 0.2, R * 0.2, R * 0.22, { dolgu: 'var(--kl06a-tup)', renk: 'var(--kl06a-halka)', w: 1.5, don: -14 });
    s += elips(S, cx - R * 0.37, cy + R * 0.21, R * 0.12, R * 0.13, { dolgu: 'var(--kl06a-delik)', don: -14 });
    s += P(S, `M${r1(cx - R * 0.6)} ${r1(cy + R * 0.02)} Q${r1(cx - R * 0.37)} ${r1(cy - R * 0.14)} ${r1(cx - R * 0.14)} ${r1(cy + R * 0.04)}`, { renk: 'var(--kl06a-kaf)', w: R * 0.07 });
    s += P(S, `M${r1(cx - R * 0.02)} ${r1(cy - R * 0.1)} L${r1(cx)} ${r1(cy + R * 0.5)}`, { renk: 'var(--kl06a-parlak)', w: 3, op: 0.9 });
    s += '</g>' + S.daire(cx, cy, R, { dolgu: 'none', renk: 'ink', w: 5 });
    s += S.t(cx + R * 0.36, cy + R * 0.2, 'Dcha.', { a: 'middle', c: 'b k', renk: 'var(--kl06a-yazi)' });
    s += S.t(cx - R * 0.37, cy - R * 0.2, 'Izq.', { a: 'middle', c: 'b k', renk: 'var(--kl06a-yazi2)' });
    s += S.ok([ [cx + 30, cy - R - 12], [cx + 4, cy - R * 0.14] ], { renk: 'accent', w: 1.6 }) + S.t(cx + 34, cy - R - 10, 'Carina', { c: 'b k', renk: 'accent' });
    return s;
  }
  function gorus2(S, cx, cy, R) {
    const id = 'kl06a-g2';
    let s = `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs><g clip-path="url(#${id})">`;
    s += S.daire(cx, cy, R, { dolgu: 'var(--kl06a-tup)', renk: 'none' });
    for (let i = 0; i < 10; i++) { const a = i * PI / 5; s += P(S, `M${r1(cx + Math.cos(a) * R)} ${r1(cy + Math.sin(a) * R)} L${r1(cx + Math.cos(a) * R * 0.3)} ${r1(cy + Math.sin(a) * R * 0.3)}`, { renk: 'var(--kl06a-halka)', w: 1, op: 0.35 }); }
    s += S.daire(cx, cy, R * 0.5, { dolgu: 'none', renk: 'var(--kl06a-halka)', w: 1.2 });
    s += elips(S, cx - R * 0.08, cy + R * 0.08, R * 0.24, R * 0.22, { dolgu: 'var(--kl06a-mukoza)' });
    s += elips(S, cx - R * 0.08, cy + R * 0.08, R * 0.15, R * 0.14, { dolgu: 'var(--kl06a-delik)' });
    /* yan açıklık ve içinden görülen sağ üst lob ağzı */
    const px = cx + R * 0.58;
    s += elips(S, px, cy - R * 0.04, R * 0.26, R * 0.4, { dolgu: 'var(--kl06a-mukoza)', renk: 'var(--kl06a-halka)', w: 2.5 });
    s += elips(S, px, cy - R * 0.04, R * 0.16, R * 0.26, { dolgu: 'var(--kl06a-delik)' });
    [ [0, -0.12], [-0.06, 0.06], [0.06, 0.07] ].forEach(([dx, dy]) => { s += elips(S, px + dx * R, cy + dy * R, R * 0.045, R * 0.06, { dolgu: 'var(--kl06a-mukoza)', op: 0.55 }); });
    s += '</g>' + S.daire(cx, cy, R, { dolgu: 'none', renk: 'ink', w: 5 });
    s += S.ok([ [cx + R * 0.2, cy - R - 12], [px - 4, cy - R * 0.38] ], { renk: 'accent', w: 1.6 }) + S.t(cx + R * 0.16, cy - R - 10, 'Orificio del LSD', { a: 'end', c: 'b k', renk: 'accent' });
    return s;
  }
  function fob3(S) {
    const dar = S.dar;
    if (dar) {
      return gorus1(S, 190, 112, 82) + S.t(190, 218, 'TDL izquierdo · por la luz traqueal', { a: 'middle', c: 'b k' }) + S.t(190, 238, 'Manguito azul justo bajo la carina', { a: 'middle', c: 'k m' })
        + gorus2(S, 190, 348, 82) + S.t(190, 452, 'TDL derecho · por la luz endobronquial', { a: 'middle', c: 'b k' }) + S.t(190, 472, 'Apertura alineada con el orificio del LSD', { a: 'middle', c: 'k m' });
    }
    return gorus1(S, 165, 148, 104) + S.t(165, 280, 'TDL izquierdo · por la luz traqueal', { a: 'middle', c: 'b k' }) + S.t(165, 300, 'Manguito azul justo bajo la carina', { a: 'middle', c: 'k m' })
      + gorus2(S, 480, 148, 104) + S.t(480, 280, 'TDL derecho · por la luz endobronquial', { a: 'middle', c: 'b k' }) + S.t(480, 300, 'Apertura alineada con el orificio del LSD', { a: 'middle', c: 'k m' });
  }

  /* 4) Sol DLT malpozisyonları */
  const MAL = [
    { ad: 'Correcto', renk: 'ok', rota: [ [0, -78], [0, -14], [4, -2], [16, 14], [28, 26] ], s: null, blok: [], not: ['Manguito azul justo', 'bajo la carina'] },
    { ad: 'Demasiado distal', renk: 'warn', rota: [ [0, -78], [0, -14], [4, -2], [16, 14], [36, 34], [41, 45] ], s: null, blok: ['lul'], not: ['Manguito ocluye', 'orificio del LSI'] },
    { ad: 'Demasiado proximal', renk: 'crit', rota: [ [0, -78], [0, -14], [4, -2], [16, 14], [28, 26] ], s: 72, blok: ['rmb'], not: ['Manguito sobre la carina,', 'obstruye la luz traqueal'] },
    { ad: 'En bronquio dcho.', renk: 'basic', rota: [ [0, -78], [0, -14], [-4, -2], [-10, 14], [-18, 32] ], s: null, blok: [], not: ['Rama bronquial', 'en el lado erróneo'] }
  ];
  function fob4(S) {
    const dar = S.dar;
    let s = '';
    MAL.forEach((c, i) => {
      const k = dar ? 0.78 : 0.92, ox = dar ? 100 + (i % 2) * 182 : 82 + i * 158, oy = dar ? 108 + Math.floor(i / 2) * 242 : 132;
      const ty = dar ? oy - 86 : 26;
      s += S.t(ox, ty, c.ad, { a: 'middle', c: 'b', renk: c.renk });
      s += agac(S, ox, oy, k, 64, { blok: c.blok });
      s += dltCiz(S, c.rota, c.s == null ? uzunluk(c.rota) : c.s, k, ox, oy);
      const ny = dar ? oy + 104 : 266;
      s += S.t(ox, ny, c.not, { a: 'middle', c: 'k', lh: 17 });
    });
    return s;
  }

  /* 5) Yanlış bronştan FOB ile düzeltme */
  function fob5(S, t) {
    const dar = S.dar, T = 110, k = dar ? 1.12 : 1.2, ox = dar ? 190 : 230, oy = dar ? 196 : 182;
    const R = [ [0, -T - 40], [0, -14], [-4, -2], [-10, 14], [-18, 32] ], Lr = [ [0, -T - 40], [0, -14], [4, -2], [16, 14], [28, 26] ];
    const sR = uzunluk(R), sL = uzunluk(Lr), sC = T + 26 + 2;
    const tc = RM ? 11.5 : t % 12, faz = Math.min(3, Math.floor(tc / 3)), u = ease((tc - faz * 3) / 2.4);
    let rota, sT, fRota, sF;
    if (faz === 0) { rota = R; sT = sR; fRota = R; sF = lerp(sR - 40, sR + 6, u); }
    else if (faz === 1) { rota = R; sT = lerp(sR, sC, u); fRota = R; sF = sT + 6; }
    else if (faz === 2) { rota = Lr; sT = sC; fRota = Lr; sF = lerp(sC + 6, sL + 14, u); }
    else { rota = Lr; sT = lerp(sC, sL, u); fRota = Lr; sF = sL + 14; }
    const fr = fRota.concat([ [fRota[fRota.length - 1][0] * 1.5, fRota[fRota.length - 1][1] * 1.5] ]);
    let s = agac(S, ox, oy, k, T) + dltCiz(S, rota, sT, k, ox, oy);
    const fp = kes(fr, 0, sF).map((q) => [ox + q[0] * k, oy + q[1] * k]);
    s += P(S, D(fp), { renk: 'ink', w: 3.4, op: 0.85 });
    const uc = fp[fp.length - 1];
    s += S.daire(uc[0], uc[1], 4, { dolgu: 'warn', renk: 'paper', w: 1.2 });
    s += S.ok([ [ox - 52 * k, oy - 34 * k], [ox - 4, oy - 3] ], { renk: 'muted', w: 1.3 }) + S.t(ox - 54 * k, oy - 38 * k, 'Carina', { a: 'end', c: 'k m' });
    const it = ['1 · FBC a la punta', '2 · Ambos por encima de la carina', '3 · Solo FBC al bronquio izq.', '4 · TDL sobre el FBC'];
    s += dar ? liste(S, 40, 352, 300, 28, it, faz) : liste(S, 430, 110, 204, 34, it, faz);
    s += S.t(dar ? 190 : 526, dar ? 470 : 268, 'FBC = guía (estilete)', { a: 'middle', c: 'k m' });
    return s;
  }

  VIZ.kl06a_fob = (el) => SEKIL.adim(el, {
    baslik: 'Colocación del TDL, pinzamiento, imagen broncoscópica y malposición',
    vb: [640, 330], vbDar: [380, 484], hareket: true, oto: false,
    adimlar: [fob1, fob2, fob3, fob4, fob5].map((fn, idx) => ({ ad: FOB_AD[idx].ad, metin: FOB_AD[idx].metin, ciz: (S, t) => fn(S, t) }))
  });
})();
