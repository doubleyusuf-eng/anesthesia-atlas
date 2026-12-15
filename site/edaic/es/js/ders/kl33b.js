(function () {
  'use strict';
  const VIZ = window.VIZ;
  const K = (s) => ` [[K8 C1 s. ${s}]]`;
  const PI = Math.PI;

  /* ---------- sayı ve renk yardımcıları ---------- */
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lp = (a, b, u) => a + (b - a) * u;
  const ez = (u) => { u = cl(u); return u * u * (3 - 2 * u); };
  const n1 = (v) => Math.round(v * 10) / 10;
  const vir = (v, b = 0) => (+v).toFixed(b).replace('.', ',');
  const bin = (v) => v.toLocaleString('es-ES', { maximumFractionDigits: 1 });
  const rs = (i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
  const c = (k) => `var(--${k === 'basic' || k === 'clin' ? 'c-' + k : k})`;
  const mx = (k, o, z) => `color-mix(in srgb, ${c(k)} ${o}%, ${z || 'var(--paper)'})`;

  /* ---------- temel çizim ---------- */
  const P = (d, f, s, w, o = '') => `<path d="${d}" style="fill:${f || 'none'};stroke:${s || 'none'};stroke-width:${w || 1.5};stroke-linecap:round;stroke-linejoin:round;${o}"/>`;
  const E = (x, y, a, b, f, s, w, o = '') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(a)}" ry="${n1(b)}" style="fill:${f || 'none'};stroke:${s || 'none'};stroke-width:${w || 1.2};${o}"/>`;
  const R = (x, y, w, h, r, f, s, k, o = '') => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0, w))}" height="${n1(Math.max(0, h))}" rx="${r}" style="fill:${f || 'none'};stroke:${s || 'none'};stroke-width:${k || 1.5};${o}"/>`;
  const G = (x, y, ic, o = {}) => `<g transform="translate(${n1(x)} ${n1(y)})${o.r ? ` rotate(${n1(o.r)})` : ''}${o.s ? ` scale(${o.s})` : ''}" style="opacity:${o.o ?? 1}">${ic}</g>`;
  const yumusak = (p) => {
    const m = (a, b) => `${n1((a[0] + b[0]) / 2)} ${n1((a[1] + b[1]) / 2)}`;
    let d = 'M' + m(p[p.length - 1], p[0]);
    p.forEach((q, i) => { d += `Q${n1(q[0])} ${n1(q[1])} ${m(q, p[(i + 1) % p.length])}`; });
    return d + 'Z';
  };

  const DEF = `<defs>
    <radialGradient id="kl33b-er"><stop offset="0" style="stop-color:${mx('crit', 38, 'white')}"/><stop offset=".36" style="stop-color:${mx('crit', 55, 'white')}"/><stop offset=".68" style="stop-color:${mx('crit', 92, 'black')}"/><stop offset="1" style="stop-color:${mx('crit', 76, 'white')}"/></radialGradient>
    <radialGradient id="kl33b-sf" cx=".4" cy=".35"><stop offset="0" style="stop-color:${mx('crit', 80, 'white')}"/><stop offset=".7" style="stop-color:${mx('crit', 92, 'black')}"/><stop offset="1" style="stop-color:${mx('crit', 74, 'black')}"/></radialGradient>
    <radialGradient id="kl33b-tr" cx=".4" cy=".35"><stop offset="0" style="stop-color:${mx('warn', 45, 'white')}"/><stop offset="1" style="stop-color:${mx('warn', 88, 'white')}"/></radialGradient>
    <radialGradient id="kl33b-gr" cx=".4" cy=".35"><stop offset="0" style="stop-color:${mx('muted', 35)}"/><stop offset="1" style="stop-color:${mx('muted', 70)}"/></radialGradient>
    <radialGradient id="kl33b-en" cx=".4" cy=".35"><stop offset="0" style="stop-color:${mx('basic', 35, 'white')}"/><stop offset="1" style="stop-color:${mx('basic', 85, 'white')}"/></radialGradient>
    <linearGradient id="kl33b-sv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:${mx('line', 80)}"/><stop offset=".3" style="stop-color:var(--paper)"/><stop offset="1" style="stop-color:${mx('line', 90)}"/></linearGradient>
  </defs>`;

  const eri = (x, y, r, o = {}) => G(x, y, E(0, 0, r, r * (o.b || 1), `url(#kl33b-${o.sf ? 'sf' : 'er'})`, mx('crit', 72, 'black'), 0.9), { r: o.r, o: o.o });
  const trom = (x, y, r, o = {}) => {
    const p = [];
    for (let i = 0; i < 14; i++) { const a = (i / 14) * 2 * PI, q = i % 2 ? r * (o.aktif ? 0.72 : 0.9) : r * (o.aktif ? 1.5 : 1.14); p.push([q * Math.cos(a), q * Math.sin(a) * 0.86]); }
    const renk = o.gri ? 'muted' : 'warn';
    let s = P(yumusak(p), `url(#kl33b-${o.gri ? 'gr' : 'tr'})`, mx(renk, 78, 'black'), 1);
    [[-0.3, -0.15], [0.28, -0.25], [0.05, 0.3], [-0.35, 0.3], [0.42, 0.2]].forEach((g) => { s += E(g[0] * r, g[1] * r, r * 0.11, r * 0.11, mx(renk, 70, 'black')); });
    if (o.kilit) s += P(`M${-r * 0.22} 0V${-r * 0.3}a${r * 0.22} ${r * 0.22} 0 0 1 ${r * 0.44} 0V0`, 'none', 'var(--ink)', 1.8) + R(-r * 0.36, -r * 0.04, r * 0.72, r * 0.52, 1.5, 'var(--ink)');
    return G(x, y, s, { r: o.r, o: o.o });
  };
  /* antikor: (0,0) iki kolun ortası; kollar yukarı (−y) bakar */
  const ab = (x, y, r, s = 1, o = 1, k = 'accent') => G(x, y, P('M0 16V6M0 6L-6.5 -3M0 6L6.5 -3', 'none', 'var(--paper)', 5.4) + P('M0 16V6M0 6L-6.5 -3M0 6L6.5 -3', 'none', c(k), 3) + P('M-10 1.5L-5.5 7.5M10 1.5L5.5 7.5', 'none', mx(k, 65), 2), { r, s, o });
  const igm = (x, y, s = 1, o = 1) => { let g = E(0, 0, 5, 5, c('accent')); for (let i = 0; i < 5; i++) g += G(0, 0, P('M0 -4V-13M0 -13L-5 -20M0 -13L5 -20', 'none', c('accent'), 2.6), { r: i * 72 }); return G(x, y, g, { s, o }); };
  const ilac = (x, y, s = 1, o = 1) => G(x, y, P('M0 -8L7 -4V4L0 8L-7 4V-4Z', mx('clin', 60), c('clin'), 2) + P('M7 4L12 7M-3 -3V3', 'none', c('clin'), 2), { s, o });
  /* yatay damar: düz kas tabakası + endotel hücreleri + lümen */
  const damar = (x, y, w, h, o = {}) => {
    const k = o.k || 11, b = o.b || 44;
    let s = R(x, y, w, h, 0, mx('crit', 9));
    [[y - k, y, 1], [y + h, y + h, -1]].forEach(([yy, e, yon]) => {
      s += R(x, yy, w, k, 0, mx('crit', 38), 'none');
      s += P(`M${x} ${yy + k * 0.5}H${x + w}`, 'none', mx('crit', 55), 1, 'stroke-dasharray:14 6');
      s += P(`M${x} ${yon > 0 ? yy : yy + k}H${x + w}`, 'none', mx('crit', 65), 2);
      const n = Math.round(w / b), bb = w / n;
      for (let i = 0; i < n; i++) {
        const q = x + i * bb;
        s += P(`M${n1(q)} ${e}Q${n1(q + bb / 2)} ${e + yon * 9} ${n1(q + bb)} ${e}Z`, mx('crit', 22), mx('crit', 52), 1);
        s += E(q + bb / 2, e + yon * 1.8, 6.5, 2, mx('basic', 70));
      }
    });
    return s;
  };
  const kirp = (id, x, y, w, h, ic) => `<clipPath id="kl33b-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#kl33b-${id})">${ic}</g>`;
  const torba = (x, y, w, h, renk, dolu = 0.75) => {
    const u = h * (1 - dolu);
    return P(`M${x + w / 2} ${y - 12}V${y}`, 'none', c('muted'), 2) + E(x + w / 2, y - 14, 4, 4, 'none', c('muted'), 2) +
      R(x, y, w, h, 9, mx(renk, 12), c('muted'), 1.8) +
      P(`M${x + 3} ${y + u}Q${x + w / 4} ${y + u - 4} ${x + w / 2} ${y + u}T${x + w - 3} ${y + u}V${y + h - 9}q0 6 -6 6H${x + 9}q-6 0 -6 -6Z`, mx(renk, 68)) +
      R(x + w * 0.22, y + h * 0.42, w * 0.56, h * 0.26, 2, 'var(--paper)', mx('muted', 60), 1) +
      P(`M${x + w / 2} ${y + h}v8`, 'none', c('muted'), 4);
  };
  const tup = (x, y, w, h, renk, dolu, ic = '') => R(x, y, w, h, w / 2, 'url(#kl33b-sv)', c('muted'), 1.6) +
    P(`M${x + 2} ${y + h * (1 - dolu)}H${x + w - 2}V${y + h - w / 2}A${w / 2 - 2} ${w / 2 - 2} 0 0 1 ${x + 2} ${y + h - w / 2}Z`, mx(renk, 45)) + ic +
    R(x - 3, y - 5, w + 6, 11, 3, mx('basic', 70), c('basic'), 1);
  const damla = (x, y, r, k = 'crit', o = 1) => P(`M${n1(x)} ${n1(y - r * 1.7)}C${n1(x + r * 0.5)} ${n1(y - r * 0.8)} ${n1(x + r)} ${n1(y - r * 0.2)} ${n1(x + r)} ${n1(y + r * 0.2)}A${r} ${r} 0 0 1 ${n1(x - r)} ${n1(y + r * 0.2)}C${n1(x - r)} ${n1(y - r * 0.2)} ${n1(x - r * 0.5)} ${n1(y - r * 0.8)} ${n1(x)} ${n1(y - r * 1.7)}Z`, c(k), 'none', 1, `opacity:${o}`);

  /* ---------- ek düğme satırı ve sekme ---------- */
  const segHTML = (ad, liste, sec, oz) => `<div class="seg" role="group" aria-label="${ad}">${liste.map((o) => `<button type="button" ${oz(o)} aria-pressed="${o.d === sec}">${o.ad}</button>`).join('')}</div>`;
  const ekli = (el, gruplar, kur) => {
    const D = {}; gruplar.forEach((g) => { D[g.id] = g.liste[0].d; });
    el.innerHTML = '<div class="kl33b-ic"></div><div class="kl33b-ek">' + gruplar.map((g) => `<div class="kl33b-grup"><span>${g.ad}</span>${segHTML(g.ad, g.liste, D[g.id], (o) => `data-eg="${g.id}" data-ed="${o.d}"`)}</div>`).join('') + '</div>';
    const ek = el.querySelector('.kl33b-ek');
    let ic = el.querySelector('.kl33b-ic'), temiz = kur(ic, D);
    ek.addEventListener('click', (e) => {
      const b = e.target.closest('[data-eg]'); if (!b) return;
      D[b.dataset.eg] = b.dataset.ed;
      ek.querySelectorAll(`[data-eg="${b.dataset.eg}"]`).forEach((z) => z.setAttribute('aria-pressed', z === b));
      const s = ic.querySelector('[data-s][aria-pressed="true"]'), r = ic.querySelector('input[type=range]');
      if (s) s.click(); else if (r) r.dispatchEvent(new Event('input', { bubbles: true }));
      else { temiz && temiz(); const y = document.createElement('div'); y.className = 'kl33b-ic'; ic.replaceWith(y); ic = y; temiz = kur(ic, D); }
    });
    return () => { temiz && temiz(); };
  };
  const sekme = (el, ad, L) => {
    el.innerHTML = `<div class="kl33b-sekme">${segHTML(ad, L.map((l, i) => ({ d: i, ad: l.ad })), 0, (o) => `data-sk="${o.d}"`)}</div><div class="kl33b-yer"></div>`;
    const ust = el.querySelector('.kl33b-sekme'), yer = el.querySelector('.kl33b-yer');
    let temiz = null;
    const git = (i) => { temiz && temiz(); yer.innerHTML = '<div></div>'; temiz = L[i].kur(yer.firstElementChild); };
    ust.addEventListener('click', (e) => { const b = e.target.closest('[data-sk]'); if (!b) return; ust.querySelectorAll('button').forEach((z) => z.setAttribute('aria-pressed', z === b)); git(+b.dataset.sk); });
    git(0);
    return () => { temiz && temiz(); };
  };

  /* ========== 1) Zar kusuru ========== */
  const membranSahne = (el) => ekli(el, [{ id: 'sp', ad: 'Enfermedad grave:', liste: [{ d: 'ninguna', ad: 'Sin esplenectomía' }, { d: 'var', ad: 'Con esplenectomía' }] }], (ic, D) => SEKIL.sahne(ic, {
    baslik: 'Membrana del hematíe, red de espectrina y vida del hematíe', vb: [640, 400], vbDar: [380, 530], hareket: true,
    secenek: { id: 'h', ad: 'Célula', liste: [{ d: 'n', ad: 'Normal' }, { d: 's', ad: 'Esferocitosis' }, { d: 'e', ad: 'Eliptocitosis' }] },
    ciz: (S, t, p) => {
      const dar = S.dar, kus = p.h !== 'n';
      let s = DEF;
      /* hücre: önden + kesit */
      const A = dar ? [95, 70] : [105, 78], B = dar ? [285, 70] : [105, 222], rr = dar ? 44 : 52;
      s += p.h === 'n' ? eri(A[0], A[1], rr) : p.h === 's' ? eri(A[0], A[1], rr * 0.82, { sf: 1 }) : eri(A[0], A[1], rr * 1.15, { b: 0.56, sf: 0 });
      const ky = (u) => { if (p.h === 'n') { const q = u * u; return rr * 2 * Math.sqrt(1 - q) * (0.0518 + 0.50065 * q - 0.2807 * q * q) * 1.5; } return rr * (p.h === 's' ? 0.82 : 0.48) * Math.sqrt(1 - u * u); };
      const gx = rr * (p.h === 'n' ? 1 : p.h === 's' ? 0.82 : 1.15), us = [], al = [];
      for (let i = 0; i <= 48; i++) { const u = -Math.cos((i / 48) * PI); us.push([B[0] + u * gx, B[1] - ky(u)]); al.unshift([B[0] + u * gx, B[1] + ky(u)]); }
      s += P(S.d(us.concat(al)) + 'Z', mx('crit', 62, 'white'), mx('crit', 82, 'black'), 3.4);
      s += S.t(A[0], A[1] + rr + 20, 'frontal', { a: 'middle', c: 'k m' }) + S.t(B[0], B[1] + (dar ? rr + 20 : 64), 'corte lateral', { a: 'middle', c: 'k m' });
      /* büyütülmüş zar */
      const x0 = dar ? 14 : 220, x1 = dar ? 366 : 628, y0 = dar ? 210 : 92, W = x1 - x0;
      s += R(x0, y0 - 62, W, 210, 12, mx('basic', 7), c('line'), 1.2) + R(x0, y0 + 40, W, 108, 12, mx('crit', 13)) + R(x0, y0 + 40, W, 40, 0, mx('crit', 13));
      s += S.t(x0 + 10, y0 - 44, 'plasma', { c: 'k m' }) + S.t(x1 - 10, y0 + 138, 'intracelular', { a: 'end', c: 'k m' });
      const n = Math.floor((W - 12) / 12);
      for (let i = 0; i < n; i++) {
        const x = x0 + 12 + i * ((W - 24) / (n - 1)), d = Math.sin(t * 1.6 + i * 0.45) * 1.4;
        s += P(`M${n1(x - 2)} ${n1(y0 + 5 + d)}v11M${n1(x + 2)} ${n1(y0 + 5 + d)}v11M${n1(x - 2)} ${n1(y0 + 35 + d)}v-11M${n1(x + 2)} ${n1(y0 + 35 + d)}v-11`, 'none', mx('warn', 60), 1.4);
        s += E(x, y0 + d, 5, 5, mx('crit', 58, 'white'), mx('crit', 80, 'black'), 0.9) + E(x, y0 + 40 + d, 5, 5, mx('crit', 58, 'white'), mx('crit', 80, 'black'), 0.9);
      }
      /* spektrin ağı: düğümler arasında kıvrık lifler */
      const m = dar ? 5 : 6, ad = (W - 40) / m, ky0 = y0 + 62, ky1 = y0 + 96;
      const lif = (a, b, kop) => { const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; if (kop && u > 0.34 && u < 0.66) { if (pts.length && pts[pts.length - 1]) pts.push(null); continue; } const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), q = Math.sin(u * PI * 6) * 4 + (kop ? Math.sin(Math.min(u, 1 - u) / 0.34 * 1.5) * 9 : 0); pts.push([a[0] + dx * u - (dy / L) * q, a[1] + dy * u + (dx / L) * q]); } let d = '', yeni = true; pts.forEach((q) => { if (!q) { yeni = true; return; } d += (yeni ? 'M' : 'L') + n1(q[0]) + ' ' + n1(q[1]); yeni = false; }); return P(d, 'none', kop ? c('crit') : c('basic'), 3); };
      for (let i = 0; i < m; i++) {
        const a = [x0 + 20 + i * ad, ky0], b = [x0 + 20 + (i + 1) * ad, ky0], o = [x0 + 20 + (i + 0.5) * ad, ky1];
        s += lif(a, b, kus && i % 2 === 1) + lif(a, o, kus && i % 3 === 0) + lif(o, b, false);
      }
      for (let i = 0; i <= m; i++) { const x = x0 + 20 + i * ad; s += P(`M${n1(x)} ${y0 + 44}V${ky0}`, 'none', c('basic'), 5) + E(x, ky0, 6, 6, 'url(#kl33b-en)', c('basic')); if (i < m) s += E(x + ad / 2, ky1, 5, 5, 'url(#kl33b-en)', c('basic')); }
      s += S.t(x0 + 14, y0 + 126, 'red de espectrina', { c: 'b k', renk: 'basic' });
      /* katyonlar ve lipit kaybı */
      const ks = kus ? 5 : 1;
      for (let i = 0; i < ks; i++) {
        const u = (t * (kus ? 0.32 : 0.1) + i * 0.37) % 1, x = x0 + W * (kus ? 0.2 + i * 0.15 : 0.46), y = lp(y0 - 26, y0 + 116, i % 2 ? 1 - u : u);
        s += E(x, y, 9, 9, c('accent'), 'var(--paper)', 1.5) + P(`M${n1(x - 4)} ${n1(y)}h8M${n1(x)} ${n1(y - 4)}v8`, 'none', 'var(--paper)', 1.8);
      }
      s += S.t(x0 + W * 0.46, y0 - 44, kus ? 'aumenta la permeabilidad' : 'pasan pocos cationes', { a: 'middle', c: 'b k', renk: 'accent' });
      if (kus) {
        for (let i = 0; i < 3; i++) { const u = (t * 0.22 + i / 3) % 1, x = x1 - 46 + Math.sin(i * 2 + u * 3) * 14, y = lp(y0 - 8, y0 - 34, u); for (let j = 0; j < 4; j++) s += E(x + (j % 2) * 7, y + (j > 1 ? 7 : 0), 4, 4, mx('crit', 58, 'white'), mx('crit', 80, 'black'), 0.8, `opacity:${n1(1 - u * 0.7)}`); }
        s += S.t(x1 - 10, y0 - 44, 'pérdida de lípidos', { a: 'end', c: 'b k', renk: 'crit' });
      }
      /* ömür ekseni */
      const ex0 = dar ? 24 : 40, ex1 = dar ? 356 : 610, ey = dar ? 474 : 350, X = (g) => lp(ex0, ex1, g / 80);
      s += S.ok([[ex0, ey], [ex1 + 8, ey]], { renk: 'muted', w: 1.6 });
      for (let g = 0; g <= 80; g += 10) s += P(`M${n1(X(g))} ${ey}v5`, 'none', c('muted'), 1.4) + (g % 20 ? '' : S.t(X(g), ey + 20, String(g), { a: 'middle', c: 'k m' }));
      s += S.t((ex0 + ex1) / 2, ey + 38, 'vida del hematíe (días)', { a: 'middle', c: 'k' });
      if (!kus) s += S.t((ex0 + ex1) / 2, ey - 22, dar ? 'El intervalo de supervivencia corresponde a un defecto grave de membrana' : 'El intervalo de supervivencia del libro corresponde a un defecto grave de membrana', { a: 'middle', c: 'k m' });
      else {
        const v = D.sp === 'var', b = v ? [40, 70] : [20, 30];
        if (v) s += R(X(20), ey - 26, X(30) - X(20), 22, 6, 'none', c('muted'), 1.4, 'stroke-dasharray:4 3') + S.ok([[X(31), ey - 15], [X(39), ey - 15]], { renk: 'ok' });
        s += R(X(b[0]), ey - 26, X(b[1]) - X(b[0]), 22, 6, mx(v ? 'ok' : 'crit', 55), c(v ? 'ok' : 'crit'));
        for (let i = 0; i < (v ? 4 : 2); i++) s += eri(X(b[0]) + (i + 0.5) * ((X(b[1]) - X(b[0])) / (v ? 4 : 2)), ey - 15, 7.5, { sf: p.h === 's', b: p.h === 'e' ? 0.56 : 1 });
        s += S.t((X(b[0]) + X(b[1])) / 2, ey - 33, v ? '40–70 días' : '20–30 días', { a: 'middle', c: 'b' });
      }
      return s;
    },
    metin: (p) => p.h === 'n' ? `<b>Célula normal.</b> La red de espectrina bajo la membrana es continua y la sostiene. Seleccione un defecto.${K(1094)}` :
      `<b>${p.h === 's' ? 'Esferocitosis hereditaria (1 de cada 5000)' : 'Eliptocitosis hereditaria'}.</b> Herencia autosómica dominante. La membrana es más permeable a los cationes; sin energía, pierde lípidos. ` + (D.sp === 'var' ? 'La esplenectomía alarga la vida del hematíe a 40–70 días, pero aumenta la predisposición a la septicemia neumocócica; se valora vacunar antes de la cirugía.' : 'En la enfermedad grave, la vida del hematíe baja a 20–30 días.') + K(1094)
  }));
  VIZ.kl33b_membran = (el) => sekme(el, 'Vista', [
    { ad: 'Membrana y vida', kur: membranSahne },
    { ad: 'Vista frontal: reconozca las células', kur: (h) => SEKIL.cizim(h, { baslik: 'Hematíe normal, esferocito y eliptocito', giris: `Distinga los tres grupos de células por la forma y la palidez central.${K(1094)}`,
      gorunumler: [{ ad: 'Frontal', resim: '../img/klinik/33b-eritrosit-bicim.webp', en: 1024, boy: 683, noktalar: [
        { x: 176, y: 258, ad: 'Hematíe normal', metin: `Disco bicóncavo; el centro es pálido. La red de espectrina sostiene la membrana.${K(1094)}` },
        { x: 511, y: 260, ad: 'Esferocito', metin: `Célula redonda y densa, sin palidez central. La esferocitosis hereditaria afecta a 1 de cada 5000 personas y es autosómica dominante.${K(1094)}` },
        { x: 844, y: 261, ad: 'Eliptocito', metin: `Célula ovalada. En la eliptocitosis también se cree que el defecto se debe a una mutación de la espectrina; la herencia es autosómica dominante.${K(1094)}` }] }] }) }
  ]);

  /* ========== 2) Soğuk / sıcak antikor ========== */
  const aglutininSahne = (el) => SEKIL.sahne(el, {
    baslik: 'Aglutinación de hematíes según la temperatura de la sangre', vb: [640, 380], vbDar: [380, 440], hareket: true,
    secenek: { id: 'a', ad: 'Anticuerpo', liste: [{ d: 's', ad: 'Frío (IgM/IgG)' }, { d: 'w', ad: 'Caliente (IgG)' }] },
    param: [{ id: 'T', ad: 'T. de sangre', min: 15, max: 37, adim: 1, deger: 22, birim: '°C' }],
    ciz: (S, t, p) => {
      const dar = S.dar, sg = p.a === 's', k = sg ? ez((37 - p.T) / 12) : 0;
      let s = DEF;
      /* termometre */
      const tx = dar ? 30 : 44, ty0 = 40, ty1 = 190, Y = (v) => lp(ty1, ty0, (v - 15) / 22), tr = p.T === 37 ? 'ok' : p.T <= 25 ? 'basic' : 'warn';
      s += R(tx - 9, ty0 - 12, 18, ty1 - ty0 + 24, 9, 'url(#kl33b-sv)', c('muted'), 1.6) + E(tx, ty1 + 18, 15, 15, c(tr), c('muted'), 1.6) + R(tx - 4, Y(p.T), 8, ty1 + 12 - Y(p.T), 4, c(tr));
      s += R(tx + 12, Y(25), 5, Y(20) - Y(25), 2, mx('basic', 70));
      s += S.t(tx + 22, Y(37) + 5, '37 °C', { c: 'b k', renk: 'ok' }) + S.t(tx + 22, Y(22.5) + (dar ? -3 : 5), dar ? ['temperatura', 'ambiente'] : ['temperatura', 'ambiente'], { c: 'k m', lh: 15 });
      /* damar */
      const x0 = dar ? 100 : 150, W = S.w - x0 - 8, y0 = 62, H = 118, n = dar ? 10 : 16, m = dar ? 2 : 3, r = dar ? 13 : 15, L = W + 60;
      s += damar(x0, y0, W, H, { k: 13 });
      let h = '', bag = '';
      const hiz = lp(58, 9, k), ofs = [[0, 0], [1.75, 0.35], [-1.7, 0.5], [0.75, 1.75], [-0.85, 1.9], [0.3, -1.8]], yer = [];
      for (let i = 0; i < n; i++) {
        const g = i % m, j = Math.floor(i / m), q = ofs[j % 6];
        const fx = (i * L) / n, fy = y0 + 22 + ((i * 41) % (H - 44));
        const ux = ((g + 0.5) * L) / m + q[0] * r, uy = y0 + H / 2 + q[1] * r * 0.95;
        const x = x0 - 30 + ((lp(fx, ux, k) + t * hiz) % L + L) % L, y = lp(fy, uy, k);
        yer.push([x, y, g, j]);
        h += eri(x, y, r, { b: lp(0.62 + 0.38 * rs(i), 0.96, k), r: rs(i + 3) * 180 * (1 - k) });
        if (!sg) [20, 140, 260].forEach((a) => { const z = ((a + i * 37) * PI) / 180; bag += ab(x + Math.cos(z) * (r + 3), y + Math.sin(z) * (r + 3), a + i * 37 - 90, 0.52); });
      }
      if (k > 0.35) yer.forEach((a, i) => yer.forEach((b, j) => { if (j > i && a[2] === b[2]) { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d < r * 2.35) bag += ab((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / PI, 0.6, cl((k - 0.35) * 2)); } }));
      s += kirp('agk', x0, y0 + 1, W, H - 2, h + bag);
      s += S.ok([[x0 + W / 2 - lp(44, 14, k), 32], [x0 + W / 2 + lp(44, 14, k), 32]], { renk: 'crit', w: lp(4, 2, k) }) + S.t(x0 + W / 2 + 58, 37, k > 0.7 ? 'flujo lento' : 'flujo', { c: 'k m' });
      /* alt sahne */
      const ay = dar ? 270 : 236;
      if (sg) {
        const on = p.T === 37, rk = on ? 'ok' : 'muted', bx = dar ? 40 : 190, kx = dar ? 130 : 300, kw = dar ? 130 : 160, dx = dar ? 320 : 540;
        s += torba(bx, ay, 46, 72, 'crit') ;
        s += R(kx, ay + 10, kw, 84, 10, mx(rk, 14), c(rk), 2);
        let d = `M${bx + 23} ${ay + 80}V${ay + 108}H${kx + 16}V${ay + 80}`; const nk = dar ? 4 : 5, a = (kw - 32) / (nk * 2);
        for (let i = 0; i < nk; i++) { const q = kx + 16 + i * 2 * a; d += `V${ay + 30}a${n1(a / 2)} ${n1(a / 2)} 0 0 1 ${n1(a)} 0V${ay + 74}a${n1(a / 2)} ${n1(a / 2)} 0 0 0 ${n1(a)} 0`; }
        d += `V${ay + 50}H${dx}V${y0 + H + 4}`;
        s += P(d, 'none', mx('crit', 35), 7) + P(d, 'none', on ? c('crit') : mx('crit', 70, 'white'), 3.4, t ? `stroke-dasharray:9 7;stroke-dashoffset:${n1(-t * 26)}` : '');
        s += S.t(kx + kw / 2, ay + 130, on ? 'objetivo 37 °C' : 'objetivo de calentamiento 37 °C', { a: 'middle', c: 'b k', renk: on ? 'ok' : 'ink' });
      } else {
        const a = dar ? 24 : 170, g = dar ? 112 : 150;
        s += torba(a, ay, 46, 72, 'crit') + S.t(a + 23, ay + 100, 'sangre del donante', { a: 'middle', c: 'k' });
        s += S.t(a + g * 0.64, ay + 46, '+', { a: 'middle', c: 'b' });
        s += tup(a + g - 12, ay - 6, 26, 88, 'warn', 0.66, ab(a + g - 1, ay + 42, 20, 0.55) + ab(a + g + 5, ay + 62, -30, 0.55)) + S.t(a + g, ay + 100, 'plasma del paciente', { a: 'middle', c: 'k' });
        s += S.ok([[a + g * 1.36, ay + 40], [a + g * 1.66, ay + 40]], { renk: 'muted' });
        let kme = ''; [[0, 0], [9, 4], [-7, 7], [3, 12], [-3, -8]].forEach((q, i) => { kme += eri(a + g * 2 + 1 + q[0] * 0.8, ay + 54 + q[1], 6.4, { b: 0.85 }); });
        s += tup(a + g * 2 - 14, ay - 6, 30, 88, 'warn', 0.66, kme);
        s += P(`M${a + g * 2 + 28} ${ay + 26}l16 16m0 -16l-16 16`, 'none', c('crit'), 4);
        s += S.t(a + g * 2, ay + 100, dar ? ['pruebas cruzadas', 'difíciles'] : 'pruebas cruzadas difíciles', { a: 'middle', c: 'b k', renk: 'crit', lh: 15 });
      }
      return s;
    },
    metin: (p) => p.a === 's' ? (p.T === 37 ? `<b>Anticuerpo frío, ${p.T} °C.</b> Las células fluyen una a una. Se calientan los hematíes transfundidos y todos los líquidos, y la temperatura corporal se mantiene con rigor en 37 °C.${K(1095)}` : `<b>Anticuerpo frío, ${p.T} °C.</b> Cuando la sangre baja a temperatura ambiente o menos, los hematíes se aglutinan. Caliente hasta volver a 37 °C.${K(1095)}`) :
      `<b>Anticuerpo caliente, ${p.T} °C.</b> La hemólisis está mediada por IgG. Hay anemia crónica y Coombs positivo; las pruebas cruzadas son difíciles. En cirugía electiva, planifique la fuente de sangre con antelación.${K(1095)}`
  });
  VIZ.kl33b_aglutinin = (el) => sekme(el, 'Vista', [
    { ad: 'Intravascular', kur: aglutininSahne },
    { ad: 'Calentamiento en el quirófano', kur: (h) => SEKIL.cizim(h, { baslik: 'Montaje de calentamiento en un paciente con anticuerpos fríos', giris: `¿Qué se calienta en un paciente con anticuerpos fríos? Toque un número.${K(1095)}`,
      gorunumler: [{ ad: 'Lateral', resim: '../img/klinik/33b-isitma.webp', en: 1024, boy: 683, noktalar: [
        { x: 486, y: 348, ad: 'Manta de aire caliente', metin: `La temperatura corporal se mantiene con rigor en 37 °C.${K(1095)}` },
        { x: 694, y: 265, ad: 'Calentador de líquidos', metin: `Tanto los hematíes transfundidos como todos los líquidos deben estar tibios.${K(1095)}` },
        { x: 683, y: 84, ad: 'Bolsa de hematíes', metin: `Los hematíes se administran calentados para evitar la aglutinación.${K(1095)}` },
        { x: 230, y: 292, ad: 'Cable de la sonda de temperatura', metin: `El objetivo de temperatura corporal es 37 °C.${K(1095)}` }] }] }) }
  ]);

  /* ========== 3) İlaca bağlı hemoliz ========== */
  VIZ.kl33b_ilachemoliz = (el) => SEKIL.sahne(el, {
    baslik: 'Las tres vías de la hemólisis inmune inducida por fármacos', vb: [640, 340], vbDar: [380, 460], hareket: true, sure: 9,
    secenek: { id: 'm', ad: 'Vía', liste: [{ d: 'r', ad: 'Tipo receptor' }, { d: 's', ad: 'Espectador inocente' }, { d: 'o', ad: 'Autoinmune' }] },
    ciz: (S, t, p) => {
      const dar = S.dar, C = dar ? [190, 118] : [140, 170], r = dar ? 88 : 108, yon = dar ? 90 : 0, acs = [-38, 0, 38].map((a) => a + yon);
      const pos = (a, d) => [C[0] + (r + d) * Math.cos((a * PI) / 180), C[1] + (r + d) * Math.sin((a * PI) / 180)];
      const liz = ez((t - 5.6) / 2.2);
      let s = DEF + R(2, 2, S.w - 4, S.h - 4, 14, mx('warn', 6), c('line'), 1);
      s += S.t(S.w - 14, S.h - 14, 'plasma', { a: 'end', c: 'k m' });
      /* eritrosit: zarı liziste açılır, hemoglobin dağılır */
      s += E(C[0], C[1], r, r, 'url(#kl33b-er)', 'none', 1, `opacity:${n1(1 - liz * 0.65)}`);
      const par = 15, acik = liz * 12;
      for (let i = 0; i < par; i++) {
        const a0 = (i * 24 + acik / 2) * PI / 180, a1 = ((i + 1) * 24 - acik / 2) * PI / 180, rr = r + liz * 5;
        [0, 6].forEach((q) => { s += P(`M${n1(C[0] + (rr - q) * Math.cos(a0))} ${n1(C[1] + (rr - q) * Math.sin(a0))}A${n1(rr - q)} ${n1(rr - q)} 0 0 1 ${n1(C[0] + (rr - q) * Math.cos(a1))} ${n1(C[1] + (rr - q) * Math.sin(a1))}`, 'none', mx('crit', 80, 'black'), 2.6); });
      }
      if (liz > 0) for (let i = 0; i < 26; i++) { const a = i * 2.4, d = r * (0.35 + rs(i) * 0.5) + liz * (25 + rs(i + 9) * 46); const q = [C[0] + d * Math.cos(a), C[1] + d * Math.sin(a)]; if (q[0] > 8 && q[1] > 8) s += E(q[0], q[1], 3.6, 3.6, c('crit'), 'none', 1, `opacity:${n1(liz * 0.85)}`); }
      s += S.t(dar ? 16 : C[0], dar ? 28 : 316, liz > 0.6 ? 'hemólisis' : 'hematíe', { a: dar ? undefined : 'middle', c: 'b', renk: 'crit' });
      if (p.m === 'r') {
        acs.forEach((a, i) => {
          const u0 = ez((t - i * 0.25) / 1.9), h = pos(a, 6), b = dar ? [60 + (2 - i) * 130, 425] : [600, 80 + i * 90], q = [lp(b[0], h[0], u0), lp(b[1], h[1], u0)]; s += ilac(q[0], q[1], 1.15);
          const u = ez((t - 2.3 - i * 0.25) / 2), g = pos(a, 25), w = [lp(b[0], g[0], u), lp(b[1] - (dar ? 10 : 0), g[1], u)]; if (t > 2.3) s += ab(w[0], w[1], a - 90, 1.35);
        });
        if (dar) s += S.t(28, 330, '1  el fármaco se fija a la membrana', { c: 'b k', renk: 'clin' }) + (t > 2.3 ? S.t(28, 352, '2  el anticuerpo se une al complejo fármaco–membrana', { c: 'b k', renk: 'accent' }) : '');
        else s += S.t(400, 60, '1  el fármaco se fija a la membrana', { c: 'b k', renk: 'clin' }) + (t > 2.3 ? S.t(400, 300, ['2  el anticuerpo se une al', '    complejo fármaco–membrana'], { c: 'b k', renk: 'accent' }) : '');
      } else if (p.m === 's') {
        const M = dar ? [190, 350] : [470, 170], uz = dar ? [40, 420] : [610, 60];
        const d1 = ez(t / 1.7), git = ez((t - 3.6) / 1.9), prot = (x, y, o = 1) => G(x, y, P(yumusak([[-24, -10], [-8, -19], [12, -15], [25, -4], [20, 13], [2, 18], [-17, 14]]), 'url(#kl33b-en)', c('basic'), 1.6), { o });
        s += prot(M[0], M[1]) + ilac(lp(uz[0], M[0] + 20, d1), lp(uz[1], M[1] - 17, d1), 1.15);
        const ig0 = dar ? [M[0] - 62, M[1] - 8] : [M[0] - 62, M[1] + 6], ig1 = pos(yon, 22), o = ez((t - 1.8) / 1.4);
        if (o > 0) s += igm(lp(ig0[0], ig1[0], git), lp(ig0[1], ig1[1], git), 1.1, n1(o));
        s += S.t(M[0] + (dar ? 36 : 0), M[1] + (dar ? 6 : 42), 'proteína plasmática', { a: dar ? undefined : 'middle', c: 'b k', renk: 'basic' });
        s += S.t(M[0] + (dar ? 36 : 34), M[1] - (dar ? 22 : 24), 'fármaco', { c: 'b k', renk: 'clin' });
        if (o > 0.5) s += S.t(dar ? 28 : lp(ig0[0], ig1[0] + 8, git), dar ? 285 : lp(ig0[1], ig1[1], git) - 34, git > 0.9 ? 'la IgM da reacción cruzada' : 'se forma IgM', { a: dar ? undefined : git > 0.9 ? undefined : 'middle', c: 'b k', renk: 'accent' });
      } else {
        const M = dar ? [190, 370] : [500, 170], uz = dar ? [350, 440] : [615, 40], d1 = ez(t / 1.7);
        let g = P(yumusak([[-44, -18], [-18, -34], [18, -33], [44, -14], [46, 14], [20, 33], [-18, 33], [-45, 18]]), mx('basic', 34, 'white'), c('basic'), 2);
        for (let i = 0; i < 4; i++) g += P(`M${-34 + i * 4} ${-12 + i * 8}q14 -7 28 0`, 'none', mx('basic', 70), 1.4);
        g += E(18, 0, 18, 18, mx('basic', 75, 'white'), c('basic')); for (let i = 0; i < 6; i++) g += E(18 + 11 * Math.cos(i * PI / 3), 11 * Math.sin(i * PI / 3), 3.6, 3.6, mx('basic', 80, 'black'));
        s += G(M[0], M[1], g) + ilac(lp(uz[0], M[0] + 34, d1), lp(uz[1], M[1] - (dar ? -40 : 38), d1), 1.15);
        acs.forEach((a, i) => { if (t < 2 + i * 0.3) return; const u = ez((t - 2 - i * 0.3) / 2.6), b = pos(a, 6); s += ab(lp(M[0] - (dar ? 0 : 46), b[0], u), lp(M[1] - (dar ? 34 : 0), b[1], u), a - 90, 1.35); });
        s += S.t(dar ? 20 : M[0], dar ? 400 : M[1] + 56, dar ? ['célula productora', 'de anticuerpos'] : 'célula productora de anticuerpos', { a: dar ? undefined : 'middle', c: 'b k', renk: 'basic', lh: 16 });
        s += S.t(dar ? 300 : 596, dar ? 418 : 110, 'fármaco', { c: 'b k', renk: 'clin' });
        if (t > 2.6) s += S.t(dar ? 24 : 330, dar ? 300 : 96, 'IgG', { c: 'b k', renk: 'accent' });
      }
      return s;
    },
    metin: (p) => ({
      r: `<b>Tipo receptor (p. ej., penicilina).</b> El fármaco se une a la membrana del hematíe; el anticuerpo va dirigido contra este complejo fármaco–membrana.`,
      s: `<b>Espectador inocente (p. ej., quinidina, sulfonamida).</b> El fármaco se une a una proteína plasmática. La IgM que se forma da reacción cruzada con el hematíe.`,
      o: `<b>Autoinmune.</b> El fármaco estimula la producción de anticuerpos; la IgG se une directamente al hematíe. No hay fármaco sobre la célula.`
    })[p.m] + ` La hemólisis suele cesar al suspender el fármaco.${K(1095)}`
  });

  /* ========== 4) ITP / TTP ========== */
  const dalak = (x, y, s, o = 1) => {
    let g = P('M-62 -22C-52 -52 20 -60 56 -34C80 -14 74 24 48 38C36 44 30 30 20 22C4 10 -18 14 -34 26C-54 38 -72 8 -62 -22Z', mx('crit', 62, 'black'), mx('crit', 60, 'black'), 3);
    g += P('M-54 -20C-44 -44 18 -51 51 -29C70 -13 65 18 47 29C38 32 34 22 22 13C4 1 -20 5 -36 17C-50 26 -62 4 -54 -20Z', mx('crit', 72, 'white'));
    [[-38, -16], [-14, -30], [12, -32], [36, -18], [50, 4], [-30, 4], [2, -10], [28, 0]].forEach((q) => { g += E(q[0], q[1], 7, 6, mx('basic', 45, 'white'), mx('crit', 60, 'black'), 1) + E(q[0], q[1], 2, 2, c('crit')); });
    g += P('M6 13C10 34 12 46 14 60M14 16C20 34 22 46 24 60', 'none', c('crit'), 5);
    return G(x, y, g, { s, o });
  };
  const kemik = (x, y, w, h) => {
    let s = P(`M${x} ${y + 24}C${x - 12} ${y - 4} ${x + w * 0.35} ${y - 8} ${x + w * 0.5} ${y + 8}C${x + w * 0.65} ${y - 8} ${x + w + 12} ${y - 4} ${x + w} ${y + 24}C${x + w - 4} ${y + 44} ${x + w * 0.84} ${y + 54} ${x + w * 0.82} ${y + 74}V${y + h}H${x + w * 0.18}V${y + 74}C${x + w * 0.16} ${y + 54} ${x + 4} ${y + 44} ${x} ${y + 24}Z`, mx('warn', 24, 'white'), mx('warn', 60, 'black'), 2);
    s += P(`M${x + w * 0.1} ${y + 24}C${x + 4} ${y + 6} ${x + w * 0.36} ${y + 2} ${x + w * 0.5} ${y + 17}C${x + w * 0.64} ${y + 2} ${x + w - 4} ${y + 6} ${x + w * 0.9} ${y + 24}C${x + w * 0.86} ${y + 42} ${x + w * 0.72} ${y + 54} ${x + w * 0.7} ${y + 74}V${y + h}H${x + w * 0.3}V${y + 74}C${x + w * 0.28} ${y + 54} ${x + w * 0.14} ${y + 42} ${x + w * 0.1} ${y + 24}Z`, mx('crit', 62, 'white'));
    for (let i = 0; i < Math.round(h / 12); i++) { const yy = y + 18 + i * 11, g = yy < y + 62 ? 0.34 : 0.17, xx = x + w * (0.5 + (rs(i) - 0.5) * 2 * g); if (yy < y + h - 8) s += P(`M${n1(xx - 9)} ${n1(yy)}q6 -7 13 -1t8 4`, 'none', mx('warn', 30, 'white'), 2.4); }
    return s;
  };
  VIZ.kl33b_immun = (el) => ekli(el, [
    { id: 'd', ad: 'PTI:', liste: [{ d: 'y', ad: 'Bazo in situ' }, { d: 'c', ad: 'Bazo extirpado' }] },
    { id: 'pd', ad: 'PTT:', liste: [{ d: 'y', ad: 'Sin recambio plasmático' }, { d: 'v', ad: 'Con recambio plasmático' }] }
  ], (ic, D) => SEKIL.sahne(ic, {
    baslik: 'Mecanismos de la PTI y la PTT', vb: [640, 370], vbDar: [380, 420], hareket: true,
    secenek: { id: 'h', ad: 'Enfermedad', liste: [{ d: 'i', ad: 'PTI' }, { d: 't', ad: 'PTT' }] },
    ciz: (S, t, p) => {
      const dar = S.dar, W = S.w; let s = DEF;
      if (p.h === 'i') {
        const cik = D.d === 'c', y0 = 44, H = 84, n = cik ? (dar ? 11 : 18) : (dar ? 4 : 6), kx = dar ? 30 : 60, kw = dar ? 92 : 110, dx = dar ? 276 : 490, dy = dar ? 290 : 280;
        s += kemik(kx, 190, kw, dar ? 200 : 168);
        const kol = (x, y1) => R(x - 15, y0 + H - 2, 30, y1 - y0 - H, 0, mx('crit', 12)) + P(`M${x - 15} ${y0 + H + 10}V${y1}M${x + 15} ${y0 + H + 10}V${y1}`, 'none', mx('crit', 55), 5);
        s += damar(6, y0, W - 12, H) + kol(kx + kw / 2, 196) + kol(dx, dy - (dar ? 40 : 46));
        s += cik ? P(`M${dx - 62} ${dy - 22}C${dx - 52} ${dy - 52} ${dx + 20} ${dy - 60} ${dx + 56} ${dy - 34}C${dx + 80} ${dy - 14} ${dx + 74} ${dy + 24} ${dx + 48} ${dy + 38}C${dx + 4} ${dy + 10} ${dx - 18} ${dy + 14} ${dx - 34} ${dy + 26}C${dx - 54} ${dy + 38} ${dx - 72} ${dy + 8} ${dx - 62} ${dy - 22}Z`, 'none', c('muted'), 2, 'stroke-dasharray:6 5') + S.t(dx, dy + 2, 'extirpado', { a: 'middle', c: 'k m' }) + P(`M${dx - 13} ${y0 + H + 14}h26`, 'none', c('ink'), 5) : dalak(dx, dy, dar ? 0.95 : 1.15);
        let a = '';
        [0, 1, 2, 3].forEach((i) => { a += eri(((i * (W / 4) + t * 34) % (W + 40)) - 20, y0 + 20 + ((i * 29) % 50), 12, { b: 0.7, r: i * 40 }); });
        for (let i = 0; i < n; i++) { const x = ((i * (W / n) + t * 34 + 20) % (W + 30)) - 15, y = y0 + 16 + ((i * 37) % (H - 32)), q = i % 3 ? 7 : 9.5; a += trom(x, y, q, { r: i * 50 }); [-50, 70, 190].forEach((g) => { const z = (g + i * 31) * PI / 180; a += ab(x + (q + 3) * Math.cos(z), y + (q + 3) * Math.sin(z), g + i * 31 - 90, 0.5); }); }
        s += kirp('itp', 6, y0 + 1, W - 12, H - 2, a);
        for (let i = 0; i < 3; i++) { const u = (t * 0.2 + i / 3) % 1; s += trom(kx + kw / 2 + (i - 1) * 4, lp(250, y0 + H - 14, u), 10.5, { r: u * 200, o: n1(cl((1 - u) * 5)) }); }
        if (!cik) for (let i = 0; i < 4; i++) { const u = (t * 0.24 + i / 4) % 1, x = dx + (i - 1.5) * 5, y = lp(y0 + H - 18, dy - 4, u); s += trom(x, y, 7.5, { r: u * 180, o: n1(cl((1 - u) * 3)) }) + ab(x + 8, y, 0, 0.5, n1(cl((1 - u) * 3))); }
        s += S.t(14, 24, 'plaquetas recubiertas de autoanticuerpos', { c: 'b k', renk: 'accent' });
        s += S.t(kx + kw + 12, dar ? 218 : 222, dar ? ['plaqueta', 'joven'] : ['plaqueta joven', 'de la médula ósea'], { c: 'b k', renk: 'warn', lh: 16 });
        if (!cik) s += S.t(dx, dy + (dar ? 82 : 84), 'destrucción en el bazo', { a: 'middle', c: 'b k', renk: 'crit' });
      } else {
        const pd = D.pd === 'v', u = pd ? ez(t / 3) : 0, xa = W * (dar ? 0.42 : 0.45), xb = W * (dar ? 0.56 : 0.56), ym = 175, a = 88, b = 27;
        const ust = `M6 ${ym - a}H${xa}C${xa + 40} ${ym - a} ${xb - 20} ${ym - b} ${xb + 20} ${ym - b}H${W - 6}`, alt = `V${ym + b}H${xb + 20}C${xb - 20} ${ym + b} ${xa + 40} ${ym + a} ${xa} ${ym + a}H6`;
        s += P(ust + alt + 'Z', mx('crit', 10)) ;
        const du = (d) => P(d, 'none', mx('crit', 60), 13) + P(d, 'none', mx('crit', 30), 9.5);
        s += du(ust) + du(`M${W - 6} ${ym + b}H${xb + 20}C${xb - 20} ${ym + b} ${xa + 40} ${ym + a} ${xa} ${ym + a}H6`);
        /* enzimler ve antikorlar */
        const enz = dar ? [[34, 125], [112, 120], [60, 205], [128, 215]] : [[60, 130], [165, 115], [110, 190], [215, 215], [255, 145]];
        enz.forEach((q, i) => {
          const y = q[1] + Math.sin(t * 1.2 + i) * 3;
          s += G(q[0], y, P(yumusak([[-15, -6], [-6, -15], [9, -14], [16, -2], [11, 12], [-4, 15], [-15, 8]]), 'url(#kl33b-en)', c('basic'), 1.6) + P('M-5 -3q5 6 10 0', 'none', c('basic'), 2));
          const kal = i % 3 === 0 ? 1 : 1 - u;
          [-100, 20, 140].forEach((g) => { const z = (g + i * 20) * PI / 180, uz = 17 + (1 - kal) * 26; if (kal > 0.04) s += ab(q[0] + uz * Math.cos(z), y + uz * Math.sin(z), g + i * 20 - 90, 0.75, n1(kal)); });
        });
        s += S.t(14, 68, 'ADAMTS13 + anticuerpo', { c: 'b k', renk: 'accent' });
        /* mikrotrombüsler */
        const x0 = xb + 34, x1 = W - 20, m = dar ? 3 : 4;
        for (let i = 0; i < m; i++) {
          const x = lp(x0 + 8, x1 - 14, i / (m - 1)), yon = i % 2 ? 1 : -1, sv = 1 - u * (i % 3 === 0 ? 0.55 : 0.95);
          if (sv > 0.15) [[0, 0], [-9, 3], [9, 2], [-3, 9], [6, 10], [0, 17], [-12, 11]].forEach((q, j) => { s += trom(x + q[0] * sv, ym + yon * (b - 8 - q[1] * sv), 6 * sv, { aktif: 1, r: j * 40 }); });
        }
        for (let i = 0; i < 3; i++) { const v = (t * lp(0.05, 0.17, u) + i / 3) % 1, x = lp(20, W - 12, v), dr = cl((x - xa) / (xb - xa)), yo = [(i - 1) * 46][0] * (1 - ez(dr)); s += eri(x, ym + yo + dr * Math.sin(x / 13) * (1 - u) * 5, lp(15, 12, dr), { b: lp(0.8, 0.5, dr) }); }
        s += S.t((x0 + x1) / 2, ym - b - 18, pd ? 'los microtrombos disminuyen' : 'microtrombo', { a: 'middle', c: 'b k', renk: 'warn' });
        s += S.t((x0 + x1) / 2, ym + b + 28, 'vaso pequeño', { a: 'middle', c: 'k m' });
        if (pd) { const tx = dar ? 60 : 130; s += torba(tx, 308, 44, 48, 'warn', 0.8) + S.ok([[tx + 22, dar ? 302 : 300], [tx + 22, ym + a + 12]].slice(0, 2), { renk: 'ok', w: 3 }) + S.t(tx + 56, 338, 'entra plasma nuevo, bajan los anticuerpos', { c: 'b k', renk: 'ok' }); }
      }
      return s;
    },
    metin: (p) => p.h === 'i' ? (D.d === 'c' ? `<b>PTI, tras la esplenectomía.</b> Desaparece el principal lugar de eliminación de las plaquetas y el recuento puede aumentar. La esplenectomía se realiza tradicionalmente cuando los esteroides no bastan o aparece una toxicidad inaceptable.${K('1008, 1095')}` : `<b>PTI.</b> Las plaquetas recubiertas de autoanticuerpos se destruyen sobre todo en el bazo. Que la hemorragia sea menor de lo esperado puede explicarse por el predominio de plaquetas jóvenes. Tratamiento: corticoides, esplenectomía, inmunoglobulina IV.${K(1008)}`) :
      `<b>PTT${D.pd === 'v' ? ', con recambio plasmático' : ''}.</b> Los anticuerpos contra ADAMTS13 provocan microangiopatía trombótica. ` + (D.pd === 'v' ? 'El recambio plasmático, los corticoides y el rituximab han mejorado la supervivencia.' : 'La mortalidad sigue siendo alta; Miller señala el SDRA como una causa importante de muerte.') + K(1095)
  }));

  /* ========== 5) İlaç ve trombosit işlevi ========== */
  VIZ.kl33b_ilac = (el) => SEKIL.sahne(el, {
    baslik: 'Recuperación de la función plaquetaria tras la última dosis', vb: [640, 360], vbDar: [380, 480],
    secenek: { id: 'i', ad: 'Fármaco', liste: [{ d: 'a', ad: 'Aspirina' }, { d: 'd', ad: 'Otros de la lista' }] },
    param: [{ id: 'g', ad: 'Desde la última dosis', min: 0, max: 10, adim: 0.5, deger: 3, birim: 'días' }],
    ciz: (S, t, p) => {
      const dar = S.dar, asp = p.i === 'a', sn = dar ? 6 : 8, st = 24 / sn, y0 = 46, H = dar ? 150 : 120, son = asp ? 8 : 2, hazir = p.g >= son;
      let s = DEF + damar(6, y0, S.w - 12, H), yeni = Math.round(24 * cl(p.g / 8)), ac = cl(p.g - 1);
      for (let i = 0; i < 24; i++) {
        const k = (i * 7) % 24, x = 6 + ((i % sn) + 0.5 + (rs(i) - 0.5) * 0.3) * ((S.w - 12) / sn), y = y0 + 10 + (Math.floor(i / sn) + 0.5 + (rs(i + 40) - 0.5) * 0.25) * ((H - 20) / st);
        if (asp) s += k < yeni ? trom(x, y, 12, { r: i * 40 }) : trom(x, y, 12, { gri: 1, kilit: 1 });
        else s += (ac < 1 ? trom(x, y, 12, { gri: 1, kilit: ac < 0.5 }) : '') + (ac > 0 ? trom(x, y, 12, { o: ac }) : '');
      }
      s += S.t(14, 25, asp ? `${yeni} / 24 plaquetas renovadas` : ac >= 1 ? 'mismas plaquetas, cerrojo abierto' : ac > 0 ? 'el cerrojo se abre' : 'mismas plaquetas, función bloqueada', { c: 'b k', renk: hazir ? 'ok' : 'ink' });
      /* gün ekseni */
      const ex0 = dar ? 26 : 40, ex1 = dar ? 354 : 440, ey = dar ? 274 : 270, X = (g) => lp(ex0, ex1, g / 10);
      s += R(X(0), ey - 16, X(son) - X(0), 16, 4, mx('crit', 28)) + R(X(son), ey - 16, X(10) - X(son), 16, 4, mx('ok', 38));
      if (!asp) s += R(X(1), ey - 16, X(2) - X(1), 16, 0, mx('warn', 55));
      s += P(`M${ex0} ${ey}H${ex1}`, 'none', c('muted'), 1.6);
      for (let g = 0; g <= 10; g++) s += P(`M${n1(X(g))} ${ey}v5`, 'none', c('muted'), 1.3) + (g % 2 ? '' : S.t(X(g), ey + 20, String(g), { a: 'middle', c: 'k m' }));
      s += P(`M${n1(X(son))} ${ey - 30}V${ey + 4}`, 'none', c('ink'), 2, 'stroke-dasharray:4 3') + S.t(X(son) + (asp ? 4 : 6), ey - 24, asp ? '8 días' : '2 días', { c: 'b k' });
      s += P(`M${n1(X(p.g))} ${ey - 2}l-7 -13h14Z`, c('accent'), 'var(--paper)', 1.2) + P(`M${n1(X(p.g))} ${ey - 16}v-22`, 'none', c('accent'), 2.4);
      s += S.t((ex0 + ex1) / 2, ey + 40, 'días tras la última dosis', { a: 'middle', c: 'k' });
      /* torba ya da hazır işareti */
      const tx = dar ? 60 : 480, ty = dar ? 350 : 228;
      if (!hazir) s += torba(tx, ty, 58, 86, 'warn') + S.t(tx + 70, ty + 22, ['K8 · urgencia', '2–5 unidades', '(70 kg)'], { c: 'b k', lh: 18 });
      else s += E(tx + 30, ty + 40, 27, 27, mx('ok', 20), c('ok'), 3) + P(`M${tx + 17} ${ty + 41}l9 10l18 -21`, 'none', c('ok'), 5) + S.t(tx + 68, ty + 36, ['en el modelo', 'plazo cumplido'], { c: 'b k', renk: 'ok', lh: 18 });
      return s;
    },
    metin: (p) => p.i === 'a' ? `<b>Aspirina, día ${vir(p.g, p.g % 1 ? 1 : 0)}.</b> Acetila la ciclooxigenasa de forma irreversible; la plaqueta bloqueada no se recupera, se sustituye por una nueva. Un solo comprimido puede afectar la función durante una semana; el tiempo habitual de renovación es de 8 días.` + (p.g < 8 ? ' Miller da el ejemplo de un adulto de 70 kg que necesita cirugía urgente en este plazo: 2–5 unidades de concentrado de plaquetas.' : '') + K('1095, 1097') :
      `<b>Otros de la lista, día ${vir(p.g, p.g % 1 ? 1 : 0)}.</b> La vitamina E, la indometacina, la sulfinpirazona, el dipiridamol, los antidepresivos tricíclicos, las fenotiazinas, la furosemida y los esteroides pueden alterar la función durante 24–48 h.` + K('1095, 1097')
  });

  /* ========== 6) HIT ========== */
  VIZ.kl33b_hit = (el) => SEKIL.sahne(el, {
    baslik: 'Recuento de plaquetas tras la heparina y puntuación 4T', vb: [640, 420], vbDar: [380, 590],
    secenek: { id: 'm', ad: 'Exposición', liste: [{ d: 'i', ad: 'Primera exposición' }, { d: 'y', ad: 'Paciente sensibilizado' }] },
    param: [{ id: 'g', ad: 'Tras la heparina', min: 0, max: 14, adim: 0.5, deger: 7, birim: 'días' }],
    ciz: (S, t, p) => {
      const dar = S.dar, ilk = p.m === 'i', f = (x) => ilk ? lp(0.86, 0.24, ez((x - 5) / 5)) : lp(0.86, 0.24, ez(x / 1));
      const bag = ilk ? ez((p.g - 5) / 1.5) : ez(p.g / 0.5);
      const x0 = 46, x1 = dar ? 364 : 396, y0 = 28, y1 = 258, X = (g) => lp(x0, x1, g / 14), Y = (v) => lp(y1, y0, v);
      let s = DEF;
      s += R(X(ilk ? 5 : 0), y0, X(ilk ? 10 : 1) - X(ilk ? 5 : 0), y1 - y0, 0, mx('warn', 24)) + S.t(ilk ? X(7.5) : X(1) + 6, y0 + 16, ilk ? '5–10 días' : 'en horas', { a: ilk ? 'middle' : undefined, c: 'b k' });
      s += P(`M${x0} ${y0 - 8}V${y1}H${x1}`, 'none', c('muted'), 1.8);
      for (let g = 0; g <= 14; g += 2) s += P(`M${n1(X(g))} ${y1}v5`, 'none', c('muted'), 1.3) + S.t(X(g), y1 + 20, String(g), { a: 'middle', c: 'k m' });
      s += S.t((x0 + x1) / 2, y1 + 40, 'días tras la heparina', { a: 'middle', c: 'k' }) + S.t(22, (y0 + y1) / 2, 'recuento de plaquetas', { a: 'middle', c: 'k', r: -90 });

      const pts = []; for (let i = 0; i <= 140; i++) pts.push([X(i / 10), Y(f(i / 10))]);
      s += S.cizgi(pts, { renk: 'warn', w: 4 }) + P(`M${n1(X(p.g))} ${y0 + 26}V${y1}`, 'none', c('accent'), 1.8) + G(X(p.g), Y(f(p.g)), trom(0, 0, 11));

      /* yan sahne: PF4–heparin kompleksi ve antikor */
      const C = dar ? [190, 392] : [520, 178], r = dar ? 44 : 52;
      if (!dar) s += R(414, 20, 218, 278, 14, mx('crit', 7), c('line'), 1.2); else s += R(14, 312, 352, 158, 14, mx('crit', 7), c('line'), 1.2);
      s += trom(C[0], C[1], r, { aktif: bag > 0.9 });
      const acs = dar ? [-155, -25] : [-125, -55];
      acs.forEach((a, i) => {
        const z = a * PI / 180, q = [C[0] + (r + 10) * Math.cos(z), C[1] + (r + 10) * Math.sin(z)];
        s += P(`M${n1(q[0] - 22)} ${n1(q[1] + 4)}l7 -8l7 8l7 -8l7 8l7 -8l7 8`, 'none', c('clin'), 3.4) + E(q[0] - 8, q[1] - 5, 8, 7, 'url(#kl33b-en)', c('basic')) + E(q[0] + 7, q[1] - 4, 8, 7, 'url(#kl33b-en)', c('basic'));
        const uz = lp(96, 33, bag), w = [C[0] + (r + uz) * Math.cos(z), C[1] + (r + uz) * Math.sin(z)];
        if (dar) s += ab(lp(i ? 345 : 35, q[0] + (i ? 18 : -18), bag), lp(450, q[1] - 14, bag), i ? 220 : 140, 1.2, n1(0.35 + 0.65 * bag)); else s += ab(w[0], w[1], a - 90, 1.35, n1(0.35 + 0.65 * bag));
      });
      if (dar) s += S.t(190, 332, 'heparina + PF4', { a: 'middle', c: 'b k', renk: 'clin' }) + S.t(190, 462, bag > 0.9 ? 'anticuerpo unido, plaqueta activada' : 'anticuerpo aún no unido', { a: 'middle', c: 'b k', renk: 'accent' });
      else s += S.t(523, 262, bag > 0.9 ? ['anticuerpo unido,', 'plaqueta activada'] : ['anticuerpo aún', 'no unido'], { a: 'middle', c: 'b k', renk: 'accent', lh: 17 }) + S.t(523, 46, 'heparina + PF4', { a: 'middle', c: 'b k', renk: 'clin' });
      /* 4T simgeleri */
      const iy = dar ? 516 : 348, adim = dar ? 92 : 152, ix = dar ? 52 : 92, sayi = f(p.g) < f(0), zaman = ilk ? p.g >= 5 && p.g <= 10 : p.g > 0 && p.g <= 1;
      const ikon = [
        P('M-16 -12H-4C4 -12 2 12 10 12H17', 'none', c('warn'), 4) + P('M-18 -18V17H19', 'none', c('muted'), 1.8),
        E(0, 0, 17, 17, mx('warn', 18), c('ink'), 2.4) + P('M0 -11V0L8 6', 'none', c('ink'), 2.6),
        P('M-19 -11H19M-19 11H19', 'none', mx('crit', 65), 4) + P('M-8 10C-10 -6 4 -8 10 -2C14 3 11 8 12 10Z', mx('crit', 85, 'black')),
        P('M-7 -7C-7 -16 8 -16 8 -7C8 0 0 -1 0 7', 'none', c('ink'), 3.6) + E(0, 14, 2.6, 2.6, c('ink'))
      ];
      ['Descenso', 'Momento', 'Trombosis', 'Otra causa'].forEach((a, i) => {
        const on = i === 0 ? sayi : i === 1 ? zaman : false, x = ix + i * adim;
        s += E(x, iy, 27, 27, on ? mx('warn', 25) : 'none', on ? c('warn') : c('line'), on ? 3 : 1.6) + G(x, iy, ikon[i], { o: on ? 1 : 0.5 });
        s += S.t(x, iy + 44, a, { a: 'middle', c: 'b k' }) + (i > 1 ? S.t(x, iy + 60, 'valorar en clínica', { a: 'middle', c: 'k m' }) : '');
      });
      return s;
    },
    metin: (p) => {
      const ilk = p.m === 'i', band = ilk ? p.g >= 5 && p.g <= 10 : p.g > 0 && p.g <= 1;
      return `<b>${ilk ? 'Primera exposición' : 'Paciente previamente sensibilizado'}, día ${vir(p.g, p.g % 1 ? 1 : 0)}.</b> ` + (ilk ? 'El cuadro suele aparecer en 5–10 días.' : 'Al repetir la heparina bastan unas horas.') + (band ? ' El momento es compatible con la TIH: puntuación 4T y enzimoinmunoanálisis. Si la sospecha es alta, puede iniciarse argatrobán sin esperar el resultado.' : ' El momento por sí solo no establece el diagnóstico. Busque también otras causas.') + K('1008, 1097');
    }
  });

  /* ========== 7) INR / aPTT karar akışı ========== */
  const karar = (S, x, y, w, h, yazi, on, akt) => P(`M${x} ${y - h}L${x + w} ${y}L${x} ${y + h}L${x - w} ${y}Z`, on ? mx('warn', 24) : 'var(--paper)', on ? c('warn') : c('line'), akt ? 3 : 1.8) + S.t(x, y - (yazi.length - 1) * 8 + 5, yazi, { a: 'middle', c: 'b k', renk: on ? 'ink' : 'muted', lh: 16 });
  const sonuc = (S, x, y, w, yazi, on, renk = 'ok') => { const h = 22 + yazi.length * 17; return R(x, y - h / 2, w, h, h / 2 > 24 ? 22 : h / 2, on ? mx(renk, 22) : 'var(--paper)', on ? c(renk) : c('line'), on ? 2.6 : 1.4) + S.t(x + w / 2, y - (yazi.length - 1) * 8.5 + 5, yazi, { a: 'middle', c: 'b k', renk: on ? 'ink' : 'muted' }); };
  const apttSahne = (el) => ekli(el, [
    { id: 'n', ad: 'Repetición:', liste: [{ d: 'h', ad: 'Aún prolongado' }, { d: 'e', ad: 'Normal' }] },
    { id: 'h', ad: 'Exposición a heparina:', liste: [{ d: 'h', ad: 'No' }, { d: 'e', ad: 'Sí' }] },
    { id: 'k', ad: 'Prueba de mezclas:', liste: [{ d: 'e', ad: 'Se corrige' }, { d: 'h', ad: 'No se corrige' }] }
  ], (ic, D) => SEKIL.sahne(ic, {
    baslik: 'Algoritmo de decisión ante un TTPa prolongado', vb: [640, 560], vbDar: [380, 620],
    ciz: (S) => {
      const dar = S.dar, x = dar ? 116 : 310, kw = dar ? 98 : 112, ox = dar ? 246 : 470, ow = dar ? 130 : 162;
      const a2 = D.n === 'h', a3 = a2 && D.h === 'h', yol = (pts, on, yazi, yx, yy) => S.ok(pts, { renk: on ? 'ink' : 'line', w: on ? 3 : 1.6 }) + S.t(yx, yy, yazi, { c: 'b k', renk: on ? 'ink' : 'muted', a: 'middle' });
      const Y1 = 118, Y2 = 226, YT = dar ? 352 : 340, Y3 = dar ? 466 : 440, Y4 = dar ? 556 : 524;
      let s = DEF;
      s += tup(x - (dar ? 98 : 112), 14, 20, 54, 'warn', 0.6) + S.t(x - (dar ? 66 : 78), 34, ['TTPa prolongado:', 'repetir la prueba'], { c: 'b', lh: 19 });
      s += yol([[x, 62], [x, Y1 - 40]], true, '', 0, 0) + karar(S, x, Y1, kw, 38, ['¿Resultado', 'normal?'], true, 1);
      s += yol([[x + kw, Y1], [ox - 4, Y1]], !a2, 'sí', (x + kw + ox) / 2, Y1 - 8) + sonuc(S, ox, Y1, ow, dar ? ['Repetición', 'normal'] : ['Repetición normal'], !a2);
      s += yol([[x, Y1 + 38], [x, Y2 - 40]], a2, 'no', x - 26, (Y1 + Y2) / 2 + 5) + karar(S, x, Y2, kw, 38, ['¿Heparina?', '(incluido el catéter)'], a2, a2);
      s += yol([[x + kw, Y2], [ox - 4, Y2]], a2 && !a3, 'sí', (x + kw + ox) / 2, Y2 - 8) + sonuc(S, ox, Y2, ow, ['Posible efecto', 'de la heparina'], a2 && !a3, 'clin');
      s += yol([[x, Y2 + 38], [x, YT - 62]], a3, 'no', x - 26, (Y2 + YT) / 2 - 8);
      /* karıştırma testi: iki tüp → tek tüp */
      const d = dar ? 0.92 : 1, tg = (xx, ic2) => G(xx, YT, ic2, { s: d, o: a3 ? 1 : 0.35 }), duz = D.k === 'e';
      s += tg(x - 78, tup(-13, -42, 26, 76, 'warn', 0.62)) + tg(x - 34, tup(-13, -42, 26, 76, 'ok', 0.62)) + S.t(x - 56, YT + 5, '+', { a: 'middle', c: 'b' });
      s += S.ok([[x - 12, YT], [x + 14, YT]], { renk: a3 ? 'ink' : 'line' });
      const ph = duz ? P('M-11 8Q-4 2 2 8T11 6V20A11 11 0 0 1 -11 20Z', mx('crit', 70)) : [0, 1, 2].map((i) => ab(-4 + i * 4, 2 + i * 11, i * 50 - 40, 0.5)).join('');
      s += tg(x + 36, tup(-13, -42, 26, 76, 'accent', 0.62, ph));
      s += S.t(x - 78, YT + 52, 'paciente', { a: 'middle', c: 'k' }) + S.t(x - 32, YT + 52, 'normal', { a: 'middle', c: 'k' });
      s += S.t(dar ? x + 62 : x + 64, YT - 4, duz ? ['TTPa', 'se corrige'] : ['TTPa', 'sigue prolongado'], { c: 'k', renk: a3 ? 'ink' : 'muted', lh: 16 });
      s += yol([[x, YT + 58], [x, Y3 - 36]], a3, '', 0, 0) + karar(S, x, Y3, kw, 34, ['TTPa', '¿se corrige?'], a3, a3);
      s += yol([[x + kw, Y3], [ox - 4, Y3]], a3 && duz, 'sí', (x + kw + ox) / 2, Y3 - 8) + sonuc(S, ox, Y3, ow, ['¿Déficit?', 'Hemofilia, EvW'], a3 && duz, 'basic');
      s += yol([[x, Y3 + 34], [x, Y4 - 24]], a3 && !duz, 'no', x - 28, (Y3 + Y4) / 2 + 8) + sonuc(S, x - (dar ? 108 : 150), Y4, dar ? 252 : 300, ['Inhibidor probable'], a3 && !duz, 'accent');
      if (a2 && dar) s += S.t(190, 606, 'Posponga la cirugía electiva hasta corregir la causa', { a: 'middle', c: 'b k', renk: 'crit' });
      else if (a2) s += S.t(96, 250, ['Hasta corregir', 'la causa, se pospone', 'la cirugía electiva'], { a: 'middle', c: 'b k', renk: 'crit' });
      return s;
    },
    metin: () => (D.n === 'e' ? '<b>Repetición normal.</b> No se confirmó el primer resultado.' : D.h === 'e' ? '<b>Heparina.</b> Incluso una pequeña cantidad de heparina en la sangre extraída de un catéter permanente puede prolongar el TTPa.' : D.k === 'e' ? '<b>Se corrige con la mezcla.</b> El plasma normal aportó el factor que faltaba: se piensa en hemofilia o enfermedad de von Willebrand (EvW).' : '<b>No se corrige con la mezcla.</b> Un inhibidor en el plasma del paciente actúa también sobre el plasma normal; el anticoagulante lúpico es un ejemplo y puede acompañarse de trombosis.') + K(1007)
  }));
  const karaciger = (x, y, s, o) => G(x, y, P('M-58 4C-62 -26 -34 -38 -6 -36C20 -34 46 -30 62 -18C50 -2 30 2 14 8C2 14 -10 34 -34 36C-52 36 -57 20 -58 4Z', mx('crit', 58, 'black'), mx('crit', 45, 'black'), 2) + P('M-50 2C-52 -20 -30 -30 -6 -29C8 -28 18 -27 24 -24', 'none', mx('crit', 65, 'white'), 4) + P('M10 -34C8 -18 10 -6 14 8', 'none', mx('crit', 40, 'black'), 1.8) + E(-4, 18, 7, 11, mx('ok', 60, 'black'), mx('ok', 40, 'black')), { s, o });
  const inrSahne = (el) => ekli(el, [{ id: 'n', ad: 'Repetición:', liste: [{ d: 'h', ad: 'Aún prolongado' }, { d: 'e', ad: 'Normal' }] }], (ic, D) => SEKIL.sahne(ic, {
    baslik: 'Algoritmo de decisión ante un INR prolongado inesperado', vb: [640, 420], vbDar: [380, 520],
    ciz: (S) => {
      const dar = S.dar, x = dar ? 116 : 250, kw = dar ? 98 : 112, ox = dar ? 246 : 440, ow = dar ? 130 : 180, a2 = D.n === 'h';
      let s = DEF + tup(x - (dar ? 98 : 112), 14, 20, 54, 'basic', 0.6) + S.t(x - (dar ? 66 : 78), 34, ['INR prolongado, sin antagonista de la vitamina K:', 'repetir la prueba'], { c: 'b k', lh: 19 });
      s += S.ok([[x, 64], [x, 88]], { w: 3 }) + karar(S, x, 128, kw, 38, ['¿Resultado', 'normal?'], true, 1);
      s += S.ok([[x + kw, 128], [ox - 4, 128]], { renk: a2 ? 'line' : 'ink', w: a2 ? 1.6 : 3 }) + S.t((x + kw + ox) / 2, 120, 'sí', { a: 'middle', c: 'b k', renk: a2 ? 'muted' : 'ink' }) + sonuc(S, ox, 128, ow, ['Posible error', 'de medición'], !a2);
      s += S.ok([[x, 166], [x, 206]], { renk: a2 ? 'ink' : 'line', w: a2 ? 3 : 1.6 }) + S.t(x - 28, 192, 'no', { a: 'middle', c: 'b k', renk: a2 ? 'ink' : 'muted' });
      const o = a2 ? 1 : 0.35;
      s += karaciger(x - 8, 256, 1.15, o) + `<g style="opacity:${o}">` + S.t(dar ? 204 : 345, 244, ['pruebas hepáticas', '+ panel de hepatitis'], { c: 'b k', lh: 18 });
      s += S.ok([[x - 8, 304], [x - 8, dar ? 338 : 334]], { w: 2.6 });
      const ky = dar ? 372 : 362; [0, 1, 2].forEach((i) => { s += G(x - 60 + i * 52, ky, R(-18, -9, 36, 18, 9, mx('clin', 50, 'white'), c('clin'), 2) + P('M0 -9V9', 'none', c('clin'), 1.6)); });
      s += S.t(dar ? 204 : 345, ky - 6, ['¿Vitamina K oral?', '1–5 mg/día, 3 días'], { c: 'b k', lh: 18 }) + '</g>';
      if (a2) s += S.t(S.w / 2, dar ? 448 : 408, dar ? ['Considere derivar a hematología.', 'Hasta corregir la causa, se pospone', 'la cirugía electiva.'] : 'Considere derivar a hematología; se pospone la cirugía electiva hasta corregir la causa.', { a: 'middle', c: 'b k', renk: 'crit', lh: 19 });
      return s;
    },
    metin: () => (D.n === 'e' ? '<b>Repetición normal.</b> El error de laboratorio es una de las causas más frecuentes de un INR prolongado inesperado.' : '<b>Aún prolongado.</b> Destacan la hepatopatía y la malnutrición. Se solicitan pruebas hepáticas y panel de hepatitis; puede probarse vitamina K oral, 1–5 mg al día durante 3 días.') + K(1007)
  }));
  VIZ.kl33b_aptt = (el) => sekme(el, 'Prueba prolongada', [{ ad: 'TTPa prolongado', kur: apttSahne }, { ad: 'INR prolongado', kur: inrSahne }]);

  /* ========== 8) Faktör dozu ========== */
  const faktor = (A) => (el) => {
    const uc = A ? 2 : 1; /* 1 ünite/kg başına % artış (kılavuz formülü) */
    const dz = (p) => Math.max(0, p.kg * (A ? 0.5 : 1) * (p.h - p.b));
    const yuk = (p, x) => p.b + Math.max(0, p.h - p.b) * Math.pow(2, -x / p.T);
    const inf = (p, x) => Math.min(110, yuk(p, x) + (1.5 * uc * p.T / Math.LN2) * (1 - Math.pow(2, -x / p.T)));
    const cfg = {
      baslik: `Hemofilia ${A ? 'A' : 'B'}: dosis y nivel del factor`, vb: [640, 400], vbDar: [380, 560],
      param: [{ id: 'kg', ad: 'Peso', min: 40, max: 120, adim: 1, deger: 70, birim: 'kg' }, { id: 'b', ad: 'Actividad basal (%)', min: 0, max: 40, adim: 1, deger: 0 }, { id: 'h', ad: 'Objetivo (%)', min: 20, max: 100, adim: 5, deger: A ? 100 : 70 }, { id: 'T', ad: 'Semivida', min: A ? 6 : 8, max: A ? 10 : 16, adim: 1, deger: A ? 8 : 12, birim: 'h' }],
      ciz: (S, t, p) => {
        const dar = S.dar, infz = A && p.i === 'i', doz = dz(p), x0 = dar ? 42 : 196, x1 = dar ? 318 : 566, y0 = dar ? 176 : 22, y1 = dar ? 500 : 340;
        const X = (v) => lp(x0, x1, v / 48), Y = (v) => lp(y1, y0, v / 110);
        let s = DEF;
        /* flakon */
        const fx = dar ? 70 : 78, fy = dar ? 20 : 92, fw = 76, fh = dar ? 112 : 150, dol = cl(doz / (120 * 100 * (A ? 0.5 : 1))), sv = fy + 40 + (fh - 46) * (1 - dol);
        s += P(`M${fx - 17} ${fy + 8}V${fy + 22}C${fx - 17} ${fy + 32} ${fx - fw / 2} ${fy + 30} ${fx - fw / 2} ${fy + 44}V${fy + fh - 8}q0 8 8 8H${fx + fw / 2 - 8}q8 0 8 -8V${fy + 44}C${fx + fw / 2} ${fy + 30} ${fx + 17} ${fy + 32} ${fx + 17} ${fy + 22}V${fy + 8}Z`, 'url(#kl33b-sv)', c('muted'), 2);
        if (doz > 0) s += R(fx - fw / 2 + 3, sv, fw - 6, fy + fh - 3 - sv, 6, mx('clin', 50), 'none') + E(fx, sv, fw / 2 - 3, 4, mx('clin', 30));
        s += R(fx - 21, fy - 4, 42, 14, 4, mx('muted', 60), c('muted'), 1.4) + R(fx - 17, fy - 10, 34, 8, 3, c(A ? 'clin' : 'basic'));
        s += R(fx - fw / 2 + 1, fy + fh * 0.5, fw - 2, 30, 0, 'var(--paper)', mx('muted', 50), 1) + S.t(fx, fy + fh * 0.5 + 20, A ? 'FVIII' : 'FIX', { a: 'middle', c: 'b' });
        const yx = dar ? 132 : fx, yy = dar ? 52 : fy + fh + 34, an = dar ? undefined : 'middle';
        s += S.t(yx, yy, `${bin(doz)} UI`, { a: an, c: 'b a' }) + S.t(yx, yy + 22, `${vir(doz / p.kg, (doz / p.kg) % 1 ? 1 : 0)} UI/kg`, { a: an, c: 'b k' });
        s += S.t(yx, yy + 46, dar ? `${p.kg} × ${A ? '0,5 × ' : ''}${Math.max(0, p.h - p.b)}` : `${p.kg} × ${A ? '0,5 × ' : ''}${Math.max(0, p.h - p.b)}`, { a: an, c: 'k m' });
        /* eksen ve bantlar */
        const hb = A ? [80, 100] : [60, 80];
        s += R(x0, Y(hb[1]), x1 - x0, Y(hb[0]) - Y(hb[1]), 0, mx('ok', 22));
        [0, 20, 40, 60, 80, 100].forEach((v) => { s += P(`M${x0} ${n1(Y(v))}H${x1}`, 'none', c('line'), 1) + S.t(x0 - 7, Y(v) + 5, String(v), { a: 'end', c: 'k m' }); });
        [0, 12, 24, 36, 48].forEach((v) => { s += P(`M${n1(X(v))} ${y0}V${y1 + 5}`, 'none', c('line'), 1) + S.t(X(v), y1 + 20, String(v), { a: 'middle', c: 'k m' }); });
        s += P(`M${x0} ${y0}V${y1}H${x1}`, 'none', c('muted'), 1.8) + S.t((x0 + x1) / 2, y1 + 40, 'h tras la dosis', { a: 'middle', c: 'k' }) + S.t(x0 - (dar ? 32 : 40), (y0 + y1) / 2, 'actividad del factor (%)', { a: 'middle', c: 'k', r: -90 });
        [[50, 'warn'], [40, 'crit']].forEach(([v, k]) => { s += P(`M${x0} ${n1(Y(v))}H${x1}`, 'none', c(k), 2, 'stroke-dasharray:6 4'); });
        /* şiddet şeridi */
        const bx = x1 + 5; [[5, 40, 'warn', 'leve', 22], [1, 5, 'crit', 'moderada', -2], [0, 1, 'crit', 'grave', 0]].forEach((q, i) => { s += R(bx, Y(q[1]), 8, Y(q[0]) - Y(q[1]), 0, i === 2 ? mx('crit', 70, 'black') : mx(q[2], i ? 75 : 45)); });
        s += S.t(bx + 13, Y(22), 'leve', { c: 'k' }) + S.t(bx + 13, Y(3) - 5, 'moderada', { c: 'k' }) + S.t(bx + 13, y1 + 10, 'grave', { c: 'k' });
        /* eğriler */
        const cz = (f, o) => { const q = []; for (let i = 0; i <= 120; i++) q.push([X(i * 0.4), Y(f(p, i * 0.4))]); return S.cizgi(q, o); };
        s += cz(yuk, { renk: A ? 'clin' : 'basic', w: infz ? 2.4 : 4, kesik: infz });
        if (infz) s += cz(inf, { renk: 'accent', w: 4 });
        s += S.daire(X(0), Y(Math.max(p.h, p.b)), 6, { dolgu: A ? 'clin' : 'basic', renk: 'paper', w: 2 });
        const et = (y, yz, k) => `<g class="kl33b-hale">${S.t(x1 - 5, y, yz, { a: 'end', c: 'b k', renk: k })}</g>`;
        s += et(Y((hb[0] + hb[1]) / 2) + 5, dar ? `cirugía mayor ${hb[0]}–${hb[1]}%` : `objetivo de cirugía mayor ${hb[0]}–${hb[1]}%`, 'ok');
        s += et(Y(50) - 6, dar ? '50% hasta la cicatrización' : '50% hasta la cicatrización de la herida', 'ink') + et(Y(40) - 6, dar ? 'B32: 40%' : 'Miller B32: 40%', 'crit');
        return s;
      },
      metin: (p) => {
        const doz = dz(p), f = A && p.i === 'i' ? inf : yuk; let t50 = null;
        for (let i = 0; i <= 480; i++) if (f(p, i / 10) < 50) { t50 = i / 10; break; }
        const ust = Math.max(p.h, p.b);
        return `<b>${bin(doz)} UI ${A ? 'FVIII' : 'FIX'}</b> = ${p.kg} kg × ${A ? '0,5 × ' : ''}${Math.max(0, p.h - p.b)}.${K(A ? 1007 : 1008)} ` +
          (ust < 50 ? 'Este objetivo está por debajo del 50% que se busca hasta la cicatrización de la herida. ' : t50 == null ? 'En este modelo el nivel no baja del 50% durante 48 h. ' : `En este modelo el nivel baja del 50% en las primeras ${vir(t50, 1)} h${A && p.i === 'y' ? '; active la infusión y compare' : ''}. `) +
          ` Semivida ${A ? '6–10' : '8–16'} h; mantenimiento ${A ? '1,5 UI/kg/h' : '1,5 UI/kg cada 2 h'}. La actividad medida determina la velocidad.${K(1097)} `;
      }
    };
    if (A) cfg.secenek = { id: 'i', ad: 'Mantenimiento', liste: [{ d: 'y', ad: 'Solo carga' }, { d: 'i', ad: 'Carga + infusión' }] };
    return SEKIL.sahne(el, cfg);
  };
  VIZ.kl33b_faktor = (el) => sekme(el, 'Tipo de hemofilia', [{ ad: 'Hemofilia A · FVIII', kur: faktor(true) }, { ad: 'Hemofilia B · FIX', kur: faktor(false) }]);

  /* ========== 9) vWD ve DDAVP ========== */
  const zincir = (x, y, k, n, s, r, o = 1) => { let g = '', q = ''; for (let i = 0; i < n; i++) { const a = [i * 8 - n * 4, Math.sin(i * 1.1) * 7]; q += (i ? 'L' : 'M') + n1(a[0]) + ' ' + n1(a[1]); g += E(a[0], a[1], 3.6, 3.6, mx(k, 75, 'white'), c(k), 1); } return G(x, y, P(q, 'none', c(k), 2) + g, { s, r, o }); };
  VIZ.kl33b_vwd = (el) => ekli(el, [{ id: 'd', ad: 'DDAVP:', liste: [{ d: 'o', ad: 'Antes de la dosis' }, { d: 's', ad: 'Después de la dosis' }] }], (ic, D) => SEKIL.sahne(ic, {
    baslik: 'Liberación de FvW del endotelio con DDAVP', vb: [640, 400], vbDar: [380, 540], hareket: true,
    secenek: { id: 'v', ad: 'Tipo', liste: [{ d: '1', ad: 'Tipo 1' }, { d: '2', ad: 'Tipo 2B' }, { d: '3', ad: 'Tipo 3' }] },
    ciz: (S, t, p) => {
      const dar = S.dar, W = dar ? 368 : 480, x0 = 6, y0 = 40, yE = 206, yA = 340, u = D.d === 's' ? ez(t / 4) : 0, k = p.v === '2' ? 'crit' : 'basic', bos = p.v === '3';
      let s = DEF + R(x0, y0, W, yE - y0 + 6, 0, mx('crit', 9)) + P(`M${x0} ${y0}H${x0 + W}`, 'none', mx('crit', 40), 3) + S.t(x0 + 8, y0 + 20, 'luz', { c: 'k m' });
      const n = 3, b = W / n, depo = [];
      s += R(x0, yA - 2, W, 18, 0, mx('crit', 34)) + P(`M${x0} ${yA + 8}H${x0 + W}`, 'none', mx('crit', 55), 1.4, 'stroke-dasharray:16 7');
      for (let i = 0; i < n; i++) {
        const q = x0 + i * b;
        s += P(`M${n1(q + 3)} ${yA - 4}V${yE + 24}Q${n1(q + 4)} ${yE + 6} ${n1(q + 26)} ${yE + 3}Q${n1(q + b / 2)} ${yE - 12} ${n1(q + b - 26)} ${yE + 3}Q${n1(q + b - 4)} ${yE + 6} ${n1(q + b - 3)} ${yE + 24}V${yA - 4}Z`, mx('crit', 20), mx('crit', 58), 2);
        s += E(q + b / 2, yA - 34, b * 0.22, 17, mx('basic', 45, 'white'), c('basic'), 1.6) + E(q + b / 2 + 6, yA - 36, 5, 4, mx('basic', 80, 'black'));
        [[0.26, 42, -14], [0.72, 38, 12]].forEach((g, j) => {
          const dx = q + b * g[0], dy = yE + g[1], cik = !bos && u > 0.02; depo.push([dx, dy]);
          s += G(dx, dy, R(-21, -11, 42, 22, 11, bos ? 'none' : mx(k, 16), bos ? c('muted') : c(k), 1.8, bos ? 'stroke-dasharray:4 4' : ''), { r: g[2] });
          if (!bos) s += zincir(dx, dy, k, 4, 0.9, g[2], n1(1 - u * 0.8)) + E(dx - 14, dy + 17, 3.4, 3.4, c('clin'), 'none', 1, `opacity:${n1(1 - u * 0.8)}`);
        });
      }
      /* lümen: başlangıçtaki vWF, salınan vWF, FVIII ve plazminojen aktivatörü */
      const ak = (x) => x0 + (((x - x0 + t * 10) % W) + W) % W; let L = '';
      if (!bos) {
        const bas = [[0.3, 92], [0.78, 130]], yeni = [[0.1, 150], [0.42, 158], [0.55, 84], [0.64, 120], [0.9, 76], [0.18, 108]];
        bas.forEach((q, i) => { L += zincir(ak(x0 + q[0] * W), q[1], k, 6, 1, i * 20 - 10); });
        depo.forEach((q, i) => { if (u <= 0) return; const h = yeni[i], v = ez((u * 1.5 - i * 0.08)); L += zincir(lp(q[0], x0 + h[0] * W, v) + (v >= 1 ? 0 : 0), lp(q[1], h[1], v), k, dar ? 5 : 6, 1, lp(0, i * 33 - 80, v), n1(cl(u * 4)));
          L += E(lp(q[0] - 14, x0 + ((h[0] + 0.16) % 1) * W, v), lp(q[1] + 17, h[1] + 14, v), 4, 4, c('clin')); if (i % 2) { const ax = lp(q[0], x0 + ((h[0] + 0.07) % 1) * W, v), ay = lp(q[1], h[1] - 16, v); L += P(`M${n1(ax)} ${n1(ay - 5)}l5 9h-10Z`, c('accent')); } });
      }
      const tn = dar ? 6 : 8;
      for (let i = 0; i < tn; i++) {
        const fx = ak(x0 + ((i + 0.4) / tn) * W), fy = y0 + 44 + ((i * 47) % 104), bagla = p.v === '2' && i < tn - 3 ? u : 0, h = [[0.55, 84], [0.64, 120], [0.42, 158]][i % 3];
        L += trom(lp(fx, x0 + h[0] * W + ((i * 11) % 30) - 14, bagla), lp(fy, h[1] + (i > 2 ? 11 : -11), bagla), 8.5, { r: i * 40, aktif: bagla > 0.8 });
      }
      s += kirp('vwd', x0, y0 + 2, W, yA - y0, L);
      if (u > 0) s += G(x0 + W / 2, 20, damla(0, 2, 8, 'clin')) + S.t(x0 + W / 2 + 16, 26, 'DDAVP', { c: 'b k', renk: 'clin' });
      s += S.t(x0 + W / 2, yA + 34, bos ? 'depósito de FvW vacío' : 'depósito de FvW en las células endoteliales', { a: 'middle', c: 'b k', renk: k === 'crit' ? 'crit' : 'basic' });
      /* yan gösterge */
      const gx = dar ? 40 : 520, gy0 = dar ? 400 : 70, gy1 = dar ? 506 : 330, bw = 34;
      if (p.v === '1') {
        const Y = (v) => lp(gy1, gy0, v / 4.2);
        s += P(`M${gx - 8} ${gy1}h${dar ? 150 : 110}`, 'none', c('muted'), 1.6) + R(gx, Y(1), bw, gy1 - Y(1), 4, mx('basic', 45), c('basic'));
        const v = lp(1, 3.5, u); if (D.d === 's') s += R(gx + 54, Y(v), bw, gy1 - Y(v), 4, mx('basic', 75), c('basic')); if (u > 0.95) s += R(gx + 50, Y(4), bw + 8, Y(3) - Y(4), 3, mx('ok', 35), c('ok'), 1.6, 'opacity:.8');
        s += S.t(gx + 17, gy1 + 18, 'antes', { a: 'middle', c: 'k' }) + S.t(gx + 71, gy1 + 18, 'después', { a: 'middle', c: 'k' }) + S.t(dar ? gx + 130 : gx - 6, dar ? gy0 + 40 : gy0 - 14, 'FvW: 3–4 veces', { c: 'b k', renk: 'ok' });
      } else if (p.v === '2') {
        const ux = dar ? 60 : 566, uy = dar ? 440 : 130;
        s += P(`M${ux} ${uy - 34}L${ux + 36} ${uy + 28}H${ux - 36}Z`, mx('crit', 22), c('crit'), 4) + P(`M${ux} ${uy - 12}V${uy + 8}`, 'none', c('crit'), 5) + E(ux, uy + 18, 3, 3, c('crit'));
        s += S.t(dar ? 116 : ux, dar ? uy - 12 : uy + 58, dar ? ['DDAVP contraindicado:', 'disminuyen las plaquetas libres'] : ['DDAVP', 'contraindicado:', 'plaquetas', 'disminuyen'], { a: dar ? undefined : 'middle', c: 'b k', renk: 'crit', lh: 18 });
      } else {
        const ux = dar ? 40 : 545, uy = dar ? 404 : 110;
        s += P(`M${ux + 8} ${uy}v14c0 8 -14 8 -14 20v46q0 6 6 6h40q6 0 6 -6v-46c0 -12 -14 -12 -14 -20v-14Z`, 'url(#kl33b-sv)', c('muted'), 2) + R(ux - 4, uy + 50, 48, 33, 5, mx('ok', 50)) + R(ux + 4, uy - 6, 32, 11, 3, c('ok'));
        s += S.t(dar ? 116 : ux + 20, dar ? uy + 40 : uy + 114, ['se administra', 'preparado de FvW'], { a: dar ? undefined : 'middle', c: 'b k', renk: 'ok', lh: 18 });
      }
      return s;
    },
    metin: (p) => ({
      1: '<b>Tipo 1.</b> El FvW es escaso, pero hay depósito. Tras el DDAVP el FvW suele aumentar 3–4 veces; también se liberan FVIII (punto pequeño) y activador del plasminógeno (triángulo).',
      2: '<b>Tipo 2B.</b> El FvW liberado es anómalo y puede causar trombocitopenia; el DDAVP está contraindicado. Se prefiere el concentrado de FVIII con FvW al crioprecipitado.',
      3: '<b>Tipo 3.</b> El nivel de FvW es muy bajo o indetectable y no hay reservas que liberar. La desmopresina suele ser ineficaz y se administra un preparado de FvW.'
    })[p.v] + (p.v === '1' ? ' Dosis IV: 0,3 µg/kg en 15–30 min. Administre una dosis de prueba antes de la cirugía y vigile el FvW y el FVIII durante 4 h.' : '') + K(1008)
  }));

  /* ========== 10) Heparin ya da fibrinolitik ========== */
  VIZ.kl33b_litik = (el) => ekli(el, [{ id: 'k', ad: 'Fibrinolítico:', liste: [{ d: 's', ad: 'Continúa' }, { d: 'k', ad: 'Suspender + crioprecipitado/plasma' }] }], (ic, D) => SEKIL.sahne(ic, {
    baslik: 'Heparina y fibrinolítico sobre el trombo y el tapón hemostático', vb: [640, 420], vbDar: [380, 450], hareket: true,
    secenek: { id: 'i', ad: 'Tratamiento', liste: [{ d: 'f', ad: 'Fibrinolítico' }, { d: 'h', ad: 'Heparina' }, { d: 't', ad: 'Sin tratamiento' }] },
    param: [{ id: 'z', ad: 'Tiempo transcurrido (esquemático)', min: 0, max: 100, adim: 1, deger: 60 }],
    ciz: (S, t, p) => {
      const u = p.z / 100, W = S.w, occ = p.i === 't' ? lp(0.55, 1, ez(u)) : p.i === 'h' ? 0.55 : 0.55 * (1 - ez((D.k === 'k' ? Math.min(u, 0.6) : u) * 1.05)), kes = p.i === 'f' && D.k === 'k', tk = p.i === 'f' && !kes ? 1 - ez(u * 1.05) : 1;
      const y0 = 44, H = 96, xm = W * 0.5, g = S.dar ? 88 : 130;
      let s = DEF + damar(6, y0, W - 12, H, { k: 13 });
      s += S.t(10, 22, 'arteria con trombo', { c: 'b k' });
      /* akan eritrositler: trombüsün üstünden */
      let a = ''; const yk = (x) => occ * H * Math.max(0, 1 - Math.pow((x - xm) / g, 2)), hz = occ > 0.97 ? 0 : lp(80, 22, occ);
      for (let i = 0; i < (S.dar ? 8 : 13); i++) { const L = W + 40, x = (((i * L) / (S.dar ? 8 : 13) + t * hz) % L) - 20, bos = H - yk(x) - 14, y = y0 + 10 + (0.12 + 0.76 * rs(i)) * Math.max(0, bos - 6); if (bos > 14) a += eri(x, y, Math.min(11, bos / 2), { b: 0.62, r: i * 30 }); }
      if (occ > 0.02) {
        const ust = []; for (let i = 0; i <= 24; i++) { const x = xm - g + (i / 24) * 2 * g; ust.push([x, y0 + H - yk(x) + Math.sin(i * 1.9) * 2.5 * occ]); }
        a += P(S.d(ust) + 'Z', mx('crit', 72, 'black'));
        for (let i = 0; i < 34; i++) { const x = xm + (rs(i) - 0.5) * 1.8 * g, h = yk(x), y = y0 + H - 4 - rs(i + 50) * (h - 8); if (h > 14) a += eri(x, y, 7.5, { b: 0.8, r: i * 25, o: 0.85 }); }
        for (let i = 0; i < 16; i++) { const x = xm - g * 0.9 + (i / 15) * 1.8 * g, h = yk(x), x2 = x + (i % 2 ? 34 : -34), h2 = yk(x2); if (h > 8) a += P(`M${n1(x)} ${n1(y0 + H - 2)}Q${n1((x + x2) / 2 + 9)} ${n1(y0 + H - h * 0.5)} ${n1(x2)} ${n1(y0 + H - h2 * 0.92)}`, 'none', mx('warn', 45, 'white'), 1.6); }
      }
      s += kirp('lit', 6, y0 + 1, W - 12, H - 2, a);
      s += S.t(W - 10, 22, p.i === 'f' ? (kes ? 'fármaco suspendido' : occ <= 0.02 ? 'disuelto, vuelve el flujo' : 'eriyor') : p.i === 'h' ? 'no crece ni se disuelve' : occ > 0.97 ? 'ocluida' : 'crece', { a: 'end', c: 'b k', renk: p.i === 't' ? 'crit' : p.i === 'f' ? 'ok' : 'ink' });
      /* cerrahi alan: kesik küçük damar, ucunda tıkaç */
      const by = 206, bh = 176;
      s += R(6, by, W - 12, bh, 12, mx('warn', 16), c('line'), 1.4) + S.t(16, by + 22, 'campo quirúrgico', { c: 'b k' });
      const kx = W * 0.5; /* yara çukuru */
      s += P(`M6 ${by + 34}H${kx - 46}C${kx - 18} ${by + 38} ${kx - 24} ${by + 128} ${kx + 4} ${by + 130}H${kx + 66}C${kx + 92} ${by + 128} ${kx + 86} ${by + 38} ${kx + 112} ${by + 34}H${W - 6}`, mx('warn', 5), mx('warn', 55, 'black'), 2.4);
      s += R(kx - 40, by + 34, 144, 4, 0, mx('warn', 5));
      for (let i = 0; i < 12; i++) { const x = 20 + i * ((W - 40) / 12), yy = by + 146 + (i % 2) * 14; s += E(x + 8, yy, 11, 7, mx('warn', 28, 'white'), mx('warn', 45), 1); }
      const vy = by + 78, vx = kx - 22, vl = kx - 28;
      s += R(8, vy - 15, vl - 2, 30, 0, mx('crit', 16)) + P(`M8 ${vy - 17}H${vx}M8 ${vy + 17}H${vx}`, 'none', mx('crit', 60), 7) + E(vx, vy, 5, 17, mx('crit', 30), mx('crit', 60, 'black'), 1.6);
      for (let i = 0; i < 4; i++) { const x = 16 + ((i * (vl / 4) + (tk < 0.6 ? t * 40 : Math.sin(t + i) * 3)) % (vl - 20)); if (x > 8) s += eri(x, vy + (i % 2 ? 5 : -5), 8, { b: 0.6 }); }
      if (tk > 0.06) {
        const q = 22 * Math.sqrt(tk); s += P(yumusak([[vx - 12 * tk, vy - q], [vx + 10 * tk, vy - q * 1.15], [vx + 24 * tk, vy - q * 0.4], [vx + 25 * tk, vy + q * 0.5], [vx + 9 * tk, vy + q * 1.15], [vx - 12 * tk, vy + q]]), mx('crit', 72, 'black'), mx('crit', 50, 'black'), 1.4);
        [[2, -10], [10, 0], [3, 10], [-5, 0], [14, -9], [13, 10]].forEach((w, i) => { s += trom(vx + w[0] * tk, vy + w[1] * tk, 6 * Math.sqrt(tk), { aktif: 1, r: i * 50 }); });
        s += P(`M${n1(vx - 10 * tk)} ${n1(vy - q * 0.7)}L${n1(vx + 20 * tk)} ${n1(vy + q * 0.5)}M${n1(vx - 10 * tk)} ${n1(vy + q * 0.7)}L${n1(vx + 20 * tk)} ${n1(vy - q * 0.5)}`, 'none', mx('warn', 45, 'white'), 1.8);
      }
      if (tk < 0.6) { const o = 1 - tk / 0.6, h = 30 * o; s += P(`M${kx - 9} ${by + 127 - h}Q${kx + 35} ${by + 124 - h} ${kx + 79} ${by + 127 - h}Q${kx + 74} ${by + 129} ${kx + 62} ${by + 129}H${kx + 6}Q${kx - 4} ${by + 128} ${kx - 9} ${by + 127 - h}Z`, mx('crit', 82, 'black')); for (let i = 0; i < 3; i++) { const v = (t * 0.9 + i / 3) % 1; s += damla(vx + 10 + v * 16, lp(vy + 4, by + 120 - h, v * v), 5, 'crit', n1(o)); } }
      s += S.t(W - 16, by + 22, tk < 0.6 ? 'tapón disuelto: hemorragia' : kes ? 'tapón reconstituido' : tk < 0.97 ? 'el tapón se debilita' : 'tapón hemostático íntegro', { a: 'end', c: 'b k', renk: tk < 0.6 ? 'crit' : tk < 0.97 ? 'ink' : 'ok' });
      return s + S.t(W / 2, by + bh + 22, 'mismo paciente, mismo momento', { a: 'middle', c: 'k m' });
    },
    metin: (p) => (p.i === 't' ? '<b>Sin tratamiento.</b> El trombo puede crecer y ocluir el vaso.' : p.i === 'h' ? '<b>Heparina.</b> Detiene el crecimiento del coágulo, pero no lo disuelve. Avance el tiempo: el tamaño no cambia.' : D.k === 'k' ? '<b>Fármaco suspendido, fibrinógeno repuesto.</b> El crioprecipitado o el plasma pueden controlar rápidamente la hemorragia. El efecto de la uroquinasa y la estreptoquinasa suele terminar en 1 h; tras el t-PA, la actividad de la plasmina puede seguir elevada 4–8 h o más.' : '<b>Fibrinolítico (uroquinasa, estreptoquinasa, t-PA).</b> Disuelve el coágulo; el tapón hemostático del campo quirúrgico también se disuelve al mismo tiempo.') + K(1097)
  }));

  /* ========== 11) Kemik iliği ve büyüme faktörleri ========== */
  const huc = {
    eri: () => eri(0, 0, 15), trom: () => P(yumusak([[-17, -9], [-6, -19], [10, -17], [19, -4], [14, 14], [-3, 18], [-18, 10]]), mx('warn', 35, 'white'), c('warn'), 1.6) + P(yumusak([[-9, -5], [-2, -11], [7, -8], [10, 1], [4, 9], [-6, 7]]), mx('basic', 70, 'white'), c('basic'), 1) + trom(21, 11, 4.6) + trom(22, -11, 4),
    gran: () => E(0, 0, 16, 16, mx('warn', 16, 'white'), mx('basic', 60), 1.6) + P('M-7 -5Q0 4 6 -5M6 -5Q8 3 1 8', 'none', c('basic'), 3) + E(-7, -5, 5, 4.4, c('basic')) + E(6, -6, 5, 4.4, c('basic')) + E(1, 8, 5, 4.4, c('basic')),
    eoz: () => { let s = E(0, 0, 16, 16, mx('crit', 14, 'white'), mx('crit', 60), 1.6); for (let i = 0; i < 16; i++) s += E(Math.cos(i * 2.4) * (4 + (i % 4) * 2.9), Math.sin(i * 2.4) * (4 + (i % 4) * 2.9), 2, 2, mx('crit', 72, 'white')); return s + E(-5, -3, 5.4, 6.4, c('basic')) + E(6, 1, 5.4, 6.4, c('basic')) + P('M-3 0L4 2', 'none', c('basic'), 2.6); },
    mono: () => P(yumusak([[-17, -6], [-9, -18], [8, -17], [18, -5], [16, 11], [2, 18], [-14, 14]]), mx('basic', 18, 'white'), c('basic'), 1.6) + P('M-8 -8C0 -14 12 -8 10 4C8 12 0 10 1 3C2 -2 -10 2 -8 -8Z', mx('basic', 80, 'white'), c('basic'), 1) + E(-8, 8, 2.6, 2.6, 'none', c('basic')),
    mast: () => { let s = E(0, 0, 17, 14, mx('accent', 20, 'white'), c('accent'), 1.6); for (let i = 0; i < 22; i++) s += E(Math.cos(i * 2.4) * (5 + (i % 4) * 2.8), Math.sin(i * 2.4) * (4 + (i % 4) * 2.2), 2.1, 2.1, mx('accent', 85, 'black')); return s + E(0, 0, 5, 5, mx('basic', 80, 'white'), c('basic')); },
    b: () => { let s = ''; for (let i = 0; i < 5; i++) { const a = i * 72 * PI / 180; s += ab(19 * Math.sin(a), -19 * Math.cos(a), i * 72, 0.45); } return s + E(0, 0, 14, 14, mx('basic', 20, 'white'), c('basic'), 1.6) + E(1, 0, 10.5, 10.5, mx('basic', 80, 'white')); },
    t: () => { let s = ''; for (let i = 0; i < 7; i++) { const a = i * 51.4 * PI / 180; s += P(`M${n1(13 * Math.cos(a))} ${n1(13 * Math.sin(a))}L${n1(20 * Math.cos(a))} ${n1(20 * Math.sin(a))}`, 'none', c('clin'), 3.4); } return s + E(0, 0, 14, 14, mx('clin', 20, 'white'), c('clin'), 1.6) + E(1, 0, 10.5, 10.5, mx('clin', 70, 'white')); }
  };
  const HL = [['eri', 'hematíe'], ['trom', 'megacariocito, plaqueta'], ['gran', 'granulocito'], ['eoz', 'eosinófilo'], ['mono', 'monocito, macrófago'], ['mast', 'mastocito'], ['b', 'linfocito B'], ['t', 'linfocito T']];
  const BF = {
    epo: ['Eritropoyetina', ['eri'], 'Aumenta la producción de hematíes.'], g: ['G-CSF', ['gran'], 'Estimula la proliferación y la diferenciación de los granulocitos; libera neutrófilos de la médula ósea.'],
    gm: ['GM-CSF', ['gran', 'mono', 'trom', 'eri'], 'Estimula los granulocitos, los macrófagos y los megacariocitos; en presencia de eritropoyetina estimula la eritropoyesis.'], m: ['CSF-1', ['mono'], 'Estimula sobre todo el linaje monocito–macrófago.'],
    i3: ['IL-3', HL.map((h) => h[0]), 'Estimula los linajes mostrados. Actúa junto con la eritropoyetina sobre las colonias eritroides.'], i2: ['IL-2', ['t'], 'Aumenta el crecimiento de los linfocitos T y la actividad de los linfocitos T citotóxicos y de las células citolíticas naturales.'],
    i5: ['IL-5', ['eoz', 'b'], 'Estimula la diferenciación de los eosinófilos y de los linfocitos B.'], i7: ['IL-7', ['b', 't'], 'Estimula la producción de linfocitos B precursores y la proliferación de linfocitos T.'], i11: ['IL-11', ['b', 'trom', 'mast'], 'Estimula los precursores de linfocitos B, megacariocitos y mastocitos.']
  };
  VIZ.kl33b_ilik = (el) => SEKIL.sahne(el, {
    baslik: 'Linajes celulares de la médula ósea y factores de crecimiento', vb: [640, 440], vbDar: [380, 470], hareket: true,
    secenek: { id: 'f', ad: 'Factor de crecimiento', liste: Object.keys(BF).map((k) => ({ d: k, ad: BF[k][0] })) },
    ciz: (S, t, p) => {
      const dar = S.dar, on = BF[p.f][1], kw = dar ? 92 : 150, st = [dar ? 54 : 100, 235], hx = dar ? 190 : 330, ad = (S.h - 40) / 8;
      let s = DEF + kemik(dar ? 8 : 24, 12, kw, S.h - 24);
      HL.forEach((h, i) => {
        const y = 40 + i * ad, a = on.includes(h[0]), pts = []; for (let j = 0; j <= 24; j++) { const u = j / 24, q = 1 - u; pts.push([q * q * q * st[0] + 3 * q * q * u * (st[0] + (dar ? 56 : 110)) + 3 * q * u * u * (hx - (dar ? 70 : 130)) + u * u * u * (hx - 24), q * q * q * st[1] + 3 * q * q * u * st[1] + 3 * q * u * u * y + u * u * u * y]); }
        s += S.cizgi(pts, { renk: a ? 'accent' : 'line', w: a ? 5 : 2 }) + (a ? S.akis(pts, t, { renk: 'accent', n: 3, hiz: 0.35, r: 4 }) : '');
      });
      HL.forEach((h, i) => {
        const y = 40 + i * ad, a = on.includes(h[0]), g = huc[h[0]]();
        if (a) { const b = ez(t / 1.2); [[1, 0], [2, 0]].forEach((q) => { s += G(hx + q[0] * (dar ? 34 : 42) * b, y, g, { s: dar ? 0.74 : 0.86 }); }); }
        s += G(hx, y, g, { s: dar ? 0.86 : 1, o: a ? 1 : 0.55 });
        const uz = dar && h[1].includes(',') ? h[1].split(', ') : h[1], iki = Array.isArray(uz);
        s += S.t(hx + (dar ? 92 : 124), y + (iki ? -3 : 5), uz, { c: a ? 'b k' : 'k m', lh: 15 });
      });
      s += E(st[0], st[1], 21, 21, mx('ok', 30, 'white'), c('ok'), 2.4) + E(st[0] + 1, st[1], 13, 13, mx('ok', 80, 'white'), c('ok')) + E(st[0] + 4, st[1] - 3, 3, 3, mx('ok', 70, 'black'));
      const ky = st[1] + 42; s += R(st[0] - 38, ky - 15, 76, 21, 6, 'var(--paper)', c('ok'), 1.2) + S.t(st[0], ky, 'célula madre', { a: 'middle', c: 'b k' });
      return s;
    },
    metin: (p) => `<b>${BF[p.f][0]}.</b> ${BF[p.f][2]}${K(p.f === 'i11' ? 1097 : 1096)} Miller señala un beneficio en la supervivencia con factores de crecimiento y transfusión de granulocitos en pacientes sépticos con menos de 500 granulocitos/mm³.${K(1095)}`
  });

  /* ========== 12) Kemoterapi toksisitesi ========== */
  const GOVDE = { resim: '../img/klinik/33b-kemo-organ.webp', en: 1024, boy: 1536 };
  const ORG = { kemik: [698, 1310, 'Hueso'], sac: [401, 105, 'Cabello'], beyin: [512, 105, 'Cerebro'], agiz: [511, 291, 'Mucosa oral'], akciger: [407, 512, 'Pulmón'], kalp: [540, 634, 'Corazón'], karaciger: [398, 755, 'Hígado'], mide: [606, 776, 'Estómago'], bobrek: [656, 876, 'Riñón'], bagirsak: [504, 1004, 'Intestino'], mesane: [504, 1131, 'Vejiga'], ilik: [312, 1256, 'Médula ósea'], sinir: [799, 826, 'Nervio periférico'], kas: [224, 715, 'Músculo estriado'], omurilik: [510, 394, 'Médula espinal'] };
  const M = K(1098), org = (k, metin) => ({ x: ORG[k][0], y: ORG[k][1], ad: ORG[k][2], metin: metin + M });
  const ant = (ad) => [org('kalp', `${ad}: posible miocardiopatía.`), org('akciger', 'Infiltrado pulmonar.'), org('ilik', 'Mielotoxicidad.'), org('bagirsak', 'Trastorno gastrointestinal.'), org('karaciger', 'Trastorno hepático.'), org('bobrek', 'Trastorno renal.')];
  const ILAC = [
    ['Ciclofosfamida', [org('ilik', 'Mielosupresión, incluida trombocitopenia.'), org('sac', 'Alopecia.'), org('mesane', 'Cistitis hemorrágica.'), org('mide', 'Náuseas y vómitos.'), org('kas', 'Por su efecto anticolinesterásico puede prolongar el bloqueo neuromuscular.')]],
    ['Vincristina', [org('sinir', 'Neuropatía periférica.'), org('beyin', 'Síndrome de secreción inadecuada de ADH.')]],
    ['Vinblastina', [org('ilik', 'Mielotoxicidad.')]],
    ['Cisplatino', [org('sinir', 'Neuropatía periférica.'), org('mide', 'Náuseas intensas.')]],
    ['Nitrosourea', [org('karaciger', 'Daño hepático grave.'), org('bobrek', 'Daño renal grave.'), org('ilik', 'Mielotoxicidad.'), org('kas', 'Mialgia.'), org('sinir', 'Parestesias.')]],
    ['Metotrexato', [org('ilik', 'Mielosupresión.'), org('agiz', 'Estomatitis ulcerosa.'), org('akciger', 'Infiltrado pulmonar intersticial.'), org('bagirsak', 'Toxicidad gastrointestinal.'), org('karaciger', 'A veces, trastorno hepático grave.')]],
    ['Fluorouracilo', [org('ilik', 'Mielotoxicidad y anemia megaloblástica.'), org('beyin', 'Disfunción del sistema nervioso.'), org('karaciger', 'Alteraciones hepáticas.'), org('bagirsak', 'Alteraciones gastrointestinales.')]],
    ['Mercaptopurina', [org('ilik', 'El principal efecto tóxico es la mielosupresión.')]],
    ['Doxorrubicina', [org('kalp', 'La miocardiopatía se asocia sobre todo con la doxorrubicina y la daunorrubicina.')]],
    ['Antibióticos antitumorales', ant('Sobre todo la doxorrubicina y la daunorrubicina')],
    ['Bleomicina', [org('akciger', 'Miller señala el infiltrado pulmonar en el grupo en que se incluye la bleomicina.')]]
  ];
  const kavsak = (el) => SEKIL.sahne(el, {
    baslik: 'Ciclofosfamida y bloqueo neuromuscular', vb: [640, 330], vbDar: [380, 400], hareket: true, sure: 12,
    secenek: { id: 's', ad: 'Ciclofosfamida', liste: [{ d: 'y', ad: 'Sin ciclofosfamida' }, { d: 'v', ad: 'Con ciclofosfamida previa' }] },
    ciz: (S, t, p) => {
      const dar = S.dar, v = p.s === 'v', cx = dar ? 138 : 220, yk = 190, kal = v ? lp(1, 0.55, cl(t / 12)) : 1 - cl(t / 5);
      let s = DEF;
      /* sinir ucu */
      s += P(`M${cx - 20} 4C${cx - 18} 46 ${cx - 104} 70 ${cx - 104} 112C${cx - 104} 142 ${cx + 104} 142 ${cx + 104} 112C${cx + 104} 70 ${cx + 18} 46 ${cx + 20} 4Z`, mx('basic', 24, 'white'), c('basic'), 2.6);
      [[-66, 108], [-40, 98], [-12, 110], [18, 96], [46, 108], [72, 112], [-20, 80], [14, 72]].forEach((q) => { s += E(cx + q[0], q[1], 9, 9, mx('basic', 8, 'white'), c('basic'), 1.6); });
      s += E(cx + 2, 44, 7, 14, mx('crit', 40, 'white'), mx('crit', 70), 1.2) + P(`M${cx - 4} 38h11M${cx - 4} 44h11M${cx - 4} 50h11`, 'none', mx('crit', 70), 1);
      s += S.t(cx + 30, 24, 'terminación nerviosa', { c: 'b k', renk: 'basic' });
      /* kas: katlantılı son plak */
      const n = 6, b = 224 / n; let d = `M${cx - (dar ? 132 : 205)} ${yk - 12}H${cx - 112}`;
      for (let i = 0; i < n; i++) { const x = cx - 112 + i * b; d += `C${n1(x + 8)} ${yk - 12} ${n1(x + 8)} ${yk} ${n1(x + 11)} ${yk + 2}V${yk + 32}Q${n1(x + b / 2)} ${yk + 42} ${n1(x + b - 11)} ${yk + 32}V${yk + 2}C${n1(x + b - 8)} ${yk} ${n1(x + b - 8)} ${yk - 12} ${n1(x + b)} ${yk - 12}`; }
      const xs = cx + (dar ? 132 : 205); d += `H${xs}`;
      s += P(d + `V${yk + 104}H${cx - (dar ? 132 : 205)}Z`, mx('crit', 42, 'white')) + P(d, 'none', mx('crit', 70, 'black'), 2.8);
      for (let i = 0; i < 3; i++) s += P(`M${cx - (dar ? 126 : 198)} ${yk + 58 + i * 17}H${xs - 6}`, 'none', mx('crit', 72, 'white'), 8, 'stroke-dasharray:16 5');
      s += S.t(cx, yk + 120, 'placa motora terminal', { a: 'middle', c: 'b k', renk: 'crit' });
      /* reseptör ve blok yapan moleküller */
      const mol = (x, y, o) => G(x, y, P('M-5 0H5', 'none', c('clin'), 3) + E(-6, 0, 4.4, 4.4, c('clin')) + E(6, 0, 4.4, 4.4, c('clin')), { o });
      for (let i = 0; i <= n; i++) { const x = cx - 112 + i * b; s += P(`M${n1(x - 7)} ${yk - 21}V${yk - 6}M${n1(x + 7)} ${yk - 21}V${yk - 6}`, 'none', mx('warn', 80, 'black'), 5); if (i / (n + 1) < kal) s += mol(x, yk - 24, 1); }
      /* plazmada enzim */
      const ex = dar ? 318 : 520, ey = dar ? 92 : 92, pac = (x, y, r) => { const a = v ? 0.35 : 0.35 + 0.25 * Math.sin(t * 5); return G(x, y, P(`M0 0L${n1(26 * Math.cos(a))} ${n1(26 * Math.sin(a))}A26 26 0 1 1 ${n1(26 * Math.cos(a))} ${n1(-26 * Math.sin(a))}Z`, 'url(#kl33b-en)', c('basic'), 2) + (v ? ilac(14, 0, 1.2) : ''), { r }); };
      s += pac(ex, ey, 180) + pac(ex + (dar ? 24 : 56), ey + 70, 200);
      if (!v && kal > 0) for (let i = 0; i < 3; i++) { const u = (t * 0.45 + i / 3) % 1; s += mol(lp(cx + 118, ex - 18, u), lp(yk - 26, ey + 4, u), n1(1 - u * 0.4)); }
      s += S.t(dar ? 372 : ex + 22, 48, dar ? ['colinesterasa', 'plasmática'] : 'colinesterasa plasmática', { a: dar ? 'end' : 'middle', c: 'b k', renk: 'basic', lh: 15 });
      if (v) s += S.t(dar ? 372 : ex + 22, dar ? 212 : 216, dar ? ['enzima', 'inhibida'] : 'la ciclofosfamida inhibe la enzima', { a: dar ? 'end' : 'middle', c: 'b k', renk: 'clin', lh: 15 });
      /* blok süresi */
      const bx = dar ? 20 : 455, by = dar ? 356 : 268, bw = dar ? 340 : 165;
      s += R(bx, by, bw, 13, 6, mx('line', 60)) + R(bx, by, bw * (v ? cl(t / 12, 0.02) : cl(t / 12, 0.02, 5 / 12)), 13, 6, c(v ? 'crit' : 'ok')) + S.t(bx, by - 8, 'duración del bloqueo (esquemático)', { c: 'k' });
      if (kal <= 0) s += S.t(bx, by + 31, 'bloqueo terminado', { c: 'b k', renk: 'ok' }); else if (v && t > 5) s += S.t(bx, by + 31, 'el bloqueo continúa', { c: 'b k', renk: 'crit' });
      return s;
    }
  });
  VIZ.kl33b_kemo = (el) => {
    const alt = document.createElement('div'), cap = el.closest('.viz') && el.closest('.viz').querySelector('.viz-cap');
    alt.className = 'kl33b-alt';
    alt.innerHTML = '<h4>Ampliación: ciclofosfamida y unión neuromuscular</h4><div class="kl33b-k"></div><p></p>';
    el.innerHTML = '<div></div>';
    (cap || el.lastChild).after(alt); /* organ açıklaması resmin hemen altında kalsın */
    const a = SEKIL.cizim(el.firstChild, { baslik: 'Órganos dañados por los fármacos quimioterápicos', giris: `Elija el fármaco arriba; los números señalan las toxicidades seleccionadas. Al tocar un número se muestra la toxicidad.${M}`, gorunumler: ILAC.map((i) => ({ ad: i[0], ...GOVDE, noktalar: i[1] })) });
    const b = kavsak(alt.querySelector('.kl33b-k'));
    alt.querySelector('p').innerHTML = window.REF(`Los alquilantes pueden prolongar el bloqueo neuromuscular por su efecto anticolinesterásico. El ejemplo de la succinilcolina se explica en la Nota del Atlas siguiente.${M}`);
    return () => { a && a(); b && b(); alt.remove(); };
  };

  /* ========== 13) Işın eşikleri ========== */
  const RAD = [['akciger', 'pulmón', 1500], ['bobrek', 'riñón', 2400], ['kalp', 'corazón', 3000], ['omurilik', 'médula espinal', 4000], ['bagirsak', 'intestino', 5500], ['beyin', 'cerebro', 6000], ['kemik', 'hueso', 7500]];
  const organ = (ad, k) => {
    const f = mx(k, 48, 'white'), f2 = mx(k, 72, 'white'), z = mx(k, 70, 'black');
    return {
      akciger: () => P('M-3 -30V-12L-13 -4M3 -30V-12L13 -4', 'none', z, 5) + P('M-8 -22C-24 -24 -33 4 -33 22C-32 31 -18 27 -8 22C-4 12 -6 -8 -8 -22Z', f, z, 2) + P('M8 -22C24 -24 33 4 33 22C32 31 20 27 12 23C10 15 4 14 5 8C6 -2 6 -12 8 -22Z', f, z, 2) + P('M-31 10L-7 2M-25 -8L-8 4M30 8L8 -6', 'none', z, 1.3) + P('M-13 -4L-20 6M-13 -4L-16 14M13 -4L20 6M13 -4L18 14', 'none', f2, 2.4),
      bobrek: () => P('M5 -27C-16 -32 -27 -12 -23 8C-20 26 -4 32 7 25C14 19 8 12 4 6C0 1 2 -6 7 -11C13 -17 13 -25 5 -27Z', f, z, 2.2) + [[-5, -17], [-14, -4], [-12, 10], [-2, 18]].map((q) => E(q[0], q[1], 4.6, 3.6, f2, z, 0.9)).join('') + P('M3 -3C12 0 12 14 13 32', 'none', mx('warn', 60), 5) + P('M6 -6H25', 'none', c('crit'), 4) + P('M6 2H25', 'none', c('basic'), 4),
      kalp: () => P('M-5 -20C-5 -34 14 -36 16 -24L15 -14', 'none', mx('crit', 70, 'white'), 8) + P('M-15 -30V-14', 'none', mx('basic', 70, 'white'), 8) + P('M3 -18C6 -26 4 -26 -6 -30', 'none', mx('basic', 70, 'white'), 7) + P('M-21 -12C-10 -22 6 -20 14 -16C28 -10 30 8 22 21C17 30 12 32 7 30C-8 25 -24 10 -24 0C-24 -6 -24 -9 -21 -12Z', f, z, 2.2) + P('M6 -16C2 0 6 14 16 27M4 -2C-4 4 -8 8 -10 14M6 8C12 8 18 6 22 2', 'none', c('crit'), 1.8),
      omurilik: () => E(0, 0, 30, 22, f, z, 2.2) + P('M0 -5C-6 -6 -8 -16 -13 -17C-18 -16 -12 -6 -12 0C-13 6 -20 8 -18 13C-14 17 -7 12 0 5C7 12 14 17 18 13C20 8 13 6 12 0C12 -6 18 -16 13 -17C8 -16 6 -6 0 -5Z', f2, z, 1.4) + E(0, 0, 1.8, 1.8, z) + P('M0 22V9M0 -22V-9', 'none', z, 1.4) + P('M-27 -10L-39 -17M27 -10L39 -17M-26 11L-38 18M26 11L38 18', 'none', mx('warn', 70), 4.4),
      bagirsak: () => P('M-28 24V-16Q-28 -24 -20 -24H20Q28 -24 28 -16V14Q28 24 16 24', 'none', z, 13) + P('M-28 24V-16Q-28 -24 -20 -24H20Q28 -24 28 -16V14Q28 24 16 24', 'none', f, 9.5, 'stroke-dasharray:7 2.5') + P('M-14 -8H10Q16 -8 16 -2T10 4H-10Q-16 4 -16 10T-10 16H8', 'none', z, 10) + P('M-14 -8H10Q16 -8 16 -2T10 4H-10Q-16 4 -16 10T-10 16H8', 'none', f2, 7),
      beyin: () => P('M8 20C10 28 8 32 12 34L19 32C18 26 18 20 20 14Z', f2, z, 1.8) + E(23, 17, 11, 8, f2, z, 1.8) + P('M14 15H32M15 19H31', 'none', z, 1) + P('M-33 2C-36 -14 -22 -28 -4 -28C18 -30 35 -18 35 -2C36 10 26 13 14 13C4 14 2 20 -8 19C-16 18 -15 12 -22 11C-30 10 -33 8 -33 2Z', f, z, 2.2) + P('M-24 3C-12 4 -2 4 10 -4M-2 -28C-4 -18 4 -14 0 -5M-25 -13C-18 -16 -14 -8 -20 -4M-14 -24C-12 -16 -8 -14 -10 -7M12 -27C10 -18 18 -16 14 -8M26 -19C20 -14 28 -8 20 0M-12 12C-6 8 4 10 10 6', 'none', z, 1.6),
      kemik: () => G(0, 0, P('M-6 -14C-8 -20 -12 -20 -17 -19C-26 -18 -27 -30 -18 -32C-11 -33 -8 -28 -3 -27C2 -32 12 -30 11 -22C10 -16 7 -14 7 -6V10C7 18 13 20 13 27C12 34 3 34 0 30C-3 34 -13 34 -13 27C-13 20 -7 18 -7 10Z', f, z, 2.2) + P('M-2 -12V14M3 -8V10', 'none', f2, 2), { r: 12 })
    }[ad]();
  };
  const radSahne = (el) => SEKIL.sahne(el, {
    baslik: 'Dosis de radiación y umbrales de daño orgánico', vb: [640, 600], vbDar: [380, 620],
    param: [{ id: 'd', ad: 'Dosis', min: 0, max: 8000, adim: 100, deger: 2000, birim: 'rad' }],
    ciz: (S, t, p) => {
      const dar = S.dar, cx = S.w / 2, y0 = 66, y1 = S.h - 36, Y = (d) => lp(y0, y1, d / 8000), yp = Y(p.d), g = 26;
      let s = DEF;
      /* ışın başlığı ve demet */
      s += R(cx - 52, 4, 104, 30, 8, mx('muted', 45), c('muted'), 2) + P(`M${cx - 34} 34H${cx + 34}L${cx + 20} 54H${cx - 20}Z`, mx('muted', 65), c('muted'), 2) + E(cx + 36, 19, 5, 5, c(p.d ? 'warn' : 'line')) + P(`M${cx - 40} 14h34M${cx - 40} 22h24`, 'none', c('muted'), 2);
      s += R(cx - g / 2, y0, g, y1 - y0, 4, 'var(--paper)', c('muted'), 1.6) + P(`M${cx - 13} 54H${cx + 13}V${n1(yp)}H${cx - 13}Z`, mx('warn', 25 + (p.d / 8000) * 60), 'none');
      for (let d = 0; d <= 8000; d += 1000) s += P(`M${cx - g / 2} ${n1(Y(d))}h7M${cx + g / 2} ${n1(Y(d))}h-7`, 'none', c('muted'), 1.2);
      s += P(`M${cx - g / 2 - 4} ${n1(yp)}h${g + 8}`, 'none', c('ink'), 4);
      RAD.forEach((r, i) => {
        const as = p.d > r[2], sol = i % 2 === 0, yn = sol ? -1 : 1, y = Y(r[2]), k = as ? 'crit' : 'ok', ox = cx + yn * (dar ? 72 : 105), tx = cx + yn * (dar ? 112 : 160);
        s += P(`M${cx + yn * g / 2} ${n1(y)}H${ox - yn * 34}`, 'none', c(k), 2, as ? '' : 'stroke-dasharray:4 4') + E(cx + yn * g / 2, y, 4.5, 4.5, c(k), 'var(--paper)', 1.4);
        s += G(ox, y, organ(r[0], k), { s: dar ? 0.9 : 1.12 });
        s += S.t(tx, y - 8, [r[1], `${r[2]} rad`, as ? 'superado' : `${r[2] / 100} Gy`], { a: sol ? 'end' : undefined, c: 'b k', renk: as ? 'crit' : 'ink', lh: 16 });
      });
      return s + S.t(cx, S.h - 12, `${p.d} rad = ${p.d / 100} Gy`, { a: 'middle', c: 'b' });
    },
    metin: (p) => { const a = RAD.filter((r) => p.d > r[2]).map((r) => r[1]); return `<b>${p.d} rad (${p.d / 100} Gy).</b> ` + (!a.length ? 'No se supera el umbral de ningún tejido; el primer límite es el del pulmón. ' : a.length === 7 ? 'Se superan todos los umbrales.' : `${a.length === 1 ? 'Solo se supera el umbral del pulmón' : 'Tejidos con umbral superado: ' + a.join(', ')}.`) + M; }
  });
  const es = (k, d) => org(k, `Umbral que da Miller: ${d} rad (${d / 100} Gy). `);
  VIZ.kl33b_rad = (el) => sekme(el, 'Vista', [
    { ad: 'Escala de dosis', kur: radSahne },
    { ad: 'Órganos in situ', kur: (h) => SEKIL.cizim(h, { baslik: 'Localización de los órganos radiosensibles', giris: `Elija un órgano y estime primero su umbral de daño. «Autoevaluación» oculta los nombres.${M}`, gorunumler: [{ ad: 'Frontal', ...GOVDE, noktalar: [es('akciger', 1500), es('bobrek', 2400), es('kalp', 3000), es('omurilik', 4000), es('bagirsak', 5500), es('beyin', 6000), es('kemik', 7500)] }] }) }
  ]);
})();
