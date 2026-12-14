/* Bölüm 57 · Kalp kası · bileşenler (K1 s. 252–261).
   Modeller şematiktir; gerilim, süre ve HR değerleri kitaptan, eğri biçimleri temsilîdir (her bileşenin viz-foot'unda belirtilir). */
(() => {
  'use strict';
  const { ticker, REF, RM } = window.VIZ_YARDIM;
  const VIZ = window.VIZ;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, f) => a + (b - a) * f;
  const f1 = (v) => (+v).toFixed(1);
  const lin = (d0, d1, r0, r1) => (v) => r0 + ((v - d0) * (r1 - r0)) / (d1 - d0);
  const P = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + f1(p[0]) + ' ' + f1(p[1])).join('');
  const ease = (q) => (q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2);
  const seg = (ad, key, opts, cur) => `<div class="seg" role="group" aria-label="${ad}">${opts.map(([v, l]) => `<button type="button" data-${key}="${v}" aria-pressed="${String(v === cur)}">${l}</button>`).join('')}</div>`;
  const setSeg = (el, key, v) => el.querySelectorAll(`[data-${key}]`).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[key] === String(v))));

  // SVG parçaları (renkler yalnız site.css değişkenleri)
  const tx = (x, y, s, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" class="f57-t${o.b ? ' f57-b' : ''}" style="fill:var(${o.c || '--muted'})${o.s ? ';font-size:' + o.s + 'px' : ''}"${o.a ? ` text-anchor="${o.a}"` : ''}>${s}</text>`;
  const ln = (x1, y1, x2, y2, c = '--line', w = 1, d) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" style="stroke:var(${c});stroke-width:${w}${d ? ';stroke-dasharray:' + d : ''}"/>`;
  const pa = (d, c, w, o = {}) => `<path d="${d}" style="fill:${o.f ? `var(${o.f})` : 'none'};stroke:${c ? `var(${c})` : 'none'};stroke-width:${w}${o.d ? ';stroke-dasharray:' + o.d : ''}${o.op != null ? ';opacity:' + o.op : ''}" stroke-linejoin="round" stroke-linecap="round"${o.x || ''}/>`;
  const rc = (x, y, w, h, f, s, r = 3, ex = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" style="fill:${f ? `var(${f})` : 'none'};stroke:${s ? `var(${s})` : 'none'}" ${ex}/>`;
  const ci = (x, y, r, f, s, ex = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:${f ? `var(${f})` : 'none'};stroke:${s ? `var(${s})` : 'none'}" ${ex}/>`;
  const num = (n, x, y, on) => `${ci(x, y, 9, on ? '--accent' : '--paper', on ? '--accent' : '--muted')}<text x="${f1(x)}" y="${f1(y + 4)}" text-anchor="middle" class="f57-t f57-b" style="fill:${on ? 'var(--on-accent)' : 'var(--ink)'};font-size:11.5px">${n}</text>`;
  const btnHtml = (label, attrs = '', ghost = true) => `<button type="button" class="btn${ghost ? ' ghost' : ''} f57-bt" ${attrs}>${label}</button>`;
  const svgOpen = (W, H, aria, narrow, ex = '') => `<svg class="f57-svg${narrow ? ' f57-n' : ''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria}" ${ex}>`;

  // ortak hazırlık: açıklama alanı + dar/geniş yerleşim izleme
  function prep(el, redraw) {
    const cap = el.closest('.viz').querySelector('.viz-cap');
    if (!cap.dataset.f57) cap.dataset.f57 = cap.innerHTML;
    const o = { cap, narrow: el.clientWidth > 0 && el.clientWidth < 560 };
    o.setCap = (h) => { cap.innerHTML = REF(h); };
    o.defCap = () => { cap.innerHTML = cap.dataset.f57; };
    let ro = null;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(() => { const n = el.clientWidth > 0 && el.clientWidth < 560; if (n !== o.narrow) { o.narrow = n; redraw(); } });
      ro.observe(el);
    }
    o.stop = () => { if (ro) ro.disconnect(); };
    return o;
  }
  // sözde rastgele (aynı yerleşim)
  const rndMk = (s0) => { let s = s0; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };

  // ---------- ortak aksiyon potansiyelleri ----------
  // Ventrikül: -90 → +20 (faz 0, up ms) → +5 (faz 1, 9 ms) → plato (plat ms, +5 → 0) → faz 3 (f3 ms, kosinüs) → -90
  const apGen = (plat, f3, up = 1) => (t) => {
    if (t < 0) return -90;
    if (t < up) return -90 + (110 * t) / up;
    if (t < up + 9) return 20 - (15 * (t - up)) / 9;
    const e = up + 9 + plat;
    if (t < e) return 5 - (5 * (t - up - 9)) / plat;
    if (t < e + f3) return -45 * (1 - Math.cos((Math.PI * (t - e)) / f3));
    return -90;
  };
  const AP75 = apGen(200, 50); // toplam 260 ms
  const sample = (fn, a, b, step) => { const o = []; for (let t = a; t <= b + 1e-9; t += step) o.push([t, fn(t)]); return o; };

  /* =====================================================================
     1 · f57_yapi · hücre tipleri ve kas akrabaları
     ===================================================================== */
  VIZ.f57_yapi = (el) => {
    let sel = 'miyosit', tI = 0;
    const AC = {
      miyosit: null,
      pace: '<b>Pacemaker cell.</b> Found in the SA and AV nodes; it generates the action potential spontaneously; it is excitable but does not contract. [[K1 s. 252]]',
      purk: '<b>Purkinje fibre.</b> A conducting cell: it spreads the action potential to the ventricles; it does not contract. [[K1 s. 252]]',
      cizgili: '<b>Striated appearance.</b> Comes from regular rows of thick and thin filaments in the sarcoplasm; shared with skeletal muscle. [[K1 s. 252]]',
      stub: '<b>Sarcotubular system.</b> The ventricular myocyte has T tubules and SR, but they are often less well developed than in skeletal muscle. [[K1 s. 252]]',
      istem: '<b>Involuntary control.</b> As in smooth muscle, the ANS and endocrine axes regulate myocyte function. [[K1 s. 252]]',
      gap: '<b>Gap junctions.</b> Low-resistance connections made of connexin channels spread the action potential rapidly; the myocytes contract together as a functional syncytium. [[K1 s. 252]]',
    };
    el.innerHTML = '<div class="f57-host"></div>';
    const host = el.firstChild;
    const K = prep(el, () => draw());
    const heart = (hl) => {
      const on = (k) => (hl === k ? ' f57-hl on' : ' f57-hl');
      return `<g class="f57-heart">
        <path class="${on('miyosit').trim()}" d="M110 8 C70 -4 12 22 12 86 C12 150 66 196 110 236 C154 196 208 150 208 86 C208 22 150 -4 110 8 Z" style="fill:var(--crit-soft);stroke:var(--line);stroke-width:1.5"/>
        <path d="M24 100 H196" style="stroke:var(--line);stroke-width:1;stroke-dasharray:4 3"/><path d="M110 100 V210" style="stroke:var(--line);stroke-width:1"/>
        <g class="${on('pace').trim()}"><ellipse cx="62" cy="40" rx="20" ry="9" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2"/><ellipse cx="104" cy="96" rx="14" ry="7" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:2"/></g>
        <g class="${on('purk').trim()}" style="fill:none;stroke:var(--c-basic);stroke-width:1.8;stroke-linecap:round"><path d="M110 104 V128 M110 128 L80 150 L56 140 M80 150 L70 184 M110 128 L140 150 L164 140 M140 150 L150 184 M110 128 V196"/></g>
        <text x="62" y="26" text-anchor="middle" class="f57-t" style="fill:var(--accent-ink);font-size:12px">SA</text>
        <text x="132" y="92" class="f57-t" style="fill:var(--accent-ink);font-size:12px">AV</text>
      </g>`;
    };
    const badge = (k, x, y, w, h, l1, l2, l3) => `<g class="f57-hit${sel === k ? ' on' : ''}" data-k="${k}" role="button" tabindex="0" aria-label="${l1} ${l2}">${rc(x, y, w, h, sel === k ? '--accent-soft' : '--paper', sel === k ? '--accent' : '--line', 8)}${tx(x + 8, y + 18, l1, { b: 1, c: '--ink' })}${tx(x + 8, y + 34, l2)}${l3 ? tx(x + 8, y + 50, l3, { c: '--accent-ink' }) : ''}</g>`;
    const icon = {
      cizgili: (x, y) => { let s = ''; for (let i = 0; i < 4; i++) { s += `<rect x="${x + 6}" y="${y + 8 + i * 12}" width="68" height="5" rx="2" style="fill:var(--ink)"/>`; s += ln(x + 2, y + 17 + i * 12, x + 78, y + 17 + i * 12, '--muted', 1.3); } return s; },
      stub: (x, y) => `${pa(`M${x + 38} ${y + 4} V${y + 52}`, '--ink', 3)}${rc(x + 12, y + 20, 18, 26, '--chip', '--muted', 6)}${rc(x + 46, y + 20, 18, 26, '--chip', '--muted', 6)}${ln(x, y + 4, x + 76, y + 4, '--muted', 2)}`,
      istem: (x, y) => `${pa(`M${x + 6} ${y + 44} Q${x + 22} ${y + 10} ${x + 36} ${y + 28}`, '--accent', 2.5)}${ci(x + 38, y + 29, 4, '--accent')}${pa(`M${x + 62} ${y + 12} q 7 12 0 18 q -7 -6 0 -18 Z`, '--c-clin', 1.5, { f: '--c-clin-soft' })}${pa(`M${x + 50} ${y + 46} q 7 12 0 18 q -7 -6 0 -18 Z`, '--c-clin', 1.5, { f: '--c-clin-soft' })}`,
      gap: (x, y) => `${rc(x + 2, y + 10, 30, 40, '--crit-soft', '--line', 8)}${rc(x + 46, y + 10, 30, 40, '--crit-soft', '--line', 8)}${pa(`M${x + 38} ${y + 6} l 4 8 l -4 8 l 4 8 l -4 8 l 4 8 l -4 8`, '--ink', 1.8)}${rc(x + 34, y + 26, 10, 8, '--paper', '--c-basic', 2)}<circle class="f57-ion" cx="${x + 38}" cy="${y + 30}" r="3.5" data-x0="${x + 16}" data-x1="${x + 60}" style="fill:var(--warn)"/>`,
    };
    const card = (k, x, y, w, h, l1, l2, l3) => `<g class="f57-hit${sel === k ? ' on' : ''}" data-k="${k}" role="button" tabindex="0" aria-label="${l1}">${rc(x, y, w, h, sel === k ? '--accent-soft' : '--paper', sel === k ? '--accent' : '--line', 8)}${icon[k](x + (w - 78) / 2, y + 6)}${tx(x + w / 2, y + 82, l1, { a: 'middle', b: 1, c: '--ink' })}${tx(x + w / 2, y + 98, l2, { a: 'middle' })}${l3 ? tx(x + w / 2, y + 113, l3, { a: 'middle' }) : ''}</g>`;
    function draw() {
      const n = K.narrow, hl = sel === 'miyosit' || sel === 'pace' || sel === 'purk' ? sel : '';
      const W = n ? 360 : 680, H = n ? 610 : 330;
      let s = svgOpen(W, H, 'Cardiac cell types and the features cardiac muscle shares with skeletal and smooth muscle; tap a cell or feature', n);
      const hs = n ? 0.78 : 0.78;
      s += `<g transform="translate(8 ${n ? 8 : 20}) scale(${hs})">${heart(hl)}</g>`;
      const bx = n ? 196 : 188, bw = n ? 156 : 142;
      s += badge('miyosit', bx, n ? 8 : 20, bw, 58, 'Myocyte', 'contracts + conducts');
      s += badge('pace', bx, n ? 76 : 88, bw, 70, 'Pacemaker (SA, AV)', 'spontaneous AP', 'excitable, does not contract');
      s += badge('purk', bx, n ? 156 : 156, bw, 70, 'Purkinje fibre', 'spreads the AP', 'to the ventricles; no contraction');
      if (!n) {
        s += tx(350, 14, 'Like skeletal muscle', { b: 1, c: '--ink' }) + card('cizgili', 350, 22, 160, 124, 'Striated', 'thick + thin', 'filamentler') + card('stub', 520, 22, 160, 124, 'Sarcotubular system', 'T tubule + SR', 'less well developed');
        s += tx(350, 172, 'Like smooth muscle', { b: 1, c: '--ink' }) + card('istem', 350, 180, 160, 124, 'Involuntary', 'ANS + endocrine', 'axes') + card('gap', 520, 180, 160, 124, 'Gap junctions', 'connexin', 'syncytium');
      } else {
        s += tx(8, 262, 'Like skeletal muscle', { b: 1, c: '--ink' }) + card('cizgili', 8, 270, 168, 124, 'Striated', 'thick + thin', 'filamentler') + card('stub', 184, 270, 168, 124, 'Sarcotubular system', 'T tubule + SR', 'less well developed');
        s += tx(8, 418, 'Like smooth muscle', { b: 1, c: '--ink' }) + card('istem', 8, 426, 168, 124, 'Involuntary', 'ANS + endocrine', 'axes') + card('gap', 184, 426, 168, 124, 'Gap junctions', 'connexin', 'syncytium');
      }
      s += '</svg>';
      host.innerHTML = s;
      host.querySelectorAll('[data-k]').forEach((g) => {
        const go = () => { sel = g.dataset.k; if (AC[sel]) K.setCap(AC[sel]); else K.defCap(); draw(); };
        g.addEventListener('click', go);
        g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      });
      ion();
    }
    const ion = () => { const d = host.querySelector('.f57-ion'); if (!d) return; const x0 = +d.dataset.x0, x1 = +d.dataset.x1; d.setAttribute('cx', RM || sel !== 'gap' ? (x0 + x1) / 2 : x0 + (x1 - x0) * ((tI % 1.2) / 1.2)); };
    draw();
    const stop = ticker(el, (dt) => { if (sel === 'gap' && !RM) { tI += dt; ion(); } });
    return () => { stop(); K.stop(); };
  };

  /* =====================================================================
     2 · f57_dmp · bölgeye göre RMP ve AP
     ===================================================================== */
  VIZ.f57_dmp = (el) => {
    const NT = 451;
    const frag = (fn) => { const a = []; for (let t = 0; t < NT; t++) a.push(fn(t)); return a; };
    const cyc = (u) => { // SA düğüm bir döngü (225 ms)
      if (u < 90) return -60 + (10 * u) / 90;
      if (u < 130) return -50 + (10 * (u - 90)) / 40;
      if (u < 160) return -40 + 50 * Math.sin(((u - 130) / 30) * (Math.PI / 2));
      if (u < 225) return -25 + 35 * Math.cos(((u - 160) / 65) * Math.PI);
      return -60;
    };
    const R = {
      sinir: { ad: 'Nerve', rmp: -70, fn: (t) => (t < 0 ? -70 : t < 1 ? -70 + 100 * t : t < 2 ? 30 - 100 * (t - 1) : -70) },
      sa: { ad: 'SA node', rmp: -50, fn: (t) => cyc(t % 225) },
      atr: { ad: 'Atrium', rmp: -70, fn: (t) => (t < 2 ? -70 + 45 * t : t < 150 ? 20 - (90 * (t - 2)) / 148 : -70) },
      purk: { ad: 'Purkinje', rmp: -90, fn: apGen(240, 50) },
      ven: { ad: 'Ventricle', rmp: -90, fn: AP75 },
    };
    // SA eğrisi: faz 3 sonunda -60'a iner (u=225'te cos(π)·35−25 = −60)
    Object.values(R).forEach((r) => { r.a = frag(r.fn); });
    const INFO = {
      sinir: ['−70 mV', '1–2 ms', 'single spike', 'no role'],
      sa: ['≈ −50 mV, unstable', 'In the Pacemaker section', 'membrane drifts spontaneously to threshold', 'In the Pacemaker section'],
      atr: ['−70 mV', 'triangular wave, no plateau', 'triangular', '—'],
      purk: ['−90 mV', '200–400 ms', 'long plateau', '—'],
      ven: ['−90 mV', '200–400 ms', 'long plateau', 'Ca²⁺ entry prolongs the plateau and the action potential'],
    };
    const AC = {
      sinir: '<b>Nerve.</b> RMP −70 mV; the action potential is a single spike lasting 1–2 ms. Ca²⁺ plays no role; resting K⁺ permeability is provided by constitutively open leak channels. [[K1 s. 252–253]]',
      sa: '<b>SA node.</b> RMP about −50 mV and unstable: the membrane drifts spontaneously to threshold. [[K1 s. 252]]',
      atr: '<b>Atrial myocyte.</b> RMP −70 mV; the action potential is triangular, without a distinct plateau. [[K1 s. 252–253]]',
      purk: '<b>Purkinje fibre.</b> RMP −90 mV; the action potential lasts 200–400 ms and has a long plateau. [[K1 s. 252–253]]',
      ven: null,
    };
    let sel = 'ven', from = R.ven.a, cur = R.ven.a, prog = 1;
    el.innerHTML = `${seg('Region', 'b', Object.keys(R).map((k) => [k, R[k].ad]), sel)}<div class="f57-host"></div><dl class="kv f57-kv"></dl>`;
    const host = el.querySelector('.f57-host'), kv = el.querySelector('.f57-kv');
    const K = prep(el, () => draw());
    function draw() {
      const n = K.narrow, W = n ? 360 : 640, H = 300, x0 = n ? 46 : 60, x1 = W - 12, y0 = 14, y1 = 250;
      const X = lin(0, 450, x0, x1), Y = lin(40, -100, y0, y1);
      let s = svgOpen(W, H, 'Action potential of the selected region, with faint curves of the other four regions; horizontal axis 0–450 ms, vertical axis −100 to +40 mV', n);
      [20, 0, -50, -70, -90].forEach((v) => { s += ln(x0, Y(v), x1, Y(v), '--line', 1) + tx(x0 - 6, Y(v) + 4, String(v).replace('-', '−'), { a: 'end' }); });
      for (let t = 0; t <= 400; t += 100) s += tx(X(t), y1 + 18, String(t), { a: 'middle' });
      s += tx(x1, y1 + 36, 'ms', { a: 'end' }) + tx(x0, 10, 'mV');
      Object.keys(R).forEach((k) => { if (k !== sel) s += pa(P(R[k].a.map((v, t) => [X(t), Y(v)])), '--line', 1.2); });
      s += pa(P(cur.map((v, t) => [X(t), Y(v)])), '--ink', 2.5);
      const rm = R[sel].rmp;
      s += ln(x0, Y(rm), x1, Y(rm), '--muted', 1, '5 4') + tx(x1, Y(rm) - 5, `RMP ${sel === 'sa' ? '≈ ' : ''}${String(rm).replace('-', '−')} mV`, { a: 'end', c: '--ink', b: 1 });
      host.innerHTML = s + '</svg>';
      const I = INFO[sel];
      kv.innerHTML = `<dt>RMP</dt><dd>${I[0]}</dd><dt>Duration</dt><dd>${I[1]}</dd><dt>Shape</dt><dd>${I[2]}</dd><dt>Role of Ca²⁺</dt><dd>${I[3]}</dd>`;
    }
    el.querySelectorAll('[data-b]').forEach((b) => b.addEventListener('click', () => {
      from = cur; sel = b.dataset.b; setSeg(el, 'b', sel);
      if (AC[sel]) K.setCap(AC[sel]); else K.defCap();
      if (RM) { cur = R[sel].a; draw(); } else prog = 0;
    }));
    draw();
    const stop = ticker(el, (dt) => {
      if (prog >= 1) return;
      prog = Math.min(1, prog + dt / 0.4);
      const e = ease(prog), to = R[sel].a;
      cur = to.map((v, i) => lerp(from[i], v, e));
      draw();
    });
    return () => { stop(); K.stop(); };
  };

  /* =====================================================================
     3 · f57_faz · beş faz, kanallar, geçirgenlik, EKG
     ===================================================================== */
  VIZ.f57_faz = (el) => {
    const HRS = { 75: { plat: 200, f3: 50 }, 200: { plat: 105, f3: 35 } };
    const T0 = -25, T1 = 400;
    let hr = 75, step = 0, tcur = -12, playing = false;
    const AD = ['Phase 4', 'Phase 0', 'Phase 1', 'Phase 2', 'Phase 3', 'Phase 4 (end)'];
    const AC = [
      null,
      '<b>Phase 0 · rapid depolarisation.</b> Current arriving from neighbouring myocytes through gap junctions brings the membrane to the −65 mV threshold; fast Na⁺ channels open, Na⁺ entry opens new channels (positive feedback) and the membrane rises to ≈ +20 mV. [[K1 s. 253]]',
      '<b>Phase 1 · early rapid repolarisation.</b> Na⁺ channels inactivate; a transient outward current (I<sub>to</sub>) passes through fast K⁺ channels. Phases 0 + 1 together last 1–2 ms; their combined electrical activity in the septum and ventricular wall produces the QRS complex. [[K1 s. 253–254]]',
      '<b>Phase 2 · plateau (≈ 200 ms).</b> Ca²⁺ enters through L-type channels (ECF ≈ 1.2 mmol/L → ICF ≈ 500 nmol/L); Kir is closed, and slow delayed rectifier K⁺ channels carry outward current. The net current is inward: the plateau. ST segment on the ECG. [[K1 s. 253, 255]]',
      '<b>Phase 3 · repolarisation (≈ 50 ms).</b> Ca²⁺ channels inactivate; I<sub>Kr</sub> and I<sub>Ks</sub> carry outward K⁺ current, and Kir reopens as the membrane becomes more negative. T wave on the ECG. [[K1 s. 253, 255]]',
      '<b>Phase 4 · return to rest.</b> K⁺ permeability exceeds that of Na⁺ and Ca²⁺; the Na⁺/K⁺-ATPase and the Na⁺/Ca²⁺ exchanger correct the small ion shifts during the action potential. At HR 75/min the whole action potential lasted ≈ 250 ms. [[K1 s. 253–254]]',
    ];
    const AC200 = '<b>HR 200/min.</b> The action potential shortens to ≈ 150 ms (≈ 250 ms at 75/min). This is why the QT interval needs correcting for rate (QTc). [[K1 s. 254–255]]';
    const EV = [
      ['Kir channels open: K⁺ efflux holds the membrane at −90 mV'],
      ['Fast voltage-gated Na⁺ channels open', 'Kir closes'],
      ['Na⁺ channels inactivated', 'Fast voltage-gated K⁺ channels open transiently (I<sub>to</sub>)'],
      ['L-type Ca²⁺ channels open', 'Fast K⁺ channels close', 'Slow delayed rectifier K⁺ channels (I<sub>Ks</sub>) open'],
      ['L-type Ca²⁺ channels close', 'Rapid delayed rectifier K⁺ channels (I<sub>Kr</sub>) open', 'Kir reopens'],
      ['Kir open · Na⁺/K⁺-ATPase and Na⁺/Ca²⁺ exchanger working'],
    ];
    const G = () => { const h = HRS[hr]; return { ap: apGen(h.plat, h.f3), e: 10 + h.plat, f3: h.f3 }; };
    // şematik göreli geçirgenlikler (log10)
    const permLog = (t, g) => {
      const e = g.e, z = e + g.f3;
      let na = -1, ca = -1, k;
      if (t >= 0 && t < 2) na = t < 0.7 ? -1 + 3 * (t / 0.7) : 2 - 3 * ((t - 0.7) / 1.3);
      if (t >= 2 && t < e) ca = t < 12 ? -1 + 1.6 * ((t - 2) / 10) : 0.6;
      else if (t >= e && t < e + g.f3 * 0.45) ca = 0.6 - 1.6 * ((t - e) / (g.f3 * 0.45));
      if (t < 0) k = 0;
      else if (t < 1) k = -0.52 * t;
      else if (t < 10) k = t < 4 ? -0.52 + 0.63 * ((t - 1) / 3) : 0.11 - 0.51 * ((t - 4) / 6);
      else if (t < e) k = -0.4;
      else if (t < z) k = -0.4 + 0.8 * ((t - e) / g.f3);
      else k = 0.4 * Math.exp(-(t - z) / 25);
      return [na, ca, k];
    };
    const ekg = (t, g) => {
      const e = g.e, z = e + g.f3;
      let v = 0;
      if (t > -9 && t < -5) v = -0.18 * Math.sin(((t + 9) / 4) * Math.PI);
      else if (t >= -5 && t < 2) v = Math.sin(((t + 5) / 7) * Math.PI);
      else if (t >= 2 && t < 6) v = -0.3 * Math.sin(((t - 2) / 4) * Math.PI);
      if (t > e - 8 && t < z + 14) v += 0.38 * Math.sin(((t - (e - 8)) / (g.f3 + 22)) * Math.PI);
      return v;
    };
    const phaseOf = (t, g) => (t < 0 ? 0 : t < 1 ? 1 : t < 10 ? 2 : t < g.e ? 3 : t < g.e + g.f3 ? 4 : 5);
    const repT = (i, g) => [-12, 0.5, 5, 105, g.e + g.f3 / 2, g.e + g.f3 + 45][i];
    el.innerHTML = `<div class="f57-ctl">${seg('Heart rate', 'h', [[75, 'HR 75/min'], [200, 'HR 200/min']], hr)}<output class="f57-chip" aria-live="off">APD ≈ 250 ms</output></div>
      <div class="f57-host"></div>
      <ul class="f57-ev" aria-label="Channel events in the active phase"></ul>
      <div class="f57-ctl"><button type="button" class="btn ghost f57-bt" data-a="geri">Back</button><span class="f57-sayac" data-o="n"></span><button type="button" class="btn ghost f57-bt" data-a="ileri">Next</button><button type="button" class="btn f57-bt" data-a="oynat"></button></div>`;
    const host = el.querySelector('.f57-host'), evl = el.querySelector('.f57-ev'), sayac = el.querySelector('[data-o=n]'), oy = el.querySelector('[data-a=oynat]'), chip = el.querySelector('.f57-chip');
    if (RM) oy.style.display = 'none';
    const K = prep(el, () => draw());
    function draw() {
      const n = K.narrow, g = G(), W = n ? 360 : 680, H = n ? 560 : 470;
      const x0 = n ? 42 : 60, x1 = n ? 348 : 646;
      const sA = n ? [14, 224] : [20, 210], sB = n ? [246, 396] : [236, 356], sC = n ? [416, 486] : [374, 436];
      const X = lin(T0, T1, x0, x1), ph = phaseOf(tcur, g);
      const ya = lin(30, -110, sA[0], sA[1]), yb = lin(2, -1, sB[0], sB[1]), yc = lin(1.15, -0.4, sC[0], sC[1]);
      let s = svgOpen(W, H, 'Phases of the ventricular action potential, relative permeability of three ions and the ECG; the time cursor shows the active phase', n);
      // etkin faz bandı
      const b = [[T0, 0], [0, 1], [1, 10], [10, g.e], [g.e, g.e + g.f3], [g.e + g.f3, T1]][ph];
      let bx0 = X(b[0]), bx1 = X(b[1]); if (bx1 - bx0 < 5) { const c = (bx0 + bx1) / 2; bx0 = c - 2.5; bx1 = c + 2.5; }
      s += `<rect x="${f1(bx0)}" y="${sA[0]}" width="${f1(bx1 - bx0)}" height="${sC[1] - sA[0]}" style="fill:var(--accent-soft)"/>`;
      // ---- üst şerit: membran potansiyeli
      [20, 0, -65, -90].forEach((v) => { s += tx(x0 - 5, ya(v) + 4, String(v).replace('-', '−'), { a: 'end' }); });
      s += ln(x0, ya(-65), x1, ya(-65), '--crit', 1, '5 4') + ln(x0, ya(-90), x1, ya(-90), '--muted', 1, '5 4');
      s += tx(x1, ya(-65) - 5, 'Threshold ≈ −65 mV', { a: 'end', c: '--crit' }) + tx(x1, ya(-90) - 5, 'RMP −90 mV', { a: 'end' }) + tx(x0, sA[0] - 4 + 2, 'mV', { a: 'start' });
      if (hr === 200) s += pa(P(sample(AP75, T0, T1, 1).map(([t, v]) => [X(t), ya(v)])), '--line', 1.5, { d: '4 3' });
      const pts = sample(g.ap, T0, T1, 1);
      s += pa(P(pts.map(([t, v]) => [X(t), ya(v)])), '--ink', 2.5);
      const seg4 = (a, z) => pts.filter(([t]) => t >= a && t <= z).map(([t, v]) => [X(t), ya(v)]);
      const act = [[[T0, 0]], [[0, 1]], [[1, 10]], [[10, g.e]], [[g.e, g.e + g.f3]], [[g.e + g.f3, T1]]][ph];
      let ap = seg4(act[0][0], act[0][1]);
      if (ph === 1) ap = [[X(0), ya(-90)], [X(1), ya(20)]];
      if (ap.length > 1) s += pa(P(ap), '--accent', 4.5);
      s += num(4, X(-12), ya(-72), ph === 0) + num(0, X(0) - 15, ya(-35), ph === 1) + num(1, X(5), ya(5) - 17, ph === 2) + num(2, X(10 + (g.e - 10) / 2), ya(3) - 17, ph === 3) + num(3, X(g.e + g.f3 / 2) + 15, ya(-45), ph === 4) + num(4, X(g.e + g.f3 + 58), ya(-40), ph === 5);
      // ---- orta şerit: geçirgenlik (log)
      [[1.9, '100'], [1, '10'], [0, '1'], [-1, '0.1']].forEach(([v, l]) => { s += ln(x0, yb(v), x1, yb(v), '--line', 1) + tx(x0 - 5, yb(v) + 4, l, { a: 'end' }); });
      s += tx(x0, sB[0] - 4, 'Relative permeability (log)');
      const cols = ['--c-basic', '--warn', '--ok'];
      const sam = sample((t) => permLog(t, g), T0, T1, 1);
      cols.forEach((c, i) => { s += pa(P(sam.map(([t, v]) => [X(t), yb(clamp(v[i], -1, 2))])), c, 2); });
      const pc = permLog(tcur, g);
      cols.forEach((c, i) => { s += ci(X(tcur), yb(clamp(pc[i], -1, 2)), 4.5, c, '--paper'); });
      s += tx(X(0) + 8, yb(1.9) + 14, 'Na⁺', { c: '--c-basic', b: 1 }) + tx(X(g.e - 40), yb(0.6) - 7, 'Ca²⁺', { c: '--warn', b: 1 }) + tx(X(g.e + g.f3 + 70), yb(0) + 17, 'K⁺', { c: '--ok', b: 1 });
      // ---- alt şerit: EKG
      const es = sample((t) => ekg(t, g), T0, T1, 0.5);
      s += ln(x0, yc(0), x1, yc(0), '--line', 1) + tx(x0, sC[0] - 4, 'ECG (single beat)');
      s += pa(P(es.map(([t, v]) => [X(t), yc(v)])), '--ink', 2);
      const ea = [[T0, -9], [-9, 8], [-9, 8], [10, g.e], [g.e - 8, g.e + g.f3 + 14], [g.e + g.f3 + 14, T1]][ph];
      if (ph !== 5 && ph !== 0) s += pa(P(es.filter(([t]) => t >= ea[0] && t <= ea[1]).map(([t, v]) => [X(t), yc(v)])), '--accent', 3.5);
      s += tx(X(-5) + 14, yc(1) + 4, 'QRS', { c: '--ink' }) + tx(X(g.e / 2 + 5), yc(0) - 6, 'ST', { a: 'middle', c: '--ink' }) + tx(X(g.e + g.f3 / 2 + 3), yc(0.4) - 5, 'T', { a: 'middle', c: '--ink' });
      // zaman ekseni
      for (let t = 0; t <= 400; t += 100) s += ln(X(t), sC[1], X(t), sC[1] + 4, '--muted') + tx(X(t), sC[1] + 18, String(t), { a: 'middle' });
      s += tx(x1, sC[1] + 34, 'ms', { a: 'end' });
      // imleç
      s += `<line x1="${f1(X(tcur))}" y1="${sA[0]}" x2="${f1(X(tcur))}" y2="${sC[1]}" style="stroke:var(--accent);stroke-width:1.5"/>`;
      // mini zar kesiti (yalnız geniş)
      if (!n) {
        const ix = 486, iy = 24, wd = (v) => 1 + 5 * clamp((v + 1) / 3, 0, 1);
        s += rc(ix, iy, 150, 76, '--paper', '--line', 6) + rc(ix + 6, iy + 34, 138, 8, '--chip', '--muted', 3) + tx(ix + 144, iy + 30, 'ECF', { s: 11, a: 'end' }) + tx(ix + 144, iy + 56, 'ICF', { s: 11, a: 'end' });
        [[0, 22, 1], [1, 62, 1], [2, 102, -1]].forEach(([i, cx, dir]) => {
          const w = wd(pc[i]), y1a = dir > 0 ? iy + 18 : iy + 62, y2a = dir > 0 ? iy + 58 : iy + 22;
          s += `<line x1="${ix + cx}" y1="${y1a}" x2="${ix + cx}" y2="${y2a}" style="stroke:var(${cols[i]});stroke-width:${f1(w)}"/>` + pa(`M${ix + cx - 5} ${y2a + (dir > 0 ? -7 : 7)} L${ix + cx} ${y2a} L${ix + cx + 5} ${y2a + (dir > 0 ? -7 : 7)}`, cols[i], 2);
          s += tx(ix + cx, iy + (i === 2 ? 14 : 14) + 0, ['Na⁺', 'Ca²⁺', 'K⁺'][i], { a: 'middle', c: cols[i], b: 1, s: 11 });
        });
      }
      host.innerHTML = s + '</svg>';
      evl.innerHTML = EV[ph].map((t) => `<li>${t}</li>`).join('');
      sayac.textContent = `${AD[ph]} · ${step + 1} / 6`;
      chip.textContent = hr === 75 ? 'APD ≈ 250 ms' : 'APD ≈ 150 ms';
      oy.textContent = playing ? 'Pause' : 'Play';
    }
    let lastPh = -1;
    const capFor = () => { const ph = phaseOf(tcur, G()); if (ph !== lastPh) { lastPh = ph; step = ph; if (ph === 0) K.defCap(); else K.setCap(hr === 200 && ph === 3 ? AC[3].replace('plateau (≈ 200 ms)', 'plateau (shortened)') : hr === 200 && ph === 4 ? AC[4].replace('(≈ 50 ms)', '(shortened)') : AC[ph]); } };
    const goStep = (i) => { step = clamp(i, 0, 5); tcur = repT(step, G()); lastPh = -1; capFor(); draw(); };
    el.querySelector('[data-a=geri]').addEventListener('click', () => { playing = false; goStep(step - 1); });
    el.querySelector('[data-a=ileri]').addEventListener('click', () => { playing = false; goStep(step + 1); });
    oy.addEventListener('click', () => { playing = !playing; if (playing && tcur > T1 - 2) tcur = T0; draw(); });
    el.querySelectorAll('[data-h]').forEach((b) => b.addEventListener('click', () => {
      hr = +b.dataset.h; setSeg(el, 'h', hr); playing = false; goStep(step);
      if (hr === 200) K.setCap(AC200);
    }));
    draw();
    const stop = ticker(el, (dt) => {
      if (!playing) return;
      tcur += dt * ((T1 - T0) / 6);
      if (tcur >= T1) { tcur = T1; playing = false; }
      capFor(); draw();
    });
    return () => { stop(); K.stop(); };
  };

  /* =====================================================================
     4 · f57_refrakter · ikinci uyaran
     ===================================================================== */
  VIZ.f57_refrakter = (el) => {
    let ts = 100, guc = 'n', prog = 1, lastKey = '', geo = { W: 680, x0: 58, x1: 626 };
    const kas = (t) => (t < 20 || t > 310 ? 0 : t < 170 ? 0.5 * (1 - Math.cos((Math.PI * (t - 20)) / 150)) : 0.5 * (1 + Math.cos((Math.PI * (t - 170)) / 140)));
    el.innerHTML = `${seg('Stimulus strength', 'g', [['n', 'Normal stimulus'], ['g', 'Strong stimulus']], guc)}<div class="f57-host"></div>
      <label class="f57-rng"><span>Time of second stimulus <b data-o="t"></b></span><input type="range" min="30" max="440" step="1" value="100" aria-label="Time of second stimulus (ms)"></label>
      <div class="f57-ctl"><output class="f57-chip" aria-live="polite"></output><span class="f57-not"></span></div>`;
    const host = el.querySelector('.f57-host'), rng = el.querySelector('input'), chip = el.querySelector('.f57-chip'), not = el.querySelector('.f57-not');
    const K = prep(el, () => draw());
    const sonuc = () => (ts < 200 ? 0 : ts < 260 ? (guc === 'g' ? 1 : 2) : 3);
    function draw() {
      const n = K.narrow, W = n ? 360 : 680, H = n ? 360 : 340, x0 = n ? 40 : 58, x1 = n ? 346 : 626;
      const X = lin(0, 450, x0, x1), Y = lin(30, -100, 18, n ? 190 : 205), YK = lin(0, 100, n ? 190 : 205, 18);
      const yb = (n ? 190 : 205) + 8, r = sonuc();
      let s = svgOpen(W, H, 'Ventricular action potential, contractile tension and bands marking the absolute and relative refractory periods; the second stimulus can be dragged', n, 'style="touch-action:pan-y"');
      [20, 0, -90].forEach((v) => { s += ln(x0, Y(v), x1, Y(v), '--line', 1) + tx(x0 - 5, Y(v) + 4, String(v).replace('-', '−'), { a: 'end' }); });
      s += tx(x0 - 5, 12, 'mV', { a: 'end' }) + tx(x1, 12, '% strain', { a: 'end', c: '--crit' });
      s += rc(X(0), yb, X(200) - X(0), 26, '--crit-soft', '--crit', 3) + tx((X(0) + X(200)) / 2, yb + 18, 'ARP ≈ 200 ms', { a: 'middle', c: '--ink', b: 1 });
      s += rc(X(200), yb, X(260) - X(200), 26, '--warn-soft', '--warn', 3) + tx(X(230), yb + 18, 'RRP', { a: 'middle', c: '--ink', b: 1 });
      for (let t = 0; t <= 400; t += 100) s += tx(X(t), yb + 46, String(t), { a: 'middle' });
      s += tx(x1, yb + 46, 'ms', { a: 'end' });
      s += pa(P(sample(kas, 0, 450, 3).map(([t, v]) => [X(t), YK(v * 100)])), '--crit', 2, { d: r === 3 ? '' : '', op: 0.9 });
      s += pa(P(sample(AP75, 0, 450, 1).map(([t, v]) => [X(t), Y(v)])), '--ink', 2.5);
      // ikinci AP
      const lim = ts + prog * (450 - ts);
      if (r === 3) {
        const pts = sample((t) => AP75(t - ts), ts, 450, 1).filter(([t]) => t <= lim);
        s += pa(P([[X(ts), Y(-90)], ...pts.map(([t, v]) => [X(t), Y(v)])]), '--accent', 3);
        s += pa(P(sample((t) => kas(t - ts), ts, 450, 3).filter(([t]) => t <= lim).map(([t, v]) => [X(t), YK(v * 100)])), '--crit', 2, { op: 0.35, d: '4 3' });
      } else if (r === 1) {
        const w = [[0, AP75(ts)], [1, 0], [8, -3], [30, -10], [45, -20], [75, -90]].map(([d, v]) => [ts + d, v]).filter(([t]) => t <= lim);
        s += pa(P(w.map(([t, v]) => [X(t), Y(v)])), '--accent', 3);
      }
      // uyaran işaretçisi
      const mx = X(ts), my = yb + 66;
      s += `<g class="f57-stim" style="cursor:ew-resize"><line x1="${f1(mx)}" y1="${Y(30)}" x2="${f1(mx)}" y2="${my - 30}" style="stroke:var(--accent);stroke-width:1.5;stroke-dasharray:4 3"/>`;
      s += pa(`M${f1(mx)} ${my - 30} L${f1(mx - 9)} ${my - 14} L${f1(mx - 3)} ${my - 14} L${f1(mx - 3)} ${my - 4} L${f1(mx + 3)} ${my - 4} L${f1(mx + 3)} ${my - 14} L${f1(mx + 9)} ${my - 14} Z`, '--accent', 1.5, { f: '--accent' });
      s += `<rect x="${f1(mx - 18)}" y="${my - 34}" width="36" height="36" style="fill:transparent"/></g>`;
      if (r === 0) s += tx(mx, my + 14, '×', { a: 'middle', c: '--crit', b: 1, s: 20 });
      host.innerHTML = s + '</svg>';
      geo = { W, x0, x1 };
      el.querySelector('[data-o=t]').textContent = ts + ' ms';
      const L = ['No response', 'New AP with a strong stimulus', 'No response', 'Normal stimulus is enough'][r];
      chip.textContent = L; not.textContent = r === 3 && kas(ts) > 0.02 ? 'First contraction almost over' : '';
    }
    function cap() {
      const r = sonuc(), key = r + ':' + ts;
      if (r === 0) { if (ts === 100) K.defCap(); else K.setCap(`<b>Stimulus at ${ts} ms: absolute refractory period.</b> However strong the stimulus, no new action potential arises. Drag the stimulus. [[K1 s. 255]]`); }
      else if (r === 2) K.setCap(`<b>Stimulus at ${ts} ms: relative refractory period.</b> A normal stimulus is not enough; try the strong stimulus. [[K1 s. 255]]`);
      else if (r === 1) K.setCap(`<b>Stimulus at ${ts} ms: relative refractory period.</b> A stimulus stronger than normal can initiate a new action potential. [[K1 s. 255]]`);
      else K.setCap(`<b>Stimulus at ${ts} ms.</b> A normal stimulus initiates a new action potential; by then the first contraction is almost over. A short ARP would lead to tetany and impaired diastolic filling. [[K1 s. 255]]`);
      lastKey = key;
    }
    function set(v) {
      v = clamp(Math.round(v), 30, 440); if (v === ts) return;
      const r0 = sonuc(); ts = v; rng.value = v;
      if (sonuc() !== r0 && sonuc() >= 1 && !RM) prog = 0; else if (sonuc() >= 1 && sonuc() !== r0) prog = 1;
      cap(); draw();
    }
    const setFromX = (cx) => { const svg = host.querySelector('svg'); if (!svg) return; const bb = svg.getBoundingClientRect(); const vx = ((cx - bb.left) / bb.width) * geo.W; set(lin(geo.x0, geo.x1, 0, 450)(vx)); };
    host.addEventListener('pointerdown', (e) => { host.setPointerCapture(e.pointerId); host._d = true; setFromX(e.clientX); });
    host.addEventListener('pointermove', (e) => { if (host._d) setFromX(e.clientX); });
    host.addEventListener('pointerup', () => { host._d = false; });
    host.addEventListener('pointercancel', () => { host._d = false; });
    rng.addEventListener('input', () => set(+rng.value));
    el.querySelectorAll('[data-g]').forEach((b) => b.addEventListener('click', () => { guc = b.dataset.g; setSeg(el, 'g', guc); if (!RM && sonuc() === 1) prog = 0; cap(); draw(); }));
    draw();
    const stop = ticker(el, (dt) => { if (prog < 1) { prog = Math.min(1, prog + dt / 0.6); draw(); } });
    return () => { stop(); K.stop(); };
  };

  /* =====================================================================
     5 · f57_vw · antiaritmik sınıflar
     ===================================================================== */
  VIZ.f57_vw = (el) => {
    const pm = (ph4, ph0, ph3, peak) => (t) => {
      const C = ph4 + ph0 + ph3, u = t % C;
      if (u < ph4) return -60 + 20 * Math.pow(u / ph4, 1.5);
      if (u < ph4 + ph0) return -40 + (peak + 40) * Math.sin(((u - ph4) / ph0) * (Math.PI / 2));
      return peak + ((-60 - peak) * (1 - Math.cos(Math.PI * ((u - ph4 - ph0) / ph3)))) / 2;
    };
    const VE = Array.from({ length: 401 }, (_, t) => t), AVt = Array.from({ length: 401 }, (_, i) => i * 2);
    const vArr = (fn) => VE.map(fn), aArr = (fn) => AVt.map(fn);
    const baseV = vArr(AP75), baseA = aArr(pm(260, 60, 80, 10));
    const ead = (t) => AP75(t) + (t > 120 && t < 190 ? 9 * Math.sin(((t - 120) / 70) * Math.PI) : 0);
    const CL = {
      I: { v: vArr(apGen(200, 50, 6)), a: baseA, lbl: '↓ excitability, ↓ conduction velocity', erp: 0, row: ['Na⁺ channel blockade', 'subclasses IA, IB, IC', '—', '↓ excitability, ↓ conduction velocity'] },
      IA: { v: vArr(apGen(252, 50, 6)), a: baseA, lbl: '↑ APD and ERP', erp: 312, row: ['Na⁺ channel blockade (intermediate kinetics)', 'quinidine, procainamide', 'AF, SVT', '↑ APD and ERP'] },
      IB: { v: vArr(apGen(161, 50, 4)), a: baseA, lbl: '↓ APD and ERP', erp: 224, row: ['Na⁺ channel blockade (fast kinetics)', 'lidocaine', 'in digoxin toxicity (VF)', '↓ APD and ERP'] },
      IC: { v: vArr(apGen(200, 50, 12)), a: baseA, lbl: 'APD normal', erp: 0, row: ['Na⁺ channel blockade (slow kinetics); also blocks K⁺ channels', 'flecainide', 'AF, SVT', 'APD normal'] },
      II: { v: baseV, a: aArr(pm(377, 60, 80, 10)), lbl: '↓ sympathetic effect, ↓ AV conduction', erp: 0, row: ['β-blocker', 'propranolol, bisoprolol', 'VT, AF, SVT', '↓ sympathetic effect, ↓ AV conduction'] },
      III: { v: vArr(apGen(265, 50, 1)), a: baseA, lbl: '↑ APD and ERP', erp: 325, row: ['K⁺ channel blockade; amiodarone also blocks Na⁺ and Ca²⁺ channels, and sotalol also blocks β receptors', 'amiodarone, sotalol', 'VT, AF, SVT, (VF)', '↑ APD and ERP'] },
      IV: { v: baseV, a: aArr(pm(310, 120, 80, 0)), lbl: '↓ AV conduction without changing sympathetic effect', erp: 0, row: ['Ca²⁺ channel blockade', 'verapamil', 'AF, SVT', '↓ AV conduction without changing sympathetic effect'] },
      V: { v: baseV, a: baseA, lbl: '', erp: 0, row: ['others', 'adenosine, digoxin, MgSO₄', 'SVT, AF, TdP', ''] },
    };
    const SUB = { ad: { a: aArr(pm(350, 60, 80, 10)), v: baseV, lbl: '↓ AV conduction', row: ['adenosine', 'SVT', '↓ AV conduction'] }, dg: { a: aArr(pm(390, 60, 80, 10)), v: baseV, lbl: '↓ AV conduction and HR', row: ['digoxin', 'AF', '↓ AV conduction and HR'] }, mg: { a: baseA, v: vArr(ead), lbl: '↓ Ca²⁺ entry and EAD', row: ['MgSO₄', 'TdP', '↓ Ca²⁺ entry and EAD'], ead: true } };
    const AC = {
      I: null,
      IA: '<b>Class IA · intermediate kinetics.</b> Quinidine, procainamide; in AF and SVT. APD and ERP lengthen. [[K1 s. 256]]',
      IB: '<b>Class IB · fast kinetics.</b> Lidocaine; in digoxin toxicity (VF). APD and ERP shorten. [[K1 s. 256]]',
      IC: '<b>Class IC · slow kinetics.</b> Flecainide; in AF and SVT. APD stays normal. Flecainide also blocks K⁺ channels. [[K1 s. 255–256]]',
      II: '<b>Class II · β-blockers.</b> Propranolol, bisoprolol; in VT, AF, SVT. They reduce sympathetic effect and AV node conduction. [[K1 s. 256]]',
      III: '<b>Class III · K⁺ channel blockers.</b> Amiodarone, sotalol; in VT, AF, SVT (limited in VF). APD and ERP lengthen. Amiodarone also blocks Na⁺ and Ca²⁺ channels; sotalol is also a β-blocker. [[K1 s. 255–256]]',
      IV: '<b>Class IV · Ca²⁺ channel blockers.</b> Verapamil; in AF and SVT. They reduce AV node conduction without changing the sympathetic effect. [[K1 s. 256]]',
      V: '<b>Class V · others.</b> Adenosine (SVT): AV conduction ↓; digoxin (AF): AV conduction and HR ↓; MgSO₄ (TdP): Ca²⁺ entry and EAD ↓. [[K1 s. 256]]',
    };
    let cls = 'I', sub = 'ad', prog = 1, fromV = baseV, fromA = baseA, curV = baseV, curA = baseA;
    const tgt = () => { const c = CL[cls]; if (cls === 'V') { const u = SUB[sub]; return { v: u.v, a: u.a }; } return { v: c.v, a: c.a }; };
    el.innerHTML = `${seg('Vaughan Williams class', 'c', Object.keys(CL).map((k) => [k, k]), cls)}<div class="f57-sub" hidden>${seg('Class V drug', 's', [['ad', 'Adenosine'], ['dg', 'Digoxin'], ['mg', 'MgSO₄']], sub)}</div><div class="f57-host"></div><div class="f57-ctl"><output class="f57-chip"></output></div><dl class="kv f57-kv"></dl>`;
    const host = el.querySelector('.f57-host'), kv = el.querySelector('.f57-kv'), chip = el.querySelector('.f57-chip'), subEl = el.querySelector('.f57-sub');
    const K = prep(el, () => draw());
    function draw() {
      const n = K.narrow, W = n ? 360 : 680, H = n ? 520 : 320, c = CL[cls];
      const px = n ? [[44, 346, 28, 200], [44, 346, 296, 468]] : [[44, 326, 40, 232], [380, 660, 40, 232]];
      let s = svgOpen(W, H, 'Effect of the selected antiarrhythmic class on the action potential of the ventricular myocyte and AV node; baseline curve faint, drug curve highlighted', n);
      const draws = [[px[0], 400, baseV, curV, VE, 'Ventricular myocyte', [0, -90]], [px[1], 800, baseA, curA, AVt, 'AV node', [0, -40, -60]]];
      draws.forEach(([[xa, xb, ya0, ya1], tmax, b, d, ts, title, ticks], i) => {
        const X = lin(0, tmax, xa, xb), Y = lin(30, -100, ya0, ya1);
        s += tx(xa, ya0 - 12, title, { b: 1, c: '--ink' });
        ticks.forEach((v) => { s += ln(xa, Y(v), xb, Y(v), '--line', 1) + tx(xa - 5, Y(v) + 4, String(v).replace('-', '−'), { a: 'end' }); });
        for (let t = 0; t <= tmax; t += tmax / 4) s += tx(X(t), ya1 + 18, String(t), { a: 'middle' });
        s += tx(xb, ya1 + 34, 'ms', { a: 'end' });
        s += pa(P(b.map((v, k) => [X(ts[k]), Y(v)])), '--line', 1.5, { d: '4 3' });
        s += pa(P(d.map((v, k) => [X(ts[k]), Y(v)])), '--accent', 2.8);
        if (i === 0 && c.erp && cls !== 'V') {
          s += ln(X(260), ya1 - 40, X(260), ya1, '--muted', 1, '3 3');
          s += rc(X(0), ya1 + 38, X(Math.min(c.erp, 400)) - X(0), 8, '--accent', null, 2) + tx(X(Math.min(c.erp, 400)) + 6, ya1 + 46, 'ERP', { c: '--ink', b: 1 });
        }
        if (i === 0 && cls === 'V' && sub === 'mg') {
          s += tx(X(155), Y(26) - 2, 'EAD', { a: 'middle', c: '--crit', b: 1 });
          s += ln(X(135), Y(18), X(175), Y(-6), '--crit', 2.5) + ln(X(135), Y(-6), X(175), Y(18), '--crit', 2.5);
        }
      });
      host.innerHTML = s + '</svg>';
      subEl.hidden = cls !== 'V';
      const lbl = cls === 'V' ? SUB[sub].lbl : c.lbl;
      chip.textContent = lbl || 'Select a subclass';
      const r = c.row;
      let rows = `<dt>Class</dt><dd>${cls}${cls === 'V' ? ' · ' + SUB[sub].row[0] : ''}</dd><dt>Mechanism</dt><dd>${cls === 'V' ? 'others' : r[0]}</dd>`;
      if (cls === 'V') rows += `<dt>Use</dt><dd>${SUB[sub].row[1]}</dd><dt>Effect</dt><dd>${SUB[sub].row[2]}</dd>`;
      else rows += `<dt>Example</dt><dd>${r[1]}</dd>` + (r[2] !== '—' ? `<dt>Use</dt><dd>${r[2]}</dd>` : '') + `<dt>Effect</dt><dd>${r[3]}</dd>`;
      kv.innerHTML = rows;
    }
    const go = () => { const t = tgt(); fromV = curV; fromA = curA; if (RM) { curV = t.v; curA = t.a; draw(); } else prog = 0; };
    el.querySelectorAll('[data-c]').forEach((b) => b.addEventListener('click', () => { cls = b.dataset.c; setSeg(el, 'c', cls); if (AC[cls]) K.setCap(AC[cls]); else K.defCap(); go(); if (RM) draw(); else draw(); }));
    el.querySelectorAll('[data-s]').forEach((b) => b.addEventListener('click', () => { sub = b.dataset.s; setSeg(el, 's', sub); go(); draw(); }));
    draw();
    const stop = ticker(el, (dt) => {
      if (prog >= 1) return;
      prog = Math.min(1, prog + dt / 0.4);
      const e = ease(prog), t = tgt();
      curV = t.v.map((v, i) => lerp(fromV[i], v, e)); curA = t.a.map((v, i) => lerp(fromA[i], v, e));
      draw();
    });
    return () => { stop(); K.stop(); };
  };

  /* =====================================================================
     6 · f57_pace · SA düğümde bir döngü
     ===================================================================== */
  VIZ.f57_pace = (el) => {
    const CYC = 500, TOT = 1000;
    const V = (t) => {
      const u = t % CYC;
      if (u < 230) return -60 + (10 * u) / 230;
      if (u < 330) return -50 + (10 * (u - 230)) / 100;
      if (u < 400) return -40 + 50 * Math.sin(((u - 330) / 70) * (Math.PI / 2));
      return -25 + 35 * Math.cos(((u - 400) / 100) * Math.PI);
    };
    const AD = ['Early phase 4', 'Late phase 4', 'Phase 0', 'Phase 3'];
    const AC = [
      null,
      '<b>−50 mV · T-type Ca²⁺ channels open.</b> Ca²⁺ entering the ICF (≈ 500 nmol/L) from the ECF (≈ 1.2 mmol/L) accelerates depolarisation; the membrane reaches the −40 mV threshold. [[K1 s. 256–257]]',
      '<b>Phase 0 · L-type Ca²⁺ channels open.</b> After threshold, Ca²⁺ entry produces the upstroke. [[K1 s. 257]]',
      '<b>Phase 3 · HCN and Ca²⁺ channels close, voltage-gated K⁺ channels open.</b> The membrane returns to −60 mV; hyperpolarisation reopens HCN channels and the cycle repeats. The slope of phase 4 determines HR: automaticity. [[K1 s. 256–257]]',
    ];
    const REP = [110, 280, 365, 450];
    const ROWS = [['HCN (Na⁺ in > K⁺ out)', '--c-basic', 0, 330], ['T-type Ca²⁺', '--warn', 230, 330], ['L-type Ca²⁺', '--warn', 330, 400], ['Voltage-gated K⁺', '--ok', 400, 500]];
    const stepOf = (u) => (u < 230 ? 0 : u < 330 ? 1 : u < 400 ? 2 : 3);
    let tcur = 110, playing = false, step = 0, lastS = -1;
    el.innerHTML = `<div class="f57-host"></div><div class="f57-ctl"><button type="button" class="btn ghost f57-bt" data-a="geri">Back</button><span class="f57-sayac"></span><button type="button" class="btn ghost f57-bt" data-a="ileri">Next</button><button type="button" class="btn f57-bt" data-a="oynat"></button></div>`;
    const host = el.querySelector('.f57-host'), sayac = el.querySelector('.f57-sayac'), oy = el.querySelector('[data-a=oynat]');
    if (RM) oy.style.display = 'none';
    const K = prep(el, () => draw());
    function draw() {
      const n = K.narrow, W = n ? 360 : 680, H = n ? 440 : 380, x0 = n ? 44 : 60, x1 = n ? 348 : 650;
      const X = lin(0, TOT, x0, x1), ya0 = n ? 16 : 18, ya1 = n ? 200 : 205, Y = lin(20, -80, ya0, ya1);
      const u = tcur % CYC, st = stepOf(u);
      let s = svgOpen(W, H, 'SA node action potential over two cycles; below it, the intervals during which HCN, T-type Ca²⁺, L-type Ca²⁺ and K⁺ channels stay open; time cursor', n);
      [20, 0, -20, -40, -60, -80].forEach((v) => { s += ln(x0, Y(v), x1, Y(v), '--line', 1) + tx(x0 - 5, Y(v) + 4, String(v).replace('-', '−'), { a: 'end' }); });
      s += ln(x0, Y(-40), x1, Y(-40), '--crit', 1, '5 4') + ln(x0, Y(-60), x1, Y(-60), '--muted', 1, '5 4');
      s += tx(x1, Y(-40) - 5, 'Threshold ≈ −40 mV', { a: 'end', c: '--crit' }) + tx(x1, Y(-60) + 15, '−60 mV', { a: 'end' });
      s += pa(P(sample(V, 0, TOT, 4).map(([t, v]) => [X(t), Y(v)])), '--ink', 2.5);
      [0, CYC].forEach((o) => { s += num(4, X(o + 120), Y(-60) - 24, st === 0 || st === 1) + num(0, X(o + 365) - 17, Y(-20), st === 2) + num(3, X(o + 450) + 17, Y(-20), st === 3); });
      const cy = Y(V(tcur));
      // kanal çizelgesi
      const r0 = n ? 232 : 236, dy = n ? 40 : 34;
      ROWS.forEach(([ad, c, a, b], i) => {
        const y = r0 + i * dy, on = u >= a && u < b;
        s += tx(x0, y, ad, { c: on ? '--ink' : '--muted', b: on ? 1 : 0 }) + ln(x0, y + 15, x1, y + 15, '--line', 1);
        [0, CYC].forEach((o) => { s += rc(X(o + a), y + 6, X(o + b) - X(o + a), 11, c, null, 3, `opacity="${i === 1 ? 0.6 : 1}"`); });
        if (on) s += rc(x0 - 2, y - 14, x1 - x0 + 4, 34, null, '--accent', 6);
      });
      const ye = r0 + 4 * dy - 4;
      for (let t = 0; t <= TOT; t += 250) s += tx(X(t), ye + 14, String(t), { a: 'middle' });
      s += tx(x1, ye + 32, 'ms (representative)', { a: 'end' });
      s += `<line x1="${f1(X(tcur))}" y1="${ya0}" x2="${f1(X(tcur))}" y2="${ye - 6}" style="stroke:var(--accent);stroke-width:1.6"/>` + ci(X(tcur), cy, 5, '--accent', '--paper');
      if (!n) {
        const ix = 74, iy = 24, ar = (cx, dir, w, c) => `<line x1="${ix + cx}" y1="${dir > 0 ? iy + 18 : iy + 58}" x2="${ix + cx}" y2="${dir > 0 ? iy + 56 : iy + 20}" style="stroke:var(${c});stroke-width:${w}"/>` + pa(`M${ix + cx - 5} ${dir > 0 ? iy + 49 : iy + 27} L${ix + cx} ${dir > 0 ? iy + 56 : iy + 20} L${ix + cx + 5} ${dir > 0 ? iy + 49 : iy + 27}`, c, 2);
        s += rc(ix, iy, 132, 70, '--paper', '--line', 6) + rc(ix + 6, iy + 32, 120, 8, '--chip', '--muted', 3);
        let a = '';
        if (u < 330) a += ar(30, 1, 4, '--c-basic') + ar(52, -1, 1.5, '--ok');
        if (u >= 230 && u < 330) a += ar(78, 1, 3, '--warn');
        if (u >= 330 && u < 400) a += ar(78, 1, 5.5, '--warn');
        if (u >= 400) a += ar(104, -1, 5, '--ok');
        s += a + tx(ix + 128, iy + 14, 'ECF', { a: 'end', s: 11 }) + tx(ix + 128, iy + 64, 'ICF', { a: 'end', s: 11 });
      }
      host.innerHTML = s + '</svg>';
      sayac.textContent = `${AD[st]} · ${st + 1} / 4`;
      oy.textContent = playing ? 'Pause' : 'Play';
      return st;
    }
    const capUpd = (st) => { if (st !== lastS) { lastS = st; step = st; if (st === 0) K.defCap(); else K.setCap(AC[st]); } };
    const goStep = (i) => { step = clamp(i, 0, 3); tcur = REP[step]; capUpd(draw()); };
    el.querySelector('[data-a=geri]').addEventListener('click', () => { playing = false; goStep(step - 1); });
    el.querySelector('[data-a=ileri]').addEventListener('click', () => { playing = false; goStep(step + 1); });
    oy.addEventListener('click', () => { playing = !playing; draw(); });
    draw();
    const stop = ticker(el, (dt) => { if (!playing) return; tcur = (tcur + dt * (CYC / 4)) % TOT; capUpd(draw()); });
    return () => { stop(); K.stop(); };
  };

  /* =====================================================================
     7 · f57_iletim · SA düğümden miyosite
     ===================================================================== */
  VIZ.f57_iletim = (el) => {
    const END = 3.4;
    let t = RM ? 3.5 : 0, playing = !RM, sel = '', kent = false;
    const AC = {
      sa: null,
      ic: '<b>Internodal tracts.</b> The anterior (Bachmann; also to the left atrium via Bachmann\'s bundle), middle (Wenckebach) and posterior (Thorel) tracts carry the impulse to the AV node. [[K1 s. 257]]',
      av: '<b>AV node.</b> The only physiological pathway between the atria and ventricles. It delays conduction and gives the atria time to contract; this delay accounts for most of the PR interval. [[K1 s. 257]]',
      an: '<b>Annulus fibrosus.</b> Electrically insulates the atrioventricular junction other than at the AV node. [[K1 s. 257]]',
      his: '<b>Bundle of His.</b> Divides into right and left bundle branches shortly after the AV node; the left branch divides into the left anterior and left posterior fascicles. [[K1 s. 257]]',
      pk: '<b>Purkinje fibres.</b> Rapidly spread the impulse to both ventricles and synchronise contraction; they end just beneath the endocardium. [[K1 s. 257]]',
      my: '<b>Myocytes.</b> After the Purkinje fibres, myocytes continue conduction: intercalated discs provide mechanical coupling and the adjacent gap junctions provide electrical coupling; together they contract as a functional syncytium. [[K1 s. 257–258]]',
    };
    const KENT = '<b>Bundle of Kent.</b> A congenital accessory pathway lets the impulse bypass the AV node: Wolff–Parkinson–White syndrome. Similar pathways within the AV node cause AV nodal re-entrant tachycardia. [[K1 s. 257]]';
    el.innerHTML = `<div class="f57-host"></div><div class="f57-ctl"><button type="button" class="btn f57-bt" data-a="oynat"></button><button type="button" class="btn ghost f57-bt" data-a="kent" aria-pressed="false">Bundle of Kent</button></div><ul class="f57-leg"><li><b>Internodal tracts:</b> anterior · Bachmann, middle · Wenckebach, posterior · Thorel</li><li><b>CS:</b> coronary sinus opening · <b>SVC:</b> superior vena cava</li></ul>`;
    const host = el.querySelector('.f57-host'), oy = el.querySelector('[data-a=oynat]'), kb = el.querySelector('[data-a=kent]');
    if (RM) oy.style.display = 'none';
    const K = prep(el, () => draw());
    const HEART = 'M200 30 C150 8 40 20 34 110 C30 190 90 270 200 330 C310 270 370 190 366 110 C360 20 250 8 200 30 Z';
    function draw() {
      const n = K.narrow, W = n ? 360 : 640, H = n ? 540 : 420, hs = n ? 0.88 : 1, fs = n ? 14 : 12.5;
      const p = (a, b) => clamp((t - a) / (b - a), 0, 1);
      const sh = (k) => (sel === k ? ' f57-sel' : '');
      const all = (k) => sel === k;
      const cp = (d, w, pp, k) => `<path d="${d}" pathLength="1" class="f57-cp${sh(k)}" style="fill:none;stroke:var(--muted);opacity:.5;stroke-width:${w}"/>` + (pp > 0 ? `<path d="${d}" pathLength="1" style="stroke:var(--accent);stroke-width:${w};stroke-dasharray:${pp.toFixed(3)} 1.01;fill:none;stroke-linecap:round"/>` : '') + `<path d="${d}" data-k="${k}" class="f57-hitp" style="stroke:transparent;stroke-width:16;fill:none;cursor:pointer"/>`;
      const pIn = p(0.1, 0.6), pBach = p(0.15, 0.6), pHis = p(1.4, 1.6), pBr = p(1.6, 1.9), pPk = p(1.9, 2.2), pMy = p(2.2, 2.8);
      const avPulse = t >= 0.6 && t < 1.4 ? 0.5 + 0.5 * Math.sin(t * 14) : t >= 1.4 ? 1 : 0;
      const atr = p(0.2, 0.6), ven = p(2.0, 2.4);
      const halo = (x, y, s, o = {}) => `<text x="${x}" y="${y}" class="f57-t f57-halo" text-anchor="${o.a || 'start'}" style="font-size:${fs}px;fill:var(${o.c || '--ink'})">${s}</text>`;
      let h = `<defs><clipPath id="f57-hc"><path d="${HEART}"/></clipPath></defs>`;
      h += `<g clip-path="url(#f57-hc)"><rect x="0" y="0" width="400" height="160" style="fill:var(--crit-soft);opacity:.55"/><rect x="0" y="0" width="400" height="160" style="fill:var(--accent-soft);opacity:${atr.toFixed(2)}"/><rect x="0" y="160" width="400" height="180" style="fill:var(--crit-soft);opacity:.55"/><rect x="0" y="160" width="400" height="180" style="fill:var(--accent-soft);opacity:${ven.toFixed(2)}"/>`;
      if (kent) h += `<ellipse cx="316" cy="190" rx="34" ry="24" style="fill:var(--accent);opacity:${(0.5 * p(0.75, 0.95)).toFixed(2)}"/>`;
      h += '</g>' + `<path d="${HEART}" style="fill:none;stroke:var(--muted);stroke-width:1.8"/>`;
      h += ln(200, 24, 200, 150, '--line', 1.4) + ln(200, 168, 200, 326, '--line', 1.4);
      h += `<g data-k="an" class="f57-hitg${sh('an')}" style="cursor:pointer"><rect x="24" y="150" width="352" height="18" rx="4" style="fill:var(--chip);stroke:var(--muted);stroke-width:${all('an') ? 3 : 1.2}"/></g>`;
      h += `<text x="30" y="163" class="f57-t" style="font-size:${n ? 12 : 11.5}px;fill:var(--ink)">Annulus fibrosus</text><text x="216" y="163" class="f57-t" style="font-size:${n ? 12 : 11.5}px;fill:var(--ink)">(insulating)</text>`;
      h += `<rect x="82" y="2" width="22" height="30" rx="4" style="fill:var(--paper);stroke:var(--muted)"/>` + halo(110, 16, 'SVC');
      h += cp('M112 54 C150 38 180 58 186 132', 3, pIn, 'ic') + cp('M150 44 C200 28 260 32 300 62', 3, pBach, 'ic') + cp('M110 68 C130 100 160 108 176 132', 3, pIn, 'ic') + cp('M100 72 C98 104 120 128 166 138', 3, pIn, 'ic');
      h += `<ellipse data-k="sa" cx="92" cy="62" rx="24" ry="11" class="f57-nd${sh('sa')}" style="fill:${t > 0.02 ? 'var(--accent)' : 'var(--accent-soft)'};stroke:var(--accent);stroke-width:${all('sa') ? 4 : 2};cursor:pointer"/>` + halo(92, 49, 'SA node', { a: 'middle' });
      h += `<ellipse data-k="av" cx="180" cy="139" rx="18" ry="9" class="f57-nd${sh('av')}" style="fill:var(--accent);fill-opacity:${(0.18 + 0.82 * avPulse).toFixed(2)};stroke:var(--accent);stroke-width:${all('av') ? 4 : 2};cursor:pointer"/>` + halo(214, 134, 'AV node');
      h += ci(140, 128, 4.5, '--paper', '--muted') + halo(126, 128, 'KS', { a: 'end', c: '--muted' });
      h += cp('M184 148 L196 198', 5, pHis, 'his') + halo(206, 196, 'Bundle of His');
      h += cp('M196 198 C170 228 140 260 122 296', 3.5, pBr, 'his') + cp('M200 198 L256 228', 3.5, pBr, 'his') + cp('M256 228 C290 238 330 262 336 296', 3, pBr, 'his') + cp('M256 228 C262 262 262 290 250 306', 3, pBr, 'his');
      h += halo(48, 244, 'Right branch') + halo(228, 214, 'Left branch') + halo(366, 262, 'Left anterior', { a: 'end' }) + halo(366, 278, 'fascicle', { a: 'end' }) + halo(246, 322, 'Left posterior fascicle', { a: 'end' });
      ['M122 296 C98 270 84 240 76 204', 'M122 296 C150 308 178 314 198 320', 'M100 268 L70 262', 'M92 240 L62 232', 'M336 296 C330 262 330 226 334 196', 'M336 296 C300 312 250 318 200 322', 'M250 306 C232 316 214 320 200 322', 'M330 262 L352 254', 'M333 226 L356 218'].forEach((d) => { h += cp(d, 1.8, pPk, 'pk'); });
      h += halo(66, 192, 'Purkinje', { c: '--c-basic' });
      if (kent) h += `<path d="M334 144 L334 176" style="stroke:var(--crit);stroke-width:6;stroke-linecap:round"/>` + halo(356, 194, 'Bundle of Kent', { a: 'end', c: '--crit' });
      // büyüteç
      const mx = n ? 180 : 530, my = n ? 392 : 244, mr = n ? 62 : 80, hx = n ? 330 : 342, hy = n ? 280 : 266;
      return { h, n, W, H, hs, fs, mx, my, mr, hx, hy, pMy, p, sh, all, ven };
    }
    function render() {
      const d = draw(), { h, n, W, H, hs, mx, my, mr, pMy } = d;
      const hox = n ? 4 : 10, hoy = n ? 6 : 6;
      let s = svgOpen(W, H, 'Conducting system of the heart: order of the impulse from the SA node to the internodal tracts, AV node, bundle of His, bundle branches, Purkinje fibres and myocytes', n);
      s += `<g transform="translate(${hox} ${hoy}) scale(${hs})">${h}</g>`;
      // büyüteç
      const gx = (n ? 330 : 342) * hs + hox, gy = (n ? 280 : 266) * hs + hoy;
      s += ln(gx, gy, mx + (n ? 0 : -mr), n ? my - mr : my, '--muted', 1, '4 3');
      s += `<defs><clipPath id="f57-mc"><circle cx="${mx}" cy="${my}" r="${mr}"/></clipPath></defs><g data-k="my" style="cursor:pointer"><circle cx="${mx}" cy="${my}" r="${mr}" style="fill:var(--paper);stroke:var(--muted);stroke-width:${sel === 'my' ? 4 : 2}"/><g clip-path="url(#f57-mc)">`;
      const cw = mr * 0.78, ch = mr * 0.62;
      s += rc(mx - mr * 0.05 - cw - 6, my - ch / 2, cw, ch, '--crit-soft', '--line', 8) + rc(mx + mr * 0.05 + 6, my - ch / 2, cw, ch, '--crit-soft', '--line', 8);
      s += pa(`M${mx - 4} ${my - ch / 2 - 8} l 8 ${ch / 4 + 3} l -8 ${ch / 4 + 3} l 8 ${ch / 4 + 3} l -8 ${ch / 4 + 3} l 8 ${ch / 4 + 3}`, '--ink', 2.2);
      s += rc(mx - 12, my - 5, 24, 10, '--paper', '--c-basic', 2);
      const dp = clamp((t - 2.2) / 0.6, 0, 1), dx = lerp(mx - mr * 0.55, mx + mr * 0.55, ease(dp));
      s += ci(dx, my, 4.5, '--warn', '--paper', `opacity="${dp > 0 && dp < 1 || RM || t >= 2.8 ? 1 : 0.0}"`);
      s += `</g></g>`;
      s += tx(mx, my + mr + 18, 'Intercalated disc', { a: 'middle', c: '--ink' }) + tx(mx, my + mr + 34, 'gap junction', { a: 'middle', c: '--ink' });
      // zaman çubuğu
      const by = n ? 506 : 372, bx0 = n ? 8 : 10, bw = n ? 344 : 620;
      const prop = kent ? [0.2, 0.14, 0.66] : [0.18, 0.46, 0.36];
      const lab = ['P', n ? 'PR delay' : 'AV delay within the PR interval', 'QRS'];
      const act = [t >= 0.1 && t < 0.7, t >= 0.7 && t < 1.5, t >= 1.5 && t < 2.5];
      let xx = bx0;
      prop.forEach((q, i) => { const w = q * bw; s += rc(xx, by, w - 2, 22, act[i] ? '--accent-soft' : '--chip', act[i] ? '--accent' : '--line', 4) + tx(xx + (w - 2) / 2, by + 16, (w < 100 && i === 1 ? 'PR' : lab[i]), { a: 'middle', c: '--ink', b: act[i] ? 1 : 0 }); xx += w; });
      s += tx(bx0, by - 6, 'ECG components');
      host.innerHTML = s + '</svg>';
      host.querySelectorAll('[data-k]').forEach((e) => { e.addEventListener('pointerdown', (ev) => { ev.preventDefault(); pick(e.dataset.k); }); });
      oy.textContent = playing ? 'Pause' : 'Play';
    }
    function pick(k) {
      sel = k; playing = false;
      if (!RM) t = 3.5; else t = 3.5;
      if (AC[k]) K.setCap(AC[k]); else K.defCap();
      render();
    }
    oy.addEventListener('click', () => { if (RM) return; playing = !playing; if (playing) { sel = ''; if (t >= 3.4) t = 0; K.defCap(); } render(); });
    kb.addEventListener('click', () => { kent = !kent; kb.setAttribute('aria-pressed', String(kent)); kb.classList.toggle('on', kent); if (kent) K.setCap(KENT); else K.defCap(); if (!RM) { t = 0; playing = true; sel = ''; } render(); });
    render();
    const stop = ticker(el, (dt) => { if (!playing) return; t += dt; if (t > END + 1) t = 0; render(); });
    return () => { stop(); K.stop(); };
  };

  /* =====================================================================
     8 · f57_euk · Ca²⁺'un yolculuğu
     ===================================================================== */
  VIZ.f57_euk = (el) => {
    let mode = 'v', step = 0, playing = false, ph = 0, acc = 0, lvl = [0.1, 0], first = true;
    const AD = ['Depolarisation', 'L-type channel', 'Ca²⁺-induced Ca²⁺ release', 'Cross-bridge', 'Ca²⁺ removed', 'Relaxation'];
    const AC = [
      null,
      '<b>2 · L-type Ca²⁺ channel (DHPR) opens.</b> Ca²⁺ enters the sarcoplasm from the ECF. There is no physical link between the DHPR and RyR, unlike in skeletal muscle. [[K1 s. 258]]',
      '<b>3 · Ca²⁺-induced Ca²⁺ release.</b> The entering Ca²⁺ opens the RyR in the SR; the SR releases much more Ca²⁺. [[K1 s. 258]]',
      '<b>4 · Cross-bridge.</b> Ca²⁺ binds troponin C, tropomyosin rolls deeper into the actin groove, myosin binding sites are exposed; the myosin head pulls actin towards the centre of the sarcomere in the power stroke (ATP-dependent). [[K1 s. 258]]',
      '<b>5 · Ca²⁺ is removed.</b> SERCA takes Ca²⁺ back into the SR; PMCA pumps it out (primary active); the Na⁺/Ca²⁺ exchanger removes 1 Ca²⁺ against its gradient in exchange for 3 Na⁺ entering, powered by the low intracellular Na⁺ that the Na⁺/K⁺-ATPase maintains (secondary active). [[K1 s. 258]]',
      '<b>6 · Relaxation.</b> Ca²⁺ falls to ≈ 0.1 μmol/L and dissociates from troponin C; tropomyosin covers the binding sites again. Relaxation is also ATP-dependent. Contraction lasted ≈ 300 ms, from depolarisation to ≈ 50 ms after repolarisation. [[K1 s. 258]]',
    ];
    const ACa1 = '<b>1 · Depolarisation.</b> In the atrial myocyte, L-type channels lie in the surface membrane; invaginations called caveolae increase the membrane area. [[K1 s. 258]]';
    const LV = [[0.1, 0], [0.34, 0], [1, 0.1], [0.95, 1], [0.45, 0.6], [0.1, 0]];
    el.innerHTML = `<div class="f57-ctl">${seg('Cell type', 'm', [['v', 'Ventricular myocyte'], ['a', 'Atrial myocyte']], mode)}</div><div class="f57-host"></div><div class="f57-ctl"><button type="button" class="btn ghost f57-bt" data-a="geri">Back</button><span class="f57-sayac"></span><button type="button" class="btn ghost f57-bt" data-a="ileri">Next</button><button type="button" class="btn f57-bt" data-a="oynat"></button></div>`;
    const host = el.querySelector('.f57-host'), sayac = el.querySelector('.f57-sayac'), oy = el.querySelector('[data-a=oynat]');
    if (RM) oy.style.display = 'none';
    const K = prep(el, () => draw());
    const rnd = rndMk(11);
    const SPR = Array.from({ length: 12 }, () => [rnd(), rnd()]);
    const dot = (x, y, o = 1) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="4.2" style="fill:var(--warn);stroke:var(--paper);stroke-width:1" opacity="${o}"/>`;
    function draw() {
      const n = K.narrow, fs = n ? 14 : 12.5, W = n ? 360 : 680, H = n ? 470 : 400, sc = n ? 0.8 : 1, V = mode === 'v';
      const T = (x, y, str, o = {}) => tx(x, y, str, Object.assign({ s: fs }, o));
      const bound = step === 3 || step === 4, slide = step === 3 || step === 4 ? 16 : step === 5 ? 6 : 0;
      let g = '';
      g += T(10, 18, 'ECF · Ca²⁺ ≈ 1.2 mmol/L', { c: '--ink', b: 1 });
      // sarkolemma
      const memb = V ? 'M8 46 H190 M214 46 H442' : 'M8 46 H442';
      g += pa(memb, '--muted', 5);
      if (V) {
        g += pa('M190 46 V158 Q190 170 202 170 Q214 170 214 158 V46', '--muted', 4, { f: '--warn-soft' });
        g += rc(187, 96, 6, 18, '--warn', '--paper', 1) + rc(211, 96, 6, 18, '--warn', '--paper', 1);
        g += rc(144, 80, 36, 64, '--chip', '--muted', 14) + rc(224, 80, 36, 64, '--chip', '--muted', 14);
        g += rc(176, 98, 6, 18, '--warn', '--ink', 1) + rc(222, 98, 6, 18, '--warn', '--ink', 1);
        g += T(162, 116, 'SR', { a: 'middle', c: '--ink' }) + T(242, 116, 'SR', { a: 'middle', c: '--ink' });
        g += T(202, 192, 'T tubule', { a: 'middle', c: '--ink', b: 1 }) + T(202, 208, 'DHPR: L-type Ca²⁺ channel', { a: 'middle', c: '--warn' });
        g += T(242, 166, 'RyR', { a: 'middle', c: '--warn', b: 1 }) + ln(240, 148, 226, 118, '--warn', 1);
      } else {
        g += rc(197, 38, 10, 16, '--warn', '--paper', 1) + T(214, 34, 'DHPR (L-type)', { c: '--warn', s: fs });
        [96, 284, 340].forEach((cx) => { g += pa(`M${cx - 10} 48 Q${cx - 10} 62 ${cx} 62 Q${cx + 10} 62 ${cx + 10} 48`, '--muted', 2.5, { f: '--warn-soft' }); });
        g += T(96, 84, 'Caveola', { a: 'middle' });
        g += rc(150, 64, 38, 36, '--chip', '--muted', 14) + rc(216, 64, 38, 36, '--chip', '--muted', 14);
        g += rc(186, 72, 6, 18, '--warn', '--ink', 1) + rc(214, 72, 6, 18, '--warn', '--ink', 1);
        g += T(168, 86, 'SR', { a: 'middle', c: '--ink' }) + T(236, 86, 'SR', { a: 'middle', c: '--ink' });
        g += T(202, 122, 'RyR', { a: 'middle', c: '--warn', b: 1 });
      }
      // SERCA (sol SR altı)
      const sx = V ? 162 : 168, sy = V ? 146 : 100;
      g += rc(sx - 10, sy - 4, 20, 12, '--paper', '--ink', 3, '') + T(V ? 120 : 126, sy + 22, 'SERCA', { a: 'middle', c: '--ink', b: 1 }) + T(V ? 120 : 126, sy + 22 + fs + 2, '(ATP)', { a: 'middle' });
      // pompalar
      const pump = (x, l1, l2) => rc(x - 12, 34, 24, 24, '--chip', '--ink', 4) + T(x, 76, l1, { a: 'middle', c: '--ink', b: 1 }) + (l2 ? T(x, 76 + fs + 3, l2, { a: 'middle' }) : '');
      g += pump(284, 'PMCA', '(ATP)') + pump(350, 'Na⁺/Ca²⁺', n ? 'exch.' : 'exchanger') + `<rect x="416" y="34" width="24" height="24" rx="4" style="fill:var(--chip);stroke:var(--muted);opacity:.7"/>` + T(428, 76, 'Na⁺/K⁺', { a: 'middle', s: fs }) + T(428, 76 + fs + 3, 'ATPase', { a: 'middle' });
      // dalga (adım 1)
      if (step === 0) {
        const wp = V ? 'M8 46 H190 V158 Q190 170 202 170 Q214 170 214 158 V46 H442' : 'M8 46 H442';
        g += `<path d="${wp}" pathLength="1" style="fill:none;stroke:var(--accent);stroke-width:5;stroke-linecap:round;stroke-dasharray:${RM ? '1 0' : '0.18 0.82'};stroke-dashoffset:${RM ? 0 : -(ph % 1)}"/>`;
      }
      // sarkomer
      const cy = 304, dz = slide;
      g += T(225, 250, 'Thin filament: actin, tropomyosin, troponin C', { a: 'middle' }) + T(225, 366, 'Thick filament: myosin (heads)', { a: 'middle' });
      g += rc(130, cy - 7, 190, 14, '--ink', null, 3);
      const thin = (zx, ex, yy, dir) => {
        let o = ln(zx + dir * dz, yy - 14, zx + dir * dz, yy + 14, '--ink', 3) + ln(zx + dir * dz, yy, ex + dir * dz, yy, '--muted', 3.5);
        const ty = bound ? yy - 2 : yy + (yy < cy ? 5 : -5);
        o += pa(`M${zx + dir * dz} ${ty} Q${(zx + ex) / 2 + dir * dz} ${ty + (bound ? -4 : 4)} ${ex + dir * dz} ${ty}`, '--ink', 1.3, { op: 0.8 });
        for (let i = 0; i < 4; i++) { const x = zx + dir * (24 + i * 36) + dir * dz; o += ci(x, yy + (yy < cy ? -6 : 6), 4.4, bound ? '--warn' : '--paper', '--ink'); }
        return o;
      };
      [[40, 190, cy - 22, 1], [40, 190, cy + 22, 1], [410, 260, cy - 22, -1], [410, 260, cy + 22, -1]].forEach(([zx, ex, yy, dir]) => { g += thin(zx, ex, yy, dir); });
      [[150, 1], [178, 1], [206, 1], [244, -1], [272, -1], [300, -1]].forEach(([hx, dir]) => {
        [-1, 1].forEach((sd) => {
          const yy = cy + sd * 7, ty = cy + sd * 22;
          g += bound ? ln(hx, yy, hx + dir * 12, ty - sd * 3 + (sd < 0 ? 0 : 0), '--ink', 2.4) : ln(hx, yy, hx, yy + sd * 9, '--ink', 2.4);
        });
      });
      // Ca²⁺ noktaları
      let dots = '';
      const ph1 = RM ? 1 : ph % 1;
      const moving = (a, b, i, N) => { const f = RM ? 1 : (ph1 + i / N) % 1; const e = ease(f); return [lerp(a[0], b[0], e), lerp(a[1], b[1], e), f < 0.1 ? f * 10 : f > 0.9 ? (1 - f) * 10 : 1]; };
      if (step === 1) for (let i = 0; i < 6; i++) { const m = moving([202 + (i % 3 - 1) * 5, 20], V ? [202, 120 + (i % 2) * 6] : [202, 82 + (i % 2) * 8], i, 6); dots += dot(m[0], m[1], m[2]); }
      if (step === 2) for (let i = 0; i < 12; i++) { const sd = i % 2 ? 1 : -1, src = V ? [sd > 0 ? 226 : 180, 107] : [sd > 0 ? 214 : 192, 81]; const dst = [110 + SPR[i][0] * 240, (V ? 150 : 112) + SPR[i][1] * 80]; const m = moving(src, dst, i, 12); dots += dot(m[0], m[1], m[2]); }
      if (step === 4) for (let i = 0; i < 9; i++) { const tgt = i % 3 === 0 ? [sx, sy] : i % 3 === 1 ? [284, 56] : [350, 56]; const src = [110 + SPR[i][0] * 240, 160 + SPR[i][1] * 70]; const m = moving(src, tgt, i, 9); dots += dot(m[0], m[1], m[2]); }
      if (step === 5) for (let i = 0; i < 4; i++) dots += dot((V ? 152 : 160) + i * 7, V ? 92 + (i % 2) * 14 : 72 + (i % 2) * 12, 1);
      g += dots;
      // göstergeler
      const gc = lvl[0], gt = lvl[1];
      let out = svgOpen(W, H, 'Ca²⁺-induced Ca²⁺ release and the cross-bridge cycle: cell section, sarcomere, cytoplasmic Ca²⁺ level and tension indicators', n);
      out += `<g transform="scale(${sc})">${g}</g>`;
      const lab = (s, x, y, o) => tx(x, y, s, o);
      if (!n) {
        out += lab('Cytoplasmic Ca²⁺', 528, 40, { a: 'middle', c: '--ink', b: 1 }) + lab('Tension', 640, 40, { a: 'middle', c: '--ink', b: 1 });
        [[513, gc, '--warn'], [625, gt, '--crit']].forEach(([x, v, c]) => { out += rc(x, 56, 30, 270, '--chip', '--line', 4) + rc(x, 56 + 270 * (1 - v), 30, 270 * v, c, null, 4); });
        out += ln(543, 56 + 270 * 0.9, 556, 56 + 270 * 0.9, '--muted', 1.5) + lab('diastole', 560, 56 + 270 * 0.9 - 14, { c: '--muted' }) + lab('≈ 0.1', 560, 56 + 270 * 0.9 + 2, { c: '--muted' }) + lab('μmol/L', 560, 56 + 270 * 0.9 + 18, { c: '--muted' });
      } else {
        const by = 336;
        out += lab('Cytoplasmic Ca²⁺', 8, by + 15, { c: '--ink', b: 1 }) + lab('Tension', 8, by + 52, { c: '--ink', b: 1 });
        out += rc(150, by, 200, 22, '--chip', '--line', 4) + rc(150, by, 200 * gc, 22, '--warn', null, 4) + rc(150, by + 36, 200, 22, '--chip', '--line', 4) + rc(150, by + 36, 200 * gt, 22, '--crit', null, 4);
        out += ln(150 + 200 * 0.1, by - 4, 150 + 200 * 0.1, by + 26, '--muted', 1, '3 3') + lab('diastole ≈ 0.1 μmol/L', 350, by + 80, { a: 'end' });
      }
      host.innerHTML = out + '</svg>';
      sayac.textContent = `${step + 1} / 6 · ${AD[step]}`;
      oy.textContent = playing ? 'Pause' : step === 5 ? 'Restart' : 'Play';
    }
    const setCapStep = () => { if (step === 0) { if (mode === 'a') K.setCap(ACa1); else K.defCap(); } else K.setCap(AC[step]); };
    const goStep = (i) => { step = clamp(i, 0, 5); setCapStep(); acc = 0; if (RM) { lvl = LV[step].slice(); first = false; } draw(); };
    el.querySelector('[data-a=geri]').addEventListener('click', () => { playing = false; goStep(step - 1); });
    el.querySelector('[data-a=ileri]').addEventListener('click', () => { playing = false; goStep(step + 1); });
    oy.addEventListener('click', () => { if (playing) playing = false; else { if (step === 5) goStep(0); playing = true; acc = 0; } draw(); });
    el.querySelectorAll('[data-m]').forEach((b) => b.addEventListener('click', () => { mode = b.dataset.m; setSeg(el, 'm', mode); setCapStep(); draw(); }));
    lvl = LV[0].slice();
    draw();
    const stop = ticker(el, (dt) => {
      ph += dt * 0.7;
      const tg = LV[step], k = Math.min(1, dt * 3);
      const dl = tg[0] - lvl[0], dt2 = tg[1] - lvl[1];
      if (!RM) { lvl[0] += dl * k; lvl[1] += dt2 * k; }
      if (playing) { acc += dt; if (acc >= 2.5) { acc = 0; if (step < 5) { step++; setCapStep(); } else playing = false; } }
      if (RM && !playing) return;
      draw();
    });
    return () => { stop(); K.stop(); };
  };

  /* =====================================================================
     9 · f57_ots · vagus ve sempatik
     ===================================================================== */
  VIZ.f57_ots = (el) => {
    const ST = {
      ic: { ad: 'No vagal input (intrinsic)', vs: -60, C: 0.571, p3: 0.1, c: '--ink', hr: '90–120/min', es: 'slope ↑' },
      rest: { ad: 'Rest (vagal tone)', vs: -60, C: 0.857, p3: 0.1, c: '--ink', hr: '60–80/min', es: 'slope' },
      vag: { ad: 'Strong vagal stimulation', vs: -70, C: 1.333, p3: 0.1, c: '--accent', hr: 'HR ↓', es: 'slope ↓' },
      sym: { ad: 'Sympathetic', vs: -60, C: 0.5, p3: 0.08, c: '--c-clin', hr: 'HR ↑', es: 'slope ↑↑' },
    };
    const AC = {
      rest: null,
      ic: '<b>No vagal input.</b> Without nervous influence the SA node fires at its intrinsic rate, 90–120/min. [[K1 s. 259]]',
      vag: '<b>Strong vagal stimulation.</b> Gαi lowers cAMP, so Na⁺ entry through HCN and the slope decrease; K⁺ channels opened by Gβγ hyperpolarise the membrane. The AV delay also lengthens. [[K1 s. 259–260]]',
      sym: '<b>Sympathetic stimulation.</b> β1 → cAMP: HCN opens more, the slope increases and threshold is reached sooner. PKA also increases Ca²⁺ entry (inotropy), the delayed rectifier K⁺ current (short APD) and AV conduction. [[K1 s. 259–260]]',
    };
    const AVC = '<b>If AV conduction stops.</b> Strong parasympathetic activity can stop AV conduction completely; pacemaker cells in the bundle of His and Purkinje system fire at 15–40/min: ventricular escape rhythm. [[K1 s. 259]]';
    const CH = {
      ic: [['No innervation'], ['HCN automaticity']],
      rest: 'v', vag: 'v',
      sym: 's',
    };
    const chain = (k) => {
      const b = (t, c = '') => `<span class="f57-bx ${c}">${t}</span>`, ar = '<i aria-hidden="true">→</i>';
      if (k === 'ic') return `<div class="f57-row">${b('No innervation')}${ar}${b('HCN automaticity')}</div>`;
      if (k === 'sym') return `<div class="f57-row">${b('Noradrenaline / adrenaline', 'sy')}${ar}${b('β1', 'sy')}${ar}${b('cAMP ↑, PKA ↑', 'sy')}</div><div class="f57-row f57-br"><div>${b('HCN ↑ → slope ↑ (HR ↑)', 'sy')}</div><div>${b('L-type Ca²⁺ channel phosphorylation → inotropy ↑', 'sy')}</div><div>${b('Delayed rectifier K⁺ ↑ → APD ↓', 'sy')}</div><div>${b('AV conduction ↑', 'sy')}</div></div>`;
      return `<div class="f57-row">${b('ACh', 'va')}${ar}${b('Gi-coupled receptor', 'va')}</div><div class="f57-row f57-br"><div>${b('Gαi → adenylate cyclase ↓ → cAMP ↓ → HCN ↓ → slope ↓', 'va')}</div><div>${b('Gβγ → G protein-coupled Kir ↑ → K⁺ efflux → hyperpolarisation', 'va')}</div></div>`;
    };
    let sel = 'rest', av = false, prog = 1, tcur = 0;
    let cur = { vs: -60, C: 0.857, p3: 0.1 }, from = cur;
    el.innerHTML = `<div class="f57-ctl">${seg('Autonomic state', 'd', Object.keys(ST).map((k) => [k, ST[k].ad]), sel)}<button type="button" class="btn ghost f57-bt" data-a="av" aria-pressed="false">If AV conduction stops</button></div><div class="f57-host"></div><div class="f57-ctl"><span class="f57-hr" aria-live="polite"></span></div><div class="f57-zincir" aria-label="Mechanism chain"></div>`;
    const host = el.querySelector('.f57-host'), hrEl = el.querySelector('.f57-hr'), zin = el.querySelector('.f57-zincir'), avb = el.querySelector('[data-a=av]');
    const K = prep(el, () => draw());
    const fn = (q) => (t) => {
      const u = t % q.C, p0 = 0.07, p4 = q.C - p0 - q.p3;
      if (u < p4) return q.vs + (-40 - q.vs) * Math.pow(u / p4, 1.3);
      if (u < p4 + p0) return -40 + 50 * Math.sin(((u - p4) / p0) * (Math.PI / 2));
      return 10 + ((q.vs - 10) * (1 - Math.cos(Math.PI * ((u - p4 - p0) / q.p3)))) / 2;
    };
    function draw() {
      const n = K.narrow, W = n ? 360 : 680, x0 = n ? 44 : 60, x1 = W - 14, ya0 = 22, ya1 = av ? (n ? 190 : 176) : (n ? 230 : 226), H = (av ? (n ? 310 : 300) : (n ? 280 : 278));
      const X = lin(0, 3, x0, x1), Y = lin(20, -80, ya0, ya1);
      let s = svgOpen(W, H, 'SA node action potential over 3 seconds; phase 4 slope and rate in the selected autonomic state compared with the resting curve', n);
      [20, 0, -40, -60, -80].forEach((v) => { s += ln(x0, Y(v), x1, Y(v), '--line', 1) + tx(x0 - 5, Y(v) + 4, String(v).replace('-', '−'), { a: 'end' }); });
      s += ln(x0, Y(-40), x1, Y(-40), '--crit', 1, '5 4') + tx(x1, Y(-40) - 5, 'Threshold −40 mV', { a: 'end', c: '--crit' });
      for (let t = 0; t <= 3; t += 0.5) s += tx(X(t), ya1 + 18, String(t), { a: 'middle' });
      s += tx(x1, ya1 + 34, 's', { a: 'end' }) + tx(x0, 12, 'mV');
      const base = fn(ST.rest);
      if (sel !== 'rest') s += pa(P(sample(base, 0, 3, 0.01).map(([t, v]) => [X(t), Y(v)])), '--muted', 1.5, { d: '5 4' });
      const f = fn(cur), col = ST[sel].c;
      s += pa(P(sample(f, 0, 3, 0.01).map(([t, v]) => [X(t), Y(v)])), col, 2.8);
      // eğim etiketi
      const t1 = cur.C * 0.3, v1 = f(t1);
      s += tx(X(t1) - 8, Y(v1) - 14, ST[sel].es, { a: 'end', c: col === '--ink' ? '--ink' : col, b: 1 });
      if (sel === 'vag') s += tx(x1, Y(-70) + 16, '−70 mV (hyperpolarised)', { a: 'end', c: '--accent' });
      if (!RM) s += ci(X(tcur), Y(f(tcur)), 5.5, col === '--ink' ? '--ink' : col, '--paper');
      if (av) {
        const sy = ya1 + 40, sh = 44;
        s += rc(x0, sy, x1 - x0, sh, '--paper', '--line', 6) + tx(x0 + 4, sy - 5, 'Ventricle', { c: '--ink', b: 1 }) + ln(x0, sy + sh - 8, x1, sy + sh - 8, '--line', 1);
        [0.45, 2.45].forEach((t) => { s += pa(`M${f1(X(t))} ${sy + sh - 8} L${f1(X(t) + 3)} ${sy + 6} L${f1(X(t) + 9)} ${sy + 6} L${f1(X(t) + 12)} ${sy + sh - 8}`, '--crit', 2.4); });
        s += tx(x1 - 4, sy + 18, 'Ventricular escape rhythm 15–40/min', { a: 'end', c: '--crit', b: 1 });
        s += tx(x0, 12, '', {}) + tx(x1, 12, 'SA node (atrial) rate continues', { a: 'end' });
      }
      host.innerHTML = s + '</svg>';
      hrEl.textContent = av ? 'Ventricle ≈ 15–40/min (escape)' : 'HR  ' + ST[sel].hr;
    }
    const zinc = () => { zin.innerHTML = chain(sel === 'ic' ? 'ic' : sel === 'sym' ? 'sym' : 'v'); zin.querySelectorAll('.f57-bx').forEach((b, i) => { if (!RM) b.style.animationDelay = i * 250 + 'ms'; else b.style.animation = 'none'; }); };
    el.querySelectorAll('[data-d]').forEach((b) => b.addEventListener('click', () => {
      sel = b.dataset.d; setSeg(el, 'd', sel); av = false; avb.setAttribute('aria-pressed', 'false');
      if (AC[sel]) K.setCap(AC[sel]); else K.defCap();
      from = cur; if (RM) { cur = { vs: ST[sel].vs, C: ST[sel].C, p3: ST[sel].p3 }; } else prog = 0;
      zinc(); draw();
    }));
    avb.addEventListener('click', () => { av = !av; avb.setAttribute('aria-pressed', String(av)); if (av) K.setCap(AVC); else if (AC[sel]) K.setCap(AC[sel]); else K.defCap(); draw(); });
    zinc(); draw();
    const stop = ticker(el, (dt) => {
      let ch = false;
      if (prog < 1) { prog = Math.min(1, prog + dt / 0.5); const e = ease(prog), q = ST[sel]; cur = { vs: lerp(from.vs, q.vs, e), C: lerp(from.C, q.C, e), p3: lerp(from.p3, q.p3, e) }; ch = true; }
      if (!RM) { tcur = (tcur + dt) % 3; ch = true; }
      if (ch) draw();
    });
    return () => { stop(); K.stop(); };
  };

  /* =====================================================================
     10 · f57_lat · plazma derişimi ve toksisite
     ===================================================================== */
  VIZ.f57_lat = (el) => {
    const DR = { tip: 'Typical LA', bup: 'Bupivacaine', lev: 'Levobupivacaine' };
    const BANDS = {
      tip: { m: [[25, 50], [50, 75]], k: [[65, 85], [85, 100]] },
      bup: { m: [[25, 50], [50, 75]], k: [[20, 55], [55, 100]] },
      lev: { m: [[32, 57], [57, 82]], k: [[65, 85], [85, 100]] },
    };
    const RANK = [['CNS excitation', 1], ['CNS depression', 2], ['cardiac depression', 3], ['VF', 4]];
    const AC = {
      1: '<b>Excitatory phase.</b> Na⁺ channels in inhibitory interneurones are blocked: tinnitus, perioral numbness, seizures. Increase the concentration. [[K1 s. 260]]',
      2: '<b>Depressive phase.</b> Excitatory interneurones are also blocked: global CNS depression, coma, respiratory depression. [[K1 s. 260]]',
      3: '<b>Cardiac toxicity.</b> K⁺ and Ca²⁺ channels are blocked as well as Na⁺ channels; the first signs are direct myocardial depression and bradycardia. [[K1 s. 260]]',
      4: '<b>Refractory ventricular fibrillation.</b> The result of a higher concentration. [[K1 s. 260]]',
    };
    const BUP = ' With bupivacaine, cardiac signs may precede CNS signs: high affinity for cardiac Na⁺ channels and binding to Ca²⁺ channels, which prevents Ca²⁺ release from the SR. [[K1 s. 261]]';
    const LEV = '<b>Levobupivacaine.</b> The pure S-enantiomer of bupivacaine; because ion channels are stereospecific, its cardiac and CNS toxicity is lower than that of racemic bupivacaine. [[K1 s. 261]]';
    const LIP = '<b>Intralipid®.</b> A specific treatment in addition to supportive care. It is thought to act as a lipid sink, drawing lipophilic bupivacaine out of the plasma and away from cardiac ion channels; the mechanism is disputed. [[K1 s. 261]]';
    let drug = 'tip', val = 30, lipid = false, lq = 0, v0 = 0, lipRun = false, showLipCap = false;
    el.innerHTML = `${seg('Local anaesthetic', 'd', Object.keys(DR).map((k) => [k, DR[k]]), drug)}<div class="f57-host"></div><label class="f57-rng f57-lrng"><span>Plasma concentration (relative) →</span><input type="range" min="0" max="100" step="1" value="30" aria-label="Plasma concentration (relative)"></label><div class="f57-host2"></div><div class="f57-ctl">${btnHtml('Intralipid®', 'data-a="lip"')}<span class="f57-not">Lipid sink (mechanism disputed)</span></div><ul class="f57-sem"></ul>`;
    const host = el.querySelector('.f57-host'), host2 = el.querySelector('.f57-host2'), rng = el.querySelector('input'), sem = el.querySelector('.f57-sem'), notE = el.querySelector('.f57-not');
    notE.style.visibility = 'hidden';
    const K = prep(el, () => { draw(); });
    const rnd = rndMk(5), DOT = Array.from({ length: 26 }, () => [rnd(), rnd()]);
    const active = () => { const B = BANDS[drug]; const a = []; if (val >= B.m[0][0] && val < B.m[0][1]) a.push(1); if (val >= B.m[1][0] && val <= B.m[1][1]) a.push(2); if (val >= B.k[0][0] && val < B.k[0][1]) a.push(3); if (val >= B.k[1][0] && val <= B.k[1][1]) a.push(4); return a; };
    const lbl = (str, cx, cy, w, o) => { const lines = str.length * 7 > w && str.includes(' ') ? [str.slice(0, str.indexOf(' ')), str.slice(str.indexOf(' ') + 1)] : [str]; return lines.map((l, i) => tx(cx, cy + (i - (lines.length - 1) / 2) * 14 + 4, l, { a: 'middle', c: '--ink', b: 1, s: o })).join(''); };
    function draw() {
      const n = K.narrow, W = n ? 360 : 680, B = BANDS[drug], act = active();
      const x0 = n ? 16 : 96, x1 = n ? 344 : 664, X = lin(0, 100, x0, x1);
      const mY = n ? 96 : 44, kY = n ? 170 : 112, rh = n ? 52 : 52, H = n ? 270 : 190;
      let s = svgOpen(W, H, 'CNS and cardiac toxicity bands along the plasma concentration axis; the slider position is shown by a line', n);
      const brain = (cx, cy, c) => `<g transform="translate(${cx - 22} ${cy - 20})"><path d="M22 4 C8 0 -2 10 2 22 C-2 32 8 42 20 38 C26 44 36 42 40 34 C48 32 48 18 40 12 C40 4 30 0 22 4 Z" style="fill:var(${c});stroke:var(--ink);stroke-width:1.6;opacity:.9"/><path d="M22 6 V38 M12 14 Q18 20 12 28 M32 14 Q26 20 32 28" style="fill:none;stroke:var(--ink);stroke-width:1.2"/></g>`;
      const heart = (cx, cy, c) => `<g transform="translate(${cx - 22} ${cy - 20})"><path d="M22 40 C-4 22 2 2 14 2 C20 2 22 8 22 10 C22 8 24 2 30 2 C42 2 48 22 22 40 Z" style="fill:var(${c});stroke:var(--ink);stroke-width:1.6;opacity:.9"/></g>`;
      const colM = act.includes(2) ? '--crit-soft' : act.includes(1) ? '--warn-soft' : '--chip';
      const colK = act.includes(4) ? '--crit-soft' : act.includes(3) ? '--warn-soft' : '--chip';
      const ic = n ? [[70, 48], [250, 48]] : [[48, mY + 26], [48, kY + 26]];
      s += brain(ic[0][0], ic[0][1], colM) + heart(ic[1][0], ic[1][1], colK);
      if (n) { s += tx(70, 82, 'CNS', { a: 'middle', c: '--ink', b: 1 }) + tx(250, 82, 'Heart', { a: 'middle', c: '--ink', b: 1 }); }
      else { s += tx(48, mY + 62, 'CNS', { a: 'middle', c: '--ink', b: 1 }) + tx(48, kY + 62, 'Heart', { a: 'middle', c: '--ink', b: 1 }); }
      const row = (y, bands, names, cols, rowTag) => {
        let o = rc(x0, y, x1 - x0, rh, '--paper', '--line', 6);
        bands.forEach(([a, b], i) => { o += rc(X(a), y, X(b) - X(a), rh, cols[i], val >= a && val <= b ? '--ink' : '--line', 4, `style="stroke-width:${val >= a && val <= b ? 2.5 : 1}"`) + lbl(names[i], (X(a) + X(b)) / 2, y + rh / 2, X(b) - X(a) - 6, n ? 12 : 12.5); });
        return o;
      };
      s += row(mY, B.m, ['Excitatory phase', 'Depressive phase'], ['--warn-soft', '--crit-soft']);
      s += row(kY, B.k, n ? ['Depression', 'VF'] : ['Myocardial depression', 'Refractory VF'], ['--warn-soft', '--crit-soft']);
      if (drug === 'bup') s += tx(X(20), kY + rh + 16, '↑ There may be no warning', { c: '--crit', b: 1 });
      if (drug === 'lev') s += tx(x0, kY + rh + 16, 'S-enantiomer: lower cardiac and CNS toxicity than with racemic bupivacaine', { c: '--ink', s: n ? 11.5 : 12.5 }).replace('<text', '<text');
      s += `<line x1="${f1(X(val))}" y1="${mY - 8}" x2="${f1(X(val))}" y2="${kY + rh + 6}" style="stroke:var(--accent);stroke-width:2.5"/>`;
      host.innerHTML = s + '</svg>';
      // plazma + lipit havuzu
      const w2 = n ? 360 : 680, h2 = n ? 96 : 100;
      let t2 = svgOpen(w2, h2, 'Drug molecules in plasma; when Intralipid is given they are drawn into the lipid sink', n);
      const px0 = n ? 16 : 96, px1 = n ? 220 : 400, py = 14, ph2 = 70;
      t2 += rc(px0, py, px1 - px0, ph2, '--paper', '--line', 8) + tx(px0 + 6, py + 16, 'Plasma', { c: '--ink', b: 1 });
      const lx = n ? 300 : 540, ly = py + ph2 / 2 + 4;
      if (lipid) t2 += ci(lx, ly, 28, '--warn-soft', '--warn') + tx(lx, ly + 52 - 8, 'Lipid sink', { a: 'middle', c: '--ink', s: n ? 12 : 12.5 }).replace('y="', 'y="');
      const N = Math.round((val / 100) * 24) + (lipRun ? 0 : 0);
      DOT.forEach((d, i) => {
        const bx = px0 + 10 + d[0] * (px1 - px0 - 20), by = py + 26 + d[1] * (ph2 - 38);
        let x = bx, y = by, vis = i < N;
        if (lipid) { const q = clamp(lq * 1.5 - (i % 13) * 0.05, 0, 1); if (q > 0) { const e = ease(q); x = lerp(bx, lx + (d[0] - 0.5) * 30, e); y = lerp(by, ly + (d[1] - 0.5) * 30, e); vis = i < DOT.length && (q > 0 || i < N) && (lipid && (lq > 0)) ? i < Math.max(N, v0 / 100 * 24 | 0) : vis; } }
        if (vis) t2 += ci(x, y, 4.2, '--crit', '--paper');
      });
      host2.innerHTML = t2 + '</svg>';
      // slider hizası
      const rw = rng.parentElement; rw.style.marginLeft = (x0 / W) * 100 + '%'; rw.style.width = ((x1 - x0) / W) * 100 + '%';
      // belirtiler
      const items = [];
      if (act.includes(1)) items.push('<b>CNS · excitatory phase:</b> tinnitus · perioral numbness · seizures (Na⁺ blockade in inhibitory interneurones)');
      if (act.includes(2)) items.push('<b>CNS · depressive phase:</b> coma · respiratory depression (blockade in excitatory interneurones too)');
      if (act.includes(3)) items.push('<b>Heart:</b> myocardial depression · bradycardia (Na⁺ + K⁺ + Ca²⁺ channel blockade)');
      if (act.includes(4)) items.push('<b>Heart:</b> refractory VF');
      sem.innerHTML = items.length ? items.map((t) => `<li>${t}</li>`).join('') : '<li>No symptom band at this concentration. Drag the slider to the right.</li>';
    }
    function cap() {
      if (showLipCap) { K.setCap(LIP); return; }
      if (drug === 'lev') { K.setCap(LEV); return; }
      const a = active(), r = a.length ? Math.max(...a) : 1;
      if (!a.length && val === 30) { K.defCap(); return; }
      K.setCap(a.length ? AC[r] + (drug === 'bup' ? BUP : '') : AC[1]);
    }
    const setVal = (v) => { val = clamp(Math.round(v), 0, 100); rng.value = val; draw(); };
    rng.addEventListener('input', () => { showLipCap = false; lipid = lipid && lq > 0 ? lipid : false; setVal(+rng.value); cap(); });
    el.querySelectorAll('[data-d]').forEach((b) => b.addEventListener('click', () => { drug = b.dataset.d; setSeg(el, 'd', drug); showLipCap = false; draw(); cap(); }));
    el.querySelector('[data-a=lip]').addEventListener('click', () => {
      lipid = true; lq = 0; v0 = val; showLipCap = true; notE.style.visibility = 'visible'; K.setCap(LIP);
      if (RM) { lq = 1; setVal(0); } else lipRun = true;
    });
    draw();
    const stop = ticker(el, (dt) => {
      if (!lipRun) return;
      lq = Math.min(1, lq + dt / 2); val = Math.round(v0 * (1 - ease(lq))); rng.value = val; draw();
      if (lq >= 1) { lipRun = false; setVal(0); }
    });
    return () => { stop(); K.stop(); };
  };

  /* =====================================================================
     11 · f57_nakil · normal ve nakledilen kalp
     ===================================================================== */
  VIZ.f57_nakil = (el) => {
    const rise = (t, a, w) => (t < a ? 0 : 1 - Math.exp(-(t - a) / w));
    const S = {
      din: { ad: 'Rest', N: () => 70, T: () => 100 },
      lar: { ad: 'Laryngoscopy', N: (t) => 70 + (t < 2 ? 0 : 56 * (1 - Math.exp(-(t - 2) / 0.08)) * Math.exp(-(t - 2) / 0.7)), T: () => 100, ok: [2, 'Laryngoscopy'] },
      egz: { ad: 'Exercise', N: (t) => 70 + 70 * (rise(t, 2, 0.35) - rise(t, 6, 0.4)), T: (t) => (t < 6 ? 100 + 28 * rise(t, 2, 1.8) : 100 + 28 * rise(6, 2, 1.8) * Math.exp(-(t - 6) / 2.2)), band: [2, 6] },
      atr: { ad: 'Atropine', N: (t) => 70 + 36 * rise(t, 2, 0.5) * (t < 6.5 ? 1 : Math.exp(-(t - 6.5) / 1.5)), T: (t) => 100 + (t < 5 ? 0 : 30 * rise(t, 5, 0.5) * (t < 8 ? 1 : Math.exp(-(t - 8) / 1.2))), ok: [2, 'Atropine'], ok2: [5, 'Isoprenaline'] },
      adr: { ad: 'Adrenaline', N: (t) => 70 + 30 * rise(t, 2, 0.6) * Math.exp(-(t - 2 > 0 ? t - 2 : 0) / 4), T: (t) => 100 + 56 * rise(t, 2, 0.6) * Math.exp(-(t - 2 > 0 ? t - 2 : 0) / 4), ok: [2, 'Adrenaline'] },
    };
    const AC = {
      din: null,
      lar: '<b>Laryngoscopy.</b> Reflexes are lost: there is no usual cardiovascular response to laryngoscopy and peritoneal traction. The fall in systemic vascular resistance caused by anaesthetics is poorly tolerated; severe hypotension may develop if preload is not maintained. [[K1 s. 261]]',
      egz: '<b>Exercise.</b> HR rises slowly and falls slowly with rest. β1 receptors respond to circulating catecholamines released from the adrenal medulla; the Bainbridge reflex may also contribute. [[K1 s. 261]]',
      atr: '<b>Atropine, glycopyrronium.</b> Competitive antagonists of the M2 ACh receptor; there is no ACh for them to antagonise, so they are ineffective. Isoprenaline can be used to increase HR. [[K1 s. 261]]',
      adr: '<b>Adrenaline, noradrenaline.</b> Sympathetic denervation increases the number of β1 receptors (up-regulation); the response of the transplanted heart is exaggerated. [[K1 s. 261]]',
    };
    let sel = 'din', prog = 1;
    el.innerHTML = `${seg('Scenario', 's', Object.keys(S).map((k) => [k, S[k].ad]), sel)}<div class="f57-host"></div>`;
    const host = el.querySelector('.f57-host');
    const K = prep(el, () => draw());
    const heartG = (x, y, txp, trans) => `<g transform="translate(${x} ${y})">
      <path d="M55 112 C10 80 4 40 28 22 C42 12 55 22 55 34 C55 22 68 12 82 22 C106 40 100 80 55 112 Z" style="fill:var(--crit-soft);stroke:var(--muted);stroke-width:1.8"/>
      <path d="M40 -2 C32 14 50 14 42 26" style="fill:none;stroke:var(--accent);stroke-width:2.6" ${trans ? 'stroke-dasharray="14 100"' : ''}/>
      <path d="M72 -2 C64 14 82 14 72 26" style="fill:none;stroke:var(--c-clin);stroke-width:2.6" ${trans ? 'stroke-dasharray="14 100"' : ''}/>
      ${trans ? `<path d="M30 14 l 12 12 M42 14 l -12 12 M62 14 l 12 12 M74 14 l -12 12" style="stroke:var(--crit);stroke-width:2.4"/>` : ''}
      ${trans ? `<rect x="86" y="70" width="46" height="24" rx="12" style="fill:var(--warn-soft);stroke:var(--warn)"/><text x="109" y="87" text-anchor="middle" class="f57-t f57-b" style="fill:var(--ink)">β1 ↑</text>` : ''}
    </g>`;
    function draw() {
      const n = K.narrow, W = n ? 360 : 680, H = n ? 390 : 330, c = S[sel];
      const cx0 = n ? 40 : 232, cx1 = n ? 346 : 664, cy0 = n ? 214 : 24, cy1 = n ? 340 : 268;
      const X = lin(0, 10, cx0, cx1), Y = lin(40, 160, cy1, cy0);
      let s = svgOpen(W, H, 'Heart rate response of the normal and transplanted heart: the two curves are compared over time in the selected scenario', n);
      if (n) {
        s += heartG(24, 8, 0, false) + heartG(200, 8, 0, true) + tx(80, 142, 'Normal heart', { a: 'middle', c: '--ink', b: 1 }) + tx(256, 142, 'Transplanted heart', { a: 'middle', c: '--ink', b: 1 });
        s += tx(8, 166, 'vagus', { c: '--accent', b: 1 }) + tx(62, 166, 'sympathetic', { c: '--c-clin', b: 1 });
      } else {
        s += heartG(30, 18, 0, false) + heartG(30, 176, 0, true) + tx(85, 152, 'Normal heart', { a: 'middle', c: '--ink', b: 1 }) + tx(85, 310, 'Transplanted heart', { a: 'middle', c: '--ink', b: 1 });
        s += tx(150, 40, 'vagus', { c: '--accent', b: 1 }) + tx(150, 58, 'sympathetic', { c: '--c-clin', b: 1 });
      }
      if (c.band) s += rc(X(c.band[0]), cy0, X(c.band[1]) - X(c.band[0]), cy1 - cy0, '--warn-soft', null, 0) + tx((X(c.band[0]) + X(c.band[1])) / 2, cy0 + 16, 'Exercise', { a: 'middle', c: '--ink', b: 1 });
      s += ln(cx0, cy1, cx1, cy1, '--muted', 1.2) + ln(cx0, cy0, cx0, cy1, '--muted', 1.2) + tx(cx0 - 6, cy0 + 4, 'HR', { a: 'end', c: '--ink', b: 1 });
      for (let t = 0; t <= 10; t += 2) s += ln(X(t), cy1, X(t), cy1 + 4, '--muted') + tx(X(t), cy1 + 18, String(t), { a: 'middle' });
      s += tx(cx1, cy1 + 34, 'minutes (representative)', { a: 'end' });
      s += ln(cx0, Y(100), cx1, Y(100), '--line', 1, '5 4');
      if (sel === 'din') s += tx(cx1, Y(100) - 6, '≈ 100/min', { a: 'end', c: '--accent-ink', b: 1 });
      const lim = prog * 10;
      const crv = (fn, col, w) => pa(P(sample(fn, 0, lim, 0.05).map(([t, v]) => [X(t), Y(clamp(v, 40, 160))])), col, w);
      s += crv(c.N, '--ink', 2.8) + crv(c.T, '--accent', 2.8);
      [c.ok, c.ok2].forEach((o, i) => { if (o) s += pa(`M${f1(X(o[0]))} ${cy0} v 18`, i ? '--muted' : '--ink', 2.2) + pa(`M${f1(X(o[0]) - 5)} ${cy0 + 12} l 5 7 l 5 -7`, i ? '--muted' : '--ink', 2.2) + tx(X(o[0]) + 7, cy0 + 12, o[1], { c: i ? '--muted' : '--ink', b: 1 }); });
      host.innerHTML = s + '</svg>';
      el.querySelector('.f57-lej') || host.insertAdjacentHTML('afterend', '<ul class="f57-lej"><li><i style="background:var(--ink)"></i>Normal heart</li><li><i style="background:var(--accent)"></i>Transplanted heart</li></ul>');
    }
    el.querySelectorAll('[data-s]').forEach((b) => b.addEventListener('click', () => { sel = b.dataset.s; setSeg(el, 's', sel); if (AC[sel]) K.setCap(AC[sel]); else K.defCap(); prog = RM ? 1 : 0; draw(); }));
    draw();
    const stop = ticker(el, (dt) => { if (prog < 1) { prog = Math.min(1, prog + dt / 0.8); draw(); } });
    return () => { stop(); K.stop(); };
  };
})();
