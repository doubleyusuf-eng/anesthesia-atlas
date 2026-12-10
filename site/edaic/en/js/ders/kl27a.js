(function () {
  'use strict';
  const VIZ = window.VIZ;
  const TAU = Math.PI * 2;

  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, fill, stroke, w, ek) => `<path d="${d}" style="fill:${S.renk(fill)};stroke:${S.renk(stroke)};stroke-width:${w == null ? 1.6 : w}${ek || ''}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const EL = (S, cx, cy, rx, ry, fill, stroke, w) => `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(fill)};stroke:${S.renk(stroke)};stroke-width:${w == null ? 1.6 : w}"/>`;
  const G = (s, tr, op) => `<g${tr ? ` transform="${tr}"` : ''}${op != null ? ` opacity="${op}"` : ''}>${s}</g>`;
  const mod = (a, n) => ((a % n) + n) % n;
  const bez = (a, b, c, d, n = 24) => Array.from({ length: n + 1 }, (_, i) => {
    const u = i / n, v = 1 - u;
    return [v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c[0] + u * u * u * d[0], v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c[1] + u * u * u * d[1]];
  });
  const rz = (S, x, y, s, o = {}) => S.rozet(x, y, s, S.dar ? { ...o, w: String(s).length * 9 + 18 } : o);
  /* donut / pasta dilimi: açı 0..1, saat yönünde tepeden */
  function dilim(S, cx, cy, r0, r1, a0, a1, fill) {
    const pt = (r, a) => [cx + r * Math.sin(TAU * a), cy - r * Math.cos(TAU * a)];
    const big = a1 - a0 > 0.5 ? 1 : 0, f = S.f;
    const [x0, y0] = pt(r1, a0), [x1, y1] = pt(r1, a1);
    if (!r0) return P(S, `M${f(cx)} ${f(cy)} L${f(x0)} ${f(y0)} A${r1} ${r1} 0 ${big} 1 ${f(x1)} ${f(y1)} Z`, fill, 'paper', 1.5);
    const [x2, y2] = pt(r0, a1), [x3, y3] = pt(r0, a0);
    return P(S, `M${f(x0)} ${f(y0)} A${r1} ${r1} 0 ${big} 1 ${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)} A${r0} ${r0} 0 ${big} 0 ${f(x3)} ${f(y3)} Z`, fill, 'paper', 1.5);
  }
  /* fizyolojik izler (şematik dalga biçimleri) */
  function kapno(tau) {
    const ph = mod(tau, 4) / 4;
    if (ph < 0.4) return 0;
    if (ph < 0.46) return (ph - 0.4) / 0.06 * 0.88;
    if (ph < 0.92) return 0.88 + (ph - 0.46) / 0.46 * 0.12;
    if (ph < 0.97) return 1 - (ph - 0.92) / 0.05;
    return 0;
  }
  function pleth(tau) {
    const ph = mod(tau, 0.85) / 0.85;
    if (ph < 0.18) return Math.sin(ph / 0.18 * Math.PI / 2);
    const d = ph - 0.18;
    return Math.max(0, Math.exp(-d * 3.2) * (1 + 0.18 * Math.exp(-Math.pow((d - 0.24) / 0.06, 2))) - 0.06);
  }
  function iz(S, x0, x1, yb, amp, fn, n = 140) {
    const pts = [];
    for (let k = 0; k <= n; k++) { const u = k / n; pts.push([x0 + u * (x1 - x0), yb - amp * fn(u)]); }
    return pts;
  }

  /* =====================================================================
     1) Kaza zinciri ve temel ilkeler (4 adım, hareketli)
     ===================================================================== */
  const ZIN_AD = ['Accident chain', 'Monitoring trend', 'Allergy and latex', 'Occupational safety'];
  const ZIN_METIN = [
    'Each layer is a defence; the holes are coincidental circumstances, faulty judgement and technical error. Many anaesthetic deaths result from coincidental circumstances, wrong judgements and technical errors coming together (the accident chain); the three layers and their alignment are a schematic analogy. Most preventable events are due to human error rather than equipment failure. [[K7 s. 2320]]',
    'The capnogram waveform disappears and SpO₂ falls. The alarm symbol is schematic. The decline in deaths from respiratory events relative to deaths from cardiovascular events has been attributed to greater use of pulse oximetry and capnometry. [[K7 s. 2320]]',
    'True anaphylaxis is rare and anaphylactoid reactions are much more common; although their mechanisms differ, they cannot be distinguished clinically and are equally life-threatening. Latex allergy is markedly increased in spina bifida, spinal cord injury and congenital genitourinary anomalies; latex anaphylaxis in children is about 1 in 10,000. [[K7 s. 2320–2321]]',
    'Although there is no clear evidence of harm from trace gases, the OSHA limits remain N₂O <25 ppm and halogenated agent 0.5 ppm (2 ppm if used alone). A hollow needle is riskier than a solid surgical needle because it carries a larger inoculum. For radiation, shortening the time, using barriers and keeping away from the source are the essentials; anaesthesiology is high-risk for substance abuse. [[K7 s. 2321]]'
  ];
  function zinPeynir(S, t) {
    const dar = S.dar;
    const L = dar ? { xs: [105, 175, 245], w: 24, h: 170, y: 30, sk: 14, y0: 115, src: 32, hedef: 326, amp: 38, hr: 15 }
      : { xs: [190, 310, 430], w: 30, h: 190, y: 40, sk: 18, y0: 135, src: 60, hedef: 585, amp: 46, hr: 17 };
    const c = mod(t, 8);
    const g = c < 3.5 ? 1 : c < 4.5 ? 1 - (c - 3.5) : c < 6.5 ? 0 : Math.min(1, c - 6.5);
    const renkler = ['basic', 'warn', 'clin'];
    const off = [0, 2.1, 4.2].map((p, k) => L.amp * Math.sin(TAU * t / (5 + k) + p) * g);
    const cxAt = (k, yy) => L.xs[k] + L.w / 2 + L.sk * (1 - (yy - L.y) / L.h);
    const y0 = L.y0, sx = L.src;
    let s = P(S, `M${sx} ${y0 - 22} L${sx + 22} ${y0 + 16} L${sx - 22} ${y0 + 16} Z`, 'warn-soft', 'warn', 2)
      + S.t(sx, y0 + 11, '!', { a: 'middle', c: 'b', renk: 'warn' }) + S.t(sx, y0 + 42, 'Hazard', { a: 'middle', c: 'k b' });
    let blok = -1;
    L.xs.forEach((x, k) => {
      const hy = y0 + off[k];
      s += P(S, `M${x} ${L.y + L.h} L${x + L.w} ${L.y + L.h} L${x + L.w + L.sk} ${L.y} L${x + L.sk} ${L.y} Z`, renkler[k] + '-soft', renkler[k], 2);
      [[hy, L.hr], [L.y + 22, 9], [L.y + L.h - 20, 9]].forEach(([yy, r]) => { s += EL(S, cxAt(k, yy), yy, L.w * 0.3, r, 'paper', renkler[k], 1.4); });
      s += S.t(cxAt(k, L.y), L.y - 8, String(k + 1), { a: 'middle', c: 'b', renk: renkler[k] });
      if (blok < 0 && Math.abs(off[k]) > L.hr - 5) blok = k;
    });
    const zarar = blok < 0;
    const endX = zarar ? L.hedef - 26 : cxAt(blok, y0) - 6;
    s += S.ok([[sx + 26, y0], [endX, y0]], { renk: zarar ? 'crit' : 'ink', w: 2.6 }) + S.akis([[sx + 26, y0], [endX, y0]], t, { renk: zarar ? 'crit' : 'warn', n: 3, hiz: 0.6, r: 4 });
    if (zarar) {
      for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; s += S.cizgi([[L.hedef + 26 * Math.cos(a), y0 + 26 * Math.sin(a)], [L.hedef + 34 * Math.cos(a), y0 + 34 * Math.sin(a)]], { renk: 'crit', w: 2.4 }); }
    }
    s += S.daire(L.hedef, y0, 20, { dolgu: zarar ? 'crit-soft' : 'paper', renk: zarar ? 'crit' : 'ok', w: 2.4 })
      + S.t(L.hedef, y0 + (dar ? 52 : 50), dar ? 'Harm' : 'Patient harm', { a: 'middle', c: 'k b', renk: zarar ? 'crit' : 'muted' });
    s += rz(S, S.w / 2, L.y + L.h + 26, zarar ? 'Three errors aligned: harm' : 'Chain broken: no harm', { dolgu: zarar ? 'crit-soft' : 'ok-soft', renk: zarar ? 'crit' : 'ok' });
    const lej = ['Coincidental circumstance', 'Faulty judgement', 'Technical error'];
    lej.forEach((ad, k) => {
      const x = dar ? 40 : [40, 230, 450][k], y = dar ? L.y + L.h + 64 + k * 24 : 286;
      s += S.kutu(x - 22, y - 13, 16, 16, { dolgu: renkler[k] + '-soft', renk: renkler[k], r: 3 }) + S.t(x, y, `${k + 1} · ${ad}`, { c: 'k' });
    });
    return s;
  }
  function zinIzlem(S, t) {
    const dar = S.dar;
    const L = dar ? { bx: 10, by: 10, bw: 340, bh: 192, xa: 58, xb: 258, py: 92, pa: 40, cy: 170, ca: 48, nx: 300 }
      : { bx: 20, by: 24, bw: 370, bh: 238, xa: 78, xb: 300, py: 110, pa: 48, cy: 222, ca: 58, nx: 338 };
    const kop = (tau) => { const c = mod(tau, 12); return c >= 5 && c < 10.5; };
    let s = S.kutu(L.bx, L.by, L.bw, L.bh, { dolgu: 'chip', renk: 'line', r: 14, w: 2 })
      + S.kutu(L.bx + 12, L.by + 12, L.bw - 24, L.bh - 24, { dolgu: 'bg', renk: 'line', r: 6 });
    s += S.t(L.bx + 22, L.py + 16, 'Pleth', { c: 'k m' }) + S.t(L.bx + 22, L.cy + 16, 'CO₂', { c: 'k m' });
    const win = 6;
    const pp = iz(S, L.xa, L.xb, L.py, L.pa, (u) => pleth(t - (1 - u) * win), 160);
    const cp = iz(S, L.xa, L.xb, L.cy, L.ca, (u) => { const tau = t - (1 - u) * win; return kop(tau) ? 0 : kapno(tau); }, 160);
    s += S.cizgi(pp, { renk: 'ok', w: 2.2 }) + S.cizgi(cp, { renk: 'basic', w: 2.2 });
    s += S.cizgi([[L.xb, L.by + 16], [L.xb, L.by + L.bh - 16]], { renk: 'line', w: 1 });
    const c = mod(t, 12);
    const sp = c < 6 ? 1 : c < 10.5 ? 1 - 0.55 * Math.min(1, (c - 6) / 3) : 0.45 + 0.55 * Math.min(1, (c - 10.5) / 1.5);
    const alarm = c > 5.8 && c < 10.8;
    const gauge = (y, h, lvl, ad, renk) => S.t(L.nx, y - 8, ad, { a: 'middle', c: 'k b', renk })
      + S.kutu(L.nx - 10, y, 20, h, { dolgu: 'paper', renk: 'line', r: 3 })
      + S.kutu(L.nx - 10, y + h * (1 - lvl), 20, Math.max(0.5, h * lvl), { dolgu: renk, renk, r: 3 });
    s += gauge(L.py - L.pa + 8, L.pa + 2, sp, 'SpO₂', sp < 0.85 ? 'crit' : 'ok');
    s += gauge(L.cy - L.ca + 8, L.ca - 4, kop(t) ? 0 : 0.9, 'EtCO₂', kop(t) ? 'crit' : 'basic');
    if (alarm && (RM() || Math.sin(t * 8) > -0.3)) {
      const bx = L.xb - 40, by = L.by + 28;
      s += P(S, `M${bx - 11} ${by + 8} Q${bx - 11} ${by - 12} ${bx} ${by - 13} Q${bx + 11} ${by - 12} ${bx + 11} ${by + 8} L${bx + 14} ${by + 12} L${bx - 14} ${by + 12} Z`, 'crit-soft', 'crit', 2)
        + S.daire(bx, by + 15, 3.5, { dolgu: 'crit', renk: 'crit' })
        + S.t(bx + 22, by + 7, 'Alarm', { c: 'k b', renk: 'crit' });
    }
    // göreli pay (şematik)
    const bar = (x, y, w, h, sol, yatay) => yatay
      ? S.kutu(x, y, w * sol, h, { dolgu: 'basic', renk: 'basic', r: 2 }) + S.kutu(x + w * sol, y, w * (1 - sol), h, { dolgu: 'crit', renk: 'crit', r: 2 })
      : S.kutu(x, y + h * (1 - sol), w, h * sol, { dolgu: 'basic', renk: 'basic', r: 2 }) + S.kutu(x, y, w, h * (1 - sol), { dolgu: 'crit', renk: 'crit', r: 2 });
    if (dar) {
      s += S.t(10, 232, 'Share of events leading to death (schematic)', { c: 'k b' })
        + S.t(10, 263, 'Before', { c: 'k' }) + bar(72, 245, 270, 26, 0.6, true)
        + S.t(10, 305, 'After', { c: 'k' }) + bar(72, 287, 270, 26, 0.35, true)
        + S.kutu(12, 336, 14, 14, { dolgu: 'basic', renk: 'basic', r: 3 }) + S.t(32, 348, 'Respiratory', { c: 'k' })
        + S.kutu(160, 336, 14, 14, { dolgu: 'crit', renk: 'crit', r: 3 }) + S.t(180, 348, 'Cardiovascular', { c: 'k' })
        + S.t(10, 380, '"After": oximetry + capnometry widespread', { c: 'k m' });
    } else {
      s += S.t(520, 40, ['Share of events', 'leading to death (schematic)'], { a: 'middle', c: 'k b' })
        + bar(452, 80, 54, 160, 0.6, false) + bar(538, 80, 54, 160, 0.35, false)
        + S.t(479, 260, 'Before', { a: 'middle', c: 'k' }) + S.t(565, 260, 'After', { a: 'middle', c: 'k' })
        + S.ok([[512, 160], [532, 160]], { renk: 'muted', w: 1.6 })
        + S.kutu(424, 276, 14, 14, { dolgu: 'basic', renk: 'basic', r: 3 }) + S.t(444, 288, 'Respiratory', { c: 'k' })
        + S.kutu(530, 276, 14, 14, { dolgu: 'crit', renk: 'crit', r: 3 }) + S.t(550, 288, 'KV', { c: 'k' });
    }
    return s;
  }
  function art(ph) {
    if (ph < 0.12) return Math.sin(ph / 0.12 * Math.PI / 2);
    if (ph < 0.34) return 1 - (ph - 0.12) / 0.22 * 0.42;
    if (ph < 0.39) return 0.58 + (ph - 0.34) / 0.05 * 0.07;
    return 0.65 * (1 - (ph - 0.39) / 0.61 * 0.62);
  }
  function zinAlerji(S, t) {
    const dar = S.dar;
    const L = dar ? { a0: [20, 42], b0: [20, 118], m: [250, 80], mx: 20, my: 165, mw: 320, mh: 125, lx: 16, ly: 336, cap: 312 }
      : { a0: [30, 62], b0: [30, 206], m: [300, 120], mx: 320, my: 30, mw: 300, mh: 150, lx: 320, ly: 226, cap: 202 };
    const yolA = bez(L.a0, [L.a0[0] + 110, L.a0[1]], [L.m[0] - 110, L.m[1]], L.m);
    const yolB = bez(L.b0, [L.b0[0] + 110, L.b0[1]], [L.m[0] - 110, L.m[1]], L.m);
    let s = S.cizgi(yolB, { renk: 'warn-soft', w: 18 }) + S.cizgi(yolB, { renk: 'warn', w: 1.4 })
      + S.cizgi(yolA, { renk: 'clin-soft', w: 7 }) + S.cizgi(yolA, { renk: 'clin', w: 1.4 })
      + S.akis(yolA, t, { renk: 'clin', n: 1, hiz: 0.25, r: 3.5 }) + S.akis(yolB, t, { renk: 'warn', n: 7, hiz: 0.25, r: 4.5 });
    if (dar) {
      s += S.t(16, 22, 'Anaphylaxis · rare', { c: 'k b', renk: 'clin' }) + S.t(16, 150, 'Anaphylactoid · much more common', { c: 'k b', renk: 'warn' })
        + S.t(16, 85, 'Different mechanism', { c: 'k m' }) + S.ok([L.m, [L.m[0], L.my - 4]], { renk: 'ink', w: 2.4 });
    } else {
      s += S.t(30, 40, 'Anaphylaxis · rare', { c: 'b', renk: 'clin' }) + S.t(30, 242, 'Anaphylactoid · much more common', { c: 'b', renk: 'warn' })
        + S.t(30, 138, 'Different mechanism', { c: 'k m' }) + S.ok([L.m, [L.mx - 4, L.m[1]]], { renk: 'ink', w: 2.4 });
    }
    s += S.kutu(L.mx, L.my, L.mw, L.mh, { dolgu: 'chip', renk: 'line', r: 12, w: 2 }) + S.kutu(L.mx + 10, L.my + 10, L.mw - 20, L.mh - 20, { dolgu: 'bg', renk: 'line', r: 6 });
    const x0 = L.mx + 22, x1 = L.mx + L.mw - 22, yb = L.my + L.mh - 18, amp = L.mh - 46;
    const lvl = (tau) => { const c = mod(tau, 10); return c < 2.5 ? 1 : c < 5 ? 1 - 0.55 * (c - 2.5) / 2.5 : c < 8 ? 0.45 : 0.45 + 0.55 * (c - 8) / 2; };
    const ab = iz(S, x0, x1, yb, amp, (u) => { const tau = t - (1 - u) * 4; return lvl(tau) * (0.35 + 0.65 * art(mod(tau, 0.85) / 0.85)); }, 260);
    s += S.cizgi(ab, { renk: 'crit', w: 2.2 }) + S.t(L.mx + 20, L.my + 30, 'Arterial pressure', { c: 'k m' });
    s += S.t(dar ? 180 : L.mx + L.mw / 2, L.cap, 'Same clinical picture · equal danger', { a: 'middle', c: 'b' });
    const lat = ['Latex allergy markedly increased:', 'spina bifida · spinal cord injury ·', 'congenital genitourinary anomaly', 'Latex anaphylaxis in children ≈ 1/10,000'];
    s += S.t(L.lx, L.ly, lat, { c: 'k', lh: dar ? 19 : 18 });
    return s;
  }
  function zinMeslek(S, t) {
    const dar = S.dar;
    let s = '';
    // eser gaz göstergeleri
    const X0 = dar ? 16 : 20, X1 = dar ? 344 : 290;
    const Y = dar ? { tit: 20, n: 44, ns: 52, nt: 84, h: 108, hs: 116, ht: 148 } : { tit: 26, n: 50, ns: 58, nt: 88, h: 112, hs: 120, ht: 150 };
    const sx = (v, max) => X0 + (X1 - X0) * v / max;
    const olcek = (y, max, bolge) => bolge.map(([a, b, r]) => S.kutu(sx(a, max), y, sx(b, max) - sx(a, max), 12, { dolgu: r, renk: 'line', r: 0, w: 1 })).join('');
    s += S.t(X0, Y.tit, 'Trace gas upper limit (OSHA)', { c: 'k b' });
    s += S.t(X0, Y.n, 'N₂O (0–50 ppm)', { c: 'k' }) + olcek(Y.ns, 50, [[0, 25, 'ok-soft'], [25, 50, 'crit-soft']])
      + S.cizgi([[sx(25, 50), Y.ns - 4], [sx(25, 50), Y.ns + 16]], { renk: 'crit', w: 2.4 }) + S.t(sx(25, 50), Y.nt, '<25 ppm', { a: 'middle', c: 'k b', renk: 'crit' })
;
    s += S.t(X0, Y.h, 'Halogenated agent (0–3 ppm)', { c: 'k' }) + olcek(Y.hs, 3, [[0, 0.5, 'ok-soft'], [0.5, 2, 'warn-soft'], [2, 3, 'crit-soft']])
      + S.cizgi([[sx(0.5, 3), Y.hs - 4], [sx(0.5, 3), Y.hs + 16]], { renk: 'warn', w: 2.4 }) + S.cizgi([[sx(2, 3), Y.hs - 4], [sx(2, 3), Y.hs + 16]], { renk: 'crit', w: 2.4 })
      + S.t(sx(0.5, 3), Y.ht, '0,5', { a: 'middle', c: 'k b', renk: 'warn' }) + S.t(sx(2, 3), Y.ht, '2 (if used alone)', { a: 'middle', c: 'k b', renk: 'crit' })
;
    // iğneler
    const N = dar ? { tit: 174, y: 192, x0: 16, x1: 262, lab: 222, ay: 246, ax0: 20, ax1: 150, alab: [168, 250] } : { tit: 182, y: 204, x0: 20, x1: 250, lab: 236, ay: 268, ax0: 30, ax1: 190, alab: [20, 294] };
    s += S.t(N.x0, N.tit, 'Needle-stick injury', { c: 'k b' });
    s += S.kutu(N.x0, N.y - 10, 38, 20, { dolgu: 'chip', renk: 'muted', r: 4 })
      + S.kutu(N.x0 + 38, N.y - 5, N.x1 - N.x0 - 38, 10, { dolgu: 'paper', renk: 'muted', r: 1 })
      + S.cizgi([[N.x0 + 40, N.y], [N.x1 - 4, N.y]], { renk: 'crit', w: 3.2 })
      + P(S, `M${N.x1} ${N.y - 5} L${N.x1 + 24} ${N.y + 5} L${N.x1} ${N.y + 5} Z`, 'paper', 'muted', 1.4)
      + S.t(N.x0, N.lab, dar ? 'Hollow needle: large inoculum' : 'Hollow (hypodermic): larger inoculum', { c: 'k' });
    s += P(S, `M${N.ax0} ${N.ay} Q${(N.ax0 + N.ax1) / 2} ${N.ay - 30} ${N.ax1} ${N.ay}`, 'none', 'muted', 4)
      + P(S, `M${N.ax1} ${N.ay} l4 6`, 'none', 'muted', 3)
      + S.t(N.alab[0], N.alab[1], dar ? 'Solid surgical needle' : 'Solid (surgical) needle: lower risk', { c: 'k' });
    // radyasyon
    const R = dar ? { tit: [16, 278], tx: 40, ty: 336, bx: 200, by0: 302, by1: 368, dx: 318, lab: 388, rmax: 300, hx: 120, hy: 296 }
      : { tit: [340, 26], tx: 370, ty: 150, bx: 506, by0: 74, by1: 226, dx: 600, lab: 250, rmax: 260, hx: 372, hy: 66 };
    s += S.t(R.tit[0], R.tit[1], 'Radiation: time · barrier · distance', { c: 'k b' });
    const cx = R.tx + 20, cy = R.ty;
    for (let k = 0; k < 5; k++) {
      const r = mod(t * 40 + k * (R.rmax / 5), R.rmax) + 12;
      const op = Math.max(0, 1 - r / R.rmax);
      const segs = []; let cur = [];
      for (let a = -50; a <= 50; a += 4) {
        const x = cx + r * Math.cos(a * Math.PI / 180), y = cy + r * Math.sin(a * Math.PI / 180);
        const gizli = (x > R.bx - 2 && y > R.by0 && y < R.by1) || y < (dar ? 290 : 50) || y > (dar ? 372 : 252);
        if (gizli || x > (dar ? 352 : 632)) { if (cur.length > 1) segs.push(cur); cur = []; } else cur.push([x, y]);
      }
      if (cur.length > 1) segs.push(cur);
      s += G(segs.map((q) => S.cizgi(q, { renk: 'warn', w: 2 })).join(''), '', S.f(op));
    }
    s += S.kutu(R.tx - 18, R.ty - 26, 40, 52, { dolgu: 'chip', renk: 'ink', r: 8, w: 1.8 }) + S.kutu(R.tx + 18, R.ty - 10, 8, 20, { dolgu: 'warn-soft', renk: 'warn', r: 2 });
    s += S.kutu(R.bx, R.by0, 12, R.by1 - R.by0, { dolgu: 'muted', renk: 'ink', r: 2 })
      + S.t(R.bx + 6, R.lab + (dar ? 0 : 6), 'Barrier', { a: 'middle', c: 'k b' });
    s += S.kutu(R.dx - 10, R.ty - 16, 20, 30, { dolgu: 'paper', renk: 'basic', r: 3, w: 1.8 }) + S.kutu(R.dx - 6, R.ty - 6, 12, 8, { dolgu: 'basic-soft', renk: 'basic', r: 1 })
      + S.t(R.dx, dar ? R.lab : R.ty + 34, 'Dosimeter', { a: 'middle', c: 'k' });
    // kum saati
    const hx = R.hx, hy = R.hy;
    s += P(S, `M${hx - 9} ${hy - 12} L${hx + 9} ${hy - 12} L${hx} ${hy} L${hx + 9} ${hy + 12} L${hx - 9} ${hy + 12} L${hx} ${hy} Z`, 'warn-soft', 'ink', 1.6)
      + S.t(hx + 16, hy + 5, 'Time ↓', { c: 'k b' });
    if (!dar) s += S.ok([[R.tx + 24, 276], [R.dx, 276]], { renk: 'muted', w: 1.6, cift: true }) + S.t((R.tx + R.dx) / 2 + 12, 294, 'Distance ↑', { a: 'middle', c: 'k b' });
    return s;
  }
  const RM = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  VIZ.kl27a_zincir = (el) => SEKIL.adim(el, {
    baslik: 'The accident chain and basic safety principles', vb: [640, 300], vbDar: [360, 400], oto: false, hareket: true,
    adimlar: ZIN_AD.map((ad, i) => ({ ad, metin: ZIN_METIN[i], ciz: (S, t) => [zinPeynir, zinIzlem, zinAlerji, zinMeslek][i](S, t) }))
  });

  /* =====================================================================
     2) Malpraktisin dört koşulu: dört halkalı zincir
     ===================================================================== */
  const UNSUR = [
    ['tumu', 'All four are present', 'If all four links are in place, the chain carries the burden of compensation: when duty, breach, injury and proximate cause are met at the same time, malpractice occurs and monetary compensation is awarded in a justified claim. [[K7 s. 2320]][[K7 s. 2322–2323]]'],
    ['yukum', 'No duty', 'Link 1 is duty: the practitioner must have an obligation to provide care to the patient (a physician–patient relationship). Without this link the chain breaks and malpractice is not established. [[K7 s. 2322–2323]]'],
    ['ihlal', 'No breach', 'Link 2 is breach of duty, that is, a deviation from the standard of care. If care conformed to the standard, this condition is missing even if harm occurred. [[K7 s. 2322–2323]]'],
    ['zarar', 'No injury', 'Link 3 is injury: the patient (plaintiff) must have suffered physical, emotional or financial harm. Without injury, a deviation from the standard alone does not establish malpractice. [[K7 s. 2322–2323]]'],
    ['neden', 'No causation', 'Link 4 is proximate cause: the harm must arise from the practitioner\'s deviation from the standard; causation is established if the harm would not have occurred without the breach. If the harm arose from another cause, the chain breaks. [[K7 s. 2322–2323]]']
  ];
  const HALKA = [['Duty', 'Duty of care arising from the physician–patient relationship', 'Physician–patient relationship', 'basic'],
    ['Breach of duty', 'Deviation from the standard of care', 'Deviation from standard', 'warn'],
    ['Harm', 'Physical, emotional or financial', 'Physical·emotional·financial', 'crit'],
    ['Proximate cause', 'Without the breach there would have been no harm', 'Without it → no harm', 'clin']];
  function halka(S, cx, cy, w, h, renk) {
    const r = w / 2, d = `M${cx - r} ${cy - h / 2 + r} A${r} ${r} 0 0 1 ${cx + r} ${cy - h / 2 + r} L${cx + r} ${cy + h / 2 - r} A${r} ${r} 0 0 1 ${cx - r} ${cy + h / 2 - r} Z`;
    return P(S, d, 'none', renk, 9) + P(S, d, 'none', renk + '-soft', 3.5);
  }
  function yanHalka(S, cx, cy, h, renk) { return S.kutu(cx - 4.5, cy - h / 2, 9, h, { dolgu: renk + '-soft', renk, r: 4.5, w: 2 }); }
  function agirlik(S, cx, top, w, h) {
    return S.daire(cx, top - 8, 8, { dolgu: 'none', renk: 'muted', w: 3 })
      + P(S, `M${cx - w * 0.36} ${top} L${cx + w * 0.36} ${top} L${cx + w / 2} ${top + h} L${cx - w / 2} ${top + h} Z`, 'chip', 'ink', 2)
      + S.t(cx, top + h / 2 + 6, 'Compensation', { a: 'middle', c: 'b' });
  }
  function unsurCiz(S, t, p) {
    const dar = S.dar;
    const L = dar ? { cx: 64, top: 20, sp: 46, lw: 30, lh: 52, lab: 118, floor: 330, ww: 96, rx: 240, ry: 276 }
      : { cx: 150, top: 24, sp: 48, lw: 32, lh: 56, lab: 214, floor: 320, ww: 92, rx: 420, ry: 282 };
    const m = ['yukum', 'ihlal', 'zarar', 'neden'].indexOf(p.u);
    const ys = [0, 1, 2, 3].map((i) => L.top + 46 + i * L.sp);
    let ust = '', alt = '';
    ust += yanHalka(S, L.cx, L.top + 20, 30, 'muted');
    for (let i = 0; i < 4; i++) {
      const [, , , renk] = HALKA[i];
      const parca = i === m ? P(S, `M${L.cx - L.lw / 2} ${ys[i] - L.lh / 2 + L.lw / 2} A${L.lw / 2} ${L.lw / 2} 0 0 1 ${L.cx + L.lw / 2} ${ys[i] - L.lh / 2 + L.lw / 2} L${L.cx + L.lw / 2} ${ys[i] + L.lh / 2 - L.lw / 2} A${L.lw / 2} ${L.lw / 2} 0 0 1 ${L.cx - L.lw / 2} ${ys[i] + L.lh / 2 - L.lw / 2} Z`, 'none', 'muted', 2, ';stroke-dasharray:5 4')
        : halka(S, L.cx, ys[i], L.lw, L.lh, renk) + S.t(L.cx, ys[i] + 6, String(i + 1), { a: 'middle', c: 'b', renk });
      const ara = i < 3 ? yanHalka(S, L.cx, (ys[i] + ys[i + 1]) / 2, 30, 'muted') : '';
      if (m < 0 || i < m) ust += parca + (i < m - 1 ? ara : '');
      else if (i === m) ust += parca;
      if (m >= 0 && i > m) alt += i;
      if (m < 0 && i < 3) ust += ara;
    }
    const wTop = ys[3] + L.sp / 2 + 24;
    const sal = (m < 0 ? 1.4 : 4) * Math.sin(t * 1.5);
    let s = '';
    for (let k = -4; k <= 4; k++) s += S.cizgi([[L.cx + k * 13, L.top - 2], [L.cx + k * 13 + 8, L.top - 12]], { renk: 'muted', w: 1.2 });
    s += S.kutu(L.cx - 58, L.top, 116, 10, { dolgu: 'muted', renk: 'ink', r: 2 });
    if (m < 0) {
      ust += yanHalka(S, L.cx, ys[3] + L.sp / 2, 30, 'muted') + agirlik(S, L.cx, wTop, L.ww, 46);
      s += G(ust, `rotate(${S.f(sal)} ${L.cx} ${L.top + 10})`);
    } else {
      s += G(ust, `rotate(${S.f(sal)} ${L.cx} ${L.top + 10})`);
      s += agirlik(S, L.cx, L.floor - 46, L.ww, 46);
      [...alt].forEach((ch, j) => {
        const i = +ch, x = L.cx + L.ww / 2 + 36 + j * 50, y = L.floor - 12;
        s += P(S, `M${x - 22} ${y - 9} L${x + 22} ${y - 9} A9 9 0 0 1 ${x + 22} ${y + 9} L${x - 22} ${y + 9} A9 9 0 0 1 ${x - 22} ${y - 9} Z`, 'none', HALKA[i][3], 7) + S.t(x, y + 5, String(i + 1), { a: 'middle', c: 'k b', renk: HALKA[i][3] });
      });
    }
    s += S.cizgi([[8, L.floor], [S.w - 8, L.floor]], { renk: 'muted', w: 2 });
    HALKA.forEach(([ad, uzun, kisa, renk], i) => {
      const yok = i === m;
      s += S.cizgi([[L.cx + L.lw / 2 + 10, ys[i]], [L.lab - 8, ys[i]]], { renk: 'line', w: 1, kesik: true })
        + S.t(L.lab, ys[i] - 2, `${i + 1}. ${ad}`, { c: 'b', renk: yok ? 'crit' : renk })
        + S.t(L.lab, ys[i] + 17, yok ? (dar ? 'Absent → chain breaks' : 'This link absent → chain breaks') : (dar ? kisa : uzun), { c: 'k', renk: yok ? 'crit' : 'muted' });
    });
    s += rz(S, L.rx, L.ry, m < 0 ? (dar ? 'All four present: malpractice' : 'All four links present: malpractice established') : (dar ? 'Malpractice not established' : 'One link missing: malpractice not established'), { dolgu: m < 0 ? 'crit-soft' : 'ok-soft', renk: m < 0 ? 'crit' : 'ok' });
    return s;
  }
  VIZ.kl27a_unsur = (el) => SEKIL.sahne(el, {
    baslik: 'The four legal elements of malpractice', vb: [640, 330], vbDar: [360, 345], hareket: true,
    secenek: { id: 'u', ad: 'Link status', liste: UNSUR.map(([d, ad]) => ({ d, ad })) },
    ciz: unsurCiz,
    metin: (p) => UNSUR.find((z) => z[0] === p.u)[2]
  });

  /* =====================================================================
     3) Olumsuz sonuç sonrası bildirim: dallanan akış
     ===================================================================== */
  const BIL_AD = ['Initial notification', 'Patient and family', 'Defendants', 'Official notification'];
  const BIL_METIN = [
    'When an adverse outcome develops, the hospital or clinic risk management group and the professional liability insurer are notified immediately; because some policies prohibit admission of error, the institution\'s and insurer\'s approach should be followed. [[K7 s. 2323]]',
    'Most risk managers advocate an open and honest account of the event; regret can be expressed without admitting "blame", and it is helpful for risk management or the department chair to attend the conversation. [[K7 s. 2323]]',
    'In the adversarial system, several physicians and the hospital are named as defendants to maximise the insurance cover available and prevent defendants from blaming those left out of the claim. A single defence team represents them if they share an insurer. More often they have different insurers and lawyers and may shift blame onto other defendants. [[K7 s. 2323–2324]]',
    'Settled claims are reported to the National Practitioner Data Bank (NPDB). All malpractice suits, settlements and judgments must be disclosed during hospital credentialing and when applying for a licence or a hospital appointment. [[K7 s. 2324]]'
  ];
  const BIL_DUG = {
    A: { c: 0, r: 0, tip: 'bas', w: ['Adverse outcome'], d: ['Adverse', 'outcome'] },
    B: { c: 1, r: 0, w: ['Notify risk management', 'and the insurer'], d: ['Risk mgmt +', 'insurer'] },
    C: { c: 2, r: 0, w: ['Patient/family: open account', 'regret without admitting blame'], d: ['Patient/family', 'conversation'] },
    D: { c: 2, r: 1, tip: 'karar', w: ['Lawsuit: is the insurer', 'shared?'], d: ['Insurer', 'shared?'] },
    T: { c: 1, r: 1, w: ['Single defence team', 'represents all defendants'], d: ['Single defence', 'ekibi'] },
    Y: { c: 2, r: 2, w: ['Separate attorneys:', 'each shifts blame to the other side'], d: ['Separate attorneys,', 'kusur', 'deflection'] },
    E: { c: 1, r: 2, tip: 'karar', w: ['Settlement', 'reached?'], d: ['Settlement', 'reached?'] },
    N: { c: 0, r: 2, w: ['Report to the', 'NPDB database'], d: ['Report to', 'the NPDB'] },
    J: { c: 1, r: 3, w: ['Trial →', 'jury verdict / judgment'], d: ['Trial,', 'judgment'] },
    F: { c: 0, r: 3, w: ['Disclose during credentialing', 'and in licence and job applications'], d: ['Credentialing and', 'ruhsatta', 'bildir'] }
  };
  const BIL_KEN = [['A', 'B', 0], ['B', 'C', 1], ['C', 'D', 2], ['D', 'T', 2, 'Yes'], ['D', 'Y', 2, 'No'], ['T', 'E', 3], ['Y', 'E', 3], ['E', 'N', 3, 'Yes'], ['E', 'J', 3, 'No'], ['N', 'F', 3], ['J', 'F', 3]];
  const BIL_ADIM = { A: 0, B: 0, C: 1, D: 2, T: 2, Y: 2, E: 3, N: 3, J: 3, F: 3 };
  function bilCiz(S, i, t) {
    const dar = S.dar;
    const L = dar ? { cols: [62, 180, 298], rows: [40, 136, 236, 334], bw: 112, bh: 58, dw: 120, dh: 74 }
      : { cols: [105, 320, 535], rows: [40, 128, 218, 306], bw: 190, bh: 50, dw: 176, dh: 66 };
    const pos = (k) => { const n = BIL_DUG[k]; return [L.cols[n.c], L.rows[n.r]]; };
    const half = (k, yon) => {
      const n = BIL_DUG[k], kar = n.tip === 'karar';
      const hw = (kar ? L.dw : L.bw) / 2, hh = (kar ? L.dh : L.bh) / 2;
      return yon === 'x' ? hw : hh;
    };
    let s = '';
    BIL_KEN.forEach(([a, b, ad, et]) => {
      const [ax, ay] = pos(a), [bx, by] = pos(b);
      let pts;
      if (ay === by) { const sg = Math.sign(bx - ax); pts = [[ax + sg * half(a, 'x'), ay], [bx - sg * (half(b, 'x') + 2), by]]; }
      else { const sg = Math.sign(by - ay); pts = [[ax, ay + sg * half(a, 'y')], [bx, by - sg * (half(b, 'y') + 2)]]; }
      const on = ad === i, gecti = ad < i;
      s += S.ok(pts, { renk: on ? 'accent' : gecti ? 'basic' : 'line', w: on ? 2.6 : 1.6 });
      if (on) s += S.akis(pts, t, { renk: 'accent', n: 2, hiz: 0.5, r: 3.8 });
      if (et) {
        const mx = (pts[0][0] + pts[1][0]) / 2, my = (pts[0][1] + pts[1][1]) / 2;
        s += ay === by ? S.t(mx, my - (dar ? 34 : 7), et, { a: 'middle', c: 'k b', renk: on ? 'accent' : 'muted' }) : S.t(mx + 7, my + 4, et, { c: 'k b', renk: on ? 'accent' : 'muted' });
      }
    });
    Object.keys(BIL_DUG).forEach((k) => {
      const n = BIL_DUG[k], [x, y] = pos(k), ad = BIL_ADIM[k];
      const on = ad === i, gecti = ad < i;
      const dolgu = on ? 'accent-soft' : gecti ? 'basic-soft' : 'paper', renk = on ? 'accent' : gecti ? 'basic' : 'line';
      const yazi = dar ? n.d : n.w;
      if (n.tip === 'karar') {
        s += P(S, `M${x} ${y - L.dh / 2} L${x + L.dw / 2} ${y} L${x} ${y + L.dh / 2} L${x - L.dw / 2} ${y} Z`, dolgu, renk, on ? 2.4 : 1.6)
          + S.t(x, y + 5 - (yazi.length - 1) * 8, yazi, { a: 'middle', c: 'k b', lh: 16 });
      } else if (n.tip === 'bas') {
        const ww = L.bw;
        s += S.kutu(x - ww / 2, y - L.bh / 2, ww, L.bh, { dolgu: 'crit-soft', renk: 'crit', r: L.bh / 2, w: on ? 2.4 : 1.6 })
          + S.t(x, y + 5 - (yazi.length - 1) * 8.5, yazi, { a: 'middle', c: 'b', lh: 17 });
      } else {
        s += S.kutu(x - L.bw / 2, y - L.bh / 2, L.bw, L.bh, { dolgu, renk, r: 8, w: on ? 2.4 : 1.6 })
          + S.t(x, y + 5 - (yazi.length - 1) * 8.5, yazi, { a: 'middle', c: 'k', lh: 17 });
      }
    });
    return s;
  }
  VIZ.kl27a_bildirim = (el) => SEKIL.adim(el, {
    baslik: 'Notification and parties after an adverse outcome', vb: [640, 340], vbDar: [360, 372], oto: false, hareket: true,
    adimlar: BIL_AD.map((ad, i) => ({ ad, metin: BIL_METIN[i], ciz: (S, t) => bilCiz(S, i, t) }))
  });

  /* =====================================================================
     4) Dava süreci: zaman çizgisi + her aşamanın sahnesi
     ===================================================================== */
  const SUR_AD = ['Service', 'Discovery', 'Deposition', 'Valuation', 'Trial'];
  const SUR_METIN = [
    'The process begins with service of the court summons; the insurer or risk management appoints legal counsel. The plaintiff and the defence choose paid "independent expert consultants"; they may evaluate the same file very differently. [[K7 s. 2324]]',
    'In discovery, plaintiff attorneys gain access to medical records and take depositions; false statements can lead to a perjury charge. Only conversations with the risk manager, insurer and attorney are protected; conversations with colleagues are not. [[K7 s. 2324]]',
    'No judge is present at a pre-trial deposition. Only the lawyers, the deponent, the court reporter and sometimes a videographer are at the table. The deponent’s own lawyer prepares them and raises objections. The deponent answers each question simply and literally, without adding commentary. [[K7 s. 2324–2325]]',
    'After discovery the harm is monetised (pain and suffering, loss of consortium, lost wages). If there is no evidence of malpractice, summary judgment may be requested; because juries are unpredictable, settlement is discussed in almost every case. A verdict exceeding the policy limit (depending on jurisdiction) may put personal assets at risk. [[K7 s. 2325]]',
    'The jury is selected by voir dire ("to see, to say"); physicians and nurses are usually excluded. If the jury verdict is excessively high, the judge may reduce it; appeals are based more on flaws in the trial process than on medical content. [[K7 s. 2325–2326]]'
  ];
  const ik = {
    mahkeme(S, x, y) {
      return P(S, `M${x - 44} ${y - 20} L${x} ${y - 44} L${x + 44} ${y - 20} Z`, 'basic-soft', 'basic', 2)
        + S.kutu(x - 42, y - 20, 84, 7, { dolgu: 'basic-soft', renk: 'basic', r: 1 })
        + [-30, -10, 10, 30].map((d) => S.kutu(x + d - 4, y - 13, 8, 38, { dolgu: 'paper', renk: 'basic', r: 1, w: 1.4 })).join('')
        + S.kutu(x - 48, y + 25, 96, 8, { dolgu: 'basic-soft', renk: 'basic', r: 1 });
    },
    kalkan(S, x, y, renk = 'ok') {
      return P(S, `M${x} ${y - 36} L${x + 30} ${y - 26} L${x + 28} ${y + 2} Q${x + 24} ${y + 26} ${x} ${y + 38} Q${x - 24} ${y + 26} ${x - 28} ${y + 2} L${x - 30} ${y - 26} Z`, renk + '-soft', renk, 2)
        + P(S, `M${x - 12} ${y} L${x - 3} ${y + 10} L${x + 14} ${y - 10}`, 'none', renk, 3.2);
    },
    canta(S, x, y, renk = 'clin') {
      return P(S, `M${x - 12} ${y - 22} L${x - 12} ${y - 30} L${x + 12} ${y - 30} L${x + 12} ${y - 22}`, 'none', 'ink', 3)
        + S.kutu(x - 38, y - 22, 76, 50, { dolgu: renk + '-soft', renk, r: 7, w: 2 })
        + S.cizgi([[x - 38, y - 2], [x + 38, y - 2]], { renk, w: 1.6 }) + S.kutu(x - 6, y - 7, 12, 10, { dolgu: renk, renk, r: 2 });
    },
    zarf(S, x, y) {
      return S.kutu(x - 18, y - 12, 36, 24, { dolgu: 'paper', renk: 'ink', r: 2, w: 1.6 }) + P(S, `M${x - 18} ${y - 12} L${x} ${y + 2} L${x + 18} ${y - 12}`, 'none', 'ink', 1.4)
        + S.daire(x, y + 4, 4, { dolgu: 'crit', renk: 'crit', w: 1 });
    },
    dosya(S, x, y, renk = 'basic') {
      return [2, 1, 0].map((k) => S.kutu(x - 26 + k * 5, y - 32 + k * 5, 52, 64, { dolgu: k ? 'paper' : renk + '-soft', renk, r: 3, w: 1.4 })).join('')
        + [0, 1, 2, 3].map((k) => S.cizgi([[x - 14, y - 12 + k * 10], [x + 22, y - 12 + k * 10]], { renk: 'line', w: 1.4 })).join('');
    },
    buyutec(S, x, y, ok) {
      return S.kutu(x - 20, y - 26, 34, 44, { dolgu: 'paper', renk: 'muted', r: 2, w: 1.4 })
        + S.daire(x + 8, y + 4, 13, { dolgu: 'bg', renk: 'ink', w: 2.4 }) + S.cizgi([[x + 17, y + 13], [x + 28, y + 24]], { renk: 'ink', w: 4 })
        + (ok ? P(S, `M${x + 2} ${y + 4} l5 5 l9 -10`, 'none', 'ok', 2.6) : P(S, `M${x + 3} ${y - 1} l10 10 M${x + 13} ${y - 1} l-10 10`, 'none', 'crit', 2.6));
    },
    balon(S, x, y, w, renk) {
      return P(S, `M${x - w / 2} ${y - 16} Q${x - w / 2} ${y - 26} ${x - w / 2 + 10} ${y - 26} L${x + w / 2 - 10} ${y - 26} Q${x + w / 2} ${y - 26} ${x + w / 2} ${y - 16} L${x + w / 2} ${y + 4} Q${x + w / 2} ${y + 14} ${x + w / 2 - 10} ${y + 14} L${x - 6} ${y + 14} L${x - 16} ${y + 26} L${x - 14} ${y + 14} L${x - w / 2 + 10} ${y + 14} Q${x - w / 2} ${y + 14} ${x - w / 2} ${y + 4} Z`, renk + '-soft', renk, 1.8);
    },
    tokmak(S, x, y) {
      return G(S.kutu(-22, -10, 44, 20, { dolgu: 'warn-soft', renk: 'ink', r: 4, w: 1.8 }) + S.kutu(-4, 10, 8, 40, { dolgu: 'warn-soft', renk: 'ink', r: 3, w: 1.6 }), `translate(${x} ${y}) rotate(-35)`)
        + S.kutu(x - 26, y + 34, 52, 10, { dolgu: 'chip', renk: 'ink', r: 2, w: 1.4 });
    }
  };
  function surOrtak(S, i) {
    const dar = S.dar, x0 = dar ? 30 : 50, x1 = dar ? 330 : 590, y = dar ? 28 : 34;
    let s = S.cizgi([[x0, y], [x1, y]], { renk: 'line', w: 6 }) + S.cizgi([[x0, y], [x0 + (x1 - x0) * i / 4, y]], { renk: 'accent', w: 6 });
    SUR_AD.forEach((ad, k) => {
      const x = x0 + (x1 - x0) * k / 4, on = k === i;
      s += S.daire(x, y, on ? 15 : 12, { dolgu: on ? 'accent' : k < i ? 'basic-soft' : 'paper', renk: on ? 'accent' : k < i ? 'basic' : 'line', w: 2 })
        + S.t(x, y + 5, String(k + 1), { a: 'middle', c: 'k b', renk: on ? 'paper' : 'ink' });
      if (!dar) s += S.t(x, y + 34, ad, { a: 'middle', c: on ? 'k b' : 'k m' });
    });
    if (!dar) s += S.t(x1, y - 20, 'The process can take years →', { a: 'end', c: 'k m' });
    return s;
  }
  function surSahne(S, i, t) {
    const dar = S.dar;
    let s = '';
    if (i === 0) {
      const P0 = dar ? { m: [86, 138], k: [270, 138], c: [86, 298], u: [270, 298] } : { m: [80, 190], k: [250, 190], c: [420, 190], u: [560, 190] };
      s += ik.mahkeme(S, ...P0.m) + ik.kalkan(S, ...P0.k) + ik.canta(S, ...P0.c);
      s += ik.buyutec(S, P0.u[0] - 22, P0.u[1] - 10, true) + ik.buyutec(S, P0.u[0] + 26, P0.u[1] - 10, false);
      const yol = dar ? [[P0.m[0] + 50, P0.m[1] - 10], [P0.k[0] - 40, P0.k[1] - 10], [P0.k[0] - 20, P0.k[1] + 50], [P0.c[0] + 30, P0.c[1] - 40]]
        : [[P0.m[0] + 50, P0.m[1] - 6], [P0.k[0] - 40, P0.k[1] - 6], [P0.k[0] + 40, P0.k[1] - 6], [P0.c[0] - 46, P0.c[1] - 6]];
      s += S.cizgi(yol, { renk: 'line', w: 1.6, kesik: true });
      const u = mod(t * 0.22, 1), zp = S.boyunca(yol, u);
      s += ik.zarf(S, zp[0], zp[1] - 18);
      s += S.ok(dar ? [[P0.c[0] + 46, P0.c[1]], [P0.u[0] - 54, P0.u[1]]] : [[P0.c[0] + 46, P0.c[1]], [P0.u[0] - 52, P0.u[1]]], { renk: 'muted', w: 1.6, cift: true });
      const lb = dar ? 54 : 62;
      s += S.t(P0.m[0], P0.m[1] + lb, dar ? ['Court', 'summons'] : 'Court summons', { a: 'middle', c: 'k b' })
        + S.t(P0.k[0], P0.k[1] + lb, dar ? ['Insurer /', 'risk management'] : ['Insurer /', 'risk management'], { a: 'middle', c: 'k b' })
        + S.t(P0.c[0], P0.c[1] + lb, ['Legal', 'counsel'], { a: 'middle', c: 'k b' })
        + S.t(P0.u[0], P0.u[1] + lb, ['Independent experts:', 'opposing opinions possible'], { a: 'middle', c: 'k b' });
    } else if (i === 1) {
      const L = dar ? { d: [70, 140], c: [272, 140], o: [150, 316], or: 74, b: [300, 302] } : { d: [90, 196], c: [250, 196], o: [440, 200], or: 88, b: [585, 132] };
      s += ik.dosya(S, ...L.d) + ik.canta(S, ...L.c, 'crit');
      const yol = [[L.d[0] + 34, L.d[1]], [L.c[0] - 44, L.c[1]]];
      s += S.ok(yol, { renk: 'crit', w: 2 }) + S.akis(yol, t, { renk: 'crit', n: 3, hiz: 0.5, r: 3.6 });
      s += S.t(L.d[0], L.d[1] + 56, ['Medical', 'records'], { a: 'middle', c: 'k b' }) + S.t(L.c[0], L.c[1] + 52, ['Plaintiff', 'attorney'], { a: 'middle', c: 'k b', renk: 'crit' });
      s += S.daire(L.o[0], L.o[1], L.or, { dolgu: 'ok-soft', renk: 'ok', w: 2 }) + `<circle cx="${L.o[0]}" cy="${L.o[1]}" r="${L.or + 7}" style="fill:none;stroke:${S.renk('ok')};stroke-width:1.4;stroke-dasharray:5 5"/>`
        + S.t(L.o[0], L.o[1] - L.or - 14, 'Protected conversation', { a: 'middle', c: 'k b', renk: 'ok' })
        + S.t(L.o[0], L.o[1] - 22, ['Risk management', 'Insurer', 'Attorney'], { a: 'middle', c: 'k', lh: 24 });
      s += ik.balon(S, L.b[0], L.b[1], 84, 'crit') + P(S, `M${L.b[0] - 12} ${L.b[1] - 18} l24 24 M${L.b[0] + 12} ${L.b[1] - 18} l-24 24`, 'none', 'crit', 3)
        + S.t(L.b[0], L.b[1] + 46, dar ? ['Colleague', 'conversation', 'not protected'] : ['Colleague conversation', 'not protected'], { a: 'middle', c: 'k b', renk: 'crit' });
      if (!dar) s += S.t(20, 296, 'Perjury → criminal case', { c: 'k b', renk: 'warn' });
    } else if (i === 2) {
      const L = dar ? { x: 170, y: 238, w: 196, h: 76, cw: 34, ch: 24 } : { x: 300, y: 204, w: 280, h: 92, cw: 40, ch: 28 };
      const tx0 = L.x - L.w / 2, ty0 = L.y - L.h / 2;
      s += S.kutu(tx0, ty0, L.w, L.h, { dolgu: 'warn-soft', renk: 'warn', r: 30, w: 2 });
      const sandalye = (x, y, renk, ad, ust, kesik) => S.kutu(x - L.cw / 2, y - L.ch / 2, L.cw, L.ch, { dolgu: kesik ? 'paper' : renk + '-soft', renk: kesik ? 'crit' : renk, r: 7, w: 2, kesik })
        + S.t(x, ust ? y - L.ch / 2 - (Array.isArray(ad) ? 8 + 17 * (ad.length - 1) : 8) : y + L.ch / 2 + 18, ad, { a: 'middle', c: 'k b', renk: kesik ? 'crit' : 'ink' });
      const yer = dar ? { a: [L.x - 64, ty0 - 16], i: [L.x, ty0 - 16], d: [L.x + 64, ty0 - 16], z: [L.x - 50, ty0 + L.h + 16], v: [L.x + 50, ty0 + L.h + 16], h: [tx0 + L.w + 26, L.y] }
        : { a: [L.x - 90, ty0 - 18], i: [L.x, ty0 - 18], d: [L.x + 90, ty0 - 18], z: [L.x - 60, ty0 + L.h + 18], v: [L.x + 60, ty0 + L.h + 18], h: [tx0 + L.w + 34, L.y] };
      s += sandalye(...yer.a, 'basic', ['Own', 'attorney'], true) + sandalye(...yer.i, 'accent', ['Deponent', '(witness)'], true) + sandalye(...yer.d, 'crit', ['Plaintiff', 'attorney'], true)
        + sandalye(...yer.z, 'clin', 'Court reporter', false) + sandalye(...yer.v, 'clin', 'Video', false);
      s += S.kutu(yer.h[0] - L.ch / 2, yer.h[1] - L.cw / 2, L.ch, L.cw, { dolgu: 'paper', renk: 'crit', r: 7, w: 2, kesik: true })
        + P(S, `M${yer.h[0] - 9} ${yer.h[1] - 9} l18 18 M${yer.h[0] + 9} ${yer.h[1] - 9} l-18 18`, 'none', 'crit', 2.4)
        + S.t(yer.h[0], yer.h[1] + L.cw / 2 + 20, dar ? ['Judge', 'yok'] : 'No judge', { a: 'middle', c: 'k b', renk: 'crit' });
      // kamera
      const kx = yer.v[0] + L.cw / 2 + 18, ky = yer.v[1];
      s += S.kutu(kx - 9, ky - 8, 18, 14, { dolgu: 'chip', renk: 'ink', r: 2, w: 1.4 }) + P(S, `M${kx + 9} ${ky - 4} l8 -4 l0 12 l-8 -4 Z`, 'chip', 'ink', 1.2);
      // ifade → zabıt akışı
      s += S.akis([[yer.i[0], yer.i[1] + L.ch / 2 + 4], [yer.z[0], yer.z[1] - L.ch / 2 - 4]], t, { renk: 'accent', n: 3, hiz: 0.45, r: 3.2 });
      s += S.t(L.x, L.y + 5, dar ? 'Simple answer, no comment' : 'Simple, literal answer without comment', { a: 'middle', c: 'k b', renk: 'warn' });
    } else if (i === 3) {
      const L = dar ? { bx: 100, bw: 50, base: 250, sc: 0.85, lx: 160 } : { bx: 150, bw: 64, base: 312, sc: 1, lx: 226 };
      const gr = RM() ? 1 : Math.min(1, 0.4 + mod(t, 7) / 3);
      const seg = [['Pain and suffering', 66, 'clin'], ['Loss of consortium', 44, 'basic'], ['Lost wages', 74, 'warn']];
      const lim = L.base - 140 * L.sc;
      let y = L.base;
      seg.forEach(([ad, h, r]) => {
        const hh = h * L.sc * gr;
        s += S.kutu(L.bx, y - hh, L.bw, hh, { dolgu: r + '-soft', renk: r, r: 2 });
        if (gr > 0.95) s += S.cizgi([[L.bx + L.bw + 2, y - hh / 2], [L.lx - 4, y - hh / 2]], { renk: r, w: 1 }) + S.t(L.lx, y - hh / 2 + 5, ad, { c: 'k' });
        y -= hh;
      });
      if (y < lim) s += S.kutu(L.bx, y, L.bw, lim - y, { dolgu: 'crit', renk: 'crit', r: 2 });
      s += S.cizgi([[L.bx - 10, lim], [L.bx + L.bw + 10, lim]], { renk: 'crit', w: 2.4, kesik: true })
        + S.t(L.bx - 14, lim - 4, ['Policy', 'limit'], { a: 'end', c: 'k b', renk: 'crit' })
        + S.t(L.bx + L.bw / 2, L.base + 22, dar ? 'Compensation' : 'Assessed value', { a: 'middle', c: 'k b' })
        + S.t(dar ? 16 : 30, dar ? 76 : 100, 'Portion above the limit: personal asset risk', { c: 'k b', renk: 'crit' });
      const F = dar ? { x: 24, y: 340, xs: 90, ys: [306, 340, 374] } : { x: 392, y: 200, xs: 452, ys: [126, 200, 274] };
      const cik = dar ? [['Summary judgment (if no evidence)', 'ok'], ['Settlement negotiation', 'basic'], ['Trial (jury)', 'crit']]
        : [['Summary judgment', 'exit from the case if no evidence', 'ok'], ['Settlement', 'in almost every case', 'basic'], ['Trial', 'jury is unpredictable', 'crit']];
      s += S.daire(F.x, F.y, 7, { dolgu: 'ink', renk: 'ink' });
      cik.forEach((c, k) => {
        const yy = F.ys[k], r = c[c.length - 1];
        s += S.ok([[F.x + 6, F.y], [F.x + 30, F.y], [F.x + 30, yy], [F.xs - 8, yy]], { renk: r, w: 2 })
          + S.t(F.xs, yy + (dar ? 5 : -3), c[0], { c: dar ? 'k b' : 'b', renk: r }) + (dar ? '' : S.t(F.xs, yy + 16, c[1], { c: 'k m' }));
      });
    } else {
      const L = dar ? { px: 30, py: 92, sp: 30, cols: 5, rows: 4, jx: 236, jy: 100, jsp: 30, bar: [40, 290], tk: [300, 286], tem: [40, 384] } : { px: 40, py: 110, sp: 34, cols: 5, rows: 5, jx: 290, jy: 140, jsp: 36, bar: [440, 120], tk: [600, 210], tem: [430, 314] };
      const H = [2, 7, 13, 16];
      let say = 0;
      for (let r = 0; r < L.rows; r++) for (let c = 0; c < L.cols; c++) {
        const k = r * L.cols + c, x = L.px + c * L.sp, y = L.py + r * L.sp, h = H.includes(k);
        s += S.daire(x, y, 10, { dolgu: h ? 'crit-soft' : 'basic-soft', renk: h ? 'crit' : 'basic', w: 1.6 });
        if (h) s += S.t(x, y + 5, 'H', { a: 'middle', c: 'k b', renk: 'crit' }) + P(S, `M${x - 13} ${y - 13} l26 26`, 'none', 'crit', 2);
        else say++;
      }
      const pw = (L.cols - 1) * L.sp;
      s += S.t(L.px + pw / 2, L.py - 24, dar ? 'Candidate pool' : 'Candidate pool (voir dire)', { a: 'middle', c: 'k b' })
        + S.t(dar ? 12 : 20, L.py + (L.rows - 1) * L.sp + 30, dar ? 'H: doctors/nurses excluded' : 'H: doctors/nurses usually excluded', { c: 'k', renk: 'crit' });
      const jw = 3 * L.jsp + 24, jh = L.jsp + 24;
      s += S.kutu(L.jx - 12, L.jy - 12, jw, jh, { dolgu: 'paper', renk: 'ink', r: 6, w: 2 }) + S.t(L.jx - 12 + jw / 2, L.jy - 22, 'Jury', { a: 'middle', c: 'k b' });
      for (let k = 0; k < 8; k++) s += S.daire(L.jx + (k % 4) * L.jsp, L.jy + Math.floor(k / 4) * L.jsp, 9, { dolgu: 'basic', renk: 'basic', w: 1 });
      const yol = [[L.px + pw + 18, L.py + L.sp], [L.jx - 20, L.jy + L.jsp / 2]];
      s += S.ok(yol, { renk: 'muted', w: 1.6 }) + S.akis(yol, t, { renk: 'basic', n: 2, hiz: 0.45, r: 4 });
      // hâkim indirimi
      const red = RM() ? 1 : Math.min(1, Math.max(0, (mod(t, 6) - 1.5) / 2));
      const bw = dar ? 200 : 140, bh = 22, [bx, by] = L.bar;
      const kesin = bw * (1 - 0.45 * red);
      s += S.t(bx, by - 10, dar ? 'Excessive damages' : 'Excessive jury verdict', { c: 'k b' })
        + S.kutu(bx, by, bw, bh, { dolgu: 'crit-soft', renk: 'crit', r: 3, kesik: true }) + S.kutu(bx, by, kesin, bh, { dolgu: 'crit', renk: 'crit', r: 3 })
        + S.t(bx, by + bh + 20, dar ? 'Judge may reduce the amount' : 'Judge may reduce', { c: 'k', renk: 'muted' });
      s += ik.tokmak(S, L.tk[0], L.tk[1] - (dar ? 30 : 0));
      s += S.ok([[L.tem[0], L.tem[1]], [L.tem[0] + (dar ? 40 : 30), L.tem[1] - (dar ? 0 : 24)]], { renk: 'warn', w: 2.4 })
        + S.t(L.tem[0] + (dar ? 48 : 38), L.tem[1] - (dar ? -5 : 18), dar ? 'Appeal: process flaw' : ['Appeal: not medical,', 'process flaw'], { c: 'k b', renk: 'warn' });
    }
    return s;
  }
  VIZ.kl27a_surec = (el) => SEKIL.adim(el, {
    baslik: 'The five stages of a malpractice lawsuit', vb: [640, 340], vbDar: [360, 400], oto: false, hareket: true,
    ortak: (S, i) => surOrtak(S, i),
    adimlar: SUR_AD.map((ad, i) => ({ ad, metin: SUR_METIN[i], ciz: (S, t) => surSahne(S, i, t) }))
  });

  /* =====================================================================
     5) Bakım standardı ve kılavuzlar: makul hekim eğrisi (şematik)
     ===================================================================== */
  const STD = [
    ['karsilastir', 'General comparison', 'The standard of care is a legal yardstick determined by each state and is not necessarily "best practice"; guidelines are prepared according to level of evidence and do not carry the same weight as the standard. [[K7 s. 2326–2327]]'],
    ['standart', 'Standard of care and the ASA', 'The standard is met if the patient received care that reasonable physicians in similar circumstances would find adequate. ASA standards provide the basic framework for routine practices such as monitoring. [[K7 s. 2326]]'],
    ['kilavuz', 'Society guidelines', 'Guidelines are based on evidence ranging from randomised trials to expert opinion, are frequently updated, and two societies can draw conflicting recommendations from the same data; those of reputable societies include a disclaimer appropriate to the level of evidence. [[K7 s. 2326–2327]]'],
    ['sapma', 'Recording a departure', 'Plaintiff attorneys try to present guidelines as the de facto standard of care; therefore, when departing from a guideline for good patient care, the reason must be written clearly in the anaesthetic record. [[K7 s. 2327]]']
  ];
  const ST_G = (u) => Math.exp(-Math.pow((u - 50) / 18, 2));
  const ST_A = 42, ST_B = 62, ST_ASA = 14, ST_BAND = [31.6, 68.4];
  function stdCiz(S, t, p) {
    const dar = S.dar;
    const L = dar ? { x0: 20, x1: 340, y0: 62, y1: 220 } : { x0: 60, x1: 600, y0: 52, y1: 214 };
    const X = (u) => L.x0 + (L.x1 - L.x0) * u / 100, Y = (g) => L.y1 - (L.y1 - L.y0) * g;
    const f = p.s, u = p.k;
    const vurgu = (alan) => f === 'karsilastir' || f === alan;
    let s = '';
    s += S.t(L.x0, dar ? 22 : 24, dar ? 'Curve: approval by reasonable physicians (schematic)' : 'Curve: proportion of reasonable physicians who find this choice adequate (schematic)', { c: 'k m' });
    // ASA altı bölge
    s += G(S.kutu(X(0), L.y0, X(ST_ASA) - X(0), L.y1 - L.y0, { dolgu: 'crit-soft', renk: 'crit', r: 0, w: 1, kesik: true })
      + S.t(X(ST_ASA / 2), L.y0 + 22, dar ? ['ASA', 'below'] : ['ASA', 'standard', 'below'], { a: 'middle', c: 'k b', renk: 'crit', lh: 16 }), '', vurgu('standart') ? 1 : 0.35);
    // standart bandı
    s += G(S.kutu(X(ST_BAND[0]), L.y0, X(ST_BAND[1]) - X(ST_BAND[0]), L.y1 - L.y0, { dolgu: 'ok-soft', renk: 'ok', r: 0, w: 1 }), '', vurgu('standart') ? 0.9 : 0.4);
    const eg = []; for (let k = 0; k <= 100; k++) eg.push([X(k), Y(ST_G(k))]);
    s += S.cizgi([...eg, [X(100), L.y1], [X(0), L.y1]], { renk: 'none', dolgu: 'basic-soft' }) + S.cizgi(eg, { renk: 'basic', w: 2.6 });
    s += S.cizgi([[L.x0, L.y1], [L.x1, L.y1]], { renk: 'ink', w: 1.6 });
    s += S.cizgi([[X(ST_BAND[0]), L.y1 + 10], [X(ST_BAND[1]), L.y1 + 10]], { renk: 'ok', w: 3 })
      + S.t(X(50), L.y1 + 30, 'Range of the standard of care', { a: 'middle', c: 'k b', renk: 'ok' });
    s += S.t(L.x1, L.y1 + 30, dar ? '' : 'Practice option →', { a: 'end', c: 'k m' });
    // kılavuz işaretleri
    const kOp = vurgu('kilavuz') || f === 'sapma' ? 1 : 0.35;
    const kil = (uu, ad, renk, yon) => S.cizgi([[X(uu), L.y1], [X(uu), L.y0 - 4]], { renk, w: 2, kesik: true })
      + S.t(X(uu) + (yon === 'end' ? -5 : 5), L.y0 + 2, ad, { a: yon, c: 'k b', renk });
    s += G(kil(ST_A, dar ? 'A' : 'Society A', 'clin', 'end') + kil(ST_B, dar ? 'B' : 'Society B', 'warn', 'start')
      + (f === 'kilavuz' ? S.ok([[X(ST_A) + 4, L.y0 + 22], [X(ST_B) - 4, L.y0 + 22]], { renk: 'crit', w: 1.6, cift: true }) + S.t(X((ST_A + ST_B) / 2), L.y0 + 40, 'conflict', { a: 'middle', c: 'k b', renk: 'crit' }) : ''), '', kOp);
    // seçim
    const ic = u >= ST_BAND[0] && u <= ST_BAND[1], asaAlt = u < ST_ASA, sapma = Math.abs(u - ST_A) > 4;
    s += S.cizgi([[X(u), L.y1], [X(u), Y(ST_G(u))]], { renk: 'accent', w: 2 }) + S.daire(X(u), Y(ST_G(u)), 8, { dolgu: 'accent', renk: 'paper', w: 2.4 });
    // kayıt simgesi
    if (f === 'sapma' || f === 'karsilastir') {
      const rx = dar ? 274 : 520, ry = dar ? 70 : 64, rw = dar ? 62 : 74, rh = dar ? 74 : 86;
      s += S.kutu(rx, ry, rw, rh, { dolgu: 'paper', renk: 'ink', r: 3, w: 1.6 });
      for (let k = 0; k < 5; k++) s += S.cizgi([[rx + 8, ry + 14 + k * (rh - 20) / 5], [rx + rw - 8, ry + 14 + k * (rh - 20) / 5]], { renk: 'line', w: 1.4 });
      if (sapma) s += S.kutu(rx + 5, ry + 14 + 3 * (rh - 20) / 5 - 7, rw - 10, 13, { dolgu: 'warn-soft', renk: 'warn', r: 2, w: 1.4 });
      s += S.t(rx + rw / 2, ry + rh + 18, sapma ? (dar ? 'Reason' : 'Write the reason') : 'Record', { a: 'middle', c: 'k b', renk: sapma ? 'warn' : 'muted' });
    }
    const r1 = asaAlt ? ['Below the ASA standard', 'crit'] : ic ? ['Within the standard', 'ok'] : ['Outside the reasonable range', 'crit'];
    const r2 = sapma ? ['Departure from Guideline A: reason in the record', 'warn'] : ['Consistent with Guideline A', 'clin'];
    if (dar) s += rz(S, 180, 290, r1[0], { dolgu: r1[1] + '-soft', renk: r1[1] }) + rz(S, 180, 322, sapma ? 'Departure: reason in the record' : r2[0], { dolgu: r2[1] + '-soft', renk: r2[1] });
    else s += S.rozet(170, 280, r1[0], { dolgu: r1[1] + '-soft', renk: r1[1] }) + S.rozet(430, 280, r2[0], { dolgu: r2[1] + '-soft', renk: r2[1] });
    return s;
  }
  VIZ.kl27a_standart = (el) => SEKIL.sahne(el, {
    baslik: 'Standard of care and clinical guidelines', vb: [640, 300], vbDar: [360, 340],
    secenek: { id: 's', ad: 'Focus', liste: STD.map(([d, ad]) => ({ d, ad })) },
    param: [{ id: 'k', ad: 'Physician\'s choice (schematic)', min: 0, max: 100, adim: 1, deger: 50 }],
    ciz: stdCiz,
    metin: (p) => {
      const u = p.k, ic = u >= ST_BAND[0] && u <= ST_BAND[1], sap = Math.abs(u - ST_A) > 4;
      const ek = u < ST_ASA ? 'The choice falls below the ASA basic framework. [[K7 s. 2326]]'
        : ic ? 'The choice is within the range that reasonable physicians would find adequate: the standard is met. [[K7 s. 2326]]' : 'The choice is outside the range that reasonable physicians would find adequate. [[K7 s. 2326]]';
      const ek2 = sap ? ' Because this departs from the guideline, the reason must be written in the record. [[K7 s. 2327]]' : '';
      return STD.find((z) => z[0] === p.s)[2] + ' ' + ek + ek2;
    }
  });

  /* =====================================================================
     6) Mortalite: ortak log ölçek + payda karşılaştırması
     ===================================================================== */
  const INS = [
    ['tarih', '1948–1952 vs 1999–2005', 'In 1948–1952 about 5,100 deaths per year (3.3 per 100,000 population) were reported, whereas in 1999–2005 US cause-of-death data the rate is 1.1 per 1,000,000 population, or 1 per 100,000 procedures; this suggests a 97% decrease since the 1940s. [[K7 s. 2327]]'],
    ['yirmiiki', '2002 estimate vs 1999–2005', 'The same "1 death" is divided by a different denominator: 1 per 100,000 procedures in 1999–2005, 1 per 13,000 anaesthetics in the 2002 study. Differences in methods and definitions create inconsistency in the literature. [[K7 s. 2327–2328]]'],
    ['va', '2008 VA study (815,077 patients)', 'Among ASA 1–3 patients undergoing elective surgery, mortality on the day of surgery was 0.08% and was most strongly associated with the type of surgery. Of the 88 patients who died that day, 13 might have benefited from better anaesthetic care. An estimated 1 death per 13,900 cases could have been prevented. [[K7 s. 2328]]']
  ];
  const INS_SATIR = [
    ['1948–1952 · population', 3.3, 'n', '3,3/100.000', ['tarih']],
    ['1999–2005 · population', 0.11, 'n', '1,1/1.000.000', ['tarih']],
    ['1999–2005 · procedure', 1, 'i', '1/100.000', ['tarih', 'yirmiiki']],
    ['2002 · anestezi', 100000 / 13000 / 1000, 'i', '1/13.000', ['yirmiiki']],
    ['VA · day of surgery', 80, 'i', '%0,08', ['va']],
    ['VA · preventable', 100000 / 13900 / 1000, 'i', '1/13.900', ['va']]
  ];
  INS_SATIR[3][1] = 100000 / 13000; INS_SATIR[5][1] = 100000 / 13900;
  function insCiz(S, t, p) {
    const dar = S.dar, m = p.m;
    const L = dar ? { lx: 12, x0: 30, x1: 340, y0: 30, sp: 44, ax: 296 } : { lx: 10, x0: 210, x1: 610, y0: 34, sp: 28, ax: 206 };
    const X = (v) => L.x0 + (L.x1 - L.x0) * (Math.log10(v) + 1) / 3;
    let s = '';
    [0.1, 1, 10, 100].forEach((v) => {
      s += S.cizgi([[X(v), L.y0 - 14], [X(v), L.ax]], { renk: 'line', w: 1 }) + S.t(X(v), L.ax + 18, String(v), { a: 'middle', c: 'k' });
    });
    s += S.cizgi([[L.x0, L.ax], [L.x1, L.ax]], { renk: 'ink', w: 1.6 }) + S.t((L.x0 + L.x1) / 2, L.ax + 38, 'Deaths per 100,000 (log scale)', { a: 'middle', c: 'k m' });
    const pos = INS_SATIR.map((r, k) => (dar ? [X(r[1]), L.y0 + 18 + k * L.sp] : [X(r[1]), L.y0 + k * L.sp]));
    INS_SATIR.forEach(([ad, v, tip, et, grup], k) => {
      const on = grup.includes(m), [x, y] = pos[k];
      const op = on ? 1 : 0.3, renk = tip === 'n' ? 'basic' : 'clin';
      let r = S.t(L.lx, dar ? y - 14 : y + 5, ad, { c: on ? 'k b' : 'k' });
      r += S.cizgi([[L.x0, y], [x, y]], { renk: 'line', w: 1, kesik: true });
      r += tip === 'n' ? S.daire(x, y, 7, { dolgu: renk, renk: 'paper', w: 2 }) : S.kutu(x - 7, y - 7, 14, 14, { dolgu: renk, renk: 'paper', r: 2, w: 2 });
      const sag = x > L.x1 - 70;
      r += S.t(x + (sag ? -12 : 12), y + 5, et, { a: sag ? 'end' : 'start', c: 'k b', renk });
      s += G(r, '', op);
    });
    if (m === 'tarih') {
      const [ax, ay] = pos[0], [bx, by] = pos[1];
      s += (dar ? '' : S.ok([[ax - 10, ay + 6], [bx + 12, by - 6]], { renk: 'ok', w: 2.4 })) + S.t(ax + 14, ay + 22, '%97 ↓', { c: 'b', renk: 'ok' });
    }
    // lejant
    const ly = dar ? 382 : 258;
    s += S.daire(L.lx + 7, ly - 5, 6, { dolgu: 'basic', renk: 'paper' }) + S.t(L.lx + 18, ly, 'denominator: population', { c: 'k' })
      + S.kutu(L.lx + (dar ? 150 : 136), ly - 11, 12, 12, { dolgu: 'clin', renk: 'paper', r: 2 }) + S.t(L.lx + (dar ? 168 : 154), ly, dar ? 'denominator: procedure' : 'denominator: procedure/anaesthetic', { c: 'k' });
    // alt şerit
    const Y0 = dar ? 412 : 290;
    if (m === 'tarih') {
      const tx0 = dar ? 30 : 210, tx1 = dar ? 340 : 610, T = (yr) => tx0 + (tx1 - tx0) * (yr - 1940) / 70;
      s += S.cizgi([[tx0, Y0 + 20], [tx1, Y0 + 20]], { renk: 'ink', w: 1.4 });
      [1940, 1960, 1980, 2000].forEach((yr) => { s += S.cizgi([[T(yr), Y0 + 16], [T(yr), Y0 + 24]], { renk: 'ink', w: 1.4 }) + S.t(T(yr), Y0 + 42, String(yr), { a: 'middle', c: 'k m' }); });
      s += S.kutu(T(1948), Y0 + 12, T(1952) - T(1948), 16, { dolgu: 'basic', renk: 'basic', r: 2 }) + S.kutu(T(1999), Y0 + 12, T(2005) - T(1999), 16, { dolgu: 'basic', renk: 'basic', r: 2 });
      s += S.cizgi([[T(1950), Y0 + 8], [T(2002), Y0 + 8]], { renk: 'line', w: 1.4, kesik: true });
      if (!dar) s += S.t(10, Y0 + 26, 'Study periods', { c: 'k b' });
    } else if (m === 'yirmiiki') {
      const bx0 = dar ? 30 : 210, bw = dar ? 310 : 400;
      const satir = (y, oran, ad, renk) => S.kutu(bx0, y, bw * oran, 14, { dolgu: renk + '-soft', renk, r: 2 }) + S.daire(bx0 + bw * oran - 7, y + 7, 5, { dolgu: 'crit', renk: 'paper', w: 1.4 })
        + S.t(bx0 + Math.max(bw * oran, 60) + 8, y + 12, ad, { c: 'k b', renk });
      s += satir(Y0 + 4, 1, '', 'clin') + S.t(bx0, Y0 - 2, '1 death per 100,000 procedures', { c: 'k b', renk: 'clin' })
        + satir(Y0 + 40, 0.13, '1 in 13,000 anaesthetics', 'warn');
      if (!dar) s += S.t(10, Y0 + 26, ['The same 1 death,', 'different denominator'], { c: 'k b' });
    } else {
      const cols = dar ? 22 : 44, sp = dar ? 14 : 9, bx0 = dar ? 30 : 210, r = dar ? 4.6 : 3.4;
      for (let k = 0; k < 88; k++) {
        const x = bx0 + (k % cols) * sp, y = Y0 + 6 + Math.floor(k / cols) * sp, on = k < 13;
        s += S.daire(x, y, r, { dolgu: on ? 'ok' : 'muted', renk: 'paper', w: 0.8 });
      }
      const alt = Y0 + 6 + Math.ceil(88 / cols) * sp + (dar ? 10 : 12);
      s += dar ? S.t(30, alt, '88 deaths · 13 might have benefited from better care', { c: 'k b' }) : S.t(10, Y0 + 14, ['88 deaths on the day of surgery', '13: better anaesthesia care', 'possible benefit'], { c: 'k b', lh: 16 });
    }
    return s;
  }
  VIZ.kl27a_insidans = (el) => SEKIL.sahne(el, {
    baslik: 'Anaesthetic mortality: comparison of denominators and findings', vb: [640, 350], vbDar: [360, 500],
    secenek: { id: 'm', ad: 'Study group', liste: INS.map(([d, ad]) => ({ d, ad })) },
    ciz: insCiz,
    metin: (p) => INS.find((z) => z[0] === p.m)[2]
  });

  /* =====================================================================
     7) Kapanmış dava, kritik olay ve NHS verisi
     ===================================================================== */
  const KAP = [
    ['kapali', 'ASA Closed Claims', 'Closed claims are the visible tip of the iceberg: only files that have become compensation claims are reviewed by trained physicians (analyses of airway, nerve injury, awareness). Because not everyone who experiences a complication sues and the total number of anaesthetics at risk is unknown, incidence cannot be calculated. [[K7 s. 2329–2330]]'],
    ['kritik', 'Critical incident analysis', 'Critical incident data cover events that caused harm and "near miss" situations. The comparison shows that not all critical incidents give rise to claims and that claims can be filed even without negligent care. [[K7 s. 2330]]'],
    ['nhs', 'NHS in England (2009)', 'In the 2009 NHS analysis, anaesthesia claims made up 2.5% of all claims and 2.4% of the monetary value; 44% of anaesthesia claims were related to regional and 29% to obstetric anaesthesia. [[K7 s. 2330]]']
  ];
  function kapCiz(S, t, p) {
    const dar = S.dar, W = S.w;
    let s = '';
    if (p.k === 'kapali') {
      const L = dar ? { su: 110, cx: 150, alt: 300 } : { su: 112, cx: 220, alt: 290 };
      const b = Math.sin(t * 0.9) * 3;
      s += S.kutu(6, L.su, (dar ? W : 420) - 12, L.alt - L.su, { dolgu: 'basic-soft', renk: 'none', r: 6 });
      for (let k = 0; k < 22; k++) {
        const x = 20 + mod(k * 47 + t * 6, (dar ? W : 420) - 40), y = L.su + 22 + mod(k * 31, L.alt - L.su - 40);
        s += S.t(x, y, '?', { c: 'k b', renk: 'basic' });
      }
      const c = L.cx, y = L.su + b;
      s += P(S, `M${c - 34} ${y} L${c - 18} ${y - 46} L${c - 2} ${y - 62} L${c + 14} ${y - 40} L${c + 30} ${y - 30} L${c + 40} ${y} Z`, 'paper', 'clin', 2.4);
      s += P(S, `M${c - 34} ${y} L${c - 90} ${y + 46} L${c - 104} ${y + 104} L${c - 60} ${y + 160} L${c + 20} ${y + 172} L${c + 96} ${y + 138} L${c + 118} ${y + 70} L${c + 74} ${y + 22} L${c + 40} ${y} Z`, 'chip', 'basic', 2, ';opacity:.85');
      s += S.cizgi([[6, L.su], [(dar ? W : 420) - 6, L.su]], { renk: 'basic', w: 2 });
      s += S.t(c + 50, y - 44, ['Closed claims', '(visible part)'], { c: 'k b', renk: 'clin' })
        + S.t(c, y + 96, ['No claim filed', 'complications'], { a: 'middle', c: 'k b' })
        + S.t(dar ? 16 : 20, L.alt + 22, dar ? '? = number of anaesthetics at risk unknown' : '? = total number of anaesthetics at risk unknown (no denominator)', { c: 'k', renk: 'basic' });
      if (dar) s += S.t(16, L.alt + 46, ['Incomplete numerator + no denominator', '→ incidence cannot be calculated'], { c: 'k b', renk: 'crit' });
      else {
        s += ik.dosya(S, 520, 90) + ik.buyutec(S, 584, 100, true)
          + S.t(530, 154, ['Trained physicians', 'insurer files', 'review'], { a: 'middle', c: 'k' });
        ['Airway', 'Nerve injury', 'Awareness'].forEach((ad, k) => { s += S.rozet(530, 222 + k * 30, ad, { dolgu: 'clin-soft', renk: 'clin', w: 120 }); });
      }
    } else if (p.k === 'kritik') {
      const L = dar ? { a: [136, 180], ar: 104, b: [246, 180], br: 86 } : { a: [250, 160], ar: 118, b: [400, 160], br: 100 };
      s += S.daire(L.a[0], L.a[1], L.ar, { dolgu: 'ok-soft', renk: 'ok', w: 2 });
      s += `<circle cx="${L.b[0]}" cy="${L.b[1]}" r="${L.br}" style="fill:${S.renk('warn-soft')};fill-opacity:.65;stroke:${S.renk('warn')};stroke-width:2"/>`;
      s += EL(S, L.a[0] - L.ar * 0.42, L.a[1] + L.ar * 0.42, L.ar * 0.4, L.ar * 0.26, 'paper', 'ok', 1.4);
      s += S.t(L.a[0] - L.ar * 0.42, L.a[1] + L.ar * 0.42 + 5, 'Near miss', { a: 'middle', c: 'k b', renk: 'ok' });
      s += S.t(L.a[0] - (dar ? 30 : 40), L.a[1] - L.ar - 12, dar ? 'Critical incidents' : 'Critical incidents (harm + near miss)', { a: 'middle', c: 'k b', renk: 'ok' })
        + S.t(L.b[0] + (dar ? 20 : 40), L.b[1] - L.br - (dar ? 34 : 12), 'Claims', { a: 'middle', c: 'k b', renk: 'warn' });
      s += S.t(L.a[0] - L.ar * 0.45, L.a[1] - 22, dar ? ['Claim', 'not filed'] : ['Claim', 'not filed', 'events'], { a: 'middle', c: 'k' })
        + S.t((L.a[0] + L.ar + L.b[0] - L.br) / 2, L.a[1] - 4, dar ? ['Claim', 'filed'] : ['Claim', 'filed after the event'], { a: 'middle', c: 'k b' })
        + S.t(L.b[0] + L.br * 0.5, L.b[1] - 4, dar ? ['No negligence,', 'but', 'claim filed'] : ['Claim', 'without', 'negligence'], { a: 'middle', c: 'k', renk: 'crit' });
      const yol = [[L.a[0] - L.ar * 0.5, L.a[1] + 30], [L.a[0] + L.ar * 0.2, L.a[1] + 40], [(L.a[0] + L.ar + L.b[0] - L.br) / 2, L.a[1] + 40]];
      s += S.akis(yol, t, { renk: 'ok', n: 4, hiz: 0.3, r: 4 });
    } else {
      const D = dar ? [[90, 96, 50], [270, 96, 50], [180, 268, 72]] : [[110, 150, 66], [300, 150, 66], [510, 150, 82]];
      const k1 = (d, oran, ad) => dilim(S, d[0], d[1], d[2] - 20, d[2], 0, 1 - oran, 'line') + dilim(S, d[0], d[1], d[2] - 24, d[2] + 4, 1 - oran, 1, 'accent')
        + S.t(d[0], d[1] + 7, String(oran * 100) + '\x25', { a: 'middle', c: 'b', renk: 'accent' })
        + S.t(d[0], d[1] + d[2] + 26, ad, { a: 'middle', c: 'k b' });
      s += k1(D[0], 0.025, dar ? ['Claim', 'count'] : ['All NHS claims', '(number)']) + k1(D[1], 0.024, dar ? ['Claim', 'value'] : ['All NHS claims', '(monetary value)']);
      const d = D[2];
      s += dilim(S, d[0], d[1], d[2] - 26, d[2], 0, 0.44, 'clin') + dilim(S, d[0], d[1], d[2] - 26, d[2], 0.44, 0.73, 'warn') + dilim(S, d[0], d[1], d[2] - 26, d[2], 0.73, 1, 'line')
        + S.t(d[0], d[1] - 4, 'Anaesthesia', { a: 'middle', c: 'k b' }) + S.t(d[0], d[1] + 14, 'claims', { a: 'middle', c: 'k b' });
      const lx = dar ? 40 : d[0] - 70, ly = d[1] + d[2] + (dar ? 26 : 30);
      s += S.kutu(lx, ly - 12, 14, 14, { dolgu: 'clin', renk: 'clin', r: 3 }) + S.t(lx + 20, ly, '44% regional', { c: 'k b' })
        + S.kutu(lx + (dar ? 150 : 0), ly + (dar ? -12 : 12), 14, 14, { dolgu: 'warn', renk: 'warn', r: 3 }) + S.t(lx + (dar ? 170 : 20), ly + (dar ? 0 : 24), '29% obstetric', { c: 'k b' });
      if (!dar) s += S.ok([[392, 150], [420, 150]], { renk: 'muted' });
    }
    return s;
  }
  VIZ.kl27a_kapali = (el) => SEKIL.sahne(el, {
    baslik: 'Difference between closed claims analysis and critical incident analysis', vb: [640, 340], vbDar: [360, 400], hareket: true,
    secenek: { id: 'k', ad: 'Data type', liste: KAP.map(([d, ad]) => ({ d, ad })) },
    ciz: kapCiz,
    metin: (p) => KAP.find((z) => z[0] === p.k)[2]
  });

  /* =====================================================================
     8) Durumsal farkındalık: monitör izi üzerinde üç basamak + dava verisi
     ===================================================================== */
  const FRK_AD = ['Perception', 'Comprehension', 'Projection', 'Claims data'];
  const FRK_METIN = [
    'The first element is perception: timely detection of relevant clinical information and monitor findings. In the example, loss of the capnogram waveform is the first sign; an unnoticed breathing circuit disconnection is among the preventable human errors. [[K7 s. 2330–2331]]',
    'The second element is comprehension: the ability to combine the perceived information (no capnogram, SpO₂ falling) and reach the correct diagnosis. [[K7 s. 2331]]',
    'The third element is projection: predicting the patient\'s clinical course and reducing possible harm. The dashed line shows the course without intervention, the green curve early intervention (schematic). [[K7 s. 2331]]',
    'In closed claims from 2002–2013, situational awareness errors played a role in three quarters of death and brain damage claims; in the 1990s the three most frequent causes of claims were death (22%), nerve injury (18%) and brain damage (9%). [[K7 s. 2330–2331]]'
  ];
  const FRK_SP = (u) => (u < 0.45 ? 1 : 1 - 0.62 * Math.pow((u - 0.45) / 0.55, 1.15));
  function frkCiz(S, i, t) {
    const dar = S.dar;
    if (i === 3) {
      const L = dar ? { x0: 120, x1: 330, y: 50, sp: 42, pc: [180, 290], pr: 62 } : { x0: 160, x1: 360, y: 70, sp: 50, pc: [510, 150], pr: 84 };
      let s = S.t(dar ? 16 : 20, dar ? 22 : 30, '1990s: three most frequent causes of claims', { c: 'k b' });
      [['Death', 22, 'crit'], ['Nerve injury', 18, 'warn'], ['Brain damage', 9, 'clin']].forEach(([ad, v, r], k) => {
        const y = L.y + k * L.sp, w = (L.x1 - L.x0) * v / 25;
        s += S.t(L.x0 - 10, y + 15, ad, { a: 'end', c: 'k b' }) + S.kutu(L.x0, y, w, 22, { dolgu: r, renk: r, r: 3 }) + S.t(L.x0 + w + 8, y + 16, v + '\x25', { c: 'k b', renk: r });
      });
      const [cx, cy] = L.pc;
      const a = RM() ? 0.75 : Math.min(0.75, mod(t, 6) / 2.5);
      s += S.daire(cx, cy, L.pr, { dolgu: 'line', renk: 'paper', w: 2 }) + (a > 0.005 ? dilim(S, cx, cy, 0, L.pr, 0, a, 'accent') : '');
      if (a > 0.45) s += S.t(cx + L.pr * 0.42, cy + L.pr * 0.42, '3/4', { a: 'middle', c: 'b', renk: 'paper' });
      s += S.t(cx, cy - L.pr - (dar ? 30 : 32), dar ? ['2002–2013 death/brain damage', 'claims'] : ['2002–2013 death and brain', 'damage claims'], { a: 'middle', c: 'k b' })
        + S.t(cx, cy + L.pr + 24, dar ? 'Situational awareness error' : ['In three quarters, situational', 'awareness error'], { a: 'middle', c: 'k b', renk: 'accent' });
      return s;
    }
    const L = dar ? { x0: 40, x1: 340, cy: 92, ca: 52, sy0: 140, sy1: 268, lab: 16 } : { x0: 110, x1: 600, cy: 100, ca: 60, sy0: 128, sy1: 262, lab: 14 };
    const X = (u) => L.x0 + (L.x1 - L.x0) * u, SY = (v) => L.sy1 - (L.sy1 - L.sy0) * (v - 0.3) / 0.75;
    const uNow = i === 0 ? (RM() ? 0.6 : Math.min(0.6, 0.2 + mod(t, 7) * 0.12)) : 0.6;
    const uOlay = 0.35;
    let s = S.kutu(L.x0 - 8, 8, L.x1 - L.x0 + 16, L.sy1 - 0, { dolgu: 'bg', renk: 'line', r: 8 });
    s += S.t(dar ? L.x0 + 4 : L.lab, dar ? 30 : L.cy - 20, 'CO₂', { c: 'k b', renk: 'basic' }) + S.t(dar ? L.x0 + 4 : L.lab, dar ? 134 : L.sy0 + 40, 'SpO₂', { c: 'k b', renk: 'ok' });
    s += S.kutu(L.x0, SY(0.5), L.x1 - L.x0, L.sy1 - SY(0.5), { dolgu: 'crit-soft', renk: 'none', r: 0 })
      + S.t(L.x1 - 6, L.sy1 - 8, 'Zone of harm', { a: 'end', c: 'k b', renk: 'crit' });
    const cap = []; for (let k = 0; k <= 200; k++) { const u = k / 200 * uNow; cap.push([X(u), L.cy - L.ca * (u >= uOlay ? 0 : kapno(u * 24))]); }
    s += S.cizgi(cap, { renk: 'basic', w: 2.2 });
    const sp = []; for (let k = 0; k <= 100; k++) { const u = k / 100 * uNow; sp.push([X(u), SY(FRK_SP(u))]); }
    s += S.cizgi(sp, { renk: 'ok', w: 2.6 });
    s += S.cizgi([[X(uNow), 12], [X(uNow), L.sy1 + 4]], { renk: 'muted', w: 1.4, kesik: true });
    if (i === 0) {
      if (uNow > uOlay) {
        const r = 10 + 8 * mod(t * 1.2, 1);
        s += `<circle cx="${S.f(X(uOlay + 0.02))}" cy="${L.cy}" r="${S.f(r)}" style="fill:none;stroke:${S.renk('accent')};stroke-width:2.4;opacity:${S.f(1 - mod(t * 1.2, 1) * 0.7)}"/>`
          + S.daire(X(uOlay + 0.02), L.cy, 5, { dolgu: 'accent', renk: 'paper' })
          + S.t(X(uOlay) + 26, L.cy - 30, dar ? 'Detection' : 'Detection: no capnogram waveform', { c: 'k b', renk: 'accent' });
      }
    } else if (i === 1) {
      const tx = dar ? 270 : X(0.82), ty = dar ? 54 : 56;
      s += S.ok([[X(0.42), L.cy - 4], [tx - (dar ? 40 : 70), ty + 6]], { renk: 'accent', w: 2 }) + S.ok([[X(0.56), SY(FRK_SP(0.56)) - 6], [tx - (dar ? 40 : 70), ty + 14]], { renk: 'accent', w: 2 });
      s += S.rozet(tx, ty, dar ? 'Circuit disconnection?' : 'Diagnosis: breathing circuit disconnection', { dolgu: 'accent-soft', renk: 'accent', w: dar ? 150 : undefined });
    } else {
      const pr = []; for (let k = 0; k <= 40; k++) { const u = 0.6 + 0.4 * k / 40; pr.push([X(u), SY(FRK_SP(u))]); }
      const s0 = FRK_SP(0.6), mud = []; for (let k = 0; k <= 40; k++) { const u = 0.6 + 0.4 * k / 40; mud.push([X(u), SY(s0 + (1 - s0) * (1 - Math.exp(-(u - 0.6) / 0.08)))]); }
      const g = RM() ? 1 : Math.min(1, mod(t, 6) / 3), n = Math.max(2, Math.round(40 * g) + 1);
      s += S.cizgi(pr.slice(0, n), { renk: 'crit', w: 2.4, kesik: true }) + S.cizgi(mud.slice(0, n), { renk: 'ok', w: 2.8 });
      s += S.t(X(0.98), SY(FRK_SP(0.98)) - 10, dar ? 'No intervention' : 'If no intervention', { a: 'end', c: 'k b', renk: 'crit' })
        + S.t(X(0.98), SY(1) - 10, dar ? 'Early intervention' : 'Early intervention: harm reduced', { a: 'end', c: 'k b', renk: 'ok' });
    }
    s += S.t(X(uOlay), L.sy1 + 22, dar ? 'Event' : 'Event: circuit disconnects', { a: 'middle', c: 'k m' }) + S.cizgi([[X(uOlay), L.sy1 + 4], [X(uOlay), L.sy1 + 8]], { renk: 'muted', w: 2 })
      + S.t(X(uNow) + 4, dar ? 26 : 24, 'now', { c: 'k m' });
    return s;
  }
  VIZ.kl27a_farkindalik = (el) => SEKIL.adim(el, {
    baslik: 'Situational awareness and claims data', vb: [640, 300], vbDar: [360, 400], oto: false, hareket: true,
    adimlar: FRK_AD.map((ad, i) => ({ ad, metin: FRK_METIN[i], ciz: (S, t) => frkCiz(S, i, t) }))
  });

  /* ---------- 9–10) Resimler ---------- */
  VIZ.kl27a_radyasyon = (el) => SEKIL.cizim(el, {
    baslik: 'Radiation protection during fluoroscopy in the operating theatre',
    giris: 'According to the book, the three ways to reduce dose are to limit exposure time, use appropriate barriers and keep away from the source; the numbered parts show these three principles schematically. [[K7 s. 2321]]',
    gorunumler: [{ ad: 'Fluoroscopy set-up', resim: '../img/klinik/27a-radyasyon.webp', en: 1024, boy: 683, noktalar: [
      { x: 524, y: 505, ad: '1. X-ray tube (source)', metin: 'The radiation source is the X-ray tube; one way to reduce dose is to stay away from the source. [[K7 s. 2321]]' },
      { x: 515, y: 226, ad: '2. Image intensifier', metin: 'The image receptor is at the opposite end of the C-arm; the positions of the source and arm determine the area from which a person should keep away (schematic). [[K7 s. 2321]]' },
      { x: 302, y: 275, ad: '3. Lead glass barrier', metin: 'Use of an appropriate barrier is one of the three ways to reduce dose; the lead glass barrier in the picture stands between the source and the anaesthesia working area. [[K7 s. 2321]]' },
      { x: 135, y: 345, ad: '4. Anaesthesia machine (distance)', metin: 'Maximising one\'s distance from the source is one of the three ways to reduce dose. [[K7 s. 2321]]' },
      { x: 878, y: 282, ad: '5. Lead apron and thyroid shield', metin: 'The lead apron and thyroid shield are examples of personal barriers; the book does not detail the barriers, and the part is a schematic depiction. [[K7 s. 2321]]' },
      { x: 914, y: 326, ad: '6. Dosimeter', metin: 'The dosimeter is not mentioned in the book; it is shown schematically in the picture as part of the personal protective equipment. [[K7 s. 2321]]' }
    ] }]
  });

  VIZ.kl27a_ekipman = (el) => SEKIL.cizim(el, {
    baslik: 'Preventable accidents: circuit disconnection, IV line and monitoring items',
    giris: 'Use the diagram to identify the breathing circuit and IV line disconnections listed as human errors in Table 54–1 and the types of equipment failure listed in Table 54–2. [[K7 s. 2330–2331]]',
    gorunumler: [{ ad: 'Station and patient', resim: '../img/klinik/27a-ekipman.webp', en: 1024, boy: 683, noktalar: [
      { x: 350, y: 224, ad: '1. Breathing circuit Y-piece disconnected', metin: 'An unnoticed breathing circuit disconnection is among the preventable human errors (Table 54–1). [[K7 s. 2330–2331]]' },
      { x: 644, y: 290, ad: '2. Ventilator bellows', metin: 'Table 54–2 lists ventilator failure as a preventable equipment failure. [[K7 s. 2331]]' },
      { x: 790, y: 232, ad: '3. Anaesthesia machine (flowmeter / vaporiser)', metin: 'The anaesthesia machine appears under both equipment failure (Table 54–2) and incorrect use (Table 54–1). [[K7 s. 2330–2331]]' },
      { x: 568, y: 128, ad: '4. Monitor (monitoring device)', metin: 'The relative decline in deaths from respiratory events has been attributed to greater use of pulse oximetry and capnometry. [[K7 s. 2320]]' },
      { x: 442, y: 168, ad: '5. Capnography sampling line', metin: 'The capnography line is shown schematically; the use of capnometry is credited with the relative decrease in respiratory deaths. [[K7 s. 2320]]' },
      { x: 752, y: 514, ad: '6. Pulse oximeter probe', metin: 'The increased use of pulse oximetry is credited with the relative decrease in respiratory deaths. [[K7 s. 2320]]' },
      { x: 512, y: 488, ad: '7. Disconnected IV line', metin: 'Intravenous line disconnection is among the preventable human errors (Table 54–1). [[K7 s. 2330]]' },
      { x: 795, y: 378, ad: '8. Laryngoscope', metin: 'Table 54–2 lists laryngoscope failure as a preventable equipment failure. [[K7 s. 2331]]' }
    ] }]
  });
})();
