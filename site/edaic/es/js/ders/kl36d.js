/* Ders 36d: Pediatrik üst ve alt ekstremite blokları — şekiller (K8 C2 s. 830–844) */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const R = (r) => (r.startsWith('url(') ? r : SEKIL.renk(r));
  const V = (n) => `var(--kl36d-${n})`;
  const n1 = (v) => (Math.round(v * 10) / 10).toString();
  const kes = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, u) => a + (b - a) * u;
  const ara = (v, a, b) => kes((v - a) / (b - a), 0, 1);
  const yum = (v, a, b) => { const u = ara(v, a, b); return u * u * (3 - 2 * u); };
  const tr = (v) => (Math.round(v * 100) / 100).toString().replace('.', ',');
  const k8 = (s) => ` [[K8 C2 s. ${s}]]`;
  const rast = (i) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

  /* ---- temel çizim ---- */
  const yol = (d, f = 'none', s = 'none', w = 1.6, o = 1, ek = '') => `<path d="${d}" style="fill:${R(f)};stroke:${R(s)};stroke-width:${w};opacity:${n1(o * 10) / 10};stroke-linejoin:round;stroke-linecap:round;${ek}"/>`;
  const elp = (x, y, a, b, f = 'none', s = 'none', w = 1.6, o = 1, r = 0) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(Math.max(0, a))}" ry="${n1(Math.max(0, b))}" style="fill:${R(f)};stroke:${R(s)};stroke-width:${w};opacity:${o}"${r ? ` transform="rotate(${r} ${n1(x)} ${n1(y)})"` : ''}/>`;
  const dik = (x, y, w, h, f, s = 'none', r = 0, sw = 1.6, o = 1) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0, w))}" height="${n1(Math.max(0, h))}" rx="${r}" style="fill:${R(f)};stroke:${R(s)};stroke-width:${sw};opacity:${o}"/>`;
  const gr = (M, ic, dx = 0, dy = 0) => `<g transform="translate(${n1(M.x + dx)} ${n1(M.y + dy)}) scale(${M.k || 1})">${ic}</g>`;
  const boru = (d, f, k, w, o = 1) => yol(d, 'none', k, w + 2.4, o) + yol(d, 'none', f, w, o) + yol(d, 'none', 'paper', w * 0.22, 0.4 * o);
  const kemik = (d, w = 1.6) => yol(d, V('hueso'), V('kemikk'), w);
  const tel = (d, w, r = V('nervio'), k = V('sinirk'), o = 1) => yol(d, 'none', k, w + 2, o) + yol(d, 'none', r, w, o);
  const capraz = (x, y, r, c = 'crit') => yol(`M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}`, 'none', c, 4.5);
  const kirp = (id, d, ic) => `<clipPath id="kl36d-${id}"><path d="${d}"/></clipPath><g clip-path="url(#kl36d-${id})">${ic}</g>`;
  const desen = (id, c, aci, w = 1, ara2 = 7) => `<pattern id="kl36d-${id}" width="46" height="${ara2}" patternUnits="userSpaceOnUse" patternTransform="rotate(${aci})"><path d="M2 2H25M31 4.8H43" style="stroke:${V(c)};stroke-width:${w};fill:none;opacity:.6;stroke-linecap:round"/></pattern>`;
  const kas = (d, lif, f = V('músculo'), k = V('kask'), w = 1.6) => yol(d, f, k, w) + yol(d, `url(#kl36d-${lif})`);
  /* iğne: kök → uç */
  const igne = (x1, y1, x2, y2, w = 3) => {
    const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, L = Math.hypot(x2 - x1, y2 - y1), h = w / 2;
    return `<g transform="translate(${n1(x1)} ${n1(y1)}) rotate(${n1(a)})">` + yol(`M10 ${-h}H${n1(L - w * 2)}L${n1(L)} ${h}H10Z`, V('metal'), V('metalk'), 0.9)
      + yol(`M-14 -5H2L12 ${-h - 0.8}V${h + 0.8}L2 5H-14Z`, 'clin', 'ink', 1) + dik(-18, -7, 4.5, 14, 'clin', 'ink', 1.4, 1) + '</g>';
  };
  const prob = (x, y, aci, L = 46) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${aci})">` + yol(`M${-L / 2} -6Q${-L / 2} -13 ${-L / 2 + 8} -13H${L / 2 - 8}Q${L / 2} -13 ${L / 2} -6V5H${-L / 2}Z`, V('govde'), V('metalk'), 1.6)
    + dik(-L / 2, 1, L, 6, 'clin', V('metalk'), 2, 1) + yol(`M${-L / 2 + 9} -6H${L / 2 - 9}`, 'none', V('metalk'), 1.2, 0.7) + '</g>';
  /* etiket: M = {x,y,k}; yerel (u,v) → yazı; hedef yerel nokta; o.us ultrason üstü */
  const lab = (S, M, u, v, s, h, o = {}) => {
    const k = M.k || 1, x = M.x + u * k, y = M.y + v * k, a = o.a || 'middle', n = Array.isArray(s) ? s.length : 1;
    const c = o.renk || (o.us ? V('usy') : 'ink');
    let g = '';
    if (h) {
      const hx = M.x + h[0] * k, hy = M.y + h[1] * k, alt = y + (n - 1) * 17;
      const yan = hy > y - 16 && hy < alt + 8;
      const gn = Math.max(...(n > 1 ? s : [String(s)].flat()).map((z) => z.length)) * 6.6 + 4, sl = a === 'start' ? x - 4 : a === 'end' ? x - gn : x - gn / 2, sg = a === 'start' ? x + gn : a === 'end' ? x + 4 : x + gn / 2;
      const p = yan ? [hx < (sl + sg) / 2 ? sl : sg, (y + alt) / 2 - 5] : [x + (a === 'end' ? -14 : a === 'start' ? 14 : 0), hy < y ? y - 14 : alt + 5];
      g = yol(`M${n1(p[0])} ${n1(p[1])}L${n1(hx)} ${n1(hy)}`, 'none', c, 1.2, 0.9) + elp(hx, hy, 2.4, 2.4, c);
    }
    return g + `<g class="${o.us ? 'kl36d-u' : 'kl36d-h'}">${S.t(x, y, s, { a, c: o.c || 'k', renk: c })}</g>`;
  };

  /* ---- ultrason kiti ---- */
  const benekler = {};
  const benek = (w, h) => {
    const id = w + 'x' + h; if (benekler[id]) return benekler[id];
    const d = ['', '', ''];
    for (let i = 0; i < 420; i++) { const x = rast(i) * w, y = rast(i + 900) * h, l = 3 + rast(i + 1800) * 9; d[i % 3] += `M${n1(x)} ${n1(y)}h${n1(l)}`; }
    return (benekler[id] = yol(d[0], 'none', V('usu'), 1.1, 0.75) + yol(d[1], 'none', V('usu'), 1.8, 0.45) + yol(d[2], 'none', V('uslif'), 0.9, 0.8));
  };
  const usPanel = (id, M, w, h, ic, o = {}) => {
    const c = `M10 0H${w - 10}Q${w} 0 ${w} 10V${h - 12}Q${w} ${h} ${w - 12} ${h}H12Q0 ${h} 0 ${h - 12}V10Q0 0 10 0Z`;
    let deri = '';
    for (let i = 0; i < 3; i++) deri += `M0 ${8 + i * 7}Q${w * 0.3} ${5 + i * 8} ${w * 0.55} ${9 + i * 7}T${w} ${7 + i * 8}`;
    return gr(M, yol(`M${w * 0.18} -11H${w * 0.82}Q${w * 0.86} -11 ${w * 0.86} 0H${w * 0.14}Q${w * 0.14} -11 ${w * 0.18} -11Z`, V('govde'), V('metalk'), 1.4)
      + kirp(id + '-us', c, dik(0, 0, w, h, V('usb')) + dik(0, 0, w, 26, V('usu'), 'none', 0, 0, 0.45) + benek(w, h) + yol(deri, 'none', V('usf'), 1.3, 0.5) + desen(id + '-ul', 'uslif', o.aci || 0, 1.2, 8) + ic)
      + yol(c, 'none', V('metalk'), 2));
  };
  const usKenar = (S, M, w, h, sol = 'Lateral', sag = 'Medial') => lab(S, M, 9 / M.k, h - 9 / M.k, sol, null, { us: 1, a: 'start', c: 'b k' }) + lab(S, M, w - 9 / M.k, h - 9 / M.k, sag, null, { us: 1, a: 'end', c: 'b k' });
  const usKas = (id, d) => yol(d, V('usk'), V('usf'), 1.7) + yol(d, `url(#kl36d-${id}-ul)`);
  const usArter = (x, y, r, t) => { const q = r * (1 + 0.06 * Math.max(0, Math.sin(t * 6.5))); return yol(`M${x - q * 0.8} ${y + q}L${x - q * 0.7} ${y + q + 34}H${x + q * 0.7}L${x + q * 0.8} ${y + q}Z`, V('usu'), 'none', 0, 0.35) + elp(x, y, q, q, V('usb'), V('usa'), 2.6); };
  const usVen = (x, y, a, b) => elp(x, y, a, b, V('usb'), V('usv'), 2.2);
  const usSinir = (x, y, a, b, uy = 0, r = 0) => {
    const c = uy ? V('usil') : V('uss'); let s = '';
    const N = a > 12 ? [[0, 0], [0.5, 0.05], [-0.5, -0.05], [0.25, 0.5], [-0.27, 0.48], [0.24, -0.5], [-0.28, -0.5], [0.72, -0.38], [-0.74, 0.4]] : [[0, 0.05], [0.5, 0.1], [-0.5, -0.05], [0.12, 0.55], [-0.05, -0.55]];
    N.forEach(([p, q]) => { s += elp(x + p * a, y + q * b, Math.min(a, 14) * 0.19, Math.min(b, 12) * 0.2, V('usb')); });
    return `<g${r ? ` transform="rotate(${r} ${n1(x)} ${n1(y)})"` : ''}>` + elp(x, y, a, b, c, V('usf'), 1.6) + s + '</g>';
  };
  const usKemik = (d, golge) => yol(golge, V('usb'), 'none', 0, 0.92) + yol(d, 'none', V('usf'), 8, 0.35) + yol(d, 'none', V('usig'), 4);
  const usPlevra = (x1, y1, x2, y2, h, t, deg) => {
    const c = deg ? V('uscrit') : V('usig'); let a = '';
    for (let i = 1; i < 4; i++) a += `M${x1 + 4} ${y1 + i * 15}L${x2} ${y2 + i * 15}`;
    const ky = 4 * Math.sin(t * 1.6);
    return yol(`M${x1} ${y1}L${x2} ${y2}V${h}H${x1}Z`, V('usu'), 'none', 0, 0.55) + yol(a, 'none', V('usf'), 1.3, 0.35) + yol(`M${x1} ${y1}L${x2} ${y2}`, 'none', c, deg ? 5 : 3.4)
      + yol(`M${x1 + 6} ${y1 + 6}L${x2} ${y2 + 6}`, 'none', c, 2.6, 0.8, `stroke-dasharray:7 8;stroke-dashoffset:${n1(ky)}`);
  };
  const usIgne = (x1, y1, x2, y2) => { const dx = -(y2 - y1), dy = x2 - x1, L = Math.hypot(dx, dy) || 1; return [6, 11].map((q, i) => yol(`M${n1(x1 + dx / L * q)} ${n1(y1 + dy / L * q)}L${n1(x2 + dx / L * q)} ${n1(y2 + dy / L * q)}`, 'none', V('usig'), 1, 0.25 - i * 0.1)).join('') + yol(`M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}`, 'none', V('usig'), 3.2) + elp(x2, y2, 3.6, 3.6, V('usig'), V('clin'), 0); };
  const halka = (x, y, r, u, w = 10, bas = 200, c = V('usil')) => {
    if (u <= 0.01) return ''; const top = Math.min(359.5, u * 360), p = (g) => [x + r * Math.cos(g * Math.PI / 180), y + r * Math.sin(g * Math.PI / 180)], a = p(bas), b = p(bas - top);
    return yol(`M${n1(a[0])} ${n1(a[1])}A${n1(r)} ${n1(r)} 0 ${top > 180 ? 1 : 0} 0 ${n1(b[0])} ${n1(b[1])}`, 'none', c, w, 0.62);
  };
  const salkim = (x, y, boya) => [[-15, -6], [0, -13], [14, -8], [-9, 7], [6, 4], [17, 8], [-1, 18]].map(([a, b], i) => elp(x + a, y + b, 7.4 - (i % 3) * 0.7, 7 - (i % 2) * 0.6, boya ? V('usk') : V('usb'), boya ? V('usil') : V('uss'), 2.4)).join('');

  /* ---- omuz kuşağı: sağ omuz önden (solda lateral), yerel 240 × 240 ---- */
  const PLX = [[188, 14], [178, 42], [157, 79], [139, 110], [104, 150], [68, 196], [52, 240]];
  const omuz = (id, o = {}) => {
    const ap = o.apex ?? 70;
    let s = desen(id + '-lf', 'lif', o.aci ?? 68)
      + yol('M236 6C214 10 196 2 186 0C183 26 176 42 150 50C112 58 60 46 32 62C6 78 2 120 4 160L6 240H236Z', V('piel'), V('derik'), 1.8);
    s += kas('M192 6C196 34 178 66 165 88L150 86C156 60 168 34 176 8Z', id + '-lf') + kas('M214 10C214 44 198 70 184 88L172 84C184 60 194 36 199 8Z', id + '-lf');
    s += yol(`M128 240C136 206 148 176 154 ${ap + 60}C154 ${ap + 22} 170 ${ap} 190 ${ap}C210 ${ap} 224 ${ap + 22} 226 ${ap + 60}V240Z`, V('ciger'), o.deg ? 'crit' : V('cigerk'), o.deg ? 4.5 : 2.4);
    s += [0, 1, 2].map((i) => boru(`M236 ${132 + i * 36}C200 ${150 + i * 36} 160 ${150 + i * 34} ${140 - i * 8} ${122 + i * 36}`, V('hueso'), V('kemikk'), 7, 0.9)).join('');
    s += boru('M232 112C206 124 168 116 160 98C158 88 166 80 178 78', V('hueso'), V('kemikk'), 9);
    s += kemik('M22 92C34 84 58 88 62 108C64 124 54 132 48 144C44 176 42 208 42 240H20C22 204 20 172 16 142C8 126 10 102 22 92Z') + kemik('M60 92C70 88 86 92 90 104C92 112 84 115 80 108C76 103 70 106 60 106Z');
    s += boru('M232 130C200 118 170 112 152 122C122 138 92 190 78 240', V('ven'), V('metalk'), 9) + boru('M228 104C204 88 178 84 160 100C130 124 88 172 66 240', V('arteria'), V('metalk'), 8.5);
    s += [0, 4.5, 9].map((d) => tel('M' + PLX.map(([x, y]) => `${x - d * 0.8} ${y + d * 0.5}`).join('L'), 2.6)).join('');
    if (o.arka) s += o.arka;
    s += kemik('M224 84C200 80 178 100 146 99C116 98 96 64 46 62C36 62 34 74 44 76C88 80 112 112 146 113C180 114 200 96 222 100C232 100 232 86 224 84Z', 1.8);
    if (o.prob) s += prob(...o.prob);
    return s + (o.on || '');
  };

  /* ================= 1. plevra ================= */
  const plEnter = [104, 48], plSon = [190, 108];
  const plDeg = (ap) => { for (let u = 0; u <= 1; u += 0.005) { const x = lerp(plEnter[0], plSon[0], u), y = lerp(plEnter[1], plSon[1], u); if (((x - 190) / 36) ** 2 + ((y - ap - 60) / 60) ** 2 <= 1) return u; } return 1; };
  const PLD = { bebek: 40, buyuk: 84 };
  const plDur = (p) => { const u = p.d / 100, d = plDeg(PLD[p.s]); return { u, deg: u >= d, pl: u >= 0.5 && u <= 0.63 && u < d }; };
  VIZ.kl36d_plevra = (el) => SEKIL.sahne(el, {
    baslik: 'Relación entre el vértice pulmonar y la clavícula', vb: [640, 350], vbDar: [360, 420],
    secenek: { id: 's', ad: 'Edad', liste: [{ d: 'bebek', ad: 'Lactante' }, { d: 'buyuk', ad: 'Adulto' }] },
    param: [{ id: 'd', ad: 'Avance (esquema)', min: 0, max: 100, adim: 1, deger: 30 }],
    ciz: (S, t, p) => {
      const M = S.dar ? { x: 12, y: 62, k: 1.4 } : { x: 134, y: 6, k: 1.42 }, ap = PLD[p.s], q = plDur(p);
      const tx = lerp(plEnter[0], plSon[0], q.u), ty = lerp(plEnter[1], plSon[1], q.u);
      let on = yol('M116 94H238', 'none', 'ink', 2, 1, 'stroke-dasharray:6 5');
      if (q.deg) on += yol(`M160 ${ap + 36}C166 ${ap + 12} 178 ${ap + 3} 190 ${ap + 3}C204 ${ap + 3} 214 ${ap + 14} 219 ${ap + 36}C212 ${ap + 22} 202 ${ap + 15} 190 ${ap + 15}C178 ${ap + 15} 168 ${ap + 22} 160 ${ap + 36}Z`, 'paper', 'crit', 1.6, 0.95);
      on += igne(plEnter[0] - 44 + (tx - plEnter[0]), plEnter[1] - 30.7 + (ty - plEnter[1]), tx, ty, 3);
      let s = gr(M, omuz('plv', { apex: ap, deg: q.deg, on }));
      if (S.dar) {
        s += lab(S, M, 40, -28, 'Músculos escalenos', [182, 22]) + lab(S, M, 168, -28, 'Vértice pulmonar', [196, ap + 8]);
        s += lab(S, M, 60, 226, 'Vasos axilares', [96, 188]) + lab(S, M, 190, 198, ['Clavícula–', '1.ª costilla', '(plano)'], [228, 94]) + lab(S, M, 44, 30, ['Plexo', 'braquial'], [152, 88], { a: 'middle' });
      } else {
        s += lab(S, M, 252, 22, 'Músculos escalenos', [206, 30], { a: 'start' }) + lab(S, M, 252, ap + (ap > 60 ? -20 : 16), 'Vértice pulmonar', [200, ap + 8], { a: 'start' }) + lab(S, M, 252, 98, ['Clavícula–', '1.ª costilla (plano)'], [238, 94], { a: 'start' });
        s += lab(S, M, 252, 150, '1.ª costilla', [214, 119], { a: 'start' }) + lab(S, M, -6, 196, ['Arteria y vena', 'subclavias–axilares'], [94, 184], { a: 'end' }) + lab(S, M, -6, 26, 'Plexo braquial', [176, 48], { a: 'end' }) + lab(S, M, -6, 66, 'Clavícula', [58, 69], { a: 'end' });
      }
      const rx = S.dar ? 180 : 70, ry = S.dar ? 408 : 330;
      if (q.deg) s += S.rozet(rx, ry, 'Pleura perforada', { dolgu: 'crit-soft', renk: 'crit' }); else if (q.pl) s += S.rozet(rx, ry, 'Cerca del plexo', { dolgu: 'ok-soft', renk: 'ok' });
      return s;
    },
    metin: (p) => {
      const q = plDur(p);
      if (q.deg) return `<b>Entrada en la pleura:</b> no avance sin ver la punta.${k8(830)}`;
      return p.s === 'bebek' ? `<b>Lactante.</b> La pleura apical penetra en el cuello; los vasos subclavios y la parte inferior del plexo son adyacentes a ella. En cualquier entrada periclavicular puede puncionarse la pleura.${k8(830)}` : `<b>Adulto.</b> El vértice está cerca del plano; esta diferencia es el punto anatómico más importante de la práctica pediátrica.${k8(830)}`;
    }
  });

  /* ================= 2. düzey: pleksus ================= */
  const DY = { C5: [0, 44], C6: [0, 92], C7: [0, 150], C8: [0, 206], T1: [0, 254], u: [1, 68], o: [1, 150], a: [1, 230], u1: [2, 50], u2: [2, 92], o1: [2, 130], o2: [2, 164], a2: [2, 206], a1: [2, 246], L: [3, 76], P: [3, 150], M: [3, 228], mk: [4, 38], ak: [4, 96], ra: [4, 152], me: [4, 208], ul: [4, 264] };
  const KEN = ['P-ak', 'P-ra', 'u2-P', 'o2-P', 'a2-P', 'u-u2', 'o-o2', 'a-a2', 'L-mk', 'L-me', 'M-me', 'M-ul', 'u1-L', 'o1-L', 'a1-M', 'u-u1', 'o-o1', 'a-a1', 'C5-u', 'C6-u', 'C7-o', 'C8-a', 'T1-a'];
  const YOLLAR = [['C5', 'u', 'u1', 'L', 'mk'], ['C6', 'u', 'u2', 'P', 'ak'], ['C7', 'o', 'o2', 'P', 'ra'], ['C6', 'u', 'u1', 'L', 'me'], ['T1', 'a', 'a1', 'M', 'me'], ['C8', 'a', 'a1', 'M', 'ul']];
  const BLOK = {
    aks: { ad: 'Axilar', kol: 3.62, r: [0.2, 84], cy: 208, b: ['P-ra', 'L-me', 'M-me', 'M-ul'], w: ['L-mk'], m: `<b>Axilar, inyección única.</b> En el 50% de los casos no se alcanza el nervio musculocutáneo.${k8(835)} Para el dolor del torniquete se necesita una inyección subcutánea sobre el nervio intercostobraquial.${k8(836)}` },
    par: { ad: 'Paraescalénico', kol: 0.94, r: [0.3, 104], cy: 136, w: ['a-a1', 'a1-M', 'M-me', 'M-ul'], m: `<b>Paraescalénico.</b> El nervio cubital o la raíz medial del nervio mediano pueden no quedar completamente bloqueados.${k8(833)}` },
    sup: { ad: 'Supraclavicular', kol: 1.45, r: [0.34, 122], cy: 148, w: [], m: `<b>Supraclavicular.</b> Aquí los troncos están más juntos.${k8(833)}` },
    inf: { ad: 'Infraclavicular', kol: 3, r: [0.28, 112], cy: 150, w: [], m: `<b>Infraclavicular paracoracoideo.</b> Bloquea todo el miembro superior.${k8(831)}` }
  };
  VIZ.kl36d_duzey = (el) => SEKIL.sahne(el, {
    baslik: 'Nivel de inyección en el plexo braquial', vb: [640, 350], vbDar: [360, 350], hareket: true,
    secenek: { id: 's', ad: 'Nivel de inyección', liste: Object.entries(BLOK).map(([d, b]) => ({ d, ad: b.ad })) },
    ciz: (S, t, p) => {
      const K = S.dar ? [34, 92, 148, 202, 262] : [56, 180, 280, 380, 506], B = BLOK[p.s];
      const X = (c) => { const i = kes(Math.floor(c), 0, 3); return lerp(K[i], K[i + 1], c - i); };
      const N = (a) => [K[DY[a][0]], DY[a][1] + 16];
      const egri = (a, b) => { const [x1, y1] = N(a), [x2, y2] = N(b), m = (x1 + x2) / 2; return `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`; };
      const nok = (a, b, u) => { const [x1, y1] = N(a), [x2, y2] = N(b), m = (x1 + x2) / 2, v = 1 - u; return [v * v * v * x1 + 3 * v * v * u * m + 3 * v * u * u * m + u * u * u * x2, (v * v * v + 3 * v * v * u) * y1 + (3 * v * u * u + u * u * u) * y2]; };
      const w = S.dar ? 7 : 9, kal = { C5: 1, C6: 1, C7: 1.15, C8: 1, T1: 0.85, 'L-me': 0.75, 'M-me': 0.75 };
      let s = '', ust = '';
      KEN.forEach((e) => {
        const [a, b] = e.split('-'), wd = w * (kal[e] || kal[a] || 1), sonra = DY[b][0] > B.kol;
        const d = B.w.includes(e) ? 'w' : (B.b ? B.b.includes(e) : sonra) ? 'b' : 'n';
        s += tel(egri(a, b), wd);
        if (d !== 'n') {
          const bx = DY[a][0] >= B.kol ? -20 : X(B.kol);
          ust += `<g clip-path="url(#kl36d-dz-${p.s})">${yol(egri(a, b), 'none', d === 'b' ? 'clin' : 'warn', wd, d === 'w' ? 0.6 + 0.4 * Math.sin(t * 4) : 1)}</g>`; void bx;
        }
      });
      s = `<clipPath id="kl36d-dz-${p.s}"><rect x="${n1(X(B.kol))}" y="0" width="640" height="350"/></clipPath>` + s + ust;
      ['u', 'o', 'a', 'L', 'P', 'M'].forEach((a) => { const [x, y] = N(a); s += elp(x, y, w * 0.95, w * 0.72, V('nervio'), V('sinirk'), 1.2) + (DY[a][0] > B.kol ? elp(x, y, w * 0.95, w * 0.72, B.w.includes('a1-M') && a === 'M' ? 'warn' : 'clin', 'ink', 1) : ''); });
      const ib = S.dar ? `M${K[3] - 20} 318C${K[3] + 10} 318 ${K[4] - 30} 324 ${K[4]} 324` : `M${K[3] - 30} 318C${K[3] + 20} 318 ${K[4] - 50} 324 ${K[4]} 324`;
      s += tel(ib, w * 0.6);
      const cx = X(B.kol), rx = (K[3] - K[1]) / 2 * B.r[0] * 1.6 + 8, ry = B.r[1] * (1 + 0.02 * Math.sin(t * 2));
      s += elp(cx, B.cy + 16, rx, ry, 'clin', 'clin', 1.5, 0.3) + elp(cx - rx * 0.15, B.cy + 10, rx * 0.62, ry * 0.72, 'clin', 'none', 0, 0.25);
      YOLLAR.forEach((Y, i) => {
        const son = `${Y[3]}-${Y[4]}`, tut = B.w.includes(son) ? 0 : B.b ? B.b.includes(son) : 1, P = [];
        for (let j = 0; j < 4; j++) for (let q = 0; q < 8; q++) P.push(nok(Y[j], Y[j + 1], q / 8)); P.push(N(Y[4]));
        const Q = tut ? P.filter((z) => z[0] <= cx - 4) : P;
        if (Q.length > 1) s += S.akis(Q, t + i * 0.37, { renk: 'ink', n: tut ? 2 : 3, hiz: tut ? 0.5 : 0.28, r: 3 });
      });
      ['C5', 'C6', 'C7', 'C8', 'T1'].forEach((a) => { const [x, y] = N(a); s += lab(S, { x: 0, y: 0, k: 1 }, x - 10, y + 5, a, null, { a: 'end', c: 'b k' }); });
      const ad = S.dar ? { mk: ['Musculo-', 'cutáneo'], ak: 'Axilar', ra: 'Radial', me: 'Mediano', ul: 'Cubital' } : { mk: 'Musculocutáneo', ak: 'Axilar', ra: 'Radial', me: 'Mediano', ul: 'Cubital' };
      const G = { x: 0, y: 0, k: 1 };
      Object.entries(ad).forEach(([a, z]) => { const [x, y] = N(a), ek = B.w.some((e) => e.endsWith('-' + a)); s += lab(S, G, x + 9, y + (Array.isArray(z) ? -3 : 5), z, null, { a: 'start', c: 'b k', renk: ek ? 'warn' : 'ink' }); });
      if (p.s === 'aks') s += S.rozet(S.dar ? 238 : 464, S.dar ? 22 : 26, '50%', { dolgu: 'warn-soft', renk: 'warn' });
      s += lab(S, G, K[4] + 9, S.dar ? 320 : 329, S.dar ? ['Intercosto-', 'braquial'] : 'Intercostobraquial', null, { a: 'start' });
      ['Raíz', 'Tronco', 'División', 'Cordón'].forEach((z, i) => { s += lab(S, G, K[i] + (i ? 0 : 4), i === 3 && S.dar ? 304 : 304, z, null, { c: 'k m', renk: 'muted' }); });
      return s;
    },
    metin: (p) => BLOK[p.s].m
  });

  /* ================= 3, 6, 14. resimler ================= */
  VIZ.kl36d_boyun = (el) => SEKIL.cizim(el, {
    baslik: 'Referencias en el cuello y bajo la clavícula', giris: `Toque un número o un nombre; el 3 y el 4 muestran las proyecciones de entrada y el 5, el punto medio de la clavícula.${k8('832–834')}`,
    gorunumler: [{ ad: 'Frontal', resim: '../img/klinik/36d-boyun.webp', en: 1024, boy: 1024, kirp: [106, 110, 752, 721], noktalar: [
      { x: 644, y: 351, ad: 'Cartílago cricoides', metin: `Indica el nivel de C6. A esta altura también se coloca la sonda en un plano transversal oblicuo.${k8(832)}` },
      { x: 551, y: 382, ad: 'Esternocleidomastoideo', metin: `La aguja interescalénica entra justo detrás de su borde lateral.${k8(832)}` },
      { x: 429, y: 351, ad: 'Entrada interescalénica (tubérculo de Chassaignac)', metin: `Proyección cutánea de la apófisis transversa de C6. La dirección clásica es de 80° respecto a la piel, hacia el punto medio de la clavícula, dorsal y ligeramente caudal; la de Borgeat se dirige lateralmente.${k8(832)}` },
      { x: 365, y: 461, ad: 'Entrada paraescalénica', metin: `Unión del tercio inferior y los dos tercios superiores de la línea que une el punto medio de la clavícula con C6. Está lejos de la pleura y de los grandes vasos.${k8(832)}` },
      { x: 333, y: 516, ad: 'Punto medio de la clavícula', metin: `En el abordaje medioclavicular vertical, contraindicado en niños, la aguja entra perpendicularmente justo por debajo. El abordaje anterolateral entra 1 cm por debajo, inclinado hacia lateral.${k8(834)}` },
      { x: 222, y: 578, ad: 'Apófisis coracoides', metin: `La entrada paracoracoidea medial está 1–2 cm caudal y medial a este punto, según la edad.${k8(834)}` },
      { x: 139, y: 672, ad: 'Surco deltopectoral', metin: `Su extremo caudal indica el punto de la entrada paracoracoidea medial; la aguja anterolateral avanza a la altura de este surco.${k8(834)}` },
      { x: 313, y: 484, ad: 'Vértice pulmonar', metin: `En el lactante se extiende hacia el cuello; corre riesgo de punción en el abordaje periclavicular.${k8(830)}` }
    ] }]
  });
  VIZ.kl36d_el = (el) => SEKIL.cizim(el, {
    baslik: 'Exploración motora con tres signos de la mano', giris: `Toque un número o un nombre.${k8(833)}`,
    gorunumler: [{ ad: 'Signos de la mano', resim: '../img/klinik/36d-el.webp', en: 1024, boy: 683, noktalar: [
      { x: 195, y: 132, ad: 'Pulgar arriba: radial', metin: `Al levantar el pulgar se evalúa la función motora del nervio radial.${k8(833)}` },
      { x: 630, y: 224, ad: '«O»: mediano', metin: `Formar un anillo con el pulgar y el índice permite evaluar el nervio mediano.${k8(833)}` },
      { x: 824, y: 129, ad: 'Tijera: cubital', metin: `Abrir los dedos segundo y tercero como una tijera permite evaluar el nervio cubital.${k8(833)}` }
    ] }]
  });
  VIZ.kl36d_siyatik = (el) => SEKIL.cizim(el, {
    baslik: 'Referencias óseas para el bloqueo ciático subglúteo', giris: `Está viendo la pelvis desde atrás. Busque el punto medio entre las dos referencias óseas.${k8(842)}`,
    gorunumler: [{ ad: 'Posterior', resim: '../img/klinik/36d-siyatik.webp', en: 1024, boy: 1024, noktalar: [
      { x: 679, y: 632, ad: 'Tuberosidad isquiática', metin: `Extremo medial de la línea de entrada.${k8(842)}` },
      { x: 921, y: 496, ad: 'Trocánter mayor', metin: `Extremo lateral de la línea de entrada.${k8(842)}` },
      { x: 800, y: 564, ad: 'Proyección del punto de entrada respecto a las referencias óseas', metin: `Punto medio de la línea que une los dos huesos. Aguja perpendicular a la piel, hacia el fémur; hasta que se contraiga el pie.${k8(842)}` },
      { x: 714, y: 417, ad: 'Nervio ciático', metin: `Aquí es superficial, en un surco palpable; sale en la misma vaina que el nervio cutáneo posterior del muslo.${k8(842)}` }
    ] }]
  });

  VIZ.kl36d_pozisyon = (el) => SEKIL.sahne(el, {
    baslik: 'Decúbito supino en el bloqueo subglúteo', vb: [360, 210],
    ciz: (S) => {
      const M = { x: 0, y: 0, k: 1 };
      return dik(12, 182, 336, 9, V('govde'), V('metalk'), 3)
        + boru('M126 162H306L311 128', V('govde'), V('metalk'), 25)
        + yol('M16 128H104Q124 128 124 108V56Q124 32 147 32H260L267 12Q271 4 284 9L281 62Q279 69 266 69H166V155Q166 182 137 182H16', V('piel'), V('derik'), 2)
        + boru('M38 155H145V50H261', V('hueso'), V('kemikk'), 9)
        + elp(145, 155, 10, 10, V('hueso'), V('kemikk'))
        + elp(145, 50, 9, 9, V('hueso'), V('kemikk'))
        + yol('M122 155V132H145M145 74H169V50', 'none', 'clin', 3)
        + tel('M147 171Q158 171 159 156V80', 3)
        + igne(225, 143, 164, 143)
        + lab(S,M,83,115,'Cadera 90°',[122,132])
        + lab(S,M,221,94,'Rodilla 90°',[169,74])
        + lab(S,M,274,123,'Aguja',[207,143]);
    },
    metin: () => `El niño pequeño se coloca en decúbito supino. Cadera y rodilla flexionadas 90°. La aguja entra perpendicular a la piel, hacia el fémur.${k8(842)}`
  });

  /* ================= 4. seğirme ================= */
  const bolge = (x) => (x < -35 ? 0 : x > 35 ? 2 : 1);
  VIZ.kl36d_segirme = (el) => SEKIL.sahne(el, {
    baslik: 'La contracción muscular indica dónde está la punta de la aguja', vb: [640, 350], vbDar: [360, 440], hareket: true,
    param: [{ id: 'x', ad: 'Punta (anterior ↔ posterior)', min: -100, max: 100, adim: 5, deger: 0 }],
    ciz: (S, t, p) => {
      const b = bolge(p.x), M = S.dar ? { x: 4, y: 14, k: 1.03 } : { x: 6, y: 12, k: 1.14 };
      const u = p.x / 100, T = u < 0 ? [lerp(136, 160, -u), lerp(160, 110, -u)] : [lerp(136, 106, u), lerp(160, 262, u)];
      const tit = Math.sin(t * 9) > 0.1 ? 1 : 0;
      const D = 'M330 14C210 4 92 34 46 96C18 138 14 208 52 258C84 292 180 298 330 296Z';
      let s = desen('sg-a', 'lif', 20) + desen('sg-b', 'lif', -16) + yol(D, V('piel'), V('derik'), 2) + yol('M330 26C214 16 104 44 60 102C32 142 28 204 62 250C92 282 184 286 330 284Z', V('yag'), V('derik'), 0.8);
      s += kas('M66 124C82 82 138 46 206 46C222 48 218 62 200 68C152 76 106 102 84 138C74 148 62 140 66 124Z', 'sg-b');
      s += kas('M46 206C70 250 150 276 330 270V284C190 288 96 282 62 250C48 236 42 216 46 206Z', 'sg-a') + kas('M112 248C150 222 226 226 330 240V264C220 268 150 266 112 248Z', 'sg-a');
      s += kas('M140 148C146 124 176 110 206 118C224 124 226 146 214 158C198 170 158 164 140 148Z', 'sg-b') + kas('M110 200C124 182 170 190 210 200C226 206 226 226 210 230C176 238 128 234 110 200Z', 'sg-a');
      s += kemik('M236 168C228 156 240 148 252 154C262 138 300 134 330 138V214C306 222 268 222 252 204C236 204 222 190 236 168Z');
      s += yol('M286 52C300 38 330 38 330 40V108C302 110 284 92 286 52Z', V('govde'), V('metalk'), 5) + yol('M262 60C272 54 284 70 282 100C276 118 262 112 258 96C256 82 256 66 262 60Z', V('músculo'), V('kask'), 1.4);
      s += elp(240, 104, 15, 15, V('arteria'), 'ink', 1.5) + elp(235, 99, 6, 5, 'paper', 'none', 0, 0.3) + elp(212, 88, 19, 11, V('ven'), 'ink', 1.5, 1, -18);
      const sn = (x, y, r, yan) => elp(x, y, r + (yan ? 5 * tit : 0), r * 0.9 + (yan ? 5 * tit : 0), yan ? 'clin' : 'none', 'none', 0, 0.35) + elp(x, y, r, r * 0.88, V('nervio'), V('sinirk'), 1.8) + [[-0.4, -0.2], [0.35, -0.35], [0.05, 0.4]].map(([a, c]) => elp(x + a * r, y + c * r, r * 0.22, r * 0.22, V('sinirk'), 'none', 0, 0.55)).join('');
      s += sn(152, 170, 10, b === 1) + sn(182, 177, 11, b === 1) + sn(212, 182, 11, b === 1) + sn(170, 108, 5.5, b === 0);
      s += igne(T[0] - 88, T[1] - 9, T[0], T[1], 3.4);
      if (b === 1) s += elp(T[0] + 3, T[1], 5 + 3 * tit, 5 + 3 * tit, 'clin', 'none', 0, 0.5);
      let g = gr(M, s);
      g += lab(S, M, 112, 26, 'Esternocleidomastoideo', [120, 84], { c: 'k' }) + lab(S, M, 264, 24, 'Carótida', [242, 98]) + lab(S, M, 190, 150, 'Escaleno anterior', null) + lab(S, M, 170, 218, 'Escaleno medio', null) + lab(S, M, 256, 186, 'C5–C7', [214, 182], { a: 'start', c: 'b k' }) + lab(S, M, 250, 136, 'Frénico', [174, 110], { a: 'start' }) + lab(S, M, 230, 280, 'Trapecio', null);
      /* seğiren kaslar */
      const J = (i) => (b === i ? tit * 3 : 0), C = (i) => (b === i ? 'clin' : V('kask')), W = (i) => (b === i ? 3.4 : 1.6);
      const dy = J(0) * 3;
      const I = [
        yol('M112 8C92 8 72 34 66 70C88 60 108 62 114 74C118 50 118 26 112 8ZM130 8C150 8 170 34 176 70C154 60 134 62 128 74C124 50 124 26 130 8Z', V('ciger'), V('cigerk'), 1.6) + kas(`M54 ${90 + dy}C62 ${66 + dy} 108 ${60 + dy} 121 ${78 + dy}C134 ${62 + dy} 180 ${66 + dy} 188 ${90 + dy}C172 ${78 + dy} 136 ${76 + dy} 121 ${90 + dy}C106 ${76 + dy} 70 ${78 + dy} 54 ${90 + dy}Z`, 'sg-a', V('músculo'), C(0), W(0)),
        kemik('M42 46C36 32 52 24 62 34C100 44 160 44 200 38C212 36 218 56 204 58C160 54 100 56 62 60C50 66 40 58 42 46Z') + kas(`M72 36C96 ${14 - J(1) * 2} 156 ${12 - J(1) * 2} 202 40C160 44 110 46 72 36Z`, 'sg-b', V('músculo'), C(1), W(1)) + kas(`M66 60C104 ${82 + J(1)} 160 ${82 + J(1)} 206 58C160 54 104 56 66 60Z`, 'sg-a', V('músculo'), C(1), W(1)) + kas(`M30 56C24 24 50 ${10 - J(1)} 74 20C96 28 106 40 112 50C84 46 60 50 30 56Z`, 'sg-b', V('músculo'), C(1), W(1)),
        kas(`M112 4H130C134 22 ${168 + J(2)} ${30 - J(2) * 2} 206 ${36 - J(2) * 2}C180 48 146 66 121 94C96 66 62 48 36 ${36 - J(2) * 2}C${74 - J(2)} ${30 - J(2) * 2} 108 22 112 4Z`, 'sg-a', V('músculo'), C(2), W(2)) + [10, 22, 34, 46, 58, 70].map((y) => kemik(`M117 ${y}H125L123 ${y + 8}H119Z`, 1)).join('') + yol('M206 36L178 42M36 36L64 42', 'none', V('kemikk'), 4)
      ];
      const ad = ['Diafragma', S.dar ? 'Deltoides, bíceps, tríceps' : 'Deltoides, bíceps, tríceps', 'Trapecio'];
      I.forEach((z, i) => {
        const m = S.dar ? { x: 4 + i * 119, y: 336, k: 0.47 } : { x: 408, y: 6 + i * 116, k: 0.92 };
        g += `<g style="opacity:${b === i ? 1 : 0.5}">${gr(m, z)}</g>`;
        const et = S.dar && i === 1 ? ['Deltoides, bíceps,', 'tríceps'] : ad[i];
        g += lab(S, m, 121, S.dar ? 130 : 112, et, null, { c: b === i ? 'b k' : 'k', renk: b === i ? 'clin' : 'muted' });
      });
      return g;
    },
    metin: (p) => [`<b>El diafragma se contrae:</b> estimulación frénica, punta demasiado anterior.${k8(832)}`, `<b>Punta cerca del plexo.</b> Basta con que se contraiga el bíceps, el tríceps o el deltoides.${k8(832)}`, `<b>El trapecio se contrae:</b> punta demasiado posterior.${k8(832)}`][bolge(p.x)]
  });

  /* ================= 5. supraklaviküler ================= */
  const usYer = (S, h = 300) => (S.dar ? { M: { x: 4, y: 14, k: 1.03 }, I: { x: 76, y: 14 + h * 1.03 + 14, k: 0.86 } } : { M: { x: 228, y: 16, k: 1.19 }, I: { x: 0, y: 70, k: 0.9 } });
  VIZ.kl36d_supra = (el) => SEKIL.sahne(el, {
    baslik: 'Bloqueo supraclavicular: el ángulo como objetivo', vb: [640, 382], vbDar: [360, 548], hareket: true,
    secenek: { id: 's', ad: 'Doppler', liste: [{ d: 'k', ad: 'Doppler desactivado' }, { d: 'a', ad: 'Doppler activado' }] },
    param: [{ id: 'g', ad: 'Avanzar la aguja', min: 0, max: 100, adim: 1, deger: 45 }],
    ciz: (S, t, p) => {
      const { M, I } = usYer(S), g = p.g, x = g <= 80 ? g * 2.9 : g <= 85 ? lerp(232, 269, (g - 80) / 5) : lerp(269, 300, (g - 85) / 15);
      const Y = (a) => 106 + a * 0.41, il = yum(g, 72, 80), deg = Y(x) >= 220 - (x - 240) * 12 / 102, kal = il * 12;
      let s = usKas('sup', 'M0 38C80 30 180 34 250 46C262 56 250 70 230 74C150 78 60 76 0 70Z') + usKas('sup', 'M0 120C40 124 92 160 112 206C92 232 40 240 0 238Z');
      s += usPlevra(240, 220, 342, 208, 300, t, deg);
      s += usKemik('M118 232C138 210 168 204 190 206C212 206 230 212 240 222', 'M116 234C138 210 168 206 190 208C212 208 230 214 242 224L250 300H106Z');
      if (il > 0) s += yol(`M${206 - 12 * il} 198C${196 - 70 * il} ${206 - 4 * il} ${176 - 66 * il} ${190 - 22 * il} ${186 - 44 * il} ${186 - 16 * il}C${190 - 10 * il} ${184 - 14 * il} ${204} ${184 - 8 * il} ${214} 190C238 201 232 204 ${206 - 12 * il} 198Z`, V('usil'), V('usil'), 1, 0.66);
      s += salkim(164, 136 - kal, il > 0.6) + usArter(240, 158, 27, t) + usArter(208, 100, 8, t);
      if (p.s === 'a') {
        const q = 0.65 + 0.35 * Math.max(0, Math.sin(t * 6.5));
        s += elp(240, 158, 24, 24, V('uscrit'), 'none', 0, q) + elp(247, 163, 11, 9, V('uswarn'), 'none', 0, q * 0.8) + elp(208, 100, 7, 7, V('uscrit'), 'none', 0, q) + yol('M128 62H290V200H128Z', 'none', V('uswarn'), 1.5, 1, 'stroke-dasharray:5 5');
      }
      s += usIgne(-6, Y(-6), Math.max(4, x), Y(Math.max(4, x)));
      let o = usPanel('sup', M, 340, 300, s) + usKenar(S, M, 340, 300);
      o += lab(S, M, 96, 92, ['Plexo', 'braquial'], [149, 130 - kal], { us: 1 }) + lab(S, M, 298, 112, ['Arteria', 'subclavia'], [262, 148], { us: 1 }) + lab(S, M, 180, 246, '1.ª costilla', [180, 210], { us: 1 }) + lab(S, M, 304, 196, 'Pleura', [306, 212], { us: 1, renk: deg ? V('uscrit') : null }) + lab(S, M, 292, 256, 'Pulmón', null, { us: 1 }) + lab(S, M, 236, 52, 'Arteria supraescapular', [209, 93], { us: 1 });
      o += gr(I, omuz('supi', { apex: 60, prob: [142, 80, 14, 62] })) + lab(S, I, 70, 22, S.dar ? ['Sonda sobre', 'la clavícula'] : ['Sonda sobre', 'la clavícula'], [128, 70]);
      const rx = M.x + 76 * M.k, ry = M.y + 232 * M.k;
      if (g >= 72 && g <= 80) o += S.rozet(rx, ry, 'En el ángulo', { dolgu: 'ok-soft', renk: 'ok' }); else if (deg) o += S.rozet(rx, ry, '¡Pleura!', { dolgu: 'crit-soft', renk: 'crit' });
      return o;
    },
    metin: (p) => (p.g > 85 ? `<b>Demasiado medial:</b> pleura.${k8(834)}` : p.g >= 72 ? (p.g <= 80 ? `<b>Ángulo.</b> Observe cómo se dispersa el fármaco hacia el ángulo entre la primera costilla y la arteria subclavia. El libro indica 0,2 mL/kg para la analgesia.${k8('833–834')}` : `<b>Ángulo sobrepasado.</b> Una posición demasiado medial pone en peligro la pleura.${k8(834)}`) : `<b>En camino.</b> Mantenga siempre la punta a la vista.${k8(833)}`) + (p.s === 'a' ? ` Busque las arterias supraescapular y escapular dorsal en la trayectoria de la aguja.${k8(833)}` : '')
  });

  /* ================= 7. infraklaviküler ================= */
  VIZ.kl36d_infra = (el) => SEKIL.sahne(el, {
    baslik: 'Dos planos ecográficos infraclaviculares', vb: [640, 382], vbDar: [360, 548], hareket: true, sure: 8,
    secenek: { id: 's', ad: 'Plano', liste: [{ d: 'pk', ad: 'Paracoracoideo' }, { d: 'pr', ad: 'Proximal' }] },
    ciz: (S, t, p) => {
      const { M, I } = usYer(S), pk = p.s === 'pk', u = yum(t, 0.4, 2.6), il = yum(t, 2.7, 5.6);
      const uc = pk ? [154, 208] : [152, 184], bas = [-6, pk ? 44 : 62], T = [lerp(bas[0], uc[0], u), lerp(bas[1], uc[1], u)];
      let s = '', o;
      if (pk) {
        s += usKas('inf', 'M0 32C110 26 230 30 340 36V72C230 72 110 74 0 70Z') + usKas('inf', 'M0 78C90 80 190 82 262 92C270 102 250 112 220 114C130 116 60 112 0 112Z') + usPlevra(236, 274, 342, 248, 300, t);
        s += halka(188, 168, 38, il * 0.62, 22, 172) + usArter(188, 168, 24, t) + usVen(266, 178, 25, 17);
        s += usSinir(142, 150, 13, 10, il > 0.75) + usSinir(227, 178, 11, 10, il > 0.92) + `<g style="opacity:${il > 0.4 ? 1 : 0.6}">${usSinir(186, 212, 14, 8, il > 0.4)}${elp(186, 212, 18, 12, 'none', V('usf'), 1.2)}</g>`;
      } else {
        s += usKas('inf', 'M0 32C110 26 230 30 340 36V94C230 88 110 92 0 86Z') + usPlevra(206, 262, 342, 232, 300, t);
        s += halka(188, 160, 38, il * 0.5, 22, 190) + (il > 0.05 ? elp(130, 138, 34 * il, 32 * il, V('usil'), 'none', 0, 0.5) : '') + salkim(130, 132, il > 0.7) + usArter(188, 160, 25, t) + usVen(258, 168, 30, 19);
      }
      s += usIgne(bas[0], bas[1], T[0], T[1]);
      o = usPanel('inf', M, 340, 300, s) + usKenar(S, M, 340, 300) + lab(S, M, 250, 58, 'Pectoral mayor', null, { us: 1 });
      if (pk) o += lab(S, M, 170, 101, 'Pectoral menor', null, { us: 1 }) + lab(S, M, 64, 168, ['Cordón', 'lateral'], [134, 152], { us: 1 }) + lab(S, M, 284, 224, 'Cordón medial', [230, 184], { us: 1 }) + lab(S, M, 148, 254, ['Cordón posterior', '(difícil de ver)'], [184, 218], { us: 1 }) + lab(S, M, 228, 134, 'Arteria axilar', [196, 156], { us: 1 }) + lab(S, M, 304, 160, 'Vena', [280, 174], { us: 1 }) + lab(S, M, 306, 280, 'Pleura', null, { us: 1 });
      else o += lab(S, M, 60, 186, ['Plexo', '(divisiones)'], [114, 138], { us: 1 }) + lab(S, M, 188, 224, 'Arteria axilar', [188, 176], { us: 1 }) + lab(S, M, 284, 132, 'Vena axilar', [264, 162], { us: 1 }) + lab(S, M, 296, 218, 'Pleura', [300, 240], { us: 1 });
      o = o.replace('>Medial<', pk ? '><' : '>Medial<');
      if (pk) o += lab(S, M, 340 - 9 / M.k, 300 - 9 / M.k, '', null, { us: 1 }) + lab(S, M, 226, 291, 'Medial', null, { us: 1, c: 'b k' });
      o += gr(I, omuz('infi', { apex: 60, prob: pk ? [104, 138, 72, 60] : [128, 122, 14, 60] }));
      return o + lab(S, I, 74, 22, pk ? ['Justo medial', 'e inf. a la coracoides'] : ['Bajo la clavícula,', 'paralela a ella'], pk ? [100, 118] : [112, 112]);
    },
    metin: (p) => (p.s === 'pk' ? `<b>Paracoracoideo.</b> El fármaco debe dispersarse por detrás de la arteria. La posición de los cordones varía de una persona a otra.${k8(835)}` : `<b>Proximal.</b> De medial a lateral: vena, arteria, plexo; en la superficie, solo el pectoral mayor.${k8(835)}`)
  });

  /* ================= 8. aksiller ================= */
  const AKS = { me: { c: [147, 108], a: [13, 10], u: [130, 102], m: `<b>Mediano.</b> Entre la cara lateral y superficial de la arteria y el bíceps. La posición puede variar.${k8(836)}` }, ul: { c: [230, 108], a: [11, 9], u: [218, 97], m: `<b>Cubital.</b> Medial a la arteria, más superficial. La posición puede variar.${k8(836)}` }, ra: { c: [192, 188], a: [15, 9], u: [172, 185], m: `<b>Radial.</b> Profundo a la arteria. La posición puede variar.${k8(836)}` }, mk: { c: [76, 152], a: [13, 8], u: [61, 143], m: `<b>Musculocutáneo.</b> Al salir, entre el coracobraquial y la cabeza corta del bíceps. Con una sola inyección queda sin bloquear en el 50% de los casos.${k8('835–836')}` } };
  VIZ.kl36d_aksiller = (el) => SEKIL.sahne(el, {
    baslik: 'Cuatro nervios en el bloqueo axilar', vb: [640, 382], vbDar: [360, 548], hareket: true, sure: 12,
    secenek: { id: 's', ad: 'Nervio', liste: [{ d: 'he', ad: 'Todos' }, { d: 'me', ad: 'Mediano' }, { d: 'ul', ad: 'Cubital' }, { d: 'ra', ad: 'Radial' }, { d: 'mk', ad: 'Musculocutáneo' }] },
    ciz: (S, t, p) => {
      const { M, I } = usYer(S), sira = p.s === 'he' ? ['me', 'ul', 'ra', 'mk'] : [p.s], sr = p.s === 'he' ? 2.7 : 5, H = {};
      let uc = [-4, 56];
      sira.forEach((k, i) => { const q = t - i * sr, u = yum(q, 0.2, sr * 0.36); H[k] = yum(q, sr * 0.36, sr * 0.82); if (q >= 0) { const g = i < sira.length - 1 ? 1 - yum(q, sr * 0.86, sr) : 1; uc = [lerp(-4, AKS[k].u[0], u * g), lerp(56, AKS[k].u[1], u * g)]; } });
      let s = usKas('aks', 'M0 72C40 54 112 56 140 84C138 104 124 128 96 138C60 148 24 142 0 132Z') + usKas('aks', 'M0 158C40 158 104 154 148 152C166 168 166 198 146 212C100 224 40 222 0 216Z') + usKas('aks', 'M236 138C270 124 310 126 340 130V212C300 216 256 214 232 202C222 182 222 156 236 138Z');
      s += yol('M0 236C90 226 210 226 340 238', 'none', V('usf'), 8, 0.5) + yol('M0 234C90 224 210 224 340 236M0 240C90 230 210 230 340 242', 'none', V('usig'), 2, 0.9);
      s += usArter(188, 136, 24, t) + usVen(272, 78, 17, 11);
      Object.entries(AKS).forEach(([k, n]) => { const h = H[k] || 0; s += usSinir(...n.c, ...n.a, h > 0.85); s += halka(n.c[0], n.c[1], n.a[0] + 6, h, 8, Math.atan2(n.u[1] - n.c[1], n.u[0] - n.c[0]) * 180 / Math.PI); });
      s += usIgne(-4, 56, uc[0], uc[1]);
      let o = usPanel('aks', M, 340, 300, s) + usKenar(S, M, 340, 300);
      o += lab(S, M, 58, 88, 'Bíceps', null, { us: 1 }) + lab(S, M, 82, 194, 'Coracobraquial', null, { us: 1 }) + lab(S, M, 150, 46, 'Mediano', [149, 98], { us: 1, c: 'b k' }) + lab(S, M, 214, 60, 'Cubital', [229, 98], { us: 1, c: 'b k' }) + lab(S, M, 254, 194, 'Radial', [208, 189], { us: 1, c: 'b k' }) + lab(S, M, 284, 156, ['Arteria', 'axilar'], [211, 140], { us: 1 }) + lab(S, M, 286, 52, 'Vena basílica', [276, 70], { us: 1 }) + lab(S, M, 170, 258, 'Tendón del dorsal ancho', [170, 232], { us: 1 }) + lab(S, M, 62, 120, 'Musculocutáneo', [78, 148], { us: 1, c: 'b k' });
      o += gr(I, omuz('aksi', { apex: 60, prob: [78, 154, 8, 62] })) + lab(S, I, 74, 22, ['Sonda en la axila,', '⊥ al brazo'], [78, 149]);
      return o;
    },
    metin: (p) => (p.s === 'he' ? `<b>Todos.</b> Debe verse el anillo completo alrededor del nervio; esta vía requiere varias inyecciones. El musculocutáneo, el último, al salir.${k8(836)}` : AKS[p.s].m)
  });

  /* ================= 9. dirsek, önkol, bilek ================= */
  const ikili = (el, ek, kur) => {
    const d = { v: ek.liste[0].d };
    el.innerHTML = `<div class="kl36d-ek"><div class="seg" role="group" aria-label="${ek.ad}">${ek.liste.map((o, i) => `<button type="button" data-e="${o.d}" aria-pressed="${i === 0}">${o.ad}</button>`).join('')}</div></div><div class="kl36d-ic"></div>`;
    const ic = el.querySelector('.kl36d-ic'), son = SEKIL.sahne(ic, kur(d));
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-e]'); if (!b) return;
      d.v = b.dataset.e; el.querySelectorAll('[data-e]').forEach((z) => z.setAttribute('aria-pressed', z === b));
      ic.querySelector('[data-s][aria-pressed="true"]').click();
    });
    return son;
  };
  const ONK = {
    meD: { n: [206, 112, 13, 10], m: 'En el codo está justo medial a la arteria braquial; debajo se ve el epicóndilo medial.', z: (S, t) => usKas('onk', 'M0 44C60 36 120 46 146 80C150 120 110 146 60 148L0 146Z') + usKas('onk', 'M236 60C280 48 320 50 340 54V150C300 150 250 138 232 112Z') + usKas('onk', 'M0 158C70 160 150 146 226 150C206 186 150 206 80 212L0 212Z') + usKemik('M206 206C230 176 270 166 302 180C322 188 334 200 342 210', 'M204 208C230 176 270 166 302 180C322 188 334 200 342 210V270H196Z') + usArter(172, 112, 16, t), e: (S, M) => lab(S, M, 106, 100, ['Arteria', 'braquial'], [160, 110], { us: 1 }) + lab(S, M, 266, 222, 'Epicóndilo medial', [262, 174], { us: 1 }) },
    meO: { n: [206, 94, 14, 9], m: 'Superficial en la mitad del antebrazo; medial a la arteria radial y al radio.', z: (S, t) => usKas('onk', 'M0 40C110 34 240 36 340 42V76C240 78 110 78 0 74Z') + usKas('onk', 'M124 112C200 106 280 108 340 112V184C270 190 180 188 132 176Z') + usKemik('M44 196C54 164 92 152 122 170C134 178 138 190 140 200', 'M42 198C54 164 92 152 122 170C134 178 138 190 140 200L150 270H34Z') + usArter(100, 98, 11, t), e: (S, M) => lab(S, M, 60, 124, ['Arteria', 'radial'], [91, 102], { us: 1 }) + lab(S, M, 94, 216, 'Radio', [92, 166], { us: 1 }) },
    meB: { n: [172, 92, 12, 9], m: 'En la muñeca está entre el tendón del palmar largo y el del flexor radial del carpo. Los tres se parecen: ¿tendón o nervio?', z: () => [[118, 70, 15, 10], [226, 64, 12, 7]].map((q) => elp(...q, V('uss'), V('usf'), 1.6) + [-0.6, -0.2, 0.2, 0.6].map((a) => yol(`M${q[0] - q[2] * 0.65} ${q[1] + a * q[3]}h${q[2] * 1.3}`, 'none', V('usb'), 1, 0.7)).join('')).join('') + [[140, 130], [172, 128], [204, 130], [156, 154], [190, 154]].map(([x, y]) => elp(x, y, 14, 9, V('usu'), V('usf'), 1.2, 0.75)).join('') + usKemik('M40 206C70 180 130 176 176 188C220 176 280 182 310 206', 'M38 208C70 180 130 176 176 188C220 176 280 182 310 206V270H38Z'), e: (S, M) => lab(S, M, 72, 110, ['Flexor radial', 'del carpo'], [112, 76], { us: 1 }) + lab(S, M, 274, 96, ['Palmar', 'largo'], [233, 67], { us: 1 }) },
    ulD: { n: [216, 106, 12, 10], m: 'Bloquee por encima o por debajo del codo; no inyecte dentro del túnel cubital. El nervio está junto al epicóndilo medial.', z: () => usKas('onk', 'M236 130C270 116 310 118 340 122V210C300 212 252 200 236 170Z') + usKas('onk', 'M0 50C50 44 96 56 110 92C96 130 50 144 0 146Z') + usKemik('M84 214C104 164 126 108 160 98C186 96 196 128 202 160C206 180 214 196 226 208', 'M82 216C104 164 126 108 160 98C186 96 196 128 202 160C206 180 214 196 226 208L240 270H76Z'), e: (S, M) => lab(S, M, 150, 190, ['Epicóndilo', 'medial'], [158, 102], { us: 1 }) },
    ulO: { n: [224, 104, 13, 9], m: 'En la mitad del antebrazo el nervio está separado de la arteria cubital; aquí es más fácil bloquearlo.', z: (S, t) => usKas('onk', 'M0 40C110 34 240 36 340 42V82C240 80 110 82 0 78Z') + usKas('onk', 'M0 134C60 126 130 130 176 140C180 170 130 190 60 194L0 194Z') + usKemik('M196 206C204 172 236 158 264 172C280 182 286 196 290 208', 'M194 208C204 172 236 158 264 172C280 182 286 196 290 208L300 270H186Z') + usArter(128, 108, 12, t) + yol('M146 106H202M152 101L146 106L152 111M196 101L202 106L196 111', 'none', V('uswarn'), 2), e: (S, M) => lab(S, M, 66, 108, ['Arteria', 'cubital'], [116, 108], { us: 1 }) + lab(S, M, 240, 222, 'Cúbito', [240, 168], { us: 1 }) },
    ulB: { ucgen: 1, n: [196, 98, 12, 10], m: 'En la muñeca es un pequeño triángulo brillante adyacente a la cara medial de la arteria cubital.', z: (S, t) => usKas('onk', 'M236 70C270 60 310 62 340 66V150C300 152 256 140 240 116Z') + [[70, 96], [100, 112], [72, 126], [110, 142]].map(([x, y]) => elp(x, y, 14, 9, V('usu'), V('usf'), 1.2, 0.75)).join('') + usKemik('M60 204C110 176 220 174 290 204', 'M58 206C110 176 220 174 290 204V270H58Z') + usArter(168, 98, 14, t), e: (S, M) => lab(S, M, 124, 70, 'Arteria cubital', [162, 90], { us: 1 }) },
    raD: { n: [104, 146, 13, 9], m: 'Justo por encima del codo, posterolateral al húmero, cerca del hueso y debajo del braquial.', z: () => usKas('onk', 'M86 92C130 62 250 60 300 96C306 130 270 148 220 146C170 144 120 140 92 124Z') + usKas('onk', 'M0 52C40 46 72 64 80 100C76 140 40 160 0 162Z') + usKas('onk', 'M0 176C40 172 76 170 98 178C96 206 60 220 0 222Z') + usKemik('M112 204C122 170 160 158 204 160C250 160 282 176 292 206', 'M110 206C122 170 160 158 204 160C250 160 282 176 292 206L300 270H102Z'), e: (S, M) => lab(S, M, 204, 110, 'Braquial', null, { us: 1 }) + lab(S, M, 206, 206, 'Húmero', [204, 164], { us: 1 }) }
  };
  const kolCiz = (sin, dz) => {
    const Yd = { D: 118, O: 208, B: 282 }[dz];
    let s = yol('M52 0C50 46 52 80 46 112C36 144 42 190 58 250C62 276 56 296 46 318C42 330 50 340 62 340H132C146 338 150 324 144 308C138 290 138 272 142 252C158 196 166 152 152 118C146 84 148 44 148 0Z', V('piel'), V('derik'), 1.8);
    s += kemik('M90 -2H112C110 40 110 74 122 98C140 104 138 122 124 124C110 128 90 128 76 122C64 116 68 102 82 98C90 74 90 40 90 -2Z');
    s += kemik('M72 130C84 126 92 132 90 142C84 170 82 220 88 262C90 276 60 278 62 264C66 220 60 180 74 146C72 140 70 134 72 130Z') + kemik('M104 124C120 122 132 128 130 142C124 180 122 230 122 270C120 278 110 278 110 270C112 220 104 180 104 124Z');
    s += [[70, 284], [86, 286], [102, 286], [118, 284], [76, 300], [94, 302], [112, 300]].map(([x, y]) => elp(x, y, 8, 7.5, V('hueso'), V('kemikk'), 1.4)).join('') + [62, 80, 98, 116].map((x, i) => kemik(`M${x} 312H${x + 12}L${x + 11} 340H${x + 1}Z`, 1.2) + (i, '')).join('');
    const L = { me: 'M112 0C108 50 104 90 106 122C100 170 98 230 96 284L96 312', ul: 'M124 0C126 50 138 84 139 106C138 130 128 150 122 190C120 230 122 260 124 290L118 314', ra: 'M78 0C70 40 62 78 66 108C68 124 70 136 72 150' };
    s += boru('M120 0C114 46 100 84 100 120C96 136 78 156 74 190C70 230 68 256 66 280M98 130C108 146 108 180 110 210C112 240 112 262 114 286', V('arteria'), V('metalk'), 4.5);
    ['me', 'ul', 'ra'].forEach((k) => { s += k === sin ? tel(L[k], 5.5, 'clin', 'ink') : tel(L[k], 3.6, V('nervio'), V('sinirk'), 0.75); });
    if (sin === 'ul') s += capraz(139, 110, 8) + [[130, 66], [126, 160]].map(([x, y]) => elp(x, y, 6.5, 6.5, 'ok', 'paper', 2)).join('');
    const px = { me: [106, 102, 96], ul: [126, 122, 120], ra: [66, 70, 70] }[sin][{ D: 0, O: 1, B: 2 }[dz]];
    s += prob(px, sin === 'ul' && dz === 'D' ? 68 : sin === 'ra' ? 92 : Yd, 0, 52);
    return s;
  };
  VIZ.kl36d_onkol = (el) => ikili(el, { ad: 'Nivel', liste: [{ d: 'D', ad: 'Codo' }, { d: 'O', ad: 'Mitad del antebrazo' }, { d: 'B', ad: 'Muñeca' }] }, (d) => ({
    baslik: 'Nervios mediano, cubital y radial', vb: [640, 358], vbDar: [360, 600], hareket: true, sure: 7,
    secenek: { id: 's', ad: 'Nervio', liste: [{ d: 'me', ad: 'Mediano' }, { d: 'ul', ad: 'Cubital' }, { d: 'ra', ad: 'Radial' }] },
    ciz: (S, t, p) => {
      const dz = p.s === 'ra' ? 'D' : d.v, K = ONK[p.s + dz], M = S.dar ? { x: 4, y: 14, k: 1.03 } : { x: 226, y: 18, k: 1.2 }, I = S.dar ? { x: 90, y: 302, k: 0.86 } : { x: 10, y: 10, k: 1 };
      const [x, y, a, b] = K.n, u = yum(t, 0.4, 2.2), h = yum(t, 2.3, 4.8), ad = { me: 'Nervio mediano', ul: 'Nervio cubital', ra: 'Nervio radial' }[p.s], by = K === ONK.meB ? 94 : Math.max(26, y - 56);
      let s = K.z(S, t);
      s += K.ucgen ? yol(`M${x - 12} ${y + 9}L${x + 1} ${y - 11}L${x + 13} ${y + 8}Z`, h > 0.85 ? V('usil') : V('usig'), V('usf'), 2) + [[-4, 3], [5, 3], [1, -3]].map(([p1, q]) => elp(x + p1, y + q, 2, 2, V('usb'))).join('') : usSinir(x, y, a, b, h > 0.85);
      const sag = K !== ONK.raD, bx = sag ? 346 : -6, ux = sag ? x + a + 2 : x - a - 2;
      s += halka(x, y, a + 6, h, 8, sag ? 330 : 210) + usIgne(bx, by, lerp(bx, ux, u), lerp(by, y - 4, u));
      let o = usPanel('onk', M, 340, 270, s) + usKenar(S, M, 340, 270) + K.e(S, M) + lab(S, M, sag ? x - 8 : x + 14, sag ? Math.max(40, y - 48) : 50, ad, [x - 1, y - 6], { us: 1, c: 'b k' });
      o += gr(I, kolCiz(p.s, dz));
      if (p.s === 'ul') o += lab(S, I, 158, 108, ['No entrar', 'en el túnel', 'cubital'], [147, 110], { a: 'start', renk: 'crit', c: 'b k' });
      return o + lab(S, I, 24, 60, ['Brazo', 'derecho,', 'frontal'], null, { c: 'k m', renk: 'muted' });
    },
    metin: (p) => `${p.s === 'ra' && d.v !== 'D' ? '<b>El libro no describe este nivel;</b> se muestra el nivel del codo para el nervio radial. ' : ''}<b>${{ me: 'Mediano', ul: 'Cubital', ra: 'Radial' }[p.s]}.</b> ${ONK[p.s + (p.s === 'ra' ? 'D' : d.v)].m}${k8('837–838')} Con ecografía pueden bastar volúmenes pequeños, como 0,05 mL/kg o 1–2 mL en total.${k8(837)}`
  }));

  /* ================= 10. doz ================= */
  const DOZ = [['Región periclavicular', 0.3, 0.5], ['Codo', 0.1, 0.2], ['Muñeca', 0.05, 0.1], ['Ingle', 0.2, 0.5]];
  const dozSimge = [
    () => kemik('M4 20C18 8 34 28 52 30C68 32 78 18 92 20C98 24 96 32 88 32C76 32 68 46 50 44C32 42 20 24 8 32C0 32 0 24 4 20Z') + tel('M60 4L46 60', 4),
    () => kemik('M40 0H58C56 14 58 24 68 30C72 40 64 44 50 44C36 44 28 40 32 30C40 24 42 14 40 0Z') + kemik('M34 48H48L46 72H36Z') + kemik('M52 46H68L64 72H54Z') + tel('M72 0C70 24 74 40 62 70', 3.4),
    () => kemik('M28 0H44L48 24C42 30 28 30 24 24Z') + kemik('M54 0H64L68 22C62 28 54 28 52 22Z') + [[30, 38], [44, 40], [58, 39], [34, 53], [50, 55], [64, 52]].map(([x, y]) => elp(x, y, 7.5, 7, V('hueso'), V('kemikk'), 1.4)).join('') + tel('M49 0V66', 3.2),
    () => kemik('M22 2C46 -4 66 8 68 24C80 30 86 40 80 50C72 58 62 50 60 42C50 42 40 34 34 24C26 18 18 12 22 2Z') + kemik('M42 34C52 32 56 42 50 48C44 54 40 62 40 74H26C28 60 24 52 20 46C24 38 34 42 42 34Z') + tel('M60 6C56 30 54 50 56 74', 3.6)
  ];
  VIZ.kl36d_doz = (el) => SEKIL.sahne(el, {
    baslik: 'Volumen del bloqueo según el peso corporal', vb: [640, 400], vbDar: [360, 500], hareket: true,
    param: [{ id: 'kg', ad: 'Peso', min: 3, max: 50, adim: 1, deger: 20, birim: 'kg' }],
    ciz: (S, t, p) => {
      const L = S.dar ? 210 : 340, x0 = S.dar ? 78 : 126, sat = S.dar ? 96 : 76, y0 = S.dar ? 30 : 16, px = (v) => x0 + v / 25 * L;
      let s = '';
      DOZ.forEach(([ad, a, b], i) => {
        const y = y0 + i * sat, va = p.kg * a, vb = p.kg * b, h = 28, ty = y + 24;
        s += gr({ x: S.dar ? 0 : 14, y: y + (S.dar ? 10 : 2), k: S.dar ? 0.66 : 0.82 }, dozSimge[i]());
        /* enjektör: uç solda, piston sağda */
        s += yol(`M${x0 - 16} ${ty + h / 2 - 4}H${x0}V${ty + h / 2 + 4}H${x0 - 16}Z`, V('govde'), V('metalk'), 1.3);
        s += dik(x0, ty, L, h, 'paper', V('metalk'), 5, 1.8) + dik(x0 + 1, ty + 1.5, px(va) - x0 - 1, h - 3, 'clin', 'none', 3, 0, 0.85) + dik(px(va), ty + 1.5, px(vb) - px(va), h - 3, 'clin', 'none', 0, 0, 0.38);
        s += dik(px(vb), ty + 1.5, 8, h - 3, 'ink', 'none', 2, 0, 0.85) + dik(px(vb) + 8, ty + h / 2 - 3, L + x0 - px(vb) - 4 + (S.dar ? 14 : 20) * 1, 6, V('govde'), V('metalk'), 1, 1.1) + dik(x0 + L + (S.dar ? 16 : 22), ty + 1, 6, h - 2, V('govde'), V('metalk'), 2, 1.4) + dik(x0 + L - 3, ty - 5, 5, h + 10, V('govde'), V('metalk'), 2, 1.3);
        let c = ''; for (let v = 0; v <= 25; v++) if (v && v < 25) c += `M${n1(px(v))} ${ty}v${v % 5 ? 5 : 10}`;
        s += yol(c, 'none', 'ink', 1.1, 0.75) + yol(`M${px(va)} ${ty - 3}V${ty + h + 3}M${px(vb)} ${ty - 3}V${ty + h + 3}`, 'none', 'ink', 2);
        [5, 10, 15, 20].forEach((v) => { s += S.t(px(v), ty + h + 15, String(v), { a: 'middle', c: 'k m' }); });
        const r = `${tr(va)}–${tr(vb)} mL`, kat = `${tr(a)}–${tr(b)} mL/kg`;
        s += S.t(x0, ty - 8, ad, { c: 'b k' });
        s += S.dar ? S.t(352, ty - 8, r, { a: 'end', c: 'b k', renk: 'clin' }) : S.t(x0 + L + 40, ty + 12, r, { c: 'b', renk: 'clin' }) + S.t(x0 + L + 40, ty + 30, kat, { c: 'k m' });
      });
      /* infüzyon pompası */
      const py = y0 + 4 * sat + (S.dar ? 6 : 4), gx = S.dar ? 6 : 126, gw = S.dar ? 200 : 250, r1 = `${tr(p.kg * 0.1)}–${tr(p.kg * 0.2)}`;
      s += dik(gx, py, gw, 66, V('govde'), V('metalk'), 9, 1.8) + dik(gx + 12, py + 10, gw - 74, 36, V('usb'), V('metalk'), 5, 1.2) + `<g class="kl36d-u">${S.t(gx + 12 + (gw - 74) / 2, py + 33, r1 + ' mL/h', { a: 'middle', c: 'b k', renk: V('usok') })}</g>`;
      s += [0, 1, 2].map((i) => elp(gx + gw - 46 + i * 15, py + 20, 5, 5, i ? 'paper' : 'ok', V('metalk'), 1.2)).join('') + dik(gx + gw - 52, py + 34, 42, 12, 'clin', V('metalk'), 5, 1.2) + yol(`M${gx + 16} ${py + 56}H${gx + gw - 16}`, 'none', V('metalk'), 2, 0.5);
      const hat = [[gx + gw, py + 33], [gx + gw + 26, py + 33], [gx + gw + 40, py + 52], [gx + gw + (S.dar ? 66 : 92), py + 52]];
      s += S.cizgi(hat, { renk: V('metalk'), w: 6 }) + S.cizgi(hat, { renk: 'clin', w: 3 }) + S.akis(hat, t, { renk: 'paper', n: 3, hiz: 0.15 + p.kg / 250, r: 2.6 });
      s += S.t(gx + gw + (S.dar ? 36 : 108), S.dar ? py + 2 : py + 30, S.dar ? ['Perfusión', 'continua'] : 'Perfusión continua', { c: 'b k' }) + (S.dar ? '' : S.t(gx + gw + 108, py + 50, '0,1–0,2 mL/kg/h', { c: 'k m' }));
      return s;
    },
    metin: (p) => `<b>${p.kg} kg.</b> ${DOZ.map(([ad, a, b]) => `${ad} ${tr(p.kg * a)}–${tr(p.kg * b)} mL`).join('; ')}; perfusión del plexo o femoral/fascia ilíaca ${tr(p.kg * 0.1)}–${tr(p.kg * 0.2)} mL/h.${k8(836)}${k8(840)} En el bloqueo supraclavicular con ecografía bastan 0,2 mL/kg (${tr(p.kg * 0.2)} mL).${k8(834)} El cálculo es peso × mL/kg.${k8(836)}${k8(840)}`
  });

  /* ================= 11. psoas ================= */
  const L4 = [300, 230], L5 = [370, 230], PS = [440, 100];
  const PSO = {
    ch: { ad: 'Chayen modificado', a: L5, b: PS, u: 0.5, e: ['1/2', '1/2'], m: 'Punto medio de la línea entre la apófisis espinosa de L5 y la espina ilíaca posterosuperior (EIPS).' },
    da: { ad: 'Dadure', a: L4, b: [L4[0], PS[1]], u: 0.75, e: ['3/4', '1/4'], m: 'Sobre la línea de Tuffier, 3/4 de la distancia entre L4 y la línea paralela que pasa por la EIPS.' },
    sc: { ad: 'Schuepfer', a: L4, b: PS, u: 2 / 3, e: ['2/3', '1/3'], m: 'Sobre la línea entre la apófisis espinosa de L4 y la EIPS, a 2/3 de distancia desde L4.' }
  };
  VIZ.kl36d_psoas = (el) => SEKIL.sahne(el, {
    baslik: 'Puntos de entrada del bloqueo del compartimento del psoas', vb: [640, 344], vbDar: [360, 660], hareket: true, sure: 7,
    secenek: { id: 's', ad: 'Técnica', liste: Object.entries(PSO).map(([d, o]) => ({ d, ad: o.ad })) },
    ciz: (S, t, p) => {
      const K = PSO[p.s], k = S.dar ? 1.06 : 1, M = S.dar ? { x: 4 - 186 * k, y: 4, k } : { x: -186 + 2, y: 8, k }, P = [lerp(K.a[0], K.b[0], K.u), lerp(K.a[1], K.b[1], K.u)];
      const cer = 'M200 8H508Q518 8 518 18V316Q518 326 508 326H200Q190 326 190 316V18Q190 8 200 8Z';
      let z = dik(190, 8, 328, 318, V('piel')) + desen('ps-a', 'lif', 4) + `<g style="opacity:.55">${kas('M190 168C250 160 330 168 420 196L424 222C330 222 250 220 190 222ZM190 292C250 300 330 292 420 264L424 238C330 238 250 240 190 238Z', 'ps-a')}</g>`;
      z += kemik('M440 100C420 78 388 42 340 34C312 32 298 44 300 62C302 82 336 88 372 112C400 130 430 150 452 148C470 140 462 112 440 100Z') + yol('M318 52C352 52 400 84 430 118', 'none', V('kemikk'), 1.4, 0.6);
      z += kemik('M404 186C440 176 490 196 518 214V250C490 264 440 284 404 274C396 250 396 210 404 186Z') + [[424, 206], [452, 212], [480, 218]].map(([x, y]) => elp(x, y, 5, 4, V('piel'), V('kemikk'), 1.2) + elp(x, 460 - y, 5, 4, V('piel'), V('kemikk'), 1.2)).join('');
      [160, 230, 300, 370].forEach((x) => { z += kemik(`M${x - 16} 218C${x - 12} 198 ${x - 8} 182 ${x - 2} 176C${x + 6} 174 ${x + 8} 184 ${x + 8} 194L${x + 20} 212C${x + 26} 220 ${x + 26} 240 ${x + 20} 248L${x + 8} 266C${x + 8} 276 ${x + 6} 286 ${x - 2} 284C${x - 8} 278 ${x - 12} 262 ${x - 16} 242Z`) + elp(x + 2, 230, 21, 7, V('hueso'), V('kemikk'), 1.8); });
      z += yol('M190 230H518', 'none', 'ink', 1.2, 0.6, 'stroke-dasharray:3 5') + yol('M300 24V316', 'none', 'basic', 2.2) + yol('M190 100H518', 'none', 'basic', 2, 1, 'stroke-dasharray:7 5');
      z += yol(`M${K.a}L${n1(P[0])} ${n1(P[1])}`, 'none', 'clin', 4.5) + yol(`M${n1(P[0])} ${n1(P[1])}L${K.b}`, 'none', 'warn', 4.5) + [K.a, K.b].map((q) => elp(q[0], q[1], 5, 5, 'ink', 'paper', 1.6)).join('');
      const nb = 0.5 + 0.5 * Math.sin(t * 3);
      z += elp(P[0], P[1], 13 + 5 * nb, 13 + 5 * nb, 'none', 'clin', 2, 0.7 - 0.4 * nb) + elp(P[0], P[1], 10, 10, 'clin', 'ink', 1.4) + elp(P[0], P[1], 5.5, 5.5, 'paper', 'ink', 1.2) + elp(P[0], P[1], 2, 2, 'ink');
      let o = gr(M, kirp('ps-c', cer, z) + yol(cer, 'none', V('derik'), 1.8));
      const or = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], m1 = or(K.a, P), m2 = or(P, K.b), dx = p.s === 'da' ? -24 : p.s === 'sc' ? -20 : 26;
      o += lab(S, M, m1[0] + dx, m1[1] + 5, K.e[0], null, { c: 'b', renk: 'clin' }) + lab(S, M, m2[0] + dx, m2[1] + (p.s === 'da' ? 5 : 0), K.e[1], null, { c: 'b', renk: 'warn' });
      o += lab(S, M, 230, 306, 'L3', [230, 236], { c: 'b k' }) + lab(S, M, 316, 306, 'L4', [301, 236], { c: 'b k' }) + lab(S, M, 370, 306, 'L5', [370, 236], { c: 'b k' }) + lab(S, M, 480, 82, 'EIPS', [444, 98], { c: 'b k' }) + lab(S, M, 420, 40, 'Cresta ilíaca', [372, 48]) + lab(S, M, 244, 32, 'Línea de Tuffier', [299, 34], {}) + lab(S, M, 464, 236, 'Sacro', null);
      /* L4 enine kesit; yüzey (sırt) yukarıda, orta hat sağda */
      const B = S.dar ? { x: 20, y: 358, k: 1 } : { x: 344, y: 16, k: 0.98 }, u = yum(t, 0.4, 2.8), il = yum(t, 3.2, 5.6), bc = 'M10 0H290Q300 0 300 10V280Q300 290 290 290H10Q0 290 0 280V10Q0 0 10 0Z';
      let c = dik(0, 0, 300, 290, V('yag')) + yol('M0 0H300V22C200 14 100 20 0 40Z', V('piel'), V('derik'), 1.4) + desen('ps-b', 'lif', 78) + desen('ps-d', 'lif', 30);
      c += kas('M78 62C120 40 200 38 226 52C236 84 232 112 214 134C170 140 110 140 84 124C70 104 70 80 78 62Z', 'ps-d') + kas('M30 134C60 118 104 128 130 146C134 164 118 178 92 178C60 176 34 160 30 134Z', 'ps-d') + kas('M108 208C128 196 176 190 206 206C214 230 204 258 176 264C140 268 108 250 104 230C102 220 104 212 108 208Z', 'ps-b');
      c += kemik('M252 34C262 30 272 34 272 44L276 106C290 116 300 120 300 122V158C290 168 250 170 244 160C220 160 178 162 142 158C134 154 136 146 144 146C180 142 222 138 240 128C252 118 252 70 252 34Z') + kemik('M300 170C262 166 224 182 216 214C212 244 240 268 300 268Z') + yol('M300 124C276 124 258 138 256 152C268 164 284 164 300 164Z', 'warn-soft', 'warn', 1.8) + elp(294, 145, 18, 13, 'basic-soft', 'basic', 1.6) + [[284, 142], [290, 150], [294, 141]].map(([x, y]) => elp(x, y, 2.4, 2.4, V('nervio'), V('sinirk'), 0.8)).join('');
      c += yol('M0 246C50 230 80 262 130 274C190 282 220 276 300 278V290H0Z', 'crit-soft', 'crit', 1.8);
      if (il > 0) c += elp(160, 190, 46 * il, 15 * il, 'clin', 'clin', 1, 0.5);
      c += [[146, 186, 7], [164, 190, 8.5], [182, 188, 7]].map(([x, y, r]) => elp(x, y, r, r * 0.85, il > 0.7 ? 'clin' : V('nervio'), V('sinirk'), 1.6)).join('');
      const uy = lerp(30, 180, u); c += igne(132, uy - 162, 132, uy, 3.6);
      o += gr(B, kirp('ps-k', bc, c) + yol(bc, 'none', V('derik'), 1.8));
      o += lab(S, B, 184, 84, 'Erector', null) + lab(S, B, 76, 154, ['Cuadrado', 'lumbar'], null) + lab(S, B, 156, 238, 'Psoas mayor', null) + lab(S, B, 54, 208, ['Plexo', 'lumbar'], [142, 187], { c: 'b k' }) + lab(S, B, 8, 280, 'Retroperitoneo', null, { a: 'start', c: 'b k', renk: 'crit' }) + lab(S, B, 292, 190, 'Espacio epidural', [268, 156], { a: 'end', renk: 'warn', c: 'b k' }) + lab(S, B, 258, 232, 'L4', null, { c: 'b k' });
      if (u >= 1 && t < 99) o += S.rozet(B.x + 64 * B.k, B.y + 70 * B.k, 'Cuádriceps', { dolgu: 'ok-soft', renk: 'ok', w: 98 });
      return o;
    },
    metin: (p) => `<b>${PSO[p.s].ad}.</b> ${PSO[p.s].m}${k8(838)} Avance perpendicular hasta que se contraiga el cuádriceps; avanzar demasiado puede causar una inyección retroperitoneal.${k8(838)}`
  });

  /* ================= 12. femoral ve fasya iliaka ================= */
  VIZ.kl36d_fasya = (el) => SEKIL.sahne(el, {
    baslik: 'Bloqueo femoral y bloqueo de la fascia ilíaca', vb: [640, 444], vbDar: [360, 472], hareket: true, sure: 9,
    secenek: { id: 's', ad: 'Bloqueo', liste: [{ d: 'fi', ad: 'Fascia ilíaca' }, { d: 'fe', ad: 'Femoral' }] },
    param: [{ id: 'h', ad: 'Volumen', min: 0.2, max: 0.5, adim: 0.05, deger: 0.3, birim: 'mL/kg', ondalik: 2 }],
    ciz: (S, t, p) => {
      const W = S.dar ? 352 : 632, X = (u) => 4 + u * W, k = S.dar ? 0.74 : 1, fi = p.s === 'fi', G = { x: 0, y: 0, k: 1 }, v = (p.h - 0.2) / 0.3;
      const yy = (P) => 'M' + P.map((q, i) => (i % 3 === 1 ? 'C' : '') + `${n1(X(q[0]))} ${q[1]}`).join(' ');
      const c = `M4 54H${W + 4}V376H4Z`;
      let s = dik(4, 54, W, 322, V('yag')) + desen('fa-a', 'lif', 8) + desen('fa-b', 'lif', -28);
      s += dik(4, 54, W, 11, V('piel'), V('derik'), 0, 1.4);
      s += kas(yy([[0, 112], [0.1, 98], [0.18, 98], [0.24, 108], [0.22, 124], [0.1, 130], [0, 132]]) + 'Z', 'fa-b');
      s += kas(yy([[0.05, 176], [0.16, 138], [0.46, 136], [0.555, 158], [0.63, 200], [0.6, 262], [0.5, 276], [0.36, 292], [0.1, 284], [0.05, 176]]) + 'Z', 'fa-a');
      s += kas(yy([[0.64, 208], [0.7, 178], [0.86, 168], [1, 172], [1, 200], [1, 216], [1, 222], [0.88, 232], [0.74, 240], [0.64, 208]]) + 'Z', 'fa-b') + kas(yy([[0.66, 256], [0.78, 246], [0.9, 242], [1, 246], [1, 280], [1, 300], [1, 318], [0.86, 322], [0.7, 310], [0.66, 256]]) + 'Z', 'fa-a');
      s += kemik(yy([[0.2, 330], [0.22, 296], [0.34, 286], [0.44, 296], [0.52, 300], [0.58, 272], [0.62, 290], [0.63, 316], [0.56, 340], [0.46, 338], [0.36, 346], [0.22, 356], [0.2, 330]]) + 'Z');
      s += kemik(yy([[0, 150], [0.03, 148], [0.06, 160], [0.055, 186], [0.05, 220], [0.02, 226], [0, 226]]) + 'Z');
      /* ilaç: fasya iliakanın altında */
      const en = fi ? yum(t, 3, 6.5) : 0, fe = fi ? 0 : yum(t, 2.4, 5);
      const fY = (u) => (u < 0.5 ? 130 - 8 * Math.sin(ara(u, 0.04, 0.5) * Math.PI) : 130 + 78 * yum(u, 0.5, 0.66));
      if (en > 0) {
        const a = lerp(0.3, lerp(0.12, 0.07, v), en), b = lerp(0.3, lerp(0.54, 0.6, v), en), kal = (14 + 14 * v) * (0.5 + en / 2), U = [], A = [];
        for (let i = 0; i <= 24; i++) { const u = lerp(a, b, i / 24), y = fY(u); U.push(`${n1(X(u))} ${n1(y)}`); A.unshift(`${n1(X(u))} ${n1(y + 2 + kal * Math.sin(i / 24 * Math.PI))}`); }
        s += yol('M' + U.join('L') + 'L' + A.join('L') + 'Z', 'clin', 'clin', 1, 0.6);
      }
      if (fe > 0) s += elp(X(0.475), 146, (30 + 14 * v) * k * fe, (17 + 5 * v) * fe, 'clin', 'clin', 1, 0.6);
      s += yol(`M4 84C${X(0.3)} 78 ${X(0.6)} 78 ${W + 4} 86`, 'none', 'basic', 3.2);
      let fl = ''; for (let i = 0; i <= 30; i++) { const u = lerp(0.035, 0.66, i / 30); fl += `${i ? 'L' : 'M'}${n1(X(u))} ${n1(fY(u))}`; }
      s += yol(fl, 'none', 'ink', 3.6) + yol(yy([[0.515, 132], [0.55, 150], [0.57, 180], [0.63, 206]]), 'none', 'ink', 6.5, 0.85);
      /* damar kılıfı */
      s += yol(yy([[0.535, 128], [0.56, 92], [0.78, 90], [0.82, 126], [0.83, 166], [0.72, 176], [0.64, 172], [0.58, 168], [0.54, 154], [0.535, 128]]) + 'Z', 'paper', V('derik'), 1.4, 0.55);
      const nb = 1 + 0.05 * Math.max(0, Math.sin(t * 6.5)), rA = 25 * k * nb;
      s += elp(X(0.61), 130, rA, rA, V('arteria'), 'ink', 1.6) + elp(X(0.61) - 6 * k, 124, 9 * k, 7 * k, 'paper', 'none', 0, 0.3) + elp(X(0.74), 136, 27 * k, 20 * k, V('ven'), 'ink', 1.6);
      const sn = (u, y, a, b, uy, op = 1) => elp(X(u), y, a, b, uy ? 'clin' : V('nervio'), uy ? 'ink' : V('sinirk'), 1.8, op) + (a > 9 ? [[-0.5, 0], [0, -0.3], [0.5, 0.1], [-0.1, 0.4]].map(([q, r]) => elp(X(u) + q * a, y + r * b, a * 0.13, a * 0.13, V('sinirk'), 'none', 0, 0.6)).join('') : '');
      s += sn(0.465, 146, 21 * k, 10, fe > 0.7 || en > 0.7) + sn(0.13, 135, 6, 4.5, en > 0.8) + sn(0.545, 104, 4.5, 4, 0);
      if (en > 0.8) s += elp(X(0.545), 104, 5, 4.5, 'clin', 'ink', 1.4, 0.85);
      [[0.83, 235], [0.8, 326]].forEach(([u, y], i) => { s += sn(u, i ? 243 : y, 7, 4.5, 0); if (i) return; });
      if (en > 0.8) s += elp(X(0.83), 235, 7.5, 5, 'clin', 'ink', 1.4, 0.4 + 0.5 * v) + elp(X(0.8), 243, 7.5, 5, 'clin', 'ink', 1.4, 0.4 + 0.5 * v);
      s += sn(0.46, 361, 24 * k, 9, 0);
      let o = kirp('fa-c', c, s) + yol(c, 'none', V('derik'), 1.8);
      /* iğne */
      const hedef = fi ? [0.3, 131] : [0.48, 132], bas = fi ? [0.3, 12] : [0.48, 12], us = fi ? (t < 1 ? 0.3 + 0.28 * yum(t, 0.2, 1) : 0.58 + 0.42 * yum(t, 1.4, 2.6)) : yum(t, 0.3, 2.2);
      const T = [lerp(X(bas[0]), X(hedef[0]), us), lerp(52, hedef[1], us)]; o += igne(T[0] - (X(hedef[0]) - X(bas[0])), T[1] - 84, T[0], T[1], 3.4);
      if (!fi) o += yol(`M${X(0.48)} 72V${48}M${X(0.565)} 112V48M${X(0.48)} 52H${X(0.565)}`, 'none', 'warn', 2) + lab(S, G, X(0.58), 44, '0,5–1,0 cm', null, { a: 'start', c: 'b k', renk: 'warn' });
      else o += lab(S, G, X(0.335), 30, 'Se atraviesan dos fascias', null, { a: 'start', c: 'k' });
      if (S.dar) {
        o += lab(S, G, X(0.97), 78, 'Fascia lata', null, { a: 'end', renk: 'basic', c: 'b k' }) + lab(S, G, X(0.3), 190, 'Fascia ilíaca', [X(0.36), 124], { c: 'b k' }) + lab(S, G, X(0.3), 246, 'Iliopsoas', null) + lab(S, G, X(0.62), 188, 'Arteria', [X(0.61), 142], { a: 'start' }) + lab(S, G, X(0.88), 118, 'Vena', [X(0.77), 134]);
        o += lab(S, G, X(0.02), 254, ['Cutáneo', 'femoral', 'lateral'], [X(0.13), 138], { a: 'start', c: 'b k' }) + lab(S, G, X(0.4), 220, 'Nervio femoral', [X(0.465), 150], { c: 'b k' }) + lab(S, G, X(0.82), 274, 'Obturador', [X(0.82), 240], { c: 'b k' }) + lab(S, G, X(0.22), 366, 'Ciático', [X(0.42), 361], { c: 'b k' });
        o += (fi ? lab(S, G, X(0.5), 396, 'Territorio genitofemoral: más del 70%', null, { c: 'k', renk: 'clin' }) : '') + lab(S, G, 8, 414, 'Lateral', null, { a: 'start', c: 'b k' }) + lab(S, G, 352, 414, 'Medial', null, { a: 'end', c: 'b k' });
      } else {
        o += lab(S, G, X(0.985), 80, 'Fascia lata', null, { a: 'end', renk: 'basic', c: 'b k' }) + lab(S, G, X(0.31), 186, 'Fascia ilíaca', [X(0.37), 123], { c: 'b k' }) + lab(S, G, X(0.3), 254, 'Iliopsoas', null) + lab(S, G, X(0.655), 200, 'Arteria femoral', [X(0.615), 144], { a: 'start' }) + lab(S, G, X(0.88), 126, 'Vena femoral', [X(0.775), 134]);
        o += lab(S, G, X(0.02), 246, ['Cutáneo', 'femoral lateral'], [X(0.13), 138], { a: 'start', c: 'b k' }) + lab(S, G, X(0.45), 214, 'Nervio femoral', [X(0.465), 150], { c: 'b k' }) + lab(S, G, X(0.815), 280, fi ? 'Obturador (generalmente)' : 'Obturador', [X(0.82), 240], { c: 'b k' }) + lab(S, G, X(0.3), 368, 'Ciático (no bloqueado)', [X(0.43), 361], { c: 'b k' }) + lab(S, G, X(0.7), 108, '', null);
        o += lab(S, G, X(0.66), 355, ['Arco iliopectíneo'], [X(0.585), 186]) + lab(S, G, fi ? X(0.66) : X(0.74), fi ? 44 : 26, fi ? 'Genitofemoral: más del 70%' : 'Genitofemoral', [X(0.545), 103], { a: 'start', renk: fi ? 'clin' : 'ink', c: 'k' }) + lab(S, G, 10, 388, 'Lateral', null, { a: 'start', c: 'b k' }) + lab(S, G, 632, 388, 'Medial', null, { a: 'end', c: 'b k' });
      }
      return `<g transform="translate(0 50)">${o}</g>`;
    },
    metin: (p) => (p.s === 'fi' ? `<b>Fascia ilíaca.</b> Se alcanzan casi siempre los nervios femoral y cutáneo lateral, generalmente la rama del obturador que va a la cadera, y en más del 70% de los procedimientos el territorio genitofemoral.${k8(839)} La dispersión depende del volumen.${k8(839)}` : `<b>Femoral.</b> Entrada 0,5–1,0 cm lateral a la arteria, por debajo del ligamento inguinal.${k8(839)}`)
  });

  /* ================= 13. safen, lateral kutanöz, obturator ================= */
  const uylukCiz = (s0) => {
    let s = desen('uy-a', 'lif', 84) + desen('uy-b', 'lif', 64) + yol('M34 6C14 40 10 96 22 160C32 216 44 258 48 322H150C154 270 172 210 178 150C182 118 178 96 170 84C150 78 140 40 138 6Z', V('piel'), V('derik'), 1.8);
    s += kemik('M40 22C36 14 46 4 58 4H112C104 24 112 48 130 62C148 66 166 72 164 82C158 92 140 88 128 80C108 78 100 66 92 60C76 52 44 40 40 22Z');
    s += kemik('M60 66C70 54 94 56 98 70C98 84 84 88 82 98C80 160 88 220 96 262C104 278 100 290 88 290H70C58 286 56 274 66 262C70 210 64 150 58 100C50 88 50 76 60 66Z');
    s += `<g style="opacity:.82">${kas('M50 66C36 110 42 190 66 254C78 250 80 240 78 226C70 170 64 120 66 70Z', 'uy-a')}${kas('M84 110C76 170 82 226 100 260C118 262 130 250 128 232C122 190 110 140 98 108Z', 'uy-a')}${kas('M134 84C120 130 108 180 108 214C126 220 146 190 160 144C166 122 164 100 158 88Z', 'uy-b')}${kas('M38 30C26 50 26 90 38 120C48 110 54 60 48 34Z', 'uy-a')}</g>`;
    s += boru('M108 52C112 110 118 170 124 220C126 246 118 270 112 300', V('arteria'), V('metalk'), 5);
    s += kas('M40 22C52 20 58 28 66 46C88 100 128 160 140 224C144 260 138 290 132 312L122 310C126 280 128 254 124 226C112 170 70 112 50 60C44 48 38 34 40 22Z', 'uy-b');
    s += yol('M46 24C80 48 116 64 158 80', 'none', V('kemikk'), 4.5) + yol('M46 24C80 48 116 64 158 80', 'none', 'paper', 1.6, 0.6) + elp(86, 292, 18, 17, V('hueso'), V('kemikk'), 1.8);
    s += tel({ sa: 'M106 60C114 120 124 180 128 226C130 262 128 290 124 320', lk: 'M52 40C46 66 40 110 38 170', ob: 'M122 74C128 100 134 130 136 168' }[s0], 4, 'clin', 'ink');
    return s + prob(...{ sa: [128, 236, 10, 54], lk: [52, 52, 8, 46], ob: [144, 106, 10, 50] }[s0]);
  };
  const UY = {
    sa: { m: `<b>Safeno.</b> Entre el sartorio y el vasto medial, sobre la arteria. Es solo sensitivo; el estimulador no sirve.${k8('840–841')}`, hd: [[175, 117]], ig: [[-6, 60]], z: (S, t, h) => usKas('uyk', 'M0 92C50 80 118 90 150 124C172 152 164 196 132 226C80 240 30 238 0 232Z') + usKas('uyk', 'M212 178C250 164 300 166 340 172V250C290 256 238 250 214 222Z') + usKas('uyk', 'M108 52C160 38 250 38 298 58C308 76 280 96 236 98C180 100 124 92 108 52Z') + (h > 0 ? yol(`M${lerp(186, 146, h)} ${lerp(116, 106, h)}C180 ${104} 220 ${104} ${lerp(190, 262, h)} ${lerp(118, 108, h)}C250 ${lerp(122, 136, h)} 190 ${lerp(124, 150, h)} ${lerp(186, 146, h)} ${lerp(116, 106, h)}Z`, V('usil'), 'none', 0, 0.6) : '') + usArter(212, 144, 17, t) + usSinir(188, 120, 9, 6.5, h > 0.8), e: (S, M) => lab(S, M, 206, 76, 'Sartorio', null, { us: 1 }) + lab(S, M, 74, 176, ['Vasto', 'medial'], null, { us: 1 }) + lab(S, M, 288, 140, ['Arteria', 'femoral superficial'], [228, 145], { us: 1 }) + lab(S, M, 98, 34, 'Nervio safeno (solo sensitivo)', [185, 116], { us: 1, c: 'b k' }) },
    lk: { m: `<b>Cutáneo lateral.</b> Surco entre el sartorio y el tensor de la fascia lata. Un gran volumen puede extenderse al femoral y producir bloqueo motor.${k8('841–842')}`, hd: [[157, 92]], ig: [[-6, 44]], z: (S, t, h) => usKas('uyk', 'M0 74C50 62 112 66 148 88C156 120 130 160 84 172C40 178 16 172 0 168Z') + usKas('uyk', 'M188 78C236 70 280 92 290 120C270 154 224 168 196 160C176 136 176 104 188 78Z') + usKas('uyk', 'M0 196C90 182 220 186 340 178V246C220 250 100 250 0 246Z') + yol('M0 58C70 54 110 56 168 66C230 56 290 60 340 62', 'none', V('usf'), 3) + (h > 0 ? elp(168, 92, 18 * h + 4, 24 * h + 2, V('usil'), 'none', 0, 0.6) : '') + usSinir(169, 93, 8, 6, h > 0.8), e: (S, M) => lab(S, M, 72, 118, ['Tensor', 'de la fascia lata'], null, { us: 1 }) + lab(S, M, 234, 122, 'Sartorio', null, { us: 1 }) + lab(S, M, 196, 40, 'Nervio cutáneo femoral lateral', [171, 88], { us: 1, c: 'b k' }) },
    ob: { m: `<b>Obturador.</b> Primero la rama posterior y después la anterior, la mitad del volumen en cada una; hasta 0,1 mL/kg por rama, máximo 5 mL en total.${k8(842)}`, hd: [[160, 166], [154, 102]], ig: [[-6, 64], [-6, 40]], z: (S, t, h, h2) => usKas('uyk', 'M0 46C110 36 240 38 340 44V92C240 96 110 98 0 94Z') + usKas('uyk', 'M0 108C110 108 240 106 340 102V152C240 158 110 160 0 158Z') + usKas('uyk', 'M0 174C110 174 240 172 340 168V250H0Z') + (h > 0 ? elp(168, 101, 70 * h, 9 * h, V('usil'), 'none', 0, 0.65) : '') + (h2 > 0 ? elp(176, 165, 70 * h2, 9 * h2, V('usil'), 'none', 0, 0.65) : '') + usSinir(170, 101, 14, 5.5, h > 0.8) + usSinir(178, 165, 14, 5.5, h2 > 0.8), e: (S, M) => lab(S, M, 250, 70, 'Aductor largo', null, { us: 1 }) + lab(S, M, 284, 135, 'Aductor corto', null, { us: 1 }) + lab(S, M, 250, 214, 'Aductor mayor', null, { us: 1 }) + lab(S, M, 170, 135, 'Rama anterior', [158, 102], { us: 1, c: 'b k' }) + lab(S, M, 110, 202, 'Rama posterior', [168, 167], { us: 1, c: 'b k' }) }
  };
  VIZ.kl36d_uyluk = (el) => SEKIL.sahne(el, {
    baslik: 'Espacios musculares por los que pasan tres nervios del muslo', vb: [640, 350], vbDar: [360, 580], hareket: true, sure: 8,
    secenek: { id: 's', ad: 'Nervio', liste: [{ d: 'sa', ad: 'Safeno' }, { d: 'lk', ad: 'Cutáneo lateral' }, { d: 'ob', ad: 'Obturador' }] },
    ciz: (S, t, p) => {
      const K = UY[p.s], M = S.dar ? { x: 4, y: 14, k: 1.03 } : { x: 226, y: 20, k: 1.2 }, I = S.dar ? { x: 92, y: 298, k: 0.86 } : { x: 12, y: 12, k: 1 }, iki = K.hd.length > 1;
      const h = yum(t, 1.8, 3.4), h2 = iki ? yum(t, 4.9, 6.4) : 0, a = iki && t > 3.8 ? 1 : 0, u = a ? yum(t, 3.8, 4.8) : iki ? yum(t, 0.3, 1.7) * (1 - yum(t, 3.4, 3.8)) : yum(t, 0.3, 1.7);
      const s = K.z(S, t, iki ? h2 : h, iki ? h : h2) + usIgne(...K.ig[a], lerp(K.ig[a][0], K.hd[a][0], u), lerp(K.ig[a][1], K.hd[a][1], u));
      let o = usPanel('uyk', M, 340, 260, s) + usKenar(S, M, 340, 260) + K.e(S, M) + gr(I, uylukCiz(p.s));
      o += lab(S, I, S.dar ? -40 : 24, S.dar ? 14 : 8, 'EIAS', [44, 20], { c: 'b k' }) + lab(S, I, 194, 60, S.dar ? ['Tubérculo', 'púbico'] : ['Tubérculo', 'púbico'], [160, 79], { a: 'middle' }) + lab(S, I, S.dar ? 190 : 180, 250, 'Sartorio', [138, 220], {}) + lab(S, I, S.dar ? -18 : 22, 290, 'Rótula', [78, 292], {});
      return o;
    },
    metin: (p) => UY[p.s].m
  });

  /* ================= 15. popliteal ================= */
  VIZ.kl36d_popliteal = (el) => SEKIL.sahne(el, {
    baslik: 'División del nervio ciático en la región poplítea', vb: [640, 382], vbDar: [360, 640], hareket: true, sure: 10,
    param: [{ id: 'q', ad: 'Sonda (pliegue poplíteo → craneal)', min: 0, max: 100, adim: 1, deger: 0 }],
    ciz: (S, t, p) => {
      const q = p.q / 100, b = yum(q, 0, 0.6), M = S.dar ? { x: 4, y: 14, k: 1.03 } : { x: 228, y: 16, k: 1.19 }, I = S.dar ? { x: 90, y: 332, k: 0.88 } : { x: 10, y: 16, k: 1.06 };
      const tb = [lerp(176, 156, b), lerp(112, 116, b)], pr = [lerp(92, 138, b), lerp(94, 112, b)], ar = [lerp(200, 232, q), lerp(158, 214, q)], vn = [lerp(208, 230, q), lerp(126, 178, q)];
      const enj = q >= 0.6, u = enj ? yum(t, 0.4, 2.4) : 0, h = enj ? yum(t, 2.5, 5.5) : 0;
      let s = usKas('pop', `M0 60C${lerp(30, 70, q)} 54 ${lerp(56, 116, q)} 70 ${lerp(66, 128, q)} 100C${lerp(70, 124, q)} 150 ${lerp(50, 100, q)} 190 0 200Z`) + usKas('pop', `M340 56C${lerp(310, 250, q)} 50 ${lerp(278, 200, q)} 66 ${lerp(268, 190, q)} 96C${lerp(266, 196, q)} 134 ${lerp(290, 262, q)} 160 340 172Z`);
      s += usKemik('M70 262C110 238 150 236 180 246C214 234 256 238 288 262', 'M68 264C110 238 150 236 180 246C214 234 256 238 288 262V300H68Z');
      s += usArter(ar[0], ar[1], 17, t) + usVen(vn[0], vn[1], 19, 11);
      if (h > 0) s += halka(148, 115, 30, h, 12, 200);
      if (q < 0.6) s += usSinir(tb[0], tb[1], 17, 13) + usSinir(pr[0], pr[1], 12, 9);
      else s += usSinir(148, 115, 24, 15, h > 0.85);
      if (enj) s += usIgne(-6, 74, lerp(-6, 119, u), lerp(74, 108, u));
      let o = usPanel('pop', M, 340, 300, s) + usKenar(S, M, 340, 300);
      if (q < 0.6) o += lab(S, M, 206, 60, 'Tibial', [tb[0] + 4, tb[1] - 9], { us: 1, c: 'b k' }) + lab(S, M, lerp(100, 112, b), 50, 'Peroneo común', [pr[0], pr[1] - 7], { us: 1, c: 'b k' });
      else o += lab(S, M, 150, 60, 'Nervio ciático', [150, 104], { us: 1, c: 'b k' });
      o += lab(S, M, lerp(148, 166, q), lerp(206, 226, q), ['Arteria', 'poplítea'], [ar[0] - 10, ar[1] + 6], { us: 1 }) + lab(S, M, 292, lerp(142, 204, q), 'Vena', [vn[0] + 14, vn[1] + 2], { us: 1 }) + lab(S, M, lerp(34, 54, q), 154, ['Bíceps', 'femoral'], null, { us: 1 }) + lab(S, M, 298, 88, ['Semimem-', 'branoso'], null, { us: 1 }) + lab(S, M, 180, 280, 'Fémur', null, { us: 1 });
      if (enj) o += S.rozet(M.x + 68 * M.k, M.y + 238 * M.k, 'Tronco único', { dolgu: 'ok-soft', renk: 'ok' });
      /* sol bacak arkadan: lateral solda */
      let z = desen('pp-a', 'lif', 86) + yol('M24 0C28 60 40 130 46 190C46 220 34 250 34 330H156C160 270 148 226 150 190C158 130 174 60 176 0Z', V('piel'), V('derik'), 1.8);
      z += kemik('M86 0H112C110 70 108 120 120 160C134 170 138 190 128 200H70C60 190 64 170 78 160C90 120 88 70 86 0Z') + kemik('M66 208H132C134 226 124 236 120 252C116 280 114 300 114 330H86C86 300 82 270 78 252C72 238 64 226 66 208Z') + kemik('M50 222C58 214 68 220 66 232C62 250 62 290 62 330H52C54 290 52 250 50 222Z');
      z += boru('M146 0C140 50 116 110 108 160C104 190 102 220 102 300', V('arteria'), V('metalk'), 7) + boru('M152 10C146 56 124 110 116 158C112 190 111 220 110 300', V('ven'), V('metalk'), 6);
      z += tel('M98 0C100 40 98 70 96 96', 8.5) + tel('M98 94C100 140 100 200 98 310', 6) + tel('M95 94C86 134 66 176 54 222C50 236 48 250 50 270', 4.6);
      z += `<g style="opacity:.86">${kas('M30 0H88C88 60 76 120 62 180C58 200 54 212 52 220C46 190 34 90 30 0Z', 'pp-a')}${kas('M108 0H170C168 70 156 140 146 196C140 200 136 196 134 186C128 140 112 70 108 0Z', 'pp-a')}${kas('M50 330C48 290 64 250 84 240C94 262 94 300 94 330ZM150 330C154 290 138 250 118 240C108 262 106 300 106 330Z', 'pp-a')}</g>`;
      z += yol('M46 200C76 210 124 210 150 200', 'none', V('derik'), 3) + yol('M88 92C90 130 88 160 80 190M100 92V190', 'none', V('nervio'), 0.1) + prob(98, lerp(196, 26, q), 0, 66);
      o += gr(I, z) + lab(S, I, S.dar ? -44 : 10, 214, S.dar ? ['Pliegue', 'de la rodilla'] : 'Pliegue poplíteo', [52, 202], S.dar ? {} : { a: 'start' }) + lab(S, I, S.dar ? -44 : 4, 20, ['Bíceps', 'femoral'], [44, 24], S.dar ? {} : { a: 'start' }) + lab(S, I, 172, 262, 'Tibial', [99, 250], {}) + lab(S, I, S.dar ? -44 : 4, 268, ['Peroneo', 'común'], [50, 258], S.dar ? {} : { a: 'start' });
      return o;
    },
    metin: (p) => (p.q < 25 ? `<b>Pliegue de la rodilla.</b> El nervio tibial está muy cerca de la arteria poplítea. El nervio peroneo común es lateral al tibial.${k8(844)}` : p.q < 60 ? `<b>En sentido cefálico.</b> Las ramas se acercan.${k8(844)}` : `<b>Ciático, tronco único.</b> Bloquéelo antes de que se divida; el nervio suele ser lateral y superficial respecto a la arteria.${k8(844)}`)
  });

  /* ================= 16. parmak ================= */
  VIZ.kl36d_parmak = (el) => SEKIL.sahne(el, {
    baslik: 'Bloqueo del dedo de la mano y del pie', vb: [640, 330], vbDar: [360, 300], hareket: true,
    secenek: { id: 's', ad: 'Sitio', liste: [{ d: 'el', ad: 'Dedo de la mano' }, { d: 'ay', ad: 'Dedo del pie' }] },
    param: [{ id: 'g', ad: 'Aguja e inyección', min: 0, max: 100, adim: 1, deger: 40 }],
    ciz: (S, t, p) => {
      const M = S.dar ? { x: 2, y: 46, k: 0.775 } : { x: 12, y: 14, k: 1.34 }, g = p.g;
      if (p.s === 'el') {
        const il = yum(g, 25, 100), u = yum(g, 0, 25);
        const D = 'M0 52C40 44 80 48 112 56C160 60 206 62 246 58C266 54 282 62 300 64C330 64 352 62 372 66C408 70 446 80 454 106C456 130 430 144 396 146C372 148 356 142 344 148C318 156 290 150 270 146C256 152 220 160 186 156C160 152 144 152 124 164C90 184 40 196 0 200Z';
        let z = yol(D, V('piel'), V('derik'), 2);
        const al = 'M256 40H470V170H256ZM122 109H256V180H122Z';
        z += `<clipPath id="kl36d-pr-a"><path d="${al}"/></clipPath><g clip-path="url(#kl36d-pr-a)">${yol(D, 'clin', 'none', 0, 0.48 * il)}</g>`;
        z += kemik('M0 78C40 76 74 66 98 72C118 80 118 112 100 120C76 126 40 108 0 108Z') + kemik('M118 78C134 70 146 80 168 84C196 86 216 82 234 74C252 74 256 106 240 116C220 116 196 106 168 108C146 112 132 120 120 114C112 102 112 88 118 78Z') + kemik('M262 78C276 74 288 84 308 84C322 84 332 76 342 80C352 90 350 110 340 114C326 112 300 106 286 110C274 116 264 114 260 106C256 96 256 86 262 78Z') + kemik('M356 82C368 78 380 88 396 88C412 86 428 90 428 102C426 114 410 116 396 112C380 110 368 116 358 112C350 102 350 90 356 82Z');
        z += yol('M0 136C60 138 90 130 120 128C170 124 230 128 262 124C300 122 340 124 366 118', 'none', 'basic', 12, 0.45) + yol('M0 136C60 138 90 130 120 128C170 124 230 128 262 124C300 122 340 124 366 118', 'none', V('tendon'), 6) + yol('M0 136C60 138 90 130 120 128C170 124 230 128 262 124C300 122 340 124 366 118', 'none', V('kemikk'), 1.4);
        z += yol('M0 64C60 62 100 60 160 70C220 74 250 64 300 74L362 80', 'none', V('tendon'), 4.5) + yol('M0 64C60 62 100 60 160 70C220 74 250 64 300 74L362 80', 'none', V('kemikk'), 1.4) + yol('M398 70C420 70 446 80 452 96C440 92 420 84 396 82Z', V('tendon'), V('derik'), 1.8);
        z += tel('M0 158C60 160 100 148 140 144C200 146 260 140 340 138C380 138 410 134 430 124', 3, il > 0.4 ? 'clin' : V('nervio'));
        if (il > 0) z += elp(146, 148, 26 * il + 4, 6 * il + 2, 'clin', 'clin', 1, 0.75);
        z += igne(lerp(92, 104, u), lerp(226, 206, u), lerp(130, 142, u), lerp(170, 149, u), 2.6);
        let o = gr(M, z);
        const a = S.dar;
        o += lab(S, M, 186, a ? -18 : 24, a ? ['Dorso proximal', 'posible sensibilidad'] : 'Dorso proximal: posible sensibilidad', [186, 66], { renk: 'warn', c: 'b k' }) + lab(S, M, 52, 96, a ? 'Metacarpo' : 'Metacarpo', null) + lab(S, M, 178, a ? 101 : 100, a ? 'Proximal' : 'Proximal', null) + lab(S, M, 302, a ? 101 : 101, 'Medio', null) + lab(S, M, 392, a ? 105 : 105, 'Distal', null);
        o += lab(S, M, 250, a ? 206 : 196, ['Tendón flexor', 'y su vaina'], [222, 128], {}) + lab(S, M, 372, a ? 206 : 190, ['Nervio', 'digital palmar'], [340, 138], {}) + lab(S, M, a ? 92 : 64, a ? 262 : 222, '25 G', null, { c: 'b k' }) + lab(S, M, 424, a ? -8 : 40, 'Uña', [430, 80], {});
        return o + lab(S, M, 2, a ? 12 : 30, 'Dorsal', null, { a: 'start', c: 'k m', renk: 'muted' }) + lab(S, M, 2, a ? 226 : 218, 'Palmar', null, { a: 'start', c: 'k m', renk: 'muted' });
      }
      const inis = ara(g, 0, 50), cek = ara(g, 50, 100), ty = cek > 0 ? lerp(188, 40, cek) : lerp(10, 188, inis), kb = yum(inis, 0.88, 1) * (1 - yum(cek, 0, 0.15)) * 9;
      let z = yol(`M28 124C24 76 60 46 120 40C210 32 330 46 396 82C436 104 444 146 416 166C376 190 300 184 250 186C${236} 186 ${226} ${187 + kb * 1.6} ${204} ${187 + kb * 1.6}C184 ${187 + kb * 1.6} 176 186 160 190C110 202 34 194 28 124Z`, V('piel'), V('derik'), 2.4);
      z += desen('pr-l', 'lif', 4) + kas('M60 150C110 140 170 146 206 152C260 152 340 144 404 144C398 162 340 170 270 170C180 172 90 182 60 150Z', 'pr-l');
      const B = [[88, 112, 34, 30], [166, 100, 21, 25], [232, 100, 20, 24], [296, 108, 19, 22], [362, 122, 20, 20]];
      z += B.map(([x, y, a, b], i) => elp(x, y, a, b, V('hueso'), i === 2 ? 'accent' : V('kemikk'), i === 2 ? 3.4 : 2) + elp(x, y, a * 0.62, b * 0.62, V('yag'), V('kemikk'), 1) + elp(x, y - b - 7, 9, 3, V('tendon'), V('kemikk'), 1.2) + elp(x, y + b + 10, 10, 5, V('tendon'), V('kemikk'), 1.2)).join('');
      const sin = (x, y, d) => elp(x, y, 5.5, 5, d ? 'clin' : V('nervio'), 'ink', 1.3);
      if (cek > 0) z += yol(`M203 186C199 160 202 ${lerp(170, 90, cek)} 204 ${n1(ty)}H210C210 ${lerp(170, 90, cek)} 213 160 208 186Z`, 'clin', 'clin', 5 * cek, 0.62);
      z += sin(203, 148, cek > 0.3) + sin(204, 70, cek > 0.85) + sin(263, 150, 0) + sin(264, 74, 0) + sin(132, 150, 0) + sin(328, 152, 0);
      z += yol('M255 34V186', 'none', 'clin', 2.4, 1, 'stroke-dasharray:6 5') + igne(209, ty - 215, 209, ty, 2.6);
      let o = gr(M, z);
      o += lab(S, M, 346, S.dar ? 12 : 24, S.dar ? ['Luego borde', 'lateral'] : 'Luego borde lateral', [262, 46], { renk: 'clin', c: 'b k' }) + lab(S, M, 88, 117, '1.', null, { c: 'b k' }) + lab(S, M, 232, 105, '3.', null, { c: 'b k' }) + lab(S, M, 362, 127, '5.', null, { c: 'b k' });
      o += lab(S, M, S.dar ? 44 : 36, S.dar ? 20 : 28, 'Dorso', null, {}) + lab(S, M, S.dar ? 60 : 60, 222, 'Planta', null, {}) + lab(S, M, 300, 222, 'Nervio digital', [264, 154], {}) + lab(S, M, 10, S.dar ? 250 : 130, S.dar ? 'Medial' : 'Med.', null, { a: S.dar ? 'start' : 'middle', c: 'b k' }).replace('Med.', '') + lab(S, M, 448, S.dar ? 250 : 222, 'Lateral', null, { a: 'end', c: 'b k' });
      if (!S.dar) o += lab(S, M, 8, 222, '', null) + lab(S, M, 0, 60, 'Medial', null, { a: 'start', c: 'b k' });
      if (kb > 1) o += lab(S, M, 176, S.dar ? 236 : 226, 'Piel algo elevada', [200, 194], { c: 'b k', renk: 'warn' });
      if (cek > 0) o += S.rozet(M.x + 168 * M.k, M.y + 222 * M.k, '1–3 mL', { dolgu: 'clin-soft', renk: 'clin' });
      return o;
    },
    metin: (p) => (p.s === 'el' ? `<b>Dedo de la mano.</b> La aguja entra por la piel palmar, en la base del dedo, hasta el tejido subcutáneo, sin entrar en la vaina. Se anestesian las falanges media y distal completas y la cara palmar de la falange proximal; el dorso proximal puede conservar la sensibilidad.${k8(837)}` : p.g <= 50 ? `<b>Dedo del pie.</b> La aguja desciende desde dorsal hasta la planta a lo largo del borde medial del metatarsiano; deténgase cuando la piel de la planta se eleve ligeramente.${k8(844)}` : `<b>Dedo del pie.</b> Al retirar la aguja, 1–3 mL; repita lo mismo en el borde lateral.${k8(844)}`)
  });
})();
