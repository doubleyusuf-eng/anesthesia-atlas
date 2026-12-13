/* Fizyoloji Bölüm 10 · Alveoler difüzyon · bileşenler (K1 s. 40–43).
   Modeller şematiktir; sayılar kitaptaki değerlere oturtulmuştur ve bileşen altlarında öyle belirtilir. */
(function () {
  'use strict';
  const { ticker, REF, RM } = window.VIZ_YARDIM;
  const VIZ = window.VIZ;
  const lerp = (a, b, f) => a + (b - a) * f;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fmt = (v, d = 1) => v.toFixed(d).replace('.', ',').replace('-', '−');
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
    el.innerHTML = `<div class="viz-head"><h3>Velocidad de difusión: cinco factores</h3>${segHtml('Gas que difunde', 'g', [['o2', 'O₂'], ['co2', 'CO₂']], 'o2')}</div>
      <div class="f10-fk">
        <svg class="f10-svg" viewBox="0 0 360 230" role="img" aria-label="Paso de moléculas a través de la barrera entre el gas alveolar y la sangre capilar; varía con la superficie, el grosor y el gradiente">
          <rect class="f10-fk-alv" x="0" y="0" width="360" height="116" rx="12"/><rect class="f10-fk-dok" x="0" y="116" width="360" height="114" rx="12"/>
          <rect class="f10-fk-kan" y="0" height="0" rx="10"/>
          <rect class="f10-fk-bar-off" x="8" width="344" rx="4"/>
          <rect class="f10-fk-bar" rx="4"/>
          <g class="f10-fk-mol"></g><g class="f10-fk-gec"></g>
          <text class="f10-fk-bl" x="12" y="20">Gas alveolar</text>
          <text class="f10-fk-bl f10-fk-bl-k" x="12" y="220">Sangre capilar</text>
          <text class="f10-fk-yon" x="348" y="20" text-anchor="end"></text>
          <text class="f10-fk-alt" x="348" y="221" text-anchor="end"></text>
        </svg>
        <div class="f10-fk-ctl">
          <label class="f10-rng"><span>Superficie <b data-o="A"></b></span><input type="range" min="10" max="100" step="1" value="70" data-r="A" aria-label="Superficie"></label>
          <label class="f10-rng"><span>Grosor de la barrera <b data-o="T"></b></span><input type="range" min="1" max="5" step="0.1" value="1" data-r="T" aria-label="Grosor de la barrera"></label>
          <label class="f10-rng"><span>Gradiente de presión parcial <b data-o="G"></b></span><input type="range" min="0" max="30" step="0.1" value="8" data-r="G" aria-label="Gradiente de presión parcial"></label>
          <dl class="f10-oku f10-sabit"><div><dt>Solubilidad (relativa)</dt><dd data-o="S"></dd></div><div><dt>Peso molecular</dt><dd data-o="MW"></dd></div></dl>
          <div class="f10-sonuc"><span>Velocidad de difusión relativa</span><b data-o="R"></b>
            <span class="f10-log" aria-hidden="true"><i class="f10-log-fl"></i><i class="f10-log-n"></i></span>
            <span class="f10-log-tk" aria-hidden="true"><em style="left:0">0,1×</em><em style="left:33.33%">1×</em><em style="left:66.67%">10×</em><em style="left:100%">100×</em></span>
          </div>
        </div>
      </div>
      <p class="f10-dkn" data-o="denk"></p>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Modelo esquemático. La velocidad se expresa respecto a la del O₂ en condiciones de superficie de 70 m², grosor ×1 y gradiente de 8 kPa (entre una PO₂ alveolar de 13,3 y una PO₂ venosa mixta de 5,3 kPa); la barra es logarítmica. Para el CO₂ se tomó una solubilidad relativa de 23,45: dividida por √(44/32) ≈ 1,17 da, para el mismo gradiente, el factor de 20 indicado en el libro. [[K1 s. 30, 32, 40]]')}</p>`;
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
      $('.f10-fk-alt').textContent = `superficie ${A} m² · grosor ×${fmt(T)}`;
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
      o('MW').textContent = `${g.mw} Da · razón √PM ${fmt(Math.sqrt(g.mw / 32), 2)}`;
      o('R').textContent = R < 0.005 ? '0' : '×' + fmt(R, R < 10 ? 2 : 1);
      const pos = R <= 0 ? 0 : clamp((Math.log10(R) + 1) / 3, 0, 1);
      $('.f10-log-fl').style.width = (pos * 100).toFixed(1) + '%';
      $('.f10-log-n').style.left = '33.33%';
      const vur = (k, s) => `<span class="${son === k ? 'on' : ''}">${s}</span>`;
      o('denk').innerHTML = `velocidad ∝ ${vur('A', `área ${fmt(A / 70, 2)}`)} × ${vur('G', `gradiente ${fmt(G / 8, 2)}`)} × ${vur('gaz', `solubilidad ${gaz === 'o2' ? '1' : '23,45'}`)} ÷ (${vur('T', `grosor ${fmt(T)}`)} × ${vur('gaz', `√PM ${fmt(Math.sqrt(g.mw / 32), 2)}`)}) = <b>${R < 0.005 ? '0' : fmt(R, 2)}</b>`;
      $('.f10-fk-yon').textContent = gaz === 'o2' ? 'O₂: alvéolo → sangre' : 'CO₂: sangre → alvéolo';
      const C = {
        bas: '<b>Modelo.</b> Con los deslizadores, vea el efecto de la barrera y del gradiente; con los botones superiores, el del gas. La velocidad se expresa respecto a la del O₂ en condiciones normales (×1). [[K1 s. 40]]',
        A: '<b>Superficie.</b> La velocidad es directamente proporcional a la superficie. Los aproximadamente 300 millones de alvéolos del pulmón aportan unos 70 m²; el enfisema, la embolia pulmonar y la resección pulmonar reducen esta superficie. [[K1 s. 40, 43]]',
        T: '<b>Grosor.</b> La velocidad es inversamente proporcional al grosor de la barrera. La barrera es de solo 200 nm en algunas zonas; la fibrosis pulmonar y el edema pulmonar la engrosan. [[K1 s. 40, 42]]',
        G: '<b>Gradiente de presión parcial (ley de Fick).</b> La velocidad es directamente proporcional al gradiente. Es el factor que se puede modificar en una situación clínica concreta: para el O₂, se aumenta la FiO₂. [[K1 s. 40]]',
        gaz: gaz === 'co2'
          ? '<b>CO₂.</b> Su peso molecular es mayor (44 frente a 32 Da) y, según la ley de Graham, lo enlentece algo; pero, como su coeficiente de solubilidad es mucho más alto, con el mismo gradiente difunde unas 20 veces más rápido que el O₂. El sentido también es el contrario: el CO₂ pasa de la sangre al alvéolo. [[K1 s. 40]]'
          : '<b>O₂.</b> Pasa del alvéolo a la sangre. Su solubilidad y su peso molecular son propios del gas; no se pueden modificar en la clínica. [[K1 s. 40]]',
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
      vol: { ad: 'Volátil', f: ust(0.03), denge: 0.138, kesik: true },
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
    el.innerHTML = `<div class="viz-head"><h3>Paso del hematíe por el capilar</h3>${segHtml('Gas', 'g', SIRA.map((k) => [k, GZ[k].ad]), 'o2')}</div>
      <div class="f10-ik">
        <div>
          <svg class="f10-svg" viewBox="0 0 360 300" role="img" aria-label="Presión parcial a lo largo del capilar: el N₂O se equilibra rápidamente, el O₂ en 0,25 segundos y el CO nunca">
            <rect class="f10-ik-alv" x="${X0}" y="6" width="${X1 - X0}" height="30" rx="8"/>
            <text class="f10-lb" x="${X0 + 8}" y="25">Alvéolo</text>
            <line class="f10-ik-zar" x1="${X0}" x2="${X1}" y1="39" y2="39"/>
            <rect class="f10-ik-kap" x="${X0}" y="42" width="${X1 - X0}" height="26" rx="13"/>
            <g class="f10-ik-ok"></g>
            <circle class="f10-ik-hale" r="14" cy="55"/>
            <ellipse class="f10-ik-rbc" rx="11" ry="7" cy="55"/>
            <text class="f10-tk" x="${X0}" y="84">inicio del capilar</text>
            <text class="f10-tk f10-ik-son" y="84" text-anchor="end">final del capilar</text>
            <rect class="f10-ik-cik" y="${YT}" height="${YB - YT}"/>
            ${[0, 0.5, 1].map((f) => `<line class="f10-grid" x1="${X0}" x2="${X1}" y1="${Y(f)}" y2="${Y(f)}"/><text class="f10-tk" x="${X0 - 6}" y="${Y(f) + 4}" text-anchor="end">${f * 100}</text>`).join('')}
            ${[0, 0.25, 0.5, 0.75].map((s) => `<line class="f10-grid" x1="${X(s)}" x2="${X(s)}" y1="${YT}" y2="${YB}"/><text class="f10-tk" x="${X(s)}" y="${YB + 16}" text-anchor="middle">${fmt(s, s ? 2 : 0)}</text>`).join('')}
            <text class="f10-tk" text-anchor="middle" transform="translate(11 ${(YT + YB) / 2}) rotate(-90)">% del valor alveolar</text>
            <text class="f10-tk" x="${X1}" y="${YB + 32}" text-anchor="end">tiempo del hematíe en el capilar (s)</text>
            ${SIRA.map((k) => `<path class="f10-ik-sol${GZ[k].kesik ? ' kesik' : ''}" data-k="${k}" d="${tam(k)}" style="stroke:${RENK[k]}"/>`).join('')}
            <path class="f10-ik-iz" d=""/>
            <line class="f10-ik-sonc" y1="${YT - 4}" y2="${YB}"/>
            <circle class="f10-ik-nk" r="5"/>
          </svg>
          <div class="f10-lej">${SIRA.map((k) => `<span class="f10-lej-${k}${GZ[k].kesik ? ' kesik' : ''}" style="--k:${RENK[k]}"><i></i>${GZ[k].ad}</span>`).join('')}</div>
          <div class="btn-row f10-ik-btn">${segHtml('Flujo sanguíneo', 'q', [['1', 'Flujo normal'], ['2', 'Flujo ×2']], '1')}<button type="button" class="btn ghost" data-a="oynat">Pausar</button></div>
        </div>
        <dl class="f10-oku f10-ik-oku">
          <div><dt>Equilibrio</dt><dd data-o="d"></dd></div>
          <div><dt>Al final del capilar</dt><dd data-o="s"></dd></div>
          <div><dt>Limita la transferencia</dt><dd data-o="l"></dd></div>
          <div><dt>Transferido por minuto al duplicar el flujo sanguíneo</dt><dd data-o="x"></dd></div>
        </dl>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Modelo esquemático, cámara lenta (×5). Las presiones parciales se expresan como porcentaje del valor alveolar. La curva del O₂ se calcula con los valores del libro (venosa mixta 5,3 y alveolar 13,3 kPa; Hb 15 g/dL; P50 3,5 kPa); las curvas del N₂O, de los volátiles y del CO son curvas exponenciales ajustadas al comportamiento descrito en el libro; para el N₂O y los volátiles se tomó una presión parcial venosa de cero (primer paso). La comparación con flujo ×2 es un resultado del modelo. [[K1 s. 30, 32, 41]]')}</p>`;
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
      o('d').textContent = G.denge === null ? 'no se alcanza' : `${fmt(G.denge, G.denge < 0.1 ? 3 : 2)} s${gaz === 'vol' ? ' (esquemático)' : ''}`;
      const fs = G.f(tr);
      o('s').textContent = `${Math.round(fs * 100)}%` + (fs > 0.99 ? ' · igual a la alveolar' : ' · sigue la gran diferencia');
      o('l').textContent = G.denge === null ? 'difusión' : 'perfusión';
      o('x').textContent = '×' + fmt(oran(gaz), 1);
      sonc.setAttribute('x1', X(tr)); sonc.setAttribute('x2', X(tr));
      cik.setAttribute('x', X(tr)); cik.setAttribute('width', Math.max(0, X1 - X(tr)));
      $('.f10-ik-son').setAttribute('x', X1);
      const C = {
        o2: '<b>O₂.</b> El O₂ que pasa al plasma eleva la PO₂ y el gradiente disminuye; a los 0,25 s aproximadamente la PO₂ alveolar y la capilar se igualan y cesa la difusión neta. El resto del capilar es una reserva: la transferencia está limitada por la perfusión. [[K1 s. 41]]',
        n2o: '<b>N₂O.</b> No se une a la Hb y se transporta en el plasma solo disuelto; su presión parcial plasmática alcanza el valor alveolar en 0,075 s. Con más sangre pasaría más N₂O: limitado por la perfusión. [[K1 s. 41]]',
        vol: '<b>Anestésicos volátiles.</b> Como el N₂O, no se unen a la Hb y están limitados por la perfusión; alcanzan el equilibrio algo más tarde que el N₂O. [[K1 s. 41]]',
        co: '<b>CO.</b> Se une a la Hb con una afinidad 250 veces mayor que la del O₂; en el plasma casi no queda CO disuelto. Incluso al final del capilar persiste una gran diferencia de presión parcial: lo que limita la transferencia es la velocidad de difusión, no la cantidad de sangre que llega. [[K1 s. 41]]',
      };
      let c = C[gaz];
      if (akim === 2) c += gaz === 'co'
        ? ' <b>Flujo ×2:</b> cada hematíe atraviesa el capilar en 0,375 s y capta aproximadamente la mitad de CO; el CO total transferido por minuto no cambia.'
        : ' <b>Flujo ×2:</b> el hematíe atraviesa el capilar en 0,375 s y el equilibrio se alcanza igualmente; se transporta el doble de gas por minuto.';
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
      if (e.target.closest('[data-a="oynat"]')) { run = !run; oyn.textContent = run ? 'Pausar' : 'Reproducir'; }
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
    const BAR = { n: [1, 'Normal'], h: [1 / 2.8, 'Engrosamiento leve'], b: [1 / 4.5, 'Engrosamiento marcado'] };
    const TR = { '0.75': 'Reposo · 0,75 s', '0.5': 'Ejercicio · 0,5 s', '0.25': 'Ejercicio extremo · 0,25 s' };
    const ORT = { deniz: [101.3, 5.3, 'Nivel del mar'], irtifa: [76, 4.5, 'Gran altitud'] };
    let b = 'n', tr = 0.75, ort = 'deniz', fio = 0.21, t = 0, run = !RM, last = '', P = null, PA = 13.3;
    const X0 = 40, X1 = 342, YT = 14, YB = 214, YMAX = 24;
    const X = (s) => X0 + (s / 0.75) * (X1 - X0), Y = (p) => YB - (clamp(p, 0, YMAX) / YMAX) * (YB - YT);
    const REFP = o2Egri(PAO2(0.21, 101.3), 5.3, 1);
    const egriYol = (A) => yol(Array.from({ length: 151 }, (_, i) => { const s = (i / 150) * 0.75; return [X(s), Y(degerAt(A, s))]; }));
    el.innerHTML = `<div class="viz-head"><h3>PO₂ al final del capilar: ¿cuándo se agota el margen de seguridad?</h3><button type="button" class="btn ghost" data-a="oynat">Reiniciar</button></div>
      <div class="f10-sn">
        <div class="f10-sn-ctl">
          <div class="f10-sat"><span>Barrera</span>${segHtml('Barrera', 'b', Object.entries(BAR).map(([k, v]) => [k, v[1]]), 'n')}</div>
          <div class="f10-sat"><span>Tiempo de tránsito</span>${segHtml('Tiempo de tránsito del hematíe', 't', Object.entries(TR), '0.75')}</div>
          <div class="f10-sat"><span>Entorno</span>${segHtml('Entorno', 'ortam', Object.entries(ORT).map(([k, v]) => [k, v[2]]), 'deniz')}</div>
          <div class="f10-sat"><span>FiO₂</span>${segHtml('FiO₂', 'f', [['0.21', '0,21'], ['0.3', '0,30']], '0.21')}</div>
          <dl class="f10-oku">
            <div><dt>PO₂ alveolar</dt><dd data-o="pa"></dd></div>
            <div><dt>PO₂ al final del capilar</dt><dd data-o="pe"></dd></div>
            <div><dt>Equilibrio</dt><dd data-o="d"></dd></div>
            <div><dt>Margen de seguridad</dt><dd data-o="g"></dd></div>
          </dl>
          <p class="f10-sn-tag"><span class="tag" data-o="tag"></span></p>
        </div>
        <svg class="f10-svg f10-sn-svg" viewBox="0 0 360 250" role="img" aria-label="Aumento de la PO₂ del capilar pulmonar con el tiempo; el valor al final del capilar varía según las condiciones elegidas">
          ${[0, 4, 8, 12, 16, 20, 24].map((p) => `<line class="f10-grid" x1="${X0}" x2="${X1}" y1="${Y(p)}" y2="${Y(p)}"/><text class="f10-tk" x="${X0 - 6}" y="${Y(p) + 4}" text-anchor="end">${p}</text>`).join('')}
          ${[0, 0.25, 0.5, 0.75].map((s) => `<line class="f10-grid" x1="${X(s)}" x2="${X(s)}" y1="${YT}" y2="${YB}"/><text class="f10-tk" x="${X(s)}" y="${YB + 15}" text-anchor="middle">${fmt(s, s ? 2 : 0)}</text>`).join('')}
          <text class="f10-tk" x="${X0 + 4}" y="${YT + 12}">PO₂ (kPa)</text>
          <text class="f10-tk" x="${X1}" y="${YB + 31}" text-anchor="end">tiempo del hematíe en el capilar (s)</text>
          <rect class="f10-ik-cik f10-sn-cik" y="${YT}" height="${YB - YT}"/>
          <path class="f10-sn-ref" d="${egriYol(REFP)}"/>
          <line class="f10-sn-pa" x1="${X0}" x2="${X1}"/>
          <text class="f10-sn-pal" x="${X1 - 2}" text-anchor="end"></text>
          <path class="f10-sn-egri" d=""/>
          <path class="f10-sn-iz" d=""/>
          <line class="f10-ik-sonc f10-sn-sonc" y1="${YT}" y2="${YB}"/>
          <text class="f10-tk f10-sn-sonl" y="${YB - 6}" text-anchor="end">final del capilar</text>
          <circle class="f10-sn-rbc" r="6"/>
          <text class="f10-sn-pel"></text>
        </svg>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Modelo esquemático. Curva gris discontinua: pulmón normal a nivel del mar. El contenido capilar de O₂ aumenta según dC/dt = k·(PAO₂ − PO₂); la PO₂ se calcula a partir del contenido con la curva de Hill (Hb 15 g/dL, P50 3,5 kPa) [[K1 s. 30, 32]]. La k se eligió de modo que, con la barrera normal, el equilibrio se alcance en ≈ 0,25 s [[K1 s. 40]]; con engrosamiento leve y marcado es 2,8 y 4,5 veces menor. La PAO₂ procede de la ecuación del gas alveolar (PH₂O 6,3 kPa, PaCO₂ 5,3 kPa, R 0,8; no se tuvo en cuenta la hiperventilación en altitud); en altitud se supuso una PB de 76 kPa y una PO₂ venosa mixta de 4,5 kPa. 0,75 y 0,25 s son los tiempos de tránsito del libro [[K1 s. 40, 42]]; 0,5 s es un valor intermedio de ejemplo. Equilibrio: diferencia inferior a 0,1 kPa.')}</p>`;
    const $ = (s) => el.querySelector(s), o = (k) => el.querySelector(`[data-o="${k}"]`), cap = $('.viz-cap');
    const egri = $('.f10-sn-egri'), izp = $('.f10-sn-iz'), rbcC = $('.f10-sn-rbc'), sonc = $('.f10-sn-sonc'), sonl = $('.f10-sn-sonl'), cik = $('.f10-sn-cik'), pel = $('.f10-sn-pel');
    const hesap = () => {
      const [PB, PV] = ORT[ort];
      PA = PAO2(fio, PB); P = o2Egri(PA, PV, BAR[b][0]);
      egri.setAttribute('d', egriYol(P));
      $('.f10-sn-pa').setAttribute('y1', Y(PA)); $('.f10-sn-pa').setAttribute('y2', Y(PA));
      const pal = $('.f10-sn-pal'); pal.setAttribute('y', Y(PA) - 6); pal.textContent = `PO₂ alveolar ${fmt(PA)} kPa`;
      sonc.setAttribute('x1', X(tr)); sonc.setAttribute('x2', X(tr)); sonl.setAttribute('x', tr > 0.6 ? X(tr) - 4 : X(tr) + 4); sonl.setAttribute('text-anchor', tr > 0.6 ? 'end' : 'start');
      cik.setAttribute('x', X(tr)); cik.setAttribute('width', X1 - X(tr));
      const pe = degerAt(P, tr), te = dengeZ(P, PA), ok = te !== null && te <= tr + 1e-9, fark = PA - pe;
      o('pa').textContent = `${fmt(PA)} kPa`;
      o('pe').textContent = `${fmt(pe)} kPa · SO₂ ${Math.round(sat(pe) * 100)}%`;
      o('d').textContent = ok ? `${fmt(te, 2)} s'de` : te === null ? 'no se alcanza' : `a los ${fmt(te, 2)} s (tarde)`;
      o('g').textContent = ok ? '×' + fmt(tr / te, 1) : 'ninguno';
      const tag = o('tag');
      tag.className = 'tag ' + (ok ? 'ok' : 'crit');
      tag.textContent = ok ? 'Limitada por la perfusión · equilibrio alcanzado' : `Limitada por la difusión · faltan ${fmt(fark)} kPa`;
      pel.textContent = fmt(pe);
      const parts = [];
      const nor = b === 'n' && ort === 'deniz' && fio === 0.21;
      if (nor) parts.push(tr === 0.75 ? '<b>Pulmón normal, nivel del mar, reposo.</b> El equilibrio se alcanza en unos 0,25 s; como el hematíe atraviesa el capilar en 0,75 s, hay un margen de seguridad de aproximadamente el triple. [[K1 s. 40]]'
        : tr === 0.5 ? '<b>Ejercicio.</b> Al aumentar el gasto cardíaco se acorta el tiempo que el hematíe permanece en el capilar; con una barrera normal, el margen de seguridad sigue siendo suficiente. [[K1 s. 42]]'
          : '<b>Ejercicio extremo.</b> El tiempo de tránsito baja a 0,25 s; con una barrera normal, la PO₂ alveolar y la plasmática apenas logran equilibrarse en ese tiempo. [[K1 s. 42]]');
      else {
        if (b !== 'n') parts.push(`<b>El engrosamiento ${b === 'h' ? 'leve' : 'marcado'} de la barrera</b> (p. ej., fibrosis pulmonar) reduce la velocidad de difusión; la curva sube más despacio. [[K1 s. 42]]`);
        if (tr < 0.75) parts.push(`<b>${tr === 0.25 ? 'El ejercicio extremo' : 'El ejercicio'}</b> acorta el tiempo de tránsito (hasta 0,25 s en el ejercicio extremo); ${b === 'n' ? 'con una barrera normal a nivel del mar, los 0,25 s apenas bastan para alcanzar el equilibrio.' : 'cuando la barrera está alterada, cualquier acortamiento causa hipoxemia.'} [[K1 s. 42]]`);
        if (ort === 'irtifa') {
          let ek = '';
          if (b === 'n' && tr < 0.75) ek = ' En altitud, incluso en un pulmón normal, el ejercicio intenso puede causar limitación de la difusión e hipoxemia.';
          else if (b === 'h' && tr === 0.75) ek = ' Un paciente con enfermedad pulmonar leve que a nivel del mar y en reposo apenas alcanza el equilibrio desarrolla en altitud una alteración de la difusión de O₂.';
          parts.push(`<b>Altitud:</b> una PB baja reduce la PO₂ alveolar y el gradiente; la transferencia de O₂ pasa a estar limitada por la difusión con un umbral más bajo.${ek} [[K1 s. 42]]`);
        }
        if (fio > 0.21) parts.push('<b>Aumentar la FiO₂</b> eleva el gradiente de presión de O₂ y puede compensar el efecto de la barrera engrosada; por eso se administra O₂ portátil para la hipoxemia inducida por el ejercicio en la fibrosis pulmonar. [[K1 s. 43]]');
      }
      parts.push(ok ? `Resultado: el equilibrio se alcanza a los ${fmt(te, 2)} s; la transferencia está limitada por la perfusión.` : `Resultado: cuando el hematíe sale del capilar, la PO₂ capilar está ${fmt(fark)} kPa por debajo del valor alveolar; la transferencia está limitada por la difusión.`);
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
      normal: { ad: 'Normal', k: 1, va: 1, dl: '—', t: '<b>Normal.</b> En 10 s, parte del CO alveolar atraviesa la barrera y se une a la Hb. Como la PCO plasmática se mantiene cercana a cero, el gradiente persiste durante toda la prueba; la captación refleja la barrera, no el flujo sanguíneo. [[K1 s. 41–42]]' },
      fibroz: { ad: 'Fibrosis pulmonar', k: 0.5, va: 1, dl: '↓', duvar: 3, t: '<b>Fibrosis pulmonar y otras enfermedades pulmonares intersticiales (crónicas).</b> La barrera se engrosa: en el mismo tiempo pasa menos CO y la DLCO disminuye. [[K1 s. 42]]' },
      odem: { ad: 'Edema pulmonar', k: 0.65, va: 1, dl: '↓', duvar: 2, sivi: true, t: '<b>Edema pulmonar (agudo).</b> El líquido engrosa la barrera y reduce la superficie disponible para el intercambio gaseoso: la DLCO disminuye. [[K1 s. 42–43]]' },
      amfizem: { ad: 'Enfisema', k: 0.55, va: 1, dl: '↓', kapF: 0.5, t: '<b>Enfisema.</b> La superficie de intercambio gaseoso se reduce: la DLCO disminuye [[K1 s. 43]]. Nota del Atlas: se destruyen las paredes alveolares y los capilares que contienen.' },
      emboli: { ad: 'Embolia pulmonar', k: 0.7, va: 1, dl: '↓', kapF: 0.62, tikali: true, t: '<b>Embolia pulmonar.</b> La superficie de intercambio gaseoso se reduce: la DLCO disminuye [[K1 s. 43]]. Nota del Atlas: los capilares que irriga el vaso obstruido no reciben sangre y no pueden captar CO.' },
      pnomo: { ad: 'Neumonectomía', k: 1, va: 0.5, dl: '↓', kco: 'normal (en el modelo)', t: '<b>Tras una neumonectomía o lobectomía.</b> La superficie de intercambio gaseoso se reduce y la DLCO desciende. El coeficiente de transferencia (KCO), corregido según la pérdida de volumen alveolar, indica la función de los alvéolos restantes [[K1 s. 43]]: en el modelo, como los alvéolos restantes son normales, la proporción de CO captada por cada alvéolo no cambia. Nota del Atlas: en la realidad, el flujo sanguíneo dirigido al pulmón restante aumenta el volumen sanguíneo capilar, por lo que el KCO resulta normal o elevado.' },
      egzersiz: { ad: 'El ejercicio', k: 1.35, va: 1, dl: '↑', genis: true, t: '<b>Ejercicio.</b> Los capilares pulmonares se abren (reclutamiento) y se dilatan: la DLCO aumenta. [[K1 s. 43]]' },
      kanama: { ad: 'Hemorragia pulmonar', k: 1.5, va: 1, dl: '↑', alvRbc: true, t: '<b>Hemorragia pulmonar.</b> La DLCO aumenta [[K1 s. 43]]. Nota del Atlas: la Hb de los hematíes que pasan al interior del alvéolo también capta CO.' },
      astim: { ad: 'Asma', k: 1.1, va: 1, dl: '↑ o normal', t: '<b>Asma.</b> La DLCO puede estar aumentada, pero también puede ser normal. [[K1 s. 43]]' },
      obezite: { ad: 'Obesidad', k: 1.15, va: 1, dl: '↑', t: '<b>Obesidad.</b> La DLCO puede estar aumentada. [[K1 s. 43]]' },
      anemi: { ad: 'Anemia (nota del Atlas)', k: 0.8, va: 1, dl: '↓ (si no se corrige)', rbcN: 3, t: '<b>Anemia (nota del Atlas).</b> Hay menos Hb disponible para fijar el CO y la DLCO medida es baja. Por eso el resultado se corrige según la concentración de Hb. [[K1 s. 42]]' },
    };
    const ADIM = [
      ['Inspiración de capacidad vital', 2.2, '<b>1 · Inspiración.</b> El paciente realiza una única inspiración de capacidad vital de un gas con 0,3% de CO. [[K1 s. 42]]'],
      ['Apnea de 10 s', 6, '<b>2 · Apnea de 10 s.</b> El CO atraviesa la barrera y se une a la Hb; como su afinidad por la Hb es 250 veces la del O₂, la PCO plasmática se mantiene baja. El CO alveolar disminuye progresivamente. [[K1 s. 41–42]]'],
      ['Espiración y medición', 2.2, '<b>3 · Espiración.</b> El paciente espira; se mide la PCO del gas espirado. [[K1 s. 42]]'],
      ['Cálculo', 3, '<b>4 · Cálculo.</b> La diferencia entre la PCO inspirada y la espirada es la cantidad de CO que ha atravesado la barrera y se ha unido a la Hb. El resultado suele corregirse según la concentración de Hb; la altitud, la edad y el sexo también influyen. [[K1 s. 42]]'],
    ];
    const N = 24, AX0 = 118, AX1 = 350, AY0 = 14, AY1 = 128, KY = 150, KH = 24;
    let dur = 'normal', s = 0, ts = 0, run = !RM, last = '';
    el.innerHTML = `<div class="viz-head"><h3>Prueba de DLCO de una sola inspiración</h3><div class="btn-row"><button type="button" class="btn ghost" data-a="geri" aria-label="Paso anterior">‹</button><button type="button" class="btn play" data-a="oynat">Pausar</button><button type="button" class="btn ghost" data-a="ileri" aria-label="Paso siguiente">›</button></div></div>
      <div class="f10-dl">
        <svg class="f10-svg" viewBox="0 0 360 230" role="img" aria-label="El CO que entra en el alvéolo atraviesa la barrera durante la apnea de 10 segundos y se une a los hematíes; se mide el CO restante en el gas espirado">
          <rect class="f10-dl-an" x="6" y="22" width="96" height="92" rx="10"/>
          <text class="f10-lb" x="14" y="42">Analizador</text>
          <text class="f10-dl-ok1 f10-tk" x="14" y="64"></text>
          <text class="f10-dl-ok2 f10-tk" x="14" y="82"></text>
          <text class="f10-dl-ok3 f10-dl-al" x="14" y="104"></text>
          <path class="f10-dl-boru" d="M102 68 H${AX0}"/>
          <rect class="f10-dl-alv" y="${AY0}" height="${AY1 - AY0}" rx="34"/>
          <text class="f10-lb f10-dl-alvl" y="${AY0 + 18}">Alvéolo</text>
          <text class="f10-dl-sure" y="${AY0 + 18}" text-anchor="end"></text>
          <rect class="f10-dl-sivi" y="${AY1 - 14}" height="14"/>
          <line class="f10-dl-zar" y1="${AY1 + 6}" y2="${AY1 + 6}"/>
          <rect class="f10-dl-kap" y="${KY}" rx="12"/>
          <rect class="f10-dl-kapx" y="${KY}" rx="12"/>
          <text class="f10-tk f10-dl-kapl" y="${KY + KH + 34}"></text>
          <g class="f10-dl-rbcs"></g><g class="f10-dl-co"></g>
          <text class="f10-tk" x="${AX0}" y="222">CO en el alvéolo</text>
          <rect class="f10-dl-trk" x="${AX0 + 106}" y="213" width="126" height="10" rx="5"/>
          <rect class="f10-dl-fl" x="${AX0 + 106}" y="213" height="10" rx="5"/>
        </svg>
        <ol class="f10-adim">${ADIM.map((a, i) => `<li><button type="button" data-s="${i}">${a[0]}</button></li>`).join('')}</ol>
      </div>
      <div class="f10-dl-dur">${Object.entries(DUR).map(([k, v]) => `<button type="button" data-d="${k}" aria-pressed="${k === 'normal'}"><b>${v.ad}</b><span>DLCO ${v.dl}</span></button>`).join('')}</div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="f10-dl-det small" aria-live="polite"></p>
      <p class="viz-foot">${REF('Modelo esquemático: el CO alveolar disminuye de forma exponencial durante la apnea; la constante de velocidad se modificó de forma representativa según las situaciones y las flechas indican la dirección descrita en el libro [[K1 s. 42–43]]. En el valor espirado se despreciaron el espacio muerto y la dilución; en la prueba real se descarta el gas del espacio muerto y se mide la muestra alveolar, y la dilución se corrige con un gas trazador (Nota del Atlas).')}</p>`;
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
      kl.textContent = D.tikali ? 'gris: capilares no perfundidos' : kf < 1 ? 'gris: capilar destruido' : D.genis ? 'capilares reclutados y dilatados' : D.rbcN ? 'pocos hematíes (Hb baja)' : 'capilar pulmonar';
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
      $('.f10-dl-sure').textContent = s === 1 ? `apnea ${Math.floor(tut)} s` : s === 0 ? 'inspiración' : 'espiración';
      $('.f10-dl-fl').setAttribute('width', (126 * (s === 0 ? giris : kal)).toFixed(1));
      $('.f10-dl-ok1').textContent = 'inspirado 0,30%';
      $('.f10-dl-ok2').textContent = s >= 2 ? `espirado ${fmt(0.3 * F(10), 2)}%` : 'espirado —';
      $('.f10-dl-ok3').textContent = s === 3 ? `captado ${Math.round((1 - F(10)) * 100)}%` : '';
      el.querySelectorAll('.f10-adim button').forEach((b, i) => { b.classList.toggle('on', i === s); b.classList.toggle('gecti', i < s); });
      let c = ADIM[s][2];
      if (s === 3 && D.va < 1) c += ' En este paciente, como el volumen alveolar es pequeño, el CO total captado y la DLCO disminuyen; el valor corregido según el volumen (KCO) es normal en el modelo.';
      if (c !== last) { cap.innerHTML = REF(c); last = c; }
    };
    const git = (k) => { s = (k + ADIM.length) % ADIM.length; ts = RM ? ADIM[s][1] : 0; ciz(); };
    el.addEventListener('click', (e) => {
      if (e.target.closest('.ref')) return;
      const d = e.target.closest('[data-d]'); if (d) { dur = d.dataset.d; kur(); git(RM ? 3 : 0); run = !RM; oyn.textContent = run ? 'Pausar' : 'Reproducir'; return; }
      const b = e.target.closest('[data-s]'); if (b) { run = false; oyn.textContent = 'Reproducir'; git(+b.dataset.s); return; }
      const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'oynat') { run = !run; oyn.textContent = run ? 'Pausar' : 'Reproducir'; if (run && s === 3 && ts >= ADIM[3][1]) git(0); }
      else { run = false; oyn.textContent = 'Reproducir'; git(s + (a.dataset.a === 'ileri' ? 1 : -1)); }
    });
    kur();
    if (RM) { s = 3; ts = ADIM[3][1]; oyn.textContent = 'Reproducir'; }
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
    el.innerHTML = `<div class="viz-head"><h3>Difusión en el edema pulmonar agudo</h3>
        <div class="btn-row f10-tg"><button type="button" data-x="odem" aria-pressed="true">Edema pulmonar</button><button type="button" data-x="fio" aria-pressed="false">FiO₂ 0,4</button><button type="button" data-x="peep" aria-pressed="false">PEEP</button></div></div>
      <div class="f10-od">
        <svg class="f10-svg" viewBox="0 0 360 186" role="img" aria-label="Cuatro alvéolos y un capilar: en el edema, los alvéolos se llenan de líquido y la pared se engrosa; la PEEP abre los alvéolos y la FiO₂ eleva el gradiente">
          <rect class="f10-od-int" x="14" y="100" width="332" rx="4"/>
          <g class="f10-od-alv">${ALV.map((x) => `<g data-ax="${x}"><circle class="a" cx="${x}"/><circle class="s" cx="${x}"/><g class="o2"></g></g>`).join('')}</g>
          <rect class="f10-od-kap" x="14" width="332" height="22" rx="11"/>
          ${[40, 90, 140, 190, 240, 290, 330].map((x) => `<ellipse class="f10-od-rbc" cx="${x}" rx="10" ry="6"/>`).join('')}
          <g class="f10-od-peep">${ALV.map((x) => `<path d="M${x} 6v14M${x - 4} 15l4 6 4-6"/>`).join('')}</g>
          <text class="f10-tk" x="16" y="178">capilar</text>
          <text class="f10-tk f10-od-intl" x="346" y="178" text-anchor="end"></text>
          <text class="f10-od-pl" x="180" y="16" text-anchor="middle">PEEP</text>
        </svg>
        <div class="f10-od-pan">
          ${[['A', 'Superficie (relativa)'], ['T', 'Grosor de la barrera (relativo)'], ['G', 'Gradiente de O₂, al inicio del capilar'], ['R', 'Velocidad de difusión (Fick, relativa)']].map(([k, l]) => `<div class="f10-od-m"><span>${l}</span><b data-o="${k}"></b><span class="trk"><i data-i="${k}"></i></span></div>`).join('')}
          <div class="f10-od-son"><span>PO₂ al final del capilar (reposo)</span><b data-o="P"></b><span class="tag" data-o="tag"></span></div>
        </div>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Modelo esquemático: se supuso que el edema reduce la superficie a la mitad y multiplica el grosor por 2,5, y que la PEEP los lleva a 0,85 y 1,5; con FiO₂ 0,4, la PAO₂ es de 31,4 kPa (ecuación del gas alveolar). La PO₂ al final del capilar se calcula con el modelo de O₂ para un tránsito de 0,75 s (igual que en el componente «PO₂ al final del capilar»). No se tiene en cuenta el cortocircuito (Nota del Atlas). [[K1 s. 43]]')}</p>`;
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
      o('P').textContent = `${fmt(pe)} kPa (alveolar ${fmt(D.PA)})`;
      const tg = o('tag'), ok = te !== null && te <= 0.75; tg.className = 'tag ' + (ok ? 'ok' : 'crit'); tg.textContent = ok ? 'en equilibrio' : 'limitada por la difusión';
      // çizim
      const ic = $('.f10-od-int'), kal = 5 + (D.T - 1) * 14;
      ic.setAttribute('height', kal); ic.classList.toggle('odem', odem);
      $('.f10-od-kap').setAttribute('y', 102 + kal);
      el.querySelectorAll('.f10-od-rbc').forEach((r) => r.setAttribute('cy', 113 + kal));
      $('.f10-od-intl').textContent = odem ? (peep ? 'barrera: edema reducido' : 'barrera: gruesa por el edema') : 'barrera: fina';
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
      parts.push(odem ? '<b>Edema pulmonar agudo.</b> La presión venosa pulmonar aumenta y el líquido sale hacia los alvéolos y el intersticio: la barrera se engrosa y la superficie disponible para el intercambio gaseoso se reduce; ambos factores enlentecen la difusión. [[K1 s. 43]]' : '<b>Pulmón normal.</b> Barrera fina y superficie completa: velocidad de difusión ×1. [[K1 s. 40]]');
      if (fiyuk) parts.push('<b>Aumentar la FiO₂</b> eleva el gradiente de presión de O₂. [[K1 s. 43]]');
      if (peep) parts.push(odem ? '<b>La PEEP</b> abre los alvéolos colapsados (aumenta la superficie) y, al elevar la presión alveolar, redistribuye el edema (adelgaza la barrera). [[K1 s. 43]]' : 'Sin edema, en el modelo la PEEP no modifica los términos de la difusión.');
      parts.push(`En el modelo, la velocidad de difusión es ×${fmt(D.R, 2)} respecto a la normal y la PO₂ al final del capilar es de ${fmt(pe)} kPa.`);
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
      a: '<b>Gran superficie.</b> Los pulmones contienen unos 300 millones de alvéolos que aportan en total ≈ 70 m² de superficie para el intercambio gaseoso. La velocidad de difusión es directamente proporcional a la superficie. [[K1 s. 40]]',
      b: '<b>Barrera fina.</b> La barrera alvéolo-capilar tiene en algunas zonas un grosor de solo 200 nm. La velocidad de difusión es inversamente proporcional al grosor. [[K1 s. 40]]',
      c: '<b>Tiempo breve pero suficiente.</b> En reposo, el hematíe atraviesa el capilar pulmonar en una media de 0,75 s; la difusión del O₂ suele completarse en 0,25 s: margen de seguridad de aproximadamente el triple. [[K1 s. 40]]',
    };
    const AL = [[0, -14], [-34, -4], [34, -4], [-18, 22], [18, 22], [-50, 24], [50, 24], [0, 46]];
    const cx = 120, cy = 70;
    const panA = `<svg class="f10-svg" viewBox="0 0 240 200" role="img" aria-label="Alvéolos en racimo en el extremo de un bronquiolo, rodeados de una red capilar: unos 300 millones de alvéolos, 70 metros cuadrados de superficie">
      <line x1="${cx}" y1="8" x2="${cx}" y2="${cy - 26}" class="f10-br-bron"/>
      ${AL.map(([dx, dy]) => `<line x1="${cx}" y1="${cy - 26}" x2="${cx + dx}" y2="${cy + dy}" class="f10-br-dal"/>`).join('')}
      ${AL.map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="21.5" class="f10-br-kap"/>`).join('')}
      ${AL.map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="18" class="f10-br-alv"/>`).join('')}
      <text x="120" y="164" text-anchor="middle" class="f10-br-buyuk">≈ 300 millones de alvéolos</text>
      <text x="120" y="186" text-anchor="middle" class="f10-br-t">≈ 70 m² de superficie de intercambio</text>
    </svg>`;
    const O2N = [[24, 34], [40, 52], [128, 30], [146, 50], [166, 36], [118, 62], [180, 60], [26, 70], [150, 70]];
    const panB = `<svg class="f10-svg" viewBox="0 0 240 200" role="img" aria-label="Corte de la pared alveolar: arriba el aire alveolar, en el centro la barrera de 200 nanómetros, abajo el capilar con un hematíe; el O2 pasa del aire a la sangre y el CO2 de la sangre al aire">
      <defs>
        <marker id="f10-br-uo2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--crit)"/></marker>
        <marker id="f10-br-uco2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--c-basic)"/></marker>
        <marker id="f10-br-uol" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--ink)"/></marker>
      </defs>
      <text x="232" y="18" text-anchor="end" class="f10-br-k">Aire alveolar</text>
      ${O2N.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" class="f10-br-o2n"/>`).join('')}
      <rect x="0" y="100" width="240" height="84" class="f10-br-lum"/>
      <rect x="-1" y="90" width="242" height="10" class="f10-br-band"/>
      <rect x="40" y="126" width="74" height="32" rx="15" class="f10-br-rbc"/>
      <text x="77" y="146" text-anchor="middle" class="f10-br-rbct">hematíe</text>
      <text x="232" y="178" text-anchor="end" class="f10-br-k">Sangre capilar</text>
      <line x1="64" y1="30" x2="64" y2="122" class="f10-br-ok2" marker-end="url(#f10-br-uo2)"/>
      <text x="56" y="44" text-anchor="end" class="f10-br-gaz" style="fill:var(--crit)">O₂</text>
      <line x1="92" y1="122" x2="92" y2="30" class="f10-br-okc" marker-end="url(#f10-br-uco2)"/>
      <text x="100" y="44" class="f10-br-gaz" style="fill:var(--c-basic)">CO₂</text>
      <line x1="212" y1="62" x2="212" y2="88" class="f10-br-olc" marker-end="url(#f10-br-uol)"/>
      <line x1="212" y1="128" x2="212" y2="102" class="f10-br-olc" marker-end="url(#f10-br-uol)"/>
      <text x="204" y="82" text-anchor="end" class="f10-br-t"><tspan font-weight="700">200 nm</tspan></text>
      <text x="204" y="118" text-anchor="end" class="f10-br-tk">en las zonas más finas</text>
    </svg>`;
    const X0 = 20, X1 = 280, sx = (t) => X0 + (X1 - X0) * t / 0.75;
    const panC = `<svg class="f10-svg" viewBox="0 0 300 200" role="img" aria-label="Barra de tiempo: el hematíe atraviesa el capilar en 0,75 segundos y el equilibrio del O2 se alcanza en 0,25 segundos; el tiempo restante es de reserva, con un margen de seguridad de aproximadamente el triple">
      <text x="150" y="14" text-anchor="middle" class="f10-br-tk">Tiempo del hematíe en el capilar (reposo)</text>
      <text x="${X0 - 8}" y="34" class="f10-br-tk">inicio del capilar</text>
      <text x="${X1 + 8}" y="34" text-anchor="end" class="f10-br-tk">final del capilar</text>
      <line x1="${X0}" y1="47" x2="${X1}" y2="47" class="f10-br-iz"/>
      <ellipse cx="${X0}" cy="47" rx="9" ry="5" class="f10-br-rbcs"/>
      <ellipse cx="${X1}" cy="47" rx="9" ry="5" class="f10-br-rbcs"/>
      <ellipse class="f10-br-git" cx="${X1}" cy="47" rx="9" ry="5.5"/>
      <rect x="${X0}" y="58" width="${sx(0.25) - X0}" height="36" class="f10-br-z1"/>
      <rect x="${sx(0.25)}" y="58" width="${X1 - sx(0.25)}" height="36" class="f10-br-z2"/>
      <rect x="${X0}" y="58" width="${X1 - X0}" height="36" class="f10-br-zc"/>
      <text x="${(X0 + sx(0.25)) / 2}" y="73" text-anchor="middle" class="f10-br-zt">equilibrio de O₂</text>
      <text x="${(X0 + sx(0.25)) / 2}" y="87" text-anchor="middle" class="f10-br-zt">alcanzado</text>
      <text x="${(sx(0.25) + X1) / 2}" y="81" text-anchor="middle" class="f10-br-zt">tiempo de reserva</text>
      
      ${[0, 0.25, 0.5, 0.75].map((t) => `<line x1="${sx(t)}" y1="94" x2="${sx(t)}" y2="100" class="f10-br-tik"/><text x="${sx(t)}" y="112" text-anchor="middle" class="f10-br-tk">${t ? fmt(t, t === 0.5 ? 1 : 2) : '0'}${t === 0.75 ? ' s' : ''}</text>`).join('')}
      <rect x="${X0}" y="122" width="${X1 - X0}" height="28" rx="8" class="f10-br-vur"/>
      <text x="150" y="141" text-anchor="middle" class="f10-br-vt">Margen de seguridad: 0,75 / 0,25 ≈ 3</text>
      <text x="150" y="172" text-anchor="middle" class="f10-br-not">La difusión deficiente rara vez causa hipoxemia;</text>
      <text x="150" y="188" text-anchor="middle" class="f10-br-not">la discordancia V̇/Q̇ es mucho más frecuente.</text>
    </svg>`;
    el.innerHTML = `<div class="f10-br">
      <div class="f10-br-p" data-p="a" tabindex="0" role="button" aria-label="Panel A: superficie"><div class="f10-br-bas"><b>A</b> Superficie</div>${panA}</div>
      <div class="f10-br-p" data-p="b" tabindex="0" role="button" aria-label="Panel B: grosor"><div class="f10-br-bas"><b>B</b> Grosor</div>${panB}</div>
      <div class="f10-br-p" data-p="c" tabindex="0" role="button" aria-label="Panel C: tiempo"><div class="f10-br-bas"><b>C</b> Tiempo</div>${panC}</div>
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
      fev: '<b>El VEF₁</b> refleja la capacidad mecánica del pulmón y de la pared torácica. [[K1 s. 43]]',
      dlco: '<b>La DLCO</b> es una medida aproximada de la función alvéolo-capilar; se evalúan conjuntamente. [[K1 s. 43]]',
      hesap: '<b>Cálculo.</b> La función pulmonar posoperatoria se estima con un cálculo basado en el VEF₁ y la DLCO medidos antes de la operación y se compara con los valores esperados. [[K1 s. 43]]',
      risk: '<b>Clasificación.</b> El paciente se considera de riesgo bajo o alto de muerte y de complicaciones pulmonares posoperatorias. [[K1 s. 43]]',
      mort: '<b>¿Por qué es importante?</b> La mortalidad llega hasta el 8% en la neumonectomía y es de alrededor del 2% en la lobectomía. [[K1 s. 43]]',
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
        svg = `<svg class="f10-svg f10-rz-svg" viewBox="0 0 760 302" role="img" aria-label="Diagrama de flujo: VEF1 y DLCO preoperatorios, cálculo del valor posoperatorio, comparación con el valor esperado, riesgo bajo o alto; abajo, mortalidad de la neumonectomía y la lobectomía">${defs}
          <text x="10" y="17" class="f10-rz-ust">Función pulmonar preoperatoria (medición rutinaria)</text>
          <g class="f10-rz-g" data-k="fev" tabindex="0" role="button" aria-label="VEF1">${kutu('fev', 8, 28, 250, 102, 'fev')}${ikonF(18, 40)}
            ${T(56, 52, ['VEF₁'], 'f10-rz-bt')}${T(56, 70, ['volumen espiratorio forzado en el primer segundo'], 'f10-rz-tk')}${T(56, 94, ['pulmón y pared torácica:', 'capacidad <tspan font-weight="750">mecánica</tspan>'], 'f10-rz-t')}</g>
          <g class="f10-rz-g" data-k="dlco" tabindex="0" role="button" aria-label="DLCO">${kutu('dlco', 8, 142, 250, 78, 'dlco')}${ikonD(18, 154)}
            ${T(56, 166, ['DLCO'], 'f10-rz-bt')}${T(56, 186, ['función alvéolo-capilar:', 'medida <tspan font-weight="750">aproximada</tspan>'], 'f10-rz-t')}</g>
          ${ok(258, 79, 288, 108)}${ok(258, 181, 288, 136)}
          <g class="f10-rz-g" data-k="hesap" tabindex="0" role="button" aria-label="Cálculo y comparación">${kutu('hesap', 290, 76, 166, 92, 'ort')}
            ${T(373, 100, ['Valor posoperatorio', 'calculado'], 'f10-rz-bt2', 'middle', 16)}${T(373, 138, ['a partir de mediciones', 'preoperatorias de VEF₁ y DLCO'], 'f10-rz-tk', 'middle')}
            ${ok(456, 122, 482, 122)}
            ${kutu('hesap', 484, 80, 128, 84, 'ort')}${T(548, 101, ['Comparación con', 'los valores', 'esperados'], 'f10-rz-t', 'middle', 15)}</g>
          ${ok(612, 112, 638, 72)}${ok(612, 132, 638, 172)}
          <g class="f10-rz-g" data-k="risk" tabindex="0" role="button" aria-label="Clasificación del riesgo">${kutu('risk', 640, 40, 112, 56, 'dus')}${T(696, 73, ['Riesgo bajo'], 'f10-rz-bt2', 'middle')}
            ${kutu('risk', 640, 146, 112, 56, 'yuk')}${T(696, 179, ['Riesgo alto'], 'f10-rz-bt2', 'middle')}
            ${T(696, 222, ['muerte y', 'complicaciones', 'pulmonares posoperatorias'], 'f10-rz-tk', 'middle')}</g>
          <g class="f10-rz-g" data-k="mort" tabindex="0" role="button" aria-label="Mortalidad"><rect x="2" y="244" width="600" height="56" rx="8" class="f10-rz-sb" data-k="mort"/>
            ${s.yap('Mortalidad de la neumonectomía', 8, 252, 'var(--crit)', 'hasta 8%')}${s.yap('Mortalidad de la lobectomía', 2, 278, 'var(--warn)', '≈ 2%')}</g>
        </svg>`;
      } else {
        const s = seritYap(12, 0, 0, 27, false);
        svg = `<svg class="f10-svg f10-rz-svg dar" viewBox="0 0 360 560" role="img" aria-label="Diagrama de flujo vertical: VEF1 y DLCO preoperatorios, cálculo del valor posoperatorio, comparación con el valor esperado, riesgo bajo o alto; abajo, mortalidad de la neumonectomía y la lobectomía">${defs}
          <text x="180" y="16" text-anchor="middle" class="f10-rz-ust">Función pulmonar preoperatoria (medición rutinaria)</text>
          <g class="f10-rz-g" data-k="fev" tabindex="0" role="button" aria-label="VEF1">${kutu('fev', 6, 26, 170, 150, 'fev')}${ikonF(138, 34)}
            ${T(16, 50, ['VEF₁'], 'f10-rz-bt')}${T(16, 72, ['volumen espiratorio forzado', 'en el primer segundo'], 'f10-rz-tk')}${T(16, 126, ['capacidad', '<tspan font-weight="750">mecánica</tspan> del pulmón', 'y de la pared torácica'], 'f10-rz-t', 'start', 15)}</g>
          <g class="f10-rz-g" data-k="dlco" tabindex="0" role="button" aria-label="DLCO">${kutu('dlco', 184, 26, 170, 150, 'dlco')}${ikonD(316, 34)}
            ${T(194, 50, ['DLCO'], 'f10-rz-bt')}${T(194, 126, ['medida <tspan font-weight="750">aproximada</tspan> de', 'la función alvéolo-capilar'], 'f10-rz-t', 'start', 15)}</g>
          ${ok(91, 176, 150, 200)}${ok(269, 176, 210, 200)}
          <g class="f10-rz-g" data-k="hesap" tabindex="0" role="button" aria-label="Cálculo y comparación">${kutu('hesap', 40, 202, 280, 56, 'ort')}
            ${T(180, 225, ['Valor posoperatorio calculado'], 'f10-rz-bt2', 'middle')}${T(180, 245, ['según VEF₁ y DLCO medidos antes de operar'], 'f10-rz-tk', 'middle')}
            ${ok(180, 258, 180, 278)}
            ${kutu('hesap', 40, 280, 280, 52, 'ort')}${T(180, 301, ['Comparación con los valores', 'esperados'], 'f10-rz-t', 'middle', 16)}</g>
          ${ok(160, 332, 100, 356)}${ok(200, 332, 260, 356)}
          <g class="f10-rz-g" data-k="risk" tabindex="0" role="button" aria-label="Clasificación del riesgo">${kutu('risk', 6, 358, 170, 44, 'dus')}${T(91, 385, ['Riesgo bajo'], 'f10-rz-bt2', 'middle')}
            ${kutu('risk', 184, 358, 170, 44, 'yuk')}${T(269, 385, ['Riesgo alto'], 'f10-rz-bt2', 'middle')}
            ${T(180, 422, ['muerte y complicaciones pulmonares posoperatorias'], 'f10-rz-tk', 'middle')}</g>
          <g class="f10-rz-g" data-k="mort" tabindex="0" role="button" aria-label="Mortalidad"><rect x="2" y="436" width="356" height="120" rx="8" class="f10-rz-sb" data-k="mort"/>
            ${s.yap('Mortalidad de la neumonectomía', 8, 458, 'var(--crit)', 'hasta 8%')}${s.yap('Mortalidad de la lobectomía', 2, 506, 'var(--warn)', '≈ 2%')}</g>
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
