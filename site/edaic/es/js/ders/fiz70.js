/* Bölüm 70 · Asit–baz fizyolojisi — bileşenler (tarif: docs/tasarim/fiz70.md; K1 s. 329–337).
   Tek dar yerleşim: SVG viewBox 360 birim genişliğinde, geniş ekranda en çok 560 px ile ortalanır.
   Modeller şematiktir; kitap sayıları ilgili viz-foot'ta belirtilir. */
(function () {
  'use strict';
  const { ticker, REF, RM } = window.VIZ_YARDIM;
  const VIZ = window.VIZ;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, f) => a + (b - a) * f;
  const ease = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
  const fm = (v, d = 1) => (Math.round(v * Math.pow(10, d) + (v < 0 ? -1e-9 : 1e-9)) / Math.pow(10, d)).toFixed(d).replace('.', ',').replace('-', '−');
  const capSet = (el, html) => { const c = el.closest('.viz').querySelector('.viz-cap'); if (c) c.innerHTML = REF(html); };
  const T = (x, y, s, c = '', a = 'start') => `<text x="${x}" y="${y}" class="${c}" text-anchor="${a}">${s}</text>`;
  const R = (x, y, w, h, k = '', rx = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${k}"/>`;
  const C = (x, y, r, k = '') => `<circle cx="${x}" cy="${y}" r="${r}" class="${k}"/>`;
  const L = (x1, y1, x2, y2, k = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${k}"/>`;
  const RENKLER = ['ink', 'crit', 'ok', 'acc', 'muted', 'co2', 'warn', 'nh'];
  const defs = (nm) => `<defs>${RENKLER.map((c) => `<marker id="f70-${nm}-${c}" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="f70-mk-${c}"/></marker>`).join('')}</defs>`;
  const AR = (nm, x1, y1, x2, y2, c = 'ink', w = 2, dash = false) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="f70-ln f70-s-${c}${dash ? ' f70-dash' : ''}" style="stroke-width:${w}" marker-end="url(#f70-${nm}-${c})"/>`;
  const svgOpen = (nm, w, h, aria) => `<svg class="f70-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${defs(nm)}`;
  const seg = (ad, key, opts, cur) => `<div class="seg" role="group" aria-label="${ad}">${opts.map(([v, l]) => `<button type="button" data-${key}="${v}" aria-pressed="${String(String(v) === String(cur))}">${l}</button>`).join('')}</div>`;
  const segSet = (el, key, v) => el.querySelectorAll(`[data-${key}]`).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[key] === String(v))));
  const hBand = (p) => (p < 7.35 ? 'acidemia' : p > 7.45 ? 'alcalemia' : 'normal');
  const hCls = (p) => (p < 7.35 ? 'crit' : p > 7.45 ? 'acc' : 'ok');
  // pH şeridi: x0..x1 arası p0..p1; arka plan üç bant
  const phBand = (x0, x1, y, h, p0, p1) => {
    const X = (p) => x0 + ((p - p0) / (p1 - p0)) * (x1 - x0);
    return R(X(p0), y, X(7.35) - X(p0), h, 'f70-k-crit', 0) + R(X(7.35), y, X(7.45) - X(7.35), h, 'f70-k-ok', 0) + R(X(7.45), y, X(p1) - X(7.45), h, 'f70-k-acc', 0);
  };
  const phMark = (X, y, p, h = 26) => `<path d="M${X - 6} ${y - 9}L${X + 6} ${y - 9}L${X} ${y}z" class="f70-mark"/>` + L(X, y, X, y + h, 'f70-mline');
  const wrapHTML = (inner, cls = '') => `<div class="f70-w ${cls}">${inner}</div>`;

  /* ---------- Adımlı bileşen çerçevesi (be, pct, nh4) ---------- */
  function adimli(el, n, kur) {
    // kur(svgEl, durum) -> çizim işlevi; durum: {s, u, t}
    el.innerHTML = wrapHTML(`<div class="f70-stage"></div>
      <div class="btn-row f70-st"><button type="button" class="btn ghost" data-a="geri">← Atrás</button><button type="button" class="btn" data-a="ileri">Siguiente →</button><button type="button" class="btn ghost" data-a="oynat" aria-pressed="false">Reproducir</button></div>
      <div class="f70-dots" role="group" aria-label="Seleccionar paso">${Array.from({ length: n }, (_, i) => `<button type="button" data-k="${i}" aria-label="Paso ${i + 1}" aria-pressed="${i === 0}">${i + 1}</button>`).join('')}</div>`);
    const stage = el.querySelector('.f70-stage');
    const st = { s: 0, u: RM ? 1 : 0, t: 0, play: false };
    const ciz = kur(stage, st);
    let acc = 0, zaman = 0;
    const ui = () => {
      el.querySelector('[data-a=geri]').disabled = st.s === 0;
      const ile = el.querySelector('[data-a=ileri]'); ile.textContent = st.s === n - 1 ? 'Reiniciar' : 'Siguiente →';
      el.querySelectorAll('[data-k]').forEach((b) => { const k = +b.dataset.k; b.setAttribute('aria-pressed', String(k === st.s)); b.classList.toggle('gecti', k < st.s); });
      const pl = el.querySelector('[data-a=oynat]'); pl.textContent = st.play ? 'Pausar' : 'Reproducir'; pl.setAttribute('aria-pressed', String(st.play));
    };
    const git = (s) => { st.s = ((s % n) + n) % n; st.u = RM ? 1 : 0; zaman = 0; acc = 0; ui(); ciz(); if (st.onStep) st.onStep(st.s); };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.k !== undefined) { git(+b.dataset.k); return; }
      const a = b.dataset.a;
      if (a === 'geri') git(st.s - 1);
      else if (a === 'ileri') git(st.s === n - 1 ? 0 : st.s + 1);
      else if (a === 'oynat') { st.play = !st.play; ui(); }
    });
    const stop = ticker(el, (dt) => {
      st.t += dt; zaman += dt;
      if (st.play) { acc += dt; if (acc > 3.5) { acc = 0; git(st.s + 1); return; } }
      if (RM) return;
      const u = clamp(zaman / 1.8, 0, 1);
      if (u !== st.u || st.anim) { st.u = u; ciz(); }
    });
    ui(); ciz(); if (st.onStep) st.onStep(0);
    return stop;
  }

  /* ---------- 1 · f70_ph ---------- */
  VIZ.f70_ph = (el) => {
    let ph = 7.4;
    el.innerHTML = wrapHTML(`<div class="f70-stage"></div>
      <label class="f70-rng"><span>pH <b data-o="p"></b></span><input type="range" min="6.8" max="7.8" step="0.01" value="7.4" aria-label="pH"></label>
      <div class="f70-chips">${[['7.40', '7,40'], ['7.35', '7,35'], ['7.45', '7,45'], ['7.00', '7,00']].map(([v, l]) => `<button type="button" class="btn ghost" data-v="${v}">${l}</button>`).join('')}</div>`);
    const stage = el.querySelector('.f70-stage'), rng = el.querySelector('input'), out = el.querySelector('[data-o=p]');
    const X0 = 20, X1 = 340, XP = (p) => X0 + (p - 6.8) * 320;
    const draw = () => {
      const h = Math.round(Math.pow(10, 9 - ph)), x = XP(ph), oran = Math.pow(10, 9 - ph) / 40;
      const bx = clamp(x, 52, 308);
      stage.innerHTML = svgOpen('ph', 360, 250, 'Regla de pH y barra lineal de [H⁺]') +
        T(20, 22, 'Escala de pH', 'f70-m') + phBand(X0, X1, 54, 16, 6.8, 7.8) +
        [6.8, 7.0, 7.2, 7.4, 7.6, 7.8].map((p) => L(XP(p), 70, XP(p), 75, 'f70-axis') + T(XP(p), 88, fm(p, 1), 'f70-tk', 'middle')).join('') +
        phMark(x, 54, ph, 16) + R(bx - 36, 14, 72, 22, 'f70-box') + T(bx, 30, 'pH ' + fm(ph, 2), 'f70-b', 'middle') +
        T(20, 108, 'Acidemia < 7,35', 'f70-m f70-tc-crit') + T(340, 108, 'Alcalemia > 7,45', 'f70-m f70-tc-acc', 'end') +
        T(20, 140, 'Barra de [H⁺] (lineal, nmol/L)', 'f70-m') +
        R(20, 150, 320, 22, 'f70-bar-bg', 4) + R(20, 150, Math.max(1, h * 2), 22, 'f70-k-crit', 4) +
        L(100, 144, 100, 180, 'f70-ref') + T(104, 194, 'pH 7,4 = 40 nmol/L', 'f70-m') +
        T(20, 224, '[H⁺] = ' + h + ' nmol/L', 'f70-big') + T(340, 224, 'Respecto a 7,4: × ' + fm(oran, 1), 'f70-b', 'end') + '</svg>';
      out.textContent = fm(ph, 2);
      rng.value = ph;
    };
    const cap = () => {
      const p = fm(ph, 2), h = Math.round(Math.pow(10, 9 - ph)), r = fm(Math.pow(10, 9 - ph) / 40, 1), pi = Math.round(ph * 100);
      let t;
      if (pi === 740) { el.closest('.viz').querySelector('.viz-cap').innerHTML = REF('<b>pH 7,40.</b> [H⁺] 40 nmol/L: pH corporal normal. Mueva el control deslizante del pH. [[K1 s. 329]]'); return; }
      if (pi === 700) t = '<b>pH 7,00.</b> [H⁺] 100 nmol/L: el pH solo bajó 0,4, pero [H⁺] aumentó más del doble. [[K1 s. 329]]';
      else if (pi < 700) t = `<b>pH ${p}.</b> [H⁺] ${h} nmol/L. La escala es logarítmica; el pH no tiene unidades. [[K1 s. 329]]`;
      else if (pi < 735) t = `<b>pH ${p}: acidemia.</b> [H⁺] ${h} nmol/L, ${r} veces el valor normal. [[K1 s. 329]]`;
      else if (pi === 735) t = `<b>pH ${p}.</b> Límite inferior del intervalo normal (acidemia < 7,35); [H⁺] ${h} nmol/L. [[K1 s. 329]]`;
      else if (pi < 745) t = `<b>pH ${p}.</b> [H⁺] ${h} nmol/L: dentro del intervalo normal (7,35–7,45). [[K1 s. 329]]`;
      else if (pi === 745) t = `<b>pH ${p}.</b> Límite superior del intervalo normal (alcalemia > 7,45); [H⁺] ${h} nmol/L. [[K1 s. 329]]`;
      else t = `<b>pH ${p}: alcalemia.</b> [H⁺] ${h} nmol/L. [[K1 s. 329]]`;
      capSet(el, t);
    };
    rng.addEventListener('input', () => { ph = +rng.value; draw(); cap(); });
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (b) { ph = +b.dataset.v; draw(); cap(); } });
    draw();
    return () => {};
  };

  /* ---------- 2 · f70_hh ---------- */
  VIZ.f70_hh = (el) => {
    let hco = 24, pco = 5.3;
    const PRE = [['n', 'Normal', 24, 5.3], ['h', 'HCO₃⁻ a la mitad', 12, 5.3], ['p8', 'PaCO₂ 8 kPa', 24, 8], ['p35', 'PaCO₂ 3,5 kPa', 24, 3.5]];
    el.innerHTML = wrapHTML(`<div class="f70-stage"></div>
      <label class="f70-rng"><span>HCO₃⁻ (mmol/L) <b data-o="h"></b> <i>normal 24</i></span><input type="range" data-r="h" min="8" max="45" step="1" value="24" aria-label="HCO₃⁻ mmol/L"></label>
      <label class="f70-rng"><span>PaCO₂ (kPa) <b data-o="p"></b> <i>normal 5,3</i></span><input type="range" data-r="p" min="2.5" max="12" step="0.1" value="5.3" aria-label="PaCO₂ kPa"></label>
      ${seg('Valores predefinidos', 'pre', PRE.map((p) => [p[0], p[1]]), 'n')}`);
    const stage = el.querySelector('.f70-stage');
    const hh = () => { const co = 0.23 * pco, r = hco / co; return { co, r, ph: 6.1 + Math.log10(r) }; };
    const draw = () => {
      const { co, r, ph } = hh();
      const deg = clamp(Math.log10(r / 20) * 40, -15, 15), th = (deg * Math.PI) / 180, k = 1.9;
      const lx = 180 - 105 * Math.cos(th), ly = 125 + 105 * Math.sin(th), rx = 180 + 105 * Math.cos(th), ry = 125 - 105 * Math.sin(th);
      const lh = hco * k, rh = co * 10 * k;
      const X = (p) => 20 + ((clamp(p, 7, 7.8) - 7) / 0.8) * 320;
      stage.innerHTML = svgOpen('hh', 360, 410, 'Balanza de Henderson–Hasselbalch: la relación entre HCO₃⁻ y 0,23 × PaCO₂ determina el pH') +
        `<path d="M180 125L160 175L200 175z" class="f70-k-chip"/>` + L(lx, ly, rx, ry, 'f70-beam') + C(180, 125, 5, 'f70-pivot') +
        R(lx - 24, ly - 3 - lh, 48, lh, 'f70-k-acc', 3) + R(rx - 24, ry - 3 - rh, 48, rh, 'f70-k-co2', 3) +
        T(lx, ly - 7 - lh, fm(hco, 0), 'f70-b', 'middle') + T(rx, ry - 7 - rh, fm(co * 10, 1), 'f70-b', 'middle') +
        T(10, 196, 'HCO₃⁻', 'f70-b f70-tc-acc') + T(10, 211, '(metabólico)', 'f70-m') +
        T(350, 196, '0,23 × PaCO₂ (escala × 10)', 'f70-b f70-tc-co2', 'end') + T(350, 211, '(respiratorio)', 'f70-m', 'end') +
        T(180, 232, 'relación = ' + fm(r, 1) + ' : 1', 'f70-big', 'middle') +
        R(10, 246, 340, 62, 'f70-box', 8) +
        T(20, 266, `pH = 6,1 + log₁₀ ( ${fm(hco, 0)} / (0,23 × ${fm(pco, 1)}) )`, 'f70-eq') +
        T(20, 290, `   = 6,1 + log₁₀ ( ${fm(r, 1)} ) = <tspan class="f70-b f70-tc-${hCls(ph)}">${fm(ph, 2)}</tspan>${hco === 24 && pco === 5.3 ? ' ≈ 7,4' : ''}`, 'f70-eq') +
        phBand(20, 340, 340, 14, 7, 7.8).replace(/class="f70-k-/g, 'class="f70-k-') + phMark(X(ph), 340, ph, 14) +
        [7, 7.2, 7.4, 7.6, 7.8].map((p) => T(X(p), 372, fm(p, 1), 'f70-tk', 'middle')).join('') +
        T(20, 330, 'pH', 'f70-m') + T(340, 396, hBand(ph).replace(/^./, (c) => c.toUpperCase()), 'f70-b f70-tc-' + hCls(ph), 'end') + '</svg>';
      el.querySelector('[data-o=h]').textContent = fm(hco, 0); el.querySelector('[data-o=p]').textContent = fm(pco, 1);
    };
    const cap = () => {
      const { r, ph } = hh(), p2 = fm(ph, 2), rr = fm(r, 1);
      if (hco === 24 && pco === 5.3) { el.closest('.viz').querySelector('.viz-cap').innerHTML = REF('<b>Plasma normal.</b> HCO₃⁻ 24 mmol/L, PaCO₂ 5,3 kPa: 6,1 + log₁₀(24 / 1,22) ≈ 7,4. Cambie el HCO₃⁻ o la PaCO₂. [[K1 s. 330]]'); return; }
      if (pco === 5.3) capSet(el, `<b>HCO₃⁻ ${fm(hco, 0)} mmol/L.</b> Base conjugada ${hco < 24 ? 'disminuyó' : 'aumentó'}; relación ${rr} : 1, pH ${p2}. Es un cambio en sentido metabólico. [[K1 s. 330]]`);
      else if (hco === 24) capSet(el, `<b>PaCO₂ ${fm(pco, 1)} kPa.</b> CO₂ disuelto (H₂CO₃) ${pco > 5.3 ? 'aumentó' : 'disminuyó'}; relación ${rr} : 1, pH ${p2}. Es un cambio en sentido respiratorio. [[K1 s. 330]]`);
      else capSet(el, `<b>HCO₃⁻ ${fm(hco, 0)}, PaCO₂ ${fm(pco, 1)}.</b> El pH no depende de cada valor por separado, sino de la relación entre ambos: relación ${rr} : 1, pH ${p2}. [[K1 s. 330]]`);
    };
    el.addEventListener('input', (e) => { const r = e.target.dataset.r; if (!r) return; if (r === 'h') hco = +e.target.value; else pco = Math.round(+e.target.value * 10) / 10; segSet(el, 'pre', ''); draw(); cap(); });
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-pre]'); if (!b) return; const p = PRE.find((q) => q[0] === b.dataset.pre); hco = p[2]; pco = p[3]; el.querySelector('[data-r=h]').value = hco; el.querySelector('[data-r=p]').value = pco; segSet(el, 'pre', p[0]); draw(); cap(); });
    draw();
    return () => {};
  };

  /* ---------- 3 · f70_sinif ---------- */
  VIZ.f70_sinif = (el) => {
    const D = {
      sa: { ad: 'Acidosis respiratoria', k: 'crit', ok: '↓', pri: ['V̇A ↓ → PaCO₂ ↑ (> 6,0 kPa)', 'co2', 'up'], hco: ['hco', 'up', true], nd: ['Depresión del centro respiratorio: opioides, hipoventilación por obesidad', 'Neuromuscular: Guillain–Barré, miastenia grave', 'Pared torácica: tórax inestable', 'Vía aérea: asma, EPOC', 'Parénquima: SDRA'], an: ['Ventilación mecánica insuficiente (hipercapnia permisiva en el SDRA)', 'Hipertermia maligna (producción de CO₂ ↑)', 'CO₂ externo: reinhalación, insuflación laparoscópica'], komp: ['Días: el riñón aumenta la reabsorción de HCO₃⁻ → HCO₃⁻ > 26 mmol/L (EPOC, SDRA, hipoventilación por obesidad)'], kref: 's. 330–331' },
      ma: { ad: 'Acidosis metabólica', k: 'crit', pri: ['Ácido fijo ↑ → HCO₃⁻ ↓ (< 22 mmol/L)'], nd: ['Endógeno: ácido láctico', 'Exógeno: salicilato', 'Hiato aniónico para distinguir la causa'], komp: ['Rápida: V̇A ↑ → PaCO₂ ↓ (compensación respiratoria)'], kref: 's. 331' },
      sal: { ad: 'Alcalosis respiratoria', k: 'acc', pri: ['V̇A ↑ → PaCO₂ ↓ (< 4,7 kPa)'], nd: ['Central: traumatismo craneal, dolor, ansiedad, progesterona (embarazo), intoxicación por salicilatos', 'Hipoxemia (quimiorreceptor periférico): gran altitud', 'Receptores J: embolia pulmonar, edema pulmonar', 'Ventilación mecánica excesiva'], komp: ['—', 'Respuesta renal a la alcalemia: se reabsorbe menos HCO₃⁻ (véase el apartado sobre la regulación renal) [[K1 s. 334]]'] },
      mal: { ad: 'Alcalosis metabólica', k: 'acc', pri: ['HCO₃⁻ ↑ (> 26 mmol/L), sin acidosis respiratoria primaria'], nd: ['Álcali externo: bicarbonato sódico, transfusión masiva (citrato → HCO₃⁻)', 'Pérdida endógena de ácido: vómitos intensos, drenaje nasogástrico (estómago), diuréticos (riñón)'], komp: ['—', 'Respuesta renal a la alcalemia: se reabsorbe menos HCO₃⁻ (véase el apartado sobre la regulación renal) [[K1 s. 334]]', 'La alcalemia reduce el estímulo carotídeo; la V̇A solo disminuye de forma limitada [[K1 s. 333]]'] },
    };
    // terazi simgesi: hangi kefe değişti (birincil: dolu ok, kompansasyon: kesikli)
    const SIM = { sa: [['pco', 1, 0], ['hco', 1, 1]], ma: [['hco', -1, 0], ['pco', -1, 1]], sal: [['pco', -1, 0]], mal: [['hco', 1, 0]] };
    let cur = 'sa';
    el.innerHTML = wrapHTML(`<div class="f70-grid2" role="group" aria-label="Seleccionar trastorno">
      <span class="f70-gh"></span><span class="f70-gh">Respiratoria<br><small>CO₂, ácido volátil</small></span><span class="f70-gh">Metabólica<br><small>HCO₃⁻, ácido fijo</small></span>
      <span class="f70-gh f70-gs">Acidosis<br><small>pH &lt; 7,35</small></span><button type="button" data-b="sa" class="f70-cell f70-c-crit">Acidosis respiratoria</button><button type="button" data-b="ma" class="f70-cell f70-c-crit">Acidosis metabólica</button>
      <span class="f70-gh f70-gs">Alcalosis<br><small>pH &gt; 7,45</small></span><button type="button" data-b="sal" class="f70-cell f70-c-acc">Alcalosis respiratoria</button><button type="button" data-b="mal" class="f70-cell f70-c-acc">Alcalosis metabólica</button></div>
      <div class="f70-sim"></div><div class="f70-panel"></div>`);
    const sim = el.querySelector('.f70-sim'), panel = el.querySelector('.f70-panel');
    const ul = (a) => '<ul>' + a.map((x) => `<li>${x}</li>`).join('') + '</ul>';
    const draw = () => {
      const d = D[cur], ch = SIM[cur];
      const kef = (id, x, lab, cls) => { const c = ch.filter((q) => q[0] === id); const ok = (c.length ? c.map((q) => AR('sn', x + 78, 44, x + 78, 44 + (q[1] > 0 ? -22 : 22), q[2] ? 'muted' : 'ink', q[2] ? 2 : 3.5, !!q[2])).join('') : ''); return R(x, 20, 60, 48, cls, 6) + T(x + 30, 49, lab, 'f70-b', 'middle') + ok; };
      sim.innerHTML = svgOpen('sn', 360, 80, 'Qué platillo de la balanza cambia: HCO₃⁻ y PaCO₂') + kef('hco', 14, 'HCO₃⁻', 'f70-k-acc') + kef('pco', 120, 'PaCO₂', 'f70-k-co2') +
        T(224, 40, 'primario: flecha continua', 'f70-m') + T(224, 58, 'compensación: discontinua', 'f70-m') + '</svg>';
      const anest = cur === 'sa' ? `<div class="f70-an"><b>En anestesia</b>${ul(d.an)}</div>` : '';
      panel.innerHTML = `<div class="f70-pc"><h4>Primario</h4><p class="f70-pri">${d.pri[0]}</p></div>
        <div class="f70-pc"><h4>Causas</h4>${ul(d.nd)}${anest}</div>
        <div class="f70-pc"><h4>Compensación</h4>${ul(d.komp.map((x) => REF(x)))}${d.kref ? `<p class="f70-ref">${REF('[[K1 ' + d.kref + ']]')}</p>` : ''}</div>`;
      el.querySelectorAll('[data-b]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.b === cur)));
    };
    const CAP = {
      sa: '<b>Acidosis respiratoria.</b> La V̇A disminuye: pH &lt; 7,35, PaCO₂ &gt; 6,0 kPa. Si dura días, el riñón aumenta la reabsorción de HCO₃⁻. Seleccione un trastorno. [[K1 s. 330–331]]',
      ma: '<b>Acidosis metabólica.</b> El aumento de ácido fijo se tampona con HCO₃⁻: HCO₃⁻ &lt; 22 mmol/L, pH &lt; 7,35. El pulmón aumenta con rapidez la V̇A y reduce la PaCO₂. [[K1 s. 331]]',
      sal: '<b>Alcalosis respiratoria.</b> Hiperventilación: PaCO₂ &lt; 4,7 kPa, pH &gt; 7,45. [[K1 s. 331]]',
      mal: '<b>Alcalosis metabólica.</b> HCO₃⁻ &gt; 26 mmol/L sin acidosis respiratoria primaria: aporte externo de álcali o pérdida de ácido. [[K1 s. 331]]',
    };
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-b]'); if (!b) return; cur = b.dataset.b; draw(); capSet(el, CAP[cur]); });
    draw();
    return () => {};
  };

  /* ---------- 4 · f70_be (adımlı) ---------- */
  VIZ.f70_be = (el) => {
    const CAP = [
      '<b>1 · Muestra.</b> Se extrae una muestra de sangre. Pulse «Siguiente». [[K1 s. 331]]',
      '<b>2 · Eliminar el componente respiratorio.</b> La muestra se lleva a una PaCO₂ de 5,3 kPa y a una temperatura de 37 °C. La desviación restante es solo metabólica. [[K1 s. 331]]',
      '<b>3 · Titulación.</b> Se añade ácido o base hasta alcanzar un pH de 7,40; la cantidad necesaria es el EB. En este ejemplo hicieron falta 8 mEq/L de base: EB −8 mEq/L. [[K1 s. 331]]',
      '<b>4 · Signo.</b> En sangre con pH 7,40 y PaCO₂ 5,3 kPa el EB es 0; es negativo en la acidosis metabólica y positivo en la alcalosis metabólica; el intervalo normal va de −2 a +2 mEq/L. [[K1 s. 331]]',
      '<b>5 · Caso: neumonía.</b> pH 7,2, EB −8 mEq/L, lactato 3 mmol/L. El lactato explica solo 3 del déficit; para los 5 mEq/L restantes hace falta otro ácido: pueden ser ácidos fijos que no se eliminan en la lesión renal aguda. [[K1 s. 331]]',
    ];
    return adimli(el, 5, (stage, st) => {
      st.onStep = (s) => capSet(el, CAP[s]);
      st.anim = true;
      const BX = (v) => 180 + v * 16; // BE ekseni −10…+10
      return () => {
        const s = st.s, u = RM ? 1 : st.u;
        const fill = s >= 0 ? 1 : 0;
        const kosul = (i) => (i === 0 || i === 1 ? s >= 1 : s >= 2);
        const sayac = s === 2 ? lerp(0, 8, u) : s > 2 ? 8 : 0;
        const ph = s === 2 ? lerp(7.2, 7.4, u) : s > 2 ? 7.4 : 7.2;
        const gerek = s === 2 && u < 1 && !RM;
        let drops = '';
        if (gerek) for (let i = 0; i < 3; i++) { const q = (st.t * 1.4 + i / 3) % 1; drops += C(65, 56 + q * 40, 3.5, 'f70-k-acc'); }
        const kl = ['PaCO₂ → 5,3 kPa', 'Temp. → 37 °C', 'pH objetivo 7,40'];
        let h = svgOpen('be', 360, s < 3 ? 214 : s === 3 ? 284 : 334, 'Exceso de bases: la muestra de sangre se lleva a condiciones estándar y se titula') +
          R(56, 4, 18, 36, 'f70-k-chip', 3) + `<path d="M58 40L72 40L65 54z" class="f70-k-chip"/>` + T(84, 22, 'bureta (base / ácido)', 'f70-m') + drops +
          `<path d="M30 80 L30 170 Q30 182 42 182 L88 182 Q100 182 100 170 L100 80" class="f70-beaker"/>` +
          R(32, 96, 66, 84, 'f70-k-crit', 4) + T(65, 128, 'sangre', 'f70-m', 'middle') + T(65, 152, 'pH ' + fm(ph, 2), 'f70-b', 'middle') +
          (s >= 2 ? T(65, 200, 'base: ' + fm(sayac, 1) + ' mEq/L', 'f70-b f70-tc-acc', 'middle') : T(65, 200, s === 0 ? 'EB desconocido' : 'componente respiratorio eliminado', 'f70-m', 'middle'));
        for (let i = 0; i < 3; i++) {
          const y = 28 + i * 52, ok = kosul(i);
          h += R(140, y, 210, 40, ok ? 'f70-k-ok' : 'f70-k-chip', 8) + T(152, y + 25, kl[i], 'f70-b') + (ok ? T(338, y + 26, '✓', 'f70-b f70-tc-ok', 'end') : '');
        }
        if (s >= 3) {
          h += R(BX(-2), 226, BX(2) - BX(-2), 16, 'f70-k-ok', 0) + L(20, 234, 340, 234, 'f70-axis');
          for (const v of [-10, -5, 0, 5, 10]) h += L(BX(v), 230, BX(v), 238, 'f70-axis') + T(BX(v), 256, fm(v, 0), 'f70-tk', 'middle');
          h += T(20, 274, '← Acidosis metabólica', 'f70-m f70-tc-crit') + T(340, 274, 'Alcalosis metabólica →', 'f70-m f70-tc-acc', 'end');
          h += `<path d="M${BX(-8) - 6} 214L${BX(-8) + 6} 214L${BX(-8)} 226z" class="f70-mark f70-mk-crit-f"/>` + T(BX(-8) + (s === 3 ? 12 : 0), 210, s === 3 ? 'EB −8' : '', 'f70-b f70-tc-crit') + T(BX(0), 220, 'normal −2…+2', 'f70-m', 'middle').replace('y="220"', 'y="220"');
        }
        if (s === 4) {
          h += R(BX(-3), 288, BX(0) - BX(-3), 18, 'f70-k-warn', 0) + R(BX(-8), 288, BX(-3) - BX(-8), 18, 'f70-k-crit f70-hatch', 0) +
            T(BX(-1.5), 302, '3', 'f70-b', 'middle') + T(BX(-5.5), 302, '5', 'f70-b', 'middle') +
            T(BX(-3), 324, 'Lactato 3 mmol/L', 'f70-m f70-tc-warn', 'end') + T(BX(-3) + 6, 324, '+ otro ácido 5 (¿LRA?)', 'f70-m f70-tc-crit');
        }
        stage.innerHTML = h + '</svg>';
      };
    });
  };

  /* ---------- 5 · f70_ag (Gamblegram) ---------- */
  VIZ.f70_ag = (el) => {
    const S = {
      n: { ad: 'Normal', Cl: 104, H: 24, sl: [['alb', 11], ['sf', 5]] },
      lak: { ad: 'Acidosis láctica', Cl: 104, H: 12, sl: [['alb', 11], ['sf', 5], ['lak', 12]] },
      gis: { ad: 'Pérdida GI de HCO₃⁻', Cl: 116, H: 12, sl: [['alb', 11], ['sf', 5]] },
      hip: { ad: 'Hipoalbuminemia', Cl: 112, H: 24, sl: [['alb', 3], ['sf', 5]] },
      hl: { ad: 'Hipoalbuminemia + acidosis', Cl: 112, H: 16, sl: [['alb', 3], ['sf', 5], ['lak', 8]] },
    };
    const CAP = {
      n: null,
      lak: '<b>Hiato aniónico elevado.</b> El H⁺ del lactato se tampona con HCO₃⁻; el HCO₃⁻ disminuye y el lactato no medido ocupa su lugar. El mismo cuadro aparece con ácidos fijos en la lesión renal aguda y cetoácidos en la cetoacidosis diabética; de origen exógeno: salicilato, etanol, metanol, etilenglicol. [[K1 s. 332]]',
      gis: '<b>Hiato aniónico normal.</b> El Cl⁻ ocupa el lugar del HCO₃⁻ perdido; el hiato no cambia. Causas: pérdida digestiva crónica de HCO₃⁻, acidosis tubular renal; este tipo es mucho menos frecuente. [[K1 s. 332]]',
      hip: '<b>El hiato se redujo.</b> La albúmina es el principal anión no medido; la hipoalbuminemia, frecuente en cuidados intensivos, reduce el hiato. [[K1 s. 332]]',
      hl: '<b>Acidosis enmascarada.</b> El HCO₃⁻ es bajo, pero como la albúmina está disminuida el hiato parece «normal»: puede pasar inadvertida una acidosis metabólica. [[K1 s. 332]]',
    };
    const NAME = { alb: ['Albúmina', 'f70-k-ok'], sf: ['Sulfato · fosfato', 'f70-k-chip'], lak: ['Lactato / ácido fijo', 'f70-k-crit'] };
    let cur = 'n', shown = null, from = null, tt = 1, norm0 = null;
    el.innerHTML = wrapHTML(`${seg('Escenario', 'sc', Object.keys(S).map((k) => [k, S[k].ad]), 'n')}<div class="f70-stage"></div>
      <div class="f70-legend legend"><span><i class="f70-k-chip"></i>Na⁺ · K⁺ · Cl⁻</span><span><i class="f70-k-acc"></i>HCO₃⁻</span><span><i class="f70-k-ok"></i>Albúmina</span><span><i class="f70-k-chip f70-hatch"></i>Sulfato · fosfato</span><span><i class="f70-k-crit"></i>Lactato / ácido fijo</span></div>`);
    const stage = el.querySelector('.f70-stage');
    const vals = (k) => { const s = S[k], un = s.sl.reduce((a, b) => a + b[1], 0); return { Cl: s.Cl, H: s.H, alb: 0, sl: s.sl, un, ag: 140 + 4 - s.Cl - s.H }; };
    const getS = (k) => { const s = vals(k); const g = (id) => (s.sl.find((q) => q[0] === id) || [0, 0])[1]; return { Cl: s.Cl, H: s.H, alb: g('alb'), sf: g('sf'), lak: g('lak') }; };
    let cs = getS('n');
    const draw = () => {
      const k = 1.45, base = 318, v = cs;
      const un = v.alb + v.sf + v.lak, ag = un;
      let h = svgOpen('ag', 360, 350, 'Gamblegrama: cationes y aniones; los aniones no medidos forman el hiato aniónico') +
        T(10, 16, '(Na⁺ + K⁺) − (Cl⁻ + HCO₃⁻) = ' + fm(144 - v.Cl - v.H, 0) + ' mEq/L', 'f70-b') +
        T(75, 340, 'Cationes', 'f70-b', 'middle') + T(235, 340, 'Aniones', 'f70-b', 'middle');
      let y = base;
      const blk = (x, w, val, cls, lab) => { const hh = val * k; y -= hh; let o = R(x, y, w, hh, cls, 0) + (hh >= 14 && lab ? T(x + w / 2, y + hh / 2 + 4, lab, 'f70-b', 'middle') : ''); return o; };
      y = base; h += blk(20, 110, 140, 'f70-k-chip', 'Na⁺ 140'); h += blk(20, 110, 4, 'f70-k-chip f70-k-dark', ''); h += T(75, y - 4, 'K⁺ 4', 'f70-m', 'middle').replace(`y="${y - 4}"`, `y="${y - 6}"`);
      y = base; h += blk(180, 110, v.Cl, 'f70-k-chip', 'Cl⁻ ' + fm(v.Cl, 0)); h += blk(180, 110, v.H, 'f70-k-acc', 'HCO₃⁻ ' + fm(v.H, 0));
      const yb = y;
      h += blk(180, 110, v.alb, 'f70-k-ok', v.alb >= 6 ? 'Albúmina ' + fm(v.alb, 0) : '') + blk(180, 110, v.sf, 'f70-k-chip f70-hatch', '') + blk(180, 110, v.lak, 'f70-k-crit', v.lak >= 6 ? 'Lactato ' + fm(v.lak, 0) : '');
      const yt = y;
      h += `<path d="M296 ${yt} L304 ${yt} L304 ${yb} L296 ${yb}" class="f70-brk"/>` + T(310, (yt + yb) / 2 - 6, 'AG', 'f70-b', 'start') + T(310, (yt + yb) / 2 + 9, fm(ag, 0), 'f70-big f70-tc-' + (ag > 20 ? 'crit' : ag < 10 ? 'acc' : 'ok'), 'start') + T(310, (yt + yb) / 2 + 23, 'mEq/L', 'f70-m', 'start') +
        T(310, 48, 'normal', 'f70-m') + T(310, 62, '10–20', 'f70-m') + '</svg>';
      stage.innerHTML = h;
    };
    const git = (k) => {
      segSet(el, 'sc', k); cur = k; const to = getS(k), fr = { ...cs };
      if (RM) { cs = to; draw(); } else { let t0 = null; const stp = (ts) => { if (cur !== k) return; if (t0 === null) t0 = ts; const q = ease((ts - t0) / 600); cs = Object.fromEntries(Object.keys(to).map((a) => [a, lerp(fr[a], to[a], q)])); draw(); if (q < 1) raf = requestAnimationFrame(stp); }; cancelAnimationFrame(raf); raf = requestAnimationFrame(stp); }
      if (CAP[k]) capSet(el, CAP[k]); else el.closest('.viz').querySelector('.viz-cap').innerHTML = REF('<b>Normal.</b> (Na⁺ + K⁺) − (Cl⁻ + HCO₃⁻) = 10–20 mEq/L; el hiato lo ocupan aniones no medidos, como el sulfato, el fosfato y las proteínas plasmáticas. Seleccione una situación. [[K1 s. 332]]');
    };
    let raf = 0;
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-sc]'); if (b) git(b.dataset.sc); });
    draw();
    return () => cancelAnimationFrame(raf);
  };

  /* ---------- 6 · f70_tampon ---------- */
  VIZ.f70_tampon = (el) => {
    let a = 0, b = 0, nk = 0;
    el.innerHTML = wrapHTML(`<div class="f70-stage"></div>
      <div class="btn-row"><button type="button" class="btn" data-a="asit">Añadir ácido (+0,5 mmol/L H⁺)</button><button type="button" class="btn ghost" data-a="baz">Añadir base (+0,5 mmol/L OH⁻)</button><button type="button" class="btn ghost" data-a="sifir">Restablecer</button></div>
      <p class="f70-sayac" aria-live="off"></p>`);
    const stage = el.querySelector('.f70-stage'), say = el.querySelector('.f70-sayac');
    const X = (p) => 44 + ((clamp(p, 5, 8.5) - 5) / 3.5) * 296, Y = (r) => 190 - r * 1.6;
    const st = () => { const x = a - b, H = 24 - x, C2 = 1.22 + x; return { x, H, C2, ph: 6.1 + Math.log10(H / C2) }; };
    const draw = (hareket) => {
      const { x, H, C2, ph } = st(), r = 100 / (1 + Math.pow(10, 6.1 - ph));
      let pts = ''; for (let p = 5; p <= 8.51; p += 0.1) pts += (pts ? 'L' : 'M') + X(p).toFixed(1) + ' ' + Y(100 / (1 + Math.pow(10, 6.1 - p))).toFixed(1);
      const k = 3.8, bx = 300;
      let h = svgOpen('tp', 360, 400, 'Curva tampón del HCO₃⁻ y columnas de HCO₃⁻ / H₂CO₃') +
        T(10, 14, 'HCO₃⁻ (%)', 'f70-m') + L(44, 30, 44, 190, 'f70-axis') + L(44, 190, 340, 190, 'f70-axis') +
        [0, 50, 100].map((v) => T(38, Y(v) + 4, v, 'f70-tk', 'end')).join('') + [5, 6, 7, 8].map((p) => T(X(p), 206, fm(p, 0), 'f70-tk', 'middle')).join('') + T(340, 222, 'pH', 'f70-m', 'end') +
        L(X(6.1), 30, X(6.1), 190, 'f70-ref') + L(X(7.4), 30, X(7.4), 190, 'f70-ref') +
        T(X(6.1) + 4, 44, 'pKa 6,1', 'f70-b') + T(X(6.1) + 4, 58, 'máxima capacidad tampón', 'f70-m') + T(X(7.4) - 4, 78, 'pH 7,4', 'f70-b', 'end') + T(X(7.4) - 4, 92, '≈ 95%', 'f70-m', 'end') +
        `<path d="${pts}" class="f70-curve"/>` + C(X(ph), Y(r), 7, 'f70-dot') +
        T(12, 262, 'mmol/L', 'f70-m') +
        R(60, 372 - H * k, 56, H * k, 'f70-k-acc', 2) + R(190, 372 - Math.max(C2 * k, 2), 56, Math.max(C2 * k, 2), 'f70-k-crit', 2) + L(40, 372, 340, 372, 'f70-axis') +
        T(88, 388, 'HCO₃⁻', 'f70-b f70-tc-acc', 'middle') + T(218, 388, 'H₂CO₃', 'f70-b f70-tc-crit', 'middle') + T(88, 366 - H * k, fm(H, 2), 'f70-b', 'middle') + T(218, 366 - Math.max(C2 * k, 2), fm(C2, 2), 'f70-b', 'middle') ;;
      if (hareket) h += C(hareket > 0 ? 88 : 218, 250, 5, hareket > 0 ? 'f70-pt f70-k-crit' : 'f70-pt f70-k-acc') + T(hareket > 0 ? 100 : 230, 254, hareket > 0 ? 'H⁺' : 'OH⁻', 'f70-m');
      stage.innerHTML = h + '</svg>';
      say.innerHTML = `Ácido añadido: <b>${fm(a, 1)}</b> mmol/L · Base añadida: <b>${fm(b, 1)}</b> mmol/L · pH <b>${fm(ph, 2)}</b>`;
      const sonB = el.querySelector('[data-a=baz]'), sonA = el.querySelector('[data-a=asit]');
      sonB.disabled = C2 - 0.5 < 0.02 - 1e-9 + 0; sonA.disabled = x >= 12;
    };
    const cap = () => {
      const { x, ph, C2 } = st();
      if (a === 0 && b === 0) { el.closest('.viz').querySelector('.viz-cap').innerHTML = REF('<b>pH 7,4.</b> Estamos 1,3 unidades por encima del pKa de 6,1: la mayor parte del sistema está en forma de HCO₃⁻, lista para unirse al H⁺ añadido. Pulse «Añadir ácido» o «Añadir base». [[K1 s. 332]]'); return; }
      if (C2 - 0.5 < 0.02) capSet(el, `<b>H₂CO₃ agotado.</b> Un sistema de HCO₃⁻ que opera 1,3 unidades por encima del pKa de 6,1 no puede tamponar el álcali; pH ${fm(ph, 2)}. [[K1 s. 332]]`);
      else if (x > 0) capSet(el, `<b>+${fm(x, 1)} mmol/L de ácido.</b> El H⁺ se une al HCO₃⁻ y forma H₂CO₃; pH ${fm(ph, 2)}. La abundancia de HCO₃⁻ ofrece una amplia reserva frente al ácido; el CO₂ que se forma en el organismo se elimina por el pulmón. [[K1 s. 332]]`);
      else if (x < 0) capSet(el, `<b>+${fm(-x, 1)} mmol/L de base.</b> La base consume el poco H₂CO₃ presente; el pH se dispara a ${fm(ph, 2)}. A pH 7,4 el sistema es un tampón débil frente al álcali. [[K1 s. 332]]`);
      else capSet(el, `<b>Cambio neto 0.</b> El ácido y la base añadidos se anularon entre sí; pH ${fm(ph, 2)}. [[K1 s. 332]]`);
    };
    el.addEventListener('click', (e) => {
      const bt = e.target.closest('[data-a]'); if (!bt) return; const t = bt.dataset.a;
      if (t === 'asit') a += 0.5; else if (t === 'baz') b += 0.5; else { a = 0; b = 0; }
      draw(RM || t === 'sifir' ? 0 : t === 'asit' ? 1 : -1); cap();
      if (!RM && t !== 'sifir') setTimeout(() => { if (el.isConnected) draw(0); }, 450);
    });
    draw(0);
    return () => {};
  };

  /* ---------- 7 · f70_solunum ---------- */
  VIZ.f70_solunum = (el) => {
    const S = {
      asit: { ad: 'Acidosis metabólica', up: 'Acidosis metabólica', car: 1, cen: 0, va: 40, amp: 2, f: 1, rozet: 'Respiración de Kussmaul', etk: 'VT ↑↑, FR ≈' },
      hiper: { ad: 'Hipercapnia', up: 'Hipercapnia (PaCO₂ ↑)', car: 1, cen: 1, va: 50, amp: 2.4, f: 1.3, etk: 'VT ↑, FR ↑' },
      ikisi: { ad: 'Acidosis + hipercapnia', up: 'Acidosis e hipercapnia juntas', car: 1, cen: 1, va: 80, amp: 3.2, f: 1.6, etk: 'VT ↑↑, FR ↑' },
      alk: { ad: 'Alcalemia', up: 'Alcalemia (pH ↑)', car: 0.25, cen: 0.25, va: 14, amp: 0.9, f: 1, etk: 'VT ≈ ↓' },
    };
    const CAP = {
      asit: null,
      hiper: '<b>Hipercapnia.</b> Los quimiorreceptores periféricos y los centrales la detectan y la V̇A aumenta; la hipercapnia es un estímulo potente. [[K1 s. 333]]',
      ikisi: '<b>Acidosis + hipercapnia.</b> El aumento de V̇A que producen juntas es el doble del de la acidosis sola. [[K1 s. 333]]',
      alk: '<b>Alcalemia.</b> Disminuye el estímulo de los cuerpos carotídeos y la V̇A baja algo; como la ventilación debe mantenerse para conservar la PAO₂, esta compensación es limitada. [[K1 s. 333]]',
    };
    let cur = 'asit';
    el.innerHTML = wrapHTML(`${seg('Estímulo', 'sc', Object.keys(S).map((k) => [k, S[k].ad]), 'asit')}<div class="f70-stage"></div>`);
    const stage = el.querySelector('.f70-stage');
    const draw = (t) => {
      const s = S[cur], VX = (v) => 30 + v * 3;
      let w = ''; for (let x = 0; x <= 320; x += 4) { const y = 342 - Math.sin(((x / 320) * 6.2832 * 3 * s.f) + t * 2) * 11 * s.amp; w += (x ? 'L' : 'M') + (20 + x) + ' ' + y.toFixed(1); }
      const kar = (x, y, ad, lab, g) => R(x, y, 160, 46, g > 0.5 ? 'f70-k-warn' : 'f70-k-chip', 8).replace('<rect', `<rect style="opacity:${0.45 + g * 0.55}"`) + T(x + 80, y + 20, ad, 'f70-b', 'middle') + T(x + 80, y + 36, lab, 'f70-m', 'middle');
      stage.innerHTML = svgOpen('so', 360, 410, 'Estímulo, quimiorreceptores, centro respiratorio y ventilación alveolar') +
        R(60, 4, 240, 30, 'f70-k-acc', 8) + T(180, 24, s.up, 'f70-b', 'middle') + AR('so', 100, 36, 100, 66, 'ink', 2) + AR('so', 260, 36, 260, 66, 'ink', 2) +
        kar(12, 68, 'Cuerpos carotídeos', '(periféricos)', s.car) + kar(188, 68, 'Quimiorreceptores centrales', '', s.cen) +
        AR('so', 100, 116, 160, 142, 'ink', 2) + AR('so', 260, 116, 200, 142, 'ink', 2) + R(90, 144, 180, 30, 'f70-k-co2', 8) + T(180, 164, 'Centro respiratorio (bulbo)', 'f70-b', 'middle') +
        AR('so', 180, 176, 180, 200, 'ink', 2) +
        T(30, 214, 'V̇A (escala representativa)', 'f70-m') + R(30, 222, 300, 20, 'f70-bar-bg', 4) + R(30, 222, s.va * 3, 20, s.va > 16 ? 'f70-k-ok' : 'f70-k-acc', 4) +
        L(VX(16), 216, VX(16), 248, 'f70-ref') + T(VX(16), 262, 'normal', 'f70-m', 'middle') + T(VX(s.va) + (s.va > 60 ? -6 : 6), 238, fm(s.va, 0), 'f70-b', s.va > 60 ? 'end' : 'start') +
        (cur === 'ikisi' ? L(VX(40), 216, VX(40), 248, 'f70-ref') + T(VX(60), 262, '× 2 (respecto a la acidosis sola)', 'f70-b f70-tc-ok', 'middle') : '') +
        (cur === 'alk' ? T(VX(16) + 6, 280, 'mantener la ventilación para preservar la PAO₂', 'f70-m f70-tc-acc') : '') +
        `<path d="${w}" class="f70-wave f70-s-co2"/>` + T(20, 300, s.etk, 'f70-m') + (s.rozet ? R(240, 288, 100, 20, 'f70-k-crit', 10) + T(290, 302, s.rozet, 'f70-b', 'middle') : '') +
        T(20, 392, 'onda respiratoria (amplitud = VT, frecuencia = FR)', 'f70-m') + '</svg>';
    };
    let t = 0;
    const pick = (k) => { cur = k; segSet(el, 'sc', k); draw(t); if (CAP[k]) capSet(el, CAP[k]); else el.closest('.viz').querySelector('.viz-cap').innerHTML = REF('<b>Acidosis metabólica.</b> Los cuerpos carotídeos detectan la acidosis; la V̇A aumenta en proporción al grado de acidosis, sobre todo a expensas del VT (respiración de Kussmaul). Seleccione un estímulo. [[K1 s. 333]]'); };
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-sc]'); if (b) pick(b.dataset.sc); });
    draw(0);
    return ticker(el, (dt) => { if (RM) return; t += dt; draw(t); });
  };

  /* ---------- molekül çizimi (pct, nh4) ---------- */
  const MOL = (x, y, tip, lab, o = 1) => {
    const k = { hco: 'f70-k-acc', h: 'f70-k-crit', co2: 'f70-k-co2', h2o: 'f70-k-chip', na: 'f70-k-chip', k: 'f70-k-chip', nh4: 'f70-k-nh', nh3: 'f70-k-nh f70-hole', gln: 'f70-k-warn', cl: 'f70-k-chip' }[tip];
    const r = lab.length > 2 ? 7 + lab.length * 3 : 10;
    return `<g style="opacity:${o}">${tip === 'gln' ? `<path d="M${x - 12} ${y}l6 -10h12l6 10l-6 10h-12z" class="${k}"/>` : C(x, y, r, k)}${T(x, y + 4, lab, 'f70-mol', 'middle')}</g>`;
  };
  const along = (pts, p) => { const n = pts.length - 1, f = clamp(p, 0, 1) * n, i = Math.min(n - 1, Math.floor(f)), q = f - i; return [lerp(pts[i][0], pts[i + 1][0], q), lerp(pts[i][1], pts[i + 1][1], q)]; };

  /* ---------- 8 · f70_pct (Şekil 70.1'in kendi çizimimiz) ---------- */
  VIZ.f70_pct = (el) => {
    const CAP = [
      '<b>Inicio.</b> El HCO₃⁻ se filtra libremente en el glomérulo, pero no puede atravesar directamente la membrana apical del túbulo. Pulse «Siguiente». [[K1 s. 333]]',
      '<b>1 · Secreción de H⁺.</b> El H⁺ se libera a la luz mediante el antiportador Na⁺/H⁺; este transporte activo secundario se alimenta del gradiente de Na⁺ que establece la Na⁺/K⁺-ATPasa basolateral. [[K1 s. 333]]',
      '<b>2 · CO₂ en la luz.</b> El H⁺ se une al HCO₃⁻: H₂CO₃ → CO₂ + H₂O; la anhidrasa carbónica del borde en cepillo cataliza la reacción. [[K1 s. 333]]',
      '<b>3 · Difusión.</b> El CO₂, liposoluble, atraviesa la membrana apical siguiendo su gradiente de concentración y entra en la célula. [[K1 s. 333]]',
      '<b>4 · Reacción inversa.</b> En la célula, la AC forma H⁺ y HCO₃⁻ a partir de CO₂ + H₂O; el H⁺ vuelve a la luz por el antiportador. [[K1 s. 334]]',
      '<b>5 · Paso a la sangre.</b> El HCO₃⁻ pasa a la sangre mediante el cotransportador de bicarbonato sódico. Así se ha reabsorbido el HCO₃⁻ filtrado; alrededor del 80% de lo filtrado se reabsorbe en el TCP, con independencia del pH plasmático. [[K1 s. 333–334]]',
    ];
    const strip = document.createElement('div');
    strip.className = 'f70-strip'; strip.hidden = true;
    strip.innerHTML = REF('Túbulo distal y túbulo colector: las células intercaladas de tipo A y las células principales reabsorben el resto por una vía similar (secreción de H⁺) · Normalmente se reabsorbe casi todo · Alcalemia: se reabsorbe menos → HCO₃⁻ en orina ↑, pH urinario ↑ [[K1 s. 334]]');
    const stop = adimli(el, 6, (stage, st) => {
      st.onStep = (s) => { capSet(el, CAP[s]); strip.hidden = s !== 5; };
      st.anim = true;
      const YA = 150, YB = 330;
      return () => {
        const s = st.s, u = RM ? 1 : st.u, t = st.t;
        const pr = (k) => (s > k ? 1 : s === k ? ease(u) : 0);
        let h = svgOpen('pc', 360, 440, 'Reabsorción de HCO₃⁻ en la célula del TCP: luz, célula y sangre') +
          R(0, 0, 360, YA, 'f70-k-chip', 0) + R(0, YA, 360, YB - YA, 'f70-k-warn', 0) + R(0, YB, 360, 110, 'f70-k-acc', 0) +
          T(8, 16, 'Luz tubular', 'f70-b') + T(8, YA + 18, 'Célula del TCP', 'f70-b') + T(8, YB + 18, 'Líquido extracelular / sangre', 'f70-b') +
          L(0, YA, 360, YA, 'f70-mem') + L(0, YB, 360, YB, 'f70-mem');
        for (let x = 6; x < 360; x += 9) h += L(x, YA - 7, x, YA, 'f70-brush');
        h += R(70, YA - 12, 60, 24, 'f70-tr', 6) + T(100, YA + 4, 'Na⁺/H⁺', 'f70-trl', 'middle') + T(100, YA - 18, 'antiporter', 'f70-m', 'middle') +
          R(30, YB - 12, 60, 24, 'f70-tr', 6) + T(60, YB + 4, 'ATPasa', 'f70-trl', 'middle') + T(60, YB - 18, 'Na⁺/K⁺', 'f70-m', 'middle') +
          R(210, YB - 12, 80, 24, 'f70-tr', 6) + T(250, YB + 4, 'Na⁺–HCO₃⁻', 'f70-trl', 'middle') + T(250, YB - 18, 'cotransportador', 'f70-m', 'middle') +
          T(236, YA - 14, 'KA', 'f70-b f70-tc-warn') + R(232, 236, 44, 24, 'f70-ka', 6).replace('<rect', '<rect style="fill:none"') + T(254, 253, 'KA', 'f70-b f70-tc-warn', 'middle');
        [[1, 144, YA + 28], [2, 276, YA - 14], [3, 196, YA + 40], [4, 300, 215], [5, 316, YB + 28]].forEach(([n, x, y]) => { h += C(x, y, 10, s === n ? 'f70-nr on' : 'f70-nr') + T(x, y + 4, n, 'f70-nrt', 'middle'); });
        if (s === 0) {
          const b = RM ? 1 : Math.abs(Math.sin(t * 2.2));
          h += MOL(170, lerp(36, YA - 18, b), 'hco', 'HCO₃⁻') + T(170, YA + 14, '✕', 'f70-x' + (b > 0.8 || RM ? '' : ' f70-fade'), 'middle') + T(8, 36, 'HCO₃⁻ filtrado ↓', 'f70-m');
        }
        if (s >= 1) {
          const p1 = pr(1), p2 = pr(2);
          // Na⁺ içe (apikal), K⁺ içe / Na⁺ dışa (bazolateral)
          h += MOL(88, lerp(106, 200, p1), 'na', 'Na⁺') + MOL(72, lerp(290, 380, p1), 'na', 'Na⁺') + MOL(46, lerp(385, 290, p1), 'k', 'K⁺');
          // H⁺: hücre → lümen; evre 2'de HCO₃⁻ ile birleşir
          if (s === 1) h += MOL(114, lerp(200, 106, p1), 'h', 'H⁺');
          if (s === 2) {
            if (p2 < 0.45) { const q = p2 / 0.45; h += MOL(lerp(114, 150, q), 106, 'h', 'H⁺') + MOL(170, 106, 'hco', 'HCO₃⁻'); }
            else if (p2 < 0.7) h += MOL(160, 106, 'h2o', 'H₂CO₃');
            else h += MOL(160, 110, 'co2', 'CO₂') + MOL(206, 100, 'h2o', 'H₂O');
          }
          if (s >= 3) h += MOL(206, 100, 'h2o', 'H₂O');
          if (s === 3) { const p3 = pr(3); h += MOL(160, lerp(110, 205, p3), 'co2', 'CO₂'); }
          if (s === 4) {
            const p4 = pr(4);
            if (p4 < 0.4) h += MOL(160, 205, 'co2', 'CO₂', 1 - p4 / 0.4);
            else {
              const m = (p4 - 0.4) / 0.6;
              h += MOL(lerp(196, 114, ease(m)), lerp(224, 200, ease(m)), 'h', 'H⁺', 1 - 0.6 * ease(m)) + MOL(214, 220, 'hco', 'HCO₃⁻', clamp(m * 2, 0, 1));
              h += MOL(114, lerp(200, 106, clamp((m - 0.5) * 2, 0, 1)), 'h', 'H⁺', clamp((m - 0.3) * 2, 0, 1) * 0.8);
            }
          }
          if (s === 5) {
            const p5 = pr(5);
            h += MOL(250, lerp(220, 390, p5), 'hco', 'HCO₃⁻') + MOL(292, lerp(190, 390, p5), 'na', 'Na⁺') + AR('pc', 250, 262, 250, 314, 'acc', 2, true);
            h += MOL(114, 106, 'h', 'H⁺', 0.4);
          }
        }
        stage.innerHTML = h + '</svg>';
      };
    });
    el.firstElementChild.appendChild(strip);
    return stop;
  };

  /* ---------- 9 · f70_nh4 (amonyagenez) ---------- */
  VIZ.f70_nh4 = (el) => {
    const CAP = [
      '<b>1 · Hígado.</b> En la acidosis, el hígado forma glutamina en lugar de convertir NH₄⁺ y HCO₃⁻ en urea. Pulse «Siguiente». [[K1 s. 334]]',
      '<b>2 · TCP.</b> La glutamina llega por la sangre a la célula del TCP y se desdobla de nuevo en NH₄⁺ y HCO₃⁻. [[K1 s. 334]]',
      '<b>3 · Secreción y HCO₃⁻ nuevo.</b> El NH₄⁺ se libera a la luz a cambio de Na⁺ (proceso impulsado por la Na⁺/K⁺-ATPasa basolateral); el HCO₃⁻ pasa a la sangre a cambio de Cl⁻ y corrige la acidosis. [[K1 s. 334]]',
      '<b>4 · Rama ascendente gruesa.</b> El NH₄⁺ se reabsorbe ocupando el lugar del K⁺ en el transportador Na⁺/K⁺/2Cl⁻. [[K1 s. 334]]',
      '<b>5 · Intersticio medular.</b> El NH₄⁺ pierde un H⁺ y se convierte en NH₃; el NH₃ difunde al interior del túbulo colector medular, que es permeable a él. [[K1 s. 334]]',
      '<b>6 · Atrapamiento.</b> En la acidosis persistente, el abundante H⁺ del líquido tubular se une al NH₃ y vuelve a formar NH₄⁺; el túbulo colector no es permeable al NH₄⁺, que se elimina por la orina. Se excreta un H⁺ por cada glutamina; la capacidad es muy alta incluso con un filtrado ácido. [[K1 s. 334]]',
    ];
    return adimli(el, 6, (stage, st) => {
      st.onStep = (s) => capSet(el, CAP[s]);
      st.anim = true;
      const YOL = [[130, 179], [214, 179], [214, 330], [240, 346], [240, 270], [282, 262]];
      return () => {
        const s = st.s, u = RM ? 1 : st.u;
        const pr = (k) => (s > k ? 1 : s === k ? ease(u) : 0);
        let h = svgOpen('nh', 360, 470, 'Amoniogénesis: glutamina del hígado, TCP, rama ascendente gruesa y túbulo colector') +
          R(190, 206, 160, 204, 'f70-k-chip f70-dashbox', 8) + T(196, 402, 'Intersticio medular', 'f70-m') +
          R(0, 84, 200, 20, 'f70-k-acc', 0) + T(6, 99, 'Sangre', 'f70-m') +
          R(0, 106, 200, 54, 'f70-k-warn', 0) + T(6, 122, 'Célula del TCP', 'f70-m') + R(0, 162, 214, 34, 'f70-k-chip', 0) + T(6, 178, 'Luz del TCP', 'f70-m') +
          `<path d="M214 179V330Q214 346 227 346Q240 346 240 330V214" class="f70-tube"/><path d="M240 340V214" class="f70-tube2"/><path d="M322 214V424" class="f70-tube"/>` +
          T(180, 268, 'Rama descendente', 'f70-m', 'end') + L(184, 264, 208, 264, 'f70-ref') + T(180, 300, 'Rama ascendente gruesa', 'f70-m', 'end') + L(184, 296, 233, 296, 'f70-ref') +
          T(312, 232, 'Túbulo', 'f70-m', 'end') + T(312, 246, 'colector', 'f70-m', 'end') + AR('nh', 322, 424, 322, 452, 'nh', 2) + T(314, 462, 'Orina', 'f70-b', 'end') +
          R(8, 4, 118, 50, 'f70-k-crit', 8) + T(67, 20, 'Hígado', 'f70-b', 'middle') + T(34, 44, 'urea', 'f70-m f70-strike', 'middle') + T(94, 44, 'glutamina', 'f70-b f70-tc-warn', 'middle') + AR('nh', 67, 56, 67, 80, 'muted', 1.5, true);
        if (s === 0) h += MOL(67, lerp(40, 94, pr(0)), 'gln', 'Gln');
        if (s === 1) { const q = pr(1); if (q < 0.5) h += MOL(lerp(67, 110, q * 2), lerp(94, 132, q * 2), 'gln', 'Gln'); else { const m = (q - 0.5) * 2; h += MOL(110 - m * 22, 132, 'nh4', 'NH₄⁺') + MOL(110 + m * 26, 132, 'hco', 'HCO₃⁻'); } }
        if (s === 2) {
          const q = pr(2);
          h += MOL(lerp(88, 128, q), lerp(132, 179, q), 'nh4', 'NH₄⁺') + MOL(lerp(136, 150, q), lerp(132, 94, q), 'hco', 'HCO₃⁻') + MOL(lerp(176, 170, q), lerp(179, 132, q), 'na', 'Na⁺') + MOL(lerp(60, 62, q), lerp(94, 132, q), 'cl', 'Cl⁻');
        }
        if (s >= 2) h += MOL(150, 94, 'hco', 'HCO₃⁻', s === 2 ? 0 : 1) + MOL(170, 132, 'na', 'Na⁺', s === 2 ? 0 : 0.7) + T(206, 98, '← HCO₃⁻ nuevo', 'f70-b f70-tc-acc', 'start').replace('x="206"', 'x="206"');
        if (s === 3) { const p = along(YOL, pr(3)); h += MOL(p[0], p[1], 'nh4', 'NH₄⁺'); }
        if (s === 4) { const q = pr(4); h += MOL(282, 262, 'nh4', 'NH₄⁺', 1 - clamp(q * 2, 0, 1)) + MOL(lerp(282, 282, q), lerp(262, 232, q), 'h', 'H⁺', clamp(q * 2, 0, 1)) + MOL(lerp(282, 322, q), 262, 'nh3', 'NH₃', clamp(q * 2, 0, 1)); h += T(282, 284, 'en lugar de K⁺', 'f70-m', 'middle'); }
        if (s === 5) {
          const q = pr(5);
          h += MOL(282, 232, 'h', 'H⁺', 0.4);
          for (let i = 0; i < 3; i++) h += MOL(i === 1 ? 296 : 340, 286 + (i % 2) * 14 + (i === 2 ? 20 : 0), 'h', 'H⁺', 0.8 * (1 - clamp((q - 0.3) * 2, 0, 1)));
          if (q < 0.35) h += MOL(322, 262, 'nh3', 'NH₃'); else h += MOL(322, lerp(262, 392, ease((q - 0.35) / 0.65)), 'nh4', 'NH₄⁺');
          h += T(336, 330, '✕', 'f70-x', 'middle') + T(200, 336, '', '') + T(300, 336, 'el NH₄⁺ no pasa', 'f70-m', 'end');
          h += R(150, 418, 150, 24, 'f70-k-crit', 12).replace('x="150"', 'x="30"') + T(105, 435, 'H⁺ excretado: 1 / glutamina', 'f70-b', 'middle');
        }
        stage.innerHTML = h + '</svg>';
      };
    });
  };

  /* ---------- 10 · f70_etki ---------- */
  VIZ.f70_etki = (el) => {
    // kutu: satırlara bölünmüş metin
    const BOX = (x, y, w, lines, k, tc = '') => { const h = lines.length * 14 + 10; return R(x, y, w, h, k, 8) + lines.map((s, i) => T(x + w / 2, y + 18 + i * 14, s, 'f70-b ' + tc, 'middle')).join(''); };
    const odc = (x, y, w, h, shifts) => {
      let o = L(x, y + h, x + w, y + h, 'f70-axis') + L(x, y, x, y + h, 'f70-axis');
      shifts.forEach(([sh, cl]) => { let d = ''; for (let i = 0; i <= 20; i++) { const p = i / 20 * 2, s = Math.pow(p / (1 + sh), 2.7) / (Math.pow(p / (1 + sh), 2.7) + 1); d += (i ? 'L' : 'M') + (x + (i / 20) * w).toFixed(1) + ' ' + (y + h - s * h).toFixed(1); } o += `<path d="${d}" class="f70-curve f70-s-${cl}" style="stroke-width:2"/>`; });
      return o;
    };
    const ST = {
      hafif: { ad: 'Acidosis leve', terazi: ['depresión', 'catecolaminas'], m: 0, sonuc: ['GC ≈ conservado', 'ok'], cap: null,
        ciz: () => R(140, 120, 80, 48, 'f70-k-crit', 24) + T(180, 149, 'Corazón', 'f70-b', 'middle') + BOX(70, 8, 220, ['Acidosis: depresión', 'miocárdica directa → VS ↓'], 'f70-k-crit') + AR('et', 180, 54, 180, 116, 'crit', 3) +
          BOX(4, 190, 150, ['Médula suprarrenal →', 'catecolaminas → inotropismo ↑'], 'f70-k-ok') + AR('et', 90, 186, 144, 160, 'ok', 3) + T(256, 200, 'Hipercapnia: la médula', 'f70-m', 'middle') + T(256, 214, 'suprarrenal libera', 'f70-m', 'middle') + T(256, 228, 'catecolaminas', 'f70-m', 'middle') },
      agir: { ad: 'Acidosis grave (pH < 7,0)', terazi: ['depresión', 'catecolaminas'], m: -0.75, sonuc: ['GC ↓', 'crit'],
        cap: '<b>pH < 7,0.</b> El inotropismo negativo de la acidosis supera el efecto positivo de la adrenalina; el aumento de la actividad parasimpática produce bradicardia; el gasto cardíaco desciende. Las arritmias son frecuentes. [[K1 s. 334]]',
        ciz: () => R(140, 120, 80, 48, 'f70-k-crit', 24) + T(180, 149, 'Corazón', 'f70-b', 'middle') + BOX(70, 8, 220, ['Acidosis: depresión', 'miocárdica directa → VS ↓↓'], 'f70-k-crit') + AR('et', 180, 54, 180, 116, 'crit', 7) +
          BOX(4, 190, 150, ['Médula suprarrenal →', 'catecolaminas → inotropismo ↑'], 'f70-k-ok') + AR('et', 90, 186, 144, 160, 'ok', 3) +
          BOX(206, 190, 150, ['Actividad parasimpática ↑', '→ bradicardia'], 'f70-k-warn') + AR('et', 270, 186, 216, 160, 'warn', 3) + R(206, 238, 150, 36, 'f70-k-crit f70-hatch', 8) + T(281, 253, 'Arritmias: extrasístoles', 'f70-b', 'middle') + T(281, 267, 'ventriculares, FA', 'f70-b', 'middle') },
      damar: { ad: 'Hipercapnia: vasos', terazi: ['constricción', 'dilatación'], m: 0.3, sonuc: ['Pulso saltón', 'warn'],
        cap: '<b>Tono vascular.</b> La acidosis contrae las arteriolas y la hipercapnia dilata muchos lechos, como la piel y el cerebro: de ahí el pulso saltón del paciente hipercápnico. [[K1 s. 335]]',
        ciz: () => C(180, 118, 30, 'f70-k-chip') + C(180, 118, 16, 'f70-k-crit') + T(180, 122, 'arteriola', 'f70-m', 'middle').replace('f70-m', 'f70-tk') + BOX(4, 8, 170, ['Acidosis:', 'vasoconstricción'], 'f70-k-crit') + AR('et', 120, 56, 160, 96, 'crit', 3) +
          BOX(186, 8, 170, ['Hipercapnia: vasodilatación', '(piel, cerebro)'], 'f70-k-ok') + AR('et', 230, 56, 200, 96, 'ok', 3) + T(60, 190, 'Piel', 'f70-b', 'middle') + T(180, 190, 'Encéfalo', 'f70-b', 'middle') + T(300, 190, 'Muchos lechos', 'f70-b', 'middle') +
          [60, 180, 300].map((x) => AR('et', x - 22, 208, x - 22 - 0, 208, 'ok', 0)).join('') + [60, 180, 300].map((x) => C(x, 214, 14, 'f70-k-ok') + C(x, 214, 5, 'f70-k-chip')).join('') },
      alk: { ad: 'Alcalosis', terazi: ['Aporte de O₂ ↓', 'Necesidad de O₂ ↑'], m: 0.7, sonuc: ['Demanda de O₂ > aporte', 'crit'],
        cap: '<b>Alcalosis.</b> La mayor sensibilidad a las catecolaminas aumenta la contracción y la necesidad de O₂; la vasoconstricción coronaria y el desplazamiento de la curva a la izquierda reducen el aporte de O₂. [[K1 s. 335]]',
        ciz: () => R(130, 86, 80, 44, 'f70-k-crit', 22) + T(170, 114, 'Corazón', 'f70-b', 'middle') + BOX(4, 4, 200, ['Respuesta a catecolaminas ↑ →', 'contracción ↑ → necesidad de O₂ ↑'], 'f70-k-warn') + AR('et', 110, 52, 150, 82, 'warn', 3) +
          BOX(214, 4, 142, ['Coronarias', 'vasoconstricción', '→ aporte de O₂ ↓'], 'f70-k-crit') + AR('et', 280, 70, 210, 106, 'crit', 3) +
          odc(30, 150, 120, 80, [[0, 'muted'], [-0.35, 'acc']]) + T(90, 250, 'Curva Hb-O₂ a la izq.', 'f70-b', 'middle') + T(180, 150, '', '') + T(200, 180, 'normal', 'f70-m').replace('x="200"', 'x="162"') + T(162, 196, 'alcalosis', 'f70-b f70-tc-acc') + T(162, 214, 'Liberación de O₂ ↓', 'f70-m') },
      akc: { ad: 'Pulmón', terazi: ['broncoconstricción (predomina)', 'broncodilatación'], m: -0.55, sonuc: ['Resistencia de la vía aérea ↑, trabajo respiratorio ↑', 'warn'],
        cap: '<b>Pulmón.</b> La V̇A aumenta; la curva se desplaza a la derecha en la acidosis y a la izquierda en la alcalosis. En el paciente hipercápnico sano, la broncoconstricción parasimpática supera la broncodilatación directa: aumentan la resistencia y el trabajo respiratorio. [[K1 s. 335]]',
        ciz: () => BOX(4, 4, 200, ['V̇A ↑ (carotídeos: pH bajo;', 'centrales: hipercapnia)'], 'f70-k-co2') + `<path d="M280 20V90M280 90L250 126M280 90L310 126" class="f70-tube2"/>` + T(280, 14, 'bronquios', 'f70-m', 'middle') + AR('et', 232, 70, 262, 90, 'co2', 2) +
          BOX(4, 100, 170, ['CO₂ directamente →', 'broncodilatación'], 'f70-k-ok') + AR('et', 174, 124, 232, 130, 'ok', 2) + BOX(4, 154, 170, ['Parasimpático ↑ →', 'broncoconstricción (predomina)'], 'f70-k-crit') + AR('et', 174, 178, 232, 150, 'crit', 4) +
          odc(220, 170, 90, 56, [[0.3, 'crit'], [0, 'muted'], [-0.3, 'acc']]) + T(315, 190, 'acidosis →', 'f70-m').replace('x="315"', 'x="212"').replace('f70-m', 'f70-m') + T(265, 244, 'Curva Hb-O₂', 'f70-m', 'middle') },
    };
    let cur = 'hafif';
    el.innerHTML = wrapHTML(`${seg('Situación', 'sc', Object.keys(ST).map((k) => [k, ST[k].ad]), 'hafif')}<div class="f70-stage"></div>`);
    const stage = el.querySelector('.f70-stage');
    const draw = () => {
      const s = ST[cur], mx = 180 + s.m * 130;
      stage.innerHTML = svgOpen('et', 360, 400, 'Efectos de los trastornos ácido-base sobre el corazón, los vasos y el pulmón') +
        s.ciz() +
        T(10, 292, 'Balanza del equilibrio', 'f70-m') + L(20, 312, 340, 312, 'f70-beam') + L(180, 304, 180, 320, 'f70-axis') + `<path d="M${mx - 8} 296L${mx + 8} 296L${mx} 310z" class="f70-mark"/>` +
        T(20, 336, '← ' + s.terazi[0], 'f70-m').replace('x="20"', 'x="20"') + T(340, 352, s.terazi[1] + ' →', 'f70-m', 'end') +
        R(20, 362, 320, 28, 'f70-k-' + s.sonuc[1], 8) + T(180, 381, s.sonuc[0], 'f70-b', 'middle') + '</svg>';
      el.querySelectorAll('[data-sc]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sc === cur)));
    };
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-sc]'); if (!b) return; cur = b.dataset.sc; draw(); const c = ST[cur].cap; if (c) capSet(el, c); else el.closest('.viz').querySelector('.viz-cap').innerHTML = REF('<b>Acidosis leve.</b> La depresión miocárdica directa reduce el volumen sistólico, pero las catecolaminas liberadas por la médula suprarrenal lo compensan. Seleccione una situación o un órgano. [[K1 s. 334]]'); });
    draw();
    return () => {};
  };

  /* ---------- 11 · f70_kca ---------- */
  VIZ.f70_kca = (el) => {
    let ph = 7.4;
    el.innerHTML = wrapHTML(`<label class="f70-rng"><span>pH <b data-o="p"></b></span><input type="range" min="7" max="7.6" step="0.05" value="7.4" aria-label="pH"></label><div class="f70-stage"></div>`);
    const stage = el.querySelector('.f70-stage'), rng = el.querySelector('input');
    const draw = () => {
      const k = 4 + 0.6 * (7.4 - ph) / 0.1, KX = (v) => 20 + (clamp(v, 2, 7) - 2) * 64;
      const bound = ph <= 7.4 ? 0.5 - ((7.4 - ph) / 0.4) * 0.1 : 0.5 + ((ph - 7.4) / 0.2) * 0.05, bp = Math.round(bound * 100);
      const nH = ph < 7.4 ? Math.round(((7.4 - ph) / 0.4) * 3) : 0, nCa = Math.round(bound * 10);
      const pi = Math.round(ph * 100), asid = pi < 740, alk = pi > 740;
      let h = svgOpen('kc', 360, 520, 'K⁺ plasmático y Ca²⁺ unido a la albúmina según el pH') +
        T(10, 16, 'K⁺ plasmático', 'f70-b') + R(20, 30, 320, 24, 'f70-frame', 4) + R(20, 30, Math.max(2, KX(k) - 20), 24, k > 5 || k < 3.5 ? 'f70-kfill' : 'f70-kok', 4) + R(KX(3.5), 26, KX(5) - KX(3.5), 32, 'f70-bant', 0) + T(KX(4.25), 22, 'banda normal', 'f70-m', 'middle') + [2, 3, 4, 5, 6, 7].map((v) => T(KX(v), 70, v, 'f70-tk', 'middle')).join('') +
        T(10, 104, 'K⁺ ' + fm(k, 1) + ' mmol/L', 'f70-big') + T(350, 104, '+0,6 mmol/L por cada 0,1 de descenso del pH', 'f70-m', 'end').replace('+0,6 mmol/L por cada 0,1 de descenso del pH', '0,1 pH ↓ → +0,6') +
        // hücre ve pompa
        R(20, 120, 150, 92, 'f70-k-warn', 12) + T(30, 138, 'Célula', 'f70-m') + C(95, 210, 19, 'f70-tr') + T(95, 214, 'Na⁺/K⁺', 'f70-trl', 'middle') + (asid ? T(95, 192, '✕', 'f70-x', 'middle') : '') +
        T(95, 166, 'ATPasa', 'f70-m', 'middle') + C(52, 180, 10, 'f70-k-chip') + T(52, 184, 'K⁺', 'f70-mol', 'middle') +
        (asid ? AR('kc', 64, 170, 186, 150, 'crit', 2.5) + T(200, 142, 'el K⁺ sale', 'f70-m') : alk ? AR('kc', 200, 150, 90, 170, 'acc', 2) + T(194, 142, 'K⁺ entra', 'f70-m') : '') +
        (asid ? R(190, 156, 160, 52, 'f70-k-crit', 8) + T(270, 174, 'El K⁺ corporal total suele estar', 'f70-b', 'middle').replace('f70-b', 'f70-trl') + T(270, 188, 'disminuido: si no se repone,', 'f70-trl', 'middle') + T(270, 202, 'hipopotasemia', 'f70-trl', 'middle') : '') +
        // albümin
        T(10, 244, 'Albúmina y Ca²⁺', 'f70-b') + `<ellipse cx="110" cy="330" rx="76" ry="56" class="f70-k-chip"/>` + T(110, 334, 'Albúmina', 'f70-b', 'middle');
      for (let i = 0; i < 10; i++) {
        const an = (i / 10) * 6.2832 - 1.2, x = 110 + Math.cos(an) * 76, y = 330 + Math.sin(an) * 56;
        const dolu = i < nCa ? 'ca' : i < nCa + nH ? 'h' : '';
        h += C(x, y, 9, dolu === 'ca' ? 'f70-k-ok' : dolu === 'h' ? 'f70-k-crit' : 'f70-site') + (dolu ? T(x, y + 4, dolu === 'ca' ? 'Ca' : 'H⁺', 'f70-mol', 'middle') : '');
      }
      h += T(200, 266, '10 sitios de unión (esquema)', 'f70-m') + T(200, 286, 'Ca  Ca²⁺', 'f70-m').replace('Ca  Ca²⁺', '') +
        C(206, 296, 7, 'f70-k-ok') + T(218, 300, 'Ca²⁺', 'f70-m') + C(206, 316, 7, 'f70-k-crit') + T(218, 320, 'H⁺', 'f70-m') + C(206, 336, 7, 'f70-site') + T(218, 340, 'sitio libre', 'f70-m') +
        T(10, 418, 'Ca²⁺ ionizado (activo)', 'f70-m') + R(10, 426, 340, 22, 'f70-frame', 4) + R(10, 426, 3.4 * (100 - bp), 22, 'f70-k-ok', 4) + R(10 + 3.4 * (100 - bp), 426, 3.4 * bp, 22, 'f70-k-chip', 4) +
        T(14 + 0, 442, (100 - bp) + '\x25' + ' ionizado', 'f70-b') + T(346, 442, bp + '\x25' + ' unido', 'f70-b', 'end');
      if (asid) h += R(10, 460, 340, 22, 'f70-k-crit', 8) + T(180, 475, pi < 735 ? 'pH < 7,35: riesgo de hiperpotasemia → arritmia' : 'Acidosis: K⁺ ↑', 'f70-b', 'middle');
      if (pi > 745) h += R(10, 456, 340, 34, 'f70-k-acc', 8) + T(180, 470, 'Hipocalcemia efectiva → permeabilidad al Na⁺ ↑, PMR inestable', 'f70-trl', 'middle') + T(180, 484, 'parestesias (sensitivas), tetania (motora); hipocapnia: convulsiones', 'f70-trl', 'middle');
      stage.innerHTML = h + '</svg>';
      el.querySelector('[data-o=p]').textContent = fm(ph, 2);
    };
    rng.addEventListener('input', () => {
      ph = +rng.value; draw(); const pi = Math.round(ph * 100), k = 4 + 0.6 * (7.4 - ph) / 0.1, p = fm(ph, 2);
      if (pi === 740) el.closest('.viz').querySelector('.viz-cap').innerHTML = REF('<b>pH 7,40.</b> K⁺ en su nivel basal; el Ca²⁺ unido a la albúmina y el ionizado están en equilibrio. Mueva el control deslizante del pH. [[K1 s. 335]]');
      else if (pi < 740) capSet(el, `<b>pH ${p}.</b> K⁺ ≈ ${fm(k, 1)} mmol/L (aumento de ${fm(k - 4, 1)} mmol/L): la acidosis altera la Na⁺/K⁺-ATPasa y el K⁺ sale de la célula. El H⁺ compite por los sitios de Ca²⁺ de la albúmina; el Ca²⁺ ionizado aumenta. [[K1 s. 335]]`);
      else capSet(el, `<b>pH ${p}.</b> K⁺ ≈ ${fm(k, 1)} mmol/L. Se une más Ca²⁺ a la albúmina y la fracción ionizada disminuye: hipocalcemia efectiva; pueden aparecer parestesias y tetania. [[K1 s. 335]]`);
    });
    draw();
    return () => {};
  };

  /* ---------- 12 · f70_isi ---------- */
  VIZ.f70_isi = (el) => {
    let Tm = 37, str = 'soguk';
    el.innerHTML = wrapHTML(`<label class="f70-rng"><span>Temperatura del paciente <b data-o="t"></b></span><input type="range" min="20" max="37" step="1" value="37" aria-label="Temperatura del paciente °C"></label>
      ${seg('Estrategia', 'sc', [['soguk', 'Solo enfriamiento'], ['alfa', 'Alfa-stat'], ['phs', 'pH-stat']], 'soguk')}<div class="f70-stage"></div><div class="f70-panel f70-pstr"></div>`);
    const stage = el.querySelector('.f70-stage'), pnl = el.querySelector('.f70-pstr'), rng = el.querySelector('input');
    const hasta = () => { const d = 37 - Tm; return str === 'phs' ? { ph: 7.4, co: 5.3 } : { ph: Math.round((7.4 + 0.015 * d) * 100 + 1e-9) / 100, co: 5.3 * Math.pow(3.3 / 5.3, d / 10) }; };
    const draw = () => {
      const hs = hasta(), th = (Tm - 20) / 17, d = 37 - Tm;
      const fis = (x, ad, ph, co, ek, yon) => R(x, 14, 150, 170, 'f70-k-chip', 10) + T(x + 75, 34, ad, 'f70-b', 'middle') +
        T(x + 12, 66, 'pH', 'f70-m') + T(x + 138, 68, yon ? 'pH < 7,40' : fm(ph, 2), 'f70-big f70-tc-' + (yon ? 'crit' : hCls(ph)), 'end').replace('f70-big', 'f70-b2') +
        T(x + 12, 118, 'PaCO₂', 'f70-m') + T(x + 138, 120, yon ? '>5,3 kPa' : fm(co, 1) + ' kPa', 'f70-b2', 'end') +
        (yon ? '' : (ph < 7.35 ? '' : '')) + (ek ? R(x + 40, 140, 70, 26, 'f70-k-co2', 13) + T(x + 75, 157, '+ CO₂', 'f70-b', 'middle') : '');
      stage.innerHTML = svgOpen('is', 360, 250, 'Gasometría corregida por temperatura: valor medido en el analizador y valor real en el paciente') +
        R(16, 14, 22, 170, 'f70-frame', 11) + R(16, 14 + 170 * (1 - th), 22, 170 * th + 0, 'f70-k-crit', 11) + C(27, 194, 14, 'f70-k-crit') + T(27, 226, fm(Tm, 0) + ' °C', 'f70-b', 'middle') +
        fis(52, 'Analizador (37 °C)', 7.4, 5.3, false, str === 'phs' && d > 0) + fis(206, 'Paciente (' + Tm + ' °C)', hs.ph, hs.co, str === 'phs' && d > 0, false).replace('', '') +
        (str === 'phs' ? '' : '') + '</svg>';
      el.querySelector('[data-o=t]').textContent = Tm + ' °C';
      const A = ['El pH y la PaCO₂ medidos a 37 °C se mantienen normales', 'Se acepta un pH real > 7,45', 'Se cree que conserva la autorregulación cerebral', 'Conserva la neutralidad electroquímica de la célula y la función enzimática (se cree)'];
      const P = ['Se añade CO₂ al circuito', 'Los valores corregidos a la temperatura del paciente son normales', 'Compensa el desplazamiento a la izquierda de la curva Hb-O₂ en la hipotermia → aporte de O₂ ↑ (se postula)', 'PaCO₂ ↑ → vasodilatación cerebral → FSC ↑, se pierde la autorregulación', 'Carga embólica ↑ → riesgo de DCPO e ictus (posible)'];
      const li = (a) => '<ul>' + a.map((x) => `<li>${x}</li>`).join('') + '</ul>';
      pnl.innerHTML = Tm === 37 ? '<p class="f70-ref">La diferencia aparece en la hipotermia: baje la temperatura.</p>' :
        str === 'phs' ? `<div class="f70-pc"><h4>pH-stat</h4>${li(P)}</div>` : str === 'alfa' ? `<div class="f70-pc"><h4>Alfa-stat</h4>${li(A)}</div>` : '<div class="f70-pc"><h4>Solo enfriamiento</h4><p>Como el analizador calienta la muestra a 37 °C, siempre muestra 7,40 y 5,3; el valor real del paciente está en la ficha de la derecha.</p></div>';
      pnl.innerHTML += `<p class="f70-ref">${REF('No está claro cuál es superior en la CEC hipotérmica ni en la parada circulatoria con hipotermia profunda [[K1 s. 336]]')}</p>`;
    };
    const cap = () => {
      const hs = hasta(), p = fm(hs.ph, 2), c = fm(hs.co, 1);
      if (Tm === 37 && str === 'soguk') { el.closest('.viz').querySelector('.viz-cap').innerHTML = REF('<b>37 °C.</b> Los valores medidos y los reales coinciden: pH 7,40, PaCO₂ 5,3 kPa. Baje la temperatura o seleccione una estrategia de CEC. [[K1 s. 336]]'); return; }
      if (str === 'alfa') capSet(el, `<b>Alfa-stat.</b> Se permite el desplazamiento alcalino: los valores medidos a 37 °C son normales y el pH real del paciente es ${p}. Se cree que conserva la autorregulación y la función enzimática. [[K1 s. 336]]`);
      else if (str === 'phs') capSet(el, '<b>pH-stat.</b> El perfusionista añade CO₂; a la temperatura del paciente el pH es 7,40 y la PaCO₂ 5,3 kPa. Se postula que compensa el desplazamiento a la izquierda de la curva Hb-O₂, pero los vasos cerebrales se dilatan, el FSC aumenta y se pierde la autorregulación. [[K1 s. 336]]');
      else capSet(el, `<b>${Tm} °C.</b> pH real ${p}, PaCO₂ ${c} kPa; como el analizador calienta la muestra a 37 °C, muestra 7,40 y 5,3. Al bajar la temperatura, el pH aumenta 0,015/°C, aumenta la solubilidad del CO₂ y la PaCO₂ desciende. ${Tm === 27 ? 'Ejemplo del libro: 7,4 y 5,3 kPa, corregidos a 27 °C, dan 7,55 y 3,3 kPa. [[K1 s. 336]]' : '[[K1 s. 336]]'}`);
    };
    rng.addEventListener('input', () => { Tm = +rng.value; draw(); cap(); });
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-sc]'); if (!b) return; str = b.dataset.sc; segSet(el, 'sc', str); draw(); cap(); });
    draw();
    return () => {};
  };

  /* ---------- 13 · f70_stewart ---------- */
  VIZ.f70_stewart = (el) => {
    let na = 140, cl = 102, alb = 42, olgu = false;
    const INF = { paco2: ['PaCO₂', 'Producción de CO₂ ↔ ventilación alveolar: determina el componente respiratorio.'], gu: ['Iones fuertes', 'Na⁺, K⁺, Cl⁻: se disocian por completo; si los cationes fuertes superan a los aniones fuertes, la diferencia de iones fuertes es positiva.'], za: ['Ácidos débiles', 'Se disocian solo en parte; la mayoría es albúmina.'] };
    el.innerHTML = wrapHTML(`<div class="f70-rozet" role="group" aria-label="Tres variables independientes">${Object.keys(INF).map((k) => `<button type="button" class="btn ghost" data-i="${k}" aria-pressed="false">${INF[k][0]}</button>`).join('')}</div><p class="f70-ipucu" aria-live="polite">Seleccione una de las tres variables independientes.</p>
      <div class="f70-in">${[['na', 'Na⁺ (mmol/L)', 120, 160, 140], ['cl', 'Cl⁻ (mmol/L)', 85, 125, 102], ['alb', 'Albúmina (g/L)', 5, 50, 42]].map(([k, ad, mn, mx, v]) => `<div class="f70-rng"><span>${ad}</span><span class="f70-pair"><input type="range" min="${mn}" max="${mx}" step="1" value="${v}" data-r="${k}" aria-label="${ad}"><input type="number" min="${mn}" max="${mx}" step="1" value="${v}" data-n="${k}" aria-label="Valor de ${ad}"></span></div>`).join('')}</div>
      ${seg('Valores predefinidos', 'pre', [['n', 'Normal'], ['o', 'Caso de UCI']], 'n')}<div class="f70-stage"></div>`);
    const stage = el.querySelector('.f70-stage');
    const AX = (v) => 20 + ((clamp(v, -15, 15) + 15) / 30) * 320;
    const eks = (y, ad, v, neg, pos) => {
      return T(10, y, ad, 'f70-b') + R(20, y + 10, 160, 18, 'f70-k-crit f70-faint', 0) + R(180, y + 10, 160, 18, 'f70-k-acc f70-faint', 0) + L(180, y + 6, 180, y + 32, 'f70-ref') +
        `<path d="M${AX(v) - 7} ${y + 4}L${AX(v) + 7} ${y + 4}L${AX(v)} ${y + 14}z" class="f70-mark"/>` + L(AX(v), y + 14, AX(v), y + 28, 'f70-mline') +
        [-15, -10, -5, 0, 5, 10, 15].map((q) => T(AX(q), y + 42, fm(q, 0), 'f70-tk', 'middle')).join('') + T(20, y + 58, neg, 'f70-m f70-tc-crit') + T(340, y + 58, pos, 'f70-m f70-tc-acc', 'end');
    };
    const draw = () => {
      const x = na - cl - 38, y = 0.25 * (42 - alb);
      stage.innerHTML = svgOpen('st', 360, olgu ? 340 : 230, 'Diferencia de iones fuertes y efecto de la albúmina: dos valores de EB') +
        T(10, 14, 'EB<tspan class="f70-sub" baseline-shift="sub">NaCl</tspan> = Na⁺ − Cl⁻ − 38 = ' + fm(x, 0) + ' mEq/L', 'f70-b') + eks(18, '', x, '← hacia acidemia (acidosis hiperclorémica)', 'hacia alcalemia →') +
        T(10, 124, 'EB<tspan class="f70-sub" baseline-shift="sub">Alb</tspan> = 0,25 × (42 − albúmina) = ' + fm(y, 1) + ' mEq/L', 'f70-b') + eks(128, '', y, '← hacia acidemia', 'hacia alcalemia →') +
        (olgu ? R(10, 218, 340, 62, 'f70-box', 8) + T(180, 238, 'Gasometría: pH 7,45 · PaO₂ 12,1 kPa', 'f70-b', 'middle') + T(180, 256, 'PaCO₂ 5,0 kPa · HCO₃⁻ 26 mmol/L', 'f70-b', 'middle') + T(180, 273, 'Henderson–Hasselbalch: parece «normal»', 'f70-m', 'middle') +
          AR('st', 130, 316, 40, 316, 'crit', 3) + AR('st', 230, 316, 320, 316, 'acc', 3) + T(85, 306, 'EB<tspan class="f70-sub" baseline-shift="sub">NaCl</tspan> −6', 'f70-b f70-tc-crit', 'middle') + T(275, 306, 'EB<tspan class="f70-sub" baseline-shift="sub">Alb</tspan> +7,5', 'f70-b f70-tc-acc', 'middle') + T(180, 320, '≈', 'f70-big', 'middle') : '') + '</svg>';
      ['na', 'cl', 'alb'].forEach((k) => { const v = { na, cl, alb }[k]; el.querySelector(`[data-r=${k}]`).value = v; const n = el.querySelector(`[data-n=${k}]`); if (document.activeElement !== n) n.value = v; });
    };
    const cap = () => {
      const x = na - cl - 38, y = 0.25 * (42 - alb);
      if (olgu) { capSet(el, '<b>Caso de UCI.</b> Paciente ventilado durante días tras una laparotomía y una sepsis grave: pH y HCO₃⁻ dentro de lo normal. EB<sub>NaCl</sub> = 147 − 115 − 38 = −6 mEq/L (acidosis metabólica hiperclorémica), EB<sub>Alb</sub> = 0,25 × (42 − 12) = +7,5 mEq/L (alcalosis de la hipoalbuminemia grave). [[K1 s. 337]]'); return; }
      if (na === 140 && cl === 102 && alb === 42) { el.closest('.viz').querySelector('.viz-cap').innerHTML = REF('<b>Valores normales.</b> Na⁺ 140, Cl⁻ 102 mmol/L, albúmina 42 g/L: ambos EB son 0. Cambie los valores o cargue el caso de UCI. [[K1 s. 337]]'); return; }
      capSet(el, `<b>EB<sub>NaCl</sub> ${fm(x, 0)}, EB<sub>Alb</sub> ${fm(y, 1)} mEq/L.</b> EB<sub>NaCl</sub> ${x < 0 ? 'en sentido acidémico' : x > 0 ? 'en sentido alcalémico' : '0: equilibrio de iones fuertes normal'}; su magnitud es el grado del trastorno. Albúmina ${alb} g/L${alb < 42 ? ': alcalosis metabólica porque la albúmina, de carga negativa, está reducida' : alb > 42 ? ': albúmina por encima de lo normal' : ''}. [[K1 s. 337]]`);
    };
    const set = (k, v) => { v = clamp(Math.round(+v) || 0, k === 'na' ? 120 : k === 'cl' ? 85 : 5, k === 'na' ? 160 : k === 'cl' ? 125 : 50); if (k === 'na') na = v; else if (k === 'cl') cl = v; else alb = v; olgu = false; segSet(el, 'pre', na === 140 && cl === 102 && alb === 42 ? 'n' : ''); draw(); cap(); };
    el.addEventListener('input', (e) => { const k = e.target.dataset.r || e.target.dataset.n; if (k) set(k, e.target.value); });
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.i) { el.querySelectorAll('[data-i]').forEach((q) => q.setAttribute('aria-pressed', String(q === b))); el.querySelector('.f70-ipucu').textContent = INF[b.dataset.i][1]; }
      if (b.dataset.pre) { if (b.dataset.pre === 'n') { na = 140; cl = 102; alb = 42; olgu = false; } else { na = 147; cl = 115; alb = 12; olgu = true; } segSet(el, 'pre', b.dataset.pre); draw(); cap(); }
    });
    draw();
    return () => {};
  };
})();
