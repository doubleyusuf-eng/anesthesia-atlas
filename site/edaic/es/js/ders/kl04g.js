(function () {
  'use strict';
  const VIZ = window.VIZ;
  const D = (id, ad) => KL04G_DALLAR[id].find((r) => r[0] === ad);

  /* ---------- ortak çizim yardımcıları ---------- */
  const yol = (S, d, dolgu, cizgi, w = 1.6, op = 1, kesik = false) =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:${w};opacity:${op};stroke-linejoin:round;stroke-linecap:round${kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const grup = (x, y, ic) => `<g transform="translate(${x} ${y})">${ic}</g>`;
  function cr(pts, n = 10) {
    if (pts.length < 3) return pts;
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
      }
    }
    out.push(pts[pts.length - 1]);
    return out;
  }
  function kismi(pts, u) {
    const L = [0];
    for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const s = Math.max(0, Math.min(1, u)) * L[L.length - 1], out = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      if (L[i] <= s) { out.push(pts[i]); continue; }
      const k = (s - L[i - 1]) / (L[i] - L[i - 1] || 1);
      out.push([pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k]);
      break;
    }
    return out;
  }
  const damar = (S, pts, renk, w) => S.cizgi(pts, { renk, w }) + S.cizgi(pts, { renk: renk + '-soft', w: Math.max(1, w - 3.4) });
  const kateter = (S, pts, o = {}) => S.cizgi(pts, { renk: 'paper', w: (o.w || 3) + 2.4 }) + S.cizgi(pts, { renk: o.renk || 'clin', w: o.w || 3, kesik: o.kesik });
  /* sağdaki ya da alttaki bilgi sütunu: [renk, etiket, değer(satır dizisi)] */
  function sutun(S, x, y, baslik, satirlar) {
    let s = S.t(x, y, baslik, { c: 'b', renk: 'accent' }), yy = y + 30;
    satirlar.forEach(([renk, ad, deger]) => {
      const sat = Array.isArray(deger) ? deger : [deger];
      s += S.daire(x + 6, yy - 5, 5, { dolgu: renk, renk: renk }) + S.t(x + 18, yy, ad, { c: 'k m' })
        + S.t(x + 18, yy + 19, sat, { c: 'b k', lh: 17 });
      yy += 30 + sat.length * 17;
    });
    return s;
  }
  const simsek = (S, x, y, renk = 'warn') => yol(S, `M${x + 3} ${y - 16}L${x - 6} ${y + 1}H${x + 1}L${x - 3} ${y + 16}L${x + 8} ${y - 3}H${x + 1}Z`, renk, 'paper', 1.2);

  /* ---------- kalp: önden şematik kesit (yerel çerçeve ≈ 340 × 390) ---------- */
  const AORT = cr([[182, 176], [162, 142], [150, 104], [152, 64], [174, 34], [222, 22], [266, 36], [288, 78], [292, 130], [292, 230], [292, 330]]);
  const AKSILLER = cr([[178, 30], [160, 14], [120, 7], [62, 10], [20, 26]]);
  function kalp(S, o = {}) {
    let s = '';
    s += damar(S, [[96, 30], [98, 104]], 'basic', 20) + damar(S, [[98, 176], [98, 330]], 'basic', 20);
    s += yol(S, 'M58 118C52 92 92 82 128 92C160 82 196 84 222 88C254 86 270 104 266 136C270 186 256 244 224 296C168 282 112 252 84 208C66 184 56 150 58 118Z', 'warn-soft', 'warn', 1.6);
    s += yol(S, 'M70 120C70 102 100 96 128 104L134 170C114 182 84 178 74 160Z', 'basic-soft', 'basic', 1.2);
    s += yol(S, 'M104 172L128 170L132 194L110 194Z', 'basic-soft', 'none', 0);
    s += yol(S, 'M94 198C110 188 134 188 152 194L162 250C134 244 108 226 94 198Z', 'basic-soft', 'basic', 1.2);
    s += yol(S, 'M144 102C172 92 222 94 246 110C254 130 242 150 214 154L148 152Z', 'crit-soft', 'crit', 1.2);
    s += yol(S, 'M242 106C258 92 280 100 272 118C266 126 256 124 250 120Z', 'crit-soft', 'crit', 1.2);
    s += yol(S, 'M184 150L210 152L208 174L188 174Z', 'crit-soft', 'none', 0);
    s += yol(S, 'M170 172C202 162 238 168 246 186C252 224 242 256 222 282C202 264 182 238 176 210Z', 'crit-soft', 'crit', 1.2);
    s += S.cizgi([[186, 153], [193, 170]], { renk: 'crit', w: 2.4 }) + S.cizgi([[209, 154], [203, 171]], { renk: 'crit', w: 2.4 });
    s += S.cizgi([[108, 175], [114, 190]], { renk: 'basic', w: 2.4 }) + S.cizgi([[128, 172], [124, 190]], { renk: 'basic', w: 2.4 });
    s += damar(S, AKSILLER, 'crit', 12) + damar(S, AORT, 'crit', 22);
    s += S.cizgi([[160, 156], [184, 146]], { renk: 'crit', w: 2.6 });
    if (o.yemek) s += o.yemek;
    s += S.t(100, 134, ['Aurícula', 'derecha'], { a: 'middle', c: 'k', lh: 15 }) + S.t(128, 222, 'VD', { a: 'middle', c: 'k' })
      + S.t(214, 132, ['Aurícula', 'izquierda'], { a: 'middle', c: 'k', lh: 15 }) + S.t(214, 212, ['Ventr.', 'izquierdo'], { a: 'middle', c: 'k', lh: 15 })
      + S.t(304, 150, 'Aorta', { c: 'k b', renk: 'crit' }) + S.t(84, 326, 'Vena femoral', { a: 'end', c: 'k', renk: 'basic' })
      + S.t(306, 326, ['Arteria', 'femoral'], { c: 'k', renk: 'crit', lh: 15 }) + S.t(4, 48, 'a. axilar', { c: 'k', renk: 'crit' });
    return s;
  }
  function pompa(S, x, y, t) {
    let s = S.daire(x, y, 19, { dolgu: 'clin-soft', renk: 'clin', w: 2 });
    for (let k = 0; k < 4; k++) {
      const a = t * 4 + k * Math.PI / 2;
      s += S.cizgi([[x, y], [x + 14 * Math.cos(a), y + 14 * Math.sin(a)]], { renk: 'clin', w: 2.4 });
    }
    return s + S.daire(x, y, 4, { dolgu: 'clin', renk: 'clin' });
  }

  /* 1) Geçici mekanik dolaşım desteği */
  const DESTEK = {
    TandemHeart: {
      kanul: [cr([[176, 126], [150, 130], [126, 140], [104, 160], [98, 200], [98, 300], [104, 340], [140, 362], [176, 364]]), cr([[214, 364], [256, 362], [286, 344], [292, 330]])],
      akis: cr([[176, 126], [150, 130], [126, 140], [104, 160], [98, 200], [98, 300], [104, 340], [140, 362], [195, 364], [256, 362], [286, 344], [292, 330], [292, 260]]),
      pompa: true, satir: [['crit', 'Entrada', ['Aurícula izquierda', '(punción transeptal)']], ['clin', 'Bomba', 'Extracorpórea'], ['crit', 'Salida', 'Arteria femoral']]
    },
    'Impella': {
      kanul: [cr([[290, 330], [290, 130], [286, 82], [266, 42], [222, 28], [178, 38], [158, 66], [154, 104], [164, 140], [180, 170], [194, 205], [203, 230]])],
      akis: cr([[198, 222], [186, 190], [172, 156], [156, 118], [154, 80], [174, 40], [222, 26], [266, 40], [288, 90], [291, 200], [292, 330]]),
      pompa: false, satir: [['crit', 'Entrada', 'Ventrículo izquierdo'], ['clin', 'Bomba', ['Catéter transaórtico', '(cruza la válvula aórtica)']], ['crit', 'Salida', 'Aorta']]
    },
    CentriMag: {
      kanul: [cr([[224, 270], [232, 300], [222, 340], [214, 362]]), cr([[98, 300], [104, 340], [140, 360], [176, 364]]), cr([[195, 383], [120, 386], [30, 380], [12, 300], [10, 120], [16, 40], [24, 28]])],
      akis: cr([[224, 270], [232, 300], [222, 340], [195, 364], [195, 383], [120, 386], [30, 380], [12, 300], [10, 120], [16, 40], [24, 28], [62, 10], [120, 7]]),
      pompa: true, satir: [['crit', 'Entrada', ['Ventrículo izquierdo y', 'vena femoral']], ['clin', 'Bomba', 'Externa'], ['crit', 'Salida', 'Arteria axilar']]
    }
  };
  VIZ.kl04g_destek = (el) => SEKIL.sahne(el, {
    baslik: 'Soporte circulatorio mecánico temporal', vb: [640, 400], vbDar: [360, 600], hareket: true, sure: 8,
    secenek: { id: 'dal', ad: 'Dispositivo', liste: ['TandemHeart', 'Impella', 'CentriMag'].map((ad) => ({ ad, d: ad })) },
    ciz(S, t, p) {
      const c = DESTEK[p.dal];
      let ic = '';
      c.kanul.forEach((k) => { ic += kateter(S, k, { w: p.dal === 'Impella' ? 3 : 5 }); });
      if (p.dal === 'Impella') {
        ic += S.cizgi([[155, 108], [162, 138], [176, 166], [188, 190]], { renk: 'clin', w: 8 })
          + `<circle cx="206" cy="236" r="6" style="fill:none;stroke:${S.renk('clin')};stroke-width:2.4"/>`
          + S.t(136, 104, 'salida', { a: 'end', c: 'k b', renk: 'clin' }) + S.t(178, 200, 'entrada', { a: 'end', c: 'k b', renk: 'clin' });
      }
      if (c.pompa) ic += pompa(S, 195, 364, t) + S.t(226, 382, 'Bomba', { c: 'k b', renk: 'clin' });
      if (p.dal === 'TandemHeart') ic += S.daire(139, 133, 4, { dolgu: 'warn', renk: 'paper' });
      ic += S.akis(c.akis, t, { renk: 'crit', n: 9, hiz: 0.16, r: 4 });
      const yerel = kalp(S, { yemek: ic });
      const x0 = S.dar ? 8 : 10, py = S.dar ? 412 : 34, px = S.dar ? 16 : 384;
      return grup(x0, 4, yerel) + sutun(S, px, py, p.dal, c.satir)
        + (S.dar ? '' : S.t(px, 372, 'Los puntos siguen el recorrido de la sangre.', { c: 'k m' }));
    },
    metin: (p) => D('destek', p.dal)[4]
  });

  /* 2) Yapısal girişim: kateter yolu, cihaz ve görüntüleme */
  const TRANSSEPTAL = [[98, 330], [98, 240], [100, 190], [108, 160], [126, 140], [140, 132], [160, 126]];
  const GIRISIM = {
    'Válvula aórtica': {
      yol: cr([[290, 330], [290, 130], [286, 82], [266, 42], [222, 28], [178, 38], [158, 66], [154, 104], [162, 136], [172, 152]]),
      ek: (S) => kateter(S, cr([[250, 330], [236, 300], [224, 282], [204, 236], [184, 190], [174, 162]]), { kesik: true, w: 3 }) + S.t(244, 348, 'transapical', { a: 'end', c: 'k b', renk: 'clin' }),
      cihaz: (S) => { let s = yol(S, 'M156 146L182 136L188 152L162 162Z', 'clin-soft', 'clin', 2); for (let k = 0; k < 4; k++) s += S.cizgi([[160 + k * 6.5, 144 - k * 2.5], [164 + k * 6.5, 160 - k * 2.5]], { renk: 'clin', w: 1.2 }); return s; },
      tee: false, satir: [['clin', 'Vía', ['Transapical (discontinua),', 'otro abordaje (continua)']], ['accent', 'La mayoría de centros', ['Sedación y', 'eco transtorácica']], ['crit', 'Transapical', ['Anestesia general', 'y ETE']]]
    },
    'Válvula mitral': {
      yol: cr([...TRANSSEPTAL, [182, 136], [196, 152], [197, 160]]),
      cihaz: (S) => yol(S, 'M190 158L197 172L204 158', 'none', 'clin', 3.2) + S.daire(197, 158, 3.5, { dolgu: 'clin', renk: 'clin' }),
      tee: true, satir: [['clin', 'Vía', ['Punción transeptal', '(reparación borde a borde)']], ['accent', 'Imagen', ['ETE esencial para', 'reparar o sustituir']], ['crit', 'Otro uso', ['Cierre percutáneo', 'de una fuga paravalvular']]]
    },
    'Orejuela izquierda': {
      yol: cr([...TRANSSEPTAL, [196, 116], [230, 112], [248, 112]]),
      cihaz: (S) => yol(S, 'M248 102C262 98 272 106 270 112C272 118 262 126 248 122Z', 'clin-soft', 'clin', 2.2) + S.cizgi([[252, 104], [252, 120]], { renk: 'clin', w: 1 }) + S.cizgi([[260, 102], [260, 122]], { renk: 'clin', w: 1 }),
      tee: true, satir: [['crit', 'Paciente', ['FA persistente,', 'no tolera los anticoagulantes']], ['clin', 'Vía', ['Punción transeptal', 'con ETE y fluoroscopia']], ['accent', 'Dispositivo', 'Ocluye la orejuela']]
    },
    'Defecto septal': {
      yol: cr([[98, 330], [98, 240], [100, 190], [108, 160], [124, 140], [134, 132]]),
      cihaz: (S) => `<ellipse cx="133" cy="128" rx="4" ry="17" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:2"/><ellipse cx="146" cy="128" rx="4" ry="17" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:2"/>` + S.cizgi([[133, 128], [146, 128]], { renk: 'clin', w: 4 }),
      tee: 'buyuk', satir: [['crit', 'Paciente', ['CIA o FOP', 'en el adulto']], ['clin', 'Procedimiento', 'Cierre percutáneo'], ['accent', 'Imagen', ['ETE frecuente', 'en defectos grandes']]]
    }
  };
  VIZ.kl04g_girisim = (el) => SEKIL.sahne(el, {
    baslik: 'Intervención cardiaca estructural', vb: [640, 400], vbDar: [360, 600], hareket: true, sure: 7,
    secenek: { id: 'dal', ad: 'Estructura diana', liste: Object.keys(GIRISIM).map((ad) => ({ ad, d: ad })) },
    ciz(S, t, p) {
      const g = GIRISIM[p.dal], u = Math.min(1, t / 3.5);
      let arka = '';
      arka += damar(S, [[212, -4], [212, 94]], 'warn', 18) + S.cizgi([[212, -4], [212, 96]], { renk: 'ink', w: 2.4 })
        + yol(S, 'M206 84h12v16a6 6 0 0 1-12 0Z', 'ink', 'ink', 1);
      let ic = kateter(S, kismi(g.yol, u), { w: 3.4 });
      if (g.ek) ic += g.ek(S);
      if (u >= 1) ic += g.cihaz(S);
      const yerel = kalp(S, { yemek: ic });
      let fan = '';
      if (g.tee) fan = yol(S, 'M212 104L156 236A80 80 0 0 0 268 236Z', 'accent', 'accent', 1, 0.16) + S.t(222, 70, 'ETE', { c: 'k b', renk: 'accent' });
      else fan = S.t(222, 70, 'Esófago', { c: 'k', renk: 'muted' });
      const x0 = S.dar ? 8 : 10, px = S.dar ? 16 : 384, py = S.dar ? 412 : 34;
      return grup(x0, 4, arka + yerel + fan) + sutun(S, px, py, p.dal, g.satir);
    },
    metin: (p) => D('girisim', p.dal === 'Orejuela izquierda' ? 'Orejuela izquierda' : p.dal)[4]
  });

  /* 3) Karotis plağından embolinin ulaştığı alan */
  const EMBOLI = {
    'Rama oftálmica': { yol: cr([[226, 312], [232, 270], [240, 242], [262, 228], [256, 212], [268, 204], [300, 210], [350, 214], [420, 218]]), alan: 'goz', belirti: ['Ceguera monocular', 'transitoria'] },
    'Arteria cerebral media': { yol: cr([[226, 312], [232, 270], [240, 242], [262, 228], [256, 212], [270, 196], [262, 168], [240, 140], [212, 118]]), alan: 'osa', belirti: ['Pérdida motora y sensitiva', 'en cara y brazo contralaterales'] },
    'Arteria cerebral anterior': { yol: cr([[226, 312], [232, 270], [240, 242], [262, 228], [256, 212], [270, 196], [320, 180], [380, 140], [410, 92], [380, 52]]), alan: 'osa2', belirti: ['Pérdida más grave', 'en la pierna contralateral'] }
  };
  VIZ.kl04g_emboli = (el) => {
    const kid = 'kl04g-beyin-' + Math.random().toString(36).slice(2, 8);
    return SEKIL.sahne(el, {
      baslik: 'Vaso y territorio cerebral alcanzados por el émbolo', vb: [640, 390], vbDar: [360, 630], hareket: true, sure: 5,
      secenek: { id: 'dal', ad: 'Rama alcanzada por el émbolo', liste: Object.keys(EMBOLI).map((ad) => ({ ad, d: ad })) },
      ciz(S, t, p) {
        const e = EMBOLI[p.dal], u = Math.min(1, t / 3), var_ = u >= 1;
        const beyin = 'M150 150C138 90 200 32 292 28C384 24 452 70 462 130C468 168 444 196 404 200C384 226 340 238 300 224C268 232 238 224 222 210C186 214 156 190 150 150Z';
        let s = `<defs><clipPath id="${kid}"><path d="${beyin}"/></clipPath></defs>`;
        s += yol(S, beyin, 'paper', 'ink', 2);
        const alan = (d, aktif, renk) => `<path d="${d}" clip-path="url(#${kid})" style="fill:${S.renk(renk)};opacity:${aktif ? 0.55 + 0.25 * Math.sin(t * 5) : 0.18}"/>`;
        s += alan('M196 140C206 82 300 62 382 80C424 98 436 156 404 198C350 220 262 222 212 192Z', var_ && e.alan === 'osa', 'crit');
        s += alan('M140 0H480V96C440 66 360 44 290 48C230 52 186 76 160 110L140 120Z', var_ && e.alan === 'osa2', 'basic');
        s += alan('M140 100C168 140 186 184 236 214L140 260Z', false, 'muted');
        s += yol(S, 'M262 70C276 100 286 130 292 160', 'none', 'muted', 1.4) + yol(S, 'M340 190C310 170 280 150 238 138', 'none', 'muted', 1.4)
          + yol(S, 'M340 70C360 100 380 120 410 130', 'none', 'muted', 1.2) + yol(S, 'M220 100C230 120 250 130 262 132', 'none', 'muted', 1.2);
        s += `<circle cx="438" cy="218" r="17" style="fill:${S.renk(var_ && e.alan === 'goz' ? 'crit-soft' : 'paper')};stroke:${S.renk('ink')};stroke-width:1.6"/>` + yol(S, 'M452 208A12 12 0 0 1 452 228', 'basic-soft', 'basic', 1.4) + yol(S, 'M424 206A18 18 0 0 0 424 230', 'none', 'crit', 2.6, var_ && e.alan === 'goz' ? 1 : 0.4);
        s += damar(S, cr([[222, 384], [224, 330]]), 'crit', 16);
        s += damar(S, cr([[226, 330], [238, 300], [262, 284], [290, 270]]), 'crit', 11) + damar(S, [[262, 284], [276, 300]], 'crit', 7);
        s += damar(S, cr([[224, 330], [228, 290], [236, 252], [258, 232], [258, 214], [270, 198]]), 'crit', 12);
        s += damar(S, cr([[262, 207], [300, 210], [350, 214], [420, 218]]), 'crit', 5);
        s += damar(S, cr([[270, 196], [262, 168], [240, 140], [212, 118]]), 'crit', 8) + damar(S, cr([[250, 152], [270, 118], [300, 92]]), 'crit', 5);
        s += S.cizgi(cr([[270, 196], [320, 180], [380, 140], [410, 92], [380, 52], [320, 40]]), { renk: 'crit', w: 6, kesik: true });
        s += yol(S, 'M221 304C232 300 236 312 230 324C226 322 220 316 221 304Z', 'warn', 'warn', 1);
        const pt = S.boyunca(e.yol, u);
        s += S.daire(pt[0], pt[1], 5.5, { dolgu: 'warn', renk: 'ink', w: 1.4 });
        s += S.t(206, 372, 'Carótida común', { a: 'end', c: 'k' }) + S.t(296, 266, 'Externa', { c: 'k', renk: 'muted' }) + S.t(214, 280, 'Interna', { a: 'end', c: 'k' })
          + S.t(212, 318, 'Placa', { a: 'end', c: 'k b', renk: 'warn' }) + S.t(350, 248, 'a. oftálmica', { a: 'middle', c: 'k' }) + S.t(450, 252, 'Ojo', { a: 'middle', c: 'k' })
          + S.t(330, 140, ['Área ACM:', 'cara, brazo'], { a: 'middle', c: 'k b', renk: 'crit', lh: 15 }) + S.t(300, 22, 'Territorio ACA (medial): pierna', { a: 'middle', c: 'k b', renk: 'basic' });
        const x0 = S.dar ? -132 : -126, px = S.dar ? 16 : 384, py = S.dar ? 410 : 48;
        return grup(x0, 0, s) + sutun(S, px, py, p.dal, [['warn', 'Origen', ['Placa en la bifurcación', 'carotídea']], ['crit', 'Resultado', e.belirti], ['accent', 'Probabilidad de síntomas', ['Mayor en un territorio', 'sin flujo colateral']]]);
      },
      metin: (p) => D('emboli', p.dal)[4]
    });
  };

  /* 4) Darlık derecesi ve semptom grubu: karotis çatalının boyuna kesiti */
  const DARLIK = {
    'AIT': { a: 70, b: 100, ad: 'ipsilateral, >70%', sonuc: 'Indicación de intervención quirúrgica' },
    'Ictus menor': { a: 70, b: 100, ad: 'estenosis grave ipsilateral', sonuc: 'Indicación de intervención quirúrgica' },
    'Estenosis moderada sintomática': { a: 30, b: 70, ad: 'ipsilateral 30–70%', sonuc: 'Indicación de intervención quirúrgica' },
    'Estenosis asintomática': { a: 60, b: 100, ad: '> 60%', sonuc: 'K7: stent (antes endarterectomía)' }
  };
  /* merkez hattı boyunca yukarı doğru normal (SVG'de y aşağı) */
  function normaller(pts) {
    return pts.map((p, i) => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
      const tx = b[0] - a[0], ty = b[1] - a[1], L = Math.hypot(tx, ty) || 1;
      return [ty / L, -tx / L];
    });
  }
  const kaydir = (pts, N, f) => pts.map((p, i) => { const u = i / (pts.length - 1), d = f(u); return [p[0] + N[i][0] * d, p[1] + N[i][1] * d]; });
  const pd = (pts) => 'M' + pts.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L');
  function boru(pts, N, rf) { const ust = kaydir(pts, N, rf), alt = kaydir(pts, N, (u) => -rf(u)); return pd(ust.concat(alt.reverse())) + 'Z'; }
  const CCA = cr([[6, 150], [80, 150], [150, 150]]), ICA = cr([[148, 146], [196, 128], [258, 98], [338, 74]], 14),
    ECA = cr([[148, 156], [198, 174], [262, 198], [338, 212]]);
  const NC = normaller(CCA), NI = normaller(ICA), NE = normaller(ECA);
  const rC = () => 20, rI = (u) => 15 + 7 * Math.exp(-(((u - 0.22) / 0.2) ** 2)), rE = () => 11;
  const P0 = 0.03, P1 = 0.5, tum = (u) => (u <= P0 || u >= P1 ? 0 : Math.pow(Math.sin(Math.PI * (u - P0) / (P1 - P0)), 0.75));
  VIZ.kl04g_darlik = (el) => SEKIL.sahne(el, {
    baslik: 'Estenosis carotídea y criterio de intervención', vb: [640, 330], vbDar: [360, 520], hareket: true, sure: 6,
    secenek: { id: 'dal', ad: 'Grupo de pacientes', liste: Object.keys(DARLIK).map((ad) => ({ ad, d: ad })) },
    param: [{ id: 'd', ad: 'Estenosis', min: 0, max: 95, adim: 5, deger: 75, birim: '%' }],
    ciz(S, t, p) {
      const g = DARLIK[p.dal], oran = p.d / 100, ulser = p.dal === 'Estenosis moderada sintomática';
      const kal = (u) => 2 * rI(u) * oran * tum(u);   /* plak kalınlığı: en dar yerde çapın "oran" kadarı */
      let v = '';
      /* duvar (adventisya + media), sonra lümen: çatal tek parça görünür */
      v += [boru(CCA, NC, () => rC() + 5), boru(ICA, NI, (u) => rI(u) + 5), boru(ECA, NE, () => rE() + 5)].map((d) => yol(S, d, 'crit', 'crit', 1.4, 0.32)).join('');
      v += [boru(CCA, NC, rC), boru(ICA, NI, rI), boru(ECA, NE, rE)].map((d) => yol(S, d, 'crit-soft', 'none', 0)).join('');
      /* plak: internal karotis başlangıcında, çatalın dış (karşı) duvarında */
      const dis = kaydir(ICA, NI, rI), ic = kaydir(ICA, NI, (u) => rI(u) - kal(u));
      const n = ICA.length - 1, i0 = Math.round(P0 * n), i1 = Math.round(P1 * n);
      if (oran > 0.01) {
        v += yol(S, pd(dis.slice(i0, i1 + 1).concat(ic.slice(i0, i1 + 1).reverse())) + 'Z', 'warn-soft', 'warn', 1.6);
        if (ulser) {
          const im = Math.round((P0 + P1) / 2 * n), q = ic[im], N = NI[im], k = Math.min(9, kal((P0 + P1) / 2) * 0.6);
          v += yol(S, `M${(ic[im - 4][0]).toFixed(1)} ${(ic[im - 4][1]).toFixed(1)}Q${(q[0] + N[0] * k).toFixed(1)} ${(q[1] + N[1] * k * 1.6).toFixed(1)} ${(ic[im + 4][0]).toFixed(1)} ${(ic[im + 4][1]).toFixed(1)}`, 'crit-soft', 'crit', 1.4);
        }
      }
      /* akım: plakın yanından daralan lümende hızlanır */
      const merkez = kaydir(ICA, NI, (u) => -kal(u) / 2);
      v += S.akis(CCA.concat(merkez.slice(1)), t, { renk: 'crit', n: 9, hiz: 0.14 + 0.45 * oran, r: 3.2 })
        + S.akis(CCA.concat(ECA.slice(1)), t, { renk: 'crit', n: 6, hiz: 0.16, r: 3.2 });
      /* etiketler */
      const tep = ic[Math.round((P0 + P1) / 2 * n)];
      v += S.t(14, 118, 'Carótida común', { c: 'k' }) + S.t(336, 46, 'Interna', { a: 'end', c: 'k' }) + S.t(336, 246, 'Externa', { a: 'end', c: 'k', renk: 'muted' })
        + S.t(tep[0] - 34, tep[1] - kal((P0 + P1) / 2) - 26, ulser ? 'Placa ulcerada' : 'Placa', { a: 'middle', c: 'k b', renk: 'warn' })
;
      /* en dar yerin enine kesiti */
      const kx = 292, ky = 290 - (S.dar ? 0 : 6), R = 22, rl = Math.max(2.5, R * (1 - oran));
      v += S.cizgi([[tep[0], tep[1] + 10], [kx - 20, ky - 26]], { renk: 'muted', w: 1, kesik: true });
      v += `<circle cx="${kx}" cy="${ky}" r="${R + 5}" style="fill:${S.renk('crit')};opacity:.32"/>` + S.daire(kx, ky, R, { dolgu: 'warn-soft', renk: 'warn', w: 1.2 })
        + S.daire(kx, ky + (R - rl), rl, { dolgu: 'crit-soft', renk: 'crit', w: 1.2 })
        + S.t(kx - 34, ky - 4, 'punto', { a: 'end', c: 'k m' }) + S.t(kx - 34, ky + 14, 'más estrecho', { a: 'end', c: 'k m' });
      /* ölçek */
      const sx = S.dar ? 20 : 372, sy = S.dar ? 372 : 90, sw = S.dar ? 320 : 248, X = (d) => sx + sw * d / 100;
      let o = S.t(sx, sy - 34, p.dal, { c: 'b', renk: 'accent' });
      o += `<rect x="${sx}" y="${sy}" width="${sw}" height="18" rx="9" style="fill:${S.renk('line')};opacity:.45"/>`;
      o += `<rect x="${X(g.a)}" y="${sy}" width="${X(g.b) - X(g.a)}" height="18" rx="9" style="fill:${S.renk('clin')};opacity:.75"/>`;
      [0, 30, 50, 70, 100].forEach((d) => { o += S.cizgi([[X(d), sy + 20], [X(d), sy + 26]], { renk: 'muted', w: 1.2 }) + S.t(X(d), sy + 42, d + '', { a: 'middle', c: 'k m' }); });
      o += S.t(sx + sw, sy + 60, 'Estenosis (%)', { a: 'end', c: 'k m' });
      o += yol(S, `M${X(p.d)} ${sy - 4}l-7 -12h14Z`, 'ink', 'ink', 1) + S.t(X(p.d), sy - 20, p.d + '\x25', { a: 'middle', c: 'b k' });
      const icinde = g.a === 30 ? p.d >= 30 && p.d <= 70 : p.d > g.a;
      o += S.t(sx, sy + 86, 'Criterio: ' + g.ad, { c: 'k' });
      o += S.t(sx, sy + 110, icinde ? g.sonuc : 'Fuera del intervalo definido para este grupo', { c: 'b k', renk: icinde ? 'clin' : 'muted' });
      return v + o;
    },
    metin: (p) => D('darlik', p.dal)[4]
  });

  /* ---------- EKG ve arter dalgası üreteçleri ---------- */
  const g_ = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s));
  function rnd(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const dar_ = (d, p) => (p ? 0.12 * g_(d, -0.16, 0.03) : 0) - 0.1 * g_(d, -0.022, 0.008) + g_(d, 0, 0.011) - 0.25 * g_(d, 0.022, 0.009) + 0.3 * g_(d, 0.26, 0.05);
  const genis_ = (d) => 0.85 * g_(d, 0, 0.045) - 0.55 * g_(d, 0.16, 0.06);
  function ritim(tur, seed) {
    const R = rnd(seed), at = [];
    const rr = { SVT: () => 0.34, AF: () => 0.42 + 0.5 * R(), VTs: () => 0.42, VTi: () => 0.3, SIN: () => 0.8 }[tur];
    for (let x = -1; x < 60; x += rr ? rr() : 1) at.push(x);
    const vf = (x) => 0.45 * Math.sin(2 * Math.PI * 4.6 * x) * (0.6 + 0.4 * Math.sin(2 * Math.PI * 0.37 * x)) + 0.25 * Math.sin(2 * Math.PI * 7.1 * x + 1.3) + 0.12 * Math.sin(2 * Math.PI * 2.3 * x);
    return {
      at,
      v(x) {
        if (tur === 'VF') return vf(x);
        let s = tur === 'AF' ? 0.05 * Math.sin(2 * Math.PI * 6.3 * x) + 0.035 * Math.sin(2 * Math.PI * 8.9 * x + 1) : 0;
        for (const r of at) { const d = x - r; if (d < -0.3) break; if (d > 0.6) continue; s += tur.startsWith('VT') ? genis_(d) : dar_(d, tur === 'SIN'); }
        return s;
      }
    };
  }

  /* 5) Karotis cerrahisinde hemodinamik bulgu ve yanıt */
  const BASINC = {
    'Hipertensión leve–moderada': { s0: 0.24, kh0: 78, kh1: 78, ilac: 'Nitroglicerina IV', tip: 'gen' },
    'Hipertensión marcada': { s0: 0.4, kh0: 80, kh1: 80, ilac: 'Nicardipino / nitroprusiato / clevidipino', tip: 'gen' },
    'Hipotensión': { s0: -0.22, kh0: 74, kh1: 74, ilac: 'Fenilefrina, en incrementos pequeños', tip: 'dar' },
    'Bradicardia o bloqueo': { s0: -0.06, kh0: 38, kh1: 70, ilac: 'Atropina', tip: 'baro' }
  };
  VIZ.kl04g_basinc = (el) => SEKIL.sahne(el, {
    baslik: 'Hallazgos hemodinámicos y respuesta en la cirugía carotídea', vb: [640, 300], vbDar: [360, 520], hareket: true, sure: 12,
    secenek: { id: 'dal', ad: 'Hallazgo', liste: Object.keys(BASINC).map((ad) => ({ ad, d: ad })) },
    ciz(S, t, p) {
      const b = BASINC[p.dal], T0 = 4;
      const kar = (x) => {
        if (x < T0) return 0;
        if (b.tip === 'dar') return Math.min(3, Math.floor((x - T0) / 1.6) + Math.min(1, ((x - T0) % 1.6) / 0.6)) / 3;
        return Math.min(1, (x - T0) / 3);
      };
      const mx = 14, mw = S.dar ? 332 : 380, my = 26, ekgY = my + 40, artY = my + 150, pen = 4;
      let s = yol(S, `M${mx - 6} ${my - 14}h${mw + 12}v${S.dar ? 200 : 200}h-${mw + 12}Z`, 'ink', 'ink', 1, 0.06);
      /* beat zamanları */
      const at = []; let x = -2;
      while (x < t + 1) { at.push(x); const kh = b.kh0 + (b.kh1 - b.kh0) * kar(x); x += 60 / kh; }
      const ekg = [], art = [];
      for (let k = 0; k <= 200; k++) {
        const tt = t - pen + pen * k / 200, X = mx + mw * k / 200;
        let e = 0, a = 0;
        for (const r of at) {
          const d = tt - r;
          if (d >= -0.3 && d < 0.6) e += dar_(d, true);
          if (d >= 0) { const per = 0.9; if (d < per) { const ph = d; a = Math.max(a, ph < 0.09 ? Math.sin(ph / 0.09 * Math.PI / 2) : 0.32 + 0.68 * Math.exp(-(ph - 0.09) * 4.2) - 0.07 * g_(ph, 0.3, 0.012) + 0.05 * g_(ph, 0.35, 0.03)); } }
        }
        const sap = b.s0 * (1 - kar(tt));
        ekg.push([X, ekgY - e * 34]);
        art.push([X, artY - (0.5 + sap) * 70 - a * 46]);
      }
      s += S.cizgi(ekg, { renk: 'ok', w: 2 }) + S.cizgi(art, { renk: 'crit', w: 2.2 });
      s += `<rect x="${mx}" y="${artY - 0.5 * 70 - 46 - 6}" width="${mw}" height="${46 + 12}" style="fill:${S.renk('ok')};opacity:.1"/>`;
      s += S.cizgi([[mx, artY - 0.5 * 70 - 46], [mx + mw, artY - 0.5 * 70 - 46]], { renk: 'muted', w: 1, kesik: true }) + S.cizgi([[mx, artY - 0.5 * 70], [mx + mw, artY - 0.5 * 70]], { renk: 'muted', w: 1, kesik: true });
      s += S.t(mx, my - 2, 'ECG', { c: 'k b', renk: 'ok' }) + S.t(mx, my + 82, 'Presión intraarterial', { c: 'k b', renk: 'crit' })
        + S.t(mx + mw, artY + 8, 'banda verde: nivel habitual del paciente', { a: 'end', c: 'k m' });
      if (t >= T0) s += S.rozet(mx + mw - 6 - Math.min(150, b.ilac.length * 3.9), my + 2, b.ilac.length > 22 ? 'Vasodilatador potente' : b.ilac, { dolgu: 'clin-soft', renk: 'clin' });
      /* mekanizma */
      const cx = S.dar ? 180 : 520, cy = S.dar ? 380 : 140;
      let m = '';
      if (b.tip !== 'baro') {
        const u = kar(t), r = b.tip === 'gen' ? 22 + 16 * u : 38 - 10 * u;
        m += S.t(cx, cy - 92, b.tip === 'gen' ? 'Arteriola: vasodilatación' : 'Arteriola: vasoconstricción', { a: 'middle', c: 'k b' });
        m += `<circle cx="${cx}" cy="${cy}" r="${r + 16}" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1.6"/>`;
        for (let k = 0; k < 14; k++) { const a = k * Math.PI / 7; m += `<ellipse cx="${cx + (r + 8) * Math.cos(a)}" cy="${cy + (r + 8) * Math.sin(a)}" rx="5" ry="2.4" transform="rotate(${a * 180 / Math.PI + 90} ${cx + (r + 8) * Math.cos(a)} ${cy + (r + 8) * Math.sin(a)})" style="fill:${S.renk('warn')};opacity:.55"/>`; }
        m += `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1.4"/>`;
        m += S.t(cx, cy + 74, t < T0 ? 'antes del tratamiento' : b.tip === 'gen' ? 'el vaso se dilata, la presión baja' : 'se contrae en pequeños pasos', { a: 'middle', c: 'k m' });
      } else {
        const ck = cx - 40, cyy = cy + 60, cek = t < T0 ? 6 * Math.sin(t * 3) : 0;
        m += S.t(cx, cy - 92, 'Barorreceptor del seno carotídeo', { a: 'middle', c: 'k b' });
        m += damar(S, cr([[ck, cyy + 30], [ck, cyy - 10]]), 'crit', 16) + damar(S, cr([[ck, cyy - 10], [ck - 10, cyy - 50], [ck - 12, cyy - 90]]), 'crit', 13) + damar(S, cr([[ck, cyy - 10], [ck + 18, cyy - 46], [ck + 26, cyy - 84]]), 'crit', 10);
        m += `<ellipse cx="${ck - 5}" cy="${cyy - 22}" rx="12" ry="9" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1.6"/>`;
        m += S.ok([[ck - 22 - cek, cyy - 22], [ck - 52 - cek, cyy - 22]], { renk: t < T0 ? 'warn' : 'muted', w: 2.4 }) + S.t(ck - 56, cyy - 30, 'tracción', { a: 'end', c: 'k', renk: 'warn' });
        m += S.ok(cr([[ck + 4, cyy - 30], [ck + 60, cyy - 70], [ck + 96, cyy - 40], [ck + 100, cyy + 4]]), { renk: 'basic', w: 1.8, kesik: true }) + S.t(ck + 106, cyy + 22, ['respuesta vagal:', 'FC ↓'], { a: 'middle', c: 'k', renk: 'basic', lh: 15 });
      }
      return s + m;
    },
    metin: (p) => D('basinc', p.dal)[4]
  });

  /* 6) Klemp altında perfüzyonun izlenmesi */
  VIZ.kl04g_klemp = (el) => SEKIL.sahne(el, {
    baslik: 'Flujo colateral desde el lado contralateral durante el pinzamiento', vb: [640, 330], vbDar: [360, 600], hareket: true, sure: 8,
    secenek: { id: 'dal', ad: 'Monitorización', liste: ['Presión del muñón', 'Oxímetro', 'EEG / PESS', 'Exploración en vigilia'].map((ad) => ({ ad: ad === 'Oxímetro' ? 'NIRS' : ad, d: ad })) },
    param: [{ id: 'g', ad: 'Presión del muñón (ejemplo)', min: 20, max: 80, adim: 5, deger: 40, birim: 'mmHg' }],
    ciz(S, t, p) {
      const yeter = Math.max(0, Math.min(1, (p.g - 20) / 50)), az = p.g < 50;
      let a = '';
      /* koronal kesitte hemisfer: korteks konturu, girus kıvrımları, ventrikül */
      const hem = (x, aktif, ayna) => {
        const m = ayna ? -1 : 1, X = (d) => x + m * d;
        let h = yol(S, `M${X(50)} 66C${X(58)} 40 ${X(44)} 10 ${X(8)} 6C${X(-26)} 4 ${X(-52)} 22 ${X(-54)} 46C${X(-56)} 58 ${X(-46)} 66 ${X(-30)} 66Z`, 'crit-soft', 'muted', 1.4, aktif ? 0.25 + 0.75 * yeter : 1);
        h += yol(S, `M${X(-40)} 30C${X(-30)} 36 ${X(-26)} 26 ${X(-16)} 32M${X(-6)} 16C${X(0)} 26 ${X(10)} 18 ${X(18)} 24M${X(28)} 22C${X(34)} 32 ${X(44)} 30 ${X(46)} 40M${X(-44)} 52C${X(-34)} 46 ${X(-26)} 56 ${X(-18)} 50`, 'none', 'muted', 1.1);
        return h + yol(S, `M${X(24)} 50C${X(14)} 42 ${X(4)} 46 ${X(10)} 56Z`, 'paper', 'muted', 1);
      };
      a += hem(92, true, false) + hem(208, false, true) + S.t(92, -4, 'Lado operado', { a: 'middle', c: 'k b' }) + S.t(208, -4, 'Lado contralateral', { a: 'middle', c: 'k b' });
      a += `<ellipse cx="150" cy="86" rx="62" ry="16" style="fill:none;stroke:${S.renk('crit')};stroke-width:7"/><ellipse cx="150" cy="86" rx="62" ry="16" style="fill:none;stroke:${S.renk('crit-soft')};stroke-width:3.6"/>`;
      a += S.t(150, 126, ['Polígono', 'de Willis'], { a: 'middle', c: 'k m', lh: 15 });
      const ipsi = cr([[96, 100], [86, 140], [80, 180], [84, 220]]), kontra = cr([[236, 300], [230, 220], [220, 140], [206, 100]]);
      a += damar(S, kontra, 'crit', 12) + damar(S, ipsi, 'crit', 12);
      a += damar(S, cr([[84, 220], [86, 250], [86, 310]]), 'crit', 16) + damar(S, cr([[86, 228], [110, 200], [124, 170]]), 'crit', 10);
      const klemp = (x, y, ang) => `<g transform="rotate(${ang} ${x} ${y})">` + S.kutu(x - 20, y - 4, 40, 8, { dolgu: 'muted', renk: 'ink', r: 3 }) + S.cizgi([[x + 20, y], [x + 46, y - 8]], { renk: 'ink', w: 3 }) + '</g>';
      a += klemp(86, 272, 0) + klemp(112, 196, -50);
      a += S.akis(kontra.concat(cr([[206, 100], [180, 80], [130, 76], [96, 100]]), ipsi.slice(0, 22)), t, { renk: 'crit', n: 3 + Math.round(6 * yeter), hiz: 0.05 + 0.14 * yeter, ters: false, r: 3.6 });
      a += S.cizgi([[20, 186], [80, 186]], { renk: 'ink', w: 2 }) + S.daire(20, 186, 4, { dolgu: 'ink', renk: 'ink' }) + S.t(12, 176, 'muñón', { c: 'k' });
      if (az && p.dal === 'Presión del muñón') a += S.cizgi(cr([[86, 296], [52, 272], [44, 210], [56, 150], [84, 136]]), { renk: 'clin', w: 5, kesik: true }) + S.t(40, 132, '¿shunt?', { a: 'middle', c: 'k b', renk: 'clin' });
      a += S.t(100, 304, ['Carótida común', '(pinzamiento)'], { c: 'k', lh: 15 }) + S.t(114, 232, 'ACE', { c: 'k', renk: 'muted' }) + S.t(246, 290, 'ACI contralateral', { c: 'k' });
      /* izlem paneli */
      const px = S.dar ? 20 : 330, py = S.dar ? 360 : 20, pw = S.dar ? 320 : 290;
      let m = S.t(px, py + 10, p.dal === 'Oxímetro' ? 'NIRS (oxímetro cerebral)' : p.dal, { c: 'b', renk: 'accent' });
      if (p.dal === 'Presión del muñón') {
        const Y = (v) => py + 210 - v * 1.8;
        m += S.cizgi([[px + 30, Y(0)], [px + 30, Y(100)]], { renk: 'muted', w: 1.2 });
        [0, 50, 100].forEach((v) => { m += S.t(px + 24, Y(v) + 5, v + '', { a: 'end', c: 'k m' }); });
        m += S.cizgi([[px + 30, Y(50)], [px + pw, Y(50)]], { renk: 'warn', w: 1.5, kesik: true }) + S.t(px + pw, Y(50) - 6, '50 mmHg', { a: 'end', c: 'k b', renk: 'warn' });
        const dalga = []; for (let k = 0; k <= 120; k++) { const x = (t * 1.2 + k / 40) % 1; const v = p.g + 8 * (x < 0.12 ? Math.sin(x / 0.12 * Math.PI / 2) : Math.exp(-(x - 0.12) * 4)) - 4; dalga.push([px + 34 + (pw - 40) * k / 120, Y(v)]); }
        m += S.cizgi(dalga, { renk: 'crit', w: 2 });
        m += S.t(px + 34, py + 44, 'Presión del muñón ' + p.g + ' mmHg', { c: 'b k' });
        m += S.t(px + 34, py + 236, az ? '< 50 mmHg: valorar un shunt' : 'Presión procedente del lado contralateral', { c: 'b k', renk: az ? 'crit' : 'clin' });
      } else if (p.dal === 'Oxímetro') {
        const Y = (v) => py + 190 - v * 1.4, kl = px + 40 + (pw - 50) * 0.35;
        const iz = (ip) => { const pts = []; for (let k = 0; k <= 60; k++) { const x = px + 40 + (pw - 50) * k / 60, dus = ip && x > kl ? (1 - yeter) * 50 * Math.min(1, (x - kl) / 40) : 0; pts.push([x, Y(78 - dus + 1.2 * Math.sin(k * 0.9 + (ip ? 0 : 2)))]); } return pts; };
        m += S.cizgi([[kl, py + 40], [kl, py + 196]], { renk: 'muted', w: 1.2, kesik: true }) + S.t(kl + 4, py + 52, 'Pinzamiento', { c: 'k m' });
        m += S.cizgi(iz(false), { renk: 'basic', w: 2.2 }) + S.cizgi(iz(true), { renk: 'crit', w: 2.6 });
        m += S.t(px + pw, Y(78) - 10, 'hemisferio contralateral', { a: 'end', c: 'k', renk: 'basic' }) + S.t(px + pw, py + 210, 'lado operado', { a: 'end', c: 'k', renk: 'crit' });
        m += S.t(px, py + 236, az ? 'Desaturación hemisférica: valore la necesidad de un shunt' : 'Sin desaturación', { c: 'b k', renk: az ? 'crit' : 'clin' });
      } else if (p.dal === 'EEG / PESS') {
        const kan = (y, ip) => { const pts = []; for (let k = 0; k <= 160; k++) { const x = k / 160, yavas = ip && x > 0.35 ? 1 - yeter : 0; const v = (1 - yavas) * (Math.sin(k * 1.7 + t * 9) * 5 + Math.sin(k * 2.9 + 1) * 3) + yavas * 12 * Math.sin(k * 0.35 + t * 2); pts.push([px + 10 + (pw - 10) * x, y + v]); } return pts; };
        m += S.cizgi(kan(py + 70, false), { renk: 'basic', w: 1.6 }) + S.cizgi(kan(py + 140, true), { renk: 'crit', w: 1.8 });
        m += S.t(px + 10, py + 46, 'hemisferio contralateral', { c: 'k', renk: 'basic' }) + S.t(px + 10, py + 114, 'lado operado', { c: 'k', renk: 'crit' });
        m += S.cizgi([[px + 10 + (pw - 10) * 0.35, py + 30], [px + 10 + (pw - 10) * 0.35, py + 170]], { renk: 'muted', w: 1.2, kesik: true }) + S.t(px + 14 + (pw - 10) * 0.35, py + 184, 'Pinzamiento', { c: 'k m' });
        m += S.t(px, py + 212, az ? 'Signo de isquemia: se usa un shunt' : 'Sin cambios isquémicos', { c: 'b k', renk: az ? 'crit' : 'clin' }) + S.t(px, py + 234, '> 10 min: los cambios que persisten tanto tiempo pueden asociarse a un déficit nuevo', { c: 'k m' });
      } else {
        const sat = [['Consciencia', 1 - (1 - yeter) * 0.5], ['Habla', yeter], ['Fuerza de prensión contralateral', yeter * 0.9 + 0.1]];
        sat.forEach(([ad, v], k) => {
          const y = py + 50 + k * 50;
          m += S.t(px, y, ad, { c: 'k' }) + `<rect x="${px}" y="${y + 8}" width="${pw - 10}" height="12" rx="6" style="fill:${S.renk('line')};opacity:.5"/>`
            + `<rect x="${px}" y="${y + 8}" width="${(pw - 10) * v}" height="12" rx="6" style="fill:${S.renk(v > 0.6 ? 'clin' : 'crit')}"/>`;
        });
        m += S.t(px, py + 212, az ? 'Déficit nuevo: valorar de inmediato, shunt' : 'Exploración neurológica sin cambios', { c: 'b k', renk: az ? 'crit' : 'clin' }) + S.t(px, py + 234, 'Sedación mínima, se mantiene la conversación con el paciente', { c: 'k m' });
      }
      return grup(S.dar ? 22 : 0, 16, a) + m;
    },
    metin: (p) => D('klemp', p.dal)[4] + (p.dal === 'Presión del muñón' ? '' : ' El control deslizante representa únicamente el flujo procedente del lado contralateral; no se indica ningún umbral numérico para esta modalidad de monitorización.')
  });

  /* 7) Ritim, senkronizasyon ve enerji */
  const ENERJI = {
    'Otras TSV': { tur: 'SVT', a: 25, b: 50 }, AF: { tur: 'AF', a: 50, b: 100, fazla: true }, 'TV estable': { tur: 'VTs', a: 25, b: 50 },
    'TV inestable': { tur: 'VTi', a: 200, b: 360 }, VF: { tur: 'VF', a: 200, b: 360 }
  };
  const RIT = {};
  VIZ.kl04g_enerji = (el) => SEKIL.sahne(el, {
    baslik: 'Ritmo, sincronización y energía', vb: [640, 300], vbDar: [360, 330], hareket: true, sure: 30,
    secenek: { id: 'dal', ad: 'Ritmo', liste: Object.keys(ENERJI).map((ad) => ({ ad: ({ AF: 'FA', VF: 'FV' })[ad] || ad, d: ad })) },
    ciz(S, t, p) {
      const e = ENERJI[p.dal], r = RIT[e.tur] || (RIT[e.tur] = ritim(e.tur, 7));
      const mx = 14, mw = S.w - 28, y0 = 86, pen = S.dar ? 2.6 : 3.4, bas = t;
      let s = yol(S, `M${mx - 6} 18h${mw + 12}v120h-${mw + 12}Z`, 'ink', 'ink', 1, 0.06);
      const pts = [];
      for (let k = 0; k <= 260; k++) { const x = bas + pen * k / 260; pts.push([mx + mw * k / 260, y0 - r.v(x) * 40]); }
      s += S.cizgi(pts, { renk: 'ok', w: 2 });
      if (e.tur !== 'VF') r.at.forEach((a) => { if (a >= bas && a <= bas + pen) { const X = mx + mw * (a - bas) / pen; s += yol(S, `M${X} 40l-6 -10h12Z`, 'accent', 'accent', 1); } });
      s += S.t(mx, 162, e.tur === 'VF' ? 'No se usa sincronización' : '▼ descarga sincronizada con el QRS', { c: 'k b', renk: e.tur === 'VF' ? 'crit' : 'accent' });
      /* enerji ölçeği */
      const sx = mx + 6, sw = mw - 12, sy = S.dar ? 228 : 214, X = (j) => sx + sw * j / 400;
      s += S.t(sx, sy - 22, 'Energía (J), desfibrilador hasta 400 J', { c: 'k m' });
      s += `<rect x="${sx}" y="${sy}" width="${sw}" height="20" rx="10" style="fill:${S.renk('line')};opacity:.45"/>`;
      if (e.fazla) s += `<rect x="${X(e.b)}" y="${sy + 4}" width="${X(200) - X(e.b)}" height="12" rx="6" style="fill:${S.renk('clin')};opacity:.25"/>`;
      s += `<rect x="${X(e.a)}" y="${sy}" width="${Math.max(10, X(e.b) - X(e.a))}" height="20" rx="10" style="fill:${S.renk('clin')}"/>`;
      (S.dar ? [0, 100, 200, 300, 400] : [0, 50, 100, 200, 300, 400]).forEach((j) => { s += S.cizgi([[X(j), sy + 22], [X(j), sy + 28]], { renk: 'muted', w: 1.2 }) + S.t(X(j), sy + 44, j + '', { a: 'middle', c: 'k m' }); });
      const yazi = e.a + '–' + e.b + ' J' + (e.fazla ? ' (como mínimo; a menudo más alta)' : '');
      s += S.t(Math.min(X((e.a + e.b) / 2), sx + sw - 10), sy + 70, yazi, { a: X((e.a + e.b) / 2) > sx + sw * 0.6 ? 'end' : 'start', c: 'b k', renk: 'clin' });
      return s;
    },
    metin: (p) => D('enerji', p.dal)[4]
  });

  VIZ.kl04g_ped = el => SEKIL.cizim(el,{
    baslik:'Parches anterior y posterior de cardioversión',
    giris:'Localice ambos parches en el lado izquierdo del paciente. [[K7 s. 901]]',
    gorunumler:[{ad:'Anterior y posterior', resim:'../img/klinik/04g-ped.webp',en:1024,boy:512,
      noktalar:[
        {x:344,y:287,ad:'Parche anterior',metin:'El parche anterior se coloca en el quinto espacio intercostal, sobre el ápex ventricular. [[K7 s. 901]]'},
        {x:687,y:291,ad:'Parche posterior',metin:'El parche posterior queda bajo el paciente, en la región infraescapular izquierda. [[K7 s. 901]]'}
      ]
    }]
  });

  /* 8) Şokun zamanlaması: AF üzerinde QRS, ST ya da T */
  const ZAMAN = { QRS: 0, 'Segmento ST': 0.12, 'Onda T': 0.26 };
  VIZ.kl04g_zaman = (el) => {
    const af = ritim('AF', 3), sin = ritim('SIN', 1), vf = ritim('VF', 2);
    const Rk = af.at.find((a) => a > 1.7);
    return SEKIL.sahne(el, {
      baslik: 'Posición de la descarga en el ECG', vb: [640, 250], vbDar: [360, 280], hareket: true, sure: 7, dongu: false,
      secenek: { id: 'an', ad: 'Momento de la descarga', liste: Object.keys(ZAMAN).map((ad) => ({ ad, d: ad })) },
      ciz(S, t, p) {
        const ts = Rk + ZAMAN[p.an], uygun = p.an === 'QRS', pen = 4.4, bas = 0.2;
        const mx = 14, mw = S.w - 28, y0 = 150, X = (x) => mx + mw * (x - bas) / pen;
        const imlec = bas + pen * Math.min(1, t / 5.5);
        let s = yol(S, `M${mx - 6} 40h${mw + 12}v170h-${mw + 12}Z`, 'ink', 'ink', 1, 0.06);
        s += `<rect x="${X(Rk + 0.07)}" y="44" width="${X(Rk + 0.36) - X(Rk + 0.07)}" height="162" style="fill:${S.renk('crit')};opacity:.1"/>`;
        s += S.t((X(Rk + 0.07) + X(Rk + 0.36)) / 2, 200, 'ST–T', { a: 'middle', c: 'k b', renk: 'crit' });
        const pts = [];
        for (let k = 0; k <= 320; k++) {
          const x = bas + pen * k / 320; if (x > imlec) break;
          let v = x < ts ? af.v(x) : uygun ? (x - ts < 0.3 ? 0.05 * Math.sin((x - ts) * 30) * Math.exp(-(x - ts) * 8) : sin.v(x - ts)) : vf.v(x - ts) * Math.min(1, (x - ts) * 3);
          if (Math.abs(x - ts) < 0.016) v = 1.9;
          pts.push([X(x), y0 - v * 54]);
        }
        if (pts.length > 1) s += S.cizgi(pts, { renk: 'ok', w: 2.2 });
        af.at.forEach((a) => { if (a >= bas && a < ts + 0.001 && a <= imlec) s += yol(S, `M${X(a)} 54l-6 -10h12Z`, 'accent', 'accent', 1); });
        s += S.t(mx, 32, 'FA · ▼ onda R detectada', { c: 'k b', renk: 'accent' });
        if (imlec >= ts) {
          s += simsek(S, X(ts), 66, uygun ? 'clin' : 'crit');
          s += S.t(X(ts) + (S.dar ? 0 : 12), S.dar ? 98 : 72, 'descarga', { a: S.dar ? 'middle' : 'start', c: 'k b', renk: uygun ? 'clin' : 'crit' });
        }
        if (t > 5.4) s += S.t(mx + mw, 32, uygun ? 'Ritmo sinusal (descarga eficaz)' : 'Riesgo de arritmia grave (incluida la FV)', { a: 'end', c: 'b k', renk: uygun ? 'clin' : 'crit' });
        return s;
      },
      metin: (p) => p.an === 'QRS' ? 'La sincronización hace que la descarga se aplique durante el QRS. [[K7 s. 901–902]] El ECG inmediatamente posterior al procedimiento documenta el nuevo ritmo. [[K7 s. 902]]'
        : 'Una descarga que coincide con «' + p.an + '» puede desencadenar una arritmia más grave, incluida la fibrilación ventricular. [[K7 s. 902]]'
    });
  };

  VIZ.kl04g_cea = (el) => SEKIL.cizim(el, {
    baslik: 'Endarterectomía carotídea con el paciente despierto: anestesia regional y monitorización',
    giris: 'Para la endarterectomía carotídea, revise la posición de la cabeza, la zona del bloqueo superficial y la exploración de la mano contralateral. [[K7 s. 897–900]]',
    gorunumler: [{
      ad: 'Disposición del quirófano',
      resim: '../img/klinik/04g-cea.webp',
      en: 1024, boy: 687,
      noktalar: [
        { x: 420, y: 270, ad: 'Línea de incisión cervical (vaina carotídea)', metin: 'En una proporción importante de pacientes, el cirujano administra anestésico local adicional en la vaina carotídea aunque se haya hecho el bloqueo. [[K7 s. 900]]' },
        { x: 350, y: 283, ad: 'Lugar del bloqueo superficial del plexo cervical (C2–C4)', metin: 'Con el bloqueo superficial de los nervios C2–C4, el paciente permanece cómodo y despierto; no hace falta un bloqueo profundo. [[K7 s. 899–900]]' },
        { x: 750, y: 532, ad: 'Cánula arterial radial', metin: 'En la cirugía carotídea, la presión arterial se monitoriza de forma invasiva casi siempre. [[K7 s. 897]]' },
        { x: 262, y: 175, ad: 'Sensor de NIRS', metin: 'La NIRS puede mostrar con rapidez la desaturación hemisférica y la necesidad de un cortocircuito durante el pinzamiento; en el paciente despierto, el criterio más fiable es la exploración neurológica. [[K7 s. 899–900]]' },
        { x: 556, y: 382, ad: 'Electrodo V5', metin: 'Para detectar isquemia, la monitorización del ECG incluye la derivación V5. [[K7 s. 897]]' },
        { x: 842, y: 185, ad: 'Pelota para apretar con la mano contralateral', metin: 'El nivel de consciencia, el habla y la fuerza de prensión de la mano contralateral constituyen la exploración neurológica mínima; un déficit nuevo se detecta de inmediato. [[K7 s. 900]]' },
        { x: 335, y: 175, ad: 'Paño con cara libre (habla)', metin: 'Con sedación mínima y conversación continua, el cambio del habla o de la consciencia se detecta al instante. [[K7 s. 900]]' }
      ]
    }]
  });

  VIZ.kl04g_kardiyoversiyon = (el) => SEKIL.cizim(el, {
    baslik: 'Unidad de cardioversión electiva y preparación',
    giris: 'Antes del procedimiento, compruebe el desfibrilador, la colocación de los parches y la preparación completa de la vía aérea y la reanimación. [[K7 s. 901–903]]',
    gorunumler: [{
      ad: 'Sala de procedimientos (plano)',
      resim: '../img/klinik/04g-kardiyoversiyon.webp',
      en: 1024, boy: 687,
      noktalar: [
        { x: 335, y: 225, ad: 'Desfibrilador (hasta 400 J)', metin: 'Debe haber un desfibrilador disponible capaz de administrar descargas sincronizadas o no sincronizadas de hasta 400 J y de proporcionar estimulación cardiaca transcutánea. [[K7 s. 903]]' },
        { x: 648, y: 315, ad: 'Parche anterior', metin: 'En la colocación anterolateral, se sitúa en la parte superior del tórax, a la derecha del esternón. [[K7 s. 901]]' },
        { x: 632, y: 392, ad: 'Parche lateral', metin: 'En la colocación anterolateral, el segundo parche va en la línea medioclavicular, en el 5.º espacio intercostal izquierdo; en la anteroposterior, sobre el ápex. [[K7 s. 901]]' },
        { x: 565, y: 518, ad: 'Pulsioxímetro', metin: 'Como parte de la monitorización mínima, se vigila la oxigenación durante todo el procedimiento. [[K7 s. 903]]' },
        { x: 565, y: 295, ad: 'Manguito de presión arterial', metin: 'Junto con el ECG y la SpO₂, se sigue de cerca la presión arterial. [[K7 s. 903]]' },
        { x: 645, y: 455, ad: 'Vía IV fiable', metin: 'Una vía venosa fiable forma parte del equipo mínimo. [[K7 s. 903]]' },
        { x: 715, y: 205, ad: 'Bolsa-mascarilla + O₂ al 100%', metin: 'Debe haber una bolsa-mascarilla operativa que pueda administrar oxígeno al 100%, con toma de oxígeno de pared o botella llena. [[K7 s. 903]]' },
        { x: 900, y: 200, ad: 'Aspirador', metin: 'Un sistema de aspiración operativo forma parte del equipo mínimo. [[K7 s. 903]]' },
        { x: 880, y: 445, ad: 'Bandeja de vía aérea', metin: 'Se preparan cánulas orofaríngeas y nasofaríngeas, un laringoscopio adecuado y tubos endotraqueales. [[K7 s. 903]]' },
        { x: 88, y: 365, ad: 'Carro de reanimación', metin: 'Debe haber un botiquín con al menos un sedante-hipnótico y succinilcolina, además de todos los fármacos y equipos necesarios para la RCP. [[K7 s. 903]]' }
      ]
    }]
  });
})();
