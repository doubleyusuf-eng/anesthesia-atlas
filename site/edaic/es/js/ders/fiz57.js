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
      pace: '<b>Célula marcapasos.</b> Se encuentra en los nodos SA y AV, genera el potencial de acción de forma espontánea; es excitable pero no se contrae. [[K1 s. 252]]',
      purk: '<b>Fibra de Purkinje.</b> Es una célula de conducción: propaga el potencial de acción a los ventrículos; no se contrae. [[K1 s. 252]]',
      cizgili: '<b>Aspecto estriado.</b> Se debe a las hileras ordenadas de filamentos gruesos y finos del sarcoplasma; lo comparte con el músculo esquelético. [[K1 s. 252]]',
      stub: '<b>Sistema sarcotubular.</b> El miocito ventricular tiene túbulos T y RS, pero con frecuencia están menos desarrollados que en el músculo esquelético. [[K1 s. 252]]',
      istem: '<b>Control involuntario.</b> Como en el músculo liso, el SNA y los ejes endocrinos regulan la función del miocito. [[K1 s. 252]]',
      gap: '<b>Uniones comunicantes.</b> Las conexiones de baja resistencia formadas por canales de conexina propagan con rapidez el potencial de acción; los miocitos se contraen juntos como un sincitio funcional. [[K1 s. 252]]',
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
      let s = svgOpen(W, H, 'Tipos de células cardiacas y rasgos que el músculo cardiaco comparte con el músculo esquelético y el liso; los elementos son interactivos', n);
      const hs = n ? 0.78 : 0.78;
      s += `<g transform="translate(8 ${n ? 8 : 20}) scale(${hs})">${heart(hl)}</g>`;
      const bx = n ? 196 : 188, bw = n ? 156 : 142;
      s += badge('miyosit', bx, n ? 8 : 20, bw, 58, 'Miocito', 'se contrae + conduce');
      s += badge('pace', bx, n ? 76 : 88, bw, 70, 'Marcapasos (SA, AV)', 'PA espontáneo', 'no se contrae');
      s += badge('purk', bx, n ? 156 : 156, bw, 70, 'Fibra de Purkinje', 'PA a los ventrículos', 'no se contrae');
      if (!n) {
        s += tx(350, 14, 'Como el m. esquelético', { b: 1, c: '--ink' }) + card('cizgili', 350, 22, 160, 124, 'Estriado', 'grueso + fino', 'filamentler') + card('stub', 520, 22, 160, 124, 'Sistema sarcotubular', 'túbulo T + RS', 'menos desarrollado');
        s += tx(350, 172, 'Como el músculo liso', { b: 1, c: '--ink' }) + card('istem', 350, 180, 160, 124, 'Involuntario', 'SNA + ejes', 'endocrinos') + card('gap', 520, 180, 160, 124, 'Uniones comunicantes', 'conexina', 'sincitio');
      } else {
        s += tx(8, 262, 'Como el m. esquelético', { b: 1, c: '--ink' }) + card('cizgili', 8, 270, 168, 124, 'Estriado', 'grueso + fino', 'filamentler') + card('stub', 184, 270, 168, 124, 'Sistema sarcotubular', 'túbulo T + RS', 'menos desarrollado');
        s += tx(8, 418, 'Como el músculo liso', { b: 1, c: '--ink' }) + card('istem', 8, 426, 168, 124, 'Involuntario', 'SNA + ejes', 'endocrinos') + card('gap', 184, 426, 168, 124, 'Uniones comunicantes', 'conexina', 'sincitio');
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
      sinir: { ad: 'Nervio', rmp: -70, fn: (t) => (t < 0 ? -70 : t < 1 ? -70 + 100 * t : t < 2 ? 30 - 100 * (t - 1) : -70) },
      sa: { ad: 'Nodo SA', rmp: -50, fn: (t) => cyc(t % 225) },
      atr: { ad: 'Aurícula', rmp: -70, fn: (t) => (t < 2 ? -70 + 45 * t : t < 150 ? 20 - (90 * (t - 2)) / 148 : -70) },
      purk: { ad: 'Purkinje', rmp: -90, fn: apGen(240, 50) },
      ven: { ad: 'Ventrículo', rmp: -90, fn: AP75 },
    };
    // SA eğrisi: faz 3 sonunda -60'a iner (u=225'te cos(π)·35−25 = −60)
    Object.values(R).forEach((r) => { r.a = frag(r.fn); });
    const INFO = {
      sinir: ['−70 mV', '1–2 ms', 'espiga única', 'sin papel'],
      sa: ['≈ −50 mV, inestable', 'En «Marcapasos»', 'despolarización espontánea hasta el umbral', 'En «Marcapasos»'],
      atr: ['−70 mV', 'onda triangular, sin meseta', 'triangular', '—'],
      purk: ['−90 mV', '200–400 ms', 'meseta larga', '—'],
      ven: ['−90 mV', '200–400 ms', 'meseta larga', 'La entrada de Ca²⁺ prolonga la meseta y el potencial de acción'],
    };
    const AC = {
      sinir: '<b>Nervio.</b> PMR −70 mV; el potencial de acción es una única espiga de 1–2 ms. El Ca²⁺ no interviene; la permeabilidad al K⁺ en reposo la aportan canales de fuga siempre abiertos. [[K1 s. 252–253]]',
      sa: '<b>Nodo SA.</b> El PMR es de unos −50 mV e inestable: la membrana se despolariza espontáneamente hasta alcanzar el umbral. [[K1 s. 252]]',
      atr: '<b>Miocito auricular.</b> PMR −70 mV; el potencial de acción es triangular y no tiene una meseta evidente. [[K1 s. 252–253]]',
      purk: '<b>Fibra de Purkinje.</b> PMR −90 mV; el potencial de acción dura 200–400 ms y tiene una meseta larga. [[K1 s. 252–253]]',
      ven: null,
    };
    let sel = 'ven', from = R.ven.a, cur = R.ven.a, prog = 1;
    el.innerHTML = `${seg('Región', 'b', Object.keys(R).map((k) => [k, R[k].ad]), sel)}<div class="f57-host"></div><dl class="kv f57-kv"></dl>`;
    const host = el.querySelector('.f57-host'), kv = el.querySelector('.f57-kv');
    const K = prep(el, () => draw());
    function draw() {
      const n = K.narrow, W = n ? 360 : 640, H = 300, x0 = n ? 46 : 60, x1 = W - 12, y0 = 14, y1 = 250;
      const X = lin(0, 450, x0, x1), Y = lin(40, -100, y0, y1);
      let s = svgOpen(W, H, 'Potencial de acción de la región seleccionada, junto con las curvas atenuadas de las otras cuatro regiones; eje horizontal 0–450 ms, eje vertical −100…+40 mV', n);
      [20, 0, -50, -70, -90].forEach((v) => { s += ln(x0, Y(v), x1, Y(v), '--line', 1) + tx(x0 - 6, Y(v) + 4, String(v).replace('-', '−'), { a: 'end' }); });
      for (let t = 0; t <= 400; t += 100) s += tx(X(t), y1 + 18, String(t), { a: 'middle' });
      s += tx(x1, y1 + 36, 'ms', { a: 'end' }) + tx(x0, 10, 'mV');
      Object.keys(R).forEach((k) => { if (k !== sel) s += pa(P(R[k].a.map((v, t) => [X(t), Y(v)])), '--line', 1.2); });
      s += pa(P(cur.map((v, t) => [X(t), Y(v)])), '--ink', 2.5);
      const rm = R[sel].rmp;
      s += ln(x0, Y(rm), x1, Y(rm), '--muted', 1, '5 4') + tx(x1, Y(rm) - 5, `PMR ${sel === 'sa' ? '≈ ' : ''}${String(rm).replace('-', '−')} mV`, { a: 'end', c: '--ink', b: 1 });
      host.innerHTML = s + '</svg>';
      const I = INFO[sel];
      kv.innerHTML = `<dt>PMR</dt><dd>${I[0]}</dd><dt>Duración</dt><dd>${I[1]}</dd><dt>Forma</dt><dd>${I[2]}</dd><dt>Papel del Ca²⁺</dt><dd>${I[3]}</dd>`;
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
    const AD = ['Fase 4', 'Fase 0', 'Fase 1', 'Fase 2', 'Fase 3', 'Fase 4 (final)'];
    const AC = [
      null,
      '<b>Fase 0 · despolarización rápida.</b> La corriente que llega de los miocitos vecinos por las uniones comunicantes lleva la membrana al umbral de −65 mV; se abren los canales de Na⁺ rápidos, la entrada de Na⁺ abre nuevos canales (retroalimentación positiva) y la membrana llega a ≈ +20 mV. [[K1 s. 253]]',
      '<b>Fase 1 · repolarización rápida precoz.</b> Los canales de Na⁺ se inactivan; pasa una corriente transitoria de salida (I<sub>to</sub>) por los canales de K⁺ rápidos. Las fases 0 + 1 duran en total 1–2 ms; su suma en el tabique y la pared es el QRS. [[K1 s. 253–254]]',
      '<b>Fase 2 · meseta (≈ 200 ms).</b> El Ca²⁺ entra por los canales de tipo L (LEC ≈ 1,2 mmol/L → LIC ≈ 500 nmol/L); Kir está cerrado y los canales de K⁺ rectificadores tardíos lentos transportan la corriente de salida. Corriente neta de entrada: meseta. En el ECG, segmento ST. [[K1 s. 253, 255]]',
      '<b>Fase 3 · repolarización (≈ 50 ms).</b> Los canales de Ca²⁺ se inactivan; I<sub>Kr</sub> e I<sub>Ks</sub> transportan la corriente de salida de K⁺ y, a medida que la membrana se hace más negativa, Kir se reabre. En el ECG, onda T. [[K1 s. 253, 255]]',
      '<b>Fase 4 · reposo de nuevo.</b> La permeabilidad al K⁺ es mayor que al Na⁺ y al Ca²⁺; la Na⁺/K⁺-ATPasa y el intercambiador Na⁺/Ca²⁺ corrigen los pequeños desplazamientos iónicos del potencial de acción. A 75 lpm todo el potencial de acción duró ≈ 250 ms. [[K1 s. 253–254]]',
    ];
    const AC200 = '<b>FC de 200 lpm.</b> El potencial de acción se acorta a ≈ 150 ms (≈ 250 ms a 75 lpm). Por eso es necesario corregir el intervalo QT según la frecuencia (QTc). [[K1 s. 254–255]]';
    const EV = [
      ['Canales Kir abiertos: la salida de K⁺ mantiene la membrana en −90 mV'],
      ['Se abren los canales de Na⁺ rápidos dependientes del voltaje', 'Kir se cierra'],
      ['Canales de Na⁺ inactivados', 'Los canales de K⁺ rápidos dependientes del voltaje se abren de forma transitoria (I<sub>to</sub>)'],
      ['Se abren los canales de Ca²⁺ de tipo L', 'Se cierran los canales de K⁺ rápidos', 'Se abren los canales de K⁺ rectificadores tardíos lentos (I<sub>Ks</sub>)'],
      ['Se cierran los canales de Ca²⁺ de tipo L', 'Se abren los canales de K⁺ rectificadores tardíos rápidos (I<sub>Kr</sub>)', 'Kir se reabre'],
      ['Kir abierto · funcionan la Na⁺/K⁺-ATPasa y el intercambiador Na⁺/Ca²⁺'],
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
    el.innerHTML = `<div class="f57-ctl">${seg('Frecuencia cardiaca', 'h', [[75, 'FC 75 lpm'], [200, 'FC 200 lpm']], hr)}<output class="f57-chip" aria-live="off">DPA ≈ 250 ms</output></div>
      <div class="f57-host"></div>
      <ul class="f57-ev" aria-label="Eventos de los canales en la fase activa"></ul>
      <div class="f57-ctl"><button type="button" class="btn ghost f57-bt" data-a="geri">Anterior</button><span class="f57-sayac" data-o="n"></span><button type="button" class="btn ghost f57-bt" data-a="ileri">Siguiente</button><button type="button" class="btn f57-bt" data-a="oynat"></button></div>`;
    const host = el.querySelector('.f57-host'), evl = el.querySelector('.f57-ev'), sayac = el.querySelector('[data-o=n]'), oy = el.querySelector('[data-a=oynat]'), chip = el.querySelector('.f57-chip');
    if (RM) oy.style.display = 'none';
    const K = prep(el, () => draw());
    function draw() {
      const n = K.narrow, g = G(), W = n ? 360 : 680, H = n ? 560 : 470;
      const x0 = n ? 42 : 60, x1 = n ? 348 : 646;
      const sA = n ? [14, 224] : [20, 210], sB = n ? [246, 396] : [236, 356], sC = n ? [416, 486] : [374, 436];
      const X = lin(T0, T1, x0, x1), ph = phaseOf(tcur, g);
      const ya = lin(30, -110, sA[0], sA[1]), yb = lin(2, -1, sB[0], sB[1]), yc = lin(1.15, -0.4, sC[0], sC[1]);
      let s = svgOpen(W, H, 'Fases del potencial de acción ventricular, permeabilidad relativa de tres iones y ECG; el cursor temporal señala la fase activa', n);
      // etkin faz bandı
      const b = [[T0, 0], [0, 1], [1, 10], [10, g.e], [g.e, g.e + g.f3], [g.e + g.f3, T1]][ph];
      let bx0 = X(b[0]), bx1 = X(b[1]); if (bx1 - bx0 < 5) { const c = (bx0 + bx1) / 2; bx0 = c - 2.5; bx1 = c + 2.5; }
      s += `<rect x="${f1(bx0)}" y="${sA[0]}" width="${f1(bx1 - bx0)}" height="${sC[1] - sA[0]}" style="fill:var(--accent-soft)"/>`;
      // ---- üst şerit: membran potansiyeli
      [20, 0, -65, -90].forEach((v) => { s += tx(x0 - 5, ya(v) + 4, String(v).replace('-', '−'), { a: 'end' }); });
      s += ln(x0, ya(-65), x1, ya(-65), '--crit', 1, '5 4') + ln(x0, ya(-90), x1, ya(-90), '--muted', 1, '5 4');
      s += tx(x1, ya(-65) - 5, 'Umbral ≈ −65 mV', { a: 'end', c: '--crit' }) + tx(x1, ya(-90) - 5, 'PMR −90 mV', { a: 'end' }) + tx(x0, sA[0] - 4 + 2, 'mV', { a: 'start' });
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
      [[1.9, '100'], [1, '10'], [0, '1'], [-1, '0,1']].forEach(([v, l]) => { s += ln(x0, yb(v), x1, yb(v), '--line', 1) + tx(x0 - 5, yb(v) + 4, l, { a: 'end' }); });
      s += tx(x0, sB[0] - 4, 'Permeabilidad relativa (log)');
      const cols = ['--c-basic', '--warn', '--ok'];
      const sam = sample((t) => permLog(t, g), T0, T1, 1);
      cols.forEach((c, i) => { s += pa(P(sam.map(([t, v]) => [X(t), yb(clamp(v[i], -1, 2))])), c, 2); });
      const pc = permLog(tcur, g);
      cols.forEach((c, i) => { s += ci(X(tcur), yb(clamp(pc[i], -1, 2)), 4.5, c, '--paper'); });
      s += tx(X(0) + 8, yb(1.9) + 14, 'Na⁺', { c: '--c-basic', b: 1 }) + tx(X(g.e - 40), yb(0.6) - 7, 'Ca²⁺', { c: '--warn', b: 1 }) + tx(X(g.e + g.f3 + 70), yb(0) + 17, 'K⁺', { c: '--ok', b: 1 });
      // ---- alt şerit: EKG
      const es = sample((t) => ekg(t, g), T0, T1, 0.5);
      s += ln(x0, yc(0), x1, yc(0), '--line', 1) + tx(x0, sC[0] - 4, 'ECG (un latido)');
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
        s += rc(ix, iy, 150, 76, '--paper', '--line', 6) + rc(ix + 6, iy + 34, 138, 8, '--chip', '--muted', 3) + tx(ix + 144, iy + 30, 'LEC', { s: 11, a: 'end' }) + tx(ix + 144, iy + 56, 'LIC', { s: 11, a: 'end' });
        [[0, 22, 1], [1, 62, 1], [2, 102, -1]].forEach(([i, cx, dir]) => {
          const w = wd(pc[i]), y1a = dir > 0 ? iy + 18 : iy + 62, y2a = dir > 0 ? iy + 58 : iy + 22;
          s += `<line x1="${ix + cx}" y1="${y1a}" x2="${ix + cx}" y2="${y2a}" style="stroke:var(${cols[i]});stroke-width:${f1(w)}"/>` + pa(`M${ix + cx - 5} ${y2a + (dir > 0 ? -7 : 7)} L${ix + cx} ${y2a} L${ix + cx + 5} ${y2a + (dir > 0 ? -7 : 7)}`, cols[i], 2);
          s += tx(ix + cx, iy + (i === 2 ? 14 : 14) + 0, ['Na⁺', 'Ca²⁺', 'K⁺'][i], { a: 'middle', c: cols[i], b: 1, s: 11 });
        });
      }
      host.innerHTML = s + '</svg>';
      evl.innerHTML = EV[ph].map((t) => `<li>${t}</li>`).join('');
      sayac.textContent = `${AD[ph]} · ${step + 1} / 6`;
      chip.textContent = hr === 75 ? 'DPA ≈ 250 ms' : 'DPA ≈ 150 ms';
      oy.textContent = playing ? 'Pausar' : 'Reproducir';
    }
    let lastPh = -1;
    const capFor = () => { const ph = phaseOf(tcur, G()); if (ph !== lastPh) { lastPh = ph; step = ph; if (ph === 0) K.defCap(); else K.setCap(hr === 200 && ph === 3 ? AC[3].replace('meseta (≈ 200 ms)', 'meseta (acortada)') : hr === 200 && ph === 4 ? AC[4].replace('(≈ 50 ms)', '(acortada)') : AC[ph]); } };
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
    el.innerHTML = `${seg('Intensidad del estímulo', 'g', [['n', 'Estímulo normal'], ['g', 'Estímulo fuerte']], guc)}<div class="f57-host"></div>
      <label class="f57-rng"><span>Momento del segundo estímulo <b data-o="t"></b></span><input type="range" min="30" max="440" step="1" value="100" aria-label="Momento del segundo estímulo (ms)"></label>
      <div class="f57-ctl"><output class="f57-chip" aria-live="polite"></output><span class="f57-not"></span></div>`;
    const host = el.querySelector('.f57-host'), rng = el.querySelector('input'), chip = el.querySelector('.f57-chip'), not = el.querySelector('.f57-not');
    const K = prep(el, () => draw());
    const sonuc = () => (ts < 200 ? 0 : ts < 260 ? (guc === 'g' ? 1 : 2) : 3);
    function draw() {
      const n = K.narrow, W = n ? 360 : 680, H = n ? 360 : 340, x0 = n ? 40 : 58, x1 = n ? 346 : 626;
      const X = lin(0, 450, x0, x1), Y = lin(30, -100, 18, n ? 190 : 205), YK = lin(0, 100, n ? 190 : 205, 18);
      const yb = (n ? 190 : 205) + 8, r = sonuc();
      let s = svgOpen(W, H, 'Potencial de acción ventricular, tensión de la contracción y bandas de los periodos refractarios absoluto y relativo; el segundo estímulo se puede arrastrar', n, 'style="touch-action:pan-y"');
      [20, 0, -90].forEach((v) => { s += ln(x0, Y(v), x1, Y(v), '--line', 1) + tx(x0 - 5, Y(v) + 4, String(v).replace('-', '−'), { a: 'end' }); });
      s += tx(x0 - 5, 12, 'mV', { a: 'end' }) + tx(x1, 12, '% tensión', { a: 'end', c: '--crit' });
      s += rc(X(0), yb, X(200) - X(0), 26, '--crit-soft', '--crit', 3) + tx((X(0) + X(200)) / 2, yb + 18, 'PRA ≈ 200 ms', { a: 'middle', c: '--ink', b: 1 });
      s += rc(X(200), yb, X(260) - X(200), 26, '--warn-soft', '--warn', 3) + tx(X(230), yb + 18, 'PRR', { a: 'middle', c: '--ink', b: 1 });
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
      const L = ['Sin respuesta', 'Nuevo PA con estímulo fuerte', 'Sin respuesta', 'Basta un estímulo normal'][r];
      chip.textContent = L; not.textContent = r === 3 && kas(ts) > 0.02 ? 'La primera contracción casi ha terminado' : '';
    }
    function cap() {
      const r = sonuc(), key = r + ':' + ts;
      if (r === 0) { if (ts === 100) K.defCap(); else K.setCap(`<b>Estímulo a los ${ts} ms: periodo refractario absoluto.</b> Por fuerte que sea el estímulo, no surge un nuevo potencial de acción. Arrastre el estímulo. [[K1 s. 255]]`); }
      else if (r === 2) K.setCap(`<b>Estímulo a los ${ts} ms: periodo refractario relativo.</b> El estímulo normal no basta; pruebe el estímulo fuerte. [[K1 s. 255]]`);
      else if (r === 1) K.setCap(`<b>Estímulo a los ${ts} ms: periodo refractario relativo.</b> Un estímulo más fuerte de lo normal puede iniciar un nuevo potencial de acción. [[K1 s. 255]]`);
      else K.setCap(`<b>Estímulo a los ${ts} ms.</b> El estímulo normal inicia un nuevo potencial de acción; para entonces la primera contracción casi ha terminado. Un PRA corto causaría tetania y alteraría el llenado diastólico. [[K1 s. 255]]`);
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
      I: { v: vArr(apGen(200, 50, 6)), a: baseA, lbl: '↓ excitabilidad, ↓ velocidad de conducción', erp: 0, row: ['Bloqueo de canales Na⁺', 'subclases IA, IB, IC', '—', '↓ excitabilidad, ↓ velocidad de conducción'] },
      IA: { v: vArr(apGen(252, 50, 6)), a: baseA, lbl: '↑ DPA y PRE', erp: 312, row: ['Bloqueo de los canales de Na⁺ (cinética intermedia)', 'quinidina, procainamida', 'FA, TSV', '↑ DPA y PRE'] },
      IB: { v: vArr(apGen(161, 50, 4)), a: baseA, lbl: '↓ DPA y PRE', erp: 224, row: ['Bloqueo de los canales de Na⁺ (cinética rápida)', 'lidocaína', 'en la toxicidad por digoxina (FV)', '↓ DPA y PRE'] },
      IC: { v: vArr(apGen(200, 50, 12)), a: baseA, lbl: 'DPA normal', erp: 0, row: ['Bloqueo de los canales de Na⁺ (cinética lenta); bloquea también los canales de K⁺', 'flecainida', 'FA, TSV', 'DPA normal'] },
      II: { v: baseV, a: aArr(pm(377, 60, 80, 10)), lbl: '↓ efecto simpático, ↓ conducción AV', erp: 0, row: ['β-bloqueante', 'propranolol, bisoprolol', 'TV, FA, TSV', '↓ efecto simpático, ↓ conducción AV'] },
      III: { v: vArr(apGen(265, 50, 1)), a: baseA, lbl: '↑ DPA y PRE', erp: 325, row: ['Bloqueo de los canales de K⁺; la amiodarona bloquea también los canales de Na⁺ y Ca²⁺ y el sotalol también los receptores β', 'amiodarona, sotalol', 'TV, FA, TSV, (FV)', '↑ DPA y PRE'] },
      IV: { v: baseV, a: aArr(pm(310, 120, 80, 0)), lbl: '↓ conducción AV sin modificar el efecto simpático', erp: 0, row: ['Bloqueo de canales Ca²⁺', 'verapamilo', 'FA, TSV', '↓ conducción AV sin modificar el efecto simpático'] },
      V: { v: baseV, a: baseA, lbl: '', erp: 0, row: ['otros', 'adenosina, digoxina, MgSO₄', 'TSV, FA, TdP', ''] },
    };
    const SUB = { ad: { a: aArr(pm(350, 60, 80, 10)), v: baseV, lbl: '↓ conducción AV', row: ['adenosina', 'TSV', '↓ conducción AV'] }, dg: { a: aArr(pm(390, 60, 80, 10)), v: baseV, lbl: '↓ conducción AV y FC', row: ['digoxina', 'FA', '↓ conducción AV y FC'] }, mg: { a: baseA, v: vArr(ead), lbl: '↓ entrada de Ca²⁺ y PDP', row: ['MgSO₄', 'TdP', '↓ entrada de Ca²⁺ y PDP'], ead: true } };
    const AC = {
      I: null,
      IA: '<b>Clase IA · cinética intermedia.</b> Quinidina, procainamida; en FA y TSV. La DPA y el PRE se alargan. [[K1 s. 256]]',
      IB: '<b>Clase IB · cinética rápida.</b> Lidocaína; en la toxicidad por digoxina (FV). La DPA y el PRE se acortan. [[K1 s. 256]]',
      IC: '<b>Clase IC · cinética lenta.</b> Flecainida; en FA y TSV. La DPA sigue normal. La flecainida bloquea también los canales de K⁺. [[K1 s. 255–256]]',
      II: '<b>Clase II · β-bloqueantes.</b> Propranolol, bisoprolol; en TV, FA, TSV. Reducen el efecto simpático y la conducción del nodo AV. [[K1 s. 256]]',
      III: '<b>Clase III · bloqueantes de los canales de K⁺.</b> Amiodarona, sotalol; en TV, FA, TSV (eficacia limitada en la FV). La DPA y el PRE se alargan. La amiodarona bloquea también los canales de Na⁺ y Ca²⁺; el sotalol es además β-bloqueante. [[K1 s. 255–256]]',
      IV: '<b>Clase IV · bloqueantes de los canales de Ca²⁺.</b> Verapamilo; en FA y TSV. Reducen la conducción del nodo AV sin modificar el efecto simpático. [[K1 s. 256]]',
      V: '<b>Clase V · otros.</b> Adenosina (TSV): conducción AV ↓; digoxina (FA): conducción AV y FC ↓; MgSO₄ (TdP): entrada de Ca²⁺ y PDP ↓. [[K1 s. 256]]',
    };
    let cls = 'I', sub = 'ad', prog = 1, fromV = baseV, fromA = baseA, curV = baseV, curA = baseA;
    const tgt = () => { const c = CL[cls]; if (cls === 'V') { const u = SUB[sub]; return { v: u.v, a: u.a }; } return { v: c.v, a: c.a }; };
    el.innerHTML = `${seg('Clase de Vaughan Williams', 'c', Object.keys(CL).map((k) => [k, k]), cls)}<div class="f57-sub" hidden>${seg('Fármaco de clase V', 's', [['ad', 'Adenosina'], ['dg', 'Digoxina'], ['mg', 'MgSO₄']], sub)}</div><div class="f57-host"></div><div class="f57-ctl"><output class="f57-chip"></output></div><dl class="kv f57-kv"></dl>`;
    const host = el.querySelector('.f57-host'), kv = el.querySelector('.f57-kv'), chip = el.querySelector('.f57-chip'), subEl = el.querySelector('.f57-sub');
    const K = prep(el, () => draw());
    function draw() {
      const n = K.narrow, W = n ? 360 : 680, H = n ? 520 : 320, c = CL[cls];
      const px = n ? [[44, 346, 28, 200], [44, 346, 296, 468]] : [[44, 326, 40, 232], [380, 660, 40, 232]];
      let s = svgOpen(W, H, 'Efecto de la clase de antiarrítmico seleccionada sobre el potencial de acción del miocito ventricular y del nodo AV; curva basal atenuada, curva con fármaco resaltada', n);
      const draws = [[px[0], 400, baseV, curV, VE, 'Miocito ventricular', [0, -90]], [px[1], 800, baseA, curA, AVt, 'Nodo AV', [0, -40, -60]]];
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
          s += rc(X(0), ya1 + 38, X(Math.min(c.erp, 400)) - X(0), 8, '--accent', null, 2) + tx(X(Math.min(c.erp, 400)) + 6, ya1 + 46, 'PRE', { c: '--ink', b: 1 });
        }
        if (i === 0 && cls === 'V' && sub === 'mg') {
          s += tx(X(155), Y(26) - 2, 'PDP', { a: 'middle', c: '--crit', b: 1 });
          s += ln(X(135), Y(18), X(175), Y(-6), '--crit', 2.5) + ln(X(135), Y(-6), X(175), Y(18), '--crit', 2.5);
        }
      });
      host.innerHTML = s + '</svg>';
      subEl.hidden = cls !== 'V';
      const lbl = cls === 'V' ? SUB[sub].lbl : c.lbl;
      chip.textContent = lbl || 'Seleccione una subclase';
      const r = c.row;
      let rows = `<dt>Clase</dt><dd>${cls}${cls === 'V' ? ' · ' + SUB[sub].row[0] : ''}</dd><dt>Mecanismo</dt><dd>${cls === 'V' ? 'otros' : r[0]}</dd>`;
      if (cls === 'V') rows += `<dt>Uso</dt><dd>${SUB[sub].row[1]}</dd><dt>Efecto</dt><dd>${SUB[sub].row[2]}</dd>`;
      else rows += `<dt>Ejemplo</dt><dd>${r[1]}</dd>` + (r[2] !== '—' ? `<dt>Uso</dt><dd>${r[2]}</dd>` : '') + `<dt>Efecto</dt><dd>${r[3]}</dd>`;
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
    const AD = ['Fase 4 precoz', 'Fase 4 tardía', 'Fase 0', 'Fase 3'];
    const AC = [
      null,
      '<b>−50 mV · se abren los canales de Ca²⁺ de tipo T.</b> El Ca²⁺ que entra desde el LEC (≈ 1,2 mmol/L) hacia el LIC (≈ 500 nmol/L) acelera la despolarización; la membrana alcanza el umbral de −40 mV. [[K1 s. 256–257]]',
      '<b>Fase 0 · se abren los canales de Ca²⁺ de tipo L.</b> Tras el umbral, el ascenso lo produce la entrada de Ca²⁺. [[K1 s. 257]]',
      '<b>Fase 3 · se cierran los canales HCN y de Ca²⁺ y se abren los canales de K⁺ dependientes del voltaje.</b> La membrana vuelve a −60 mV; la hiperpolarización reabre los canales HCN y el ciclo se repite. La pendiente de la fase 4 determina la FC: automatismo. [[K1 s. 256–257]]',
    ];
    const REP = [110, 280, 365, 450];
    const ROWS = [['HCN (Na⁺ entra > K⁺ sale)', '--c-basic', 0, 330], ['Ca²⁺ tipo T', '--warn', 230, 330], ['Ca²⁺ tipo L', '--warn', 330, 400], ['K⁺ dep. del voltaje', '--ok', 400, 500]];
    const stepOf = (u) => (u < 230 ? 0 : u < 330 ? 1 : u < 400 ? 2 : 3);
    let tcur = 110, playing = false, step = 0, lastS = -1;
    el.innerHTML = `<div class="f57-host"></div><div class="f57-ctl"><button type="button" class="btn ghost f57-bt" data-a="geri">Anterior</button><span class="f57-sayac"></span><button type="button" class="btn ghost f57-bt" data-a="ileri">Siguiente</button><button type="button" class="btn f57-bt" data-a="oynat"></button></div>`;
    const host = el.querySelector('.f57-host'), sayac = el.querySelector('.f57-sayac'), oy = el.querySelector('[data-a=oynat]');
    if (RM) oy.style.display = 'none';
    const K = prep(el, () => draw());
    function draw() {
      const n = K.narrow, W = n ? 360 : 680, H = n ? 440 : 414, x0 = n ? 44 : 60, x1 = n ? 348 : 650;
      const X = lin(0, TOT, x0, x1), ya0 = n ? 16 : 18, ya1 = n ? 200 : 205, Y = lin(20, -80, ya0, ya1);
      const u = tcur % CYC, st = stepOf(u);
      let s = svgOpen(W, H, 'Potencial de acción del nodo SA durante dos ciclos; debajo, los intervalos en que permanecen abiertos los canales HCN, de Ca²⁺ de tipo T, de Ca²⁺ de tipo L y de K⁺; cursor temporal', n);
      [20, 0, -20, -40, -60, -80].forEach((v) => { s += ln(x0, Y(v), x1, Y(v), '--line', 1) + tx(x0 - 5, Y(v) + 4, String(v).replace('-', '−'), { a: 'end' }); });
      s += ln(x0, Y(-40), x1, Y(-40), '--crit', 1, '5 4') + ln(x0, Y(-60), x1, Y(-60), '--muted', 1, '5 4');
      s += tx(x1, Y(-40) - 5, 'Umbral ≈ −40 mV', { a: 'end', c: '--crit' }) + tx(x1, Y(-60) + 15, '−60 mV', { a: 'end' });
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
      s += tx(x1, ye + 32, 'ms (representativo)', { a: 'end' });
      s += `<line x1="${f1(X(tcur))}" y1="${ya0}" x2="${f1(X(tcur))}" y2="${ye - 6}" style="stroke:var(--accent);stroke-width:1.6"/>` + ci(X(tcur), cy, 5, '--accent', '--paper');
      if (!n) {
        const ix = 74, iy = 24, ar = (cx, dir, w, c) => `<line x1="${ix + cx}" y1="${dir > 0 ? iy + 18 : iy + 58}" x2="${ix + cx}" y2="${dir > 0 ? iy + 56 : iy + 20}" style="stroke:var(${c});stroke-width:${w}"/>` + pa(`M${ix + cx - 5} ${dir > 0 ? iy + 49 : iy + 27} L${ix + cx} ${dir > 0 ? iy + 56 : iy + 20} L${ix + cx + 5} ${dir > 0 ? iy + 49 : iy + 27}`, c, 2);
        s += rc(ix, iy, 132, 70, '--paper', '--line', 6) + rc(ix + 6, iy + 32, 120, 8, '--chip', '--muted', 3);
        let a = '';
        if (u < 330) a += ar(30, 1, 4, '--c-basic') + ar(52, -1, 1.5, '--ok');
        if (u >= 230 && u < 330) a += ar(78, 1, 3, '--warn');
        if (u >= 330 && u < 400) a += ar(78, 1, 5.5, '--warn');
        if (u >= 400) a += ar(104, -1, 5, '--ok');
        s += a + tx(ix + 128, iy + 14, 'LEC', { a: 'end', s: 11 }) + tx(ix + 128, iy + 64, 'LIC', { a: 'end', s: 11 });
      }
      host.innerHTML = s + '</svg>';
      sayac.textContent = `${AD[st]} · ${st + 1} / 4`;
      oy.textContent = playing ? 'Pausar' : 'Reproducir';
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
      ic: '<b>Vías internodales.</b> Las vías anterior (Bachmann; también a la aurícula izquierda por el haz de Bachmann), media (Wenckebach) y posterior (Thorel) llevan el impulso al nodo AV. [[K1 s. 257]]',
      av: '<b>Nodo AV.</b> Única vía fisiológica entre las aurículas y los ventrículos. Retrasa la conducción y da tiempo a las aurículas para contraerse; este retraso constituye la mayor parte del intervalo PR. [[K1 s. 257]]',
      an: '<b>Anillo fibroso.</b> Aísla eléctricamente la unión auriculoventricular, salvo el nodo AV. [[K1 s. 257]]',
      his: '<b>Haz de His.</b> Poco después del nodo AV se divide en las ramas derecha e izquierda; la rama izquierda se divide en los fascículos anterior izquierdo y posterior izquierdo. [[K1 s. 257]]',
      pk: '<b>Fibras de Purkinje.</b> Propagan el impulso con rapidez a los dos ventrículos y sincronizan la contracción; terminan justo bajo el endocardio. [[K1 s. 257]]',
      my: '<b>Miocitos.</b> Tras Purkinje, la conducción la continúan los miocitos: los discos intercalares son la unión mecánica y las uniones comunicantes contiguas la unión eléctrica; juntos se contraen como un sincitio funcional. [[K1 s. 257–258]]',
    };
    const KENT = '<b>Haz de Kent.</b> Una vía accesoria congénita hace que el impulso evite el nodo AV: síndrome de Wolff–Parkinson–White. Vías similares dentro del nodo AV causan la taquicardia por reentrada nodal AV. [[K1 s. 257]]';
    el.innerHTML = `<div class="f57-host"></div><div class="f57-ctl"><button type="button" class="btn f57-bt" data-a="oynat"></button><button type="button" class="btn ghost f57-bt" data-a="kent" aria-pressed="false">Haz de Kent</button></div><ul class="f57-leg"><li><b>Vías internodales:</b> anterior · Bachmann, media · Wenckebach, posterior · Thorel</li><li><b>SC:</b> orificio del seno coronario · <b>VCS:</b> vena cava superior</li></ul>`;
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
      h += `<text x="30" y="163" class="f57-t" style="font-size:${n ? 12 : 11.5}px;fill:var(--ink)">Anillo fibroso</text><text x="216" y="163" class="f57-t" style="font-size:${n ? 12 : 11.5}px;fill:var(--ink)">(aislante)</text>`;
      h += `<rect x="82" y="2" width="22" height="30" rx="4" style="fill:var(--paper);stroke:var(--muted)"/>` + halo(110, 16, 'VCS');
      h += cp('M112 54 C150 38 180 58 186 132', 3, pIn, 'ic') + cp('M150 44 C200 28 260 32 300 62', 3, pBach, 'ic') + cp('M110 68 C130 100 160 108 176 132', 3, pIn, 'ic') + cp('M100 72 C98 104 120 128 166 138', 3, pIn, 'ic');
      h += `<ellipse data-k="sa" cx="92" cy="62" rx="24" ry="11" class="f57-nd${sh('sa')}" style="fill:${t > 0.02 ? 'var(--accent)' : 'var(--accent-soft)'};stroke:var(--accent);stroke-width:${all('sa') ? 4 : 2};cursor:pointer"/>` + halo(92, 49, 'Nodo SA', { a: 'middle' });
      h += `<ellipse data-k="av" cx="180" cy="139" rx="18" ry="9" class="f57-nd${sh('av')}" style="fill:var(--accent);fill-opacity:${(0.18 + 0.82 * avPulse).toFixed(2)};stroke:var(--accent);stroke-width:${all('av') ? 4 : 2};cursor:pointer"/>` + halo(214, 134, 'Nodo AV');
      h += ci(140, 128, 4.5, '--paper', '--muted') + halo(126, 128, 'KS', { a: 'end', c: '--muted' });
      h += cp('M184 148 L196 198', 5, pHis, 'his') + halo(206, 196, 'Haz de His');
      h += cp('M196 198 C170 228 140 260 122 296', 3.5, pBr, 'his') + cp('M200 198 L256 228', 3.5, pBr, 'his') + cp('M256 228 C290 238 330 262 336 296', 3, pBr, 'his') + cp('M256 228 C262 262 262 290 250 306', 3, pBr, 'his');
      h += halo(48, 244, 'Rama dcha.') + halo(228, 214, 'Rama izq.') + halo(366, 262, 'Fascículo ant.', { a: 'end' }) + halo(366, 278, 'izquierdo', { a: 'end' }) + halo(246, 322, 'Fascículo post. izquierdo', { a: 'end' });
      ['M122 296 C98 270 84 240 76 204', 'M122 296 C150 308 178 314 198 320', 'M100 268 L70 262', 'M92 240 L62 232', 'M336 296 C330 262 330 226 334 196', 'M336 296 C300 312 250 318 200 322', 'M250 306 C232 316 214 320 200 322', 'M330 262 L352 254', 'M333 226 L356 218'].forEach((d) => { h += cp(d, 1.8, pPk, 'pk'); });
      h += halo(66, 192, 'Purkinje', { c: '--c-basic' });
      if (kent) h += `<path d="M334 144 L334 176" style="stroke:var(--crit);stroke-width:6;stroke-linecap:round"/>` + halo(356, 194, 'Haz de Kent', { a: 'end', c: '--crit' });
      // büyüteç
      const mx = n ? 180 : 530, my = n ? 392 : 244, mr = n ? 62 : 80, hx = n ? 330 : 342, hy = n ? 280 : 266;
      return { h, n, W, H, hs, fs, mx, my, mr, hx, hy, pMy, p, sh, all, ven };
    }
    function render() {
      const d = draw(), { h, n, W, H, hs, mx, my, mr, pMy } = d;
      const hox = n ? 4 : 10, hoy = n ? 6 : 6;
      let s = svgOpen(W, H, 'Sistema de conducción del corazón: secuencia del impulso desde el nodo SA por las vías internodales, el nodo AV, el haz de His, las ramas, las fibras de Purkinje y los miocitos', n);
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
      s += tx(mx, my + mr + 18, 'Disco intercalar', { a: 'middle', c: '--ink' }) + tx(mx, my + mr + 34, 'unión comunicante', { a: 'middle', c: '--ink' });
      // zaman çubuğu
      const by = n ? 506 : 372, bx0 = n ? 8 : 10, bw = n ? 344 : 620;
      const prop = kent ? [0.2, 0.14, 0.66] : [0.18, 0.46, 0.36];
      const lab = ['P', n ? 'Retraso PR' : 'Retraso dentro del PR', 'QRS'];
      const act = [t >= 0.1 && t < 0.7, t >= 0.7 && t < 1.5, t >= 1.5 && t < 2.5];
      let xx = bx0;
      prop.forEach((q, i) => { const w = q * bw; s += rc(xx, by, w - 2, 22, act[i] ? '--accent-soft' : '--chip', act[i] ? '--accent' : '--line', 4) + tx(xx + (w - 2) / 2, by + 16, (w < 100 && i === 1 ? 'PR' : lab[i]), { a: 'middle', c: '--ink', b: act[i] ? 1 : 0 }); xx += w; });
      s += tx(bx0, by - 6, 'Componentes del ECG');
      host.innerHTML = s + '</svg>';
      host.querySelectorAll('[data-k]').forEach((e) => { e.addEventListener('pointerdown', (ev) => { ev.preventDefault(); pick(e.dataset.k); }); });
      oy.textContent = playing ? 'Pausar' : 'Reproducir';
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
    const AD = ['Despolarización', 'Canal tipo L', 'Liberación de Ca²⁺ por Ca²⁺', 'Puente cruzado', 'Se elimina el Ca²⁺', 'Relajación'];
    const AC = [
      null,
      '<b>2 · Se abre el canal de Ca²⁺ de tipo L (DHPR).</b> El Ca²⁺ entra desde el LEC al sarcoplasma. Entre el DHPR y el RyR no hay unión física, como sí la hay en el músculo esquelético. [[K1 s. 258]]',
      '<b>3 · Liberación de Ca²⁺ inducida por Ca²⁺.</b> El Ca²⁺ que entra abre el RyR del RS; el RS libera mucho más Ca²⁺. [[K1 s. 258]]',
      '<b>4 · Puente cruzado.</b> El Ca²⁺ se une a la troponina C, la tropomiosina rueda más hacia el fondo del surco de la actina, se descubren los sitios de unión de la miosina; en el golpe de fuerza la cabeza de miosina arrastra la actina hacia el centro del sarcómero (dependiente de ATP). [[K1 s. 258]]',
      '<b>5 · Se elimina el Ca²⁺.</b> La SERCA lo devuelve al RS y la PMCA lo expulsa (transporte activo primario); el intercambiador Na⁺/Ca²⁺ expulsa 1 Ca²⁺ contra su gradiente a cambio de la entrada de 3 Na⁺; su energía procede del Na⁺ intracelular que la Na⁺/K⁺-ATPasa mantiene bajo (transporte activo secundario). [[K1 s. 258]]',
      '<b>6 · Relajación.</b> El Ca²⁺ desciende a ≈ 0,1 μmol/L y se separa de la troponina C; la tropomiosina vuelve a cubrir los sitios de unión. La relajación también depende del ATP. La contracción duró ≈ 300 ms, desde la despolarización hasta ≈ 50 ms después de la repolarización. [[K1 s. 258]]',
    ];
    const ACa1 = '<b>1 · Despolarización.</b> En el miocito auricular los canales de tipo L están en la membrana superficial; las invaginaciones llamadas caveolas aumentan el área de membrana. [[K1 s. 258]]';
    const LV = [[0.1, 0], [0.34, 0], [1, 0.1], [0.95, 1], [0.45, 0.6], [0.1, 0]];
    el.innerHTML = `<div class="f57-ctl">${seg('Tipo de célula', 'm', [['v', 'Miocito ventricular'], ['a', 'Miocito auricular']], mode)}</div><div class="f57-host"></div><div class="f57-ctl"><button type="button" class="btn ghost f57-bt" data-a="geri">Anterior</button><span class="f57-sayac"></span><button type="button" class="btn ghost f57-bt" data-a="ileri">Siguiente</button><button type="button" class="btn f57-bt" data-a="oynat"></button></div>`;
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
      g += T(10, 18, 'LEC · Ca²⁺ ≈ 1,2 mmol/L', { c: '--ink', b: 1 });
      // sarkolemma
      const memb = V ? 'M8 46 H190 M214 46 H442' : 'M8 46 H442';
      g += pa(memb, '--muted', 5);
      if (V) {
        g += pa('M190 46 V158 Q190 170 202 170 Q214 170 214 158 V46', '--muted', 4, { f: '--warn-soft' });
        g += rc(187, 96, 6, 18, '--warn', '--paper', 1) + rc(211, 96, 6, 18, '--warn', '--paper', 1);
        g += rc(144, 80, 36, 64, '--chip', '--muted', 14) + rc(224, 80, 36, 64, '--chip', '--muted', 14);
        g += rc(176, 98, 6, 18, '--warn', '--ink', 1) + rc(222, 98, 6, 18, '--warn', '--ink', 1);
        g += T(162, 116, 'SR', { a: 'middle', c: '--ink' }) + T(242, 116, 'SR', { a: 'middle', c: '--ink' });
        g += T(202, 192, 'Túbulo T', { a: 'middle', c: '--ink', b: 1 }) + T(202, 208, 'DHPR: canal de Ca²⁺ tipo L', { a: 'middle', c: '--warn' });
        g += T(242, 166, 'RyR', { a: 'middle', c: '--warn', b: 1 }) + ln(240, 148, 226, 118, '--warn', 1);
      } else {
        g += rc(197, 38, 10, 16, '--warn', '--paper', 1) + T(214, 34, 'DHPR (tipo L)', { c: '--warn', s: fs });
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
      g += pump(284, 'PMCA', '(ATP)') + pump(350, 'Na⁺/Ca²⁺', n ? 'interc.' : 'intercambiador') + `<rect x="416" y="34" width="24" height="24" rx="4" style="fill:var(--chip);stroke:var(--muted);opacity:.7"/>` + T(428, 76, 'Na⁺/K⁺', { a: 'middle', s: fs }) + T(428, 76 + fs + 3, 'ATPasa', { a: 'middle' });
      // dalga (adım 1)
      if (step === 0) {
        const wp = V ? 'M8 46 H190 V158 Q190 170 202 170 Q214 170 214 158 V46 H442' : 'M8 46 H442';
        g += `<path d="${wp}" pathLength="1" style="fill:none;stroke:var(--accent);stroke-width:5;stroke-linecap:round;stroke-dasharray:${RM ? '1 0' : '0.18 0.82'};stroke-dashoffset:${RM ? 0 : -(ph % 1)}"/>`;
      }
      // sarkomer
      const cy = 304, dz = slide;
      g += T(225, 250, 'Filamento fino: actina, tropomiosina, troponina C', { a: 'middle' }) + T(225, 366, 'Filamento grueso: miosina (cabezas)', { a: 'middle' });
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
      let out = svgOpen(W, H, 'Liberación de Ca²⁺ inducida por Ca²⁺ y ciclo de puentes cruzados: corte de la célula, sarcómero, nivel de Ca²⁺ citoplásmico e indicadores de tensión', n);
      out += `<g transform="scale(${sc})">${g}</g>`;
      const lab = (s, x, y, o) => tx(x, y, s, o);
      if (!n) {
        out += lab('Ca²⁺ citoplásmico', 528, 40, { a: 'middle', c: '--ink', b: 1 }) + lab('Tensión', 640, 40, { a: 'middle', c: '--ink', b: 1 });
        [[513, gc, '--warn'], [625, gt, '--crit']].forEach(([x, v, c]) => { out += rc(x, 56, 30, 270, '--chip', '--line', 4) + rc(x, 56 + 270 * (1 - v), 30, 270 * v, c, null, 4); });
        out += ln(543, 56 + 270 * 0.9, 556, 56 + 270 * 0.9, '--muted', 1.5) + lab('diástole', 560, 56 + 270 * 0.9 - 14, { c: '--muted' }) + lab('≈ 0,1', 560, 56 + 270 * 0.9 + 2, { c: '--muted' }) + lab('μmol/L', 560, 56 + 270 * 0.9 + 18, { c: '--muted' });
      } else {
        const by = 336;
        out += lab('Ca²⁺ citoplásmico', 8, by + 15, { c: '--ink', b: 1 }) + lab('Tensión', 8, by + 52, { c: '--ink', b: 1 });
        out += rc(150, by, 200, 22, '--chip', '--line', 4) + rc(150, by, 200 * gc, 22, '--warn', null, 4) + rc(150, by + 36, 200, 22, '--chip', '--line', 4) + rc(150, by + 36, 200 * gt, 22, '--crit', null, 4);
        out += ln(150 + 200 * 0.1, by - 4, 150 + 200 * 0.1, by + 26, '--muted', 1, '3 3') + lab('diástole ≈ 0,1 μmol/L', 350, by + 80, { a: 'end' });
      }
      host.innerHTML = out + '</svg>';
      sayac.textContent = `${step + 1} / 6 · ${AD[step]}`;
      oy.textContent = playing ? 'Pausar' : step === 5 ? 'Reiniciar' : 'Reproducir';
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
      ic: { ad: 'Sin vago (intrínseco)', vs: -60, C: 0.571, p3: 0.1, c: '--ink', hr: '90–120/min', es: 'pendiente ↑' },
      rest: { ad: 'Reposo (tono vagal)', vs: -60, C: 0.857, p3: 0.1, c: '--ink', hr: '60–80/min', es: 'pendiente' },
      vag: { ad: 'Vagal intenso', vs: -70, C: 1.333, p3: 0.1, c: '--accent', hr: 'FC ↓', es: 'pendiente ↓' },
      sym: { ad: 'Simpático', vs: -60, C: 0.5, p3: 0.08, c: '--c-clin', hr: 'FC ↑', es: 'pendiente ↑↑' },
    };
    const AC = {
      rest: null,
      ic: '<b>Sin vago.</b> Sin influencia nerviosa, el nodo SA se activa a su frecuencia intrínseca, de 90–120 lpm. [[K1 s. 259]]',
      vag: '<b>Estimulación vagal intensa.</b> Gαi reduce el AMPc, con lo que disminuyen la entrada de Na⁺ por los HCN y la pendiente; los canales de K⁺ abiertos por Gβγ hiperpolarizan la membrana. El retraso AV también se alarga. [[K1 s. 259–260]]',
      sym: '<b>Estimulación simpática.</b> β1 → AMPc: los HCN se abren más, la pendiente aumenta y se alcanza antes el umbral. La PKA aumenta además la entrada de Ca²⁺ (inotropismo), la corriente de K⁺ rectificadora tardía (DPA corta) y la conducción AV. [[K1 s. 259–260]]',
    };
    const AVC = '<b>Si se detiene la conducción AV.</b> Una actividad parasimpática intensa puede detener por completo la conducción AV; las células marcapasos del haz de His y del sistema de Purkinje se activan a 15–40 lpm: ritmo de escape ventricular. [[K1 s. 259]]';
    const CH = {
      ic: [['Sin inervación'], ['Automatismo HCN']],
      rest: 'v', vag: 'v',
      sym: 's',
    };
    const chain = (k) => {
      const b = (t, c = '') => `<span class="f57-bx ${c}">${t}</span>`, ar = '<i aria-hidden="true">→</i>';
      if (k === 'ic') return `<div class="f57-row">${b('Sin inervación')}${ar}${b('Automatismo HCN')}</div>`;
      if (k === 'sym') return `<div class="f57-row">${b('Noradrenalina / adrenalina', 'sy')}${ar}${b('β1', 'sy')}${ar}${b('AMPc ↑, PKA ↑', 'sy')}</div><div class="f57-row f57-br"><div>${b('HCN ↑ → pendiente ↑ (FC ↑)', 'sy')}</div><div>${b('Fosforilación de canales de Ca²⁺ tipo L → inotropismo ↑', 'sy')}</div><div>${b('Corriente rectificadora tardía de K⁺ ↑ → DPA ↓', 'sy')}</div><div>${b('Conducción AV ↑', 'sy')}</div></div>`;
      return `<div class="f57-row">${b('ACh', 'va')}${ar}${b('Receptor acoplado a Gi', 'va')}</div><div class="f57-row f57-br"><div>${b('Gαi → adenilato ciclasa ↓ → AMPc ↓ → HCN ↓ → pendiente ↓', 'va')}</div><div>${b('Gβγ → Kir acoplado a proteína G ↑ → salida de K⁺ → hiperpolarización', 'va')}</div></div>`;
    };
    let sel = 'rest', av = false, prog = 1, tcur = 0;
    let cur = { vs: -60, C: 0.857, p3: 0.1 }, from = cur;
    el.innerHTML = `<div class="f57-ctl">${seg('Estado autonómico', 'd', Object.keys(ST).map((k) => [k, ST[k].ad]), sel)}<button type="button" class="btn ghost f57-bt" data-a="av" aria-pressed="false">Si se detiene la conducción AV</button></div><div class="f57-host"></div><div class="f57-ctl"><span class="f57-hr" aria-live="polite"></span></div><div class="f57-zincir" aria-label="Cadena del mecanismo"></div>`;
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
      let s = svgOpen(W, H, 'Potencial de acción del nodo SA durante 3 segundos; la pendiente de la fase 4 y la frecuencia en el estado autonómico seleccionado se comparan con la curva de reposo', n);
      [20, 0, -40, -60, -80].forEach((v) => { s += ln(x0, Y(v), x1, Y(v), '--line', 1) + tx(x0 - 5, Y(v) + 4, String(v).replace('-', '−'), { a: 'end' }); });
      s += ln(x0, Y(-40), x1, Y(-40), '--crit', 1, '5 4') + tx(x1, Y(-40) - 5, 'Umbral −40 mV', { a: 'end', c: '--crit' });
      for (let t = 0; t <= 3; t += 0.5) s += tx(X(t), ya1 + 18, String(t).replace('.', ','), { a: 'middle' });
      s += tx(x1, ya1 + 34, 's', { a: 'end' }) + tx(x0, 12, 'mV');
      const base = fn(ST.rest);
      if (sel !== 'rest') s += pa(P(sample(base, 0, 3, 0.01).map(([t, v]) => [X(t), Y(v)])), '--muted', 1.5, { d: '5 4' });
      const f = fn(cur), col = ST[sel].c;
      s += pa(P(sample(f, 0, 3, 0.01).map(([t, v]) => [X(t), Y(v)])), col, 2.8);
      // eğim etiketi
      const t1 = cur.C * 0.3, v1 = f(t1);
      s += tx(Math.max(84, X(t1) - 8), Y(v1) - 14, ST[sel].es, { a: 'end', c: col === '--ink' ? '--ink' : col, b: 1 });
      if (sel === 'vag') s += tx(x1, Y(-70) + 16, '−70 mV (hiperpolarizado)', { a: 'end', c: '--accent' });
      if (!RM) s += ci(X(tcur), Y(f(tcur)), 5.5, col === '--ink' ? '--ink' : col, '--paper');
      if (av) {
        const sy = ya1 + 40, sh = 44;
        s += rc(x0, sy, x1 - x0, sh, '--paper', '--line', 6) + tx(x0 + 4, sy - 5, 'Ventrículo', { c: '--ink', b: 1 }) + ln(x0, sy + sh - 8, x1, sy + sh - 8, '--line', 1);
        [0.45, 2.45].forEach((t) => { s += pa(`M${f1(X(t))} ${sy + sh - 8} L${f1(X(t) + 3)} ${sy + 6} L${f1(X(t) + 9)} ${sy + 6} L${f1(X(t) + 12)} ${sy + sh - 8}`, '--crit', 2.4); });
        s += tx(x1 - 4, sy + 18, 'Ritmo de escape ventricular 15–40 lpm', { a: 'end', c: '--crit', b: 1 });
        s += tx(x0, 12, '', {}) + tx(x1, 12, 'Se mantiene la frecuencia del nodo SA (auricular)', { a: 'end' });
      }
      host.innerHTML = s + '</svg>';
      hrEl.textContent = av ? 'Ventrículo ≈ 15–40 lpm (escape)' : 'FC  ' + ST[sel].hr;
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
    const DR = { tip: 'AL típico', bup: 'Bupivacaína', lev: 'Levobupivacaína' };
    const BANDS = {
      tip: { m: [[25, 50], [50, 75]], k: [[65, 85], [85, 100]] },
      bup: { m: [[25, 50], [50, 75]], k: [[20, 55], [55, 100]] },
      lev: { m: [[32, 57], [57, 82]], k: [[65, 85], [85, 100]] },
    };
    const RANK = [['Excitación SNC', 1], ['Depresión SNC', 2], ['depresión cardiaca', 3], ['FV', 4]];
    const AC = {
      1: '<b>Fase excitatoria.</b> Se bloquean los canales de Na⁺ de las interneuronas inhibidoras: acúfenos, entumecimiento perioral, convulsiones. Aumente la concentración. [[K1 s. 260]]',
      2: '<b>Fase depresiva.</b> También se bloquean las interneuronas excitadoras: depresión global del SNC, coma, depresión respiratoria. [[K1 s. 260]]',
      3: '<b>Toxicidad cardiaca.</b> Se bloquean los canales de Na⁺ y también los de K⁺ y Ca²⁺; los primeros signos son depresión miocárdica directa y bradicardia. [[K1 s. 260]]',
      4: '<b>Fibrilación ventricular refractaria.</b> Es consecuencia de una concentración aún mayor. [[K1 s. 260]]',
    };
    const BUP = ' Con la bupivacaína los signos cardiacos pueden preceder a los del SNC: alta afinidad por los canales de Na⁺ del corazón y unión a los canales de Ca²⁺ con inhibición de la liberación de Ca²⁺ desde el RS. [[K1 s. 261]]';
    const LEV = '<b>Levobupivacaína.</b> Es el enantiómero S puro de la bupivacaína; como los canales iónicos son estereoespecíficos, su toxicidad cardiaca y en el SNC es menor que la de la bupivacaína racémica. [[K1 s. 261]]';
    const LIP = '<b>Intralipid®.</b> Tratamiento específico además del soporte. Se piensa que actúa como un sumidero lipídico que atrae la bupivacaína liposoluble desde el plasma y desde los canales iónicos del corazón; el mecanismo es controvertido. [[K1 s. 261]]';
    let drug = 'tip', val = 30, lipid = false, lq = 0, v0 = 0, lipRun = false, showLipCap = false;
    el.innerHTML = `${seg('Anestésico local', 'd', Object.keys(DR).map((k) => [k, DR[k]]), drug)}<div class="f57-host"></div><label class="f57-rng f57-lrng"><span>Concentración plasmática (relativa) →</span><input type="range" min="0" max="100" step="1" value="30" aria-label="Concentración plasmática (relativa)"></label><div class="f57-host2"></div><div class="f57-ctl">${btnHtml('Intralipid®', 'data-a="lip"')}<span class="f57-not">Sumidero lipídico (mecanismo controvertido)</span></div><ul class="f57-sem"></ul>`;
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
      let s = svgOpen(W, H, 'Bandas de toxicidad en el SNC y en el corazón a lo largo del eje de concentración plasmática; la posición del control deslizante se marca con una línea', n);
      const brain = (cx, cy, c) => `<g transform="translate(${cx - 22} ${cy - 20})"><path d="M22 4 C8 0 -2 10 2 22 C-2 32 8 42 20 38 C26 44 36 42 40 34 C48 32 48 18 40 12 C40 4 30 0 22 4 Z" style="fill:var(${c});stroke:var(--ink);stroke-width:1.6;opacity:.9"/><path d="M22 6 V38 M12 14 Q18 20 12 28 M32 14 Q26 20 32 28" style="fill:none;stroke:var(--ink);stroke-width:1.2"/></g>`;
      const heart = (cx, cy, c) => `<g transform="translate(${cx - 22} ${cy - 20})"><path d="M22 40 C-4 22 2 2 14 2 C20 2 22 8 22 10 C22 8 24 2 30 2 C42 2 48 22 22 40 Z" style="fill:var(${c});stroke:var(--ink);stroke-width:1.6;opacity:.9"/></g>`;
      const colM = act.includes(2) ? '--crit-soft' : act.includes(1) ? '--warn-soft' : '--chip';
      const colK = act.includes(4) ? '--crit-soft' : act.includes(3) ? '--warn-soft' : '--chip';
      const ic = n ? [[70, 48], [250, 48]] : [[48, mY + 26], [48, kY + 26]];
      s += brain(ic[0][0], ic[0][1], colM) + heart(ic[1][0], ic[1][1], colK);
      if (n) { s += tx(70, 82, 'SNC', { a: 'middle', c: '--ink', b: 1 }) + tx(250, 82, 'Corazón', { a: 'middle', c: '--ink', b: 1 }); }
      else { s += tx(48, mY + 62, 'SNC', { a: 'middle', c: '--ink', b: 1 }) + tx(48, kY + 62, 'Corazón', { a: 'middle', c: '--ink', b: 1 }); }
      const row = (y, bands, names, cols, rowTag) => {
        let o = rc(x0, y, x1 - x0, rh, '--paper', '--line', 6);
        bands.forEach(([a, b], i) => { o += rc(X(a), y, X(b) - X(a), rh, cols[i], val >= a && val <= b ? '--ink' : '--line', 4, `style="stroke-width:${val >= a && val <= b ? 2.5 : 1}"`) + lbl(names[i], (X(a) + X(b)) / 2, y + rh / 2, X(b) - X(a) - 6, n ? 12 : 12.5); });
        return o;
      };
      s += row(mY, B.m, ['Fase excitatoria', 'Fase depresiva'], ['--warn-soft', '--crit-soft']);
      s += row(kY, B.k, n ? ['Depresión', 'FV'] : ['Depresión miocárdica', 'FV refractaria'], ['--warn-soft', '--crit-soft']);
      if (drug === 'bup') s += tx(X(20), kY + rh + 16, '↑ Puede no haber aviso', { c: '--crit', b: 1 });
      if (drug === 'lev') s += tx(x0, kY + rh + 16, 'Enantiómero S: toxicidad cardiaca y en el SNC menor que la de la bupivacaína racémica', { c: '--ink', s: n ? 11.5 : 12.5 }).replace('<text', '<text');
      s += `<line x1="${f1(X(val))}" y1="${mY - 8}" x2="${f1(X(val))}" y2="${kY + rh + 6}" style="stroke:var(--accent);stroke-width:2.5"/>`;
      host.innerHTML = s + '</svg>';
      // plazma + lipit havuzu
      const w2 = n ? 360 : 680, h2 = n ? 96 : 100;
      let t2 = svgOpen(w2, h2, 'Moléculas del fármaco en el plasma; al administrar Intralipid son atraídas al sumidero lipídico', n);
      const px0 = n ? 16 : 96, px1 = n ? 220 : 400, py = 14, ph2 = 70;
      t2 += rc(px0, py, px1 - px0, ph2, '--paper', '--line', 8) + tx(px0 + 6, py + 16, 'Plasma', { c: '--ink', b: 1 });
      const lx = n ? 300 : 540, ly = py + ph2 / 2 + 4;
      if (lipid) t2 += ci(lx, ly, 28, '--warn-soft', '--warn') + tx(lx, ly + 52 - 8, 'Sumidero lipídico', { a: 'middle', c: '--ink', s: n ? 12 : 12.5 }).replace('y="', 'y="');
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
      if (act.includes(1)) items.push('<b>SNC · fase excitatoria:</b> acúfenos · entumecimiento perioral · convulsiones (bloqueo de los canales de Na⁺ en las interneuronas inhibidoras)');
      if (act.includes(2)) items.push('<b>SNC · fase depresiva:</b> coma · depresión respiratoria (bloqueo también en las interneuronas excitadoras)');
      if (act.includes(3)) items.push('<b>Corazón:</b> depresión miocárdica · bradicardia (bloqueo de los canales de Na⁺ + K⁺ + Ca²⁺)');
      if (act.includes(4)) items.push('<b>Corazón:</b> FV refractaria');
      sem.innerHTML = items.length ? items.map((t) => `<li>${t}</li>`).join('') : '<li>A esta concentración no hay banda de síntomas. Arrastre el control deslizante hacia la derecha.</li>';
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
      din: { ad: 'Reposo', N: () => 70, T: () => 100 },
      lar: { ad: 'Laringoscopia', N: (t) => 70 + (t < 2 ? 0 : 56 * (1 - Math.exp(-(t - 2) / 0.08)) * Math.exp(-(t - 2) / 0.7)), T: () => 100, ok: [2, 'Laringoscopia'] },
      egz: { ad: 'Ejercicio', N: (t) => 70 + 70 * (rise(t, 2, 0.35) - rise(t, 6, 0.4)), T: (t) => (t < 6 ? 100 + 28 * rise(t, 2, 1.8) : 100 + 28 * rise(6, 2, 1.8) * Math.exp(-(t - 6) / 2.2)), band: [2, 6] },
      atr: { ad: 'Atropina', N: (t) => 70 + 36 * rise(t, 2, 0.5) * (t < 6.5 ? 1 : Math.exp(-(t - 6.5) / 1.5)), T: (t) => 100 + (t < 5 ? 0 : 30 * rise(t, 5, 0.5) * (t < 8 ? 1 : Math.exp(-(t - 8) / 1.2))), ok: [2, 'Atropina'], ok2: [5, 'Isoprenalina'] },
      adr: { ad: 'Adrenalina', N: (t) => 70 + 30 * rise(t, 2, 0.6) * Math.exp(-(t - 2 > 0 ? t - 2 : 0) / 4), T: (t) => 100 + 56 * rise(t, 2, 0.6) * Math.exp(-(t - 2 > 0 ? t - 2 : 0) / 4), ok: [2, 'Adrenalina'] },
    };
    const AC = {
      din: null,
      lar: '<b>Laringoscopia.</b> Se han perdido los reflejos y no se produce la respuesta cardiovascular habitual a la laringoscopia ni a la tracción del peritoneo. La caída de la resistencia vascular sistémica provocada por los anestésicos se tolera mal; si no se mantiene la precarga, puede aparecer una hipotensión grave. [[K1 s. 261]]',
      egz: '<b>Ejercicio.</b> La FC aumenta despacio y desciende despacio con el reposo. Los receptores β1 responden a las catecolaminas circulantes liberadas por la médula suprarrenal; el reflejo de Bainbridge también puede contribuir. [[K1 s. 261]]',
      atr: '<b>Atropina, glicopirrolato.</b> Son antagonistas competitivos del receptor muscarínico M2 de ACh; no hay ACh que antagonizar, por lo que son ineficaces. Para aumentar la FC puede usarse isoprenalina. [[K1 s. 261]]',
      adr: '<b>Adrenalina, noradrenalina.</b> La denervación simpática aumenta el número de receptores β1 (regulación al alza); la respuesta del corazón trasplantado es exagerada. [[K1 s. 261]]',
    };
    let sel = 'din', prog = 1;
    el.innerHTML = `${seg('Escenario', 's', Object.keys(S).map((k) => [k, S[k].ad]), sel)}<div class="f57-host"></div>`;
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
      let s = svgOpen(W, H, 'Respuesta de la frecuencia cardiaca del corazón normal y del trasplantado: en el escenario seleccionado se comparan las dos curvas a lo largo del tiempo', n);
      if (n) {
        s += heartG(24, 8, 0, false) + heartG(200, 8, 0, true) + tx(80, 142, 'Corazón normal', { a: 'middle', c: '--ink', b: 1 }) + tx(256, 142, 'Corazón trasplantado', { a: 'middle', c: '--ink', b: 1 });
        s += tx(8, 166, 'vago', { c: '--accent', b: 1 }) + tx(62, 166, 'simpático', { c: '--c-clin', b: 1 });
      } else {
        s += heartG(30, 18, 0, false) + heartG(30, 176, 0, true) + tx(85, 152, 'Corazón normal', { a: 'middle', c: '--ink', b: 1 }) + tx(85, 310, 'Corazón trasplantado', { a: 'middle', c: '--ink', b: 1 });
        s += tx(150, 40, 'vago', { c: '--accent', b: 1 }) + tx(150, 58, 'simpático', { c: '--c-clin', b: 1 });
      }
      if (c.band) s += rc(X(c.band[0]), cy0, X(c.band[1]) - X(c.band[0]), cy1 - cy0, '--warn-soft', null, 0) + tx((X(c.band[0]) + X(c.band[1])) / 2, cy0 + 16, 'Ejercicio', { a: 'middle', c: '--ink', b: 1 });
      s += ln(cx0, cy1, cx1, cy1, '--muted', 1.2) + ln(cx0, cy0, cx0, cy1, '--muted', 1.2) + tx(cx0 - 6, cy0 + 4, 'FC', { a: 'end', c: '--ink', b: 1 });
      for (let t = 0; t <= 10; t += 2) s += ln(X(t), cy1, X(t), cy1 + 4, '--muted') + tx(X(t), cy1 + 18, String(t), { a: 'middle' });
      s += tx(cx1, cy1 + 34, 'min (ilustrativos)', { a: 'end' });
      s += ln(cx0, Y(100), cx1, Y(100), '--line', 1, '5 4');
      if (sel === 'din') s += tx(cx1, Y(100) - 6, '≈ 100/min', { a: 'end', c: '--accent-ink', b: 1 });
      const lim = prog * 10;
      const crv = (fn, col, w) => pa(P(sample(fn, 0, lim, 0.05).map(([t, v]) => [X(t), Y(clamp(v, 40, 160))])), col, w);
      s += crv(c.N, '--ink', 2.8) + crv(c.T, '--accent', 2.8);
      [c.ok, c.ok2].forEach((o, i) => { if (o) s += pa(`M${f1(X(o[0]))} ${cy0} v 18`, i ? '--muted' : '--ink', 2.2) + pa(`M${f1(X(o[0]) - 5)} ${cy0 + 12} l 5 7 l 5 -7`, i ? '--muted' : '--ink', 2.2) + tx(X(o[0]) + 7, cy0 + 12, o[1], { c: i ? '--muted' : '--ink', b: 1 }); });
      host.innerHTML = s + '</svg>';
      el.querySelector('.f57-lej') || host.insertAdjacentHTML('afterend', '<ul class="f57-lej"><li><i style="background:var(--ink)"></i>Corazón normal</li><li><i style="background:var(--accent)"></i>Corazón trasplantado</li></ul>');
    }
    el.querySelectorAll('[data-s]').forEach((b) => b.addEventListener('click', () => { sel = b.dataset.s; setSeg(el, 's', sel); if (AC[sel]) K.setCap(AC[sel]); else K.defCap(); prog = RM ? 1 : 0; draw(); }));
    draw();
    const stop = ticker(el, (dt) => { if (prog < 1) { prog = Math.min(1, prog + dt / 0.8); draw(); } });
    return () => { stop(); K.stop(); };
  };
})();
