(() => {
  'use strict';
  const VIZ = window.VIZ;
  /* Ortak küçük çizim yardımcıları (yalnız bu ders) */
  const P = (S, d, fill, stroke, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(fill)};stroke:${S.renk(stroke)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const EL = (S, cx, cy, rx, ry, fill, stroke, w = 1.6, ek = '') =>
    `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(fill)};stroke:${S.renk(stroke)};stroke-width:${w}${ek}"/>`;
  const yz = (v) => String(v).replace('.', ',') + '\x25';
  const cip = (S, x, y, s, dolgu = 'accent-soft', renk = 'accent') =>
    S.rozet(x, y, s, { dolgu, renk, w: s.replace(/<[^>]+>/g, '').length * (S.dar ? 8.9 : 7.7) + 18 });
  // Halka dilimi: a0–a1 tepeden saat yönünde tur kesri.
  const dilim = (cx, cy, r0, r1, a0, a1) => {
    const pt = (r, a) => [cx + r * Math.sin(2 * Math.PI * a), cy - r * Math.cos(2 * Math.PI * a)].map((v) => v.toFixed(1)).join(' ');
    const L = a1 - a0 > 0.5 ? 1 : 0;
    return `M${pt(r1, a0)}A${r1} ${r1} 0 ${L} 1 ${pt(r1, a1)}L${pt(r0, a1)}A${r0} ${r0} 0 ${L} 0 ${pt(r0, a0)}Z`;
  };
  const etiket = (S, x1, y1, x2, y2, s, o = {}) =>
    S.cizgi([ [x1, y1], [x2, y2] ], { renk: o.renk || 'muted', w: 1.2 }) + S.daire(x1, y1, 2.6, { dolgu: o.renk || 'ink', renk: 'paper', w: 1 })
    + S.t(x2 + (o.a === 'end' ? -4 : o.a === 'middle' ? 0 : 4), y2 + (o.dy ?? 5), s, { a: o.a, c: o.c || 'k b', renk: o.yrenk });

  /* 1) Ölüm ve beyin hasarı: Şekil 54–3B görünümü, mekanizma ve standart altı bakım */
  VIZ.kl27b_mortalite = (el) => {
    function trend(S) {
      const l = S.dar ? 56 : 64, r = 18, tp = 30, b = S.dar ? 74 : 56, W = S.w - l - r, H = S.h - tp - b;
      const X = (y) => l + ((y - 1975) / (2003 - 1975)) * W, Y = (v) => tp + H - (v / 60) * H;
      let s = '';
      for (const v of [0, 20, 40, 60]) s += S.cizgi([ [l, Y(v)], [l + W, Y(v)] ], { renk: 'line', w: 1 }) + S.t(l - 8, Y(v) + 5, yz(v), { a: 'end', c: 'k m' });
      for (const y of (S.dar ? [1975, 1985, 1995] : [1975, 1980, 1985, 1990, 1995, 2000])) s += S.t(X(y), Y(0) + 22, String(y), { a: 'middle', c: 'k m' });
      s += S.t(l + W / 2, Y(0) + (S.dar ? 50 : 46), 'Año de la lesión', { a: 'middle', c: 'k b' });
      s += S.t(16, tp + H / 2, 'Proporción muerte/daño cerebral', { a: 'middle', c: 'k b', r: -90 });
      s += S.cizgi([ [X(1985), Y(60)], [X(1985), Y(0)] ], { renk: 'muted', w: 1.4, kesik: true })
        + S.t(X(1985) + 6, Y(56) + 4, S.dar ? ['Datos retrosp.', 'desde 1985'] : ['Datos retrospectivos', 'recogida desde 1985'], { c: 'k m', lh: 15 });
      s += P(S, `M${X(1975)} ${Y(56)} L${X(2000)} ${Y(27)} L${X(2000)} ${Y(0)} L${X(1975)} ${Y(0)} Z`, 'clin-soft', 'none', 0, ';opacity:.55')
        + S.cizgi([ [X(1975), Y(56)], [X(2000), Y(27)] ], { renk: 'clin', w: 3, kesik: true });
      s += S.daire(X(1975), Y(56), 7, { dolgu: 'clin', renk: 'paper', w: 2 }) + S.daire(X(2000), Y(27), 7, { dolgu: 'clin', renk: 'paper', w: 2 });
      s += S.t(X(1975) + 12, Y(56) - 8, '1975 · 56%', { c: 'b', renk: 'clin' }) + S.t(X(2000) - (S.dar ? 4 : 0), Y(27) + (S.dar ? 30 : -14), '2000 · 27%', { a: S.dar ? 'end' : 'middle', c: 'b', renk: 'clin' });
      s += cip(S, l + W - (S.dar ? 74 : 128), Y(S.dar ? 8 : 7), S.dar ? '2.613 / 6.750' : '6.750 reclamaciones · 2.613 desenlaces graves', 'paper', 'line');
      if (!S.dar) s += S.t(X(1993), Y(28), 'años intermedios: solo tendencia', { a: 'middle', c: 'k m' });
      return s;
    }
    function mek(S) {
      const base = S.h - (S.dar ? 78 : 62), sc = (S.h - (S.dar ? 190 : 150)) / 52, bw = S.dar ? 46 : 60;
      let s = S.cizgi([ [16, base], [S.w - 16, base] ], { renk: 'ink', w: 1.5 });
      s += S.daire(24, 24, 7, { dolgu: 'basic', renk: 'basic' }) + S.t(38, 29, 'Respiratorio', { c: 'k b' })
        + S.daire(S.dar ? 170 : 160, 24, 7, { dolgu: 'clin', renk: 'clin' }) + S.t(S.dar ? 184 : 174, 29, 'Cardiovascular', { c: 'k b' });
      const gr = [
        { x: S.w * 0.29, ad: S.dar ? ['Inicio del', 'estudio'] : ['Inicio del estudio'], v: [50, 27], et: ['>50%', '27%'] },
        { x: S.w * 0.73, ad: S.dar ? ['Finales de', 'los años 1980'] : ['Finales de los años 1980'], v: [38, 38], et: ['igual', 'igual'], kesik: true },
      ];
      gr.forEach((g) => {
        g.v.forEach((v, i) => {
          const x = i ? g.x + 5 : g.x - bw - 5, h = v * sc, renk = i ? 'clin' : 'basic';
          s += P(S, `M${x} ${base} V${base - h + 6} Q${x} ${base - h} ${x + 6} ${base - h} H${x + bw - 6} Q${x + bw} ${base - h} ${x + bw} ${base - h + 6} V${base} Z`,
            renk + '-soft', renk, 2, g.kesik ? ';stroke-dasharray:6 5' : '');
          s += S.t(x + bw / 2, base - h - (i === 0 && !g.kesik ? 30 : 9), g.et[i], { a: 'middle', c: 'b', renk });
          if (i === 0 && !g.kesik) s += S.ok([ [x + bw / 2, base - h + 2], [x + bw / 2, base - h - 22] ], { renk: 'basic', w: 2 });
        });
        s += S.t(g.x, base + 22, g.ad, { a: 'middle', c: 'k b', lh: 17 });
      });
      s += S.t(S.w * 0.73, base + (S.dar ? 60 : 42), 'sin dato', { a: 'middle', c: 'k m' });
      return s;
    }
    function bakim(S) {
      const c = S.dar ? 13.5 : 16, top = S.dar ? 62 : 52;
      const kume = (x0, n, renk, ad) => {
        let s = S.t(x0 + 5 * c, top - 14, ad, { a: 'middle', c: 'b', renk });
        for (let i = 0; i < 100; i++) {
          const r = Math.floor(i / 10), k = i % 10;
          s += S.daire(x0 + k * c + c / 2, top + r * c + c / 2, c * 0.36, { dolgu: i < n ? renk : 'paper', renk: i < n ? renk : 'line', w: 1 });
        }
        return s + S.t(x0 + 5 * c, top + 10 * c + 30, yz(n), { a: 'middle', c: 'b', renk }) + S.t(x0 + 5 * c, top + 10 * c + 50, 'subestándar', { a: 'middle', c: 'k m' });
      };
      const gap = S.dar ? 30 : 110, x0 = (S.w - (20 * c + gap)) / 2;
      return kume(x0, 64, 'basic', 'Respiratorio') + kume(x0 + 10 * c + gap, 28, 'clin', S.dar ? 'Cardiovasc.' : 'Cardiovascular')
        + S.t(S.w / 2, S.h - 10, 'cada punto = una reclamación de un grupo de 100', { a: 'middle', c: 'k m' });
    }
    const M = {
      trend: 'En 1975, de cada 100 reclamaciones cerradas, 56 se relacionaban con muerte o daño cerebral; en 2000 esta proporción había bajado a 27. [[K7 s. 2331]] La línea une los dos valores extremos; los años intermedios solo indican la tendencia. La recogida retrospectiva de datos comenzó en 1985. [[K7 s. 2333]]',
      mek: 'En los primeros años, más de la mitad de las reclamaciones por muerte o daño cerebral implicaban un episodio respiratorio. [[K7 s. 2331]] Entre los episodios que condujeron a los mismos desenlaces graves, las causas cardiovasculares suponían el 27%. [[K7 s. 2331–2332]] A finales de la década de 1980, la proporción respiratoria había disminuido y ambos grupos contribuían por igual al daño cerebral grave o a la muerte (el libro no da el valor; las barras muestran la igualdad). [[K7 s. 2332]]',
      bakim: 'Los revisores consideraron la atención inferior al estándar en el 64% de las reclamaciones en las que una complicación respiratoria había contribuido al daño grave y en el 28% de aquellas en las que el mecanismo principal era cardiovascular. [[K7 s. 2332]]',
    };
    return SEKIL.sahne(el, {
      baslik: 'Muerte y daño cerebral en las reclamaciones cerradas', vb: [600, 310], vbDar: [360, 400],
      secenek: { id: 'g', ad: 'Vista', liste: [{ d: 'trend', ad: 'Proporción por años' }, { d: 'mek', ad: 'Mecanismo' }, { d: 'bakim', ad: 'Atención subestándar' }] },
      ciz: (S, t, p) => (p.g === 'trend' ? trend(S) : p.g === 'mek' ? mek(S) : bakim(S)),
      metin: (p) => M[p.g],
    });
  };

  /* 2) Juguler ven–karotis kesiti (GPT Image) */
  VIZ.kl27b_juguler = (el) => SEKIL.cizim(el, {
    baslik: 'Corte de la vena yugular y de la carótida',
    giris: 'Toque el número o el nombre: distinga la vena diana de la arteria contigua. [[K7 s. 2333]]',
    gorunumler: [{ ad: 'Corte del cuello', resim: '../img/klinik/27b-juguler.webp', en: 1024, boy: 683, noktalar: [
      { x: 263, y: 393, ad: 'Vena yugular interna', metin: 'Para confirmar que la diana del acceso venoso central es la vena yugular interna deben utilizarse varios métodos, ecografía incluida. [[K7 s. 2333]]' },
      { x: 484, y: 387, ad: 'Catéter dentro de la vena', metin: 'El anillo pequeño es el corte del catéter dentro de la vena yugular. [[K7 s. 2333]]' },
      { x: 766, y: 427, ad: 'Arteria carótida', metin: 'En los expedientes de acceso venoso central, la punción carotídea figura entre las causas de lesión. [[K7 s. 2333]] En los expedientes de canulación accidental de la carótida se han notificado ictus y daño cerebral. [[K7 s. 2333]]' },
    ] }],
  });

  /* 2b) İntravenöz kateter dosyalarında sonuçlar (Şekil 54–4) */
  VIZ.kl27b_iv = (el) => {
    const V = [
      ['Pérdida de piel / necrosis', 28, 'crit'], ['Tumefacción, inflamación, infección', 17, 'warn'], ['Lesión nerviosa', 17, 'basic'],
      ['Cicatriz de fasciotomía', 16, 'crit'], ['Embolia gaseosa', 8, 'clin'], ['Otros', 6, 'muted'], ['Reclamación infundada', 6, 'muted'], ['Quemadura por tratamiento de la infiltración', 3, 'warn'],
    ];
    return SEKIL.sahne(el, {
      baslik: '127 expedientes relacionados con catéteres intravenosos', vb: [600, 300], vbDar: [360, 470],
      secenek: { id: 'v', ad: 'Énfasis', liste: [{ d: 'hep', ad: 'Todos los desenlaces' }, { d: 'doku', ad: 'Daño tisular' }] },
      ciz(S, t, p) {
        const doku = (r) => ['crit', 'warn'].includes(r[2]);
        const l = S.dar ? 20 : 250, top = S.dar ? 34 : 28, sat = S.dar ? 53 : 32, W = S.w - l - (S.dar ? 50 : 60);
        let s = '';
        for (const g of [0, 10, 20, 30]) {
          const x = l + (g / 30) * W;
          s += S.cizgi([ [x, top - 6], [x, top + V.length * sat - 8] ], { renk: 'line', w: 1 }) + S.t(x, top + V.length * sat + 12, yz(g), { a: 'middle', c: 'k m' });
        }
        V.forEach((r, i) => {
          const y = top + i * sat + (S.dar ? 22 : 0), w = (r[1] / 30) * W, sol = p.v === 'doku' && !doku(r);
          s += S.t(S.dar ? l : l - 10, S.dar ? y - 7 : y + 15, r[0], { a: S.dar ? undefined : 'end', c: 'k b', renk: sol ? 'muted' : undefined });
          const dolgu = sol || r[2] === 'muted' ? 'line' : r[2] + '-soft', cizgi = sol ? 'line' : r[2] === 'muted' ? 'muted' : r[2];
          s += `<path d="M${l} ${y} H${l + w - 5} Q${l + w} ${y} ${l + w} ${y + 5} V${y + 15} Q${l + w} ${y + 20} ${l + w - 5} ${y + 20} H${l} Z" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:1.6"/>`;
          s += S.t(l + w + 8, y + 15, yz(r[1]), { c: 'b', renk: sol ? 'muted' : undefined });
        });
        return s;
      },
      metin: (p) => (p.v === 'doku'
        ? 'Al enfatizar el daño tisular destacan la pérdida de piel o necrosis (28%), la tumefacción, inflamación o infección (17%), la cicatriz de fasciotomía (16%) y la quemadura por el tratamiento de la infiltración (3%); esta agrupación es propia de la figura. [[K7 s. 2334]] El 91% de los expedientes sobre catéteres intravenosos periféricos correspondía a lesiones de la extremidad por extravasación. [[K7 s. 2333]]'
        : 'Las barras muestran la proporción de cada desenlace en los 127 expedientes sobre catéteres intravenosos; el grupo mayor es la pérdida de piel o la necrosis. [[K7 s. 2334]]'),
    });
  };

  /* 3) Obstetri: üç veri kaynağı, üç ayrı ölçüm */
  VIZ.kl27b_obstetri = (el) => {
    function surv(S) {
      const bx = S.dar ? 40 : 60, base = S.dar ? 206 : S.h - 58, sc = (S.dar ? 140 : 180) / 3.5, bw = S.dar ? 70 : 76;
      let s = S.t(bx - 20, 24, S.dar ? 'Muertes maternas / millón de nacidos vivos' : 'Muertes maternas asociadas a la anestesia / millón de nacidos vivos', { c: 'k b' });
      s += S.cizgi([ [bx - 20, base], [bx + 2 * bw + 80, base] ], { renk: 'ink', w: 1.5 });
      [['1979–1990', 2.9, 'warn'], ['1991–2002', 1.2, 'ok']].forEach(([ad, v, r], i) => {
        const x = bx + i * (bw + 40), h = v * sc;
        s += P(S, `M${x} ${base} V${base - h + 6} Q${x} ${base - h} ${x + 6} ${base - h} H${x + bw - 6} Q${x + bw} ${base - h} ${x + bw} ${base - h + 6} V${base} Z`, r + '-soft', r, 2);
        s += S.t(x + bw / 2, base - h - 9, String(v).replace('.', ','), { a: 'middle', c: 'b', renk: r }) + S.t(x + bw / 2, base + 20, ad, { a: 'middle', c: 'k b' });
      });
      s += S.ok([ [bx + bw - 4, base - 2.9 * sc - 4], [bx + bw + 46, base - 1.2 * sc - 22] ], { renk: 'muted', w: 1.6 });
      const cx = S.dar ? 180 : 460, cy = S.dar ? 340 : 160, r1 = S.dar ? 74 : 92, r0 = S.dar ? 46 : 58, a = 86 / 5946;
      s += P(S, dilim(cx, cy, r0, r1, a, 1), 'basic-soft', 'basic', 1.5) + P(S, dilim(cx, cy, r0, r1 + 12, 0, a), 'crit', 'crit', 1.5);
      s += S.t(cx, cy - 2, '5.946', { a: 'middle', c: 'b' }) + S.t(cx, cy + 17, S.dar ? 'muerte' : 'muerte relacionada con el embarazo', { a: 'middle', c: 'k m' });
      s += etiket(S, cx + 3, cy - r1 - 10, cx + (S.dar ? 40 : 46), cy - r1 - (S.dar ? 28 : 34), S.dar ? '86 · 1,6%' : '86 asociadas a la anestesia · 1,6%', { renk: 'crit', yrenk: 'crit' });
      return s;
    }
    function dogum(S) {
      const x0 = 20, x1 = S.w - 20, W = x1 - x0, y = S.dar ? 60 : 64;
      let s = S.t(x0, y - 14, S.dar ? '957.471 partos (NY, 2002–2005)' : '957.471 partos · Nueva York, 2002–2005', { c: 'k b' });
      s += P(S, `M${x0} ${y} H${x1} V${y + 30} H${x0} Z`, 'basic-soft', 'basic', 1.5);
      const sw = Math.max(4, W * 0.0046);
      s += P(S, `M${x1 - sw} ${y} H${x1} V${y + 30} H${x1 - sw} Z`, 'crit', 'crit', 1);
      const bx0 = S.dar ? 110 : 330, by = S.dar ? 132 : 128;
      s += P(S, `M${x1 - sw} ${y + 30} L${bx0} ${by} H${x1} L${x1} ${y + 30} Z`, 'crit-soft', 'none', 0, ';opacity:.6');
      s += P(S, `M${bx0} ${by} H${x1} V${by + 40} H${bx0} Z`, 'crit-soft', 'crit', 1.6) + S.t((bx0 + x1) / 2, by + 26, '4.438 complicaciones · 0,5%', { a: 'middle', c: 'b', renk: 'crit' });
      const ly = by + (S.dar ? 74 : 70), lx = S.dar ? 20 : 330, lh = S.dar ? 46 : 28;
      [['1', S.dar ? ['Neuroaxial', '(p. ej., cefalea pospunción dural)'] : 'Neuroaxial (p. ej., cefalea pospunción dural)'], ['2', S.dar ? ['Sistémico', '(aspiración, evento cardiaco)'] : 'Sistémico (aspiración, episodio cardiaco)'], ['+', S.dar ? ['Error de dosis,', 'sobredosis involuntaria'] : 'Error de dosis, sobredosis involuntaria']]
        .forEach(([n, ad], i) => { s += S.daire(lx + 10, ly + i * lh - 5, 10, { dolgu: 'crit-soft', renk: 'crit' }) + S.t(lx + 10, ly + i * lh, n, { a: 'middle', c: 'k b' }) + S.t(lx + 28, ly + i * lh, ad, { c: 'k', lh: 17 }); });
      const cy = S.dar ? S.h - 30 : by + 8;
      s += S.t(S.dar ? 20 : 30, S.dar ? cy - 30 : cy, 'Más frecuente:', { c: 'k b' });
      (S.dar ? [['Cesárea', 68], ['Rural', 172], ['Comorbilidad', 280]] : [['Cesárea', 90], ['Zona rural', 120], ['Comorbilidad', 120]])
        .forEach(([ad, x], i) => { s += S.dar ? cip(S, x, cy, ad, 'warn-soft', 'warn') : cip(S, 30 + 60, cy + 32 + i * 34, ad, 'warn-soft', 'warn'); });
      return s;
    }
    function dava(S) {
      const bx = S.dar ? 70 : 80, base = S.dar ? 250 : S.h - 52, sc = (S.dar ? 180 : 190) / 450, bw = S.dar ? 76 : 86;
      let s = S.t(bx - 50, 24, 'Reclamaciones obstétricas cerradas de la ASA', { c: 'k b' });
      for (const v of [0, 200, 400]) s += S.cizgi([ [bx - 14, base - v * sc], [bx + 2 * bw + 70, base - v * sc] ], { renk: 'line', w: 1 }) + S.t(bx - 20, base - v * sc + 5, String(v), { a: 'end', c: 'k m' });
      [['Antes de 1990', 190, 'muted'], ['1990–2003', 426, 'basic']].forEach(([ad, v, r], i) => {
        const x = bx + i * (bw + 50), h = v * sc;
        s += P(S, `M${x} ${base} V${base - h + 6} Q${x} ${base - h} ${x + 6} ${base - h} H${x + bw - 6} Q${x + bw} ${base - h} ${x + bw} ${base - h + 6} V${base} Z`, r === 'muted' ? 'line' : r + '-soft', r, 2);
        s += S.t(x + bw / 2, base - h - 9, String(v), { a: 'middle', c: 'b' }) + S.t(x + bw / 2, base + 20, ad, { a: 'middle', c: 'k b' });
      });
      const cx = S.dar ? 180 : 470;
      s += cip(S, cx, S.dar ? 310 : 110, 'Proporción de muertes maternas o fetales ↓', 'ok-soft', 'ok') + cip(S, cx, S.dar ? 350 : 160, 'Lesión nerviosa materna ↑', 'warn-soft', 'warn');
      if (!S.dar) s += S.ok([ [bx + 2 * bw + 60, 150], [cx - 92, 135] ], { renk: 'muted', w: 1.4 });
      return s;
    }
    const M = {
      surv: 'De las 5.946 muertes atribuidas al embarazo y notificadas en Estados Unidos en el periodo 1991–2002, se consideró que 86 estaban asociadas a la anestesia. [[K7 s. 2334]] El libro cifra esta proporción en aproximadamente el 1,6%. [[K7 s. 2334]] Las barras son las muertes maternas asociadas a la anestesia por millón de nacidos vivos. [[K7 s. 2334–2335]]',
      dogum: 'En el estado de Nueva York, en el periodo 2002–2005, se notificó una complicación relacionada con la anestesia en 4.438 de los 957.471 partos (0,5%). [[K7 s. 2335]] Las complicaciones fueron más frecuentes en mujeres sometidas a cesárea, residentes en zonas rurales o con comorbilidades; las complicaciones neuroaxiales fueron las más habituales, seguidas de las sistémicas. [[K7 s. 2335]]',
      dava: 'En el análisis de la ASA notificado en 2009, se compararon 426 reclamaciones de 1990–2003 con 190 anteriores a 1990. [[K7 s. 2335]] En el periodo posterior disminuyó la proporción de reclamaciones por muerte materna o fetal y aumentó el número de reclamaciones por lesión nerviosa materna. [[K7 s. 2335]]',
    };
    return SEKIL.sahne(el, {
      baslik: 'Tres fuentes de datos en anestesia obstétrica', vb: [600, 300], vbDar: [360, 440],
      secenek: { id: 'k', ad: 'Fuente', liste: [{ d: 'surv', ad: 'Vigilancia de la mortalidad' }, { d: 'dogum', ad: 'Registros de partos' }, { d: 'dava', ad: 'Reclamaciones cerradas' }] },
      ciz: (S, t, p) => (p.k === 'surv' ? surv(S) : p.k === 'dogum' ? dogum(S) : dava(S)),
      metin: (p) => M[p.k],
    });
  };

  /* 4) Periferik blok davaları: sonuca göre halka grafik */
  VIZ.kl27b_bolgesel = (el) => {
    const D = [['gec', 'Daño temporal', 56, 'basic'], ['kal', 'Daño permanente', 36, 'warn'], ['olum', 'Muerte', 8, 'crit']];
    const M = {
      gec: 'De las 6.894 reclamaciones analizadas, 159 estaban relacionadas con bloqueos de nervios periféricos. [[K7 s. 2336]] En el 56% de este subgrupo, la lesión fue transitoria. [[K7 s. 2336]]',
      kal: 'En el 36% de las reclamaciones por bloqueo nervioso periférico se registró daño permanente, y la lesión nerviosa se observó con más frecuencia en el plexo braquial. [[K7 s. 2336]]',
      olum: 'El 8% de las reclamaciones por bloqueos periféricos correspondió a eventos con desenlace mortal. [[K7 s. 2336]] Tanto la lesión ocular tras el bloqueo retrobulbar como la parada cardiaca fueron motivo de reclamación. [[K7 s. 2336]]',
    };
    return SEKIL.sahne(el, {
      baslik: 'Desenlace en las reclamaciones por bloqueo periférico', vb: [600, 290], vbDar: [360, 420],
      secenek: { id: 's', ad: 'Desenlace', liste: D.map((d) => ({ d: d[0], ad: d[1] })) },
      ciz(S, t, p) {
        const cx = S.dar ? 180 : 165, cy = S.dar ? 128 : 145, r1 = S.dar ? 100 : 110, r0 = S.dar ? 60 : 66;
        let s = '', a = 0;
        D.forEach(([id, ad, v, r]) => {
          const a1 = a + v / 100, sec = p.s === id, am = (a + a1) / 2, dx = sec ? 10 * Math.sin(2 * Math.PI * am) : 0, dy = sec ? -10 * Math.cos(2 * Math.PI * am) : 0;
          s += P(S, dilim(cx + dx, cy + dy, r0, r1, a + 0.003, a1 - 0.003), sec ? r : r + '-soft', r, sec ? 2.5 : 1.5);
          const lx = cx + dx + (r0 + r1) / 2 * Math.sin(2 * Math.PI * am), ly = cy + dy - (r0 + r1) / 2 * Math.cos(2 * Math.PI * am);
          s += S.t(lx, ly + 5, yz(v), { a: 'middle', c: 'b', renk: sec ? 'paper' : r });
          a = a1;
        });
        s += S.t(cx, cy, '159', { a: 'middle', c: 'b' }) + S.t(cx, cy + 19, 'reclam. por bloqueo', { a: 'middle', c: 'k m' });
        const lx = S.dar ? 30 : 330, ly = S.dar ? 262 : 70;
        D.forEach(([id, ad, v, r], i) => {
          const y = ly + i * (S.dar ? 30 : 38), sec = p.s === id;
          s += S.daire(lx + 8, y - 5, 8, { dolgu: sec ? r : r + '-soft', renk: r }) + S.t(lx + 24, y, `${yz(v)} ${ad.toLowerCase()}`, { c: sec ? 'b' : '', renk: sec ? r : undefined });
        });
        const ny = ly + (S.dar ? 104 : 140);
        s += S.cizgi([ [lx, ny - 22], [S.w - 20, ny - 22] ], { renk: 'line', w: 1 });
        s += S.t(lx, ny, S.dar ? '159 de 6.894 reclamaciones' : '159 de 6.894 reclamaciones cerradas', { c: 'k' }) + S.t(lx, ny + 22, S.dar ? 'Más frecuente: plexo braquial' : 'Lesión nerviosa más frecuente: plexo braquial', { c: 'k b' });
        return s;
      },
      metin: (p) => M[p.s],
    });
  };

  /* 5) Pediatri: Şekil 54–5 eğilim görünümü + arrest kaydı */
  VIZ.kl27b_cocuk = (el) => {
    const L = [
      { id: 'sol', ad: 'Episodio respiratorio', a: ['Años 1970', 51], b: ['1990–2000', 23], r: 'basic' },
      { id: 'izl', ad: 'Prevenible con monitorización', a: ['Años 1970', 63], b: ['Años 1990', 16], r: 'accent' },
      { id: 'ilac', ad: 'Parada ligada a fármacos', a: ['1994–1997', 37], b: ['1998–2004', 18], r: 'clin' },
    ];
    const M = {
      sol: 'La proporción de episodios respiratorios en las reclamaciones pediátricas pasó del 51% en la década de 1970 al 23% en 1990–2000. [[K7 s. 2337]]',
      izl: 'La proporción de eventos que los revisores consideraron evitables con una mejor monitorización bajó del 63% en la década de 1970 al 16% en la de 1990. [[K7 s. 2337]]',
      ilac: 'En los registros de paradas perioperatorias, la proporción de eventos considerados relacionados con fármacos fue del 37% en 1994–1997 y del 18% en 1998–2004. [[K7 s. 2338]] Aquí el denominador son las paradas notificadas. [[K7 s. 2338]]',
      arrest: 'De las 193 paradas notificadas al registro en el periodo 1998–2004, el 41% fue de origen cardiovascular (sobre todo durante la cirugía) y el 27% de origen respiratorio (sobre todo tras la cirugía). [[K7 s. 2338]]',
    };
    function egim(S, p) {
      const xL = S.dar ? 96 : 170, xR = S.dar ? 266 : 400, tp = S.dar ? 64 : 40, base = S.h - (S.dar ? 70 : 60), Y = (v) => base - (v / 70) * (base - tp);
      let s = '';
      for (const v of [0, 20, 40, 60]) s += S.cizgi([ [xL - 40, Y(v)], [xR + 30, Y(v)] ], { renk: 'line', w: 1 }) + S.t(xL - 48, Y(v) + 5, yz(v), { a: 'end', c: 'k m' });
      s += S.cizgi([ [xL, tp - 10], [xL, base] ], { renk: 'muted', w: 1.4 }) + S.cizgi([ [xR, tp - 10], [xR, base] ], { renk: 'muted', w: 1.4 });
      const sira = L.filter((l) => l.id !== p.g).concat(L.filter((l) => l.id === p.g));
      sira.forEach((l) => {
        const sec = l.id === p.g;
        s += S.cizgi([ [xL, Y(l.a[1])], [xR, Y(l.b[1])] ], { renk: l.r, w: sec ? 4 : 2, soluk: !sec })
          + S.daire(xL, Y(l.a[1]), sec ? 7 : 4, { dolgu: l.r, renk: 'paper', w: 2, soluk: !sec }) + S.daire(xR, Y(l.b[1]), sec ? 7 : 4, { dolgu: l.r, renk: 'paper', w: 2, soluk: !sec });
        if (sec) {
          s += S.t(xL - 12, Y(l.a[1]) + 5, yz(l.a[1]), { a: 'end', c: 'b', renk: l.r }) + S.t(xR + 12, Y(l.b[1]) + 5, yz(l.b[1]), { c: 'b', renk: l.r });
          s += S.t(xL, base + 22, l.a[0], { a: 'middle', c: 'k b' }) + S.t(xR, base + 22, l.b[0], { a: 'middle', c: 'k b' });
          s += S.dar ? S.t(S.w / 2, 26, l.ad, { a: 'middle', c: 'b', renk: l.r }) : S.t(xR + 60, Y(l.b[1]) + 5, l.ad, { c: 'b', renk: l.r });
        }
      });
      return s + S.t((xL + xR) / 2, base + (S.dar ? 50 : 46), 'Fase inicial → fase tardía', { a: 'middle', c: 'k m' });
    }
    function arrest(S) {
      const bx = S.dar ? 140 : 190, sc = S.dar ? 4 : 5;
      let s = S.t(20, 26, '193 paradas · 1998–2004', { c: 'b' });
      [['Cardiovascular', 41, 'clin', S.dar ? 'hipovolemia, hiperpotasemia' : 'más frecuente: hipovolemia, hiperpotasemia'], ['Respiratorio', 27, 'basic', S.dar ? 'laringoespasmo' : 'más frecuente: laringoespasmo']].forEach(([ad, v, r, alt], i) => {
        const y = 60 + i * (S.dar ? 76 : 66);
        s += S.t(bx - 10, y + 19, S.dar && i === 0 ? 'Cardiovasc.' : ad, { a: 'end', c: 'b' })
          + P(S, `M${bx} ${y} H${bx + v * sc - 6} Q${bx + v * sc} ${y} ${bx + v * sc} ${y + 6} V${y + 22} Q${bx + v * sc} ${y + 28} ${bx + v * sc - 6} ${y + 28} H${bx} Z`, r + '-soft', r, 2)
          + S.t(bx + v * sc + 8, y + 19, yz(v), { c: 'b', renk: r }) + S.t(S.dar ? 20 : bx, y + 48, alt, { c: 'k m' });
      });
      const ty = S.dar ? 290 : 232, x0 = 20, x1 = S.w - 20, xm = (x0 + x1) / 2;
      s += P(S, `M${x0} ${ty} H${xm} V${ty + 26} H${x0} Z`, 'clin-soft', 'clin', 1.4) + P(S, `M${xm} ${ty} H${x1} V${ty + 26} H${xm} Z`, 'basic-soft', 'basic', 1.4);
      s += S.t((x0 + xm) / 2, ty + 18, 'Durante la cirugía', { a: 'middle', c: 'k b' }) + S.t((xm + x1) / 2, ty + 18, 'Tras la cirugía', { a: 'middle', c: 'k b' });
      s += S.ok([ [(x0 + xm) / 2, ty - 26], [(x0 + xm) / 2, ty - 3] ], { renk: 'clin', w: 2.5 }) + S.ok([ [(xm + x1) / 2, ty - 26], [(xm + x1) / 2, ty - 3] ], { renk: 'basic', w: 2.5 });
      if (S.dar) s += S.t((x0 + xm) / 2, ty + 52, 'Parada CV', { a: 'middle', c: 'k', renk: 'clin' }) + S.t((xm + x1) / 2, ty + 52, 'Parada respiratoria', { a: 'middle', c: 'k', renk: 'basic' });
      return s;
    }
    return SEKIL.sahne(el, {
      baslik: 'Tendencia en las reclamaciones pediátricas y en el registro de paradas', vb: [600, 300], vbDar: [360, 380],
      secenek: { id: 'g', ad: 'Medida', liste: L.map((l) => ({ d: l.id, ad: l.ad })).concat([{ d: 'arrest', ad: 'Causa de la parada' }]) },
      ciz: (S, t, p) => (p.g === 'arrest' ? arrest(S) : egim(S, p)),
      metin: (p) => M[p.g],
    });
  };

  /* 6) Ameliyathane dışı ve MAC: uzak yer, sedasyon ve yangın üçgeni */
  VIZ.kl27b_bakim = (el) => {
    function yer(S) {
      const bx = S.dar ? 60 : 80, base = S.dar ? 230 : S.h - 52, sc = (S.dar ? 170 : 190) / 60, bw = S.dar ? 90 : 96;
      let s = S.t(20, 24, 'Proporción de reclam. por muerte', { c: 'k b' }) + S.cizgi([ [bx - 20, base], [bx + 2 * bw + 70, base] ], { renk: 'ink', w: 1.5 });
      [['Fuera del quirófano', 54, 'crit'], ['Quirófano', 29, 'basic']].forEach(([ad, v, r], i) => {
        const x = bx + i * (bw + 40), h = v * sc;
        s += P(S, `M${x} ${base} V${base - h + 6} Q${x} ${base - h} ${x + 6} ${base - h} H${x + bw - 6} Q${x + bw} ${base - h} ${x + bw} ${base - h + 6} V${base} Z`, r + '-soft', r, 2)
          + S.t(x + bw / 2, base - h - 9, yz(v), { a: 'middle', c: 'b', renk: r }) + S.t(x + bw / 2, base + 20, ad, { a: 'middle', c: 'k b' });
      });
      const cx = S.dar ? 180 : 470, y0 = S.dar ? 290 : 90, dy = S.dar ? 36 : 44;
      s += cip(S, cx, y0, 'Unidad de endoscopia', 'paper', 'line') + cip(S, cx, y0 + dy, 'Lab. cateterismo cardiaco', 'paper', 'line')
        + cip(S, cx, y0 + 2 * dy, 'Técnica: sobre todo MAC', 'accent-soft', 'accent');
      return s;
    }
    function sed(S, t, asiri) {
      const fx = 20, fy = 40, fw = S.dar ? 320 : 360, fh = S.dar ? 150 : 170, per = asiri ? 5 : 3.6;
      const A = (tau) => (asiri ? Math.max(0, 1 - Math.max(0, tau) / 4.5) * 0.75 : 1);
      const v = (tau) => { const ph = (((tau % per) + per) % per) / per; return A(tau) * (1 - Math.cos(2 * Math.PI * ph)) / 2; };
      let s = P(S, `M${fx} ${fy} H${fx + fw} V${fy + fh} H${fx} Z`, 'paper', 'line', 1.6);
      for (let k = 1; k < 4; k++) s += S.cizgi([ [fx, fy + (fh * k) / 4], [fx + fw, fy + (fh * k) / 4] ], { renk: 'line', w: 0.8 });
      const pts = [];
      for (let i = 0; i <= 120; i++) { const x = fx + (i / 120) * fw, tau = t - 7 * (1 - i / 120); pts.push([x, fy + fh - 18 - v(tau) * (fh - 40)]); }
      s += S.cizgi(pts, { renk: asiri ? 'crit' : 'ok', w: 2.6 }) + S.daire(pts[120][0], pts[120][1], 4, { dolgu: asiri ? 'crit' : 'ok', renk: 'paper', w: 1.5 });
      s += S.t(fx + 8, fy - 10, 'Respiración (esquema)', { c: 'k b' });
      const durum = !asiri ? ['Ventilación adecuada', 'ok'] : t < 2.5 ? ['Hipoventilación', 'warn'] : ['Apnea · parada respiratoria', 'crit'];
      // Akciğerler: her solukta hacim değişir
      const lx = S.dar ? 180 : 490, ly = S.dar ? 300 : 140, k = 1 + 0.13 * v(t);
      const lob = (yon) => `M${lx + yon * 8} ${ly - 46} C${lx + yon * 14} ${ly - 60} ${lx + yon * 52} ${ly - 46} ${lx + yon * 58} ${ly + 6} C${lx + yon * 60} ${ly + 40} ${lx + yon * 44} ${ly + 52} ${lx + yon * 22} ${ly + 44} C${lx + yon * 12} ${ly + 40} ${lx + yon * 8} ${ly + 20} ${lx + yon * 8} ${ly - 46} Z`;
      s += `<g transform="translate(${lx} ${ly}) scale(${k.toFixed(3)}) translate(${-lx} ${-ly})">` + P(S, lob(-1), asiri && t > 2.5 ? 'line' : 'basic-soft', 'basic', 2) + P(S, lob(1), asiri && t > 2.5 ? 'line' : 'basic-soft', 'basic', 2) + '</g>';
      s += P(S, `M${lx} ${ly - 86} V${ly - 52} M${lx} ${ly - 52} Q${lx - 4} ${ly - 46} ${lx - 10} ${ly - 42} M${lx} ${ly - 52} Q${lx + 4} ${ly - 46} ${lx + 10} ${ly - 42}`, 'none', 'basic', 5);
      s += cip(S, lx, ly + (S.dar ? 76 : 84), durum[0], durum[1] + '-soft', durum[1]);
      return s;
    }
    function yangin(S, t) {
      const A = S.dar ? [180, 70] : [300, 58], B = S.dar ? [70, 290] : [160, 230], C = S.dar ? [262, 290] : [440, 230];
      const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3 + 8];
      let s = P(S, `M${A[0]} ${A[1]} L${B[0]} ${B[1]} L${C[0]} ${C[1]} Z`, 'warn-soft', 'warn', 2, ';stroke-dasharray:7 6;fill-opacity:.35');
      // Oksijen: örtü altına akan ek O2
      const o2 = [ [A[0] + 70, A[1] - 34], [A[0] + 30, A[1] - 30], [A[0] + 6, A[1] - 10], [A[0], A[1] + 8] ];
      s += S.cizgi(o2, { renk: 'basic', w: 7 }) + S.cizgi(o2, { renk: 'basic-soft', w: 3 }) + S.akis(o2, t, { renk: 'basic', n: 4, hiz: 0.5 });
      s += S.t(A[0] + (S.dar ? -14 : 80), A[1] - (S.dar ? 44 : 30), 'Oxígeno extra', { a: S.dar ? 'end' : undefined, c: 'b', renk: 'basic' });
      // Yakıt: örtü kıvrımı ve biriken antiseptik
      s += P(S, `M${B[0] - 44} ${B[1] - 2} Q${B[0] - 30} ${B[1] - 30} ${B[0] - 14} ${B[1] - 6} Q${B[0]} ${B[1] - 34} ${B[0] + 16} ${B[1] - 6} Q${B[0] + 30} ${B[1] - 30} ${B[0] + 44} ${B[1] - 2} Z`, 'accent-soft', 'accent', 2)
        + EL(S, B[0], B[1] + 6, 40, 8, 'warn-soft', 'warn', 1.6);
      s += S.t(B[0], B[1] + 36, S.dar ? ['Paños,', 'antiséptico'] : 'Paños + antiséptico acumulado', { a: 'middle', c: 'b', renk: 'accent', lh: 17 });
      // Tutuşturucu: koter kalemi ve kıvılcım
      s += P(S, `M${C[0] + 46} ${C[1] - 40} L${C[0] + 6} ${C[1] - 6} L${C[0]} ${C[1] - 2} L${C[0] + 4} ${C[1] - 8} L${C[0] + 40} ${C[1] - 46} Z`, 'paper', 'ink', 2)
        + S.cizgi([ [C[0] + 43, C[1] - 43], [C[0] + 70, C[1] - 60] ], { renk: 'muted', w: 3 });
      const kv = 0.6 + 0.4 * Math.abs(Math.sin(t * 9));
      s += `<g style="opacity:${kv.toFixed(2)}">` + S.cizgi([ [C[0], C[1] - 2], [C[0] - 8, C[1] + 4], [C[0] - 4, C[1] + 8], [C[0] - 14, C[1] + 14] ], { renk: 'crit', w: 2.4 }) + '</g>';
      s += S.t(C[0], C[1] + 36, 'Electrobisturí', { a: 'middle', c: 'b', renk: 'crit' });
      // Alev
      const f = 1 + 0.07 * Math.sin(t * 7);
      s += `<g transform="translate(${G[0]} ${G[1]}) scale(${f.toFixed(3)} ${(2 - f).toFixed(3)})">`
        + P(S, 'M0 22 C-22 22 -26 0 -12 -14 C-8 -4 -4 -2 -2 -8 C0 -22 6 -30 4 -42 C18 -28 26 -10 22 4 C20 16 12 22 0 22 Z', 'warn', 'crit', 2)
        + P(S, 'M0 18 C-10 18 -12 6 -4 -2 C-2 4 2 4 4 0 C10 6 10 18 0 18 Z', 'paper', 'none', 0) + '</g>';
      return s + S.t(G[0], G[1] + 44, 'Incendio quirúrgico', { a: 'middle', c: 'k b', renk: 'crit' });
    }
    const M = {
      yer: 'Las reclamaciones por anestesia fuera del quirófano se asociaron a la muerte con más frecuencia que las del quirófano (54% frente a 29%). [[K7 s. 2339]]',
      sed1: 'El trazado respiratorio regular es solo una referencia; el libro no ofrece un patrón respiratorio para una sedación adecuada (esquemático). Fuera del quirófano, el riesgo son la hipoventilación y la sedación excesiva. [[K7 s. 2339]]',
      sed2: 'Al analizar por separado las reclamaciones por cuidados anestésicos monitorizados (MAC), la sedación excesiva y la parada respiratoria fueron causas frecuentes. [[K7 s. 2339]] En el dibujo, las respiraciones se hacen superficiales y se detienen; esta evolución es esquemática.',
      yangin: 'Cuando coinciden el oxígeno suplementario, los paños quirúrgicos, la solución antiséptica inflamable acumulada y el electrobisturí, puede producirse un incendio quirúrgico. [[K7 s. 2339]] En la base de datos de la ASA también hay reclamaciones por quemaduras en incendios de quirófano. [[K7 s. 2339]]',
    };
    return SEKIL.sahne(el, {
      baslik: 'Anestesia fuera del quirófano y cuidados monitorizados', vb: [600, 290], vbDar: [360, 420], hareket: true, sure: 7,
      secenek: { id: 'm', ad: 'Riesgo', liste: [{ d: 'yer', ad: 'Fuera del quirófano' }, { d: 'sed1', ad: 'Sedación adecuada' }, { d: 'sed2', ad: 'Sedación excesiva' }, { d: 'yangin', ad: 'Incendio' }] },
      ciz: (S, t, p) => (p.m === 'yer' ? yer(S) : p.m === 'yangin' ? yangin(S, t) : sed(S, t, p.m === 'sed2')),
      metin: (p) => M[p.m],
    });
  };

  /* 7) Kaza zinciri ve savunma katmanları */
  VIZ.kl27b_ekipman = (el) => {
    const K = [
      { id: 'kontrol', ad: ['Revisión', 'de la estación'], m: 'En la mayoría de los fallos detectados en la comprobación preoperatoria obligatoria de la estación de anestesia, el daño al paciente puede reducirse o evitarse. [[K7 s. 2340]]' },
      { id: 'ilac', ad: ['Selección de fármacos', 'y etiquetado'], m: 'Tenga en el área de trabajo solo las ampollas y jeringas que necesita ese paciente. [[K7 s. 2341]] Diluya cada fármaco a la misma concentración y por el mismo método en cada uso, y etiquételo con claridad. [[K7 s. 2341]]' },
      { id: 'tarama', ad: ['Revisiones', 'periódicas'], m: 'Durante la anestesia, reevalúe al paciente, los monitores y el campo quirúrgico siempre en el mismo orden. [[K7 s. 2341]] Compruebe también la posición con frecuencia para detectar compresión o estiramiento. [[K7 s. 2341]]' },
      { id: 'devir', ad: ['Traspaso', 'estandarizado'], m: 'En una cohorte retrospectiva de 2018, los eventos adversos posoperatorios fueron más frecuentes en los casos en que se traspasó la atención durante la cirugía. [[K7 s. 2341]] Se recomienda reducir el número de traspasos y estandarizar los necesarios. [[K7 s. 2341]]' },
    ];
    return SEKIL.sahne(el, {
      baslik: '¿En qué capa se detiene la cadena del accidente?', vb: [600, 290], vbDar: [360, 450], hareket: true, sure: 5,
      secenek: { id: 'k', ad: 'Defensa eficaz', liste: [{ d: 'yok', ad: 'Sin defensa' }].concat(K.map((k) => ({ d: k.id, ad: k.ad.join(' ') }))) },
      ciz(S, t, p) {
        const ki = K.findIndex((k) => k.id === p.k), u = Math.min(t / 3.2, 1), dar = S.dar;
        let s = '';
        const yol0 = dar ? [160, 50] : [40, 140], yol1 = dar ? [160, 395] : [520, 140];
        s += S.cizgi([yol0, yol1], { renk: 'muted', w: 1.4, kesik: true }) + S.t(dar ? 160 : 40, dar ? 34 : 112, 'Peligro', { a: dar ? 'middle' : undefined, c: 'k b', renk: 'crit' });
        const poz = K.map((_, i) => (dar ? 110 + i * 72 : 160 + i * 100));
        poz.forEach((q, i) => {
          const aktif = i === ki, d = aktif ? 'ok' : 'basic';
          if (dar) {
            s += P(S, `M70 ${q - 9} L252 ${q - 9} L242 ${q + 9} L60 ${q + 9} Z`, d + '-soft', d, aktif ? 3 : 1.6);
            if (!aktif) s += EL(S, 160, q, 13, 5, 'paper', 'basic', 1.2);
            s += EL(S, [96, 214, 112, 200][i], q, 9, 4, 'paper', 'basic', 1) + S.t(262, q - 2, K[i].ad, { c: 'k b', renk: aktif ? 'ok' : undefined, lh: 16 });
          } else {
            s += P(S, `M${q - 14} 60 L${q + 14} 46 L${q + 14} 214 L${q - 14} 228 Z`, d + '-soft', d, aktif ? 3 : 1.6);
            if (!aktif) s += EL(S, q, 140, 6, 13, 'paper', 'basic', 1.2);
            s += EL(S, q, [82, 192, 96, 180][i], 5, 10, 'paper', 'basic', 1) + S.t(q, 252, K[i].ad, { a: 'middle', c: 'k b', renk: aktif ? 'ok' : undefined, lh: 16 });
          }
        });
        const durX = ki >= 0 ? poz[ki] - 22 : null;
        let x, y;
        if (dar) { x = 160; y = S.lerp(yol0[1], ki >= 0 ? durX + 4 : yol1[1] - 18, u); } else { y = 140; x = S.lerp(yol0[0], ki >= 0 ? durX : yol1[0] - 30, u); }
        s += S.daire(x, y, 8, { dolgu: 'crit', renk: 'paper', w: 2 });
        if (u >= 1 && ki >= 0) for (let a = 0; a < 8; a++) { const c = Math.cos(a * Math.PI / 4), z = Math.sin(a * Math.PI / 4); s += S.cizgi([ [x + 12 * c, y + 12 * z], [x + 19 * c, y + 19 * z] ], { renk: 'ok', w: 2.4 }); }
        const zarar = u >= 1 && ki < 0;
        s += cip(S, dar ? 160 : 548, dar ? 418 : 140, 'Daño al paciente', zarar ? 'crit' : 'crit-soft', 'crit');
        return s;
      },
      metin: (p) => (p.k === 'yok'
        ? 'Cuando se suceden circunstancias fortuitas, decisiones erróneas y fallos técnicos, la cadena del accidente alcanza al paciente. [[K7 s. 2340]] Elija una capa de defensa.'
        : K.find((k) => k.id === p.k).m),
    });
  };

  /* 8) Hava yolu araçları (GPT Image) */
  VIZ.kl27b_cihaz = (el) => SEKIL.cizim(el, {
    baslik: 'Dispositivos de vía aérea',
    giris: 'Toque el número o el nombre: vea el posible mecanismo de la lesión. [[K7 s. 2342]]',
    gorunumler: [{ ad: 'Tubo y mascarilla laríngea', resim: '../img/klinik/27b-cihaz.webp', en: 1024, boy: 512, noktalar: [
      { x: 478, y: 227, ad: 'Tubo endotraqueal', metin: 'El movimiento excesivo del tubo colocado en la tráquea es uno de los posibles mecanismos de lesión traqueal. [[K7 s. 2342]] Que el procedimiento parezca fácil no descarta el daño. [[K7 s. 2342]]' },
      { x: 844, y: 151, ad: 'Balón del tubo traqueal', metin: 'El sobreinflado del balón puede causar necrosis por presión y lesionar así la tráquea. [[K7 s. 2342]]' },
      { x: 948, y: 110, ad: 'Punta del tubo', metin: 'Los tubos endotraqueales colocados con fiador conllevan un riesgo especial de lesión de la vía aérea. [[K7 s. 2342]]' },
      { x: 819, y: 405, ad: 'Mascarilla laríngea', metin: 'La colocación de una mascarilla laríngea también figura entre los procedimientos cotidianos que pueden lesionar la vía aérea. [[K7 s. 2342]] La dificultad para tragar tras el procedimiento puede indicar tanto una lesión autolimitada como otra más grave. [[K7 s. 2342]]' },
    ] }],
  });

  /* 9) Faringoözofageal perforasyon: aksiyel kesitte seyir */
  VIZ.kl27b_perforasyon = (el) => {
    const E = [
      { id: 'g', ad: 'Procedimiento', cip: [['Intentos repetidos', 'crit'], ['Intubación difícil', 'warn'], ['Más de 60 años', 'warn'], ['Mujer', 'warn']],
        m: 'Tras varios intentos fallidos de manejo de la vía aérea hay que tener presente la posibilidad de mediastinitis. [[K7 s. 2333]] El mejor momento para limitar el daño es el periodo en que todavía se puede intervenir pronto. [[K7 s. 2333]] La perforación faringoesofágica se asocia a la intubación difícil, a la edad superior a 60 años y al sexo femenino. [[K7 s. 2342]]' },
      { id: 'i', ad: 'Síntoma inicial', cip: [['Dolor de garganta', 'warn'], ['Dolor de cuello', 'warn'], ['Tos', 'warn']],
        m: 'Los primeros síntomas de una perforación pueden ser dolor de garganta, dolor de cuello o tos. [[K7 s. 2342]] La ausencia de hallazgos claros al terminar el procedimiento no excluye que los síntomas aparezcan más tarde. [[K7 s. 2342]]' },
      { id: 'k', ad: 'Tardío', cip: [['Fiebre', 'crit'], ['Disfagia', 'crit'], ['Disnea', 'crit'], ['Enfisema subcutáneo', 'crit'], ['Neumotórax', 'crit'], ['Mediastinitis · absceso · neumonía', 'crit']],
        m: 'Si a los síntomas iniciales se suman fiebre, dificultad para tragar y falta de aire, puede estar desarrollándose una mediastinitis, un absceso o una neumonía. [[K7 s. 2342]] El enfisema subcutáneo y el neumotórax también pueden aparecer de forma tardía. [[K7 s. 2342]]' },
    ];
    return SEKIL.sahne(el, {
      baslik: 'Evolución de la perforación en un corte del conjunto tráquea–esófago', vb: [600, 320], vbDar: [360, 470], hareket: true, sure: 6,
      secenek: { id: 'e', ad: 'Fase', liste: E.map((e) => ({ d: e.id, ad: e.ad })) },
      ciz(S, t, p) {
        const ei = E.findIndex((e) => e.id === p.e), cx = S.dar ? 170 : 170, cy = S.dar ? 140 : 158;
        let s = EL(S, cx, cy + 6, 118, 112, 'clin-soft', 'line', 1.4, ';fill-opacity:.35');
        if (ei === 2) s += EL(S, cx - 12, cy + 26, 62 + 4 * Math.sin(t * 2), 46 + 3 * Math.sin(t * 2), 'crit-soft', 'crit', 1.4, ';stroke-dasharray:5 4;fill-opacity:.8');
        // Trakea: önde C biçimli kıkırdak, arkada membranöz duvar
        const ty = cy - 45;
        s += S.daire(cx, ty, 40, { dolgu: 'paper', renk: 'paper', w: 0 }) + P(S, dilim(cx, ty, 33, 42, 0.6, 1.4), 'basic-soft', 'basic', 2)
          + P(S, `M${cx - 22} ${ty + 30} Q${cx} ${ty + 24} ${cx + 22} ${ty + 30}`, 'none', 'muted', 3);
        // Özofagus: kas duvarı ve katlanmış mukoza
        const oy = cy + 18;
        s += EL(S, cx, oy, 38, 21, 'clin-soft', 'clin', 2.5) + EL(S, cx, oy, 24, 10, 'paper', 'clin', 1)
          + P(S, `M${cx - 20} ${oy} Q${cx - 10} ${oy - 6} ${cx - 2} ${oy} Q${cx + 8} ${oy + 6} ${cx + 18} ${oy}`, 'none', 'clin', 2);
        // Omurga gövdesi
        s += P(S, `M${cx - 38} ${cy + 60} Q${cx} ${cy + 50} ${cx + 38} ${cy + 60} Q${cx + 46} ${cy + 82} ${cx + 30} ${cy + 98} Q${cx} ${cy + 104} ${cx - 30} ${cy + 98} Q${cx - 46} ${cy + 82} ${cx - 38} ${cy + 60} Z`, 'chip', 'ink', 2.4);
        // Yırtık ve sızan hava
        const yx = cx - 30, yy = oy + 12;
        s += P(S, `M${yx + 6} ${yy - 6} L${yx} ${yy - 1} L${yx + 4} ${yy + 2} L${yx - 4} ${yy + 8}`, 'none', 'crit', 3);
        if (ei >= 1) {
          for (let k = 0; k < (ei === 2 ? 9 : 5); k++) {
            const a = (150 + k * 22) * Math.PI / 180, d = 10 + ((t * 14 + k * 11) % (ei === 2 ? 80 : 44));
            s += S.daire(yx + d * Math.cos(a), yy - d * Math.sin(a) * 0.8, 3.4, { dolgu: 'paper', renk: 'basic', w: 1.3 });
          }
        }
        s += etiket(S, cx + 30, ty - 20, cx + 66, ty - 44, 'Tráquea') + etiket(S, cx + 34, oy, cx + 66, oy - 2, 'Esófago')
          + etiket(S, cx + 30, cy + 88, cx + 62, cy + 104, 'Columna') + etiket(S, yx - 2, yy + 6, yx - 34, yy + 40, 'Desgarro', { a: 'end', renk: 'crit', yrenk: 'crit' });
        if (ei === 2) s += S.t(cx - 80, cy - 40, 'Mediastinitis', { a: 'end', c: 'k b', renk: 'crit' });
        s += S.t(cx, cy - 112, 'anterior', { a: 'middle', c: 'k m' }) + S.t(cx, cy + 136, 'posterior', { a: 'middle', c: 'k m' });
        // Zaman çizgisi ve bulgular
        const x0 = S.dar ? 40 : 350, x1 = S.dar ? 320 : 570, ly = S.dar ? 300 : 40;
        s += S.cizgi([ [x0, ly], [x1, ly] ], { renk: 'line', w: 3 });
        E.forEach((e, i) => {
          const x = S.lerp(x0, x1, i / 2), on = i <= ei;
          s += S.daire(x, ly, i === ei ? 9 : 6, { dolgu: on ? (i === 2 ? 'crit' : 'warn') : 'paper', renk: i === 2 ? 'crit' : 'warn', w: 2 })
            + S.t(x, ly + 24, e.ad, { a: 'middle', c: i === ei ? 'k b' : 'k m' });
        });
        E[ei].cip.forEach(([ad, r], i) => {
          if (S.dar) s += cip(S, i % 2 ? 268 : 92, 352 + Math.floor(i / 2) * 34, ad.replace('Mediastinitis · absceso · neumonía', 'Mediastinitis, absceso'), r + '-soft', r);
          else s += cip(S, 460, 102 + i * 32, ad, r + '-soft', r);
        });
        return s;
      },
      metin: (p) => E.find((e) => e.id === p.e).m,
    });
  };

  /* 10) Ulnar sinir: pronasyon ve supinasyonda dirsek kesiti (Şekil 54–6) */
  VIZ.kl27b_noropati = (el) => SEKIL.sahne(el, {
    baslik: 'El nervio cubital en el túnel cubital: pronación y supinación', vb: [600, 300], vbDar: [360, 420], hareket: true, sure: 6,
    secenek: { id: 'q', ad: 'Antebrazo', liste: [{ d: 'pron', ad: 'Pronación' }, { d: 'sup', ad: 'Supinación' }] },
    ciz(S, t, p) {
      const pron = p.q === 'pron', cx = S.dar ? 180 : 210, cy = S.dar ? 150 : 140;
      const aci = pron ? -45 : 135, rad = aci * Math.PI / 180, pu = 0.5 + 0.5 * Math.sin(t * 3);
      const rot = ([x, y]) => [cx + x * Math.cos(rad) - y * Math.sin(rad), cy + x * Math.sin(rad) + y * Math.cos(rad)];
      const tahtaY = cy + 80;
      let s = `<g transform="translate(${cx} ${cy}) rotate(${aci.toFixed(1)})">`
        + EL(S, 0, 0, 90, 80, 'clin-soft', 'clin', 2)
        + P(S, 'M-60 -40 C-30 -70 30 -70 62 -36 M-70 30 C-40 70 40 72 72 34', 'none', 'clin', 1, ';opacity:.45')
        + P(S, 'M-52 -18 C-52 -44 38 -50 50 -24 C58 -4 40 14 10 12 C-10 10 -20 18 -38 15 C-52 12 -52 -4 -52 -18 Z', 'chip', 'ink', 2.6)
        + P(S, 'M-48 -4 C-74 -10 -86 12 -70 24 C-62 30 -52 24 -44 12 Z', 'chip', 'ink', 2.6)
        + P(S, 'M-8 24 C-14 50 20 62 36 46 C46 32 30 18 12 20 C2 21 -4 21 -8 24 Z', 'chip', 'ink', 2.6)
        + P(S, 'M-36 -14 C-30 -34 24 -36 34 -20 C38 -8 24 2 6 2 C-14 2 -36 4 -36 -14 Z', 'paper', 'muted', 1, ';stroke-dasharray:2 3')
        + P(S, 'M-70 25 Q-58 62 -12 48', 'none', 'muted', 2.6) + '</g>';
      const [nx, ny] = rot([-36, 38]);
      const bas2 = pron;
      s += EL(S, nx, ny, bas2 ? 12 + 1.5 * pu : 9.5, bas2 ? 7 - 1.5 * pu : 9.5, 'warn', bas2 ? 'crit' : 'warn', 2) + S.daire(nx, ny, 2.2, { dolgu: 'paper', renk: 'paper', w: 0 });
      // Kol tahtası ve ped
      s += P(S, `M${cx - 150} ${tahtaY} H${cx + 150} V${tahtaY + 18} H${cx - 150} Z`, 'line', 'muted', 1.6)
        + P(S, `M${cx - 150} ${tahtaY - 4} H${cx + 150}`, 'none', 'accent', 4);
      s += S.t(cx + (S.dar ? 0 : 150), tahtaY + (S.dar ? 38 : 40), 'Reposabrazos y acolchado', { a: S.dar ? 'middle' : 'end', c: 'k m' });
      if (bas2) for (const dx of [-16, 0, 16]) s += S.ok([ [nx + dx, tahtaY + 2], [nx + dx * 0.4, ny + 12 + 3 * pu] ], { renk: 'crit', w: 2.2 });
      // Etiketler: geniş ekranda poza göre sabit yerler, dar ekranda numara + lejant
      const Y = [
        { pt: [0, -26], ad: 'Húmero', pr: [-110, -72, 'end'], su: [110, 56] },
        { pt: [-64, 8], ad: 'Epicóndilo medial', pr: [-118, 34, 'end'], su: [112, -84] },
        { pt: [14, 38], ad: 'Olécranon', pr: [118, 4], su: [-118, -14, 'end'] },
        { pt: [-36, 38], ad: 'Nervio cubital', pr: [118, 56], su: [-60, -112, 'end'], renk: pron ? 'crit' : 'ok' },
      ];
      Y.forEach((e, i) => {
        const [x, y] = rot(e.pt);
        if (S.dar) {
          const [lx, ly] = rot(e.pt.map((v) => v * 1.0));
          s += S.daire(lx, ly, 10, { dolgu: 'paper', renk: e.renk || 'ink', w: 1.6 }) + S.t(lx, ly + 5, String(i + 1), { a: 'middle', c: 'k b', renk: e.renk });
          s += S.t(i % 2 ? 196 : 24, 372 + Math.floor(i / 2) * 26, `${i + 1} ${e.ad}`, { c: 'k b', renk: e.renk });
        } else {
          const q = pron ? e.pr : e.su;
          s += etiket(S, x, y, cx + q[0], cy + q[1], e.ad, { a: q[2], yrenk: e.renk });
        }
      });
      const kx = S.dar ? 180 : 490, ky = S.dar ? 300 : 70;
      s += cip(S, kx, ky, pron ? 'Túnel hacia el soporte' : 'Olécranon en el apoyo', pron ? 'crit-soft' : 'ok-soft', pron ? 'crit' : 'ok')
        + cip(S, kx, ky + 34, pron ? 'Compresión externa' : 'Nervio sin compresión', pron ? 'crit-soft' : 'ok-soft', pron ? 'crit' : 'ok');
      return s;
    },
    metin: (p) => (p.q === 'pron'
      ? 'Con el antebrazo en pronación, el túnel cubital mira hacia el reposabrazos y el nervio cubital puede sufrir presión externa. [[K7 s. 2343]] También se ha notificado neuropatía cubital en muchos pacientes en los que se documentó un acolchado adicional en el codo. [[K7 s. 2343]]'
      : 'Si el antebrazo se mantiene en supinación, este problema no aparece. [[K7 s. 2343]] En el dibujo, el corte gira y el túnel se aleja del reposabrazos (esquemático).'),
  });

  /* 11) Basıya açık yapılar: fibula başı, kompartman, göz küresi */
  VIZ.kl27b_temas = (el) => {
    // Bacak aksiyel kesiti (ön yukarıda, dış sağda): tibia, fibula, dört kompartman ve septumlar
    function bacak(S, cx, cy, o = {}) {
      const T = (x, y) => `${S.f(cx + x)} ${S.f(cy + y)}`;
      const sis = o.sis || 0;
      let s = EL(S, cx, cy, 94, 80, 'warn-soft', 'clin', 2, ';fill-opacity:.55');
      const on = `M${T(-20, -64)} L${T(-2, -24)} L${T(36, 0)} L${T(46, -4)} L${T(72, -46)} Q${T(36, -84)} ${T(-18, -76)} Z`;
      const dis = `M${T(50, -4)} L${T(72, -46)} Q${T(102, -2)} ${T(78, 40)} L${T(54, 16)} Q${T(58, 6)} ${T(50, -4)} Z`;
      const derin = `M${T(-46, -22)} L${T(-2, -22)} L${T(36, 4)} L${T(40, 16)} Q${T(-20, 36)} ${T(-46, -22)} Z`;
      const yuz = `M${T(-50, -20)} Q${T(-20, 40)} ${T(40, 18)} L${T(54, 18)} L${T(78, 42)} Q${T(10, 102)} ${T(-62, 50)} Q${T(-92, 10)} ${T(-56, -36)} Z`;
      const kr = sis > 0.55 ? 'crit' : 'clin';
      s += P(S, dis, 'clin-soft', 'clin', 1.6) + P(S, derin, 'clin-soft', 'clin', 1.6) + P(S, yuz, 'clin-soft', 'clin', 1.6);
      const k = 1 + 0.13 * sis;
      s += `<g transform="translate(${S.f(cx + 30)} ${S.f(cy - 40)}) scale(${k.toFixed(3)}) translate(${S.f(-cx - 30)} ${S.f(-cy + 40)})">`
        + P(S, on, o.on ? kr + '-soft' : 'clin-soft', o.on ? kr : 'clin', o.on ? 2.2 : 1.6)
        + S.daire(cx + 14, cy - 16, Math.max(1.5, 5 - 3.2 * sis), { dolgu: 'crit', renk: 'crit', w: 1 }) + '</g>';
      // Kemikler: kortikal kenar + ilik
      s += P(S, `M${T(-22, -68)} Q${T(-12, -60)} ${T(0, -26)} Q${T(-22, -14)} ${T(-50, -24)} Q${T(-38, -52)} ${T(-22, -68)} Z`, 'chip', 'ink', 2.6)
        + P(S, `M${T(-22, -54)} Q${T(-14, -44)} ${T(-10, -30)} Q${T(-24, -24)} ${T(-38, -28)} Q${T(-32, -44)} ${T(-22, -54)} Z`, 'paper', 'muted', 1, ';stroke-dasharray:2 3')
        + S.daire(cx + 46, cy + 6, 11, { dolgu: 'chip', renk: 'ink', w: 2.4 }) + S.daire(cx + 46, cy + 6, 5, { dolgu: 'paper', renk: 'muted', w: 0.8 });
      s += S.cizgi([ [cx - 2, cy - 24], [cx + 36, cy + 1] ], { renk: 'ink', w: 1.4 });
      return s;
    }
    function fibula(S, t) {
      const cx = S.dar ? 165 : 200, cy = S.dar ? 150 : 148, pu = 0.5 + 0.5 * Math.sin(t * 3);
      let s = bacak(S, cx, cy);
      // Ortak peroneal sinir fibula boynunu dıştan, deri altında sarar
      s += P(S, `M${cx + 40} ${cy + 40} Q${cx + 70} ${cy + 34} ${cx + 74} ${cy + 8} Q${cx + 74} ${cy - 14} ${cx + 62} ${cy - 22}`, 'none', 'warn', 6)
        + P(S, `M${cx + 40} ${cy + 40} Q${cx + 70} ${cy + 34} ${cx + 74} ${cy + 8} Q${cx + 74} ${cy - 14} ${cx + 62} ${cy - 22}`, 'none', 'crit', 1.2, ';stroke-dasharray:3 3');
      const bx = cx + 92 - 3 * pu;
      s += P(S, `M${bx} ${cy - 34} h30 v84 h-30 Z`, 'line', 'muted', 1.6);
      for (const dy of [-16, 8, 32]) s += S.ok([ [bx + 4, cy + dy], [cx + 80, cy + dy * 0.7] ], { renk: 'crit', w: 2.2 });
      s += etiket(S, cx - 26, cy - 50, cx - 70, cy - 98, 'Tibia', { a: 'end' }) + etiket(S, cx + 46, cy + 6, cx - 4, cy + 112, 'Cabeza del peroné', { a: 'end' })
        + etiket(S, cx + 72, cy + 24, S.dar ? cx + 52 : cx + 150, cy + 106, ['Nervio', 'peroneo común'], { a: S.dar ? 'middle' : undefined, renk: 'crit', yrenk: 'crit', dy: S.dar ? 22 : 5 })
        + S.t(bx + 38, cy + 10, S.dar ? '' : 'Pernera', { c: 'k b' });
      s += S.t(cx, cy - 92, 'anterior', { a: 'middle', c: 'k m' }) + S.t(cx + 100, cy - 92, 'lateral →', { a: 'middle', c: 'k m' });
      return s;
    }
    function komp(S, t) {
      const cx = S.dar ? 160 : 180, cy = S.dar ? 126 : 150, u = (Math.sin(t * 0.9 - 1.6) + 1) / 2;
      let s = bacak(S, cx, cy, { on: true, sis: u });
      s += etiket(S, cx + 34, cy - 44, cx + 70, cy - 98, 'Anterior', { yrenk: u > 0.55 ? 'crit' : undefined })
        + etiket(S, cx + 74, cy, cx + 112, cy - 30, 'Lateral') + etiket(S, cx + 4, cy + 6, cx - 70, cy + 104, 'Post. profundo', { a: 'end' })
        + etiket(S, cx + 30, cy + 56, cx + 76, cy + 104, 'Post. superficial') + etiket(S, cx - 26, cy - 50, cx - 76, cy - 96, 'Tibia', { a: 'end' });
      // Basınç göstergesi (şematik)
      const gx = S.dar ? 110 : 390, gy = S.dar ? 270 : 56, gh = S.dar ? 76 : 150, gw = 26;
      const bar = (x, v, r, ad) => P(S, `M${x} ${gy} h${gw} v${gh} h${-gw} Z`, 'paper', 'line', 1.4) + P(S, `M${x} ${gy + gh * (1 - v)} h${gw} V${gy + gh} h${-gw} Z`, r + '-soft', r, 1.6)
        + S.t(x + gw / 2, gy + gh + 22, ad, { a: 'middle', c: 'k b', lh: 16 });
      s += bar(gx, 0.25 + 0.6 * u, 'crit', ['Presión', 'compartimental']) + bar(gx + 110, 0.8 - 0.6 * u, 'ok', ['Perfusión', 'compartimental']);
      s += S.t(gx + 68, gy - 14, 'esquemático', { a: 'middle', c: 'k m' });
      return s;
    }
    function goz(S, t) {
      const cx = S.dar ? 200 : 250, cy = S.dar ? 150 : 145, pu = (Math.sin(t * 1.4) + 1) / 2, sk = 1 - 0.07 * pu;
      let s = `<g transform="translate(${cx} ${cy}) scale(${sk.toFixed(3)} 1)">`
        + S.daire(0, 0, 72, { dolgu: 'paper', renk: 'ink', w: 2.6 })
        + P(S, dilim(0, 0, 64, 69, 0.08, 0.42), pu > 0.5 ? 'line' : 'crit-soft', pu > 0.5 ? 'muted' : 'crit', 1.4)
        + P(S, 'M-62 -34 Q-92 0 -62 34', 'basic-soft', 'basic', 2)
        + EL(S, -44, 0, 12, 24, 'basic-soft', 'basic', 1.6)
        + P(S, 'M-56 -30 L-52 -12 M-56 30 L-52 12', 'none', 'ink', 3) + '</g>';
      s += P(S, `M${cx + 66} ${cy - 10} L${cx + 140} ${cy - 16} L${cx + 140} ${cy + 16} L${cx + 66} ${cy + 10} Z`, 'warn-soft', 'warn', 1.6);
      const px = cx - 72 * sk - 28;
      s += P(S, `M${px - 30} ${cy - 70} Q${px + 6} ${cy - 66} ${px + 4} ${cy} Q${px + 6} ${cy + 66} ${px - 30} ${cy + 70} Z`, 'accent-soft', 'accent', 1.8);
      for (const dy of [-34, 0, 34]) s += S.ok([ [px - 18, cy + dy], [px + 8 + 6 * pu, cy + dy * 0.9] ], { renk: 'crit', w: 2.2 });
      s += etiket(S, cx + 40, cy - 52, cx + 96, cy - 92, 'Retina', { renk: 'crit', yrenk: 'crit' }) + etiket(S, cx + 110, cy, cx + (S.dar ? 120 : 150), cy + 46, ['Nervio', 'óptico'], { a: S.dar ? 'middle' : undefined, dy: S.dar ? 20 : 5 })
        + etiket(S, cx - 44, cy + 10, cx - 6, cy + 100, 'Cristalino') + etiket(S, cx - 80, cy - 26, cx - 70, cy - 98, 'Córnea')
        + S.t(px - 14, cy + 96, S.dar ? 'Presión' : 'Reposacabezas', { a: 'middle', c: 'k b', renk: 'accent' });
      return s;
    }
    const M = {
      fib: 'En litotomía, la presión continua sobre la cara lateral superior del peroné pone en peligro el nervio peroneo común. [[K7 s. 2346]] En decúbito lateral, proteja también de la presión continua el nervio superficial que rodea el peroné en la pierna. [[K7 s. 2346]]',
      komp: 'En litotomía, valore tanto la presión externa como la presión de perfusión para prevenir el síndrome compartimental de la extremidad. [[K7 s. 2346]] Al subir la presión compartimental, la perfusión desciende; el indicador es esquemático.',
      goz: 'En el paciente en prono, cerrar los párpados con cinta o lubricar el ojo previene la abrasión corneal. [[K7 s. 2346]] En posición prona y sentada, la presión externa sobre el globo ocular puede causar isquemia retiniana; controle la presión. [[K7 s. 2346]]',
    };
    return SEKIL.sahne(el, {
      baslik: 'Tres estructuras expuestas a la presión', vb: [600, 290], vbDar: [360, 400], hareket: true, sure: 7,
      secenek: { id: 'y', ad: 'Estructura', liste: [{ d: 'fib', ad: 'Cabeza del peroné' }, { d: 'komp', ad: 'Presión' }, { d: 'goz', ad: 'Globo ocular' }] },
      ciz: (S, t, p) => (p.y === 'fib' ? fibula(S, t) : p.y === 'komp' ? komp(S, t) : goz(S, t)),
      metin: (p) => M[p.y],
    });
  };

  /* 12) Lateral dekübitusta göğüs rulosu (GPT Image) */
  VIZ.kl27b_pozisyon = (el) => SEKIL.cizim(el, {
    baslik: 'Soporte torácico en decúbito lateral',
    giris: 'Toque el número o el nombre: ubicación del rodillo y zonas protegidas. [[K7 s. 2344]]',
    gorunumler: [{ ad: 'Vista posterior', resim: '../img/klinik/27b-pozisyon.webp', en: 1024, boy: 525, noktalar: [
      { x: 515, y: 407, ad: 'Rodillo torácico', metin: 'El rodillo debe quedar caudal a la axila, bajo la caja torácica. [[K7 s. 2344]] Colocarlo directamente en la axila puede comprimir el plexo braquial. [[K7 s. 2344]]' },
      { x: 313, y: 370, ad: 'Hombro inferior', metin: 'El soporte se elige con un tamaño que alivie la presión de la cama sobre el hombro inferior. [[K7 s. 2344]] La posición final se comprueba antes de colocar los paños. [[K7 s. 2344]]' },
      { x: 235, y: 233, ad: 'Cabeza y cuello', metin: 'En la mayoría de los pacientes, la cabeza y el cuello deben mantenerse en posición neutra. [[K7 s. 2344]] El estiramiento y la presión directa en el cuello, el hombro o la axila pueden comprometer el plexo braquial. [[K7 s. 2346]]' },
    ] }],
  });

  /* 13–14) Resimler: Dirsek pronasyon/supinasyon & Litotomi (Gemini) */
  VIZ.kl27b_dirsek = (el) => SEKIL.cizim(el, {
    baslik: 'El nervio cubital en la pronación y supinación del antebrazo sobre el reposabrazos',
    giris: 'Con el antebrazo en pronación, el túnel cubital contacta directamente con el acolchado; en supinación, el codo descansa sobre el olécranon y el nervio queda lejos de la presión. [[K7 s. 2343]]',
    gorunumler: [
      {
        ad: 'Pronación · bajo presión', resim: '../img/klinik/27b-dirsek-pron.webp', en: 1024, boy: 683,
        noktalar: [
          { x: 332, y: 345, ad: '1. Epicóndilo medial', metin: 'El nervio cubital pasa por el túnel cubital, por detrás del epicóndilo medial; la figura del libro muestra que el nervio recibe presión externa en este túnel. [[K7 s. 2343]]' },
          { x: 318, y: 396, ad: '2. Nervio cubital (túnel cubital)', metin: 'Con el antebrazo en pronación, el túnel gira hacia el reposabrazos y el nervio queda expuesto a la presión externa. [[K7 s. 2343]]' },
          { x: 272, y: 362, ad: '3. Olécranon', metin: 'El olécranon, junto con el epicóndilo medial, delimita el túnel cubital; en pronación el túnel mira hacia el reposabrazos. [[K7 s. 2343]]' },
          { x: 560, y: 445, ad: '4. Acolchado del reposabrazos', metin: 'El acolchado por sí solo no basta; se ha observado neuropatía cubital incluso en pacientes con acolchado adicional documentado en el codo. [[K7 s. 2343]]' },
          { x: 775, y: 385, ad: '5. Dirección de la palma (pronación)', metin: 'Con la palma hacia abajo (pronación), el túnel cubital mira hacia el reposabrazos y el nervio cubital queda expuesto a la presión externa. [[K7 s. 2343]]' }
        ]
      },
      {
        ad: 'Supinación · sin compresión', resim: '../img/klinik/27b-dirsek-sup.webp', en: 1024, boy: 683, kirp: [144, 180, 748, 358],
        noktalar: [
          { x: 282, y: 372, ad: '1. Epicóndilo medial', metin: 'En supinación, el túnel cubital se aleja del reposabrazos; el libro indica que esta posición evita el problema. [[K7 s. 2343]]' },
          { x: 323, y: 343, ad: '2. Nervio cubital (túnel cubital)', metin: 'La posición en supinación ayuda a evitar la presión externa directa sobre el nervio cubital en el túnel cubital. [[K7 s. 2343]]' },
          { x: 235, y: 361, ad: '3. Olécranon', metin: 'En supinación, el codo descansa sobre el olécranon y el nervio cubital queda lejos de la presión externa (esquemático). [[K7 s. 2343]]' },
          { x: 560, y: 438, ad: '4. Acolchado del reposabrazos', metin: 'La abducción en el reposabrazos no debe superar los 90° y el antebrazo debe apoyarse cómodamente en supinación. [[K7 s. 2343–2344]]' },
          { x: 732, y: 345, ad: '5. Dirección de la palma (supinación)', metin: 'Con la palma hacia arriba, la posición en el reposabrazos protege frente a la neuropatía cubital. [[K7 s. 2343]]' }
        ]
      }
    ]
  });

  VIZ.kl27b_litotomi = (el) => SEKIL.cizim(el, {
    baslik: 'Cabeza del peroné y nervio peroneo común en litotomía alta',
    giris: 'El contacto prolongado con el poste de la pernera o con un borde duro puede comprimir el nervio peroneo común en el cuello del peroné. [[K7 s. 2344]][[K7 s. 2346]]',
    gorunumler: [{
      ad: 'Vista lateral · litotomía', resim: '../img/klinik/27b-litotomi.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 374, y: 348, ad: '1. Cabeza del peroné', metin: 'La cabeza y el cuello del peroné, en la cara lateral proximal de la rodilla, deben acolcharse frente a la presión externa. [[K7 s. 2344]][[K7 s. 2346]]' },
        { x: 422, y: 326, ad: '2. Nervio peroneo común', metin: 'El nervio, que rodea superficialmente el cuello del peroné, se comprime con facilidad entre el hueso y el poste de la pernera; con más de 2 horas de litotomía el riesgo aumenta. [[K7 s. 2344]]' },
        { x: 405, y: 535, ad: '3. Poste de la pernera', metin: 'La posición final se evalúa antes de colocar los paños; no debe haber presión externa continua sobre la rodilla, el tobillo y el talón. [[K7 s. 2344]]' },
        { x: 278, y: 282, ad: '4. Rodilla (sin presión continua)', metin: 'Debe evitarse la presión externa continua sobre la rodilla, el tobillo y el talón. [[K7 s. 2344]]' },
        { x: 738, y: 372, ad: '5. Talón / tobillo', metin: 'Debe evitarse la presión externa continua sobre el tobillo y el talón, y estas zonas deben protegerse con acolchado adicional si es necesario. [[K7 s. 2344]]' },
        { x: 568, y: 386, ad: '6. Compart. de la pantorrilla', metin: 'En el síndrome compartimental hay que mantener la presión de perfusión y eliminar la presión externa; el libro menciona especialmente la litotomía. [[K7 s. 2346]]' }
      ]
    }]
  });
})();
