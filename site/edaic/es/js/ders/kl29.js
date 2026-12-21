(function () {
  'use strict';
  const VIZ = window.VIZ;
  const RM = !!(window.VIZ_YARDIM && window.VIZ_YARDIM.RM);
  const R = (n) => Math.round(n * 100) / 100;
  const yol = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'ink')};stroke-width:${o.w ?? 2};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:6 5' : ''}"/>`;
  const g = (ic, tr, op) => `<g${tr ? ` transform="${tr}"` : ''}${op != null ? ` opacity="${op}"` : ''}>${ic}</g>`;
  const ara = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  const sec = (id, ad) => ({ id: 'dal', ad, liste: KL29_SEKIL[id].map(([a], i) => ({ ad: a, d: String(i) })) });
  const yazi = (id) => (p) => KL29_SEKIL[id][+p.dal][1];
  // Rozet genişliği dar ekrandaki büyük yazıya göre ayarlanır.
  const rz = (S, x, y, s, o = {}) => S.rozet(x, y, s, { w: s.length * (S.dar ? 8.9 : 7.7) + 18, ...o });
  const halka = (S, x, y, r, renk, w = 2, op = 1) => `<circle cx="${R(x)}" cy="${R(y)}" r="${R(r)}" style="fill:none;stroke:${S.renk(renk)};stroke-width:${w};opacity:${R(op)}"/>`;
  const buyuk = (S, x, y, s, renk, boy) => `<text x="${R(x)}" y="${R(y)}" text-anchor="middle" class="sk-t sk-b" style="font-size:${boy}px;fill:${S.renk(renk)}">${s}</text>`;

  // Dur işareti (sekizgen) — duraklama noktası.
  function dur(S, x, y, r, on) {
    const k = [];
    for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; k.push(`${R(x + r * Math.cos(a))} ${R(y + r * Math.sin(a))}`); }
    return yol(S, 'M' + k.join('L') + 'Z', { dolgu: on ? 'crit' : 'crit-soft', renk: 'crit', w: 1.5 })
      + `<text x="${R(x)}" y="${R(y + r * 0.28)}" text-anchor="middle" class="sk-t sk-b" style="font-size:${R(r * 0.72)}px;fill:${S.renk(on ? 'paper' : 'crit')}">ALTO</text>`;
  }
  // Onay dairesi + kısa etiket.
  function tik(S, x, y, on, ad) {
    const r = S.dar ? 12 : 11;
    return S.daire(x, y, r, { dolgu: on ? 'ok' : 'paper', renk: on ? 'ok' : 'line' })
      + (on ? yol(S, `M${x - 5} ${y}L${x - 1.5} ${y + 4}L${x + 5.5} ${y - 4.5}`, { renk: 'paper', w: 2.4 }) : '')
      + S.t(x + r + 7, y + 5, ad, { c: on ? 'b' : 'm' });
  }
  function carpi(S, x, y, r = 9) {
    return S.daire(x, y, r + 3, { dolgu: 'paper', renk: 'crit', w: 2 })
      + yol(S, `M${x - r * 0.55} ${y - r * 0.55}L${x + r * 0.55} ${y + r * 0.55}M${x + r * 0.55} ${y - r * 0.55}L${x - r * 0.55} ${y + r * 0.55}`, { renk: 'crit', w: 2.6 });
  }
  // Enjektör: ucu (x,y), açı derece, ölçek k.
  function enjektor(S, x, y, aci, k = 1, renk = 'clin') {
    return g(
      yol(S, 'M-24 0L0 0', { renk: 'muted', w: 1.6 })
      + yol(S, 'M-30 -3L-24 -3L-24 3L-30 3Z', { dolgu: renk, renk, w: 1 })
      + yol(S, 'M-72 -8L-30 -8L-30 8L-72 8Z', { dolgu: renk + '-soft', renk, w: 1.5 })
      + yol(S, 'M-62 -8L-62 8M-52 -8L-52 3M-42 -8L-42 3', { renk, w: 1, op: 0.6 })
      + yol(S, 'M-86 0L-66 0M-86 -9L-86 9M-72 -12L-72 12', { renk: 'muted', w: 2.2 }),
      `translate(${R(x)} ${R(y)}) rotate(${aci}) scale(${k})`);
  }

  /* ---------- 1) Güvenlik kanıtları ---------- */
  function omurga(S, cx, cy, k) {
    return g(
      yol(S, 'M-40 26L-80 42M40 26L80 42', { renk: 'warn-soft', w: 13 })
      + yol(S, 'M-34 -34C-52 -18 -54 12 -40 28C-28 42 -12 46 0 48C12 46 28 42 40 28C54 12 52 -18 34 -34', { renk: 'warn-soft', w: 17 })
      + yol(S, 'M-12 44L0 86L12 44Z', { dolgu: 'warn-soft', renk: 'warn-soft', w: 2 })
      + yol(S, 'M-62 -58C-62 -98 62 -98 62 -58C62 -38 30 -32 0 -32C-30 -32 -62 -38 -62 -58Z', { dolgu: 'warn-soft', renk: 'muted', w: 1.4 })
      + S.daire(0, 6, 35, { dolgu: 'paper', renk: 'muted', w: 1.2 })
      + S.daire(0, 6, 30, { dolgu: 'paper', renk: 'basic', w: 1.2 })
      + yol(S, 'M-12 7C-12 -6 26 -6 26 7C26 20 -12 20 -12 7Z', { dolgu: 'basic-soft', renk: 'basic', w: 1.4 })
      + yol(S, 'M3 7C1 -1 5 -3 7 1C9 -3 13 -1 11 7C13 15 9 17 7 13C5 17 1 15 3 7Z', { dolgu: 'basic', renk: 'basic', w: 1, op: 0.55 })
      + yol(S, 'M-29 -2C-29 -16 -10 -17 -9 -4C-8 8 -13 18 -22 16C-29 14 -29 6 -29 -2Z', { dolgu: 'crit-soft', renk: 'crit', w: 1.6 }),
      `translate(${cx} ${cy}) scale(${k})`);
  }
  function kanitSpinal(S, t) {
    const D = S.dar, gx = D ? 20 : 26, gy = 48, gw = D ? 320 : 300, gh = D ? 196 : 220;
    const cw = gw / 100, ch = gh / 101, fr = t >= 8 ? 1 : ara(t, 0.2, 5);
    const hx = gx + 63.5 * cw, hy = gy + 41.5 * ch;
    const vx = D ? 180 : 490, vy = D ? 352 : 152, vk = D ? 0.78 : 1.05;
    let s = `<defs><pattern id="kl29-hst" patternUnits="userSpaceOnUse" x="${gx}" y="${gy}" width="${cw.toFixed(4)}" height="${ch.toFixed(4)}"><circle cx="${(cw / 2).toFixed(3)}" cy="${(ch / 2).toFixed(3)}" r="${(Math.min(cw, ch) * 0.36).toFixed(3)}" style="fill:${S.renk('basic')}"/></pattern></defs>`;
    s += S.kutu(gx - 6, gy - 6, gw + 12, gh + 12, { dolgu: 'paper', renk: 'line', r: 6, w: 1 });
    s += `<rect x="${gx}" y="${gy}" width="${gw}" height="${R(100 * ch * fr)}" fill="url(#kl29-hst)"/>`;
    if (fr >= 1) s += `<rect x="${gx}" y="${R(gy + 100 * ch)}" width="${R(98 * cw)}" height="${R(ch)}" fill="url(#kl29-hst)"/>`;
    else s += S.cizgi([ [gx - 4, gy + 100 * ch * fr], [gx + gw + 4, gy + 100 * ch * fr] ], { renk: 'accent', w: 1.5 });
    s += S.t(gx, gy - 14, '10.098 pacientes · anestesia espinal', { c: 'b' });
    s += omurga(S, vx, vy, vk);
    const ty = vy + 2 * vk, tx = vx - 19 * vk;
    if (D) s += S.t(14, 330, 'Meningioma', { c: 'b', renk: 'crit' }) + S.ok([ [112, 334], [tx - 6, ty - 2] ], { renk: 'crit', w: 1.4 });
    else s += S.t(344, 166, 'Meningioma', { c: 'b', renk: 'crit' }) + S.ok([ [434, 162], [tx - 6, ty + 1] ], { renk: 'crit', w: 1.4 })
      + S.t(vx, 288, 'Meningioma espinal no diagnosticado previamente', { a: 'middle', c: 'k m' });
    if (fr * 100 > 42) {
      const rr = 6 + (RM ? 0 : 1.6 * Math.sin(t * 5));
      s += S.daire(hx, hy, 2.6, { dolgu: 'crit', renk: 'crit', w: 1 }) + halka(S, hx, hy, rr, 'crit', 2);
      if (!D) s += S.cizgi([ [hx + 8, hy], [392, hy], [392, 52] ], { renk: 'crit', w: 1.4 });
      s += rz(S, vx, D ? 260 : 40, '1 paciente · secuela grave permanente', { dolgu: 'crit-soft', renk: 'crit' });
    }
    return s;
  }
  function kanitHalotan(S, t) {
    const D = S.dar, cx = D ? 180 : 210, by = D ? 96 : 104, L = D ? 112 : 130;
    const a = RM ? 0 : 0.16 * Math.exp(-t * 0.6) * Math.sin(t * 2.4);
    const uc = [ [cx - Math.cos(a) * L, by - Math.sin(a) * L], [cx + Math.cos(a) * L, by + Math.sin(a) * L] ];
    let s = rz(S, cx, D ? 22 : 30, '1954 · uso clínico', { dolgu: 'clin-soft', renk: 'clin' });
    s += yol(S, `M${cx} ${by}L${cx - 20} ${by + 104}L${cx + 20} ${by + 104}Z`, { dolgu: 'chip', renk: 'muted', w: 1.4 })
      + S.kutu(cx - 46, by + 104, 92, 10, { dolgu: 'line', renk: 'muted', r: 3, w: 1 })
      + S.cizgi(uc, { renk: 'muted', w: 6 }) + S.daire(cx, by, 6, { dolgu: 'paper', renk: 'muted' });
    const adlar = [ 'Halotano', D ? 'Otros agentes' : ['Otros agentes', 'de la época'] ];
    uc.forEach(([x, y], i) => {
      const r = i ? 'basic' : 'clin';
      s += S.cizgi([ [x - 34, y + 62], [x, y], [x + 34, y + 62] ], { renk: 'muted', w: 1.2 })
        + yol(S, `M${R(x - 12)} ${R(y + 66)}L${R(x - 12)} ${R(y + 40)}C${R(x - 12)} ${R(y + 34)} ${R(x - 5)} ${R(y + 34)} ${R(x - 5)} ${R(y + 30)}L${R(x - 5)} ${R(y + 24)}L${R(x + 5)} ${R(y + 24)}L${R(x + 5)} ${R(y + 30)}C${R(x + 5)} ${R(y + 34)} ${R(x + 12)} ${R(y + 34)} ${R(x + 12)} ${R(y + 40)}L${R(x + 12)} ${R(y + 66)}Z`, { dolgu: r + '-soft', renk: r, w: 1.4 })
        + yol(S, `M${R(x - 44)} ${R(y + 62)}Q${R(x)} ${R(y + 92)} ${R(x + 44)} ${R(y + 62)}Z`, { dolgu: 'paper', renk: 'muted', w: 1.4 })
        + S.t(x, y + 112, adlar[i], { a: 'middle', c: 'b' });
    });
    s += S.t(cx, D ? 238 : 266, 'Seguridad global: relativamente buena', { a: 'middle', c: 'b', renk: 'ok' });
    const lx = D ? 180 : 500, ly = D ? 318 : 138, lk = D ? 0.85 : 1.15;
    s += g(yol(S, 'M-92 -8C-96 -46 -40 -62 20 -54C60 -50 96 -40 92 -22C88 -6 52 14 10 30C-30 46 -70 46 -86 28C-94 18 -92 6 -92 -8Z', { dolgu: 'clin-soft', renk: 'clin', w: 1.6 })
      + yol(S, 'M18 -54C10 -30 6 -10 10 30', { renk: 'clin', w: 1, op: 0.6 })
      + yol(S, 'M22 18C22 30 40 34 42 22C44 14 30 10 22 18Z', { dolgu: 'ok-soft', renk: 'ok', w: 1.2 }), `translate(${lx} ${ly}) scale(${lk})`);
    s += buyuk(S, lx - 14, ly + 18, '?', 'crit', D ? 50 : 58);
    s += S.t(lx, D ? 388 : 228, '¿Hepatitis específica del halotano?', { a: 'middle', c: 'b' }) + S.t(lx, D ? 410 : 250, 'El estudio no resolvió esta cuestión', { a: 'middle', c: 'k m' });
    return s;
  }
  function kanitIzlem(S, t) {
    const D = S.dar, x0 = D ? 24 : 50, x1 = D ? 340 : 600, W = D ? 100 : 150, by = D ? 178 : 150, H = 84;
    const faz = (u) => {
      u = ((u % 1) + 1) % 1;
      if (u < 0.45) return 0;
      if (u < 0.53) { const k = (u - 0.45) / 0.08; return 0.9 * k * k * (3 - 2 * k); }
      if (u < 0.9) return 0.9 + 0.1 * (u - 0.53) / 0.37;
      if (u < 0.96) { const k = (u - 0.9) / 0.06; return 1 - k * k * (3 - 2 * k); }
      return 0;
    };
    const xs = x0 + (t >= 8 ? 1 : Math.min(1, t / 6)) * (x1 - x0);
    const pts = [];
    for (let x = x0; x <= xs; x += 2) pts.push([x, by - H * faz((x - x0) / W)]);
    let s = S.cizgi([ [x0, by - H - 16], [x0, by], [x1, by] ], { renk: 'line', w: 1.2 })
      + S.t(x0 + 6, by - H - 4, 'CO₂', { c: 'k m' })
      + S.t(x0, D ? 40 : 36, D ? ['Hay CO₂ espirado:', 'la ventilación continúa'] : 'Hay CO₂ en el gas espirado: la ventilación continúa', { c: 'b', renk: 'ok' });
    if (pts.length > 1) s += S.cizgi(pts, { renk: 'ok', w: 2.6 });
    const fy = D ? 334 : 256;
    s += S.cizgi([ [x0, fy - 50], [x0, fy], [x1, fy] ], { renk: 'line', w: 1.2 })
      + S.t(x0, D ? 274 : 228, D ? ['No se detecta CO₂:', 'el incidente se reconoce de inmediato'] : 'No se detecta CO₂: el incidente de ventilación se reconoce de inmediato', { c: 'b', renk: 'crit' })
      + S.cizgi([ [x0, fy], [xs, fy] ], { renk: 'crit', w: 2.6 });
    const yan = RM ? 1 : 0.55 + 0.45 * Math.abs(Math.sin(t * 3));
    s += g(rz(S, D ? 305 : 562, D ? 306 : 224, 'Alarma', { dolgu: 'crit-soft', renk: 'crit' }), '', yan);
    s += rz(S, D ? 180 : 520, D ? 412 : 30, 'Lesión cerebral / muerte ↓', { dolgu: 'ok-soft', renk: 'ok' });
    return s;
  }
  VIZ.kl29_kanit = (el) => SEKIL.sahne(el, {
    vb: [640, 300], vbDar: [360, 440], hareket: true, sure: 8, baslik: 'De la preocupación por la seguridad al resultado del estudio',
    secenek: sec('kanit', 'Estudio'),
    ciz: (S, t, p) => [kanitSpinal, kanitHalotan, kanitIzlem][+p.dal](S, t),
    metin: yazi('kanit'),
  });

  /* ---------- 2) Shewhart kontrol grafiği: çalışana mı, sürece mi odak? ---------- */
  // Şematik z değerleri (kitapta sayı yok): ilk 24 nokta değişiklikten önce, sonraki 24 nokta sonra.
  const Z = [0.3, -0.8, 1.1, -0.2, 2.1, 0.5, -1.3, 0.9, -0.4, 1.6, -2.2, 0.1, 0.7, -0.9, 1.3, -0.6, 0.2, 1.9, -1.5, 0.4, -0.1, 2.3, -0.7, 0.8,
    -0.3, 1.0, -1.2, 0.6, 2.0, -0.5, 0.9, -1.8, 0.2, 1.4, -0.9, 0.3, -2.1, 0.7, -0.2, 1.2, -1.0, 0.5, 1.9, -0.6, 0.1, -1.4, 2.2, 0.4];
  const SINIR = 1.8;
  const zDeger = (i, mod) => (i < 24 ? Z[i] : mod === '1' ? Z[i] * 0.45 : Z[i] * (i < 32 ? 0.75 : 1));
  const gauss = (S, x0, yc, k, sd, renk, kesik) => {
    const pts = [];
    for (let v = -3; v <= 3.001; v += 0.1) pts.push([x0 + Math.min(80, 34 / sd) * Math.exp(-(v * v) / (2 * sd * sd)), yc - v * k]);
    return S.cizgi([ [x0, yc + 3 * k], ...pts, [x0, yc - 3 * k] ], { renk, dolgu: kesik ? 'none' : renk + '-soft', w: 1.6, kesik });
  };
  VIZ.kl29_sistem = (el) => SEKIL.sahne(el, {
    vb: [640, 300], vbDar: [360, 330], hareket: true, sure: 10, baslik: '¿En qué nivel se examina el error?',
    secenek: sec('sistem', 'Enfoque'),
    ciz(S, t, p) {
      const D = S.dar, x0 = D ? 42 : 64, x1 = D ? 344 : 470, yc = D ? 140 : 150, k = D ? 28 : 33;
      const dx = (x1 - x0) / 47, Y = (v) => yc - v * k, mod = p.dal;
      const n = t >= 10 ? 48 : Math.min(48, Math.floor(t * 5.5) + 1);
      const xd = x0 + 23.5 * dx, renk = mod === '1' ? 'ok' : 'warn';
      let s = '';
      if (n > 24) s += `<rect x="${R(xd)}" y="${R(Y(3))}" width="${R(x1 - xd + 6)}" height="${R(6 * k)}" style="fill:${S.renk(mod === '1' ? 'ok-soft' : 'warn-soft')};opacity:.55"/>`;
      s += S.cizgi([ [x0 - 6, Y(3.1)], [x0 - 6, Y(-3.1)], [x1 + 6, Y(-3.1)] ], { renk: 'line', w: 1.2 })
        + S.cizgi([ [x0, Y(0)], [x1, Y(0)] ], { renk: 'muted', w: 1.2 })
        + S.cizgi([ [x0, Y(SINIR)], [x1, Y(SINIR)] ], { renk: 'crit', w: 1.4, kesik: true })
        + S.cizgi([ [x0, Y(-SINIR)], [x1, Y(-SINIR)] ], { renk: 'crit', w: 1.4, kesik: true })
        + (D ? S.t(x0, 272, 'Línea discontinua: límites de control', { c: 'k', renk: 'crit' }) : S.t(x1 + 8, Y(SINIR) + 5, 'Límite superior', { c: 'k', renk: 'crit' }) + S.t(x1 + 8, Y(-SINIR) + 5, 'Límite inferior', { c: 'k', renk: 'crit' }))
        + S.t(D ? 14 : 22, yc, 'Resultado del proceso', { a: 'middle', c: 'k m', r: -90 })
        + S.t(x1 + 6, Y(-3.1) + 20, 'Tiempo →', { a: 'end', c: 'k m' });
      if (n > 24) s += S.cizgi([ [xd, Y(3.3)], [xd, Y(-3.1)] ], { renk, w: 2, kesik: true })
        + S.t(xd + 6, Y(3.3) + 4, mod === '1' ? 'El proceso cambió' : 'Formación · supervisión', { c: 'b', renk });
      const pts = [];
      let once = 0, sonra = 0;
      for (let i = 0; i < n; i++) {
        const v = zDeger(i, mod); pts.push([x0 + i * dx, Y(v)]);
        if (Math.abs(v) > SINIR) { if (i < 24) once++; else sonra++; }
      }
      if (pts.length > 1) s += S.cizgi(pts, { renk: 'muted', w: 1.1 });
      pts.forEach(([x, y], i) => {
        const dis = Math.abs(zDeger(i, mod)) > SINIR;
        s += S.daire(x, y, dis ? 4.5 : 3.6, { dolgu: dis ? 'crit' : i < 24 ? 'basic' : renk, renk: 'paper', w: 1 }) + (dis ? halka(S, x, y, 8.5, 'crit', 1.6) : '');
      });
      s += S.t(x0, D ? 300 : 290, `Fuera de límites (error): antes ${once}${n > 24 ? ` · después ${sonra}` : ''}`, { c: 'b' });
      if (!D) {
        const hx = 548;
        s += S.t(hx, 36, 'Distribución', { c: 'b' }) + gauss(S, hx, yc, k, 1, 'muted', true);
        if (n > 24) s += gauss(S, hx, yc, k, mod === '1' ? 0.45 : 1, renk, false);
        s += S.t(hx, 286, 'esquemática', { c: 'k m' });
      } else s += S.t(344, 322, 'esquemática', { a: 'end', c: 'k m' });
      return s;
    },
    metin: yazi('sistem'),
  });

  /* ---------- 3) Evrensel protokol ve duraklama ---------- */
  const EVRENSEL = ['Paciente', 'Procedimiento', 'Zona/lado', 'Médico', 'Consentimiento', 'Material', 'Imágenes', '¿Profilaxis?'];
  const PROT = [
    { sure: 10, yol: [ [0, 40], [2, 300], [7, 300], [9, 560], [10, 560] ],
      duraklar: [ { x: 300, t0: 2, ad: ['Pausa previa al procedimiento: el equipo verifica en conjunto', 'Pausa previa al procedimiento'], ogeler: EVRENSEL } ],
      olaylar: [ { x: 584, tip: 'igne', ad: 'Procedimiento' } ] },
    { sure: 12.5, yol: [ [0, 40], [1, 150], [4, 150], [5, 250], [5.6, 250], [6.6, 340], [7.6, 340], [8.2, 430], [11, 430], [12, 560], [12.5, 560] ],
      duraklar: [ { x: 150, t0: 1, ad: ['Pausa 1 · antes del primer bloqueo', 'Pausa 1'], ogeler: ['Paciente', 'Bloqueo', 'Lado', 'Médico', 'Consentimiento', 'Material'] },
        { x: 430, t0: 8.2, ad: ['Pausa 2 · en la nueva posición, con registro aparte', 'Pausa 2 · nueva posición'], ogeler: ['Paciente', 'Bloqueo', 'Lado', 'Médico', 'Consentimiento', 'Material'] } ],
      olaylar: [ { x: 250, tip: 'igne', ad: 'Bloqueo 1' }, { x: 340, tip: 'poz', ad: 'Posición', t: [5.6, 6.6] }, { x: 560, tip: 'igne', ad: 'Bloqueo 2' } ] },
    { sure: 10, yol: [ [0, 40], [2, 250], [6, 250], [8, 430], [10, 430] ],
      duraklar: [ { x: 250, t0: 2, ad: ['Lista de verificación del paquete de medidas antes de insertar cada catéter', 'Paquete de medidas'], ogeler: ['Higiene de manos', 'Gorro + mascarilla', 'Bata estéril', 'Guantes estériles', 'Clorhexidina', 'Paño estéril amplio'] } ],
      olaylar: [ { x: 520, tip: 'kateter', ad: 'Catéter' } ] },
  ];
  const konum = (yolu, t) => {
    for (let i = 1; i < yolu.length; i++) if (t <= yolu[i][0]) return S0lerp(yolu[i - 1], yolu[i], t);
    return yolu[yolu.length - 1][1];
  };
  const S0lerp = (a, b, t) => a[1] + (b[1] - a[1]) * ((t - a[0]) / ((b[0] - a[0]) || 1));
  function kateter(S, x, y, k) {
    return g(
      yol(S, 'M-70 -30C-30 -36 30 -36 70 -30', { renk: 'warn', w: 2 })
      + yol(S, 'M-70 -30C-30 -36 30 -36 70 -30L70 30L-70 30Z', { dolgu: 'warn-soft', renk: 'none', w: 0, op: 0.7 })
      + yol(S, 'M-70 4C-20 0 20 0 70 4L70 22C20 18 -20 18 -70 22Z', { dolgu: 'basic-soft', renk: 'basic', w: 1.6 })
      + yol(S, 'M-52 -62L-24 -33L-6 6L60 12', { renk: 'clin', w: 3.4 })
      + yol(S, 'M-62 -72L-48 -58', { renk: 'clin', w: 7 }),
      `translate(${x} ${y}) scale(${k})`);
  }
  VIZ.kl29_protokol = (el) => SEKIL.sahne(el, {
    vb: [640, 280], vbDar: [360, 400], hareket: true, sure: 12.5, baslik: 'Control de seguridad según el procedimiento',
    secenek: sec('protokol', 'Procedimiento'),
    ciz(S, t0, p) {
      const P = PROT[+p.dal], D = S.dar, t = Math.min(t0, P.sure);
      const X = (x) => (D ? 20 + (x - 40) * (320 / 560) : x), ty = D ? 334 : 236;
      const mx = X(konum(P.yol, t));
      // Etkin duraklama ve onaylananlar
      let di = 0; P.duraklar.forEach((d, i) => { if (t >= d.t0) di = i; });
      const d = P.duraklar[di], nOn = t >= d.t0 ? Math.floor((t - d.t0) / 0.45) + 1 : 0;
      let s = S.t(D ? 16 : 40, D ? 18 : 30, d.ad[D ? 1 : 0], { c: 'b' });
      const n = d.ogeler.length, sut = D ? 2 : Math.ceil(n / 2), ara2 = D ? 172 : 560 / sut;
      d.ogeler.forEach((ad, i) => {
        const c = i % sut, r = Math.floor(i / sut);
        s += tik(S, (D ? 22 : 54) + c * ara2, (D ? 48 : 64) + r * (D ? 38 : 44), i < nOn, ad);
      });
      // Akış çizgisi
      s += S.ok([ [X(30), ty], [X(612), ty] ], { renk: 'line', w: 3 });
      P.duraklar.forEach((dd) => {
        const x = X(dd.x), on = Math.abs(mx - x) < 2;
        s += S.cizgi([ [x, ty - (D ? 22 : 18)], [x, ty] ], { renk: 'muted', w: 2 }) + dur(S, x, ty - (D ? 40 : 34), D ? 18 : 16, on);
      });
      P.olaylar.forEach((o, i) => {
        const x = X(o.x), gecti = mx >= x - 1;
        if (o.tip === 'igne') s += g(enjektor(S, x, ty - 8, 90, D ? 0.62 : 0.72, 'clin'), '', gecti ? 1 : 0.4);
        if (o.tip === 'poz') {
          const a = RM ? 0 : ara(t, o.t[0], o.t[1]) * 180;
          s += g(yol(S, 'M-16 0A16 16 0 1 1 0 16', { renk: 'accent', w: 2.4 }) + yol(S, 'M-6 12L0 16L-5 22', { renk: 'accent', w: 2.4 }), `translate(${R(x)} ${ty - 30}) rotate(${R(a)})`);
        }
        if (o.tip === 'kateter') s += g(kateter(S, D ? 300 : X(o.x), D ? 240 : 184, D ? 0.62 : 0.78), '', gecti ? 1 : 0.4)
          + (t >= P.sure - 1.6 ? rz(S, D ? 180 : 520, D ? 194 : 26, 'Infección del torrente sanguíneo ↓', { dolgu: 'ok-soft', renk: 'ok' }) : '');
        if (o.tip !== 'kateter') s += S.t(x, ty + (D ? 28 + (i % 2) * 22 : 26), o.ad, { a: 'middle', c: 'k' + (gecti ? ' b' : ' m') });
      });
      s += S.daire(mx, ty, 9, { dolgu: 'accent', renk: 'paper', w: 2 });
      return s;
    },
    metin: yazi('protokol'),
  });

  /* ---------- 4) Ekip iletişimi: numaralı sahne + lejant ---------- */
  function sahneCPB(S, t) {
    let s = '';
    // ameliyat sahası
    s += `<ellipse cx="150" cy="168" rx="98" ry="92" style="fill:none;stroke:${S.renk('muted')};stroke-width:1.4;stroke-dasharray:5 5"/>`;
    // kalp + aort
    s += yol(S, 'M150 138C150 100 160 84 196 84C222 84 226 104 222 128', { renk: 'crit', w: 16 }) + yol(S, 'M150 138C150 100 160 84 196 84C222 84 226 104 222 128', { renk: 'crit-soft', w: 11 })
      + yol(S, 'M108 150C90 186 118 236 160 252C196 232 206 190 194 152C184 124 124 122 108 150Z', { dolgu: 'crit-soft', renk: 'crit', w: 2 })
      + yol(S, 'M152 160C150 190 156 220 162 246', { renk: 'crit', w: 1.2, op: 0.6 });
    // venöz hat → rezervuar
    s += yol(S, 'M112 196C80 250 210 290 292 262', { renk: 'basic', w: 5 });
    s += S.kutu(292, 196, 50, 82, { dolgu: 'paper', renk: 'muted', r: 10 }) + S.kutu(296, 232, 42, 42, { dolgu: 'crit-soft', renk: 'none', r: 7, w: 0 });
    // pompa (durmuş) ve oksijenatör
    s += yol(S, 'M317 278L317 300L380 300', { renk: 'crit', w: 5 }) + yol(S, 'M444 262L470 262L470 240', { renk: 'crit', w: 5 });
    s += S.daire(412, 262, 34, { dolgu: 'paper', renk: 'muted', w: 2 }) + yol(S, 'M394 252L430 272', { renk: 'muted', w: 5 })
      + S.daire(394, 252, 7, { dolgu: 'chip', renk: 'muted' }) + S.daire(430, 272, 7, { dolgu: 'chip', renk: 'muted' });
    s += S.kutu(466, 150, 58, 90, { dolgu: 'accent-soft', renk: 'accent', r: 12 }) + [0, 1, 2, 3, 4].map((i) => yol(S, `M${472 + i * 10} 158L${482 + i * 10} 232`, { renk: 'accent', w: 1, op: 0.5 })).join('');
    // arter hattı
    const art = 'M495 150C495 50 300 40 222 128';
    s += yol(S, art, { renk: 'crit', w: 5, op: t > 3.5 ? 0.35 : 1, kesik: t > 3.5 });
    // pompa aspiratörü
    const asp = 'M176 222C218 212 262 170 306 198';
    s += yol(S, asp, { renk: 'muted', w: 4, op: t > 2.5 ? 0.35 : 1, kesik: t > 2.5 }) + yol(S, 'M168 226L180 220', { renk: 'muted', w: 8 });
    // protamin
    s += enjektor(S, 108, 70, 0, 0.8, 'clin') + yol(S, 'M108 70C126 80 118 120 112 160', { renk: 'clin', w: 2.2 }) + S.akis([ [108, 70], [120, 92], [116, 130], [112, 160] ], t, { renk: 'clin', n: 3, r: 3.5 });
    if (t < 4.5 && !RM) for (let k = 0; k < 2; k++) {
      const u = ((t * 0.7 + k * 0.5) % 1);
      s += halka(S, 70, 70, 24 + u * 190, 'clin', 2.4, (1 - u) * 0.6);
    }
    if (t > 2.5) s += carpi(S, 246, 190, 10);
    if (t > 3.5) s += carpi(S, 380, 58, 10);
    return s;
  }
  function sahneKayit(S, t) {
    let s = yol(S, 'M60 100L124 100L140 116L140 214L60 214Z', { dolgu: 'paper', renk: 'muted', w: 2 }) + yol(S, 'M124 100L124 116L140 116', { renk: 'muted', w: 1.6 })
      + [0, 1, 2, 3, 4].map((i) => yol(S, `M72 ${136 + i * 16}L${i === 4 ? 104 : 128} ${136 + i * 16}`, { renk: 'muted', w: 2, op: 0.6 })).join('');
    const ya = [ [140, 140], [220, 110], [296, 96] ], yb = [ [140, 186], [220, 222], [288, 236] ];
    s += S.cizgi(ya, { renk: 'line', w: 3 }) + S.cizgi(yb, { renk: 'line', w: 3 })
      + S.akis(ya, t, { renk: 'clin', n: 3, hiz: 0.35 }) + S.akis(yb, t, { renk: 'clin', n: 3, hiz: 0.35 });
    // alet tepsisi
    s += S.kutu(300, 62, 170, 70, { dolgu: 'chip', renk: 'muted', r: 8 }) + S.kutu(308, 70, 154, 54, { dolgu: 'paper', renk: 'line', r: 6, w: 1 })
      + yol(S, 'M318 84L360 84', { renk: 'muted', w: 5 }) + yol(S, 'M360 80L384 82C380 88 368 88 360 88Z', { dolgu: 'line', renk: 'muted', w: 1.2 })
      + yol(S, 'M396 92L440 100M396 108L440 100', { renk: 'muted', w: 2.4 })
      + yol(S, 'M318 112L362 104M318 104L362 112', { renk: 'muted', w: 2 }) + S.daire(312, 101, 5, { renk: 'muted', w: 2 }) + S.daire(312, 115, 5, { renk: 'muted', w: 2 });
    // blok: iğne + sinir kesiti
    s += S.daire(420, 236, 26, { dolgu: 'warn-soft', renk: 'warn', w: 2 })
      + [ [-10, -8], [8, -10], [12, 8], [-6, 10], [0, 0] ].map(([a, b]) => S.daire(420 + a, 236 + b, 6, { dolgu: 'paper', renk: 'warn', w: 1.2 })).join('')
      + enjektor(S, 388, 230, 12, 0.9, 'clin');
    return s;
  }
  function sahneHiyerarsi(S, t) {
    let s = '';
    const dik = [ [60, 270], [130, 210], [200, 150], [270, 90] ];
    s += S.cizgi([ [30, 290], [30, 270], [95, 270], [95, 210], [165, 210], [165, 150], [235, 150], [235, 90], [300, 90] ], { renk: 'line', w: 3 });
    const u = RM ? 0.5 : (t % 4) / 4, ilk = dik[0], ust = dik[1];
    dik.forEach(([x, y], i) => { s += S.daire(x, y - 16, 14, { dolgu: i === 0 ? 'warn-soft' : 'basic-soft', renk: i === 0 ? 'warn' : 'basic' }); });
    s += yol(S, `M${ilk[0] - 10} ${ilk[1] - 64}L${ilk[0] + 30} ${ilk[1] - 64}L${ilk[0] + 30} ${ilk[1] - 40}L${ilk[0] + 4} ${ilk[1] - 40}L${ilk[0] - 4} ${ilk[1] - 32}L${ilk[0] - 4} ${ilk[1] - 40}L${ilk[0] - 10} ${ilk[1] - 40}Z`, { dolgu: 'warn-soft', renk: 'warn', w: 1.4 })
      + buyuk(S, ilk[0] + 10, ilk[1] - 45, '!', 'warn', 20);
    const yy = Math.min(u * 1.6, 0.7), py = [ilk[0] + (ust[0] - ilk[0]) * yy, ilk[1] - 16 + (ust[1] - ilk[1]) * yy];
    s += S.daire(py[0], py[1] - 18, 5, { dolgu: 'warn', renk: 'warn', soluk: yy > 0.5 });
    s += carpi(S, 112, 214, 8);
    // düz ekip
    const duz = [ [380, 210], [450, 210], [520, 210], [590, 210] ];
    s += S.cizgi([ [350, 226], [620, 226] ], { renk: 'line', w: 3 });
    const dalga = RM ? 1 : Math.min(1, (t % 6) / 2.4);
    duz.forEach(([x, y], i) => {
      const ulasti = dalga * 230 >= Math.abs(x - 380);
      s += S.daire(x, y - 16, 14, { dolgu: i === 0 ? 'warn-soft' : ulasti ? 'ok-soft' : 'basic-soft', renk: i === 0 ? 'warn' : ulasti ? 'ok' : 'basic' });
    });
    if (!RM && dalga < 1) s += halka(S, 380, 194, 16 + dalga * 220, 'warn', 2.2, 1 - dalga);
    if (dalga >= 1) s += dur(S, 590, 120, 24, true);
    return s;
  }
  const ILETISIM = [
    { ciz: sahneCPB, sure: 8, isaret: [ [60, 30, 0], [246, 160, 2.5], [380, 28, 3.5] ],
      lejant: [ ['El anestesista anuncia', 'el inicio de la protamina'], ['Cirujano: no usa', 'el aspirador de la bomba'], ['Perfusionista: no reinicia', 'la perfusión sin heparina adicional'] ] },
    { ciz: sahneKayit, sure: 8, isaret: [ [100, 86, 0], [385, 48, 1.2], [420, 196, 2.4] ],
      lejant: [ ['Cirujano: programación', 'quirúrgica correcta y completa'], ['Enfermera: prepara', 'el instrumental adecuado'], ['Se elige la anestesia', 'regional adecuada'] ] },
    { ciz: sahneHiyerarsi, sure: 8, isaret: [ [130, 300, 0], [485, 260, 0.6], [590, 82, 2.4] ],
      lejant: [ ['Jerarquía rígida: la inquietud', 'no llega al superior'], ['Jerarquía plana:', 'todos la oyen'], ['Cada miembro puede', 'detener el procedimiento'] ] },
  ];
  VIZ.kl29_iletisim = (el) => SEKIL.sahne(el, {
    vb: [640, 250], vbDar: [360, 400], hareket: true, sure: 8, baslik: '¿Qué información previene qué error?',
    secenek: sec('iletisim', 'Situación'),
    ciz(S, t, p) {
      const C = ILETISIM[+p.dal], D = S.dar, k = D ? 0.54 : 0.6, ox = D ? 8 : 4, oy = D ? 6 : 26;
      const T = (x, y) => [ox + x * k, oy + y * k];
      let s = g(C.ciz(S, t), `translate(${ox} ${oy}) scale(${k})`);
      C.isaret.forEach(([x, y, t1], i) => {
        const [a, b] = T(x, y), on = t >= t1;
        s += S.daire(a, b, D ? 12 : 11, { dolgu: on ? 'accent' : 'paper', renk: 'accent' }) + S.t(a, b + 5, String(i + 1), { a: 'middle', c: 'b k', renk: on ? 'paper' : 'accent' });
        const lx = D ? 16 : 408, ly = D ? 230 + i * 56 : 48 + i * 62;
        s += S.daire(lx + 11, ly, D ? 12 : 11, { dolgu: on ? 'accent' : 'paper', renk: 'accent' }) + S.t(lx + 11, ly + 5, String(i + 1), { a: 'middle', c: 'b k', renk: on ? 'paper' : 'accent' })
          + S.t(lx + 30, ly + 5, C.lejant[i], { c: on ? 'b' : 'm', lh: D ? 20 : 18 });
      });
      return s;
    },
    metin: yazi('iletisim'),
  });

  /* ---------- 5) Ölçüm: dolaylı gösterge ve sonuç ölçütü ---------- */
  function ikonAntibiyotik(S, t) {
    const a = RM ? 60 : (t * 45) % 360;
    return enjektor(S, 8, 34, -35, 0.62, 'clin')
      + S.daire(26, -26, 22, { dolgu: 'paper', renk: 'ink', w: 2 })
      + yol(S, 'M26 -26L26 -40', { renk: 'ink', w: 2.4 }) + g(yol(S, 'M0 0L0 -16', { renk: 'clin', w: 2 }), `translate(26 -26) rotate(${R(a)})`);
  }
  function ikonSicaklik(S, t) {
    const lv = RM ? 0.6 : 0.5 + 0.15 * Math.sin(t * 1.4);
    const ust = 24 - lv * 58;
    return yol(S, 'M-7 -44C-7 -52 7 -52 7 -44L7 22C14 26 17 32 17 38C17 48 9 56 0 56C-9 56 -17 48 -17 38C-17 32 -14 26 -7 22Z', { dolgu: 'paper', renk: 'ink', w: 2 })
      + S.daire(0, 38, 11, { dolgu: 'crit', renk: 'crit', w: 1 }) + `<rect x="-3" y="${R(ust)}" width="6" height="${R(40 - ust)}" style="fill:${S.renk('crit')}"/>`
      + [0, 1, 2, 3, 4].map((i) => yol(S, `M9 ${-36 + i * 12}L15 ${-36 + i * 12}`, { renk: 'muted', w: 1.4 })).join('');
  }
  function ikonYara(S, t) {
    const h = RM ? 0.5 : 0.3 + 0.3 * Math.abs(Math.sin(t * 1.2));
    // Deri bloğu: üst yüz (insizyon + dikişler), ön yüzde epidermis, dermis, deri altı yağ.
    return yol(S, 'M-54 -10L-30 -34L54 -34L30 -10Z', { dolgu: 'warn-soft', renk: 'warn', w: 1.4 })
      + `<ellipse cx="0" cy="-22" rx="30" ry="9" style="fill:${S.renk('crit-soft')};opacity:${R(h)}"/>`
      + yol(S, 'M-30 -18L-3 -26L6 -22L30 -30', { renk: 'crit', w: 2.4 })
      + [-20, -6, 8, 22].map((x) => yol(S, `M${x - 4} ${-30 + (x + 30) * -0.1}L${x + 4} ${-16 + (x + 30) * -0.1}`, { renk: 'ink', w: 1.6 })).join('')
      + yol(S, 'M-54 -10L30 -10L30 -2L-54 -2Z', { dolgu: 'warn', renk: 'warn', w: 1, op: 0.75 })
      + yol(S, 'M-54 -2L30 -2L30 20L-54 20Z', { dolgu: 'crit-soft', renk: 'warn', w: 1 })
      + yol(S, 'M-54 20L30 20L30 46L-54 46Z', { dolgu: 'warn-soft', renk: 'warn', w: 1 })
      + [ [-40, 30], [-22, 38], [-4, 29], [14, 37], [-30, 41], [4, 41] ].map(([x, y]) => S.daire(x, y, 5, { dolgu: 'paper', renk: 'warn', w: 1 })).join('')
      + yol(S, 'M30 -10L54 -34L54 22L30 46Z', { dolgu: 'line', renk: 'warn', w: 1, op: 0.8 })
      + yol(S, 'M-3 -10L2 2L6 -10', { dolgu: 'paper', renk: 'crit', w: 1.6 });
  }
  VIZ.kl29_olcum = (el) => SEKIL.sahne(el, {
    vb: [640, 300], vbDar: [360, 540], hareket: true, sure: 9, baslik: 'Naturaleza de la medida',
    secenek: sec('olcum', 'Indicador'),
    ciz(S, t, p) {
      const D = S.dar, sel = +p.dal;
      const yer = D ? [ [180, 392], [70, 80], [70, 210] ] : [ [520, 140], [120, 140], [310, 140] ];
      const ikon = [ikonYara, ikonAntibiyotik, ikonSicaklik];
      const ad = [ ['Infección del sitio quirúrgico', 'Muerte perioperatoria'], ['Antibiótico elegido', 'y momento de administración'], ['Temperatura en la URPA', '(cirugía colorrectal)'] ];
      let s = '';
      // dolaylı → sonuç bağlantıları (uzlaşı yok)
      const [wx, wy] = yer[0];
      if (D) s += yol(S, 'M312 80L330 80L330 210L312 210', { renk: 'muted', w: 2, kesik: true }) + S.ok([ [330, 145], [330, 330], [238, 372] ], { renk: 'muted', w: 2, kesik: true });
      else s += yol(S, `M${yer[1][0]} ${yer[1][1] - 72}C${yer[1][0]} 20 ${wx} 20 ${wx} ${wy - 62}`, { renk: 'muted', w: 2, kesik: true }) + yol(S, `M${yer[2][0] + 46} ${yer[2][1] - 10}L${wx - 74} ${wy - 10}`, { renk: 'muted', w: 2, kesik: true });
      if (!D) s += S.ok([ [wx - 6, wy - 80], [wx, wy - 62] ], { renk: 'muted', w: 2 });
      s += rz(S, D ? 286 : 315, D ? 250 : 30, D ? '¿? sin consenso' : '¿? Sin consenso para la anestesia', { dolgu: 'paper', renk: 'muted' });
      yer.forEach(([x, y], i) => {
        const on = i === sel;
        s += S.daire(x, y, D ? 54 : 62, { dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', w: on ? 2.2 : 1.2 });
        s += g(ikon[i](S, t), `translate(${x} ${y}) scale(${D ? 0.8 : 0.95})`, on ? 1 : 0.55);
        if (D) s += S.t(i ? 134 : 180, i ? y - 6 : y + 80, ad[i], { a: i ? 'start' : 'middle', c: on ? 'b' : 'm' });
        else s += S.t(x, y + 90, ad[i], { a: 'middle', c: on ? 'b' : 'm' });
      });
      const tur = [ [D ? 180 : 520, D ? 530 : 284, 'Medida de resultado · cirugía', 'ok'], [D ? 160 : 215, D ? 296 : 284, D ? 'Indirecto · anestesia' : 'Indicadores indirectos · anestesia', 'warn'] ];
      tur.forEach(([x, y, a, r]) => { s += rz(S, x, y - 6, a, { dolgu: r + '-soft', renk: r }); });
      if (!D) s += S.cizgi([ [60, 262], [60, 270], [370, 270], [370, 262] ], { renk: 'warn', w: 1.4 });
      return s;
    },
    metin: yazi('olcum'),
  });

  /* ---------- 6) PQRS: yıla göre ödeme düzeltmesi ---------- */
  VIZ.kl29_bildirim = (el) => SEKIL.sahne(el, {
    vb: [640, 300], vbDar: [360, 330], baslik: 'Cronología del PQRS descrita en el libro',
    param: [ { id: 'yil', ad: 'Año', min: 2006, max: 2016, adim: 1, deger: 2006, ondalik: 0 } ],
    ciz(S, t, p) {
      const D = S.dar, x0 = D ? 64 : 92, x1 = D ? 344 : 610, X = (y) => x0 + (y - 2005) * (x1 - x0) / 12;
      const yP = D ? 96 : 100, y0 = D ? 176 : 180, yN = D ? 236 : 240, yil = p.yil;
      let s = `<rect x="${R(X(2013))}" y="${yP - 34}" width="${R(X(2017) - X(2013))}" height="${yN - yP + 52}" style="fill:${S.renk('warn-soft')};opacity:.6"/>`
        + S.t(X(2013) + 6, yP - 18, D ? 'Obligatorio' : 'Notificación obligatoria (todos los anestesistas)', { c: 'k b', renk: 'warn' });
      s += S.cizgi([ [x0, yP - 30], [x0, yN + 16] ], { renk: 'line', w: 1.2 }) + S.cizgi([ [x0, y0], [x1, y0] ], { renk: 'muted', w: 1.2 });
      s += S.t(x0 - 8, yP + 5, 'Bonificación', { a: 'end', c: 'k' }) + S.t(x0 - 8, y0 + 5, '0', { a: 'end', c: 'k' }) + S.t(x0 - 8, yN + 5, '−0,5%', { a: 'end', c: 'k' });
      [2006, 2013, 2015].forEach((y) => { s += S.cizgi([ [X(y), yN + 16], [X(y), yN + 22] ], { renk: 'muted', w: 1.2 }) + S.t(X(y), yN + 40, String(y), { a: 'middle', c: 'k' + (y <= yil ? ' b' : ' m') }); });
      const bil = [ [X(2006), yP], [X(2015), yP], [X(2015), y0], [X(2017), y0] ];
      const bilme = [ [X(2006), y0 + 3], [X(2015), y0 + 3], [X(2015), yN], [X(2017), yN] ];
      s += S.cizgi([ [X(2005), y0], [X(2006), y0] ], { renk: 'muted', w: 2, kesik: true });
      s += S.cizgi(bil, { renk: 'ok', w: 3 }) + S.cizgi(bilme, { renk: 'crit', w: 3 });
      s += S.t(X(2007), yP - 10, 'Notifica', { c: 'b', renk: 'ok' }) + S.t(X(2007), y0 + 24, 'No notifica', { c: 'b', renk: 'crit' });
      const xc = X(yil + 0.5), deger = (a) => (yil >= 2015 ? a[2][1] : a[0][1]);
      s += S.cizgi([ [xc, yP - 34], [xc, yN + 14] ], { renk: 'accent', w: 1.6, kesik: true })
        + S.daire(xc, deger(bil), 6, { dolgu: 'ok', renk: 'paper' }) + S.daire(xc, yil >= 2015 ? yN : y0 + 3, 6, { dolgu: 'crit', renk: 'paper' });
      s += S.t(D ? 14 : 20, D ? 312 : 292, D ? 'Ajuste de pago de Medicare' : 'Eje vertical: ajuste de pago de Medicare (el libro no indica el porcentaje de bonificación)', { c: 'k m' });
      return s;
    },
    metin: (p) => KL29_SEKIL.bildirim[p.yil >= 2015 ? 2 : p.yil >= 2013 ? 1 : 0][1],
  });

  /* ---------- 7) PDSA: rampada tekerlek ve kayma ---------- */
  const HARF = ['P', 'D', 'S', 'A'];
  VIZ.kl29_pdsa = (el) => SEKIL.sahne(el, {
    vb: [640, 320], vbDar: [360, 470], hareket: true, sure: 12, baslik: 'Paso activo del ciclo PDSA',
    secenek: sec('pdsa', 'Paso'),
    ciz(S, t, p) {
      const D = S.dar, sel = +p.dal, durdu = sel === 4, u = t >= 12 ? 1 : t / 12;
      const A = D ? [20, 250] : [30, 290], B = D ? [340, 110] : [390, 140], Rr = D ? 42 : 50;
      const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], nrm = [d[1], -d[0]];
      const sPos = durdu ? L * (0.72 - 0.44 * u) : L * (0.26 + 0.48 * u);
      const P = [A[0] + d[0] * sPos, A[1] + d[1] * sPos], C = [P[0] + nrm[0] * Rr, P[1] + nrm[1] * Rr];
      const th = (sPos / Rr) * 180 / Math.PI;
      let s = yol(S, `M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${B[0]} ${A[1]}Z`, { dolgu: 'chip', renk: 'muted', w: 1.4 });
      s += S.t(B[0] - 8, A[1] - 10, 'Rendimiento ↑', { a: 'end', c: 'k m' });
      if (!durdu) {
        const k1 = [P[0] - d[0] * 6, P[1] - d[1] * 6], k2 = [P[0] - d[0] * 46, P[1] - d[1] * 46], k3 = [k1[0] + nrm[0] * 30, k1[1] + nrm[1] * 30];
        s += yol(S, `M${R(k1[0])} ${R(k1[1])}L${R(k2[0])} ${R(k2[1])}L${R(k3[0])} ${R(k3[1])}Z`, { dolgu: 'ok-soft', renk: 'ok', w: 1.6 });
        s += S.t(k2[0] + 4, k2[1] + 22, 'La mejora se mantiene', { c: 'k', renk: 'ok' });
      }
      let w = '';
      for (let i = 0; i < 4; i++) {
        const a0 = (i * 90 - 90) * Math.PI / 180, a1 = ((i + 1) * 90 - 90) * Math.PI / 180;
        const on = !durdu && i === sel;
        w += yol(S, `M0 0L${R(Rr * Math.cos(a0))} ${R(Rr * Math.sin(a0))}A${Rr} ${Rr} 0 0 1 ${R(Rr * Math.cos(a1))} ${R(Rr * Math.sin(a1))}Z`, { dolgu: on ? 'clin' : durdu ? 'chip' : 'clin-soft', renk: durdu ? 'muted' : 'clin', w: 1.6 });
      }
      s += g(w, `translate(${R(C[0])} ${R(C[1])}) rotate(${R(th)})`);
      for (let i = 0; i < 4; i++) {
        const am = ((i * 90 - 45) + th) * Math.PI / 180, on = !durdu && i === sel;
        s += S.t(C[0] + Rr * 0.56 * Math.cos(am), C[1] + Rr * 0.56 * Math.sin(am) + 5, HARF[i], { a: 'middle', c: 'b', renk: on ? 'paper' : durdu ? 'muted' : 'clin' });
      }
      s += S.daire(C[0], C[1], 4, { dolgu: 'ink', renk: 'ink' });
      s += durdu ? rz(S, D ? 180 : 200, D ? 24 : 32, 'Ciclo detenido: deriva', { dolgu: 'crit-soft', renk: 'crit' })
        : rz(S, D ? 180 : 200, D ? 24 : 32, KL29_SEKIL.pdsa[sel][0], { dolgu: 'clin-soft', renk: 'clin' });
      // Performans–zaman grafiği
      const gx0 = D ? 50 : 440, gx1 = D ? 340 : 620, gy0 = D ? 440 : 280, gy1 = D ? 300 : 70;
      s += S.cizgi([ [gx0, gy1 - 6], [gx0, gy0], [gx1, gy0] ], { renk: 'line', w: 1.4 })
        + S.t(gx0 - 10, (gy0 + gy1) / 2, 'Rendimiento', { a: 'middle', c: 'k m', r: -90 }) + S.t(gx1, gy0 + 20, 'Tiempo →', { a: 'end', c: 'k m' });
      const bw = (gx1 - gx0) / 5, h = (gy0 - gy1) / 6;
      const merd = [];
      for (let k = 0; k < 5; k++) { const y = gy0 - 10 - h * (durdu ? Math.min(k, 2) : k); merd.push([gx0 + k * bw, y], [gx0 + (k + 1) * bw, y]); }
      const xr = gx0 + (gx1 - gx0) * Math.max(0.05, u);
      if (durdu) {
        const tepe = gy0 - 10 - h * 2, kay = [];
        merd.slice(0, 6).forEach((q) => { if (q[0] <= xr) kay.push(q); });
        for (let x = gx0 + 3 * bw; x <= xr; x += 4) kay.push([x, tepe + (gy0 - 14 - tepe) * Math.pow((x - gx0 - 3 * bw) / (2 * bw), 1.3)]);
        s += S.cizgi(kay, { renk: 'crit', w: 2.6 });
        s += S.t(gx0 + 3 * bw, tepe - 12, 'ciclos interrumpidos', { a: 'middle', c: 'k', renk: 'crit' });
      } else {
        const gor = merd.filter((q) => q[0] <= xr);
        s += S.cizgi(gor, { renk: 'clin', w: 2.6 });
        for (let k = 1; k < 5; k++) if (gx0 + k * bw <= xr) s += S.daire(gx0 + k * bw, gy0 - 10 - h * k, 4, { dolgu: 'clin', renk: 'paper' });
      }
      return s;
    },
    metin: yazi('pdsa'),
  });

  /* ---------- 8–10) Resimler (Gemini) ---------- */
  VIZ.kl29_duraklama_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Pausa de seguridad (time-out) antes de la anestesia regional',
    giris: 'Antes de empezar, todo el equipo se detiene; se verifican el paciente, el lado y el procedimiento correctos, el consentimiento, el material necesario y las imágenes; si cambia la posición para el segundo bloqueo, se vuelve a hacer una pausa. [[K7 s. 2552]][[K7 s. 2554–2555]][[K7 s. 2557]]',
    gorunumler: [{
      ad: 'Pausa en la sala de bloqueos', resim: '../img/klinik/29-duraklama.webp', en: 1024, boy: 683, kirp: [48, 0, 928, 683],
      noktalar: [
        { x: 414, y: 368, ad: '1. Pulsera de identificación del paciente (paciente correcto)', metin: 'El protocolo universal garantiza que el procedimiento se realice al paciente correcto. [[K7 s. 2552]]' },
        { x: 574, y: 368, ad: '2. Lado / zona marcados', metin: 'El equipo comprueba visualmente que el lado y el lugar del procedimiento sean los correctos. [[K7 s. 2552]]' },
        { x: 440, y: 330, ad: '3. Posición lateral (nueva pausa)', metin: 'Cuando cambia la posición del paciente para el segundo bloqueo (con más frecuencia en la cirugía de extremidades inferiores), se hace una pausa adicional. [[K7 s. 2554–2555]]' },
        { x: 745, y: 282, ad: '4. Miembro del equipo que registra la lista de verificación', metin: 'Quien registra el resultado de la lista no suele ser médico y tiene la autoridad para asegurar su cumplimiento. [[K7 s. 2557]]' },
        { x: 255, y: 438, ad: '5. Bandeja de bloqueo / material', metin: 'En la pausa se verifica que todo el material necesario esté disponible. [[K7 s. 2552]]' },
        { x: 176, y: 206, ad: '6. Ecógrafo (material necesario)', metin: 'Se verifica que el material y las imágenes necesarios estén disponibles; el ecógrafo es el material de ejemplo en esta escena. [[K7 s. 2552]]' },
        { x: 552, y: 224, ad: '7. Pausa del equipo', metin: 'La pausa es una verificación conjunta del equipo; la lista de verificación impulsa al médico a hablar con el equipo. [[K7 s. 2552]][[K7 s. 2557]]' }
      ]
    }]
  });

  VIZ.kl29_kateter_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Paquete de prevención de infecciones en la cateterización venosa central',
    giris: 'La higiene de manos, las máximas precauciones de barrera estéril (gorro, mascarilla, bata, guantes, paño de tamaño suficiente) y la preparación de la piel con clorhexidina pueden reducir la frecuencia de infecciones del torrente sanguíneo asociadas al catéter. [[K7 s. 2552–2553]]',
    gorunumler: [{
      ad: 'Máximas precauciones de barrera estéril', resim: '../img/klinik/29-kateter-demeti.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 538, y: 152, ad: '1. Desinfectante de manos (higiene de manos)', metin: 'Quien va a colocar el catéter se limpia y desinfecta bien las manos antes del procedimiento. [[K7 s. 2552]]' },
        { x: 205, y: 130, ad: '2. Gorro y mascarilla', metin: 'Como parte de las máximas precauciones de barrera estéril, se usan gorro y mascarilla quirúrgicos. [[K7 s. 2552]]' },
        { x: 152, y: 290, ad: '3. Bata estéril', metin: 'La bata estéril forma parte de las máximas precauciones de barrera estéril. [[K7 s. 2552]]' },
        { x: 322, y: 240, ad: '4. Guantes estériles', metin: 'El operador lleva guantes estériles. [[K7 s. 2552]]' },
        { x: 452, y: 303, ad: '5. Sitio de inserción preparado con clorhexidina', metin: 'Para la antisepsia de la piel se usa clorhexidina en lugar de povidona yodada. [[K7 s. 2552]]' },
        { x: 610, y: 380, ad: '6. Paño estéril amplio', metin: 'Se usa un paño estéril lo bastante amplio para mantener la esterilidad del campo. [[K7 s. 2552]]' },
        { x: 315, y: 452, ad: '7. Catéter y guía (bandeja estéril)', metin: 'En la imagen, el material, como el catéter y la guía, está preparado en la bandeja estéril; el paquete de medidas se aplica completo en cada procedimiento con la lista de verificación. [[K7 s. 2552–2553]]' }
      ]
    }]
  });

  VIZ.kl29_cpb_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Comunicación sobre la protamina y el aspirador de la bomba al final de la circulación extracorpórea',
    giris: 'Que el anestesista anuncie con claridad el inicio de la protamina evita que el cirujano y el perfusionista usen el aspirador de la bomba y reinicien la perfusión sin heparina. [[K7 s. 2557]]',
    gorunumler: [{
      ad: 'Disposición del quirófano de cirugía cardiaca', resim: '../img/klinik/29-pompa-aspirator.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 871, y: 153, ad: '1. Bomba de jeringa (protamina)', metin: 'El anestesista anuncia con claridad que ha comenzado la infusión de protamina. [[K7 s. 2557]]' },
        { x: 506, y: 43, ad: '2. Línea del aspirador de la bomba', metin: 'Cuando empieza la protamina, el cirujano y el perfusionista no deben aspirar sangre con este aspirador; el anuncio evita este error. [[K7 s. 2557]]' },
        { x: 411, y: 193, ad: '3. Reservorio venoso', metin: 'Forma parte del circuito de perfusión extracorpórea; tras detener la perfusión no debe reiniciarse sin heparina. [[K7 s. 2557]]' },
        { x: 240, y: 430, ad: '4. Bombas de rodillos', metin: 'Tras finalizar la perfusión, la bomba no debe volver a ponerse en marcha sin heparina adicional. [[K7 s. 2557]]' },
        { x: 414, y: 335, ad: '5. Oxigenador', metin: 'Forma parte del circuito extracorpóreo; el libro no lo describe en detalle en este capítulo. [[K7 s. 2557]]' },
        { x: 532, y: 484, ad: '6. Línea arterial', metin: 'Es la línea de perfusión extracorpórea; una vez iniciada la protamina, no se vuelve a la perfusión sin heparina adicional. [[K7 s. 2557]]' }
      ]
    }]
  });
})();
