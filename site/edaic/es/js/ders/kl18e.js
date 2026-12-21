(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak yardımcılar ---------- */
  const f = (n) => Math.round(n * 10) / 10;
  const P = (S, d, fill, stroke, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(fill)};stroke:${S.renk(stroke)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const rect = (S, x, y, w, h, fill, op = 1) =>
    `<rect x="${f(x)}" y="${f(y)}" width="${f(Math.max(0, w))}" height="${f(Math.max(0, h))}" style="fill:${S.renk(fill)};opacity:${op}"/>`;
  const izgara = (x1, y1, x2, y2) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="sk-izgara"/>`;
  const buyuk = (S, x, y, s, renk, boy = 44) =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" class="sk-t sk-b" style="font-size:${boy}px;fill:${S.renk(renk)}">${s}</text>`;
  /* akış şeması parçaları (karar = eşkenar dörtgen, eylem = yuvarlak köşeli kutu) */
  const elmas = (S, cx, cy, w, h, sat, ak) =>
    P(S, `M${cx} ${cy - h / 2}L${cx + w / 2} ${cy}L${cx} ${cy + h / 2}L${cx - w / 2} ${cy}Z`, ak ? 'accent-soft' : 'paper', ak ? 'accent' : 'line', ak ? 2.4 : 1.4)
    + S.t(cx, cy + 5 - (sat.length - 1) * 8, sat, { a: 'middle', c: ak ? 'b k' : 'k', lh: 16 });
  const eylem = (S, cx, cy, w, h, sat, ak, rk = 'clin') =>
    S.kutu(cx - w / 2, cy - h / 2, w, h, { renk: ak ? rk : 'line', dolgu: ak ? rk + '-soft' : 'paper', yazi: sat, yc: ak ? 'b k' : 'k', lh: 16, r: 12, w: ak ? 2.2 : 1.4 });
  const kenar = (S, pts, ak) => S.ok(pts, { renk: ak ? 'accent' : 'muted', w: ak ? 2.6 : 1.4 });
  const dal = (S, x, y, s, ak, a) => S.t(x, y, s, { c: 'k b', renk: ak ? 'accent' : 'muted', a });
  const yanDal = (S, y, h, s, ak) => dal(S, 298 - 58 + 2, y - h / 2 - 6, s, ak);

  /* ---------- 1) Fetal kalp hızı trasesi (Şekil 41–4) ---------- */
  const KASILMA = [1.8, 5.2, 8.6];
  const kas = (m) => KASILMA.reduce((s, c) => s + Math.exp(-(((m - c) / 0.38) ** 2)), 0);
  const gurultu = (m) => (Math.sin(m * 37) + 0.5 * Math.sin(m * 83 + 1.3) + 0.35 * Math.sin(m * 151 + 2.1)) / 1.85;
  const vDusus = (m, m0, d, dur) => {
    if (m < m0 || m > m0 + dur) return 0;
    const s = (m - m0) / dur;
    return d * Math.min(1, s / 0.12, (1 - s) / 0.15);
  };
  function fkhDeger(tip, m, p) {
    const b = p.baz, v = tip === 'sinus' ? 0 : (p.var / 2) * gurultu(m);
    if (tip === 'normal') return b + v + [1.0, 4.0, 7.2].reduce((s, a) => s + 22 * Math.exp(-(((m - a) / 0.18) ** 2)), 0);
    if (tip === 'erken') return b + v - 25 * kas(m);
    if (tip === 'gec') return b + v - 18 * kas(m - 0.6);
    if (tip === 'degisken') return b + v - vDusus(m, 2.0, 50, 0.45) - vDusus(m, 5.0, Math.max(30, b - 55), 1.15) - vDusus(m, 8.4, 35, 0.4);
    return b + 10 * Math.sin(2 * Math.PI * 3 * m);
  }
  const FKH_NEDEN = {
    normal: 'Movimiento fetal → catecolaminas ↑',
    erken: 'Compresión de la cabeza → respuesta vagal',
    gec: 'Insuficiencia placentaria → PO₂ ↓',
    degisken: 'Compresión del cordón umbilical',
    sinus: 'Hipoxia · fármacos · anemia Rh'
  };

  VIZ.kl18e_fkh = (el) => SEKIL.sahne(el, {
    baslik: 'Cardiotocografía: registro simultáneo de la FCF y la contracción uterina',
    vb: [640, 336],
    vbDar: [360, 412],
    hareket: true,
    sure: 10,
    dongu: false,
    secenek: {
      id: 'tip',
      ad: 'Patrón',
      liste: [
        { d: 'normal', ad: 'Aceleración' },
        { d: 'erken', ad: 'Precoz (tipo I)' },
        { d: 'gec', ad: 'Tardía (tipo II)' },
        { d: 'degisken', ad: 'Variable (tipo III)' },
        { d: 'sinus', ad: 'Sinusoidal' }
      ]
    },
    param: [
      { id: 'baz', ad: 'FCF basal', min: 100, max: 180, adim: 5, deger: 140, birim: 'lpm' },
      { id: 'var', ad: 'Variabilidad basal (pico a pico)', min: 0, max: 30, adim: 1, deger: 12, birim: 'lpm' }
    ],
    ciz: (S, t, p) => {
      const d = S.dar, L = d ? 50 : 64, R = d ? 352 : 628, W = R - L;
      const fy0 = d ? 34 : 30, fy1 = d ? 240 : 196, ty0 = d ? 266 : 220, ty1 = d ? 360 : 298;
      const X = (m) => L + (m / 10) * W;
      const Y = (b) => fy1 - ((S.clamp(b, 50, 190) - 50) / 140) * (fy1 - fy0);
      const T = (c) => ty1 - 4 - S.clamp(c, 0, 1.05) * (ty1 - ty0 - 14);
      const mp = Math.min(10, Math.max(0.02, t));
      let s = S.kutu(L, fy0, W, fy1 - fy0, { dolgu: 'paper', renk: 'line', r: 4, w: 1 })
        + S.kutu(L, ty0, W, ty1 - ty0, { dolgu: 'paper', renk: 'line', r: 4, w: 1 })
        + rect(S, L, Y(160), W, Y(110) - Y(160), 'ok-soft', 0.6);
      for (let m = 0; m <= 10; m++) {
        s += izgara(X(m), fy0, X(m), fy1) + izgara(X(m), ty0, X(m), ty1);
        if (!d || m % 2 === 0) s += S.t(X(m), ty1 + 18, String(m), { a: 'middle', c: 'k m' });
      }
      [60, 100, 140, 180].forEach((b) => { s += izgara(L, Y(b), R, Y(b)) + S.t(L - 6, Y(b) + 5, String(b), { a: 'end', c: 'k m' }); });
      s += S.t(R - 4, Y(110) + 16, '110–160', { a: 'end', c: 'k b', renk: 'ok' });
      s += S.t(d ? 14 : 18, (fy0 + fy1) / 2, 'FCF (lpm)', { a: 'middle', c: 'k', r: -90 });
      s += S.t(d ? 14 : 18, (ty0 + ty1) / 2, 'Contracción', { a: 'middle', c: 'k', r: -90 });
      s += S.t(L - 6, ty1 + 18, 'min', { a: 'end', c: 'k m' });
      s += S.t(L + 8, fy0 + 18, FKH_NEDEN[p.tip], { c: 'k b', renk: 'clin' });
      /* işaretler */
      if (p.tip === 'erken') KASILMA.forEach((c, i) => {
        if (mp > c) s += S.cizgi([ [X(c), fy0 + 26], [X(c), ty1] ], { renk: 'accent', w: 1.4, kesik: true }) + (i === 0 ? S.t(X(c) + 6, Y(p.baz - 30) + 18, 'imagen especular', { c: 'k b', renk: 'accent' }) : '');
      });
      if (p.tip === 'gec') KASILMA.forEach((c, i) => {
        if (mp > c + 0.6) {
          s += S.cizgi([ [X(c), fy0 + 26], [X(c), ty1] ], { renk: 'muted', w: 1.2, kesik: true })
            + S.cizgi([ [X(c + 0.6), fy0 + 26], [X(c + 0.6), ty1] ], { renk: 'crit', w: 1.4, kesik: true })
            + S.ok([ [X(c), ty0 + 10], [X(c + 0.6), ty0 + 10] ], { renk: 'crit', w: 1.6, cift: true });
          if (i === 0) s += S.t(X(c + 0.6) + 6, ty0 + 15, 'gecikme', { c: 'k b', renk: 'crit' });
        }
      });
      if (p.tip === 'degisken') {
        s += S.cizgi([ [L, Y(60)], [R, Y(60)] ], { renk: 'crit', w: 1.4, kesik: true }) + S.t(R - 4, Y(60) - 6, '60', { a: 'end', c: 'k b', renk: 'crit' });
        if (mp > 6.15) s += S.ok([ [X(5.0), Y(60) + 14], [X(6.15), Y(60) + 14] ], { renk: 'crit', w: 1.6, cift: true }) + S.t(X(5.58), Y(60) + 32, '&gt;60 s', { a: 'middle', c: 'k b', renk: 'crit' });
      }
      if (p.tip === 'normal' && mp > 1.3) s += S.t(X(1.0), Y(p.baz) + 26, '≥15 lpm · &gt;15 s', { a: 'middle', c: 'k b', renk: 'ok' });
      if (p.tip === 'sinus' && mp > 3) s += S.t(X(3.4), Y(p.baz + 10) - 12, 'onda sinusal regular, sin variabilidad', { c: 'k b', renk: 'crit' });
      /* izler */
      const fp = [], tp = [];
      for (let m = 0; m <= mp + 1e-6; m += 0.02) { fp.push([X(m), Y(fkhDeger(p.tip, m, p))]); tp.push([X(m), T(kas(m) * 0.92)]); }
      if (fp.length > 1) s += S.cizgi(tp, { renk: 'basic', w: 2 }) + S.cizgi(fp, { renk: 'clin', w: 1.6 });
      const son = fp[fp.length - 1];
      if (son && mp < 10) s += S.daire(son[0], son[1], 4, { dolgu: 'clin', renk: 'paper', w: 1.5 }) + S.daire(tp[tp.length - 1][0], tp[tp.length - 1][1], 4, { dolgu: 'basic', renk: 'paper', w: 1.5 });
      return s;
    },
    metin: (p) => {
      const vc = p.var <= 5 ? 'mínima (&lt;5 lpm)' : p.var <= 25 ? 'moderada (6–25 lpm)' : 'marcada (&gt;25 lpm)';
      const bc = p.baz > 160 ? ' Frecuencia basal por encima de 160: se piensa en prematuridad, hipoxia leve, corioamnionitis, fiebre materna, anticolinérgicos/β-agonistas o, raramente, hipertiroidismo [[K7 s. 1651]].'
        : p.baz < 110 ? ' Frecuencia basal por debajo de 110: se piensa en embarazo postérmino, bloqueo cardiaco fetal o asfixia fetal [[K7 s. 1651]].' : '';
      const vt = p.tip === 'sinus' ? '' : ` Variabilidad seleccionada ${vc} [[K7 s. 1651]].`;
      const tx = {
        normal: '<b>Aceleración</b>: aumento de ≥15 lpm que dura &gt;15 s; la aceleración con el movimiento fetal indica una oxigenación normal y es tranquilizadora [[K7 s. 1652]]. El trazado normal es de categoría I [[K7 s. 1651]].',
        erken: '<b>Precoz (tipo I)</b>: el descenso de 10–40 lpm es la imagen especular regular de la contracción; aparece en el descenso de la cabeza y por lo general no se asocia a sufrimiento fetal [[K7 s. 1652]].',
        gec: p.var === 0
          ? '<b>Tardía (tipo II)</b>: el descenso comienza en el pico de la contracción o después. La pérdida completa de la variabilidad indica una descompensación grave y exige un parto inmediato [[K7 s. 1652–1653]].'
          : p.var <= 5
            ? '<b>Tardía (tipo II)</b>: con variabilidad disminuida indica asfixia prolongada; se considera medir el pH del cuero cabelludo fetal, y un pH &lt;7,20 exige un parto rápido [[K7 s. 1653, 1655]].'
            : '<b>Tardía (tipo II)</b>: el descenso comienza en el pico de la contracción o después y puede ser de tan solo 5 lpm. Con variabilidad normal aparece tras una hipotensión o hipoxemia agudas y por lo general se corrige con el tratamiento (DUI, O₂, líquidos/efedrina, reducir la oxitocina) [[K7 s. 1652–1653, 1655]].',
        degisken: '<b>Variable (tipo III)</b>: es el tipo más frecuente, comienza de forma brusca y su profundidad suele ser &gt;30 lpm; se debe a la compresión del cordón. Una FCF &lt;60 lpm, una bradicardia &gt;60 s o un patrón recurrente de &gt;30 min se asocian a asfixia [[K7 s. 1654–1655]].',
        sinus: '<b>Patrón sinusoidal</b>: onda sinusal regular; se asocia a depresión fetal (hipoxia, fármacos, anemia por isoinmunización Rh) y es un trazado de categoría III [[K7 s. 1651–1652]].'
      };
      return tx[p.tip] + vt + bc;
    }
  });

  /* ---------- 2) Apgar halkası ve 1. dakika gruplaması (Tablo 41–7) ---------- */
  const APGAR = [
    { id: 'hr', ad: 'KH' }, { id: 'sol', ad: 'Respiración' }, { id: 'ton', ad: 'Tono' }, { id: 'ref', ad: 'Reflejo' }, { id: 'renk', ad: 'Color' }
  ];
  const yay = (cx, cy, r1, r2, a1, a2) => {
    const q = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    const [x1, y1] = q(r2, a1), [x2, y2] = q(r2, a2), [x3, y3] = q(r1, a2), [x4, y4] = q(r1, a1);
    return `M${f(x1)} ${f(y1)}A${r2} ${r2} 0 0 1 ${f(x2)} ${f(y2)}L${f(x3)} ${f(y3)}A${r1} ${r1} 0 0 0 ${f(x4)} ${f(y4)}Z`;
  };
  const apgarBolge = (top) => top <= 2 ? { r: 'crit', ad: 'Depresión grave (0–2)', is: 'Intubar ya ± compresiones', c: 'lar' }
    : top <= 4 ? { r: 'warn', ad: 'Asfixia moderada (3–4)', is: 'VPP temporal con bolsa y mascarilla', c: 'bvm' }
      : top <= 7 ? { r: 'warn', ad: 'Asfixia leve (5–7)', is: 'Estímulo + O₂ al 100% a la cara', c: 'o2' }
        : { r: 'ok', ad: 'Vigoroso (8–10)', is: ['Estímulo suave + secado;', 'sonda nasal/oral: descartar atresia'], c: 'kat' };
  function balon(S, x, y, t) {
    const sq = Math.max(0, Math.sin((2 * Math.PI * t) / 1.5));
    const rx = 52 * (1 - 0.1 * sq), ry = 24 * (1 - 0.3 * sq), cx = x + 64, cy = y + 46;
    return P(S, `M${x} ${cy + 22}C${x + 4} ${cy + 4} ${x + 6} ${cy} ${cx - rx} ${cy}`, 'none', 'muted', 3)
      + `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:2"/>`
      + rect(S, cx + rx - 2, cy - 7, 26, 14, 'line') + P(S, `M${cx + rx + 24} ${cy - 9}h14v18h-14Z`, 'paper', 'ink', 1.6)
      + P(S, `M${cx + rx + 38} ${cy - 10}L${cx + rx + 66} ${cy - 30}Q${cx + rx + 74} ${cy} ${cx + rx + 66} ${cy + 30}L${cx + rx + 38} ${cy + 10}Z`, 'paper', 'ink', 1.6)
      + P(S, `M${cx + rx + 66} ${cy - 30}Q${cx + rx + 74} ${cy} ${cx + rx + 66} ${cy + 30}`, 'none', 'basic', 5)
      + S.t(cx, cy + ry + 22, 'bolsa · válvula · mascarilla', { a: 'middle', c: 'k m' });
  }
  function oksijen(S, x, y, t) {
    let s = P(S, `M${x} ${y + 80}C${x + 40} ${y + 80} ${x + 50} ${y + 46} ${x + 110} ${y + 46}`, 'none', 'basic', 6)
      + P(S, `M${x + 110} ${y + 40}h22v12h-22Z`, 'basic-soft', 'basic', 1.6);
    for (let k = 0; k < 9; k++) {
      const u = ((t * 0.7 + k / 9) % 1), a = (k % 3 - 1) * 0.28;
      s += S.daire(x + 136 + u * 90, y + 46 + u * 90 * Math.sin(a), 3 + u * 2, { dolgu: 'basic-soft', renk: 'basic', w: 1, soluk: u > 0.85 });
    }
    return s + S.t(x + 160, y + 92, 'flujo de O₂ al 100%', { a: 'middle', c: 'k m' });
  }
  function kateter(S, x, y) {
    return P(S, `M${x + 10} ${y + 40}h30v14h-30Z`, 'clin-soft', 'clin', 1.6)
      + P(S, `M${x + 40} ${y + 47}C${x + 100} ${y + 47} ${x + 130} ${y + 30} ${x + 200} ${y + 30}`, 'none', 'clin', 5)
      + P(S, `M${x + 40} ${y + 47}C${x + 100} ${y + 47} ${x + 130} ${y + 30} ${x + 200} ${y + 30}`, 'none', 'paper', 2)
      + S.daire(x + 186, y + 30, 2.4, { dolgu: 'ink', renk: 'ink', w: 0.5 })
      + S.t(x + 120, y + 80, 'sonda de aspiración blanda', { a: 'middle', c: 'k m' });
  }
  function laringoskop(S, x, y) {
    let s = S.kutu(x + 10, y + 26, 22, 70, { dolgu: 'line', renk: 'ink', r: 6 });
    for (let k = 0; k < 6; k++) s += izgara(x + 12, y + 36 + k * 10, x + 30, y + 36 + k * 10);
    s += P(S, `M${x + 14} ${y + 26}L${x + 28} ${y + 14}L${x + 132} ${y + 14}L${x + 132} ${y + 22}L${x + 32} ${y + 22}Z`, 'paper', 'ink', 1.6)
      + S.daire(x + 126, y + 26, 4, { dolgu: 'warn-soft', renk: 'warn', w: 1.2 })
      + P(S, `M${x + 64} ${y + 94}C${x + 110} ${y + 94} ${x + 150} ${y + 80} ${x + 196} ${y + 46}`, 'none', 'basic', 8)
      + P(S, `M${x + 64} ${y + 94}C${x + 110} ${y + 94} ${x + 150} ${y + 80} ${x + 196} ${y + 46}`, 'none', 'paper', 4)
      + S.t(x + 150, y + 112, 'pala Miller recta · TET', { a: 'middle', c: 'k m' });
    return s;
  }

  VIZ.kl18e_apgar = (el) => SEKIL.sahne(el, {
    baslik: 'Anillo de Apgar: cinco signos, puntuación total y clasificación al minuto 1',
    vb: [640, 300],
    vbDar: [360, 544],
    hareket: true,
    sure: 6,
    param: [
      { id: 'hr', ad: 'Frecuencia cardiaca (0 ausente · 1 &lt;100 · 2 &gt;100)', min: 0, max: 2, adim: 1, deger: 1, ondalik: 0 },
      { id: 'sol', ad: 'Respiración (0 ausente · 1 irregular · 2 llora)', min: 0, max: 2, adim: 1, deger: 1, ondalik: 0 },
      { id: 'ton', ad: 'Tono (0 flácido · 1 flexión · 2 activo)', min: 0, max: 2, adim: 1, deger: 1, ondalik: 0 },
      { id: 'ref', ad: 'Reflejo (0 nulo · 1 mueca · 2 llanto)', min: 0, max: 2, adim: 1, deger: 1, ondalik: 0 },
      { id: 'renk', ad: 'Color (0 azul/pálido · 1 extremidades azules · 2 rosado)', min: 0, max: 2, adim: 1, deger: 1, ondalik: 0 }
    ],
    ciz: (S, t, p) => {
      const d = S.dar;
      const top = APGAR.reduce((a, k) => a + Math.round(p[k.id]), 0), B = apgarBolge(top);
      const cx = d ? 172 : 160, cy = d ? 126 : 150, R = d ? 94 : 108, r1 = d ? 42 : 48, rm = (R + r1) / 2;
      let s = '';
      APGAR.forEach((k, i) => {
        const a1 = -Math.PI / 2 - Math.PI / 5 + (i * 2 * Math.PI) / 5 + 0.04, a2 = a1 + (2 * Math.PI) / 5 - 0.08, am = (a1 + a2) / 2, v = Math.round(p[k.id]);
        s += P(S, yay(cx, cy, r1, rm - 1, a1, a2), v >= 1 ? B.r : 'paper', v >= 1 ? B.r : 'line', 1.4)
          + P(S, yay(cx, cy, rm + 1, R, a1, a2), v >= 2 ? B.r : 'paper', v >= 2 ? B.r : 'line', 1.4)
          + (v >= 1 ? '' : P(S, yay(cx, cy, r1, R, a1, a2), 'none', 'line', 1.4, ';stroke-dasharray:4 4'));
        const lx = cx + (R + 12) * Math.cos(am), ly = cy + (R + 12) * Math.sin(am) + 5;
        s += S.t(lx, ly + (Math.sin(am) > 0.5 ? 10 : 0), k.ad, { a: Math.cos(am) > 0.2 ? 'start' : Math.cos(am) < -0.2 ? 'end' : 'middle', c: 'k b' });
        s += S.t(cx + ((r1 + rm) / 2) * Math.cos(am), cy + ((r1 + rm) / 2) * Math.sin(am) + 5, String(v), { a: 'middle', c: 'b', renk: v ? 'paper' : 'muted' });
      });
      s += buyuk(S, cx, cy + 12, String(top), B.r, d ? 38 : 44) + S.t(cx, cy + 30, '/ 10', { a: 'middle', c: 'k m' });
      /* triyaj ölçeği */
      const sx = d ? 14 : 336, sw = d ? 332 : 288, sy = d ? 286 : 58, cw = sw / 11;
      const zr = (v) => (v <= 2 ? 'crit' : v <= 7 ? 'warn' : 'ok');
      s += S.t(sx, sy - 22, 'Apgar total (min 1)', { c: 'k b' });
      for (let v = 0; v <= 10; v++) {
        s += S.kutu(sx + v * cw + 1, sy, cw - 2, 30, { dolgu: v === top ? zr(v) : zr(v) + '-soft', renk: zr(v), r: 4, w: 1 })
          + S.t(sx + v * cw + cw / 2, sy + 20, String(v), { a: 'middle', c: 'k b', renk: v === top ? 'paper' : 'ink' });
      }
      const px = sx + top * cw + cw / 2;
      s += P(S, `M${px - 7} ${sy - 12}L${px + 7} ${sy - 12}L${px} ${sy - 3}Z`, 'ink', 'ink', 1);
      [[0, 2, 'Grave'], [3, 4, 'Moderada'], [5, 7, 'Leve'], [8, 10, 'Vigoroso']].forEach((z) => {
        s += S.t(sx + ((z[0] + z[1] + 1) / 2) * cw, sy + 50, z[2], { a: 'middle', c: 'k', renk: z[0] <= top && top <= z[1] ? 'ink' : 'muted' });
      });
      /* müdahale paneli */
      const bx = sx, by = d ? 354 : 128, bw = sw, bh = d ? 180 : 162;
      s += S.kutu(bx, by, bw, bh, { dolgu: B.r + '-soft', renk: B.r, r: 12, w: 1.6 })
        + S.t(bx + 14, by + 24, B.ad, { c: 'b', renk: B.r === 'warn' ? 'ink' : B.r })
        + S.t(bx + 14, by + 44, B.is, { c: 'k', lh: 17 });
      const gx = bx + (d ? 50 : 26), gy = by + (d ? 66 : 56);
      if (B.c === 'bvm') s += balon(S, gx, gy, t);
      else if (B.c === 'o2') s += oksijen(S, gx, gy - 6, t);
      else if (B.c === 'kat') s += kateter(S, gx, gy);
      else s += laringoskop(S, gx, gy - 8);
      return s;
    },
    metin: (p) => {
      const top = APGAR.reduce((a, k) => a + Math.round(p[k.id]), 0);
      return `Apgar total <strong>${top}/10</strong>. La clasificación según la puntuación del minuto 1 facilita la reanimación: 5–7 estímulo y O₂ al 100% sobre la cara, 3–4 VPP con bolsa y mascarilla, 0–2 intubación inmediata ± compresiones torácicas [[K7 s. 1660]]; 8–10 solo requiere estímulo suave y descartar atresias [[K7 s. 1658]]. La puntuación del minuto 1 se relaciona con la supervivencia, y la del minuto 5 solo de forma limitada con el resultado neurológico [[K7 s. 1657]].`;
    }
  });

  /* ---------- 3) Neonatal resüsitasyon algoritması (Şekil 41–5) ---------- */
  const NX = 110, NW = 210, SX = 298, SW = 116;
  const NRP_AKTIF = [
    ['d1', 'a1', 'd2'], ['d2', 'a2', 'd3'], ['d3', 'a3'], ['d3', 'a3', 'd4'], ['d4', 'a4']
  ];
  function nrpAkis(S, ak) {
    const A = (k) => ak.includes(k);
    let s = '';
    s += kenar(S, [ [NX, 63], [NX, 80] ], A('d1') && A('a1')) + dal(S, NX + 6, 76, 'No', A('d1') && A('a1'));
    s += kenar(S, [ [NX + NW / 2, 34], [SX - SW / 2, 34] ], false) + yanDal(S, 34, 40, 'Sí →', false);
    s += kenar(S, [ [NX, 127], [NX, 148] ], A('a1') && A('d2'));
    s += kenar(S, [ [NX + NW / 2, 178], [SX - SW / 2, 178] ], false) + yanDal(S, 178, 62, 'No →', false);
    s += kenar(S, [ [NX, 207], [NX, 228] ], A('d2') && A('a2')) + dal(S, NX + 6, 222, 'Sí', A('d2') && A('a2'));
    s += kenar(S, [ [NX, 275], [NX, 296] ], A('a2') && A('d3'));
    s += kenar(S, [ [NX + NW / 2, 326], [SX - SW / 2, 326] ], false) + yanDal(S, 326, 46, 'No →', false);
    s += kenar(S, [ [NX, 355], [NX, 376] ], A('d3') && A('a3')) + dal(S, NX + 6, 370, 'Sí', A('d3') && A('a3'));
    s += kenar(S, [ [NX, 423], [NX, 444] ], A('a3') && A('d4'));
    s += kenar(S, [ [NX + NW / 2, 474], [SX - SW / 2, 474] ], false) + yanDal(S, 474, 62, 'No →', false);
    s += kenar(S, [ [NX, 503], [NX, 524] ], A('d4') && A('a4')) + dal(S, NX + 6, 518, 'Sí', A('d4') && A('a4'));
    s += elmas(S, NX, 34, NW, 58, ['¿A término? ¿Buen tono?', '¿Respira/llora?'], A('d1'))
      + eylem(S, SX, 34, SW, 40, ['Cuidados de rutina'], false, 'ok')
      + eylem(S, NX, 104, NW, 46, ['Calentar · secar · estimular', 'posición · aspiración'], A('a1'))
      + elmas(S, NX, 178, NW, 58, ['¿Apnea, boqueo', 'o FC &lt;100?'], A('d2'))
      + eylem(S, SX, 178, SW, 62, ['Vigilar SpO₂;', 'si precisa', 'O₂ / CPAP'], false, 'ok')
      + eylem(S, NX, 252, NW, 46, ['VPP 30–60/min', '+ control de SpO₂'], A('a2'))
      + elmas(S, NX, 326, NW, 58, ['A los 30 s', '¿FC &lt;60?'], A('d3'))
      + eylem(S, SX, 326, SW, 46, ['Continuar VPP;', 'TET si precisa'], false, 'ok')
      + eylem(S, NX, 400, NW, 46, ['Intubación +', 'compresiones 3:1'], A('a3'), 'crit')
      + elmas(S, NX, 474, NW, 58, ['¿FC aún', '&lt;60?'], A('d4'))
      + eylem(S, SX, 474, SW, 62, ['FC &gt;80:', 'suspender las', 'compresiones'], false, 'ok')
      + eylem(S, NX, 548, NW, 46, ['Adrenalina IV (CVU);', '¿volumen, neumotórax?'], A('a4'), 'crit');
    return s;
  }
  /* KAH merdiveni: K7 eşikleri */
  function kahMerdiven(S, x, y0, y1, kah, t) {
    const Y = (b) => y1 - (b / 180) * (y1 - y0);
    let s = S.t(x, y0 - 12, 'FC (lpm)', { c: 'k b' });
    [[0, 60, 'crit-soft', ['&lt;60: compresiones']], [60, 80, 'warn-soft', ['60–80, si no aumenta:', 'compresiones']], [80, 100, 'warn-soft', ['&gt;80: parar compresiones', 'seguir VPP']], [100, 120, 'ok-soft', ['&gt;100 + buena respiración:', 'suspender VPP']], [120, 160, 'ok', ['Normal 120–160']]].forEach((b) => {
      s += S.kutu(x, Y(b[1]), 34, Y(b[0]) - Y(b[1]), { dolgu: b[2], renk: 'line', r: 2, w: 1 })
        + S.t(x + 44, (Y(b[0]) + Y(b[1])) / 2 + 5 - (b[3].length - 1) * 7, b[3], { c: 'k', lh: 14 });
    });
    [0, 60, 80, 100, 120, 160].forEach((b) => { s += S.t(x - 4, Y(b) + 4, String(b), { a: 'end', c: 'k m' }); });
    const atim = 1 + 0.25 * Math.max(0, Math.sin((2 * Math.PI * t * kah) / 60));
    const yy = Y(kah);
    s += `<g transform="translate(${f(x + 17)} ${f(yy)}) scale(${f(atim)})">${P(S, 'M0 6C-12 -2 -9 -12 -3 -10C-1 -9 0 -7 0 -6C0 -7 1 -9 3 -10C9 -12 12 -2 0 6Z', 'crit', 'paper', 1.2)}</g>`;
    return s;
  }
  function miniZaman(S, x, y, w) {
    const X = (s) => x + 12 + (s / 90) * (w - 30);
    let s = S.t(x + 6, y + 18, 'Transición normal', { c: 'b k' }) + S.cizgi([ [X(0), y + 66], [X(90), y + 66] ], { renk: 'ink', w: 2 });
    [0, 30, 60, 90].forEach((v) => { s += S.cizgi([ [X(v), y + 60], [X(v), y + 72] ], { renk: 'ink', w: 1.5 }) + S.t(X(v), y + 90, v + ' s', { a: 'middle', c: 'k m' }); });
    s += S.rozet(X(30), y + 40, 'empieza a respirar', { dolgu: 'ok-soft', renk: 'ok' }) + S.rozet(X(78), y + 112, 'regular', { dolgu: 'ok-soft', renk: 'ok' })
      + S.cizgi([ [X(90), y + 72], [X(90), y + 100] ], { renk: 'ok', w: 1.4, kesik: true })
      + S.t(x + 6, y + 146, ['FR 30–60/min', 'FC 120–160/min'], { c: 'k', lh: 17 });
    return s;
  }
  function miniPbv(S, x, y, w, h, t) {
    const x0 = x + 34, x1 = x + w - 8, y1 = y + h - 34, y0 = y + 30;
    const Y = (cm) => y1 - (cm / 45) * (y1 - y0), X = (s) => x0 + (s / 6) * (x1 - x0);
    const bas = (s) => { const k = Math.floor(s / 1.2), u = (s % 1.2) / 1.2, tepe = k === 0 ? 40 : 28; return u < 0.35 ? tepe * Math.sin((u / 0.35) * Math.PI / 2) : u < 0.5 ? tepe * (1 - (u - 0.35) / 0.15) : 0; };
    let s = S.t(x + 6, y + 16, 'Presión en vía aérea (cm H₂O)', { c: 'b k' });
    [0, 30, 40].forEach((v) => { s += izgara(x0, Y(v), x1, Y(v)) + S.t(x0 - 5, Y(v) + 4, String(v), { a: 'end', c: 'k m' }); });
    s += S.cizgi([ [x0, Y(40)], [x1, Y(40)] ], { renk: 'warn', w: 1.2, kesik: true }) + S.cizgi([ [x0, Y(30)], [x1, Y(30)] ], { renk: 'ok', w: 1.2, kesik: true });
    const pts = []; for (let s2 = 0; s2 <= 6; s2 += 0.03) pts.push([X(s2), Y(bas(s2))]);
    s += S.cizgi(pts, { renk: 'clin', w: 2 });
    const cur = (t % 6);
    s += S.cizgi([ [X(cur), y0], [X(cur), y1] ], { renk: 'accent', w: 1.2 }) + S.daire(X(cur), Y(bas(cur)), 4, { dolgu: 'accent', renk: 'paper' });
    s += S.t(X(0.1), Y(40) - 6, 'inicio ≤40', { c: 'k b', renk: 'warn' }) + S.t(x1, Y(30) - 6, 'después ≤30', { a: 'end', c: 'k b', renk: 'ok' })
      + S.t(x + 6, y1 + 22, 'Ejemplo a 50/min · O₂ al 100% · sonda gástrica 8F', { c: 'k m' });
    return s;
  }
  function miniEtt(S, x, y, w) {
    let s = S.t(x + 6, y + 16, 'Ø int. del TET (a escala)', { c: 'b k' });
    [['&lt;1 kg', 2.5], ['1–2 kg', 3.0], ['&gt;2 kg', 3.5]].forEach((r, i) => {
      const yy = y + 42 + i * 36, ic = r[1] * 6, dis = ic + 6, x0 = x + 66, x1 = x + w - 62;
      s += S.t(x + 6, yy + 5, r[0], { c: 'k b' })
        + P(S, `M${x0} ${yy - dis / 2}H${x1}L${x1 + 10} ${yy + dis / 2}H${x0}Z`, 'basic-soft', 'basic', 1.4)
        + rect(S, x0, yy - ic / 2, x1 - x0, ic, 'paper', 0.9)
        + [0.25, 0.5, 0.75].map((u) => izgara(x0 + u * (x1 - x0), yy - dis / 2, x0 + u * (x1 - x0), yy - ic / 2)).join('')
        + S.t(x + w - 4, yy + 5, String(r[1]).replace('.', ',') + ' mm', { a: 'end', c: 'k b' });
    });
    s += S.t(x + 6, y + 166, ['Miller 00/0/1 · en el labio 6 + kg (cm)', 'ligera fuga a 20 cm H₂O'], { c: 'k', lh: 17 });
    return s;
  }
  function miniGogus(S, x, y, w, h, t) {
    const sc = Math.min(1, (h - 40) / 140), cx = x + (S.dar ? 110 : w / 2 - 24), cy = y + 18 + 70 * sc;
    const ph = ((t % 2) + 2) % 2, faz = Math.floor(ph / 0.5), u = (ph % 0.5) / 0.5;
    const comp = faz < 3 ? Math.sin(u * Math.PI) : 0, br = faz === 3 ? Math.sin(u * Math.PI) : 0;
    const A = 60 * sc, ust = cy - A + comp * (2 * A) / 3, bx = 96 * sc;
    let s = P(S, `M${cx - bx} ${cy + 6 * sc}C${cx - bx} ${cy - 40 * sc} ${cx - 50 * sc} ${ust} ${cx} ${ust}C${cx + 50 * sc} ${ust} ${cx + bx} ${cy - 40 * sc} ${cx + bx} ${cy + 6 * sc}C${cx + bx} ${cy + 46 * sc} ${cx + 50 * sc} ${cy + A} ${cx} ${cy + A}C${cx - 50 * sc} ${cy + A} ${cx - bx} ${cy + 46 * sc} ${cx - bx} ${cy + 6 * sc}Z`, 'warn-soft', 'warn', 2);
    const lsc = 1 + 0.08 * br;
    [-1, 1].forEach((k) => {
      const lx = cx + k * 50 * sc;
      s += `<ellipse cx="${f(lx)}" cy="${f(cy + 6 * sc)}" rx="${f(30 * sc * lsc)}" ry="${f(40 * sc * lsc)}" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.4"/>`;
    });
    const hy0 = ust + 14 * sc, hy1 = cy + 34 * sc;
    s += `<ellipse cx="${f(cx + 6 * sc)}" cy="${f((hy0 + hy1) / 2)}" rx="${f(24 * sc)}" ry="${f(Math.max(8, (hy1 - hy0) / 2))}" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1.6"/>`
      + S.kutu(cx - 9 * sc, ust + 2, 18 * sc, 10 * sc, { dolgu: 'paper', renk: 'ink', r: 3, w: 1.4 })
      + `<ellipse cx="${f(cx)}" cy="${f(cy + 46 * sc)}" rx="${f(14 * sc)}" ry="${f(10 * sc)}" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:1.4"/>`
      + P(S, `M${cx} ${cy + 56 * sc}v${8 * sc}`, 'none', 'ink', 3);
    if (comp > 0.05) s += S.ok([ [cx, ust - 30], [cx, ust - 4] ], { renk: 'crit', w: 3 });
    const ax = cx + bx + 18;
    s += S.ok([ [ax, cy - A], [ax, cy + A] ], { renk: 'muted', w: 1.2, cift: true }) + S.t(ax + 6, cy + 4, 'AP', { c: 'k b' })
      + S.cizgi([ [ax - 8, cy - A], [ax - 8, cy - A + (2 * A) / 3] ], { renk: 'crit', w: 3 }) + S.t(ax + 6, cy - A + 20, '1/3', { c: 'k b', renk: 'crit' });
    const qx = S.dar ? x + 270 : x + 20, qy = S.dar ? y + 36 : y + h - 22;
    ['1', '2', '3', 'Insuflación'].forEach((e, i) => {
      const on = i === faz, bx2 = S.dar ? qx : qx + i * 52, by2 = S.dar ? qy + i * 26 : qy;
      s += S.kutu(bx2, by2 - 11, 48, 22, { dolgu: on ? (i === 3 ? 'basic' : 'crit') : 'paper', renk: i === 3 ? 'basic' : 'crit', r: 11, w: 1.2 })
        + S.t(bx2 + 24, by2 + 5, e, { a: 'middle', c: 'k b', renk: on ? 'paper' : 'ink' });
    });
    if (S.dar) s += S.t(qx, qy + 118, ['90 compresiones', '+ 30 resp/min'], { c: 'k', lh: 17 });
    else s += S.t(x + w - 4, y + 16, '90 + 30 /min', { a: 'end', c: 'k b' });
    return s;
  }
  function miniEpi(S, x, y, w) {
    const X = (m) => x + 14 + (m / 15) * (w - 28);
    let s = S.t(x + 6, y + 16, 'Adrenalina 1:10 000', { c: 'b k' }) + S.cizgi([ [X(0), y + 70], [X(15), y + 70] ], { renk: 'ink', w: 2 });
    [0, 5, 10, 15].forEach((m) => { s += S.cizgi([ [X(m), y + 66], [X(m), y + 74] ], { renk: 'ink', w: 1.4 }) + S.t(X(m), y + 92, m + ' min', { a: 'middle', c: 'k m' }); });
    [0, 4, 8, 12].forEach((m) => { s += P(S, `M${X(m) - 5} ${y + 64}V${y + 36}h10V${y + 64}Z`, 'crit-soft', 'crit', 1.4) + P(S, `M${X(m)} ${y + 36}v-8`, 'none', 'crit', 1.6); });
    s += S.t(x + 6, y + 122, ['0,01–0,03 mg/kg IV, cada 3–5 min', '(0,1–0,3 mL/kg)', 'sin acceso venoso, por el TET: en 1 mL de suero fisiológico'], { c: 'k', lh: 17 });
    return s;
  }

  VIZ.kl18e_nrp = (el) => SEKIL.adim(el, {
    baslik: 'Algoritmo de reanimación neonatal y umbrales de frecuencia cardiaca',
    vb: [640, 590],
    vbDar: [360, 776],
    hareket: true,
    oto: false,
    ortak: (S, i, t) => {
      const kah = [90, 90, 50, 50, 50][i];
      return `<g transform="translate(0 10)">${nrpAkis(S, NRP_AKTIF[i])}</g>` + (S.dar ? '' : kahMerdiven(S, 412, 40, 330, kah, t));
    },
    adimlar: [
      {
        ad: 'Inicio',
        metin: 'Si no es a término, tiene mal tono o no respira, el bebé se calienta en la cuna radiante, se seca y se estimula; una toalla de 2,5 cm bajo los hombros mantiene la posición de la cabeza. La respiración normalmente comienza en 30 s y se regulariza a los 90 s [[K7 s. 1656–1657, 1660]].',
        ciz: (S) => S.dar ? miniZaman(S, 10, 588, 340) : miniZaman(S, 384, 360, 248)
      },
      {
        ad: 'VPP',
        metin: 'La apnea, la respiración agónica, la cianosis central pese al O₂ al 100% o una FC &lt;100/min son indicación de VPP: 30–60/min, primeras insuflaciones ≤40, después ≤30 cm H₂O; la descompresión gástrica con una sonda de 8F ayuda [[K7 s. 1660]].',
        ciz: (S, t) => S.dar ? miniPbv(S, 10, 588, 340, 176, t) : miniPbv(S, 384, 360, 248, 210, t)
      },
      {
        ad: 'Intubación',
        metin: 'Una ventilación con mascarilla ineficaz o prolongada, la necesidad de fármacos o una FC &lt;60 son motivo de intubación. Pala Miller 00/0/1; TET de 2,5 mm si &lt;1 kg, 3 mm si 1–2 kg, 3,5 mm si &gt;2 kg; profundidad (6 + peso en kg) cm [[K7 s. 1660–1661]].',
        ciz: (S) => S.dar ? miniEtt(S, 10, 588, 340) : miniEtt(S, 384, 360, 248)
      },
      {
        ad: 'Compresiones',
        metin: 'Si tras 30 s de ventilación adecuada la FC es &lt;60 (o 60–80 sin aumentar), compresión del esternón con dos pulgares hasta 1/3 del diámetro anteroposterior; relación 3:1, 90 compresiones + 30 insuflaciones por minuto; se detiene cuando la FC &gt;80 [[K7 s. 1661–1663]].',
        ciz: (S, t) => S.dar ? miniGogus(S, 10, 588, 340, 176, t) : miniGogus(S, 384, 352, 248, 220, t)
      },
      {
        ad: 'Adrenalina',
        metin: 'Si persisten la asistolia o una FC &lt;60 pese a una ventilación y unas compresiones adecuadas, se administra adrenalina 0,01–0,03 mg/kg, repetida cada 3–5 min. Si no hay respuesta rápida, se piensa en hipovolemia, neumotórax y anomalía de la vía aérea [[K7 s. 1659–1660, 1664]].',
        ciz: (S) => S.dar ? miniEpi(S, 10, 588, 340) : miniEpi(S, 384, 360, 248)
      }
    ]
  });

  /* ---------- 4) Umbilikal ven kateteri + ağırlığa göre şırıngalar ---------- */
  const SIRINGA = [1, 3, 5, 10, 20, 50];
  const kapasite = (v) => SIRINGA.find((c) => c >= v) || 50;
  const ond = (v, n = 1) => v.toFixed(n).replace('.', ',');
  function siringa(S, x, y, L, vol, cap, renk, alt) {
    const fl = Math.min(1, vol / cap) * L, h = 20;
    let s = P(S, `M${x - 6} ${y - 4}v${h + 8}`, 'none', 'ink', 3)
      + S.kutu(x, y, L, h, { dolgu: 'paper', renk: 'ink', r: 3, w: 1.4 })
      + rect(S, x + L - fl, y + 2, fl, h - 4, renk + '-soft')
      + (alt != null ? rect(S, x + L - Math.min(1, alt / cap) * L, y + 2, 2, h - 4, renk) : '')
      + rect(S, x + L - fl - 5, y + 1, 5, h - 2, 'ink')
      + P(S, `M${x + L - fl - 5} ${y + h / 2}H${x - 22}`, 'none', 'muted', 3) + P(S, `M${x - 22} ${y - 2}v${h + 4}`, 'none', 'muted', 4)
      + P(S, `M${x + L} ${y + 5}l10 3v4l-10 3Z`, 'line', 'ink', 1.2) + P(S, `M${x + L + 10} ${y + h / 2}h24`, 'none', 'muted', 1.4);
    for (let k = 1; k < 10; k++) s += izgara(x + (L * k) / 10, y, x + (L * k) / 10, y + (k % 5 ? 5 : 9));
    return s;
  }
  function umbilikal(S, ox, oy, t, derin) {
    const ww = 330, sy = oy + 120;
    let s = '';
    /* karın duvarı katmanları (sagittal kesit, sağ = kranial) */
    s += P(S, `M${ox + 6} ${sy}H${ox + 72}C${ox + 74} ${sy + 6} ${ox + 106} ${sy + 6} ${ox + 108} ${sy}H${ox + ww}V${sy + 10}H${ox + 6}Z`, 'warn-soft', 'warn', 1.4)
      + rect(S, ox + 6, sy + 10, ww - 6, 12, 'paper') + P(S, `M${ox + 6} ${sy + 22}H${ox + ww}V${sy + 36}H${ox + 6}Z`, 'crit-soft', 'crit', 1)
      + S.t(ox + ww, sy - 6, 'piel', { a: 'end', c: 'k m' });
    /* karaciğer ve duktus venozus */
    s += P(S, `M${ox + 196} ${sy + 46}C${ox + 240} ${sy + 40} ${ox + 316} ${sy + 42} ${ox + 326} ${sy + 60}C${ox + 330} ${sy + 110} ${ox + 300} ${sy + 150} ${ox + 250} ${sy + 156}C${ox + 220} ${sy + 158} ${ox + 196} ${sy + 120} ${ox + 190} ${sy + 86}Z`, derin ? 'crit-soft' : 'warn-soft', derin ? 'crit' : 'warn', 1.6)
      + S.t(ox + 300, sy + 146, 'hígado', { a: 'end', c: 'k b' });
    /* umbilikal arterler (kaudale, sola) */
    [0, 12].forEach((k) => { s += P(S, `M${ox + 86 + k / 2} ${sy + 36}C${ox + 80} ${sy + 80} ${ox + 50} ${sy + 110} ${ox + 18 + k} ${sy + 150}`, 'none', 'basic', 5) + P(S, `M${ox + 86 + k / 2} ${sy + 36}C${ox + 80} ${sy + 80} ${ox + 50} ${sy + 110} ${ox + 18 + k} ${sy + 150}`, 'none', 'basic-soft', 1.6); });
    s += S.t(ox + 10, sy + 172, 'arterias umbilicales', { c: 'k' });
    /* umbilikal ven (kraniale, karaciğere) */
    const ven = `M${ox + 92} ${sy + 36}C${ox + 110} ${sy + 60} ${ox + 160} ${sy + 66} ${ox + 210} ${sy + 80}C${ox + 250} ${sy + 92} ${ox + 280} ${sy + 100} ${ox + 316} ${sy + 92}`;
    s += P(S, ven, 'none', 'crit', 12) + P(S, ven, 'none', 'crit-soft', 8)
      + S.t(ox + 124, sy + 96, 'vena umbilical', { c: 'k b' }) + S.t(ox + 266, sy + 122, 'conducto venoso', { a: 'middle', c: 'k m' });
    /* kord güdüğü + klemp */
    s += P(S, `M${ox + 74} ${sy}V${oy + 30}Q${ox + 90} ${oy + 22} ${ox + 106} ${oy + 30}V${sy}`, 'basic-soft', 'basic', 1.6)
      + S.kutu(ox + 66, oy + 46, 48, 10, { dolgu: 'line', renk: 'ink', r: 3, w: 1.2 }) + S.t(ox + 122, oy + 56, 'pinza', { c: 'k m' });
    /* kateter */
    const yol = derin
      ? [ [ox + 92, oy - 6], [ox + 92, sy + 36], [ox + 120, sy + 58], [ox + 160, sy + 66], [ox + 214, sy + 82] ]
      : [ [ox + 92, oy - 6], [ox + 92, sy + 44] ];
    s += S.cizgi(yol, { renk: 'clin', w: 3.4 });
    const uc = yol[yol.length - 1];
    s += S.daire(uc[0], uc[1], 4, { dolgu: 'clin', renk: 'paper', w: 1.4 });
    if (derin) {
      const r = 10 + 10 * (((t || 0) * 0.6) % 1);
      s += S.daire(uc[0], uc[1], r, { dolgu: 'none', renk: 'crit', w: 2, soluk: r > 18 })
        + S.t(ox + ww, oy - 12, ['✗ punta en el hígado:', 'hipertónico → daño'], { a: 'end', c: 'b k', renk: 'crit', lh: 17 });
    } else {
      s += S.akis([ [ox + 92, sy + 44], [ox + 92, oy - 4] ], t, { renk: 'crit', n: 5, hiz: 0.5, r: 3 })
        + S.t(ox + ww, oy - 12, ['✓ punta bajo el nivel cutáneo,', 'reflujo libre de sangre'], { a: 'end', c: 'b k', renk: 'ok', lh: 17 });
    }
    /* kord kesiti */
    const kx = ox + 200, ky = oy + 70;
    s += S.daire(kx, ky, 34, { dolgu: 'basic-soft', renk: 'basic', w: 1.6 })
      + S.daire(kx, ky - 12, 12, { dolgu: 'crit-soft', renk: 'crit', w: 1.4 })
      + S.daire(kx - 13, ky + 14, 6, { dolgu: 'paper', renk: 'basic', w: 3.2 }) + S.daire(kx + 13, ky + 14, 6, { dolgu: 'paper', renk: 'basic', w: 3.2 })
      + S.t(kx + 40, ky - 8, ['1 vena', '2 arterias'], { c: 'k', lh: 16 })
      + S.cizgi([ [kx - 34, ky], [ox + 108, oy + 76] ], { renk: 'muted', w: 1, kesik: true });
    return s;
  }
  function dozlar(S, x, y, w, kg) {
    const L = w - 96;
    const epH = 0.3 * kg, epL = 0.1 * kg, hac = 10 * kg, bik = 4 * kg;
    const sat = [
      { ad: 'Adrenalina 1:10 000, 0,1–0,3 mL/kg', v: epH, a: epL, r: 'crit', s: `${ond(epL, 2)}–${ond(epH, 2)} mL` },
      { ad: 'Volumen 10 mL/kg: lactato de Ringer, suero fisiológico, sangre O Rh–', v: hac, r: 'basic', s: `${ond(hac, 0)} mL` },
      { ad: 'Bicarbonato 4,2%: 2 mEq/kg = 4 mL/kg', v: bik, r: 'warn', s: `${ond(bik, 1)} mL · ≥2 min` }
    ];
    let s = '';
    sat.forEach((k, i) => {
      const yy = y + i * 62, cap = kapasite(k.v);
      s += S.t(x, yy + 14, k.ad, { c: 'k b' })
        + siringa(S, x + 26, yy + 24, L, k.v, cap, k.r, k.a)
        + S.t(x + w, yy + 58, `${k.s} (jeringa de ${cap} mL)`, { a: 'end', c: 'k' });
    });
    const yb = y + 196;
    s += S.t(x, yb, [`Naloxona ${ond(0.1 * kg, 2)} mg IV · ${ond(0.2 * kg, 2)} mg IM`, `Gluconato de calcio ${ond(100 * kg, 0)} mg (100 mg/kg)`, `Glucosa al 10% ${ond(4.8 * kg, 1)} mL/h (8 mg/kg/min)`, kg <= 2 ? 'PA normal (1–2 kg): 50/25 mm Hg' : kg > 3 ? 'PA normal (&gt;3 kg): 70/40 mm Hg' : 'PA normal: 1–2 kg 50/25, &gt;3 kg 70/40'], { c: 'k', lh: 18 });
    return s;
  }

  VIZ.kl18e_ilac = (el) => SEKIL.sahne(el, {
    baslik: 'Catéter de vena umbilical y dosis de reanimación según el peso',
    vb: [640, 350],
    vbDar: [360, 650],
    hareket: true,
    sure: 10,
    secenek: { id: 'uc', ad: 'Punta del catéter', liste: [{ d: 'dogru', ad: 'Correcto: bajo la piel' }, { d: 'derin', ad: 'Incorrecto: en el hígado' }] },
    param: [{ id: 'kg', ad: 'Peso del recién nacido', min: 0.5, max: 4, adim: 0.1, deger: 3, birim: 'kg' }],
    ciz: (S, t, p) => {
      if (S.dar) return umbilikal(S, 14, 30, t, p.uc === 'derin') + dozlar(S, 14, 360, 332, p.kg);
      return umbilikal(S, 6, 34, t, p.uc === 'derin') + P(S, 'M350 16V334', 'none', 'line', 1) + dozlar(S, 364, 18, 266, p.kg);
    },
    metin: (p) => (p.uc === 'derin'
      ? 'Si el catéter se avanza hasta el hígado, las soluciones hipertónicas (p. ej., bicarbonato) van directamente al hígado y lo dañan [[K7 s. 1663–1664]].'
      : 'La vena umbilical se canaliza con un catéter de 3,5F o 5F; la punta se deja justo por debajo del nivel de la piel, con reflujo libre de sangre. No se introduce aire ni en la arteria ni en la vena [[K7 s. 1663]].')
      + ` Las jeringas para ${ond(p.kg)} kg se calcularon con las dosis de K7: adrenalina, volumen de 10 mL/kg, bicarbonato (≤1 mEq/kg/min) [[K7 s. 1664]]; glucosa solo si &lt;35 mg/dL [[K7 s. 1665]].`
  });

  /* ---------- 5) Teratojen takvimi + uteroplasental akım ---------- */
  const yapisal = (h) => (h < 2 ? NaN : 6 + (90 / (1 + Math.exp((h - 8.3) * 2.2))) * (1 / (1 + Math.exp(-(h - 2.8) * 4))));
  const fizyolojik = (h) => (h < 2 ? NaN : 40 / (1 + Math.exp(-(h - 9) * 1.5)));
  function takvim(S, x0, y0, w, h, hafta) {
    const L = x0 + 40, R = x0 + w - 6, T = y0 + 42, B = y0 + h - 30;
    const X = (hf) => L + (hf / 24) * (R - L), Y = (v) => B - (v / 100) * (B - T);
    let s = rect(S, X(0), T, X(2) - X(0), B - T, 'basic-soft', 0.8) + rect(S, X(2), T, X(8) - X(2), B - T, 'crit-soft', 0.7);
    s += S.t((X(0) + X(2)) / 2, T - 24, '0–2', { a: 'middle', c: 'k b', renk: 'basic' }) + S.t((X(2) + X(8)) / 2, T - 8, 'organogénesis', { a: 'middle', c: 'k b', renk: 'crit' })
      + S.t((X(8) + X(24)) / 2, T - 8, 'crecimiento de los órganos', { a: 'middle', c: 'k b', renk: 'warn' });
    [0, 2, 8, 12, 16, 20, 24].forEach((v) => { s += izgara(X(v), T, X(v), B) + S.t(X(v), B + 18, String(v), { a: 'middle', c: 'k m' }); });
    s += S.cizgi([ [L, B], [R, B] ], { renk: 'ink', w: 1.4 }) + S.cizgi([ [L, T], [L, B] ], { renk: 'ink', w: 1.4 })
      + S.t(x0 + 14, (T + B) / 2, 'Riesgo (esquema)', { a: 'middle', c: 'k', r: -90 }) + S.t(R, B + 34, 'semana de gestación', { a: 'end', c: 'k m' });
    const e1 = [], e2 = [];
    for (let hf = 2; hf <= 24; hf += 0.1) { e1.push([X(hf), Y(yapisal(hf))]); e2.push([X(hf), Y(fizyolojik(hf))]); }
    s += S.cizgi(e1, { renk: 'crit', w: 3 }) + S.cizgi(e2, { renk: 'warn', w: 3, kesik: true });
    s += S.t(X(9), Y(84), 'anomalía estructural mayor', { c: 'k b', renk: 'crit' }) + S.t(X(23.6), Y(66), ['trastorno fisiológico,', 'retraso del crecimiento'], { a: 'end', c: 'k b', renk: 'warn', lh: 15 })
      + S.t((X(0) + X(2)) / 2, Y(78), ['todo', 'o', 'nada'], { a: 'middle', c: 'k', lh: 15 });
    s += S.cizgi([ [X(hafta), T], [X(hafta), B] ], { renk: 'accent', w: 2 });
    if (hafta >= 2) s += S.daire(X(hafta), Y(yapisal(hafta)), 5, { dolgu: 'crit', renk: 'paper' }) + S.daire(X(hafta), Y(fizyolojik(hafta)), 5, { dolgu: 'warn', renk: 'paper' });
    s += S.rozet(S.clamp(X(hafta), L + 40, R - 40), B - 14, hafta + '.ª sem.', { dolgu: 'accent-soft', renk: 'accent' });
    return s;
  }
  const ETKEN = {
    normal: { hiz: 0.45, n: 7, uw: 12, ao: 22, o2: 0.85, r: 'crit' },
    hipo: { hiz: 0.18, n: 3, uw: 12, ao: 14, o2: 0.38, r: 'crit', et: 'PA ↓ / volumen ↓' },
    hipoks: { hiz: 0.45, n: 7, uw: 12, ao: 22, o2: 0.4, r: 'warn', et: 'PaO₂ ↓ / anemia' },
    sempatik: { hiz: 0.22, n: 4, uw: 5, ao: 22, o2: 0.45, r: 'crit', et: 'vasoconstricción' },
    lap: { hiz: 0.36, n: 6, uw: 10, ao: 22, o2: 0.68, r: 'crit', et: 'presión de CO₂ (limitada)' }
  };
  function akim(S, x0, y0, w, h, t, ek) {
    const E = ETKEN[ek], d = S.dar;
    const ax = x0 + 24, aT = y0 + 26;
    const px = x0 + (d ? 168 : 300), rx = d ? 88 : 130, ry = d ? 56 : 66, pb = y0 + (d ? h - 92 : h - 72);
    const artY = pb + 40, aB = artY + 24, mx = x0 + w - 24, mT = y0 + 34, mB = y0 + (d ? 150 : h - 40);
    let s = '';
    /* aorta */
    s += P(S, `M${ax} ${aT}V${aB}`, 'none', 'crit', E.ao) + P(S, `M${ax} ${aT}V${aB}`, 'none', 'crit-soft', E.ao - 6) + S.t(ax, aT - 8, 'Aorta', { a: 'middle', c: 'k b' });
    /* uterus duvarı */
    s += P(S, `M${px - rx - 24} ${pb + 6}Q${px} ${pb + 26} ${px + rx + 24} ${pb + 6}L${px + rx + 24} ${pb + 26}Q${px} ${pb + 46} ${px - rx - 24} ${pb + 26}Z`, 'warn-soft', 'warn', 1.4);
    /* uterin arter */
    const ua = [ [ax, artY + 14], [px - rx, artY + 14], [px + rx * 0.7, artY + 14] ];
    s += S.cizgi(ua, { renk: 'crit', w: E.uw + 4 }) + S.cizgi(ua, { renk: 'crit-soft', w: Math.max(1.5, E.uw) })
      + S.t(ax + 18, artY + 6, 'arteria uterina', { c: 'k' });
    /* plasenta (kubbe) + villuslar */
    s += P(S, `M${px - rx} ${pb}Q${px - rx} ${pb - ry * 1.3} ${px} ${pb - ry * 1.3}Q${px + rx} ${pb - ry * 1.3} ${px + rx} ${pb}Z`, 'clin-soft', 'clin', 1.8);
    [-0.5, 0, 0.5].forEach((k) => {
      const vx = px + k * rx * 0.9;
      s += P(S, `M${vx} ${pb - ry * 0.95}V${pb - ry * 0.45}M${vx} ${pb - ry * 0.7}l-12 14M${vx} ${pb - ry * 0.7}l12 14M${vx} ${pb - ry * 0.5}l-9 12M${vx} ${pb - ry * 0.5}l9 12`, 'none', 'basic', 2);
    });
    s += S.t(px - rx * 0.7, pb - ry * 1.3 + 6, 'placenta', { a: 'end', c: 'k b' });
    /* spiral arterler + akım */
    [-0.45, 0, 0.45].forEach((k, i) => {
      const sx = px + k * rx;
      s += P(S, `M${sx} ${artY + 12}q6 -6 0 -12q-6 -6 0 -12q6 -6 0 -12`, 'none', 'crit', Math.max(2, E.uw / 3));
      s += S.akis([ [ax, aT + 10], [ax, artY + 14], [sx, artY + 14], [sx, pb - 10], [sx + (i - 1) * 10, pb - ry * 0.4] ], t + i * 0.7, { renk: E.r, n: E.n, hiz: E.hiz, r: 3.4 });
    });
    /* umbilikal kord → fetal O2 göstergesi */
    const kord = [ [px, pb - ry * 1.3], [px + rx * 0.4, y0 + 30], [mx - 40, y0 + 30], [mx - 12, (mT + mB) / 2] ];
    s += S.cizgi(kord, { renk: 'basic', w: 8 }) + S.cizgi(kord, { renk: 'basic-soft', w: 4 }) + S.akis(kord, t, { renk: E.r, n: Math.max(2, Math.round(E.n / 2)), hiz: E.hiz * 0.8, r: 3 });
    s += S.t((px + mx) / 2 + 10, y0 + 22, 'vena umbilical', { a: 'middle', c: 'k' });
    s += S.kutu(mx - 10, mT, 20, mB - mT, { dolgu: 'paper', renk: 'ink', r: 6, w: 1.4 })
      + rect(S, mx - 7, mB - 3 - E.o2 * (mB - mT - 6), 14, E.o2 * (mB - mT - 6), E.o2 > 0.6 ? 'ok' : 'crit', 0.9)
      + S.t(mx + 12, mB + 18, 'O₂ fetal', { a: 'end', c: 'k b' });
    if (E.et) s += S.rozet(ax + 100, aT + 6, E.et, { dolgu: 'crit-soft', renk: 'crit' });
    if (ek === 'lap') [-0.5, 0.5].forEach((k) => { s += S.ok([ [px + k * rx, pb - ry * 1.3 - 30], [px + k * rx * 0.9, pb - ry * 1.05] ], { renk: 'crit', w: 2 }); });
    return s;
  }

  VIZ.kl18e_teratojen = (el) => SEKIL.sahne(el, {
    baslik: 'Calendario de sensibilidad a teratógenos y flujo uteroplacentario de oxígeno',
    vb: [640, 440],
    vbDar: [360, 650],
    hareket: true,
    sure: 20,
    secenek: {
      id: 'etken',
      ad: 'Flujo uteroplacentario',
      liste: [
        { d: 'normal', ad: 'Normal' },
        { d: 'hipo', ad: 'Hipotensión' },
        { d: 'hipoks', ad: 'Hipoxemia/anemia' },
        { d: 'sempatik', ad: 'Simpático ↑' },
        { d: 'lap', ad: 'Laparoscopia' }
      ]
    },
    param: [{ id: 'hafta', ad: 'Semana de exposición', min: 1, max: 24, adim: 1, deger: 6, birim: 'sem' }],
    ciz: (S, t, p) => S.dar
      ? takvim(S, 4, 4, 352, 250, p.hafta) + P(S, 'M10 272H350', 'none', 'line', 1) + akim(S, 10, 300, 340, 340, t, p.etken)
      : takvim(S, 6, 2, 628, 210, p.hafta) + P(S, 'M12 226H628', 'none', 'line', 1) + akim(S, 12, 250, 616, 186, t, p.etken),
    metin: (p) => {
      const h = p.hafta;
      const hf = h <= 2 ? `<b>Semana ${h}</b>: en las primeras 2 semanas el teratógeno o bien es letal o bien no produce ningún efecto.`
        : h <= 8 ? `<b>Semana ${h}</b>: las semanas 3–8 son el periodo de organogénesis, la fase más crítica; la exposición a fármacos puede causar una anomalía del desarrollo mayor.`
          : `<b>Semana ${h}</b>: la organogénesis ha terminado y continúa el crecimiento de los órganos; la exposición suele causar solo anomalías morfológicas menores, pero puede producir un trastorno fisiológico marcado y retraso del crecimiento.`;
      const et = {
        normal: 'Con flujo normal, la sangre materna oxigenada llega a la placenta por las arterias uterinas y espirales.',
        hipo: 'La hipotensión y la hipovolemia maternas reducen el flujo uteroplacentario y predisponen a la asfixia fetal.',
        hipoks: 'La hipoxemia y la anemia grave reducen el contenido de oxígeno de la sangre que llega a la placenta.',
        sempatik: 'El aumento marcado del tono simpático contrae los vasos uterinos y altera el paso de oxígeno.',
        lap: 'La laparoscopia puede realizarse con seguridad: la hiperventilación materna leve–moderada, una presión de insuflación limitada y una duración corta limitan la acidosis fetal.'
      }[p.etken];
      return `${hf} [[K7 s. 1666]] ${et} [[K7 s. 1665–1666]] Las curvas son esquemáticas; no cuantifican el riesgo.`;
    }
  });

  /* ---------- 6) Gebede apandisit: karar akışı (olgu tartışması) ---------- */
  const OX = 110, OW = 210;
  const OLGU_AKTIF = [['d1', 'd2'], ['d2', 'd3', 'acik', 'lap'], ['acik', 'lap', 'd4', 'izl'], ['izl', 'd5', 'tok']];
  function olguAkis(S, ak) {
    const A = (k) => ak.includes(k);
    let s = '';
    s += kenar(S, [ [OX + OW / 2, 32], [SX - SW / 2, 32] ], A('d1')) + yanDal(S, 32, 62, 'Sí →', A('d1'));
    s += kenar(S, [ [OX, 61], [OX, 80] ], A('d1') && A('d2')) + dal(S, OX + 6, 75, 'No', A('d1') && A('d2'));
    s += kenar(S, [ [OX + OW / 2, 110], [SX - SW / 2, 110] ], A('d2') && !A('d3')) + yanDal(S, 110, 62, 'No →', A('d2') && !A('d3'));
    s += kenar(S, [ [OX, 139], [OX, 158] ], A('d2') && A('d3')) + dal(S, OX + 6, 153, 'Sí', A('d2') && A('d3'));
    s += kenar(S, [ [OX - 50, 202], [OX - 50, 236] ], A('acik')) + dal(S, OX - 56, 226, 'Abierta', A('acik'), 'end');
    s += kenar(S, [ [OX + OW / 2, 188], [SX, 188], [SX, 236] ], A('lap')) + dal(S, SX - 4, 180, 'Laparoscópica', A('lap'), 'end');
    s += kenar(S, [ [OX - 50, 282], [OX - 50, 300], [OX, 300], [OX, 314] ], A('acik') && A('d4')) + kenar(S, [ [SX, 282], [SX, 300], [OX, 300] ], A('lap') && A('d4'));
    s += kenar(S, [ [OX, 371], [OX, 390] ], A('d4') && A('izl')) + dal(S, OX + 6, 385, 'Sí', A('d4') && A('izl'));
    s += kenar(S, [ [OX + OW / 2, 342], [SX - SW / 2, 342] ], false) + yanDal(S, 342, 46, 'No →', false);
    s += kenar(S, [ [OX, 436], [OX, 455] ], A('izl') && A('d5'));
    s += kenar(S, [ [OX, 513], [OX, 532] ], A('d5') && A('tok')) + dal(S, OX + 6, 527, 'Sí', A('d5') && A('tok'));
    s += elmas(S, OX, 32, OW, 58, ['¿Cirugía', 'electiva?'], A('d1'))
      + eylem(S, SX, 32, SW, 62, ['Aplazar hasta', '6 sem. tras', 'el parto'], A('d1'), 'ok')
      + elmas(S, OX, 110, OW, 58, ['¿Amenaza urgente', 'para madre/feto?'], A('d2'))
      + eylem(S, SX, 110, SW, 62, ['Semielectiva:', 'momento', 'individualizado'], A('d2') && !A('d3'), 'warn')
      + elmas(S, OX, 188, OW, 58, ['¿Abierta o', 'laparoscópica?'], A('d3'))
      + eylem(S, OX - 50, 259, 116, 46, ['Espinal', '(mín. exposición)'], A('acik'), 'ok')
      + eylem(S, SX, 259, SW, 46, ['Anestesia', 'general'], A('lap'))
      + elmas(S, OX, 342, OW, 58, ['Embarazo', '¿≥24 semanas?'], A('d4'))
      + eylem(S, SX, 342, SW, 46, ['Monitores', 'estándar'], false, 'ok')
      + eylem(S, OX, 413, OW, 46, ['FCF por Doppler +', 'tocodinamómetro'], A('izl'))
      + elmas(S, OX, 484, OW, 58, ['¿Contracciones', 'regulares y organizadas?'], A('d5'))
      + eylem(S, OX, 555, OW, 46, ['Tocólisis: ritodrina,', 'MgSO₄, indometacina'], A('tok'), 'crit');
    return s;
  }
  function gebelikCizgi(S, x, y, w) {
    const X = (h) => x + 8 + (h / 46) * (w - 16);
    let s = S.t(x + 4, y + 16, 'Embarazo y puerperio (semanas)', { c: 'b k' });
    s += rect(S, X(3), y + 34, X(8) - X(3), 22, 'crit-soft') + rect(S, X(20), y + 34, X(24) - X(20), 22, 'clin-soft') + rect(S, X(40), y + 34, X(46) - X(40), 22, 'ok-soft')
      + S.kutu(X(0), y + 34, X(46) - X(0), 22, { dolgu: 'none', renk: 'ink', r: 4, w: 1.2 });
    [0, 8, 24, 40].forEach((h) => { s += S.t(X(h), y + 74, String(h), { a: 'middle', c: 'k m' }); });
    s += S.t(X(46), y + 74, '+6', { a: 'end', c: 'k b', renk: 'ok' })
      + P(S, `M${X(24)} ${y + 28}l-6 -9h12Z`, 'accent', 'accent', 1) + S.t(X(24), y + 106, 'caso: 24 sem', { a: 'middle', c: 'k b', renk: 'accent' })
      + S.t(x + 4, y + 136, ['sem 3–8 organogénesis superada', 'sem 20–24: cambios completos', 'cirugía electiva: parto + 6 sem'], { c: 'k', lh: 17 });
    return s;
  }
  function lud(S, x, y, w, t) {
    const a = 15 * (0.5 - 0.5 * Math.cos((2 * Math.PI * t) / 6)), k = a / 15;
    const cx = x + w / 2, cy = y + 96;
    let g = P(S, `M${cx - 104} ${cy}C${cx - 104} ${cy - 66} ${cx - 50} ${cy - 76} ${cx} ${cy - 76}C${cx + 50} ${cy - 76} ${cx + 104} ${cy - 66} ${cx + 104} ${cy}C${cx + 104} ${cy + 44} ${cx + 60} ${cy + 58} ${cx} ${cy + 58}C${cx - 60} ${cy + 58} ${cx - 104} ${cy + 44} ${cx - 104} ${cy}Z`, 'warn-soft', 'warn', 1.8);
    g += `<ellipse cx="${f(cx)}" cy="${f(cy + 38)}" rx="20" ry="14" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:1.6"/>`;
    g += `<ellipse cx="${f(cx - 30)}" cy="${f(cy + 22)}" rx="${f(13)}" ry="${f(3 + 9 * k)}" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.6"/>`
      + S.daire(cx + 22, cy + 20, 8, { dolgu: 'crit-soft', renk: 'crit', w: 1.6 });
    g += `<ellipse cx="${f(cx - 4 + 22 * k)}" cy="${f(cy - 30 + 4 * k)}" rx="70" ry="42" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.8"/>`;
    let s = `<g transform="rotate(${f(a)} ${f(cx)} ${f(cy + 20)})">${g}</g>`;
    s += S.t(cx - 4 + 22 * k, cy - 26, 'útero', { a: 'middle', c: 'k b' })
      + S.t(x + 4, y + 186, `VCI ${k > 0.6 ? 'permeable' : 'comprimida'} · ${f(a)}° a la izquierda`, { c: 'k b', renk: k > 0.6 ? 'ok' : 'crit' })
      + S.t(x + 4, y + 206, 'azul: VCI · rojo: aorta', { c: 'k m' });
    return s;
  }
  function tokoSerit(S, x, y, w, t, tokoliz) {
    const L = x + 8, R = x + w - 6, m = Math.min(10, t * 1.25);
    const X = (mm) => L + (mm / 10) * (R - L);
    const fy0 = y + 30, fy1 = y + 96, ty0 = y + 112, ty1 = y + 168;
    const kk = (mm) => (tokoliz ? [1.2, 3.6, 6.0, 8.6].reduce((a, c, i) => a + (i < 2 ? 1 : i === 2 ? 0.45 : 0.15) * Math.exp(-(((mm - c) / 0.4) ** 2)), 0) : 0.05);
    let s = S.t(x + 4, y + 16, tokoliz ? 'Tocodinamómetro: contracciones regulares' : 'Antes de la cirugía y en la recuperación', { c: 'b k' })
      + S.kutu(L, fy0, R - L, fy1 - fy0, { dolgu: 'paper', renk: 'line', r: 4, w: 1 }) + S.kutu(L, ty0, R - L, ty1 - ty0, { dolgu: 'paper', renk: 'line', r: 4, w: 1 });
    const f1 = [], f2 = [];
    for (let mm = 0; mm <= m; mm += 0.03) {
      f1.push([X(mm), fy0 + 33 - 6 * gurultu(mm)]);
      f2.push([X(mm), ty1 - 6 - kk(mm) * (ty1 - ty0 - 14)]);
    }
    if (f1.length > 1) s += S.cizgi(f1, { renk: 'clin', w: 1.6 }) + S.cizgi(f2, { renk: 'basic', w: 2 });
    s += S.t(L + 4, fy0 + 14, 'FCF por Doppler', { c: 'k m' }) + S.t(L + 4, ty0 + 14, 'útero', { c: 'k m' });
    if (tokoliz) s += S.ok([ [X(4.9), ty0 - 12], [X(4.9), ty0 + 2] ], { renk: 'crit', w: 2 }) + S.t(X(4.9) + 6, ty0 - 4, 'tocólisis', { c: 'k b', renk: 'crit' });
    return s;
  }

  VIZ.kl18e_apandisit = (el) => SEKIL.adim(el, {
    baslik: 'Apendicitis en la gestante: decisiones sobre momento, técnica, monitorización y tocólisis',
    vb: [640, 606],
    vbDar: [360, 820],
    hareket: true,
    oto: false,
    ortak: (S, i) => `<g transform="translate(0 16)">${olguAkis(S, OLGU_AKTIF[i])}</g>`,
    adimlar: [
      {
        ad: 'Momento',
        metin: 'Las operaciones electivas se aplazan hasta 6 semanas después del parto; de forma rutinaria solo se realizan las intervenciones urgentes ante una amenaza para la madre o el feto. El momento de la cirugía semielectiva por cáncer, valvulopatía o aneurisma se individualiza; se evitan las dosis altas y las infusiones prolongadas de nitroprusiato (cianuro fetal) [[K7 s. 1667]].',
        ciz: (S) => S.dar ? gebelikCizgi(S, 10, 616, 340) : gebelikCizgi(S, 380, 140, 252)
      },
      {
        ad: 'Técnica',
        metin: 'La anestesia regional reduce el riesgo de aspiración y de intubación fallida y la exposición fetal a fármacos; en la apendicectomía abierta basta la espinal. En la laparoscopia es adecuada la anestesia general; un agente volátil puede suprimir el trabajo de parto pretérmino, y el N₂O administrado solo reduce el flujo uterino. En decúbito supino se mantiene el desplazamiento uterino a la izquierda [[K7 s. 1666–1667]].',
        ciz: (S, t) => S.dar ? lud(S, 10, 604, 340, t) : lud(S, 380, 150, 252, t)
      },
      {
        ad: 'Monitorización',
        metin: 'A partir de las 24 semanas, además de los monitores estándar, la FCF y la actividad uterina se vigilan con Doppler y tocodinamómetro inmediatamente antes de la cirugía y en la recuperación [[K7 s. 1667]].',
        ciz: (S, t) => S.dar ? tokoSerit(S, 10, 616, 340, t, false) : tokoSerit(S, 380, 170, 252, t, false)
      },
      {
        ad: 'Tocólisis',
        metin: 'Si se observan contracciones regulares y organizadas, el tratamiento precoz con un β-agonista como la ritodrina suele detener el trabajo de parto prematuro; el sulfato de magnesio y la indometacina oral/rectal también son tocolíticos [[K7 s. 1667]].',
        ciz: (S, t) => S.dar ? tokoSerit(S, 10, 616, 340, t, true) : tokoSerit(S, 380, 170, 252, t, true)
      }
    ]
  });

  VIZ.kl18e_nrp_res = (el) => SEKIL.cizim(el, {
    baslik: 'Intubación endotraqueal y compresiones torácicas en la reanimación neonatal',
    giris: 'Examine la toalla enrollada bajo los hombros, el agarre de la pala Miller recta con presión sobre el hioides y las dos técnicas distintas de compresión torácica. [[K7 s. 1660–1663]]',
    gorunumler: [
      {
        ad: 'Intubación del recién nacido (pala Miller)', resim: '../img/klinik/18e-entubasyon.webp', en: 1024, boy: 687,
        noktalar: [
          { x: 562, y: 318, ad: 'Pala Miller recta', metin: 'En la intubación del recién nacido se usa una pala Miller 00, 0 o 1; la pala recta (Miller 0 o 1) suele dar la mejor visión. [[K7 s. 1660–1661]]' },
          { x: 576, y: 175, ad: 'Mango del laringoscopio (pulgar e índice)', metin: 'El mango del laringoscopio se sujeta con el pulgar y el índice; la cabeza está en posición neutra. [[K7 s. 1661]]' },
          { x: 468, y: 354, ad: 'Dedos que sostienen la mandíbula', metin: 'La mandíbula se sostiene con los dedos restantes de la mano que sujeta el mango. [[K7 s. 1661]]' },
          { x: 532, y: 380, ad: 'Meñique que presiona sobre el hioides', metin: 'Presionar con el meñique sobre el hueso hioides permite visualizar la laringe. [[K7 s. 1661]]' },
          { x: 500, y: 536, ad: 'Rollo bajo hombros (≈2,5 cm)', metin: 'La flexión o extensión excesiva del cuello puede obstruir la vía aérea; una toalla de aproximadamente 1 pulgada (≈2,5 cm) de altura bajo los hombros ayuda a mantener la posición de la cabeza. [[K7 s. 1660]]' },
          { x: 688, y: 274, ad: 'Tubo endotraqueal sin balón', metin: 'El calibre del TET se elige según el peso: 2,5 / 3 / 3,5 mm (<1 / 1–2 / >2 kg); con el tamaño correcto hay una pequeña fuga a una presión de 20 cm H₂O. Profundidad (en el labio) 6 cm + peso (kg); la colocación se confirma con capnografía. [[K7 s. 1660–1661]]' }
        ]
      },
      {
        ad: 'Técnicas de compresión torácica (3:1)', resim: '../img/klinik/18e-kompresyon.webp', en: 1024, boy: 687,
        noktalar: [
          { x: 242, y: 318, ad: 'Dos pulgares (justo por debajo de la línea de los pezones)', metin: 'Suele preferirse la técnica de los dos pulgares (manos rodeando el tórax) porque genera presiones sistólicas máximas y de perfusión coronaria más altas. Los pulgares se colocan justo por debajo de la línea que une los pezones. [[K7 s. 1662]]' },
          { x: 162, y: 344, ad: 'Dedos que rodean el tórax', metin: 'Los dedos restantes rodean el tórax; la frecuencia es de 120/min, la profundidad de aproximadamente 1/3 del diámetro anteroposterior (≈1 cm) y suficiente para sentir el pulso; en relación 3:1 se dan 90 compresiones + 30 insuflaciones por minuto. [[K7 s. 1662–1663]]' },
          { x: 242, y: 265, ad: 'Línea de los pezones', metin: 'Los pulgares se colocan justo por debajo de la línea que une los dos pezones. [[K7 s. 1662]]' },
          { x: 760, y: 318, ad: 'Técnica de dos dedos (1/3 inferior del esternón)', metin: 'En la técnica alternativa, se colocan dos dedos sobre el tercio inferior del esternón, perpendiculares al tórax; se comprime aproximadamente 1 cm, a una frecuencia de 120/min. [[K7 s. 1662–1663]]' },
          { x: 630, y: 325, ad: 'Mano de apoyo dorsal', metin: 'En la técnica de dos dedos, la otra mano sujeta al recién nacido (sostiene la espalda). [[K7 s. 1663]]' }
        ]
      }
    ]
  });

  VIZ.kl18e_lud_res = (el) => SEKIL.cizim(el, {
    baslik: 'Desplazamiento uterino a la izquierda y monitorización fetal en la cirugía no obstétrica de la gestante',
    giris: 'Examine, en una gestante de 24 semanas, la cuña bajo la cadera derecha, el tocodinamómetro sobre el fondo uterino y la sonda Doppler de FCF. [[K7 s. 1666–1667]]',
    gorunumler: [{
      ad: 'Inclinación a la izquierda y monitorización en la mesa quirúrgica', resim: '../img/klinik/18e-gebe-lud.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 312, y: 348, ad: 'Cuña bajo la cadera derecha (DUI)', metin: 'La gestante en decúbito supino se monitoriza con desplazamiento uterino a la izquierda; en la imagen se logra con una cuña colocada bajo la cadera derecha. [[K7 s. 1666]]' },
        { x: 512, y: 164, ad: 'Tocodinamómetro en el fondo uterino', metin: 'A partir de las 24 semanas, la actividad uterina se vigila con tocodinamómetro inmediatamente antes de la cirugía y en la recuperación; ante una actividad regular y organizada se aplica tocólisis precoz. [[K7 s. 1667]]' },
        { x: 512, y: 234, ad: 'Sonda Doppler de FCF', metin: 'A partir de las 24 semanas, la frecuencia cardiaca fetal se vigila con Doppler inmediatamente antes de la cirugía y en la recuperación. [[K7 s. 1667]]' },
        { x: 468, y: 198, ad: 'Fondo uterino a nivel del ombligo (24 semanas)', metin: 'La imagen muestra una gestante de 24 semanas; el umbral de monitorización es de 24 semanas o más (al final del segundo trimestre, después de las semanas 20–24, ya se han producido los principales cambios fisiológicos del embarazo). [[K7 s. 1666–1667]]' },
        { x: 684, y: 184, ad: 'Manguito de PA', metin: 'Además de los monitores estándar (ECG, presión arterial), se vigilan la FCF y la actividad uterina; se previenen la hipotensión y la hipoxia maternas porque dañan al feto. [[K7 s. 1667, 1665]]' }
      ]
    }]
  });
})();
