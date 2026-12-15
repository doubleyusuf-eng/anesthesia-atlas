(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  /* ortak küçük yardımcılar: yol, grup, Bezier, yumuşak geçiş */
  const yol = (S, d, dolgu, renk, w = 1.6, op = 1, kesik) =>
    `<path d="${d}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(renk || 'none')};stroke-width:${w};opacity:${op};stroke-linejoin:round;stroke-linecap:round${kesik ? ';stroke-dasharray:6 5' : ''}"/>`;
  const grup = (x, y, ic, ek = '') => `<g transform="translate(${x} ${y})${ek}">${ic}</g>`;
  const yum = (u) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
  const ara = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  const igne = (S, a, b, o = {}) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    const gobek = [a[0] - ux * 16, a[1] - uy * 16];
    return S.cizgi([gobek, a], { renk: o.renk || 'accent', w: 7, soluk: o.soluk })
      + S.cizgi([a, b], { renk: 'ink', w: 2.4, soluk: o.soluk, kesik: o.kesik });
  };

  function resim(el, id, dosya, baslik, boy, koordinatlar, giris) {
    return SEKIL.cizim(el, { baslik, giris,
      gorunumler: [{ ad: baslik, en: 1024, boy, resim: dosya,
        noktalar: koordinatlar.map(([x, y, ad], i) => ({ x, y, ad, metin: KL22C_OKUMA[id][i] })) }]
    });
  }
  VIZ.kl22c_oturus = el => SEKIL.cizim(el, {
    baslik: 'Flexión lumbar en sedestación y en decúbito lateral',
    giris: 'Compare cómo se abre la ventana de entrada entre las apófisis espinosas con la flexión en sedestación y en decúbito lateral. [[K7 s. 1817–1820]]',
    gorunumler: [
      {
        ad: 'Sentado', en: 1024, boy: 936, resim: '../img/klinik/22c-oturus.webp',
        noktalar: [
          { x: 300, y: 365, ad: 'Flexión lumbar', metin: KL22C_OKUMA.oturus[0] },
          { x: 535, y: 384, ad: 'Codo apoyado en el muslo', metin: KL22C_OKUMA.oturus[1] }
        ]
      },
      {
        ad: 'Decúbito lateral', en: 1024, boy: 687, resim: '../img/klinik/22c-yanyatis.webp',
        noktalar: [
          { x: 468, y: 410, ad: '1. Región lumbar redondeada (flexión)', metin: 'En la posición fetal la columna se flexiona y el contorno redondeado de la espalda lo muestra. La flexión amplía la ventana de acceso entre las apófisis adyacentes. [[K7 s. 1819–1820]]' },
          { x: 424, y: 194, ad: '2. Rodillas al pecho', metin: 'El paciente flexiona las rodillas y las lleva bien arriba, hacia el abdomen o el pecho: es la «posición fetal». [[K7 s. 1819]]' },
          { x: 850, y: 372, ad: '3. Apoyo del ayudante', metin: 'Con el apoyo de un ayudante, el paciente consigue adoptar y mantener la posición fetal y flexionar la columna al máximo. [[K7 s. 1819–1820]]' }
        ]
      }
    ]
  });
  VIZ.kl22c_giris = el => resim(el, 'giris', '../img/klinik/22c-giris.webp', 'Ventana paramediana, vista posterior', 683, [
    [510,277,'Apóf. espinosa sup.'], [613,429,'Lámina de la vértebra inferior'], [599,331,'Aguja paramediana']
  ], 'Examine la dirección de la aguja respecto a la línea media y su relación con la lámina inferior. [[K7 s. 1821–1823]]');
  VIZ.kl22c_uclar = el => resim(el, 'uclar', '../img/klinik/22c-uclar.webp', 'Puntas de agujas espinales', 512, [
    [759,95,'Quincke · punta cortante abierta'], [657,265,'Whitacre · orificio lateral'], [651,423,'Sprotte · orificio lateral largo']
  ], 'Compare el orificio terminal de la punta cortante con los orificios laterales de las puntas de lápiz. [[K7 s. 1824]]');

  /* ---------- Kemik teması: yandan/kesit + arkadan görünüm (K7 Şekil 45–18 ve s. 1821–1823) ---------- */
  VIZ.kl22c_temas = (el) => {
    const secenekler = ['L. media · superficial', 'L. media · profunda', 'Paramediana · superficial', 'Paramediana · profunda'];
    /* Orta hat, sagittal kesit: üstte cilt, solda sefal. Yerel alan 300 × 250. */
    const sagittal = (S, i, u) => {
      let s = S.t(150, -12, 'Línea media · corte lateral', { a: 'middle', c: 'b k' })
        + S.t(4, 18, 'Cefálico', { c: 'k m' }) + S.t(296, 18, 'Caudal', { a: 'end', c: 'k m' })
        + yol(S, 'M0 22H300V30H0Z', 'clin-soft', 'clin', 1)
        + yol(S, 'M0 30H300V58H0Z', 'warn-soft', 'none', 0, 0.5)
        + yol(S, 'M0 182H300V196H0Z', 'warn-soft', 'none', 0, 0.85)
        + yol(S, 'M0 196H300V232H0Z', 'basic-soft', 'basic', 1.6)
        + yol(S, 'M0 210Q150 205 300 212M0 220Q150 224 300 218', 'none', 'basic', 1, 0.6)
        + yol(S, 'M-4 240H130Q136 240 136 246V256H-4Z', 'warn-soft', 'muted', 1.4)
        + yol(S, 'M150 240H304V256H144V246Q144 240 150 240Z', 'warn-soft', 'muted', 1.4)
        + yol(S, 'M128 72Q118 110 116 150L170 150C195 130 225 100 250 84Z', 'ok-soft', 'none', 0, 0.95)
        + yol(S, 'M114 156H172V182H114Z', 'warn', 'none', 0, 0.8)
        + yol(S, 'M0 182L0 150C25 130 60 95 112 66Q128 62 130 74Q118 110 116 150L116 182Z', 'warn-soft', 'muted', 2)
        + yol(S, 'M170 182L170 150C195 130 230 95 282 66Q298 62 300 74L300 182Z', 'warn-soft', 'muted', 2)
        + yol(S, 'M100 66Q200 56 298 66', 'none', 'ok', 5, 0.9)
        + S.t(58, 172, 'Apófisis sup.', { a: 'middle', c: 'k' }) + S.t(240, 172, 'Apófisis inf.', { a: 'middle', c: 'k' })
        + S.t(143, 174, 'Lig. amarillo', { a: 'middle', c: 'k b' }) + S.t(6, 193, 'Epidural', { c: 'k' })
        + S.t(6, 228, 'Dura · LCR', { c: 'k' }) + S.t(256, 54, 'Ligs.', { c: 'k m' });
      const giris = [225, 24], temas = i === 0 ? [205, 118] : [117, 134], dogru = [150, 210];
      const a = yum(u / 0.42);
      if (u < 0.6) s += igne(S, giris, ara(giris, temas, a));
      else s += igne(S, giris, temas, { soluk: true }) + igne(S, giris, ara(giris, dogru, yum((u - 0.6) / 0.32)));
      if (u >= 0.42) s += S.daire(temas[0], temas[1], 7 + 2 * Math.sin(u * 40), { dolgu: 'crit-soft', renk: 'crit', w: 2 })
        + S.t(temas[0] + (i === 0 ? 12 : -12), temas[1] + 4, i === 0 ? 'superficial' : 'derin', { a: i === 0 ? 'start' : 'end', c: 'k b', renk: 'crit' });
      if (u >= 0.92) s += S.t(dogru[0] + 12, dogru[1] + 4, 'flujo libre de LCR', { c: 'k b', renk: 'basic' });
      return s;
    };
    /* Paramedian, aksiyel kesit: üstte arka (cilt). Medial lamina yüzeysel, lateral lamina derin. */
    const aksiyel = (S, i, u) => {
      const sag = 'M150 44L158 50L159 100L205 148L268 136Q284 140 280 152L212 164L206 190L190 190L188 174L152 130';
      const sol = 'L148 130L112 174L110 190L94 190L88 164L20 152Q16 140 32 136L95 148L141 100L142 50Z';
      let s = S.t(150, -12, 'Paramediana · corte axial', { a: 'middle', c: 'b k' })
        + yol(S, 'M0 22H300V30H0Z', 'clin-soft', 'clin', 1)
        + yol(S, 'M0 30H300V46H0Z', 'warn-soft', 'none', 0, 0.5)
        + yol(S, 'M162 46Q240 44 284 120L206 146L160 100Z', 'crit-soft', 'none', 0, 0.55)
        + yol(S, 'M138 46Q60 44 16 120L94 146L140 100Z', 'crit-soft', 'none', 0, 0.55)
        + `<ellipse cx="150" cy="216" rx="74" ry="30" style="fill:${S.renk('warn-soft')};stroke:${S.renk('muted')};stroke-width:2"/>`
        + yol(S, sag + sol, 'warn-soft', 'muted', 2)
        + yol(S, 'M154 133L186 171M146 133L114 171', 'none', 'warn', 5, 0.9)
        + `<circle cx="150" cy="160" r="19" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.8"/>`
        + S.t(150, 165, 'LCR', { a: 'middle', c: 'k b', renk: 'basic' })
        + S.t(246, 84, 'Músc.', { a: 'middle', c: 'k m' }) + S.t(150, 222, 'Cuerpo', { a: 'middle', c: 'k m' })
        + S.t(58, 176, 'Lámina', { a: 'middle', c: 'k' });
      const giris = [215, 24], temas = i === 2 ? [172, 118] : [200, 143];
      s += yol(S, 'M215 24V64', 'none', 'muted', 1.2, 1, true)
        + yol(S, `M215 54A30 30 0 0 1 ${i === 2 ? 202 : 211} 51`, 'none', 'accent', 2)
        + S.t(224, 52, '10–25°', { c: 'k b', renk: 'accent' });
      s += igne(S, giris, ara(giris, temas, yum(u / 0.42)));
      if (u >= 0.42) s += S.daire(temas[0], temas[1], 7 + 2 * Math.sin(u * 40), { dolgu: 'crit-soft', renk: 'crit', w: 2 })
        + S.t(i === 2 ? 98 : 232, i === 2 ? 98 : 128, i === 2 ? 'medial · superficial' : 'lateral · profundo', { a: 'middle', c: 'k b', renk: 'crit' });
      if (u >= 0.6) {
        const v = yum((u - 0.6) / 0.3), yon = i === 2 ? 1 : -1;
        s += S.ok([ [temas[0], temas[1] - 12], [temas[0] + yon * 26 * v + 0.01, temas[1] - 12 - 4 * v] ], { renk: 'ok', w: 3 });
      }
      return s;
    };
    /* Arkadan görünüm: iki lomber vertebra, interlaminar pencere, giriş ve temas yeri. */
    const arka = (S, i, u) => {
      let s = S.t(150, -12, 'Vista posterior', { a: 'middle', c: 'b k' })
        + yol(S, 'M96 100H204V158H96Z', 'warn', 'none', 0, 0.5)
        + yol(S, 'M62 44L14 40Q6 48 14 56L60 62ZM238 44L286 40Q294 48 286 56L240 62Z', 'warn-soft', 'muted', 1.8)
        + yol(S, 'M58 176L12 172Q4 180 12 188L56 194ZM242 176L288 172Q296 180 288 188L244 194Z', 'warn-soft', 'muted', 1.8)
        + yol(S, 'M66 30L234 30L242 64Q226 98 192 106Q172 110 162 104L150 112L138 104Q128 110 108 106Q74 98 58 64Z', 'warn-soft', 'muted', 2)
        + yol(S, 'M60 160Q92 146 128 150L150 142L172 150Q208 146 240 160L244 214L56 214Z', 'warn-soft', 'muted', 2)
        + yol(S, 'M150 14Q166 26 163 62Q160 96 150 114Q140 96 137 62Q134 26 150 14Z', 'line', 'muted', 2)
        + yol(S, 'M150 140Q166 152 163 186Q160 216 150 236Q140 216 137 186Q134 152 150 140Z', 'line', 'muted', 2)
        + S.t(118, 130, 'Lig. amarillo', { a: 'middle', c: 'k' }) + S.t(92, 204, 'Lámina inf.', { a: 'middle', c: 'k' })
        + S.t(206, 62, 'Lámina sup.', { a: 'middle', c: 'k' });
      const orta_ = i < 2;
      const giris = orta_ ? [150, 127] : [204, 112];
      const temas = [ [150, 146], [150, 110], [170, 162], [214, 178] ][i];
      const hedef = [ [150, 124], [150, 132], [180, 126], [174, 168] ][i];
      /* vurgulanan kemik bölgesi */
      const vurgu = [
        '<ellipse cx="150" cy="156" rx="13" ry="14"/>', '<ellipse cx="150" cy="100" rx="13" ry="14"/>',
        '<ellipse cx="172" cy="164" rx="15" ry="11"/>', '<ellipse cx="216" cy="180" rx="20" ry="14"/>'][i]
        .replace('/>', ` style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1.6;stroke-dasharray:4 3;opacity:${u >= 0.42 ? 1 : 0.35}"/>`);
      s += vurgu;
      if (!orta_) s += S.cizgi([ [150, 112], [204, 112] ], { renk: 'accent', w: 1.4, kesik: true })
        + S.t(177, 106, '2 cm', { a: 'middle', c: 'k b', renk: 'accent' });
      if (i === 1) s += `<ellipse cx="118" cy="98" rx="16" ry="10" style="fill:none;stroke:${S.renk('crit')};stroke-width:1.4;stroke-dasharray:4 3"/>`
        + S.t(98, 82, 'o lámina', { a: 'end', c: 'k', renk: 'crit' });
      s += S.daire(giris[0], giris[1], 5, { dolgu: 'accent', renk: 'paper', w: 1.5 });
      s += S.cizgi([giris, ara(giris, temas, yum(u / 0.42))], { renk: 'ink', w: 2.4 });
      if (u >= 0.42) s += S.daire(temas[0], temas[1], 5, { dolgu: 'crit', renk: 'paper', w: 1.5 });
      if (u >= 0.6) {
        const v = yum((u - 0.6) / 0.3);
        s += S.ok([temas, ara(temas, hedef, v)], { renk: 'ok', w: 3 });
        if (v > 0.95) s += S.t(150, 252, ['hacia la cabeza', 'comprobar la línea media, cambiar la dirección', 'hacia arriba, algo lateral', 'hacia la línea media, algo craneal'][i], { a: 'middle', c: 'k b', renk: 'ok' });
      }
      return s;
    };
    return SEKIL.sahne(el, {
      baslik: 'Profundidad del contacto óseo y dirección de la corrección', vb: [640, 300], vbDar: [360, 590], hareket: true, sure: 6,
      secenek: { id: 'durum', ad: 'Entrada y contacto', liste: secenekler.map((ad, k) => ({ ad, d: String(k) })) },
      ciz: (S, t, p) => {
        const i = Number(p.durum), u = Math.min(1, t / 6);
        const A = (i < 2 ? sagittal : aksiyel)(S, i, u), B = arka(S, i, u);
        return S.dar ? grup(30, 34, A) + grup(30, 330, B) : grup(10, 36, A) + grup(330, 36, B);
      },
      metin: p => KL22C_OKUMA.temas[Number(p.durum)]
    });
  };

  /* ---------- Barisite: aynı eğimde üç çözelti (K7 s. 1826) ---------- */
  VIZ.kl22c_barisite = (el) => SEKIL.sahne(el, {
    baslik: 'Extensión según la posición y la densidad de la solución', vb: [640, 300], vbDar: [360, 470], hareket: true, sure: 6,
    secenek: { id: 'durum', ad: 'Posición', liste: ['Cabeza abajo', 'Cabeza arriba', 'Lateral'].map((ad, k) => ({ ad, d: String(k) })) },
    ciz: (S, t, p) => {
      const i = Number(p.durum), u = yum(t / 4.5);
      const dar = S.dar, L = dar ? 250 : 360, cx = dar ? 180 : 366;
      const egim = [-12, 12, 0][i], rad = egim * Math.PI / 180;
      const cozelti = [
        { ad: 'Hiperbárica', not: 'más densa que el LCR', renk: 'clin', yon: 1 },
        { ad: 'Isobárica', not: 'densidad ≈ la del LCR', renk: 'ok', yon: 0 },
        { ad: 'Hipobárica', not: 'menos densa que el LCR', renk: 'accent', yon: -1 }];
      let s = '';
      /* yerçekimi oku */
      const gx = dar ? 336 : 626;
      s += S.ok([ [gx, dar ? 8 : 30], [gx, dar ? 50 : 86] ], { renk: 'muted', w: 2.5 }) + S.t(gx - 8, dar ? 34 : 64, 'g', { a: 'end', c: 'b', renk: 'muted' });
      cozelti.forEach((c, k) => {
        const cy = dar ? 96 + k * 140 : 58 + k * 94;
        const rot = (x, y) => [cx + x * Math.cos(rad) - y * Math.sin(rad), cy + x * Math.sin(rad) + y * Math.cos(rad)];
        /* ilaç konumu: s0 enjeksiyon (lomber), yerçekimine göre ilerler */
        const s0 = L * 0.18;
        let px = s0, py = 0, rx = 16, ry = 9;
        if (i < 2) {
          const asagi = i === 0 ? -1 : 1; /* baş aşağıda (−) ya da ayak aşağıda (+) */
          px = s0 + c.yon * asagi * u * L * (i === 0 ? 0.52 : 0.25);
          rx = 16 + 22 * u * Math.abs(c.yon) + 6 * u;
        } else {
          py = c.yon * 8 * u; rx = 16 + 30 * u * Math.abs(c.yon) + 6 * u; ry = 9 - 3 * u * Math.abs(c.yon);
        }
        const sinir = L / 2 - rx - 3; px = Math.max(-sinir, Math.min(sinir, px));
        const kokler = Array.from({ length: 9 }, (_, n) => -L / 2 + 40 + n * (L - 80) / 8)
          .map(x => `<path d="M${x - 8} -13Q${x} -9 ${x + 8} -13M${x - 8} 13Q${x} 9 ${x + 8} 13" style="fill:none;stroke:${S.renk('basic')};stroke-width:1.4;opacity:.7"/>`).join('');
        const ic = `<rect x="${-L / 2}" y="-15" width="${L}" height="30" rx="15" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:2"/>`
          + kokler
          + `<path d="M${s0} -26V-15" style="stroke:${S.renk('ink')};stroke-width:2"/>`
          + `<ellipse cx="${S.f(px)}" cy="${S.f(py)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(c.renk)};opacity:.78"/>`;
        s += `<g transform="translate(${cx} ${cy}) rotate(${egim})">${ic}</g>`;
        const bas = rot(-L / 2 - 6, 0), ayak = rot(L / 2 + 6, 0);
        if (dar) {
          s += S.t(14, cy - 56, c.ad, { c: 'b', renk: c.renk }) + S.t(132, cy - 56, c.not, { c: 'k m' });
          s += S.t(bas[0] + 18, bas[1] + 5, 'Cabeza', { c: 'k m' }) + S.t(ayak[0] - 18, ayak[1] + 5, 'Pies', { a: 'end', c: 'k m' });
        } else {
          s += S.t(18, cy - 4, c.ad, { c: 'b', renk: c.renk }) + S.t(18, cy + 15, c.not, { c: 'k m' });
          s += S.t(bas[0] - 4, bas[1] + 5, 'Cabeza', { a: 'end', c: 'k m' }) + S.t(ayak[0] + 4, ayak[1] + 5, 'Pies', { c: 'k m' });
        }
        if (i === 2) {
          const ust = rot(-L * 0.22, -22), alt = rot(-L * 0.22, 30);
          s += S.t(ust[0], ust[1], 'lado superior', { a: 'middle', c: 'k m' }) + S.t(alt[0], alt[1], 'lado inferior', { a: 'middle', c: 'k m' });
        }
        if (k === 0) { const e = rot(s0, -30); s += S.t(e[0], e[1], 'inyección', { a: 'middle', c: 'k' }); }
      });
      return s;
    },
    metin: p => KL22C_OKUMA.barisite[Number(p.durum)]
  });

  /* ---------- Mepivakain: doz – düzey – süre (K7 Tablo 45–4, s. 1830) ---------- */
  VIZ.kl22c_sure = (el) => {
    const tablo = [ { doz: 30, alt: 1, ust: 2, duzey: 'T9' }, { doz: 45, alt: 1.5, ust: 3, duzey: 'T6' }, { doz: 60, alt: 2, ust: 3.5, duzey: 'T5' } ];
    const sec = (p) => tablo.findIndex(r => r.doz === p.doz);
    return SEKIL.grafik(el, {
      baslik: 'Mepivacaína al 1,5% sola: dosis, nivel sensitivo y duración', vb: [640, 330], vbDar: [380, 380],
      x: { min: 20, max: 70, ad: 'Dosis de mepivacaína (mg)', adimlar: [30, 45, 60] },
      y: { min: 0, max: 4.5, ad: 'Duración notificada (h)', adimlar: [0, 1, 2, 3, 4] },
      param: [{ id: 'doz', ad: 'Dosis', min: 30, max: 60, adim: 15, deger: 45, birim: 'mg' }],
      ek: (S, p, X, Y) => {
        const k = sec(p), gen = S.dar ? 30 : 44;
        let s = '';
        tablo.forEach((r, n) => {
          const on = n === k, x = X(r.doz);
          s += `<rect x="${S.f(x - gen / 2)}" y="${S.f(Y(r.ust))}" width="${gen}" height="${S.f(Y(r.alt) - Y(r.ust))}" rx="8" style="fill:${S.renk(on ? 'accent' : 'accent-soft')};stroke:${S.renk('accent')};stroke-width:1.6;opacity:${on ? 0.9 : 0.7}"/>`
            + S.rozet(x, Y(r.ust) - 18, r.duzey, { dolgu: on ? 'clin-soft' : 'paper', renk: on ? 'clin' : 'line' });
          if (on) s += S.t(x + gen / 2 + 6, Y(r.ust) + 5, String(r.ust).replace('.', ',') + ' h', { c: 'k b' })
            + S.t(x + gen / 2 + 6, Y(r.alt) + 5, String(r.alt).replace('.', ',') + ' h', { c: 'k b' });
        });
        /* her 15 mg: derlenme basamakları ≈20–30 dk kayar */
        const yy = Y(0.45);
        s += S.ok([ [X(30) + gen / 2 + 4, yy], [X(45) - gen / 2 - 4, yy] ], { renk: 'clin', w: 2, cift: true })
          + S.ok([ [X(45) + gen / 2 + 4, yy], [X(60) - gen / 2 - 4, yy] ], { renk: 'clin', w: 2, cift: true })
          + S.t((X(30) + X(45)) / 2, yy - 9, S.dar ? 'recuperación 20–30 min' : '±15 mg: recuperación ≈ 20–30 min', { a: 'middle', c: 'k b', renk: 'clin' });
        return s;
      },
      okuma: (p) => KL22C_OKUMA.sure[Math.max(0, sec(p))]
    });
  };

  /* ---------- Hiperbarik ilaç ve pozisyon: omurga eğrisi boyunca yayılım (K7 Şekil 45–20, s. 1827–1831) ---------- */
  VIZ.kl22c_hedef = (el) => {
    /* sırtüstü omurga kanalı (baş solda, yukarısı tavan): servikal ve lomber lordoz yukarı, torakal kifoz aşağı */
    const K = [ [0, 66, 'C2'], [70, 80, 'C7'], [150, 112, 'T4'], [190, 122, 'T6'], [230, 120, 'T8'],
      [310, 94, 'T12'], [380, 64, 'L3'], [430, 72, 'L5'], [480, 100, 'S2'], [510, 116, 'S5'] ];
    const yK = (x) => {
      for (let n = 0; n < K.length - 1; n++) if (x <= K[n + 1][0]) {
        const w = (1 - Math.cos(Math.PI * (x - K[n][0]) / (K[n + 1][0] - K[n][0]))) / 2;
        return K[n][1] + (K[n + 1][1] - K[n][1]) * w;
      }
      return K[K.length - 1][1];
    };
    const ornek = (x1, x2, T) => { const r = []; for (let x = x1; x <= x2 + 0.01; x += 4) r.push(T(x, yK(x))); return r; };
    return SEKIL.sahne(el, {
      baslik: 'Adónde va el fármaco hiperbárico', vb: [640, 320], vbDar: [360, 520], hareket: true, sure: 7,
      secenek: { id: 'durum', ad: 'Objetivo', liste: ['Bloqueo en silla de montar', 'Extensión cefálica', 'Bloqueo unilateral'].map((ad, k) => ({ ad, d: String(k) })) },
      ciz: (S, t, p) => {
        const i = Number(p.durum), u = yum(t / 5.5), dar = S.dar;
        let s = '';
        const zaman = ['Inyección en sedestación · permanece sentado 3–5 min', 'Inyección en sedestación · decúbito supino inmediato', 'Lateral · lado quirúrgico abajo · ≈5 min'][i];
        s += S.t(dar ? 180 : 320, 22, zaman, { a: 'middle', c: 'b k' });
        const gx = dar ? 340 : 620;
        s += S.ok([ [gx, 40], [gx, 92] ], { renk: 'muted', w: 2.5 }) + S.t(gx - 8, 72, 'g', { a: 'end', c: 'b', renk: 'muted' });
        /* süre çubuğu */
        const bx = dar ? 30 : 40, bw = dar ? 280 : 200, by = dar ? 500 : 302;
        s += S.cizgi([ [bx, by], [bx + bw, by] ], { renk: 'line', w: 6 }) + S.cizgi([ [bx, by], [bx + bw * Math.max(0.01, u), by] ], { renk: 'clin', w: 6 })
          + S.t(bx + bw + 8, by + 5, i === 1 ? 'de inmediato' : (i === 0 ? '3–5 min' : '≈5 min'), { c: 'k m' });
        if (i === 2) {
          /* aksiyel kesit: dural kese ve kauda ekuina, alt taraf ameliyat tarafı */
          const cx = dar ? 180 : 320, cy = dar ? 250 : 158, r = dar ? 110 : 88;
          const dolu = 0.08 + 0.37 * u, sy = cy + r - 2 * r * dolu;
          s += `<defs><clipPath id="kl22c-kese"><circle cx="${cx}" cy="${cy}" r="${r - 3}"/></clipPath></defs>`
            + `<circle cx="${cx}" cy="${cy}" r="${r + 14}" style="fill:${S.renk('warn-soft')};opacity:.6"/>`
            + `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r}" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:2.4"/>`
            + `<rect x="${cx - r}" y="${S.f(sy)}" width="${2 * r}" height="${S.f(cy + r - sy)}" clip-path="url(#kl22c-kese)" style="fill:${S.renk('clin')};opacity:.55"/>`;
          /* kökler: iki yanda düzenli demet */
          for (let n = 0; n < 14; n++) {
            const yan = n < 7 ? -1 : 1, m = n % 7;
            const x = cx + yan * (r * 0.32 + (m % 2) * r * 0.2), y = cy - r * 0.6 + m * r * 0.2;
            const ic = y > sy;
            s += `<circle cx="${S.f(x)}" cy="${S.f(y)}" r="${dar ? 8 : 7}" style="fill:${S.renk(ic ? 'clin' : 'paper')};stroke:${S.renk(ic ? 'clin' : 'basic')};stroke-width:1.6"/>`;
          }
          s += S.t(cx, cy - r - 22, 'Lado superior', { a: 'middle', c: 'k b' })
            + S.t(cx, cy + r + 28, 'Lado inferior · lado quirúrgico', { a: 'middle', c: 'k b', renk: 'clin' })
            + S.t(cx + r + 22, cy + 4, 'raíz', { c: 'k m' })
            + S.t(dar ? 30 : cx - r - 30, dar ? cy - r - 46 : cy + 4, 'Saco dural · axial', { a: dar ? 'start' : 'end', c: 'k m' });
          return s;
        }
        let T, eksen;
        if (i === 1) {
          const ox = dar ? 24 : 64, oy = dar ? 190 : 70, k = dar ? 0.61 : 1;
          T = (x, y) => [ox + x * k, oy + (y - 60) * (dar ? 1.4 : 1.6)];
          eksen = 'yatay';
          s += S.cizgi([ [ox - 10, oy + 180], [ox + 520 * k, oy + 180] ], { renk: 'line', w: 3 })
            + S.t(ox, oy + 198, 'Decúbito supino · mesa', { c: 'k m' });
        } else {
          const ox = dar ? 150 : 300, oy = dar ? 60 : 48, k = dar ? 0.8 : 0.47;
          T = (x, y) => [ox + (y - 90) * 0.9, oy + x * k];
          eksen = 'dikey';
        }
        const kanal = ornek(0, 510, T);
        /* omur gövdeleri: kanalın ön yüzünde sürekli bant + disk aralıkları */
        const normal = (x) => {
          const a = T(x, yK(x)), b = T(x + 3, yK(x + 3)), dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
          return [a, eksen === 'yatay' ? [dy / L, -dx / L] : [-dy / L, dx / L]];
        };
        const bant = [];
        for (let x = 0; x <= 506; x += 4) { const [a, n] = normal(x); bant.push([a[0] + n[0] * 22, a[1] + n[1] * 22]); }
        s += S.cizgi(bant, { renk: 'muted', w: 17 }) + S.cizgi(bant, { renk: 'warn-soft', w: 14 });
        for (let x = 21; x < 500; x += 21) {
          const [a, n] = normal(x);
          s += S.cizgi([ [a[0] + n[0] * 14, a[1] + n[1] * 14], [a[0] + n[0] * 30, a[1] + n[1] * 30] ], { renk: 'muted', w: 3 });
        }
        s += S.cizgi(kanal, { renk: 'basic', w: 22 }) + S.cizgi(kanal, { renk: 'basic-soft', w: 17 });
        /* ilaç */
        const baslangic = 400;
        let parcalar;
        if (i === 0) parcalar = [ [baslangic - 8, baslangic + (510 - baslangic) * u] ];
        else parcalar = [ [baslangic - (baslangic - 170) * u, baslangic + 8], [baslangic, baslangic + (510 - baslangic) * u] ];
        parcalar.forEach(([a, b]) => { s += S.cizgi(ornek(Math.max(0, a), Math.min(510, b), T), { renk: 'clin', w: 11 }); });
        if (i === 1 && u > 0.6) {
          const op = yum((u - 0.6) / 0.3);
          const h1 = T(150, yK(150)), h2 = T(250, yK(250));
          s += `<g style="opacity:${S.f(op)}">` + S.cizgi([ [h1[0], h1[1] + 38], [h1[0], h1[1] + 46], [h2[0], h2[1] + 46], [h2[0], h2[1] + 38] ], { renk: 'clin', w: 2 })
            + S.t((h1[0] + h2[0]) / 2, h1[1] + 66, dar ? 'T4–T8 · más bajo T5–T7' : 'Acumulación en T4–T8 · punto más bajo habitual en T5–T7', { a: 'middle', c: 'k b', renk: 'clin' }) + '</g>';
        }
        if (i === 0 && u > 0.6) {
          const a = T(410, yK(410)), b = T(510, yK(510));
          s += S.cizgi([ [a[0] - 40, a[1]], [a[0] - 48, a[1]], [b[0] - 48, b[1]], [b[0] - 40, b[1]] ], { renk: 'clin', w: 2 })
            + S.t(Math.min(a[0], b[0]) - 56, (a[1] + b[1]) / 2 - 4, ['Raíces lumbares bajas +', 'sacras'], { a: 'end', c: 'k b', renk: 'clin' });
        }
        /* düzey etiketleri */
        K.forEach(([x, y, ad]) => {
          if ((dar && i === 1 && ['T6', 'L5', 'S5'].includes(ad)) || (i === 0 && ad === 'L3')) return;
          const q = T(x, y);
          s += eksen === 'yatay' ? S.t(q[0], q[1] + 28, ad, { a: 'middle', c: 'k m' }) : S.t(q[0] + 18, q[1] + 5, ad, { c: 'k m' });
        });
        const e = T(baslangic, yK(baslangic));
        s += eksen === 'yatay'
          ? S.cizgi([ [e[0], e[1] - 40], [e[0], e[1] - 12] ], { renk: 'ink', w: 2 }) + S.t(e[0] + 6, e[1] - 34, 'L3–L4', { c: 'k b' })
          : S.cizgi([ [e[0] + 12, e[1]], [e[0] + 44, e[1]] ], { renk: 'ink', w: 2 }) + S.t(e[0] + 50, e[1] + 5, 'inyección (L3–L4)', { c: 'k b' });
        return s;
      },
      metin: p => KL22C_OKUMA.hedef[Number(p.durum)]
    });
  };
})();
