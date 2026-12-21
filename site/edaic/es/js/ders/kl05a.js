(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.kl05a_preop_atlas22 = el => SEKIL.cizim(el, {
    baslik: 'Radiografías de tórax simuladas',
    giris: 'La imagen izquierda muestra el aspecto habitual y la derecha, hiperinsuflación. Ambas son simulaciones docentes. [[K7 s. 990]]',
    gorunumler: [{ ad: 'Radiografías de tórax simuladas', resim: '../img/klinik/05a-grafi.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 640, y: 454, ad: 'Diafragma aplanado', metin: 'En la imagen derecha el diafragma está más bajo y aplanado. [[K7 s. 990]]' },
        { x: 812, y: 344, ad: 'Silueta cardiaca', metin: 'Con hiperinsuflación el corazón puede parecer estrecho y vertical. [[K7 s. 990]]' },
        { x: 916, y: 240, ad: 'Campo pulmonar hiperlúcido', metin: 'El mayor contenido de aire se representa con un tono más oscuro. [[K7 s. 990]]' },
        { x: 156, y: 368, ad: 'Cúpula diafragmática', metin: 'Compare la cúpula izquierda de la ilustración con el contorno aplanado de la derecha. [[K7 s. 990]]' }
      ]
    }]
  });

  VIZ.kl05a_intraop_atlas22 = el => SEKIL.cizim(el, {
    baslik: 'Cuadros que simulan broncoespasmo',
    giris: 'Los problemas del tubo a la izquierda y los hallazgos torácicos a la derecha ilustran distintas posibilidades. [[K7 s. 993]]',
    gorunumler: [{ ad: 'Cuadros que simulan broncoespasmo', resim: '../img/klinik/05a-taklit.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 252, y: 176, ad: 'Acodamiento del tubo', metin: 'La angulación estrecha la luz. [[K7 s. 993]]' },
        { x: 326, y: 342, ad: 'Tapón de secreciones', metin: 'Las secreciones en el tubo pueden dificultar el flujo de aire. [[K7 s. 993]]' },
        { x: 240, y: 554, ad: 'Manguito hiperinsuflado', metin: 'Compare el tamaño del manguito y el tubo en el ejemplo inferior. [[K7 s. 993]]' },
        { x: 674, y: 386, ad: 'Intubación bronquial derecha', metin: 'La punta sobrepasa la carina y entra en el bronquio principal derecho. [[K7 s. 993]]' },
        { x: 938, y: 292, ad: 'Neumotórax', metin: 'Localice el espacio con aire pleural en el lado izquierdo del paciente. [[K7 s. 993]]' },
        { x: 584, y: 486, ad: 'Tejido pulmonar', metin: 'El edema y la embolia también forman parte del diagnóstico diferencial y no se representan aquí. [[K7 s. 993]]' }
      ]
    }]
  });


  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, fill, stroke, w = 2, op) =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${op != null ? ` opacity="${S.f(op)}"` : ''}/>`;
  const tube = (S, d, col, w) => P(S, d, 'none', col, w) + P(S, d, 'none', col + '-soft', Math.max(1, w - 4));
  const kucuk = (o = {}) => Object.assign({ c: 'k' }, o);
  const orta = (o = {}) => Object.assign({ a: 'middle', c: 'k' }, o);
  /* kutupsal kapalı eğri: r(θ) işlevinden yol */
  function halka(S, cx, cy, fr, n = 90) {
    let d = '';
    for (let k = 0; k <= n; k++) {
      const a = (k / n) * Math.PI * 2, r = fr(a);
      d += (k ? 'L' : 'M') + S.f(cx + r * Math.cos(a)) + ' ' + S.f(cy + r * Math.sin(a));
    }
    return d + 'Z';
  }
  /* bronşiyol enine kesiti: adventisya, düz kas halkası, ödemli submukoza, kıvrımlı epitel, lümen, mukus */
  function bronsKesit(S, cx, cy, R, o) {
    const lum = o.lum, kas = o.kas || 0, odem = o.odem || 0, muk = o.muk || 0;
    const rl = Math.max(R * 0.07, lum * R * 0.5);
    const kat = 3 + 6 * (1 - lum);
    let s = P(S, halka(S, cx, cy, (a) => R + 2.5 * Math.sin(5 * a) + 1.5 * Math.cos(9 * a)), 'basic-soft', 'basic', 1.6);
    const rm = R * 0.84, tk = 6 + 8 * kas;
    s += P(S, halka(S, cx, cy, () => rm + tk / 2 + 2), 'paper', 'none', 0);
    for (let k = 0; k < 14; k++) {
      const a = (k / 14) * Math.PI * 2, x = cx + rm * Math.cos(a), y = cy + rm * Math.sin(a);
      const rx = (Math.PI * rm / 14) * 1.08, ry = tk / 2;
      s += `<ellipse cx="${S.f(x)}" cy="${S.f(y)}" rx="${S.f(rx)}" ry="${S.f(ry)}" transform="rotate(${S.f(a * 180 / Math.PI + 90)} ${S.f(x)} ${S.f(y)})" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1"/>`;
    }
    const rsub = rm - tk / 2 - 1;
    s += P(S, halka(S, cx, cy, () => rsub), 'warn-soft', 'none', 0, 0.25 + 0.65 * odem);
    const re = rl + 7 + 10 * odem * (1 - lum * 0.3);
    s += P(S, halka(S, cx, cy, (a) => Math.min(rsub - 2, re + kat * Math.sin(10 * a))), 'accent-soft', 'accent', 1.4);
    s += P(S, halka(S, cx, cy, (a) => Math.max(rl * 0.55, rl + kat * 0.8 * Math.sin(10 * a))), 'paper', 'accent', 1);
    if (muk > 0) {
      const mr = rl * 0.62 * muk + 2;
      s += P(S, halka(S, cx + rl * 0.28, cy + rl * 0.22, (a) => mr * (1 + 0.18 * Math.sin(3 * a))), 'warn-soft', 'warn', 1.3);
    }
    return s;
  }
  /* hışıltı: türbülan akım ses yayları */
  function hisilti(S, x, y, t, renk) {
    let s = '';
    for (let k = 0; k < 3; k++) {
      const u = ((t * 1.6 + k / 3) % 1), xx = x + k * 9 + u * 8, h = 9 + k * 6;
      s += P(S, `M${S.f(xx)} ${S.f(y - h)} Q${S.f(xx + 7)} ${y} ${S.f(xx)} ${S.f(y + h)}`, 'none', renk, 2.2, 1 - u * 0.7);
    }
    return s;
  }

  /* ---------- 1) Üst abdominal cerrahi sonrası diyafram, atelektazi ve FRC ---------- */
  function akciger(cx, y0, base, dome, s, mb) {
    const X = (d) => cx + s * d;
    return `M${X(mb)} ${base - 12} Q${X(62)} ${base - dome} ${X(108)} ${base} C${X(116)} ${y0 + 92} ${X(96)} ${y0 + 6} ${X(52)} ${y0} C${X(30)} ${y0 - 4} ${X(15)} ${y0 + 28} ${X(15)} ${y0 + 70} Q${X(mb + 4)} ${base - 44} ${X(mb)} ${base - 12}Z`;
  }
  function frcCiz(S, t, p) {
    const dar = S.dar, rej = p.a === 'rej', g = p.g;
    const cx = dar ? 190 : 150, y0 = 52, baseN = 230;
    // Yalnız çizim geometrisi. K7 günlük ölçüm dizisi vermiyor.
    const kayip = g === 0 ? 0 : (rej ? 22 : 34) * Math.exp(-(g - 1) / 5);
    const amp = g === 0 ? 9 : rej ? 6 : 3;
    const nefes = amp * (0.5 - 0.5 * Math.cos((t / 4) * Math.PI * 2));
    const base = baseN - kayip * 0.95 + nefes, dome = 24 + kayip * 0.3;
    const ateH = g === 0 ? 0 : kayip * 1.5;
    let s = '';
    s += S.t(cx - 120, 18, g === 0 ? 'Preoperatorio' : `Día ${g} posoperatorio`, { c: 'b' });
    // akciğerler, kalp, hava yolları
    const sag = akciger(cx, y0, base, dome, -1, 16), sol = akciger(cx, y0, base, dome + 6, 1, 38);
    s += `<defs><clipPath id="kl05a-frc-sag"><path d="${sag}"/></clipPath><clipPath id="kl05a-frc-sol"><path d="${sol}"/></clipPath></defs>`;
    s += P(S, `M${cx - 8} ${base - 18} C${cx - 30} ${base - 70} ${cx + 30} ${base - 96} ${cx + 56} ${base - 48} C${cx + 64} ${base - 30} ${cx + 40} ${base - 10} ${cx + 8} ${base - 8}Z`, 'crit-soft', 'crit', 1.2, 0.55);
    s += P(S, sag, 'basic-soft', 'basic', 1.8) + P(S, sol, 'basic-soft', 'basic', 1.8);
    if (ateH > 0) {
      [ [-1, 16, sag, 'sag', dome], [1, 38, sol, 'sol', dome + 6]].forEach(([sd, mb, , id, dm]) => {
        const X = (d) => cx + sd * d;
        const band = `M${X(mb)} ${base - 12} Q${X(62)} ${base - dm} ${X(108)} ${base} L${X(118)} ${base + 6} L${X(118)} ${base - ateH} L${X(108)} ${base - ateH} Q${X(62)} ${base - dm - ateH} ${X(mb)} ${base - 12 - ateH}Z`;
        s += `<g clip-path="url(#kl05a-frc-${id})">${P(S, band, 'crit-soft', 'none', 0, 0.95)}`;
        for (let k = 0; k < 6; k++) {
          const u = 0.12 + k * 0.15, q = 1 - u;
          const bx = q * q * X(mb) + 2 * q * u * X(62) + u * u * X(108);
          const by = q * q * (base - 12) + 2 * q * u * (base - dm) + u * u * base;
          s += S.daire(bx, by - ateH * 0.45, 2.6 + ateH * 0.03, { dolgu: 'crit', renk: 'crit', w: 0.8 });
        }
        s += '</g>';
      });
    }
    s += tube(S, `M${cx} ${y0 - 26} V${y0 + 44}`, 'accent', 11);
    s += tube(S, `M${cx} ${y0 + 44} Q${cx - 12} ${y0 + 56} ${cx - 34} ${y0 + 92} M${cx - 34} ${y0 + 92} Q${cx - 60} ${y0 + 116} ${cx - 64} ${base - 50} M${cx - 34} ${y0 + 92} Q${cx - 36} ${y0 + 122} ${cx - 34} ${base - 40}`, 'accent', 7);
    s += tube(S, `M${cx} ${y0 + 44} Q${cx + 18} ${y0 + 58} ${cx + 50} ${y0 + 98} M${cx + 50} ${y0 + 98} Q${cx + 66} ${y0 + 118} ${cx + 70} ${base - 48} M${cx + 50} ${y0 + 98} Q${cx + 44} ${y0 + 126} ${cx + 46} ${base - 36}`, 'accent', 7);
    if (g >= 1) {
      const n = rej ? 1 : 3;
      [ [cx - 63, base - 58], [cx + 69, base - 56], [cx - 35, base - 48]].slice(0, n).forEach(([x, y]) => { s += S.daire(x, y, 3.6, { dolgu: 'warn', renk: 'warn', w: 1 }); });
    }
    // diyafram
    const dy = (sd) => base + 4 + (sd > 0 ? 4 : 0);
    s += P(S, `M${cx - 120} ${dy(-1) + 4} Q${cx - 62} ${dy(-1) - dome + 3} ${cx} ${base - 8} Q${cx + 62} ${dy(1) - (dome + 6) + 3} ${cx + 120} ${dy(1) + 4}`, 'none', 'clin', 6);
    s += S.t(cx + 124, base + 26, 'Diafragma', { a: 'end', c: 'k', renk: 'clin' });
    if (kayip > 1) {
      s += S.ok([ [cx + 132, base + 40], [cx + 132, base + 8]], { renk: 'clin', w: 2 });
      s += S.t(cx - 120, base + 26, 'Atelectasia basal', kucuk({ renk: 'crit' }));
      if (g >= 1) s += S.t(cx - 120, base + 44, 'Retención de secreciones', kucuk({ renk: 'warn' }));
    }

    // Düşüşün büyüklüğü ve süresi için kaynakta verilen üç dayanak.
    const x = dar ? 28 : 334, y = dar ? 332 : 66, w = dar ? 320 : 278;
    const X = d => x + w * d / 10;
    const Y = d => y + (d < 1 ? d : Math.exp(-(d - 1) / 5)) * 104;
    s += S.t(x, y - 38, 'CRF · curso esquemático', { c: 'b' });
    s += S.t(x, y - 12, 'Basal', kucuk({ renk: 'muted' }));
    s += P(S, `M${X(7)} ${y}H${X(10)}v130H${X(7)}Z`, 'clin-soft', 'none', 0);
    s += S.cizgi([ [x,y], [X(10),y] ], { renk: 'muted', kesik: true, w: 1.3 });
    const pts = Array.from({length: 101}, (_, i) => [X(i / 10), Y(i / 10)]);
    s += S.cizgi(pts, { renk: 'basic', w: 3 });
    s += S.ok([ [x+4,y+5], [x+4,Y(1)-3] ], { renk: 'crit' });
    s += S.t(X(1)+8, y+42, ['>30%', 'caída'], kucuk({ renk: 'crit' }));
    s += S.cizgi([ [X(g),Y(g)], [X(g),y+130] ], { renk: 'muted', kesik: true, w: 1.3 });
    s += S.daire(X(g), Y(g), 6, { dolgu: 'basic', renk: 'paper' });
    s += S.t(x, y+150, 'Día 1 · efecto máximo', kucuk({ renk: 'basic' }));
    s += S.t(X(8.5), y+115, '7–10 días', orta({ renk: 'clin' }));
    s += S.t(x, y+176, 'El pulmón muestra el efecto de la analgesia', kucuk({ renk: 'muted' }));
    return s;
  }
  VIZ.kl05a_frc = (el) => SEKIL.sahne(el, {
    baslik: 'Diafragma, atelectasia y CRF tras cirugía abdominal alta', vb: [640, 300], vbDar: [380, 524], hareket: true, sure: 8,
    secenek: { id: 'a', ad: 'Analgesia', liste: [{ d: 'opioid', ad: 'Opioide sistémico' }, { d: 'rej', ad: 'Analgesia regional' }] },
    param: [{ id: 'g', ad: 'Día (0 = preoperatorio)', min: 0, max: 10, adim: 1, deger: 1, birim: '' }],
    ciz: frcCiz,
    metin: (p) => {
      if (p.g === 0) return 'Antes de la operación la CRF está en su valor basal; las intervenciones abdominales altas y torácicas, próximas al diafragma, producen disfunción diafragmática y un trastorno restrictivo. [[K7 s. 984]]';
      if (p.a === 'rej') return 'La eliminación completa del dolor con analgesia regional aumenta la profundidad de la respiración y reduce la pérdida de CRF, pero por lo general no la revierte por completo; los protocolos ERAS incluyen técnicas regionales cuando es posible. [[K7 s. 984–985]]';
      return p.g === 1
        ? 'La cirugía abdominal alta reduce la CRF en más de un 30%; el efecto es máximo el día 1 y suele durar 7–10 días. La respiración superficial por dolor (restricción antiálgica) limita la profundidad de la respiración. [[K7 s. 984]]'
        : 'La tos ineficaz, la menor frecuencia de suspiros y el deterioro del aclaramiento mucociliar causan atelectasia basal y retención de secreciones; el cortocircuito V/Q conduce a hipoxemia y la atelectasia persistente, a neumonía. [[K7 s. 984–985]]';
    }
  });

  /* ---------- 2) Obstrüksiyon ilerledikçe bronşiyol, akım–hacim eğrisi ve hışıltı ---------- */
  const OB = [
    { ad: 'Normal', lum: 1, kas: 0, odem: 0, muk: 0, tlc: 6, rv: 1.5, pk: 1, k: 1, te: 1.7, his: 0, cip: [0, 0, 0], hy: 'Sin sibilancias',
      m: 'Se dibuja la vía aérea normal como referencia (esquema); el FEF₂₅–₇₅ es >2,0 L/s en el varón y >1,6 L/s en la mujer. [[K7 s. 987]]' },
    { ad: 'Precoz', lum: 0.8, kas: 0.2, odem: 0.25, muk: 0, tlc: 6, rv: 1.7, pk: 0.9, k: 1.7, te: 2.3, his: 0, cip: [1, 0, 0], hy: 'Sin sibilancias · espiración prolongada',
      m: 'En la obstrucción precoz, un MMEF (FEF₂₅–₇₅) <70% suele ser la única anomalía: el tramo medio y final de la curva se vuelve cóncavo. En la obstrucción leve a menudo no hay sibilancias, solo se alarga la espiración. [[K7 s. 987]]' },
    { ad: 'Progresiva', lum: 0.58, kas: 0.45, odem: 0.45, muk: 0.35, tlc: 6.4, rv: 2.4, pk: 0.62, k: 2.2, te: 2.9, his: 1, cip: [1, 1, 0], hy: 'Sibilancias solo espiratorias',
      m: 'A medida que avanza la enfermedad, el VEF₁ y el VEF₁/CVF caen por debajo del 70% del valor esperado; las sibilancias, que reflejan flujo turbulento, se oyen primero solo en la espiración. [[K7 s. 987]]' },
    { ad: 'Marcada', lum: 0.38, kas: 0.75, odem: 0.7, muk: 0.65, tlc: 7, rv: 3.2, pk: 0.4, k: 2.6, te: 3.4, his: 2, cip: [1, 1, 1], hy: 'Sibilancias inspiratorias + espiratorias',
      m: 'El predominio de la resistencia espiratoria produce atrapamiento aéreo: aumentan el VR y la CPT, y la curva se desplaza a volúmenes mayores (hacia la izquierda). Aumenta el trabajo respiratorio, la desigualdad V/Q altera el intercambio gaseoso y las sibilancias se oyen en ambas fases. [[K7 s. 987]]' },
    { ad: 'Crítica', lum: 0.14, kas: 1, odem: 1, muk: 1, tlc: 7.4, rv: 4, pk: 0.15, k: 3, te: 3.9, his: 0, sessiz: true, cip: [1, 1, 1], hy: 'Las sibilancias pueden desaparecer (tórax silente)',
      m: 'En la obstrucción marcada, cuando el flujo de aire casi se detiene, las sibilancias pueden desaparecer; el silencio no indica mejoría, sino un estrechamiento crítico. [[K7 s. 987]]' }
  ];
  function obCiz(S, t, p) {
    const dar = S.dar, st = OB[+p.e], ref = OB[0];
    const cx = dar ? 150 : 128, cy = dar ? 118 : 132, R = dar ? 84 : 92;
    let s = bronsKesit(S, cx, cy, R, st);
    s += S.t(cx, dar ? cy + R + 22 : 18, 'Corte bronquiolar', orta({ c: 'k m' }));
    if (!dar) {
      s += S.t(cx + R * 0.72 + 6, cy - R * 0.72 - 6, 'Músculo liso', kucuk({ renk: 'crit' })) + S.t(cx - R * 0.72 - 6, cy - R * 0.72 - 6, 'Mucosa', { a: 'end', c: 'k', renk: 'accent' });
    }
    // solunum fazı
    const Ti = 1.2, T = Ti + st.te, ph = t % T, insp = ph < Ti;
    const hx = cx + R + 10, hy = cy;
    if ((st.his === 1 && !insp) || st.his === 2) s += hisilti(S, hx, hy, t, insp ? 'accent' : 'crit');
    if (st.sessiz) s += S.t(hx + 2, hy + 5, 'Silente', kucuk({ renk: 'crit', c: 'b k' }));
    const bx = dar ? 40 : 24, by = dar ? 256 : 262, bw = dar ? 300 : 210;
    const xi = bx + bw * (Ti / 5.1), xe = bx + bw * (T / 5.1);
    s += `<rect x="${bx}" y="${by}" width="${S.f(xi - bx)}" height="10" rx="3" style="fill:var(--accent-soft);stroke:var(--accent)"/>`;
    s += `<rect x="${S.f(xi)}" y="${by}" width="${S.f(xe - xi)}" height="10" rx="3" style="fill:var(--c-basic-soft);stroke:var(--c-basic)"/>`;
    s += S.t(bx, by - 6, 'Insp', kucuk({ renk: 'accent' })) + S.t(xe, by - 6, 'Espiración', { a: 'end', c: 'k', renk: 'basic' });
    const cxu = bx + (xe - bx) * (ph / T);
    s += S.cizgi([ [cxu, by - 3], [cxu, by + 13]], { renk: 'ink', w: 2.4 });
    // ekspiratuvar akım–hacim eğrisi
    const gx = dar ? 52 : 330, gy = dar ? 312 : 40, gw = dar ? 300 : 290, gh = dar ? 136 : 178;
    const X = (v) => gx + ((8 - v) / 7) * gw, Y = (f) => gy + gh - f * gh * 0.92;
    const egri = (o) => { const pts = []; for (let k = 0; k <= 60; k++) { const u = k / 60, v = o.tlc - u * (o.tlc - o.rv); const f = u < 0.07 ? o.pk * (u / 0.07) : o.pk * Math.pow((1 - u) / 0.93, o.k); pts.push([X(v), Y(f)]); } return pts; };
    s += `<path d="M${gx} ${gy}V${gy + gh}H${gx + gw}" class="sk-eksen"/>`;
    s += S.t(gx - 8, gy + gh / 2, 'Flujo espiratorio', { a: 'middle', c: 'k', r: -90 });
    s += S.t(gx + gw / 2, gy + gh + 34, 'Volumen pulmonar (mayor a la izquierda)', orta({ c: 'k m' }));
    if (+p.e > 0) s += S.cizgi(egri(ref), { renk: 'muted', w: 1.8, kesik: true });
    const pts = egri(st);
    s += S.cizgi(pts.concat([ [X(st.rv), Y(0)], [X(st.tlc), Y(0)]]), { renk: 'none', dolgu: 'basic-soft', w: 0 });
    s += S.cizgi(pts, { renk: +p.e >= 3 ? 'crit' : +p.e ? 'warn' : 'ok', w: 3 });
    [ [st.tlc, 'CPT'], [st.rv, 'VR']].forEach(([v, ad]) => {
      s += S.cizgi([ [X(v), gy + gh], [X(v), gy + gh + 6]], { renk: 'ink', w: 1.6 });
      s += S.t(X(v), gy + gh + 19, ad, orta({ c: 'b k' }));
    });
    if (+p.e > 0) [ [ref.tlc], [ref.rv]].forEach(([v]) => { s += S.cizgi([ [X(v), gy + gh - 6], [X(v), gy + gh]], { renk: 'muted', w: 1.4 }); });
    if (!insp) {
      const u = Math.min(1, (ph - Ti) / st.te), v = st.tlc - u * (st.tlc - st.rv);
      const f = u < 0.07 ? st.pk * (u / 0.07) : st.pk * Math.pow((1 - u) / 0.93, st.k);
      s += S.daire(X(v), Y(f), 5.5, { dolgu: 'ink', renk: 'paper', w: 1.6 });
    }
    if (+p.e > 0) s += S.t(gx + gw - 2, gy + 12, 'trazos: normal', { a: 'end', c: 'k m' });
    // eşik rozetleri
    const ad = ['MMEF <70%', 'VEF₁/CVF ↓', 'VR, CPT ↑'];
    const ry = dar ? 506 : 284;
    ad.forEach((a, k) => {
      const on = st.cip[k];
      const rx = dar ? 66 + k * 124 : gx + 40 + k * 106;
      s += S.rozet(rx, ry, a, { dolgu: on ? 'crit-soft' : 'paper', renk: on ? 'crit' : 'line', yazi: on ? 'ink' : 'muted', w: dar ? 116 : 102 });
    });
    s += S.t(dar ? 190 : gx + gw / 2, dar ? 540 : 312, st.hy, orta({ c: 'b k', renk: st.sessiz ? 'crit' : st.his ? 'warn' : 'muted' }));
    return s;
  }
  VIZ.kl05a_obstr = (el) => SEKIL.sahne(el, {
    baslik: 'Bronquiolo, curva flujo–volumen y sibilancias a medida que progresa la obstrucción', vb: [640, 322], vbDar: [380, 552], hareket: true, sure: 60,
    secenek: { id: 'e', ad: 'Fase', liste: OB.map((o, i) => ({ d: String(i), ad: o.ad })) },
    ciz: obCiz,
    metin: (p) => OB[+p.e].m
  });

  /* ---------- 3) Astımda bronkokonstriksiyon mekanizmaları ve ilaç hedefleri ---------- */
  const AS = {
    ige: 'En el asma alérgica clásica, el antígeno se une a la IgE de la superficie del mastocito; con la desgranulación se liberan histamina, bradicinina, leucotrienos C/D/E, PAF, PGE₂/F₂α/D₂ y factores quimiotácticos, el músculo liso se contrae y la luz se estrecha. [[K7 s. 988]]',
    vagal: 'Las aferencias vagales del bronquio responden a la histamina, el aire frío, los irritantes y la intubación traqueal; la respuesta vagal refleja produce broncoconstricción mediante un aumento del GMPc intracelular. La resistencia alcanza normalmente su máximo hacia las 06:00. [[K7 s. 988]]',
    b2: 'Los agonistas β₂ estimulan la adenilato ciclasa del músculo liso, aumentan el AMPc y relajan el bronquio; la teofilina inhibe la fosfodiesterasa y reduce la degradación del AMPc (nivel terapéutico 10–20 mcg/mL). [[K7 s. 989]]',
    ipra: 'El ipratropio bloquea el receptor muscarínico: aunque llegue el estímulo vagal, la acetilcolina no puede producir contracción; es un broncodilatador de potencia moderada sin efecto anticolinérgico sistémico notable. [[K7 s. 990]]',
    krom: 'El cromoglicato y el nedocromilo impiden la desgranulación del mastocito; carecen de efecto broncodilatador y solo sirven para prevenir el broncoespasmo. [[K7 s. 989]]',
    ster: 'Los glucocorticoides son antiinflamatorios: el edema de la mucosa y la inflamación remiten en pocas horas. El uso inhalado no previene necesariamente la supresión suprarrenal; hay pacientes resistentes a los esteroides. [[K7 s. 989–990]]',
    agir: 'En la crisis grave aumentan la CPT, el VR y la CRF (VR >400%, CRF >100%). Al principio la taquipnea reduce la PaCO₂; cuando la crisis se prolonga y se fatigan los músculos respiratorios, una PaCO₂ normal o alta indica insuficiencia respiratoria inminente. [[K7 s. 988–989]]'
  };
  function astimCiz(S, t, p) {
    const dar = S.dar, m = p.m;
    const ramp = (a, b) => S.clamp((t - a) / (b - a), 0, 1);
    let c = 0, odem = 0.4;
    if (m === 'ige') { c = ramp(2.2, 4.2); odem = 0.4 + 0.4 * c; }
    else if (m === 'vagal') c = ramp(2.8, 4.4);
    else if (m === 'b2') c = 1 - ramp(1.8, 4.2);
    else if (m === 'ipra') c = 0.08;
    else if (m === 'krom') c = 0;
    else if (m === 'ster') { c = 0.45; odem = 1 - 0.75 * ramp(0.5, 5); }
    else if (m === 'agir') { c = 1; odem = 1; }
    const cx = dar ? 190 : 108, cy = dar ? 104 : 140, R = dar ? 78 : 88;
    let s = bronsKesit(S, cx, cy, R, { lum: Math.max(0.12, 1 - 0.68 * c - 0.15 * (odem - 0.4)), kas: c, odem, muk: m === 'agir' ? 0.9 : m === 'ige' ? 0.3 * c : 0 });
    s += S.t(dar ? cx-42 : cx, cy + R + 20, c > 0.6 ? 'Luz estrechada' : 'Luz abierta', orta({ c: 'b k', renk: c > 0.6 ? 'crit' : 'ok' }));

    const x0 = dar ? 12 : 236, y0 = dar ? 220 : 16, w = dar ? 356 : 392, H = dar ? 300 : 266;
    if (m === 'agir') return s + agirGrafik(S, t, x0, y0, w, H);
    // büyütme çizgileri
    const zx = cx + R * 0.6, zy = cy + (dar ? 1 : -1) * R * 0.62;
    s += `<rect x="${S.f(zx - 9)}" y="${S.f(zy - 9)}" width="18" height="18" rx="3" style="fill:none;stroke:var(--ink);stroke-width:1.2;stroke-dasharray:3 3"/>`;
    s += S.cizgi(dar ? [ [zx - 9, zy + 9], [zx - 9, y0]] : [ [zx + 9, zy - 9], [x0, y0]], { renk: 'muted', w: 1, kesik: true });
    s += S.cizgi(dar ? [ [zx + 9, zy + 9], [x0 + w, y0]] : [ [zx + 9, zy + 9], [x0, y0 + H]], { renk: 'muted', w: 1, kesik: true });
    // doku katmanları
    const yE = y0 + 44, yS = yE + 34, yM = y0 + H - 70, yA = y0 + H - 24;
    s += `<rect x="${x0}" y="${y0}" width="${w}" height="${H}" rx="10" style="fill:var(--paper);stroke:var(--line);stroke-width:1.4"/>`;
    s += `<rect x="${x0 + 1}" y="${S.f(yS)}" width="${w - 2}" height="${S.f(yM - yS - 4)}" style="fill:var(--warn-soft);opacity:${S.f(0.2 + 0.6 * odem)}"/>`;
    const n = Math.floor((w - 8) / 24);
    for (let k = 0; k < n; k++) {
      const x = x0 + 6 + k * 24, hh = yS - yE - 2;
      s += P(S, `M${x} ${yE + 4} q0 -4 4 -4 h14 q4 0 4 4 v${hh - 8} q0 4 -4 4 h-14 q-4 0 -4 -4Z`, 'accent-soft', 'accent', 1);
      s += `<ellipse cx="${x + 11}" cy="${S.f(yE + hh * 0.62)}" rx="4" ry="5" style="fill:var(--accent);opacity:.55"/>`;
      for (let j = 0; j < 3; j++) s += P(S, `M${x + 5 + j * 6} ${yE} l${S.f(Math.sin(t * 5 + k + j) * 2)} -7`, 'none', 'accent', 1);
    }
    // düz kas iğsi hücreleri
    const nk = 5, kw = (w - 16) / nk;
    for (let k = 0; k < nk; k++) {
      const mx = x0 + 8 + kw * (k + 0.5), rx = (kw / 2) * (1 - 0.28 * c), ry = 9 * (1 + 0.7 * c);
      s += `<ellipse cx="${S.f(mx)}" cy="${S.f(yM + 14)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:var(--crit-soft);stroke:var(--crit);stroke-width:1.3"/>`;
      s += `<ellipse cx="${S.f(mx)}" cy="${S.f(yM + 14)}" rx="${S.f(rx * 0.3)}" ry="3" style="fill:var(--crit);opacity:.5"/>`;
    }
    s += `<rect x="${x0 + 1}" y="${S.f(yA)}" width="${w - 2}" height="${S.f(y0 + H - yA - 1)}" rx="9" style="fill:var(--c-basic-soft)"/>`;
    // katman adları
    s += S.t(x0 + 8, y0 + 18, 'Luz', kucuk({ c: 'k m' }));
    s += S.t(x0 + 10, yM + 48, 'Músculo liso', kucuk({ renk: 'crit' }));
    s += S.t(x0 + w - 8, yS + 16, 'Submucosa', { a: 'end', c: 'k m' });
    // mast hücresi
    const mx = x0 + w * 0.26, my = (yS + yM) / 2 - 2, mr = dar ? 22 : 24;
    const deg = m === 'ige' ? ramp(1.2, 2.4) : 0;
    s += P(S, halka(S, mx, my, (a) => mr * (1 + 0.08 * Math.sin(5 * a) + 0.05 * Math.cos(3 * a))), 'clin-soft', 'clin', 1.6);
    s += S.daire(mx - 4, my + 2, 6, { dolgu: 'clin', renk: 'clin', w: 1 });
    for (let k = 0; k < 9; k++) {
      const a = k * 0.7, rr = mr * (0.45 + 0.3 * ((k * 37) % 10) / 10);
      let gx = mx + rr * Math.cos(a), gy = my + rr * Math.sin(a);
      if (deg > 0) { const u = S.clamp(deg * 1.2 - k * 0.05, 0, 1); gx = S.lerp(gx, x0 + w * (0.3 + k * 0.07), u); gy = S.lerp(gy, yM + 2, u); }
      s += S.daire(gx, gy, 2.6, { dolgu: 'clin', renk: 'clin', w: 0.6 });
    }
    s += S.t(mx, my + mr + 16, 'Mastocito', orta({ renk: 'clin' }));
    // IgE (Y biçimi) ve antijen
    if (m === 'ige' || m === 'krom') {
      for (let k = -1; k <= 1; k++) {
        const ax = mx + k * 12, ay = my - mr + 2;
        s += P(S, `M${ax} ${ay} v-6 l-4 -5 M${ax} ${ay - 6} l4 -5`, 'none', 'basic', 1.6);
        const u = ramp(0, 1.2), sx = ax + k * 8, sy = S.lerp(y0 + 18, ay - 13, u);
        s += P(S, `M${S.f(sx)} ${S.f(sy - 4)} l4 4 -4 4 -4 -4Z`, 'warn', 'warn', 1);
      }
      s += S.t(mx + mr + 10, my - mr + 14, 'Antígeno–IgE', kucuk({ renk: 'basic' }));
    }
    if (m === 'krom') {
      s += P(S, halka(S, mx, my, () => mr + 6), 'none', 'ok', 2.2).replace('/>', ' stroke-dasharray="5 4"/>');
      s += S.t(mx + mr + 8, my + 6, 'Desgranulación ⊣', kucuk({ renk: 'ok', c: 'b k' }));
      s += S.t(mx + mr + 8, my + 24, 'Cromoglicato · nedocromilo', kucuk({ renk: 'ok' }));
    }
    if (m === 'ige' && deg > 0.3) s += S.t(x0 + w * 0.49, yM - 24, 'Liberación de mediadores', kucuk({ renk: 'clin' }));
    // vagal yay ve sinir uçları
    const nx = x0 + w * 0.68, ex = x0 + w * 0.8;
    if (m === 'vagal' || m === 'ipra') {
      const aff = [ [nx, yE + 6], [nx - 4, yS + 30], [nx + 6, yM - 8], [nx - 2, y0 + H - 4]];
      const eff = [ [ex + 8, y0 + H - 4], [ex + 4, yA - 6], [ex, yM + 4]];
      s += S.cizgi(aff, { renk: 'basic', w: 2.4 }) + S.cizgi(eff, { renk: 'basic', w: 2.4 });
      s += S.daire(ex, yM + 4, 5, { dolgu: 'basic', renk: 'basic', w: 1 });
      s += S.akis(aff, t, { renk: 'accent', n: 2, hiz: 0.5, r: 3.4 }) + S.akis(eff, t, { renk: 'accent', n: 2, hiz: 0.6, r: 3.4 });
      s += S.t(nx - 10, y0 + 16, ['Aire frío · irritante', 'intubación traqueal'], { a: 'end', c: 'k', renk: 'basic', lh: 14 });
      s += S.t(ex + 10, yA - 10, 'Vago', kucuk({ renk: 'basic', c: 'b k' }));
      for (let k = 0; k < 4; k++) {
        const u = ((t * 0.9 + k / 4) % 1);
        s += S.daire(ex - 6 - u * 14, yM + 4 + u * 4, 2.2, { dolgu: m === 'ipra' ? 'muted' : 'accent', renk: 'paper', w: 0.6 });
      }
      if (m === 'ipra') {
        s += P(S, `M${ex - 30} ${yM - 4} l12 12 M${ex - 18} ${yM - 4} l-12 12`, 'none', 'ok', 3);
        s += S.t(nx - 12, yM - 12, 'Bloqueo muscarínico', { a: 'end', c: 'b k', renk: 'ok' });
      } else s += S.t(nx - 12, yM - 10, 'ACh → GMPc ↑', { a: 'end', c: 'b k', renk: 'crit' });
    }
    if (m === 'b2') {
      for (let k = 0; k < 6; k++) {
        const u = S.clamp(t / 2 - k * 0.08, 0, 1), dx = x0 + w * (0.42 + k * 0.08);
        s += S.daire(dx, S.lerp(y0 + 14, yM + 2, u), 3.4, { dolgu: 'ok', renk: 'paper', w: 0.8 });
      }
      s += S.t(x0 + w * 0.42, y0 + 30, 'β₂-agonista inhalado', kucuk({ renk: 'ok', c: 'b k' }));
      s += S.t(x0 + w * 0.67, yM - 40, ['Adenilato ciclasa → AMPc ↑', 'Teofilina → degradación ↓'], { a: 'middle', c: 'k', renk: 'ok', lh: 16 });
    }
    if (m === 'ster') {
      s += S.t(x0 + w * 0.66, yS + 40, ['Glucocorticoide:', 'edema e inflamación ↓', '(efecto en pocas horas)'], { a: 'middle', c: 'k', renk: 'ok', lh: 16 });
    }
    return s;
  }
  /* ağır atak: PaCO2 seyri (şematik) */
  function agirGrafik(S, t, x0, y0, w, H) {
    let s = `<rect x="${x0}" y="${y0}" width="${w}" height="${H}" rx="10" style="fill:var(--paper);stroke:var(--line);stroke-width:1.4"/>`;
    const gx = x0 + 67, gy = y0 + 34, gw = w - 87, gh = H - 96;
    const X = (u) => gx + u * gw, Y = (v) => gy + gh - v * gh;
    s += S.t(x0 + 12, y0 + 20, 'PaCO₂ durante la crisis (esquema)', { c: 'b k' });
    s += `<path d="M${gx} ${gy}V${gy + gh}H${gx + gw}" class="sk-eksen"/>`;
    s += S.cizgi([ [gx, Y(0.5)], [gx + gw, Y(0.5)]], { renk: 'muted', w: 1.4, kesik: true });
    s += S.t(gx - 6, Y(0.5) + 4, 'Normal', { a: 'end', c: 'k m' });
    s += `<rect x="${S.f(X(0.62))}" y="${gy}" width="${S.f(X(1) - X(0.62))}" height="${gh}" style="fill:var(--crit-soft);opacity:.6"/>`;
    const f = (u) => u < 0.3 ? 0.5 - 0.6 * u : u < 0.55 ? 0.32 : 0.32 + Math.pow((u - 0.55) / 0.45, 1.4) * 0.55;
    const pts = []; for (let k = 0; k <= 60; k++) pts.push([X(k / 60), Y(f(k / 60))]);
    s += S.cizgi(pts, { renk: 'crit', w: 3 });
    const u = Math.min(1, t / 6);
    s += S.daire(X(u), Y(f(u)), 6, { dolgu: 'crit', renk: 'paper', w: 2 });
    s += S.t(X(0.22), Y(0.20), ['Taquipnea →', 'hipocapnia'], { a: 'middle', c: 'k', renk: 'basic', lh: 15 });
    s += S.t(X(0.32), gy + 16, ['Fatiga muscular →', 'PaCO₂ normal/alta'], { a: 'middle', c: 'b k', renk: 'crit', lh: 15 });
    s += S.t(gx + gw, gy + gh + 18, 'Tiempo de crisis →', { a: 'end', c: 'k m' });
    s += S.t(x0 + 12, y0 + H - 14, 'Pulso paradójico · carga del VD', kucuk({ renk: 'warn' }));
    return s;
  }
  VIZ.kl05a_astim = (el) => SEKIL.sahne(el, {
    baslik: 'Mecanismos de broncoconstricción en el asma y dianas farmacológicas', vb: [640, 300], vbDar: [380, 534], hareket: true, sure: 7, dongu: false,
    secenek: { id: 'm', ad: 'Mecanismo / fármaco', liste: [
      { d: 'ige', ad: 'Alérgeno–IgE' }, { d: 'vagal', ad: 'Reflejo vagal' }, { d: 'b2', ad: 'β₂-agonista' }, { d: 'ipra', ad: 'Ipratropio' },
      { d: 'krom', ad: 'Cromoglicato' }, { d: 'ster', ad: 'Esteroide' }, { d: 'agir', ad: 'Crisis grave' }] },
    ciz: astimCiz,
    metin: (p) => AS[p.m]
  });

  /* ---------- 4) Astımlı hastada preoperatif karar yolu (gerçek dallanma) ---------- */
  function preopYer(dar) {
    if (!dar) return {
      bas: { k: 'kutu', x: 222, y: 6, w: 196, h: 32, yazi: 'Paciente asmático · cirugía' },
      d1: { k: 'elmas', x: 320, y: 88, hw: 104, hh: 38, yazi: ['¿Cirugía urgente y', 'broncoespasmo?'] },
      e1: { k: 'kutu', x: 8, y: 62, w: 172, h: 52, yazi: ['O₂ + agonista β₂', '+ corticoide IV'], renk: 'crit' },
      e2: { k: 'kutu', x: 8, y: 140, w: 172, h: 52, yazi: ['Valorar con GSA', 'gravedad y respuesta'], renk: 'crit' },
      d2: { k: 'elmas', x: 320, y: 178, hw: 104, hh: 38, yazi: '¿Buen control?' },
      o1: { k: 'kutu', x: 460, y: 152, w: 172, h: 52, yazi: ['Pauta broncodilatadora;', 'Rx + PFR (comparar)'], renk: 'warn' },
      d3: { k: 'elmas', x: 320, y: 268, hw: 104, hh: 38, yazi: ['¿Prednisona', '>5 mg/día?'] },
      s1: { k: 'kutu', x: 460, y: 242, w: 172, h: 52, yazi: ['Glucocorticoide extra;', 'reducir en 1–2 días'], renk: 'warn' },
      son: { k: 'kutu', x: 195, y: 322, w: 250, h: 32, yazi: 'Continuar el broncodilatador → cirugía', renk: 'ok' }
    };
    return {
      bas: { k: 'kutu', x: 8, y: 6, w: 200, h: 32, yazi: 'Paciente asmático · cirugía' },
      d1: { k: 'elmas', x: 108, y: 86, hw: 96, hh: 40, yazi: ['¿Cirugía urgente y', 'broncoespasmo?'] },
      e1: { k: 'kutu', x: 247, y: 50, w: 128, h: 72, yazi: ['O₂ + aerosol', 'β₂-agonista', '+ corticoide IV'], renk: 'crit' },
      e2: { k: 'kutu', x: 247, y: 136, w: 128, h: 72, yazi: ['GSA para', 'ver respuesta'], renk: 'crit' },
      d2: { k: 'elmas', x: 108, y: 262, hw: 96, hh: 40, yazi: '¿Buen control?' },
      o1: { k: 'kutu', x: 247, y: 226, w: 128, h: 72, yazi: ['Ajustar', 'terapia', 'Rx + PFR'], renk: 'warn' },
      d3: { k: 'elmas', x: 108, y: 370, hw: 96, hh: 40, yazi: ['¿Prednisona', '>5 mg/día?'] },
      s1: { k: 'kutu', x: 247, y: 334, w: 128, h: 72, yazi: ['Esteroide extra', 'en 1–2 días', 'azalt'], renk: 'warn' },
      son: { k: 'kutu', x: 8, y: 440, w: 346, h: 34, yazi: 'Continuar el broncodilatador → cirugía', renk: 'ok' }
    };
  }
  function preopKenar(N, dar) {
    const kc = (n, yon) => { // kutu kenar orta noktası
      if (n.k === 'elmas') return yon === 'u' ? [n.x, n.y - n.hh] : yon === 'a' ? [n.x, n.y + n.hh] : yon === 'l' ? [n.x - n.hw, n.y] : [n.x + n.hw, n.y];
      return yon === 'u' ? [n.x + n.w / 2, n.y] : yon === 'a' ? [n.x + n.w / 2, n.y + n.h] : yon === 'l' ? [n.x, n.y + n.h / 2] : [n.x + n.w, n.y + n.h / 2];
    };
    const { bas, d1, e1, e2, d2, o1, d3, s1, son } = N;
    const E = [];
    E.push({ id: 'b-d1', a: [0, 1, 2, 3], p: [kc(bas, 'a'), kc(d1, 'u')] });
    if (!dar) {
      E.push({ id: 'd1-e1', a: [0], p: [kc(d1, 'l'), kc(e1, 'r')], ad: 'Sí' });
      E.push({ id: 'e1-e2', a: [0], p: [kc(e1, 'a'), kc(e2, 'u')] });
      E.push({ id: 'd2-o1', a: [1], p: [kc(d2, 'r'), kc(o1, 'l')], ad: 'No' });
      E.push({ id: 'o1-d2', a: [1], p: [kc(o1, 'u'), [o1.x + o1.w / 2, d2.y - 54], [d2.x + 50, d2.y - 54], [d2.x + 50, d2.y - 22]] });
      E.push({ id: 'd3-s1', a: [2], p: [kc(d3, 'r'), kc(s1, 'l')], ad: 'Sí' });
      E.push({ id: 's1-son', a: [2], p: [kc(s1, 'a'), [s1.x + s1.w / 2, son.y + son.h / 2], kc(son, 'r')] });
      E.push({ id: 'e2-son', a: [0], p: [kc(e2, 'a'), [e2.x + e2.w / 2, son.y + son.h / 2], kc(son, 'l')] });
    } else {
      E.push({ id: 'd1-e1', a: [0], p: [kc(d1, 'r'), [e1.x - 4, d1.y]], ad: 'Sí' });
      E.push({ id: 'e1-e2', a: [0], p: [kc(e1, 'a'), kc(e2, 'u')] });
      E.push({ id: 'd2-o1', a: [1], p: [kc(d2, 'r'), [o1.x - 4, d2.y]], ad: 'No' });
      E.push({ id: 'o1-d2', a: [1], p: [kc(o1, 'u'), [o1.x + o1.w / 2, o1.y - 10], [d2.x + 74, o1.y - 10], [d2.x + 74, d2.y - 12]] });
      E.push({ id: 'd3-s1', a: [2], p: [kc(d3, 'r'), [s1.x - 4, d3.y]], ad: 'Sí' });
      E.push({ id: 's1-son', a: [2], p: [kc(s1, 'a'), [s1.x + s1.w / 2, son.y]] });
    }
    E.push({ id: 'd1-d2', a: [1, 2, 3], p: [kc(d1, 'a'), kc(d2, 'u')], ad: 'No' });
    E.push({ id: 'd2-d3', a: [2, 3], p: [kc(d2, 'a'), kc(d3, 'u')], ad: 'Sí' });
    E.push({ id: 'd3-son', a: [3], p: [kc(d3, 'a'), dar ? [d3.x, son.y] : kc(son, 'u')], ad: 'No' });
    return E;
  }
  const PR_DUGUM = [ ['bas', 'd1', 'e1', 'e2'], ['bas', 'd1', 'd2', 'o1'], ['d2', 'd3', 's1', 'son'], ['d3', 'son']];
  function preopCiz(S, i, t) {
    const N = preopYer(S.dar), E = preopKenar(N, S.dar);
    let s = '';
    E.forEach((e) => {
      const on = e.a.includes(i);
      s += S.ok(e.p, { renk: on ? 'ink' : 'muted', w: on ? 2.2 : 1.4, soluk: !on });
      if (on && t != null) s += S.akis(e.p, t, { renk: 'accent', n: 1, hiz: 0.5, r: 3.6 });
      if (e.ad) {
        const a = e.p[0], b = e.p[1], yatay = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]);
        const lx = yatay ? (a[0] + b[0]) / 2 : a[0] + 8, ly = yatay ? a[1] - 7 : (a[1] + b[1]) / 2 + 4;
        s += S.t(lx, ly, e.ad, { a: yatay ? 'middle' : 'start', c: 'b k', renk: on ? (e.ad === 'Sí' ? 'ok' : 'crit') : 'muted' });
      }
    });
    Object.entries(N).forEach(([id, n]) => {
      const on = PR_DUGUM[i].includes(id);
      const col = n.renk || 'accent';
      const op = on ? 1 : 0.83;
      if (n.k === 'elmas') {
        s += `<g opacity="${op}">` + P(S, `M${n.x} ${n.y - n.hh} L${n.x + n.hw} ${n.y} L${n.x} ${n.y + n.hh} L${n.x - n.hw} ${n.y}Z`, on ? 'accent-soft' : 'paper', on ? 'accent' : 'line', on ? 2.2 : 1.5);
        s += S.t(n.x, n.y + (Array.isArray(n.yazi) ? -3 : 5), n.yazi, { a: 'middle', c: 'k', lh: 16 }) + '</g>';
      } else {
        s += `<g opacity="${op}">` + S.kutu(n.x, n.y, n.w, n.h, { dolgu: on ? col + '-soft' : 'paper', renk: on ? col : 'line', w: on ? 2 : 1.4, r: 10, yazi: n.yazi, yc: 'k', lh: 17 }) + '</g>';
      }
    });
    return s;
  }
  VIZ.kl05a_preop = (el) => SEKIL.adim(el, {
    baslik: 'Vía de decisión preoperatoria en el paciente asmático', vb: [640, 362], vbDar: [380, 484], oto: false, hareket: true,
    adimlar: [
      { ad: 'Cirugía urgente', metin: 'El paciente que llega a cirugía urgente con broncoespasmo activo se trata de forma intensiva: O₂ adicional, β₂-agonistas en aerosol y glucocorticoide IV pueden mejorar de forma notable la función pulmonar en pocas horas. La gasometría arterial muestra la gravedad y la respuesta; incluso una hipercapnia leve es signo de atrapamiento aéreo grave. [[K7 s. 991]]', ciz: (S, t) => preopCiz(S, 0, t) },
      { ad: 'Control', metin: 'Antes de una cirugía programada, la disnea, las sibilancias y la tos deben estar ausentes o ser mínimas, y debe comprobarse por auscultación que la exacerbación reciente se ha resuelto. Si no es así, se optimiza la pauta broncodilatadora; la radiografía (hiperinsuflación) y las PFR espiratorias se comparan con mediciones previas. [[K7 s. 990]]', ciz: (S, t) => preopCiz(S, 1, t) },
      { ad: 'Esteroide', metin: 'A quien recibe más de 5 mg al día de prednisona (o equivalente) se le administra glucocorticoide adicional según la gravedad de la enfermedad y el estrés quirúrgico; la dosis adicional se reduce a la dosis basal en 1–2 días. [[K7 s. 991]]', ciz: (S, t) => preopCiz(S, 2, t) },
      { ad: 'Día de la cirugía', metin: 'Se mantiene el tratamiento broncodilatador hasta la cirugía. El anticolinérgico IM sistemático no previene el broncoespasmo reflejo; un bloqueante H₂ puede aumentar la broncoconstricción por el efecto H₁ no compensado durante la liberación de histamina. [[K7 s. 991]]', ciz: (S, t) => preopCiz(S, 3, t) }
    ]
  });

  /* ---------- 5) İntraoperatif bronkospazm: basınç, akım ve CO2 izleri ---------- */
  // Boyutsuz çizim katsayıları. Yatay eksende bir soluk ve sonraki inspirasyon başlangıcı.
  const KP = {
    agir: { ad: 'Broncoespasmo grave', daralma: 0.82, sure: 1 },
    uzun: { ad: 'Grave · espiración larga', daralma: 0.82, sure: 1.85 },
    hafif: { ad: 'Obstrucción leve', daralma: 0.4, sure: 1 },
    ted: { ad: 'Postratamiento', daralma: 0.18, sure: 1 },
    n: { ad: 'Normal', daralma: 0, sure: 1 }
  };
  const inspAkim = 0.8, inspSure = 0.49, tidalHacim = inspAkim * inspSure;
  const zamanSabiti = d => 0.17 + 0.63 * d;
  function dalga(u, d, te) {
    const bas = 0.62, son = bas + te;
    const zirve = 0.57 + 0.46 * d;
    const gaz = x => {
      const a = Math.max(0, x - 0.055);
      return (1 - Math.exp(-a / (0.038 + d * d * 0.84))) * (0.83 + 0.055 * a);
    };
    if (u < bas || u >= son) {
      const v = u >= son ? u - son : u;
      return [v < inspSure ? zirve - 0.28 + v * 0.28 / inspSure : 0.42,
        v < inspSure ? inspAkim : 0, gaz(te) * Math.max(0, 1 - v / 0.055)];
    }
    const x = u - bas, tau = zamanSabiti(d);
    // Ekspirasyon sonunda tidal hacmin exp(−te/τ) kadarı içeride kalır.
    return [0.04 + 0.38 * Math.exp(-x / 0.025),
      -tidalHacim / tau * Math.exp(-x / tau), gaz(x)];
  }
  function kapnoCiz(S, t, p) {
    const { daralma: d, sure: te } = KP[p.a];
    const dar = S.dar, son = 0.62 + te, toplam = son + 0.13;
    const an = toplam * (t / 8), nefes = an < 0.62 || an >= son;
    const cx = dar ? 82 : 98, cy = dar ? 82 : 134;
    let s = bronsKesit(S, cx, cy, dar ? 66 : 79, {
      lum: 1 - d * 0.87, kas: d, odem: d, muk: 0
    });
    const lx = dar ? 262 : cx, ly = dar ? 36 : 252;
    s += S.t(lx, ly, 'Luz bronquiolar', orta({ c: 'k m' }));
    s += S.t(lx, ly+24, d > 0.6 ? 'Estenosis marcada' : d ? 'Estenosis parcial' : 'Abierta', orta({ c: 'b', renk: d > 0.6 ? 'crit' : 'clin' }));
    const faz = nefes ? 'Inspiración' : 'Espiración';
    s += S.t(lx, ly+61, faz, orta({ c: 'b k', renk: nefes ? 'basic' : 'clin' }));
    const akim = dalga(an,d,te)[1];
    const yol = [ [lx-66,ly+82], [lx+66,ly+82] ];
    s += S.cizgi(yol, { renk: 'line' });
    if (akim) {
      const mesafe = nefes ? an : -1.5 * (1 - Math.exp(-(an-0.62)/zamanSabiti(d)));
      s += S.akis(yol, 3 + mesafe, { renk: nefes ? 'basic' : 'clin', n: 5, hiz: 1 });
    }
    const x = dar ? 16 : 222, w = S.w - x - 18, y = dar ? 204 : 54;
    const X = u => x + w * u / toplam;
    const stop = X(son), start = X(0.62);
    const Y = (k,v) => y + [90, 167, 342][k] - [82, 32, 97][k] * v;
    const cols = ['accent','basic','clin'];
    s += S.t((x+start)/2, y-16, 'Insp.', orta({ renk:'basic' }));
    s += S.t((start+stop)/2, y-16, 'Espiración', orta({ renk:'clin', c:'b k' }));
    s += P(S, `M${start} ${y}H${stop}v342H${start}Z`, 'clin-soft', 'none', 0, 0.42);
    for (const a of [start,stop]) s += S.cizgi([ [a,y], [a,y+342] ], { renk:'muted', kesik:true, w:1 });
    const zaman = Array.from({ length: 241 }, (_,i) => toplam*i/240);
    for (const a of [inspSure,0.62,son]) zaman.push(a-0.0001,a);
    zaman.sort((a,b) => a-b);
    const iz = z => zaman.map(u => dalga(u,z,te));
    const aktif = iz(d), normal = iz(0);
    const nokta = dalga(an,d,te);
    ['Presión','Flujo','CO₂'].forEach((ad,k) => {
      const taban = Y(k,0);
      s += S.cizgi([ [x,taban], [x+w,taban] ], { renk:'muted', w:1 });
      const pts = veri => veri.map((v,i) => [X(zaman[i]), Y(k,v[k])]);
      const egri = pts(aktif);
      if (k === 2) s += P(S, S.d(egri)+`V${taban}H${x}Z`, 'clin', 'none', 0, 0.12);
      if (d) s += S.cizgi(pts(normal), { renk:'muted', kesik:true, w:1.7 });
      s += S.cizgi(egri, { renk:cols[k], w:3 });
      s += S.t(k ? x : stop-10, y+[24,119,241][k], ad, { a:k ? 'start' : 'end', c:'b k', renk:cols[k] });
    });
    for (const [v,ad] of [ [0.57+0.46*d,'Pico'], [0.42,'Meseta'] ]) {
      const h = Y(0,v);
      s += S.cizgi([ [X(inspSure),h], [start+12,h] ], { renk:'accent', kesik:true, w:1.4 });
      s += S.t(start+18,h+(ad==='Pico' ? -1 : 9),ad,kucuk());
    }
    if (p.a === 'agir') {
      s += S.daire(stop,Y(1,dalga(son-0.001,d,te)[1]),5,{renk:'crit',dolgu:'paper',w:2.4});
      s += S.t(stop-4,y+220,'Aún hay flujo',{a:'end',c:'b k',renk:'crit'});
    }
    const cursor = X(an);
    s += S.cizgi([ [cursor,y], [cursor,y+342] ], {renk:'ink',w:1.1,soluk:true});
    nokta.forEach((v,k) => { s += S.daire(cursor,Y(k,v),5,{dolgu:cols[k],renk:'paper'}); });
    if (d) {
      s += S.cizgi([ [x,y+366], [x+30,y+366] ],{renk:'muted',kesik:true});
      s += S.t(x+38,y+371,'Normal',kucuk({renk:'muted'}));
    }
    return s + S.t(x+w,y+371,'Tiempo →',{a:'end',c:'k m'});
  }
  VIZ.kl05a_kapno = (el) => SEKIL.sahne(el, {
    baslik: 'Luz bronquiolar y tres trazados del monitor en un mismo ciclo respiratorio',
    vb: [640,442], vbDar: [380,590], hareket: true, sure: 8,
    secenek: { id:'a', ad:'Situación', liste:Object.entries(KP).map(([d,o]) => ({d,ad:o.ad})) },
    ciz: kapnoCiz,
    metin: p => ({
      agir: 'La presión pico puede aumentar sin que varíe la presión meseta. [[K7 s. 993]] El círculo rojo indica que persiste el flujo espiratorio al iniciarse el siguiente ciclo. [[K7 s. 992]]',
      uzun: 'Con el mismo grado de obstrucción, se ha prolongado el tiempo espiratorio. [[K7 s. 992]] Una espiración prolongada y un volumen corriente de 6 mL/kg pueden reducir el atrapamiento aéreo. [[K7 s. 992]]',
      hafif: 'La curva de CO₂ asciende más despacio que la línea discontinua. Cuanto más lento es el ascenso, mayor suele ser la obstrucción. [[K7 s. 992–993]]',
      ted: 'Se muestra una posible mejoría parcial tras aumentar la concentración del agente volátil y administrar un broncodilatador en aerosol. [[K7 s. 993]]',
      n: 'El ciclo normal sirve de referencia. En la obstrucción se retrasa el ascenso del capnograma. [[K7 s. 992–993]]'
    })[p.a]
  });
})();
