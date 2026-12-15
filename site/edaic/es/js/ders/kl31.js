/* Klinik 31 · Robotik cerrahide anestezi — şekiller (K8 C2 s. 676–689) */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const K = (s) => ` [[K8 C2 s. ${s}]]`;
  const n1 = (v) => (Math.round(v * 10) / 10).toString();
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const AD = { basic: 'c-basic', clin: 'c-clin' };
  /* renk karışımı: c renginin p yüzdesi, b zemini (varsayılan kâğıt) */
  const C = (c, p, b) => `color-mix(in srgb, var(--${AD[c] || c}) ${p}%, ${b || 'var(--paper)'})`;
  const KOYU = 'var(--ink)';
  /* dolgu tonları: iki temada da koyu kalan doku, kemik ve boşluk */
  const KARA = 'color-mix(in srgb, var(--c-basic) 40%, black)', KEMIK = 'color-mix(in srgb, color-mix(in srgb, white 80%, var(--warn)) 82%, var(--paper))', BOSLUK = 'color-mix(in srgb, black 84%, var(--crit))';
  const P = (d, o = {}) => `<path d="${d}" style="fill:${o.f || 'none'};stroke:${o.s || 'none'};stroke-width:${o.w || 1.6};stroke-linecap:${o.uc || 'round'};stroke-linejoin:round${o.o != null ? `;opacity:${n1(o.o * 10) / 10}` : ''}${o.k ? `;stroke-dasharray:${o.k}` : ''}"${o.x || ''}/>`;
  const E = (x, y, rx, ry, o = {}) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(Math.max(0, rx))}" ry="${n1(Math.max(0, ry))}" style="fill:${o.f || 'none'};stroke:${o.s || 'none'};stroke-width:${o.w || 1.6}${o.o != null ? `;opacity:${o.o}` : ''}${o.k ? `;stroke-dasharray:${o.k}` : ''}"${o.x || ''}/>`;
  const G = (tr, body) => `<g transform="${tr}">${body}</g>`;
  const D = (pts) => 'M' + pts.map((p) => n1(p[0]) + ' ' + n1(p[1])).join('L');
  /* Catmull-Rom: az noktadan yumuşak yol */
  const yol = (p, n = 10) => {
    const r = [];
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c;
      for (let k = 0; k < n; k++) {
        const t = k / n, q = (j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
        r.push([q(0), q(1)]);
      }
    }
    r.push(p[p.length - 1]);
    return r;
  };
  /* damar ağı: iki kenarlı borular birleşik görünür; liste [{p, w}] */
  const damar = (L, c, o = {}) => {
    const uc = o.uc || 'butt';
    return L.map((v) => P(D(v.p), { s: C(c, 75, KOYU), w: v.w, uc })).join('')
      + L.map((v) => P(D(v.p), { s: C(c, o.ic || 45), w: Math.max(1, v.w - (o.duvar || 3)), uc })).join('')
      + (o.ic && o.ic < 30 ? '' : L.map((v) => P(D(v.p), { s: C(c, 18), w: v.w * 0.16, uc, o: 0.8 })).join(''));
  };
  /* metal silindir parça ve eklem */
  const parca = (a, b, w, c = 'ink') => P(D([a, b]), { s: C(c, 62), w }) + P(D([a, b]), { s: C(c, 16), w: w - 3 }) + P(D([a, b]), { s: 'var(--paper)', w: w * 0.2, o: 0.75 });
  const eklem = (p, r) => E(p[0], p[1], r, r, { f: C('clin', 30), s: C('clin', 80, KOYU), w: 2 }) + E(p[0], p[1], r * 0.45, r * 0.45, { f: C('ink', 30), s: C('ink', 70), w: 1 });
  const mil = (a, b, w = 6) => P(D([a, b]), { s: C('ink', 75), w, uc: 'butt' }) + P(D([a, b]), { s: C('ink', 30), w: w - 2.4, uc: 'butt' });
  const robotKol = (pts, w) => pts.slice(1).map((p, i) => parca(pts[i], p, w - i * 3)).join('') + pts.slice(0, -1).map((p, i) => eklem(p, (w - i * 3) * 0.62)).join('');
  const trokar = (p, aci, c = 'basic') => G(`translate(${n1(p[0])} ${n1(p[1])}) rotate(${n1(aci)})`, P('M-10 -32L10 -32L7 -16L4.5 -15L4.5 20L-4.5 20L-4.5 -15L-7 -16Z', { f: C(c, 40), s: C(c, 85, KOYU), w: 1.6 }) + P('M-10 -27L10 -27', { s: C(c, 85, KOYU), w: 1.2 }));
  const agiz = (p, aci) => G(`translate(${n1(p[0])} ${n1(p[1])}) rotate(${n1(aci)})`, E(0, 0, 4, 4, { f: C('clin', 40), s: C('ink', 75) }) + P('M-3 3C-9 10 -7 17 -2 23L0 10Z', { f: C('ink', 45), s: C('ink', 80), w: 1 }) + P('M3 3C9 10 7 17 2 23L0 10Z', { f: C('ink', 45), s: C('ink', 80), w: 1 }));
  /* akciğer: birim kutu 100×145; sag = hastanın sağı (üç lob), sol = kalp çentikli */
  const akciger = (id, x, y, w, h, yan, o = {}) => {
    const sag = yan === 'sag';
    const d = sag ? 'M62 4C40 2 18 30 10 70C4 100 1 124 4 144C24 126 62 124 92 140C95 120 88 100 90 80C92 55 88 10 62 4Z' : 'M38 4C60 2 82 30 90 70C96 100 99 124 96 144C78 126 46 124 20 138C18 126 32 118 29 104C25 90 11 88 10 72C9 45 12 10 38 4Z';
    const yarik = sag ? 'M9 84C36 94 62 108 80 133M16 64C40 68 66 70 90 70' : 'M20 40C48 60 74 94 88 130';
    const brons = sag ? 'M90 62C76 62 66 52 56 34M76 60C62 66 46 72 34 90M66 64C62 84 62 100 58 116M56 34C50 28 46 26 42 28M46 76C38 76 30 76 24 80' : 'M10 62C24 62 34 52 44 34M24 60C40 66 54 74 66 92M34 64C42 82 50 100 56 116M44 34C50 28 54 26 58 28M56 78C64 78 70 80 76 84';
    const renk = o.sonuk ? C('crit', 48, KARA) : C('crit', o.ton || 26);
    const ne = ` vector-effect="non-scaling-stroke"`;
    return `<defs><clipPath id="kl31-${id}"><path d="${d}"/></clipPath></defs>`
      + G(`translate(${n1(x)} ${n1(y)}) scale(${(w / 100).toFixed(3)} ${(h / 145).toFixed(3)})`,
        P(d, { f: renk, s: C('crit', 60, KOYU), w: 2, x: ne })
        + (o.atel ? `<g clip-path="url(#kl31-${id})">` + P(`M-5 ${n1(146 - o.atel)}C25 ${n1(134 - o.atel)} 70 ${n1(134 - o.atel)} 105 ${n1(146 - o.atel)}L105 150L-5 150Z`, { f: C('crit', 60, KARA), o: 0.75 }) + '</g>' : '')
        + P(brons, { s: C('ink', 30), w: 2, x: ne }) + P(yarik, { s: C('crit', 55, KOYU), w: 1.3, x: ne }));
  };
  /* dört odacıklı kalp kesiti; birim 100×112. o.sag: sağ odacık genişliği, o.delik: septal defekt */
  const kalp = (x, y, w, o = {}) => {
    const k = w / 100, g = o.sag || 1;
    const V = (d, c) => P(d, { f: C(c, 45), s: C(c, 80, KOYU), w: 1.5 });
    return G(`translate(${n1(x)} ${n1(y)}) scale(${k.toFixed(3)})`,
      P('M50 12C30 2 6 16 6 46C6 68 30 86 62 108C74 114 86 106 92 86C102 56 96 22 74 13C66 9 58 9 50 12Z', { f: C('crit', 62, KARA), s: C('crit', 70, KOYU), w: 2 })
      + G(g === 1 ? '' : `translate(46 50) scale(${g}) translate(-46 -50)`, V('M18 28C26 16 43 19 44 34L44 47C36 53 20 52 16 44C13 38 14 32 18 28Z', 'basic') + V('M19 57C30 61 40 59 46 56L65 97C48 90 25 74 19 57Z', 'basic'))
      + V('M54 31C60 18 80 20 84 32C87 43 80 48 70 49L54 47Z', 'crit') + V('M56 56C66 59 80 57 87 54C91 70 85 90 75 97C68 85 61 70 56 56Z', 'crit')
      + P('M16 54L46 52M54 52L88 51', { s: C('warn', 35), w: 2.4 })
      + (o.delik ? P('M42 40L56 40', { s: C('basic', 45), w: 6, uc: 'butt' }) : ''));
  };
  const beyin = (x, y, w, c = 'basic') => G(`translate(${n1(x)} ${n1(y)}) scale(${(w / 120).toFixed(3)})`,
    P('M66 66C70 78 72 88 74 100L86 100C83 86 82 76 80 64Z', { f: C('warn', 30), s: C('ink', 60) })
    + P('M78 66C92 58 110 62 107 75C102 88 82 86 77 77Z', { f: C('crit', 28), s: C('ink', 60) }) + P('M82 72C90 69 98 69 104 73M82 78C90 76 97 77 102 80', { s: C('ink', 45), w: 1 })
    + P('M14 52C6 34 20 14 42 10C58 0 88 4 100 20C116 28 118 52 104 62C96 70 84 66 78 64C66 72 48 74 40 66C28 68 16 64 14 52Z', { f: C('crit', 18), s: C('ink', 65), w: 2 })
    + P('M24 46C30 38 24 30 34 24M40 60C36 50 46 46 42 36C40 28 50 26 50 16M58 66C54 54 64 52 62 40C60 30 70 30 68 14M38 52C56 50 70 56 88 50M82 60C80 48 92 46 86 34C84 26 92 24 90 18M100 56C96 46 106 44 102 34M22 56C28 58 32 56 36 58', { s: C('ink', 48), w: 1.5 }));
  const mide = (x, y, w) => G(`translate(${n1(x)} ${n1(y)}) scale(${(w / 90).toFixed(3)})`, P('M28 -14L38 -14C38 8 44 12 56 7C78 0 92 16 86 38C80 62 50 72 24 62C14 58 8 60 4 66L-2 56C6 47 18 52 28 49C42 44 32 24 28 -14Z', { f: C('crit', 34), s: C('crit', 65, KOYU), w: 2 }) + P('M72 18C74 34 58 50 38 54M62 20C60 34 52 42 40 46', { s: C('crit', 55, KOYU), w: 1.2 }));
  const bagirsak = (x, y, w, h, n = 3) => { let s = ''; const p = []; for (let i = 0; i <= n * 2 + 1; i++) p.push([x + (w * i) / (n * 2 + 1), y + (i % 2 ? h * 0.78 : h * 0.2)]); const q = yol(p); s += P(D(q), { s: C('crit', 60, KOYU), w: 19 }) + P(D(q), { s: C('crit', 30), w: 16 }) + P(D(q), { s: C('crit', 50), w: 16, k: '1.5 9', uc: 'butt', o: 0.6 }); return s; };
  const gaz = (S, kutu, t, n, c = 'warn') => { let s = ''; for (let i = 0; i < n; i++) { const a = i * 2.4, r = Math.sqrt((i + 0.5) / n) * 0.92, x = kutu[0] + kutu[2] * (0.5 + 0.5 * r * Math.cos(a + (t || 0) * 0.12)), y = kutu[1] + kutu[3] * (0.5 + 0.5 * r * Math.sin(a + (t || 0) * 0.12)); s += E(x, y, 3, 3, { f: C(c, 65), s: 'var(--paper)', w: 0.8 }); } return s; };
  /* kadranlı basınç göstergesi (sayısız) */
  const kadran = (S, x, y, r, u, ad) => {
    const N = (a, q) => [x + q * Math.cos(a), y + q * Math.sin(a)], A0 = Math.PI * 0.8, A = (v) => A0 + v * Math.PI * 1.4;
    const yay = (a, b, c) => { const p = []; for (let i = 0; i <= 12; i++) p.push(N(A(a + (b - a) * i / 12), r * 0.78)); return P(D(p), { s: c, w: r * 0.16, uc: 'butt' }); };
    let s = E(x, y, r, r, { f: C('ink', 10), s: C('ink', 60), w: 3 }) + yay(0, 0.5, C('ok', 70)) + yay(0.5, 0.75, C('warn', 75)) + yay(0.75, 1, C('crit', 80));
    s += P(D([N(A(clamp(u, 0, 1)) + Math.PI, r * 0.18), N(A(clamp(u, 0, 1)), r * 0.72)]), { s: KOYU, w: 3 }) + E(x, y, r * 0.11, r * 0.11, { f: KOYU });
    return s + (ad ? S.t(x, y + r + 18, ad, { a: 'middle', c: 'k b' }) : '');
  };
  /* damar kesiti: kalın kaslı duvar, değişen lümen */
  const halka = (x, y, R, lumen, c) => { let s = E(x, y, R, R, { f: C(c, 45), s: C(c, 75, KOYU), w: 2 }); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; s += G(`translate(${n1(x + (R + lumen) / 2 * Math.cos(a))} ${n1(y + (R + lumen) / 2 * Math.sin(a))}) rotate(${i * 36 + 90})`, E(0, 0, 5, 1.8, { f: C(c, 85, KOYU) })); } return s + E(x, y, lumen, lumen, { f: C('crit', 12), s: C(c, 80, KOYU), w: 2 }); };
  /* sayı göstermeyen nitel kaydırıcılar */
  const nitel = (el) => el.querySelectorAll('.sk-rng > span').forEach((s) => { s.firstChild.textContent = s.firstChild.textContent.replace(/:\s*$/, ''); s.querySelector('b').hidden = true; });

  /* ---------- 1. Kuşbakışı salon (resim) ---------- */
  VIZ.kl31_ameliyathane = (el) => SEKIL.cizim(el, {
    baslik: 'Vista cenital del quirófano robótico',
    giris: 'Toque un número o un nombre. El cirujano se sienta separado del paciente; el anestesista está en la cabecera.' + K('678'),
    gorunumler: [{ ad: 'Vista cenital', resim: '../img/klinik/31-ameliyathane.webp', en: 1024, boy: 683, noktalar: [
      { x: 111, y: 488, ad: 'Consola del cirujano', metin: 'El cirujano recibe una imagen tridimensional desde dos monitores. Los dedos manejan las articulaciones de los instrumentos; los pedales, el electrocauterio, la cámara y la desactivación de los instrumentos.' + K('677') },
      { x: 542, y: 72, ad: 'Carro del paciente y cuatro brazos', metin: 'Cuatro brazos móviles llevan los instrumentos EndoWrist. ' + '[[K8 C2 s. 676]] Cuando el robot se coloca sobre el paciente, llegar a la vía venosa resulta muy difícil.' + K('682') },
      { x: 911, y: 181, ad: 'Carro de visión', metin: 'El resto del equipo sigue el procedimiento en tiempo real en esta pantalla.' + K('677') },
      { x: 202, y: 281, ad: 'Anestesista', metin: 'Está en la cabecera, junto a la máquina de anestesia. [[K8 C2 s. 678]] Se establecen los accesos vasculares antes de acoplar el robot.' + K('682') },
      { x: 460, y: 414, ad: 'Ayudante', metin: 'Se sitúa junto a la mesa, cerca del paciente.' + K('678') },
      { x: 686, y: 438, ad: 'Enfermera y mesa de instrumental', metin: 'Junto a la mesa de instrumental, a los pies del paciente.' + K('678') },
      { x: 423, y: 337, ad: 'Brazos fijados a los lados del tronco', metin: 'Los brazos se fijan a ambos lados del tronco. Por eso se colocan antes al menos dos catéteres intravenosos y, si se considera, una línea arterial.' + K('682') }
    ] }]
  });

  /* ---------- 2. Laparoskopik alet ve EndoWrist ---------- */
  const HAREKET = {
    ic: ['Adentro–afuera', 'El eje se desliza hacia delante y atrás por el punto de apoyo en la pared abdominal. Está presente en los dos instrumentos.'],
    yu: ['Arriba–abajo', 'El eje gira alrededor del punto de apoyo; al bajar la mano, la punta sube. Está presente en los dos instrumentos.'],
    ya: ['Lateral', 'El eje pivota hacia los lados alrededor del punto de apoyo. Está presente en los dos instrumentos.'],
    ro: ['Rotación', 'El instrumento gira sobre su propio eje. Está presente en los dos instrumentos.'],
    es: ['Muñeca: guiñada', 'La punta se flexiona a derecha e izquierda desde la articulación dentro del cuerpo. No existe en el instrumento laparoscópico.'],
    eg: ['Muñeca: cabeceo', 'La punta se flexiona hacia arriba y abajo desde la articulación dentro del cuerpo. No existe en el instrumento laparoscópico.'],
    ka: ['Prensión', 'La mandíbula se abre y se cierra. Se cuenta como uno de los siete grados del EndoWrist; en el instrumento laparoscópico se suma a los cuatro grados.']
  };
  const top3 = (...a) => a.reduce((r, [k, v]) => [r[0] + k * v[0], r[1] + k * v[1], r[2] + k * v[2]], [0, 0, 0]);
  const carp = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  function aletHesap(m, s, robot, Lin, Lout) {
    const rad = Math.PI / 180, v = { ic: 0, yu: 0, ya: 0, ro: 0, es: 0, eg: 0, ka: 14 };
    if (m === 'ic') v.ic = 24 * s; else if (m === 'yu') v.yu = 13 * s; else if (m === 'ya') v.ya = 24 * s; else if (m === 'ro') v.ro = 100 * s; else if (m === 'ka') v.ka = 17 + 15 * s; else if (robot) v[m] = 58 * s;
    const a = v.yu * rad, b = v.ya * rad, r = v.ro * rad, sn = Math.sin, cs = Math.cos;
    const d = [cs(b) * cs(a), sn(a), sn(b) * cs(a)], u0 = [-sn(a) * cs(b), cs(a), -sn(a) * sn(b)], v0 = carp(d, u0);
    const u = top3([cs(r), u0], [sn(r), v0]), w = carp(d, u);
    const bas = top3([-(Lout - v.ic), d]), uc = top3([Lin + v.ic, d]);
    const d1 = top3([cs(v.eg * rad), d], [sn(v.eg * rad), u]), u1 = top3([cs(v.eg * rad), u], [-sn(v.eg * rad), d]);
    const d2 = top3([cs(v.es * rad), d1], [sn(v.es * rad), w]);
    const e1 = robot ? top3([1, uc], [17, d1]) : uc, e2 = robot ? top3([1, e1], [13, d2]) : uc;
    const g = v.ka * rad, cene = (i) => top3([1, e2], [32 * cs(g), d2], [32 * sn(g) * i, u1]);
    return { d, u, bas, uc, e1, e2, c1: cene(1), c2: cene(-1), u1 };
  }
  VIZ.kl31_bilek = (el) => SEKIL.sahne(el, {
    vb: [640, 500], vbDar: [360, 590], hareket: true, baslik: 'Grados de libertad del instrumento laparoscópico y del instrumento EndoWrist',
    secenek: { id: 'm', ad: 'Movimiento', liste: Object.keys(HAREKET).map((d) => ({ d, ad: HAREKET[d][0] })) },
    param: [{ id: 'e', ad: 'Mano del cirujano', min: 0, max: 10, adim: 1, deger: 5, birim: 'mm' }],
    ciz: (S, t, p) => {
      const s = Math.sin(t * 1.7), bilek = p.m === 'es' || p.m === 'eg';
      const Lin = S.dar ? 108 : 185, Lout = S.dar ? 62 : 150, ox = S.dar ? 128 : 250;
      const serit = (oy, robot, baslik, alt) => {
        const J = (q) => [ox + q[0] + q[2] * 0.42, oy - q[1] + q[2] * 0.3];
        const A = aletHesap(p.m, s, robot, Lin, Lout), yok = bilek && !robot, N = [0, 0, 0];
        let r = '';
        /* hareket izi */
        if (!yok) { const iz = []; for (let i = -8; i <= 8; i++) iz.push(J(aletHesap(p.m, i / 8, robot, Lin, Lout).c1)); r += S.ok(iz, { renk: 'accent', w: 2, cift: true, kesik: true }); }
        r += mil(J(N), J(A.uc), 9);
        const cene = (c, i) => { const k = top3([4 * i, A.u1]); const a = J(top3([1, A.e2], [1, k])), b = J(top3([0.5, A.e2], [0.5, c], [3.5 * i, A.u1])); return P(D([J(A.e2), a, b, J(c)]) + 'Z', { f: C('ink', 45), s: C('ink', 85), w: 1.8 }); };
        if (robot) { r += mil(J(A.uc), J(A.e1), 9) + mil(J(A.e1), J(A.e2), 8); }
        r += cene(A.c1, 1) + cene(A.c2, -1);
        if (robot) r += eklem(J(A.uc), 6.5) + eklem(J(A.e1), 6); else r += E(...J(A.uc), 4, 4, { f: C('ink', 40), s: C('ink', 80) });
        /* karın duvarı */
        const Y = 58, Z = 40, yuz = (x1, x2, f) => P(D([[x1, Y, Z], [x2, Y, Z], [x2, -Y, Z], [x1, -Y, Z]].map(J)) + 'Z', { f, s: C('ink', 45), w: 1 });
        r += P(D([[-13, Y, -Z], [13, Y, -Z], [13, Y, Z], [-13, Y, Z]].map(J)) + 'Z', { f: C('warn', 30), s: C('ink', 45), w: 1 });
        r += yuz(-13, -9, C('warn', 45)) + yuz(-9, 2, C('warn', 22)) + yuz(2, 10, C('crit', 50)) + yuz(10, 13, C('crit', 22));
        r += P(D([[-13, Y, -Z], [-13, Y, Z], [-13, -Y, Z], [-13, -Y, -Z]].map(J)) + 'Z', { f: C('warn', 26), s: C('ink', 55), w: 1.6 });
        r += mil(J(A.bas), J(N), 9);
        const q = J(top3([-13 / A.d[0], A.d])), aci = Math.atan2(J(A.d)[1] - J(N)[1], J(A.d)[0] - J(N)[0]) * 180 / Math.PI;
        r += G(`translate(${n1(q[0])} ${n1(q[1])}) rotate(${n1(aci)})`, P('M3 -7L-18 -7L-30 -13L-38 -13L-38 13L-30 13L-18 7L3 7Z', { f: C('basic', 45), s: C('basic', 85, KOYU), w: 1.8 }));
        /* el ya da robot tarafı */
        const b = J(A.bas);
        r += G(`translate(${n1(b[0])} ${n1(b[1])}) rotate(${n1(aci)})`, robot
          ? P('M2 -15L-32 -15Q-38 -15 -38 -9L-38 13Q-38 17 -32 17L2 17Z', { f: C('ink', 16), s: C('ink', 70), w: 2 }) + [-28, -14].map((x) => E(x, -5, 5, 5, { f: C('clin', 35), s: C('clin', 80, KOYU) }) + E(x, 8, 5, 5, { f: C('clin', 35), s: C('clin', 80, KOYU) })).join('')
          : P('M2 -6L-12 -7L-22 6L-12 8L2 6Z', { f: C('ink', 45), s: C('ink', 80) }) + E(-27, 17, 8, 12, { s: C('ink', 80), w: 5 }) + E(-27, 17, 8, 12, { s: C('ink', 40), w: 2.4 }) + E(-8, 24, 8, 12, { s: C('ink', 80), w: 5 }) + E(-8, 24, 8, 12, { s: C('ink', 40), w: 2.4 }));
        r += S.t(12, oy - 78, baslik, { c: 'b' }) + S.t(S.dar ? 350 : 628, oy - 78, alt, { c: 'k m', a: 'end' });
        if (yok) r += S.rozet(J(A.uc)[0] + (S.dar ? 20 : 30), oy + 44, 'sin este movimiento', { dolgu: 'crit-soft', renk: 'crit' });
        return r;
      };
      let r = serit(S.dar ? 112 : 106, false, 'Instr. laparoscópico', '4 grados de libertad + prensión') + serit(S.dar ? 302 : 284, true, 'EndoWrist', '7 grados de libertad');
      /* hareket küçültme: aynı cetvelde el ve uç */
      const y0 = S.dar ? 400 : 378, satir = (y, x, kx, mm, ad, titrek, robot) => {
        let z = S.t(x, y + 4, ad, { c: 'b k' });
        const X0 = x + (S.dar ? 88 : 74), X = (v) => X0 + v * kx, yz = y + (robot ? 26 : 26);
        z += P(D([[X(0), yz + 26], [X(10), yz + 26]]), { s: C('ink', 60), w: 1.4 });
        for (let i = 0; i <= 10; i++) z += P(D([[X(i), yz + 26], [X(i), yz + (i % 5 ? 31 : 35)]]), { s: C('ink', 60), w: 1.2 });
        z += [0, 5, 10].map((i) => S.t(X(i), yz + 49, i + (i === 10 ? ' mm' : ''), { a: 'middle', c: 'k m' })).join('');
        const iz = []; for (let i = 0; i <= 60; i++) { const u = i / 60; iz.push([X(mm * u), yz + 15 + (titrek ? 3.2 * Math.sin(i * 1.9 + t * 9) : 0)]); }
        z += P(D(iz), { s: C(titrek ? 'clin' : 'ok', 85), w: 2.4 });
        const u = [X(mm), yz + (titrek ? 2.2 * Math.sin(t * 9 + 114) : 0)];
        z += titrek ? G(`translate(${n1(u[0])} ${n1(u[1])})`, P('M-5 8C-18 4 -20 -14 -8 -16L0 -6L8 -16C20 -14 18 4 5 8Z', { f: C('clin', 30), s: C('clin', 80, KOYU), w: 2 }) + E(0, 5, 4, 4, { f: C('ink', 40), s: C('ink', 80) })) : G(`translate(${n1(u[0])} ${n1(u[1] - 14)})`, mil([0, -12], [0, 0], 6) + agiz([0, 0], 0));
        return z;
      };
      const mmYaz = String(Math.round(p.e * 2) / 10).replace('.', ',');
      r += P(D([[10, y0 - 22], [S.w - 10, y0 - 22]]), { s: 'var(--line)', w: 1.4 });
      r += S.dar ? satir(y0 + 4, 12, 20, p.e, `Mano: ${p.e} mm`, true) + satir(y0 + 96, 12, 20, p.e / 5, `Punta: ${mmYaz} mm`, false, true)
        : satir(y0 + 14, 14, 18, p.e, `Mano: ${p.e} mm`, true) + satir(y0 + 14, 336, 18, p.e / 5, `Punta: ${mmYaz} mm`, false, true);
      return r;
    },
    metin: (p) => `<b>${HAREKET[p.m][0]}.</b> ${HAREKET[p.m][1]}${K('680–681')} <b>Escalado del movimiento:</b> en el ejemplo del libro, 5 mm de la mano son 1 mm en la punta; los demás valores guardan la misma proporción. El software puede reducir o eliminar el temblor.${K('679')}`
  });

  /* ---------- 3. CO₂ insüflasyonu ---------- */
  VIZ.kl31_co2 = (el) => SEKIL.sahne(el, {
    vb: [640, 470], vbDar: [360, 640], hareket: true, baslik: 'Efectos del neumoperitoneo sobre la circulación, la respiración y el cerebro',
    secenek: { id: 'm', ad: 'Efecto', liste: [{ d: 'em', ad: 'Absorción' }, { d: 'ba', ad: 'Presión' }, { d: 'ka', ad: 'Fuga' }, { d: 'gz', ad: 'Embolia gaseosa' }] },
    param: [{ id: 'P', ad: 'Presión intraabdominal', min: 0, max: 30, adim: 1, deger: 12, birim: 'cmH₂O' }],
    ciz: (S, t, p) => {
      const b = p.P * 0.75, dy = 236 - p.P * 1.9, gazli = p.P > 0;
      /* gövde: kesik göğüs ve karın duvarı (300×430) */
      const dis = `M112 0C110 26 72 34 50 54C30 80 26 150 30 220C${n1(20 - b)} 280 ${n1(18 - b)} 340 44 424L256 424C${n1(282 + b)} 340 ${n1(280 + b)} 280 270 220C274 150 270 80 250 54C228 34 190 26 188 0Z`;
      const ic = `M124 0C122 34 84 44 64 64C46 88 42 150 46 220C${n1(36 - b)} 280 ${n1(34 - b)} 338 56 412L244 412C${n1(266 + b)} 338 ${n1(264 + b)} 280 254 220C258 150 254 88 236 64C216 44 178 34 176 0Z`;
      let g = P(dis, { f: C('warn', 26), s: C('warn', 60, KOYU), w: 2 }) + P(ic, { f: C('crit', 9), s: C('crit', 50, KOYU), w: 1.6 });
      /* kaburga kesitleri */
      for (let i = 0; i < 6; i++) g += E(45 - (i < 2 ? -8 + i * 6 : 0) - 4, 84 + i * 24, 4, 7, { f: KEMIK, s: C('ink', 60), w: 1.2 }) + E(259 - (i < 2 ? 8 - i * 6 : 0), 84 + i * 24, 4, 7, { f: KEMIK, s: C('ink', 60), w: 1.2 });
      const atel = p.m === 'ba' ? p.P * 1.5 : gazli ? p.P * 0.7 : 0;
      const h = (dy + 22 - 48) / 0.985;
      g += akciger('co2-a', 50, 48, 86, h, 'sag', { atel }) + akciger('co2-b', 164, 48, 86, h, 'sol', { atel });
      /* diyafragma ve karın boşluğu */
      const dia = `M${n1(44 - b * 0.2)} ${n1(dy + 34)}C62 ${n1(dy - 4)} 118 ${n1(dy - 2)} 148 ${n1(dy + 12)}C178 ${n1(dy + 2)} 236 ${n1(dy)} ${n1(256 + b * 0.2)} ${n1(dy + 36)}`;
      g += P(dia + `C${n1(264 + b)} 290 ${n1(264 + b)} 338 244 410L56 410C${n1(36 - b)} 338 ${n1(36 - b)} 290 ${n1(44 - b * 0.2)} ${n1(dy + 34)}Z`, { f: gazli ? C('warn', 10 + p.P * 0.5) : C('crit', 14) });
      g += damar([{ p: yol([[132, 412], [131, 330], [132, 250], [131, 176]]), w: 15 }, { p: yol([[131, 330], [105, 345], [82, 372]]), w: 8 }, { p: yol([[131, 320], [160, 342], [196, 360]]), w: 8 }, { p: yol([[126, 20], [132, 70], [128, 118]]), w: 13 }], 'basic');
      g += mide(160, dy + 40, 74) + bagirsak(62, 352, 178, 46, 3);
      g += P(dia, { s: C('crit', 72, KOYU), w: 6 }) + P(dia, { s: C('crit', 50), w: 3 });
      /* büyük damarlar, trakea, özofagus + orogastrik tüp */
      const aort = yol([[154, 150], [150, 106], [164, 88], [180, 102], [182, 130]]), karotis = yol([[158, 92], [164, 50], [166, 4]]);
      g += damar([{ p: aort, w: 15 }, { p: karotis, w: 7 }], 'crit');
      g += P('M150 0L150 92M150 90L126 116M150 90L176 114', { s: C('basic', 60, KOYU), w: 15 }) + P('M150 0L150 92M150 90L126 116M150 90L176 114', { s: C('basic', 14), w: 10 }) + P('M150 2L150 90', { s: C('basic', 55), w: 10, k: '2 5', uc: 'butt' });
      g += P(D(yol([[174, 0], [176, 90], [178, 150], [182, dy + 14], [188, dy + 60]])), { s: C('accent', 80), w: 3 });
      /* vagus */
      const vag = p.P >= 20, vv = yol([[140, 2], [139, 60], [150, 108], [186, 170], [186, dy + 30]]);
      g += P(D(vv), { s: C('warn', vag ? 95 : 60), w: vag && Math.sin(t * 8) > 0 ? 5 : 2.4 });
      g += kalp(112, 118, 78, { delik: p.m === 'gz' }) + damar([{ p: yol([[146, 164], [142, 142], [120, 132], [92, 130]]), w: 9 }], 'basic');
      /* trokar */
      const tp = [252 + b, 300];
      g += trokar(tp, 100, p.m === 'ka' ? 'crit' : 'basic');
      if (gazli) g += S.akis([[tp[0] + 40, tp[1] - 8], [tp[0] - 30, tp[1] + 4]], t, { renk: 'warn', n: 3, hiz: 0.7, r: 3.5 }) + gaz(S, [60, dy + 40, 96, 350 - dy - 40], t, Math.round(4 + p.P * 0.8));
      const ven = yol([[100, 300], [84, 350], [131, 330], [131, 240], [130, 176], [138, 158], [142, 142], [92, 130]]);
      if (p.m === 'em' && gazli) g += S.akis(ven, t, { renk: 'warn', n: 8, hiz: 0.12 }) + S.akis([...aort.slice(0, 12).map((q) => q), ...karotis], t, { renk: 'warn', n: 4, hiz: 0.25, r: 3.5 });
      if (p.m === 'ba' && gazli) g += [86, 214].map((x) => S.ok([[x, dy + 62], [x, dy + 20]], { renk: 'accent', w: 4 })).join('');
      if (p.m === 'ka' && gazli) {
        for (let i = 0; i < 13; i++) { const u = ((t * 0.07) + i / 13) % 1, q = S.boyunca(yol([[264 + b, 300], [272 + b * 0.6, 250], [264, 190], [266, 120], [248, 62], [206, 34], [184, 16]]), u); g += E(q[0], q[1], 3.2 + (i % 3), 3.2 + (i % 3), { f: 'var(--paper)', s: C('crit', 80), w: 1.6 }); }
        g += P(`M70 ${n1(dy + 16)}L66 ${n1(dy - 18)}`, { s: C('crit', 85), w: 4 }) + S.akis([[74, dy + 40], [68, dy + 10], [58, dy - 18], [52, dy - 60]], t, { renk: 'crit', n: 5, hiz: 0.4, r: 3.4 });
        for (let i = 0; i < 5; i++) g += E(156 + (i % 2) * 9, 60 + i * 9, 3, 3, { f: 'var(--paper)', s: C('crit', 80), w: 1.5 });
      }
      if (p.m === 'gz' && gazli) {
        const yo = yol([[131, 330], [131, 240], [130, 178], [134, 150], [140, 172], [142, 142], [104, 131]]);
        for (let i = 0; i < 7; i++) { const q = S.boyunca(yo, ((t * 0.14) + i / 7) % 1); g += E(q[0], q[1], 4.6, 4.6, { f: 'var(--paper)', s: C('crit', 85), w: 2 }); }
        g += S.ok([[136, 149], [164, 149]], { renk: 'crit', w: 2.6, kesik: true });
      }
      const k = S.dar ? 0.86 : 1.04, ox = S.dar ? 10 : 12, oy = S.dar ? 12 : 14, X = (x) => ox + x * k, Y = (y) => oy + y * k;
      let r = G(`translate(${ox} ${oy}) scale(${k})`, g);
      /* su sütunu: karın içi basınç */
      const mx = S.dar ? 322 : 366, m0 = S.dar ? 366 : 440, mk = S.dar ? 4.2 : 5;
      r += P(D([[X(tp[0] + 34), Y(293)], [mx, Y(293)], [mx, m0]]), { s: C('ink', 45), w: 3, k: '2 5' });
      r += P(`M${mx - 8} ${m0 - 32 * mk}L${mx - 8} ${m0}Q${mx} ${m0 + 9} ${mx + 8} ${m0}L${mx + 8} ${m0 - 32 * mk}`, { f: 'var(--paper)', s: C('ink', 60), w: 2 });
      r += P(`M${mx - 6} ${n1(m0 - p.P * mk)}L${mx - 6} ${m0}Q${mx} ${m0 + 6} ${mx + 6} ${m0}L${mx + 6} ${n1(m0 - p.P * mk)}Z`, { f: C(p.P >= 20 ? 'crit' : 'basic', 60) });
      [0, 10, 20, 30].forEach((v) => { r += P(D([[mx + 8, m0 - v * mk], [mx + 13, m0 - v * mk]]), { s: C('ink', 60) }) + S.t(mx + 16, m0 - v * mk + 5, String(v), { c: 'k m' }); });
      r += P(D([[mx - 14, m0 - 20 * mk], [mx + 14, m0 - 20 * mk]]), { s: C('crit', 85), w: 2.4, k: '5 3' }) + S.t(mx + (S.dar ? 34 : 40), m0 - 32 * mk - 6, 'cmH₂O', { c: 'k m', a: S.dar ? 'end' : 'middle' });
      if (!S.dar) r += S.t(mx + 42, m0 - 20 * mk + 5, 'objetivo &lt; 20', { c: 'k b', renk: 'crit' });
      /* yan görünümler */
      const yx = S.dar ? 0 : 400, yy = S.dar ? 408 : 0;
      const pk = S.dar ? 1 : 1;
      if (!gazli) return r + S.t(S.dar ? 180 : 510, S.dar ? 450 : 100, 'Sin insuflación', { a: 'middle', c: 'b' });
      if (p.m === 'em' || p.m === 'gz') {
        const bx = S.dar ? 20 : 480, by = S.dar ? 430 : 26, bw = S.dar ? 112 : 130;
        const son = [bx + bw * 0.64, by + bw * 0.8];
        if (!S.dar) { const kr = yol([[X(166), Y(4)], [X(176), 4], [420, 8], [452, 60], [486, 120], son]); r += damar([{ p: kr, w: 8 }], 'crit') + (p.m === 'em' && gazli ? S.akis(kr, t, { renk: 'warn', n: 4, hiz: 0.2, r: 3.4 }) : ''); if (p.m === 'gz' && gazli) { const q = S.boyunca(kr, (t * 0.2) % 1); r += E(q[0], q[1], 4, 4, { f: 'var(--paper)', s: C('crit', 85), w: 2 }); } }
        r += beyin(bx, by, bw) + S.t(bx + bw / 2, by + bw * 0.83 + (S.dar ? 24 : 26), p.m === 'em' ? 'PIC puede ↑' : 'si hay un defecto septal', { a: 'middle', c: 'b k', renk: p.m === 'em' ? 'ink' : 'crit' });
        if (p.m === 'em') {
          const e = p.P / 30, h1 = S.dar ? [186, 478] : [470, 232], h2 = S.dar ? [302, 478] : [574, 232];
          r += halka(h1[0], h1[1], 31, 16 - 8 * e, 'basic') + S.t(h1[0], h1[1] + 50, ['Vasoconstricción', 'pulmonar'], { a: 'middle', c: 'k b' });
          r += halka(h2[0], h2[1], 31, 14 + 10 * e, 'crit') + S.t(h2[0], h2[1] + 50, ['Vasodilatación', 'cerebral'], { a: 'middle', c: 'k b' });
          r += S.dar ? S.t(180, 590, 'Secciones de los vasos: la luz cambia con el CO₂', { a: 'middle', c: 'k m' }) : '';
        } else r += S.dar ? S.t(150, 470, ['La burbuja va del corazón derecho', 'a la arteria pulmonar.', 'Si cruza a la izquierda por el defecto,', 'puede llegar al cerebro.'], { c: 'k' }) : S.t(436, 220, ['La burbuja va del corazón derecho', 'a la arteria pulmonar.', 'Si cruza a la izquierda por el defecto,', 'puede llegar al cerebro.'], { c: 'k' });
      }
      if (p.m === 'ba') {
        const u = p.P / 30, kx = S.dar ? 72 : 530, ky = S.dar ? 462 : 70;
        r += kadran(S, kx, ky, 42, 0.25 + u * 0.65, gazli ? 'Presión pico ↑' : 'Presión pico');
        /* alveol–kapiller: açık ve sönmüş */
        const av = (x, y, q, ad) => damar([{ p: yol([[x - 46, y + 26], [x - 20, y + 10 + 26 * q], [x, y + 8 + 28 * q], [x + 20, y + 10 + 26 * q], [x + 46, y + 26]]), w: 10 }], 'basic') + P(`M${x - 5} ${y - 48}L${x - 5} ${n1(y - 27 * q)}M${x + 5} ${y - 48}L${x + 5} ${n1(y - 27 * q)}`, { s: C('crit', 60, KOYU), w: 2 }) + E(x, y, 14 + 15 * q, 6 + 22 * q, { f: q > 0.6 ? C('basic', 10) : C('crit', 55, KARA), s: C('crit', 65, KOYU), w: 2 }) + S.akis(yol([[x - 46, y + 26], [x - 20, y + 10 + 26 * q], [x, y + 8 + 28 * q], [x + 20, y + 10 + 26 * q], [x + 46, y + 26]]), t, { renk: q > 0.6 ? 'crit' : 'basic', n: 3, hiz: 0.35, r: 3 }) + S.t(x, y + 60, ad, { a: 'middle', c: 'k b' });
        const a1 = S.dar ? [192, 470] : [474, 226], a2 = S.dar ? [300, 470] : [584, 226];
        r += av(a1[0], a1[1], 1, 'Arriba: abierto') + av(a2[0], a2[1], 1 - u * 0.95, 'Base: comprimida');
        r += S.t(S.dar ? 180 : 528, S.dar ? 576 : 318, gazli ? 'Distensibilidad ↓   CRF ↓   desajuste V/Q' : 'Sin CO₂ aportado', { a: 'middle', c: 'k b', renk: gazli ? 'crit' : 'muted' });
      }
      if (p.m === 'ka') {
        const L = [['0,43–2,3%', ['enfisema subcutáneo,', 'neumomediastino']], ['0,03%', ['neumotórax: gas', 'por un canal del diafragma']]];
        L.forEach(([a, c], i) => { const x = S.dar ? 14 + i * 176 : 440, y = S.dar ? 440 : 70 + i * 112; r += E(x + 8, y - 6, 7, 7, { f: 'var(--paper)', s: C('crit', 85), w: 2.4 }) + S.t(x + 24, y, a, { c: 'b' }) + S.t(x, y + 24, c, { c: 'k' }); });
        r += S.t(S.dar ? 14 : 440, S.dar ? 520 : 286, S.dar ? ['Trocar rojo: un trocar flojo o ancho', 'aumenta la fuga.'] : ['Un trocar flojo o ancho', 'aumenta la fuga.'], { c: 'k', renk: 'crit' });
      }
      if (vag) r += S.rozet(S.dar ? 98 : 500, S.dar ? 618 : 385, 'Riesgo de estímulo vagal', { dolgu: 'warn-soft', renk: 'warn' });
      return r;
    },
    metin: (p) => p.P === 0 ? 'En el esquema no hay insuflación. Aumente la presión para ver los efectos.' + K('681–682') : ({
      em: '<b>Absorción.</b> El CO₂ se absorbe por la red venosa y linfática. El vaso pulmonar se estrecha, el cerebral se dilata y la presión intracraneal puede subir. Para lograr la normocapnia se aumenta la ventilación minuto.' + K('681–682'),
      ba: '<b>Presión.</b> El diafragma se desplaza hacia la cabeza; aunque la base pulmonar se colapse, la sangre sigue fluyendo. La capacidad residual funcional y la distensibilidad disminuyen, la presión de la vía aérea sube y se altera el equilibrio V/Q.' + K('681–682'),
      ka: '<b>Fuga.</b> El gas puede pasar bajo la piel y al mediastino, o a la pleura por un canal congénito del diafragma.' + K('681'),
      gz: '<b>Embolia gaseosa.</b> Es rara. Si se aloja en la circulación pulmonar, puede ser devastadora; si hay un defecto septal auricular o ventricular, puede pasar al cerebro. En la figura se dibujó un defecto auricular.' + K('681')
    })[p.m] + (p.P >= 20 ? ' Una presión de <b>20 cmH₂O o más</b> queda fuera del objetivo. Un aumento de la presión puede intensificar la estimulación vagal.' + K('681') : '')
  });

  /* ---------- 4. Kenetliyken masa hareketi ---------- */
  VIZ.kl31_masa = (el) => {
    const bit = SEKIL.sahne(el, {
      vb: [640, 420], vbDar: [360, 430], baslik: 'Si la mesa o el paciente se mueven con el robot acoplado',
      secenek: { id: 'm', ad: 'Situación', liste: [{ d: 'k', ad: 'Robot acoplado, mesa en movimiento' }, { d: 'h', ad: 'Acoplado, paciente en movimiento' }, { d: 'a', ad: 'Robot desacoplado' }] },
      param: [{ id: 'e', ad: 'Inclinación o movimiento (izquierda ↔ derecha)', min: -10, max: 10, adim: 1, deger: 0 }],
      ciz: (S, t, p) => {
        const k = S.dar ? 0.69 : 1, cx = S.dar ? 172 : 270, ay = 320 * (S.dar ? 1 : 1);
        const aci = p.m === 'h' ? 0 : p.e * 1.3, kay = p.m === 'h' ? p.e * 2.6 : 0, a = aci * Math.PI / 180;
        const don = (q) => [q[0] * Math.cos(a) - q[1] * Math.sin(a) + kay, q[0] * Math.sin(a) + q[1] * Math.cos(a)];
        const T = [[-42, -157], [52, -155]], acik = p.m === 'a';
        /* masa + karın kesiti, mil çevresinde döner (0,0 = eklem) */
        let m = P('M-190 -20L190 -20Q198 -20 198 -13L198 -4L-198 -4L-198 -13Q-198 -20 -190 -20Z', { f: C('ink', 30), s: C('ink', 75), w: 2 }) + P('M-186 -36Q-190 -20 -184 -20L184 -20Q190 -20 186 -36Z', { f: C('basic', 35), s: C('basic', 75, KOYU), w: 1.6 });
        let v = P('M-176 -38C-178 -96 -120 -158 0 -160C120 -158 178 -96 176 -38Z', { f: C('warn', 28), s: C('warn', 65, KOYU), w: 2.4 })
          + P('M-164 -44C-164 -92 -112 -145 0 -147C112 -145 164 -92 164 -44Z', { f: C('crit', 52), s: C('crit', 65, KOYU), w: 1 })
          + P('M-156 -48C-154 -90 -106 -137 0 -139C106 -137 154 -90 156 -48Z', { f: C('warn', 11), s: C('crit', 45, KOYU), w: 1.6 })
          + bagirsak(-136, -86, 272, 40, 4) + E(0, -52, 20, 10, { f: KEMIK, s: C('ink', 55) })
          + P('M-176 -38L-176 -60C-196 -58 -206 -50 -210 -38ZM176 -38L176 -60C196 -58 206 -50 210 -38Z', { f: C('basic', 22), s: C('basic', 60, KOYU), w: 1.6 });
        let r = P(`M-16 0L-20 64L-74 82L-74 94L74 94L74 82L20 64L16 0Z`, { f: C('ink', 20), s: C('ink', 70), w: 2 });
        r += G(`rotate(${n1(aci)})`, m) + G(`rotate(${n1(aci)}) translate(${n1(kay)} 0)`, v) + E(0, -6, 9, 9, { f: C('ink', 45), s: C('ink', 85), w: 2 });
        /* robot arabası ve iki kol: yerinden oynamaz */
        const U = acik ? [[-60, -262], [118, -262]] : [[-58, -208], [78, -208]], govX = S.dar ? 222 : 282;
        r += P(`M${govX - 16} 94L${govX - 16} -226Q${govX - 16} -244 ${govX} -244L${govX + 14} -244Q${govX + 26} -244 ${govX + 26} -226L${govX + 26} 94Z`, { f: C('ink', 14), s: C('ink', 70), w: 2.4 }) + P(`M${govX - 34} 94L${govX + 40} 94L${govX + 34} 76L${govX - 26} 76Z`, { f: C('ink', 35), s: C('ink', 75), w: 2 }) + P(`M${govX - 6} -214L${govX - 6} 60`, { s: C('clin', 60), w: 4 });
        const kol = (bas, orta, uc) => robotKol([bas, orta, uc], 20);
        r += kol([govX, -226], [acik ? 60 : 60, -284 + (acik ? 0 : 8)], U[0]) + kol([govX, -186], [govX - 78, acik ? -232 : -246], U[1]);
        U.forEach((u, i) => {
          const h = T[i], d = don(h), yon = i ? -1 : 1;
          if (acik) { r += mil(u, [u[0], u[1] + 46], 6) + agiz([u[0], u[1] + 46], 0); r += G(`translate(${n1(d[0])} ${n1(d[1])}) rotate(${n1(aci)})`, E(0, -1, 6, 3, { f: C('crit', 30), s: C('crit', 70, KOYU) })); return; }
          const uz = Math.hypot(h[0] - u[0], h[1] - u[1]), dir = [(h[0] - u[0]) / uz, (h[1] - u[1]) / uz], q = [h[0] + dir[0] * 56, h[1] + dir[1] * 56];
          /* yırtık: ilk giriş yeri ile duvardaki yer arası */
          const fark = Math.hypot(d[0] - h[0], d[1] - h[1]);
          if (fark > 3) { const z = []; for (let j = 0; j <= 8; j++) { const w = j / 8; z.push([h[0] + (d[0] - h[0]) * w, h[1] + 6 + (d[1] - h[1]) * w + (j % 2 ? 5 : -5)]); } r += P(D(z), { s: C('crit', 90), w: 5 }) + P(D(z), { s: C('crit', 30), w: 1.6 }); }
          r += mil(u, q, 6) + agiz(q, Math.atan2(-dir[0], dir[1]) * 180 / Math.PI) + trokar(h, Math.atan2(-dir[0], dir[1]) * 180 / Math.PI);
          if (fark > 3) r += E(d[0], d[1], 7, 5, { s: C('crit', 90), w: 2.6 });
        });
        let s = G(`translate(${cx} ${ay}) scale(${k})`, r);
        const tehl = !acik && p.e !== 0;
        s += S.rozet(S.dar ? 92 : 108, 18, acik ? 'mesa libre' : tehl ? 'riesgo de desgarro' : 'acoplado, fijo', { dolgu: acik || !tehl ? 'ok-soft' : 'crit-soft', renk: acik || !tehl ? 'ok' : 'crit' });
        return s;
      },
      metin: (p) => p.m === 'a' ? '<b>Robot desacoplado.</b> Los instrumentos están fuera; ya no hay tensión causada por instrumentos fijos.' + K('682')
        : p.m === 'h' ? (p.e ? '<b>El paciente se movió.</b> El brazo y el instrumento permanecen en su sitio y la pared abdominal se desliza. Con anestesia o bloqueo neuromuscular insuficientes, el paciente puede sufrir lesiones graves.' : '<b>Bloqueo completo.</b> Paciente y brazo inmóviles. Deslice para ver qué ocurre con un bloqueo insuficiente.') + K('682')
          : (p.e ? '<b>La mesa se inclinó.</b> El brazo no se mueve con la mesa. El punto de entrada se aleja del instrumento; el tejido se tensa y puede desgarrarse.' : '<b>Acoplado.</b> El trocar y el punto de entrada coinciden. Deslice para inclinar la mesa.') + K('682')
    });
    nitel(el);
    return bit;
  };

  /* ---------- 5. Dik Trendelenburg (resim + göz kesiti) ---------- */
  const goz = (x, y, r, o = {}) => G(`translate(${n1(x)} ${n1(y)}) scale(${(r / 50).toFixed(3)})`,
    P('M46 10C60 12 74 14 92 12L92 26C74 28 58 24 44 22Z', { f: C('warn', 45), s: C('ink', 60) }) + E(0, 0, 50, 50, { f: 'color-mix(in srgb, white 88%, var(--paper))', s: C('ink', 60), w: 3 }) + E(0, 0, 46, 46, { f: C(o.renk || 'basic', 14), s: C('crit', 60), w: 2.4 })
    + P('M-43 -24C-66 -14 -66 14 -43 24C-37 10 -37 -10 -43 -24Z', { f: C('basic', 16), s: C('basic', 70, KOYU), w: 2.4 }) + P('M-40 -25L-34 -9M-40 25L-34 9', { s: C('clin', 80, KOYU), w: 4 }) + E(-26, 0, 8, 16, { f: C('basic', 34), s: C('basic', 80, KOYU), w: 1.6 })
    + P('M46 16C34 4 20 -14 4 -34M46 18C34 28 22 34 4 38', { s: C('crit', 70), w: 1.6 }));
  VIZ.kl31_trend = (el) => {
    el.innerHTML = '<div class="kl31-trend-r"></div><div class="kl31-trend-g"></div>';
    const b1 = SEKIL.cizim(el.firstChild, {
      baslik: 'Paciente en Trendelenburg pronunciado y zonas que deben protegerse',
      giris: 'Toque un número o un nombre. En el corte ocular de abajo, aumente la inclinación y la duración.' + K('682–683'),
      gorunumler: [{ ad: 'Lateral', resim: '../img/klinik/31-trendelenburg.webp', en: 1024, boy: 683, noktalar: [
        { x: 813, y: 414, ad: 'Ojo y cara', metin: 'Se usa protección facial y ocular frente al brazo del robot. Cuanto más pronunciada es la inclinación y más larga la duración, más aumenta la presión intraocular.' + K('683') },
        { x: 835, y: 472, ad: 'Cerebro', metin: 'La hipercapnia dilata los vasos cerebrales; el Trendelenburg pronunciado agrava el aumento de la presión intracraneal.' + K('682') },
        { x: 715, y: 416, ad: 'Laringe', metin: 'Como la cabeza queda abajo, el exceso de líquido se asocia con edema glótico y periocular.' + K('683') },
        { x: 529, y: 359, ad: 'Base pulmonar', metin: 'El neumoperitoneo causa atelectasia por compresión; la inclinación con la cabeza abajo la aumenta.' + K('681') },
        { x: 607, y: 341, ad: 'Corazón', metin: 'La sangre se desplaza desde las piernas a la aurícula derecha y aumenta la precarga. El aumento del gasto se observa típicamente solo en el paciente euvolémico.' + K('683') },
        { x: 479, y: 416, ad: 'Brazo acolchado y fijado', metin: 'El acolchado de espuma y la almohadilla de silicona protegen el nervio. Mantener el brazo junto al tronco reduce el riesgo de lesión del plexo braquial.' + K('682') },
        { x: 468, y: 329, ad: 'Estómago y sonda orogástrica', metin: 'Vaciar el estómago puede proteger el ojo del contenido gástrico y reducir el riesgo de que el trocar lesione el estómago.' + K('683') },
        { x: 185, y: 114, ad: 'Pierna', metin: 'Puede aparecer síndrome compartimental por hipotensión; el riesgo probablemente es inferior al 0,5%.' + K('683') }
      ] }]
    });
    const g = el.lastChild;
    const b2 = SEKIL.sahne(g, {
      vb: [640, 210], vbDar: [360, 230], baslik: 'La presión intraocular aumenta con la inclinación y la duración',
      param: [{ id: 'a', ad: 'Inclinación (leve → alta)', min: 0, max: 10, adim: 1, deger: 4 }, { id: 's', ad: 'Duración (corta → larga)', min: 0, max: 10, adim: 1, deger: 4 }],
      ciz: (S, t, p) => {
        const u = p.a / 10 * (0.35 + 0.65 * p.s / 10), d = S.dar, gx = d ? 104 : 235, gy = d ? 122 : 112, aci = p.a * 3;
        let r = P(D([[gx - (d ? 84 : 120), gy], [gx + (d ? 84 : 120), gy]]), { s: C('ink', 35), w: 1.2, k: '4 4' });
        r += G(`rotate(${90 + aci} ${gx} ${gy})`, goz(gx, gy, d ? 50 : 62, { renk: u > 0.6 ? 'crit' : 'basic' }));
        for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.39, q = d ? 34 : 42, L = 5 + 14 * u; r += S.ok([[gx + (q - L) * Math.cos(a), gy + (q - L) * Math.sin(a)], [gx + (q + 3) * Math.cos(a), gy + (q + 3) * Math.sin(a)]], { renk: u > 0.6 ? 'crit' : 'accent', w: 1.5 + 2.2 * u }); }
        const k = d ? 270 : 450; r += kadran(S, k, d ? 92 : 88, d ? 52 : 60, 0.08 + u * 0.88, 'Presión intraocular');
        r += S.t(gx, d ? 222 : 204, 'Corte del globo ocular', { a: 'middle', c: 'k m' });
        return r;
      }
    });
    nitel(g);
    return () => { b1(); b2(); };
  };

  /* ---------- 6. Sıvı dengesi ---------- */
  VIZ.kl31_sivi = (el) => {
    const bit = SEKIL.sahne(el, {
      vb: [640, 430], vbDar: [360, 620], baslik: 'Efectos de poco y mucho líquido sobre los tejidos',
      param: [{ id: 's', ad: 'Líquido administrado (poco → mucho)', min: 0, max: 100, adim: 1, deger: 50 }],
      ciz: (S, t, p) => {
        const c = clamp((p.s - 60) / 40, 0, 1), a = clamp((40 - p.s) / 40, 0, 1), nx = S.dar ? 2 : 3, gw = S.w / nx, gh = S.h / (S.dar ? 3 : 2);
        const yer = (i) => [(i % nx) * gw + gw / 2, Math.floor(i / nx) * gh + gh / 2 - 14];
        const et = (i, ad, kotu, durum) => { const [x, y] = yer(i); return S.t(x, y + 86, ad, { a: 'middle', c: 'k b' }) + S.t(x, y + 103, kotu ? durum : '—', { a: 'middle', c: 'k', renk: kotu ? 'crit' : 'ok' }); };
        let r = '', x, y;
        /* serum torbası */
        [x, y] = yer(0); const sv = 46 - p.s * 0.82;
        r += P(`M${x} ${y - 78}L${x} ${y - 66}`, { s: C('ink', 60), w: 3 }) + P(`M${x - 32} ${y - 64}Q${x - 36} ${y + 34} ${x - 10} ${y + 40}L${x + 10} ${y + 40}Q${x + 36} ${y + 34} ${x + 32} ${y - 64}Z`, { f: C('basic', 8), s: C('basic', 70, KOYU), w: 2.2 });
        const ust = y + 34 + (sv - 46) * 1.0; r += P(`M${x - 33} ${n1(ust)}Q${x - 33} ${y + 32} ${x - 9} ${y + 37}L${x + 9} ${y + 37}Q${x + 33} ${y + 32} ${x + 33} ${n1(ust)}Z`, { f: C('basic', 42) });
        r += [0, 1, 2, 3].map((i) => P(`M${x + 14} ${y - 46 + i * 20}L${x + 26} ${y - 46 + i * 20}`, { s: C('ink', 50), w: 1.4 })).join('') + P(`M${x} ${y + 40}L${x} ${y + 52}`, { s: C('basic', 70, KOYU), w: 5 }) + P(`M${x - 6} ${y + 52}L${x + 6} ${y + 52}L${x + 5} ${y + 70}L${x - 5} ${y + 70}Z`, { f: C('basic', 20), s: C('basic', 70, KOYU) });
        r += S.t(x, y + 89, 'Líquido administrado', { a: 'middle', c: 'k b' }) + S.t(x, y + 106, c ? 'mucho' : a ? 'az' : 'equilibrado', { a: 'middle', c: 'k', renk: c || a ? 'crit' : 'ok' });
        /* glottis: laringoskopik görünüm */
        [x, y] = yer(1); const ar = 17 * (1 - 0.75 * c), sis = 1 + 0.7 * c;
        r += G(`translate(${x} ${y})`, E(0, 0, 66, 66, { f: C('crit', 38, KARA), s: C('ink', 60), w: 2 }) + E(0, 6, 50, 52, { f: C('crit', 34 + 14 * c), s: C('crit', 60, KOYU), w: 2 })
          + P(`M0 -26L${n1(ar)} 34Q0 ${n1(42)} ${n1(-ar)} 34Z`, { f: BOSLUK })
          + [1, -1].map((i) => P(`M0 -28C${n1(i * 10 * sis)} -8 ${n1(i * (ar + 9 * sis))} 18 ${n1(i * (ar + 7))} 37L${n1(i * ar)} 34Z`, { f: 'color-mix(in srgb, white 88%, var(--warn))', s: C('ink', 45), w: 1.4 }) + P(`M${i * 10} -26C${n1(i * (20 + 8 * sis))} -10 ${n1(i * (30 + 8 * sis))} 16 ${i * (ar + 14)} 40C${i * (ar + 10)} 18 ${i * 14} 0 ${i * 4} -24Z`, { f: C('crit', 46 - 14 * c), s: C('crit', 60, KOYU), w: 1.4 }) + E(i * (ar + 9), 44, 9 * sis, 8 * sis, { f: C('crit', 40 - 10 * c), s: C('crit', 60, KOYU) })).join('')
          + P(`M-40 -34C-30 ${n1(-64 - 4 * c)} 30 ${n1(-64 - 4 * c)} 40 -34C22 ${n1(-28 + 8 * c)} -22 ${n1(-28 + 8 * c)} -40 -34Z`, { f: C('crit', 26), s: C('crit', 60, KOYU), w: 2 })) + et(1, 'Glotis', c > 0, 'riesgo de edema');
        /* göz çevresi */
        [x, y] = yer(2); const k = 6 + 19 * c;
        r += goz(x + 8, y, 38) + [1, -1].map((i) => P(`M${x - 6} ${y - i * 52}C${n1(x - 30 - k)} ${n1(y - i * (50 + k * 0.4))} ${n1(x - 44 - k)} ${y - i * 24} ${n1(x - 41 - k * 0.3)} ${n1(y - i * (5 - 3 * c))}C${x - 36} ${y - i * 22} ${x - 24} ${y - i * 34} ${x - 6} ${y - i * 41}Z`, { f: C('warn', 34 - 8 * c), s: C('warn', 70, KOYU), w: 2 }) + P(`M${n1(x - 41 - k * 0.3)} ${n1(y - i * (6 - 3 * c))}q-8 ${-i * 2} -13 ${-i * 8}`, { s: C('ink', 80), w: 1.8 })).join('') + et(2, 'Zona periocular', c > 0, 'riesgo de edema');
        /* vezikoüretral anastomoz */
        [x, y] = yer(3);
        r += P(`M${x - 12} ${y + 24}C${x - 26} ${y + 8} ${x - 62} ${y + 4} ${x - 56} ${y - 34}C${x - 50} ${y - 72} ${x + 50} ${y - 72} ${x + 56} ${y - 34}C${x + 62} ${y + 4} ${x + 26} ${y + 8} ${x + 12} ${y + 24}Z`, { f: C('warn', 34), s: C('crit', 55, KOYU), w: 7 }) + P(`M${x - 12} ${y + 24}L${x - 10} ${y + 68}M${x + 12} ${y + 24}L${x + 10} ${y + 68}`, { s: C('crit', 55, KOYU), w: 6 }) + P(`M${x} ${y + 12}L${x} ${y + 68}`, { s: C('warn', 34), w: 14, uc: 'butt' });
        r += [-15, -7, 1, 9, 16].map((q) => P(`M${x + q - 2} ${y + 20}L${x + q + 2} ${y + 30}`, { s: C('basic', 85, KOYU), w: 2.2 })).join('') + P(`M${x - 19} ${y + 25}L${x + 19} ${y + 25}`, { s: C('crit', 85), w: 1.6 });
        if (c) r += [1, -1].map((i) => { let z = ''; for (let j = 0; j < 4; j++) { const u = ((t || 0) * 0.3 + j / 4 + 0.1) % 1; z += P(`M${n1(x + i * (18 + u * 34 * (0.5 + c)))} ${n1(y + 24 + u * 26)}q-5 8 0 10q5 -2 0 -10Z`, { f: C('warn', 85), s: C('warn', 80, KOYU), w: 1 }); } return z; }).join('');
        r += et(3, 'Sutura vesicouretral', c > 0, 'riesgo de fuga');
        /* böbrek tübülü */
        [x, y] = yer(4); r += E(x, y, 62, 62, { f: C(a ? 'crit' : 'basic', 16), s: C('ink', 50), w: 2.4 });
        for (let i = 0; i < 12; i++) { const A0 = i * Math.PI / 6, A1 = A0 + Math.PI / 6, ri = 30 + 16 * a * (i % 3 === 0 ? 1.2 : 0.8), R = 59, q = (A, ra) => `${n1(x + ra * Math.cos(A))} ${n1(y + ra * Math.sin(A))}`; r += P(`M${q(A0, R)}A${R} ${R} 0 0 1 ${q(A1, R)}L${q(A1, ri)}A${n1(ri)} ${n1(ri)} 0 0 0 ${q(A0, ri)}Z`, { f: a ? C('crit', 60 - 12 * a, KARA) : C('crit', 24), s: C('crit', 60, KOYU), w: 1.6 }) + E(x + 49 * Math.cos(A0 + 0.26), y + 49 * Math.sin(A0 + 0.26), 5 - 2 * a, 5 - 2 * a, { f: C('basic', 80, KOYU) }); }
        if (a) for (let i = 0; i < Math.round(3 + 6 * a); i++) r += E(x + 17 * Math.cos(i * 2.4) * Math.sqrt(i / 8), y + 17 * Math.sin(i * 2.4) * Math.sqrt(i / 8), 6, 5, { f: C('crit', 55, KARA), s: 'var(--paper)', w: 1 });
        r += et(4, 'Túbulo renal', a > 0, 'riesgo de necrosis tubular');
        /* baldır enine kesiti */
        [x, y] = yer(5); const kas = C('crit', 46 + 16 * a, a > 0.1 ? KARA : undefined), gr = 1 + 0.07 * a;
        r += E(x, y, 64, 62, { f: C('warn', 26), s: C('warn', 65, KOYU), w: 2.4 }) + G(`translate(${x} ${y}) scale(${gr.toFixed(3)})`, E(0, 0, 55, 53, { f: C('ink', 12), s: a ? C('crit', 85) : C('ink', 55), w: 2 + 2 * a })
          + P('M-34 -38C-18 -50 -4 -50 4 -46L-2 -18L-18 -10L-46 -18C-44 -26 -40 -32 -34 -38Z', { f: kas, s: C('crit', 70, KOYU) }) + P('M-48 -14L-24 -6L-28 12L-50 14C-52 4 -52 -6 -48 -14Z', { f: kas, s: C('crit', 70, KOYU) }) + P('M-20 -4L0 -10L22 2L16 16L-16 16L-24 10Z', { f: kas, s: C('crit', 70, KOYU) }) + P('M-48 18L-20 20L18 20L28 4L48 -6C54 20 30 50 0 50C-22 50 -42 38 -48 18Z', { f: kas, s: C('crit', 70, KOYU) }))
          + P(`M${x + 6} ${y - 44}L${x + 40} ${y - 26}L${x + 14} ${y - 8}Z`, { f: KEMIK, s: C('ink', 70), w: 5 }) + P(`M${x + 6} ${y - 44}L${x + 40} ${y - 26}L${x + 14} ${y - 8}Z`, { f: C('ink', 6), s: C('ink', 14), w: 2 }) + E(x - 30, y + 3, 7, 7, { f: KEMIK, s: C('ink', 70), w: 3 }) + E(x + 3, y + 9, 7 - 4.5 * a, 7 - 4.5 * a, { f: C('crit', 80), s: 'var(--paper)', w: 1.6 });
        r += et(5, 'Compartimento de la pantorrilla', a > 0, 'riesgo de síndrome');
        return r;
      },
      metin: (p) => (p.s > 60 ? '<b>Mucho líquido.</b> El exceso de líquido antes de volver a unir la vejiga y la uretra se asocia con un mayor riesgo de fuga anastomótica posoperatoria. Como la cabeza queda abajo, también puede aparecer edema glótico y periocular.'
        : p.s < 40 ? '<b>Poco líquido.</b> La restricción excesiva se asocia con necrosis tubular aguda y con un posible síndrome compartimental por hipotensión en la pierna.'
          : '<b>Equilibrio.</b> El objetivo es evitar ambos extremos. Como el neumoperitoneo reduce la diuresis, resulta difícil decidir cuánto líquido administrar en función de la diuresis.') + K('683')
    });
    nitel(el);
    return bit;
  };

  /* ---------- 7. Pnömoperiton + eğim + obezite ---------- */
  VIZ.kl31_obez = (el) => SEKIL.sahne(el, {
    vb: [640, 448], vbDar: [360, 450], baslik: 'Efecto sobre el pulmón del neumoperitoneo, la inclinación pronunciada y la obesidad',
    secenek: { id: 'm', ad: 'Situación', liste: [{ d: 'a', ad: 'Supino' }, { d: 'b', ad: '+ CO₂' }, { d: 'c', ad: '+ CO₂ + gran inclinación' }] },
    param: [{ id: 'B', ad: 'IMC', min: 22, max: 50, adim: 1, deger: 24, birim: 'kg/m²' }],
    ciz: (S, t, p) => {
      const ob = (p.B - 22) / 28, co = p.m !== 'a', eg = p.m === 'c', yag = 7 + 34 * ob, it = 16 * ob + (co ? 24 : 0) + (eg ? 24 + 16 * ob : 0);
      const dx = 226 - it, sis = (co ? 24 : 0), tepe = 62 - sis - 6 * ob;
      /* yandan gövde kesiti: baş solda, sırt altta (yerel 0..430 × 0..170) */
      const on = (e) => `C40 ${n1(48 - e)} 120 ${n1(46 - e)} 196 ${n1(56 - e)}C250 ${n1(tepe - e)} 330 ${n1(tepe - e)} 430 ${n1(82 - e)}`;
      let g = P(`M0 ${n1(66 - yag * 0.5)}${on(yag)}L430 172L0 172Z`, { f: C('warn', 34), s: C('warn', 70, KOYU), w: 2.4 });
      g += P(`M0 66${on(0)}L430 158L0 158Z`, { f: C('crit', 45), s: C('crit', 60, KOYU), w: 1.4 });
      const karin = `M${n1(dx)} 60C${n1(dx - 34)} 84 ${n1(dx - 36)} 118 ${n1(dx - 4)} 146L424 146L424 92C330 ${n1(tepe + 10)} 262 ${n1(tepe + 10)} 206 66L${n1(dx)} 60Z`;
      g += P(karin, { f: co ? C('warn', 14) : C('crit', 14), s: C('crit', 50, KOYU), w: 1.4 });
      g += P(`M4 74C60 56 130 56 ${n1(dx - 2)} 62C${n1(dx - 36)} 84 ${n1(dx - 38)} 118 ${n1(dx - 6)} 146L10 146C0 120 0 96 4 74Z`, { f: C('crit', 26), s: C('crit', 60, KOYU), w: 2 });
      /* tabanda atelektazi */
      const at = 5 + it * 0.42;
      g += P(`M${n1(dx - 4)} 64C${n1(dx - 37)} 84 ${n1(dx - 39)} 118 ${n1(dx - 7)} 144L${n1(dx - 14 - at * 1.8)} 144C${n1(dx - 42 - at)} 118 ${n1(dx - 40 - at)} 90 ${n1(dx - 18 - at * 0.4)} 64Z`, { f: C('crit', 58, KARA), o: 0.8 });
      g += P(`M6 92L58 98M58 98C84 84 ${n1(dx - 80)} 80 ${n1(dx - 60)} 78M58 98C84 108 ${n1(dx - 90)} 118 ${n1(dx - 66)} 130M${n1(dx - 100)} 84L${n1(dx - 78)} 98`, { s: C('ink', 40), w: 2.4 }) + P(`M30 138C60 112 90 92 ${n1(Math.min(120, dx - 80))} 62`, { s: C('crit', 55, KOYU), w: 1.3 });
      g += P('M-40 92L10 92', { s: C('basic', 65, KOYU), w: 16, uc: 'butt' }) + P('M-40 92L10 92', { s: C('basic', 12), w: 11, uc: 'butt' }) + S.akis([[-38, 92], [34, 94]], t, { renk: 'basic', n: 3, hiz: 0.5, r: 3 });
      /* kaburga kesitleri, omurga */
      for (let i = 0; i < 7; i++) g += E(24 + i * 25, 59 - (i === 0 ? -2 : i > 1 && i < 5 ? 3 : 1), 7, 4, { f: KEMIK, s: C('ink', 60), w: 1.2 });
      for (let i = 0; i < 14; i++) g += P(`M${4 + i * 30} 148h24v13h-24Z`, { f: KEMIK, s: C('ink', 55), w: 1.2 });
      /* bağırsak, omentum yağı */
      const bg = dx + 8, ty = co ? 100 : 78; g += bagirsak(bg + (eg ? 0 : 14), ty, 400 - bg - (eg ? 30 : 0), 40, 4);
      if (ob > 0.25) for (let i = 0; i < 9; i++) g += E(bg + 24 + i * 19, ty - 2 + (i % 2) * 6, 10 * ob + 3, 6 * ob + 3, { f: C('warn', 42), s: C('warn', 70, KOYU), w: 1 });
      if (co) g += gaz(S, [bg + 24, tepe + 14, 150, 92 - tepe - 12], t, 16);
      const dia = `M${n1(dx)} 58C${n1(dx - 35)} 84 ${n1(dx - 37)} 118 ${n1(dx - 4)} 147`;
      g += P(dia, { s: C('crit', 72, KOYU), w: 7 }) + P(dia, { s: C('crit', 45), w: 3.4 });
      const ref = `M226 58C191 84 189 118 222 147`; if (it > 4) g += P(ref, { s: C('ink', 60), w: 1.6, k: '4 5' });
      if (it > 10) g += S.ok([[226, 104], [dx - 18, 104]], { renk: 'accent', w: 4 });
      if (co) { const tx = 330, tyy = tepe - yag + 5; g += trokar([tx, tyy + 4], 0); }
      /* masa */
      g += P('M-60 176L444 176L444 192L-60 192Z', { f: C('basic', 34), s: C('basic', 75, KOYU), w: 2 }) + P('M-60 192L444 192L444 200L-60 200Z', { f: C('ink', 30), s: C('ink', 70), w: 1.6 });
      const k = S.dar ? 0.62 : 1.02, x = S.dar ? 43 : 87, y = S.dar ? 88 : 108, a = eg ? -14 : 0;
      let r = G(`translate(${x} ${y + (eg ? (S.dar ? 46 : 34) : 8)}) scale(${k}) rotate(${a})`, g);
      const gy = S.dar ? 366 : 390, u = 0.12 + (it / 80) * 0.78;
      r += kadran(S, S.dar ? 70 : 172, gy - 8, S.dar ? 40 : 38, u, 'Presión de la vía aérea');
      /* akciğer hacmi çubuğu: akciğer gösterimi */
      const hx = S.dar ? 232 : 360, fr = clamp(1 - it / 130, 0.42, 1);
      r += akciger('ob-a', hx - 44 * fr - 3, gy - 8 - 40 * fr, 44 * fr, 74 * fr, 'sag', { atel: it * 0.9 }) + akciger('ob-b', hx + 3, gy - 8 - 40 * fr, 44 * fr, 74 * fr, 'sol', { atel: it * 0.9 }) + S.t(hx, gy + 48, 'Pulmón ventilado', { a: 'middle', c: 'k b' });
      if (!S.dar) r += S.t(460, gy - 14, ['— — posición inicial del diafragma', p.B > 40 ? 'IMC (> 40)' : 'IMC (≤ 40)'], { c: 'k m', lh: 20 });
      return r;
    },
    metin: (p) => ({ a: '<b>Supino.</b> Sin neumoperitoneo ni inclinación con la cabeza abajo.', b: '<b>Se añade CO₂.</b> El gas abdominal empuja el diafragma hacia la cabeza; las bases se comprimen y la presión de la vía aérea sube.', c: '<b>CO₂ + inclinación pronunciada.</b> Las vísceras abdominales también cargan sobre el diafragma; la atelectasia aumenta.' })[p.m] + K('681–682')
      + (p.B > 40 ? ' <b>IMC > 40:</b> el Trendelenburg pronunciado puede ser muy difícil; con el neumoperitoneo, los problemas de ventilación y circulación aumentan. Aun así, el paciente que de otro modo necesitaría cirugía abierta puede beneficiarse del abordaje mínimamente invasivo.' + K('684') : ' Aumente el IMC y observe cómo crece la carga.')
  });

  /* ---------- 8. Transoral robotik cerrahi (resim) ---------- */
  VIZ.kl31_tors = (el) => SEKIL.cizim(el, {
    baslik: 'Regiones alcanzadas en la cirugía robótica transoral',
    giris: 'Los brazos llegan a la faringe por la boca abierta. Toque un número o un nombre.' + K('685'),
    gorunumler: [{ ad: 'Corte sagital', resim: '../img/klinik/31-transoral.webp', en: 1024, boy: 1280, noktalar: [
      { x: 651, y: 515, ad: 'Amígdala palatina', metin: 'La amigdalectomía se realiza también en la amigdalitis refractaria y a edades más avanzadas.' + K('685') },
      { x: 508, y: 664, ad: 'Base de la lengua', metin: 'Es una de las zonas cuyas lesiones son accesibles por vía transoral.' + K('685') },
      { x: 569, y: 496, ad: 'Faringe', metin: 'Los brazos del robot llegan de la boca a la faringe. La FDA aprobó en 2009 el abordaje transoral del cáncer orofaríngeo.' + K('685') },
      { x: 639, y: 742, ad: 'Seno piriforme', metin: 'Las lesiones de esta zona pueden alcanzarse por vía transoral.' + K('685') },
      { x: 675, y: 250, ad: 'Nasofaringe y adenoides', metin: 'Las lesiones de la nasofaringe y el tejido adenoideo están entre los objetivos de la cirugía robótica transoral.' + K('685') },
      { x: 588, y: 402, ad: 'Paladar blando y úvula', metin: 'La uvulopalatofaringoplastia puede realizarse con robot.' + K('685') },
      { x: 456, y: 1060, ad: 'Tiroides (abordaje transaxilar)', metin: 'Miller describe el abordaje transaxilar para la glándula tiroides y las paratiroides.' + K('685') }
    ] }]
  });

  /* ---------- 9. Port yerleri ve pozisyon ---------- */
  const PORT = {
    m: { yan: -1, ara: [4, 5], aci: 30, ad: '4.º o 5.º espacio (ejemplo derecho)' },
    s: { yan: 1, ara: [3, 6, 8], aci: -30, ad: '3.º, 6.º y 8.º espacio (ejemplo izquierdo)' },
    x: { yan: -1, ara: [3, 4, 5], aci: -30, ad: 'Espacios 3.º, 4.º y 5.º derechos' }
  };
  VIZ.kl31_port = (el) => SEKIL.sahne(el, {
    vb: [640, 436], vbDar: [360, 700], hareket: true, baslik: 'Puntos de entrada de los puertos y posición en la cirugía mitral robótica y la derivación coronaria',
    secenek: { id: 'm', ad: 'Procedimiento', liste: [{ d: 'm', ad: 'Válvula mitral' }, { d: 's', ad: 'Coronaria: figura' }, { d: 'x', ad: 'Coronaria: texto' }] },
    ciz: (S, t, p) => {
      const q = PORT[p.m], cx = 170;
      /* önden göğüs kafesi; kaburga i: yan kenardan kıkırdağa bezier */
      const gen = [0, 56, 84, 104, 116, 124, 130, 134, 136, 132, 122], yk = (i) => 44 + i * 27;
      const kab = (i, yn) => { const w = gen[i], y = yk(i); return [[cx + yn * w, y], [cx + yn * w * 1.0, y + 26], [cx + yn * w * 0.74, y + 36], [cx + yn * (w * 0.5 + 4), y + 32]]; };
      const bez = (b, u) => [0, 1].map((j) => (1 - u) ** 3 * b[0][j] + 3 * (1 - u) ** 2 * u * b[1][j] + 3 * (1 - u) * u * u * b[2][j] + u ** 3 * b[3][j]);
      let g = '';
      /* cerrahi tarafta CO₂ ve sönük akciğer */
      const sg = (yn) => `M${cx + yn * 12} 72C${cx + yn * 50} 46 ${cx + yn * 112} 96 ${cx + yn * 126} 190C${cx + yn * 132} 250 ${cx + yn * 130} 282 ${cx + yn * 124} 306C${cx + yn * 90} 268 ${cx + yn * 40} 268 ${cx + yn * 12} 284Z`;
      g += P(sg(-1), { f: q.yan < 0 && p.m !== 'm' ? C('warn', 22) : C('basic', 7) }) + P(sg(1), { f: q.yan > 0 ? C('warn', 22) : C('basic', 7) });
      /* arka kaburgalar soluk */
      for (let i = 1; i <= 10; i++) [-1, 1].forEach((yn) => { g += P(`M${cx + yn * 8} ${yk(i) - 20}C${cx + yn * gen[i] * 0.5} ${yk(i) - 42} ${cx + yn * gen[i]} ${yk(i) - 26} ${cx + yn * gen[i]} ${yk(i)}`, { s: C('ink', 22), w: 7 }); });
      const buyuk = (yn) => yn < 0 ? akciger('po-a', cx - 120, 66, 108, 214, 'sag') : akciger('po-b', cx + 14, 66, 108, 214, 'sol');
      const kucuk = (yn) => yn < 0 ? akciger('po-a', cx - 70, 118, 52, 96, 'sag', { sonuk: true }) : akciger('po-b', cx + 30, 118, 50, 96, 'sol', { sonuk: true });
      g += q.yan < 0 ? kucuk(-1) + buyuk(1) : buyuk(-1) + kucuk(1);
      g += damar([{ p: yol([[cx - 16, 70], [cx - 18, 120], [cx - 18, 150]]), w: 13 }, { p: yol([[cx - 18, 220], [cx - 18, 380]]), w: 14 }], 'basic') + damar([{ p: yol([[cx + 4, 160], [cx, 116], [cx + 16, 96], [cx + 28, 116], [cx + 26, 380]]), w: 15 }], 'crit');
      g += kalp(cx - 40, 134, 100);
      if (p.m === 'm') { g += P(D(yol([[cx - 18, 388], [cx - 18, 300], [cx - 18, 190]])), { s: C('clin', 85), w: 5 }) + P(D(yol([[cx + 26, 388], [cx + 26, 320]])), { s: C('clin', 85), w: 5 }) + S.akis([[cx - 18, 200], [cx - 18, 386]], t, { renk: 'basic', n: 5, hiz: 0.25, r: 3 }) + S.akis([[cx + 26, 386], [cx + 26, 250]], t, { renk: 'crit', n: 4, hiz: 0.3, r: 3 }); }
      if (q.yan > 0 || p.m === 'x') g += gaz(S, [cx + (q.yan > 0 ? 74 : -118), 130, 44, 130], t, 12);
      /* ön kaburgalar, kıkırdak, sternum */
      for (let i = 1; i <= 10; i++) [-1, 1].forEach((yn) => {
        const b = kab(i, yn), son = b[3], st = i <= 7 ? [cx + yn * 13, 74 + (i - 1) * 24] : [cx + yn * (18 + (i - 7) * 12), 232 + (i - 7) * 20];
        const d = `M${b.map((z) => z.map(n1).join(' ')).join(' ').replace(/^(\S+ \S+) /, '$1C')}`, kd = `M${n1(son[0])} ${n1(son[1])}Q${n1((son[0] * 1.2 + st[0] * 0.8) / 2)} ${n1(Math.max(son[1], st[1]) + 2)} ${st[0]} ${st[1]}`;
        g += P(d, { s: C('ink', 62), w: 9 }) + P(d, { s: KEMIK, w: 6 }) + P(kd, { s: C('basic', 60), w: 8 }) + P(kd, { s: C('basic', 18), w: 5 });
      });
      g += P(`M${cx - 16} 52L${cx + 16} 52L${cx + 14} 76L${cx + 11} 84L${cx + 13} 214Q${cx} 226 ${cx - 13} 214L${cx - 11} 84L${cx - 14} 76Z`, { f: KEMIK, s: C('ink', 62), w: 2 }) + P(`M${cx - 5} 220L${cx} 246L${cx + 5} 220Z`, { f: C('basic', 20), s: C('ink', 55) }) + P(D([[cx - 12, 80], [cx + 12, 80]]), { s: C('ink', 50) });
      /* portlar: i. aralık = i. ve i+1. kaburga arası */
      const uu = 0.34;
      q.ara.forEach((i, k) => {
        const a = bez(kab(i, q.yan), uu), b = bez(kab(i + 1, q.yan), uu), c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], hdf = [cx + (q.yan > 0 ? 14 : 4), 180];
        const uz = Math.hypot(hdf[0] - c[0], hdf[1] - c[1]), dr = [(hdf[0] - c[0]) / uz, (hdf[1] - c[1]) / uz], dis = [c[0] - dr[0] * 42, c[1] - dr[1] * 42], ic = [c[0] + dr[0] * uz * 0.5, c[1] + dr[1] * uz * 0.5], ac = Math.atan2(-dr[0], dr[1]) * 180 / Math.PI;
        if (p.m !== 'm') g += mil(dis, ic, 5) + agiz(ic, ac);
        g += G(`translate(${n1(c[0])} ${n1(c[1])}) rotate(${n1(ac)}) scale(.8)`, P('M-10 -32L10 -32L7 -16L4.5 -15L4.5 16L-4.5 16L-4.5 -15L-7 -16Z', { f: C('clin', 45), s: C('clin', 85, KOYU), w: 2 }));
        const lx = clamp(c[0] - dr[0] * (p.m === 'm' ? 40 : 48) + q.yan * 8, 20, 320), ly = c[1] - dr[1] * (p.m === 'm' ? 40 : 48) + 5;
        g += S.t(lx, ly, i + '.', { a: q.yan < 0 ? 'end' : 'start', c: 'b' });
      });
      g += S.t(6, 60, 'DER.', { c: 'k m' }) + S.t(334, 60, 'IZQ.', { c: 'k m', a: 'end' });
      let r = G(`translate(${S.dar ? 10 : 8} ${S.dar ? 8 : 4}) scale(1)`, g) + S.t(S.dar ? 180 : 178, S.dar ? 414 : 418, q.ad, { a: 'middle', c: 'b' });
      /* enine kesit: ayak ucundan bakış */
      const ex = S.dar ? 180 : 506, ey = S.dar ? 540 : 180, bl = q.yan;
      let e = E(0, 0, 108, 70, { f: C('warn', 30), s: C('warn', 68, KOYU), w: 2.4 }) + E(0, 0, 96, 59, { f: C('crit', 42), s: C('crit', 55, KOYU), w: 1.4 }) + E(0, -1, 88, 51, { f: C('basic', 8), s: C('ink', 40), w: 1.2 });
      for (let i = 0; i < 12; i++) { const a = -Math.PI / 2 + 0.45 + i * (2 * Math.PI - 0.9) / 11; if (Math.abs(a - Math.PI / 2) < 0.3) continue; e += G(`rotate(${n1(Math.atan2(55 * Math.sin(a) * 0.9, 92 * Math.cos(a)) * 180 / Math.PI + 90)} ${n1(92 * Math.cos(a))} ${n1(55 * Math.sin(a))})`, E(92 * Math.cos(a), 55 * Math.sin(a), 11, 3.4, { f: KEMIK, s: C('ink', 60), w: 1.2 })); }
      const ak = (yn) => yn === bl ? G(`translate(${yn > 0 ? 30 : 0} 0)`, P(`M${yn * 20} -4C${yn * 38} -14 ${yn * 50} 2 ${yn * 42} 18C${yn * 34} 26 ${yn * 22} 20 ${yn * 20} -4Z`, { f: C('crit', 48, KARA), s: C('crit', 65, KOYU) })) : P(`M${yn * 26} -36C${yn * 56} -48 ${yn * 84} -22 ${yn * 84} 2C${yn * 82} 30 ${yn * 50} 46 ${yn * 22} 36C${yn * 28} 14 ${yn * 36} -6 ${yn * 26} -36Z`, { f: C('crit', 26), s: C('crit', 60, KOYU), w: 1.8 });
      e += ak(-1) + ak(1) + P('M-14 -34C6 -46 44 -34 46 -14C46 4 18 14 2 8C-16 2 -22 -22 -14 -34Z', { f: C('crit', 62, KARA), s: C('crit', 70, KOYU), w: 2 }) + E(2, -18, 11, 9, { f: C('basic', 45) }) + E(24, -12, 12, 10, { f: C('crit', 45) });
      e += E(14, 28, 7, 7, { f: C('crit', 50), s: C('crit', 75, KOYU), w: 2 }) + E(0, 36, 15, 11, { f: KEMIK, s: C('ink', 60), w: 2 }) + P('M-5 46L0 62L5 46Z', { f: KEMIK, s: C('ink', 60) }) + E(0, -55, 14, 4, { f: KEMIK, s: C('ink', 60), w: 1.6 });
      if (p.m !== 'm') e += [[-150, 'ant.'], [38, 'arka']].map(([a]) => { const z = a * Math.PI / 180, px = 108 * Math.cos(z), py = 70 * Math.sin(z); return G(`rotate(${n1(Math.atan2(py * 2.4, px) * 180 / Math.PI + 90)} ${n1(px)} ${n1(py)})`, `<rect x="${n1(px - 24)}" y="${n1(py - 5)}" width="48" height="10" rx="4" style="fill:${C('accent', 65)};stroke:${C('accent', 90, KOYU)};stroke-width:1.6"/>`); }).join('');
      r += P(D([[ex - 126, ey + 92], [ex + 126, ey + 92], [ex + 126, ey + 106], [ex - 126, ey + 106]]) + 'Z', { f: C('basic', 34), s: C('basic', 75, KOYU), w: 2 });
      /* yükselten yastık: kalkan tarafın altında */
      const kk = q.aci > 0 ? -1 : 1; r += P(`M${ex + kk * 14} ${ey + 92}L${ex + kk * 104} ${ey + 92}L${ex + kk * 96} ${ey + 30}Z`, { f: C('clin', 28), s: C('clin', 75, KOYU), w: 1.8 });
      r += G(`translate(${ex} ${ey}) rotate(${q.aci})`, e);
      r += S.t(ex - 136, ey - 92, 'DER.', { c: 'k m' }) + S.t(ex + 136, ey - 92, 'IZQ.', { c: 'k m', a: 'end' }) + S.t(ex, ey - 92, '30°', { a: 'middle', c: 'b' });
      r += S.t(ex, ey + 128, p.m === 'm' ? ['Hombro derecho elevado 30°,', 'pelvis en supino'] : ['Supino: 30° a la derecha', 'azul-verde: parches de desfibrilador'].slice(0, 1), { a: 'middle', c: 'k b' });
      if (p.m !== 'm') r += `<rect x="${ex - 92}" y="${ey + 142}" width="22" height="9" rx="3" style="fill:${C('accent', 65)};stroke:${C('accent', 90, KOYU)}"/>` + S.t(ex - 64, ey + 151, 'parches de desfibrilación', { c: 'k' });
      if (!S.dar) r += S.t(ex, 372, 'Corte transversal, visto desde los pies', { a: 'middle', c: 'k m' });
      return r;
    },
    metin: (p) => ({
      m: '<b>Válvula mitral.</b> El hombro derecho se eleva 30° y la pelvis permanece en supino para el acceso femoral. Los trocares entran por el 4.º o 5.º espacio intercostal. La CEC se establece con cánulas femorales; el dibujo muestra juntos dos puntos de entrada alternativos.',
      s: '<b>Derivación coronaria, figura del libro.</b> Los trocares están en el 3.º, 6.º y 8.º espacio intercostal. Para la arteria mamaria izquierda se eleva el brazo izquierdo. Los parches están en el tórax posterior izquierdo y anterolateral derecho; el CO₂ suele insuflarse a 5–10 mmHg.',
      x: '<b>Derivación coronaria, texto del libro.</b> El pulmón derecho se colapsa y el hemitórax derecho se infla con CO₂. En la línea axilar anterior se colocan tres puertos de 1 cm en el 3.º, 4.º y 5.º espacio.'
    })[p.m] + K(p.m === 'm' ? '686' : p.m === 's' ? '687' : '688')
  });

  /* ---------- 10. Endoaortik balon ---------- */
  const AORT = yol([[214, 352], [212, 290], [212, 220], [228, 160], [268, 122], [318, 112], [366, 130], [394, 178], [400, 250], [402, 340], [402, 452]], 14);
  const AU = (() => { const u = [0]; for (let i = 1; i < AORT.length; i++) u.push(u[i - 1] + Math.hypot(AORT[i][0] - AORT[i - 1][0], AORT[i][1] - AORT[i - 1][1])); return u; })();
  const INN = (() => { let k = 0, e = 1e9; AORT.forEach((q, i) => { const d = Math.hypot(q[0] - 250, q[1] - 136); if (d < e) { e = d; k = i; } }); return AU[k]; })();
  const CM = INN / 6; /* Yalnız çizimde kullanılan ölçek. */
  const konum = [0.8, 2, 3, 4, 6];
  const ara = (a, b) => { const r = []; const N = (s) => { let i = 1; while (i < AU.length - 1 && AU[i] < s) i++; const k = (s - AU[i - 1]) / (AU[i] - AU[i - 1]); return [AORT[i - 1][0] + (AORT[i][0] - AORT[i - 1][0]) * k, AORT[i - 1][1] + (AORT[i][1] - AORT[i - 1][1]) * k]; }; const n = Math.max(2, Math.ceil(Math.abs(b - a) / 4)); for (let i = 0; i <= n; i++) r.push(N(a + (b - a) * i / n)); return r; };
  VIZ.kl31_balon = (el) => {
    const bit = SEKIL.sahne(el, {
    vb: [640, 480], vbDar: [360, 640], hareket: true, baslik: 'Posición del balón de oclusión endoaórtico y aviso de los monitores',
    secenek: { id: 'm', ad: 'Inflado', liste: [{ d: 't', ad: 'Inflado completo' }, { d: 'y', ad: 'Inflado insuficiente' }] },
    param: [{ id: 'k', ad: 'Posición (válvula → tronco braquiocefálico)', min: 0, max: 4, adim: 1, deger: 2 }],
    ciz: (S, t, p) => {
      const s0 = konum[p.k] * CM, tam = p.m === 't', hl = 0.85 * CM, tikali = p.k === 4 && tam, prok = p.k === 0;
      let g = '';
      /* kalp tabanı */
      g += P('M150 372C130 400 132 440 150 480L318 480C326 440 320 392 290 366C262 346 180 346 150 372Z', { f: C('crit', 55, KARA), s: C('crit', 70, KOYU), w: 2 }) + P('M188 376C184 410 190 446 206 480L262 480C258 440 250 400 238 376Z', { f: C('crit', 14), s: C('crit', 60, KOYU), w: 1.6 });
      const L = [
        { p: yol([[250, 140], [232, 96], [222, 62]]), w: 30 }, { p: [[226, 80], [219, 54]], w: 28 }, { p: yol([[222, 66], [196, 44], [150, 36], [112, 42]]), w: 20 }, { p: yol([[222, 66], [224, 34], [226, 4]]), w: 18 },
        { p: yol([[304, 116], [298, 60], [294, 4]]), w: 20 }, { p: yol([[352, 124], [364, 78], [392, 48], [432, 40]]), w: 22 },
        { p: AORT, w: 58 }, { p: [[214, 356], [213, 318]], w: 78 }
      ];
      g += damar(L, 'crit', { duvar: 11, ic: 12 });
      g += P('M180 356C190 350 202 340 212 336C222 340 236 350 246 356', { s: C('warn', 60, KOYU), w: 5 }) + P('M180 356C190 350 202 340 212 336C222 340 236 350 246 356', { s: C('warn', 25), w: 2.4 });
      g += P('M178 332C160 336 148 350 146 372M248 330C268 336 284 352 290 378', { s: C('crit', 80), w: 6 });
      /* 2–4 cm bandı */
      g += P(D(ara(2 * CM, 4 * CM)), { s: C('ok', 45), w: 46, uc: 'butt', o: 0.65 });
      const bb = ara(2 * CM, 4 * CM), b0 = bb[0], b1 = bb[bb.length - 1];
      g += P(`M${n1(b0[0] - 40)} ${n1(b0[1])}L${n1(b0[0] - 50)} ${n1(b0[1])}L${n1(b1[0] - 50)} ${n1(b1[1])}L${n1(b1[0] - 40)} ${n1(b1[1])}`, { s: C('ok', 85), w: 2.4 }) + S.t(b0[0] - 58, (b0[1] + b1[1]) / 2 + 5, '2–4 cm', { a: 'end', c: 'b', renk: 'ok' });
      /* kateter ve balon */
      const SON = AU[AU.length - 1], kat = ara(s0 - hl - 10 < 2 ? 2 : s0 - hl - 10, SON);
      g += P(D(kat), { s: C('clin', 85, KOYU), w: 9, uc: 'round' }) + P(D(kat), { s: C('clin', 40), w: 5.4, uc: 'round' });
      const bal = ara(Math.max(6, s0 - hl), s0 + hl), bw = tam ? 46 : 33;
      g += P(D(bal), { s: C('clin', 85, KOYU), w: bw }) + P(D(bal), { s: C('clin', 38), w: bw - 4 }) + P(D(bal), { s: 'var(--paper)', w: bw * 0.2, o: 0.5 }) + P(D(bal), { s: C('clin', 85, KOYU), w: 5 });
      /* anterograd akım: balonun distalinden arkus dallarına */
      const cik = Math.min(s0 + hl + 12, INN + (tikali ? 46 : -2));
      const dal = [[INN, L[0].p, L[2].p], [INN, L[0].p, L[3].p], [INN + 58, L[4].p], [INN + 108, L[5].p]];
      dal.forEach(([o, ...y], i) => { if (i < 2 && tikali) return; g += S.akis([...ara(cik, o).map(([x, y]) => [x + (!tam && p.k === 4 && i < 2 ? -16 : 0), y]), ...y.flat()], t, { renk: 'crit', n: 5, hiz: 0.2, r: 3.4 }); });
      g += S.akis(ara(Math.max(INN + 120, cik), SON), t, { renk: 'crit', n: 5, hiz: 0.22, r: 3.4 });
      if (!tam) [-20, 20].forEach((o) => { const y = ara(Math.max(8, s0 - hl - 22), s0 + hl + 14).map((q, i, A) => { const c = A[Math.min(A.length - 1, i + 1)], d = A[Math.max(0, i - 1)], n = Math.hypot(c[0] - d[0], c[1] - d[1]) || 1; return [q[0] - (c[1] - d[1]) / n * o, q[1] + (c[0] - d[0]) / n * o]; }); g += S.akis(y, t, { renk: 'accent', n: 5, hiz: 0.6, ters: true, r: 4 }); });
      if (tikali) g += P('M238 108L262 132M262 108L238 132', { s: C('crit', 95), w: 5 });
      g += S.t(104, 24, 'al brazo derecho', { a: 'middle', c: 'k m' }) + S.t(S.dar ? 412 : 436, S.dar ? 22 : 24, 'al brazo izquierdo', { a: 'middle', c: 'k m' }) + S.t(364, 300, ['de la arteria', 'femoral'], { c: 'k m', a: 'end' });
      let r = G(S.dar ? 'translate(-64 4) scale(.94)' : 'translate(-24 0)', g);
      /* monitörler */
      const M = S.dar ? [[6, 474, 112, 92], [124, 474, 112, 92], [242, 474, 112, 92]] : [[474, 14, 158, 104], [474, 156, 158, 104], [474, 298, 158, 128]];
      const cerceve = ([x, y, w, h], alarm) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" style="fill:color-mix(in srgb, black 82%, var(--c-basic));stroke:${alarm ? C('crit', 90) : C('ink', 55)};stroke-width:${alarm ? 4 : 3}"/>`;
      const iz = (m, yok, c) => { const [x, y, w, h] = m, q = []; for (let i = 0; i <= 70; i++) { const u = i / 70, f = (u * 4 + t * 0.7) % 1; q.push([x + 8 + u * (w - 16), y + h * (yok ? 0.84 : 0.5) - (yok ? 0 : 9 * Math.exp(-((f - 0.3) ** 2) / 0.02))]); } return cerceve(m, yok) + P(D(q), { s: yok ? C('crit', 85, 'white') : C(c, 60, 'white'), w: 2.6 }) + (yok && Math.sin(t * 6) > -0.4 ? S.t(x + w / 2, y + 30, S.dar ? 'SIN SEÑAL' : 'pérdida de señal', { a: 'middle', c: 'b k', renk: '#ffb4ac' }) : ''); };
      r += iz(M[0], tikali, 'crit') + S.t(M[0][0] + M[0][2] / 2, M[0][1] + M[0][3] + 18, 'Radial derecha', { a: 'middle', c: 'k b', renk: tikali ? 'crit' : 'ink' });
      r += iz(M[1], false, 'crit') + S.t(M[1][0] + M[1][2] / 2, M[1][1] + M[1][3] + 18, 'Radial izquierda', { a: 'middle', c: 'k b' });
      /* TEE: çıkan aorta uzun ekseni */
      const [tx, ty, tw, th] = M[2], ax = tx + tw / 2, ay2 = ty + 5, R = th - 12, yon = (a, ra) => [ax + ra * Math.sin(a), ay2 + ra * Math.cos(a)], A = 0.78;
      const yay = []; for (let i = 0; i <= 14; i++) yay.push(yon(-A + 2 * A * i / 14, R));
      r += cerceve(M[2], prok || !tam) + `<defs><clipPath id="kl31-tee"><path d="${D([[ax, ay2], ...yay])}Z"/></clipPath></defs>` + P(D([[ax, ay2], ...yay]) + 'Z', { f: 'color-mix(in srgb, white 16%, black)' });
      const yk = (u) => ty + th * u, kx = ax - tw * 0.2, bx = kx + 8 + konum[p.k] * tw * 0.069;
      r += `<g clip-path="url(#kl31-tee)">` + P(`M${tx} ${n1(yk(0.46))}L${n1(kx)} ${n1(yk(0.42))}L${tx + tw} ${n1(yk(0.44))}M${tx} ${n1(yk(0.84))}L${n1(kx)} ${n1(yk(0.86))}L${tx + tw} ${n1(yk(0.84))}`, { s: 'color-mix(in srgb, white 80%, black)', w: 4 }) + P(`M${n1(kx)} ${n1(yk(0.43))}L${n1(kx + 9)} ${n1(yk(0.64))}L${n1(kx)} ${n1(yk(0.85))}`, { s: 'color-mix(in srgb, white 90%, black)', w: 2.4 })
        + E(bx, yk(0.645), tw * 0.1, th * (tam ? 0.185 : 0.12), { f: 'color-mix(in srgb, white 34%, black)', s: prok ? C('crit', 70, 'white') : 'white', w: 2.6 })
        + (!tam ? S.akis([[bx + 24, yk(0.5)], [bx - 20, yk(0.5)]], t, { renk: 'accent', n: 4, hiz: 0.8, r: 3 }) + S.akis([[bx + 24, yk(0.79)], [bx - 20, yk(0.79)]], t, { renk: 'crit', n: 4, hiz: 0.8, r: 3 }) : '') + '</g>';
      r += S.t(M[2][0] + tw / 2, ty + th + 18, S.dar ? 'ETE' : prok ? 'ETE: se acerca a la válvula' : !tam ? 'ETE: flujo de fuga' : 'ETE', { a: 'middle', c: 'k b', renk: prok || !tam ? 'crit' : 'ink' });
      if (S.dar) r += S.t(180, 620, tikali ? 'Señal radial derecha perdida' : prok ? 'ETE: el balón se acerca a la válvula' : !tam ? 'ETE: fuga alrededor del balón' : p.k === 4 ? 'Distal a la banda objetivo' : 'Balón en la banda objetivo', { a: 'middle', c: 'b', renk: tikali || prok || !tam ? 'crit' : p.k === 4 ? 'warn' : 'ok' });
      return r;
    },
    metin: (p) => (p.k === 4 && p.m === 't' ? '<b>El balón se desplazó distalmente.</b> El origen del tronco braquiocefálico quedó cerrado: se pierde la señal radial derecha y se mantiene la izquierda.' : p.k === 4 ? '<b>El balón se desplazó distalmente y no se infló del todo.</b> En el esquema hay fuga. Si se obstruye el tronco braquiocefálico, puede perderse la señal radial derecha.' : p.k === 0 ? '<b>El balón se desplazó proximalmente.</b> Puede herniarse a través de la válvula. Este desplazamiento se ve con más facilidad con ETE.' : '<b>Objetivo de la Figura 71.13.</b> El balón está en la aorta ascendente, 2–4 cm distal a la válvula; se observan ambas curvas de presión radial.') + K('688')
      + (p.m === 'y' ? ' <b>Inflado insuficiente:</b> la fuga alrededor del balón se ve con Doppler color en la ETE.' : ' Una presión del balón superior a 300 mmHg suele lograr una oclusión completa.') + K('688')
      + ' El catéter es de 17 o 21 Fr; proporciona al cayado un flujo anterógrado de 4 o 5 L/min.' + K('687–688') + ' Las posiciones y los trazos de presión son esquemáticos.'
    });
    nitel(el);
    return bit;
  };

  /* ---------- 11. RATS ---------- */
  VIZ.kl31_rats = (el) => SEKIL.sahne(el, {
    vb: [640, 440], vbDar: [360, 520], hareket: true, baslik: 'CO₂ insuflado en el hemitórax en la cirugía toracoscópica asistida por robot',
    secenek: { id: 'm', ad: 'Situación', liste: [{ d: 'n', ad: 'Funcionamiento normal' }, { d: 'p', ad: 'Desgarro pleural contralateral' }, { d: 's', ad: 'Enfisema subcutáneo' }, { d: 'e', ad: 'Embolia gaseosa' }] },
    ciz: (S, t, p) => {
      const tp = p.m === 'p', u = RMt(t), mx = tp ? 8 - 30 * u : p.m === 'e' ? 8 : 8, sis = tp ? 1 - 0.42 * u : 1;
      const dis = 'M142 0C140 24 92 30 62 52C30 78 20 170 24 300L24 372L376 372L376 300C380 170 370 78 338 52C308 30 260 24 258 0Z', ic = 'M160 0C158 36 108 42 78 64C50 90 42 176 46 300C46 320 52 330 60 336C110 292 170 300 200 316C230 300 290 292 340 336C348 330 354 320 354 300C358 176 350 90 322 64C292 42 242 36 240 0Z';
      let g = P(dis, { f: C('warn', 28), s: C('warn', 65, KOYU), w: 2.4 }) + P(ic, { f: C('basic', 8), s: C('crit', 50, KOYU), w: 1.8 });
      /* cerrahi taraf: CO₂ dolu boşluk */
      const me = 178 + mx; g += P(`M150 44C108 44 92 56 78 66C52 92 44 176 48 298C50 318 54 328 60 334C100 298 140 296 ${me - 10} 306L${me} 60Z`, { f: C('warn', 24) });
      for (let i = 0; i < 8; i++) { g += [[40 + (i < 2 ? 22 - i * 13 : 0), 1], [360 - (i < 2 ? 22 - i * 13 : 0), -1]].map(([x]) => E(x, 88 + i * 29, 6, 9, { f: KEMIK, s: C('ink', 60), w: 1.6 })).join(''); }
      /* karşı akciğer soluyor */
      const so = 1 + 0.02 * Math.sin(t * 1.8), w = 122 * sis * so, h = 246 * (tp ? 1 - 0.3 * u : 1);
      if (tp) g += P(`M${226 + mx} 70C300 44 336 92 346 180C352 240 350 296 340 328C300 296 250 300 ${222 + mx} 312Z`, { f: C('warn', 10 + 22 * u) }) + gaz(S, [316 - 40 * u, 90, 30 + 40 * u, 200], t, Math.round(3 + 14 * u));
      g += akciger('ra-b', 224 + mx, 60 + (tp ? 24 * u : 0), w, h, 'sol', { ton: 24 });
      g += akciger('ra-a', 112 + mx * 0.6, 130, 60, 112, 'sag', { sonuk: true });
      g += gaz(S, [54, 100, 60, 190], t, 22);
      /* büyük venler */
      const dar = tp ? 1 - 0.5 * u : p.m === 'e' ? 0.85 : 1, hx = 158 + mx;
      g += damar([{ p: yol([[hx + 14, 44], [hx + 14, 100], [hx + 18, 156]]), w: 17 * dar }, { p: yol([[hx + 16, 218], [hx + 12, 270], [hx + 8, 330]]), w: 19 * dar }], 'basic');
      g += damar([{ p: yol([[hx + 58, 170], [hx + 52, 116], [hx + 70, 96], [hx + 84, 116], [hx + 84, 300]]), w: 17 }], 'crit');
      /* trakea, çift lümenli tüp */
      const tr = [[200, 0], [200 + mx * 0.5, 60], [200 + mx * 0.8, 106]], sa = [[200 + mx * 0.8, 106], [174 + mx, 138]], sl = [[200 + mx * 0.8, 106], [236 + mx, 134]];
      g += [tr, sa, sl].map((q) => P(D(q), { s: C('ink', 55), w: 26 })).join('') + [tr, sa, sl].map((q) => P(D(q), { s: C('basic', 10), w: 20 })).join('') + P(D(tr), { s: C('ink', 25), w: 20, k: '3 8', uc: 'butt' });
      const l1 = [[196, 0], [196 + mx * 0.5, 60], [197 + mx * 0.8, 96]], l2 = [[205, 0], [205 + mx * 0.5, 60], [207 + mx * 0.8, 104], [230 + mx, 130]];
      g += P(D(l1), { s: C('clin', 70, KOYU), w: 8 }) + P(D(l1), { s: C('clin', 22), w: 5 }) + P(D(l2), { s: C('clin', 70, KOYU), w: 8 }) + P(D(l2), { s: C('clin', 22), w: 5 }) + G(`translate(${n1(219 + mx)} ${n1(119)}) rotate(40)`, E(0, 0, 9, 10, { f: C('basic', 40), s: C('basic', 80, KOYU), o: 0.8 })) + S.akis(l2, t, { renk: 'basic', n: 3, hiz: 0.6, r: 2.8 });
      g += kalp(hx, 138, 104, { sag: p.m === 'e' ? 1 + 0.12 * u : 1 });
      const dia = 'M58 336C110 290 170 298 200 314C230 298 290 290 342 336'; g += P(dia, { s: C('crit', 72, KOYU), w: 7 }) + P(dia, { s: C('crit', 45), w: 3.4 });
      /* robot aletleri */
      [[132, 24], [196, 4], [262, -16]].forEach(([y, e]) => { const a = [-6, y - e], b = [44, y], c = [106, y + (200 - y) * 0.35]; const ac = Math.atan2(-(b[0] - a[0]), b[1] - a[1]) * 180 / Math.PI; g += mil([-6, y - e * 0.6], c, 6) + agiz(c, -90 + 8) + trokar([30, y - e * 0.2], -90 + (e > 10 ? 14 : e < 0 ? -12 : 2)); });
      if (tp) { g += P(`M${me + 4} 250L${me + 46} 262`, { s: C('crit', 90), w: 4, k: '3 4' }) + S.akis([[120, 262], [me + 10, 254], [me + 74, 305], [338, 316], [342, 170]], t, { renk: 'crit', n: 9, hiz: 0.22, r: 4 }); }
      if (p.m === 's') for (let i = 0; i < 26; i++) { const q = S.boyunca(yol([[32, 300], [30, 230], [32, 150], [50, 80], [86, 46], [140, 24], [150, 6]]), ((t * 0.05) + i / 26) % 1); g += E(q[0] + (i % 3) * 3 - 3, q[1], 3 + (i % 3) * 1.5, 3 + (i % 3) * 1.5, { f: 'var(--paper)', s: C('crit', 85), w: 1.8 }); }
      if (p.m === 'e') { const y = yol([[hx - 40, 290], [hx + 6, 300], [hx + 14, 250], [hx + 30, 180], [hx + 38, 210], [hx + 52, 232]]); for (let i = 0; i < 8; i++) { const q = S.boyunca(y, ((t * 0.16) + i / 8) % 1); g += E(q[0], q[1], 5, 5, { f: 'var(--paper)', s: C('crit', 85), w: 2.2 }); } g += damar([{ p: yol([[hx - 46, 288], [hx - 10, 300], [hx + 10, 296]]), w: 8 }], 'basic'); }
      const k = S.dar ? 0.87 : 1.08, ox = S.dar ? 6 : 14;
      let r = G(`translate(${ox} 22) scale(${k})`, g) + S.t(ox + 4, 16, 'Lado quirúrgico', { c: 'k b' }) + S.t(ox + 396 * k, 16, 'Lado ventilado', { c: 'k b', a: 'end' });
      const D1 = { n: [0.25, 0.5], p: [0.25 + 0.65 * u, 0.5 - 0.4 * u], s: [0.5, 0.35], e: [0.4, 0.5 - 0.38 * u] }[p.m];
      const a = S.dar ? [96, 408] : [546, 84], b = S.dar ? [264, 408] : [546, 242], ok = { n: ['', ''], p: [' ↑', ' ↓'], s: ['', ' ↓'], e: ['', ' ↓'] }[p.m];
      r += kadran(S, a[0], a[1], S.dar ? 40 : 50, p.m === 'e' ? 0.25 : p.m === 's' ? 0.25 : D1[0], 'Presión de la vía aérea' + ok[0]);
      /* arter izi ekranı */
      const [x, y] = [b[0] - 74, b[1] - 42], q = []; for (let i = 0; i <= 80; i++) { const f = (i / 80 * 4 + t * 0.9) % 1; q.push([x + 8 + i / 80 * 132, y + 74 - (D1[1] * 1.5) * (14 + 42 * (Math.exp(-((f - 0.2) ** 2) / 0.012) + 0.4 * Math.exp(-((f - 0.45) ** 2) / 0.02)))]); }
      r += `<rect x="${x}" y="${y}" width="148" height="84" rx="9" style="fill:color-mix(in srgb, black 82%, var(--c-basic));stroke:${ok[1] ? C('crit', 85) : C('ink', 55)};stroke-width:3"/>` + P(D(q), { s: C('crit', 60, 'white'), w: 2.6 }) + S.t(b[0], y + 102, 'Presión arterial' + ok[1], { a: 'middle', c: 'k b' });
      r += S.t(S.dar ? 180 : 546, S.dar ? 506 : 366, { n: 'PaCO₂ ↑', p: 'Neumotórax a tensión', s: 'Gas bajo la piel', e: 'Retorno venoso ↓' }[p.m], { a: 'middle', c: 'b', renk: p.m === 'n' ? 'warn' : 'crit' });
      return r;
    },
    metin: (p) => ({
      n: '<b>Funcionamiento normal.</b> El CO₂ comprime el pulmón, desplaza ligeramente el mediastino y mejora la visibilidad del campo quirúrgico. Pueden aparecer inestabilidad hemodinámica e hipercapnia durante la ventilación unipulmonar.',
      p: '<b>Desgarro pleural.</b> El CO₂ pasa al lado del pulmón ventilado. La ventilación se dificulta, se desplaza el mediastino y se comprimen las grandes venas; el neumotórax a tensión compromete la circulación.',
      s: '<b>Enfisema subcutáneo.</b> Al lesionarse la pleura, el gas puede extenderse bajo la piel. En los casos graves, la circulación también puede alterarse.',
      e: '<b>Embolia gaseosa venosa.</b> Las burbujas llegan al corazón derecho. La disminución del retorno venoso y la insuficiencia cardiaca derecha pueden provocar un evento cardiaco grave.'
    })[p.m] + K('689')
  });
  // Ayırma sırası Atlas notundaki prova örneğidir.
  VIZ.kl31_ayirma = (el) => SEKIL.adim(el, {
    vb: [360, 215], oto: false, baslik: 'Ensayo de desacoplamiento de urgencia, vista cenital',
    ortak: (S, i) => {
      const y = [72, 72, 56, 10][i];
      let r = S.kutu(32, 136, 296, 60, { dolgu: 'basic-soft', renk: 'basic' })
        + S.daire(62, 166, 18, { dolgu: 'paper' })
        + S.kutu(84, 148, 224, 36, { dolgu: 'paper', yazi: 'Paciente' })
        + S.kutu(105, y, 150, 32, { dolgu: 'clin-soft', renk: 'clin', yazi: 'Carro del paciente' });
      for (const x of [120, 160, 200, 240]) {
        r += parca([x, y + 32], [x, y + 54], 9) + eklem([x, y + 32], 5);
        r += S.kutu(x - 5, 126, 10, 15, { renk: 'basic', dolgu: 'basic-soft' });
        if (!i) r += mil([x, 117], [x, 154], 3);
      }
      if (i >= 2) r += S.ok([[277, 114], [277, 20]], { renk: 'clin', w: 3 });
      return r;
    },
    adimlar: [
      { ad: 'Crisis', metin: 'El equipo anuncia la necesidad de desacoplar con urgencia. Un movimiento de la mesa incompatible con los brazos acoplados puede desgarrar el tejido.' + K('682') },
      { ad: 'Instrumentos', metin: 'En el ejemplo del Atlas, el equipo quirúrgico retira los instrumentos bajo control visual. La mesa permanece fija.' },
      { ad: 'Brazos', metin: 'En el ejemplo del Atlas, los brazos se separan de los trocares. Se comprueba el espacio por el que se retirará el carro.' },
      { ad: 'Acceso', metin: 'En el ejemplo del Atlas, el carro se aleja de la mesa. Antes de mover la mesa se verifica que las conexiones estén separadas.' }
    ]
  });


  function RMt(t) { return clamp(t / 4, 0, 1); }
})();
