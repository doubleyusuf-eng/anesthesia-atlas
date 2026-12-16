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
    baslik:'Criterio de ciclado', vb:[640,332], vbDar:[360,372], hareket:true, sure:5,
    secenek:sec('k', 'Criterio de ciclado', [ ['z','Tiempo'],['h','Volumen'],['b','Presión'],['a','Flujo'] ]),
    ciz(S, t, p) {
      const T = 3, k = p.k, akim = k === 'a', tau = 0.55, te = 0.42;
      const Ti = akim ? tau * Math.log(4) : 1;
      const V = u => u < Ti ? (akim ? (1 - Math.exp(-u / tau)) / (1 - Math.exp(-Ti / tau)) : u / Ti) : Math.exp(-(u - Ti) / te);
      const F = u => u < Ti ? (akim ? Math.exp(-u / tau) : Math.min(1, u / 0.04)) : -1.05 * Math.exp(-(u - Ti) / te);
      const P = u => u < Ti ? (akim ? 1 - Math.exp(-u / 0.05) : 0.32 * Math.min(1, u / 0.04) + 0.68 * u / Ti) : 0.95 * Math.exp(-(u - Ti) / 0.1);
      const dar = S.dar, x0 = dar ? 16 : 96, x1 = S.w - 18;
      const ust = dar ? 62 : 46, h = dar ? 60 : 62, ara = dar ? 40 : 28;
      const satir = [
        {ad:'Presión', f:P, min:-0.08, max:1.12},
        {ad:'Flujo', f:F, min:-1.15, max:1.15},
        {ad:'Volumen', f:V, min:-0.06, max:1.12}
      ];
      const vurgu = {z:-1, h:2, b:0, a:1}[k];
      const X = u => x0 + (x1 - x0) * u / T;
      const imlec = Math.min(T, t / 4.2 * T);
      const alt = ust + 3 * h + 2 * ara;
      let s = alan(S, X(0), ust - 10, X(Ti) - X(0), alt - ust + 20, 'accent-soft', 0.45);
      s += S.t((X(0) + X(Ti)) / 2, dar ? 20 : ust - 20, 'Inspiración', {a:'middle', c:'k b'}) + S.t((X(Ti) + x1) / 2, dar ? 20 : ust - 20, 'Espiración', {a:'middle', c:'k m'});
      satir.forEach((r, i) => {
        const yi = ust + i * (h + ara), Y = v => yi + h * (1 - (v - r.min) / (r.max - r.min));
        s += S.cizgi([ [x0, Y(0)],[x1, Y(0)] ], {renk:'line', w:1});
        s += S.cizgi([ [x0, yi - 4],[x0, yi + h + 4] ], {renk:'muted', w:1.4});
        s += dar ? S.t(x0 + 4, yi - 6, r.ad, {c:'k b', renk:i === vurgu ? 'accent' : 'ink'}) : S.t(x0 - 10, yi + h / 2 + 5, r.ad, {a:'end', c:i === vurgu ? 'b' : 'k', renk:i === vurgu ? 'accent' : 'ink'});
        s += iz(S, r.f, 0, T, X, Y, imlec, {renk:i === vurgu ? 'accent' : 'basic', w:i === vurgu ? 3.2 : 2.2});
        let esik = null, ad = '';
        if (k === 'h' && i === 2) { esik = 1; ad = 'VT diana'; }
        if (k === 'b' && i === 0) { esik = 1; ad = 'presión umbral'; }
        if (k === 'a' && i === 1) { esik = 0.25; ad = '25% × flujo pico'; }
        if (esik != null) s += S.cizgi([ [x0, Y(esik)],[x1, Y(esik)] ], {renk:'clin', w:1.6, kesik:true}) + S.t(x1, Y(esik) - 6, ad, {a:'end', c:'k b', renk:'clin'});
      });
      s += S.ok([ [x0, alt + 12],[x1, alt + 12] ], {renk:k === 'z' ? 'accent' : 'muted', w:k === 'z' ? 2.6 : 1.4});
      s += S.t(x1, alt + 32, 'Tiempo', {a:'end', c:'k m'});
      if (k === 'z') s += S.cizgi([ [X(Ti), alt + 4],[X(Ti), alt + 20] ], {renk:'accent', w:2.6}) + S.t(X(Ti) - 8, alt + 32, 'Fin del Tᵢ fijado', {a:'end', c:'k b', renk:'accent'});
      if (imlec >= Ti) s += S.cizgi([ [X(Ti), ust - 8],[X(Ti), alt + 8] ], {renk:'clin', w:2, kesik:true}) + S.rozet(X(Ti) + (dar ? 40 : 46), alt + 30, 'ciclado', {dolgu:'clin-soft', renk:'clin'});
      if (imlec < T) s += S.cizgi([ [X(imlec), ust - 6],[X(imlec), alt + 6] ], {renk:'ink', w:1, soluk:true});
      return s;
    },
    metin:p => ({
      z:'En el ciclado por tiempo, la espiración comienza cuando transcurre el tiempo ajustado desde el inicio de la inspiración. Con flujo constante, el volumen corriente es el producto del tiempo inspiratorio por el flujo, por eso alargar el tiempo aumenta el volumen. [[K7 s. 2533]]',
      h:'En el ciclado por volumen, la inspiración termina cuando se administra el volumen objetivo. Si antes se supera el límite secundario de presión, la respiración termina sin alcanzar el volumen objetivo. [[K7 s. 2533]]',
      b:'En el ciclado por presión, la inspiración termina cuando la presión del circuito alcanza el umbral. Una fuga grande puede impedir que se alcance el umbral; un aumento brusco de la resistencia, una disminución de la distensibilidad o un acodamiento del circuito provocan un ciclado precoz y un volumen bajo. [[K7 s. 2533]]',
      a:'En el ciclado por flujo, la presión se mantiene constante y la espiración comienza cuando el flujo desciende, por lo general, al 25% del flujo pico inicial. [[K7 s. 2534]]'
    })[p.k]
  });

  /* ---------- 2) Yüksek frekans ventilasyonu: trakeada gaz hareketi + frekans cetveli ---------- */
  VIZ.yb05c_frekans = el => SEKIL.sahne(el, {
    baslik:'Método de alta frecuencia', vb:[640,318], vbDar:[360,326], hareket:true, sure:20,
    secenek:sec('y', 'Método', [ ['p','Presión positiva'],['j','Jet'],['o','Oscilación'] ]),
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
      if (y === 'p') s += L(300, 150, 'volumen corriente pequeño, de ida y vuelta', {a:'middle', dy:dar ? 26 : 8});
      if (y === 'o') s += L(62, 150, 'pistón', {a:'middle', dy:dar ? 22 : 6}) + L(290, 150, 'gas bidireccional', {a:'middle', dy:dar ? 26 : 8});
      if (y === 'j') {
        s += L(290, 150, '≥5 cm: medición', {a:'middle', dy:dar ? 26 : 8, renk:'clin'});
        if (!dar) s += L(20, 40, 'cánula de jet') + L(352, 30, 'medición de presión') + L(120, 140, 'gas arrastrado', {a:'middle', renk:'accent'});
      }
      if (!dar) s += L(560, 98, 'carina', {a:'middle', renk:'muted'});
      /* frekans cetveli (logaritmik) */
      const xa = dar ? 16 : 200, xb = S.w - 18;
      const LX = v => xa + (xb - xa) * (Math.log10(v) - 1) / (Math.log10(3000) - 1);
      const bant = [ ['Convencional',10,14,'-'],['Presión positiva',60,120,'p'],['Jet (2–10 Hz)',120,600,'j'],['Oscilación (3–50 Hz)',180,3000,'o'] ];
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
      if (!dar) s += S.t(xa - 10, ty + 20, 'resp/min (log)', {a:'end', c:'k m'});
      return s;
    },
    metin:p => ({
      p:'En la ventilación con presión positiva de alta frecuencia se administra un volumen corriente pequeño, convencional, 60–120 veces por minuto. El volumen corriente es igual o menor que el espacio muerto anatómico. [[K7 s. 2534]]',
      j:'En la ventilación jet, un gas a alta presión se administra por una cánula pequeña 120–600 veces por minuto; el gas arrastrado por efecto Bernoulli puede aumentar el volumen corriente. Para que el arrastre no falsee la medición, la presión media se mide en la tráquea, a una distancia mínima de 5 cm en sentido distal al inyector. [[K7 s. 2534–2535]]',
      o:'En la oscilación, un impulsor generalmente de tipo pistón mueve el gas de ida y vuelta 180–3000 veces por minuto, y el gas se desplaza en dos sentidos en la vía aérea. [[K7 s. 2534]]'
    })[p.y]
  });

  /* ---------- 3) Hava yolu: zaman çizelgesi (kan basıncı, tüp, stenoz riski) ---------- */
  VIZ.yb05c_havayolu = el => SEKIL.sahne(el, {
    baslik:'Etapas del manejo de la vía aérea', vb:[640,310], vbDar:[360,316],
    secenek:sec('e', 'Etapa', [ ['0','Antes'],['1','Transición'],['2','Soporte prolongado'] ]),
    ciz(S, t, p) {
      const k = S.w / 640, X = x => x * k, e = +p.e, dar = S.dar;
      const sinirlar = [30, 150, 250, 620];
      let s = alan(S, X(sinirlar[e]), 30, X(sinirlar[e + 1]) - X(sinirlar[e]), 266, 'accent-soft', 0.5);
      const basliklar = dar ? [ [30,'Antes'],[150,'Intubación'],[400,'2 sem'],[500,'2–3 sem'] ] : [ [30,'Antes'],[150,'Intubación'],[290,'Días'],[400,'2 semanas'],[500,'2–3 semanas'] ];
      basliklar.forEach(([x, ad]) => { s += S.t(X(x) + 3, 22, ad, {c:'k b'}) + S.cizgi([ [X(x), 28],[X(x), 296] ], {renk:'line', w:1, kesik:true}); });
      /* kan basıncı izi */
      const bp = x => {
        const faz = ((x - 30) / 13) % 1;
        const nabiz = Math.exp(-((faz - 0.18) ** 2) / 0.006) + 0.35 * Math.exp(-((faz - 0.5) ** 2) / 0.008);
        return 92 - 13 * nabiz - 30 * gauss(x, 172, 9) + 28 * gauss(x, 222, 11);
      };
      s += S.t(X(34), 46, 'PA', {c:'k m'});
      s += S.cizgi(seri(500, u => { const x = 30 + 590 * u; return [X(x), bp(x)]; }), {renk:e === 1 ? 'crit' : 'basic', w:2});
      s += S.t(X(185), 50, 'hipertensión', {c:'k', renk:'crit'}) + S.t(X(232), dar ? 140 : 132, 'hipotensión', {c:'k', renk:'crit'});
      /* hava yolu aracı */
      const by = 160;
      s += S.t(X(34), by - 6, 'Vía aérea', {c:'k m'});
      s += S.kutu(X(150), by, X(500) - X(150), 20, {dolgu:'basic-soft', renk:'basic', r:10}) + (dar ? '' : S.t(X(325), by + 15, 'tubo traqueal por boca o nariz', {a:'middle', c:'k b'}));
      s += S.kutu(X(500), by, X(620) - X(500), 20, {dolgu:'clin-soft', renk:'clin', r:10}) + (dar ? '' : S.t(X(560), by + 15, 'traqueostomía', {a:'middle', c:'k b'}));
      s += S.cizgi([ [X(262), by + 20],[X(262), by + 28] ], {renk:'clin', w:1.6});
      s += yol(S, `M${S.f(X(262))} ${by + 28} l8 8 l-8 8 l-8 -8 Z`, {renk:'clin', dolgu:e === 2 ? 'clin' : 'paper', w:1.6});
      s += S.ok([ [X(262), by + 44],[X(262), by + 53],[X(300), by + 53] ], {renk:'clin', w:1.6, kesik:true});
      s += S.kutu(X(300), by + 44, X(620) - X(300), 18, {dolgu:'paper', renk:'clin', r:9, kesik:true});
      s += S.t(X(310), by + 58, dar ? 'traqueostomía precoz' : '>2 semanas previstas: traqueostomía precoz', {c:'k', renk:'clin'});
      /* subglottik stenoz riski */
      const ry = 290, risk = x => x < 400 ? 4 : 4 + 46 * sinir((x - 400) / 100, 0, 1) ** 1.4;
      s += S.cizgi([ [X(30), ry],[X(620), ry] ], {renk:'muted', w:1.2});
      s += S.cizgi([ ...seri(120, u => { const x = 150 + 350 * u; return [X(x), ry - risk(x)]; }), [X(500), ry],[X(150), ry] ], {renk:'crit', w:1.6, dolgu:'crit-soft'});
      s += S.t(X(34), ry - 8, dar ? 'Riesgo de estenosis' : 'Riesgo de estenosis subglótica', {c:'k m'});
      return s;
    },
    metin:p => [
      'En un paciente agónico o inconsciente puede no ser necesario ningún fármaco. Si los reflejos de la vía aérea están activos, se usan anestesia tópica y sedación y, si es necesario, un bloqueante neuromuscular después del hipnótico. [[K7 s. 2536]]',
      'La estimulación de la vía aérea, el efecto de los fármacos, el esfuerzo de pujo y la disminución del retorno venoso por la presión positiva pueden causar hipertensión, hipotensión, bradicardia o taquicardia. Durante la intubación y justo después se requiere una monitorización estrecha. [[K7 s. 2536]]',
      'En ambas vías, la intubación de más de 2–3 semanas aumenta el riesgo de estenosis subglótica; si el soporte es más prolongado se pasa a una cánula de traqueostomía con balón. Si se prevé que el tubo será necesario más de 2 semanas, la traqueostomía puede hacerse poco después de la intubación. [[K7 s. 2536]]'
    ][+p.e]
  });

  /* ---------- 4) Tam ve kısmi destek: hava yolu basınç izi ---------- */
  const DES = {kg:70, C:25, R:7};
  VIZ.yb05c_destek = el => SEKIL.sahne(el, {
    baslik:'Nivel de soporte', vb:[640,300], vbDar:[360,318], hareket:true, sure:7,
    secenek:sec('d', 'Soporte', [ ['t','Soporte total (AC)'],['k','Soporte parcial (SIMV)'] ]),
    param:[{id:'vt', ad:'VT', min:6, max:12, adim:1, deger:6, birim:'mL/kg'},
      {id:'peep', ad:'PEEP', min:5, max:10, adim:1, deger:5, birim:'cmH₂O'},
      {id:'ps', ad:'Presión de soporte (SIMV)', min:0, max:15, adim:1, deger:0, birim:'cmH₂O'}],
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
      s += S.t(x1 - 4, Y(40) + 14, '>35–40: pico alto', {a:'end', c:'k', renk:'warn'});
      s += S.cizgi([ [x0, Y(30)],[x1, Y(30)] ], {renk:'crit', w:1.6, kesik:true}) + S.t(x1 - 4, Y(30) - 6, 'meseta <30 (SDRA)', {a:'end', c:'k b', renk:'crit'});
      s += S.cizgi([ [x0, Y(p.peep)],[x1, Y(p.peep)] ], {renk:'muted', w:1.2, kesik:true}) + S.t(x1 - 4, Y(p.peep) + 16, 'PEEP', {a:'end', c:'k m'});
      const imlec = Math.min(T, t / 6 * T);
      s += iz(S, P, 0, T, X, Y, imlec, {renk:'clin', w:2.6});
      s += S.t(X(1.5), Y(tepe) - 8, `pico ${S.f(tepe).replace('.', ',')}`, {a:'middle', c:'k b'});
      if (!dar) s += S.t(X(1.95) + 4, Y(plato) + 4, `meseta ${Math.round(plato)}`, {c:'k b', renk:'basic'});
      spontan.forEach(b => { s += S.t(X(b + 0.55), Y(p.peep + Math.max(p.ps, 0)) - 10, dar ? 's' : 'espontánea', {a:'middle', c:'k', renk:'accent'}); });
      [0, 5, 10, 15].forEach(v => { s += S.t(X(v), y1 + 18, String(v), {a:'middle', c:'k m'}); });
      s += S.t(x1, y1 + 36, 'Tiempo (s)', {a:'end', c:'k m'});
      s += S.rozet(x0 + (dar ? 90 : 130), y0 - 20, `${p.d === 't' ? '12/min oblig.' : '6/min oblig.'} · meseta ${Math.round(plato)}`, {dolgu:plato >= 30 ? 'crit-soft' : 'ok-soft', renk:plato >= 30 ? 'crit' : 'ok'});
      return s;
    },
    metin:p => {
      const plato = Math.round(p.peep + p.vt * DES.kg / DES.C);
      const ilk = p.d === 't'
        ? 'En el soporte total con CMV, AC o PCV se eligen por lo general 10–14 resp/min, 6 mL/kg de volumen corriente y una PEEP de 5–10 cmH₂O. Estos ajustes reducen la probabilidad de presiones pico >35–40 cmH₂O, de barotrauma y de volutrauma. [[K7 s. 2536]]'
        : 'En el soporte parcial, la SIMV se usa por lo general con <8 resp/min obligatorias. En la respiración espontánea, el paciente vence la resistencia del tubo, de la válvula a demanda y del circuito; una presión de soporte de 5–15 cmH₂O puede compensar esta carga. [[K7 s. 2537]]';
      const ikinci = plato >= 30
        ? ` En este pulmón esquemático, con ${p.vt} mL/kg la meseta es ≈${plato} cmH₂O. En el SDRA, un volumen corriente de 6 mL/kg en lugar de 12 y una meseta por debajo de 30 cmH₂O reducen la probabilidad de muerte. [[K7 s. 2537]]`
        : ` En este pulmón esquemático, con ${p.vt} mL/kg la meseta se mantiene en ≈${plato} cmH₂O. En el SDRA se busca un volumen corriente de 6 mL/kg y una meseta por debajo de 30 cmH₂O. [[K7 s. 2537]]`;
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
    baslik:'Presión y hallazgo asociado', vb:[640,290], vbDar:[360,384],
    secenek:sec('d', 'Patrón', [ ['n','Normal'],['k','Meseta ↑'],['o','Meseta ↑ + PA ↓'],['m','Pico ↑ + VT ↓'],['x','Pico brusco ↑ + PA ↓'] ]),
    ciz(S, t, p) {
      const a = ALARM[p.d], dar = S.dar, T = 7.4, peep = 5, nefesler = [0.4, 3.9];
      const x0 = dar ? 40 : 52, x1 = dar ? S.w - 14 : 410, y0 = 36, y1 = dar ? 186 : 240;
      const X = x => x0 + (x1 - x0) * x / T, Y = v => y1 - (y1 - y0) * v / 50;
      const Pa = (x, ref) => {
        for (let i = 0; i < 2; i++) { const u = x - nefesler[i]; if (u >= 0 && u < 3.4) return nefes(u, !ref && i === 1 && a.ani ? a.ani : ref ? ALARM.n : a, peep); }
        return peep;
      };
      let s = yEkseni(S, x0, Y, [0, 10, 20, 30, 40, 50], {x1});
      s += S.t(x0 - 6, y0 - 14, 'Presión de la vía aérea (cmH₂O)', {c:'k m'});
      if (p.d !== 'n') s += S.cizgi(seri(200, u => [X(u * T), Y(Pa(u * T, true))]), {renk:'muted', w:1.6, kesik:true});
      s += S.cizgi(seri(260, u => [X(u * T), Y(Pa(u * T, false))]), {renk:'clin', w:2.8});
      const i = a.ani ? 1 : 0, b = a.ani || a, nb = nefesler[i];
      s += S.t(X(nb + 1), Y(b.tepe) - 8, `pico ${b.tepe}`, {a:'middle', c:'k b'});
      s += S.t(X(nb + 1.45) + 4, Y(b.plato) - 7, `meseta ${b.plato}`, {c:'k b', renk:'basic'});
      if (a.oto) s += S.cizgi([ [X(6.6), Y(a.oto)],[X(7.3), Y(a.oto)] ], {renk:'warn', w:3}) + S.t(X(7.3), Y(a.oto) - 8, `oto-PEEP ≈${a.oto}`, {a:'end', c:'k b', renk:'warn'});
      if (p.d === 'm') s += S.ok([ [X(nb + 1.2), Y(b.plato)],[X(nb + 1.2), Y(b.tepe)] ], {renk:'warn', w:1.8, cift:true});
      if (p.d !== 'n') s += S.t(x1, y1 + 18, 'discontinua: normal', {a:'end', c:'k m'});
      /* sağ / alt panel: arter basıncı + ekshale Vt */
      const px0 = dar ? 40 : 452, px1 = S.w - 14, py0 = dar ? 236 : 46, py1 = dar ? 300 : 136;
      const KX = x => px0 + (px1 - px0) * x / T, KY = v => py1 - (py1 - py0) * (v - 30) / 110;
      const kb = x => { const q = a.ani && x > 3.9 ? a.ani.kb : a.kb; const faz = (x / 0.8) % 1; const n = Math.exp(-((faz - 0.15) ** 2) / 0.005) + 0.3 * Math.exp(-((faz - 0.45) ** 2) / 0.006); return q[1] + (q[0] - q[1]) * Math.min(1, n); };
      s += S.t(px0, py0 - 12, 'Presión arterial (mmHg)', {c:'k m'});
      s += S.cizgi([ [px0, py0],[px0, py1],[px1, py1] ], {renk:'muted', w:1.2});
      s += S.cizgi(seri(300, u => [KX(u * T), KY(kb(u * T))]), {renk:'crit', w:2});
      const kbSon = a.ani ? a.ani.kb : a.kb;
      s += S.t(px1, py0 - 12, `${kbSon[0]}/${kbSon[1]}`, {a:'end', c:'k b', renk:kbSon[0] < 100 ? 'crit' : 'ink'});
      const vy = dar ? 340 : 190, vw = px1 - px0;
      s += S.t(px0, vy - 12, 'VT espirado', {c:'k m'});
      s += alan(S, px0, vy, vw, 16, 'line', 0.6) + alan(S, px0, vy, vw * a.vte / 500, 16, a.vte < 450 ? 'warn' : 'ok');
      s += S.t(px1, vy - 12, `${a.vte} mL`, {a:'end', c:'k b', renk:a.vte < 450 ? 'warn' : 'ink'});
      return s;
    },
    metin:p => ({
      n:'En cada respiración, evalúe conjuntamente las presiones pico y meseta, el volumen espirado y la circulación. La evolución de los valores monitorizados puede indicar que el problema está en el paciente, el tubo, el circuito o el ventilador. [[K7 s. 2538]]',
      k:'Si con el mismo volumen corriente la presión meseta aumenta, la distensibilidad puede haber empeorado. [[K7 s. 2538]]',
      o:'Si la presión meseta aumenta mientras la presión arterial desciende, puede haber hiperinsuflación dinámica (auto-PEEP). Desconectar al paciente del ventilador puede confirmar el diagnóstico y corregirla con rapidez. [[K7 s. 2538]]',
      m:'La presión pico aumenta, la meseta no cambia y el volumen corriente espirado disminuye. Una aspiración insuficiente o un tapón de moco grande aumenta la resistencia al flujo. [[K7 s. 2538]]',
      x:'Si la presión inspiratoria pico aumenta de forma brusca y a la vez aparece hipotensión súbita, tenga muy presente la posibilidad de un neumotórax. [[K7 s. 2538]]'
    })[p.d]
  });

  /* ---------- 6) Ayırma ve ekstübasyon: karar akışı ---------- */
  VIZ.yb05c_hazirlik = el => SEKIL.adim(el, {
    baslik:'Evaluación antes del destete', vb:[640,430], vbDar:[360,476], oto:false,
    ortak(S, i) {
      const dar = S.dar, dx = dar ? 82 : 210, hw = dar ? 76 : 112, hh = dar ? 40 : 36;
      const ys = dar ? [50, 148, 246, 344] : [46, 136, 226, 316];
      const ax = dar ? 276 : 500, aw = dar ? 160 : 210, ah = 48;
      const elmas = [ ['Causa','¿resuelta?'],['¿Criterios','clínicos?'],['RSBI','f / VT'],['Vía aérea','¿protegida?'] ];
      const eylem = [ ['Trate las causas reversibles,','continúe el soporte'],['Continúe el soporte,','luego repita'],['>120: mantenga algo','de soporte'],['Fin del soporte,','queda el tubo con balón'] ];
      const evet = ['Sí', 'Sí', '<105', 'Sí'], hayir = ['No', 'No', '>120', 'No'];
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
      s += S.kutu(dx - fw / 2, fy, fw, 46, {yazi:['Extubación'], yc:'b', renk:i === 3 ? 'ok' : 'line', dolgu:i === 3 ? 'ok-soft' : 'paper'});
      if (!dar) s += S.t(dx + fw / 2 + 12, fy + 20, ['O₂ 40–50% y PEEP <5 cmH₂O', 'con SaO₂ >90%'], {c:'k', renk:i === 3 ? 'ok' : 'muted', lh:16});
      return s;
    },
    adimlar:[
      {ad:'Causa', metin:'El proceso que requirió la ventilación debe haberse resuelto o estar controlado. Se abordan el broncoespasmo, la insuficiencia cardiaca, la infección, la malnutrición, la producción de CO₂ por exceso de hidratos de carbono, los trastornos acidobásicos, la anemia, la alteración de la conciencia y la falta de sueño. [[K7 s. 2539]]'},
      {ad:'¿Criterios', metin:'Por lo general se busca un pH >7,25, saturación arterial adecuada con una FiO₂ <0,5, respiración espontánea, estabilidad hemodinámica y ausencia de signos de isquemia miocárdica activa. [[K7 s. 2539]]'},
      {ad:'RSBI', metin:'En la pieza en T, la frecuencia respiratoria se divide por el volumen corriente espontáneo en litros. Si el índice es <105, la mayoría de los pacientes se extuban con éxito. Si es >120, se mantiene algo de soporte mecánico. [[K7 s. 2539–2540]]'},
      {ad:'Vía aérea', metin:'Si no se va a mantener una cánula de traqueostomía con balón, los reflejos de la vía aérea deben estar conservados y el paciente debe poder eliminar sus secreciones. Antes de la extubación, con O₂ al 40–50% y PEEP <5 cmH₂O, la SaO₂ debe ser >90%. [[K7 s. 2539–2541]]'}
    ]
  });

  /* ---------- 7) Ayırma yöntemleri: desteğin basamaklarla azaltılması ---------- */
  VIZ.yb05c_yontem = el => SEKIL.sahne(el, {
    baslik:'Método de destete', vb:[640,300], vbDar:[360,318],
    secenek:sec('y', 'Método', [ ['s','SIMV'],['p','PSV'],['t','Pieza en T'] ]),
    ciz(S, t, p) {
      const dar = S.dar, x0 = dar ? 40 : 60, x1 = S.w - 16, y0 = 64, y1 = S.h - 48, T = 180;
      const X = m => x0 + (x1 - x0) * m / T;
      let s = '', Y;
      if (p.y === 't') {
        Y = v => y1 - (y1 - y0) * v / 2;
        const deneme = [ [0,10],[40,15],[85,20],[135,25] ];
        s += alan(S, x0, Y(2), x1 - x0, Y(1) - Y(2), 'ok-soft', 0.45) + alan(S, x0, Y(1), x1 - x0, Y(0) - Y(1), 'basic-soft', 0.45);
        s += S.t(x0 + 6, Y(2) + 16, 'Pieza en T: espontánea', {c:'k b', renk:'ok'}) + S.t(x0 + 6, Y(0) - 8, 'Ventilador', {c:'k b', renk:'basic'});
        const yolu = [ [0, 1.5] ];
        deneme.forEach(([a, d]) => { yolu.push([a, 1.5], [a + d, 1.5], [a + d, 0.5]); const sonraki = deneme.find(z => z[0] > a); if (sonraki) yolu.push([sonraki[0], 0.5]); });
        yolu.push([T, 0.5]);
        s += S.cizgi(yolu.map(([m, v]) => [X(m), Y(v)]), {renk:'accent', w:3});
        deneme.forEach(([a, d]) => { s += S.t(X(a + d / 2), Y(1.5) - 12, `${d} min`, {a:'middle', c:'k b'}); });
        s += S.rozet(x0 + (dar ? 120 : 150), 26, '+5–10 min en cada prueba', {dolgu:'ok-soft', renk:'ok'});
      } else {
        const simv = p.y === 's', ust = simv ? 12 : 20, basamak = simv ? [10, 8, 6, 4] : [15, 12, 9, 6];
        Y = v => y1 - (y1 - y0) * v / ust;
        const hedef = simv ? [2, 4] : [5, 8];
        s += alan(S, x0, Y(hedef[1]), x1 - x0, Y(hedef[0]) - Y(hedef[1]), 'ok-soft', 0.8);
        s += S.t(x1 - 4, Y(hedef[1]) - 6, simv ? 'objetivo 2–4/min' : 'objetivo 5–8 cmH₂O', {a:'end', c:'k b', renk:'ok'});
        s += yEkseni(S, x0, Y, simv ? [0, 4, 8, 12] : [0, 5, 10, 15, 20], {x1});
        s += S.t(x0 - 6, y0 - 12, simv ? 'Frecuencia obligatoria (/min)' : 'Presión de soporte (cmH₂O)', {c:'k m'});
        const yolu = [];
        basamak.forEach((v, i) => { yolu.push([i * 30, v], [(i + 1) * 30, v]); });
        s += S.cizgi(yolu.map(([m, v]) => [X(m), Y(v)]), {renk:'accent', w:3});
        basamak.slice(1).forEach((v, i) => { s += S.t(X((i + 1) * 30) + 4, Y(basamak[i]) - 8, simv ? '−2' : '−3', {c:'k b', renk:'accent'}); });
        basamak.forEach((v, i) => { s += yol(S, `M${S.f(X((i + 1) * 30) - 6)} ${S.f(y1 - 4)} q6 -12 12 0 a6 6 0 1 1 -12 0 Z`, {dolgu:'crit-soft', renk:'crit', w:1.4}); });
        s += S.t(X(30) + 10, y1 - 20, dar ? 'gasometría' : 'gasometría (tras ≥15–30 min)', {c:'k', renk:'crit'});
        s += S.ok([ [X(120), Y(basamak[3])],[X(120), Y(0) - 2] ], {renk:'ok', w:2.4});
        s += dar ? S.t(x1, Y(1.2 * ust / 12), simv ? 'kesilir' : 'destetado', {a:'end', c:'k b', renk:'ok'}) : S.t(X(120) + 8, Y(1.2 * ust / 12), simv ? 'se suspende la ventilación' : 'se considera destetado', {c:'k b', renk:'ok'});
        s += S.rozet(x0 + (dar ? 128 : 160), 26, simv ? 'f <30/min · PaCO₂ <45–50' : 'VT 4–6 mL/kg · f <30/min', {dolgu:'accent-soft', renk:'accent'});
      }
      s += S.cizgi([ [x0, y1],[x1, y1] ], {renk:'muted', w:1.4});
      [0, 60, 120, 180].forEach(v => { s += S.t(X(v), y1 + 18, String(v), {a:'middle', c:'k m'}); });
      s += S.t(x1, y1 + 36, 'Tiempo (min, esquemático)', {a:'end', c:'k m'});
      return s;
    },
    metin:p => ({
      s:'En la SIMV, mientras la PaCO₂ sea <45–50 mmHg y la frecuencia respiratoria <30/min, la frecuencia obligatoria se reduce 1–2 resp/min. La gasometría se controla al menos 15–30 minutos después de cada ajuste; cuando la frecuencia llega a 2–4/min, si la oxigenación es adecuada, se suspende la ventilación. [[K7 s. 2540–2541]]',
      p:'En la PSV, el soporte se reduce 2–3 cmH₂O cada vez. El objetivo es un volumen corriente de 4–6 mL/kg, una frecuencia por debajo de 30/min y una gasometría aceptable; cuando el soporte baja a 5–8 cmH₂O, se considera al paciente destetado. [[K7 s. 2541]]',
      t:'En un paciente que lleva mucho tiempo intubado se pueden empezar pruebas intermitentes de 10–30 minutos; si el paciente está cómodo, el tiempo se alarga por lo general 5–10 minutos en cada prueba. La prueba se interrumpe si aparecen fatiga, tiraje, taquipnea, taquicardia, arritmia o cambios en la presión arterial. [[K7 s. 2541]]'
    })[p.y]
  });

  /* ---------- 8) PEEP titrasyonu: kalp kesiti + oksijenasyon/debi eğrileri ---------- */
  const SAT = P => 84 + 13 * (1 - Math.exp(-P / 7));
  const DEBI = (P, h) => 100 - 45 / (1 + Math.exp(-(P - (h ? 19 : 15)) / 2.2));
  const SUNUM = (P, h) => DEBI(P, h) * SAT(P) / SAT(0);
  VIZ.yb05c_titrasyon = el => SEKIL.sahne(el, {
    baslik:'Presión, circulación y titulación', vb:[640,310], vbDar:[360,540], hareket:true, sure:12,
    secenek:sec('h', 'Volumen intravascular', [ ['0','Habitual'],['1','Aporte de volumen'] ]),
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
      s += S.t(rx, ry, 'VD', {a:'middle', c:'k b'}) + S.t(lx, ly, 'VI', {a:'middle', c:'k b'});
      const [vx, vy] = L(-150, -130); s += S.t(vx, vy, 'retorno venoso', {c:'k', renk:'basic'});
      const [ix, iy] = L(20, 140); s += S.t(ix, iy, 'presión intratorácica', {a:'middle', c:'k m'});
      if (sp > 0.25) { const [sx, sy] = L(-18, -62); s += S.t(sx, sy, 'septo a la izq.', {a:'middle', c:'k b', renk:'warn'}); }
      /* grafik */
      const gx0 = dar ? 48 : 352, gx1 = dar ? 316 : 592, gy0 = dar ? 300 : 46, gy1 = dar ? 486 : 248;
      const X = v => gx0 + (gx1 - gx0) * v / 20, YS = v => gy1 - (gy1 - gy0) * (v - 80) / 20, YD = v => gy1 - (gy1 - gy0) * (v - 40) / 80;
      s += yEkseni(S, gx0, YS, [80, 85, 90, 95, 100], {x1:gx1});
      [40, 80, 120].forEach(v => { s += S.t(gx1 + 6, YD(v) + 5, String(v), {c:'k m'}); });
      s += S.t(gx0 - 6, gy0 - 14, 'SaO₂ %', {c:'k', renk:'basic'}) + S.t(gx1 + 6, gy0 - 14, '% del basal', {a:'end', c:'k', renk:'clin'});
      s += S.cizgi([ [gx0, YS(89)],[gx1, YS(89)] ], {renk:'basic', w:1.2, kesik:true}) + S.t(gx0 + 6, YS(89) + 16, 'objetivo >88–90%', {c:'k', renk:'basic'});
      s += S.cizgi([ [X(15), gy0],[X(15), gy1] ], {renk:'warn', w:1.4, kesik:true}) + S.t(X(15) + 4, gy1 - 8, '>15', {c:'k b', renk:'warn'});
      s += S.cizgi(seri(100, u => [X(20 * u), YS(SAT(20 * u))]), {renk:'basic', w:2.6});
      s += S.cizgi(seri(100, u => [X(20 * u), YD(DEBI(20 * u, h))]), {renk:'clin', w:2.6});
      s += S.cizgi(seri(100, u => [X(20 * u), YD(SUNUM(20 * u, h))]), {renk:'accent', w:3.4});
      s += S.t(X(20) - 2, YD(DEBI(20, h)) + 18, 'GC', {a:'end', c:'k b', renk:'clin'});
      s += S.t(X(1), YD(SUNUM(1, h)) - 22, 'aporte de O₂', {c:'k b', renk:'accent'});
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
      let m = `PEEP ${P} cmH₂O: GC esquemático ${d}%, aporte de O₂ ${o}%. `;
      if (P > 15) m += 'La depresión circulatoria aparece sobre todo cuando la presión al final de la espiración es >15 cmH₂O. La sobredistensión puede aumentar el volumen del ventrículo derecho, desplazar el tabique hacia la izquierda y reducir el llenado del ventrículo izquierdo. [[K7 s. 2546]]';
      else if (P > 8) m += 'A medida que aumentan la presión media de la vía aérea y la presión intratorácica, el GC puede disminuir; el mecanismo principal es la obstrucción del retorno venoso. La transmisión de la presión al tórax es directamente proporcional a la distensibilidad. [[K7 s. 2546]]';
      else m += 'La PEEP se aumenta por lo general en escalones de 2–5 cmH₂O. Un objetivo que se recomienda con frecuencia es una SaO₂ >88–90% con FiO₂ ≤50%; como alternativa, una saturación venosa mixta de O₂ >50–60%. [[K7 s. 2547]]';
      if (h) m += ' Aumentar el volumen intravascular suele compensar en parte la caída del GC. [[K7 s. 2546]]';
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
    baslik:'Hallazgo asociado a la atelectasia', vb:[640,286], vbDar:[360,236], hareket:true, sure:8,
    secenek:sec('s', 'Situación', [ ['t','Secreciones espesas + hipoxemia'],['a','Sin retención de secreciones'],['i','Espirometría incentivada'] ]),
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
      s += L(dar ? 20 : 60, dar ? 210 : 196, 'Bronquio', {renk:'muted'});
      s += L(dar ? 440 : 470, dar ? 30 : 26, acikU > 0.6 ? 'alvéolos abiertos' : 'atelectasia', {a:'middle', c:'k b', renk:acikU > 0.6 ? 'basic' : 'warn'});
      if (!dar) s += L(470, 270, 'alvéolos abiertos', {a:'middle', renk:'basic'});
      if (d === 't' && tikac > 0 && !dar) s += L(330, 60, 'tapón de secreciones espesas', {a:'middle', c:'k b', renk:'warn'});
      if (d === 't' && kateter > 0 && !dar) s += L(110, 100, 'sonda de aspiración', {a:'middle'});
      if (d === 'a' && !dar) s += L(110, 100, 'CPAP con mascarilla / VPP por tubo', {a:'middle', c:'k b', renk:'clin'});
      if (d === 'i' && t >= 2 && t < 4.5) s += S.rozet(dar ? 290 : 300, dar ? 120 : 140 + 76, 'mantener 2–3 s', {dolgu:'ok-soft', renk:'ok'});
      return s;
    },
    metin:p => ({
      t:'Si la atelectasia y la hipoxemia se acompañan de secreciones abundantes y espesas, puede ser necesaria la aspiración con sonda o con fibrobroncoscopio. El agua en aerosol, los mucolíticos, la percusión, la vibración y el drenaje postural ayudan a aflojar y eliminar las secreciones. [[K7 s. 2547–2548]]',
      a:'En la atelectasia sin retención de secreciones, una CPAP breve con mascarilla o la ventilación con presión positiva por el tubo traqueal suele ser eficaz para reexpandir el pulmón. [[K7 s. 2548]]',
      i:'En la inspiración máxima sostenida con espirómetro incentivador, el paciente hace una inspiración completa, mantiene el aire 2–3 segundos y luego espira. La maniobra puede estimular la tos y ayuda a prevenir la atelectasia y a mantener el volumen pulmonar. [[K7 s. 2548]]'
    })[p.s]
  });

  /* ---------- T-parçası ve pozisyon resimleri ---------- */
  const nokta = (x, y, ad, metin) => ({x, y, ad, metin});
  VIZ.yb05c_sekresyon_res = el => SEKIL.cizim(el, {
    baslik:'Tapón de moco y atelectasia segmentaria',
    giris:'En la vista frontal, el pulmón derecho del paciente queda a la izquierda. Siga el trayecto de la sonda hasta el tapón.',
    gorunumler:[{ad:'Árbol bronquial', resim:'../img/yogun/05c-aspirasyon.webp', en:1024, boy:683, noktalar:[
      nokta(487, 73, 'Tubo endotraqueal', 'El libro indica que la aspiración puede hacerse con sonda o con fibrobroncoscopio. En el dibujo, la sonda avanza por el interior del tubo traqueal hasta el bronquio. [[K7 s. 2548]]'),
      nokta(505, 190, 'Balón', 'El balón es la parte inflada que rodea el tubo dentro de la tráquea. Este detalle forma parte del dibujo; el libro no lo explica en esta página.'),
      nokta(407, 377, 'Sonda de aspiración', 'La aspiración con sonda se considera cuando las secreciones abundantes y espesas se acompañan de atelectasia e hipoxemia. [[K7 s. 2548]]'),
      nokta(245, 518, 'Tapón de moco', 'En el dibujo, una secreción densa obstruye una rama bronquial. Las secreciones abundantes y espesas pueden acompañar a la atelectasia y la hipoxemia. [[K7 s. 2548]]'),
      nokta(125, 602, 'Segmento atelectásico', 'La zona oscura tras el tapón muestra el segmento atelectásico (que ha perdido la aireación). [[K7 s. 2548]]'),
      nokta(790, 214, 'Segmento aireado', 'El tejido rosado muestra el pulmón que conserva la aireación. En la atelectasia sin retención de secreciones, una CPAP breve con mascarilla o la ventilación con presión positiva por el tubo suele ser eficaz. [[K7 s. 2548]]'),
      nokta(512, 330, 'Carina', 'Es el lugar donde la tráquea se divide en los dos bronquios principales. En el dibujo, la sonda gira aquí hacia el bronquio principal derecho del paciente; este trayecto es esquemático.')
    ]}]
  });
  VIZ.yb05c_tparca = el => SEKIL.cizim(el, {
    baslik:'Las tres ramas de la pieza en T', giris:'En la pieza en T se observa la respiración espontánea sin administrar respiraciones mecánicas. [[K7 s. 2541]]',
    gorunumler:[{ad:'Conexiones', resim:'../img/yogun/05c-t-parcasi.webp', en:1024, boy:683, noktalar:[
      nokta(244, 217, 'Entrada proximal', 'La mezcla humidificada de oxígeno y aire entra en la pieza en T por este tubo corrugado. [[K7 s. 2541]]'),
      nokta(513, 352, 'Conexión al paciente', 'Por esta rama, la pieza en T se conecta directamente al tubo endotraqueal o a la cánula de traqueostomía. [[K7 s. 2541]]'),
      nokta(924, 218, 'Salida distal', 'El gas sale por esta rama; si durante la inspiración toda la niebla se aspira hacia atrás, el flujo de entrada es insuficiente. [[K7 s. 2541]]')
    ]}]
  });
  VIZ.yb05c_pozisyon = el => SEKIL.cizim(el, {
    baslik:'Dos posiciones del paciente en cuidados intensivos', giris:'La elección de la posición depende del riesgo de neumonía y de la necesidad de oxigenación. [[K7 s. 2538]]',
    gorunumler:[{ad:'Perfil', resim:'../img/yogun/05c-pozisyon.webp', en:1024, boy:683, noktalar:[
      nokta(330, 142, 'Cabecera elevada', 'En el paciente crítico con ventilación mecánica se usa la posición con la cabecera elevada para reducir el riesgo de neumonía asociada a la ventilación mecánica. [[K7 s. 2538]]'),
      nokta(338, 484, 'Prono', 'Puede ser necesaria la posición en decúbito prono para mejorar la oxigenación; el libro cita como ejemplo a los pacientes con COVID-19. [[K7 s. 2538]]')
    ]}]
  });

  /* ---------- 10) PEEP ve CPAP: hava yolu basıncı izi, inspiratuvar akımın etkisi ---------- */
  VIZ.yb05c_iz = el => SEKIL.sahne(el, {
    baslik:'Variación de la presión de la vía aérea en el tiempo', vb:[640,290], vbDar:[360,318], hareket:true, sure:7,
    param:[{id:'akim', ad:'Flujo en respiración espontánea', min:0, max:90, adim:5, deger:15, birim:'L/min'},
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
      s += S.t(X(3), y0 - 16, dar ? 'Mecánica + PEEP' : 'Ciclo mecánico + PEEP', {a:'middle', c:'k b', renk:'clin'});
      s += S.t(X(9), y0 - 16, p.akim >= 60 ? (dar ? 'Espontánea: CPAP' : 'Espontánea con CPAP pura') : (dar ? 'Espontánea + PEEP' : 'Espontánea + PEEP'), {a:'middle', c:'k b', renk:'accent'});
      s += yEkseni(S, x0, Y, [0, 10, 20, 30], {x1});
      s += S.t(x0 - 6, y0 - 34, 'cmH₂O', {c:'k m'});
      s += S.cizgi([ [x0, Y(0)],[x1, Y(0)] ], {renk:'ink', w:1.4}) + S.t(x1 - 4, Y(0) + 16, 'presión atmosférica', {a:'end', c:'k m'});
      s += S.cizgi([ [x0, Y(p.peep)],[x1, Y(p.peep)] ], {renk:'muted', w:1.4, kesik:true});
      s += iz(S, P, 0, T, X, Y, Math.min(T, t / 6 * T), {renk:'ink', w:2.6});
      const en = p.peep - dusus;
      s += S.cizgi([ [X(6.4), Y(en)],[X(7.6), Y(en)] ], {renk:dusus > 1 ? 'warn' : 'ok', w:2});
      s += S.t(X(7.7), Y(en) + (dusus > 1 ? 16 : 22), `mínima ${S.f(en).replace('.', ',')}`, {c:'k b', renk:dusus > 1 ? 'warn' : 'ok'});
      [0, 3, 6, 9, 12].forEach(v => { s += S.t(X(v), y1 + 18, String(v), {a:'middle', c:'k m'}); });
      s += S.t(x1, y1 + 36, 'Tiempo (s)', {a:'end', c:'k m'});
      return s;
    },
    metin:p => p.akim >= 60
      ? `Flujo de gas ${p.akim} L/min: el sistema de CPAP pura, con un flujo continuo o a demanda de 60–90 L/min, evita que la presión descienda claramente por debajo del nivel espiratorio en la inspiración espontánea; la presión se mantiene positiva en ambas fases. [[K7 s. 2542–2543]]`
      : `Flujo de gas ${p.akim} L/min: en la inspiración espontánea la presión desciende por debajo del nivel espiratorio. En la respiración mecánica, la válvula de PEEP mantiene la presión positiva en la espiración; a medida que aumenta el flujo de gas inspiratorio, la PEEP se convierte gradualmente en CPAP. [[K7 s. 2542–2544]] Una válvula a demanda de respuesta lenta aumenta el trabajo inspiratorio. [[K7 s. 2543]]`
  });

  /* ---------- 11) Basınç–hacim eğrisi: IP ve aşırı gerilme ---------- */
  const PV = P => 0.15 + 2.2 / (1 + Math.exp(-(P - 15) / 3.5));
  const IP = 15 - 1.317 * 3.5, UST = 15 + 1.317 * 3.5;
  VIZ.yb05c_egri = el => SEKIL.grafik(el, {
    baslik:'Curva presión–volumen esquemática del pulmón', vb:[640,330], vbDar:[380,370],
    x:{min:0, max:40, ad:'Presión de la vía aérea (cmH₂O)', adimlar:[0, 10, 20, 30, 40]},
    y:{min:0, max:2.5, ad:'Volumen (L, esquemático)', adimlar:[0, 0.5, 1, 1.5, 2, 2.5]},
    param:[{id:'peep', ad:'PEEP / CPAP', min:0, max:30, adim:1, deger:5, birim:'cmH₂O'}],
    bolgeler:() => [{x1:0, x2:IP, renk:'warn-soft', ad:'cerrado'}, {x1:UST + 3, x2:40, renk:'crit-soft', ad:'E'}],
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
      const bolge = p.peep < IP - 2 ? 'La respiración corriente comienza en la zona de los alvéolos cerrados, de modo que el mismo aumento de presión de 8 cmH₂O aporta poco volumen. [[K7 s. 2544–2545]]'
        : p.peep <= UST - 2 ? 'PEEP por encima del IP: los alvéolos colapsados se abren, un pequeño cambio de presión produce un gran cambio de volumen y el cortocircuito intrapulmonar disminuye. [[K7 s. 2544–2545]]'
        : 'Zona E: en los alvéolos sobredistendidos la distensibilidad cae, aumentan la ventilación del espacio muerto y el trabajo respiratorio, y la compresión de los capilares puede aumentar la poscarga del ventrículo derecho. Con PEEP o CPAP >20 cmH₂O el barotrauma es más frecuente. [[K7 s. 2545]]';
      return `PEEP ${p.peep} → ${Math.min(40, p.peep + 8)} cmH₂O: ΔV ≈${dv} mL, pendiente ≈${c} mL/cmH₂O (esquemático). ` + bolge;
    }
  });
})();
