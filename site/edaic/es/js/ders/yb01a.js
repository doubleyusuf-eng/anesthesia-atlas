(function () {
  'use strict';
  const VIZ = window.VIZ;
  const mid = { a: 'middle', c: 'b' };
  const sayi = (n, k = 1) => (+n).toFixed(k).replace('.', ',');
  const bin = n => Math.round(n).toLocaleString('es-ES');
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const P = (S, d, dolgu, renk, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(renk || 'none')};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const G = (x, y, k, ic, ek = '') => `<g transform="translate(${S_f(x)} ${S_f(y)}) scale(${S_f(k, 1000)})"${ek}>${ic}</g>`;
  const S_f = (v, b = 10) => String(Math.round(v * b) / b);
  const elips = (cx, cy, rx, ry) => `M${S_f(cx - rx)} ${S_f(cy)}a${S_f(rx)} ${S_f(ry)} 0 1 0 ${S_f(2 * rx)} 0a${S_f(rx)} ${S_f(ry)} 0 1 0 ${S_f(-2 * rx)} 0Z`;
  const kapsul = (x, y, w, h) => { const r = h / 2; return `M${S_f(x + r)} ${S_f(y)}H${S_f(x + w - r)}A${S_f(r)} ${S_f(r)} 0 0 1 ${S_f(x + w - r)} ${S_f(y + h)}H${S_f(x + r)}A${S_f(r)} ${S_f(r)} 0 0 1 ${S_f(x + r)} ${S_f(y)}Z`; };
  const blob = (S, cx, cy, r, dalga, faz) => S.d(Array.from({ length: 49 }, (_, i) => {
    const a = i / 48 * Math.PI * 2, rr = r * (1 + dalga * Math.sin(5 * a + faz) + dalga * 0.6 * Math.sin(3 * a - faz));
    return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
  })) + 'Z';

  /* ---------- 1) Elektrolit bozukluğu → tehdit altındaki sistem ---------- */
  VIZ.yb01a_uyari = el => SEKIL.sahne(el, {
    baslik: 'Alteración electrolítica y sistema en riesgo', vb: [560, 300], vbDar: [360, 272], hareket: true, sure: 9,
    secenek: { id: 'e', ad: 'Electrolito', liste: [{ d: 'na', ad: 'Sodio' }, { d: 'k', ad: 'Potasio' }, { d: 'ca', ad: 'Calcio' }, { d: 'p', ad: 'Fosfato' }, { d: 'mg', ad: 'Magnesio' }] },
    ciz(S, t, p) {
      const e = p.e, aktif = { na: [0, 0, 1], k: [1, 1, 0], ca: [0, 0, 0], p: [0, 1, 0], mg: [1, 1, 0] }[e];
      const pw = (S.w - 28) / 3, k = pw / 176, ust = S.dar ? 48 : 32;
      const durma = e === 'mg' ? yum((t - 3) / 2) : 0;
      const faz = (t * 1.1) % 1, atim = Math.exp(-Math.pow((faz - 0.12) / 0.06, 2)) * (1 - durma);
      const nefes = { na: 1, k: 0.35, ca: 1, p: 0.22, mg: 1 - durma }[e];
      const dd = nefes * 7 * Math.sin(t * Math.PI * 2 / 3.4);
      const basliklar = S.dar ? ['Corazón', ['Respiración', 'y músculo'], ['Sistema', 'nervioso']] : ['Corazón', 'Respiración y músculo', 'Sistema nervioso'];
      let s = '';
      // organ çizimleri (yerel 176 × 150)
      const kalp = () => {
        const sc = 1 + 0.06 * atim;
        return `<g transform="translate(88 82) scale(${S_f(sc, 1000)}) translate(-88 -82)">`
          + P(S, 'M66 48 V14', 'none', 'basic', 11) + P(S, 'M66 48 V14', 'none', 'basic-soft', 6)
          + P(S, 'M84 50 C80 20 112 10 124 34 L126 46', 'none', 'clin', 12) + P(S, 'M84 50 C80 20 112 10 124 34 L126 46', 'none', 'clin-soft', 7)
          + P(S, 'M100 54 C102 34 82 28 72 36', 'none', 'basic', 10) + P(S, 'M100 54 C102 34 82 28 72 36', 'none', 'basic-soft', 5)
          + P(S, 'M60 50 C40 56 34 84 48 104 C60 120 78 130 92 140 C108 126 132 106 140 82 C146 60 128 46 110 52 C98 42 76 42 60 50 Z', 'clin-soft', 'clin', 2.6)
          + P(S, 'M104 56 C96 84 96 112 92 138', 'none', 'clin', 1.6, ';stroke-dasharray:4 4')
          + P(S, 'M60 50 C50 66 52 82 64 92', 'none', 'clin', 1.4) + '</g>';
      };
      const akciger = () => {
        const sy = 1 + 0.05 * Math.sin(t * Math.PI * 2 / 3.4) * nefes;
        return P(S, 'M88 6 V44 M88 44 L70 58 M88 44 L106 58', 'none', 'muted', 7)
          + `<g transform="translate(0 30) scale(1 ${S_f(sy, 1000)}) translate(0 -30)">`
          + P(S, 'M80 36 C64 28 40 48 32 84 C28 106 34 116 50 114 C64 112 76 110 82 106 C84 82 84 54 80 36 Z', 'clin-soft', 'clin', 2)
          + P(S, 'M96 36 C112 28 136 48 144 84 C148 106 142 116 126 114 C112 112 100 110 94 106 C92 82 92 54 96 36 Z', 'clin-soft', 'clin', 2)
          + P(S, 'M48 70 C56 74 64 76 74 74 M104 66 C114 70 124 70 134 66', 'none', 'clin', 1.2) + '</g>'
          + P(S, `M14 ${S_f(126 + dd)} C40 ${S_f(98 + dd)} 72 ${S_f(102 + dd)} 88 ${S_f(112 + dd)} C104 ${S_f(102 + dd)} 136 ${S_f(98 + dd)} 162 ${S_f(126 + dd)}`, 'none', 'warn', 6)
          + P(S, `M14 ${S_f(126 + dd)} C40 ${S_f(98 + dd)} 72 ${S_f(102 + dd)} 88 ${S_f(112 + dd)} C104 ${S_f(102 + dd)} 136 ${S_f(98 + dd)} 162 ${S_f(126 + dd)}`, 'none', 'warn-soft', 2);
      };
      const noron = () => {
        const sis = e === 'na' ? 1 + 0.14 * yum(t / 3) : 1, kayip = e === 'na' ? yum((t - 4) / 2.5) : 0;
        let g = `<g transform="translate(32 72) scale(${S_f(sis, 1000)}) translate(-32 -72)">`
          + P(S, 'M22 56 L8 36 M17 76 L1 84 M30 88 L24 110 M42 54 L48 36 M8 36 L2 30 M8 36 L12 26', 'none', 'basic', 3)
          + P(S, 'M18 64 C20 50 40 48 46 60 C52 68 50 82 42 88 C32 94 16 86 18 64 Z', 'basic-soft', 'basic', 2.4)
          + P(S, elips(33, 70, 7, 6), 'basic', 'none', 0) + '</g>';
        g += P(S, 'M48 72 H164 M164 72 L174 62 M164 72 L174 84', 'none', 'basic', 3);
        [56, 84, 112, 140].forEach((x, j) => {
          const op = j === 1 || j === 2 ? 1 - 0.85 * kayip : 1;
          g += P(S, kapsul(x, 63, 22, 18), 'warn-soft', 'warn', 1.8, `;opacity:${S_f(op, 100)}`);
        });
        g += S.akis([ [48, 72], [170, 72]], t, { renk: 'accent', n: 1, hiz: 0.5, r: 4 });
        g += P(S, 'M20 128 C50 112 80 140 110 124 C130 114 150 126 168 120', 'none', 'line', 1.4, ';stroke-dasharray:3 4');
        return g;
      };
      [kalp, akciger, noron].forEach((fn, i) => {
        const x0 = 8 + i * (pw + 6), on = aktif[i];
        s += S.kutu(x0, ust - 6, pw, 150 * k + 10, { dolgu: on ? 'accent-soft' : 'paper', renk: on ? 'accent' : 'line', r: 12, w: on ? 2 : 1.2 });
        s += S.t(x0 + pw / 2, S.dar ? 18 : 20, basliklar[i], { a: 'middle', c: on ? 'b' : 'm', lh: 17 });
        s += G(x0, ust, k, fn(), on ? '' : ' style="opacity:.38"');
      });
      // alt şerit: elektrolite özgü sayı
      const y0 = ust + 150 * k + 14, xl = S.dar ? 14 : 20, xr = S.w - xl;
      const olcek = (min, max, esik, solda, birim, etiket, isaret) => {
        const X = v => xl + (v - min) / (max - min) * (xr - xl), y = y0 + 30;
        let r = S.t(xl, y0 + 12, etiket, { c: 'b k' });
        r += S.kutu(xl, y, xr - xl, 14, { dolgu: 'ok-soft', renk: 'line', r: 7 });
        r += solda ? S.kutu(xl, y, X(esik) - xl, 14, { dolgu: 'crit-soft', renk: 'crit', r: 7 }) : S.kutu(X(esik), y, xr - X(esik), 14, { dolgu: 'crit-soft', renk: 'crit', r: 7 });
        r += P(S, `M${S_f(X(esik))} ${y - 6}V${y + 20}`, 'none', 'crit', 3);
        [min, esik, max].forEach(v => { r += S.t(X(v), y + 36, sayi(v, 0), { a: v === min ? 'start' : v === max ? 'end' : 'middle', c: v === esik ? 'b k' : 'k m' }); });
        r += S.t(xr, y0 + 12, birim, { a: 'end', c: 'k m' });
        const xm = X(isaret[0]) ; r += P(S, `M${S_f(xm - 7)} ${y - 12}L${S_f(xm + 7)} ${y - 12}L${S_f(xm)} ${y - 2}Z`, 'crit', 'none', 0);
        return r;
      };
      if (e === 'na') s += olcek(105, 145, 120, true, 'Na⁺ plasmático (mEq/L)', 'Signos graves, por lo general', [112]);
      else if (e === 'k') s += olcek(2, 8, 6, false, 'K⁺ plasmático (mEq/L)', 'Umbral de corrección obligatoria', [7]);
      else if (e === 'ca') {
        const sat = [ ['CaCl₂ al 10%', 3, 5], ['Gluconato Ca 10%', 10, 20]];
        const bx = S.dar ? xl + 22 : xl + 150, bw = xr - bx - 26, X = v => bx + v / 20 * bw;
        sat.forEach(([ad, a, b], j) => {
          const y = y0 + (S.dar ? 22 + j * 44 : 14 + j * 38);
          s += S.dar ? S.t(xl, y - 6, ad + ' · ' + a + '–' + b + ' mL', { c: 'b k' }) : S.t(xl, y + 13, [ad, a + '–' + b + ' mL'], { c: 'b k', lh: 15 });
          s += P(S, `M${S_f(bx - 18)} ${y + 9}H${S_f(bx)}M${S_f(bx - 18)} ${y}V${y + 18}`, 'none', 'muted', 3);
          s += P(S, `M${S_f(bx)} ${y}H${S_f(bx + bw)}V${y + 18}H${S_f(bx)}Z`, 'paper', 'muted', 1.6);
          s += P(S, `M${S_f(X(a))} ${y + 2}H${S_f(X(b))}V${y + 16}H${S_f(X(a))}Z`, 'clin-soft', 'clin', 1.2);
          s += P(S, `M${S_f(bx)} ${y + 2}H${S_f(X(a))}V${y + 16}H${S_f(bx)}Z`, 'clin-soft', 'none', 0, ';opacity:.45');
          s += P(S, `M${S_f(bx + bw)} ${y + 5}H${S_f(bx + bw + 8)}V${y + 13}H${S_f(bx + bw)}M${S_f(bx + bw + 8)} ${y + 9}H${S_f(bx + bw + 24)}`, 'paper', 'muted', 1.4);
          for (let v = 0; v <= 20; v += 2) s += P(S, `M${S_f(X(v))} ${y}V${y + (v % 10 ? 5 : 9)}`, 'none', 'muted', 1);
        });
        if (!S.dar) s += S.t(xr, y0 + 6, '0 — 10 — 20 mL', { a: 'end', c: 'k m' });
      } else {
        const fn = e === 'p'
          ? (x, a) => Math.sin((x / 60 - t / 3.4) * Math.PI * 2) * 16 * a
          : (x, a) => { const u = (x / 110 - t * 1.1) % 1, q = (u + 1) % 1; return (-Math.exp(-Math.pow((q - 0.5) / 0.03, 2)) * 26 + Math.exp(-Math.pow((q - 0.72) / 0.06, 2)) * 6) * a; };
        const yc = y0 + 44, n = 120, pts = [], ref = [];
        for (let j = 0; j <= n; j++) { const x = xl + j / n * (xr - xl); pts.push([x, yc + fn(x, e === 'p' ? 0.22 : 1 - durma)]); ref.push([x, yc + fn(x, 1)]); }
        s += S.t(xl, y0 + 12, e === 'p' ? 'Movimiento respiratorio (discontinuo: normal)' : 'Ritmo cardiaco: hipermagnesemia grave', { c: 'b k' });
        s += S.cizgi(ref, { renk: 'muted', w: 1.2, kesik: true, soluk: e !== 'p' }) + S.cizgi(pts, { renk: e === 'p' ? 'warn' : 'clin', w: 2.6 });
      }
      return s;
    },
    metin: p => ({
      na: 'Sodio: los signos de la hiponatremia grave suelen aparecer con un sodio plasmático inferior a 120 mEq/L. La corrección demasiado rápida se asocia a desmielinización en la protuberancia y fuera de ella (síndrome de desmielinización osmótica); en la animación se borra la vaina de mielina. [[K7 s. 2132]] El cambio del volumen celular produce la mayor pérdida de función en el cerebro. [[K7 s. 2142]]',
      k: 'Potasio: el cloruro potásico IV se reserva para el paciente con signos cardiacos evidentes o debilidad muscular intensa, o con riesgo de ello; el objetivo es eliminar el peligro inmediato. La hiperpotasemia superior a 6 mEq/L puede ser mortal y siempre se corrige. [[K7 s. 2133]]',
      ca: 'Calcio: la hipocalcemia sintomática es una urgencia; se administran por vía IV 3–5 mL de cloruro de calcio al 10% o 10–20 mL de gluconato de calcio al 10% (parte llena de la jeringa). En la hipercalcemia sintomática se busca una diuresis de 200–300 mL/h con rehidratación con suero salino y un diurético de asa. [[K7 s. 2133]]',
      p: 'Fosfato: en la hipofosfatemia grave, la debilidad de los músculos respiratorios puede requerir en algunos pacientes ventilación mecánica posoperatoria; el movimiento del diafragma se reduce. [[K7 s. 2133]]',
      mg: 'Magnesio: la hipermagnesemia grave puede causar parada respiratoria y cardiaca (en la animación se detienen el ritmo y el diafragma). La hipomagnesemia aislada se corrige antes de un procedimiento electivo por el riesgo de arritmia. [[K7 s. 2133]]',
    })[p.e],
  });

  /* ---------- 2) Tonisite: dış osmolalite → su hareketi → hücre hacmi ---------- */
  VIZ.yb01a_tonisite = el => SEKIL.sahne(el, {
    baslik: 'Osmolalidad del líquido externo y volumen celular', vb: [560, 270], vbDar: [360, 420], hareket: true, sure: 6, dongu: false,
    param: [{ id: 'dis', ad: 'Osmolalidad extracelular', min: 200, max: 360, adim: 5, deger: 240, birim: 'mOsm/kg' }],
    ciz(S, t, p) {
      const ic = 280, oran = ic / p.dis, u = yum(t / 4), hacim = 1 + (oran - 1) * u;
      const fw = S.dar ? 340 : 320, fx = 10, fy = 10, fh = 250;
      const cx = fx + fw / 2, cy = fy + fh / 2, r0 = 66, r = r0 * Math.sqrt(hacim);
      let s = S.kutu(fx, fy, fw, fh, { dolgu: 'accent-soft', renk: 'line', r: 16 });
      const nd = Math.round(30 * p.dis / ic);
      for (let j = 0, say = 0; say < nd && j < 400; j++) {
        const x = fx + 10 + rnd(j) * (fw - 20), y = fy + 10 + rnd(j + 500) * (fh - 20);
        if (Math.hypot(x - cx, y - cy) < r0 * 1.32 + 6) continue;
        s += S.daire(x, y, 3.6, { dolgu: 'accent', renk: 'paper', w: 1 }); say++;
      }
      s += `<g style="stroke-dasharray:5 5">${S.daire(cx, cy, r0, { dolgu: 'none', renk: 'muted', w: 1.4 })}</g>`;
      const zar = blob(S, cx, cy, r, 0.018, t * 0.8);
      s += P(S, zar, 'basic-soft', 'basic', 6) + P(S, zar, 'none', 'paper', 1.6);
      s += P(S, blob(S, cx + r * 0.08, cy - r * 0.05, r * 0.3, 0.03, 1), 'basic', 'basic', 1.5, ';opacity:.55');
      for (let j = 0; j < 18; j++) {
        const a = j / 18 * Math.PI * 2 + 0.3, q = 0.5 + 0.35 * rnd(j + 40);
        s += S.daire(cx + Math.cos(a) * r * q, cy + Math.sin(a) * r * q, 3.6, { dolgu: 'clin', renk: 'paper', w: 1 });
      }
      if (Math.abs(p.dis - ic) >= 5 && u < 0.97) {
        for (let j = 0; j < 8; j++) {
          const a = j / 8 * Math.PI * 2 + 0.2, d1 = r + 34, d2 = r - 14;
          const dis = [cx + Math.cos(a) * d1, cy + Math.sin(a) * d1], ici = [cx + Math.cos(a) * d2, cy + Math.sin(a) * d2];
          s += S.akis(p.dis < ic ? [dis, ici] : [ici, dis], t, { renk: 'basic', n: 2, hiz: 0.6, r: 3 });
        }
      }
      // okuma paneli
      const ton = p.dis < ic - 2 ? 'Hipotónico' : p.dis > ic + 2 ? 'Hipertónico' : 'Isotónico';
      const fark = Math.abs(p.dis - ic), px = S.dar ? 14 : 348, py = S.dar ? 282 : 26;
      s += S.t(px, py, ton + ' líquido externo', { c: 'b', renk: 'accent' });
      s += S.t(px, py + 26, ['Intracelular: 280 mOsm/kg', 'Externo: ' + p.dis + ' mOsm/kg', 'Δ ' + fark + ' → ≈ ' + bin(fark * 19.3) + ' mmHg'], { c: 'k', lh: 21 });
      const bx = px, by = py + 104, bw = S.dar ? 330 : 196, ol = bw / 1.5;
      s += S.t(bx, by - 8, 'Vol. celular (%): ' + Math.round(hacim * 100), { c: 'b k' });
      s += S.kutu(bx, by, bw, 14, { dolgu: 'paper', renk: 'line', r: 7 }) + S.kutu(bx, by, ol * hacim, 14, { dolgu: 'basic', renk: 'basic', r: 7 });
      s += P(S, `M${S_f(bx + ol)} ${by - 5}V${by + 19}`, 'none', 'ink', 2) + S.t(bx + ol, by + 34, '100%', { a: 'middle', c: 'k m' });
      if (!S.dar) s += S.t(px, by + 66, ['● partícula interna (K⁺)', '● partícula externa (Na⁺)'], { c: 'k m', lh: 19 })
        + S.daire(px + 4, by + 61, 4, { dolgu: 'clin', renk: 'paper' }) + S.daire(px + 4, by + 80, 4, { dolgu: 'accent', renk: 'paper' });
      return s;
    },
    metin: p => {
      const ic = 280, h = Math.round(ic / p.dis * 100), f = Math.abs(p.dis - ic);
      const yon = p.dis < ic - 2 ? 'El agua entra en la célula desde el líquido externo de baja osmolalidad y la célula se hincha.' : p.dis > ic + 2 ? 'El agua sale de la célula hacia el líquido externo de alta osmolalidad y la célula se encoge.' : 'No hay movimiento neto de agua y el volumen celular se mantiene.';
      return `${yon} [[K7 s. 2135]] [[K7 s. 2139]] Suponiendo un osmómetro ideal (principio del cálculo de la Tabla 49–3), el volumen final es ≈ ${h}%. [[K7 s. 2143–2144]] Cada diferencia de 1 mOsm/L en partículas que no atraviesan la membrana equivale a unos 19,3 mmHg de presión osmótica; una diferencia de ${f} mOsm ≈ ${bin(f * 19.3)} mmHg. [[K7 s. 2135]]`;
    },
  });

  /* ---------- 3) 42 L su: doku kesiti + orantılı şerit (Tablo 49–1) ---------- */
  VIZ.yb01a_hacim = el => SEKIL.sahne(el, {
    baslik: 'Tres compartimentos líquidos en un varón de 70 kg', vb: [560, 290], vbDar: [360, 300], hareket: true, sure: 12,
    secenek: { id: 'k', ad: 'Compartimento', liste: [{ d: '0', ad: 'Intracelular' }, { d: '1', ad: 'Intersticio' }, { d: '2', ad: 'Plasma' }] },
    ciz(S, t, p) {
      const sec = +p.k, renk = ['basic', 'ok', 'clin'], op = j => sec === j ? 1 : 0.32;
      const x0 = 10, x1 = S.w - 10, W = x1 - x0, n = S.dar ? 4 : 7, cw = (W - 12) / n;
      let s = `<g style="opacity:${op(1)}">` + P(S, `M${x0} 12H${x1}V164H${x0}Z`, 'ok-soft', 'ok', 1.4);
      for (let j = 0; j < 9; j++) {
        const y = 20 + j * 12 + rnd(j) * 6;
        s += P(S, `M${x0 + 4} ${S_f(y)} C${S_f(x0 + W * 0.3)} ${S_f(y - 8)} ${S_f(x0 + W * 0.6)} ${S_f(y + 8)} ${S_f(x1 - 4)} ${S_f(y)}`, 'none', 'ok', 0.9, ';opacity:.45');
      }
      s += '</g><g style="opacity:' + op(0) + '">';
      for (let r = 0; r < 2; r++) for (let c = 0; c < n; c++) {
        const x = x0 + 8 + c * cw + (r ? cw * 0.18 : 0), y = 20 + r * 52, w = cw * (r ? 0.78 : 0.9), h = 44;
        if (x + w > x1 - 4) continue;
        const j = (q) => (rnd(r * 31 + c * 7 + q) - 0.5) * 7;
        const d = `M${S_f(x + 10 + j(1))} ${S_f(y + j(2))} Q${S_f(x + w / 2)} ${S_f(y - 5 + j(3))} ${S_f(x + w - 8 + j(4))} ${S_f(y + 2 + j(5))} Q${S_f(x + w + 4)} ${S_f(y + h / 2)} ${S_f(x + w - 6 + j(6))} ${S_f(y + h + j(7))} Q${S_f(x + w / 2)} ${S_f(y + h + 6)} ${S_f(x + 8 + j(8))} ${S_f(y + h - 1)} Q${S_f(x - 4)} ${S_f(y + h / 2)} ${S_f(x + 10 + j(1))} ${S_f(y + j(2))}Z`;
        s += P(S, d, 'basic-soft', 'basic', 2) + P(S, elips(x + w / 2 + j(9), y + h / 2, 7, 5.5), 'basic', 'none', 0, ';opacity:.6');
      }
      s += '</g>';
      const ty = 128, th = 30;
      s += `<g style="opacity:${op(2)}">` + P(S, `M${x0} ${ty}H${x1}V${ty + th}H${x0}Z`, 'clin-soft', 'none', 0)
        + P(S, `M${x0} ${ty}H${x1}M${x0} ${ty + th}H${x1}`, 'none', 'clin', 3);
      for (let j = 0; j < (S.dar ? 4 : 7); j++) {
        const ex = x0 + 30 + j * (W - 40) / (S.dar ? 4 : 7);
        s += P(S, elips(ex, ty + 2, 12, 2.4), 'clin', 'none', 0, ';opacity:.5') + P(S, elips(ex + 30, ty + th - 2, 12, 2.4), 'clin', 'none', 0, ';opacity:.5');
      }
      for (let j = 0; j < 6; j++) {
        const x = x0 + ((j / 6 * W + t * 45) % W), y = ty + th / 2 + (j % 2 ? 4 : -4);
        if (x < x0 + 10 || x > x1 - 10) continue;
        s += P(S, elips(x, y, 9, 6), 'clin', 'clin', 1) + P(S, elips(x, y, 4, 2), 'clin-soft', 'none', 0);
      }
      for (let j = 0; j < 10; j++) s += S.daire(x0 + 15 + rnd(j + 90) * (W - 30), ty + 6 + rnd(j + 70) * (th - 12), 1.8, { dolgu: 'warn', renk: 'none', w: 0 });
      s += '</g>';
      // orantılı şerit
      const L = [28, 10.5, 3.5], ad = ['Intracelular', 'Intersticio', 'Plasma'], by = 200;
      s += S.t(S.w / 2, 186, 'Agua total 42 L = 70 kg × 60%', { a: 'middle', c: 'b k' });
      let x = x0;
      L.forEach((v, j) => {
        const w = W * v / 42;
        s += S.kutu(x, by, w, 32, { dolgu: sec === j ? renk[j] : renk[j] + '-soft', renk: renk[j], r: 4, w: sec === j ? 2.4 : 1.2 });
        const yaz = sayi(v, v % 1 ? 1 : 0) + ' L';
        if (w > 58) s += S.t(x + w / 2, by + 21, yaz, { a: 'middle', c: 'b', renk: sec === j ? 'paper' : 'ink' });
        else s += S.t(x1, by - 8, 'Plasma ' + yaz, { a: 'end', c: 'k b', renk: 'clin' });
        if (j < 2) { const xb = x + w; s += P(S, `M${S_f(xb)} ${by - 4}V${by + 40}`, 'none', 'ink', 2.4); }
        x += w;
      });
      const xb1 = x0 + W * 28 / 42, xb2 = x0 + W * 38.5 / 42;
      s += S.t(xb1, by + 56, '↑ membrana celular', { a: 'middle', c: 'k' }) + S.t(xb2, by + 76, '↑ endotelio', { a: 'middle', c: 'k' });
      return s;
    },
    metin: p => [
      'Intracelular: 28 L de agua, 40% del peso corporal y 67% del agua total; la membrana celular lo separa del medio extracelular. [[K7 s. 2135]] Su principal determinante osmótico es el potasio. [[K7 s. 2132]]',
      'Intersticio: 10,5 L de agua, 15% del peso y 25% del agua total; se sitúa entre las células y el endotelio vascular, y la mayor parte del agua está en el gel de proteoglucanos. [[K7 s. 2135]] [[K7 s. 2137]]',
      'Plasma: 3,5 L de agua, 5% del peso y 8% del agua total; el endotelio retiene en el interior del vaso las proteínas plasmáticas, sobre todo la albúmina. [[K7 s. 2135]] [[K7 s. 2138]]',
    ][+p.k],
  });

  /* ---------- 4) Kapiller sıvı değişimi (Şekil 49–2) ---------- */
  VIZ.yb01a_kapiller = el => SEKIL.sahne(el, {
    baslik: 'Presiones a lo largo del capilar y flujo neto', vb: [560, 330], vbDar: [360, 330], hareket: true, sure: 12,
    param: [{ id: 'u', ad: 'Posición a lo largo del capilar (0 arterial → 100 venoso)', min: 0, max: 100, adim: 5, deger: 0, birim: '%' }],
    ciz(S, t, p) {
      const xa = S.dar ? 30 : 74, xb = S.w - xa, yc = 178, hh = 19, X = u => xa + u * (xb - xa);
      const u = p.u / 100, pc = 30 - 20 * u, net = pc + 5 + 6 - 28, sk = S.dar ? 2.3 : 2.8;
      let s = `<defs><linearGradient id="yb01aKapG" x1="0" x2="1" y1="0" y2="0"><stop offset="0" style="stop-color:var(--c-clin-soft)"/><stop offset="1" style="stop-color:var(--c-basic-soft)"/></linearGradient></defs>`;
      s += P(S, `M2 66H${S.w - 2}V${S.h - 26}H2Z`, 'ok-soft', 'none', 0, ';opacity:.45');
      for (let j = 0; j < 7; j++) { const y = 76 + j * 34 + rnd(j) * 10; s += P(S, `M6 ${S_f(y)}C${S_f(S.w * 0.3)} ${S_f(y - 10)} ${S_f(S.w * 0.6)} ${S_f(y + 10)} ${S.w - 6} ${S_f(y)}`, 'none', 'ok', 0.8, ';opacity:.4'); }
      // arteriol, kapiller, venül
      s += P(S, `M2 ${yc - 13}H${xa}V${yc + 13}H2Z`, 'clin-soft', 'none', 0) + P(S, `M2 ${yc - 13}H${xa}M2 ${yc + 13}H${xa}`, 'none', 'clin', 3);
      s += P(S, `M${xb} ${yc - 16}H${S.w - 2}V${yc + 16}H${xb}Z`, 'basic-soft', 'none', 0) + P(S, `M${xb} ${yc - 16}H${S.w - 2}M${xb} ${yc + 16}H${S.w - 2}`, 'none', 'basic', 3);
      s += `<path d="M${xa} ${yc - hh}H${xb}V${yc + hh}H${xa}Z" style="fill:url(#yb01aKapG);stroke:none"/>`;
      s += P(S, `M${xa} ${yc - hh}H${xb}M${xa} ${yc + hh}H${xb}`, 'none', 'muted', 2.4);
      for (let j = 0; j < 6; j++) { const ex = xa + 24 + j * (xb - xa - 40) / 6; s += P(S, elips(ex, yc - hh + 2, 10, 2.2), 'muted', 'none', 0, ';opacity:.6') + P(S, elips(ex + 18, yc + hh - 2, 10, 2.2), 'muted', 'none', 0, ';opacity:.6'); }
      s += P(S, elips(xa + 2, yc - hh - 5, 6, 5), 'warn-soft', 'warn', 1.6) + P(S, elips(xa + 2, yc + hh + 5, 6, 5), 'warn-soft', 'warn', 1.6);
      for (let j = 0; j < 5; j++) { const x = xa + ((j / 5 * (xb - xa) + t * 40) % (xb - xa)); s += P(S, elips(x, yc + (j % 2 ? 5 : -5), 8, 5), 'clin', 'clin', 1, ';opacity:.75'); }
      // lenf kapilleri
      const lx = xb - (S.dar ? 120 : 170), ly = 92;
      s += P(S, `M${S.w - 2} ${ly - 11}H${lx + 11}A11 11 0 0 0 ${lx + 11} ${ly + 11}H${S.w - 2}`, 'ok-soft', 'ok', 2.2);
      s += P(S, `M${lx + 40} ${ly - 8}L${lx + 50} ${ly}L${lx + 40} ${ly + 8}M${lx + 80} ${ly - 8}L${lx + 90} ${ly}L${lx + 80} ${ly + 8}`, 'none', 'ok', 1.6);
      s += S.akis([ [lx + 14, ly], [S.w - 4, ly]], t, { renk: 'ok', n: 2, hiz: 0.25, r: 3 });
      s += S.t(lx + 4, ly - 18, 'Linfa ≈ 10% · ≈ 2 mL/min', { c: 'k b', renk: 'ok' });
      // süzülme ve geri emilim akışı
      [0.1, 0.24, 0.38, 0.52].forEach((q, j) => { s += S.akis([ [X(q), yc - hh], [X(q) + 14, yc - hh - 40]], t + j * 0.3, { renk: 'basic', n: 2, hiz: 0.35, r: 3 }); });
      [0.74, 0.9].forEach((q, j) => { s += S.akis([ [X(q) - 14, yc - hh - 40], [X(q), yc - hh]], t + j * 0.4, { renk: 'basic', n: 2, hiz: 0.33, r: 3 }); });
      s += S.akis([ [X(0.56), yc - hh - 46], [lx + 12, ly + 6]], t, { renk: 'basic', n: 1, hiz: 0.2, r: 3 });
      // basınç okları seçilen konumda
      const xm = X(u), dx = S.dar ? [-30, -10, 10, 30] : [-39, -13, 13, 39], y1 = yc + hh + 6, xg = Math.min(Math.max(xm, 12 - dx[0]), S.w - 12 - dx[3]);
      s += P(S, `M${S_f(xm)} ${yc - hh - 6}V${yc + hh + 4}`, 'none', 'accent', 2, ';stroke-dasharray:4 3');
      const oklar = [ [pc, 'clin', 1], [5, 'ok', 1], [6, 'warn', 1], [28, 'basic', -1]];
      oklar.forEach(([v, r, yon], j) => {
        const x = xg + dx[j], L = v * sk;
        s += S.ok(yon > 0 ? [ [x, y1], [x, y1 + L]] : [ [x, y1 + L], [x, y1]], { renk: r, w: 4 });
        s += S.t(x, y1 + L + 16, sayi(v, 0), { a: 'middle', c: 'b k', renk: r });
      });
      const nL = Math.abs(net) * sk * 1.4;
      if (Math.abs(net) > 0.5) s += S.ok(net > 0 ? [ [xm, yc - hh - 4], [xm, yc - hh - 4 - nL]] : [ [xm, yc - hh - 4 - nL], [xm, yc - hh - 4]], { renk: 'accent', w: 6 });
      // lejant ve net değer
      const lej = [ ['Pc hidrostática capilar', 'clin'], ['Pi presión tisular (−5)', 'ok'], ['πi oncótica tisular', 'warn'], ['πp oncótica plasmática', 'basic']];
      const lw = S.dar ? 175 : 270;
      lej.forEach(([a, r], j) => { const lx2 = 8 + (j % 2) * lw, ly2 = 16 + Math.floor(j / 2) * 20; s += P(S, `M${lx2} ${ly2 - 5}H${lx2 + 14}`, 'none', r, 5) + S.t(lx2 + 20, ly2, a, { c: 'k' }); });
      s += S.t(S.dar ? 8 : S.w / 2, S.dar ? 60 : 60, 'Neto ' + (net >= 0 ? '+' : '−') + sayi(Math.abs(net), 0) + ' mmHg ' + (net >= 0 ? '→ filtración hacia fuera' : '→ reabsorción hacia dentro'), { a: S.dar ? 'start' : 'middle', c: 'b', renk: 'accent' });
      s += S.t(xa, S.h - 8, 'Extremo arterial', { c: 'k b', renk: 'clin' }) + S.t(xb, S.h - 8, 'Extremo venoso', { a: 'end', c: 'k b', renk: 'basic' });
      return s;
    },
    metin: p => {
      const u = p.u / 100, pc = 30 - 20 * u, net = pc + 11 - 28;
      const uc = p.u === 0 ? 'En el extremo arterial' : p.u === 100 ? 'En el extremo venoso' : 'En el punto intermedio (se supone linealidad entre los extremos)';
      return `${uc} hacia fuera: Pc ${sayi(pc, 0)} + presión tisular 5 + oncótica tisular 6 mmHg; hacia dentro actúa la oncótica plasmática de 28 mmHg; neto ${net >= 0 ? sayi(net, 0) + ' mmHg hacia fuera' : sayi(-net, 0) + ' mmHg hacia dentro'}. En el ejemplo del libro, la presión neta es de +13 mmHg en el extremo arterial y de −7 mmHg en el venoso. [[K7 s. 2141]] Alrededor del 90% de lo filtrado se reabsorbe y el 10% restante (≈ 2 mL/min) vuelve por la linfa; el tono del esfínter precapilar determina la presión capilar arterial. [[K7 s. 2140]]`;
    },
  });

  /* ---------- 5) Kan hacmi – hücre dışı hacim ilişkisi (Şekil 49–1) ---------- */
  VIZ.yb01a_odem = el => SEKIL.sahne(el, {
    baslik: 'Volumen sanguíneo y líquido intersticial al aumentar el volumen extracelular', vb: [560, 300], vbDar: [360, 430],
    param: [{ id: 'v', ad: 'Volumen extracelular (relativo)', min: 0, max: 100, adim: 1, deger: 20 }],
    ciz(S, t, p) {
      const K = 55, sp = z => 6 * Math.log(1 + Math.exp(z / 6));
      const kan = x => 0.9 * (x - 0.9 * sp(x - K)) + 10;
      const bas = x => x <= K ? -5 + 5 * x / K : (x - K) * 0.06;
      const gx0 = S.dar ? 44 : 50, gx1 = S.dar ? 350 : 300, gy0 = 18, gy1 = S.dar ? 210 : 250;
      const X = v => gx0 + v / 100 * (gx1 - gx0), Y = v => gy1 - v / 70 * (gy1 - gy0);
      let s = P(S, `M${X(K)} ${gy0}H${gx1}V${gy1}H${X(K)}Z`, 'warn-soft', 'none', 0, ';opacity:.7');
      s += S.t((X(K) + gx1) / 2, gy0 + 18, 'Zona de edema', { a: 'middle', c: 'k b', renk: 'warn' });
      s += P(S, `M${gx0} ${gy0}V${gy1}H${gx1}`, 'none', 'ink', 1.6);
      const pts = []; for (let j = 0; j <= 100; j++) pts.push([X(j), Y(kan(j))]);
      s += S.cizgi(pts, { renk: 'clin', w: 3.2 });
      s += P(S, `M${X(K)} ${gy0}V${gy1}`, 'none', 'warn', 1.5, ';stroke-dasharray:5 4');
      s += S.t(X(K) + 4, gy1 - 8, 'presión tisular 0', { c: 'k', renk: 'warn' });
      const xv = X(p.v), yv = Y(kan(p.v));
      s += P(S, `M${S_f(xv)} ${gy1}V${S_f(yv)}H${gx0}`, 'none', 'accent', 1.4, ';stroke-dasharray:4 3') + S.daire(xv, yv, 7, { dolgu: 'accent', renk: 'paper', w: 2 });
      s += S.t(X(6), Y(kan(6)) - 14, 'normal', { c: 'k m' });
      s += S.t((gx0 + gx1) / 2, gy1 + 22, 'Volumen extracelular →', { a: 'middle', c: 'k' }) + S.t(16, (gy0 + gy1) / 2, 'Vol. sanguíneo →', { a: 'middle', c: 'k', r: -90 });
      // doku penceresi
      const tx = S.dar ? 10 : 322, ty = S.dar ? 252 : 18, tw = S.dar ? 200 : 228, th = S.dar ? 150 : 150;
      const serbest = p.v <= K ? 0.08 * p.v / K : 0.08 + (p.v - K) / (100 - K);
      s += S.kutu(tx, ty, tw, th, { dolgu: 'paper', renk: 'line', r: 12 });
      for (let j = 0; j < 7; j++) {
        const y = ty + 16 + j * 15, x0 = tx + 10, x1 = tx + tw - 10;
        s += P(S, `M${x0} ${y}C${x0 + tw * 0.3} ${y - 6} ${x0 + tw * 0.6} ${y + 6} ${x1} ${y}`, 'none', 'ok', 1.6);
        for (let q = 0; q < 8; q++) { const bx = x0 + 10 + q * (tw - 40) / 8; s += P(S, `M${S_f(bx)} ${y - 4}l3 8`, 'none', 'ok', 1, ';opacity:.6'); }
      }
      const nb = Math.round(1 + serbest * 9);
      for (let j = 0; j < nb; j++) {
        const bx = tx + 22 + rnd(j + 3) * (tw - 44), by = ty + 18 + rnd(j + 33) * (th - 60), r = 5 + serbest * 10 * (0.6 + rnd(j + 9) * 0.6);
        s += P(S, blob(S, bx, by, r, 0.08, j), 'basic-soft', 'basic', 1.4, ';opacity:.9');
      }
      const cy = ty + th - 22;
      s += P(S, `M${tx + 6} ${cy - 10}H${tx + tw - 6}V${cy + 10}H${tx + 6}Z`, 'clin-soft', 'clin', 2);
      s += S.t(tx + tw / 2, cy + 5, 'capilar', { a: 'middle', c: 'k', renk: 'clin' });
      s += S.t(tx + 10, ty + th + 18, ['Gel (proteoglucanos) + líquido libre'], { c: 'k m' });
      // basınç göstergesi
      const gx = S.dar ? 290 : 436, gyc = S.dar ? 352 : 262, gr = S.dar ? 58 : 48;
      const ang = v => Math.PI * (1 - (v + 6) / 9);
      const yay = (a0, a1) => `M${S_f(gx + gr * Math.cos(a0))} ${S_f(gyc - gr * Math.sin(a0))}A${gr} ${gr} 0 0 1 ${S_f(gx + gr * Math.cos(a1))} ${S_f(gyc - gr * Math.sin(a1))}`;
      s += P(S, yay(ang(-6), ang(0)), 'none', 'ok', 8) + P(S, yay(ang(0), ang(3)), 'none', 'warn', 8);
      const a = ang(bas(p.v));
      s += P(S, `M${gx} ${gyc}L${S_f(gx + (gr - 12) * Math.cos(a))} ${S_f(gyc - (gr - 12) * Math.sin(a))}`, 'none', 'ink', 3) + S.daire(gx, gyc, 4, { dolgu: 'ink', renk: 'ink' });
      s += S.t(gx - gr - 8, gyc + 4, '−5', { a: 'end', c: 'k b' }) + S.t(gx, gyc - gr - 8, '0', { a: 'middle', c: 'k b' });
      s += S.t(gx, gyc + 20, 'Presión tisular (mmHg)', { a: 'middle', c: 'k' });
      return s;
    },
    metin: p => p.v < 55
      ? 'Cuando la presión tisular es negativa (normalmente ≈ −5 mmHg), la mayor parte del agua intersticial está en el gel de proteoglucanos; al aumentar el volumen extracelular, el volumen sanguíneo sube de forma proporcional. [[K7 s. 2137]] [[K7 s. 2138]]'
      : 'Cuando la presión tisular se hace positiva, el líquido libre del gel aumenta con rapidez, el volumen adicional solo expande el intersticio y la curva del volumen sanguíneo se aplana: el intersticio es un depósito de rebosamiento para el espacio intravascular y su correlato clínico es el edema tisular. [[K7 s. 2137]] [[K7 s. 2138]]',
  });

  /* ---------- 6) Günlük su bilançosu (Sankey) ---------- */
  VIZ.yb01a_bilanco = el => SEKIL.sahne(el, {
    baslik: 'Ingreso diario de agua y vías de pérdida', vb: [560, 300], vbDar: [360, 372], hareket: true, sure: 20,
    secenek: { id: 'v', ad: 'Resaltar', liste: [{ d: 'hepsi', ad: 'Todo' }, { d: 'bobrek', ad: 'Riñón' }, { d: 'buhar', ad: 'Evaporación' }] },
    ciz(S, t, p) {
      const k = 0.08, g = S.dar ? 30 : 14, top0 = 14;
      const giris = [ ['Metabólica', 300], ['Otros aportes', 2200]];
      const cikis = [ ['Orina', 1500, 'bobrek'], ['Respiración', 400, 'buhar'], ['Piel', 400, 'buhar'], ['Sudor', 100, ''], ['Heces', 100, '']];
      const totOut = 200 + 4 * g, ry0 = top0 + (totOut - 200) / 2;
      const xL = S.dar ? 86 : 122, xR0 = S.dar ? 140 : 232, xR1 = S.dar ? 186 : 300, xO = S.dar ? 262 : 420;
      const serit = (xa, a0, a1, xb, b0, b1) => { const xm = (xa + xb) / 2; return `M${S_f(xa)} ${S_f(a0)}C${S_f(xm)} ${S_f(a0)} ${S_f(xm)} ${S_f(b0)} ${S_f(xb)} ${S_f(b0)}L${S_f(xb)} ${S_f(b1)}C${S_f(xm)} ${S_f(b1)} ${S_f(xm)} ${S_f(a1)} ${S_f(xa)} ${S_f(a1)}Z`; };
      let s = '', y = ry0;
      giris.forEach(([ad, v], j) => {
        const h = v * k, sol = p.v === 'hepsi';
        s += P(S, serit(xL, y, y + h, xR0, y, y + h), j ? 'basic-soft' : 'ok-soft', j ? 'basic' : 'ok', 1.2, `;opacity:${sol ? 1 : 0.35}`);
        s += S.akis([ [xL, y + h / 2], [xR0, y + h / 2]], t, { renk: j ? 'basic' : 'ok', n: Math.max(1, Math.round(v / 500)), hiz: 0.06, r: 3 });
        s += S.t(xL - 6, y + h / 2 - 2, [ad, bin(v) + ' mL'], { a: 'end', c: 'k', lh: 16 });
        y += h;
      });
      s += P(S, `M${xR0} ${S_f(ry0 - 6)}Q${xR0} ${S_f(ry0 - 14)} ${xR0 + 10} ${S_f(ry0 - 14)}H${xR1 - 10}Q${xR1} ${S_f(ry0 - 14)} ${xR1} ${S_f(ry0 - 6)}V${S_f(ry0 + 206)}Q${xR1} ${S_f(ry0 + 216)} ${xR1 - 10} ${S_f(ry0 + 216)}H${xR0 + 10}Q${xR0} ${S_f(ry0 + 216)} ${xR0} ${S_f(ry0 + 206)}Z`, 'basic-soft', 'basic', 2.4);
      const dalga = Math.sin(t * 1.5) * 3;
      s += P(S, `M${xR0 + 2} ${S_f(ry0 + 4 + dalga)}Q${(xR0 + xR1) / 2} ${S_f(ry0 - 4 - dalga)} ${xR1 - 2} ${S_f(ry0 + 4 + dalga)}`, 'none', 'basic', 1.6);
      s += S.t((xR0 + xR1) / 2, ry0 + 100, ['Agua', 'corporal'], { a: 'middle', c: 'b k', lh: 16 });
      let yr = ry0, yo = top0;
      cikis.forEach(([ad, v, grp], j) => {
        const h = v * k, on = p.v === 'hepsi' || p.v === grp, r = grp === 'bobrek' ? 'clin' : grp === 'buhar' ? 'warn' : 'muted';
        s += P(S, serit(xR1, yr, yr + h, xO, yo, yo + h), r === 'muted' ? 'line' : r + '-soft', r, 1.2, `;opacity:${on ? 1 : 0.3}`);
        if (on) s += S.akis([ [xR1, yr + h / 2], [(xR1 + xO) / 2, (yr + yo + h) / 2], [xO, yo + h / 2]], t, { renk: r === 'muted' ? 'ink' : r, n: Math.max(1, Math.round(v / 300)), hiz: 0.06, r: 3 });
        s += S.dar ? S.t(xO + 6, yo + h / 2 - 2, [ad, bin(v) + ' mL'], { c: on ? 'k b' : 'k m', lh: 16 })
          : S.t(xO + 8, yo + h / 2 + 5, ad + ' ' + bin(v) + ' mL', { c: on ? 'k b' : 'k m' });
        yr += h; yo += h + g;
      });
      s += S.t(4, S.h - 6, 'Ingreso 2.500 mL/día', { c: 'b k', renk: 'basic' }) + S.t(S.w - 4, S.h - 6, 'Salida 2.500 mL/día', { a: 'end', c: 'b k', renk: 'clin' });
      return s;
    },
    metin: p => ({
      hepsi: 'En el adulto, el ingreso medio diario de agua es de 2.500 mL, de los cuales unos 300 mL son agua metabólica; se pierde la misma cantidad de agua por la orina (1.500 mL), la respiración (400 mL), la piel (400 mL), el sudor (100 mL) y las heces (100 mL). El grosor de la banda es proporcional a la cantidad. [[K7 s. 2142]]',
      bobrek: 'La mayor pérdida es la orina: 1.500 de los 2.500 mL. Si la ADH se suprime por completo, el riñón puede eliminar hasta 10–20 L de agua al día. [[K7 s. 2142]] [[K7 s. 2146]]',
      buhar: 'La evaporación por la vía respiratoria y por la piel es de 400 + 400 mL; como la evaporación aporta el 20–25% de la pérdida normal de calor, también es importante en la termorregulación. [[K7 s. 2142]]',
    })[p.v],
  });

  /* ---------- 7) Sıvı yükü: iki kompartmanlı ozmometre (Tablo 49–3) ---------- */
  VIZ.yb01a_yuk = el => SEKIL.sahne(el, {
    baslik: 'Nuevo equilibrio intracelular y extracelular tras una carga de líquido', vb: [560, 290], vbDar: [360, 318], hareket: true, sure: 6.5, dongu: false,
    secenek: { id: 'y', ad: 'Carga', liste: [{ d: '0', ad: 'Inicial' }, { d: '1', ad: '2 L de salino isotónico' }, { d: '2', ad: '2 L de agua' }, { d: '3', ad: 'Hipertónica (600 mOsm)' }] },
    ciz(S, t, p) {
      const i = +p.y, W = [0, 2, 2, 0][i], O = [0, 560, 0, 600][i], ViF = [25, 25, 26.2, 23.8][i];
      const u1 = i ? yum((t - 0.8) / 1.4) : 0, u2 = i ? yum((t - 2.4) / 3) : 0;
      const Vi = 25 + (ViF - 25) * u2, Ve = 17 + W * u1 - (Vi - 25), Oe = 4760 + O * u1;
      const L = S.dar ? 14 : 30, R = S.w - L, k = (R - L) / 46, top = S.dar ? 96 : 82, h = S.dar ? 120 : 120;
      const xm = L + Vi * k, xe = xm + Ve * k;
      let s = P(S, `M${L} ${top - 10}V${top + h}H${R}V${top - 10}`, 'none', 'muted', 4);
      for (let v = 0; v <= 46; v += 2) s += P(S, `M${S_f(L + v * k)} ${top + h}v${v % 10 ? 4 : 8}`, 'none', 'muted', 1.2);
      s += P(S, `M${L} ${top}H${S_f(xm)}V${top + h - 2}H${L}Z`, 'basic-soft', 'none', 0) + P(S, `M${S_f(xm)} ${top}H${S_f(xe)}V${top + h - 2}H${S_f(xm)}Z`, 'clin-soft', 'none', 0);
      // hücre zarı (çift tabaka)
      const zar = dx => S.d(Array.from({ length: 13 }, (_, j) => [xm + dx + Math.sin(j * 1.3 + t) * 1.5, top - 4 + j * (h + 2) / 12]));
      s += P(S, zar(-3), 'none', 'basic', 2) + P(S, zar(3), 'none', 'basic', 2);
      for (let j = 0; j < 12; j++) { const y = top + 2 + j * h / 12; s += S.daire(xm - 5, y, 2.4, { dolgu: 'basic', renk: 'none', w: 0 }) + S.daire(xm + 5, y, 2.4, { dolgu: 'basic', renk: 'none', w: 0 }); }
      // parçacıklar: yoğunluk = osmolalite
      for (let j = 0; j < 35; j++) s += S.daire(L + 6 + rnd(j) * (Vi * k - 14), top + 8 + rnd(j + 100) * (h - 18), 3, { dolgu: 'basic', renk: 'paper', w: 0.8 });
      const ne = Math.round(Oe / 200);
      for (let j = 0; j < ne; j++) s += S.daire(xm + 8 + rnd(j + 200) * (Ve * k - 14), top + 8 + rnd(j + 300) * (h - 18), 3, { dolgu: 'clin', renk: 'paper', w: 0.8 });
      if (u2 > 0.02 && u2 < 0.98 && Math.abs(ViF - 25) > 0.1) [0.25, 0.5, 0.75].forEach(q => {
        const y = top + q * h, a = [xm - 26, y], b = [xm + 26, y];
        s += S.akis(ViF > 25 ? [b, a] : [a, b], t, { renk: 'accent', n: 2, hiz: 0.7, r: 3.2 });
      });
      // serum torbası
      if (i) {
        const bx = S.dar ? R - 28 : R - 70, by = 6;
        s += P(S, `M${bx - 15} ${by + 4}Q${bx - 15} ${by} ${bx - 11} ${by}H${bx + 11}Q${bx + 15} ${by} ${bx + 15} ${by + 4}V${by + 36}Q${bx + 15} ${by + 46} ${bx + 4} ${by + 48}H${bx - 4}Q${bx - 15} ${by + 46} ${bx - 15} ${by + 36}Z`, i === 3 ? 'warn-soft' : 'accent-soft', 'muted', 1.6);
        s += P(S, `M${bx - 15} ${S_f(by + 8 + 36 * u1)}H${bx + 15}`, 'none', 'muted', 1, ';stroke-dasharray:3 3');
        s += P(S, `M${bx - 4} ${by + 52}h8v12h-8Z`, 'paper', 'muted', 1.4) + P(S, `M${bx} ${by + 48}v4M${bx} ${by + 64}V${top - 6}`, 'none', 'muted', 1.6);
        if (u1 > 0 && u1 < 1) s += S.akis([ [bx, by + 66], [bx, top + 6]], t, { renk: i === 3 ? 'warn' : 'accent', n: 2, hiz: 1, r: 3 });
      }
      // etiketler
      const oi = 7000 / Vi, oe = Oe / Ve, son = t >= 5.4 || !i;
      const osmT = son ? [280, 280, 267, 294][i] : null, na = [140, 140, 133, 147][i];
      const lab = (x, renk, ad, v, o) => S.t(x, top - (S.dar ? 40 : 34), [ad, sayi(v) + ' L'], { a: 'middle', c: 'b k', renk, lh: 16 }) + S.t(x, top + h + 26, Math.round(o) + ' mOsm/kg', { a: 'middle', c: 'k' });
      s += lab((L + xm) / 2, 'basic', 'Intracelular', Vi, osmT || oi) + lab((xm + xe) / 2, 'clin', 'Extracelular', Ve, osmT || oe);
      s += S.t(L, S.h - 8, 'Total ' + (Vi + Ve).toFixed(0) + ' L · ' + bin(4760 + O * u1 + 7000) + ' mOsm', { c: 'k m' });
      if (son) s += S.rozet(S.w - (S.dar ? 70 : 90), S.h - 14, 'Na⁺ ≈ ' + na + ' mEq/L', { dolgu: 'accent-soft', renk: 'accent' });
      return s;
    },
    metin: p => [
      'Situación inicial: 42 L de agua se reparten en 25 L intracelulares y 17 L extracelulares; ambos a 280 mOsm/kg, con un total de 11.760 mOsm (7.000 dentro y 4.760 fuera) y Na⁺ de 140 mEq/L. La densidad de partículas indica la osmolalidad. [[K7 s. 2143]]',
      '2 L de suero salino isotónico: total de 44 L y 12.320 mOsm, la osmolalidad sigue en 280 mOsm/kg; los 25 L intracelulares no cambian y los dos litros quedan en el medio extracelular (19 L). [[K7 s. 2144]]',
      '2 L de agua libre: 11.760 mOsm / 44 L ≈ 267 mOsm/kg; el agua pasa a través de la membrana a la célula, con 26,2 L intracelulares (+1,2) y 17,8 L extracelulares (+0,8), Na⁺ ≈ 133 mEq/L. [[K7 s. 2144]]',
      'Carga hipertónica sin agua (600 mOsm): 12.360 mOsm / 42 L ≈ 294 mOsm/kg; 1,2 L de agua salen de la célula, con 23,8 L intracelulares y 18,2 L extracelulares, Na⁺ ≈ 147 mEq/L. El libro denomina esta fila «600 mEq de NaCl». [[K7 s. 2144]]',
    ][+p.y],
  });

  /* ---------- 8) Osmolal açık: hesaplanan ve ölçülen sütun ---------- */
  VIZ.yb01a_acik = el => SEKIL.sahne(el, {
    baslik: 'Osmolalidad calculada y medida', vb: [560, 330], vbDar: [360, 400],
    secenek: { id: 'm', ad: 'Cálculo', liste: [{ d: 'toplam', ad: 'Total (con BUN)' }, { d: 'etkin', ad: 'Efectiva (sin urea)' }] },
    param: [
      { id: 'na', ad: 'Na⁺', min: 120, max: 160, adim: 1, deger: 140, birim: 'mEq/L' },
      { id: 'glu', ad: 'Glucosa', min: 50, max: 900, adim: 10, deger: 90, birim: 'mg/dL' },
      { id: 'bun', ad: 'BUN', min: 5, max: 100, adim: 1, deger: 14, birim: 'mg/dL' },
      { id: 'olc', ad: 'Osmolalidad medida', min: 260, max: 380, adim: 1, deger: 290, birim: 'mOsm/kg' }],
    ciz(S, t, p) {
      const a = 2 * p.na, b = p.glu / 18, c = p.bun / 2.8, etkin = p.m === 'etkin', hes = a + b + c, acik = p.olc - hes;
      const gx0 = S.dar ? 48 : 56, gx1 = S.dar ? 350 : 360, gy0 = 20, gy1 = S.dar ? 290 : 250;
      const Y = v => gy1 - (v - 200) / 220 * (gy1 - gy0);
      let s = '';
      for (let v = 200; v <= 420; v += 50) s += P(S, `M${gx0} ${S_f(Y(v))}H${gx1}`, 'none', 'line', 1) + S.t(gx0 - 6, Y(v) + 5, String(v), { a: 'end', c: 'k m' });
      s += P(S, `M${gx0} ${gy0}V${gy1}`, 'none', 'ink', 1.6) + P(S, `M${gx0 - 6} ${gy1 + 2}l12 -6M${gx0 - 6} ${gy1 + 8}l12 -6`, 'none', 'ink', 1.4);
      s += S.t(14, (gy0 + gy1) / 2, 'mOsm/kg', { a: 'middle', c: 'k', r: -90 });
      const cw = S.dar ? 74 : 86, c1 = S.dar ? 78 : 130, c2 = S.dar ? 186 : 266;
      const seg = (y0, y1, r, op = 1, kesik = false) => P(S, `M${c1} ${S_f(Y(y1))}H${c1 + cw}V${S_f(Y(y0))}H${c1}Z`, r + '-soft', r, 1.6, `;opacity:${op}${kesik ? ';stroke-dasharray:4 3' : ''}`);
      s += seg(200, a, 'basic') + seg(a, a + b, 'warn') + seg(a + b, hes, 'clin', etkin ? 0.35 : 1, etkin);
      s += P(S, `M${c2} ${S_f(Y(p.olc))}H${c2 + cw}V${S_f(Y(200))}H${c2}Z`, 'accent-soft', 'accent', 1.8);
      s += S.t(c1 + cw / 2, Y(a) + 22, '2×Na⁺', { a: 'middle', c: 'b k' }) + S.t(c1 + cw / 2, Y(a) + 40, sayi(a, 0), { a: 'middle', c: 'k' });
      s += S.t(c1 + cw / 2, gy1 + 20, 'Calculada', { a: 'middle', c: 'b k' }) + S.t(c2 + cw / 2, gy1 + 20, 'Medida', { a: 'middle', c: 'b k' });
      const ust = etkin ? a + b : hes;
      s += S.t(c1 + cw / 2, Y(ust) - 8, sayi(ust, 0), { a: 'middle', c: 'b', renk: etkin ? 'warn' : 'clin' });
      s += S.t(c2 + cw / 2, Y(p.olc) - 8, String(p.olc), { a: 'middle', c: 'b', renk: 'accent' });
      s += S.daire(c1 + cw, Y(hes), 4.5, { dolgu: 'clin', renk: 'paper', w: 1.5 }) + S.daire(c2 + cw, Y(p.olc), 4.5, { dolgu: 'accent', renk: 'paper', w: 1.5 });
      // açık köşeli ayracı (toplam hesaba göre)
      const bxk = c2 + cw + 8;
      s += P(S, `M${c1 + cw} ${S_f(Y(hes))}H${bxk + 6}`, 'none', 'clin', 1.2, ';stroke-dasharray:4 3');
      if (Math.abs(acik) >= 1) {
        s += P(S, `M${bxk} ${S_f(Y(hes))}h6V${S_f(Y(p.olc))}h-6`, 'none', acik > 0 ? 'crit' : 'muted', 2.4);
        s += S.t(bxk + 12, (Y(hes) + Y(p.olc)) / 2 + 5, [acik > 0 ? 'Brecha' : 'Medida', acik > 0 ? '+' + sayi(acik, 0) : 'menor'], { c: 'b k', renk: acik > 0 ? 'crit' : 'muted', lh: 16 });
      } else s += S.t(bxk + 12, Y(p.olc) + 5, 'Brecha ≈ 0', { c: 'b k', renk: 'ok' });
      // lejant
      const lj = [ ['2×Na⁺', sayi(a, 0), 'basic'], ['Glucosa/18', sayi(b, 1), 'warn'], ['BUN/2,8', sayi(c, 1) + (etkin ? ' (sin efecto)' : ''), 'clin']];
      lj.forEach(([ad, v, r], j) => {
        const lx = S.dar ? 14 : gx0 + j * 160, ly = S.dar ? gy1 + 50 + j * 22 : gy1 + 52;
        s += P(S, `M${lx} ${ly - 10}h14v14h-14Z`, r + '-soft', r, 1.4) + S.t(lx + 20, ly + 2, ad + ' = ' + v, { c: 'k' });
      });
      // plazma tüpü: %93 su, %7 lipid + protein
      const tx = S.dar ? 220 : 444, ty = S.dar ? gy1 + 36 : 40, th = S.dar ? 84 : 190, tw = 40;
      if (!S.dar) {
        s += P(S, `M${tx} ${ty}V${ty + th - 20}A20 20 0 0 0 ${tx + tw} ${ty + th - 20}V${ty}`, 'none', 'muted', 2.4);
        s += P(S, `M${tx + 2} ${S_f(ty + th * 0.07)}H${tx + tw - 2}V${ty + th - 20}A18 18 0 0 1 ${tx + 2} ${ty + th - 20}Z`, 'basic-soft', 'none', 0);
        s += P(S, `M${tx + 2} ${ty + 2}H${tx + tw - 2}V${S_f(ty + th * 0.07)}H${tx + 2}Z`, 'warn', 'none', 0, ';opacity:.6');
        s += S.t(tx + tw + 6, ty + 12, ['7% lípidos', '+ proteínas'], { c: 'k', lh: 15 }) + S.t(tx + tw + 6, ty + th / 2, ['93%', 'agua'], { c: 'k b', renk: 'basic', lh: 16 });
        s += S.t(tx + tw / 2, ty + th + 20, 'Plasma', { a: 'middle', c: 'b k' });
      } else {
        s += P(S, `M${tx} ${ty}H${tx + 120}A12 12 0 0 1 ${tx + 120} ${ty + 24}H${tx}Z`, 'basic-soft', 'muted', 2);
        s += P(S, `M${tx} ${ty}h9v24h-9Z`, 'warn', 'none', 0, ';opacity:.6');
        s += S.t(tx, ty + 44, ['Plasma: 93% agua', '7% lípidos + proteínas'], { c: 'k', lh: 18 });
      }
      return s;
    },
    metin: p => {
      const a = 2 * p.na, b = p.glu / 18, c = p.bun / 2.8, hes = a + b + c, acik = p.olc - hes;
      const ilk = p.m === 'etkin'
        ? `Osmolalidad efectiva = 2 × ${p.na} + ${p.glu}/18 = ${sayi(a + b, 0)} mOsm/kg; la urea se excluye porque atraviesa fácilmente la membrana. [[K7 s. 2145]]`
        : `Calculada = 2 × ${p.na} + ${p.glu}/18 + ${p.bun}/2,8 = ${sayi(hes, 0)} mOsm/kg (Na⁺ en mEq/L, glucosa y BUN en mg/dL). [[K7 s. 2145]]`;
      const iki = acik >= 1
        ? ` La diferencia con la osmolalidad medida ${p.olc} (brecha osmolal) ≈ ${sayi(acik, 0)}: hay que pensar en etanol, metanol, etilenglicol, alcohol isopropílico, manitol, moléculas retenidas en la enfermedad renal crónica, cetonas o glicina en la RTUP; también puede aparecer una brecha cuando disminuye la fracción de agua del plasma (93%). [[K7 s. 2145]]`
        : ' El valor medido no supera al calculado; no hay una brecha osmolal evidente. [[K7 s. 2145]]';
      return ilk + iki + ' Cada aumento de 62 mg/dL de glucosa reduce el Na⁺ plasmático en aproximadamente 1 mEq/L. [[K7 s. 2145]]';
    },
  });

  /* ---------- 9) ADH ve susama: duyarga → arka hipofiz → toplayıcı tübül ---------- */
  VIZ.yb01a_kontrol = el => SEKIL.sahne(el, {
    baslik: 'Cómo regulan la osmolalidad y la distensión la excreción de agua a través de la ADH', vb: [560, 300], vbDar: [360, 606], hareket: true, sure: 10,
    secenek: { id: 'u', ad: 'Estímulo', liste: [{ d: '0', ad: 'Osmolalidad ↑' }, { d: '1', ad: 'Osmolalidad ↓' }, { d: '2', ad: 'Distensión ↓' }, { d: '3', ad: 'Distensión ↑' }] },
    ciz(S, t, p) {
      const i = +p.u, adh = i === 0 || i === 2, u = yum(t / 2.5), osmo = i < 2;
      const pos = S.dar ? [ [6, 42], [186, 42], [95, 340]] : [ [4, 42], [195, 42], [386, 42]];
      const bas = S.dar ? [ ['Hipotálamo', 'osmorreceptor'], ['Neurohipófisis', '(ADH)'], ['Túbulo colector', '']] : [ ['Hipotálamo', 'osmorreceptor'], ['Neurohipófisis', '(ADH)'], ['Túbulo', 'colector']];
      if (!osmo) bas[0] = ['Aurícula / vena grande', 'receptor de distensión'];
      let s = '';
      // A: duyarga
      let a = P(S, 'M2 0H168V236H2Z', 'paper', 'line', 1.2, ';opacity:.9');
      if (osmo) {
        const r = 32 * (1 + (i === 0 ? -0.22 : 0.22) * u), nd = i === 0 ? 18 : 8;
        for (let j = 0, say = 0; say < nd && j < 200; j++) { const x = 14 + rnd(j + 7) * 142, y = 14 + rnd(j + 77) * 130; if (Math.hypot(x - 85, y - 78) < 50) continue; a += S.daire(x, y, 3, { dolgu: 'accent', renk: 'paper', w: 0.8 }); say++; }
        a += P(S, 'M85 112 V236', 'none', 'basic', 3);
        a += P(S, blob(S, 85, 78, r, 0.05, t), 'basic-soft', 'basic', 2.4) + P(S, elips(85, 78, r * 0.32, r * 0.28), 'basic', 'none', 0, ';opacity:.55');
        a += P(S, 'M60 60 L40 40 M110 60 L130 40 M58 96 L36 110', 'none', 'basic', 2.4);
        if (u < 0.97) for (let j = 0; j < 6; j++) { const g = j / 6 * Math.PI * 2 + 0.5, o = [85 + Math.cos(g) * (r + 26), 78 + Math.sin(g) * (r + 26)], q = [85 + Math.cos(g) * (r - 6), 78 + Math.sin(g) * (r - 6)]; a += S.akis(i === 0 ? [q, o] : [o, q], t, { renk: 'basic', n: 1, hiz: 0.7, r: 2.6 }); }
        const su = i === 0 ? 1 - 0.6 * yum((t - 2) / 4) : 1, gx = 120, gy = 168;
        a += P(S, `M${gx} ${gy}L${gx + 30} ${gy}L${gx + 26} ${gy + 52}L${gx + 4} ${gy + 52}Z`, 'paper', 'muted', 1.8, i === 0 ? '' : ';opacity:.4');
        a += P(S, `M${S_f(gx + 2 + 2 * (1 - su))} ${S_f(gy + 52 - 46 * su)}L${S_f(gx + 28 - 2 * (1 - su))} ${S_f(gy + 52 - 46 * su)}L${gx + 26} ${gy + 51}L${gx + 4} ${gy + 51}Z`, 'basic-soft', 'none', 0, i === 0 ? '' : ';opacity:.4');
      } else {
        const R = 46 * (i === 3 ? 1 + 0.18 * u : 1 - 0.18 * u);
        a += P(S, elips(85, 92, R + 9, R * 0.86 + 9), 'clin-soft', 'clin', 2) + P(S, elips(85, 92, R, R * 0.86), 'paper', 'clin', 1.6);
        a += P(S, `M${S_f(85 + R * 0.7)} ${S_f(92 - R * 0.7)} l10 -8 M${S_f(85 + R * 0.7)} ${S_f(92 - R * 0.7)} l12 2 M${S_f(85 - R * 0.7)} ${S_f(92 - R * 0.7)} l-10 -8`, 'none', 'warn', 2);
        a += P(S, `M${S_f(85 + R * 0.7 + 10)} ${S_f(92 - R * 0.7 - 8)}C150 20 168 30 168 40`, 'none', 'warn', 2);
        a += S.akis([ [85 + R * 0.7 + 10, 92 - R * 0.7 - 8], [168, 40]], t, { renk: 'warn', n: i === 3 ? 3 : 1, hiz: i === 3 ? 0.9 : 0.3, r: 3 });
        a += S.akis([ [85, 92], [85, 236]], t, { renk: 'clin', n: 1, hiz: 0.25, r: 3 });
        if (i === 3) for (let j = 0; j < 4; j++) a += S.akis([ [85 + (j - 1.5) * 18, 92 + R * 0.86 + 10], [85 + (j - 1.5) * 26, 200]], t + j * 0.5, { renk: 'ok', n: 1, hiz: 0.5, r: 3.2 });
        a += S.t(85, 92 + 5, i === 3 ? 'se distiende' : 'se vacía', { a: 'middle', c: 'k m' });
      }
      // B: hipotalamus + arka hipofiz
      let b = P(S, 'M2 0H168V236H2Z', 'paper', 'line', 1.2, ';opacity:.9');
      b += P(S, 'M10 20 C50 8 120 8 160 22 L160 60 C120 50 50 50 10 60Z', 'basic-soft', 'basic', 1.4, ';opacity:.6');
      b += P(S, elips(70, 34, 9, 7), 'basic', 'basic', 1) + P(S, elips(96, 30, 9, 7), 'basic', 'basic', 1);
      b += P(S, 'M68 56 C70 90 78 112 84 140', 'none', 'basic-soft', 16) + P(S, 'M66 56 C68 90 76 112 82 140', 'none', 'muted', 1.2);
      b += P(S, 'M40 160 C30 130 66 126 82 140 C98 126 140 130 132 162 C126 194 92 206 84 196 C70 206 46 192 40 160 Z', 'warn-soft', 'muted', 2);
      b += P(S, 'M84 140 C92 150 94 178 84 196 C76 206 104 210 120 196 C136 182 134 146 110 136 C100 132 90 134 84 140Z', 'clin-soft', 'clin', 1.6);
      b += P(S, 'M70 40 C72 90 86 120 104 166 M96 36 C100 90 98 120 112 160', 'none', 'basic', 2.2);
      const nA = adh ? 5 : 1, hz = adh ? 0.5 : 0.12;
      b += S.akis([ [70, 40], [80, 100], [104, 166]], t, { renk: 'clin', n: nA, hiz: hz, r: 3.2 }) + S.akis([ [96, 36], [102, 100], [112, 160]], t + 0.7, { renk: 'clin', n: nA, hiz: hz, r: 3.2 });
      b += P(S, 'M120 178 C140 178 150 200 168 200', 'none', 'clin', 7) + P(S, 'M120 178 C140 178 150 200 168 200', 'none', 'clin-soft', 3.5);
      if (adh) b += S.akis([ [120, 178], [144, 186], [168, 200]], t, { renk: 'clin', n: 2, hiz: 0.5, r: 2.6 });
      const sev = adh ? 0.25 + 0.7 * u : 0.65 - 0.55 * u;
      b += S.kutu(14, 216, 142, 12, { dolgu: 'paper', renk: 'line', r: 6 }) + S.kutu(14, 216, 142 * sev, 12, { dolgu: 'clin', renk: 'clin', r: 6 });
      // C: toplayıcı tübül
      let c = P(S, 'M2 0H168V236H2Z', 'paper', 'line', 1.2, ';opacity:.9');
      c += P(S, 'M14 4V200 M156 4V200', 'none', 'clin', 7) + P(S, 'M14 4V200 M156 4V200', 'none', 'clin-soft', 3.5);
      for (let j = 0; j < 8; j++) {
        const y = 6 + j * 24;
        c += P(S, `M44 ${y}h20q4 0 4 4v16q0 4 -4 4h-20q-4 0 -4 -4v-16q0 -4 4 -4Z`, 'ok-soft', 'ok', 1.2) + P(S, `M106 ${y}h20q4 0 4 4v16q0 4 -4 4h-20q-4 0 -4 -4v-16q0 -4 4 -4Z`, 'ok-soft', 'ok', 1.2);
        c += P(S, elips(54, y + 12, 4, 3), 'ok', 'none', 0, ';opacity:.6') + P(S, elips(116, y + 12, 4, 3), 'ok', 'none', 0, ';opacity:.6');
      }
      c += P(S, 'M70 4H100V200H70Z', 'warn-soft', 'none', 0, ';opacity:.55');
      const nR = adh ? Math.round(1 + 3 * u) : 0;
      for (let j = 0; j < 4; j++) {
        if (j >= nR) continue;
        const y = 30 + j * 44;
        c += S.akis([ [80, y], [20, y + 6]], t + j * 0.3, { renk: 'basic', n: 1, hiz: 0.55, r: 3 }) + S.akis([ [90, y + 14], [150, y + 20]], t + j * 0.4, { renk: 'basic', n: 1, hiz: 0.55, r: 3 });
      }
      const akim = adh ? 1 : 5;
      c += S.akis([ [85, 4], [85, 230]], t, { renk: 'basic', n: akim, hiz: adh ? 0.12 : 0.4, r: 3 });
      if (i === 3) c += S.akis([ [78, 4], [78, 230]], t + 0.4, { renk: 'warn', n: 3, hiz: 0.35, r: 3 });
      c += P(S, `M85 200V232`, 'none', 'warn', adh ? 4 : 14, ';opacity:.5');
      // yerleştir
      [a, b, c].forEach((g, j) => {
        s += S.t(pos[j][0] + 85, pos[j][1] - 26, bas[j], { a: 'middle', c: 'b k', lh: 16 });
        s += `<g transform="translate(${pos[j][0]} ${pos[j][1]})">${g}</g>`;
      });
      const okRenk = adh ? 'clin' : 'muted';
      if (S.dar) {
        s += S.ok([ [176, 120], [192, 120]], { renk: osmo ? 'basic' : 'warn', w: 3 });
        s += S.ok([ [354, 242], [354, 300], [260, 330]], { renk: okRenk, w: 3, kesik: !adh });
      } else {
        s += S.ok([ [174, 150], [197, 150]], { renk: osmo ? 'basic' : 'warn', w: 3 });
        s += S.ok([ [364, 242], [390, 242]], { renk: okRenk, w: 3, kesik: !adh });
      }
      const ozet = [ ['ADH ↑ · sed ↑', 'orina escasa, concentrada'], ['ADH ↓ · sed ↓', 'diuresis acuosa'], ['ADH refleja ↑', 'reabsorción de agua ↑'], ['ADH ↓ · PNA ↑', 'excreción de Na⁺ y agua ↑']][i];
      s += S.t(S.w / 2, S.h - 6, ozet.join(' → '), { a: 'middle', c: 'b k', renk: 'accent' });
      return s;
    },
    metin: p => [
      'Cuando aumenta la osmolalidad extracelular, las neuronas sensibles del hipotálamo pierden agua y se encogen, y la hipófisis posterior libera ADH; en el túbulo colector la reabsorción de agua aumenta de forma notable. Los osmorreceptores del área preóptica lateral estimulan la sed, que es la principal defensa frente a la hiperosmolalidad. [[K7 s. 2146]] [[K7 s. 2147]]',
      'Cuando la osmolalidad desciende, los osmorreceptores se hinchan, la ADH se suprime y comienza la diuresis acuosa; a medida que se metaboliza la ADH circulante, la diuresis alcanza su máximo a los 90–120 min y, con supresión completa, el riñón puede eliminar hasta 10–20 L de agua al día. La hipoosmolalidad también suprime la sed. [[K7 s. 2146]]',
      'Cuando disminuye la tensión de la pared en los barorreceptores carotídeos y en los receptores de baja presión de la aurícula, la vena cava y las arterias pulmonares, aumenta por vía refleja la liberación de ADH. La actividad simpática en el dolor, el estrés y la hipoxia también aumenta la ADH. [[K7 s. 2146]]',
      'Cuando aumenta la distensión de estos receptores, se suprime la liberación de ADH; la distensión auricular además induce la secreción de PNA, que aumenta la eliminación renal de sodio y agua (flujo naranja de Na⁺ en el túbulo). [[K7 s. 2146]]',
    ][+p.u],
  });

  /* ---------- Kapiller duvar resmi (mevcut, korunur) ---------- */
  VIZ.yb01a_bariyer = el => SEKIL.cizim(el, {
    baslik:'Pared capilar y célula tisular', giris:'El endotelio separa el plasma del intersticio, y la membrana de la célula tisular separa el medio intracelular del intersticio. [[K7 s. 2135]] [[K7 s. 2138–2139]]',
    gorunumler:[{ ad:'Sección de la pared', resim:'../img/yogun/01a-kapiller.webp', en:1024, boy:342,
      noktalar:[
        { x:340,y:130,ad:'Plasma',metin:'La albúmina del líquido intravascular genera una diferencia osmótica a través del endotelio. [[K7 s. 2138]]' },
        { x:310,y:212,ad:'Célula endotelial',metin:'Una sola capa de células endoteliales junto con la membrana basal forma la pared capilar. [[K7 s. 2139]]' },
        { x:513,y:213,ad:'Hendidura intercelular',metin:'La hendidura de 6–7 nm de ancho entre células endoteliales vecinas da paso a los iones pequeños. [[K7 s. 2139]]' },
        { x:709,y:229,ad:'Membrana basal',metin:'Las células endoteliales se apoyan en la membrana basal; la pared capilar típica tiene unos 0,5 µm de grosor. [[K7 s. 2139]]' },
        { x:388,y:287,ad:'Intersticio',metin:'La mayor parte del agua entre el endotelio y la célula tisular forma un gel con los proteoglucanos. [[K7 s. 2135]] [[K7 s. 2137]]' },
        { x:857,y:282,ad:'Célula tisular',metin:'La diferencia de concentración de las partículas que no atraviesan la membrana celular determina el movimiento neto de agua entre el intersticio y la célula. [[K7 s. 2139]]' },
      ] }],
  });
  VIZ.yb01a_adhyol_res = el => SEKIL.cizim(el, {
    baslik: 'Estructuras que determinan la liberación de ADH y la reabsorción de agua',
    giris: 'Localice primero el hipotálamo y la hipófisis posterior, después los receptores de distensión de la circulación y la diana en el riñón.',
    gorunumler: [{
      ad: 'Estructuras que determinan la liberación de ADH y la reabsorción de agua', resim: '../img/yogun/01a-adh-yollari.webp', en: 1024, boy: 1536,
      noktalar: [
        { x: 533, y: 149, ad: 'Hipotálamo', metin: 'Cuando aumenta la osmolalidad, los osmorreceptores del hipotálamo pierden agua y se encogen. [[K7 s. 2146]]' },
        { x: 536, y: 225, ad: 'Neurohipófisis', metin: 'Por el estímulo del hipotálamo, la hipófisis posterior libera ADH. [[K7 s. 2146]]' },
        { x: 422, y: 413, ad: 'Seno carotídeo', metin: 'Cuando disminuye la tensión de la pared vascular, el reflejo barorreceptor aumenta la liberación de ADH. [[K7 s. 2146]]' },
        { x: 433, y: 837, ad: 'Aurícula derecha', metin: 'Los receptores de baja presión de la pared auricular responden a los cambios del llenado. [[K7 s. 2146]]' },
        { x: 588, y: 802, ad: 'Aurícula izquierda', metin: 'Cuando aumenta la distensión auricular, disminuye la liberación de ADH y aumenta la de PNA. [[K7 s. 2146]]' },
        { x: 427, y: 1021, ad: 'Venas cavas inferior y superior', metin: 'El punto está sobre la vena cava inferior. Los receptores de distensión de ambas venas cavas influyen en la liberación de ADH. [[K7 s. 2146]]' },
        { x: 596, y: 709, ad: 'Arteria pulmonar', metin: 'La disminución de la tensión de la pared de las arterias pulmonares estimula la liberación de ADH. [[K7 s. 2146]]' },
        { x: 681, y: 1173, ad: 'Médula renal', metin: 'La ADH aumenta la reabsorción de agua en los túbulos colectores. [[K7 s. 2146]]' },
      ],
    }],
  });
 
  VIZ.yb01a_periop_res = el => SEKIL.cizim(el, {
    baslik: 'Fluidoterapia y monitorización posoperatorias',
    giris: 'Seleccione los dispositivos junto a la cama para ver con qué hallazgo clínico se relacionan.',
    gorunumler: [{
      ad: 'Fluidoterapia y monitorización posoperatorias', resim: '../img/yogun/01a-periop-sivi.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 122, y: 155, ad: 'Ventilador mecánico', metin: 'En la hipofosfatemia grave, la debilidad muscular puede requerir ventilación. En la hipermagnesemia grave puede cesar la respiración. [[K7 s. 2133]]' },
        { x: 537, y: 76, ad: 'Monitor del paciente', metin: 'La hipomagnesemia puede provocar arritmias cardiacas. [[K7 s. 2133]]' },
        { x: 802, y: 98, ad: 'Bolsa de cristaloides', metin: 'Durante la cirugía puede ser necesario administrar líquidos intravenosos para compensar el déficit de líquido. [[K7 s. 2133]]' },
        { x: 937, y: 103, ad: 'Bolsa de componente sanguíneo', metin: 'Puede ser necesario administrar componentes sanguíneos para reponer la sangre perdida durante la cirugía. [[K7 s. 2133]]' },
        { x: 813, y: 240, ad: 'Bomba de infusión', metin: 'El KCl IV se usa en general en pacientes con signos cardiacos graves o debilidad muscular intensa, o con riesgo de ellos. [[K7 s. 2133]]' },
        { x: 543, y: 613, ad: 'Bolsa de orina', metin: 'En la hipercalcemia sintomática, la diuresis tras la rehidratación que indica la fuente es de 200–300 mL/h. [[K7 s. 2133]]' },
      ],
    }],
  });
 
})();
