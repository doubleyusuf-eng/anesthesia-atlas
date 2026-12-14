/* Bölüm 65 · Karaciğer: anatomi ve kanlanma · bileşenler (K1 s. 295–298).
   Sayılar yalnız kitaptandır (akımlar, satürasyonlar, %60/%80/%10, %50); damar kalınlığı, çubuk boyu ve tampon yanıtın
   büyüklüğü şematiktir. Her bileşen geniş (≥ 560 px) ve dar (390 px) yerleşimi ayrı çizer. */
(function () {
  'use strict';
  const { ticker, REF, RM } = window.VIZ_YARDIM;
  const VIZ = window.VIZ;
  const NS = 'http://www.w3.org/2000/svg';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, f) => a + (b - a) * f;
  const capOf = (el) => el.closest('.viz').querySelector('.viz-cap');
  const say = (el, h) => { capOf(el).innerHTML = REF(h); };

  /* ---------- ortak yardımcılar ---------- */
  const T = (x, y, t, o = {}) => {
    const L = Array.isArray(t) ? t : [t];
    const st = (o.s ? `font-size:${o.s}px;` : '') + (o.ls ? `letter-spacing:${o.ls}px;` : '');
    return `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" class="f65-tx ${o.c || ''}"${st ? ` style="${st}"` : ''}>${L.map((l, i) => `<tspan x="${x}" dy="${i ? o.lh || 13 : 0}">${l}</tspan>`).join('')}</text>`;
  };
  const box = (x, y, w, h) => `<rect class="f65-kutu" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>` + T(x + w / 2, y + 18, 'HÍGADO', { c: 'm', ls: 1 });
  const seg = (ad, key, opts, cur) => `<div class="seg" role="group" aria-label="${ad}">${opts.map(([v, l]) => `<button type="button" data-${key}="${v}" aria-pressed="${String(String(v) === String(cur))}">${l}</button>`).join('')}</div>`;
  const basSec = (el, key, v) => el.querySelectorAll(`[data-${key}]`).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[key] === String(v))));
  const svgW = (w, h, lab, inner, y0 = 0) => `<svg class="f65-svg" viewBox="0 ${y0} ${w} ${h}" role="img" aria-label="${lab}">${inner}</svg>`;
  const mk = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };

  /* Genişliğe göre geniş/dar yerleşimi kurar; mod değişince build(mod) yeniden çalışır. */
  function kur(el, build) {
    let mode = null, cl = null;
    const dene = () => {
      const m = el.clientWidth && el.clientWidth < 560 ? 'n' : 'w';
      if (m !== mode) { if (cl) cl(); mode = m; cl = build(m); }
    };
    dene();
    const ro = 'ResizeObserver' in window ? new ResizeObserver(dene) : null;
    if (ro) ro.observe(el);
    return () => { if (ro) ro.disconnect(); if (cl) cl(); };
  }

  /* Akan parçacıklar: defs = [{n, r, f(u)->[x,y], cls, st(u), sp}] */
  function mkParts(g, defs) {
    const L = [];
    defs.forEach((d) => { for (let i = 0; i < d.n; i++) { const c = mk('circle', { r: d.r || 3.5, class: d.cls || '' }, g); L.push({ c, d, i }); } });
    return (t) => {
      for (const { c, d, i } of L) {
        const u = (((i / d.n) + t * (d.sp || 0.25)) % 1 + 1) % 1;
        const p = d.f(u);
        c.setAttribute('cx', p[0].toFixed(1)); c.setAttribute('cy', p[1].toFixed(1));
        if (d.st) c.setAttribute('style', d.st(u));
        if (d.op) c.setAttribute('opacity', d.op(u).toFixed(2));
      }
    };
  }

  /* ============================================================
     1 · İki kaynak, iki görev
     ============================================================ */
  VIZ.f65_cift = (el) => {
    let tok = false, akis = true, t = 0, upd = null;
    const CAP = {
      ac: '<b>Ayuno.</b> La saturación de la sangre portal es de alrededor del 85%. Flujo total de 1500 mL/min: arterias hepáticas 500 mL/min, vena porta 1000 mL/min. La arteria aporta la mitad del oxígeno y la vena porta, la otra mitad. Pulse el botón Posprandial. [[K1 s. 295]]',
      tok: '<b>Posprandial.</b> Como la sangre que atraviesa los órganos abdominales cede más oxígeno, la saturación portal desciende hasta alrededor del 70%. En el esquema se han dejado los flujos sin cambios; el libro no da el valor del flujo en el estado posprandial. [[K1 s. 295]]',
    };
    return kur(el, (m) => {
      const N = m === 'n';
      el.innerHTML = `<div class="btn-row f65-ctl">${seg('Estado nutricional', 'd', [['ac', 'Ayuno'], ['tok', 'Posprandial']], tok ? 'tok' : 'ac')}<button type="button" class="btn ghost" data-ak aria-pressed="${akis}">${akis ? 'Detener flujo' : 'Iniciar flujo'}</button></div><div class="f65-sv"></div>`;
      const sv = el.querySelector('.f65-sv');
      const render = () => {
        const sat = tok ? '70%' : '85%';
        const badge = (x, y, w, h) => `<rect class="f65-rozet ${tok ? 'tok' : ''}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>` + T(x + w / 2, y + h / 2 + 6, 'SaO₂ ' + sat, { s: 18, c: 'b' });
        let s, defs;
        if (!N) {
          s = box(250, 70, 170, 150) +
            `<rect class="f65-va" x="20" y="103" width="230" height="14" rx="7"/><rect class="f65-vp" x="100" y="192" width="150" height="26" rx="13"/><rect class="f65-vh" x="420" y="130" width="180" height="30" rx="15"/>` +
            T(20, 80, ['Arterias hepáticas', '500 mL/min · ⅓ del flujo'], { a: 'start', c: 'b' }) +
            T(425, 96, ['Vena hepática · 1500 mL/min', '25% del gasto cardiaco'], { a: 'start', c: 'b' }) +
            T(110, 238, ['Vena porta', '1000 mL/min'], { a: 'start', c: 'b' }) +
            [150, 178, 206, 234].map((y, i) => `<rect class="f65-chip" x="4" y="${y}" width="92" height="22" rx="6"/>` + T(50, y + 15, ['Intestinos', 'Estómago', 'Bazo', 'Páncreas'][i]) + `<path class="f65-ok" d="M96 ${y + 11} L108 205"/>`).join('') +
            T(4, 276, 'conecta dos sistemas capilares', { a: 'start', c: 'm' }) +
            `<rect class="f65-rozet" x="130" y="122" width="100" height="19" rx="6"/>` + T(180, 135, 'SaO₂ alta') + badge(130, 146, 112, 38) +
            `<rect class="f65-ob a" x="170" y="262" width="160" height="26" rx="4"/><rect class="f65-ob p" x="330" y="262" width="160" height="26" rx="4"/>` + T(250, 279, 'arteria: mitad del oxígeno') + T(410, 279, 'vena porta: mitad del oxígeno') +
            '<g class="f65-p"></g>';
          defs = [
            { n: 4, f: (u) => [20 + 230 * u, 110], cls: 'f65-pa' },
            { n: 8, f: (u) => [100 + 150 * u, 205], cls: tok ? 'f65-pt' : 'f65-pp' },
            { n: 12, f: (u) => [420 + 180 * u, 145], cls: 'f65-pv' },
          ];
          sv.innerHTML = svgW(640, 240, 'El hígado recibe sangre por dos vasos, la arteria hepática y la vena porta, y la drena por uno solo, la vena hepática', s, 62);
        } else {
          s = box(60, 180, 270, 100) +
            `<rect class="f65-va" x="93" y="70" width="14" height="110" rx="7"/><rect class="f65-vp" x="277" y="62" width="26" height="118" rx="13"/><rect class="f65-vh" x="180" y="280" width="30" height="70" rx="15"/>` +
            `<rect class="f65-chip" x="200" y="6" width="180" height="22" rx="6"/>` + T(290, 21, 'Intestinos · Estómago') + `<rect class="f65-chip" x="200" y="32" width="180" height="22" rx="6"/>` + T(290, 47, 'Bazo · Páncreas') +
            `<path class="f65-ok" d="M290 54 L290 62"/>` + T(8, 22, ['conecta dos', 'sistemas capilares'], { a: 'start', c: 'm' }) +
            T(112, 90, ['Arterias hepáticas', '500 mL/min', '⅓ del flujo'], { a: 'start', c: 'b' }) + T(268, 90, ['Vena porta', '1000 mL/min'], { a: 'end', c: 'b' }) +
            `<rect class="f65-rozet" x="8" y="124" width="84" height="19" rx="6"/>` + T(50, 137, 'SaO₂ alta') + badge(150, 128, 112, 38) +
            T(218, 308, ['Vena hepática · 1500 mL/min', '25% del gasto cardiaco'], { a: 'start', c: 'b' }) +
            `<rect class="f65-ob a" x="20" y="378" width="175" height="26" rx="4"/><rect class="f65-ob p" x="195" y="378" width="175" height="26" rx="4"/>` + T(107, 395, 'arteria: mitad del oxígeno') + T(282, 395, 'porta: mitad del oxígeno') +
            '<g class="f65-p"></g>';
          defs = [
            { n: 4, f: (u) => [100, 70 + 110 * u], cls: 'f65-pa' },
            { n: 8, f: (u) => [290, 62 + 118 * u], cls: tok ? 'f65-pt' : 'f65-pp' },
            { n: 8, f: (u) => [195, 280 + 70 * u], cls: 'f65-pv' },
          ];
          sv.innerHTML = svgW(390, 420, 'El hígado recibe sangre por dos vasos, la arteria hepática y la vena porta, y la drena por uno solo, la vena hepática', s);
        }
        upd = mkParts(sv.querySelector('.f65-p'), defs);
        upd(t);
      };
      render();
      el.querySelectorAll('[data-d]').forEach((b) => { b.onclick = () => { tok = b.dataset.d === 'tok'; basSec(el, 'd', tok ? 'tok' : 'ac'); render(); say(el, tok ? CAP.tok : CAP.ac); }; });
      const ak = el.querySelector('[data-ak]');
      ak.onclick = () => { akis = !akis; ak.setAttribute('aria-pressed', String(akis)); ak.textContent = akis ? 'Detener flujo' : 'Iniciar flujo'; };
      if (RM) { ak.hidden = true; return () => {}; }
      return ticker(el, (dt) => { if (akis && upd) { t += dt; upd(t); } });
    });
  };

  /* ============================================================
     2 · Hepatik arteriyel tampon yanıt
     ============================================================ */
  VIZ.f65_tampon = (el) => {
    let A = 1000, B = 500;
    const CAP = {
      r: '<b>Reposo.</b> Arteria hepática 500 mL/min, vena porta 1000 mL/min, total 1500 mL/min. Reduzca el flujo portal: la arteria hepática se dilata por acción de la adenosina y mantiene el flujo total. Después reduzca el flujo de la arteria hepática y compruebe que la vena porta no puede compensarlo. [[K1 s. 295]]',
      a: '<b>Descenso del flujo portal.</b> Las arterias hepáticas se dilatan por medio de la adenosina e intentan mantener el flujo sanguíneo hepático total: este es el sentido en que funciona la respuesta amortiguadora. [[K1 s. 295]]',
      b: '<b>Descenso del flujo arterial.</b> La vena porta no puede compensarlo; su pared tiene muy poco músculo liso y su flujo es proporcional al gradiente de presión. Por eso la relación es <i>semi</i>rrecíproca. [[K1 s. 295]]',
    };
    const model = () => {
      const tampon = Math.min(B * 0.6, (1000 - A) * 0.5);
      const arter = B + tampon;
      return { tampon, arter, toplam: arter + A };
    };
    return kur(el, (m) => {
      const N = m === 'n';
      el.innerHTML = `<div class="f65-sv"></div>
        <dl class="kv f65-kv"><dt>Arteria hepática</dt><dd data-o="a"></dd><dt>Vena porta</dt><dd data-o="p"></dd><dt>Total</dt><dd data-o="t"></dd></dl>
        <div class="f65-ctl2">
          <label class="f65-rng"><span>Flujo de la vena porta <b data-o="A"></b></span><input type="range" min="0" max="1000" step="50" value="${A}" data-r="A" aria-label="Flujo de la vena porta, mL/min"></label>
          <label class="f65-rng"><span>Flujo de la arteria hepática (enfermedad vascular/fármaco) <b data-o="B"></b></span><input type="range" min="0" max="500" step="25" value="${B}" data-r="B" aria-label="Flujo de la arteria hepática, mL/min"></label>
          <button type="button" class="btn ghost" data-reset>Reiniciar</button>
        </div>`;
      const sv = el.querySelector('.f65-sv');
      const o = (k) => el.querySelector(`[data-o="${k}"]`);
      const sA = el.querySelector('[data-r="A"]'), sB = el.querySelector('[data-r="B"]');
      const draw = () => {
        const { tampon, arter, toplam } = model();
        const tA = Math.max(4, 14 * arter / 500), tP = Math.max(4, 26 * A / 1000), tV = Math.max(4, 30 * toplam / 1500);
        const ring = (cx, cy, vert) => {
          const op = 4 + (tampon / 300) * 9 + (vert ? tA : tA) / 2;
          return vert ? `<ellipse class="f65-halka ${tampon > 0 ? 'on' : ''}" cx="${cx}" cy="${cy}" rx="${op}" ry="6"/>` : `<ellipse class="f65-halka ${tampon > 0 ? 'on' : ''}" cx="${cx}" cy="${cy}" rx="6" ry="${op}"/>`;
        };
        const ad = `<g class="f65-adn ${tampon > 0 ? 'on' : ''}">`;
        let s;
        if (!N) {
          s = box(250, 60, 170, 150) +
            `<rect class="f65-va" x="20" y="${110 - tA / 2}" width="230" height="${tA}" rx="${tA / 2}"/><rect class="f65-vp" x="20" y="${180 - tP / 2}" width="230" height="${tP}" rx="${tP / 2}"/><rect class="f65-vh" x="420" y="${135 - tV / 2}" width="180" height="${tV}" rx="${tV / 2}"/>` +
            ring(190, 110, false) + T(20, 62, 'Arteria hepática', { a: 'start', c: 'b' }) + ad + T(20, 80, 'adenosina → vasodilatación', { a: 'start', c: 'ok' }) + '</g>' +
            T(20, 220, 'Vena porta', { a: 'start', c: 'b' }) + T(20, 236, 'muy poco músculo liso → flujo proporcional al gradiente de presión', { a: 'start', c: 'm' }) +
            `<circle class="f65-nokta" cx="266" cy="140" r="4"/>` + T(274, 144, ['Autorregulación: presión', 'arterial media > 60 mmHg'], { a: 'start', c: 'm' }) +
            T(510, 104, 'Vena hepática', { c: 'b' }) + T(636, 30, 'Flujo total: ' + Math.round(toplam) + ' mL/min', { a: 'end', s: 16, c: toplam < 0.85 * 1500 ? 'crit b' : 'ok b' });
          sv.innerHTML = svgW(640, 236, 'La arteria hepática y la vena porta entran en el hígado; la arteria se dilata cuando disminuye el flujo portal', s, 14);
        } else {
          s = box(40, 170, 310, 100) +
            `<rect class="f65-va" x="${90 - tA / 2}" y="40" width="${tA}" height="130" rx="${tA / 2}"/><rect class="f65-vp" x="${300 - tP / 2}" y="40" width="${tP}" height="130" rx="${tP / 2}"/><rect class="f65-vh" x="${195 - tV / 2}" y="270" width="${tV}" height="90" rx="${tV / 2}"/>` +
            ring(90, 105, true) + T(90, 20, 'Arteria hepática', { c: 'b' }) + T(300, 20, 'Vena porta', { c: 'b' }) + ad + T(116, 126, ['adenosina →', 'vasodilatación'], { a: 'start', c: 'ok' }) + '</g>' +
            T(278, 64, ['muy poco músculo liso →', 'flujo ∝', 'gradiyentiyle', 'presión'], { a: 'end', c: 'm' }) +
            `<circle class="f65-nokta" cx="56" cy="238" r="4"/>` + T(66, 242, 'Autorregulación: PAM > 60 mmHg', { a: 'start', c: 'm', s: 11 }) +
            T(215, 300, 'Vena hepática', { a: 'start', c: 'b' }) + T(215, 322, 'Total: ' + Math.round(toplam) + ' mL/min', { a: 'start', s: 15, c: toplam < 0.85 * 1500 ? 'crit b' : 'ok b' });
          sv.innerHTML = svgW(390, 380, 'La arteria hepática y la vena porta entran en el hígado; la arteria se dilata cuando disminuye el flujo portal', s);
        }
        o('A').textContent = A + ' mL/min'; o('B').textContent = B + ' mL/min';
        o('a').textContent = Math.round(arter) + ' mL/min'; o('p').textContent = A + ' mL/min';
        const tt = o('t'); tt.textContent = Math.round(toplam) + ' mL/min'; tt.className = toplam < 0.85 * 1500 ? 'f65-bad' : 'f65-good';
      };
      const durum = () => { say(el, B < 500 ? CAP.b : A < 1000 ? CAP.a : CAP.r); };
      sA.oninput = () => { A = +sA.value; draw(); durum(); };
      sB.oninput = () => { B = +sB.value; draw(); durum(); };
      el.querySelector('[data-reset]').onclick = () => { A = 1000; B = 500; sA.value = A; sB.value = B; draw(); durum(); };
      draw();
      return () => {};
    });
  };

  /* ============================================================
     3 · Ameliyatta karaciğer kan akımı
     ============================================================ */
  VIZ.f65_ameliyat = (el) => {
    let resp = 'insp', co2 = 'norm', vol = false, nöro = false, retr = false, dongu = false, tt = 0;
    const CAP = {
      insp: '<b>Respiración espontánea, inspiración.</b> La presión intratorácica negativa aumenta el flujo venoso hepático; en la espiración ocurre lo contrario. Active los factores uno a uno y observe cómo cambia el flujo. [[K1 s. 295–296]]',
      exp: '<b>Respiración espontánea, espiración.</b> La presión intratorácica aumenta y el flujo venoso hepático disminuye. [[K1 s. 295]]',
      ppv: '<b>Ventilación con presión positiva.</b> La presión intratorácica positiva reduce el flujo venoso hepático. [[K1 s. 295]]',
      peep: '<b>PEEP.</b> Aumenta aún más la presión intratorácica; el flujo venoso hepático desciende más. [[K1 s. 295]]',
      hipo: '<b>Hipocapnia.</b> El aumento de la ventilación minuto reduce el flujo sanguíneo de la vena porta. [[K1 s. 296]]',
      hiper: '<b>Hipercapnia.</b> Aumenta el flujo sanguíneo de la vena porta. [[K1 s. 296]]',
      vol: '<b>Agente volátil y vasopresor.</b> Reducen el flujo sanguíneo arterial hepático. [[K1 s. 296]]',
      noro: '<b>Bloqueo neuroaxial.</b> Reduce el flujo sanguíneo hepático en una medida similar a la anestesia general. [[K1 s. 296]]',
      retr: '<b>Retracción quirúrgica y taponamiento.</b> Reducen el flujo sanguíneo hepático claramente más que todos los factores anestésicos anteriores: es el factor que más altera el flujo durante la cirugía. [[K1 s. 296]]',
    };
    const RET = 'Retracción quirúrgica y taponamiento: reducen el flujo claramente más que todos los factores anestésicos. [[K1 s. 296]]';
    // nitel düzeyler (−3 … +3); sayı değil
    const hesap = () => {
      let a = 0, p = 0, thor = { insp: 1, exp: -1, ppv: -1, peep: -2 }[resp];
      if (co2 === 'hipo') p -= 1; if (co2 === 'hiper') p += 1;
      if (vol) a -= 1;
      if (nöro) { a -= 1; p -= 1; }
      const chips = { a: [], p: [], v: [] };
      if (vol) { chips.a.push('volátil/vasopresor'); }
      if (nöro) { chips.a.push('neuroaxial'); chips.p.push('neuroaxial'); }
      if (co2 === 'hipo') chips.p.push('hipocapnia'); if (co2 === 'hiper') chips.p.push('hipercapnia');
      let v = (a + 2 * p) / 3 + thor * 0.9;
      chips.v = [...chips.v, { insp: 'inspiración', exp: 'espiración', ppv: 'VPP', peep: 'VPP + PEEP' }[resp], ...(co2 !== 'norm' ? [co2 === 'hipo' ? 'hipocapnia' : 'hipercapnia'] : []), ...(vol ? ['volátil/vasopresor'] : []), ...(nöro ? ['neuroaxial'] : [])];
      if (retr) { a = -3; p = -3; v = -3.4; chips.a = chips.p = chips.v = ['retracción quirúrgica']; }
      return { a, p, v, thor, chips };
    };
    const capKey = () => retr ? 'retr' : nöro ? 'noro' : vol ? 'vol' : co2 === 'hipo' ? 'hipo' : co2 === 'hiper' ? 'hiper' : resp;
    return kur(el, (m) => {
      const N = m === 'n';
      el.innerHTML = `<div class="f65-ctl3">
        ${seg('Respiración', 'r', [['insp', 'Espontánea: inspiración'], ['exp', 'Espontánea: espiración'], ['ppv', 'Ventilación con presión positiva'], ['peep', 'VPP + PEEP']], resp)}
        ${seg('Dióxido de carbono', 'c', [['norm', 'Normocapnia'], ['hipo', 'Hipocapnia'], ['hiper', 'Hipercapnia']], co2)}
        <div class="btn-row"><button type="button" class="btn ghost" data-t="vol" aria-pressed="${vol}">Agente volátil / vasopresor</button><button type="button" class="btn ghost" data-t="noro" aria-pressed="${nöro}">Bloqueo neuroaxial</button><button type="button" class="btn ghost" data-t="retr" aria-pressed="${retr}">Retracción quirúrgica y taponamiento</button><button type="button" class="btn ghost" data-dongu aria-pressed="${dongu}">Reproducir ciclo respiratorio</button></div></div>
        <div class="f65-sv"></div><div class="f65-uyari" ${retr ? '' : 'hidden'}>${REF(RET)}</div>`;
      const sv = el.querySelector('.f65-sv');
      const bX0 = N ? 10 : 70, bW = N ? 370 : 500, cx = bX0 + bW / 2, unit = (bW / 2) / 3.5;
      const rows = ['Flujo arterial hepático', 'Flujo de la vena porta', 'Flujo venoso hepático'];
      const y0 = N ? 236 : 196, pitch = 58, H = y0 + 3 * pitch + 6;
      // sabit iskelet
      let top;
      if (!N) {
        top = box(230, 30, 180, 110) +
          '<rect class="f65-va" data-v="a" x="20" y="58" width="210" height="8" rx="4"/><rect class="f65-vp" data-v="p" x="20" y="102" width="210" height="14" rx="7"/><rect class="f65-vh" data-v="v" x="410" y="76" width="110" height="18" rx="9"/>' +
          T(20, 50, 'Arteria hepática', { a: 'start', c: 'b' }) + T(20, 96, 'Vena porta', { a: 'start', c: 'b' }) + T(415, 70, 'Vena hepática', { a: 'start', c: 'b' }) +
          '<rect class="f65-chip" x="525" y="20" width="108" height="130" rx="10"/>' + T(579, 44, ['presión', 'intratorácica'], { c: 'b' }) + '<g data-ok></g>';
      } else {
        top = box(90, 20, 160, 100) +
          '<rect class="f65-va" data-v="a" x="8" y="41" width="82" height="8" rx="4"/><rect class="f65-vp" data-v="p" x="8" y="88" width="82" height="14" rx="7"/><rect class="f65-vh" data-v="v" x="250" y="61" width="50" height="18" rx="9"/>' +
          T(8, 34, 'Arteria hepática', { a: 'start', c: 'b' }) + T(8, 82, 'Vena porta', { a: 'start', c: 'b' }) + T(250, 56, 'Vena hepática', { a: 'start', c: 'b' }) +
          '<rect class="f65-chip" x="300" y="12" width="82" height="116" rx="10"/>' + T(341, 34, ['presión', 'intratorácica'], { c: 'b' }) + '<g data-ok></g>';
      }
      let bars = T(bX0, y0 - 24, '↓ disminuye', { a: 'start', c: 'm' }) + T(cx, y0 - 24, 'basal', { c: 'm' }) + T(bX0 + bW, y0 - 24, '↑ aumenta', { a: 'end', c: 'm' });
      rows.forEach((r, i) => {
        const y = y0 + i * pitch;
        bars += T(bX0, y, r, { a: 'start', c: 'b' }) + `<text class="f65-tx m" x="${bX0 + bW}" y="${y}" text-anchor="end" data-ch="${i}"></text>` +
          `<rect class="f65-trk" x="${bX0}" y="${y + 8}" width="${bW}" height="16" rx="4"/><rect class="f65-bar" data-b="${i}" x="${cx}" y="${y + 8}" width="0" height="16"/><line class="f65-mid" x1="${cx}" y1="${y + 4}" x2="${cx}" y2="${y + 28}"/>`;
      });
      sv.innerHTML = svgW(N ? 390 : 640, H, 'Variación cualitativa del flujo sanguíneo hepático según el factor: aumento o disminución', top + bars);
      const q = (s) => sv.querySelector(s);
      const upd = () => {
        const d = hesap();
        const th = (b, v, base, mn) => { const r = q(`[data-v="${b}"]`); const h = Math.max(3, base * (1 + 0.2 * v)); const cy = +r.dataset.cy || (+r.getAttribute('y') + +r.getAttribute('height') / 2); r.dataset.cy = cy; r.setAttribute('height', h); r.setAttribute('y', cy - h / 2); r.setAttribute('rx', h / 2); };
        th('a', d.a, 8); th('p', d.p, 14); th('v', d.v, 18);
        [d.a, d.p, d.v].forEach((val, i) => {
          const b = q(`[data-b="${i}"]`), w = Math.abs(val) * unit;
          b.setAttribute('width', w.toFixed(1)); b.setAttribute('x', (val < 0 ? cx - w : cx).toFixed(1));
          b.setAttribute('class', 'f65-bar ' + (val < -0.01 ? 'neg' : val > 0.01 ? 'pos' : ''));
          q(`[data-ch="${i}"]`).textContent = [d.chips.a, d.chips.p, d.chips.v][i].join(' · ');
        });
        // göğüs oku
        const ax = N ? 341 : 579, ay = N ? 50 : 62, ah = N ? 70 : 76;
        const pos = d.thor < 0, cls = pos ? 'f65-ok2 neg' : 'f65-ok2 pos';
        const line = (x, up) => `<path class="${d.thor > 0 ? 'f65-ok2 pos' : d.thor === -1 && resp === 'exp' ? 'f65-ok2 warn' : cls}" d="${up ? `M${x} ${ay + ah} L${x} ${ay + 4} M${x - 6} ${ay + 12} L${x} ${ay + 3} L${x + 6} ${ay + 12}` : `M${x} ${ay} L${x} ${ay + ah - 4} M${x - 6} ${ay + ah - 12} L${x} ${ay + ah - 3} L${x + 6} ${ay + ah - 12}`}"/>`;
        q('[data-ok]').innerHTML = d.thor > 0 ? line(ax, false) : d.thor === -2 ? line(ax - 10, true) + line(ax + 10, true) : line(ax, true);
        const wr = el.querySelector('.f65-uyari'); wr.hidden = !retr;
      };
      upd();
      const set = (k) => { upd(); basSec(el, 'r', resp); say(el, CAP[k || capKey()]); };
      el.querySelectorAll('[data-r]').forEach((b) => { b.onclick = () => { resp = b.dataset.r; basSec(el, 'r', resp); upd(); say(el, CAP[capKey()]); }; });
      el.querySelectorAll('[data-c]').forEach((b) => { b.onclick = () => { co2 = b.dataset.c; basSec(el, 'c', co2); upd(); say(el, CAP[capKey()]); }; });
      el.querySelectorAll('[data-t]').forEach((b) => { b.onclick = () => { const k = b.dataset.t; if (k === 'vol') vol = !vol; if (k === 'noro') nöro = !nöro; if (k === 'retr') retr = !retr; b.setAttribute('aria-pressed', String({ vol, noro: nöro, retr }[k])); upd(); say(el, CAP[capKey()]); }; });
      const db = el.querySelector('[data-dongu]');
      if (RM) db.hidden = true;
      db.onclick = () => { dongu = !dongu; db.setAttribute('aria-pressed', String(dongu)); db.textContent = dongu ? 'Detener ciclo' : 'Reproducir ciclo respiratorio'; if (dongu && (resp === 'ppv' || resp === 'peep')) { resp = 'insp'; basSec(el, 'r', resp); upd(); } };
      if (RM) return () => {};
      return ticker(el, (dt) => {
        if (!dongu) return;
        tt += dt; if (tt < 1.5) return; tt = 0;
        if (resp === 'insp' || resp === 'exp') { resp = resp === 'insp' ? 'exp' : 'insp'; basSec(el, 'r', resp); upd(); if (!retr && !nöro && !vol && co2 === 'norm') say(el, CAP[resp]); }
      });
    });
  };

  /* ============================================================
     4 · İki haritada aynı karaciğer
     ============================================================ */
  VIZ.f65_makro = (el) => {
    let mode = 'mor', sel = null;
    const OUT = 'M490 70 C440 30 320 10 200 10 C80 10 10 50 5 110 C2 170 60 215 140 225 C200 232 250 205 300 200 C360 196 410 170 450 140 C480 120 500 95 490 70 Z';
    // Segment çokgenleri (anterior görünüm: hastanın sağı izleyicinin solunda; 1 → 8 saat yönünde)
    const SEG = {
      1: { p: '190,0 335,0 335,100 205,100', c: [262, 58] },
      2: { p: '335,0 520,0 520,108 335,108', c: [412, 58] },
      3: { p: '335,108 520,108 520,260 335,260', c: [410, 162] },
      4: { p: '205,100 335,100 335,260 215,260', c: [268, 172] },
      5: { p: '95,108 205,108 215,260 95,260', c: [152, 176] },
      6: { p: '-10,108 95,108 95,260 -10,260', c: [48, 172] },
      7: { p: '-10,0 95,0 95,108 -10,108', c: [48, 62] },
      8: { p: '95,0 190,0 205,108 95,108', c: [145, 62] },
    };
    const CAP = {
      mor: '<b>Mapa morfológico.</b> El ligamento falciforme separa el hígado en un lóbulo anatómico derecho (mucho más grande) y uno izquierdo. Visto desde abajo, entre los lóbulos derecho e izquierdo se aprecian dos lóbulos pequeños: el caudado (posterior) y el cuadrado (inferior). Pase al mapa funcional. [[K1 s. 296]]',
      fon: '<b>Clasificación de Couinaud.</b> Ocho segmentos funcionalmente independientes, numerados del 1 al 8 en sentido horario a partir del lóbulo caudado. Toque un segmento. [[K1 s. 296]]',
      seg: (n) => `<b>Segmento ${n}.</b> Tiene su propia irrigación a partir de ramas de la arteria hepática y de la vena porta, su propio drenaje venoso hepático y su propio drenaje biliar; sigue funcionando con normalidad si se extirpan los contiguos. [[K1 s. 296]]` + (n === 1 ? ' La numeración empieza en este lóbulo caudado. [[K1 s. 296]]' : ''),
      can: '<b>Línea de Cantlie.</b> Línea imaginaria entre la fosa de la vesícula biliar y la vena cava inferior; separa las mitades funcionales derecha e izquierda del hígado y no es el ligamento falciforme. Los vasos de la porta hepatis se dividen en sus ramas derecha e izquierda justo en este punto. [[K1 s. 296]]',
      hil: '<b>Porta hepatis (hilio).</b> Punto por el que entran en el hígado la vena porta, el conducto biliar común y la arteria hepática. [[K1 s. 296]]',
    };
    return kur(el, (m) => {
      const N = m === 'n', S = N ? 0.74 : 1, fs = (px) => (px / S).toFixed(1);
      el.innerHTML = `<div class="btn-row f65-ctl">${seg('Mapa', 'h', [['mor', 'Morfológico'], ['fon', 'Funcional (Couinaud)']], mode)}</div><div class="f65-sv"></div><div class="f65-lej"></div><p class="f65-not"></p>`;
      const sv = el.querySelector('.f65-sv'), lej = el.querySelector('.f65-lej'), not = el.querySelector('.f65-not');
      const tr = N ? 'translate(10,14) scale(.74)' : 'translate(60,26)';
      const render = () => {
        let g = `<defs><clipPath id="f65-mk-c"><path d="${OUT}"/></clipPath></defs><g transform="${tr}"><path class="f65-out" d="${OUT}"/>`;
        if (mode === 'mor') {
          g += `<line class="f65-fal" x1="330" y1="10" x2="330" y2="196"/>` +
            T(130, 100, ['Lóbulo anatómico derecho', '(mucho más grande)'], { s: fs(11), c: 'b', lh: 16 / S }) + T(412, 92, ['Lób. anat. izq.', 'lóbulo'], { s: fs(11), c: 'b', lh: 16 / S }) +
            `<rect class="f65-kes" x="205" y="92" width="115" height="44" rx="8"/>` + T(262, 110, ['Lóbulo caudado', '(posterior)'], { s: fs(11), lh: 15 / S }) +
            `<rect class="f65-kes" x="205" y="148" width="115" height="44" rx="8"/>` + T(262, 166, ['Lóbulo cuadrado', '(alt)'], { s: fs(11), lh: 15 / S }) +
            T(330, 222, 'Ligamento falciforme', { s: fs(11), c: 'acc b' });
        } else {
          g += '<g clip-path="url(#f65-mk-c)">';
          for (const n in SEG) g += `<g class="f65-sg ${sel === +n ? 'sel' : sel !== null ? 'dim' : ''} ${n === '1' ? 'k' : ''}" data-s="${n}" role="button" tabindex="0" aria-label="Segmento ${n}"><polygon points="${SEG[n].p}"/></g>`;
          g += '</g>';
          g += `<path class="f65-out2" d="${OUT}"/><line class="f65-fal ghost" x1="330" y1="10" x2="330" y2="196"/>`;
          for (const n in SEG) g += `<text class="f65-nm ${sel === +n ? 'sel' : sel !== null ? 'dim' : ''}" x="${SEG[n].c[0]}" y="${SEG[n].c[1] + 6 / S}" text-anchor="middle" style="font-size:${fs(17)}px" pointer-events="none">${n}</text>`;
          g += T(262, 80, 'caudado', { s: fs(11), c: 'm' });
          g += `<g class="f65-cn ${sel === 'can' ? 'sel' : ''}" data-s="can" role="button" tabindex="0" aria-label="Línea de Cantlie"><line class="hit" x1="212" y1="222" x2="190" y2="12"/><line class="f65-cant" x1="212" y1="222" x2="190" y2="12"/></g>`;
          g += `<ellipse class="f65-gb" cx="212" cy="218" rx="9" ry="13"/><circle class="f65-vki" cx="190" cy="14" r="8"/>` + T(190, 18, 'VCI', { s: fs(11) - 1 });
          g += `<g class="f65-hl ${sel === 'hil' ? 'sel' : ''}" data-s="hil" role="button" tabindex="0" aria-label="Porta hepatis"><circle class="hit" cx="200" cy="130" r="22"/><path class="f65-br" d="M200 130 L150 142 M200 130 L255 142"/><path class="f65-hr" d="M200 130 L186 108"/><path class="f65-hp" d="M200 130 L200 104"/><path class="f65-hb" d="M200 130 L214 108"/><circle class="f65-hn" cx="200" cy="130" r="7"/></g>`;
        }
        g += '</g>';
        sv.innerHTML = svgW(N ? 390 : 620, N ? 226 : 274, 'División morfológica y de Couinaud sobre un único contorno del hígado', g, N ? 0 : 14);
        if (mode === 'mor') { lej.innerHTML = ''; not.innerHTML = 'Los lóbulos caudado y cuadrado solo se ven desde abajo. La división morfológica sirve de poco en la cirugía hepatobiliar.'; }
        else {
          lej.innerHTML = `<button type="button" class="f65-lj ${sel === 'can' ? 'sel' : ''}" data-s="can"><i class="d dash"></i>Línea de Cantlie · mitad funcional derecha/izquierda (no es el ligamento falciforme)</button><button type="button" class="f65-lj ${sel === 'hil' ? 'sel' : ''}" data-s="hil"><i class="d tri"></i>Hilio (porta hepatis) · los vasos se dividen aquí en rama derecha e izquierda</button><span class="f65-lj plain"><i class="d gb"></i>Fosa de la vesícula biliar · <i class="d vk"></i>VCI: vena cava inferior</span>`;
          not.innerHTML = '↻ La numeración va en sentido horario desde el lóbulo caudado, 1 → 8.';
        }
        sv.querySelectorAll('[data-s]').forEach((b) => bag(b));
        lej.querySelectorAll('[data-s]').forEach((b) => bag(b));
      };
      const bag = (b) => {
        const f = () => { const k = b.dataset.s; sel = /^\d$/.test(k) ? +k : k; render(); say(el, sel === 'can' ? CAP.can : sel === 'hil' ? CAP.hil : CAP.seg(sel)); };
        b.onclick = f; b.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } };
        if (!/^\d$/.test(b.dataset.s)) return;
        b.onmouseenter = () => { if (sel !== +b.dataset.s) { sel = +b.dataset.s; render(); say(el, CAP.seg(sel)); } };
      };
      render();
      el.querySelectorAll('[data-h]').forEach((b) => { b.onclick = () => { mode = b.dataset.h; sel = null; basSec(el, 'h', mode); render(); say(el, mode === 'mor' ? CAP.mor : CAP.fon); }; });
      return () => {};
    });
  };

  /* ============================================================
     5 · Lobül ve asinus
     ============================================================ */
  VIZ.f65_asinus = (el) => {
    let mode = 'lob', zon = null, run = false, t = 0, upd = null;
    const CAP = {
      lob: '<b>Vista del lobulillo.</b> En el centro del hexágono hay una rama de la vena hepática; en cada uno de sus seis vértices, una tríada hepática: vénula porta, arteriola hepática y conducto biliar. Desde la vena central hacia fuera se extienden radialmente las columnas de hepatocitos y los sinusoides hepáticos. Pase a la vista del ácino e inicie el flujo de sangre. [[K1 s. 296]]',
      asi: '<b>Vista del ácino.</b> El ácino elíptico tiene en cada extremo una rama terminal de la vena hepática y, en el punto medio de sus bordes laterales, dos tríadas portales. La sangre fluye desde la tríada hacia la vena terminal. Pulse el botón «Iniciar flujo». [[K1 s. 296]]',
      1: '<b>Zona 1.</b> La región más próxima a las dos tríadas portales, la mejor oxigenada. Aquí tienen lugar los procesos que más energía consumen: la gluconeogénesis y la β-oxidación de los ácidos grasos. [[K1 s. 296]]',
      2: '<b>Zona 2.</b> Región intermedia; los hepatocitos realizan procesos tanto de la zona 1 como de la zona 3. [[K1 s. 296]]',
      3: '<b>Zona 3.</b> La más próxima a la vena terminal, con la presión de oxígeno más baja. Aquí se realizan los procesos que menos energía consumen: la glucólisis y el metabolismo de fármacos. [[K1 s. 296–297]]',
      tri: '<b>Tríada hepática.</b> Vénula porta, arteriola hepática y conducto biliar. Se encuentra en los seis vértices del lobulillo y en los puntos medios de los bordes laterales del ácino. [[K1 s. 296]]',
    };
    const ISL = { 1: 'gluconeogénesis · β-oxidación', 2: 'procesos de ambas', 3: 'glucólisis · metabolismo de fármacos' };
    const triad = (x, y, k) => `<g class="f65-tri" data-z="tri" role="button" tabindex="0" aria-label="Tríada hepática"><circle class="hit" cx="${x}" cy="${y}" r="16"/><circle class="a" cx="${x - 7}" cy="${y + 4}" r="6"/><circle class="p" cx="${x + 7}" cy="${y + 4}" r="6"/><circle class="s" cx="${x}" cy="${y - 7}" r="6"/></g>`;
    const mixc = (u) => `fill:color-mix(in srgb, var(--crit) ${Math.round(100 - u * 100)}%, var(--muted))`;
    return kur(el, (m) => {
      const N = m === 'n';
      el.innerHTML = `<div class="btn-row f65-ctl">${seg('Modelo', 'm', [['lob', 'Lobulillo (histológico)'], ['asi', 'Ácino (funcional)']], mode)}<button type="button" class="btn" data-run ${mode === 'asi' ? '' : 'hidden'}>${run ? 'Detener' : 'Iniciar flujo'}</button></div><div class="f65-sv"></div><div class="f65-lej"></div>`;
      const sv = el.querySelector('.f65-sv'), lej = el.querySelector('.f65-lej'), rb = el.querySelector('[data-run]');
      const render = () => {
        let g = '', defs = [];
        if (mode === 'lob') {
          const cx = N ? 195 : 300, cy = N ? 200 : 165, R = N ? 130 : 120;
          const V = Array.from({ length: 6 }, (_, i) => [cx + R * Math.cos(i * Math.PI / 3), cy + R * Math.sin(i * Math.PI / 3)]);
          g += `<polygon class="f65-hex" points="${V.map((p) => p.join(',')).join(' ')}"/>`;
          V.forEach((p, i) => {
            const ang = i * Math.PI / 3, ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux;
            for (const off of [-16, 0, 16]) g += `<line class="f65-sn" x1="${(cx + ux * 26 + nx * off).toFixed(1)}" y1="${(cy + uy * 26 + ny * off).toFixed(1)}" x2="${(cx + ux * (R - 20) + nx * off).toFixed(1)}" y2="${(cy + uy * (R - 20) + ny * off).toFixed(1)}"/>`;
            for (const off of [-8, 8]) for (let r = 34; r < R - 22; r += 11) g += `<rect class="f65-hcl" x="${(cx + ux * r + nx * off - 3.5).toFixed(1)}" y="${(cy + uy * r + ny * off - 3.5).toFixed(1)}" width="7" height="7" rx="2"/>`;
          });
          g += `<circle class="f65-mv" cx="${cx}" cy="${cy}" r="22"/>`;
          V.forEach((p, i) => { g += triad(p[0] + (cx - p[0]) * 0.1, p[1] + (cy - p[1]) * 0.1); });
          if (!N) g += T(110, 36, ['Una rama de la vena hepática', '(vena central)'], { c: 'b' }) + `<path class="f65-ld" d="M150 56 L${cx - 14} ${cy - 18}"/>` + T(300, 304, 'Tríada hepática: vénula porta + arteriola hepática + conducto biliar', { c: 'm' }) + T(300, 322, 'seis vértices, seis tríadas', { c: 'm' });
          else g += T(195, 22, ['Una rama de la vena hepática (vena central)'], { c: 'b' }) + `<path class="f65-ld" d="M195 30 L${cx} ${cy - 24}"/>` + T(195, 380, ['Tríada hepática:', 'vénula porta + arteriola hepática + conducto biliar'], { c: 'm' }) + T(195, 424, 'seis vértices, seis tríadas', { c: 'm' });
          sv.innerHTML = svgW(N ? 390 : 600, N ? 440 : 313, 'Lobulillo hexagonal: rama de la vena hepática en el centro y una tríada hepática en cada uno de los seis vértices', g, N ? 0 : 22);
          lej.innerHTML = '<div class="legend"><span><i style="background:var(--accent-ink)"></i>vénula porta</span><span><i style="background:var(--crit)"></i>arteriola hepática</span><span><i style="background:var(--ok)"></i>conducto biliar</span></div>';
          upd = null;
        } else {
          let ell, z, vein, tri, bar;
          const op = zon;
          if (!N) {
            const cx = 300, cy = 165, rx = 200, ry = 95;
            const bands = [[3, -200, -130], [2, -130, -60], [1, -60, 60], [2, 60, 130], [3, 130, 200]];
            g += `<defs><clipPath id="f65-ac"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath><linearGradient id="f65-gr" x1="0" x2="1"><stop offset="0" style="stop-color:var(--muted)"/><stop offset=".5" style="stop-color:var(--crit)"/><stop offset="1" style="stop-color:var(--muted)"/></linearGradient></defs>`;
            g += '<g clip-path="url(#f65-ac)">';
            ['1', '2', '3'].forEach((zz) => { g += `<g class="f65-z z${zz} ${zon === +zz ? 'sel' : ''}" data-z="${zz}" role="button" tabindex="0" aria-label="Zona ${zz}">${bands.filter((b) => b[0] === +zz).map((b) => `<rect x="${cx + b[1]}" y="0" width="${b[2] - b[1]}" height="340"/>`).join('')}</g>`; });
            g += `</g><ellipse class="f65-el" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
            bands.forEach((b) => { g += T(cx + (b[1] + b[2]) / 2, cy + 8, String(b[0]), { s: 22, c: 'b' }); });
            [100, 500].forEach((x, i) => { g += `<circle class="f65-tv" cx="${x}" cy="${cy}" r="18"/>`; });
            g += T(88, 216, ['Rama terminal', 'de la vena hepática'], { c: 'b' }) + triad(300, 70) + triad(300, 260) + T(322, 50, 'Dos tríadas portales (puntos medios de los bordes laterales)', { a: 'start', c: 'm' });
            g += `<rect class="f65-gbar" x="100" y="288" width="400" height="16" rx="4" style="fill:url(#f65-gr)"/>` + T(100, 322, 'O₂ bajo', { a: 'start', c: 'm' }) + T(300, 322, 'O₂ alto', { c: 'm' }) + T(500, 322, 'O₂ bajo', { a: 'end', c: 'm' });
            g += '<g class="f65-p"></g>';
            defs = [[300, 70, 100, 165, 1], [300, 70, 500, 165, 1], [300, 260, 100, 165, 1], [300, 260, 500, 165, 1]].map((p) => ({ n: 5, r: 4, sp: 0.5, f: (u) => [p[0] + (p[2] - p[0]) * u, p[1] + (p[3] - p[1]) * Math.sin(u * Math.PI / 2)], st: mixc }));
            sv.innerHTML = svgW(600, 299, 'Ácino elíptico: dos tríadas portales en el centro, venas terminales en los extremos; zonas 3-2-1-2-3', g, 36);
          } else {
            const cx = 215, cy = 200, rx = 95, ry = 160;
            const bands = [[3, -160, -120], [2, -120, -60], [1, -60, 60], [2, 60, 120], [3, 120, 160]];
            g += `<defs><clipPath id="f65-ac"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath><linearGradient id="f65-gr" x1="0" x2="1"><stop offset="0" style="stop-color:var(--muted)"/><stop offset=".5" style="stop-color:var(--crit)"/><stop offset="1" style="stop-color:var(--muted)"/></linearGradient></defs>`;
            g += '<g clip-path="url(#f65-ac)">';
            ['1', '2', '3'].forEach((zz) => { g += `<g class="f65-z z${zz} ${zon === +zz ? 'sel' : ''}" data-z="${zz}" role="button" tabindex="0" aria-label="Zona ${zz}">${bands.filter((b) => b[0] === +zz).map((b) => `<rect x="0" y="${cy + b[1]}" width="390" height="${b[2] - b[1]}"/>`).join('')}</g>`; });
            g += `</g><ellipse class="f65-el" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
            bands.forEach((b) => { g += T(cx, cy + (b[1] + b[2]) / 2 + 8, String(b[0]), { s: 22, c: 'b' }); });
            [28, 372].forEach((y) => { g += `<circle class="f65-tv" cx="${cx}" cy="${y}" r="15"/>`; });
            g += T(238, 30, ['Rama terminal de la', 'vena hepática'], { a: 'start', c: 'b' }) + triad(120, 200) + triad(310, 200) + T(98, 232, ['portal', 'triad'], { a: 'end', c: 'm' }) + T(332, 232, ['portal', 'triad'], { a: 'start', c: 'm' });
            g += `<rect class="f65-gbar" x="40" y="396" width="310" height="16" rx="4" style="fill:url(#f65-gr)"/>` + T(40, 430, 'O₂ bajo', { a: 'start', c: 'm' }) + T(195, 430, 'O₂ alto', { c: 'm' }) + T(350, 430, 'O₂ bajo', { a: 'end', c: 'm' });
            g += '<g class="f65-p"></g>';
            defs = [[120, 200, 215, 28], [120, 200, 215, 372], [310, 200, 215, 28], [310, 200, 215, 372]].map((p) => ({ n: 5, r: 4, sp: 0.5, f: (u) => [p[0] + (p[2] - p[0]) * Math.sin(u * Math.PI / 2), p[1] + (p[3] - p[1]) * u], st: mixc }));
            sv.innerHTML = svgW(390, 445, 'Ácino elíptico vertical: tríadas portales en los bordes laterales, venas terminales en los extremos; zonas 3-2-1-2-3', g);
          }
          lej.innerHTML = [1, 2, 3].map((z) => `<button type="button" class="f65-lj ${zon === z ? 'sel' : ''}" data-z="${z}"><b>Zona ${z}</b> · ${ISL[z]}</button>`).join('');
          const gp = sv.querySelector('.f65-p');
          upd = mkParts(gp, defs); upd(t); gp.style.display = run ? '' : 'none';
        }
        sv.querySelectorAll('[data-z]').forEach(bagz); lej.querySelectorAll('[data-z]').forEach(bagz);
      };
      const bagz = (b) => {
        const f = () => { const k = b.dataset.z; run = false; rb.textContent = 'Iniciar flujo'; zon = k === 'tri' ? null : +k; render(); say(el, CAP[k]); };
        b.onclick = f; b.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } };
      };
      render();
      el.querySelectorAll('[data-m]').forEach((b) => { b.onclick = () => { mode = b.dataset.m; zon = null; run = false; basSec(el, 'm', mode); rb.hidden = mode !== 'asi'; rb.textContent = 'Iniciar flujo'; render(); say(el, CAP[mode]); }; });
      const zonla = (z) => { if (z !== zon) { zon = z; sv.querySelectorAll('.f65-z').forEach((g) => g.classList.toggle('sel', g.dataset.z === String(z))); lej.querySelectorAll('.f65-lj').forEach((g) => g.classList.toggle('sel', g.dataset.z === String(z))); say(el, CAP[z]); } };
      rb.onclick = () => {
        if (RM) { run = false; zonla(3); return; }
        run = !run; rb.textContent = run ? 'Detener' : 'Iniciar flujo';
        if (run) { t = 0; zon = null; const p = sv.querySelector('.f65-p'); if (p) p.style.display = ''; zonla(1); }
        else { const p = sv.querySelector('.f65-p'); if (p) p.style.display = 'none'; }
      };
      if (RM) return () => {};
      return ticker(el, (dt) => {
        if (!run || !upd) return;
        t += dt; upd(t);
        if (t >= 6) { run = false; rb.textContent = 'Iniciar flujo'; const p = sv.querySelector('.f65-p'); if (p) p.style.display = 'none'; zonla(3); return; }
        zonla(t < 2 ? 1 : t < 4 ? 2 : 3);
      });
    });
  };

  /* ============================================================
     6 · Sinüzoid, hepatosit kolonu, safra kanalikülü
     ============================================================ */
  VIZ.f65_sinuzoid = (el) => {
    let akis = true, mod = 'ikisi', sel = null, t = 0, upd = null;
    const CAP = {
      def: '<b>Disposición.</b> Los hepatocitos se organizan en columnas; dentro de la columna están los canalículos biliares y a ambos lados, los sinusoides hepáticos llenos de sangre. Toque un elemento o inicie el flujo: la sangre fluye desde la arteriola hepática y la vénula porta hacia la rama de la vena hepática, y la bilis fluye en sentido contrario. [[K1 s. 297]]',
      hep: '<b>Hepatocito.</b> Constituye el 60% del hígado por masa y alrededor del 80% por volumen; se organiza en columnas y realiza una amplia gama de funciones metabólicas, de síntesis y exocrinas. [[K1 s. 297]]',
      kan: '<b>Canalículo biliar.</b> Pequeño conducto dentro de la columna de hepatocitos; la bilis secretada por el hepatocito pasa por aquí a los conductillos biliares y después a los conductos biliares, y sale del hígado por el conducto hepático común. [[K1 s. 297]]',
      sin: '<b>Sinusoide hepático.</b> Espacio lleno de sangre a ambos lados de las columnas de hepatocitos; la sangre fluye desde la arteriola hepática y la vénula porta hacia una rama de la vena hepática. [[K1 s. 297]]',
      fen: '<b>Pared del sinusoide.</b> Las células de revestimiento tienen fenestraciones muy grandes y carecen de uniones estrechas; por eso la pared es muy permeable. [[K1 s. 297]]',
      per: '<b>Espacio perisinusoidal.</b> Los nutrientes, los fármacos y las toxinas de la sangre se filtran a través de las células de revestimiento sinusoidal hasta este espacio, donde entran en contacto con los hepatocitos. [[K1 s. 297]]',
      kup: '<b>Célula de Kupffer.</b> Macrófago especializado que tapiza la pared del sinusoide; destruye las bacterias y las sustancias extrañas de la sangre venosa procedente del tubo digestivo y retira de la circulación los eritrocitos y leucocitos envejecidos. [[K1 s. 297]]',
      art: '<b>Arteriola hepática.</b> Aporta sangre rica en oxígeno al sinusoide. [[K1 s. 297]]',
      pv: '<b>Vénula porta.</b> Aporta al sinusoide sangre de los órganos abdominales, pobre en oxígeno pero rica en nutrientes. [[K1 s. 297]]',
      hv: '<b>Vénula hepática.</b> La sangre que sale de los sinusoides desemboca por aquí en una rama de la vena hepática; es el extremo de salida del flujo sanguíneo. [[K1 s. 297]]',
    };
    const LEJ = [['art', 'Arteriola hepática', 'var(--crit)'], ['pv', 'Vénula porta', 'var(--accent-ink)'], ['sin', 'Sinusoide hepático', 'var(--accent-soft)'], ['fen', 'Fenestraciones (sin uniones estrechas)', 'var(--accent-ink)'], ['per', 'Espacio perisinusoidal', 'var(--chip)'], ['hep', 'Columna de hepatocitos · ≈80% del volumen, 60% de la masa', 'var(--paper)'], ['kan', 'Canalículo biliar', 'var(--ok)'], ['kup', 'Célula de Kupffer · 10% de la masa, macrófago especializado', 'var(--warn)'], ['hv', 'Vénula hepática', 'var(--muted)']];
    return kur(el, (m) => {
      const N = m === 'n';
      el.innerHTML = `<div class="btn-row f65-ctl"><button type="button" class="btn ghost" data-ak aria-pressed="${akis}">${akis ? 'Detener flujo' : 'Iniciar flujo'}</button>${seg('Flujo mostrado', 'a', [['kan', 'Sangre'], ['safra', 'Bilis'], ['ikisi', 'Ambos']], mod)}</div><div class="f65-sv"></div>
        <div class="f65-lej">${LEJ.map(([k, l, c]) => `<button type="button" class="f65-lj" data-id="${k}"><i class="d" style="background:${c}"></i>${l}</button>`).join('')}</div>
        <p class="f65-not">Vía biliar: canalículo → conductillo biliar → conducto biliar → conducto hepático común (en sentido contrario a la sangre, hacia la tríada portal).</p>
        <p class="f65-not">Otras células no parenquimatosas: células de revestimiento sinusoidal, células perisinusoidales, células epiteliales de las vías biliares.</p>`;
      const sv = el.querySelector('.f65-sv');
      const CU0 = N ? 110 : 120, NC = N ? 3 : 5, CU1 = CU0 + NC * 70 + (NC - 1) * 6, L = CU1 - CU0;
      const SU1 = N ? 410 : 566, HV0 = SU1 + 6, HV1 = HV0 + (N ? 40 : 48), VT = N ? 30 : 54, VB = N ? 270 : 252;
      const P = N ? (u, v) => [v + 45, u] : (u, v) => [u, v];
      const R = (u0, v0, u1, v1) => { const a = P(u0, v0), b = P(u1, v1); return `x="${Math.min(a[0], b[0])}" y="${Math.min(a[1], b[1])}" width="${Math.abs(b[0] - a[0])}" height="${Math.abs(b[1] - a[1])}"`; };
      const TT = (u, v, s, o) => { const p = P(u, v); return T(p[0], p[1], s, o); };
      const star = (u, v) => { const pts = []; for (let i = 0; i < 12; i++) { const r = i % 2 ? 9 : 15, a = i * Math.PI / 6; const p = P(u + r * Math.cos(a), v + r * Math.sin(a)); pts.push(p.map((q) => q.toFixed(1)).join(',')); } return `<polygon points="${pts.join(' ')}"/>`; };
      const grp = (id, inner) => `<g class="f65-e" data-id="${id}" role="button" tabindex="0">${inner}</g>`;
      const kupU = [CU0 + L * 0.25, CU0 + L * 0.72];
      let g = '';
      g += grp('sin', `<rect class="f65-sinz" ${R(66, 60, SU1, 105)} rx="4"/><rect class="f65-sinz" ${R(66, 195, SU1, 240)} rx="4"/>`);
      g += grp('per', `<rect class="f65-pr" ${R(CU0 - 4, 105, CU1 + 4, 115)}/><rect class="f65-pr" ${R(CU0 - 4, 185, CU1 + 4, 195)}/>`);
      g += grp('fen', [105, 195].map((v) => { const a = P(70, v), b = P(SU1 - 4, v); return `<line class="f65-fn" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`; }).join(''));
      g += grp('hep', Array.from({ length: NC }, (_, i) => `<rect class="f65-hc" ${R(CU0 + i * 76, 115, CU0 + i * 76 + 70, 185)} rx="10"/>`).join(''));
      g += grp('kan', `<rect class="f65-cn2" ${R(CU0 - 22, 146, CU1, 154)} rx="3"/>`);
      g += grp('hv', `<rect class="f65-hvv" ${R(HV0, 60, HV1, 240)} rx="6"/>`);
      g += grp('art', `<rect class="f65-ta" ${R(8, 64, 70, 78)} rx="5"/>`) + grp('pv', `<rect class="f65-tp" ${R(8, 222, 70, 236)} rx="5"/>`);
      g += grp('kup', kupU.map((u) => `<g class="f65-kp">${star(u, 82)}</g>`).join('') + `<g class="f65-kp">${star(CU0 + L * 0.5, 218)}</g>`);
      g += TT(37, VT, 'arteriola', { c: 'b' }) + TT(37, VB, 'vénula porta', { c: 'b' }) + TT(CU0 + L * 0.25, VT - (N ? 0 : 0), 'Kupffer', { c: 'warn b' }) + TT(CU0 + L * 0.62, VT, 'fenestraciones', { c: 'b' }) + TT(SU1 - 50, VT, 'sinusoide', { c: 'b' }) + TT(N ? CU1 + 20 : CU0 + L * 0.5, N ? 150 : 274, 'columna de hepatocitos', { c: 'b' }) + TT(N ? 40 : 62, 150, 'canalículo biliar', { c: 'ok b' }) + TT(N ? CU1 + 56 : CU1 + 37, N ? 144 : 144, ['espacio', 'perisinusoidal'], { c: 'm' }) + TT(N ? 480 : (HV0 + HV1) / 2, N ? 150 : VB, 'vénula hepática', { c: 'b' });
      g += '<g class="f65-pk"></g><g class="f65-pn"></g><g class="f65-pb"></g>';
      sv.innerHTML = svgW(N ? 390 : 640, N ? 510 : 258, 'Columna de hepatocitos con sinusoides fenestrados a ambos lados; la sangre fluye de la arteriola hepática y la vénula porta a la vénula hepática, y la bilis fluye del canalículo en sentido contrario', g, N ? 0 : 36);
      const vur = () => sv.querySelectorAll('.f65-e').forEach((e) => e.classList.toggle('dim', sel !== null && e.dataset.id !== sel));
      const lj = () => el.querySelectorAll('.f65-lj[data-id]').forEach((b) => b.classList.toggle('sel', b.dataset.id === sel));
      const pick = (id) => { sel = sel === id ? null : id; vur(); lj(); say(el, sel ? CAP[sel] : CAP.def); };
      sv.querySelectorAll('.f65-e').forEach((e) => { e.onclick = () => pick(e.dataset.id); e.onkeydown = (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(e.dataset.id); } }; });
      el.querySelectorAll('.f65-lj[data-id]').forEach((b) => { b.onclick = () => pick(b.dataset.id); });
      vur(); lj();
      // parçacıklar
      const U1 = HV1 - 6, nP = N ? 5 : 7;
      const gk = sv.querySelector('.f65-pk'), gn = sv.querySelector('.f65-pn'), gb = sv.querySelector('.f65-pb');
      const clr = (x) => Math.max(0, Math.min(100, x));
      const upK = mkParts(gk, [
        { n: nP, r: 3.5, sp: 0.1, f: (u) => P(8 + (U1 - 8) * u, 72), st: (u) => `fill:color-mix(in srgb, var(--crit) ${clr(100 - ((8 + (U1 - 8) * u - 66) / 230) * 100)}%, var(--accent-ink))` },
        { n: nP, r: 3.5, sp: 0.1, f: (u) => P(8 + (U1 - 8) * u, 229), cls: 'f65-pp' },
      ]);
      const upB = mkParts(gb, [{ n: nP, r: 3, sp: 0.09, f: (u) => P(CU1 - 4 - (CU1 - CU0 + 70) * u, 150), cls: 'f65-ps' }]);
      const nut = Array.from({ length: 5 }, (_, k) => ({ c: mk('circle', { r: 2.6, class: 'f65-pnu' }, gn), k }));
      const bak = mk('circle', { r: 3.2, class: 'f65-pnu' }, gn);
      upd = (tm) => {
        upK(tm); upB(tm);
        nut.forEach(({ c, k }) => {
          const tt = (tm + k * 0.5) % 2.6, up = k % 2 === 0, u = CU0 + 25 + ((k * 83) % (L - 50));
          const v = up ? lerp(105, 111, clamp(tt / 0.5, 0, 1)) : lerp(195, 189, clamp(tt / 0.5, 0, 1));
          const p = P(u, v); c.setAttribute('cx', p[0]); c.setAttribute('cy', p[1]);
          c.setAttribute('opacity', (tt < 0.5 ? tt / 0.5 : Math.max(0, 1 - (tt - 0.5) / 2)).toFixed(2));
        });
        const b4 = tm % 4, p = P(kupU[0] - 70 + 62 * clamp(b4 / 2, 0, 1), 76);
        bak.setAttribute('cx', p[0]); bak.setAttribute('cy', p[1]); bak.setAttribute('opacity', b4 < 2 ? 1 : b4 < 2.3 ? (1 - (b4 - 2) / 0.3).toFixed(2) : 0);
      };
      const modu = () => { gk.style.display = mod === 'safra' ? 'none' : ''; gn.style.display = mod === 'safra' ? 'none' : ''; gb.style.display = mod === 'kan' ? 'none' : ''; };
      modu(); upd(t);
      el.querySelectorAll('[data-a]').forEach((b) => { b.onclick = () => { mod = b.dataset.a; basSec(el, 'a', mod); modu(); upd(t); }; });
      const ak = el.querySelector('[data-ak]');
      ak.onclick = () => { akis = !akis; ak.setAttribute('aria-pressed', String(akis)); ak.textContent = akis ? 'Detener flujo' : 'Iniciar flujo'; };
      if (RM) { ak.hidden = true; return () => {}; }
      return ticker(el, (dt) => { if (akis) { t += dt; upd(t); } });
    });
  };

  /* ============================================================
     7 · Halotan: iki yol, iki hepatit
     ============================================================ */
  VIZ.f65_halotan = (el) => {
    let view = 'hal', step = 1;
    const CAP = {
      hip: '<b>Lesión hipóxica.</b> Por su lejanía de la tríada portal, los hepatocitos de la zona 3 son los más sensibles a la lesión hipóxica; en la sepsis grave con disfunción hepática se encuentra con frecuencia necrosis centrolobulillar en la biopsia hepática. [[K1 s. 297–298]]',
      ilac: '<b>Metabolismo de fármacos.</b> La zona 3 es el principal lugar del metabolismo de fármacos; los metabolitos tóxicos generados por el sistema del citocromo P450 lesionan los hepatocitos locales y, en la sobredosis de paracetamol, el metabolito tóxico NAPQI se acumula en esta zona. [[K1 s. 298]]',
      1: '<b>Vía oxidativa.</b> El halotano se degrada en las zonas 2 y 3 por el citocromo P450, sobre todo por la vía oxidativa; el producto es el ácido trifluoroacético. Recorra paso a paso la vía reductiva y la vía del tipo II. [[K1 s. 298]]',
      2: '<b>Dos vías.</b> La mayor parte del metabolismo es oxidativa; una pequeña parte sigue la vía reductiva, que se ve favorecida en el ambiente relativamente hipóxico de la zona 3. [[K1 s. 298]]',
      3: '<b>Hepatitis por halotano de tipo I.</b> Los radicales libres producidos por la vía reductiva lesionan los hepatocitos; el resultado es una elevación leve y transitoria de las enzimas hepáticas séricas tras la operación. [[K1 s. 298]]',
      4: '<b>Formación de hapteno.</b> Los metabolitos trifluoroacetilados se unen en la zona 3 a proteínas de los hepatocitos y forman un complejo hapteno-proteína que estimula el sistema inmunitario. [[K1 s. 298]]',
      5: '<b>Hepatitis por halotano de tipo II.</b> Mecanismo autoinmune: los anticuerpos se dirigen contra los complejos hepatocito-metabolito y el resultado es una necrosis centrolobulillar extensa con insuficiencia hepática fulminante. Es infrecuente, pero su mortalidad es del 50%. [[K1 s. 298]]',
    };
    // kutu: [x,y,w,h] geniş; narrow [x,y,w,h] adım içi; s: görüneceği adım; k: ctx adımları (dar); st: stil
    const VIEWS = {
      hip: { n: 1, boxes: {
        b1: { t: ['Lejos de la tríada portal →', 'presión de oxígeno más baja'], s: 1, W: [260, 40, 360, 40], N: [10, 8, 370, 40] },
        b2: { t: ['hepatocitos más sensibles a la lesión hipóxica'], s: 1, W: [260, 104, 360, 28], N: [10, 70, 370, 28] },
        b3: { t: ['Sepsis grave + disfunción hepática →', 'necrosis centrolobulillar en la biopsia'], s: 1, st: 'crit', W: [260, 160, 360, 44], N: [10, 120, 370, 44] },
      }, ar: [['b1', 'b2'], ['b2', 'b3']] },
      ilac: { n: 1, boxes: {
        d1: { t: ['fármaco'], s: 1, W: [300, 20, 120, 26], N: [135, 8, 120, 26] },
        d2: { t: ['citocromo P450', '(zona 3)'], s: 1, W: [280, 72, 160, 40], N: [115, 58, 160, 40] },
        d3: { t: ['metabolito inocuo'], s: 1, st: 'ok', W: [260, 144, 170, 28], N: [10, 122, 180, 28] },
        d4: { t: ['metabolito tóxico →', 'lesión de hepatocitos locales'], s: 1, st: 'crit', W: [450, 144, 170, 40], N: [200, 122, 180, 40] },
        d5: { t: ['Sobredosis de paracetamol →', 'NAPQI se acumula en zona 3'], s: 1, st: 'warn', W: [300, 216, 280, 40], N: [10, 184, 370, 40] },
      }, ar: [['d1', 'd2'], ['d2', 'd3'], ['d2', 'd4']] },
      hal: { n: 5, boxes: {
        H: { t: ['Halotano'], s: 1, W: [250, 6, 180, 26], N: [105, 8, 180, 26] },
        P: { t: ['Zonas 2 y 3 · citocromo P450'], s: 1, k: [2], W: [250, 46, 180, 26], N: [105, 56, 180, 26], N2: [105, 8, 180, 26] },
        O: { t: ['oxidativa · mayoría', '→ ácido trifluoroacético'], s: 2, k: [4], W: [250, 92, 180, 38], N: [10, 56, 180, 38], N4: [105, 8, 180, 38] },
        R: { t: ['reductiva · pequeña cantidad'], s: 2, k: [3], W: [450, 92, 180, 38], N: [200, 56, 180, 38], N3: [200, 8, 180, 38] },
        W: { t: ['la hipoxia relativa de la zona 3', 'favorece esta vía'], s: 2, st: 'warn', W: [450, 134, 180, 38], N: [200, 102, 180, 38] },
        FR: { t: ['radicales libres'], s: 3, W: [450, 188, 180, 26], N: [105, 62, 180, 26] },
        HH: { t: ['lesión de hepatocitos'], s: 3, st: 'crit', W: [450, 228, 180, 26], N: [105, 106, 180, 26] },
        T1: { t: ['Hepatitis por halotano de tipo I', 'elevación leve y transitoria', 'de enzimas hepáticas tras la operación'], s: 3, st: 'critsoft', W: [450, 268, 180, 54], N: [10, 150, 370, 52] },
        M: { t: ['metabolitos trifluoroacetilados'], s: 4, W: [250, 146, 180, 26], N: [105, 62, 180, 26] },
        B: { t: ['se unen en la zona 3', 'a proteínas de hepatocitos'], s: 4, W: [250, 188, 180, 38], N: [105, 106, 180, 38] },
        HP: { t: ['complejo hapteno-proteína'], s: 4, W: [250, 240, 180, 26], N: [105, 158, 180, 26] },
        IM: { t: ['se estimula el sistema inmunitario'], s: 4, k: [5], W: [250, 280, 180, 26], N: [105, 202, 180, 26], N5: [105, 8, 180, 26] },
        AB: { t: ['los anticuerpos atacan los', 'complejos hepatocito-metabolito'], s: 5, W: [250, 320, 180, 38], N: [105, 62, 180, 38] },
        NK: { t: ['Necrosis centrolobulillar extensa ·', 'insuficiencia hepática fulminante'], s: 5, st: 'crit', W: [250, 372, 180, 40], N: [10, 118, 370, 40] },
        RZ: { t: ['infrecuente · mortalidad 50%'], s: 5, st: 'rozet', W: [450, 378, 180, 28], N: [105, 172, 180, 28] },
      }, ar: [['H', 'P', 1], ['P', 'O', 2], ['P', 'R', 2], ['W', 'FR', 3, 'R'], ['FR', 'HH', 3], ['HH', 'T1', 3], ['O', 'M', 4], ['M', 'B', 4], ['B', 'HP', 4], ['HP', 'IM', 4], ['IM', 'AB', 5], ['AB', 'NK', 5]] },
    };
    VIEWS.hal.boxes.M.s = 4;
    return kur(el, (m) => {
      const N = m === 'n';
      const V = () => VIEWS[view], nSteps = () => V().n;
      el.innerHTML = `<div class="f65-ctl">${seg('Vista', 'v', [['hip', 'Lesión hipóxica'], ['ilac', 'Metabolismo de fármacos'], ['hal', 'Halotano']], view)}</div>
        <div class="stepper-lite f65-st" ${view === 'hal' ? '' : 'hidden'}><button type="button" class="btn ghost" data-g>◀ Atrás</button><span class="f65-dots" aria-hidden="true"></span><button type="button" class="btn ghost" data-i>Adelante ▶</button></div><div class="f65-sv"></div>`;
      const sv = el.querySelector('.f65-sv'), stp = el.querySelector('.f65-st');
      const pos = (b, st) => {
        if (!N) return b.W;
        return b['N' + st] || b.N;
      };
      const render = () => {
        const vw = V();
        const ids = Object.keys(vw.boxes).filter((id) => {
          const b = vw.boxes[id];
          return N ? (b.s === step || (b.k && b.k.includes(step))) : b.s <= step;
        });
        // zon 3 hasar düzeyi
        let hasar = 0;
        if (view === 'hip') hasar = 1; else if (view === 'ilac') hasar = 0.5; else if (view === 'hal') hasar = step >= 5 ? 1 : step === 3 ? 0.5 : 0;
        const ax = N ? 0 : 20, ay = N ? 0 : 0;
        let g = '';
        // asinus şeridi
        if (!N) {
          const cx = 130, cy = 215, rx = 105, ry = 72, bd = [[3, -105, -65], [2, -65, -30], [1, -30, 30], [2, 30, 65], [3, 65, 105]];
          g += `<defs><clipPath id="f65-hc"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath><pattern id="f65-hs" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" style="stroke:var(--crit);stroke-width:2.2"/></pattern><marker id="f65-hm" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L8 4 L0 8 Z" style="fill:var(--muted)"/></marker></defs>`;
          g += T(130, 120, ['Ácino · zona 3', 'contigua a la vena terminal'], { c: 'b' }) + '<g clip-path="url(#f65-hc)">';
          bd.forEach((b) => { g += `<rect class="f65-az z${b[0]}" x="${cx + b[1]}" y="0" width="${b[2] - b[1]}" height="340"/>`; if (b[0] === 3 && hasar) g += `<rect x="${cx + b[1]}" y="0" width="${b[2] - b[1]}" height="340" class="f65-hs" style="opacity:${hasar === 1 ? 1 : 0.45}" fill="${hasar === 1 ? 'var(--crit-soft)' : 'url(#f65-hs)'}"/>`; });
          g += `</g><ellipse class="f65-el" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
          if (hasar) g += `<ellipse class="f65-z3f" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" clip-path="none" style="fill:none"/>`;
          bd.forEach((b) => { g += T(cx + (b[1] + b[2]) / 2, cy + 7, String(b[0]), { s: 18, c: b[0] === 3 && hasar ? 'crit b' : 'b' }); });
          if (view === 'hip') g += `<path class="f65-ok" d="M130 306 L222 306" marker-end="url(#f65-hm)"/>` + T(130, 326, 'la presión de oxígeno desciende →', { c: 'm' });
        } else {
          const x0 = 15, w = [65, 75, 80, 75, 65], zz = [3, 2, 1, 2, 3];
          g += `<defs><pattern id="f65-hs" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" style="stroke:var(--crit);stroke-width:2.2"/></pattern><marker id="f65-hm" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L8 4 L0 8 Z" style="fill:var(--muted)"/></marker></defs>` + T(195, 16, 'Ácino · zona 3 contigua a la vena terminal', { c: 'b' });
          let x = x0;
          zz.forEach((z, i) => { g += `<rect class="f65-az z${z}" x="${x}" y="26" width="${w[i]}" height="46" ${i === 0 ? 'rx="22"' : ''}/>`; if (z === 3 && hasar) g += `<rect x="${x}" y="26" width="${w[i]}" height="46" fill="${hasar === 1 ? 'var(--crit-soft)' : 'url(#f65-hs)'}" style="opacity:${hasar === 1 ? 1 : 0.45}"/>`; g += T(x + w[i] / 2, 56, String(z), { s: 18, c: z === 3 && hasar ? 'crit b' : 'b' }); x += w[i]; });
          g += `<rect class="f65-el2" x="${x0}" y="26" width="360" height="46" rx="14"/>`;
          if (view === 'hip') g += T(195, 90, 'la presión de oxígeno desciende hacia los extremos', { c: 'm' });
        }
        // kutular
        const oy = N ? 100 : 0, ox = N ? 0 : 0;
        const rect = {};
        ids.forEach((id) => {
          const b = vw.boxes[id], p = pos(b, step), dim = N ? (b.s !== step) : (b.s < step && view === 'hal');
          rect[id] = [p[0] + ox, p[1] + oy, p[2], p[3]];
          const cl = 'f65-bx ' + (b.st || '') + (dim ? ' dim' : '') + (b.s === step || view !== 'hal' ? ' yeni' : '');
          g += `<g class="${cl}"><rect x="${p[0] + ox}" y="${p[1] + oy}" width="${p[2]}" height="${p[3]}" rx="8"/>${T(p[0] + ox + p[2] / 2, p[1] + oy + p[3] / 2 - (b.t.length - 1) * 6.5 + 4, b.t, { c: b.st === 'rozet' ? '' : '' })}</g>`;
        });
        // oklar
        vw.ar.forEach((a) => {
          const A = rect[a[0]] || (N && a[3] && rect[a[3]]), B = rect[a[1]]; if (!A || !B) return;
          const ax1 = A[0] + A[2] / 2, ay1 = A[1] + A[3], bx = B[0] + B[2] / 2, by = B[1];
          const my = (ay1 + by) / 2;
          const d = ax1 === bx ? `M${ax1} ${ay1} L${bx} ${by - 1}` : `M${ax1} ${ay1} L${ax1} ${my} L${bx} ${my} L${bx} ${by - 1}`;
          const yeni = view !== 'hal' || a[2] === step || N;
          g += `<path class="f65-ay ${yeni ? 'yeni' : ''}" pathLength="1" d="${d}" marker-end="url(#f65-hm)"/>`;
        });
        const tall = Math.max(...Object.values(rect).map((r) => r[1] + r[3]));
        sv.innerHTML = svgW(N ? 390 : 640, N ? tall + 16 : Math.max(340, tall + 16), 'Zona 3 y metabolismo del halotano', g);
        stp.hidden = view !== 'hal';
        const dots = el.querySelector('.f65-dots'); dots.innerHTML = [1, 2, 3, 4, 5].map((i) => `<i class="${i === step ? 'on' : i < step ? 'ok' : ''}"></i>`).join('') + `<span>${step}/5</span>`;
        el.querySelector('[data-g]').disabled = step <= 1; el.querySelector('[data-i]').disabled = step >= 5;
      };
      const git = (s) => { step = clamp(s, 1, 5); render(); say(el, CAP[step]); };
      render();
      el.querySelectorAll('[data-v]').forEach((b) => { b.onclick = () => { view = b.dataset.v; step = 1; basSec(el, 'v', view); render(); say(el, view === 'hal' ? CAP[1] : CAP[view]); }; });
      el.querySelector('[data-g]').onclick = () => git(step - 1);
      el.querySelector('[data-i]').onclick = () => git(step + 1);
      return () => {};
    });
  };
})();
