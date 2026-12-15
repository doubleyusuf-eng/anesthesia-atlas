(function () {
  'use strict';
  const VIZ = window.VIZ;
  const { ticker, RM, esc } = window.VIZ_YARDIM;
  const K = (s) => ` [[K8 C2 s. ${s}]]`;
  const KA = (s) => ` [[K8 C1 s. ${s}]]`;
  const PI = Math.PI;

  /* ---------- sayı, renk, temel çizim ---------- */
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lp = (a, b, u) => a + (b - a) * u;
  const ez = (u) => { u = cl(u); return u * u * (3 - 2 * u); };
  const n1 = (v) => Math.round(v * 10) / 10;
  const vir = (v, b = 1) => (+v).toFixed(b).replace('.', ',');
  const rs = (i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
  const c = (k) => `var(--${k === 'basic' || k === 'clin' ? 'c-' + k : k})`;
  const mx = (k, o, z) => `color-mix(in srgb, ${c(k)} ${n1(o)}%, ${z || 'var(--paper)'})`;
  const P = (d, f, s, w, o = '') => `<path d="${d}" style="fill:${f || 'none'};stroke:${s || 'none'};stroke-width:${w || 1.5};stroke-linecap:round;stroke-linejoin:round;${o}"/>`;
  const E = (x, y, a, b, f, s, w, o = '') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(Math.max(0, a))}" ry="${n1(Math.max(0, b))}" style="fill:${f || 'none'};stroke:${s || 'none'};stroke-width:${w || 1.2};${o}"/>`;
  const R = (x, y, w, h, r, f, s, k, o = '') => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0, w))}" height="${n1(Math.max(0, h))}" rx="${r}" style="fill:${f || 'none'};stroke:${s || 'none'};stroke-width:${k || 1.5};${o}"/>`;
  const G = (x, y, ic, o = {}) => `<g transform="translate(${n1(x)} ${n1(y)})${o.r ? ` rotate(${n1(o.r)})` : ''}${o.s ? ` scale(${n1(o.s * 100) / 100})` : ''}" style="opacity:${o.o ?? 1}">${ic}</g>`;
  const H = (ic) => `<g class="kl33c-hale">${ic}</g>`;
  const cz = (p) => 'M' + p.map((q) => `${n1(q[0])} ${n1(q[1])}`).join('L');
  const yumusak = (p) => {
    const m = (a, b) => `${n1((a[0] + b[0]) / 2)} ${n1((a[1] + b[1]) / 2)}`;
    let d = 'M' + m(p[p.length - 1], p[0]);
    p.forEach((q, i) => { d += `Q${n1(q[0])} ${n1(q[1])} ${m(q, p[(i + 1) % p.length])}`; });
    return d + 'Z';
  };
  /* kapalı Catmull–Rom: bütün noktalardan geçer */
  const egri = (p) => {
    const n = p.length; let d = `M${n1(p[0][0])} ${n1(p[0][1])}`;
    for (let i = 0; i < n; i++) {
      const a = p[(i + n - 1) % n], b = p[i], e = p[(i + 1) % n], g = p[(i + 2) % n];
      d += `C${n1(b[0] + (e[0] - a[0]) / 6)} ${n1(b[1] + (e[1] - a[1]) / 6)} ${n1(e[0] - (g[0] - b[0]) / 6)} ${n1(e[1] - (g[1] - b[1]) / 6)} ${n1(e[0])} ${n1(e[1])}`;
    }
    return d + 'Z';
  };
  const DEF = `<defs>
    <pattern id="kl33c-tara" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" style="stroke:${c('crit')};stroke-width:3"/></pattern>
    <pattern id="kl33c-gri" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" style="stroke:${mx('muted', 70)};stroke-width:3"/></pattern>
    <radialGradient id="kl33c-er"><stop offset="0" style="stop-color:${mx('crit', 45, 'white')}"/><stop offset=".5" style="stop-color:${mx('crit', 72, 'white')}"/><stop offset="1" style="stop-color:${mx('crit', 90, 'black')}"/></radialGradient>
    <radialGradient id="kl33c-tr" cx=".4" cy=".35"><stop offset="0" style="stop-color:${mx('warn', 35, 'white')}"/><stop offset="1" style="stop-color:${mx('warn', 88, 'white')}"/></radialGradient>
    <radialGradient id="kl33c-fet" cx=".4" cy=".3"><stop offset="0" style="stop-color:${mx('warn', 22, 'white')}"/><stop offset="1" style="stop-color:color-mix(in srgb, ${mx('crit', 50, c('warn'))} 48%, white)"/></radialGradient>
    <linearGradient id="kl33c-kas" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:${mx('crit', 42)}"/><stop offset="1" style="stop-color:${mx('crit', 68)}"/></linearGradient>
    <linearGradient id="kl33c-metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:${mx('muted', 30)}"/><stop offset=".45" style="stop-color:var(--paper)"/><stop offset="1" style="stop-color:${mx('muted', 75)}"/></linearGradient>
  </defs>`;

  const eri = (x, y, r, o = {}) => G(x, y, E(0, 0, r, r * (o.b || 0.72), 'url(#kl33c-er)', mx('crit', 72, 'black'), 0.8) + E(0, 0, r * 0.45, r * 0.26, mx('crit', 40, 'white'), 'none', 1, 'opacity:.55'), { r: o.r, o: o.o });
  const trom = (x, y, r, o = {}) => {
    const p = [];
    for (let i = 0; i < 14; i++) { const a = (i / 14) * 2 * PI, q = i % 2 ? r * (o.aktif ? 0.72 : 0.92) : r * (o.aktif ? 1.5 : 1.1); p.push([q * Math.cos(a), q * Math.sin(a) * 0.86]); }
    return G(x, y, P(yumusak(p), 'url(#kl33c-tr)', mx('warn', 78, 'black'), 1) + [[-0.3, -0.15], [0.28, -0.25], [0.05, 0.3]].map((g) => E(g[0] * r, g[1] * r, r * 0.12, r * 0.12, mx('warn', 65, 'black'))).join(''), { r: o.r, o: o.o });
  };
  /* yatay damar: düz kas + endotel + lümen; y lümenin üst kenarı */
  const damar = (x, y, w, h, o = {}) => {
    const k = o.k || 10, b = o.b || 42, tn = o.ven ? 'basic' : 'crit';
    let s = R(x, y, w, h, 0, mx(tn, 10));
    [[y - k, y, 1], [y + h, y + h, -1]].forEach(([yy, e, yon]) => {
      s += R(x, yy, w, k, 0, mx(tn, 38)) + P(`M${x} ${n1(yy + k * 0.5)}H${x + w}`, 'none', mx(tn, 58), 1, 'stroke-dasharray:13 6');
      s += P(`M${x} ${n1(yon > 0 ? yy : yy + k)}H${x + w}`, 'none', mx(tn, 68), 2);
      const n = Math.round(w / b), bb = w / n;
      for (let i = 0; i < n; i++) {
        const q = x + i * bb;
        if (o.bos && yon < 0 && q + bb / 2 > o.bos[0] && q + bb / 2 < o.bos[1]) continue;
        s += P(`M${n1(q)} ${n1(e)}Q${n1(q + bb / 2)} ${n1(e + yon * 8)} ${n1(q + bb)} ${n1(e)}Z`, mx(tn, 22), mx(tn, 52), 1) + E(q + bb / 2, e + yon * 1.8, 6, 1.9, mx('basic', 70));
      }
    });
    return s;
  };
  const akisEri = (x, w, y, h, t, n, hiz, r = 6, o = {}) => {
    let s = '';
    for (let i = 0; i < n; i++) {
      const v = (0.4 + rs(i + 3) * 1.2), u = ((RM ? 0 : t * hiz * 0.12 * (0.8 + rs(i) * 0.4)) + i / n) % 1;
      const yy = y + h / 2 + (v - 1) * Math.max(0, h / 2 - r - 4) * 1.5, op = cl(Math.min(u, 1 - u) * 12);
      s += eri(x + 6 + u * (w - 12), cl(yy, y + r + 1, y + h - r - 1), r, { r: rs(i + 9) * 60 - 30, o: op * (o.o ?? 1) });
    }
    return s;
  };

  /* ---------- organlar (0,0 merkezli, ≈ 100 × 90) ---------- */
  const org = (on) => (on ? { f: mx('crit', 70), s: mx('crit', 85, 'black'), w: 2.6 } : { f: mx('crit', 24), s: mx('crit', 55), w: 1.5 });
  const beyin = (o) => P('M9 20C11 32 15 38 15 47L25 47C23 36 25 30 24 20Z', mx('crit', 16), o.s, 1.3) + E(31, 24, 17, 12, o.f, o.s, 1.5) + P('M17 22Q31 17 46 22M16 27Q31 25 47 28M20 32Q31 32 42 33', 'none', o.s, 1) +
    P('M-46 8C-52 -18 -30 -39 -2 -39C27 -41 49 -22 48 2C48 14 38 20 28 19C10 23 -4 19 -14 24C-28 27 -44 22 -46 8Z', o.f, o.s, o.w) +
    P('M-42 -4C-32 -10 -30 2 -20 -4C-14 -10 -22 -18 -14 -24C-8 -28 -4 -18 2 -24M-38 12C-28 4 -18 12 -8 6C4 0 12 8 24 4C32 2 34 8 42 6M4 -36C0 -26 10 -22 6 -14C2 -8 12 -4 18 -10C24 -16 16 -24 24 -32M44 -10C36 -14 34 -4 28 -8M-30 -26C-26 -18 -34 -18 -34 -12M-16 18C-10 12 -2 18 6 13', 'none', o.s, 1.4);
  const akciger = (o, odem) => {
    const d = 'M-8 -20C-14 -38 -26 -42 -34 -28C-46 -8 -50 18 -46 36C-38 40 -20 36 -10 28C-6 14 -10 -4 -8 -20Z', e = 'M8 -20C14 -38 26 -42 34 -28C46 -8 50 18 46 36C38 40 24 38 16 30C20 18 8 10 9 0Z';
    let s = P(d, o.f, o.s, o.w) + P(e, o.f, o.s, o.w) + P('M-46 12C-34 10 -20 0 -9 2M-40 -14C-30 -8 -18 -8 -9 -10M44 8C34 8 20 -2 11 -8', 'none', o.s, 1);
    s += P('M0 -48V-22M0 -22C-6 -16 -14 -14 -22 -8M0 -22C6 -16 14 -14 22 -8M-22 -8L-30 6M-22 -8L-18 12M22 -8L30 6M22 -8L22 14', 'none', mx('basic', 55), 4) + P('M-4 -46H4M-4 -41H4M-4 -36H4M-4 -31H4', 'none', 'var(--paper)', 1.6);
    if (odem) for (let i = 0; i < 16; i++) { const yan = i % 2 ? 1 : -1; s += E(yan * (16 + rs(i) * 24), 10 + rs(i + 40) * 20, 2.6, 2.6, mx('basic', 60), 'var(--paper)', 0.8); }
    return s;
  };
  const karaciger = (o) => P('M6 12C2 24 4 34 10 36C18 36 20 24 16 10Z', mx('ok', 45), mx('ok', 80), 1.3) + P('M-50 -4C-48 -30 -14 -36 18 -30C44 -26 56 -16 51 -7C38 2 22 4 14 14C2 28 -20 33 -38 29C-50 25 -52 12 -50 -4Z', o.f, o.s, o.w) + P('M10 -31C8 -18 12 -4 15 12M-36 -20C-24 -26 -12 -26 -4 -26', 'none', o.s, 1.3);
  const bobrek = (o) => P('M10 -2C20 2 22 12 22 46', 'none', mx('warn', 55), 5) + P('M10 -37C-20 -45 -35 -18 -33 4C-31 31 -10 43 10 35C23 29 19 12 10 6C4 0 6 -8 12 -12C23 -20 21 -33 10 -37Z', o.f, o.s, o.w) +
    ['M-2 -24L-18 -26L-12 -12Z', 'M-6 -4L-24 -6L-22 8Z', 'M-4 12L-18 18L-6 26Z'].map((d) => P(d, mx('crit', 45), o.s, 1)).join('') + P('M10 -2C2 -8 0 -16 -2 -22M10 -2C2 0 -2 0 -6 0M10 -2C4 6 0 10 -4 14', 'none', mx('warn', 45), 4);
  const bagirsak = (o) => { const d = 'M-40 -22C-20 -38 4 -34 22 -28C48 -18 44 -4 18 -8C-4 -12 -44 -12 -42 4C-40 18 -6 4 16 6C44 8 44 24 18 24C0 24 -10 16 -24 22C-36 28 -34 38 -20 38'; return P(d, 'none', o.s, 16) + P(d, 'none', o.f, 13) + P(d, 'none', 'var(--paper)', 2, 'stroke-dasharray:1 8;opacity:.7'); };

  /* ---------- çok seçenekli sahne: SEKIL.sahne'nin birden çok seçenek ve yumuşak geçiş alan biçimi ---------- */
  function cok(el, cfg) {
    const p = {}, a = {};
    (cfg.param || []).forEach((k) => { p[k.id] = k.deger; });
    (cfg.sec || []).forEach((k) => { p[k.id] = k.deger || k.liste[0].d; });
    const cap = (el.closest('.viz') || el).querySelector('.viz-cap');
    const yz = (k) => `${p[k.id]}${k.birim ? ' ' + k.birim : ''}`;
    let t = 0, oyn = !!cfg.hareket && !RM, son = null;
    const btn = () => `<button type="button" class="btn ghost sk-oyn" aria-pressed="${oyn}">${oyn ? '❚❚ Pausar' : '▶ Reproducir'}</button>`;
    el.classList.add('sk');
    el.innerHTML = `<div class="sk-ust kl33c-ust">${(cfg.sec || []).map((k) => `<div class="kl33c-grup" data-gr="${k.id}"><span>${k.ad}</span><div class="seg" role="group" aria-label="${esc(k.ad)}">${k.liste.map((o) => `<button type="button" data-gid="${k.id}" data-d="${o.d}" aria-pressed="${p[k.id] === o.d}">${o.ad}</button>`).join('')}</div></div>`).join('')}</div><div class="sk-svgw"></div><div class="sk-alt">${cfg.param ? `<div class="sk-param">${cfg.param.map((k) => `<label class="sk-rng"><span>${k.ad}: <b data-o="${k.id}">${yz(k)}</b></span><input type="range" min="${k.min}" max="${k.max}" step="${k.adim || 1}" value="${p[k.id]}" data-k="${k.id}" aria-label="${esc(k.ad)}"></label>`).join('')}</div>` : ''}${cfg.hareket && !RM ? `<div class="btn-row">${btn()}</div>` : ''}</div>`;
    const hedef = () => (cfg.hedef ? cfg.hedef(p) : {});
    Object.assign(a, hedef());
    const draw = () => {
      const dar = el.clientWidth > 0 && el.clientWidth < 560, V = (dar && cfg.vbDar) || cfg.vb, S = SEKIL.yardim(dar);
      S.w = V[0]; S.h = V[1];
      el.querySelector('.sk-svgw').innerHTML = `<svg viewBox="0 0 ${V[0]} ${V[1]}" class="sk-svg" role="img" aria-label="${esc(cfg.baslik)}">${DEF}${cfg.ciz(S, t, p, a)}</svg>`.replace(/(id="|url\(#)kl33c-/g, '$1kl33c-' + el.dataset.viz.slice(6) + '-');
    };
    const degis = () => {
      if (cfg.degis) cfg.degis(p);
      (cfg.sec || []).forEach((k) => { if (k.goster) el.querySelector(`[data-gr="${k.id}"]`).hidden = !k.goster(p); });
      const m = window.REF ? window.REF(cfg.metin(p)) : cfg.metin(p);
      if (cap && m !== son) { son = m; cap.innerHTML = m; }
      if (RM) Object.assign(a, hedef());
      draw();
    };
    el.addEventListener('input', (e) => { const k = e.target.dataset.k; if (!k) return; p[k] = +e.target.value; el.querySelector(`[data-o="${k}"]`).textContent = yz(cfg.param.find((z) => z.id === k)); degis(); });
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.gid) { p[b.dataset.gid] = b.dataset.d; el.querySelectorAll(`[data-gid="${b.dataset.gid}"]`).forEach((z) => z.setAttribute('aria-pressed', z === b)); degis(); }
      else if (b.classList.contains('sk-oyn')) { oyn = !oyn; b.outerHTML = btn(); }
    });
    const dur = RM ? () => {} : ticker(el, (dt) => {
      const h = hedef(); let oynadi = false;
      Object.keys(h).forEach((k) => { const f = h[k] - a[k]; if (Math.abs(f) > 0.002) { a[k] += f * cl(dt * 4); oynadi = true; } else a[k] = h[k]; });
      if (oyn) t += dt;
      if (oyn || oynadi) draw();
    });
    let sonDar = null;
    const ro = window.ResizeObserver ? new ResizeObserver(() => { const d = el.clientWidth < 560; if (d !== sonDar) { sonDar = d; draw(); } }) : null;
    if (ro) ro.observe(el);
    degis();
    return () => { dur(); if (ro) ro.disconnect(); };
  }

  /* ================= 1 · ölüm nedenleri ================= */
  const OLUM = [['Afecciones cardiovasculares', 14.6, 1, 'kalp'], ['Infección', 13.6, 1, 'enf'], ['Causas médicas no cardiovasculares', 12.7, 0, ''], ['Miocardiopatía', 11.8, 0, 'kalp'], ['Hemorragia', 11.4, -1, 'azalan'], ['Embolia pulmonar trombótica u otra', 9.6, -1, 'azalan'], ['Trastornos hipertensivos', 9.4, -1, 'azalan']];
  VIZ.kl33c_olum = (el) => cok(el, {
    baslik: 'Causas de muerte relacionada con el embarazo en EE. UU., porcentaje', vb: [640, 330], vbDar: [360, 430],
    sec: [{ id: 'v', ad: 'Resaltar', liste: [{ d: 'kalp', ad: 'Cardiacas' }, { d: 'azalan', ad: 'Hemorragia, embolia, hipertensión' }, { d: 'enf', ad: 'Infección' }] }],
    hedef: (p) => Object.fromEntries(OLUM.map((o, i) => ['b' + i, o[3] === p.v ? 1 : 0])),
    ciz: (S, t, p, a) => {
      const x0 = S.dar ? 10 : 268, olc = (S.dar ? 288 : 318) / 16, sat = S.dar ? 54 : 39, y0 = S.dar ? 10 : 12, alt = y0 + sat * 7 + (S.dar ? 2 : 4);
      let s = '';
      [0, 4, 8, 12, 16].forEach((v) => { s += P(`M${n1(x0 + v * olc)} ${y0}V${alt}`, 'none', mx('line', 85), 1) + S.t(x0 + v * olc, alt + 18, v, { a: 'middle', c: 'k m' }); });
      OLUM.forEach((o, i) => {
        const on = a['b' + i], y = y0 + i * sat + (S.dar ? 20 : 6), h = S.dar ? 24 : 26, w = o[1] * olc, xs = x0 + w;
        s += S.dar ? H(S.t(x0 + 2, y - 5, o[0], { c: o[3] === p.v ? 'b k' : 'k' })) : S.t(x0 - 10, y + 18, o[0] === OLUM[5][0] ? 'Embolia pulmonar trombótica / otra' : i === 2 ? 'Causas médicas no cardiovasculares' : o[0], { a: 'end', c: o[3] === p.v ? 'b k' : 'k' });
        s += P(`M${x0} ${y}H${n1(xs - 5)}q5 0 5 5V${y + h - 5}q0 5 -5 5H${x0}Z`, mx('crit', 22 + on * 62, mx('muted', 18)));
        s += H(S.t(xs + 8, y + h / 2 + 5, vir(o[1]) + '\x25', { c: 'b k' }));
        if (o[2] && on > 0.5) { const ax = xs - 16, r = o[2] > 0 ? 0 : 180; s += G(ax, y + h / 2, P('M0 8V-7M-5 -2L0 -8L5 -2', 'none', 'var(--paper)', 2.6), { r }); }
      });
      return s + P(`M${x0} ${y0}V${alt}`, 'none', c('muted'), 1.6) + S.t(x0 + 8 * olc, alt + 37, 'Proporción de muertes relacionadas con el embarazo (%)', { a: 'middle', c: 'k' });
    },
    metin: (p) => ({
      kalp: `<b>El corazón, en dos filas.</b> Las afecciones cardiovasculares ocupan el primer lugar con un 14,6%; la miocardiopatía supone además un 11,8%. Las muertes cardiovasculares han aumentado respecto a periodos anteriores (flecha hacia arriba en la barra).${K(472)}`,
      azalan: `<b>Las que disminuyen.</b> Las muertes por hemorragia (11,4%), embolia (9,6%) y trastornos hipertensivos (9,4%) han disminuido respecto a periodos anteriores (flecha hacia abajo).${K(472)}`,
      enf: `<b>La infección ocupa el segundo lugar con un 13,6%.</b> Las muertes por infección han aumentado respecto a periodos anteriores (flecha hacia arriba).${K(472)}`
    })[p.v]
  });

  /* ================= 2 · hipertansiyon tanısı ================= */
  const BULGU = { yok: '', tromb: 'Plaquetas &lt;100.000/µL', kc: 'Enzimas hepáticas al doble de lo normal', bob: 'Creatinina &gt;1,1 mg/dL o su duplicación sin otra enfermedad renal', odem: 'Edema pulmonar', ser: 'Alteración cerebral o visual de nueva aparición', nob: 'Convulsión', hellp: 'Hemólisis + enzimas hepáticas elevadas + plaquetas bajas' };
  const taniKoy = (p) => {
    const ht = p.sis >= 140 || p.dia >= 90, sid = p.sis >= 160 || p.dia >= 110, prot = p.pr === 'var';
    if (p.sis <= p.dia) return { ad: 'Compruebe la medición', k: 'muted', y: -1, m: 'La PAS debe ser mayor que la PAD.' };
    if (!ht && ['nob', 'hellp'].includes(p.b)) return { ad: 'Se requiere valoración urgente', k: 'crit', y: -1, m: 'La presión arterial por sí sola no explica estos hallazgos. La herramienta no puede descartar el diagnóstico.' };
    if (!ht) return { ad: 'No cumple los criterios', k: 'muted', y: -1, m: 'No se cumple el criterio de presión: se requiere PAS ≥140 o PAD ≥90 mm Hg.' };
    if (p.b === 'nob') return { ad: 'Eclampsia', k: 'crit', y: 3, m: 'Se presupone que a la preeclampsia se añade una convulsión sin otra causa que la explique.' };
    if (p.b === 'hellp') return { ad: 'Preeclampsia con síndrome HELLP', k: 'crit', y: 2, m: BULGU.hellp + ' en conjunto.' };
    if (p.b !== 'yok') return { ad: 'Preeclampsia con características graves', k: 'crit', y: 2, m: `Basta con este hallazgo para cumplir un criterio de gravedad: ${BULGU[p.b]}${prot ? '' : '; el diagnóstico se establece aunque no haya proteinuria'}.` };
    if (sid) return { ad: 'Preeclampsia con características graves', k: 'crit', y: 2, m: `Una PAS ≥160 o una PAD ≥110 mm Hg constituye, una vez confirmada, un criterio de gravedad${prot ? '' : '; el diagnóstico se establece aunque no haya proteinuria'}.` };
    if (prot) return { ad: 'Preeclampsia', k: 'warn', y: 1, m: 'El diagnóstico lo establece la proteinuria añadida a la hipertensión: ≥300 mg/24 h o cociente proteína/creatinina ≥0,3.' };
    return { ad: 'Hipertensión gestacional', k: 'basic', y: 0, m: 'En gestante previamente normotensa, después de la semana 20, solo la presión está elevada; sin proteinuria ni características graves.' };
  };
  VIZ.kl33c_tani = (el) => cok(el, {
    baslik: 'Hipertensión en el embarazo: diagnóstico según la presión, la orina y los signos de disfunción orgánica', vb: [640, 412], vbDar: [360, 656],
    param: [{ id: 'sis', ad: 'PAS', min: 120, max: 190, adim: 5, deger: 150, birim: 'mm Hg' }, { id: 'dia', ad: 'PAD', min: 70, max: 125, adim: 5, deger: 95, birim: 'mm Hg' }],
    sec: [{ id: 'pr', ad: 'Proteinuria', liste: [{ d: 'yok', ad: 'No' }, { d: 'var', ad: 'Sí' }] },
      { id: 'b', ad: 'Otro signo', liste: [{ d: 'yok', ad: 'No' }, { d: 'tromb', ad: 'Plaquetas bajas' }, { d: 'kc', ad: 'Hígado' }, { d: 'bob', ad: 'Riñón' }, { d: 'odem', ad: 'Edema pulmonar' }, { d: 'ser', ad: 'Cerebro–visión' }, { d: 'nob', ad: 'Convulsión' }, { d: 'hellp', ad: 'HELLP' }] }],
    hedef: (p) => ({ y: taniKoy(p).y, pr: p.pr === 'var' ? 1 : 0, tr: p.b === 'tromb' || p.b === 'hellp' ? 1 : 0 }),
    ciz: (S, t, p, a) => {
      const T = taniKoy(p);
      /* monitör + manşon */
      const mon = () => {
        let s = P('M70 206C70 226 96 226 100 238', 'none', c('muted'), 5) + R(0, 0, 196, 206, 14, mx('muted', 35), c('muted'), 1.8) + R(10, 10, 176, 178, 6, mx('basic', 9), mx('basic', 45), 1.2);
        [[p.sis, 110, 200, 140, 160, 'PAS', 46], [p.dia, 60, 130, 90, 110, 'PAD', 128]].forEach(([v, mn, mxx, e1, e2, ad, x]) => {
          const Y = (q) => 156 - ((q - mn) / (mxx - mn)) * 112, k = v >= e2 ? 'crit' : v >= e1 ? 'warn' : 'ok';
          s += R(x - 14, 44, 26, 112, 5, 'var(--paper)', mx('muted', 60), 1) + R(x - 13, Y(v), 24, 156 - Y(v), 4, mx(k, 72));
          [[e1, 'warn'], [e2, 'crit']].forEach(([e, kk]) => { s += P(`M${x - 18} ${n1(Y(e))}H${x + 16}`, 'none', c(kk), 2) + S.t(x + 20, Y(e) + 5, e, { c: 'k', renk: 'ink' }); });
          s += S.t(x - 1, 34, v, { a: 'middle', c: 'b', renk: k === 'ok' ? 'ink' : k }) + S.t(x - 1, 176, ad, { a: 'middle', c: 'k' });
        });
        /* kol manşonu */
        s += G(104, 258, R(-72, -20, 144, 42, 12, mx('basic', 48), mx('basic', 85), 1.6) + R(26, -20, 44, 42, 8, mx('basic', 70), mx('basic', 88), 1.2) + P('M-60 -10H14M-60 12H14', 'none', mx('basic', 80), 1, 'stroke-dasharray:4 4') + E(-4, -20, 6, 4, c('muted')));
        return s;
      };
      const on = { tromb: p.b === 'tromb' || p.b === 'hellp', kc: p.b === 'kc' || p.b === 'hellp', bob: p.b === 'bob', odem: p.b === 'odem', ser: p.b === 'ser' || p.b === 'nob' };
      const tup = () => {
        let s = R(-19, -42, 38, 84, 18, mx('crit', on.tromb ? 26 : 20), on.tromb ? mx('crit', 85, 'black') : c('muted'), on.tromb ? 2.6 : 1.5) + R(-22, -50, 44, 15, 4, mx('basic', 65), c('basic'), 1.2);
        for (let i = 0; i < 7; i++) s += eri(-9 + rs(i + 2) * 18, -20 + i * 8.5, 4.6, { r: rs(i) * 90 });
        for (let i = 0; i < 12; i++) s += trom(-11 + rs(i + 60) * 22, -24 + i * 5, 3.4, { o: i > 1 ? 1 - a.tr : 1 });
        return s;
      };
      const kap = () => P('M-30 -36H30L24 40H-24Z', 'var(--paper)', c('muted'), 1.8) + P('M-28 -8H28L24 39H-24Z', mx('warn', 38), 'none') + R(-34, -44, 68, 10, 4, mx('muted', 35), c('muted'), 1.3) +
        R(9, -30, 11, 64, 2, 'var(--paper)', c('muted'), 1) + [0, 1, 2].map((i) => R(11, -10 + i * 13, 7, 8, 1, i === 1 ? mx('ok', 20 + a.pr * 75, mx('warn', 40)) : mx('warn', 30), 'none')).join('') + [...Array(9)].map((_, i) => E(-18 + rs(i) * 24, 2 + rs(i + 20) * 30, 2.6, 2.6, mx('clin', 80), 'none', 1, `opacity:${n1(a.pr)}`)).join('');
      const hucre = [[beyin(org(on.ser)), 'Cerebro', on.ser], [akciger(org(on.odem), on.odem), 'Pulmón', on.odem], [karaciger(org(on.kc)), 'Hígado', on.kc], [bobrek(org(on.bob)), 'Riñón', on.bob], [tup(), 'Plaquetas', on.tromb], [kap(), 'Proteína', p.pr === 'var']];
      let o = '';
      hucre.forEach(([g, ad, act], i) => { const gx = (i % 3) * (S.dar ? 116 : 140), gy = Math.floor(i / 3) * 142; o += (act ? E(gx, gy, 62, 58, mx('crit', 13)) : '') + G(gx, gy, g) + H(S.t(gx, gy + 74, ad, { a: 'middle', c: act ? 'b k' : 'k' })); });
      /* şiddet cetveli */
      const ray = (w) => {
        const X = (i) => 26 + (i * (w - 52)) / 3, kk = ['basic', 'warn', 'crit', 'crit'];
        let s = P(`M${X(0)} 0H${X(3)}`, 'none', mx('muted', 35), 8);
        for (let i = 0; i < 4; i++) s += E(X(i), 0, 8, 8, mx(kk[i], i === T.y ? 95 : 35), c(kk[i]), 1.5);
        if (a.y > -0.9) s += G(X(Math.max(0, a.y)), -15, P('M0 8L-8 -6H8Z', c(T.k), 'var(--paper)', 1.4), { o: cl(a.y + 1) });
        return s + S.t(w / 2, 36, T.ad, { a: 'middle', c: 'b', renk: T.k });
      };
      if (S.dar) return G(12, 8, mon()) + ((p.sis > p.dia && (p.sis >= 160 || p.dia >= 110)) ? H(S.t(222, 60, ['Si persiste,', 'reduzca', 'la PA'], { c: 'b k', renk: 'crit', lh: 19 })) : '') + G(64, 356, o) + G(5, 608, ray(350));
      return G(6, 8, mon()) + ((p.sis > p.dia && (p.sis >= 160 || p.dia >= 110)) ? H(S.t(110, 316, 'Si persiste, reduzca la PA', { a: 'middle', c: 'b k', renk: 'crit' })) : '') + G(286, 66, o) + G(40, 364, ray(560));
    },
    metin: (p) => { const T = taniKoy(p); return `<b>${T.ad}.</b> ${T.m} <i>Para los umbrales de presión y proteinuria, véase la nota actual más abajo.</i>${K(469)}`; }
  });

  /* ================= 3 · trombosit ================= */
  const basamak = (n) => (n < 50 ? 0 : n < 70 ? 1 : n <= 100 ? 2 : 3);
  const TRUST = [11, 3, 0.2, null];
  VIZ.kl33c_trombosit = (el) => cok(el, {
    baslik: 'Límite superior del riesgo de hematoma epidural según las plaquetas', vb: [640, 330], vbDar: [360, 560],
    param: [{ id: 'n', ad: 'Plaquetas', min: 10, max: 150, deger: 85, birim: '× 1000/mm³' }],
    hedef: (p) => ({ h: basamak(p.n) === 3 ? 0 : 1 }),
    ciz: (S, t, p, a) => {
      const x0 = 48, w = S.dar ? 298 : 320, y0 = 18, h = S.dar ? 220 : 244, X = (v) => x0 + (v / 150) * w, Y = (v) => y0 + h - (v / 12) * h, b = basamak(p.n);
      let s = R(X(100), y0, X(150) - X(100), h, 0, mx('ok', 16)) + S.t(X(125), y0 + 20, ['La mayoría de anestesistas', 'lo ve seguro'], { a: 'middle', c: 'k' });
      [0, 4, 8, 12].forEach((v) => { s += P(`M${x0} ${n1(Y(v))}H${x0 + w}`, 'none', mx('line', 85), 1) + S.t(x0 - 8, Y(v) + 5, v, { a: 'end', c: 'k m' }); });
      let et = '';
      [[0, 50], [50, 70], [70, 100]].forEach(([q, r], i) => {
        const yy = Math.min(Y(TRUST[i]), y0 + h - 3);
        s += R(X(q) + 1.5, yy, X(r) - X(q) - 3, y0 + h - yy, 2, b === i ? mx('crit', 72) : mx('crit', 26), b === i ? c('crit') : 'none', 1.4) ; et += H(S.t((X(q) + X(r)) / 2, yy - (i === 2 ? 16 : 8), String(TRUST[i]).replace('.', ',') + '\x25', { a: 'middle', c: b === i ? 'b' : 'k' }));
      });
      [0, 50, 70, 100, 150].forEach((v) => { s += S.t(X(v), y0 + h + 18, v, { a: 'middle', c: 'k m' }); });
      s += P(`M${x0} ${y0}V${y0 + h}H${x0 + w}`, 'none', c('muted'), 1.6) + P(`M${n1(X(p.n))} ${y0}V${y0 + h}`, 'none', c('accent'), 2.4) + P(`M${n1(X(p.n))} ${y0 + h}l-7 -11h14Z`, c('accent')) + et;
      s += S.t(x0 + w / 2, y0 + h + 40, 'Plaquetas (× 1000/mm³)', { a: 'middle', c: 'k' }) + S.t(14, y0 + h / 2, 'Límite superior (%)', { a: 'middle', c: 'k', r: -90 });
      /* lomber aksiyel kesit */
      const kem = mx('warn', 17), kc = mx('warn', 55, c('muted'));
      let g = P('M-66 -52C-70 -100 -34 -112 0 -112C34 -112 70 -100 66 -52C60 -34 34 -40 24 -38H-24C-34 -40 -60 -34 -66 -52Z', kem, kc, 2) + [...Array(26)].map((_, i) => E(-50 + rs(i) * 100, -98 + rs(i + 31) * 46, 2.4 + rs(i + 7) * 2, 2, mx('warn', 30))).join('');
      g += P('M-58 -46C-60 -24 -56 -6 -44 6C-70 4 -104 -8 -110 4C-108 18 -72 20 -50 22C-34 34 -16 44 -10 52L-11 104C-8 116 8 116 11 104L10 52C16 44 34 34 50 22C72 20 108 18 110 4C104 -8 70 4 44 6C56 -6 60 -24 58 -46C46 -40 38 -38 32 -36C42 -18 34 8 0 34C-34 8 -42 -18 -32 -36C-38 -38 -46 -40 -58 -46Z', kem, kc, 2);
      g += P('M-31 -36C-42 -18 -34 8 0 33C34 8 42 -18 31 -36Z', mx('warn', 42)) + P('M-33 -2C-24 16 -12 26 0 33C12 26 24 16 33 -2', 'none', mx('warn', 85, c('muted')), 5);
      [[-27, -24], [27, -26], [-24, 4], [25, 2]].forEach(([q, r]) => { g += E(q, r, 4.6, 3.4, mx('basic', 70), mx('basic', 90), 1); });
      if (a.h > 0.02) g += `<path d="M-29 4C-20 18 -10 25 0 30C10 25 20 18 29 4C20 ${n1(lp(10, -8, a.h))} -20 ${n1(lp(10, -8, a.h))} -29 4Z" style="fill:url(#kl33c-tara);stroke:${c('crit')};stroke-width:2;stroke-dasharray:4 4;opacity:${n1(a.h * 10) / 10}"/>`;
      const bas = a.h * 9;
      g += E(0, -16 - bas * 0.5, 24, 19 - bas * 0.5, mx('basic', 20), mx('basic', 80), 2.4) + [...Array(11)].map((_, i) => { const q = (i / 11) * 2 * PI, r = i % 2 ? 0.75 : 0.4; return E(Math.cos(q) * 22 * r, -16 - bas * 0.5 + Math.sin(q) * (17 - bas * 0.5) * r, 2.3, 2.3, mx('warn', 60), kc, 0.8); }).join('');
      const gx = S.dar ? 130 : 496, gy = S.dar ? 426 : 136, L = (x1, y1, x2, y2, ad, o = {}) => P(`M${x1} ${y1}L${x2} ${y2}`, 'none', c('ink'), 1.1) + H(S.t(x2 + (o.a === 'end' ? -4 : 4), y2 + 5, ad, { c: 'k', ...o }));
      g += S.dar ? L(14, -20, 118, -42, 'saco dural') + L(25, 2, 118, -66, 'vena epidural') + L(8, 24, 60, 62, a.h > 0.02 ? 'posible hematoma' : 'grasa epidural') : L(8, 24, 34, 66, a.h > 0.02 ? ['hematoma', 'no descartado'] : 'grasa epidural') + L(-14, -14, -34, 74, 'saco dural', { a: 'end' });
      return s + G(gx, gy, g, { s: S.dar ? 1 : 1.12 });
    },
    metin: (p) => { const b = basamak(p.n); return b === 3 ? `<b>${p.n}.000/mm³.</b> La mayoría de los anestesistas considera segura la epidural con más de 100.000/mm³; aun así, no existe una cifra segura universal.${K(470)}` : `<b>${p.n}.000/mm³: límite superior ${String(TRUST[b]).replace('.', ',')}%.</b> No es la tasa observada, sino el límite superior del intervalo de confianza del 95%. En 1524 gestantes con menos de 100.000/mm³ de plaquetas, el número de hematomas que requirieron descompresión quirúrgica fue 0. El rayado indica dónde estaría un posible hematoma; su tamaño no es una medida del riesgo.${K(470)}`; }
  });

  /* ================= 4 · vWF ================= */
  const iplik = (x, y, boy, bozuk, o = 1) => {
    let s = '', d = `M${n1(x)} ${n1(y)}`; const n = 7, pt = [];
    for (let i = 0; i <= n; i++) pt.push([x + Math.sin(i * 1.5 + x) * 5, y - (i / n) * boy]);
    pt.slice(1).forEach((q, i) => { d += bozuk && i % 2 ? `M${n1(q[0] + 4)} ${n1(q[1])}` : `L${n1(q[0])} ${n1(q[1])}`; });
    s += P(d, 'none', mx('clin', 80), 2);
    pt.forEach((q, i) => { s += bozuk ? P(`M${n1(q[0] + (i % 2 ? 4 : 0) - 3)} ${n1(q[1] - 3)}l6 6m0 -6l-6 6`, 'none', c('clin'), 1.8) : E(q[0], q[1], 3.3, 3.3, mx('clin', 75), c('clin'), 0.9); });
    return `<g style="opacity:${n1(o * 10) / 10}">${s}</g>`;
  };
  VIZ.kl33c_vwf = (el) => cok(el, {
    baslik: 'Nivel de FvW y adhesión plaquetaria a la pared del vaso en el embarazo', vb: [640, 440], vbDar: [360, 460], hareket: true,
    sec: [{ id: 'tip', ad: 'Tipo', liste: [{ d: '1', ad: 'Tipo 1' }, { d: '2', ad: 'Tipo 2' }, { d: '3', ad: 'Tipo 3' }] }, { id: 'g', ad: 'Intervención', liste: [{ d: 'yok', ad: 'No' }, { d: 'des', ad: 'Desmopresina' }, { d: 'rep', ad: 'Reposición de FvW' }] }],
    hedef: (p) => ({ n: p.tip === '3' ? 0 : p.g === 'des' ? 8 : 3, r: p.g === 'rep' ? 1 : 0, boz: p.tip === '2' ? 1 : 0 }),
    ciz: (S, t, p, a) => {
      const W = S.w, x0 = 46, w = W - x0 - 14, y0 = 14, h = 160, X = (u) => x0 + u * w, Y = (v) => y0 + h - (v / 100) * h;
      let s = R(x0, y0, w, h, 0, mx('basic', 5)) + R(x0, Y(50), w, h / 2, 0, mx('warn', 12));
      [1 / 3, 2 / 3].forEach((u) => { s += P(`M${n1(X(u))} ${y0}V${y0 + h}`, 'none', mx('line', 85), 1); });
      [1, 2, 3].forEach((i) => { s += S.t(X((i - 0.5) / 3), y0 + h + 19, 'Trimestre ' + i, { a: 'middle', c: 'k m' }); });
      const ef = (f, k, on) => { const q = []; for (let i = 0; i <= 50; i++) q.push([X(i / 50), Y(f(i / 50))]); return P(cz(q), 'none', on ? c(k) : mx('muted', 40), on ? 4 : 2, on ? '' : 'stroke-dasharray:5 5'); };
      const f1 = (u) => 28 + 48 * ez((u - 0.08) / 0.95), f3 = () => 4;
      s += ef(f1, 'basic', p.tip === '1') + ef(f3, 'crit', p.tip === '3');
      s += P(`M${x0} ${n1(Y(50))}H${x0 + w}`, 'none', c('warn'), 2, 'stroke-dasharray:7 5') + H(S.t(x0 + 6, Y(50) - 7, '50 UI/dL', { c: 'b k' }));
      s += H(S.t(X(0.97), Y(79), 'tipo 1', { a: 'end', c: p.tip === '1' ? 'b k' : 'k m' }) + S.t(X(0.97), Y(9), 'tipo 3', { a: 'end', c: p.tip === '3' ? 'b k' : 'k m' }));
      if (p.tip === '2') s += H(S.t(X(0.5), Y(24), ['tipo 2: FvW', 'disfuncional'], { a: 'middle', c: 'b k', renk: 'clin' }));
      s += P(`M${x0} ${y0}V${y0 + h}H${x0 + w}`, 'none', c('muted'), 1.6) + S.t(16, y0 + h / 2, 'Nivel de FvW', { a: 'middle', c: 'k', r: -90 });
      /* damar */
      const vy = 236, vh = 148, bx = [W * 0.3, W * 0.72], tab = vy + vh;
      s += damar(8, vy, W - 16, vh, { bos: bx, k: 13 });
      s += P(`M${n1(bx[0])} ${tab + 2}` + 'q4 -6 8 0t8 0'.repeat(Math.floor((bx[1] - bx[0]) / 16)), 'none', mx('warn', 75), 4);
      s += akisEri(8, W - 16, vy + 4, vh * 0.62, t, S.dar ? 7 : 12, 1.1, 8, { o: 0.8 });
      const yer = (i) => bx[0] + 12 + ((i + 0.5) / 8) * (bx[1] - bx[0] - 24);
      let tut = 0;
      const sira = [3, 0, 6, 1, 5, 2, 7, 4];
      for (let j = 0; j < 8; j++) {
        const i = sira[j], op = cl(a.n - j), yr = cl(a.r * 8 - j);
        const x = yer(i);
        if (op > 0.05 && yr < 0.95) s += iplik(x, tab - 2, 46, a.boz > 0.5, op * (1 - yr));
        if (yr > 0.05) s += iplik(x, tab - 2, 46, false, yr);
        const iyi = Math.max(yr, a.boz > 0.5 ? 0 : op);
        if (iyi > 0.1) { tut += iyi; s += trom(x + 3, tab - 46 - (i % 2) * 12, 9, { aktif: true, o: iyi, r: i * 40 }); }
      }
      for (let i = 0; i < 5; i++) { const u = ((RM ? 0 : t * 0.09) + i / 5) % 1; s += trom(16 + u * (W - 32), vy + vh * 0.66 + Math.sin(i * 2 + u * 5) * 7, 7.5, { o: cl(Math.min(u, 1 - u) * 10) * (tut > 5 ? 0.5 : 1), r: u * 300 }); }
      if (p.g === 'des' && p.tip !== '3') [[0.17, 1], [0.84, 1]].forEach(([u], k) => { for (let i = 0; i < 3; i++) { const z = ((RM ? 0.5 : t * 0.4) + i / 3) % 1; s += E(W * u + (k ? -1 : 1) * z * 26, tab - 6 - z * 20, 3, 3, mx('clin', 80), c('clin'), 0.8, `opacity:${n1(1 - z)}`); } });
      const et = tut < 0.5 ? 'adhesión alterada' : tut > 5 ? 'adhesión intensa' : 'adhesión escasa';
      return s + H(S.t(W / 2, tab + 38, 'colágeno expuesto: ' + et, { a: 'middle', c: 'b k' }));
    },
    metin: (p) => ({
      1: { yok: 'La cantidad de FvW está parcialmente reducida. En el tercer trimestre el nivel suele superar las 50 UI/dL; en general no se necesita profilaxis.', des: 'El endotelio libera FvW íntegro; la desmopresina puede usarse para estimular la liberación de FvW.', rep: 'Como en el tercer trimestre el nivel suele ser superior a 50 UI/dL, en el tipo 1 muchas veces no hace falta.' },
      2: { yok: 'La función del FvW está alterada. El esquema muestra una adhesión plaquetaria reducida.', des: 'El aumento de la liberación no corrige el defecto funcional. El modelo no es una recomendación terapéutica.', rep: 'Llega FvW funcional desde fuera (esquemático). El libro no da una regla de reposición propia para el tipo 2; el tratamiento lo guían las pruebas hematológicas.' },
      3: { yok: 'Casi no hay FvW y suele ser necesaria la reposición.', des: 'Casi no hay FvW que pueda liberarse; la figura no cambia.', rep: 'Casi siempre se necesita reposición antes del parto: el filamento de FvW procede del exterior y las plaquetas se adhieren.' }
    })[p.tip][p.g].replace(/^/, `<b>Tipo ${p.tip}.</b> `) + K(470)
  });

  /* ---------- lomber sagital kesit (380 × 270; sırt sağda), iğne ilerlemesi u 0–1 ---------- */
  const lomber = (S, u, renk) => {
    const kem = mx('warn', 18), kc = mx('warn', 55, c('muted'));
    let s = R(84, 0, 170, 270, 0, mx('crit', 17)) + P('M196 0H238C244 60 244 200 238 270H196Z', mx('warn', 30)) + P('M238 0C244 60 244 200 238 270', 'none', mx('warn', 60, c('crit')), 5);
    s += R(84, 0, 12, 270, 0, mx('warn', 40)) + R(96, 0, 26, 270, 0, mx('warn', 45)) + R(92, 0, 22, 270, 0, mx('basic', 18)) + P('M92 0V270M114 0V270', 'none', mx('basic', 80), 2.2);
    for (let i = 0; i < 5; i++) s += P(`M${96 + i * 3.6} 0C${99 + i * 3.4} 90 ${94 + i * 3.8} 180 ${96 + i * 3.6} 270`, 'none', mx('warn', 70), 1.4);
    s += P('M123 0V270', 'none', mx('warn', 88, c('muted')), 5);
    for (let i = -1; i < 4; i++) {
      const y = 10 + i * 85;
      s += P(`M16 ${y}Q50 ${y + 5} 84 ${y}Q78 ${y + 31} 84 ${y + 62}Q50 ${y + 57} 16 ${y + 62}Q23 ${y + 31} 16 ${y}Z`, kem, kc, 1.8) + P(`M18 ${y + 64}Q50 ${y + 60} 84 ${y + 64}Q89 ${y + 73} 84 ${y + 83}Q50 ${y + 87} 18 ${y + 83}Q12 ${y + 73} 18 ${y + 64}Z`, mx('basic', 28), mx('basic', 60), 1.4) + E(51, y + 73, 18, 5, mx('basic', 14));
      for (let k = 0; k < 9; k++) s += E(26 + rs(i * 9 + k + 50) * 48, y + 12 + rs(i * 9 + k + 90) * 38, 2.6, 2, mx('warn', 34));
      s += P(`M120 ${y + 22}C140 ${y + 24} 160 ${y + 28} 182 ${y + 34}C194 ${y + 40} 192 ${y + 60} 180 ${y + 60}C160 ${y + 58} 140 ${y + 56} 124 ${y + 52}Z`, kem, kc, 1.8);
      s += P(`M140 ${y + 62}L146 ${y + 106}M158 ${y + 64}L164 ${y + 108}M174 ${y + 66}L178 ${y + 114}`, 'none', mx('warn', 45), 1.3);
    }
    const x = lp(252, 119, u), yy = lp(191, 181, u);
    s += G(x, yy, P('M0 0L5 -3.6H140V3.6H5Z', 'url(#kl33c-metal)', mx('ink', 65), 1) + [30, 52, 74, 96, 118].map((q) => P(`M${q} -3.6V3.6`, 'none', mx('ink', 60), 1)).join('') + P('M126 -15C130 -7 130 7 126 15L133 15C137 7 137 -7 133 -15Z', mx(renk, 45), c(renk), 1.2) + R(134, -8, 26, 16, 3, mx(renk, 65), c(renk), 1.3), { r: 3 });
    return `<clipPath id="kl33c-lom"><rect x="0" y="0" width="416" height="270" rx="10"/></clipPath><g clip-path="url(#kl33c-lom)">${s}</g>`;
  };

  /* ================= 5 · heparin ================= */
  const ILAC = {
    ud: { ad: 'HNF SC, dosis baja', e: 4, e2: 6, d: '5.000 U, 2–3 veces al día' }, uo: { ad: 'HNF SC, dosis intermedia', e: 12, d: '7.500 o 10.000 U, 2 veces al día (≤20.000 U/día)' }, uy: { ad: 'HNF SC, dosis alta', e: 24, d: '&gt;10.000 U por dosis o &gt;20.000 U al día' },
    dd: { ad: 'HBPM, dosis baja', e: 12, d: 'enoxaparina &lt;40 mg 1 vez al día o 30 mg 2 veces al día; dalteparina 5.000 U 1 vez al día' }, do: { ad: 'HBPM, dosis intermedia', e: 12, e2: 24, d: 'entre la dosis baja y la alta' }, dy: { ad: 'HBPM, dosis alta', e: 24, d: 'enoxaparina 1 mg/kg 2 veces al día o 1,5 mg/kg 1 vez al día; dalteparina 120 U/kg 2 veces al día o 200 U/kg 1 vez al día' }
  };
  const SONUC = { uygula: ['Probable riesgo bajo:', 'cabe valorar el bloqueo', 'ok', 1], tart: ['Sopese el riesgo de hematoma', 'frente al de la anestesia general', 'warn', 0.3], dusun: ['Valore omitir', 'el bloqueo neuroaxial', 'crit', 0], yetersiz: ['Para 12–24 h', 'datos insuficientes', 'muted', 0.3], aralik: ['intervalo de 4–6 h', 'sin umbral único', 'warn', 0] };
  const hepKarar = (p) => {
    const doldu = p.s >= ILAC[p.i].e, ev = p.t === 'e';
    if (p.i === 'ud' && p.s >= 4 && p.s <= 6) return { r: 'aralik', yol: 1 };
    if (p.i === 'ud') return doldu ? { r: 'uygula', yol: 1 } : { r: ev ? 'uygula' : 'tart', yol: 2 };
    if (p.i === 'uo') return { r: doldu ? (ev ? 'uygula' : 'tart') : (ev ? 'tart' : 'dusun'), yol: 2 };
    if (p.i === 'uy') return doldu ? { r: ev ? 'uygula' : 'dusun', yol: 2 } : { r: 'dusun', yol: 1 };
    if (p.i === 'do') return { r: 'yetersiz', yol: 1 };
    return { r: doldu ? 'uygula' : 'dusun', yol: 1 };
  };
  VIZ.kl33c_heparin = (el) => cok(el, {
    baslik: 'Decisión sobre el bloqueo neuroaxial tras la heparina', vb: [640, 424], vbDar: [360, 696], hareket: true,
    param: [{ id: 's', ad: 'Desde la última dosis', min: 0, max: 30, deger: 8, birim: 'h' }],
    sec: [{ id: 'i', ad: 'Fármaco', liste: [{ d: 'ud', ad: 'HNF baja' }, { d: 'uo', ad: 'HNF intermedia' }, { d: 'uy', ad: 'HNF alta' }, { d: 'dd', ad: 'HBPM baja' }, { d: 'do', ad: 'HBPM intermedia' }, { d: 'dy', ad: 'HBPM alta' }] },
      { id: 't', ad: 'TTPa normal o anti-Xa indetectable', liste: [{ d: 'e', ad: 'Sí' }, { d: 'h', ad: 'No' }], goster: (p) => p.i[0] === 'u' && hepKarar(p).yol === 2 }],
    hedef: (p) => ({ u: SONUC[hepKarar(p).r][3], n: 30 * Math.exp((-2.6 * p.s) / (ILAC[p.i].e2 || ILAC[p.i].e)) }),
    ciz: (S, t, p, a) => {
      const D = ILAC[p.i], kr = hepKarar(p), so = SONUC[kr.r], doldu = p.s >= D.e, W = S.w, X = (v) => 18 + (v / 30) * (W - 36);
      /* zaman çizgisi */
      let s = R(X(0), 38, X(D.e) - X(0), 26, 0, mx(p.i === 'do' ? 'muted' : 'crit', 26)) + R(X(D.e2 || D.e), 38, X(30) - X(D.e2 || D.e), 26, 0, mx(p.i === 'do' ? 'muted' : kr.r === 'uygula' ? 'ok' : 'basic', 24));
      if (D.e2) s += `<rect x="${n1(X(D.e))}" y="38" width="${n1(X(D.e2) - X(D.e))}" height="26" style="fill:url(#kl33c-gri);opacity:.75"/>`;
      s += R(X(0), 38, X(30) - X(0), 26, 4, 'none', c('muted'), 1.5);
      [0, 6, 12, 18, 24, 30].forEach((v) => { s += P(`M${n1(X(v))} 64v6`, 'none', c('muted'), 1.4) + S.t(X(v), 86, v, { a: 'middle', c: 'k m' }); });
      [D.e, D.e2].filter(Boolean).forEach((e) => { s += P(`M${n1(X(e))} 32V70`, 'none', c('ink'), 2.4); });
      s += P(`M${n1(X(p.s))} 34V66`, 'none', c('accent'), 4) + P(`M${n1(X(p.s))} 36l-8 -12h16Z`, c('accent')) + H(S.t(cl(X(p.s), 34, W - 34), 18, p.s + ' h', { a: 'middle', c: 'b k', renk: 'accent' }));
      /* damar ve ilaç */
      const kan = (w) => {
        let g = damar(0, 12, w, 70) + akisEri(0, w, 12, 70, t, 7, 1, 8);
        for (let i = 0; i < 30; i++) { const op = cl(a.n - i); if (op < 0.05) continue; const u = ((RM ? 0 : t * 0.05) + rs(i + 5)) % 1; g += G(6 + u * (w - 12), 22 + rs(i + 70) * 50, P('M-6 2L-2 -3L2 2L6 -3', 'none', c('clin'), 2.6) + E(-6, 2, 2, 2, c('clin')) + E(6, -3, 2, 2, c('clin')), { r: rs(i) * 120, o: op }); }
        return g + S.t(w / 2, 112, 'fármaco restante en sangre (esquemático)', { a: 'middle', c: 'k' });
      };
      /* karar yolu: 300 × 190 */
      const d4 = (x, sat, on) => P(`M${x} 2L${x + 72} 46L${x} 90L${x - 72} 46Z`, mx('accent', on ? 16 : 4), on ? c('accent') : mx('muted', 45), on ? 2.2 : 1.4) + S.t(x, 42, sat, { a: 'middle', c: on ? 'b k' : 'k m' });
      const iki = kr.yol === 2, ufh = p.i[0] === 'u', kk = so[2];
      const algo = () => {
        let g = d4(74, [p.i === 'do' ? '12–24 h' : D.e2 ? '&gt;4–6 h' : `≥${D.e} h`, p.i === 'do' ? '¿en rango?' : '¿ya pasó?'], true);
        const ev1 = p.i === 'do' ? (doldu && p.s <= 24) : doldu;
        if (ufh) {
          g += d4(234, ['TTPa/anti-Xa', '¿adecuado?'], iki);
          g += S.ok([[146, 46], [161, 46]], { renk: iki ? 'accent' : 'muted', w: iki ? 3 : 1.6, soluk: !iki });
          if (iki) g += H(S.t(153, 30, ev1 ? 'sí' : 'no', { a: 'middle', c: 'k' }));
        }
        const bx = iki ? 234 : 74;
        g += S.ok([[bx, 90], [bx, 124]], { renk: kk, w: 3 }) + H(S.t(bx + 9, 112, kr.r === 'aralik' ? 'en rango' : (iki ? p.t === 'e' : ev1) ? 'sí' : 'no', { c: 'k' }));
        return g + R(2, 126, 304, 54, 10, mx(kk, 16), c(kk), 2.4, p.i === 'uy' && !doldu ? 'stroke-dasharray:7 5' : '') + S.t(154, 149, [so[0], so[1]], { a: 'middle', c: 'b', lh: 20 });
      };
      const lmb = (sc) => G(0, 0, lomber(S, a.u, kk === 'muted' ? 'warn' : kk), { s: sc });
      if (S.dar) return s + G(26, 104, algo()) + G(12, 300, kan(336)) + G(10, 438, lmb(0.84)) + S.t(112, 686, 'aguja epidural, corte lumbar', { a: 'middle', c: 'k' });
      return s + G(10, 100, kan(300)) + G(8, 230, algo()) + G(324, 112, lmb(0.76)) + S.t(424, 340, 'aguja epidural, corte lumbar', { a: 'middle', c: 'k' });
    },
    metin: (p) => {
      const D = ILAC[p.i], r = hepKarar(p).r, dm = p.i[0] === 'd', doldu = p.s >= D.e;
      const ek = { uygula: 'Se cumplen las condiciones; el riesgo es probablemente bajo.', tart: 'Sopese el riesgo de hematoma epidural espinal frente a los riesgos de la anestesia general y de una vía aérea difícil, teniendo en cuenta la urgencia y las enfermedades asociadas.', dusun: dm ? 'No ha transcurrido el tiempo. Compare el riesgo de hematoma con el de la anestesia general.' : !doldu && p.i === 'uy' ? 'Antes de 24 h hay muy pocos datos para valorar el riesgo.' : 'El riesgo de hematoma epidural espinal puede estar aumentado.', yetersiz: 'Los datos publicados no bastan para recomendar un tiempo concreto en el intervalo de 12–24 h.', aralik: 'La figura no da una hora única de corte en el intervalo de 4–6 h. Si no ha transcurrido el tiempo, se busca un TTPa normal o un anti-Xa indetectable; en caso contrario, se sopesan los riesgos.' }[r];
      const esik = p.i === 'do' ? ' Para esta dosis, la figura no indica si se debe realizar el bloqueo en función del tiempo transcurrido.' : '';
      return `<b>${D.ad}, ${p.s} h tras la dosis.</b> ${D.d[0].toUpperCase() + D.d.slice(1)}. ${ek}${esik}${K(468)}`;
    }
  });

  /* ================= 6 · astım ================= */
  const AST = { h: ['Leve', 12.6, 2.3, 0.25], o: ['Moderada', 25.7, 6.8, 0.6], s: ['Grave', 51.9, 26.9, 1] };
  VIZ.kl33c_astim = (el) => cok(el, {
    baslik: 'Exacerbaciones e ingresos hospitalarios según la gravedad del asma', vb: [640, 330], vbDar: [360, 590],
    sec: [{ id: 'k', ad: 'Gravedad', liste: [{ d: 'h', ad: 'Leve' }, { d: 'o', ad: 'Moderada' }, { d: 's', ad: 'Grave' }] }],
    hedef: (p) => ({ d: AST[p.k][3], ...Object.fromEntries(Object.keys(AST).map((k) => [k, k === p.k ? 1 : 0])) }),
    ciz: (S, t, p, a) => {
      const x0 = 46, w = S.dar ? 304 : 318, y0 = 44, h = 222, Y = (v) => y0 + h - (v / 60) * h;
      let s = '';
      [0, 20, 40, 60].forEach((v) => { s += P(`M${x0} ${n1(Y(v))}H${x0 + w}`, 'none', mx('line', 85), 1) + S.t(x0 - 8, Y(v) + 5, v, { a: 'end', c: 'k m' }); });
      Object.keys(AST).forEach((k, i) => {
        const q = AST[k], gx = x0 + 12 + i * (w / 3), b = (w / 3 - 24) / 2, on = a[k];
        [[q[1], 'warn', 0], [q[2], 'clin', 1]].forEach(([v, kk, j]) => { s += P(`M${n1(gx + j * b)} ${y0 + h}V${n1(Y(v) + 4)}q0 -4 4 -4h${n1(b - 10)}q4 0 4 4V${y0 + h}Z`, mx(kk, 30 + on * 55)) + H(S.t(gx + j * b + b / 2 - 1, Y(v) - 7, vir(v), { a: 'middle', c: k === p.k ? 'b k' : 'k m' })); });
        s += S.t(gx + b, y0 + h + 20, q[0], { a: 'middle', c: k === p.k ? 'b k' : 'k' });
      });
      s += P(`M${x0} ${y0}V${y0 + h}H${x0 + w}`, 'none', c('muted'), 1.6) + R(x0, 8, 14, 14, 3, mx('warn', 80)) + S.t(x0 + 20, 20, 'exacerbación', { c: 'k' }) + R(x0 + 122, 8, 14, 14, 3, mx('clin', 80)) + S.t(x0 + 142, 20, 'ingreso hospitalario', { c: 'k' });
      s += S.t(14, y0 + h / 2, 'Porcentaje de gestantes', { a: 'middle', c: 'k', r: -90 });
      /* bronş enine kesiti */
      const d = a.d, halka = (r, gen, n, f) => { const q = []; for (let i = 0; i < 72; i++) { const z = (i / 72) * 2 * PI, rr = r + gen * Math.sin(z * n + (f || 0)); q.push([rr * Math.cos(z), rr * Math.sin(z)]); } return yumusak(q); };
      const rK = 84, kas = lp(8, 20, d), icK = rK - kas, muk = lp(13, 27, d), rL = icK - muk;
      let g = P(halka(116, 2, 5), mx('warn', 14), mx('warn', 45), 1.6);
      [[-70, 40], [60, 160], [185, 265]].forEach(([b, e]) => { const A = (z, r) => `${n1(r * Math.cos((z * PI) / 180))} ${n1(r * Math.sin((z * PI) / 180))}`; g += P(`M${A(b, 108)}A108 108 0 ${e - b > 180 ? 1 : 0} 1 ${A(e, 108)}Q${A(e + 4, 101)} ${A(e, 94)}A94 94 0 ${e - b > 180 ? 1 : 0} 0 ${A(b, 94)}Q${A(b - 4, 101)} ${A(b, 108)}Z`, mx('basic', 38), mx('basic', 75), 1.6); });
      g += P(halka(rK, 1.5, 9), mx('crit', 58), mx('crit', 82), 1.8);
      for (let i = 0; i < 26; i++) { const z = (i / 26) * 2 * PI, r = rK - kas / 2; g += G(r * Math.cos(z), r * Math.sin(z), E(0, 0, 8.5, 1.8 + kas * 0.08, mx('crit', 78), 'none', 1), { r: (z * 180) / PI + 90 }); }
      g += P(halka(icK, 2, 10), mx('crit', 22 + d * 16), mx('crit', 55), 1.2) + P(halka(rL + 7, 3 + d * 3, 11), mx('clin', 32), mx('clin', 62), 1.3) + P(halka(rL, 3 + d * 3, 11), 'var(--paper)', mx('clin', 62), 1.3);
      for (let i = 0; i < 44; i++) { const z = (i / 44) * 2 * PI, r = rL + 4 + (3 + d * 3) * Math.sin(z * 11); g += E(r * Math.cos(z), r * Math.sin(z), 1.5, 1.5, mx('clin', 92)); }
      if (d > 0.3) { const r = rL - 6, m = (d - 0.3) / 0.7; g += P(yumusak([[-r, 0], [-r * 0.7, r * 0.7], [0, r], [r * 0.7, r * 0.72], [r, r * 0.1], [r * 0.4, r * lp(0.7, -0.05, m)], [-r * 0.1, r * lp(0.8, 0.25, m)], [-r * 0.5, r * lp(0.6, -0.2, m)]]), mx('warn', 48), mx('warn', 72), 1.2); }
      const gx = S.dar ? 122 : 494, gy = S.dar ? 450 : 142;
      const L = (x1, y1, x2, y2, ad, al) => P(`M${n1(x1)} ${n1(y1)}L${x2} ${y2}`, 'none', c('ink'), 1.1) + E(x1, y1, 2.2, 2.2, c('ink')) + H(S.t(x2 + (al ? 0 : 5), y2 + (al ? 17 : 5), ad, { c: 'k', a: al }));
      g += S.dar ? L(50, -(rK - kas / 2) * 0.82, 128, -70, 'músculo liso') + L(icK - muk * 0.5, 4, 128, 4, 'mucosa') + L(6, rL * (d > 0.3 ? 0.75 : 0.3), 128, 78, d > 0.3 ? 'moco' : 'luz') : L(-(rK - kas / 2) * 0.6, (rK - kas / 2) * 0.8, -84, 132, 'músculo liso', 'middle') + L(0, icK - muk * 0.5, 0, 132, 'mucosa', 'middle') + L(rL * 0.3, rL * (d > 0.3 ? 0.65 : 0.3), 84, 132, d > 0.3 ? 'moco' : 'luz', 'middle');
      return s + G(gx, gy, g);
    },
    metin: (p) => { const q = AST[p.k]; return `<b>Asma ${q[0]}.</b> En el estudio, la tasa de exacerbaciones fue del ${vir(q[1])}% y la de ingresos hospitalarios del ${vir(q[2])}%. Mantenga los broncodilatadores y los antiinflamatorios. El corte del bronquio es esquemático.${K(471)}`; }
  });

  /* ---------- kalp: hacme göre değişen sol ventrikül, ince sağ ventrikül, atriyumlar, aort ----------
     (0,0) = sol ventrikül tabanının ortası; apeks aşağıda; görüntünün solu = hastanın sağı */
  const LB = 34;
  const ic = (a0, L, v) => { const m = ez(v / 0.38); return (LB * (1 - m) + a0 * m) * Math.sqrt(Math.max(0, 1 - Math.pow(v, 2.1))); };
  const hac = (a0, L, w = 0) => { let t = 0; for (let i = 0; i < 20; i++) { const v = (i + 0.5) / 20, r = ic(a0, L, v) + w; t += r * r; } return (t * L) / 20 + (w ? w * w * w * 0.7 : 0); };
  const bul = (f, a, b) => { for (let i = 0; i < 18; i++) { const m = (a + b) / 2; if (f(m) > 0) b = m; else a = m; } return (a + b) / 2; };
  const lvGeo = (A, L, w, bos) => {
    /* bos: atılan oran 0..EF → küçülmüş iç sınır; kas hacmi korunur, duvar kalınlaşır */
    const V = hac(A, L), M = hac(A, L, w) - V;
    const k = bos < 0.005 ? 1 : bul((q) => hac(A * q, L * (0.6 + 0.4 * q)) - V * (1 - bos), 0.2, 1);
    const a1 = A * k, L1 = L * (0.6 + 0.4 * k);
    return { a: a1, L: L1, w: bul((q) => hac(a1, L1, q) - hac(a1, L1) - M, 4, 40) };
  };
  const kalp = (o) => {
    const g = lvGeo(o.A || 38, o.L || 104, o.w || 15, o.bos), N = 18, sol = [], sag = [], dis = [], dsag = [];
    for (let i = 0; i <= N; i++) { const v = i / N, y = v * g.L, r = ic(g.a, g.L, v); sol.push([-r, y]); sag.push([r, y]); }
    for (let i = 0; i <= N; i++) { const v = i / N, r = (ic(g.a, g.L, Math.min(v, 1)) + g.w) * (v > 0.94 ? 1 : 1), y = v * (g.L + g.w), e = Math.sqrt(Math.max(0, 1 - Math.pow(v, 7))); dis.push([-Math.max(0, r * e), y]); dsag.push([Math.max(0, r * e), y]); }
    const kap = (a, b) => cz(a.concat(b.slice().reverse())) + 'Z', sis = cl(o.sis), xs = -(LB + 12), rvw = 52 * (1 - 0.22 * sis) * (o.rv || 1), Ya = g.L * 0.86;
    let s = '';
    /* inen aort, arkada */
    const inen = `M46 -88C58 -66 62 -20 60 30C59 70 52 110 50 ${n1(g.L + 44)}`;
    s += P(inen, 'none', mx('crit', 76), 22) + P(inen, 'none', mx('crit', 34), 16);
    /* sağ atriyum, vena kava */
    s += P('M-104 -98V-52M-104 48', 'none', mx('basic', 75), 26) + P('M-104 -100V-50', 'none', mx('basic', 45), 20);
    s += P('M-52 -2C-44 -18 -44 -44 -50 -56C-38 -60 -38 -76 -52 -74C-66 -78 -100 -78 -112 -58C-122 -36 -116 -10 -102 -2Z', mx('basic', 38), mx('crit', 58), 5);
    /* sağ ventrikül */
    s += P(`M-38 0H${n1(xs - rvw)}C${n1(xs - rvw - 10)} 42 ${n1(xs - 14)} ${n1(Ya * 0.85)} -12 ${n1(Ya + g.w)}L-20 20L-38 0Z`, mx('basic', 40), mx('crit', 62), 6);
    /* sol atriyum + pulmoner venler */
    s += P('M50 -46H82M48 -22H80', 'none', mx('crit', 70), 17) + P('M46 -46H84M44 -22H82', 'none', mx('crit', 42), 11);
    s += G(0, 0, P('M-12 -2C-20 -22 -18 -58 2 -68C22 -74 44 -70 54 -56C64 -38 58 -14 40 -2Z', mx('crit', 40), mx('crit', 62), 5), { s: o.la || 1 });
    s += P(`M${n1(xs - rvw + 12)} 34l16 10M${n1(xs - rvw + 20)} 58l15 8`, 'none', mx('crit', 55), 4);
    /* sol ventrikül kası ve boşluğu */
    s += P(kap(dis, dsag), 'url(#kl33c-kas)', mx('crit', 82), 2) + P(kap(sol, sag), mx('crit', 34), mx('crit', 72), 1.6);
    /* papiller kas */
    s += P(`M${n1(g.a * 0.75)} ${n1(g.L * 0.66)}C${n1(g.a * 0.55)} ${n1(g.L * 0.56)} ${n1(g.a * 0.5)} ${n1(g.L * 0.5)} ${n1(g.a * 0.42)} ${n1(g.L * 0.46)}`, 'none', mx('crit', 70), 8);
    /* aort */
    const ao = 'M-22 6C-25 -30 -28 -62 -22 -86C-14 -116 34 -118 46 -84';
    s += P('M-12 -100L-18 -126M10 -106V-132M30 -102L37 -126', 'none', mx('crit', 80), 11) + P('M-12 -100L-18 -127M10 -106V-133M30 -102L37 -127', 'none', mx('crit', 44), 6.5);
    s += P(ao, 'none', mx('crit', 80), 25) + P(ao, 'none', mx('crit', 44), 19);
    /* taban halkası */
    s += P(`M-100 0H-56M${LB} 0H${LB + 12}M-6 0H-10M-${LB} 0H-46`, 'none', mx('warn', 60, c('crit')), 6);
    /* kapaklar: mitral −6..34, aort −34..−10, triküspit −98..−56 */
    const dk = o.kapak === 'dar', yt = o.kapak === 'yet', kc = dk || yt ? c('accent') : mx('ink', 75), kw = dk ? 5.5 : 3, ac = 1 - sis;
    const acik = dk ? 3.5 : lp(yt ? 3.5 : 0, 13, ac), yy = lp(7, 24, ac);
    s += P(`M-6 0Q${n1(14 - acik - 3)} ${n1(yy * 0.4)} ${n1(14 - acik)} ${n1(yy)}M34 0Q${n1(14 + acik + 3)} ${n1(yy * 0.4)} ${n1(14 + acik)} ${n1(yy)}`, 'none', kc, kw);
    s += P(`M-98 0Q-92 ${n1(yy * 0.4)} ${n1(-77 - 12 * ac)} ${n1(yy)}M-56 0Q-62 ${n1(yy * 0.4)} ${n1(-77 + 12 * ac)} ${n1(yy)}`, 'none', mx('ink', 75), 2.6);
    s += P(`M-34 -2Q-30 ${n1(lp(-4, -14, sis))} ${n1(lp(-22, -31, sis))} ${n1(lp(-4, -17, sis))}M-10 -2Q-14 ${n1(lp(-4, -14, sis))} ${n1(lp(-22, -13, sis))} ${n1(lp(-4, -17, sis))}`, 'none', mx('ink', 75), 2.4);
    /* akım */
    const ok = (d, uc, w, k) => P(d, 'none', 'var(--paper)', w + 3) + P(d, 'none', c(k), w) + P(uc, c(k), 'var(--paper)', 0.8);
    if (ac > 0.6) s += dk ? ok('M14 -26V34', 'M14 48l-5 -13h10Z', 3, 'ink') : ok('M14 -22V30', 'M14 47l-9 -15h18Z', 7, 'ink');
    if (sis > 0.5) s += ok(`M-16 40C-20 20 -22 0 -24 -40`, 'M-24 -56l-9 15h18Z', cl((o.ef || 0.6) * 12, 2.5, 7), 'ink') + (yt ? ok('M14 20V-26', 'M14 -44l-8 15h16Z', 5, 'accent') : '');
    return s;
  };
  /* tek atım: f 0–1 → kasılma payı */
  const atim = (f) => { f -= Math.floor(f); return f < 0.3 ? ez(f / 0.3) : f < 0.42 ? 1 : f < 0.66 ? 1 - ez((f - 0.42) / 0.24) : 0; };

  /* ================= 7 · doğum ağrısı, epidural, α-agonist ================= */
  const T7 = 7, kasil = (t) => Math.pow(0.5 - 0.5 * Math.cos((2 * PI * t) / T7), 3), INT7 = 0.3125 * T7;
  const kasilInt = (t) => { const n = Math.floor(t / T7), r = t - n * T7; let s = 0; for (let i = 0; i < 24; i++) s += kasil(((i + 0.5) / 24) * r); return n * INT7 + (s * r) / 24; };
  VIZ.kl33c_kalp = (el) => cok(el, {
    baslik: 'Frecuencia cardiaca y poscarga durante la contracción: efecto de la epidural y del agonista alfa', vb: [640, 420], vbDar: [360, 736], hareket: true,
    sec: [{ id: 'e', ad: 'Epidural', liste: [{ d: 'yok', ad: 'No' }, { d: 'var', ad: 'Sí' }] }, { id: 'al', ad: 'agonista α', liste: [{ d: 'yok', ad: 'No' }, { d: 'var', ad: 'Titulado' }] }, { id: 'k', ad: 'Válvula (ejemplo: mitral)', liste: [{ d: 'nor', ad: 'Normal' }, { d: 'yet', ad: 'Insuficiente' }, { d: 'dar', ad: 'Estenótica' }] }],
    hedef: (p) => { const e = p.e === 'var', al = p.al === 'var'; return { hb: e ? (al ? 0.3 : 0.46) : al ? 0.26 : 0.32, hs: e ? 0.06 : 0.5, ab: e ? (al ? 0.52 : 0.26) : al ? 0.74 : 0.56, as: e ? 0.03 : 0.16, kat: e ? 0.12 : 1 }; },
    ciz: (S, t, p, a) => {
      const tt = RM ? T7 * 2.5 : t + T7, hz = (q) => a.hb + a.hs * kasil(q), ay = (q) => a.ab + a.as * kasil(q), k = kasil(tt);
      const faz = tt * (0.45 + a.hb * 0.9) + a.hs * 1.5 * kasilInt(tt), sis = RM ? (p.k === 'yet' ? 1 : 0) : atim(faz);
      const kl = G(146, 148, kalp({ bos: 0.6 * sis, sis, kapak: p.k }), { s: 1.06 });
      /* katekolamin */
      let kat = '';
      for (let i = 0; i < 16; i++) { const op = cl(a.kat * (0.15 + k) * 18 - i); if (op < 0.05) continue; const u = ((RM ? 0.4 : t * 0.16) + rs(i)) % 1; kat += G(10 + rs(i + 20) * 250, 20 + u * 210, P('M0 -5L4.5 -2.5V2.5L0 5L-4.5 2.5V-2.5Z', mx('warn', 75), mx('warn', 80, 'black'), 1) + P('M4.5 2.5L9 5', 'none', mx('warn', 80, 'black'), 1.6), { o: op * cl(Math.min(u, 1 - u) * 8) }); }
      /* arteriyol */
      const cap = lp(58, 16, cl(ay(tt))), dm = (w) => damar(0, 44 - cap / 2, w, cap, { k: lp(8, 17, cl(ay(tt))), b: 36 }) + akisEri(0, w, 44 - cap / 2, cap, t, 8, 1.3, Math.min(7, cap / 3.2)) + S.t(w / 2, 104, 'arteriola sistémica', { a: 'middle', c: 'k' });
      /* izler */
      const iz = (w, ad0 = 122, h = 88) => [['Contracción uterina', (q) => kasil(q), 'muted'], ['FC', hz, 'crit'], ['Poscarga', ay, 'clin']].map(([ad, f, kk], i) => {
        const y = i * ad0, q = []; for (let j = 0; j <= 90; j++) { const u = j / 90; q.push([44 + u * (w - 56), y + 22 + h - cl(f(tt - (1 - u) * 13), 0, 1.02) * (h - 6)]); }
        return R(44, y + 22, w - 48, h, 4, mx(kk, 6), mx('line', 90), 1) + S.t(44, y + 15, ad, { c: 'b k' }) + S.t(38, y + 36, 'alta', { a: 'end', c: 'k m' }) + S.t(38, y + 20 + h, 'baja', { a: 'end', c: 'k m' }) + P(cz(q), 'none', c(kk), 3) + E(q[90][0], q[90][1], 5, 5, c(kk), 'var(--paper)', 1.6);
      }).join('');
      if (S.dar) return G(44, 0, kl + kat) + G(12, 292 - 10, dm(336)) + G(0, 404, iz(356, 112, 78));
      return kl + kat + G(8, 300, dm(268)) + G(292, 16, iz(344));
    },
    metin: (p) => {
      const e = p.e === 'var', al = p.al === 'var';
      const a = e ? (al ? '<b>Epidural + agonista α titulado.</b> Se suprime la taquicardia causada por el dolor, la arteriola vuelve a contraerse, la poscarga se recupera y la taquicardia cede.' : '<b>Epidural.</b> Disminuye la liberación de catecolaminas; remiten el aumento del gasto cardiaco y la taquicardia causados por el dolor. A cambio, disminuye la poscarga y la frecuencia cardiaca puede subir algo de forma refleja.') : al ? '<b>Solo agonista α.</b> La taquicardia causada por el dolor puede persistir. Este fármaco se titula con cuidado para compensar la caída de la poscarga provocada por la epidural.' : '<b>Sin epidural.</b> Con el dolor del parto aumentan la liberación de catecolaminas, la frecuencia cardiaca y el gasto cardiaco.';
      const k = { nor: '', yet: ' En la válvula insuficiente la sangre refluye en la sístole (flecha resaltada). Esta lesión suele tolerarse mejor que la estenosis.', dar: ' En la válvula estenótica la sangre pasa por una abertura estrecha; la estenosis mitral moderada–grave eleva el riesgo.' }[p.k];
      return a + k + K(470);
    }
  });

  /* ================= 8 · PPKMP: EF, şok, VA-ECMO ================= */
  VIZ.kl33c_ppkmp = (el) => cok(el, {
    baslik: 'El corazón y el soporte con ECMO VA según la fracción de eyección', vb: [640, 424], vbDar: [360, 720], hareket: true,
    param: [{ id: 'ef', ad: 'Fracción de eyección', min: 15, max: 65, deger: 30, birim: '%' }],
    sec: [{ id: 'risk', ad: 'Clase mOMS previamente determinada', liste: [{ d: 'bil', ad: 'Desconocida' }, { d: 'III', ad: 'III' }, { d: 'IV', ad: 'IV' }] }, { id: 'dogum', ad: 'Parto', liste: [{ d: 'vaj', ad: 'Vaginal' }, { d: 'sez', ad: 'Cesárea' }] }, { id: 'd', ad: 'Estado', liste: [{ d: 'st', ad: 'Estable' }, { d: 'sok', ad: 'Shock cardiogénico' }, { d: 'ecmo', ad: 'Shock + ECMO VA' }] }],
    hedef: (p) => ({ ef: p.ef, per: p.d === 'sok' ? 0.12 : 1, ec: p.d === 'ecmo' ? 1 : 0 }),
    ciz: (S, t, p, a) => {
      const ef = a.ef / 100, gen = 1 - cl((ef - 0.15) / 0.4), sis = RM ? 1 : atim(t * 0.95);
      const kl = kalp({ A: lp(38, 50, gen), L: lp(104, 116, gen), w: lp(15, 13, gen), bos: ef * sis, sis, ef, la: lp(1, 1.1, gen), rv: 1 });
      /* dolaşım: 330 × 290 */
      const boru = (d, k, w = 11) => P(d, 'none', mx(k, 85), w + 3) + P(d, 'none', mx(k, 38), w);
      const art = [[0, 130], [316, 130]], ven = [[316, 272], [0, 272]];
      let g = '';
      [[58, beyin], [164, bobrek], [270, bagirsak]].forEach(([x, f], i) => {
        const o = { f: mx('crit', lp(5, 42, a.per), mx('muted', 35)), s: mx('crit', lp(10, 75, a.per), c('muted')), w: 1.6 };
        g += boru(`M${x - 10} 94V272`, 'basic', 6) + boru(`M${x + 34} 130V${88}`, 'crit', 6) + G(x, 52, f(o), { s: 0.92 });
        g += S.akis([[x - 10, 96], [x - 10, 268]], t, { n: 5, hiz: 0.04 + a.per * 0.22, r: 2.6, renk: 'basic' });
        g += S.akis([[x + 34, 130], [x + 34, 88]], t, { n: 2, hiz: 0.2 + a.per * 0.8, r: 2.8, renk: 'crit' });
      });
      g += boru('M0 130H316', 'crit') + boru('M0 272H316', 'basic');
      g += S.akis(art, t, { n: 9, hiz: p.d === 'st' ? 0.14 + ef * 0.25 : 0.05 + a.ec * 0.18, r: 3.6, renk: 'crit' }) + S.akis(ven, t, { n: 9, hiz: p.d === 'st' ? 0.14 + ef * 0.25 : 0.05 + a.ec * 0.18, r: 3.6, renk: 'basic' });
      g += H(S.t(4, 157, 'arteria', { c: 'k' }) + S.t(4, 259, 'vena', { c: 'k' }));
      if (a.ec > 0.02) {
        const q1 = [[70, 272], [70, 210], [104, 210]], q2 = [[140, 210], [202, 210]], q3 = [[248, 210], [290, 210], [290, 130]];
        g += `<g style="opacity:${n1(a.ec * 10) / 10}">` + boru(S.d(q1), 'basic', 9) + boru(S.d(q2), 'basic', 9) + boru(S.d(q3), 'crit', 9) +
          E(122, 210, 27, 27, mx('muted', 22), c('muted'), 2) + G(122, 210, [0, 1, 2, 3, 4, 5].map((i) => G(0, 0, P('M0 -4C8 -8 10 -14 6 -21', 'none', mx('basic', 80), 3), { r: i * 60 })).join('') + E(0, 0, 5, 5, c('basic')), { r: RM ? 0 : (t * 260) % 360 }) +
          R(200, 176, 50, 68, 6, mx('crit', 14), c('muted'), 2) + [...Array(7)].map((_, i) => P(`M${206 + i * 6.3} 182V238`, 'none', mx(i < 3 ? 'basic' : 'crit', 65), 3)).join('') +
          S.akis(q1, t, { n: 3, hiz: 0.7, r: 3.4, renk: 'basic' }) + S.akis(q2, t, { n: 2, hiz: 1, r: 3.4, renk: 'basic' }) + S.akis(q3, t, { n: 3, hiz: 0.7, r: 3.4, renk: 'crit' }) +
          H(S.t(122, 175, 'bomba', { a: 'middle', c: 'b k' }) + S.t(225, 168, 'oxigenador', { a: 'middle', c: 'b k' })) + '</g>';
      }
      /* EF şeridi */
      const W = S.dar ? 340 : 620, X = (v) => ((v - 15) / 50) * W;
      let e = R(0, 24, X(40.5), 26, 4, mx('crit', 38)) + R(X(40.5), 24, X(49.5) - X(40.5), 26, 0, mx('warn', 48)) + R(X(49.5), 24, W - X(49.5), 26, 4, mx('ok', 38));
      e += S.t(X(40.5) / 2, 42, 'FE baja', { a: 'middle', c: 'b k' }) + S.t((X(40.5) + X(49.5)) / 2, 42, '41–49', { a: 'middle', c: 'b k' }) + S.t((X(49.5) + W) / 2, 42, S.dar ? 'conservada' : 'FE conservada', { a: 'middle', c: 'b k' });
      e += P(`M0 58H${n1(X(30))}M${n1(X(30))} 52V64M0 52V64`, 'none', c('crit'), 2) + S.t(0, 80, '&lt;30%: aumenta el riesgo en cirugía no cardiaca (OR 4,88)', { c: 'k' });
      e += P(`M${n1(X(a.ef))} 23l-8 -14h16Z`, c('accent'), c('accent'), 3);
      e += P(`M${n1(X(30))} 50v9`, 'none', c('crit'), 2);
      if (S.dar) return G(164, 146, kl, { s: 1.02 }) + G(16, 304, g) + G(10, 622, e);
      return G(152, 150, kl, { s: 1.1 }) + P('M222 112C256 104 276 138 312 138', 'none', mx('crit', 35), 2, 'stroke-dasharray:5 5') + G(312, 8, g) + G(10, 328, e);
    },
    metin: (p) => {
      const sn = p.ef <= 40 ? '<b>FE baja:</b> la función del ventrículo izquierdo está claramente alterada; la cavidad se reduce poco en la sístole.' : p.ef < 50 ? '<b>FE 41–49%:</b> intervalo de «FE conservada en el límite inferior» de Miller.' : '<b>FE conservada:</b> la cavidad se reduce de forma evidente en la sístole.';
      const ek = p.ef < 30 ? ' En personas con insuficiencia cardiaca, una FE &lt;30% se asoció a mayor riesgo de complicaciones en la cirugía no cardiaca.' : '';
      const d = { st: '', sok: ` <b>Shock:</b> si persiste la hipoperfusión orgánica pese al uso de dos inotrópicos y a un soporte vasopresor considerable, se valora la ECMO VA.${K(1139)}`, ecmo: ` La <b>ECMO VA</b> toma sangre de la vena, la pasa por la bomba y el oxigenador y la devuelve a la arteria; el soporte de flujo es esquemático. Contraindicaciones absolutas: hemorragia intracraneal aguda o ictus masivo, hemorragia activa, insuficiencia aórtica grave.${K(1139)}` }[p.d];
      const risk = p.risk === 'bil' ? 'Valore la clase mOMS y la necesidad de derivación.' : p.risk === 'IV' ? 'Para la mOMS IV, revise los ejemplos de riesgo muy alto siguientes y valore la necesidad de un centro de tercer nivel.' : 'Para la mOMS III, el equipo debe determinar los recursos necesarios y la necesidad de derivación.';
      const dogum = p.dogum === 'vaj' ? 'Si procede, reduzca con analgesia epidural la taquicardia causada por el dolor y vigile la poscarga.' : 'Elija la técnica según la paciente. La cardiopatía por sí sola no excluye la anestesia regional.';
      return sn + ek + KA(979) + d + (p.d === 'st' ? ' ' + risk + ' ' + dogum + K(470) : ' En el shock, la prioridad es el soporte circulatorio.' + K(1139));
    }
  });

  /* ================= 9 · nörofibromatoz (resim) ================= */
  VIZ.kl33c_nf = (el) => SEKIL.cizim(el, {
    baslik: 'Tumor espinal, aguja epidural y hallazgos cutáneos en la neurofibromatosis',
    giris: `Toque un número o un nombre. Antes del bloqueo, conozca la localización de la lesión y los síntomas actuales.${K(471)}`,
    gorunumler: [
      { ad: 'Corte vertebral', resim: '../img/klinik/33c-nf-omurga.webp', en: 1024, boy: 1536, noktalar: [
        { x: 424, y: 613, ad: 'Tumor del nervio espinal', metin: `Puede ser vascular; no introduzca la aguja en el tumor. Los tumores pueden crecer en el embarazo por efecto de las hormonas.${K(471)}` },
        { x: 677, y: 1097, ad: 'Aguja epidural', metin: `La vía de entrada se elige una vez conocida la localización de la lesión. Es discutible si la anestesia neuroaxial está contraindicada por los tumores espinales vasculares.${K(471)}` },
        { x: 486, y: 1011, ad: 'Espacio epidural', metin: `Se ha notificado un hematoma epidural en una gestante con un tumor espinal.${K(471)}` },
        { x: 429, y: 880, ad: 'Raíces nerviosas', metin: `Valore los síntomas neurológicos actuales antes del bloqueo.${K(471)}` }] },
      { ad: 'Piel', resim: '../img/klinik/33c-nf-deri.webp', en: 1024, boy: 1536, noktalar: [
        { x: 213, y: 423, ad: 'Mancha café con leche', metin: `Mancha plana de color marrón claro; es uno de los hallazgos cutáneos de la enfermedad.${K(471)}` },
        { x: 701, y: 849, ad: 'Neurofibroma cutáneo', metin: `Nódulo cutáneo blando. Los tumores pueden crecer en el embarazo.${K(471)}` },
        { x: 511, y: 1210, ad: 'Línea media lumbar baja', metin: `Posible zona de entrada. El aspecto de la piel no basta: hay que conocer la localización de la lesión espinal.${K(471)}` }] }]
  });

  /* ================= 10 · eksternal sefalik versiyon ================= */
  const uzuv = (d, w) => P(d, 'none', mx('crit', 55, c('muted')), w + 2.4) + P(d, 'none', `color-mix(in srgb, ${mx('crit', 50, c('warn'))} 34%, white)`, w);
  /* yüzü çizilmeyen fetüs silueti; baş yukarıda, karnı sağda */
  const fetus = () => {
    const k = mx('crit', 55, c('muted'));
    return uzuv('M-2 -14C14 -8 22 2 10 14', 11) + P('M-16 -34C-40 -18 -46 22 -30 46C-18 64 8 66 20 50C28 38 22 18 18 4C16 -14 12 -26 4 -34C-2 -38 -10 -38 -16 -34Z', 'url(#kl33c-fet)', k, 1.6) +
      P('M-29 -10C-34 8 -32 26 -24 40', 'none', mx('crit', 40, c('muted')), 1.2, 'opacity:.6;stroke-dasharray:3 4') +
      P('M-26 -60C-24 -84 8 -88 22 -70C30 -58 28 -42 16 -35C4 -28 -14 -30 -22 -40C-27 -46 -27 -54 -26 -60Z', 'url(#kl33c-fet)', k, 1.6) + P('M-6 -56C-11 -62 -17 -56 -14 -50C-12 -46 -8 -47 -8 -50', 'none', k, 1.4) +
      uzuv('M0 48C20 54 34 38 38 20', 17) + uzuv('M38 20C42 36 36 52 24 62', 11) + uzuv('M24 62L38 66', 8) + uzuv('M-12 -16C0 2 10 6 24 -8', 11) + E(26, -11, 6, 5, `color-mix(in srgb, ${mx('crit', 50, c('warn'))} 34%, white)`, k, 1.2);
  };
  VIZ.kl33c_ecv = (el) => cok(el, {
    baslik: 'Girar de podálica a cefálica mediante presión abdominal', vb: [640, 430], vbDar: [360, 600],
    param: [{ id: 'd', ad: 'Intento de giro', min: 0, max: 100, deger: 30, birim: '%' }],
    sec: [{ id: 'k', ad: 'Pared abdominal', liste: [{ d: 'ger', ad: 'Tensa' }, { d: 'gev', ad: 'Relajada con anestesia neuroaxial' }] }],
    hedef: (p) => ({ u: p.d / 100, g: p.k === 'gev' ? 1 : 0 }),
    ciz: (S, t, p, a) => {
      const acik = a.u * 180, bas = lp(5, 20, a.g) * (a.u > 0.01 && a.u < 0.995 ? 1 : 0.15), kas = lp(19, 9, a.g);
      /* üst sol ve alt sağ basınç: duvar içe çöker */
      const R0 = 168, kontur = (r, ic) => { const q = []; for (let i = 0; i < 60; i++) { const z = (i / 60) * 2 * PI, x = Math.cos(z), y = Math.sin(z); const fark = (b) => { let d = Math.abs(z - b); d = Math.min(d, 2 * PI - d); return Math.exp(-(d * d) / 0.05); }; const cok = bas * (fark(PI * 1.2) + fark(PI * 0.12)); q.push([x * (r - cok), y * (r * (y > 0 ? 1.02 : 1) - cok)]); } return egri(q); };
      let s = P(kontur(R0), mx('warn', 24), mx('warn', 60, c('crit')), 3) + P(kontur(R0 - 15), mx('crit', lp(72, 42, a.g)), mx('crit', 80), 1.6);
      for (let i = 0; i < 44; i++) { const z = (i / 44) * 2 * PI; s += P(`M${n1(Math.cos(z) * (R0 - 19 - bas * 0.2))} ${n1(Math.sin(z) * (R0 - 19 - bas * 0.2))}L${n1(Math.cos(z + 0.1) * (R0 - 13 - kas))} ${n1(Math.sin(z + 0.1) * (R0 - 13 - kas))}`, 'none', mx('crit', 90), 1, 'opacity:.45'); }
      s += P(kontur(R0 - 15 - kas), mx('crit', 10), mx('crit', 45), 1.4);
      /* leğen kemiği */
      [-1, 1].forEach((y) => { s += P(`M${y * 128} 34C${y * 138} 62 ${y * 124} 96 ${y * 100} 116C${y * 86} 128 ${y * 66} 138 ${y * 58} 132C${y * 60} 116 ${y * 76} 106 ${y * 84} 88C${y * 94} 66 ${y * 104} 44 ${y * 128} 34Z`, mx('warn', 20), mx('warn', 55, c('muted')), 2); });
      /* uterus */
      const ut = (r) => { const q = []; for (let i = 0; i < 48; i++) { const z = (i / 48) * 2 * PI, x = Math.cos(z), y = Math.sin(z); const fark = (b) => { let d = Math.abs(z - b); d = Math.min(d, 2 * PI - d); return Math.exp(-(d * d) / 0.06); }; const ck = bas * 0.85 * (fark(PI * 1.2) + fark(PI * 0.12)); q.push([x * (r - ck) * (y > 0.5 ? 1 - (y - 0.5) * 0.35 : 1), -8 + y * (r + 4 - ck)]); } return egri(q); };
      s += P('M-18 102C-16 116 -16 126 -20 138H20C16 126 16 116 18 102Z', mx('crit', 46), mx('crit', 70), 1.6) + P('M0 108V138', 'none', mx('crit', 80), 2) + P(ut(114), mx('crit', 50), mx('crit', 74), 2) + P(ut(102), mx('basic', 13), mx('crit', 55), 1.4);
      /* plasenta + kord */
      s += P('M-58 -88C-34 -112 34 -112 60 -86C40 -84 -36 -84 -58 -88Z', mx('crit', 72), mx('crit', 85, 'black'), 1.4) + P('M-40 -94Q-30 -86 -22 -96M-8 -98Q2 -86 12 -98M26 -96Q34 -86 44 -93', 'none', mx('crit', 88, 'black'), 1);
      const z = (acik * PI) / 180, gx = 18 * Math.cos(z) - 12 * Math.sin(z), gy = 18 * Math.sin(z) + 12 * Math.cos(z), kd = `M6 -86C${n1(62)} -58 ${n1(gx + 62)} ${n1(gy - 20)} ${n1(gx)} ${n1(gy - 4)}`;
      s += G(0, 2, fetus(), { r: acik, s: 1.06 }) + P(kd, 'none', mx('basic', 80), 7) + P(kd, 'none', mx('basic', 30), 5) + P(kd, 'none', c('crit'), 2, 'stroke-dasharray:5 5');
      /* bası okları */
      const w = lp(5, 9, a.g);
      [[PI * 1.2, 1], [PI * 0.12, 1]].forEach(([q]) => { const x = Math.cos(q), y = Math.sin(q), r = R0 - bas + 2; s += P(`M${n1(x * (r + 40))} ${n1(y * (r + 40))}L${n1(x * (r + 12))} ${n1(y * (r + 12))}`, 'none', c('accent'), w) + G(x * (r + 2), y * (r + 2), P('M0 0L-16 -10V10Z', c('accent')), { r: (q * 180) / PI + 180 }); });
      if (a.u > 0.02 && a.u < 0.98) s += P(`M${n1(94 * Math.cos(-1.1))} ${n1(94 * Math.sin(-1.1))}A94 94 0 0 1 ${n1(94 * Math.cos(-0.45))} ${n1(94 * Math.sin(-0.45))}`, 'none', c('accent'), 3, 'stroke-dasharray:6 5') + G(94 * Math.cos(-0.38), 94 * Math.sin(-0.38), P('M0 6L-7 -6H7Z', c('accent')), { r: -14 });
      const basta = a.u > 0.99, yon = a.u < 0.1 ? 'podálica' : basta ? 'cefálica' : 'girando';
      s += H(S.t(0, 196, yon, { a: 'middle', c: 'b', renk: basta ? 'ok' : 'ink' }));
      /* 100 noktalık diziler */
      const dizi = (n, yarim, k, b) => { let g = ''; for (let i = 0; i < 100; i++) { const x = (i % 10) * b, y = Math.floor(i / 10) * b; g += E(x, y, b * 0.36, b * 0.36, i < n ? c(k) : i < yarim ? mx(k, 45) : mx('muted', 22), i < yarim ? c(k) : 'none', 1); } return g; };
      if (S.dar) return G(180, 182, s, { s: 0.88 }) + G(22, 396, dizi(3, 4, 'crit', 14)) + S.t(85, 554, ['de 100 fetos a término,', '3–4 de nalgas'], { a: 'middle', c: 'k' }) + G(212, 396, dizi(60, 60, 'ok', 14)) + S.t(275, 554, ['De 100 versiones,', 'unas 60 tienen éxito'], { a: 'middle', c: 'k' });
      return G(216, 190, s) + G(474, 22, dizi(3, 4, 'crit', 14)) + S.t(537, 180, 'A término, 3–4 de 100 de nalgas', { a: 'middle', c: 'k' }) + G(474, 222, dizi(60, 60, 'ok', 14)) + S.t(537, 380, '≈60% de las versiones tienen éxito', { a: 'middle', c: 'k' });
    },
    metin: (p) => (p.k === 'ger' ? '<b>Pared tensa.</b> El giro es posible incluso sin relajación. El control deslizante muestra el ángulo de giro.' : (p.d === 100 ? '<b>Cabeza abajo.</b> La versión está completa.' : '<b>Pared relajada.</b> La concentración anestésica relaja la pared abdominal y aumenta el éxito.')) + ` El éxito global ronda el 60%. Pueden producirse desprendimiento de placenta, bradicardia fetal, rotura de membranas y parto urgente; debe haber un anestesista disponible.${K(472)}`
  });

  /* ================= 11 · uterus inversiyonu ================= */
  const UN = { d: [[0, 40], [38, 45], [72, 70], [89, 112], [82, 158], [60, 202], [42, 242], [39, 282]], i: [[15, 282], [16, 242], [20, 206], [36, 166], [44, 124], [36, 94], [20, 80], [0, 76]] };
  const UI = { d: [[0, 252], [9, 206], [14, 152], [31, 102], [64, 92], [83, 138], [68, 208], [60, 282]], i: [[38, 282], [42, 236], [52, 190], [56, 148], [45, 128], [35, 190], [34, 282], [0, 322]] };
  const gevsekMi = (p) => p.u === 'kap' && p.g !== 'yok';
  VIZ.kl33c_inversiyon = (el) => cok(el, {
    baslik: 'Inversión uterina: relajación, reposición y nueva contracción', vb: [640, 420], vbDar: [360, 450], hareket: true,
    sec: [{ id: 'u', ad: 'Uterotónico', liste: [{ d: 'ac', ad: 'Activado' }, { d: 'kap', ad: 'Apagado' }] }, { id: 'g', ad: 'Relajante', liste: [{ d: 'yok', ad: 'No' }, { d: 'ntg', ad: 'Nitroglicerina IV' }, { d: 'vol', ad: 'Anestésico volátil' }] }, { id: 'f', ad: 'Fondo', liste: [{ d: 'inv', ad: 'Invertido' }, { d: 'reducir', ad: 'Recolocar' }] }],
    degis: (p) => { if (p.f === 'inv') p.yerinde = false; else if (gevsekMi(p)) p.yerinde = true; },
    hedef: (p) => ({ pos: p.yerinde ? 1 : p.f === 'reducir' ? 0.1 : 0, ton: p.u === 'ac' ? (p.g === 'yok' ? 1 : 0.6) : p.g === 'yok' ? 0.5 : 0.08, ac: p.u === 'ac' ? 1 : 0, it: p.f === 'reducir' && !p.yerinde ? 1 : 0 }),
    ciz: (S, t, p, a) => {
      const gv = 1 - a.ton, sik = (1 - a.pos) * a.ton * 8, pt = (A, B, dis) => A.map((q, i) => { const r = B[i]; let x = lp(r[0], q[0], a.pos), y = lp(r[1], q[1], a.pos); if (y > 225 && !(dis === 0 && i > 4)) x += (1 - a.pos) * gv * 13 - sik * (y > 262 ? 0.6 : 0.2); if (dis && a.pos > 0.5) x += (a.ton - 0.5) * 8; if (!dis && a.pos > 0.5) x *= 1 - (a.ton - 0.5) * 0.55 * (a.pos - 0.5) * 2; return [x, y]; });
      const D = pt(UN.d, UI.d, 1), I = pt(UN.i, UI.i, 0), ay = (q) => [-q[0], q[1]];
      const halka = [...D, ...I, ...I.slice(0, -1).reverse().map(ay), ...D.slice(1).reverse().map(ay)];
      let g = P('M-64 276C-60 320 -64 360 -58 392M64 276C60 320 64 360 58 392', 'none', mx('crit', 55), 13) + P('M-64 276C-60 320 -64 360 -58 392M64 276C60 320 64 360 58 392', 'none', mx('crit', 25), 8);
      g += P('M-70 106C-112 90 -140 104 -150 122M70 106C112 90 140 104 150 122', 'none', mx('crit', 58), 8, `opacity:${n1(0.7 + a.pos * 0.3)}`) + E(-146, 138, 13, 18, mx('warn', 30), mx('warn', 65), 1.6, `opacity:${n1(0.7 + a.pos * 0.3)}`) + E(146, 138, 13, 18, mx('warn', 30), mx('warn', 65), 1.6, `opacity:${n1(0.7 + a.pos * 0.3)}`);
      g += P(egri(halka), mx('crit', lp(30, 66, a.ton)), mx('crit', 84), 2.4);
      /* kas lifleri: tonusla belirginleşir */
      for (let j = 1; j < 3; j++) { const u = j / 3, L = D.map((q, i) => { const r = I[7 - i]; return [lp(q[0], r[0], u), lp(q[1], r[1], u)]; }); g += P(cz(L), 'none', mx('crit', 92), 1.4, `opacity:${n1(0.15 + a.ton * 0.65)};stroke-dasharray:9 6`) + P(cz(L.map(ay)), 'none', mx('crit', 92), 1.4, `opacity:${n1(0.15 + a.ton * 0.65)};stroke-dasharray:9 6`); }
      /* serviks halkası */
      const cx = (D[7][0] + I[0][0]) / 2, kn = a.ton > 0.4 && a.pos < 0.5;
      [-1, 1].forEach((y) => { g += E(y * cx, 278, 12, 11, kn ? mx('crit', 85) : mx('crit', 40), kn ? c('crit') : mx('crit', 70), 2); });
      if (kn) [-1, 1].forEach((y) => { g += S.ok([[y * (cx + 48), 278], [y * (cx + 18), 278]], { renk: 'crit', w: 4 }); });
      /* kanama */
      const kan = a.pos < 0.5 ? (a.it > 0.5 && a.ton > 0.4 ? 9 : 6) : a.ton > 0.8 ? 0 : 4;
      for (let i = 0; i < kan; i++) { const u = ((RM ? 0.5 : t * 0.45) + rs(i + 3)) % 1, x = -30 + rs(i + 11) * 60, y = lp(a.pos > 0.5 ? 270 : 322, 396, u); g += P(`M${n1(x)} ${n1(y - 8)}C${n1(x + 6)} ${n1(y)} ${n1(x + 5)} ${n1(y + 6)} ${n1(x)} ${n1(y + 6)}C${n1(x - 5)} ${n1(y + 6)} ${n1(x - 6)} ${n1(y)} ${n1(x)} ${n1(y - 8)}Z`, c('crit'), 'none', 1, `opacity:${n1(cl(Math.min(u, 1 - u) * 6))}`); }
      if (a.it > 0.1) g += `<g style="opacity:${n1(a.it)}">` + P('M0 392V346', 'none', c('accent'), 12) + P('M0 328L-15 350H15Z', c('accent')) + '</g>';
      /* yan panel: serum, gevşetici, tonus; 150 × 400 */
      const pn = (w) => {
        const x = w / 2, on = a.ac > 0.5;
        let q = P(`M${x} 0V10`, 'none', c('muted'), 3) + R(x - 26, 10, 52, 66, 9, mx('clin', 10), c('muted'), 1.8) + P(`M${x - 24} 34Q${x} 30 ${x + 24} 34V68q0 6 -6 6h-36q-6 0 -6 -6Z`, mx('clin', 42)) + R(x - 8, 76, 16, 24, 5, 'var(--paper)', c('muted'), 1.5) + P(`M${x} 100V124`, 'none', on ? mx('clin', 70) : mx('muted', 50), 4);
        if (on) { const u = RM ? 0.5 : (t * 1.2) % 1; q += E(x, 82 + u * 14, 2.6, 3.6, c('clin')); } else q += P(`M${x - 9} 105l18 12m0 -12l-18 12`, 'none', c('crit'), 3.4);
        q += S.t(x, 142, on ? 'uterotónico activado' : 'uterotónico apagado', { a: 'middle', c: 'b k' });
        if (p.g === 'ntg') q += G(x, 186, R(-40, -11, 58, 22, 4, 'var(--paper)', c('muted'), 1.8) + R(-22, -9, 39, 18, 2, mx('ok', 48)) + R(-24, -10, 5, 20, 1, c('ink')) + P('M-40 0H-56M-56 -11V11M-24 0H-40', 'none', c('muted'), 4) + P('M18 0H28L46 0', 'none', c('muted'), 2.4) + [-12, -3, 6].map((z) => P(`M${z} -11V-5`, 'none', c('muted'), 1.3)).join('')) + S.t(x, 220, 'nitroglicerina', { a: 'middle', c: 'b k' });
        else if (p.g === 'vol') q += G(x, 182, R(-30, -14, 60, 40, 6, mx('muted', 28), c('muted'), 1.8) + R(-22, -32, 44, 20, 8, mx('clin', 55), c('clin'), 1.6) + P('M0 -30V-20', 'none', 'var(--paper)', 3) + R(16, -8, 8, 28, 2, mx('clin', 30), c('muted'), 1.2) + R(17, 4, 6, 15, 1, c('clin')) + P('M-30 0H-46M30 0H46', 'none', c('muted'), 6)) + S.t(x, 228, 'vaporizador', { a: 'middle', c: 'b k' });
        else q += S.t(x, 190, 'sin relajante', { a: 'middle', c: 'k m' });
        q += R(x - 13, 262, 26, 108, 13, mx('muted', 14), c('muted'), 1.6) + R(x - 10, 367 - 102 * a.ton, 20, 102 * a.ton, 10, mx(a.ton > 0.4 ? 'crit' : 'ok', 65)) + S.t(x + 19, 276, 'alto', { c: 'k m' }) + S.t(x + 19, 368, 'bajo', { c: 'k m' }) + S.t(x, 392, 'tono uterino', { a: 'middle', c: 'b k' });
        return q;
      };
      const yz = a.pos > 0.9 ? 'fondo en su sitio' : p.yerinde ? 'el fondo vuelve a su sitio' : a.it > 0.5 ? 'el anillo cervical aprieta' : 'el fondo sale por el cuello uterino';
      if (S.dar) return G(112, 0, g, { s: 0.72 }) + G(226, 14, pn(130)) + H(S.t(112, 310, yz, { a: 'middle', c: 'b k' }));
      return G(210, -18, g) + G(440, 12, pn(170)) + H(S.t(210, 400, yz, { a: 'middle', c: 'b k' }));
    },
    metin: (p) => {
      if (p.yerinde) return p.u === 'ac' && p.g === 'yok' ? `<b>Final correcto.</b> El útero está en su sitio y contraído. Se explora la cavidad en busca de perforación, desgarro y restos.${K(476)}` : `<b>El útero ha vuelto a su sitio, pero está flácido.</b> Ahora suspenda el relajante y reinicie el uterotónico; explore la cavidad en busca de perforación, desgarro y restos.${K(476)}`;
      if (p.f === 'reducir') return `<b>No se puede empujar el fondo hacia dentro.</b> ${p.u === 'ac' ? 'El uterotónico sigue activado: apáguelo primero.' : 'El útero no se ha relajado: administre nitroglicerina IV o un anestésico volátil.'}${K(475)}`;
      if (gevsekMi(p)) return (p.g === 'vol' ? '<b>El anestésico volátil relaja el útero.</b> Se administra en quirófano tras la intubación de secuencia rápida.' : '<b>La nitroglicerina IV relaja el útero.</b>') + ` El anillo cervical se ha abierto; ahora empuje el fondo hacia su sitio.${K(p.g === 'vol' ? '475–476' : 475)}`;
      return `<b>${p.u === 'ac' ? 'Uterotónico activado: el útero está contraído.' : 'Uterotónico apagado.'}</b> ${p.u === 'ac' ? 'El anillo cervical comprime el fondo uterino prolapsado. El primer paso es suspender todos los uterotónicos y reanimar con líquidos.' : 'El siguiente paso es relajar el útero con nitroglicerina IV o un anestésico volátil.'}${K(475)}`;
    }
  });

  /* ================= 12 · McRoberts (resim) ================= */
  VIZ.kl33c_mcroberts = (el) => SEKIL.cizim(el, {
    baslik: 'Maniobra de McRoberts y presión suprapúbica',
    giris: `Toque un número o un nombre. Ya ha salido la cabeza y el hombro está atascado en la pelvis.${K(475)}`,
    gorunumler: [{ ad: 'Lateral', resim: '../img/klinik/33c-mcroberts.webp', en: 1024, boy: 683, noktalar: [
      { x: 354, y: 251, ad: 'Cadera flexionada', metin: `Maniobra de McRoberts: se flexionan las piernas y los muslos se presionan contra el abdomen.${K(475)}` },
      { x: 592, y: 352, ad: 'Presión suprapúbica', metin: `Se aplica justo por encima del hueso del pubis y se añade a la maniobra.${K(475)}` },
      { x: 690, y: 398, ad: 'Sínfisis del pubis', metin: 'Muestra en la imagen la localización de la estructura (esquemático).' },
      { x: 616, y: 420, ad: 'Hombro anterior', metin: 'Muestra en la imagen la localización de la estructura (esquemático).' },
      { x: 330, y: 620, ad: 'Curvatura lumbar aplanada', metin: 'Muestra en la imagen la localización de la estructura (esquemático).' }] }]
  });

  /* ================= 13 · ETCO₂ ve duruş ================= */
  VIZ.kl33c_etco2 = (el) => cok(el, {
    baslik: 'Efecto del ETCO₂ y de la posición materna sobre el flujo placentario', vb: [640, 528], vbDar: [360, 620], hareket: true,
    param: [{ id: 'c', ad: 'ETCO₂', min: 20, max: 40, deger: 30, birim: 'mm Hg' }],
    sec: [{ id: 'd', ad: 'Posición tras la semana 20', liste: [{ d: 'duz', ad: 'Supino plano' }, { d: 'sol', ad: 'Útero a la izquierda' }], deger: 'sol' }],
    hedef: (p) => ({ c: p.c < 28 ? 1 - ((28 - p.c) / 8) * 0.55 : 1, s: p.d === 'sol' ? 1 : 0 }),
    ciz: (S, t, p, a) => {
      const akim = a.c * lp(0.5, 1, a.s), W = S.w;
      /* uterin arter → plasenta */
      const ust = (w) => {
        const aw = w - 170, cap = 12 + 40 * a.c, y = 78 - cap / 2;
        let g = P(`M${aw - 14} 4C${aw + 40} -8 ${aw + 120} 2 ${aw + 150} 30C${aw + 172} 60 ${aw + 172} 106 ${aw + 148} 132C${aw + 110} 156 ${aw + 40} 160 ${aw - 14} 150C${aw + 6} 110 ${aw + 6} 46 ${aw - 14} 4Z`, mx('crit', 22), mx('crit', 62), 2);
        g += damar(0, y, aw + 6, cap, { k: lp(17, 9, a.c), b: 34 });
        /* intervillöz boşluk, villuslar, kord */
        g += P(`M${aw + 6} 22C${aw + 60} 12 ${aw + 110} 18 ${aw + 128} 42C${aw + 142} 66 ${aw + 142} 98 ${aw + 128} 118C${aw + 100} 142 ${aw + 50} 144 ${aw + 6} 134C${aw + 16} 100 ${aw + 16} 56 ${aw + 6} 22Z`, mx('crit', lp(10, 48, akim)), mx('crit', 60), 1.4);
        [38, 66, 94, 120].forEach((vy, i) => { const d = `M${aw + 134} ${vy}C${aw + 110} ${vy - 4} ${aw + 96} ${vy + 4} ${aw + 66 - (i % 2) * 14} ${vy}M${aw + 104} ${vy}L${aw + 92} ${vy - 11}M${aw + 90} ${vy + 1}L${aw + 78} ${vy + 11}M${aw + 78} ${vy}L${aw + 64} ${vy - 10}`; g += P(d, 'none', mx('crit', 72), 9) + P(d, 'none', mx('basic', 40), 6) + P(d, 'none', mx('crit', 80), 1.4); });
        const kd = `M${aw + 150} 78C${aw + 160} 70 ${aw + 164} 88 ${aw + 176} 78`;
        g += P(kd, 'none', mx('basic', 80), 13) + P(kd, 'none', mx('basic', 35), 10) + P(kd, 'none', c('crit'), 2.4, 'stroke-dasharray:5 4');
        g += akisEri(0, aw + 34, y, cap, t, Math.round(5 + 9 * akim), 0.5 + akim * 1.6, Math.min(8, cap / 2.8));
        return g + H(S.t(4, 142, 'arteria uterina', { c: 'b k' }) + S.t(aw + 70, 178, 'placenta', { a: 'middle', c: 'b k' }));
      };
      /* ETCO₂ cetveli */
      const cet = (w) => { const X = (v) => ((v - 20) / 20) * w; return R(0, 14, w, 16, 4, mx('muted', 16), c('muted'), 1.2) + R(X(28), 14, X(32) - X(28), 16, 0, mx('ok', 65)) + [20, 28, 32, 40].map((v) => S.t(X(v), 48, v, { a: v === 20 ? 'start' : v === 40 ? 'end' : 'middle', c: 'k m' })).join('') + P(`M${n1(X(p.c))} 32V13l-7 -11h14l-7 11`, c('accent'), c('accent'), 3); };
      /* aksiyel kesit: görüntünün sağı = hastanın solu */
      const kes = () => {
        const kay = a.s * 46, bs = 1 - a.s, vk = lp(11, 3, bs), ao = lp(11, 7.5, bs);
        let g = R(-160, 103, 320, 14, 5, mx('muted', 35), c('muted'), 1.5) + P('M-146 66C-158 20 -120 -44 -60 -74C-20 -92 60 -92 96 -66C134 -36 156 22 146 66C140 96 96 103 0 103C-96 103 -140 96 -146 66Z', mx('warn', 26), mx('warn', 60, c('crit')), 2.6);
        g += P('M-132 62C-142 22 -108 -36 -56 -62C-18 -78 56 -78 88 -56C122 -28 142 22 132 62C126 84 84 92 0 92C-84 92 -126 84 -132 62Z', mx('crit', 34), mx('crit', 60), 1.4) + P('M-118 44C-124 14 -96 -32 -50 -54C-18 -66 50 -66 78 -48C108 -24 124 14 118 44C104 60 50 50 34 52C10 56 -10 56 -34 52C-50 50 -104 60 -118 44Z', mx('warn', 10), mx('crit', 45), 1.2);
        /* omur + paraspinal kas */
        g += E(-52, 74, 30, 15, mx('crit', 52), mx('crit', 72), 1.2) + E(52, 74, 30, 15, mx('crit', 52), mx('crit', 72), 1.2);
        g += P('M-25 56C-27 40 -14 37 0 37C14 37 27 40 25 56C20 64 12 64 8 66C10 74 6 78 4 92H-4C-6 78 -10 74 -8 66C-12 64 -20 64 -25 56Z', mx('warn', 18), mx('warn', 55, c('muted')), 1.8) + E(0, 70, 6, 5, mx('basic', 30), mx('basic', 70), 1.2);
        g += E(-17, 34 - vk + 2, 15 + bs * 5, vk, mx('basic', 60), c('basic'), 2) + E(14, 33 - ao + 2, 11 + bs * 2, ao, mx('crit', 62), c('crit'), 2.4);
        /* uterus + amniyon + fetüs enine kesiti */
        g += G(kay - 2, lp(-19, -17, a.s), P('M-70 2C-72 -34 -38 -44 2 -44C42 -44 72 -32 70 4C68 32 36 40 0 40C-36 40 -68 32 -70 2Z', mx('crit', 58), mx('crit', 82), 2) + P('M-58 2C-60 -26 -32 -34 2 -34C36 -34 60 -24 58 4C56 24 30 30 0 30C-30 30 -56 24 -58 2Z', mx('basic', 18), mx('crit', 55), 1.2) + E(-8, 0, 30, 25, 'url(#kl33c-fet)', mx('crit', 55, c('muted')), 1.5) + P('M-22 12l5 -7l6 7l-5 6Z', mx('warn', 30), mx('muted', 80), 1.2) + E(-2, -5, 9, 7, mx('crit', 40), mx('crit', 62), 1) + P('M40 -29C56 -22 60 -4 54 14C46 8 42 -10 40 -29Z', mx('crit', 78), mx('crit', 85, 'black'), 1), { r: a.s * 7, s: 1.02 });
        const L = (x1, y1, x2, y2, ad, al) => P(`M${n1(x1)} ${n1(y1)}L${x2} ${y2}`, 'none', c('ink'), 1.2) + H(S.t(x2, y2 + 15, ad, { a: al, c: 'b k' }));
        return g + L(-24, 34, -86, 122, 'vena cava', 'middle') + L(17, 32, 70, 122, 'aorta', 'middle') + S.t(136, -66, ['izquierda', 'de la paciente'], { a: 'middle', c: 'k m' });
      };
      const gos = (w) => p.c > 32 ? S.t(0, 44, 'Sin estimación de flujo', { c: 'k m' }) : R(0, 10, w, 16, 8, mx('muted', 16), c('muted'), 1.2) + R(2, 12, (w - 4) * akim, 12, 6, mx(akim > 0.9 ? 'ok' : akim > 0.6 ? 'warn' : 'crit', 75)) + S.t(0, 44, 'flujo placentario (esquemático)', { c: 'k' });
      if (S.dar) return S.t(14, 18, 'ETCO₂ (mm Hg)', { c: 'b k' }) + G(14, 27, cet(330)) + G(0, 92, ust(354)) + G(14, 284, gos(330)) + G(176, 462, kes(), { s: 1.02 });
      return S.t(14, 20, 'ETCO₂ (mm Hg)', { c: 'b k' }) + G(14, 31, cet(250)) + G(350, 14, gos(270)) + G(8, 92, ust(624)) + G(W / 2, 382, kes());
    },
    metin: (p) => (p.c < 28 ? `<b>ETCO₂ ${p.c} mm Hg: por debajo del objetivo.</b> La hipocapnia puede contraer los vasos uterinos y reducir el flujo placentario.` : p.c <= 32 ? `<b>ETCO₂ ${p.c} mm Hg: en el objetivo (28–32).</b> Evite la hiperventilación.` : `<b>ETCO₂ ${p.c} mm Hg: por encima del objetivo (28–32).</b> El modelo no predice el flujo en este intervalo.`) + (p.d === 'duz' ? ' En decúbito supino plano el útero comprime la vena cava y la aorta; después de la semana 20, desplace el útero a la izquierda.' : ' El desplazamiento del útero a la izquierda reduce la compresión aortocava.') + K(476)
  });
})();
