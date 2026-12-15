(function () {
  'use strict';
  const VIZ = window.VIZ;
  const mid = {a:'middle', c:'b'};
  const midK = {a:'middle', c:'k'};
  // Dolgulu/çizgili serbest yol (renkler kit adlarıyla).
  const P = (S, d, dolgu, cizgi, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  // Düğüm noktaları arasında yumuşak (kosinüs) geçişli eğri.
  function yumusak(dugum, n = 14) {
    const out = [];
    for (let i = 0; i < dugum.length - 1; i++) {
      const [x0, y0] = dugum[i], [x1, y1] = dugum[i + 1];
      for (let k = 0; k < n; k++) { const u = k / n, e = (1 - Math.cos(Math.PI * u)) / 2; out.push([x0 + (x1 - x0) * u, y0 + (y1 - y0) * e]); }
    }
    out.push(dugum[dugum.length - 1]);
    return out;
  }
  // Üst ve alt eğri arasındaki alan.
  const alan = (S, ust, alt, dolgu, cizgi, op = 1) =>
    P(S, S.d(ust.concat(alt.slice().reverse())) + 'Z', dolgu, cizgi, 1.4, `;opacity:${op}`);

  /* ---------- 1) Biliş zaman noktaları: bildirilen oranlar + başlangıç ölçümünün önemi ---------- */
  VIZ.kl20b_zaman = el => SEKIL.sahne(el, {baslik:'Cognición perioperatoria: tasas y valor basal',
    vb:[640,340], vbDar:[360,382], hareket:true, sure:8,
    secenek:{id:'g', ad:'Vista', liste:[{d:'oran',ad:'Tasas descritas'},{d:'normal',ad:'Basal normal'},{d:'bozuk',ad:'Basal alterado'}]},
    ciz(S, t, p) {
      const d = S.dar, L = d ? 50 : 72, R = S.w - (d ? 12 : 22), T = 34, B = d ? 292 : 250;
      const xs = [0.14, 0.5, 0.86].map(u => L + (R - L) * u);
      const zad = d ? ['Antes', 'semana 1', 'mes 3'] : ['Preoperatorio', 'Primera semana', 'Hasta tres meses'];
      let s = `<path d="M${L} ${T-6}V${B}H${R}" class="sk-eksen"/>`;
      xs.forEach((x, i) => { s += S.t(x, B + 22, zad[i], mid); });
      if (p.g === 'oran') {
        const Y = v => B - (B - T) * v / 40, bw = d ? 56 : 84, g = Math.min(1, t / 1.4);
        [0, 10, 20, 30, 40].forEach(v => { s += `<line x1="${L}" x2="${R}" y1="${Y(v)}" y2="${Y(v)}" class="sk-izgara"/>` + S.t(L - 8, Y(v) + 5, v + '\x25', {a:'end', c:'k m'}); });
        const bar = [
          {v:20, renk:'basic', yazi:'20%', grup:d ? ['Artroplastia','electiva'] : ['Artroplastia total','electiva']},
          {v:30, renk:'accent', yazi:'≤ 30%', grup:d ? ['Anciano','quirúrgico'] : ['Ancianos','operados']},
          {v:10, v2:15, renk:'clin', yazi:'10–15%', grup:d ? ['> 60 años,','cirugía mayor'] : ['> 60 años,','cirugía mayor']}
        ];
        bar.forEach((b, i) => {
          const x = xs[i] - bw / 2, h = (B - Y(b.v)) * g;
          s += S.kutu(x, B - h, bw, h, {dolgu:b.renk + '-soft', renk:b.renk, r:4, w:2});
          if (b.v2) { const h2 = (Y(b.v) - Y(b.v2)) * g; s += S.kutu(x, B - h - h2, bw, h2, {dolgu:'paper', renk:b.renk, r:4, kesik:true}); }
          s += S.t(xs[i], Y(b.v2 || b.v) - 9, b.yazi, {a:'middle', c:'b', renk:b.renk});
          s += S.t(xs[i], B + (d ? 44 : 42), b.grup, {a:'middle', c:'k m', lh:d ? 17 : 15});
        });
        s += S.t(L + 4, T - 14, d ? 'Pacientes con alteración (%)' : 'Pacientes con alteración cognitiva (%)', {c:'k m'});
        return s;
      }
      // Tek hasta izi (şematik test puanı).
      const Y = v => B - (B - T) * v / 100, xc = L + (R - L) * 0.3, esik = 60;
      s += `<rect x="${L}" y="${Y(esik)}" width="${R - L}" height="${B - Y(esik)}" style="fill:${S.renk('crit-soft')};opacity:.45"/>`;
      s += S.cizgi([ [L, Y(esik)], [R, Y(esik)] ], {renk:'crit', w:1.6, kesik:true}) + S.t(R - 4, Y(esik) + 18, 'Umbral de alteración', {a:'end', c:'k', renk:'crit'});
      s += S.cizgi([ [xc, T - 4], [xc, B] ], {renk:'muted', w:1.4, kesik:true}) + S.t(xc + 6, T + 8, 'Cirugía', {c:'k b', renk:'muted'});
      s += S.t(L + 4, T - 14, 'Puntuación neuroconductual (esquema)', {c:'k m'});
      const iz = {
        normal: yumusak([ [L, 82], [xs[0], 82], [xc, 82], [xc + 18, 50], [xs[1], 53], [xs[2], 76], [R, 78] ].map(([x, v]) => [x, Y(v)])),
        bozuk: yumusak([ [L, 55], [xs[0], 55], [xc, 55], [xc + 18, 48], [xs[1], 52], [xs[2], 53], [R, 53] ].map(([x, v]) => [x, Y(v)]))
      };
      const diger = p.g === 'normal' ? 'bozuk' : 'normal';
      s += S.cizgi(iz[diger], {renk:'muted', w:2, soluk:true});
      s += S.cizgi(iz[p.g], {renk:p.g === 'normal' ? 'basic' : 'clin', w:3.5});
      const v0 = p.g === 'normal' ? 82 : 55, v1 = p.g === 'normal' ? 53 : 52;
      s += S.daire(xs[0], Y(v0), 7, {dolgu:'paper', renk:'ink', w:2.4});
      s += S.daire(xs[1], Y(v1), 7, {dolgu:'crit', renk:'paper', w:2});
      s += S.ok([ [xs[1] + 18, Y(v0)], [xs[1] + 18, Y(v1) - 6] ], {renk:'ink', w:2});
      s += S.cizgi([ [xs[0] + 9, Y(v0)], [xs[1] + 18, Y(v0)] ], {renk:'ink', w:1, kesik:true});
      s += S.t(xs[1] + 26, (Y(v0) + Y(v1)) / 2 + 5, p.g === 'normal' ? (d ? 'Pérdida nueva' : 'Pérdida nueva: gran descenso') : (d ? 'Diferencia pequeña' : 'Diferencia pequeña: pérdida previa'), {c:'k b'});
      s += S.t(xs[0], Y(v0) - 14, d ? 'Basal' : 'Medición basal', {a:'middle', c:'k b'});
      const q = S.boyunca(iz[p.g], (t % 8) / 8);
      s += S.daire(q[0], q[1], 5.5, {dolgu:'accent', renk:'paper', w:2});
      return s;
    },
    metin:p => p.g === 'oran'
      ? 'Las tres columnas proceden de tres grupos distintos de pacientes: el 20% de quienes acudían para una artroplastia total electiva tenía una alteración basal, hasta el 30% de los ancianos operados presenta una prueba anormal en la primera semana, y en el 10–15% de los pacientes de más de 60 años sometidos a cirugía mayor se ha demostrado DCPO hasta los tres meses. [[K7 s. 1741]] [[K7 s. 1744]]'
      : p.g === 'normal'
        ? 'En el paciente cuya puntuación inicial supera el umbral, una puntuación baja en la primera semana indica una pérdida nueva. En algunos pacientes la pérdida puede ser prolongada o permanente. [[K7 s. 1741]] [[K7 s. 1744]]'
        : 'En el paciente cuya puntuación inicial ya está por debajo del umbral, el resultado de la primera semana apenas varía. Sin medición basal, este resultado puede reflejar una alteración previa a la operación. [[K7 s. 1741]]'
  });

  /* ---------- 2) Deliryum: yatkınlık zemini + perioperatif tetikleyiciler (şematik eşik modeli) ---------- */
  VIZ.kl20b_risk = el => SEKIL.sahne(el, {baslik:'Predisposición y desencadenantes',
    vb:[640,310], vbDar:[360,346],
    param:[{id:'y', ad:'N.º de factores predisponentes', min:0, max:4, adim:1, deger:2}],
    secenek:{id:'tk', ad:'Desencadenantes', liste:[{d:'c',ad:'Solo la operación'},{d:'h',ad:'+ Hipoxemia precoz'},{d:'e',ad:'+ Infección tardía'}]},
    ciz(S, t, p) {
      const d = S.dar, L = d ? 16 : 26, R = S.w - (d ? 12 : 20), T = 48, B = d ? 330 : 262;
      const X = u => L + (R - L) * u / 4, Y = v => B - (B - T) * v / 160, N = 96;
      const g = (x, m, sd) => Math.exp(-((x - m) ** 2) / (2 * sd * sd));
      const taban = () => p.y * 17;
      const cer = x => 58 * g(x, 1.5, 0.3) + (x < 1.5 ? 22 * g(x, 1.5, 0.3) : 22 * Math.exp(-(x - 1.5) / 1.3));
      const ek = x => p.tk === 'h' ? 44 * g(x, 2.45, 0.26) : p.tk === 'e' ? 48 * g(x, 3.4, 0.28) : 0;
      const top = x => taban() + cer(x) + ek(x), ESIK = 110;
      const ornek = f => Array.from({length:N + 1}, (_, k) => { const x = 4 * k / N; return [X(x), Y(f(x))]; });
      let s = '';
      const evre = d ? ['Antes', 'Operación', 'Precoz', 'Tardío'] : ['Preoperatorio', 'Intraoperatorio', 'Postoperatorio precoz', 'Postoperatorio tardío'];
      for (let i = 0; i < 4; i++) {
        if (i) s += S.cizgi([ [X(i), T - 14], [X(i), B] ], {renk:'line', w:1.2});
        s += S.t(X(i + 0.5), T - 22, evre[i], {a:'middle', c:'k b'});
      }
      s += S.cizgi([ [L, B], [R, B] ], {renk:'ink', w:1.6});
      const sifir = ornek(() => 0), tb = ornek(taban), cr = ornek(x => taban() + cer(x)), tp = ornek(top);
      if (p.y) s += alan(S, tb, sifir, 'basic-soft', 'basic');
      s += alan(S, cr, tb, 'accent-soft', 'accent');
      if (p.tk !== 'c') s += alan(S, tp, cr, 'warn-soft', 'warn');
      s += alan(S, ornek(x => Math.max(ESIK, top(x))), ornek(() => ESIK), 'crit', 'crit', 0.55);
      s += S.cizgi([ [L, Y(ESIK)], [R, Y(ESIK)] ], {renk:'crit', w:1.8, kesik:true});
      s += S.t(R - 4, Y(ESIK) - 7, d ? 'Umbral de delirium' : 'Umbral de delirium (esquema)', {a:'end', c:'k b', renk:'crit'});
      if (p.y) s += S.t(X(0.5), Y(taban() / 2) + 5, d ? 'Predisposición' : 'Predisposición (propia del paciente)', {a:'middle', c:'k b'});
      s += S.t(X(d ? 1.5 : 1.5), Y(taban() + 40) + 5, d ? ['Cirugía +','anestesia'] : 'Cirugía + anestesia', {a:'middle', c:'k b', lh:16});
      s += S.t(X(2.75), Y(taban() + 8) + 5, 'Dolor', {a:'middle', c:'k'});
      if (p.tk === 'h') s += S.t(X(2.45), Y(top(2.45)) - 8, 'Hipoxemia', {a:'middle', c:'k b', renk:'warn'});
      if (p.tk === 'e') s += S.t(X(3.4), Y(top(3.4)) - 8, 'Infección', {a:'middle', c:'k b', renk:'warn'});
      return s;
    },
    metin:p => {
      const g = (x, m, sd) => Math.exp(-((x - m) ** 2) / (2 * sd * sd));
      let tepe = 0;
      for (let k = 0; k <= 80; k++) { const x = 4 * k / 80; const v = p.y * 17 + 58 * g(x, 1.5, 0.3) + (x < 1.5 ? 22 * g(x, 1.5, 0.3) : 22 * Math.exp(-(x - 1.5) / 1.3)) + (p.tk === 'h' ? 44 * g(x, 2.45, 0.26) : p.tk === 'e' ? 48 * g(x, 3.4, 0.28) : 0); tepe = Math.max(tepe, v); }
      const asti = tepe > 110;
      return (asti ? '<b>Umbral superado.</b> ' : '<b>Por debajo del umbral.</b> ') +
        'Factores de predisposición como la demencia, el deterioro cognitivo leve o la pérdida auditiva o visual aumentan el riesgo basal. A estos factores se suman la cirugía de fractura de cadera, la hipotensión, los fármacos, la hipoxemia precoz, la infección tardía y el dolor. [[K7 s. 1742]] ' +
        (p.y >= 3 ? 'En el paciente con un riesgo basal alto, la operación por sí sola puede superar el umbral; el delirium es frecuente en quienes ya tenían deterioro cognitivo. [[K7 s. 1741]]' : 'En el paciente poco predispuesto se necesitan desencadenantes adicionales para superar el umbral.');
    }
  });

  /* ---------- 3) Dağılım hacmi + klirens: aynı doz, iki "kap" (animasyon) ---------- */
  VIZ.kl20b_dagilim = el => SEKIL.sahne(el, {baslik:'Misma dosis, distinto volumen de distribución y aclaramiento',
    vb:[640,330], vbDar:[360,500], hareket:true, sure:10,
    secenek:{id:'coz', ad:'Solubilidad', liste:[{d:'su',ad:'Fármaco hidrosoluble'},{d:'yag',ad:'Fármaco liposoluble'}]},
    ciz(S, t, p) {
      const d = S.dar, su = p.coz === 'su', tau = t * 0.3;
      const hs = [{ad:'Adulto joven', V:1, CL:1, renk:'basic', alt:'Referencia'},
                  {ad:'Anciano', V:su ? 0.78 : 1.45, CL:0.75, renk:'clin', alt:su ? 'Agua corporal ↓' : 'Grasa ↑'}];
      hs.forEach(h => { h.k = h.CL / h.V; h.c = t => Math.exp(-h.k * t) / h.V; });
      const alt = d ? 236 : 236, ust = alt - 160, cx = d ? [92, 262] : [106, 298];
      let s = '';
      hs.forEach((h, i) => {
        const w = 100 * h.V, x1 = cx[i] - w / 2, x2 = cx[i] + w / 2, lv = 92 * h.c(tau);
        // Sıvı (ilaç dağılan hacim) ve kap duvarı.
        s += S.kutu(x1 + 2, alt - Math.max(lv, 2), w - 4, Math.max(lv, 2), {dolgu:h.renk + '-soft', renk:'none', r:6, w:0});
        s += S.cizgi([ [x1 - 6, ust], [x1, ust + 4], [x1, alt - 8], [x1 + 8, alt], [x2 - 8, alt], [x2, alt - 8], [x2, ust + 4], [x2 + 6, ust] ], {renk:'ink', w:2.6});
        s += S.cizgi([ [x1 + 2, alt - lv], [x2 - 2, alt - lv] ], {renk:h.renk, w:2.5});
        // İlaç molekülleri: kalan miktar kadar nokta, hacme yayılmış.
        const n = Math.round(10 * Math.exp(-h.k * tau));
        for (let j = 0; j < n; j++) {
          const u = (j * 0.618 + 0.1) % 1, v = (j * 0.37 + 0.2) % 1;
          const px = x1 + 10 + u * (w - 20) + 3 * Math.sin(t * 2 + j), py = alt - 6 - v * Math.max(lv - 12, 0) + 2 * Math.cos(t * 1.7 + j);
          s += S.daire(px, py, 4.2, {dolgu:'clin', renk:'paper', w:1});
        }
        // Klirens: kabın altından çıkan boru.
        const boru = [ [x2 - 14, alt], [x2 - 14, alt + 22], [x2 + 18, alt + 22] ];
        s += S.cizgi(boru, {renk:'ink', w:9}) + S.cizgi(boru, {renk:'paper', w:5});
        if (lv > 3) s += S.akis(boru, t, {renk:'clin', n:3, hiz:0.5 * h.CL, r:2.6});
        s += S.t(x2 + 24, alt + 27, d ? 'Cl' : 'Cl', {c:'k m'});
        // Doz oku.
        s += S.ok([ [cx[i], ust - 30], [cx[i], ust - 4] ], {renk:'clin', w:2.5}) + S.t(cx[i], ust - 36, 'Misma dosis', {a:'middle', c:'k b', renk:'clin'});
        s += S.t(cx[i], alt + 52, h.ad, mid) + S.t(cx[i], alt + 72, h.alt, {a:'middle', c:'k m'});
        if (i) s += S.t(cx[i], alt + 90, d ? 'Cl ↓' : 'Aclaramiento hepático/renal ↓', {a:'middle', c:'k m'});
      });
      // Konsantrasyon–zaman eğrisi.
      const g0 = d ? {l:46, r:346, t:356, b:470} : {l:432, r:626, t:56, b:236};
      const GX = v => g0.l + (g0.r - g0.l) * v / 3, GY = v => g0.b - (g0.b - g0.t) * v / 1.4;
      s += `<path d="M${g0.l} ${g0.t - 8}V${g0.b}H${g0.r}" class="sk-eksen"/>`;
      s += S.t(g0.l + 4, g0.t - 14, 'C plasmática (esquema)', {c:'k m'}) + S.t(g0.r, g0.b + 20, 'Tiempo →', {a:'end', c:'k m'});
      hs.forEach((h, i) => {
        const pts = Array.from({length:61}, (_, k) => { const v = 3 * k / 60; return [GX(v), GY(h.c(v))]; });
        s += S.cizgi(pts, {renk:h.renk, w:3, kesik:h.V === 1});
        const th = Math.LN2 / h.k;
        if (th < 3) s += S.cizgi([ [GX(th), GY(h.c(th))], [GX(th), g0.b] ], {renk:h.renk, w:1.3, kesik:true}) + S.t(GX(th) + (i ? 14 : -14), g0.b + 20, 't½', {a:'middle', c:'k b', renk:h.renk});
      });
      s += S.cizgi([ [GX(Math.min(tau, 3)), g0.t], [GX(Math.min(tau, 3)), g0.b] ], {renk:'muted', w:1});
      s += S.t(GX(0) + 10, GY(hs[1].c(0)) + (su ? -6 : 16), su ? 'Anciano: C máx ↑' : 'Anciano: C máx ↓, t½ ↑', {c:'k b', renk:'clin'});
      return s;
    },
    metin:p => p.coz === 'su'
      ? 'Como disminuye el agua corporal total, el fármaco hidrosoluble se distribuye en un recipiente más estrecho: la misma dosis produce una concentración plasmática mayor. Cuando declina la función hepática y renal, el aclaramiento disminuye y el efecto se prolonga. [[K7 s. 1745]]'
      : 'Al aumentar la proporción de grasa, el volumen de distribución del fármaco liposoluble se amplía: la concentración máxima baja en teoría, pero el fármaco sale más despacio del recipiente y la semivida de eliminación se prolonga, como ocurre con las benzodiazepinas. [[K7 s. 1745]] [[K7 s. 1746]]'
  });

  /* ---------- 4) Volatil ajan: arteriyel/inspire oran yükselişi ve uyanmada düşüşü ---------- */
  const vol = (x, p, ref) => {
    const deb = ref ? 100 : p.deb, vq = ref ? 0 : p.vq, yag = ref ? 0 : p.yag;
    if (p.ev === 'ind') {
      const U = 0.45 * deb / 100, t1 = 1.2 * (1 + 0.6 * vq), t2 = 40 * (1 + 0.3 * vq);
      return (1 - U) * (1 - Math.exp(-x / t1)) + U * (1 - Math.exp(-x / t2));
    }
    const W = 0.22 * (1 + 0.7 * yag), t1 = 1.2 * (1 + 0.6 * vq), t2 = 25 * (1 + 0.6 * yag);
    return (1 - W) * Math.exp(-x / t1) + W * Math.exp(-x / t2);
  };
  VIZ.kl20b_volatil = el => SEKIL.grafik(el, {baslik:'Agente inhalatorio: curva de inicio y despertar',
    vb:[640,340], vbDar:[380,400],
    secenek:{id:'ev', ad:'Fase', liste:[{d:'ind',ad:'Inducción'},{d:'uya',ad:'Despertar'}]},
    x:{min:0, max:30, ad:'Tiempo (min, esquema)', adimlar:[0,5,10,15,20,25,30]},
    y:{min:0, max:1, ad:'Fa/FI · Fa/Fa₀ (esquema)', adimlar:[0,0.25,0.5,0.75,1]},
    param:[{id:'deb', ad:'Gasto cardiaco (% normal)', min:50, max:100, adim:5, deger:70, birim:'%'},
           {id:'vq', ad:'Desajuste V/Q (0 ausente – 2 marcado)', min:0, max:2, adim:0.5, deger:0},
           {id:'yag', ad:'Aumento de masa grasa (0 – 2)', min:0, max:2, adim:0.5, deger:0}],
    egriler:[
      {f:(x, p) => vol(x, p, true), renk:'muted', kesik:true, w:2, ad:'Referencia', adYer:0.9},
      {f:(x, p) => vol(x, p, false), renk:'clin', w:3.2}
    ],
    dikey:p => [{x:p.ev === 'ind' ? 5 : 10, ad:p.ev === 'ind' ? 'min 5' : 'min 10'}],
    noktalar:p => { const x = p.ev === 'ind' ? 5 : 10; return [{x, y:vol(x, p, true), renk:'muted'}, {x, y:vol(x, p, false), renk:'clin'}]; },
    okuma:p => {
      const x = p.ev === 'ind' ? 5 : 10, a = vol(x, p, false), r = vol(x, p, true), f = v => v.toFixed(2).replace('.', ',');
      if (p.ev === 'ind') return `En el minuto ${x} la proporción es <b>${f(a)}</b> (referencia ${f(r)}). Un gasto cardiaco bajo acelera el inicio por vía inhalatoria; un desajuste ventilación/perfusión marcado lo retrasa. [[K7 s. 1746]]`;
      return `En el minuto ${x} la proporción restante es <b>${f(a)}</b> (referencia ${f(r)}). El volumen de distribución ampliado por el aumento de masa grasa y el menor intercambio gaseoso pulmonar enlentecen el descenso y retrasan el despertar; pueden elegirse sevoflurano y desflurano, que se eliminan con rapidez, para reducir este retraso. [[K7 s. 1746]]` + (p.deb < 100 ? ' En este esquema el gasto cardiaco no modifica la curva de despertar.' : '');
    }
  });

  /* ---------- 5) Kırık hattı ve vaka anatomisi (GPT Image + noktalar) ---------- */
  VIZ.kl20b_femur = el => SEKIL.cizim(el, {baslik:'Fractura subtrocantérea de fémur', giris:'Toque los puntos numerados. La fractura del caso y su efecto en el plan anestésico. [[K7 s. 1747]]',
    gorunumler:[{ad:'Fémur proximal, vista anterior', resim:'../img/klinik/20b-subtrokanterik.webp', en:1024, boy:1024, noktalar:[
      {x:362, y:168, ad:'Cabeza femoral (articulación de la cadera)', metin:'En el bloqueo espinal o epidural para cirugía de cadera se busca el nivel sensitivo T10; el paciente debe poder permanecer inmóvil durante toda la operación. [[K7 s. 1748]]'},
      {x:626, y:170, ad:'Trocánter mayor (cara lateral)', metin:'Acostarse sobre el lado fracturado es doloroso; una solución intratecal hipobárica o isobárica puede evitar acostar al paciente sobre la fractura. [[K7 s. 1749]]'},
      {x:420, y:385, ad:'Trocánter menor', metin:'La fractura subtrocantérea queda justo por debajo de este nivel; en el caso se planifica reducción abierta y fijación interna. [[K7 s. 1747]]'},
      {x:515, y:541, ad:'Línea de fractura subtrocantérea', metin:'Los retrasos prolongados pueden dificultar la reparación de la fractura y aumentar de forma notable la probabilidad de muerte en el anciano con fractura de fémur. [[K7 s. 1748]]'},
      {x:512, y:800, ad:'Diáfisis y muslo', metin:'La pérdida oculta de sangre alrededor de la fractura puede superar 1 L; durante la inducción con propofol la presión arterial puede caer más de lo esperado. [[K7 s. 1749]]'}
    ]}]
  });

  /* ---------- 6) Teknik seçimi: gerçek dallanan algoritma ---------- */
  VIZ.kl20b_karar = el => SEKIL.adim(el, {baslik:'Elección de la técnica anestésica en la fractura de cadera',
    vb:[600,440], vbDar:[360,560], oto:false,
    ortak(S, i) {
      const d = S.dar;
      const on = (...k) => k.includes(i);
      const elmas = (cx, y, hw, yazi, a) => P(S, `M${cx} ${y - 38}L${cx + hw} ${y}L${cx} ${y + 38}L${cx - hw} ${y}Z`, a ? 'accent-soft' : 'paper', a ? 'accent' : 'muted', 2)
        + S.t(cx, y - 3, yazi, {a:'middle', c:'k b', lh:d ? 18 : 16});
      const kenar = (pts, a) => S.ok(pts, {renk:a ? 'accent' : 'muted', w:a ? 3 : 1.5});
      const eylem = (x, y, w, h, yazi, a, renk = 'accent') => S.kutu(x, y, w, h, {yazi, yc:'k b', lh:d ? 18 : 16, renk:a ? renk : 'line', dolgu:a ? renk + '-soft' : 'paper'});
      if (!d) {
        const q = 170;
        return elmas(q, 52, 120, ['¿Acepta la', 'anestesia regional?'], true)
          + kenar([ [q + 120, 52], [398, 52] ], on(0)) + S.t(300, 44, 'No', {c:'k'})
          + eylem(400, 8, 192, 112, ['Anestesia general:', 'inducción en la cama', 'e intubación,', 'luego a la mesa'], on(0, 1), 'clin')
          + kenar([ [q, 90], [q, 132] ], on(1, 2, 3)) + S.t(q + 8, 118, 'Sí', {c:'k'})
          + elmas(q, 172, 120, ['¿Puede colaborar', 'y permanecer inmóvil?'], on(1, 2, 3))
          + kenar([ [q + 120, 172], [496, 172], [496, 122] ], on(1)) + S.t(300, 164, 'No', {c:'k'})
          + kenar([ [q, 210], [q, 252] ], on(2, 3)) + S.t(q + 8, 238, 'Sí', {c:'k'})
          + elmas(q, 292, 120, ['¿Se logra la', 'posición adecuada?'], on(2, 3))
          + kenar([ [q + 120, 292], [398, 292] ], on(3)) + S.t(300, 284, 'No', {c:'k'})
          + eylem(400, 248, 192, 88, ['Abordaje paramediano', 'Solución hipo-', 'o isobárica'], on(3))
          + kenar([ [q, 330], [q, 366] ], on(2)) + S.t(q + 8, 354, 'Sí', {c:'k'})
          + kenar([ [496, 338], [496, 398], [312, 398] ], on(3))
          + eylem(28, 368, 282, 62, ['Bloqueo espinal / epidural', 'Nivel sensitivo T10'], on(2, 3), 'ok')
          + S.t(450, 426, 'Estenosis aórtica: hipotensión grave', {a:'middle', c:'k', renk:'crit'});
      }
      const q = 112;
      return elmas(q, 50, 104, ['¿Acepta la', 'anestesia regional?'], true)
        + kenar([ [q + 104, 50], [234, 50] ], on(0)) + S.t(q + 108, 40, 'No', {c:'k b'})
        + eylem(236, 6, 120, 150, ['Anestesia', 'general:', 'inducción', 'en la cama,', 'luego a la mesa'], on(0, 1), 'clin')
        + kenar([ [q, 88], [q, 136] ], on(1, 2, 3)) + S.t(q + 8, 120, 'Sí', {c:'k b'})
        + elmas(q, 176, 104, ['¿Puede estar', 'inmóvil?'], on(1, 2, 3))
        + kenar([ [q + 104, 176], [296, 176], [296, 158] ], on(1)) + S.t(q + 108, 166, 'No', {c:'k b'})
        + kenar([ [q, 214], [q, 262] ], on(2, 3)) + S.t(q + 8, 246, 'Sí', {c:'k b'})
        + elmas(q, 302, 104, ['¿Se logra la', 'posición?'], on(2, 3))
        + kenar([ [q + 104, 302], [234, 302] ], on(3)) + S.t(q + 108, 292, 'No', {c:'k b'})
        + eylem(236, 250, 120, 122, ['Abordaje', 'paramediano,', 'solución', 'hipobárica'], on(3))
        + kenar([ [q, 340], [q, 410] ], on(2)) + S.t(q + 8, 384, 'Sí', {c:'k b'})
        + kenar([ [296, 374], [296, 438], [226, 438] ], on(3))
        + eylem(6, 412, 218, 64, ['Espinal / epidural', 'Nivel T10'], on(2, 3), 'ok')
        + S.t(12, 510, ['Estenosis aórtica: bloqueo simpático', 'puede causar hipotensión grave'], {c:'k', renk:'crit', lh:18});
    },
    adimlar:[
      {ad:'No lo desea', metin:'Si el paciente no desea anestesia regional, la anestesia general es aceptable: la inducción y la intubación en la cama, seguidas del traslado a la mesa, evitan un cambio de posición doloroso. Como la pérdida oculta de sangre puede superar 1 L, la presión puede caer demasiado con propofol. [[K7 s. 1749]]'},
      {ad:'No puede permanecer inmóvil', metin:'El bloqueo neuroaxial exige que el paciente colabore y pueda permanecer inmóvil durante toda la operación; si no es posible, queda la opción de la anestesia general. [[K7 s. 1748]]'},
      {ad:'Posición adecuada', metin:'En la cirugía de cadera se usa un bloqueo espinal o epidural que alcance el nivel sensitivo T10. Con el bloqueo simpático la presión desciende; en la estenosis aórtica pueden aparecer hipotensión grave y parada cardiaca. [[K7 s. 1748]]'},
      {ad:'Posición difícil', metin:'Si el dolor de la fractura y los cambios degenerativos de la columna dificultan la colocación del paciente, el abordaje paramediano ayuda; una solución hipobárica o isobárica puede evitar acostar al paciente sobre la fractura. [[K7 s. 1748–1749]]'}
    ]
  });

  VIZ.kl20b_pozisyon = (el) => SEKIL.cizim(el, {
    baslik: 'Posición lateral con la cadera fracturada arriba y abordaje espinal paramediano',
    giris: 'Se muestra de forma esquemática el decúbito lateral con la cadera fracturada arriba, la columna y la entrada de la aguja espinal. [[K7 s. 1748–1749]]',
    gorunumler: [{
      ad: 'Posición lateral (vista posterior)', resim: '../img/klinik/20b-spinal-pozisyon.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 612, y: 268, ad: 'Lado fracturado (cadera arriba)', metin: 'Puede usarse una solución intratecal hipobárica o isobárica para evitar que el paciente se acueste sobre la fractura. [[K7 s. 1749]]' },
        { x: 755, y: 368, ad: 'Almohada entre rodillas', metin: 'La almohada es un detalle del dibujo; el libro no da detalles de la posición. El dolor de la fractura dificulta la posición adecuada. [[K7 s. 1749]]' },
        { x: 504, y: 344, ad: 'Punto de entrada paramediano (lumbar)', metin: 'Si no se logra la posición ideal, el abordaje paramediano puede ayudar. [[K7 s. 1748]]' },
        { x: 534, y: 244, ad: 'Nivel de cresta ilíaca', metin: 'En el anciano la degeneración hace menos claras las referencias de superficie; la cresta ilíaca se muestra en el dibujo para orientarse. [[K7 s. 1749]]' },
        { x: 274, y: 326, ad: 'Cifosis (columna del anciano)', metin: 'La degeneración de la columna hace menos claras las referencias y dificulta la posición adecuada. [[K7 s. 1749]]' },
        { x: 712, y: 290, ad: 'Muslo tumefacto (pérdida oculta de sangre)', metin: 'La fractura subtrocantérea puede acompañarse de una pérdida oculta de sangre superior a 1 L; durante la inducción con propofol la presión arterial puede caer en exceso. [[K7 s. 1749]]' }
      ]
    }]
  });

  VIZ.kl20b_beyin = (el) => SEKIL.cizim(el, {
    baslik: 'Cerebro joven y anciano: comparación en corte coronal',
    giris: 'Comparación esquemática del cerebro joven y del anciano; toque los puntos. [[K7 s. 1740]]',
    gorunumler: [{
      ad: 'Comparación coronal', resim: '../img/klinik/20b-yasli-beyin.webp', en: 1024, boy: 572,
      noktalar: [
        { x: 140, y: 145, ad: '1. Corteza frontal (joven)', metin: 'Corteza de un adulto joven, como referencia. La masa cerebral disminuye con la edad. [[K7 s. 1740]]' },
        { x: 645, y: 165, ad: '2. Adelgazamiento de la corteza frontal (anciano)', metin: 'La pérdida neuronal es más evidente en la corteza, sobre todo en los lóbulos frontales. [[K7 s. 1740]]' },
        { x: 908, y: 275, ad: '3. Surcos ensanchados', metin: 'La disminución de la masa cerebral se representa en el dibujo con el ensanchamiento de los surcos (interpretación esquemática). [[K7 s. 1740]]' },
        { x: 796, y: 255, ad: '4. Ventrículo lateral dilatado', metin: 'La dilatación ventricular es el indicador en el dibujo de la misma pérdida de masa; el libro no describe el ventrículo por separado. [[K7 s. 1740]]' },
        { x: 336, y: 305, ad: '5. Sustancia blanca (esquema)', metin: 'El libro no describe la sustancia blanca; en las neuronas disminuyen la ramificación dendrítica, el número de sinapsis y la síntesis de neurotransmisores. [[K7 s. 1740]]' }
      ]
    }]
  });
})();
