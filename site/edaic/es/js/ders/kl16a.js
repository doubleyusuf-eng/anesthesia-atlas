(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = {a:'middle', c:'b'};
  const kOrta = {a:'middle', c:'k'};
  const yuv = v => Math.round(v * 10) / 10;
  const P = (S, d, dolgu, renk, w = 2, op = 1, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(renk)};stroke-width:${w};opacity:${op}${ek}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const egri = (pts) => 'M' + pts.map(q => yuv(q[0]) + ' ' + yuv(q[1])).join('L');
  const yumusak = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
  function secim(ad, adlar) {
    return {id:'sec', ad, liste:adlar.map((etiket, i) => ({ad:etiket, d:String(i)}))};
  }
  function cizim(el, resim, baslik, gorunum, boy, noktalar, kirp) {
    return SEKIL.cizim(el, {baslik, giris:'Seleccione una estructura para leer su descripción.',
      gorunumler:[{ad:gorunum, resim, en:1024, boy, kirp,
        noktalar:noktalar.map(([x, y, etiket, metin]) => ({x, y, ad:etiket, metin}))}]});
  }

  /* ---------- 1) İki soruluk gerçek karar akışı [[K7 s. 1469]] ---------- */
  VIZ.kl16a_karar = el => SEKIL.sahne(el, {vb:[640,352], vbDar:[360,552], baslik:'Dos preguntas sobre la vía aérea antes de la inducción',
    secenek:secim('Dificultad prevista', ['Ambas posibles','Vent. difícil con mascarilla','Intubación difícil','Ambas difíciles']),
    ciz(S, t, p) {
      const s = p.sec, maske = s === '1' || s === '3', ent = s === '2' || s === '3';
      const d2Aktif = !maske, a1 = maske || ent;
      const elmas = (cx, cy, hw, hh, yazi, aktif, ulasildi) =>
        P(S, `M${cx} ${cy - hh}L${cx + hw} ${cy}L${cx} ${cy + hh}L${cx - hw} ${cy}Z`, aktif ? 'accent-soft' : 'paper', aktif ? 'accent' : 'muted', aktif ? 2.6 : 1.4, ulasildi ? 1 : 0.45)
        + `<g opacity="${ulasildi ? 1 : 0.45}">${S.t(cx, cy - (yazi.length - 1) * 7.5 + 4, yazi, {a:'middle', c:'k b', lh:15})}</g>`;
      const kenar = (pts, on) => S.ok(pts, {renk:on ? 'accent' : 'muted', w:on ? 3 : 1.4});
      const eylem = (x, y, w, h, ust, alt, on, renk) =>
        S.kutu(x, y, w, h, {dolgu:on ? renk + '-soft' : 'paper', renk:on ? renk : 'line', w:on ? 2.4 : 1.4, r:12})
        + `<g opacity="${on ? 1 : 0.5}">${S.t(x + w / 2, y + 30, ust, orta)}${S.t(x + w / 2, y + 30 + ust.length * 17 + 6, alt, kOrta)}</g>`;
      const q1 = ['¿Se puede ventilar','a presión positiva','con mascarilla o ML?'];
      const q2 = ['¿Se puede intubar','mediante LD','o VL?'];
      const a1Ust = ['Asegure la vía aérea','ANTES de la inducción'], a1Alt = ['Intubación con FBC en paciente despierto o','traqueostomía con anestesia local'];
      const a2Ust = ['Inducción de','anestesia general'], a2Alt = ['Elija con el cirujano cómo ventilar','según la visibilidad del campo'];
      let o = '';
      if (!S.dar) {
        o += elmas(160, 72, 132, 58, q1, true, true) + elmas(480, 72, 132, 58, q2, d2Aktif, d2Aktif)
          + kenar([ [292,72],[348,72] ], d2Aktif) + S.t(320, 62, 'Sí', kOrta)
          + kenar([ [160,130],[160,214] ], maske) + S.t(168, 178, 'No', {c:'k'})
          + kenar([ [480,130],[480,172],[250,172],[250,214] ], d2Aktif && ent) + S.t(488, 154, 'No', {c:'k'})
          + kenar([ [612,72],[626,72],[626,214] ], !a1) + S.t(616, 60, 'Sí', kOrta)
          + eylem(18, 214, 304, 104, a1Ust, a1Alt, a1, 'warn')
          + eylem(338, 214, 296, 104, a2Ust, a2Alt, !a1, 'ok');
        if (s === '3') o += S.rozet(170, 336, 'Equipo y material de traqueostomía urgente listos', {dolgu:'warn-soft', renk:'warn'});
      } else {
        o += elmas(180, 66, 136, 58, q1, true, true) + elmas(180, 214, 136, 58, q2, d2Aktif, d2Aktif)
          + kenar([ [180,124],[180,156] ], d2Aktif) + S.t(188, 146, 'Sí', {c:'k'})
          + kenar([ [180,272],[180,300] ], !a1) + S.t(188, 292, 'Sí', {c:'k'})
          + kenar([ [316,66],[348,66],[348,474],[334,474] ], maske) + S.t(350, 54, 'No', {a:'end', c:'k'})
          + kenar([ [44,214],[12,214],[12,474],[26,474] ], d2Aktif && ent) + S.t(10, 202, 'No', {c:'k'})
          + eylem(26, 300, 308, 100, a2Ust, a2Alt, !a1, 'ok')
          + eylem(26, 420, 308, 104, a1Ust, a1Alt, a1, 'warn');
        if (s === '3') o += S.rozet(180, 538, 'Equipo y material de traqueostomía urgente listos', {dolgu:'warn-soft', renk:'warn'});
      }
      return o;
    },
    metin:p => KL16A_METIN.karar[+p.sec]
  });

  /* ---------- 2) Manuel jet ventilasyonu: Venturi ve pasif ekspirasyon [[K7 s. 1471]] ---------- */
  const TI = 1.5, TAU = 1.5, PENCERE = 24;
  function hacim(T, te) {
    const c = TI + te, k = Math.floor(T / c);
    let v = 0;
    for (let i = 0; i < k; i++) v = (v + 1) * Math.exp(-te / TAU);
    const ph = T - k * c;
    return ph < TI ? v + ph / TI : (v + 1) * Math.exp(-(ph - TI) / TAU);
  }
  function akciger(S, cx, cy, w, h) {
    const d = `M${yuv(cx - w * 0.5)} ${yuv(cy)}C${yuv(cx - w * 0.5)} ${yuv(cy - h * 0.55)} ${yuv(cx - w * 0.12)} ${yuv(cy - h * 0.52)} ${yuv(cx + w * 0.18)} ${yuv(cy - h * 0.5)}`
      + `C${yuv(cx + w * 0.52)} ${yuv(cy - h * 0.46)} ${yuv(cx + w * 0.55)} ${yuv(cy - h * 0.05)} ${yuv(cx + w * 0.44)} ${yuv(cy + h * 0.22)}`
      + `C${yuv(cx + w * 0.36)} ${yuv(cy + h * 0.5)} ${yuv(cx - w * 0.02)} ${yuv(cy + h * 0.52)} ${yuv(cx - w * 0.3)} ${yuv(cy + h * 0.44)}`
      + `C${yuv(cx - w * 0.5)} ${yuv(cy + h * 0.36)} ${yuv(cx - w * 0.52)} ${yuv(cy + h * 0.18)} ${yuv(cx - w * 0.5)} ${yuv(cy)}Z`;
    return P(S, d, 'basic-soft', 'basic', 2);
  }
  function jetSahne(S, ph, insp, v) {
    let o = '';
    /* doku zarfı ve lümen: supraglottik bölge, glottis, trakea */
    o += P(S, 'M140 74C170 74 190 80 206 88L332 88L332 132L206 132C190 140 170 146 140 146Z', 'clin-soft', 'clin', 1.6);
    o += P(S, 'M140 84C170 84 190 90 206 95L332 95L332 125L206 125C190 130 170 136 140 136Z', 'paper', 'none', 0);
    for (let x = 218; x < 330; x += 14) o += P(S, `M${x} 89Q${x + 5} 110 ${x} 131`, 'none', 'clin', 1.4, 0.45);
    /* vokal kordlar */
    o += P(S, 'M196 92L216 95L210 106Z', 'clin', 'clin', 1.2) + P(S, 'M196 128L216 125L210 114Z', 'clin', 'clin', 1.2);
    /* bronşlar ve akciğerler */
    const sc = 0.82 + 0.24 * Math.min(v, 1.5);
    o += S.cizgi([ [330,104],[352,76],[362,64] ], {renk:'clin', w:15}) + S.cizgi([ [330,104],[352,76],[362,64] ], {renk:'paper', w:9});
    o += S.cizgi([ [330,116],[352,144],[362,156] ], {renk:'clin', w:15}) + S.cizgi([ [330,116],[352,144],[362,156] ], {renk:'paper', w:9});
    o += akciger(S, 384, 50, 62 * sc, 74 * sc) + akciger(S, 384, 170, 62 * sc, 74 * sc);
    /* süspansiyon laringoskopu: metal gövde, açık proksimal uç */
    o += P(S, 'M24 80L36 86L176 93L176 127L36 134L24 140Z', 'line', 'ink', 1.6);
    o += P(S, 'M30 90L40 93L176 98L176 122L40 127L30 130Z', 'paper', 'none', 0, 0.95);
    /* yan port, enjektör iğnesi ve el valfi */
    o += P(S, 'M70 88L58 52', 'none', 'ink', 6) + P(S, 'M70 88L58 52', 'none', 'line', 3);
    o += P(S, 'M66 96L150 100', 'none', 'ink', 2.2);
    o += P(S, 'M58 52C52 36 44 30 34 28', 'none', 'clin', 4);
    o += S.kutu(8, 12, 30, 20, {dolgu:'clin-soft', renk:'clin', r:5}) + P(S, `M14 12L${insp ? 26 : 32} 2`, 'none', 'ink', 3);
    if (insp) {
      o += P(S, 'M150 98L210 104L210 116L150 102Z', 'accent', 'none', 0, 0.35);
      o += S.akis([ [150,100],[205,108],[300,110],[340,108] ], ph, {renk:'accent', n:6, hiz:1.4, r:3.6});
      o += S.akis([ [26,112],[110,112],[200,110],[300,112] ], ph, {renk:'basic', n:6, hiz:0.9, r:3.2});
      o += S.akis([ [20,30],[44,30],[58,52],[68,92] ], ph, {renk:'clin', n:3, hiz:1.6, r:2.6});
    } else {
      o += S.akis([ [330,110],[210,110],[120,110],[18,112] ], ph, {renk:'muted', n:5, hiz:0.35 * Math.max(0.3, v), r:3.2});
    }
    o += S.t(46, 10, 'Chorro de O₂ · 30–50 psi', {c:'k b', renk:'clin'});
    o += S.t(100, 162, 'Laringoscopio', kOrta) + S.t(4, 182, 'Aire ambiente', {c:'k', renk:'basic'});
    o += S.t(206, 162, 'Glotis', kOrta) + S.t(272, 80, 'Tráquea', kOrta) + S.t(384, 114, 'Pulmón', {a:'middle', c:'k', renk:'basic'});
    return o;
  }
  VIZ.kl16a_jet = el => SEKIL.sahne(el, {vb:[640,400], vbDar:[360,420], hareket:true, sure:PENCERE, baslik:'Ventilación jet manual',
    param:[{id:'te', ad:'Tiempo espiratorio', min:2, max:6, adim:0.5, deger:5, birim:'s'}],
    ciz(S, t, p) {
      const c = TI + p.te, ph = t % c, insp = ph < TI, v = hacim(t, p.te);
      let o = S.dar ? `<g transform="translate(6 4) scale(0.83)">${jetSahne(S, t, insp, v)}</g>` : `<g transform="translate(14 14)">${jetSahne(S, t, insp, v)}</g>`;
      const rx = S.dar ? 180 : 540, ry = S.dar ? 182 : 46;
      o += S.rozet(rx, ry, insp ? 'Inspiración · jet activo' : 'Espiración pasiva', {dolgu:insp ? 'accent-soft' : 'paper', renk:insp ? 'accent' : 'muted'});
      if (!S.dar) o += S.t(540, 84, `Ciclo: ${TI.toString().replace('.', ',')} s de jet + ${String(p.te).replace('.', ',')} s de salida`, kOrta)
        + S.t(540, 106, 'Libro: 1–2 s / 4–6 s', {a:'middle', c:'k m'});
      /* hacim–zaman izi */
      const x0 = S.dar ? 40 : 60, x1 = S.w - 16, yb = S.dar ? 360 : 348, yt = S.dar ? 222 : 240, H = yb - yt;
      const X = T => x0 + T / PENCERE * (x1 - x0), Y = vv => yb - vv / 1.6 * H;
      for (let k = 0; k * c < PENCERE; k++) {
        const a = k * c, b = Math.min(a + TI, PENCERE);
        o += `<rect x="${yuv(X(a))}" y="${yt}" width="${yuv(X(b) - X(a))}" height="${H}" style="fill:${S.renk('accent-soft')};opacity:.55"/>`;
      }
      o += S.cizgi([ [x0,yt],[x0,yb],[x1,yb] ], {renk:'muted', w:1.4});
      [0, 6, 12, 18, 24].forEach(T => { o += S.t(X(T), yb + 16, String(T), {a:'middle', c:'k m'}); });
      o += S.t((x0 + x1) / 2, yb + 34, 'Tiempo (s)', kOrta);
      o += S.t(x0 - 10, yt + H / 2, 'Volumen (esquema)', {a:'middle', c:'k', r:-90});
      const pts = [];
      for (let i = 0; i <= 240; i++) { const T = i / 240 * t; pts.push([X(T), Y(hacim(T, p.te))]); }
      o += S.cizgi(pts, {renk:'basic', w:2.6});
      o += S.daire(X(t), Y(v), 5, {dolgu:'basic', renk:'paper', w:2});
      const k = Math.floor(t / c), sonVmin = k > 0 ? hacim(k * c - 0.001, p.te) : 0;
      if (sonVmin > 0.08) {
        o += S.cizgi([ [x0,Y(sonVmin)],[x1,Y(sonVmin)] ], {renk:'crit', w:1.4, kesik:true});
        o += S.t(x1 - 4, Y(sonVmin) - 6, 'El volumen teleespiratorio aumenta: atrapamiento aéreo', {a:'end', c:'k b', renk:'crit'});
      }
      return o;
    },
    metin(p, t) {
      const ph = t % (TI + p.te), i = ph < TI ? 0 : 1;
      const uyari = p.te < 4 ? ' <b>Espiración más corta que los 4–6 segundos del libro:</b> llega un nuevo chorro antes de que el gas salga por completo, los volúmenes se acumulan y surge el riesgo de atrapamiento aéreo y barotrauma. [[K7 s. 1471]]' : '';
      return KL16A_METIN.jet[i] + uyari + ' El trazado es esquemático; los tiempos del ciclo proceden del libro. [[K7 s. 1471]]';
    }
  });

  VIZ.kl16a_jet_res = el => cizim(el, '../img/klinik/16a-jet.webp', 'Laringoscopio de suspensión y montaje del jet manual', 'Corte lateral', 687, [
    [470, 185, 'Laringoscopio de suspensión', 'El laringoscopio de suspensión permite el acceso quirúrgico a las cuerdas vocales. El masetero debe estar relajado y el campo quirúrgico debe permanecer inmóvil. [[K7 s. 1470]]'],
    [658, 125, 'Puerto lateral y aguja de jet', 'La ventilación jet manual se administra por el puerto lateral del laringoscopio; la inspiración dura 1–2 s. [[K7 s. 1471]]'],
    [795, 165, 'Línea de O₂ de alta presión', 'El chorro se administra con oxígeno a alta presión, 30–50 psi; la técnica requiere anestesia intravenosa total. [[K7 s. 1471]]'],
    [475, 368, 'Glotis y cuerdas vocales', 'El chorro atraviesa la hendidura glótica; la espiración es pasiva. [[K7 s. 1471]] Si no hay material inflamable en la vía aérea, desaparece el riesgo de incendio. [[K7 s. 1473]]'],
    [575, 425, 'Tráquea y salida pasiva', 'Si tras cada chorro de 1–2 segundos no se dejan 4–6 segundos para la salida pasiva, se produce atrapamiento aéreo. [[K7 s. 1471]]']
  ]);

  VIZ.kl16a_mlt = el => cizim(el, '../img/klinik/16a-mlt.webp', 'Tubo microlaríngeo', 'Perfil', 342, [
    [510, 249, 'Cuerpo estrecho de la longitud de un tubo de adulto', KL16A_METIN.mlt[0]],
    [905, 198, 'Balón de alto volumen', KL16A_METIN.mlt[1]],
    [37, 168, 'Conexión de ventilación', KL16A_METIN.mlt[2]]
  ], [0, 38, 1024, 258]);

  /* ---------- 3) Uyarı–anestezi–basınç izleri [[K7 s. 1471–1472]] ---------- */
  const EPIZOT = [ [2,6], [10,12.5], [16,20] ];
  const uyari = x => Math.min(1, EPIZOT.reduce((s, [a, b]) => s + yumusak(a - 0.5, a + 0.5, x) * (1 - yumusak(b - 0.5, b + 0.5, x)), 0));
  const derinlik = (x, s) => s === '0' ? 0.62 : 0.36 + 0.46 * uyari(x);
  const basinc = (x, s) => s === '0' ? 0.2 + 0.66 * uyari(x) : 0.5 + 0.07 * uyari(x);
  VIZ.kl16a_dolasim = el => SEKIL.sahne(el, {vb:[640,346], vbDar:[360,400], hareket:true, sure:24, baslik:'Estrategia anestésica según varía el estímulo',
    secenek:secim('Estrategia', ['Anestesia fija','Nivel basal moderado + suplemento de acción corta']),
    ciz(S, t, p) {
      const dar = S.dar, x0 = dar ? 14 : 132, x1 = S.w - 14;
      const X = T => x0 + T / 24 * (x1 - x0);
      const iz = [
        {ad:'Estímulo quir.', y:dar ? 26 : 22, h:dar ? 56 : 62, f:x => uyari(x), renk:'clin'},
        {ad:'Profundidad anestésica', y:dar ? 122 : 112, h:dar ? 56 : 62, f:x => derinlik(x, p.sec), renk:'accent'},
        {ad:'Presión arterial', y:dar ? 218 : 204, h:dar ? 120 : 100, f:x => basinc(x, p.sec), renk:'basic'}
      ];
      let o = '';
      iz.forEach((z, i) => {
        const Y = v => z.y + z.h - v * z.h;
        if (i === 2) {
          o += `<rect x="${x0}" y="${z.y}" width="${x1 - x0}" height="${yuv(z.h * 0.22)}" style="fill:${S.renk('crit-soft')};opacity:.7"/>`;
          o += `<rect x="${x0}" y="${yuv(Y(0.3))}" width="${x1 - x0}" height="${yuv(z.h * 0.3)}" style="fill:${S.renk('warn-soft')};opacity:.7"/>`;
          o += S.t(x1 - 6, z.y + 15, 'Hipertensión', {a:'end', c:'k b', renk:'crit'}) + S.t(x1 - 6, z.y + z.h - 8, 'Hipotensión', {a:'end', c:'k b', renk:'warn'});
        }
        o += S.cizgi([ [x0,z.y + z.h],[x1,z.y + z.h] ], {renk:'line', w:1.2});
        const pts = [];
        for (let k = 0; k <= 200; k++) { const T = k / 200 * 24; pts.push([X(T), Y(z.f(T))]); }
        if (i === 0) o += P(S, egri(pts) + `L${x1} ${z.y + z.h}L${x0} ${z.y + z.h}Z`, 'clin-soft', 'clin', 1.8);
        else o += S.cizgi(pts, {renk:z.renk, w:2.6});
        o += S.daire(X(t), Y(z.f(t)), 5, {dolgu:z.renk, renk:'paper', w:2});
        o += dar ? S.t(x0, z.y - 6, z.ad, {c:'k b'}) : S.t(x0 - 12, z.y + z.h / 2 + 5, z.ad, {a:'end', c:'k b'});
      });
      EPIZOT.forEach(([a, b]) => { o += S.t(X((a + b) / 2), (dar ? 26 : 22) + 30, dar ? 'L' : 'Laringoscopia', {a:'middle', c:'k b'}); });
      if (p.sec === '1') {
        EPIZOT.forEach(([a, b]) => { o += S.ok([ [X((a + b) / 2),iz[1].y - 2],[X((a + b) / 2),iz[1].y + 14] ], {renk:'accent', w:2}); });
        o += S.t(X(8), iz[1].y + iz[1].h - 8, dar ? 'añadir: propofol/remifentanilo, esmolol' : 'suplemento de acción corta: propofol / remifentanilo, esmolol', {a:'middle', c:'k', renk:'accent'});
      }
      o += S.cizgi([ [X(t),14],[X(t),S.h - 8] ], {renk:'muted', w:1.2, kesik:true});
      return o;
    },
    metin(p, t) {
      const i = uyari(t) > 0.5 ? 0 : 1;
      const ek = p.sec === '0'
        ? ' <b>Nivel fijo:</b> la misma profundidad anestésica produce periodos de hipertensión con el estímulo intenso y de hipotensión en el intervalo tranquilo. [[K7 s. 1472]]'
        : ' <b>Nivel basal moderado:</b> en los periodos de estímulo intenso se añaden propofol, remifentanilo o esmolol de acción corta y se limita la fluctuación de la presión. [[K7 s. 1472]]';
      return KL16A_METIN.dolasim[i] + ek + ' Los trazados son esquemáticos. [[K7 s. 1471–1472]]';
    }
  });

  /* ---------- 4) Dalga boyu, suda emilim ve doku penetrasyonu [[K7 s. 1472]] ---------- */
  VIZ.kl16a_isik = el => SEKIL.sahne(el, {vb:[640,360], vbDar:[360,440], hareket:true, sure:3, baslik:'Longitud de onda del láser y efecto tisular',
    secenek:secim('Tipo de láser', ['CO₂ · 10.600 nm','YAG · 1064 / 1320 nm']),
    ciz(S, t, p) {
      const co2 = p.sec === '0', dar = S.dar;
      const x0 = dar ? 22 : 70, x1 = S.w - (dar ? 22 : 40), ay = 92;
      const L = lam => x0 + (Math.log10(lam) - 3) / (Math.log10(20000) - 3) * (x1 - x0);
      let o = '';
      /* emilim ve penetrasyon kamaları */
      o += P(S, `M${x0} ${ay - 8}L${x1} ${ay - 8}L${x1} ${ay - 50}Z`, 'basic-soft', 'basic', 1.2);
      o += S.t(x1 - 6, ay - 16, 'Absorción en agua ↑', {a:'end', c:'k b', renk:'basic'});
      o += P(S, `M${x0} ${ay + 8}L${x1} ${ay + 8}L${x0} ${ay + 40}Z`, 'warn-soft', 'warn', 1.2);
      o += S.t(x0 + 6, ay + 52, 'Penetración tisular ↑', {c:'k b', renk:'warn'});
      o += S.cizgi([ [x0,ay],[x1,ay] ], {renk:'ink', w:1.6});
      [1000, 2000, 5000, 10000, 20000].forEach(l => {
        o += S.cizgi([ [L(l),ay - 4],[L(l),ay + 4] ], {renk:'ink', w:1.2});
        if (!dar || l !== 2000) o += S.t(L(l), ay - 56, l.toLocaleString('es-ES'), {a:'middle', c:'k m'});
      });
      o += S.t(dar ? x0 : x0 - 8, dar ? 16 : ay + 4, dar ? 'Longitud de onda (nm, escala log)' : 'nm', {a:dar ? 'start' : 'end', c:'k'});
      const isaret = (lam, on) => S.cizgi([ [L(lam),ay - 46],[L(lam),ay + 40] ], {renk:on ? 'accent' : 'muted', w:on ? 3 : 1.4});
      o += isaret(1064, !co2) + isaret(1320, !co2) + isaret(10600, co2);
      o += S.rozet(L(10600), ay + 24, 'CO₂', {dolgu:co2 ? 'accent-soft' : 'paper', renk:co2 ? 'accent' : 'muted'});
      o += S.rozet(L(1180) + (dar ? 18 : 0), ay + 24 + (dar ? 0 : 0), 'YAG', {dolgu:!co2 ? 'accent-soft' : 'paper', renk:!co2 ? 'accent' : 'muted'});
      /* doku kesiti */
      const ty = dar ? 214 : 196, cx = S.w / 2, bot = S.h - 4;
      const yuzey = []; for (let x = 0; x <= S.w; x += 8) yuzey.push([x, ty + 5 * Math.sin(x / 26)]);
      const alt = []; for (let x = 0; x <= S.w; x += 8) alt.push([x, ty + 16 + 4 * Math.sin(x / 26 + 0.6)]);
      o += P(S, egri(yuzey) + `L${S.w} ${bot}L0 ${bot}Z`, 'clin-soft', 'none', 0);
      o += `<rect x="0" y="${bot - 46}" width="${S.w}" height="46" style="fill:${S.renk('clin')};opacity:.16"/>`;
      for (let x = 10; x < S.w; x += 22) o += P(S, `M${x} ${bot - 38}L${x + 14} ${bot - 10}`, 'none', 'clin', 1.4, 0.35);
      o += S.cizgi(yuzey, {renk:'clin', w:2.4}) + S.cizgi(alt, {renk:'clin', w:1.2, kesik:true});
      [ [0.12, 0], [0.62, 1], [0.8, 0.4] ].forEach(([u, k]) => {
        const yy = ty + 46 + k * 26, xs = u * S.w;
        o += P(S, `M${yuv(xs - 60)} ${yuv(yy)}C${yuv(xs - 30)} ${yuv(yy - 14)} ${yuv(xs)} ${yuv(yy + 14)} ${yuv(xs + 40)} ${yuv(yy)}S${yuv(xs + 80)} ${yuv(yy - 8)} ${yuv(xs + 100)} ${yuv(yy + 4)}`, 'none', 'crit', 3.2, 0.55);
      });
      /* kolime ışın ve emilim hacmi */
      const u = Math.min(1, (t % 3) / 1.6), bas = dar ? 150 : 140;
      o += `<rect x="${cx - 4}" y="${bas}" width="8" height="${ty - bas}" style="fill:${S.renk('accent')};opacity:${yuv(0.5 + 0.4 * Math.sin(t * 6) ** 2)}"/>`;
      const derin = co2 ? 18 : (dar ? 150 : 112), gen = co2 ? 46 : 26;
      const dz = derin * (0.3 + 0.7 * u), gz = gen * (0.5 + 0.5 * u);
      const bolge = co2
        ? `M${cx - gz} ${ty}C${cx - gz} ${ty + dz * 1.2} ${cx + gz} ${ty + dz * 1.2} ${cx + gz} ${ty}Z`
        : `M${cx - gz} ${ty}C${cx - gz * 1.2} ${ty + dz * 0.6} ${cx - gz * 0.4} ${ty + dz} ${cx} ${ty + dz}C${cx + gz * 0.4} ${ty + dz} ${cx + gz * 1.2} ${ty + dz * 0.6} ${cx + gz} ${ty}Z`;
      o += P(S, bolge, 'warn', 'crit', 1.6, 0.55);
      o += S.ok([ [cx + 60,ty],[cx + 60,ty + derin] ], {renk:'ink', w:1.4, cift:true});
      o += S.t(cx + 68, ty + Math.max(16, derin / 2 + 4), co2 ? 'superficial' : 'más profundo', {c:'k b'});
      o += S.t(8, ty - 8, 'Superficie mucosa', {c:'k b', renk:'clin'});
      o += S.t(8, ty + 82, 'Submucosa · vasos', {c:'k', renk:'clin'});
      o += S.t(8, bot - 18, 'Músculo', {c:'k', renk:'clin'});
      o += S.t(cx + 10, bas + 14, 'Haz colimado', {c:'k'});
      return o;
    },
    metin:p => KL16A_METIN.isik[+p.sec] + ' Las profundidades son relativas, no están a escala. [[K7 s. 1472]]'
  });

  VIZ.kl16a_tup = el => cizim(el, '../img/klinik/16a-lazer.webp', 'Parte distal del tubo resistente al láser', 'De proximal a distal', 683, [
    [135, 343, 'Cuerpo metálico', KL16A_METIN.tup[0]],
    [389, 279, 'Balón proximal', KL16A_METIN.tup[1]],
    [707, 281, 'Balón distal', KL16A_METIN.tup[2]]
  ], [0, 175, 1024, 335]);

  /* ---------- 5) Hava yolu yangını protokolü sahnesi (Tablo 37–3) [[K7 s. 1474–1475]] ---------- */
  function yanginKonum(dar) {
    return dar
      ? {ax:150, ay:56, mx:276, my:30, mw:74, mh:150, bx:184, by:356, bw:160, bh:60, sx:20, sy:392, dx:-104, dy:4}
      : {ax:300, ay:50, mx:18, my:44, mw:92, mh:164, bx:448, by:246, bw:168, bh:64, sx:520, sy:208, dx:172, dy:18};
  }
  function havaYolu(S, K) {
    const {ax, ay} = K, g = ay + 72, c = ay + 214;
    const sol = [ [ax - 30,ay],[ax - 28,ay + 40],[ax - 15,g],[ax - 19,g + 24],[ax - 19,c],[ax - 60,c + 40] ];
    const sag = [ [ax + 30,ay],[ax + 28,ay + 40],[ax + 15,g],[ax + 19,g + 24],[ax + 19,c],[ax + 60,c + 40] ];
    let o = P(S, egri(sol) + 'L' + [...sag].reverse().map(q => q.join(' ')).join('L') + 'Z', 'paper', 'none', 0);
    o += S.cizgi(sol, {renk:'clin', w:5}) + S.cizgi(sag, {renk:'clin', w:5});
    o += S.cizgi([ [ax - 10,c + 18],[ax,c + 4],[ax + 10,c + 18] ], {renk:'clin', w:5});
    for (let y = g + 34; y < c - 6; y += 15) o += P(S, `M${ax - 18} ${y}Q${ax} ${y + 6} ${ax + 18} ${y}`, 'none', 'clin', 1.4, 0.4);
    o += P(S, `M${ax - 15} ${g}L${ax - 4} ${g + 6}L${ax - 16} ${g + 12}Z`, 'clin', 'clin', 1) + P(S, `M${ax + 15} ${g}L${ax + 4} ${g + 6}L${ax + 16} ${g + 12}Z`, 'clin', 'clin', 1);
    return o;
  }
  function tup(S, K, ox, oy, golge) {
    const {ax, ay} = K, uc = ay + 160;
    const yol = [ [ax + 44 + ox,ay - 42 + oy],[ax + 10 + ox,ay - 10 + oy],[ax + 2 + ox,ay + 30 + oy],[ax + ox,uc + oy] ];
    let o = S.cizgi(yol, {renk:golge ? 'muted' : 'ink', w:11, kesik:!!golge}) + S.cizgi(yol, {renk:'paper', w:7});
    o += P(S, `M${ax - 16 + ox} ${uc - 26 + oy}C${ax - 20 + ox} ${uc - 8 + oy} ${ax + 20 + ox} ${uc - 8 + oy} ${ax + 16 + ox} ${uc - 26 + oy}C${ax + 12 + ox} ${uc - 40 + oy} ${ax - 12 + ox} ${uc - 40 + oy} ${ax - 16 + ox} ${uc - 26 + oy}Z`, 'basic-soft', 'basic', 1.4, golge ? 0.5 : 1);
    o += S.kutu(ax + 40 + ox, ay - 50 + oy, 18, 14, {dolgu:'line', renk:'ink', r:3});
    return o;
  }
  function alev(S, x, y, t, k = 1) {
    const f = 1 + 0.12 * Math.sin(t * 13) + 0.08 * Math.sin(t * 7.3);
    const h = 30 * k * f, w = 12 * k;
    return P(S, `M${x} ${y - h}C${x + w} ${y - h * 0.5} ${x + w} ${y} ${x} ${y + 4}C${x - w} ${y} ${x - w} ${y - h * 0.5} ${x} ${y - h}Z`, 'warn', 'crit', 1.6, 0.9)
      + P(S, `M${x} ${y - h * 0.5}C${x + w * 0.45} ${y - h * 0.2} ${x + w * 0.4} ${y} ${x} ${y + 2}C${x - w * 0.4} ${y} ${x - w * 0.45} ${y - h * 0.2} ${x} ${y - h * 0.5}Z`, 'crit', 'none', 0, 0.85);
  }
  function cihaz(S, K, akim, bagli) {
    const {mx, my, mw, mh} = K;
    let o = S.kutu(mx, my, mw, mh, {dolgu:'paper', renk:'ink', r:8});
    [0, 1].forEach(i => {
      const x = mx + mw * (0.3 + i * 0.4), y0 = my + 18, y1 = my + mh * 0.62;
      o += S.kutu(x - 7, y0, 14, y1 - y0, {dolgu:'basic-soft', renk:'muted', r:7});
      const yb = akim ? y0 + 14 + i * 26 : y1 - 8;
      o += P(S, `M${x - 6} ${yb - 5}L${x + 6} ${yb - 5}L${x} ${yb + 5}Z`, i ? 'basic' : 'ok', 'ink', 1);
      o += S.daire(x, y1 + 18, 7, {dolgu:'line', renk:'ink'});
      o += S.t(x, y1 + 42, i ? 'Aire' : 'O₂', {a:'middle', c:'k b'});
    });
    const cx = K.dar ? mx : mx + mw;
    o += S.daire(cx, my + mh * 0.85, 6, {dolgu:bagli ? 'line' : 'crit-soft', renk:bagli ? 'ink' : 'crit'});
    return o;
  }
  function devre(S, K, bagli) {
    const {ax, ay, mx, my, mw, mh} = K;
    const ux = K.dar ? mx : mx + mw, uy = my + mh * 0.85, bx = ax + 58, by = ay - 43;
    const kx = bagli ? ux : ux + (K.dar ? -40 : 40), ky = bagli ? uy : uy + 22;
    const d = K.dar ? `M${bx} ${by}C${bx + 40} ${by} ${kx - 30} ${ky - 60} ${kx} ${ky}` : `M${kx} ${ky}C${kx + 70} ${ky} ${bx - 90} ${by} ${bx} ${by}`;
    return P(S, d, 'none', 'muted', 11) + P(S, d, 'none', 'line', 8, 1, ';stroke-dasharray:2 3');
  }
  function kap(S, K, tupIcinde, t) {
    const {bx, by, bw, bh, sx, sy} = K;
    let o = P(S, `M${bx} ${by}L${bx + 12} ${by + bh}L${bx + bw - 12} ${by + bh}L${bx + bw} ${by}`, 'none', 'ink', 2.2);
    o += P(S, `M${bx + 4} ${by + 16}L${bx + 12} ${by + bh - 1}L${bx + bw - 12} ${by + bh - 1}L${bx + bw - 4} ${by + 16}Z`, 'basic-soft', 'none', 0, 0.9);
    o += P(S, `M${bx + 4} ${by + 16}Q${bx + bw / 4} ${by + 12} ${bx + bw / 2} ${by + 16}T${bx + bw - 4} ${by + 16}`, 'none', 'basic', 1.6);
    if (tupIcinde) {
      o += S.cizgi([ [bx + 26,by + 40],[bx + bw - 30,by + 36] ], {renk:'ink', w:10}) + S.cizgi([ [bx + 26,by + 40],[bx + bw - 30,by + 36] ], {renk:'paper', w:6});
      o += S.akis([ [bx + bw / 2,by + bh - 6],[bx + bw / 2,by + 16] ], t, {renk:'paper', n:3, hiz:0.8, r:3});
    }
    o += S.t(bx + bw / 2, by + bh + 18, 'Recipiente de agua', {a:'middle', c:'k'});
    o += S.kutu(sx, sy, 72, 16, {dolgu:'basic-soft', renk:'ink', r:3}) + S.cizgi([ [sx + 72,sy + 8],[sx + 88,sy + 8] ], {renk:'ink', w:2})
      + S.cizgi([ [sx - 18,sy + 8],[sx,sy + 8] ], {renk:'ink', w:3}) + S.cizgi([ [sx - 18,sy],[sx - 18,sy + 16] ], {renk:'ink', w:3});
    o += S.t(sx + 36, sy - 6, 'Jeringa de 60 mL', {a:'middle', c:'k'});
    return o;
  }
  function maske(S, K) {
    const {ax, ay} = K;
    return P(S, `M${ax - 38} ${ay + 2}C${ax - 34} ${ay - 18} ${ax - 12} ${ay - 34} ${ax} ${ay - 36}C${ax + 12} ${ay - 34} ${ax + 34} ${ay - 18} ${ax + 38} ${ay + 2}Z`, 'basic-soft', 'ink', 1.8, 0.92)
      + S.kutu(ax - 7, ay - 52, 14, 18, {dolgu:'line', renk:'ink', r:3})
      + P(S, `M${ax} ${ay - 52}C${ax - 6} ${ay - 70} ${ax - 50} ${ay - 66} ${ax - 64} ${ay - 52}C${ax - 92} ${ay - 46} ${ax - 92} ${ay - 18} ${ax - 64} ${ay - 12}C${ax - 46} ${ay - 8} ${ax - 18} ${ay - 30} ${ax} ${ay - 52}Z`, 'basic-soft', 'basic', 1.6);
  }
  function bronkoskop(S, K, derin) {
    const {ax, ay} = K, uc = ay + 150 + 60 * derin;
    return S.kutu(ax + 52, ay - 74, 26, 40, {dolgu:'line', renk:'ink', r:6})
      + S.cizgi([ [ax + 64,ay - 34],[ax + 30,ay - 16],[ax + 4,ay + 20],[ax,uc] ], {renk:'ink', w:4});
  }
  const YANGIN_ADLAR = ['Detener','Cortar flujo','Extinguir','Ventilar','Buscar daño','Valorar tratamiento'];
  VIZ.kl16a_yangin = el => SEKIL.adim(el, {vb:[640,338], vbDar:[360,440], hareket:true, oto:false, baslik:'Protocolo de incendio de la vía aérea',
    adimlar:YANGIN_ADLAR.map((ad, i) => ({ad, metin:KL16A_METIN.yangin[i],
      ciz(S, t) {
        const K = {...yanginKonum(S.dar), dar:S.dar};
        const u = i === 0 ? Math.min(1, Math.max(0, (t - 0.8) / 1.6)) : 1;
        let o = havaYolu(S, K) + cihaz(S, K, i === 0, i === 0) + devre(S, K, i === 0) + kap(S, K, i >= 2, t);
        if (i <= 1) {
          o += tup(S, K, K.dx * u, K.dy * u - 24 * Math.sin(Math.PI * u));
          const uc = [K.ax + K.dx * u, K.ay + 150 + K.dy * u - 24 * Math.sin(Math.PI * u)];
          if (i === 0) o += alev(S, uc[0], uc[1], t, 1 - 0.4 * u);
        }
        if (i === 0) o += S.rozet(K.ax, S.dar ? 22 : 18, 'Detener ventilación · retirar tubo', {dolgu:'crit-soft', renk:'crit'});
        if (i === 1) o += S.rozet(K.dar ? 230 : 120, S.dar ? 22 : 18, 'O₂ y aire cerrados · circuito desconectado', {dolgu:'warn-soft', renk:'warn'});
        if (i === 2) {
          o += S.akis([ [K.ax,K.ay - 10],[K.ax,K.ay + 70],[K.ax,K.ay + 200] ], t, {renk:'basic', n:6, hiz:0.6, r:3.2});
          o += S.rozet(K.ax, S.dar ? 22 : 18, 'Tubo en agua · suero en la vía aérea', {dolgu:'basic-soft', renk:'basic'});
        }
        if (i === 3) {
          o += maske(S, K);
          if (t > 2) o += tup(S, K, 0, 0, true);
          o += S.rozet(K.ax + (S.dar ? 40 : 0), S.dar ? 312 : 326, t > 2 ? 'Reintubación' : 'Ventilación con mascarilla facial', {dolgu:'ok-soft', renk:'ok'});
        }
        if (i >= 4) {
          o += bronkoskop(S, K, Math.min(1, t / 2));
          const rx = S.dar ? 270 : 500, ry = S.dar ? 250 : 80;
          const etiket = i === 4 ? ['Broncoscopia','Rx de tórax seriadas','Gasometría arterial'] : ['¿Lavado bronquial?','¿Esteroides?'];
          etiket.forEach((e, k) => { o += S.rozet(rx, ry + k * 32, e, {dolgu:'accent-soft', renk:'accent'}); });
          if (i === 5) o += S.akis([ [K.ax,K.ay + 200],[K.ax - 40,K.ay + 250] ], t, {renk:'basic', n:4, hiz:0.7, r:3});
        }
        return o;
      }
    }))
  });

  VIZ.kl16a_sinus = el => cizim(el, '../img/klinik/16a-sinus.webp', 'Proximidad de los senos a la órbita', 'Corte coronal', 1024, [
    [349, 340, 'Pared medial de la órbita', KL16A_METIN.sinus[0]],
    [420, 330, 'Celdillas etmoidales', KL16A_METIN.sinus[1]],
    [210, 680, 'Seno maxilar', KL16A_METIN.sinus[2]],
    [215, 535, 'Suelo de la órbita', 'El seno maxilar está justo debajo de la órbita; la estrecha vecindad explica el riesgo de fractura en la cirugía endoscópica. [[K7 s. 1477]]'],
    [500, 500, 'Tabique nasal', 'Estructura que separa las dos fosas nasales en la línea media; la desviación puede dificultar la ventilación con mascarilla. [[K7 s. 1475]] [[K7 s. 1477]]'],
    [405, 685, 'Cornetes (pared lateral)', 'Los nervios etmoidal anterior y esfenopalatino transmiten la sensibilidad del tabique y de la pared lateral; el bloqueo tópico se dirige aquí. [[K7 s. 1476]]'],
    [200, 340, 'Globo ocular', 'En la disección endoscópica el cirujano puede querer comprobar el movimiento ocular; hasta entonces los ojos se protegen con cinta. [[K7 s. 1476]]']
  ]);

  /* ---------- 6) İntranazal kokain: kan düzeyi–zaman [[K7 s. 1476]] ---------- */
  const kokain = x => 100 * (x / 30) * Math.exp(1 - x / 30);
  VIZ.kl16a_zaman = el => SEKIL.grafik(el, {vb:[640,340], vbDar:[380,380], baslik:'Concentración sanguínea de cocaína tras la administración intranasal',
    x:{min:0, max:90, ad:'Tiempo tras la aplicación (min)', adimlar:[0,10,30,60,90]},
    y:{min:0, max:120, ad:'Concentración sanguínea (% del máximo)', adimlar:[0,50,100]},
    param:[{id:'t', ad:'Tras la aplicación', min:0, max:90, adim:1, deger:10, birim:'min'}],
    egriler:[{f:x => kokain(x), ad:'concentración sanguínea de cocaína (esquema)', renk:'clin', adYer:0.72}],
    bolgeler:() => [{x1:0, x2:10, renk:'basic-soft'}],
    dikey:() => [{x:10, renk:'basic'}, {x:30, renk:'clin'}],
    noktalar:p => [{x:p.t, y:kokain(p.t), renk:'clin'}],
    ek:(S, p, X, Y) => S.t(X(10) + 5, Y(112), 'instrumentar tras ≥10 min', {c:'k b', renk:'basic'})
      + S.t(X(30) + 5, Y(104), 'pico a 30 min', {c:'k b', renk:'clin'})
      + (S.dar ? '' : S.t(X(88), Y(88), 'Dosis intranasal máxima: 3 mg/kg', {a:'end', c:'k'})),
    okuma(p) {
      const i = p.t < 10 ? 0 : p.t < 24 ? 1 : 2;
      return `<b>${p.t} dk.</b> ` + KL16A_METIN.zaman[i] + ' La forma de la curva es esquemática; 10 min, 30 min y 3 mg/kg proceden del libro. [[K7 s. 1476]]';
    }
  });
})();
