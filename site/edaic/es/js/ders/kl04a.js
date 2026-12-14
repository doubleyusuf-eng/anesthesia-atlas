(function () {
  'use strict';
  const VIZ = window.VIZ;
  const O = (id) => KL04A_OKUMA[id];

  /* ---------- ortak çizim yardımcıları ---------- */
  const R = (S, r) => (r && r.startsWith('url(') ? r : S.renk(r));
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${R(S, o.f || 'none')};stroke:${S.renk(o.s || 'none')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.k ? ';stroke-dasharray:' + o.k : ''}"/>`;
  // Yumuşatılmış yol (damar, hortum)
  const egri = (pts) => {
    let d = `M${S0(pts[0])}`;
    for (let i = 1; i < pts.length - 1; i++) d += ` Q${S0(pts[i])} ${S0([(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2])}`;
    return d + ` L${S0(pts[pts.length - 1])}`;
  };
  const S0 = (p) => `${Math.round(p[0] * 10) / 10} ${Math.round(p[1] * 10) / 10}`;
  // Köşeleri yuvarlatılmış kırık çizgi (hortum); akış noktaları aynı köşe noktalarını izler
  const koseli = (pts, r = 12) => {
    let d = `M${S0(pts[0])}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const a = pts[i - 1], b = pts[i], c = pts[i + 1];
      const l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]), k = Math.min(r, l1 / 2, l2 / 2);
      const p1 = [b[0] - (b[0] - a[0]) * k / l1, b[1] - (b[1] - a[1]) * k / l1], p2 = [b[0] + (c[0] - b[0]) * k / l2, b[1] + (c[1] - b[1]) * k / l2];
      d += ` L${S0(p1)} Q${S0(b)} ${S0(p2)}`;
    }
    return d + ` L${S0(pts[pts.length - 1])}`;
  };
  // İki kenarlı boru: koyu dış çizgi + açık iç lümen
  const boru = (S, pts, renk, w = 10, op = 1, yol = koseli) =>
    `<g style="opacity:${op}">${P(S, yol(pts), { s: renk, w })}${P(S, yol(pts), { s: renk + '-soft', w: Math.max(1, w - 4) })}</g>`;
  const uzunluk = (pts) => pts.reduce((L, p, i) => i ? L + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0, 0);
  // Hız sabit kalsın diye nokta sayısı ve hız yol uzunluğuna göre
  const akim = (S, pts, t, renk, o = {}) => {
    const L = uzunluk(pts);
    return S.akis(pts, t, { renk, r: o.r || 3.2, n: o.n ?? Math.max(1, Math.round(L / 34)), hiz: (o.v || 55) / L });
  };
  const kk = (S, x, y, s, o = {}) => S.t(x, y, s, { c: 'k', ...o });

  /* ================= 1) KPB devresi (K7 Şekil 22–1 bilgisiyle) ================= */
  function kalp(S, x, y, s) {
    const g = (d, o) => P(S, d, o);
    const aortaArka = 'M142 56 C146 84 146 116 144 152';
    const aortaOn = 'M84 92 C82 78 82 66 88 56 C98 38 128 34 139 46 C142 50 142 54 142 58';
    return `<g transform="translate(${x} ${y}) scale(${s})">`
      + g(aortaArka, { s: 'crit', w: 16 }) + g(aortaArka, { s: 'crit-soft', w: 11 })
      + g('M40 0 L40 96', { s: 'basic', w: 15 }) + g('M40 0 L40 96', { s: 'basic-soft', w: 10 })
      + g('M40 202 L40 158', { s: 'basic', w: 15 }) + g('M40 202 L40 158', { s: 'basic-soft', w: 10 })
      + g('M30 96 C14 112 16 146 36 164 C58 186 96 198 124 202 C132 178 152 152 158 124 C163 98 148 80 122 80 C104 79 92 86 80 92 C64 84 44 84 30 96Z', { f: 'crit-soft', s: 'crit', w: 2 })
      + g('M30 96 C15 112 18 146 38 162 C54 150 60 120 53 101 C47 92 38 91 30 96Z', { f: 'basic-soft', s: 'basic', w: 1.6 })
      + g('M98 92 C104 128 112 166 122 200', { s: 'crit', w: 1.2, op: 0.55 })
      + g(aortaOn, { s: 'crit', w: 16 }) + g(aortaOn, { s: 'crit-soft', w: 11 })
      + '</g>';
  }
  function rezervuar(S, x, y, w, h, lev) {
    const d = `M${x} ${y} H${x + w} V${y + h * 0.9} L${x + w * 0.62} ${y + h} H${x + w * 0.38} L${x} ${y + h * 0.9} Z`;
    const ust = y + h - h * 0.92 * lev / 100;
    return `<clipPath id="kl04a-rzc"><path d="${d}"/></clipPath>`
      + P(S, d, { f: 'paper', s: 'muted', w: 2 })
      + `<g clip-path="url(#kl04a-rzc)"><rect x="${x}" y="${ust}" width="${w}" height="${y + h - ust}" style="fill:var(--c-basic);opacity:.45"/></g>`
      + P(S, `M${x + 6} ${y + 8} V${y + h * 0.82}`, { s: 'line', w: 1.2, k: '3 4' })
      + (lev < 15 ? P(S, `M${x} ${ust} H${x + w}`, { s: 'crit', w: 2.4 }) : '');
  }
  function oksijenator(S, x, y, w, h, gazEtiket) {
    const xo = x + w * 0.58;
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" style="fill:url(#kl04a-oxg);stroke:${S.renk('muted')};stroke-width:2"/>`;
    for (let xx = x + 6; xx < xo - 3; xx += 5) s += P(S, `M${xx} ${y + 8} V${y + h - 8}`, { s: 'line', w: 1.3 });
    s += P(S, `M${xo} ${y + 4} V${y + h - 4}`, { s: 'muted', w: 1.6 });
    let z = `M${xo + 6} ${y + 12}`;
    for (let yy = y + 12; yy < y + h - 14; yy += 12) z += ` Q${x + w - 4} ${yy + 3} ${xo + 6} ${yy + 6} Q${x + w - 4} ${yy + 9} ${xo + 6} ${yy + 12}`;
    s += P(S, z, { s: 'clin', w: 1.8 });
    const gx = (x + xo) / 2, sx = (xo + x + w) / 2;
    s += S.cizgi([ [gx, y], [gx, y - 15] ], { renk: 'muted', w: 4 }) + S.cizgi([ [sx, y], [sx, y - 15] ], { renk: 'clin', w: 4 });
    if (gazEtiket) s += kk(S, gx, y - 21, 'Gas', { a: 'middle', renk: 'muted' }) + kk(S, sx + 2, y - 21, 'Agua', { a: 'middle', renk: 'clin' });
    return s;
  }
  function roller(S, cx, cy, r, a, renk) {
    const yay = (rr) => `M${cx - rr} ${cy} A${rr} ${rr} 0 0 0 ${cx + rr} ${cy}`;
    let s = P(S, yay(r + 7), { s: 'muted', w: 7 }) + P(S, yay(r), { s: renk, w: 10 }) + P(S, yay(r), { s: renk + '-soft', w: 6 });
    const ux = Math.cos(a) * (r - 8), uy = Math.sin(a) * (r - 8);
    s += P(S, `M${cx - ux} ${cy - uy} L${cx + ux} ${cy + uy}`, { s: 'ink', w: 5 });
    [1, -1].forEach((k) => { s += S.daire(cx + k * ux, cy + k * uy, 7, { dolgu: 'chip', renk: 'ink', w: 1.6 }); });
    return s + S.daire(cx, cy, 6, { dolgu: 'muted', renk: 'ink', w: 1.4 });
  }
  function santrifuj(S, cx, cy, r, a, renk, hava) {
    const R = r * 0.82;
    let s = P(S, `M${cx} ${cy - R} H${cx + r} V${cy}`, { s: renk, w: 10 }) + P(S, `M${cx} ${cy - R} H${cx + r} V${cy}`, { s: renk + '-soft', w: 6 });
    s += P(S, `M${cx - r} ${cy} H${cx}`, { s: renk, w: 10 }) + P(S, `M${cx - r} ${cy} H${cx}`, { s: renk + '-soft', w: 6 });
    s += S.daire(cx, cy, R, { dolgu: hava ? 'paper' : renk + '-soft', renk: 'muted', w: 2.4 });
    s += S.daire(cx, cy, R * 0.66, { dolgu: 'none', renk: 'line', w: 1.4 }) + S.daire(cx, cy, R * 0.34, { dolgu: 'none', renk: 'line', w: 1.4 });
    for (let k = 0; k < 3; k++) {
      const b = a + k * 2.094;
      s += P(S, `M${cx + Math.cos(b) * R * 0.3} ${cy + Math.sin(b) * R * 0.3} Q${cx + Math.cos(b + 0.6) * R * 0.6} ${cy + Math.sin(b + 0.6) * R * 0.6} ${cx + Math.cos(b + 0.9) * R * 0.92} ${cy + Math.sin(b + 0.9) * R * 0.92}`, { s: 'ink', w: 2 });
    }
    return s + S.daire(cx, cy, 5, { dolgu: 'muted', renk: 'ink', w: 1.2 });
  }
  function filtre(S, x, y, w, h) {
    let z = `M${x + 7} ${y + 14}`;
    for (let yy = y + 14; yy < y + h - 14; yy += 8) z += ` L${x + w - 7} ${yy + 4} L${x + 7} ${yy + 8}`;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" style="fill:var(--crit-soft);stroke:${S.renk('muted')};stroke-width:2"/>`
      + P(S, z, { s: 'muted', w: 1.2 }) + S.cizgi([ [x + 7, y + 6], [x + 1, y - 8] ], { renk: 'muted', w: 3 });
  }
  function olcer(S, cx, cy, yHat) {
    return S.cizgi([ [cx, yHat], [cx, cy + 9] ], { renk: 'muted', w: 2 }) + S.daire(cx, cy, 9, { dolgu: 'paper', renk: 'ink', w: 1.6 })
      + S.cizgi([ [cx, cy], [cx + 5, cy - 5] ], { renk: 'crit', w: 1.8 }) + kk(S, cx, cy - 14, 'P', { a: 'middle', c: 'k b' });
  }
  const DEVRE = {
    genis: { vb: [640, 395], kalp: [20, 20, 1], ra: [58, 148], ao: [104, 88], rez: [215, 195, 50, 120], hat: 300,
      ven: [ [58, 148], [30, 148], [30, 248], [215, 248] ], A: [305, 385], B: [430, 510], fil: [560, 215, 34, 100], olc: [535, 272],
      art: [ [577, 215], [577, 30], [104, 30], [104, 88] ], yard: [ [178, 122], [240, 122], [240, 195] ], yardEt: [186, 113],
      dh: 200, etY: 368, artEt: [340, 22], venEt: [120, 241], unitH: 90 },
    dar: { vb: [360, 440], kalp: [14, 40, 0.82], ra: [45, 145], ao: [83, 97], rez: [40, 225, 44, 120], hat: 330,
      ven: [ [45, 145], [18, 145], [18, 265], [40, 265] ], A: [110, 180], B: [215, 285], fil: [308, 230, 30, 115], olc: [297, 306],
      art: [ [323, 230], [323, 22], [83, 22], [83, 97] ], yard: [ [140, 118], [200, 118], [200, 212], [62, 212], [62, 225] ], yardEt: [206, 113],
      dh: 98, etY: 392, artEt: [200, 15], venEt: null, unitH: 74 }
  };
  VIZ.kl04a_devre = (el) => SEKIL.sahne(el, {
    baslik: 'Trayecto sanguíneo en la CEC', vb: DEVRE.genis.vb, vbDar: DEVRE.dar.vb, hareket: true, sure: 60,
    secenek: { id: 'pompa', ad: 'Bomba principal', liste: [{ d: 'r', ad: 'Bomba de rodillos' }, { d: 's', ad: 'Bomba centrífuga' }] },
    param: [{ id: 'duzey', ad: 'Nivel del reservorio', min: 0, max: 100, adim: 5, deger: 70, birim: '%' }],
    ciz: (S, t, p) => {
      const L = S.dar ? DEVRE.dar : DEVRE.genis, y0 = L.hat, rol = p.pompa === 'r', bos = p.duzey < 15;
      const [rx, ry, rw, rh] = L.rez, lvY = ry + rh - rh * 0.92 * p.duzey / 100;
      const [a1, a2] = L.A, [b1, b2] = L.B, ax = (a1 + a2) / 2, bx = (b1 + b2) / 2, r = (a2 - a1) / 2;
      const [fx, fy, fw, fh] = L.fil, fcx = fx + fw / 2;
      const aci = t * (bos && !rol ? 1.2 : 2.6);
      // Pompa önce mi (santrifüj: rezervuar → pompa → oksijenatör), sonra mı (roller: oksijenatörden sonra)?
      const pompaX = rol ? bx : ax, oksX = rol ? a1 : b1, renkAB = rol ? 'crit' : 'basic';
      const uH = L.unitH;
      let s = `<defs><linearGradient id="kl04a-oxg" x1="0" x2="1"><stop offset="0" style="stop-color:var(--c-basic-soft)"/><stop offset=".6" style="stop-color:var(--crit-soft)"/></linearGradient></defs>`;
      // hatlar
      const resA = [ [rx + rw, y0], [a1, y0] ], AB = [ [a2, y0], [b1, y0] ], Bf = [ [b2, y0], [fx, y0] ];
      s += boru(S, L.ven, 'basic', 10) + boru(S, resA, 'basic', 10) + boru(S, AB, renkAB, 10) + boru(S, Bf, 'crit', 10) + boru(S, L.art, 'crit', 10);
      s += P(S, egri(L.yard), { s: 'basic', w: 4, k: '6 5' }) + kk(S, L.yardEt[0], L.yardEt[1], 'Aspiración · venteo', { renk: 'basic' });
      s += kalp(S, ...L.kalp);
      // bileşenler
      s += rezervuar(S, rx, ry, rw, rh, p.duzey);
      s += oksijenator(S, oksX, y0 - uH / 2, a2 - a1, uH, true);
      s += rol ? roller(S, pompaX, y0, r, aci, 'crit') : santrifuj(S, pompaX, y0, r, aci, 'basic', bos);
      s += filtre(S, fx, fy, fw, fh) + olcer(S, L.olc[0], L.olc[1], y0);
      // yükseklik farkı
      s += P(S, `M${L.ra[0]} ${L.ra[1]} H${L.dh + 6}`, { s: 'muted', w: 1.2, k: '4 4' }) + P(S, `M${rx} ${lvY} H${L.dh - 6}`, { s: 'muted', w: 1.2, k: '4 4' })
        + S.ok([ [L.dh, L.ra[1] + 2], [L.dh, lvY - 2] ], { renk: 'muted', w: 1.6, cift: true }) + S.t(L.dh + 6, (L.ra[1] + lvY) / 2 + 5, 'Δh', { c: 'b', renk: 'muted' });
      // akış noktaları
      const gec = !bos;               // düzey yeterli: kan akar
      const havaGider = bos && rol;   // roller pompa hava itebilir
      s += akim(S, L.ven, t, 'basic') + (p.duzey > 0 ? akim(S, resA, t, 'basic') : '');
      const ileri = [AB, Bf, L.art];
      ileri.forEach((yol, i) => {
        if (gec) s += akim(S, yol, t, i === 0 ? renkAB : 'crit');
        else if (havaGider) s += S.akis(yol, t, { renk: 'paper', r: 4.5, n: Math.max(1, Math.round(uzunluk(yol) / 60)), hiz: 55 / uzunluk(yol) });
      });
      if (havaGider) s += S.rozet(L.art[1][0] - (S.dar ? 70 : 120), L.art[1][1] + (S.dar ? 22 : 24), 'Aire → paciente', { dolgu: 'crit-soft', renk: 'crit' });
      if (bos && !rol) s += S.rozet(pompaX, y0 - r - 22, 'Cesa el flujo', { dolgu: 'warn-soft', renk: 'warn' });
      // etiketler
      const et = (x, sat) => S.t(x, L.etY, sat, { a: 'middle', c: 'k', lh: 16 });
      s += et(rx + rw / 2 - (S.dar ? 4 : 0), ['Reservorio', 'venoso']) + et(rol ? ax : bx, ['Oxigenador +', 'intercambiador de calor'])
        + et(pompaX, [rol ? 'B. de rodillos' : 'B. centrífuga', '']) + et(fcx, ['Filtro', 'arterial']);
      s += kk(S, L.artEt[0], L.artEt[1], 'Línea art. → aorta ascendente', { a: 'middle', renk: 'crit' });
      if (L.venEt) s += kk(S, L.venEt[0], L.venEt[1], 'Línea venosa', { a: 'middle', renk: 'basic' });
      return s;
    },
    metin: (p) => {
      const rol = p.pompa === 'r';
      let m = O('devre')[rol ? 0 : 1][1];
      if (p.duzey < 15) m += rol
        ? ' <b>El reservorio se vacía:</b> la bomba de rodillos puede empujar aire hasta la arteria del paciente, lo que puede causar daño orgánico e incluso la muerte. [[K7 s. 807]] Por eso es importante la alarma de nivel bajo. [[K7 s. 812]]'
        : ' <b>El reservorio se vacía:</b> la bomba centrífuga no es oclusiva y no puede bombear aire al paciente. [[K7 s. 814]]';
      else m += ' La diferencia de altura (Δh) entre el paciente y el reservorio situado más abajo permite el drenaje venoso. [[K7 s. 812]]';
      return m;
    }
  });

  /* ================= 2) Roller pompa, vent ve antegrad kateter resimleri ================= */
  function resim(el, id, baslik, dosya, boy, yerler) {
    return SEKIL.cizim(el, { baslik, giris: O(id)[0][1],
      gorunumler: [{ ad: baslik, resim: dosya, en: 1024, boy,
        noktalar: O(id).map(([ad, metin], i) => ({ ad, metin, x: yerler[i][0], y: yerler[i][1] })) }]
    });
  }
  VIZ.kl04a_pompa = (el) => resim(el, 'pompa', 'Cabezal de rodillos', '../img/klinik/04a-roller.webp', 1024, [ [512, 493], [188, 491], [516, 871] ]);
  VIZ.kl04a_yardim = (el) => resim(el, 'yardim', 'Venteo del VI', '../img/klinik/04a-vent.webp', 1273, [ [120, 202], [614, 277], [615, 479], [566, 858] ]);
  VIZ.kl04a_antegrad = (el) => resim(el, 'antegrad', 'Catéter de cardioplejía anterógrada', '../img/klinik/04a-antegrad.webp', 1121, [ [464, 269], [441, 625], [600, 715], [477, 921] ]);

  /* ================= 3) Sıcaklık – oksijen gereksinimi eğrisi ================= */
  const ARALIK = [
    { d: '0', ad: 'CEC tibia', a: 30, b: 35, sira: 4 },
    { d: '1', ad: 'Hipotermia sistémica', a: 20, b: 32, sira: 3 },
    { d: '2', ad: 'Hipotermia profunda', a: 15, b: 18, sira: 2 },
    { d: '3', ad: 'Miocardio', a: 10, b: 15, sira: 1 }
  ];
  const gereksinim = (T) => 100 * Math.pow(2, (T - 37) / 10);
  VIZ.kl04a_sogutma = (el) => SEKIL.grafik(el, {
    baslik: 'Demanda metabólica de oxígeno al descender la temperatura', vb: [620, 330], vbDar: [380, 380],
    x: { min: 10, max: 37, ad: 'Temperatura (°C)', adimlar: [10, 15, 20, 25, 30, 35] },
    y: { min: 0, max: 100, ad: 'Demanda de O₂ (37 °C = 100%)', adimlar: [0, 25, 50, 75, 100] },
    secenek: { id: 'ar', ad: 'Intervalo', liste: ARALIK.map((a) => ({ d: a.d, ad: a.ad })) },
    param: [{ id: 'T', ad: 'Temp.', min: 10, max: 37, adim: 1, deger: 27, birim: '°C' }],
    egriler: [{ f: (x) => gereksinim(x), renk: 'basic', ad: 'Mitad por ↓10 °C', adYer: 0.42 }],
    bolgeler: (p) => { const a = ARALIK[+p.ar]; return [{ x1: a.a, x2: a.b, renk: 'accent-soft' }]; },
    dikey: (p) => [{ x: p.T, renk: 'clin' }],
    ek: (S, p, X, Y) => ARALIK.map((a) => {
      const on = a.d === p.ar, y = Y(a.sira * 7 - 2);
      return S.cizgi([ [X(a.a), y], [X(a.b), y] ], { renk: on ? 'accent' : 'muted', w: on ? 6 : 3.5 })
        + (a.d === '3' ? S.t(X(a.b) + 6, y + 5, 'Miocardio', { c: 'k', renk: on ? 'accent' : 'muted' })
          : S.t(X(a.a) - 6, y + 5, a.d === '2' ? 'Profundo' : a.d === '1' ? 'Sistémico' : 'Tibio', { c: 'k', a: 'end', renk: on ? 'accent' : 'muted' }));
    }).join(''),
    noktalar: (p) => [{ x: p.T, y: gereksinim(p.T), renk: 'clin' }],
    okuma: (p) => {
      const v = Math.round(gereksinim(p.T)), a = ARALIK[+p.ar];
      const ic = ARALIK.filter((z) => p.T >= z.a && p.T <= z.b).map((z) => z.ad.toLocaleLowerCase(document.documentElement.lang || 'tr'));
      let m = `A ${p.T} °C, la demanda de oxígeno equivale aproximadamente al <b>${v}%</b> de la demanda a 37 °C; la demanda suele reducirse a la mitad por cada descenso de 10 °C. [[K7 s. 816]] `;
      if (ic.length) m += `Esta temperatura está en el intervalo ${ic.join(' ve ')}. `;
      return m + (a.d === '3'
        ? 'La temperatura miocárdica suele medirse directamente y el objetivo habitual es de 10–15 °C; este valor es distinto de los intervalos de temperatura central. [[K7 s. 816–817]]'
        : O('sogutma')[+a.d][1]);
    }
  });

  /* ================= 4) Klemp altındaki miyokard: duvar kesiti ================= */
  function bez(P0, C, P1, u) { const v = 1 - u; return [v * v * P0[0] + 2 * v * u * C[0] + u * u * P1[0], v * v * P0[1] + 2 * v * u * C[1] + u * u * P1[1]]; }
  const KOR_DEGER = [
    { sun: 0.03, ger: 0.45 },
    { sun: 0.45, ger: 0.95 },
    { sun: 0.62, ger: 0.5 }
  ];
  VIZ.kl04a_koruma = (el) => SEKIL.sahne(el, {
    baslik: 'Aporte y demanda de oxígeno en la pared del ventrículo izquierdo', vb: [600, 280], vbDar: [360, 450], hareket: true, sure: 12,
    secenek: { id: 'd', ad: 'Estado', liste: O('koruma').map(([ad], i) => ({ d: String(i), ad })) },
    ciz: (S, t, p) => {
      const d = +p.d, dar = S.dar;
      const x0 = dar ? 18 : 30, x1 = dar ? 342 : 380, yE = dar ? 70 : 74;
      const th = d === 1 ? 82 : 118;                 // distansiyonda duvar incelir
      const titre = d === 1 ? Math.sin(t * 23) * 1.6 : 0;
      const P0 = [x0, yE + 20], C = [(x0 + x1) / 2, yE - 14], P1 = [x1, yE + 20];
      const ust = (u) => bez(P0, C, P1, u), alt = (u) => { const q = ust(u); return [q[0], q[1] + th + titre * Math.sin(u * 30)]; };
      const N = 24, us = [...Array(N + 1).keys()].map((i) => i / N);
      const duvar = 'M' + us.map((u) => S0(ust(u))).join(' L') + ' L' + us.slice().reverse().map((u) => S0(alt(u))).join(' L') + 'Z';
      let s = `<defs><linearGradient id="kl04a-myo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--crit-soft)"/><stop offset="1" style="stop-color:var(--crit);stop-opacity:.45"/></linearGradient></defs>`;
      // LV boşluğu
      const bosY = alt(0.5)[1];
      s += P(S, `M${x0} ${bosY + 6} Q${(x0 + x1) / 2} ${bosY + 40} ${x1} ${bosY + 6}`, { s: 'line', w: 1.2, k: '4 4' });
      s += S.t((x0 + x1) / 2, bosY + (d === 1 ? 54 : 34), 'Cavidad del VI', { a: 'middle', c: 'k m' });
      s += P(S, duvar, { f: 'url(#kl04a-myo)', s: 'crit', w: 1.6 });
      // subendokard bandı
      const subTop = us.map((u) => { const a = alt(u); return [a[0], a[1] - th * 0.28]; });
      s += P(S, 'M' + subTop.map(S0).join(' L'), { s: 'crit', w: 1, k: '2 4', op: 0.7 });
      // iskemi gölgesi
      const golge = (u1, u2, alttan) => {
        const uu = us.filter((u) => u >= u1 && u <= u2);
        const top = uu.map((u) => alttan ? [alt(u)[0], alt(u)[1] - th * 0.28] : ust(u));
        const bot = uu.slice().reverse().map(alt);
        return P(S, 'M' + top.map(S0).join(' L') + ' L' + bot.map(S0).join(' L') + 'Z', { f: 'warn', op: 0.18 + 0.12 * Math.sin(t * 3) });
      };
      if (d === 0) s += golge(0, 1, false);
      if (d === 1) s += golge(0, 1, true);
      if (d === 2) s += golge(0.6, 1, false);
      // epikardiyal koroner arter + aort kökü
      const art = us.map((u) => { const q = ust(u); return [q[0], q[1] - 7]; });
      const artRenk = d === 0 ? 'muted' : 'crit';
      s += boru(S, art, artRenk, 9, 1, egri);
      if (d === 2) { const q = ust(0.55); s += P(S, `M${q[0] - 9} ${q[1] - 12} Q${q[0]} ${q[1] - 6} ${q[0] + 9} ${q[1] - 12}`, { f: 'warn-soft', s: 'warn', w: 1.4 }) + P(S, `M${q[0] - 9} ${q[1] - 2} Q${q[0]} ${q[1] - 8} ${q[0] + 9} ${q[1] - 2}`, { f: 'warn-soft', s: 'warn', w: 1.4 }); }
      // aort klempi (klemp kapalıyken)
      const k0 = art[0];
      if (d === 0) s += `<rect x="${k0[0] - 3}" y="${k0[1] - 20}" width="9" height="40" rx="3" style="fill:${S.renk('muted')};stroke:${S.renk('ink')};stroke-width:1.2"/>` + kk(S, k0[0] + 10, k0[1] - 20, 'Pinza aórtica', { c: 'k b' });
      else s += kk(S, k0[0] + 4, k0[1] - 14, d === 2 ? 'Pinza abierta · injerto' : 'Flujo coronario', { c: 'k', renk: 'crit' });
      // penetran dallar
      const dallar = [0.12, 0.3, 0.48, 0.66, 0.84];
      dallar.forEach((u) => {
        const a = ust(u), b = alt(u), m1 = [a[0] + 4, a[1] + th * 0.45], m2 = [b[0], b[1] - th * 0.3];
        const sik = d === 1, yol1 = [ [a[0], a[1] - 2], m1, m2 ], yol2 = [m2, [b[0] - 14, b[1] - 6]], yol3 = [m2, [b[0] + 14, b[1] - 6]];
        const distal = d === 2 && u > 0.55, kapali = d === 0;
        const op = kapali ? 0.35 : distal ? 0.45 : 1;
        s += P(S, egri(yol1), { s: kapali ? 'muted' : 'crit', w: 3, op });
        [yol2, yol3].forEach((y) => { s += P(S, egri(y), { s: kapali ? 'muted' : 'crit', w: sik ? 1 : 2.4, op: sik ? 0.5 : op }); });
        if (!kapali) {
          s += S.akis(yol1, t, { renk: 'crit', r: 2.6, n: distal ? 1 : 2, hiz: distal ? 0.18 : 0.45 });
          if (!sik && !distal) s += S.akis(yol2, t, { renk: 'crit', r: 2.2, n: 1, hiz: 0.6 }) + S.akis(yol3, t, { renk: 'crit', r: 2.2, n: 1, hiz: 0.6 });
        }
      });
      if (d !== 0) s += akim(S, art.slice(0, d === 2 ? 14 : N + 1), t, 'crit', { r: 3, v: 70 });
      if (d === 2) s += akim(S, art.slice(14), t, 'crit', { r: 3, v: 25, n: 1 });
      // distansiyon: boşluk basıncı
      if (d === 1) [0.25, 0.5, 0.75].forEach((u) => { const b = alt(u); s += S.ok([ [b[0], b[1] + 30], [b[0], b[1] + 6] ], { renk: 'basic', w: 2.2 }); });
      // katman etiketleri
      s += kk(S, x1 - 4, ust(1)[1] - 18, 'Epicardio', { a: 'end', renk: 'muted' }) + kk(S, x1 - 4, alt(1)[1] + 16, 'Subendocardio', { a: 'end', renk: 'crit' });
      // göstergeler
      const g = KOR_DEGER[d], ph = d === 0 ? Math.min(1, (t % 12) / 9) : 0;
      const fos = d === 0 ? 1 - 0.75 * ph : d === 1 ? 0.55 : 0.72, asi = d === 0 ? 0.15 + 0.75 * ph : d === 1 ? 0.45 : 0.3;
      const satir = [ ['Aporte de O₂', g.sun, 'ok'], ['Demanda de O₂', g.ger, 'warn'], ['Fosfato de alta energía', fos, 'clin'], ['Acidosis', asi, 'crit'] ];
      const gx = dar ? 30 : 410, gy = dar ? 290 : 46, gw = dar ? 300 : 170, ara = dar ? 40 : 52;
      satir.forEach(([ad, v, r], i) => {
        const y = gy + i * ara;
        s += kk(S, gx, y, ad) + `<rect x="${gx}" y="${y + 8}" width="${gw}" height="12" rx="6" style="fill:var(--chip)"/>`
          + `<rect x="${gx}" y="${y + 8}" width="${Math.max(6, gw * v)}" height="12" rx="6" style="fill:${S.renk(r)}"/>`;
      });
      return s;
    },
    metin: (p) => O('koruma')[+p.d][1]
  });

  /* ================= 5) Kardiyoplejinin koroner yataktaki yolu ================= */
  VIZ.kl04a_pleji = (el) => SEKIL.sahne(el, {
    baslik: 'Distribución de la cardioplejía anterógrada y retrógrada', vb: [460, 330], vbDar: [460, 330], hareket: true, sure: 40,
    secenek: { id: 'y', ad: 'Vía', liste: O('pleji').map(([ad], i) => ({ d: String(i), ad })) },
    param: [{ id: 'dar', ad: 'Grado de estenosis (esquemático)', min: 0, max: 90, adim: 10, deger: 70, birim: '%' }],
    ciz: (S, t, p) => {
      const y = +p.y, dr = p.dar / 100, ante = y !== 1, retro = y !== 0;
      const eA = ante ? 1 : 0.85, eB = Math.max(ante ? 1 - dr : 0, retro ? 0.85 : 0);
      let s = '';
      // sağ atriyum ve vena kavalar
      s += boru(S, [ [410, 140], [410, 160] ], 'basic', 16) + boru(S, [ [410, 300], [410, 262] ], 'basic', 16);
      s += P(S, 'M380 166 C366 186 368 238 386 262 C404 276 436 272 446 252 C458 226 454 182 440 164 C426 148 394 150 380 166Z', { f: 'basic-soft', s: 'basic', w: 2 });
      s += S.t(430, 212, ['Aurícula', 'derecha'], { a: 'middle', c: 'k', renk: 'basic' });
      // aorta, klemp, kapak
      s += P(S, 'M40 14 L40 200 Q60 214 80 200 L80 14', { f: 'crit-soft', s: 'crit', w: 2 });
      s += P(S, 'M42 200 Q50 186 60 200 Q70 186 78 200', { f: 'paper', s: 'warn', w: 1.8 });
      s += `<rect x="22" y="44" width="76" height="9" rx="3" style="fill:${S.renk('muted')};stroke:${S.renk('ink')};stroke-width:1.2"/>` + P(S, 'M22 48 L4 40', { s: 'muted', w: 5 });
      s += kk(S, 104, 52, 'Pinza aórtica', { c: 'k b' }) + kk(S, 60, 228, 'Válvula aórtica', { a: 'middle', renk: 'warn' });
      // koroner arterler
      const A = [ [80, 100], [120, 88], [160, 80], [198, 80] ], B = [ [80, 150], [115, 162], [150, 175], [198, 185] ];
      s += boru(S, A, 'crit', 9, 1, egri) + boru(S, B, 'crit', 9, 1, egri);
      if (dr > 0) {
        const h = 2 + dr * 4.5;
        s += P(S, `M${118} ${157} Q125 ${157 + h} 133 ${161}`, { f: 'warn', s: 'warn', w: 1.5 }) + P(S, `M${116} ${171} Q125 ${171 - h} 135 ${173}`, { f: 'warn', s: 'warn', w: 1.5 });
        s += kk(S, 125, 198, 'Estenosis', { a: 'middle', c: 'k b', renk: 'warn' });
      }
      // miyokard yatakları
      const yatak = (y1, e, ad) => {
        let g = P(S, `M198 ${y1 + 8} Q205 ${y1 - 6} 240 ${y1} Q282 ${y1 - 4} 286 ${y1 + 18} Q292 ${y1 + 50} 280 ${y1 + 64} Q244 ${y1 + 74} 206 ${y1 + 64} Q192 ${y1 + 40} 198 ${y1 + 8}Z`, { f: 'crit-soft', s: 'crit', w: 1.6 });
        g += P(S, `M198 ${y1 + 8} Q205 ${y1 - 6} 240 ${y1} Q282 ${y1 - 4} 286 ${y1 + 18} Q292 ${y1 + 50} 280 ${y1 + 64} Q244 ${y1 + 74} 206 ${y1 + 64} Q192 ${y1 + 40} 198 ${y1 + 8}Z`, { f: 'clin', op: 0.06 + 0.32 * e });
        for (let k = 0; k < 4; k++) g += P(S, `M204 ${y1 + 14 + k * 13} q12 -6 24 0 t24 0 t24 0 t20 0`, { s: 'crit', w: 1, op: 0.55 });
        return g + S.t(242, y1 + 34, ad, { a: 'middle', c: 'k b', lh: 15 });
      };
      s += yatak(46, eA, ['Lecho', 'sano']) + yatak(150, eB, ['Estenosis', '(zona distal)']);
      // koroner venler ve sinüs
      const VA = [ [286, 80], [316, 90], [334, 132] ], VB = [ [286, 186], [316, 176], [334, 142] ], SIN = [ [334, 136], [362, 158], [386, 184] ];
      s += boru(S, VA, 'basic', 7, 1, egri) + boru(S, VB, 'basic', 7, 1, egri) + boru(S, SIN, 'basic', 11, 1, egri);
      s += kk(S, 352, 120, 'Seno coronario', { renk: 'basic' });
      // kateterler
      const KA = [ [6, 114], [40, 116], [58, 120] ], KR = [ [410, 324], [410, 262], [398, 214], [386, 186], [352, 156] ];
      s += P(S, egri(KA), { s: ante ? 'clin' : 'line', w: 5 }) + kk(S, 88, 130, 'Anterógrada', { renk: ante ? 'clin' : 'muted', c: 'k b' });
      s += P(S, egri(KR), { s: retro ? 'clin' : 'line', w: 5 });
      s += `<ellipse cx="366" cy="167" rx="9" ry="6" transform="rotate(38 366 167)" style="fill:${S.renk(retro ? 'clin-soft' : 'paper')};stroke:${S.renk(retro ? 'clin' : 'line')};stroke-width:1.6"/>`;
      s += kk(S, 398, 322, 'Retrógrada', { a: 'end', renk: retro ? 'clin' : 'muted', c: 'k b' });
      // akış
      const yA = [ [58, 120], [80, 100], [120, 88], [160, 80], [198, 80], [242, 80], [286, 80] ];
      const yB = [ [58, 120], [80, 150], [115, 162], [150, 175], [198, 185], [242, 186], [286, 186] ];
      if (ante) {
        s += akim(S, KA, t, 'clin', { n: 2 }) + akim(S, yA, t, 'clin');
        s += S.akis(yB, t, { renk: 'clin', r: 3.2, n: Math.max(0, Math.round(7 * (1 - dr))), hiz: 55 / uzunluk(yB) });
        s += akim(S, [...VA, ...SIN.slice(1)], t, 'basic', { r: 2.6 });
      }
      if (retro) {
        s += akim(S, KR.slice(0, 4), t, 'clin', { n: 3 });
        s += akim(S, [ [352, 156], [334, 134], [316, 90], [286, 80], [242, 80] ], t, 'clin');
        s += akim(S, [ [352, 156], [334, 144], [316, 176], [286, 186], [242, 186] ], t, 'clin');
      }
      return s;
    },
    metin: (p) => {
      const y = +p.y, m = O('pleji')[y][1];
      if (y === 1) return m;
      return m + (p.dar >= 50 ? ' Con el control deslizante, observe que cuanto mayor es la estenosis, menor es la proporción de solución anterógrada que llega al lecho distal (esquemático). [[K7 s. 819]]' : '');
    }
  });

  /* ================= 6) Reperfüzyon basıncı ================= */
  const DONUS = [ [0, 6], [6, 10], [10, 16], [16, 26] ];
  const donusP = (x) => x < 4 ? 62 : x < 6 ? S1(62, 40, (x - 4) / 2) : x < 10 ? 40 : x < 16 ? S1(40, 70, (x - 10) / 6) : 70;
  const S1 = (a, b, u) => a + (b - a) * (0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, Math.min(1, u))));
  VIZ.kl04a_donus = (el) => SEKIL.grafik(el, {
    baslik: 'Presión de perfusión sistémica al abrir la pinza', vb: [620, 330], vbDar: [380, 360],
    x: { min: 0, max: 30, ad: 'Tiempo (esquemático)', adimlar: [] },
    y: { min: 0, max: 100, ad: 'Presión de perfusión (mmHg)', adimlar: [0, 40, 70, 100] },
    secenek: { id: 'e', ad: 'Fase', liste: O('donus').map(([ad], i) => ({ d: String(i), ad })) },
    egriler: [{ f: (x) => donusP(x), renk: 'crit', w: 3.5 }],
    bolgeler: (p) => { const [a, b] = DONUS[+p.e]; return [{ x1: a, x2: b, renk: 'accent-soft', ad: p.e === '3' ? '5–10 min' : '' }]; },
    dikey: () => [{ x: 6, ad: 'Se abre la pinza', renk: 'clin' }, { x: 26, ad: 'Separación', renk: 'muted' }],
    yatay: () => [{ y: 40, ad: '≈40' }, { y: 70, ad: '≈70' }],
    ek: (S, p, X, Y) => p.e === '0' ? S.ok([ [X(3), Y(78)], [X(5.4), Y(46)] ], { renk: 'accent', w: 2 }) + S.t(X(3), Y(82), 'reducir', { a: 'middle', c: 'k b', renk: 'accent' }) : '',
    noktalar: (p) => { const [a, b] = DONUS[+p.e], x = (a + b) / 2; return [{ x, y: donusP(x), renk: 'accent' }]; },
    okuma: (p) => O('donus')[+p.e][1]
  });

  /* ================= 7) Devre yüzeyinde kan elemanları ================= */
  const YARI = (k) => ((Math.sin(k * 12.9898) * 43758.5453) % 1 + 1) % 1;
  VIZ.kl04a_yanit = (el) => SEKIL.sahne(el, {
    baslik: 'Complemento, plaquetas y leucocitos en la sangre en contacto con la superficie del circuito', vb: [600, 290], vbDar: [360, 360], hareket: true, sure: 60,
    secenek: { id: 'h', ad: 'Diana', liste: O('yanit').map(([ad], i) => ({ d: String(i), ad })) },
    ciz: (S, t, p) => {
      const h = +p.h, W = S.w, dar = S.dar, yU = 20, yA = dar ? 254 : 214, ic1 = yU + 16, ic2 = yA;
      let s = '';
      // lümen ve hortum duvarı
      s += `<rect x="0" y="${ic1}" width="${W}" height="${ic2 - ic1}" style="fill:var(--crit-soft)"/>`;
      [yU, yA].forEach((y) => {
        s += `<rect x="0" y="${y}" width="${W}" height="16" style="fill:var(--chip);stroke:${S.renk('muted')};stroke-width:1.2"/>`;
        for (let x = 6; x < W; x += 12) s += P(S, `M${x} ${y + 14} l8 -12`, { s: 'line', w: 1 });
      });
      s += kk(S, 8, yU - 6, 'Superficie interna del circuito (superficie extraña)', { renk: 'muted' });
      const hiz = 26, kay = (x0, v) => ((x0 + t * v) % (W + 24)) - 12;
      s += `<clipPath id="kl04a-lum"><rect x="0" y="0" width="${W}" height="${S.h}"/></clipPath><g clip-path="url(#kl04a-lum)">`;
      // eritrositler
      for (let k = 0; k < (dar ? 10 : 16); k++) {
        const x = kay(YARI(k) * W, hiz * (0.8 + YARI(k + 50) * 0.4)), y = ic1 + 30 + YARI(k + 9) * (ic2 - ic1 - 60);
        s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="9" ry="5" style="fill:var(--crit);opacity:.32"/>`;
      }
      // kompleman
      const opK = h === 0 ? 1 : 0.25;
      for (let k = 0; k < (dar ? 7 : 11); k++) {
        const x = 20 + k * (W - 40) / (dar ? 6 : 10), on = h === 0;
        s += `<g style="opacity:${opK}">` + P(S, `M${x} ${ic1} l-4 8 M${x} ${ic1} l4 8 M${x} ${ic2} l-4 -8 M${x} ${ic2} l4 -8`, { s: 'clin', w: 2 }) + '</g>';
        if (on) {
          const u = ((t * 0.35 + YARI(k)) % 1);
          s += S.daire(x + u * 40, ic1 + 10 + u * 50, 3, { dolgu: 'clin', renk: 'clin', w: 1 }) + S.daire(x - u * 30, ic2 - 10 - u * 45, 3, { dolgu: 'clin', renk: 'clin', w: 1 });
        }
      }
      // trombositler: yüzey boyunca ilerledikçe glikoprotein reseptörleri azalır
      const opT = h === 1 ? 1 : 0.3;
      for (let k = 0; k < (dar ? 6 : 9); k++) {
        const x = kay(YARI(k + 20) * W, hiz * 0.9), y = (k % 2 ? ic1 + 22 : ic2 - 22) + YARI(k + 3) * 8;
        const kalan = Math.max(0, Math.round(4 * (1 - Math.max(0, x) / W)));
        let g = `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="7" ry="3.4" style="fill:var(--warn);stroke:var(--paper);stroke-width:1"/>`;
        for (let r = 0; r < kalan; r++) { const a = r * 1.57 + 0.6; g += P(S, `M${x + Math.cos(a) * 7} ${y + Math.sin(a) * 3.4} l${Math.cos(a) * 5} ${Math.sin(a) * 5}`, { s: 'warn', w: 1.6 }); }
        s += `<g style="opacity:${opT}">${g}</g>`;
      }
      for (let k = 0; k < (dar ? 3 : 5); k++) { const x = 40 + k * (W - 80) / (dar ? 2 : 4); s += `<ellipse cx="${x}" cy="${ic2 - 3}" rx="11" ry="3" style="fill:var(--warn);opacity:${opT * 0.85}"/>`; }
      // lökositler
      const opL = h === 2 ? 1 : 0.3;
      for (let k = 0; k < (dar ? 2 : 3); k++) {
        const x = kay(YARI(k + 40) * W, hiz * 0.55), y = k % 2 ? ic1 + 30 : ic2 - 30, akt = x > W * 0.35;
        let g = S.daire(x, y, 12, { dolgu: 'basic-soft', renk: 'basic', w: 1.6 });
        if (akt) g += P(S, `M${x + 11} ${y - 4} q8 -4 6 -10 M${x - 10} ${y + 6} q-9 2 -8 9`, { s: 'basic', w: 2 });
        g += P(S, `M${x - 6} ${y - 2} q3 -6 6 -1 q3 -6 6 1 q2 6 -4 5 q-6 3 -8 -5Z`, { f: 'basic', s: 'basic', w: 1 });
        if (akt && h === 2) for (let r = 0; r < 4; r++) { const a = t * 2 + r * 1.57, R = 16 + ((t * 18 + r * 5) % 14); g += `<circle cx="${(x + Math.cos(a) * R).toFixed(1)}" cy="${(y + Math.sin(a) * R).toFixed(1)}" r="2.2" style="fill:var(--accent)"/>`; }
        s += `<g style="opacity:${opL}">${g}</g>`;
      }
      s += '</g>';
      // etiketler ve hedef rozetleri
      if (h === 0) {
        const hedef = ['Coagulación', 'Plaquetas', 'Plasminógeno', 'Calicreína'];
        hedef.forEach((ad, i) => {
          const x = dar ? (i % 2 ? 260 : 100) : 90 + i * 140, y = dar ? (i < 2 ? 296 : 330) : 256;
          s += S.rozet(x, y, ad, { dolgu: 'clin-soft', renk: 'clin' });
        });
        s += kk(S, W - 8, ic1 + 20, 'C3 · vías alternativa + clásica', { a: 'end', c: 'k b', renk: 'clin' });
      } else if (h === 1) {
        s += kk(S, W - 8, ic1 + 20, 'Receptores GP ↓ →', { a: 'end', c: 'k b', renk: 'warn' })
          + S.rozet(W / 2, dar ? 300 : 256, 'Disfunción → tendencia al sangrado', { dolgu: 'warn-soft', renk: 'warn' });
      } else {
        s += kk(S, W - 8, ic1 + 20, 'Leucocitos activados · radicales de O₂', { a: 'end', c: 'k b', renk: 'basic' })
          + S.rozet(W / 2, dar ? 300 : 256, 'Respuesta inflamatoria sistémica', { dolgu: 'basic-soft', renk: 'basic' });
      }
      s += S.ok([ [8, (ic1 + ic2) / 2], [44, (ic1 + ic2) / 2] ], { renk: 'crit', w: 2 }) + kk(S, 50, (ic1 + ic2) / 2 + 5, 'sangre', { renk: 'crit' });
      return s;
    },
    metin: (p) => O('yanit')[+p.h][1]
  });

  /* ================= 8) KPB başlarken ve sürerken ilaç düzeyi ================= */
  const ILAC = [
    { f: (x) => x < 3 ? 100 : S1(100, 56, (x - 3) / 0.5), ad: 'hidrosoluble', renk: 'basic' },
    { f: (x) => x < 3 ? 100 : S1(100, 95, (x - 3) / 0.5), ad: 'fentanilo · sufentanilo', renk: 'clin' },
    { f: (x) => x < 3 ? 100 : x < 3.5 ? S1(100, 86, (x - 3) / 0.5) : 86 + 7 * (x - 3.5), ad: 'infusión a ritmo fijo', renk: 'crit' }
  ];
  VIZ.kl04a_ilac = (el) => SEKIL.grafik(el, {
    baslik: 'Concentración sanguínea del fármaco al iniciarse y durante la CEC', vb: [620, 330], vbDar: [380, 360],
    x: { min: 0, max: 10, ad: 'Tiempo (esquemático)', adimlar: [] },
    y: { min: 0, max: 150, ad: 'Concentración sanguínea (antes de la CEC = 100)', adimlar: [0, 100] },
    secenek: { id: 'i', ad: 'Fármaco', liste: O('ilac').map(([ad], i) => ({ d: String(i), ad })) },
    egriler: ILAC.map((c, i) => ({ f: c.f, renk: c.renk, w: 3, ad: c.ad, adYer: i === 1 ? 0.78 : i === 0 ? 0.5 : 0.9, goster: (p) => true, kesik: false })),
    dikey: () => [{ x: 3, ad: 'Inicio CEC', renk: 'muted' }],
    ek: (S, p, X, Y) => {
      const i = +p.i, x = i === 2 ? 8 : 4.2;
      let s = S.daire(X(x), Y(ILAC[i].f(x)), 9, { dolgu: 'none', renk: 'accent', w: 2.5 });
      if (i === 0) s += S.ok([ [X(3.6), Y(104)], [X(3.6), Y(60)] ], { renk: 'accent', w: 2 }) + S.t(X(3.9), Y(80), ['Dilución', 'Vd ↑'], { c: 'k b', renk: 'accent', lh: 15 });
      if (i === 2) s += S.t(X(6.2), Y(142), 'eliminación ↓ · metabolismo ↓', { a: 'middle', c: 'k b', renk: 'accent' });
      return s;
    },
    okuma: (p) => O('ilac')[+p.i][1]
  });

  /* ================= 9) Cerrahi adım ve arter basıncı ================= */
  function damarlar(S, d, t) {
    let s = '';
    const kava = d === 0, kapali = d === 1, acik = d === 2;
    // vena kavalar + sağ atriyum
    s += boru(S, [ [40, 0], [40, 72] ], 'basic', 15) + boru(S, [ [40, 250], [40, 150] ], 'basic', 15);
    const ra = kava ? 'M30 76 C14 92 20 140 34 152 C44 140 46 92 30 76Z' : 'M30 76 C8 92 10 140 34 154 C60 146 64 96 30 76Z';
    s += P(S, ra, { f: 'basic-soft', s: 'basic', w: 2 });
    if (kava) s += P(S, 'M-4 104 Q18 100 26 114 Q20 128 -4 126', { f: 'chip', s: 'muted', w: 2.4 });
    // sol ventrikül
    const k = kava ? 0.86 : kapali ? 1.1 : 1;
    s += `<g transform="translate(135 150) scale(${k}) translate(-135 -150)">` + P(S, 'M92 92 C78 140 100 204 140 218 C176 204 192 150 180 102 C162 80 112 80 92 92Z', { f: 'crit-soft', s: 'crit', w: 2 }) + '</g>';
    // aorta
    const ao = 'M136 88 C134 62 132 44 140 30 C156 6 206 6 216 34 C220 46 218 60 218 78 L218 206';
    s += P(S, ao, { s: 'crit', w: 15 }) + P(S, ao, { s: 'crit-soft', w: 10 });
    const il = acik ? 9 : 6;
    s += P(S, 'M218 206 Q212 230 196 250', { s: 'crit', w: il + 4 }) + P(S, 'M218 206 Q226 230 240 250', { s: 'crit', w: il + 4 });
    s += P(S, 'M218 206 Q212 230 196 250', { s: 'crit-soft', w: il }) + P(S, 'M218 206 Q226 230 240 250', { s: 'crit-soft', w: il });
    // klemp
    if (kapali) s += `<rect x="198" y="118" width="40" height="8" rx="3" style="fill:${S.renk('muted')};stroke:${S.renk('ink')};stroke-width:1.2"/>` + S.ok([ [206, 112], [170, 98] ], { renk: 'crit', w: 2 });
    if (acik) {
      s += `<g style="opacity:.35"><rect x="228" y="110" width="30" height="7" rx="3" style="fill:${S.renk('muted')}"/></g>`;
      s += S.akis([ [196, 250], [218, 206], [218, 90] ], t, { renk: 'warn', r: 3, n: 4, hiz: 0.35 }) + S.akis([ [240, 250], [218, 206], [218, 90] ], t + 0.7, { renk: 'warn', r: 3, n: 3, hiz: 0.35 });
    }
    // dolum akımı
    s += S.akis([ [40, 150], [34, 120], [70, 130], [110, 150] ], t, { renk: 'basic', r: 3, n: kava ? 1 : 3, hiz: kava ? 0.2 : 0.5 });
    return s;
  }
  function dalga(ph) {
    if (ph < 0.14) return Math.sin(ph / 0.14 * Math.PI / 2);
    if (ph < 0.36) return 1 - 0.32 * (ph - 0.14) / 0.22;
    if (ph < 0.42) return 0.68 + 0.08 * Math.sin((ph - 0.36) / 0.06 * Math.PI);
    return 0.68 * Math.exp(-(ph - 0.42) * 2.6) - 0.15 * (ph - 0.42);
  }
  const DURUM = [ { sis: 0.45, dia: 0.3, et: 'manipulación de cavas / corazón' }, { sis: 0.95, dia: 0.52, et: 'cierre de pinza' }, { sis: 0.3, dia: 0.15, et: 'apertura de pinza' } ];
  VIZ.kl04a_guven = (el) => SEKIL.sahne(el, {
    baslik: 'Maniobra quirúrgica y trazado de presión arterial', vb: [600, 300], vbDar: [360, 520], hareket: true, sure: 60,
    secenek: { id: 'd', ad: 'Paso quirúrgico', liste: O('guven').map(([ad], i) => ({ d: String(i), ad })) },
    ciz: (S, t, p) => {
      const d = +p.d, dar = S.dar;
      let s = `<g transform="translate(${dar ? 50 : 14} ${dar ? 8 : 24})">` + damarlar(S, d, t) + '</g>';
      const lx = dar ? 50 : 14, ly = dar ? 8 : 24;
      const et = (x, y, m, o = {}) => kk(S, lx + x, ly + y, m, o);
      s += et(52, 70, 'RA', { renk: 'basic', c: 'k b' }) + et(135, 160, 'LV', { a: 'middle', renk: 'crit', c: 'k b' }) + et(226, 160, 'Aorta', { renk: 'crit' }) + et(218, 270, 'Hemicuerpo inferior', { a: 'middle', renk: 'muted' });
      if (d === 1) s += et(150, 92, 'poscarga ↑', { a: 'end', c: 'k b', renk: 'crit' });
      if (d === 2) s += et(188, 232, ['vasodilatadores', 'metabolitos ácidos'], { a: 'end', c: 'k b', renk: 'warn', lh: 15 });
      if (d === 0) s += et(58, 246, 'llenado ↓', { c: 'k b', renk: 'basic' });
      // basınç izi paneli
      const px = dar ? 16 : 318, py = dar ? 318 : 34, pw = dar ? 328 : 270, ph = dar ? 180 : 226;
      s += `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="10" style="fill:var(--paper);stroke:${S.renk('line')};stroke-width:1.4"/>`;
      for (let k = 1; k < 4; k++) s += P(S, `M${px} ${py + k * ph / 4} H${px + pw}`, { s: 'line', w: 1, k: '3 5' });
      const ort = px + pw / 2, D = DURUM[d], yy = (v) => py + ph - 14 - v * (ph - 34);
      const N = 160, vurus = 4.5;
      const pts = [];
      for (let i = 0; i <= N; i++) {
        const u = i / N, x = px + 8 + u * (pw - 16), beat = u * vurus * 2, f = dalga(beat % 1);
        const kar = Math.max(0, Math.min(1, (x - ort) / 26));
        const sis = 0.66 + (D.sis - 0.66) * kar, dia = 0.4 + (D.dia - 0.4) * kar;
        pts.push([x, yy(dia + (sis - dia) * f)]);
      }
      const sup = px + 8 + ((t * 0.12) % 1) * (pw - 16);
      s += P(S, 'M' + pts.map(S0).join(' L'), { s: 'crit', w: 2.4 });
      s += `<rect x="${sup}" y="${py + 2}" width="14" height="${ph - 4}" style="fill:var(--paper);opacity:.85"/>`;
      s += P(S, `M${ort} ${py + 6} V${py + ph - 6}`, { s: 'clin', w: 1.6, k: '5 4' });
      s += kk(S, px + 10, py + 18, 'Presión arterial', { c: 'k b' }) + kk(S, ort + 6, py + 18, D.et, { c: 'k b', renk: 'clin' });
      s += kk(S, px + pw / 4, py + ph - 2 + 16, 'antes', { a: 'middle', renk: 'muted' }) + kk(S, px + pw * 0.75, py + ph - 2 + 16, 'después', { a: 'middle', renk: 'muted' });
      return s;
    },
    metin: (p) => O('guven')[+p.d][1]
  });
})();
