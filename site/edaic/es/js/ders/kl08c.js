(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const f = (v) => Math.round(v * 10) / 10;
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const yum = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
  const st = (S, fill, stroke, w, ek) => `style="fill:${S.renk(fill || 'none')};stroke:${S.renk(stroke || 'none')};stroke-width:${w}${ek || ''}"`;
  const P = (S, d, fill, stroke, w = 1.6, ek = '') => `<path d="${d}" ${st(S, fill, stroke, w, ';stroke-linejoin:round;stroke-linecap:round' + ek)}/>`;
  const C = (S, x, y, r, fill, stroke, w = 1.4, ek = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" ${st(S, fill, stroke, w, ek)}/>`;
  const E = (S, x, y, rx, ry, fill, stroke, w = 1.4, ek = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" ${st(S, fill, stroke, w, ek)}/>`;
  const G = (tx, ty, sc, ic) => `<g transform="translate(${f(tx)} ${f(ty)}) scale(${sc})">${ic}</g>`;
  const AYNA = (ic) => `<g transform="translate(380 0) scale(-1 1)">${ic}</g>`;
  const nabiz = (t, h = 3) => 0.5 + 0.4 * Math.sin(t * h);

  function rozetNo(S, x, y, n) {
    return C(S, x, y, 10, 'ink', 'paper', 1.5) + S.t(x, y + 4.5, String(n), { a: 'middle', c: 'b k', renk: 'paper' });
  }
  // Numaralı açıklama listesi (her öğe satır dizisi)
  function lejant(S, items, x, y0) {
    let y = y0, s = '';
    items.forEach((sat, i) => {
      s += rozetNo(S, x + 10, y, i + 1) + S.t(x + 27, y + 5, sat, { c: 'k', lh: 16 });
      y += 16 * sat.length + 12;
    });
    return s;
  }
  // Geniş ekranda çizgili etiket sütunu, dar ekranda numara + alt lejant
  function etiket(S, items, o) {
    if (!S.dar) {
      const sir = items.slice().sort((a, b) => a.y - b.y), n = sir.length;
      const ara = n > 1 ? (o.y1 - o.y0) / (n - 1) : 0;
      return sir.map((it, k) => {
        const ly = n > 1 ? o.y0 + k * ara : (o.y0 + o.y1) / 2;
        return S.cizgi([ [it.x, it.y], [o.lx - 18, ly], [o.lx - 6, ly] ], { renk: 'muted', w: 1 })
          + C(S, it.x, it.y, 3, 'ink', 'paper', 1)
          + S.t(o.lx, ly + 5, it.ad, { c: 'k' + (it.b ? ' b' : ''), renk: it.renk });
      }).join('');
    }
    return items.map((it, i) => rozetNo(S, it.x, it.y, i + 1)).join('') + lejant(S, items.map((it) => [it.ad]), 6, o.dy);
  }

  /* Omur, aksiyel kesit (orijin gövde merkezi, ön = −y). o.ven: epidural ven genişliği 0–1 */
  function omurAks(S, o = {}) {
    const ven = o.ven ?? 0.25;
    let s = P(S, 'M-22 14L-24 34L-46 24L-52 31L-27 47L-7 61L-5 84L5 84L7 61L27 47L52 31L46 24L24 34L22 14Z', 'chip', 'muted', 1.3)
      + P(S, 'M-30 -4C-30 -27 30 -27 30 -4C30 15 13 20 0 16C-13 20 -30 15 -30 -4Z', 'chip', 'muted', 1.3)
      + C(S, 0, 34, 14, 'paper', 'muted', 1)
      + C(S, -8, 24, 2 + ven * 4, 'crit-soft', 'crit', 1) + C(S, 8, 24, 2 + ven * 4, 'crit-soft', 'crit', 1)
      + C(S, 0, 36, 10, 'basic-soft', 'basic', 1);
    if (o.kauda) s += [ [-4, 33], [3, 32], [-2, 39], [5, 39], [0, 43] ].map(([x, y]) => C(S, x, y, 1.6, 'basic', 'none')).join('');
    else s += C(S, 0, 36, 5.5, 'clin-soft', 'clin', 1.2);
    if (o.disk) s += P(S, 'M-10 19C-7 31 7 31 10 19Z', 'crit-soft', 'crit', 1.2);
    if (o.vida) {
      [-1, 1].forEach((k) => {
        s += S.cizgi([ [k * 34, 64], [k * 11, -14] ], { renk: 'ink', w: 4.5 })
          + [0.25, 0.4, 0.55, 0.7, 0.85].map((u) => {
            const x = k * (34 - 23 * u), y = 64 - 78 * u;
            return S.cizgi([ [x - 4, y - 1.2 * k], [x + 4, y + 1.2 * k] ], { renk: 'paper', w: 1.2 });
          }).join('')
          + C(S, k * 35, 67, 5, 'muted', 'ink', 1.2);
      });
    }
    return s;
  }

  /* Omurga, yan (midsagittal) görünüm: baş solda, arka yukarıda. Gövdeler y 190–234. */
  function omurYan(S, n, x0, g) {
    let s = '';
    const xs = [];
    for (let i = 0; i < n; i++) {
      const x = x0 + i * (52 + g);
      xs.push(x + 26);
      s += P(S, `M${f(x + 3)} 190Q${f(x + 26)} 196 ${f(x + 49)} 190L${f(x + 52)} 194L${f(x + 52)} 230L${f(x + 49)} 234Q${f(x + 26)} 228 ${f(x + 3)} 234L${f(x)} 230L${f(x)} 194Z`, 'chip', 'muted', 1.3);
      s += P(S, `M${f(x + 6)} 160L${f(x + 46)} 160L${f(x + 44)} 150L${f(x + 44)} 104Q${f(x + 36)} 96 ${f(x + 28)} 104L${f(x + 18)} 150Z`, 'chip', 'muted', 1.3);
      if (i < n - 1) s += S.kutu(x + 53, 195, Math.max(4, g - 2), 34, { dolgu: 'basic-soft', renk: 'basic', r: 5, w: 1 });
    }
    return { s, xs, son: x0 + n * 52 + (n - 1) * g };
  }

  /* Sella bölgesi, koronal kesit (merkez x 190). o.k: kitle büyümesi 0–100, o.kan: kanama 0–1 */
  function koronal(S, o = {}) {
    const k = o.k ?? 20, r = 12 + 0.5 * k, top = 230 - 2 * r;
    const comp = Math.max(0, 161 - top), chUp = Math.min(22, comp * 0.6), chRy = Math.max(3.5, 8 - comp * 0.15);
    const bez = cl((k - 40) / 60, 0, 1);
    let s = '';
    const lob = P(S, 'M14 70C54 46 104 56 116 96C124 132 108 170 82 182C46 190 18 160 14 120Z', 'clin-soft', 'clin', 1.2);
    s += lob + AYNA(lob);
    s += P(S, 'M150 66C152 54 228 54 230 66L224 116C212 124 168 124 156 116Z', 'clin-soft', 'clin', 1.2) + S.cizgi([ [190, 60], [190, 112] ], { renk: 'paper', w: 4 });
    s += P(S, 'M40 204L140 188C146 188 150 192 152 198C158 222 172 234 190 234C208 234 222 222 228 198C230 192 234 188 240 188L340 204L340 304L40 304Z', 'chip', 'muted', 1.4);
    const sin = P(S, 'M84 252C84 246 100 244 186 246L186 294L92 294C86 294 84 290 84 286Z', 'paper', 'muted', 1.2);
    s += sin + AYNA(sin);
    const kav = P(S, 'M150 194C152 170 146 152 128 150C112 150 102 162 104 178C105 188 110 192 118 196Z', 'basic-soft', 'basic', 1.2)
      + C(S, 130, 170, 9, 'crit-soft', 'crit', 1.4)
      + [ [114, 159], [108, 169], [109, 181], [137, 186] ].map(([x, y]) => C(S, x, y, 3.3, 'accent-soft', 'accent', 1.2)).join('');
    s += kav + AYNA(kav);
    s += S.cizgi([ [190, 118], [190, 200] ], { renk: 'clin', w: 6 });
    if (r < 18) s += E(S, 190, 214, 30, 16, 'clin-soft', 'clin', 1.4);
    else s += P(S, 'M152 200C154 224 170 236 190 236', 'none', 'clin', f(Math.max(2.5, 9 * (1 - bez))));
    let wW = 4;
    if (top < 196) wW = Math.min(30, (196 - top) * 0.5 + 8);
    s += S.cizgi([ [150, 192], [190 - wW - 2, 192] ], { renk: 'muted', w: 3 }) + S.cizgi([ [190 + wW + 2, 192], [230, 192] ], { renk: 'muted', w: 3 });
    if (top >= 196) s += C(S, 190, 230 - r, r, 'accent-soft', 'accent', 1.8);
    else {
      const dW = Math.min((196 - top) * 0.9 + 10, 62);
      s += P(S, `M${f(190 - wW)} 194C${f(190 - wW - 14)} 210 172 231 190 231C208 231 ${f(190 + wW + 14)} 210 ${f(190 + wW)} 194C${f(190 + dW)} 192 ${f(190 + dW * 0.8)} ${f(top)} 190 ${f(top)}C${f(190 - dW * 0.8)} ${f(top)} ${f(190 - dW)} 192 ${f(190 - wW)} 194Z`, 'accent-soft', 'accent', 1.8);
    }
    if (o.kan) s += E(S, 190, (top + 231) / 2 + 4, r * 0.6, r * 0.5, 'crit', 'none', 0, `;opacity:${f(0.75 * o.kan)}`);
    s += E(S, 190, 153 - chUp, 30 + comp * 0.15, chRy, 'warn-soft', 'warn', 1.6);
    return { s, top, comp, bez };
  }

  /* Kafa tabanı, midsagittal kesit (ön solda). 0–360 × 0–300 */
  const T_YOL = [ [6, 256], [90, 244], [186, 238], [212, 214], [252, 194], [288, 166] ];
  const K_YOL = [ [150, 4], [156, 40], [196, 84], [240, 104], [268, 122] ];
  function sagittal(S, o = {}) {
    let s = '';
    s += P(S, 'M0 14C80 8 180 16 250 40L246 50C176 28 80 22 0 26Z', 'chip', 'muted', 1.3);
    if (o.flep) s += S.cizgi([ [134, 15], [168, 21] ], { renk: 'paper', w: 10 }) + S.cizgi([ [134, 15], [168, 21] ], { renk: 'basic', w: 1.2, kesik: true });
    s += P(S, 'M0 30C60 20 170 28 236 54C256 64 262 80 256 96L236 100C200 98 150 100 100 102L0 106Z', 'clin-soft', 'clin', 1.2);
    s += P(S, 'M250 64C280 54 322 64 332 84C336 96 320 104 302 104C292 104 286 102 280 100C262 96 246 84 250 64Z', 'clin-soft', 'clin', 1.2);
    s += P(S, 'M0 106L236 100L262 112L262 122L238 112L0 118Z', 'chip', 'muted', 1.3);
    s += P(S, 'M238 112L262 112C266 112 268 118 270 126C274 150 282 158 294 158C306 158 314 150 316 130C317 120 322 112 330 112L338 116C342 170 352 240 356 296L332 296C326 260 316 248 300 244L214 244C206 244 202 238 202 230L202 160C202 140 214 118 238 112Z', 'chip', 'muted', 1.4);
    s += P(S, 'M214 168C214 160 222 156 232 160C250 168 264 170 280 170C296 170 304 176 304 188L304 226C304 232 298 236 290 236L222 236C216 236 214 232 214 226Z', 'paper', 'muted', 1.2);
    s += P(S, 'M110 145C140 136 170 138 196 150C180 158 140 158 110 145Z', 'clin-soft', 'clin', 1)
      + P(S, 'M60 180C100 165 160 165 196 180C176 192 100 194 60 180Z', 'clin-soft', 'clin', 1)
      + P(S, 'M40 225C80 205 150 205 190 220C170 232 80 236 40 225Z', 'clin-soft', 'clin', 1);
    s += P(S, 'M0 250L196 252L200 262L0 264Z', 'chip', 'muted', 1.3);
    s += P(S, 'M214 244C230 250 240 262 244 300L332 300L332 296C326 260 316 248 300 244Z', 'clin-soft', 'clin', 1);
    s += S.cizgi([ [288, 102], [292, 138] ], { renk: 'clin', w: 5 });
    s += E(S, 294, 146, 20, 11, 'clin-soft', 'clin', 1.4);
    if (o.d) {
      const r = o.d * 2, ry = o.uz ? r * 1.7 : r;
      s += E(S, 294, 157 - ry, r, ry, 'accent-soft', 'accent', 1.8, ';opacity:.92');
    }
    s += E(S, 270, 110, 11, 5.5, 'warn-soft', 'warn', 1.4);
    s += S.cizgi([ [272, 130], [286, 132] ], { renk: 'muted', w: 2.5 }) + S.cizgi([ [298, 132], [316, 128] ], { renk: 'muted', w: 2.5 });
    const rota = (pts, aktif, renk) => aktif
      ? S.ok(pts, { renk, w: 3 }) + S.akis(pts, o.t || 0, { renk, n: 3, r: 4, hiz: 0.3 })
      : S.cizgi(pts, { renk: 'muted', w: 1.5, kesik: true });
    if (o.rota) {
      s += rota(T_YOL, o.rota === 'trans' || o.rota === 'sinir', o.rota === 'sinir' ? 'warn' : 'ok');
      if (o.kranio !== false) s += rota(K_YOL, o.rota === 'kranio' || o.rota === 'sinir', o.rota === 'sinir' ? 'warn' : 'basic');
    }
    if (o.etiket !== false) {
      const t = (x, y, a, m) => S.t(x, y, m, { a, c: 'k' });
      s += t(40, 72, 'start', 'Lóbulo frontal') + t(300, 52, 'middle', 'Hipotálamo') + t(256, 96, 'end', 'Quiasma')
        + t(318, 150, 'start', 'Hipófisis') + t(259, 208, 'middle', 'Seno esfenoidal') + t(14, 140, 'start', 'Cavidad nasal')
        + t(40, 284, 'start', 'Paladar duro') + t(352, 270, 'end', 'Clivus');
    }
    return s;
  }

  /* ---------- 1) Cerrahi yaklaşım: aksiyel kesitler ---------- */
  function evreOA(t) {
    const u = t >= 10 ? 6 : t % 10;
    if (u < 3.5) return [0, 'sup'];
    if (u < 5) return [180 * yum((u - 3.5) / 1.5), 'don'];
    if (u < 8.5) return [180, 'pron'];
    return [180 + 180 * yum((u - 8.5) / 1.5), 'don'];
  }
  VIZ.kl08c_plan = (el) => SEKIL.sahne(el, {
    baslik: 'Abordajes cervical anterior, transtorácico y combinado anterior–posterior de la columna', vb: [640, 270], vbDar: [360, 460], hareket: true, sure: 10,
    secenek: { id: 'y', ad: 'Abordaje quirúrgico', liste: [{ d: 'on', ad: 'Cervical anterior' }, { d: 'tt', ad: 'Transtorácico' }, { d: 'oa', ad: 'Ant. + post.' }] },
    ciz: (S, t, p) => {
      const T = ([x, y]) => ({ x: x - 30, y: y - 36 });
      let ic = '', items = [];
      const hale = (x, y, r) => C(S, x, y, r, 'none', 'crit', 1.6, `;stroke-dasharray:3 3;opacity:${f(nabiz(t))}`);
      if (p.y === 'on') {
        ic += P(S, 'M210 52C290 52 338 110 336 172C334 240 280 292 210 292C140 292 86 240 84 172C82 110 130 52 210 52Z', 'paper', 'ink', 2);
        const kas = P(S, 'M150 230C150 210 175 205 190 216L195 286C175 288 150 270 150 230Z', 'crit-soft', 'none', 0, ';opacity:.7');
        ic += kas + AYNA(kas);
        ic += G(210, 185, 1.1, omurAks(S, { disk: true }));
        const tir = P(S, 'M186 80C170 70 156 84 158 104C160 118 172 122 182 114C176 104 178 90 186 80Z', 'warn-soft', 'warn', 1.2);
        ic += tir + AYNA(tir);
        ic += P(S, 'M190 104A22 22 0 1 1 230 104Z', 'bg', 'none') + P(S, 'M190 104A22 22 0 1 1 230 104', 'none', 'muted', 5) + S.cizgi([ [190, 104], [230, 104] ], { renk: 'clin', w: 2 });
        ic += E(S, 222, 124, 16, 8, 'clin-soft', 'clin', 1.4);
        [ [150, 128], [270, 128]].forEach(([x, y], i) => { ic += E(S, i ? x + 22 : x - 22, y + 4, 12, 9, 'basic-soft', 'basic', 1.4) + C(S, x, y, 9, 'crit-soft', 'crit', 1.6); });
        [ [194, 111], [238, 112], [168, 160], [252, 160]].forEach(([x, y]) => { ic += C(S, x, y, 3.6, 'accent', 'paper', 1); });
        const yol = [ [92, 96], [140, 104], [170, 118], [186, 140], [200, 154] ];
        ic += S.ok(yol, { renk: 'accent', w: 3 }) + S.akis(yol, t, { renk: 'accent', n: 3, r: 4, hiz: 0.35 });
        ic += hale(210, 92, 27) + hale(222, 124, 19) + hale(270, 128, 14) + hale(292, 132, 16);
        items = [
          { ...T([210, 74]), ad: 'Tráquea' }, { ...T([230, 128]), ad: 'Esófago' }, { ...T([238, 112]), ad: 'Nervio laríngeo recurrente' },
          { ...T([252, 160]), ad: 'Cadena simpática' }, { ...T([270, 128]), ad: 'Arteria carótida' }, { ...T([300, 132]), ad: 'Vena yugular interna' },
          { ...T([210, 211]), ad: 'Hernia discal, compresión medular', renk: 'crit' }, { ...T([100, 98]), ad: 'Vía de acceso cervical anterior', renk: 'accent', b: 1 }
        ];
      } else if (p.y === 'tt') {
        ic += P(S, 'M210 46C326 46 362 112 358 172C354 246 302 292 210 292C118 292 66 246 62 172C58 112 94 46 210 46Z', 'paper', 'ink', 2);
        const ak = 'M150 64C112 66 80 112 80 172C80 232 118 268 168 266C190 264 194 240 186 220C178 198 180 176 188 160C198 142 186 92 150 64Z';
        ic += `<g transform="translate(186 170) scale(0.42) translate(-186 -170)">${P(S, ak, 'line', 'muted', 3)}</g>`;
        const sc = f(0.95 + 0.05 * Math.sin(t * 2.2));
        ic += `<g transform="translate(234 170) scale(${sc}) translate(-234 -170)">${AYNA(P(S, ak, 'clin-soft', 'clin', 1.4))}</g>`;
        ic += G(210, 200, 0.95, omurAks(S));
        ic += C(S, 244, 184, 12, 'crit-soft', 'crit', 1.6);
        ic += P(S, 'M196 70C226 58 272 72 274 104C276 132 252 148 226 146C196 144 168 128 170 102C172 86 182 76 196 70Z', 'crit-soft', 'crit', 1.6) + P(S, 'M222 72C214 96 214 120 226 146', 'none', 'crit', 1.2);
        const yol = [ [36, 150], [66, 160], [120, 178], [186, 196] ];
        ic += S.ok(yol, { renk: 'accent', w: 3 }) + S.akis(yol, t, { renk: 'accent', n: 3, r: 4, hiz: 0.35 }) + hale(244, 184, 17);
        items = [
          { ...T([165, 172]), ad: 'Pulmón colapsado (lado quirúrgico)' }, { ...T([226, 104]), ad: 'Corazón' }, { ...T([300, 170]), ad: 'Pulmón ventilado: ventilación unipulmonar', renk: 'clin', b: 1 },
          { ...T([244, 184]), ad: 'Aorta: hemorragia súbita masiva', renk: 'crit' }, { ...T([210, 192]), ad: 'Vértebra torácica' }, { ...T([60, 156]), ad: 'Vía de acceso transtorácica', renk: 'accent', b: 1 }
        ];
      } else {
        const [a, ev] = evreOA(t), rad = a * Math.PI / 180;
        const R = ([x, y]) => [210 + (x - 210) * Math.cos(rad) - (y - 162) * Math.sin(rad), 162 + (x - 210) * Math.sin(rad) + (y - 162) * Math.cos(rad)];
        let g = P(S, 'M210 44C300 44 350 98 352 160C354 226 300 278 210 280C120 278 66 226 68 160C70 98 120 44 210 44Z', 'paper', 'ink', 2);
        g += E(S, 170, 92, 26, 16, 'clin-soft', 'clin', 1) + E(S, 240, 86, 30, 18, 'clin-soft', 'clin', 1) + E(S, 206, 116, 24, 12, 'clin-soft', 'clin', 1);
        g += E(S, 150, 186, 16, 24, 'crit-soft', 'none', 0, ';opacity:.7') + E(S, 270, 186, 16, 24, 'crit-soft', 'none', 0, ';opacity:.7');
        const pk = P(S, 'M196 246C182 232 160 230 150 246C144 262 160 276 190 272Z', 'crit-soft', 'none', 0, ';opacity:.7');
        g += pk + AYNA(pk);
        g += G(210, 190, 1.1, omurAks(S, { kauda: true, vida: ev !== 'sup' }));
        g += C(S, 228, 142, 11, 'crit-soft', 'crit', 1.6) + E(S, 192, 144, 13, 9, 'basic-soft', 'basic', 1.4);
        if (ev === 'sup') {
          const yol = [ [210, 18], [210, 70], [210, 112], [210, 150], [210, 166] ];
          g += S.ok(yol, { renk: 'accent', w: 3 }) + S.akis(yol, t, { renk: 'accent', n: 3, r: 4, hiz: 0.35 }) + hale(228, 142, 16) + hale(192, 144, 17);
        }
        ic += `<g transform="rotate(${f(a)} 210 162)">${g}</g>`;
        const RT = (pt) => T(R(pt));
        items = [ { ...RT([228, 142]), ad: 'Aorta', renk: 'crit' }, { ...RT([192, 144]), ad: 'Vena cava inferior' }, { ...RT([210, 178]), ad: 'Cuerpo vertebral lumbar' } ];
        if (ev !== 'sup') items.push({ ...RT([188, 222]), ad: 'Tornillo pedicular', b: 1 });
        ic += '';
        var rz = S.rozet(S.dar ? 74 : 72, 14, ev === 'sup' ? 'Supino · fase ant.' : ev === 'pron' ? 'Prono · fase post.' : 'Se gira al paciente', { dolgu: ev === 'don' ? 'warn-soft' : 'accent-soft', renk: ev === 'don' ? 'warn' : 'accent' });
      }
      return `<g transform="translate(-30 -36)">${ic}</g>` + etiket(S, items, { lx: 384, y0: 22, y1: 250, dy: 268 }) + (rz || '');
    },
    metin: (p, t) => {
      if (p.y === 'on') return 'El abordaje cervical anterior en decúbito supino facilita el manejo anestésico, pero pueden lesionarse la tráquea, el esófago, el nervio laríngeo recurrente, la cadena simpática, la arteria carótida y la vena yugular que se encuentran en el trayecto. [[K7 s. 1136]] En el adulto, la hernia discal se localiza con frecuencia en el nivel cervical quinto o sexto. [[K7 s. 1135]]';
      if (p.y === 'tt') return 'Cuando se accede a la columna a través del tórax, se colapsa el pulmón del lado quirúrgico; el abordaje transtorácico requiere ventilación unipulmonar. [[K7 s. 1136]] En las intervenciones torácicas, la lesión de un gran vaso vecino puede causar una hemorragia súbita y masiva. [[K7 s. 1138]]';
      const ev = evreOA(t)[1];
      return 'Cuando se combinan los abordajes anterior y posterior, se recoloca al paciente a mitad de la intervención. [[K7 s. 1136]] '
        + (ev === 'sup' ? 'En la fase anterior, la aorta y la vena cava se encuentran justo delante de la columna; en las intervenciones lumbares, la lesión de un gran vaso puede causar una hemorragia masiva súbita. [[K7 s. 1138]]'
          : 'En la fase posterior se realiza la instrumentación con tornillos pediculares; una distracción excesiva puede lesionar la médula espinal. [[K7 s. 1136]]');
    }
  });

  VIZ.kl08c_pron = (el) => SEKIL.cizim(el, {
    baslik: 'Cabeza, tórax, abdomen y brazo del paciente en decúbito prono',
    giris: 'Examine por orden el soporte de la cabeza, la carga que soporta el tórax y el espacio bajo el abdomen. [[K7 s. 1137]]',
    gorunumler: [
      { ad: 'Con cojín', resim: '../img/klinik/08c-pron.webp', en: 1024, boy: 342, kirp: [0, 0, 625, 217],
        noktalar: [
          { x: 71, y: 111, ad: 'Reposacabezas', metin: 'Compruebe la cara a intervalos y verifique que los ojos, la nariz y las orejas no sufren presión. [[K7 s. 1137]]' },
          { x: 253, y: 155, ad: 'Soporte torácico', metin: 'Soportes paralelos sostienen ambos lados del tórax, lo que facilita la ventilación. [[K7 s. 1137]]' },
          { x: 396, y: 150, ad: 'Abdomen libre', metin: 'Dejar el abdomen libre puede aliviar el aumento de presión en las venas epidurales. [[K7 s. 1137]]' },
          { x: 422, y: 106, ad: 'Brazo junto al tronco', metin: 'El brazo puede mantenerse cómodamente junto al tronco o extenderse con el codo flexionado, sin llevar el hombro a una abducción excesiva. [[K7 s. 1137]]' }
        ] },
      { ad: 'Tres clavos', resim: '../img/klinik/08c-pron-pim.webp', en: 1024, boy: 572,
        noktalar: [
          { x: 215, y: 185, ad: 'Fijador de tres clavos', metin: 'En las intervenciones largas puede elegirse la fijación con clavos o pinza para liberar por completo la cara de la compresión; el cuello se mantiene neutro. [[K7 s. 1136–1137]]' },
          { x: 205, y: 265, ad: 'Cara y ojos libres', metin: 'La cara queda libre; los globos oculares se protegen de la abrasión corneal y de la isquemia retiniana. [[K7 s. 1137]]' },
          { x: 370, y: 315, ad: 'Soporte torácico', metin: 'El tórax se apoya sobre soportes de espuma o gel, lo que facilita el movimiento de la caja torácica y la ventilación. [[K7 s. 1137]]' },
          { x: 485, y: 315, ad: 'Espacio bajo el abdomen', metin: 'El abdomen cuelga libremente entre los soportes del tórax y de la pelvis; disminuyen la compresión de la vena cava y la congestión de las venas epidurales. [[K7 s. 1137]]' },
          { x: 255, y: 366, ad: 'Apoyabrazos con codo flexionado', metin: 'Los brazos se colocan sobre soportes acolchados con los codos flexionados, y el hombro se protege de la abducción excesiva. [[K7 s. 1137]]' }
        ] }
    ]
  });

  /* ---------- 2) Karın basısı → epidural venler ---------- */
  VIZ.kl08c_ven = (el) => SEKIL.sahne(el, {
    baslik: 'Presión abdominal, vena cava y venas epidurales en decúbito prono', vb: [640, 300], vbDar: [360, 590], hareket: true,
    secenek: { id: 'k', ad: 'Abdomen', liste: [{ d: 'serbest', ad: 'Abdomen libre' }, { d: 'bas', ad: 'Mesa que comprime el abdomen' }] },
    ciz: (S, t, p) => {
      const b = p.k === 'bas';
      let a = '';
      if (!b) a += S.kutu(84, 204, 36, 58, { dolgu: 'chip', renk: 'muted', kesik: true, r: 10 }) + S.kutu(260, 204, 36, 58, { dolgu: 'chip', renk: 'muted', kesik: true, r: 10 });
      a += S.kutu(30, 262, 320, 12, { dolgu: 'chip', renk: 'muted', r: 3 });
      a += P(S, b ? 'M190 56C262 54 306 72 312 128C318 188 300 258 254 262L126 262C80 258 62 188 68 128C74 72 118 54 190 56Z'
        : 'M190 56C260 54 300 70 304 120C308 180 280 238 190 244C100 238 72 180 76 120C80 70 120 54 190 56Z', 'paper', 'ink', 2);
      const pk = P(S, 'M150 72C134 82 132 106 148 118L176 112L182 70Z', 'crit-soft', 'none', 0, ';opacity:.7');
      a += pk + `<g transform="translate(380 0) scale(-1 1)">${pk}</g>`;
      a += E(S, 140, 172, 14, 18, 'crit-soft', 'none', 0, ';opacity:.7') + E(S, 240, 172, 14, 18, 'crit-soft', 'none', 0, ';opacity:.7');
      a += `<g transform="translate(190 150) scale(1.05 -1.05)">${omurAks(S, { ven: b ? 1 : 0.1, kauda: true })}</g>`;
      a += (b ? E(S, 140, 238, 26, 12, 'clin-soft', 'clin', 1) + E(S, 196, 242, 30, 13, 'clin-soft', 'clin', 1) + E(S, 250, 236, 24, 12, 'clin-soft', 'clin', 1)
        : E(S, 152, 222, 22, 12, 'clin-soft', 'clin', 1) + E(S, 200, 226, 24, 12, 'clin-soft', 'clin', 1) + E(S, 240, 214, 18, 10, 'clin-soft', 'clin', 1));
      a += b ? E(S, 170, 200, 19, 4, 'basic-soft', 'basic', 1.6) : E(S, 170, 196, 12, 10, 'basic-soft', 'basic', 1.6);
      a += C(S, 210, 194, 10, 'crit-soft', 'crit', 1.6);
      a += S.cizgi([ [176, 57], [204, 57] ], { renk: 'crit', w: 2.5 });
      a += S.akis([ [190, 114], [190, 84], [190, 46] ], t, { renk: 'crit', n: b ? 5 : 1, hiz: b ? 0.55 : 0.2, r: 3.2 });
      if (b) a += S.ok([ [130, 296], [130, 278] ], { renk: 'warn', w: 3 }) + S.ok([ [250, 296], [250, 278] ], { renk: 'warn', w: 3 });
      // venöz dönüş yolları (yan görünüm, şematik)
      const h = (x) => b ? 11 - 8 * Math.exp(-Math.pow((x - 120) / 20, 2)) : 11;
      const xs = []; for (let x = 20; x <= 226; x += 6) xs.push(x);
      const vci = 'M' + xs.map((x) => `${x} ${f(100 - h(x))}`).join('L') + 'L' + xs.slice().reverse().map((x) => `${x} ${f(100 + h(x))}`).join('L') + 'Z';
      const hp = b ? 8 : 4;
      const plx = 'M' + xs.map((x) => `${x} ${f(45 - hp + 2 * Math.sin(x / 8))}`).join('L') + 'L' + xs.slice().reverse().map((x) => `${x} ${f(45 + hp + 2 * Math.sin(x / 8))}`).join('L') + 'Z';
      let ins = S.t(0, 10, 'Vías del retorno venoso (esquema)', { c: 'b k' })
        + S.cizgi([ [16, 45], [16, 100] ], { renk: 'basic', w: 8 }) + S.cizgi([ [230, 45], [230, 100] ], { renk: 'basic', w: 8 })
        + P(S, plx, b ? 'crit-soft' : 'basic-soft', b ? 'crit' : 'basic', 1.3) + P(S, vci, 'basic-soft', 'basic', 1.4)
        + S.akis([ [22, 100], [226, 100] ], t, { renk: 'basic', n: b ? 2 : 6, hiz: b ? 0.12 : 0.45, r: 3.6 })
        + S.akis([ [22, 45], [226, 45] ], t, { renk: b ? 'crit' : 'basic', n: b ? 6 : 1, hiz: 0.35, r: 3 })
        + S.ok([ [234, 72], [252, 72] ], { renk: 'basic', w: 2.5 }) + S.t(236, 60, 'Corazón', { c: 'k' })
        + S.t(120, 29, 'Venas epidurales', { a: 'middle', c: 'k', renk: b ? 'crit' : undefined }) + S.t(120, b ? 145 : 130, 'Vena cava inferior', { a: 'middle', c: 'k' });
      if (b) ins += S.ok([ [120, 132], [120, 112] ], { renk: 'warn', w: 2.5 });
      const items = [
        { x: 198, y: 125, ad: b ? 'Venas epidurales dilatadas' : 'Venas epidurales', renk: b ? 'crit' : undefined, b: b ? 1 : 0 },
        { x: 170, y: 198, ad: b ? 'Vena cava comprimida' : 'Vena cava permeable' }, { x: 210, y: 194, ad: 'Aorta' },
        { x: 190, y: 50, ad: b ? '↑ Sangrado quirúrgico' : 'Campo quirúrgico', renk: b ? 'crit' : undefined }
      ];
      if (!b) items.push({ x: 102, y: 236, ad: 'Soporte torácico/pélvico' });
      if (S.dar) return G(-10, -30, 1, a) + etiket(S, items.map((it) => ({ ...it, x: it.x - 10, y: it.y - 30 })), { dy: 282 }) + G(60, 418, 1, ins);
      return a + etiket(S, items, { lx: 384, y0: 26, y1: 128 }) + G(370, 146, 1, ins);
    },
    metin: (p) => p.k === 'bas'
      ? 'La presión sobre el abdomen, sobre todo en el paciente obeso, impide el retorno venoso; las venas epidurales se distienden y la hemorragia aumenta durante la cirugía. [[K7 s. 1137]] Además, girar al paciente a decúbito prono puede cursar con hipotensión. [[K7 s. 1137]]'
      : 'Cuando los rodillos torácicos permiten que el abdomen cuelgue libremente, el aumento de la presión venosa disminuye. [[K7 s. 1137]] El tórax se apoya sobre rodillos paralelos o sobre los soportes especiales del marco; esto también facilita la ventilación. [[K7 s. 1137]]'
  });

  /* ---------- 3) Omurilik izlemi ---------- */
  VIZ.kl08c_izlem = (el) => SEKIL.sahne(el, {
    baslik: 'Monitorización de la función medular durante la distracción', vb: [640, 280], vbDar: [360, 530], hareket: true, sure: 10,
    secenek: { id: 'y', ad: 'Método de monitorización', liste: [{ d: 'tiva', ad: 'PESS/PEM · perfusión' }, { d: 'inh', ad: 'PESS/PEM · anestesia inhalatoria profunda + bloqueo' }, { d: 'uyan', ad: 'Prueba de despertar' }] },
    param: [{ id: 'd', ad: 'Distracción (esquema)', min: 0, max: 100, adim: 5, deger: 30 }],
    ciz: (S, t, p) => {
      const dis = p.d, g = 12 + 0.26 * dis, hasar = dis > 70;
      const kordF = hasar ? 1 - (dis - 70) / 30 * 0.8 : 1;
      const O = omurYan(S, 4, 14, g);
      const th = 12 - Math.max(0, dis - 40) * 0.08;
      let sp = O.s;
      sp += O.xs.map((xc) => `<g style="opacity:.5">${S.cizgi([ [xc, 124], [xc + 2, 224] ], { renk: 'ink', w: 6 })}${[140, 156, 196, 210].map((y) => S.cizgi([ [xc - 5, y], [xc + 6, y + 3] ], { renk: 'paper', w: 1.2 })).join('')}</g>`).join('');
      sp += S.cizgi([ [6, 163], [O.son + 6, 163] ], { renk: 'basic', w: 1 }) + S.cizgi([ [6, 183], [O.son + 6, 183] ], { renk: 'basic', w: 1 });
      sp += P(S, `M6 ${f(173 - th / 2)}L${f(O.son + 6)} ${f(173 - th / 2)}L${f(O.son + 6)} ${f(173 + th / 2)}L6 ${f(173 + th / 2)}Z`, hasar ? 'crit-soft' : 'clin-soft', hasar ? 'crit' : 'clin', 1.4);
      sp += O.xs.map((xc) => P(S, `M${xc - 7} 112L${xc - 7} 122L${xc + 7} 122L${xc + 7} 112`, 'none', 'ink', 2.5)).join('');
      sp += S.cizgi([ [O.xs[0] - 8, 117], [O.xs[3] + 8, 117] ], { renk: 'ink', w: 5 });
      if (dis > 4) sp += S.ok([ [O.xs[0] - 10, 117], [O.xs[0] - 30, 117] ], { renk: 'accent', w: 2.5 }) + S.ok([ [O.xs[3] + 10, 117], [O.xs[3] + 30, 117] ], { renk: 'accent', w: 2.5 });
      sp += S.t((O.xs[0] + O.xs[3]) / 2, 84, 'Tornillos pediculares, varilla y distracción', { a: 'middle', c: 'b k' });
      sp += S.cizgi([ [8, 178], [8, 252] ], { renk: 'muted', w: 1 }) + S.t(4, 266, hasar ? 'Médula en tensión' : 'Médula espinal', { c: 'k b', renk: hasar ? 'crit' : 'clin' });
      // monitör
      let m = S.kutu(0, 0, 270, 250, { dolgu: 'bg', renk: 'line', r: 12 });
      if (p.y !== 'uyan') {
        const ilac = p.y === 'tiva';
        const fM = (ilac ? 1 : 0.12) * kordF, fS = (ilac ? 1 : 0.55) * kordF;
        const mep = (x, A) => A * Math.exp(-Math.pow((x - 130) / 16, 2)) * Math.sin((x - 130) / 3.4);
        const sep = (x, A) => A * (-Math.exp(-Math.pow((x - 118) / 7, 2)) + 0.85 * Math.exp(-Math.pow((x - 140) / 9, 2)));
        const iz = (fn, y0, A) => { const pts = []; for (let x = 20; x <= 252; x += 2) pts.push([x, y0 - fn(x, A)]); return pts; };
        m += S.t(16, 24, 'PEM · resp. muscular', { c: 'b k' }) + S.t(16, 136, 'PESS · respuesta cortical', { c: 'b k' });
        if (fM < 0.95) m += S.cizgi(iz(mep, 80, 34), { renk: 'muted', w: 1.2, kesik: true });
        if (fS < 0.95) m += S.cizgi(iz(sep, 192, 30), { renk: 'muted', w: 1.2, kesik: true });
        m += S.cizgi(iz(mep, 80, 34 * fM), { renk: 'clin', w: 2 }) + S.cizgi(iz(sep, 192, 30 * fS), { renk: 'basic', w: 2 });
        m += S.cizgi([ [44, 70], [44, 90] ], { renk: 'accent', w: 2 }) + S.cizgi([ [44, 182], [44, 202] ], { renk: 'accent', w: 2 });
        const sx = 20 + ((t * 70) % 232);
        m += S.cizgi([ [sx, 34], [sx, 214] ], { renk: 'accent', w: 1, soluk: true });
        m += S.rozet(135, 234, hasar ? 'Amplitud reducida: ¿lesión medular?' : ilac ? 'Respuestas legibles' : 'El anestésico suprime las respuestas',
          { dolgu: hasar ? 'crit-soft' : ilac ? 'ok-soft' : 'warn-soft', renk: hasar ? 'crit' : ilac ? 'ok' : 'warn' });
      } else {
        const pts = [ [76, 60], [120, 60], [140, 168], [190, 168], [210, 60], [254, 60] ];
        m += S.t(16, 24, 'Profundidad anestésica', { c: 'b k' }) + S.t(16, 64, 'Profunda', { c: 'k m' }) + S.t(16, 172, 'Despierto', { c: 'k m' });
        m += S.cizgi([ [76, 168], [254, 168] ], { renk: 'line', w: 1, kesik: true });
        m += S.cizgi(pts, { renk: 'basic', w: 2.5 });
        m += S.cizgi([ [120, 40], [120, 186] ], { renk: 'accent', w: 1, kesik: true }) + S.t(120, 198, 'Distracción', { a: 'middle', c: 'k' })
          + S.t(165, 156, 'Prueba motora', { a: 'middle', c: 'k b' }) + S.t(262, 50, 'Profundizar', { a: 'end', c: 'k' });
        const u = (t % 10) / 10, mk = S.boyunca(pts, u);
        m += C(S, mk[0], mk[1], 6.5, 'accent', 'paper', 1.6);
        const test = u > 0.4 && u < 0.72;
        m += S.rozet(135, 230, !test ? 'N₂O–opioide o TIVA' : hasar ? 'Sin respuesta motora' : 'Función motora conservada',
          { dolgu: !test ? 'accent-soft' : hasar ? 'crit-soft' : 'ok-soft', renk: !test ? 'accent' : hasar ? 'crit' : 'ok' });
      }
      if (S.dar) return G(5, -70, 1, sp) + `<g transform="translate(12 212) scale(1.22)">${m}</g>`;
      return G(0, 0, 1, sp) + G(360, 20, 1, m);
    },
    metin: (p) => {
      const h = p.d > 70 ? ' Una distracción excesiva puede lesionar la médula espinal; la monitorización sirve para detectar esa lesión mientras continúa la cirugía. [[K7 s. 1136–1138]]' : '';
      if (p.y === 'tiva') return 'La monitorización continua de los potenciales evocados somatosensoriales y motores evita tener que despertar al paciente durante la cirugía; se usa una perfusión de propofol, de un opioide o de ketamina. [[K7 s. 1138]]' + h;
      if (p.y === 'inh') return 'Esta monitorización exige evitar la anestesia inhalatoria profunda y la parálisis neuromuscular; las respuestas suprimidas de la figura son esquemáticas. [[K7 s. 1138]]' + h;
      return 'Con óxido nitroso y opioides o con anestesia intravenosa total, se despierta al paciente tras la distracción y se evalúa la función motora; si se conserva el movimiento, se profundiza la anestesia. [[K7 s. 1138]]' + h;
    }
  });

  /* ---------- 4) Hipofiz kitlesinin bulguları: koronal kesit ---------- */
  VIZ.kl08c_bulgu = (el) => SEKIL.sahne(el, {
    baslik: 'Masa hipofisaria en crecimiento en un corte coronal de la silla turca', vb: [640, 290], vbDar: [360, 570], hareket: true, sure: 8,
    secenek: { id: 'd', ad: 'Evolución', liste: [{ d: 'adenom', ad: 'Adenoma de crecimiento lento' }, { d: 'apo', ad: 'Apoplejía (hemorragia dentro de la glándula)' }] },
    param: [{ id: 'k', ad: 'Crecimiento de la masa (esquema)', min: 0, max: 100, adim: 1, deger: 50 }],
    ciz: (S, t, p) => {
      const apo = p.d === 'apo', g = apo ? cl((t % 8) / 2.5, 0, 1) : 0;
      const k = Math.min(100, p.k + 35 * g);
      const K = koronal(S, { k, kan: apo ? Math.max(0.35, g) : 0 });
      let kor = K.s;
      if (!apo) kor += S.akis([ [206, 214], [236, 196], [258, 178] ], t, { renk: 'accent', n: 3, r: 2.6, hiz: 0.4 });
      kor += [ [114, 159, 'III'], [108, 169, 'IV'], [109, 181, 'V1'], [137, 186, 'VI']].map(([x, y, a]) => S.t(x - 6, y + 4, a, { a: 'end', c: 'k' })).join('');
      kor += S.t(130, 140, 'Seno cavernoso', { a: 'middle', c: 'k' }) + S.t(250, 220, 'ACI', { a: 'middle', c: 'k b', renk: 'crit' })
        + S.t(135, 276, 'Seno esfenoidal', { a: 'middle', c: 'k' });
      if (apo && g > 0.6) kor += S.rozet(190, 258, 'Inestabilidad hemodinámica', { dolgu: 'crit-soft', renk: 'crit' }) + S.rozet(190, 286, 'Hipoglucemia', { dolgu: 'crit-soft', renk: 'crit' });
      kor += S.t(226, 144 - Math.min(22, K.comp * 0.6), 'Quiasma óptico', { c: 'k b', renk: K.comp > 0 ? 'crit' : undefined });
      // görme alanı
      const v = cl(K.comp / 22, 0, 1);
      const goz = (cx, sol) => C(S, cx, 62, 34, 'paper', 'muted', 1.4)
        + P(S, `M${cx} 28A34 34 0 0 ${sol ? 0 : 1} ${cx} 96Z`, 'crit', 'none', 0, `;opacity:${f(0.8 * v)}`)
        + S.cizgi([ [cx, 26], [cx, 98] ], { renk: 'line', w: 1, kesik: true }) + C(S, cx, 62, 2.5, 'ink', 'none');
      const ga = S.t(0, 12, 'Campo visual', { c: 'b k' }) + goz(60, true) + goz(172, false)
        + S.t(60, 114, 'Ojo izq.', { a: 'middle', c: 'k m' }) + S.t(172, 114, 'Ojo der.', { a: 'middle', c: 'k m' })
        + S.t(20, 30, 'T', { a: 'middle', c: 'k m' }) + S.t(212, 30, 'T', { a: 'middle', c: 'k m' });
      // hormon salgısı
      const lev = (thr) => (1 - cl((K.bez - thr) / 0.15, 0, 1)) * (1 - (apo ? g : 0));
      const sat = [ ['PRL · adenoma', apo ? 1 - g : 1, 'accent'], ['1 · FSH/LH', lev(0.1)], ['2 · GH', lev(0.35)], ['3 · ACTH', lev(0.6)], ['4 · TSH', lev(0.85)]];
      let hs = S.t(0, 12, 'Secreción hormonal', { c: 'b k' });
      sat.forEach(([ad, l, rk], i) => {
        const y = 36 + i * 24, col = rk || (l > 0.5 ? 'ok' : 'crit');
        hs += S.t(0, y + 2, ad, { c: 'k' }) + S.kutu(96, y - 9, 130, 14, { dolgu: 'paper', renk: 'line', r: 4 });
        if (l > 0.03) hs += S.kutu(96, y - 9, 130 * l, 14, { dolgu: col + '-soft', renk: col, r: 4 });
        if (rk && l > 0.5) hs += S.t(222, y + 2, 'exceso ↑', { a: 'end', c: 'k b' });
      });
      if (S.dar) return `<g transform="translate(1 -36) scale(0.94)">${kor}</g>` + G(64, 262, 1, ga) + G(64, 400, 1, hs);
      return G(0, -38, 1, kor) + G(400, 6, 1, ga) + G(400, 146, 1, hs);
    },
    metin: (p, t) => {
      if (p.d === 'apo') return 'En raras ocasiones, la hemorragia dentro de la glándula causa apoplejía hipofisaria: pueden aparecer signos de una masa que se expande con rapidez, panhipopituitarismo agudo, inestabilidad hemodinámica e hipoglucemia. [[K7 s. 1141]]';
      const k = p.k;
      let m = k < 45
        ? 'Masa dentro de la silla turca. Los tumores funcionantes que secretan hormonas suelen dar síntomas pronto, con diámetros inferiores a 10 mm; la amenorrea y la galactorrea corresponden a un exceso de prolactina. [[K7 s. 1138–1141]]'
        : 'La masa supera el diafragma selar y se apoya en el quiasma óptico: se pierde el campo visual temporal en ambos ojos (hemianopsia bitemporal). [[K7 s. 1141]]';
      if (k > 46) m += ' A medida que se comprime la glándula sana, la secreción se altera por lo general en este orden: gonadotropinas, GH, ACTH y TSH. [[K7 s. 1141]]';
      if (k > 85) m += ' Los tumores no funcionantes pueden manifestarse en fases tardías también con signos de aumento de la presión intracraneal, como cefalea, náuseas y vómitos. [[K7 s. 1140–1141]]';
      return m + ' Las fases son esquemáticas.';
    }
  });

  /* ---------- 5) Sekretuar adenomun klinik yüzü ---------- */
  function femur(S, x0, x1, y, acik, ek = '') {
    const m = (x0 + x1) / 2;
    let s = P(S, `M${f(x0 + 52)} ${y - 14}Q${f(m)} ${y - 9} ${f(x1 - 56)} ${y - 15}L${f(x1 - 56)} ${y + 15}Q${f(m)} ${y + 10} ${f(x0 + 52)} ${y + 13}Z`, 'chip', 'muted', 1.4, ek)
      + P(S, `M${f(x0 + 30)} ${y - 18}L${f(x0 + 60)} ${y - 8}L${f(x0 + 60)} ${y + 13}L${f(x0 + 34)} ${y + 6}Z`, 'chip', 'muted', 1.4, ek)
      + P(S, `M${f(x0 + 50)} ${y - 20}C${f(x0 + 62)} ${y - 32} ${f(x0 + 82)} ${y - 24} ${f(x0 + 80)} ${y - 8}L${f(x0 + 58)} ${y - 6}Z`, 'chip', 'muted', 1.4, ek)
      + C(S, x0 + 20, y - 10, 19, 'chip', 'muted', 1.4, ek)
      + P(S, `M${f(x1 - 62)} ${y - 16}C${f(x1 - 40)} ${y - 32} ${f(x1 - 6)} ${y - 30} ${f(x1 - 4)} ${y - 6}C${f(x1 - 2)} ${y + 8} ${f(x1 - 10)} ${y + 30} ${f(x1 - 30)} ${y + 28}C${f(x1 - 44)} ${y + 28} ${f(x1 - 56)} ${y + 22} ${f(x1 - 62)} ${y + 16}Z`, 'chip', 'muted', 1.4, ek);
    if (acik != null) {
      const o = acik ? { renk: 'accent', w: 5 } : { renk: 'muted', w: 1.2, kesik: true };
      s += S.cizgi([ [x0 + 30, y - 26], [x0 + 38, y + 4] ], o) + S.cizgi([ [x1 - 40, y - 28], [x1 - 40, y + 26] ], o);
    }
    return s;
  }
  const MAND = 'M0 0C6 -6 14 -4 14 4L16 12C22 22 30 18 34 6L40 -6C44 4 44 24 50 44C54 56 60 62 70 64L128 66C136 66 142 72 142 82L140 100C138 108 130 110 120 110L30 108C14 108 4 102 0 90L-4 30C-6 18 -6 6 0 0Z';
  VIZ.kl08c_adenom = (el) => SEKIL.sahne(el, {
    baslik: 'Efecto de la hormona sobre el tejido diana en un adenoma secretor', vb: [640, 340], vbDar: [360, 540], hareket: true, sure: 6,
    secenek: { id: 'h', ad: 'Adenoma', liste: [{ d: 'acth', ad: 'ACTH (Cushing)' }, { d: 'acik', ad: 'GH · epífisis abiertas' }, { d: 'kapali', ad: 'GH · epífisis cerradas' }] },
    ciz: (S, t, p) => {
      const g = yum(cl((t % 6) / 4, 0, 1));
      if (p.h === 'acth') {
        let s = E(S, 50, 52, 26, 15, 'clin-soft', 'clin', 1.4) + C(S, 58, 54, 8, 'accent-soft', 'accent', 1.4)
          + S.cizgi([ [50, 37], [48, 14] ], { renk: 'clin', w: 5 });
        const yol = [ [70, 62], [120, 90], [170, 120], [214, 140] ];
        s += S.cizgi(yol, { renk: 'crit', w: 9 }) + S.cizgi(yol, { renk: 'crit-soft', w: 6 }) + S.akis(yol, t, { renk: 'accent', n: 4, r: 3.4, hiz: 0.4 });
        s += P(S, 'M150 238C150 214 190 206 230 210C276 214 300 226 298 250C296 276 262 290 224 288C206 287 200 276 186 274C168 272 150 262 150 238Z', 'crit-soft', 'crit', 1.4);
        const A = 'M150 222C160 168 196 138 222 136C250 138 288 170 298 222C262 212 188 212 150 222Z';
        const kat = (sc, fill, stroke, w, ek = '') => `<g transform="translate(224 196) scale(${sc}) translate(-224 -196)">${P(S, A, fill, stroke, w / sc, ek)}</g>`;
        s += kat(1, 'basic-soft', 'basic', 1.4) + kat(0.86, 'accent-soft', 'accent', 1.4 + nabiz(t) * 1.4) + kat(0.5, 'chip', 'muted', 1.2);
        const items = [ { x: 58, y: 54, ad: 'Adenoma hipofisario: ACTH ↑' }, { x: 176, y: 196, ad: 'Mineralocorticoide: independiente de la ACTH' },
          { x: 236, y: 168, ad: 'Glucocorticoide: dependiente de la ACTH', b: 1, renk: 'accent' }, { x: 260, y: 262, ad: 'Riñón' } ];
        const by = S.dar ? 440 : 290, bx = S.dar ? 10 : 20, bw = S.dar ? 340 : 600;
        let bar = S.t(bx, by, 'En la enfermedad de Cushing,', { c: 'b k' })
          + S.kutu(bx, by + 10, bw * 0.2, 26, { dolgu: 'crit-soft', renk: 'crit', r: 4 }) + S.kutu(bx + bw * 0.2, by + 10, bw * 0.8, 26, { dolgu: 'warn-soft', renk: 'warn', r: 4 })
          + S.t(bx + bw * 0.1, by + 28, '<20%', { a: 'middle', c: 'k b' }) + S.t(bx + bw * 0.6, by + 28, 'la tolerancia a la glucosa suele estar alterada', { a: 'middle', c: 'k' })
          + S.t(bx, by + 54, 'Diabetes manifiesta en menos del 20% de los pacientes', { c: 'k m' });
        if (S.dar) return G(10, 0, 1, s) + etiket(S, items.map((it) => ({ ...it, x: it.x + 10 })), { dy: 304 }) + bar;
        return s + etiket(S, items, { lx: 330, y0: 40, y1: 210 }) + bar;
      }
      if (p.h === 'acik') {
        const L0 = S.dar ? 250 : 380, x0 = S.dar ? 22 : 60, L = L0 * (1 + 0.22 * g), y = S.dar ? 110 : 120;
        let s = femur(S, x0, x0 + L0, y, null, ';opacity:.35;stroke-dasharray:4 3') + femur(S, x0, x0 + L, y, true);
        s += S.ok([ [x0 + L0, y + 52], [x0 + L, y + 52] ], { renk: 'accent', w: 2.5 }) + S.cizgi([ [x0 + L0, y + 40], [x0 + L0, y + 62] ], { renk: 'muted', w: 1 });
        s += S.t(x0 + 30, y - 46, 'Placas epifisarias abiertas', { c: 'b k', renk: 'accent' })
          + S.cizgi([ [x0 + 34, y - 40], [x0 + 34, y - 26] ], { renk: 'accent', w: 1 }) + S.cizgi([ [x0 + 150, y - 50], [x0 + L - 40, y - 50], [x0 + L - 40, y - 30] ], { renk: 'accent', w: 1 });
        s += S.t(x0 + L0 / 2, y + 80, 'Antes de la pubertad: todo el esqueleto se alarga → gigantismo', { a: 'middle', c: 'b k' });
        s += S.t(x0 + L0 / 2, y + 102, 'Línea discontinua: longitud inicial', { a: 'middle', c: 'k m' });
        return s;
      }
      const fx = S.dar ? 22 : 20, fy = S.dar ? 70 : 110, fL = S.dar ? 250 : 300;
      let s = femur(S, fx, fx + fL, fy, false) + S.t(fx + fL / 2, fy + 52, 'Epífisis cerradas: talla estable', { a: 'middle', c: 'b k' });
      const mx = S.dar ? 110 : 430, my = S.dar ? 180 : 70, sx = 1 + 0.22 * g, sy = 1 + 0.1 * g;
      s += `<g transform="translate(${mx} ${my})">${P(S, MAND, 'none', 'muted', 1.4, ';stroke-dasharray:4 3')}<g transform="scale(${f(sx * 100) / 100} ${f(sy * 100) / 100})">${P(S, MAND, 'chip', 'ink', 1.6)}</g>${C(S, 3, 3, 12, 'none', 'crit', 2.2, `;opacity:${f(nabiz(t))}`)}</g>`;
      s += S.cizgi([ [mx - 8, my - 6], [mx - 30, my - 26] ], { renk: 'crit', w: 1 }) + S.t(mx - 32, my - 30, 'Artrosis de la ATM', { a: 'end', c: 'k b', renk: 'crit' });
      s += S.t(mx + 80, my + 150, 'La mandíbula y los tejidos blandos crecen', { a: 'middle', c: 'k' });
      s += S.rozet(mx + 80, my + 182, 'Problema más grave: intubación traqueal difícil', { dolgu: 'crit-soft', renk: 'crit' });
      if (S.dar) s += S.t(180, 470, 'Línea discontinua: forma inicial', { a: 'middle', c: 'k m' });
      else s += S.t(fx + fL / 2, fy + 74, 'Línea discontinua: mandíbula inicial', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => {
      if (p.h === 'acth') return 'La ACTH estimula la secreción de glucocorticoides por la corteza suprarrenal; la producción de glucocorticoides depende de la ACTH, mientras que la de mineralocorticoides no. [[K7 s. 1139]] En la enfermedad de Cushing, la tolerancia a la glucosa suele estar alterada, pero menos del 20% de los pacientes presentan diabetes manifiesta. [[K7 s. 1141]]';
      if (p.h === 'acik') return 'Los adenomas secretores de hormona del crecimiento suelen ser grandes. El crecimiento excesivo antes del cierre de las epífisis afecta a todo el esqueleto y conduce al gigantismo. [[K7 s. 1141]]';
      return 'Tras el cierre de las epífisis, el crecimiento se limita a los tejidos blandos y a las manos, los pies, la nariz y la mandíbula; la osteoartritis afecta con frecuencia a la articulación temporomandibular y a la columna. El problema anestésico más grave es la dificultad para la intubación traqueal. [[K7 s. 1141]]';
    }
  });

  VIZ.kl08c_sella = (el) => SEKIL.cizim(el, {
    baslik: 'Seno esfenoidal, suelo de la silla turca e hipófisis',
    giris: 'Avanzando desde la cavidad del seno hacia la hipófisis, localice el límite óseo intermedio y las estructuras vecinas. [[K7 s. 1139–1140]]',
    gorunumler: [
      { ad: 'Corte sagital', resim: '../img/klinik/08c-sella-sagittal.webp', en: 1024, boy: 765, kirp: [182, 92, 720, 544],
        noktalar: [
          { x: 608, y: 350, ad: 'Seno esfenoidal', metin: 'En la intervención transesfenoidal, el cirujano llega a la silla turca a través del techo del seno esfenoidal. [[K7 s. 1140]]' },
          { x: 645, y: 338, ad: 'Suelo selar', metin: 'El suelo de la silla turca, al que se llega atravesando el techo del seno, es el fino límite óseo situado bajo la glándula. [[K7 s. 1139–1140]]' },
          { x: 668, y: 308, ad: 'Hipófisis', metin: 'La hipófisis, unida al cerebro por el tallo, se asienta en la silla turca del hueso esfenoides. [[K7 s. 1139]]' },
          { x: 655, y: 240, ad: 'Tallo y quiasma óptico', metin: 'El quiasma óptico está muy cerca del tallo; los tumores que se extienden hacia arriba comprimen el quiasma y causan hemianopsia bitemporal. [[K7 s. 1140–1141]]' },
          { x: 410, y: 440, ad: 'Cavidad nasal y cornetes', metin: 'En la intervención sublabial se entra en la cavidad nasal por debajo del labio superior y se avanza a lo largo del tabique hasta el seno. [[K7 s. 1140]]' },
          { x: 762, y: 425, ad: 'Clivus y pared posterior', metin: 'La silla turca está rodeada de hueso por detrás y por debajo; a los lados se encuentran el seno cavernoso y la carótida interna. [[K7 s. 1139–1140]]' }
        ] },
      { ad: 'Modelo óseo', resim: '../img/klinik/08c-sella.webp', en: 1024, boy: 512, kirp: [300, 56, 390, 285],
        noktalar: [
          { x: 468, y: 247, ad: 'Seno esfenoidal', metin: 'En la intervención transesfenoidal, el cirujano llega a la silla turca a través del techo del seno esfenoidal. [[K7 s. 1140]]' },
          { x: 528, y: 183, ad: 'Suelo selar', metin: 'El suelo de la silla turca, al que se llega atravesando el techo del seno, es el límite óseo situado bajo la glándula. [[K7 s. 1139–1140]]' },
          { x: 530, y: 154, ad: 'Hipófisis', metin: 'La hipófisis, unida al cerebro por el tallo, se asienta en la silla turca del hueso esfenoides. [[K7 s. 1139]]' }
        ] }
    ]
  });

  VIZ.kl08c_surec_res = (el) => SEKIL.cizim(el, {
    baslik: 'Disposición del quirófano en la resección transesfenoidal',
    giris: 'Examine en el montaje la elevación de la cabeza, el control de la vía aérea, los monitores y el drenaje lumbar. [[K7 s. 1140–1142]]',
    gorunumler: [{ ad: 'Disposición del quirófano', resim: '../img/klinik/08c-transsfenoidal-duzen.webp', en: 1024, boy: 572,
      noktalar: [
        { x: 725, y: 115, ad: 'Microscopio quirúrgico', metin: 'Para evitar un movimiento brusco mientras el cirujano trabaja con el microscopio, se asegura un bloqueo neuromuscular eficaz. [[K7 s. 1142]]' },
        { x: 705, y: 232, ad: 'Tubo oral', metin: 'Durante la intervención, la sangre y los restos de tejido del campo quirúrgico pueden acumularse en la faringe y el estómago. [[K7 s. 1140]]' },
        { x: 605, y: 238, ad: 'Sonda Doppler precordial', metin: 'La posición con la cabeza ligeramente elevada predispone a la embolia gaseosa venosa; para detectarla pronto se usa el Doppler. [[K7 s. 1140–1141]]' },
        { x: 532, y: 322, ad: 'Vía venosa de gran calibre', metin: 'Se canaliza una vía de gran calibre en previsión de una hemorragia masiva por lesión del seno cavernoso o de la carótida interna. [[K7 s. 1140–1141]]' },
        { x: 452, y: 478, ad: 'Drenaje lumbar y bolsa', metin: 'El drenaje lumbar se coloca para reducir la presión intracraneal, mejorar la visibilidad y reducir la fuga de LCR. [[K7 s. 1142]]' }
      ] }]
  });

  /* ---------- 6) Kitle çapı ve uzanımına göre cerrahi yol ---------- */
  VIZ.kl08c_yol = (el) => SEKIL.sahne(el, {
    baslik: 'Vía transesfenoidal y craneotomía bifrontal en corte mediosagital', vb: [640, 310], vbDar: [360, 600], hareket: true,
    secenek: { id: 'u', ad: 'Extensión supraselar', liste: [{ d: 'ninguna', ad: 'Sin extensión supraselar' }, { d: 'var', ad: 'Extensión supraselar marcada' }] },
    param: [{ id: 'd', ad: 'Diámetro del tumor', min: 2, max: 30, adim: 1, deger: 10, birim: 'mm' }],
    ciz: (S, t, p) => {
      const uz = p.u === 'var', d = p.d;
      const rota = !uz && d < 10 ? 'trans' : !uz && d === 10 ? 'sinir' : 'kranio';
      const sag = sagittal(S, { d, uz, t, rota, flep: rota !== 'trans' }) + S.t(4, 240, 'Incisión sublabial', { c: 'k b', renk: 'ok' });
      const X = (mm) => 10 + mm * 7;
      let pn = S.t(0, 14, 'Diámetro del tumor', { c: 'b k' })
        + S.kutu(10, 40, 70, 24, { dolgu: 'ok-soft', renk: 'ok', r: 4 }) + S.kutu(80, 40, 140, 24, { dolgu: 'basic-soft', renk: 'basic', r: 4 })
        + S.t(45, 57, '<10 mm', { a: 'middle', c: 'b k' }) + S.t(150, 57, '≥10 mm', { a: 'middle', c: 'b k' });
      [0, 5, 10, 15, 20, 25, 30].forEach((mm) => { pn += S.cizgi([ [X(mm), 64], [X(mm), 70] ], { renk: 'muted', w: 1 }) + S.t(X(mm), 84, String(mm), { a: 'middle', c: 'k m' }); });
      pn += P(S, `M${X(d) - 7} 26L${X(d) + 7} 26L${X(d)} 38Z`, 'ink', 'none') + S.t(X(d), 20, d + ' mm', { a: X(d) > 190 ? 'end' : 'middle', c: 'b k a' });
      pn += S.cizgi([ [X(10), 88], [X(10), 98] ], { renk: 'warn', w: 2 }) + S.t(X(10), 112, 'Caso: 10 mm', { a: 'middle', c: 'k b', renk: 'warn' });
      pn += S.t(0, 140, 'Extensión supraselar: ' + (uz ? 'marcada' : 'ninguna'), { c: 'k' });
      const R = { trans: ['Vía transesfenoidal', 'ok', ['Encía → cavidad nasal → tabique', '→ techo del seno esfenoidal → silla turca']],
        kranio: ['Craneotomía bifrontal', 'basic', [uz ? 'Extensión supraselar marcada' : 'Tumor mayor', 'masa próxima al quiasma']],
        sinir: ['10 mm: valor límite', 'warn', ['El criterio es «menor de 10 mm»;', 'pregunte también por la extensión']] }[rota];
      pn += S.rozet(115, 172, R[0], { dolgu: R[1] + '-soft', renk: R[1] }) + S.t(0, 204, R[2], { c: 'k', lh: 17 });
      if (S.dar) return `<g transform="translate(2 0) scale(0.96)">${sag}</g>` + `<g transform="translate(36 300) scale(1.24)">${pn}</g>`;
      return G(10, 6, 1, sag) + G(404, 40, 1, pn);
    },
    metin: (p) => {
      const uz = p.u === 'var', d = p.d;
      if (!uz && d < 10) return 'Los tumores de diámetro inferior a 10 mm suelen abordarse por vía transesfenoidal: se entra en la cavidad nasal a través de la mucosa gingival bajo el labio superior, se avanza a lo largo del tabique nasal y, atravesando el techo del seno esfenoidal, se llega al suelo de la silla turca. [[K7 s. 1140]]';
      if (!uz && d === 10) return 'El diámetro del caso es exactamente 10 mm. [[K7 s. 1138]] Como el criterio transesfenoidal del libro es «menor de 10 mm», este valor está en el límite; la decisión también depende de la extensión supraselar. [[K7 s. 1140]]';
      return 'Los tumores mayores y los que muestran una extensión supraselar marcada se abordan mediante craneotomía bifrontal. [[K7 s. 1140]] Como los nervios ópticos y el quiasma están muy cerca del tallo, la masa que se extiende hacia arriba se apoya en ellos. [[K7 s. 1140]]';
    }
  });

  /* ---------- 7) Transsfenoidal rezeksiyonda anestezi ---------- */
  function numarali(S, ic, isaret, lej) {
    const ox = S.dar ? 0 : 8, oy = S.dar ? 0 : 5;
    return G(ox, oy, 1, ic + isaret.map((m, i) => rozetNo(S, m[0], m[1], i + 1)).join('')) + lejant(S, lej, S.dar ? 4 : 384, S.dar ? 312 : 40);
  }
  const kalp = (S) => P(S, 'M74 166C72 148 90 140 104 146C116 136 140 138 150 152C162 170 158 196 140 214C128 226 112 236 100 238C92 226 84 210 80 196C76 186 74 176 74 166Z', 'crit-soft', 'crit', 1.6)
    + P(S, 'M120 148C116 180 110 210 102 236', 'none', 'crit', 1.2) + P(S, 'M78 184C100 176 130 170 154 176', 'none', 'crit', 1.2);
  VIZ.kl08c_surec = (el) => SEKIL.adim(el, {
    baslik: 'Fases de la anestesia en la resección transesfenoidal', vb: [640, 300], vbDar: [360, 470], hareket: true, oto: false,
    adimlar: [
      { ad: 'Preparación', metin: 'Antes de la inducción se administran por lo general profilaxis antibiótica intravenosa y soporte con glucocorticoides (hidrocortisona 100 mg). [[K7 s. 1142]] Se solicita un catéter venoso de gran calibre ante la posibilidad de hemorragia masiva. [[K7 s. 1141]]',
        ciz: (S, t) => {
          let s = P(S, 'M60 14Q60 8 66 8L124 8Q130 8 130 14L132 96Q132 112 116 116L74 116Q58 112 58 96Z', 'paper', 'muted', 1.6)
            + P(S, 'M59 46L131 46L132 96Q132 112 116 116L74 116Q58 112 58 96Z', 'basic-soft', 'none', 0) + C(S, 95, 18, 4, 'bg', 'muted', 1);
          s += S.kutu(89, 116, 12, 14, { dolgu: 'chip', renk: 'muted', r: 2 }) + S.kutu(84, 130, 22, 42, { dolgu: 'paper', renk: 'muted', r: 6 })
            + S.kutu(85, 156, 20, 15, { dolgu: 'basic-soft', renk: 'none', r: 4 }) + C(S, 95, 138 + ((t * 30) % 16), 2.6, 'basic', 'none');
          const tup = [ [95, 172], [95, 196], [120, 214], [200, 214], [236, 221] ];
          s += S.cizgi(tup, { renk: 'muted', w: 4 }) + S.akis(tup, t, { renk: 'basic', n: 4, r: 2.4, hiz: 0.3 });
          s += S.cizgi([ [200, 214], [200, 194] ], { renk: 'muted', w: 4 })
            + S.kutu(190, 108, 20, 72, { dolgu: 'paper', renk: 'ink', r: 3 }) + S.kutu(191, 140, 18, 39, { dolgu: 'accent-soft', renk: 'none', r: 2 })
            + S.kutu(191, 134, 18, 6, { dolgu: 'ink', renk: 'ink', r: 1 }) + S.cizgi([ [200, 134], [200, 84] ], { renk: 'ink', w: 3 })
            + S.cizgi([ [188, 84], [212, 84] ], { renk: 'ink', w: 4 }) + S.cizgi([ [182, 108], [218, 108] ], { renk: 'ink', w: 3 }) + S.cizgi([ [200, 180], [200, 194] ], { renk: 'ink', w: 2.5 });
          s += P(S, 'M236 226L360 226L360 292L236 292Z', 'warn-soft', 'none', 0) + S.cizgi([ [236, 226], [360, 226] ], { renk: 'muted', w: 1.4 });
          s += P(S, 'M250 240L360 240L360 260L250 260Q244 250 250 240Z', 'basic-soft', 'basic', 1.4) + S.akis([ [262, 250], [358, 250] ], t, { renk: 'basic', n: 4, r: 3, hiz: 0.4 });
          s += S.kutu(230, 213, 26, 14, { dolgu: 'accent-soft', renk: 'accent', r: 3 }) + S.cizgi([ [256, 221], [300, 249] ], { renk: 'accent', w: 4.5 });
          return numarali(S, s, [ [95, 72], [216, 150], [280, 222] ], [ ['Antes de la inducción', 'profilaxis antibiótica IV'], ['Soporte con glucocorticoides:', 'hidrocortisona 100 mg'], ['Ante hemorragia masiva:', 'vía venosa de gran calibre']]);
        } },
      { ad: 'Disección', metin: 'Para reducir la hemorragia se infiltra en la mucosa una solución con adrenalina; la sangre y los restos de tejido pueden acumularse en la faringe y en el estómago. [[K7 s. 1140]] Cuando el cirujano trabaja con el microscopio, se necesita un bloqueo neuromuscular eficaz para evitar el movimiento. [[K7 s. 1142]]',
        ciz: (S, t) => {
          let s = sagittal(S, { d: 6, t, rota: 'trans', kranio: false, etiket: false });
          s += S.akis([ [262, 236], [242, 252], [236, 276], [234, 298] ], t, { renk: 'crit', n: 4, r: 3, hiz: 0.35 });
          s += S.t(259, 208, 'Seno esfenoidal', { a: 'middle', c: 'k' }) + S.t(318, 150, 'Hipófisis', { c: 'k' });
          return numarali(S, `<g transform="scale(0.96)">${s}</g>`, [ [40, 240], [282, 116], [212, 282] ], [ ['Para reducir la hemorragia,', 'infiltración mucosa con adrenalina'], ['Disección con microscopio:', 'bloqueo neuromuscular eficaz'], ['Sangre y restos tisulares', 'se acumulan en faringe y estómago']]);
        } },
      { ad: 'Hemorragia y nervios', metin: 'La entrada accidental en el seno cavernoso o en la carótida interna puede causar una hemorragia grave y lesionar los nervios craneales. [[K7 s. 1140]] El seno cavernoso contiene los nervios craneales III, IV, V1 y VI y la porción cavernosa de la carótida. [[K7 s. 1139–1140]] En los tumores grandes que afectan a los nervios ópticos pueden monitorizarse los potenciales evocados visuales. [[K7 s. 1141]]',
        ciz: (S, t) => {
          let s = koronal(S, { k: 30 }).s + C(S, 130, 170, 15, 'none', 'crit', 2, `;opacity:${f(nabiz(t))}`) + C(S, 250, 170, 15, 'none', 'crit', 2, `;opacity:${f(nabiz(t))}`);
          s += S.t(190, 300, 'Seno esfenoidal', { a: 'middle', c: 'k' });
          const k = 0.92, oy = -40;
          return numarali(S, `<g transform="translate(0 ${oy}) scale(${k})">${s}</g>`, [ [250 * k, 170 * k + oy], [100 * k - 4, 176 * k + oy], [190 * k, 153 * k + oy - 16] ], [ ['Seno cavernoso o carótida', 'interna: hemorragia grave'], ['Lesión de nervios craneales', '(III, IV, V1, VI)'], ['Con afectación del nervio óptico,', 'potenciales evocados visuales']]);
        } },
      { ad: 'Posición', metin: 'La posición supina con la cabeza ligeramente elevada, usada en esta intervención, puede predisponer a la embolia gaseosa venosa. [[K7 s. 1140]] Para detectar la embolia puede usarse el Doppler precordial. [[K7 s. 1141]] La diferencia de altura de la figura es esquemática.',
        ciz: (S, t) => {
          let s = S.cizgi([ [20, 272], [340, 214] ], { renk: 'muted', w: 5 }) + S.t(338, 236, 'Cabecera', { a: 'end', c: 'k m' });
          s += S.cizgi([ [60, 180], [340, 180] ], { renk: 'muted', w: 1, kesik: true }) + S.t(338, 196, 'Nivel cardiaco', { a: 'end', c: 'k m' });
          s += S.ok([ [322, 174], [322, 122] ], { renk: 'warn', w: 2.5, cift: true });
          const ven = [ [292, 112], [250, 136], [190, 154], [140, 160], [96, 162] ];
          s += S.cizgi(ven, { renk: 'basic', w: 9 }) + S.cizgi(ven, { renk: 'basic-soft', w: 5 });
          s += kalp(S) + C(S, 298, 108, 13, 'accent-soft', 'accent', 1.6) + S.t(298, 88, 'Campo quirúrgico', { a: 'middle', c: 'k b' });
          s += S.akis(ven, t, { renk: 'paper', n: 4, r: 4.2, hiz: 0.3 }).replace(/stroke:var\(--paper\)/g, 'stroke:var(--c-basic)');
          s += S.kutu(18, 120, 24, 40, { dolgu: 'chip', renk: 'ink', r: 6 }) + S.cizgi([ [30, 120], [30, 98], [50, 80] ], { renk: 'ink', w: 2 });
          [0, 1, 2].forEach((i) => { const r = 10 + i * 8; s += P(S, `M${44 + r} ${140 - r * 0.7}Q${50 + r * 1.3} 140 ${44 + r} ${140 + r * 0.7}`, 'none', 'accent', 1.8, `;opacity:${f(0.3 + 0.6 * ((Math.sin(t * 5 - i) + 1) / 2))}`); });
          return numarali(S, s, [ [334, 148], [200, 136], [30, 176] ], [ ['Supino, cabeza algo elevada:', 'campo por encima del corazón'], ['Riesgo de', 'embolia gaseosa venosa'], ['Para detectarla,', 'Doppler precordial']]);
        } },
      { ad: 'Drenaje lumbar', metin: 'El drenaje lumbar se coloca con frecuencia para reducir la presión intracraneal, mejorar la visibilidad del campo quirúrgico y reducir la probabilidad de fuga de LCR tras cerrar la duramadre. [[K7 s. 1142]] Muchos clínicos no usan óxido nitroso para evitar los problemas de neumoencéfalo posoperatorio. [[K7 s. 1142]]',
        ciz: (S, t) => {
          const O = omurYan(S, 3, 20, 14);
          let s = O.s + P(S, `M14 161L${O.son + 8} 161L${O.son + 8} 186L14 186Z`, 'basic-soft', 'basic', 1.2);
          [167, 172, 177, 182].forEach((y) => { s += S.cizgi([ [16, y], [O.son + 6, y + 1] ], { renk: 'basic', w: 1 }); });
          s += S.cizgi([ [6, 84], [230, 84] ], { renk: 'muted', w: 1.4 }) + S.t(6, 76, 'Piel', { c: 'k m' });
          const kat = [ [140, 172], [88, 172], [86, 150], [90, 84], [96, 50], [160, 28], [280, 28], [304, 62] ];
          s += S.cizgi(kat, { renk: 'accent', w: 3 }) + S.akis(kat, t, { renk: 'basic', n: 5, r: 3, hiz: 0.3 });
          s += P(S, 'M282 62L326 62Q332 62 332 70L334 150Q334 162 322 162L288 162Q276 162 276 150L278 70Q278 62 282 62Z', 'paper', 'muted', 1.6)
            + P(S, 'M277 116L333 116L334 150Q334 162 322 162L288 162Q276 162 276 150Z', 'basic-soft', 'none', 0);
          s += S.rozet(300, 236, 'N₂O ✗', { dolgu: 'crit-soft', renk: 'crit' });
          return numarali(S, s, [ [124, 152], [258, 112], [254, 236] ], [ ['El drenaje extrae LCR:', 'disminuye la PIC'], ['Mejora la visibilidad. Al cerrar', 'la dura, disminuye la fuga de LCR'], ['Evitar el óxido nitroso:', 'neumoencéfalo posoperatorio']]);
        } },
      { ad: 'Recuperación', metin: 'La ADH regula la osmolaridad extracelular y el volumen sanguíneo al modificar la permeabilidad al agua de los conductos colectores. [[K7 s. 1139]] La diabetes insípida se desarrolla hasta en el 40% de los pacientes tras la cirugía y suele ser transitoria; más raramente comienza durante la intervención. La pérdida de función hipofisaria es también una posible consecuencia. [[K7 s. 1140]]',
        ciz: (S, t) => {
          const kanal = (y, adh) => {
            let s = '';
            for (let x = 30; x < 296; x += 27) s += S.kutu(x, y - 14, 24, 13, { dolgu: 'clin-soft', renk: 'clin', r: 4, w: 1 }) + S.kutu(x, y + 31, 24, 13, { dolgu: 'clin-soft', renk: 'clin', r: 4, w: 1 });
            s += S.akis([ [30, y + 15], [300, y + 15] ], t, { renk: 'basic', n: adh ? 3 : 7, r: 3.2, hiz: 0.35 });
            if (adh) [84, 156, 228].forEach((x, i) => { s += S.akis([ [x, y + 15], [x + 6, y - 34] ], t + i * 0.7, { renk: 'basic', n: 1, r: 3, hiz: 0.45 }); });
            s += S.ok([ [300, y + 15], [334, y + 15] ], { renk: 'basic', w: adh ? 2 : 5 });
            s += S.t(30, y - 24, adh ? 'Con ADH: el agua se reabsorbe' : 'Sin ADH: orina diluida y abundante', { c: 'k b', renk: adh ? 'ok' : 'crit' });
            return s;
          };
          let s = kanal(52, true) + kanal(160, false);
          for (let i = 0; i < 10; i++) s += C(S, 40 + i * 28, 266, 9, i < 4 ? 'crit-soft' : 'paper', i < 4 ? 'crit' : 'muted', 1.4);
          s += S.t(30, 244, 'Hasta 4 de cada 10 pacientes', { c: 'k' });
          return numarali(S, s, [ [14, 67], [14, 175], [14, 266] ], [ ['La ADH aumenta la permeabilidad', 'al agua del conducto colector'], ['Diabetes insípida:', 'no se reabsorbe agua'], ['Hasta el 40% tras la cirugía,', 'suele ser transitoria']]);
        } }
    ]
  });
})();
