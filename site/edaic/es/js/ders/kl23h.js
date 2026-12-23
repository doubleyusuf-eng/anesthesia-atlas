/* Ders 23h · Karın duvarı blokları — şekiller (K7 s. 1955–1962).
   Resimler: GPT Image (yazısız) + numaralı noktalar. Mekanizmalar: kesit animasyonları (SEKIL.sahne).
   Yerel çizim alanı 640 birim genişliktir; dar ekranda geometri ölçeklenir, etiketler ölçeklenmez. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const f = (v) => (Math.round(+v * 10) / 10).toString();
  const RN = { basic: 'c-basic', 'basic-soft': 'c-basic-soft', clin: 'c-clin', 'clin-soft': 'c-clin-soft' };
  const R = (r) => (!r || r === 'none' ? 'none' : `var(--${RN[r] || r})`);
  const yol = (d, o = {}) => `<path d="${d}" style="fill:${R(o.dolgu)};stroke:${R(o.renk)};stroke-width:${o.w || 1.5};opacity:${o.op ?? 1};fill-opacity:${o.fop ?? 1}${o.kesik ? ';stroke-dasharray:' + o.kesik : ''};stroke-linejoin:round;stroke-linecap:round"/>`;
  const duz = (pts) => 'M' + pts.map((p) => f(p[0]) + ' ' + f(p[1])).join('L');
  // Catmull-Rom → kübik Bézier: anatomik konturlar için yumuşak eğri
  const egri = (pts, kapali) => {
    const n = pts.length, P = (i) => pts[kapali ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
    let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    for (let i = 0; i < (kapali ? n : n - 1); i++) {
      const a = P(i - 1), b = P(i), c = P(i + 1), e = P(i + 2);
      d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
    }
    return d + (kapali ? 'Z' : '');
  };
  // Yoğun örnekleme (kalın bantları bir orta çizgi boyunca kaydırmak için)
  const ornekle = (pts, k = 8) => {
    const n = pts.length, P = (i) => pts[Math.max(0, Math.min(n - 1, i))], out = [];
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < k; j++) {
      const u = j / k, a = P(i - 1), b = P(i), c = P(i + 1), e = P(i + 2), u2 = u * u, u3 = u2 * u;
      out.push([0, 1].map((m) => 0.5 * (2 * b[m] + (-a[m] + c[m]) * u + (2 * a[m] - 5 * b[m] + 4 * c[m] - e[m]) * u2 + (-a[m] + 3 * b[m] - 3 * c[m] + e[m]) * u3)));
    }
    out.push(pts[n - 1]);
    return out;
  };
  const normaller = (pts) => pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
    return [-dy / L, dx / L];
  });
  const kaydir = (pts, N, o) => pts.map((p, i) => [p[0] + N[i][0] * (typeof o === 'function' ? o(i / (pts.length - 1)) : o), p[1] + N[i][1] * (typeof o === 'function' ? o(i / (pts.length - 1)) : o)]);
  const yumusat = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
  // Kas: yumuşak kırmızı dolgu + lif çizgileri (ultrasonda çizgili, hipoekoik görünen doku)
  const kasBant = (ust, alt, x0, x1, o = {}) => {
    const xs = []; for (let x = x0; x <= x1 + 0.1; x += 6) xs.push(Math.min(x, x1));
    const U = xs.map((x) => [x, ust(x)]), A = xs.map((x) => [x, alt(x)]);
    let s = yol(duz(U.concat(A.slice().reverse())) + 'Z', { dolgu: 'crit-soft', renk: 'crit', w: 0.8, op: o.soluk ? 0.45 : 1 });
    [0.22, 0.45, 0.68, 0.86].forEach((k, j) => {
      s += yol(duz(xs.filter((_, i) => (i + j) % 7 !== 0).map((x) => [x, ust(x) + (alt(x) - ust(x)) * k])), { renk: 'crit', w: 0.7, op: 0.32 });
    });
    return s;
  };
  // Fasya: ince parlak (hiperekoik) çizgi
  const fasya = (fn, x0, x1, o = {}) => {
    const pts = []; for (let x = x0; x <= x1 + 0.1; x += 6) pts.push([Math.min(x, x1), fn(Math.min(x, x1))]);
    return yol(duz(pts), { renk: o.renk || 'muted', w: o.w || 1.8, op: o.op ?? 0.9 });
  };
  // Lineer (düz taban) ya da kurvilineer (dışbükey taban) ultrason probu; taban y=0'da, gövde -y yönünde
  const prob = (kurvi) => '<g transform="scale(.8)">' + yol(kurvi
    ? 'M-58 -6 Q0 12 58 -6 L48 -30 L30 -46 L18 -84 L-18 -84 L-30 -46 L-48 -30 Z'
    : 'M-48 0 L48 0 L46 -18 L30 -32 L18 -78 L-18 -78 L-30 -32 L-46 -18 Z', { dolgu: 'chip', renk: 'ink', w: 1.6 })
    + yol(kurvi ? 'M-52 -8 Q0 8 52 -8' : 'M-44 -4 L44 -4', { renk: 'basic', w: 3, op: 0.7 })
    + yol('M0 -80 C0 -100 14 -108 22 -130', { renk: 'muted', w: 4 }) + '</g>';
  const igne = (hub, tip) => {
    const dx = tip[0] - hub[0], dy = tip[1] - hub[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    const g = [hub[0] - ux * 26, hub[1] - uy * 26];
    return yol(duz([hub, tip]), { renk: 'paper', w: 4.4 }) + yol(duz([hub, tip]), { renk: 'ink', w: 2 })
      + yol(duz([g, hub]), { renk: 'accent', w: 8 });
  };
  const sinir = (x, y, r = 5) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r * 1.25)}" ry="${f(r)}" style="fill:var(--warn-soft);stroke:var(--warn);stroke-width:1.6"/>`
    + `<circle cx="${f(x - r * 0.4)}" cy="${f(y)}" r="${f(r * 0.32)}" style="fill:var(--warn)"/><circle cx="${f(x + r * 0.45)}" cy="${f(y - r * 0.2)}" r="${f(r * 0.28)}" style="fill:var(--warn)"/>`;
  const etiket = (S, x, y, s, o = {}) => S.t(x, y, s, { c: 'k ' + (o.c || ''), a: o.a, renk: o.renk });

  /* ---------- 1) Resim: lateral karın duvarı katmanları (TAP) ---------- */
  VIZ.kl23h_tap_resim = (el) => SEKIL.cizim(el, {
    baslik: KL23H_RESIM.tap_resim.ad, giris: KL23H_RESIM.tap_resim.giris,
    gorunumler: [{ ad: KL23H_RESIM.tap_resim.ad, resim: '../img/klinik/23h-tap.webp', en: 1024, boy: 683, noktalar: KL23H_RESIM.tap_resim.noktalar }],
  });

  /* ---------- 1b) Resim: TAP pozisyonu ve prob yeri ---------- */
  VIZ.kl23h_tap_poz_res = (el) => SEKIL.cizim(el, {
    baslik: KL23H_RESIM.tap_poz_res.ad, giris: KL23H_RESIM.tap_poz_res.giris,
    gorunumler: [{ ad: KL23H_RESIM.tap_poz_res.ad, resim: '../img/klinik/23h-tap-poz.webp', en: 1024, boy: 687, noktalar: KL23H_RESIM.tap_poz_res.noktalar }],
  });

  /* ---------- 2) TAP bloğu: düzlem içi iğne + eliptik hidrodiseksiyon (K7 s. 1956, Şekil 46–79 konusu) ---------- */
  VIZ.kl23h_tap_adim = (el) => SEKIL.sahne(el, {
    baslik: 'Bloqueo TAP: corte transversal por encima de la EIAS, aguja en el plano y difusión elíptica',
    vb: [640, 372], vbDar: [384, 225], hareket: true, sure: 8,
    secenek: { id: 'prob', ad: 'Hasta', liste: [{ d: 'l', ad: 'Sonda lineal' }, { d: 'k', ad: 'Muy obeso · curvilínea' }] },
    param: [{ id: 'hacim', ad: 'Anestésico local', min: 0, max: 30, adim: 5, deger: 30, birim: 'mL' }],
    ciz(S, t, p) {
      const k = S.dar ? 0.6 : 1, obez = p.prob === 'k';
      const F = obez ? 74 : 30, b = 58 + F, dal = (x, ph, a = 3) => a * Math.sin(x / 95 + ph) + (x - 320) * 0.015;
      const eoU = (x) => b + 4 + dal(x, 0), eoA = (x) => b + 34 + dal(x, 0.6);
      const ioU = (x) => b + 38 + dal(x, 0.6), ioA0 = (x) => b + 92 + dal(x, 1.2);
      const taU0 = (x) => b + 96 + dal(x, 1.2), taA = (x) => b + 128 + dal(x, 1.8);
      const tf = (x) => b + 131 + dal(x, 1.8);
      // Zaman çizelgesi: 0–3,2 s iğne ilerler; 3,4–6,8 s enjeksiyon
      const ui = yumusat(t / 3.2), uj = yumusat((t - 3.4) / 3.4), v = p.hacim * uj;
      const cx = 290, a = 34 + 5.2 * v, h = 1.5 + 0.58 * v;
      const sis = (x) => { const q = (x - cx) / a; return Math.abs(q) < 1 ? (h / 2) * Math.pow(1 - q * q, 0.75) : 0; };
      const ioA = (x) => ioA0(x) - (t > 3.3 ? sis(x) : 0), taU = (x) => taU0(x) + (t > 3.3 ? sis(x) : 0);
      const plan = (x) => (ioA0(x) + taU0(x)) / 2;
      let g = '';
      // zemin: periton altında bağırsak halkaları
      g += yol(duz([ [0, tf(0)], [640, tf(640)], [640, 372], [0, 372] ]) + 'Z', { dolgu: 'chip' });
      [[70, 0.9], [205, 1.1], [350, 0.95], [500, 1.05], [620, 0.9]].forEach(([x, s]) => {
        const y = tf(x) + 44 * s + 8;
        g += `<ellipse cx="${x}" cy="${f(y)}" rx="${f(58 * s)}" ry="${f(28 * s)}" style="fill:var(--paper);stroke:var(--muted);stroke-width:1.2;opacity:.75"/>`
          + `<ellipse cx="${x}" cy="${f(y)}" rx="${f(40 * s)}" ry="${f(14 * s)}" style="fill:none;stroke:var(--muted);stroke-width:1;stroke-dasharray:3 4;opacity:.6"/>`;
      });
      // deri + cilt altı yağ (lobüller)
      g += yol(duz([ [0, 52], [640, 52], [640, eoU(640)], [0, eoU(0)] ]) + 'Z', { dolgu: 'warn-soft' });
      for (let x = 18; x < 640; x += 34) for (let r = 0; r < (obez ? 3 : 1); r++) {
        g += `<ellipse cx="${x + (r % 2) * 17}" cy="${f(64 + F * (r + 0.6) / (obez ? 3 : 1.3))}" rx="15" ry="${obez ? 10 : 8}" style="fill:none;stroke:var(--warn);stroke-width:.8;opacity:.35"/>`;
      }
      g += yol('M0 52 L640 52', { renk: 'ink', w: 2 }) + yol('M0 58 L640 58', { renk: 'warn', w: 1, op: 0.5 });
      // üç kas + fasyalar
      g += kasBant(eoU, eoA, 0, 640) + kasBant(ioU, ioA, 0, 640) + kasBant(taU, taA, 0, 640);
      g += fasya(eoU, 0, 640) + fasya(eoA, 0, 640) + fasya(ioU, 0, 640);
      g += fasya(ioA, 0, 640, { renk: 'accent', w: 2.2 }) + fasya(taU, 0, 640, { renk: 'accent', w: 2.2 });
      g += fasya(taA, 0, 640) + fasya(tf, 0, 640, { renk: 'ink', w: 2 });
      // lokal anestezik merceği
      if (t > 3.3 && v > 0.2) {
        const xs = []; for (let x = cx - a; x <= cx + a + 0.1; x += 4) xs.push(x);
        g += yol(duz(xs.map((x) => [x, ioA(x)]).concat(xs.slice().reverse().map((x) => [x, taU(x)]))) + 'Z', { dolgu: 'basic-soft', renk: 'basic', w: 1.6 });
      }
      // TAP içindeki sinirler (T12, L1, L1)
      [130, 420, 540].forEach((x) => { g += sinir(x, plan(x)); });
      // prob + iğne (prob lateral = sağ; iğne probun lateralinden düzlem içinde)
      const px = 330;
      g += `<g transform="translate(${px} 52)">${prob(obez)}</g>`;
      const E = [404, 52], T = [cx, plan(cx)], dx = T[0] - E[0], dy = T[1] - E[1], L = Math.hypot(dx, dy);
      const ux = dx / L, uy = dy / L, tipL = L * ui, tip = [E[0] + ux * tipL, E[1] + uy * tipL];
      g += igne([tip[0] - ux * (L + 40), tip[1] - uy * (L + 40)], tip);
      // fasya geçişlerinde dokunsal "tık"
      [eoU, ioU].forEach((fn) => {
        const xg = E[0] + ux * ((fn(380) - E[1]) / uy), tg = 3.2 * ((fn(380) - E[1]) / uy) / L;
        if (t > 0.3 && Math.abs(t - Math.max(0.1, tg * 0.92)) < 0.35) g += `<circle cx="${f(xg)}" cy="${f(fn(380))}" r="9" style="fill:none;stroke:var(--accent);stroke-width:2"/>`;
      });
      if (t > 3.3 && v > 0.2) g += S.akis([ [tip[0] - ux * 60, tip[1] - uy * 60], tip], t, { renk: 'basic', n: 3, hiz: 1.2 });
      let s = `<g transform="scale(${k}) translate(0 34)">${g}</g>`;
      // etiketler (ölçeklenmez)
      const E2 = (x, y, yazi, o) => etiket(S, x * k, (y + 34) * k, yazi, o);
      const sol = 8 / k;
      s += E2(sol, 46, 'Piel') + E2(sol, 58 + F / 2 + 5, 'Grasa subcutánea');
      s += E2(sol, (eoU(0) + eoA(0)) / 2 + 5, S.dar ? 'EO' : 'Oblicuo externo', { c: 'b' });
      s += E2(sol, (ioU(0) + ioA0(0)) / 2 + 5, S.dar ? 'OI' : 'Oblicuo interno', { c: 'b' });
      s += E2(sol, (taU0(0) + taA(0)) / 2 + 5, S.dar ? 'TA' : 'Transverso del abdomen', { c: 'b' });
      s += E2(sol, tf(0) + 18, 'Fascia transversalis · peritoneo', { renk: 'muted' });
      s += E2(632, plan(632) - 6, 'TAP', { a: 'end', c: 'b', renk: 'accent' });
      s += E2(540, plan(540) + (S.dar ? 30 : 22), S.dar ? 'Nervios' : 'Nervios T12 · L1', { a: 'middle', renk: 'warn' });
      s += E2(sol, 14, '← medial', { renk: 'muted' }) + E2(632, 14, 'lateral (posterior) →', { a: 'end', renk: 'muted' });
      if (t > 3.3 && v > 0.2) s += E2(cx, taU(cx) + (S.dar ? 30 : 24), `${Math.round(v)} mL`, { a: 'middle', c: 'b', renk: 'basic' });
      return s;
    },
    metin: (p, t) => (t < 3.3
      ? 'La aguja avanza en el plano justo por fuera del borde lateral (posterior) de la sonda. El paso a través de las fascias se percibe al tacto. [[K7 s. 1956]] La diana es la línea brillante donde se unen la fascia profunda del oblicuo interno y la superficial del transverso del abdomen. [[K7 s. 1956]]'
      : `Con ${p.hacim} mL las dos hojas fasciales se separan formando una elipse; el volumen recomendado por el libro es de unos 30 mL. [[K7 s. 1956]] Los nervios subcostal (T12), ilioinguinal (L1) e iliohipogástrico (L1) discurren por este plano. [[K7 s. 1956]]`)
      + (p.prob === 'k' ? ' En pacientes muy obesos puede utilizarse una sonda curvilínea para las capas profundas. [[K7 s. 1956]]' : ''),
  });

  /* ---------- 3) Resim: orta hattan enine kesit (rektus kılıfı) ---------- */
  VIZ.kl23h_rektus_resim = (el) => SEKIL.cizim(el, {
    baslik: KL23H_RESIM.rektus_resim.ad, giris: KL23H_RESIM.rektus_resim.giris,
    gorunumler: [{ ad: KL23H_RESIM.rektus_resim.ad, resim: '../img/klinik/23h-rektus.webp', en: 1024, boy: 342, noktalar: KL23H_RESIM.rektus_resim.noktalar }],
  });

  /* ---------- 4) Rektus kılıfı: yatık açı neden güvenli + hidrodiseksiyon (K7 s. 1958–1960, Şekil 46–80) ---------- */
  VIZ.kl23h_rektus_adim = (el) => SEKIL.sahne(el, {
    baslik: 'Bloqueo de la vaina del recto: ángulo de la aguja, movimiento brusco e hidrodisección en la cara profunda',
    vb: [640, 300], vbDar: [384, 192], hareket: true, sure: 9,
    secenek: { id: 'aci', ad: 'Ángulo de aguja', liste: [{ d: 'y', ad: 'Bajo (recomendado)' }, { d: 'd', ad: 'Alto' }] },
    param: [{ id: 'hacim', ad: 'Anestésico local', min: 0, max: 20, adim: 5, deger: 20, birim: 'mL' }],
    ciz(S, t, p) {
      const k = S.dar ? 0.6 : 1, xm = 250;
      const sinU = (x, x0, x1) => { const u = (x - x0) / (x1 - x0); return u <= 0 || u >= 1 ? 0 : Math.sin(Math.PI * u); };
      // iğ biçimli rektus: ön yüz hafif, arka yüz belirgin dışbükey
      const rU = (x, x0, x1) => 86 - 7 * Math.pow(sinU(x, x0, x1), 0.8), rA = (x, x0, x1) => 88 + 40 * Math.pow(sinU(x, x0, x1), 0.8);
      const ui = yumusat(t / 2.6), uj = yumusat((t - 4.4) / 3.2), v = p.hacim * uj;
      const sars = t > 3 && t < 3.8 ? Math.sin(Math.PI * (t - 3) / 0.8) : 0; // ani hasta hareketi
      const cx = 345, a = 26 + 4.4 * v, hh = 1.05 * v;
      const sis = (x) => { const q = (x - cx) / a; return Math.abs(q) < 1 ? hh * Math.pow(1 - q * q, 0.8) : 0; };
      // lateral kaslar (EO, İO, TA) rektus kenarında (x=452) kılıf yapraklarına incelir
      const LAT = [[86, 7, 80], [105, 8, 82], [125, 7, 88]].map(([m, yar, hedef]) => {
        const inc = (x) => Math.min(1, Math.max(0.06, (x - 452) / 46));
        const yy = (x) => (x < 498 ? hedef + (m - hedef) * yumusat((x - 452) / 46) : m);
        return { ust: (x) => yy(x) - yar * inc(x), alt: (x) => yy(x) + yar * inc(x) };
      });
      const arka = (x) => (x < 244 ? rA(x, 30, 244) : x < 256 ? 92 : x < 452 ? rA(x, 256, 450) : LAT[2].alt(x)) + 2;
      const on = (x) => (x < 244 ? rU(x, 30, 244) : x < 256 ? 86 : x < 452 ? rU(x, 256, 450) : LAT[0].ust(x)) - 1;
      const tf = (x) => arka(x) + 8 + sis(x), per = (x) => tf(x) + 3;
      const X = []; for (let x = 0; x <= 640; x += 4) X.push(x);
      let g = '';
      // gövde: preperitoneal yağ (soluk), periton altında bağırsak
      g += yol(duz([ [0, 40], [640, 40], [640, 340], [0, 340] ]) + 'Z', { dolgu: 'warn-soft', op: 0.55 });
      g += yol(duz(X.map((x) => [x, per(x)]).concat([ [640, 340], [0, 340] ])) + 'Z', { dolgu: 'chip' });
      [[90, 1], [250, 1.15], [420, 0.95], [580, 1.05]].forEach(([x, s]) => {
        const y = 196 + 22 * s;
        g += `<ellipse cx="${x}" cy="${f(y)}" rx="${f(62 * s)}" ry="${f(30 * s)}" style="fill:var(--paper);stroke:var(--muted);stroke-width:1.2;opacity:.75"/>`
          + `<ellipse cx="${x}" cy="${f(y)}" rx="${f(42 * s)}" ry="${f(15 * s)}" style="fill:none;stroke:var(--muted);stroke-width:1;stroke-dasharray:3 4;opacity:.6"/>`;
      });
      // deri + cilt altı yağ (ön kılıfa kadar)
      g += yol(duz([ [0, 40], [640, 40] ].concat(X.slice().reverse().map((x) => [x, on(x)]))) + 'Z', { dolgu: 'warn-soft' });
      for (let x = 14; x < 640; x += 32) g += `<ellipse cx="${x}" cy="59" rx="14" ry="9" style="fill:none;stroke:var(--warn);stroke-width:.8;opacity:.35"/>`;
      g += yol('M0 40 L640 40', { renk: 'ink', w: 2 }) + yol('M0 46 L640 46', { renk: 'warn', w: 1, op: 0.5 });
      LAT.forEach((m) => { g += kasBant(m.ust, m.alt, 452, 640); });
      // rektus kasları, kılıf ve linea alba
      g += kasBant((x) => rU(x, 30, 244), (x) => rA(x, 30, 244), 30, 244) + kasBant((x) => rU(x, 256, 450), (x) => rA(x, 256, 450), 256, 450);
      g += fasya(on, 0, 640, { w: 2 }) + fasya(arka, 0, 640, { w: 2 });
      g += yol('M243 85 L257 85 L252 94 L248 94 Z', { dolgu: 'paper', renk: 'ink', w: 1.6 });
      if (v > 0.2) {
        const xs = X.filter((x) => sis(x) > 0.4);
        g += yol(egri(xs.map((x) => [x, arka(x) + 0.5]).concat(xs.slice().reverse().map((x) => [x, tf(x) - 1]))) + 'Z', { dolgu: 'basic-soft', renk: 'basic', w: 1.6 });
      }
      g += fasya(tf, 0, 640, { renk: 'ink', w: 2 }) + fasya(per, 0, 640, { renk: 'muted', w: 1.2 });
      // 7.–12. interkostal sinirin anterior kutanöz dalı: İO–TA arasından kılıfa girer, rektusu deler
      const sx = 406, nervY = (x) => arka(x) - 3;
      const ioTa = (x) => (LAT[1].alt(x) + LAT[2].ust(x)) / 2;
      g += yol(egri([ [640, ioTa(640)], [560, ioTa(560)], [500, ioTa(500)], [470, ioTa(470) + 1], [444, nervY(444)], [sx + 6, nervY(sx + 6)], [sx, 106], [sx - 3, 88], [sx - 6, 70], [sx - 9, 56], [sx - 14, 44] ]), { renk: 'warn', w: 2.6 });
      g += yol(egri([ [sx - 8, 58], [sx + 6, 50], [sx + 14, 45] ]), { renk: 'warn', w: 1.8 });
      // prob ve iğne
      g += `<g transform="translate(320 40)">${prob(false)}</g>`;
      const yatik = p.aci === 'y', T = [cx, arka(cx) + 3], ang = (yatik ? 22 : 60) * Math.PI / 180;
      const ux = -Math.cos(ang), uy = Math.sin(ang), Lgir = (T[1] - 40) / uy, E = [T[0] - ux * Lgir, 40];
      const tipL = Lgir * ui + 16 * sars, tip = [E[0] + ux * tipL, E[1] + uy * tipL];
      g += igne([tip[0] - ux * (Lgir + 40), tip[1] - uy * (Lgir + 40)], tip);
      const deldi = tip[1] > per(tip[0]) + 0.5;
      if (deldi) g += `<circle cx="${f(tip[0])}" cy="${f(tip[1])}" r="11" style="fill:var(--crit-soft);stroke:var(--crit);stroke-width:2;fill-opacity:.6"/>`;
      if (v > 0.2) g += S.akis([ [tip[0] - ux * 60, tip[1] - uy * 60], tip], t, { renk: 'basic', n: 3, hiz: 1.2 });
      let s = `<g transform="scale(${k}) translate(0 26)">${g}</g>`;
      const E2 = (x, y, yazi, o) => etiket(S, x * k, (y + 26) * k, yazi, o);
      s += E2(8 / k, 33, 'Piel') + E2(8 / k, 66, 'Grasa subcutánea');
      s += E2(140, 112, S.dar ? 'Recto' : 'Recto del abdomen', { a: 'middle', c: 'b' });
      s += E2(xm, S.dar ? 0 : 6, 'Línea alba', { a: 'middle', c: 'b' }) + yol(`M${f(xm * k)} ${f((S.dar ? 4 : 10 + 26) * k)} L${f(xm * k)} ${f(102 * k)}`, { renk: 'ink', w: 1 });
      s += E2(8 / k, 168, S.dar ? 'F. transversalis' : 'Fascia transversalis · peritoneo', { renk: 'muted' });
      if (!S.dar) s += E2(140, 152, 'vaina post.', { a: 'middle', renk: 'muted' }) + E2(140, 74, 'vaina ant.', { a: 'middle', renk: 'muted' });
      s += E2(632, 176, S.dar ? 'rama cutánea ant.' : 'rama cutánea anterior (T7–T12)', { a: 'end', renk: 'warn' }) + yol(`M${f(560 * k)} ${f((163 + 26) * k)} L${f(540 * k)} ${f((118 + 26) * k)}`, { renk: 'warn', w: 1 });
      if (deldi) s += E2(tip[0] + 16, tip[1] + 26, '¡Peritoneo!', { c: 'b', renk: 'crit' });
      if (v > 0.2) s += E2(cx, tf(cx) + (S.dar ? 32 : 24), `${Math.round(v)} mL`, { a: 'middle', c: 'b', renk: 'basic' });
      return s;
    },
    metin: (p, t) => (p.aci === 'y'
      ? 'Con un ángulo de inserción bajo, si el paciente se mueve de forma brusca y la aguja se desplaza hacia delante, la punta apenas gana profundidad; por eso la aguja entra por el borde lateral de la sonda, con un ángulo poco pronunciado respecto a ella. [[K7 s. 1959]]'
      : 'Con un ángulo de inserción alto, el mismo avance de la aguja lleva la punta a mucha mayor profundidad, hacia el peritoneo. Para evitarlo, el libro recomienda un ángulo bajo. [[K7 s. 1959]]')
      + (t < 4.3 ? '' : ` La aguja atraviesa el recto y llega a su cara profunda; con ${p.hacim} mL la vaina se separa de la fascia transversalis subyacente (20 mL en el libro). [[K7 s. 1959–1960]] La diana son las ramas cutáneas anteriores de los nervios intercostales 7.º–12.º que atraviesan el recto. [[K7 s. 1958]]`),
  });

  /* ---------- 5) Resim: lomber enine kesit (QL) ---------- */
  VIZ.kl23h_ql_resim = (el) => SEKIL.cizim(el, {
    baslik: KL23H_RESIM.ql_resim.ad, giris: KL23H_RESIM.ql_resim.giris,
    gorunumler: [{ ad: KL23H_RESIM.ql_resim.ad, resim: '../img/klinik/23h-ql.webp', en: 1024, boy: 683, kirp: [95, 0, 835, 683], noktalar: KL23H_RESIM.ql_resim.noktalar }],
  });

  /* ---------- 6) QL yaklaşımları: prob yeri, iğne yolu, hedef yüz (K7 s. 1960–1962, Şekil 46–81) ---------- */
  VIZ.kl23h_ql_sec = (el) => {
    // Lomber enine kesit, tek taraf: üst anterior, alt posterior, sol medial, sağ lateral
    const deri = ornekle([ [40, 352], [170, 348], [290, 326], [390, 296], [470, 268], [545, 228], [600, 170], [632, 100], [648, 20] ], 10);
    const dN = normaller(deri); // eğri soldan sağa: normal (−dy, dx) gövdenin içine bakar
    const orta = ornekle([ [352, 206], [400, 216], [448, 214], [512, 184], [554, 139], [580, 83], [594, 0] ], 10);
    const oN = normaller(orta);
    const elips = (cx, cy, rx, ry, rot, boz = 0) => {
      const r = rot * Math.PI / 180, pts = [];
      for (let i = 0; i < 16; i++) {
        const q = (i / 16) * 2 * Math.PI, e = 1 + boz * Math.sin(3 * q + 0.7);
        const x = rx * e * Math.cos(q), y = ry * e * Math.sin(q);
        pts.push([cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)]);
      }
      return pts;
    };
    const lifli = (cx, cy, rx, ry, rot, boz, vurgu) => {
      let s = yol(egri(elips(cx, cy, rx, ry, rot, boz), true), { dolgu: 'crit-soft', renk: vurgu ? 'accent' : 'crit', w: vurgu ? 3 : 1 });
      let ic = '';
      for (let j = -3; j <= 3; j++) {
        const y = (j / 4) * ry, w = rx * Math.sqrt(1 - (y / ry) ** 2) * 0.86;
        ic += `<path d="M${f(-w)} ${f(y)} Q0 ${f(y + ry * 0.12)} ${f(w)} ${f(y)}" style="fill:none;stroke:var(--crit);stroke-width:.7;opacity:.3"/>`;
      }
      return s + `<g transform="translate(${cx} ${cy}) rotate(${rot})">${ic}</g>`;
    };
    const YOL = {
      l: { s: 0.86, yan: 54, T: [344, 194], lens: [348, 196, 13, 24, -20], renk: 'ok' },
      p: { s: 0.62, yan: 56, T: [282, 215], lens: [276, 216, 50, 7, 10], renk: 'basic' },
      a: { s: 0.4, yan: -72, T: [226, 166], lens: [222, 163, 42, 7, 28], renk: 'clin' },
    };
    return SEKIL.sahne(el, {
      baslik: 'Posición de la sonda, trayectoria de la aguja y cara diana según el abordaje del QL',
      vb: [640, 380], vbDar: [384, 236], hareket: true, sure: 7,
      secenek: { id: 'yol', ad: 'Abordaje del QL', liste: [{ d: 'l', ad: 'Lateral · QL1' }, { d: 'p', ad: 'Posterior · QL2' }, { d: 'a', ad: 'Anterior · transmuscular' }] },
      ciz(S, t, p) {
        const k = S.dar ? 0.6 : 1, Y = YOL[p.yol], ui = yumusat(t / 3), uj = yumusat((t - 3.2) / 2.6);
        let g = '';
        // gövde: retroperiton (soluk), yağ ve deri bandı
        g += yol(egri(deri) + 'L660 -10 L-10 -10 L-10 352 Z', { dolgu: 'chip' });
        const yag = deri.concat(kaydir(deri, dN, -26).reverse());
        g += yol(duz(yag) + 'Z', { dolgu: 'warn-soft' }) + yol(egri(deri), { renk: 'ink', w: 2 });
        // lateral karın duvarı: EO, İO, TA (TA posteriorda aponevroza dönüşür)
        const kat = (o1, o2, bas) => {
          const ic = (u) => (u < bas ? 0 : Math.min(1, (u - bas) / 0.12));
          const A = kaydir(orta, oN, (u) => -(o1 + (o2 - o1) * 0.5) + ((o2 - o1) * 0.5) * ic(u));
          const B = kaydir(orta, oN, (u) => -(o1 + (o2 - o1) * 0.5) - ((o2 - o1) * 0.5) * ic(u));
          return yol(duz(A.concat(B.reverse())) + 'Z', { dolgu: 'crit-soft', renk: 'crit', w: 0.8 })
            + yol(duz(kaydir(orta, oN, -(o1 + o2) / 2).filter((_, i) => i / orta.length > bas)), { renk: 'crit', w: 0.7, op: 0.35 });
        };
        g += kat(-22, -8, 0.16) + kat(-6, 8, 0.1) + kat(10, 21, 0.06);
        g += yol(duz(kaydir(orta, oN, -15).slice(0, 11)), { renk: p.yol === 'l' ? 'accent' : 'muted', w: p.yol === 'l' ? 3.2 : 1.8 });
        g += lifli(184, 252, 118, 54, -4, 0.03, p.yol === 'a');               // erektör spina
        // vertebra: gövde, kanal, spinöz ve transvers çıkıntı
        g += yol(egri(elips(40, 98, 64, 52, 0, 0.02), true), { dolgu: 'paper', renk: 'muted', w: 2 });
        for (let i = 0; i < 9; i++) g += `<circle cx="${18 + (i % 3) * 22}" cy="${78 + Math.floor(i / 3) * 18}" r="5" style="fill:none;stroke:var(--muted);stroke-width:.8;opacity:.5"/>`;
        g += yol(egri([ [20, 150], [70, 150], [86, 172], [92, 196], [72, 222], [68, 300], [52, 304], [44, 222], [20, 214] ], true), { dolgu: 'paper', renk: 'muted', w: 2 });
        g += `<circle cx="40" cy="184" r="22" style="fill:var(--chip);stroke:var(--muted);stroke-width:1.6"/>`;
        g += yol(egri([ [80, 162], [140, 164], [198, 166], [210, 172], [198, 179], [140, 180], [84, 186] ], true), { dolgu: 'paper', renk: 'muted', w: 2 });
        // kaslar
        g += lifli(150, 108, 66, 50, 22, 0.04, false);                       // psoas
        g += lifli(278, 189, 74, 24, 9, 0.02, p.yol === 'a');                 // QL
        // torakolomber fasyanın katmanları ve hedef sınırlar
        g += yol(egri([ [206, 168], [260, 168], [318, 176], [350, 194] ]), { renk: p.yol === 'a' ? 'clin' : 'muted', w: p.yol === 'a' ? 3 : 1.6 });
        g += yol(egri([ [210, 184], [262, 213], [320, 214], [352, 206] ]), { renk: p.yol === 'p' ? 'basic' : 'muted', w: p.yol === 'p' ? 3 : 1.6 });
        g += yol(egri([ [70, 308], [170, 312], [260, 290], [320, 244], [352, 206] ]), { renk: 'muted', w: 1.6 });
        // yayılım
        if (t > 3.1) {
          const [lx, ly, rx, ry, rot] = Y.lens;
          g += `<ellipse cx="${lx}" cy="${ly}" rx="${f(rx * (0.2 + 0.8 * uj))}" ry="${f(ry * (0.3 + 0.7 * uj))}" transform="rotate(${rot} ${lx} ${ly})" style="fill:var(--c-basic-soft);stroke:var(--${Y.renk === 'basic' ? 'c-basic' : Y.renk === 'clin' ? 'c-clin' : 'ok'});stroke-width:2;opacity:.9"/>`;
        }
        // prob deri üzerinde, dışa bakar
        const i0 = Math.round(Y.s * (deri.length - 1)), P = deri[i0], n = dN[i0];
        const th = Math.atan2(n[0], -n[1]) * 180 / Math.PI; // yerel −y → dış normal (n)
        g += `<g transform="translate(${f(P[0])} ${f(P[1])}) rotate(${f(th)})">${prob(true)}</g>`;
        const tg = [n[1], -n[0]], E = [P[0] + tg[0] * Y.yan, P[1] + tg[1] * Y.yan];
        const dx = Y.T[0] - E[0], dy = Y.T[1] - E[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
        const tip = [E[0] + ux * L * ui, E[1] + uy * L * ui];
        g += igne([tip[0] - ux * (L + 40), tip[1] - uy * (L + 40)], tip);
        let s = `<g transform="scale(${k})">${g}</g>`;
        const E2 = (x, y, yazi, o) => etiket(S, x * k, y * k, yazi, o);
        s += E2(150, 112, 'Psoas', { a: 'middle', c: 'b' }) + E2(276, 193, 'QL', { a: 'middle', c: 'b' });
        s += E2(184, 262, S.dar ? 'ES' : 'Erector de la columna', { a: 'middle', c: 'b' });
        s += E2(16, 40, S.dar ? 'L' : 'Vértebra L', { renk: 'muted' });
        if (!S.dar) s += E2(528, 146, 'OE · OI · TA', { a: 'end', renk: 'muted' });
        s += E2(S.dar ? 250 : 330, 18, S.dar ? '↑ ant. · lat. →' : '↑ anterior · lateral →', { a: 'middle', renk: 'muted' });
        const hedef = { l: 'cara lateral', p: 'límite QL–EC', a: 'límite QL–psoas' }[p.yol];
        const hx = { l: 400, p: 352, a: 300 }[p.yol], hy = { l: 168, p: 262, a: 150 }[p.yol];
        if (t > 3.1) s += E2(hx, hy, hedef + ' · 20–30 mL', { c: 'b', renk: Y.renk });
        return s;
      },
      metin: (p) => KL23H_ADIM.ql[{ l: 0, p: 1, a: 2 }[p.yol]][1],
    });
  };
})();
