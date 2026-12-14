(() => {
  'use strict';
  const VIZ = window.VIZ;
  const orta = {a:'middle'};
  const kucuk = {c:'k'};
  const sec = (id, ad, liste) => ({id, ad, liste:liste.map(([d, a]) => ({d, ad:a}))});
  const seri = (n, f) => Array.from({length:n + 1}, (_, i) => f(i / n));
  const yol = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w ?? 2};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:${o.uc || 'round'}${o.kesik ? ';stroke-dasharray:6 5' : ''}"/>`;
  const alan = (S, x, y, w, h, renk, op = 1) => `<rect x="${S.f(x)}" y="${S.f(y)}" width="${S.f(Math.max(0, w))}" height="${S.f(Math.max(0, h))}" rx="3" style="fill:${S.renk(renk)};opacity:${op}"/>`;
  const kapali = (S, p) => S.d(p) + 'Z';
  const gauss = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s));
  const sinir = (v, a, b) => Math.min(b, Math.max(a, v));
  /* İz çizimi: bütün iz soluk, imlece kadar olan kısım koyu */
  function iz(S, f, a, b, X, Y, imlec, o = {}) {
    const tum = seri(160, u => { const x = a + (b - a) * u; return [X(x), Y(f(x))]; });
    let s = S.cizgi(tum, {renk:o.renk || 'basic', w:o.w || 2.4, soluk:imlec < b});
    if (imlec < b && imlec > a) s += S.cizgi(seri(120, u => { const x = a + (imlec - a) * u; return [X(x), Y(f(x))]; }), {renk:o.renk || 'basic', w:o.w || 2.4});
    return s;
  }
  function yEkseni(S, x, Y, adimlar, o = {}) {
    return adimlar.map(v => `<line x1="${S.f(x)}" x2="${S.f(o.x1)}" y1="${S.f(Y(v))}" y2="${S.f(Y(v))}" class="sk-izgara"/>` +
      S.t(o.sag ? o.x1 + 6 : x - 6, Y(v) + 5, String(v), {a:o.sag ? 'start' : 'end', c:'k m'})).join('');
  }

  /* ---------- 1) Çevrim ölçütü: basınç, akım ve hacim izleri ---------- */
  VIZ.yb05c_cevrim = el => SEKIL.sahne(el, {
    baslik:'Cycling criterion', vb:[640,332], vbDar:[360,372], hareket:true, sure:5,
    secenek:sec('k', 'Cycling criterion', [ ['z','Time'],['h','Volume'],['b','Pressure'],['a','Flow'] ]),
    ciz(S, t, p) {
      const T = 3, k = p.k, akim = k === 'a', tau = 0.55, te = 0.42;
      const Ti = akim ? tau * Math.log(4) : 1;
      const V = u => u < Ti ? (akim ? (1 - Math.exp(-u / tau)) / (1 - Math.exp(-Ti / tau)) : u / Ti) : Math.exp(-(u - Ti) / te);
      const F = u => u < Ti ? (akim ? Math.exp(-u / tau) : Math.min(1, u / 0.04)) : -1.05 * Math.exp(-(u - Ti) / te);
      const P = u => u < Ti ? (akim ? 1 - Math.exp(-u / 0.05) : 0.32 * Math.min(1, u / 0.04) + 0.68 * u / Ti) : 0.95 * Math.exp(-(u - Ti) / 0.1);
      const dar = S.dar, x0 = dar ? 16 : 96, x1 = S.w - 18;
      const ust = dar ? 62 : 46, h = dar ? 60 : 62, ara = dar ? 40 : 28;
      const satir = [
        {ad:'Pressure', f:P, min:-0.08, max:1.12},
        {ad:'Flow', f:F, min:-1.15, max:1.15},
        {ad:'Volume', f:V, min:-0.06, max:1.12}
      ];
      const vurgu = {z:-1, h:2, b:0, a:1}[k];
      const X = u => x0 + (x1 - x0) * u / T;
      const imlec = Math.min(T, t / 4.2 * T);
      const alt = ust + 3 * h + 2 * ara;
      let s = alan(S, X(0), ust - 10, X(Ti) - X(0), alt - ust + 20, 'accent-soft', 0.45);
      s += S.t((X(0) + X(Ti)) / 2, dar ? 20 : ust - 20, 'Inspiration', {a:'middle', c:'k b'}) + S.t((X(Ti) + x1) / 2, dar ? 20 : ust - 20, 'Expiration', {a:'middle', c:'k m'});
      satir.forEach((r, i) => {
        const yi = ust + i * (h + ara), Y = v => yi + h * (1 - (v - r.min) / (r.max - r.min));
        s += S.cizgi([ [x0, Y(0)],[x1, Y(0)] ], {renk:'line', w:1});
        s += S.cizgi([ [x0, yi - 4],[x0, yi + h + 4] ], {renk:'muted', w:1.4});
        s += dar ? S.t(x0 + 4, yi - 6, r.ad, {c:'k b', renk:i === vurgu ? 'accent' : 'ink'}) : S.t(x0 - 10, yi + h / 2 + 5, r.ad, {a:'end', c:i === vurgu ? 'b' : 'k', renk:i === vurgu ? 'accent' : 'ink'});
        s += iz(S, r.f, 0, T, X, Y, imlec, {renk:i === vurgu ? 'accent' : 'basic', w:i === vurgu ? 3.2 : 2.2});
        let esik = null, ad = '';
        if (k === 'h' && i === 2) { esik = 1; ad = 'target Vₜ'; }
        if (k === 'b' && i === 0) { esik = 1; ad = 'threshold pressure'; }
        if (k === 'a' && i === 1) { esik = 0.25; ad = '25% × peak flow'; }
        if (esik != null) s += S.cizgi([ [x0, Y(esik)],[x1, Y(esik)] ], {renk:'clin', w:1.6, kesik:true}) + S.t(x1, Y(esik) - 6, ad, {a:'end', c:'k b', renk:'clin'});
      });
      s += S.ok([ [x0, alt + 12],[x1, alt + 12] ], {renk:k === 'z' ? 'accent' : 'muted', w:k === 'z' ? 2.6 : 1.4});
      s += S.t(x1, alt + 32, 'Time', {a:'end', c:'k m'});
      if (k === 'z') s += S.cizgi([ [X(Ti), alt + 4],[X(Ti), alt + 20] ], {renk:'accent', w:2.6}) + S.t(X(Ti) - 8, alt + 32, 'set Tᵢ elapsed', {a:'end', c:'k b', renk:'accent'});
      if (imlec >= Ti) s += S.cizgi([ [X(Ti), ust - 8],[X(Ti), alt + 8] ], {renk:'clin', w:2, kesik:true}) + S.rozet(X(Ti) + (dar ? 40 : 46), alt + 30, 'cycling', {dolgu:'clin-soft', renk:'clin'});
      if (imlec < T) s += S.cizgi([ [X(imlec), ust - 6],[X(imlec), alt + 6] ], {renk:'ink', w:1, soluk:true});
      return s;
    },
    metin:p => ({
      z:'In time cycling, expiration begins once the set time has elapsed from the start of inspiration. At constant flow, tidal volume is the product of inspiratory time and flow, so lengthening the time increases the volume. [[K7 s. 2533]]',
      h:'In volume cycling, inspiration ends once the target volume has been delivered. If the secondary pressure limit is exceeded earlier, the breath ends before reaching the target volume. [[K7 s. 2533]]',
      b:'In pressure cycling, inspiration ends when circuit pressure reaches the threshold. A large leak can prevent the threshold from being reached, whereas a sudden rise in resistance, a fall in compliance or kinking of the circuit leads to early cycling and a low volume. [[K7 s. 2533]]',
      a:'In flow cycling, pressure is held constant. Expiration begins when flow falls to a threshold, usually 25% of the initial peak flow. [[K7 s. 2534]]'
    })[p.k]
  });

  /* ---------- 2) Yüksek frekans ventilasyonu: trakeada gaz hareketi + frekans cetveli ---------- */
  VIZ.yb05c_frekans = el => SEKIL.sahne(el, {
    baslik:'High-frequency method', vb:[640,318], vbDar:[360,326], hareket:true, sure:20,
    secenek:sec('y', 'Method', [ ['p','Positive pressure'],['j','Jet'],['o','Oscillation'] ]),
    ciz(S, t, p) {
      const k = S.dar ? 0.56 : 1, y = p.y, dar = S.dar;
      const govde = 'M112 95 L440 95', ust = 'M440 95 Q505 95 600 42', alt = 'M440 95 Q505 95 600 150';
      let g = yol(S, govde, {renk:'muted', w:58, uc:'butt'}) + yol(S, ust, {renk:'muted', w:36, uc:'butt'}) + yol(S, alt, {renk:'muted', w:36, uc:'butt'});
      g += yol(S, govde, {renk:'basic-soft', w:52, uc:'butt'}) + yol(S, ust, {renk:'basic-soft', w:30, uc:'butt'}) + yol(S, alt, {renk:'basic-soft', w:30, uc:'butt'});
      for (let x = 132; x <= 428; x += 22) g += yol(S, `M${x} 68 Q${x + 7} 95 ${x} 122`, {renk:'line', w:3, op:0.75});
      g += `<ellipse cx="112" cy="95" rx="7" ry="29" style="fill:${S.renk('paper')};stroke:${S.renk('muted')};stroke-width:2"/>`;
      const nokta = (x, yy, r) => S.daire(x, yy, 4.5, {dolgu:r, renk:'paper', w:1.2});
      if (y === 'p') {
        const dx = 22 * Math.sin(2 * Math.PI * 1.1 * t);
        for (let i = 0; i < 10; i++) g += nokta(160 + i * 28 + dx, i % 2 ? 84 : 106, 'accent');
        g += yol(S, 'M30 95 L104 95', {renk:'muted', w:14}) + yol(S, 'M30 95 L104 95', {renk:'paper', w:9});
      } else if (y === 'o') {
        const faz = Math.sin(2 * Math.PI * 3 * t), px = 62 + 20 * faz;
        g += yol(S, 'M108 66 L18 66 L18 124 L108 124', {renk:'ink', w:2.4, dolgu:'paper'});
        g += alan(S, px - 5, 69, 10, 52, 'muted') + yol(S, `M${px - 5} 95 L4 95`, {renk:'ink', w:4});
        for (let i = 0; i < 10; i++) g += nokta(160 + i * 28 + 10 * Math.sin(2 * Math.PI * 3 * t - i * 0.25), i % 2 ? 84 : 106, 'accent');
        g += S.ok([ [250, 140],[330, 140] ], {renk:'accent', w:2, cift:true});
      } else {
        g += yol(S, 'M20 52 L96 52 Q118 52 126 70 L236 83', {renk:'ink', w:6}) + yol(S, 'M20 52 L96 52 Q118 52 126 70 L236 83', {renk:'paper', w:2.4});
        const faz = (t * 1.6) % 1;
        if (faz < 0.33) {
          const u = faz / 0.33;
          for (let m = 0; m < 6; m++) { const v = u - m * 0.1; if (v > 0) g += nokta(238 + v * 190, 85 + (m % 2) * 5, 'clin'); }
          for (let m = 0; m < 5; m++) { const v = sinir(u * 1.3 - m * 0.08, 0, 1); g += nokta(S.lerp(122 + m * 8, 300 + m * 16, v), S.lerp(100 + (m % 3) * 7, 92, v), 'accent'); }
        } else {
          const u = (faz - 0.33) / 0.67;
          for (let m = 0; m < 8; m++) g += nokta(430 - 280 * u + m * 14 - 50, m % 2 ? 84 : 106, 'accent');
        }
        g += yol(S, 'M335 66 L335 40', {renk:'ink', w:2}) + S.daire(335, 32, 9, {dolgu:'paper', renk:'ink'}) + yol(S, 'M335 32 L341 26', {renk:'clin', w:2});
        g += S.ok([ [238, 136],[335, 136] ], {renk:'clin', w:1.6, cift:true});
      }
      let s = `<g transform="scale(${k})">${g}</g>`;
      const L = (x, yy, yazi, o = {}) => S.t(x * k, yy * k + (o.dy || 0), yazi, {c:'k', ...o});
      if (y === 'p') s += L(300, 150, 'small tidal volume back and forth', {a:'middle', dy:dar ? 26 : 8});
      if (y === 'o') s += L(62, 150, 'piston', {a:'middle', dy:dar ? 22 : 6}) + L(290, 150, 'gas in two directions', {a:'middle', dy:dar ? 26 : 8});
      if (y === 'j') {
        s += L(290, 150, '≥5 cm: measurement', {a:'middle', dy:dar ? 26 : 8, renk:'clin'});
        if (!dar) s += L(20, 40, 'jet cannula') + L(352, 30, 'pressure measurement') + L(120, 140, 'entrained gas', {a:'middle', renk:'accent'});
      }
      if (!dar) s += L(560, 98, 'carina', {a:'middle', renk:'muted'});
      /* frekans cetveli (logaritmik) */
      const xa = dar ? 16 : 200, xb = S.w - 18;
      const LX = v => xa + (xb - xa) * (Math.log10(v) - 1) / (Math.log10(3000) - 1);
      const bant = [ ['Conventional',10,14,'-'],['Positive pressure',60,120,'p'],['Jet (2–10 Hz)',120,600,'j'],['Oscillation (3–50 Hz)',180,3000,'o'] ];
      bant.forEach(([ad, a, b, d], i) => {
        const etkin = d === y, ly = dar ? 132 + i * 38 : 196 + i * 24;
        const by = dar ? ly + 6 : ly - 11;
        s += alan(S, LX(a), by, Math.max(4, LX(b) - LX(a)), 13, etkin ? 'accent' : d === '-' ? 'line' : 'accent-soft', etkin ? 1 : 0.9);
        const yazi = `${ad} · ${a}–${b}/min`;
        s += dar ? S.t(xa, ly, yazi, {c:etkin ? 'k b' : 'k m'}) : S.t(xa - 10, ly, yazi, {a:'end', c:etkin ? 'k b' : 'k m'});
      });
      const ty = dar ? 290 : 286;
      s += S.cizgi([ [xa, ty],[xb, ty] ], {renk:'muted', w:1.4});
      [10, 30, 100, 300, 1000, 3000].forEach(v => { s += S.cizgi([ [LX(v), ty - 4],[LX(v), ty + 4] ], {renk:'muted', w:1.4}) + S.t(LX(v), ty + 20, String(v), {a:'middle', c:'k m'}); });
      if (!dar) s += S.t(xa - 10, ty + 20, 'breaths/min (log)', {a:'end', c:'k m'});
      return s;
    },
    metin:p => ({
      p:'In high-frequency positive-pressure ventilation, a small, conventional tidal volume is delivered 60–120 times per minute. Tidal volume is equal to or smaller than the anatomical dead space. [[K7 s. 2534]]',
      j:'In jet ventilation, high-pressure gas is delivered through a small cannula 120–600 times per minute, and gas entrained through the Bernoulli effect can increase tidal volume. So that entrainment does not distort the measurement, mean pressure is measured in the trachea at least 5 cm distal to the injector. [[K7 s. 2534–2535]]',
      o:'In oscillation, a driver, usually piston-shaped, moves gas back and forth 180–3000 times per minute, and gas moves in both directions in the airway. [[K7 s. 2534]]'
    })[p.y]
  });

  /* ---------- 3) Hava yolu: zaman çizelgesi (kan basıncı, tüp, stenoz riski) ---------- */
  VIZ.yb05c_havayolu = el => SEKIL.sahne(el, {
    baslik:'Stages of airway management', vb:[640,310], vbDar:[360,316],
    secenek:sec('e', 'Stage', [ ['0','Before'],['1','Transition'],['2','Prolonged support'] ]),
    ciz(S, t, p) {
      const k = S.w / 640, X = x => x * k, e = +p.e, dar = S.dar;
      const sinirlar = [30, 150, 250, 620];
      let s = alan(S, X(sinirlar[e]), 30, X(sinirlar[e + 1]) - X(sinirlar[e]), 266, 'accent-soft', 0.5);
      const basliklar = dar ? [ [30,'Before'],[150,'Intubation'],[400,'2 wk'],[500,'2–3 wk'] ] : [ [30,'Before'],[150,'Intubation'],[290,'Days'],[400,'2 weeks'],[500,'2–3 weeks'] ];
      basliklar.forEach(([x, ad]) => { s += S.t(X(x) + 3, 22, ad, {c:'k b'}) + S.cizgi([ [X(x), 28],[X(x), 296] ], {renk:'line', w:1, kesik:true}); });
      /* kan basıncı izi */
      const bp = x => {
        const faz = ((x - 30) / 13) % 1;
        const nabiz = Math.exp(-((faz - 0.18) ** 2) / 0.006) + 0.35 * Math.exp(-((faz - 0.5) ** 2) / 0.008);
        return 92 - 13 * nabiz - 30 * gauss(x, 172, 9) + 28 * gauss(x, 222, 11);
      };
      s += S.t(X(34), 46, 'Blood pressure', {c:'k m'});
      s += S.cizgi(seri(500, u => { const x = 30 + 590 * u; return [X(x), bp(x)]; }), {renk:e === 1 ? 'crit' : 'basic', w:2});
      s += S.t(X(185), 50, 'hypertension', {c:'k', renk:'crit'}) + S.t(X(232), dar ? 140 : 132, 'hypotension', {c:'k', renk:'crit'});
      /* hava yolu aracı */
      const by = 160;
      s += S.t(X(34), by - 6, 'Airway', {c:'k m'});
      s += S.kutu(X(150), by, X(500) - X(150), 20, {dolgu:'basic-soft', renk:'basic', r:10}) + (dar ? '' : S.t(X(325), by + 15, 'tracheal tube via mouth or nose', {a:'middle', c:'k b'}));
      s += S.kutu(X(500), by, X(620) - X(500), 20, {dolgu:'clin-soft', renk:'clin', r:10}) + (dar ? '' : S.t(X(560), by + 15, 'tracheostomy', {a:'middle', c:'k b'}));
      s += S.cizgi([ [X(262), by + 20],[X(262), by + 28] ], {renk:'clin', w:1.6});
      s += yol(S, `M${S.f(X(262))} ${by + 28} l8 8 l-8 8 l-8 -8 Z`, {renk:'clin', dolgu:e === 2 ? 'clin' : 'paper', w:1.6});
      s += S.ok([ [X(262), by + 44],[X(262), by + 53],[X(300), by + 53] ], {renk:'clin', w:1.6, kesik:true});
      s += S.kutu(X(300), by + 44, X(620) - X(300), 18, {dolgu:'paper', renk:'clin', r:9, kesik:true});
      s += S.t(X(310), by + 58, dar ? 'early tracheostomy' : '>2 weeks expected: early tracheostomy', {c:'k', renk:'clin'});
      /* subglottik stenoz riski */
      const ry = 290, risk = x => x < 400 ? 4 : 4 + 46 * sinir((x - 400) / 100, 0, 1) ** 1.4;
      s += S.cizgi([ [X(30), ry],[X(620), ry] ], {renk:'muted', w:1.2});
      s += S.cizgi([ ...seri(120, u => { const x = 150 + 350 * u; return [X(x), ry - risk(x)]; }), [X(500), ry],[X(150), ry] ], {renk:'crit', w:1.6, dolgu:'crit-soft'});
      s += S.t(X(34), ry - 8, dar ? 'Stenosis risk' : 'Risk of subglottic stenosis', {c:'k m'});
      return s;
    },
    metin:p => [
      'In an agonal or unconscious patient, drugs may not be needed. If airway reflexes are active, topical anaesthesia and sedation are used. If necessary, a hypnotic is followed by a neuromuscular blocker. [[K7 s. 2536]]',
      'Airway stimulation, drug effects, straining and reduced venous return with positive pressure can cause hypertension, hypotension, bradycardia or tachycardia. Close monitoring is needed during and immediately after intubation. [[K7 s. 2536]]',
      'With either route, intubation beyond 2–3 weeks increases the risk of subglottic stenosis, and for longer support a switch is made to a cuffed tracheostomy tube. If a tube is expected to be needed for more than 2 weeks, tracheostomy can be performed soon after intubation. [[K7 s. 2536]]'
    ][+p.e]
  });

  /* ---------- 4) Tam ve kısmi destek: hava yolu basınç izi ---------- */
  const DES = {kg:70, C:25, R:7};
  VIZ.yb05c_destek = el => SEKIL.sahne(el, {
    baslik:'Level of support', vb:[640,300], vbDar:[360,318], hareket:true, sure:7,
    secenek:sec('d', 'Support', [ ['t','Full support (AC)'],['k','Partial support (SIMV)'] ]),
    param:[{id:'vt', ad:'Tidal volume', min:6, max:12, adim:1, deger:6, birim:'mL/kg'},
      {id:'peep', ad:'PEEP', min:5, max:10, adim:1, deger:5, birim:'cmH₂O'},
      {id:'ps', ad:'Pressure support (SIMV)', min:0, max:15, adim:1, deger:0, birim:'cmH₂O'}],
    ciz(S, t, p) {
      const dp = p.vt * DES.kg / DES.C, plato = p.peep + dp, tepe = plato + DES.R, T = 15;
      const zorunlu = p.d === 't' ? [0.5, 5.5, 10.5] : [0.5, 10.5], spontan = p.d === 't' ? [] : [3.6, 6.4, 8.6, 13.3];
      const P = x => {
        for (const b of zorunlu) {
          const u = x - b;
          if (u >= 0 && u < 3.2) return u < 1 ? p.peep + DES.R * Math.min(1, u / 0.05) + dp * u : u < 1.35 ? plato : p.peep + dp * Math.exp(-(u - 1.35) / 0.3);
        }
        for (const b of spontan) {
          const u = x - b;
          if (u >= 0 && u < 1.8) {
            if (u >= 1.1) return p.peep + 0.8 * Math.sin(Math.PI * (u - 1.1) / 0.7);
            return p.ps > 0 ? p.peep - 2.2 * gauss(u, 0.05, 0.03) + p.ps * Math.min(1, u / 0.15) * (u > 0.95 ? (1.1 - u) / 0.15 : 1) : p.peep - 3 * Math.sin(Math.PI * u / 1.1);
          }
        }
        return p.peep;
      };
      const dar = S.dar, x0 = dar ? 40 : 58, x1 = S.w - 16, y0 = 40, y1 = S.h - 46;
      const X = x => x0 + (x1 - x0) * x / T, Y = v => y1 - (y1 - y0) * v / 50;
      let s = alan(S, x0, Y(40), x1 - x0, Y(35) - Y(40), 'warn-soft', 0.8);
      s += yEkseni(S, x0, Y, [0, 10, 20, 30, 40, 50], {x1});
      s += S.t(x0 - 6, y0 - 16, 'cmH₂O', {a:'start', c:'k m'});
      s += S.t(x1 - 4, Y(40) + 14, '>35–40: high peak', {a:'end', c:'k', renk:'warn'});
      s += S.cizgi([ [x0, Y(30)],[x1, Y(30)] ], {renk:'crit', w:1.6, kesik:true}) + S.t(x1 - 4, Y(30) - 6, 'plateau <30 (ARDS)', {a:'end', c:'k b', renk:'crit'});
      s += S.cizgi([ [x0, Y(p.peep)],[x1, Y(p.peep)] ], {renk:'muted', w:1.2, kesik:true}) + S.t(x1 - 4, Y(p.peep) + 16, 'PEEP', {a:'end', c:'k m'});
      const imlec = Math.min(T, t / 6 * T);
      s += iz(S, P, 0, T, X, Y, imlec, {renk:'clin', w:2.6});
      s += S.t(X(1.5), Y(tepe) - 8, `peak ${S.f(tepe)}`, {a:'middle', c:'k b'});
      if (!dar) s += S.t(X(1.95) + 4, Y(plato) + 4, `plateau ${Math.round(plato)}`, {c:'k b', renk:'basic'});
      spontan.forEach(b => { s += S.t(X(b + 0.55), Y(p.peep + Math.max(p.ps, 0)) - 10, dar ? 's' : 'spontaneous', {a:'middle', c:'k', renk:'accent'}); });
      [0, 5, 10, 15].forEach(v => { s += S.t(X(v), y1 + 18, String(v), {a:'middle', c:'k m'}); });
      s += S.t(x1, y1 + 36, 'Time (s)', {a:'end', c:'k m'});
      s += S.rozet(x0 + (dar ? 90 : 130), y0 - 20, `${p.d === 't' ? '12/min mandatory' : '6/min mandatory'} · plateau ${Math.round(plato)}`, {dolgu:plato >= 30 ? 'crit-soft' : 'ok-soft', renk:plato >= 30 ? 'crit' : 'ok'});
      return s;
    },
    metin:p => {
      const plato = Math.round(p.peep + p.vt * DES.kg / DES.C);
      const ilk = p.d === 't'
        ? 'For full support with CMV, AC or PCV, typical settings are 10–14 breaths/min, a tidal volume of 6 mL/kg and PEEP of 5–10 cmH₂O. These settings reduce the likelihood of peak pressure >35–40 cmH₂O, barotrauma and volutrauma. [[K7 s. 2536]]'
        : 'In partial support, SIMV is usually used with <8 mandatory breaths/min. In spontaneous breaths, the patient overcomes the resistance of the tube, demand valve and circuit, and pressure support of 5–15 cmH₂O can offset this load. [[K7 s. 2537]]';
      const ikinci = plato >= 30
        ? ` In this schematic lung, a tidal volume of ${p.vt} mL/kg gives a plateau of ≈${plato} cmH₂O. In ARDS, a tidal volume of 6 mL/kg rather than 12 and a plateau pressure below 30 cmH₂O reduce the likelihood of death. [[K7 s. 2537]]`
        : ` In this schematic lung, a tidal volume of ${p.vt} mL/kg leaves the plateau at ≈${plato} cmH₂O. In ARDS, a tidal volume of 6 mL/kg and a plateau pressure below 30 cmH₂O are targeted. [[K7 s. 2537]]`;
      return ilk + ikinci;
    }
  });

  /* ---------- 5) Alarm örüntüleri: basınç izi + arter basıncı + ekshale hacim ---------- */
  const ALARM = {
    n:{tepe:25, plato:18, kb:[120,70], vte:450},
    k:{tepe:35, plato:28, kb:[120,70], vte:450},
    o:{tepe:35, plato:28, kb:[85,50], vte:450, oto:12},
    m:{tepe:40, plato:18, kb:[120,70], vte:300},
    x:{tepe:25, plato:18, kb:[120,70], vte:450, ani:{tepe:45, plato:36, kb:[70,40]}}
  };
  const nefes = (u, a, peep) => u < 0 ? null : u < 1 ? peep + (a.tepe - a.plato) * Math.min(1, u / 0.05) + (a.plato - peep) * u
    : u < 1.4 ? a.plato : peep + (a.plato - peep) * Math.exp(-(u - 1.4) / 0.28);
  VIZ.yb05c_alarm = el => SEKIL.sahne(el, {
    baslik:'Pressure and accompanying finding', vb:[640,290], vbDar:[360,384],
    secenek:sec('d', 'Pattern', [ ['n','Normal'],['k','Plateau ↑'],['o','Plateau ↑ + BP ↓'],['m','Peak ↑ + Vₜ ↓'],['x','Sudden peak ↑ + BP ↓'] ]),
    ciz(S, t, p) {
      const a = ALARM[p.d], dar = S.dar, T = 7.4, peep = 5, nefesler = [0.4, 3.9];
      const x0 = dar ? 40 : 52, x1 = dar ? S.w - 14 : 410, y0 = 36, y1 = dar ? 186 : 240;
      const X = x => x0 + (x1 - x0) * x / T, Y = v => y1 - (y1 - y0) * v / 50;
      const Pa = (x, ref) => {
        for (let i = 0; i < 2; i++) { const u = x - nefesler[i]; if (u >= 0 && u < 3.4) return nefes(u, !ref && i === 1 && a.ani ? a.ani : ref ? ALARM.n : a, peep); }
        return peep;
      };
      let s = yEkseni(S, x0, Y, [0, 10, 20, 30, 40, 50], {x1});
      s += S.t(x0 - 6, y0 - 14, 'Airway pressure (cmH₂O)', {c:'k m'});
      if (p.d !== 'n') s += S.cizgi(seri(200, u => [X(u * T), Y(Pa(u * T, true))]), {renk:'muted', w:1.6, kesik:true});
      s += S.cizgi(seri(260, u => [X(u * T), Y(Pa(u * T, false))]), {renk:'clin', w:2.8});
      const i = a.ani ? 1 : 0, b = a.ani || a, nb = nefesler[i];
      s += S.t(X(nb + 1), Y(b.tepe) - 8, `peak ${b.tepe}`, {a:'middle', c:'k b'});
      s += S.t(X(nb + 1.45) + 4, Y(b.plato) - 7, `plateau ${b.plato}`, {c:'k b', renk:'basic'});
      if (a.oto) s += S.cizgi([ [X(6.6), Y(a.oto)],[X(7.3), Y(a.oto)] ], {renk:'warn', w:3}) + S.t(X(7.3), Y(a.oto) - 8, `auto-PEEP ≈${a.oto}`, {a:'end', c:'k b', renk:'warn'});
      if (p.d === 'm') s += S.ok([ [X(nb + 1.2), Y(b.plato)],[X(nb + 1.2), Y(b.tepe)] ], {renk:'warn', w:1.8, cift:true});
      if (p.d !== 'n') s += S.t(x1, y1 + 18, 'intermittent: normal trace', {a:'end', c:'k m'});
      /* sağ / alt panel: arter basıncı + ekshale Vt */
      const px0 = dar ? 40 : 452, px1 = S.w - 14, py0 = dar ? 236 : 46, py1 = dar ? 300 : 136;
      const KX = x => px0 + (px1 - px0) * x / T, KY = v => py1 - (py1 - py0) * (v - 30) / 110;
      const kb = x => { const q = a.ani && x > 3.9 ? a.ani.kb : a.kb; const faz = (x / 0.8) % 1; const n = Math.exp(-((faz - 0.15) ** 2) / 0.005) + 0.3 * Math.exp(-((faz - 0.45) ** 2) / 0.006); return q[1] + (q[0] - q[1]) * Math.min(1, n); };
      s += S.t(px0, py0 - 12, 'Arterial pressure (mmHg)', {c:'k m'});
      s += S.cizgi([ [px0, py0],[px0, py1],[px1, py1] ], {renk:'muted', w:1.2});
      s += S.cizgi(seri(300, u => [KX(u * T), KY(kb(u * T))]), {renk:'crit', w:2});
      const kbSon = a.ani ? a.ani.kb : a.kb;
      s += S.t(px1, py0 - 12, `${kbSon[0]}/${kbSon[1]}`, {a:'end', c:'k b', renk:kbSon[0] < 100 ? 'crit' : 'ink'});
      const vy = dar ? 340 : 190, vw = px1 - px0;
      s += S.t(px0, vy - 12, 'Exhaled tidal volume', {c:'k m'});
      s += alan(S, px0, vy, vw, 16, 'line', 0.6) + alan(S, px0, vy, vw * a.vte / 500, 16, a.vte < 450 ? 'warn' : 'ok');
      s += S.t(px1, vy - 12, `${a.vte} mL`, {a:'end', c:'k b', renk:a.vte < 450 ? 'warn' : 'ink'});
      return s;
    },
    metin:p => ({
      n:'Monitor peak and plateau pressures and exhaled volume for each breath alongside the circulatory response. The pattern of changes may help locate the problem in the patient, the tube, the circuit or the ventilator. [[K7 s. 2538]]',
      k:'If plateau pressure rises at the same tidal volume, compliance may have worsened. [[K7 s. 2538]]',
      o:'If blood pressure falls while plateau pressure rises, dynamic hyperinflation (auto-PEEP) may be present. Disconnection from the ventilator can both diagnose it and rapidly correct it. [[K7 s. 2538]]',
      m:'Peak pressure rises, plateau does not change and exhaled tidal volume falls. Inadequate suctioning or a large mucus plug increases resistance to flow. [[K7 s. 2538]]',
      x:'If peak inspiratory pressure rises suddenly and sudden hypotension develops at the same time, strongly consider pneumothorax. [[K7 s. 2538]]'
    })[p.d]
  });

  /* ---------- 6) Ayırma ve ekstübasyon: karar akışı ---------- */
  VIZ.yb05c_hazirlik = el => SEKIL.adim(el, {
    baslik:'Assessment before weaning', vb:[640,430], vbDar:[360,476], oto:false,
    ortak(S, i) {
      const dar = S.dar, dx = dar ? 82 : 210, hw = dar ? 76 : 112, hh = dar ? 40 : 36;
      const ys = dar ? [50, 148, 246, 344] : [46, 136, 226, 316];
      const ax = dar ? 276 : 500, aw = dar ? 160 : 210, ah = 48;
      const elmas = [ ['Cause','resolved?'],['Clinical','criteria?'],['RSBI','f / Vₜ'],['Airway','protected?'] ];
      const eylem = [ ['Address reversible causes,','continue support'],['Continue support,','then repeat'],['>120: continue','some support'],['Support ends,','cuffed tube stays'] ];
      const evet = ['Yes', 'Yes', '<105', 'Yes'], hayir = ['No', 'No', '>120', 'No'];
      let s = '';
      ys.forEach((y, j) => {
        const etkin = j === i, gecti = j < i;
        s += yol(S, `M${dx} ${y - hh} L${dx + hw} ${y} L${dx} ${y + hh} L${dx - hw} ${y} Z`, {dolgu:etkin ? 'accent-soft' : gecti ? 'ok-soft' : 'paper', renk:etkin ? 'accent' : gecti ? 'ok' : 'muted', w:etkin ? 2.6 : 1.6});
        s += S.t(dx, y - 3, elmas[j], {a:'middle', c:'k b', lh:16});
        s += S.ok([ [dx + hw, y],[ax - aw / 2, y] ], {renk:etkin ? 'warn' : 'muted', w:etkin ? 2.4 : 1.4});
        s += S.t((dx + hw + ax - aw / 2) / 2, y - 7, hayir[j], {a:'middle', c:'k b', renk:etkin ? 'warn' : 'muted'});
        s += S.kutu(ax - aw / 2, y - ah / 2, aw, ah, {yazi:eylem[j], yc:'k b', lh:16, renk:etkin ? 'warn' : 'line', dolgu:etkin ? 'warn-soft' : 'paper'});
        const sonY = j < 3 ? ys[j + 1] - hh : y + hh + 30;
        s += S.ok([ [dx, y + hh],[dx, sonY] ], {renk:etkin || gecti ? 'accent' : 'muted', w:etkin ? 2.6 : 1.6});
        s += S.t(dx + 8, y + hh + 17, evet[j], {c:'k b', renk:etkin ? 'accent' : 'muted'});
      });
      const fy = ys[3] + hh + 30, fw = dar ? 176 : 240;
      s += S.kutu(dx - fw / 2, fy, fw, 46, {yazi:['Extubation'], yc:'b', renk:i === 3 ? 'ok' : 'line', dolgu:i === 3 ? 'ok-soft' : 'paper'});
      if (!dar) s += S.t(dx + fw / 2 + 12, fy + 20, ['On 40–50% O₂ and PEEP <5 cmH₂O', 'SaO₂ must be >90%'], {c:'k', renk:i === 3 ? 'ok' : 'muted', lh:16});
      return s;
    },
    adimlar:[
      {ad:'Cause', metin:'The process that required ventilation must have resolved or be under control. Bronchospasm, heart failure, infection, malnutrition, CO₂ production due to excess carbohydrate, acid–base disturbance, anaemia, altered consciousness and sleep deprivation are addressed. [[K7 s. 2539]]'},
      {ad:'Clinical', metin:'One usually looks for pH >7.25, adequate arterial saturation at FiO₂ <0.5, spontaneous breathing, haemodynamic stability and absence of signs of active myocardial ischaemia. [[K7 s. 2539]]'},
      {ad:'RSBI', metin:'On a T-piece, respiratory rate is divided by spontaneous tidal volume in litres. If the index is <105, most patients are extubated successfully, and if it is >120, some mechanical support is continued. [[K7 s. 2539–2540]]'},
      {ad:'Airway', metin:'If a cuffed tracheostomy tube will not remain, airway reflexes must be intact and the patient must be able to clear secretions. Before extubation, SaO₂ must be >90% on 40–50% oxygen and PEEP <5 cmH₂O. [[K7 s. 2539–2541]]'}
    ]
  });

  /* ---------- 7) Ayırma yöntemleri: desteğin basamaklarla azaltılması ---------- */
  VIZ.yb05c_yontem = el => SEKIL.sahne(el, {
    baslik:'Weaning method', vb:[640,300], vbDar:[360,318],
    secenek:sec('y', 'Method', [ ['s','SIMV'],['p','PSV'],['t','T-piece'] ]),
    ciz(S, t, p) {
      const dar = S.dar, x0 = dar ? 40 : 60, x1 = S.w - 16, y0 = 64, y1 = S.h - 48, T = 180;
      const X = m => x0 + (x1 - x0) * m / T;
      let s = '', Y;
      if (p.y === 't') {
        Y = v => y1 - (y1 - y0) * v / 2;
        const deneme = [ [0,10],[40,15],[85,20],[135,25] ];
        s += alan(S, x0, Y(2), x1 - x0, Y(1) - Y(2), 'ok-soft', 0.45) + alan(S, x0, Y(1), x1 - x0, Y(0) - Y(1), 'basic-soft', 0.45);
        s += S.t(x0 + 6, Y(2) + 16, 'T-piece: spontaneous', {c:'k b', renk:'ok'}) + S.t(x0 + 6, Y(0) - 8, 'Ventilator', {c:'k b', renk:'basic'});
        const yolu = [ [0, 1.5] ];
        deneme.forEach(([a, d]) => { yolu.push([a, 1.5], [a + d, 1.5], [a + d, 0.5]); const sonraki = deneme.find(z => z[0] > a); if (sonraki) yolu.push([sonraki[0], 0.5]); });
        yolu.push([T, 0.5]);
        s += S.cizgi(yolu.map(([m, v]) => [X(m), Y(v)]), {renk:'accent', w:3});
        deneme.forEach(([a, d]) => { s += S.t(X(a + d / 2), Y(1.5) - 12, `${d} min`, {a:'middle', c:'k b'}); });
        s += S.rozet(x0 + (dar ? 120 : 150), 26, '+5–10 min with each trial', {dolgu:'ok-soft', renk:'ok'});
      } else {
        const simv = p.y === 's', ust = simv ? 12 : 20, basamak = simv ? [10, 8, 6, 4] : [15, 12, 9, 6];
        Y = v => y1 - (y1 - y0) * v / ust;
        const hedef = simv ? [2, 4] : [5, 8];
        s += alan(S, x0, Y(hedef[1]), x1 - x0, Y(hedef[0]) - Y(hedef[1]), 'ok-soft', 0.8);
        s += S.t(x1 - 4, Y(hedef[1]) - 6, simv ? 'target 2–4/min' : 'target 5–8 cmH₂O', {a:'end', c:'k b', renk:'ok'});
        s += yEkseni(S, x0, Y, simv ? [0, 4, 8, 12] : [0, 5, 10, 15, 20], {x1});
        s += S.t(x0 - 6, y0 - 12, simv ? 'Mandatory rate (/min)' : 'Pressure support (cmH₂O)', {c:'k m'});
        const yolu = [];
        basamak.forEach((v, i) => { yolu.push([i * 30, v], [(i + 1) * 30, v]); });
        s += S.cizgi(yolu.map(([m, v]) => [X(m), Y(v)]), {renk:'accent', w:3});
        basamak.slice(1).forEach((v, i) => { s += S.t(X((i + 1) * 30) + 4, Y(basamak[i]) - 8, simv ? '−2' : '−3', {c:'k b', renk:'accent'}); });
        basamak.forEach((v, i) => { s += yol(S, `M${S.f(X((i + 1) * 30) - 6)} ${S.f(y1 - 4)} q6 -12 12 0 a6 6 0 1 1 -12 0 Z`, {dolgu:'crit-soft', renk:'crit', w:1.4}); });
        s += S.t(X(30) + 10, y1 - 20, dar ? 'blood gas' : 'blood gas (after ≥15–30 min)', {c:'k', renk:'crit'});
        s += S.ok([ [X(120), Y(basamak[3])],[X(120), Y(0) - 2] ], {renk:'ok', w:2.4});
        s += dar ? S.t(x1, Y(1.2 * ust / 12), simv ? 'kesilir' : 'weaned', {a:'end', c:'k b', renk:'ok'}) : S.t(X(120) + 8, Y(1.2 * ust / 12), simv ? 'ventilation discontinued' : 'considered weaned', {c:'k b', renk:'ok'});
        s += S.rozet(x0 + (dar ? 128 : 160), 26, simv ? 'f <30/min · PaCO₂ <45–50' : 'Vₜ 4–6 mL/kg · f <30/min', {dolgu:'accent-soft', renk:'accent'});
      }
      s += S.cizgi([ [x0, y1],[x1, y1] ], {renk:'muted', w:1.4});
      [0, 60, 120, 180].forEach(v => { s += S.t(X(v), y1 + 18, String(v), {a:'middle', c:'k m'}); });
      s += S.t(x1, y1 + 36, 'Time (min, schematic)', {a:'end', c:'k m'});
      return s;
    },
    metin:p => ({
      s:'In SIMV, as long as PaCO₂ is <45–50 mmHg and respiratory rate stays <30/min, the mandatory rate is reduced by 1–2 breaths/min. Blood gases are checked at least 15–30 minutes after each adjustment, and when the rate is 2–4/min, ventilation is discontinued if oxygenation is adequate. [[K7 s. 2540–2541]]',
      p:'In PSV, support is reduced by 2–3 cmH₂O each time. The targets are a tidal volume of 4–6 mL/kg, a rate of <30/min and acceptable blood gases, and when support has fallen to 5–8 cmH₂O the patient is considered weaned. [[K7 s. 2541]]',
      t:'In a patient who has remained intubated for a long time, one can begin with intermittent trials of 10–30 minutes, and if the patient is comfortable, the duration is usually extended by 5–10 minutes with each trial. New fatigue, retractions, tachypnoea, tachycardia, arrhythmia or a change in blood pressure stops the trial. [[K7 s. 2541]]'
    })[p.y]
  });

  /* ---------- 8) PEEP titrasyonu: kalp kesiti + oksijenasyon/debi eğrileri ---------- */
  const SAT = P => 84 + 13 * (1 - Math.exp(-P / 7));
  const DEBI = (P, h) => 100 - 45 / (1 + Math.exp(-(P - (h ? 19 : 15)) / 2.2));
  const SUNUM = (P, h) => DEBI(P, h) * SAT(P) / SAT(0);
  VIZ.yb05c_titrasyon = el => SEKIL.sahne(el, {
    baslik:'Pressure, circulation and titration', vb:[640,310], vbDar:[360,540], hareket:true, sure:12,
    secenek:sec('h', 'Intravascular volume', [ ['0','Usual'],['1','Volume support'] ]),
    param:[{id:'peep', ad:'PEEP', min:0, max:20, adim:1, deger:5, birim:'cmH₂O'}],
    ciz(S, t, p) {
      const dar = S.dar, P = p.peep, h = p.h === '1', debi = DEBI(P, h);
      const sp = sinir((P - 8) / 12, 0, 1);
      const hx = dar ? 196 : 168, hy = dar ? 132 : 158, hk = dar ? 0.92 : 1;
      /* kısa eksen kalp kesiti (yerel koordinat, SolV merkezi 20,0) */
      const lv = (R, d) => seri(64, u => { const a = u * 2 * Math.PI; return [20 + Math.max(R * Math.cos(a), -R * (1 - d)), R * Math.sin(a)]; });
      const rvOrt = 20 - 12 - 10 * sp, rvR = 76 + 16 * sp;
      const rvDis = seri(40, u => { const a = (112 + 136 * u) * Math.PI / 180; return [rvOrt + rvR * Math.cos(a), rvR * Math.sin(a)]; });
      const lvSol = seri(40, u => { const a = (248 - 136 * u) * Math.PI / 180; return [20 + Math.max(50 * Math.cos(a), -50 * (1 - 0.32 * sp)), 50 * Math.sin(a)]; });
      let g = yol(S, kapali(S, [ ...rvDis, ...lvSol ]), {dolgu:'basic-soft', renk:'warn', w:5});
      g += yol(S, kapali(S, lv(50, 0.32 * sp)), {dolgu:'warn-soft', renk:'warn', w:2});
      g += yol(S, kapali(S, lv(30, 0.6 * sp)), {dolgu:'crit-soft', renk:'crit', w:1.2});
      const giris = [ [-150, -112],[-118, -92],[-92, -64],[-70, -40] ];
      g += S.cizgi(giris, {renk:'basic', w:18}) + S.cizgi(giris, {renk:'basic-soft', w:12});
      g += S.akis(giris, t, {renk:'basic', n:4, hiz:0.15 + 0.5 * debi / 100, r:3.5});
      const kuvvet = 10 + 1.6 * P;
      [ [0, -100, 0, 1],[92, 0, -1, 0],[0, 100, 0, -1] ].forEach(([x, y, ux, uy]) => { g += S.ok([ [x + 20 - ux * kuvvet - (ux ? 0 : 0), y - uy * kuvvet],[x + 20, y] ], {renk:'muted', w:2.2}); });
      let s = `<g transform="translate(${hx} ${hy}) scale(${hk})">${g}</g>`;
      const L = (x, y) => [hx + hk * x, hy + hk * y];
      const [rx, ry] = L(rvOrt - rvR + 22, 4), [lx, ly] = L(20, 5);
      s += S.t(rx, ry, 'RV', {a:'middle', c:'k b'}) + S.t(lx, ly, 'LV', {a:'middle', c:'k b'});
      const [vx, vy] = L(-150, -130); s += S.t(vx, vy, 'venous return', {c:'k', renk:'basic'});
      const [ix, iy] = L(20, 140); s += S.t(ix, iy, 'intrathoracic pressure', {a:'middle', c:'k m'});
      if (sp > 0.25) { const [sx, sy] = L(-18, -62); s += S.t(sx, sy, 'septum to the left', {a:'middle', c:'k b', renk:'warn'}); }
      /* grafik */
      const gx0 = dar ? 48 : 352, gx1 = dar ? 316 : 592, gy0 = dar ? 300 : 46, gy1 = dar ? 486 : 248;
      const X = v => gx0 + (gx1 - gx0) * v / 20, YS = v => gy1 - (gy1 - gy0) * (v - 80) / 20, YD = v => gy1 - (gy1 - gy0) * (v - 40) / 80;
      s += yEkseni(S, gx0, YS, [80, 85, 90, 95, 100], {x1:gx1});
      [40, 80, 120].forEach(v => { s += S.t(gx1 + 6, YD(v) + 5, String(v), {c:'k m'}); });
      s += S.t(gx0 - 6, gy0 - 14, 'SaO₂ %', {c:'k', renk:'basic'}) + S.t(gx1 + 6, gy0 - 14, '% of baseline', {a:'end', c:'k', renk:'clin'});
      s += S.cizgi([ [gx0, YS(89)],[gx1, YS(89)] ], {renk:'basic', w:1.2, kesik:true}) + S.t(gx0 + 6, YS(89) + 16, 'target >88–90%', {c:'k', renk:'basic'});
      s += S.cizgi([ [X(15), gy0],[X(15), gy1] ], {renk:'warn', w:1.4, kesik:true}) + S.t(X(15) + 4, gy1 - 8, '>15', {c:'k b', renk:'warn'});
      s += S.cizgi(seri(100, u => [X(20 * u), YS(SAT(20 * u))]), {renk:'basic', w:2.6});
      s += S.cizgi(seri(100, u => [X(20 * u), YD(DEBI(20 * u, h))]), {renk:'clin', w:2.6});
      s += S.cizgi(seri(100, u => [X(20 * u), YD(SUNUM(20 * u, h))]), {renk:'accent', w:3.4});
      s += S.t(X(20) - 2, YD(DEBI(20, h)) + 18, 'flow', {a:'end', c:'k b', renk:'clin'});
      s += S.t(X(1), YD(SUNUM(1, h)) - 22, 'O₂ delivery', {c:'k b', renk:'accent'});
      s += S.t(X(20) - 2, YS(SAT(20)) - 8, 'SaO₂', {a:'end', c:'k b', renk:'basic'});
      s += S.cizgi([ [X(P), gy0],[X(P), gy1] ], {renk:'ink', w:1.4});
      s += S.daire(X(P), YS(SAT(P)), 5, {dolgu:'basic', renk:'paper'}) + S.daire(X(P), YD(debi), 5, {dolgu:'clin', renk:'paper'}) + S.daire(X(P), YD(SUNUM(P, h)), 6, {dolgu:'accent', renk:'paper'});
      s += S.cizgi([ [gx0, gy1],[gx1, gy1] ], {renk:'muted', w:1.4});
      [0, 5, 10, 15, 20].forEach(v => { s += S.t(X(v), gy1 + 18, String(v), {a:'middle', c:'k m'}); });
      s += S.t((gx0 + gx1) / 2, gy1 + 36, 'PEEP (cmH₂O)', {a:'middle', c:'k m'});
      return s;
    },
    metin:p => {
      const P = p.peep, h = p.h === '1';
      const d = Math.round(DEBI(P, h)), o = Math.round(SUNUM(P, h));
      let m = `PEEP ${P} cmH₂O: schematic cardiac output ${d}%, O₂ delivery ${o}%. `;
      if (P > 15) m += 'Circulatory depression is most common when end-expiratory pressure is >15 cmH₂O. Overdistension can increase right ventricular volume, shift the septum to the left and reduce left ventricular filling. [[K7 s. 2546]]';
      else if (P > 8) m += 'As mean airway and intrathoracic pressures rise, cardiac output may fall, mainly because venous return is impaired. Transmission of pressure to the thorax is directly proportional to compliance. [[K7 s. 2546]]';
      else m += 'PEEP is usually increased in steps of 2–5 cmH₂O. A commonly recommended end point is SaO₂ >88–90% at FiO₂ ≤50%, or alternatively a mixed venous O₂ saturation of >50–60%. [[K7 s. 2547]]';
      if (h) m += ' Increasing intravascular volume usually partly offsets the fall in output. [[K7 s. 2546]]';
      return m;
    }
  });

  /* ---------- 9) Sekresyon ve atelektazi: bronş + alveol kesesi ---------- */
  function kese(S, cx, cy, acik, renk) {
    const lob = [ [0,0],[24,-16],[24,16],[-2,-28],[-2,28],[44,0],[18,-36],[18,36] ];
    const ac = 0.35 + 0.65 * acik;
    return lob.map(([dx, dy]) => `<ellipse cx="${S.f(cx + dx * ac)}" cy="${S.f(cy + dy * ac)}" rx="${S.f(17 * (0.55 + 0.45 * acik))}" ry="${S.f(17 * (0.22 + 0.78 * acik))}" style="fill:${S.renk(acik > 0.6 ? 'basic-soft' : 'warn-soft')};stroke:${S.renk(acik > 0.6 ? 'basic' : renk || 'warn')};stroke-width:1.6"/>`).join('');
  }
  VIZ.yb05c_sekresyon = el => SEKIL.sahne(el, {
    baslik:'Finding accompanying atelectasis', vb:[640,286], vbDar:[360,236], hareket:true, sure:8,
    secenek:sec('s', 'Condition', [ ['t','Thick secretions + hypoxaemia'],['a','No secretion retention'],['i','Incentive spirometry'] ]),
    ciz(S, t, p) {
      const k = S.dar ? 0.56 : 1, dar = S.dar, d = p.s;
      const ustY = [ [250,140],[300,140],[360,112],[430,78],[480,72] ], altY = [ [250,140],[300,140],[360,170],[430,204],[480,210] ];
      let acikU = 1, acikA = 1, tikac = 0, kateter = -1, akis = false;
      if (d === 't') { kateter = t < 2.5 ? t / 2.5 : t < 3.5 ? 1 : Math.max(0, 1 - (t - 3.5) / 1.5); tikac = t < 2.5 ? 1 : Math.max(0, 1 - (t - 2.5)); acikU = t < 3.5 ? 0.1 : sinir(0.1 + (t - 3.5) / 3, 0.1, 1); akis = t > 3.5; }
      if (d === 'a') { acikU = sinir(0.1 + (t - 1) / 4, 0.1, 1); akis = t > 0.6; }
      if (d === 'i') { const v = t < 2 ? t / 2 : t < 4.5 ? 1 : Math.max(0, 1 - (t - 4.5) / 1.5); acikU = 0.55 + 0.45 * v; acikA = 0.7 + 0.3 * v; akis = t < 2; }
      let g = '';
      const boru = (pp, w) => S.cizgi(pp, {renk:'muted', w}) + S.cizgi(pp, {renk:'basic-soft', w:w - 6});
      g += boru([ [20,140],[250,140] ], 44) + boru(ustY, 26) + boru(altY, 26);
      for (let x = 40; x <= 230; x += 24) g += yol(S, `M${x} 120 Q${x + 6} 140 ${x} 160`, {renk:'line', w:2.6, op:0.7});
      g += kese(S, 516, 72, acikU) + kese(S, 516, 210, acikA);
      if (tikac > 0) {
        const [mx, my] = S.boyunca(ustY, 0.6), r = 13 * tikac;
        g += yol(S, `M${mx - r} ${my} q${r * 0.3} ${-r} ${r} ${-r * 0.9} q${r * 0.9} ${r * 0.1} ${r} ${r * 0.9} q${-r * 0.4} ${r} ${-r} ${r * 0.9} q${-r * 0.8} ${-r * 0.1} ${-r} ${-r * 0.9} Z`, {dolgu:'warn', renk:'ink', w:1.2});
      }
      if (kateter >= 0) {
        const tam = [ [0,140],[250,140],[300,140],[350,118] ], n = Math.max(2, Math.round(kateter * 40));
        const uc = seri(n, u => S.boyunca(tam, u * kateter * 0.98));
        g += S.cizgi(uc, {renk:'ink', w:6}) + S.cizgi(uc, {renk:'paper', w:2.5});
      }
      if (akis) g += S.akis([ [20,140],[250,140],[300,140],[360,112],[430,78],[490,72] ], t, {renk:'accent', n:5, hiz:d === 'i' ? 0.5 : 0.35});
      if (d === 'a') g += S.ok([ [-10,140],[18,140] ], {renk:'clin', w:5});
      let s = `<g transform="scale(${k})">${g}</g>`;
      const L = (x, y, yazi, o = {}) => S.t(x * k, y * k, yazi, {c:'k', ...o});
      s += L(dar ? 20 : 60, dar ? 210 : 196, 'Bronchus', {renk:'muted'});
      s += L(dar ? 440 : 470, dar ? 30 : 26, acikU > 0.6 ? 'open alveoli' : 'atelectasis', {a:'middle', c:'k b', renk:acikU > 0.6 ? 'basic' : 'warn'});
      if (!dar) s += L(470, 270, 'open alveoli', {a:'middle', renk:'basic'});
      if (d === 't' && tikac > 0 && !dar) s += L(330, 60, 'thick secretion plug', {a:'middle', c:'k b', renk:'warn'});
      if (d === 't' && kateter > 0 && !dar) s += L(110, 100, 'suction catheter', {a:'middle'});
      if (d === 'a' && !dar) s += L(110, 100, 'mask CPAP / PPV via tube', {a:'middle', c:'k b', renk:'clin'});
      if (d === 'i' && t >= 2 && t < 4.5) s += S.rozet(dar ? 290 : 300, dar ? 120 : 140 + 76, 'hold 2–3 s', {dolgu:'ok-soft', renk:'ok'});
      return s;
    },
    metin:p => ({
      t:'If atelectasis and hypoxaemia are accompanied by copious, thick secretions, suctioning with a catheter or fibreoptic bronchoscope may be needed. Aerosolised water, mucolytics, percussion, vibration and postural drainage help to loosen and clear secretions. [[K7 s. 2547–2548]]',
      a:'In atelectasis without secretion retention, brief mask CPAP or positive-pressure ventilation through a tracheal tube is often effective in re-expanding the lung. [[K7 s. 2548]]',
      i:'In sustained maximal inspiration with an incentive spirometer, the patient takes a full inspiration, holds the breath for 2–3 seconds and then exhales. The manoeuvre can stimulate coughing and helps to prevent atelectasis and maintain lung volume. [[K7 s. 2548]]'
    })[p.s]
  });

  /* ---------- T-parçası ve pozisyon resimleri ---------- */
  const nokta = (x, y, ad, metin) => ({x, y, ad, metin});
  VIZ.yb05c_sekresyon_res = el => SEKIL.cizim(el, {
    baslik:'Mucus plug and segmental atelectasis',
    giris:'In the frontal view, the patient\'s right lung is on the left. Follow the path the catheter takes as far as the plug.',
    gorunumler:[{ad:'Bronchial tree', resim:'../img/yogun/05c-aspirasyon.webp', en:1024, boy:683, noktalar:[
      nokta(487, 73, 'Endotracheal tube', 'The book says that suctioning can be done with a catheter or a fibreoptic bronchoscope. In the drawing, the catheter advances through the tracheal tube into the bronchus. [[K7 s. 2548]]'),
      nokta(505, 190, 'Cuff', 'The cuff is the inflatable part that surrounds the tube within the trachea. This detail is part of the drawing; the book does not describe it separately on this page.'),
      nokta(407, 377, 'Suction catheter', 'Suctioning by catheter is considered when copious, thick secretions occur together with atelectasis and hypoxaemia. [[K7 s. 2548]]'),
      nokta(245, 518, 'Mucus plug', 'In the drawing, thick secretion blocks a bronchial branch. Copious, thick secretions can accompany atelectasis and hypoxaemia. [[K7 s. 2548]]'),
      nokta(125, 602, 'Atelectatic segment', 'The dark area beyond the plug shows the atelectatic (airless) segment. [[K7 s. 2548]]'),
      nokta(790, 214, 'Aerated segment', 'The pink tissue shows lung tissue that remains aerated. In atelectasis without secretion retention, brief mask CPAP or positive-pressure ventilation through the tube is often effective. [[K7 s. 2548]]'),
      nokta(512, 330, 'Carina', 'This is where the trachea divides into the two main bronchi. In the drawing, the catheter turns here into the patient\'s right main bronchus, and this path is schematic.')
    ]}]
  });
  VIZ.yb05c_tparca = el => SEKIL.cizim(el, {
    baslik:'The three limbs of the T-piece', giris:'On the T-piece, spontaneous breathing is observed without delivering mechanical breaths. [[K7 s. 2541]]',
    gorunumler:[{ad:'Connections', resim:'../img/yogun/05c-t-parcasi.webp', en:1024, boy:683, noktalar:[
      nokta(244, 217, 'Proximal inlet', 'The humidified oxygen–air mixture enters the T-piece through this corrugated tube. [[K7 s. 2541]]'),
      nokta(513, 352, 'Connection to the patient', 'The T-piece connects through this limb directly to the endotracheal tube or tracheostomy tube. [[K7 s. 2541]]'),
      nokta(924, 218, 'Distal outlet', 'Gas leaves through this limb, and if all of the mist is drawn back during inspiration, the inlet flow is insufficient. [[K7 s. 2541]]')
    ]}]
  });
  VIZ.yb05c_pozisyon = el => SEKIL.cizim(el, {
    baslik:'Two patient positions in intensive care', giris:'The choice of position depends on the risk of pneumonia and the oxygenation requirement. [[K7 s. 2538]]',
    gorunumler:[{ad:'Side view', resim:'../img/yogun/05c-pozisyon.webp', en:1024, boy:683, noktalar:[
      nokta(330, 142, 'Head up', 'In a critically ill patient receiving mechanical ventilation, the head-up position is used to reduce the risk of ventilator-associated pneumonia. [[K7 s. 2538]]'),
      nokta(338, 484, 'Prone', 'The prone position may be needed to improve oxygenation, and the book gives COVID-19 patients as an example. [[K7 s. 2538]]')
    ]}]
  });

  /* ---------- 10) PEEP ve CPAP: hava yolu basıncı izi, inspiratuvar akımın etkisi ---------- */
  VIZ.yb05c_iz = el => SEKIL.sahne(el, {
    baslik:'Change in airway pressure over time', vb:[640,290], vbDar:[360,318], hareket:true, sure:7,
    param:[{id:'akim', ad:'Gas flow in spontaneous breathing', min:0, max:90, adim:5, deger:15, birim:'L/min'},
      {id:'peep', ad:'PEEP / CPAP', min:5, max:15, adim:1, deger:10, birim:'cmH₂O'}],
    ciz(S, t, p) {
      const T = 12, dar = S.dar, x0 = dar ? 40 : 58, x1 = S.w - 16, y0 = 50, y1 = S.h - 46;
      const X = x => x0 + (x1 - x0) * x / T, Y = v => y1 - (y1 - y0) * (v + 8) / 38;
      const dusus = 7 * Math.max(0, 1 - p.akim / 60) + (p.akim >= 60 ? 0.4 : 0);
      const P = x => {
        for (const b of [0.4, 3.3]) { const u = x - b; if (u >= 0 && u < 2.6) return u < 1 ? p.peep + 15 * u : p.peep + 15 * Math.exp(-(u - 1) / 0.22); }
        for (const b of [6.4, 9.2]) { const u = x - b; if (u >= 0 && u < 2.4) return u < 1.2 ? p.peep - dusus * Math.sin(Math.PI * u / 1.2) : p.peep + 1.2 * Math.sin(Math.PI * (u - 1.2) / 1.2); }
        return p.peep;
      };
      let s = alan(S, X(0), y0 - 4, X(6) - X(0), y1 - y0 + 8, 'clin-soft', 0.35) + alan(S, X(6), y0 - 4, X(T) - X(6), y1 - y0 + 8, 'accent-soft', 0.4);
      s += S.t(X(3), y0 - 16, dar ? 'Mechanical + PEEP' : 'Mechanical breath + PEEP', {a:'middle', c:'k b', renk:'clin'});
      s += S.t(X(9), y0 - 16, p.akim >= 60 ? (dar ? 'Spontaneous: CPAP' : 'Spontaneous breath: pure CPAP') : (dar ? 'Spontaneous + PEEP' : 'Spontaneous breath + PEEP'), {a:'middle', c:'k b', renk:'accent'});
      s += yEkseni(S, x0, Y, [0, 10, 20, 30], {x1});
      s += S.t(x0 - 6, y0 - 34, 'cmH₂O', {c:'k m'});
      s += S.cizgi([ [x0, Y(0)],[x1, Y(0)] ], {renk:'ink', w:1.4}) + S.t(x1 - 4, Y(0) + 16, 'atmospheric pressure', {a:'end', c:'k m'});
      s += S.cizgi([ [x0, Y(p.peep)],[x1, Y(p.peep)] ], {renk:'muted', w:1.4, kesik:true});
      s += iz(S, P, 0, T, X, Y, Math.min(T, t / 6 * T), {renk:'ink', w:2.6});
      const en = p.peep - dusus;
      s += S.cizgi([ [X(6.4), Y(en)],[X(7.6), Y(en)] ], {renk:dusus > 1 ? 'warn' : 'ok', w:2});
      s += S.t(X(7.7), Y(en) + (dusus > 1 ? 16 : 22), `lowest ${S.f(en)}`, {c:'k b', renk:dusus > 1 ? 'warn' : 'ok'});
      [0, 3, 6, 9, 12].forEach(v => { s += S.t(X(v), y1 + 18, String(v), {a:'middle', c:'k m'}); });
      s += S.t(x1, y1 + 36, 'Time (s)', {a:'end', c:'k m'});
      return s;
    },
    metin:p => p.akim >= 60
      ? `Gas flow ${p.akim} L/min: a pure CPAP system with a continuous or demand flow of 60–90 L/min prevents pressure from falling markedly below the expiratory level during spontaneous inspiration, and pressure stays positive in both phases. [[K7 s. 2542–2543]]`
      : `Gas flow ${p.akim} L/min: in spontaneous inspiration, pressure falls below the expiratory level. In a mechanical breath, the PEEP valve maintains positive pressure in expiration, and as inspiratory gas flow increases, PEEP gradually turns into CPAP. [[K7 s. 2542–2544]] A demand valve with a slow response increases the work of inspiration. [[K7 s. 2543]]`
  });

  /* ---------- 11) Basınç–hacim eğrisi: IP ve aşırı gerilme ---------- */
  const PV = P => 0.15 + 2.2 / (1 + Math.exp(-(P - 15) / 3.5));
  const IP = 15 - 1.317 * 3.5, UST = 15 + 1.317 * 3.5;
  VIZ.yb05c_egri = el => SEKIL.grafik(el, {
    baslik:'Schematic pressure–volume curve of the lung', vb:[640,330], vbDar:[380,370],
    x:{min:0, max:40, ad:'Airway pressure (cmH₂O)', adimlar:[0, 10, 20, 30, 40]},
    y:{min:0, max:2.5, ad:'Volume (L, schematic)', adimlar:[0, 0.5, 1, 1.5, 2, 2.5]},
    param:[{id:'peep', ad:'PEEP / CPAP', min:0, max:30, adim:1, deger:5, birim:'cmH₂O'}],
    bolgeler:() => [{x1:0, x2:IP, renk:'warn-soft', ad:'closed'}, {x1:UST + 3, x2:40, renk:'crit-soft', ad:'E'}],
    egriler:[{f:PV, renk:'basic', w:3}],
    dikey:() => [{x:20, ad:'>20 barotrauma', renk:'crit'}],
    ek:(S, p, X, Y) => {
      const a = p.peep, b = Math.min(40, p.peep + 8);
      let s = S.cizgi(seri(40, u => [X(a + (b - a) * u), Y(PV(a + (b - a) * u))]), {renk:'clin', w:7});
      s += S.cizgi([ [X(a), Y(PV(a))],[X(b), Y(PV(a))] ], {renk:'clin', w:1.4, kesik:true});
      s += S.ok([ [X(b) + 8, Y(PV(a))],[X(b) + 8, Y(PV(b))] ], {renk:'clin', w:2, cift:true});
      s += S.t(X(b) + 14, (Y(PV(a)) + Y(PV(b))) / 2 + 5, 'ΔV', {c:'k b', renk:'clin'});
      s += S.t(X(IP) + 6, Y(PV(IP)) + 22, 'IP', {c:'b', renk:'accent'});
      return s;
    },
    noktalar:p => [{x:IP, y:PV(IP), renk:'accent'}, {x:p.peep, y:PV(p.peep), ad:'PEEP', renk:'clin'}],
    okuma:p => {
      const dv = Math.round((PV(Math.min(40, p.peep + 8)) - PV(p.peep)) * 1000), c = Math.round(dv / 8);
      const bolge = p.peep < IP - 2 ? 'The tidal breath begins in the region of closed alveoli, and the same 8 cmH₂O increase in pressure produces only a small increase in volume. [[K7 s. 2544–2545]]'
        : p.peep <= UST - 2 ? 'PEEP above the IP: collapsed alveoli open, a small pressure change produces a large volume change, and intrapulmonary shunt falls. [[K7 s. 2544–2545]]'
        : 'Region E: in overdistended alveoli, compliance falls, dead space ventilation and work of breathing increase, and compression of the capillaries can increase right ventricular afterload. Barotrauma is more frequent when PEEP or CPAP is >20 cmH₂O. [[K7 s. 2545]]';
      return `PEEP ${p.peep} → ${Math.min(40, p.peep + 8)} cmH₂O: ΔV ≈${dv} mL, slope ≈${c} mL/cmH₂O (schematic). ` + bolge;
    }
  });
})();
