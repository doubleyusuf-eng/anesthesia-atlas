(function () {
  'use strict';
  const VIZ = window.VIZ, SEKIL = window.SEKIL;
  const RM = window.VIZ_YARDIM && window.VIZ_YARDIM.RM;
  const K = (s) => `[[K8 C1 s. ${s}]]`;
  const KIS = '<small>AI aurícula izquierda, VI ventrículo izquierdo, AD aurícula derecha, VD ventrículo derecho, Ao aorta, TSVI tracto de salida del ventrículo izquierdo.</small>';

  /* ---------- ortak çizim yardımcıları ---------- */
  const n1 = (v) => (Math.round(v * 10) / 10).toString();
  const sin2 = (u) => Math.pow(Math.sin(u), 2);
  const kis = (v, a, b) => Math.max(a, Math.min(b, v));
  const ara = (a, b, u) => a + (b - a) * u;
  const arap = (a, b, u) => a.map((p, i) => [ara(p[0], b[i][0], u), ara(p[1], b[i][1], u)]);
  const yum = (p, kapali) => { // noktalardan geçen yumuşak eğri (Catmull-Rom)
    const n = p.length, q = (i) => (kapali ? p[(i + n) % n] : p[kis(i, 0, n - 1)]);
    let d = `M${n1(p[0][0])} ${n1(p[0][1])}`;
    for (let i = 0; i < (kapali ? n : n - 1); i++) {
      const a = q(i - 1), b = q(i), c = q(i + 1), e = q(i + 2);
      d += `C${n1(b[0] + (c[0] - a[0]) / 6)} ${n1(b[1] + (c[1] - a[1]) / 6)} ${n1(c[0] - (e[0] - b[0]) / 6)} ${n1(c[1] - (e[1] - b[1]) / 6)} ${n1(c[0])} ${n1(c[1])}`;
    }
    return d + (kapali ? 'Z' : '');
  };
  const yol = (d, dolgu, kenar, w, ek) => `<path d="${d}" style="fill:${dolgu || 'none'};stroke:${kenar || 'none'};stroke-width:${w || 2};stroke-linecap:round;stroke-linejoin:round;${ek || ''}"/>`;
  const C = (k) => `var(--kl-${k})`;
  const V = (k) => `var(--${k})`;
  const boru = (pts, w, dolgu, kenar) => { const d = yum(pts); return yol(d, 'none', kenar, w + 5, 'stroke-linecap:butt') + yol(d, 'none', dolgu, w, 'stroke-linecap:butt'); };
  const yer = (ox, oy, k = 1) => ({
    g: (s, op) => `<g transform="translate(${n1(ox)} ${n1(oy)}) scale(${k})"${op != null ? ` opacity="${op}"` : ''}>${s}</g>`,
    t: (S, x, y, s, o) => S.t(ox + x * k, oy + y * k, s, o)
  });
  const kucult = (pts, s) => { const n = pts.length, x = pts.reduce((a, p) => a + p[0], 0) / n, y = pts.reduce((a, p) => a + p[1], 0) / n; return pts.map((p) => [x + (p[0] - x) * s, y + (p[1] - y) * s]); };

  /* kalp döngüsü: f = 0 R dalgası, 0–0,38 sistol (T sonu), sonra diyastol */
  const faz = (t, T) => (RM ? 0.27 : (t / (T || 1.9)) % 1);
  const kas = (f) => (f < 0.34 ? sin2((Math.PI / 2) * (f / 0.34)) : f < 0.56 ? sin2((Math.PI / 2) * (1 - (f - 0.34) / 0.22)) : 0);
  const tepe = (f, a, b) => (f > a && f < b ? sin2((Math.PI * (f - a)) / (b - a)) : 0);
  const sistol = (f) => f < 0.38;
  const ekgY = (u) => { const f = ((u % 1) + 1) % 1, g = (m, s, a) => { let d = Math.abs(f - m); d = Math.min(d, 1 - d); return a * Math.exp(-(d * d) / (2 * s * s)); }; return g(0.84, 0.026, 0.16) + g(0.972, 0.008, -0.14) + g(0, 0.01, 1) + g(0.03, 0.009, -0.26) + g(0.28, 0.04, 0.3); };
  const ekg = (S, x, y, w, h, f) => {
    const u0 = -0.1, u1 = 1.1, X = (u) => x + ((u - u0) / (u1 - u0)) * w, pts = [];
    for (let i = 0; i <= 260; i++) { const u = ara(u0, u1, i / 260); pts.push([X(u), y + h * 0.78 - ekgY(u) * h * 0.66]); }
    return `<rect x="${n1(X(0))}" y="${n1(y)}" width="${n1(X(0.38) - X(0))}" height="${h}" style="fill:${V('crit-soft')};opacity:.8"/>`
      + S.cizgi(pts, { renk: 'ink', w: 1.8 }) + S.t(X(0.19), y + h + 15, 'sístole', { a: 'middle', c: 'k m' }) + S.t(X(0.7), y + h + 15, 'diástole', { a: 'middle', c: 'k m' })
      + S.cizgi([[X(f), y - 2], [X(f), y + h + 1]], { renk: 'accent', w: 2 }) + S.daire(X(f), y + h * 0.78 - ekgY(f) * h * 0.66, 4.5, { dolgu: 'accent', renk: 'paper' });
  };

  /* ek seçici / açıp kapama düğmeleri: d nesnesi ciz ve metin içinde okunur */
  const yenile = (el) => {
    const r = el.querySelector('input[data-k]');
    if (r) r.dispatchEvent(new Event('input', { bubbles: true }));
    else { const b = el.querySelector('.sk-ust [data-s][aria-pressed="true"]'); if (b) b.click(); }
  };
  const cok = (el, ekler, kur) => {
    const d = {}; ekler.forEach((e) => { d[e.id] = e.deger; });
    const son = SEKIL.sahne(el, kur(d));
    const kap = document.createElement('div'); kap.className = 'kl35b-ek';
    const gr = ekler.filter((e) => !e.liste);
    kap.innerHTML = ekler.filter((e) => e.liste).map((e) => `<div class="seg" role="group" aria-label="${e.ad}">${e.liste.map((o) => `<button type="button" data-e="${e.id}" data-v="${o.d}" aria-pressed="${d[e.id] === o.d}">${o.ad}</button>`).join('')}</div>`).join('')
      + (gr.length ? `<div class="seg" role="group" aria-label="Activar o desactivar">${gr.map((e) => `<button type="button" data-e="${e.id}" aria-pressed="${!!d[e.id]}">${e.ad}</button>`).join('')}</div>` : '');
    el.querySelector('.sk-ust').after(kap);
    kap.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-e]'); if (!b) return;
      const id = b.dataset.e;
      if (b.dataset.v != null) { d[id] = b.dataset.v; kap.querySelectorAll(`[data-e="${id}"]`).forEach((z) => z.setAttribute('aria-pressed', z === b)); }
      else { d[id] = !d[id]; b.setAttribute('aria-pressed', d[id]); }
      yenile(el);
    });
    return son;
  };

  /* kısa eksen: A bağıl boşluk alanı, yassi 0–1 septal düzleşme, rv sağ ventrikül derinliği */
  const kisaEksen = (cx, cy, A, o = {}) => {
    const k = o.k || 1, r = 46 * Math.sqrt(A) * k, R = Math.sqrt(r * r + 2240 * k * k), ys = o.yassi || 0, dep = (o.rv || 34) * k;
    const halka = (q) => { const p = []; for (let i = 0; i < 28; i++) { const a = (i / 28) * 2 * Math.PI; let x = Math.cos(a) * q; const y = Math.sin(a) * q * (1 + ys * 0.08); const sinir = -q * (1 - ys * 0.72); if (x < sinir) x = ara(x, sinir, Math.min(1, ys * 1.3)); p.push([cx + x, cy + y]); } return p; };
    const sol = cx - R * (1 - ys * 0.72), y0 = R * 0.82, pr = Math.min(9.5 * k, r * 0.42);
    const rv = [[cx - R * 0.5, cy - y0], [sol - dep * 0.55, cy - y0 * 0.86], [sol - dep, cy - y0 * 0.2], [sol - dep * 0.9, cy + y0 * 0.45], [sol - dep * 0.3, cy + y0 * 0.95], [cx - R * 0.45, cy + y0 * 0.92], [cx - R * 0.2, cy]];
    const pap = (a) => { const q = r - pr * 0.45; return `<ellipse cx="${n1(cx + Math.cos(a) * q)}" cy="${n1(cy + Math.sin(a) * q)}" rx="${n1(pr)}" ry="${n1(pr * 0.82)}" style="fill:${C('myo')};stroke:${C('kenar')};stroke-width:1"/>`; };
    return yol(yum(rv, true), C('sag'), o.rvk || C('myo'), 7 * k) + yol(yum(halka(R), true), C('myo'), C('kenar'), 1.6)
      + (o.sept ? yol(yum(halka((R + r) / 2).slice(10, 19)), 'none', V('accent'), 5) : '')
      + yol(yum(halka(Math.max(0, r)), true), C('sol'), C('kenar'), 1.4) + (r > 5 ? pap(0.65) + pap(2.5) : '');
  };
  const panel = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" style="fill:${C('gece')};stroke:${V('line')};stroke-width:1.2"/>`;
  const AK = { c: 'k', renk: 'var(--kl-ak)' };
  const ak = (o) => Object.assign({}, AK, o);

  /* ---------- 1) beş görüntü ---------- */
  VIZ.kl35b_protokol = (el) => {
    const nokta = [
      { x: 601, y: 766, ad: 'ME 4 cámaras', metin: `Medioesofágico de cuatro cámaras. Las dos aurículas y los dos ventrículos en el mismo corte; en el taponamiento, aquí se ve el colapso de la aurícula derecha en la sístole. ${K('1257, 1259')}`, yon: 156, aci: 31, r: 627 },
      { x: 622, y: 562, ad: 'ME eje largo VA', metin: `Corte medioesofágico de eje largo de la válvula aórtica. Muestra el TSVI y la valva mitral anterior: SAM y el trazado en modo M de la válvula aórtica. ${K('1256–1257, 1259')}`, yon: 151, aci: 32, r: 528 },
      { x: 617, y: 663, ad: 'ME bicava', metin: `Bicava medioesofágico. Desembocadura de las venas cavas en la aurícula derecha. ${K(1259)} En el corte modificado, la presión sistólica del VD se estima sumando la presión de la aurícula derecha al gradiente calculado a partir del chorro de insuficiencia tricuspídea. ${K('1255, 1259')}`, yon: 180, aci: 26, r: 328 },
      { x: 326, y: 1228, ad: 'TG eje corto', metin: `Eje corto transgástrico. Corta el ventrículo izquierdo en sentido transversal; es adecuado para seguir el área de la cavidad y el movimiento de la pared. ${K('1255, 1259')}`, yon: 249, aci: 30, r: 445 },
      { x: 739, y: 900, ad: 'Aorta descendente, eje corto', metin: `Eje corto de la aorta descendente. En este corte también se ve el derrame pleural izquierdo alrededor de la aorta. ${K('1259, 1268')}`, yon: 0, aci: 32, r: 245, dx: -142 }
    ];
    const s1 = SEKIL.cizim(el, { baslik: 'Posición de la sonda de ETE en el esófago y el estómago', giris: `La sonda avanza por el esófago y después entra en el estómago. Seleccione un número: la ilustración muestra la orientación del corte y, a su lado, aparece la imagen ecocardiográfica esperada. Toda la secuencia puede durar menos de 5 minutos. ${K(1259)}`,
      gorunumler: [{ ad: 'Vista lateral', resim: '../img/klinik/35b-toe-duzlem.webp', en: 1024, boy: 1536, noktalar: nokta }] });
    let g = -1, s2 = () => {};
    const kap = document.createElement('div'); kap.className = 'kl35b-eko';
    el.querySelector('.sk-cz-yan').appendChild(kap);
    const bos = (p, ad, x, y, S) => yol(yum(p, true), C('gece'), C('gris'), 5) + (ad ? S.t(x, y, ad, ak({ a: 'middle' })) : '');
    const eko = (S, t) => {
      const k = kas(faz(t)), R = 222, a = 0.74, dx = Math.sin(a) * R, dy = Math.cos(a) * R;
      const sek = `M150 6L${n1(150 - dx)} ${n1(6 + dy)}A${R} ${R} 0 0 0 ${n1(150 + dx)} ${n1(6 + dy)}Z`;
      let s = '';
      if (g === 0) {
        const acik = 1 - Math.min(1, k * 4), m = 14 * acik;
        s = bos([[156, 50], [190, 44], [220, 62], [217, 93], [162, 97]], 'AI', 189, 78, S) + bos([[142, 60], [112, 60], [84, 82], [92, 105], [139, 103]], 'AD', 115, 88, S)
          + bos(kucult([[166, 106], [214, 102], [224, 138], [212, 180], [190, 206], [172, 172]], 1 - 0.2 * k), 'VI', 195, 150, S) + bos(kucult([[142, 112], [94, 114], [90, 142], [112, 172], [148, 194], [152, 150]], 1 - 0.16 * k), 'VD', 122, 148, S)
          + yol(`M164 99Q178 ${106 + m} ${186 - m * 0.6} ${106 + m}M216 97Q202 ${104 + m} ${190 + m * 0.6} ${106 + m}M94 108Q108 ${112 + m} ${114 - m * 0.5} ${113 + m}M141 107Q128 ${112 + m} ${118 + m * 0.5} ${113 + m}`, 'none', C('ak'), 2.6);
      } else if (g === 1) {
        s = bos([[150, 190], [185, 158], [232, 134], [246, 148], [200, 186], [160, 208]], 'VD', 204, 168, S) + bos([[112, 50], [150, 38], [188, 48], [186, 80], [118, 86]], 'AI', 150, 68, S)
          + bos(kucult([[108, 94], [164, 96], [184, 116], [146, 148], [98, 182], [62, 166], [78, 122]], 1 - 0.14 * k), 'VI', 106, 146, S) + bos([[190, 82], [236, 70], [262, 84], [266, 106], [206, 122], [188, 108]], 'Ao', 236, 100, S)
          + yol(k > 0.2 ? 'M114 90Q128 106 136 110M186 86Q158 106 138 110' : 'M114 90Q110 112 104 128M186 86Q176 112 160 130', 'none', C('ak'), 3) + yol(k > 0.2 ? 'M192 84L214 80M200 120L220 114' : 'M192 84Q206 96 208 102M200 120Q208 110 208 102', 'none', C('ak'), 2.6);
        s = `<g transform="translate(16 42) scale(.82)">${s}</g>`;
      } else if (g === 2) {
        s = bos([[92, 50], [150, 36], [212, 50], [204, 80], [150, 88], [98, 84]], 'AI', 150, 68, S) + bos([[30, 148], [98, 116], [104, 142], [44, 178]], '', 0, 0, S) + bos([[204, 106], [262, 110], [264, 136], [206, 138]], '', 0, 0, S)
          + bos(kucult([[96, 108], [150, 103], [204, 103], [212, 138], [160, 168], [102, 150]], 1 - 0.07 * k), 'AD', 152, 138, S) + `<path d="M92 118L108 142M208 110L206 134" style="stroke:${C('gece')};stroke-width:11"/>` + S.t(68, 156, 'VCI', ak({ a: 'middle' })) + S.t(238, 128, 'VCS', ak({ a: 'middle' }));
      } else if (g === 3) {
        const r = 40 - 12 * k;
        s = bos([[118, 66], [80, 84], [62, 120], [76, 158], [108, 182], [112, 124]], 'VD', 82, 124, S) + `<circle cx="162" cy="124" r="${n1(Math.sqrt(r * r + 2300))}" style="fill:${C('gris')}"/><circle cx="162" cy="124" r="${n1(r)}" style="fill:${C('gece')}"/><circle cx="${n1(162 + r * 0.72)}" cy="${n1(124 + r * 0.55)}" r="8" style="fill:${C('gris')}"/><circle cx="${n1(162 - r * 0.2)}" cy="${n1(124 - r * 0.85)}" r="8" style="fill:${C('gris')}"/>` + S.t(162, 130, 'VI', ak({ a: 'middle' }));
      } else {
        s = `<circle cx="150" cy="74" r="${n1(38 + 3 * k)}" style="fill:${C('gece')};stroke:${C('gris')};stroke-width:6"/>` + S.t(150, 79, 'Ao', ak({ a: 'middle' })) + bos([[66, 152], [108, 138], [150, 134], [196, 138], [236, 152], [214, 186], [150, 202], [88, 186]], '', 0, 0, S) + yol(yum([[120, 196], [112, 174], [128, 158], [146, 168], [148, 196]], true), C('gris'), C('ak'), 1.5) + S.t(192, 168, 'líquido', ak({ a: 'middle' })) + S.t(192, 184, 'pleural', ak({ a: 'middle' }));
      }
      let toz = ''; for (let i = 0; i < 90; i++) { const r = 24 + ((i * 47) % 190), q = (((i * 83) % 100) / 100 - 0.5) * 1.4; toz += `<circle cx="${n1(150 + Math.sin(q) * r)}" cy="${n1(6 + Math.cos(q) * r)}" r="1.5" style="fill:${C('gris')};opacity:.4"/>`; }
      return `<defs><clipPath id="kl35b-sek"><path d="${sek}"/></clipPath></defs>${yol(sek, C('doku'), V('line'), 1.5)}<g clip-path="url(#kl35b-sek)">${toz}${s}</g>` + S.daire(150, 8, 5, { dolgu: 'accent', renk: 'accent' }) + S.t(150, 254, `${g + 1} · ${nokta[g].ad}`, { a: 'middle', c: 'b' });
    };
    const ekoKur = () => { s2(); kap.innerHTML = ''; const c = document.createElement('div'); kap.appendChild(c); s2 = SEKIL.sahne(c, { baslik: 'Imagen eco del corte seleccionado', vb: [300, 262], hareket: true, ciz: eko }); };
    const isle = () => {
      const b = el.querySelector('.sk-cz-l button[aria-pressed="true"]'); if (!b) { s2(); kap.replaceChildren(); g = -1; return; }
      const i = +b.dataset.p, n = nokta[i], svg = el.querySelector('.sk-cz-svg');
      const x = n.x + (n.dx || 0), r1 = ((n.yon - n.aci) * Math.PI) / 180, r2 = ((n.yon + n.aci) * Math.PI) / 180;
      const p = document.createElementNS(svg.namespaceURI, 'path');
      p.setAttribute('d', `M${x} ${n.y}L${n1(x + Math.cos(r1) * n.r)} ${n1(n.y + Math.sin(r1) * n.r)}A${n.r} ${n.r} 0 0 1 ${n1(x + Math.cos(r2) * n.r)} ${n1(n.y + Math.sin(r2) * n.r)}Z`);
      p.setAttribute('style', 'fill:var(--accent);fill-opacity:.28;stroke:var(--accent);stroke-width:3');
      svg.insertBefore(p, svg.querySelector('.sk-cz-p'));
      if (i !== g) { g = i; ekoKur(); }
    };
    el.addEventListener('click', (e) => { if (e.target.closest('[data-p], .sk-cz-sina')) isle(); });
    el.addEventListener('keydown', (e) => { if (e.target.closest('g[data-p]') && (e.key === 'Enter' || e.key === ' ')) isle(); });
    return () => { s1(); s2(); };
  };

  /* ---------- 2) dört kasılma biçimi ---------- */
  VIZ.kl35b_takotsubo = (el) => {
    const D = [[98, 92], [80, 136], [75, 186], [84, 236], [108, 278], [145, 298], [182, 278], [206, 236], [215, 186], [210, 136], [194, 92]];
    const DIS = [[76, 90], [57, 134], [52, 188], [62, 246], [94, 298], [145, 321], [196, 298], [228, 246], [238, 188], [233, 134], [216, 90]];
    const A = { n: [0.1, 0.3, 0.36, 0.38, 0.4, 0.1, 0.4, 0.38, 0.36, 0.3, 0.1], b: [0.1, 0.3, 0.36, 0.38, 0.4, 0.08, 0.2, 0, 0, 0.1, 0.1], g: [0.03, 0.06, 0.07, 0.07, 0.07, 0.02, 0.07, 0.07, 0.07, 0.06, 0.03], t: [0.14, 0.5, 0.42, 0.02, -0.26, -0.05, -0.26, 0.02, 0.42, 0.5, 0.14] };
    const kay = (P, a, k, c) => P.map((p, i) => [145 + (p[0] - 145) * (1 - a[i] * k * c), i === 5 ? p[1] - a[i] * k * c * 200 : p[1]]);
    return SEKIL.sahne(el, { baslik: 'Cuatro patrones de contracción del ventrículo izquierdo', vb: [640, 356], vbDar: [360, 560], hareket: true,
      secenek: { id: 'd', ad: 'Contracción', liste: [{ d: 'n', ad: 'Normal' }, { d: 'b', ad: 'Alteración regional' }, { d: 'g', ad: 'Hipocinesia global' }, { d: 't', ad: 'Takotsubo' }] },
      ciz: (S, t, p) => {
        const f = faz(t), k = kas(f), a = A[p.d], ic = kay(D, a, k, 1), dis = DIS.map((q, i) => { const c = a[i] < 0 ? 1 : 0.22; return [145 + (q[0] - 145) * (1 - a[i] * k * c), q[1] + (i === 5 && a[5] < 0 ? 10 * k : 0)]; });
        const Y = yer(S.dar ? 34 : 20, 0), o = kis(k * 5, 0, 1), m = 1 - o, bx = ic[0][0], ex = ic[10][0], orta = ara(bx, ex, 0.4);
        let s = yol(yum([[orta, 88], [orta - 6, 56], [orta + 24, 26], [ex - 4, 26], [ex + 14, 56], [ex, 88]]), C('sol'), C('kenar'), 4);
        s += yol(`M${n1(bx - 2)} 90C${n1(bx - 12)} 66 ${n1(bx - 16)} 46 ${n1(bx - 26)} 18L${n1(orta - 36)} 12C${n1(orta - 20)} 44 ${n1(orta - 8)} 66 ${n1(orta)} 90Z`, C('sol'), C('kenar'), 4);
        s += yol(yum(dis) + 'Z', C('myo'), C('kenar'), 1.8) + yol(yum(ic) + 'Z', C('sol'), C('kenar'), 1.4);
        s += yol(`M${n1(bx)} 92Q${n1(ara(bx, orta, 0.25))} ${n1(ara(88, 74, o))} ${n1(ara(ara(bx, orta, 0.5), bx + 4, o))} ${n1(ara(86, 62, o))}M${n1(orta)} 92Q${n1(ara(bx, orta, 0.75))} ${n1(ara(88, 74, o))} ${n1(ara(ara(bx, orta, 0.5), orta - 6, o))} ${n1(ara(86, 62, o))}`, 'none', V('ink'), 2.6);
        const mo = ara(orta, ex, 0.5);
        s += yol(`M${n1(orta)} 92Q${n1(orta + 6)} ${n1(104 + 10 * m)} ${n1(mo - 18 * m)} ${n1(108 + 22 * m)}M${n1(ex)} 92Q${n1(ex - 6)} ${n1(104 + 8 * m)} ${n1(mo + 18 * m)} ${n1(108 + 18 * m)}`, 'none', V('ink'), 2.6);
        if (p.d === 'b') s += yol(yum([[ara(ic[6][0], dis[6][0], 0.5), ara(ic[6][1], dis[6][1], 0.5)], [ara(ic[7][0], dis[7][0], 0.5), 241], [ara(ic[8][0], dis[8][0], 0.5), 187], [ara(ic[9][0], dis[9][0], 0.5), 140]]), 'none', V('crit'), 13, 'opacity:.9');
        s += yol(yum(D), 'none', V('ink'), 1.8, 'stroke-dasharray:6 5;opacity:.75');
        const ok1 = (x, y, dx) => (Math.abs(dx) < 5 ? '' : S.ok([[x, y], [x + dx, y]], { renk: 'accent', w: 2.6 }));
        s += ok1(80, 150, 92 * a[1] * k) + ok1(86, 258, 84 * a[4] * k);
        let r = Y.g(s) + Y.t(S, 145, 346, 'ápex', { a: 'middle', c: 'k m' }) + Y.t(S, 40, 140, 'basal', { a: 'end', c: 'k m h' }) + S.t(S.dar ? 268 : 262, 84, ['Límite', 'diastólico'], { c: 'k m', lh: 15 }) + S.cizgi([ [S.dar ? 264 : 258, 92], [S.dar ? 240 : 227, 112]], { renk: 'muted', w: 1.2 });
        /* sağ: duvarın eksene uzaklığı, zaman izi */
        const tk = p.d === 't', gx = S.dar ? 24 : 340, gw = S.dar ? 312 : 280, gy = S.dar ? 384 : tk ? 34 : 70, sat = S.dar ? 68 : 78;
        const iz = (y, b, ad, renkA) => { const q = [], bz = []; for (let i = 0; i <= 80; i++) { const u = i / 80, z = b * kas(u); q.push([gx + u * gw, y + z * 88]); bz.push([gx + u * gw, y]); } return S.cizgi(bz, { renk: 'muted', w: 1.2, kesik: true }) + S.cizgi(q, { renk: renkA, w: 3 }) + S.daire(gx + f * gw, y + b * k * 88, 5, { dolgu: renkA, renk: 'paper' }) + S.t(gx, b < 0 ? y + 20 : y - 10, ad, { c: 'b k', renk: renkA }); };
        r += iz(gy + 10, a[1], 'pared basal, movimiento hacia dentro ↓', 'clin') + iz(gy + 10 + sat + (tk ? 12 : 6), p.d === 'b' ? a[7] : a[4], p.d === 'b' ? 'segmento afectado' : 'pared apical', p.d === 'b' ? 'crit' : 'basic');
        if (tk) {
          const px = S.dar ? 0 : 480, py = 208, Z = yer(px, S.dar ? 0 : py, 1);
          const kup = yol(yum([[-19, 8], [-16, 26], [-40, 52], [-54, 84], [-40, 118], [0, 132], [40, 118], [54, 84], [40, 52], [16, 26], [19, 8]]), C('kup'), C('kenar'), 2) + `<ellipse cx="0" cy="8" rx="21" ry="6" style="fill:${C('sivi')};stroke:${C('kenar')};stroke-width:2"/>` + yol('M-17 22Q0 30 17 22M-17 27Q0 35 17 27', 'none', V('ink'), 2) + yol('M17 24C44 14 60 22 84 4', 'none', V('ink'), 2) + yol('M-36 74Q0 90 36 74M-44 92Q0 108 44 92', 'none', C('kenar'), 1.2, 'opacity:.5');
          if (!S.dar) r += Z.g(kup) + S.t(548, 290, ['pulpo', 'vasija'], { c: 'k m' });
          else r += yer(304, 200, 0.62).g(kup) + S.t(304, 300, ['pulpo', 'vasija'], { a: 'middle', c: 'k m', lh: 15 });
        }
        return r;
      },
      metin: (p) => ({ n: `<b>Normal.</b> Todas las paredes se mueven hacia dentro en la sístole. ${K(1255)}`, b: `<b>Alteración regional.</b> En una alteración segmentaria o de inicio agudo se piensa en aturdimiento o isquemia; una caída brusca de la precarga también puede producir la misma imagen. ${K(1255)}`, g: `<b>Hipocinesia global.</b> Se valora a simple vista si hay una pérdida importante de la contracción en ambos ventrículos. ${K(1255)}`, t: `<b>Descripción clásica del takotsubo.</b> Balonamiento apical e hipercinesia basal; no hay enfermedad coronaria obstructiva. ${K(1255)}` }[p.d])
    });
  };

  /* ---------- 3) EDA / ESA ---------- */
  VIZ.kl35b_alan = (el) => {
    const D = { n: [1, 0.45], h: [0.55, 0], d: [1, 0.22], i: [1, 0] };
    return SEKIL.sahne(el, { baslik: 'Área telediastólica y telesistólica en el eje corto', vb: [640, 330], vbDar: [360, 520], hareket: true,
      secenek: { id: 'd', ad: 'Situación', liste: [{ d: 'n', ad: 'Normal' }, { d: 'h', ad: 'Hipovolemia' }, { d: 'd', ad: 'Shock distributivo' }, { d: 'i', ad: 'Inotrópico / vasodilatador' }] },
      ciz: (S, t, p) => {
        const [e, s] = D[p.d], f = faz(t), A = ara(e, s, kas(f)), dar = S.dar;
        const y = dar ? [96, 262, 262] : [128, 128, 128], x = dar ? [192, 98, 274] : [330, 122, 536], kk = dar ? 0.85 : 1;
        let r = kisaEksen(x[0], y[0], A, { k: 1.12 }) + kisaEksen(x[1], y[1], e, { k: kk }) + kisaEksen(x[2], y[2], s, { k: kk });
        const yy = dar ? 346 : 222;
        r += S.t(x[0], dar ? 14 : 24, 'en directo', { a: 'middle', c: 'b k' }) + S.t(x[1], yy, 'final de diástole', { a: 'middle', c: 'b k' }) + S.t(x[2], yy, 'final de sístole', { a: 'middle', c: 'b k' }) + S.t(x[0], y[0] + 5, 'VI', { a: 'middle', c: 'k', renk: A < 0.2 ? 'none' : 'ink' }) + S.t(x[0] - 1.12 * (Math.sqrt(2116 * A + 2240) + 16), y[0] + 5, 'VD', { a: 'middle', c: 'k' });
        const bx = dar ? 52 : 110, bw = dar ? 280 : 460, by = dar ? 392 : 258;
        [['ATD', e, 1, 'basic'], ['ATS', s, 0.45, 'clin']].forEach(([ad, v, nr, c], i) => {
          const Y = by + i * 36;
          r += S.t(bx - 10, Y + 15, ad, { a: 'end', c: 'b k' }) + `<rect x="${bx}" y="${Y}" width="${bw}" height="20" rx="10" style="fill:${V('chip')}"/><rect x="${bx}" y="${Y}" width="${n1(bw * 0.94 * v)}" height="20" rx="10" style="fill:${S.renk(c)}"/>` + S.cizgi([[bx + bw * 0.94 * nr, Y - 5], [bx + bw * 0.94 * nr, Y + 25]], { renk: 'ink', w: 2.4 });
        });
        return r + S.t(bx + bw * 0.94 * 0.45 + 8, by + 80, 'línea: área normal', { c: 'k m' });
      },
      metin: (p) => ({ n: `<b>Normal.</b> La cavidad se llena en la diástole y disminuye en la sístole. ${K(1255)}`, h: `<b>Hipovolemia.</b> El ATD y el ATS disminuyen a la vez; al final de la sístole las paredes pueden tocarse. ${K(1255)}`, d: `<b>Shock distributivo.</b> El ATD es normal y el área telesistólica está disminuida. ${K(1255)}`, i: `<b>Dosis altas de inotrópico o vasodilatador.</b> La cavidad puede desaparecer en la sístole; este hallazgo no es específico de la hipovolemia. ${K(1255)}` }[p.d])
    });
  };

  /* ---------- 4) SAM ---------- */
  VIZ.kl35b_sam = (el) => {
    const LVd = [[122, 130], [82, 178], [54, 236], [46, 290], [76, 320], [128, 308], [186, 272], [236, 232], [270, 212], [303, 182], [275, 146], [244, 120], [180, 126]];
    const LVs = [[122, 130], [98, 180], [84, 230], [82, 270], [100, 288], [136, 278], [182, 250], [228, 222], [266, 206], [303, 182], [275, 146], [244, 120], [180, 126]];
    const LVb = [[122, 130], [106, 180], [100, 224], [102, 254], [116, 268], [142, 262], [182, 240], [226, 216], [264, 203], [303, 182], [275, 146], [244, 120], [180, 126]];
    const DIS = [[106, 122], [56, 166], [22, 234], [12, 302], [52, 348], [138, 342], [214, 306], [282, 262], [326, 204], [309, 180], [244, 124], [170, 122]];
    const yuk = (p, d) => kis(p.y + (d.h ? 1 : 0) + (d.k ? 1 : 0) + (d.i ? 1 : 0), 0, 4);
    const cek = (y) => kis((y - 0.5) / 2.6, 0, 1);
    const cekF = (f) => tepe(f, 0.06, 0.38);
    return cok(el, [{ id: 'h', ad: 'Hipovolemia', deger: false }, { id: 'k', ad: 'Hipercinesia', deger: false }, { id: 'i', ad: 'Inotrópico', deger: false }, { id: 'r', ad: 'Doppler color', deger: false }], (d) => ({
      baslik: 'Movimiento sistólico anterior y estrechamiento del TSVI', vb: [640, 440], vbDar: [360, 560], hareket: true,
      param: [{ id: 'y', ad: 'Tendencia al estrechamiento (esquemática)', min: 0, max: 4, adim: 1, deger: 2, birim: '/ 4' }],
      ciz: (S, t, p) => {
        const f = faz(t), k = kas(f), sam = cek(yuk(p, d)), s = sam * cekF(f), sis = kis(Math.min(f, 0.42 - f) / 0.04, 0, 1);
        const bas = d.h ? arap(LVd, LVs, 0.55) : LVd, son = d.k || d.i || d.h ? LVb : LVs, lv = arap(bas, son, k);
        const ol = S.dar ? 0.8 : 1, Y = yer(S.dar ? 2 : 8, 4, ol);
        let g = yol(yum([[226, 318], [290, 282], [342, 216], [378, 170], [424, 152], [428, 196], [392, 262], [320, 322], [258, 340]], true), C('sag'), C('myo'), 8);
        g += yol(yum(DIS, true), C('myo'), C('kenar'), 1.8);
        g += yol(yum([[118, 132], [84, 96], [86, 48], [136, 18], [206, 16], [246, 44], [252, 88], [242, 120]]), C('sol'), C('kenar'), 6) + yol('M244 120C252 92 276 92 290 76C308 58 326 38 342 22L406 84C392 100 376 114 360 130C352 150 332 152 305 181Z', C('sol'), 'none') + yol('M244 120C252 92 276 92 290 76C308 58 326 38 342 22M406 84C392 100 376 114 360 130C352 150 332 152 305 181', 'none', C('kenar'), 6);
        g += yol(yum(lv, true), C('sol'), 'none') + yol(yum(lv.slice(0, 10)), 'none', C('kenar'), 1.6);
        /* papiller kas + kordalar + yaprakçıklar */
        const pk = [ara(82, 106, k), ara(246, 232, k)], wx = lv[2];
        g += yol(yum([[wx[0] - 4, wx[1] - 12], [pk[0], pk[1] - 8], [pk[0] + 8, pk[1] - 2], [pk[0], pk[1] + 10], [wx[0] - 4, wx[1] + 24]], true), C('myo'), C('kenar'), 1.4);
        const kap = [160, 166], aU = arap([[206, 206]], [kap], sis)[0], aT = [ara(aU[0], 229, s), ara(aU[1], 203, s)], aB0 = [ara(236, 200, sis), ara(166, 152, sis)], aB = [ara(aB0[0], 206, s), ara(aB0[1], 148, s)];
        const pU = [ara(106, ara(160, 150, s), sis), ara(182, 166 - 2 * s, sis)], pB = [ara(108, 136, sis), ara(156, 152, sis)];
        g += yol(`M${n1(aT[0])} ${n1(aT[1])}L${n1(pk[0] + 4)} ${n1(pk[1] - 4)}M${n1(aB[0])} ${n1(aB[1])}L${n1(pk[0] + 4)} ${n1(pk[1] - 4)}M${n1(pU[0])} ${n1(pU[1])}L${n1(pk[0])} ${n1(pk[1] - 6)}`, 'none', V('muted'), 1.2);
        const aml = yol(yum([[242, 121], aB, aT]), 'none', V(s > 0.25 ? 'crit' : 'ink'), 6) + yol(yum([[121, 131], pB, pU]), 'none', V('ink'), 5);
        /* aort kapağı */
        const acik = kis(Math.min(f - 0.04, 0.38 - f) / 0.04, 0, 1) * (1 - (f > 0.16 ? 0.62 * sam * kis((f - 0.16) / 0.12, 0, 1) : 0));
        const kapak = yol(`M247 118Q${n1(ara(276, 268, acik))} ${n1(ara(122, 106, acik))} ${n1(ara(277, 288, acik))} ${n1(ara(148, 92, acik))}M304 179Q${n1(ara(300, 318, acik))} ${n1(ara(150, 160, acik))} ${n1(ara(277, 336, acik))} ${n1(ara(148, 142, acik))}`, 'none', V('ink'), 3.4);
        /* akım */
        let ak1 = '';
        if (f > 0.04 && f < 0.38) {
          const yl = [[[96, 262], [160, 226], [232, 192 + 14 * s], [276, 150], [356, 66]], [[112, 280], [184, 244], [242, 206 + 8 * s], [286, 162], [370, 82]], [[90, 232], [150, 204], [216, 176 + 32 * s], [266, 138], [342, 52]]];
          if (d.r) {
            yl.forEach((q) => { ak1 += yol(yum(q), 'none', V('c-basic'), 13, 'opacity:.42'); });
            const rk = ['c-basic', 'warn', 'crit', 'ok', 'paper'];
            if (s > 0.15) for (let i = 0; i < 90; i++) { const u = ((i * 37) % 100) / 100, v = (((i * 61) % 100) / 100 - 0.5), q = S.boyunca([[238, 204], [276, 154], [340, 86]], u), w = 18 + 34 * u, j = Math.sin(t * 19 + i * 2.1) * 3; ak1 += `<circle cx="${n1(q[0] + v * w * 0.75 + j)}" cy="${n1(q[1] + v * w * 0.75 - j)}" r="${n1(3 + (i % 3))}" style="fill:${V(rk[i % 5])};opacity:${n1(0.9 * s)}"/>`; }
            if (s > 0.15) { const g2 = 12 + 34 * s; ak1 += yol(`M166 158C150 130 ${n1(140 - g2)} 100 ${n1(112 - g2 * 0.1)} ${n1(112 - 56 * s)}C${n1(130)} ${n1(84 - 44 * s)} ${n1(140 + g2 * 0.5)} ${n1(90 - 20 * s)} 178 154Z`, V('crit'), 'none', 1, `opacity:${n1(0.6 * s + 0.1)}`); for (let i = 0; i < 26; i++) { const u = ((i * 29) % 100) / 100, v = ((i * 53) % 100) / 100 - 0.5; ak1 += `<circle cx="${n1(ara(171, 122, u) + v * 34 * u + Math.sin(t * 17 + i) * 2)}" cy="${n1(ara(154, 118 - 58 * s, u) + v * 10)}" r="3.4" style="fill:${V(rk[i % 4])};opacity:${n1(s)}"/>`; } }
          } else yl.forEach((q, i) => { ak1 += S.akis(q, t + i * 0.13, { renk: s > 0.3 ? 'crit' : 'accent', n: 4, hiz: 0.9, r: 4 }); });
        } else if (f > 0.5) { const q = [[[160, 60], [156, 130], [150, 190], [112, 262]], [[186, 66], [176, 130], [172, 196], [140, 262]]]; q.forEach((z) => { ak1 += d.r ? yol(yum(z), 'none', V('crit'), 12, 'opacity:.28') : S.akis(z, t, { renk: 'accent', n: 4, hiz: 0.6, r: 4 }); }); }
        let r = Y.g(g + ak1 + aml + kapak);
        r += Y.t(S, 166, 54, 'AI', { a: 'middle', c: 'b k h' }) + Y.t(S, 130, 268, 'VI', { a: 'middle', c: 'b k h' }) + Y.t(S, 352, 62, 'Ao', { a: 'middle', c: 'b k h' }) + Y.t(S, 338, 270, 'VD', { a: 'middle', c: 'b k h' }) + Y.t(S, 224, 283, 'septum', { a: 'middle', c: 'b k', r: -33 });
        r += S.t((S.dar ? 2 : 8) + 300 * ol, 4 + 204 * ol + 4, 'TSVI', { a: 'start', c: 'b k h a' });
        /* LVOT açıklığı izi */
        const gx = S.dar ? 20 : 462, gw = S.dar ? 320 : 164, gy = S.dar ? 312 : 74, gh = S.dar ? 76 : 110, X = (u) => gx + u * gw, G = (sm, u) => 1 - 0.86 * sm * cekF(u);
        const iz = (sm) => { const q = []; for (let i = 0; i <= 60; i++) q.push([X(i / 60), gy + gh * (1 - 0.92 * G(sm, i / 60))]); return q; };
        r += S.t(gx, gy - 12, 'Apertura del TSVI', { c: 'b k' }) + S.cizgi([[gx, gy], [gx, gy + gh], [gx + gw, gy + gh]], { w: 1.4 }) + S.cizgi(iz(0), { renk: 'muted', w: 1.6, kesik: true }) + S.cizgi(iz(sam), { renk: sam > 0.1 ? 'crit' : 'ok', w: 3 }) + S.daire(X(f), gy + gh * (1 - 0.92 * G(sam, f)), 5, { dolgu: 'accent', renk: 'paper' }) + S.t(gx + gw, gy + gh + 17, 'un latido', { a: 'end', c: 'k m' });
        return r + ekg(S, S.dar ? 10 : 452, S.dar ? 452 : 250, S.dar ? 340 : 180, S.dar ? 66 : 74, f) + (S.dar ? '' : S.t(462, 376, sam < 0.1 ? 'tracto de salida abierto' : 'estrechamiento dinámico', { c: 'b', renk: sam < 0.1 ? 'ok' : 'crit' }));
      },
      metin: (p) => { const s = cek(yuk(p, d)); return (s < 0.1 ? `<b>Poca carga.</b> Las valvas se encuentran en la línea de coaptación y el tracto de salida está abierto. ${K(1257)}` : `<b>SAM.</b> La valva anterior es arrastrada hacia el TSVI en la sístole; el tracto de salida efectivo se estrecha y el flujo se obstruye de forma dinámica. ${K(1257)}`) + (d.r ? (s < 0.1 ? '' : ` Turbulencia en el TSVI; el SAM puede acompañarse de insuficiencia mitral de grado variable. ${K('1256–1257')}`) : '') + (d.h || d.k || d.i ? ` La hipovolemia, la hipercinesia y los inotrópicos son desencadenantes. ${K(1255)}` : '') + ' ' + KIS; }
    }));
  };

  /* ---------- 5) hançer ve M-mod ---------- */
  VIZ.kl35b_hancer = (el) => {
    const zarf = (f, o) => { const u = (f - 0.05) / 0.31; if (u <= 0 || u >= 1) return 0; return o ? 0.16 * Math.sin(Math.PI * Math.min(1, u * 1.1)) + (u < 0.72 ? 0.8 * Math.pow(u / 0.72, 2.5) : 0.8 * Math.pow(1 - (u - 0.72) / 0.28, 0.85)) : 0.44 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.85)), 0.8); };
    const aci = (f, o) => { const u = (f - 0.05) / 0.31; if (u <= 0 || u >= 1) return 0; const a = Math.min(1, u / 0.06, (1 - u) / 0.06); if (!o) return a; return Math.min(a, u < 0.3 ? 1 : Math.max(0.2, 1 - (u - 0.3) / 0.45)); };
    return SEKIL.sahne(el, { baslik: 'Trazado Doppler del TSVI y modo M de la válvula aórtica', vb: [640, 430], vbDar: [360, 470], hareket: true, sure: 6,
      secenek: { id: 'd', ad: 'Trazado', liste: [{ d: 'n', ad: 'Normal' }, { d: 'o', ad: 'Obstrucción del TSVI' }] },
      ciz: (S, t, p) => {
        const o = p.d === 'o', L = S.dar ? 86 : 112, R = S.w - 10, W = R - L, X = (u) => L + ((u + 0.15) / 2) * W, N = 320, y0 = 72, H = 148, m0 = 254, mh = 126;
        const uf = RM ? 0.3 : (t / 6) * 2 - 0.15, F = (u) => ((u % 1) + 1) % 1;
        let r = panel(L, 10, W, 218) + panel(L, m0 - 10, W, mh + 20);
        const e = [], z = [[X(-0.15), y0]];
        for (let i = 0; i <= N; i++) { const u = -0.15 + (2 * i) / N; e.push([X(u), 50 - ekgY(u) * 32]); z.push([X(u), y0 + zarf(F(u), o) * H]); }
        z.push([R, y0]);
        r += S.cizgi(e, { renk: 'ok', w: 1.8 }) + yol(S.d(z) + 'Z', C('gris'), C('ak'), 1.6) + S.cizgi([[L, y0], [R, y0]], { renk: 'var(--kl-ak)', w: 1.4 });
        const ny = y0 + 0.62 * H; r += S.cizgi([[L, ny], [R, ny]], { renk: 'warn', w: 2, kesik: true }) + S.t(L - 8, ny - 2, ['Límite', 'del DP'], { a: 'end', c: 'k', renk: 'warn', lh: 15 }) + S.t(L - 8, 46, 'ECG', { a: 'end', c: 'k m' }) + S.t(L - 8, 92, ['DC', 'vel. ↓'], { a: 'end', c: 'k m', lh: 16 });
        if (o) r += S.t(X(0.42), y0 + H - 16, 'daga', ak({ c: 'b k' })) + S.cizgi([[X(0.41), y0 + H - 21], [X(0.31), y0 + H - 24]], { renk: 'var(--kl-ak)', w: 1.3 });
        /* M-mod: LA üstte, RVOT altta */
        const ya = [], yb = [], k1 = [], k2 = [], on = [], ar = [];
        for (let i = 0; i <= N; i++) { const u = -0.15 + (2 * i) / N, f = F(u), h = 8 * kas(f), a = aci(f, o), tt = o && a < 0.95 && a > 0.15 ? Math.sin(u * 190) * 1.2 : 0, c = m0 + 64 + h, q = X(u); ar.push([q, m0 + 30 + h]); on.push([q, m0 + 98 + h]); k1.push([q, c - 27 * a + tt]); k2.push([q, c + 27 * a + tt]); ya.push([q, m0 + 36 + h]); yb.push([q, m0 + 104 + h]); }
        r += yol(S.d(k1) + S.d(k2.slice().reverse()).replace('M', 'L') + 'Z', V('accent'), 'none', 1, 'opacity:.28');
        r += S.cizgi(ar, { renk: 'var(--kl-gri)', w: 7 }) + S.cizgi(on, { renk: 'var(--kl-gri)', w: 7 }) + S.cizgi(k1, { renk: 'var(--kl-ak)', w: 2.6 }) + S.cizgi(k2, { renk: 'var(--kl-ak)', w: 2.6 });
        [['AI', 6], ['raíz posterior', 34], ['Cúspide N/I', 54], ['Cúspide D', 82], ['raíz anterior', 103], ['TSVD', 127]].forEach(([ad, y]) => { r += S.t(L - 8, m0 + y + 4, ad, { a: 'end', c: 'k m' }); });
        if (o) r += S.ok([[X(0.5), m0 + 12], [X(0.24), m0 + 65]], { renk: 'warn', w: 2 }) + S.t(X(0.5) + 4, m0 + 12, 'cierre precoz', ak({ c: 'b k' }));
        const Xc = kis(X(uf), L, R);
        r += S.cizgi([[Xc, 12], [Xc, 226]], { renk: 'accent', w: 2 }) + S.cizgi([[Xc, m0 - 8], [Xc, m0 + mh + 8]], { renk: 'accent', w: 2 });
        return r + S.ok([[L, 412], [R, 412]], { renk: 'muted', w: 1.4 }) + S.t((L + R) / 2, 428, 'tiempo', { a: 'middle', c: 'k m' });
      },
      metin: (p) => (p.d === 'o' ? `<b>Obstrucción del TSVI.</b> El pico de velocidad está entre la mitad y el final de la sístole; como se supera el límite del DP, se necesita DC. La válvula se cierra precozmente. ${K('1255–1256')}` : `<b>Normal.</b> La velocidad aumenta al comienzo de la sístole. Las valvas aórticas permanecen abiertas durante toda la sístole; el trazado en modo M es rectangular. ${K(1256)}`) + ' <small>Cúspide N/I: no coronaria o coronaria izquierda; cúspide D: coronaria derecha; TSVD: tracto de salida del ventrículo derecho.</small>'
    });
  };

  /* ---------- 6) tamponad ---------- */
  VIZ.kl35b_tamponad = (el) => {
    const PERI = [[158, 12], [98, 18], [42, 62], [26, 130], [40, 208], [94, 272], [172, 306], [244, 296], [290, 236], [300, 146], [284, 62], [228, 14]];
    const RA = [[147, 126], [146, 72], [122, 46], [88, 50], [62, 80], [62, 112], [80, 128]], RAc = [[147, 126], [146, 72], [128, 56], [114, 68], [112, 88], [104, 108], [84, 128]];
    const RV = [[76, 142], [66, 170], [80, 212], [118, 246], [160, 266], [160, 226], [154, 180], [150, 142]], RVc = [[78, 142], [96, 168], [112, 202], [134, 236], [160, 266], [160, 226], [154, 180], [150, 142]];
    const RVs = [[84, 142], [84, 172], [100, 208], [130, 240], [160, 262], [160, 226], [156, 180], [150, 142]];
    const LA = [[164, 126], [160, 74], [184, 44], [224, 46], [248, 80], [244, 124]], LV = [[170, 142], [174, 186], [186, 236], [208, 268], [234, 244], [248, 198], [246, 142]], LVs = [[174, 142], [186, 186], [196, 226], [209, 246], [224, 226], [232, 190], [238, 142]];
    const LVd = [[160, 138], [162, 190], [172, 250], [208, 290], [252, 256], [270, 198], [262, 138]];
    const PER = { y: 0.25, e: 0.55, i: 0.68 };
    const pRA = (f) => 0.74 - 0.28 * (f < 0.05 ? f / 0.05 : f < 0.3 ? 1 : f < 0.38 ? 1 - (f - 0.3) / 0.08 : 0), pRV = (f) => 0.73 + 0.25 * kas(f) - 0.13 * tepe(f, 0.38, 0.86);
    let elle = false;
    const oynar = () => { const b = el.querySelector('.sk-oyn'); return !!b && b.getAttribute('aria-pressed') === 'true'; };
    const son = SEKIL.sahne(el, { baslik: 'Colapso de la aurícula derecha y del ventrículo derecho en el taponamiento', vb: [640, 420], vbDar: [360, 610], hareket: true,
      secenek: { id: 'd', ad: 'Derrame', liste: [{ d: 'e', ad: 'Taponamiento precoz' }, { d: 'i', ad: 'Taponamiento avanzado' }, { d: 'y', ad: 'Derrame sin taponamiento' }] },
      param: [{ id: 'faz', ad: 'Ciclo cardiaco (se detiene al desplazar)', min: 0, max: 99, adim: 1, deger: 20, birim: '%' }],
      ciz: (S, t, p) => {
        const f = RM || elle ? p.faz / 100 : faz(t, 2.6), k = kas(f), per = PER[p.d], cA = kis((per - pRA(f)) / 0.09, 0, 1), cV = kis((per - pRV(f)) / 0.08, 0, 1);
        const ra = arap(RA, RAc, cA), rv = arap(arap(RV, RVs, k), RVc, cV), lv = arap(LV, LVs, k);
        const Y = yer(S.dar ? 14 : 16, 4);
        let s = yol(yum(PERI, true), C('sivi'), V('muted'), 5) + yol(yum(PERI, true), 'none', V('paper'), 1.6, 'stroke-dasharray:2 5');
        s += yol(yum(LVd, true), C('myo'), C('kenar'), 1.6) + yol(yum(rv, true), C('sag'), C('myo'), 8) + yol(yum(LA, true), C('sol'), C('myo'), 5) + yol(yum(ra, true), C('sag'), C('myo'), 4.5) + yol(yum(lv, true), C('sol'), C('kenar'), 1.4);
        const sep = `M153 60C157 90 156 112 157 134M157 138C160 180 164 220 166 262`; s += yol(sep, 'none', C('myo'), 9);
        const o = 1 - kis(k * 5, 0, 1), m = 16 * o;
        s += yol(`M88 135Q100 ${n1(140 + m)} ${n1(114 - m * 0.6)} ${n1(142 + m)}M146 135Q132 ${n1(140 + m)} ${n1(117 + m * 0.6)} ${n1(142 + m)}M168 135Q186 ${n1(140 + m)} ${n1(204 - m * 0.7)} ${n1(144 + m)}M246 135Q226 ${n1(140 + m)} ${n1(207 + m * 0.7)} ${n1(144 + m)}`, 'none', V('ink'), 2.8);
        if (cA > 0.05) s += yol(yum(ra.slice(2, 6)), 'none', V('crit'), 7) + S.ok([[46, 78], [46 + 52 * cA, 82]], { renk: 'warn', w: 3 });
        if (cV > 0.05) s += yol(yum(rv.slice(0, 4)), 'none', V('crit'), 8) + S.ok([[50, 206], [50 + 46 * cV, 194]], { renk: 'warn', w: 3 });
        let r = Y.g(s) + Y.t(S, 130, 106, 'AD', { a: 'middle', c: 'b k' }) + Y.t(S, 204, 92, 'AI', { a: 'middle', c: 'b k' }) + Y.t(S, 136, 200, 'VD', { a: 'middle', c: 'b k' }) + Y.t(S, 209, 200, 'VI', { a: 'middle', c: 'b k' }) + Y.t(S, 158, 36, 'líquido', ak({ a: 'middle', c: 'b k' }));
        r += S.t(S.dar ? 336 : 330, 24, 'pericardio', { a: 'end', c: 'k m' });
        /* basınç sütunları: cam tüpte sıvı */
        const tup = (x, y, h, v, c) => `<rect x="${x}" y="${y}" width="26" height="${h}" rx="13" style="fill:${V('chip')};stroke:${V('muted')};stroke-width:1.6"/><path d="M${x + 2} ${n1(y + h - v * (h - 12))}H${x + 24}V${y + h - 13}A11 11 0 0 1 ${x + 2} ${y + h - 13}Z" style="fill:${c}"/>`;
        const gx = S.dar ? 40 : 392, gy = S.dar ? 356 : 50, h = S.dar ? 110 : 170, ar = S.dar ? 160 : 124;
        [['AD', pRA(f), cA], ['VD', pRV(f), cV]].forEach(([ad, v, c], i) => { const x = gx + i * ar; r += tup(x, gy, h, per, C('sivi')) + tup(x + 48, gy, h, v, c > 0.05 ? V('crit') : S.renk('basic')) + S.t(x + 13, gy + h + 18, 'pericardio', { a: 'middle', c: 'k m' }) + S.t(x + 61, gy + h + 18, ad, { a: 'middle', c: 'b k' }) + S.t(x + 37, gy + h / 2 + 5, per > v ? '&gt;' : per === v ? '=' : '&lt;', { a: 'middle', c: 'b', renk: per > v ? 'crit' : 'ink' }); });
        r += S.t(gx - (S.dar ? 26 : 8), gy - 14, 'Presión: pericardio y cavidad', { c: 'b k' });
        if (!RM && !elle) { const i = el.querySelector('input[data-k="faz"]'), b = el.querySelector('[data-o="faz"]'); if (i) { i.value = Math.round(f * 100); b.textContent = Math.round(f * 100) + ' %'; } }
        return r + ekg(S, S.dar ? 10 : 372, S.dar ? 518 : 300, S.dar ? 340 : 256, S.dar ? 66 : 78, f);
      },
      metin: (p) => ({ y: `<b>Derrame sin taponamiento.</b> Hay líquido, pero las cavidades están abiertas. Un derrame grande de acumulación lenta puede dar pocos síntomas. ${K(1256)}`, e: `<b>Taponamiento precoz.</b> La aurícula derecha colapsa en la sístole ventricular. Es un hallazgo precoz pero poco específico; la especificidad aumenta cuanto más se prolonga. ${K('1256–1257')}`, i: `<b>Taponamiento avanzado.</b> En la diástole también colapsa el ventrículo derecho. Más tardío, más específico. ${K('1256–1257')}` }[p.d])
    });
    el.addEventListener('input', (e) => { if (e.target.dataset.k !== 'faz' || elle) return; elle = true; if (oynar()) el.querySelector('.sk-oyn').click(); }, true); // yakalama evresi: kit çizmeden önce
    el.addEventListener('click', (e) => { if (e.target.closest('.sk-oyn, .sk-bas') && oynar()) elle = false; });
    return son;
  };

  /* ---------- 7) solunumla kapak akımı ---------- */
  VIZ.kl35b_solunum = (el) => cok(el, [{ id: 'v', ad: 'Respiración', deger: 's', liste: [{ d: 's', ad: 'Espontánea' }, { d: 'v', ad: 'Con ventilador' }] }], (d) => {
    const nef = (x) => (x < 0.28 || x > 0.72 ? 0 : sin2((Math.PI * (x - 0.28)) / 0.44));
    return { baslik: 'Variación respiratoria de las velocidades de entrada tricuspídea y mitral', vb: [640, 440], vbDar: [360, 460], hareket: true, sure: 9,
      secenek: { id: 'd', ad: 'Situación', liste: [{ d: 't', ad: 'Taponamiento' }, { d: 'n', ad: 'Normal' }] },
      ciz: (S, t, p) => {
        const L = S.dar ? 12 : 118, R = S.w - 12, W = R - L, vent = d.v === 'v', tm = p.d === 't', u0 = RM ? 0.5 : t / 9, X = (u) => L + u * W, n = S.dar ? 9 : 13, B = 62;
        const ust = S.dar ? 22 : 0;
        let r = `<rect x="${n1(X(0.28))}" y="18" width="${n1(W * 0.44)}" height="${S.h - 42}" style="fill:${V('accent-soft')};opacity:.65"/>`;
        const q = []; for (let i = 0; i <= 120; i++) q.push([X(i / 120), 72 - nef(i / 120) * 32]);
        r += S.t(X(0.5), 34, 'inspiración', { a: 'middle', c: 'b k' }) + S.t(X(0.13), 34, 'ekspir.', { a: 'middle', c: 'k m' }) + S.t(X(0.87), 34, 'ekspir.', { a: 'middle', c: 'k m' });
        r += S.cizgi(q, { renk: 'accent', w: 2.6 }) + S.daire(X(u0), 72 - nef(u0) * 32, 5, { dolgu: 'accent', renk: 'paper' });
        const sira = (y, h, kk, ad, c, esik, yazi) => {
          let s = panel(L, y, W, h); const T = y + h - 12;
          if (vent) return s + S.t((L + R) / 2, y + h / 2, ad + ' · umbral no validado', ak({ a: 'middle' }));
          for (let i = 0; i < n; i++) {
            const a = (i + 0.12) / n, w = 1 / n, m = 1 + kk * nef(a + 0.2 * w), E = B * m, x0 = X(a), x1 = X(a + 0.36 * w), x2 = X(a + 0.42 * w), x3 = X(a + 0.68 * w), akt = u0 >= a - 0.12 * w && u0 < a + 0.88 * w;
            s += yol(`M${n1(x0)} ${T}C${n1(ara(x0, x1, 0.28))} ${n1(T - E * 1.28)} ${n1(ara(x0, x1, 0.6))} ${n1(T - E * 1.36)} ${n1(x1)} ${n1(T - E * 0.16)}L${n1(x2)} ${n1(T - E * 0.16)}C${n1(ara(x2, x3, 0.4))} ${n1(T - E * 0.78)} ${n1(ara(x2, x3, 0.75))} ${n1(T - E * 0.6)} ${n1(x3)} ${T}Z`, akt && !vent ? S.renk(c) : C('gris'), C('ak'), 1.1);
          }
          s += S.cizgi([[L, T], [R, T]], { renk: 'var(--kl-ak)', w: 1.2 });
          if (!vent) { s += S.cizgi([[L, T - B], [R, T - B]], { renk: 'var(--kl-gri)', w: 1.3, kesik: true }); if (tm) s += S.cizgi([[L, T - B * esik], [R, T - B * esik]], { renk: 'warn', w: 2, kesik: true }) + S.t(R - 6, T - B * esik - (esik > 1 ? 5 : -0) + (esik > 1 ? 0 : -24), yazi, { a: 'end', c: 'b k', renk: 'warn' }); }
          return `<g opacity="${vent ? 0.32 : 1}">${s}</g>` + (S.dar ? S.t(L, y - 7, ad, { c: 'b k' }) : S.t(L - 10, y + h / 2, [ad, 'E y A'], { a: 'end', c: 'b k' }));
        };
        r += sira(92 + ust * 0.6, 136, tm ? 0.65 : 0.12, 'Tricuspídea', 'basic', 1.6, 'aumento &gt;60%') + sira(S.dar ? 274 : 252, S.dar ? 112 : 112, tm ? -0.35 : -0.08, 'Mitral', 'clin', 0.7, 'disminución &gt;30%');
        if (!S.dar) r += S.t(L - 10, 66, 'Respiración', { a: 'end', c: 'b k' });
        if (!vent) r += S.t(L, S.h - 46, 'línea gris discontinua: velocidad del flujo en espiración', { c: 'k m' });
        return r + S.ok([[L, S.h - 30], [R, S.h - 30]], { renk: 'muted', w: 1.3 }) + S.t((L + R) / 2, S.h - 10, 'tiempo', { a: 'middle', c: 'k m' });
      },
      metin: (p) => (d.v === 'v' ? `<b>Con ventilador.</b> Estos umbrales no están validados en la ventilación con presión positiva. En un modelo animal, la variación de la velocidad mitral disminuyó en el taponamiento. ${K(1257)}` : p.d === 't' ? `<b>Taponamiento.</b> El porcentaje se calcula respecto a la velocidad del flujo durante la espiración. El hallazgo por sí solo no establece el diagnóstico. ${K(1257)}` : `<b>Normal.</b> En la inspiración espontánea la velocidad de entrada tricuspídea aumenta ligeramente y la mitral disminuye ligeramente. ${K('1256–1257')}`) };
  });

  /* ---------- 8) pulmoner emboli ---------- */
  VIZ.kl35b_pe = (el) => cok(el, [{ id: 'v', ad: 'Énfasis', deger: 'm', liste: [{ d: 'm', ad: 'McConnell' }, { d: 'o', ad: 'Cociente VD/VI' }, { d: 's', ad: 'Septo' }, { d: '6', ad: '60/60' }, { d: 't', ad: 'Trombo' }] }], (d) => {
    const LV = [[136, 172], [132, 120], [138, 70], [154, 42], [174, 56], [190, 98], [196, 140], [192, 172]], LVs = [[142, 172], [142, 122], [147, 84], [156, 62], [168, 74], [178, 106], [183, 142], [184, 172]];
    const RVn = [[118, 172], [116, 122], [122, 74], [108, 74], [90, 104], [74, 142], [72, 172]], RVns = [[116, 172], [117, 126], [122, 88], [113, 90], [101, 112], [90, 144], [86, 172]];
    const RVp = [[120, 172], [120, 120], [126, 62], [104, 44], [62, 82], [30, 136], [26, 172]], RVps = [[120, 172], [124, 120], [124, 84], [106, 70], [62, 83], [31, 137], [30, 172]];
    return { baslik: 'El ventrículo derecho en la embolia pulmonar aguda', vb: [640, 400], vbDar: [360, 640], hareket: true,
      secenek: { id: 'd', ad: 'Situación', liste: [{ d: 'p', ad: 'TEP aguda' }, { d: 'n', ad: 'Normal' }] },
      ciz: (S, t, p) => {
        const pe = p.d === 'p', f = faz(t), oran = d.v === 'o', k = oran ? 0 : kas(f), v = d.v;
        const rv = pe ? arap(RVp, RVps, k) : arap(RVn, RVns, k), lv = arap(LV, LVs, k);
        const A = yer(S.dar ? 44 : 0, S.dar ? 24 : 40, 1.12), sol = v === 'm' || v === 'o' || v === 't';
        let s = yol(yum([[126, 176], [122, 116], [124, 62], [150, 22], [186, 42], [208, 94], [214, 140], [208, 176]], true), C('myo'), C('kenar'), 1.5);
        s += yol(yum([[124, 190], [120, 232], [96, 258], [pe ? 46 : 66, 250], [pe ? 24 : 56, 216], [pe ? 32 : 66, 190]], true), C('sag'), C('myo'), 5) + yol(yum([[136, 190], [132, 232], [156, 258], [192, 252], [206, 220], [198, 190]], true), C('sol'), C('myo'), 5);
        s += yol(yum(rv, true), C('sag'), C('myo'), 8) + yol(yum(lv, true), C('sol'), C('kenar'), 1.4);
        s += yol(`M128 60C124 110 125 150 128 182L130 250`, 'none', C('myo'), 9);
        const o = oran ? 1 : 1 - kis(k * 5, 0, 1), rx = rv[6][0], rm = (rx + 120) / 2, mm = 16 * o;
        s += yol(`M${n1(rx)} 181Q${n1(rx + 10)} ${n1(176 - mm)} ${n1(rm - 1 - mm * 0.7)} ${n1(172 - mm)}M122 181Q112 ${n1(176 - mm)} ${n1(rm + 1 + mm * 0.7)} ${n1(172 - mm)}M134 181Q146 ${n1(176 - mm)} ${n1(164 - mm * 0.8)} ${n1(172 - mm)}M200 181Q186 ${n1(176 - mm)} ${n1(167 + mm * 0.8)} ${n1(172 - mm)}`, 'none', V('ink'), 2.8);
        if (v === 'm' && pe) s += yol(yum(rv.slice(4, 7)), 'none', V('crit'), 9) + yol(yum(rv.slice(2, 4)), 'none', V('ok'), 9) + S.ok([[114, 30], [112, 30 + 8 + 20 * k]], { renk: 'ok', w: 3 });
        if (oran) { const c = (a, b, y, r) => S.cizgi([[a, y], [b, y]], { renk: r, w: 3 }) + S.cizgi([[a, y - 7], [a, y + 7]], { renk: r, w: 3 }) + S.cizgi([[b, y - 7], [b, y + 7]], { renk: r, w: 3 }); s += c(rx + 5, 118, 158, pe ? 'crit' : 'ok') + c(136, 195, 158, 'ink'); }
        if (v === 't' && pe) { const q = [], a = t * 3.2; for (let i = 0; i < 9; i++) q.push([58 + i * 5.5 + Math.sin(a + i * 0.75) * 9, 240 - i * 11 + Math.cos(a * 0.8 + i) * 3]); s += yol(yum(q), 'none', C('kenar'), 13) + yol(yum(q), 'none', V('crit'), 8); }
        let r = `<g opacity="${sol ? 1 : 0.38}">` + A.g(s) + A.t(S, pe ? 76 : 102, 130, 'VD', { a: 'middle', c: 'b k' }) + A.t(S, 164, 128, 'VI', { a: 'middle', c: 'b k' }) + A.t(S, pe ? 92 : 94, 226, 'AD', { a: 'middle', c: 'b k' }) + A.t(S, 168, 226, 'AI', { a: 'middle', c: 'b k' }) + S.t(S.dar ? 180 : 140, S.dar ? 14 : 26, 'Apical 4 cámaras, ápex arriba', { a: 'middle', c: 'b k' }) + '</g>';
        if (v === 'm' && pe) r += A.t(S, 44, 66, 'hipocinético', { a: 'middle', c: 'b k h', renk: 'crit' }) + A.t(S, 88, 26, 'se contrae', { a: 'end', c: 'b k h', renk: 'ok' });
        if (oran) r += S.t(S.dar ? 180 : 140, S.dar ? 338 : 356, pe ? 'VD/VI ≥0,9 o ≥1,0' : 'VD menos ancho que VI', { a: 'middle', c: 'b', renk: pe ? 'crit' : 'ok' });
        /* kısa eksen */
        const k2 = k, ya = pe ? kis(Math.min(f / 0.16, (0.38 - f) / 0.05), 0, 1) : 0, cx = S.dar ? 108 : 372, cy = S.dar ? 456 : 190;
        r += `<g opacity="${v === 's' ? 1 : 0.38}">` + kisaEksen(cx, cy, ara(pe ? 0.75 : 1, 0.4, k2), { k: S.dar ? 0.88 : 1, yassi: ya, rv: pe ? 46 : 30, sept: v === 's' }) + S.t(S.dar ? 88 : 350, S.dar ? 366 : 86, 'Eje corto', { a: 'middle', c: 'b k' }) + S.t(cx + 6, cy + 5, 'VI', { a: 'middle', c: 'b k' }) + '</g>';
        if (v === 's') r += S.t(S.dar ? 90 : 350, S.dar ? 554 : 300, pe ? 'forma de «D» en la sístole' : 'septo redondeado', { a: 'middle', c: 'b k', renk: pe ? 'crit' : 'ok' });
        /* Doppler */
        const x = S.dar ? 196 : 466, w = S.dar ? 156 : 164, y = S.dar ? 378 : 44, B = y + 18, h1 = 106, y2 = y + 138, zn = [], tr = [];
        const akc = (u) => { if (u <= 0 || u >= 1) return 0; if (!pe) return Math.pow(Math.sin(Math.PI * Math.pow(u, 0.82)), 0.9) * 0.82; const c = u < 0.16 ? Math.sin((Math.PI / 2) * (u / 0.16)) : Math.pow(1 - (u - 0.16) / 0.84, 0.6); return 0.82 * c * (1 - 0.55 * Math.exp(-Math.pow((u - 0.5) / 0.08, 2))); };
        for (let i = 0; i <= 100; i++) { const u = i / 100, g = (u - 0.14) / 0.72; zn.push([x + u * w, B + akc(g) * (h1 - 26)]); tr.push([x + u * w, y2 + 12 + (g > 0 && g < 1 ? Math.pow(Math.sin(Math.PI * g), 0.65) * (pe ? 58 : 18) : 0)]); }
        let q = panel(x, y, w, h1) + yol(S.d(zn) + 'Z', C('gris'), C('ak'), 1.5) + S.cizgi([[x, B], [x + w, B]], { renk: 'var(--kl-ak)', w: 1.2 }) + panel(x, y2, w, 86) + yol(S.d(tr) + 'Z', C('gris'), C('ak'), 1.5) + S.cizgi([[x, y2 + 12], [x + w, y2 + 12]], { renk: 'var(--kl-ak)', w: 1.2 });
        const X = (g) => x + (0.14 + g * 0.72) * w, tep = pe ? 0.16 : 0.43;
        q += S.cizgi([[X(0), y + 5], [X(0), B + 70]], { renk: 'warn', w: 1.4, kesik: true }) + S.cizgi([[X(tep), y + 5], [X(tep), B + 70]], { renk: 'warn', w: 1.4, kesik: true }) + S.cizgi([[X(0), y + 8], [X(tep), y + 8]], { renk: 'warn', w: 3 });
        q += S.t(x + w / 2, y - 12, 'Flujo pulmonar', { a: 'middle', c: 'b k' }) + S.t(x + w / 2, y2 - 8, 'Chorro tricuspídeo', { a: 'middle', c: 'b k' });
        if (pe) q += S.t(X(tep) + 8, B + 84, '&lt;60 ms', ak({ c: 'b k' })) + S.t(X(0.5), B + 47, 'muesca', ak({ a: 'middle' })) + S.t(x + w / 2, y2 + 104, '30–60 mmHg', { a: 'middle', c: 'b k', renk: 'crit' });
        r += `<g opacity="${v === '6' ? 1 : 0.38}">${q}</g>`;
        return r + ekg(S, S.dar ? 20 : 300, S.dar ? 575 : 330, S.dar ? 150 : 150, 42, oran ? 0.97 : f);
      },
      metin: (p) => { const v = d.v; if (p.d === 'n') return `<b>Normal.</b> El VD es más estrecho que el VI; la pared libre y el ápex se contraen juntos y el septo permanece redondeado. Una ETT normal no descarta la TEP. ${K(1258)}`;
        return { m: `<b>McConnell.</b> Pared libre del VD hipocinética o acinética, ápex normal. Su ausencia no descarta la TEP; también se ve en el infarto del VD y en la hipertensión pulmonar. ${K(1258)}`, o: `<b>Cociente VD/VI.</b> Al final de la diástole el cociente de diámetros aumenta: ≥0,9 o ≥1,0. ${K(1258)}`, s: `<b>Septo.</b> El aplanamiento en la sístole sugiere sobrecarga de presión. ${K(1258)}`, 6: `<b>60/60.</b> Tiempo de aceleración corto (&lt;60 ms), muesca mesosistólica y gradiente máximo de insuficiencia tricuspídea de 30–60 mmHg, todo a la vez. ${K(1258)}`, t: `<b>Trombo.</b> Es raro: menos del 4% de todos los casos y 22% en la TEP de riesgo alto. Si se ve, se asocia a mal pronóstico. ${K(1258)}` }[v]; } };
  });

  /* damar klempi: (0,0) damar ekseni, çeneler yatay */
  const klempCiz = (x, y, yon, en) => { const e = en || 26, c = C('celik'), k = V('ink'); return `<g transform="translate(${x} ${y}) scale(${yon} 1)">` + [[-4, -1], [4, 1]].map(([dy, s]) => yol(`M${-e} ${dy}L${e + 4} ${dy}C${e + 22} ${dy} ${e + 26} ${-s * 5} ${e + 44} ${-s * 9}L${e + 62} ${-s * 14}`, 'none', k, 7.5) + yol(`M${-e} ${dy}L${e + 4} ${dy}C${e + 22} ${dy} ${e + 26} ${-s * 5} ${e + 44} ${-s * 9}L${e + 62} ${-s * 14}`, 'none', c, 4.5) + `<circle cx="${e + 72}" cy="${-s * 18}" r="9" style="fill:none;stroke:${k};stroke-width:6.5"/><circle cx="${e + 72}" cy="${-s * 18}" r="9" style="fill:none;stroke:${c};stroke-width:3.6"/>`).join('') + `<circle cx="${e + 22}" cy="0" r="4.5" style="fill:${c};stroke:${k};stroke-width:1.5"/></g>`; };

  /* ---------- 9) aort klempi ---------- */
  VIZ.kl35b_klemp = (el) => {
    const AO = [[152, 168], [140, 118], [144, 74], [176, 46], [208, 62], [218, 110], [216, 190], [206, 270], [196, 330], [192, 404]];
    const IC = [[150, 172], [142, 206], [160, 246], [196, 276], [236, 290], [248, 272], [234, 232], [208, 198], [180, 172]], ICs = [[154, 174], [152, 204], [168, 234], [196, 256], [220, 264], [226, 252], [216, 226], [198, 200], [178, 174]];
    const buyu = (P, m) => P.map((q, i) => (i === 0 || i === 8 ? q : [q[0] + (q[0] - 186) * m, q[1] + (q[1] - 190) * m]));
    return SEKIL.sahne(el, { baslik: 'Efecto del pinzamiento aórtico en el ventrículo izquierdo', vb: [640, 456], vbDar: [360, 690], hareket: true,
      secenek: { id: 'd', ad: 'Pinzamiento', liste: [{ d: 'a', ad: 'Infrarrenal' }, { d: 'u', ad: 'Suprarrenal' }, { d: 'y', ad: 'Sin pinzamiento' }] },
      ciz: (S, t, p) => {
        const kl = p.d !== 'y', f = faz(t), k = kas(f), yk = p.d === 'a' ? 366 : 317, ek = kl ? 1 : 0;
        const dv = kl ? buyu(IC, 0.16) : IC, sv = kl ? buyu(ICs, 0.3) : ICs, ic = arap(dv, sv, k);
        const i0 = AO.findIndex((q) => q[1] >= yk && q[0] > 180), usy = kl ? AO.slice(0, i0).concat([[AO[i0 - 1][0] + (AO[i0][0] - AO[i0 - 1][0]) * ((yk - AO[i0 - 1][1]) / (AO[i0][1] - AO[i0 - 1][1])), yk]]) : AO, alt = kl ? [usy[usy.length - 1]].concat(AO.slice(i0)) : null;
        const Y = yer(S.dar ? 12 : 8, 0), renkA = C('sol'), kn = V('crit'), sol = V('chip'), w = 24 + 8 * ek;
        const bK = p.d !== 'u', bB = !kl, dal = (q, w2, ac) => boru(q, w2, ac ? renkA : sol, ac ? kn : V('muted'));
        const bob = (x, s, ac) => yol(yum([[x, 312], [x + s * 22, 306], [x + s * 36, 330], [x + s * 30, 366], [x + s * 8, 374], [x, 356], [x + s * 10, 342]], true), ac ? C('myo') : V('chip'), ac ? C('kenar') : V('muted'), 1.8);
        let s = dal([[205, 284], [178, 286], [154, 298]], 8, true) + dal([[200, 336], [164, 338], [128, 342]], 8, bK) + dal([[200, 336], [236, 338], [272, 342]], 8, bK) + bob(126, -1, bK) + bob(274, 1, bK);
        s += dal([[190, 398], [174, 424], [152, 450]], 15, bB) + dal([[194, 398], [210, 424], [232, 450]], 15, bB);
        if (alt) s += boru(alt, 18, sol, V('muted'));
        s += yol('M162 52L156 24M180 46L182 18M198 52L208 24', 'none', kn, 12) + yol('M162 52L156 24M180 46L182 18M198 52L208 24', 'none', renkA, 7);
        s += boru(usy, w, renkA, kn);
        s += yol('M18 268C70 232 130 236 178 258C230 240 280 248 300 276', 'none', C('myo'), 5, 'opacity:.8');
        s += S.akis(usy, t, { renk: 'crit', n: 7, hiz: kl ? 0.16 : 0.3, r: 4 }) + (bK ? S.akis([[200, 336], [128, 342]], t, { renk: 'crit', n: 2, r: 3 }) + S.akis([[200, 336], [272, 342]], t, { renk: 'crit', n: 2, r: 3 }) : '') + (bB ? S.akis([[194, 398], [210, 424], [232, 450]], t, { renk: 'crit', n: 2, r: 3.5 }) + S.akis([[190, 398], [174, 424], [152, 450]], t, { renk: 'crit', n: 2, r: 3.5 }) : '');
        /* sol ventrikül kesiti */
        const dis = buyu(dv, 0.02).map((q, i) => { const v = [q[0] - 190, q[1] - 216], l = Math.hypot(v[0], v[1]) || 1, e = i === 0 || i === 8 ? 13 : 19; return [q[0] + (v[0] / l) * e, q[1] + (v[1] / l) * e]; });
        s += yol(yum(dis, true), C('myo'), C('kenar'), 1.8) + yol(yum(ic, true), C('sol'), C('kenar'), 1.4) + yol('M148 160L158 178L182 178L190 164Z', C('sol'), 'none');
        if (p.d === 'u') s += yol(yum([[ara(ic[5][0], dis[5][0], 0.5), ara(ic[5][1], dis[5][1], 0.5)], [ara(ic[6][0], dis[6][0], 0.5), ara(ic[6][1], dis[6][1], 0.5)], [ara(ic[7][0], dis[7][0], 0.5), ara(ic[7][1], dis[7][1], 0.5)]]), 'none', V('warn'), 13);
        s += yol(yum(IC, true), 'none', V('ink'), 1.6, 'stroke-dasharray:5 4;opacity:.75');
        if (kl) s += S.ok([[182, 222], [150 - 4 * k, 226]], { renk: 'accent', w: 2.6 }) + S.ok([[200, 218], [230 + 4 * k, 208]], { renk: 'accent', w: 2.6 }) + klempCiz(usy[usy.length - 1][0], yk, -1, 26);
        let r = Y.g(s) + Y.t(S, 204, 254, 'VI', { a: 'middle', c: 'b k' }) + Y.t(S, 240, 92, 'aorta', { c: 'b k h' }) + Y.t(S, 128, 279, 'celíaco', { a: 'end', c: 'k h' }) + Y.t(S, 282, 392, 'renal', { a: 'middle', c: 'k h' }) + Y.t(S, 34, 254, 'diafragma', { c: 'k m h' });
        if (kl) r += Y.t(S, 46, yk + 5, 'pinza', { a: 'middle', c: 'b k h' });
        /* hacim eğrisi */
        const gx = S.dar ? 40 : 390, gw = S.dar ? 300 : 232, gy = S.dar ? 490 : 64, gh = S.dar ? 150 : 220, hac = (u, c) => ara(c ? 0.88 : 0.7, c ? 0.62 : 0.3, kas(u)), X = (u) => gx + u * gw, Z = (v) => gy + gh * (1 - v);
        const cz = (c) => { const q = []; for (let i = 0; i <= 70; i++) q.push([X(i / 70), Z(hac(i / 70, c))]); return q; };
        r += S.cizgi([[gx, gy], [gx, gy + gh], [gx + gw, gy + gh]], { w: 1.5 }) + S.t(gx - 6, gy - 14, 'Volumen del VI', { c: 'b k' }) + S.t(gx + gw, gy + gh + 18, 'un latido', { a: 'end', c: 'k m' }) + S.cizgi(cz(false), { renk: 'muted', w: 2, kesik: true });
        if (kl) r += S.cizgi(cz(true), { renk: 'crit', w: 3.2 }) + S.ok([[X(0.8), Z(0.71)], [X(0.8), Z(0.86)]], { renk: 'accent', w: 2.6 }) + S.t(X(0.8) + 8, Z(0.755), 'VTD ↑', { c: 'b k', renk: 'accent' }) + S.ok([[X(0.34), Z(0.32)], [X(0.34), Z(0.6)]], { renk: 'accent', w: 2.6 }) + S.t(X(0.34), Z(0.3) + 22, 'VTS ↑', { a: 'middle', c: 'b k', renk: 'accent' });
        r += S.daire(X(f), Z(hac(f, kl)), 5.5, { dolgu: kl ? 'crit' : 'ok', renk: 'paper' });
        const by = S.dar ? 678 : 340;
        r += kl ? S.t(gx, by, S.dar ? 'Poscarga ↑ · tensión parietal ↑ · FEVI ↓' : ['Poscarga ↑', 'Tensión parietal ↑', 'FEVI ↓'], { c: 'b' + (S.dar ? ' k' : ''), lh: 24 }) : S.t(gx, by, 'ciclo basal', { c: 'b', renk: 'ok' });
        if (p.d === 'u' && !S.dar) r += `<rect x="390" y="408" width="22" height="12" rx="4" style="fill:${V('warn')}"/>` + S.t(420, 419, 'nueva alteración de la motilidad parietal', { c: 'k' });
        return r;
      },
      metin: (p) => (p.d === 'y' ? `<b>Sin pinzamiento.</b> El contorno discontinuo muestra el límite telediastólico inicial y la curva discontinua, el volumen previo al pinzamiento. ${K(1259)}` : `<b>Pinzamiento: ${p.d === 'a' ? 'Infrarrenal' : 'Suprarrenal'}.</b> La poscarga y la tensión parietal aumentan; la FEVI disminuye y el VTD y el VTS aumentan. ${K(1259)}` + (p.d === 'u' ? ` La AMR nueva o que empeora es más frecuente con el pinzamiento suprarrenal que con el infrarrenal; en total se comunica en un tercio de los pacientes. ${K(1259)}` : ''))
    });
  };

  /* ---------- 10) kava ve karaciğer nakli ---------- */
  VIZ.kl35b_kaval = (el) => cok(el, [{ id: 'b', ad: 'Derivación venosa (terminoterminal)', deger: false }], (d) => ({
    baslik: 'Pinzamiento de la vena cava en el trasplante hepático', vb: [640, 440], vbDar: [360, 560], hareket: true,
    secenek: { id: 'd', ad: 'Fase', liste: [{ d: 'p', ad: 'Preanhepática' }, { d: 'u', ad: 'Terminoterminal' }, { d: 'g', ad: 'Piggyback' }, { d: 'r', ad: 'Reperfusión' }] },
    ciz: (S, t, p) => {
      const m = p.d, by = m === 'u' && d.b, on = m === 'u' ? (by ? 0.88 : 0.5) : m === 'g' ? 0.8 : 1, Y = yer(S.dar ? 4 : 10, 6, S.dar && by ? 0.94 : 1), vd = C('sag'), vk = C('sagk');
      const anh = m === 'u' || m === 'g';
      let s = '';
      /* diyafram */
      s += yol('M14 150C70 104 140 104 176 112C230 104 300 112 340 146', 'none', C('myo'), 5, 'opacity:.75');
      /* inen yol: alt kava + iliyaklar */
      s += boru([[186, 388], [164, 412], [146, 430]], 14, vd, vk) + boru([[194, 388], [216, 412], [234, 430]], 14, vd, vk) + boru([[190, 400], [190, 330], [186, 250], [184, 170], [184, 96]], 27, vd, vk);
      if (m === 'u') s += boru([[188, 290], [186, 250], [184, 170], [184, 146]], 27, V('chip'), V('muted')) + yol('M170 146H199M172 290H204', 'none', V('ink'), 2.4, 'stroke-dasharray:3 3');
      /* karaciğer */
      const kc = [[34, 178], [64, 140], [130, 124], [200, 130], [270, 134], [322, 156], [300, 186], [244, 206], [206, 226], [172, 258], [120, 284], [66, 280], [36, 240]];
      s += yol(yum(kc, true), anh ? C('kcs') : C('kc'), C('kenar'), 2, 'opacity:.82') + yol('M214 132C208 160 210 190 218 220', 'none', C('kenar'), 1.6, 'opacity:.6');
      /* karaciğer içindeki venler */
      const hv = yol('M183 148C160 156 132 162 92 168M184 150C176 178 150 196 110 214M185 148C206 160 240 164 278 162', 'none', vk, 8, 'opacity:.6') + yol('M183 148C160 156 132 162 92 168M184 150C176 178 150 196 110 214M185 148C206 160 240 164 278 162', 'none', anh ? V('chip') : vd, 5);
      s += hv + yol('M186 250C185 210 184 180 184 140', 'none', vk, 2, 'stroke-dasharray:5 5;opacity:.7') + yol('M213 250C212 210 211 180 211 140', 'none', 'none');
      /* portal ven */
      s += boru([[286, 396], [262, 350], [232, 300], [206, 246], [176, 226]], 15, vd, vk) + boru([[322, 342], [284, 340], [258, 342]], 10, vd, vk);
      /* üst kava ve sağ atriyum */
      s += boru([[192, 2], [190, 30], [188, 50]], 20, vd, vk);
      const q = kis(on, 0, 1), RA = [[178, 28], [206, 34], [222, 62], [210, 94], [184, 102], [158, 92], [148, 60], [158, 36]];
      s += yol(yum(kucult(RA, 0.72 + 0.32 * q + 0.03 * Math.sin(t * 5)), true), vd, C('myo'), 6);
      /* akım */
      const a = (pts, n, hz, r, c) => S.akis(pts, t, { renk: c || 'basic', n, hiz: hz, r });
      const IV = [[190, 400], [190, 330], [186, 250], [184, 170], [184, 66]], PV = [[286, 396], [262, 350], [232, 300], [206, 246], [176, 226]], HV = [[110, 214], [150, 196], [176, 178], [184, 150], [184, 66]];
      s += a([[192, 2], [190, 30], [186, 60]], 2, 0.5, 4);
      if (m === 'p') s += a(IV, 8, 0.26, 4.5) + a(PV, 5, 0.3, 4) + a(HV, 4, 0.35, 3.5);
      if (m === 'g') s += a([[184, 400], [184, 330], [180, 250], [176, 170], [178, 146], [184, 66]], 6, 0.2, 3.6);
      if (m === 'r') { s += a(IV, 8, 0.26, 4.5); const z = PV.concat(HV.slice(0)); const u = RM ? 0.9 : (t * 0.16) % 1; for (let i = 0; i < 16; i++) { const v = u - i * 0.025; if (v > 0) { const c = S.boyunca(z, v); s += `<circle cx="${n1(c[0])}" cy="${n1(c[1])}" r="${n1(7 - i * 0.2)}" style="fill:${C('sagk')};stroke:${V('paper')};stroke-width:1"/>`; } } }
      if (m === 'u') {
        if (by) {
          const ham = [[204, 394], [260, 420], [340, 404], [346, 300], [346, 120], [320, 30], [250, 10], [194, 14]], ham2 = [[270, 366], [310, 384], [343, 372]];
          s += yol(yum(ham), 'none', V('ink'), 11) + yol(yum(ham), 'none', vd, 7.5) + yol(yum(ham2), 'none', V('ink'), 11) + yol(yum(ham2), 'none', vd, 7.5) + a(ham, 9, 0.22, 3.6) + a(ham2, 2, 0.5, 3.4);
          s += `<circle cx="346" cy="230" r="24" style="fill:${C('celik')};stroke:${V('ink')};stroke-width:2"/>` + `<g transform="rotate(${n1((t * 200) % 360)} 346 230)">` + yol('M346 230C340 218 344 212 352 211M346 230C358 232 362 240 359 247M346 230C338 240 330 238 327 232', 'none', V('ink'), 3) + '</g>';
        }
        s += klempCiz(184, 132, -1, 22) + klempCiz(189, 306, -1, 22) + klempCiz(238, 312, 1, 14);
      }
      if (m === 'g') s += yol('M208 118C190 124 188 158 208 166', 'none', V('ink'), 8) + yol('M208 118C190 124 188 158 208 166', 'none', C('celik'), 5) + yol('M206 118L252 92L270 84M208 166L256 112L274 102', 'none', V('ink'), 5) + yol('M206 118L252 92L270 84M208 166L256 112L274 102', 'none', C('celik'), 3) + `<circle cx="280" cy="79" r="8" style="fill:none;stroke:${V('ink')};stroke-width:3"/><circle cx="284" cy="99" r="8" style="fill:none;stroke:${V('ink')};stroke-width:3"/>` + klempCiz(238, 312, 1, 14);
      let r = Y.g(s);
      r += Y.t(S, 184, 66, 'AD', { a: 'middle', c: 'b k' }) + Y.t(S, 84, 246, anh ? 'injerto' : 'hígado', { a: 'middle', c: 'b k h' }) + Y.t(S, 168, 366, 'VCI', { a: 'end', c: 'b k h' }) + Y.t(S, m === 'p' || m === 'r' ? 268 : 228, m === 'p' || m === 'r' ? 300 : 256, 'vena porta', { c: 'b k h' }) + Y.t(S, 170, 18, 'VCS', { a: 'end', c: 'k h' });
      if (by) r += Y.t(S, S.dar ? 318 : 378, S.dar ? 234 : 235, S.dar ? 'pompa' : 'bomba de derivación', { c: 'k h', a: S.dar ? 'end' : 'start' });
      /* ön yük: atriyuma dönüş */
      const gx = S.dar ? 20 : 420, gy = S.dar ? 494 : 330, gw = S.dar ? 320 : 196;
      r += S.t(gx, gy - 12, 'Retorno al corazón (precarga)', { c: 'b k' }) + `<rect x="${gx}" y="${gy}" width="${gw}" height="22" rx="11" style="fill:${V('chip')};stroke:${V('muted')};stroke-width:1.3"/><rect x="${gx + 2}" y="${gy + 2}" width="${n1((gw - 4) * on * 0.92)}" height="18" rx="9" style="fill:${on < 0.6 ? V('crit') : S.renk('basic')}"/>` + S.cizgi([[gx + gw * 0.92, gy - 5], [gx + gw * 0.92, gy + 27]], { renk: 'ink', w: 2.2 }) + S.t(gx + gw * 0.92, gy + 44, 'basal', { a: 'middle', c: 'k m' });
      return r;
    },
    metin: (p) => ({ p: `<b>Preanhepática.</b> Puede haber un cambio brusco de la precarga por evacuación de ascitis, hemorragia o compresión de la cava. ${K(1259)}`, u: `<b>Interposición terminoterminal.</b> La VCI se ocluye por completo; la derivación mejora la precarga y reduce la congestión venosa. ${K(1259)}`, g: `<b>Piggyback.</b> Oclusión parcial; la derivación no suele ser necesaria. ${K(1259)}`, r: `<b>Reperfusión.</b> Sangre fría, hiperpotasémica y acidótica. Riesgo de inestabilidad grave y de parada cardiaca. ${K(1259)}` }[p.d]) + (d.b && p.d !== 'u' ? ' El circuito de derivación solo se dibuja cuando se selecciona «Terminoterminal».' : '')
  }));

  /* ---------- 11) gebede pencereler ---------- */
  VIZ.kl35b_focus = (el) => SEKIL.cizim(el, { baslik: 'Inclinación lateral izquierda en la gestante, posiciones paraesternal y apical de la sonda', giris: `La inclinación a la izquierda, que se aplica para evitar la compresión aortocava, y el desplazamiento del corazón a la izquierda hacen que las ventanas paraesternal y apical sean idóneas para obtener imágenes. Los iconos de la sonda sobre el maniquí solo indican la posición de la ventana. Seleccione un número. ${K(1266)}`,
    gorunumler: [{ ad: 'Desde los pies', resim: '../img/klinik/35b-gebe-fokus.webp', en: 1024, boy: 1024, noktalar: [
      { x: 559, y: 225, ad: 'Ventana paraesternal', metin: `Como el corazón se desplaza a la izquierda, es una ventana adecuada para obtener imágenes. ${K(1266)}` },
      { x: 671, y: 338, ad: 'Ventana apical', metin: `Como el corazón se desplaza a la izquierda, es una ventana adecuada para obtener imágenes. ${K(1266)}` },
      { x: 147, y: 801, ad: 'Cuña de inclinación izq.', metin: `Inclinación a la izquierda para evitar la compresión aortocava. La cuña está bajo el costado derecho de la paciente. ${K(1266)}` },
      { x: 512, y: 585, ad: 'Abdomen gestante', metin: `El trastorno hemodinámico de la hemorragia posparto, la preeclampsia y la miocardiopatía puede detectarse con la ecografía cardiaca. ${K(1266)}` }
    ] }] });

  /* ---------- 12) ΔIVC / ΔSVC ---------- */
  VIZ.kl35b_kava = (el) => {
    const nef = (f) => (f < 0.34 ? Math.sin((Math.PI / 2) * (f / 0.34)) : Math.exp(-(f - 0.34) * 10));
    const BAS = { i: [20, 16], s: [20, 12] };
    let sonD = null;
    const esle = (p) => {
      let deg = false;
      if (sonD !== p.d) { sonD = p.d; p.max = BAS[p.d][0]; p.min = BAS[p.d][1]; deg = true; }
      if (p.min > p.max) { p.min = p.max; deg = true; }
      if (deg) ['max', 'min'].forEach((k) => { const i = el.querySelector(`input[data-k="${k}"]`), b = el.querySelector(`[data-o="${k}"]`); if (i) { i.value = p[k]; b.textContent = p[k] + ' mm'; } });
    };
    const hes = (p) => { const D = p.max - p.min; return p.d === 'i' ? [(D / p.min) * 100, (D / ((p.max + p.min) / 2)) * 100] : [(D / p.max) * 100]; };
    const yz = (v) => (Math.round(v * 10) / 10).toString().replace('.', ',') + '\x25';
    return SEKIL.sahne(el, { baslik: 'Diámetro de la VCI y de la VCS durante una respiración mecánica y cálculo de los índices', vb: [640, 478], vbDar: [360, 880], hareket: true,
      secenek: { id: 'd', ad: 'Vaso', liste: [{ d: 'i', ad: 'VCI' }, { d: 's', ad: 'VCS (ETE)' }] },
      param: [{ id: 'max', ad: 'Dmax', min: 8, max: 25, adim: 1, deger: 20, birim: 'mm' }, { id: 'min', ad: 'Dmin', min: 8, max: 25, adim: 1, deger: 16, birim: 'mm' }],
      ciz: (S, t, p) => {
        esle(p);
        const ivc = p.d === 'i', T = 4, f = RM ? 0.33 : (t / T) % 1, n = nef(f), I = ivc ? [p.max, p.min] : BAS.i, V2 = ivc ? BAS.s : [p.max, p.min], dI = ara(I[1], I[0], n), dV = ara(V2[0], V2[1], n), sc = 1.75;
        const Y = yer(S.dar ? 34 : 4, S.dar ? 0 : 0);
        let s = '';
        /* göğüs kafesi ve akciğerler */
        const g = 5 * n;
        s += yol(yum([[108, 26], [60, 52], [26, 112], [12 - g * 0.4, 190], [10 - g * 0.4, 262], [18, 330], [26, 420], [268, 420], [276, 330], [284 + g * 0.4, 262], [282 + g * 0.4, 190], [268, 112], [234, 52], [186, 26]], true), V('paper'), V('muted'), 3);
        const akL = [[112, 52], [74, 76], [44, 134], [30 - g, 206], [32 - g, 266 + g * 2], [74, 250 + g * 2], [112, 242 + g * 2], [112, 190], [118, 120]], akR = [[184, 52], [222, 76], [250, 134], [264 + g, 206], [262 + g, 266 + g * 2], [226, 252 + g * 2], [214, 232 + g * 2], [216, 180], [186, 120]];
        [akL, akR].forEach((q) => { s += yol(yum(q, true), C('akc'), S.renk('clin'), 2); });
        s += yol(`M148 10V66M148 66C140 82 124 88 104 100M148 66C156 82 172 88 198 100M104 100C88 112 76 130 68 154M104 100C100 130 96 160 92 190M198 100C214 112 224 130 230 154M198 100C206 124 220 160 236 196`, 'none', S.renk('clin'), 5, 'opacity:.45');
        for (let i = 1; i < 5; i++) s += yol(`M${22 + (4 - i) * 9} ${88 + i * 34}q10 -8 18 -6M${272 - (4 - i) * 9} ${88 + i * 34}q-10 -8 -18 -6`, 'none', V('muted'), 4, 'opacity:.4');
        /* diyafram, karaciğer */
        s += yol(yum([[20, 300 + g], [60, 268 + g * 2], [116, 258 + g * 2], [150, 268 + g * 2], [206, 258 + g * 2], [250, 272 + g * 2], [276, 304 + g]]), 'none', C('myo'), 7);
        s += yol(yum([[26, 312 + g], [64, 282 + g * 2], [130, 276 + g * 2], [196, 282 + g * 2], [226, 300 + g], [172, 330], [130, 372], [64, 382], [30, 354]], true), C('kc'), C('kenar'), 1.6, 'opacity:.6');
        /* sağ atriyum + kavalar */
        const av = (dV * sc) / 2, ai = (dI * sc) / 2, cx = 142, vurI = ivc ? 4.5 : 2, vurS = ivc ? 2 : 4.5;
        const ky = 264 + g * 2;
        s += yol(`M${n1(cx - 15)} 70C${n1(cx - av)} 96 ${n1(cx - av)} 130 ${n1(cx - 16)} 168L${n1(cx + 16)} 168C${n1(cx + av)} 130 ${n1(cx + av)} 96 ${n1(cx + 15)} 70Z`, C('sag'), ivc ? C('sagk') : V('accent'), vurS);
        s += yol(`M${n1(cx - 12)} 232L${n1(cx - 12)} ${n1(ky)}C${n1(cx - ai)} ${n1(ky + 26)} ${n1(cx - ai)} ${n1(ky + 60)} ${n1(cx - ai)} 412L${n1(cx + ai)} 412C${n1(cx + ai)} ${n1(ky + 60)} ${n1(cx + ai)} ${n1(ky + 26)} ${n1(cx + 12)} ${n1(ky)}L${n1(cx + 12)} 232Z`, C('sag'), ivc ? V('accent') : C('sagk'), vurI);
        s += yol(yum([[128, 160], [160, 156], [186, 178], [184, 216], [158, 242], [126, 236], [110, 206], [112, 176]], true), C('sag'), C('myo'), 6);
        s += S.akis([[142, 408], [142, 320], [142, 210]], t, { renk: 'basic', n: 4, hiz: 0.18 + 0.2 * (1 - n), r: 4 }) + S.akis([[142, 76], [142, 200]], t, { renk: 'basic', n: 3, hiz: 0.18 + 0.2 * (1 - n), r: 3.6 });
        if (n > 0.3) s += S.ok([[88, 132], [88 + 26 * n, 132]], { renk: 'crit', w: 2.6 }) + S.ok([[206, 132], [206 - 30 * n, 132]], { renk: 'crit', w: 2.6 });
        let r = Y.g(s) + Y.t(S, 148, 203, 'AD', { a: 'middle', c: 'b k' }) + Y.t(S, 188, 92, 'VCS', { c: 'b k h' }) + Y.t(S, 178, 398, 'VCI', { c: 'b k h' }) + Y.t(S, 62, 222, 'pulmón', { a: 'middle', c: 'k h' }) + Y.t(S, 76, 340, 'hígado', { a: 'middle', c: 'k h' }) + Y.t(S, 268, 292, 'diafragma', { a: 'end', c: 'k h' });
        r += Y.t(S, 148, 458, f < 0.34 ? 'inspiración: presión ↑' : 'espiración', { a: 'middle', c: 'b', renk: f < 0.34 ? 'crit' : 'muted' });
        /* sağ: hava yolu basıncı + M-mod */
        const L = S.dar ? 12 : 320, W = S.dar ? 336 : 312, oy = S.dar ? 474 : 8, X = (u) => L + (u / 2) * W, uc = f + (RM ? 1 : Math.floor(t / T) % 2), d0 = p.max, bb = [], a1 = [], a2 = [];
        for (let i = 0; i <= 160; i++) { const u = i / 80, q = nef(u % 1), D = ivc ? ara(p.min, p.max, q) : ara(p.max, p.min, q); bb.push([X(u), oy + 46 - q * 26]); a1.push([X(u), oy + 124 - D * 2.2]); a2.push([X(u), oy + 124 + D * 2.2]); }
        r += S.t(L, oy + 10, 'presión de la vía aérea', { c: 'k m' }) + S.cizgi(bb, { renk: 'crit', w: 2.4 }) + panel(L, oy + 56, W, 136) + yol(S.d(a1) + S.d(a2.slice().reverse()).replace('M', 'L') + 'Z', C('gece'), 'none') + S.cizgi(a1, { renk: 'var(--kl-ak)', w: 4 }) + S.cizgi(a2, { renk: 'var(--kl-ak)', w: 4 });
        const olc = (u, D, ad) => { const y = D * 2.2 - 3; return S.ok([[X(u), oy + 124 - y], [X(u), oy + 124 + y]], { renk: 'warn', w: 2.2, cift: true }) + S.t(X(u) + 7, oy + 129, ad, ak({ c: 'b k' })); };
        r += olc(0.34, ivc ? p.max : p.min, ivc ? 'Dmax' : 'Dmin') + olc(0.98, ivc ? p.min : p.max, ivc ? 'Dmin' : 'Dmax') + S.t(L + W - 6, oy + 72, (ivc ? 'VCI' : 'VCS') + ' modo M', ak({ a: 'end' })) + S.cizgi([[X(uc), oy + 14], [X(uc), oy + 190]], { renk: 'accent', w: 2 });
        /* kesirli hesap + gösterge */
        const h = hes(p), y1 = oy + 222, kesir = (x, y, ust, alt, w) => S.t(x + w / 2, y - 7, ust, { a: 'middle', c: 'k' }) + S.cizgi([[x, y], [x + w, y]], { w: 1.5 }) + S.t(x + w / 2, y + 16, alt, { a: 'middle', c: 'k' });
        const satir = (y, ad, alt, v, es, isr, eks, im2) => {
          const ust = eks ? v > es : v >= es, G = Math.max(60, ...h), gx = L, gw = W, gy = y + 34, Q = (z) => gx + kis(z / G, 0, 1) * gw;
          let q = S.t(L, y + 5, ad, { c: 'b k' }) + kesir(L + 62, y, `${p.max} − ${p.min}`, alt, S.dar ? 104 : 104) + S.t(L + 174, y + 5, '× 100 =', { c: 'k' }) + S.t(L + W, y + 7, yz(v), { a: 'end', c: 'b', renk: ust ? 'ok' : 'crit' });
          q += `<rect x="${gx}" y="${gy}" width="${gw}" height="13" rx="6.5" style="fill:${V('chip')}"/><rect x="${gx}" y="${gy}" width="${n1(Q(v) - gx)}" height="13" rx="6.5" style="fill:${V(ust ? 'ok' : 'muted')}"/>` + S.cizgi([[Q(es), gy - 5], [Q(es), gy + 18]], { renk: 'ink', w: 2.6 }) + S.t(Q(es), gy + 33, isr, { a: 'middle', c: 'b k' });
          if (im2) q += S.cizgi([[Q(21), gy - 3], [Q(21), gy + 16]], { renk: 'muted', w: 2, kesik: true }) + S.t(Q(21), gy + 33, '≥21%', { a: 'middle', c: 'k m' });
          return q;
        };
        if (ivc) r += satir(y1, 'ΔVCI', `${p.min}`, h[0], 18, '≥18%') + satir(y1 + 98, 'ΔVCI', `(${p.max} + ${p.min}) / 2`, h[1], 12, '≥12%') + S.t(L + W, y1 + 186, 'segunda línea: respecto a la media', { a: 'end', c: 'k m' });
        else r += satir(y1 + 20, 'ΔVCS', `${p.max}`, h[0], 36, '&gt;36%', true, true) + S.t(L, y1 + 126, '&gt;36%: shock séptico', { c: 'k m' }) + S.t(L, y1 + 146, '≥21%: grupo con distintos tipos de shock', { c: 'k m' });
        return r;
      },
      metin: (p) => {
        esle(p); const h = hes(p), bas = p.d === 'i' ? `<b>La VCI se dilata en la inspiración.</b> ${K(1267)} ΔVCI ${yz(h[0])}, respecto a la media ${yz(h[1])}. ` : `<b>La VCS colapsa en la inspiración.</b> ${K(1267)} ΔVCS ${yz(h[0])}. `;
        const ust = `Umbral alcanzado. La respuesta a líquidos es probable; interprete junto con el estado general del paciente. ${K(1267)}`, alt = `Por debajo del umbral. Este resultado no descarta la respuesta. Compruebe que se cumplen las condiciones. ${K(1267)}`;
        if (p.d === 'i') { const a = h[0] >= 18, b = h[1] >= 12; return bas + (a && b ? ust : a || b ? `Las dos fórmulas discrepan: se superó el umbral de ≥12%, pero no el de ≥18%. En el límite, no use el resultado por sí solo. ${K(1267)}` : alt); }
        return bas + (h[0] > 36 ? ust : h[0] >= 21 ? `No se superó el umbral del 36% del shock séptico; se cumplió el criterio de ≥21% comunicado en el grupo grande. Interprete junto con el estado general del paciente. ${K(1267)}` : alt);
      }
    });
  };

  /* ---------- 13) ΔIVC koşulları ---------- */
  VIZ.kl35b_kosul = (el) => cok(el, [{ id: 's', ad: 'Esfuerzo espontáneo', deger: false }, { id: 'k', ad: 'Cor pulmonale', deger: false }, { id: 'a', ad: 'Hipertensión intraabdominal', deger: false }], (d) => {
    const boz = () => d.s || d.k || d.a;
    return { baslik: 'Condiciones de volumen corriente y PEEP para la ΔVCI', vb: [640, 400], vbDar: [360, 560], hareket: true,
      param: [{ id: 'v', ad: 'Volumen corriente', min: 4, max: 12, adim: 0.5, deger: 6, birim: 'mL/kg' }, { id: 'p', ad: 'PEEP', min: 0, max: 15, adim: 1, deger: 10, birim: 'cmH₂O' }],
      ciz: (S, t, p) => {
        const L = 58, R = S.dar ? 346 : 416, T = 18, B = S.dar ? 320 : 338, X = (v) => L + ((v - 4) / 8) * (R - L), Y = (v) => B - (v / 15) * (B - T), kut = (a, b, c, e, r) => `<rect x="${n1(X(a))}" y="${n1(Y(e))}" width="${n1(X(b) - X(a))}" height="${n1(Y(c) - Y(e))}" style="fill:${V(r)}"/>`;
        let s = kut(4, 12, 5, 15, 'crit-soft') + kut(4, 8, 0, 5, 'crit-soft') + kut(8, 10, 0, 5, 'ok-soft') + kut(10, 12, 0, 5, 'chip');
        s += yol(`M${n1(X(8))} ${B}V${n1(Y(5))}H${n1(X(10))}V${B}`, 'none', V('ok'), 2.6);
        s += S.cizgi([[X(8), T], [X(8), B]], { renk: 'muted', w: 1.4, kesik: true }) + S.cizgi([[L, Y(5)], [R, Y(5)]], { renk: 'muted', w: 1.4, kesik: true });
        s += S.t(X(S.dar ? 6 : 6), Y(12), 'predicción deficiente', { a: 'middle', c: 'b k', renk: 'crit' }) + S.t(X(9), Y(2.9), S.dar ? 'exacta' : ['predicción', 'exacta'], { a: 'middle', c: 'b k', renk: 'ok' }) + S.t(X(11), Y(2.9), ['sin datos', 'separados'], { a: 'middle', c: 'k m', lh: 16 });
        s = `<g opacity="${boz() ? 0.28 : 1}">${s}</g>`;
        s += S.cizgi([[L, T], [L, B], [R, B]], { w: 1.6 });
        [4, 6, 8, 10, 12].forEach((v) => { s += S.t(X(v), B + 18, String(v), { a: 'middle', c: 'k m' }); }); [0, 5, 10, 15].forEach((v) => { s += S.t(L - 8, Y(v) + 5, String(v), { a: 'end', c: 'k m' }); });
        s += S.t((L + R) / 2, B + 42, 'volumen corriente (mL/kg)', { a: 'middle', c: 'k' }) + S.t(16, (T + B) / 2, 'PEEP (cmH₂O)', { a: 'middle', c: 'k', r: -90 });
        if (boz()) s += S.rozet((L + R) / 2, Y(9), 'requisito incumplido', { dolgu: 'crit-soft', renk: 'crit' });
        const iyi = !boz() && p.v >= 8 && p.v <= 10 && p.p <= 5, not = !boz() && p.v > 10 && p.p <= 5, cr = iyi ? 'ok' : not ? 'ink' : 'crit';
        s += S.cizgi([[X(p.v), Y(p.p)], [X(p.v), B]], { renk: cr, w: 1.4, kesik: true }) + S.cizgi([[X(p.v), Y(p.p)], [L, Y(p.p)]], { renk: cr, w: 1.4, kesik: true }) + S.daire(X(p.v), Y(p.p), 9 + (RM ? 0 : Math.sin(t * 4)), { dolgu: cr, renk: 'paper', w: 2.6 });
        /* yan: tek nefeste VKİ kesiti */
        const f = RM ? 0.33 : (t / 3) % 1, n = f < 0.34 ? Math.sin((Math.PI / 2) * (f / 0.34)) : Math.exp(-(f - 0.34) * 9), am = kis((p.v - 3) / 9, 0.1, 1) * 20, cx = S.dar ? 250 : 536, cy = S.dar ? 452 : 196, r0 = 34, rr = r0 + am * n;
        if (boz()) return s;
        s += `<circle cx="${cx}" cy="${cy}" r="${n1(rr)}" style="fill:${C('sag')};stroke:${C('sagk')};stroke-width:6"/><circle cx="${cx}" cy="${cy}" r="${r0}" style="fill:none;stroke:${V('muted')};stroke-width:1.6;stroke-dasharray:4 4"/><circle cx="${cx}" cy="${cy}" r="${n1(r0 + am)}" style="fill:none;stroke:${V('accent')};stroke-width:1.6;stroke-dasharray:4 4"/>` + S.t(cx, cy + 5, 'VCI', { a: 'middle', c: 'b k' });
        return s + (S.dar ? S.t(20, 420, ['Corte de la VCI,', 'una respiración'], { c: 'b k' }) + S.t(20, 474, ['Volumen pequeño', 'cambia poco el diámetro'], { c: 'k m' }) : S.t(cx, 106, 'Corte de la VCI, una respiración', { a: 'middle', c: 'b k' }) + S.t(cx, 286, ['Volumen corriente pequeño', 'cambia poco el diámetro'], { a: 'middle', c: 'k m' }));
      },
      metin: (p) => (boz() ? `<b>Condición previa no cumplida:</b> la fiabilidad de la ΔVCI es limitada. ${K(1267)}` : p.v < 8 || p.p > 5 ? `<b>Predicción deficiente.</b> La respiración no cambia lo suficiente el diámetro de la VCI o la PEEP es alta; no confíe en la ΔVCI. ${K(1267)}` : p.v <= 10 ? `<b>Predicción exacta.</b> Con estos ajustes la ΔVCI predice con exactitud la respuesta a líquidos. ${K(1267)}` : `<b>Dentro del rango de la condición previa.</b> Se cumple la condición previa de 8–12 mL/kg; no se ha informado por separado del rendimiento con volúmenes superiores a 10 mL/kg. ${K(1267)}`) };
  });

  /* ---------- 14) perikart mı, plevra mı? ---------- */
  VIZ.kl35b_efuzyon = (el) => {
    const EP = [[34, 196], [52, 226], [100, 250], [170, 262], [238, 256], [286, 250], [336, 250], [378, 236]];
    return SEKIL.sahne(el, { baslik: 'Derrame pericárdico y pleural en el eje largo paraesternal', vb: [640, 400], vbDar: [360, 330], hareket: true,
      secenek: { id: 'd', ad: 'Líquido', liste: [{ d: 'p', ad: 'Derrame pericárdico' }, { d: 'l', ad: 'Derrame pleural izquierdo' }, { d: 'i', ad: 'Ambos a la vez' }, { d: 'y', ad: 'Ninguno' }] },
      ciz: (S, t, p) => {
        const k = kas(faz(t)), per = p.d === 'p' || p.d === 'i', ple = p.d === 'l' || p.d === 'i', ol = S.dar ? 0.7 : 1, Y = yer(S.dar ? 22 : 100, 8, ol);
        const sek = 'M190 6H262L476 236C430 330 330 384 226 384C122 384 22 330 -24 236Z';
        let s = `<defs><clipPath id="kl35b-plax"><path d="${sek}"/></clipPath></defs>` + yol(sek, V('chip'), V('line'), 2);
        let g = '';
        for (let i = 0; i < 4; i++) g += yol(`M${150 - i * 14} ${28 + i * 8}Q226 ${20 + i * 9} ${302 + i * 14} ${28 + i * 8}`, 'none', C('myo'), 3, 'opacity:.35');
        if (!ple) g += yol(yum([[20, 296], [120, 322], [240, 330], [318, 338], [400, 300], [460, 280], [460, 400], [0, 400]], true), C('akc'), 'none', 1, 'opacity:.7');
        if (ple) g += yol(yum([[10, 268], [70, 300], [170, 318], [262, 318], [318, 332], [366, 312], [452, 256], [460, 330], [380, 392], [226, 400], [60, 380]], true), C('sivi'), C('gris'), 2, 'stroke-dasharray:3 4') + yol(yum([[92, 372], [84, 346], [110, 326], [142, 332], [158 + 4 * Math.sin(t * 2), 352], [140, 378]], true), C('akc'), S.renk('clin'), 2);
        if (per) g += yol(yum([[26, 178], [46, 226], [100, 252], [170, 264], [238, 258], [290, 252], [336, 254], [300, 264], [246, 290], [170, 302], [84, 286], [28, 238]], true), C('sivi'), 'none');
        /* kalp */
        const kalin = 1 + 0.25 * k;
        g += yol(yum([[96, 80], [170, 56], [262, 58], [330, 70], [336, 96], [270, 110], [180, 112], [110, 112]], true), C('sag'), C('myo'), 8);
        g += yol(yum([[30, 190], [56, 146], [120, 116], [200, 110], [268, 118], [276, 160], [276, 236], [230, 257], [160, 262], [90, 246], [46, 222]], true), C('myo'), C('kenar'), 1.6);
        const lv = [[58, 190], [86, 156], [140, 138], [210, 134], [272, 140], [276, 178], [274, 220], [220, 236], [160, 240], [100, 226]], ls = [[84, 188], [108, 168], [150, 154], [212, 144], [272, 140], [276, 178], [274, 216], [220, 218], [160, 218], [116, 208]];
        g += yol('M266 118C296 100 316 104 340 106L426 92L432 136L344 146C318 152 296 160 268 152Z', C('sol'), 'none') + yol('M266 118C296 100 316 104 340 106L426 92M432 136L344 146C318 152 296 160 272 158', 'none', C('kenar'), 5);
        g += yol(yum([[280, 168], [326, 158], [376, 166], [392, 200], [376, 234], [326, 244], [280, 232]]), C('sol'), C('kenar'), 5) + yol(yum(arap(lv, ls, k), true), C('sol'), 'none') + yol(yum(arap(lv, ls, k).slice(0, 5)), 'none', C('kenar'), 1.6);
        const o = 1 - kis(k * 5, 0, 1);
        g += yol(`M277 162Q${n1(258 - 8 * o)} ${n1(178 - 8 * o)} ${n1(246 - 18 * o)} ${n1(194 - 28 * o)}M277 230Q262 ${n1(218 + 4 * o)} ${n1(248 + 2 * o)} ${n1(196 + 22 * o)}`, 'none', V('ink'), 3.4) + yol(o > 0.5 ? 'M300 108Q306 124 312 128M300 154Q306 136 312 128' : 'M300 108Q316 112 326 112M300 154Q316 148 326 144', 'none', V('ink'), 2.8);
        /* perikart çizgisi: sıvı varsa dışarı itilir, aortun önünde kalır */
        const pr = per ? [[24, 176], [26, 238], [84, 288], [170, 304], [246, 292], [300, 265], [340, 254], [388, 238]] : EP; g += yol(yum(pr), 'none', V('ink'), 3.2);
        const r0 = 25 + 1.6 * k; g += `<circle cx="318" cy="294" r="${n1(r0)}" style="fill:${C('sol')};stroke:${V('crit')};stroke-width:6"/>`;
        s += `<g clip-path="url(#kl35b-plax)">${g}</g>` + `<rect x="194" y="-6" width="64" height="13" rx="5" style="fill:${C('celik')};stroke:${V('ink')};stroke-width:1.5"/>`;
        let r = Y.g(s);
        [['VD', 212, 92], ['VI', 168, 194], ['Ao', 350, 130], ['AI', 338, 208], ['Aod', 318, 299]].forEach(([a, x, y]) => { r += Y.t(S, x, y, a, { a: 'middle', c: 'b k' }); });
        if (per) r += Y.t(S, 150, 290, 'líquido pericárdico', ak({ a: 'middle', c: 'b k' }));
        if (ple) r += Y.t(S, 250, 362, 'líquido pleural', ak({ a: 'middle', c: 'b k' }));
        if (S.dar) r += S.t(180, 302, 'arriba: pared torácica (anterior) · abajo: posterior', { a: 'middle', c: 'k m' }) + S.t(180, 324, 'Aod: aorta descendente', { a: 'middle', c: 'k m' });
        else r += S.t(40, 26, 'anterior (sonda)', { a: 'middle', c: 'k m' }) + S.ok([[40, 40], [40, 356]], { renk: 'muted', w: 1.6 }) + S.t(40, 380, 'posterior', { a: 'middle', c: 'k m' }) + S.t(536, 340, ['Aod: aorta descendente,', 'referencia'], { c: 'k m' });
        return r;
      },
      metin: (p) => ({ y: `<b>Sin líquido.</b> No hay espacio anecoico detrás del corazón; la aorta descendente (Aod) se ve detrás de la aurícula izquierda. ${K(1268)}`, p: `<b>Derrame pericárdico.</b> El espacio anecoico está delante de la aorta descendente. ${K(1268)}`, l: `<b>Derrame pleural izquierdo.</b> El espacio está detrás de la aorta descendente: derrame pleural izquierdo. ${K(1268)}`, i: `<b>Ambos a la vez.</b> La aorta es la referencia que separa los dos líquidos. ${K(1268)}` }[p.d])
    });
  };
})();
