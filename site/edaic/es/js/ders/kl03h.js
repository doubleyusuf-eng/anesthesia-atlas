(() => {
  'use strict';
  const VIZ = window.VIZ;
  // Metin ve kaynak düğmeleri, dersin okunabilir HTML sürümünden (data-viz içindeki <p><b>ad</b><span>metin</span></p>) alınır.
  const dallar = el => Array.from(el.children, p => ({ ad: p.querySelector('b').textContent, metin: p.querySelector('span').innerHTML }));

  /* ---------- ortak çizim yardımcıları ---------- */
  const yol = (S, d, o = {}) => `<path d="${d}" vector-effect="non-scaling-stroke" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'none')};stroke-width:${o.w || 1.6};opacity:${o.op ?? 1};fill-opacity:${o.fo ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const hale = s => `<g style="paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round">${s}</g>`;
  const f1 = v => (Math.round(v * 10) / 10).toString();
  // Catmull-Rom → yumuşak eğri
  const puruz = p => {
    let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
    }
    return d;
  };
  // Damar: iki kenarlı boru (dış çizgi + iç dolgu)
  const boru = (S, pts, renk, w, o = {}) => yol(S, puruz(pts), { renk, w, op: o.op }) + yol(S, puruz(pts), { renk: renk + '-soft', w: Math.max(1, w - 4), op: o.op });
  const kesit = (S, pts, u0, u1, n = 24) => Array.from({ length: n + 1 }, (_, i) => S.boyunca(pts, u0 + (u1 - u0) * i / n));
  const yildiz = (S, x, y, r, renk) => {
    const p = [];
    for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = i % 2 ? r * 0.42 : r; p.push([x + rr * Math.cos(a), y + rr * Math.sin(a)]); }
    return `<path d="${S.d(p)}Z" style="fill:${S.renk('warn')};stroke:${S.renk('clin')};stroke-width:1.2"/>`;
  };

  /* Dört odacıklı kalp kesiti (yerel 200 × 240; izleyicinin solu = sağ kalp). */
  const K = {
    svc: 'M54 46 L53 -4 L80 -4 L82 42 Z',
    aort: 'M104 40 C100 10 118 -6 140 -4 C162 -2 172 12 170 30 L156 32 C156 20 150 12 140 12 C126 12 120 24 122 42 Z',
    dis: 'M40 70 C30 30 80 18 100 28 C120 16 172 24 168 70 C176 120 150 190 118 232 C108 241 96 237 88 226 C50 180 28 120 40 70 Z',
    ra: 'M50 50 C56 36 86 34 94 46 C97 62 96 80 92 94 C80 98 60 98 50 92 C44 78 44 62 50 50 Z',
    la: 'M108 46 C118 34 150 36 158 52 C162 66 162 82 156 94 C142 98 120 98 110 94 C106 78 106 60 108 46 Z',
    rv: 'M50 110 C64 104 86 104 96 110 C98 150 100 186 103 212 C80 190 58 152 50 110 Z',
    lv: 'M112 110 C126 104 146 104 156 110 C158 142 146 180 116 213 C112 180 110 148 112 110 Z',
    kapak: 'M48 101 L62 112 M95 101 L83 112 M112 101 L124 112 M156 101 L144 112'
  };
  function kalp(S, x, y, s, ic = '', o = {}) {
    const k = o.k || 1;
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s}) translate(100 120) scale(${f1(k * 1000) / 1000}) translate(-100 -120)">`
      + yol(S, K.svc, { dolgu: 'basic-soft', renk: 'basic' })
      + yol(S, K.aort, { dolgu: 'crit-soft', renk: 'crit' })
      + yol(S, K.dis, { dolgu: 'crit', fo: 0.36, renk: 'crit', w: 1.8 })
      + ['ra', 'la', 'rv', 'lv'].map(c => yol(S, K[c], { dolgu: 'paper', fo: 0.92, renk: 'crit', w: 1.1 })).join('')
      + yol(S, K.kapak, { renk: 'muted', w: 2 })
      + ic + '</g>';
  }
  const yerel = (x, y, s) => (px, py) => [x + px * s, y + py * s];

  /* EKG: olay {t, tip:'p' (P), 'n' (dar QRS + T), 'g' (geniş QRS + T), 's' (pil dikeni)} */
  const G = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s));
  const genlik = (tt, olay) => {
    let a = 0;
    for (const o of olay) {
      const d = tt - o.t; if (d < -0.15 || d > 0.7) continue;
      if (o.tip === 'p') a += 0.17 * G(d, 0, 0.022);
      else if (o.tip === 'n') a += -0.1 * G(d, -0.022, 0.007) + G(d, 0, 0.011) - 0.28 * G(d, 0.024, 0.009) + 0.26 * G(d, 0.27, 0.045);
      else if (o.tip === 'g') a += 0.85 * G(d, 0.035, 0.028) - 0.42 * G(d, 0.11, 0.03) - 0.28 * G(d, 0.36, 0.06);
    }
    return a;
  };
  const tx = (o, tt) => o.x + (tt - o.t0) / (o.t1 - o.t0) * o.w;
  function kagit(S, o) {
    let s = `<rect x="${o.x}" y="${o.y - o.h * 1.25}" width="${o.w}" height="${o.h * 1.75}" rx="6" style="fill:${S.renk('crit-soft')};opacity:.28"/>`;
    for (let tt = Math.ceil(o.t0 / 0.2) * 0.2; tt <= o.t1 + 1e-6; tt += 0.2) s += `<line x1="${f1(tx(o, tt))}" x2="${f1(tx(o, tt))}" y1="${f1(o.y - o.h * 1.25)}" y2="${f1(o.y + o.h * 0.5)}" class="sk-izgara" style="opacity:.55"/>`;
    for (let k = -2; k <= 4; k++) { const yy = o.y - k * o.h * 0.25; if (yy >= o.y - o.h * 1.25 && yy <= o.y + o.h * 0.5) s += `<line x1="${o.x}" x2="${o.x + o.w}" y1="${f1(yy)}" y2="${f1(yy)}" class="sk-izgara" style="opacity:.4"/>`; }
    return s;
  }
  function ekg(S, o) {
    const n = Math.round(o.w / 1.4), pts = [];
    for (let i = 0; i <= n; i++) { const tt = o.t0 + (o.t1 - o.t0) * i / n; pts.push([o.x + o.w * i / n, o.y - genlik(tt, o.olay) * o.h]); }
    let s = S.cizgi(pts, { renk: o.renk || 'ink', w: 1.9 });
    for (const e of o.olay) if (e.tip === 's' && e.t >= o.t0 && e.t <= o.t1) {
      const X = tx(o, e.t); s += S.cizgi([ [X, o.y + 5], [X, o.y - o.h * 1.12]], { renk: e.renk || 'clin', w: 2.2, kesik: e.hayal });
    }
    return s;
  }
  // Tarama imleci: t saniyede pencere boyunca ilerler
  function imlec(S, o, t, fn) {
    const tt = o.t0 + ((t % (o.t1 - o.t0)) + (o.t1 - o.t0)) % (o.t1 - o.t0), X = tx(o, tt);
    const y = fn ? fn(tt) : o.y - genlik(tt, o.olay) * o.h;
    return `<rect x="${f1(X)}" y="${f1(o.y - o.h * 1.25)}" width="14" height="${f1(o.h * 1.75)}" style="fill:${S.renk('paper')};opacity:.85"/>` + S.daire(X, y, 4, { dolgu: 'accent', renk: 'paper', w: 1.5 });
  }
  // Basit eksen (normalleştirilmiş grafikler için)
  function eksen(S, x0, y0, w, h, xad, yad, yt = []) {
    let s = '';
    yt.forEach(([v, yy]) => { s += `<line x1="${x0}" x2="${x0 + w}" y1="${f1(yy)}" y2="${f1(yy)}" class="sk-izgara"/>` + S.t(x0 - 6, yy + 5, v, { a: 'end', c: 'k m' }); });
    s += `<path d="M${x0} ${y0}V${y0 + h}H${x0 + w}" class="sk-eksen"/>`;
    s += S.t(x0 + w / 2, y0 + h + 22, xad, { a: 'middle', c: 'k' });
    s += S.t(x0 - (yt.length ? 40 : 14), y0 + h / 2, yad, { a: 'middle', c: 'k', r: -90 });
    return s;
  }
  const egriYol = (S, x0, y0, w, h, fn, o = {}) => {
    const pts = []; for (let i = 0; i <= 120; i++) { const u = i / 120; pts.push([x0 + u * w, y0 + h - fn(u) * h]); }
    return S.cizgi(pts, { renk: o.renk || 'accent', w: o.w || 3, kesik: o.kesik });
  };

  /* ---------- 1) Nakilli kalp: denervasyon ve yanıt ---------- */
  VIZ.kl03h_greft = el => {
    const D = dallar(el);
    return SEKIL.sahne(el, {
      baslik: 'Respuesta del injerto denervado al cambio de carga', vb: [640, 290], vbDar: [360, 520], hareket: true, sure: 6,
      secenek: { id: 'k', ad: 'Condición', liste: D.map((d, i) => ({ d: String(i), ad: d.ad })) },
      ciz: (S, t, p) => {
        const k = +p.k, dar = S.dar;
        const hx = dar ? 96 : 40, hy = dar ? 52 : 40, hs = dar ? 0.84 : 1.0, L = yerel(hx, hy, hs);
        const gx = dar ? 58 : 330, gy = dar ? 306 : 26, gw = dar ? 284 : 290, gh = dar ? 160 : 200;
        const hz = k === 0 ? 110 / 60 : 1.6, faz = (t * hz) % 1, atim = Math.exp(-faz * 7);
        let s = '';
        // Sinirler: vagus ve sempatik lifler greftte kesik
        const sinir = (pts, renk, ad, ay) => {
          const a = kesit(S, pts, 0, 0.5), b = kesit(S, pts, 0.62, 1);
          const m = S.boyunca(pts, 0.56);
          return S.cizgi(a, { renk, w: 3 }) + S.cizgi(b, { renk, w: 3, soluk: true })
            + S.cizgi([ [m[0] - 7, m[1] - 8], [m[0] + 7, m[1] + 8]], { renk: 'crit', w: 2.4 }) + S.cizgi([ [m[0] + 7, m[1] - 8], [m[0] - 7, m[1] + 8]], { renk: 'crit', w: 2.4 })
            + hale(S.t(pts[0][0], pts[0][1] + ay, ad, { c: 'k b', renk }));
        };
        s += sinir([ [dar ? 14 : 8, dar ? 26 : 22], [dar ? 50 : 40, dar ? 36 : 34], L(36, 40), L(58, 52)], 'basic', 'Vago', -8);
        s += sinir([ [dar ? 14 : 8, dar ? 96 : 104], [dar ? 52 : 40, dar ? 96 : 96], L(30, 82), L(52, 80)], 'clin', 'Simpático', 22);
        s += hale(S.t(L(50, -24)[0] - (dar ? 40 : 0), L(50, -24)[1] + (dar ? 2 : 0), 'denervación', { c: 'k b', renk: 'crit' }));
        // Katekolamin akımı (egzersiz) ve venöz dönüş (doluş)
        if (k === 1) {
          const v = [ [L(232, 250)[0], L(232, 250)[1]], L(222, 120), L(196, 10), L(160, -2), L(150, 40), L(134, 110)];
          s += boru(S, v.slice(0, 4), 'crit', 12) + S.akis(v, t, { renk: 'warn', n: 7, hiz: 0.22, r: 4.5 });
          s += hale(S.t(L(232, 262)[0], L(232, 262)[1] + 6, dar ? 'katekolamin' : 'catecolaminas circulantes', { a: dar ? 'end' : 'middle', c: 'k b', renk: 'warn' }));
        }
        if (k === 2) {
          const v = [L(67, -60), L(67, -10), L(68, 40), L(70, 80)];
          const n = 3 + Math.round(4 * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / 6)));
          s += S.akis(v, t, { renk: 'basic', n, hiz: 0.5, r: 4 });
          s += hale(S.t(L(84, -50)[0], L(84, -50)[1], 'precarga', { c: 'k b', renk: 'basic' }));
        }
        s += kalp(S, hx, hy, hs, '', { k: 1 + 0.03 * atim });
        // Sağ panel: grafik
        const X = u => gx + u * gw, Y = v => gy + gh - v * gh;
        if (k === 0) {
          const yv = h => (h - 40) / 120;
          s += `<rect x="${gx}" y="${f1(Y(yv(120)))}" width="${gw}" height="${f1(Y(yv(100)) - Y(yv(120)))}" style="fill:${S.renk('accent-soft')};opacity:.8"/>`;
          s += eksen(S, gx, gy, gw, gh, 'Tiempo (reposo)', 'FC (lpm)', [ ['60', Y(yv(60))], ['100', Y(yv(100))], ['140', Y(yv(140))]]);
          s += egriYol(S, gx, gy, gw, gh, u => yv(110 + 2.5 * Math.sin(u * 40)), { renk: 'accent' });
          s += hale(S.t(X(0.97), Y(yv(124)) - 4, 'injerto: 100–120 lpm', { a: 'end', c: 'k b', renk: 'accent' }));
          s += hale(S.t(X(0.03), Y(yv(72)), 'sin freno vagal', { c: 'k m' }));
          s += S.daire(X((t / 6) % 1), Y(yv(110 + 2.5 * Math.sin(((t / 6) % 1) * 40))), 5, { dolgu: 'accent', renk: 'paper' });
        } else if (k === 1) {
          const n = u => u < 0.18 ? 0.2 : 0.2 + 0.6 * (1 - Math.exp(-(u - 0.18) / 0.05));
          const g = u => u < 0.3 ? 0.2 : 0.2 + 0.6 * (1 - Math.exp(-(u - 0.3) / 0.22));
          s += eksen(S, gx, gy, gw, gh, 'Tiempo', 'Gasto cardiaco');
          s += S.cizgi([ [X(0.18), gy], [X(0.18), gy + gh]], { renk: 'muted', w: 1.4, kesik: true }) + S.t(X(0.18) + 5, gy + 14, 'ejercicio', { c: 'k m' });
          s += egriYol(S, gx, gy, gw, gh, n, { renk: 'muted', kesik: true, w: 2.2 }) + egriYol(S, gx, gy, gw, gh, g, { renk: 'accent' });
          s += hale(S.t(X(0.36), Y(0.87), 'corazón inervado', { c: 'k', renk: 'muted' })) + hale(S.t(X(0.97), Y(g(0.97)) + 22, 'injerto: tardío y lento', { a: 'end', c: 'k b', renk: 'accent' }));
          const u = (t / 6) % 1; s += S.daire(X(u), Y(g(u)), 5, { dolgu: 'accent', renk: 'paper' });
        } else if (k === 2) {
          const st = u => 0.06 + 0.84 * (1 - Math.exp(-u * 2.6));
          s += eksen(S, gx, gy, gw, gh, 'Volumen telediastólico', 'Gasto cardiaco');
          s += egriYol(S, gx, gy, gw, gh, st, { renk: 'accent' });
          const u = 0.15 + 0.7 * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / 6));
          s += S.cizgi([ [X(u), gy + gh], [X(u), Y(st(u))], [gx, Y(st(u))]], { renk: 'basic', w: 1.4, kesik: true }) + S.daire(X(u), Y(st(u)), 6, { dolgu: 'accent', renk: 'paper', w: 2 });
          s += hale(S.t(X(0.97), Y(0.2), 'Starling conservado', { a: 'end', c: 'k b', renk: 'accent' }));
          s += hale(S.t(X(0.97), Y(0.08), 'mantener la precarga normal–alta', { a: 'end', c: 'k' }));
        } else {
          const bp = u => u < 0.25 ? 0.78 : 0.78 - 0.32 * (1 - Math.exp(-(u - 0.25) / 0.06));
          const hn = u => u < 0.27 ? 0.3 : 0.3 + 0.28 * (1 - Math.exp(-(u - 0.27) / 0.07));
          s += eksen(S, gx, gy, gw, gh, 'Tiempo', 'Presión · FC');
          s += S.cizgi([ [X(0.25), gy], [X(0.25), gy + gh]], { renk: 'muted', w: 1.4, kesik: true }) + S.t(X(0.25) + 5, gy + 14, 'vasodilatación', { c: 'k m' });
          s += egriYol(S, gx, gy, gw, gh, bp, { renk: 'crit' }) + egriYol(S, gx, gy, gw, gh, hn, { renk: 'muted', kesik: true, w: 2.2 }) + egriYol(S, gx, gy, gw, gh, () => 0.3, { renk: 'accent' });
          s += hale(S.t(X(0.97), Y(0.5) - 6, 'presión arterial', { a: 'end', c: 'k b', renk: 'crit' }));
          s += hale(S.t(X(0.97), Y(0.62) - 2, 'inervado: taquicardia refleja', { a: 'end', c: 'k', renk: 'muted' }));
          s += hale(S.t(X(0.97), Y(0.3) + 20, 'injerto: FC no aumenta', { a: 'end', c: 'k b', renk: 'accent' }));
          const u = (t / 6) % 1; s += S.daire(X(u), Y(bp(u)), 5, { dolgu: 'crit', renk: 'paper' });
        }
        return s;
      },
      metin: p => D[p.k].metin
    });
  };

  /* ---------- 2) LVAD resmi ---------- */
  VIZ.kl03h_lvad = el => {
    const D = dallar(el);
    return SEKIL.cizim(el, {
      baslik: 'Vía de flujo DAVI', giris: D[0].metin,
      gorunumler: [{ ad: 'Vía de flujo DAVI', resim: '../img/klinik/03h-lvad.webp', en: 1024, boy: 1102,
        noktalar: [ [621, 886], [627, 1008], [437, 282]].map(([x, y], i) => ({ x, y, ...D[i] })) }]
    });
  };

  /* ---------- 3) Senkop: beyin perfüzyonunun bozulduğu yer ---------- */
  VIZ.kl03h_senkop = el => {
    const D = dallar(el);
    return SEKIL.sahne(el, {
      baslik: 'Dónde se altera la perfusión cerebral en el síncope', vb: [640, 330], vbDar: [380, 560], hareket: true, sure: 12,
      secenek: { id: 'n', ad: 'Grupo de causas', liste: D.map((d, i) => ({ d: String(i), ad: d.ad })) },
      ciz: (S, t, p) => {
        const n = +p.n, dar = S.dar;
        const A = dar
          ? { hx: 150, hy: 160, hs: 0.8, akc: [70, 250], bey: [160, 12, 210, 100], ven: [160, 440, 210, 100] }
          : { hx: 176, hy: 74, hs: 0.8, akc: [82, 180], bey: [420, 10, 210, 104], ven: [430, 214, 200, 100] };
        const L = yerel(A.hx, A.hy, A.hs);
        const [bx, by, bw, bh] = A.bey, [vx, vy, vw, vh] = A.ven, [ax, ay] = A.akc;
        const hiz = [0.12, 0.14, 0.16, 0.3][n], seviye = [0.32, 0.42, 0.38, 0.45][n];
        let s = '';
        // Venöz dönüş (kalbin arkasından sağ atriyuma)
        const ivc = dar
          ? [ [vx + 30, vy + vh - 20], [60, vy + vh - 20], [40, 420], [60, 380], L(40, 250), L(66, 90)]
          : [ [vx + 20, vy + vh - 16], [300, 318], [196, 312], [150, 290], L(30, 230), L(66, 90)];
        s += boru(S, ivc, 'basic', n === 2 ? 16 : 12) + S.akis(ivc, t, { renk: 'basic', n: 6, hiz: hiz * 0.8 });
        // Akciğer
        const lung = `M${ax} ${ay - 82} C${ax + 40} ${ay - 82} ${ax + 52} ${ay - 40} ${ax + 48} ${ay + 10} C${ax + 44} ${ay + 60} ${ax + 32} ${ay + 80} ${ax + 4} ${ay + 80} C${ax - 28} ${ay + 80} ${ax - 50} ${ay + 58} ${ax - 50} ${ay + 12} C${ax - 50} ${ay - 48} ${ax - 34} ${ay - 82} ${ax} ${ay - 82} Z`;
        s += yol(S, lung, { dolgu: 'basic-soft', renk: 'basic', op: 0.9 });
        for (const [dx, dy] of [ [-30, -40], [-34, 10], [-22, 50], [22, -50], [28, 0], [16, 48]]) s += yol(S, puruz([ [ax + 4, ay], [ax + dx * 0.5, ay + dy * 0.5], [ax + dx, ay + dy]]), { renk: 'crit', w: 1.4, op: 0.7 });
        const pa = [L(48, 150), [ax + 60, ay + 30], [ax + 8, ay + 10]];
        const pv = [ [ax + 6, ay - 20], [ax + 40, ay - 92], [L(150, -30)[0] - 30, L(150, -30)[1]], L(140, 40)];
        s += boru(S, pa, 'basic', 11) + boru(S, pv, 'crit', 11);
        s += S.akis(pa, t, { renk: 'basic', n: 3, hiz: hiz * 1.4 }) + S.akis(pv, t, { renk: 'crit', n: 4, hiz: hiz * 1.2 });
        // Beyin dolaşımı
        s += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="22" style="fill:${S.renk('crit-soft')};opacity:.35"/>`;
        const kok = [bx + 20, by + bh - 18];
        const dal = [ [bx + 70, by + 40], [bx + 120, by + 26], [bx + 180, by + 34], [bx + 110, by + 68], [bx + 176, by + 82], [bx + 60, by + 18]];
        dal.forEach((d, i) => { s += yol(S, puruz([kok, [(kok[0] + d[0]) / 2, (kok[1] + d[1]) / 2 + (i % 2 ? 8 : -6)], d]), { renk: n === 3 && i === 1 ? 'crit' : 'crit', w: n === 3 && i < 2 ? 1.5 : 3.2, op: 0.85 }); });
        s += S.t(bx + bw - 10, by + 20, 'Cerebro', { a: 'end', c: 'k b' });
        // Aort, karotis, inen aort ve doku yatağı
        const kar = dar ? [L(150, -6), [L(150, -6)[0], 120], kok] : [L(150, -6), [330, 36], [380, 52], kok];
        const inen = dar ? [L(160, 0), [350, 150], [355, 330], [vx + 100, vy + 10]] : [L(160, 0), [356, 40], [396, 120], [vx + 30, vy + 14]];
        s += boru(S, kar, 'crit', n === 1 ? 9 : 12) + boru(S, inen, 'crit', 12);
        s += S.akis(kar, t, { renk: 'crit', n: 4, hiz: hiz * 1.3 }) + S.akis(inen, t, { renk: 'crit', n: 4, hiz: hiz * 1.3 });
        // Venöz yatak (kapasitans damarları)
        const vw2 = n === 2 ? 15 : 9;
        for (let i = 0; i < 3; i++) {
          const yy = vy + 24 + i * 24;
          const v = [ [vx + 20, yy], [vx + vw * 0.35, yy + 10], [vx + vw * 0.65, yy - 8], [vx + vw - 10, yy + 6]];
          s += boru(S, v, 'basic', vw2) + S.akis(v, t, { renk: 'basic', n: n === 2 ? 5 : 3, hiz: n === 2 ? 0.05 : 0.25, ters: true, r: 3.8 });
        }
        s += S.t(vx + vw - 10, vy + vh + 4, 'Lecho venoso', { a: 'end', c: 'k b' });
        s += kalp(S, A.hx, A.hy, A.hs);
        // Perfüzyon göstergesi
        const mx = dar ? 16 : bx, my = dar ? by + bh + 30 : by + bh + 26, mw = dar ? 350 : bw;
        s += S.t(mx, my - 6, 'Perfusión cerebral', { c: 'k b' });
        s += `<rect x="${mx}" y="${my}" width="${mw}" height="12" rx="6" style="fill:${S.renk('line')}"/><rect x="${mx}" y="${my}" width="${f1(mw * seviye)}" height="12" rx="6" style="fill:${S.renk('crit')}"/>`;
        s += S.cizgi([ [mx + mw * 0.9, my - 3], [mx + mw * 0.9, my + 15]], { renk: 'ink', w: 1.6, kesik: true }) + S.t(mx + mw * 0.9, my + 32, 'normal', { a: 'middle', c: 'k m' });
        // Neden grubuna göre bozulma yeri
        const halka = (x, y, r) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:none;stroke:${S.renk('crit')};stroke-width:2.6;stroke-dasharray:6 4"/>`;
        if (n === 0) {
          const o = { x: 20, y: 46, w: 140, h: 20, t0: 0, t1: 3, olay: [{ t: 0.2, tip: 'n' }, { t: 0.42, tip: 'n' }, { t: 0.64, tip: 'n' }, { t: 0.86, tip: 'n' }, { t: 2.6, tip: 'n' }] };
          if (dar) { o.x = 16; o.y = 108; o.w = 130; }
          s += ekg(S, o) + hale(S.t(o.x + o.w, o.y - 28, dar ? 'arritmia súbita' : 'taqui- y bradiarritmia', { a: 'end', c: 'k b', renk: 'crit' }));
          s += halka(...L(62, 60), 22);
        } else if (n === 1) {
          s += halka(...L(140, 10), 16) + halka(...L(48, 150), 16);
          s += hale(S.t(L(160, -40)[0] + (dar ? -40 : 0), L(160, -40)[1] + (dar ? 10 : 0), 'falla la eyección', { c: 'k b', renk: 'crit' }));
        } else if (n === 2) {
          s += halka(vx + vw / 2, vy + vh / 2 + 6, Math.min(vw, vh) / 2 + 4);
          s += hale(S.t(vx + 6, vy - 4, 'reflejo · postura', { c: 'k b', renk: 'crit' }));
        } else {
          s += halka(bx + 60, by + 48, 30);
          s += S.rozet(bx + bw - 66, by + bh - 20, 'O₂↓ CO₂↓↓ glucosa↓', { dolgu: 'crit-soft', renk: 'crit', w: 128 });
        }
        return s;
      },
      metin: p => D[p.n].metin
    });
  };

  /* ---------- 4) AV blok: EKG şeridi + merdiven diyagramı ---------- */
  VIZ.kl03h_blok = el => {
    const D = dallar(el);
    const P = [0.2, 1.0, 1.8, 2.6, 3.4];
    const tipler = [
      { pr: [0.28, 0.28, 0.28, 0.28, 0.28], q: 'n', not: 'PR > 200 ms, cada P se conduce' },
      { pr: [0.16, 0.26, 0.36, null, 0.16], q: 'n', not: 'PR se alarga → una P no se conduce' },
      { pr: [0.16, 0.16, 0.16, null, 0.16], q: 'g', not: 'PR fijo → latido omitido' },
      { pr: null, q: 'g', vq: [0.55, 2.35, 4.15], not: 'P y QRS independientes' }
    ];
    return SEKIL.sahne(el, {
      baslik: 'Bloqueo AV: ECG y diagrama de escalera', vb: [640, 300], vbDar: [360, 330], hareket: true,
      secenek: { id: 'tip', ad: 'Elija el tipo de bloqueo', liste: D.map((t, i) => ({ d: String(i), ad: t.ad })) },
      ciz: (S, t, p) => {
        const T = tipler[+p.tip], dar = S.dar;
        const o = { x: dar ? 44 : 50, y: dar ? 118 : 112, w: dar ? 306 : 576, h: dar ? 64 : 70, t0: 0, t1: dar ? 3.2 : 4.0, olay: [] };
        const qrs = [];
        P.forEach((pt, i) => {
          o.olay.push({ t: pt, tip: 'p' });
          if (T.pr && T.pr[i] != null) { qrs.push([pt, pt + T.pr[i]]); o.olay.push({ t: pt + T.pr[i], tip: T.q }); }
        });
        if (T.vq) T.vq.forEach(v => o.olay.push({ t: v, tip: T.q }));
        let s = kagit(S, o) + ekg(S, o) + imlec(S, o, t) + S.t(8, o.y - o.h * 0.9, 'ECG', { c: 'k b' });
        // Merdiven
        const ya = dar ? 196 : 186, yv = dar ? 266 : 256, ym = (ya + yv) / 2;
        s += `<rect x="${o.x}" y="${ya}" width="${o.w}" height="${yv - ya}" style="fill:${S.renk('accent-soft')};opacity:.45"/>`;
        s += S.cizgi([ [o.x, ya], [o.x + o.w, ya]], { renk: 'line' }) + S.cizgi([ [o.x, yv], [o.x + o.w, yv]], { renk: 'line' });
        s += S.t(8, ya - 4, 'A', { c: 'b' }) + S.t(8, ym + 5, 'AV', { c: 'k b m' }) + S.t(8, yv + 18, 'V', { c: 'b' });
        P.forEach((pt, i) => {
          if (pt > o.t1) return;
          const x = tx(o, pt);
          s += S.cizgi([ [x, ya - 14], [x, ya]], { renk: 'ink', w: 2.4 });
          if (T.pr && T.pr[i] != null) s += S.ok([ [x, ya], [tx(o, pt + T.pr[i]), yv]], { renk: 'accent', w: 2.2 });
          else if (T.pr) { const xe = tx(o, pt + 0.14); s += S.cizgi([ [x, ya], [xe, ym]], { renk: 'crit', w: 2.2, kesik: true }) + S.cizgi([ [xe - 8, ym - 4], [xe + 8, ym + 4]], { renk: 'crit', w: 3.4 }); }
        });
        o.olay.filter(e => e.tip !== 'p' && e.t <= o.t1).forEach(e => { const x = tx(o, e.t); s += S.cizgi([ [x, yv], [x, yv + 14]], { renk: 'accent', w: 2.4 }); if (T.vq) s += S.daire(x, yv - 6, 4, { dolgu: 'accent', renk: 'paper' }); });
        if (+p.tip === 0) { const a = tx(o, 0.2), b = tx(o, 0.48); s += S.cizgi([ [a, o.y + 18], [b, o.y + 18]], { renk: 'clin', w: 2 }) + S.t((a + b) / 2, o.y + 34, 'PR', { a: 'middle', c: 'k b', renk: 'clin' }); }
        s += hale(S.t(o.x + o.w, dar ? 316 : 292, T.not, { a: 'end', c: 'k b', renk: +p.tip ? 'crit' : 'accent' }));
        return s;
      },
      metin: p => D[p.tip].metin
    });
  };

  /* ---------- 5) Kaçış odağı ve QRS genişliği ---------- */
  VIZ.kl03h_kacis = el => {
    const D = dallar(el);
    const ileti = { his: [ [99, 96], [101, 106], [103, 118]], sag: [ [103, 118], [99, 150], [101, 186], [104, 206], [86, 196], [64, 160]], solOn: [ [103, 118], [112, 124], [130, 128], [152, 116]], solArka: [ [103, 118], [112, 126], [116, 165], [116, 208]] };
    const ayar = [
      { blok: [98, 92], odak: [101, 108], q: 'n', ar: 1.2, yaz: ['QRS estrecho', 'escape hisiano: suele ser de 40–60 lpm'] },
      { blok: [102, 111], odak: [132, 186], q: 'g', ar: 1.8, yaz: ['QRS ancho', 'escape distal: por lo general <40 lpm'] },
      { blok: [100, 146], odak: [101, 108], q: 'g', ar: 1.2, yaz: ['QRS ancho', 'His intacto + BRD'] }
    ];
    return SEKIL.sahne(el, {
      baslik: 'Nivel del bloqueo, foco de escape y QRS', vb: [640, 300], vbDar: [360, 520], hareket: true, sure: 3.6,
      secenek: { id: 'b', ad: 'Situación', liste: D.map((d, i) => ({ d: String(i), ad: d.ad })) },
      ciz: (S, t, p) => {
        const b = +p.b, A = ayar[b], dar = S.dar;
        const hx = dar ? 66 : 50, hy = dar ? 14 : 16, hs = dar ? 1.05 : 1.14, L = yerel(hx, hy, hs);
        const g = (pts, renk, w, op) => yol(S, puruz(pts), { renk, w, op });
        let ic = '';
        // İletim sistemi (yerel koordinat)
        ic += g([ [62, 46], [80, 70], [98, 92]], 'muted', 1.4, 0.8);
        ic += `<circle cx="62" cy="46" r="5" vector-effect="non-scaling-stroke" style="fill:${S.renk('warn')};stroke:${S.renk('clin')}"/>`;
        ic += `<ellipse cx="98" cy="94" rx="6" ry="4" vector-effect="non-scaling-stroke" style="fill:${S.renk('warn')};stroke:${S.renk('clin')}"/>`;
        const disk = b === 2;
        ic += g(ileti.his, 'accent', 4) + g(ileti.sag, 'accent', 3, disk ? 0.3 : 1) + g(ileti.solOn, 'accent', 3) + g(ileti.solArka, 'accent', 3);
        // Blok çubuğu
        const [bx, by] = A.blok;
        ic += `<path d="M${bx - 9} ${by - 3} L${bx + 9} ${by + 3}" vector-effect="non-scaling-stroke" style="stroke:${S.renk('crit')};stroke-width:5;stroke-linecap:round"/>`;
        let s = kalp(S, hx, hy, hs, ic);
        // Atriyal uyarılar: SA'dan çıkar, blokta durur
        const sa = [L(62, 46), L(80, 70), L(bx, by - 4)];
        s += S.akis(sa, t, { renk: 'warn', n: 2, hiz: 0.9, r: 3.5 });
        // Kaçış odağı ve yayılım
        const faz = (t % A.ar) / A.ar, [ox, oy] = L(...A.odak);
        s += `<circle cx="${f1(ox)}" cy="${f1(oy)}" r="${f1(6 + faz * 26)}" style="fill:none;stroke:${S.renk('clin')};stroke-width:2.4;opacity:${f1(1 - faz)}"/>` + S.daire(ox, oy, 6, { dolgu: 'clin', renk: 'paper', w: 1.5 });
        const yay = pts => [S.boyunca(pts.map(q => L(...q)), Math.min(1, faz * (A.q === 'n' ? 2.2 : 1.1)))];
        if (b !== 1) {
          for (const k of ['solOn', 'solArka'].concat(b === 0 ? ['sag'] : [])) { const [q] = yay(ileti[k]); s += S.daire(q[0], q[1], 4.5, { dolgu: 'clin', renk: 'paper', w: 1.2 }); }
        }
        // Etiketler
        const et = (q, yazi, dx, dy, a) => { const [x, y] = L(...q); return hale(S.t(x + dx, y + dy, yazi, { c: 'k b', a })); };
        s += et([62, 46], 'SA', -8, -10, 'end') + et([98, 92], 'AV', 12, -8) + et([103, 112], 'His', -12, 4, 'end');
        if (!dar) s += et([64, 160], 'Rama derecha', -6, 20, 'middle') + et([152, 116], 'Rama izquierda', 6, -8);
        s += hale(S.t(ox + 14, oy + (b === 1 ? 22 : 40), 'foco de escape', { c: 'k b', renk: 'clin' }));
        // QRS şeridi
        const o = dar ? { x: 20, y: 412, w: 330, h: 66, t0: 0, t1: 3.6 } : { x: 330, y: 190, w: 290, h: 74, t0: 0, t1: 3.6 };
        o.olay = []; for (let q = 0.35; q < 3.6; q += A.ar) o.olay.push({ t: q, tip: A.q });
        for (let q = 0.1; q < 3.6; q += 0.8) o.olay.push({ t: q, tip: 'p' });
        s += kagit(S, o) + ekg(S, o) + imlec(S, o, t);
        s += S.t(o.x, dar ? 300 : 62, A.yaz[0], { c: 'b', renk: A.q === 'n' ? 'accent' : 'crit' }) + S.t(o.x, dar ? 322 : 84, A.yaz[1], { c: 'k' });
        return s;
      },
      metin: p => D[p.b].metin
    });
  };

  /* ---------- 6) Cerrahi zamanı: dallanan karar ---------- */
  VIZ.kl03h_karar = el => {
    const D = dallar(el);
    const mid = { a: 'middle', c: 'k b', lh: 16 };
    return SEKIL.adim(el, {
      baslik: 'Momento de la cirugía en el bloqueo bifascicular sintomático', vb: [640, 340], vbDar: [360, 470], oto: false,
      ortak(S, i) {
        const dar = S.dar, x = S.w / 2, sol = dar ? 92 : 160, sag = S.w - sol, bw = dar ? 172 : 250;
        const yS = 14, yK = dar ? 84 : 76, yD = dar ? 200 : 170, yA = dar ? 300 : 254;
        const kutu = (cx, y, w, h, yazi, on, renk = 'accent') => S.kutu(cx - w / 2, y, w, h, { renk: on ? renk : 'line', dolgu: on ? renk + '-soft' : 'paper' }) + S.t(cx, y + h / 2 + 5 - (yazi.length - 1) * 8, yazi, mid);
        const dw = dar ? 86 : 120, dh = dar ? 50 : 46;
        let s = kutu(x, yS, dar ? 300 : 340, 44, ['Síncope previo + PR 220 ms', '+ BRD'], true, 'clin');
        s += S.ok([ [x, yS + 44], [x, yK]], { renk: 'muted', w: 1.6 });
        s += kutu(x, yK, dar ? 300 : 340, 44, ['Bloqueo bifascicular sintomático', '→ evaluación cardiaca'], true, 'clin');
        s += S.ok([ [x, yK + 44], [x, yD - dh]], { renk: 'muted', w: 1.6 });
        s += yol(S, `M${x} ${yD - dh} L${x + dw} ${yD} L${x} ${yD + dh} L${x - dw} ${yD} Z`, { dolgu: 'warn-soft', renk: 'warn', w: 2 }) + S.t(x, yD - 3, ['¿Se puede aplazar 24–48 h', 'la cirugía?'], mid);
        s += S.ok([ [x - dw, yD], [sol, yD], [sol, yA]], { renk: i === 0 ? 'crit' : 'muted', w: i === 0 ? 3 : 1.6 });
        s += S.ok([ [x + dw, yD], [sag, yD], [sag, yA]], { renk: i === 1 ? 'accent' : 'muted', w: i === 1 ? 3 : 1.6 });
        s += hale(dar ? S.t(sol + 6, yD + 30, ['No', '(cadera urgente)'], { c: 'k b', renk: 'crit', lh: 16 }) : S.t(sol - 8, yD + 30, ['No', '(fractura de cadera urgente)'], { a: 'end', c: 'k b', renk: 'crit', lh: 16 }));
        s += hale(S.t(sag - 6, yD + (dar ? 36 : 30), 'Sí', { a: 'end', c: 'k b', renk: 'accent' }));
        s += kutu(sol, yA, bw, dar ? 110 : 78, dar ? ['Antes de', 'la inducción:', 'marcapasos temporal', 'transvenoso o transcutáneo'] : ['Antes de la inducción', 'catéter transvenoso temporal', 'o marcapasos transcutáneo'], i === 0, 'crit');
        s += kutu(sag, yA, bw, dar ? 110 : 78, dar ? ['ECG continuo, eco,', 'ECG seriados de 12 der.,', 'biomarcadores'] : ['ECG continuo · ecocardiografía', 'ECG seriados de 12 derivaciones', 'biomarcadores cardiacos'], i === 1);
        if (!dar) s += S.t(sag, yA + 98, 'buscar isquemia/IM, valvulopatía, ICC', { a: 'middle', c: 'k m' });
        return s;
      },
      adimlar: D.map(d => ({ ad: d.ad, metin: d.metin }))
    });
  };

  /* ---------- 7) Geçici elektrot resmi ---------- */
  VIZ.kl03h_elektrot = el => {
    const D = dallar(el);
    return SEKIL.cizim(el, {
      baslik: 'Electrodos de estimulación temporal', giris: 'Toque los números para ver el nombre y la función de cada parte.',
      gorunumler: [{ ad: 'Electrodo temporal en el ventrículo derecho', resim: '../img/klinik/03h-elektrot.webp', en: 1024, boy: 1121,
        noktalar: [ [329, 381], [519, 751], [585, 1061]].map(([x, y], i) => ({ x, y, ...D[i] })) },
        { ad: 'Parches de estimulación transcutánea', resim: '../img/klinik/03h-transkutan.webp', en: 1024, boy: 683,
          noktalar: [[343, 302], [722, 302], [276, 252], [511, 646]].map(([x, y], i) => ({ x, y, ...D[i + 3] })) }]
    });
  };

  /* ---------- 8) Uyarım modları: EKG ve jeneratör olayları ---------- */
  VIZ.kl03h_mod = el => {
    const D = dallar(el);
    const senaryo = [
      { // asenkron: sabit aralık, kendi vurular algılanmaz
        olay: [{ t: 0.4, tip: 's' }, { t: 0.42, tip: 'g' }, { t: 0.95, tip: 'p' }, { t: 1.1, tip: 'n' }, { t: 1.4, tip: 's' }, { t: 1.42, tip: 'g' }, { t: 2.1, tip: 'p' }, { t: 2.25, tip: 'n' }, { t: 2.4, tip: 's' }, { t: 2.42, tip: 'g' }, { t: 3.4, tip: 's' }, { t: 3.42, tip: 'g' }],
        uyari: [0.4, 1.4, 2.4, 3.4], alg: [], bask: [], not: 'Intervalo fijo: no se tiene en cuenta el QRS propio'
      },
      { // talep: algılanan QRS sıradaki uyarıyı baskılar
        olay: [{ t: 0.3, tip: 's' }, { t: 0.32, tip: 'g' }, { t: 0.85, tip: 'p' }, { t: 1.0, tip: 'n' }, { t: 1.3, tip: 's', hayal: true, renk: 'muted' }, { t: 1.65, tip: 'p' }, { t: 1.8, tip: 'n' }, { t: 2.8, tip: 's' }, { t: 2.82, tip: 'g' }, { t: 3.8, tip: 's' }, { t: 3.82, tip: 'g' }],
        uyari: [0.3, 2.8, 3.8], alg: [1.0, 1.8], bask: [1.3, 2.0], not: 'QRS detectado → se inhibe el siguiente impulso'
      },
      { // AV ardışık
        olay: [0.3, 1.3, 2.3, 3.3].flatMap(a => [{ t: a, tip: 's', renk: 'basic' }, { t: a + 0.03, tip: 'p' }, { t: a + 0.18, tip: 's' }, { t: a + 0.2, tip: 'g' }]),
        uyari: [0.3, 0.48, 1.3, 1.48, 2.3, 2.48, 3.3, 3.48], alg: [], bask: [], not: 'Aurícula → retraso → ventrículo'
      }
    ];
    return SEKIL.sahne(el, {
      baslik: 'Modos de estimulación: ECG y eventos del generador', vb: [640, 260], vbDar: [360, 290], hareket: true, sure: 4,
      secenek: { id: 'm', ad: 'Modo', liste: D.map((d, i) => ({ d: String(i), ad: d.ad })) },
      ciz: (S, t, p) => {
        const m = +p.m, C = senaryo[m], dar = S.dar;
        const o = { x: dar ? 20 : 96, y: dar ? 120 : 116, w: dar ? 330 : 528, h: 72, t0: dar ? 0.2 : 0, t1: dar ? 3.2 : 4, olay: C.olay };
        let s = kagit(S, o) + ekg(S, o) + imlec(S, o, t);
        if (!dar) s += S.t(10, o.y - 40, 'ECG', { c: 'k b' });
        const ym = dar ? 206 : 200;
        s += S.cizgi([ [o.x, ym], [o.x + o.w, ym]], { renk: 'line' }) + S.t(dar ? o.x : 10, dar ? ym - 30 : ym + 5, 'Generador', { c: 'k b' });
        const ic = tt => tt >= o.t0 && tt <= o.t1;
        C.uyari.filter(ic).forEach((u, i) => { const x = tx(o, u); s += `<path d="M${f1(x)} ${ym - 14} L${f1(x + 7)} ${ym} L${f1(x - 7)} ${ym} Z" style="fill:${S.renk(m === 2 && i % 2 === 0 ? 'basic' : 'clin')}"/>`; });
        C.alg.filter(ic).forEach(u => { const x = tx(o, u); s += S.daire(x, ym, 7, { dolgu: 'paper', renk: 'accent', w: 2.4 }) + S.t(x, ym + 24, 'detectado', { a: 'middle', c: 'k', renk: 'accent' }); });
        C.bask.filter(ic).forEach(u => { const x = tx(o, u); s += S.cizgi([ [x - 7, ym - 7], [x + 7, ym + 7]], { renk: 'crit', w: 2.4 }) + S.cizgi([ [x + 7, ym - 7], [x - 7, ym + 7]], { renk: 'crit', w: 2.4 }); });
        if (m === 0) { const a = tx(o, 0.4), b = tx(o, 1.4); s += S.ok([ [a, o.y - o.h * 1.18], [b, o.y - o.h * 1.18]], { renk: 'clin', cift: true, w: 1.8 }); }
        if (m === 1) { const x = tx(o, 1.3); s += hale(S.t(x + 6, o.y - o.h * 1.0, 'inhibido', { c: 'k b', renk: 'crit' })); }
        if (m === 2) { const a = tx(o, 0.3), b = tx(o, 0.48); s += S.cizgi([ [a, o.y + 22], [b, o.y + 22]], { renk: 'clin', w: 2 }) + hale(S.t(b + 6, o.y + 27, 'Retraso AV 150–200 ms', { c: 'k b', renk: 'clin' })); }
        s += hale(S.t(o.x + o.w, dar ? 278 : 248, C.not, { a: 'end', c: 'k b' }));
        if (!dar) s += S.t(10, 248, m === 2 ? '▲ azul: impulso auricular · rojo: ventricular' : '▲ impulso', { c: 'k m' });
        return s;
      },
      metin: p => D[p.m].metin
    });
  };

  /* ---------- 9) Pil kodu: VVI ve DDD kalpte ---------- */
  VIZ.kl03h_kod = el => {
    const D = dallar(el);
    const RV = [ [67, -18], [66, 20], [64, 60], [72, 98], [84, 142], [96, 188], [99, 204]];
    const RA = [ [60, -18], [59, 20], [60, 58], [70, 72], [84, 64], [89, 50]];
    return SEKIL.sahne(el, {
      baslik: 'VVI y DDD: cavidad estimulada, cavidad detectada y respuesta', vb: [640, 320], vbDar: [360, 640], hareket: true, sure: 6,
      secenek: { id: 'k', ad: 'Posición del código', liste: D.map((d, i) => ({ d: String(i), ad: `${i + 1} · ${d.ad}` })) },
      ciz: (S, t, p) => {
        const k = +p.k, dar = S.dar;
        let s = '';
        ['VVI', 'DDD'].forEach((kod, j) => {
          const ox = dar ? 0 : j * 320, oy = dar ? j * 320 : 0;
          const hx = ox + 128, hy = oy + 66, hs = 0.9, L = yerel(hx, hy, hs);
          const gx = ox + 14, gy = oy + 120, gw = 84, gh = 60;
          const harf = (kod + '––').split('');
          s += S.t(ox + 14, oy + 32, kod, { c: 'b' });
          harf.forEach((h, i) => {
            const on = i === k, x = ox + 74 + i * 34;
            s += S.kutu(x, oy + 10, 30, 30, { r: 6, renk: on ? 'accent' : 'line', dolgu: on ? 'accent-soft' : 'paper' }) + S.t(x + 15, oy + 31, h, { a: 'middle', c: on ? 'b' : 'b m' });
          });
          // Jeneratör (titanyum gövde + başlık)
          const parla = k >= 3;
          s += `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="24" style="fill:${S.renk(parla ? 'accent-soft' : 'chip')};stroke:${S.renk(parla ? 'accent' : 'muted')};stroke-width:2"/>`
            + `<rect x="${gx + gw - 30}" y="${gy - 10}" width="30" height="20" rx="6" style="fill:${S.renk('paper')};stroke:${S.renk('muted')};stroke-width:1.4"/>`;
          s += S.t(gx + gw / 2 - 8, gy + gh + 20, 'generador', { a: 'middle', c: 'k m' });
          s += kalp(S, hx, hy, hs);
          const tel = (pts, renk) => { const g = [ [gx + gw - 15, gy - 10], [gx + gw + 12, gy - 22], L(pts[0][0] - 14, pts[0][1] - 8)].concat(pts.map(q => L(...q))); return { g, s: yol(S, puruz(g), { renk, w: 3 }) }; };
          const teller = [tel(RV, 'ink')];
          if (j === 1) teller.unshift(tel(RA, 'ink'));
          teller.forEach(q => { s += q.s; });
          const uclar = (j === 1 ? [RA, RV] : [RV]).map(q => L(...q[q.length - 1]));
          if (k === 0) uclar.forEach(([x, y]) => { s += yildiz(S, x, y, 9 + 4 * Math.abs(Math.sin(t * 3)), 'warn'); });
          if (k === 1) {
            uclar.forEach(([x, y]) => { for (let r = 1; r <= 3; r++) { const rr = ((t * 14 + r * 8) % 24) + 6; s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rr)}" style="fill:none;stroke:${S.renk('basic')};stroke-width:1.8;opacity:${f1(1 - rr / 30)}"/>`; } });
            teller.forEach(q => { s += S.akis(q.g, t, { renk: 'basic', n: 4, hiz: 0.25, ters: true, r: 3.6 }); });
          }
          if (k === 2) {
            s += S.rozet(gx + gw / 2, gy + gh / 2, j ? 'T + I' : 'I', { dolgu: 'accent-soft', renk: 'accent' });
            if (j === 1) { const [a, b] = uclar; s += S.ok([ [a[0] + 8, a[1]], [a[0] + 48, a[1] + 40], [b[0] + 8, b[1] - 12]], { renk: 'accent', kesik: true, w: 2 }) + hale(S.t(a[0] + 50, a[1] + 34, ['Detec. A →', 'Disparo V'], { c: 'k b', renk: 'accent', lh: 15 })); }
            else { const [b] = uclar; s += hale(S.t(b[0] + 14, b[1] - 34, ['Detec. V →', 'impulso inhibido'], { c: 'k b', renk: 'accent', lh: 15 })); }
          }
          if (k === 3) { for (let r = 1; r <= 3; r++) s += `<path d="M${gx - 4 - r * 6} ${gy + 12 - r * 4} q${-6} ${18 + r * 4} 0 ${36 + r * 8}" style="fill:none;stroke:${S.renk('accent')};stroke-width:2;opacity:${f1(0.4 + 0.2 * Math.sin(t * 4 + r))}"/>`; }
          if (k >= 3) s += hale(S.t(gx + gw / 2 - 8, gy + gh + 40, '– no se escribe', { a: 'middle', c: 'k b', renk: 'accent' }));
        });
        return s;
      },
      metin: p => D[p.k].metin
    });
  };

  /* ---------- 10) Pil denetimi: EKG + arter basıncı ---------- */
  VIZ.kl03h_izlem = el => {
    const D = dallar(el);
    const aralik = 60 / 72;
    const pil = (yakala = () => true) => {
      const olay = [], nabiz = [];
      for (let i = 0, u = 0.3; u < 4.2; i++, u += aralik) { olay.push({ t: u, tip: 's' }); if (yakala(i)) { olay.push({ t: u + 0.02, tip: 'g' }); nabiz.push(u + 0.2); } }
      return { olay, nabiz };
    };
    const kendi = () => { const olay = [], nabiz = []; for (let u = 0.25; u < 4.2; u += 0.62) { olay.push({ t: u - 0.15, tip: 'p' }, { t: u, tip: 'n' }); nabiz.push(u + 0.18); } return { olay, nabiz }; };
    const senaryo = [pil(), kendi(), pil(i => i !== 2)];
    const nabizY = (tt, list) => { let a = 0.18; for (const n of list) { const d = tt - n; if (d < 0 || d > 1.4) continue; a += d < 0.1 ? 0.72 * Math.sin(Math.PI / 2 * d / 0.1) : 0.72 * Math.exp(-(d - 0.1) / 0.32) + 0.07 * G(d, 0.33, 0.025); } return a; };
    return SEKIL.sahne(el, {
      baslik: 'Espícula, QRS y pulso arterial', vb: [640, 300], vbDar: [360, 340], hareket: true, sure: 4,
      secenek: { id: 'b', ad: 'Hallazgo', liste: D.map((d, i) => ({ d: String(i), ad: d.ad })) },
      ciz: (S, t, p) => {
        const b = +p.b, C = senaryo[b], dar = S.dar;
        const o = { x: dar ? 20 : 80, y: dar ? 112 : 108, w: dar ? 330 : 540, h: 66, t0: 0, t1: dar ? 3 : 4, olay: C.olay };
        const a = { ...o, y: dar ? 262 : 240, h: 70 };
        let s = kagit(S, o) + ekg(S, o);
        // arter dalgası
        const pts = []; for (let i = 0; i <= 300; i++) { const tt = a.t0 + (a.t1 - a.t0) * i / 300; pts.push([tx(a, tt), a.y - nabizY(tt, C.nabiz) * a.h]); }
        s += `<rect x="${a.x}" y="${a.y - a.h * 1.05}" width="${a.w}" height="${a.h * 1.15}" rx="6" style="fill:${S.renk('crit-soft')};opacity:.22"/>` + S.cizgi(pts, { renk: 'crit', w: 2 });
        s += imlec(S, o, t) + imlec(S, a, t, tt => a.y - nabizY(tt, C.nabiz) * a.h);
        s += S.t(dar ? o.x : 10, dar ? o.y - o.h * 1.3 : o.y - 30, 'ECG', { c: 'k b' }) + S.t(dar ? a.x : 10, dar ? a.y - a.h * 1.12 : a.y - 30, 'Arteria', { c: 'k b', renk: 'crit' });
        const spikes = C.olay.filter(e => e.tip === 's' && e.t <= o.t1);
        if (b === 0 && spikes.length > 1) { const x1 = tx(o, spikes[0].t), x2 = tx(o, spikes[1].t); s += S.ok([ [x1, o.y + 24], [x2, o.y + 24]], { renk: 'clin', cift: true, w: 1.8 }) + hale(S.t((x1 + x2) / 2, o.y + 42, 'Frec. progr.', { a: 'middle', c: 'k b', renk: 'clin' })); }
        if (b === 1) s += hale(S.t(o.x + o.w, o.y + 34, 'sin espícula: detección correcta', { a: 'end', c: 'k b', renk: 'accent' }));
        if (b === 2) spikes.forEach((e, i) => {
          const x = tx(o, e.t), ok = i !== 2;
          s += S.cizgi([ [x, o.y + 10], [x, a.y - a.h * 0.95]], { renk: ok ? 'accent' : 'crit', w: 1.4, kesik: true });
          s += hale(S.t(x + 4, (o.y + a.y) / 2 - 24, ok ? '✓' : '✗', { c: 'b', renk: ok ? 'accent' : 'crit' }));
          if (!ok) s += hale(S.t(x + 10, a.y - a.h * 0.55, dar ? ['sin QRS', 'sin pulso'] : 'sin QRS · sin pulso', { c: 'k b', renk: 'crit', lh: 16 }));
        });
        return s;
      },
      metin: p => D[p.b].metin
    });
  };

  /* ---------- 11) Geçici pil arızası: jeneratörden endokarta ---------- */
  VIZ.kl03h_ariza_res = el => {
    const D = dallar(el);
    return SEKIL.cizim(el, {
      baslik: 'Sistema de marcapasos transvenoso temporal', giris: D[0].metin,
      gorunumler: [{ ad: 'Sistema de marcapasos transvenoso temporal', resim: '../img/klinik/03h-gecici-pil.webp', en: 1024, boy: 683,
        noktalar: [[182, 103], [141, 308], [219, 308], [297, 308], [149, 210], [267, 210], [580, 144], [711, 622]]
          .map(([x, y], i) => ({ x, y, ...D[i] })) }]
    });
  };

  VIZ.kl03h_ariza = el => {
    const D = dallar(el);
    const RV = [ [67, -18], [66, 20], [64, 60], [72, 98], [84, 142], [96, 188], [99, 204]];
    const kopuk = [ [67, -18], [66, 20], [64, 60], [72, 98], [82, 136], [88, 166], [90, 178]];
    const ciz = (S, i, t) => {
      const dar = S.dar;
      const J = dar ? { x: 14, y: 30, w: 150, h: 196 } : { x: 24, y: 30, w: 170, h: 206 };
      const hx = dar ? 120 : 360, hy = dar ? 262 : 40, hs = dar ? 0.98 : 1.04, L = yerel(hx, hy, hs);
      const ilerle = i === 1 ? Math.min(1, (t % 7) / 3.5) : 0;
      const tel = RV.map((q, k) => [S.lerp(kopuk[k][0], q[0], ilerle), S.lerp(kopuk[k][1], q[1], ilerle)]);
      const temas = ilerle >= 1;
      let s = '';
      // Kablo: jeneratör uçlarından SVC'ye
      const p1 = [J.x + J.w * 0.35, J.y], p2 = [J.x + J.w * 0.65, J.y];
      const kab = dar ? [p2, [p2[0] + 20, 12], [300, 16], [330, 120], [L(67, -40)[0] + 30, L(67, -40)[1]], L(67, -18)] : [p2, [p2[0] + 30, 10], [300, 8], L(67, -40), L(67, -18)];
      s += yol(S, puruz([p1, [p1[0] + 10, J.y - 16], [p2[0], J.y - 18]]), { renk: 'ink', w: 2.4 }) + yol(S, puruz(kab), { renk: 'ink', w: 3 });
      s += kalp(S, hx, hy, hs, yol(S, puruz(tel), { renk: 'ink', w: 2.6 }) + `<circle cx="${f1(tel[tel.length - 1][0])}" cy="${f1(tel[tel.length - 1][1])}" r="3.4" vector-effect="non-scaling-stroke" style="fill:${S.renk('muted')};stroke:${S.renk('ink')}"/>`);
      // Jeneratör gövdesi
      s += `<rect x="${J.x}" y="${J.y}" width="${J.w}" height="${J.h}" rx="16" style="fill:${S.renk('chip')};stroke:${S.renk('ink')};stroke-width:2"/>`;
      s += `<rect x="${J.x + 14}" y="${J.y + 14}" width="${J.w - 28}" height="32" rx="6" style="fill:${S.renk('paper')};stroke:${S.renk('line')}"/>` + S.t(J.x + J.w / 2, J.y + 36, i === 1 ? 'ASÍNCRONO' : 'A DEMANDA', { a: 'middle', c: 'k b', renk: i === 1 ? 'accent' : 'ink' });
      const kadran = (cx, cy, aci, ad, on) => {
        const r = dar ? 17 : 20, a = (aci - 90) * Math.PI / 180;
        return S.daire(cx, cy, r, { dolgu: 'paper', renk: on ? 'accent' : 'muted', w: on ? 2.6 : 1.6 }) + S.cizgi([ [cx, cy], [cx + r * 0.8 * Math.cos(a), cy + r * 0.8 * Math.sin(a)]], { renk: on ? 'accent' : 'ink', w: 2.4 }) + S.t(cx, cy + r + 18, ad, { a: 'middle', c: 'k' });
      };
      const ky = J.y + 84, kx = [J.x + J.w * 0.2, J.x + J.w * 0.5, J.x + J.w * 0.8];
      s += kadran(kx[0], ky, 0, 'frec.', false) + kadran(kx[1], ky, i === 1 ? 130 : 10, 'mA', i === 1) + kadran(kx[2], ky, i === 1 ? -130 : 20, 'sens.', i === 1);
      if (i === 1) s += hale(S.t(kx[1], ky - 26, 'máx.', { a: 'middle', c: 'k b', renk: 'accent' }));
      // Uyarı ışığı ve batarya
      const faz = (t % 0.83) / 0.83, ly = J.y + J.h - 34;
      s += `<circle cx="${J.x + 28}" cy="${ly}" r="8" style="fill:${S.renk(faz < 0.18 ? 'warn' : 'line')};stroke:${S.renk('ink')};stroke-width:1.2"/>` + S.t(J.x + 42, ly + 5, 'impulso', { c: 'k' });
      const bx = J.x + J.w - 56;
      s += `<rect x="${bx}" y="${ly - 9}" width="38" height="18" rx="3" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:1.4"/><rect x="${bx + 38}" y="${ly - 4}" width="4" height="8" style="fill:${S.renk('ink')}"/>`;
      for (let b = 0; b < 3; b++) s += `<rect x="${bx + 4 + b * 11}" y="${ly - 5}" width="8" height="10" style="fill:${S.renk('ok')}"/>`;
      // Uçlar (bağlantı noktaları)
      [p1, p2].forEach((q, k) => { s += S.daire(q[0], q[1], 6, { dolgu: k ? 'crit' : 'ink', renk: 'paper', w: 1.4 }); });
      const halka = (x, y, r) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" style="fill:none;stroke:${S.renk('crit')};stroke-width:2.6;stroke-dasharray:6 4"/>`;
      // EKG şeridi
      const o = dar ? { x: 16, y: 560, w: 334, h: 40, t0: 0, t1: 3 } : { x: 24, y: 300, w: 300, h: 36, t0: 0, t1: 3 };
      o.olay = [];
      for (let u = 0.25; u < 3; u += 0.83) { o.olay.push({ t: u, tip: 's' }); if (i === 1 && temas) o.olay.push({ t: u + 0.02, tip: 'g' }); }
      s += kagit(S, o) + ekg(S, o) + S.t(o.x, o.y - o.h * 1.35, i === 1 && temas ? 'ECG: cada espícula va seguida de QRS' : 'ECG: hay espícula, sin QRS', { c: 'k b', renk: i === 1 && temas ? 'accent' : 'crit' });
      const uc = L(...tel[tel.length - 1]);
      if (i === 0) {
        s += halka(p1[0] / 2 + p2[0] / 2, J.y, 30) + halka(bx + 20, ly, 26) + halka(J.x + 28, ly, 16);
        s += S.rozet(dar ? 290 : 560, dar ? 248 : 26, 'FiO₂ 100%', { dolgu: 'warn-soft', renk: 'warn', w: 96 });
      }
      if (i === 1) {
        s += halka(uc[0], uc[1], 18) + hale(S.t(uc[0] + 22, uc[1] + (dar ? -26 : 6), temas ? 'contacto con el endocardio' : 'avanzar despacio', { c: 'k b', renk: temas ? 'accent' : 'clin' }));
      }
      if (i === 2) {
        s += halka(uc[0], uc[1], 18);
        const pad = (x, y) => `<rect x="${x}" y="${y}" width="34" height="58" rx="10" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:2"/><rect x="${x + 7}" y="${y + 8}" width="20" height="42" rx="6" style="fill:${S.renk('paper')};opacity:.6"/>`;
        const [ax, ay] = L(-30, 120), [bx2, by2] = L(196, 120);
        s += pad(ax - 17, ay - 29) + pad(bx2 - 17, by2 - 29) + hale(S.t(ax, ay + 50, 'transcutáneo', { a: 'middle', c: 'k b', renk: 'warn' }));
        const rx = dar ? 270 : 560, ry = dar ? 46 : 22;
        ['atropina', 'isoprenalina', 'adrenalina'].forEach((d, k) => { s += S.rozet(rx, ry + k * 30, d, { dolgu: 'clin-soft', renk: 'clin', w: 118 }); });
        s += S.rozet(rx, ry + 94, 'insuficiente → RCP', { dolgu: 'crit-soft', renk: 'crit', w: 130 });
      }
      return s;
    };
    return SEKIL.adim(el, {
      baslik: 'Recuperar la captura en el marcapasos temporal', vb: [640, 340], vbDar: [360, 610], oto: false, hareket: true,
      adimlar: D.map((d, i) => ({ ad: d.ad, metin: d.metin, ciz: (S, t) => ciz(S, i, t) }))
    });
  };
})();
