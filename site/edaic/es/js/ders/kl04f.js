(function () {
  'use strict';
  const VIZ = window.VIZ;
  const D = KL04F_DALLAR;

  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, p) => S.f(p[0]) + ' ' + S.f(p[1]);
  const yol = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'ink')};stroke-width:${o.w ?? 2};stroke-linejoin:round;stroke-linecap:round${o.op != null ? ';opacity:' + o.op : ''}${o.kesik ? ';stroke-dasharray:' + o.kesik : ''}"/>`;
  const elips = (S, c, rx, ry, o = {}) => `<ellipse cx="${S.f(c[0])}" cy="${S.f(c[1])}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(o.dolgu || 'paper')};stroke:${S.renk(o.renk || 'ink')};stroke-width:${o.w ?? 1.6}${o.op != null ? ';opacity:' + o.op : ''}"/>`;
  const grup = (s, op, tr) => `<g style="opacity:${op}"${tr ? ` transform="${tr}"` : ''}>${s}</g>`;
  const sec = (liste) => liste.map((d, i) => ({ d: String(i), ad: d[0] }));
  const yumusak = (u) => u * u * (3 - 2 * u);

  function normal(pts, i) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
    return [-dy / L, dx / L];
  }
  function ofset(pts, d) {
    return pts.map((p, i) => { const n = normal(pts, i), k = typeof d === 'function' ? d(i) : d; return [p[0] + n[0] * k, p[1] + n[1] * k]; });
  }
  // Duvarlı damar: iki kenarlı boru (çap w, gen(i) yerel çap çarpanı).
  function boru(S, pts, w, renk = 'crit', o = {}) {
    const g = o.gen || (() => 1);
    const A = ofset(pts, (i) => w * g(i) / 2), B = ofset(pts, (i) => -w * g(i) / 2).reverse();
    return yol(S, 'M' + A.map((p) => P(S, p)).join('L') + 'L' + B.map((p) => P(S, p)).join('L') + 'Z',
      { dolgu: o.dolgu || renk + '-soft', renk, w: o.cw ?? 1.8, op: o.op });
  }
  // Damar klempi: tüpü enine kapatan iki çene ve sap.
  function klempCiz(S, c, n, w, acik = 0, o = {}) {
    const j = w * 0.85, ay = acik * w * 0.6, t = [-n[1], n[0]];
    const ceneler = [-1, 1].map((s) => {
      const k = s * (2 + ay);
      return S.cizgi([[c[0] + n[0] * j + t[0] * k, c[1] + n[1] * j + t[1] * k], [c[0] - n[0] * j + t[0] * k, c[1] - n[1] * j + t[1] * k]], { renk: o.renk || 'ink', w: 3.4 });
    }).join('');
    const u = [c[0] + n[0] * (j + 30), c[1] + n[1] * (j + 30)];
    return grup(ceneler + S.cizgi([[c[0] + n[0] * j, c[1] + n[1] * j], u], { renk: o.renk || 'ink', w: 2.4 }) +
      S.daire(u[0] + n[0] * 6, u[1] + n[1] * 6, 6, { renk: o.renk || 'ink', dolgu: 'paper', w: 2 }), o.op ?? 1);
  }
  // Arter basınç dalgası (yükseliş, dikrotik çentik, diyastolik iniş).
  const dalga = (ph) => ph < 0.1 ? 0.15 + 0.85 * ph / 0.1 : ph < 0.35 ? 1 - 0.45 * (ph - 0.1) / 0.25
    : ph < 0.42 ? 0.55 + 0.08 * Math.sin((ph - 0.35) / 0.07 * Math.PI) : 0.15 + 0.4 * Math.pow(1 - (ph - 0.42) / 0.58, 1.5);
  function iz(S, x, y, w, h, t, ad, seviye, gen, o = {}) {
    let s = S.kutu(x, y, w, h, { dolgu: 'paper', renk: o.vurgu ? 'accent' : 'line', r: 6 });
    if (o.ref != null) s += S.cizgi([[x + 6, y + h - 8 - o.ref * (h - 26)], [x + w - 6, y + h - 8 - o.ref * (h - 26)]], { renk: 'muted', w: 1.2, kesik: true });
    const pts = [];
    for (let i = 0; i <= 70; i++) {
      const ph = ((i / 70) * 2.6 + t * 1.1) % 1;
      pts.push([x + 6 + (i / 70) * (w - 12), y + h - 8 - (seviye + gen * dalga(ph)) * (h - 26)]);
    }
    return s + S.cizgi(pts, { renk: o.renk || 'crit', w: 2.2 }) + S.t(x + 8, y + 15, ad, { c: 'k b' });
  }

  /* ---------- aort geometrisi (önden bakış, yerel birim) ---------- */
  function bez(a, b, c, d, u) { const v = 1 - u; return [0, 1].map((k) => v * v * v * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u * u * u * d[k]); }
  const AY = (() => {
    const cl = [];
    for (let y = 175; y > 80; y -= 5) cl.push([70, y]);
    const a0 = cl.length;
    for (let i = 0; i <= 50; i++) cl.push(bez([70, 80], [70, 20], [160, 20], [160, 80], i / 50));
    for (let y = 85; y <= 400; y += 5) cl.push([160, y]);
    const iy = (y) => a0 + 50 + Math.round((y - 80) / 5);
    return { cl, a0, iy, inno: a0 + 14, lcca: a0 + 25, lsa: a0 + 35, ist: a0 + 44, dia: iy(262), bif: cl.length - 1 };
  })();
  const DAL = {
    inno: [[87, 44], [80, 2]], lcca: [[115, 35], [115, 0]], lsa: [[140, 42], [150, 2]],
    col: [[160, 282], [188, 270]], sma: [[160, 298], [190, 300]], rL: [[160, 318], [108, 328]], rR: [[160, 318], [212, 328]],
    ilL: [[160, 396], [150, 420], [138, 452]], ilR: [[160, 396], [170, 420], [182, 452]]
  };
  function geo(ox, oy, k) { const T = (p) => [ox + p[0] * k, oy + p[1] * k]; return { ...AY, T, k, cl: AY.cl.map(T), w: 22 * k }; }
  function aortCiz(S, G, o = {}) {
    const { T, k, w } = G, son = o.son ?? G.bif;
    const dal = (ad, c) => boru(S, DAL[ad].map(T), w * c);
    let s = '';
    if (o.karin) {
      s += elips(S, T([98, 334]), 14 * k, 25 * k, { dolgu: 'warn-soft', renk: 'warn' }) + elips(S, T([222, 334]), 14 * k, 25 * k, { dolgu: 'warn-soft', renk: 'warn' }) +
        dal('col', 0.38) + dal('sma', 0.38) + dal('rL', 0.36) + dal('rR', 0.36);
    }
    if (son >= G.bif) s += dal('ilL', 0.7) + dal('ilR', 0.7);
    if (o.dallar !== false) s += dal('inno', 0.5) + dal('lcca', 0.42) + dal('lsa', 0.45);
    if (o.vurgu) s += S.cizgi(G.cl.slice(o.vurgu[0], o.vurgu[1] + 1), { renk: 'accent', w: w + 7 });
    return s + boru(S, G.cl.slice(0, son + 1), w, 'crit', { gen: o.gen });
  }
  const diyafram = (S, G) => yol(S, `M${P(S, G.T([78, 286]))}Q${P(S, G.T([160, 236]))} ${P(S, G.T([242, 286]))}`, { renk: 'muted', w: 3, op: 0.75 });
  const kapak = (S, G) => { const c = G.T([70, 176]), r = 6 * G.k; return yol(S, `M${P(S, [c[0] - 2 * r, c[1]])}Q${P(S, [c[0] - r, c[1] - 1.6 * r])} ${P(S, c)}Q${P(S, [c[0] + r, c[1] - 1.6 * r])} ${P(S, [c[0] + 2 * r, c[1]])}`, { renk: 'crit', w: 2 }); };
  // Kalp: önden bakış, sağ atriyum izleyicinin solunda, apeks sağ altta.
  const KALP0 = [46, 172], KALP = [[[14, 182], [8, 236], [40, 266]], [[72, 296], [128, 318], [176, 324]], [[196, 290], [206, 236], [184, 200]], [[166, 172], [120, 160], [96, 168]], [[82, 162], [60, 164], [46, 172]]];
  // Kalp sola kaydırılır ve küçültülür, inen aort kalbin arkasında kaybolmaz.
  const kT = (G, p, sc = 1) => G.T([50 + (p[0] - 100) * sc * 0.85, 245 + (p[1] - 245) * sc * 0.85]);
  function kalp(S, G, sc = 1, o = {}) {
    const q = (p) => kT(G, p, sc);
    const d = 'M' + P(S, q(KALP0)) + KALP.map((u) => 'C' + u.map((p) => P(S, q(p))).join(' ')).join('') + 'Z';
    return yol(S, d, { dolgu: 'warn-soft', renk: 'warn', w: 2, op: o.op, kesik: o.kesik }) +
      (o.kesik ? '' : yol(S, `M${P(S, q([116, 172]))}C${P(S, q([128, 222]))} ${P(S, q([150, 282]))} ${P(S, q([174, 322]))}`, { renk: 'warn', w: 1.4, kesik: '4 4' }));
  }
  const etiket = (S, p, s, o = {}) => S.t(p[0], p[1], s, o);

  /* ---------- 1) Aort segmentleri ---------- */
  VIZ.kl04f_segment = (el) => SEKIL.sahne(el, {
    baslik: 'Segmentos de la aorta y sus límites', vb: [560, 400], vbDar: [360, 400], hareket: true, sure: 20,
    secenek: { id: 's', ad: 'Segmento', liste: sec(D.segment) },
    ciz: (S, t, p) => {
      const i = +p.s, G = S.dar ? geo(118, 24, 0.78) : geo(215, 24, 0.8), T = G.T;
      const ar = [[0, G.inno], [G.inno, G.lsa], [G.lsa, G.dia], [G.dia, G.bif]][i];
      let s = diyafram(S, G) + aortCiz(S, G, { karin: true, vurgu: ar }) + kapak(S, G) + S.akis(G.cl, t, { renk: 'crit', n: 12, hiz: 0.05, r: 3 });
      s += ar.map((j) => { const c = G.cl[j], n = normal(G.cl, j), h = G.w * 0.95; return S.cizgi([[c[0] + n[0] * h, c[1] + n[1] * h], [c[0] - n[0] * h, c[1] - n[1] * h]], { renk: 'accent', w: 3.4 }); }).join('');
      const sinir = [['kapak', 'inno'], ['inno', 'lsa'], ['lsa', 'dia'], ['dia', 'bif']][i];
      const L = { kapak: [[44, 188], 'Válvula aórtica', 'end'], inno: [[74, -6], 'A. braquiocefálica', 'end'], lsa: [[154, -6], 'A. subclavia izq.', 'start'], dia: [[76, 292], 'Diafragma', 'end'], bif: [[134, 446], 'Bifurcación', 'end'] };
      for (const ad in L) { const [q, m, a] = L[ad], on = sinir.includes(ad); s += etiket(S, T(q), m, { a, c: on ? 'k b' : 'k m', renk: on ? 'accent' : null }); }
      const seg = [[[52, 120], 'Aorta ascendente'], [[50, 52], 'Cayado'], [[142, 214], 'Torácica descendente'], [[84, 378], 'Abdominal']];
      seg.forEach(([q, m], j) => { s += etiket(S, T(q), m, { a: 'end', c: j === i ? 'b' : 'k m' }); });
      return s;
    },
    metin: (p) => D.segment[+p.s][4]
  });

  /* ---------- 2) Diseksiyon kesiti (GPT Image + noktalar) ---------- */
  const resimGoster = (el, R) => SEKIL.cizim(el, {
    baslik: R.baslik, giris: R.giris,
    gorunumler: [{ ad: R.baslik, resim: R.dosya, en: 1024, boy: R.boy || 1024, noktalar: R.noktalar }]
  });
  VIZ.kl04f_diseksiyon = (el) => resimGoster(el, KL04F_RESIM.diseksiyon);
  VIZ.kl04f_radyal_res = (el) => resimGoster(el, KL04F_RESIM.radyal_res);
  VIZ.kl04f_kord_res = (el) => resimGoster(el, KL04F_RESIM.kord_res);
  VIZ.kl04f_abdomen_res = (el) => resimGoster(el, KL04F_RESIM.abdomen_res);

  /* ---------- 3) DeBakey / Stanford: yalancı lümenin uzanımı ---------- */
  VIZ.kl04f_sinif = (el) => SEKIL.sahne(el, {
    baslik: 'Clasificación de la disección: sitio del desgarro y extensión', vb: [640, 340], vbDar: [360, 290], hareket: true, sure: 6,
    secenek: { id: 's', ad: 'Disección', liste: sec(D.sinif) },
    ciz: (S, t, p) => {
      const sel = +p.s, k = S.dar ? 0.42 : 0.56, u = 0.3 + 0.7 * yumusak(Math.min(1, t / 3));
      const cx = (j) => S.dar ? 60 + j * 120 : 110 + j * 210, oy = S.dar ? 48 : 52;
      const tipler = [
        { ad: 'DeBakey I', alt: 'Aorta ascendente → distal', a: 3, b: AY.bif },
        { ad: 'DeBakey II', alt: 'Solo aorta ascendente', a: 3, b: AY.inno - 2 },
        { ad: 'DeBakey III', alt: 'Distal a la subclavia izq.', a: AY.lsa + 6, b: AY.bif }
      ];
      const aktif = [[0, 1], [1], [2]][sel];
      let s = '';
      tipler.forEach((tp, j) => {
        const G = geo(cx(j) - 115 * k, oy, k), on = aktif.includes(j);
        const e = Math.round(tp.a + (tp.b - tp.a) * (on ? u : 1));
        const yl = ofset(G.cl.slice(tp.a, e + 1), -G.w * 0.42);
        let g = aortCiz(S, G) + (e > tp.a ? boru(S, yl, G.w * 0.5, 'warn') : '');
        const y0 = G.cl[tp.a];
        g += S.daire(y0[0] + normal(G.cl, tp.a)[0] * -G.w * 0.42, y0[1] + normal(G.cl, tp.a)[1] * -G.w * 0.42, 4, { dolgu: 'crit', renk: 'paper', w: 1.2 });
        g += S.t(cx(j), oy + 466 * k, tp.ad, { a: 'middle', c: on ? 'b' : 'm' });
        if (!S.dar) g += S.t(cx(j), oy + 466 * k + 19, tp.alt, { a: 'middle', c: 'k m' });
        s += grup(g, on ? 1 : 0.38);
      });
      const kos = (x1, x2, ad, renk, on) => S.cizgi([[x1, 34], [x1, 26], [x2, 26], [x2, 34]], { renk, w: on ? 2.6 : 1.4 }) + S.t((x1 + x2) / 2, 18, ad, { a: 'middle', c: on ? 'b' : 'k m', renk: on ? renk : null });
      const yar = S.dar ? 48 : 70;
      s += kos(cx(0) - yar, cx(1) + yar, 'Stanford A', 'clin', sel < 2) + kos(cx(2) - yar, cx(2) + yar, 'Stanford B', 'basic', sel === 2);
      return s;
    },
    metin: (p) => D.sinif[+p.s][4] + ' La banda naranja muestra la luz falsa dentro de la pared y el punto rojo, el desgarro de la íntima. [[K7 s. 886]]'
  });

  /* ---------- 4) Anevrizma çapı ve eşikler ---------- */
  VIZ.kl04f_anevrizma = (el) => SEKIL.sahne(el, {
    baslik: 'Diámetro del aneurisma infrarrenal y umbrales de decisión', vb: [640, 330], vbDar: [360, 500], hareket: true, sure: 8,
    secenek: { id: 's', ad: 'Estado', liste: sec(D.anevrizma) },
    ciz: (S, t, p) => {
      const i = +p.s, hedef = [2.5, 5, 6, 6][i], c = S.lerp(2.5, hedef, yumusak(Math.min(1, t / 1.6)));
      const cx = S.dar ? 180 : 150, y0 = 18, yr = 66, ya = 92, yb = 232, bif = 252, cm = 13;
      const pts = []; for (let y = y0; y <= bif; y += 4) pts.push([cx, y]);
      const bump = (y) => (y <= ya || y >= yb ? 0 : Math.pow(Math.sin(Math.PI * (y - ya) / (yb - ya)), 0.8));
      const base = 2.5 * cm;
      let s = '';
      s += [-1, 1].map((d) => elips(S, [cx + d * 92, yr + 10], 14, 26, { dolgu: 'warn-soft', renk: 'warn' }) + boru(S, [[cx, yr], [cx + d * 80, yr + 10]], 9)).join('');
      s += [-1, 1].map((d) => boru(S, [[cx, bif - 6], [cx + d * 14, bif + 22], [cx + d * 30, bif + 58]], base * 0.7)).join('');
      if (i === 3) {
        const r = 14 + 26 * Math.min(1, t / 4), nab = 0.55 + 0.25 * Math.sin(t * 5);
        s += elips(S, [cx - c * cm / 2 - r * 0.55, (ya + yb) / 2 + 22], r, r * 1.35, { dolgu: 'crit-soft', renk: 'crit', w: 1.2, op: nab });
      }
      s += boru(S, pts, base, 'crit', { gen: (j) => 1 + (c / 2.5 - 1) * bump(pts[j][1]) });
      s += S.akis(pts, t, { renk: 'crit', n: 6, hiz: 0.25, r: 3 });
      const ym = (ya + yb) / 2, hw = c * cm / 2;
      s += S.ok([[cx - hw + 3, ym], [cx + hw - 3, ym]], { renk: 'accent', w: 2, cift: true });
      s += S.t(cx + hw + 10, ym + 5, S.f(c).replace('.', ',') + ' cm', { c: 'b', renk: 'accent' });
      s += S.t(cx + 96, yr - 22, 'A. renal', { a: 'middle', c: 'k m' });
      if (i === 3) s += S.rozet(S.dar ? 85 : 470, S.dar ? 22 : 268, 'Dolor súbito e intenso', { dolgu: 'crit-soft', renk: 'crit' });
      // Çap ekseni: kitabın eşikleri
      const x0 = S.dar ? 22 : 300, sk = S.dar ? 45 : 44, yy = S.dar ? 400 : 160, X = (v) => x0 + v * sk;
      s += S.kutu(X(2), yy - 16, X(3) - X(2), 32, { dolgu: 'ok-soft', renk: 'ok', r: 3 }) +
        S.kutu(X(5), yy - 16, X(6) - X(5), 32, { dolgu: 'warn-soft', renk: 'warn', r: 3 }) +
        S.kutu(X(6), yy - 16, X(7) - X(6), 32, { dolgu: 'crit-soft', renk: 'crit', r: 3 });
      s += S.cizgi([[X(0), yy + 16], [X(7), yy + 16]], { renk: 'muted', w: 1.5 });
      for (let v = 0; v <= 7; v++) s += S.cizgi([[X(v), yy + 16], [X(v), yy + 22]], { renk: 'muted', w: 1.2 }) + S.t(X(v), yy + 38, String(v), { a: 'middle', c: 'k m' });
      s += S.t(X(3.5), yy + 58, 'Ø aórtico (cm)', { a: 'middle', c: 'k m' });
      s += S.t(X(2.5), yy - 58, ['Normal', '2–3 cm'], { a: 'middle', c: 'k b', lh: 16 });
      s += S.t(X(5.5), yy - 58, ['Electiva', '≥5 cm'], { a: 'middle', c: 'k b', lh: 16 });
      s += S.t(X(7), yy - 96, ['Rotura: en 1 año', '50% · ≥6 cm'], { a: 'end', c: 'k b', lh: 16, renk: 'crit' });
      s += S.cizgi([[X(c), yy - 22], [X(c), yy + 16]], { renk: 'accent', w: 3.4 }) + yol(S, `M${P(S, [X(c), yy - 22])}l-7 -10h14Z`, { dolgu: 'accent', renk: 'accent', w: 1 });
      return s;
    },
    metin: (p) => D.anevrizma[+p.s][4]
  });

  /* ---------- 5) Tıkanma, travma, koarktasyon ---------- */
  VIZ.kl04f_diger = (el) => SEKIL.sahne(el, {
    baslik: 'Oclusión aórtica, traumatismo cerrado y coartación', vb: [580, 416], vbDar: [360, 410], hareket: true, sure: 12,
    secenek: { id: 's', ad: 'Lesión', liste: sec(D.diger) },
    ciz: (S, t, p) => {
      const i = +p.s, G = S.dar ? geo(92, 40, 0.76) : geo(170, 40, 0.8), T = G.T, w = G.w;
      const ci = i === 2 ? AY.a0 + 40 : i === 3 ? AY.iy(104) : -99;
      const gen = (j) => 1 - 0.68 * Math.exp(-Math.pow((j - ci) / 2.8, 2));
      const sag = (q, m) => S.t(T(q)[0], T(q)[1], m, { c: 'k b', lh: 16 });
      let s = '', ust = '';
      // Pulmoner arter: gövde arkusun altında ikiye ayrılır, sağ dal çıkan aortun arkasından geçer.
      const PA = [[112, 228], [112, 176], [120, 134]];
      if (i >= 2) s += boru(S, PA.map(T), w * 0.9, 'basic') + boru(S, [[120, 134], [70, 136], [22, 142]].map(T), w * 0.62, 'basic');
      if (i === 1) {
        const dx = 4 * Math.sin(t * 5) * Math.exp(-((t % 3) * 0.8));
        s += aortCiz(S, G, { son: AY.ist + 1 });
        s += grup(boru(S, G.cl.slice(AY.ist + 2), w) + boru(S, DAL.ilL.map(T), w * 0.7) + boru(S, DAL.ilR.map(T), w * 0.7), 1, `translate(${S.f(dx)} 0)`);
        s += aortCiz(S, G, { son: AY.ist + 1, karin: false });
        const c = G.cl[AY.ist + 1], n = normal(G.cl, AY.ist + 1);
        const zz = []; for (let k = -4; k <= 4; k++) zz.push([c[0] + n[0] * k * w * 0.13 + (k % 2 ? 3 : -3) * n[1], c[1] + n[1] * k * w * 0.13 - (k % 2 ? 3 : -3) * n[0]]);
        ust += S.cizgi(zz, { renk: 'crit', w: 3 });
        ust += sag([186, 54], ['Desgarro distal', 'a la subclavia izq.']) + sag([186, 170], ['Aorta descend.', 'móvil']) + sag([22, 26], ['Cayado', 'fijo']);
        ust += S.ok([T([196, 220]), T([196, 262])], { renk: 'accent', w: 2.4 }) + S.t(T([204, 248])[0], T([204, 248])[1], 'Desaceleración brusca', { c: 'k m' });
      } else {
        s += aortCiz(S, G, { gen: ci > 0 ? gen : null });
      }
      if (i === 0) {
        const b = G.cl[AY.bif - 7];
        const pl = ofset(G.cl.slice(AY.bif - 9, AY.bif + 1), w * 0.28);
        ust += boru(S, pl, w * 0.36, 'warn', { dolgu: 'warn-soft' });
        ust += boru(S, G.cl.slice(AY.bif - 5, AY.bif + 1), w * 0.82, 'crit', { dolgu: 'crit', op: 0.75 });
        ust += boru(S, DAL.ilL.slice(0, 2).map(T), w * 0.5, 'crit', { dolgu: 'crit', op: 0.75 }) + boru(S, DAL.ilR.slice(0, 2).map(T), w * 0.5, 'crit', { dolgu: 'crit', op: 0.75 });
        ust += S.akis(G.cl.slice(0, AY.bif - 9), t, { renk: 'crit', n: 10, hiz: 0.06, r: 3 });
        ust += sag([196, 400], ['Placa +', 'trombo']) + S.ok([T([192, 404]), [b[0] + w * 0.6, b[1] + 6]], { renk: 'muted', w: 1.4 });
        ust += sag([196, 448], ['Síndrome', 'de Leriche']);
      } else if (i >= 2) {
        const dk = G.cl[AY.a0 + 47], pa = T([128, 130]), dy = [T([136, 108]), [dk[0] - w * 0.4, dk[1] + w * 0.3]];
        ust += boru(S, [[120, 134], [180, 132], [216, 138]].map(T), w * 0.62, 'basic');
        if (i === 2) ust += boru(S, [pa, ...dy], w * 0.42, 'basic');
        else ust += S.cizgi([pa, ...dy], { renk: 'muted', w: 3, kesik: true });
        const dc = G.cl[ci], dn = normal(G.cl, ci);
        ust += S.ok([T([196, i === 2 ? 22 : 236]), [dc[0] - dn[0] * w * 0.9, dc[1] - dn[1] * w * 0.9]], { renk: 'accent', w: 1.8 });
        if (i === 2) {
          ust += S.akis([T([112, 224]), T([114, 160]), pa, ...dy, ...G.cl.slice(AY.a0 + 50, AY.bif)], t, { renk: 'basic', n: 12, hiz: 0.07, r: 3 });
          ust += S.akis(G.cl.slice(0, AY.a0 + 38), t, { renk: 'crit', n: 6, hiz: 0.12, r: 3 });
          ust += sag([200, 12], ['Estenosis', 'antes del ductus']) + sag([20, 230], ['Ductus']) + S.ok([T([56, 224]), T([130, 114])], { renk: 'muted', w: 1.3 });
          ust += sag([186, 240], ['Mitad inf.:', 'sangre de', 'la a. pulmonar']);
        } else {
          const kol = (yy) => [T([150, 2]), T([214, 16]), T([234, 90]), T([226, yy - 30]), T([171, yy])];
          ust += [150, 200].map((yy) => S.cizgi(kol(yy), { renk: 'ok', w: 2.4, kesik: true }) + S.akis(kol(yy), t, { renk: 'ok', n: 4, hiz: 0.18, r: 3 })).join('');
          ust += S.akis(G.cl.slice(0, AY.iy(100)), t, { renk: 'crit', n: 8, hiz: 0.1, r: 3 });
          ust += sag([238, 60], ['Cola-', 'terales']) + sag([200, 240], ['Estenosis', 'tras el ductus']);
          ust += S.rozet(T([115, -30])[0], T([115, -30])[1], 'Mitad sup.: PA ↑', { dolgu: 'crit-soft', renk: 'crit' });
        }
      }
      return s + ust;
    },
    metin: (p) => D.diger[+p.s][4]
  });

  /* ---------- 6) Çıkan aort / arkus: baypas ve koruma ---------- */
  function makine(S, L, t, akar) {
    const [rx, ry] = L.rez, [px, py] = L.pom, [ox, oy] = L.oks;
    let s = S.kutu(rx - 24, ry - 46, 48, 92, { dolgu: 'paper', renk: 'basic', r: 12 }) +
      S.kutu(rx - 21, ry - 2, 42, 45, { dolgu: 'basic-soft', renk: 'basic', r: 9, w: 0 }) + S.t(rx, ry + 66, 'Reservorio', { a: 'middle', c: 'k m' });
    s += S.daire(px, py, 32, { dolgu: 'paper', renk: 'ink', w: 2 }) + S.daire(px, py, 5, { dolgu: 'ink', renk: 'ink' });
    const a = akar ? t * 3 : 0.6;
    s += [0, Math.PI].map((d) => { const x = px + Math.cos(a + d) * 24, y = py + Math.sin(a + d) * 24; return S.cizgi([[px, py], [x, y]], { renk: 'ink', w: 3 }) + S.daire(x, y, 6, { dolgu: 'chip', renk: 'ink' }); }).join('');
    s += S.t(px, py + 52, 'Bomba', { a: 'middle', c: 'k m' });
    s += S.kutu(ox - 22, oy - 46, 44, 92, { dolgu: 'crit-soft', renk: 'crit', r: 8 });
    for (let k = 0; k < 6; k++) s += S.cizgi([[ox - 14, oy - 34 + k * 14], [ox + 14, oy - 28 + k * 14]], { renk: 'crit', w: 1.2 });
    return s + S.t(ox, oy + 66, 'Oxigenador', { a: 'middle', c: 'k m' });
  }
  VIZ.kl04f_proksimal = (el) => SEKIL.sahne(el, {
    baslik: 'Circulación extracorpórea en la cirugía de la aorta ascendente y del cayado', vb: [640, 436], vbDar: [360, 636], hareket: true, sure: 12,
    secenek: { id: 's', ad: 'Cirugía', liste: sec(D.proksimal) },
    ciz: (S, t, p) => {
      const i = +p.s, dar = S.dar;
      const G = dar ? geo(70, 34, 0.82) : geo(60, 40, 0.9), T = G.T, w = G.w;
      const L = dar ? { rez: [62, 432], pom: [182, 444], oks: [296, 432], alt: 590, sag: 344 } : { rez: [360, 300], pom: [460, 322], oks: [560, 300], alt: 404, sag: 622 };
      const derin = i === 3, isi = derin ? 37 - 22 * yumusak(Math.min(1, t / 5)) : 37, akar = !(derin && t > 5.5);
      const fem = i === 2;
      const genis = (j) => (j < 3 || j > AY.a0 + 6 ? 1 : 1 + 0.75 * Math.sin(Math.PI * (j - 3) / (AY.a0 + 3)));
      let s = aortCiz(S, G, { son: AY.iy(230), gen: fem ? genis : null }) + kalp(S, G);
      s += boru(S, G.cl.slice(0, 6), w, 'crit');
      if (i === 1) {
        const gr = G.cl.slice(0, AY.a0 + 4);
        s += boru(S, gr, w * 1.05, 'accent', { dolgu: 'accent-soft' });
        for (let j = 1; j < gr.length - 1; j += 2) { const n = normal(gr, j), c = gr[j]; s += S.cizgi([[c[0] + n[0] * w * 0.5, c[1] + n[1] * w * 0.5], [c[0] - n[0] * w * 0.5, c[1] - n[1] * w * 0.5]], { renk: 'accent', w: 1 }); }
        s += boru(S, [T([82, 168]), T([112, 186]), T([126, 214])], w * 0.3, 'crit') + boru(S, [T([58, 168]), T([34, 190]), T([30, 222])], w * 0.3, 'crit');
        s += S.daire(...T([82, 166]), 4.5, { dolgu: 'accent', renk: 'paper' }) + S.daire(...T([58, 166]), 4.5, { dolgu: 'accent', renk: 'paper' });
      }
      // Kanül yerleri
      const venoz = fem ? [32, L.alt - 6] : kT(G, [24, 226]), arter = fem ? [32, L.alt - 26] : T([58, 104]);
      if (fem) {
        s += boru(S, [[8, L.alt - 26], [120, L.alt - 26]], 12, 'crit') + boru(S, [[8, L.alt - 6], [120, L.alt - 6]], 14, 'basic');
        s += S.t(8, L.alt - 38, 'Arteria femoral', { c: 'k m' }) + S.t(8, L.alt + 22, 'Vena femoral', { c: 'k m' });
      }
      const [rx, ry] = L.rez, [px, py] = L.pom, [ox, oy] = L.oks;
      const vYol = fem ? [venoz, [venoz[0] + 30, venoz[1]], [rx, venoz[1]], [rx, ry + 46]]
        : [venoz, [16, venoz[1]], [16, L.alt - 6], [rx, L.alt - 6], [rx, ry + 46]];
      const aYol = fem ? [[ox + 22, oy - 10], [L.sag, oy - 10], [L.sag, L.alt - 26], [arter[0] + 90, L.alt - 26], arter]
        : [[ox, oy - 46], [ox, 14], [T([30, 0])[0], 14], [T([30, 0])[0], arter[1]], arter];
      s += S.cizgi(vYol, { renk: 'basic', w: 4 }) + S.cizgi([[rx + 24, ry + 30], [px - 32, py]], { renk: 'basic', w: 4 }) + S.cizgi([[px + 32, py], [ox - 22, oy + 24]], { renk: 'crit', w: 4 }) + S.cizgi(aYol, { renk: 'crit', w: 4 });
      if (akar) s += S.akis(vYol, t, { renk: 'basic', n: 7, hiz: 0.12, r: 3.2 }) + S.akis(aYol, t, { renk: 'crit', n: 7, hiz: 0.12, r: 3.2 });
      s += S.daire(venoz[0], venoz[1], 5, { dolgu: 'basic', renk: 'paper' }) + S.daire(arter[0], arter[1], 5, { dolgu: 'crit', renk: 'paper' });
      s += makine(S, L, t, akar);
      if (!fem) s += S.t(kT(G, [30, 300])[0], kT(G, [30, 300])[1], 'AD', { c: 'k m' });
      if (i === 1) s += S.t(T([96, 150])[0], T([96, 150])[1], ['Injerto + válvula'], { c: 'k b', lh: 15, renk: 'accent' });
      if (fem) s += S.t(T([30, 96])[0], T([30, 96])[1], ['Aneurisma', 'cerca del', 'esternón'], { a: 'end', c: 'k b', lh: 15, renk: 'crit' });
      if (derin) {
        const tx = dar ? 300 : 380, ty = dar ? 40 : 40, th = 150, f = (isi - 10) / 30;
        s += S.kutu(tx - 9, ty, 18, th, { dolgu: 'paper', renk: 'muted', r: 9 }) + S.daire(tx, ty + th + 10, 15, { dolgu: 'basic', renk: 'basic' });
        s += S.kutu(tx - 5, ty + th - f * th, 10, f * th + 6, { dolgu: 'basic', renk: 'basic', r: 4, w: 0 });
        s += S.cizgi([[tx + 12, ty + th - (5 / 30) * th], [tx + 22, ty + th - (5 / 30) * th]], { renk: 'accent', w: 2 }) + S.t(tx + 26, ty + th - (5 / 30) * th + 5, '15 °C', { c: 'k b', renk: 'accent' });
        s += S.t(tx, ty - 8, Math.round(isi) + ' °C', { a: 'middle', c: 'b' });
        const ex = dar ? 40 : 430, ey = dar ? 210 : 40, ew = dar ? 220 : 190, amp = Math.max(0, (isi - 15) / 22);
        s += S.kutu(ex, ey, ew, 70, { dolgu: 'paper', renk: amp < 0.05 ? 'accent' : 'line', r: 6 }) + S.t(ex + 8, ey + 16, amp < 0.05 ? 'EEG isoeléctrico' : 'EEG', { c: 'k b' });
        const e = []; for (let k = 0; k <= 80; k++) { const x = ex + 6 + k * (ew - 12) / 80; e.push([x, ey + 44 + amp * 14 * (Math.sin(k * 1.7 + t * 9) * 0.6 + Math.sin(k * 0.53 + t * 4) * 0.4)]); }
        s += S.cizgi(e, { renk: 'basic', w: 1.6 });
        if (!akar) s += S.rozet(dar ? 180 : 500, dar ? 310 : 150, 'Parada circulatoria', { dolgu: 'accent-soft', renk: 'accent' });
      }
      return s;
    },
    metin: (p) => D.proksimal[+p.s][4]
  });

  /* ---------- 7) Sağ radyal arter hattı ve klemp yeri ---------- */
  const RADYAL = [
    ['Sin pinza', 'En la reparación de la aorta torácica descendente, la presión arterial se monitoriza en la arteria radial derecha, porque también puede ser necesario pinzar la arteria subclavia izquierda. [[K7 s. 889–890]]'],
    ['Pinza proximal a la subclavia izquierda', 'También puede ser necesario pinzar la arteria subclavia izquierda. En ese caso, la línea del brazo izquierdo puede no reflejar de forma fiable la presión por encima de la pinza. La línea radial derecha permite seguir monitorizándola. Si se pinza sin cortocircuito, aparece hipotensión por debajo de la pinza. [[K7 s. 890]]'],
    ['Pinza distal a la subclavia izquierda', 'Si la pinza queda distal a la arteria subclavia izquierda, ambos brazos muestran la presión por encima de la pinza y por debajo de ella aparece hipotensión. [[K7 s. 890]]']
  ];
  VIZ.kl04f_radyal = (el) => SEKIL.sahne(el, {
    baslik: 'Posición de la pinza y lado de monitorización de la presión arterial', vb: [640, 380], vbDar: [360, 520], hareket: true, sure: 30,
    secenek: { id: 's', ad: 'Pinza', liste: sec(RADYAL) },
    ciz: (S, t, p) => {
      const i = +p.s, dar = S.dar, G = dar ? geo(70, 34, 0.62) : geo(165, 34, 0.95), T = G.T, w = G.w;
      const sagKol = [[87, 44], [80, 16], [40, 4], [-10, 24], [-40, 110], [-55, 186]], solKol = [[140, 42], [152, 14], [200, 4], [250, 22], [300, 110], [330, 186]];
      let s = boru(S, sagKol.map(T), w * 0.42) + boru(S, solKol.map(T), w * 0.42) + boru(S, DAL.lcca.map((q) => [q[0], q[1] - 6]).map(T), w * 0.38);
      s += boru(S, G.cl.slice(0, AY.iy(190) + 1), w) + kapak(S, G);
      const kp = i === 1 ? AY.a0 + 30 : AY.a0 + 41, kd = AY.iy(160);
      const solAkar = i !== 1, altAkar = i === 0;
      s += S.akis([...G.cl.slice(0, AY.inno), ...sagKol.slice(1).map(T)], t, { renk: 'crit', n: 8, hiz: 0.12, r: 3 });
      if (solAkar) s += S.akis([...G.cl.slice(0, AY.lsa), ...solKol.slice(1).map(T)], t, { renk: 'crit', n: 8, hiz: 0.12, r: 3 });
      if (altAkar) s += S.akis(G.cl.slice(AY.lsa, AY.iy(190)), t, { renk: 'crit', n: 5, hiz: 0.16, r: 3 });
      if (i > 0) {
        s += klempCiz(S, G.cl[kp], normal(G.cl, kp), w) + klempCiz(S, G.cl[kd], [-1, 0], w);
        s += S.t(T([176, 108])[0], T([176, 108])[1], 'Pinza', { c: 'k b' });
      }
      const uc = (q) => T(q);
      [[sagKol, 'dcho.'], [solKol, 'sol']].forEach(([k]) => { const e = uc(k[k.length - 1]); s += S.daire(e[0], e[1], 5.5, { dolgu: 'accent', renk: 'paper' }); });
      s += S.t(uc([-30, 12])[0], uc([-30, 12])[1] - 4, 'Brazo dcho.', { a: 'end', c: 'k m' }) + S.t(uc([262, 10])[0], uc([262, 10])[1] - 4, 'Brazo izq.', { c: 'k m' });
      // Monitör izleri
      const ust = i === 0 ? [0.12, 0.5] : [0.28, 0.62], alt = i === 0 ? [0.12, 0.5] : [0.02, 0.12];
      const izler = [['Radial dcha.', ust, true], ['Bajo la pinza', alt, false], ['Radial izq.', i === 1 ? [0, 0] : ust, false]];
      izler.forEach(([ad, [sv, gn], vurgu], j) => {
        const [x, y, ww] = dar ? [8, 236 + j * 92, 344] : [[35, 250, 420][j], 286, 150];
        s += iz(S, x, y, ww, 82, t + j * 0.13, ad, sv, gn, { vurgu, ref: 0.32 });
      });
      return s;
    },
    metin: (p) => RADYAL[+p.s][1]
  });

  /* ---------- 8) Klemp konunca ve kaldırılınca ---------- */
  VIZ.kl04f_klemp = (el) => SEKIL.sahne(el, {
    baslik: 'Presión y ventrículo a ambos lados de la pinza torácica', vb: [640, 380], vbDar: [360, 640], hareket: true, sure: 24,
    secenek: { id: 's', ad: 'Fase', liste: sec(D.klemp) },
    ciz: (S, t, p) => {
      const i = +p.s, dar = S.dar, G = dar ? geo(80, 30, 0.72) : geo(50, 30, 0.85), T = G.T, w = G.w;
      const kd = AY.iy(150), acik = i === 2 ? 1 : i === 3 ? 0.5 + 0.35 * Math.sin(t * 0.8) : 0;
      const ivk = [[60, 350], [60, 300], [24, 280]];
      let s = boru(S, ivk.map(T), w * 0.9, 'basic');
      const buyu = i === 1 ? 1 + 0.12 * yumusak(Math.min(1, t / 2)) : 1;
      s += aortCiz(S, G, { son: AY.iy(340) }) + (i === 1 ? kalp(S, G, 1, { kesik: '5 4' }) : '') + kalp(S, G, buyu) + boru(S, G.cl.slice(0, 5), w);
      s += S.akis(G.cl.slice(0, kd - 1), t, { renk: 'crit', n: 10, hiz: 0.08, r: 3 });
      if (i >= 2) s += S.akis(G.cl.slice(kd, AY.iy(340)), t, { renk: 'crit', n: 4, hiz: 0.2, r: 3 });
      if (i === 2) {
        s += S.akis(ivk.map(T), t, { renk: 'warn', n: 5, hiz: 0.3, r: 4 });
        s += S.t(T([180, 292])[0], T([180, 292])[1], ['Metabolitos', 'ácidos'], { c: 'k b', lh: 15, renk: 'warn' });
      }
      s += klempCiz(S, G.cl[kd], [-1, 0], w, acik, { op: i === 2 ? 0.35 : 1 });
      s += S.t(T([186, 150])[0] + 28, T([186, 150])[1] + 4, i === 2 ? 'Liberada' : i === 3 ? 'Apertura parcial' : 'Pinza', { c: 'k b' });
      const L = [[0.12, 0.5], [0.12, 0.5]];
      const sv = [[[0.3, 0.62], [0.02, 0.12]], [[0.3, 0.55], [0.02, 0.12]], [[0.02, 0.28], [0.02, 0.22]], [[0.1, 0.45], [0.08, 0.38]]][i] || L;
      const ux = dar ? 8 : 300, uw = dar ? 344 : 320, uy = dar ? 300 : 24;
      s += iz(S, ux, uy, uw, 96, t, 'Sobre la pinza (proximal)', sv[0][0], sv[0][1], { ref: 0.32, vurgu: i !== 2 });
      s += iz(S, ux, uy + 112, uw, 96, t + 0.2, 'Bajo la pinza (distal)', sv[1][0], sv[1][1], { ref: 0.32, vurgu: i === 2 });
      s += S.t(ux + uw - 6, uy + 226, 'Línea discontinua: nivel previo al pinzamiento', { a: 'end', c: 'k m' });
      const roz = [['Arriba: hipertensión', 'Abajo: hipotensión'], ['Presión y volumen telediastólicos ↑', 'GC ↓'], ['Poscarga ↓ + hemorragia', 'Hipotensión grave'], ['Volumen + anestesia superficial', 'Liberación lenta · vasopresor']][i];
      roz.forEach((r, j) => { s += S.rozet(dar ? 180 : ux + uw / 2, (dar ? 560 : 290) + j * 32 + (dar ? 0 : 20), r, { dolgu: j ? 'crit-soft' : 'accent-soft', renk: j ? 'crit' : 'accent' }); });
      return s;
    },
    metin: (p) => D.klemp[+p.s][4]
  });

  /* ---------- 9) Omurilik perfüzyon basıncı ---------- */
  VIZ.kl04f_kord = (el) => SEKIL.sahne(el, {
    baslik: 'Presión de perfusión medular = PAM − presión del LCR', vb: [680, 380], vbDar: [360, 700], hareket: true, sure: 10,
    secenek: { id: 's', ad: 'Cambio', liste: sec(D.kord) },
    ciz: (S, t, p) => {
      const i = +p.s, dar = S.dar, u = yumusak(Math.min(1, t / 2.2));
      const hedef = [[0.78, 0.36], [0.78, 0.07], [0.78, 0.1], [0.5, 0.15]][i];
      const oab = S.lerp(0.78, hedef[0], u), bos = S.lerp(0.15, hedef[1], u);
      // Kesit: ön taraf yukarıda
      const [cx, cy] = dar ? [95, 130] : [355, 160], bosR = 1 + (i === 0 ? 0.06 * u : 0);
      let s = elips(S, [cx, cy], 78 * bosR, 64 * bosR, { dolgu: 'basic-soft', renk: 'basic', w: 2.4 }) + elips(S, [cx, cy], 46, 34, { dolgu: 'paper', renk: 'muted', w: 1.6 });
      [-1, 1].forEach((d) => {
        s += yol(S, `M${cx + d * 3} ${cy}C${cx + d * 10} ${cy - 6} ${cx + d * 14} ${cy - 22} ${cx + d * 24} ${cy - 22}C${cx + d * 28} ${cy - 12} ${cx + d * 20} ${cy - 2} ${cx + d * 24} ${cy + 6}C${cx + d * 22} ${cy + 18} ${cx + d * 16} ${cy + 26} ${cx + d * 10} ${cy + 28}C${cx + d * 8} ${cy + 16} ${cx + d * 6} ${cy + 8} ${cx + d * 3} ${cy}Z`, { dolgu: 'muted', renk: 'muted', w: 1, op: 0.35 });
        s += S.daire(cx + d * 13, cy + 34, 4, { dolgu: 'crit', renk: 'paper', w: 1 });
      });
      s += S.daire(cx, cy - 38, 6, { dolgu: 'crit', renk: 'paper', w: 1.2 });
      s += S.t(cx, cy - 92, 'A. espinal anterior', { a: 'middle', c: 'k b' }) + S.cizgi([[cx, cy - 86], [cx, cy - 46]], { renk: 'muted', w: 1 });
      s += S.t(cx - 46, cy - 31, 'LCR', { a: 'middle', c: 'k b', renk: 'basic' });
      if (!dar) s += S.t(cx - 90, cy + 30, 'Médula espinal', { a: 'end', c: 'k m' }) + S.cizgi([[cx - 88, cy + 26], [cx - 40, cy + 14]], { renk: 'muted', w: 1 });
      if (i === 0) [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(([a, b]) => { const r1 = [cx + a * 70, cy + b * 58], r2 = [cx + a * 52, cy + b * 40]; s += S.ok([r1, r2], { renk: 'basic', w: 2.2 }); });
      if (i === 1) {
        const d = dar ? 1 : -1, kx = cx + d * 66;
        s += S.cizgi([[cx + d * 40, cy + 30], [kx, cy + 70], [kx, cy + 110]], { renk: 'basic', w: 3 }) + S.kutu(kx - 14, cy + 110, 28, 40, { dolgu: 'paper', renk: 'basic', r: 5 });
        const dy = (t * 40) % 30; s += S.daire(kx, cy + 116 + dy, 3.4, { dolgu: 'basic', renk: 'basic' });
        s += dar ? S.t(cx + 88, cy + 136, ['Catéter', 'lumbar'], { c: 'k b', lh: 15 }) : S.t(kx, cy + 172, 'Catéter lumbar', { a: 'middle', c: 'k b' });
      }
      if (i === 2) s += S.rozet(cx, cy + 92, 'Producción de LCR ↓', { dolgu: 'basic-soft', renk: 'basic' });
      if (i === 3) s += S.rozet(cx, cy + 92, 'PAM bajo la pinza ↓', { dolgu: 'crit-soft', renk: 'crit' });
      // Basınç sütunları
      const sx = dar ? 196 : 470, sb = dar ? 220 : 300, H = dar ? 180 : 250;
      const sutun = (x, a, b, ad, on) => S.kutu(x, sb - a * H, 46, (a - b) * H, { dolgu: 'accent-soft', renk: 'accent', r: 3, soluk: !on }) + S.kutu(x, sb - b * H, 46, b * H, { dolgu: 'basic-soft', renk: 'basic', r: 3, soluk: !on }) + S.t(x + 23, sb + 18, ad, { a: 'middle', c: on ? 'k b' : 'k m' });
      s += sutun(sx, 0.78, 0.15, 'Antes', false) + sutun(sx + 64, oab, bos, 'Ahora', true);
      s += S.t(sx + 118, sb - oab * H + 10, 'PAM', { c: 'k b', renk: 'crit' }) + S.cizgi([[sx + 64, sb - oab * H], [sx + 114, sb - oab * H]], { renk: 'crit', w: 2 });
      s += S.t(sx + 118, sb - (oab + bos) / 2 * H + 5, dar ? 'P. perf.' : ['Presión de', 'perfusión'], { c: 'k b', lh: 15, renk: 'accent' });
      s += S.t(sx + 118, sb - bos * H / 2 + 5, 'LCR', { c: 'k b', renk: 'basic' });
      // Adamkiewicz çıkış düzeyleri (kitabın oranları)
      const lx = dar ? 70 : 40, ly = dar ? 330 : 26, dy = dar ? 34 : 33, ax = lx + 62;
      const sev = ['T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12', 'L1', 'L2'];
      let a = boru(S, [[ax, ly - 8], [ax, ly + sev.length * dy]], 18);
      sev.forEach((ad, j) => {
        const y = ly + j * dy;
        a += S.kutu(lx, y, 34, dy - 7, { dolgu: 'paper', renk: 'muted', r: 6 }) + S.t(lx - 6, y + dy / 2, ad, { a: 'end', c: 'k m' });
        a += S.cizgi([[ax - 9, y + dy - 4], [lx + 36, y + dy - 4]], { renk: 'crit', w: 1.6 });
      });
      const ay = ly + 5 * dy + dy - 4;
      a += yol(S, `M${ax - 9} ${ay}C${lx + 20} ${ay} ${lx + 46} ${ay - 70} ${lx + 17} ${ay - 96}C${lx + 12} ${ay - 70} ${lx + 14} ${ay - 30} ${lx + 17} ${ay + 40}`, { renk: 'crit', w: 3 });
      const bant = [[0, 4, 15], [4, 8, 60], [8, 10, 25]];
      bant.forEach(([b0, b1, yuzde]) => {
        const y0 = ly + b0 * dy, y1 = ly + b1 * dy - 7, bw = yuzde * 1.5;
        a += S.kutu(ax + 18, y0, bw, y1 - y0, { dolgu: 'accent-soft', renk: 'accent', r: 4 }) + S.t(ax + 24 + bw, (y0 + y1) / 2 + 5, yuzde + '\x25', { c: 'b', renk: 'accent' });
      });
      a += S.t(dar ? 180 : lx + 90, ly + sev.length * dy + 22, 'Nivel de origen de la arteria de Adamkiewicz', { a: 'middle', c: 'k m' });
      return s + a;
    },
    metin: (p) => D.kord[+p.s][4]
  });

  /* ---------- 10) Abdominal aort: stent ve klemp düzeyi ---------- */
  VIZ.kl04f_abdomen = (el) => SEKIL.sahne(el, {
    baslik: 'Niveles de stent y de pinzamiento en la aorta abdominal', vb: [600, 390], vbDar: [360, 470], hareket: true, sure: 12,
    secenek: { id: 's', ad: 'Cirugía', liste: sec(D.abdomen) },
    ciz: (S, t, p) => {
      const i = +p.s, dar = S.dar, cx = dar ? 140 : 210, w = 30;
      const Y = { ust: 14, col: 44, sma: 66, ren: 96, a1: 122, a2: 244, bif: 262, son: 360 };
      const pts = []; for (let y = Y.ust; y <= Y.bif; y += 4) pts.push([cx, y]);
      const bump = (y) => (y <= Y.a1 || y >= Y.a2 ? 0 : Math.pow(Math.sin(Math.PI * (y - Y.a1) / (Y.a2 - Y.a1)), 0.8));
      const il = (d) => [[cx, Y.bif - 6], [cx + d * 16, Y.bif + 28], [cx + d * 34, Y.bif + 64], [cx + d * 42, Y.son]];
      let s = yol(S, `M${cx - 120} ${Y.ust + 26}Q${cx} ${Y.ust - 14} ${cx + 120} ${Y.ust + 26}`, { renk: 'muted', w: 3, op: 0.7 }) + S.t(cx - 120, Y.ust + 12, 'Diafragma', { c: 'k m' });
      const renalAz = i === 2;
      s += [-1, 1].map((d) => elips(S, [cx + d * 84, Y.ren + 14], 15, 27, { dolgu: renalAz ? 'crit-soft' : 'warn-soft', renk: renalAz ? 'crit' : 'warn' }) + boru(S, [[cx, Y.ren], [cx + d * 72, Y.ren + 12]], 10)).join('');
      s += boru(S, [[cx, Y.col], [cx + 30, Y.col - 8]], 10) + boru(S, [[cx, Y.sma], [cx + 32, Y.sma + 4]], 10);
      s += boru(S, il(-1), w * 0.62) + boru(S, il(1), w * 0.62);
      s += boru(S, pts, w, 'crit', { gen: (j) => 1 + 1.1 * bump(pts[j][1]), op: i === 0 ? 0.7 : 1 });
      const kl = { sc: Y.col - 14, sr: Y.sma + 14, ir: Y.ren + 16 };
      // Akım
      const kesik = i === 2 || (i === 1) ? (i === 1 ? [kl.sc, kl.sr, kl.ir][Math.floor(t / 4) % 3] : kl.ir) : null;
      const ustAk = pts.filter((q) => kesik == null || q[1] < kesik - 4);
      s += S.akis(ustAk, t, { renk: 'crit', n: 5, hiz: 0.3, r: 3 });
      [-1, 1].forEach((d) => { if (kesik == null || kesik > Y.ren) s += S.akis([[cx, Y.ren], [cx + d * 72, Y.ren + 12]], t, { renk: 'crit', n: renalAz ? 1 : 3, hiz: renalAz ? 0.12 : 0.4, r: 2.6 }); });
      if (kesik == null) [-1, 1].forEach((d) => { s += S.akis([...pts.slice(-8), ...il(d).slice(1)], t, { renk: 'crit', n: 4, hiz: 0.3, r: 3 }); });
      if (i === 0) {
        const u = 0.3 + 0.7 * yumusak(Math.min(1, t / 4)), ys = Y.ren + 18, ye = ys + (Y.bif + 50 - ys) * u;
        const govde = pts.filter((q) => q[1] >= ys && q[1] <= Math.min(ye, Y.bif));
        if (govde.length > 1) s += boru(S, govde, w * 0.95, 'accent', { dolgu: 'accent-soft' });
        if (ye > Y.bif) [-1, 1].forEach((d) => { const b = il(d).slice(0, 3); s += boru(S, b.filter((q) => q[1] <= ye).length > 1 ? b.filter((q) => q[1] <= ye) : b.slice(0, 2), w * 0.55, 'accent', { dolgu: 'accent-soft' }); });
        for (let y = ys + 6; y < Math.min(ye, Y.bif); y += 14) { const z = []; for (let k = 0; k <= 6; k++) z.push([cx - w * 0.45 + k * w * 0.15, y + (k % 2 ? 5 : -5)]); s += S.cizgi(z, { renk: 'accent', w: 1.4 }); }
        s += S.cizgi([[cx - 42, Y.son + 10], ...il(-1).slice(1).reverse(), [cx - 16, Y.bif + 28], [cx, Math.max(ys, ye - 6)]], { renk: 'ink', w: 2, kesik: true });
        s += S.t(cx - 50, Y.son - 4, ['Arteria', 'femoral'], { a: 'end', c: 'k b', lh: 15 });
        s += S.t(cx - 56, Y.a1 + 40, ['Stent', 'con injerto'], { a: 'end', c: 'k b', lh: 15, renk: 'accent' });
      } else {
        const sev = [['sc', 'Supracelíaco'], ['sr', 'Suprarrenal'], ['ir', 'Infrarrenal']];
        sev.forEach(([k, ad]) => {
          const y = kl[k], on = kesik === y, gor = i === 1 || on || (i === 3 && k === 'ir');
          s += S.cizgi([[cx + 40, y], [cx + 118, y]], { renk: on ? 'accent' : 'line', w: 1.2, kesik: true }) + S.t(cx + 122, y + 5, ad, { c: on ? 'k b' : 'k m', renk: on ? 'accent' : null });
          if (gor) s += klempCiz(S, [cx, y], [-1, 0], w * 0.9, i === 3 ? 1 : 0, { op: on ? 1 : i === 3 ? 0.4 : 0.28 });
        });
        if (i === 2) s += S.rozet(cx + 150, Y.a2, 'Flujo renal ↓', { dolgu: 'crit-soft', renk: 'crit' });
        if (i === 3) s += S.rozet(cx + 150, Y.a2, 'PA ↓ a menudo', { dolgu: 'crit-soft', renk: 'crit' });
        if (i === 1) s += S.t(cx + 122, kl.ir + 30, ['Cuanto más distal,', 'menor cambio de poscarga'], { c: 'k', lh: 16 });
      }
      s += S.t(cx + 84, Y.ren + 58, 'Riñón', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => D.abdomen[+p.s][4]
  });

  /* ---------- 11) Ameliyat sonrası ventilasyon süresi ---------- */
  VIZ.kl04f_derlenme = (el) => SEKIL.sahne(el, {
    baslik: 'Ventilación posoperatoria según el tipo de reparación', vb: [640, 270], vbDar: [360, 380], hareket: true, sure: 10,
    secenek: { id: 's', ad: 'Reparación', liste: sec(D.derlenme) },
    ciz: (S, t, p) => {
      const i = +p.s, dar = S.dar, x0 = dar ? 20 : 200, x1 = dar ? 340 : 620, X = (h) => x0 + (h / 24) * (x1 - x0);
      const sat = dar ? [58, 150, 242] : [46, 108, 170], ay = dar ? 300 : 212, saat = 24 * Math.min(1, t / 8);
      const tup = (x, y, on) => yol(S, `M${x} ${y - 14}C${x + 2} ${y + 2} ${x + 12} ${y + 10} ${x + 30} ${y + 10}`, { renk: on ? 'accent' : 'muted', w: 5, op: on ? 1 : 0.35 }) + elips(S, [x + 24, y + 10], 6, 7, { dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'muted', w: 1.4, op: on ? 1 : 0.35 });
      let s = '';
      for (const h of [0, 1, 6, 12, 18, 24]) s += S.cizgi([[X(h), sat[0] - (dar ? 12 : 26)], [X(h), ay]], { renk: 'line', w: 1, kesik: h ? true : false }) + S.t(X(h), ay + 20, String(h), { a: 'middle', c: 'k m' });
      s += S.t((x0 + x1) / 2, ay + 42, 'Horas tras el final de la operación', { a: 'middle', c: 'k m' });
      const satirlar = [['Stent', 0, 0], ['Torácica abierta', 1, 24], ['Abdominal abierta', 0, 0]];
      satirlar.forEach(([ad, a, b], j) => {
        const y = sat[j], on = j === i, op = on ? 1 : 0.45;
        let g = dar ? S.t(x0, y - 22, ad, { c: on ? 'b' : 'm' }) : S.t(x0 - 54, y + 5, ad, { a: 'end', c: on ? 'b' : 'm' });
        if (j === 1) {
          g += S.kutu(X(0), y - 11, X(1) - X(0), 22, { dolgu: 'accent', renk: 'accent', r: 3 });
          g += S.kutu(X(1), y - 11, X(24) - X(1), 22, { dolgu: 'accent-soft', renk: 'accent', r: 3, kesik: true });
          g += S.t(X(12.5), y + 5, 'Ventilación habitual de 1–24 h', { a: 'middle', c: 'k b' });
        } else {
          g += S.daire(X(0), y, 7, { dolgu: 'ok', renk: 'paper' }) + S.t(X(0) + 14, y + 5, j === 0 ? 'Puede no requerir intubación' : 'Extubación al final de la operación', { c: 'k b' });
        }
        const entube = j === 1 ? saat < 24 : false;
        if (!dar) g += tup(x0 - 44, y - 2, on && entube);
        s += grup(g, op);
      });
      s += S.cizgi([[X(saat), sat[0] - (dar ? 12 : 30)], [X(saat), ay]], { renk: 'accent', w: 2 }) + S.t(X(saat), sat[0] - (dar ? 44 : 34), Math.round(saat) + ' h', { a: saat > 20 ? 'end' : 'middle', c: 'k b', renk: 'accent' });
      return s;
    },
    metin: (p) => D.derlenme[+p.s][4]
  });
})();
