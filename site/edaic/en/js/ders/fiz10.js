/* Fizyoloji Bölüm 10 · Alveoler difüzyon · bileşenler (K1 s. 40–43).
   Modeller şematiktir; sayılar kitaptaki değerlere oturtulmuştur ve bileşen altlarında öyle belirtilir. */
(function () {
  'use strict';
  const { ticker, REF, RM } = window.VIZ_YARDIM;
  const VIZ = window.VIZ;
  const lerp = (a, b, f) => a + (b - a) * f;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fmt = (v, d = 1) => v.toFixed(d).replace('-', '−');
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
  // sözde rastgele (her yüklemede aynı yerleşim)
  const rnd = (() => { let s = 7; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })();

  // Bölüm içi gaz renkleri (her bileşende aynı)
  const RENK = { o2: 'var(--crit)', co2: 'var(--c-basic)', n2o: 'var(--c-clin)', vol: 'var(--ok)', co: 'var(--warn)' };

  /* ---------- O₂ modeli ----------
     İçerik (mL/dL) = 1,34 × Hb × S + 0,023 × PO₂ (K1 s. 30); S Hill eğrisinden, P50 3,5 kPa (K1 s. 32), n 2,7.
     Kapillerde dC/dt = KD · g · (PAO₂ − PO₂); g = alan/kalınlık (göreli). KD, normal bariyerde dengeyi ≈ 0,25 s'de
     kuracak biçimde seçilmiştir (K1 s. 40). */
  const P50 = 3.5, NH = 2.7, HB = 15, KAP = 1.34 * HB, COZ = 0.023, KD = 5, DT = 0.0025, ESIK = 0.1;
  const sat = (p) => (p <= 0 ? 0 : Math.pow(p, NH) / (Math.pow(p, NH) + Math.pow(P50, NH)));
  const icerik = (p) => KAP * sat(p) + COZ * p;
  const basinc = (c) => { let a = 0, b = 60; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (icerik(m) < c) a = m; else b = m; } return (a + b) / 2; };
  function o2Egri(PA, PV, g, T = 0.75) {
    const N = Math.round(T / DT), P = new Float64Array(N + 1);
    let c = icerik(PV);
    for (let i = 0; i <= N; i++) { const p = basinc(c); P[i] = p; c += KD * g * (PA - p) * DT; }
    return P;
  }
  const dengeZ = (P, PA) => { for (let i = 0; i < P.length; i++) if (PA - P[i] < ESIK) return i * DT; return null; };
  const degerAt = (P, t) => { const x = clamp(t / DT, 0, P.length - 1), i = Math.floor(x), f = x - i; return i + 1 < P.length ? lerp(P[i], P[i + 1], f) : P[i]; };
  const PAO2 = (fio2, PB) => fio2 * (PB - 6.3) - 5.3 / 0.8; // alveoler gaz denklemi (PH₂O 6,3 kPa, PaCO₂ 5,3 kPa, R 0,8)
  const yol = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const segHtml = (ad, key, opts, cur) => `<div class="seg" role="group" aria-label="${ad}">${opts.map(([v, l]) => `<button type="button" data-${key}="${v}" aria-pressed="${String(v === cur)}">${l}</button>`).join('')}</div>`;
  const basSec = (el, key, v) => el.querySelectorAll(`[data-${key}]`).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[key] === String(v))));

  /* ---------- 1 · Beş etken: alan, kalınlık, gradyan, çözünürlük, MW ---------- */
  VIZ.f10_fick = (el) => {
    const GAZ = { o2: { ad: 'O₂', mw: 32, s: 1, renk: RENK.o2 }, co2: { ad: 'CO₂', mw: 44, s: 23.45, renk: RENK.co2 } };
    let gaz = 'o2', A = 70, T = 1, G = 8, son = 'bas', lastCap = '';
    el.innerHTML = `<div class="viz-head"><h3>Rate of diffusion: five factors</h3>${segHtml('Diffusing gas', 'g', [['o2', 'O₂'], ['co2', 'CO₂']], 'o2')}</div>
      <div class="f10-fk">
        <svg class="f10-svg" viewBox="0 0 360 230" role="img" aria-label="Passage of molecules across the barrier between alveolar gas and capillary blood; it varies with area, thickness and gradient">
          <rect class="f10-fk-alv" x="0" y="0" width="360" height="116" rx="12"/><rect class="f10-fk-dok" x="0" y="116" width="360" height="114" rx="12"/>
          <rect class="f10-fk-kan" y="0" height="0" rx="10"/>
          <rect class="f10-fk-bar-off" x="8" width="344" rx="4"/>
          <rect class="f10-fk-bar" rx="4"/>
          <g class="f10-fk-mol"></g><g class="f10-fk-gec"></g>
          <text class="f10-fk-bl" x="12" y="20">Alveolar gas</text>
          <text class="f10-fk-bl f10-fk-bl-k" x="12" y="220">Capillary blood</text>
          <text class="f10-fk-yon" x="348" y="20" text-anchor="end"></text>
          <text class="f10-fk-alt" x="348" y="221" text-anchor="end"></text>
        </svg>
        <div class="f10-fk-ctl">
          <label class="f10-rng"><span>Surface area <b data-o="A"></b></span><input type="range" min="10" max="100" step="1" value="70" data-r="A" aria-label="Surface area"></label>
          <label class="f10-rng"><span>Barrier thickness <b data-o="T"></b></span><input type="range" min="1" max="5" step="0.1" value="1" data-r="T" aria-label="Barrier thickness"></label>
          <label class="f10-rng"><span>Partial pressure gradient <b data-o="G"></b></span><input type="range" min="0" max="30" step="0.1" value="8" data-r="G" aria-label="Partial pressure gradient"></label>
          <dl class="f10-oku f10-sabit"><div><dt>Solubility (relative)</dt><dd data-o="S"></dd></div><div><dt>Molecular weight</dt><dd data-o="MW"></dd></div></dl>
          <div class="f10-sonuc"><span>Relative rate of diffusion</span><b data-o="R"></b>
            <span class="f10-log" aria-hidden="true"><i class="f10-log-fl"></i><i class="f10-log-n"></i></span>
            <span class="f10-log-tk" aria-hidden="true"><em style="left:0">0.1×</em><em style="left:33.33%">1×</em><em style="left:66.67%">10×</em><em style="left:100%">100×</em></span>
          </div>
        </div>
      </div>
      <p class="f10-dkn" data-o="denk"></p>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Schematic model. The rate is given relative to the O₂ rate under the conditions of area 70 m², thickness ×1 and gradient 8 kPa (between alveolar PO₂ 13.3 and mixed venous PO₂ 5.3 kPa); the bar is logarithmic. The relative solubility of CO₂ was taken as 23.45: divided by √(44/32) ≈ 1.17, this gives a diffusion rate 20 times that of O₂ at the same gradient, as in the book. [[K1 s. 30, 32, 40]]')}</p>`;
    const $ = (s) => el.querySelector(s);
    const svg = $('svg'), molG = $('.f10-fk-mol'), gecG = $('.f10-fk-gec'), bar = $('.f10-fk-bar'), barOff = $('.f10-fk-bar-off'), kan = $('.f10-fk-kan'), cap = $('.viz-cap');
    const o = (k) => el.querySelector(`[data-o="${k}"]`);
    // sabit yoğunluk noktaları: kaynak tarafı (en çok 42) ve hedef tarafı (6)
    const KAYN = Array.from({ length: 42 }, () => ({ x: 14 + rnd() * 332, y: rnd(), ph: rnd() * 6.28 }));
    const HEDF = Array.from({ length: 6 }, () => ({ x: rnd(), y: rnd(), ph: rnd() * 6.28 }));
    const kc = KAYN.map(() => mk('circle', { r: 3.6 }, molG)), hc = HEDF.map(() => mk('circle', { r: 3.6 }, molG));
    const PARC = Array.from({ length: 44 }, () => ({ on: false, x: 0, t: 0, dur: 1 }));
    const pc = PARC.map(() => mk('circle', { r: 4 }, gecG));
    let geo = {}, birikim = 0, zaman = 0;
    const hiz = () => { const g = GAZ[gaz]; return (A / 70) * (G / 8) * g.s / (T * Math.sqrt(g.mw / 32)); };
    const yerlesim = () => {
      const h = 6 + (T - 1) * 7, yc = 116, w = 3.4 * A, x0 = 180 - w / 2;
      geo = { h, yt: yc - h / 2, yb: yc + h / 2, w, x0 };
      bar.setAttribute('x', x0); bar.setAttribute('width', w); bar.setAttribute('y', geo.yt); bar.setAttribute('height', h);
      barOff.setAttribute('y', geo.yt); barOff.setAttribute('height', h);
      kan.setAttribute('x', x0); kan.setAttribute('width', w); kan.setAttribute('y', geo.yb + 2); kan.setAttribute('height', Math.max(0, 226 - geo.yb));
      $('.f10-fk-alt').textContent = `area ${A} m² · thickness ×${fmt(T)}`;
    };
    const ciz = (t) => {
      const g = GAZ[gaz], yukari = gaz === 'co2'; // CO₂ kandan alveole
      const nK = Math.round(clamp(6 + G * 1.2, 6, 42)); // G = 0'da iki yanda eşit yoğunluk (6 nokta)
      kc.forEach((c, i) => {
        const k = KAYN[i];
        if (i >= nK) { c.setAttribute('opacity', 0); return; }
        let x, y;
        if (!yukari) { x = k.x; y = 30 + k.y * (geo.yt - 58); }
        else { x = geo.x0 + 6 + ((k.x - 14) / 332) * (geo.w - 12); y = geo.yb + 12 + k.y * (196 - geo.yb); }
        x += RM ? 0 : 2.2 * Math.sin(t * 1.3 + k.ph); y += RM ? 0 : 2.2 * Math.cos(t * 1.1 + k.ph);
        c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); c.setAttribute('opacity', 0.85); c.style.fill = g.renk;
      });
      hc.forEach((c, i) => {
        const k = HEDF[i];
        let x, y;
        if (!yukari) { x = geo.x0 + 6 + k.x * (geo.w - 12); y = geo.yb + 12 + k.y * (196 - geo.yb); }
        else { x = 14 + k.x * 332; y = 30 + k.y * (geo.yt - 58); }
        x += RM ? 0 : 2.2 * Math.sin(t * 1.2 + k.ph); y += RM ? 0 : 2.2 * Math.cos(t + k.ph);
        c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); c.setAttribute('opacity', 0.85); c.style.fill = g.renk;
      });
      pc.forEach((c, i) => {
        const p = PARC[i];
        if (!p.on) { c.setAttribute('opacity', 0); return; }
        const f = p.t / p.dur; let y, x = p.x, op = 1;
        const y0 = yukari ? geo.yb + 6 : geo.yt - 6, y1 = yukari ? geo.yt - 6 : geo.yb + 6;
        if (f < 0.45) y = lerp(y0, y1, f / 0.45);
        else { const q = (f - 0.45) / 0.55; y = y1 + (yukari ? -1 : 1) * q * 34; x = p.x + (yukari ? 0 : q * 40); op = 1 - q; }
        c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); c.setAttribute('opacity', op.toFixed(2)); c.style.fill = g.renk;
      });
    };
    const yaz = () => {
      const g = GAZ[gaz], R = hiz();
      o('A').textContent = `${A} m²`; o('T').textContent = '×' + fmt(T) + (T === 1 ? ' (normal)' : '');
      o('G').textContent = `${fmt(G)} kPa`;
      o('S').textContent = gaz === 'o2' ? '1 (O₂)' : '≈ 23 (CO₂)';
      o('MW').textContent = `${g.mw} Da · √MW ratio ${fmt(Math.sqrt(g.mw / 32), 2)}`;
      o('R').textContent = R < 0.005 ? '0' : '×' + fmt(R, R < 10 ? 2 : 1);
      const pos = R <= 0 ? 0 : clamp((Math.log10(R) + 1) / 3, 0, 1);
      $('.f10-log-fl').style.width = (pos * 100).toFixed(1) + '%';
      $('.f10-log-n').style.left = '33.33%';
      const vur = (k, s) => `<span class="${son === k ? 'on' : ''}">${s}</span>`;
      o('denk').innerHTML = `rate ∝ ${vur('A', `area ${fmt(A / 70, 2)}`)} × ${vur('G', `gradient ${fmt(G / 8, 2)}`)} × ${vur('gaz', `solubility ${gaz === 'o2' ? '1' : '23,45'}`)} ÷ (${vur('T', `thickness ${fmt(T)}`)} × ${vur('gaz', `√MW ${fmt(Math.sqrt(g.mw / 32), 2)}`)}) = <b>${R < 0.005 ? '0' : fmt(R, 2)}</b>`;
      $('.f10-fk-yon').textContent = gaz === 'o2' ? 'O₂: alveolus → blood' : 'CO₂: blood → alveolus';
      const C = {
        bas: '<b>Model.</b> See the effect of the barrier and the gradient with the sliders, and of the gas with the buttons above. The rate is given relative to the O₂ rate under normal conditions (×1). [[K1 s. 40]]',
        A: '<b>Surface area.</b> The rate is directly proportional to surface area. The roughly 300 million alveoli in the lungs provide about 70 m²; emphysema, pulmonary embolism and lung resection reduce this area. [[K1 s. 40, 43]]',
        T: '<b>Thickness.</b> The rate is inversely proportional to barrier thickness. The barrier is as thin as 200 nm in places; pulmonary fibrosis and pulmonary oedema thicken it. [[K1 s. 40, 42]]',
        G: '<b>Partial pressure gradient (Fick\'s law).</b> The rate is directly proportional to the gradient. This is the factor that can be changed in a given clinical situation: for O₂, FiO₂ is increased. [[K1 s. 40]]',
        gaz: gaz === 'co2'
          ? '<b>CO₂.</b> Its molecular weight is higher (44 versus 32 Da) and, according to Graham\'s law, slows CO₂ somewhat; but because its solubility coefficient is much higher, it diffuses about 20 times faster than O₂ at the same gradient. The direction is also reversed: CO₂ passes from the blood into the alveolus. [[K1 s. 40]]'
          : '<b>O₂.</b> It passes from the alveolus into the blood. Its solubility and molecular weight are specific to the gas; they cannot be changed clinically. [[K1 s. 40]]',
      };
      const c = C[son];
      if (c !== lastCap) { cap.innerHTML = REF(c); lastCap = c; }
    };
    el.addEventListener('input', (e) => {
      const r = e.target.closest('[data-r]'); if (!r) return;
      const v = +r.value; if (r.dataset.r === 'A') A = v; else if (r.dataset.r === 'T') T = v; else G = v;
      son = r.dataset.r; yerlesim(); yaz(); ciz(zaman);
    });
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-g]'); if (!b) return;
      gaz = b.dataset.g; son = 'gaz'; basSec(el, 'g', gaz); PARC.forEach((p) => { p.on = false; }); yaz(); ciz(zaman);
    });
    yerlesim(); yaz(); ciz(0);
    return ticker(el, (dt) => {
      zaman += dt;
      if (!RM) {
        birikim += dt * clamp(3 * hiz(), 0, 40);
        while (birikim >= 1) {
          birikim -= 1;
          const p = PARC.find((q) => !q.on);
          if (p) { p.on = true; p.t = 0; p.dur = 1.3 + 0.35 * T; p.x = geo.x0 + 8 + rnd() * (geo.w - 16); }
        }
        PARC.forEach((p) => { if (p.on) { p.t += dt; if (p.t >= p.dur) p.on = false; } });
      }
      ciz(zaman);
    });
  };

  /* ---------- 2 · Kapiller boyunca: O₂, N₂O, volatil, CO (perfüzyon / difüzyon sınırlaması) ---------- */
  VIZ.f10_kapiller = (el) => {
    const PO2 = o2Egri(13.3, 5.3, 1, 0.75);
    const ust = (tau) => (t) => 1 - Math.exp(-t / tau);
    const GZ = {
      o2: { ad: 'O₂', f: (t) => degerAt(PO2, t) / 13.3, denge: dengeZ(PO2, 13.3) },
      n2o: { ad: 'N₂O', f: ust(0.0163), denge: 0.075 },
      vol: { ad: 'Volatile', f: ust(0.03), denge: 0.138, kesik: true },
      co: { ad: 'CO', f: ust(25), denge: null },
    };
    const SIRA = ['o2', 'n2o', 'vol', 'co'];
    // kan akımı iki katına çıkınca dakikada aktarılan miktarın oranı
    const oran = (k) => {
      if (k === 'o2') return (2 * (icerik(degerAt(PO2, 0.375)) - icerik(5.3))) / (icerik(degerAt(PO2, 0.75)) - icerik(5.3));
      const f = GZ[k].f; return (2 * f(0.375)) / f(0.75);
    };
    const X0 = 46, X1 = 342, YT = 104, YB = 262;
    const X = (t) => X0 + (t / 0.75) * (X1 - X0), Y = (f) => YB - f * (YB - YT);
    const tam = (k) => yol(Array.from({ length: 151 }, (_, i) => { const t = (i / 150) * 0.75; return [X(t), Y(GZ[k].f(t))]; }));
    let gaz = 'o2', akim = 1, t = 0, bekle = 0, run = !RM, last = '';
    el.innerHTML = `<div class="viz-head"><h3>As the red cell passes through the capillary</h3>${segHtml('Gas', 'g', SIRA.map((k) => [k, GZ[k].ad]), 'o2')}</div>
      <div class="f10-ik">
        <div>
          <svg class="f10-svg" viewBox="0 0 360 300" role="img" aria-label="Partial pressure along the capillary: N₂O equilibrates quickly, O₂ in 0.25 seconds, CO never">
            <rect class="f10-ik-alv" x="${X0}" y="6" width="${X1 - X0}" height="30" rx="8"/>
            <text class="f10-lb" x="${X0 + 8}" y="25">Alveolus</text>
            <line class="f10-ik-zar" x1="${X0}" x2="${X1}" y1="39" y2="39"/>
            <rect class="f10-ik-kap" x="${X0}" y="42" width="${X1 - X0}" height="26" rx="13"/>
            <g class="f10-ik-ok"></g>
            <circle class="f10-ik-hale" r="14" cy="55"/>
            <ellipse class="f10-ik-rbc" rx="11" ry="7" cy="55"/>
            <text class="f10-tk" x="${X0}" y="84">start of capillary</text>
            <text class="f10-tk f10-ik-son" y="84" text-anchor="end">end of capillary</text>
            <rect class="f10-ik-cik" y="${YT}" height="${YB - YT}"/>
            ${[0, 0.5, 1].map((f) => `<line class="f10-grid" x1="${X0}" x2="${X1}" y1="${Y(f)}" y2="${Y(f)}"/><text class="f10-tk" x="${X0 - 6}" y="${Y(f) + 4}" text-anchor="end">${f * 100}</text>`).join('')}
            ${[0, 0.25, 0.5, 0.75].map((s) => `<line class="f10-grid" x1="${X(s)}" x2="${X(s)}" y1="${YT}" y2="${YB}"/><text class="f10-tk" x="${X(s)}" y="${YB + 16}" text-anchor="middle">${fmt(s, s ? 2 : 0)}</text>`).join('')}
            <text class="f10-tk" text-anchor="middle" transform="translate(11 ${(YT + YB) / 2}) rotate(-90)">% of alveolar value</text>
            <text class="f10-tk" x="${X1}" y="${YB + 32}" text-anchor="end">time the red cell spends in the capillary (s)</text>
            ${SIRA.map((k) => `<path class="f10-ik-sol${GZ[k].kesik ? ' kesik' : ''}" data-k="${k}" d="${tam(k)}" style="stroke:${RENK[k]}"/>`).join('')}
            <path class="f10-ik-iz" d=""/>
            <line class="f10-ik-sonc" y1="${YT - 4}" y2="${YB}"/>
            <circle class="f10-ik-nk" r="5"/>
          </svg>
          <div class="f10-lej">${SIRA.map((k) => `<span class="f10-lej-${k}${GZ[k].kesik ? ' kesik' : ''}" style="--k:${RENK[k]}"><i></i>${GZ[k].ad}</span>`).join('')}</div>
          <div class="btn-row f10-ik-btn">${segHtml('Blood flow', 'q', [['1', 'Normal flow'], ['2', 'Flow ×2']], '1')}<button type="button" class="btn ghost" data-a="oynat">Pause</button></div>
        </div>
        <dl class="f10-oku f10-ik-oku">
          <div><dt>Equilibrium</dt><dd data-o="d"></dd></div>
          <div><dt>At the end of the capillary</dt><dd data-o="s"></dd></div>
          <div><dt>Factor limiting transfer</dt><dd data-o="l"></dd></div>
          <div><dt>Amount transferred per minute when blood flow doubles</dt><dd data-o="x"></dd></div>
        </dl>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Schematic model, slow motion (×5). Partial pressures are percentages of the alveolar value. The O₂ curve is calculated with the values in the book (mixed venous 5.3, alveolar 13.3 kPa; Hb 15 g/dL; P50 3.5 kPa); the N₂O, volatile and CO curves are exponential curves fitted to the behaviour described in the book; for N₂O and volatile the venous partial pressure was taken as zero (first pass). The flow ×2 comparison is a result of the model. [[K1 s. 30, 32, 41]]')}</p>`;
    const $ = (s) => el.querySelector(s);
    const iz = $('.f10-ik-iz'), sonc = $('.f10-ik-sonc'), nk = $('.f10-ik-nk'), rbc = $('.f10-ik-rbc'), hale = $('.f10-ik-hale'), okG = $('.f10-ik-ok'), cik = $('.f10-ik-cik'), cap = $('.viz-cap'), oyn = $('[data-a="oynat"]');
    const oklar = [0, 1, 2].map(() => mk('path', { class: 'f10-ik-okl' }, okG));
    const o = (k) => el.querySelector(`[data-o="${k}"]`);
    const sec = () => {
      el.querySelectorAll('.f10-ik-sol').forEach((p) => p.classList.toggle('on', p.dataset.k === gaz));
      el.querySelectorAll('.f10-lej span').forEach((p) => p.classList.toggle('on', p.className.includes('f10-lej-' + gaz)));
      iz.style.stroke = RENK[gaz]; nk.style.fill = RENK[gaz]; hale.style.fill = RENK[gaz];
      oklar.forEach((l) => { l.style.stroke = RENK[gaz]; });
      const tr = 0.75 / akim, G = GZ[gaz];
      o('d').textContent = G.denge === null ? 'not reached' : `${fmt(G.denge, G.denge < 0.1 ? 3 : 2)} s${gaz === 'vol' ? ' (schematic)' : ''}`;
      const fs = G.f(tr);
      o('s').textContent = `%${Math.round(fs * 100)}` + (fs > 0.99 ? ' · equal to the alveolar partial pressure' : ' · large difference persists');
      o('l').textContent = G.denge === null ? 'diffusion' : 'perfusion';
      o('x').textContent = '×' + fmt(oran(gaz), 1);
      sonc.setAttribute('x1', X(tr)); sonc.setAttribute('x2', X(tr));
      cik.setAttribute('x', X(tr)); cik.setAttribute('width', Math.max(0, X1 - X(tr)));
      $('.f10-ik-son').setAttribute('x', X1);
      const C = {
        o2: '<b>O₂.</b> The O₂ passing into plasma raises PO₂ and the gradient shrinks; at about 0.25 s alveolar and capillary PO₂ equalise and net diffusion stops. The rest of the capillary is reserve: transfer is perfusion-limited. [[K1 s. 41]]',
        n2o: '<b>N₂O.</b> It does not bind to Hb and is carried in plasma only in dissolved form; its plasma partial pressure reaches the alveolar value within 0.075 s. If more blood arrived, more N₂O would cross: perfusion-limited. [[K1 s. 41]]',
        vol: '<b>Volatile anaesthetics.</b> Like N₂O they do not bind to Hb and are perfusion-limited; they reach equilibrium slightly later than N₂O. [[K1 s. 41]]',
        co: '<b>CO.</b> It binds to Hb with an affinity 250 times that of O₂; almost no dissolved CO remains in plasma. Even at the end of the capillary a large partial pressure difference persists: transfer is limited by the rate of diffusion, not by the amount of blood arriving. [[K1 s. 41]]',
      };
      let c = C[gaz];
      if (akim === 2) c += gaz === 'co'
        ? ' <b>Flow ×2:</b> the red cell passes through the capillary in 0.375 s and each takes up about half as much CO; the total CO transferred per minute does not change.'
        : ' <b>Flow ×2:</b> the red cell passes through the capillary in 0.375 s, equilibrium is still reached; twice as much gas is carried per minute.';
      if (c !== last) { cap.innerHTML = REF(c); last = c; }
    };
    const ciz = () => {
      const tr = 0.75 / akim, tt = Math.min(t, tr), G = GZ[gaz];
      const n = Math.max(2, Math.round((tt / 0.75) * 150));
      iz.setAttribute('d', yol(Array.from({ length: n + 1 }, (_, i) => { const s = (i / n) * tt; return [X(s), Y(G.f(s))]; })));
      const f = G.f(tt);
      nk.setAttribute('cx', X(tt)); nk.setAttribute('cy', Y(f));
      const rx = X0 + 12 + (tt / tr) * (X1 - X0 - 24);
      rbc.setAttribute('cx', rx); hale.setAttribute('cx', rx); hale.setAttribute('opacity', (0.12 + 0.55 * f).toFixed(2));
      const gr = clamp(1 - f, 0, 1);
      oklar.forEach((l, i) => {
        const x = rx + (i - 1) * 12;
        l.setAttribute('d', `M${x.toFixed(1)} 27V44M${(x - 3.5).toFixed(1)} 39.5L${x.toFixed(1)} 45L${(x + 3.5).toFixed(1)} 39.5`);
        l.setAttribute('stroke-width', (0.6 + 2.6 * gr).toFixed(2)); l.setAttribute('opacity', gr < 0.02 ? 0 : 0.9);
      });
    };
    el.addEventListener('click', (e) => {
      const g = e.target.closest('[data-g]'); if (g) { gaz = g.dataset.g; basSec(el, 'g', gaz); t = RM ? 1 : 0; bekle = 0; sec(); ciz(); return; }
      const q = e.target.closest('[data-q]'); if (q) { akim = +q.dataset.q; basSec(el, 'q', String(akim)); t = RM ? 1 : 0; bekle = 0; sec(); ciz(); return; }
      if (e.target.closest('[data-a="oynat"]')) { run = !run; oyn.textContent = run ? 'Pause' : 'Play'; }
    });
    if (RM) { t = 1; oyn.hidden = true; }
    sec(); ciz();
    return ticker(el, (dt) => {
      if (!run) return;
      const tr = 0.75 / akim;
      if (t < tr) t = Math.min(tr, t + dt / 5);
      else { bekle += dt; if (bekle > 1.6) { t = 0; bekle = 0; } }
      ciz();
    });
  };

  /* ---------- 3 · O₂ ne zaman difüzyonla sınırlı? Bariyer, egzersiz, irtifa, FiO₂ ---------- */
  VIZ.f10_sinir = (el) => {
    const BAR = { n: [1, 'Normal'], h: [1 / 2.8, 'Mild thickening'], b: [1 / 4.5, 'Marked thickening'] };
    const TR = { '0.75': 'Rest · 0.75 s', '0.5': 'Exercise · 0.5 s', '0.25': 'Extreme exercise · 0.25 s' };
    const ORT = { deniz: [101.3, 5.3, 'Sea level'], irtifa: [76, 4.5, 'High altitude'] };
    let b = 'n', tr = 0.75, ort = 'deniz', fio = 0.21, t = 0, run = !RM, last = '', P = null, PA = 13.3;
    const X0 = 40, X1 = 342, YT = 14, YB = 214, YMAX = 24;
    const X = (s) => X0 + (s / 0.75) * (X1 - X0), Y = (p) => YB - (clamp(p, 0, YMAX) / YMAX) * (YB - YT);
    const REFP = o2Egri(PAO2(0.21, 101.3), 5.3, 1);
    const egriYol = (A) => yol(Array.from({ length: 151 }, (_, i) => { const s = (i / 150) * 0.75; return [X(s), Y(degerAt(A, s))]; }));
    el.innerHTML = `<div class="viz-head"><h3>End-capillary PO₂: when is the safety margin used up?</h3><button type="button" class="btn ghost" data-a="oynat">Replay</button></div>
      <div class="f10-sn">
        <div class="f10-sn-ctl">
          <div class="f10-sat"><span>Barrier</span>${segHtml('Barrier', 'b', Object.entries(BAR).map(([k, v]) => [k, v[1]]), 'n')}</div>
          <div class="f10-sat"><span>Transit time</span>${segHtml('Red cell transit time', 't', Object.entries(TR), '0.75')}</div>
          <div class="f10-sat"><span>Environment</span>${segHtml('Environment', 'ortam', Object.entries(ORT).map(([k, v]) => [k, v[2]]), 'deniz')}</div>
          <div class="f10-sat"><span>FiO₂</span>${segHtml('FiO₂', 'f', [['0.21', '0,21'], ['0.3', '0,30']], '0.21')}</div>
          <dl class="f10-oku">
            <div><dt>Alveolar PO₂</dt><dd data-o="pa"></dd></div>
            <div><dt>End-capillary PO₂</dt><dd data-o="pe"></dd></div>
            <div><dt>Equilibrium</dt><dd data-o="d"></dd></div>
            <div><dt>Safety margin</dt><dd data-o="g"></dd></div>
          </dl>
          <p class="f10-sn-tag"><span class="tag" data-o="tag"></span></p>
        </div>
        <svg class="f10-svg f10-sn-svg" viewBox="0 0 360 250" role="img" aria-label="Rise of pulmonary capillary PO₂ over time; the value at the end of the capillary varies with the chosen conditions">
          ${[0, 4, 8, 12, 16, 20, 24].map((p) => `<line class="f10-grid" x1="${X0}" x2="${X1}" y1="${Y(p)}" y2="${Y(p)}"/><text class="f10-tk" x="${X0 - 6}" y="${Y(p) + 4}" text-anchor="end">${p}</text>`).join('')}
          ${[0, 0.25, 0.5, 0.75].map((s) => `<line class="f10-grid" x1="${X(s)}" x2="${X(s)}" y1="${YT}" y2="${YB}"/><text class="f10-tk" x="${X(s)}" y="${YB + 15}" text-anchor="middle">${fmt(s, s ? 2 : 0)}</text>`).join('')}
          <text class="f10-tk" x="${X0 + 4}" y="${YT + 12}">PO₂ (kPa)</text>
          <text class="f10-tk" x="${X1}" y="${YB + 31}" text-anchor="end">time the red cell spends in the capillary (s)</text>
          <rect class="f10-ik-cik f10-sn-cik" y="${YT}" height="${YB - YT}"/>
          <path class="f10-sn-ref" d="${egriYol(REFP)}"/>
          <line class="f10-sn-pa" x1="${X0}" x2="${X1}"/>
          <text class="f10-sn-pal" x="${X1 - 2}" text-anchor="end"></text>
          <path class="f10-sn-egri" d=""/>
          <path class="f10-sn-iz" d=""/>
          <line class="f10-ik-sonc f10-sn-sonc" y1="${YT}" y2="${YB}"/>
          <text class="f10-tk f10-sn-sonl" y="${YB - 6}" text-anchor="end">end of capillary</text>
          <circle class="f10-sn-rbc" r="6"/>
          <text class="f10-sn-pel"></text>
        </svg>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Schematic model. Dashed grey curve: normal lung at sea level. Capillary O₂ content rises as dC/dt = k·(PAO₂ − PO₂); PO₂ is calculated from the content with the Hill curve (Hb 15 g/dL, P50 3.5 kPa) [[K1 s. 30, 32]]. k was chosen so that equilibrium is reached at ≈ 0.25 s with a normal barrier [[K1 s. 40]]; for mild and marked thickening, the normal value of k is divided by 2.8 and 4.5, respectively. PAO₂ is from the alveolar gas equation (PH₂O 6.3 kPa, PaCO₂ 5.3 kPa, R 0.8; hyperventilation at altitude not taken into account); at altitude PB 76 kPa and mixed venous PO₂ 4.5 kPa were assumed. 0.75 and 0.25 s are the transit times in the book [[K1 s. 40, 42]]; 0.5 s is an intermediate example value. Equilibrium: difference below 0.1 kPa.')}</p>`;
    const $ = (s) => el.querySelector(s), o = (k) => el.querySelector(`[data-o="${k}"]`), cap = $('.viz-cap');
    const egri = $('.f10-sn-egri'), izp = $('.f10-sn-iz'), rbcC = $('.f10-sn-rbc'), sonc = $('.f10-sn-sonc'), sonl = $('.f10-sn-sonl'), cik = $('.f10-sn-cik'), pel = $('.f10-sn-pel');
    const hesap = () => {
      const [PB, PV] = ORT[ort];
      PA = PAO2(fio, PB); P = o2Egri(PA, PV, BAR[b][0]);
      egri.setAttribute('d', egriYol(P));
      $('.f10-sn-pa').setAttribute('y1', Y(PA)); $('.f10-sn-pa').setAttribute('y2', Y(PA));
      const pal = $('.f10-sn-pal'); pal.setAttribute('y', Y(PA) - 6); pal.textContent = `alveolar PO₂ ${fmt(PA)} kPa`;
      sonc.setAttribute('x1', X(tr)); sonc.setAttribute('x2', X(tr)); sonl.setAttribute('x', tr > 0.6 ? X(tr) - 4 : X(tr) + 4); sonl.setAttribute('text-anchor', tr > 0.6 ? 'end' : 'start');
      cik.setAttribute('x', X(tr)); cik.setAttribute('width', X1 - X(tr));
      const pe = degerAt(P, tr), te = dengeZ(P, PA), ok = te !== null && te <= tr + 1e-9, fark = PA - pe;
      o('pa').textContent = `${fmt(PA)} kPa`;
      o('pe').textContent = `${fmt(pe)} kPa · SO₂ %${Math.round(sat(pe) * 100)}`;
      o('d').textContent = ok ? `${fmt(te, 2)} s'de` : te === null ? 'not reached' : `at ${fmt(te, 2)} s (late)`;
      o('g').textContent = ok ? '×' + fmt(tr / te, 1) : 'none';
      const tag = o('tag');
      tag.className = 'tag ' + (ok ? 'ok' : 'crit');
      tag.textContent = ok ? 'Perfusion-limited · equilibrium reached' : `Diffusion-limited · ${fmt(fark)} kPa short`;
      pel.textContent = fmt(pe);
      const parts = [];
      const nor = b === 'n' && ort === 'deniz' && fio === 0.21;
      if (nor) parts.push(tr === 0.75 ? '<b>Normal lung, sea level, rest.</b> Equilibrium is reached at about 0.25 s; because the red cell passes through the capillary in 0.75 s, there is a safety margin of about threefold. [[K1 s. 40]]'
        : tr === 0.5 ? '<b>Exercise.</b> As cardiac output rises, the time the red cell spends in the capillary shortens; with a normal barrier the safety margin is still adequate. [[K1 s. 42]]'
          : '<b>Extreme exercise.</b> The transit time falls to 0.25 s; with a normal barrier alveolar and plasma PO₂ only just equilibrate in this time. [[K1 s. 42]]');
      else {
        if (b !== 'n') parts.push(`<b>${b === 'h' ? 'Mild' : 'Marked'} barrier thickening</b> (e.g. pulmonary fibrosis) lowers the rate of diffusion, and the curve rises more slowly. [[K1 s. 42]]`);
        if (tr < 0.75) parts.push(`<b>${tr === 0.25 ? 'Extreme exercise' : 'Exercise'}</b> shortens the transit time (down to 0.25 s in extreme exercise); ${b === 'n' ? 'with a normal barrier at sea level, equilibrium is only reached at 0.25 s.' : 'when the barrier is diseased, any reduction in transit time causes hypoxaemia.'} [[K1 s. 42]]`);
        if (ort === 'irtifa') {
          let ek = '';
          if (b === 'n' && tr < 0.75) ek = ' At altitude, even in a normal lung, intense exercise can lead to diffusion limitation and hypoxaemia.';
          else if (b === 'h' && tr === 0.75) ek = ' A patient with mild lung disease who only just reaches equilibrium at rest at sea level develops O₂ diffusion impairment at altitude.';
          parts.push(`<b>Altitude:</b> low PB lowers alveolar PO₂ and the gradient; O₂ transfer becomes diffusion-limited at a lower threshold.${ek} [[K1 s. 42]]`);
        }
        if (fio > 0.21) parts.push('<b>Increasing FiO₂</b> raises the O₂ pressure gradient and can offset the effect of a thickened barrier; this is why portable O₂ is given for exercise hypoxaemia in pulmonary fibrosis. [[K1 s. 43]]');
      }
      parts.push(ok ? `Result: equilibrium is reached at ${fmt(te, 2)} s, transfer is perfusion-limited.` : `Result: as the red cell leaves the capillary, PO₂ is ${fmt(fark)} kPa below the alveolar value; transfer is diffusion-limited.`);
      const c = parts.join(' ');
      if (c !== last) { cap.innerHTML = REF(c); last = c; }
    };
    const ciz = () => {
      const s = Math.min(t, tr), p = degerAt(P, s);
      const n = Math.max(2, Math.round((s / 0.75) * 150));
      izp.setAttribute('d', yol(Array.from({ length: n + 1 }, (_, i) => { const q = (i / n) * s; return [X(q), Y(degerAt(P, q))]; })));
      rbcC.setAttribute('cx', X(s)); rbcC.setAttribute('cy', Y(p));
      const bitti = t >= tr;
      pel.setAttribute('opacity', bitti ? 1 : 0);
      pel.setAttribute('x', X(tr) + (tr > 0.6 ? -10 : 10)); pel.setAttribute('y', Y(degerAt(P, tr)) + 20);
      pel.setAttribute('text-anchor', tr > 0.6 ? 'end' : 'start');
    };
    const yeniden = () => { t = RM ? 1 : 0; hesap(); ciz(); };
    el.addEventListener('click', (e) => {
      const x = e.target.closest('button[data-b],button[data-t],button[data-ortam],button[data-f],button[data-a]'); if (!x) return;
      if (x.dataset.b) { b = x.dataset.b; basSec(el, 'b', b); }
      else if (x.dataset.t) { tr = +x.dataset.t; basSec(el, 't', x.dataset.t); }
      else if (x.dataset.ortam) { ort = x.dataset.ortam; basSec(el, 'ortam', ort); }
      else if (x.dataset.f) { fio = +x.dataset.f; basSec(el, 'f', x.dataset.f); }
      run = !RM; yeniden();
    });
    yeniden();
    return ticker(el, (dt) => { if (!run || t >= tr) return; t = Math.min(tr, t + dt / 4); ciz(); });
  };

  /* ---------- 4 · Tek soluk DLCO testi ve sonucu değiştiren durumlar ---------- */
  VIZ.f10_dlco = (el) => {
    const K0 = 0.05; // 1/s: normalde 10 s'de alveoldeki CO'nun ≈ %40'ı alınır (şematik)
    const DUR = {
      normal: { ad: 'Normal', k: 1, va: 1, dl: '—', t: '<b>Normal.</b> Within 10 s part of the CO in the alveolus crosses the barrier and binds to Hb. Because plasma PCO stays close to zero, the gradient is maintained throughout the test; uptake reflects the barrier, not blood flow. [[K1 s. 41–42]]' },
      fibroz: { ad: 'Pulmonary fibrosis', k: 0.5, va: 1, dl: '↓', duvar: 3, t: '<b>Pulmonary fibrosis and other interstitial lung diseases (chronic).</b> The barrier thickens: less CO crosses in the same time, and DLCO decreases. [[K1 s. 42]]' },
      odem: { ad: 'Pulmonary oedema', k: 0.65, va: 1, dl: '↓', duvar: 2, sivi: true, t: '<b>Pulmonary oedema (acute).</b> Fluid thickens the barrier and reduces the area available for gas exchange: DLCO decreases. [[K1 s. 42–43]]' },
      amfizem: { ad: 'Emphysema', k: 0.55, va: 1, dl: '↓', kapF: 0.5, t: '<b>Emphysema.</b> The gas exchange surface shrinks: DLCO decreases [[K1 s. 43]]. Atlas note: the alveolar walls and the capillaries within them are destroyed.' },
      emboli: { ad: 'Pulmonary embolism', k: 0.7, va: 1, dl: '↓', kapF: 0.62, tikali: true, t: '<b>Pulmonary embolism.</b> The gas exchange surface shrinks: DLCO decreases [[K1 s. 43]]. Atlas note: capillaries supplied by the blocked vessel receive no blood and cannot take up CO.' },
      pnomo: { ad: 'Pneumonectomy', k: 1, va: 0.5, dl: '↓', kco: 'normal (in the model)', t: '<b>After pneumonectomy or lobectomy.</b> The gas exchange surface decreases and DLCO falls. The transfer coefficient (KCO), corrected for the loss of alveolar volume, shows the function of the remaining alveoli [[K1 s. 43]]: in the model the remaining alveoli are normal, so the CO uptake fraction in each alveolus does not change. Atlas note: in reality the blood flow redirected to the remaining lung increases capillary blood volume, so KCO is found to be normal or high.' },
      egzersiz: { ad: 'Exercise', k: 1.35, va: 1, dl: '↑', genis: true, t: '<b>Exercise.</b> Pulmonary capillaries open up (recruitment) and distend: DLCO increases. [[K1 s. 43]]' },
      kanama: { ad: 'Pulmonary haemorrhage', k: 1.5, va: 1, dl: '↑', alvRbc: true, t: '<b>Pulmonary haemorrhage.</b> DLCO increases [[K1 s. 43]]. Atlas note: the Hb of red cells that have passed into the alveolus also binds CO.' },
      astim: { ad: 'Asthma', k: 1.1, va: 1, dl: '↑ or normal', t: '<b>Asthma.</b> DLCO may be raised or normal. [[K1 s. 43]]' },
      obezite: { ad: 'Obesity', k: 1.15, va: 1, dl: '↑', t: '<b>Obesity.</b> DLCO may be raised. [[K1 s. 43]]' },
      anemi: { ad: 'Anaemia (Atlas note)', k: 0.8, va: 1, dl: '↓ (if uncorrected)', rbcN: 3, t: '<b>Anaemia (Atlas note).</b> Less Hb is available to bind CO, so the measured DLCO is low. This is why the result is corrected for Hb concentration. [[K1 s. 42]]' },
    };
    const ADIM = [
      ['Vital capacity breath', 2.2, '<b>1 · Inspiration.</b> The patient takes a single vital capacity breath of gas containing 0.3% CO. [[K1 s. 42]]'],
      ['10 s breath-hold', 6, '<b>2 · 10 s breath-hold.</b> CO crosses the barrier and binds to Hb; because its affinity for Hb is 250 times that of O₂, plasma PCO stays low. The CO in the alveolus gradually falls. [[K1 s. 41–42]]'],
      ['Expiration and measurement', 2.2, '<b>3 · Expiration.</b> The patient exhales; the PCO in the expired gas is measured. [[K1 s. 42]]'],
      ['Calculation', 3, '<b>4 · Calculation.</b> The difference between inspired and expired PCO reflects the amount of CO that crossed the barrier and bound to Hb. The result is usually corrected for Hb concentration; altitude, age and sex also have an effect. [[K1 s. 42]]'],
    ];
    const N = 24, AX0 = 118, AX1 = 350, AY0 = 14, AY1 = 128, KY = 150, KH = 24;
    let dur = 'normal', s = 0, ts = 0, run = !RM, last = '';
    el.innerHTML = `<div class="viz-head"><h3>Single-breath DLCO test</h3><div class="btn-row"><button type="button" class="btn ghost" data-a="geri" aria-label="Previous step">‹</button><button type="button" class="btn play" data-a="oynat">Pause</button><button type="button" class="btn ghost" data-a="ileri" aria-label="Next step">›</button></div></div>
      <div class="f10-dl">
        <svg class="f10-svg" viewBox="0 0 360 230" role="img" aria-label="CO entering the alveolus crosses the barrier during the 10-second breath-hold and binds to red cells; the CO remaining in the expired gas is measured">
          <rect class="f10-dl-an" x="6" y="22" width="96" height="92" rx="10"/>
          <text class="f10-lb" x="14" y="42">Analyser</text>
          <text class="f10-dl-ok1 f10-tk" x="14" y="64"></text>
          <text class="f10-dl-ok2 f10-tk" x="14" y="82"></text>
          <text class="f10-dl-ok3 f10-dl-al" x="14" y="104"></text>
          <path class="f10-dl-boru" d="M102 68 H${AX0}"/>
          <rect class="f10-dl-alv" y="${AY0}" height="${AY1 - AY0}" rx="34"/>
          <text class="f10-lb f10-dl-alvl" y="${AY0 + 18}">Alveolus</text>
          <text class="f10-dl-sure" y="${AY0 + 18}" text-anchor="end"></text>
          <rect class="f10-dl-sivi" y="${AY1 - 14}" height="14"/>
          <line class="f10-dl-zar" y1="${AY1 + 6}" y2="${AY1 + 6}"/>
          <rect class="f10-dl-kap" y="${KY}" rx="12"/>
          <rect class="f10-dl-kapx" y="${KY}" rx="12"/>
          <text class="f10-tk f10-dl-kapl" y="${KY + KH + 34}"></text>
          <g class="f10-dl-rbcs"></g><g class="f10-dl-co"></g>
          <text class="f10-tk" x="${AX0}" y="222">CO in the alveolus</text>
          <rect class="f10-dl-trk" x="${AX0 + 106}" y="213" width="126" height="10" rx="5"/>
          <rect class="f10-dl-fl" x="${AX0 + 106}" y="213" height="10" rx="5"/>
        </svg>
        <ol class="f10-adim">${ADIM.map((a, i) => `<li><button type="button" data-s="${i}">${a[0]}</button></li>`).join('')}</ol>
      </div>
      <div class="f10-dl-dur">${Object.entries(DUR).map(([k, v]) => `<button type="button" data-d="${k}" aria-pressed="${k === 'normal'}"><b>${v.ad}</b><span>DLCO ${v.dl}</span></button>`).join('')}</div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="f10-dl-det small" aria-live="polite"></p>
      <p class="viz-foot">${REF('Schematic model: the CO in the alveolus falls exponentially during the breath-hold; the model uses an illustrative rate constant for each condition, and the arrows show the directions given in the book [[K1 s. 42–43]]. Dead space and dilution were ignored in the expired value; in the real test the dead space gas is discarded and an alveolar sample is measured, and dilution is corrected with a tracer gas (Atlas note).')}</p>`;
    const $ = (q) => el.querySelector(q), cap = $('.viz-cap'), det = $('.f10-dl-det'), oyn = $('[data-a="oynat"]');
    const rbcG = $('.f10-dl-rbcs'), coG = $('.f10-dl-co');
    const coC = Array.from({ length: N }, () => mk('circle', { r: 3.4, class: 'f10-dl-m' }, coG));
    const coP = Array.from({ length: N }, () => ({ x: rnd(), y: rnd(), ph: rnd() * 6.28, hedef: 0 }));
    let rbcs = [], geo = {};
    const kur = () => {
      const D = DUR[dur];
      const ax1 = D.va < 1 ? AX0 + (AX1 - AX0) * 0.56 : AX1;
      geo = { ax1, kx0: AX0 + 20, kx1: ax1 - 10, n: Math.round(N * D.va) };
      $('.f10-dl-alv').setAttribute('x', AX0); $('.f10-dl-alv').setAttribute('width', ax1 - AX0);
      $('.f10-dl-alvl').setAttribute('x', AX0 + 14); $('.f10-dl-sure').setAttribute('x', ax1 - 12); $('.f10-dl-sure').setAttribute('y', D.va < 1 ? AY0 + 36 : AY0 + 18);
      const zar = $('.f10-dl-zar'); zar.setAttribute('x1', geo.kx0); zar.setAttribute('x2', geo.kx1); zar.setAttribute('stroke-width', 2 + 3 * (D.duvar || 0)); zar.classList.toggle('kalin', !!D.duvar);
      const sv = $('.f10-dl-sivi'); sv.setAttribute('x', AX0 + 10); sv.setAttribute('width', ax1 - AX0 - 20); sv.setAttribute('opacity', D.sivi ? 1 : 0);
      const kh = D.genis ? KH + 10 : KH;
      const kap = $('.f10-dl-kap'); kap.setAttribute('x', geo.kx0); kap.setAttribute('width', geo.kx1 - geo.kx0); kap.setAttribute('height', kh);
      const kf = D.kapF || 1, kxe = geo.kx0 + (geo.kx1 - geo.kx0) * kf;
      const kx = $('.f10-dl-kapx'); kx.setAttribute('x', kxe); kx.setAttribute('width', Math.max(0, geo.kx1 - kxe)); kx.setAttribute('height', kh); kx.setAttribute('opacity', kf < 1 ? 1 : 0);
      const kl = $('.f10-dl-kapl'); kl.setAttribute('x', AX0); kl.setAttribute('y', KY + kh + 16);
      kl.textContent = D.tikali ? 'grey: unperfused capillaries' : kf < 1 ? 'grey: destroyed capillary' : D.genis ? 'recruited and distended capillaries' : D.rbcN ? 'few red cells (low Hb)' : 'pulmonary capillary';
      const n = D.rbcN || (D.genis ? 8 : Math.round(6 * D.va));
      rbcG.innerHTML = '';
      rbcs = [];
      for (let i = 0; i < n; i++) {
        const x = geo.kx0 + 16 + (i + 0.5) * ((kxe - geo.kx0 - 32) / n);
        rbcs.push({ x, y: KY + kh / 2 + (D.genis ? (i % 2 ? 5 : -5) : 0) });
      }
      if (D.alvRbc) [[AX0 + 70, AY1 - 18], [AX0 + 132, AY1 - 22]].forEach(([x, y]) => rbcs.push({ x, y, alv: true }));
      rbcs.forEach((r) => mk('ellipse', { cx: r.x, cy: r.y, rx: 10, ry: 6, class: 'f10-dl-rbc' + (r.alv ? ' alv' : '') }, rbcG));
      coP.forEach((p, i) => { p.hedef = rbcs[(i * 5) % rbcs.length]; });
      el.querySelectorAll('[data-d]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.d === dur)));
      det.innerHTML = REF(`${D.t}${D.kco ? ` <b>DLCO ${D.dl}, KCO ${D.kco}.</b>` : ''}`);
    };
    const F = (sn) => Math.exp(-K0 * DUR[dur].k * sn); // nefes tutmada alveoldeki CO oranı
    const ciz = () => {
      const D = DUR[dur], A = ADIM[s][1], f = clamp(ts / A, 0, 1);
      // nefes tutma süresi (0–10 s) ve kalan CO
      const tut = s === 0 ? 0 : s === 1 ? f * 10 : 10, kal = F(tut);
      const bagli = Math.round(geo.n * (1 - kal));
      const giris = s === 0 ? f : 1, cikis = s >= 2 ? (s === 2 ? f : 1) : 0;
      coC.forEach((c, i) => {
        const p = coP[i];
        if (i >= geo.n) { c.setAttribute('opacity', 0); return; }
        const bag = i < bagli;
        let x = AX0 + 16 + p.x * (geo.ax1 - AX0 - 32), y = AY0 + 30 + p.y * (AY1 - AY0 - 52), op = 1;
        x += RM ? 0 : 2 * Math.sin(ts * 2 + p.ph); y += RM ? 0 : 2 * Math.cos(ts * 1.7 + p.ph);
        if (s === 0) { const q = clamp(giris * 1.6 - p.x * 0.6, 0, 1); x = lerp(AX0 - 2, x, q); y = lerp(68, y, q); op = q > 0 ? 1 : 0; }
        if (bag) { const h = p.hedef; x = h.x + ((i % 3) - 1) * 4; y = h.y + ((i % 2) ? 1.5 : -1.5); }
        else if (s >= 2) { const q = clamp(cikis * 1.5 - (1 - p.x) * 0.5, 0, 1); x = lerp(x, AX0 - 6, q); y = lerp(y, 68, q); op = q >= 1 ? 0 : 1; }
        c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); c.setAttribute('opacity', op);
        c.classList.toggle('bag', bag);
      });
      $('.f10-dl-sure').textContent = s === 1 ? `breath-hold ${Math.floor(tut)} s` : s === 0 ? 'inspiration' : 'expiration';
      $('.f10-dl-fl').setAttribute('width', (126 * (s === 0 ? giris : kal)).toFixed(1));
      $('.f10-dl-ok1').textContent = 'inspired 0.30%';
      $('.f10-dl-ok2').textContent = s >= 2 ? `expired ${fmt(0.3 * F(10), 2)}%` : 'expired —';
      $('.f10-dl-ok3').textContent = s === 3 ? `taken up ${Math.round((1 - F(10)) * 100)}%` : '';
      el.querySelectorAll('.f10-adim button').forEach((b, i) => { b.classList.toggle('on', i === s); b.classList.toggle('gecti', i < s); });
      let c = ADIM[s][2];
      if (s === 3 && D.va < 1) c += ' In this patient the alveolar volume is small, so the total CO taken up and DLCO decrease; the value corrected for volume (KCO) is normal in the model.';
      if (c !== last) { cap.innerHTML = REF(c); last = c; }
    };
    const git = (k) => { s = (k + ADIM.length) % ADIM.length; ts = RM ? ADIM[s][1] : 0; ciz(); };
    el.addEventListener('click', (e) => {
      if (e.target.closest('.ref')) return;
      const d = e.target.closest('[data-d]'); if (d) { dur = d.dataset.d; kur(); git(RM ? 3 : 0); run = !RM; oyn.textContent = run ? 'Pause' : 'Play'; return; }
      const b = e.target.closest('[data-s]'); if (b) { run = false; oyn.textContent = 'Play'; git(+b.dataset.s); return; }
      const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'oynat') { run = !run; oyn.textContent = run ? 'Pause' : 'Play'; if (run && s === 3 && ts >= ADIM[3][1]) git(0); }
      else { run = false; oyn.textContent = 'Play'; git(s + (a.dataset.a === 'ileri' ? 1 : -1)); }
    });
    kur();
    if (RM) { s = 3; ts = ADIM[3][1]; oyn.textContent = 'Play'; }
    ciz();
    return ticker(el, (dt) => {
      if (run) {
        ts += dt;
        if (ts >= ADIM[s][1]) { if (s < 3) { s += 1; ts = 0; } else if (ts > ADIM[3][1] + 2.5) { s = 0; ts = 0; } }
      }
      ciz();
    });
  };

  /* ---------- 5 · Akut pulmoner ödem: FiO₂ ve PEEP difüzyon terimlerini nasıl değiştirir? ---------- */
  VIZ.f10_odem = (el) => {
    let odem = true, fiyuk = false, peep = false, t = 0, last = '';
    const ALV = [60, 140, 220, 300];
    el.innerHTML = `<div class="viz-head"><h3>Diffusion in acute pulmonary oedema</h3>
        <div class="btn-row f10-tg"><button type="button" data-x="odem" aria-pressed="true">Pulmonary oedema</button><button type="button" data-x="fio" aria-pressed="false">FiO₂ 0.4</button><button type="button" data-x="peep" aria-pressed="false">PEEP</button></div></div>
      <div class="f10-od">
        <svg class="f10-svg" viewBox="0 0 360 186" role="img" aria-label="Four alveoli and a capillary: in oedema the alveoli fill with fluid and the wall thickens; PEEP opens the alveoli, FiO₂ raises the gradient">
          <rect class="f10-od-int" x="14" y="100" width="332" rx="4"/>
          <g class="f10-od-alv">${ALV.map((x) => `<g data-ax="${x}"><circle class="a" cx="${x}"/><circle class="s" cx="${x}"/><g class="o2"></g></g>`).join('')}</g>
          <rect class="f10-od-kap" x="14" width="332" height="22" rx="11"/>
          ${[40, 90, 140, 190, 240, 290, 330].map((x) => `<ellipse class="f10-od-rbc" cx="${x}" rx="10" ry="6"/>`).join('')}
          <g class="f10-od-peep">${ALV.map((x) => `<path d="M${x} 6v14M${x - 4} 15l4 6 4-6"/>`).join('')}</g>
          <text class="f10-tk" x="16" y="178">capillary</text>
          <text class="f10-tk f10-od-intl" x="346" y="178" text-anchor="end"></text>
          <text class="f10-od-pl" x="180" y="16" text-anchor="middle">PEEP</text>
        </svg>
        <div class="f10-od-pan">
          ${[['A', 'Surface area (relative)'], ['T', 'Barrier thickness (relative)'], ['G', 'O₂ gradient, at start of capillary'], ['R', 'Rate of diffusion (Fick, relative)']].map(([k, l]) => `<div class="f10-od-m"><span>${l}</span><b data-o="${k}"></b><span class="trk"><i data-i="${k}"></i></span></div>`).join('')}
          <div class="f10-od-son"><span>End-capillary PO₂ (rest)</span><b data-o="P"></b><span class="tag" data-o="tag"></span></div>
        </div>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Schematic model: oedema was assumed to halve the surface area and increase the thickness 2.5-fold, and PEEP to bring these to 0.85 and 1.5; at FiO₂ 0.4, PAO₂ is 31.4 kPa (alveolar gas equation). End-capillary PO₂ is calculated from the O₂ model for a 0.75 s transit (the same as the "End-capillary PO₂" component). Shunt is not taken into account (Atlas note). [[K1 s. 43]]')}</p>`;
    const $ = (q) => el.querySelector(q), o = (k) => el.querySelector(`[data-o="${k}"]`), bar = (k) => el.querySelector(`[data-i="${k}"]`), cap = $('.viz-cap');
    const alvG = [...el.querySelectorAll('.f10-od-alv > g')];
    alvG.forEach((g) => { const x = +g.dataset.ax; g.querySelector('.o2').innerHTML = Array.from({ length: 8 }, (_, i) => `<circle cx="${(x + Math.cos(i * 0.785 + 0.3) * 16).toFixed(1)}" cy="${(66 + Math.sin(i * 0.785 + 0.3) * 16).toFixed(1)}" r="3"/>`).join(''); });
    const durum = () => {
      const A = odem ? (peep ? 0.85 : 0.5) : 1, T = odem ? (peep ? 1.5 : 2.5) : 1, PA = PAO2(fiyuk ? 0.4 : 0.21, 101.3);
      return { A, T, PA, G: PA - 5.3, R: (A * (PA - 5.3)) / (T * 8) };
    };
    const yaz = () => {
      const D = durum(), P = o2Egri(D.PA, 5.3, D.A / D.T), pe = degerAt(P, 0.75), te = dengeZ(P, D.PA);
      o('A').textContent = fmt(D.A, 2); o('T').textContent = '×' + fmt(D.T, 1); o('G').textContent = `${fmt(D.G)} kPa`; o('R').textContent = '×' + fmt(D.R, 2);
      bar('A').style.width = D.A * 100 + '%'; bar('T').style.width = (D.T / 3) * 100 + '%'; bar('G').style.width = clamp(D.G / 30, 0, 1) * 100 + '%'; bar('R').style.width = clamp(D.R / 3.5, 0, 1) * 100 + '%';
      o('P').textContent = `${fmt(pe)} kPa (alveoler ${fmt(D.PA)})`;
      const tg = o('tag'), ok = te !== null && te <= 0.75; tg.className = 'tag ' + (ok ? 'ok' : 'crit'); tg.textContent = ok ? 'equilibrium present' : 'diffusion-limited';
      // çizim
      const ic = $('.f10-od-int'), kal = 5 + (D.T - 1) * 14;
      ic.setAttribute('height', kal); ic.classList.toggle('odem', odem);
      $('.f10-od-kap').setAttribute('y', 102 + kal);
      el.querySelectorAll('.f10-od-rbc').forEach((r) => r.setAttribute('cy', 113 + kal));
      $('.f10-od-intl').textContent = odem ? (peep ? 'barrier: oedema reduced' : 'barrier: thick with oedema') : 'barrier: thin';
      alvG.forEach((g, i) => {
        const kollabe = odem && (i === 1 || i === 3) && !peep, dolu = odem && (i === 1 || i === 3);
        const r = kollabe ? 16 : 30;
        const a = g.querySelector('.a'); a.setAttribute('r', r); a.setAttribute('cy', 66 + (30 - r));
        const sv = g.querySelector('.s'); const sr = dolu ? (peep ? 11 : 15) : 0; sv.setAttribute('r', sr); sv.setAttribute('cy', 66 + (30 - r) + (r - sr) * 0.7);
        g.querySelector('.o2').setAttribute('opacity', kollabe ? 0 : fiyuk ? 1 : 0.45);
        g.classList.toggle('fio', fiyuk);
      });
      $('.f10-od-peep').setAttribute('opacity', peep ? 1 : 0); $('.f10-od-pl').setAttribute('opacity', peep ? 1 : 0);
      el.querySelectorAll('[data-x]').forEach((b) => { if (b.tagName === 'BUTTON') b.setAttribute('aria-pressed', String(b.dataset.x === 'odem' ? odem : b.dataset.x === 'fio' ? fiyuk : peep)); });
      const parts = [];
      parts.push(odem ? '<b>Acute pulmonary oedema.</b> Pulmonary venous pressure rises and fluid leaks into the alveoli and interstitium: the barrier thickens and the area available for gas exchange shrinks; both slow diffusion. [[K1 s. 43]]' : '<b>Normal lung.</b> A thin barrier and full surface: rate of diffusion ×1. [[K1 s. 40]]');
      if (fiyuk) parts.push('<b>Increasing FiO₂</b> raises the O₂ pressure gradient. [[K1 s. 43]]');
      if (peep) parts.push(odem ? '<b>PEEP</b> opens collapsed alveoli (area increases) and, by raising alveolar pressure, redistributes the oedema (the barrier thins). [[K1 s. 43]]' : 'Without oedema, PEEP does not change the diffusion terms in the model.');
      parts.push(`In the model the rate of diffusion is ${fmt(D.R, 2)} times the normal rate, and end-capillary PO₂ is ${fmt(pe)} kPa.`);
      const c = parts.join(' ');
      if (c !== last) { cap.innerHTML = REF(c); last = c; }
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-x]'); if (!b) return;
      if (b.dataset.x === 'odem') odem = !odem; else if (b.dataset.x === 'fio') fiyuk = !fiyuk; else peep = !peep;
      yaz();
    });
    yaz();
    return ticker(el, (dt) => {
      if (RM) return;
      t += dt;
      el.querySelectorAll('.f10-od-rbc').forEach((r, i) => { const x = 26 + ((i * 50 + t * 26) % 310); r.setAttribute('cx', x.toFixed(1)); });
    });
  };
  /* ---------- 6 · f10_bariyer: yüzey, kalınlık, süre (#d10-alveol) ---------- */
  VIZ.f10_bariyer = (el) => {
    const host = el.closest('.viz'), cap = host ? host.querySelector('.viz-cap') : null, capVars = cap ? cap.innerHTML : '';
    const CAP = {
      a: '<b>Large surface.</b> The lungs contain about 300 million alveoli; together they provide a total of ≈ 70 m² for gas exchange. The rate of diffusion is directly proportional to surface area. [[K1 s. 40]]',
      b: '<b>Thin barrier.</b> The alveolar-capillary barrier is only 200 nm thick in places. The rate of diffusion is inversely proportional to thickness. [[K1 s. 40]]',
      c: '<b>Short but sufficient time.</b> At rest a red cell passes through the pulmonary capillary in an average of 0.75 s; O₂ diffusion is usually complete within 0.25 s: a safety margin of about threefold. [[K1 s. 40]]',
    };
    const AL = [[0, -14], [-34, -4], [34, -4], [-18, 22], [18, 22], [-50, 24], [50, 24], [0, 46]];
    const cx = 120, cy = 70;
    const panA = `<svg class="f10-svg" viewBox="0 0 240 200" role="img" aria-label="Alveoli like a bunch of grapes at the tip of a bronchiole, with a capillary network around them: about 300 million alveoli, 70 square metres of surface">
      <line x1="${cx}" y1="8" x2="${cx}" y2="${cy - 26}" class="f10-br-bron"/>
      ${AL.map(([dx, dy]) => `<line x1="${cx}" y1="${cy - 26}" x2="${cx + dx}" y2="${cy + dy}" class="f10-br-dal"/>`).join('')}
      ${AL.map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="21.5" class="f10-br-kap"/>`).join('')}
      ${AL.map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="18" class="f10-br-alv"/>`).join('')}
      <text x="120" y="164" text-anchor="middle" class="f10-br-buyuk">≈ 300 million alveoli</text>
      <text x="120" y="186" text-anchor="middle" class="f10-br-t">≈ 70 m² gas exchange surface</text>
    </svg>`;
    const O2N = [[24, 34], [40, 52], [128, 30], [146, 50], [166, 36], [118, 62], [180, 60], [26, 70], [150, 70]];
    const panB = `<svg class="f10-svg" viewBox="0 0 240 200" role="img" aria-label="Section of the alveolar wall: alveolar air at the top, a 200-nanometre barrier in the middle, a capillary with a red cell below; O2 passes from air to blood, CO2 from blood to air">
      <defs>
        <marker id="f10-br-uo2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--crit)"/></marker>
        <marker id="f10-br-uco2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--c-basic)"/></marker>
        <marker id="f10-br-uol" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--ink)"/></marker>
      </defs>
      <text x="232" y="18" text-anchor="end" class="f10-br-k">Alveolar air</text>
      ${O2N.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" class="f10-br-o2n"/>`).join('')}
      <rect x="0" y="100" width="240" height="84" class="f10-br-lum"/>
      <rect x="-1" y="90" width="242" height="10" class="f10-br-band"/>
      <rect x="40" y="126" width="74" height="32" rx="15" class="f10-br-rbc"/>
      <text x="77" y="146" text-anchor="middle" class="f10-br-rbct">red cell</text>
      <text x="232" y="178" text-anchor="end" class="f10-br-k">Capillary blood</text>
      <line x1="64" y1="30" x2="64" y2="122" class="f10-br-ok2" marker-end="url(#f10-br-uo2)"/>
      <text x="56" y="44" text-anchor="end" class="f10-br-gaz" style="fill:var(--crit)">O₂</text>
      <line x1="92" y1="122" x2="92" y2="30" class="f10-br-okc" marker-end="url(#f10-br-uco2)"/>
      <text x="100" y="44" class="f10-br-gaz" style="fill:var(--c-basic)">CO₂</text>
      <line x1="212" y1="62" x2="212" y2="88" class="f10-br-olc" marker-end="url(#f10-br-uol)"/>
      <line x1="212" y1="128" x2="212" y2="102" class="f10-br-olc" marker-end="url(#f10-br-uol)"/>
      <text x="204" y="82" text-anchor="end" class="f10-br-t"><tspan font-weight="700">200 nm</tspan></text>
      <text x="204" y="118" text-anchor="end" class="f10-br-tk">at the thinnest points</text>
    </svg>`;
    const X0 = 20, X1 = 280, sx = (t) => X0 + (X1 - X0) * t / 0.75;
    const panC = `<svg class="f10-svg" viewBox="0 0 300 200" role="img" aria-label="Time bar: the red cell passes through the capillary in 0.75 seconds, O2 equilibrium is reached in 0.25 seconds; the remaining time is reserve, a safety margin of about threefold">
      <text x="150" y="14" text-anchor="middle" class="f10-br-tk">Time the red cell stays in the capillary (rest)</text>
      <text x="${X0 - 8}" y="34" class="f10-br-tk">start of capillary</text>
      <text x="${X1 + 8}" y="34" text-anchor="end" class="f10-br-tk">end of capillary</text>
      <line x1="${X0}" y1="47" x2="${X1}" y2="47" class="f10-br-iz"/>
      <ellipse cx="${X0}" cy="47" rx="9" ry="5" class="f10-br-rbcs"/>
      <ellipse cx="${X1}" cy="47" rx="9" ry="5" class="f10-br-rbcs"/>
      <ellipse class="f10-br-git" cx="${X1}" cy="47" rx="9" ry="5.5"/>
      <rect x="${X0}" y="58" width="${sx(0.25) - X0}" height="36" class="f10-br-z1"/>
      <rect x="${sx(0.25)}" y="58" width="${X1 - sx(0.25)}" height="36" class="f10-br-z2"/>
      <rect x="${X0}" y="58" width="${X1 - X0}" height="36" class="f10-br-zc"/>
      <text x="${(X0 + sx(0.25)) / 2}" y="73" text-anchor="middle" class="f10-br-zt">O₂ equilibrium</text>
      <text x="${(X0 + sx(0.25)) / 2}" y="87" text-anchor="middle" class="f10-br-zt">is reached</text>
      <text x="${(sx(0.25) + X1) / 2}" y="81" text-anchor="middle" class="f10-br-zt">reserve time</text>
      
      ${[0, 0.25, 0.5, 0.75].map((t) => `<line x1="${sx(t)}" y1="94" x2="${sx(t)}" y2="100" class="f10-br-tik"/><text x="${sx(t)}" y="112" text-anchor="middle" class="f10-br-tk">${t ? fmt(t, t === 0.5 ? 1 : 2) : '0'}${t === 0.75 ? ' s' : ''}</text>`).join('')}
      <rect x="${X0}" y="122" width="${X1 - X0}" height="28" rx="8" class="f10-br-vur"/>
      <text x="150" y="141" text-anchor="middle" class="f10-br-vt">0.75 / 0.25 ≈ 3-fold safety margin</text>
      <text x="150" y="172" text-anchor="middle" class="f10-br-not">Impaired diffusion rarely causes hypoxaemia;</text>
      <text x="150" y="188" text-anchor="middle" class="f10-br-not">V̇/Q̇ mismatch is far more common.</text>
    </svg>`;
    el.innerHTML = `<div class="f10-br">
      <div class="f10-br-p" data-p="a" tabindex="0" role="button" aria-label="Panel A: surface"><div class="f10-br-bas"><b>A</b> Surface</div>${panA}</div>
      <div class="f10-br-p" data-p="b" tabindex="0" role="button" aria-label="Panel B: thickness"><div class="f10-br-bas"><b>B</b> Thickness</div>${panB}</div>
      <div class="f10-br-p" data-p="c" tabindex="0" role="button" aria-label="Panel C: time"><div class="f10-br-bas"><b>C</b> Time</div>${panC}</div>
    </div>`;
    let secili = null;
    const sec = (k) => {
      secili = k;
      el.querySelectorAll('.f10-br-p').forEach((p) => { p.classList.toggle('on', p.dataset.p === k); p.setAttribute('aria-pressed', String(p.dataset.p === k)); });
      if (cap) cap.innerHTML = k ? REF(CAP[k]) : capVars;
    };
    const ac = new AbortController(), o = { signal: ac.signal };
    el.querySelectorAll('.f10-br-p').forEach((p) => {
      p.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') sec(p.dataset.p); }, o);
      p.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') sec(null); }, o);
      p.addEventListener('click', () => sec(secili === p.dataset.p && !p.matches(':hover') ? null : p.dataset.p), o);
      p.addEventListener('focus', () => sec(p.dataset.p), o);
      p.addEventListener('blur', () => sec(null), o);
    });
    /* C panelinde eritrosit 0 → 0,75 s ilerler; 0,25 s'de O₂ ile dolar (rengi tam kırmızı olur) */
    const git = el.querySelector('.f10-br-git');
    const ciz = (t) => {
      git.setAttribute('cx', sx(t).toFixed(1));
      git.style.fill = t >= 0.25 ? 'var(--crit)' : 'var(--muted)';
    };
    ciz(0.75);
    let t = 0, bek = 0;
    const dur = ticker(el, (dt) => {
      if (RM) return;
      if (bek > 0) { bek -= dt; if (bek <= 0) t = 0; return; }
      t += dt * 0.25; /* 4 kat yavaş: 0,75 s → 3 s */
      if (t >= 0.75) { t = 0.75; bek = 1.2; }
      ciz(t);
    });
    return () => { ac.abort(); dur(); };
  };

  /* ---------- 7 · f10_rezeksiyon: iki ölçüm → hesap → karşılaştırma → risk (#d10-rezeksiyon) ---------- */
  VIZ.f10_rezeksiyon = (el) => {
    const host = el.closest('.viz'), cap = host ? host.querySelector('.viz-cap') : null, capVars = cap ? cap.innerHTML : '';
    const CAP = {
      fev: '<b>FEV₁</b> reflects the mechanical function of the lung and chest wall. [[K1 s. 43]]',
      dlco: '<b>DLCO</b> is a rough measure of alveolar-capillary function; the two are assessed together. [[K1 s. 43]]',
      hesap: '<b>Calculation.</b> Postoperative lung function is estimated by a calculation based on the preoperatively measured FEV₁ and DLCO and compared with predicted values. [[K1 s. 43]]',
      risk: '<b>Classification.</b> The patient is regarded as low or high risk for death and postoperative pulmonary complications. [[K1 s. 43]]',
      mort: '<b>Why does it matter?</b> Mortality is up to 8% in pneumonectomy and about 2% in lobectomy. [[K1 s. 43]]',
    };
    const mq = window.matchMedia('(max-width: 820px)');
    const T = (x, y, lines, cls, anchor = 'start', lh = 14) => `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}">${lines.map((l, i) => `<tspan x="${x}" dy="${i ? lh : 0}">${l}</tspan>`).join('')}</text>`;
    const kutu = (k, x, y, w, h, tur) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" class="f10-rz-b f10-rz-${tur}" data-k="${k}"/>`;
    const ok = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="f10-rz-ok" marker-end="url(#f10-rz-uc)"/>`;
    const ikonF = (x, y) => `<g class="f10-rz-ik" transform="translate(${x} ${y})"><path d="M14 0v26M14 4c-6 0-11 2-12 7M14 4c6 0 11 2 12 7M14 11c-6 0-11 2-12 7M14 11c6 0 11 2 12 7M14 18c-5 0-9 2-10 6M14 18c5 0 9 2 10 6"/></g>`;
    const ikonD = (x, y) => `<g transform="translate(${x} ${y})"><circle cx="13" cy="11" r="9" class="f10-rz-ika"/><path d="M0 24q6.5 -5 13 0t13 0" class="f10-rz-ikk"/></g>`;
    const defs = `<defs><marker id="f10-rz-uc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--muted)"/></marker></defs>`;
    const seritYap = (x0, y0, lw, sc, satir) => {
      const r1 = satir ? [x0, y0, x0 + lw, y0 - 9] : null;
      const yap = (ad, v, y, renk, et) => `
        ${satir ? `<text x="${x0}" y="${y + 11}" class="f10-rz-st">${ad}</text>` : `<text x="${x0}" y="${y}" class="f10-rz-st">${ad}</text>`}
        <rect x="${x0 + lw}" y="${satir ? y : y + 6}" width="${10 * sc}" height="14" rx="3" class="f10-rz-bos"/>
        <rect x="${x0 + lw}" y="${satir ? y : y + 6}" width="${v * sc}" height="14" rx="3" style="fill:${renk}"/>
        <text x="${x0 + lw + v * sc + 6}" y="${(satir ? y : y + 6) + 11.5}" class="f10-rz-sv">${et}</text>`;
      return { yap, r1 };
    };
    let ac = null;
    const ciz = () => {
      if (ac) ac.abort();
      ac = new AbortController();
      const dar = mq.matches;
      let svg;
      if (!dar) {
        const s = seritYap(10, 0, 200, 38, true);
        svg = `<svg class="f10-svg f10-rz-svg" viewBox="0 0 760 302" role="img" aria-label="Flow chart: preoperative FEV1 and DLCO, calculation of the postoperative value, comparison with the predicted value, low or high risk; below, the mortality of pneumonectomy and lobectomy">${defs}
          <text x="10" y="17" class="f10-rz-ust">Preoperative measurement (routine pulmonary function test)</text>
          <g class="f10-rz-g" data-k="fev" tabindex="0" role="button" aria-label="FEV1">${kutu('fev', 8, 28, 250, 102, 'fev')}${ikonF(18, 40)}
            ${T(56, 52, ['FEV₁'], 'f10-rz-bt')}${T(56, 70, ['forced expiratory volume in the first second'], 'f10-rz-tk')}${T(56, 94, ['Lung and chest wall', '<tspan font-weight="750">mechanical</tspan> function'], 'f10-rz-t')}</g>
          <g class="f10-rz-g" data-k="dlco" tabindex="0" role="button" aria-label="DLCO">${kutu('dlco', 8, 142, 250, 78, 'dlco')}${ikonD(18, 154)}
            ${T(56, 166, ['DLCO'], 'f10-rz-bt')}${T(56, 186, ['Alveolar-capillary function:', 'a <tspan font-weight="750">rough</tspan> measure'], 'f10-rz-t')}</g>
          ${ok(258, 79, 288, 108)}${ok(258, 181, 288, 136)}
          <g class="f10-rz-g" data-k="hesap" tabindex="0" role="button" aria-label="Calculation and comparison">${kutu('hesap', 290, 76, 166, 92, 'ort')}
            ${T(373, 100, ['Postoperative value', 'is calculated'], 'f10-rz-bt2', 'middle', 16)}${T(373, 138, ['from the measured preoperative', 'FEV₁ and DLCO'], 'f10-rz-tk', 'middle')}
            ${ok(456, 122, 482, 122)}
            ${kutu('hesap', 484, 80, 128, 84, 'ort')}${T(548, 101, ['Expected', '(predicted)', 'vs calculated', 'values'], 'f10-rz-t', 'middle', 15)}</g>
          ${ok(612, 112, 638, 72)}${ok(612, 132, 638, 172)}
          <g class="f10-rz-g" data-k="risk" tabindex="0" role="button" aria-label="Risk classification">${kutu('risk', 640, 40, 112, 56, 'dus')}${T(696, 73, ['Low risk'], 'f10-rz-bt2', 'middle')}
            ${kutu('risk', 640, 146, 112, 56, 'yuk')}${T(696, 179, ['High risk'], 'f10-rz-bt2', 'middle')}
            ${T(696, 222, ['death and', 'postoperative pulmonary', 'complications'], 'f10-rz-tk', 'middle')}</g>
          <g class="f10-rz-g" data-k="mort" tabindex="0" role="button" aria-label="Mortality"><rect x="2" y="244" width="600" height="56" rx="8" class="f10-rz-sb" data-k="mort"/>
            ${s.yap('Pneumonectomy mortality', 8, 252, 'var(--crit)', 'up to 8%')}${s.yap('Lobectomy mortality', 2, 278, 'var(--warn)', '≈ %2')}</g>
        </svg>`;
      } else {
        const s = seritYap(12, 0, 0, 27, false);
        svg = `<svg class="f10-svg f10-rz-svg dar" viewBox="0 0 360 560" role="img" aria-label="Vertical flow chart: preoperative FEV1 and DLCO, calculation of the postoperative value, comparison with the predicted value, low or high risk; below, the mortality of pneumonectomy and lobectomy">${defs}
          <text x="180" y="16" text-anchor="middle" class="f10-rz-ust">Preoperative measurement (routine pulmonary function test)</text>
          <g class="f10-rz-g" data-k="fev" tabindex="0" role="button" aria-label="FEV1">${kutu('fev', 6, 26, 170, 150, 'fev')}${ikonF(138, 34)}
            ${T(16, 50, ['FEV₁'], 'f10-rz-bt')}${T(16, 72, ['forced expiratory', 'volume in the first second', 'hacim'], 'f10-rz-tk')}${T(16, 126, ['Lung and chest', 'wall <tspan font-weight="750">mechanical</tspan>', 'function'], 'f10-rz-t', 'start', 15)}</g>
          <g class="f10-rz-g" data-k="dlco" tabindex="0" role="button" aria-label="DLCO">${kutu('dlco', 184, 26, 170, 150, 'dlco')}${ikonD(316, 34)}
            ${T(194, 50, ['DLCO'], 'f10-rz-bt')}${T(194, 126, ['alveol-kapiller', 'function: a <tspan font-weight="750">rough</tspan>', 'measure'], 'f10-rz-t', 'start', 15)}</g>
          ${ok(91, 176, 150, 200)}${ok(269, 176, 210, 200)}
          <g class="f10-rz-g" data-k="hesap" tabindex="0" role="button" aria-label="Calculation and comparison">${kutu('hesap', 40, 202, 280, 56, 'ort')}
            ${T(180, 225, ['Postoperative value is calculated'], 'f10-rz-bt2', 'middle')}${T(180, 245, ['from measured preoperative FEV₁ and DLCO'], 'f10-rz-tk', 'middle')}
            ${ok(180, 258, 180, 278)}
            ${kutu('hesap', 40, 280, 280, 52, 'ort')}${T(180, 301, ['Compare with predicted', 'values'], 'f10-rz-t', 'middle', 16)}</g>
          ${ok(160, 332, 100, 356)}${ok(200, 332, 260, 356)}
          <g class="f10-rz-g" data-k="risk" tabindex="0" role="button" aria-label="Risk classification">${kutu('risk', 6, 358, 170, 44, 'dus')}${T(91, 385, ['Low risk'], 'f10-rz-bt2', 'middle')}
            ${kutu('risk', 184, 358, 170, 44, 'yuk')}${T(269, 385, ['High risk'], 'f10-rz-bt2', 'middle')}
            ${T(180, 422, ['death and postoperative pulmonary complications'], 'f10-rz-tk', 'middle')}</g>
          <g class="f10-rz-g" data-k="mort" tabindex="0" role="button" aria-label="Mortality"><rect x="2" y="436" width="356" height="120" rx="8" class="f10-rz-sb" data-k="mort"/>
            ${s.yap('Pneumonectomy mortality', 8, 458, 'var(--crit)', 'up to 8%')}${s.yap('Lobectomy mortality', 2, 506, 'var(--warn)', '≈ %2')}</g>
        </svg>`;
      }
      el.innerHTML = `<div class="f10-rz">${svg}</div>`;
      let secili = null;
      const sec = (k) => {
        secili = k;
        el.querySelectorAll('.f10-rz-g').forEach((g) => { g.classList.toggle('on', g.dataset.k === k); g.setAttribute('aria-pressed', String(g.dataset.k === k)); });
        if (cap) cap.innerHTML = k ? REF(CAP[k]) : capVars;
      };
      const o = { signal: ac.signal };
      el.querySelectorAll('.f10-rz-g').forEach((g) => {
        g.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') sec(g.dataset.k); }, o);
        g.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') sec(null); }, o);
        g.addEventListener('click', (e) => { if (e.pointerType !== 'mouse') sec(secili === g.dataset.k ? null : g.dataset.k); }, o);
        g.addEventListener('focus', () => sec(g.dataset.k), o);
        g.addEventListener('blur', () => sec(null), o);
        g.addEventListener('keydown', (e) => { if (e.key === 'Escape') { sec(null); g.blur(); } }, o);
      });
      if (cap) cap.innerHTML = capVars;
    };
    ciz();
    const deg = () => ciz();
    mq.addEventListener('change', deg);
    return () => { mq.removeEventListener('change', deg); if (ac) ac.abort(); };
  };
})();
